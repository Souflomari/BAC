/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La fonction logarithme népérien : étude et limites » (séance 2 du logarithme) : les outils et les
 * données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes et au script TOUS les nombres que la leçon affiche :
 * aucune valeur n'est écrite à la main ailleurs, chacune sort d'un calcul d'ici (plan d'auteur :
 * docs/refonte/specs/ln-fonction.md, §9.1 « contrôles faits à la main », que ce code refait ou vérifie).
 *
 * SOURCES — [V] vérifié sur la source citée, [C] construction de la leçon.
 *  1. [V] Distance Terre-Lune : demi-grand axe 384 400 km (NASA, Moon Fact Sheet,
 *     https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html, « Semimajor axis (10^6 km) 0.3844 »).
 *  2. [V] Nicolaus Mercator, Logarithmotechnia, 1668 : la série ln(1 + x) = x − x²/2 + x³/3 − … (MacTutor,
 *     https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Nicolaus/). Lue sur MacTutor, non sur
 *     l'imprimé : ni le lieu de publication ni d'autres noms ne sont affichés.
 *  3. [V] Sujets de bac, Sciences expérimentales, session normale : 2021, problème, questions 1, 2-a, 2-b ;
 *     2023, problème, questions 1-b, 1-c, 1-d ; 2020, exercice 3, 1-c (docs/sujets/maths/fonction-logarithme.md
 *     et limites-continuite.md, statut vérifié). Aucun énoncé SM n'est affiché.
 *  4. [C] L'énigme de la feuille, les fonctions des figures (listes fermées ci-dessous).
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (1.2.6, 1.2.7, 1.2.13, 1.2.18, 1.2.19, 1.2.22) et
 * maths-sm.yaml (1.3.2, 1.3.3, 1.3.6, 1.3.11, 1.3.16), voir le plan d'auteur §1.3.
 */
import { fr, ent, M, NB, outilsScene, sciF } from "./exponentielle-outils";
import { TN, fracTxt, fracTex, sig3, fmt, NICE } from "./limites-outils";
export { fr, ent, M, NB, outilsScene, sciF, TN, fracTxt, fracTex, sig3, fmt, NICE };

/** une racine par dichotomie : fn change de signe sur [a ; b] */
export function racine(fn, a, b, n = 90) {
  let lo = a, hi = b, flo = fn(lo);
  for (let i = 0; i < n; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm < 0) === (flo < 0)) { lo = m; flo = fm; } else hi = m; }
  return (lo + hi) / 2;
}
const LN = Math.log;

/* ---------- 0. ce qu'il faut savoir ---------- */
export const SAV = { x: 0.5, pente: 1 / 0.5, hauteur: LN(0.5), abscisse: 0.5 };   // pente de ln en 0,5 : 2

/* ---------- 1. l'énigme de la feuille ---------- */
export const H_CRANS = [5, 10, 15, 20, 25];                       // les hauteurs visées, en cm
export const H_PARI = 25;
export const distCm = (h) => Math.exp(h);                         // la distance (cm) où ln atteint la hauteur h (cm)
/** une longueur donnée en cm : 148 cm, 1,5 m, 220 m, 33 km, 4 852 km, 5,2 × 10^{16} km */
export function lenTxt(cm) {
  if (cm < 100) return `${fr(cm, 0)}${NB}cm`;
  const m = cm / 100;
  if (m < 1000) return `${fr(m, m < 10 ? 1 : 0)}${NB}m`;
  const km = m / 1000;
  return km < 1e7 ? `${fr(km, 0)}${NB}km` : `${sciF(km, 1)}${NB}km`;
}
/** « 1,5 m » à la hauteur de 5 cm : l'écran dit la distance, jamais e^H */
export const lectureH = (h) => `*H* = ${h}${NB}cm : *x* ≈ ${lenTxt(distCm(h))}`;
export const LUNE_KM = 384400;
export const KM_25 = distCm(25) / 1e5;                            // ≈ 720 049 km
export const FOIS_LUNE = KM_25 / LUNE_KM;                         // ≈ 1,87
if (!(FOIS_LUNE > 1.8 && FOIS_LUNE < 2)) throw new Error("ln-fonction : « presque deux fois la distance Terre-Lune »");
export const H_DOUBLE = 50;
export const CM_25 = distCm(H_PARI);                              // e^25 cm ≈ 7,2 × 10^{10} cm
export const CM_50 = distCm(H_DOUBLE);                            // (e^25)² cm ≈ 5,2 × 10^{21} cm
export const KM_50 = distCm(H_DOUBLE) / 1e5;                     // (e^25)² cm ≈ 5,2 × 10^16 km
if (Math.abs(KM_50 / (KM_25 * KM_25 * 1e5) - 1) > 1e-9) throw new Error("ln-fonction : e^50 = (e^25)²");
export const N_36 = H_PARI / Math.LN2;                            // 36,07 : le raisonnement du pari
/** la fenêtre horizontale de la feuille : 12 cm au départ, puis un peu plus que la distance de la hauteur h */
export const xMaxFeuille = (h) => Math.max(12, 1.12 * distCm(h));
export const FEUILLE_PTS = [{ x: 1, y: 0 }, { x: Math.E, y: 1 }, { x: 10, y: LN(10) }];   // (1 ; 0), (e ; 1), (10 ; 2,3)
export const LN_10 = LN(10);

