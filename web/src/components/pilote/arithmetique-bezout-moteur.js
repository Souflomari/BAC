/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Diviser, Bézout, Gauss » : division, congruences, Bézout, Gauss, ax + by = c (maths, 2ᵉ Bac, Sciences mathématiques),
 * format v3. Leçon 1 sur 2 de l'arithmétique. Plan d'auteur : docs/refonte/specs/arithmetique-bezout.md.
 * Les sujets cités, mot pour mot : docs/sujets/maths/arithmetique.md (2021 normale, 2012 normale) et
 * docs/sujets/_incoming/maths-sm-2024-r.md (2024 rattrapage).
 *
 * Onze parties : l'énigme, ce qu'il faut savoir, même reste, un chiffre est un reste, Euclide et Bézout, défaire une
 * multiplication, Gauss, l'équation, un exemple commenté, à toi, le bilan.
 * Les scènes : arithmetique-bezout-scenes-{a,b}.js ; les calculs, refaits un par un : arithmetique-bezout-outils.js.
 * Dans les textes, *x* s'écrit en italique (`ital`).
 */
import { monterLecon } from "./noyau";
import { lireNombre, proche } from "./exercices/nombre";
import { AUTREMENT } from "./arithmetique-bezout-autrement";
import { V, outilsAb } from "./arithmetique-bezout-outils";
import { scenesA } from "./arithmetique-bezout-scenes-a";
import { scenesB } from "./arithmetique-bezout-scenes-b";

