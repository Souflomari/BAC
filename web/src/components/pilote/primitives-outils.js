/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Primitives et calcul intégral », première leçon du chapitre « calcul intégral » : les outils
 * et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur n'est écrite à la main ailleurs, chacune sort d'un calcul d'ici (plan d'auteur :
 * docs/refonte/specs/primitives.md, §9.1 « contrôles faits à la main », que ce code refait ; un contrôle
 * échoue au chargement si un nombre s'écarte du plan).
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, [C] construction de la leçon.
 *  1. [V] Archimède, Quadrature de la parabole, IIIᵉ siècle av. J.-C. : le segment de parabole vaut 4/3 du
 *     triangle inscrit de même base et de même hauteur (MacTutor,
 *     https://mathshistory.st-andrews.ac.uk/Extras/Archimedes_parabola/, lu le 2026-12-11). Seuls « IIIᵉ siècle
 *     av. J.-C. » et « 4/3 » s'affichent ; le quart par étage est calculé par la scène, pas attribué.
 *  2. [V] Sujets de bac cités mot pour mot : SExp 2024, problème, partie I, question 3 ; SExp 2020, exercice 3,
 *     question 2 ; SM 2019, exercice 4, I 5-c, en renvoi (docs/sujets/maths/, statut vérifié). Le sujet SExp
 *     2019 (6-a) n'est PAS cité : son scan est à relire avant affichage (plan §9.3, point 9) ; l'étape
 *     `verifier` pose la même question sans la rattacher à un sujet.
 *  3. [C] Les fonctions des figures (listes fermées ci-dessous) sont des constructions de la leçon.
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.2.14, 1.2.15, 1.3.1 à 1.3.3) et
 * maths-sm.yaml (1.3.7, 1.3.8, 1.3.15, 1.4.1, 1.4.2), voir le plan d'auteur §1.2.
 */
import { fr, ent, M, NB, outilsScene, sansZeros } from "./exponentielle-outils";
import { TN, fracTxt, fracTex, fmt, NICE } from "./limites-outils";
export { fr, ent, M, NB, outilsScene, sansZeros, TN, fracTxt, fracTex, fmt, NICE };

const proche = (a, b, t = 1e-9) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));
const verif = (ok, msg) => { if (!ok) throw new Error("primitives : " + msg); };
/** un nombre sans zéros inutiles, trois décimales au plus : 1,25 ; 1,313 ; 2 */
export const z3 = (x) => sansZeros(fr(x, 3));
/** un nombre à une décimale sans zéro final : 1 ; 1,6 */
export const z1 = (x) => sansZeros(fr(x, 1));
/** un nombre à deux décimales : 0,33 ; 2,67 */
export const z2 = (x) => fr(x, 2);

/** l'aire sous la parabole y = x², de 0 à x : x³/3 */
export const A = (x) => x ** 3 / 3;