/* ---------- 2. aux deux bouts ---------- */
export const PTS_SF = [1, 2, 3].map((n) => ({ n, x: 2 ** n, y: n * Math.LN2 }));   // (2 ; 0,69), (4 ; 1,39), (8 ; 2,08)
export const N_1000 = 1500;                                       // ln(2^1500) = 1500 ln 2
export const LN2_1500 = N_1000 * Math.LN2;                        // ≈ 1 039,7
export const SEUIL = 1000;                                        // la hauteur demandée à `sans-fin`
export const N_PIEGE = 1200;                                      // ln(2^1200) lu 1200 : ln 2 oublié
export const LN2_PIEGE = N_PIEGE * Math.LN2;                      // ≈ 831,8
if (!(LN2_1500 > SEUIL && LN2_PIEGE < SEUIL && N_PIEGE > SEUIL)) throw new Error("ln-fonction : 2^1500 dépasse 1000, 2^1200 non");
export const LO_DEBUT = 0.6, LO_FIN = 0.03;                       // l'abscisse où la courbe de ln commence d'être tracée
export const LN_LO_DEBUT = LN(LO_DEBUT);                          // −0,51 : rien sous y = −0,5
if (!(LN_LO_DEBUT > -0.52 && LN_LO_DEBUT < -0.5)) throw new Error("ln-fonction : la courbe de départ s'arrête vers y = −0,5");

/* ---------- 3. près de 1 ---------- */
export const ecartTan = (x) => x - 1 - LN(x);                     // g(x) = (x − 1) − ln x ≥ 0
export const ECARTS_X = [0.4, 2.5, 3.5];                          // le dernier : sa tangente (y = 2,5) reste dans le cadre de ln
export const G_MIN = ecartTan(1);                                 // 0
export const tauxLn = (h) => LN(1 + h) / h;                       // ln(1 + h)/h
export const H_DEBUT = 1, H_FIN = 0.05;
export const H_ROWS = [1, 0.5, 0.1, 0.05];
export const tauxTxt = (h) => `*h* = ${fr(h, h >= 1 ? 0 : h >= 0.1 ? 1 : 2)} : ${fr(tauxLn(h), 3)}`;
export const T_TROIS = { lim: 3 };                                // ln(1 + 3x)/x → 3
export const X_SIGNE = 0.5;                                       // un x de ]0, 1[ pour essayer le signe de g′
export const MERC_X = 0.1;
export const MERC_PT = { x: 1 + MERC_X, y: LN(1 + MERC_X) };      // (1,1 ; 0,0953)
export const MERC_LECT = `*x* = ${fr(MERC_X, 1)} : ln ${fr(1 + MERC_X, 1)} ≈ ${fr(MERC_PT.y, 3)}`;
if (Math.abs(MERC_PT.y - 0.09531) > 1e-4) throw new Error("ln-fonction : ln 1,1 ≈ 0,0953");

