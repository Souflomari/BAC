/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Anneaux, corps, espaces vectoriels » (structures algébriques 2, SM-A et SM-B) : les outils et les nombres.
 *
 * Ce fichier ne dessine rien. Chaque valeur que la leçon affiche est refaite ici, en arithmétique exacte (entiers modulo n,
 * fractions, matrices 2 × 2 et 3 × 3) : la leçon refuse de se charger si un contrôle échoue.
 *
 * SOURCES [V], lues sur les scans d'AlloSchool, second lecteur du 25 décembre 2026 :
 *  · Sciences mathématiques, 2022, session normale, exercice 4 (3,5 points) : M(a, b) = (a 3b ; b a), a et b entiers ;
 *  · Sciences mathématiques, 2025, session normale, exercice 4 (3,5 points) : M(x) = I + xA, avec A² = −2A ;
 *  · Sciences mathématiques, 2017, session normale, exercice 1, question 4 (1 point) : (E, +, T) est un corps commutatif.
 */
import { M, TN, outilsScene, Q, add, mul, neg, inv, eg, qs, qv, mm } from "./structures-groupes-outils";
export { M, TN, outilsScene, qs, qv };

const check = (cond, quoi) => { if (!cond) throw new Error(`structures-corps : contrôle raté (${quoi})`); };
const sub = (a, b) => add(a, neg(b));
const ENT = [-4, -3, -2, -1, 0, 1, 2, 3, 5], ESSAIS = [Q(-3), Q(-1), Q(0), Q(1, 2), Q(1), Q(2), Q(7, 3), Q(-5, 2)];
const partout = (f, n, L = ESSAIS) => { const va = (k, v) => (k === 0 ? f(...v) : L.every((x) => va(k - 1, [...v, x]))); return va(n, []); };
const reste = (a, n) => ((a % n) + n) % n;
const N = (n) => Array.from({ length: n }, (_, i) => i);

/* ---------- 1. modulo n ---------- */
export const carres = (n) => N(n).map((x) => reste(x * x, n));
export const solutions = (n) => N(n).filter((x) => reste(x * x - x, n) === 0);
export const inversesMod = (a, n) => N(n).filter((y) => reste(a * y, n) === 1);
const zeros = (a, n) => N(n).filter((b) => b && reste(a * b, n) === 0);
const corpsMod = (n) => n > 1 && N(n).slice(1).every((a) => inversesMod(a, n).length === 1);
check(carres(6).join() === "0,1,4,3,4,1" && solutions(6).join() === "0,1,3,4", "x² = x modulo 6 : 0, 1, 3, 4");
check(solutions(9).join() === "0,1" && reste(3 * 3, 9) === 0 && !corpsMod(9), "modulo 9 : deux solutions, et pourtant 3 × 3 = 0");
check(solutions(17).join() === "0,1" && corpsMod(17) && corpsMod(7) && !corpsMod(15) && solutions(15).length === 4, "17 et 7 : des corps ; 15 : non");
check([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].every((n) => corpsMod(n) === N(n).slice(2).every((d) => n % d)), "Z/nZ est un corps si et seulement si n est premier");
check(inversesMod(3, 11).join() === "4" && reste(3 + 8, 11) === 0, "l'inverse de 3 modulo 11 : 4 ; son opposé : 8");
check(zeros(6, 15).includes(5) && !zeros(4, 15).length && !zeros(8, 15).length && reste(4 * 4, 15) === 1 && reste(8 * 2, 15) === 1, "modulo 15 : 6 est un diviseur de zéro, pas 4 ni 8");
check(inversesMod(9, 14).join() === "11" && reste(7 * 2, 14) === 0 && reste(8 * 7, 14) === 0, "modulo 14 : 9 × 11 = 99 ; 7 et 8 sont des diviseurs de zéro");
check(reste(3 * 5, 15) === 0, "3 × 5 modulo 15");

