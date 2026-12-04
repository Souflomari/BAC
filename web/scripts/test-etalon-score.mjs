// etalon-score.mjs : l'appariement par clé et les rappels, sur des données fabriquées.
import test from "node:test";
import assert from "node:assert/strict";
import { comparer, lireRelecture, normaliser, cles } from "./etalon-score.mjs";

const CAS = {
  id: "essai-1", lecon: "essai", commit: "0123456789abcdef0123456789abcdef01234567", usage: "mesure",
  defauts: [
    { n: 1, gravite: "bloquant", cle: "triangle-L", type: "reponse-avant-question", visible: "statique", resume: "sous-titre qui donne L" },
    { n: 2, gravite: "bloquant", cle: "surtension", type: "etat-intermediaire-faux", visible: "revelation", resume: "le courant saute" },
    { n: 3, gravite: "a-corriger", cle: "q1", type: "forme-des-options", visible: "statique", resume: "bonne option seule chiffrée" },
    { n: 3, gravite: "a-corriger", cle: "exercice 2", type: "forme-des-options", visible: "statique", resume: "bonne option seule chiffrée" },
    { n: 4, gravite: "a-corriger", cle: "bilan", type: "autre", visible: "statique", resume: "score incomplet" },
  ],
};
const P = (cle, defaut = "constat") => ({ cle, defaut, preuve: "capture", correction: "corriger" });

test("tout retrouvé : rappel de 100 % partout, rien à arbitrer", () => {
  const r = comparer(CAS, {
    bloquants: [P("triangle-L"), P("surtension")],
    aCorriger: [P("q1"), P("Exercice 2"), P("fin")],
    aDiscuter: [],
  });
  assert.deepEqual([r.rappel.bloquants.retrouves, r.rappel.bloquants.total], [2, 2]);
  assert.deepEqual([r.rappel.ensemble.retrouves, r.rappel.ensemble.total], [5, 5]);
  assert.deepEqual([r.rappel.points.retrouves, r.rappel.points.total], [4, 4]);
  assert.equal(r.rappel.parVisible.revelation.rappel, 1);
  assert.equal(r.aArbitrer.length, 0);
  assert.equal(r.defauts[1].constats[0].gravite, "bloquant");
});

test("rien retrouvé : rappel nul, et un constat « à discuter » ne compte pas", () => {
  const r = comparer(CAS, { bloquants: [], aCorriger: [], aDiscuter: [P("triangle-L"), P("q1")] });
  assert.equal(r.rappel.bloquants.rappel, 0);
  assert.equal(r.rappel.ensemble.retrouves, 0);
  assert.equal(r.rappel.parType["forme-des-options"].total, 2);
  assert.ok(r.defauts.every((d) => !d.retrouve));
  assert.equal(r.aArbitrer.length, 0);
});

test("clé à casse, espaces et guillemets différents : retrouvée", () => {
  assert.equal(normaliser("  `Triangle-l` "), "triangle-l");
  assert.equal(normaliser("« SURTENSION »"), "surtension");
  assert.equal(normaliser("ex. 2"), "exercice 2");
  assert.equal(normaliser("Exercice n° 2 (rl-unites)"), "exercice 2");
  assert.deepEqual(cles("`triangle-L`, `r-palier`"), ["triangle-l", "r-palier"]);
  assert.deepEqual(cles("q1 et q2"), ["q1", "q2"]);
  const r = comparer(CAS, { bloquants: [P(" TRIANGLE-l ")], aCorriger: [P("“Q1”")] });
  assert.equal(r.defauts[0].retrouve, true);
  assert.equal(r.defauts[2].retrouve, true);
  assert.equal(r.rappel.bloquants.retrouves, 1);
});

test("constat hors liste : à arbitrer, sans changer le rappel", () => {
  const r = comparer(CAS, { bloquants: [P("triangle-L"), P("oscillo", "sous-titre qui décrit les voies")], aCorriger: [P("etincelle")] });
  assert.deepEqual(r.aArbitrer.map((c) => c.cle), ["oscillo", "etincelle"]);
  assert.equal(r.aArbitrer[0].gravite, "bloquant");
  assert.equal(r.rappel.ensemble.retrouves, 1);
});

test("repli Markdown : sections par titre, clé en tête de ligne, en-tête cité ignoré", () => {
  const md = [
    "> Relu sur le commit `0123abcd`, à `1280 × 800`.",
    "## Bloquant",
    "1. **`surtension`** : le courant saute (`dipole-rl-moteur.js` l. 12).",
    "## À corriger",
    "2. Exercice 2 : la bonne option est la seule chiffrée.",
    "3. **`oscillo`** : sous-titre.",
    "## À discuter",
    "- `q1` : à voir.",
    "## Décompte",
    "- **Bloquant** : 1 (`surtension`)",
  ].join("\n");
  const rel = lireRelecture(md);
  assert.equal(rel.format, "markdown");
  assert.deepEqual(rel.bloquants.map((c) => cles(c.cle)), [["surtension"]]);
  assert.deepEqual(rel.aCorriger.map((c) => cles(c.cle)), [["exercice 2"], ["oscillo"]]);
  assert.equal(rel.aDiscuter.length, 1);
  const r = comparer(CAS, rel);
  assert.equal(r.rappel.ensemble.retrouves, 2);
  assert.deepEqual(r.aArbitrer.map((c) => c.cle), ["oscillo"]);
});