/* ---------- 1. l'énigme : le segment de parabole d'Archimède ---------- */
export const fPar = (x) => x * x;
/** le triangle inscrit dans l'arc de a à b : le sommet est en (a + b)/2, d'aire (b − a)³/8 */
export const triAire = (a, b) => (b - a) ** 3 / 8;
/** les triangles de l'étage n (n ≥ 1) : 2^{n−1} triangles de largeur 2^{−(n−1)} sur [0 ; 1] */
export function etage(n) {
  const w = 2 ** -(n - 1), out = [];
  for (let i = 0; i < 2 ** (n - 1); i++) { const a = i * w, b = a + w, m = (a + b) / 2; out.push([[a, fPar(a)], [m, fPar(m)], [b, fPar(b)]]); }
  return out;
}
export const T_ARCH = triAire(0, 1);                                       // 1/8
/** la somme des aires des étages 1 à n, en unités de l'aire du triangle de l'étage 1 */
export const cumul = (n) => { let s = 0; for (let k = 1; k <= n; k++) s += (2 ** (k - 1) * triAire(0, 2 ** -(k - 1))) / T_ARCH; return s; };
export const ETAGES = 5;
export const CUMUL = Array.from({ length: ETAGES + 1 }, (_, n) => (n ? cumul(n) : 0));   // 1 ; 1,25 ; 1,3125 ; 1,328125 ; 1,33203
/** l'aire du segment par les primitives : ∫₀¹ (x − x²) dx */
export const FSEG = (x) => x * x / 2 - x ** 3 / 3;
export const SEG = FSEG(1) - FSEG(0);                                      // 1/6
export const RAPPORT = SEG / T_ARCH;                                       // 4/3
verif(proche(RAPPORT, 4 / 3), "le segment vaut 4/3 du triangle");
verif(proche(cumul(40), RAPPORT), "les étages s'approchent de 4/3");
verif(CUMUL[ETAGES] < RAPPORT && CUMUL[ETAGES] > 1.33 && CUMUL[ETAGES] < 1.34, "après cinq étages : sous 4/3, au-dessus de 1,33");
verif(CUMUL.slice(1).every((v, i, a) => i === 0 || v > a[i - 1]), "les étages font croître le cumul");
/** le plafond annoncé aux élèves qui ont parié sur la moitié ou le double : les étages restent sous 1,34 */
export const SOUS_ARCH = Math.ceil(RAPPORT * 100) / 100;
verif(CUMUL[ETAGES] < SOUS_ARCH && cumul(60) < SOUS_ARCH && SOUS_ARCH - RAPPORT < 0.01, "les étages restent sous 1,34");
/** les trois paris : le segment comparé au triangle */
export const ARCH_PARI = { tiers: 1 + 1 / 3, moitie: 1.5, double: 2 };
/** les leurres de retour-segment (ligne 1) : ∫₀¹ (x² − x) dx et ∫₀¹ (x + x²) dx */
export const SEG_INV = -SEG;                                               // −1/6
export const SOUS_CORDE = 1 / 2 ** 1;                                      // ∫₀¹ x dx : l'aire sous la corde
export const SEG_SOMME = SOUS_CORDE + A(1);                                // 5/6 : l'aire sous la corde, plus celle sous la parabole
verif(SEG_INV < 0 && SEG_SOMME > SOUS_CORDE, "les deux leurres de retour-segment sont faux");
/** le triangle : le segment vertical en x = 1/2 mesure 1/2 − 1/4 = 1/4 */
export const M_ARCH = { x: 0.5, y: fPar(0.5), vert: 0.5 - fPar(0.5) };
verif(proche(2 * (0.5 * M_ARCH.vert * 0.5), T_ARCH), "le triangle vaut 1/8");
/** retour-large : la corde de 0 à 2, y = 2x, le sommet est en (1 ; 1) */
const FLARGE = (x) => x * x - x ** 3 / 3;                                  // une primitive de 2x − x²
export const LARGE = { b: 2, tri: triAire(0, 2), seg: FLARGE(2) - FLARGE(0) };
LARGE.rapport = LARGE.seg / LARGE.tri;                                     // 4/3
verif(proche(LARGE.tri, 1) && proche(LARGE.rapport, 4 / 3), "la corde de 0 à 2 : triangle 1, segment 4/3");
LARGE.lecon8 = (LARGE.seg / SEG);                                          // 8 : tous deux multipliés par 8
verif(proche(LARGE.lecon8, 8) && proche(LARGE.tri / T_ARCH, 8), "les deux aires sont multipliées par 8");
LARGE.faux = [8 / 3, 16 / 3];

