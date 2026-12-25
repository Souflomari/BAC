/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le produit vectoriel » (plan : docs/refonte/specs/geometrie-produit-vectoriel.md) : données et calculs.
 *
 * Tout nombre affiché par la leçon, ses scènes et ses exercices sort d'ici ou de plans-spheres-outils.js (la leçon 1 : nombres
 * exacts, plans, sphères, écritures). Chaque produit vectoriel est contrôlé par deux produits scalaires nuls. Le fichier
 * s'importe aussi depuis Node.
 */
import { sca, vec, norme2, planPar, val, pgcd, srac, sphereDe } from "./plans-spheres-outils.js";

/* ---------- le produit vectoriel (coordonnées entières) ---------- */
/** les six produits, dans l'ordre où on les écrit : la ligne du milieu commence par le bas */
export const produits6 = (u, v) => [[[u[1], v[2]], [u[2], v[1]]], [[u[2], v[0]], [u[0], v[2]]], [[u[0], v[1]], [u[1], v[0]]]];
export const vect = (u, v) => {
  const w = produits6(u, v).map(([p, q]) => p[0] * p[1] - q[0] * q[1] || 0);
  if (sca(u, w) !== 0 || sca(v, w) !== 0) throw new Error("produit vectoriel : contrôle raté");
  return w;
};
const par = (x) => (x < 0 ? `(−${-x})` : String(x)), parT = (x) => (x < 0 ? `(${x})` : String(x));
/** « 2×4 − 3×1 » : la composante i (0, 1, 2) ; `f` choisit le signe moins et la croix */
export const ligneVect = (u, v, i) => { const [p, q] = produits6(u, v)[i]; return `${par(p[0])}×${par(p[1])} − ${par(q[0])}×${par(q[1])}`; };
export const texLigne = (u, v, i) => { const [p, q] = produits6(u, v)[i]; return `${parT(p[0])}\\times${parT(p[1])}-${parT(q[0])}\\times${parT(q[1])}`; };
/** le vecteur colinéaire le plus simple : on divise par le plus grand diviseur commun */
export const pg = (w) => w.reduce((a, x) => (x ? pgcd(a, x) : a), 0) || 1;      // les zéros ne comptent pas : pgcd(0, 0) vaut 1
export const simple = (w) => { const g = pg(w); return w.map((x) => x / g || 0); };
/** l'équation du plan (ABC), avec la normale simplifiée */
export const planTrois = (A, B, C) => planPar(A, simple(vect(vec(A, B), vec(A, C))));
/** le carré de l'aire du parallélogramme construit sur AB⃗ et AC⃗ ; l'aire du triangle en est la moitié de la racine */
export const aire2 = (A, B, C) => norme2(vect(vec(A, B), vec(A, C)));
/** la distance de M à la droite (A ; u⃗) : { n2, u2 }, elle vaut √(n2/u2) */
export const distDroite = (M, A, u) => ({ n2: norme2(vect(vec(M, A), u)), u2: norme2(u), d: Math.sqrt(norme2(vect(vec(M, A), u)) / norme2(u)) });

/* ---------- les données de la leçon ---------- */
export const SAV = { A: [3, 0, 1], n: [1, 2, 1], P: planPar([3, 0, 1], [1, 2, 1]) };
export const PREM = { u: [1, 2, 3], v: [2, 1, 4] };
export const FAUX = [5, -2, -3];                       // le signe du milieu faux
export const ALI = { u: [1, 2, -1], v: [-2, -4, 2] };
export const RAP = { u: [1, 0, 2], v: [0, 1, 1] };
export const LONG = { lu: 4, lv: 3 };
export const MOI = { aire: 20, base: 5, cote: 6, h: 4 };
export const TROIS = { A: [1, 0, 0], B: [0, 2, 0], C: [0, 0, 2] };
/* SExp 2017 R, exercice 1 */
export const R17 = { O: [1, 1, 1], R: 2, A: [1, -2, 2], u: [0, 1, -1] };
/* SExp 2022 N, exercice 1 : Ω, A, C et D ont tous y = 1 */
export const N22 = { A: [0, 1, 1], B: [1, 2, 0], C: [-1, 1, 2], O: [1, 1, 2], R2: 2, D: [0, 1, 3] };
/* SExp 2019 N, exercice 1 */
export const N19 = { A: [1, -1, -1], B: [0, -2, 1], C: [1, -2, 0] };
/* SExp 2023 N, exercice 1 */
export const N23 = { A: [0, 1, 4], B: [2, 1, 2], C: [2, 5, 0], O: [3, 4, 4], D: [1, 3, 2], k: [-6, -8, -8, 32], S: sphereDe(-6, -8, -8, 32) };
export const N23P = planTrois(N23.A, N23.B, N23.C);

export { sca, vec, norme2, planPar, val, srac };
