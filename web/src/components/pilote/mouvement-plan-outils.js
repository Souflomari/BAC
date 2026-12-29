/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Mouvement plan : le projectile » : les données sourcées et les calculs.
 * Plan : docs/refonte/specs/mouvement-plan.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de
 * la leçon, ou valeur CALCULÉE). Les scènes, le script et les gabarits d'exercices importent d'ici.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Sujet 2019 N, Exercice IV, partie II : g = 10 m.s⁻², α = 18°, m = 190 kg ; x_G(t) = 19,02·t et
 *     y_G(t) = −5·t² + 6,18·t imprimées ; « saut réussi si CP ≥ 30 m » (docs/sujets/pc/chute-mouvements-plans.md,
 *     l. 297-319).
 *  2. [V] Sujet 2023 R (RS 28F), Exercice 4, partie I : V₀ = 16 m.s⁻¹, α = 18°, H_f = 2,4 m, d = 9 m, D = 11 m, h = OA = 3 m,
 *     t_s = 1,41 s imprimé (docs/sujets/_incoming/pc-spc-2023-r.md, l. 495-574). À promouvoir avant la mise en ligne.
 *  3. Choix d'auteur : l'énigme (h = 1,25 m, v₀ = 2,0 m·s⁻¹, τ = 0,05 s), le tir (v₀ = 10 m·s⁻¹, α = 60°, τ = 0,1 s),
 *     le lancer d'une hauteur (h = 4,0 m), les graphes (v_0x = 9,0 et v_0y = 12 m·s⁻¹).
 *  4. [S] Gassendi : le test du mât sur un navire en marche (Stanford Encyclopedia of Philosophy). L'année, le lieu et
 *     le type de navire sont « à vérifier » : la leçon n'affiche que « au XVIIᵉ siècle » et « un navire ».
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

export const G = 10;                                   // m·s⁻²
const rad = (d) => (d * Math.PI) / 180;
export const sinD = (d) => Math.sin(rad(d));
export const cosD = (d) => Math.cos(rad(d));
export const tanD = (d) => Math.tan(rad(d));
export const deg = (r) => (r * 180) / Math.PI;

/** le tir : position et vitesse à l'instant t, repère (O, i, j), j vers le haut, O au sol sous le départ (h) */
export function tir({ v0, al, h = 0 }) {
  const vx = v0 * cosD(al), vy = v0 * sinD(al);
  const tS = vy / G, yS = h + (vy * vy) / (2 * G), xS = vx * tS;
  const tVol = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * G * h))) / G;   // instant où y = 0 (h = 0 : 2·t_S) ; défini même si h passe sous 0 en route
  return {
    v0, al, h, vx, vy, tS, xS, yS, tVol, portee: vx * tVol, fleche: (vy * vy) / (2 * G),
    pos: (t) => [vx * t, h + vy * t - 0.5 * G * t * t],
    vit: (t) => [vx, vy - G * t],
  };
}

/* ---------- l'énigme : deux balles au bord d'une table (décor `table`) ---------- */
export const ENIG = { h: 1.25, v0: 2.0, tau: 0.05 };
export const T_CHUTE = Math.sqrt((2 * ENIG.h) / G);                        // 0,50 s
export const N_ENIG = Math.round(T_CHUTE / ENIG.tau);                      // 10 éclairs
export const X_ENIG = ENIG.v0 * T_CHUTE;                                   // 1,0 m
export const chuteEnig = (k) => 0.5 * G * (k * ENIG.tau) ** 2;             // hauteur tombée au k-ième éclair (m), les deux balles
export const BALLE = tir({ v0: ENIG.v0, al: 0, h: 0 });
/** v⃗ᵢ de la balle lancée, par la différence centrée (Mᵢ₋₁Mᵢ₊₁/2τ) */
export function vCentreeEnig(i) {
  const a = BALLE.pos((i - 1) * ENIG.tau), b = BALLE.pos((i + 1) * ENIG.tau);
  return [(b[0] - a[0]) / (2 * ENIG.tau), (b[1] - a[1]) / (2 * ENIG.tau)];
}
export const DV_ENIG = (() => { const a = vCentreeEnig(2), b = vCentreeEnig(4); return [b[0] - a[0], b[1] - a[1]]; })();   // (0 ; −1,0)

