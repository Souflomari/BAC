/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le circuit RLC série : oscillations libres » : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, ou
 * valeur CALCULÉE à partir d'elle). Les scènes, le script et les gabarits d'exercices importent d'ici.
 * Les outils de formatage et de scène sont repris tels quels de la leçon sur la décroissance
 * (`radioactivite-outils.js`), comme l'a fait la leçon sur le dipôle RL.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas montrer à un élève avant relecture (rien de tel ne s'affiche).
 *
 *  1. [V] Sujet 2023, session normale (NS 28F), Exercice 3, §2 « Circuit oscillant LC », questions 2-1 (0,25 pt),
 *     2-2-1 (0,5), 2-2-2 (0,75) ; bobine (b) du §1 : L = 1 H, résistance négligeable ; figure 4 : u_C(0) = +10 V,
 *     1 division = 5 V et 0,5 ms, T₀ = 4 divisions = 2,0 ms ; « on prend π² = 10 ».
 *     docs/sujets/pc/rlc-serie.md (statut vérifié, figure mesurée au pixel).
 *  2. [V] Sujet 2025, session normale (NS28F), Exercice 3, Partie 2, questions 2-2-1, 2-3, 2-4 (0,5 pt chacune) :
 *     U₀ = 10 V, C₀ = 1 µF (Partie 1), maximum en t_A au pointillé 7 V, 1 division = 7 × 10⁻⁵ s. Même fichier.
 *  3. [V] Cadres de référence 2025, chapitre « 3- Circuit RLC série » (capacités 1.3.3.1 à 1.3.3.14, mêmes
 *     identifiants en PC, SM et SVT) ; annexe des contenus (PC p. 21, SM p. 22).
 *  4. [S] Félix Savary, années 1820 : des aiguilles d'acier près d'un fil de décharge d'une bouteille de Leyde,
 *     retrouvées aimantées en sens opposés ; il en déduit que la décharge oscille. Princeton, Joseph Henry
 *     Project, page sur Savary (lu le 2026-12-03) ; Wikipédia, « LC circuit », History. Source primaire non
 *     lue : seule la décennie est affichée (« années 1820 »), aucune distance ni nombre d'inversions.
 *  5. Valeurs de la leçon : U₀ = 6,0 V, C = 10 µF, L = 0,10 H (T₀ = 2π ms, I_m = 60 mA, E_t = 180 µJ), puis
 *     r = 10 Ω et R = 10 Ω : choix d'auteur, pas des données.
 *  6. à vérifier (non affiché) : l'année de l'expérience de Savary et ses distances ; Feddersen ; le sens de la
 *     flèche u_C dans la figure 3 de 2023 et celui de u_G dans les figures 2018 et 2020 ; la masse commune et le
 *     signe de Y₂ à l'oscilloscope ; les sujets 2026 non transcrits.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

/* ---------- la leçon : U₀, C, L, T₀, I_m, E_t ---------- */
export const U0 = 6;                                  // V : la tension de charge
export const C_F = 10e-6;                             // F
export const L_H = 0.1;                               // H
export const R_BOB = 10;                              // Ω : la résistance r de la bobine (partie 5)
export const R_OHM = 10;                              // Ω : le conducteur ohmique
export const RT = R_OHM + R_BOB;                      // Ω : R + r, 20
export const SQ_LC = Math.sqrt(L_H * C_F);            // s : √(LC), 1,0 ms
export const W0 = 1 / SQ_LC;                          // rad/s : 2π/T₀
export const T0 = 2 * Math.PI * SQ_LC;                // s : la période propre, 6,28 ms
export const Z = Math.sqrt(L_H / C_F);                // Ω : √(L/C), 100
export const IM = U0 * C_F * W0;                      // A : (2π/T₀)·C·U₀ = 60 mA = U₀·√(C/L)
export const ET = 0.5 * C_F * U0 * U0;                // J : 180 µJ
export const XMAX = 14e-3;                            // s : l'axe des temps du couple (deux allers-retours)
export const F_PARI = 0.3;                            // `decharge-pari` : on trace jusqu'à 0,3·T₀
export const U_PARI = U0 * Math.cos(2 * Math.PI * F_PARI);   // −1,85 V

