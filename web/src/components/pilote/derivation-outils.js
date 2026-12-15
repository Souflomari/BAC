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
 *  1. [C] La bille sur la rampe d(t) = t² (énigme) : situation modèle.
 *  2. [S] Pierre de Fermat, méthode d'adégalité (vers 1636) : docs/bible/01-maths.md l. 286-287.
 *     Le choix a = 10 est [C], annoncé comme exemple de la leçon.
 *  3. [V] Sujets de bac, Sciences expérimentales (PC et SVT), session normale :
 *     - 2021, problème, questions 8 b) et 8 c) (docs/sujets/maths/fonction-logarithme.md, vérifié)
 *     - 2020, problème, questions 4 a), 4 b) et 5 (docs/sujets/maths/fonction-exponentielle.md, vérifié)
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.2.5-1.2.10, 1.2.12, 1.2.13, 1.2.22)
 * et maths-sm.yaml (1.3.1-1.3.6, 1.3.16).
 */
import { fr, ent, M, NB, outilsScene } from "./exponentielle-outils";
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

/* ---------- 1. l'énigme : la bille sur la rampe ---------- */
export const BILLE = { t0: 2, t1: 3 };
export const D = (t) => t * t;
export const D_DER = (t) => 2 * t;
export const D0 = D(BILLE.t0);                                       // 4
export const D1 = D(BILLE.t1);                                       // 9
export const V_MOY = (D1 - D0) / (BILLE.t1 - BILLE.t0);              // 5
export const V_INST = D_DER(BILLE.t0);                               // 4
export const TAUX_BILLE = (h) => (D(BILLE.t0 + h) - D0) / h;         // 4 + h
export const CRANS_H = [1, 0.5, 0.1, 0.01, 0.001];
export const H_FIN = CRANS_H[CRANS_H.length - 1];                    // 0.001
export const H_PARI = [0.1, 0.01, 0.001];
const decH = (h) => (h >= 1 ? 0 : String(h).split(".")[1].length);
// le cran de CRANS_H le plus proche : la lecture ne montre jamais un h interpolé en route
const cranH = (h) => CRANS_H.reduce((m, v) => (Math.abs(v - h) < Math.abs(m - h) ? v : m), CRANS_H[0]);
export const lecBille = (h) => `*h* = ${fr(h, decH(h))} s : pente = ${fr(TAUX_BILLE(h), decH(h))} m/s`;
export const lecCur = (h0) => {
  const h = cranH(h0);
  return [
    `*h* = ${fr(h, decH(h))} s : pente = ${fr(TAUX_BILLE(h), decH(h))} m/s`,
    `écart à ${V_INST} : ${fr(TAUX_BILLE(h) - V_INST, decH(h))} m/s`,
  ];
};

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

export const ABS = { a: 2, fg: -1, fd: 1 };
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

export const DOMD = { a: 1 };

/* ---------- 3. variations, extremums, concavité, optimisation ---------- */
export const CUB = { r1: -1, r2: 1, infl: 0 };
export const fCub = (x) => x ** 3 - 3 * x;
CUB.max = fCub(CUB.r1);                                              // 2
CUB.min = fCub(CUB.r2);                                              // −2

export const RAP = { k: 2, c: 5, n: 3 };
RAP.coef = RAP.n * RAP.k;                                            // 6

export const INV = { a: -1, b: 1 };
INV.fa = -1 / INV.a;                                                 // 1
INV.fb = -1 / INV.b;                                                 // −1

export const MIN0 = { x0: 2 };
export const fMin0 = (x) => x * x - 4 * x + 5;
MIN0.val = fMin0(MIN0.x0);                                           // 1

export const INEQ = { r1: 0, r2: 3, z2: 2 };
export const BOITE = { L: 12 };
export const fBoite = (x) => x * (BOITE.L - 2 * x) ** 2;
BOITE.maxX = BOITE.L / 6;                                            // 2
BOITE.bordX = BOITE.L / 2;                                           // 6
BOITE.milX = BOITE.L / 4;                                            // 3
BOITE.maxV = fBoite(BOITE.maxX);                                     // 128
BOITE.milV = fBoite(BOITE.milX);                                     // 108

/* ---------- 4. branches infinies, Fermat, bac, bilan ---------- */
export const BR2 = { xs: [4, 25, 100] };
BR2.ecarts = BR2.xs.map((x) => Math.sqrt(x));                        // [2, 5, 10]
export const RAT = { pole: 1 };
export const FERMAT = { a: 10 };
FERMAT.x = FERMAT.a / 2;                                             // 5

