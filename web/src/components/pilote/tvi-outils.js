/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le théorème des valeurs intermédiaires », seconde partie du chapitre « limites et continuité » :
 * les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur n'est écrite à la main ailleurs, chacune sort d'un calcul d'ici (plan d'auteur :
 * docs/refonte/specs/tvi.md, §9.1 « contrôles faits à la main », que ce code refait).
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, [C] construction de la leçon.
 *  1. [C] Le sentier (énigme) : situation modèle, sans source à citer. L'origine de l'énigme est une
 *     source secondaire ([S], Koestler d'après Duncker) : la leçon ne la nomme pas.
 *  2. [V] Bernard Bolzano, Prague, 1817 : « wenigstens eine reelle Wurzel », au moins une racine réelle
 *     (S. Russ, The Mathematical Works of Bernard Bolzano, Oxford University Press, 2004, p. x). Seul ce
 *     fragment s'affiche ; le titre entier est lu dans Russ, non sur l'imprimé de 1817.
 *  3. [V] Sujets de bac, Sciences expérimentales, session normale : 2021, exercice 1, question 2 ;
 *     2024, problème, partie II, question 3-c ; 2020, problème, question 6 ; 2022, problème, question 7-a
 *     (docs/sujets/maths/, statut vérifié). Aucun énoncé SM n'est affiché.
 *  4. [C] Les fonctions des figures (listes fermées ci-dessous) sont des constructions de la leçon.
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.2.2 à 1.2.4) et maths-sm.yaml (1.2.2 à 1.2.5,
 * 1.2.7 pour l'existence seulement), voir le plan d'auteur §1.2.
 */
import { fr, ent, M, NB, outilsScene } from "./exponentielle-outils";
import { TN, fracTxt, fracTex, sig3, fmt, NICE } from "./limites-outils";
export { fr, ent, M, NB, outilsScene, TN, fracTxt, fracTex, sig3, fmt, NICE };

/** une racine par dichotomie : f change de signe sur [a ; b] */
export function racine(fn, a, b, n = 80) {
  let lo = a, hi = b, flo = fn(lo);
  for (let i = 0; i < n; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm < 0) === (flo < 0)) { lo = m; flo = fm; } else hi = m; }
  return (lo + hi) / 2;
}
/** les changements de signe de fn sur [a ; b], par balayage puis dichotomie */
export function zeros(fn, a, b, N = 2000) {
  const out = []; let x0 = a, y0 = fn(a);
  for (let i = 1; i <= N; i++) { const x1 = a + ((b - a) * i) / N, y1 = fn(x1); if (y0 === 0 || (y0 < 0) !== (y1 < 0)) out.push(racine(fn, x0, x1)); x0 = x1; y0 = y1; }
  return out;
}