/* ---------- 2. la figure-clé : de l'aire à la primitive ---------- */
export const AIRE = { a1: A(1), a2: A(2), rapport: A(2) / A(1) };
verif(proche(AIRE.rapport, 8), "A(2) = 8 A(1)");
/** la copie de la région de 0 à 1 étirée ×2 en largeur et ×4 en hauteur tombe sur celle de 0 à 2 */
export const ETIRE = { sx: 2, sy: 4 };
verif(proche(ETIRE.sx * ETIRE.sy, AIRE.rapport), "étirée ×2 et ×4 : l'aire est multipliée par 8");
verif(proche(fPar(2 * 0.7) , ETIRE.sy * fPar(0.7)), "(x, y) -> (2x, 4y) envoie y = x² sur y = x²");
/** la bande fine en x = 1,5 (bande) : h de 0,6 à 0,05 */
export const BANDE = { x: 1.5, h0: 0.6, h1: 0.05 };
BANDE.haut = fPar(BANDE.x);                                                 // 2,25
export const gain = (h) => A(BANDE.x + h) - A(BANDE.x);
export const rect = (h) => h * BANDE.haut;
verif(gain(BANDE.h0) > rect(BANDE.h0) && Math.abs(gain(BANDE.h1) - rect(BANDE.h1)) / rect(BANDE.h1) < 0.05, "la bande est presque un rectangle quand h est petit");
BANDE.faux = { pente: 2 * BANDE.x, seul: BANDE.haut };                      // h × 2x : la pente ; x² : la largeur oubliée
verif(BANDE.faux.pente !== BANDE.haut, "les leurres de bande diffèrent");
/** primitive-nom : la tangente à y = x³/3 en x a pour pente x² */
export const TG = { x0: 0, x1: 2 };
/** verifier : H(x) = x ln x − x, h(x) = ln x, H′ = h */
export const fLn = (x) => Math.log(x);
export const HLN = (x) => x * Math.log(x) - x;
export const dHLN = (x) => Math.log(x) + x * (1 / x) - 1;
verif(proche(dHLN(2.3), fLn(2.3)), "H′ = h");
export const TGLN = { x0: 0.4, x1: 3.6 };
/** constante : les copies x³/3 + C, pente 1 en x = 1 */
export const COPIES = [-1, 1, 2];
export const X_TG = 1;
export const penteA = (x) => x * x;
verif(COPIES.every((c) => proche(penteA(X_TG), 1)), "les copies ont toutes la pente 1 en x = 1");
export const K_FACTEUR = 3;                                                 // le leurre k · x³/3 : pente k en x = 1
/** condition : f(x) = 2x + 1 sur ℝ, F = x² + x + C, F(1) = 5 */
export const fAff = (x) => 2 * x + 1;
export const FAFF = (x) => x * x + x;
export const COND = { x0: 1, y0: 5, courbes: [-2, 0, 1] };
COND.c = COND.y0 - FAFF(COND.x0);                                           // 3
COND.faux = [COND.y0, COND.y0 - fAff(COND.x0)];                             // C = 5 ; C = 5 − f(1) = 2
verif(COND.c === 3 && COND.faux[0] === 5 && COND.faux[1] === 2, "condition : C = 3, leurres 5 et 2");
verif(COND.courbes.every((c) => ![COND.c, ...COND.faux].includes(c) && FAFF(1) + c !== COND.y0), "condition : les courbes discrètes ne sont ni la réponse ni un leurre");
/** usuelles, inverse-carre, formules : les fonctions des figures de la partie 4 (liste fermée) */
export const CAS = {
  x4: { f: (x) => x ** 4, F: (x) => x ** 5 / 5, dom: [-Infinity, Infinity], fen: { x0: -2, x1: 2, y0: -3, y1: 12 }, titre: "*f*(*x*) = *x*^{4}", sous: "pour tout réel *x*", tg: [-1.6, 1.6] },
  inv2: { f: (x) => 1 / (x * x), F: (x) => -1 / x, dom: [0, Infinity], fen: { x0: -0.5, x1: 4, y0: -3, y1: 6 }, titre: "*f*(*x*) = 1/*x*^{2}", sous: "sur ]0 ; +∞[", tg: [0.6, 1] },
  up3: { f: (x) => 2 * x * (x * x + 1) ** 3, F: (x) => (x * x + 1) ** 4 / 4, dom: [-Infinity, Infinity], fen: { x0: -1.1, x1: 1.1, y0: -20, y1: 20 }, titre: "*f*(*x*) = 2*x*(*x*^{2} + 1)^{3}", sous: "pour tout réel *x*", tg: [-0.9, 0.9] },
  inv3: { f: (x) => 1 / (x - 3), F: (x) => Math.log(3 - x), dom: [-Infinity, 3], fen: { x0: -3, x1: 3.6, y0: -3, y1: 3 }, titre: "*f*(*x*) = 1/(*x* − 3)", sous: "sur ]−∞ ; 3[", tg: [-2.6, 2.4] },
  xex: { f: (x) => x * Math.exp(x * x), F: (x) => Math.exp(x * x) / 2, dom: [-Infinity, Infinity], fen: { x0: -1.4, x1: 1.4, y0: -6, y1: 6 }, titre: "*f*(*x*) = *x* e^{*x*²}", sous: "pour tout réel *x*", tg: [-1.1, 1.1] },
  aff: { f: fAff, F: FAFF, dom: [-Infinity, Infinity], fen: { x0: -0.5, x1: 3, y0: -1.5, y1: 8 }, reg: [1, 2], titre: "*f*(*x*) = 2*x* + 1", sous: "sur [1 ; 2]", tg: [0, 2.6] },
  cbrt: { f: (x) => Math.cbrt(x), F: (x) => 0.75 * x ** (4 / 3), dom: [0, Infinity], fen: { x0: -0.5, x1: 4, y0: -1, y1: 4 }, titre: "*f*(*x*) = *x*^{1/3}", sous: "sur ]0 ; +∞[", tg: [0.3, 3.5] },
  rap: { f: (x) => 3 * x * x - 1, F: (x) => x ** 3 - x, dom: [-Infinity, Infinity], fen: { x0: -2, x1: 2, y0: -4, y1: 6 }, titre: "*F*(*x*) = *x*³ − *x*", sous: "pour tout réel *x*", tg: [-1.4, 1.4] },
  atan: { f: (x) => 1 / (1 + x * x), F: Math.atan, dom: [-Infinity, Infinity], fen: { x0: -0.5, x1: 1.5, y0: -0.3, y1: 1.3 }, reg: [0, 1], titre: "*f*(*x*) = 1/(1 + *x*²)", sous: "sur [0 ; 1]", tg: [-0.3, 1.3] },
};
/** les dérivées des primitives annoncées (contrôles) */
const dnum = (F, x) => (F(x + 1e-6) - F(x - 1e-6)) / 2e-6;
[["x4", 1.3], ["inv2", 1.7], ["up3", 0.6], ["inv3", -1.2], ["xex", 0.8], ["aff", 1.4], ["cbrt", 2.2], ["atan", 0.5], ["rap", 0.9]].forEach(([k, x]) => verif(Math.abs(dnum(CAS[k].F, x) - CAS[k].f(x)) < 1e-4 * Math.max(1, Math.abs(CAS[k].f(x))), `F′ = f pour ${k}`));
/** les leurres de la partie 4 : leur dérivée n'est pas f */
verif(Math.abs(dnum((x) => x ** 4, 1.3) - CAS.x4.f(1.3)) > 1e-2 && Math.abs(dnum((x) => x ** 5, 1.3) - CAS.x4.f(1.3)) > 1e-2, "usuelles : 4x³ et x⁵ ne sont pas des primitives de x⁴");
verif(Math.abs(dnum((x) => Math.log(x * x), 1.7) - CAS.inv2.f(1.7)) > 1e-2 && Math.abs(-2 / 1.7 ** 3 - CAS.inv2.f(1.7)) > 1e-2, "inverse-carre : ln(x²) et −2/x³ ne sont pas des primitives de 1/x²");
/** la composée (uprime-un) : ((x² + 1)⁴/4)′ = 2x(x² + 1)³ ; le leurre x²(x² + 1)⁴/4 ; la dérivée de (x² + 1)³ */
const FUP = (x) => (x * x + 1) ** 4 / 4, FUP_LEURRE = (x) => x * x * (x * x + 1) ** 4 / 4;
verif(Math.abs(dnum(FUP, 0.7) - CAS.up3.f(0.7)) < 1e-4 && Math.abs(dnum(FUP_LEURRE, 0.7) - CAS.up3.f(0.7)) > 1e-2, "uprime-un : la bonne primitive et un leurre faux");
/** uprime-u : sur ]−∞ ; 3[, ln(3 − x)′ = 1/(x − 3) ; (−1/(x − 3))′ = 1/(x − 3)² ≠ f */
verif(Math.abs(dnum((x) => -1 / (x - 3), 1) - 1 / 4) < 1e-4 && Math.abs(1 / (1 - 3) - (-1 / 2)) < 1e-12 && Math.abs(1 / 4 - 1 / (1 - 3)) > 0.1, "uprime-u : le leurre −1/(x − 3)");
/** le rappel : F = x³ − x ; f = 3x² − 1 ; (7F)′ = 7f */
export const RAP = { F: (x) => x ** 3 - x, f: (x) => 3 * x * x - 1, k: 7 };
verif(Math.abs(dnum((x) => RAP.F(x) + RAP.k, 1.4) - RAP.f(1.4)) < 1e-4 && Math.abs(dnum((x) => RAP.k * RAP.F(x), 1.4) - RAP.f(1.4)) > 1e-2, "rappel : F + 7 est une primitive, 7F n'en est pas une");

