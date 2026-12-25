/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Dérivation et étude de fonctions », partie A du chapitre « dérivation et étude de fonctions » :
 * les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur calculée n'est écrite à la main ailleurs (plan : docs/refonte/specs/derivation.md, §9.1).
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, [C] construction de la leçon.
 *  1. [V] Berlin, 16 août 2009, finale du 100 m : les dix chronos au laser (erreur jusqu'à 0,02 s) et la vitesse maximale
 *     mesurée (12,27 m/s, 5 m après les 60 m) : Track & Field News, novembre 2009, p. 6 et 8.
 *     [C] La fonction de vitesse est ajustée sur ces dix chronos : l'écart de position ne dépasse pas 10 cm.
 *  2. [S] Pierre de Fermat, recherche d'un maximum (vers 1636) : docs/bible/01-maths.md l. 286-287.
 *  3. [V] Le train à grande vitesse entre Tanger et Kénitra : Le360, 10 juillet 2018, d'après l'ONCF.
 *  4. [V] Sujets de bac, Sciences expérimentales (PC et SVT), session normale, scans relus le 25 décembre 2026 :
 *     - 2021, problème, questions 8 b) et 8 c) (docs/sujets/maths/fonction-logarithme.md, vérifié)
 *     - 2020, problème, questions 4 a), 4 b) et 5 (docs/sujets/maths/fonction-exponentielle.md, vérifié)
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.2.5-1.2.10, 1.2.12, 1.2.13, 1.2.22)
 * et maths-sm.yaml (1.3.1-1.3.6, 1.3.16).
 */
import { fr, ent, M, NB, outilsScene } from "./exponentielle-outils.js";
export { fr, ent, M, NB, outilsScene };

/** un nombre pour KaTeX : 2{,}5 */
export const TN = (x, d = 2) => fr(x, d).replace(/,/g, "{,}").replace(/\u202f|\u00a0| /g, "\\,").replace("−", "-");
/** une fraction simple (dénominateur jusqu'à 12) ou entier */
export const fracTxt = (x) => {
  if (Number.isInteger(x)) return ent(x);
  for (let d = 2; d <= 12; d++) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) return `${n < 0 ? "−" : ""}${Math.abs(n)}/${d}`;
  }
  return fr(x, 3);
};
export const fracTex = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (let d = 2; d <= 12; d++) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) return `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`;
  }
  return TN(x, 3);
};
/** pas lisibles pour les graduations */
export const NICE = [1, 2, 5];
const PAS = [];
for (let e = -4; e <= 4; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
/** les graduations d'un axe : [{ v, s }], entre trois et neuf */
export function graduations(lo, hi) {
  const span = hi - lo;
  let best = null, bestA = 0;
  for (const s of PAS) {
    const n = span / s, a = Math.min(1, Math.max(0, (n - 3) / 0.6)) * Math.min(1, Math.max(0, (9 - n) / 1.5));
    if (a > bestA) { bestA = a; best = s; }
  }
  const out = [];
  if (best) for (let k = Math.ceil(lo / best - 1e-9), k1 = Math.floor(hi / best + 1e-9); k <= k1; k++) out.push({ v: +(k * best).toPrecision(10), a: 1, s: best });
  return out;
}
export const etiq = (v, s) => (v === 0 ? "0" : fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))));

