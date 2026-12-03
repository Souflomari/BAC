/**
 * gemini-cle — le solveur indépendant : un modèle d'une autre famille RÉSOUT nos questions sans voir notre clé.
 *
 *   node scripts/gemini-cle.mjs --pilote <nom> [--exercices N] [--modele m[,m2]] [--sortie dossier]
 *                               [--sans-lecon] [--limite K] [--graine S]
 *
 *   --exercices N   tirages par gabarit d'exercice (défaut 3 ; 0 = pas d'exercices)
 *   --sans-lecon    saute les questions de la leçon (n'essaie que les exercices)
 *   --limite K      au plus K requêtes (essais peu chers)
 *   --graine S      graine de l'ordre des options (défaut : tirée ; elle est inscrite dans le rapport)
 *   --sortie        dossier du rapport (défaut web/.gemini-rapports/, ignoré par git)
 *
 * Pour chaque étape à question d'une leçon, le modèle reçoit le texte de la partie jusqu'à la question, les trois
 * options dans un ordre tiré au hasard, SANS la clé, et doit résoudre (science et calcul complets). Pour chaque
 * exercice, N tirages (graines 1..N) : QCM comme ci-dessus, nombre calculé comparé à NOTRE réponse calculée avec la
 * tolérance du gabarit, texte comparé après normalisation. Les questions d'une partie (ou d'un gabarit) partent dans
 * UNE requête, mais ne contiennent que énoncés et options : aucune clé, aucune correction, aucune rétroaction.
 *
 * Un désaccord n'est PAS une preuve : c'est une demande de vérification (clé fausse, modèle faux ou question ambiguë).
 * Ce que le modèle ne voit pas : la scène (figures, titres, légendes) ; une question qui en dépend sort « ambiguë ».
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { demander, bilan, BudgetAtteint, AucunModele, chaine } from "./gemini.mjs";
import { chargerEtapes, questionDe, texteEtape, brut, WEB, PILOTE } from "./lib/pilote-etapes.mjs";

const args = process.argv.slice(2);
const val = (nom, def) => { const i = args.indexOf(nom); return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : def; };
const PILOTE_NOM = val("--pilote");
if (!PILOTE_NOM) { console.error("usage : node scripts/gemini-cle.mjs --pilote <nom> [--exercices N] [--modele m] [--sortie dossier]"); process.exit(64); }
const NB_EX = Number(val("--exercices", 3));
const SORTIE = path.resolve(val("--sortie", path.join(WEB, ".gemini-rapports")));
const LIMITE = Number(val("--limite", Infinity));
const GRAINE = Number(val("--graine", 1 + Math.floor(Math.random() * 1e6)));
const SANS_LECON = args.includes("--sans-lecon");
const PARALLELE = Number(process.env.GEMINI_PARALLELE) > 0 ? Number(process.env.GEMINI_PARALLELE) : 2;

const { hasard } = await import(pathToFileURL(path.join(PILOTE, "exercices/hasard.js")).href);
const rng = hasard(GRAINE);
const LETTRES = ["A", "B", "C", "D", "E"];

const SYSTEME = `Tu es un candidat expert au baccalauréat marocain (2ème Bac, filières scientifiques, programme officiel, en français) et tu corriges des questions qu'un autre auteur a écrites. Pour CHAQUE question : résous-la toi-même, science et calculs complets (écris le calcul dans « calcul »), sans deviner d'après la forme des options (longueur, précision, ordre). N'utilise que ce que le texte fourni établit avant la question, plus le programme officiel. Si les données manquent (une figure, une courbe ou une valeur que tu ne vois pas dans le texte), si deux options sont défendables ou si aucune n'est juste, mets « ambigu » à vrai et dis pourquoi dans « raison_ambigu » ; tu choisis quand même la réponse la plus probable. « confiance » : « sûr » (tu as fait le calcul et tu es certain), « probable », « incertain ». « justification » : deux lignes au plus. N'invente aucune donnée.`;

function schema(avecNombres) {
  return {
    type: "object",
    properties: {
      reponses: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string", description: "l'identifiant de la question, recopié" },
            calcul: { type: "string", description: "ta résolution, concise mais complète" },
            choix: { type: "string", description: avecNombres ? "pour un QCM la lettre de l'option ; pour un calcul la valeur numérique seule, dans l'unité demandée (ex. 4.7e-3) ; pour une réponse écrite le texte demandé" : "la lettre de l'option choisie" },
            confiance: { type: "string", enum: ["sûr", "probable", "incertain"] },
            justification: { type: "string" },
            ambigu: { type: "boolean" },
            raison_ambigu: { type: "string" },
          },
          required: ["id", "calcul", "choix", "confiance", "justification", "ambigu", "raison_ambigu"],
        },
      },
    },
    required: ["reponses"],
  };
}

/** Mélange les options (ordre tiré au hasard) et rend { affichees:[{lettre,t,ok}], lettreJuste }. */
function presenter(opts) {
  const m = rng.melange(opts.map((o) => ({ t: o.t, ok: !!o.ok })));
  const affichees = m.map((o, i) => ({ ...o, lettre: LETTRES[i] }));
  return { affichees, lettreJuste: affichees.find((o) => o.ok).lettre };
}
const ligneOpts = (aff) => aff.map((o) => `   ${o.lettre}. ${o.t}`).join("\n");

