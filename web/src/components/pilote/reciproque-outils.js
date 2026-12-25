/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Fonction réciproque, Rolle et accroissements finis » : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur calculée n'est écrite à la main ailleurs (plan : docs/refonte/specs/reciproque.md, §9.1).
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, [C] construction de la leçon.
 *  1. [C] L'énigme du réservoir cubique (V = c³) : situation modèle, annoncée comme telle.
 *  2. [V] Sujets de bac, Sciences expérimentales (PC et SVT), sessions normales :
 *     - 2020, problème, questions 8 a), b), c) (docs/sujets/maths/fonction-exponentielle.md, vérifié) ;
 *     - 2021, problème, questions 7 a), b) (docs/sujets/maths/fonction-logarithme.md, vérifié) ;
 *     - 2024, problème, partie II, questions 5 a), b) (même fichier, vérifié).
 *  3. [V] Sujets de bac, Sciences mathématiques (SM), sessions normales : 2019, exercice 4, partie I,
 *     questions 3 a), b), c) (docs/sujets/maths/fonction-exponentielle.md, vérifié) ; 2024, exercice 1,
 *     question 8 (docs/sujets/_incoming/maths-sm-2024-n.md, vérifié, non converti).
 *  4. [S] Michel Rolle, 1691, Paris : entre deux racines d'un polynôme, une racine du polynôme dérivé.
 *     J. Itard, « Rolle, Michel », Complete Dictionary of Scientific Biography (Scribner's, 2008), lu le
 *     2026-12-11. Le mot « cascade » n'est pas affiché (l'imprimé de 1691 n'est pas lu).
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.2.11) et maths-sm.yaml (1.2.6, 1.2.7,
 * 1.3.7, 1.3.17).
 */
import { fr, ent, M, NB, outilsScene, TN, fracTxt, fracTex, NICE } from "./derivation-outils";
export { fr, ent, M, NB, outilsScene, TN, fracTxt, fracTex, NICE };

/** une fraction simple (dénominateur jusqu'à 64) ou un entier : −1/16 */
export const fracBig = (x) => {
  if (Number.isInteger(x)) return ent(x);
  for (let d = 2; d <= 64; d++) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) return `${n < 0 ? "−" : ""}${Math.abs(n)}/${d}`;
  }
  return fr(x, 3);
};
/** « 1/12 » : l'inverse d'un entier, en texte et en TeX */
export const inv = (n) => `1/${ent(n)}`;
export const invTex = (n) => `\\dfrac{1}{${ent(n)}}`;
/** un intervalle fermé de deux entiers : [0 ; 3] */
export const iv = (a, b) => `[${ent(a)} ; ${ent(b)}]`;
/** (a ; b) */
export const pt2 = (a, b) => `(${typeof a === "string" ? a : ent(a)} ; ${typeof b === "string" ? b : ent(b)})`;
/** la racine d'une fonction croissante sur [a, b] par dichotomie (f(a) < 0 < f(b) ou l'inverse) */
export function racine(g, a, b) {
  let lo = a, hi = b;
  const sa = Math.sign(g(a));
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === sa) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

/* ---------- 0. ce qu'il faut savoir ---------- */
export const SAV = { a: 2, b: 3 };                                   // y = 2x + 3 ⇔ x = (y − 3)/2
SAV.bonne = `x = (y − ${SAV.b})/${SAV.a}`;
SAV.signe = `x = (y + ${SAV.b})/${SAV.a}`;                           // S-1
SAV.ech = `x = ${SAV.a}y + ${SAV.b}`;                                // +ech

/* ---------- 1. l'énigme : le réservoir cubique ---------- */
export const CUBE = { V0: 8, V1: 9 };
export const cote = (V) => Math.cbrt(V);
export const fCube = (c) => c ** 3;
CUBE.c0 = cote(CUBE.V0);                                             // 2 dm
CUBE.c1 = cote(CUBE.V1);                                             // 2,0801 dm
CUBE.mm = Math.round((CUBE.c1 - CUBE.c0) * 100);                     // 8 mm (1 dm = 100 mm)
CUBE.propCm = ((CUBE.V1 / CUBE.V0) * CUBE.c0 - CUBE.c0) * 10;        // +prop : le côté grandit d'un huitième, soit 2,5 cm
CUBE.linDm = CUBE.V1 - CUBE.V0;                                      // +lin : 1 L de plus, 1 dm de plus
export const CRANS_V = [1, 2, 4, 6, 9];
export const lecV = (V) => `*V* = ${ent(V)} L : *c* ≈ ${fr(cote(V), 2)} dm`;
CUBE.fp0 = 3 * CUBE.c0 ** 2;                                         // f′(2) = 12
CUBE.fpV = 3 * CUBE.V0 ** 2;                                         // f′(8) = 192 (le leurre B-fb)
CUBE.pente = 1 / CUBE.fp0;                                           // (f⁻¹)′(8) = 1/12
CUBE.penteMm = Math.round((100 * 1) / CUBE.fp0);                     // 1 L de plus ≈ 1/12 dm ≈ 8 mm

