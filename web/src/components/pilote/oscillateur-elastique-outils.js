/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'oscillateur élastique : solide et ressort horizontal » : les données et les calculs.
 * Plan : docs/refonte/specs/oscillateur-elastique.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la leçon,
 * ou valeur CALCULÉE). Les scènes, le script et les gabarits d'exercices importent d'ici. Longueurs en mètres, masses en kg.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] NASA Goddard, « Mass Measurements Aboard Space Station Skylab » (pwg.gsfc.nasa.gov/stargaze/Sskylab.htm), lu en
 *     entier : une chaise oscillante à bord de Skylab, 1973 ; environ trois allers-retours chronométrés. Les valeurs de la
 *     leçon (raideur, durées, masses) sont un choix d'auteur, et l'étape le dit.
 *  2. [V] Sujet SVT 2019 R (RS27F), exercice 3, partie 2 : m = 0,24 kg, π² = 10, figure (3) ẍ(t).
 *  3. [V] Sujet PC 2023 R (RS 28F), partie II : m = 200 g, π² = 10, figure 3 x(t), k = 50 N.m⁻¹ imprimé.
 *  4. [V] Sujet SM 2022 R (RS 30F), partie II, situation 2 : figure 5, x(t) amortie.
 *  5. Choix d'auteur : tout le reste.
 */
import { fr, ent, sciF, TN, TS, outilsMvt } from "./mouvement-plan-outils.js";
export { fr, ent, sciF, TN, TS, outilsMvt };

const PI = Math.PI;
export const periode = (m, K) => 2 * PI * Math.sqrt(m / K);
/** la position : lâché (ou lancé) à t = 0 ; avant, le solide est tenu. X en cm, t en s. */
export const pos = ({ X, T, phi = 0, tau = 0 }, t) => { const u = Math.max(0, t); return X * Math.cos((2 * PI * u) / T + phi) * (tau > 0 ? Math.exp(-u / tau) : 1); };
export const vit = ({ X, T, phi = 0 }, t) => (t < 0 ? 0 : -((2 * PI) / T) * X * Math.sin((2 * PI * t) / T + phi));
export const acc = ({ X, T, phi = 0 }, t) => -(((2 * PI) / T) ** 2) * X * Math.cos((2 * PI * Math.max(0, t)) / T + phi);

/* ---------- 0. ce qu'il faut savoir ---------- */
export const SAV = { K: 20, dl: 0.05 };
export const SAV_T = SAV.K * SAV.dl;                               // 1,0 N
export const SAV_CM = SAV.K * 5;                                   // 100 : l'allongement laissé en cm
export const SAV_DIV = SAV.K / 5;                                  // 4,0 : raideur divisée par l'allongement

/* ---------- 1. le montage de la leçon ---------- */
export const M = 0.25, K = 10;                                     // kg, N·m⁻¹
export const T0 = periode(M, K);                                   // 0,993 s
export const X1 = 3, X2 = 6;                                       // cm : les deux lâchers
export const KR = 40;                                              // le ressort raide : quatre fois K
export const TR = periode(M, KR);
export const XL = 5;                                               // cm : l'essai dont on lit la courbe
export const FA = -K * (XL / 100);                                 // −0,50 N, en A
export const T4M = periode(4 * M, K);

/* ---------- 2. les réglages, le rappel ---------- */
export const CIB = { T: 2.0, K: 10 };
export const REG = { m: Array.from({ length: 30 }, (_, i) => (i + 1) * 0.05), K: [5, 10, 20, 30, 40], X: [2, 3, 4, 5, 6, 7] };
export const M_CIBLE = (CIB.K * CIB.T ** 2) / (4 * PI ** 2);        // 1,013 kg
export const reussi = (m, k) => k === CIB.K && fr(periode(m, k), 1) === fr(CIB.T, 1) && Math.abs(m - M_CIBLE) < 0.045;
export const RAP = { m: 0.4, K: 10 };
export const RAP_T = periode(RAP.m, RAP.K);                        // 1,3 s
export const RAP_INV = 2 * PI * Math.sqrt(RAP.K / RAP.m);          // 31 s
export const RAP_2PI = Math.sqrt(RAP.m / RAP.K);                   // 0,20 s

