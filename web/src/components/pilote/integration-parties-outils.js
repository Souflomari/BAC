/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Intégration par parties et applications » (calcul intégral, seconde leçon du chapitre) : les outils
 * et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur calculée n'est écrite à la main ailleurs (plan : docs/refonte/specs/integration-parties.md, §9.1).
 * Les valeurs exactes que le texte écrit (e − 1, 8π, (2e³ + 1)/9) sont contrôlées au chargement par une
 * quadrature numérique : si un nombre de la leçon cesse d'être juste, le module refuse de se charger.
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, [C] construction de la leçon.
 *  1. [C] L'énigme de l'aire sous ln (rectangle et région miroir) : construction de la leçon.
 *  2. [V] Sujets de bac, Sciences expérimentales (PC et SVT), sessions normales :
 *     - 2021, problème, questions 5 a) et 5 b) (docs/sujets/maths/fonction-logarithme.md, vérifié) ;
 *     - 2022, exercice 4, questions 1 a) et 1 b) (docs/sujets/maths/calcul-integral.md, vérifié).
 *  3. [V] Sujet de bac, Sciences mathématiques (SM), session normale : 2019, exercice 4, partie I,
 *     questions 5 a) et 5 b) (docs/sujets/maths/fonction-exponentielle.md, vérifié).
 *  4. [S] Ibn al-Haytham, vers l'an 1000 : une parabole tourne autour d'une droite perpendiculaire à son axe,
 *     le solide vaut 8/15 du cylindre. V. J. Katz, « Ideas of Calculus in Islam and India », Mathematics
 *     Magazine 68 (3), 1995, p. 168, lu le 2026-12-12. L'écran n'affiche que « vers l'an 1000 », le geste et
 *     8/15 ; notre arche y = 1 − x² autour de l'axe des abscisses est la même figure, 8/15 est recalculé ici.
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.3.1, 1.3.2, 1.3.4) et maths-sm.yaml (1.4.1,
 * 1.4.3 partiel, 1.4.4 partiel).
 */
import { fr, ent, M, NB, outilsScene, TN, fracTxt, fracTex, NICE } from "./derivation-outils";
export { fr, ent, M, NB, outilsScene, TN, fracTxt, fracTex, NICE };
/** une fraction simple (dénominateur jusqu'à 12), reconnue à 5e-3 près : une quadrature de √x en 0 n’est pas exacte */
export const frac6 = (x) => {
  for (let d = 1; d <= 12; d++) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 5e-3) return d === 1 ? ent(n) : `${n < 0 ? "−" : ""}${Math.abs(n)}/${d}`;
  }
  return fr(x, 3);
};

const E = Math.E;
export const PI = Math.PI;

/** l'intégrale de f de a à b, par la méthode de Simpson (contrôle des valeurs exactes) */
export function simpson(f, a, b, n = 4000) {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}
function verifie(nom, val, att) {
  if (!(Math.abs(val - att) < 1e-5 * Math.max(1, Math.abs(att)))) throw new Error(`integration-parties-outils : ${nom} vaut ${val}, la leçon écrit ${att}`);
}
/** « vraie » : la valeur d'un leurre ne doit jamais valoir la bonne réponse (B3) */
function distinct(nom, bonne, ...leurres) {
  leurres.forEach((l) => { if (Math.abs(l - bonne) < 1e-9) throw new Error(`integration-parties-outils : un leurre de ${nom} vaut la bonne réponse`); });
}

