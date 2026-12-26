/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les lois de Newton » (V3) : les données sourcées et les calculs.
 * Plan : docs/refonte/specs/lois-de-newton.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de
 * la leçon, ou valeur CALCULÉE). Les scènes, le script et les gabarits d'exercices importent d'ici.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas afficher comme un fait.
 *
 *  1. [V] Sujet 2024 R (RS 28F), Exercice 5, partie 1 : g = 10 m.s⁻², α = 20°, m = 100 g ; figure 2 : v(t), droite de
 *     (0 ; 0,10 m.s⁻¹) à pente mesurée 0,639 m.s⁻², V_B ≈ 0,8 m.s⁻¹ et t_AB = 1,1 s (docs/sujets/_incoming/pc-spc-2024-r.md,
 *     l. 630-762). Le point lu (0,5 s ; 0,42 m.s⁻¹) tombe entre deux traits : à relire sur le scan (plan §9.3 point 12).
 *  2. [V] Sujet 2022 R (RS 28F), Exercice 4, partie 1 : g = 10 m.s⁻², α = 17,5°, OA = 4 m, m = 2 kg, f = 2 N ; figure 2 :
 *     x en fonction de t², droite de l'origine au coin (4 s² ; 4 m) (docs/sujets/_incoming/pc-spc-2022-r.md, l. 558-668).
 *  3. Choix d'auteur : la table à coussin d'air (τ = 60 ms, v₀ = 0,50 m·s⁻¹, a = 1,5 et 0,80 m·s⁻²), le banc
 *     (F = 0,60 N, m = 0,50 kg), le virage (R = 25 m, v = 20 m·s⁻¹ ; rayon sans source, plan §9.3 point 10), la caisse
 *     (m = 2,0 kg, F = 8,0 N, f = 3,0 N), le plan (α = 30°, m = 0,50 kg, f = 1,0 N), 24 m, la droite x = f(t²).
 *  4. [S] Galilée (une bille, deux plans) et Newton (le cheval, la loi III) : voir le plan §9.2 ; seul le fait est affiché.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

export const G = 10;                                   // m·s⁻²
const rad = (d) => (d * Math.PI) / 180;
export const sinD = (d) => Math.sin(rad(d));
export const cosD = (d) => Math.cos(rad(d));

/* ---------- la table à coussin d'air (jeu `table`) ---------- */
export const TAU = 0.060;                              // s
export const V0 = 0.50;                                // m·s⁻¹
export const A_COTE = 1.5;                             // m·s⁻² (force dans le sens du mouvement, ou de côté)
export const A_FREIN = 0.80;                           // m·s⁻² (force opposée)
export const N_TABLE = 9;                              // points marqués après le lâcher (M₁ à M₉)
export const ECHELLE_V = 0.1;                          // m·s⁻¹ par centimètre de la table
export const ECHELLE_A = 0.5;                          // m·s⁻² par centimètre de la table
export const T_FORCE_POUSSE = 2;                       // la force agit à partir de M₂ (en τ)

/** le mouvement du palet : x(t) = v0·t + ½·a·max(0, t − ts)², coordonnées en m */
export function palet({ v0x = 0, v0y = 0, ax = 0, ay = 0, ts = 0 } = {}) {
  const u = (t) => Math.max(0, t - ts);
  return {
    pos: (t) => [v0x * t + 0.5 * ax * u(t) ** 2, v0y * t + 0.5 * ay * u(t) ** 2],
    vit: (t) => [v0x + ax * u(t), v0y + ay * u(t)],
  };
}
/** le point Mᵢ, en cm */
export const Mcm = (m, i) => m.pos(i * TAU).map((x) => x * 100);
/** la vitesse en Mᵢ par la différence centrée, en m·s⁻¹ : (Mᵢ₊₁ − Mᵢ₋₁)/2τ */
export const vCentree = (m, i) => { const a = m.pos((i - 1) * TAU), b = m.pos((i + 1) * TAU); return [(b[0] - a[0]) / (2 * TAU), (b[1] - a[1]) / (2 * TAU)]; };
/** l'écart MᵢMᵢ₊₁ en cm (selon x seulement ; les mouvements rectilignes) */
export const ecartCm = (m, i) => 100 * (m.pos((i + 1) * TAU)[0] - m.pos(i * TAU)[0]);

