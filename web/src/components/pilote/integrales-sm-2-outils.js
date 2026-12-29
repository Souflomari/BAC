/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Sommes de Riemann et suites d'intégrales » (SM) : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script les nombres que la leçon affiche ; chaque limite est
 * contrôlée au chargement par la méthode de Simpson et par la somme elle-même (plan : docs/refonte/specs/integrales-sm-2.md).
 *
 * SOURCES — [V] lu dans les transcriptions de docs/sujets/_incoming/, [C] construction de la leçon.
 *  1. [V] SM 2024 R, ex. 2 (l'énigme est sa question 1-b) ; SM 2024 N, ex. 2 ; SM 2023 N, ex. 2 ; SM 2022 N, ex. 1, E ;
 *     SM 2025 N, ex. 1, III (à rédiger).
 *  2. [C] Les autres fonctions des figures.
 * Capacités du cadre 2025 : maths-sm.yaml, 1.4.3, 1.4.4, 1.4.6 et 1.4.7.
 */
import { fr, ent, M, NB, outilsScene, TN, fracTxt, NICE } from "./derivation-outils";
export { fr, ent, M, NB, outilsScene, TN, fracTxt, NICE };

const verif = (ok, msg) => { if (!ok) throw new Error("integrales-sm-2 : " + msg); };
const pres = (a, b, t = 1e-7) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));
/** l'intégrale de f, de a à b, par la méthode de Simpson */
export function simpson(f, a, b, n = 1200) {
  const h = (b - a) / n; let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}
/** la somme des t(k), pour k de a à b */
export const somme = (t, a, b) => { let s = 0; for (let k = a; k <= b; k++) s += t(k); return s; };
const N = 40000;
const { LN2, PI, E } = Math;
const L2 = LN2;

/* ---------- l'énigme ---------- */
export const terme = (n, k) => n / (n * n + k * k);
export const fU = (x) => 1 / (1 + x * x);
verif(pres(simpson(fU, 0, 1), PI / 4) && pres(somme((k) => terme(N, k), 1, N), PI / 4, 1e-4), "u_n tend vers π/4");
verif(pres(terme(4, 3), 4 / 25) && pres(4 * terme(4, 3), fU(3 / 4)) && pres(fU(3 / 4), 0.64), "hauteur 0,64");

/* ---------- savoir ---------- */
verif(somme((k) => k * k, 1, 4) === 30, "Σ k² = 30");

/* ---------- la figure-clé : x² et ses deux escaliers ---------- */
export const fC = (x) => x * x;
export const TERME = { v: fC(3 / 4) / 4, sansLargeur: 9 / 16, enK: 9 / 4, gauche: fC(2 / 4) / 4 };
verif(pres(TERME.v, 9 / 64) && pres(TERME.gauche, 1 / 16), "troisième rectangle");
const dr = (n) => somme((k) => fC(k / n), 1, n) / n, ga = (n) => somme((k) => fC(k / n), 0, n - 1) / n;
verif(pres(dr(4), 15 / 32) && pres(ga(4), 7 / 32) && pres(dr(4) - ga(4), 1 / 4) && pres(dr(100) - ga(100), 1 / 100) && pres((1 / 4) / (1 / 100), 25), "escaliers");

/* ---------- lire une somme ---------- */
export const AUTRE = { v: L2 / 2, sansK: PI / 4, carre: 1 - PI / 4 };
verif(pres(simpson((x) => x / (1 + x * x), 0, 1), AUTRE.v) && pres(somme((k) => k / (N * N + k * k), 1, N), AUTRE.v, 1e-4) && pres(simpson((x) => (x * x) / (1 + x * x), 0, 1), AUTRE.carre), "t_n tend vers (ln 2)/2");
export const fR = (x) => Math.sqrt(Math.max(0, x));
verif(pres(simpson(fR, 1, 3), simpson((x) => Math.sqrt(1 + x), 0, 2)) && pres((2 / N) * somme((k) => Math.sqrt(1 + (2 * k) / N), 1, N), simpson(fR, 1, 3), 1e-4), "de 1 à 3");
verif(pres(somme((k) => ((3 * k) / N) ** 2, 1, N) / N, 3, 1e-4) && pres(simpson(fC, 0, 3), 9), "pas 3/n");
verif(pres(somme((k) => 1 / (N + k), 1, N), L2, 1e-4) && pres(simpson((x) => x / (1 + x), 0, 1), 1 - L2), "rappel : ln 2");