/* ---------- les fonctions de la leçon ---------- */
export const fXex = (x) => x * Math.exp(x);                         // x eˣ
export const fTop = (x) => (x + 1) * Math.exp(x);                   // (x eˣ)′ = (x + 1)eˣ
export const fExp = (x) => Math.exp(x);
export const fX2ex = (x) => x * x * Math.exp(x);                    // x² eˣ
export const fX2exp = (x) => (x * x + 2 * x) * Math.exp(x);         // (x² eˣ)′
export const fHalf = (x) => (x * x) / 2 * Math.exp(x);              // (x²/2)eˣ
export const fHalfp = (x) => (x + (x * x) / 2) * Math.exp(x);       // ((x²/2)eˣ)′ = x eˣ + (x²/2)eˣ
export const fMid = (x) => (x * x + x) * Math.exp(x);               // la coupe de la bande 2x eˣ en deux étages
export const fX2ln = (x) => x * x * Math.log(x);
export const fXln = (x) => x * Math.log(x);
export const fXln2 = (x) => x * Math.log(x) ** 2;
export const fXemx = (x) => x * Math.exp(-x);
export const fEnc = (x) => 5 / (1 + x * x);
export const fRac = (x) => (x >= 0 ? Math.sqrt(x) : NaN);
export const fArche = (x) => 1 - x * x;
export const fLnr = (x) => (x >= 1 ? Math.sqrt(Math.log(x)) : NaN);
export const fBac22 = (x) => (x + 1) ** 2 * Math.exp(x);
export const fBac22h = (x) => (x + 1) * Math.exp(x);
export const fBac23 = (x) => (1 - Math.log(x)) ** 2;

/* ---------- 0. ce qu'il faut savoir ---------- */
export const SAV = { bonne: "x eˣ + eˣ", plus: "eˣ", moins: "x eˣ" };

/* ---------- 1. l'énigme : l'aire sous ln de 1 à e ---------- */
export const CRANS_B = [2, E, 3, 4];
export const B0 = E;
export const rectB = (b) => b * Math.log(b);                         // le rectangle [0 ; b] × [0 ; ln b]
export const mirB = (b) => b - 1;                                    // la région miroir, ∫₀^{ln b} eʸ dy
export const sousB = (b) => rectB(b) - mirB(b);                      // la région sous ln de 1 à b
export const LN = { tri: (E - 1) / 2, rectUn: E - 1 };               // l'aire est entre le triangle sous la corde et le rectangle de hauteur 1
verifie("∫₁^e ln x dx", simpson(Math.log, 1, E), sousB(E));
verifie("la région miroir de b = e", simpson(Math.exp, 0, 1), mirB(E));
verifie("le rectangle de b = e", E, rectB(E));
verifie("sous ln pour b = 2", simpson(Math.log, 1, 2), sousB(2));
verifie("sous ln pour b = 4", simpson(Math.log, 1, 4), sousB(4));
if (!(LN.tri < sousB(E) && sousB(E) < LN.rectUn)) throw new Error("integration-parties-outils : l'aire sous ln doit être entre le triangle et le rectangle");
/** « = 1 » pour un entier, « ≈ 1,39 » sinon (le texte et la figure arrondissent de la même façon) */
const valLn = (x) => (Math.abs(x - Math.round(x)) < 1e-9 ? `= ${ent(Math.round(x))}` : `≈ ${fr(x, 2)}`);
export const estE = (b) => Math.abs(b - E) < 1e-9;
/** les trois lectures du curseur, au cran de b le plus proche (la lecture ne montre jamais un b interpolé en route) */
export const cranB = (b) => CRANS_B.reduce((m, v) => (Math.abs(v - b) < Math.abs(m - b) ? v : m), CRANS_B[0]);
export const lecB = (b0) => {
  const b = cranB(b0);
  return estE(b)
    ? ["rectangle = e", "région miroir = e − 1", "sous ln = 1"]
    : [`rectangle ${valLn(rectB(b))}`, `région miroir ${valLn(mirB(b))}`, `sous ln ${valLn(sousB(b))}`];
};
export const nomB = (b) => (estE(b) ? "e" : ent(b));

