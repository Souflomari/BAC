/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Hérédité liée au sexe et codominance » : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes, au script et aux exercices : les effectifs de Morgan, et le
 * croisement CALCULÉ, sexe par sexe, pour un gène de l'X, un gène d'autosome, ou les deux ensemble (allèles
 * dominant et récessif, ou codominants). Aucune part affichée n'est écrite ailleurs.
 *
 * `echiquier()` de la leçon « transmission » ne connaît que dominant et récessif ; `grilleX()` de « génétique
 * humaine » rend le sexe, pas la codominance : d'où ce calcul. Il se vérifie au chargement (il lève une erreur).
 *
 * SOURCES : [V] vérifié sur la source citée, [S] source secondaire.
 *  1. [V] T. H. Morgan, « Sex Limited Inheritance in Drosophila », Science 32, 22 juillet 1910, p. 120-122
 *     (zenodo.org/records/1448044) : F1, 1 237 mouches aux yeux rouges, et trois mâles aux yeux blancs qu'il
 *     attribue à une nouvelle mutation ; F2, 2 459 femelles rouges, 1 011 mâles rouges, 782 mâles blancs ;
 *     mâle blanc × ses filles de F1 : 129 ♀ et 132 ♂ rouges, 88 ♀ et 86 ♂ blancs ; femelle blanche × mâle rouge :
 *     femelles rouges et mâles blancs, prédit puis observé, SANS effectif donné.
 *  2. [V] T. H. Morgan, 1911 (zenodo.org/records/1546490, p. 365-368) : le facteur est porté par le chromosome X.
 *  3. [S] Robe rouanne des bovins Shorthorn : OMIA 001216-9913 (un gène d'autosome, l'hétérozygote est rouan).
 *     Les sources ne s'accordent pas sur le nom (codominance ou dominance incomplète). Aucun effectif trouvé.
 *  4. Bac : SVT 2026 N, exercice 3 (NS 32F, corrigé RB 32F) ; SM-A 2024 R, exercice 2 (RS 36F, corrigé RR 36F),
 *     transcrits et relus dans docs/sujets/svt/heredite-liee-au-sexe-codominance.md.
 *  L'écriture R//B et [RB], pour des allèles codominants d'un autosome, est transposée du corrigé de 2026 : aucun
 *  corrigé lu ne montre ce cas. À confirmer par un enseignant.
 */
import { fr, ent, M, NB, fLab, outilsTr } from "./transmission-outils.js";
export { fr, ent, M, NB, fLab, outilsTr };

/* ---------- les gènes ---------- */
// { dom, rec } : un allèle domine ; { co: [a, b] } : les deux s'expriment
export const YEUX = { dom: "R", rec: "r" };
export const AILES = { dom: "N", rec: "n" };
export const ROBE = { co: ["R", "B"] };
export const CONSTRUIT = { co: ["E", "F"] };
export const PELAGE = { co: ["N", "J"] };
export const POILS = { dom: "A", rec: "a" };

const ordre = (g, a, b) => { const l = g.co || [g.dom, g.rec]; return l.indexOf(a) <= l.indexOf(b) ? [a, b] : [b, a]; };
/** ce qui se voit : les allèles présents (un ou deux) → « R », « r », « NJ » */
const vu = (g, al) => (g.co ? g.co.filter((x) => al.includes(x)).join("") : al.includes(g.dom) ? g.dom : g.rec);

/* ---------- les gamètes ---------- */
/** x : les deux gonosomes (« R », « r » : l'allèle porté par un X ; « Y »), auto : les deux allèles d'un autosome.
 *  Rend [{ x, auto, p }] : parts égales, types identiques fusionnés. */
