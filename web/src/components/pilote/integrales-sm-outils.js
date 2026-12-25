/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Fonctions définies par une intégrale » (SM) : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche ; chaque
 * valeur exacte est contrôlée au chargement par la méthode de Simpson (plan : docs/refonte/specs/integrales-sm.md).
 *
 * SOURCES — [V] lu sur le scan ou le PDF du sujet le 25 décembre 2026, [C] construction de la leçon.
 *  1. [V] SM 2022 N, exercice 1, partie D ; SM 2024 N, exercice 2, question 1 ; SM 2025 N, exercice 1, I-5 ;
 *     SM 2017 N, exercice 4, partie 2 (docs/sujets/_incoming/) ; SM 2012 R, exercice 5 (PDF alloschool, non transcrit).
 *  2. [C] Les autres fonctions des figures (listes fermées ci-dessous) sont des constructions de la leçon.
 *  3. e^{t²} n'a pas de primitive formée avec les fonctions usuelles : critère de Liouville, preuve au plan, §8.
 * Capacités du cadre 2025 : maths-sm.yaml, 1.4.1, 1.4.5 et 1.4.7.
 */
import { fr, ent, M, NB, outilsScene, TN, fracTxt, NICE } from "./derivation-outils";
export { fr, ent, M, NB, outilsScene, TN, fracTxt, NICE };

const verif = (ok, msg) => { if (!ok) throw new Error("integrales-sm : " + msg); };
const pres = (a, b, t = 1e-7) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));
/** l'intégrale de f, de a à b, par la méthode de Simpson */
export function simpson(f, a, b, n = 1200) {
  const h = (b - a) / n; let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}
/** deux options d'une même question n'ont jamais la même valeur */
const distinct = (nom, ...v) => v.forEach((x, i) => v.slice(i + 1).forEach((y) => verif(Math.abs(x - y) > 1e-3, nom + " : deux options égales")));
const { E, LN2 } = Math;

/* ---------- l'énigme : F(x) = ∫₀ˣ e^{t²} dt ---------- */
export const fE = (t) => Math.exp(t * t);
/** la série Σ x^{2n+1}/(n!(2n+1)) */
export const FE = (x) => { let s = 0, u = x; for (let n = 0; n < 60; n++) { s += u / (2 * n + 1); u *= (x * x) / (n + 1); } return s; };
verif(pres(FE(1), simpson(fE, 0, 1)) && pres(FE(-1), -FE(1)), "F(1) et F(−1)");
export const ENI = { F1: FE(1), pente: fE(1), faux: [2 * E, E - 1] };
distinct("bande", ENI.pente, ...ENI.faux);
verif(FE(1.4) > 1.4, "F(x) ≥ x");

/* ---------- la figure-clé : f(t) = 2 − t ---------- */
export const fD = (t) => 2 - t;
export const FD = (x) => 2 * x - (x * x) / 2;
verif(pres(FD(3), simpson(fD, 0, 3)) && FD(4) === 0 && FD(2) === 2, "F de 2 − t");
export const MUET = [FD(1), 1, 0];
distinct("muette", ...MUET);
/* signe : f(t) = t − 3 */
export const fG = (t) => t - 3;
export const FG = (x) => (x * x) / 2 - 3 * x;
export const SIG = { v: FG(4), neg: -FG(3), pos: FG(4) - FG(3), lu: fG(4) };
verif(pres(SIG.v, simpson(fG, 0, 4)) && SIG.v === -4 && SIG.neg === 4.5 && SIG.pos === 0.5, "F(4) = −4");

/* ---------- la borne du bas ---------- */
export const fB = (t) => 2 - t * t;
export const KB = (x) => 2 * (1 - x) - (1 - x ** 3) / 3;
verif(pres(KB(0.3), simpson(fB, 0.3, 1)), "K");
/* étudier sans calculer : f(t) = (t − 1)e^{t²} */
export const fT = (t) => (t - 1) * fE(t);
export const FT = (x) => (fE(x) - 1) / 2 - FE(x);
verif(pres(FT(1), simpson(fT, 0, 1)) && FT(1) < 0, "etude");
/* le domaine : f(t) = 1/(t − 1), a = 2 */
export const fP = (t) => 1 / (t - 1);

/* ---------- une autre borne que x ---------- */
export const RAC = { x: 2, f: (t) => Math.sqrt(9 + t * t) };
RAC.b = RAC.x ** 2; RAC.haut = RAC.f(RAC.b); RAC.v = 2 * RAC.x * RAC.haut; RAC.enX = 2 * RAC.x * RAC.f(RAC.x);
const H = (x) => simpson(RAC.f, 0, x * x);
verif(pres((H(2 + 1e-4) - H(2 - 1e-4)) / 2e-4, RAC.v, 1e-6) && RAC.v === 20, "H′(2) = 20");
distinct("formule", RAC.v, RAC.haut, RAC.enX);
export const fI = (t) => 1 / t;
verif(pres(simpson(fI, 1.5, 3), LN2), "∫ de x à 2x de 1/t = ln 2");
export const RAP = { f: (t) => Math.sqrt(16 + t * t) };
RAP.v = -3 * RAP.f(3);
const MR = (x) => simpson(RAP.f, 3 * x, 5);
verif(pres((MR(1 + 1e-4) - MR(1 - 1e-4)) / 2e-4, RAP.v, 1e-6) && RAP.v === -15, "M′(1) = −15");

