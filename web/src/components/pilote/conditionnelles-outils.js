/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Sachant que… » (probabilités conditionnelles et indépendance) : les comptes et les outils de scène.
 *
 * Chaque valeur affichée est calculée DEUX fois : par les fractions (`fois`, `plus`, `sur`), et en écrivant tous les cas un à un
 * (`sachant` pour une population, `tirages` de la leçon « Compter un tirage » pour une urne). `memes(a, b)` s'arrête si les deux ne
 * s'accordent pas. Une fraction est un couple [haut, bas] : elle garde sa forme (2/4 reste 2/4), comme sur une copie.
 */
import { comb, simp, tirages, outilsDn } from "./denombrement-outils.js";

export { comb, simp, tirages };
export const outilsCd = outilsDn;

/* ---------- les fractions ---------- */
export const fois = ([a, b], [c, d]) => [a * c, b * d];
export const plus = ([a, b], [c, d]) => (b === d ? [a + c, b] : [a * d + c * b, b * d]);
export const sur = ([a, b], [c, d]) => [a * d, b * c];
export const egal = ([a, b], [c, d]) => a * d === b * c;
export function memes(a, b) {
  if (!egal(a, b)) throw new Error(`conditionnelles : le calcul donne ${a.join("/")}, le compte des cas ${b.join("/")}`);
  return a;
}
/** la fraction écrite en ligne ; `red` : simplifiée */
export const ecr = ([a, b]) => `${a}/${b}`;
export const red = (f) => simp(f[0], f[1]);

/* ---------- compter dans une population : p(A sachant B) = [les B qui sont A, les B] ---------- */
export const TOUS = () => true;
export const sachant = (pop, A, B = TOUS) => { const L = pop.filter(B); return [L.filter(A).length, L.length]; };
export const et = (A, B) => (x) => A(x) && B(x);

const boules = (...L) => L.flatMap(([k, c, n]) => Array.from({ length: k }, () => ({ c, n })));
export const U10 = boules([4, "R", 1], [2, "R", 2], [1, "B", 1], [3, "B", 2]);
export const U12 = boules([2, "R", 1], [4, "R", 2], [2, "B", 1], [4, "B", 2]);
export const U18R = boules([3, "R", 1], [3, "R", 2], [6, "V", 2]);           // SExp 2018, rattrapage
export const U22R = boules([3, "B"], [4, "R"], [5, "V"]);                     // SExp 2022, rattrapage
export const U25 = boules([1, "B", 0], [3, "B", 1], [1, "N", 0], [1, "N", 1]); // SExp 2025, normale
export const R = (x) => x.c === "R", B = (x) => x.c === "B", N = (x) => x.n === 1;

/** cent personnes : une malade, dix tests positifs (nombres inventés) */
const POSITIFS = [7, 18, 23, 36, 42, 55, 61, 74, 88, 93];
export const CENT = Array.from({ length: 100 }, (_, i) => ({ positif: POSITIFS.includes(i), malade: i === 42 }));
/** vingt élèves : L, lunettes ; G, gaucher */
export const CLASSE = ["L", "", "LG", "", "L", "", "G", "L", "", "LG", "", "L", "", "", "G", "LG", "", "L", "", ""].map((t) => ({ t, L: t.includes("L"), G: t.includes("G") }));

/* ---------- les arbres : un premier étage, un second, et le bout de chaque chemin ---------- */
/** def : [[nom, fraction, [[nom, fraction], …]], …] ; rend les bouts, et vérifie que les branches d'un même point font 1 */
export function arbre(def) {
  const un = (L) => memes(L.map(([, f]) => f).reduce(plus), [1, 1]);
  un(def);
  return def.map(([a, f, L]) => { if (!L) return [[a, null, f]]; un(L); return L.map(([b, g]) => [a, b, fois(f, g)]); }).flat();
}
export const ARBRES = {
  sans: [["R", [3, 5], [["R", [2, 4]], ["B", [2, 4]]]], ["B", [2, 5], [["R", [3, 4]], ["B", [1, 4]]]]],
  remise: [["R", [3, 5], [["R", [3, 5]], ["B", [2, 5]]]], ["B", [2, 5], [["R", [3, 5]], ["B", [2, 5]]]]],
  de: [["U", [1, 3], [["R", [3, 4]], ["B", [1, 4]]]], ["V", [2, 3], [["R", [1, 4]], ["B", [3, 4]]]]],
  n23: [["0", [2, 6], null], ["1", [3, 6], [["1", [4, 6]], ["2", [2, 6]]]], ["2", [1, 6], [["1", [3, 6]], ["2", [3, 6]]]]],
};
const bout = (k, a, b) => arbre(ARBRES[k]).find((x) => x[0] === a && x[1] === b)[2];