const items = []; // toutes les questions posées, avec leur clé (jamais envoyée)
const requetes = []; // { titre, texte, schema, items:[...] }

/* ------------------------------ la leçon ------------------------------ */
let etapes = null;
if (!SANS_LECON) {
  etapes = await chargerEtapes(PILOTE_NOM);
  const { BEATS, STEPS } = etapes;
  let nq = 0;
  const parBeat = new Map();
  STEPS.forEach((st, i) => { (parBeat.get(st.beat ?? 0) || parBeat.set(st.beat ?? 0, []).get(st.beat ?? 0)).push([st, i]); });
  for (const [beat, liste] of parBeat) {
    const dernier = liste.reduce((d, [st], k) => (questionDe(st) ? k : d), -1);
    if (dernier < 0) continue;
    const blocs = [];
    const them = [];
    liste.slice(0, dernier + 1).forEach(([st, i]) => {
      const P = questionDe(st);
      const txt = texteEtape(st);
      if (!P) { if (txt) blocs.push(`[Étape ${i + 1}]\n${txt}`); return; }
      const id = `Q${++nq}`;
      const pr = presenter(P.opts.map((o) => ({ t: brut(o.t), ok: o.ok })));
      items.push({ source: "leçon", id, ref: `${st.cle} (étape ${i + 1})`, question: txt, type: "qcm", affichees: pr.affichees, lettreJuste: pr.lettreJuste });
      them.push(id);
      blocs.push(`[Étape ${i + 1}]\n${txt}\n>>> QUESTION ${id} — choisis une option :\n${ligneOpts(pr.affichees)}`);
    });
    const nom = (BEATS[beat] && BEATS[beat].name) || `partie ${beat + 1}`;
    requetes.push({
      titre: `leçon · ${nom}`,
      ids: them,
      texte: `Leçon « ${PILOTE_NOM} » — partie « ${brut(nom)} ». Voici le texte de la partie dans l'ordre où l'élève le lit. Les questions sont insérées là où l'élève les rencontre : réponds à chacune avec ce qui la précède (ce qui la suit ne compte pas). Les figures et les animations ne te sont pas montrées.\n\n${blocs.join("\n\n")}\n\nRéponds à ${them.join(", ")}.`,
      schema: schema(false),
    });
  }
}

/* ----------------------------- les exercices ----------------------------- */
const { CATALOGUE } = await import(pathToFileURL(path.join(PILOTE, "exercices/catalogue.js")).href);
const { proche } = await import(pathToFileURL(path.join(PILOTE, "exercices/nombre.js")).href);
const { lireNombre } = await import(pathToFileURL(path.join(PILOTE, "exercices/nombre.js")).href);
const { normaliser } = await import(pathToFileURL(path.join(PILOTE, "exercices/modele.js")).href);

