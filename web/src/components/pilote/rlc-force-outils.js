/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le circuit RLC série : le régime sinusoïdal forcé » : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, ou
 * valeur CALCULÉE à partir d'elle). Les scènes, le script et les gabarits d'exercices importent d'ici.
 * Les outils de formatage et de scène sont ceux de la leçon sur les oscillations libres (`rlc-libre-outils.js`),
 * eux-mêmes repris de la leçon sur la décroissance.
 *
 * SOURCES : [V] lu sur la source citée ; « choix d'auteur » : valeur de la leçon, pas une donnée ;
 * « à vérifier » : à ne pas montrer à un élève avant relecture (rien de tel ne s'affiche).
 *
 *  1. [V] Cadres de référence 2025, chapitre « 3- Circuit RLC série », capacités 1.3.3.15 à 1.3.3.26 (SM seulement) :
 *     docs/referentiel/pc-sm.yaml ; annexe « 3.2. Oscillations forcées dans un circuit RLC série ».
 *  2. [V] Oliver Lodge, « Signalling across space without wires », conférence du 1er juin 1894 (Project Gutenberg
 *     n° 69253) : deux bouteilles de Leyde avec leurs circuits, « the surgings set up in the other can cause it to
 *     overflow if it is syntonised with the first » ; un récepteur mal accordé « fails more or less completely to
 *     resound ». Seule la décennie est affichée (« années 1890 »).
 *  3. Valeurs de la leçon : le circuit de la leçon sur les oscillations libres (L = 0,10 H, C = 10 µF, r = 10 Ω),
 *     R = 10 Ω puis 40 Ω, U = 2,0 V (valeur efficace) : choix d'auteur, pas des données.
 *  4. Exemple du bac : L = 2,5 mH et C = 120 nF viennent de la description du sujet SM 2026 N (bible, seconde main),
 *     U = 5,0 V, R + r = 50 Ω puis 25 Ω : choix d'auteur. Aucun sujet n'est cité.
 *  5. à vérifier (non affiché) : la notation des sujets SM (U_eff, R_T, « Z = R » à la résonance) ; la classe où
 *     cos a·cos b est vu ; la formule générale de Z (dans ce fichier pour calculer les courbes, jamais affichée) ;
 *     (la baisse de la tension du GBF près de N₀ n'est plus à vérifier : elle se calcule avec la résistance de sortie
 *     usuelle d'un GBF de TP, 50 Ω, en série avec R + r.)
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
import { outilsRlc } from "./rlc-libre-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene, outilsRlc };

/* ---------- le circuit de la leçon ---------- */
export const U_EFF = 2.0;                              // V : la tension efficace du GBF
export const U_MAX = U_EFF * Math.SQRT2;               // V : l'amplitude, 2,83
export const L_H = 0.1;                                // H
export const C_F = 10e-6;                              // F
export const R_BOB = 10;                               // Ω : la résistance r de la bobine
export const R_OHM = 10;                               // Ω : le conducteur ohmique, première valeur
export const R_OHM2 = 40;                              // Ω : le conducteur ohmique, seconde valeur
export const RT = R_OHM + R_BOB;                       // Ω : R + r, 20
export const RT2 = R_OHM2 + R_BOB;                     // Ω : R + r, 50
export const L_FANT = 0.4;                             // H : la bobine de `resonance`
export const SQ_LC = Math.sqrt(L_H * C_F);             // s : 1,0 ms
export const T0 = 2 * Math.PI * SQ_LC;                 // s : la période propre, 6,28 ms
export const N0 = 1 / T0;                              // Hz : la fréquence propre, 159,15
export const ZC = Math.sqrt(L_H / C_F);                // Ω : √(L/C), 100 (jamais affichée)
export const N_ENIGME = 50;                            // Hz : le GBF de l'énigme
export const N_ECRAN = 125;                            // Hz : l'écran, l'impédance, la puissance
export const N_AXE = 300;                              // Hz : la fin de l'axe de la figure-clé
export const I_AXE = 120;                              // mA : la fin de l'axe des intensités
export const R_GBF = 50;                               // Ω : la résistance de sortie usuelle d'un GBF de TP
export const U_GBF_CHUTE = U_EFF * RT / (RT + R_GBF);  // V : la tension aux bornes du GBF près de N₀, 0,57

/* ---------- la loi du circuit (la formule générale de Z : JAMAIS affichée, source 5) ---------- */
export const reactance = (N, L = L_H, C = C_F) => 2 * Math.PI * N * L - 1 / (2 * Math.PI * N * C);
export const impMod = (N, Rt = RT, L = L_H, C = C_F) => Math.hypot(Rt, reactance(N, L, C));
/** l'intensité efficace, en A */
export const Ieff = (N, Rt = RT, U = U_EFF, L = L_H, C = C_F) => U / impMod(N, Rt, L, C);
/** la phase de u par rapport à i, signée : négative sous N₀ (i passe la première) */
export const phiS = (N, Rt = RT, L = L_H, C = C_F) => Math.atan2(reactance(N, L, C), Rt);
export const phiAbs = (N, Rt = RT, L = L_H, C = C_F) => Math.abs(phiS(N, Rt, L, C));
/** le décalage horaire entre deux maxima voisins, en s */
export const tauH = (N, Rt = RT, L = L_H, C = C_F) => phiAbs(N, Rt, L, C) / (2 * Math.PI * N);
export const frequencePropre = (L = L_H, C = C_F) => 1 / (2 * Math.PI * Math.sqrt(L * C));
/** la bande passante à −3 dB : |X| = R + r ; N1 < N0 < N2 (formule fermée, jamais affichée) */
export function bande(Rt = RT, L = L_H, C = C_F, k = 1) {
  const r = Rt * k, d = Math.sqrt(r * r + (4 * L) / C), f = 1 / (4 * Math.PI * L);
  return { N1: (d - r) * f, N2: (d + r) * f, dN: (2 * r) * f };
}
export const Q = (Rt = RT, L = L_H, C = C_F) => frequencePropre(L, C) / bande(Rt, L, C).dN;

/* ---------- les formes d'onde : u(t) = U_m·cos(2πN·t), i(t) = I_m·cos(2πN·t − φ), en régime permanent ---------- */
export const uPerm = (t, N, U = U_EFF) => U * Math.SQRT2 * Math.cos(2 * Math.PI * N * t);
export const iPerm = (t, N, Rt = RT, U = U_EFF, L = L_H, C = C_F) => Ieff(N, Rt, U, L, C) * Math.SQRT2 * Math.cos(2 * Math.PI * N * t - phiS(N, Rt, L, C));
/** le courant d'un circuit au repos que le GBF met en marche à t = 0 : régime permanent plus partie transitoire */
export function iTrans(t, N, Rt = RT, U = U_EFF, L = L_H, C = C_F) {
  const w = 2 * Math.PI * N, Im = Ieff(N, Rt, U, L, C) * Math.SQRT2, ph = phiS(N, Rt, L, C);
  const lam = Rt / (2 * L), wd = Math.sqrt(Math.max(1e-9, 1 / (L * C) - lam * lam));
  const ip = Im * Math.cos(w * t - ph);
  const a = -Im * Math.cos(-ph), dip0 = -w * Im * Math.sin(-ph);
  const b = ((U * Math.SQRT2) / L - dip0 + lam * a) / wd;
  return ip + Math.exp(-lam * t) * (a * Math.cos(wd * t) + b * Math.sin(wd * t));
}
/** la puissance instantanée reçue par le circuit, p = u·i (W) */
export const pInst = (t, N, Rt = RT, U = U_EFF) => uPerm(t, N, U) * iPerm(t, N, Rt, U);
export const Pmoy = (N, Rt = RT, U = U_EFF) => U * Ieff(N, Rt, U) * Math.cos(phiS(N, Rt));

/* ---------- les maxima voisins (pour les doubles flèches τ et T), en s ---------- */
/** le k-ième maximum de u : k·T ; celui de i : k·T + φ/(2πN) (i passe avant u si φ < 0) */
export const tMaxU = (k, N) => k / N;
export const tMaxI = (k, N, Rt = RT) => k / N + phiS(N, Rt) / (2 * Math.PI * N);

/* ---------- les nombres de la figure-clé ---------- */
// les points de `balayage-pari` : les trois connus d'abord, puis ceux que la révélation pose un à un
export const PTS_CONNUS = [N_ENIGME, N_ECRAN, N0];
export const PTS_APRES = [170, 180, 200, 250, 300];
export const PTS_AVANT = [60, 80, 100, 120, 140, 150];
export const PTS_TOUS = [...PTS_CONNUS, ...PTS_APRES, ...PTS_AVANT];
export const NPTS_CONNUS = PTS_CONNUS.length;
export const NPTS_TOUS = PTS_TOUS.length;
export const I0 = Ieff(N0, RT);                         // A : 100 mA
export const I0_2 = Ieff(N0, RT2);                      // A : 40 mA
export const BP1 = bande(RT);                           // N1 et N2, 20 Ω
export const BP2 = bande(RT2);                          // N1 et N2, 50 Ω
export const DN1 = Math.round(BP1.dN);                  // ΔN affichée : 32 Hz
export const DN2 = Math.round(BP2.dN);                  // 80 Hz
export const N1_2L = Math.round(BP2.N1), N2_2L = Math.round(BP2.N2);   // lus à l'écran de `q-r` : 124 et 204 Hz
export const Q1 = Number((N0 / BP1.dN).toFixed(1));     // 5,0
export const Q2_ = Number((N0 / BP2.dN).toFixed(1));    // 2,0
export const N0_FANT = frequencePropre(L_FANT, C_F);    // 79,6 Hz, affichée 80
export const I_DEMI = I0 / Math.SQRT2;                  // A : 70,7 mA
export const I_DEMI_2 = I0_2 / Math.SQRT2;              // A : 28,3 mA

/* ---------- les leurres calculés, depuis ce que l'écran montre ---------- */
export const T0_FAUX_LC = 2 * Math.PI * Math.sqrt(L_H / C_F);          // 628 s : √(L/C) pris pour √(LC)
export const T0_FAUX_UNITE = 2 * Math.PI * Math.sqrt(L_H * (C_F * 1e6)); // 6,28 s : µF lu comme F
export const U_LU = Number(U_MAX.toFixed(1));                           // 2,8 V : l'amplitude lue à l'oscilloscope
export const U_MOITIE = U_LU / 2;                                       // 1,4 V
export const I50 = Number((Ieff(N_ENIGME, RT) * 1e3).toFixed(1));       // mA : lue à l'ampèremètre, 7,0
export const I125 = Math.round(Ieff(N_ECRAN, RT) * 1e3);                // mA : 38
export const Z125 = U_EFF / (I125 * 1e-3);                              // Ω : 52,6, affichée 53
export const Z125_FAUX_MAX = U_LU / (I125 * 1e-3);                      // Ω : U_m/I, 74
export const DN_FAUX = Math.round((bande(RT, L_H, C_F, Math.sqrt(3))).dN); // 55 Hz : la droite I₀/2 prise pour I₀/√2
export const DN_DEMI = Math.round(BP1.N2 - N0);                         // 17 Hz : la demi-bande
export const Q_FAUX_2PI = (2 * Math.PI * N0) / DN1;                     // 31 : un 2π de trop
export const Q_FAUX_INV = DN1 / N0;                                     // 0,20 : le rapport inversé
export const Q_FAUX_INV2 = DN2 / N0;                                    // 0,50
export const UC_RESO = I0 / (C_F * 2 * Math.PI * N0);                   // V : U_C à la résonance, 10
// l'écran de `phase` : une période de 8 divisions à 1 ms/div, le décalage lu à la demi-division
export const ECRAN = { ms: 1e-3, N: N_ECRAN, voltsU: 1, voltsR: 0.2 };
ECRAN.T = 1 / ECRAN.N;                                                  // 8,0 ms
ECRAN.nT = Math.round(ECRAN.T / ECRAN.ms);                              // 8 divisions
ECRAN.tau = tauH(ECRAN.N, RT);                                          // 1,504 ms
ECRAN.nTau = Math.round((ECRAN.tau / ECRAN.ms) * 2) / 2;                // 1,5 division, lu à la demi-division
ECRAN.phiLu = (2 * Math.PI * ECRAN.nTau) / ECRAN.nT;                    // 3π/8 = 1,178 rad
ECRAN.phiDeg = (ECRAN.phiLu * 180) / Math.PI;                           // 67,5°
ECRAN.tauFaux = (L_H / RT);                                             // 5 ms : la constante de temps L/(R + r)
ECRAN.phiFaux1 = (2 * Math.PI * (ECRAN.tauFaux / ECRAN.ms)) / ECRAN.nT; // 5π/4
ECRAN.phiFaux2 = ECRAN.nTau / ECRAN.nT;                                 // 3/16 : τ/T sans 2π
// la puissance (125 Hz)
export const P_125 = U_EFF * (I125 * 1e-3) * Math.cos(ECRAN.phiLu);     // W : 29 mW
export const P_125_FAUX_COS = U_EFF * (I125 * 1e-3);                    // 76 mW : cos φ oublié
export const P_125_FAUX_RAD = U_EFF * (I125 * 1e-3) * Math.cos(ECRAN.phiDeg);   // cos(67,5 rad) : −3,4 mW
export const P0 = U_EFF * I0;                                           // W : 0,20
export const P_N1 = RT * (I_DEMI * I_DEMI);                             // W : 0,10 à N₁ et N₂
export const P_FAUX_RAC2 = P0 / Math.SQRT2;                             // 0,14 W
export const P_FAUX_4 = P0 / 4;                                         // 0,050 W
// le bilan
export const Q1_COPIE = { I0: 0.080 };
Q1_COPIE.faux = Q1_COPIE.I0 / 2;                                        // 40 mA
Q1_COPIE.juste = Q1_COPIE.I0 / Math.SQRT2;                              // 56,6 mA
export const Q3_COPIE = { N: 200 };
Q3_COPIE.I = Math.round(Ieff(Q3_COPIE.N, RT) * 1e3) * 1e-3;             // 40 mA
Q3_COPIE.Z = U_EFF / Q3_COPIE.I;                                        // 50 Ω
Q3_COPIE.Zmax = U_LU / Q3_COPIE.I;                                      // 71 Ω

/* ---------- l'exemple du bac : L et C de SM 2026 N, le reste est un choix d'auteur (source 4) ---------- */
/* SM 2016 N (NS31F), Électricité, 3-3 (0,5 pt) : u_AB(t) = 3√2·cos(2πNt), I₀ = 1,85·10² mA ; aux limites de la bande, P = U·I₀/2 = 0,28 W.
   Énoncé transcrit dans docs/sujets/_incoming/pc-sm-2016-n.md */
export const S16 = { U: 3, I0: 0.185 };
S16.P = (S16.U * S16.I0) / 2;
export const BAC = { L: 2.5e-3, C: 120e-9, U: 5.0, Rt: 50, Rt2: 25 };
BAC.N0 = frequencePropre(BAC.L, BAC.C);                                 // 9 188,8 Hz
BAC.I0 = BAC.U / BAC.Rt;                                                // 0,100 A
BAC.b = bande(BAC.Rt, BAC.L, BAC.C);                                    // N1 7 734, N2 10 917
BAC.N1lu = Number((BAC.b.N1 / 1e3).toFixed(1));                         // 7,7 kHz
BAC.N2lu = Number((BAC.b.N2 / 1e3).toFixed(1));                         // 10,9 kHz
BAC.dNlu = Number((BAC.N2lu - BAC.N1lu).toFixed(1));                    // 3,2 kHz
BAC.Qlu = BAC.N0 / 1e3 / BAC.dNlu;                                      // 2,87
BAC.Idemi = BAC.I0 / Math.SQRT2;                                        // 70,7 mA
BAC.b2 = bande(BAC.Rt2, BAC.L, BAC.C);                                  // N1 8 427, N2 10 019
BAC.I02 = BAC.U / BAC.Rt2;                                              // 0,20 A
BAC.Q2 = BAC.N0 / BAC.b2.dN;                                            // 5,77
BAC.Q2aff = Number(BAC.Q2.toFixed(1));                                  // 5,8
BAC.N1aff = Number((BAC.b2.N1 / 1e3).toFixed(2));                       // 8,43 kHz
BAC.N2 = BAC.N1aff + BAC.N0 / 1e3 / BAC.Q2aff;                          // 10,01 kHz
BAC.dNdeQ = BAC.N0 / 1e3 / BAC.Q2aff;                                   // 1,58 kHz
BAC.N2faux1 = BAC.dNdeQ;                                                // ΔN pris pour N₂ : 1,6
BAC.N2faux2 = BAC.N0 / 1e3 + BAC.dNdeQ;                                 // N₀ pris pour N₁ : 10,8
BAC.P2 = BAC.U * BAC.I02;                                               // 1,0 W
BAC.P2faux1 = 2 * BAC.P2;                                               // 2U·I₀ : 2,0 W
BAC.P2faux2 = BAC.P2 * Math.SQRT1_2;                                    // 0,71 W
BAC.N0faux1 = BAC.N0 / 2e3;                                             // 4,6 kHz : N₀ ∝ R
BAC.N0faux2 = (BAC.N0 * 2) / 1e3;                                       // 18 kHz : N₀ ∝ 1/R

/* ---------- les nombres du texte, à la française ---------- */
export const mA = (i, d = 1) => `${fr(i * 1e3, d)} mA`;
export const ms = (t, d = 1) => `${fr(t * 1e3, d)} ms`;
export const volt = (u, d = 1) => `${fr(u, d)} V`;
export const ohm = (z, d = 0) => `${fr(z, d)} Ω`;
export const watt = (p, d = 2) => `${fr(p, d)} W`;
export const mW = (p, d = 0) => `${fr(p * 1e3, d)} mW`;
export const hz = (n, d = 0) => `${fr(n, d)} Hz`;
export const khz = (n, d = 1) => `${fr(n, d)} kHz`;
