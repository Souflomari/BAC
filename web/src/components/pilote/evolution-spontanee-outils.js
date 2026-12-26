/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Évolution spontanée d’un système chimique » (V3, route /pilote/evolution-spontanee) :
 * les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n’est écrit à la main : il vient de ce fichier (donnée sourcée, ou
 * valeur CALCULÉE à partir d’elle). Les scènes, le script et les gabarits d’exercices importent d’ici. Les
 * outils de formatage et de scène de `radioactivite-outils.js` sont repris tels quels.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d’auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : non affiché comme un fait.
 *
 *  1. [V] Bac PC 2012, session normale (NS 28), chimie, 2ᵉ partie « Étude de la pile Cuivre-Zinc », question 1
 *     (0,5 pt) : Zn(s) + Cu²⁺(aq) ⇄ Zn²⁺(aq) + Cu(s), K = 5·10³⁶, [Cu²⁺]_i = [Zn²⁺]_i = 10⁻² mol·L⁻¹, V = 200 mL.
 *     docs/sujets/pc/evolution-spontanee.md. pK_A(CH₃COOH/CH₃COO⁻) = 4,8 et pK_A(NH₄⁺/NH₃) = 9,2 : 1ʳᵉ partie du
 *     même sujet.
 *  2. [V] Bac PC 2017, session normale (NS 28F), exercice I, partie I « La pile aluminium - cuivre », questions 1 et
 *     2 (0,5 pt chacune) : 3 Cu²⁺(aq) + 2 Al(s) ⇄ 3 Cu(s) + 2 Al³⁺(aq), K = 10²⁰⁰, [Cu²⁺]_i = [Al³⁺]_i = 6,5·10⁻¹
 *     mol·L⁻¹. docs/sujets/_incoming/pc-2017-n.md (bloc 1, vérifié ; à reporter dans docs/sujets/pc/).
 *  3. [V] Bac PC 2011, session de rattrapage, partie II « Étude de la pile Nickel-Zinc », question 1 (0,5 pt) :
 *     Zn(s) + Ni²⁺(aq) ⇄ Zn²⁺(aq) + Ni(s), K = 10¹⁸. docs/sujets/_incoming/pc-2011-r.md (bloc 2, vérifié).
 *  4. [V] Bac PC 2021, session normale : tableau des pK_A, C₆H₅COOH 4,2 ; HCOOH 3,75 ; C₂H₅COOH 4,9 (même source
 *     qu’acides-bases, `acides-bases-outils.js` source 4). Le même tableau donne 4,75 pour CH₃COOH : la leçon garde
 *     4,8 (sujet 2012) pour retrouver le K ≈ 0,25 de la leçon précédente.
 *  5. [V] Cadre officiel 2025 : pc-pc.yaml l. 449-454 et 528 ; pc-sm.yaml l. 464-469 et 541 ; pc-svt.yaml l. 370-375.
 *  6. Choix d’auteur : les mélanges de 100 mL à 1,0 mmol par espèce (et les cinq variantes de la leçon), la lame de
 *     zinc dans un bécher à [Zn²⁺]_i = 1,0 × 10⁻² et [Ni²⁺]_i = 1,0 × 10⁻³ mol·L⁻¹ (seul K = 10¹⁸ vient du sujet 2011).
 *  7. À vérifier, jamais affiché : solubilité de l’acide benzoïque (garde-fou 1,5 × 10⁻² mol·L⁻¹ par précaution) ;
 *     sels entièrement dissociés et activités négligées (hypothèses des sujets).
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene, mulberry32 } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene, mulberry32 };