const exo = (CATALOGUE[PILOTE_NOM] || []);
if (NB_EX > 0) {
  for (const ex of exo) {
    const blocs = [];
    const ids = [];
    for (let g = 1; g <= NB_EX; g++) {
      let t;
      try { t = ex.gen(hasard(g)); } catch (e) { console.error(`[cle] ${ex.id} graine ${g} : le gabarit plante (${e.message})`); continue; }
      const tete = `=== Exercice ${ex.id}-${g} ===\n${brut(t.enonce)}${t.figure ? "\n(Une figure accompagne cet énoncé ; elle ne t'est pas montrée.)" : ""}`;
      const qs = [];
      t.questions.forEach((q, k) => {
        const id = `${ex.id}-${g}-q${k + 1}`;
        ids.push(id);
        if (q.type === "qcm") {
          const pr = presenter(q.options);
          items.push({ source: "exercice", id, ref: `${ex.id}, tirage ${g}, question ${k + 1}`, question: brut(q.q), type: "qcm", enonce: brut(t.enonce), affichees: pr.affichees, lettreJuste: pr.lettreJuste, figure: !!t.figure });
          qs.push(`>>> QUESTION ${id} (QCM) : ${brut(q.q)}\n${ligneOpts(pr.affichees)}`);
        } else if (q.type === "nombre") {
          items.push({ source: "exercice", id, ref: `${ex.id}, tirage ${g}, question ${k + 1}`, question: brut(q.q), type: "nombre", enonce: brut(t.enonce), reponse: q.reponse, tol: q.tol, unite: q.unite || "", figure: !!t.figure });
          qs.push(`>>> QUESTION ${id} (valeur numérique) : ${brut(q.q)}${q.unite ? `\n   Unité attendue : ${q.unite}. Donne la valeur numérique seule, dans cette unité.` : "\n   Donne la valeur numérique seule, dans l'unité demandée par la question."}`);
        } else {
          items.push({ source: "exercice", id, ref: `${ex.id}, tirage ${g}, question ${k + 1}`, question: brut(q.q), type: "texte", enonce: brut(t.enonce), reponse: q.reponse, variantes: q.variantes || [], figure: !!t.figure });
          qs.push(`>>> QUESTION ${id} (réponse écrite) : ${brut(q.q)}${q.aide ? `\n   Format attendu : ${brut(q.aide)}` : ""}`);
        }
      });
      blocs.push(`${tete}\n\n${qs.join("\n\n")}`);
    }
    if (ids.length)
      requetes.push({ titre: `exercice · ${ex.id}`, ids, texte: `Exercices de la leçon « ${PILOTE_NOM} ». Chaque exercice est indépendant des autres. Réponds à chaque question avec les données de son énoncé. Dans « choix » : la lettre pour un QCM, la valeur numérique seule (point décimal, notation 4.7e-3 permise) pour un calcul, le texte demandé pour une réponse écrite.\n\n${blocs.join("\n\n")}\n\nRéponds à : ${ids.join(", ")}.`, schema: schema(true) });
  }
}

/* ------------------------------ l'exécution ------------------------------ */
const debut = Date.now();
const aFaire = requetes.slice(0, LIMITE);
const parId = new Map(items.map((it) => [it.id, it]));
const modelesServis = new Set();
const echecs = [];
let arret = null;
console.error(`[cle] ${PILOTE_NOM} : ${items.length} questions en ${requetes.length} requêtes${aFaire.length < requetes.length ? ` (limitées à ${aFaire.length})` : ""} ; chaîne : ${chaine().join(" → ")} ; plafond ${bilan().plafond_usd} $`);
let suivant = 0;
async function travailleur() {
  while (!arret) {
    const i = suivant++;
    if (i >= aFaire.length) return;
    const r = aFaire[i];
    try {
      const rep = await demander({ script: "gemini-cle", systeme: SYSTEME, parties: [r.texte], schema: r.schema, temperature: 0.2 });
      modelesServis.add(rep.modele);
      for (const x of rep.json.reponses || []) {
        const it = parId.get(String(x.id));
        if (it && !it.rendu) it.rendu = { ...x, modele: rep.modele };
      }
      console.error(`[cle] ${r.titre} : ${rep.modele}, ${rep.usage.entree}+${rep.usage.sortie} jetons, ${(rep.usage.duree_ms / 1000).toFixed(0)} s`);
    } catch (e) {
      if (e instanceof BudgetAtteint) { arret = e.message; }
      else if (e instanceof AucunModele) { echecs.push(`${r.titre} : ${e.message}`); }
      else { echecs.push(`${r.titre} : ${e.message}`); }
    }
  }
}
await Promise.all(Array.from({ length: Math.min(PARALLELE, aFaire.length) }, travailleur));