/* ---------- 2. matrices 2 × 2 ---------- */
const mat = (a, b, c, d) => [[Q(1), Q(1)], [Q(1), Q(1)]].map((l, i) => l.map((_, j) => mul(1, [a, b, c, d][2 * i + j])));
const meg = (A, B) => A.every((l, i) => l.every((x, j) => eg(x, B[i][j])));
const I2 = mat(1, 0, 0, 1), O2 = mat(0, 0, 0, 0);
export const MA = mat(1, 1, 1, 1), MB = mat(1, 2, -1, -2);
check(meg(mm(MA, MB), O2) && meg(mm(MB, MA), mat(3, 3, -3, -3)), "A × B = O, mais B × A = (3 3 ; −3 −3)");
// aI + bK, avec K = (0 t ; 1 0) : K² = tI
const plan = (t, a, b) => [[mul(1, a), mul(t, b)], [mul(1, b), mul(1, a)]];
check([1, 2, 3, 0, -1].every((t) => meg(mm(plan(t, 0, 1), plan(t, 0, 1)), plan(t, t, 0)) && partout((a, b, c, d) => meg(mm(plan(t, a, b), plan(t, c, d)), plan(t, add(mul(a, c), mul(t, mul(b, d))), add(mul(a, d), mul(b, c)))), 4, ESSAIS.slice(0, 5)) && partout((a, b) => meg(mm(plan(t, a, b), plan(t, a, neg(b))), plan(t, sub(mul(a, a), mul(t, mul(b, b))), 0)), 2)), "K² = tI : le produit, et (aI + bK)(aI − bK)");
check(meg(mm(plan(1, 1, 1), plan(1, 1, -1)), O2) && meg(mm(plan(1, 0, 1), plan(1, 0, 1)), I2) && meg(mm(plan(1, 2, 0), plan(1, Q(1, 2), 0)), I2), "K² = I : I + K est un diviseur de zéro ; K et 2I ont un inverse");
check(meg(mm(mat(0, -1, 1, 0), mat(0, -1, 1, 0)), mat(-1, 0, 0, -1)), "une matrice de carré −I");

/* ---------- 3. vecteurs de ℝ² ---------- */
export const U = [1, 2], V = [3, 5], W = [5, 8];
const comb = (a, u, b, v) => [add(mul(a, u[0]), mul(b, v[0])), add(mul(a, u[1]), mul(b, v[1]))];
const veg = (u, v) => eg(u[0], v[0]) && eg(u[1], v[1]);
check(veg(comb(2, U, 1, V), [5, 9]) && veg(comb(2, U, 2, V), [8, 14]) && veg(comb(1, U, 1, V), [4, 7]) && veg(comb(1, U, 2, V), [7, 12]), "2u + v et ses pièges");
check(veg(comb(-1, U, 2, V), W) && veg(comb(2, U, -1, V), [-1, -1]), "w = −u + 2v");
check(partout((x, y) => veg(comb(add(mul(-5, x), mul(3, y)), U, sub(mul(2, x), y), V), [x, y]), 2), "(x, y) = (−5x + 3y)u + (2x − y)v");
check(veg(comb(3, U, 0, [2, 4]), [3, 6]) && [[3, 5], [2, 1]].every(([x, y]) => y !== 2 * x), "avec (1, 2) et (2, 4) : seulement la droite y = 2x");
check(-2 + 2 * (-1) ** 2 === 0 && -4 + 2 * (-2) ** 2 === 4 && 1 + 2 * 0 === 1, "x + 2y² = 0 contient (−2, −1), pas son double");

/* ---------- 4. deux lois sur ℝ ---------- */
const op = (x, y) => sub(add(x, y), 1), ot = (x, y) => sub(add(x, y), mul(x, y)), phi = (x) => sub(1, x);
check(partout((x, y, z) => eg(op(phi(x), phi(y)), phi(add(x, y))) && eg(ot(phi(x), phi(y)), phi(mul(x, y))) && eg(phi(phi(x)), x) && eg(ot(x, op(y, z)), op(ot(x, y), ot(x, z))), 3), "φ(x) = 1 − x respecte les deux lois");
check(eg(op(3, 2), 4) && eg(ot(3, 2), -1) && partout((y) => eg(ot(1, y), 1) && eg(op(1, y), y) && eg(ot(0, y), y), 1), "3 ⊕ 2 = 4, 3 ⊗ 2 = −1, le zéro est 1, l'unité est 0");

