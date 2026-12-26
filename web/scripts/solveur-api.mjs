/**
 * solveur-api — le solveur indépendant payé par les crédits de l'API (ADR 0050 ; docs/PIPELINE.md, poste 5).
 *
 * Un modèle qui ne connaît pas notre clé résout chaque question d'une leçon pilote ; un script compare. Un désaccord
 * n'est PAS une erreur de la leçon : c'est une clé peut-être fausse ou une question peut-être ambiguë, à faire trancher
 * par un relecteur qui refait le calcul.
 *
 *   node scripts/solveur-api.mjs --essai rlc-libre --plafond 5
 *   node scripts/solveur-api.mjs --toutes --plafond 70 [--tirages 3]
 *   node scripts/solveur-api.mjs --lecons dosage,suites --plafond 70
 *   node scripts/solveur-api.mjs --rapport ../docs/revue-externe/rapports/34-solveur-independant.md   (n'appelle pas l'API)
 *
 *   --plafond <dollars>   OBLIGATOIRE dès qu'un lot peut partir. Il vaut pour tout le dossier de travail : la dépense
 *                         réelle déjà inscrite dans depenses.json, plus le pire cas des lots en cours, plus le pire cas
 *                         du lot à envoyer (jetons d'entrée COMPTÉS par l'API, sortie bornée par max_tokens) ne le
 *                         dépassent jamais ; sinon le lot n'est pas envoyé (code 4).
 *   --dossier <chemin>    dossier de travail (défaut : <tmp>/solveur-api). Hors du dépôt : il contient notre clé.
 *   --tirages <n>         tirages par gabarit d'exercice (graines 1..n, comme questionnaire.mjs ; défaut 3)
 *   --graines <a-b>       à la place de --tirages : les graines a..b (pour ajouter des tirages à un passage déjà fait)
 *   --sans-etapes         ne pose pas les questions d'étape (elles ne changent pas d'un passage à l'autre) : pas de captures
 *   --base <url>          un serveur `next start` déjà lancé (sinon le script en lance un sur le build)
 *   --sans-second         ne demande pas le second avis sur les désaccords
 *   --a-blanc             prépare et estime, n'envoie rien
 *
 * Ce qui est posé, sans notre clé :
 *   (a) chaque question d'étape : la capture « avant la réponse » (pilotes-captures.mjs), le texte que l'élève a lu
 *       dans la partie, la question et ses options dans l'ordre de l'écran ;
 *   (b) chaque gabarit d'exercice, tirages 1..n : l'énoncé, la figure s'il y en a une (rendue en image) et toutes
 *       les questions du tirage ; une option pour un QCM, un nombre pour une saisie, un texte pour une réponse écrite.
 * La comparaison d'une saisie numérique passe par la fonction `proche()` de la page et la tolérance du gabarit.
 *
 * Comment : SDK officiel, lots (Message Batches, moitié prix), sortie structurée (un seul schéma pour toutes les
 * demandes), préfixe commun (la consigne) mis en cache. Premier avis : claude-opus-5-6. Second avis, pour les seuls
 * désaccords, la même demande sans la réponse du premier : claude-sonnet-5-6.
 *
 * La clé de l'API se lit dans BAC_CLE_API et se passe au client ; elle n'est jamais écrite ni affichée, et jamais
 * recopiée sous le nom ANTHROPIC_API_KEY (Claude Code basculerait dessus).
 *
 * Codes de sortie : 0 fait · 2 usage · 3 clé absente, refusée, ou API injoignable · 4 plafond · 1 autre échec.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import Anthropic from "@anthropic-ai/sdk";
import { chargerEtapes, questionDe, texteEtape, brut, pilotesConnus, WEB } from "./lib/pilote-etapes.mjs";
import { etapesParPartie, chargerExercices, LETTRES } from "./lib/questions-pilote.mjs";

const args = process.argv.slice(2);
const val = (nom, def) => { const i = args.indexOf(nom); return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : def; };
const a = (nom) => args.includes(nom);
const usage = (m) => { if (m) console.error(m); console.error("usage :\n  node scripts/solveur-api.mjs --essai <leçon> --plafond <dollars>\n  node scripts/solveur-api.mjs (--toutes | --lecons a,b) --plafond <dollars> [--tirages 3] [--dossier d] [--base url] [--sans-second] [--a-blanc]\n  node scripts/solveur-api.mjs --rapport <fichier.md> [--dossier d]"); process.exit(2); };

const DOSSIER = path.resolve(val("--dossier", path.join(os.tmpdir(), "solveur-api")));
const [G0, G1] = val("--graines") ? val("--graines").split("-").map(Number) : [1, Number(val("--tirages", 3))];
const TIRAGES = G1 - G0 + 1;
const SANS_ETAPES = a("--sans-etapes");
const PLAFOND = val("--plafond") == null ? null : Number(val("--plafond"));
const CONNUS = pilotesConnus();
const LECONS = val("--essai") ? [val("--essai")] : a("--toutes") ? CONNUS : (val("--lecons", "") || "").split(",").map((s) => s.trim()).filter(Boolean);
const RAPPORT = val("--rapport");
if (!LECONS.length && !RAPPORT) usage();
for (const n of LECONS) if (!CONNUS.includes(n)) usage(`leçon inconnue : ${n} (connues : ${CONNUS.join(", ")})`);
if (LECONS.length && !a("--a-blanc") && !(PLAFOND > 0)) usage("--plafond <dollars> est obligatoire.");
if (!(G0 >= 1) || !(TIRAGES >= 0)) usage("--tirages : un entier positif ou nul ; --graines : a-b avec 1 ≤ a ≤ b.");

/* ------------------------------------------------------------------------------------------- les modèles */
/** Dollars par million de jetons (prix publics de l'API au 2026-12) ; un lot coûte la moitié. */
const PRIX = {
  "claude-opus-5-6": { entree: 4, sortie: 20, lecture: 0.2 },
  "claude-sonnet-5-6": { entree: 2, sortie: 10, lecture: 0.1 },
};
const ECRITURE_CACHE = 1.25; // écriture dans le cache de 5 minutes, par rapport à l'entrée
const LOT = 0.5;
const AVIS = { solveur: "claude-opus-5-6", second: "claude-sonnet-5-6" };
const coutReel = (modele, u) => {
  const p = PRIX[modele];
  return (LOT * ((u.input_tokens || 0) * p.entree + (u.cache_creation_input_tokens || 0) * p.entree * ECRITURE_CACHE + (u.cache_read_input_tokens || 0) * p.lecture + (u.output_tokens || 0) * p.sortie)) / 1e6;
};
/** Le pire cas d'une demande : toute l'entrée écrite dans le cache, toute la sortie permise consommée. */
const coutPire = (modele, entree, maxSortie) => (LOT * (entree * PRIX[modele].entree * ECRITURE_CACHE + maxSortie * PRIX[modele].sortie)) / 1e6;
const dollars = (x) => `${x.toFixed(2).replace(".", ",")} $`;