/* ---------- les nombres de la leçon ---------- */
const CINQ = ["R", "R", "R", "B", "B"];
const suite = (mode, test) => { const T = tirages(5, 2, mode).map((t) => t.map((i) => CINQ[i])); return [T.filter(test).length, T.length]; };
// le dé, puis l'urne : 6 faces, 4 boules, 24 cas de même chance
const DE = [1, 2, 3, 4, 5, 6].flatMap((d) => (d <= 2 ? ["R", "R", "R", "B"] : ["R", "B", "B", "B"]).map((c) => ({ u: d <= 2 ? "U" : "V", c })));
// 2023 : la boule de U₁ passe dans U₂ ; 6 × 6 cas de même chance
const N23 = [0, 0, 1, 1, 1, 2].flatMap((a) => [1, 1, 1, 2, 2, a].map((b) => ({ a, b })));
const paires = (U, p) => tirages(U.length, p, "simultane").map((t) => t.map((i) => U[i]));
const memeN = (t) => t.every((b) => b.n === t[0].n), memeC = (t) => t.every((b) => b.c === t[0].c);
const nb = (t, c) => t.filter((b) => b.c === c).length;
const P18 = paires(U18R, 2), P22 = paires(U22R, 3), P25 = paires(U25, 2);
const A18 = memeN, B18 = (t) => !memeC(t), A22 = (t) => nb(t, "R") === 2, B22 = (t) => nb(t, "V") === 1, A25 = (t) => t.every((b) => b.n === 1), B25 = memeC;
const PORTES = [1, 2, 3].map((auto) => ({ auto, garder: auto === 1 })); // l'élève a la porte 1

const rn = sachant(U10, et(R, N)), r = sachant(U10, R), n = sachant(U10, N);
const RR = bout("sans", "R", "R"), BR = bout("sans", "B", "R"), UR = bout("de", "U", "R"), VR = bout("de", "V", "R");
const i18 = [3 * 6, comb(12, 2)], i22 = [comb(4, 2) * 5, comb(12, 3)], b22 = [5 * comb(7, 2), comb(12, 3)], a22 = [comb(4, 2) * 8, comb(12, 3)];
export const V = {
  rn, r, n, rouN: sachant(U10, (x) => R(x) || N(x)), prod10: memes([3, 10], fois(r, n)),
  nSr: memes(sachant(U10, N, R), sur(rn, r)), rSn: memes(sachant(U10, R, N), sur(rn, n)),
  test: sachant(CENT, (x) => x.malade, (x) => x.positif), avant: sachant(CENT, (x) => x.malade), bonTest: sachant(CENT, (x) => x.malade === x.positif),
  // deux boules, l'une après l'autre
  rr: memes([3, 10], memes(RR, suite("successif", ([a, b]) => a === "R" && b === "R"))), bb: memes([1, 10], bout("sans", "B", "B")),
  r2: memes([6, 10], memes(plus(RR, BR), suite("successif", ([, b]) => b === "R"))), rrRemise: memes([9, 25], memes(bout("remise", "R", "R"), suite("remise", ([a, b]) => a === "R" && b === "R"))),
  // le dé et les deux urnes
  ur: UR, vr: VR, deR: memes(plus(UR, VR), sachant(DE, R)), uSr: memes([3, 5], memes(sur(UR, plus(UR, VR)), sachant(DE, (x) => x.u === "U", R))),
  garder: sachant(PORTES, (x) => x.garder), changer: sachant(PORTES, (x) => !x.garder),
  classe: sachant(CLASSE, (x) => x.L, (x) => x.G), classeInv: sachant(CLASSE, (x) => x.G, (x) => x.L), lunettes: sachant(CLASSE, (x) => x.L),
  // l'urne de douze
  n12: sachant(U12, N), r12: sachant(U12, R), nSr12: memes(sachant(U12, N, R), sachant(U12, N)), rn12: memes(sachant(U12, et(R, N)), fois(sachant(U12, R), sachant(U12, N))),
  // 2018 rattrapage
  a18: memes([13, 22], sachant(P18, A18)), b18: memes([6, 11], sachant(P18, B18)), i18: memes(i18, sachant(P18, et(A18, B18))), p18: memes([39, 121], fois([13, 22], [6, 11])), aSb18: memes(sachant(P18, A18, B18), sur([3, 11], [6, 11])),
  // 2023 normale
  c12: bout("n23", "1", "2"), c21: bout("n23", "2", "1"), b23: memes([1, 4], memes(plus(bout("n23", "1", "2"), bout("n23", "2", "1")), sachant(N23, (x) => x.a * x.b === 2))),
  aSb23: memes([2, 3], sachant(N23, (x) => x.a === 1, (x) => x.a * x.b === 2)), bSa23: sachant(N23, (x) => x.a * x.b === 2, (x) => x.a === 1),
  // 2022 rattrapage
  a22: memes([12, 55], memes(a22, sachant(P22, A22))), b22: memes([21, 44], memes(b22, sachant(P22, B22))), i22: memes(i22, sachant(P22, et(A22, B22))), nB22: b22[0], t22: comb(12, 3),
  aSb22: memes(sachant(P22, A22, B22), sur(i22, b22)), bSa22: sachant(P22, B22, A22),
  // 2025 normale
  a25: memes([2, 5], sachant(P25, A25)), b25: memes([7, 15], sachant(P25, B25)), i25: memes([1, 5], sachant(P25, et(A25, B25))), p25: fois([2, 5], [7, 15]),
};
if (egal(V.rn, V.prod10) || egal(V.p18, [33, 121]) || egal(V.p25, V.i25) || egal(V.aSb22, V.a22)) throw new Error("conditionnelles : une paire dite « pas indépendante » l’est");
