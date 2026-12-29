/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La particule chargée dans un champ uniforme » : les données sourcées et les calculs.
 * Plan : docs/refonte/specs/particule-chargee.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la
 * leçon, ou valeur CALCULÉE).
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *  1. [V] PC 2016 N (NS28F), Exercice IV, partie I : docs/sujets/_incoming/pc-2016-n.md.
 *  2. [V] SM 2016 R (RS31F), Mécanique, partie I : docs/sujets/_incoming/pc-sm-2016-r.md.
 *  3. [V] SM 2021 N (NS 30F), Exercice 5, partie II : docs/sujets/_incoming/pc-sm-2021-n.md (e et m_p en viennent aussi).
 *  4. m_e = 9,11·10⁻³¹ kg : valeur usuelle. Champs, tensions, vitesses de la leçon : choix d'auteur.
 */
import { NB, fr, sciH, sciF, TN, TS, outilsMvt, deg, sinD, cosD, G } from "./mouvement-plan-outils.js";
export { NB, fr, sciH, sciF, TN, TS, outilsMvt, deg, sinD, cosD, G };

export const QE = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27, UMA = 1.66e-27;

/** entre deux plaques : longueur l, écart d, tension U, v⃗₀ parallèle aux plaques ; L : du milieu des plaques à l'écran */
export function plaques({ U, d, l, v0, m = ME, L = 0 }) {
  const E = U / d, a = (QE * E) / m, t = l / v0, y = 0.5 * a * t * t, vy = a * t, tan = vy / v0;
  return { E, a, t, y, vy, tan, F: QE * E, v: Math.hypot(v0, vy), th: deg(Math.atan(tan)), D: L * tan };
}
/** dans B⃗ perpendiculaire à v⃗₀ : rayon, et sortie d'un couloir de largeur l */
export function cercle({ B, v0, m = ME, q = QE, l = 0, L = 0 }) {
  const R = (m * v0) / (q * B), sin = l / R, th = Math.asin(Math.min(1, sin));
  return { R, F: q * v0 * B, sin, th: deg(th), y: R * (1 - Math.cos(th)), D: L * Math.tan(th), Dap: (L * l) / R };
}

/* ---------- le prérequis : un virage ---------- */
export const SAV = { v: 6.0, r: 4.0 };
export const SAV_AN = SAV.v ** 2 / SAV.r;                                  // 9,0
export const SAV_F1 = SAV.v / SAV.r;                                       // 1,5 : le carré oublié

/* ---------- l'énigme : deux couloirs de 8,0 cm ---------- */
export const ENI = { v0: 1.0e7, l: 0.08, U: 400, d: 0.08, B: 0.5e-3 };
export const ENI_E = plaques({ U: ENI.U, d: ENI.d, l: ENI.l, v0: ENI.v0 });
export const ENI_B = cercle({ B: ENI.B, v0: ENI.v0, l: ENI.l });
export const ENI_GAIN = 100 * (ENI_E.v / ENI.v0 - 1);                      // 22 %
export const P_E = ME * G, RAP_PF = ENI_E.F / P_E;                         // 8,8·10¹³

/* ---------- les plaques de la leçon (parties 2 et 3) ---------- */
export const PL = { U: 200, d: 0.04, l: 0.08, v0: 2.0e7, L: 0.30 };
export const PLQ = plaques(PL);
export const E_FAUX_PROD = PL.U * PL.d;                                    // 8,0
export const E_FAUX_CM = PL.U / (PL.d * 100);                              // 50
export const PL50 = plaques({ ...PL, U: 50 });                             // D = 1,3 cm
export const PL50L = plaques({ ...PL, U: 50, v0: PL.v0 / 2 });             // D = 5,3 cm

/* ---------- le cercle (partie 5) et la déflexion magnétique (partie 6) ---------- */
export const CE = { B: 2.0e-3, v0: 2.0e7 };
export const CER = cercle(CE), CER2 = cercle({ ...CE, B: 2 * CE.B });      // 5,7 et 2,8 cm
export const DB = { B: 0.25e-3, v0: 2.0e7, l: 0.08, L: 0.30 };
export const DBR = cercle(DB);                                             // R = 45,6 cm ; 10° ; D ≈ 5,3 cm

/* ---------- la manipulation : un ion, deux cibles ---------- */
export const ION = { m: 1.0e-26, B: [0.1, 0.2, 0.3, 0.4, 0.5], v: [0.5e5, 1.0e5, 1.5e5, 2.0e5] };
export const rIon = (B, v) => (ION.m * v) / (QE * B);                      // m
export const R_CIBLE = rIon(0.2, 1.0e5);                                   // 3,1 cm

/* ---------- PC 2016 N ---------- */
export const N16 = (() => {
  const V = 1e5, B = 0.5, mLi = 6.015, dLi = 3, dX = 6, ions = [["24", "12", "Mg", 23.985], ["26", "12", "Mg", 25.983], ["40", "20", "Ca", 39.952]];
  const rap = dX / dLi;
  return { V, B, mLi, dLi, dX, ions, rap, F: QE * V * B, mX: 2 * rap * mLi, bareme: [0.75, 0.25, 1, 0.25, 0.75] };
})();

/* ---------- PC 2018 R (RS28F), Ex. IV, partie I, question 4 (1 pt) : la réponse écrite ----------
   Énoncé transcrit dans docs/sujets/_incoming/pc-2018-r.md ; sur la figure 1, AC = 2 grandes divisions et AD = 8 : R_O/R_He = 4. */
export const R18 = (() => { const mHe = 6.68e-27, dHe = 2, dO = 8, rap = dO / dHe; return { mHe, dHe, dO, rap, mO: rap * mHe }; })();   // 2,67 × 10⁻²⁶ kg

/* ---------- SM 2016 R ---------- */
export const R16 = (() => {
  const OM = 0.054, D = 0.30, U = 1200, l = 0.02, d = 0.06, B = 1.01e-3;
  return { OM, D, U, l, d, B, V0: U / (l * B), em: (U * OM) / (D * d * l * B * B), bareme: [0.5, 0.5, 0.25, 0.5, 0.75] };
})();

/* ---------- SM 2021 N ---------- */
export const N21 = (() => {
  const L = 0.20, d = 0.07, al = 30, V0 = 4.5e5, m = MP;
  const U0 = (m * d * V0 * V0 * sinD(2 * al)) / (QE * L), a = (QE * U0) / (m * d), ym = (V0 * sinD(al)) ** 2 / (2 * a);
  return { L, d, al, V0, m, U0, a, ym, dist: d / 2 - ym, bareme: [0.5, 0.25, 0.5, 0.5] };
})();

/* ---------- la copie fautive du bilan ---------- */
export const COPIE3 = { y: 1.5, d: 2.0 };                                  // cm
