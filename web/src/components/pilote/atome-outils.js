/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'atome et la mécanique de Newton » : les données et les calculs.
 * Plan : docs/refonte/specs/atome.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la leçon,
 * ou valeur CALCULÉE). Énergies des niveaux en électronvolts ; longueurs d'onde en mètres ; le reste en unités SI.
 *
 * SOURCES : [V] lu sur la source citée.
 *
 *  1. [V, sur image] Sujet SM 2013 R (RS31), exercice 3, deuxième partie : E_n = −13,6/n² (eV) ; h = 6,63.10⁻³⁴ J.s ; c = 3,00.10⁸ m.s⁻¹ ;
 *     1 eV = 1,602.10⁻¹⁹ J ; diagramme −13,6 ; −3,39 ; −1,51 ; −0,85 ; −0,54 ; −0,37 ; −0,28 ; photons de 1,51 et 12,09 eV ; λ = 489 nm.
 *  2. [V, sur image] Sujet SM 2017 N (NS30F) : λ = 633 nm ; 1 eV = 1,6022.10⁻¹⁹ J ; niveaux du néon 20,66 ; 20,29 ; 19,45 ; 18,70 ; 18,37 eV.
 *  3. [V, sur image] Sujet PC 2015 N, QCM, question 3 : λ = 530 nm ; h = 6,63.10⁻³⁴ ; c = 3.10⁸.
 *  4. Constantes usuelles (k, G, e, masses, rayon de l'atome d'hydrogène), arrondies : elles ne servent qu'au rapport des deux forces.
 */
import { fr, sciF as sciX, outilsMvt } from "./mouvement-plan-outils.js";
export { fr, outilsMvt };
/** la leçon écrit 3,03·10⁻¹⁹, comme « lumiere » ; le point bas (6,63.10⁻³⁴) reste dans les citations */
export const sciF = (x, d) => sciX(x, d).replace(/[\s\u00a0]*×[\s\u00a0]*10/, "·10");

/* ---------- constantes ---------- */
export const H = 6.63e-34, C = 3.0e8, EV = 1.602e-19;
export const lamDe = (dE, ev = EV) => (H * C) / (dE * ev);          // m, ΔE en eV
export const eDe = (lam, ev = EV) => (H * C) / (lam * ev);          // eV, λ en m
export const nm = (x) => x * 1e9;

/* ---------- les deux forces, dans l'atome d'hydrogène ---------- */
export const FORCES = (() => {
  const k = 9.0e9, e = 1.6e-19, G = 6.67e-11, me = 9.11e-31, mp = 1.67e-27, r = 5.3e-11;
  const Fe = (k * e * e) / (r * r), Fg = (G * me * mp) / (r * r);
  return { r, Fe, Fg, rapport: Fe / Fg };                           // 8,2·10⁻⁸ N ; 3,6·10⁻⁴⁷ N ; 2,3·10³⁹
})();

/* ---------- l'hydrogène ---------- */
export const enDe = (n) => -13.6 / (n * n);
const r2 = (x) => Math.round(x * 100) / 100;
/** les niveaux tels que la leçon les écrit : −13,6 ; −3,40 ; −1,51 ; −0,85 ; −0,54 ; −0,38 */
export const NIV = [1, 2, 3, 4, 5, 6].map((n) => ({ n, E: r2(enDe(n)), t: `${fr(enDe(n), n === 1 ? 1 : 2)} eV` }));
export const niv = (n) => NIV[n - 1].E;
export const ecart = (m, n) => r2(niv(m) - niv(n));
/** les quatre raies visibles : descentes vers n = 2 */
export const RAIES = [3, 4, 5, 6].map((m) => ({ m, lam: lamDe(enDe(m) - enDe(2)) }));

export const D32 = { dE: ecart(3, 2), somme: r2(-niv(3) - niv(2)) };                 // 1,89 ; 4,91
D32.lam = lamDe(D32.dE);                                                            // 657 nm
D32.J = D32.dE * EV;                                                                // 3,03·10⁻¹⁹ J
export const D42 = { dE: ecart(4, 2) };                                             // 2,55
export const MONTEE = { ph: [5.0, 10.2, 11.0] };
MONTEE.at = MONTEE.ph.map((x) => r2(niv(1) + x));                                   // −8,6 ; −3,4 ; −2,6

