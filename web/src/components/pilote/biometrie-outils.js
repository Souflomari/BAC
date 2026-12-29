/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La biométrie : étude quantitative de la variation » : les données et les calculs.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes, au script et aux exercices : les jeux de données (inventés,
 * dits « lot d'étude »), tous les paramètres (effectif total, moyenne, variance, écart-type, intervalle,
 * sommets, mode, classe modale) CALCULÉS à partir des effectifs, les échelles, les décalages de la sélection.
 * Aucune valeur affichée n'est écrite ailleurs : le plan (docs/refonte/specs/biometrie.md §3.3) donne les
 * valeurs attendues, vérifiées à la main, et `valeursDuPlan()` les compare au calcul (contrôle de ce fichier).
 *
 * SOURCES : [V] vérifié sur la source citée ; [S] source secondaire.
 *  1. [V] Johannsen, 1903 : expériences de « pure line » sur le haricot commun autofertile (Wikipedia,
 *     « Wilhelm Johannsen », relu le 2026-12-12). [S] « A selection within pure lines is thus without effect »
 *     (Botany online, Hambourg, www-archiv.fdm.uni-hamburg.de/b-online/e13/13.htm) ; la sélection dans le
 *     lot mélangé de départ sépare des lignées ([S] Carr, Memorial University). Les masses de la leçon
 *     (64,7 ; 92,3 ; 79,5 cg) sont celles d'un LOT D'ÉTUDE inventé : jamais présentées comme mesures de Johannsen.
 *  2. [V] Quetelet, 1835 : « l'homme moyen », des mesures qui suivent une courbe en cloche (Wikipedia,
 *     « Adolphe Quetelet », relu le 2026-12-12). Aucun nombre n'est affiché.
 *  3. Le cadre : docs/referentiel/svt-sma.yaml (2.1.1 à 2.1.4, p. 6) ; la bible P3 ; verification-svt.md §6.
 *     les données de l'étape `bac-redige` viennent de SM-A 2026 N (banque genetique-populations) ; les deux autres exemples « du bac » sont de la FORME de SM-A 2026 N,
 *     exercice 2, sur des données inventées (jeux E et F), barème « indicatif ».
 * À VÉRIFIER, jamais affiché comme fait : le graphe attendu pour une discontinue, la notation (Σfᵢ ou n).
 * AFFICHÉS COMME RÈGLES DE LA LEÇON, jamais comme critère du bac (non lus dans un corrigé) : « un décalage petit
 * devant σ ne compte pas » (σ des descendants) et « unimodale = homogène » (convention des cours).
 * Capacités du cadre 2025 : svt-sma 2.1.1 à 2.1.4.
 */
import { fr, ent, NB } from "./meiose-outils.js";
import { outilsScene } from "./radioactivite-outils.js";
export { fr, ent, NB, outilsScene };

/** un nombre décimal sans zéros inutiles : 2,2875 ; 5,75 ; 1 */
export const frT = (x, max = 4) => fr(x, max).replace(/(,\d*?)0+$/, "$1").replace(/,$/, "");

