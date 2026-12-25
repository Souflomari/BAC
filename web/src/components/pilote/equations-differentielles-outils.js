/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Équations différentielles » : les outils et les données.
 *
 * Aucun nombre calculé n'est écrit à la main ailleurs : tout sort d'un calcul de ce fichier
 * (plan d'auteur : docs/refonte/specs/equations-differentielles.md, §9.1).
 *
 * SOURCES — [V] vérifié, [S] source secondaire, [C] construction de la leçon.
 *  1. [C] La tasse de café T(t) = 70 e^{−0,1t} + 20 (énigme) : situation modèle.
 *  2. [S] Isaac Newton (1701), loi du refroidissement : docs/bible/01-maths.md l. 487.
 *  3. [V] Sujet de bac SExp 2022, session normale (NS 22F), Exercice 4, questions 2 a) et 2 b) :
 *     docs/sujets/maths/equations-differentielles.md (statut vérifié).
 * Capacités du cadre 2025 : maths-sexp 1.2.23, 1.2.24 ; maths-sm 1.3.18, 1.3.19, 1.3.20.
 */
import { fr, ent, M, NB, outilsScene } from "./exponentielle-outils";
export { fr, ent, M, NB, outilsScene };

export const NICE = [1, 2, 5];
export const fracTxt = (x) => {
  if (Number.isInteger(x)) return ent(x);
  for (let d = 2; d <= 12; d++) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) return `${n < 0 ? "−" : ""}${Math.abs(n)}/${d}`;
  }
  return fr(x, 2);
};

/* ---------- 1. l'énigme : la tasse de café ---------- */
export const CAFE = { t0: 90, ta: 20, k: 0.1 };
export const T_CAFE = (t) => (CAFE.t0 - CAFE.ta) * Math.exp(-CAFE.k * t) + CAFE.ta;
export const CAFE_C = CAFE.t0 - CAFE.ta;                             // 70
export const CAFE_B = CAFE.k * CAFE.ta;                              // 2
export const T5 = Math.round(T_CAFE(5) * 10) / 10;                   // 62,5
export const T10 = Math.round(T_CAFE(10) * 10) / 10;                 // 45,8
export const T20 = Math.round(T_CAFE(20) * 10) / 10;                 // 29,5
export const CHUTE_5 = Math.round((CAFE.t0 - T5) * 10) / 10;         // 27,5
export const VIT_0_5 = CHUTE_5 / 5;                                  // 5,5
export const VIT_FAUX_T5 = T5 / 5;                                   // 12,5
export const VIT_5_10 = Math.round(((T5 - T10) / 5) * 10) / 10;      // 3,3

/* ---------- 2. champ des pentes : y' = -0,5 y + 2 ---------- */
export const CHAMP = { a: -0.5, b: 2 };
CHAMP.palier = -CHAMP.b / CHAMP.a;                                   // 4
export const CRANS_Y0 = [0, 2, 4, 6, 8];
export const Y0_FIN = CRANS_Y0[CRANS_Y0.length - 1];                 // 8
export const champSol = (x, y0) => (y0 - CHAMP.palier) * Math.exp(CHAMP.a * x) + CHAMP.palier;
export const champPente = (y) => CHAMP.a * y + CHAMP.b;

/* ---------- 3. 1er ordre ---------- */
export const AYB = { a: -3, b: 12, y0: 5 };
AYB.palier = -AYB.b / AYB.a;                                         // 4
AYB.palierFauxSgn = AYB.b / AYB.a;                                   // −4
AYB.c = AYB.y0 - AYB.palier;                                         // 1
AYB.cSomme = AYB.y0 + AYB.palier;                                    // 9

export const AYB2 = { a: 2, b: -6 };
AYB2.palier = -AYB2.b / AYB2.a;                                      // 3
AYB2.palierFauxSgn = AYB2.b / AYB2.a;                                // −3

export const CIX0 = { a: 3, x0: 2, y0: 5 };

// la copie fautive du bilan (q1) : une équation à elle, différente de celles de la leçon
export const Q1 = { a: -2, b: 6 };
Q1.palier = -Q1.b / Q1.a;                                            // 3
Q1.palierFauxSgn = Q1.b / Q1.a;                                      // −3

export const RAP = { a: -2, b: 10, y0: 8 };
RAP.palier = -RAP.b / RAP.a;                                         // 5
RAP.c = RAP.y0 - RAP.palier;                                         // 3

