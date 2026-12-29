/**
 * test-conditionnelles — les valeurs de la leçon « Sachant que… » : le calcul par fractions et le compte des cas s'accordent
 * (le module s'arrête sinon), et les résultats que les sujets du bac donnent sont ceux de la leçon.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { ARBRES, V, arbre, ecr, egal, memes, red, sachant, CENT, CLASSE } from "../src/components/pilote/conditionnelles-outils.js";

test("deux résultats qui ne s'accordent pas arrêtent tout", () => {
  assert.deepEqual(memes([2, 4], [1, 2]), [2, 4]);
  assert.throws(() => memes([3, 10], [4, 10]));
});

test("les branches d'un même point font 1, et les bouts aussi", () => {
  for (const def of Object.values(ARBRES)) assert.equal(Math.round(arbre(def).reduce((s, [, , [a, b]]) => s + a / b, 0) * 1e9), 1e9);
  assert.throws(() => arbre([["R", [1, 2], null], ["B", [1, 3], null]]));
});

test("les nombres écrits dans les questions", () => {
  const attendu = { rn: "4/10", nSr: "4/6", rSn: "4/5", rouN: "7/10", test: "1/10", avant: "1/100", bonTest: "91/100", rr: "3/10", bb: "1/10", r2: "6/10", rrRemise: "9/25", uSr: "3/5", garder: "1/3", changer: "2/3",
    classe: "3/5", classeInv: "3/8", lunettes: "8/20", rn12: "2/12", a18: "13/22", b18: "6/11", p18: "39/121", b23: "1/4", aSb23: "2/3", a22: "12/55", b22: "21/44", a25: "2/5", b25: "7/15", i25: "1/5", p25: "14/75" };
  for (const [k, v] of Object.entries(attendu)) assert.equal(ecr(V[k]), v, k);
  assert.equal(ecr(red(V.deR)), "5/12"); assert.equal(ecr(red(V.i18)), "3/11"); assert.equal(ecr(red(V.aSb18)), "1/2");
  assert.equal(ecr(red(V.aSb22)), "2/7"); assert.equal(ecr(red(V.bSa22)), "5/8"); assert.equal(ecr(red(V.i22)), "3/22"); assert.equal(ecr(red(V.bSa23)), "1/3");
});

test("les pièges restent des pièges : aucune erreur visée ne tombe sur la réponse", () => {
  assert.ok(!egal(V.nSr, V.rSn)); assert.ok(!egal(V.classe, V.lunettes)); assert.ok(!egal(V.classe, V.classeInv)); assert.ok(!egal(V.aSb23, V.bSa23)); assert.ok(!egal(V.aSb22, V.bSa22));
  assert.equal(CENT.length, 100); assert.equal(CLASSE.length, 20);
  assert.deepEqual(sachant(CENT, (x) => x.positif, (x) => x.malade), [1, 1]);
});
