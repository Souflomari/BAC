/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les ondes mécaniques progressives périodiques » : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main ailleurs que dans ce fichier : il est une donnée de la
 * leçon (choix d'auteur, ou valeur d'un sujet cité), ou il est CALCULÉ à partir d'elle. Les scènes, le script et les
 * gabarits d'exercices importent d'ici.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas montrer à un élève avant relecture (rien de tel ne s'affiche comme un fait : les valeurs
 * de `dispersif` sont présentées comme un exemple construit, et les fiches ne donnent que le siècle).
 *
 *  1. [V] Sujet 2020, session normale (NS 28F), Exercice II : v = 0,25 m.s⁻¹, d = 5 cm, quatre crêtes de rayons
 *     1 : 2 : 3 : 4, cote « 1cm » de la crête 2 à la crête 4. docs/sujets/pc/ondes-mecaniques-periodiques.md l. 156-229.
 *  2. [V] Sujet 2022, rattrapage (RS 28F), Exercice 2, partie 1 : L = 2,5 cm, film y_M(t) nul jusqu'à 10 ms, amplitude
 *     6 mm, maxima à 15 et 35 ms. docs/sujets/_incoming/pc-spc-2022-r.md l. 218-271 (sas).
 *  3. [V] Cadres de référence 2025, chapitre « 2- Ondes mécaniques progressives périodiques » (1.1.2.1 à 1.1.2.8).
 *  4. Valeurs de la corde (choix d'auteur, reprises de la leçon précédente) : corde de 4,0 m, célérité 4,0 m·s⁻¹,
 *     amplitude 3,0 cm, ralenti ×5. L'exagération verticale est de ×10 dans cette leçon (une onde sinusoïdale
 *     d'amplitude 3 cm et de longueur d'onde 0,50 m dilatée ×20 serait en dents de scie).
 *  5. Ultrasons : 40 kHz (bible O2) et 340 m·s⁻¹ donnent 8,5 mm : valeurs de la leçon, données dans l'énoncé.
 *  6. à vérifier (jamais affiché comme un fait) : les définitions (période, onde périodique, onde sinusoïdale,
 *     longueur d'onde) face à un manuel marocain ; la forme exacte des profils d'un banc réel ; les années de Grimaldi
 *     et de Plateau (sources secondaires : les fiches n'écrivent que le siècle, aucune année n'est affichée).
 *  7. Choix d'auteur, affiché comme tel : les valeurs de `dispersif` (10 Hz : 2,0 cm ; 20 Hz : 1,2 cm) sont un exemple
 *     construit, dans « un milieu imaginé » ; la leçon ne les donne pas pour des mesures.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

/* ---------- la corde ---------- */
export const LONG = 4.0;            // m : la longueur de la corde
export const V = 4.0;               // m·s⁻¹ : la célérité de la corde de la figure-clé
export const RALENTI = 5;           // le film est ralenti 5 fois
export const EXAG = 10;             // l'échelle verticale est dilatée 10 fois
export const H = 0.03;              // m : l'amplitude de la main
export const T1 = 0.5, T2 = 0.25, T3 = 0.125;   // s : les trois périodes de la main (2,0 ; 4,0 ; 8,0 Hz)
export const NF = (T) => 1 / T;     // la fréquence, en Hz
export const lamDe = (v, T) => v * T;
export const BOSSE_UP = 0.1, BOSSE_DOWN = 0.1;
export const DUREE_BOSSE = BOSSE_UP + BOSSE_DOWN;   // 0,20 s
export const IRREG = [0, 0.35, 1.05];               // s : les trois bosses de la main (c)
/** une bosse triangulaire, u secondes après son début */
export function bosse(u) {
  if (!(u > 0) || u >= DUREE_BOSSE) return 0;
  return u < BOSSE_UP ? (H * u) / BOSSE_UP : (H * (DUREE_BOSSE - u)) / BOSSE_DOWN;
}
/** l'élongation (m) de la main, u secondes après le début du geste ; geste : sinus, train, bosse, irreg */
export function ysGeste(geste, u, T = T1) {
  if (!(u > 0)) return 0;
  if (geste === "sinus") return H * Math.sin((2 * Math.PI * u) / T);
  if (geste === "train") return bosse(u % T);
  if (geste === "irreg") return IRREG.reduce((s, d) => s + bosse(u - d), 0);
  return bosse(u);
}
/** l'élongation du point d'abscisse x à l'instant t : y_S(t − x/v) */
export const yCorde = (x, t, geste = "sinus", T = T1, v = V) => ysGeste(geste, t - x / v, T);
/** l'instant où le point x se met en mouvement */
export const debut = (x, v = V) => x / v;
/** le front (m) à l'instant t */
export const front = (t, v = V) => Math.max(0, v * t);
/** les abscisses des crêtes d'une onde sinusoïdale à l'instant t, de S vers le front (m), jusqu'à xmax */
export function cretes(t, T, v = V, xmax = LONG) {
  const r = [];
  // Le noyau interpole les paramètres d'une scène d'un état à l'autre ; au premier cliché d'un fondu de 1 ms, sa progression peut être
  // négative et sortir une période ou une célérité nulle ou négative : la boucle ne finirait jamais. Aucune crête alors, et jamais plus de 400.
  if (!(T > 1e-6) || !(v > 1e-6)) return r;
  for (let k = 0; k < 400; k++) {
    const x = v * (t - T / 4 - k * T);
    if (x < -1e-9) break;
    if (x <= xmax + 1e-9 && x <= v * t + 1e-9) r.push(x);
  }
  return r.sort((a, b) => a - b);
}
/** l'élongation maximale d'un point depuis t = 0 jusqu'à t (pour sa trace) */
export function ymaxJusque(x, t, geste, T, v) {
  let m = 0;
  for (let k = 0; k <= 80; k++) m = Math.max(m, Math.abs(yCorde(x, (t * k) / 80, geste, T, v)));
  return m;
}

/* ---------- ce qu'il faut savoir : une autre corde, τ = d/v ---------- */
export const SAV = { v: 2.0, d: 0.60, lon: LONG };
SAV.tau = SAV.d / SAV.v;                    // 0,30 s
SAV.fauxDiv = SAV.v / SAV.d;                // 3,3 : v/d
SAV.fauxProd = SAV.d * SAV.v;               // 1,2 : d·v

/* ---------- l'énigme : la main bat plus vite ---------- */
export const SERRE = { N1: 2.0, N2: 4.0, t: 1.0 };
SERRE.T1 = 1 / SERRE.N1; SERRE.T2 = 1 / SERRE.N2;           // 0,50 s ; 0,25 s
SERRE.lam1 = V * SERRE.T1; SERRE.lam2 = V * SERRE.T2;       // 2,0 m ; 1,0 m
SERRE.fauxPlus = SERRE.lam1 * (SERRE.N2 / SERRE.N1);        // 4,0 m : « plus vite, donc plus loin »

/* ---------- la période : une bosse répétée ---------- */
export const MOTIF = { T: T1, bosse: DUREE_BOSSE, tmax: 1.5 };
MOTIF.repos = MOTIF.T - MOTIF.bosse;                        // 0,30 s

/* ---------- la fréquence ---------- */
export const FREQ = { Tms: T1 * 1000 };
FREQ.N = 1000 / FREQ.Tms;                                   // 2,0 Hz
FREQ.fauxMs = 1 / FREQ.Tms;                                 // 0,0020 : la période en ms prise telle quelle
FREQ.fauxSec = FREQ.Tms / 1000;                             // 0,50 : la période en s recopiée comme fréquence

/* ---------- le rythme d'un point ---------- */
export const HERITAGE = { x: 1.2, T: T1 };
HERITAGE.tau = HERITAGE.x / V;                              // 0,30 s

/* ---------- la photo : la longueur d'onde ---------- */
export const PHOTO = { t: 0.75, T: T1, pas: 0.5 };
PHOTO.front = front(PHOTO.t);                               // 3,0 m
PHOTO.cretes = cretes(PHOTO.t, PHOTO.T);                    // 0,50 ; 2,50
PHOTO.lam = PHOTO.cretes[1] - PHOTO.cretes[0];              // 2,0 m
PHOTO.fauxFront = PHOTO.front;                              // 3,0 m : la distance déjà parcourue
PHOTO.fauxDemi = PHOTO.lam / 2;                             // 1,0 m : d'une crête à un creux

/* ---------- une période plus tard ---------- */
export const CRETE = { t0: 0.75, t1: 0.75 + T1, T: T1 };
CRETE.x0 = cretes(CRETE.t0, CRETE.T)[0];                    // 0,50 m : la crête peinte, la plus proche de S
CRETE.x1 = CRETE.x0 + V * (CRETE.t1 - CRETE.t0);            // 2,50 m
CRETE.avance = CRETE.x1 - CRETE.x0;                         // 2,0 m
CRETE.fauxDemi = CRETE.avance / 2;                          // 1,0 m
CRETE.xMk = 1.5;                                            // m : le point marqué d'un trait

/* ---------- la relation, le glisseur ---------- */
export const GLISSE_N = { Ns: [2.0, 4.0, 8.0], t: 1.0 };
GLISSE_N.lams = GLISSE_N.Ns.map((N) => V / N);              // 2,0 ; 1,0 ; 0,50 m

/* ---------- le retard compté en périodes ---------- */
export const RETARD = { x: 3.0, N: 2.0, t: 1.0 };
RETARD.T = 1 / RETARD.N; RETARD.lam = V * RETARD.T;         // 0,50 s ; 2,0 m
RETARD.tau = RETARD.x / V;                                  // 0,75 s
RETARD.enT = RETARD.tau / RETARD.T;                         // 1,5 : le retard en périodes = d/λ
RETARD.fauxSec = RETARD.tau;                                // 0,75 : τ en secondes pris pour un nombre de périodes
RETARD.fauxDivT = RETARD.x / RETARD.T;                      // 6 : d/T au lieu de d/λ

/* ---------- l'état de vibration (SVT) ---------- */
export const PHASE = { T: T1, a: 1.0, b: 2.0, t1: 0.875, t2: 1.125 };
PHASE.lam = V * PHASE.T;                                    // 2,0 m
PHASE.d = PHASE.b - PHASE.a;                                // 1,0 m
PHASE.dLam = PHASE.d / PHASE.lam;                           // 0,5
PHASE.yA1 = yCorde(PHASE.a, PHASE.t1, "sinus", PHASE.T); PHASE.yB1 = yCorde(PHASE.b, PHASE.t1, "sinus", PHASE.T);
PHASE.yA2 = yCorde(PHASE.a, PHASE.t2, "sinus", PHASE.T); PHASE.yB2 = yCorde(PHASE.b, PHASE.t2, "sinus", PHASE.T);
export const PHASEQ = { d: 3.0, lam: PHASE.lam, xA: 0.5, t: 1.0, t2: 1.5 };   // A à 0,50 m, B à 3,50 m ; la photo à 1,0 s, la course jusqu'à 1,5 s
PHASEQ.dLam = PHASEQ.d / PHASEQ.lam;                        // 1,5
PHASEQ.k = Math.floor(PHASEQ.dLam);                         // 1 : d = (2k + 1)·λ/2

/* ---------- figer l'onde ---------- */
export const STROBO = { N: 2.0, ne: 2.0 };

/* ---------- le rappel : une autre corde ---------- */
export const RAPPEL = { v: 8.0, N: 2.0, lon: 10 };
RAPPEL.lam = RAPPEL.v / RAPPEL.N;                           // 4,0 m
RAPPEL.fauxSource = V / RAPPEL.N;                           // 2,0 m : λ de la corde de la figure-clé
RAPPEL.fauxProd = RAPPEL.v * RAPPEL.N;                      // 16 : v·N

/* ---------- la cuve vue de dessus : mesurer λ ---------- */
export const CUVE = { cote: 3.0, n: 5, ech: 2 };            // cote sur la figure (cm), intervalles, 1 cm figure = 2 cm réels
CUVE.ncretes = CUVE.n + 1;                                   // 6 crêtes
CUVE.lamFig = CUVE.cote / CUVE.n;                           // 0,60 cm sur la figure
CUVE.lam = CUVE.lamFig * CUVE.ech;                          // 1,2 cm
CUVE.fauxEch = CUVE.lamFig;                                 // 0,60 : l'échelle oubliée
CUVE.fauxNcr = (CUVE.cote * CUVE.ech) / CUVE.ncretes;     // 1,0 : divisé par le nombre de crêtes

/* ---------- la paroi percée ---------- */
export const PAROI = { lam: 0.50, a: 4.0 };                 // cm : fente-large-pari
PAROI.rapport = PAROI.a / PAROI.lam;                        // 8
export const GLISSE_A = { as: [4.0, 2.0, 1.0, 0.50], lam: 0.50 };
export const MEME = { a: 2.0, lamAvant: 0.50, lamApres: 2.0 };
MEME.rAvant = MEME.a / MEME.lamAvant;                       // 4
MEME.rApres = MEME.a / MEME.lamApres;                       // 1
export const DIFF = { a: 0.50, lam: 2.0 };
DIFF.rapport = DIFF.a / DIFF.lam;                           // 0,25
/** l'enveloppe d'une fente : |sinc(π·a·sin θ/λ)| ; jamais affichée (θ = λ/a est une capacité du chapitre de la lumière) */
export function enveloppe(a, lam, theta) {
  const x = (Math.PI * a * Math.sin(theta)) / lam;
  return Math.abs(x) < 1e-9 ? 1 : Math.abs(Math.sin(x) / x);
}

/* ---------- le montage à ultrasons ---------- */
export const US = { N: 40e3, v: 340, a: 4e-3 };            // Hz, m·s⁻¹, m : la fente du montage (4 mm) n'est pas l'une des trois du document (5, 10, 20 mm)
US.lam = US.v / US.N;                                       // 8,5 mm
US.rapport = US.a / US.lam;                                 // 0,59
US.profil90 = enveloppe(US.a, US.lam, Math.PI / 2);         // ≈ 0,67 : l'amplitude reçue à 90°
export const DOC = { lam: US.lam, as: [5e-3, 10e-3, 20e-3] };   // les trois fentes du document : le profil de la plus étroite n'est pas celui que le montage vient de tracer
DOC.ordre = [1, 2, 0];                                      // (A), (B), (C) : les fentes de 10, 20 et 5 mm, dans un ordre mêlé
DOC.rapports = DOC.as.map((a) => a / DOC.lam);              // 0,59 ; 1,18 ; 2,35

/* ---------- le milieu dispersif ---------- */
export const DISP = { f1: 10, lam1: 2.0e-2, f2: 20, lam2: 1.2e-2 };   // choix d'auteur : valeurs d'exemple d'un milieu imaginé, affichées comme telles (jamais comme des mesures)
DISP.v1 = DISP.f1 * DISP.lam1; DISP.v2 = DISP.f2 * DISP.lam2;         // 0,20 ; 0,24 m·s⁻¹
DISP.lamSiMemeV = DISP.v1 / DISP.f2;                        // 1,0 cm : à 20 Hz si v ne changeait pas

/* ---------- les sujets du bac ---------- */
export const S20 = { v: 0.25, cote: 1.0e-2, n: 2, d: 5e-2, bareme: [0.25, 0.5, 0.5, 0.75] };   // cote en m ; deux intervalles
S20.lam = S20.cote / S20.n;                                 // 0,5 cm
S20.N = S20.v / S20.lam;                                    // 50 Hz
S20.tau = S20.d / S20.v;                                    // 0,2 s
S20.T = 1 / S20.N;                                          // 0,020 s
S20.enT = S20.tau / S20.T;                                  // 10 : τ = 10 T
export const S19 = { N: 20, cote: 1.5e-2, n: 2, bareme: [0.25, 0.5] };   // 2019 N, exercice II, partie 1, questions 2 et 3 ; SM compte n longueurs d'onde (figure du sujet)
S19.lam = S19.cote;                                         // 1,5 cm : la cote joint deux crêtes voisines
S19.v = S19.lam * S19.N;                                    // 0,30 m·s⁻¹
S19.sur = S19.bareme[0] + S19.bareme[1];                    // 0,75
export const S22 = { L: 2.5e-2, T0: 10, max1: 15, max2: 35, amp: 6, tmax: 50, bareme: [0.5, 0.5, 0.5, 0.5] };   // ms, mm
S22.T = S22.max2 - S22.max1;                                // 20 ms
S22.N = 1000 / S22.T;                                       // 50 Hz
S22.tau = S22.T0;                                           // 10 ms : M est immobile jusqu'à 10 ms
S22.v = S22.L / (S22.tau * 1e-3);                           // 2,5 m·s⁻¹
S22.lam = S22.v * (S22.T * 1e-3);                           // 0,050 m
S22.fauxN1 = 1000 / (S22.T / 2);                            // 100 Hz : d'un maximum au minimum
S22.fauxN2 = 1000 / (S22.T * 2);                            // 25 Hz : deux périodes pour une
S22.fauxM = S22.L / 10;                                     // 0,0025 m : 2,5 cm écrits avec un zéro de trop
S22.fauxV = S22.fauxM / (S22.tau * 1e-3);                   // 0,25 : 2,5 cm écrits 0,0025 m
S22.fauxVInv = (S22.tau * 1e-3) / S22.L;                    // 0,4 : τ/L
S22.fauxLamL = S22.L * 100;                                 // 2,5 cm : la distance SM prise pour λ
S22.fauxLamMs = S22.v * (S22.T * 1e-3 * 10);                // 0,5 m : 20 ms écrites 0,2 s

/* ---------- le bilan : trois copies ---------- */
export const COPIE_Q1 = { cote: 2.0, ncretes: 5, lamCm: 0.40 };
COPIE_Q1.n = COPIE_Q1.ncretes - 1;                           // 4 intervalles
COPIE_Q1.lamJuste = COPIE_Q1.cote / COPIE_Q1.n;             // 0,50 cm
COPIE_Q1.lamFaux = COPIE_Q1.cote / COPIE_Q1.ncretes;         // 0,40 cm : la copie

/** deux chiffres significatifs (une durée lue sur l'écran) */
export const ar2 = (x) => Number((x * (1 + 1e-9)).toPrecision(2));
export const ar3 = (x) => Number((x * (1 + 1e-9)).toPrecision(3));

/* ---------- les outils de scène ---------- */
export function outilsOnde(ctx) {
  const O = outilsScene(ctx);
  const { E } = ctx;
  /* la composition d'un texte de scène : les grandeurs τ et λ sont toujours en italique (les autres s'écrivent *x*), et une
     italique suivie d'une espace en reçoit une espace fine de plus (sans quoi la lettre colle au mot suivant) */
  const compose = (str) => String(str).split(/(\*[^*\s][^*]*\*)/).map((part, i) => (i % 2 ? part : part.replace(/(^|[\s·(])([TNvdta])(?= = )/g, "$1*$2*").replace(/[τλ]/g, "*$&*"))).join("")
    .replace(/(\*[^*\s][^*]*\*)(?= )/g, "$1\u200A");
  const fx = (parent, x, y, str, cls, anchor) => O.fx(parent, x, y, compose(str), cls, anchor);
  const setFx = (t, str) => O.setFx(t, compose(str));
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
    const l = line(g, 0, 0, 0, 0, cls, 3.5, { "marker-start": "url(#oparw)", "marker-end": "url(#oparw)" });
    if (cls === "k-a") { l.setAttribute("marker-start", "url(#oparwA)"); l.setAttribute("marker-end", "url(#oparwA)"); }
    const t = lab(g, 0, 0, txt, "op-l " + (cls === "k-a" ? "s-a" : "s-ink"), pos === "droite" ? "start" : "middle", 26);
    return { g, l, t, set(x1, x2, y, tx) { setL(l, x1, y, x2, y); if (pos === "droite") setT(t, x2 + 14, y + 8); else if (pos === "bas") setT(t, (x1 + x2) / 2, y + 34); else setT(t, (x1 + x2) / 2, y - 14); if (tx != null) setFx(t, tx); } };
  }
  return { ...O, fx, setFx, lab, titre, line, setL, setT, pathD, dbl };
}
