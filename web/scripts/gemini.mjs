/**
 * gemini — l'appel à l'API Gemini pour les scripts de relecture et de vérification (gemini-*.mjs).
 *
 *   import { demander } from "./gemini.mjs";
 *   const r = await demander({ script: "gemini-cle", systeme, parties: ["texte 1", "texte 2"], schema, temperature: 0 });
 *   // → { texte | json, modele, usage: { entree, sortie, cout_usd, duree_ms } }
 *
 * Pourquoi : un modèle d'une autre famille que Claude n'a pas les mêmes angles morts (docs/audits/2026-12-03-audit-processus.md §3, §9).
 *
 * Chaîne de modèles (le premier qui répond sert) : l'argument `modeles`, sinon `--modele a,b` sur la ligne de commande,
 * sinon la variable GEMINI_MODELE (« a,b »), sinon DEFAUT ci-dessous. Passer d'un modèle au suivant :
 *   - « quota gratuit à zéro » (429 avec free_tier… limit: 0) : la clé est sur l'offre gratuite et ce modèle n'y a pas de quota.
 *     Message clair, AUCUNE nouvelle tentative, et le modèle est écarté pour le reste de l'exécution (il faut activer la facturation) ;
 *   - surcharge (503, 500, 504, 429 de débit, coupure réseau, délai dépassé) : nouvelles tentatives espacées, puis modèle suivant ;
 *   - modèle inconnu (404) ou requête refusée (400) : modèle suivant ;
 *   - clé refusée (401, 403) : arrêt net, aucun modèle ne marchera.
 *
 * Sortie structurée : `generationConfig.responseMimeType = "application/json"` et `responseJsonSchema` (un schéma JSON usuel :
 * type, properties, required, enum, items…). Forme vérifiée sur l'API le 3 décembre 2026 (la page de documentation n'a pas pu
 * être lue depuis le conteneur) ; si l'API la change, c'est ici et nulle part ailleurs.
 *
 * Dépense : chaque appel est inscrit dans un journal local, à côté de ce script (constante JOURNAL, ignoré par git : date, script, modèle, jetons, coût
 * estimé ; JAMAIS le texte envoyé ni la clé). Plafond par exécution : GEMINI_BUDGET_USD (défaut 2). Quand il est atteint,
 * `demander` lève BudgetAtteint et le script rend ce qu'il a, en le disant. Le coût est une ESTIMATION d'après
 * scripts/gemini-prix.json (prix rapportés, à revérifier).
 *
 * Aucune donnée personnelle ne doit entrer dans une requête : les scripts n'envoient que du texte de leçon et d'exercice.
 *
 * Pour les essais : GEMINI_URL remplace l'adresse de l'API (faux serveur local), GEMINI_ATTENTE_MS règle l'unité des attentes
 * entre tentatives (défaut 4000).
 */
