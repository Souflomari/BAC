/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La cinétique chimique » (V3) : les données sourcées et les calculs.
 * Plan : docs/refonte/specs/cinetique.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, ou valeur
 * CALCULÉE à partir d'elle). Les scènes, le script et les gabarits d'exercices importent d'ici.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas afficher comme un fait.
 *
 *  1. [V] Sujet 2024 N (NS 28F), Exercice 1, Partie 1 (vitamine C) : V = 200 mL, t₁ = 60 h, figure 1
 *     re-mesurée : palier 0,50 mmol, t_{1/2} ≈ 24 h, tangente (T) en (0 ; 0,26 mmol) et (60 h ; 0,41 mmol).
 *     docs/sujets/pc/suivi-temporel-vitesse.md (vérifié en deux passes).
 *  2. [V] Sujet 2021 N (NS 28F), Exercice I, Partie 1 : n₀(HO⁻) = 10⁻³ mol, V₀ = 100 mL, σ = 0,25 − 160 x
 *     (S.m⁻¹, x en mol). Même fichier (vérifié).
 *  3. [V] Sujet 2010 N, exercice de chimie, première partie : V = 2·10⁻⁴ m³, C_B = 10 mol.m⁻³, n_E = n_B,
 *     G = −0,72 x + 2,5·10⁻³ (S). docs/sujets/pc/transformations-lentes-rapides.md (vérifié). Le sujet
 *     n'imprime pas « totale » : la leçon le donne comme donnée ajoutée.
 *  4. [V] Harcourt et Esson, 1867 : l'horloge à eau oxygénée, iodure, acide, empois (OCR, à relire au scan).
 *  5. Choix d'auteur : le mélange de la leçon (V = 200 mL, n₀(H₂O₂) = 2,0 mmol limitant, n₀(I⁻) = 40 mmol en
 *     excès, 20 °C), la courbe x(t) = x_max (1 − e^(−t/τ)) avec τ = 10 min (MODÈLE, jamais une mesure), τ' = τ/3
 *     à 40 °C (non sourcé : seul le sens est un fait), une goutte de thiosulfate = 0,13 x_max, thiosulfate à
 *     5,0 × 10⁻³ mol·L⁻¹, prélèvement de 10,0 mL.
 *  6. Choix d'auteur, à vérifier : les nombres de chocs (30 et 3 à 20 °C, 31 et 12 à 40 °C) sont des nombres
 *     d'illustration, pas une mesure.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene, mulberry32 } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

/* ---------- le mélange de la leçon (modèle) ---------- */
export const V_ML = 200;                 // mL
export const V_L = V_ML / 1000;          // L
export const N_H2O2 = 2.0;               // mmol (limitant)
export const N_I = 40;                   // mmol (excès)
export const XMAX = N_H2O2;              // mmol
export const TAU = 10;                   // min
export const TAU_CHAUD = TAU / 3;        // min (à 40 °C, choix du modèle)
export const T_FROID = 20;               // °C, la température du mélange de la leçon
export const T_CHAUD = 40;               // °C, la température « plus chaud »
export const T_PROMENADE = 20;           // min : l'instant à dépasser avec le curseur de `ralentit`
export const T_FIN = 40;                 // min, la fenêtre de la figure
export const X_AXE = 3.0;                // mmol, le haut de l'axe

export const xt = (t, tau = TAU, xm = XMAX) => xm * (1 - Math.exp(-t / tau));
export const dxt = (t, tau = TAU, xm = XMAX) => (xm / tau) * Math.exp(-t / tau);
export const nH = (t) => N_H2O2 - xt(t);
export const nI = (t) => N_I - 2 * xt(t);
export const T_DEMI = TAU * Math.LN2;                 // 6,93 min
export const T_DEMI_CHAUD = TAU_CHAUD * Math.LN2;     // 2,31 min
export const T_MOITIE_AXE = -TAU * Math.log(1 - 0.5 * X_AXE / XMAX); // x = 1,5 mmol : 13,9 min
export const T_MOITIE_FENETRE = T_FIN / 2;            // 20 min
export const T_TRIPLE = 3 * T_DEMI;                   // 20,8 min
export const X_DEMI = XMAX / 2;
export const NI_DEMI = N_I - 2 * X_DEMI;              // 38 mmol
export const NI_FIN = N_I - 2 * XMAX;                 // 36 mmol
export const NI_FAUX_ZERO = N_I / 2;                  // 20 mmol (n₀/2)
export const NI_FAUX_COEF = N_I - X_DEMI;             // 39 mmol (coefficient oublié)
export const NI_ZERO_A = N_I / 2;                     // I⁻ ne s'annulerait qu'à x = 20 mmol