/* --------------------------------------------------------------------------------------------- la consigne */
/* Le préfixe commun à toutes les demandes : il est identique à l'octet près (aucune date, aucun nom de leçon),
 * pour que le cache le relise. Le minimum cachable est de 512 jetons (Opus et Sonnet 5.6) : la consigne les dépasse. */
const CONSIGNE = `Tu es un correcteur du baccalauréat marocain, filières scientifiques (2e année du bac : Sciences Mathématiques A et B, Sciences Physiques, SVT), en français. Tu résous des questions de mathématiques, de physique-chimie et de SVT posées à un élève par une application de révision. Ton rôle est celui d'un solveur indépendant : on comparera ensuite tes réponses à la clé de l'application, que tu ne connais pas. Le contrôle ne vaut que si tu résous chaque question pour de bon.

Ce que tu reçois
- Soit une question d'une leçon : le texte que l'élève a lu juste avant, une capture de son écran au moment où la question est posée (rien n'est encore répondu), puis la question et ses options, étiquetées A, B, C… dans l'ordre de l'écran.
- Soit un exercice : son énoncé, parfois une figure en image, puis ses questions numérotées. Les questions d'un exercice se suivent : une question peut utiliser le résultat d'une question précédente.
- Les formules sont écrites en TeX entre dollars, ou en texte simple (u_C, t^2). La virgule est la virgule décimale française : « 2,50 » vaut deux et demi.

Comment résoudre
- Fais la science et le calcul en entier, avec les données de l'énoncé et ce que montre l'image. Ne devine jamais d'après la forme, la longueur ou la position des options.
- Utilise les conventions du programme marocain du bac : convention récepteur pour les dipôles, constante de temps τ, période propre T₀ = 2π√(LC), loi de décroissance radioactive N = N₀·e^(−λt), pH = −log[H₃O⁺], taux d'avancement final τ = x_f / x_max, ln pour le logarithme népérien, notation des croisements et des génotypes des manuels marocains.
- Calcule avec les valeurs exactes et n'arrondis qu'à la fin. Garde les constantes que l'énoncé donne (par exemple g, c, N_A, la masse d'un nucléon) telles qu'il les donne, même si tu en connais une valeur plus précise.
- Si la question dépend d'une lecture sur la capture ou sur la figure (une courbe, un schéma, un tableau), lis-la avec soin et dis dans ta justification ce que tu as lu.

Comment répondre
Tu rends un objet JSON : { "reponses": [ … ] }, avec exactement une entrée par question posée, dans l'ordre.
- "numero" : le numéro de la question (1 pour une question de leçon).
- "choix" : pour un QCM, la lettre seule de l'option juste (« A », « B »…) ; pour une réponse écrite, le texte demandé, dans le format demandé ; pour une valeur numérique, une chaîne vide.
- "valeur" : pour une valeur numérique, le nombre seul, dans l'unité que la question demande (pas de conversion vers une autre unité, pas de puissance de dix cachée : si la question demande des millisecondes, 3,2 ms s'écrit 3.2) ; sinon 0.
- "justification" : deux lignes au plus. La relation utilisée et le calcul qui mène à la réponse, sans préambule.
- "confiance" : « sûr », « probable » ou « incertain ».
- "ambigu" : true si les données manquent, si deux options se défendent, si aucune option n'est juste, ou si l'unité demandée n'est pas claire ; "raison_ambigu" dit alors pourquoi en une phrase, sinon chaîne vide. Même quand tu juges la question ambiguë, donne la réponse que tu crois la meilleure.`;

const SCHEMA = {
  type: "object",
  properties: {
    reponses: {
      type: "array",
      items: {
        type: "object",
        properties: {
          numero: { type: "integer" },
          choix: { type: "string" },
          valeur: { type: "number" },
          justification: { type: "string" },
          confiance: { type: "string", enum: ["sûr", "probable", "incertain"] },
          ambigu: { type: "boolean" },
          raison_ambigu: { type: "string" },
        },
        required: ["numero", "choix", "valeur", "justification", "confiance", "ambigu", "raison_ambigu"],
        additionalProperties: false,
      },
    },
  },
  required: ["reponses"],
  additionalProperties: false,
};

/** Les paramètres d'une demande, pour un modèle donné. Tout ce qui précède `messages` est commun à toutes. */
const parametres = (modele, d) => ({
  model: modele,
  max_tokens: d.max,
  thinking: { type: "adaptive" },
  output_config: { effort: "high", format: { type: "json_schema", schema: SCHEMA } },
  system: [{ type: "text", text: CONSIGNE, cache_control: { type: "ephemeral" } }],
  messages: [{ role: "user", content: d.contenu }],
});