/* ---------- constantes sourcées ---------- */
export const PKA = { ethan: 4.8, benzo: 4.2, metha: 3.75, propan: 4.9, nh4: 9.2 };   // sources 1 et 4
export const kDeuxCouples = (pkaAcideGauche, pkaAcideDroite) => 10 ** (pkaAcideDroite - pkaAcideGauche);
export const K_SUJET = { s2012: 5e36, s2011: 1e18, s2017: 1e200 };                     // sources 1, 2, 3
export const BAC12 = { K: K_SUJET.s2012, cCu: 1e-2, cZn: 1e-2, V: 200, bareme: 0.5 };
export const BAC17 = { K: K_SUJET.s2017, cCu: 6.5e-1, cAl: 6.5e-1, bareme: [0.5, 0.5], nCu: 3, nAl: 2 };
/** 2013 R, chimie, 2e partie, question 2-6 : HCOOH + C2H5OH ; la réponse écrite (`bac-redige`). K ≈ 4 : question 2-5 du sujet */
export const BAC13 = (() => {
  const K13 = 4, n1 = 150, n2 = 100, x = 78.5, q = (x * x) / ((n1 - x) * (n2 - x));   // 4,01
  const a = K13 - 1, b = K13 * (n1 + n2), c = K13 * n1 * n2, r = Math.sqrt(b * b - 4 * a * c);   // 3x² − 1000x + 60000 = 0
  return { K: K13, n1, n2, x, q, racine: (b - r) / (2 * a), rejetee: (b + r) / (2 * a), bareme: 0.75 };
})();
export const BAC11 = { K: K_SUJET.s2011, cNi: 1e-2, cZn: 1e-2, V: 150, bareme: 0.5 };

/* ---------- la réaction de la leçon : CH₃COOH + C₆H₅COO⁻ ⇄ CH₃COO⁻ + C₆H₅COOH ---------- */
/** Un nombre à la typographie des sujets : 5·10³⁶, 10²⁰⁰, « 6,5.10⁻¹ » (sep = « . » pour les données de 2017). */
const sujetParts = (x) => {
  const e = Math.floor(Math.log10(x) + 1e-12), m = Number((x / 10 ** e).toPrecision(6));
  return { e, m: Math.abs(m - 1) < 1e-9 ? null : fr(m, Number.isInteger(m) ? 0 : 1) };
};
export const sujetH = (x, sep = "·") => { const { e, m } = sujetParts(x); return `${m == null ? "" : m + sep}10<sup>${ent(e)}</sup>`; };
export const sujetF = (x, sep = "·") => { const { e, m } = sujetParts(x); return `${m == null ? "" : m + sep}10^{${ent(e)}}`; };
export const sujetT = (x) => { const { e, m } = sujetParts(x); return `${m == null ? "" : m.replace(",", "{,}") + "\\cdot"}10^{${e}}`; };
export const sujetU = (x) => { const { e } = sujetParts(x); return "10" + String(e).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]); };

export const K = kDeuxCouples(PKA.ethan, PKA.benzo);          // 10^(4,2 − 4,8) = 0,2512
export const RAC_K = Math.sqrt(K);                            // 0,5012
export const V_ML = 100;                                      // le bécher : 100 mL, quantités en mmol
export const ESPECES = ["CH_{3}COOH", "C_{6}H_{5}COO^{−}", "CH_{3}COO^{−}", "C_{6}H_{5}COOH"];
export const NU = [-1, -1, 1, 1];                             // le sens direct (1) consomme les réactifs

/** Q_r d’une composition [n1, n2, n3, n4] (mmol, même volume : V se simplifie) */
export const qrDe = (n) => (n[2] * n[3]) / (n[0] * n[1]);
/** avancement algébrique à l’équilibre (mmol), de Q_r(ξ) = K ; ξ < 0 : sens inverse (2) */
export function xiEq(n, k = K) {
  let a = -Math.min(n[2], n[3]) * (1 - 1e-12), b = Math.min(n[0], n[1]) * (1 - 1e-12);
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    const q = ((n[2] + m) * (n[3] + m)) / ((n[0] - m) * (n[1] - m));
    if (q < k) a = m; else b = m;
  }
  return (a + b) / 2;
}
export const etatDe = (n, x, k = K) => { const xi = xiEq(n, k) * x; return n.map((v, i) => v + NU[i] * xi); };
export const sensDe = (n, k = K) => (qrDe(n) < k ? 1 : 2);
/** x (0 = initial, 1 = équilibre) auquel l’avancement algébrique vaut ξ */
export const xDe = (n, xi, k = K) => xi / xiEq(n, k);