/* ---------- 1. l'énigme : Berlin, 100 m ---------- */
export const LASER = [1.89, 2.88, 3.78, 4.64, 5.47, 6.29, 7.1, 7.92, 8.75, 9.58]; // de 10 en 10 mètres
export const TF = LASER[9];                                          // 9.58
export const V_LASER = 12.27, D_LASER = 65;
export const VMOY = 100 / TF;                                        // 10.44
/** la vitesse ajustée, v(t) = a − bt − c/(t + e), et la position, sa primitive nulle au départ */
export const MOD = { a: 19.1, b: 0.46, c: 31, e: 1.5 };
const vBrut = (t) => MOD.a - MOD.b * t - MOD.c / (t + MOD.e);
export const T0 = (() => { let lo = 0, hi = 1; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (vBrut(m) < 0) lo = m; else hi = m; } return hi; })(); // 0.13 s
export const vit = (t) => (t <= T0 ? 0 : vBrut(t));
export const pos = (t) => (t <= T0 ? 0 : MOD.a * (t - T0) - (MOD.b * (t * t - T0 * T0)) / 2 - MOD.c * Math.log((t + MOD.e) / (T0 + MOD.e)));
export const acc = (t) => MOD.c / (t + MOD.e) ** 2 - MOD.b;
export const CARRE = MOD.c / MOD.b;                                  // 67.4 = (t + 1,5)²
export const TM = Math.sqrt(CARRE) - MOD.e;                          // 6.71
export const VM = vit(TM), XM = pos(TM);                             // 12.24 ; 65.2
/** le quotient entre 2 s et 2 + h */
export const T_LOUPE = 2;
export const taux = (h, t = T_LOUPE) => (pos(t + h) - pos(t)) / h;
export const MOY = { d0: 30, d1: 50, t0: LASER[2], t1: LASER[4] };
MOY.dt = MOY.t1 - MOY.t0;                                            // 1.69
MOY.v = (MOY.d1 - MOY.d0) / MOY.dt;                                  // 11.8
MOY.faux = MOY.d1 / MOY.t1;                                          // 9.1

/** un autre coureur (question de berlin-calc) : v(t) = a − bt − c/(t + 1), la plus grande vitesse en tm */
export const COUR = { a: 14, b: 0.5, c: 18, q: 36, tm: 5 };
if (COUR.c / COUR.b !== COUR.q || (COUR.tm + 1) ** 2 !== COUR.q) throw new Error("berlin-calc : l'autre coureur");

/**
 * La courbe de vitesse tracée au doigt (valeurs de 0 à 1, une par colonne ; 1 = VMAX m/s), comparée à la vraie. La forme
 * d'abord, l'écart ensuite : { f, t, a, b } ; quand la phrase cite un chiffre, c'est à l'instant t où l'écart est le plus
 * grand dans le sens qu'elle annonce (a : la courbe de l'élève, b : la vraie, en m/s).
 */
export const VMAX = 14;
export function formeTrace(v) {
  const n = v.length - 1, a = (t) => { const x = (n * t) / TF, i = Math.min(n - 1, Math.floor(x)); return VMAX * (v[i] + (v[i + 1] - v[i]) * (x - i)); };
  const D = []; for (let k = 5; k <= 95; k += 2) D.push(k / 10); // des instants à un chiffre : ce qui se lit est ce qui se calcule
  const ec = (t) => a(t) - vit(t), pire = (s, L = D) => { const t = L.reduce((x, y) => (s * ec(y) > s * ec(x) ? y : x)); return { t, a: a(t), b: vit(t) }; };
  const V = v.map((x) => x * VMAX), haut = Math.max(...V), fin = V[n];
  if (haut < 1.5) return { f: "immobile" };
  // des creux : la vitesse redescend nettement, puis remonte nettement
  let creux = 0, m = V[0], c = null;
  for (const x of V) { if (c == null) { if (x > m) m = x; else if (m - x > 1.4) c = x; } else { if (x < c) c = x; else if (x - c > 1.4) { creux++; m = x; c = null; } } }
  if (creux) return { f: creux > 1 ? "vagues" : "repart" };
  if (D.every((t) => Math.abs(ec(t)) < 1.3)) return { f: "juste" };
  if (haut - fin > 2.5 && fin < vit(TF) - 1.3) return fin < 3 ? { f: "arret", t: TF, a: fin, b: vit(TF) } : { f: "freine", t: TF, a: fin, b: vit(TF) };
  if (a(0.5) > 7) return { f: "lance", t: 0.5, a: a(0.5), b: vit(0.5) };
  // l'essentiel est vu (ça monte, puis ça ne change presque plus) : l'écart est au départ, et c'est lui qu'on cite
  if (D.filter((t) => t >= 3).every((t) => Math.abs(ec(t)) < 1.5)) { const h = pire(1), b = pire(-1), q = h.a - h.b > b.b - b.a ? h : b; if (q.t < 3) return { f: "forme", ...q }; }
  // la corde du départ à l'arrivée : une droite s'en écarte peu partout
  const corde = (t) => a(t) - (V[0] + ((fin - V[0]) * t) / TF);
  if (fin > 6 && D.every((t) => Math.abs(corde(t)) < 1.2)) return { f: "droite" };
  if (haut - fin < 0.7 && a(TF / 2) - V[0] < fin - a(TF / 2) && D.some((t) => corde(t) < -1.5) && D.every((t) => corde(t) < 1)) return { f: "tard" };
  const h = pire(1), b = pire(-1);
  return h.a - h.b > b.b - b.a ? { f: "haut", ...h } : { f: "bas", ...b };
}

