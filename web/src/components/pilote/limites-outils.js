/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les limites », partie A du chapitre « limites et continuité » : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur n'est écrite à la main ailleurs, chacune sort d'un calcul d'ici (plan d'auteur :
 * docs/refonte/specs/limites-continuite.md, §9.1 « contrôles faits à la main », que ce code refait).
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, [C] construction de la leçon.
 *  1. [C] La cuve (énigme) : situation modèle, sans source à citer.
 *  2. [V] George Berkeley, *The Analyst* (1734) : l'objection porte sur un accroissement o d'abord
 *     supposé non nul, puis nul. Wikisource :
 *     https://en.wikisource.org/wiki/The_Analyst:_a_Discourse_addressed_to_an_Infidel_Mathematician
 *     Le choix de x = 3 et des trois valeurs de o est [C], dit comme tel dans le texte de la leçon.
 *  3. [S] Cauchy, *Cours d'analyse* (1821) : la limite est une valeur fixe dont les valeurs s'approchent
 *     indéfiniment. Seule une paraphrase s'affiche (texte de 1821 non relu).
 *  4. [V] Sujets de bac, Sciences expérimentales (SVT et PC), session normale : 2021, exercice 1
 *     questions 1 a) et 1 c) ; 2021, problème, questions 1 et 8 a) ; 2020, exercice 3, question 1 d)
 *     (docs/sujets/maths/limites-continuite.md et fonction-logarithme.md, statut vérifié).
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml et maths-sm.yaml, 1.2.1 (et 1.2.22 / 1.3.16
 * pour les asymptotes horizontales et verticales seulement).
 */
import { fr, ent, M, NB, outilsScene } from "./exponentielle-outils";
export { fr, ent, M, NB, outilsScene };

/** un nombre pour KaTeX : 2{,}5 */
export const TN = (x, d = 2) => fr(x, d).replace(/,/g, "{,}").replace(/ | | /g, "\\,").replace("−", "-");
/** une fraction simple (dénominateur jusqu'à 12) : −1/4 ; 3/2 ; −7/3 ; sinon le décimal */
export const fracTxt = (x) => {
  if (Number.isInteger(x)) return ent(x);
  for (let d = 2; d <= 12; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) return `${n < 0 ? "−" : ""}${Math.abs(n)}/${d}`; }
  return fr(x, 3);
};
export const fracTex = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (let d = 2; d <= 12; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) return `${n < 0 ? "-" : ""}\\dfrac{${Math.abs(n)}}{${d}}`; }
  return fr(x, 3);
};
/** exact (entier) ou trois chiffres significatifs : 15 ; 2,73 ; 0,297 ; 0,0300 ; 0,00300 */
export const sig3 = (x) => (Number.isInteger(x) ? ent(x) : fr(x, Math.max(0, 2 - Math.floor(Math.log10(Math.abs(x))))));
/** un nombre aussi exact que possible, à six décimales au plus */
export const fmt = (x, max = 6) => { let d = 0; while (d < max && Math.abs(Number(x.toFixed(d)) - x) > 1e-9) d++; return fr(x, d); };

/** la limite en a d'un quotient 0/0 : la valeur tout près de a, arrondie à 10⁻⁴ */
export const limEn = (fn, a) => Math.round(((fn(a - 1e-7) + fn(a + 1e-7)) / 2) * 1e4) / 1e4;

/* ---------- 1. l'énigme : la cuve ---------- */
export const CUVE = { v0: 100, debit: 10, conc: 30 };           // L ; L par minute ; g/L
export const SEL = CUVE.debit * CUVE.conc;                       // 300 g de sel par minute
/** la concentration au bout de t minutes, en g/L */
export const C = (t) => (SEL * t) / (CUVE.v0 + CUVE.debit * t);
/** ce qu'il manque pour atteindre la concentration de l'eau versée */
export const ECART = (t) => CUVE.conc - C(t);
export const T_Q = 40;                                           // la question `cuve`
export const C_Q = C(T_Q);                                       // 24
export const SEL_Q = SEL * T_Q;                                  // 12 000 g
export const VOL_Q = CUVE.v0 + CUVE.debit * T_Q;                 // 500 L
export const C_Q_VOL0 = SEL_Q / CUVE.v0;                         // 120 : le volume de départ seul
export const C_Q_VOLT = SEL_Q / (CUVE.v0 + T_Q);                 // 85,7 : 100 + 40 au lieu de 100 + 10 × 40
export const DZ_PARI = 45;                                       // la fenêtre du pari : t de 0 à 45
export const DZ_JOURS = 10000;                                   // près d'une semaine : 10 000 minutes
export const T_PARI = [100, 1000, 10000];                        // les trois lectures du pari
export const CRANS_T = [10, 100, 1000, 10000, 100000];
export const T_FIN = CRANS_T[CRANS_T.length - 1];
/** décimales pour ne jamais afficher la limite : C(100) = 27,27 ; C(10 000) = 29,970 ; C(100 000) = 29,9970 */
export const dC = (t) => Math.max(2, Math.round(Math.log10(t)) - 1);
export const lecC = (t) => `C(${ent(t)}) = ${Math.abs(C(t) - Math.round(C(t))) < 1e-9 ? ent(C(t)) : fr(C(t), dC(t))} g/L`;
export const T_ECART = 100;                                      // l'écart de `retour-cuve`, à t = 100
export const YZ_RETOUR = 1.2 * CUVE.conc;                        // fenêtre verticale du retour : 36 g/L