/* *x* en italique, partout dans les textes ; ni les scènes (elles ont leur propre écriture) ni les formules */
const HORS = new Set(["set", "p", "seq", "etats", "cle", "scene"]);
const ital = (o) => {
  // une formule ne se coupe pas autour d’un signe : elle va à la ligne avant = ou ≡
  if (typeof o === "string") return o.split(/(<[^>]+>)/).map((m, i) => (i % 2 ? m : m.replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>").replace(/ ([×∧∈+−]) /g, "\u00A0$1\u00A0"))).join("");
  if (Array.isArray(o)) return o.map(ital);
  if (o && typeof o === "object") { for (const k of Object.keys(o)) if (!HORS.has(k) && k !== "tex") o[k] = ital(o[k]); else if (k === "tex" && Array.isArray(o[k])) o[k] = o[k]; }
  return o;
};

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsAb(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);

/* ---------- les formules ---------- */
const M = (tex, alt) => `<span class="m" data-tex="${tex}">${alt}</span>`;
const B5 = (n) => M(`\\overline{${n}}_{(5)}`, `${n} en base 5`);
const nw = (s) => `<span class="nw">${s}</span>`;

const neuf = () => { S.calc = {}; S.cases = []; S.pion = 0; };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "L’astuce du 19", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Même reste", court: "Reste" }, { name: "Un chiffre est un reste", court: "Chiffres" },
  { name: "Euclide et Bézout", court: "Bézout" }, { name: "Défaire une multiplication", court: "Inverse" }, { name: "Le théorème de Gauss", court: "Gauss" }, { name: "L’équation ax + by = c", court: "Équation" },
  { name: "Au bac : exemple commenté", court: "Exemple" }, { name: "Au bac : à toi", court: "À toi" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const L0 = { L: [], n: 0, barre: -1, ba: 0, ti: "", su: "" };
const D0 = { lo: -25, hi: 10, pas: 5, T: null, pts: [], po: 1, A: [], f: 0, C: [], co: 0, pion: 0, pi: 0, ti: "", su: "" };
const suite = (a, b, pas) => { const L = []; for (let v = a; v <= b; v += pas) L.push(v); return L; };
const cite = (...L) => `<blockquote class="ab-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const enonce = (...L) => ty(`<p class="ab-src">Le sujet :</p>${cite(...L)}`);
const TAG24 = "Sciences mathématiques, 2024 rattrapage", TAG21 = "Sciences mathématiques, 2021 normale", TAG12 = "Sciences mathématiques, 2012 normale";
const E24_2 = `2. Soient ${M("m", "m")} un entier naturel et ${M("q", "q")} et ${M("r", "r")}, respectivement, le quotient et le reste de la division euclidienne de ${M("m", "m")} par ${M("10", "10")}`;
const E24_3 = `3. On considère dans ${M("\\mathbb{N}", "ℕ")} le système ${M("(S) : \\begin{cases} x \\equiv 1\\ [23] \\\\ x \\equiv 2\\ [10] \\end{cases}", "(S) : x ≡ 1 [23] et x ≡ 2 [10]")}`;
const E21 = `On considère dans ${M("\\mathbb{Z} \\times \\mathbb{Z}", "ℤ × ℤ")} l’équation ${M("(E)", "(E)")} : ${M("{47x - 43y = 1}", "47x − 43y = 1")}`;
const Z2 = M("\\mathbb{Z}^2", "ℤ²"), E12 = `1) On considère dans ${Z2} l’équation ${M("(E)", "(E)")} : ${M("{143x - 195y = 52}", "143x − 195y = 52")}`;

const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "tour", beat: 0, scene: "lignes", d: 1, set: { ...L0, L: ["1387 → 138 + 2 × 7 = 152", "152 → 15 + 2 × 2 = 19", "1386 → 138 + 2 × 6 = 150", "150 → 15 + 2 × 0 = 15"], ti: "Un multiple de 19 ?", su: "On barre le dernier chiffre, on ajoute son double" },
  seq: [{ p: { n: 2 }, d: 1500 }, { p: { n: 4 }, d: 1500, w: 300 }],
  text: ["Une astuce reconnaît les multiples de 19 : barre le dernier chiffre, ajoute son double, recommence.", "1387 mène à 19 : c’est un multiple de 19. 1386 mène à 15 : ce n’en est pas un.", { t: "On veut la même astuce pour 23. Combien de fois faut-il ajouter le chiffre barré ?", fort: true }],
  pari: { tranche: "bac-u", apres: { html: "La réponse est dans un vrai sujet du bac. Il te faut d’abord trois outils : les [[congruence|congruences]], [[bezout|Bézout]] et [[gauss|Gauss]]." }, ...BET([
    ["Deux fois, comme pour 19", "Garde ton idée. On la testera avec le sujet de 2024."],
    ["Un autre nombre de fois, toujours le même", "Garde ton idée. On la testera avec le sujet de 2024.", 1],
    ["Un nombre de fois qui change à chaque tour", "Garde ton idée. On la testera avec le sujet de 2024."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "savoir", sujet: "le reste d’une division", set: { tri: 0, rs: 0 },
  text: ["Avant de chercher pourquoi l’astuce marche, un rappel.", "On range 43 stylos dans des boîtes de 8.", { t: "Quel est le reste de la division de 43 par 8 ?", fort: true }],
  pari: { reveal: [{ p: { tri: 1 }, d: 1700 }, { p: { rs: 1 }, d: 500 }], apres: { tex: [["m=nq+r\\quad\\text{avec}\\quad 0\\le r<n", "m = nq + r avec 0 ≤ r < n"]], html: "C’est la [[division-euclidienne|division euclidienne]] de *m* par *n*. Il n’y a qu’un seul couple (*q*, *r*) possible." }, ...VF([
    ["3", true, "Oui : 43 = 8 × 5 + 3. Cinq boîtes pleines, et 3 stylos restent."],
    ["5", false, "5 est le nombre de boîtes pleines : c’est le quotient.", "Range les stylos. Combien n’entrent pas dans une boîte pleine ?"],
    ["11", false, "43 = 8 × 4 + 11 est juste. Mais avec 11 stylos, on remplit encore une boîte.", "Le reste doit être plus petit que 8."]]) } },
{ cle: "combi", beat: 1, scene: "lignes", d: 1, sujet: "combiner deux multiples", set: { ...L0, L: ["*a* = 7*k*", "*b* = 7*p*", "!3*a* − 5*b* = 7(3*k* − 5*p*)"], n: 2, ti: "Deux multiples de 7", su: "*k* et *p* sont des entiers" },
  text: ["7 divise *a*, et 7 divise *b*.", { t: "Lequel de ces nombres est toujours un multiple de 7 ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 800 }], apres: { html: "Si *n* divise *a* et *b*, alors <b>*n* divise *ua* + *vb*</b>, pour tous entiers *u* et *v*. Presque toutes les preuves de la leçon s’appuient sur ce fait." }, ...VF([
    ["3*a* − 5*b*", true, "Oui : on met 7 en facteur dans les deux termes."],
    ["3*a* − 5", false, "7 divise 3*a*, mais pas 5. Avec *a* = 7 : 21 − 5 = 16.", "Essaie avec *a* = 7."],
    ["*ab* + 5", false, "7 divise *ab*, mais pas 5. Avec *a* = 7 et *b* = 7 : 49 + 5 = 54.", "Essaie avec *a* = 7 et *b* = 7."]]) } },

/* ===== 2. même reste ===== */
{ cle: "reste-negatif", beat: 2, scene: "droite", set: { ...D0, pts: [[-17, "−17"]], A: [[-20, -17, "+3"]], ti: "−17 sur la droite", su: "Graduée tous les 5" }, ctl: "calc",
  text: ["Un nombre négatif a aussi un reste. La règle est la même que pour 43.", { t: "Quel est le reste de −17 dans la division par 5 ?", fort: true }] },
{ cle: "congru", beat: 2, scene: "droite", d: 1, sujet: "deux nombres de même reste", set: { ...D0, lo: -25, hi: 45, T: [-20, 0, 20, 35], pts: [[-17, "−17"], [38, "38"]], A: [[-20, -17, "+3"], [35, 38, "+3"], [-17, 38, "55 = 5 × 11"]], f: 2, ti: "Le même reste", su: "38 = 5 × 7 + 3 et −17 = 5 × (−4) + 3" },
  text: ["38 et −17 ont le même reste dans la division par 5.", { t: "Que dire de leur différence, 38 − (−17) ?", fort: true }],
  pari: { reveal: [{ p: { f: 3 }, d: 1100 }], apres: { tex: [["a\\equiv b\\ [n]\\iff n\\text{ divise }a-b", "a ≡ b [n] équivaut à : n divise a − b"]], html: "*a* ≡ *b* [*n*] veut dire : <b>même reste dans la division par *n*</b>. On lit « *a* est [[congruence|congru]] à *b* modulo *n* ». Ici, 38 ≡ −17 [5]." }, ...VF([
    ["C’est un multiple de 5", true, "Oui : 38 + 17 = 55 = 5 × 11. En soustrayant, les deux restes s’annulent."],
    ["C’est un nombre inférieur à 5", false, "38 − (−17) = 55. Les nombres peuvent être très éloignés.", "Calcule cette différence."],
    ["C’est 0, comme pour les restes", false, "Les restes sont égaux, pas les nombres : 38 − (−17) = 55.", "Calcule cette différence."]]) } },
{ cle: "operations", beat: 2, scene: "lignes", d: 1, sujet: "calculer avec des restes", set: { ...L0, L: ["*a* ≡ 3 [5]", "!*a*² + 2*a* ≡ 9 + 6 ≡ 15 ≡ 0 [5]"], n: 1, ti: "Remplacer *a* par son reste", su: "" },
  text: ["Dans une somme ou un produit, on peut remplacer un nombre par son reste. On le prouve juste après.", { t: "*a* ≡ 3 [5]. Quel est le reste de *a*² + 2*a* dans la division par 5 ?", fort: true }],
  pari: { reveal: [{ p: { n: 2 }, d: 800 }], ...VF([
    ["0", true, "Oui : 9 + 6 = 15, un multiple de 5."],
    ["4", false, "C’est le reste de *a*² seul. Il manque 2*a*.", "Que vaut 2*a* modulo 5 ?"],
    ["1", false, "C’est le reste de 2*a* seul. Il manque *a*².", "Que vaut *a*² modulo 5 ?"]]) } },
{ cle: "proprietes", beat: 2, scene: "copie", d: 1, sujet: "prouver qu’on peut multiplier", set: { ...L0, L: ["On suppose : *n* divise *a* − *b* et *c* − *d*.", "On veut : *n* divise *ac* − *bd*.", "!*ac* − *bd* = *ac* − *ad* + *ad* − *bd*", "!= *a*(*c* − *d*) + *d*(*a* − *b*)", "Donc *n* divise *ac* − *bd*."], n: 2, ti: "Pourquoi peut-on multiplier ?", su: "*a* ≡ *b* [*n*] et *c* ≡ *d* [*n*]" },
  text: ["Une preuve commence par deux lignes : ce qu’on suppose, ce qu’on veut.", { t: "Quel geste fait paraître *a* − *b* et *c* − *d* dans *ac* − *bd* ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 2400 }], apres: { tex: [["ac\\equiv bd\\ [n]", "ac ≡ bd [n]"], ["a^k\\equiv b^k\\ [n]\\quad(k\\in\\mathbb{N}^*)", "a puissance k ≡ b puissance k [n], pour tout entier k non nul"]], html: "La seconde ligne vient de la première : on multiplie *a* ≡ *b* par elle-même. Pour la somme, *a* + *c* ≡ *b* + *d*, la preuve est directe." }, ...VF([
    ["Ajouter et retirer *ad*", true, "Oui : *ad* a une lettre commune avec *ac*, et une avec *bd*."],
    ["Mettre *a* en facteur", false, "*a* est dans *ac*, mais pas dans *bd*.", "Il faut un terme qui ressemble à *ac* et à *bd*."],
    ["Mettre *c* au carré", false, "Aucun carré ne paraît dans *a* − *b* ni dans *c* − *d*.", "Il faut un terme qui ressemble à *ac* et à *bd*."]]) } },
{ cle: "puissance", beat: 2, scene: "lignes", d: 1, sujet: "une puissance de −1", set: { ...L0, L: ["*a* ≡ −1 [*n*]", "!*a*^{37} ≡ (−1)^{37} ≡ −1 [*n*]"], n: 1, ti: "Une grande puissance", su: "" },
  text: ["Une congruence bien choisie rend une grande puissance facile.", { t: `*a* ≡ −1 [*n*]. À quoi ${M("a^{37}", "a puissance 37")} est-il congru modulo *n* ?`, fort: true }],
  pari: { reveal: [{ p: { n: 2 }, d: 800 }], ...VF([
    ["−1", true, "Oui : 37 est impair, donc (−1) puissance 37 vaut −1."],
    ["1", false, "Ce serait vrai avec un exposant pair. 37 est impair.", "Calcule (−1)², puis (−1)³."],
    ["−37", false, "Un exposant n’est pas un facteur : on multiplie −1 par lui-même, 37 fois.", "Calcule (−1)², puis (−1)³."]]) } },
{ cle: "simplifier", beat: 2, scene: "grille", sujet: "diviser une congruence", set: { vu: [], evo: 0 }, ctl: "cases", html: () => casesHTML(),
  text: ["On cherche *x* parmi les restes 0, 1, 2, 3, 4, 5, avec 2*x* ≡ 4 [6]. Touche une case pour la remplir.", { t: "Combien de restes conviennent ?", fort: true }],
  pari: { reveal: [{ p: { evo: 1 }, d: 900 }], apres: { html: "<b>On ne divise pas une congruence</b> comme une égalité : on perdrait *x* = 5. Ces six restes, avec leur addition et leur multiplication, forment l’ensemble noté ℤ/6ℤ." }, ...VF([
    ["Deux", true, "Oui : *x* = 2 et *x* = 5, car 2 × 5 = 10 ≡ 4 [6]."],
    ["Un seul", false, "Tu as peut-être divisé par 2. *x* = 5 convient aussi : 10 ≡ 4 [6].", "Remplis toute la ligne, jusqu’à 5."],
    ["Trois", false, "La ligne contient 0, 2, 4, 0, 2, 4.", "Remplis toute la ligne, puis compte les 4."]]) } },

/* ===== 3. un chiffre est un reste ===== */
{ cle: "base", beat: 3, scene: "lignes", d: 1, set: { ...L0, L: ["43 = 5 × 8 + 3", "!8 = 5 × 1 + 3", "!1 = 5 × 0 + 1"], n: 1, ti: "43 en base 5", su: "On barre un chiffre à chaque division" }, ctl: "calc",
  text: ["1387 = 10 × 138 + 7 : barrer le 7, c’est diviser par 10. Un chiffre est donc un reste.", "En [[base]] 5, on divise par 5 jusqu’au quotient 0. Le premier reste est le chiffre des unités.", { t: "Comment s’écrit 43 en base 5 ?", fort: true }] },
{ cle: "base-retour", beat: 3, scene: "lignes", d: 1, set: { ...L0, L: ["~214~_{(5)} = 2 × 5² + 1 × 5 + 4", "!= 50 + 5 + 4 = 59"], n: 0, ti: "~214~_{(5)}", su: "Le trait et le (5) : écriture en base 5" }, ctl: "calc",
  text: ["Dans l’autre sens, chaque rang a sa valeur : 1, 5, puis 25.", { t: `Quel nombre s’écrit ${B5(214)} ?`, fort: true }] },
{ cle: "base-calcul", beat: 3, scene: "lignes", d: 1, set: { ...L0, L: ["3 + 4 = 7 = 5 + 2 : je pose 2, je retiens 1", "3 + 2 + 1 = 6 = 5 + 1 : je pose 1, je retiens 1", "1 + 1 = 2 : je pose 2"], n: 0, ti: "~133~_{(5)} + ~24~_{(5)}", su: "" }, ctl: "calc",
  text: ["On pose l’addition comme d’habitude. En base 10, on retient quand on atteint 10. En base 5, quand on atteint 5.", { t: `Combien font ${B5(133)} + ${B5(24)}, en base 5 ?`, fort: true }] },
{ cle: "base-produit", beat: 3, scene: "lignes", d: 1, set: { ...L0, L: ["3 × 4 = 12 = 2 × 5 + 2 : je pose 2, je retiens 2", "3 × 2 + 2 = 8 = 5 + 3 : je pose 3, je retiens 1", "je pose 1"], n: 0, ti: "~24~_{(5)} × 3", su: "" }, ctl: "calc",
  text: ["La multiplication suit la même règle. Attention, on peut retenir plus que 1.", { t: `Combien font ${B5(24)} × 3, en base 5 ?`, fort: true }] },
{ cle: "base-critere", beat: 3, scene: "lignes", d: 1, sujet: "un critère avec les chiffres", set: { ...L0, L: ["~1243~_{(5)} = 1 × 5³ + 2 × 5² + 4 × 5 + 3", "!5 ≡ 1 [4], donc 5² ≡ 1 et 5³ ≡ 1 [4]", "!≡ 1 + 2 + 4 + 3 ≡ 10 ≡ 2 [4]"], n: 1, ti: "Les chiffres donnent un reste", su: "" },
  text: ["Avant de tout calculer, demande-toi ce que vaut 5 modulo 4.", { t: `Quel est le reste de ${B5(1243)} dans la division par 4 ?`, fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1600 }], apres: { html: "En base 10, 10 ≡ 1 [9] : un nombre a donc le même reste que la <b>somme de ses chiffres</b> dans la division par 9." }, ...VF([
    ["2", true, "Oui : 5 ≡ 1 [4], donc chaque puissance de 5 compte pour 1. La somme des chiffres est 10."],
    ["3", false, "C’est le dernier chiffre : il donne le reste par 5, pas par 4.", "Remplace chaque puissance de 5 par son reste dans la division par 4."],
    ["0", false, "Tu as alterné les signes : 3 − 4 + 2 − 1. Ce serait bon si 5 ≡ −1, donc modulo 6.", "5 est-il congru à 1 ou à −1 modulo 4 ?"]]) } },

/* ===== 4. Euclide et Bézout ===== */
{ cle: "pas", beat: 4, scene: "droite", d: 1, set: { ...D0, lo: -20, hi: 30, pas: 1, T: [-20, -10, 0, 10, 20, 30], A: [[0, 6, "+6"], [6, 12, "+6"], [12, 2, "−10", 1]], C: suite(-20, 30, 2), pi: 1, ti: "Des sauts de 10 et de 6", su: "Dans les deux sens, autant qu’on veut" }, ctl: "sauts", html: () => sautsHTML(),
  text: ["Un pion part de 0. Il saute de 10 ou de 6, vers la droite ou vers la gauche. Essaie.", { t: "Quelle est la première case, à droite de 0, qu’il peut atteindre ?", fort: true }],
  pari: { reveal: [{ p: { pion: 0 }, d: 300 }, { p: { f: 1, pion: 6 }, d: 700 }, { p: { f: 2, pion: 12 }, d: 700 }, { p: { f: 3, pion: 2 }, d: 900 }, { p: { co: 1 }, d: 1100 }], apres: { html: "Les cases atteintes sont les multiples de 2. Et 2 est le plus grand diviseur commun de 10 et 6, leur [[pgcd|PGCD]], noté 10 ∧ 6." }, ...BET([
    ["La case 1", "10 et 6 sont pairs : le pion reste toujours sur une case paire."],
    ["La case 2", "Oui : 6 + 6 − 10 = 2. La case 1 est hors d’atteinte, car 10 et 6 sont pairs.", 1],
    ["La case 4", "10 − 6 = 4, c’est vrai. Mais 6 + 6 − 10 = 2 : on fait mieux."]]) } },
{ cle: "euclide-pourquoi", beat: 4, scene: "lignes", d: 1, sujet: "pourquoi Euclide marche", set: { ...L0, L: ["84 = 30 × 2 + *r*", "!*r* = 84 − 2 × 30 = 24", "!84 ∧ 30 = 30 ∧ 24"], n: 1, ti: "Le PGCD de 84 et 30", su: "On divise le grand par le petit" },
  text: ["Un entier *d* divise 84 et 30.", { t: "Quel autre nombre divise-t-il à coup sûr ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1500 }], apres: { html: "Dans l’autre sens, un diviseur de 30 et de 24 divise 2 × 30 + 24 = 84 : les deux paires ont le même PGCD. On recommence : 30 = 24 × 1 + 6, puis 24 = 6 × 4 + 0. Le <b>dernier reste non nul</b> est le PGCD : 84 ∧ 30 = 6. C’est l’algorithme d’Euclide." }, ...VF([
    ["24", true, "Oui : 24 = 84 − 2 × 30, une combinaison de deux multiples de *d*."],
    ["28", false, "6 divise 84 et 30, mais pas 28.", "Lequel s’écrit avec 84 et 30 seulement ?"],
    ["2", false, "3 divise 84 et 30, mais pas 2.", "Lequel s’écrit avec 84 et 30 seulement ?"]]) } },
{ cle: "euclide", beat: 4, scene: "lignes", d: 1, set: { ...L0, L: ["126 = 45 × 2 + 36", "45 = 36 × 1 + 9", "36 = 9 × 4 + 0", "!126 ∧ 45 = 9"], n: 0, ti: "126 ∧ 45", su: "" }, ctl: "calc",
  text: ["À toi, sur ton brouillon : une division par ligne.", { t: "Calcule 126 ∧ 45.", fort: true }] },
{ cle: "remonter", beat: 4, scene: "lignes", d: 1, sujet: "remonter les divisions", set: { ...L0, L: ["84 = 30 × 2 + 24", "30 = 24 × 1 + 6", "!6 = 30 − 24", "!6 = 30 − (84 − 2 × 30)", "!6 = 3 × 30 − 1 × 84"], n: 2, ti: "Remonter les divisions", su: "84 ∧ 30 = 6" },
  text: ["Dans chaque ligne, isole le reste : 6 = 30 − 24, et 24 = 84 − 2 × 30.", { t: "Comment écrire 6 avec 84 et 30 ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 2200 }], apres: { tex: [["a\\wedge b=au+bv", "a ∧ b = au + bv"]], html: "En remontant, chaque reste s’écrit avec les deux nombres du dessus. On arrive donc toujours à *a* et *b* : deux entiers *u* et *v* existent. C’est l’identité de [[bezout|Bézout]]." }, ...VF([
    ["6 = 3 × 30 − 1 × 84", true, "Oui : 30 − (84 − 2 × 30) = 30 + 2 × 30 − 84. Vérifie : 90 − 84 = 6."],
    ["6 = 3 × 84 − 1 × 30", false, "3 × 84 − 30 = 222. Les coefficients sont échangés.", "Calcule chaque proposition."],
    ["6 = −1 × 30 − 1 × 84", false, "Le moins devant la parenthèse change les deux signes : on ajoute 2 × 30.", "Calcule chaque proposition."]]) } },
{ cle: "remonter-long", beat: 4, scene: "lignes", d: 1, sujet: "remonter trois divisions", set: { ...L0, L: ["50 = 18 × 2 + 14", "18 = 14 × 1 + 4", "14 = 4 × 3 + 2", "2 = 14 − 3 × 4", "!2 = 14 − 3 × (18 − 14)", "!2 = 4 × 14 − 3 × 18"], n: 4, ti: "50 ∧ 18 = 2", su: "On remplace un reste à la fois, en partant du bas" },
  text: ["Trois divisions, cette fois. On remplace d’abord 4 par 18 − 14.", { t: "Quelle ligne obtiens-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 1600 }], ...VF([
    ["2 = 4 × 14 − 3 × 18", true, "Oui : 14 − 3 × 18 + 3 × 14. On garde 14 et 18 en vue, sans calculer les produits."],
    ["2 = 1 × 14 − 3 × 18", false, "Tu as oublié le + 3 × 14 qui sort de la parenthèse.", "Développe 3 × (18 − 14) en entier."],
    ["2 = −2 × 14 − 3 × 18", false, "− 3 × (18 − 14) = − 3 × 18 + 3 × 14 : c’est un plus.", "Que devient le signe de 14 ?"]]) } },
{ cle: "coefficient", beat: 4, scene: "lignes", d: 1, set: { ...L0, L: ["50 = 18 × 2 + 14", "2 = 4 × 14 − 3 × 18", "!2 = 4 × (50 − 2 × 18) − 3 × 18", "!2 = 4 × 50 − 11 × 18"], n: 2, ti: "La dernière marche", su: "" }, ctl: "calc",
  text: ["Il reste à remplacer 14, avec la première division.", { t: "2 = 50 × 4 + 18 × *v*. Que vaut *v* ?", fort: true }] },
{ cle: "bezout-un", beat: 4, scene: "lignes", d: 1, sujet: "quand la combinaison vaut 1", set: { ...L0, L: ["2(3*n* + 2) − 3(2*n* + 1) = 1", "!*d* divise 3*n* + 2 et 2*n* + 1", "!donc *d* divise 1"], n: 1, ti: "Une combinaison qui vaut 1", su: "Pour tout entier *n*" },
  text: ["Développe : 6*n* + 4 − 6*n* − 3 = 1.", { t: "Que dire de 3*n* + 2 et de 2*n* + 1 ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1400 }], apres: { tex: [["a\\wedge b=1\\iff\\exists(u,v)\\in\\mathbb{Z}^2,\\ au+bv=1", "a ∧ b = 1 équivaut à : il existe des entiers u et v avec au + bv = 1"]], html: "On dit que *a* et *b* sont [[premiers-entre-eux|premiers entre eux]]. C’est le théorème de Bézout, dans les deux sens." }, ...VF([
    ["Leur seul diviseur positif commun est 1", true, "Oui : un diviseur commun divise la combinaison, donc il divise 1."],
    ["Ce sont tous les deux des nombres premiers", false, "Avec *n* = 2 : 8 et 5. 8 n’est pas premier.", "Essaie avec *n* = 2."],
    ["Ils ont 2 ou 3 pour diviseur commun", false, "2 et 3 sont les coefficients. Avec *n* = 2 : 8 et 5, sans diviseur commun autre que 1.", "Essaie avec *n* = 2."]]) } },
{ cle: "portee", beat: 4, scene: "lignes", d: 1, sujet: "quand la combinaison vaut 2", set: { ...L0, L: ["*au* + *bv* = 2", "!*a* ∧ *b* divise 2", "4 × 3 − 5 × 2 = 2 et 4 ∧ 5 = 1"], n: 1, ti: "Une combinaison qui vaut 2", su: "" },
  text: ["Cette fois, on a trouvé deux entiers *u* et *v* avec *au* + *bv* = 2.", { t: "Que peut valoir le PGCD de *a* et *b* ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1400 }], apres: { html: "*au* + *bv* = *c* dit seulement que <b>*a* ∧ *b* divise *c*</b>. Quand *c* = 1, on conclut tout de suite : le PGCD vaut 1." }, ...VF([
    ["1 ou 2", true, "Oui : il divise la combinaison, donc il divise 2."],
    ["2, forcément", false, "4 × 3 − 5 × 2 = 2, et pourtant 4 ∧ 5 = 1.", "Que divise un diviseur commun de *a* et *b* ?"],
    ["2 ou plus", false, "Un diviseur commun divise 2 : il ne peut pas le dépasser.", "Que divise un diviseur commun de *a* et *b* ?"]]) } },

/* ===== 5. défaire une multiplication ===== */
{ cle: "inverse", beat: 5, scene: "lignes", d: 1, set: { ...L0, L: ["5 × 7 − 2 × 17 = 1", "!5 × 7 ≡ 1 [17]"], n: 1, ti: "Se débarrasser du 7", su: "7*x* ≡ 4 [17]" }, ctl: "calc",
  text: ["On veut résoudre 7*x* ≡ 4 [17]. On ne divise pas par 7 : on cherche *u* avec 7*u* ≡ 1 [17].", "Euclide : 17 = 7 × 2 + 3, 7 = 3 × 2 + 1. On remonte : 5 × 7 − 2 × 17 = 1.", { t: "Que vaut l’entier *u*, entre 0 et 16 ?", fort: true }] },
{ cle: "existe", beat: 5, scene: "lignes", d: 1, sujet: "quand un inverse existe", set: { ...L0, L: ["21 = 3 × 7", "!10 × 19 = 190 = 21 × 9 + 1"], n: 1, ti: "Modulo 21", su: "" },
  text: ["Modulo 17, le nombre 7 a un [[inverse-modulo|inverse]].", { t: "Et modulo 21, lequel de ces nombres a un inverse ?", fort: true }],
  pari: { reveal: [{ p: { n: 2 }, d: 800 }], apres: { tex: [["\\exists u,\\ au\\equiv 1\\ [n]\\iff a\\wedge n=1", "a a un inverse modulo n équivaut à a ∧ n = 1"]], html: "C’est Bézout : *au* ≡ 1 [*n*] veut dire *au* + *nv* = 1, pour un certain entier *v*. Dans ce cas seulement, on peut simplifier une congruence par *a*." }, ...VF([
    ["10", true, "Oui : 10 ∧ 21 = 1. Son inverse est 19."],
    ["7", false, "7 est premier, mais 7 divise 21. Si 7*u* = 1 + 21*k*, alors 7 divise 1 : impossible.", "Cherche un diviseur commun avec 21."],
    ["9", false, "9 ∧ 21 = 3. Si 9*u* = 1 + 21*k*, alors 3 divise 1 : impossible.", "Cherche un diviseur commun avec 21."]]) } },
{ cle: "resoudre", beat: 5, scene: "copie", d: 1, sujet: "résoudre avec l’inverse", set: { ...L0, L: ["7*x* ≡ 4 [17], et 5 × 7 ≡ 1 [17].", "!5 × 7*x* ≡ 5 × 4 [17]", "!*x* ≡ 20 ≡ 3 [17]", "Réciproquement, si *x* ≡ 3 [17],", "alors 7*x* ≡ 21 ≡ 4 [17]."], n: 1, ti: "Résoudre 7*x* ≡ 4 [17]", su: "" },
  text: ["On connaît l’inverse de 7. On s’en sert.", { t: "Quelle ligne écris-tu ensuite ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 2400 }], apres: { tex: [["S=\\{3+17k\\ /\\ k\\in\\mathbb{Z}\\}", "S = {3 + 17k / k ∈ ℤ}"]], html: "Une première partie trouve les candidats. La [[reciproque|réciproque]] vérifie qu’ils conviennent tous." }, ...VF([
    ["5 × 7*x* ≡ 5 × 4 [17]", true, "Oui : on multiplie les deux côtés par 5. À gauche, il reste *x*."],
    ["5 × 7*x* ≡ 5 + 4 [17]", false, "À gauche tu multiplies par 5, à droite tu ajoutes 5.", "Le même geste des deux côtés."],
    ["7*x* ≡ 5 × 4 [17]", false, "Tu n’as multiplié que le côté droit.", "Le même geste des deux côtés."]]) } },
{ cle: "rappel", beat: 5, scene: "lignes", d: 1, sujet: "résoudre une congruence, sans aide", set: { ...L0, L: ["11 × 5 − 18 × 3 = 1", "!*x* ≡ 5 × 2 ≡ 10 [18]", "!11 × 10 = 110 = 18 × 6 + 2"], n: 0, ti: "11*x* ≡ 2 [18]", su: "" },
  text: ["Pause. Prends ton brouillon, sans regarder en arrière.", { t: "Résous dans ℤ : 11*x* ≡ 2 [18].", fort: true }],
  verifie: { reveal: [{ p: { n: 3 }, d: 1700 }], ...VF([
    ["*x* ≡ 10 [18]", true, "Oui : l’inverse de 11 est 5, et 5 × 2 = 10."],
    ["*x* ≡ 5 [18]", false, "5 est l’inverse de 11. Il reste à le multiplier par 2.", "Remplace *x* par ta réponse, et calcule 11*x*."],
    ["*x* ≡ 12 [18]", false, "Tu as pris −3, le coefficient de 18. L’inverse de 11 est le coefficient de 11.", "Remplace *x* par ta réponse, et calcule 11*x*."]]) } },

/* ===== 6. Gauss ===== */
{ cle: "gauss-cas", beat: 6, scene: "lignes", d: 1, sujet: "passer d’un produit à un facteur", set: { ...L0, L: ["12 divise 8 × 3, mais pas 3", "12 divise 9 × 4, mais pas 4", "!12 ∧ 35 = 1"], n: 0, ti: "12 divise un produit", su: "Divise-t-il le facteur *c* ?" },
  text: ["12 divise un produit où *c* est un facteur.", { t: "Dans quel cas 12 divise-t-il *c* à coup sûr ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1700 }], apres: { tex: [["\\left.\\begin{array}{l}a\\text{ divise }bc\\\\ a\\wedge b=1\\end{array}\\right\\}\\Rightarrow a\\text{ divise }c", "Si a divise bc et a ∧ b = 1, alors a divise c"]], html: "C’est le théorème de [[gauss|Gauss]]. S’il manque une des deux hypothèses, on ne peut pas conclure." }, ...VF([
    ["12 divise 35*c*", true, "Oui : 12 et 35 n’ont aucun diviseur commun autre que 1. *c* doit tout apporter."],
    ["12 divise 8*c*", false, "Avec *c* = 3 : 12 divise 24, mais pas 3. Le 8 apportait déjà un 4.", "Essaie un petit *c*."],
    ["12 divise 9*c*", false, "Avec *c* = 4 : 12 divise 36, mais pas 4. Le 9 apportait déjà un 3.", "Essaie un petit *c*."]]) } },
{ cle: "gauss-preuve", beat: 6, scene: "copie", d: 1, sujet: "la preuve de Gauss : le geste", set: { ...L0, L: ["On suppose : *a* divise *bc*, et *a* ∧ *b* = 1.", "D’après Bézout, *au* + *bv* = 1.", "!*acu* + *bcv* = *c*"], n: 2, ti: "La preuve de Gauss", su: "On veut : *a* divise *c*" },
  text: ["Bézout donne deux entiers *u* et *v*. On veut parler de *c*.", { t: "Quelle ligne écris-tu ensuite ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 800 }], ...VF([
    ["*acu* + *bcv* = *c*", true, "Oui : on multiplie toute l’égalité par *c*. Le 1 devient *c*."],
    ["*acu* + *bcv* = 1", false, "Le côté droit aussi est multiplié par *c*.", "Multiplie chaque terme, des deux côtés."],
    ["*acu* + *bv* = *c*", false, "Le terme *bv* aussi est multiplié par *c*.", "Multiplie chaque terme, des deux côtés."]]) } },
{ cle: "raison", beat: 6, scene: "copie", d: 1, sujet: "la preuve de Gauss : la raison", set: { ...L0, L: ["On suppose : *a* divise *bc*, et *a* ∧ *b* = 1.", "D’après Bézout, *au* + *bv* = 1.", "Donc *acu* + *bcv* = *c*.", "!Or *a* divise *acu*, et *a* divise *bcv*.", "!Donc *a* divise leur somme, *c*."], n: 3, ti: "La preuve de Gauss", su: "On veut : *a* divise *c*" },
  text: ["*a* divise *acu* : on y voit le facteur *a*.", { t: "Pourquoi *a* divise-t-il aussi *bcv* ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], apres: { html: "Quatre mots tiennent une preuve. <b>On suppose</b> : l’hypothèse. <b>Or</b> : un fait connu. <b>Donc</b> : ce qu’on en tire. <b>Réciproquement</b> : l’autre sens. Écris la raison à côté de chaque « donc »." }, ...VF([
    ["*a* divise *bc*, par hypothèse", true, "Oui : *bcv* est un multiple de *bc*. C’est ici que sert la première hypothèse."],
    ["*a* divise *b*, d’après Bézout", false, "Au contraire : *a* et *b* n’ont que 1 en commun.", "Relis la première ligne de la copie."],
    ["*a* divise *v*, par construction", false, "On ne sait rien de *v*, sauf que c’est un entier.", "Relis la première ligne de la copie."]]) } },
{ cle: "copie-fausse", beat: 6, scene: "copie", d: 1, sujet: "trouver la ligne fausse", set: { ...L0, L: ["1.  6 divise 36, et 36 = 4 × 9.", "2.  Or 6 ne divise pas 4.", "3.  Donc 6 divise 9, d’après Gauss.", "4.  Donc 9 est un multiple de 6."], n: 4, barre: 2, ti: "Une copie à corriger", su: "" },
  text: ["Cette copie conclut que 9 est un multiple de 6.", { t: "Quelle est la première ligne fausse ?", fort: true }],
  pari: { fixe: true, reveal: [{ p: { ba: 1 }, d: 700 }], apres: { html: "Gauss demande <b>6 ∧ 4 = 1</b>. « 6 ne divise pas 4 » ne suffit pas : ici, 6 ∧ 4 = 2." }, ...VF([
    ["La ligne 2", false, "4 = 6 × 0 + 4 : 6 ne divise pas 4. Cette ligne est vraie.", "Vérifie chaque ligne avec les nombres."],
    ["La ligne 3", true, "Oui : 9 = 6 × 1 + 3. L’hypothèse de Gauss manque."],
    ["La ligne 4", false, "Elle est fausse, mais elle répète la ligne d’avant.", "Vérifie chaque ligne avec les nombres."]]) } },
{ cle: "pourquoi-deux", beat: 6, scene: "lignes", d: 1, set: { ...L0, L: ["*m* = 10*q* + *r*", "10(*q* + *ur*) = 10*q* + 10*ur*", "!10 × 2 = 20 = 19 + 1"], n: 2, ti: "Retour à l’astuce", su: "*r* : le chiffre barré ; *q* : le nombre formé par les autres" }, ctl: "calc",
  text: ["L’astuce remplace *m* par *q* + *ur*. On voudrait 10(*q* + *ur*) ≡ *m* [19], pour que 19 divise les deux à la fois.", "Il suffit que 10*u* ≡ 1 [19].", { t: "Que vaut *u*, entre 0 et 18 ?", fort: true }] },
{ cle: "preuve-19", beat: 6, scene: "copie", d: 1, sujet: "prouver l’astuce : premier sens", set: { ...L0, L: ["*m* = 10*q* + *r*. On suppose : 19 divise *m*.", "Or 10(*q* + 2*r*) = *m* + 19*r*.", "Donc 19 divise 10(*q* + 2*r*).", "!Or 19 ∧ 10 = 1. D’après Gauss,", "!19 divise *q* + 2*r*."], n: 3, ti: "Si 19 divise *m*…", su: "…alors 19 divise *q* + 2*r*" },
  text: ["19 divise le produit 10(*q* + 2*r*). On veut qu’il divise *q* + 2*r*.", { t: "Quelle raison écris-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], ...VF([
    ["19 et 10 sont premiers entre eux", true, "Oui : c’est l’hypothèse de Gauss. Écris-la, même quand elle est facile."],
    ["19 est un nombre plus grand que 10", false, "6 est plus grand que 4, et 6 divise 4 × 9 sans diviser 9.", "Que demande Gauss sur 19 et 10 ?"],
    ["10 et *q* + 2*r* sont premiers entre eux", false, "Ce n’est pas la bonne paire, et on n’en sait rien.", "Que demande Gauss sur 19 et 10 ?"]]) } },
{ cle: "preuve-retour", beat: 6, scene: "copie", d: 1, sujet: "prouver l’astuce : l’autre sens", set: { ...L0, L: ["Réciproquement,", "!on suppose : 19 divise *q* + 2*r*.", "!Or *m* = 10(*q* + 2*r*) − 19*r*.", "!Donc 19 divise *m*."], n: 1, ti: "L’autre sens", su: "On veut : 19 divise *m*" },
  text: ["L’astuce dit « si et seulement si ». Il manque un sens.", { t: "Que supposes-tu pour commencer ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 2000 }], apres: { html: "Les deux sens sont prouvés : <b>19 divise *m* si et seulement si 19 divise *q* + 2*r*</b>. À chaque tour, la réponse ne change pas. Et tant que le nombre dépasse 19, il diminue." }, ...VF([
    ["Que 19 divise *q* + 2*r*", true, "Oui : on part de la conclusion du premier sens."],
    ["Que 19 divise 10*q* + *r*", false, "10*q* + *r*, c’est *m* : tu supposes ce que tu veux prouver.", "Que faut-il prouver dans ce sens ?"],
    ["Que 19 divise *q* − 2*r*", false, "Ce nombre n’est pas celui de l’astuce.", "Relis la conclusion du premier sens."]]) } },

/* ===== 7. l'équation ===== */
{ cle: "existence", beat: 7, scene: "droite", d: 1, sujet: "l’équation a-t-elle des solutions ?", set: { ...D0, lo: -12, hi: 30, pas: 2, T: [-10, 0, 10, 20, 30], pts: [[8, "8"]], C: suite(-12, 30, 6), ti: "84*x* + 30*y* = 8", su: "Des sauts de 84 et de 30, dans les deux sens" },
  text: ["On cherche des couples d’entiers (*x*, *y*). Rappel : 84 ∧ 30 = 6.", { t: "Combien de couples vérifient 84*x* + 30*y* = 8 ?", fort: true }],
  pari: { reveal: [{ p: { co: 1 }, d: 1200 }], apres: { tex: [["ax+by=c\\text{ a des solutions}\\iff a\\wedge b\\text{ divise }c", "ax + by = c a des solutions équivaut à : a ∧ b divise c"]], html: "Première question à te poser devant une telle équation." }, ...VF([
    ["Aucun", true, "Oui : 6 divise 84*x* + 30*y*, mais 6 ne divise pas 8."],
    ["Un seul", false, "6 divise 84 et 30, donc il divise le côté gauche. Il ne divise pas 8.", "Que divise 6, à gauche ? Et à droite ?"],
    ["Une infinité", false, "Ce serait le cas si 6 divisait 8.", "Que divise 6, à gauche ? Et à droite ?"]]) } },
{ cle: "particuliere", beat: 7, scene: "lignes", d: 1, sujet: "trouver une solution", set: { ...L0, L: ["84 × (−1) + 30 × 3 = 6", "!84 × (−2) + 30 × 6 = 12"], n: 1, ti: "84*x* + 30*y* = 12", su: "Bézout donne déjà 6" },
  text: ["Cette fois, 6 divise 12 : il y a des solutions.", { t: "Quel couple (*x*, *y*) vérifie 84*x* + 30*y* = 12 ?", fort: true }],
  pari: { reveal: [{ p: { n: 2 }, d: 800 }], ...VF([
    ["(−2, 6)", true, "Oui : 12 = 2 × 6, donc on multiplie tout par 2."],
    ["(−1, 3)", false, "Ce couple donne 6. Il en faut le double.", "Par combien faut-il multiplier 6 ?"],
    ["(−12, 36)", false, "Tu as multiplié par 12 : on obtient 72.", "Par combien faut-il multiplier 6 ?"]]) } },
{ cle: "soustraire", beat: 7, scene: "copie", d: 1, sujet: "le geste qui lance la résolution", set: { ...L0, L: ["Soit (*x*, *y*) une solution : 84*x* + 30*y* = 12.", "Or 84 × (−2) + 30 × 6 = 12.", "!84(*x* + 2) + 30(*y* − 6) = 0", "!84(*x* + 2) = 30(6 − *y*)"], n: 2, ti: "Toutes les solutions", su: "" },
  text: ["Deux égalités, et le même 12 à droite.", { t: "Que fais-tu de ces deux lignes ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1600 }], ...VF([
    ["Je les soustrais", true, "Oui : 12 disparaît, et il reste une égalité entre deux produits."],
    ["Je les additionne", false, "On aurait 24 à droite. On veut faire disparaître 12.", "Comment faire disparaître 12 ?"],
    ["Je les multiplie", false, "On aurait 144 à droite, et des termes en plus.", "Comment faire disparaître 12 ?"]]) } },
{ cle: "avant-gauss", beat: 7, scene: "lignes", d: 1, sujet: "préparer le théorème de Gauss", set: { ...L0, L: ["84(*x* + 2) = 30(6 − *y*)", "!14(*x* + 2) = 5(6 − *y*)", "!14 ∧ 5 = 1"], n: 1, ti: "Deux produits égaux", su: "84 ∧ 30 = 6" },
  text: ["On voudrait utiliser Gauss.", { t: "Que fais-tu maintenant ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1500 }], apres: { html: "Une fois divisés par leur PGCD, les deux coefficients sont <b>premiers entre eux</b>. Gauss est alors permis." }, ...VF([
    ["J’utilise Gauss, après avoir tout divisé par 6", true, "Oui : 84 = 6 × 14 et 30 = 6 × 5."],
    ["J’utilise Gauss, et 30 divise *x* + 2", false, "84 ∧ 30 = 6, pas 1. (3, −8) est une solution, et 30 ne divise pas 5.", "Que demande Gauss ?"],
    ["J’utilise Gauss, et 84 divise 6 − *y*", false, "84 ∧ 30 = 6, pas 1. (3, −8) est une solution, et 84 ne divise pas 14.", "Que demande Gauss ?"]]) } },
{ cle: "generale", beat: 7, scene: "copie", d: 1, sujet: "utiliser Gauss dans l’équation", set: { ...L0, L: ["14(*x* + 2) = 5(6 − *y*)", "Donc 5 divise 14(*x* + 2).", "!Or 5 ∧ 14 = 1. D’après Gauss, 5 divise *x* + 2.", "!Il existe *k* ∈ ℤ tel que *x* + 2 = 5*k*."], n: 2, ti: "Toutes les solutions", su: "" },
  text: ["5 divise le côté droit, donc aussi le côté gauche.", { t: "Que donne Gauss ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1600 }], ...VF([
    ["5 divise *x* + 2", true, "Oui, car 5 ∧ 14 = 1."],
    ["14 divise *x* + 2", false, "14 divise l’autre facteur, 6 − *y*. Ici, on part de 5.", "Quel nombre divise 14(*x* + 2) ?"],
    ["5 est égal à *x* + 2", false, "C’est un cas parmi d’autres : *x* + 2 peut valoir 0, 5, 10, −5.", "« Divise », est-ce « est égal à » ?"]]) } },
{ cle: "parametre", beat: 7, scene: "droite", d: 1, sujet: "le lien entre x et y", set: { ...D0, lo: -3, hi: 77, pas: 5, T: [2, 72], A: [...suite(2, 58, 14).map((v, i) => [v, v + 14, i === 2 ? "+14" : ""]), ...suite(0, 65, 5).map((v, i) => [72 - v, 67 - v, i === 7 ? "−5" : "", 1])], ti: "14*x* + 5*y* = 2", su: "*x* monte de 1 : +14 ; *y* descend de 1 : −5" },
  text: ["Notre équation, divisée par 6, s’écrit 14*x* + 5*y* = 2.", "*x* + 2 = 5*k*. On remplace dans 14(*x* + 2) = 5(6 − *y*).", { t: "Que vaut *y* ?", fort: true }],
  pari: { reveal: [{ p: { f: 5 }, d: 1500 }, { p: { f: 19 }, d: 2200 }], apres: { html: "Cinq sauts de +14, quatorze sauts de −5 : on revient au total 2. Quand *x* gagne 5, *y* perd 14, avec <b>le même *k*</b>." }, ...VF([
    ["*y* = 6 − 14*k*", true, "Oui : 14 × 5*k* = 5(6 − *y*), donc 6 − *y* = 14*k*."],
    ["*y* = 6 + 14*k*", false, "6 − *y* = 14*k*. En isolant *y*, le signe change.", "Écris 6 − *y* = …, puis isole *y*."],
    ["*y* = 6 − 5*k*", false, "14 × 5*k* = 5(6 − *y*) : on divise par 5, il reste 14*k*.", "Remplace *x* + 2 par 5*k*, puis divise par 5."]]) } },
{ cle: "copie-echoue", beat: 7, scene: "copie", d: 1, set: { ...L0, L: ["*x* = −2 + 5*k*, avec *k* ∈ ℤ", "*y* = 6 − 14*j*, avec *j* ∈ ℤ", "!*k* = 1 et *j* = 0 : *x* = 3 et *y* = 6", "!14 × 3 + 5 × 6 = 72"], n: 2, ti: "La fin d’une copie", su: "14*x* + 5*y* = 2" }, ctl: "calc",
  text: ["Une copie conclut avec deux lettres, *k* et *j*. Teste-la : prends *k* = 1 et *j* = 0.", { t: "Combien vaut alors 14*x* + 5*y* ?", fort: true }] },
{ cle: "reciproque", beat: 7, scene: "copie", d: 1, sujet: "vérifier tous les couples", set: { ...L0, L: ["*x* = −2 + 5*k* et *y* = 6 − 14*k*, avec *k* ∈ ℤ.", "Réciproquement, pour tout *k* ∈ ℤ :", "!84(−2 + 5*k*) + 30(6 − 14*k*)", "!= −168 + 180 + 420*k* − 420*k* = 12."], n: 2, ti: "La vérification", su: "84*x* + 30*y* = 12" },
  text: ["On a trouvé des candidats. Il faut vérifier que chacun convient.", { t: "Quelle ligne les vérifie tous à la fois ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1700 }], apres: { tex: [["S=\\{(-2+5k,\\ 6-14k)\\ /\\ k\\in\\mathbb{Z}\\}", "S = {(−2 + 5k, 6 − 14k) / k ∈ ℤ}"]], html: "Sans cette ligne, tu as des candidats, pas encore des solutions." }, ...VF([
    ["84(−2 + 5*k*) + 30(6 − 14*k*) = 12", true, "Oui : les termes en *k* s’annulent, quel que soit *k*."],
    ["84(−2 + 5*k*) + 30(6 − 14*j*) = 12", false, "Avec *k* = 1 et *j* = 0, on n’obtient pas 12.", "Combien de lettres pour un couple ?"],
    ["84 × (−2) + 30 × 6 + 0 × *k* = 12", false, "Cette ligne ne vérifie qu’un couple, (−2, 6).", "Où sont les autres couples ?"]]) } },

/* ===== 8. exemple commenté ===== */
{ cle: "bac-geste", beat: 8, scene: "copie", d: 1, tag: TAG24, sujet: "le premier geste, au bac", set: { ...L0, L: ["!23 = 10 × 2 + 3", "!10 = 3 × 3 + 1"], n: 0, ti: "10 ∧ 23", su: "" },
  html: () => enonce(`1. (0,5) En utilisant l’algorithme d’Euclide, déterminer l’entier ${M("u \\in \\{1, 2, \\ldots, 22\\}", "u ∈ {1, 2, …, 22}")} tel que : ${nw(M("10u \\equiv 1\\ [23]", "10u ≡ 1 [23]"))}`),
  text: ["Voici l’exercice 5, sur 3 points. La calculatrice n’était pas autorisée.", { t: "Quelle est la première ligne ?", fort: true }],
  pari: { reveal: [{ p: { n: 2 }, d: 1200 }], ...VF([
    ["23 = 10 × 2 + 3", true, "Oui : une division, avec un reste entre 0 et 9."],
    ["23 = 10 × 3 − 7", false, "L’égalité est vraie, mais −7 n’est pas un reste.", "Le reste est positif, et plus petit que 10."],
    ["23 = 10 × 1 + 13", false, "L’égalité est vraie, mais 13 est trop grand pour un reste.", "Le reste est positif, et plus petit que 10."]]) } },
{ cle: "bac-u", beat: 8, scene: "copie", d: 1, tag: TAG24, set: { ...L0, L: ["23 = 10 × 2 + 3", "10 = 3 × 3 + 1", "!1 = 10 − 3 × 3", "!1 = 10 − 3 × (23 − 2 × 10)", "!1 = 7 × 10 − 3 × 23", "Donc 10 × 7 ≡ 1 [23], et *u* = 7."], n: 2, ti: "Remonter jusqu’à 1", su: "" }, ctl: "calc",
  html: () => enonce(`1. (0,5) En utilisant l’algorithme d’Euclide, déterminer l’entier ${M("u \\in \\{1, 2, \\ldots, 22\\}", "u ∈ {1, 2, …, 22}")} tel que : ${nw(M("10u \\equiv 1\\ [23]", "10u ≡ 1 [23]"))}`),
  text: ["Remonte les deux divisions sur ton brouillon.", { t: "Que vaut *u* ?", fort: true }] },
{ cle: "bac-congruence", beat: 8, scene: "copie", d: 1, tag: TAG24, sujet: "réduire un coefficient", set: { ...L0, L: ["*m* = 10*q* + *r*, et *u* = 7.", "10(*q* + 7*r*) = 10*q* + 70*r*", "!Or 70 = 23 × 3 + 1, donc 70 ≡ 1 [23].", "!Donc 10(*q* + 7*r*) ≡ 10*q* + *r* ≡ *m* [23]."], n: 2, ti: "Question 2 a)", su: "" },
  html: () => enonce(E24_2, `a) (0,5) Montrer que : ${nw(M("m \\equiv 10(q + ur)\\ [23]", "m ≡ 10(q + ur) [23]"))}`),
  text: [{ t: "Comment réduire 70*r* pour retrouver *m* ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1600 }], ...VF([
    ["70 ≡ 1 [23]", true, "Oui : 70 = 69 + 1. C’est la question 1, puisque 70 = 10 × 7."],
    ["70 ≡ 0 [23]", false, "23 × 3 = 69, pas 70.", "Divise 70 par 23."],
    ["70 ≡ 7 [23]", false, "Le 7 est *u*. Ici, on cherche le reste de 70.", "Divise 70 par 23."]]) } },
{ cle: "bac-equivalence", beat: 8, scene: "copie", d: 1, tag: TAG24, sujet: "les deux sens d’une équivalence", set: { ...L0, L: ["On suppose : 23 divise *m*.", "D’après 2 a), 23 divise 10(*q* + 7*r*).", "Or 23 ∧ 10 = 1. D’après Gauss, 23 divise *q* + 7*r*.", "!Réciproquement, si 23 divise *q* + 7*r*,", "!alors 23 divise 10(*q* + 7*r*),", "!donc, d’après 2 a), 23 divise *m*."], n: 3, ti: "Question 2 b)", su: "" },
  html: () => enonce(`b) (0,75) Montrer que : ${M("23", "23")} divise ${M("m \\iff 23", "m équivaut à : 23")} divise ${M("(q + ur)", "(q + ur)")}`),
  text: ["Le premier sens est écrit. On ajoute « Réciproquement ».", { t: "Que supposes-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 2000 }], apres: { html: "C’est l’astuce du 19, avec 23. Teste-la : 1541 → 154 + 7 × 1 = 161 → 16 + 7 × 1 = 23." }, ...VF([
    ["La conclusion du premier sens", true, "Oui : 23 divise *q* + 7*r*. Dans ce sens, Gauss n’est pas utile."],
    ["L’hypothèse du premier sens", false, "C’est « 23 divise *m* » : tu supposes ce que tu veux prouver.", "D’où part l’autre sens ?"],
    ["Les deux phrases à la fois", false, "Alors il n’y a plus rien à prouver.", "D’où part l’autre sens ?"]]) } },
{ cle: "bac-systeme", beat: 8, scene: "copie", d: 1, tag: TAG24, sujet: "passer d’un système à une congruence", set: { ...L0, L: ["*x* ≡ 2 [10], *x* ∈ ℕ : *x* = 10*q* + 2, *q* ∈ ℕ.", "*x* ≡ 1 [23], donc 10*q* ≡ −1 [23].", "!7 × 10*q* ≡ −7 [23]", "!Or 70 ≡ 1 [23], donc *q* ≡ −7 [23] :", "!23 divise *q* + 7."], n: 2, ti: "Question 3 a)", su: "" },
  html: () => enonce(E24_3, `a) (0,75) Montrer que si ${M("x", "x")} est une solution du système ${M("(S)", "(S)")} alors il existe ${M("q \\in \\mathbb{N}", "q ∈ ℕ")} tel que ${nw(M("x = 10q + 2", "x = 10q + 2"))} et ${M("23", "23")} divise ${M("(q+7)", "(q+7)")}`),
  text: ["10*q* + 2 ≡ 1 [23], donc 10*q* ≡ −1 [23].", { t: "Que fais-tu pour isoler *q* ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], apres: { html: "Autre chemin : *x* − 1 = 10*q* + 1 est un multiple de 23. La question 2 b), avec *r* = 1, donne aussitôt 23 divise *q* + 7." }, ...VF([
    ["Je multiplie les deux côtés par 7", true, "Oui : 7 est l’inverse de 10, trouvé à la question 1."],
    ["Je divise les deux côtés par 10", false, "−1 divisé par 10 n’est pas un entier. Modulo 23, on multiplie par l’inverse de 10.", "À quoi sert la question 1 ?"],
    ["Je soustrais 10 des deux côtés", false, "10 multiplie *q* : le soustraire ne l’enlève pas.", "À quoi sert la question 1 ?"]]) } },
{ cle: "bac-petit", beat: 8, scene: "droite", d: 1, tag: TAG24, set: { ...D0, lo: 0, hi: 46, pas: 23, pts: [[7, "7"]], A: [[7, 23, "*q* = 16"]], ti: "*q* + 7 est un multiple de 23", su: "Graduée tous les 23 ; *x* = 10*q* + 2" }, ctl: "calc",
  html: () => enonce(E24_3, `b) (0,5) Résoudre dans ${M("\\mathbb{N}", "ℕ")} le système ${M("(S)", "(S)")}`),
  text: ["*q* est un entier naturel, et 23 divise *q* + 7.", { t: "Quelle est la plus petite solution *x* ?", fort: true }] },
{ cle: "bac-solutions", beat: 8, scene: "copie", d: 1, tag: TAG24, sujet: "écrire toutes les solutions", set: { ...L0, L: ["*q* + 7 = 23*k*, avec *k* ≥ 1, car *q* ≥ 0.", "Pour *k* = 1 : *q* = 16 et *x* = 162.", "!*q* = 23*k* − 7, donc *x* = 230*k* − 68.", "!Avec *t* = *k* − 1 ∈ ℕ : *x* = 162 + 230*t*.", "!Réciproquement, 162 = 23 × 7 + 1 = 10 × 16 + 2,", "!et 230 est un multiple de 23 et de 10."], n: 2, ti: "Question 3 b)", su: "" },
  text: ["*q* augmente de 23 en 23, et *x* = 10*q* + 2.", { t: "Quel est l’ensemble des solutions dans ℕ ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 1900 }], apres: { html: "La réciproque compte ici aussi : 162 + 230*t* est congru à 1 modulo 23, et à 2 modulo 10." }, ...VF([
    ["{162 + 230*t* / *t* ∈ ℕ}", true, "Oui : *q* gagne 23, donc *x* gagne 230."],
    ["{162 + 23*t* / *t* ∈ ℕ}", false, "162 + 23 = 185 finit par 5 : il n’est pas congru à 2 modulo 10.", "Quand *q* gagne 23, que gagne *x* ?"],
    ["{162 + 230*t* / *t* ∈ ℤ}", false, "*t* = −1 donne −68. Le sujet cherche dans ℕ.", "Relis l’ensemble où l’on résout."]]) } },

/* ===== 9. à toi ===== */
{ cle: "seul-soustraire", beat: 9, scene: "copie", d: 1, tag: TAG21, sujet: "lancer la résolution, seul", set: { ...L0, L: ["47 × 11 − 43 × 12 = 517 − 516 = 1.", "Donc (11, 12) est une solution.", "Soit (*x*, *y*) une solution : 47*x* − 43*y* = 1.", "!47(*x* − 11) = 43(*y* − 12)"], n: 3, ti: "Partie I", su: "" },
  html: () => enonce(E21, `1. (0,25) Vérifier que le couple ${M("(11,12)", "(11,12)")} est une solution particulière de l’équation ${M("(E)", "(E)")}`, `2. (0,75) Résoudre dans ${M("\\mathbb{Z} \\times \\mathbb{Z}", "ℤ × ℤ")} l’équation ${M("(E)", "(E)")}`),
  text: ["La question 1 est faite. On soustrait les deux égalités.", { t: "Quelle ligne obtiens-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 800 }], ...VF([
    ["47(*x* − 11) = 43(*y* − 12)", true, "Oui : 1 disparaît. On passe le second produit de l’autre côté."],
    ["47(*x* − 11) = 43(12 − *y*)", false, "L’équation a un moins : 47(*x* − 11) − 43(*y* − 12) = 0.", "Teste avec *x* = 54 et *y* = 59, une autre solution."],
    ["47(*x* − 12) = 43(*y* − 11)", false, "11 va avec *x*, et 12 avec *y*.", "Remplace *x* par 11 et *y* par 12."]]) } },
{ cle: "seul-gauss", beat: 9, scene: "copie", d: 1, tag: TAG21, sujet: "la raison de Gauss, seul", set: { ...L0, L: ["47(*x* − 11) = 43(*y* − 12)", "Donc 43 divise 47(*x* − 11).", "!Or 47 × 11 − 43 × 12 = 1 : 43 ∧ 47 = 1.", "!D’après Gauss, 43 divise *x* − 11."], n: 2, ti: "Partie I, question 2", su: "" },
  text: ["Tu veux conclure que 43 divise *x* − 11.", { t: "Quelle raison écris-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1500 }], apres: { html: "La question 1 le dit déjà : une combinaison de 47 et 43 vaut 1. Bézout conclut." }, ...VF([
    ["43 ∧ 47 = 1", true, "Oui : c’est l’hypothèse de Gauss."],
    ["43 < 47", false, "L’ordre des nombres ne compte pas. 4 < 6, et 4 divise 6 × 2 sans diviser 2.", "Quelle est la seconde hypothèse de Gauss ?"],
    ["47 − 43 = 4", false, "C’est vrai, mais cela ne permet pas d’enlever le 47.", "Quelle est la seconde hypothèse de Gauss ?"]]) } },
{ cle: "seul-solutions", beat: 9, scene: "copie", d: 1, tag: TAG21, sujet: "écrire l’ensemble, seul", set: { ...L0, L: ["!Il existe *k* ∈ ℤ tel que *x* − 11 = 43*k*.", "!47 × 43*k* = 43(*y* − 12), donc *y* − 12 = 47*k*.", "!Réciproquement, 47(11 + 43*k*) − 43(12 + 47*k*) = 1."], n: 0, ti: "Partie I, question 2", su: "" },
  text: ["Termine sur ton brouillon : *x*, *y*, puis la réciproque.", { t: "Quel est l’ensemble des solutions ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1500 }], ...VF([
    ["{(11 + 43*k*, 12 + 47*k*) / *k* ∈ ℤ}", true, "Oui : quand *x* gagne 43, *y* gagne 47."],
    ["{(11 + 47*k*, 12 + 43*k*) / *k* ∈ ℤ}", false, "Les coefficients sont échangés : 43 divise *x* − 11.", "Teste avec *k* = 1."],
    ["{(11 + 43*k*, 12 − 47*k*) / *k* ∈ ℤ}", false, "L’équation a un moins : *x* et *y* augmentent ensemble.", "Teste avec *k* = 1."]]) } },
{ cle: "bac-redige", beat: 9, scene: "copie", d: 1, tag: TAG12, sujet: "rédiger la résolution d’une équation", set: { ...L0, L: ["143 ∧ 195 = 13, et 52 = 13 × 4.", "!11(*x* + 1) = 15(*y* + 1), et 11 ∧ 15 = 1.", "!*x* = −1 + 15*k* et *y* = −1 + 11*k*", "Réciproque, puis *S*."], n: 0, ti: "Exercice 3, question 1", su: "" },
  text: ["Une question neuve, à rédiger seul."],
  html: () => enonce(E12, `a – (0,5) Déterminer le plus grand commun diviseur de 143 et 195 , puis en déduire que l’équation ${M("(E)", "(E)")} admet des solutions dans ${Z2}`, `b – (0,75) Sachant que ${M("(-1 , -1)", "(−1, −1)")} est une solution particulière de l’équation ${M("(E)", "(E)")} , résoudre dans ${Z2} l’équation ${M("(E)", "(E)")} en précisant les étapes de la résolution.`),
  redige: { sur: 1.25, p: { n: 4 }, consigne: "Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.",
    indices: ["Pour a) : une division par ligne, jusqu’au reste nul. Puis regarde 52.", "Pour b) : soustrais les deux égalités, puis simplifie avant d’utiliser Gauss.", "N’oublie pas la dernière ligne : la réciproque, pour tout *k*."],
    lignes: [
      { t: `J’ai écrit les divisions : 195 = 143 × 1 + 52 ; 143 = 52 × 2 + 39 ; 52 = 39 × 1 + 13 ; 39 = 13 × 3 + 0. Donc ${nw(M("143\\wedge 195=13", "143 ∧ 195 = 13"))}.`, p: 0.25 },
      { t: `J’ai conclu : 52 = 13 × 4, donc 13 divise 52, et ${M("(E)", "(E)")} admet des solutions.`, p: 0.25 },
      { t: `J’ai soustrait 143 × (−1) − 195 × (−1) = 52, puis simplifié par 13 :<br>${M("11(x+1)=15(y+1)", "11(x + 1) = 15(y + 1)")}.`, p: 0.25 },
      { t: `J’ai écrit : 15 divise 11(*x* + 1), or 15 ∧ 11 = 1, donc d’après Gauss 15 divise *x* + 1. D’où, avec le même *k* ∈ ℤ :<br>${M("x=-1+15k", "x = −1 + 15k")} et ${M("y=-1+11k", "y = −1 + 11k")}.`, p: 0.25 },
      { t: `J’ai vérifié la réciproque : 143(−1 + 15*k*) − 195(−1 + 11*k*) = 52 pour tout *k*. Puis j’ai conclu :<br>${M("S=\\{(-1+15k,\\ -1+11k)\\ /\\ k\\in\\mathbb{Z}\\}", "S = {(−1 + 15k, −1 + 11k) / k ∈ ℤ}")}.`, p: 0.25 }],
    note: "Simplifier l’équation par 13 dès le début, 11*x* − 15*y* = 4, est juste aussi. Le sujet compte 0,5 point pour a) et 0,75 point pour b). Le partage ligne par ligne est le nôtre." } },

/* ===== 10. bilan ===== */
{ cle: "fin", beat: 10, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Le double pour 19, le septuple pour 23 : deux inverses de 10.", { t: "Un inverse vient de Bézout. La preuve vient de Gauss.", fort: true }], html: () => finHTML() },
];

/* ---------- les calculs à taper : la valeur, la ligne qui paraît, les erreurs reconnues ---------- */
const CALC = {
  "reste-negatif": { nom: "reste", val: V.resteNeg, p: { f: 1 }, bon: "−17 = 5 × (−4) + 3. On part du multiple de 5 juste <b>avant</b> −17, et on avance.",
    pieges: [[-2, "−17 = 5 × (−3) − 2 est une égalité juste. Mais un reste n’est jamais négatif."], [2, "2 est le reste de 17. Pour −17, pars du multiple de 5 juste avant, sur la droite."]], sinon: "Sur la droite, trouve le multiple de 5 juste avant −17. De combien faut-il avancer ?" },
  base: { nom: "43 en base 5", val: V.b43, p: { n: 3 }, bon: () => `Les restes sont 3, puis 3, puis 1. On les lit du dernier au premier : 43 = ${B5(133)}.`,
    pieges: [[331, "Tu as lu les restes du premier au dernier. Le premier reste est le chiffre des unités, à droite."], [83, "8 n’est pas un chiffre de la base 5 : ils vont de 0 à 4. Divise encore 8 par 5."], [33, "Il reste un quotient, 1. Continue jusqu’au quotient 0."]], sinon: "Divise 43 par 5, puis le quotient par 5, jusqu’au quotient 0. Écris les restes du dernier au premier." },
  "base-retour": { nom: "Ce nombre", val: V.b214, p: { n: 2 }, bon: "2 × 25 + 1 × 5 + 4 = 59. L’écriture change avec la base ; le nombre, non.",
    pieges: [[214, "Tu as lu l’écriture comme en base 10. Ici, les rangs valent 1, 5 et 25."], [7, "Tu as ajouté les chiffres. Chaque chiffre se multiplie par la valeur de son rang."], [107, "Tu as compté les rangs dans l’autre sens. Les unités sont à droite."]], sinon: "Le 4 compte des unités, le 1 compte des 5, le 2 compte des 25." },
  "base-calcul": { nom: "Somme", val: V.somme, p: { n: 3 }, bon: () => `La somme s’écrit ${B5(212)}. Vérifie en base 10 : 43 + 14 = 57, et 2 × 25 + 5 + 2 = 57.`,
    pieges: [[157, "Tu as additionné comme en base 10. Le chiffre 7 n’existe pas en base 5."], [57, "57 est la bonne valeur, mais en base 10. Écris-la en base 5."], [112, "Il manque la dernière retenue."], [202, "Il manque la première retenue."]], sinon: "Commence à droite : 3 + 4 = 7, c’est 5 + 2. Pose 2, retiens 1." },
  "base-produit": { nom: "Produit", val: V.produit, p: { n: 3 }, bon: () => `Le produit s’écrit ${B5(132)}. Pour comparer deux nombres en base 5, fais comme en base 10 : compte les chiffres, puis lis de gauche à droite. Ainsi ${B5(212)} dépasse ${B5(132)}.`,
    pieges: [[72, "Tu as multiplié comme en base 10. Le chiffre 7 n’existe pas en base 5."], [42, "42 est la bonne valeur, mais en base 10. Écris-la en base 5."], [112, "Tu as oublié la retenue de 2."], [122, "La première retenue est 2, pas 1 : 12 = 2 × 5 + 2."]], sinon: "3 × 4 = 12, et 12 = 2 × 5 + 2. Pose 2, retiens 2." },
  euclide: { nom: "126 ∧ 45", val: V.pgcd, p: { n: 4 }, bon: "Les restes sont 36, 9, 0. Le dernier reste non nul est 9.",
    pieges: [[0, "0 termine l’algorithme. Le PGCD est le reste juste avant."], [36, "36 est le premier reste. Continue jusqu’au reste 0."], [3, "3 divise bien les deux, mais il y a plus grand."]], sinon: "126 = 45 × 2 + 36. Divise ensuite 45 par 36, et continue." },
  coefficient: { nom: "*v*", val: V.v50, p: { n: 4 }, bon: "4 × (50 − 2 × 18) − 3 × 18 = 4 × 50 − 11 × 18. Vérifie : 200 − 198 = 2.",
    pieges: [[11, "Vérifie : 200 + 198 ne fait pas 2. Le signe manque."], [-5, "Le 4 multiplie toute la parenthèse : on a −8 × 18, pas −2 × 18."], [-8, "Il manque le −3 × 18 déjà présent."], [-3, "14 contient aussi des 18 : 14 = 50 − 2 × 18."], [5, "4 × (−2) − 3 : les deux termes sont négatifs."]], sinon: "Remplace 14 par 50 − 2 × 18, développe, puis regroupe les 18." },
  inverse: { nom: "*u*", val: V.inv7, p: { n: 2 }, bon: "Modulo 17, le terme 2 × 17 compte pour 0. Il reste 5 × 7 ≡ 1 [17] : 5 est l’inverse de 7.",
    pieges: [[-2, "−2 multiplie 17. On cherche le nombre qui multiplie 7."], [2, "2 multiplie 17. On cherche le nombre qui multiplie 7."], [15, "15 ≡ −2 [17] : c’est le coefficient de 17. On cherche celui de 7."]], sinon: "Dans l’égalité de Bézout, 17 compte pour 0 modulo 17. Que reste-t-il ?" },
  "pourquoi-deux": { nom: "*u*", val: V.inv10, p: { n: 3 }, bon: "10 × 2 = 20 ≡ 1 [19] : <b>2 est l’inverse de 10 modulo 19</b>. Voilà d’où vient le double.",
    pieges: [[20, "10*u* vaut 20. Et *u* ?"], [1, "10 × 1 = 10, pas 1 modulo 19."], [21, "21 ≡ 2 [19] convient, mais on cherche *u* entre 0 et 18."]], sinon: "Essaie *u* = 1, 2, 3… et regarde le reste de 10*u* dans la division par 19." },
  "copie-echoue": { nom: "14*x* + 5*y*", val: V.copie, p: { n: 4 }, bon: "On trouve 72, pas 2 : ce couple n’est pas une solution. *x* et *y* bougent ensemble : il faut <b>la même lettre *k*</b>.",
    pieges: [[2, "C’est ce qu’il faudrait trouver. Calcule avec *x* = 3 et *y* = 6."], [12, "14*x* + 5*y* = 2 est l’équation simplifiée. Calcule avec *x* = 3 et *y* = 6."], [-68, "Avec *j* = 0, *y* vaut 6."]], sinon: "*k* = 1 donne *x* = 3. *j* = 0 donne *y* = 6. Calcule 14 × 3 + 5 × 6." },
  "bac-u": { nom: "*u*", val: V.inv23, p: { n: 6 }, bon: "1 = 7 × 10 − 3 × 23, donc *u* = 7. Voilà le nombre de l’astuce pour 23 : on ajoute <b>sept fois</b> le chiffre barré.",
    pieges: [[-3, "−3 multiplie 23. *u* est le nombre qui multiplie 10."], [3, "3 vient du coefficient de 23. *u* est le nombre qui multiplie 10."], [20, "20 ≡ −3 [23] : c’est le coefficient de 23. *u* multiplie 10."], [16, "10 × 16 = 160 ≡ −1 [23]. Le signe est à revoir."], [-7, "10 × (−7) = −70 ≡ −1 [23]. Le signe est à revoir."], [2, "2 marchait pour 19. Pour 23, 10 × 2 = 20."]], sinon: "1 = 10 − 3 × 3, et 3 = 23 − 2 × 10. Remplace, puis regroupe les 10." },
  "bac-petit": { nom: "*x*", val: V.petit, p: { f: 1 }, bon: "Le premier multiple possible est 23 : *q* = 16, donc *x* = 10 × 16 + 2 = 162.",
    pieges: [[16, "16 est la valeur de *q*. Le sujet demande *x* = 10*q* + 2."], [160, "Il manque le + 2 : *x* = 10*q* + 2."], [-68, "*q* = −7 est négatif. Le sujet cherche dans ℕ."], [232, "*q* + 7 = 23, donc *q* = 16, pas 23."], [302, "On retire 7, on ne l’ajoute pas : *q* = 23 − 7."]], sinon: "Quel est le premier multiple de 23 que *q* + 7 peut atteindre, avec *q* ≥ 0 ? Trouve *q*, puis *x*." },
};
STEPS.forEach((st) => { if (st.ctl === "calc") { st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); st.needLabel = "Calcule d’abord"; st.etats = [{ p: CALC[st.cle].p }]; } });

/* ---------- les mots ---------- */
const mots = {
  "division-euclidienne": { t: "division euclidienne", d: "Diviser *m* par *n* (*n* > 0), c’est écrire *m* = *nq* + *r* avec 0 ≤ *r* < *n*. *q* est le quotient, *r* le reste." },
  congruence: { t: "congruence", d: "*a* ≡ *b* [*n*] : *a* et *b* ont le même reste dans la division par *n*, ou, ce qui revient au même, *n* divise *a* − *b*. On écrit aussi *a* ≡ *b* (mod *n*)." },
  base: { t: "base", d: `En base *b*, les chiffres vont de 0 à *b* − 1, et les rangs valent 1, *b*, *b*², et ainsi de suite. On note ${B5(133)}.` },
  pgcd: { t: "PGCD", d: "Le plus grand diviseur commun de deux entiers. Il se note *a* ∧ *b*. Exemple : 84 ∧ 30 = 6. Si *b* divise *a*, c’est *b* lui-même (*b* > 0)." },
  "premiers-entre-eux": { t: "premiers entre eux", d: "Deux entiers dont le seul diviseur positif commun est 1. Ils n’ont pas besoin d’être premiers : 8 et 9 sont premiers entre eux." },
  bezout: { t: "Bézout", d: "Pour tous entiers *a* et *b* non nuls, il existe des entiers *u* et *v* avec *au* + *bv* = *a* ∧ *b*. Ils ne sont pas uniques." },
  "inverse-modulo": { t: "inverse modulo n", d: "Un entier *u* avec *au* ≡ 1 [*n*]. Il existe si et seulement si *a* ∧ *n* = 1. Bézout le donne : c’est le coefficient de *a*." },
  gauss: { t: "Gauss", d: "Si *a* divise *bc* et si *a* ∧ *b* = 1, alors *a* divise *c*. Les deux hypothèses s’écrivent sur la copie." },
  reciproque: { t: "réciproque", d: "L’autre sens. On a montré : « si c’est une solution, alors elle a cette forme ». La réciproque montre : « tout nombre de cette forme est une solution »." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["savoir", "reste-negatif", "congru", "operations", "puissance"], "le reste ou la congruence mal calculés", "l’exercice 1"],
  [["base", "base-retour", "base-calcul", "base-produit"], "l’écriture et le calcul en base 5", "l’exercice 2"],
  [["base-critere"], "le critère qui ne va pas avec la base", "l’exercice 3"],
  [["combi"], "la combinaison de deux multiples", "l’exercice 4"],
  [["euclide-pourquoi", "euclide", "remonter", "remonter-long", "coefficient", "bac-geste"], "les divisions mal remontées", "l’exercice 4"],
  [["bezout-un", "portee"], "ce que Bézout permet de conclure", "l’exercice 4"],
  [["inverse", "pourquoi-deux", "bac-u", "simplifier", "existe", "resoudre", "rappel", "bac-congruence", "bac-systeme"], "une congruence divisée au lieu d’être multipliée par l’inverse", "l’exercice 5"],
  [["gauss-cas", "copie-fausse", "preuve-19", "avant-gauss", "seul-gauss"], "Gauss sans son hypothèse", "l’exercice 6"],
  [["proprietes", "gauss-preuve", "raison", "preuve-retour", "bac-equivalence"], "la raison qui manque dans une preuve", "l’exercice 6"],
  [["existence", "particuliere", "soustraire", "generale", "parametre", "copie-echoue", "reciproque", "seul-soustraire", "seul-solutions"], "la résolution de *ax* + *by* = *c*", "l’exercice 7"],
  [["bac-petit", "bac-solutions"], "l’ensemble des solutions d’un système", "l’exercice 8"],
];
// une question ratée au premier essai ; un calcul raté, ou dont on a demandé la réponse
const manque = (c) => (CALC[c] ? !!(S.calc[c] && (S.calc[c].essais || S.calc[c].vu)) : ctx.juste(c) === false);
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("tour") != null) paris.push(ctx.rep("tour") === 1 ? "tu avais vu que l’astuce pour 23 garde toujours le même nombre" : "le 7 de l’astuce pour 23 t’a surpris");
  if (ctx.rep("pas") != null) paris.push(ctx.rep("pas") === 1 ? "tu avais trouvé la case 2" : "la case 2 t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some(manque)).map(([, p, e]) => `<li>Un piège, ${p} : ${e}.</li>`).join("");
  return ty(ital(`<p class="ab-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="ab-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="ab-res">Dans les exercices, les nombres changent à chaque fois.</p><a class="lien-exos" href="/pilote/arithmetique-bezout/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Les bases au bac</div><p>Compter en base 5 est au programme. Aucun des onze exercices d’arithmétique que nous avons relus, de 2017 à 2025, ne le demande. Garde l’idée : un chiffre est un reste.</p></div>`
    + `<div class="next"><div class="pari-k">La suite</div><p>Que se passe-t-il quand le module est un nombre premier ? Les grandes puissances deviennent faciles : ce sera le théorème de Fermat.</p></div></details>`));
}