export const M_GLISSE = palet({ v0x: V0 });                                             // sans force
export const M_POUSSE = palet({ v0x: V0, ax: A_COTE, ts: T_FORCE_POUSSE * TAU });       // dès M₂
export const M_COTE = palet({ v0x: V0, ay: A_COTE });                                   // force de côté dès M₀
export const M_FREIN = palet({ v0x: V0, ax: -A_FREIN });                                // force opposée dès M₀
export const N_FREIN = 10;                                                              // intervalles montrés (arrêt à 10,4 τ)

export const ECART_0 = ecartCm(M_GLISSE, 0);                                            // 3,0 cm
export const M3M5 = 100 * (M_GLISSE.pos(5 * TAU)[0] - M_GLISSE.pos(3 * TAU)[0]);        // 6,0 cm
export const V4 = vCentree(M_GLISSE, 4)[0];                                             // 0,50 m·s⁻¹
export const V4_FAUX_TAU = (M3M5 / 100) / TAU;                                          // 1,0 : Δt = τ au lieu de 2τ
export const V4_FAUX_CM = M3M5 / (2 * TAU);                                             // 50 : cm non convertis
export const INC_POUSSE = A_COTE * TAU * TAU * 100;                                     // 0,54 cm
export const DEC_FREIN = A_FREIN * TAU * TAU * 100;                                     // 0,29 cm (0,288)
export const DV = A_COTE * 2 * TAU;                                                     // 0,18 m·s⁻¹ = ‖Δv⃗‖
export const A_LUE = DV / (2 * TAU);                                                    // 1,5 m·s⁻²
export const A_FAUX_DV = DV;                                                            // 0,18 : Δv pris pour a
export const A_FAUX_TAU = DV / TAU;                                                     // 3,0 : Δt = τ
export const T_ARRET_FREIN = V0 / A_FREIN;                                              // 0,625 s
// x(t) = −0,40·t² + 0,50·t pour le palet freiné (accel)
export const X_COEF = -A_FREIN / 2;                                                     // −0,40
export const AX_FREIN = -A_FREIN;                                                       // −0,80

/* ---------- le virage (jeu `piste`) ---------- */
export const R_VIRAGE = 25;                                                             // m
export const V_VIRAGE = 20;                                                             // m·s⁻¹
export const V_VIRAGE_2 = 10;                                                           // m·s⁻¹ (an-calc)
export const aN = (v, R = R_VIRAGE) => (v * v) / R;
export const AN_20 = aN(V_VIRAGE);                                                      // 16
export const AN_10 = aN(V_VIRAGE_2);                                                    // 4,0
export const AN_FAUX_V = AN_20 * (V_VIRAGE_2 / V_VIRAGE);                               // 8,0 : proportionnel à v
export const AT_FREIN = -4.0;                                                           // m·s⁻² (nature)
export const NORME_A = Math.hypot(AT_FREIN, AN_20);                                     // 16,5
export const A_SCAL_V = AT_FREIN * V_VIRAGE;                                            // −80 m²·s⁻³
export const ANGLE_ENTREE = 10, ANGLE_SORTIE = 18;                                      // inclinaisons de la piste (degrés)
/** la piste dessinée : une droite de L1 m, un arc de rayon R tournant de 28°, une droite de L2 m */
export const PISTE = { L1: 30, L2: 20, arc: R_VIRAGE * ((ANGLE_ENTREE + ANGLE_SORTIE) * Math.PI) / 180 };
export const S_AVANT_ARC = PISTE.L1 - 4;                                                // la moto avant l'arc (m)
export const S_MILIEU_ARC = PISTE.L1 + PISTE.arc / 2;                                   // la moto au milieu de l'arc (m)

/* ---------- le banc (jeux `banc`) ---------- */
export const F_BANC = 0.60, M_BANC = 0.50;
export const A_BANC = F_BANC / M_BANC;                                                  // 1,2
export const A_BANC_2M = F_BANC / (2 * M_BANC);                                         // 0,60
export const F_CURSEUR = [0.30, 0.60, 0.90, 1.2];
export const M_CURSEUR = [0.25, 0.50, 1.0];
export const T_BANC = 2.0;                                                              // s, durée tracée
export const V_BANC = (a) => a * T_BANC;

