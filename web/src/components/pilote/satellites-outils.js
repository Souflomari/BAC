/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Satellites et planètes » : les données sourcées et les calculs.
 * Plan : docs/refonte/specs/satellites.md.
 *
 * Aucun nombre affiché dans la leçon n'est écrit à la main : il vient de ce fichier (donnée sourcée, valeur de la
 * leçon, ou valeur CALCULÉE).
 *
 * SOURCES : [V] lu sur le scan ; [S] lu sur la page citée ; « choix d'auteur » : valeur de la leçon, pas une donnée.
 *  1. [V] PC 2022 N (NS 28F), exercice 4, partie 2 : G, M_T = 5,97·10²⁴ kg, R_T = 6380 km (aussi les données de la leçon).
 *  2. [V] PC 2025 N (NS28F), exercice 4, partie 1 : T = 1 h 52 min, h = 1336 km.
 *  3. [V] PC 2012 R (RS28), Mécanique : M_S, T_J, r', T_I.
 *  4. [S] Station spatiale : environ 400 km d'altitude, 92,9 min (en.wikipedia.org/wiki/International_Space_Station).
 */
import { NB, fr, sciH, sciF, TN, TS, outilsMvt, sinD, cosD } from "./mouvement-plan-outils.js";
export { NB, fr, sciH, sciF, TN, TS, outilsMvt, sinD, cosD };

export const GU = 6.67e-11, MT = 5.97e24, RT = 6.38e6;                     // N·m²·kg⁻² ; kg ; m
export const GMT = GU * MT;                                                // 3,98·10¹⁴
const PI = Math.PI;

/** une orbite circulaire de rayon r autour d'un astre de masse M */
export function orbite(r, M = MT) {
  const v = Math.sqrt((GU * M) / r);
  return { r, v, T: (2 * PI * r) / v, g: (GU * M) / (r * r) };
}
/** T et r donnent la masse de l'astre central */
export const masse = (r, T) => (4 * PI * PI * r ** 3) / (GU * T * T);

/* ---------- le prérequis : une voiture dans un virage ---------- */
export const SAV = { v: 10, r: 50 };
export const SAV_AN = SAV.v ** 2 / SAV.r, SAV_F1 = SAV.v / SAV.r, SAV_F2 = SAV.r / SAV.v;   // 2,0 ; 0,20 ; 5,0

/* ---------- la première seconde, au ras du sol ---------- */
export const G0 = 9.8;                                                     // m·s⁻², au sol
export const V_RAS = Math.sqrt(GMT / RT);                                  // 7,90·10³ m·s⁻¹
export const CHUTE = 0.5 * G0;                                             // 4,9 m en 1 s
export const COURBURE = V_RAS ** 2 / (2 * RT);                             // 4,89 m : le sol, 7,9 km plus loin

/* ---------- la station ---------- */
export const H_ST = 4.0e5;
export const ST = orbite(RT + H_ST);                                       // r = 6780 km ; v = 7,66·10³ ; T = 5558 s ; g = 8,66
export const G_SOL = GMT / RT ** 2, G_PART = 100 * (RT / ST.r) ** 2;       // 9,78 ; 89 %
export const G_FH = GMT / H_ST ** 2, G_F1 = GMT / ST.r;                    // h pris pour r ; carré oublié
export const V_ST3 = 7.66e3;                                               // la valeur écrite dans l'énoncé de `periode`
export const T_ST = (2 * PI * ST.r) / V_ST3 / 60;                          // 92,7 min
export const T_FH = (2 * PI * H_ST) / V_ST3 / 60, T_F2PI = ST.r / V_ST3 / 60;   // 5,5 ; 14,8
export const T_OBS = 92.9;                                                 // [S]

/* ---------- T² en fonction de r³ ---------- */
export const PENTE = 9.9e-14;                                              // s²·m⁻³, écrite dans l'énoncé (4π²/(G·M_T) = 9,91·10⁻¹⁴)
export const PENTE_M = (4 * PI * PI) / (GU * PENTE);                       // 5,98·10²⁴ kg
export const POINTS = [7.0, 8.0, 8.8, 9.5, 10.0].map((x) => { const o = orbite(x * 1e6); return [(x * 1e6) ** 3 / 1e20, o.T ** 2 / 1e7]; });
export const RAP_T = [8, 4, 4 ** (2 / 3)];                                 // r × 4 : T × 8

/* ---------- les unités ---------- */
export const UN = (() => { const h = 8.0e5, T = 101 * 60; return { h, r: RT + h, T, Tv: orbite(RT + h).T }; })();   // 6060 s ; 6058 s calculé

