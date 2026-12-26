/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres premiers et théorème de Fermat » (maths, 2ᵉ Bac, Sciences mathématiques), format v3.
 * Leçon 2 sur 2 de l'arithmétique. Plan d'auteur : docs/refonte/specs/arithmetique-fermat.md.
 * Les sujets cités, mot pour mot : docs/sujets/maths/arithmetique.md (2020, 2021 et 2017 normales).
 *
 * Dix parties : l'énigme, ce qu'il faut savoir, les nombres premiers, un premier ne se partage pas, le théorème de Fermat,
 * s'en servir, deux modules, un exemple commenté, à toi, le bilan.
 * Les scènes : arithmetique-fermat-scenes.js ; les calculs, refaits un par un : arithmetique-fermat-outils.js.
 * Dans les textes, *x* s'écrit en italique et ^{…} en exposant (`ital`).
 */
import { monterLecon } from "./noyau";
import { lireNombre, proche } from "./exercices/nombre";
import { AUTREMENT } from "./arithmetique-fermat-autrement";
import { outilsAb } from "./arithmetique-bezout-outils";
import { V, TOUR10, TOUR2 } from "./arithmetique-fermat-outils";
import { scenesAf } from "./arithmetique-fermat-scenes";

/* *x* en italique et ^{…} en exposant, partout dans les textes ; ni les scènes (elles ont leur propre écriture) ni les formules */
const HORS = new Set(["set", "p", "seq", "etats", "cle", "scene"]);
// une relation courte ne se coupe pas ; dans une longue chaîne, on va à la ligne avant le deuxième signe = ou ≡, jamais avant le premier
const SIGNE = /^[≡=<≤>≥]$/, MOT = /[A-Za-zÀ-ÿ]{2,}|^[àày]$/;
const lier = (m) => {
  const T = m.split(" "), nu = (t) => t.replace(/[*^{}]/g, "");
  const fin = (t) => MOT.test(nu(t)) || /[.,;:!?»«]$/.test(t);
  let i = 0; const sep = T.map(() => " ");
  while (i < T.length) {
    if (MOT.test(nu(T[i]))) { i++; continue; }
    let j = i; while (j + 1 < T.length && !fin(T[j]) && !MOT.test(nu(T[j + 1]))) j++;
    const run = T.slice(i, j + 1), court = run.map(nu).join(" ").length <= 24; let vus = 0;
    for (let k = i; k < j; k++) { if (SIGNE.test(T[k + 1])) { vus++; if (court || vus === 1) sep[k] = "\u00A0"; } else if (SIGNE.test(T[k])) sep[k] = "\u00A0"; }
    i = j + 1;
  }
  return T.map((t, k) => t + (k < T.length - 1 ? sep[k] : "")).join("");
};
const ital = (o) => {
  if (typeof o === "string") return o.split(/(<[^>]+>)/).map((m, i) => (i % 2 ? m : lier(m).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>").replace(/ ([×∧∈+−]) /g, "\u00A0$1\u00A0").replace(/([≡=]) /g, "$1\u00A0").replace(/ \[/g, "\u00A0["))).join("");
  if (Array.isArray(o)) return o.map(ital);
  if (o && typeof o === "object") { for (const k of Object.keys(o)) if (!HORS.has(k) && k !== "tex") o[k] = ital(o[k]); return o; }
  return o;
};

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsAb(ctx);
const { ty } = O;
scenesAf(ctx, O);

/* ---------- les formules ---------- */
const M = (tex, alt) => `<span class="m" data-tex="${tex}">${alt}</span>`;
const nw = (s) => `<span class="nw">${s}</span>`;
const neuf = () => { S.calc = {}; };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Des chiffres qui reviennent", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Les nombres premiers", court: "Premiers" }, { name: "Un premier ne se partage pas", court: "Diviser" },
  { name: "Le théorème de Fermat", court: "Fermat" }, { name: "S’en servir", court: "Usages" }, { name: "Deux modules à la fois", court: "Modules" },
  { name: "Au bac : exemple commenté", court: "Exemple" }, { name: "Au bac : à toi", court: "À toi" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const L0 = { L: [], n: 0, ti: "", su: "" };
const H0 = { md: "7", S: [], f: 0, k: 0, pi: 0, P: [], a: 3, m: 0, z: 0, L: [], n: 0, ti: "", su: "" };
const cite = (...L) => `<blockquote class="af-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const enonce = (...L) => ty(`<p class="af-src">Le sujet :</p>${cite(...L)}`);
const TAG20 = "Sciences mathématiques, 2020 normale", TAG21 = "Sciences mathématiques, 2021 normale", TAG17 = "Sciences mathématiques, 2017 normale";
const ZZ = M("\\mathbb{Z}\\times\\mathbb{Z}", "ℤ × ℤ"), Z = M("\\mathbb{Z}", "ℤ"), D = M("(D)", "(D)"), F = M("(F)", "(F)"), SS = M("(S)", "(S)");
const E20 = `On considère dans ${ZZ} l’équation ${nw(M("(D) : 7x^3-13y=5", "(D) : 7x³ − 13y = 5"))}`, E20_1 = `1. Soit ${M("(x,y)\\in\\mathbb{Z}\\times\\mathbb{Z}", "(x, y) ∈ ℤ × ℤ")} une solution de l’équation ${D}.`;
const E21_2 = `On considère dans ${Z} l’équation ${F} : ${nw(M("x^{41}\\equiv 4\\ [43]", "x puissance 41 ≡ 4 [43]"))}`, E21_21 = `1. Soit ${M("x\\in\\mathbb{Z}", "x ∈ ℤ")} une solution de l’équation ${F}`;
const E21_3 = `On considère dans ${Z} le système à deux équations suivant ${SS} : ${M("\\begin{cases} x^{41}\\equiv 4\\ [43] \\\\ x^{47}\\equiv 10\\ [47] \\end{cases}", "x puissance 41 ≡ 4 [43] et x puissance 47 ≡ 10 [47]")}`, E21_31 = `1. Soit ${M("x", "x")} une solution du système ${SS}`;
const NN = M("\\mathbb{N}^*\\times\\mathbb{N}^*", "ℕ* × ℕ*"), P_ = M("p", "p");

const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "motif", beat: 0, scene: "lignes", d: 1, set: { ...L0, L: ["1 ÷ 7 = 0,142857 142857… : 6 chiffres", "1 ÷ 11 = 0,09 09 09… : 2 chiffres", "1 ÷ 13 = 0,076923 076923… : 6 chiffres", "1 ÷ 37 = 0,027 027 027… : 3 chiffres"], ti: "Le motif qui revient", su: "7, 11, 13 et 37 sont des nombres premiers" },
  seq: [{ p: { n: 4 }, d: 2200, w: 200 }],
  text: ["1 ÷ 7 ne s’arrête jamais. Les mêmes 6 chiffres reviennent sans fin : c’est le motif.", "Avec un autre [[nombre-premier|nombre premier]], la longueur du motif peut changer.", { t: "Et pour 1 ÷ 41, combien de chiffres dans le motif ?", fort: true }],
  pari: { tranche: "retour-periode", apres: { html: "Tu pourrais poser la division. Mais un théorème de Fermat élimine deux de ces réponses sans la poser." }, ...BET([
    ["5 chiffres", "Garde ton idée. On la reprendra avec le théorème de Fermat.", 1],
    ["6 chiffres", "Garde ton idée. On la reprendra avec le théorème de Fermat."],
    ["7 chiffres", "Garde ton idée. On la reprendra avec le théorème de Fermat."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "lignes", d: 1, set: { ...L0, L: ["2^{5} = 32", "32 = 7 × 4 + 4", "!2^{5} ≡ 4 [7]"], n: 0, ti: "2^{5} modulo 7", su: "Une puissance, puis son reste" }, ctl: "calc",
  text: ["Avant de répondre, un rappel : toute la leçon calcule avec des restes.", { t: "Quel est le reste de 2^{5} dans la division par 7 ?", fort: true }] },
{ cle: "simplifier", beat: 1, scene: "lignes", d: 1, sujet: "simplifier une congruence", set: { ...L0, L: ["3*a* ≡ 3*b* [7]", "7 divise 3(*a* − *b*)", "!7 ∧ 3 = 1, donc 7 divise *a* − *b*"], n: 1, ti: "Enlever le 3", su: "*a* et *b* sont des entiers" },
  text: ["Tu sais qu’on ne divise pas une [[congruence]] sans précaution. Ici, le module est 7.", { t: "3*a* ≡ 3*b* [7]. Que peux-tu conclure ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1400 }], apres: { html: "On peut simplifier par 3 parce que <b>3 et 7 sont premiers entre eux</b>. C’est [[gauss|Gauss]] qui le dit." }, ...VF([
    ["*a* ≡ *b* [7]", true, "Oui : 7 divise 3(*a* − *b*) et 7 ∧ 3 = 1. D’après Gauss, 7 divise *a* − *b*."],
    ["*a* = *b*", false, "*a* = 1 et *b* = 8 conviennent : 3 ≡ 24 [7]. Et pourtant 1 n’est pas 8.", "Essaie avec *a* = 1 et *b* = 8."],
    ["3*a* = 3*b*", false, "*a* = 1 et *b* = 8 donnent 3 et 24. Même reste, mais pas le même nombre.", "Essaie avec *a* = 1 et *b* = 8."]]) } },

/* ===== 2. les nombres premiers ===== */
{ cle: "test", beat: 2, scene: "lignes", d: 1, set: { ...L0, L: ["Si 211 = *ab* avec 1 < *a* ≤ *b*, alors *a*² ≤ 211.", "!13² = 169 ≤ 211, mais 17² = 289 > 211.", "2, 3, 5, 7, 11, 13 : aucun ne divise 211.", "!211 est premier."], n: 1, ti: "211 est-il premier ?", su: "" }, ctl: "calc",
  text: ["Un [[nombre-premier|nombre premier]] a exactement deux diviseurs positifs : 1 et lui-même.", "Pour tester 211, on essaie les nombres premiers dans l’ordre : 2, 3, 5… Mais pas jusqu’à 211.", { t: "Quel est le dernier nombre premier à essayer ?", fort: true }] },
{ cle: "cinq-essais", beat: 2, scene: "lignes", d: 1, set: { ...L0, L: ["3 : premier", "5 : premier", "17 : premier", "257 : premier", "65 537 : premier", "4 294 967 297", "!= 641 × 6 700 417"], n: 6, ti: "Six nombres de la même forme", su: "2^{1} + 1, 2^{2} + 1, 2^{4} + 1, 2^{8} + 1, 2^{16} + 1, 2^{32} + 1" },
  text: ["Vers 1640, Pierre de Fermat étudie cette liste. Les cinq premiers nombres sont premiers.", { t: "À ton avis, et le sixième ?", fort: true }],
  pari: { reveal: [{ p: { n: 7 }, d: 900 }], apres: { html: "En 1732, Euler trouve un diviseur : 641. <b>Cinq cas ne prouvent rien</b> sur le sixième. Il faut une preuve, ou un diviseur." }, ...BET([
    ["Il est premier, comme les autres", "Fermat le croyait aussi, et il disait ne pas savoir le prouver. 641 le divise."],
    ["Il n’est pas premier", "Oui : 641 le divise. Les cinq premiers essais ne le laissaient pas deviner.", 1],
    ["On ne peut pas le savoir", "On peut : il suffit de trouver un diviseur. Ici, 641."]]) } },
{ cle: "decomposer", beat: 2, scene: "lignes", d: 1, set: { ...L0, L: ["504 = 2 × 252", "252 = 2 × 126", "126 = 2 × 63", "63 = 3 × 3 × 7", "!504 = 2^{3} × 3^{2} × 7"], n: 0, ti: "Décomposer 504", su: "En produit de nombres premiers" }, ctl: "calc",
  text: ["On divise par 2 tant qu’on peut, puis par 3, puis par 5, et ainsi de suite.", { t: "Dans la décomposition de 504, quel est l’exposant de 2 ?", fort: true }] },
{ cle: "diviseur", beat: 2, scene: "lignes", d: 1, sujet: "lire un diviseur", set: { ...L0, L: ["504 = 2^{3} × 3^{2} × 7", "!36 = 2^{2} × 3^{2}", "48 = 2^{4} × 3", "54 = 2 × 3^{3}"], n: 1, ti: "Les briques de 504", su: "Trois 2, deux 3, un 7" },
  text: ["Un diviseur de 504 se construit avec ses briques : trois 2, deux 3, un 7. Rien d’autre.", { t: "Sans poser de division, lequel divise 504 ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1400 }], ...VF([
    ["36", true, "Oui : 36 = 2^{2} × 3^{2}. Il faut deux 2 et deux 3, et 504 les a."],
    ["48", false, "48 = 2^{4} × 3. Il faut quatre 2, et 504 n’en a que trois.", "Décompose 48."],
    ["54", false, "54 = 2 × 3^{3}. Il faut trois 3, et 504 n’en a que deux.", "Décompose 54."]]) } },
{ cle: "compter", beat: 2, scene: "lignes", d: 1, set: { ...L0, L: ["504 = 2^{3} × 3^{2} × 7", "un diviseur : 2^{*a*} × 3^{*b*} × 7^{*c*}", "!*a* : 0 à 3 ; *b* : 0 à 2 ; *c* : 0 ou 1", "!4 × 3 × 2 = 24"], n: 2, ti: "Compter les diviseurs", su: "" }, ctl: "calc",
  text: ["Pour former un diviseur positif de 504, on choisit les trois exposants.", { t: "Combien 504 a-t-il de diviseurs positifs ?", fort: true }] },
{ cle: "pgcd", beat: 2, scene: "lignes", d: 1, set: { ...L0, L: ["504 = 2^{3} × 3^{2} × 7", "540 = 2^{2} × 3^{3} × 5", "!504 ∧ 540 = 2^{2} × 3^{2} = 36"], n: 2, ti: "Le plus grand diviseur commun", su: "" }, ctl: "calc",
  text: ["Un diviseur commun se construit avec les briques que les deux nombres possèdent.", { t: "Calcule 504 ∧ 540.", fort: true }] },
{ cle: "ppcm", beat: 2, scene: "lignes", d: 1, sujet: "le plus petit multiple commun", set: { ...L0, L: ["504 = 2^{3} × 3^{2} × 7", "540 = 2^{2} × 3^{3} × 5", "!PPCM : 2^{3} × 3^{3} × 5 × 7 = 7560"], n: 2, ti: "Le plus petit multiple commun", su: "" },
  text: ["Un multiple commun doit contenir toutes les briques de 504, et toutes celles de 540.", { t: "Comment construis-tu le plus petit ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 900 }], apres: { html: "PGCD : les facteurs communs, avec le plus petit exposant. [[ppcm|PPCM]] : tous les facteurs, avec le plus grand. <b>La règle est la même pour trois nombres.</b>" }, ...VF([
    ["Chaque facteur, avec son plus grand exposant", true, "Oui : pour chaque facteur, le plus grand des deux exposants."],
    ["Chaque facteur, avec son plus petit exposant", false, "Il manque un 2 pour être un multiple de 504, et un 3 pour 540.", "Combien de 2 faut-il pour contenir 504 ?"],
    ["Chaque facteur, avec la somme des exposants", false, "C’est le produit 504 × 540. Un multiple commun, mais pas le plus petit.", "Trois 2 suffisent-ils pour 504 et pour 540 ?"]]) } },

/* ===== 3. un premier ne se partage pas ===== */
{ cle: "premiers-entre-eux", beat: 3, scene: "lignes", d: 1, sujet: "être premier avec 13", set: { ...L0, L: ["Les diviseurs positifs de 13 : 1 et 13", "!*x* ∧ 13 vaut 1 ou 13", "!*x* ∧ 13 = 13 quand 13 divise *x*"], n: 1, ti: "Avec le nombre premier 13", su: "" },
  text: ["8 et 9 sont [[premiers-entre-eux|premiers entre eux]], et aucun des deux n’est premier.", { t: "13 est premier. Quels entiers *x* ne sont pas premiers avec lui ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1400 }], apres: { html: "Pour *p* premier : <b>*p* ne divise pas *x*</b> et <b>*p* ∧ *x* = 1</b> disent la même chose. On passera sans cesse de l’un à l’autre." }, ...VF([
    ["Ses multiples", true, "Oui : le seul diviseur commun possible, à part 1, est 13 lui-même."],
    ["Les nombres non premiers", false, "4 n’est pas premier, et pourtant 4 ∧ 13 = 1.", "Teste *x* = 4, puis *x* = 26."],
    ["Les nombres impairs", false, "9 est impair, et pourtant 9 ∧ 13 = 1.", "Teste *x* = 9, puis *x* = 26."]]) } },
{ cle: "premier-produit", beat: 3, scene: "copie", d: 1, sujet: "un premier qui divise un produit", set: { ...L0, L: ["*p* est premier et divise *ab*.", "Supposons que *p* ne divise pas *a*.", "!Alors *p* ∧ *a* = 1, car *p* est premier.", "!D’après Gauss, *p* divise *b*."], n: 2, ti: "*p* divise *ab*", su: "" },
  text: ["On veut montrer que *p* divise *b*.", { t: "Quelle hypothèse te faut-il pour utiliser Gauss ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1500 }], apres: { html: "<b>Un nombre premier qui divise un produit divise l’un des facteurs.</b> Avec 6, c’est faux : 6 divise 4 × 9, mais ni 4 ni 9." }, ...VF([
    ["*p* et *a* sont premiers entre eux", true, "Oui : *p* est premier et ne divise pas *a*, donc *p* ∧ *a* = 1."],
    ["*p* est plus grand que le facteur *a*", false, "Gauss ne parle pas de taille. Et *p* = 3 ne divise pas *a* = 10, qui est plus grand.", "Quelle hypothèse Gauss demande-t-il ?"],
    ["*a* est, lui aussi, un nombre premier", false, "Rien ne dit que *a* est premier : *p* = 3 et *a* = 10 conviennent.", "Quelle hypothèse Gauss demande-t-il ?"]]) } },
{ cle: "carre", beat: 3, scene: "lignes", d: 1, sujet: "un premier qui divise un carré", set: { ...L0, L: ["*p* est premier", "*p* divise *x*²", "!*p* divise *x* × *x*, donc *p* divise *x*"], n: 2, ti: "Un carré", su: "" },
  text: ["*p* est premier, et *p* divise *x*².", { t: "Que peux-tu affirmer ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 900 }], apres: { html: "De même pour *x*^{3}, *x*^{4}… <b>Si *p* premier divise une puissance de *x*, alors *p* divise *x*.</b>" }, ...VF([
    ["*x* est un multiple de *p*", true, "Oui : *x*² = *x* × *x*, et *p* divise l’un des deux facteurs."],
    ["*x* est un multiple de *p*²", false, "Avec *p* = 3 et *x* = 6 : 3 divise 36, mais 9 ne divise pas 6.", "Teste *p* = 3 et *x* = 6."],
    ["*x* est exactement égal à *p*", false, "Avec *p* = 3 et *x* = 6 : 3 divise 36, et 3 n’est pas 6.", "Teste *p* = 3 et *x* = 6."]]) } },
{ cle: "deux-diviseurs", beat: 3, scene: "lignes", d: 1, sujet: "deux diviseurs à la fois", set: { ...L0, L: ["6 divise *N*", "10 divise *N*", "!6 = 2 × 3 et 10 = 2 × 5", "!*N* contient 2 × 3 × 5"], n: 2, ti: "Deux diviseurs", su: "*N* est un entier non nul" },
  text: ["6 divise *N*, et 10 divise *N*.", { t: "Quel nombre divise *N* à coup sûr ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1400 }], apres: { html: "On n’a pas pu multiplier 6 et 10 : ils ont le facteur 2 en commun. Et quand il n’y a aucun facteur commun ?" }, ...VF([
    ["30", true, "Oui : c’est le PPCM de 6 et 10. Le facteur 2, commun, ne compte qu’une fois."],
    ["60", false, "6 et 10 divisent 30, et 60 ne divise pas 30.", "Teste *N* = 30."],
    ["16", false, "6 et 10 divisent 30, et 16 ne divise pas 30.", "Teste *N* = 30."]]) } },
{ cle: "deux-preuve", beat: 3, scene: "copie", d: 1, sujet: "prouver que *ab* divise *N*", set: { ...L0, L: ["*a* et *b* divisent *N*, et *a* ∧ *b* = 1.", "*a* divise *N* : *N* = *ak*.", "*b* divise *N* : *b* divise *ak*.", "!Or *a* ∧ *b* = 1 : d’après Gauss, *b* divise *k*.", "!*k* = *bj*, donc *N* = *abj*."], n: 3, ti: "Quand *a* ∧ *b* = 1", su: "" },
  text: ["Cette fois, *a* et *b* n’ont aucun facteur commun.", { t: "*b* divise *ak*. Que peux-tu en déduire ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], apres: { html: "<b>Si *a* et *b* divisent *N*, et si *a* ∧ *b* = 1, alors *ab* divise *N*.</b> La condition s’écrit toujours." }, ...VF([
    ["*b* divise *k*", true, "Oui, d’après Gauss, car *b* ∧ *a* = 1."],
    ["*b* divise *a*", false, "C’est même l’inverse : *a* ∧ *b* = 1, ils ne partagent rien.", "Quel facteur Gauss permet-il d’enlever ?"],
    ["*k* divise *b*", false, "Avec *a* = 2, *b* = 3, *N* = 36 : *k* = 18 ne divise pas 3.", "Teste *a* = 2, *b* = 3, *N* = 36."]]) } },

/* ===== 4. le théorème de Fermat ===== */
{ cle: "melange", beat: 4, scene: "horloge", d: 1, set: { ...H0, P: [1, 2, 3, 4, 5, 6], L: ["1 → 3", "2 → 6", "3 → 9 ≡ 2", "4 → 12 ≡ 5", "5 → 15 ≡ 1", "6 → 18 ≡ 4"], ti: "Six pions, modulo 7", su: "Chaque pion va sur le triple de son nombre" },
  text: ["Une horloge à 7 cases : 8 retombe sur 1, 9 retombe sur 2.", "Chaque pion va sur le triple de son nombre.", { t: "Quelles cases seront occupées à l’arrivée ?", fort: true }],
  pari: { reveal: [{ p: { m: 1 }, d: 4200 }, { p: { n: 6 }, d: 1500 }], apres: { html: "Aucun pion sur 0, aucun doublon. Multiplier par 3 a seulement changé l’ordre." }, ...BET([
    ["Les six mêmes cases", "Oui : 3, 6, 2, 5, 1, 4. Les mêmes nombres, dans un autre ordre.", 1],
    ["Les cases 3 et 6 seulement", "3 × 3 = 9 tombe sur 2. Modulo 7, le triple d’un nombre ne tombe pas toujours sur 3 ou 6."],
    ["Quatre cases, avec des doublons", "Regarde la liste : 3, 6, 2, 5, 1, 4. Six arrivées différentes."]]) } },
{ cle: "sans-doublon", beat: 4, scene: "copie", d: 1, sujet: "prouver qu’il n’y a pas de doublon", set: { ...L0, L: ["*p* est premier et ne divise pas *a*.", "*x* et *y* sont entre 1 et *p* − 1.", "Supposons *ax* ≡ *ay* [*p*].", "Alors *p* divise *a*(*x* − *y*).", "!*p* divise *x* − *y*, car *p* ne divise pas *a*.", "!Or −*p* < *x* − *y* < *p*, donc *x* = *y*."], n: 4, ti: "Deux pions sur la même case ?", su: "" },
  text: ["Prouvons-le pour tout nombre premier *p*, et pour tout entier *a* que *p* ne divise pas.", { t: "*p* divise *a*(*x* − *y*). Que peux-tu conclure ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 1500 }], apres: { html: "Un pion ne tombe pas non plus sur 0 : *p* diviserait *ax*, donc *a* ou *x*. Impossible. Les *p* − 1 pions occupent donc <b>les *p* − 1 cases</b>." }, ...VF([
    ["*p* divise *x* − *y*", true, "Oui : *p* est premier et ne divise pas *a*. Et le seul multiple de *p* entre −*p* et *p* est 0."],
    ["*p* divise *x* + *y*", false, "Le produit contient *x* − *y*, pas *x* + *y*.", "Quels sont les deux facteurs du produit ?"],
    ["*p* divise *x* et *y*", false, "*x* et *y* sont entre 1 et *p* − 1 : *p* n’en divise aucun.", "Quels sont les deux facteurs du produit ?"]]) } },
{ cle: "produit", beat: 4, scene: "copie", d: 1, sujet: "la ligne qui donne 3⁶", set: { ...L0, L: ["Mêmes cases, même produit, modulo 7 :", "(3×1)(3×2)(3×3)(3×4)(3×5)(3×6) ≡ 6!", "Les 3 à gauche : 3^{6} × 6! ≡ 6! [7]", "!On simplifie par 6! : 3^{6} ≡ 1 [7]"], n: 3, ti: "On multiplie les six cases", su: "6! = 1 × 2 × 3 × 4 × 5 × 6" },
  text: ["Les six cases sont les mêmes. Leur produit est donc le même.", { t: `3^{6} × 6! ≡ 6! [7]. Quelle est la ligne suivante ?`, fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 900 }], apres: { html: "Contrôle : 3^{6} = 729 = 7 × 104 + 1." }, ...VF([
    ["3^{6} ≡ 1 [7]", true, "Oui : on simplifie par 6!. Reste à dire pourquoi on en a le droit : c’est l’étape suivante."],
    ["3^{6} ≡ 0 [7]", false, "Tu as soustrait 6!. Mais 6! multiplie 3^{6} : on simplifie, on ne soustrait pas.", "À droite, 6! est aussi 1 × 6!."],
    ["3^{6} ≡ 6! [7]", false, "En simplifiant par 6! à gauche, tu dois le faire aussi à droite.", "À droite, 6! est aussi 1 × 6!."]]) } },
{ cle: "preuve-generale", beat: 4, scene: "copie", d: 1, sujet: "la preuve avec *a* et *p*", set: { ...L0, L: ["*p* est premier et ne divise pas *a*.", "Mêmes cases, donc même produit :", "*a*^{*p*−1} × (*p* − 1)! ≡ (*p* − 1)! [*p*]", "!*p* ne divise aucun facteur de (*p* − 1)!", "!donc *p* ∧ (*p* − 1)! = 1 : on simplifie.", "!*a*^{*p*−1} ≡ 1 [*p*]"], n: 3, ti: "La même preuve, en lettres", su: "(*p* − 1)! = 1 × 2 × … × (*p* − 1)" },
  text: ["On remplace 3 par *a*, et 7 par *p*. La ligne à simplifier est la même.", { t: "Pourquoi a-t-on le droit de simplifier par (*p* − 1)! ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 1800 }], ...VF([
    ["*p* ne divise aucun des facteurs 1, 2, …, *p* − 1", true, "Oui : ils sont tous plus petits que *p*. Et un premier qui divise un produit divise un facteur."],
    ["*p* ne divise pas *a*, et *a* n’est pas nul", false, "C’est l’hypothèse sur *a*. Ici, on enlève (*p* − 1)!, pas *a*.", "Que faut-il savoir du nombre qu’on enlève ?"],
    ["*p* est plus grand que le produit (*p* − 1)!", false, "Avec *p* = 7, 6! = 720 est bien plus grand que 7.", "Calcule 6! pour *p* = 7."]]) } },
{ cle: "fermat", beat: 4, scene: "lignes", d: 1, sujet: "les conditions de Fermat", set: { ...L0, L: ["*p* premier, et *p* ne divise pas *a* :", "*a*^{*p*−1} ≡ 1 [*p*]", "!26 ≡ 0 [13], donc 26^{12} ≡ 0 [13]", "!9 = 3 × 3, et 5^{8} ≡ 7 [9]"], n: 2, ti: "Le théorème de Fermat", su: "" },
  text: ["Voilà le théorème de [[fermat|Fermat]]. Il a deux conditions.", { t: "Laquelle de ces lignes te donne-t-il ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1400 }], ...VF([
    ["5^{12} ≡ 1 [13]", true, "Oui : 13 est premier, il ne divise pas 5, et 12 = 13 − 1."],
    ["26^{12} ≡ 1 [13]", false, "13 divise 26 : la puissance est congrue à 0.", "Vérifie les deux conditions, une par une."],
    ["5^{8} ≡ 1 [9]", false, "9 n’est pas premier. En fait, 5^{8} ≡ 7 [9].", "Vérifie les deux conditions, une par une."]]) } },
{ cle: "forme-p", beat: 4, scene: "copie", d: 1, sujet: "la forme sans condition sur *a*", set: { ...L0, L: ["Si *p* ne divise pas *a* : *a*^{*p*−1} ≡ 1 [*p*].", "On multiplie par *a* : *a*^{*p*} ≡ *a* [*p*].", "Si *p* divise *a* :", "!*a* ≡ 0 et *a*^{*p*} ≡ 0, donc *a*^{*p*} ≡ *a* [*p*]."], n: 3, ti: "Une seconde forme", su: "*p* est premier" },
  text: ["En multipliant par *a*, on obtient *a*^{*p*} ≡ *a* [*p*]. Reste le cas où *p* divise *a*.", { t: "Dans ce cas, que valent *a*^{*p*} et *a* modulo *p* ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 900 }], apres: { html: "<b>*p* premier : *a*^{*p*} ≡ *a* [*p*] pour tout entier *a*.</b> Une seule condition à écrire." }, ...VF([
    ["*a*^{*p*} ≡ 0 et *a* ≡ 0", true, "Oui : *p* divise *a* et ses puissances. Les deux côtés sont congrus à 0 : la forme est encore vraie."],
    ["*a*^{*p*} ≡ 1 et *a* ≡ 0", false, "*p* divise *a*, donc *p* divise toutes ses puissances : elles sont congrues à 0.", "Teste *p* = 3 et *a* = 6."],
    ["*a*^{*p*} ≡ 1 et *a* ≡ 1", false, "Si *p* divise *a*, alors *a* ≡ 0.", "Teste *p* = 3 et *a* = 6."]]) } },
{ cle: "restes", beat: 4, scene: "horloge", d: 1, set: { ...H0, md: "13", S: TOUR10, f: 3, k: 3, pi: 1, L: ["10 × 1 = 10", "10 × 10 ≡ 9", "10 × 9 ≡ 12", "!10 × 12 ≡ 3", "!10 × 3 ≡ 4", "!10 × 4 ≡ 1"], n: 3, ti: "Les restes de 1 ÷ 13", su: "On part de 1, on multiplie par 10" }, ctl: "calc",
  text: ["Retour à l’énigme. Quand tu poses 1 ÷ 13, tu abaisses un 0 : le reste est multiplié par 10, puis réduit modulo 13.", "Les restes sont 1, 10, 9, 12…", { t: "Quel est le reste suivant ?", fort: true }] },
{ cle: "retour-periode", beat: 4, scene: "copie", d: 1, sujet: "la longueur du motif", set: { ...L0, L: ["Après *k* chiffres, le reste est 10^{*k*} modulo 41.", "Fermat : 10^{40} ≡ 1 [41].", "*d* : le plus petit exposant > 0 avec 10^{*d*} ≡ 1.", "40 = *dq* + *r*, avec *r* < *d*.", "10^{40} = (10^{*d*})^{*q*} × 10^{*r*}, donc 10^{*r*} ≡ 1.", "!Donc *r* = 0 : *d* divise 40."], n: 5, ti: "Le motif de 1 ÷ 41", su: "*d* : la longueur du motif" },
  text: ["Le motif recommence quand le reste revient à 1. Sa longueur est donc le plus petit *d* > 0 avec 10^{*d*} ≡ 1 [41].", { t: "Quel fait oblige le reste *r* à être nul ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 900 }], apres: { html: "<b>*d* divise 40.</b> Ni 6 ni 7 ne divise 40 : il reste 5. Et en effet, 10^{5} = 41 × 2439 + 1. De même, 6 divise 12 pour 13, et 3 divise 36 pour 37." }, ...VF([
    ["Un motif plus court est impossible", true, "Oui : sinon, on aurait 10^{*r*} ≡ 1 avec 0 < *r* < *d*. Or *d* est le plus petit."],
    ["Un module premier ne se divise pas", false, "C’est vrai, et cela a servi pour Fermat. Mais *r* se compare à *d*.", "Compare *r* et *d*. Que sait-on de *d* ?"],
    ["Un reste est plus petit que le module", false, "C’est vrai, mais cela ne dit rien de *r*.", "Compare *r* et *d*. Que sait-on de *d* ?"]]) } },

/* ===== 5. s'en servir ===== */
{ cle: "reduire", beat: 5, scene: "horloge", d: 1, set: { ...H0, md: "13", S: TOUR2, pi: 1, L: ["Un tour : 12 pas", "100 = 12 × 8 + 4", "Après 8 tours : 1", "!4 pas de plus : 3", "!2^{100} ≡ 3 [13]"], n: 0, ti: "Les puissances de 2, modulo 13", su: "Un pas : on multiplie par 2" }, ctl: "calc",
  text: ["Le pion part de 1. À chaque pas, il est multiplié par 2. Où est-il après 100 pas ?", "Fermat t’évite les 100 multiplications.", { t: "Quel est le reste de 2^{100} dans la division par 13 ?", fort: true }] },
{ cle: "supposer", beat: 5, scene: "copie", d: 1, sujet: "commencer une preuve par l’absurde", set: { ...L0, L: ["(*x*, *y*) entiers, avec 5*x*² − 11*y* = 3.", "!Supposons que 11 divise *x*.", "!Alors 11 divise 5*x*² − 11*y*, donc 11 divise 3.", "!C’est faux : 11 ne divise pas *x*."], n: 1, ti: "Montrer que 11 ne divise pas *x*", su: "" },
  text: ["On ne connaît pas *x*. On ne peut donc pas vérifier directement.", { t: "Quelle première ligne écris-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1700 }], apres: { html: "<b>Supposer le contraire, trouver une impossibilité, conclure.</b> C’est un raisonnement par l’absurde. Tu le reverras dans les trois sujets du bac." }, ...VF([
    ["Supposons que 11 divise *x*", true, "Oui : on suppose le contraire de ce qu’on veut, et on cherche une impossibilité."],
    ["Supposons que *x* est premier", false, "Rien ne le dit. Et cela n’est pas le contraire de « 11 ne divise pas *x* ».", "Quel est le contraire de ce qu’on veut montrer ?"],
    ["D’après Fermat, *x*^{10} ≡ 1 [11]", false, "Fermat demande déjà que 11 ne divise pas *x*. C’est ce qu’on cherche.", "Quel est le contraire de ce qu’on veut montrer ?"]]) } },
{ cle: "rappel", beat: 5, scene: "lignes", d: 1, sujet: "réduire un exposant", set: { ...L0, L: ["3^{10} ≡ 1 [11]", "34 = 10 × 3 + 4", "!3^{34} ≡ 3^{4} ≡ 81 ≡ 4 [11]"], n: 0, ti: "3^{34} modulo 11", su: "Sans regarder en arrière" },
  text: ["Une pause. Prends ton brouillon.", { t: "Quel est le reste de 3^{34} dans la division par 11 ?", fort: true }],
  verifie: { reveal: [{ p: { n: 3 }, d: 1600 }], ...VF([
    ["4", true, "Oui : 34 = 10 × 3 + 4, et 3^{4} = 81 = 11 × 7 + 4."],
    ["1", false, "Trois tours de 10 donnent 1, mais il reste 4 facteurs.", "Quel exposant Fermat donne-t-il ? Divise 34 par cet exposant."],
    ["3", false, "Tu as divisé 34 par 11. L’exposant de Fermat est 10, pas 11.", "Quel exposant Fermat donne-t-il ? Divise 34 par cet exposant."]]) } },
{ cle: "racine-un", beat: 5, scene: "copie", d: 1, sujet: "un carré congru à 1", set: { ...L0, L: ["*y*² ≡ 1 [7]", "7 divise *y*² − 1 = (*y* − 1)(*y* + 1).", "!7 divise *y* − 1 ou 7 divise *y* + 1.", "!Donc *y* ≡ 1 ou *y* ≡ −1 [7]."], n: 2, ti: "Quel nombre a pour carré 1 ?", su: "Le module, 7, est premier" },
  text: ["On cherche tous les entiers *y* dont le carré est congru à 1 modulo 7.", { t: "Quelle est la ligne suivante ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1500 }], apres: { html: "Avec un module premier, il y a <b>deux cas</b> : 1 et −1. Modulo 8, c’est faux : 3² = 9 ≡ 1 [8]." }, ...VF([
    ["7 divise *y* − 1 ou *y* + 1", true, "Oui : 7 est premier, il divise l’un des deux facteurs."],
    ["7 divise *y* − 1 et *y* + 1", false, "Il diviserait aussi leur différence, 2.", "Teste *y* = 6 : que valent *y* − 1 et *y* + 1 ?"],
    ["7 divise seulement *y* − 1", false, "Tu perds des solutions : 6² = 36 ≡ 1 [7], et 7 ne divise pas 5.", "Teste *y* = 6 : que valent *y* − 1 et *y* + 1 ?"]]) } },
{ cle: "moitie", beat: 5, scene: "copie", d: 1, sujet: "la moitié de l’exposant de Fermat", set: { ...L0, L: ["*p* est premier, impair, et ne divise pas *a*.", "*p* − 1 est pair : (*p* − 1)/2 est un entier.", "On pose *y* = *a*^{(*p*−1)/2}.", "!*y*² = *a*^{*p*−1} ≡ 1 [*p*]", "!Donc *y* ≡ 1 ou *y* ≡ −1 [*p*]."], n: 3, ti: "Avec *p* en lettre", su: "" },
  text: ["Au bac, *p* est souvent une lettre. Les idées restent les mêmes.", { t: "On pose *y* = *a*^{(*p*−1)/2}. Que vaut *y*² ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], apres: { tex: [["a^{\\frac{p-1}{2}}\\equiv 1\\ [p]\\ \\text{ ou }\\ a^{\\frac{p-1}{2}}\\equiv -1\\ [p]", "a puissance (p − 1)/2 est congru à 1 ou à −1 modulo p"]], html: "C’est l’étape précédente, avec *p* à la place de 7." }, ...VF([
    [M("a^{p-1}", "a puissance p − 1"), true, "Oui : élever au carré double l’exposant. Et Fermat donne *y*² ≡ 1 [*p*]."],
    ["*a*^{(*p*−1)²/4}", false, "Tu as mis l’exposant au carré. (*a*^{3})² = *a*^{6}, pas *a*^{9}.", "Teste *p* = 7 : que vaut (*a*^{3})² ?"],
    ["*a*^{(*p*+3)/2}", false, "Tu as ajouté 2 à l’exposant. (*a*^{3})² = *a*^{6}, pas *a*^{5}.", "Teste *p* = 7 : que vaut (*a*^{3})² ?"]]) } },
{ cle: "aucune", beat: 5, scene: "copie", d: 1, set: { ...L0, L: ["Supposons *x*² ≡ 3 [7].", "7 ne divise pas *x* : sinon, 7 diviserait 3.", "Fermat : *x*^{6} ≡ 1 [7].", "!Or *x*^{6} = (*x*²)^{3} ≡ 27 ≡ 6 [7].", "!1 ≡ 6 [7] est faux : aucune solution."], n: 3, ti: "Existe-t-il *x* avec *x*² ≡ 3 [7] ?", su: "" }, ctl: "calc",
  text: ["Fermat donne une valeur de *x*^{6}. Calcule *x*^{6} d’une seconde façon, à partir de *x*² ≡ 3.", { t: "Quel reste, entre 0 et 6, trouves-tu ainsi ?", fort: true }] },
{ cle: "litteral", beat: 5, scene: "copie", d: 1, sujet: "la même preuve, avec *p* en lettre", set: { ...L0, L: ["*p* est premier, impair, différent de 5.", "Supposons *x*² ≡ 5 [*p*].", "*p* ne divise pas *x* : sinon, *p* diviserait 5.", "!(*x*²)^{(*p*−1)/2} ≡ 5^{(*p*−1)/2} [*p*]", "!À gauche, *x*^{*p*−1} ≡ 1 [*p*].", "!Donc 5^{(*p*−1)/2} ≡ 1 [*p*]."], n: 3, ti: "La même idée, avec *p*", su: "" },
  text: ["On veut faire paraître *x*^{*p*−1}, pour utiliser Fermat.", { t: "À quelle puissance élèves-tu *x*² ≡ 5 [*p*] ?", fort: true }],
  pari: { reveal: [{ p: { n: 6 }, d: 1800 }], apres: { html: "Si 5^{(*p*−1)/2} n’est pas congru à 1, l’équation n’a donc <b>aucune solution</b>." }, ...VF([
    [M("\\frac{p-1}{2}", "(p − 1)/2"), true, "Oui : 2 × (*p* − 1)/2 = *p* − 1. Et c’est un entier, car *p* est impair."],
    [M("p-1", "p − 1"), false, "Tu obtiens *x* à la puissance 2(*p* − 1), pas *p* − 1.", "Par combien l’exposant de *x*² est-il déjà multiplié ?"],
    [M("p-2", "p − 2"), false, "Tu obtiens *x* à la puissance 2(*p* − 2). Les exposants se multiplient.", "Par combien l’exposant de *x*² est-il déjà multiplié ?"]]) } },
{ cle: "deux-exposants", beat: 5, scene: "copie", d: 1, sujet: "combiner deux exposants", set: { ...L0, L: ["*x*^{7} ≡ 1 [11], donc 11 ne divise pas *x*.", "Fermat : *x*^{10} ≡ 1 [11]", "!21 = 3 × 7 = 2 × 10 + 1", "!(*x*^{7})^{3} = *x*^{21} = (*x*^{10})^{2} × *x*", "!Donc 1 ≡ 1 × *x* : *x* ≡ 1 [11]."], n: 2, ti: "Deux puissances connues", su: "" },
  text: ["On connaît *x*^{7} et *x*^{10}. On veut *x* tout seul.", { t: "Quelle puissance de *x* calcules-tu de deux façons ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], apres: { html: "7 et 10 sont premiers entre eux. L’égalité 3 × 7 − 2 × 10 = 1 vient de Bézout : <b>elle fabrique l’exposant 1</b>." }, ...VF([
    ["*x*^{21}", true, "Oui : 21 = 3 × 7 et 21 = 2 × 10 + 1."],
    ["*x*^{17}", false, "17 = 7 + 10 : on trouve *x*^{17} ≡ 1, mais *x* reste caché.", "Quel exposant dépasse d’un seul un multiple de 10 ?"],
    ["*x*^{14}", false, "14 = 2 × 7 = 10 + 4 : on trouve *x*^{4} ≡ 1. *x* reste caché.", "Quel exposant dépasse d’un seul un multiple de 10 ?"]]) } },

/* ===== 6. deux modules ===== */
{ cle: "systeme", beat: 6, scene: "copie", d: 1, set: { ...L0, L: ["*x* ≡ 2 [5] et *x* ≡ 3 [7]", "*x* = 5*k* + 2, avec *k* ∈ ℤ.", "!5*k* + 2 ≡ 3 [7], donc 5*k* ≡ 1 [7].", "!3 × 5 = 15 ≡ 1 [7], donc *k* ≡ 3 [7].", "!*k* = 3 donne *x* = 5 × 3 + 2 = 17."], n: 2, ti: "Deux conditions sur *x*", su: "" }, ctl: "calc",
  text: ["La première condition donne *x* = 5*k* + 2. Porte-la dans la seconde.", { t: "Quelle est la plus petite solution positive ?", fort: true }] },
{ cle: "fondre", beat: 6, scene: "copie", d: 1, sujet: "passer de deux modules à un seul", set: { ...L0, L: ["*x* solution : *x* ≡ 17 [5] et *x* ≡ 17 [7].", "5 et 7 divisent *x* − 17.", "!5 ∧ 7 = 1, donc 35 divise *x* − 17.", "!Réciproquement, si *x* = 17 + 35*k*,", "!alors *x* ≡ 17 ≡ 2 [5] et *x* ≡ 17 ≡ 3 [7]."], n: 2, ti: "Toutes les solutions", su: "17 est une solution" },
  text: ["5 divise *x* − 17, et 7 divise *x* − 17.", { t: "Quel est le plus grand nombre qui divise *x* − 17 à coup sûr ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1800 }], apres: { tex: [["S=\\{17+35k\\ /\\ k\\in\\mathbb{Z}\\}", "S = {17 + 35k / k ∈ ℤ}"]], html: "Avec *m* ∧ *n* = 1, <b>deux congruences modulo *m* et modulo *n* en font une seule, modulo *mn*</b>." }, ...VF([
    ["35", true, "Oui : 5 ∧ 7 = 1, donc le produit 5 × 7 divise *x* − 17."],
    ["12", false, "Avec *x* = 52, *x* − 17 = 35 : 12 ne le divise pas.", "Teste *x* = 52, une autre solution."],
    ["70", false, "Avec *x* = 52, *x* − 17 = 35 : 70 ne le divise pas.", "Teste *x* = 52, une autre solution."]]) } },

/* ===== 7. au bac, exemple commenté ===== */
{ cle: "bac-geste", beat: 7, scene: "copie", d: 1, tag: TAG20, sujet: "le premier geste", set: { ...L0, L: ["(*x*, *y*) est une solution de (*D*).", "!Supposons que 13 divise *x*.", "!Alors 13 divise 7*x*^{3} − 13*y*, donc 5 : faux.", "!Donc 13 ne divise pas *x*.", "!Or 13 est premier, donc *x* ∧ 13 = 1."], n: 1, ti: "Question 1 a)", su: "" },
  html: () => enonce(E20, E20_1, `a) (0,5) Montrer que ${M("x", "x")} et ${M("13", "13")} sont premiers entre eux.`),
  text: ["Un vrai sujet, sans calculatrice.", { t: "Quel est le premier geste ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 2000 }], ...VF([
    ["Supposer que 13 divise *x*", true, "Oui : 13 est premier, c’est donc le contraire de *x* ∧ 13 = 1."],
    ["Supposer que *x* est premier", false, "« *x* et 13 premiers entre eux » ne dit pas que *x* est premier.", "13 est premier. Quand *x* et 13 ont-ils un diviseur commun autre que 1 ?"],
    ["Supposer que 13 divise *y*", false, "Cela ne dit rien de *x*.", "13 est premier. Quand *x* et 13 ont-ils un diviseur commun autre que 1 ?"]]) } },
{ cle: "bac-fermat", beat: 7, scene: "copie", d: 1, tag: TAG20, sujet: "les conditions, écrites", set: { ...L0, L: ["*x* ∧ 13 = 1, d’après 1 a).", "!13 est premier et ne divise pas *x*.", "!D’après le théorème de Fermat,", "!*x*^{12} ≡ 1 [13]."], n: 1, ti: "Question 1 b)", su: "" },
  html: () => enonce(E20, E20_1, `b) (0,5) En déduire que : ${nw(M("x^{12}\\equiv 1\\ [13]", "x puissance 12 ≡ 1 [13]"))}`),
  text: ["C’est le théorème de Fermat, avec 12 = 13 − 1.", { t: "Quelle phrase écris-tu avant de l’appliquer ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1500 }], ...VF([
    ["13 est premier, et *x* n’est pas un multiple de 13", true, "Oui : les deux conditions, dans une seule phrase. « 13 ne divise pas *x* » dit la même chose."],
    ["*x* est premier, et 13 n’est pas un multiple de *x*", false, "Les rôles sont échangés. C’est le module qui doit être premier.", "Dans *a*^{*p*−1} ≡ 1 [*p*], qui est *p* ? Qui est *a* ?"],
    ["13 est premier, et 12 n’est pas un multiple de 13", false, "C’est vrai, mais la condition porte sur *x*, pas sur l’exposant.", "Dans *a*^{*p*−1} ≡ 1 [*p*], qui est *p* ? Qui est *a* ?"]]) } },
{ cle: "bac-cube", beat: 7, scene: "copie", d: 1, tag: TAG20, set: { ...L0, L: ["7*x*^{3} − 13*y* = 5 et 13*y* ≡ 0 [13],", "donc 7*x*^{3} ≡ 5 [13].", "!2 × 7*x*^{3} ≡ 2 × 5 [13]", "!Or 14 ≡ 1 [13], donc *x*^{3} ≡ 10 [13]."], n: 2, ti: "Question 1 c)", su: "" }, ctl: "calc",
  html: () => enonce(E20, E20_1, `c) (1) Montrer que : ${nw(M("x^{3}\\equiv 10\\ [13]", "x³ ≡ 10 [13]"))}`),
  text: ["Modulo 13, le terme 13*y* disparaît. Il reste un 7 devant *x*^{3}.", { t: "Par quel entier, entre 1 et 12, multiplies-tu les deux côtés ?", fort: true }] },
{ cle: "bac-douze", beat: 7, scene: "copie", d: 1, tag: TAG20, sujet: "changer d’exposant", set: { ...L0, L: ["*x*^{3} ≡ 10 ≡ −3 [13]", "!(*x*^{3})^{4} ≡ (−3)^{4} [13]", "!*x*^{12} ≡ 81 ≡ 3 [13], car 81 = 13 × 6 + 3."], n: 1, ti: "Question 1 d)", su: "" },
  html: () => enonce(E20, E20_1, `d) (0,5) En déduire que : ${nw(M("x^{12}\\equiv 3\\ [13]", "x puissance 12 ≡ 3 [13]"))}`),
  text: ["Tu as *x*^{3} ≡ 10. Le sujet veut *x*^{12}.", { t: "Que fais-tu aux deux côtés ?", fort: true }],
  pari: { reveal: [{ p: { n: 3 }, d: 1300 }], apres: { html: "Remplacer 10 par −3 évite de calculer 10 000. Sans calculatrice, cherche toujours le plus petit nombre." }, ...VF([
    ["Je les élève à la puissance 4", true, "Oui : 3 × 4 = 12."],
    ["Je les élève à la puissance 9", false, "Tu obtiens *x* à la puissance 27 : les exposants se multiplient.", "Que vaut l’exposant de (*x*^{3})^{2} ?"],
    ["Je les multiplie tous les deux par 4", false, "Tu obtiens 4*x*^{3}, pas *x*^{12}.", "Que vaut l’exposant de (*x*^{3})^{2} ?"]]) } },
{ cle: "bac-conclure", beat: 7, scene: "copie", d: 1, tag: TAG20, sujet: "conclure par une contradiction", set: { ...L0, L: ["Si (*x*, *y*) est une solution de (*D*), alors", "*x*^{12} ≡ 1 [13] et *x*^{12} ≡ 3 [13].", "Donc 1 ≡ 3 [13].", "!C’est faux : 13 ne divise pas 3 − 1.", "!(*D*) n’admet donc pas de solution."], n: 3, ti: "Question 2", su: "" },
  html: () => enonce(E20, `2. (1) Déduire des questions précédentes, que l’équation ${D} n’admet pas de solution dans ${ZZ}`),
  text: ["Une seule puissance, deux valeurs : 1 et 3.", { t: "Pourquoi est-ce impossible ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1500 }], apres: { html: "Relis les cinq questions : <b>supposer une solution, Fermat, un calcul direct, contradiction.</b>" }, ...VF([
    ["Le module ne divise pas 3 − 1", true, "Oui : 1 ≡ 3 [13] voudrait dire que 13 divise 2."],
    ["L’exposant est un multiple de 3", false, "C’est vrai, mais 12 est l’exposant. Compare les deux valeurs.", "Que veut dire 1 ≡ 3 [13] ?"],
    ["1 n’est pas égal à 3", false, "Cela ne suffit pas : 1 n’est pas égal à 14, et pourtant 1 ≡ 14 [13].", "Que veut dire 1 ≡ 3 [13] ?"]]) } },

/* ===== 8. à toi ===== */
{ cle: "seul-premiers", beat: 8, scene: "copie", d: 1, tag: TAG21, sujet: "trouver l’impossibilité, seul", set: { ...L0, L: ["Supposons que 43 divise *x*.", "!Alors *x*^{41} ≡ 0, donc 0 ≡ 4 [43].", "!43 ne divise pas 4 : c’est faux.", "!43 est premier, donc *x* ∧ 43 = 1.", "!D’après Fermat, *x*^{42} ≡ 1 [43]."], n: 1, ti: "Partie II, question 1 a)", su: "" },
  html: () => enonce(E21_2, E21_21, `a) (0,5) Montrer que ${M("x", "x")} et ${M("43", "43")} sont premiers entre eux, en déduire que : ${nw(M("x^{42}\\equiv 1\\ [43]", "x puissance 42 ≡ 1 [43]"))}`),
  text: ["À toi de mener. Tu supposes que 43 divise *x*.", { t: "Quelle impossibilité trouves-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 2000 }], ...VF([
    ["43 diviserait 4", true, "Oui : 43 divise *x*, donc *x*^{41}, et *x*^{41} ≡ 4 [43]."],
    ["43 diviserait 41", false, "41 est l’exposant. Il ne dit rien sur ce que 43 divise.", "Que devient *x*^{41} modulo 43 ?"],
    ["43 diviserait 42", false, "42 est l’exposant de Fermat, qu’on ne peut pas encore utiliser.", "Que devient *x*^{41} modulo 43 ?"]]) } },
{ cle: "seul-lineaire", beat: 8, scene: "copie", d: 1, tag: TAG21, sujet: "relier deux puissances, seul", set: { ...L0, L: ["*x*^{41} ≡ 4 [43] et *x*^{42} ≡ 1 [43]", "!*x*^{42} = *x* × *x*^{41} ≡ 4*x* [43]", "!Donc 4*x* ≡ 1 [43].", "!On multiplie par 11 : 44*x* ≡ 11 [43].", "!Or 44 ≡ 1 [43], donc *x* ≡ 11 [43]."], n: 1, ti: "Partie II, question 1 b)", su: "" },
  html: () => enonce(E21_2, E21_21, `b) (0,5) Montrer que : ${nw(M("4x\\equiv 1\\ [43]", "4x ≡ 1 [43]"))}, en déduire que : ${nw(M("x\\equiv 11\\ [43]", "x ≡ 11 [43]"))}`),
  text: ["Tu connais *x*^{41} et *x*^{42} modulo 43.", { t: "Quelle ligne les relie ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 2000 }], ...VF([
    ["*x*^{42} = *x* × *x*^{41}", true, "Oui : un facteur *x* de plus. Donc *x*^{42} ≡ 4*x*. Et *x*^{42} ≡ 1, donc 4*x* ≡ 1."],
    ["*x*^{42} = *x* + *x*^{41}", false, "Augmenter l’exposant de 1, c’est multiplier par *x*, pas ajouter *x*.", "Combien de facteurs *x* dans *x*^{42} ?"],
    ["*x*^{42} = 42 × *x*", false, "42 est l’exposant, pas un facteur.", "Combien de facteurs *x* dans *x*^{42} ?"]]) } },
{ cle: "seul-ensemble", beat: 8, scene: "copie", d: 1, tag: TAG21, sujet: "la réciproque, seul", set: { ...L0, L: ["Si *x* est une solution, alors *x* ≡ 11 [43].", "Réciproquement, soit *x* ≡ 11 [43].", "!11 × 11^{41} = 11^{42} ≡ 1 ≡ 11 × 4 [43]", "!11 ∧ 43 = 1 : on simplifie, 11^{41} ≡ 4.", "!Donc *x*^{41} ≡ 11^{41} ≡ 4 [43]."], n: 2, ti: "Partie II, question 2", su: "" },
  html: () => enonce(E21_2, `2. (0,5) Donner l’ensemble des solutions dans ${Z} de l’équation ${F}`),
  text: ["Il reste à vérifier que 11^{41} ≡ 4 [43]. Pas question de calculer 11^{41}.", { t: "Quelle ligne de Fermat utilises-tu ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1800 }], apres: { tex: [["S=\\{11+43k\\ /\\ k\\in\\mathbb{Z}\\}", "S = {11 + 43k / k ∈ ℤ}"]] }, ...VF([
    ["11^{42} ≡ 1 [43]", true, "Oui : 11^{42} = 11 × 11^{41}. Or 11 × 4 = 44 ≡ 1 aussi. On simplifie par 11."],
    ["11^{43} ≡ 1 [43]", false, "L’exposant 43 rend 11, pas 1 : c’est la seconde forme.", "Quel exposant donne 1, quand le module est 43 ?"],
    ["43^{11} ≡ 1 [43]", false, "43 divise 43 : cette puissance est congrue à 0. Le module et le nombre du bas sont échangés.", "Quel nombre est élevé à une puissance, dans l’équation ?"]]) } },
{ cle: "seul-47", beat: 8, scene: "copie", d: 1, tag: TAG21, sujet: "le second module, seul", set: { ...L0, L: ["*x*^{41} ≡ 4 [43], donc *x* ≡ 11 [43] (partie II).", "*x*^{47} ≡ 10 [47]", "!47 est premier, donc *x*^{47} ≡ *x* [47].", "!Donc *x* ≡ 10 [47]."], n: 2, ti: "Partie III, question 1 a)", su: "" },
  html: () => enonce(E21_3, E21_31, `a) (0,5) Montrer que ${M("x", "x")} est solution du système ${M("(S')", "(S′)")} : ${M("\\begin{cases} x\\equiv 11\\ [43] \\\\ x\\equiv 10\\ [47] \\end{cases}", "x ≡ 11 [43] et x ≡ 10 [47]")}`),
  text: ["La première ligne vient de la partie II. Regarde l’exposant de la seconde.", { t: "Que donne Fermat, pour tout entier *x* ?", fort: true }],
  pari: { reveal: [{ p: { n: 4 }, d: 1400 }], apres: { html: "L’autre voie est juste aussi : 47 ne divise pas *x* (sinon 47 diviserait 10), donc *x*^{46} ≡ 1, puis *x*^{47} ≡ *x*." }, ...VF([
    ["*x*^{47} ≡ *x* [47]", true, "Oui : c’est la seconde forme, *a*^{*p*} ≡ *a* [*p*]. Elle n’a pas de condition sur *x*."],
    ["*x*^{46} ≡ 1 [47]", false, "Pas pour tout *x* : si 47 divise *x*, cette puissance est congrue à 0.", "Teste *x* = 47 dans chaque ligne."],
    ["*x*^{46} ≡ *x* [47]", false, "Il manque un facteur *x* : c’est l’exposant 47 qui rend *x*.", "Quand 47 ne divise pas *x*, que vaut *x*^{46} ?"]]) } },
{ cle: "seul-527", beat: 8, scene: "copie", d: 1, tag: TAG21, sujet: "réunir les deux modules, seul", set: { ...L0, L: ["*x* ≡ 11 [43] et *x* ≡ 10 [47]", "527 = 43 × 12 + 11 = 47 × 11 + 10", "!43 et 47 divisent donc *x* − 527.", "!43 ∧ 47 = 1, donc 43 × 47 divise *x* − 527.", "!43 × 47 = 2021 : *x* ≡ 527 [2021]."], n: 2, ti: "Partie III, question 1 b)", su: "" },
  html: () => enonce(E21_3, E21_31, `b) (0,5) En déduire que : ${nw(M("x\\equiv 527\\ [2021]", "x ≡ 527 [2021]"))} (On pourra utiliser la partie I)`),
  text: ["2021 = 43 × 47. Divise 527 par 43, puis par 47.", { t: "Que montres-tu d’abord ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1800 }], apres: { html: "La voie du sujet : *x* = 11 + 43*a* = 10 + 47*b* donne 47*b* − 43*a* = 1. C’est l’équation de la partie I, résolue dans la leçon précédente." }, ...VF([
    ["43 et 47 divisent *x* − 527", true, "Oui : 527 et *x* ont le même reste modulo 43, et le même modulo 47."],
    ["43 et 47 divisent 527", false, "527 = 43 × 12 + 11 : il reste 11.", "Quel nombre doit être un multiple de 2021 ?"],
    ["43 et 47 divisent *x*", false, "*x* ≡ 11 [43] : il reste 11.", "Quel nombre doit être un multiple de 2021 ?"]]) } },
{ cle: "seul-fin", beat: 8, scene: "copie", d: 1, tag: TAG21, sujet: "la réciproque du système, seul", set: { ...L0, L: ["Réciproquement, soit *x* = 527 + 2021*k*.", "Alors *x* ≡ 11 [43] et *x* ≡ 10 [47].", "!*x*^{41} ≡ 11^{41} ≡ 4 [43] (partie II)", "!*x*^{47} ≡ *x* ≡ 10 [47]", "!*x* est donc une solution de (*S*)."], n: 2, ti: "Partie III, question 2", su: "" },
  html: () => enonce(E21_3, `2. (0,5) Donner l’ensemble des solutions dans ${Z} du système ${SS}`),
  text: ["Reste à remettre *x* dans (*S*).", { t: "Que donne la première équation ?", fort: true }],
  pari: { reveal: [{ p: { n: 5 }, d: 1700 }], apres: { tex: [["S=\\{527+2021k\\ /\\ k\\in\\mathbb{Z}\\}", "S = {527 + 2021k / k ∈ ℤ}"]] }, ...VF([
    ["*x*^{41} ≡ 11^{41} [43]", true, "Oui. Et 11^{41} ≡ 4 [43] : tu l’as prouvé à la partie II."],
    ["*x*^{41} ≡ 41 × 11 [43]", false, "41 est l’exposant, pas un facteur.", "Remplace *x* par son reste modulo 43, sans toucher à l’exposant."],
    ["*x*^{41} ≡ 10^{41} [43]", false, "10 est le reste modulo 47. Modulo 43, le reste de *x* est 11.", "Remplace *x* par son reste modulo 43, sans toucher à l’exposant."]]) } },
{ cle: "bac-redige", beat: 8, scene: "copie", d: 1, tag: TAG17, sujet: "rédiger une preuve avec Fermat", set: { ...L0, L: ["2017 est premier : *p* ne divise pas *y*.", "!Donc *y*^{*p*−1} ≡ 1 [*p*] (Fermat).", "!Or *px* ≡ 0, donc 2017 ≡ 1 [*p*].", "!*p* divise 2016, et *p* ≥ 5 : *p* = 7."], n: 0, ti: "Exercice 3, question 1", su: "" },
  text: ["Une question neuve, à rédiger seul. On a trouvé, au a) : *p* < 2017."],
  html: () => enonce(`On admet que ${M("2017", "2017")} est un nombre premier, et que ${nw(M("2016=2^5\\,3^2\\,7", "2016 = 2⁵ 3² 7"))}`, `Soit ${P_} <b>un nombre premier supérieur ou égal à 5</b>`, `1. Soit le couple ${M("(x,y)", "(x, y)")} de ${NN} tel que : ${nw(M("px+y^{p-1}=2017", "px + y puissance (p − 1) = 2017"))}`,
    `b) (0,5) Montrer que : ${P_} ne divise pas ${M("y", "y")}`, `c) (0,75) Montrer que : ${nw(M("y^{p-1}\\equiv 1\\ [p]", "y puissance (p − 1) ≡ 1 [p]"))} et en déduire que ${P_} divise ${M("2016", "2016")}`, `d) (0,5) Montrer que : ${nw(M("p=7", "p = 7"))}`),
  redige: { sur: 1.75, p: { n: 4 }, consigne: "Prends une feuille. Rédige les trois questions, comme au bac. Ensuite, on compare.",
    indices: ["Pour b) : suppose le contraire, et regarde ce que *p* divise alors dans l’équation.", "Pour c) et d) : écris l’équation modulo *p*. Puis relis la décomposition donnée par le sujet."],
    lignes: [
      { t: `b) J’ai supposé que *p* divise *y*. Alors *p* divise ${M("y^{p-1}", "y puissance (p − 1)")} et *px*, donc *p* divise 2017.`, p: 0.25 },
      { t: "b) J’ai conclu : 2017 est premier et *p* ≥ 5, donc *p* = 2017. Impossible, car *p* < 2017. Donc *p* ne divise pas *y*.", p: 0.25 },
      { t: `c) J’ai écrit les deux conditions, *p* est premier et *p* ne divise pas *y*, puis le théorème de Fermat : ${nw(M("y^{p-1}\\equiv 1\\ [p]", "y puissance (p − 1) ≡ 1 [p]"))}.`, p: 0.25 },
      { t: `c) J’ai écrit *px* ≡ 0 [*p*], donc ${nw(M("2017\\equiv y^{p-1}\\equiv 1\\ [p]", "2017 ≡ y puissance (p − 1) ≡ 1 [p]"))}. Donc *p* divise 2017 − 1 = 2016.`, p: 0.5 },
      { t: "d) J’ai écrit : *p* est premier et divise 2^{5} × 3² × 7, donc *p* est 2, 3 ou 7. Or *p* ≥ 5, donc *p* = 7.", p: 0.5 }],
    note: "Le sujet compte 0,5 point pour b), 0,75 pour c) et 0,5 pour d). Le partage ligne par ligne est le nôtre." } },

/* ===== 9. bilan ===== */
{ cle: "fin", beat: 9, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Un nombre premier ne se partage pas entre deux facteurs.", { t: "Tout vient de là : Fermat, et les preuves du bac.", fort: true }], html: () => finHTML() },
];

/* ---------- les calculs à taper : la valeur, la ligne qui paraît, les erreurs reconnues ---------- */
const CALC = {
  savoir: { nom: "reste", val: V.deux5, p: { n: 3 }, bon: "2^{5} = 32 = 7 × 4 + 4. Autre chemin : 2^{3} = 8 ≡ 1, donc 2^{5} ≡ 2² ≡ 4 [7].",
    pieges: [[3, "Tu as peut-être calculé 2 × 5 = 10. Un exposant n’est pas un facteur : 2^{5} = 2 × 2 × 2 × 2 × 2."], [1, "2^{3} ≡ 1 [7]. Il reste encore deux facteurs 2."], [32, "32 est la valeur de 2^{5}. Il reste à la diviser par 7."]], sinon: "Calcule 2 × 2 × 2 × 2 × 2, puis divise par 7." },
  test: { nom: "dernier essai", val: V.test, p: { n: 4 }, bon: "Si 211 avait un diviseur autre que 1 et 211, le plus petit serait premier, et son carré ne dépasserait pas 211. Or 17² = 289. <b>On essaie *p* tant que *p*² ≤ *n*.</b>",
    pieges: [[17, "17² = 289 dépasse 211. Si 17 divisait 211, l’autre facteur serait plus petit que 17. Un de tes essais aurait déjà trouvé un diviseur."], [14, "14² = 196 ≤ 211, c’est vrai. Mais 14 n’est pas premier."], [11, "11² = 121 ≤ 211 : il y a encore un nombre premier à essayer."], [199, "C’est le dernier nombre premier avant 211. Mais si 211 = *ab*, le plus petit facteur vérifie *a*² ≤ 211."], [211, "Si 211 = *ab*, le plus petit facteur vérifie *a*² ≤ 211. On s’arrête bien avant."]], sinon: "Cherche le plus grand nombre premier dont le carré ne dépasse pas 211." },
  decomposer: { nom: "exposant de 2", val: V.exp2, p: { n: 5 }, bon: "504 = 2^{3} × 3^{2} × 7. Tout entier plus grand que 1 se décompose ainsi, <b>d’une seule façon</b> à l’ordre près. C’est le théorème fondamental de l’arithmétique, qu’on admet.",
    pieges: [[8, "8 = 2^{3} est la puissance de 2. On demande l’exposant."], [2, "Tu t’es arrêté trop tôt : 126 est encore pair."], [4, "63 est impair : on ne peut plus diviser par 2."]], sinon: "504 = 2 × 252. Continue tant que le quotient est pair, et compte les 2." },
  compter: { nom: "Nombre de diviseurs", val: V.nb, p: { n: 4 }, bon: "4 choix pour *a*, 3 pour *b*, 2 pour *c* : 4 × 3 × 2 = 24. <b>On ajoute 1 à chaque exposant, puis on multiplie.</b>",
    pieges: [[6, "Tu as fait 3 × 2 × 1. L’exposant 0 compte aussi : *a* peut valoir 0, 1, 2 ou 3."], [9, "Tu as ajouté 4 + 3 + 2. Pour chaque *a*, tous les *b* sont possibles : on multiplie."], [23, "Il en manque un : 1 et 504 comptent tous les deux."], [22, "1 et 504 comptent aussi."]], sinon: "*a* va de 0 à 3 : 4 choix. Compte de même pour *b* et *c*, puis multiplie." },
  pgcd: { nom: "504 ∧ 540", val: V.pgcd, p: { n: 3 }, bon: "Les deux ont au moins deux 2 et deux 3. Le 7 et le 5 ne sont pas communs.",
    pieges: [[216, "216 = 2^{3} × 3^{3}. Mais 540 n’a que deux 2, et 504 n’a que deux 3."], [7560, "C’est un multiple commun. Un diviseur commun ne dépasse pas 504."], [6, "6 divise bien les deux, mais chacun a au moins deux 2 et deux 3."], [12, "12 divise bien les deux, mais ils ont encore un 3 en commun."], [18, "18 divise bien les deux, mais ils ont encore un 2 en commun."]], sinon: "Combien de 2 les deux nombres possèdent-ils ? Combien de 3 ? Multiplie." },
  restes: { nom: "reste suivant", val: V.reste, p: { f: 6, k: 6, n: 6 }, bon: "120 = 13 × 9 + 3. On continue : 4, puis 1, et tout recommence, après 6 chiffres. <b>Après *k* chiffres, le reste est 10^{*k*} modulo 13.</b>",
    pieges: [[120, "120 est le bon produit. Il reste à le réduire modulo 13."], [9, "9 est le quotient, donc le chiffre qu’on écrit. On cherche le reste."], [4, "4 vient un pas plus loin."], [1, "Le tour n’est pas encore fini."]], sinon: "Multiplie 12 par 10, puis divise par 13. Quel est le reste ?" },
  reduire: { nom: "reste", val: V.reduire, p: { f: 12, k: 16, z: 1, n: 5 }, film: [[{ f: 12, k: 12 }, 7000], [{ n: 3 }, 1800], [{ z: 1 }, 500], [{ k: 16 }, 2600], [{ n: 5 }, 1200]], bon: "Fermat : 2^{12} ≡ 1 [13]. Donc 2^{100} = (2^{12})^{8} × 2^{4} ≡ 16 ≡ 3 [13]. <b>Quand *p* ne divise pas *a*, l’exposant de *a* se réduit modulo *p* − 1.</b>",
    pieges: [[1, "2^{12} ≡ 1, mais 100 n’est pas un multiple de 12. Il reste des pas à faire."], [5, "Tu as peut-être divisé 100 par 13. Le pion fait un tour en 12 pas, pas en 13."], [16, "16 est juste, mais ce n’est pas un reste : 16 est plus grand que 13."], [4, "4 est le nombre de pas qui restent. Fais-les : 1, 2, 4…"]], sinon: "Fermat dit au bout de combien de pas le pion revient à 1. Combien de pas restent après les tours complets ?" },
  aucune: { nom: "*x*^{6} modulo 7", val: V.aucune, p: { n: 5 }, bon: "*x*^{6} = (*x*²)^{3} ≡ 3^{3} = 27 ≡ 6 [7]. Or Fermat donnait 1. <b>Une puissance, deux valeurs : il n’y a aucune solution.</b>",
    pieges: [[1, "C’est la valeur que donne Fermat. Calcule-la autrement, à partir de *x*² ≡ 3."], [27, "27 est juste. Réduis-le modulo 7."], [2, "Tu as calculé 3² : c’est *x*^{4}. Combien de *x*² dans *x*^{6} ?"], [3, "3 est la valeur de *x*². Combien de *x*² dans *x*^{6} ?"], [-1, "−1 ≡ 6 [7], c’est juste. Écris-le entre 0 et 6."]], sinon: "*x*^{6} = *x*² × *x*² × *x*². Remplace chaque *x*² par 3, puis réduis modulo 7." },
  systeme: { nom: "*x*", val: V.systeme, p: { n: 5 }, bon: "17 = 5 × 3 + 2 et 17 = 7 × 2 + 3. Les deux conditions sont remplies.",
    pieges: [[3, "Si tu as trouvé *k* = 3, il reste à calculer *x* = 5*k* + 2."], [12, "12 ≡ 2 [5], mais 12 ≡ 5 [7]."], [10, "10 ≡ 3 [7], mais 10 ≡ 0 [5]."], [52, "52 convient. Mais il y a une solution plus petite."], [-18, "−18 convient. Mais on cherche une solution positive."]], sinon: "5*k* + 2 ≡ 3 [7], donc 5*k* ≡ 1 [7]. Trouve *k*, puis *x* = 5*k* + 2." },
  "bac-cube": { nom: "entier", val: V.inv7, p: { n: 4 }, bon: "2 × 7 = 14 ≡ 1 [13] : 2 est l’[[inverse-modulo|inverse]] de 7 modulo 13. Il reste *x*^{3} ≡ 10 [13].",
    pieges: [[7, "7 × 7 = 49 ≡ 10 [13] : il reste un facteur devant *x*^{3}."], [14, "14 est le produit 2 × 7. Par quoi as-tu multiplié 7 ?"], [11, "7 × 11 = 77 ≡ −1 [13]. Le signe est à revoir."], [10, "10 est la valeur de *x*^{3} à la fin. On cherche le nombre qui transforme 7 en 1."]], sinon: "Cherche *u* tel que 7*u* ≡ 1 [13]. Essaie *u* = 1, 2, 3…" },
};
STEPS.forEach((st) => { if (st.ctl === "calc") { st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); st.needLabel = "Calcule d’abord"; st.etats = [{ p: CALC[st.cle].p }]; } });

/* ---------- les mots ---------- */
const mots = {
  "nombre-premier": { t: "nombre premier", d: "Un entier naturel qui a exactement deux diviseurs positifs : 1 et lui-même. 2, 3, 5, 7, 11 sont premiers. 1 ne l’est pas." },
  ppcm: { t: "PPCM", d: "Le plus petit multiple commun, strictement positif, de deux entiers non nuls. On prend tous les facteurs premiers, avec le plus grand exposant." },
  "premiers-entre-eux": { t: "premiers entre eux", d: "Deux entiers dont le seul diviseur positif commun est 1 : *a* ∧ *b* = 1. Ils n’ont pas besoin d’être premiers : 8 et 9 sont premiers entre eux." },
  congruence: { t: "congruence", d: "*a* ≡ *b* [*n*] : *a* et *b* ont le même reste dans la division par *n*. Autrement dit, *n* divise *a* − *b*." },
  gauss: { t: "Gauss", d: "Si *a* divise *bc* et si *a* ∧ *b* = 1, alors *a* divise *c*. Les deux hypothèses s’écrivent sur la copie." },
  "inverse-modulo": { t: "inverse modulo n", d: "Un entier *u* avec *au* ≡ 1 [*n*]. Il existe si et seulement si *a* ∧ *n* = 1. Multiplier par *u* défait la multiplication par *a*." },
  fermat: { t: "Fermat", d: "Si *p* est premier et ne divise pas *a*, alors *a*^{*p*−1} ≡ 1 [*p*]. Seconde forme : si *p* est premier, *a*^{*p*} ≡ *a* [*p*] pour tout entier *a*." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["test", "cinq-essais"], "un test de nombre premier arrêté trop tôt, ou trop tard", "l’exercice 1"],
  [["decomposer", "diviseur", "compter", "pgcd", "ppcm"], "les exposants mal lus dans une décomposition", "l’exercice 2"],
  [["savoir", "restes", "reduire", "rappel"], "une grande puissance mal réduite", "l’exercice 3"],
  [["premiers-entre-eux", "fermat", "forme-p", "bac-fermat", "seul-47"], "Fermat sans ses conditions", "l’exercice 4"],
  [["deux-diviseurs", "deux-preuve", "systeme", "fondre", "seul-527"], "deux modules mal réunis", "l’exercice 5"],
  [["aucune", "bac-douze", "bac-conclure", "bac-geste", "supposer"], "la preuve qu’il n’y a pas de solution", "l’exercice 6"],
  [["carre", "racine-un"], "le « ou » oublié quand un premier divise un produit", "l’exercice 7"],
  [["seul-premiers", "seul-lineaire", "seul-ensemble", "seul-fin", "bac-cube", "simplifier"], "l’équation du bac, du premier geste à la réciproque", "l’exercice 8"],
  [["premier-produit", "sans-doublon", "produit", "preuve-generale", "moitie", "litteral", "deux-exposants", "retour-periode"], "les preuves où *p* est une lettre", "l’exercice 9"],
];
// une question ratée au premier essai ; un calcul raté, ou dont on a demandé la réponse
const manque = (c) => (CALC[c] ? !!(S.calc[c] && (S.calc[c].essais || S.calc[c].vu)) : ctx.juste(c) === false);
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("motif") != null) paris.push(ctx.rep("motif") === 0 ? "tu avais trouvé les 5 chiffres de 1 ÷ 41" : "les 5 chiffres de 1 ÷ 41 t’ont surpris");
  if (ctx.rep("melange") != null) paris.push(ctx.rep("melange") === 0 ? "tu avais vu que les six pions gardent les mêmes cases" : "les six pions, sur les mêmes cases, t’ont surpris");
  const rate = PIEGES.filter(([k]) => k.some(manque)).map(([, p, e]) => `<li>Un piège, ${p} : ${e}.</li>`).join("");
  return ty(ital(`<p class="af-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="af-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="af-res">Dans les exercices, les nombres changent à chaque fois.</p><a class="lien-exos" href="/pilote/arithmetique-fermat/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Une dernière question</div><p>2017 est premier, et 2016 = 2017 − 1. Le motif de 1 ÷ 2017 peut-il avoir 1000 chiffres ? Non : 1000 ne divise pas 2016. Tu le sais sans poser la division.</p></div>`
    + `<div class="next"><div class="pari-k">Les sujets d’arithmétique</div><p>Tu as maintenant les deux leçons du chapitre. Les sujets des autres années sont dans la partie « S’entraîner ».</p></div></details>`));
}