/* ---------- le plan horizontal (étapes horizontal, coupe-pari) ---------- */
export const CAISSE = { m: 2.0, F: 8.0, f: 3.0 };
export const A_CAISSE = (CAISSE.F - CAISSE.f) / CAISSE.m;                               // 2,5
export const A_CAISSE_FAUX_SOMME = (CAISSE.F + CAISSE.f) / CAISSE.m;                    // 5,5
export const A_CAISSE_FAUX_G = (CAISSE.F - CAISSE.f) / (CAISSE.m * G);                  // 0,25
export const RN_CAISSE = CAISSE.m * G;                                                  // 20 N
export const COUPE = { v0: 3.0, tau: 0.20, a: -CAISSE.f / CAISSE.m };                   // a = −1,5
export const T_ARRET_COUPE = COUPE.v0 / Math.abs(COUPE.a);                              // 2,0 s
export const D_ARRET_COUPE = (COUPE.v0 ** 2) / (2 * Math.abs(COUPE.a));                 // 3,0 m
export const N_COUPE = Math.round(T_ARRET_COUPE / COUPE.tau);                           // 10 intervalles
export const xCoupe = (t) => COUPE.v0 * t + 0.5 * COUPE.a * t * t;                      // m, de la coupure à l'arrêt

/* ---------- le plan incliné de la leçon ---------- */
export const PLAN = { al: 30, m: 0.50, f: 1.0 };
export const PX_PLAN = PLAN.m * G * sinD(PLAN.al);                                      // 2,5 N
export const GSIN = G * sinD(PLAN.al);                                                  // 5,0
export const F_SUR_M = PLAN.f / PLAN.m;                                                 // 2,0
export const A_PLAN = GSIN - F_SUR_M;                                                   // 3,0
export const RN_PLAN = PLAN.m * G * cosD(PLAN.al);                                      // 4,33
export const R_PLAN = Math.hypot(RN_PLAN, PLAN.f);                                      // 4,44
export const R_FAUX_SOMME = RN_PLAN + PLAN.f;                                           // 5,33
export const MG_PLAN = PLAN.m * G;                                                      // 5,0
export const X_COEF_PLAN = A_PLAN / 2;                                                  // 1,5 (x = 1,5·t²)
export const D_HORAIRE = 24;                                                            // m
export const T_HORAIRE = Math.sqrt((2 * D_HORAIRE) / A_PLAN);                           // 4,0 s
export const V_HORAIRE = A_PLAN * T_HORAIRE;                                            // 12 m·s⁻¹ (D_HORAIRE = 24 m ; le plan d'origine disait 13,5 m)
export const T_FAUX_T2 = T_HORAIRE ** 2;                                                // 16 : t² pris pour t
export const T_FAUX_DEMI = Math.sqrt(D_HORAIRE / A_PLAN);                               // 2,83 : x = a·t²
export const T_FAUX_DA = D_HORAIRE / A_PLAN;                                            // 8,0 : t = d/a (contrôle B3 : pas 3,0)
// x = f(t²) : une droite de (0 ; 0) à (4,0 s² ; 2,0 m)
export const XT2 = { t2: 4.0, x: 2.0 };
export const XT2_PENTE = XT2.x / XT2.t2;                                                // 0,50
export const XT2_A = 2 * XT2_PENTE;                                                     // 1,0
export const XT2_FAUX = XT2_PENTE / 2;                                                  // 0,25

/* ---------- le sujet 2024 R (exemple commenté) ---------- */
export const S24 = (() => {
  const al = 20, m = 0.100, v0 = 0.10, vLu = 0.42, tLu = 0.5, tAB = 1.1;
  const a = (vLu - v0) / tLu;
  return {
    al, m, v0, vLu, tLu, tAB, a, gsin: G * sinD(al),
    f: m * (G * sinD(al) - a), vB: v0 + a * tAB,
    // lectures de la plage acceptée (0,40 à 0,45 m·s⁻¹ à 0,5 s) : a de 0,60 à 0,70
    vLuMin: 0.40, vLuMax: 0.45, aMin: (0.40 - v0) / tLu, aMax: (0.45 - v0) / tLu,
    fauxV: vLu / tLu, fauxDv: vLu - v0,
    bareme: [0.5, 0.5, 0.5, 0.75],
  };
})();

