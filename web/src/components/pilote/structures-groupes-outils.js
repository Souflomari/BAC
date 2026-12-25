/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Lois et groupes » (structures algébriques 1, SM-A et SM-B) : les outils et les nombres.
 *
 * Ce fichier ne dessine rien. Chaque valeur que la leçon affiche est refaite ici, en arithmétique exacte (fractions de petits
 * entiers ; complexes et matrices 2 × 2 à coefficients rationnels) : la leçon refuse de se charger si un contrôle échoue.
 *
 * SOURCES [V], lues sur les scans d'AlloSchool, second lecteur du 25 décembre 2026 :
 *  · Sciences mathématiques, 2024, session de rattrapage, exercice 4 (3,5 points) : la loi (x + iy) * (x′ + iy′) ;
 *  · Sciences mathématiques, 2020, session normale, exercice 2 (3,5 points) : les matrices (1 x ; 0 y) ;
 *  · Sciences mathématiques, 2024, session normale, exercice 4, question 5 (1 point) : ℝ × ℝ* dans (ℂ × ℂ*, T).
 */
import { M, TN, outilsScene } from "./complexes-outils";
export { M, TN, outilsScene };

const check = (cond, quoi) => { if (!cond) throw new Error(`structures-groupes : contrôle raté (${quoi})`); };

/* ---------- fractions exactes : [n, d], d > 0 ---------- */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
export const Q = (n, d = 1) => { if (d === 0) throw new Error("division par zéro"); const g = pgcd(n, d) || 1, s = d < 0 ? -1 : 1; return [(s * n) / g, (s * d) / g]; };
const q = (x) => (Array.isArray(x) ? x : Q(x));
export const add = (a, b) => { a = q(a); b = q(b); return Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); };
export const mul = (a, b) => { a = q(a); b = q(b); return Q(a[0] * b[0], a[1] * b[1]); };
export const neg = (a) => mul(-1, a), sub = (a, b) => add(a, neg(b)), inv = (a) => { a = q(a); return Q(a[1], a[0]); };
export const eg = (a, b) => { a = q(a); b = q(b); return a[0] === b[0] && a[1] === b[1]; };
export const puis = (a, n) => { let r = Q(1); for (let i = 0; i < n; i++) r = mul(r, a); return r; };
/** « 7/2 », « −5 » : l'écriture d'une fraction dans le texte et dans les scènes */
export const qs = (a) => { a = q(a); return `${a[0] < 0 ? "−" : ""}${Math.abs(a[0])}${a[1] === 1 ? "" : `/${a[1]}`}`; };
export const qv = (a) => { a = q(a); return a[0] / a[1]; };
// des valeurs d'essai pour contrôler une identité (assez pour un polynôme de degré ≤ 8 en chaque lettre)
const ESSAIS = [Q(-3), Q(-2), Q(-1), Q(1, 2), Q(1), Q(2), Q(5), Q(7, 3), Q(4), Q(-5, 2)];
const partout = (f, n, L = ESSAIS) => { const va = (k, v) => (k === 0 ? f(...v) : L.every((x) => va(k - 1, [...v, x]))); return va(n, []); };

/* ---------- 1. le matelas : quatre positions, trois gestes ----------
   Une position : f (0 : la face marquée dessus ; 1 : dessous), t (0 : la marque « tête » à gauche ; 1 : à droite).
   N ne fait rien ; P tourne à plat (la tête change de bout) ; C bascule sur le côté (la face change) ; T bascule de la tête
   aux pieds (la face et la tête changent). */
export const GESTES = ["N", "P", "C", "T"];
const EFFET = { N: [0, 0], P: [0, 1], C: [1, 0], T: [1, 1] };
export const agir = ([f, t], g) => [f ^ EFFET[g][0], t ^ EFFET[g][1]];
export const compo = (a, b) => GESTES.find((g) => agir([0, 0], g).join() === agir(agir([0, 0], a), b).join());
export const TABLE_M = GESTES.map((a) => GESTES.map((b) => compo(a, b)));
check(TABLE_M.map((l) => l.join("")).join("|") === "NPCT|PNTC|CTNP|TCPN", "la table des gestes");
check(GESTES.every((g) => compo(g, g) === "N"), "chaque geste fait deux fois ramène au départ");
check(compo("C", "P") === "T" && compo("P", "T") === "C" && compo("T", "C") === "P" && compo("T", "T") === "N", "l'exemple, puis les trois cases de l'élève");
// un geste répété ne montre jamais plus de deux positions
check(GESTES.every((g) => { const vus = new Set(); let p = [0, 0]; for (let i = 0; i < 8; i++) { vus.add(p.join()); p = agir(p, g); } return vus.size <= 2; }), "l'énigme : 2 positions au plus");

