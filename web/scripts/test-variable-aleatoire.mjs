/**
 * test-variable-aleatoire — les lois de la leçon « Un nombre au hasard » : la formule et le compte des cas s'accordent
 * (le module s'arrête sinon), et les résultats que les sujets du bac donnent sont ceux de la leçon.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { LOIS, V, bin, binom, depuis, ecr, egal, esp, esp2, loi, pareil, prob, red, varr } from "../src/components/pilote/variable-aleatoire-outils.js";

test("une loi dont la somme ne fait pas 1, ou deux lois différentes, arrêtent tout", () => {
  assert.throws(() => loi([0, 1, 2], [5, 112, 28], 210));
  assert.throws(() => pareil(loi([0, 1], [1, 2], 3), loi([0, 1], [2, 1], 3)));
  assert.throws(() => pareil(loi([0, 1], [1, 2], 3), loi([0, 2], [1, 2], 3)));
  for (const [k, L] of Object.entries(LOIS)) assert.equal(L.n.reduce((a, b) => a + b, 0), L.d, k);
});

test("les nombres écrits dans les questions", () => {
  const attendu = { eX: "6/5", eZ: "17/10", e2Z: "37/10", vZ: "81/100", eG: "-5/6", p31: "4/9", v3: "2/3", p42: "8/27", e17: "4/5", n181: "25/72", n182: "5/72", e25: "6/5", noire: "1/3" };
  for (const [k, v] of Object.entries(attendu)) { const [a, b] = V[k], [x, y] = red([Math.abs(a), b]); assert.equal(`${a < 0 ? "-" : ""}${x}/${y}`, v, k); }
  assert.deepEqual(LOIS.r17.n, [70, 112, 28]); assert.equal(LOIS.r17.d, 210);
  assert.deepEqual(LOIS.n25.n, [27, 54, 36, 8]); assert.equal(LOIS.n25.d, 125);
  assert.ok(egal(prob(LOIS.arret, 2), [4, 15])); assert.ok(egal(prob(LOIS.arret, 3), [1, 15]));
  assert.ok(egal(prob(LOIS.n23, 4), [1, 12])); assert.ok(egal(prob(LOIS.n23, 0), [1, 3]));
});

test("loi binomiale : E(X) = np et V(X) = np(1 − p), sur les cas écrits un à un", () => {
  for (const n of [1, 2, 3, 4, 5]) for (const [a, b] of [[1, 2], [1, 3], [2, 5], [3, 4]]) {
    const L = binom(n, [a, b]);
    assert.ok(egal(esp(L), [n * a, b])); assert.ok(egal(varr(L), [n * a * (b - a), b * b]));
  }
  assert.deepEqual(bin(3, [1, 6], 1), [75, 216]);
  assert.ok(egal(esp2(depuis([1, 2, 3])), [14, 3]));
});

test("les pièges restent des pièges : aucune erreur visée ne tombe sur la réponse", () => {
  const e = V.eZ[0] / V.eZ[1], f = V.e2Z[0] / V.e2Z[1], v = V.vZ[0] / V.vZ[1];
  assert.notEqual(e, 1.5); assert.notEqual(e, 2);
  for (const x of [f - e, (f - e) ** 2, Math.sqrt(v)]) assert.ok(Math.abs(x - v) > 0.05);
  assert.ok(!egal(prob(LOIS.n23, 4), [1, 15])); assert.ok(!egal(prob(LOIS.n23, 4), [1, 18]));
  assert.equal(ecr(red([5, 15])), "1/3");
});