/* ---------- 2. tangente, non-dérivabilité, règles ---------- */
export const TANG = { a: 3 };
export const fTang = (x) => x * x - 2 * x + 3;
export const fpTang = (x) => 2 * x - 2;
TANG.fa = fTang(TANG.a);                                             // 6
TANG.fpa = fpTang(TANG.a);                                           // 4
TANG.b = TANG.fa - TANG.fpa * TANG.a;                                // −6 : y = 4x − 6
TANG.bSwap = TANG.fpa - TANG.fa * TANG.a;                            // −14 : y = 6x − 14
TANG.bNoA = TANG.fa;                                                 // +6 : y = 4x + 6
export const eqDroite = (m, b) => `y = ${ent(m)}x ${b < 0 ? `− ${ent(-b)}` : `+ ${ent(b)}`}`;

export const ABS = { a: 1, fg: -2, fd: 2 };                         // |x² − 1| en 1
export const PROD = { a: 2, u: (x) => 2 * x + 1, up: () => 2, v: (x) => x * x - 3, vp: (x) => 2 * x };
PROD.rep = PROD.up(PROD.a) * PROD.v(PROD.a) + PROD.u(PROD.a) * PROD.vp(PROD.a); // 22
PROD.uvp = PROD.up(PROD.a) * PROD.vp(PROD.a);                        // 8 (u'v')
PROD.moins = PROD.up(PROD.a) * PROD.v(PROD.a) - PROD.u(PROD.a) * PROD.vp(PROD.a); // −18

export const QUOT = { a: 1, b: 1, c: 1, d: -2, pole: 2 };
QUOT.num = QUOT.a * QUOT.d - QUOT.b * QUOT.c;                        // −3
QUOT.numInv = -QUOT.num;                                             // 3

export const COMP1 = { k: 3, c: -1, n: 4 };
COMP1.coef = COMP1.n * COMP1.k;                                      // 12

export const COMP2 = { c: 3, a: 1 };
COMP2.u = COMP2.a * COMP2.a + COMP2.c;                               // 4
COMP2.sq = Math.sqrt(COMP2.u);                                       // 2
COMP2.up = 2 * COMP2.a;                                              // 2
COMP2.rep = COMP2.up / (2 * COMP2.sq);                               // 1/2
COMP2.sansUp = 1 / (2 * COMP2.sq);                                   // 1/4
COMP2.sans2 = COMP2.up / COMP2.sq;                                   // 1

export const DOMD = { a: 3 };                                        // √(3 − x)