/* ------------------------------------------------------------------------------------------ petits outils */
const lire = (f, def) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : def);
const ecrire = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(o, null, 1) + "\n"); };
const dort = (ms) => new Promise((r) => setTimeout(r, ms));
async function enParallele(liste, n, f) {
  const out = new Array(liste.length);
  let k = 0;
  await Promise.all(Array.from({ length: Math.min(n, liste.length) }, async () => { while (k < liste.length) { const i = k++; out[i] = await f(liste[i], i); } }));
  return out;
}
const lancer = (cmd, argv, opts = {}) => new Promise((ok) => {
  const p = spawn(cmd, argv, { cwd: WEB, stdio: ["ignore", "pipe", "pipe"], ...opts });
  let sortie = "";
  p.stdout.on("data", (b) => (sortie += b));
  p.stderr.on("data", (b) => (sortie += b));
  p.on("close", (code) => ok({ code, sortie }));
});

/* Le registre des dépenses du dossier : une ligne par lot. `reel` est nul tant que le lot n'est pas relevé. */
const F_DEPENSES = path.join(DOSSIER, "depenses.json");
const depenses = () => lire(F_DEPENSES, []);
const engage = () => depenses().reduce((s, l) => s + (l.reel ?? l.pire), 0);
const inscrire = (ligne) => { const d = depenses().filter((l) => l.lot !== ligne.lot); d.push(ligne); ecrire(F_DEPENSES, d); };

/** Le texte d'un énoncé d'exercice : comme `brut`, mais seules les vraies balises HTML sont ôtées. `brut` retire
 * tout ce qui va d'un « < » à un « > » : dans « $\\ln(3x-1) < \\ln 9$ … $x > 2$ », il avalait le membre de droite
 * (constaté le 2026-12-07 : le solveur a dû deviner une inéquation tronquée). */
const BALISE = /<\/?(?:b|i|em|strong|u|small|span|p|div|br|sub|sup|code|ul|ol|li|table|thead|tbody|tr|td|th|a|svg|math)\b[^<>]*>/gi;
const propre = (s) => String(s ?? "").replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1").replace(/\[\[([^\]]*)\]\]/g, "$1").replace(/<sub>(.*?)<\/sub>/g, "_$1").replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<br\s*\/?>/g, " ").replace(BALISE, "").replace(/&nbsp;|[\u00a0\u202f]/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/* ------------------------------------------------------------------------------------------- préparation */
const { hasard, CATALOGUE, proche, normaliser } = await chargerExercices();
const image = (fichier) => ({ type: "image", source: { type: "base64", media_type: "image/png", data: fs.readFileSync(fichier).toString("base64") } });

let serveur = null;
async function base() {
  if (val("--base")) return val("--base");
  if (!serveur) { const { obtenirServeur } = await import("./lib/pilotes-ecran.mjs"); serveur = await obtenirServeur(null, 3951, `/pilote/${CONNUS[0]}`); }
  return serveur.base;
}

/** Les captures « avant la réponse » d'une leçon : celles du dossier si elles y sont, sinon pilotes-captures. */
async function captures(nom) {
  const dir = path.join(DOSSIER, nom, "captures");
  const index = path.join(dir, "index.json");
  if (!fs.existsSync(index)) {
    console.log(`[${nom}] captures (pilotes-captures --sans-bandes)…`);
    const r = await lancer("node", ["scripts/pilotes-captures.mjs", "--pilote", nom, "--base", await base(), "--sans-bandes", "--sortie", dir]);
    if (!fs.existsSync(index)) { console.log(`[${nom}] pilotes-captures n'a rien rendu : ${r.sortie.trim().split("\n").find((l) => /Error|Timeout|✗/.test(l)) ?? "sans message"}`); return { dir, index: { etapes: [], blocages: ["pilotes-captures a planté avant d'écrire son index"] } }; }
    if (r.code !== 0) console.log(`[${nom}] pilotes-captures signale (code ${r.code}) : ${r.sortie.trim().split("\n").slice(-4).join(" | ")}`);
  }
  return { dir, index: JSON.parse(fs.readFileSync(index, "utf8")) };
}

/** Rend en PNG les figures d'exercice (du SVG, ou du HTML qui range plusieurs SVG), sur fond blanc. */
async function rendreFigures(nom, figures) {
  const manque = figures.filter((f) => !fs.existsSync(f.png));
  if (!manque.length) return;
  const { lancerNavigateur } = await import("./lib/pilotes-ecran.mjs");
  const nav = await lancerNavigateur();
  const page = await nav.newPage({ viewport: { width: 860, height: 600 }, deviceScaleFactor: 1 });
  // Hors de la page, les figures n'ont plus les variables de couleur du site (même remède que questionnaire.mjs).
  const teinte = (n) => (/text-primary/.test(n) ? "black" : /text-secondary/.test(n) ? "dimgray" : /text-/.test(n) ? "gray" : /signal/.test(n) ? "firebrick" : /border/.test(n) ? "silver" : /surface-base/.test(n) ? "white" : /surface/.test(n) ? "whitesmoke" : "gray");
  for (const f of manque) {
    const noms = [...new Set(f.html.match(/--[a-z0-9-]+/g) || [])];
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>:root{${noms.map((n) => `${n}:${teinte(n)}`).join(";")}}body{margin:0;background:white;font-family:system-ui,sans-serif;color:black}#f{padding:12px;width:800px}#f svg{width:100%;height:auto;display:block}#f .exos-rang{display:flex;flex-wrap:wrap;gap:6px 12px}#f .exos-rang>svg{flex:1 1 200px;width:auto;min-width:0;max-width:22.5rem}</style><div id="f" class="exos-figure">${f.html}</div>`);
    fs.mkdirSync(path.dirname(f.png), { recursive: true });
    await page.locator("#f").screenshot({ path: f.png });
  }
  await nav.close();
  console.log(`[${nom}] ${manque.length} figure(s) d'exercice rendue(s) en image`);
}