/* ---------- 2. Berkeley : ((3 + o)² − 9)/o ---------- */
export const BK = { x: 3, o: [0.1, 0.01, 0.001] };
export const bkRapport = (o) => ((BK.x + o) ** 2 - BK.x ** 2) / o;   // = 2x + o = 6 + o
export const BK_LIM = 2 * BK.x;                                  // 6
export const bkLigne = (o) => `*o* = ${fr(o, String(o).split(".")[1].length)} : ${fr(bkRapport(o), String(o).split(".")[1].length)}`;

/* ---------- 3. les fonctions de la scène `lim` ---------- */
export const FN = {
  cuve: C,
  inv2: (x) => (x + 1) / (x - 2),
  fi1: (x) => x * x - x,
  fi2: (x) => x - x * x,
  fi3: (x) => Math.sqrt(x * x + 4 * x) - x,
  dom: (x) => -2 * x ** 3 - 4 * x * x + 1,
  quot: (x) => (12 * x * x - x) / (4 * x * x + 5),
  rap: (x) => (RAPPEL.a * x + RAPPEL.b) / (RAPPEL.c * x * x + RAPPEL.d),
  trou: (x) => (x * x + x - 6) / (x - 2),
  zz: (x) => (x * x - 5 * x + 6) / (x * x - 4),
  conj: (x) => (Math.sqrt(x) - 2) / (x - 4),
  encBas: (x) => (12 * x - 1) / (4 * x),
  encHaut: (x) => (15 * x * x + 2) / (5 * x * x),
  enc: (x) => 3 - Math.sin(x) ** 2 / (4 * x),               // la fonction « inconnue », dessinée une fois la question résolue
  comp: (x) => Math.sqrt((9 * x + 1) / (x + 2)),
  p3: (x) => (x * x - 2 * x - 3) / (x - 3),
  s1g: (x) => 2 * x + 5,
  q0: (x) => (x * x + 3 * x) / (2 * x),
  bac21c: (x) => (Math.exp(2 * x) - 4 * Math.exp(x) + 3) / (Math.exp(2 * x) - 1),
  bac20: (x) => Math.log(x) ** 3 / x ** 2,
  bac20h: (x) => 8 / Math.sqrt(x),
  bac21g: (x) => x ** 3 + 3 * x,
  bac21d: (x) => (x > 0 ? 2 * x * Math.log(x) - 2 * x : NaN),
};
/** le second morceau de s : x² + a */
export const s1d = (x, a) => x * x + a;
export const S1 = { x0: 1, a: 6 };                               // le point de jonction et la valeur qui recolle
S1.lim = FN.s1g(S1.x0);                                          // 7
S1.val = (a) => s1d(S1.x0, a);                                   // s(1) = 1 + a
export const S1_A = S1.lim - S1.val(0);                          // 6 : 1 + a = 7
/** la limite et la valeur de `p3` */
export const P3 = { a: 3, val: 1 };
P3.lim = limEn(FN.p3, P3.a);                                     // p(x) = x + 1 pour x ≠ 3 : 4
/** `trou` : f(x) = x + 3 pour x ≠ 2 */
export const TROU = { a: 2 };
TROU.lim = limEn(FN.trou, TROU.a);                               // 5
export const TROU_D = [1.99, 2.01];
export const TROU_G = [1, 3];                                    // d'où partent les deux points
export const TROU_LECT = TROU_D.map((x) => fr(FN.trou(x), 2));   // « 4,99 » et « 5,01 »
/** les lectures de `inv2` : f(1,99) = −299 ; f(2,01) = 301 */
export const INV_D = [1.99, 2.01];
/** les fenêtres : { x0, x1, y0, y1 } selon le niveau de zoom `dz` (voir limites-scenes-a.js) */
const lerp = (a, b, t) => a + (b - a) * t;
export const YZOOM_INV = 1.1 * Math.max(...INV_D.map((x) => Math.abs(FN.inv2(x))));
export const FIG = {
  cuve: { dz0: DZ_PARI, yz0: 60, fen: (p) => ({ x0: 0, x1: p.dz, y0: 0, y1: p.yz }) },
  inv2: { dz0: 0, fen: (p) => ({ x0: lerp(-2, 1.5, p.dz), x1: lerp(6, 2.5, p.dz), y0: lerp(-12, -YZOOM_INV, p.dz), y1: lerp(12, YZOOM_INV, p.dz) }) },
  fi1: { dz0: 3, fen: (p) => { const m = FN.fi1(p.dz); return { x0: 0, x1: p.dz, y0: -0.06 * m, y1: 1.1 * m }; } },
  fi12: { dz0: 1000, fen: (p) => { const m = FN.fi1(p.dz); return { x0: 0, x1: p.dz, y0: -1.1 * m, y1: 1.1 * m }; } },
  dom: { dz0: 0, fen: (p) => ({ x0: lerp(-40, -4, p.dz), x1: lerp(40, 1, p.dz), y0: lerp(-40, -10, p.dz), y1: lerp(40, 1.1 * FN.dom(-4), p.dz) }) },
  quot: { dz0: 0, fen: (p) => ({ x0: -2, x1: 40, y0: lerp(-5, -0.4, p.dz), y1: lerp(8, 3.8, p.dz) }) },
  rap: { dz0: 0, fen: () => ({ x0: 1, x1: 40, y0: -0.6, y1: 7 }) },
  trou: { dz0: 0, fen: () => ({ x0: -1, x1: 5, y0: 0, y1: 8 }) },
  zz: { dz0: 0, fen: (p) => ({ x0: -1, x1: 5, y0: lerp(-6, 1.1 * FN.zz(-1), p.dz), y1: lerp(4, 1.5, p.dz) }) },
  conj: { dz0: 0, fen: (p) => ({ x0: 0, x1: 9, y0: lerp(-2, 0, p.dz), y1: lerp(2, 0.6, p.dz) }) },
  enc: { dz0: 0, fen: (p) => ({ x0: 1, x1: 20, y0: lerp(-2, 2.6, p.dz), y1: lerp(8, 3.5, p.dz) }) },
  comp: { dz0: 0, fen: (p) => ({ x0: 0, x1: 60, y0: lerp(-3, 0, p.dz), y1: lerp(12, 3.6, p.dz) }) },
  p3: { dz0: 0, fen: () => ({ x0: -1, x1: 6, y0: -1, y1: 7 }) },
  s1: { dz0: 0, fen: () => ({ x0: -1, x1: 2.5, y0: 0, y1: 13 }) },
  q0: { dz0: 0, fen: () => ({ x0: -0.5, x1: 6, y0: 0, y1: 5 }) },
  bac21c: { dz0: 0, fen: () => ({ x0: -2, x1: 2, y0: -4, y1: 1.2 }) },
  bac20: { dz0: 0, fen: () => ({ x0: 0, x1: 60, y0: -0.3, y1: 2.5 }) },
  bac21h: { dz0: 0, fen: () => ({ x0: -1.2, x1: 2, y0: -6, y1: 2 }) },
};
/** le paramètre de zoom par défaut de chaque fonction */
export const DZ0 = (f) => FIG[f].dz0;
export const YZ0 = (f) => (FIG[f].yz0 != null ? FIG[f].yz0 : 0);