/** le taux d'accroissement calculé : x² en 3 (la figure), puis x² + 5x en 1 (la question) */
export const CAR = { a: 3 };
CAR.fa = CAR.a ** 2;                                                 // 9
CAR.fp = 2 * CAR.a;                                                  // 6
export const TAUX2 = { a: 1, k: 5 };
TAUX2.fa = TAUX2.a ** 2 + TAUX2.k * TAUX2.a;                         // 6
TAUX2.fp = 2 * TAUX2.a + TAUX2.k;                                    // 7
export const lecCarre = (h) => `*h* = ${fr(h, String(h).split(".")[1].length)} : pente = ${fr(((CAR.a + h) ** 2 - CAR.fa) / h, String(h).split(".")[1].length)}`;
export const H_CAR = [0.1, 0.01, 0.001];
/** une pente lue sur une courbe */
export const LUE = { a: 4, x1: 6 };
export const fLue = (x) => 7 - 0.5 * (x - 2) ** 2;
LUE.fa = fLue(LUE.a);                                                // 5
LUE.m = 2 - LUE.a;                                                   // −2
LUE.y1 = LUE.fa + LUE.m * (LUE.x1 - LUE.a);                          // 1

/* ---------- 3. variations, extremums, concavité, optimisation ---------- */
export const CUB = { r1: -1, r2: 1, infl: 0 };
export const fCub = (x) => x ** 3 - 3 * x;
CUB.max = fCub(CUB.r1);                                              // 2
CUB.min = fCub(CUB.r2);                                              // −2
/** la question : le coefficient dominant est négatif */
export const CUN = { r1: 0, r2: 2 };
export const fCun = (x) => 3 * x * x - x ** 3;
CUN.min = fCun(CUN.r1);                                              // 0
CUN.max = fCun(CUN.r2);                                              // 4
/** la concavité : f″(x) = 6x − 12 */
export const CON = { x0: 2, r1: 0, r2: 4 };
export const fCon = (x) => x ** 3 - 6 * x * x;
CON.y0 = fCon(CON.x0);                                               // −16

export const RAP = { k: 2, c: 5, n: 3 };
RAP.coef = RAP.n * RAP.k;                                            // 6

export const INV = { a: -1, b: 1 };
INV.fa = -1 / INV.a;                                                 // 1
INV.fb = -1 / INV.b;                                                 // −1

export const MIN0 = { x0: 2 };
export const fMin0 = (x) => x * x - 4 * x + 5;
MIN0.val = fMin0(MIN0.x0);                                           // 1

export const INEQ = { r1: 0, r2: 3, z2: 2 };
const boite = (L) => { const V = (x) => x * (L - 2 * x) ** 2, b = { L, V, maxX: L / 6, bordX: L / 2, milX: L / 4 }; b.maxV = V(b.maxX); b.milV = V(b.milX); return b; };
export const BOITE = boite(12);                                      // pliée à la main : 2 cm, 128 cm³
export const BOITE2 = boite(18);                                     // la question : 3 cm, 432 cm³ ; 4,5 cm donne 364,5 cm³

/* ---------- 4. branches infinies, Fermat, bac, bilan ---------- */
export const BR2 = { xs: [4, 25, 100] };
BR2.ecarts = BR2.xs.map((x) => Math.sqrt(x));                        // [2, 5, 10]
export const RAT = { pole: 1 };
export const LOIN = { m: 0.5, b: 1, k: 3 };                          // x/2 + 1 + 3/x, vue de loin
export const fLoin = (x) => LOIN.m * x + LOIN.b + LOIN.k / x;

export const BAC21 = { fg: 3 };
export const BAC20 = { x0: 2 };
export const fBac20 = (x) => -x + 2.5 - 0.5 * Math.exp(x - 2) * (Math.exp(x - 2) - 4);
export const fBac19 = (x) => (x > 0 ? x + 0.5 - Math.log(x) + 0.5 * Math.log(x) ** 2 : NaN); // point d'inflexion (e² ; e² + 1/2)
if (Math.abs(fBac19(Math.E ** 2) - Math.E ** 2 - 0.5) > 1e-9) throw new Error("bac 2019");
BAC20.y0 = fBac20(BAC20.x0);                                         // 2

export const Q1 = { n: 3, k: 2 };
Q1.coef = Q1.n * Q1.k;                                               // 6
export const Q2 = { a: 1 };
export const Q3 = { a: 2 };

