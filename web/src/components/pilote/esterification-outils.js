/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Estérification et hydrolyse » (/pilote/esterification) : les données sourcées et les calculs.
 *
 * Aucun nombre affiché n'est écrit à la main : il vient de ce fichier (donnée de sujet, choix d'auteur) ou d'un calcul fait ici.
 *
 * SOURCES : les valeurs des sujets sont celles des banques (content/pc/esterification-hydrolyse/bank.yaml et
 * content/pc/transformations-deux-sens/bank.yaml, champs `intro` et `stem`) : PC 2012 N, 2013 R, 2015 R, 2023 N.
 * Les courbes des sujets 2013 R et 2023 N sont relevées sur les SVG de content/pc/esterification-hydrolyse/media/.
 * La courbe de la leçon (et ses variantes) est un MODÈLE : loi v = k[(a − x)(b − x) − x²/K], jamais une mesure.
 * « K = 4,0 » est la valeur de cours pour l'acide éthanoïque et l'éthanol (le sujet 2023 N donne K = 4).
 */
import { NB, fr, ent, sig3, TN, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, TN, outilsScene };

/* ---------- la leçon : acide éthanoïque + éthanol ---------- */
export const K = 4.0;
export const N0 = 1.0; // mol d'acide et d'alcool du parfumeur
/** l'avancement à l'équilibre pour a mol d'acide et b mol d'alcool, sans produits au départ : plus petite racine de (1 − 1/K)x² − (a+b)x + ab = 0 */
export function xEq(a, b, k = K) {
  const A = 1 - 1 / k, B = -(a + b), C = a * b;
  return (-B - Math.sqrt(B * B - 4 * A * C)) / (2 * A);
}
export function racines(a, b, k = K) {
  const A = 1 - 1 / k, B = -(a + b), C = a * b, d = Math.sqrt(B * B - 4 * A * C);
  return [(-B - d) / (2 * A), (-B + d) / (2 * A)];
}
export const X_EQ = xEq(N0, N0); // 2/3
export const RESTE = N0 - X_EQ;

/* la courbe (modèle), t en mois */
export const T_FIN = 6;
export const JOUR = 1 / 30; // un jour, en mois
const X_UN_JOUR = 0.05; // choix d'auteur : 0,05 mol d'ester après un jour
/** x(t) : loi v = k[(a − x)(b − x) − x²/K] intégrée ; k en (mol·mois)^-1 */
export function xModele(t, k, a = N0, b = N0, Keq = K) {
  if (!(t > 0)) return 0;
  const [r1, r2] = racines(a, b, Keq);
  const e = Math.exp(-k * (1 - 1 / Keq) * (r2 - r1) * t);
  return (r1 * r2 * (1 - e)) / (r2 - r1 * e);
}
// k tel que x(un jour) = X_UN_JOUR, par dichotomie
export const KV = (() => {
  let lo = 0.01, hi = 100;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (xModele(JOUR, m) < X_UN_JOUR) lo = m; else hi = m; }
  return (lo + hi) / 2;
})();
export const X_JOUR = xModele(JOUR, KV);
export const F_CATA = 8; // facteur de vitesse du catalyseur (choix d'auteur)
export const F_CHAUD = 5; // facteur de vitesse à 60 °C (choix d'auteur)
export const T_FROID = 20, T_CHAUD = 60;
export const B_EXCES = 2 * N0;
export const xt = (t) => xModele(t, KV);
export const xCata = (t) => xModele(t, KV * F_CATA);
export const xChaud = (t) => xModele(t, KV * F_CHAUD);
export const xExces = (t) => xModele(t, KV, N0, B_EXCES);
/** eau retirée à mesure : plus de retour, x = a k t / (1 + a k t) */
export const xEau = (t) => (t > 0 ? (N0 * KV * t * N0) / (1 + KV * N0 * t) : 0);
/** départ ester + eau : x = (1 − e)/(3 + e), e = exp(−k t) ; il reste N0 − x d'ester */
export const nEsterHydro = (t) => { const e = Math.exp(-KV * N0 * Math.max(0, t)); return N0 - (N0 * (1 - e)) / (3 + e); };
export const X_UN_MOIS = xt(1);