export function gametesSexe({ x = null, auto = null }) {
  const X = x || [null, null], A = auto || [null, null], res = [];
  X.forEach((gx) => A.forEach((ga) => {
    const deja = res.find((r) => r.x === gx && r.auto === ga);
    if (deja) deja.p += 0.25; else res.push({ x: gx, auto: ga, p: 0.25 });
  }));
  return res;
}
/** une part en fraction : 0,125 → « 1/8 » */
export const part = (p) => fLab(Math.round(p * 48), 48);
/** l'écriture d'un gamète, barre après l'allèle (corrigé de 2026) : « X^{J} A/ », « Y a/ », « R/ » */
export const ecritGamete = (g) => [g.x == null ? null : g.x === "Y" ? "Y" : `X^{${g.x}}`, g.auto == null ? null : `${g.auto}/`].filter(Boolean).join(" ");

/* ---------- le croisement ---------- */
/**
 * croiser(mere, pere, { x, auto, sep }) : un parent est { x: ["R", "r"], auto: ["A", "a"] } (l'un ou l'autre peut manquer) ;
 * `x`, `auto` : les gènes. Les gamètes de la mère sont en lignes, ceux du père en colonnes (corrigé de 2026).
 * Chaque case : { ri, ci, sexe: "F" | "M" | null, geno, phe, p }.
 */
export function croiser(mere, pere, genes) {
  const rows = gametesSexe(mere), cols = gametesSexe(pere), sep = genes.sep || ", ", cases = [];
  rows.forEach((r, ri) => cols.forEach((c, ci) => {
    const sexe = c.x == null ? null : c.x === "Y" ? "M" : "F", g = [], f = [];
    if (genes.x) {
      const al = c.x === "Y" ? [r.x] : ordre(genes.x, r.x, c.x);
      g.push(c.x === "Y" ? `X^{${r.x}} Y` : `X^{${al[0]}} X^{${al[1]}}`); f.push(vu(genes.x, al));
    }
    if (genes.auto) { const al = ordre(genes.auto, r.auto, c.auto); g.push(`${al[0]}//${al[1]}`); f.push(vu(genes.auto, al)); }
    cases.push({ ri, ci, sexe, geno: g.join(" ; "), phe: `[${f.join(sep)}]`, p: r.p * c.p });
  }));
  return Object.assign(cases, { rows, cols });
}
const compte = (cases) => { const o = {}, T = cases.reduce((a, c) => a + c.p, 0); cases.forEach((c) => { o[c.phe] = (o[c.phe] || 0) + c.p / T; }); return o; };
/** les parts DANS chaque sexe : { F: { "[R]": 1 }, M: { "[R]": ½, "[r]": ½ } } */
export const parSexe = (cases) => ({ F: compte(cases.filter((c) => c.sexe === "F")), M: compte(cases.filter((c) => c.sexe === "M")) });
/** les mêmes classes, parts dans TOUTE la descendance */
export const surTout = (cases) => compte(cases);
/** « ½ [E], ½ [EF] » ; une classe seule : « [R] » */
export const dire = (parts) => { const k = Object.keys(parts); return k.length === 1 ? k[0] : k.map((x) => `${part(parts[x])} ${x}`).join(", "); };

/* ---------- les effectifs de Morgan, 1910 ---------- */
export const MORGAN = { f1: 1237, f2: { Fr: 2459, Mr: 1011, Mb: 782, Fb: 0 }, retour: { Fr: 129, Mr: 132, Fb: 88, Mb: 86 } };
export const MALES_F2 = MORGAN.f2.Mr + MORGAN.f2.Mb;                                 // 1 793

