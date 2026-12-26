/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Contrôler l'évolution d'un système » (/pilote/controle-evolution) : les données sourcées et les calculs.
 *
 * Aucun nombre affiché n'est écrit à la main : il vient de ce fichier (donnée de sujet, choix d'auteur) ou d'un calcul fait ici.
 *
 * SOURCES : les valeurs des sujets viennent des énoncés relus sur les scans (docs/refonte/specs/controle-evolution.md §6) :
 * PC 2017 N, 2010 R (traduction de professeurs), 2015 N, 2025 N, 2025 R. Les courbes de 2017 N et 2025 N sont ajustées sur les scans.
 * Les courbes de la leçon sont un MODÈLE (lois du second ordre), jamais une mesure ; celle de l'acide est reprise telle quelle
 * de la leçon « Estérification et hydrolyse ».
 */
import { N0, X_EQ, RESTE, T_FIN, KV, F_CATA, xt, xModele, nEsterHydro, outilsEh, fr } from "./esterification-outils.js";
export { N0, X_EQ, RESTE, T_FIN, xt, nEsterHydro, fr };

/* ---------- la figure-clé ---------- */
const F_RAPIDE = 40; // facteur de vitesse, choix d'auteur : « rapide » se voit, sans disparaître contre l'axe
const KR = KV * F_RAPIDE;
/** réaction totale a + b → produits, du second ordre : l'avancement à la date t */
export function xTotale(t, a, b) {
  if (!(t > 0) || !(b > 0)) return 0;
  if (Math.abs(a - b) < 1e-6) return (a * a * KR * t) / (1 + a * KR * t);
  const e = Math.exp(KR * (a - b) * t);
  return (a * b * (e - 1)) / (a * e - b);
}
export const nAnhydride = (t) => xTotale(t, N0, N0);
export const nSoude = (t, b) => N0 - xTotale(t, N0, b);
export const resteSoude = (b) => Math.max(0, N0 - b);
export const OH_MAX = 1.5;
export const OH_ASSEZ = 1.5;
/* deux doses de catalyseur, sur un mois compté en jours */
export const MOIS = 30;
export const xDose = (j, d) => xModele(j / MOIS, KV * F_CATA * d);

/* ---------- les calculs de la leçon ---------- */
export const RDT = (() => {
  const nAl = 0.1, nAn = 0.15, nE = 0.092;
  return { nAl, nAn, nE, r: (100 * nE) / nAl, rExces: (100 * nE) / nAn, rTotal: (100 * nE) / (nAl + nAn) };
})();
/* tripalmitine C51H98O6 et palmitate de sodium NaC16H31O2 */
export const SAVON = (() => {
  const m = 80.6, M = 51 * 12 + 98 + 6 * 16, Ms = 23 + 16 * 12 + 31 + 2 * 16, n = m / M;
  return { m, M, Ms, n, nS: 3 * n, mS: 3 * n * Ms, un: n * Ms, tiers: (n * Ms) / 3 };
})();
export const RAP = { ester: 0.2, oh: 0.15, reste: 0.2 - 0.15, tiers: 0.2 - (2 / 3) * 0.15 };
export const TEB = { ester: 77, acide: 118 };

/* ---------- PC 2017 N ---------- */
export const B17 = (() => {
  const n0 = 0.3, x1 = 0.2, x2 = 0.3, T1 = 11.5, T2 = 3.2;
  return { n0, x1, x2, tmax: 70, xmax: 0.4, c1: (t) => x1 * (1 - Math.exp(-Math.max(0, t) / T1)), c2: (t) => x2 * (1 - Math.exp(-Math.max(0, t) / T2)), t1: T1 * Math.LN2, t2: T2 * Math.LN2, tFaux: -T1 * Math.log(1 - 0.15 / x1), tau1: x1 / n0, tau2: x2 / n0 };
})();
/* ---------- PC 2010 R ---------- */
export const B10 = (() => {
  const mAS = 13.8, MAS = 138, V = 19.0, rho = 1.08, MAn = 102, mAH = 15.3, MAH = 180, K1 = 7.0e-3;
  const nAS = mAS / MAS, nAn = (rho * V) / MAn, nAH = mAH / MAH, q = Math.sqrt(K1), x1 = (0.2 * q) / (1 + q);
  return { mAS, MAS, V, rho, MAn, mAH, MAH, nAS, nAn, nAH, r: (100 * nAH) / nAS, rExces: (100 * nAH) / nAn, rMasse: (100 * mAH) / mAS, r1: (100 * x1) / 0.2 };
})();
/* ---------- PC 2025 N ---------- */
export const B25 = (() => {
  const xf = 133, n0 = 200, T = [29.6, 89.5, 149.5];
  return { xf, n0, tmax: 270, xmax: 138.3, grad: 26.6, c: T.map((d) => (t) => xf * (1 - Math.pow(2, -Math.max(0, t) / d))) };
})();
/* ---------- PC 2015 N ---------- */
export const B15N = (() => {
  const mA = 2.44, MA = 122, V = 10, rho = 0.78, MB = 46, mE = 2.25, ME = 150;
  const nA = mA / MA, nB = (rho * V) / MB, mMax = nA * ME;
  return { mA, MA, V, rho, MB, mE, ME, nA, nB, mMax, r: (100 * mE) / mMax };
})();

export const outilsCe = (ctx) => outilsEh(ctx, "ce");
