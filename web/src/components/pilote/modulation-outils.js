/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Ondes électromagnétiques et modulation d'amplitude » : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, ou
 * valeur CALCULÉE à partir d'elle). Les scènes, le script et les gabarits d'exercices importent d'ici.
 * Les outils de formatage et de scène sont repris de la leçon sur la décroissance (`radioactivite-outils.js`),
 * comme l'ont fait les leçons d'électricité.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas montrer à un élève avant relecture (rien de tel ne s'affiche).
 *
 *  1. [V] Sujet 2023, session normale (NS 28F), Exercice 3, §3 « Modulation d'amplitude d'un signal », questions
 *     3-1 (0,5 pt), 3-2-a (0,5), 3-3 (0,5) ; figure 5 : 12 × 8 divisions, repère en L (1 division = 1 ms et 2 V),
 *     enveloppe 6 V / 2 V, T_s = 5 ms, T_p = 0,25 ms. docs/sujets/pc/ondes-em-modulation.md (statut vérifié).
 *  2. [V] Sujet 2025, session normale (NS28F), Exercice 3, partie 3 (« Sélection et démodulation »), questions 3-1
 *     (0,25), 3-2 (0,75), 3-3 (0,5) ; L = 2 mH, f_p = 162 kHz, π² = 10, f_s = 5 kHz, R₀ = 1,5 kΩ ; C₀ = 1 µF vient de
 *     la partie 1 du même sujet (docs/sujets/pc/rc-charge.md). Même fichier que la source 1.
 *  3. [V] Cadres de référence 2025, chapitre « 4- Applications » (PC), « 4- Applications : Production d'ondes
 *     électromagnétiques et communication » (SM) : capacités 1.3.4.1 à 1.3.4.19, mêmes libellés en PC et en SM.
 *  4. [S] Heinrich Hertz, 1886-1889 : un dipôle de deux tiges avec un éclateur, alimenté par une bobine, et un anneau
 *     résonant ouvert sur un petit intervalle (Wikipédia, Heinrich Hertz, lu le 2026-12-11). Aucune date affichée.
 *  5. [S] Marconi, 1901 : réception annoncée de la lettre S à Terre-Neuve, environ 3 500 km, sans confirmation
 *     indépendante ; prix Nobel 1909 avec Braun (Wikipédia, Guglielmo Marconi, lu le 2026-12-11). Fiche `antenne`.
 *  6. Valeurs de la leçon (choix d'auteur, aucune ne vient d'un sujet) : k = 0,25 V⁻¹, P_m = 2,0 V, U₀ = 4,0 V,
 *     S_m = 3,0 V, F_p = 8,0 kHz, f_s = 400 Hz ; écran 10 × 8, 0,5 ms et 1 V par division ; détecteur C = 100 nF.
 *  7. à vérifier (non affiché) : la forme officielle de la condition du détecteur (T_p ≪ τ < T_s, ou ≪ des deux
 *     côtés : on écrit les deux) ; « F_p ≫ f_s » sans chiffre ; la taille d'une antenne de l'ordre de λ (étape
 *     `lambda-voix` coupée, plan §10 point 5) ; la limite d'audition (ordre de grandeur) ; cos a · cos b au programme de
 *     maths ; 2023 N, 3-2-b (non traitée) ; le corrigé officiel de 2025 N, 3-3 ; la définition attendue en 2021 N, Q1.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene };

const DEUX_PI = 2 * Math.PI;
/** un nombre en écriture scientifique, arrondi comme un élève (3,75 → 3,8) */
export const sciR = (x, d = 1) => sciH(x * (1 + 1e-9), d);
export const sciRF = (x, d = 1) => sciF(x * (1 + 1e-9), d);
export const rond = (x, d = 1) => Number((x * (1 + 1e-9)).toFixed(d));

/* ---------- ce qu'il faut savoir ---------- */
// sav-f : dix oscillations en 2,0 ms
export const SAVF = { N: 10, duree: 2.0e-3 };
SAVF.T = SAVF.duree / SAVF.N;                                  // 2,0 × 10⁻⁴ s
SAVF.f = 1 / SAVF.T;                                           // 5,0 × 10³ Hz
SAVF.fMs = 1 / (SAVF.T * 1e3);                                 // 5,0 : T en ms prise pour des secondes
SAVF.fInv = 1 / (SAVF.N / (SAVF.duree * 1e3) * 1e-3);          // 200 Hz : le nombre divisé par la durée pris pour T (5 ms)
// sav-lc : L = 10 mH, C = 1,0 µF
export const SAVLC = { L: 10e-3, C: 1.0e-6 };
SAVLC.T0 = DEUX_PI * Math.sqrt(SAVLC.L * SAVLC.C);             // 6,3 × 10⁻⁴ s
SAVLC.N0 = 1 / SAVLC.T0;                                       // 1,6 × 10³ Hz
SAVLC.N0Racine = 1 / (DEUX_PI * SAVLC.L * SAVLC.C);            // 1,6 × 10⁷ Hz : la racine oubliée

