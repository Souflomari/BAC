/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les ondes mécaniques progressives » : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, ou valeur
 * CALCULÉE à partir d'elle). Les scènes, le script et les gabarits d'exercices importent d'ici.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas montrer à un élève avant relecture (rien de tel ne s'affiche).
 *
 *  1. [V] Sujet 2022, session normale (NS 28F), Exercice 2, partie 1 : L = 85 cm, figure 2 (grille 10 × 8, 0,5 ms par
 *     division, (a) au 2ᵉ trait vertical, (b) au 7ᵉ). docs/sujets/pc/ondes-mecaniques-progressives.md l. 177-277.
 *  2. [V] Sujet 2024, rattrapage (RS 28F), Exercice 2 : d = 2,85 m, 0,5 ms par division, v = 340 m.s⁻¹, décalage de
 *     4 divisions (mesuré au pixel). docs/sujets/_incoming/pc-spc-2024-r.md l. 234-319 (sas).
 *  3. [V] Cadres de référence 2025, chapitre « 1- Ondes mécaniques progressives » (capacités 1.1.1.1 à 1.1.1.7).
 *  4. [S] Colladon et Sturm, lac Léman : environ 1 435 m·s⁻¹ dans l'eau (DOSITS, « The First Studies of Underwater
 *     Acoustics: The 1800s », lu le 2026-12-10). Ni l'année ni la distance ne sont affichées.
 *  5. Valeurs de la corde (choix d'auteur, reprises de web/src/lib/scene2d/corde.ts) : corde de 4,0 m, célérité
 *     4,0 m·s⁻¹, gestes de 3,0 cm en 0,10 s, ralenti ×5, exagération verticale ×20. Banc : d = 1,02 m, 6 divisions
 *     de 0,5 ms. Sondeur : 80 ms, 1 500 m·s⁻¹ (donnée de l'énoncé, ordre de grandeur à confirmer : non affiché
 *     comme un fait).
 *  6. à vérifier (non affiché) : la définition d'une onde progressive sur un manuel marocain ; l'année de Colladon ;
 *     la classe où la translation t ↦ f(t − a) est vue ; la nature « transversale » de la surface de l'eau.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

/* ---------- la corde ---------- */
export const LONG = 4.0;            // m : la longueur de la corde
export const V = 4.0;               // m·s⁻¹ : la célérité de la perturbation
export const RALENTI = 5;           // le film est ralenti 5 fois
export const EXAG = 20;             // l'échelle verticale est dilatée 20 fois
export const H = 0.03;              // m : la hauteur du geste
export const T_MONTEE = 0.10;       // s : la montée du geste
/** les gestes de la main : une bosse (montée puis descente), une rampe (montée puis maintien), une bosse deux fois plus haute */
export const GESTES = {
  bosse: { h: H, up: T_MONTEE, down: T_MONTEE },
  rampe: { h: H, up: T_MONTEE, down: null },
  bosse2: { h: 2 * H, up: T_MONTEE, down: T_MONTEE },
};
export const DUREE_BOSSE = GESTES.bosse.up + GESTES.bosse.down;         // 0,20 s
export const LONGUEUR_BOSSE = V * DUREE_BOSSE;                          // 0,80 m
/** l'élongation (m) de la main au bout du temps u depuis le début du geste */
export function ys(geste, u) {
  const g = GESTES[geste] || GESTES.bosse;
  if (!(u > 0)) return 0;
  if (u < g.up) return (g.h * u) / g.up;
  if (g.down == null) return g.h;
  if (u < g.up + g.down) return (g.h * (g.up + g.down - u)) / g.down;
  return 0;
}
/** l'élongation du point d'abscisse x (m) à l'instant t, la main secouant à t0 : y_S(t − t0 − x/v) */
export const yCorde = (x, t, geste = "bosse", t0 = 0, v = V) => ys(geste, t - t0 - x / v);
/** l'instant où le point x se met en mouvement */
export const debut = (x, t0 = 0, v = V) => t0 + x / v;
/** le front (m) à l'instant t */
export const front = (t, t0 = 0, v = V) => Math.max(0, v * (t - t0));
/** l'élongation maximale d'un point depuis t = 0 jusqu'à t (pour sa trace) */
export function ymaxJusque(x, t, geste, t0) {
  let m = 0;
  for (let k = 0; k <= 60; k++) m = Math.max(m, yCorde(x, (t * k) / 60, geste, t0));
  return m;
}

/* ---------- les nombres des étapes, tous calculés ---------- */
export const X_RUBAN = 1.2;                           // m : le ruban de l'énigme
export const RUBAN_DEB = debut(X_RUBAN);              // 0,30 s : il se met en mouvement
export const RUBAN_FIN = RUBAN_DEB + DUREE_BOSSE;     // 0,50 s : il est revenu
export const T_COURSE = 1.0;                          // s de corde : une course
export const OU = { t1: 0.2, t2: 0.4 };
OU.f1 = front(OU.t1); OU.f2 = front(OU.t2);           // 0,80 m ; 1,60 m
OU.lent = OU.f1 + (OU.f2 - OU.f1) / 2;                // 1,20 m : la bosse ralentit de moitié (leurre)
export const V_LUE = (OU.f2 - OU.f1) / (OU.t2 - OU.t1);   // 4,0 m·s⁻¹
export const V_FAUX_BORNES = OU.f2 / (OU.t2 - OU.t1);     // 8,0 : 1,60 m (depuis t = 0) sur 0,20 s (entre les photos)
export const V_FAUX_INVERSE = (OU.t2 - OU.t1) / (OU.f2 - OU.f1);   // 0,25 : durée sur distance
export const V_RUBAN = H / T_MONTEE;                  // 0,30 m·s⁻¹ : le ruban qui monte
export const V_RUBAN_CM = (H * 100) / T_MONTEE;       // 30 : les centimètres lus comme des mètres
export const PREM = { a: 0.4, b: 1.2 };
PREM.ta = debut(PREM.a); PREM.tb = debut(PREM.b);     // 0,10 s ; 0,30 s
PREM.faux = debut(PREM.b - PREM.a);                   // 0,20 s : le retard compté depuis A
export const TAU_C = { d: 2.0 };
TAU_C.cm = TAU_C.d * 100; TAU_C.tau = debut(TAU_C.d); // 200 cm ; 0,50 s
TAU_C.fauxInv = V / TAU_C.d;                          // 2,0 s : v/d
TAU_C.fauxCm = TAU_C.cm / V;                          // 50 s : cm non convertis
export const FILM = { t0: 0.4, x: 1.2, axe: 1.4 };
FILM.tau = FILM.x / V;                                // 0,30 s
FILM.sDeb = FILM.t0; FILM.sFin = FILM.t0 + DUREE_BOSSE;                    // 0,40 ; 0,60
FILM.mDeb = FILM.t0 + FILM.tau; FILM.mFin = FILM.mDeb + DUREE_BOSSE;       // 0,70 ; 0,90
FILM.gDeb = FILM.t0 - FILM.tau; FILM.gFin = FILM.gDeb + DUREE_BOSSE;       // 0,10 ; 0,30 : le leurre « gauche »
FILM.sommetM = FILM.mDeb + T_MONTEE;                  // 0,80 s : M en haut
FILM.avant = FILM.sommetM - FILM.tau;                 // 0,50 s : la main y était
export const GLISSE = { xs: [0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8], t0: 0.4 };
GLISSE.taus = GLISSE.xs.map((x) => x / V);
export const RAPPEL = { d: 2.4 };
RAPPEL.t = debut(RAPPEL.d);                           // 0,60 s
RAPPEL.fauxV = debut(RAPPEL.d, 0, 2 * V);             // 0,30 s : onde deux fois plus rapide
RAPPEL.fauxProd = RAPPEL.d * V;                       // 9,6 s : d·v
export const PHOTO = { geste: "rampe", t: 0.25 };
PHOTO.front = front(PHOTO.t);                         // 1,00 m
PHOTO.pente = V * T_MONTEE;                           // 0,40 m : la longueur de la montée
PHOTO.plateau = PHOTO.front - PHOTO.pente;            // 0,60 m
export const SENS = { geste: "bosse", t: 0.35, x: 1.2 };
SENS.tau = SENS.x / V;                                // 0,30 s
SENS.u = SENS.t - SENS.tau;                           // 0,05 s : ce que faisait la main
SENS.y = ys("bosse", SENS.u);                         // 1,5 cm
SENS.arriere = front(SENS.t - DUREE_BOSSE);           // 0,60 m
SENS.front = front(SENS.t);                           // 1,40 m
SENS.sommet = front(SENS.t - T_MONTEE);               // 1,00 m
export const SENS_MONTE = ys("bosse", SENS.u + 1e-3) > ys("bosse", SENS.u);   // vrai : M monte

/* ---------- Colladon et Sturm ---------- */
export const V_EAU = 1435;                            // m·s⁻¹ [S]
export const V_AIR = 340;                             // m·s⁻¹
export const RAPPORT_EAU_AIR = V_EAU / V_AIR;         // 4,2
export const FOIS = ["zéro", "une", "deux", "trois", "quatre", "cinq", "six"][Math.floor(RAPPORT_EAU_AIR)];

/* ---------- la fiche « célérité » : la mesure de l'Académie des sciences ---------- */
/** [S] Académie des sciences de Paris, 1738 : tirs de canon, sans vent, 332 m·s⁻¹ à 0 °C (à 1 % de la valeur actuelle). Source : Wikipédia (en),
 *  « Speed of sound », § histoire, qui cite Embleton et Daigle, *Aeroacoustics of Flight Vehicles*, 1977, chap. 12 ; relu dans l'article
 *  le 2026-12-14. Une seule source secondaire : le fait n'est affiché que dans la fiche, jamais comme donnée d'un calcul. */
export const CANON = { annee: 1738, v: 332, theta: 0 };

/* ---------- le montage et l'oscillogramme ---------- */
export const BANC = { d: 1.02, div: 0.5e-3, n: 6, v: V_AIR };
BANC.tau = BANC.n * BANC.div;                         // 3,0 ms
BANC.v = BANC.d / BANC.tau;                           // 340 m·s⁻¹
BANC.fauxFin = (BANC.n + 1) * BANC.div;               // 3,5 ms : du début de A à la fin de B
BANC.fauxLarg = BANC.div;                             // 0,5 ms : la largeur d'une salve
export const SONDE = { dt: 0.080, v: 1500 };
SONDE.deux = SONDE.v * SONDE.dt;                      // 120 m : l'aller et le retour
SONDE.L = SONDE.deux / 2;                             // 60 m

/* ---------- les sujets du bac ---------- */
export const S22 = { L: 0.85, div: 0.5e-3, a: 1, b: 6 };      // (a) sur le 2ᵉ trait vertical (le cadre est le 1ᵉʳ), (b) sur le 7ᵉ : X(1) et X(6)
S22.n = S22.b - S22.a;                                // 5 divisions
S22.dt = S22.n * S22.div;                             // 2,5 ms
S22.v = S22.L / S22.dt;                               // 340 m.s⁻¹
S22.bareme = [0.25, 0.25, 0.25, 0.5];
export const S24 = { d: 2.85, div: 0.5e-3, n: 4, v: 340 };
S24.tau = S24.n * S24.div;                            // 2,0 ms
S24.fauxFin = (S24.n + 1) * S24.div;                  // 2,5 ms
S24.fauxLarg = S24.div;                               // 0,5 ms
S24.vtau = S24.v * S24.tau;                           // 0,68 m
S24.fauxDv = S24.d / S24.v;                           // 8,4 ms
/** deux chiffres significatifs (une durée lue sur l’écran) */
export const ar2 = (x) => Number((x * (1 + 1e-9)).toPrecision(2));
export const ar3 = (x) => Number((x * (1 + 1e-9)).toPrecision(3));
S24.l = (S24.d - S24.vtau) / 2;                       // 1,085 m
S24.lAff = ar3(S24.l);    // 1,09 m : ℓ est une différence (2,85 − 0,68 = 2,17), il garde ses trois chiffres
S24.fauxSigne = ar3((S24.d + S24.vtau) / 2);          // 1,77 m
S24.fauxDemi = ar3(S24.d - S24.vtau);                 // 2,17 m
S24.bareme = [0.25, 1, 0.5, 0.75];
export const S18 = { bareme: 0.75 };                  // 2018 N, exercice II, question 3 : une démonstration, aucun nombre

/* ---------- le bilan : trois copies ---------- */
export const COPIE_Q1 = { v: 1500, dt: 0.4e-3 };
COPIE_Q1.faux = COPIE_Q1.v * COPIE_Q1.dt;             // 0,60 m
COPIE_Q1.juste = COPIE_Q1.faux / 2;                   // 0,30 m
COPIE_Q1.fauxDouble = 2 * COPIE_Q1.faux;              // 1,2 m

/* ---------- ce qu'il faut savoir : g(t) = f(t − 2) ---------- */
export const SAV = { t1: 1, t2: 3, h: 2, a: 2 };
SAV.pic = (SAV.t1 + SAV.t2) / 2;                   // 2 : le sommet de la bosse de f
SAV.apres = SAV.pic + SAV.a;                          // 4 : le sommet de g. g(4) = f(2) = 2, alors qu’un décalage à gauche donnerait f(6) = 0
export const fSav = (t) => (t <= SAV.t1 || t >= SAV.t2 ? 0 : (SAV.h * (1 - Math.abs(t - (SAV.t1 + SAV.t2) / 2) / ((SAV.t2 - SAV.t1) / 2))));
export const gSav = (t) => fSav(t - SAV.a);

/* ---------- les outils de scène ---------- */
/** devant « = » et « − » (suivis d’une espace), une espace insécable : le signe ne passe pas seul au début d’une ligne. L’espace très fine de la lettre italique (U+200A) est gardée : l’espace fine insécable U+202F seule collait « v= » */
export const esp = (s) => (typeof s === "string" ? s.replace(/(\u200a?)\u0020(?=[=−] )/g, "$1\u00a0") : s);
export function outilsOnde(ctx) {
  const O = outilsScene(ctx);
  const { fx } = O;
  const setFx = (t, str) => O.setFx(t, esp(str));
  const { E } = ctx;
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
  /** une double flèche horizontale, étiquette au-dessus (ou à droite si `cote` vaut « d ») */
  function dbl(parent, txt, cls = "k-ink", pos = "haut") {
    const g = E("g", {}, parent);
    const l = line(g, 0, 0, 0, 0, cls, 3.5, { "marker-start": "url(#oparw)", "marker-end": "url(#oparw)" });
    if (cls === "k-a") { l.setAttribute("marker-start", "url(#oparwA)"); l.setAttribute("marker-end", "url(#oparwA)"); }
    const t = lab(g, 0, 0, txt, "op-l " + (cls === "k-a" ? "s-a" : "s-ink"), pos === "droite" ? "start" : "middle", 26);
    return { g, l, t, set(x1, x2, y, tx) { setL(l, x1, y, x2, y); if (pos === "droite") setT(t, x2 + 14, y + 8); else setT(t, (x1 + x2) / 2, y - 14); if (tx != null) setFx(t, tx); } };
  }
  return { ...O, setFx, lab, titre, line, setL, setT, pathD, dbl };
}