/* ---------- 3. l'intégrale ---------- */
/** integrale-nom : ∫₁² x² dx = A(2) − A(1) */
export const INT = { a: 1, b: 2, v: A(2) - A(1), faux: [A(2), A(1)] };
verif(proche(INT.v, 7 / 3) && INT.faux.every((v) => !proche(v, INT.v)) && !proche(INT.faux[0], INT.faux[1]), "integrale-nom : 7/3, leurres 8/3 et 1/3");
/** constante-bornes : la primitive A + 2 ; la parenthèse oubliée */
export const CB = { k: 2 };
CB.v = (A(2) + CB.k) - (A(1) + CB.k);                                        // 7/3
CB.ajoute = INT.v + CB.k;                                                    // 13/3 : la constante s'ajoute
CB.paren = (A(2) + CB.k) - A(1) + CB.k;                                      // 19/3 : − (a + c) lu − a + c
verif(proche(CB.v, INT.v) && proche(CB.ajoute, 13 / 3) && proche(CB.paren, 19 / 3), "constante-bornes : 7/3, 13/3, 19/3");
/** calcul : ∫₁² (2x + 1) dx, F = x² + x */
export const CALC = { a: 1, b: 2, Fa: FAFF(1), Fb: FAFF(2) };
CALC.v = CALC.Fb - CALC.Fa;                                                  // 4
CALC.faux = [-CALC.v, fAff(2) - fAff(1)];                                    // −4 ; 2
verif(CALC.v === 4 && CALC.faux[0] === -4 && CALC.faux[1] === 2, "calcul : 6 − 2 = 4 ; leurres −4 et 2");
/** signe-integrale : f(x) = x² − 1 sur [0 ; 1], F = x³/3 − x */
export const fSig = (x) => x * x - 1;
export const FSIG = (x) => x ** 3 / 3 - x;
export const SIG = { a: 0, b: 1, Fa: FSIG(0), Fb: FSIG(1) };
SIG.v = SIG.Fb - SIG.Fa;                                                     // −2/3
verif(proche(SIG.v, -2 / 3) && Array.from({ length: 101 }, (_, i) => fSig(i / 100)).every((y) => y <= 1e-12), "signe-integrale : −2/3, f ≤ 0 sur [0 ; 1]");
/** aire-signe : sur [0 ; 2] */
export const AS = { a: 0, c: 1, b: 2 };
AS.neg = FSIG(AS.c) - FSIG(AS.a);                                            // −2/3
AS.pos = FSIG(AS.b) - FSIG(AS.c);                                            // 4/3
AS.aire = -AS.neg + AS.pos;                                                  // 2
AS.globale = FSIG(AS.b) - FSIG(AS.a);                                        // 2/3 : le leurre (aussi l'aire du seul morceau négatif)
AS.oublie = AS.pos;                                                          // 4/3 : le morceau négatif oublié
verif(proche(AS.aire, 2) && proche(AS.globale, 2 / 3) && proche(-AS.neg, AS.globale) && proche(AS.oublie, 4 / 3), "aire-signe : 2 ; leurres 2/3 et 4/3");

