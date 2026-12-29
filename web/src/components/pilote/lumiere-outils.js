/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Propagation d'une onde lumineuse » : les données sourcées et les calculs (plan : docs/refonte/specs/lumiere.md).
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main ailleurs que dans ce fichier : il est une donnée de la
 * leçon (choix d'auteur, ou valeur d'un sujet cité), ou il est CALCULÉ à partir d'elle. Les scènes, le script et les
 * gabarits d'exercices importent d'ici. Toutes les grandeurs sont en unités SI (m, s, Hz, m·s⁻¹) ; l'affichage convertit.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas montrer à un élève avant relecture (rien de tel ne s'affiche comme un fait).
 *
 *  1. [V] Sujet 2021, session normale (NS 28F), Exercice II : c = 3·10^8 m.s^-1, λ_r = 474 nm, ν_r = 3,91·10^14 Hz,
 *     λ_0j = 589 nm, λ_j = 355 nm ; fente a = 0,06 mm ; cheveu, L_i = 3 cm à D_i = 2 m. docs/sujets/pc/propagation-onde-lumineuse.md
 *     l. 8-74.
 *  2. [V, sas, non promu] Sujet 2025, rattrapage (RS 28F), Exercice 2 : L = 2,4 cm, L' = 1,8 cm, n_L ≃ 1,33.
 *     docs/sujets/_incoming/pc-spc-2025-r.md l. 214-283.
 *  3. [V] Cadres de référence 2025, chapitre « 3- Propagation d'une onde lumineuse » (1.1.3.1 à 1.1.3.13).
 *  4. Choix d'auteur : laser de 600 nm (l'élève le retrouve à la leçon) ; fentes de 0,060 à 0,300 mm ; écran de 0,40 à 2,00 m ;
 *     eau n = 1,33 (2025 R le vérifie) ; verre n = 1,51 (rouge) et 1,53 (violet), valeurs de la leçon, non sourcées.
 *  5. à vérifier (jamais affiché comme un fait) : les limites du visible 400 et 800 nm (les deux sujets du sas les supposent,
 *     le cadre ne les chiffre pas) ; les noms de couleur de 450 nm (bleu) et de 650 nm (rouge) ; la figure 3 de 2021 N, dont les
 *     graduations ne sont pas relues sur le scan (la leçon la redessine sans graduation) ; la lettre de Newton (lue par extraits).
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

/** 6,0·10^{−3} : mantisse et exposant, à d décimales (texte du panneau et des scènes ; l'exposant est balisé) */
export function sc(x, d = 1) {
  let e = Math.floor(Math.log10(Math.abs(x))), m = Number((x / 10 ** e).toFixed(d));
  if (Math.abs(m) >= 10) { m /= 10; e++; }
  return `${fr(m, d)}·10^{${e < 0 ? "−" : ""}${Math.abs(e)}}`;
}
export const nm = (x) => x * 1e9;
export const mm = (x) => x * 1e3;
export const cm = (x) => x * 1e2;

/* ---------- les constantes et les relations ---------- */
export const C = 3.00e8;                                   // m·s⁻¹ : la célérité de la lumière dans le vide (« 3·10^8 » au bac)
export const thetaDe = (lam, a) => lam / a;                // rad : l'écart angulaire, θ = λ/a
export const largeur = (lam, a, D) => (2 * lam * D) / a;   // m : L = 2λD/a (petits angles)
export const nuDe = (lam0) => C / lam0;                    // Hz
export const indiceDe = (v) => C / v;
export const vDe = (n) => C / n;

/* ---------- ce qu'il faut savoir : tan θ ≈ θ ---------- */
export const SAV = { D: 2.0, theta: 0.015 };
SAV.dist = SAV.D * SAV.theta;                              // 0,030 m = 3,0 cm
SAV.fauxDeg = SAV.D * Math.tan((SAV.theta * Math.PI) / 180);   // 5,2·10⁻⁴ m : θ lu en degrés, 0,052 cm
SAV.fauxDiv = SAV.D / SAV.theta;                           // 133 m

/* ---------- l'énigme : la fente qu'on referme ---------- */
export const LAM = 600e-9, LAM_B = 450e-9;
export const ENIGME = { lam: LAM, a1: 0.300e-3, a2: 0.100e-3, D: 2.00 };
ENIGME.L1 = largeur(LAM, ENIGME.a1, ENIGME.D);             // 0,80 cm
ENIGME.L2 = largeur(LAM, ENIGME.a2, ENIGME.D);             // 2,4 cm
ENIGME.rapport = ENIGME.a1 / ENIGME.a2;                    // 3
ENIGME.th1 = thetaDe(LAM, ENIGME.a1); ENIGME.th2 = thetaDe(LAM, ENIGME.a2);   // 2,0·10⁻³ ; 6,0·10⁻³ rad

