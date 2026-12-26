/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'énergie des pendules » : les données et les calculs.
 * Plan : docs/refonte/specs/energie-pendules.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la leçon,
 * ou valeur CALCULÉE). Unités du système international partout : m, kg, s, rad, J, kg·m².
 *
 * SOURCES : [V] lu sur le sujet (PDF d'AlloSchool, page affichée) ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Sujet PC 2019 R (RS28F), partie 2 : θ_m = 0,5 rad ; figure 4, E_pt(t) ; t₁ = 0,3 s.
 *  2. [V] Sujet PC 2016 N (NS28F) : m = 350 g, L = 58 cm, g = 9,81 m.s⁻² ; figure 3, E_c(θ).
 *  3. [V] Sujet PC 2023 N (NS 28F), partie II : θ₀ = 9°, ℓ = 2,4 m, g = 10 m.s⁻².
 *  4. [V] Sujet PC 2025 R (RS28F), partie II : J_Δ = 6,67.10⁻³ kg.m² ; figure 3, θ̇(t) ; t₂ = 3,4 s.
 *  5. [V] Sujet SM 2010 R (RS31), 2ème partie : ℓ = 60,0 cm, g = 9,80 m.s⁻² ; figure 3, E_p(θ) et deux lignes E_m.
 *  6. [V] Sujet SM 2019 N (NS30F), partie II, question 2-1 (littérale). Ses données chiffrées ne servent pas : J_Δ < m·OG².
 *  7. [V] Sujet PC 2016 R (RS28F) : m = 5.10⁻² kg, L = 7.10⁻¹ m, C = 1,31 N.m.rad⁻¹, J_Δ = m.L² ; figure 3, E_C(θ).
 *  8. [V] Sujet PC 2015 R (RS 28) : J_Δ = 2,4.10⁻³ kg.m², θ_m = 0,4 rad ; figure 2, E_p et E_C en fonction de θ.
 *  9. Choix d'auteur : tout le reste.
 */
import { fr, sciF, outilsMvt } from "./rotation-outils.js";
export { fr, sciF, outilsMvt };

const PI = Math.PI;
export const G = 9.8;                                               // m·s⁻²
export const DEG = 180 / PI;
export const ec = (J, w) => 0.5 * J * w * w;
export const ept = (C, a) => 0.5 * C * a * a;

/* ---------- 0. l'énigme : une barre lancée d'en bas ---------- */
export const BAR = (() => { const m = 0.5, l = 0.8; return { m, l, d: l / 2, J: (m * l * l) / 3, w1: 5, w2: 10 }; })();
export const MGD = BAR.m * G * BAR.d;                               // 1,96 J
export const SOM = 2 * MGD;                                         // 3,92 J : le sommet
export const E1 = ec(BAR.J, BAR.w1), E2 = ec(BAR.J, BAR.w2);        // 1,33 J ; 5,33 J
export const haut = (E) => Math.acos(1 - E / MGD);                  // l'angle où la barre s'arrête, si E < 2·m·g·d
export const A1 = haut(E1);                                         // 1,24 rad : 71°
export const W_LIM = Math.sqrt((2 * SOM) / BAR.J);                  // 8,57 rad·s⁻¹

/**
 * La barre lancée d'en bas, sans frottement ni approximation : θ̈ = −(m·g·d/J)·sin θ. Table calculée une fois
 * (Runge-Kutta, pas de 1 ms), puis lue. θ n'est pas ramené dans un tour : il dépasse 2π si la barre tourne.
 */
const TABLES = {};
export function lancee(w0, t) {
  const h = 0.001, k = MGD / BAR.J, b = TABLES[w0] || (TABLES[w0] = { v: [0], a: 0, w: w0 }), n = Math.max(0, t) / h, f = (a) => -k * Math.sin(a);
  while (b.v.length < n + 2) {
    const { a, w } = b, k1 = f(a), k2 = f(a + (h / 2) * w), k3 = f(a + (h / 2) * w + (h * h * k1) / 4), k4 = f(a + h * w + (h * h * k2) / 2);
    b.a = a + h * w + ((h * h) / 6) * (k1 + k2 + k3); b.w = w + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4); b.v.push(b.a);
  }
  const i = Math.floor(n); return b.v[i] + (b.v[i + 1] - b.v[i]) * (n - i);
}
/** la première date où θ atteint a (rad), puis repasse par 0 si `retour` */
export function date(w0, a) { let t = 0; while (t < 12 && lancee(w0, t) < a) t += 0.001; return t; }
export const T_ALLER = (() => { let t = 0.05; while (lancee(BAR.w1, t) > 0) t += 0.001; return t; })();      // partie, montée, revenue en bas
export const T_2TOURS = date(BAR.w2, 4 * PI);                        // deux tours complets
export const T_TOUR = date(BAR.w2, 2 * PI);                          // un tour complet
/** la durée de la montée, si la barre n'a pas assez d'énergie pour passer en haut : jusqu'à l'arrêt */
export const montee = (w0) => { let t = 0.05; while (lancee(w0, t + 0.001) > lancee(w0, t)) t += 0.001; return t; };
/** le même angle, entre −π et π */
export const ramene = (a) => a - 2 * PI * Math.ceil((a - PI) / (2 * PI));