/* ---------- 2. défaire un produit : deux étages sous une dérivée ---------- */
export const XEX = { tout: E, bande: E - 1, dessous: 1 };
XEX.trapTout = (1 + 2 * E) / 2;                                      // le trapèze de hauteurs 1 et 2e (leurre de `dessus`)
XEX.faux = -E;                                                       // F(a) − F(b)
XEX.trapBande = (1 + E) / 2;                                         // le trapèze de hauteurs 1 et e
XEX.milBande = Math.sqrt(E);                                         // le rectangle à la hauteur du milieu, e^{1/2}
XEX.plus = 2 * E - 1;                                                // le tout plus la bande (leurre de `dessous`)
XEX.demi = E / 2;                                                    // une primitive de chaque facteur
verifie("∫₀¹ (x + 1)eˣ dx", simpson(fTop, 0, 1), XEX.tout);
verifie("∫₀¹ eˣ dx", simpson(fExp, 0, 1), XEX.bande);
verifie("∫₀¹ x eˣ dx", simpson(fXex, 0, 1), XEX.dessous);
distinct("dessus", XEX.tout, XEX.trapTout, XEX.faux);
distinct("empiler", XEX.bande, XEX.trapBande, XEX.milBande);
distinct("dessous", XEX.dessous, XEX.plus, XEX.demi);
if (!(XEX.trapBande > XEX.bande && XEX.milBande < XEX.bande && XEX.trapTout > XEX.tout)) throw new Error("integration-parties-outils : eˣ est convexe, le trapèze dépasse, le rectangle du milieu reste dessous");
export const XEX2 = { tout: E / 2, bande: (E - 2) / 2, dessous: 1 };
verifie("∫₀¹ (x²/2)eˣ dx", simpson(fHalf, 0, 1), XEX2.bande);
verifie("e/2 − (e − 2)/2", XEX2.tout - XEX2.bande, XEX2.dessous);
verifie("[(x²/2)eˣ]₀¹", fHalf(1) - fHalf(0), XEX2.tout);
export const X2LN = { val: (2 * E ** 3 + 1) / 9, crochet: E ** 3 / 3, reste: (E ** 3 - 1) / 9 };
verifie("∫₁^e x² ln x dx", simpson(fX2ln, 1, E), X2LN.val);
verifie("e³/3 − (e³ − 1)/9", X2LN.crochet - X2LN.reste, X2LN.val);

/* ---------- 3. enchaîner ---------- */
export const X2EX = { crochet: E, deux: 2, val: E - 2 };
X2EX.signe = X2EX.crochet + X2EX.deux;                               // le leurre « signe » de `chaine` : e + 2
X2EX.uPrime = 2 * E - 2 * (E - 1);                                   // [2x eˣ]₀¹ − ∫₀¹ 2eˣ dx = 2
X2EX.unCoef = E - 1;                                                 // e − 1
X2EX.bande = 2 - E;                                                  // e − 2(e − 1)
verifie("[x² eˣ]₀¹", fX2ex(1) - fX2ex(0), X2EX.crochet);
verifie("∫₀¹ 2x eˣ dx", simpson((x) => 2 * x * Math.exp(x), 0, 1), X2EX.deux);
verifie("∫₀¹ x² eˣ dx", simpson(fX2ex, 0, 1), X2EX.val);
verifie("e − 2(e − 1)", X2EX.crochet - 2 * (E - 1), X2EX.bande);
distinct("chaine", X2EX.val, X2EX.signe, X2EX.uPrime);
distinct("chaine-fin", X2EX.val, X2EX.unCoef, X2EX.bande);
if (!(X2EX.val <= XEX.dessous)) throw new Error("integration-parties-outils : x² ≤ x sur [0 ; 1], donc ∫ x² eˣ ≤ ∫ x eˣ");

/* ---------- 4. le retour à l'énigme ---------- */
export const RETOUR = { val: 1 };
RETOUR.lnUn = (E * 1 - 1 * 1) - (E - 1);                             // ln 1 lu 1 : conclut 0
RETOUR.cb = (E * 1 - 1 * 0) - (1 - E);                               // [x]₁^e lu 1 − e : conclut 2e − 1
verifie("(e × 1 − 1 × 0) − (e − 1)", (E * 1 - 1 * 0) - (E - 1), RETOUR.val);
distinct("retour-ln", RETOUR.val, RETOUR.lnUn, RETOUR.cb);