/* ---------- la lumière est une onde : a en nombre de longueurs d'onde ---------- */
export const ONDE = { a: ENIGME.a2, lam: LAM };
ONDE.rapport = Math.round(ONDE.a / ONDE.lam / 10) * 10;    // « environ 170 »

/* ---------- une autre lumière ---------- */
export const BLEU = { lam: LAM_B, a: ENIGME.a2, D: ENIGME.D };
BLEU.L = largeur(BLEU.lam, BLEU.a, BLEU.D);                // 1,8 cm

/* ---------- le vide ---------- */
export const VIDE = { c: C };

/* ---------- λ = c/ν ---------- */
export const LAMNU = { lam: LAM };
LAMNU.nu = nuDe(LAM);                                      // 5,0·10¹⁴ Hz
LAMNU.fauxProd = C * LAM;                                  // 1,8·10² : c·λ (OND-CALC-1)
LAMNU.fauxNm = C / (LAM * 1e9);                            // 5,0·10⁵ : λ laissée en nm

/* ---------- le spectre visible ---------- */
export const SPECTRE = { bas: 400e-9, haut: 800e-9, test: 900e-9, jaune21: 589e-9, jaune23: 580e-9, axeMin: 300e-9, axeMax: 900e-9 };
SPECTRE.couleurs = ["violet", "bleu", "vert", "jaune", "orange", "rouge"];

/* ---------- l'écart angulaire ---------- */
export const THETA = { lam: LAM, a: ENIGME.a2 };
THETA.theta = thetaDe(THETA.lam, THETA.a);                 // 6,0·10⁻³ rad
THETA.fauxMetres = (THETA.lam * 1e9) / (THETA.a * 1e3);    // 6,0·10³ : nm et mm non convertis
THETA.fauxDeg = THETA.theta * (Math.PI / 180);             // 1,0·10⁻⁴ : θ pris pour des degrés, converti en radians

/* ---------- l'écran qui recule ---------- */
export const ECRAN = { lam: LAM, a: ENIGME.a2, D1: 1.00, D2: 2.00 };
ECRAN.L1 = largeur(LAM, ECRAN.a, ECRAN.D1); ECRAN.L2 = largeur(LAM, ECRAN.a, ECRAN.D2);   // 1,2 ; 2,4 cm
ECRAN.theta = thetaDe(LAM, ECRAN.a);
ECRAN.fauxMoitie = ECRAN.theta / 2;                        // 3,0·10⁻³ : la tache garderait sa largeur

/* ---------- la largeur de la tache : le triangle ---------- */
export const LFORM = { lam: LAM, a: ENIGME.a2, D: ENIGME.D };
LFORM.L = largeur(LAM, LFORM.a, LFORM.D); LFORM.theta = thetaDe(LAM, LFORM.a);
LFORM.demi = LFORM.L / 2 / LFORM.D;                        // (L/2)/D = θ
LFORM.fauxL = LFORM.L / LFORM.D;                           // L/D : 1,2·10⁻²
LFORM.fauxInv = LFORM.D / (LFORM.L / 2);                   // 167

/* ---------- la manipulation : a et L ---------- */
export const GLISSE_A = { as: [0.300e-3, 0.200e-3, 0.150e-3, 0.100e-3, 0.060e-3], lam: LAM, D: 2.00 };
GLISSE_A.Ls = GLISSE_A.as.map((a) => largeur(LAM, a, GLISSE_A.D));    // 0,80 ; 1,2 ; 1,6 ; 2,4 ; 4,0 cm
GLISSE_A.produit = mm(GLISSE_A.as[0]) * cm(GLISSE_A.Ls[0]);          // 0,240 mm·cm

/* ---------- un fil, un cheveu ---------- */
export const CHEVEU = { lam: LAM, D: 2.00, aRef: 0.080e-3, d: 0.080e-3 };
CHEVEU.LRef = largeur(LAM, CHEVEU.aRef, CHEVEU.D);         // 3,0 cm : la fente de 0,080 mm, en fantôme
CHEVEU.L = largeur(LAM, CHEVEU.d, CHEVEU.D);               // 3,0 cm : le fil de 0,080 mm, même figure
CHEVEU.fauxMoins = CHEVEU.L / 2;                           // 1,5 cm : un obstacle diffracterait moins
CHEVEU.fauxOmbre = CHEVEU.d;                               // 8,0·10⁻² mm : l'ombre du fil, sa largeur