/* ---------- contrôles par étape ---------- */
const moins = (v) => String(v).replace("-", "−");
function casesHTML() { return `<div class="ctl ab-cases" role="group" aria-label="La ligne du 2, modulo 6">${suite(0, 5, 1).map((x) => `<button type="button" class="ctl-btn alt" data-x="${x}">2 × ${x}</button>`).join("")}</div>`; }
function sautsHTML() { return `<div class="ctl ab-cases quatre" role="group" aria-label="Les sauts du pion">${[-10, -6, 6, 10].map((x) => `<button type="button" class="ctl-btn alt" data-saut="${x}">${x > 0 ? "+" : ""}${moins(x)}</button>`).join("")}</div><p class="ctl-note" id="abmsg" aria-live="polite"></p>`; }
const BASES = {}; // l'état de base d'une étape à calculer, avant la réponse
const poser = (st, plus) => { const b = BASES[st.cle] || (BASES[st.cle] = { ...st.base }); Object.assign(st.base, b, plus); Object.assign(st.pre, b, plus); };
const CTL = {
  // l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
  calc: { html: (st) => { const C = CALC[st.cle]; return ty(ital(`<div class="ctl"><label class="saisie"><span>${C.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false"></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite" hidden></p>`)); },
    init(st) {
      const C = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), sc = scenes[st.scene];
      const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb");
      const dire = (h) => { fb.hidden = false; fb.innerHTML = ctx.html(ital(h)); ctx.renderMath(fb); };
      const bon = () => (typeof C.bon === "function" ? C.bon() : C.bon);
      const fini = () => { inp.disabled = true; [ok, voir].forEach((b) => { b.disabled = b.hidden = true; }); ctx.majNav(); };
      poser(st, c.ok ? C.p : {});
      if (c.ok) { Object.assign(sc.p, st.base); sc.render(); inp.value = c.val; dire(bon()); fini(); } // reprise après rechargement : la scène aussi
      const gagne = () => { poser(st, C.p); ctx.memoriser(); fini(); ctx.stop(); ctx.tween(sc, { ...st.base }, 400 + 450 * Math.abs((C.p.n || C.p.f || 1) - (BASES[st.cle].n || BASES[st.cle].f || 0))); };
      inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
      const tester = () => {
        const v = lireNombre(inp.value);
        if (!Number.isInteger(v)) { dire("Écris seulement un nombre entier."); return; }
        if (proche(v, C.val, { abs: 0.001 })) { c.ok = true; c.val = inp.value.trim(); dire(`<b>Oui.</b> ${bon()}`); gagne(); $("#next").focus({ preventScroll: true }); }
        else { c.essais++; ctx.memoriser(); const p = C.pieges.find(([x]) => proche(v, x, { abs: 0.001 })); dire(`<b>Pas tout à fait.</b> ${p ? p[1] : C.sinon}`); }
        ctx.voir(fb);
      };
      ok.addEventListener("click", tester);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
      voir.addEventListener("click", () => { c.ok = c.vu = true; c.val = moins(C.val); inp.value = c.val; dire(bon()); gagne(); ctx.voir(fb); $("#next").focus({ preventScroll: true }); });
    } },
  // la ligne du 2 modulo 6 : une case touchée se remplit (les boutons sont rendus par `html`, avant la question)
  cases: { html: () => "", init(st) {
    // une première erreur laisse les cases ouvertes : l’indice demande de s’en servir
    const sc = scenes[st.scene], fait = () => { const j = ctx.rep(st.cle); return j != null && (!!st.pari.opts[j].ok || (S.essais[st.cle] || []).length >= 2); };
    const sync = () => { st.base.vu = st.pre.vu = [...S.cases]; sc.p.vu = [...S.cases]; sc.render(); root.querySelectorAll("[data-x]").forEach((b) => { b.disabled = fait() || S.cases.includes(+b.dataset.x); }); };
    let clos = fait(); ctx.hooks.frame = () => { if (fait() !== clos) { clos = fait(); sync(); } };
    root.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => { if (fait()) return; S.cases = [...S.cases, +b.dataset.x]; sync(); ctx.memoriser(); }));
    sync();
  } },
  // un pion et quatre sauts
  sauts: { html: () => "", init(st) {
    const sc = scenes[st.scene], msg = $("#abmsg"), fait = () => ctx.rep(st.cle) != null;
    const sync = () => {
      root.querySelectorAll("[data-saut]").forEach((b) => { const v = S.pion + +b.dataset.saut; b.disabled = fait() || v < -20 || v > 30; });
      msg.hidden = fait(); msg.innerHTML = ty(`Le pion est sur la case ${moins(S.pion)}.`);
    };
    let clos = fait(); ctx.hooks.frame = () => { if (fait() !== clos) { clos = fait(); sync(); } };
    st.base.pion = st.pre.pion = fait() ? 0 : S.pion;
    root.querySelectorAll("[data-saut]").forEach((b) => b.addEventListener("click", () => { if (fait()) return; S.pion += +b.dataset.saut; st.base.pion = st.pre.pion = S.pion; ctx.stop(); ctx.tween(sc, { pion: S.pion }, 450); sync(); ctx.memoriser(); }));
    sync();
  } },
};

ital(STEPS); ital(mots);
return { BEATS, STEPS, CTL, mots, autrement: ital({ ...AUTREMENT }),
  etat: () => ({ calc: S.calc, cases: S.cases, pion: S.pion }),
  retablir(o) { S.calc = o.calc && typeof o.calc === "object" ? o.calc : {}; S.cases = Array.isArray(o.cases) ? o.cases.filter((x) => x >= 0 && x < 6) : []; S.pion = Number.isFinite(o.pion) ? o.pion : 0; },
  reset() { neuf(); STEPS.forEach((st) => { if (st.ctl === "calc") poser(st, {}); if (st.ctl === "cases") st.base.vu = st.pre.vu = []; if (st.ctl === "sauts") st.base.pion = st.pre.pion = 0; }); },
  plain: (s) => s.replace(/≡/g, " est congru à ").replace(/∧/g, " PGCD ").replace(/×/g, " fois ").replace(/≤/g, " inférieur ou égal à ") };
});
}
