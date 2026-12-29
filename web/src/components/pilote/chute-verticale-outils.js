/**
 * Les nombres et les lois de « La chute verticale » (plan : docs/refonte/specs/chute-verticale.md). Aucun nombre affiché
 * n'est écrit ailleurs : les scènes, le script et les retours partent d'ici.
 *
 * Valeurs de la leçon (inventées, et dites telles) : g = 10 m·s⁻² ; balle lancée à 8,0 m·s⁻¹ ; bille de 50 g,
 * k = 0,25 kg·s⁻¹, Archimède négligée. Sources : énigme, goutte de 3 mm à environ 8 m·s⁻¹ (modèle numérique cité par
 * https://en.wikipedia.org/wiki/Drop_(liquid), relu le 25 décembre) ; sujets : docs/sujets/pc/chute-mouvements-plans.md.
 */
export const G = 10;

/* ---------- l'énigme ---------- */
export const NUAGE = 1500, NUAGE_2 = 3000, V_GOUTTE = 8;
export const vVide = (h) => Math.sqrt(2 * G * h);
export const kmh = (v) => v * 3.6;

/* ---------- la chute libre ---------- */
export const V0 = 8;
export const T_SOMMET = V0 / G, H_SOMMET = (V0 * V0) / (2 * G), T_VOL = 2 * T_SOMMET;
export const zLibre = (t, v0 = V0) => v0 * t - (G * t * t) / 2;
export const vLibre = (t, v0 = V0) => v0 - G * t;

/* ---------- le frottement f = k·v ---------- */
export const BILLE = { m: 0.05, k: 0.25 };
export const RHO_Q = 0.3; // ρ_l / ρ_s quand on tient compte de la poussée d'Archimède
export const V_ENTREE = 4;
export const T_COURBE = 1.2;
export const limite = ({ m, k, q = 0 }) => (m * G * (1 - q)) / k;
export const tau = ({ m, k }) => m / k;
export function vF(t, o) {
  const vl = limite(o), v0 = o.v0 || 0;
  return vl + (v0 - vl) * Math.exp(-t / tau(o));
}
export function zF(t, o) {
  const vl = limite(o), v0 = o.v0 || 0;
  return vl * t + (v0 - vl) * tau(o) * (1 - Math.exp(-t / tau(o)));
}
export const VL = limite(BILLE), TAU = tau(BILLE), A0 = G;
export const AB = { A: G, B: BILLE.k / BILLE.m }; // dv/dt = A − B·v
export const V_A_TAU = vF(TAU, BILLE);

/* ---------- Euler ---------- */
export function euler({ A, B, v0 = 0 }, dt, n) {
  const L = [{ t: 0, v: v0, a: A - B * v0 }];
  for (let i = 1; i <= n; i++) {
    const p = L[i - 1], v = p.v + p.a * dt;
    L.push({ t: i * dt, v, a: A - B * v });
  }
  return L;
}
export const DT = 0.05;
export const EULER = euler(AB, DT, 8);
export const PAS = [0.1, 0.05, 0.025];
/** l'écart à la date 0,20 s entre Euler et la valeur exacte */
export const ecartEuler = (dt, t = 0.2) => Math.abs(euler(AB, dt, Math.round(t / dt))[Math.round(t / dt)].v - vF(t, BILLE));

/* ---------- les sujets ---------- */
// PC 2024 N : lecture de la figure 2 (vérifiée dans la transcription)
export const BAC24 = { vl: 0.7, tau: 0.1, mB: 5e-3, rhoB: 5526 };
BAC24.a0 = BAC24.vl / BAC24.tau;
BAC24.mu = BAC24.mB / BAC24.tau;
BAC24.rhoL = BAC24.rhoB * (1 - BAC24.a0 / G);
// PC 2018 N, question 4
export const BAC18 = { A: 9.26, B: 18.52, dt: 0.005, v3: 0.126, v5: 0.192, a5: 5.7 };
BAC18.a3 = BAC18.A - BAC18.B * BAC18.v3;
BAC18.v4 = BAC18.v3 + BAC18.a3 * BAC18.dt;
// PC 2023 N
export const BAC23 = { v0: 12, m: 0.08, lam: 0.12, a: 5, dt: 0.066 };
BAC23.h = (BAC23.v0 * BAC23.v0) / (2 * G);
BAC23.tRetour = (2 * BAC23.v0) / G;
BAC23.tau = BAC23.m / BAC23.lam;
BAC23.vavant = (BAC23.a - -G) * -BAC23.tau; // axe vers le haut : dv/dt = −g − v/τ
BAC23.vapres = BAC23.vavant + BAC23.a * BAC23.dt;
BAC23.vl = G * BAC23.tau;
// PC 2021 N, phase 1 : la droite de la figure 2
export const BAC21 = { pts: [[1, 10], [2, 20], [3, 30]] };
// PC 2022 N, partie 1 : τ et V_ℓ lus sur la figure 2 (docs/sujets), données de l'énoncé
export const BAC22 = { vl: 0.88, tau: 0.1, rhoA: 7800 };
BAC22.rhoR = BAC22.rhoA * (1 - BAC22.vl / (G * BAC22.tau));