/* ---------- 4. les propriétés ---------- */
export const LIN = { f: 2, g: 3, a: 2, b: -1 };
LIN.v = LIN.a * LIN.f + LIN.b * LIN.g;                                       // 2×2 − 3 = 1
LIN.faux = [LIN.f - LIN.g, LIN.a * (LIN.f - LIN.g)];                         // −1 ; −2
verif(LIN.v === 1 && LIN.faux[0] === -1 && LIN.faux[1] === -2, "linearite : 1 ; −1 ; −2");
export const PROD = { a: SOUS_CORDE, v: A(1) };                         // ∫₀¹ x dx = 1/2 ; ∫₀¹ x² dx = 1/3
PROD.faux = [PROD.a * PROD.a, 2 * PROD.a];                                    // (1/2)² ; ∫₀¹ 2x dx = 1
verif(proche(PROD.v, 1 / 3) && proche(PROD.faux[0], 1 / 4) && proche(PROD.faux[1], 1), "produit : 1/3 ; 1/4 ; 1");
export const CHA = { tot: 12, gauche: 5 };
CHA.v = CHA.tot - CHA.gauche;                                                // 7
CHA.faux = [CHA.tot + CHA.gauche, -CHA.v];                                   // 17 ; −7
export const POS = { a: 1, b: 3 };
export const ORD = { v2: A(1), v3: 1 / 4 };                                  // ∫₀¹ x² = 1/3 ; ∫₀¹ x³ = 1/4
ORD.faux = ORD.v2 * 0.5;                                                     // 1/6 : le produit des intégrales (1/3 × 1/2)
verif(ORD.v3 < ORD.v2 && !proche(ORD.faux, ORD.v3) && Array.from({ length: 101 }, (_, i) => i / 100).every((x) => x ** 3 <= x ** 2 + 1e-12), "ordre : 1/4 ≤ 1/3 et x³ ≤ x² sur [0 ; 1]");