/* ---------- les ondes électromagnétiques ---------- */
export const C_LUM = 3.00e8;                                   // m·s⁻¹
export const F_CADRAN = 540e3;                                 // Hz : le cadran du poste
export const F_AUDITION = 20e3;                                // Hz : ordre de grandeur de la limite d'audition (à situer)
export const RAPPORT_CADRAN = F_CADRAN / F_AUDITION;           // 27
export const D_RELAIS = 3.0e3;                                 // m : l'antenne relais de celerite-em
export const T_RELAIS = D_RELAIS / C_LUM;                      // 1,0 × 10⁻⁵ s
export const T_RELAIS_KM = (D_RELAIS * 1e-3) / C_LUM;          // km non convertis : 1,0 × 10⁻⁸ s
export const T_RELAIS_INV = C_LUM / D_RELAIS;                  // t = c/d : 1,0 × 10⁵ s
export const LAM_MIN = 400e-9, LAM_MAX = 800e-9;               // m : le visible, dans le vide
export const NU_MIN = C_LUM / LAM_MAX, NU_MAX = C_LUM / LAM_MIN; // 3,8 × 10¹⁴ et 7,5 × 10¹⁴ Hz
export const NU_MIN_MICRO = C_LUM / (LAM_MAX * 1e3), NU_MAX_MICRO = C_LUM / (LAM_MIN * 1e3);   // nm lus comme µm
export const NU_MIN_PROD = C_LUM * LAM_MIN, NU_MAX_PROD = C_LUM * LAM_MAX;                      // ν = c·λ
export const LAM_CADRAN = C_LUM / F_CADRAN;                    // 556 m

/* ---------- sinus : 3 divisions de 1 V, 5 divisions de 0,01 ms ---------- */
export const SIN = { Um: 3, sens: 1, base: 0.01e-3, ndivT: 5 };
SIN.T = SIN.ndivT * SIN.base;                                  // 5,0 × 10⁻⁵ s
SIN.f = 1 / SIN.T;                                             // 2,0 × 10⁴ Hz
SIN.crete = 2 * SIN.Um;                                        // 6,0 V : le crête à crête