/* ---------- 5. sans primitive : encadrer ---------- */
export const ENC = { a: 0, b: 2, m: 1, M: 5 };
ENC.f0 = fEnc(ENC.a); ENC.f2 = fEnc(ENC.b);                          // 5 et 1
ENC.rm = ENC.m * (ENC.b - ENC.a);                                    // 2
ENC.rM = ENC.M * (ENC.b - ENC.a);                                    // 10
ENC.K = simpson(fEnc, ENC.a, ENC.b);                                 // ≈ 5,54 : calculé, jamais écrit à la main
ENC.corde = ((ENC.f0 + ENC.f2) / 2) * (ENC.b - ENC.a);               // le trapèze sous la corde : 6
ENC.f1 = fEnc(1);                                                    // 5/2 : en 1, la courbe passe sous la corde
ENC.c1 = (ENC.f0 + ENC.f2) / 2;                                      // 3 : la corde en 1
if (!(ENC.f0 === ENC.M && ENC.f2 === ENC.m)) throw new Error("integration-parties-outils : f décroît de 5 à 1 sur [0 ; 2]");
if (!(ENC.rm < ENC.K && ENC.K < ENC.rM && ENC.K < ENC.corde)) throw new Error("integration-parties-outils : 2 < K < 6");
// les deux leurres de moyenne-ineg concluent faux : « 1 ≤ K ≤ 5 » et « 0 ≤ K ≤ 4 »
ENC.haut0 = ENC.a * (ENC.b - ENC.a);                                  // 0 : le leurre « bornes de x », a(b − a)
ENC.hautB = ENC.b * (ENC.b - ENC.a);                                  // 4 : b(b − a)
if (!(ENC.K > 5 && ENC.K > ENC.hautB)) throw new Error("integration-parties-outils : K doit dépasser 5, sinon un leurre conclut vrai");
export const RAP = { a: 1, b: 5 };                                   // le rappel : la région sous x e^{−x}
verifie("∫₀¹ x e^{−x} dx", simpson(fXemx, 0, 1), 1 - 2 / E);

/* ---------- 6. faire tourner ---------- */
export const RAC = { a: 0, b: 4, xt: 2.25 };
RAC.r = Math.sqrt(RAC.xt);                                           // le rayon de la coupe en x = 2,25 : 1,5
RAC.V = PI * simpson((x) => x, RAC.a, RAC.b);                        // 8π
RAC.k = 8;                                                           // 8π = 8 × π
RAC.sansCarre = PI * simpson(fRac, RAC.a, RAC.b);                    // 16π/3 : le carré oublié
RAC.sansPi = simpson((x) => x, RAC.a, RAC.b);                        // 8 : π oublié
verifie("V = 8π", RAC.V, 8 * PI);
verifie("π ∫₀⁴ √x dx = 16π/3", RAC.sansCarre, (16 * PI) / 3);
distinct("volume-calc", RAC.V, RAC.sansCarre, RAC.sansPi);
export const CM = { k: 2 };
CM.uv = CM.k ** 3;                                                   // 1 u.v. = 8 cm³
CM.bonne = CM.uv * 8;                                                // 8π u.v. = 64π cm³ : le coefficient de π
CM.k2 = CM.k ** 2 * 8;                                               // 32π (k²)
CM.k1 = CM.k * 8;                                                    // 16π (k)
distinct("cm3", CM.bonne, CM.k2, CM.k1);
export const ARCHE = { aire: simpson(fArche, -1, 1), rect: 2 };
ARCHE.rapport = ARCHE.aire / ARCHE.rect;                             // 2/3
ARCHE.V = PI * simpson((x) => fArche(x) ** 2, -1, 1);                // 16π/15
ARCHE.cyl = PI * 1 ** 2 * 2;                                         // 2π
ARCHE.vRap = ARCHE.V / ARCHE.cyl;                                    // 8/15
verifie("∫₋₁¹ (1 − x²) dx = 4/3", ARCHE.aire, 4 / 3);
verifie("V = 16π/15", ARCHE.V, (16 * PI) / 15);
verifie("V ÷ 2π = 8/15", ARCHE.vRap, 8 / 15);
if (!(ARCHE.vRap < ARCHE.rapport)) throw new Error("integration-parties-outils : le solide occupe moins que les 2/3 du cylindre");
export const LNR = { V: PI * simpson((x) => Math.log(x), 1, E) };    // f(x)² = ln x : π
verifie("V = π", LNR.V, PI);
LNR.crochet = PI * E;                                                // πe : le crochet seul
LNR.demi = PI / 2;                                                   // π/2 : (ln x)²/2 pris pour une primitive de ln x
distinct("volume-ln", LNR.V, LNR.crochet, LNR.demi);