/* ---------- 1. l'énigme : le sentier ---------- */
export const SENT = { t0: 8, t1: 17, km: 12 };                   // départ, arrivée (h) ; longueur du sentier (km)
const U = (t) => (t - SENT.t0) / (SENT.t1 - SENT.t0);
/** premier jour : la distance au village, strictement croissante sur ]0 ; 1[ */
const mU = (u) => SENT.km * (3 * u * u - 2 * u ** 3);
/** second jour : la distance au village au rythme r, strictement décroissante */
const nU = (u, r) => SENT.km * (1 - Math.max(0, u) ** r);
export const m1 = (t) => mU(U(t));
export const n1 = (t, r) => nU(U(t), r);
/** le demi-tour sans pause du premier jour (retour-combien), dt de 0 à 1 */
const creux = (u) => 6 * Math.exp(-(((u - 0.75) / 0.05) ** 2));
export const mDt = (t, dt) => mU(U(t)) - dt * creux(U(t));
/** la dérivée du premier jour avec demi-tour, en u */
const dm2 = (u) => 72 * u * (1 - u) + 4800 * (u - 0.75) * Math.exp(-(((u - 0.75) / 0.05) ** 2));
/** les croisements de deux trajets : [{ t, y }] */
export const croisements = (fa, fb) => zeros((t) => fa(t) - fb(t), SENT.t0, SENT.t1).map((t) => ({ t, y: fa(t) }));
export const R_PARI = 2;                                          // le rythme du pari
export const CRANS_R = [0.5, R_PARI, 4];                          // les trois crans du curseur (r = 1 est exclu : le milieu)
export const R_TXT = ["rapide, puis lent", "lent, puis rapide", "très lent, puis très rapide"];
export const cross = (r, dt = 0) => croisements((t) => mDt(t, dt), (t) => n1(t, r))[0];
/** « 13 h 22 » : l'heure décimale arrondie à la minute */
export const heure = (t) => { let h = Math.floor(t), mn = Math.round((t - h) * 60); if (mn === 60) { h++; mn = 0; } return `${h}${NB}h${NB}${String(mn).padStart(2, "0")}`; };
export const CROIS = CRANS_R.map((r) => cross(r));                // les trois croisements du curseur
export const CROIS_PARI = cross(R_PARI);
export const KM_PARI = CROIS_PARI.y;                              // 7,7 km : lu seulement au retour
/** le demi-tour : les heures où m₂′ change de signe (il repart, puis il redescend) */
const ZDM = zeros(dm2, 0.05, 0.95, 4000);
export const DEMI_TOUR = { redescend: SENT.t0 + 9 * ZDM[0], repart: SENT.t0 + 9 * ZDM[1] };
export const CROIS_3 = croisements((t) => mDt(t, 1), (t) => n1(t, R_PARI));
export const D_PAS = (() => {                                      // d = m − n : les valeurs aux bornes du jour
  const d = (t) => m1(t) - n1(t, R_PARI);
  return { a: d(SENT.t0), b: d(SENT.t1), fn: d };
})();
// contrôles : exactement trois croisements, deux changements de sens (aucune pause), 0 ≤ m₂ ≤ 12
if (ZDM.length !== 2 || CROIS_3.length !== 3) throw new Error("tvi : le demi-tour doit donner deux changements de sens et trois croisements");
for (let i = 0; i <= 2000; i++) { const t = SENT.t0 + (9 * i) / 2000, y = mDt(t, 1); if (y < -1e-6 || y > SENT.km + 1e-6) throw new Error("tvi : le trajet sort du sentier"); }
if (Math.abs(D_PAS.a + SENT.km) > 1e-9 || Math.abs(D_PAS.b - SENT.km) > 1e-9) throw new Error("tvi : d(8) et d(17) valent ±12");
if (CROIS.some((c) => Math.abs(c.y - SENT.km / 2) < 0.05)) throw new Error("tvi : un rythme croise au milieu");