/* ---------- la figure-clé : l'écran du multiplieur ---------- */
export const K_MULT = 0.25;                                    // V⁻¹
export const PM = 2.0;                                         // V : amplitude de la porteuse
export const KPM = K_MULT * PM;                                // 0,50
export const U0 = 4.0, SM = 3.0;                               // V
export const FP = 8000, FS = 400;                              // Hz
export const TS_ = 1 / FS, TP = 1 / FP;                        // 2,5 ms et 0,125 ms
export const BASE_T = 0.5e-3;                                  // s par division
export const SENS_B = 1, SENS_A = 2;                           // V par division
export const NX = 10, NY = 8;                                  // divisions de l'écran
export const A_AM = KPM * U0;                                  // 2,0 V
export const M_AM = SM / U0;                                   // 0,75
export const UMAX = KPM * (U0 + SM), UMIN = KPM * (U0 - SM);   // 3,5 V et 0,5 V
export const A_LU = (UMAX + UMIN) / 2;                         // 2,0 V : lu sur les extrema
export const M_LU = (UMAX - UMIN) / (UMAX + UMIN);             // 0,75
export const M_FAUX_UMAX = (UMAX - UMIN) / UMAX;               // 0,86
export const NB_OSC = (NX * BASE_T) / TP;                      // 40
export const DUREE_ECRAN = NX * BASE_T;                        // 5,0 ms
export const TS_DIV = TS_ / BASE_T;                            // 5 divisions
export const RAPPORT_FPFS = FP / FS;                           // 20
export const FP_LU_FAUX = 1 / (DUREE_ECRAN * 2 / NB_OSC);      // base lue 1 ms/div : T_p = 0,25 ms → 4,0 kHz
export const FS_LU_FAUX = 1 / (TS_DIV * 2 * BASE_T);           // 200 Hz
export const FP_DEMI = FP / 2;                                 // porteuse-pari : 4,0 kHz
export const FP_LENT = 1200;                                   // F-grand-pari : 1,2 kHz
export const NB_OSC_LENT = (NX * BASE_T) * FP_LENT;            // 6
/** u(t) = U₀ + S_m cos(2π f_s t), tension sur E₂ */
export const uMsg = (t, u0 = U0, sm = SM, fs = FS) => u0 + sm * Math.cos(DEUX_PI * fs * t);
/** l'amplitude signée de u_s : k·P_m·u(t) (négative quand u(t) l'est : l'enveloppe se replie) */
export const ampS = (t, u0 = U0, sm = SM, fs = FS) => KPM * uMsg(t, u0, sm, fs);
/** u_s(t) = k·p(t)·u(t) */
export const uS = (t, u0 = U0, sm = SM, fp = FP, fs = FS) => ampS(t, u0, sm, fs) * Math.cos(DEUX_PI * fp * t);
export const pP = (t, fp = FP) => PM * Math.cos(DEUX_PI * fp * t);
// role-U0 : sans U₀, l'amplitude est kP_m·s(t) et l'enveloppe |s(t)|, deux fois plus rapide
export const T_ENV_SANS_U0 = TS_ / 2;                          // 1,25 ms
// surmodulation : U₀ = 2,0 V
export const U0_SURMOD = 2.0, U0_FRONTIERE = 3.0;
export const M_SURMOD = SM / U0_SURMOD;                        // 1,5
export const BOSSE = KPM * U0_SURMOD * (M_SURMOD - 1);         // 0,5 V : la bosse secondaire A(m − 1)
// les deux instants où l'enveloppe touche zéro (U₀ = 2,0 V) : cos(2π f_s t) = −1/m
export const T_ZERO1 = Math.acos(-1 / M_SURMOD) / (DEUX_PI * FS);          // 0,92 ms
export const T_ZERO2 = (DEUX_PI - Math.acos(-1 / M_SURMOD)) / (DEUX_PI * FS); // 1,58 ms
// conditions : une autre station, S_m = 1,2 V
export const SM_COND = 1.2;
export const U0_COND_FAUX2 = 2 * SM_COND;                      // 2,4 V : l'excursion crête à crête
export const U0_COND_FAUX3 = KPM * SM_COND;                    // 0,60 V : une grandeur de sortie
// rappel : F_p = 1,0 MHz, f_s = 2,0 kHz, U₀ = 2,0 V, S_m = 1,0 V
export const RAP = { Fp: 1.0e6, fs: 2.0e3, U0: 2.0, Sm: 1.0 };
RAP.m = RAP.Sm / RAP.U0;                                       // 0,50
RAP.mFaux = RAP.U0 / RAP.Sm;                                   // 2,0

/* ---------- le spectre ---------- */
export const RAIE_LAT = (A_AM * M_AM) / 2;                     // 0,75 V
export const FS_SPECTRE = 1000;                                // spectre-pari : f_s monte à 1,0 kHz
export const F1_STATION = 540e3, F2_STATION = 549e3;           // stations voisines
export const FS_MAX_STATIONS = (F2_STATION - F1_STATION) / 2;  // 4,5 kHz
export const F_JOINT = (F1_STATION + F2_STATION) / 2;          // 544,5 kHz
// bouchon-pari : trois stations ; la plus basse est la plus haute à l'antenne
export const STATIONS = [{ F: 162e3, h: 2.0 }, { F: 540e3, h: 1.0 }, { F: 1000e3, h: 1.3 }];
export const N0_BOUCHON = 540e3;
export const RESTE_BOUCHON = 0.06;                             // ce qui reste des raies loin de N₀
// accord : L = 0,50 mH, N₀ = 540 kHz, π² = 10
export const PI2 = 10;
export const L_ACCORD = 0.50e-3;
export const C_ACCORD = 1 / (4 * PI2 * L_ACCORD * N0_BOUCHON ** 2);   // 1,7 × 10⁻¹⁰ F