/* ---------- 4. très loin ---------- */
export const ratioLn = (x) => LN(x) / x;
export const LX_DEBUT = LN(3) / Math.LN10;                        // x = 3 : lx = log10 x
export const COURSE_ROWS = [10, 100, 1000, 1e6];
/** ln x / x, à lire : 0,23 ; 0,046 ; 0,0069 ; 1,4 × 10^{−5} */
export const fRatio = (v) => (v >= 0.1 ? fr(v, 2) : v >= 0.01 ? fr(v, 3) : v >= 0.001 ? fr(v, 4) : sciF(v, 1));
export const XL = (v) => (v >= 1e6 ? "10^{6}" : fr(v, 0));
/** x dans la colonne de la course : entier jusqu'à 10^4, puis notation scientifique (jamais 10^6 pour un x plus petit) */
export const xCol = (x) => (x < 1e5 ? fr(x, x < 10 ? 1 : 0) : x === 1e6 ? XL(x) : sciF(x, 1));
export const racineX = (x) => Math.sqrt(x);
export const PREUVE_X = 100;                                      // un x pour illustrer : ln x < 2√x
if (!(LN(PREUVE_X) < 2 * Math.sqrt(PREUVE_X))) throw new Error("ln-fonction : ln x < 2√x");
// ln x − 2√x a pour maximum −2 (atteint en x = 4) : toujours négatif
export const MAX_LN_MOINS = (() => { let m = -1e9; for (let x = 0.01; x < 500; x += 0.01) m = Math.max(m, LN(x) - 2 * Math.sqrt(x)); return m; })();
if (!(MAX_LN_MOINS < -1.9 && MAX_LN_MOINS > -2.1)) throw new Error("ln-fonction : ln x − 2√x ≤ −2");
export const DROITES = [0.5, 0.1];                                // y = 0,5x et y = 0,1x
export const X_CROISE = racine((x) => LN(x) - 0.1 * x, 10, 100);  // ≈ 35,77
export const X_CROISE_BAS = racine((x) => LN(x) - 0.1 * x, 0.5, 2);   // ≈ 1,118
export const X_BRANCHE = 60;
export const FOIS_RETOUR = 2;

/* ---------- 6. ln d'une fonction ---------- */
export const FN_U1 = (x) => LN(x * x + 1);
export const FN_U2 = (x) => LN(x * x - 4 * x + 5);
export const FN_U3 = (x) => LN(3 * x);
export const U2_MIN = { x: 2, y: FN_U2(2) };                      // (2 ; 0)
if (Math.abs(U2_MIN.y) > 1e-12) throw new Error("ln-fonction : le minimum de ln(x² − 4x + 5) est 0 en 2");

/* ---------- 7. l'étude de f(x) = (ln x)/x ---------- */
export const F_ET = (x) => LN(x) / x;
export const F_MAX = { x: Math.E, y: 1 / Math.E };                // (e ; 1/e)
export const K_ET = 1 / 4;
export const SOLS_ET = [racine((x) => F_ET(x) - K_ET, 1, Math.E), racine((x) => F_ET(x) - K_ET, Math.E, 60)];   // 1,43 et 8,61
if (!(SOLS_ET[0] > 1.42 && SOLS_ET[0] < 1.44 && SOLS_ET[1] > 8.6 && SOLS_ET[1] < 8.62)) throw new Error("ln-fonction : f(x) = 1/4 en 1,43 et 8,61");
export const dF_ET = (x) => (1 - LN(x)) / (x * x);

/* ---------- 8. au bac ---------- */
export const F21 = (x) => (x > 0 ? 2 * x * LN(x) - 2 * x : 0);   // SExp 2021 N : f(0) = 0, f(x) = 2x ln x − 2x
export const F21_MIN = { x: 1, y: F21(1) };                        // (1 ; −2)
export const F21_E = F21(Math.E);                                  // 0
export const F19 = (x) => x + 0.5 - LN(x) + 0.5 * LN(x) ** 2;     // SExp 2019 N
export const F23 = (x) => 2 - 2 / x + (1 - LN(x)) ** 2;           // SExp 2023 N
export const B23 = { t: 0.04, tln: Math.sqrt(0.04) * LN(Math.sqrt(0.04)) };

/* ---------- 9. le logarithme décimal ---------- */
export const LOG = (x) => LN(x) / LN(10);
export const LOG2 = LOG(2);                                       // 0,30103
export const LOG_CALC = { m: 2, k: 5, val: 5 + LOG(2), lnVal: LN(2e5) };    // 5,30 et 12,21
export const LOG_EQ = { a: 300, m: 3, k: 2, x: LOG(300), lnx: LN(300) };   // 300 = 3 × 10² ; 2,48 et 5,70
if (Math.abs(LOG_CALC.val - 5.30103) > 1e-5 || Math.abs(LOG_EQ.x - 2.47712) > 1e-5) throw new Error("ln-fonction : log 2 ≈ 0,30103, log 300 ≈ 2,4771");