/** la tangente à t0 : pente (mmol/min) et ordonnée à l'origine (mmol) */
export const tang = (t0, tau = TAU, xm = XMAX) => { const m = dxt(t0, tau, xm); return { m, b: xt(t0, tau, xm) - m * t0 }; };
export const T1 = 10;                                   // min, l'instant de tangente-t1
export const TG0 = tang(0);                             // pente 0,200
export const TG1 = tang(T1);                            // pente 0,0736 ; ordonnée 0,528
export const T_TG1_PALIER = (XMAX - TG1.b) / TG1.m;     // 20 min : où la tangente en 10 min rejoint x_max
export const V0 = TG0.m / V_L;                          // 1,00 mmol·L⁻¹·min⁻¹
export const V1 = TG1.m / V_L;                          // 0,368
export const V1_SANS_V = TG1.m;                         // 7,4 × 10⁻²
export const V1_CORDE = xt(T1) / T1 / V_L;              // 0,632
export const RAPPORT_V = V0 / V1;                       // 2,72
export const T_Q2 = 20;                                 // min, `q2`
export const Q2 = (() => { const m = dxt(T_Q2); return { pente: m, v: m / V_L, sansV: m }; })();

/* ---------- l'horloge (Harcourt et Esson), même modèle ---------- */
export const DX_GOUTTE = 0.13 * XMAX;                   // 0,26 mmol : une goutte détruit toujours la même quantité de diiode
export const bleu = (k, n0 = XMAX, tau = TAU) => { const u = 1 - (k * DX_GOUTTE) / n0; return u > 0 ? -tau * Math.log(u) : null; };
export const BLEUS = (() => { const L = []; for (let k = 1; bleu(k) != null; k++) L.push(bleu(k)); return L; })();
export const N_BLEUS = BLEUS.length;                    // 7
export const INTERV = BLEUS.map((t, i) => t - (i ? BLEUS[i - 1] : 0));
export const INTERV_MAX = Math.max(...INTERV);

/* ---------- les quatre béchers (premier bleu) ---------- */
export const BECHERS = {
  A: { T: T_FROID, c: 1, i: 1, n0: N_H2O2, tau: TAU },
  B: { T: T_FROID, c: 2, i: 1, n0: 2 * N_H2O2, tau: TAU },
  C: { T: T_CHAUD, c: 2, i: 1, n0: 2 * N_H2O2, tau: TAU_CHAUD },
  D: { T: T_FROID, c: 1, i: 2, n0: N_H2O2, tau: TAU / 2 },
};
export const dureeBleu = (b) => bleu(1, b.n0, b.tau) * 60;   // s
export const DUREE = Object.fromEntries(Object.entries(BECHERS).map(([k, b]) => [k, dureeBleu(b)]));

/* ---------- le suivi : prélèvement, trempe, dosage ---------- */
export const T_PRELEV = 4;                               // min
export const V_PRELEV = 10.0;                            // mL
export const C_THIO = 5.0e-3;                            // mol·L⁻¹
export const X4 = xt(T_PRELEV);                          // 0,659 mmol
export const VE_BRUT = (2 * (X4 * 1e-3 * V_PRELEV / V_ML)) / C_THIO * 1e3;   // mL
export const VE_DOS = Number(VE_BRUT.toFixed(1));        // 13,2 mL, comme la burette se lit
export const N_I2_PREL = (C_THIO * VE_DOS * 1e-3) / 2;   // 3,30 × 10⁻⁵ mol
export const FACTEUR_PREL = V_ML / V_PRELEV;             // 20 : le prélèvement est le vingtième du mélange
export const X4_MOL = N_I2_PREL * FACTEUR_PREL;          // 6,6 × 10⁻⁴ mol
export const X4_MMOL = X4_MOL * 1e3;                     // 0,66 mmol (le point mesuré)
export const N_I2_FAUX_1 = C_THIO * VE_DOS * 1e-3;       // 6,6 × 10⁻⁵ (½ oublié)
export const N_I2_FAUX_2 = 2 * C_THIO * VE_DOS * 1e-3;   // 1,3 × 10⁻⁴ (½ inversé)
export const PROL_PENTE = X4_MMOL / T_PRELEV;            // mmol/min : le prolongement des deux premiers points
export const prol = (t) => PROL_PENTE * t;
export const POINTS = [6, 8, 10, 14, 20, 30, 40].map((t) => [t, xt(t)]);   // les points du reveal de `points`
export const T_PARI = 8;
export const PROL_8 = prol(T_PARI);                      // 1,32 mmol
export const X_8 = xt(T_PARI);                           // 1,10 mmol
export const T_SORTIE = X_AXE / PROL_PENTE;              // 18,2 min : le prolongement sort du cadre