import { readFileSync, appendFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ICI = path.dirname(fileURLToPath(import.meta.url));
export const JOURNAL = path.join(ICI, ".gemini-journal.jsonl");
export const DEFAUT = ["gemini-4-neon", "gemini-4-hydrogen", "gemini-3.8-flash"];
const BASE = (process.env.GEMINI_URL || "https://generativelanguage.googleapis.com/v1beta").replace(/\/$/, "");
const ATTENTE = process.env.GEMINI_ATTENTE_MS && Number(process.env.GEMINI_ATTENTE_MS) >= 0 ? Number(process.env.GEMINI_ATTENTE_MS) : 4000;
const REPOS_MS = 20 * ATTENTE; // un modèle surchargé est laissé de côté ce temps-là (80 s par défaut) avant qu'on le réessaie
const TENTATIVES = Number(process.env.GEMINI_TENTATIVES) >= 1 ? Math.min(8, Number(process.env.GEMINI_TENTATIVES)) : 4; // par modèle, pour la surcharge
const DELAI_MS = 240000; // une requête qui ne répond pas en 4 min est abandonnée
const PRIX = JSON.parse(readFileSync(path.join(ICI, "gemini-prix.json"), "utf8"));

export class BudgetAtteint extends Error {
  constructor(depense, plafond) {
    super(`plafond de dépense atteint (${depense.toFixed(3)} $ sur ${plafond} $ : GEMINI_BUDGET_USD) — l'exécution s'arrête ici`);
    this.name = "BudgetAtteint";
  }
}
export class AucunModele extends Error {
  constructor(raisons) {
    super(`aucun modèle n'a répondu :\n${raisons.map((r) => `  - ${r}`).join("\n")}`);
    this.name = "AucunModele";
    this.raisons = raisons;
  }
}

const etat = { depense: 0, appels: 0, jetonsEntree: 0, jetonsSortie: 0, ecartes: new Map(), modeles: new Set() };
export const plafond = () => {
  const v = Number(process.env.GEMINI_BUDGET_USD);
  return Number.isFinite(v) && v > 0 ? v : 2;
};
/** Ce que l'exécution a dépensé jusqu'ici. */
export const bilan = () => ({ appels: etat.appels, entree: etat.jetonsEntree, sortie: etat.jetonsSortie, cout_usd: etat.depense, plafond_usd: plafond(), modeles: [...etat.modeles] });

/** La chaîne à utiliser : argument, puis --modele, puis GEMINI_MODELE, puis le défaut. */
export function chaine(modeles) {
  if (Array.isArray(modeles) && modeles.length) return modeles;
  const i = process.argv.indexOf("--modele");
  const liste = (i >= 0 && process.argv[i + 1]) || process.env.GEMINI_MODELE;
  if (liste) return String(liste).split(",").map((s) => s.trim()).filter(Boolean);
  return DEFAUT;
}

export function coutEstime(modele, entree, sortie) {
  const p = PRIX.modeles[modele] || PRIX.defaut;
  return (entree * p.entree + sortie * p.sortie) / 1e6;
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (m) => process.stderr.write(`[gemini] ${m}\n`);

function retardSecondes(corps) {
  const d = ((corps && corps.error && corps.error.details) || []).find((x) => x && x.retryDelay);
  const m = d && /^(\d+(?:\.\d+)?)s$/.exec(d.retryDelay);
  return m ? Number(m[1]) : null;
}
/** Classe une erreur HTTP : "gratuit-zero" | "gratuit-jour" | "surcharge" | "modele" | "cle". */
export function classer(statut, corps) {
  const e = (corps && corps.error) || {};
  const msg = String(e.message || "");
  if (statut === 429) {
    if (/free_?tier/i.test(msg) && /limit:\s*0\b/.test(msg)) return "gratuit-zero";
    // quota gratuit du JOUR épuisé (« limit: 20 … per day », retryDelay de plusieurs heures) : inutile d'attendre
    if (/free_?tier/i.test(msg) && (/per day/i.test(msg) || (retardSecondes(corps) || 0) > 600)) return "gratuit-jour";
    return "surcharge";
  }
  if (statut === 401 || statut === 403) return "cle";
  if (statut === 400 || statut === 404) return "modele";
  return "surcharge"; // 500, 502, 503, 504, autres
}
const resume = (corps) => String((corps && corps.error && corps.error.message) || "").split("\n")[0].slice(0, 160);
function delaiConseille(corps) {
  // « retryDelay: "34s" » dans les détails d'une 429 de débit
  const d = ((corps && corps.error && corps.error.details) || []).find((x) => x && x.retryDelay);
  const m = d && /^(\d+(?:\.\d+)?)s$/.exec(d.retryDelay);
  return m ? Math.min(90000, Number(m[1]) * 1000) : null;
}

function corpsRequete({ systeme, parties, schema, temperature }) {
  const generationConfig = {};
  if (typeof temperature === "number") generationConfig.temperature = temperature;
  if (schema) {
    generationConfig.responseMimeType = "application/json";
    generationConfig.responseJsonSchema = schema;
  }
  const b = { contents: [{ role: "user", parts: parties.map((p) => (typeof p === "string" ? { text: p } : p)) }], generationConfig };
  if (systeme) b.systemInstruction = { parts: [{ text: systeme }] };
  return b;
}

/** Un appel : { ok, ... } ou { action: "reessayer" | "suivant" | "ecarter", raison, attente? }. */
async function essai(modele, corps, cle, o, script) {
  const debut = Date.now();
  let statut, rep = null;
  try {
    const r = await fetch(`${BASE}/models/${encodeURIComponent(modele)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": cle },
      body: corps,
      signal: AbortSignal.timeout(DELAI_MS),
    });
    statut = r.status;
    try { rep = JSON.parse(await r.text()); } catch {}
  } catch (e) {
    const raison = e && e.name === "TimeoutError" ? "délai dépassé" : "réseau : " + String((e && e.cause && e.cause.code) || (e && e.message) || e).slice(0, 80);
    return { action: "reessayer", raison };
  }
  if (statut !== 200) {
    const raison = `${statut} ${resume(rep)}`.trim();
    const genre = classer(statut, rep);
    if (genre === "cle") throw new Error(`clé refusée par l'API (${raison})`);
    if (genre === "gratuit-zero") return { action: "ecarter", raison: "quota gratuit à zéro (offre gratuite : ce modèle n'a pas de quota sans facturation activée)" };
    if (genre === "gratuit-jour") return { action: "ecarter", raison: `quota gratuit du jour épuisé (${(raison.match(/limit: \d+/) || ["offre gratuite"])[0]} ; reprise dans ${Math.round((retardSecondes(rep) || 0) / 3600)} h)` };
    if (genre === "modele") return { action: "suivant", raison };
    return { action: "reessayer", raison, attente: delaiConseille(rep) };
  }
  if (!rep) return { action: "reessayer", raison: "réponse illisible" };
  const cand = rep.candidates && rep.candidates[0];
  const texte = ((cand && cand.content && cand.content.parts) || []).filter((p) => p.text && !p.thought).map((p) => p.text).join("");
  const u = rep.usageMetadata || {};
  const entree = u.promptTokenCount || 0;
  const sortie = (u.candidatesTokenCount || 0) + (u.thoughtsTokenCount || 0);
  const cout = coutEstime(modele, entree, sortie);
  // la dépense est comptée même si la réponse est inutilisable : le fournisseur la facture
  etat.depense += cout; etat.appels++; etat.jetonsEntree += entree; etat.jetonsSortie += sortie; etat.modeles.add(modele);
  try {
    appendFileSync(JOURNAL, JSON.stringify({ date: new Date().toISOString(), script, modele, jetons_entree: entree, jetons_sortie: sortie, cout_usd: Number(cout.toFixed(6)) }) + "\n");
  } catch {}
  const usage = { entree, sortie, cout_usd: cout, duree_ms: Date.now() - debut };
  const fin = (cand && cand.finishReason) || "aucun candidat";
  if (!texte) return { action: "reessayer", raison: `réponse sans texte (${fin})`, court: true };
  if (!o.schema) return { ok: true, texte, modele, usage };
  try { return { ok: true, json: JSON.parse(texte), texte, modele, usage }; }
  catch { return { action: "reessayer", raison: `JSON illisible (${fin})`, court: true }; }
}

/**
 * @param {{modeles?:string[], systeme?:string, parties:(string|object)[], schema?:object, temperature?:number, script?:string}} o
 */
export async function demander(o) {
  const cle = process.env.GEMINI_API_KEY;
  if (!cle) throw new Error("GEMINI_API_KEY absente de l'environnement");
  const script = o.script || path.basename(process.argv[1] || "?");
  const corps = JSON.stringify(corpsRequete(o));
  const raisons = [];
  // deuxième tour : si tous les modèles sont « au repos », on les réessaie quand même (sauf quota gratuit à zéro, définitif)
  for (const tour of [1, 2]) {
    let essayes = 0;
    for (const modele of chaine(o.modeles)) {
      if (etat.depense >= plafond()) throw new BudgetAtteint(etat.depense, plafond());
      const e = etat.ecartes.get(modele);
      if (e && (e.jusqua === Infinity || (tour === 1 && Date.now() < e.jusqua))) { if (tour === 1) raisons.push(`${modele} : ${e.raison}`); continue; }
      essayes++;
      let raison = "";
      let definitif = false;
      for (let t = 1; t <= TENTATIVES; t++) {
        const r = await essai(modele, corps, cle, o, script);
        if (r.ok) { etat.ecartes.delete(modele); return r; }
        raison = r.raison;
        if (r.action === "ecarter") {
          definitif = true;
          log(`${modele} : ${raison}. Pas de nouvelle tentative, modèle suivant.`);
          etat.ecartes.set(modele, { raison, jusqua: Infinity });
          break;
        }
        if (r.action === "suivant") break;
        // une réponse vide ou illisible : une seule seconde chance (la dépense est déjà comptée)
        if (t >= TENTATIVES || (r.court && t >= 2)) break;
        if (etat.depense >= plafond()) throw new BudgetAtteint(etat.depense, plafond());
        const att = r.attente ?? ATTENTE * [1, 3, 6][t - 1];
        log(`${modele} : ${raison} — nouvelle tentative ${t + 1}/${TENTATIVES} dans ${Math.round(att / 1000)} s`);
        await dormir(att);
      }
      if (!definitif) {
        log(`${modele} : écarté un moment (${raison}). Modèle suivant.`);
        etat.ecartes.set(modele, { raison, jusqua: Date.now() + REPOS_MS });
      }
      raisons.push(`${modele} : ${raison}`);
    }
    if (essayes > 0) break;
  }
  throw new AucunModele(raisons);
}