/* ---------- le sujet 2022 R (exemple que l'élève complète) ---------- */
export const S22 = (() => {
  const al = 17.5, m = 2, f = 2, OA = 4, pente = 4 / 4;
  const a1 = 2 * pente, gsin = G * sinD(al);
  const F = m * (a1 + gsin) + f, tA = Math.sqrt((2 * OA) / a1), VA = a1 * tA;
  const a2 = -(f / m + gsin), tB = VA / Math.abs(a2), AB = 0.5 * VA * tB, ABsans = (VA * VA) / (2 * Math.abs(a2));
  return {
    al, m, f, OA, pente, a1, gsin, F, tA, VA, a2, tB, AB, ABsans,
    fauxPente: pente, fauxDemi: pente / 2, fauxA2: -gsin, bareme: [0.5, 0.5, 0.5, 0.5, 0.5, 0.75],
  };
})();

/* ---------- le sujet 2011 N, Mécanique, 2-2 (réponse écrite) : m, L et v_C imprimées, v_B trouvée en 1-3 (√(2·g·sin 14°·82,7) = 20,0) ---------- */
export const S11 = (() => { const m = 65, L = 100, vB = 20, vC = 12; return { m, L, vB, vC, f: (m * (vB * vB - vC * vC)) / (2 * L) }; })();   // 83,2 N

/* ---------- le prérequis et les copies du bilan ---------- */
export const SAV = { a: 2, b: 3 };                                                      // x = 2t² + 3t
export const COPIE_Q2 = { pente: 0.80, a: 1.6, fauxA: 0.40 };
export const COPIE_Q4 = { a: 2.0, t: 3.0, x: 0.5 * 2.0 * 9.0, fauxX: 2.0 * 9.0, fauxAt: 2.0 * 3.0 };
export const COPIE_Q3 = { m: 0.50, al: 30 };

/** le texte d'une lecture : « 3,0 cm », « 0,50 m·s⁻¹ »… (une seule écriture, partout) */
export const U = { v: "m·s^{−1}", a: "m·s^{−2}", F: "N" };

/* ---------- le bus (jeu `plan`, variante wagon) : dessin seulement, aucune valeur n'est écrite à l'écran ---------- */
export const BUS = { v0: 6, a: 3, T: 1.6, k: 40, lon: 380, bille0: 150 };               // m·s⁻¹, m·s⁻², s, px par m, px
/** déplacement du bus depuis le sol, en m, à l'instant t (le bus freine) */
export const busX = (t) => BUS.v0 * t - 0.5 * BUS.a * t * t;
/** déplacement de la bille depuis le sol, en m (aucune force horizontale : vitesse constante) */
export const billeX = (t) => BUS.v0 * t;

/** outils de scène : titre + étiquettes (même modèle que les autres leçons) */
export function outilsNewton(ctx) {
  const O = outilsScene(ctx);
  const { fx } = O;
  const { E } = ctx;
  /** le U+20D7 (flèche combinante) manque à beaucoup de polices : on le dessine, une petite flèche au-dessus de la lettre */
  function fleches(t) {
    const fs = t.__fs || 26;
    for (const sp of Array.from(t.querySelectorAll ? t.querySelectorAll("tspan") : [])) {
      const txt = sp.textContent || "";
      if (!txt.includes("\u20d7")) continue;
      sp.textContent = txt.replace(/\u20d7/g, "");
      const suiv = sp.nextSibling;
      const dyS = Number(sp.getAttribute("dy") || 0);
      const mono = txt.replace(/\u20d7/g, "").length;
      const ar = E("tspan", { text: "→", dx: (-0.56 * fs * (mono ? 1 : 0)).toFixed(1), dy: (-0.62 * fs).toFixed(1), "font-size": (0.62 * fs).toFixed(1), "font-style": "normal" });
      t.insertBefore(ar, suiv);
      if (suiv) { const d = Number(suiv.getAttribute("dy") || 0); suiv.setAttribute("dy", (d + 0.62 * fs).toFixed(1)); }
      void dyS;
    }
  }
  function setFx(t, str) { O.setFx(t, str); fleches(t); }
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    const TC = { "nw-t": 30, "nw-s": 28, "nw-l": 29, "nw-g": 32 };
    t.__fs = String(cls).split(/\s+/).map((c) => TC[c]).find(Boolean) || fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 48, t || "", "nw-t s-ink", "middle", 26);
    const S = lab(g, x, 82, s || "", "nw-s s-c", "middle", 22);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre, setFx };
}
