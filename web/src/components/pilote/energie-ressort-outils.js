/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'énergie de l'oscillateur solide-ressort » : les données et les calculs.
 * Plan : docs/refonte/specs/energie-ressort.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la leçon,
 * ou valeur CALCULÉE). Positions en centimètres, énergies en millijoules, masses en kg, raideurs en N·m⁻¹ : c'est dit
 * à chaque fonction.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Sujet SVT 2025 N (NS 27F), partie 2, question 3 : m = 200 g, figure 4 E_pe(x_G), 10 mJ par division.
 *  2. [V] Sujet PC 2017 R (RS 28F), questions 3 et 4 : K = 20 N.m⁻¹, figure 2 (X_m = 6 cm, T₀ = 0,4 s).
 *  3. [V] Sujet PC 2015 N (NS 28), deuxième partie : k = 20 N.m⁻¹, figure 3 (crêtes 2,5 cm, 1,6 cm, 1,0 cm ; 0,6 s).
 *  4. [V] Sujet SM 2023 N (NS 31), partie 2 : a = 2 cm, g = 10 m.s⁻², figure 2 (E_P de 2 à 8 mJ, 5 mJ à t = 0).
 *  5. Choix d'auteur : tout le reste.
 */
import { fr, outilsMvt } from "./mouvement-plan-outils.js";
export { fr, outilsMvt };

const PI = Math.PI;
export const periode = (m, K) => 2 * PI * Math.sqrt(m / K);        // s
/** ½·K·x² ; x en cm, le résultat en mJ */
export const epe = (K, x) => 0.05 * K * x * x;
/** la vitesse (m·s⁻¹) d'un solide de masse m (kg) qui porte E (mJ) */
export const vitesse = (E, m) => Math.sqrt((2 * E) / 1000 / m);

/** Lâché sans vitesse de X (cm), pulsation propre w, amortissement l (s⁻¹) : position (cm) et énergies en fonction de t */
export function libre({ X, w, l = 0 }) {
  const W = Math.sqrt(w * w - l * l);
  const x = (t) => { const u = Math.max(0, t); return X * Math.exp(-l * u) * (Math.cos(W * u) + (l / W) * Math.sin(W * u)); };
  const v = (t) => { const u = Math.max(0, t); return -X * ((w * w) / W) * Math.exp(-l * u) * Math.sin(W * u); };   // cm·s⁻¹
  /** l'énergie mécanique (mJ) pour une raideur K : ½·K·(x² + v²/w²) */
  return { x, v, em: (K, t) => epe(K, Math.hypot(x(t), v(t) / w)), T: (2 * PI) / W };
}
/** pulsation propre et amortissement tels que la pseudo-période soit T et l'amplitude multipliée par q à chaque période */
export const amorti = (X, T, q) => { const l = -Math.log(q) / T; return libre({ X, l, w: Math.hypot((2 * PI) / T, l) }); };

/* ---------- 0. ce qu'il faut savoir ---------- */
export const SAV = { m: 0.5, v: 0.6 };
export const SAV_E = 500 * SAV.m * SAV.v ** 2;                      // 90 mJ
export const SAV_2 = 2 * SAV_E;                                    // 180 : ½ oublié
export const SAV_V = 500 * SAV.m * SAV.v;                          // 150 : carré oublié

/* ---------- 1. le montage de la leçon ---------- */
export const M = 0.25, K = 25, X = 4;                              // kg, N·m⁻¹, cm
export const EM = epe(K, X);                                       // 20 mJ
export const VM = vitesse(EM, M);                                  // 0,40 m·s⁻¹
export const T0 = periode(M, K);                                   // 0,628 s
export const FM = (K * X) / 100;                                   // 1,0 N : la force au bout
export const AC = { ok: EM / 1000, rect: (2 * EM) / 1000, sansCarre: 0.5 * K * (X / 100) };   // 0,020 ; 0,040 ; 0,50 J
export const VP = (() => { const x = 3.2, p = epe(K, x), c = EM - p; return { x, p, c, v: vitesse(c, M), fP: vitesse(p, M), fM: vitesse(EM, M) }; })();
export const RAC34 = Math.sqrt(3) / 2;                             // 0,87
export const RAC12 = Math.SQRT1_2;                                 // 0,71