/* ---------- 2. l'horloge à quatre heures et {1, i, −1, −i} ---------- */
export const TABLE_H = [0, 1, 2, 3].map((a) => [0, 1, 2, 3].map((b) => String((a + b) % 4)));
export const NOMS_I = ["1", "i", "−1", "−i"];
export const TABLE_I = [0, 1, 2, 3].map((a) => [0, 1, 2, 3].map((b) => NOMS_I[(a + b) % 4]));
{ // le produit réel des quatre complexes
  const Z = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  check(Z.every(([a, b], i) => Z.every(([c, d], j) => { const w = [a * c - b * d, a * d + b * c], k = Z.findIndex((z) => z[0] === w[0] && z[1] === w[1]); return NOMS_I[k] === TABLE_I[i][j]; })), "la table de {1, i, −1, −i}");
  // aucun changement de noms ne superpose la table du matelas et celle de l'horloge ; deux le font pour {1, i, −1, −i}
  const perms = []; const P = (r, l) => (l.length ? l.forEach((x) => P([...r, x], l.filter((y) => y !== x))) : perms.push(r)); P([], [0, 1, 2, 3]);
  const memes = (T, N) => perms.filter((p) => T.every((l, i) => l.every((x, j) => p[N.indexOf(x)] === (p[i] + p[j]) % 4))).length;
  check(memes(TABLE_M, GESTES) === 0 && memes(TABLE_I, NOMS_I) === 2, "les changements de noms");
}

/* ---------- 3. la loi de la leçon : x * y = xy − 3x − 3y + 12 sur ℝ∖{3} ---------- */
export const loi = (x, y) => add(sub(sub(mul(x, y), mul(3, x)), mul(3, y)), 12);
check(partout((x, y) => eg(loi(x, y), add(mul(sub(x, 3), sub(y, 3)), 3)), 2), "x * y = (x − 3)(y − 3) + 3");
check(partout((x, y, z) => eg(loi(loi(x, y), z), loi(x, loi(y, z))), 3), "associativité de *");
export const LOI = { neutre: Q(4), de: Q(5), sym: Q(7, 2) };
check(partout((x) => eg(loi(x, 4), x), 1) && eg(loi(LOI.de, LOI.sym), 4), "neutre 4, symétrique de 5 : 7/2");
check(partout((x) => eg(loi(x, 1), add(mul(-2, x), 9)), 1) && partout((x) => eg(loi(x, 3), 3), 1) && eg(loi(5, 4), 5), "les retours de `neutre` et `symetrique`");
check(partout((y) => eg(loi(5, y), add(mul(2, sub(y, 3)), 3)), 1), "5 * y = 2(y − 3) + 3");
check(partout((x, y) => eg(loi(add(x, 3), add(y, 3)), add(mul(x, y), 3)), 2), "φ(x) = x + 3 est un homomorphisme");
check(eg(loi(loi(1, 2), 5), loi(1, loi(2, 5))), "l'exemple de l'élève : (1 * 2) * 5 = 1 * (2 * 5)");
export const EX3 = { ab: loi(1, 2), g: loi(loi(1, 2), 5), bc: loi(2, 5) };
// la moyenne : commutative, pas associative
export const moy = (x, y) => mul(Q(1, 2), add(x, y));
export const MOY = { g: moy(moy(0, 0), 4), d: moy(0, moy(0, 4)) };
check(eg(MOY.g, 2) && eg(MOY.d, 1), "la moyenne : 2 et 1");
check(partout((x) => eg(add(add(x, -5), 5), x), 1), "le rappel : neutre −5");
check(eg(loi(5, 7), 11) && eg(mul(2, 4), 8) && eg(loi(1, Q(5, 2)), 4) && eg(mul(-2, Q(-1, 2)), 1) && eg(loi(1, 5), -1), "le nouveau nom : 5 * 7 = 11 et 2 × 4 = 8 ; le symétrique de 1");
export const SYM1 = Q(5, 2);
// x ⊥ y = x + 2y : 0 convient à droite, pas à gauche
check(partout((x) => eg(add(x, mul(2, 0)), x), 1) && !eg(add(0, mul(2, 3)), 3), "0 n'est neutre que d'un côté pour x + 2y");

