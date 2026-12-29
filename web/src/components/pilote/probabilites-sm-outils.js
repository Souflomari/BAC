/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Compléments pour les SM » (probabilités) : les lois, leurs fonctions de répartition, et les comptes avec n.
 *
 * Chaque nombre est obtenu DEUX fois : par la formule, et en écrivant tous les cas un à un. Une faute s'arrête ici, pas à l'écran.
 * Sujets : docs/sujets/_incoming/maths-probabilites-espace-2010-2025.md (SM, rattrapages 2010, 2017, 2018 et 2019).
 */
import { binom, comb, depuis, ecr, egal, esp, esp2, loi, LOIS as VA, memes, outilsVa, pareil, prob, red, tirages, varr } from "./variable-aleatoire-outils.js";

export { comb, ecr, egal, esp, loi, memes, prob, red, tirages };
export const outilsPs = outilsVa;

/* ---------- la fonction de répartition ---------- */
/** F(x) = p(X ≤ x), en fraction de même dénominateur que la loi */
export const rep = (L, x) => [L.x.reduce((s, v, i) => s + (v <= x ? L.n[i] : 0), 0), L.d];
/** les hauteurs des paliers : 0 avant la première valeur, puis après chaque marche */
export const paliers = (L) => [[0, L.d], ...L.x.map((v) => rep(L, v))];

/* ---------- les lois de la leçon ---------- */
const tri = (n) => tirages(n, 3, "simultane").map((t) => Math.max(...t) + 1); // le rang de la dernière des trois, pour chaque choix de trois places
export const derniere = (n) => {
  const K = Array.from({ length: n - 2 }, (_, i) => i + 3);
  return pareil(loi(K, K.map((k) => comb(k - 1, 2)), comb(n, 3)), depuis(tri(n)));
};
const sac = (n) => { const U = [...Array(n).fill(1), ...Array(n).fill(-1)]; return depuis(tirages(2 * n, 2, "remise").map(([a, b]) => (U[a] + U[b]) * 10)); };
export const LOIS = {
  X: VA.X, Z: VA.Z,
  Y: loi([1, 3, 4], [1, 3, 2], 6), R: loi([-1, 0, 2], [1, 2, 1], 4), Li: loi([1, 3, 4], [2, 5, 3], 10), W: loi([0, 2, 3], [3, 5, 2], 10),
  // SM 2010 R : dix blanches, deux rouges, jusqu'à la première blanche
  B10: pareil(loi([1, 2, 3], [55, 10, 1], 66), depuis(tirages(12, 3, "successif").map((t) => t.findIndex((i) => i < 10) + 1))),
  T10: derniere(10),
  P18: binom(10, [1, 2]), // SM 2018 R : le nombre de « pile »
  G17: pareil(loi([-20, 0, 20], [1, 2, 1], 4), sac(3)),
};
[1, 2, 4, 5].forEach((n) => pareil(LOIS.G17, sac(n))); // SM 2017 R : la loi ne dépend pas de n

/* ---------- ranger n boules ---------- */
const ORD = (n) => tirages(n, n, "successif"), fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
const suite = (t) => { const i = t.indexOf(0); return t[i + 1] === 1 && t[i + 2] === 2; }, ordre = (t) => t.indexOf(0) < t.indexOf(1) && t.indexOf(1) < t.indexOf(2);
const compte = (n, f) => ORD(n).filter(f).length;
const meme = (a, b) => { if (a !== b) throw new Error(`probabilites-sm : ${a} par la formule, ${b} en écrivant tout`); return a; };
[3, 4, 5, 6].forEach((n) => { meme(fact(n - 2), compte(n, suite)); meme(fact(n) / 6, compte(n, ordre)); });
[2, 3, 4, 5].forEach((n) => memes([n * (n - 1), (n + 2) * (n + 1)], [tirages(n + 2, 2, "successif").filter(([a, b]) => a < n && b < n).length, (n + 2) * (n + 1)]));

export const V = {
  ordres: meme(720, compte(6, () => true)), bloc: meme(24, compte(6, suite)), ordre: meme(120, compte(6, ordre)),
  rang: meme(6, tri(6).filter((k) => k === 5).length), choix: meme(20, tri(6).length),
  e2: memes([104, 66], esp2(LOIS.B10)), e: memes([13, 11], esp(LOIS.B10)), v: memes([65, 363], varr(LOIS.B10)), f2: memes([65, 66], rep(LOIS.B10, 2)),
  moitie: memes([63, 256], prob(LOIS.P18, 5)), neuf: memes([11, 1024], [LOIS.P18.n[9] + LOIS.P18.n[10], LOIS.P18.d]),
  suite6: memes([1, 30], [24, 720]), f8: memes([7, 15], rep(LOIS.T10, 8)), f9: memes([7, 10], rep(LOIS.T10, 9)), p8: memes([7, 40], prob(LOIS.T10, 8)),
  n3: memes([3, 10], [3 * 2, 5 * 4]), e17: memes([0, 1], esp(LOIS.G17)),
};
if (V.f8[0] * 2 >= V.f8[1] || V.f9[0] * 2 <= V.f9[1]) throw new Error("probabilites-sm : l’énigme ne se tranche pas entre 8 et 9");