/* Les mélanges de la leçon (choix d’auteur, source 6) : [CH₃COOH, C₆H₅COO⁻, CH₃COO⁻, C₆H₅COOH] en mmol */
export const MEL = {
  E: [1, 1, 1, 1],        // l’énigme
  S: [1, 1, 0.1, 1],      // le second mélange (sous K)
  A: [2, 1, 1, 1],        // + 1,0 mmol d’acide éthanoïque
  P: [1, 1, 5, 1],        // le rappel
  T: [1, 10, 1, 1],       // 10 mmol de benzoate : Q_r,i = 0,10, deux chiffres comme ailleurs
};
export const CRANS = [0.05, 0.1, 0.5, 1, 2];                 // n(CH₃COO⁻) du curseur, les trois autres à 1,0 mmol
export const melCran = (v) => [1, 1, v, 1];

/* ---------- énigme et suites ---------- */
export const ENIGME = {
  n0: MEL.E, qi: qrDe(MEL.E), xi: xiEq(MEL.E), fin: etatDe(MEL.E, 1),
  sens: sensDe(MEL.E), fauxK: K, faux001: qrDe(MEL.E) * 1e-2,   // leurres de qri-calc : K lui-même, et une concentration en plus
};
export const ROUTE = { y: 0.2 };                                // 0,20 mmol de CH₃COO⁻ ont réagi (sens inverse)
ROUTE.n = ENIGME.n0.map((v, i) => v - NU[i] * ROUTE.y);          // CH₃COO⁻ et C₆H₅COOH : 0,80 ; les autres 1,20
ROUTE.q = qrDe(ROUTE.n);                                        // 0,444
ROUTE.x = xDe(MEL.E, -ROUTE.y);
ROUTE.fauxSansCarre = ROUTE.n[2] / ROUTE.n[0];                  // 0,667 : un seul facteur de chaque côté
ROUTE.cA = ROUTE.n[0] / V_ML; ROUTE.cB = ROUTE.n[2] / V_ML;      // 1,2 × 10⁻² et 8,0 × 10⁻³ mol·L⁻¹

export const SECOND = { n0: MEL.S, qi: qrDe(MEL.S), fin: etatDe(MEL.S, 1), sens: sensDe(MEL.S) };
export const CRITERE = { K: kDeuxCouples(PKA.ethan, PKA.nh4), qi: 50 };       // 10^(9,2 − 4,8) = 2,5 × 10⁴
export const AJOUT = { n0: MEL.A, qi: qrDe(MEL.A), fin: etatDe(MEL.A, 1), sens: sensDe(MEL.A), nPourK: 1 / K };   // 0,50 ; 4,0 mmol
export const RAPPEL = { n0: MEL.P, qi: qrDe(MEL.P), sens: sensDe(MEL.P) };   // 5,0
export const TRANSFERT = { n0: MEL.T, qi: qrDe(MEL.T), fin: etatDe(MEL.T, 1), sens: sensDe(MEL.T) };   // 0,10
export const DOUBLE = { qi: qrDe(melCran(2)) };                               // qr-ou-k : Q_r,i passe de 1,0 à 2,0