/* ---------- les sujets ---------- */
export const P15 = { lam: 530e-9 };
P15.E = (H * C) / P15.lam;                                                          // 3,75·10⁻¹⁹ J

export const S13 = (() => {
  const E = [-13.6, -3.39, -1.51, -0.85, -0.54, -0.37, -0.28];
  const o = { niv: E.map((x, i) => ({ n: i + 1, E: x, t: `${fr(x, i ? 2 : 1)} eV` })), ph: [1.51, 12.09], lam: 489e-9, bareme: [1, 0.5, 0.75] };
  o.at = o.ph.map((x) => r2(E[0] + x));                                             // −12,09 ; −1,51
  o.d21 = r2(E[1] - E[0]); o.l21 = lamDe(o.d21);                                    // 10,21 eV ; 122 nm
  o.l136 = lamDe(13.6); o.lsom = lamDe(13.6 + 3.39); o.l339 = lamDe(3.39);          // 91 ; 73 ; 366 nm
  o.dE = eDe(o.lam); o.J = (H * C) / o.lam;                                         // 2,54 eV ; 4,07·10⁻¹⁹ J
  o.d42 = r2(E[3] - E[1]); o.d32 = r2(E[2] - E[1]); o.d41 = r2(E[3] - E[0]);        // 2,54 ; 1,88 ; 12,75
  return o;
})();

export const S17 = (() => {
  const E = [18.37, 18.7, 19.45, 20.29, 20.66], ev = 1.6022e-19, lam = 633e-9;
  return { niv: E.map((x) => ({ E: x, t: `${fr(x, 2)} eV` })), ev, lam, J: (H * C) / lam, dE: eDe(lam, ev), ecart: r2(20.66 - 18.7), voisin: r2(20.29 - 18.37), bareme: [0.5, 0.5] };
})();                                                                               // 3,14·10⁻¹⁹ J ; 1,96 eV ; 1,96 ; 1,92

/* ---------- la bande : ce que montre l'écran, du violet au rouge ---------- */
export const BANDE = { bas: 400e-9, haut: 800e-9, sodium: 589e-9 };

/**
 * Une bande vue de face. Plein : de la lumière ; vide : pas de lumière (cela se lit en clair comme en sombre). Aucune couleur peinte.
 * genre : "vide" | "plein" | "raies" (traits pleins dans une bande vide) | "noires" (traits vides dans une bande pleine).
 */
export function bande(ctx, O, parent, { x0, x1, y, h, lams = RAIES.map((r) => r.lam), bouts = true }) {
  const { E, clamp } = ctx, g = E("g", {}, parent);
  const X = (l) => x0 + ((x1 - x0) * (l - BANDE.bas)) / (BANDE.haut - BANDE.bas);
  const plein = E("rect", { x: x0, y, width: x1 - x0, height: h, class: "s-ink", opacity: 0 }, g);
  const traits = lams.map((l) => E("rect", { x: (X(l) - 4).toFixed(1), y, width: 8, height: h, class: "s-ink", opacity: 0 }, g));
  E("rect", { x: x0, y, width: x1 - x0, height: h, class: "k-ink nofill", "stroke-width": 2.5 }, g);
  const q = O.lab(g, (x0 + x1) / 2, y + h / 2 + 11, "?", "nw-g s-ink", "middle");
  if (bouts) { O.lab(g, x0 - 14, y + h / 2 + 10, "violet", "nw-s s-ink", "end"); O.lab(g, x1 + 14, y + h / 2 + 10, "rouge", "nw-s s-ink", "start"); }
  return {
    g, X, y, h,
    /** k : 0 → 1, le contenu apparaît ; parRaie : k compte les raies une à une ; acc : la raie à l'accent (−1 : aucune) */
    set(genre, k, { parRaie = false, acc = -1, quest = true } = {}) {
      const o = clamp(k, 0, 1);
      plein.setAttribute("opacity", genre === "plein" ? 0.5 * o : genre === "noires" ? 0.5 * o : 0);
      traits.forEach((t, i) => {
        const oi = parRaie ? clamp(k - i, 0, 1) : o;
        t.setAttribute("class", genre === "noires" ? "s-bg" : i === acc ? "s-a" : "s-ink");
        t.setAttribute("opacity", genre === "raies" || genre === "noires" ? oi : 0);
      });
      q.style.opacity = quest ? 1 - o : 0;
    },
  };
}