/* ---------- les calculs de la leçon ---------- */
export const XEQ_03 = xEq(0.3, 0.3); // calcul-xeq
export const XEQ_03_SANS_RACINE = (0.3 * K) / (1 + K); // « x/(0,30 − x) = 4 »
export const N_RAPPEL = 2.0;
export const X_RAPPEL = xEq(N_RAPPEL, N_RAPPEL);
export const PCT_RAPPEL = Math.round((100 * X_RAPPEL) / N_RAPPEL);
export const PCT_SANS_RACINE = Math.round((100 * K) / (1 + K)); // 80 %
export const PCT_RESTE = 100 - PCT_RAPPEL;
export const QR = (nE, nW, nA, nB) => (nE * nW) / (nA * nB);
/* l'excès : après ajout d'une mole d'alcool au mélange d'équilibre */
export const AJOUT = 1.0;
export const APRES_AJOUT = { acide: RESTE, alcool: RESTE + AJOUT, ester: X_EQ, eau: X_EQ };
export const QR_AJOUT = QR(X_EQ, X_EQ, RESTE, RESTE + AJOUT); // 1,0
const d2 = (v) => Math.round(v * 100) / 100;
export const QR_AJOUT_OUBLI = QR(d2(X_EQ), d2(X_EQ), d2(RESTE), AJOUT); // 1,4 : l'alcool déjà là oublié, avec les valeurs affichées
export const X_EXCES = xEq(N0, B_EXCES); // 0,845
export const X_EXCES_2 = racines(N0, B_EXCES)[1]; // 3,155
export const R_EXCES = Math.round((100 * X_EXCES) / N0); // 85
export const R_FAUX_EXCES = Math.round((100 * X_EXCES) / B_EXCES); // 42
export const R_FAUX_TOTAL = Math.round((100 * X_EXCES) / (N0 + B_EXCES)); // 28
/** 3x² − 12x + 8 = 0 : les coefficients de la forme développée pour K = 4, a = 1, b = 2 */
export const EQ_EXCES = { a: K - 1, b: -K * (N0 + B_EXCES), c: K * N0 * B_EXCES };
export const rendementAlcool = (b) => xEq(N0, b) / N0;
export const B_MAX_CURSEUR = 10;
export const R_CURSEUR = (b) => Math.round(100 * rendementAlcool(b));
export const X_4 = xEq(N0, 4 * N0); // 0,930

/* la copie à corriger : 0,50 mol + 0,50 mol */
export const COPIE = (() => {
  const n = 0.6, x = xEq(n, n), reste = n - x; // 0,60 : les valeurs affichées tombent juste (K faux = 10)
  return { n, x, reste, faux: x / (reste * reste), juste: (x * x) / (reste * reste) };
})();

/* ---------- PC 2023 N, chimie, partie 3 ---------- */
export const B23 = (() => {
  const n0 = 0.9, neq = 0.3, ajout = 0.1, T1 = 2.5, T2 = 5, cadre = 30;
  const x = n0 - neq;
  const na = (t, T) => neq + x * Math.exp(-t / T);
  const tDemi = T2 * Math.LN2;
  const q = (x * x) / ((neq + ajout) * neq);
  // (x + y)² = K (acide − y)(alcool − y), K = 4 : 3y² − 4y + 0,12 = 0
  const A = K - 1, Bc = -(K * ((neq + ajout) + neq) + 2 * x), Cc = K * (neq + ajout) * neq - x * x;
  const y = (-Bc - Math.sqrt(Bc * Bc - 4 * A * Cc)) / (2 * A);
  return {
    n0, neq, ajout, T1, T2, cadre, x, na, tDemi, q, A, Bc, Cc, y,
    r: (100 * x) / n0, // 66,7
    xNeuf: x + y, rNeuf: (100 * (x + y)) / n0, // 0,631 et 70,1 (limitant : le méthanol)
    rFauxExces: (100 * (x + y)) / (n0 + ajout), // 63
  };
})();

/* ---------- PC 2013 R, chimie, 2-2 à 2-6 ---------- */
export const B13 = (() => {
  const n0 = 100, xf = 67, n1 = 150, n2 = 100, xf2 = 78.5;
  const k = (xf * xf) / ((n0 - xf) * (n0 - xf));
  const k2 = (xf2 * xf2) / ((n1 - xf2) * (n2 - xf2));
  const pts = [[0, 0], [1.5, 7.8], [3.8, 19.6], [4.9, 25.3], [6.3, 31.5], [7.1, 35.1], [8.3, 39.7], [9.4, 43.6], [10.3, 46.4], [11.2, 49.0], [11.9, 50.6], [12.8, 52.2], [13.7, 53.7], [14.7, 55.0], [16.0, 56.3], [17.3, 57.3], [19.8, 59.2], [21.6, 60.2], [24.9, 61.9], [26.4, 62.6], [27.4, 63.0], [28.6, 63.4], [30.1, 63.8], [34.8, 65.1], [37.7, 65.6], [41.1, 66.2], [45.3, 66.7], [48.5, 66.9], [49.8, 67.0], [90, 67.0]];
  return { n0, xf, n1, n2, xf2, k, k2, pts, tmax: 90, xmax: 80 };
})();

/* ---------- PC 2012 N, chimie, 1ʳᵉ partie, 2-3 ---------- */
export const B12 = (() => {
  const mA = 38.5, mE = 2, MA = 154, ME = 196;
  return { mA, mE, MA, ME, nA: mA / MA, nE: mE / ME, r: (100 * (mE / ME)) / (mA / MA), rMasse: (100 * mE) / mA };
})();

/* ---------- PC 2015 R, chimie, 2-3 ---------- */
export const B15 = (() => {
  const V = 28.6, rho = 1.05, M = 60, nB = 0.5, mP = 43.4, MP = 130;
  const nA = Math.round((100 * rho * V) / M) / 100, x = mP / MP; // 0,50 mol, l’arrondi écrit dans le corrigé
  return { V, rho, M, nB, mP, MP, nA, x, acide: nA - x, alcool: nB - x, r: (100 * x) / Math.min(nA, nB) };
})();

/* ---------- Outils de scène ---------- */
// c : le préfixe des classes de titre, propre à la leçon qui s'en sert (sa feuille de style leur donne leur taille)
export function outilsEh(ctx, c = "eh") {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    t.__fs = fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 54, t || "", `${c}-t s-ink`, "middle", 30);
    const S = lab(g, x, 98, s || "", `${c}-s s-c`, "middle", 24);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}