/* ---------- le détecteur : C = 100 nF, R de 0,5 à 25 kΩ ---------- */
export const C_DET = 100e-9;
export const CRANS_R = [500, 2000, 5000, 10000, 25000];        // Ω
export const I_CRAN_CONT = 2;                                  // 5,0 kΩ
export const R_PARI = 25000;                                   // rc-pari
export const tauDe = (R, C = C_DET) => R * C;
export const TAU_PARI = tauDe(R_PARI);                         // 2,5 ms
export const R_COND = CRANS_R[I_CRAN_CONT];                    // 5,0 kΩ
export const TAU_COND = tauDe(R_COND);                         // 0,50 ms
export const RAPPORT_TP = TAU_COND / TP;                       // 4
export const RAPPORT_TS = TS_ / TAU_COND;                      // 5
/** u_C(t) d'un détecteur de crête (diode idéale) : suit u_s quand elle monte, se décharge dans R sinon */
export function simulerUc(R, tmax = DUREE_ECRAN, opts = {}) {
  const { u0 = U0, sm = SM, fp = FP, fs = FS, C = C_DET } = opts;
  const tau = R * C, dt = 1 / (fp * 40), n = Math.ceil(tmax / dt), ts = new Float64Array(n + 1), uc = new Float64Array(n + 1);
  let u = uS(0, u0, sm, fp, fs); ts[0] = 0; uc[0] = Math.max(0, u);
  const e = Math.exp(-dt / tau);
  for (let i = 1; i <= n; i++) { const t = i * dt; u = Math.max(uc[i - 1] * e, uS(t, u0, sm, fp, fs)); ts[i] = t; uc[i] = Math.max(0, u); }
  return { ts, uc };
}
/** la hauteur de u_C aux creux de l'enveloppe, pour un R : sert au contrôle « reste à plus de 2 V » */
export const UC_AU_CREUX = (R) => { const { ts, uc } = simulerUc(R); const i = ts.findIndex((t) => t >= TS_ / 2); return uc[i]; };
/** ce que fait u_C pour un R, mesuré sur la simulation : la chute entre deux sommets de la porteuse près du maximum de l'enveloppe, et la hauteur aux creux */
export const DENTS_SEUIL = 0.3;                                // chute > 30 % du maximum : u_C suit la porteuse
export const CREUX_SEUIL = 0.3;                                // V : u_C finit à moins de 0,3 V de U_min aux creux
export function diagnosticUc(R) {
  const { ts, uc } = simulerUc(R);
  let mn = Infinity, mx = -Infinity;
  for (let j = 0; j < ts.length; j++) if (ts[j] >= TS_ - TP && ts[j] <= TS_) { mn = Math.min(mn, uc[j]); mx = Math.max(mx, uc[j]); }
  const creux = uc[ts.findIndex((t) => t >= TS_ / 2)];
  const chute = mx - mn, dents = chute > DENTS_SEUIL * mx;
  return { chute, dents, creux, rate: !dents && creux > UMIN + CREUX_SEUIL };
}
// continue-pari : u_C entre U_min et U_max, de moyenne A ; la sortie du passe-haut, centrée, d'amplitude A·m
export const SORTIE_AMP = A_AM * M_AM;                         // 1,5 V
export const MOYENNE_UC = A_AM;                                // 2,0 V