/* ---------- 5. les fonctions de la scène `der` ---------- */
export const FN = {
  carre: (x) => x * x,
  lue: fLue,
  tang: fTang,
  abs: (x) => Math.abs(x * x - 1),
  rac: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
  prod: (x) => (2 * x + 1) * (x * x - 3),
  quot: (x) => (x + 1) / (x - 2),
  comp1: (x) => (3 * x - 1) ** 4,
  comp2: (x) => Math.sqrt(x * x + COMP2.c),
  domd: (x) => (x <= DOMD.a ? Math.sqrt(DOMD.a - x) : NaN),
  cun: fCun,
  con: fCon,
  x3: (x) => x ** 3,
  inv: (x) => -1 / x,
  min0: fMin0,
  ineqF: (x) => x * x - 2 * x,
  ineqG: (x) => x,
  x4: (x) => x ** 4,
  boite: BOITE2.V,
  br1a: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
  br1b: (x) => x * x,
  br2: (x) => (x >= 0 ? x + Math.sqrt(x) : NaN),
  rat: (x) => x + 1 / (x - 1),
  bac21g: (x) => x ** 3 + 3 * x,
  bac21d: (x) => (x > 0 ? 2 * x * Math.log(x) - 2 * x : NaN),
  bac20f: fBac20,
  bac19f: fBac19,
};

export const FIG = {
  carre: { fen: () => ({ x0: 0, x1: 5, y0: 0, y1: 22 }) },
  lue: { fen: () => ({ x0: 0, x1: 7, y0: 0, y1: 8 }) },
  tang: { fen: () => ({ x0: -0.5, x1: 5, y0: -2, y1: 14 }) },
  abs: { fen: () => ({ x0: -0.4, x1: 2.2, y0: -0.4, y1: 3 }) },
  rac: { fen: () => ({ x0: -0.5, x1: 4.5, y0: -0.4, y1: 2.5 }) },
  prod: { fen: () => ({ x0: -2.2, x1: 3, y0: -12, y1: 28 }) },
  quot: { fen: () => ({ x0: -3, x1: 7, y0: -8, y1: 10 }) },
  comp1: { fen: () => ({ x0: -0.8, x1: 1.5, y0: -2.5, y1: 14 }) },
  comp2: { fen: () => ({ x0: -2.5, x1: 3.5, y0: 0, y1: 4.5 }) },
  domd: { fen: () => ({ x0: -2.5, x1: 4.5, y0: -0.4, y1: 2.8 }) },
  rap: { fen: () => ({ x0: -2, x1: 2, y0: -4, y1: 4 }) },
  cun: { fen: () => ({ x0: -1.6, x1: 3.6, y0: -4, y1: 7 }) },
  con: { fen: () => ({ x0: -2.2, x1: 6.6, y0: -38, y1: 14 }) },
  x3: { fen: () => ({ x0: -2, x1: 2, y0: -4, y1: 4 }) },
  inv: { fen: () => ({ x0: -3.5, x1: 3.5, y0: -4, y1: 4 }) },
  min0: { fen: () => ({ x0: -1, x1: 5, y0: -1, y1: 10 }) },
  ineq: { fen: () => ({ x0: -1.2, x1: 4.2, y0: -2, y1: 6 }) },
  x4: { fen: () => ({ x0: -1.8, x1: 1.8, y0: -1, y1: 6 }) },
  boite: { fen: () => ({ x0: 0, x1: 9.6, y0: 0, y1: 500 }) },
  br1: { fen: () => ({ x0: 0, x1: 10, y0: 0, y1: 12 }) },
  br2: { fen: () => ({ x0: 0, x1: 105, y0: 0, y1: 120 }) },
  rat: { fen: () => ({ x0: -3, x1: 5, y0: -5, y1: 7 }) },
  bac21h: { fen: () => ({ x0: -1.2, x1: 2, y0: -4.5, y1: 1.5 }) },
  bac20f: { fen: () => ({ x0: -0.5, x1: 4.2, y0: -4, y1: 6 }) },
  bac19f: { fen: () => ({ x0: 0, x1: 14, y0: 0, y1: 18 }) },
};
