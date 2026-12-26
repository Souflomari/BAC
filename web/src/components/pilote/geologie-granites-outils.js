/* eslint-disable */
// @ts-nocheck
/**
 * « Deux granites, deux histoires » (geologie-granites, SVT et Sciences Physiques) : les domaines des minéraux, la courbe de fusion, les trois
 * métamorphismes, les roches dessinées. L'écriture des scènes (motifs, titres, flèches) est celle de la leçon 1 : geologie-chaines-outils.js.
 *
 * Sources des nombres (°C ; GPa) : 2025 R, Sciences Physiques, documents 3, 4 et 6 (docs/sujets/_incoming/svt-pc-2025-r-geologie.md) ;
 * 2023 N, Sciences Physiques, documents 3, 4 et 5 (bank.yaml, bk-2023-n-x4-pc). Les deux températures à 30 km sont un modèle : 300 °C dans une
 * plaque qui plonge (2017 N, document 3), 650 °C dans une croûte épaissie.
 */
export { NB, clamp, lerp, f1, fr, outilsGeologie } from "./geologie-chaines-outils.js";
import { clamp, lerp } from "./geologie-chaines-outils.js";

/** interpolation dans une liste [x, y] croissante en x, prolongée aux deux bouts */
export function interp(L, x) { let i = 1; while (i < L.length - 1 && x > L[i][0]) i++; const [a, b] = [L[i - 1], L[i]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); }

/** 10 km de roche ajoutent 0,3 GPa */
export const GPA_PAR_KM = 0.03;

/* ---------- andalousite, disthène, sillimanite : trois domaines autour d'un point ---------- */
export const ALUMINE = { triple: [548, 0.48], and_dis: [[203, 0], [548, 0.48]], and_sil: [[548, 0.48], [765, 0]], dis_sil: [[548, 0.48], [892, 1.2]] };
/** le minéral stable à cette température (°C) et cette pression (GPa) */
export function domaineDe(T, P) {
  const [t0] = ALUMINE.triple; if (T <= t0) return P < interp(ALUMINE.and_dis, T) ? "andalousite" : "disthène";
  return P < interp(ALUMINE.and_sil, T) ? "andalousite" : P > interp(ALUMINE.dis_sil, T) ? "disthène" : "sillimanite";
}

/* ---------- le début de la fusion du gneiss : 2023 N, document 4, courbe 4 (GPa ; °C) ---------- */
export const FUSION = [[0, 800], [0.1, 737], [0.2, 706], [0.33, 684], [0.65, 661], [1.2, 656]];
export const fusionA = (P) => interp(FUSION, P);

/* ---------- les trois métamorphismes : 2025 R, document 4 ---------- */
export const TYPES = { haut: [[96, 0.15], [279, 0.23], [529, 0.29], [800, 0.31]], bas: [[158, 0.37], [435, 1.06], [491, 1.2]], bord: [[135, 0.37], [196, 0.735], [208, 1.2]] };
export const ZONES3 = [
  { k: "dynamique", pts: [...TYPES.bas, ...[...TYPES.bord].reverse()], lab: [275, 0.95] },
  { k: "thermodynamique", pts: [...TYPES.haut, [800, 1.2], ...[...TYPES.bas].reverse(), [135, 0.37]], lab: [590, 0.72] },
  { k: "thermique", pts: [[130, 0], [800, 0], ...[...TYPES.haut].reverse()], lab: [400, 0.08] },
];
export function typeDe(T, P) { if (P < interp(TYPES.haut, T)) return "thermique"; return P > interp(TYPES.bas, T) ? "dynamique" : "thermodynamique"; }

/* ---------- le trajet inventé d'une roche enfouie, puis remontée ---------- */
export const TRAJET = [[330, 0.55], [430, 0.85], [540, 1.0], [620, 0.92], [662, 0.72], [690, 0.52], [676, 0.3], [560, 0.15]];
export const REPERES = { A: [540, 1.0], B: [662, 0.71], C: [560, 0.15] };