/* ---------- contrôle : une réponse à taper (repris de arithmetique-bezout-moteur.js) ---------- */
const moins = (v) => String(v).replace("-", "−");
const BASES = {}; // l'état de base d'une étape à calculer, avant la réponse
const poser = (st, plus) => { const b = BASES[st.cle] || (BASES[st.cle] = { ...st.base }); Object.assign(st.base, b, plus); Object.assign(st.pre, b, plus); };
const CTL = {
  // l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
  calc: { html: (st) => { const C = CALC[st.cle]; return ty(ital(`<div class="ctl"><label class="saisie"><span>${C.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false"></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite" hidden></p>`)); },
    init(st) {
      const C = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), sc = scenes[st.scene];
      const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb");
      const dire = (h) => { fb.hidden = false; fb.innerHTML = ctx.html(ital(h)); ctx.renderMath(fb); };
      const fini = () => { inp.disabled = true; [ok, voir].forEach((b) => { b.disabled = b.hidden = true; }); ctx.majNav(); };
      poser(st, c.ok ? C.p : {});
      if (c.ok) { Object.assign(sc.p, st.base); sc.render(); inp.value = c.val; dire(C.bon); fini(); } // reprise après rechargement : la scène aussi
      const gagne = () => { poser(st, C.p); ctx.memoriser(); fini(); ctx.stop(); if (C.film) { (async () => { for (const [p, d] of C.film) { if (!inp.isConnected) return; await ctx.tween(sc, p, d); } })(); return; } ctx.tween(sc, { ...st.base }, C.p.f ? 4200 : 400 + 450 * Math.abs(C.p.n - BASES[st.cle].n)); };
      inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
      const tester = () => {
        const v = lireNombre(inp.value);
        if (!Number.isInteger(v)) { dire("Écris seulement un nombre entier."); return; }
        if (proche(v, C.val, { abs: 0.001 })) { c.ok = true; c.val = inp.value.trim(); dire(`<b>Oui.</b> ${C.bon}`); gagne(); $("#next").focus({ preventScroll: true }); }
        else { c.essais++; ctx.memoriser(); const p = C.pieges.find(([x]) => proche(v, x, { abs: 0.001 })); dire(`<b>Pas tout à fait.</b> ${p ? p[1] : C.sinon}`); }
        ctx.voir(fb);
      };
      ok.addEventListener("click", tester);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
      voir.addEventListener("click", () => { c.ok = c.vu = true; c.val = moins(C.val); inp.value = c.val; dire(C.bon); gagne(); ctx.voir(fb); $("#next").focus({ preventScroll: true }); });
    } },
};

ital(STEPS); ital(mots);
return { BEATS, STEPS, CTL, mots, autrement: ital({ ...AUTREMENT }),
  etat: () => ({ calc: S.calc }),
  retablir(o) { S.calc = o.calc && typeof o.calc === "object" ? o.calc : {}; },
  reset() { neuf(); STEPS.forEach((st) => { if (st.ctl === "calc") poser(st, {}); }); },
  plain: (s) => s.replace(/≡/g, " est congru à ").replace(/∧/g, " PGCD ").replace(/×/g, " fois ").replace(/≤/g, " inférieur ou égal à ") };
});
}