/* ---------- 1. ce qu'il faut savoir ---------- */
export const SAV = { J: 0.02, w: 10 };
export const SAV_E = ec(SAV.J, SAV.w);                              // 1,0 J

/* ---------- 2. le pendule de torsion ---------- */
export const TOR = { J: 2.0e-3, C: 2.0e-2, X: 0.5, x: 0.25, X2: 0.4 };
export const TOR_T = 2 * PI * Math.sqrt(TOR.J / TOR.C);             // 1,99 s
export const TOR_E = ept(TOR.C, TOR.X);                             // 2,5 mJ
export const TOR_W = TOR.X * Math.sqrt(TOR.C / TOR.J);              // 1,58 rad·s⁻¹
export const TOR_P = ept(TOR.C, TOR.x);                             // 0,63 mJ
export const TOR_D = ept(TOR.C, TOR.X2) - TOR_E;                    // −0,90 mJ

/* ---------- 3. les petits angles ---------- */
export const BAS = { L: 1.0, X: 0.2 };
export const BAS_V = BAS.X * Math.sqrt(G * BAS.L);                  // 0,63 m·s⁻¹
export const BAS_H = Math.sqrt(2 * G * BAS.L * BAS.X);              // 2,0 : hauteur prise égale à l'arc
export const PETIT = { X: 0.3 };                                    // rad : la barre de l'énigme, petites oscillations
export const PETIT_T = 2 * PI * Math.sqrt(BAR.J / MGD);             // 1,47 s

/* ---------- 4. le rappel ---------- */
export const RAP = { C: 0.1, a: 0.4, b: 0.2 };
export const RAP_W = ept(RAP.C, RAP.a) - ept(RAP.C, RAP.b);         // 6,0 mJ
export const RAP_D = ept(RAP.C, RAP.a - RAP.b);                     // 2,0 mJ : carré de la différence

/* ---------- 5. la manipulation ---------- */
export const REG = { min: 2, max: 10, pas: 0.1, w0: 5 };
export const fait = (w) => ec(BAR.J, w) > SOM;                      // la barre fait le tour
export const REG_OK = Math.ceil(W_LIM * 10) / 10;                   // 8,6 rad·s⁻¹

/* ---------- 6. les sujets ---------- */
export const P19 = (() => { const X = 0.5, E = 0.05, T = 0.8, t = 0.3, f = (u) => E * Math.cos((2 * PI * u) / T) ** 2; return { X, E, T, t, f, p: f(t), c: E - f(t), C: (2 * E) / X ** 2, bareme: [0.75, 0.5, 0.75] }; })();
export const P16 = (() => { const m = 0.35, L = 0.58, g = 9.81, X = 0.2, E = 0.04; return { m, L, g, X, E, v: Math.sqrt((2 * E) / m), a: X / Math.SQRT2, bareme: [0.75, 0.25, 0.25, 0.5, 0.75] }; })();
export const P23 = (() => { const a = 9, l = 2.4, g = 10, r = a / DEG; return { a, l, g, r, w: r * Math.sqrt(g / l), bareme: [0.5, 0.5, 0.75] }; })();
export const P25 = (() => { const J = 6.67e-3, V = 0.25, T = 4, t = 3.4, w = 0.2; return { J, V, T, t, w, E: ec(J, V), W: ec(J, w), bareme: [0.5, 0.75] }; })();
export const S10 = (() => { const l = 0.6, g = 9.8, X = PI / 3, E1 = 0.5, E2 = 2.5, s = 2, m = (E, a, d = l / 2) => E / (g * d * (1 - Math.cos(a))); return { l, g, X, E1, E2, s, masse: m, m: m(E1, X), bareme: [0.5, 0.75, 0.5] }; })();
export const S19 = { bareme: [0.75] };
export const Q16 = (() => { const m = 0.05, L = 0.7, X = 0.15, E = 10.8e-3, J = m * L * L; return { m, L, X, E, J, w: Math.sqrt((2 * E) / J), bareme: [0.5, 0.5, 0.75] }; })();
export const R15 = (() => { const J = 2.4e-3, X = 0.4, a = 0.2, C = 0.02, E = ept(C, X), p = ept(C, a); return { J, X, a, C, E, p, c: E - p, w: Math.sqrt((2 * (E - p)) / J), W: -p, bareme: [0.75, 0.75] }; })();

/* ---------- 7. le retour ---------- */
export const RET = { E: 3.5 };                                      // J : sous le sommet, de peu
export const RET_W = Math.sqrt((2 * RET.E) / BAR.J);                // 8,1 rad·s⁻¹
export const RET_A = haut(RET.E);                                   // 142°
export const RET_T = (() => { let t = 0.05; while (lancee(RET_W, t) > 0) t += 0.001; return t; })();

/* ---------- 8. la bille au bout de son fil, lâchée de 1 rad ---------- */
export const BIL = (() => {
  const X = 1, T = 2 * PI * Math.sqrt(1 / G);                        // un fil de 1 m
  let x = 1, y = Math.cos(X / 2); for (let i = 0; i < 6; i++) [x, y] = [(x + y) / 2, Math.sqrt(x * y)];   // la vraie période : T/moyenne arithmético-géométrique
  return { X, T, q: T / x / 4, k: 1 + 2 * (1 - Math.cos(X)) };       // un quart de période ; T/(m·g) en bas = 1,92
})();