/* ---------- 2. les fonctions des figures (listes fermées) ---------- */
export const A = { x: 0, y: -2 }, B = { x: 4, y: 3 };             // les deux points de la figure-clé
export const K_ENTRE = -1;                                         // la valeur visée de `entre`
/** saut : deux morceaux, aucune annulation */
export const SAUT = { x0: 2, bas: -2, haut: 2 };
export const fSautG = (x) => SAUT.bas + x / 4;
export const fSautD = (x) => SAUT.haut + x / 4;
SAUT.gauche = fSautG(SAUT.x0);                                     // −1,5 : le cercle vide
SAUT.droite = fSautD(SAUT.x0);                                     // 2,5 : le point plein
/** lisse et mono : une courbe d'un seul trait de A à B, strictement croissante */
export const fLisse = (x) => A.y + (B.y - A.y) * (x / B.x) ** 1.5;
export const C_ENTRE = racine((x) => fLisse(x) - K_ENTRE, 0, 4); // ≈ 1,37
export const Z_MONO = racine(fLisse, 0, 4);                       // ≈ 2,17
/** cub : trois racines, de A à B */
export const CUB = (() => {
  const r1 = 0.5, r2 = 1.8, p = (x) => (x - r1) * (x - r2);
  const u = A.y / -p(0), v = B.y / p(4);                    // a·r₃ et a·(4 − r₃)
  const a = (u + v) / 4, r3 = u / a;
  return { a, r: [r1, r2, r3] };
})();
export const fCub = (x) => CUB.a * (x - CUB.r[0]) * (x - CUB.r[1]) * (x - CUB.r[2]);
export const MILIEU_CUB = fCub((A.x + B.x) / 2);                   // ≈ −0,27 : le milieu n'est pas une racine
export const K_TVI = 1;                                            // la valeur k de l'étape qui nomme le théorème, entre f(a) et f(b)
if (!(K_TVI > A.y && K_TVI < B.y) || Math.abs(MILIEU_CUB) < 0.05) throw new Error("tvi : la cubique de Bolzano");
/** tab : décroissante de (0 ; 4) à (3 ; −2) */
export const TAB = { a: 0, b: 3, ya: 4, yb: -2, k: 1 };
export const fTab = (x) => TAB.ya + (TAB.yb - TAB.ya) * (x / TAB.b) ** 1.3;
export const C_TAB = racine((x) => fTab(x) - TAB.k, 0, 3);
/** dec : décroissante de (1 ; 5) à (4 ; −1) */
export const DEC = { a: 1, b: 4, ya: 5, yb: -1 };
export const fDec = (x) => DEC.ya + (DEC.yb - DEC.ya) * ((x - DEC.a) / (DEC.b - DEC.a)) ** 0.8;
/** parab : q(x) = x² sur [−3 ; 2] */
export const PARAB = { a: -3, b: 2 };
export const fParab = (x) => x * x;
PARAB.ya = fParab(PARAB.a); PARAB.yb = fParab(PARAB.b);            // 9 ; 4
PARAB.min = 0; PARAB.max = Math.max(PARAB.ya, PARAB.yb);           // 0 ; 9
/** ouv : f(x) = 2 − 1/x sur ]0 ; +∞[ */
export const OUV = { l: 2 };
export const fOuv = (x) => OUV.l - 1 / x;
export const Z_OUV = racine(fOuv, 0.01, 10);                       // 0,5
/** fx : f(x) = 0,5 − 0,3x² sur [0 ; 1], et la droite y = x */
export const FX = { a: 0, b: 1 };
export const fFx = (x) => 0.5 - 0.3 * x * x;
FX.fa = fFx(FX.a); FX.fb = fFx(FX.b);                              // 0,5 ; 0,2
FX.phiA = FX.fa - FX.a; FX.phiB = FX.fb - FX.b;                    // 0,5 ; −0,8
export const ALPHA_FX = racine((x) => fFx(x) - x, 0, 1);
/** sgn : s(x) = 1,2 − x − 0,1x³, strictement décroissante, s(α) = 0 */
export const fSgn = (x) => 1.2 - x - 0.1 * x ** 3;
export const ALPHA_SGN = racine(fSgn, 0, 3);
/** g3 : g(x) = x³ + x − 1, la fonction d'encadrer (SExp 2020 N, problème, 6 : la forme) */
export const G3 = { a: 0, b: 1, lo: 0.6, hi: 0.7 };
export const fG3 = (x) => x ** 3 + x - 1;
G3.ga = fG3(G3.a); G3.gb = fG3(G3.b); G3.glo = fG3(G3.lo); G3.ghi = fG3(G3.hi);
export const ALPHA_G3 = racine(fG3, 0, 1);
if (!(G3.glo < 0 && G3.ghi > 0 && ALPHA_G3 > G3.lo && ALPHA_G3 < G3.hi)) throw new Error("tvi : l'encadrement de g");
/** p3 : p(x) = x³ + 2x − 2 sur [0 ; 1], la dichotomie (partie 9) */
export const fP3 = (x) => x ** 3 + 2 * x - 2;
export const P3 = { a: 0, b: 1 };
P3.pa = fP3(P3.a); P3.pb = fP3(P3.b);                              // −2 ; 1
export const ALPHA_P3 = racine(fP3, 0, 1);
/** les étapes de la dichotomie : n = 0 est [0 ; 1] ; on garde la moitié où le signe change */
export const DICHO = (() => {
  const L = []; let a = P3.a, b = P3.b;
  L.push({ n: 0, a, b, m: null, pm: null });
  for (let n = 1; n <= 7; n++) { const m = (a + b) / 2, pm = fP3(m); if (pm < 0) a = m; else b = m; L.push({ n, a, b, m, pm, garde: pm < 0 ? "droite" : "gauche" }); }
  return L;
})();
export const N_DICHO = DICHO.length - 1;                           // 7
export const dichoLarg = (n) => (P3.b - P3.a) / 2 ** n;           // la largeur après n coupes
export const SEUIL_DICHO = 0.01;
/** dicho-etapes : combien de coupes pour que la largeur d'un intervalle de largeur w soit au plus ε */
export const coupes = (w, eps) => { let n = 0; while (w / 2 ** n > eps + 1e-12) n++; return n; };
export const ETAPES = { a: 5, b: 7 };
ETAPES.w = ETAPES.b - ETAPES.a;                                    // 2
ETAPES.rep = coupes(ETAPES.w, SEUIL_DICHO);                        // 8
ETAPES.faux = coupes(1, SEUIL_DICHO);                              // 7 : la largeur de départ lue 1
ETAPES.divDix = coupes(ETAPES.w, SEUIL_DICHO * 10);                // 5 (jamais affiché)
ETAPES.petit = 2;                                                  // une coupe par décimale : 2
if (DICHO[N_DICHO].b - DICHO[N_DICHO].a >= SEUIL_DICHO || DICHO[N_DICHO - 1].b - DICHO[N_DICHO - 1].a < SEUIL_DICHO) throw new Error("tvi : la dichotomie du curseur doit passer sous 0,01 à n = 7");
if (DICHO.slice(1).some((d) => Math.abs(d.pm) < 1e-3)) throw new Error("tvi : un milieu annule p");