/* ---------- les sujets du bac, recopiés de docs/sujets/pc/ondes-em-modulation.md ---------- */
// 2023 N, Ex. 3, §3 (source 1) : figure 5
export const S23 = { divT: 1e-3, divV: 2, nx: 12, ny: 8, Ts: 5e-3, Tp: 0.25e-3, Umax: 6, Umin: 2, bareme: [0.5, 0.5, 0.5] };
S23.A = (S23.Umax + S23.Umin) / 2;                             // 4 V
S23.m = (S23.Umax - S23.Umin) / (S23.Umax + S23.Umin);         // 0,5
S23.fs = 1 / S23.Ts;                                           // 200 Hz
S23.fp = 1 / S23.Tp;                                           // 4 kHz
S23.nOscDiv = S23.divT / S23.Tp;                               // 4 oscillations par division
S23.lat = (S23.A * S23.m) / 2;                                 // 1 V
S23.uMsg = (t) => S23.A * (1 + S23.m * Math.cos(DEUX_PI * t / S23.Ts));
// 2025 N, Ex. 3, partie 3 (source 2)
/* PC 2010 N, deuxième partie, 2-2 (1 pt) : étage X, L = 5,3 mH, C de 13,1 à 52,4 pF, f = 540 kHz ; C d'accord 1,6 × 10⁻¹¹ F, plage 302 à 604 kHz */
export const S10 = { f: 540e3, L: 5.3e-3, C1: 13.1e-12, C2: 52.4e-12 };
S10.C = 1 / (4 * Math.PI ** 2 * S10.L * S10.f ** 2);
S10.f1 = 1 / (2 * Math.PI * Math.sqrt(S10.L * S10.C1)); S10.f2 = 1 / (2 * Math.PI * Math.sqrt(S10.L * S10.C2));
export const S25 = { L: 2e-3, fp: 162e3, fs: 5e3, R0: 1.5e3, C0: 1e-6, bareme: [0.25, 0.75, 0.5] };
S25.C1 = 1 / (4 * PI2 * S25.L * S25.fp ** 2);                  // 4,8 × 10⁻¹⁰ F
S25.C1Faux1 = 1 / (S25.L * S25.fp ** 2);                       // 4π² oublié : 1,9 × 10⁻⁸ F
S25.C1Faux2 = 1 / (4 * PI2 * S25.L * S25.fp);                  // f_p non élevée au carré : 7,7 × 10⁻⁵ F
S25.tau = S25.R0 * S25.C0;                                     // 1,5 × 10⁻³ s
S25.Ts = 1 / S25.fs;                                           // 2,0 × 10⁻⁴ s
S25.Tp = 1 / S25.fp;                                           // 6,2 × 10⁻⁶ s
S25.TsFaux = 1 / (S25.fs / 1e3);                               // kHz non convertis : 1/5 = 0,2 s
S25.rapportTp = S25.tau / S25.Tp;                              // ≈ 243
S25.rapportTs = S25.tau / S25.Ts;                              // 7,5
// bilan : quatre copies
export const Q1 = { Umax: 4.5, Umin: 1.5 };
Q1.m = (Q1.Umax - Q1.Umin) / (Q1.Umax + Q1.Umin);              // 0,50
Q1.copie = (Q1.Umax - Q1.Umin) / Q1.Umax;                      // 0,67
Q1.faux = Q1.Umin / Q1.Umax;                                   // 0,33
export const Q2 = { base: 0.2e-3, nEnv: 5, nOsc: 0.5 };
Q2.fs = 1 / (Q2.nEnv * Q2.base);                               // 1,0 kHz
Q2.fp = 1 / (Q2.nOsc * Q2.base);                               // 10 kHz
Q2.demi = 1 / (Q2.nEnv * Q2.base / 2);                         // 2,0 kHz : la demi-période
export const Q3 = { L: 5.0e-3, fp: 250e3 };
Q3.C = 1 / (4 * PI2 * Q3.L * Q3.fp ** 2);                      // 8,0 × 10⁻¹¹ F
Q3.copie = 1 / (4 * PI2 * Q3.L * Q3.fp);                       // 2,0 × 10⁻⁵ F : le carré oublié
Q3.sans4pi2 = 1 / (Q3.L * Q3.fp);                              // 8,0 × 10⁻⁴ F : 4π² en trop dans la copie fausse
export const Q4 = { Tp: 2.0e-6, Ts: 0.50e-3, RC: 0.10e-3 };
Q4.rapportTp = Q4.RC / Q4.Tp;                                  // 50
Q4.rapportTs = Q4.Ts / Q4.RC;                                  // 5

/* ---------- des écritures pour le panneau ---------- */
export const kHz = (f, d = 1) => `${fr(f / 1e3, d)} kHz`;
export const Hz = (f, d = 0) => `${fr(f, d)} Hz`;
export const msec = (t, d = 1) => `${fr(t * 1e3, d)} ms`;
export const volt = (u, d = 1) => `${fr(u, d)} V`;

/* ---------- les outils de scène : ceux de la leçon sur la décroissance, plus un texte à la taille voulue ---------- */
export function outilsModulation(ctx) {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 26, fsTel = null) {
    const t = fx(parent, x, y, "", cls, anchor);
    // au téléphone, les indices et exposants (0,7 × fs) partent d'environ 8 px réels au lieu de 6 : fs monte de 40 %
    t.__fs = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches ? (fsTel ?? fs * 1.4) : fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 56, t || "", "rl-t s-ink", "middle", 26), S = lab(g, x, 90, s || "", "rl-s s-c", "middle", 22);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}

/* ---------- l'état de départ de la scène `courbe`, commun à toutes les étapes ---------- */
export const COURBE0 = {
  jeu: "am", tit: "", sub: "",
  // sinus
  sUm: 3, sF: 5000, sBase: 0.2e-3, sGrad: 1, sRep: 0, sCote: 0, sNb: 4, sTrace: 1,
  // am
  voie: "S", U0, Sm: SM, Fp: FP, fs: FS, tr: 1, att: 0, zero: 0, env: 0, gh: 0, g0: 0, ghS: 0, crochet: 0, ts: 0, cotes: 0, ext: 0, vext: 0, aline: 0, som: 0, lab: 0, noir: 0, plein: 1,
  // detect
  diode: 0, capa: 1, uc: 0, R: R_PARI, hp: 0, sortie: 0, lect: 0, denv: 0, rup: 0,
  // spectre
  mode: "am", Fa: FP, fa: FS, noms: 0, raies: 0, bande: 0, bouchon: 0, coin: 0, lien: 0,
  // domaines
  vis: 0,
  // bac23n
  etal: 0, rep: 0, bext: 0, braies: 0,
};