/* ---------- 4. 2nd ordre ---------- */
export const OSC = { A: 2, om: 2 };                                  // y'' = -4y : 2 cos 2x
export const OSC9 = { om2: 9, om: 3, A: 2 };
export const OSC16 = { om2: 16, om: 4, y0: 3, yp0: 8 };
OSC16.A = OSC16.y0;                                                  // 3
OSC16.B = OSC16.yp0 / OSC16.om;                                      // 2

export const DPOS = { a: -3, b: 2, r1: 1, r2: 2, y0: 1, yp0: 0 };
// A + B = y0 ; r1*A + r2*B = yp0 => B = (yp0 - r1*y0)/(r2 - r1), A = y0 - B
DPOS.B = (DPOS.yp0 - DPOS.r1 * DPOS.y0) / (DPOS.r2 - DPOS.r1);       // −1
DPOS.A = DPOS.y0 - DPOS.B;                                           // 2

export const DNUL = { a: 6, b: 9, r0: -3, y0: 1, yp0: -1 };
// B = y0, A + r0*B = yp0 => A = yp0 - r0*B
DNUL.B = DNUL.y0;                                                    // 1
DNUL.A = DNUL.yp0 - DNUL.r0 * DNUL.B;                                // 2
DNUL.A_Sgn = DNUL.yp0 + DNUL.r0 * DNUL.B;                            // −4

// y(0) = 3, y'(0) = 9 : les trois valeurs de B sont des entiers (5, 3, 1), pas un entier face à deux fractions
export const DNEG = { a: 4, b: 13, alpha: -2, beta: 3, y0: 3, yp0: 9 };
DNEG.A = DNEG.y0;                                                    // 3
DNEG.B = (DNEG.yp0 - DNEG.alpha * DNEG.A) / DNEG.beta;               // 5
DNEG.B_SansAlpha = DNEG.yp0 / DNEG.beta;                             // 3
DNEG.B_Sgn = (DNEG.yp0 + DNEG.alpha * DNEG.A) / DNEG.beta;           // 1

/* ---------- 5. SM (1.3.20), bac et bilan ---------- */
export const SM1 = { a: 2, c: 4 };                                   // y' - a y = c x, z = y + p x + q
SM1.p = SM1.c / SM1.a;                                               // 2
SM1.q = SM1.p / SM1.a;                                               // 1
export const SM2 = { k: 2, rhs: 4, A: 1, B: -0.5 };
SM2.y0 = SM2.A + SM2.B + SM2.k;                                      // 2,5
export const BAC22 = { r0: 1, y0: 1, yp0: 2 };
BAC22.B = BAC22.y0;                                                  // 1
BAC22.A = BAC22.yp0 - BAC22.r0 * BAC22.B;                            // 1

// variation « type bac » (pas un sujet cité) : y'' − 4y' + 13y = 0, r = 2 ± 3i ; y(0) = 3 et y'(0) = 9 : les trois valeurs
// de B sont des entiers (1, 3, 5), pas un entier face à deux fractions
export const BAC2 = { a: -4, b: 13, alpha: 2, beta: 3, y0: 3, yp0: 9 };
BAC2.delta = BAC2.a ** 2 - 4 * BAC2.b;                               // −36
BAC2.rd = Math.sqrt(-BAC2.delta);                                    // 6 : r = (4 ± 6i)/2
BAC2.A = BAC2.y0;                                                    // 3
BAC2.B = (BAC2.yp0 - BAC2.alpha * BAC2.A) / BAC2.beta;               // 1
BAC2.B_SansAlpha = BAC2.yp0 / BAC2.beta;                             // 3
BAC2.B_Sgn = (BAC2.yp0 + BAC2.alpha * BAC2.A) / BAC2.beta;           // 5

// les deux copies fautives du bilan (q2, q3) : leurs nombres sont à elles, pas ceux d'une étape
export const Q2 = { a: 4, b: 4 };                                    // y'' + 4y' + 4y = 0
Q2.r0 = -Q2.a / 2;                                                   // −2
export const Q3 = { alpha: -1, beta: 2 };                            // r = −1 ± 2i