/* ---------- les mesures du TP : L en fonction de 1/a ---------- */
export const DROITE = { lam: LAM, D: 2.00, as: [0.060e-3, 0.080e-3, 0.100e-3, 0.150e-3, 0.200e-3] };
DROITE.invA = DROITE.as.map((a) => 1 / a);                 // m⁻¹
DROITE.Ls = DROITE.as.map((a) => largeur(LAM, a, DROITE.D));
DROITE.pente = 2 * LAM * DROITE.D;                         // 2,4·10⁻⁶ m²
DROITE.lamLue = DROITE.pente / (2 * DROITE.D);             // 6,0·10⁻⁷ m
DROITE.fauxPenteD = DROITE.pente / DROITE.D;               // 1,2·10⁻⁶ : la pente prise pour λ·D
DROITE.fauxPente = DROITE.pente;                           // 2,4·10⁻⁶ : la pente prise pour λ

/* ---------- le rappel ---------- */
export const RAPPEL = { lam: LAM, a: 0.060e-3, D: 1.50 };
RAPPEL.L = largeur(RAPPEL.lam, RAPPEL.a, RAPPEL.D);        // 3,0 cm
RAPPEL.fauxDemi = RAPPEL.L / 2;                            // 1,5 cm
RAPPEL.fauxInv = (2 * RAPPEL.a * RAPPEL.D) / RAPPEL.lam;   // 3,0·10² m : a/λ

/* ---------- le milieu : n = c/v ---------- */
export const INDICE = { v: 2.25e8 };
INDICE.n = indiceDe(INDICE.v);                             // 1,33
INDICE.fauxInv = INDICE.v / C;                             // 0,75
INDICE.fauxDiff = C - INDICE.v;                            // 7,5·10⁷

/* ---------- le rythme dans l'eau ---------- */
export const EAU = { n: 1.33 };
EAU.v2 = 1 / EAU.n;                                        // 0,75 : le rapport des célérités

/* ---------- la longueur d'onde dans l'eau ---------- */
export const MILIEU = { lam0: 650e-9, n: EAU.n };
MILIEU.lam = MILIEU.lam0 / MILIEU.n;                       // 489 nm
MILIEU.fauxN = MILIEU.lam0 * MILIEU.n;                     // 865 nm : n·λ₀

/* ---------- le verre dispersif ---------- */
export const DISP = { nR: 1.51, nV: 1.53 };
DISP.vR = vDe(DISP.nR); DISP.vV = vDe(DISP.nV);            // 1,99·10⁸ ; 1,96·10⁸
DISP.nM = 1.52; DISP.vM = vDe(DISP.nM);                    // 1,97·10⁸

/* ---------- le prisme : n(λ) de la leçon (interne, jamais affiché) ---------- */
export const PRISME = { A: 40, lamR: 800e-9, lamV: 400e-9, phi: -10 };   // angle au sommet, degrés ; la lumière arrive à −10°
/** l'indice interpolé en 1/λ² entre le rouge (1,51 à 800 nm) et le violet (1,53 à 400 nm) : calcul de dessin seulement */
export function nDe(lam) {
  const u = (x) => 1 / (x * x), uR = u(PRISME.lamR), uV = u(PRISME.lamV);
  return DISP.nR + ((DISP.nV - DISP.nR) * (u(lam) - uR)) / (uV - uR);
}

/* ---------- Newton ---------- */
export const NEWTON = { couleur: "rouge", lam: 800e-9 };

/* ---------- l'indice pour une fréquence donnée ---------- */
export const INDICE_NU = { nu: 5.0e14, lam: 400e-9 };
INDICE_NU.v = INDICE_NU.lam * INDICE_NU.nu;                // 2,0·10⁸ m·s⁻¹
INDICE_NU.n = indiceDe(INDICE_NU.v);                       // 1,5
INDICE_NU.fauxInv = INDICE_NU.v / C;                       // 0,67
INDICE_NU.fauxV = INDICE_NU.v;                             // 2,0·10⁸ : la célérité donnée pour l'indice