/**
 * Les demandes d'une leçon. Chaque demande : { id, sorte, max, contenu (ce que le modèle reçoit), questions:[{ id,
 * ref, type, question, options?, … , NOTRE clé }] }. La clé reste dans `questions` : elle n'entre jamais dans `contenu`.
 */
async function preparer(nom) {
  const demandes = [];
  const nonCouvert = [];
  const sansCapture = [];
  const paris = [];
  const { BEATS, STEPS } = await chargerEtapes(nom);
  const cap = SANS_ETAPES ? { dir: "", index: { etapes: [] } } : await captures(nom);
  const parCle = new Map(cap.index.etapes.map((e) => [e.cle, e]));

  for (const [beat, liste] of SANS_ETAPES ? [] : etapesParPartie(STEPS)) {
    const partie = brut((BEATS[beat] && BEATS[beat].name) || `partie ${beat + 1}`);
    liste.forEach(([st, i], rang) => {
      const P = st.verifie || st.pari;
      if (!P) return;
      const ref = `étape ${i + 1} (${st.cle})`;
      if (!questionDe(st)) return void paris.push(ref);
      const e = parCle.get(st.cle);
      const P1 = questionDe(st);
      const fichier = e && Array.isArray(e.options) && e.options.filter((o) => o.juste).length === 1 && e.options.length <= LETTRES.length ? (e.fichiers || []).find((f) => f.endsWith("-avant.png")) : null;
      // Sans capture (pilotes-captures bloqué ou planté avant cette étape) : la question est posée quand même, sur le
      // texte seul et dans l'ordre des options du moteur, et le rapport le dit ; une question qui se lit à l'écran y perd.
      // Avec la capture : l'ordre de l'écran, et le texte du moteur quand l'index donne son indice j (le texte lu à l'écran
      // aplatit les fractions KaTeX, dénominateur d'abord : deux modèles ont lu « 3+13−1 » à l'envers, rapport 56).
      const parJ = (o) => (Number.isInteger(o.j) && P1.opts[o.j] && !!P1.opts[o.j].ok === !!o.juste ? P1.opts[o.j].t : o.texte);
      const source = fichier ? e.options.map((o) => ({ t: parJ(o), ok: o.juste })) : P1.opts.map((o) => ({ t: o.t, ok: !!o.ok }));
      if (!fichier) sansCapture.push(ref);
      const options = source.map((o, k) => ({ lettre: LETTRES[k], t: brut(o.t) }));
      const avant = liste.slice(0, rang).map(([x]) => texteEtape(x)).filter(Boolean);
      const question = texteEtape(st);
      const contenu = [
        { type: "text", text: `Question d'une leçon — leçon « ${nom} », partie ${beat + 1} : ${partie}.\n\n${avant.length ? `Ce que l'élève a lu avant, dans cette partie (dans l'ordre) :\n${avant.map((t) => `— ${t}`).join("\n")}` : "Cette question ouvre la partie."}\n\n${fichier ? "L'image qui suit est la capture de son écran au moment où la question est posée." : "La capture de son écran n'est pas disponible pour cette question : si elle ne peut pas se résoudre sans voir l'écran, dis-le (ambigu)."}` },
        ...(fichier ? [image(path.join(cap.dir, fichier))] : []),
        { type: "text", text: `Question 1 (QCM) :\n${question}\n\n${options.map((o) => `${o.lettre}. ${o.t}`).join("\n")}` },
      ];
      demandes.push({ id: `L-${st.cle}`, sorte: "leçon", max: 3000, contenu, questions: [{ id: `L-${st.cle}`, ref, type: "qcm", question, options, sansCapture: !fichier, lettre: LETTRES[source.findIndex((o) => o.ok)] }] });
    });
  }

  if (paris.length) nonCouvert.push(`${paris.length} pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : ${paris.join(", ")}`);
  if (sansCapture.length) nonCouvert.push(`${sansCapture.length} question(s) d'étape posée(s) SANS capture, sur le texte seul (${(cap.index.blocages || []).join(" ; ") || "étape non capturée"}) : ${sansCapture.join(", ")}`);
  const figures = [];
  (TIRAGES > 0 ? CATALOGUE[nom] || [] : []).forEach((ex, n) => {
    for (let g = G0; g <= G1; g++) {
      let t;
      try { t = ex.gen(hasard(g)); } catch (err) { nonCouvert.push(`exercice ${n + 1} (${ex.id}), graine ${g} : le gabarit plante (${err.message})`); continue; }
      const enonce = propre(t.enonce);
      const png = t.figure ? path.join(DOSSIER, nom, "figures", `${ex.id}-${g}.png`) : null;
      if (png) figures.push({ png, html: String(t.figure) });
      const questions = t.questions.map((q, k) => {
        const b = { id: `X-${ex.id}-${g}-${k + 1}`, ref: `exercice ${n + 1} (${ex.id}), graine ${g}, question ${k + 1}`, type: q.type, question: propre(q.q), enonce, figure: !!t.figure };
        if (q.type === "qcm") { const options = q.options.map((o, j) => ({ lettre: LETTRES[j], t: propre(o.t) })); return { ...b, options, lettre: LETTRES[q.options.findIndex((o) => o.ok)] }; }
        if (q.type === "nombre") return { ...b, valeur: q.reponse, tol: q.tol, unite: q.unite || "" };
        return { ...b, reponse: q.reponse, variantes: q.variantes || [], aide: q.aide ? propre(q.aide) : "" };
      });
      const texteQ = questions.map((q, k) => {
        if (q.type === "qcm") return `Question ${k + 1} (QCM) : ${q.question}\n${q.options.map((o) => `${o.lettre}. ${o.t}`).join("\n")}`;
        if (q.type === "nombre") return `Question ${k + 1} (valeur numérique) : ${q.question}\n${q.unite ? `Unité attendue : ${q.unite}. Donne le nombre seul, dans cette unité.` : "Donne le nombre seul, dans l'unité que la question demande."}`;
        return `Question ${k + 1} (réponse écrite) : ${q.question}${q.aide ? `\nFormat attendu : ${q.aide}` : ""}`;
      }).join("\n\n");
      demandes.push({
        id: `T-${ex.id}-${g}`, sorte: "exercice", max: Math.min(8000, 2000 + 1000 * questions.length), png,
        contenu: [{ type: "text", text: `Exercice — leçon « ${nom} ».\n\nÉnoncé :\n${enonce}${png ? "\n\nL'image qui suit est la figure de l'énoncé." : ""}` }, ...(png ? [null] : []), { type: "text", text: texteQ }],
        questions,
      });
    }
  });
  await rendreFigures(nom, figures);
  for (const d of demandes) if (d.png) d.contenu[1] = image(d.png);
  // ce qui reste sur le disque ne porte pas les images (elles sont à côté) : les questions, et NOTRE clé
  ecrire(path.join(DOSSIER, nom, "questions.json"), { lecon: nom, tirages: TIRAGES, nonCouvert, demandes: demandes.map(({ contenu, ...d }) => ({ ...d, texte: contenu.filter((c) => c && c.type === "text").map((c) => c.text) })) });
  return { demandes, nonCouvert };
}