/* ---------- 6. fonctions et fenêtres de la scène `ed` ---------- */
export const RC_E = 6;
export const FN = {
  cafe: T_CAFE,
  ay: (c) => (x) => c * Math.exp(2 * x),
  ay3: (c) => (x) => c * Math.exp(3 * x),
  aym: (c) => (x) => c * Math.exp(-2 * x),
  ayb: (c) => (x) => c * Math.exp(-3 * x) + AYB.palier,
  ayb2: (c) => (x) => c * Math.exp(2 * x) + AYB2.palier,
  cix0: (x) => CIX0.y0 * Math.exp(CIX0.a * (x - CIX0.x0)),
  rap: (c) => (x) => c * Math.exp(RAP.a * x) + RAP.palier,
  rc: (t) => RC_E * (1 - Math.exp(-t)),
  bille: (t) => 1 - Math.exp(-t),                                      // bac PC 2012 : v_G en unités de B/A, t en unités de τ
  osc: (x) => OSC.A * Math.cos(OSC.om * x),
  osc9: (x) => OSC9.A * Math.cos(OSC9.om * x),
  osc16: (x) => OSC16.A * Math.cos(OSC16.om * x) + OSC16.B * Math.sin(OSC16.om * x),
  dpos: (x) => DPOS.A * Math.exp(x) + DPOS.B * Math.exp(2 * x),
  dnulFaux: (x) => Math.exp(-3 * x),
  dnul: (x) => (DNUL.A * x + DNUL.B) * Math.exp(-3 * x),
  dneg: (x) => Math.exp(-2 * x) * (DNEG.A * Math.cos(3 * x) + DNEG.B * Math.sin(3 * x)),
  dneg0: (x) => Math.exp(DNEG.alpha * x) * Math.cos(DNEG.beta * x),
  dneg0EnvP: (x) => Math.exp(DNEG.alpha * x),
  dneg0EnvM: (x) => -Math.exp(DNEG.alpha * x),
  dnegEnvP: (x) => Math.sqrt(DNEG.A ** 2 + DNEG.B ** 2) * Math.exp(-2 * x),
  dnegEnvM: (x) => -Math.sqrt(DNEG.A ** 2 + DNEG.B ** 2) * Math.exp(-2 * x),
  sm1: (x) => Math.exp(SM1.a * x) - SM1.p * x - SM1.q,
  sm2: (x) => SM2.A * Math.exp(x) + SM2.B * Math.exp(2 * x) + SM2.k,
  bac22: (x) => (BAC22.A * x + BAC22.B) * Math.exp(BAC22.r0 * x),
  bac2: (x) => Math.exp(BAC2.alpha * x) * (BAC2.A * Math.cos(BAC2.beta * x) + BAC2.B * Math.sin(BAC2.beta * x)),
};

export const FIG = {
  cafe: { fen: () => ({ x0: 0, x1: 25, y0: 0, y1: 100 }) },
  champ: { fen: () => ({ x0: 0, x1: 6, y0: 0, y1: 9 }) },
  ay: { fen: () => ({ x0: -1.5, x1: 1.5, y0: -6, y1: 8 }) },
  ay3: { fen: () => ({ x0: -1.2, x1: 1.2, y0: -6, y1: 8 }) },
  aym: { fen: () => ({ x0: -0.5, x1: 2.5, y0: -4, y1: 6 }) },
  ayb: { fen: () => ({ x0: 0, x1: 2, y0: 0, y1: 10 }) },
  ayb1: { fen: () => ({ x0: 0, x1: 2, y0: 0, y1: 10 }) },
  rap: { fen: () => ({ x0: 0, x1: 2.5, y0: 0, y1: 10 }) },
  ayb2: { fen: () => ({ x0: -1.5, x1: 1.2, y0: -2, y1: 10 }) },
  cix0: { fen: () => ({ x0: 0, x1: 2.5, y0: 0, y1: 12 }) },
  rc: { fen: () => ({ x0: 0, x1: 5, y0: 0, y1: 7.5 }) },
  bille: { fen: () => ({ x0: 0, x1: 4.9, y0: 0, y1: 1.19 }) },
  osc: { fen: () => ({ x0: 0, x1: 6.5, y0: -3, y1: 3 }) },
  osc9: { fen: () => ({ x0: 0, x1: 4.5, y0: -3, y1: 3 }) },
  osc16: { fen: () => ({ x0: 0, x1: 3.5, y0: -4.5, y1: 4.5 }) },
  dpos: { fen: () => ({ x0: -1, x1: 1.2, y0: -4, y1: 3 }) },
  dnul: { fen: () => ({ x0: 0, x1: 2, y0: -1, y1: 2.5 }) },
  dneg: { fen: () => ({ x0: 0, x1: 2.5, y0: -2, y1: 5 }) },
  dneg0: { fen: () => ({ x0: 0, x1: 2.5, y0: -2.5, y1: 3 }) },
  sm1: { fen: () => ({ x0: -1, x1: 1.2, y0: -2, y1: 6 }) },
  sm2: { fen: () => ({ x0: -1.2, x1: 1.2, y0: -1, y1: 6 }) },
  bac22: { fen: () => ({ x0: -2, x1: 1.2, y0: -1, y1: 6 }) },
  bac2: { fen: () => ({ x0: -0.4, x1: 0.8, y0: -10, y1: 7 }) },
};