/* ---------- 3. la courbe v(t) à lire, la raideur ---------- */
export const LV = { V: 0.2, T: 2.0 };                              // m·s⁻¹, s
export const LV_X = (LV.V * LV.T) / (2 * PI);                      // 6,4 cm
export const LV_F = LV.V * PI;                                     // 63 cm : V·2π/T₀
export const RD = { m: 0.2, n: 20, dt: 10 };
export const RD_T = RD.dt / RD.n;                                  // 0,50 s
export const RD_K = (4 * PI ** 2 * RD.m) / RD_T ** 2;              // 32
export const RD_SC = (2 * PI * RD.m) / RD_T;                       // 2,5 : les carrés oubliés
export const RD_G = Math.round(RD_K) * 1000;                       // 32 000 : grammes

/* ---------- 4. le frottement ---------- */
export const TAU_F = 2.6;                                          // s : amortissement faible de la leçon
/** frottement solide : l'amplitude perd 4f/K par oscillation ; ici 0,8 cm. Exact, demi-oscillation par demi-oscillation. */
export const SOL = { X0: 4, d: 0.8, T: 1 };
export function xSolide(t) {
  const c = SOL.d / 4, k = Math.max(0, Math.floor((2 * t) / SOL.T)), A0 = SOL.X0 - 2 * c * k;
  if (A0 <= c) return (k % 2 ? -1 : 1) * Math.max(0, A0);
  const s = k % 2 ? -1 : 1;
  return s * (c + (A0 - c) * Math.cos((2 * PI * (t - (k * SOL.T) / 2)) / SOL.T));
}
export const FLU = { X0: 4, q: 0.7, T: 1 };
export const xFluide = (t) => FLU.X0 * Math.pow(FLU.q, t / FLU.T) * Math.cos((2 * PI * t) / FLU.T);
export const CR_SOL = [0, 1, 2, 3].map((k) => SOL.X0 - SOL.d * k);
export const CR_FLU = [0, 1, 2, 3].map((k) => FLU.X0 * FLU.q ** k);

/* ---------- 5. l'excitateur et la résonance ---------- */
export const EXC = { T0: 1.0, Te: 2.0 };
export const RES = { T0: 1.0, bas: 0.2, haut: 5.0, zf: 0.09, zF: 0.32 };
/** l'amplitude du résonateur rapportée à celle de l'excitateur, en fonction de la période de l'excitateur */
export const ampli = (Te, z, t0 = RES.T0) => { if (Te < 0.02) return 0; const r = t0 / Te; return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2); };

/* ---------- 6. les sujets ---------- */
/** SVT 2019 R : figure (3), ẍ(0) = −0,4 m·s⁻², T₀ = 2 s ; π² = 10 */
export const S19 = (() => {
  const a = 0.4, T = 2, m = 0.24, p2 = 10;
  const X = (a * T * T) / (4 * p2);                                // 0,04 m
  return { a, T, m, p2, X, K: (4 * p2 * m) / (T * T), V: (2 * PI * X) / T, fAmax: a, fUn: (a * T) / (2 * PI), t: [0.5, 1.5, 2.5], bareme: [0.5, 0.5, 0.75, 0.5, 0.75] };
})();
/** PC 2023 R : figure 3 */
export const P23 = { x0: 1, X: 2, T: 0.4, phi: PI / 3, m: 0.2, p2: 10, K: (4 * 10 * 0.2) / 0.4 ** 2, bareme: [0.5, 0.75, 0.5] };
/** PC 2025 N, exercice 4, partie 2, question 2-1 : figure 3, v_x(t) = −12,5·10⁻² sin(πt) ; la réponse écrite (`bac-redige`) */
export const P25 = { V: 0.125, T: 2, m: 0.25, bareme: 0.75 };
P25.X = (P25.V * P25.T) / (2 * PI);                                // 0,040 m
/** SM 2022 R : figure 5 ; crêtes à 0, 0,4 et 0,8 s, dans un rapport voisin de 0,67 */
export const S22 = { T: 0.4, q: 0.67, Tfaux: 0.5, bareme: [0.25, 0.25, 0.5] };
export const x22 = (t) => Math.pow(S22.q, t / S22.T) * Math.cos((2 * PI * t) / S22.T);

/* ---------- 7. l'astronaute ---------- */
export const AST = { K: 600, n: 10, dt: 23, siege: 10 };
export const AST_T = AST.dt / AST.n;                               // 2,3 s
export const AST_M = (AST.K * AST_T ** 2) / (4 * PI ** 2);          // 80 kg
export const AST_H = Math.round(AST_M) - AST.siege;                // 70 kg