/* ---------- 7. au bac ---------- */
export const B21 = { val: (1 + E * E) / 4 };                         // SExp 2021 N, 5-a : (1 + e²)/4
verifie("∫₁^e x ln x dx", simpson(fXln, 1, E), B21.val);
B21.l3 = E * E / 2 - ((E * E - 1) / 4);                              // ligne 3 juste, par évaluation : égale à la valeur
B21.s = (E * E / 2 - 1 / 2) - ((E * E - 1) / 4);                     // ln 1 lu 1 : (e² − 1)/4
B21.d = E * E / 2 - ((E * E - 1) / 2);                               // le 1/2 perdu : 1/2
distinct("bac-calc", B21.val, B21.s, B21.d);
verifie("e²/2 − (e²/4 − 1/4)", B21.l3, B21.val);
B21.f = 2 * B21.val - (E * E - 1);                                   // 5-b : (3 − e²)/2
verifie("∫₁^e (2x ln x − 2x) dx", simpson((x) => 2 * x * Math.log(x) - 2 * x, 1, E), B21.f);
export const B22 = { I: 1 / E, crochet: 1, J: 1 - 2 / E };
verifie("I = ∫₋₁⁰ (x + 1)eˣ dx", simpson(fBac22h, -1, 0), B22.I);
verifie("J = ∫₋₁⁰ (x + 1)² eˣ dx", simpson(fBac22, -1, 0), B22.J);
B22.l2a = 1 - 1 / E;                                                 // le 2 perdu à la ligne 2 : J = 1 − 1/e
B22.l2b = 1 + 2 / E;                                                 // le signe : J = 1 + 2/e
B22.l3a = 1 - 3 / E;                                                 // (1 − e^{−1}) − 2/e
B22.l3b = -1 - 2 / E;                                                // −1 − 2/e
B22.l4a = 1 - 1 / E;                                                 // ∫ 2h lu I : J = 1 − 1/e
B22.l4b = 1 - 2;                                                     // 2[(x + 1)eˣ] = 2 : J = −1
distinct("bac-2", B22.J, B22.l2a, B22.l2b);
distinct("bac-2-calc", B22.J, B22.l3a, B22.l3b);
distinct("bac-2-fin", B22.J, B22.l4a, B22.l4b);
export const B23 = { al: 0.3 };                                       // le sujet 2023 donne α ≈ 0,3
B23.v = 5 * (1 - B23.al) + B23.al * (4 - Math.log(B23.al)) * Math.log(B23.al);
verifie("∫_α^1 (1 − ln x)² dx (bac 2023)", simpson(fBac23, B23.al, 1), B23.v);