/* ---------- 10. le bilan : trois copies fautives ---------- */
export const Q2 = { a: 2, b: 1 };                                 // (ln(2x + 1))′ = 2/(2x + 1)

/* ---------- les graduations (partagées par les deux scènes à repère) ---------- */
const PAS = []; for (let e = -4; e <= 18; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
/** le pas le plus lisible de [lo ; hi] : de 3 à 9 graduations */
export function graduations(lo, hi, nmin = 3, nmax = 9) {
  const span = hi - lo;
  if (!(span > 0) || !Number.isFinite(span)) return [];
  let best = null, bestA = 0, near = null, nearD = Infinity;
  for (const s of PAS) {
    const n = span / s, a = clamp((n - nmin) / 0.6, 0, 1) * clamp((nmax - n) / 1.5, 0, 1);
    if (a > bestA) { bestA = a; best = s; }
    // repli : le pas dont le nombre de graduations est le plus proche de [nmin ; nmax] (jamais le plus fin de la liste)
    const d = n < nmin ? nmin - n : n > nmax ? n - nmax : 0;
    if (d < nearD) { nearD = d; near = s; }
  }
  if (!best) best = near;
  if (!best) return [];
  const out = [];
  for (let k = Math.ceil(lo / best - 1e-9), k1 = Math.floor(hi / best + 1e-9); k <= k1 && out.length < 40; k++) out.push({ v: +(k * best).toPrecision(10), a: 1, s: best });
  return out;
}
export const etiq = (v, s) => (v === 0 ? "0" : fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))));

/**
 * Les exposants des textes de scène au téléphone. Le noyau remonte chaque texte à 11 px réels, mais l'exposant
 * (un tspan en taille absolue, 0,7 × la taille d'origine) restait à 4 ou 5 px. Au téléphone, l'exposant prend la
 * taille du texte (la feuille ln-fonction.css) et son décalage est multiplié du même rapport que le texte, pour qu'il
 * reste un exposant. Rend un jeu d'outils de scène dont `fx`, `setFx` et `titre` font ce réglage.
 */
export function exposantsTel(O) {
  const PETIT = typeof matchMedia === "function" ? matchMedia("(max-width: 639px)") : null;
  const FLOOR_U = 11 / 0.39;                                      // 11 px réels, sur une toile de 1 000 unités à 390 px
  const vus = new Set();
  // le décalage vers le haut est borné à 0,3 de la taille réelle (11 px) : plus haut, l'exposant d'une graduation barre l'axe,
  // celui d'un titre monte dans le sous-titre. Un titre (titre = true) garde son décalage d'origine.
  const HAUT = 0.3 * FLOOR_U;
  const regle = (t, titre) => {
    if (!t || !t.querySelectorAll) return;
    vus.add(t);
    if (titre) t.__titre = true;
    const k = PETIT && PETIT.matches && !t.__titre ? Math.max(1, FLOOR_U / (t.__fs || 18)) : 1;
    const sps = [...t.querySelectorAll("tspan[dy]")];
    sps.forEach((sp) => { if (sp.dataset.d0 == null) sp.dataset.d0 = sp.getAttribute("dy"); });
    // un seul facteur pour tous les décalages d'un texte : chaque montée reste compensée par la redescente qui la suit
    // (borner la seule montée faisait retomber le texte après l'exposant sous sa ligne de base)
    const monte = sps.reduce((m, sp) => Math.max(m, -+sp.dataset.d0), 0);
    const f = k > 1 && monte > 0 ? Math.min(k, HAUT / monte) : k;
    sps.forEach((sp) => sp.setAttribute("dy", (+sp.dataset.d0 * f).toFixed(1)));
  };
  if (PETIT && PETIT.addEventListener) PETIT.addEventListener("change", () => vus.forEach((t) => { if (t.isConnected) regle(t); else vus.delete(t); }));
  const fx = (...a) => { const t = O.fx(...a); regle(t); return t; };
  const setFx = (t, s) => { const avant = t.__s; O.setFx(t, s); if (t.__s !== avant) regle(t); };
  const titre = (...a) => {
    const r = O.titre(...a), set = r.set;
    regle(r.T, true); regle(r.S, true);
    r.set = (x, y) => { set(x, y); regle(r.T, true); regle(r.S, true); };
    return r;
  };
  return { ...O, fx, setFx, titre };
}