/* ---------- 2. un seul antécédent ---------- */
export const PARAB = { a: 2, lo: -3, hi: 3, bon: [0, 3], bRestr: [-1, 3], ant: [-2, 2] };
PARAB.v = PARAB.a ** 2;                                              // 4
PARAB.un = 1;                                                        // la valeur 1, deux antécédents ±1
export const fParab = (x) => x * x;
export const REX = { y: 5 };                                         // r(5) : x = 2
export const fR = (x) => x * x + 1;
REX.x = Math.sqrt(REX.y - 1);                                        // 2
REX.den = fR(REX.y);                                                 // 26 : le leurre 1/(5² + 1)
export const G = { a: 1, b: 3 };
export const fG = (x) => (x + 1) / (x - 1);
G.gb = fG(G.b);                                                      // g(3) = 2

/* ---------- 3. la courbe de f⁻¹ ---------- */
export const PREF = { a: -2 };
PREF.b = PREF.a ** 3;                                                // −8
export const H2 = { c: 2 };
export const fH = (x) => H2.c - 1 / x;
export const K3 = { a: 2, v: 1 };
export const fK = (x) => (x - 1) ** 3 + 1;
export const fKp = (x) => 3 * (x - 1) ** 2;
K3.fa = fK(K3.a);                                                    // 2
K3.m = fKp(K3.a);                                                    // 3
K3.fv = fK(K3.v);                                                    // 1
K3.mv = fKp(K3.v);                                                   // 0
export const RAP = { a: 0, b: 2, c: 3, m: 2 };                       // f(x) = c − m x
export const fRap = (x) => RAP.c - RAP.m * x;
RAP.fa = fRap(RAP.a); RAP.fb = fRap(RAP.b);                          // 3 et −1

/* ---------- 4. le bac 2020, 2021, 2024 ---------- */
export const LN3 = Math.log(3);
export const F20 = (x) => -x + 2.5 - 0.5 * Math.exp(x - 2) * (Math.exp(x - 2) - 4);
export const F20p = (x) => -((Math.exp(x - 2) - 1) ** 2);
export const B20 = { a: 2 + LN3, b: 2 - LN3 };
B20.fa = F20(B20.a);                                                 // 2 − ln 3
B20.fp = F20p(B20.a);                                                // −4
B20.pente = 1 / B20.fp;                                              // −1/4
B20.fpMauvais = F20p(B20.b);                                         // −4/9 (leurre B-fb)
B20.penteMauvais = 1 / B20.fpMauvais;                                // −9/4
B20.fpSigne = -B20.fp;                                               // +4 (leurre S-1)
B20.penteSigne = 1 / B20.fpSigne;                                    // 1/4
B20.eln3 = Math.exp(LN3);                                            // 3
/** le bac 2022 N, problème, question 7 : f(x) = x(e^{x/2} − 1)², f(ln 4) = ln 4 */
export const F22 = (x) => x * (Math.exp(x / 2) - 1) ** 2;
export const F22p = (x) => (Math.exp(x / 2) - 1) ** 2 + x * Math.exp(x / 2) * (Math.exp(x / 2) - 1);
export const B22 = { a: Math.log(4) };
B22.m = F22p(B22.a);                                                 // 1 + 2 ln 4
if (Math.abs(F22(B22.a) - B22.a) > 1e-9 || Math.abs(B22.m - 1 - 2 * B22.a) > 1e-9) throw new Error("reciproque : le bac 2022");
export const G21 = (x) => (x > 0 ? 2 * x * Math.log(x) - 2 * x : NaN);
export const B21 = { a: 1 };
B21.g1 = G21(B21.a);                                                 // −2
export const Q1 = { c: 1, b: 9 };                                    // f(x) = x³ + 1, f⁻¹(9)
export const fQ1 = (x) => x ** 3 + 1;
Q1.rep = Math.cbrt(Q1.b - Q1.c);                                     // 2
Q1.f9 = fQ1(Q1.b);                                                   // 730
export const Q2 = { a: 0, b: 4, fa: 3, fb: -5 };
export const Q3 = { x: 0, y: 1 };                                    // g(0) = 1, g′(1) = 0, g′(0) = 1
export const gQ3p = (x) => (1 - x) / (Math.exp(x) - x);
Q3.gp0 = gQ3p(Q3.x);                                                 // 1
Q3.gp1 = gQ3p(Q3.y);                                                 // 0