/* ---------- les lois : u_C(t) et i(t) = C·du_C/dt, pour R + r = Rt (0 : le cas idéal) ---------- */
export const loi = (Rt = 0, L = L_H, C = C_F, U = U0) => {
  const lam = Rt / (2 * L), w02 = 1 / (L * C), disc = w02 - lam * lam;
  if (disc > 1e-6 * w02) {
    const om = Math.sqrt(disc);
    return { lam, om, kind: Rt > 0 ? "pseudo" : "libre", u: (t) => U * Math.exp(-lam * t) * (Math.cos(om * t) + (lam / om) * Math.sin(om * t)), i: (t) => -C * U * (w02 / om) * Math.exp(-lam * t) * Math.sin(om * t) };
  }
  if (disc < -1e-6 * w02) {
    const s = Math.sqrt(-disc), s1 = -lam + s, s2 = -lam - s;
    return { lam, om: 0, kind: "aperio", u: (t) => (U * (s2 * Math.exp(s1 * t) - s1 * Math.exp(s2 * t))) / (s2 - s1), i: (t) => (C * U * s1 * s2 * (Math.exp(s1 * t) - Math.exp(s2 * t))) / (s2 - s1) };
  }
  return { lam, om: 0, kind: "critique", u: (t) => U * (1 + lam * t) * Math.exp(-lam * t), i: (t) => -C * U * lam * lam * t * Math.exp(-lam * t) };
};
export const uCt = (t, Rt = 0, L = L_H, C = C_F, U = U0) => loi(Rt, L, C, U).u(t);
export const iT = (t, Rt = 0, L = L_H, C = C_F, U = U0) => loi(Rt, L, C, U).i(t);
export const energie = (C, u) => 0.5 * C * u * u;
export const energieB = (L, i) => 0.5 * L * i * i;
export const eEt = (t, Rt = 0, L = L_H, C = C_F, U = U0) => energie(C, uCt(t, Rt, L, C, U));
export const eMt = (t, Rt = 0, L = L_H, C = C_F, U = U0) => energieB(L, iT(t, Rt, L, C, U));
export const eTt = (t, Rt = 0, L = L_H, C = C_F, U = U0) => eEt(t, Rt, L, C, U) + eMt(t, Rt, L, C, U);
export const periodePropre = (L = L_H, C = C_F) => 2 * Math.PI * Math.sqrt(L * C);
export const impedance = (L = L_H, C = C_F) => Math.sqrt(L / C);
/** la pseudo-période d'un amortissement faible (mesure de la figure, jamais une formule affichée) */
export const pseudoT = (Rt = RT, L = L_H, C = C_F) => (2 * Math.PI) / loi(Rt, L, C).om;

/* ---------- le garde-fou des régimes (curseurs) : R + r ∈ {0,1 Z ; 0,2 Z ; 4 Z ; 5 Z}, jamais entre les deux ---------- */
export const CRANS_L = [0.1, 0.2, 0.4];               // H
export const CRANS_C = [2.5e-6, 5e-6, 1e-5];          // F : Z ≥ 100 Ω, donc R = (R + r) − r ≥ 0
export const FACTEURS_Z = [0.1, 0.2, 4, 5];
export const cransRt = (L = L_H, C = C_F) => FACTEURS_Z.map((f) => f * impedance(L, C));
export const regime = (Rt, L = L_H, C = C_F) => (Rt <= 0 ? "libre" : Rt <= 0.2 * impedance(L, C) + 1e-9 ? "pseudo" : "aperio");
export const NOM_REGIME = { libre: "périodique", pseudo: "pseudo-périodique", aperio: "apériodique" };
export const I_CRAN_DEPART = 1;                       // le cran de départ du curseur R : R + r = 0,2 Z (20 Ω aux valeurs de la leçon)

