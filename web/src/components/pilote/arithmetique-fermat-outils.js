/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres premiers et théorème de Fermat » : les nombres de la leçon.
 *
 * `V` porte les nombres calculés que la leçon affiche. Les calculs écrits dans les textes sont refaits ici, un par un :
 * la leçon refuse de se charger si l'un d'eux est faux. L'écriture des formules dans la scène vient de la leçon 1
 * (`outilsAb`, arithmetique-bezout-outils.js) : *x* en italique, ^{…} et _{…}.
 */
import { mod, pgcd, inverse } from "./arithmetique-bezout-outils.js";

/** a^k modulo n, sans dépasser les entiers exacts (n < 2^26) */
export const puis = (a, k, n) => { let r = 1, b = mod(a, n); while (k > 0) { if (k % 2) r = (r * b) % n; b = (b * b) % n; k = Math.floor(k / 2); } return r % n; };
export const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
/** la décomposition : [[p, exposant], …] */
export const facteurs = (n) => { const L = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) L.push([p, e]); } return L; };
export const nbDiviseurs = (n) => facteurs(n).reduce((m, [, e]) => m * (e + 1), 1);
export const ppcm = (a, b) => (a * b) / pgcd(a, b);
/** la longueur du motif de 1/p : le plus petit d avec 10^d ≡ 1 [p] */
export const periode = (p) => { let r = 10 % p, d = 1; while (r !== 1) { r = (r * 10) % p; d++; } return d; };
/** la suite 1, a, a², … modulo n, jusqu'au retour à 1 */
export const tour = (a, n) => { const L = [1]; do L.push((L[L.length - 1] * a) % n); while (L[L.length - 1] !== 1); return L; };

const vrai = (quoi, c) => { if (!c) throw new Error(`arithmetique-fermat : calcul faux (${quoi})`); };
const eg = (quoi, a, b) => { vrai(`${quoi} : ${a} et ${b}`, a === b); return a; };

export const V = {
  deux5: eg("2⁵ modulo 7", puis(2, 5, 7), 4), test: eg("dernier premier pour 211", [2, 3, 5, 7, 11, 13, 17].filter((p) => p * p <= 211).pop(), 13),
  exp2: eg("exposant de 2 dans 504", facteurs(504)[0][1], 3), nb: eg("diviseurs de 504", nbDiviseurs(504), 24), pgcd: eg("504 et 540", pgcd(504, 540), 36),
  reste: eg("reste après 12", (12 * 10) % 13, 3), reduire: eg("2¹⁰⁰ modulo 13", puis(2, 100, 13), 3), rappel: eg("3³⁴ modulo 11", puis(3, 34, 11), 4),
  aucune: eg("3³ modulo 7", puis(3, 3, 7), 6), systeme: eg("x ≡ 2 [5], x ≡ 3 [7]", [...Array(35).keys()].find((x) => x % 5 === 2 && x % 7 === 3), 17),
  inv7: eg("inverse de 7 modulo 13", inverse(7, 13), 2), bac: eg("10⁴ modulo 13", puis(10, 4, 13), 3),
};
export const TOUR10 = tour(10, 13), TOUR2 = tour(2, 13); // 1 ÷ 13, et les puissances de 2 modulo 13

vrai("les motifs", [[7, 6], [11, 2], [13, 6], [37, 3], [41, 5]].every(([p, d]) => periode(p) === d && (p - 1) % d === 0) && 100000 === 41 * 2439 + 1);
vrai("les tours", TOUR10.join() === "1,10,9,12,3,4,1" && TOUR2.length === 13);
vrai("simplifier", mod(3 * 8, 7) === mod(3 * 1, 7) && mod(3 * 3, 6) === mod(3 * 1, 6));
vrai("test", premier(211) && 13 * 13 === 169 && 17 * 17 === 289);
vrai("nombres de Fermat", [3, 5, 17, 257, 65537].every(premier) && 641 * 6700417 === 2 ** 32 + 1 && 2 ** 32 + 1 === 4294967297);
vrai("504 et 540", 504 === 8 * 9 * 7 && 540 === 4 * 27 * 5 && 504 % 36 === 0 && 504 % 48 !== 0 && 504 % 54 !== 0 && ppcm(504, 540) === 7560 && 7560 === 8 * 27 * 5 * 7 && 4 * 9 * 5 * 7 === 1260 && 1260 % 504 !== 0 && 36 * 7560 === 504 * 540);
vrai("6 et 10", 30 % 6 === 0 && 30 % 10 === 0 && 30 % 60 !== 0 && 30 % 16 !== 0);
vrai("triples modulo 7", [1, 2, 3, 4, 5, 6].map((x) => (3 * x) % 7).join() === "3,6,2,5,1,4" && 3 ** 6 === 7 * 104 + 1);
vrai("lignes de fermat", puis(5, 12, 13) === 1 && puis(26, 12, 13) === 0 && puis(5, 8, 9) === 7);
vrai("rappel", 3 ** 4 === 11 * 7 + 4 && 34 === 10 * 3 + 4);
vrai("racine de 1", mod(36, 7) === 1 && mod(9, 8) === 1);
vrai("x² ≡ 3 [7]", [0, 1, 2, 3, 4, 5, 6].every((x) => (x * x) % 7 !== 3));
vrai("x⁷ et x¹⁰", 3 * 7 === 2 * 10 + 1 && [...Array(11).keys()].filter((x) => puis(x, 7, 11) === 1).join() === "1");
vrai("17 et 35", 17 % 5 === 2 && 17 % 7 === 3 && 52 % 5 === 2 && 52 % 7 === 3);
vrai("(D) de 2020", [...Array(13).keys()].every((x) => mod(7 * x ** 3 - 5, 13) !== 0) && 2 * 7 === 13 + 1);
vrai("(F) de 2021", [...Array(43).keys()].filter((x) => puis(x, 41, 43) === 4).join() === "11" && 4 * 11 === 43 + 1 && 11 * 41 === 43 * 10 + 21);
vrai("(S) de 2021", [...Array(2021).keys()].filter((x) => puis(x, 41, 43) === 4 && puis(x, 47, 47) === 10).join() === "527" && 527 === 43 * 12 + 11 && 527 === 47 * 11 + 10 && 43 * 47 === 2021);
vrai("2017", premier(2017) && 2016 === 32 * 9 * 7);