/* -------------------------------------------------------------------------------------------- les lots */
let client = null;
async function ouvrirClient() {
  if (client) return client;
  const cle = process.env.BAC_CLE_API;
  if (!cle) { console.error("BAC_CLE_API est absente de l'environnement : rien n'est envoyé."); process.exit(3); }
  client = new Anthropic({ apiKey: cle, maxRetries: 4 });
  try {
    for (const m of Object.values(AVIS)) await client.models.retrieve(m);
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) console.error(`La clé BAC_CLE_API est refusée par l'API (${e.status}) : rien n'est envoyé.`);
    else if (e instanceof Anthropic.APIConnectionError) console.error("api.anthropic.com n'est pas joignable : rien n'est envoyé.");
    else console.error(`L'API ne répond pas comme attendu (${e.status ?? e.constructor.name}) : rien n'est envoyé.`);
    process.exit(3);
  }
  return client;
}

/** Estime (jetons d'entrée comptés par l'API), vérifie le plafond, envoie le lot ; ou reprend un lot déjà envoyé. */
async function envoyer(nom, avis, demandes) {
  const f = path.join(DOSSIER, nom, `lot-${avis}.json`);
  const deja = lire(f, null);
  if (deja) { console.log(`[${nom}] ${avis} : lot ${deja.lot} déjà envoyé (${deja.demandes} demandes), repris`); return deja; }
  const modele = AVIS[avis];
  const c = await ouvrirClient();
  const entrees = await enParallele(demandes, 6, async (d) => { const p = parametres(modele, d); return (await c.messages.countTokens({ model: p.model, system: p.system, messages: p.messages })).input_tokens; });
  const entree = entrees.reduce((s, x) => s + x, 0);
  const pire = demandes.reduce((s, d, i) => s + coutPire(modele, entrees[i], d.max), 0);
  const avant = engage();
  console.log(`[${nom}] ${avis} (${modele}) : ${demandes.length} demandes, ${entree} jetons d'entrée comptés, pire cas ${dollars(pire)} ; déjà engagé ${dollars(avant)}${PLAFOND ? ` ; plafond ${dollars(PLAFOND)}` : ""}`);
  if (a("--a-blanc")) return null;
  if (avant + pire > PLAFOND) { console.error(`[${nom}] REFUS : ${dollars(avant)} engagés + ${dollars(pire)} au pire dépassent le plafond de ${dollars(PLAFOND)}. Le lot n'est pas envoyé.`); process.exit(4); }
  const lot = await c.messages.batches.create({ requests: demandes.map((d, i) => ({ custom_id: `d${String(i).padStart(4, "0")}`, params: parametres(modele, d) })) });
  const fiche = { lot: lot.id, avis, modele, lecon: nom, demandes: demandes.length, ids: demandes.map((d) => d.id), entree, pire, envoye: new Date().toISOString() };
  ecrire(f, fiche);
  inscrire({ lot: lot.id, lecon: nom, avis, modele, demandes: demandes.length, pire, reel: null });
  return fiche;
}

/** Attend la fin d'un lot, relève les réponses et le coût réel (depuis `usage`). */
async function relever(nom, avis, fiche) {
  const f = path.join(DOSSIER, nom, `reponses-${avis}.json`);
  if (fs.existsSync(f)) return lire(f);
  const c = await ouvrirClient();
  for (;;) {
    const l = await c.messages.batches.retrieve(fiche.lot);
    if (l.processing_status === "ended") break;
    await dort(30_000);
  }
  const reponses = {};
  const usage = { input_tokens: 0, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 0 };
  for await (const r of await c.messages.batches.results(fiche.lot)) {
    const id = fiche.ids[Number(r.custom_id.slice(1))];
    if (r.result.type !== "succeeded") { reponses[id] = { echec: r.result.type === "errored" ? `erreur de l'API (${r.result.error?.error?.type ?? "inconnue"})` : `demande ${r.result.type}` }; continue; }
    const m = r.result.message;
    for (const k of Object.keys(usage)) usage[k] += m.usage[k] || 0;
    const texte = m.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    if (m.stop_reason !== "end_turn") { reponses[id] = { echec: m.stop_reason === "max_tokens" ? "réponse coupée (max_tokens)" : m.stop_reason === "refusal" ? `refus du modèle (${m.stop_details?.category ?? "sans catégorie"})` : `arrêt ${m.stop_reason}` }; continue; }
    try { reponses[id] = { reponses: JSON.parse(texte).reponses, sortie: m.usage.output_tokens }; } catch { reponses[id] = { echec: "réponse illisible (JSON)" }; }
  }
  const reel = coutReel(fiche.modele, usage);
  const out = { lot: fiche.lot, modele: fiche.modele, usage, reel, reponses };
  ecrire(f, out);
  inscrire({ lot: fiche.lot, lecon: nom, avis, modele: fiche.modele, demandes: fiche.demandes, pire: fiche.pire, reel, usage });
  console.log(`[${nom}] ${avis} : lot relevé, ${dollars(reel)} réels (pire cas ${dollars(fiche.pire)}) ; cache lu ${usage.cache_read_input_tokens} jetons`);
  return out;
}