/* ---------- les suites d'intégrales ---------- */
export const fP = (n) => (x) => Math.pow(Math.max(0, x), n) / (1 + x);
const In = (n) => simpson(fP(n), 0, 1);
verif([1, 2, 5, 20].every((n) => In(n + 1) < In(n) && In(n) < 1 / (n + 1) && In(n) > 1 / (2 * (n + 1))), "I_n");
export const fD = (x) => 6 / (1 + x);
verif(fD(0) === 6 && fD(1) === 3 && fD(2) === 2 && fD(3) === 1.5, "hauteurs 6, 3, 2, 1,5");
export const APP = { x: 0.2, v: 0.2 - 0.2 ** 2 / 2, haut: 0.2 - 0.2 ** 2 / 2 + 0.2 ** 3 / 3, ln: Math.log(1.2) };
verif(APP.v < APP.ln && APP.ln < APP.haut && pres(APP.v, 0.18) && fr(APP.haut, 4) === "0,1827", "ln 1,2");

/* ---------- autour de (Oy) ---------- */
verif(pres(simpson((y) => y, 0, 4), 8) && pres(simpson((x) => x ** 4, 0, 2), 32 / 5) && pres(simpson(Math.sqrt, 0, 4, 200000), 16 / 3, 1e-5) && pres(simpson((y) => y, 0, 2), 2), "volume : 8π");

/* ---------- au bac ---------- */
export const fPhi = (x) => 1 / (1 + x * x) ** 2;
verif(simpson(fPhi, 0, 1) <= 1, "2024 R, question 2");
[1, 2, 5, 50].forEach((n) => { const c = somme((k) => terme(n, k) ** 2, 1, n), w = somme((k) => Math.exp(terme(n, k)) - 1 - terme(n, k), 1, n); verif(c <= 1 / n && w >= 0 && w <= E / (2 * n) && w <= (E / 2) * c, "2024 R, 5-a"); });
verif(somme((k) => terme(50, k) ** 2, 1, 50) > 1 / 2500, "1/n² ne majore pas");
export const f22 = (t) => (Math.abs(t) < 1e-3 ? 0.5 - t / 3 : (t - Math.log(1 + t)) / (t * t));
verif(pres(0.5 - simpson(f22, 0, 1), 1.5 - 2 * L2, 1e-6), "2022 N : S₁");
export const f25 = (x) => Math.exp(x) / (Math.exp(2 * x) + E);
const l25 = (Math.atan(Math.sqrt(E)) - PI / 4) / Math.sqrt(E);
verif(pres(simpson((x) => x * f25(x), 0, 1), l25) && pres(somme((k) => (k / N) * f25(k / N), 1, N) / (N + 1), l25, 1e-4) && pres(f25(0.3), f25(0.7)), "2025 N, III");
/* le bilan */
verif(somme((k) => Math.sqrt(k / N), 1, N) > 1000 && pres(somme((k) => k / (N * N), 1, N), 0.5, 1e-4), "q1 et q2");

/* ---------- les fenêtres de la scène `aire` ---------- */
export const FEN = {
  bar: (p) => ({ x0: 0, x1: p.n + 0.9, y0: 0, y1: 0.29 }),
  esc: () => ({ x0: -0.06, x1: 1.08, y0: -0.12, y1: 1.12, tmx: 0 }),
  rect: () => ({ x0: 0, x1: 1, y0: 0, y1: 1, sans: true }),
  inv2: () => ({ x0: -0.06, x1: 1.08, y0: -0.12, y1: 1.12 }),
  rac: () => ({ x0: -0.25, x1: 4.2, y0: -0.25, y1: 2.2 }),
  pui: () => ({ x0: -0.06, x1: 1.12, y0: -0.06, y1: 0.6 }),
  maj: () => ({ x0: -0.06, x1: 1.12, y0: -0.12, y1: 1.12 }),
  tran: () => ({ x0: -0.25, x1: 3.3, y0: -0.8, y1: 6.6, tmx: 0, tmy: 0 }),
  simp: () => ({ x0: -0.25, x1: 3.5, y0: -0.8, y1: 6.8 }),
  app: () => ({ x0: -0.05, x1: 0.95, y0: -0.12, y1: 1.12 }),
  vol: () => ({ x0: -2.6, x1: 2.6, y0: -0.5, y1: 4.7 }),
  phi: () => ({ x0: -0.06, x1: 1.12, y0: -0.12, y1: 1.12, tmx: 0, tmy: 0 }),
  b22: () => ({ x0: -0.25, x1: 3.5, y0: -0.06, y1: 0.58 }),
  b25: () => ({ x0: -0.08, x1: 1.12, y0: -0.035, y1: 0.36 }),
  rien: () => ({ x0: 0, x1: 1, y0: 0, y1: 1, sans: true }),
};
