/**
 * test-probabilites-sm — les nombres de la leçon « Compléments pour les SM » (probabilités) : chaque résultat est
 * refait en écrivant tous les cas, sans passer par les formules de la leçon.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { LOIS, comb, derniere, egal, esp, prob, rep, tirages } from "../src/components/pilote/probabilites-sm-outils.js";

const pos = (t, k) => Array.from({ length: k }, (_, i) => t.indexOf(i));

test("la fonction de répartition monte de 0 à 1, et saute de p(X = a) en a", () => {
  for (const [nom, L] of Object.entries(LOIS)) {
    assert.ok(egal(rep(L, L.x[0] - 0.5), [0, 1]), nom);
    assert.ok(egal(rep(L, L.x[L.x.length - 1]), [1, 1]), nom);
    for (const a of L.x) { const [h, d] = rep(L, a), [b, e] = rep(L, a - 1e-6); assert.ok(egal([h * e - b * d, d * e], prob(L, a)), `${nom} en ${a}`); }
  }
});

test("six boules : le bloc, l’ordre et le rang de la dernière (720 ordres écrits un à un)", () => {
  const T = tirages(6, 6, "successif"); assert.equal(T.length, 720);
  const croit = (p) => p[0] < p[1] && p[1] < p[2];
  assert.equal(T.filter((t) => { const p = pos(t, 3); return croit(p) && p[2] === p[0] + 2; }).length, 24);
  assert.equal(T.filter((t) => croit(pos(t, 3))).length, 120);
  assert.equal(T.filter((t) => Math.max(...pos(t, 3)) === 4).length * 20, 6 * 720);
});

test("dix boules, trois attendues : la chance dépasse un demi à partir de 9 tirages", () => {
  const P = tirages(10, 3, "simultane"); assert.equal(P.length, 120);
  const D = derniere(10);
  for (let k = 3; k <= 10; k++) {
    const n = P.filter((t) => Math.max(...t) + 1 === k).length;
    assert.ok(egal(prob(D, k), [n, 120]), `rang ${k}`);
    assert.ok(egal(prob(D, k), [3 * (k - 1) * (k - 2), 720]), `formule du rang ${k}`);
  }
  assert.ok(egal(rep(D, 8), [7, 15])); assert.ok(egal(rep(D, 9), [7, 10]));
});

test("SM 2010 rattrapage : dix blanches et deux rouges, jusqu’à la première blanche", () => {
  const L = LOIS.B10, T = tirages(12, 3, "successif");
  for (const k of [1, 2, 3]) assert.ok(egal(prob(L, k), [T.filter((t) => t.findIndex((b) => b < 10) + 1 === k).length, T.length]));
  assert.ok(egal(esp(L), [13, 11])); assert.ok(egal(rep(L, 2), [65, 66]));
  assert.equal(L.x.reduce((s, x, i) => s + x * x * L.n[i], 0) * 33, 52 * L.d);
});

test("SM 2018 rattrapage : la fréquence de « pile » sur dix lancers (1024 listes)", () => {
  let cinq = 0, neuf = 0;
  for (let m = 0; m < 1024; m++) { const n = m.toString(2).replace(/0/g, "").length; if (n === 5) cinq++; if (n >= 9) neuf++; }
  assert.ok(egal([cinq, 1024], [63, 256])); assert.equal(neuf, 11); assert.equal(comb(10, 5), cinq);
  assert.ok(egal(prob(LOIS.P18, LOIS.P18.x[5]), [63, 256]));
});