/* ---------- 4. 2024 rattrapage : (x + iy) * (x′ + iy′) = (xy′ + y⁵x′) + iyy′ ---------- */
export const etoile = ([x, y], [a, b]) => [add(mul(x, b), mul(puis(y, 5), a)), mul(y, b)];
const zeg = (u, v) => eg(u[0], v[0]) && eg(u[1], v[1]);
const c = (a, b) => [Q(a), Q(b)];
export const zs = ([x, y]) => { const im = y[0] === 0 ? "" : `${Math.abs(y[0]) === 1 && y[1] === 1 ? "" : qs([Math.abs(y[0]), y[1]])}i`; return x[0] === 0 ? (im ? (y[0] < 0 ? "−" : "") + im : "0") : `${qs(x)}${im ? ` ${y[0] < 0 ? "−" : "+"} ${im}` : ""}`; };
check(zeg(etoile(c(1, 0), c(0, 2)), c(2, 0)) && zeg(etoile(c(0, 2), c(1, 0)), c(32, 0)), "1 * 2i = 2 et 2i * 1 = 32");
check(zeg(etoile(c(1, 0), c(1, 2)), c(2, 0)), "1 * (1 + 2i) = 2");
const CPL = [c(0, 1), c(1, 1), c(2, -1), c(-3, 2), [Q(1, 2), Q(-1, 2)], c(5, 3), c(1, 0), c(0, 0), c(-2, 5)];
check(CPL.every((u) => CPL.every((v) => CPL.every((w) => zeg(etoile(etoile(u, v), w), etoile(u, etoile(v, w)))))), "associativité de la loi du sujet");
check(CPL.every((u) => zeg(etoile(u, c(0, 1)), u) && zeg(etoile(c(0, 1), u), u)), "i est neutre des deux côtés");
export const symE = ([x, y]) => [neg(mul(x, inv(puis(y, 6)))), inv(y)];
check(CPL.filter((u) => u[1][0] !== 0).every((u) => zeg(etoile(u, symE(u)), c(0, 1)) && zeg(etoile(symE(u), u), c(0, 1))), "le symétrique −x/y⁶ + i/y, des deux côtés");
check(zeg(etoile(c(1, 1), c(0, 2)), c(2, 2)) && zeg(etoile(c(0, 2), c(1, 1)), c(32, 2)), "le contre-exemple pris dans E");
check(zeg(etoile(c(0, 1), c(0, 2)), etoile(c(0, 2), c(0, 1))) && zeg(etoile(c(0, 2), c(0, 3)), c(0, 6)) && zeg(etoile(c(0, 3), c(0, 2)), c(0, 6)), "les couples qui ne réfutent rien");
check(partout((y, z) => zeg(etoile([Q(0), y], symE([Q(0), z])), [Q(0), mul(y, inv(z))]), 2), "F : yi * (symétrique de y′i) = (y/y′)i");
check(partout((x, z) => zeg(etoile([x, Q(1)], [z, Q(1)]), [add(x, z), Q(1)]), 2), "G : (x + i) * (x′ + i) = (x + x′) + i");

/* ---------- 5. 2020 normale : les matrices (1 x ; 0 y) ---------- */
export const mm = (A, B) => [0, 1].map((i) => [0, 1].map((j) => add(mul(A[i][0], B[0][j]), mul(A[i][1], B[1][j]))));
const mat = (a, b, d, e) => [[q(a), q(b)], [q(d), q(e)]];
const meg = (A, B) => A.every((l, i) => l.every((x, j) => eg(x, B[i][j])));
export const SAV = { A: mat(1, 2, 0, 1), B: mat(1, 3, 0, 4) };
check(meg(mm(SAV.A, SAV.B), mat(1, 11, 0, 4)), "le produit : 11 en haut à droite");
export const E20 = (x, y) => mat(1, x, 0, y);
check(partout((x, y, a, b) => meg(mm(E20(x, y), E20(a, b)), E20(add(a, mul(x, b)), mul(y, b))), 4, ESSAIS.slice(0, 5)), "le produit de deux matrices de E");
check(meg(mm(E20(1, 1), E20(0, 2)), E20(2, 2)) && meg(mm(E20(0, 2), E20(1, 1)), E20(1, 2)), "E n'est pas commutatif : 2 contre 1");
check(partout((x, y) => y[0] === 0 || meg(mm(E20(x, y), E20(neg(mul(x, inv(y))), inv(y))), E20(0, 1)), 2), "l'inverse dans E");
export const M20 = (x) => E20(sub(x, 1), x);
check(partout((x, y) => meg(mm(M20(x), M20(y)), M20(mul(x, y))), 2) && meg(M20(1), E20(0, 1)), "M(x) × M(y) = M(xy), M(1) = I");