/* ---------- 5. Rolle (SM) ---------- */
export const fP = (x) => x ** 3 - 4 * x * x + 3 * x;
export const fPp = (x) => 3 * x * x - 8 * x + 3;
export const ROLLE = { r: [0, 1, 3], a: 1, b: 3 };
ROLLE.c = (4 + Math.sqrt(7)) / 3;                                    // 2,215
ROLLE.cb = (4 - Math.sqrt(7)) / 3;                                   // 0,451
ROLLE.mil = (ROLLE.a + ROLLE.b) / 2;                                 // 2
ROLLE.pMil = fPp(ROLLE.mil);                                         // P′(2) = −1
export const ABS1 = { a: -1, b: 1 };
export const fD = (x) => x ** 3 - 3 * x;
export const ROLD = { a: -1, b: 1 };
ROLD.fa = fD(ROLD.a); ROLD.fb = fD(ROLD.b);                          // 2 et −2

/* ---------- 6. accroissements finis (SM) ---------- */
export const fS = (x) => Math.sqrt(x);
export const fSp = (x) => 1 / (2 * Math.sqrt(x));
export const CORDE = { a: 1, b: 4 };
CORDE.fa = fS(CORDE.a); CORDE.fb = fS(CORDE.b);                      // 1 et 2
CORDE.m = (CORDE.fb - CORDE.fa) / (CORDE.b - CORDE.a);               // 1/3
CORDE.c = 1 / (4 * CORDE.m * CORDE.m);                               // 9/4 : 1/(2√c) = m
CORDE.fc = fS(CORDE.c);                                              // 3/2
CORDE.mil = (CORDE.a + CORDE.b) / 2;                                 // 5/2
CORDE.pMil = fSp(CORDE.mil);                                         // 0,316 < 1/3
export const RADAR = { v: 120 };                                     // la moyenne entre deux radars, en km/h (image du théorème)
export const TAFE = { a: 1, t: 3 };
TAFE.b = TAFE.a + TAFE.t;                                            // 4
TAFE.ma = fSp(TAFE.a); TAFE.mb = fSp(TAFE.b);                        // 1/2 et 1/4
TAFE.m = (fS(TAFE.b) - fS(TAFE.a)) / TAFE.t;                         // 1/3
TAFE.lo = TAFE.t / (2 * Math.sqrt(1 + TAFE.t));                      // t/(2√(1 + t)) : 3/4 en t = 3
TAFE.hi = TAFE.t / 2;                                                // t/2 : 3/2
TAFE.val = fS(1 + TAFE.t) - 1;                                       // 1
TAFE.milieu = TAFE.t / (2 * Math.sqrt(1 + TAFE.t / 2));              // le leurre : c au milieu
export const IAF = { x: 9, h: 0.3 };
IAF.k = fSp(IAF.x);                                                  // 1/6
IAF.borne = IAF.k * IAF.h;                                           // 0,05
IAF.ecart = fS(IAF.x + IAF.h) - fS(IAF.x);                           // 0,0496
export const VABS = { a: 2, b: 4 };
export const fV = (x) => 1 / x;
export const fVp = (x) => -1 / (x * x);
VABS.ma = fVp(VABS.a); VABS.mb = fVp(VABS.b);                        // −1/4 et −1/16
VABS.ecart = Math.abs(fV(VABS.b) - fV(VABS.a));                      // 1/4
VABS.k = Math.abs(VABS.ma);                                          // 1/4
VABS.kMauvais = Math.abs(VABS.mb);                                   // 1/16
VABS.fausse = VABS.kMauvais * (VABS.b - VABS.a);                     // 1/8 < 1/4 : la majoration fausse
export const fW = (x) => Math.sqrt(x + 2);
export const fWp = (x) => 1 / (2 * Math.sqrt(x + 2));
export const SUITE = { u0: 0, al: 2, K: 1 / 2 };
SUITE.kTxt = "½";                                                    // K en texte (typographie du sujet)
SUITE.kTex = "\\dfrac{1}{2}";                                        // K en TeX
SUITE.u = [SUITE.u0];
for (let i = 0; i < 12; i++) SUITE.u.push(fW(SUITE.u[i]));
SUITE.ecarts = SUITE.u.map((u) => Math.abs(u - SUITE.al));           // 2 ; 0,586 ; 0,152 ; …
SUITE.pMax = fWp(0);                                                 // |w′| ≤ 1/(2√2) ≈ 0,354 sur [0 ; +∞[
SUITE.n = 10;
SUITE.borne = SUITE.ecarts[0] * SUITE.K ** SUITE.n;                  // 2 × (1/2)^10 = 1/512
SUITE.den = Math.round(1 / SUITE.borne);                             // 512
SUITE.leurreDen = Math.round((2 * SUITE.n) / SUITE.ecarts[0]);       // +n : diviser par 2 × 10 = 20 au lieu de 2^10, soit 2/20 = 1/10
SUITE.un = SUITE.K * SUITE.ecarts[0];                                // +k1 : une seule majoration, 1
SUITE.pow = 2 ** SUITE.n;                                            // 1 024