/* ---------- 2. les réglages ---------- */
export const CIB = { E: 45, K: 25 };
export const REG = { K: [15, 20, 25, 30], X: [3, 4, 5, 6, 7], f: Array.from({ length: 21 }, (_, i) => (i - 10) / 10) };
export const reussi = (k, x) => k === CIB.K && fr(epe(k, x), 0) === fr(CIB.E, 0);

/* ---------- 3. les diagrammes ---------- */
export const DX = { x2: 16, E: 32 };                               // cm², mJ
export const DX_P = DX.E / DX.x2 * 10;                             // 20 J·m⁻² (1 mJ/cm² = 10 J/m²)
export const DX_K = 2 * DX_P;                                      // 40 N·m⁻¹

/* ---------- 4. le rappel, le frottement ---------- */
export const RAP = { K: 50, a: 2, b: 4 };
export const RAP_W = epe(RAP.K, RAP.a) - epe(RAP.K, RAP.b);        // −30 mJ
export const RAP_F = -epe(RAP.K, RAP.b - RAP.a);                   // −10 mJ
export const FRO = { q: 0.5, T: T0 };                              // l'amplitude est divisée par 2 en une oscillation
export const X2 = X * FRO.q;                                       // 2,0 cm
export const DEM = epe(K, X2) - EM;                                // −15 mJ

/* ---------- 5. les sujets ---------- */
/** SVT 2025 N, figure 4 : quatre divisions de 10 mJ au bord, X_m = 0,04 m */
export const S25 = (() => { const E = 40, Xm = 4, x = 2, k = (2 * E) / 1000 / (Xm / 100) ** 2; return { E, Xm, x, K: k, fDemi: k / 2, fLarg: k / 4, p: epe(k, x), c: E - epe(k, x), bareme: [0.5, 0.5, 0.75] }; })();
/** PC 2017 R, figure 2 */
export const P17 = (() => { const k = 20, Xm = 6, T = 0.4, t = 0.3, xB = Xm / 2; return { K: k, Xm, T, t, E: epe(k, Xm), f34: 0.75 * epe(k, Xm), xB, W: -epe(k, xB), fR: -2 * epe(k, xB), bareme: [0.75, 0.75] }; })();
/** PC 2011 R, mécanique, 2e situation, question 2-3 b : la réponse écrite (`bac-redige`) ; X_m et K viennent des questions 2-1 et 2-2 */
export const P11 = (() => { const m = 0.182, Xm = 4, k = 20; return { m, Xm, K: k, T: 2 * Math.PI * Math.sqrt(m / k), v: (Xm / 100) * Math.sqrt(k / m), bareme: 1 }; })();   // 0,42 m·s⁻¹
/** PC 2015 N, figure 3 */
export const P15 = (() => { const k = 20, a = 2.5, b = 1, T = 0.6, t1 = 1.2, d = epe(k, b) - epe(k, a); return { K: k, a, b, T, t1, d, f: epe(k, a - b), q: Math.sqrt(b / a), bareme: [0.5, 1, 1] }; })();
export const x15 = amorti(P15.a, P15.T, P15.q).x;
/** SM 2023 N, figure 2 */
export const S23 = (() => {
  const a = 0.02, gr = 10, bas = 2, haut = 8, E = 5, t = 0.25, m = (2 * bas) / 1000 / (gr * a);
  return { a, g: gr, bas, haut, E, t, m, fA: m / 2, fH: (2 * haut) / 1000 / (gr * a), c: haut - E, v: vitesse(haut - E, m), fM: vitesse(haut, m), fP: vitesse(E, m), T: 0.5, K: (4 * PI ** 2 * m) / 0.25, bareme: [0.5, 0.75, 0.75, 0.5] };
})();
export const e23 = (t) => S23.bas + (S23.haut - S23.bas) * Math.cos(4 * PI * t + PI / 4) ** 2;