/* ---------- 6. 2024 normale, question 5 : (a, b) T (c, d) = (a d̄ + c, bd), restreinte à ℝ × ℝ* ---------- */
export const loiT = ([a, b], [x, d]) => [add(mul(a, d), x), mul(b, d)];
check(partout((a, b, x, d) => { const s = [neg(mul(x, inv(d))), inv(d)]; return zeg(loiT([x, d], s), c(0, 1)) && zeg(loiT([a, b], s), [mul(sub(a, x), inv(d)), mul(b, inv(d))]); }, 4, ESSAIS.slice(0, 6)), "le critère sur ℝ × ℝ* : ((a − c)/d, b/d)");

/* ---------- 7. les lignes que la scène `copie` écrit ----------
   t : la ligne (ou plusieurs rangées) ; r : sa raison, dessous ; m : une ligne de matrices 2 × 2 ; q : la ligne attendue (un « ? »
   jusqu'à la réponse). Mini-balisage des scènes : *x* italique, ^{…}, _{…} ; « ~ » est l'étoile de ℝ*, qu'il ne faut pas lire
   comme un début d'italique. */
const mx = "*x*", my = "*y*";
export const COPIES = {
  test: { ti: "Une affirmation sur tous les réels", l: [
    { t: `« ${mx} − ${my} = ${my} − ${mx}, pour tous ${mx} et ${my}. »`, r: "une affirmation fausse" },
    { q: 1, t: `${mx} = 1 et ${my} = 0 : 1 − 0 = 1, mais 0 − 1 = −1`, r: "un seul couple suffit : l’affirmation est fausse" }] },
  savoir: { ti: "Trois rappels", l: [
    { t: "∀ : « pour tous ». ∃ : « il existe ».", r: "un « pour tous » se prouve avec des lettres" },
    { t: "2^{*n*} × 2^{*m*} = 2^{*n* + *m*}  et  1/2^{*m*} = 2^{−*m*}", r: "les puissances de 2, pour *n* et *m* entiers relatifs" },
    { t: "Une bijection de *A* vers *B*", r: "chaque élément de *B* a un seul antécédent dans *A*" }] },
  interne: { ti: "L’addition reste-t-elle dans l’ensemble ?", l: [
    { t: `${mx} et ${my} sont dans l’ensemble.`, r: `leur somme est-elle toujours dans l’ensemble ?` },
    { t: "pairs : 2*k* + 2*m* = 2(*k* + *m*)", r: "toujours pair : on reste dans l’ensemble" },
    { t: "impairs : 1 + 3 = 4", r: "4 est pair : on est sorti" },
    { t: "premiers : 2 + 7 = 9", r: "9 = 3 × 3 : on est sorti" }] },
  stable: { ti: "ℝ − {3} est stable", l: [
    { t: `Soient ${mx} et ${my} dans ℝ − {3}.`, r: "deux éléments quelconques : des lettres" },
    { t: `${mx} * ${my} − 3 = (${mx} − 3)(${my} − 3)`, r: "développe le second membre pour le vérifier" },
    { q: 1, t: `Ce produit n’est pas nul, car ${mx} ≠ 3 et ${my} ≠ 3.`, r: "un produit de réels non nuls n’est pas nul" },
    { t: `Donc ${mx} * ${my} ≠ 3.`, r: `${mx} * ${my} est dans ℝ − {3} : la partie est stable` }] },
  moyenne: { ti: "La loi « moyenne »", l: [
    { t: `${mx} m ${my} = (${mx} + ${my})/2`, r: "sur ℝ" },
    { t: `(${my} + ${mx})/2 est le même nombre`, r: "elle est commutative" },
    { t: "(0 m 0) m 4 = 0 m 4 = 2" },
    { t: "0 m (0 m 4) = 0 m 2 = 1", r: "2 ≠ 1 : elle n’est pas associative" }] },
  quelconque: { ti: "La copie d’un élève", l: [
    { t: "(1 * 2) * 5 = 5 * 5 = 7" },
    { t: "1 * (2 * 5) = 1 * 1 = 7" },
    { t: "« Donc la loi * est associative. »", r: "la conclusion est juste, la preuve ne l’est pas" },
    { t: `(${mx} * ${my}) * *z* = (${mx} − 3)(${my} − 3)(*z* − 3) + 3`, r: `pour tous ${mx}, ${my}, *z* de ℝ − {3}` },
    { t: `${mx} * (${my} * *z*) = (${mx} − 3)(${my} − 3)(*z* − 3) + 3`, r: "la même expression : * est associative" }] },
  neutre: { ti: "Chercher le neutre", l: [
    { t: `${mx} * *e* = ${mx}, pour tous les ${mx} de ℝ − {3}`, r: "*e* est le même pour tous" },
    { t: `(${mx} − 3)(*e* − 3) = ${mx} − 3`, r: "on retranche 3 aux deux membres" },
    { t: "*e* − 3 = 1, donc *e* = 4", r: `on divise par ${mx} − 3, qui n’est pas nul` },
    { t: `4 * ${mx} = ${mx} * 4 = ${mx}`, r: `la formule est la même en échangeant ${mx} et ${my}` }] },
  cotes: { ti: "Une autre loi sur ℝ", l: [
    { t: `${mx} ⊥ ${my} = ${mx} + 2${my}` },
    { t: `${mx} ⊥ 0 = ${mx}, pour tous les ${mx}` },
    { q: 1, t: `0 ⊥ ${mx} = 0 + 2${mx} = 2${mx}`, r: `ce n’est pas ${mx} : 0 n’est pas le neutre` }] },
  symetrique: { ti: "Chercher un symétrique", l: [
    { t: `5 * ${my} = 4`, r: "4 est le neutre" },
    { t: `(5 − 3)(${my} − 3) + 3 = 4`, r: "la formule de la loi, avec 5" },
    { t: `2(${my} − 3) = 1, donc ${my} = 3 + 1/2 = 7/2`, r: `et 7/2 * 5 = 4 aussi, car ${mx} * ${my} = ${my} * ${mx}` }] },
  groupe: { ti: "Un groupe : quatre exigences", l: [
    { t: "1. une loi interne", r: "on reste dans l’ensemble" },
    { t: "2. une loi associative", r: "les parenthèses peuvent bouger" },
    { t: "3. un élément neutre", r: "le même pour tous, des deux côtés" },
    { t: "4. un symétrique pour chaque élément", r: "dans l’ensemble, des deux côtés" },
    { t: `(ℝ, ×) : 0 × ${my} = 1 est impossible`, r: "l’exigence 4 tombe : ce n’est pas un groupe" }] },
  simplifier: { ti: "Simplifier dans un groupe", l: [
    { t: `*a* * ${mx} = *a* * ${my}`, r: `on veut en tirer ${mx} = ${my}` },
    { t: `*a*′ * (*a* * ${mx}) = *a*′ * (*a* * ${my})`, r: "on compose à gauche par *a*′, le symétrique de *a*" },
    { q: 1, t: `(*a*′ * *a*) * ${mx} = (*a*′ * *a*) * ${my}`, r: "la loi est associative" },
    { t: `*e* * ${mx} = *e* * ${my}, donc ${mx} = ${my}`, r: "*a*′ * *a* = *e*, puis *e* est neutre" }] },
  produit: { ti: "Défaire *a* * *b*", l: [
    { t: "(*a* * *b*) * ? = *e*", r: "on cherche le symétrique de *a* * *b*" },
    { t: "(*a* * *b*) * (*b*′ * *a*′)", r: "l’ordre s’inverse : *b*′ d’abord" },
    { t: "= *a* * (*b* * *b*′) * *a*′", r: "la loi est associative" },
    { t: "= *a* * *a*′ = *e*", r: "l’autre côté se fait pareil" }] },
  puissances: { ti: "Une partie de (ℝ~_{+}, ×)", l: [
    { t: "*A* = {1 ; 2 ; 4 ; 8 ; …}", r: "les 2^{*n*}, avec *n* ∈ ℕ" },
    { t: "2^{*n*} × 2^{*m*} = 2^{*n* + *m*}, et 1 = 2^{0}", r: "stable, et le neutre y est" },
    { t: "2 × 1/2 = 1, mais 1/2 n’est pas dans *A*", r: "2 n’a pas son symétrique : pas de sous-groupe" }] },
  pourquoi: { ti: "Pourquoi une seule ligne suffit", l: [
    { t: `${mx} * ${my}′ ∈ *H*, pour tous ${mx} et ${my} de *H*`, r: `${my}′ est le symétrique de ${my}, et *H* n’est pas vide` },
    { q: 1, t: `${my} = ${mx} : ${mx} * ${mx}′ = *e* ∈ *H*`, r: "le neutre est dans *H*" },
    { t: `${mx} = *e* : *e* * ${my}′ = ${my}′ ∈ *H*`, r: "les symétriques sont dans *H*" },
    { t: `${mx} * (${my}′)′ = ${mx} * ${my} ∈ *H*`, r: `*H* est stable : le symétrique de ${my}′ est ${my}` }] },
  critere: { ti: "Une copie modèle", l: [
    { t: "1 = 2^{0} ∈ *K*", r: "*K* n’est pas vide, et *K* ⊂ ℝ~_{+}" },
    { t: `Soient ${mx} = 2^{*n*} et ${my} = 2^{*m*}, avec *n*, *m* ∈ ℤ.`, r: "deux éléments quelconques de *K*" },
    { q: 1, t: `${mx} × 1/${my} = 2^{*n* − *m*}, et *n* − *m* ∈ ℤ`, r: `donc ${mx} × 1/${my} ∈ *K*` },
    { t: "Donc *K* est un sous-groupe de (ℝ~_{+}, ×).", r: "la phrase de conclusion, avec le groupe et sa loi" }] },
  heritage: { ti: "Dans *K*, avec ×", l: [
    { t: `(${mx} × ${my}) × *z* = ${mx} × (${my} × *z*)`, r: `pour tous ${mx}, ${my}, *z* de *K*` },
    { t: "Vrai pour tous les réels de ℝ~_{+}", r: "donc vrai pour ceux de *K*" },
    { t: "De même, × est commutative dans *K*.", r: "un sous-groupe d’un groupe commutatif est commutatif" }] },
  rappel: { ti: "Sans revenir en arrière", l: [
    { t: `${mx} * ${my} = ${mx} + ${my} + 5`, r: "une nouvelle loi sur ℝ" },
    { t: `${mx} + *e* + 5 = ${mx}, donc *e* = −5`, r: `et l’autre côté suit : ${mx} * ${my} = ${my} * ${mx}` }] },
  homo: { ti: "φ respecte les lois", l: [
    { t: "φ(*X*) = *X* + 3", r: "*X* ≠ 0, donc *X* + 3 ≠ 3 : on arrive dans ℝ − {3}" },
    { q: 1, t: "φ(*X*) * φ(*Y*) = (*X* + 3 − 3)(*Y* + 3 − 3) + 3", r: `la formule ${mx} * ${my} = (${mx} − 3)(${my} − 3) + 3` },
    { t: "= *XY* + 3 = φ(*X* × *Y*)", r: "φ est un homomorphisme de (ℝ~, ×) vers (ℝ − {3}, *)" }] },
  image: { ti: "Montrer que φ(ℝ~) = ℝ − {3}", l: [
    { t: "Si *X* ≠ 0, alors φ(*X*) = *X* + 3 ≠ 3.", r: "premier sens : φ(ℝ~) ⊂ ℝ − {3}" },
    { q: 1, t: `Si ${my} ≠ 3, alors ${my} = φ(${my} − 3), et ${my} − 3 ≠ 0.`, r: "second sens : ℝ − {3} ⊂ φ(ℝ~)" },
    { t: "Donc φ(ℝ~) = ℝ − {3}.", r: "les deux sens, puis la conclusion" }] },
  transport: { ti: "Ce que φ emporte", l: [
    { t: "(*A*, ⊥) est un groupe, de neutre *e*." },
    { t: `φ(${mx} ⊥ ${my}) = φ(${mx}) T φ(${my})`, r: "φ : homomorphisme de (*A*, ⊥) vers (*B*, T)" },
    { t: "(φ(*A*), T) est un groupe.", r: `neutre φ(*e*) ; symétrique de φ(${mx}) : φ(${mx}′)` },
    { t: "Il est commutatif si (*A*, ⊥) l’est." }] },
  conclure: { ti: "La copie se termine", l: [
    { t: "φ est un homomorphisme de (ℝ~, ×) vers (ℝ − {3}, *)." },
    { t: "φ(ℝ~) = ℝ − {3}." },
    { q: 1, t: "(ℝ~, ×) est un groupe commutatif.", r: "un groupe usuel : on peut le citer" },
    { t: "Donc (ℝ − {3}, *) est un groupe commutatif.", r: "son neutre est φ(1) = 4" }] },
  iso: { ti: "Un isomorphisme", l: [
    { t: "un homomorphisme", r: "φ respecte les deux lois" },
    { t: "et une bijection", r: "chaque élément d’arrivée a un seul antécédent" },
    { t: `ln(${mx} × ${my}) = ln ${mx} + ln ${my}`, r: "et ln est une bijection de ]0 ; +∞[ sur ℝ" }] },
  b1: { serre: 1, ti: "2024, rattrapage : partie I, 1", l: [
    { t: "1 * 2*i* = (1 × 2 + 0^{5} × 0) + *i* × 0 × 2 = 2", r: `1-a) : ${mx} = 1, ${my} = 0, ${mx}′ = 0, ${my}′ = 2` },
    { q: 1, t: "2*i* * 1 = (0 × 0 + 2^{5} × 1) + *i* × 2 × 0 = 32", r: `${mx} = 0, ${my} = 2, ${mx}′ = 1, ${my}′ = 0` },
    { t: "2 ≠ 32 : la loi * n’est pas commutative.", r: "un seul couple suffit" }] },
  b2: { ti: "2024, rattrapage : partie I, 2", l: [
    { t: `(${mx}${my}′ + ${my}^{5}${mx}′)${my}″ + (${my}${my}′)^{5}${mx}″`, r: "la partie réelle de (*z* * *z*′) * *z*″" },
    { q: 1, t: `${mx}(${my}′${my}″) + ${my}^{5}(${mx}′${my}″ + ${my}′^{5}${mx}″)`, r: "la partie réelle de *z* * (*z*′ * *z*″)" },
    { t: `= ${mx}${my}′${my}″ + ${my}^{5}${mx}′${my}″ + ${my}^{5}${my}′^{5}${mx}″`, r: "les deux se développent ainsi" },
    { t: `Partie imaginaire : ${my}${my}′${my}″ des deux côtés.`, r: "la loi * est associative" }] },
  b3: { ti: "2024, rattrapage : partie I, 3", l: [
    { t: "1 * 2*i* = 2  et  1 * (1 + 2*i*) = 2", r: "3-a) : 1 × 2 + 0^{5} × 1 = 2, et 0 × 2 = 0" },
    { t: "Supposons que (ℂ, *) est un groupe." },
    { q: 1, t: "On simplifie par 1 à gauche : 2*i* = 1 + 2*i*", r: "dans un groupe, *a* * *z* = *a* * *w* donne *z* = *w*" },
    { t: "C’est faux : (ℂ, *) n’est pas un groupe.", r: "« en déduire » : on se sert de 1-a) et de 3-a)" }] },
  b4: { ti: "2024, rattrapage : partie I, 4", l: [
    { t: `Partie imaginaire du résultat : ${my}${my}′ ≠ 0`, r: `car ${my} ≠ 0 et ${my}′ ≠ 0 : *E* est stable` },
    { t: "La loi * est associative dans ℂ, donc dans *E*." },
    { q: 1, t: "*z* * *i* = *z*  et  *i* * *z* = *z*", r: "le neutre est *i*, et *i* ∈ *E*" }] },
  b5: { ti: "Le symétrique de *z* = *x* + *iy*", l: [
    { t: `${my}${my}′ = 1, donc ${my}′ = 1/${my}`, r: "parties imaginaires de *z* * *z*′ = *i*" },
    { t: `${mx}${my}′ + ${my}^{5}${mx}′ = 0`, r: "parties réelles" },
    { q: 1, t: `${mx}′ = −${mx}/${my}^{6}`, r: `car ${my}^{5}${mx}′ = −${mx}/${my}, et ${my} ≠ 0` }] },
  b6: { ti: "L’autre côté", l: [
    { t: `*z*′ = −${mx}/${my}^{6} + (1/${my})*i*` },
    { t: "*z* * *z*′ = *i*", r: "fait à l’étape d’avant" },
    { q: 1, t: "*z*′ * *z* = *i*", r: `partie réelle : −${mx}/${my}^{6} × ${my} + (1/${my})^{5} × ${mx} = 0` },
    { t: `Partie imaginaire : (1/${my}) × ${my} = 1`, r: "(*E*, *) est un groupe" }] },
  b7: { ti: "Non commutatif", l: [
    { t: "(*E*, *) est un groupe.", r: "reste à prouver : non commutatif" },
    { t: "(1 + *i*) * 2*i* = 2 + 2*i*" },
    { t: "2*i* * (1 + *i*) = 32 + 2*i*", r: "les deux nombres sont dans *E*" },
    { t: "Donc (*E*, *) est un groupe non commutatif." }] },
  b8: { ti: "2024, rattrapage : partie II, 1", l: [
    { t: "*i* ∈ *F*, et *F* ⊂ *E*", r: "*F* n’est pas vide" },
    { t: `Soient ${my}*i* et *ti* dans *F*, avec ${my} ≠ 0 et *t* ≠ 0.`, r: "le symétrique de *ti* est (1/*t*)*i*" },
    { t: `${my}*i* * (1/*t*)*i* = (${my}/*t*)*i*` },
    { q: 1, t: `${my}/*t* ≠ 0, donc (${my}/*t*)*i* ∈ *F*`, r: "la condition qui définit *F*" },
    { t: "Donc *F* est un sous-groupe de (*E*, *)." }] },
  b9: { ti: "2024, rattrapage : partie II, 2", l: [
    { t: "(ℝ, +) est un groupe commutatif." },
    { q: 1, t: "φ est un homomorphisme, et φ(ℝ) = *G*.", r: "φ(ℝ) = {*x* + *i* / *x* ∈ ℝ} = *G*, par définition" },
    { t: "(*x* + *i*) * (*t* + *i*) = (*x* + *t*) + *i*", r: "la preuve de b) : φ(*x*) * φ(*t*) = φ(*x* + *t*)" },
    { t: "Donc (*G*, *) est un groupe commutatif.", r: "son neutre est φ(0) = *i*" }] },
  mat: { ti: "Le produit de deux matrices", l: [
    { m: [["1", "2", "0", "1"], "×", ["1", "3", "0", "4"], "=", ["1", "?|11", "0", "4"]], r: "la case du haut, à droite" },
    { t: "1 × 3 + 2 × 4 = 11", r: "la première ligne, puis la seconde colonne" }] },
  s1: { ti: "2020 : *E* est stable", l: [
    { m: [["1", mx, "0", my], "×", ["1", `${mx}′`, "0", `${my}′`], "=", ["1", `${mx}′ + ${mx}${my}′`, "0", `${my}${my}′`]], r: `avec ${my} ≠ 0 et ${my}′ ≠ 0` },
    { q: 1, t: `${my}${my}′ ≠ 0, car ${my} ≠ 0 et ${my}′ ≠ 0`, r: `et ${mx}′ + ${mx}${my}′ est un réel` },
    { t: "Donc *E* est stable pour ×." }] },
  s2: { ti: "2020 : φ est un homomorphisme", l: [
    { m: [["1", `${mx} − 1`, "0", mx], "×", ["1", `${my} − 1`, "0", my], "=", ["1", `?|${mx}${my} − 1`, "0", `${mx}${my}`]], r: `M(${mx}) × M(${my})` },
    { q: 1, t: `1 × (${my} − 1) + (${mx} − 1) × ${my}`, r: "première ligne, seconde colonne" },
    { t: `= ${my} − 1 + ${mx}${my} − ${my} = ${mx}${my} − 1`, r: `c’est la case de M(${mx}${my})` },
    { t: `Donc φ(${mx}) × φ(${my}) = φ(${mx}${my}).` }] },
  s3: { serre: 1, ti: "2020 : la déduction", l: [
    { t: "(ℝ~, ×) est un groupe commutatif." },
    { t: "φ est un homomorphisme, et φ(ℝ~) = *F*." },
    { t: "Donc (*F*, ×) est un groupe commutatif." },
    { t: "Son neutre est φ(1) = M(1) : (1 ; 0) puis (0 ; 1)." }] },
  red: { serre: 1, ti: "À rédiger sur ta feuille", l: [
    { t: "(ℂ × ℂ~, T) est un groupe." },
    { t: "(*a*, *b*) T (*c*, *d*) = (*ad* + *c*, *bd*)" },
    { t: "*bd* ≠ 0, et (0, 1) est dans ℝ × ℝ~" },
    { t: "(−*a*/*b*, 1/*b*) est dans ℝ × ℝ~" }] },
};
check(Object.values(COPIES).every((k) => k.l.filter((x) => x.q).length <= 1), "une seule ligne attendue par copie");
/** la place de la ligne attendue : c'est elle, et ce qui la précède, que l'élève voit avant de répondre */
export const avant = (k) => { const i = COPIES[k].l.findIndex((x) => x.q); return i < 0 ? 1 : i + 1; };
export const tout = (k) => COPIES[k].l.length;

const nu = (s) => String(s).replace(/[*_^{}~]/g, "").length;
/** la mise en page d'une copie : k (la taille, au plus 1,3 fois la taille de base), y (la ligne de base de chaque ligne), bas */
export const dispo = (c) => {
  const K = COPIES[c], n = K.l.length;
  const H = K.l.map((l) => (l.m ? 112 : 34) + (l.r ? (l.m ? 42 : 38) : 0)), S = H.reduce((a, b) => a + b, 0);
  const large = Math.max(...K.l.map((l) => Math.max(l.m ? 620 : nu(l.t) * 17.5, nu(l.r || "") * 14.6)));
  const k = K.serre ? Math.max(1, Math.min(1.3, 895 / large)) : Math.max(0.94, Math.min(1.3, 895 / large, (590 - 18 * n) / S));
  const pas = K.serre ? 18 : Math.max(14, Math.min(44, (590 - S * k) / n));
  let y = 122; const Y = H.map((h) => { const v = y; y += h * k + pas; return v; });
  return { k, y: Y, bas: y - pas };
};