/* ------------------------------------------------------------------------------------------ comparaison */
const fmt = (v) => (Number.isFinite(v) ? String(Number(Number(v).toPrecision(6))).replace(".", ",") : "illisible");
const lettreDe = (s) => (String(s ?? "").trim().toUpperCase().match(/^[A-E]/) || ["?"])[0];
/** La réponse d'un modèle à une question : { donne (affichable), juste (contre notre clé), brute } ou null. */
function lireReponse(q, r) {
  if (!r) return null;
  if (q.type === "qcm") { const l = lettreDe(r.choix); const o = q.options.find((x) => x.lettre === l); return { brute: l, donne: o ? `${l} — ${o.t}` : `${l} (hors des options)`, juste: l === q.lettre }; }
  if (q.type === "nombre") { const v = Number(r.valeur); return { brute: v, donne: `${fmt(v)}${q.unite ? ` ${q.unite}` : ""}`, juste: proche(v, q.valeur, q.tol) }; } // la même fonction et la même tolérance que la page
  const n = normaliser(r.choix);
  return { brute: n, donne: String(r.choix), juste: !!n && [q.reponse, ...(q.variantes || [])].some((x) => normaliser(x) === n) };
}
const memeReponse = (q, x, y) => (q.type === "nombre" ? proche(y.brute, x.brute, q.tol) || proche(x.brute, y.brute, q.tol) : x.brute === y.brute);
const notreReponse = (q) => (q.type === "qcm" ? `${q.lettre} — ${(q.options.find((o) => o.lettre === q.lettre) || {}).t}` : q.type === "nombre" ? `${fmt(q.valeur)}${q.unite ? ` ${q.unite}` : ""} (tolérance ${q.tol?.abs != null ? `± ${fmt(q.tol.abs)}` : `${fmt((q.tol?.rel ?? 0.01) * 100)} %`})` : `${q.reponse}${q.variantes?.length ? ` (variantes admises : ${q.variantes.join(" ; ")})` : ""}`);

function comparer(demandes, rep, avis) {
  const lignes = [];
  for (const d of demandes) {
    const R = rep.reponses[d.id];
    d.questions.forEach((q, k) => {
      const brutR = R && R.reponses ? R.reponses.find((x) => x.numero === k + 1) ?? (R.reponses.length === d.questions.length ? R.reponses[k] : null) : null;
      const lu = lireReponse(q, brutR);
      lignes.push({ id: q.id, demande: d.id, sorte: d.sorte, q, [avis]: lu ? { ...lu, justification: String(brutR.justification || "").replace(/\s+/g, " ").trim(), confiance: brutR.confiance, ambigu: !!brutR.ambigu, raison_ambigu: brutR.raison_ambigu || "" } : { echec: (R && R.echec) || "aucune réponse pour cette question" } });
    });
  }
  return lignes;
}

/* ------------------------------------------------------------------------------------------- une leçon */
async function traiter(nom) {
  const { demandes, nonCouvert } = await preparer(nom);
  console.log(`[${nom}] ${demandes.length} demandes préparées (${demandes.filter((d) => d.sorte === "leçon").length} questions d'étape, ${demandes.filter((d) => d.sorte === "exercice").length} tirages d'exercice), ${nonCouvert.length} point(s) non couvert(s)`);
  const fiche = await envoyer(nom, "solveur", demandes);
  return { nom, demandes, nonCouvert, fiche };
}
async function finir({ nom, demandes, nonCouvert, fiche }) {
  const rep = await relever(nom, "solveur", fiche);
  const lignes = comparer(demandes, rep, "solveur");
  const desaccords = lignes.filter((l) => l.solveur.juste === false);
  let coutSecond = 0;
  if (desaccords.length && !a("--sans-second")) {
    const ids = new Set(desaccords.map((l) => l.demande));
    const aRevoir = demandes.filter((d) => ids.has(d.id));
    const f2 = await envoyer(nom, "second", aRevoir);
    const rep2 = await relever(nom, "second", f2);
    coutSecond = rep2.reel;
    const l2 = new Map(comparer(aRevoir, rep2, "second").map((l) => [l.id, l.second]));
    for (const l of desaccords) {
      l.second = l2.get(l.id) || { echec: "pas de second avis" };
      l.verdict = l.second.echec ? "second avis manquant" : memeReponse(l.q, l.solveur, l.second) ? "les deux modèles s'accordent contre notre clé" : l.second.juste ? "le second avis rejoint notre clé" : "trois réponses différentes";
    }
  }
  const sorties = Object.values(rep.reponses).filter((r) => r.sortie).map((r) => r.sortie);
  const bilan = {
    lecon: nom, tirages: lire(path.join(DOSSIER, nom, "questions.json")).tirages, fait: new Date().toISOString(),
    demandes: demandes.length, questions: lignes.length, questionsLecon: lignes.filter((l) => l.sorte === "leçon").length, questionsExercice: lignes.filter((l) => l.sorte === "exercice").length,
    accords: lignes.filter((l) => l.solveur.juste === true).length,
    sansReponse: lignes.filter((l) => l.solveur.echec).map((l) => ({ id: l.id, ref: l.q.ref, raison: l.solveur.echec })),
    desaccords: desaccords.map(({ q, demande, sorte, ...l }) => ({ ...l, sorte, sansCapture: !!q.sansCapture, ref: q.ref, type: q.type, enonce: q.enonce, question: q.question, options: q.options, figure: q.figure, notre: notreReponse(q) })),
    ambiguesAccord: lignes.filter((l) => l.solveur.juste === true && l.solveur.ambigu).map((l) => ({ id: l.id, ref: l.q.ref, raison: l.solveur.raison_ambigu })),
    nonCouvert,
    cout: { solveur: rep.reel, second: coutSecond, usage: rep.usage, parQuestion: rep.reel / Math.max(1, lignes.length), sortieMoyenneParDemande: sorties.length ? Math.round(sorties.reduce((s, x) => s + x, 0) / sorties.length) : null, sortieMaxParDemande: sorties.length ? Math.max(...sorties) : null },
  };
  ecrire(path.join(DOSSIER, nom, "bilan.json"), bilan);
  console.log(`[${nom}] ${bilan.questions} questions : ${bilan.accords} accords, ${bilan.desaccords.length} désaccords (${bilan.desaccords.filter((d) => d.verdict === "les deux modèles s'accordent contre notre clé").length} où les deux modèles s'accordent contre la clé), ${bilan.sansReponse.length} sans réponse ; ${dollars(bilan.cout.solveur + bilan.cout.second)} (${(100 * bilan.cout.parQuestion).toFixed(2).replace(".", ",")} cent par question au premier avis)`);
  return bilan;
}

