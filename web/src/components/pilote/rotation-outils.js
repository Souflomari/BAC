/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La rotation autour d'un axe fixe » : les données et les calculs.
 * Plan : docs/refonte/specs/rotation.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la leçon,
 * ou valeur CALCULÉE). Unités du système international partout : m, kg, s, N, N·m, kg·m², rad.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Sujet PC 2024 N (NS 28F), partie 2, figure 3 : θ(t) = 20t² ; g = 10 ; r = 10 cm ; m = 100 kg ; α = 45° ; J_Δ = 2.10⁻².
 *  2. [V] Sujet SM 2024 N (NS 31), partie 1, question 1 : r = 5 cm ; m = 100 g ; figure 2 (droite de 10 à 26 rad.s⁻¹ en 0,4 s).
 *  3. [V] Sujet SM 2022 R (RS 30F), partie I : m = 0,5 kg ; R = 6 cm ; figure 2 (droite par l'origine, 80 rad.s⁻¹ à 1 s).
 *  4. [V] Sujet PC 2011 R (RS 28), première situation : r = 20 cm ; m₁ = 50 kg ; 𝓜 = 104,2 N.m ; z = 0,2.t².
 *  5. Choix d'auteur : tout le reste.
 */
import { fr, outilsMvt as communs } from "./mouvement-plan-outils.js";
export { fr };

const PI = Math.PI;
export const G = 10;                                               // m·s⁻²
export const tours = (rad) => rad / (2 * PI);
/** l'accélération d'une charge m pendue à une poulie (J, R) : m·g/(m + J/R²) */
export const accCharge = (m, J, R) => (m * G) / (m + J / (R * R));

/* ---------- 0. ce qu'il faut savoir : le moment d'une force ---------- */
export const SAV = { F: 10, d: 0.2 };
export const SAV_M = SAV.F * SAV.d;                                // 2,0 N·m
export const SAV_Q = SAV.F / SAV.d;                                // 50 : F/d

/* ---------- 1. l'énigme : deux cylindres, même masse, même rayon, même charge ---------- */
export const ENI = (() => {
  const M = 2, R = 0.1, m = 1, Jp = 0.5 * M * R * R, Jc = M * R * R, ap = accCharge(m, Jp, R), ac = accCharge(m, Jc, R);
  return { M, R, m, Jp, Jc, ap, ac, Tp: m * (G - ap), Tc: m * (G - ac), mR2: m * R * R };
})();                                                              // a : 5,0 et 3,3 ; T : 5,0 et 6,7

/* ---------- 2. décrire ---------- */
export const TPP = { w1: 4, w2: 10, t: 3 };
export const TPP_A = (TPP.w2 - TPP.w1) / TPP.t;                    // 2,0
export const TPP_0 = TPP.w2 / TPP.t;                               // 3,3 : départ oublié
export const TPP_I = TPP.t / (TPP.w2 - TPP.w1);                    // 0,50 : pente inversée
export const ACC = { R: 0.1, w: 5 };
export const ACC_N = ACC.R * ACC.w ** 2;                           // 2,5
export const ACC_V = ACC.R * ACC.w;                                // 0,50 : v

/* ---------- 4. la relation fondamentale ---------- */
export const RFD = { J: 0.02, R: 0.1, F: 4, f: 0.1 };
export const RFD_A = (RFD.F * RFD.R - RFD.f) / RFD.J;              // 15
export const RFD_0 = (RFD.F * RFD.R) / RFD.J;                      // 20 : frottement oublié
export const RFD_S = (RFD.F * RFD.R + RFD.f) / RFD.J;              // 25 : signe

/* ---------- 5. uniformément variée ---------- */
export const TRS = { a: 2, t: 10 };
export const TRS_R = 0.5 * TRS.a * TRS.t ** 2;                     // 100 rad
export const TRS_N = tours(TRS_R);                                 // 15,9
export const RAP = { J: 0.05, m: 0.6, f: 0.2 };
export const RAP_A = (RAP.m - RAP.f) / RAP.J;                      // 8,0
export const RAP_0 = RAP.m / RAP.J;                                // 12
export const RAP_I = RAP.J / (RAP.m - RAP.f);                      // 0,125

/* ---------- 6. les réglages ---------- */
export const REG = { J: [0.005, 0.01, 0.015, 0.02, 0.03, 0.04], m: [0.5, 1, 1.5, 2], R: 0.1, cible: 5 };
export const reussi = (m, J) => Math.abs(accCharge(m, J, REG.R) / REG.cible - 1) < 0.02;

/* ---------- 7. les sujets ---------- */
export const P24 = (() => {
  const k = 20, r = 0.1, m = 100, al = 45, J = 0.02, tpp = 2 * k, a = r * tpp, t = 2;
  const Mo = (a / r) * (J + m * r * r) + m * G * r * Math.sin((al * PI) / 180);
  return { k, r, m, al, J, tpp, a, t, Mo, d: r * k * t * t, bareme: [0.5, 0.75, 1] };   // 111,5 N·m ; 8 m
})();
export const S24 = (() => {
  const w0 = 10, tpp = (26 - 18) / 0.2, t1 = 3, r = 0.05, m = 0.1, w1 = w0 + tpp * t1, at = r * tpp, T = m * (G - at);
  return { w0, tpp, t1, r, m, w1, f0: tpp * t1, fz: w0 + (20 / 0.25) * t1, at, an: r * w1 * w1, v: r * w1, T, P: m * G, Tf: m * (G + at), J: (T * r) / tpp, bareme: [0.5, 0.5, 0.5] };
})();
export const S22 = (() => {
  const m = 0.5, R = 0.06, tpp = 80, t = 10, th = 0.5 * tpp * t * t;
  return { m, R, tpp, t, th, n: tours(th), n2: 2 * tours(th), J: (m * G * R) / tpp - m * R * R, bareme: [0.5, 0.5, 0.5, 0.5, 0.5, 0.25] };
})();
export const P11 = (() => {
  const r = 0.2, m = 50, Mo = 104.2, k = 0.2, a = 2 * k, T = m * (G + a), D = Mo - T * r, J = (D * r) / a;
  return { r, m, Mo, k, a, T, D, J, fa: ((Mo - m * (G + k) * r) * r) / k, fo: D / a, bareme: [1.5, 0.75] };   // 0,10 ; 2,2 ; 0,50
})();

/**
 * Les outils de scène de la physique, plus deux lettres : θ̇ et θ̈. Le point combinant (U+0307, U+0308) se pose mal ou manque
 * dans beaucoup de polices : on écrit θ, puis on dessine les points au-dessus, comme les flèches des vecteurs.
 */
export function outilsMvt(ctx) {
  const O = communs(ctx), { E } = ctx;
  function points(t) {
    const fs = t.__fs || 26;
    for (const sp of Array.from(t.querySelectorAll ? t.querySelectorAll("tspan") : [])) {
      const m = /^(.*)θ([\u0307\u0308])$/.exec(sp.textContent || "");
      if (!m) continue;
      sp.textContent = `${m[1]}θ`;
      const n = m[2] === "\u0308" ? 2 : 1, suiv = sp.nextSibling, l = n === 2 ? 0.44 : 0.24;   // largeur d'un ou de deux points, écrits en « . »
      const p = E("tspan", { text: n === 2 ? ".." : ".", dx: (-(n === 2 ? 0.44 : 0.33) * fs).toFixed(1), dy: (-0.76 * fs).toFixed(1), "font-size": (0.8 * fs).toFixed(1), "font-style": "normal", "font-weight": 700, "letter-spacing": 0 });
      t.insertBefore(p, suiv);
      if (suiv) { const d = Number(suiv.getAttribute("dy") || 0); suiv.setAttribute("dy", (d + 0.76 * fs).toFixed(1)); suiv.setAttribute("dx", (0.09 * fs).toFixed(1)); }
    }
  }
  const setFx = (t, s) => { if (t.__r === s) return; t.__r = s; t.__s = null; O.setFx(t, s); points(t); };
  function lab(parent, x, y, str, cls, anchor, fs) { const t = O.lab(parent, x, y, "", cls, anchor, fs); setFx(t, str); return t; }
  function titre(g, a, b, x = 500) {
    const T = lab(g, x, 48, a || "", "nw-t s-ink", "middle", 26), S = lab(g, x, 82, b || "", "nw-s s-c", "middle", 22);
    return { T, S, set(c, d) { setFx(T, c || ""); setFx(S, d || ""); } };
  }
  return { ...O, setFx, lab, titre };
}