/* ---------- les croisements de la leçon ---------- */
const y = { x: YEUX }, hamster = { x: PELAGE, auto: POILS };
export const CR = {
  f1: croiser({ x: ["R", "R"] }, { x: ["r", "Y"] }, y),
  f2: croiser({ x: ["R", "r"] }, { x: ["R", "Y"] }, y),
  retour: croiser({ x: ["R", "r"] }, { x: ["r", "Y"] }, y),
  inverse: croiser({ x: ["r", "r"] }, { x: ["R", "Y"] }, y),
  rouans: croiser({ auto: ["R", "B"] }, { auto: ["R", "B"] }, { auto: ROBE }),
  construit: croiser({ x: ["E", "F"] }, { x: ["E", "Y"] }, { x: CONSTRUIT }),
  bac1: croiser({ x: ["N", "N"], auto: ["a", "a"] }, { x: ["J", "Y"], auto: ["A", "A"] }, hamster),
  bac2: croiser({ x: ["J", "J"], auto: ["A", "A"] }, { x: ["N", "Y"], auto: ["a", "a"] }, hamster),
  sma: croiser({ x: ["R", "r"], auto: ["N", "n"] }, { x: ["r", "Y"], auto: ["n", "n"] }, { x: YEUX, auto: AILES, sep: " ; " }),
};
/** la grille que dessinent les scènes `echiquier` et `rencontre` */
export const grille = (cases, o = {}) => ({
  cols: cases.cols.map((g) => ({ pl: part(g.p), t: ecritGamete(g) })), rows: cases.rows.map((g) => ({ pl: part(g.p), t: ecritGamete(g) })),
  cells: cases.map((c) => ({ ...c, wlab: part(c.p) })), bilan: [], sub: "", ...o,
});

/* ---------- le contrôle, au chargement ---------- */
const egal = (a, b) => { const k = Object.keys(b); return Object.keys(a).length === k.length && k.every((x) => Math.abs((a[x] ?? -1) - b[x]) < 1e-9); };
const verifier = (nom, ok) => { if (!ok) throw new Error(`heredite-sexe-outils : contrôle « ${nom} » en échec`); };
const sexes = (cases, F, Ma) => { const s = parSexe(cases); return egal(s.F, F) && egal(s.M, Ma); };
verifier("F2 de Morgan : 4 252 mouches", Object.values(MORGAN.f2).reduce((a, b) => a + b, 0) === 4252);
verifier("F1", sexes(CR.f1, { "[R]": 1 }, { "[R]": 1 }));
verifier("F2", sexes(CR.f2, { "[R]": 1 }, { "[R]": 0.5, "[r]": 0.5 }));
verifier("retour", sexes(CR.retour, { "[R]": 0.5, "[r]": 0.5 }, { "[R]": 0.5, "[r]": 0.5 }));
verifier("inverse", sexes(CR.inverse, { "[R]": 1 }, { "[r]": 1 }));
verifier("rouans", egal(surTout(CR.rouans), { "[R]": 0.25, "[RB]": 0.5, "[B]": 0.25 }));
verifier("cas construit", sexes(CR.construit, { "[E]": 0.5, "[EF]": 0.5 }, { "[E]": 0.5, "[F]": 0.5 }));
verifier("hamster, croisement 1", egal(surTout(CR.bac1), { "[NJ, A]": 0.5, "[N, A]": 0.5 }) && sexes(CR.bac1, { "[NJ, A]": 1 }, { "[N, A]": 1 }));
verifier("hamster, croisement 2", sexes(CR.bac2, { "[NJ, A]": 1 }, { "[J, A]": 1 }));
verifier("SM-A 2024 R, question 4", CR.sma.length === 8 && CR.sma.every((c) => c.p === 0.125) && egal(surTout(CR.sma), { "[R ; N]": 0.25, "[R ; n]": 0.25, "[r ; N]": 0.25, "[r ; n]": 0.25 }));

/* ---------- l'écriture dans le panneau ---------- */
/** « X^{R} X^{r} » → « X<sup>R</sup> X<sup>r</sup> » (HTML) */
export const enHTML = (s) => String(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
/** la table d'un échiquier (HTML) : gamètes du père en colonnes, de la mère en lignes */
export const tableHTML = (cases) => `<table class="hs-tab"><thead><tr><th><span class="hs-coin">♀ \\ ♂</span></th>${cases.cols.map((g) => `<th>${part(g.p)} ${enHTML(ecritGamete(g))}</th>`).join("")}</tr></thead><tbody>${cases.rows.map((g, ri) => `<tr><th>${part(g.p)} ${enHTML(ecritGamete(g))}</th>${cases.filter((c) => c.ri === ri).map((c) => `<td>${enHTML(c.geno)}<br>${part(c.p)} ${c.sexe === "F" ? "♀" : c.sexe === "M" ? "♂" : ""} ${c.phe}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