/* ---------- les sujets du bac ---------- */
export const S21 = { lamR: 474e-9, nuR: 3.91e14, lam0J: 589e-9, lamJ: 355e-9, a: 0.06e-3, Li: 3e-2, Di: 2, lam: 600e-9, bareme: [0.25, 0.5, 0.5, 0.25, 0.5, 0.5, 0.5] };
S21.nuJ = C / S21.lam0J;                                   // 5,09·10¹⁴ Hz
S21.vJ = S21.lamJ * S21.nuJ; S21.vR = S21.lamR * S21.nuR;  // 1,81·10⁸ ; 1,85·10⁸
S21.d = (2 * S21.lam * S21.Di) / S21.Li;                   // 8,0·10⁻⁵ m
S21.pente = (2 * S21.lam) / S21.a;                         // 2,0·10⁻² (L en fonction de D : sans unité)
export const S23 = { lamJ: 580e-9, D: 1.4, LJ: 2.7e-2, LR: 3.4e-2, bareme: 0.75 };   // 2023 R, exercice 2, question 3
S23.a = (2 * S23.lamJ * S23.D) / S23.LJ;                   // 6,0·10⁻⁵ m : sert au dessin, jamais affichée avant la réponse
S23.lamR = (S23.LR * S23.lamJ) / S23.LJ;                   // 730 nm
export const S25 = { L: 2.4e-2, Lp: 1.8e-2, bareme: [0.5, 0.5, 0.5, 0.5, 0.5] };
S25.n = S25.L / S25.Lp;                                    // 1,33
S25.nAff = Number(S25.n.toFixed(2));                       // 1,33 : l'indice tel que le sujet et la leçon l'écrivent
S25.v = C / S25.nAff;                                      // 2,26·10⁸ m·s⁻¹ : le calcul qu'on peut refaire avec 1,33
S25.fauxNC = C * S25.nAff;                                 // 3,99·10⁸
S25.fauxC = C;                                             // 3,00·10⁸

/* ---------- les copies du bilan ---------- */
export const COPIE_Q1 = { lam: 600, a: 0.10 };             // nm, mm : écrits tels quels dans la copie
COPIE_Q1.faux = COPIE_Q1.lam / COPIE_Q1.a;                 // 6,0·10³
COPIE_Q1.juste = thetaDe(COPIE_Q1.lam * 1e-9, COPIE_Q1.a * 1e-3);   // 6,0·10⁻³
COPIE_Q1.inv = (COPIE_Q1.a * 1e-3) / (COPIE_Q1.lam * 1e-9);         // 1,7·10²

/* ---------- l'exemple 2025 R : la ligne choisie ---------- */
export const LIGNE = { fauxLD: "L/D", bon: "L/(2D)", inv: "D/L" };

/* ---------- les outils de scène ---------- */
export function outilsLum(ctx) {
  const O0 = outilsScene(ctx);
  const { E } = ctx;
  // ν (nu) en italique, dans la police des scènes, se confond avec v : on le pose seul, dans un tspan qui prend la police des
  // formules (KaTeX_Math), où les deux lettres se distinguent (voir .nu dans lumiere.css).
  const nuStr = (s) => (typeof s === "string" ? s.replace(/\*?ν\*?/g, "*ν*") : s);
  const marqueNu = (t) => { t.querySelectorAll("tspan").forEach((q) => { if (q.textContent === "ν") q.setAttribute("class", "nu"); }); return t; };
  const fx = (parent, x, y, str, cls, anchor) => marqueNu(O0.fx(parent, x, y, nuStr(str), cls, anchor));
  const setFx = (t, str) => { O0.setFx(t, nuStr(str)); marqueNu(t); };
  const O = { ...O0, fx, setFx };
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    // au téléphone, les indices et exposants (0,7 × fs) partent de 9 px réels au lieu de 7 : fs monte d'un quart
    t.__fs = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches ? fs * 1.25 : fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 56, t || "", "op-t s-ink", "middle", 26), S = lab(g, x, 90, s || "", "op-s s-c", "middle", 22);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 3.5, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
  const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
  const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };
  const pathD = (pts) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  /** une double flèche horizontale, étiquette au-dessus (ou à droite si `pos` vaut « droite », dessous si « bas ») */
  function dbl(parent, txt, cls = "k-ink", pos = "haut") {
    const g = E("g", {}, parent);
    const l = line(g, 0, 0, 0, 0, cls, 3.5, { "marker-start": "url(#lmarw)", "marker-end": "url(#lmarw)" });
    if (cls === "k-a") { l.setAttribute("marker-start", "url(#lmarwA)"); l.setAttribute("marker-end", "url(#lmarwA)"); }
    const t = lab(g, 0, 0, txt, "op-l " + (cls === "k-a" ? "s-a" : "s-ink"), pos === "droite" ? "start" : "middle", 26);
    return { g, l, t, set(x1, x2, y, tx) { setL(l, x1, y, x2, y); if (pos === "droite") setT(t, x2 + 14, y + 8); else if (pos === "bas") setT(t, (x1 + x2) / 2, y + 34); else setT(t, (x1 + x2) / 2, y - 14); if (tx != null) setFx(t, tx); } };
  }
  return { ...O, lab, titre, line, setL, setT, pathD, dbl };
}