/* ---------- PC 2025 N ---------- */
export const N25 = (() => {
  const h = 1.336e6, T = 112 * 60, r = RT + h;
  return { h, T, r, m: masse(r, T), fH: masse(h, T), f2pi: (2 * PI * r ** 3) / (GU * T * T), f4: r ** 3 / (GU * T * T), fMin: masse(r, 112), bareme: [0.5, 0.5, 0.75, 0.75, 0.5] };
})();

/* ---------- PC 2012 R ---------- */
export const R12 = (() => {
  const MS = 2e30, TJ = 3.74e8, rIo = 4.2e8, TIj = 1.77, TI = TIj * 86400, rLu = 7.8e11;
  const r = Math.cbrt((GU * MS * TJ * TJ) / (4 * PI * PI)), V = (2 * PI * rLu) / TJ;
  return { MS, TJ, rIo, TIj, TI, r, rLu, V, V2: Math.sqrt((GU * MS) / rLu), VMS: (GU * MS) / rLu, MJ: masse(rIo, TI), fJours: masse(rIo, TIj), f4: rIo ** 3 / (GU * TI * TI), fR: masse(rLu, TI), fHeures: masse(rIo, TIj * 24) };
})();

/* ---------- PC 2022 N, question 2 (réponse écrite) ---------- */
export const N22 = (() => {
  const h1 = 1.0e6, r1 = RT + h1, T1h = 1.75, T2h = 24, r2 = r1 * Math.cbrt((T2h / T1h) ** 2);
  return { h1, r1, T1h, T2h, r2, h2: r2 - RT, T1: orbite(r1).T, r2b: Math.cbrt((GMT * (T2h * 3600) ** 2) / (4 * PI * PI)) };
})();

/* ---------- les ellipses de Kepler ---------- */
/** l'anomalie excentrique E pour l'anomalie moyenne M (équation de Kepler, Newton) */
export function anomalie(M, e) { let E = M; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; }
/** un tir horizontal depuis r0 = 1, à la vitesse f × (vitesse du cercle) : r(φ), φ compté depuis le départ */
export const rTir = (f, phi) => (f * f) / (1 - (1 - f * f) * Math.cos(phi));

/* ---------- lire une grandeur tapée : un nombre, et parfois son unité ---------- */
const UNITES = [
  [/km\s*(?:\/\s*s|[·.*]?\s*s\s*(?:⁻¹|\^?[-−]1))$/i, "km·s⁻¹"], [/N\s*(?:\/\s*kg|[·.*]?\s*kg\s*(?:⁻¹|\^?[-−]1))$/i, "N·kg⁻¹"],
  [/m\s*(?:\/\s*s\s*(?:²|\^?2)|[·.*]?\s*s\s*(?:⁻²|\^?[-−]2))$/i, "m·s⁻²"], [/m\s*(?:\/\s*s|[·.*]?\s*s\s*(?:⁻¹|\^?[-−]1))$/i, "m·s⁻¹"],
  [/(?:minutes?|min|mn)$/i, "min"], [/(?:heures?|h)$/i, "h"], [/(?:secondes?|sec|s)$/i, "s"], [/kg$/i, "kg"], [/km$/i, "km"], [/(?:mètres?|m)$/i, "m"],
];
/** combien vaut l'unité tapée dans l'unité demandée */
const VERS = { "m·s⁻¹": { "km·s⁻¹": 1e3 }, "m·s⁻²": { "N·kg⁻¹": 1 }, min: { h: 60, s: 1 / 60 }, m: { km: 1e3 } };
/** { v, autre } : la valeur dans l'unité demandée ; `autre`, l'unité tapée quand ce n'est pas la bonne ; `incompatible`, si rien ne la convertit (des m·s⁻¹ pour des m·s⁻²) */
export function lireGrandeur(texte, unite, lireNombre) {
  const t = String(texte).trim().replace(/\.$/, ""), hm = unite === "min" && /^(\d+)\s*h\s*(\d+)\s*(?:min|mn|minutes?)?$/i.exec(t);
  if (hm) return { v: Number(hm[1]) * 60 + Number(hm[2]), autre: "" };
  const u = UNITES.find(([re]) => re.test(t));
  if (!u) return { v: lireNombre(t), autre: "" };
  const v = lireNombre(t.replace(u[0], "")), k = u[1] === unite ? 1 : (VERS[unite] || {})[u[1]];
  return { v: v === null ? NaN : v * (k || 1), autre: u[1] === unite || k === 1 ? "" : u[1], incompatible: !k };
}
