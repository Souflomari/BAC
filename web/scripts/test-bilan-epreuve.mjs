/**
 * test-bilan-epreuve.mjs — « ce qu'il faut reprendre » après une épreuve.
 *   node --test scripts/test-bilan-epreuve.mjs   (depuis web/)
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import path from "node:path";
import jitiFactory from "jiti";

const WEB = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { interopDefault: true, alias: { "@": path.join(WEB, "src") } });
const { chapitresAReprendre, numeroImprime, nomDeQuestion } = jiti(path.join(WEB, "src/lib/bilan-epreuve.ts"));
const { listEpreuves } = jiti(path.join(WEB, "src/lib/examens.ts"));

const exos = [
  { numero: 1, subject: "pc", notionSlug: "a", notionTitle: "A", questions: [{ id: "q1", stem: "**(1 pt)** x" }, { id: "q2", stem: "**1.2.** Texte. **1.2.1.** (0,5 pt) y" }] },
  { numero: 2, subject: "pc", notionSlug: "b", notionTitle: "B", questions: [{ id: "q1", stem: "**2- b)** (3 pt) z" }] },
  { numero: 3, subject: "pc", notionSlug: "a", notionTitle: "A", questions: [{ id: "q1", stem: "w" }] },
];
const bareme = new Map([["0:q1", 1], ["0:q2", 0.5], ["1:q1", 3], ["2:q1", 1]]);

test("le chapitre qui coûte le plus vient d'abord, ses morceaux réunis", () => {
  const r = chapitresAReprendre(exos, { "0:q1": "faux", "0:q2": "partiel", "1:q1": "partiel", "2:q1": "faux" }, bareme);
  assert.deepEqual(r.map((c) => [c.notionSlug, c.perdus, c.questions.length]), [["a", 2.25, 3], ["b", 1.5, 1]]);
  assert.deepEqual(r[0].questions.map((q) => [q.ancre, q.nom]), [["q-1-q1", "1re question"], ["q-1-q2", "question 1.2.1"], ["q-3-q1", "1re question"]]);
});

test("le rang d'une question court sur tout l'exercice, même servi en morceaux", () => {
  const deux = [
    { numero: 1, subject: "pc", notionSlug: "a", notionTitle: "A", questions: [{ id: "q1", stem: "x" }, { id: "q2", stem: "y" }] },
    { numero: 1, subject: "pc", notionSlug: "b", notionTitle: "B", questions: [{ id: "q1", stem: "z" }] },
  ];
  const r = chapitresAReprendre(deux, { "1:q1": "faux" }, new Map([["1:q1", 1]]));
  assert.equal(r[0].questions[0].nom, "3e question");
});

test("une copie juste, ou pas encore notée, ne laisse rien à reprendre", () => {
  assert.deepEqual(chapitresAReprendre(exos, { "0:q1": "juste" }, bareme), []);
  assert.deepEqual(chapitresAReprendre(exos, {}, bareme), []);
});

test("le numéro imprimé est lu, jamais inventé", () => {
  assert.equal(numeroImprime("**2- b)** (0,5 pt) En déduire"), "2-b");
  assert.equal(numeroImprime("**2-2- (0,5 pt)** Déterminer"), "2-2");
  assert.equal(numeroImprime("**(0,25 pt)** Vérifier"), null);
  assert.equal(nomDeQuestion("**(0,25 pt)** Vérifier", 2), "3e question");
});

test("le « Problème » d'un sujet de maths compte pour lui-même, jamais avec un exercice", () => {
  const e = listEpreuves().find((x) => x.id === "sexp-2022-normale");
  assert.equal(e.nbExercices, 5);
  const page = fs.readFileSync(path.join(WEB, "src/app/examens/[id]/page.tsx"), "utf8");
  assert.match(page, /Problème.*return NUMERO_PROBLEME/);
});

test("sur les vraies épreuves : tout faux coûte exactement les points du sujet, et les ancres sont uniques", async () => {
  const { ptsQuestion } = jiti(path.join(WEB, "src/lib/bareme.ts"));
  const epreuves = listEpreuves();
  assert.ok(epreuves.length > 30);
  for (const e of epreuves) {
    const ex = e.exercices.map((x) => ({ numero: null, subject: x.subject, notionSlug: x.notionSlug, notionTitle: x.notionTitle, questions: x.entry.questions }));
    const b = new Map(), v = {};
    ex.forEach((x, i) => x.questions.forEach((q) => { b.set(`${i}:${q.id}`, ptsQuestion(q) ?? 0); v[`${i}:${q.id}`] = "faux"; }));
    const r = chapitresAReprendre(ex, v, b);
    const total = [...b.values()].reduce((s, x) => s + x, 0);
    assert.ok(Math.abs(r.reduce((s, c) => s + c.perdus, 0) - total) < 1e-6, e.id);
    const ancres = r.flatMap((c) => c.questions.map((q) => q.ancre));
    assert.equal(new Set(ancres).size, ancres.length, e.id);
  }
});

test("un chapitre visé par son seul cours écrit ne se mêle pas à ses leçons interactives", () => {
  const cours = { subject: "svt", notionSlug: "p", notionTitle: "P", lecons: [] };
  const exo = [{ ...cours, numero: 1, lecons: [{ cle: "hw", titre: "HW" }], questions: [{ id: "q1", stem: "x" }, { id: "q2", stem: "y", chapitre: cours }] }];
  const r = chapitresAReprendre(exo, { "0:q1": "faux", "0:q2": "faux" }, new Map([["0:q1", 1], ["0:q2", 1]]));
  assert.deepEqual(r.map((c) => c.lecons.length), [1, 0]);
});