/* ---------- le tir oblique de la leçon (décor `champ`) ---------- */
export const TIR = { v0: 10, al: 60, tau: 0.1 };
export const T60 = tir(TIR);
export const N_MONTEE = Math.floor(T60.tS / TIR.tau + 1e-9);               // 8 : M₀ à M₈ avant le sommet
export const N_TIR = Math.floor(T60.tVol / TIR.tau + 1e-9);                // 17 : M₀ à M₁₇ avant le retour au sol
export const T30 = tir({ ...TIR, al: 30 });
export const AL_COMPL = 90 - TIR.al;                                       // 30°
export const ECART_Y_MONTEE = G * TIR.tau * TIR.tau;                       // 0,10 m : chaque écart vertical est plus court d'autant
export const ECART_X = T60.vx * TIR.tau;                                   // 0,50 m
/** les coefficients de y(x) = −a2·x² + a1·x */
export const TRAJ = { a2: G / (2 * TIR.v0 ** 2 * cosD(TIR.al) ** 2), a1: tanD(TIR.al) };
export const Y_XS = -TRAJ.a2 * T60.xS ** 2 + TRAJ.a1 * T60.xS;             // contrôle : = y_S
export const V2_SIN = (TIR.v0 * sinD(TIR.al)) ** 2;                        // 75 (calculé sur sin², pas sur 8,7 arrondi)
export const XS_FAUX = T60.xS;                                             // 4,3 m : l'abscisse du sommet prise pour la portée
export const PORTEE_FAUX_V0T = TIR.v0 * T60.tVol;                          // 17 m : v₀·t, v₀ non projetée
/** l'identité de la portée : x(2·t_S) = v₀²·sin 2α / g */
export const portee2a = (v0, al) => (v0 * v0 * sinD(2 * al)) / G;
/** pour le manipulable : les angles et les vitesses proposés */
export const ANGLES = [15, 30, 45, 60, 75];
export const VITESSES = [5, 10];

/* ---------- lancé d'une hauteur (partie 7) ---------- */
export const HAUT = { h: 4.0, v0: 10, al: 60 };
export const TH = tir(HAUT);
export const T_IMPACT = TH.tVol;                                           // 2,11 s
export const X_IMPACT = TH.vx * T_IMPACT;                                  // 10,6 m
export const T_FAUX_SANS_H = T60.tVol;                                     // 1,73 s : h oublié
export const T_FAUX_CHUTE = Math.sqrt((2 * HAUT.h) / G);                   // 0,89 s : √(2h/g), vitesse de départ oubliée
export const DISC_HAUT = HAUT.v0 ** 2 * sinD(HAUT.al) ** 2 + 2 * G * HAUT.h; // 155 : discriminant (sans le facteur 4a²)
export const N_HAUT = Math.floor(TH.tVol / TIR.tau + 1e-9);                // 21 points avant l'impact

/* ---------- les graphes v_x(t), v_y(t) d'un autre tir (jeu `vxvy`) ---------- */
export const GR = { vx: 9.0, vy0: 12, ptT: 0.2, ptV: 3 };                  // quadrillage 0,2 s × 3 m·s⁻¹
export const GR_V0 = Math.hypot(GR.vx, GR.vy0);                            // 15
export const GR_AL = deg(Math.atan2(GR.vy0, GR.vx));                       // 53,1°
export const GR_T0 = GR.vy0 / G;                                           // 1,2 s : v_y s'annule
export const GR_PENTE = -GR.vy0 / GR_T0;                                   // −10 m·s⁻²
export const GR_FAUX_SOMME = GR.vx + GR.vy0;                               // 21 : somme des normes
export const GR_FAUX_VY0 = GR.vy0;                                         // 12 : v_y(0)

/* ---------- la leçon : valeurs de prérequis ---------- */
export const SAV = { v0: 20, al: 30 };
export const SAV_VX = SAV.v0 * cosD(SAV.al);                               // 17,3
export const SAV_VY = SAV.v0 * sinD(SAV.al);                               // 10

/* ---------- le sujet 2019 N, Ex. IV partie II (exemple commenté) ---------- */
export const S19 = (() => {
  const al = 18, vx = 19.02, vy0 = 6.18, V = Math.hypot(vx, vy0);          // coefficients imprimés
  const tP = vy0 / (G / 2), CP = vx * tP, cpMin = 30;
  const vMin = Math.sqrt((cpMin * G) / sinD(2 * al));
  return {
    al, vx, vy0, V, tP, CP, cpMin, vMin, m: 190,
    xS: vx * (vy0 / G), fleche: (vy0 * vy0) / (2 * G),                      // leurres : x_S = 11,8 m ; flèche 1,9 m
    fauxV: (cpMin * 20) / CP,                                              // portée ∝ V : 25,5
    fauxSin: Math.sqrt((cpMin * G) / sinD(al)),                            // sin α au lieu de sin 2α : 31,2 (reste au-dessus de 20)
    bareme: [0.5, 0.5, 0.5, 0.5],
  };
})();