/* ---------- préparer un mélange (volumes) : quatre flacons à 1,0 × 10⁻² mol·L⁻¹ ---------- */
export const C_FLACON = 1e-2;
export const VOLUMES = { v: [25, 20, 5, 4], C: C_FLACON };       // mL : 25 d’acide éthanoïque, 20 de benzoate, 5,0 d’éthanoate, 4,0 d’acide benzoïque (le plan, étape 18, décrit l’ancienne version)
VOLUMES.n = VOLUMES.v.map((v) => C_FLACON * v);                  // mmol : 0,25 ; 0,20 ; 0,050 ; 0,040
VOLUMES.vt = VOLUMES.v.reduce((a, b) => a + b, 0);               // 54 mL
VOLUMES.q = qrDe(VOLUMES.n);                                     // 0,040
VOLUMES.fauxC = 1;                                               // concentrations des flacons : toutes égales (+6)
VOLUMES.fauxInv = 1 / VOLUMES.q;                                 // 25
VOLUMES.sens = sensDe(VOLUMES.n);

/* ---------- avec des métaux : Zn(s) + Ni²⁺(aq) ⇄ Zn²⁺(aq) + Ni(s) ---------- */
export const REDOX = { K: K_SUJET.s2011, cZn: 1e-2, cNi: 1e-3 };               // choix d’auteur sauf K (source 3)
REDOX.qi = REDOX.cZn / REDOX.cNi;                                // 10
REDOX.somme = REDOX.cZn + REDOX.cNi;                             // [Zn²⁺] + [Ni²⁺] se conserve : 1,1 × 10⁻²
REDOX.zEq = REDOX.somme * REDOX.K / (1 + REDOX.K);               // ≈ 1,1 × 10⁻²
REDOX.niEq = REDOX.somme / (1 + REDOX.K);                        // 1,1 × 10⁻²⁰
REDOX.fauxInvK = 1 / REDOX.K;                                    // 1,0 × 10⁻¹⁸ : la concentration en zinc oubliée
REDOX.fauxMoitie = REDOX.cNi / 2;                                // 5,0 × 10⁻⁴ : « moitié moitié »
REDOX.decades = Math.log10(REDOX.K) - Math.log10(REDOX.qi);      // 17
REDOX.lo = -2; REDOX.hi = 20; REDOX.pas = 4;                     // axe de l’oxydoréduction
export const AXE_A = { lo: -3, hi: 3, pas: 1 };                  // axe acido-basique
/** concentrations (Zn²⁺, Ni²⁺) quand le logarithme de Q_r a fait la fraction x du chemin vers K */
export const redoxEtat = (x) => {
  const lq = Math.log10(REDOX.qi) + x * (Math.log10(REDOX.K) - Math.log10(REDOX.qi)), q = 10 ** lq;
  return [REDOX.somme * q / (1 + q), REDOX.somme / (1 + q), q];
};

/* ---------- Au bac ---------- */
export const B12 = { qi: BAC12.cZn / BAC12.cCu, K: BAC12.K, logK: Math.log10(BAC12.K) };
B12.sens = B12.qi < B12.K ? 1 : 2;
export const B17 = { cCu: BAC17.cCu, cAl: BAC17.cAl };
B17.qi = BAC17.cAl ** BAC17.nAl / BAC17.cCu ** BAC17.nCu;        // 0,65² / 0,65³ = 1,538
B17.fauxSansExp = BAC17.cAl / BAC17.cCu;                         // 1,0
B17.fauxUnSeul = BAC17.cAl;                                      // 0,65 : le numérateur seul, puissance mal simplifiée
B17.fauxInv = BAC17.cCu ** BAC17.nCu / BAC17.cAl ** BAC17.nAl;   // 0,65
B17.sens = B17.qi < BAC17.K ? 1 : 2;
export const B11 = { qi: BAC11.cZn / BAC11.cNi, K: BAC11.K };    // 1
B11.sens = B11.qi < B11.K ? 1 : 2;
export const Q3 = { K, qi: 0.5 };                                // q3 : K = 0,25 et Q_r,i = 0,50