/** le bac 2021 N, exercice 1, question 2 : h(x) = e^{2x} + e^x + 4x sur [−1, 0] */
export const fH = (x) => Math.exp(2 * x) + Math.exp(x) + 4 * x;
export const Z_H = racine(fH, -1, 0);                              // ≈ −0,315
export const H_LEURRES = [Math.exp(-2) + Math.exp(-1) + 4, Math.exp(2) + Math.exp(1) - 4];   // tous deux > 0
if (!(fH(-1) < 0 && fH(0) > 0 && H_LEURRES.every((v) => v > 0))) throw new Error("tvi : le bac 2021");
/** le bac 2024 N, problème, II 3-c : f(x) = x + 1 − ln(eˣ − x) sur ]−1, 0[ */
export const fB24 = (x) => x + 1 - Math.log(Math.exp(x) - x);
export const Z_B24 = racine(fB24, -1, 0);                          // ≈ −0,784
export const B24 = { fm1: fB24(-1), f0: fB24(0), fp1: fB24(1), leurre: Math.exp(-1) - 1 };   // −0,313 ; 1 ; 1,459 ; e⁻¹ − 1 < 0 (ln non défini)
if (!(B24.fm1 < 0 && B24.f0 > 0 && B24.leurre < 0 && Math.abs(Z_B24 + 0.5) > 0.1)) throw new Error("tvi : le bac 2024");
/** le bac 2024 N, filière SM, exercice 1, question 7 : f(x) = ln(x)/(x² − 1), f(1) = 1/2, et la droite y = x − 1 */
export const fSM24 = (x) => (Math.abs(x - 1) < 1e-9 ? 0.5 : Math.log(x) / (x * x - 1));
export const Z_SM24 = racine((x) => fSM24(x) - x + 1, 1, 2);       // ≈ 1,36
if (!(fSM24(2) - 1 < 0 && Z_SM24 > 1.3 && Z_SM24 < 1.4)) throw new Error("tvi : le bac 2024 SM");
/** boite : trois fonctions sur [0 ; 2] */
export const BOITE = { a: 0, b: 2, polU: 1, polV: 3 };
export const fU = (x) => (x + 1) / (x - BOITE.polU);
export const fV = (x) => (x + 1) / (x - BOITE.polV);
export const fW = (x) => (x < 1 ? 2 : x);
BOITE.limW = 2; BOITE.valW = fW(1);                                // 2 ; 1
/** sav-test : x² + 1 si x < 1 ; 3x − 1 si x ≥ 1 */
export const SAV = { a: 1, gauche: (x) => x * x + 1, droite: (x) => 3 * x - 1 };
SAV.limG = SAV.gauche(SAV.a); SAV.val = SAV.droite(SAV.a);         // 2 ; 2
SAV.tex = { g: "*x*^{2} + 1", d: "3*x* − 1" };