/* ---------- 2023 N, Sciences Physiques ---------- */
export const BAC23 = {
  R: [["R₁", 348, 0.2], ["R₂", 438, 0.27], ["R₃", 498, 0.31], ["R₄", 662, 0.4], ["R₅", 700, 0.51]],
  c1: [[355, 0.1], [436, 0.83]], c2: [[[331, 0.22], [532, 0.49]], [[532, 0.49], [738, 0.07]], [[532, 0.49], [789, 0.94]]],
  c3: [[547, 0], [581, 0.05], [621, 0.22], [682, 0.59], [752, 1.17]], c4: FUSION.slice(0, 5).map(([p, t]) => [t, p]).concat([[657, 1.14]]),
  bandes: [
    ["collision", [[0, 0], [212, 0.035], [437, 0.165], [566, 0.27], [695, 0.38], [870, 0.58], [900, 0.62], [900, 0.8], [822, 0.69], [718, 0.55], [566, 0.37], [404, 0.23], [256, 0.11], [117, 0.04]]],
    ["normal", [[0, 0], [130, 0.1], [250, 0.27], [400, 0.565], [535, 0.88], [632, 1.18], [690, 1.38], [634, 1.44], [548, 1.14], [434, 0.8], [326, 0.53], [190, 0.25], [69, 0.07]]],
    ["subduction", [[0, 0], [135, 0.25], [276, 0.62], [404, 1.12], [480, 1.57], [431, 1.58], [363, 1.18], [273, 0.8], [189, 0.49], [94, 0.24]]],
  ],
};
/* ---------- 2025 R, Sciences Physiques ---------- */
export const BAC25 = {
  R: [["R₁", 308, 0.22], ["R₂", 538, 0.26], ["R₃", 662, 0.27]],
  corrige: [["R₁", 310, 0.2], ["R₂", 540, 0.25], ["R₃", 660, 0.26]],
  c1: [[367, 0.12], [443, 0.79]], c2: [[483, 0.06], [520, 0.4], [619, 0.52], [775, 0.47]], c3: [[562, 0.01], [648, 0.29], [680, 0.5], [727, 0.84], [756, 1.15]],
  al: [[[361, 0.22], [548, 0.48]], [[548, 0.48], [756, 0.02]], [[548, 0.48], [777, 0.96]]], fusion: [[800, 0.035], [752, 0.11], [707, 0.26], [680, 0.49], [669, 0.73], [660, 1.18]],
  trajet: [[[219, 0.25], [244, 0.48], [296, 0.8], [363, 1.05], [407, 1.13], [496, 1.15], [556, 1.11], [594, 1.02]], [[612, 1], [659, 0.87], [696, 0.7], [711, 0.55], [701, 0.43], [674, 0.35], [612, 0.29]], [[597, 0.28], [203, 0.05]]],
  solidus: [[840, 0.01], [778, 0.06], [726, 0.18], [692, 0.35], [680, 0.53], [679, 0.76], [682, 1.18]], geotherme: [[111, 0.03], [230, 0.13], [363, 0.36], [481, 0.62], [570, 0.84], [612, 1], [650, 1.2]],
};

/* ---------- les tableaux ---------- */
const o = "+", n = "−";
export const TABLES = {
  zones: { ti: "Trois zones, de la vallée au sommet", su: "tableau inventé ; + : présent, − : absent", cols: ["minéral", "zone 1", "zone 2", "zone 3"], rows: [["quartz", o, o, o], ["chlorite", o, n, n], ["muscovite", o, o, n], ["biotite", n, o, o], ["sillimanite", n, n, o]] },
  bac23: { ti: "Document 3 : cinq roches de l’Arize", su: "+ : présent, − : absent", cols: ["minéral", "R₁", "R₂", "R₃", "R₄", "R₅"], rows: [["chlorite", o, n, n, n, n], ["biotite", n, o, o, o, o], ["andalousite", o, o, o, n, n], ["muscovite", n, o, o, n, n], ["sillimanite", n, n, n, o, o], ["feldspath potassique", n, n, n, o, o]] },
  bac25: { ti: "Document 2 : trois roches près d’Andlau", su: "+ : présent, − : absent", cols: ["minéral", "R₁", "R₂", "R₃"], rows: [["quartz", o, o, o], ["minéraux argileux", o, n, n], ["biotite", n, o, o], ["muscovite", o, o, n], ["cordiérite", n, o, n], ["andalousite", n, o, n], ["sillimanite", n, n, o]] },
};

/* ---------- une marche vers le granite (s : 0 au loin, 1 au contact) ---------- */
export const MARCHE = { km: 3, tache: 0.45, corne: 0.8 };
export const distance = (s) => MARCHE.km * (1 - clamp(s, 0, 1));
export const rocheA = (s) => (s < MARCHE.tache ? "schiste" : s < MARCHE.corne ? "tachete" : "cornee");
