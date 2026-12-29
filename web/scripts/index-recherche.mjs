/**
 * index-recherche — ce que la recherche du site sait de l'INTÉRIEUR des leçons interactives : le nom de leurs
 * parties, et les mots de leurs fiches, chacun avec l'étape où il se trouve.
 *
 *   node --no-warnings scripts/index-recherche.mjs            réécrit public/pilote/recherche.json
 *   node --no-warnings scripts/index-recherche.mjs --verifie  échoue si le fichier n'est plus à jour
 *
 * Le fichier est chargé quand l'élève tape dans la recherche, jamais avant. `test-recherche.mjs` tient --verifie.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { WEB, chargerEtapes, brut } from "./lib/pilote-etapes.mjs";
import jitiFactory from "jiti";
import { fileURLToPath } from "node:url";

export const FICHIER = path.join(WEB, "public/pilote/recherche.json");
// des parties qui portent le même nom dans toutes les leçons : elles n'aident pas à trouver
const COMMUNES = /^(ce qu’il faut savoir|l’énigme|retour |au bac|bilan|pour finir|programme sm$)/i;

export async function construireIndex() {
  const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
  const { PILOTES_PROPOSES } = jiti(path.join(WEB, "src/lib/pilotes.ts"));
  const index = [];
  for (const { cle } of PILOTES_PROPOSES) {
    const { BEATS, STEPS, mots } = await chargerEtapes(cle);
    const rang = (st) => (st.cle != null ? String(st.cle) : String(STEPS.indexOf(st)));
    const p = () => BEATS.map((b, k) => [STEPS.find((s) => s.beat === k), b.name]).filter(([s, nom]) => s && !COMMUNES.test(nom)).map(([s, nom]) => [rang(s), net(nom)]);
    // la première étape dont le texte ouvre la fiche du mot
    const texte = (s) => { try { return JSON.stringify([typeof s.text === "function" ? s.text() : s.text, s.pari, s.verifie, s.deriv]); } catch { return ""; } };
    // « pK_A » s'écrit pKA dans la recherche, comme l'élève le tape
    const net = (t) => brut(t).replace(/\^−/g, "⁻").replace(/_/g, "");
    const m = Object.entries(mots).map(([c, f]) => [STEPS.find((s) => new RegExp(`\\[\\[${c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[|\\]]`).test(texte(s))), net(f.t || c)]).filter(([s]) => s).map(([s, t]) => [rang(s), t]);
    index.push({ l: cle, p: p(), m });
  }
  return JSON.stringify(index) + "\n";
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const neuf = await construireIndex();
  if (process.argv.includes("--verifie")) {
    if (readFileSync(FICHIER, "utf8") !== neuf) { console.error("public/pilote/recherche.json n'est plus à jour : node --no-warnings scripts/index-recherche.mjs"); process.exit(1); }
    console.log("index de recherche à jour ✓");
  } else { writeFileSync(FICHIER, neuf); console.log(`écrit : ${neuf.length} caractères`); }
}