/* ---------- les leurres de t0-calc : 2π√(L/C), et µF lu comme F ---------- */
export const T0_FAUX_LC = 2 * Math.PI * Math.sqrt(L_H / C_F);                    // 628 s
export const T0_FAUX_UNITE = 2 * Math.PI * Math.sqrt(L_H * (C_F * 1e6));        // 6,28 s : C = 10 lu comme 10 F

/* ---------- la pseudo-période calculée par le modèle et l’énergie dissipée entre 0 et T (pseudo-pari, joule-calc) ---------- */
export const T_PSEUDO = pseudoT(RT);                  // 6,31 ms
export const U_T = uCt(T_PSEUDO, RT);                 // 3,19 V : le maximum suivant de u_C
export const U_T_LU = Number(U_T.toFixed(1));         // 3,2 V : la lecture de la figure
export const E_T0 = energie(C_F, U0);                 // 180 µJ
export const E_TT = energie(C_F, U_T_LU);             // 51 µJ
export const E_DISS = energie(C_F, U0) - energie(C_F, U_T_LU);        // 1,3 × 10⁻⁴ J
export const E_DISS_FAUX_DU = energie(C_F, U0 - U_T_LU);              // ½·C·(ΔU)² : 3,9 × 10⁻⁵ J
export const E_DISS_FAUX_X2 = 2 * E_DISS;             // 2,6 × 10⁻⁴ J

/* ---------- l'entretien : G fournit u_G = k·i, avec k = R + r ---------- */
export const K_ENT = RT;                              // Ω

/* ---------- le bilan (copies fautives) ---------- */
export const Q2 = { Ua: 8, Ub: 5, C: 10e-6 };
Q2.faux = energie(Q2.C, Q2.Ua - Q2.Ub);               // 45 µJ : ½·C·(ΔU)²
Q2.juste = energie(Q2.C, Q2.Ua) - energie(Q2.C, Q2.Ub);   // 1,95 × 10⁻⁴ J

/* ---------- les sujets du bac, recopiés de docs/sujets/pc/rlc-serie.md ---------- */
// 2023 N, Ex. 3, §2 (source 1) : « on prend π² = 10 »
export const PI2_SUJET = 10;
export const S23 = { U0: 10, T0: 2e-3, L: 1, divV: 5, divT: 0.5e-3, nT: 4, tc: 1.8e-3, bareme: [0.25, 0.5, 0.75] };
S23.C = (S23.T0 * S23.T0) / (4 * PI2_SUJET * S23.L);                    // 1,0 × 10⁻⁷ F
S23.CFaux1 = ((2 * S23.divT) ** 2) / (4 * PI2_SUJET * S23.L);           // la demi-période lue pour T₀ (1,0 ms) : 2,5 × 10⁻⁸ F
S23.CFaux2 = (S23.divT ** 2) / (4 * PI2_SUJET * S23.L);                 // l'étalon lu pour T₀ (0,5 ms) : 6,3 × 10⁻⁹ F
S23.uc = S23.U0 * Math.cos((2 * Math.PI * S23.tc) / S23.T0);            // 8,09 V
S23.ucLu = Number(S23.uc.toFixed(1));                                   // 8,1 V : la lecture posée
S23.Et = energie(S23.C, S23.U0);                                        // 5,0 × 10⁻⁶ J
S23.Ee = energie(S23.C, S23.ucLu);                                      // 3,3 × 10⁻⁶ J
S23.Em = S23.Et - S23.Ee;                                               // 1,7 × 10⁻⁶ J
// 2025 N, Ex. 3, Partie 2 (source 2)
export const S25 = { U0: 10, uA: 7, C0: 1e-6, div: 7e-5, nT: 4, bareme: [0.5, 0.5, 0.5] };
/* PC 2012 R, Électricité, première partie, question 6 (0,75 pt) : données imprimées E et C ; E_T = ½·C·E² = 0,338 J */
export const S12 = { E: 12, C: 4.7e-3 };
S12.ET = 0.5 * S12.C * S12.E ** 2;
S25.T = S25.nT * S25.div;                             // 2,8 × 10⁻⁴ s
S25.TFaux1 = S25.div;                                 // 7,0 × 10⁻⁵ s : l'étalon
S25.TFaux2 = 2 * S25.div;                             // 1,4 × 10⁻⁴ s : la demi-pseudo-période
S25.Ej = energie(S25.C0, S25.U0) - energie(S25.C0, S25.uA);   // 2,55 × 10⁻⁵ J, affiché 2,6 × 10⁻⁵ J
S25.lam = -Math.log(S25.uA / S25.U0) / S25.T;         // s⁻¹ : l'amortissement qui fait passer 10 V à 7 V en T (la figure)