/* ---------- les jeux de données (valeur : effectif) ---------- */
const PAIRES = (o) => Object.entries(o).map(([x, f]) => [Number(x), f]);
const META = {
  // gousses de haricot : graines par gousse (discontinue)
  D: { f: { 3: 1, 4: 3, 5: 6, 6: 4, 7: 3, 8: 2, 9: 1 }, fam: "D", disc: true, dec: 2, uni: "graines", sujet: "gousses", nom: "lot D" },
  D2: { f: { 4: 1, 5: 8, 6: 7, 7: 3, 8: 1 }, fam: "D", disc: true, dec: 2, uni: "graines", sujet: "gousses", nom: "lot D2" },
  // masse d'une graine (cg), classes de 10, valeurs = centres des classes (continue)
  M: { f: { 30: 3, 40: 10, 50: 24, 60: 14, 70: 14, 80: 22, 90: 10, 100: 3 }, fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "lot", larg: 10 },
  ML: { f: { 30: 3, 40: 10, 50: 24, 60: 10, 70: 3 }, fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "lignée légère", larg: 10 },
  MG: { f: { 60: 4, 70: 11, 80: 22, 90: 10, 100: 3 }, fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "lignée lourde", larg: 10 },
  G1: { f: { 60: 7, 70: 23, 80: 44, 90: 20, 100: 6 }, fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "descendants", larg: 10 },
  G2: { f: { 60: 9, 70: 21, 80: 44, 90: 20, 100: 6 }, fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "génération suivante", larg: 10 },
  G3: { f: { 60: 7, 70: 23, 80: 43, 90: 21, 100: 6 }, fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "descendants des légères", larg: 10 },
  // les deux exemples « de la forme du bac » : gousses par plant (discontinue)
  E: { f: { 14: 2, 15: 5, 16: 9, 17: 14, 18: 10, 19: 6, 20: 4 }, fam: "E", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "plants de l’exemple" },
  F: { f: { 8: 1, 9: 2, 10: 5, 11: 8, 12: 5, 13: 3, 14: 1 }, fam: "F", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "plants de l’élève" },
  F2: { f: { 8: 1, 9: 2, 10: 5, 11: 7, 12: 6, 13: 3, 14: 1 }, fam: "F", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "descendants" },
  // SM-A 2026 N, exercice 2 (la fève), documents 2 et 3 : deux populations et leurs descendants après sélection
  V1: { f: { 21: 5, 22: 11, 23: 18, 24: 26, 25: 36, 26: 60, 27: 51, 28: 33 }, fam: "V", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "population P₁" },
  V1s: { f: { 22: 11, 23: 17, 24: 22, 25: 32, 26: 43, 27: 39, 28: 21, 29: 15 }, fam: "V", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "population P'₁" },
  V2: { f: { 12: 4, 13: 18, 14: 27, 15: 43, 16: 70, 17: 41, 18: 20, 19: 17 }, fam: "V", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "population P₂" },
  V2s: { f: { 21: 7, 22: 11, 23: 26, 24: 30, 25: 42, 26: 52, 27: 39, 28: 24, 29: 9 }, fam: "V", disc: true, dec: 2, uni: "gousses", sujet: "plants", nom: "population P'₂" },
};
// les graines semées à l'énigme : les classes 90 et 100 de M (un repère de moyenne, pas un polygone)
const SEM_CLASSES = [90, 100];
export const SEM_CLASSES_X = SEM_CLASSES;
META.SEM = { f: Object.fromEntries(SEM_CLASSES.map((c) => [c, META.M.f[c]])), fam: "M", disc: false, dec: 1, uni: "cg", sujet: "graines", nom: "semées", larg: 10 };

/** les statistiques d'un jeu : N, Σfx, x̄, Σf(x − x̄)², V, σ, l'intervalle [x̄ − σ ; x̄ + σ] et son effectif */
export function stats(f) {
  const P = PAIRES(f), N = P.reduce((a, [, e]) => a + e, 0), S1 = P.reduce((a, [x, e]) => a + x * e, 0), xbar = S1 / N;
  const SC = P.reduce((a, [x, e]) => a + e * (x - xbar) ** 2, 0), V = SC / N, sigma = Math.sqrt(V);
  const lo = xbar - sigma, hi = xbar + sigma, dans = P.filter(([x]) => x >= lo && x <= hi), nDans = dans.reduce((a, [, e]) => a + e, 0);
  const ecartSomme = P.reduce((a, [x, e]) => a + e * (x - xbar), 0);
  const fmax = Math.max(...P.map(([, e]) => e)), mode = P.find(([, e]) => e === fmax)[0];
  return { P, N, S1, xbar, SC, V, sigma, lo, hi, dans: dans.map(([x]) => x), nDans, ecartSomme, fmax, mode, n: P.length };
}
export const JEU = {}, ST = {};
for (const k of Object.keys(META)) { JEU[k] = { ...META[k], k, P: PAIRES(META[k].f) }; ST[k] = stats(META[k].f); }
export const MOY = Object.fromEntries(Object.keys(ST).map((k) => [k, ST[k].xbar]));
export const SIG = Object.fromEntries(Object.keys(ST).map((k) => [k, ST[k].sigma]));