export const BAC21 = { fg: 3 };
export const BAC20 = { x0: 2 };
export const fBac20 = (x) => -x + 2.5 - 0.5 * Math.exp(x - 2) * (Math.exp(x - 2) - 4);
BAC20.y0 = fBac20(BAC20.x0);                                         // 2

export const Q1 = { n: 3, k: 2 };
Q1.coef = Q1.n * Q1.k;                                               // 6
export const Q2 = { a: 1 };
export const Q3 = { a: 2 };

/* ---------- 5. les fonctions de la scène `der` ---------- */
export const FN = {
  bille: D,
  tang: fTang,
  abs: (x) => Math.abs(x - ABS.a),
  rac: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
  prod: (x) => (2 * x + 1) * (x * x - 3),
  quot: (x) => (x + 1) / (x - 2),
  comp1: (x) => (3 * x - 1) ** 4,
  comp2: (x) => Math.sqrt(x * x + COMP2.c),
  domd: (x) => (x >= DOMD.a ? Math.sqrt(x - DOMD.a) : NaN),
  cub: fCub,
  x3: (x) => x ** 3,
  inv: (x) => -1 / x,
  min0: fMin0,
  ineqF: (x) => x * x - 2 * x,
  ineqG: (x) => x,
  x4: (x) => x ** 4,
  boite: fBoite,
  br1a: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
  br1b: (x) => x * x,
  br2: (x) => (x >= 0 ? x + Math.sqrt(x) : NaN),
  rat: (x) => x + 1 / (x - 1),
  bac21g: (x) => x ** 3 + 3 * x,
  bac21d: (x) => (x > 0 ? 2 * x * Math.log(x) - 2 * x : NaN),
  bac20f: fBac20,
};

export const FIG = {
  bille: { fen: () => ({ x0: 0, x1: 3.5, y0: 0, y1: 12 }) },
  tang: { fen: () => ({ x0: -0.5, x1: 5, y0: -2, y1: 14 }) },
  abs: { fen: () => ({ x0: -1, x1: 5, y0: -0.5, y1: 4 }) },
  rac: { fen: () => ({ x0: -0.5, x1: 4.5, y0: -0.4, y1: 2.5 }) },
  prod: { fen: () => ({ x0: -2.2, x1: 3, y0: -12, y1: 28 }) },
  quot: { fen: () => ({ x0: -3, x1: 7, y0: -8, y1: 10 }) },
  comp1: { fen: () => ({ x0: -0.8, x1: 1.5, y0: -2.5, y1: 14 }) },
  comp2: { fen: () => ({ x0: -2.5, x1: 3.5, y0: 0, y1: 4.5 }) },
  domd: { fen: () => ({ x0: -0.5, x1: 5.5, y0: -0.4, y1: 2.6 }) },
  rap: { fen: () => ({ x0: -2, x1: 2, y0: -4, y1: 4 }) },
  cub: { fen: () => ({ x0: -2.4, x1: 2.4, y0: -4, y1: 4 }) },
  x3: { fen: () => ({ x0: -2, x1: 2, y0: -4, y1: 4 }) },
  inv: { fen: () => ({ x0: -3.5, x1: 3.5, y0: -4, y1: 4 }) },
  min0: { fen: () => ({ x0: -1, x1: 5, y0: -1, y1: 10 }) },
  ineq: { fen: () => ({ x0: -1.2, x1: 4.2, y0: -2, y1: 6 }) },
  x4: { fen: () => ({ x0: -1.8, x1: 1.8, y0: -1, y1: 6 }) },
  boite: { fen: () => ({ x0: 0, x1: 6.4, y0: 0, y1: 150 }) },
  br1: { fen: () => ({ x0: 0, x1: 10, y0: 0, y1: 12 }) },
  br2: { fen: () => ({ x0: 0, x1: 105, y0: 0, y1: 120 }) },
  rat: { fen: () => ({ x0: -3, x1: 5, y0: -5, y1: 7 }) },
  bac21h: { fen: () => ({ x0: -1.2, x1: 2, y0: -4.5, y1: 1.5 }) },
  bac20f: { fen: () => ({ x0: -0.5, x1: 4.2, y0: -4, y1: 6 }) },
};
