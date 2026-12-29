/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La variable aléatoire et la loi binomiale » : les lois, leurs nombres, et les outils de scène.
 *
 * Une loi s'écrit { x: les valeurs, n: les effectifs, d: le total } : p(X = x[i]) = n[i]/d, en fractions exactes. `loi` s'arrête si la
 * somme ne fait pas 1. Chaque loi est comptée DEUX fois : par la formule, et en écrivant tous les cas un à un (`depuis`).
 */
import { arbre, ARBRES, comb, ecr, egal, fois, memes, outilsCd, plus, red, tirages } from "./conditionnelles-outils.js";

export { comb, ecr, egal, fois, memes, plus, red, tirages };
export const outilsVa = outilsCd;

/* ---------- les lois ---------- */
export function loi(x, n, d) {
  if (n.reduce((a, b) => a + b, 0) !== d || x.length !== n.length) throw new Error(`variable-aleatoire : la loi ${n.join(" + ")} ne fait pas ${d}`);
  return { x, n, d };
}
/** la loi comptée : une valeur par cas de même chance */
export function depuis(cas) {
  const x = [...new Set(cas)].sort((a, b) => a - b);
  return loi(x, x.map((v) => cas.filter((c) => c === v).length), cas.length);
}
export function pareil(L, M) {
  if (L.x.join() !== M.x.join()) throw new Error("variable-aleatoire : deux lois, pas les mêmes valeurs");
  L.n.forEach((n, i) => memes([n, L.d], [M.n[i], M.d]));
  return L;
}
export const prob = (L, v) => { const i = L.x.indexOf(v); return i < 0 ? [0, L.d] : [L.n[i], L.d]; };
export const esp = (L) => [L.x.reduce((s, x, i) => s + x * L.n[i], 0), L.d];
export const esp2 = (L) => [L.x.reduce((s, x, i) => s + x * x * L.n[i], 0), L.d];
/** la variance, deux fois : par E(X²) − E(X)², et par les carrés des écarts */
export function varr(L) {
  const [e, d] = esp(L), [f] = esp2(L);
  const [a, b] = memes(red([f * d - e * e, d * d]), red([L.x.reduce((s, x, i) => s + (x * d - e) ** 2 * L.n[i], 0), d ** 3])); // simplifiées d'abord : le produit en croix reste exact
  return d * d <= 1e6 ? [f * d - e * e, d * d] : [a, b];
}
/** p(X = k) pour une loi binomiale de paramètres n et p = [a, b], non simplifiée */
export const bin = (n, [a, b], k) => [comb(n, k) * a ** k * (b - a) ** (n - k), b ** n];
export function binom(n, [a, b]) {
  const K = Array.from({ length: n + 1 }, (_, k) => k);
  const L = loi(K, K.map((k) => bin(n, [a, b], k)[0]), b ** n);
  // tous les résultats, un à un : n fois un tirage parmi b cas, dont a succès
  return b ** n <= 5000 ? pareil(L, depuis(tirages(b, n, "remise").map((t) => t.filter((i) => i < a).length))) : L;
}

/* ---------- les lois de la leçon ---------- */
export const PAIRES = tirages(5, 2, "simultane");
const boules = (...L) => L.flatMap(([k, c]) => Array(k).fill(c));
const nb = (t, U, c) => t.filter((i) => U[i] === c).length;
const U5 = boules([3, "R"], [2, "B"]);
export const U17 = boules([5, "B"], [3, "R"], [2, "V"]);   // SExp 2017, rattrapage
export const U23 = boules([4, "B"], [2, "N"]);              // SExp 2023, rattrapage
const DE = [1, 2, 3, 4, 5, 6];
const C10 = comb(10, 4);
export const LOIS = {
  X: pareil(loi([0, 1, 2], [1, 6, 3], 10), depuis(PAIRES.map((t) => nb(t, U5, "R")))),
  Z: loi([0, 1, 2, 3], [1, 3, 4, 2], 10),
  G: depuis(DE.map((f) => (f === 6 ? 20 : -5))), juste: depuis(DE.map((f) => (f === 6 ? 25 : -5))), Y: depuis(DE.map((f) => (f > 4 ? 3 : 0))),
  un: loi([-1, 1], [1, 1], 2), dix: loi([-10, 10], [1, 1], 2),
  galton: binom(4, [1, 2]), b3: binom(3, [1, 3]), b4: binom(4, [1, 3]),
  r17: pareil(loi([0, 1, 2], [comb(8, 4), 2 * comb(8, 3), comb(8, 2)], C10), depuis(tirages(10, 4, "simultane").map((t) => nb(t, U17, "V")))),
  n18: binom(3, [1, 6]), n25: binom(3, [2, 5]), r23: binom(5, [7, 15]),
  // une boule après l'autre, sans remise, jusqu'à la première blanche : l'ordre des six boules décide
  arret: pareil(loi([1, 2, 3], [10, 4, 1], 15), depuis(tirages(6, 3, "successif").map((t) => t.findIndex((i) => U23[i] === "B") + 1))),
  n23: pareil(loi([0, 1, 2, 4], [4, 4, 3, 1], 12), depuis([0, 0, 1, 1, 1, 2].flatMap((a) => [1, 1, 1, 2, 2, a].map((b) => a * b)))),
};
const L = LOIS;
/* les nombres écrits dans la leçon ; une faute s'arrête ici, pas à l'écran */
export const V = {
  eX: memes([12, 10], esp(L.X)), eZ: memes([17, 10], esp(L.Z)), e2Z: memes([37, 10], esp2(L.Z)), vZ: memes([81, 100], varr(L.Z)),
  eG: memes([-5, 6], esp(L.G)), eJuste: memes([0, 1], esp(L.juste)), eY: memes([1, 1], esp(L.Y)), vDix: memes([100, 1], varr(L.dix)), vUn: memes([1, 1], varr(L.un)),
  p31: memes([12, 27], prob(L.b3, 1)), e3: memes([1, 1], esp(L.b3)), v3: memes([2, 3], varr(L.b3)), p42: memes([8, 27], prob(L.b4, 2)),
  r17: ["0", "1", "2"].map((k, i) => memes([[5, 8, 2][i], 15], prob(L.r17, i))), e17: memes([4, 5], esp(L.r17)),
  n181: memes([25, 72], prob(L.n18, 1)), n182: memes([5, 72], prob(L.n18, 2)),
  n25: [27, 54, 36, 8].map((n, i) => memes([n, 125], prob(L.n25, i))), e25: memes([6, 5], esp(L.n25)),
  r233: prob(L.r23, 3),
  noire: memes([1, 3], [L.arret.n[1] + L.arret.n[2], 15]),
};
memes([1, 12], arbre(ARBRES.n23).find((x) => x[0] === "2" && x[1] === "2")[2]);