/** l'effectif d'une valeur */
export const eff = (jeu, x) => JEU[jeu].f[x] || 0;
/** les valeurs d'un jeu, dans l'ordre */
export const vals = (jeu) => JEU[jeu].P.map(([x]) => x);
/** les sommets d'un polygone : les valeurs plus fréquentes que leurs deux voisines (une classe vide compte 0) */
export function sommets(jeu) {
  const J = JEU[jeu], pas = J.larg || 1, out = [];
  J.P.forEach(([x, e]) => { if (e > eff(jeu, x - pas) && e > eff(jeu, x + pas)) out.push(x); });
  return out;
}
/** le creux entre deux sommets : l'effectif le plus bas entre eux */
export const creux = (jeu) => { const s = sommets(jeu); if (s.length < 2) return null; const J = JEU[jeu]; return Math.min(...J.P.filter(([x]) => x > s[0] && x < s[1]).map(([, e]) => e)); };
/** les bornes de la classe de centre x */
export const classe = (jeu, x) => { const l = JEU[jeu].larg; return [x - l / 2, x + l / 2]; };
export const classeTxt = (jeu, x) => { const [a, b] = classe(jeu, x); return `[${ent(a)} ; ${ent(b)}[`; };

/* ---------- les nombres affichés (un seul arrondi, partout) ---------- */
export const xb = (jeu) => fr(MOY[jeu] + 1e-9, JEU[jeu].dec);      // l'epsilon : 5155 / 200 = 25,775 s'arrondit à 25,78
export const sg = (jeu) => fr(SIG[jeu], JEU[jeu].dec);
export const vr = (jeu) => frT(ST[jeu].V, 4);
export const sc = (jeu) => frT(ST[jeu].SC, 4);
export const pct = (a, b) => Math.round((100 * a) / b);
/** x̄ avec le macron combinant (texte brut) */
export const XB = "x̄";

/* ---------- l'énigme : les trois moyennes, les décalages ---------- */
export const SEM = ST.SEM;                       // les 13 graines semées (classes 90 et 100)
export const MG_MOY = MOY.MG, ML_MOY = MOY.ML;
export const DEC_G1 = MOY.G1 - MOY.M;            // + 14,8 : le lot de départ à ses descendants (sélection efficace)
export const DEC_G2 = MOY.G2 - MOY.G1;           // − 0,2 : deux générations d'une lignée pure (inefficace)
export const DEC_G3 = MOY.G3 - MOY.G1;
export const pctSigma = (d, jeu) => Math.round((100 * Math.abs(d)) / SIG[jeu]);
/** + 14,8 / − 0,2 : le signe est écrit */
export const sgn = (x, d = 1) => (x < 0 ? "−" : "+") + NB + fr(Math.abs(x), d);
/** le calcul qui redonne la moyenne des graines semées, sans son résultat (étape `semences`) */
export const calcSem = (centre = (c) => c) => `(${JEU.SEM.P.map(([x, e]) => `${ent(centre(x))} × ${e}`).join(" + ")}) / ${SEM.N}`;
export const calcSemOublie = () => `(${JEU.SEM.P.map(([x]) => ent(x)).join(" + ")}) / ${JEU.SEM.P.length}`;
export const calcSemBornes = () => calcSem((c) => c + JEU.M.larg / 2);

/* ---------- les échelles du papier millimétré ---------- */
export const ECH = { D: { k: 2, uni: "gousses" }, F: { k: 2, uni: "plants" }, E: { k: 2, uni: "plants" } };
export const echTxt = (jeu) => `1 cm ↔ ${ECH[jeu].k} ${ECH[jeu].uni}`;
export const echPhrase = (jeu) => `1\u00a0cm pour ${ECH[jeu].k}\u00a0${ECH[jeu].uni}`;
export const cm = (jeu, e) => e / ECH[jeu].k;

/* ---------- le prérequis : la moyenne pondérée ---------- */
export const SAVOIR = (() => {
  const L = [[2, 3], [6, 1]], N = L.reduce((a, [, e]) => a + e, 0), S = L.reduce((a, [x, e]) => a + x * e, 0);
  return { L, N, S, moy: S / N, sans: (2 + 6) / 2, calc: `(${L.map(([x, e]) => `${e} × ${x}`).join(" + ")}) / ${N}`, ecartes: `(${L.map(([x]) => x).join(" + ")}) / ${L.length}` };
})();