/* ---------- les chocs (nombres d'illustration) ---------- */
export const CHOCS = { froid: { T: T_FROID, chocs: 30, eff: 3 }, chaud: { T: T_CHAUD, chocs: 31, eff: 12 } };
export const N_TICS = 10;
export const N_PAIRES = 17;                              // paires de voisins dans une loupe de 4 × 3 entités
function repartir(total, n, max, rng, ordre) {
  const a = Array(n).fill(0);
  for (let i = 0; i < total; i++) { let j; do { j = Math.floor(rng() * n); } while (a[j] >= max); a[j]++; }
  return a;
}
export function tics(cle, graine) {
  const { chocs, eff } = CHOCS[cle], rng = mulberry32(graine ?? (cle === "froid" ? 11 : 23));
  const c = repartir(chocs, N_TICS, 6, rng);
  const e = Array(N_TICS).fill(0);
  for (let k = 0; k < eff; k++) { let j, g = 0; do { j = Math.floor(rng() * N_TICS); g++; } while (e[j] >= c[j] && g < 500); e[j]++; }
  const paires = c.map((n) => { const L = [...Array(N_PAIRES).keys()]; for (let i = L.length - 1; i > 0; i--) { const r = Math.floor(rng() * (i + 1)); [L[i], L[r]] = [L[r], L[i]]; } return L.slice(0, n); });
  return { c, e, paires };
}
// le cumul à 40 °C reste, à chaque tic, supérieur ou égal à celui à 20 °C (chocs et chocs efficaces)
export const TICS = (() => {
  const froid = tics("froid");
  for (let g = 23; g < 5000; g++) {
    const chaud = tics("chaud", g);
    let ok = true, cf = 0, ef = 0, cc = 0, ec = 0;
    for (let i = 0; i < N_TICS && ok; i++) { cf += froid.c[i]; ef += froid.e[i]; cc += chaud.c[i]; ec += chaud.e[i]; ok = cc >= cf && ec >= ef; }
    if (ok) return { froid, chaud };
  }
  return { froid, chaud: tics("chaud") };
})();
export const cumul = (cle, k) => { const t = TICS[cle]; let c = 0, e = 0; for (let i = 0; i < Math.min(N_TICS, Math.floor(k)); i++) { c += t.c[i]; e += t.e[i]; } return { c, e }; };

/* ---------- les sujets ---------- */
// 2010 N : saponification suivie par conductance
export const S10 = (() => {
  const a = -0.72, b = 2.5e-3, CB = 10, V = 2e-4;
  const nB = CB * V, xf = nB;
  const G0 = b * 1e3, Gf = (b + a * xf) * 1e3, Gdemi = (b + a * xf / 2) * 1e3;   // mS
  return { a, b, CB, V, nB, xf, G0, Gf, Gdemi, faux0: G0 / 2, bareme: [0.75, 1, 1, 0.5, 1] };
})();
// 2021 N : saponification suivie par conductivité
export const S21 = (() => {
  const n0 = 1e-3, V0 = 100, s0 = 0.25, k = 160;
  const xf = n0, sf = s0 - k * xf, sdemi = s0 - k * xf / 2;
  return { n0, V0, s0, k, xf, sf, sdemi, faux0: s0 / 2, fauxVar: k * xf / 2, fauxConc: n0 / (V0 * 1e-3), fauxIons: 2 * n0, bareme: [0.75, 0.25, 0.5, 0.5] };
})();
// 2024 N : dégradation de la vitamine C
export const S24 = (() => {
  const xf = 0.50, tdemi = 24, V = 200, t1 = 60, tau = tdemi / Math.LN2, cadre = 240, carre = 4;
  const p0 = 0.26, p1 = 0.41;                                      // les deux points lus de (T)
  const pente = (p1 - p0) / t1, v = pente / (V / 1000);
  const x = (t) => xf * (1 - Math.exp(-t / tau)), tgv = (xf / tau) * Math.exp(-t1 / tau);
  return { xf, tdemi, V, t1, tau, cadre, carre, p0, p1, pente, v, sansV: pente, fauxXt: p1 / t1 / (V / 1000), x, tgPente: tgv, tgB: x(t1) - tgv * t1, fauxCarreau: tdemi / carre, fauxFenetre: cadre / 2, bareme: [0.75, 0.5, 1] };
})();

/* ---------- le tableau d'avancement du mélange ---------- */
export const TAB = { n0H: N_H2O2, n0I: N_I, finH: 0, finI: NI_FIN, xmax: XMAX };

/** la demi-équation de H₂O₂ : les éléments et les charges de chaque côté (H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 4H₂O) */
export const DEMI_H2O2 = (() => {
  const O = 2 + 2 * 1, H = 2 + 2 * 3, q = 0 + 2 * 1 - 2;   // à gauche : H₂O₂, 2 H₃O⁺, 2 e⁻
  return { O, H, q, O2: 4 * 1, H2: 4 * 2, q2: 0 };          // à droite : 4 H₂O
})();

/** le fond de la figure x(t) du modèle, pour le gabarit 4 et 5 : une valeur d'un grand nombre de tirages. */
export const arrondi = (x, d = 2) => Number(x.toFixed(d));

/* ---------- les outils de scène de la leçon ---------- */
export function outilsCin(ctx) {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    t.__fs = fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 48, t || "", "ci-t s-ink", "middle", 26);
    const S = lab(g, x, 82, s || "", "ci-s s-c", "middle", 22);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}