/* --------------------------------------------------------------------------------------------- le rapport */
function rapport(fichier) {
  // un bilan écrit avant le regroupement porte une ligne par pari : on les rassemble ici
  const regrouper = (liste) => {
    const paris = liste.filter((x) => /^étape \d+ \([^)]*\) : pari ou question sans option/.test(x)).map((x) => x.split(" : ")[0]);
    const reste = liste.filter((x) => !/^étape \d+ \([^)]*\) : pari ou question sans option/.test(x));
    return [...(paris.length ? [`${paris.length} pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : ${paris.join(", ")}`] : []), ...reste];
  };
  const bilans = CONNUS.map((n) => lire(path.join(DOSSIER, n, "bilan.json"), null)).filter(Boolean);
  const sans = CONNUS.filter((n) => !bilans.some((b) => b.lecon === n));
  const reg = depenses();
  const total = reg.reduce((s, l) => s + (l.reel ?? 0), 0);
  const enCours = reg.filter((l) => l.reel == null);
  const somme = (f) => bilans.reduce((s, b) => s + f(b), 0);
  const FORT = "les deux modèles s'accordent contre notre clé";
  const tous = bilans.flatMap((b) => b.desaccords.map((d) => ({ ...d, lecon: b.lecon })));
  const citer = (s) => String(s).replace(/\n/g, "\n> ");
  const bloc = (d) => [
    `#### ${d.lecon} — ${d.ref}${d.sansCapture ? " — posée sans capture" : ""}`,
    "",
    ...(d.enonce ? [`Énoncé${d.figure ? " (avec une figure)" : ""} : ${d.enonce}`, ""] : []),
    `> ${citer(d.question)}`,
    "",
    ...(d.options ? [...d.options.map((o) => `- ${o.lettre}. ${o.t}`), ""] : []),
    `- **Notre réponse** : ${d.notre}`,
    `- **Solveur** (${AVIS.solveur}, confiance : ${d.solveur.confiance}) : ${d.solveur.donne}`,
    `- **Son raisonnement** : ${d.solveur.justification || "(aucun)"}`,
    ...(d.solveur.ambigu ? [`- Jugée ambiguë par le solveur : ${d.solveur.raison_ambigu || "(sans raison)"}`] : []),
    ...(d.second ? [d.second.echec ? `- **Second avis** (${AVIS.second}) : ${d.second.echec}` : `- **Second avis** (${AVIS.second}, confiance : ${d.second.confiance}) : ${d.second.donne} — ${d.second.justification || "(sans raison)"}`] : []),
    ...(d.second && d.second.ambigu ? [`- Jugée ambiguë par le second avis : ${d.second.raison_ambigu || "(sans raison)"}`] : []),
    ...(d.verdict ? [`- **Lecture** : ${d.verdict}.`] : []),
    "",
  ];
  const forts = tous.filter((d) => d.verdict === FORT);
  const out = [
    "# Rapport 34 — le solveur indépendant (crédits de l'API)",
    "",
    `Produit par \`web/scripts/solveur-api.mjs\` le ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC. Premier avis : \`${AVIS.solveur}\` ; second avis, pour les seuls désaccords : \`${AVIS.second}\`. Lots (Message Batches), sortie structurée, effort « high ».`,
    "",
    "> **Un désaccord n'est pas une erreur de la leçon.** C'est une clé peut-être fausse ou une question peut-être ambiguë : il se tranche en refaisant le calcul. Une question qui dépend d'une capture ou d'une figure a pu être mal lue par le modèle. Aucune leçon n'a été corrigée ici.",
    "",
    "## Bilan",
    "",
    `- Leçons traitées : ${bilans.length} sur ${CONNUS.length}${sans.length ? ` (sans bilan : ${sans.join(", ")})` : ""}.`,
    `- Questions posées : ${somme((b) => b.questions)} (${somme((b) => b.questionsLecon)} questions d'étape, ${somme((b) => b.questionsExercice)} questions d'exercice sur ${somme((b) => b.demandes) - somme((b) => b.questionsLecon)} tirages).`,
    `- Accords : ${somme((b) => b.accords)} · désaccords : ${tous.length} · sans réponse : ${somme((b) => b.sansReponse.length)}.`,
    `- Désaccords où les deux modèles s'accordent contre notre clé : **${forts.length}** ; où le second avis rejoint notre clé : ${tous.filter((d) => d.verdict === "le second avis rejoint notre clé").length} ; trois réponses différentes : ${tous.filter((d) => d.verdict === "trois réponses différentes").length}${tous.some((d) => !d.verdict || d.verdict === "second avis manquant") ? ` ; sans second avis : ${tous.filter((d) => !d.verdict || d.verdict === "second avis manquant").length}` : ""}.`,
    `- **Coût réel : ${dollars(total)}** (somme de \`usage\` sur ${reg.filter((l) => l.reel != null).length} lots relevés, prix des lots)${enCours.length ? ` ; ${enCours.length} lot(s) envoyé(s) et non relevé(s), au pire ${dollars(enCours.reduce((s, l) => s + l.pire, 0))}` : ""}.`,
    "",
    "| Leçon | Tirages | Questions | dont étapes | Accords | Désaccords | dont deux modèles contre la clé | Sans réponse | Coût | Par question (1er avis) |",
    "|---|---|---|---|---|---|---|---|---|---|",
    ...bilans.map((b) => `| ${b.lecon} | ${b.tirages} | ${b.questions} | ${b.questionsLecon} | ${b.accords} | ${b.desaccords.length} | ${b.desaccords.filter((d) => d.verdict === FORT).length} | ${b.sansReponse.length} | ${dollars(b.cout.solveur + b.cout.second)} | ${(100 * b.cout.parQuestion).toFixed(2).replace(".", ",")} ¢ |`),
    "",
    `## En tête : les deux modèles s'accordent contre notre clé (${forts.length})`,
    "",
    ...(forts.length ? forts.flatMap(bloc) : ["Aucun.", ""]),
    "## Par leçon",
    "",
    ...bilans.flatMap((b) => {
      const reste = b.desaccords.filter((d) => d.verdict !== FORT).map((d) => ({ ...d, lecon: b.lecon }));
      return [
        `### ${b.lecon}`,
        "",
        `${b.questions} questions posées (${b.questionsLecon} d'étape, ${b.questionsExercice} d'exercice, ${b.tirages} tirage(s) par gabarit) · ${b.accords} accords · ${b.desaccords.length} désaccords${b.desaccords.length - reste.length ? `, dont ${b.desaccords.length - reste.length} en tête de ce rapport` : ""} · ${b.sansReponse.length} sans réponse · ${dollars(b.cout.solveur + b.cout.second)}.`,
        "",
        ...(reste.length ? reste.flatMap(bloc) : []),
        ...(b.sansReponse.length ? ["Sans réponse :", "", ...b.sansReponse.map((s) => `- ${s.ref} : ${s.raison}`), ""] : []),
        ...(b.ambiguesAccord.length ? ["D'accord avec notre clé, mais jugées ambiguës par le solveur :", "", ...b.ambiguesAccord.map((s) => `- ${s.ref} : ${s.raison || "(sans raison)"}`), ""] : []),
        ...(b.nonCouvert.length ? ["Non couvert :", "", ...regrouper(b.nonCouvert).map((s) => `- ${s}`), ""] : []),
      ];
    }),
    "## Le coût, lot par lot",
    "",
    "| Leçon | Avis | Modèle | Demandes | Pire cas estimé avant l'envoi | Réel | Entrée | Écrit au cache | Lu au cache | Sortie |",
    "|---|---|---|---|---|---|---|---|---|---|",
    ...reg.map((l) => `| ${l.lecon} | ${l.avis} | ${l.modele} | ${l.demandes} | ${dollars(l.pire)} | ${l.reel == null ? "non relevé" : dollars(l.reel)} | ${l.usage?.input_tokens ?? ""} | ${l.usage?.cache_creation_input_tokens ?? ""} | ${l.usage?.cache_read_input_tokens ?? ""} | ${l.usage?.output_tokens ?? ""} |`),
    "",
  ];
  fs.mkdirSync(path.dirname(path.resolve(fichier)), { recursive: true });
  fs.writeFileSync(path.resolve(fichier), out.join("\n"));
  console.log(`${fichier} : ${bilans.length} leçon(s), ${tous.length} désaccord(s), ${dollars(total)}.`);
}