/* ---------- 8. programme SM ---------- */
export const SMD = { val: (E * E - 1) / 4 };
verifie("∫₁^e x (ln x)² dx", simpson(fXln2, 1, E), SMD.val);
SMD.faux1 = E * E / 2 - (1 + E * E) / 2;                             // −1/2 : le 2 perdu (2x ln x)
SMD.faux2 = E * E / 2 + (1 + E * E) / 4;                             // (3e² + 1)/4 : le signe
distinct("sm-double", SMD.val, SMD.faux1, SMD.faux2);
export const SMI = { r3: Math.sqrt(3) };
{ // α : la racine de e^{−α} = 1 − α/2 dans ]3/2 ; 2[ (sujet 2019, 2-c et 2-d), cherchée par dichotomie
  let lo = 1.5, hi = 2;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.exp(-m) - (1 - m / 2) < 0) lo = m; else hi = m; }
  SMI.alpha = (lo + hi) / 2;
  if (!(SMI.alpha > 1.5 && SMI.alpha <= SMI.r3)) throw new Error("integration-parties-outils : 3/2 < α ≤ √3");
}

/* ---------- 9. bilan ---------- */
export const Q1 = { val: 1, faux: 2 * E - 1 };                       // la copie : e + (e − 1) = 2e − 1
distinct("q1", Q1.val, Q1.faux);
export const Q2 = { val: (PI * 7) / 3, copie: (PI * 9) / 4 };        // V = 7π/3, la copie : 9π/4
verifie("π ∫₀¹ (x + 1)² dx = 7π/3", PI * simpson((x) => (x + 1) ** 2, 0, 1), Q2.val);
distinct("q2", Q2.val, Q2.copie);
export const Q3 = { I: 1, crochet: 4 - 1 / E };                      // [(x + 2)² eˣ]₋₁⁰ = 4 − e^{−1}
Q3.J = Q3.crochet - 2 * Q3.I;                                        // 2 − 1/e
Q3.copie = Q3.crochet - Q3.I;                                        // 3 − 1/e : le 2 perdu
Q3.cr4 = 4 - 1;                                                      // 3 : le crochet pris pour 4
verifie("I = ∫₋₁⁰ (x + 2)eˣ dx", simpson((x) => (x + 2) * Math.exp(x), -1, 0), Q3.I);
verifie("J = ∫₋₁⁰ (x + 2)² eˣ dx", simpson((x) => (x + 2) ** 2 * Math.exp(x), -1, 0), Q3.J);
distinct("q3", Q3.J, Q3.copie, Q3.cr4);

/* ---------- les fenêtres des jeux de la scène `aire` (et `miroir`) ---------- */
export const FIG = {
  ln: { x0: -0.4, x1: 4.6, y0: -0.6, y1: 3.0 },
  xex: { x0: -0.2, x1: 1.4, y0: -0.4, y1: 5.8 },
  x2ex: { x0: -0.2, x1: 1.4, y0: -0.5, y1: 9.2 },
  x2ln: { x0: 0.6, x1: 3.0, y0: -0.8, y1: 8.6 },
  xln2: { x0: 0.6, x1: 3.2, y0: -0.3, y1: 3.2 },
  enc: { x0: -0.3, x1: 2.5, y0: -0.6, y1: 5.9 },
  xemx: { x0: -0.2, x1: 1.4, y0: -0.06, y1: 0.5 },
  racine: { x0: -0.4, x1: 4.6, y0: -2.2, y1: 2.2 },
  arche: { x0: -1.4, x1: 1.4, y0: -1.3, y1: 1.3 },
  lnr: { x0: 0.5, x1: 3.2, y0: -1.4, y1: 1.4 },
  bac21: { x0: 0.4, x1: 3.2, y0: -0.6, y1: 3.2 },
  bac22: { x0: -1.6, x1: 0.4, y0: -0.2, y1: 1.2 },
  bac23: { x0: -0.1, x1: 1.35, y0: -0.9, y1: 5.9 },
  cm: { x0: -1.0, x1: 2.0, y0: -0.9, y1: 1.3 },
};