/* ---------- au bout du domaine ---------- */
export const fV = (t) => (Math.abs(t) < 1e-3 ? 0.5 + t / 3 : (t * Math.exp(t) - Math.exp(t) + 1) / (t * t));
export const FV = (x) => (Math.abs(x) < 1e-6 ? E - 2 : E - 1 - (Math.exp(x) - 1) / x);
export const BOUT = { v: E - 2, efface: E - 1 };
verif(pres(simpson(fV, 0, 1), BOUT.v, 1e-6) && pres(FV(0.4), simpson(fV, 0.4, 1)), "∫₀¹ f = e − 2");
export const fL = (t) => 1 / (t * t);
export const AL = (x) => 1 - 1 / x;
verif(pres(AL(5), simpson(fL, 1, 5)), "A(5)");

/* ---------- changer de variable ---------- */
const L3 = Math.log(3);
export const CHG = { a: 0, b: L3, f: (x) => Math.exp(x) / (Math.exp(x) + 1), g: (t) => 1 / (t + 1), v: LN2 };
CHG.faux = [simpson((t) => t / (t + 1), 1, 3), simpson((t) => 1 / (t * (t + 1)), 1, 3)];
verif(pres(simpson(CHG.f, 0, L3), LN2) && pres(simpson(CHG.g, 1, 3), LN2), "I = ln 2 en x et en t");
distinct("change-dt", CHG.v, ...CHG.faux);
export const MOI = { f: (x) => x * (1 - x) ** 5, g: (t) => (1 - t) * t ** 5, v: 1 / 42 };
verif(pres(simpson(MOI.f, 0, 1), MOI.v) && pres(simpson(MOI.g, 0, 1), MOI.v), "J = 1/42");

/* ---------- au bac ---------- */
export const f22 = (t) => (Math.abs(t) < 1e-3 ? 0.5 - t / 3 : (t - Math.log(1 + t)) / (t * t));
export const B22 = { ua: 2 * LN2 - 1, cm2: 4 * (2 * LN2 - 1), f1: 1 - LN2 };
verif(pres(simpson(f22, 0, 1), B22.ua, 1e-6) && B22.f1 > 0, "2022 N : 2 ln 2 − 1");
export const f12 = (t) => Math.log(t) / (1 + t * t);
verif(Math.abs(simpson(f12, 1 / 2.5, 2.5)) < 1e-8, "2012 R : F est nulle");
export const B12 = { x: 2.5, aire: simpson(f12, 1, 2.5) };
export const RE = Math.sqrt(E);
export const B25 = { f: (x) => Math.exp(x) / (Math.exp(2 * x) + E), g: (t) => 1 / (t * t + E) };
B25.v = (Math.atan(RE) - Math.PI / 4) / RE;
B25.faux = [simpson(B25.g, 0, 0.5), simpson((t) => t * B25.g(t), 1, RE)];
verif(pres(simpson(B25.f, 0, 0.5), B25.v) && pres(simpson(B25.g, 1, RE), B25.v), "2025 N : I-5");
distinct("seul-change", B25.v, ...B25.faux);
export const f17 = (t) => (t <= 1e-9 ? 0 : (1 + 1 / t) * Math.exp(-1 / t));
verif(pres(simpson(f17, 0, 1), 1 / E, 1e-6), "2017 N : ∫₀¹ f = 1/e");
/* le bilan : ∫ₓ¹ f = (e² − 1) − (e^{2x} − 1)/x */
export const Q2 = { v: E * E - 3, efface: E * E - 1 };
{ const G = (x) => (Math.exp(2 * x) - 1) / x; verif(pres(G(1) - G(1e-7), Q2.v, 1e-5), "q2 : e² − 3"); }

/* ---------- les fenêtres de la scène `aire` ---------- */
export const FEN = {
  enig: () => ({ x0: -1.45, x1: 1.5, y0: -2.2, y1: 5 }),
  dr: () => ({ x0: -0.3, x1: 4.4, y0: -2.4, y1: 2.6 }),
  gau: () => ({ x0: -0.3, x1: 4.6, y0: -5.2, y1: 2 }),
  bas: () => ({ x0: -0.12, x1: 1.35, y0: -0.3, y1: 2.4 }),
  et: () => ({ x0: -0.12, x1: 1.6, y0: -1.7, y1: 2.6 }),
  dom: () => ({ x0: -1, x1: 4.5, y0: -4.4, y1: 4.4, tmy: 6 }),
  dbl: () => ({ x0: -0.2, x1: 2.6, y0: -0.6, y1: 2.4 }),
  rac: () => ({ x0: -0.4, x1: 6, y0: -1.1, y1: 7 }),
  inv: () => ({ x0: -0.2, x1: 4.6, y0: -0.28, y1: 1.6 }),
  bout: () => ({ x0: -0.14, x1: 1.35, y0: -0.18, y1: 1.3 }),
  loin: () => ({ x0: -0.4, x1: 10.5, y0: -0.18, y1: 1.3 }),
  comp: () => ({ x0: -0.12, x1: 1.5, y0: -0.7, y1: 5, tmx: 7 }),
  chg: () => ({ x0: -0.2, x1: 3.4, y0: -0.12, y1: 0.95 }),
  moi: () => ({ x0: -0.08, x1: 1.12, y0: -0.011, y1: 0.085 }),
  b22: () => ({ x0: -0.14, x1: 1.9, y0: -0.08, y1: 0.62 }),
  b12: () => ({ x0: -0.1, x1: 3.6, y0: -1.1, y1: 0.45 }),
  b25: () => ({ x0: -0.12, x1: 1.95, y0: -0.05, y1: 0.42 }),
  b17: () => ({ x0: -0.15, x1: 2.6, y0: -0.12, y1: 1.1 }),
  rien: () => ({ x0: 0, x1: 1, y0: 0, y1: 1, sans: true }),
};