/* ---------- 5. les aires ---------- */
/** la norme d'un vecteur de base, dans le texte des scènes : barres, espace fine, lettre en italique */
// pas de flèche combinante ici : la fonte du site ne l'a pas, le texte de la scène la rendrait en carré ; la norme avec flèche vit en KaTeX
export const NI = "unité des x", NJ = "unité des y";
export const UA = { i: 2, j: 3, n: 5 };
UA.u = UA.i * UA.j;                                                          // 6 cm² par unité d'aire
UA.v = UA.n * UA.u;                                                          // 30
UA.faux = [UA.n * UA.i, UA.n * (UA.i + UA.j)];                               // 10 ; 25
verif(UA.v === 30 && UA.faux[0] === 10 && UA.faux[1] === 25, "aire-ua : 30 ; 10 ; 25");
export const fX = (x) => x, fX3 = (x) => x ** 3;
export const ENT = { v: 0, faux: [] };
const FENT = (x) => x * x / 2 - x ** 4 / 4;
ENT.v = FENT(1) - FENT(0);                                                   // 1/4
ENT.faux = [1 / 2, 1 / 2 + 1 / 4];                                           // 1/2 (sous la droite seule) ; 3/4
verif(proche(ENT.v, 1 / 4) && proche(ENT.faux[0], 1 / 2) && proche(ENT.faux[1], 3 / 4) && Array.from({ length: 101 }, (_, i) => i / 100).every((x) => fX(x) >= fX3(x)), "entre-courbes : 1/4 ; 1/2 ; 3/4");
/** moyenne : valeur moyenne de x² sur [0 ; 3] */
export const MOY = { a: 0, b: 3 };
MOY.int = A(MOY.b) - A(MOY.a);                                               // 9
MOY.v = MOY.int / (MOY.b - MOY.a);                                           // 3
MOY.faux = [MOY.int, (fPar(MOY.a) + fPar(MOY.b)) / 2];                        // 9 ; 9/2
verif(MOY.int === 9 && MOY.v === 3 && MOY.faux[1] === 4.5 && MOY.v > fPar(MOY.a) && MOY.v < fPar(MOY.b), "moyenne : 9 ; 3 ; 9/2");