/* ---------- 3. les fenêtres de la scène `courbe` ---------- */
const lerp = (a, b, t) => a + (b - a) * t;
/** la fenêtre de la dichotomie à l'étape n (fractionnaire en route) : centrée sur [a ; b], largeur 1,4 fois celle de l'étape */
const dichoFen = (n) => {
  const i = Math.max(0, Math.min(N_DICHO, n)), i0 = Math.floor(i), i1 = Math.min(N_DICHO, i0 + 1), t = i - i0;
  const a = lerp(DICHO[i0].a, DICHO[i1].a, t), b = lerp(DICHO[i0].b, DICHO[i1].b, t), c = (a + b) / 2, w = 0.7 * (b - a);
  const ya = fP3(c - w), yb = fP3(c + w), pad = 0.25 * Math.abs(yb - ya);
  return { x0: c - w, x1: c + w, y0: Math.min(ya, yb) - pad, y1: Math.max(ya, yb) + pad };
};
export const FEN = {
  sentier: () => ({ x0: 8, x1: 17, y0: 0, y1: SENT.km, tmx: 9.5 }),     // une graduation par heure
  dif: () => ({ x0: 7.6, x1: 17.4, y0: -1.12 * SENT.km, y1: 1.12 * SENT.km, tmx: 11 }),
  saut: () => ({ x0: -0.5, x1: 4.5, y0: -3, y1: 4 }),
  lisse: () => ({ x0: -0.5, x1: 4.5, y0: -3, y1: 4 }),
  cub: () => ({ x0: -0.5, x1: 4.5, y0: -3, y1: 4 }),
  mono: () => ({ x0: -0.5, x1: 4.5, y0: -3, y1: 4 }),
  tab: () => ({ x0: -0.5, x1: 3.5, y0: -3, y1: 5 }),
  dec: () => ({ x0: -1, x1: 5, y0: -2, y1: 6 }),
  parab: () => ({ x0: -4, x1: 3, y0: -1.5, y1: 10 }),
  ouv: () => ({ x0: -0.5, x1: 6, y0: -6, y1: 3 }),
  fx: () => ({ x0: -0.3, x1: 1.3, y0: -1, y1: 1 }),
  sgn: () => ({ x0: -3, x1: 4, y0: -4, y1: 5 }),
  g3: () => ({ x0: -0.2, x1: 1.2, y0: -1.4, y1: 1.4 }),
  p3: (p) => dichoFen(p.n),
  boite: () => ({ x0: -0.5, x1: 2.5, y0: -4, y1: 2 }),
  bac21e: () => ({ x0: -1.4, x1: 0.4, y0: -4.5, y1: 3 }),
  bac24: () => ({ x0: -1.5, x1: 0.5, y0: -1.4, y1: 1.4 }),
  sm24: () => ({ x0: 0.8, x1: 2.2, y0: -0.3, y1: 1.2 }),
  rappel: () => ({ x0: -2, x1: 3, y0: -6, y1: 5 }),
};

/* ---------- 4. le bilan : trois copies ---------- */
export const BIL = {
  q1: { a: 0, b: 2, fa: -1, fb: 3 },                               // continue, signes contraires, unicité affirmée
  q2: { p: (x) => x ** 3 - 3 * x + 1, a: 0, b: 1 },                // f(0) = 1 > 0, f(1) = −1 < 0
  q3: { a: 2, b: 5, fa: 7, fb: 1 },                                // décroissante : f([2 ; 5]) = [1 ; 7]
};
BIL.q2.tex = "*x*^{3} − 3*x* + 1";
BIL.q2.fa = BIL.q2.p(BIL.q2.a); BIL.q2.fb = BIL.q2.p(BIL.q2.b);
/** le rappel : f continue sur [−1 ; 2], f(−1) = 3 et f(2) = −4 (k = 0 est entre les deux, dans l'ordre inverse) */
export const RAPPEL = { a: -1, b: 2, fa: 3, fb: -4 };
if (!(RAPPEL.fa > 0 && RAPPEL.fb < 0)) throw new Error("tvi : le rappel");
if (!(BIL.q2.fa > 0 && BIL.q2.fb < 0 && BIL.q3.fa > BIL.q3.fb)) throw new Error("tvi : les copies du bilan");
/** la solution de q2 est unique dans ]0 ; 1[ : la conclusion de la copie est juste, c'est sa rédaction qui manque */
export const Q2_RACINES = zeros(BIL.q2.p, -3, 3).filter((x) => x > 0 && x < 1);
if (Q2_RACINES.length !== 1) throw new Error("tvi : q2 doit avoir une seule racine dans ]0 ; 1[");
