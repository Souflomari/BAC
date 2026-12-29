/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les pendules : torsion, pesant et simple » : les données et les calculs.
 * Plan : docs/refonte/specs/pendules.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la leçon,
 * ou valeur CALCULÉE). Unités du système international partout : m, kg, s, rad, N·m, kg·m².
 *
 * SOURCES : [V] lu sur le sujet (PDF d'AlloSchool) ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Sujet PC 2013 R (RS 28), mécanique, partie 1 : barre homogène, ℓ = 1,5 m, J_Δ = (1/3)·m·ℓ².
 *  2. [V] Sujet PC 2014 R (RS 28), deuxième partie : figure 3, θ(t) ; g = 10 m.s⁻².
 *  3. [V] Sujet PC 2025 R (RS 28F), partie II : J_Δ = 6,67.10⁻³ kg.m² ; figure 3, vitesse angulaire ; π² = 10.
 *  4. [V] Sujet SM 2012 R (RS 31), deuxième partie : figure 2, accélération angulaire en fonction de θ.
 *  5. [V] Sujet SM 2012 N (NS 31), deuxième partie, 1.1 et 1.2 : J_Δ = 9,8.10⁻² kg.m², m₁ + m₂ = 200 g, d = 50 cm, g₀ = 9,8 m.s⁻².
 *  6. [V] Sujet PC 2016 R (RS 28F) : la tige au-dessus de l'axe et son ressort spiral (montage de l'étape `spirale`).
 *  7. Choix d'auteur : tout le reste.
 */
import { fr, sciF, outilsMvt } from "./rotation-outils.js";
export { fr, sciF, outilsMvt };

const PI = Math.PI;
export const G = 9.8, G_LUNE = 1.6;                                 // m·s⁻²
export const periode = (inertie, rappel) => 2 * PI * Math.sqrt(inertie / rappel);
export const simple = (L, g = G) => periode(L, g);

/** la position : lâché (ou lancé) à t = 0 */
export const pos = ({ X, T, phi = 0, tau = 0 }, t) => { const u = Math.max(0, t); return X * Math.cos((2 * PI * u) / T + phi) * (tau > 0 ? Math.exp(-u / tau) : 1); };

/** le pendule sans l'approximation : θ̈ = −(2π/T₀)²·sin θ, lâché de X. Table calculée une fois (Runge-Kutta, pas de 2 ms), puis lue. */
const TABLES = {};
export function posExacte({ X, T }, t) {
  const cle = `${X}|${T}`, h = 0.002, w2 = ((2 * PI) / T) ** 2;
  const b = TABLES[cle] || (TABLES[cle] = { v: [X], a: X, w: 0 });
  const n = Math.max(0, t) / h;
  const f = (a) => -w2 * Math.sin(a);
  while (b.v.length < n + 2) {
    const { a, w } = b, k1 = f(a), k2 = f(a + (h / 2) * w), k3 = f(a + (h / 2) * w + (h * h * k1) / 4), k4 = f(a + h * w + (h * h * k2) / 2);
    b.a = a + h * w + ((h * h) / 6) * (k1 + k2 + k3); b.w = w + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4); b.v.push(b.a);
  }
  const i = Math.floor(n); return b.v[i] + (b.v[i + 1] - b.v[i]) * (n - i);
}

/* ---------- 0. ce qu'il faut savoir ---------- */
export const SAV = { a: 100 };
export const SAV_T = (2 * PI) / Math.sqrt(SAV.a);                   // 0,63 s
export const SAV_R = (2 * PI) / SAV.a;                              // 0,063 : racine oubliée
export const SAV_I = 2 * PI * Math.sqrt(SAV.a);                     // 63 : inversée

/* ---------- 1. le pendule de torsion ---------- */
export const TOR = { J: 2.0e-3, C: 2.0e-2, X: 0.5 };
export const TOR_T = periode(TOR.J, TOR.C);                         // 1,99 s
export const TOR_T4 = periode(4 * TOR.J, TOR.C);                    // 3,97 s
export const LIRE = { X: 0.4, T: 2.0, phi: -PI / 2 };