/* ---------- la nature d'une variation : deux masses voisines, et le nombre de valeurs d'un lot ---------- */
export const NATURE = { voisines: [52, 53], valeursLot: 12 };

/* ---------- le rappel : deux lots de même moyenne ---------- */
export const RAPPEL = { A: { m: 12, s: 2 }, B: { m: 12, s: 5 } };

/* ---------- la figure de l'énigme : l'axe des moyennes ---------- */
export const ENIGME = { lot: MOY.M, semees: SEM.xbar, desc: MOY.G1 };

/* ---------- l'étape `polygone-M` : les points à poser ---------- */
export const PT_DEPART = 50;                      // le point posé à `histo-M`
export const PT_AUTRES = vals("M").filter((x) => x !== PT_DEPART);

/* ---------- les contrôles du plan : la valeur à la main contre le calcul ---------- */
export function valeursDuPlan() {
  const proche = (a, b, e = 1e-9) => Math.abs(a - b) < e;
  const t = [
    ["D : N", ST.D.N === 20], ["D : x̄", proche(ST.D.xbar, 5.75)], ["D : Σf(x − x̄)²", proche(ST.D.SC, 45.75)], ["D : Σf(x − x̄) = 0", proche(ST.D.ecartSomme, 0)],
    ["D : mode", ST.D.mode === 5], ["D : 13 sur 20", ST.D.nDans === 13 && ST.D.N === 20], ["D : σ ≈ 1,51", fr(ST.D.sigma) === "1,51"],
    ["D2 : x̄, mode", proche(ST.D2.xbar, 5.75) && ST.D2.mode === 5 && ST.D2.N === 20], ["D2 : Σ", proche(ST.D2.SC, 17.75)],
    ["M : N, x̄, Σ", ST.M.N === 100 && proche(ST.M.xbar, 64.7) && proche(ST.M.SC, 30891, 1e-6)], ["M : V, σ", fr(ST.M.V) === "308,91" && fr(ST.M.sigma) === "17,58"],
    ["M : sommets 50 et 80", sommets("M").join() === "50,80"], ["ML : 50", proche(ST.ML.xbar, 50)], ["MG : 79,4", proche(ST.MG.xbar, 79.4)],
    ["ML + MG = M", vals("M").every((x) => eff("ML", x) + eff("MG", x) === eff("M", x))],
    ["semences : 13, 92,3", SEM.N === 13 && fr(SEM.xbar, 1) === "92,3"], ["leurre (90 + 100) / 2 = 95", (90 + 100) / 2 === 95],
    ["leurre bornes ≈ 97,3", fr((95 * 10 + 105 * 3) / 13, 1) === "97,3"],
    ["G1 : x̄, Σ, σ", proche(ST.G1.xbar, 79.5) && proche(ST.G1.SC, 9475, 1e-6) && fr(ST.G1.sigma) === "9,73"], ["G2 : 79,3", proche(ST.G2.xbar, 79.3) && fr(ST.G2.sigma) === "10,03"],
    ["G3 : 79,6", proche(ST.G3.xbar, 79.6)], ["décalages + 14,8 / − 0,2", fr(DEC_G1, 1) === "14,8" && fr(DEC_G2, 1) === "−0,2"],
    ["E : x̄, Σ, σ, 33 sur 50", proche(ST.E.xbar, 17.18) && proche(ST.E.SC, 115.38, 1e-6) && fr(ST.E.sigma) === "1,52" && ST.E.nDans === 33],
    ["E : [15,66 ; 18,70]", fr(ST.E.lo) === "15,66" && fr(ST.E.hi) === "18,70"],
    ["F : x̄, Σ, σ", proche(ST.F.xbar, 11.08) && proche(ST.F.SC, 47.84, 1e-6) && fr(ST.F.sigma) === "1,38"], ["F : 277 / 7", fr(277 / 7) === "39,57"],
    ["F2 : x̄ = 11,12, N = 25", proche(ST.F2.xbar, 11.12) && ST.F2.N === 25], ["F2 : + 0,04, 3 % de σ", fr(ST.F2.xbar - ST.F.xbar) === "0,04" && pctSigma(ST.F2.xbar - ST.F.xbar, "F") === 3],
  ];
  return t.filter(([, ok]) => !ok).map(([n]) => n);
}