/** un nombre en écriture scientifique, arrondi comme un élève (2,55 → 2,6) */
export const sciR = (x, d = 1) => sciH(x * (1 + 1e-9), d);
/** idem, pour un texte de scène (l’exposant devient un tspan) */
export const sciRF = (x, d = 1) => sciF(x * (1 + 1e-9), d);

/* ---------- les nombres du texte, à la française ---------- */
export const mA = (i, d = 1) => `${fr(i * 1e3, d)} mA`;
export const ms = (t, d = 1) => `${fr(t * 1e3, d)} ms`;
export const volt = (u, d = 1) => `${fr(u, d)} V`;
export const muJ = (e, d = 0) => `${fr(e * 1e6, d)} µJ`;

/* ---------- les outils de scène : ceux de la leçon sur la décroissance, plus un texte à la taille voulue ---------- */
export function outilsRlc(ctx) {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    // au téléphone, les indices et exposants (0,7 × fs) partent de 9 px réels au lieu de 7 : fs monte d'un quart
    t.__fs = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches ? fs * 1.25 : fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 56, t || "", "rl-t s-ink", "middle", 26), S = lab(g, x, 90, s || "", "rl-s s-c", "middle", 22);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  const { E } = ctx;
  /** des axes : traits, graduations (22 unités), titres d'axe (26) ; xf, yf : le texte d'une graduation */
  function axes(g, X, Y, x0, x1, xs, y1, ys, xf, yf, xt, yt, xtx, y0 = 0) {
    g.textContent = "";
    E("line", { x1: X(x0), y1: Y(y0), x2: X(x1) + 14, y2: Y(y0), class: "k-dim", "stroke-width": 2 }, g);
    E("line", { x1: X(x0), y1: Y(y0), x2: X(x0), y2: Y(y1) - 14, class: "k-dim", "stroke-width": 2 }, g);
    for (let v = x0; v <= x1 + 1e-9; v += xs) {
      E("line", { x1: X(v), x2: X(v), y1: Y(y0), y2: Y(y0) + 7, class: "k-dim", "stroke-width": 2 }, g);
      lab(g, X(v), Y(y0) + 30, xf(v), "t-sous s-c", "middle", 22);
    }
    for (let v = y0 + ys; v <= y1 + 1e-9; v += ys) {
      E("line", { x1: X(x0) - 7, x2: X(x0), y1: Y(v), y2: Y(v), class: "k-dim", "stroke-width": 2 }, g);
      lab(g, X(x0) - 12, Y(v) + 7, yf(v), "t-sous s-c", "end", 22);
    }
    if (xt) lab(g, X(x1) + 14, Y(y0) + (xtx || 56), xt, "rl-l s-c", "end", 26);
    if (yt) lab(g, X(x0) + 14, Y(y1) - 22, yt, "rl-l s-c", "start", 26);
  }
  return { ...O, lab, titre, axes };
}