/* ---------- 4. les lectures ---------- */
export const LECT = {
  inv2: INV_D.map((x) => `f(${fr(x, 2)}) = ${ent(FN.inv2(x))}`),
  fi1: [100, 1000].map((x) => `f(${ent(x)}) = ${ent(FN.fi1(x))}`),
  fi3: [[100, 2], [1000, 3]].map(([x, d]) => `u(${ent(x)}) = ${fr(FN.fi3(x), d)}`),
  trou: TROU_D.map((x) => `f(${fr(x, 2)}) = ${fr(FN.trou(x), 2)}`),
};

/* ---------- 5. les réponses et les leurres des questions ---------- */
/** x² + x − 6 = (x − 2)(x + 3) : la somme des racines vaut −1, leur produit −6 */
export const TRI = { b: 1, c: -6, r: 2 };
TRI.s = -TRI.b - TRI.r;                                          // −3 : l'autre racine
TRI.sProduitSansSigne = Math.abs(TRI.c) / TRI.r;                 // 3 : le produit −6 lu 6
TRI.sSommeSansSigne = TRI.b - TRI.r;                             // −1 : la somme −1 lue 1 (1 − 2)
/** « (x − r) » ou « (x + r) » selon le signe de la racine r */
export const fac = (r) => (r === 0 ? "x" : r > 0 ? `(x − ${r})` : `(x + ${-r})`);
export const facTex = (r) => (r === 0 ? "x" : r > 0 ? `(x-${r})` : `(x+${-r})`);
/** t² − 4t + 3 = (t − 1)(t − 3) : la copie du bac, avec e^x à la place de t */
export const BAC_T = { r1: 1, r2: 3 };
export const bacFac = (s1, s2) => `(e^x ${s1 < 0 ? "−" : "+"} ${Math.abs(s1)})(e^x ${s2 < 0 ? "−" : "+"} ${Math.abs(s2)})`;
/** la limite du bac : (e^x − 3)/(e^x + 1) → (1 − 3)/(1 + 1) */
export const BAC_LIM = (1 - 3) / (1 + 1);                        // −1
/** 30 − C(t) = 3000/(10t + 100) : les leurres de `retour-cuve` */
export const RETOUR = { haut: CUVE.conc * CUVE.v0, a: CUVE.debit, b: CUVE.v0 };   // 3 000 ; 10 ; 100
export const RETOUR_LEURRE = CUVE.v0;                            // 300t + 100 − 300t = 100
/** (10x + 7)/(2x² − 3) : le rappel */
export const RAPPEL = { a: 10, b: 7, c: 2, d: -3 };
RAPPEL.deg = RAPPEL.a / RAPPEL.c;                                // 5 : les coefficients de tête, degrés ignorés
RAPPEL.cst = RAPPEL.b / RAPPEL.d;                                // −7/3 : les termes constants
/** (12x² − x)/(4x² + 5) */
export const QUOT = { a: 12, c: 4 };
QUOT.lim = QUOT.a / QUOT.c;                                      // 3
/** −2x³ − 4x² + 1, en −∞ : degré impair, coefficient de tête négatif */
export const DOM = { a: -2 };
/** (x² − 5x + 6)/(x² − 4) → −1/4 : leurres −3/2 (6/−4) et 1 (coefficients de tête) */
export const ZZ = { a: 2, constants: 6 / -4, tete: 1 };
ZZ.lim = limEn(FN.zz, ZZ.a);                                     // −0,25
/** (√x − 2)/(x − 4) → 1/4 : leurres 1 (le haut seul) et 1/2 (le +2 perdu) */
export const CONJ = { a: 4, perdu: 1 / Math.sqrt(4) };
CONJ.lim = limEn(FN.conj, CONJ.a);                               // 0,25
/** l'encadrement de `gendarmes` : (12x − 1)/(4x) ≤ f(x) ≤ (15x² + 2)/(5x²), limite 3 */
export const ENC = { lim: 12 / 4 };
ENC.limHaut = 15 / 5;
ENC.bas = Math.floor(FN.encBas(1));                              // 2 : f reste entre 2 et 4 pour x ≥ 1
ENC.haut = Math.ceil(FN.encHaut(1));                             // 4
/** √((9x + 1)/(x + 2)) en +∞ : t → 9, √t → 3 */
export const COMP = { t: 9 / 1 };
COMP.lim = Math.sqrt(COMP.t);
/** q(x) = (x² + 3x)/(2x) : q(0) = 3/2 */
export const Q0 = { a: 0, lim: limEn(FN.q0, 1e-6) , fautes: [0, 3] };

/* ---------- 6. le bilan ---------- */
export const Q2 = { lim: limEn((x) => (x * x + 2 * x - 3) / (x - 1), 1) };   // (x² + 2x − 3)/(x − 1) = x + 3 → 4, f(1) = 0
/** la décomposition du bilan : x³ − 4x² = x³(1 − 4/x) */
/* ---------- 7. des paliers de repères, pour les tracés ---------- */
export const NICE = [1, 2, 5];
