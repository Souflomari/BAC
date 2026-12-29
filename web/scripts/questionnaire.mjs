/**
 * questionnaire — le contrôle indépendant des clés, par fichiers : un autre modèle (Neon, dans Antigravity)
 * résout chaque question d'une leçon pilote sans connaître notre réponse, puis un script compare.
 *
 *   node scripts/questionnaire.mjs exporter --pilote <nom> [--exercices 3] [--graine 20261203] --sortie <dossier>
 *   node scripts/questionnaire.mjs comparer --pilote <nom> --dossier <dossier>
 *
 * exporter écrit, dans <dossier> :
 *   <nom>-questionnaire.md   les étapes lues par l'élève et les questions, options étiquetées A, B, C dans un ordre
 *                            tiré par la graine ; aucune clé, rétroaction, indice ni correction ;
 *   <nom>-reponses.json      le gabarit à remplir (une entrée par identifiant) ;
 *   figures/                 la figure de chaque tirage d'exercice qui en a une (un tirage ne se rouvre pas à l'écran) ;
 *   ne-pas-lire/<nom>-cle.json   NOTRE clé, que celui qui répond ne doit pas lire.
 * comparer lit les réponses et la clé et écrit <dossier>/<nom>-desaccords.md.
 *
 * Identifiants : L-<cle de l'étape> pour la leçon ; X-<gabarit>-<tirage>-<n> pour un exercice (tirage = graine 1..N du
 * gabarit, comme gemini-cle.mjs ; n = rang de la question). Un désaccord n'est PAS une preuve : on refait le calcul.
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { chargerEtapes, questionDe, texteEtape, brut } from "./lib/pilote-etapes.mjs";
import { presenter as presenterAvec, ligneOpts, etapesParPartie, chargerExercices } from "./lib/questions-pilote.mjs";

const args = process.argv.slice(2);
const commande = args[0];
const val = (nom, def) => { const i = args.indexOf(nom); return i >= 0 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : def; };
const NOM = val("--pilote");
const usage = () => { console.error("usage :\n  node scripts/questionnaire.mjs exporter --pilote <nom> [--exercices 3] [--graine 20261203] --sortie <dossier>\n  node scripts/questionnaire.mjs comparer --pilote <nom> --dossier <dossier>"); process.exit(64); };
if (!NOM || !["exporter", "comparer"].includes(commande)) usage();

const { hasard, CATALOGUE, proche, lireNombre, normaliser } = await chargerExercices();

/** Ce que le texte dit de l'écran : mots qui renvoient à une figure, une courbe, une animation, un montage. */
const MOTS_ECRAN = /\b(?:courbes?|figures?|graphiques?|sch[ée]mas?|oscillogrammes?|[ée]crans?|tableau|diagrammes?|dessin|animation|montage|photos?|images?|caryotypes?|arbre|pointill[ée]s?|fl[èe]ches?|curseurs?|cadran|regarde[sz]?|retourne[sz]?|touche[sz]?|clique[sz]?|glisse[sz]?|d[ée]place[sz]?|allum[ée]es?|barr[ée]es?|lis|lit|lue?s? sur|vois|voit|repr[ée]sent[ée]e?s?|affich[ée]e?s?|[ée]chiquier|cases?|ci-dessus|ci-dessous)\b|ci-(?:dessus|dessous)/i;