/* ---------- 5. 2022 normale : M(a, b) = (a 3b ; b a), a et b entiers ---------- */
const M22 = (a, b) => plan(3, a, b), phi22 = (a, b) => Math.abs(a * a - 3 * b * b);
check(partout((a, b, c, d) => (a * c + 3 * b * d) ** 2 - 3 * (a * d + b * c) ** 2 === (a * a - 3 * b * b) * (c * c - 3 * d * d), 4, ENT), "φ respecte ×");
check(meg(M22(2, 1), mat(2, 3, 1, 2)) && meg(mm(M22(2, 1), mat(2, -3, -1, 2)), I2) && phi22(2, 1) === 1 && phi22(2, 0) === 4 && phi22(7, 4) === 1 && phi22(1, 1) === 2, "l'inverse de M(2, 1) ; φ(M(2, 0)) = 4");
for (let a = -60; a <= 60; a++) for (let b = -60; b <= 60; b++) check((phi22(a, b) === 0) === (a === 0 && b === 0) && (phi22(a, b) !== 1 || a * a - 3 * b * b === 1), "φ ne s'annule qu'en O");

/* ---------- 6. 2025 normale : M(x) = I + xA ---------- */
const m3 = (A, B) => N(3).map((i) => N(3).map((j) => [0, 1, 2].reduce((s, k) => add(s, mul(A[i][k], B[k][j])), Q(0))));
const lin3 = (a, A, b, B) => A.map((l, i) => l.map((x, j) => add(mul(a, x), mul(b, B[i][j]))));
const eg3 = (A, B) => A.every((l, i) => l.every((x, j) => eg(x, B[i][j])));
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], O3 = I3.map((l) => l.map(() => 0));
const A25 = [[-1, -1, 0], [-1, -1, 0], [-1, 1, -2]], M25 = (x) => lin3(1, I3, x, A25);
check(eg3(m3(A25, A25), lin3(-2, A25, 0, O3)) && eg3(m3(M25(Q(1, 2)), [[0, 0, 0], [0, 0, 0], [0, 0, 1]]), O3), "A² = −2A, et M(1/2) × N = O");
const T25 = (x, y) => sub(add(x, y), Q(1, 2)), P25 = (x, y) => sub(add(x, y), mul(2, mul(x, y))), f25 = (x) => mul(Q(1, 2), sub(1, x));
check(partout((x, y) => eg3(m3(M25(x), M25(y)), M25(P25(x, y))) && eg(mul(sub(x, Q(1, 2)), sub(y, Q(1, 2))), mul(Q(-1, 2), sub(P25(x, y), Q(1, 2)))) && eg(T25(f25(x), f25(y)), f25(add(x, y))) && eg(P25(f25(x), f25(y)), f25(mul(x, y))) && eg(f25(sub(1, mul(2, x))), x), 2), "les formules de 2025");
export const SYM25 = Q(2, 3);
check(eg(P25(2, SYM25), 0) && eg(f25(0), Q(1, 2)) && eg(f25(1), 0) && partout((x) => { const d = sub(mul(2, x), 1); return d[0] === 0 || eg(P25(x, mul(x, inv(d))), 0); }, 1), "l'inverse de M(2) : M(2/3)");

/* ---------- 7. 2017 normale, question 4 ---------- */
const M17 = (a, b) => [[a, b, -b], [0, 0, 0], [b, -a, a]], A17 = [[1, 0, 0], [1, 1, 0], [1, 1, 1]];
check(partout((a, b, c, d) => eg3(m3(m3(M17(a, b), A17), M17(c, d)), M17(a * c - b * d, a * d + b * c)), 4, [-2, -1, 0, 1, 3]), "M(a, b) T M(c, d) = M(ac − bd, ad + bc)");

/* ---------- 8. les lignes que la scène `copie` écrit ----------
   t : la ligne ; r : sa raison, dessous ; m : une ligne de matrices 2 × 2 ; q : la ligne attendue (un « ? » jusqu'à la réponse) ; va : les « ? » d'une
   matrice attendent `rv`. Mini-balisage des scènes : *x* italique, ^{…}, _{…} ; « ~ » est l'étoile de E*. */