/* ------------------------------------------------------------------------------------------------ main */
let code = 0;
try {
  if (LECONS.length) {
    // avant toute lecture d'un moteur : le chargeur d'étapes pose un faux `window`, que le SDK prendrait pour un navigateur
    await ouvrirClient();
    // les lots partent l'un après l'autre (le plafond se vérifie avant chacun), puis se relèvent ensemble
    const envoyes = [];
    for (const nom of LECONS) {
      if (fs.existsSync(path.join(DOSSIER, nom, "bilan.json")) && !a("--a-blanc")) { console.log(`[${nom}] déjà fait (bilan.json), laissé tel quel`); continue; }
      envoyes.push(await traiter(nom));
    }
    if (serveur) serveur.arreter();
    if (!a("--a-blanc")) {
      const faits = await Promise.allSettled(envoyes.map(finir));
      for (const [i, f] of faits.entries()) if (f.status === "rejected") { code = 1; console.error(`[${envoyes[i].nom}] échec : ${f.reason?.message ?? f.reason}`); }
      console.log(`Dépense réelle inscrite dans ${F_DEPENSES} : ${dollars(depenses().reduce((s, l) => s + (l.reel ?? 0), 0))} ; engagé (pire cas des lots non relevés compris) : ${dollars(engage())}.`);
    }
  }
  if (RAPPORT) rapport(RAPPORT);
} catch (e) {
  if (serveur) serveur.arreter();
  console.error(`solveur-api : ${e instanceof Anthropic.APIError ? `erreur de l'API (${e.status ?? "connexion"}) : ${e.message}` : e.stack || e}`);
  code = 1;
}
process.exit(code);