/* ---------- le sujet 2015 N, Ex. 4, première partie, question 4 (réponse écrite) : une balle de golf ---------- */
export const S15 = (() => {
  const V0 = 10, th = 45, al = 24, OA = 2.2, AB = 4, BT = 2.1;            // données imprimées
  const xT = OA + AB * cosD(al) + BT, yT = AB * sinD(al), k = G / (2 * (V0 * cosD(th)) ** 2);
  return { V0, th, al, OA, AB, BT, xT, yT, k, y: xT * tanD(th) - k * xT * xT, tT: xT / (V0 * cosD(th)) };   // 7,95 m ; 1,63 m ; 0,1 m⁻¹ ; 1,63 m ; 1,12 s
})();

/* ---------- le sujet 2023 R, Ex. 4 partie I (exemple que l'élève complète) ---------- */
export const S23 = (() => {
  const V0 = 16, al = 18, h = 3, Hf = 2.4, D = 11, d = 9, ts = 1.41;
  const c = V0 * cosD(al), yD = -0.5 * G * (D / c) ** 2 + tanD(al) * D + h;
  const fauxCos = -0.5 * G * (D / V0) ** 2 + tanD(al) * D + h;            // cos² perdu : 4,21
  const fauxSigne = 0.5 * G * (D / c) ** 2 + tanD(al) * D + h;             // signe du x² : 9,19
  return {
    V0, al, h, Hf, D, d, ts, c, yD, fauxCos, fauxSigne,
    xs: c * ts, fauxXsV0: V0 * ts, fauxXsSin: V0 * sinD(al) * ts, fond: D + d,
    tsCalc: (V0 * sinD(al) + Math.sqrt((V0 * sinD(al)) ** 2 + 2 * G * h)) / G,
    bareme: [1, 0.5, 0.75, 0.75],
    coefX2: G / (2 * c * c),
  };
})();

/* ---------- les copies du bilan ---------- */
export const COPIE_Q3 = { k: 2 };                                          // v₀ doublée : la portée × 4
export const COPIE_Q4 = { h: 2.0 };

/** outils de scène : titre + étiquettes (même modèle que les autres leçons) */
export function outilsMvt(ctx) {
  const O = outilsScene(ctx);
  const { fx } = O;
  const { E } = ctx;
  /** le U+20D7 (flèche combinante) manque à beaucoup de polices : on le dessine, une petite flèche au-dessus de la lettre */
  function fleches(t) {
    const fs = t.__fs || 26;
    for (const sp of Array.from(t.querySelectorAll ? t.querySelectorAll("tspan") : [])) {
      const txt = sp.textContent || "";
      if (!txt.includes("⃗")) continue;
      sp.textContent = txt.replace(/⃗/g, "");
      const suiv = sp.nextSibling;
      const mono = txt.replace(/⃗/g, "").length;
      const ar = E("tspan", { text: "→", dx: (-0.56 * fs * (mono ? 1 : 0)).toFixed(1), dy: (-0.62 * fs).toFixed(1), "font-size": (0.62 * fs).toFixed(1), "font-style": "normal" });
      t.insertBefore(ar, suiv);
      if (suiv) { const d = Number(suiv.getAttribute("dy") || 0); suiv.setAttribute("dy", (d + 0.62 * fs).toFixed(1)); }
    }
  }
  /** « t² » : le t italique penche sur l'exposant et se lit « i² » ; on écarte l'exposant d'un dixième de corps */
  function carres(t) {
    const fs = t.__fs || 26;
    for (const sp of Array.from(t.querySelectorAll ? t.querySelectorAll("tspan") : [])) {
      const suiv = sp.nextSibling;
      if (suiv && suiv.setAttribute && /t$/.test(sp.textContent || "") && /^²/.test(suiv.textContent || "") && !suiv.getAttribute("dx")) suiv.setAttribute("dx", (0.1 * fs).toFixed(1));
    }
  }
  function setFx(t, str) { O.setFx(t, str); carres(t); fleches(t); }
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
