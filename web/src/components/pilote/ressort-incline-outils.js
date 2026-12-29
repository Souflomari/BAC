/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le ressort vertical ou incliné » : les données et les calculs.
 * Plan : docs/refonte/specs/ressort-incline.md.
 *
 * Aucun nombre calculé n'est écrit à la main dans la leçon : il vient de ce fichier (donnée sourcée, valeur de la leçon, ou valeur
 * CALCULÉE). Positions en centimètres, énergies en millijoules, masses en kg, raideurs en N·m⁻¹ : c'est dit à chaque fonction.
 *
 * SOURCES : [V] lu sur l'image du sujet ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Sujet SM 2024 N (NS 31), partie 2 : m = 100 g, α = 30°, g = 10, π² ≃ 10, figure 5 v_x(t).
 *  2. [V] Sujet SM 2017 R (RS30 F), partie I, question 2-3-1 : figure 4, E_p(z), 40 mJ en 0 et 50 mJ en ±2 cm.
 *  3. [V] Sujet SM 2025 N (NS - 30F), exercice 5 : h = 102 m, m = 70 kg, L = 1,70 m, g = 9,8, ℓ₀ = 60 m, v₀ = 20 m.s⁻¹, K = 50 N.m⁻¹.
 *  4. [V] Sujet SM 2018 N (NS30F), partie II, questions 1 et 2-1 : tige inclinée de α par rapport à la verticale.
 *  5. Choix d'auteur : tout le reste.
 */
import { fr, outilsMvt } from "./mouvement-plan-outils.js";
export { fr, outilsMvt };

const PI = Math.PI;
export const rad = (a) => (a * PI) / 180;
export const periode = (m, K) => 2 * PI * Math.sqrt(m / K);        // s
/** ½·K·x² ; x en cm, le résultat en mJ */
export const epe = (K, x) => 0.05 * K * x * x;
/** l'allongement à l'équilibre, en cm ; `a` : la pente en degrés (90 : vertical) */
export const allonge = (m, K, a = 90, g = G) => (100 * m * g * Math.sin(rad(a))) / K;

/* ---------- le montage de la leçon ---------- */
export const G = 10;                                               // N·kg⁻¹
export const M = 0.2, K = 20, AL = 30, ZM = 3;                     // kg, N·m⁻¹, degrés, cm
export const P = M * G;                                            // 2,0 N
export const DL = allonge(M, K);                                   // 10 cm
export const DLP = allonge(M, K, AL);                              // 5,0 cm
export const T0 = periode(M, K);                                   // 0,628 s
export const E0 = epe(K, DL);                                      // 100 mJ : ½·K·Δℓ₀²

/* ---------- ce qu'il faut savoir ---------- */
export const SAV = { ok: P * Math.sin(rad(AL)), cos: P * Math.cos(rad(AL)), tout: P };   // 1,0 ; 1,7 ; 2,0 N

/* ---------- la manipulation : z de −5 à 5 cm, par demi-centimètre ---------- */
export const REG = { zmax: 5, pas: 0.5, cible: 0.6 };
export const tension = (z) => (K * (DL + z)) / 100;                // N
export const somme = (z) => P - tension(z);                        // N, comptée vers le bas

/* ---------- le calcul de T₀, le rappel, la Lune ---------- */
export const MES = { dl: 8, m: M };                                // cm, kg
export const MES_K = (100 * MES.m * G) / MES.dl;                   // 25 N·m⁻¹
export const MES_T = periode(MES.m, MES_K);                        // 0,56 s
export const RAP = { m: 0.3, K: 50, a: 30 };
export const RAP_OK = allonge(RAP.m, RAP.K, RAP.a);                // 3,0 cm
export const RAP_COS = allonge(RAP.m, RAP.K, 90 - RAP.a);          // 5,2 cm
export const RAP_TOUT = allonge(RAP.m, RAP.K);                     // 6,0 cm
export const LUNE = 6;                                             // g est six fois plus petite
export const DL_LUNE = DL / LUNE;                                  // 1,7 cm

/* ---------- les sujets ---------- */
/** SM 2024 N : v_x(0) = 0,158 m.s⁻¹, le maximum au double, T₀ = 0,4 s ; π² = 10 */
export const S24 = (() => {
  const m = 0.1, a = 30, v0 = 0.158, V = 2 * v0, T = 0.4, k = (4 * 10 * m) / (T * T), X = (100 * V * T) / (2 * PI), dl = -allonge(m, k, a);
  return { m, a, v0, V, T, K: k, X, dl, phi: -PI / 6, Em: epe(k, X) + epe(k, dl), F: (k * X) / 100, bareme: { q1: 0.25, q21: 0.5, q22: 0.75, q23: 0.25, q241: 0.5, q242: 0.25 } };
})();
export const v24 = (t) => -S24.V * Math.sin((2 * PI * t) / S24.T + S24.phi);
/** SM 2017 R, figure 4 : le ressort est sous le solide, il est comprimé */
export const S17 = (() => { const bas = 40, bord = 50, z = 2, k = (bord - bas) / (0.05 * z * z); return { bas, bord, z, K: k, dl: -Math.sqrt(bas / (0.05 * k)), fBas: bord / (0.05 * z * z), fDemi: k / 2, bareme: 0.5 }; })();
/** SM 2025 N, exercice 5, question 2 : longueurs en mètres */
export const S25 = (() => {
  const h = 102, m = 70, L = 1.7, g = 9.8, l0 = 60, v0 = 20, k = 50, p = (m * g) / k;
  const d = p + Math.sqrt(p * p + (m * v0 * v0) / k), dMax = h - l0 - L;
  return { h, m, L, g, l0, v0, K: k, p, d, tot: l0 + L + d, dMax, Kmin: (m * (v0 * v0 + 2 * g * dMax)) / (dMax * dMax), fPes: (m * v0 * v0) / (dMax * dMax), fV0: (2 * m * g) / dMax, fSans: Math.sqrt((m * v0 * v0) / k), bareme: { q21: 0.5, q221: 0.5, q222: 0.75, q223: 0.5, q23: 0.5 } };
})();
/** SM 2018 N, partie II, questions 1 et 2-1 : la réponse écrite (`bac-redige`) */
export const S18 = { bareme: [0.25, 0.5] };