/* ---------- 7. SM 2019 (exercice 4, partie I) et SM 2024 (exercice 1, question 8) ---------- */
export const F19 = (x) => 4 * x * (Math.exp(-x) + x / 2 - 1);
export const F19p = (x) => 4 * (Math.exp(-x) - 1) * (1 - x);
export const F19s = (x) => 4 * ((x - 2) * Math.exp(-x) + 1);
export const F19t = (x) => 4 * (3 - x) * Math.exp(-x);
export const B19 = { a: 0, b: 1 };
B19.x0 = racine(F19s, 0, 1);                                         // 0,443 : jamais affiché
B19.f1 = F19(1);                                                     // −0,53
B19.fp0 = F19p(0); B19.fp1 = F19p(1);                                // 0 et 0
B19.s0 = F19s(0);                                                    // −4
B19.s1 = F19s(1);                                                    // 4(1 − 1/e) > 0
export const F24 = (x) => (x === 1 ? 0.5 : Math.log(x) / (x * x - 1));
export const B24 = { f1: F24(1) };                                   // 1/2

/* ---------- 8. les fenêtres et les fonctions de la scène (jeux) ---------- */
export const FIG = {
  cube0: { x0: 0, x1: 10, y0: 0, y1: 10 },
  cube: { x0: -9, x1: 9, y0: -9, y1: 9 },
  parab3: { x0: -3.6, x1: 3.6, y0: -1, y1: 10 },
  r1: { x0: -0.5, x1: 4.5, y0: -1, y1: 11 },
  homo: { x0: -0.6, x1: 4.6, y0: -0.8, y1: 9 },
  h2: { x0: -2.5, x1: 5.5, y0: -2.5, y1: 5.5 },
  k3: { x0: -1.5, x1: 4, y0: -1.5, y1: 4 },
  k3v: { x0: -1, x1: 3, y0: -1, y1: 3 },
  bac20: { x0: -5, x1: 6, y0: -5, y1: 6 },
  bac21: { x0: -3, x1: 5, y0: -3, y1: 5 },
  bac22: { x0: -4, x1: 5, y0: -4, y1: 5 },
  bac24: { x0: -1, x1: 5, y0: -1, y1: 3 },
  bac19: { x0: -0.2, x1: 1.4, y0: -0.8, y1: 0.4 },
  bac19s: { x0: -0.1, x1: 1.2, y0: -4.8, y1: 3.2 },
  rolle: { x0: -0.5, x1: 3.5, y0: -2.5, y1: 1 },
  abs1: { x0: -1.6, x1: 1.6, y0: -0.4, y1: 1.6 },
  cub: { x0: -2.4, x1: 2.4, y0: -4, y1: 4 },
  corde: { x0: -0.2, x1: 4.8, y0: -0.2, y1: 2.8 },
  rac9: { x0: 8, x1: 10, y0: 2.8, y1: 3.2 },
  inv24: { x0: 0, x1: 5, y0: -0.1, y1: 0.7 },
};