/* ---------- 2. la barre ---------- */
export const BAR = { l: 0.6 };
export const BAR_L = (2 * BAR.l) / 3;                               // 0,40 m : le fil synchrone
export const BAR_T = simple(BAR_L);                                 // 1,27 s
export const FILS = [0.3, BAR_L, 0.6];                              // m : les trois fils de l'énigme
export const PETIT = 0.2, GRAND = 1;                                // rad
export const ecart = (a) => a / Math.sin(a) - 1;                    // de combien θ dépasse sin θ

/* ---------- 3. le rappel ---------- */
export const RAP = { J: 1.0e-3, C: 0.04 };
export const RAP_T = periode(RAP.J, RAP.C);                         // 0,99 s
export const RAP_I = periode(RAP.C, RAP.J);                         // 40 : inversée
export const RAP_2 = RAP_T / (2 * PI);                              // 0,16 : 2π oublié

/* ---------- 4. les réglages ---------- */
export const REG = {
  L: [0.05, 0.08, 0.12, 0.16, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
  m: [0.05, 0.1, 0.2, 0.4], X: [0.05, 0.1, 0.15, 0.2], cible: 2.0,
};
export const L_CIBLE = (G_LUNE * REG.cible ** 2) / (4 * PI ** 2);    // 0,162 m
export const reussi = (L, g) => g === G_LUNE && fr(simple(L, g), 1) === fr(REG.cible, 1);

/* ---------- 5. les amortissements ---------- */
export const SOL = { X0: 0.5, d: 0.1, T: 1 }, FLU = { X0: 0.5, q: 0.8, T: 1 };
/** frottement solide : exact, demi-oscillation par demi-oscillation ; l'amplitude perd d à chaque oscillation */
export function thSolide(t) {
  const c = SOL.d / 4, k = Math.max(0, Math.floor((2 * t) / SOL.T)), A0 = SOL.X0 - 2 * c * k, s = k % 2 ? -1 : 1;
  if (A0 <= c) return s * Math.max(0, A0);
  return s * (c + (A0 - c) * Math.cos((2 * PI * (t - (k * SOL.T) / 2)) / SOL.T));
}
export const thFluide = (t) => FLU.X0 * Math.pow(FLU.q, t / FLU.T) * Math.cos((2 * PI * t) / FLU.T);
export const CR_SOL = [0, 1, 2, 3].map((k) => SOL.X0 - SOL.d * k);
export const CR_FLU = [0, 1, 2, 3].map((k) => FLU.X0 * FLU.q ** k);

/* ---------- 6. deux corps liés ; la tige et son ressort spiral ---------- */
export const COM = { K: 40, m: 1, jr2: 3, X: 3 };                   // N·m⁻¹, kg, J_Δ/R² en kg, cm
export const COM_T = periode(COM.m, COM.K);                         // 0,99 s : poulie légère
export const COM_TL = periode(COM.m + COM.jr2, COM.K);              // 1,99 s : poulie lourde

/* ---------- 7. les sujets ---------- */
export const P13 = { l: 1.5, L: (2 * 1.5) / 3, bareme: [1, 1, 1, 0.75] };
export const P14 = { X: PI / 15, T: 2, g: 10, p2: 10, L: (10 * 4) / 40, bareme: [0.5, 0.5, 0.25] };
export const P25 = (() => {
  const J = 6.67e-3, T = 4, V = 0.25, p2 = 10;
  return { J, T, V, p2, X: (V * T) / (2 * PI), Xf: (V * 2 * PI) / T, C: (4 * p2 * J) / T ** 2, bareme: [0.5, 0.5, 0.75, 0.5] };   // 0,16 rad ; 1,7·10⁻²
})();
export const S12 = (() => {
  const X = PI / 4, A = 32, w2 = A / X;
  return { X, A, w2, T: (2 * PI) / Math.sqrt(w2), bareme: [0.75, 0.5, 0.75] };   // 40,7 s⁻² ; 0,98 s
})();
export const N12 = (() => {
  const J = 9.8e-2, m = 0.2, d = 0.5, g = 9.8;
  return { J, m, d, g, X: PI / 18, r: J / (m * g * d), T: 2 * Math.sqrt(10 * (J / (m * g * d))), bareme: [0.25, 0.5] };   // 0,1 s² ; 2,0 s
})();

/* ---------- 8. le retour : une bille de même masse au bout de la barre ---------- */
export const RET = { L: (8 * BAR.l) / 9 };                          // (4/3)·m·ℓ² / (2m × 3ℓ/4) = 8ℓ/9 = 0,53 m
RET.T = simple(RET.L);