/* ------------------------------------------------------------------------------------------------ exporter */
async function exporter() {
  const NB_EX = Number(val("--exercices", 3));
  const GRAINE = Number(val("--graine", 20261203));
  const sortie = val("--sortie");
  if (!sortie) usage();
  const dossier = path.resolve(sortie);
  const rng = hasard(GRAINE);
  const presenter = (opts) => presenterAvec(rng, opts);

  const md = [];
  const cle = {};
  const reponses = [];
  const nouvelle = (id) => { if (cle[id]) throw new Error(`identifiant en double : ${id}`); reponses.push({ id, choix: null, valeur: null, confiance: null, justification: "", ambigu: false, raison_ambigu: "" }); };
  let nEcran = 0;
  const figures = [];

  md.push(
    `# Questionnaire — leçon « ${NOM} »`,
    "",
    `> **Ne lis pas \`ne-pas-lire/\`** : ce dossier contient notre clé, et le contrôle ne vaut que si tu résous sans elle. Ne lis pas non plus le moteur de la leçon, ses outils ni ses exercices dans le dépôt.`,
    "",
    `Pour chaque question : résous-la pour de bon (science et calcul complets), sans deviner d'après la forme des options. Réponds dans \`${NOM}-reponses.json\` : \`choix\` (la lettre d'un QCM, ou le texte demandé), \`valeur\` (le nombre, pour une question numérique, dans l'unité demandée), \`confiance\` (« sûr », « probable » ou « incertain »), \`justification\` (deux lignes au plus), \`ambigu\` et \`raison_ambigu\` (si les données manquent, si deux options se défendent ou si aucune n'est juste).`,
    "",
    `Les étapes sont données dans l'ordre où l'élève les lit ; une question n'utilise que ce qui la précède. Quand une ligne « **À lire à l'écran** » accompagne une question, elle dépend d'une scène ou d'une figure que ce texte ne rend pas : ouvre la page dans le navigateur.`,
    "",
    `Graine de l'ordre des options : ${GRAINE}.`,
    "",
  );

  /* la leçon */
  const { BEATS, STEPS } = await chargerEtapes(NOM);
  let nLecon = 0;
  for (const [beat, liste] of etapesParPartie(STEPS)) {
    const dernier = liste.reduce((d, [st], k) => (questionDe(st) ? k : d), -1);
    if (dernier < 0) continue;
    const nom = (BEATS[beat] && BEATS[beat].name) || `partie ${beat + 1}`;
    md.push(`## Leçon — partie ${beat + 1} : ${brut(nom)}`, "");
    for (const [st, i] of liste.slice(0, dernier + 1)) {
      const P = questionDe(st);
      const txt = texteEtape(st);
      if (!P) { if (txt) md.push(`**Étape ${i + 1}**`, "", txt, ""); continue; }
      const id = `L-${st.cle}`;
      const pr = presenter(P.opts.map((o) => ({ t: brut(o.t), ok: o.ok })));
      nouvelle(id);
      const avant = [];
      for (let j = liste.findIndex(([x]) => x === st) - 1; j >= 0 && !questionDe(liste[j][0]); j--) avant.push(texteEtape(liste[j][0]));
      const ecran = MOTS_ECRAN.test(`${txt} ${avant.join(" ")} ${P.opts.map((o) => brut(o.t)).join(" ")}`);
      if (ecran) nEcran++;
      cle[id] = { type: "qcm", source: "leçon", ref: `étape ${i + 1}, ${st.cle}`, question: txt, options: pr.affichees.map(({ lettre, t }) => ({ lettre, t })), lettre: pr.lettreJuste, ecran };
      md.push(`**Étape ${i + 1} — question \`${id}\`**`, "", txt, "", ...(ecran ? [`À lire à l'écran : /pilote/${NOM}, étape ${i + 1} (${st.cle})`, ""] : []), ligneOpts(pr.affichees), "");
      nLecon++;
    }
  }

  /* les exercices */
  const exo = CATALOGUE[NOM] || [];
  let nExo = 0;
  if (NB_EX > 0 && exo.length) {
    md.push(
      `## Exercices`,
      "",
      `Chaque exercice est indépendant des autres. Un tirage d'exercice ne se rouvre pas à l'écran (les nombres sont tirés au hasard dans le navigateur) : quand l'énoncé a une figure, elle est dans \`figures/\`.`,
      "",
    );
    exo.forEach((ex, e) => {
      for (let g = 1; g <= NB_EX; g++) {
        let t;
        try { t = ex.gen(hasard(g)); } catch (err) { console.error(`[questionnaire] ${ex.id} tirage ${g} : le gabarit plante (${err.message})`); continue; }
        md.push(`### Exercice ${e + 1}, tirage ${g}`, "", brut(t.enonce), "");
        let fichier = null;
        if (t.figure) {
          fichier = `figures/${ex.id}-${g}.svg`;
          figures.push([fichier, String(t.figure)]);
          md.push(`À lire à l'écran : /pilote/${NOM}/exercices, exercice ${e + 1}, tirage ${g}. Ce tirage ne se rouvre pas à l'écran : la figure est dans \`${fichier}\` (ouvre-la dans le navigateur).`, "");
        }
        t.questions.forEach((q, k) => {
          const id = `X-${ex.id}-${g}-${k + 1}`;
          nouvelle(id);
          const base = { source: "exercice", ref: `exercice ${e + 1} (${ex.id}), tirage ${g}, question ${k + 1}`, question: brut(q.q), enonce: brut(t.enonce), ecran: !!t.figure };
          if (t.figure) nEcran++;
          if (q.type === "qcm") {
            const pr = presenter(q.options.map((o) => ({ t: brut(o.t), ok: o.ok })));
            cle[id] = { ...base, type: "qcm", options: pr.affichees.map(({ lettre, t }) => ({ lettre, t })), lettre: pr.lettreJuste };
            md.push(`**Question \`${id}\`** (QCM) : ${brut(q.q)}`, "", ligneOpts(pr.affichees), "");
          } else if (q.type === "nombre") {
            cle[id] = { ...base, type: "nombre", valeur: q.reponse, tol: q.tol, unite: q.unite || "" };
            md.push(`**Question \`${id}\`** (valeur numérique) : ${brut(q.q)}`, "", q.unite ? `Unité attendue : ${q.unite}. Donne la valeur numérique seule, dans cette unité (champ \`valeur\`).` : "Donne la valeur numérique seule, dans l'unité demandée par la question (champ `valeur`).", "");
          } else {
            cle[id] = { ...base, type: "texte", reponse: q.reponse, variantes: q.variantes || [] };
            md.push(`**Question \`${id}\`** (réponse écrite) : ${brut(q.q)}`, "", ...(q.aide ? [`Format attendu : ${brut(q.aide)}`, ""] : []));
          }
          nExo++;
        });
      }
    });
  }

  mkdirSync(path.join(dossier, "ne-pas-lire"), { recursive: true });
  if (figures.length) mkdirSync(path.join(dossier, "figures"), { recursive: true });
  // Hors de la page, les figures n'ont plus les variables de couleur du site : sans elles, les traits
  // (axes, courbes) ne se dessinent pas. On les pose dans la figure elle-même, sur fond blanc.
  const teinte = (nom) =>
    /text-primary/.test(nom) ? "black" : /text-secondary/.test(nom) ? "dimgray" : /text-/.test(nom) ? "gray"
    : /signal/.test(nom) ? "firebrick" : /border/.test(nom) ? "silver" : /surface-base/.test(nom) ? "white"
    : /surface/.test(nom) ? "whitesmoke" : "gray";
  const autonome = (svg) => {
    const s = svg.includes("xmlns") || !/^\s*<svg/.test(svg) ? svg : svg.replace(/^\s*<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
    const noms = [...new Set(s.match(/--[a-z0-9-]+/g) || [])];
    const style = `<style>svg{background:white;${noms.map((n) => `${n}:${teinte(n)}`).join(";")}}</style>`;
    return s.replace(/^(\s*<svg[^>]*>)/, `$1${style}`);
  };
  for (const [f, svg] of figures) writeFileSync(path.join(dossier, f), autonome(svg));
  writeFileSync(path.join(dossier, `${NOM}-questionnaire.md`), md.join("\n"));
  writeFileSync(path.join(dossier, `${NOM}-reponses.json`), JSON.stringify(reponses, null, 2) + "\n");
  writeFileSync(path.join(dossier, "ne-pas-lire", `${NOM}-cle.json`), JSON.stringify({ pilote: NOM, graine: GRAINE, exercices_par_gabarit: NB_EX, cle }, null, 2) + "\n");
  console.log(JSON.stringify({ pilote: NOM, questions: reponses.length, lecon: nLecon, exercices: nExo, a_lire_a_l_ecran: nEcran, figures: figures.length }));
}

/* ------------------------------------------------------------------------------------------------ comparer */
function comparer() {
  const dossier = path.resolve(val("--dossier", ""));
  if (!val("--dossier")) usage();
  const fR = path.join(dossier, `${NOM}-reponses.json`);
  const fC = path.join(dossier, "ne-pas-lire", `${NOM}-cle.json`);
  for (const f of [fR, fC]) if (!existsSync(f)) { console.error(`introuvable : ${f}`); process.exit(66); }
  const brutR = JSON.parse(readFileSync(fR, "utf8"));
  const liste = Array.isArray(brutR) ? brutR : brutR.reponses;
  if (!Array.isArray(liste)) { console.error("le fichier de réponses doit être un tableau d'entrées {id, choix, valeur, …}"); process.exit(65); }
  const { cle } = JSON.parse(readFileSync(fC, "utf8"));
  const rep = new Map(liste.map((r) => [String(r.id), r]));
  const inconnus = [...rep.keys()].filter((k) => !cle[k]);

  const vide = (v) => v == null || (typeof v === "string" && !v.trim());
  const fmt = (v) => (Number.isFinite(v) ? String(Number(v.toPrecision(6))).replace(".", ",") : "illisible");
  const resultats = [];
  for (const [id, k] of Object.entries(cle)) {
    const r = rep.get(id);
    const R = { id, k, r, statut: "sans réponse", donne: "" };
    resultats.push(R);
    if (!r) continue;
    if (k.type === "qcm") {
      if (vide(r.choix)) continue;
      const m = String(r.choix).trim().toUpperCase().match(/^[A-E]/);
      R.donne = m ? m[0] : "?";
      R.statut = R.donne === k.lettre ? "accord" : "désaccord";
    } else if (k.type === "nombre") {
      const brutV = !vide(r.valeur) ? r.valeur : r.choix;
      if (vide(brutV)) continue;
      const v = typeof brutV === "number" ? brutV : lireNombre(String(brutV).replace(/[^\d,.\-−+eE×x^()/ ]/g, " ").trim().split(/\s+/)[0]);
      R.valeurDonnee = v;
      R.donne = fmt(v);
      R.statut = Number.isFinite(v) && proche(v, k.valeur, k.tol) ? "accord" : "désaccord";
    } else {
      const t = !vide(r.choix) ? r.choix : r.valeur;
      if (vide(t)) continue;
      R.donne = String(t);
      const n = normaliser(String(t));
      R.statut = [k.reponse, ...(k.variantes || [])].some((x) => normaliser(x) === n) ? "accord" : "désaccord";
    }
  }
  const de = (s) => resultats.filter((x) => x.statut === s);
  const ambigus = resultats.filter((x) => x.r && x.r.ambigu);

  const notreReponse = (k) => (k.type === "qcm" ? `${k.lettre} — ${(k.options.find((o) => o.lettre === k.lettre) || {}).t}` : k.type === "nombre" ? `${fmt(k.valeur)} ${k.unite} (tolérance ${JSON.stringify(k.tol)})` : `${k.reponse}${k.variantes && k.variantes.length ? ` (variantes admises : ${k.variantes.join(" ; ")})` : ""}`);
  const sonChoix = (R) => (R.k.type === "qcm" ? `${R.donne}${(R.k.options.find((o) => o.lettre === R.donne) || {}).t ? ` — ${R.k.options.find((o) => o.lettre === R.donne).t}` : ""}` : R.donne);
  const conf = (R) => (R.r.confiance ? `confiance : ${R.r.confiance}` : "confiance non indiquée");
  const bloc = (R) => [
    `### ${R.id} — ${R.k.ref}`,
    "",
    ...(R.k.enonce ? [`Énoncé : ${R.k.enonce}`, ""] : []),
    `> ${R.k.question.replace(/\n/g, "\n> ")}`,
    "",
    ...(R.k.type === "qcm" ? [...R.k.options.map((o) => `- ${o.lettre}. ${o.t}`), ""] : []),
    `- **Réponse donnée** (${conf(R)}) : ${sonChoix(R)}`,
    `- **Justification donnée** : ${String(R.r.justification || "(aucune)").replace(/\n/g, " ")}`,
    ...(R.r.ambigu ? [`- Jugée ambiguë par celui qui répond : ${R.r.raison_ambigu || "(sans raison)"}`] : []),
    `- **Notre réponse** : ${notreReponse(R.k)}`,
  ].join("\n");

  const desaccords = de("désaccord");
  const sans = de("sans réponse");
  const total = resultats.length;
  const out = [
    `# Désaccords — leçon « ${NOM} »`,
    "",
    `Date ${new Date().toISOString().slice(0, 16).replace("T", " ")} · ${total} questions.`,
    "",
    "> **Un désaccord n'est pas une preuve.** Il dit que notre clé, la réponse donnée ou la question est en défaut : il se vérifie en refaisant le calcul, étape par étape, avant de conclure. Une question dont l'énoncé dépend d'une figure a pu être mal lue.",
    "",
    ...(inconnus.length ? [`**Identifiants du fichier de réponses absents de la clé** : ${inconnus.join(", ")}`, ""] : []),
    `## Désaccords (${desaccords.length})`,
    "",
    ...(desaccords.length ? desaccords.flatMap((R) => [bloc(R), ""]) : ["Aucun.", ""]),
    `## Questions jugées ambiguës (${ambigus.length})`,
    "",
    ...(ambigus.length ? ambigus.map((R) => `- **${R.id}** — ${R.k.ref} : ${R.r.raison_ambigu || "(sans raison)"} (${R.statut})`) : ["Aucune."]),
    "",
    `## Questions sans réponse (${sans.length})`,
    "",
    ...(sans.length ? sans.map((R) => `- ${R.id} — ${R.k.ref}`) : ["Aucune."]),
    "",
    "## Décompte",
    "",
    `- Questions : ${total} (leçon : ${resultats.filter((x) => x.k.source === "leçon").length}, exercices : ${resultats.filter((x) => x.k.source === "exercice").length})`,
    `- Accords : ${de("accord").length} · désaccords : ${desaccords.length} · sans réponse : ${sans.length} · jugées ambiguës : ${ambigus.length}`,
    `- Parmi les désaccords, confiance de celui qui répond : ${["sûr", "probable", "incertain"].map((c) => `${c} ${desaccords.filter((d) => d.r.confiance === c).length}`).join(", ")}${desaccords.some((d) => !["sûr", "probable", "incertain"].includes(d.r.confiance)) ? `, non indiquée ${desaccords.filter((d) => !["sûr", "probable", "incertain"].includes(d.r.confiance)).length}` : ""}`,
    "",
  ].join("\n");
  const f = path.join(dossier, `${NOM}-desaccords.md`);
  writeFileSync(f, out);
  console.log(`${f} : ${desaccords.length} désaccord(s), ${ambigus.length} ambiguë(s), ${sans.length} sans réponse, ${de("accord").length} accord(s) sur ${total}.`);
}

if (commande === "exporter") await exporter();
else comparer();