/* ------------------------------- le verdict ------------------------------- */
const textes = (aff) => Object.fromEntries(aff.map((o) => [o.lettre, o.t]));
for (const it of items) {
  const x = it.rendu;
  if (!x) { it.statut = "sans réponse"; continue; }
  if (it.type === "qcm") {
    const l = String(x.choix).trim().toUpperCase().match(/[A-E]/);
    it.choixModele = l ? l[0] : "?";
    it.statut = it.choixModele === it.lettreJuste ? "accord" : "désaccord";
  } else if (it.type === "nombre") {
    const v = lireNombre(String(x.choix).replace(/[^\d,.\-−+eE×x^()/ ]/g, " ").trim().split(/\s+/)[0]);
    it.valeurModele = v;
    it.statut = Number.isFinite(v) && proche(v, it.reponse, it.tol) ? "accord" : "désaccord";
  } else {
    const n = normaliser(x.choix);
    it.statut = [it.reponse, ...it.variantes].some((r) => normaliser(r) === n) ? "accord" : "désaccord";
  }
}

const dur = ((Date.now() - debut) / 1000).toFixed(0);
const b = bilan();
const n = (s) => items.filter((it) => it.statut === s).length;
const sansFigure = (it) => it.statut === "désaccord" && it.rendu.ambigu && it.rendu.confiance === "incertain" && /figure|courbe|sch[ée]ma|graphique|oscillogramme|image/i.test(it.rendu.raison_ambigu || "");
const tousDesaccords = items.filter((it) => it.statut === "désaccord");
const desaccords = tousDesaccords.filter((it) => !sansFigure(it));
const nonConcluants = tousDesaccords.filter(sansFigure);
const ambigus = items.filter((it) => it.rendu && it.rendu.ambigu);
const fmtNombre = (v) => (Number.isFinite(v) ? String(Number(v.toPrecision(6))).replace(".", ",") : "illisible");

function bloc(it) {
  const x = it.rendu;
  const L = [`### ${it.id} — ${it.ref} (${it.source})`, "", ...(it.enonce ? [`Énoncé : ${it.enonce}`, ""] : []), `> ${it.question.replace(/\n/g, "\n> ")}`, ""];
  if (it.type === "qcm") {
    const t = textes(it.affichees);
    L.push(...it.affichees.map((o) => `- ${o.lettre}. ${o.t}`), "", `- **Notre clé** : ${it.lettreJuste} — ${t[it.lettreJuste]}`);
    if (x) L.push(`- **Le modèle** (${x.modele}, ${x.confiance}) : ${it.choixModele}${t[it.choixModele] ? ` — ${t[it.choixModele]}` : ""}`);
  } else if (it.type === "nombre") {
    L.push(`- **Notre réponse calculée** : ${fmtNombre(it.reponse)} ${it.unite} (tolérance ${JSON.stringify(it.tol)})`);
    if (x) L.push(`- **Le modèle** (${x.modele}, ${x.confiance}) : ${fmtNombre(it.valeurModele)} (écrit : « ${x.choix} »)`);
  } else {
    L.push(`- **Notre réponse** : ${it.reponse}`);
    if (x) L.push(`- **Le modèle** (${x.modele}, ${x.confiance}) : ${x.choix}`);
  }
  if (x) {
    L.push(`- Justification du modèle : ${String(x.justification).replace(/\n/g, " ")}`);
    if (x.ambigu) L.push(`- Jugée ambiguë par le modèle : ${x.raison_ambigu}`);
    if (it.statut === "désaccord") L.push(`- Calcul du modèle : ${String(x.calcul).replace(/\n/g, " ").slice(0, 700)}`);
  }
  if (it.figure) L.push("- (l'exercice a une figure que le modèle n'a pas vue)");
  return L.join("\n");
}