const x = "*x*", y = "*y*", a = "*a*", b = "*b*", c = "*c*", d = "*d*", u = "*u*", v = "*v*", MM = (p, r) => `M(${p}, ${r})`;
export const COPIES = {
  preuve: { ti: "La preuve pour ℝ", l: [
    { t: `(1)  ${x}^{2} = ${x}` },
    { t: `(2)  ${x}^{2} − ${x} = 0`, r: `on retranche ${x}` },
    { t: `(3)  ${x}(${x} − 1) = 0`, r: `on met ${x} en facteur` },
    { t: `(4)  ${x} = 0 ou ${x} − 1 = 0`, r: "un produit nul a un facteur nul" },
    { t: `Modulo 6, avec ${x} = 3 : 3 × 2 ≡ 0`, r: "la ligne (3) est vraie, la ligne (4) est fausse" }] },
  savoir: { ti: "Trois rappels", l: [
    { t: "Un groupe commutatif", r: "loi interne, associative, commutative ; neutre ; symétriques" },
    { t: `Un homomorphisme : φ(${x} * ${y}) = φ(${x}) T φ(${y})`, r: "entre deux groupes, φ emporte le neutre sur le neutre" },
    { t: "ℤ/6ℤ : les nombres 0, 1, 2, 3, 4, 5", r: "avec + et × modulo 6 ; on les note aussi avec une barre" }] },
  anneau: { ti: "Un anneau (*A*, +, ×)", l: [
    { t: "(*A*, +) est un groupe commutatif.", r: "dans ℤ : le neutre est 0, et chacun a son opposé" },
    { t: "× est interne et associative." },
    { t: "× est distributive sur +, des deux côtés.", r: `${a}(${b} + ${c}) = ${a}${b} + ${a}${c}  et  (${b} + ${c})${a} = ${b}${a} + ${c}${a}` },
    { t: `(${a} + ${b} √2)(${c} + ${d} √2) = (${a}${c} + 2${b}${d}) + (${a}${d} + ${b}${c})√2`, r: "encore un entier, plus un entier fois √2" }] },
  ordres: { va: 1, ti: "Deux matrices, deux ordres", l: [
    { m: [["1", "1", "1", "1"], "×", ["1", "2", "−1", "−2"], "=", ["0", "0", "0", "0"]], r: "*A* × *B*" },
    { m: [["1", "2", "−1", "−2"], "×", ["1", "1", "1", "1"], "=", ["?|3", "?|3", "?|−3", "?|−3"]], r: "*B* × *A*" }] },
  diviseur: { ti: "Un produit nul, sans facteur nul", l: [
    { t: `${a} ≠ 0 et ${b} ≠ 0, mais ${a} × ${b} = 0`, r: `${a} et ${b} sont des diviseurs de zéro` },
    { t: "Modulo 6 : 2 et 3", r: "2 × 3 ≡ 0" },
    { t: "Dans M_{2}(ℝ) : les matrices *A* et *B*", r: "*A* × *B* = O" },
    { t: "Modulo 15 : 6, car 6 × 5 = 30 ≡ 0", r: "4 × 4 ≡ 1 et 8 × 2 ≡ 1 : eux ont un inverse" }] },
  sansinv: { ti: "Et l’inverse ?", l: [
    { t: "*A* × *B* = O, avec *A* ≠ O et *B* ≠ O" },
    { t: "Si *A* a un inverse : *A*^{−1} × *A* × *B* = O", r: "donc *B* = O : c’est faux" },
    { t: "Si *B* a un inverse : *A* × *B* × *B*^{−1} = O", r: "donc *A* = O : c’est faux" },
    { t: "Un diviseur de zéro n’a jamais d’inverse." }] },
  corps: { ti: "Un corps", l: [
    { t: "Un anneau unitaire, où 1 ≠ 0" },
    { t: "Tout élément non nul a un inverse pour ×.", r: "dans l’ensemble" },
    { t: "ℚ, ℝ et ℂ sont des corps." },
    { t: `ℤ : 2 × ${y} = 1 donne ${y} = 1/2`, r: "1/2 n’est pas entier : ℤ n’est pas un corps" }] },
  integre: { ti: "Un produit nul, dans un corps", l: [
    { t: `Dans un corps : ${a} × ${b} = 0, et ${a} ≠ 0.`, r: `on veut : ${b} = 0` },
    { q: 1, t: `${a}^{−1} × (${a} × ${b}) = ${a}^{−1} × 0`, r: `${a} n’est pas nul : il a un inverse` },
    { t: `${b} = 0`, r: `à gauche, ${a}^{−1} × ${a} = 1 ; à droite, le produit par 0 est 0` }] },
  retour: { ti: "La même preuve, modulo 17", l: [
    { t: `(3)  ${x}(${x} − 1) ≡ 0` },
    { t: `(4)  ${x} ≡ 0 ou ${x} − 1 ≡ 0` },
    { t: "ℤ/17ℤ est un corps, donc il est intègre.", r: "17 est premier : le passage de (3) à (4) est permis" }] },
  prouver: { ti: "Prouver « corps commutatif »", l: [
    { t: "(*K*, +) est un groupe commutatif.", r: "son neutre est le zéro de *K*" },
    { t: "× est distributive sur +." },
    { q: 1, t: "(*K* − {0}, ×) est un groupe commutatif.", r: "tous les éléments, sauf le zéro" },
    { t: "Donc (*K*, +, ×) est un corps commutatif." }] },
  regles: { ti: "Un espace vectoriel (*E*, +, ·)", l: [
    { t: "(*E*, +) est un groupe commutatif." },
    { q: 1, t: `(α + β)·${u} = α·${u} + β·${u}`, r: `2·${u} + 3·${u} = (2 + 3)·${u} = 5·${u}` },
    { t: `α·(${u} + ${v}) = α·${u} + α·${v}`, r: "un réel, deux vecteurs" },
    { t: `α·(β·${u}) = (αβ)·${u}  et  1·${u} = ${u}`, r: "α et β sont des réels" }] },
  critere: { ti: "Une copie modèle", l: [
    { t: `*F* = {(${x}, ${y}, *z*) ∈ ℝ^{3} / ${x} + 2${y} − *z* = 0}`, r: "une partie de ℝ^{3}, qui contient (0, 0, 0)" },
    { t: `Soient ${u} = (${x}, ${y}, *z*) et ${v} = (${x}′, ${y}′, *z*′) dans *F*.`, r: "α et β sont deux réels quelconques" },
    { q: 1, t: `α(${x} + 2${y} − *z*) + β(${x}′ + 2${y}′ − *z*′) = 0`, r: `c’est la condition, pour le vecteur α${u} + β${v}` },
    { t: `Donc α${u} + β${v} ∈ *F* : c’est un sous-espace.` }] },
  generatrice: { ti: "(*u*, *v*) est génératrice", l: [
    { q: 1, t: `Soit (${x}, ${y}) dans ℝ^{2}. On cherche α et β.`, r: `tels que α${u} + β${v} = (${x}, ${y})` },
    { t: `α + 3β = ${x}  et  2α + 5β = ${y}` },
    { t: `β = 2${x} − ${y}  et  α = −5${x} + 3${y}`, r: "une solution, quel que soit le vecteur" }] },
  libre: { ti: "(*u*, *v*) est libre", l: [
    { q: 1, t: `Soient α et β tels que α${u} + β${v} = (0, 0).`, r: "on veut : α = β = 0" },
    { t: "α + 3β = 0  et  2α + 5β = 0" },
    { t: "β = 0, puis α = 0", r: "deux fois la première ligne, moins la seconde" }] },
  rappel: { ti: "Sans revenir en arrière", l: [
    { t: "Modulo 14, avec ×" },
    { t: "9 × 11 = 99 = 7 × 14 + 1", r: "9 a un inverse : 11" },
    { t: "7 × 2 ≡ 0  et  8 × 7 = 56 ≡ 0", r: "7 et 8 sont des diviseurs de zéro" }] },
  carrek: { va: 1, ti: "Le carré de *K*", l: [
    { m: [["0", "1", "1", "0"], "×", ["0", "1", "1", "0"], "=", ["?|1", "?|0", "?|0", "?|1"]], r: "*K* × *K*" }] },
  produit: { ti: "Multiplier dans *E*", l: [
    { t: `(${a}I + ${b}*K*)(${c}I + ${d}*K*)` },
    { t: `= ${a}${c}I + ${a}${d}*K* + ${b}${c}*K* + ${b}${d}*K*^{2}`, r: "la distributivité, et I × *K* = *K* × I = *K*" },
    { q: 1, t: `= (${a}${c} + ${b}${d})I + (${a}${d} + ${b}${c})*K*`, r: "car *K*^{2} = I : le résultat est dans *E*" }] },
  heritage: { ti: "(*E*, +, ×) est un anneau unitaire", l: [
    { t: "(*E*, +) est un groupe commutatif.", r: "*E* est un sous-espace de M_{2}(ℝ)" },
    { t: "× est interne dans *E*, et I ∈ *E*." },
    { t: "× est associative dans M_{2}(ℝ), donc dans *E*." },
    { q: 1, t: "× est distributive sur + dans M_{2}(ℝ).", r: "donc dans *E* : cela s’hérite aussi" }] },
  lois: { ti: "Deux lois nouvelles sur ℝ", l: [
    { t: `${x} ⊕ ${y} = ${x} + ${y} − 1` },
    { t: `${x} ⊗ ${y} = ${x} + ${y} − ${x}${y}` },
    { t: "3 ⊕ 2 = 3 + 2 − 1 = 4" },
    { t: "3 ⊗ 2 = 3 + 2 − 3 × 2 = −1" }] },
  phi: { ti: `φ(${x}) = 1 − ${x}`, l: [
    { t: `φ(${x}) ⊕ φ(${y}) = (1 − ${x}) + (1 − ${y}) − 1`, r: `= 1 − (${x} + ${y}) = φ(${x} + ${y})` },
    { q: 1, t: `φ(${x}) ⊗ φ(${y}) = (1 − ${x}) + (1 − ${y}) − (1 − ${x})(1 − ${y})`, r: `la formule de ⊗, avec 1 − ${x} et 1 − ${y}` },
    { t: `= 1 − ${x}${y} = φ(${x} × ${y})`, r: "φ respecte aussi la seconde loi" }] },
  transport: { ti: "Transporter un corps", l: [
    { t: "(ℝ, +, ×) est un corps commutatif." },
    { t: "φ change + en ⊕, et × en ⊗." },
    { q: 1, t: `φ(ℝ) = ℝ, car φ(φ(${x})) = ${x}`, r: `chaque réel ${x} est l’image de φ(${x})` },
    { t: "Donc (ℝ, ⊕, ⊗) est un corps commutatif." }] },
  b1: { ti: "2022, normale : question 1-a)", l: [
    { t: `${MM(a, b)} = ${a}I + ${b}*K*, avec *K* = M(0, 1)`, r: "le plan de tout à l’heure, avec des entiers" },
    { t: "O = M(0, 0) ∈ *E*", r: "*E* n’est pas vide" },
    { q: 1, t: `${MM(a, b)} − ${MM(c, d)} = M(${a} − ${c}, ${b} − ${d})`, r: `et ${a} − ${c}, ${b} − ${d} sont dans ℤ` },
    { t: "Donc *E* est un sous-groupe de (M_{2}(ℝ), +)." }] },
  b2: { serre: 1, va: 1, ti: "2022, normale : question 1-b)", l: [
    { m: [["0", "3", "1", "0"], "×", ["0", "3", "1", "0"], "=", ["?|3", "?|0", "?|0", "?|3"]], r: "*K* × *K*" },
    { t: `(${a}I + ${b}*K*)(${c}I + ${d}*K*) = (${a}${c} + 3${b}${d})I + (${a}${d} + ${b}${c})*K*`, r: `= M(${a}${c} + 3${b}${d}, ${a}${d} + ${b}${c})` }] },
  b3: { ti: "2022, normale : question 1-c)", l: [
    { t: "(*E*, +) est un groupe commutatif.", r: "question 1-a), et + est commutative dans M_{2}(ℝ)" },
    { t: "× est interne dans *E*, et I = M(1, 0) ∈ *E*.", r: "question 1-b)" },
    { t: "× est associative, et distributive sur +.", r: "comme dans M_{2}(ℝ)" },
    { q: 1, t: `${a}${c} + 3${b}${d} = ${c}${a} + 3${d}${b}  et  ${a}${d} + ${b}${c} = ${c}${b} + ${d}${a}`, r: "× est commutative dans *E*" }] },
  b4: { ti: "2022, normale : question 2", l: [
    { t: `|(${a}${c} + 3${b}${d})^{2} − 3(${a}${d} + ${b}${c})^{2}|`, r: `l’image de ${MM(a, b)} × ${MM(c, d)}` },
    { q: 1, t: `= |(${a}^{2} − 3${b}^{2})(${c}^{2} − 3${d}^{2})|`, r: `les deux termes 6${a}${b}${c}${d} se compensent` },
    { t: `= |${a}^{2} − 3${b}^{2}| × |${c}^{2} − 3${d}^{2}|`, r: `= φ(${MM(a, b)}) × φ(${MM(c, d)})` }] },
  b5: { ti: "2022, normale : question 3-b)", l: [
    { t: "*X* × *Y* = I, avec *X* et *Y* dans *E*", r: "*X* est inversible dans (*E*, ×)" },
    { t: "φ(*X*) × φ(*Y*) = φ(I) = 1", r: "φ est un homomorphisme, et |1^{2} − 3 × 0^{2}| = 1" },
    { q: 1, t: "φ(*X*) et φ(*Y*) sont deux entiers naturels.", r: "leur produit vaut 1 : ils valent 1 tous les deux" },
    { t: "Donc φ(*X*) = 1." }] },
  b6: { serre: 1, va: 1, ti: "2022, normale : question 3-c)", l: [
    { m: [["2", "3", "1", "2"], "×", ["?|2", "?|−3", "?|−1", "?|2"], "=", ["1", "0", "0", "1"]], r: "M(2, 1), et φ(M(2, 1)) = |4 − 3| = 1" },
    { t: `En général, l’inverse est (${a}^{2} − 3${b}^{2}) ${MM(a, `−${b}`)}.`, r: `car ${a}^{2} − 3${b}^{2} vaut 1 ou −1 : il est dans *E*` }] },
  b8: { ti: "2022, normale : question 4-b)", l: [
    { t: "Soient *X* et *Y* dans *E*, avec *X* × *Y* = O." },
    { q: 1, t: "φ(*X*) × φ(*Y*) = φ(O) = 0", r: "φ est un homomorphisme" },
    { t: "Donc φ(*X*) = 0 ou φ(*Y*) = 0.", r: "un produit nul d’entiers a un facteur nul" },
    { t: "Donc *X* = O ou *Y* = O : *E* est intègre.", r: "question 4-a)" }] },
  b9: { ti: "2022, normale : question 4-c)", l: [
    { t: "Si *X* a un inverse dans *E*, alors φ(*X*) = 1.", r: "question 3-b)" },
    { q: 1, t: "M(2, 0) ≠ O, et φ(M(2, 0)) = 4 ≠ 1", r: "cette matrice non nulle n’a pas d’inverse dans *E*" },
    { t: "Donc (*E*, +, ×) n’est pas un corps.", r: "il est intègre, et pourtant ce n’est pas un corps" }] },
  c1: { ti: "2025, normale : question 2-b)", l: [
    { t: "M(1/2) × *N* = O, et *N* ≠ O", r: "question 2-a), calcul fait" },
    { q: 1, t: "Supposons que M(1/2) a un inverse.", r: "le contraire de ce qu’on veut prouver" },
    { t: "On multiplie à gauche par cet inverse : *N* = O.", r: "c’est faux : M(1/2) n’est pas inversible" }] },
  c2: { ti: "2025, normale : question 3", l: [
    { t: `M(${x}) × M(${y}) = M(${x} + ${y} − 2${x}${y})`, r: `question 1-b), avec ${x} ≠ 1/2 et ${y} ≠ 1/2` },
    { t: `(${x} − 1/2)(${y} − 1/2) ≠ 0`, r: `= −(1/2)(${x} + ${y} − 2${x}${y} − 1/2)` },
    { q: 1, t: `Donc ${x} + ${y} − 2${x}${y} ≠ 1/2.` },
    { t: `Donc M(${x}) × M(${y}) ≠ M(1/2).`, r: "car *A* ≠ O : M(*s*) = M(*t*) donne *s* = *t*" }] },
  c3: { ti: "2025, normale : question 4", l: [
    { t: "Stable : question 3. × est associative.", r: `commutative : ${x} + ${y} − 2${x}${y} = ${y} + ${x} − 2${y}${x}` },
    { t: "Neutre : I = M(0), et 0 ≠ 1/2." },
    { t: `M(2) × M(${y}) = M(2 + ${y} − 4${y})` },
    { t: `En général : ${y} = ${x}/(2${x} − 1), et ${y} ≠ 1/2`, r: `car 2${x} − 1 ≠ 0, et 2${x} ≠ 2${x} − 1` }] },
  c4: { ti: "2025, normale : question 5", l: [
    { q: 1, t: `φ(${x}) T φ(${y}) = M((1 − ${x})/2 + (1 − ${y})/2 − 1/2)`, r: "la formule de T" },
    { t: `= M((1 − (${x} + ${y}))/2) = φ(${x} + ${y})`, r: "φ est un homomorphisme de (ℝ, +) vers (*E*, T)" },
    { t: "M(*t*) = φ(1 − 2*t*), donc φ(ℝ) = *E*", r: "chaque matrice de *E* est une image" },
    { t: "(*E*, T) est un groupe commutatif.", r: "son neutre est φ(0) = M(1/2)" }] },
  c5: { ti: "2025, normale : question 6", l: [
    { t: "(*E*, T) : groupe commutatif, de zéro M(1/2)", r: "question 5" },
    { t: "(*E* − {M(1/2)}, ×) : groupe commutatif", r: "question 4" },
    { t: `φ(${x}) × φ(${y}) = φ(${x}${y})`, r: "un calcul à écrire dans ta copie" },
    { q: 1, t: `φ(${x}) × (φ(${y}) T φ(*z*)) = φ(${x}(${y} + *z*))`, r: `φ(${x}${y} + ${x}*z*) = (φ(${x}) × φ(${y})) T (φ(${x}) × φ(*z*))` },
    { t: "Donc (*E*, T, ×) est un corps commutatif.", r: "× est commutative : l’autre côté de la distributivité suit" }] },
  red: { serre: 1, ti: "À rédiger sur ta feuille", l: [
    { t: "a)  *M* T (*N* + *P*) = *M* × *A* × *N* + *M* × *A* × *P*", r: "définition de T, puis × distributive sur +" },
    { t: "= (*M* T *N*) + (*M* T *P*)", r: "de même, (*N* + *P*) T *M* = (*N* T *M*) + (*P* T *M*)" },
    { t: "b)  (*E*, +) : groupe commutatif ; T : distributive" },
    { t: "(*E*~, T) est un groupe commutatif." },
    { t: "Donc (*E*, +, T) est un corps commutatif." }] },
};
check(Object.values(COPIES).every((k) => k.l.filter((z) => z.q).length <= 1), "une seule ligne attendue par copie");
/** la place de la ligne attendue : c'est elle, et ce qui la précède, que l'élève voit avant de répondre */
export const avant = (k) => { const i = COPIES[k].l.findIndex((z) => z.q); return i < 0 ? 1 : i + 1; };
export const tout = (k) => COPIES[k].l.length;

const nu = (s) => String(s).replace(/[*_^{}~]/g, "").length;
/** la mise en page d'une copie : k (la taille, au plus 1,3 fois la taille de base), y (la ligne de base de chaque ligne), bas */
export const dispo = (cle) => {
  const K = COPIES[cle], n = K.l.length;
  const H = K.l.map((l) => (l.m ? 112 : 34) + (l.r ? (l.m ? 42 : 46) : 0)), S = H.reduce((p, r) => p + r, 0);
  const large = Math.max(...K.l.map((l) => Math.max(l.m ? 700 : nu(l.t) * 17.5, nu(l.r || "") * 14.6)));
  const k = K.serre ? Math.max(0.94, Math.min(1.3, 895 / large)) : Math.max(0.94, Math.min(1.3, 895 / large, (590 - 18 * n) / S));
  const pas = K.serre ? 18 : Math.max(14, Math.min(44, (590 - S * k) / n));
  let h = 122; const Y = H.map((z) => { const p = h; h += z * k + pas; return p; });
  return { k, y: Y, bas: h - pas };
};