/* ---------- 6. le bac ---------- */
/** SExp 2024 N, problème, partie I, question 3 : l'aire entre y = eˣ et y = x sur [0, 1] */
export const FB24 = (x) => Math.exp(x) - x * x / 2;
export const B24 = { aire: FB24(1) - FB24(0), f1: FB24(1), f0: FB24(0) };       // e − 3/2 ≈ 1,2183
B24.faux = [FB24(1) - 0, FB24(0) - FB24(1)];                                   // e − 1/2 (sans F(0)) ; 3/2 − e
B24.sansE0 = B24.f1;
B24.demi = Math.E - B24.f1;                                                    // 1/2 : F(1) = e − 1/2
B24.cste = Math.E - B24.aire;                                                  // 3/2 : l'aire = e − 3/2
verif(proche(B24.aire, Math.E - 1.5) && proche(B24.faux[0], Math.E - 0.5) && proche(B24.faux[1], 1.5 - Math.E) && Array.from({ length: 101 }, (_, i) => Math.exp(i / 100) - i / 100).every((v) => v > 0), "bac 2024 : e − 3/2 ≈ 1,22 ; leurres e − 1/2 et 3/2 − e");
/** SExp 2020 N, exercice 3, question 2 : g(x) = 2√x − 2 − ln x ; G(x) = x(−1 + (4/3)√x − ln x) */
export const gB = (x) => 2 * Math.sqrt(x) - 2 - Math.log(x);
export const GB = (x) => x * (-1 + (4 / 3) * Math.sqrt(x) - Math.log(x));
export const B20 = { a: 1, b: 4, G4: GB(4), G1: GB(1) };
B20.v = B20.G4 - B20.G1;                                                       // 19/3 − 4 ln 4 ≈ 0,788
B20.rationnel = 19 / 3;                                                        // la partie rationnelle de 19/3 − 4 ln 4
B20.cG4 = 20 / 3;                                                              // G(4) = 20/3 − 4 ln 4
B20.cG1 = 1 / 3;
B20.lnCoef = 4;
B20.k = 4 / 3;                                                                 // le coefficient de √x dans v
B20.k2 = B20.k / 2;                                                            // 2/3 : celui de x·v′, à la dérivée
verif(proche(B20.k, 4 / 3) && proche(B20.k2, 2 / 3), "bac 2020 : 4/3 et 2/3");
verif(proche(B20.G4, B20.cG4 - 4 * Math.log(4)) && proche(B20.G1, B20.cG1) && proche(B20.v, 19 / 3 - 4 * Math.log(4)) && B20.v > 0.78 && B20.v < 0.79, "bac 2020 : G(4) = 20/3 − 4 ln 4, G(1) = 1/3, intégrale ≈ 0,79");
verif(Array.from({ length: 301 }, (_, i) => 1 + (3 * i) / 300).every((x) => gB(x) >= -1e-12), "bac 2020 : g ≥ 0 sur [1 ; 4]");
/** G′ = g (la ligne choisie) et les deux leurres qui donnent G′ ≠ g */
const dG = (x) => dnum(GB, x);
verif(Array.from({ length: 12 }, (_, i) => 0.5 + i * 0.4).every((x) => Math.abs(dG(x) - gB(x)) < 1e-4), "bac 2020 : G′ = g");
const sq = Math.sqrt;
const dGechange = (x) => (2 / (3 * sq(x)) - 1 / x) * 1 + x * (-1 + (4 / 3) * sq(x) - Math.log(x));        // dérivées échangées : u′v′ + uv
const dGmoins = (x) => (-1 + (4 / 3) * sq(x) - Math.log(x)) - x * (2 / (3 * sq(x)) - 1 / x);            // signe − (celui du quotient)
verif(Math.abs((-1 + (4 / 3) * sq(4) - Math.log(4)) * 1 + 4 * (2 / (3 * sq(4)) - 1 / 4) - gB(4)) < 1e-9, "bac 2020 : la ligne G′ choisie vaut g(4)");
verif(Math.abs((2 / (3 * sq(4)) - 1 / 4) + 4 * (-1 + (4 / 3) * sq(4) - Math.log(4)) - gB(4)) > 0.1 && Math.abs(dGmoins(4) - gB(4)) > 0.1, "bac 2020 : les deux leurres donnent G′ ≠ g");
/** les leurres de G(4) : √4 lu 4 ; le facteur x oublié ; de la conclusion : G(1) − G(4), G(4) seul */
B20.fauxG4 = [4 * (-1 + (4 / 3) * 4 - Math.log(4)), -1 + (4 / 3) * sq(4) - Math.log(4)];
B20.fauxFin = [B20.G1 - B20.G4, B20.G4];
verif(B20.fauxG4.every((v) => !proche(v, B20.G4)) && B20.fauxFin.every((v) => !proche(v, B20.v)) && B20.fauxFin[0] < 0, "bac 2020 : les leurres de G(4) et de la conclusion sont faux");
/** SM 2019 N, exercice 4, I 5-c, en renvoi : f ≤ 0 sur [0, α], l'aire est l'opposée de l'intégrale (2/3)α(α² − 3) */

/* ---------- 7. la partie SM ---------- */
export const SMP = { r: 1 / 3 };
SMP.R = SMP.r + 1;                                                            // 4/3
SMP.coef = 1 / SMP.R;                                                         // 3/4
SMP.faux = [SMP.r, 1 / SMP.r];                                                // (1/3) x^{−2/3} : la dérivée ; 3 x^{4/3} : division par r
verif(proche(SMP.coef * SMP.R, 1) && proche(SMP.coef, 3 / 4) && proche(1 / SMP.r, 3), "sm-puissance : 3/4 ; leurres 1/3 et 3");
export const ATAN = { a: 0, b: 1, v: Math.atan(1) - Math.atan(0), faux: [Math.log(2), 1] };
verif(proche(ATAN.v, Math.PI / 4) && ATAN.faux.every((v) => !proche(v, ATAN.v)), "sm-arctan : π/4 ; leurres ln 2 et 1");