const md = [
  `# Solveur indépendant — ${PILOTE_NOM}`,
  "",
  `Date ${new Date().toISOString().slice(0, 16).replace("T", " ")} · modèle(s) servi(s) : ${[...modelesServis].join(", ") || "aucun"} · graine de l'ordre des options ${GRAINE} · durée ${dur} s.`,
  "",
  "> **Un désaccord n'est pas une preuve.** Il dit que la clé, le modèle ou la question est en défaut, et que quelqu'un doit refaire le calcul avant de trancher. Le modèle n'a vu ni les scènes ni les figures : une question qui en dépend a pu être jugée ambiguë ou ratée à tort.",
  "",
  ...(arret ? [`**Exécution interrompue** : ${arret}`, ""] : []),
  ...(echecs.length ? ["**Requêtes sans réponse** :", ...echecs.map((e) => `- ${e}`), ""] : []),
  `## Désaccords (${desaccords.length})`,
  "",
  ...(desaccords.length ? desaccords.map(bloc).flatMap((s) => [s, ""]) : ["Aucun.", ""]),
  `## Désaccords non concluants : la figure manquait au modèle (${nonConcluants.length})`,
  "",
  ...(nonConcluants.length ? ["Le modèle dit n'avoir pas pu lire la figure ou la courbe (confiance « incertain ») : son choix est un tirage, pas un avis. À faire juger par un relecteur qui voit l'écran.", "", ...nonConcluants.map((it) => `- **${it.id}** — ${it.ref} : notre ${it.type === "qcm" ? "clé " + it.lettreJuste : "réponse " + fmtNombre(it.reponse)} ; ${it.rendu.raison_ambigu}`), ""] : ["Aucun.", ""]),
  `## Questions jugées ambiguës par le modèle (${ambigus.length})`,
  "",
  ...(ambigus.length ? ambigus.map((it) => `- **${it.id}** — ${it.ref} : ${it.rendu.raison_ambigu} (${it.statut})`) : ["Aucune."]),
  "",
  "## Décompte",
  "",
  `- Questions posées : ${items.length} (leçon : ${items.filter((i) => i.source === "leçon").length}, exercices : ${items.filter((i) => i.source === "exercice").length})`,
  `- Accords : ${n("accord")} · désaccords : ${desaccords.length} (+ ${nonConcluants.length} non concluants, figure absente) · sans réponse : ${n("sans réponse")} · jugées ambiguës : ${ambigus.length}`,
  `- Parmi les désaccords, confiance du modèle : ${["sûr", "probable", "incertain"].map((c) => `${c} ${desaccords.filter((d) => d.rendu.confiance === c).length}`).join(", ")}`,
  `- Requêtes : ${b.appels} · jetons ${b.entree} en entrée, ${b.sortie} en sortie · coût estimé ${b.cout_usd.toFixed(3)} $ (prix rapportés, à revérifier ; plafond ${b.plafond_usd} $)`,
  "",
].join("\n");

mkdirSync(SORTIE, { recursive: true });
const base = path.join(SORTIE, `cle-${PILOTE_NOM}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`);
writeFileSync(`${base}.md`, md);
writeFileSync(`${base}.json`, JSON.stringify({ pilote: PILOTE_NOM, graine: GRAINE, modeles: [...modelesServis], interrompu: arret, echecs, bilan: b, duree_s: Number(dur), items: items.map(({ affichees, rendu, ...r }) => ({ ...r, options: affichees, modele: rendu })) }, null, 2));
console.log(md);
console.error(`[cle] rapport : ${base}.md et .json`);
process.exit(echecs.length && !items.some((i) => i.rendu) ? 2 : 0);