/* ---------- Contrôles au montage : aucun mélange au bord de K, aucun leurre sur la bonne valeur ---------- */
/* seuil : un facteur 1,95 au moins (0,29 décade) ; le plan disait 0,3, mais son propre mélange A (Q_r,i = 0,50, K = 0,2512) est à 0,2988 */
export const SEUIL_DECADE = 0.29;
const ecartDecade = (q, k) => Math.abs(Math.log10(q) - Math.log10(k));
export const VERIF_DEFAUTS = (() => {
  const f = [];
  Object.entries(MEL).forEach(([c, n]) => {
    if (ecartDecade(qrDe(n), K) < SEUIL_DECADE) f.push(`mélange ${c} au bord de K`);
    const fin = etatDe(n, 1);
    if (Math.abs(qrDe(fin) - K) / K > 1e-9) f.push(`équilibre du mélange ${c} : Q_r ≠ K`);
    if (fin.some((v) => !(v > 0))) f.push(`mélange ${c} : une quantité négative à l’équilibre`);
    if (Math.max(n[3], fin[3]) / V_ML > 1.5e-2) f.push(`mélange ${c} : acide benzoïque au-dessus du garde-fou`);
  });
  CRANS.forEach((v) => {
    const n = melCran(v), fin = etatDe(n, 1);
    if (ecartDecade(qrDe(n), K) < SEUIL_DECADE) f.push(`cran ${v} au bord de K`);
    if (Math.max(n[3], fin[3]) / V_ML > 1.5e-2) f.push(`cran ${v} : acide benzoïque au-dessus du garde-fou`);
  });
  if (ecartDecade(VOLUMES.q, K) < SEUIL_DECADE) f.push("volumes : Q_r,i au bord de K");
  if (ecartDecade(CRITERE.qi, CRITERE.K) < SEUIL_DECADE) f.push("critère : Q_r,i au bord de K");
  if (ecartDecade(REDOX.qi, REDOX.K) < SEUIL_DECADE) f.push("redox au bord de K");
  if (Math.abs(ROUTE.q - ROUTE.fauxSansCarre) / ROUTE.q < 0.3) f.push("route : leurre trop proche");
  if (Math.abs(ROUTE.q - K) / K < 0.3) f.push("route : Q_r trop proche de K");
  if (Math.abs(B17.qi - B17.fauxUnSeul) / B17.qi < 0.3) f.push("bac 2017 : leurre trop proche de la valeur");
  if (Math.abs(redoxEtat(1)[1] - REDOX.niEq) / REDOX.niEq > 1e-9) f.push("redox : [Ni²⁺] à l’équilibre faux");
  return f;
})();

/** Q_r pour l’affichage : deux chiffres, ou trois si l’arrondi à deux s’écarte de plus de 1,5 % (0,125 ; 0,25 ; 0,44 ; 1,0 ; 50) */
export function qAff(q) {
  if (q >= 100 || q < 1e-3) return sciH(q, 1);
  const dec = (v, c) => { const e = Math.floor(Math.log10(Math.abs(v))); return Math.max(0, c - 1 - e); };
  const d2 = dec(q, 2), r2 = Number(q.toFixed(d2));
  if (Math.abs(r2 - q) / q <= 0.015) return fr(q, d2);
  return fr(q, dec(q, 3));
}
/** une quantité en mmol : 1,0 ; 0,67 ; 1,33 ; 0,050 */
export function nAff(v) {
  v = Math.round(v * 1e9) / 1e9;   // 0,1 ou 1 à un flottant près : toujours 0,10 et 1,0
  const dec = (c) => Math.max(0, c - 1 - Math.floor(Math.log10(Math.abs(v))));
  const d = v >= 1 ? (v >= 10 ? 0 : (Math.abs(v - Math.round(v)) < 1e-9 ? 1 : 2)) : (Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 && v < 0.1 ? 3 : 2);
  return fr(v, d);
}

/* ---------- Outils de scène adaptés à la leçon ---------- */
export function outilsEs(ctx) {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    t.__fs = fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 54, t || "", "es-t s-ink", "middle", 28);
    const S = lab(g, x, 88, s || "", "es-s s-c", "middle", 24);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}