/* ---------- 8. le bilan : trois copies ---------- */
export const Q1 = { a: 0, b: 2, f: (x) => x - 2, F: (x) => x * x / 2 - 2 * x };
Q1.v = Q1.F(Q1.b) - Q1.F(Q1.a);                                               // −2
Q1.aire = -Q1.v;                                                               // 2
verif(Q1.v === -2 && Q1.aire === 2 && Q1.f(1) < 0, "q1 : −2 et 2");
export const Q2 = { g1: 1, g2: 4 / 3, vrai: 3 / 2 };
verif(Q2.g1 * Q2.g2 !== Q2.vrai && proche(((1 + 1) ** 2) / 2 - 1 / 2, Q2.vrai), "q2 : le produit des intégrales (4/3) n'est pas 3/2");
Q2.deux = (1 ** 3) / 3 + 1;                                                    // ∫₀¹ (x² + 1) dx = 4/3 (le leurre « 2 » est faux)
verif(proche(Q2.deux, Q2.g2), "q2 : ∫₀¹ (x² + 1) dx = 4/3");
Q2.faux = 2;                                                                  // le leurre : « ∫₀¹ (x² + 1) dx vaut 2 » est faux (il vaut 4/3)
verif(Q2.faux !== Q2.deux, "q2 : le leurre « 2 » est faux");
export const Q3 = { i: 2, j: 1 };
Q3.u = Q3.i * Q3.j;                                                            // 2 cm² par unité d'aire
Q3.aire = Q3.u * B24.aire;                                                     // 2e − 3 ≈ 2,44
Q3.faux = [B24.aire, (Q3.i + Q3.j) * B24.aire];                                // e − 3/2 ; 3e − 9/2
verif(proche(Q3.aire, 2 * Math.E - 3) && proche(Q3.faux[1], 3 * Math.E - 4.5), "q3 : 2e − 3 ; leurre 3e − 9/2");

/* ---------- 9. les fenêtres de la scène `aire` ---------- */
/* ---------- le bac 2022 (SExp, session normale, exercice 4, question 1-a) : h(x) = (x + 1)eˣ ---------- */
export const hB = (x) => (x + 1) * Math.exp(x);
const HB = (x) => x * Math.exp(x);
export const B22 = { a: -1, b: 0, v: HB(0) - HB(-1) };                          // 1/e ≈ 0,37
verif(proche(B22.v, 1 / Math.E), "bac 2022 : I = 1/e");
verif([-1, -0.5, 0].every((x) => Math.abs((HB(x + 1e-5) - HB(x - 1e-5)) / 2e-5 - hB(x)) < 1e-6), "bac 2022 : (x eˣ)′ = h");

export const FEN = {
  arch: () => ({ x0: -0.12, x1: 1.18, y0: -0.12, y1: 1.15 }),
  arch2: () => ({ x0: -0.25, x1: 2.4, y0: -0.4, y1: 4.5 }),
  para: () => ({ x0: -0.3, x1: 2.4, y0: -1.5, y1: 5 }),
  para1: () => ({ x0: -0.3, x1: 2.4, y0: -1.5, y1: 3.5 }),
  ln: () => ({ x0: -0.5, x1: 4, y0: -2, y1: 2.5 }),
  cond: () => ({ x0: -1.5, x1: 2, y0: -3, y1: 9.5 }),
  fam: (p) => CAS[p.k].fen,
  prod: () => ({ x0: -0.2, x1: 1.3, y0: -0.2, y1: 1.3 }),
  ordre: () => ({ x0: -0.2, x1: 1.3, y0: -0.2, y1: 1.3 }),
  x3: () => ({ x0: -0.3, x1: 1.4, y0: -0.3, y1: 1.3 }),
  moy: () => ({ x0: -0.6, x1: 3.6, y0: -1.5, y1: 10.5, tmx: 6 }),
  bac24: () => ({ x0: -0.4, x1: 1.5, y0: -0.5, y1: 3.2 }),
  bac22: () => ({ x0: -1.7, x1: 0.45, y0: -0.4, y1: 1.6 }),
  bac20: () => ({ x0: -0.3, x1: 5, y0: -0.8, y1: 2.2 }),
  ua: () => ({ x0: -3.8, x1: 5.8, y0: -1.225, y1: 4.225, sans: true }),
  rien: () => ({ x0: 0, x1: 1, y0: 0, y1: 1, sans: true }),
};
