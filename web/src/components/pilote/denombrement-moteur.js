/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Compter un tirage » : le dénombrement et la probabilité par comptage (maths, 2ᵉ Bac, toutes les filières), format v3.
 * Leçon 1 sur 4 des probabilités. Plan d'auteur : docs/refonte/specs/denombrement.md. Les sujets cités, mot pour mot :
 * docs/sujets/maths/denombrement.md et, pour 2024 rattrapage, docs/sujets/_incoming/maths-probabilites-espace-2010-2025.md.
 *
 * Huit parties : les pompons (l'énigme), ce qu'il faut savoir, une grille pour compter (la figure-clé : une grille, trois
 * comptes), de deux à trois, la probabilité comme part de la grille, lire l'énoncé, le bac, le bilan.
 * Les scènes : denombrement-scenes-{a,b}.js ; les comptes (formule et énumération) : denombrement-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./denombrement-autrement";
import { V, FILS, comb, ent, simp, outilsDn } from "./denombrement-outils";
import { scenesA, avecRouges } from "./denombrement-scenes-a";
import { scenesB } from "./denombrement-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsDn(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);

/* ---------- les formules ---------- */
const M = (tex, alt) => `<span class="m" data-tex="${tex}">${alt}</span>`;
const Ct = (n, p) => `C_{${n}}^{${p}}`, At = (n, p) => `A_{${n}}^{${p}}`;
const C = (n, p) => M(Ct(n, p), `C(${n},${p})`), A = (n, p) => M(At(n, p), `A(${n},${p})`);
const F = (a, b) => M(`\\dfrac{${a}}{${b}}`, `${a}/${b}`);
const fs = (a, b) => simp(a, b).join("/"); // une fraction simplifiée, dans une phrase
const FS = (a, b) => F(...simp(a, b));

/* ---------- relier : quatre phrases, cinq listes ---------- */
const LISTES = ["{0}", "{1}", "{2}", "{0 ; 1}", "{2 ; 3}"];
const PHRASES = [["exactement deux rouges", "{2}"], ["au moins deux rouges", "{2 ; 3}"], ["au plus une rouge", "{0 ; 1}"], ["aucune rouge", "{0}"]];
const FAUX = [
  { "{2 ; 3}": "« Exactement deux » : trois rouges, c’est trop.", "{0}": "Zéro rouge, ce n’est pas deux.", "{1}": "Une rouge, ce n’est pas deux.", "{0 ; 1}": "Il en faut deux, ni plus ni moins." },
  { "{2}": "Avec trois rouges, a-t-on au moins deux rouges ?", "{0 ; 1}": "« Au moins deux » : deux est le minimum.", "{0}": "« Au moins deux » : deux est le minimum.", "{1}": "Une rouge ne suffit pas : deux est le minimum." },
  { "{1}": "Zéro rouge dépasse-t-il une rouge ?", "{2 ; 3}": "« Au plus une » : une est le maximum.", "{0}": "Une seule rouge, est-ce encore permis ?", "{2}": "Deux dépasse une." },
  { "{0 ; 1}": "« Aucune » : même une seule, c’est trop.", "{1}": "« Aucune » : même une seule, c’est trop.", "{2}": "« Aucune » : pas une seule rouge.", "{2 ; 3}": "« Aucune » : pas une seule rouge." },
];
const neuf = () => { S.tr = { n: 0, ko: [] }; S.co = [null, null]; };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Les pompons de Marrakech", court: "Pompons" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Une grille pour compter", court: "Grille" }, { name: "De deux à trois", court: "Trois" },
  { name: "Une part de la grille", court: "Part" }, { name: "Lire l’énoncé", court: "Énoncé" }, { name: "Au bac : à toi", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const G0 = { lab: "fils", fill: 25, diag: 0, pli: 0, gx: 255, sel: "", ev: [], evo: 0, k: "", ko: 0, ti: "Premier choix : la ligne", su: "Second choix : la colonne" };
const P0 = { ...G0, lab: "boules", diag: 1, pli: 1, ti: "Trois rouges, deux blanches", su: "R : rouge, B : blanche. Deux boules tirées ensemble" };
const U0 = { s: [], so: 0, l: [], n: 0, res: 0, su: "" };
const L0 = { suites: 0, tri: 0, un: 0, lit: 0, tout: 0, fin: 0, k: "", ko: 0, ti: "Des listes de trois fils, sans répétition", su: "" };
const T0 = { nl: 0, enc: 0, dv: 0, su: "" };
const cite = (...L) => `<blockquote class="dn-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const TAG19 = "Sciences expérimentales, 2019 normale", TAG24R = "Sciences expérimentales, 2024 rattrapage";
const E19 = "Une urne contient dix boules : trois boules vertes, six boules rouges et une boule noire indiscernables au toucher. On tire au hasard et simultanément trois boules de l’urne.";
const E24R = "Une urne contient huit boules : quatre boules blanches, trois boules noires et une boule verte. Toutes les boules sont indiscernables au toucher. On tire au hasard successivement et sans remise trois boules de l’urne.";
const enonce = (t) => ty(`<p class="dn-src">Le sujet :</p>${cite(t)}`);

const STEPS = [

/* ===== 0. les pompons ===== */
{ cle: "pompons", beat: 0, scene: "urne", tag: "Marrakech, vers 1200", set: { ...U0, u: "bobines", ti: "Dix bobines de couleurs différentes", su: "Un pompon mêle trois couleurs : ici, la 2, la 5 et la 9" },
  text: ["À Marrakech, le mathématicien Ibn Mun’im se pose une question de pompons.", "Il a des fils de dix couleurs. Chaque pompon en mêle trois différentes.", { t: "Combien de pompons différents peut-on faire ?", fort: true }],
  pari: { tranche: "retour", apres: { html: "Au bac, compter sert à calculer une probabilité. On commence par là." }, ...BET([
    ["30", "Garde ton idée. On la testera sur un cas plus petit."],
    [ent(V.pompons), "Garde ton idée. On la testera sur un cas plus petit.", 1],
    [ent(V.fils10), "Garde ton idée. On la testera sur un cas plus petit."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "urne", sujet: "une probabilité simple", set: { ...U0, u: "cinq", ti: "B : blanche, R : rouge" },
  text: ["Une urne contient trois boules blanches et deux rouges, [[indiscernables]] au toucher.", "On en tire une au hasard.", { t: "Quelle est la probabilité de tirer une rouge ?", fort: true }],
  pari: { reveal: [{ p: { s: [3, 4], so: 1 }, d: 500 }], apres: { tex: [["p(A)=\\dfrac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}", "p(A) = nombre de cas favorables / nombre de cas possibles"]], html: "Ici, A est « tirer une rouge ». La formule est vraie quand tous les cas ont la même chance : on dit qu’il y a [[equiprobabilite|équiprobabilité]]. Reste à savoir les compter." }, ...VF([
    [F(2, 5), true, "Oui : cinq boules ont la même chance, et deux sont rouges."],
    [F(1, 2), false, "Il y a deux couleurs, mais pas autant de boules de chaque. Ce sont les boules qui ont la même chance.", "Combien de boules différentes peuvent sortir ?"],
    [F(2, 3), false, "Tu as comparé les rouges aux blanches. On compare les rouges à toutes les boules.", "Combien y a-t-il de cas possibles en tout ?"]]) } },

/* ===== 2. une grille pour compter ===== */
{ cle: "remise", beat: 2, scene: "grille", sujet: "deux choix qui se suivent", set: { ...G0, fill: 5 },
  text: ["Des pompons plus petits, pour tout dessiner : deux fils, et cinq couleurs (rouge, orange, vert, jaune, noir). Un premier fil donne la ligne, un second la colonne.", "On note les deux dans l’ordre. La même couleur peut resservir.", { t: "Combien de cases aura la grille entière ?", fort: true }],
  pari: { reveal: [{ p: { fill: 25 }, d: 2600 }, { p: { k: `5 × 5 = ${V.pleine}`, ko: 1 }, d: 500 }], apres: { html: "Deux choix qui se suivent : on <b>multiplie</b>." }, ...VF([
    [ent(V.pleine), true, "Oui : cinq lignes de cinq cases. Pour chaque premier fil, il y a cinq seconds fils."],
    ["10", false, "Tu as ajouté 5 et 5. Mais chaque premier fil ouvre à lui seul cinq cases.", "La ligne R a cinq cases. Et la ligne O ?"],
    ["9", false, "Tu as ajouté une case par ligne restante. Chaque ligne en a cinq.", "La ligne R a cinq cases. Et la ligne O ?"]]) } },
{ cle: "sans-remise", beat: 2, scene: "grille", sujet: "deux choix, sans remise", set: { ...G0 },
  text: ["Même jeu, mais une couleur prise n’est pas remise.", { t: "Combien de cases restent possibles ?", fort: true }],
  pari: { reveal: [{ p: { diag: 1 }, d: 1500 }, { p: { k: `5 × 4 = ${V.sansDiag}`, ko: 1 }, d: 500 }], apres: { html: "Cinq choix, puis <b>quatre</b>." }, ...VF([
    [ent(V.sansDiag), true, "Oui : la diagonale s’en va, RR, OO, VV, JJ et NN."],
    [ent(V.pleine), false, "La case RR demande deux fois le fil rouge. Il n’est plus là au second choix.", "La case RR est-elle encore possible ?"],
    ["24", false, "Tu as retiré une seule case. Il y en a une par ligne.", "Que se passe-t-il dans la ligne O ?"]]) } },
{ cle: "ordre", beat: 2, scene: "grille", ctl: "couple", set: { ...G0, diag: 1, gx: 90, k: "", ti: "Les cases sans répétition", su: "Ligne : premier fil. Colonne : second fil" }, html: () => coupleHTML(),
  text: [`Chacune de ces ${V.sansDiag} cases donne deux fils. On les noue : cela fait un pompon.`, "Choisis quelques cases, et regarde les pompons.", { t: "Combien de pompons <b>différents</b> obtient-on en tout ?", fort: true }],
  pari: { reveal: [{ p: { sel: "" }, d: 1 }, { p: { pli: 1 }, d: 4200 }, { p: { k: `${V.sansDiag} / 2 = ${V.pliee}`, ko: 1 }, d: 500 }], apres: { html: "Un pompon n’a ni premier ni second fil : l’ordre ne compte plus." }, ...BET([
    [ent(V.sansDiag), "RO et OR donnent le même pompon : chaque pompon est compté deux fois."],
    [ent(V.pliee), "Oui : chaque pompon occupe deux cases. Il y en a deux fois moins que de cases.", 1],
    ["15", "15, c’est avec les pompons d’une seule couleur. La diagonale est déjà partie."]]) } },
{ cle: "simultane", beat: 2, scene: "trois", sujet: "le mot « simultanément »", set: { vue: "trois", mo: 0, evo: 0, ti: "Les trois grilles", su: "" },
  text: ["Au bac, les fils sont des boules dans une urne.", "Le sujet écrit : « On tire simultanément deux boules ». C’est une poignée.", { t: "Quelle grille montre chaque poignée une seule fois ?", fort: true }],
  pari: { reveal: [{ p: { mo: 1 }, d: 700 }], apres: { html: "Trois mots à repérer dans un énoncé : <b>avec remise</b>, <b>sans remise</b>, <b>simultanément</b>. Chacun a sa grille." }, ...VF([
    ["La grille repliée", true, "Oui : prises ensemble, les boules sont différentes et n’ont pas d’ordre."],
    ["La grille sans diagonale", false, "Elle montre RO et OR : la même poignée, deux fois.", "Dans une poignée, laquelle des deux boules est la première ?"],
    ["La grille pleine", false, "Elle contient RR : la même boule prise deux fois.", "Peut-on tenir deux fois la même boule ?"]]) } },
{ cle: "puissance", beat: 2, scene: "places", sujet: "trois choix, avec remise", set: { j: "fils", co: 0, od: 0, ti: "Trois fils, l’un après l’autre", su: "" },
  text: ["Trois fils maintenant, au lieu de deux.", "On les note dans l’ordre. Une couleur prise peut resservir.", { t: "Combien de listes de trois fils ?", fort: true }],
  pari: { reveal: [{ p: { co: 1 }, d: 1200 }], apres: { tex: [["n^{p}", "n puissance p"]], html: "C’est le nombre de tirages successifs <b>avec remise</b> : <i>p</i> tirages parmi <i>n</i> objets. Une telle liste s’appelle une [[p-liste]]." }, ...VF([
    [ent(V.listesR), true, "Oui : 5 × 5 × 5, qu’on écrit 5³. Le nombre de choix en bas, le nombre de fois en haut."],
    ["243", false, "C’est 3⁵ : cinq fils, avec trois couleurs.", "Combien de choix pour le premier fil ?"],
    ["15", false, "C’est 5 × 3. Mais chaque début de deux fils ouvre cinq suites.", `Il y avait ${V.pleine} listes de deux fils. Et ensuite ?`]]) } },

/* ===== 3. de deux à trois ===== */
{ cle: "trois-fils", beat: 3, scene: "listes", sujet: "trois choix, sans remise", set: { ...L0, suites: 1, su: "Celles qui commencent par rouge, puis orange" },
  text: ["Trois fils encore, mais une couleur prise ne ressert plus.", `Il y avait ${V.sansDiag} débuts possibles.`, { t: "Combien de listes de trois fils ?", fort: true }],
  pari: { reveal: [{ p: { fin: 1 }, d: 700 }], apres: { tex: [[`${At(5, 3)}=5\\times4\\times3=${V.listes}`, `A(5,3) = 5 × 4 × 3 = ${V.listes}`]], html: `On part de 5, et on écrit 3 facteurs qui descendent de 1 en 1. ${A(5, 3)} se lit « [[arrangement|arrangements]] de 3 parmi 5 ». Le 3 n’est pas une puissance.` }, ...VF([
    [ent(V.listes), true, "Oui : 5 × 4 × 3. Après deux fils posés, il reste trois couleurs."],
    ["23", false, `Tu as ajouté 3 à ${V.sansDiag}. Chacun des ${V.sansDiag} débuts a trois suites.`, "RO a trois suites. Et RV ?"],
    ["100", false, "Tu as laissé cinq choix pour le troisième fil. Deux couleurs sont déjà prises.", "Que peut-on mettre après RO ?"]]) } },
{ cle: "paquets", beat: 3, scene: "listes", set: { ...L0, un: 1, su: `Les ${V.listes} listes, ROV en tête` },
  text: ["On noue un pompon rouge, orange et vert.", `Parmi les ${V.listes} listes, ROV le donne.`, { t: "Combien de listes donnent ce même pompon, en tout ?", fort: true }],
  pari: { reveal: [{ p: { lit: 1 }, d: 1200 }, { p: { tri: 1 }, d: 1800 }], apres: { tex: [[`3\\times2\\times1=${V.ordres}`, `3 × 2 × 1 = ${V.ordres}`]], html: "ROV, RVO, ORV, OVR, VRO, VOR. Ce produit se note 3! et se lit « [[factorielle]] 3 »." }, ...BET([
    ["2 listes", "C’était vrai avec deux fils. Avec trois, il y a plus de façons de les ranger."],
    ["3 listes", "Une par couleur en tête. Mais chaque tête laisse encore deux ordres pour les autres."],
    ["6 listes", "Oui : trois choix pour le premier, deux pour le deuxième, un pour le dernier.", 1]]) } },
{ cle: "diviser", beat: 3, scene: "listes", sujet: "diviser par le nombre d’ordres", set: { ...L0, un: 1, lit: 1, tri: 1, su: "Une colonne : les listes d’un même pompon" },
  text: [`On a ${V.listes} listes de trois fils. On cherche le nombre de pompons.`, { t: "Quelle ligne écris-tu ?", fort: true }],
  pari: { reveal: [{ p: { tout: 1, k: `${V.listes} listes, ${V.paquets} pompons` }, d: 2600 }, { p: { ko: 1 }, d: 400 }], apres: { tex: [[`${Ct(5, 3)}=\\dfrac{${At(5, 3)}}{3!}=\\dfrac{${V.listes}}{${V.ordres}}=${V.paquets}`, `C(5,3) = ${V.listes}/${V.ordres} = ${V.paquets}`]], html: `${C(5, 3)} se lit « combinaisons de 3 parmi 5 » : on choisit 3 objets parmi 5, sans ordre. C’est une [[combinaison]]. En général, on divise ${M("A_n^p", "A(n,p)")} par <i>p</i>!.` }, ...VF([
    [`${V.listes} ÷ ${V.ordres}`, true, "Oui : chaque pompon occupe six listes. Autant de pompons que de paquets de six."],
    [`${V.listes} × ${V.ordres}`, false, "Il y aurait plus de pompons que de listes. Or chaque pompon en occupe plusieurs.", "Y a-t-il plus de listes, ou plus de pompons ?"],
    [`${V.listes} − ${V.ordres}`, false, "Tu enlèves les listes d’un seul pompon. Les autres pompons occupent aussi plusieurs listes.", "Combien de listes occupe chacun des autres pompons ?"]]) } },
{ cle: "retour", beat: 3, scene: "urne", sujet: "les pompons d’Ibn Mun’im", set: { ...U0, res: 1, u: "bobines", ti: "Dix bobines de couleurs différentes", su: "Un pompon mêle trois couleurs" },
  text: ["Retour aux pompons d’Ibn Mun’im : dix couleurs, trois différentes par pompon.", "Tu avais parié.", { t: "Quel calcul donne la réponse ?", fort: true }],
  pari: { reveal: [{ p: { l: [`${V.fils10} listes, 6 par pompon : ${V.pompons} pompons`], n: 1 }, d: 800 }], apres: { html: "30, c’est 10 × 3 : il fallait un facteur pour chaque choix. 720 comptait les ordres. Le livre d’Ibn Mun’im consacre un chapitre entier à ces comptes." }, ...VF([
    [M("\\dfrac{10\\times9\\times8}{6}", "(10 × 9 × 8)/6"), true, `Oui : ${V.fils10} listes, et chaque pompon en occupe six. Cela fait ${V.pompons}.`],
    [M("10\\times9\\times8", "10 × 9 × 8"), false, `${V.fils10} compte les listes. Le même pompon y revient six fois.`, "L’ordre des brins change-t-il le pompon ?"],
    [M("\\dfrac{10\\times9\\times8}{3}", "(10 × 9 × 8)/3"), false, "Diviser par 3, c’est oublier la moitié des ordres.", "De combien de façons range-t-on trois brins ?"]]) } },
{ cle: "symetrie", beat: 3, scene: "urne", sujet: "choisir 8 parmi 10", set: { ...U0, u: "dix", ti: "Dix boules, numérotées de 1 à 10" },
  text: ["On prend huit boules parmi ces dix, d’une seule poignée.", "Le calcul direct est long. Cherche un chemin plus court.", { t: "Combien de poignées possibles ?", fort: true }],
  pari: { reveal: [{ p: { s: [0, 1, 2, 4, 5, 6, 7, 9], so: 1 }, d: 1200 }], apres: { tex: [[`${Ct(10, 8)}=${Ct(10, 2)}`, "C(10,8) = C(10,2)"]], html: "Choisir celles qu’on prend, c’est choisir celles qu’on laisse. Entre 8 et 2, calcule avec 2." }, ...VF([
    [ent(V.huit), true, "Oui : autant que de façons d’en laisser 2, soit (10 × 9) / 2."],
    ["90", false, "10 × 9 compte chaque paire laissée deux fois.", "Laisser la 4 et la 9, ou la 9 et la 4 : est-ce différent ?"],
    ["80", false, "C’est 10 × 8. Mais 8 est le nombre de boules prises, pas un second choix.", "Combien de boules restent dans l’urne ?"]]) } },
{ cle: "tous", beat: 3, scene: "urne", sujet: "tout prendre", set: { ...U0, u: "sept", ti: "Une urne de sept boules" },
  text: ["Cette urne contient sept boules.", "On les tire toutes, simultanément.", { t: "Combien de tirages possibles ?", fort: true }],
  pari: { reveal: [{ p: { s: [0, 1, 2, 3, 4, 5, 6], so: 1 }, d: 900 }], apres: { tex: [["C_n^n=1,\\quad C_n^1=n,\\quad C_n^0=1", "C(n,n) = 1, C(n,1) = n, C(n,0) = 1"]], html: "Et il y a une seule façon de ne rien prendre. Pour aller plus loin : le [[triangle-pascal|triangle de Pascal]]." }, ...VF([
    ["1", true, "Oui : une seule poignée possible, l’urne entière."],
    ["7", false, "Sept, c’est le nombre de façons d’en prendre <b>une</b>.", "Que reste-t-il dans l’urne ?"],
    [ent(V.sept), false, "C’est 7!, le nombre de façons de les sortir une par une. Ici, il n’y a pas d’ordre.", "Deux poignées de sept boules peuvent-elles être différentes ?"]]) } },

/* ===== 4. la probabilité, une part de la grille ===== */
{ cle: "proba", beat: 4, scene: "grille", sujet: "la probabilité, une part de la grille", set: { ...P0, gx: 255, ev: avecRouges(2) },
  text: ["Trois boules rouges, deux blanches. On en tire deux simultanément.", "La main ne les distingue pas. Nous, on les numérote : toutes les cases ont la même chance.", { t: "Quelle est la probabilité d’avoir deux rouges ?", fort: true }],
  pari: { reveal: [{ p: { evo: 1 }, d: 900 }], apres: { tex: [[`\\dfrac{${Ct(3, 2)}}{${Ct(5, 2)}}=\\dfrac{${V.rr}}{${V.pliee}}`, `C(3,2)/C(5,2) = ${V.rr}/${V.pliee}`]], html: `L’ensemble des cas possibles se note Ω. Son nombre de cas se note [[cardinal|Card Ω]]. Ici, Card\u00a0Ω\u00a0=\u00a0${V.pliee}.` }, ...VF([
    [F(V.rr, V.pliee), true, "Oui : R₁R₂, R₁R₃, R₂R₃. Trois cases sur dix."],
    [F(1, 3), false, "Deux rouges, deux blanches, une de chaque : trois cas, mais pas la même chance. Ce sont les cases qui ont la même chance.", "Nomme les cases qui n’ont que des R."],
    [F(3, 5), false, "C’est la probabilité de tirer une rouge en une seule fois. Ici, il en faut deux.", "Compte des cases, pas des boules."]]) } },
{ cle: "deux-comptes", beat: 4, scene: "trois", sujet: "le haut et le bas de la fraction", set: { vue: "deux", mo: 0, evo: 0, ti: "Les mêmes boules, deux grilles", su: "" },
  text: ["Trois copies calculent la probabilité d’avoir deux rouges.", `Amine : ${V.rr}/${V.pliee}. Salma : ${V.rrO}/${V.sansDiag}. Yassine : ${V.rrO}/${V.pliee}.`, { t: "Laquelle est fausse ?", fort: true }],
  pari: { reveal: [{ p: { evo: 1 }, d: 900 }], apres: { html: `Pour le <b>nombre</b> de tirages simultanés, il faut la grille repliée. Pour la <b>probabilité</b>, l’autre grille donne la même part. Compte le haut comme tu as compté le bas.` }, ...VF([
    ["Celle de Yassine", true, `Oui : ${V.rrO} est compté avec ordre, ${V.pliee} sans ordre. Les deux grilles sont mélangées.`],
    ["Celle de Salma", false, `Elle compte avec ordre en haut <b>et</b> en bas : ${V.rrO}/${V.sansDiag} = ${V.rr}/${V.pliee}.`, "Pour chaque copie : d’où vient le haut, d’où vient le bas ?"],
    ["Celle d’Amine", false, "Cette copie compte sans ordre, en haut et en bas.", "Pour chaque copie : d’où vient le haut, d’où vient le bas ?"]]) } },
{ cle: "et", beat: 4, scene: "grille", sujet: "une rouge puis une blanche", set: { ...P0, ev: avecRouges(1) },
  text: ["Même urne, deux boules tirées simultanément.", "On veut une rouge et une blanche.", { t: "Combien de cases conviennent ?", fort: true }],
  pari: { reveal: [{ p: { evo: 1 }, d: 900 }], apres: { tex: [[`${Ct(3, 1)}\\times ${Ct(2, 1)}=${V.rb}`, `C(3,1) × C(2,1) = ${V.rb}`]], html: `Choisir une rouge, <b>puis</b> une blanche : on multiplie. La probabilité est ${V.rb}/${V.pliee}.` }, ...VF([
    [ent(V.rb), true, "Oui : trois choix pour la rouge, et pour chacun deux choix pour la blanche."],
    ["5", false, "Tu as ajouté 3 et 2. Ce sont deux choix qui se suivent : on multiplie.", "Avec R₁, combien de blanches possibles ?"],
    ["1", false, "C’est un seul mélange de couleurs, mais plusieurs paires de boules.", "R₁B₁ et R₂B₁ sont-elles la même case ?"]]) } },
{ cle: "ou", beat: 4, scene: "grille", sujet: "deux cas séparés", set: { ...P0, ev: avecRouges(2, 0) },
  text: ["On veut maintenant deux boules de même couleur.", { t: "Quelle ligne donne la probabilité ?", fort: true }],
  pari: { reveal: [{ p: { evo: 1 }, d: 900 }], apres: { html: `Contrôle : ${V.rr + V.bb}/${V.pliee} + ${V.rb}/${V.pliee} = 1. Même couleur, ou deux couleurs : il n’y a rien d’autre.` }, ...VF([
    [M("\\dfrac{3+1}{10}", "(3 + 1)/10"), true, "Oui : 3 cases toutes rouges, 1 case toute blanche. Deux cas séparés : on ajoute."],
    [M("\\dfrac{3\\times1}{10}", "(3 × 1)/10"), false, "Aucune case n’est à la fois toute rouge et toute blanche. On ajoute deux cas, on n’enchaîne pas deux choix.", "Nomme toutes les cases qui conviennent."],
    [M("\\dfrac{3+2}{10}", "(3 + 2)/10"), false, "2 est le nombre de boules blanches. Elles ne font qu’une seule case, B₁B₂.", "Nomme toutes les cases qui conviennent."]]) } },
{ cle: "rappel", beat: 4, scene: "places", sujet: "reconnaître le bon modèle", set: { j: "podium", co: 0, od: 0, ti: "Sept coureurs, trois marches", su: "" },
  text: ["Pause. Sans regarder en arrière.", "Sept coureurs, trois marches : or, argent, bronze.", { t: "Combien de podiums possibles ?", fort: true }],
  verifie: { reveal: [{ p: { co: 1 }, d: 1200 }], ...VF([
    [ent(V.podium), true, "Oui : 7 × 6 × 5. Les marches sont différentes : l’ordre compte."],
    [ent(V.podiumC), false, "Tu as divisé par 6. Ici, changer l’or et le bronze change le podium.", "Les trois places se valent-elles ?"],
    [ent(V.podiumR), false, "7³ laisse un coureur gagner deux médailles.", "Qui peut encore être deuxième ?"]]) } },

/* ===== 5. lire l'énoncé ===== */
{ cle: "traduire", beat: 5, scene: "table", ctl: "relier", set: { ...T0, T: "phrases", ti: "Trois boules tirées, parmi des rouges et des blanches" }, need: () => S.tr.n >= PHRASES.length, needLabel: "Traduis les quatre phrases",
  text: ["Une urne contient cinq rouges et cinq blanches. On tire trois boules.", { t: "Pour chaque phrase, combien de rouges peut-on avoir ?", fort: true }] },
{ cle: "contraire", beat: 5, scene: "table", sujet: "le contraire d’« au moins une »", set: { ...T0, T: "nombres", ti: "Les nombres de rouges possibles", su: "Ils n’ont pas tous la même chance" },
  text: ["Même urne, trois boules tirées. A : « au moins une rouge ».", "L’[[evenement-contraire|événement contraire]] se réalise quand A échoue.", { t: "Quel est le contraire de A ?", fort: true }],
  pari: { reveal: [{ p: { enc: 1 }, d: 700 }], apres: { tex: [["p(\\overline{A})=1-p(A)", "p(A barre) = 1 − p(A)"]], html: `Le contraire de A se note ${M("\\overline{A}", "A barre")}.` }, ...VF([
    ["Aucune rouge", true, "Oui : A demande 1, 2 ou 3 rouges. Il ne reste que 0."],
    ["Une seule rouge", false, "Avec une rouge, A est déjà réalisé.", "Pour quels nombres de rouges A est-il vrai ?"],
    ["Trois rouges", false, "Avec trois rouges, il y en a au moins une : A est réalisé.", "Pour quels nombres de rouges A échoue-t-il ?"]]) } },
{ cle: "au-moins", beat: 5, scene: "grille", sujet: "calculer « au moins une »", set: { ...P0, ev: avecRouges(1, 2) },
  text: ["Retour à la grille : trois rouges, deux blanches, deux boules tirées.", "On cherche la probabilité d’avoir au moins une rouge.", { t: "Quelle ligne est juste ?", fort: true }],
  pari: { reveal: [{ p: { evo: 1 }, d: 900 }], apres: { html: `Par le chemin long : ${V.rb}/${V.pliee} + ${V.rr}/${V.pliee} = ${V.pliee - V.bb}/${V.pliee}. Le contraire demande une seule case.` }, ...VF([
    [M("1-\\dfrac{1}{10}", "1 − 1/10"), true, "Oui : une seule case n’a aucune rouge, B₁B₂. Il reste 9/10."],
    [M("1-\\dfrac{3}{10}", "1 − 3/10"), false, "3/10, c’est deux rouges. Le contraire d’« au moins une », c’est « aucune ».", "Quelle case n’a pas de R ?"],
    [M("1-\\dfrac{6}{10}", "1 − 6/10"), false, "6/10, c’est exactement une rouge. Ce n’est pas le contraire d’« au moins une ».", "Quelle case n’a pas de R ?"]]) } },
{ cle: "inter", beat: 5, scene: "urne", tag: "Urne du bac 2018, session normale", sujet: "deux conditions à la fois", set: { ...U0, res: 3, u: "n18", ti: "Cinq rouges, quatre blanches", su: "Chaque boule porte un nombre : 1 ou 2" },
  text: [`Les boules sont indiscernables au toucher. On en tire trois simultanément : ${V.t18} tirages.`, `${V.c18} donnent trois boules de même couleur. ${V.n18} donnent trois boules de même nombre.`, { t: "Combien donnent les deux à la fois ?", fort: true }],
  pari: { reveal: [{ p: { s: [2, 3, 4, 6, 7, 8], so: 1 }, d: 900 }, { p: { l: ["3 rouges portant 2, ou 3 blanches portant 2", `même couleur : ${comb(5, 3)} + ${comb(4, 3)} = ${V.c18}`, `même nombre : ${comb(3, 3)} + ${comb(6, 3)} = ${V.n18}`], n: 3 }, d: 1200 }], apres: { tex: [[`p(A\\cap B)=\\dfrac{${V.cn18}}{${V.t18}}=\\dfrac{${simp(V.cn18, V.t18)[0]}}{${simp(V.cn18, V.t18)[1]}}`, `p(A et B) = ${V.cn18}/${V.t18} = ${fs(V.cn18, V.t18)}`]], html: `A : même couleur. B : même nombre. « A et B à la fois » se note ${M("A\\cap B", "A inter B")} : c’est l’<b>intersection</b>, les tirages communs.` }, ...VF([
    [ent(V.cn18), true, "Oui : les trois rouges portant 2, ou les trois blanches portant 2."],
    [ent(V.c18 + V.n18), false, `Tu as ajouté ${V.c18} et ${V.n18}. Il faut les tirages qui sont dans les deux listes.`, "Écris un tirage qui convient, avec ses couleurs et ses nombres."],
    ["1", false, "Tu as trouvé une seule couleur. L’autre donne aussi un tirage.", "Écris un tirage qui convient. L’autre couleur en donne-t-elle un ?"]]) } },
{ cle: "reunion", beat: 5, scene: "urne", tag: "Même urne, question ajoutée", sujet: "l’un ou l’autre, ou les deux", set: { ...U0, u: "n18", ti: "Cinq rouges, quatre blanches", su: "Chaque boule porte un nombre : 1 ou 2", l: [`même couleur : ${V.c18} tirages`, `même nombre : ${V.n18} tirages`, `les deux à la fois : ${V.cn18} tirages`], n: 3 },
  text: ["Le sujet ne pose pas cette question, mais le programme la prévoit.", "On accepte la même couleur, <b>ou</b> le même nombre, ou les deux.", { t: "Combien de tirages conviennent ?", fort: true }],
  pari: { reveal: [{ p: { l: [`même couleur : ${V.c18} tirages`, `même nombre : ${V.n18} tirages`, `les deux à la fois : ${V.cn18} tirages, comptés deux fois`, `${V.c18} + ${V.n18} − ${V.cn18} = ${V.ou18}`], n: 4 }, d: 800 }], apres: { tex: [["p(A\\cup B)=p(A)+p(B)-p(A\\cap B)", "p(A ou B) = p(A) + p(B) − p(A et B)"]], html: `« A ou B » se note ${M("A\\cup B", "A union B")} : c’est la <b>réunion</b>. Ici, sa probabilité est ${V.ou18}/${V.t18} = ${fs(V.ou18, V.t18)}. Deux événements sans tirage commun sont [[incompatibles]] : là, on ajoute simplement.` }, ...VF([
    [ent(V.ou18), true, `Oui : ${V.c18} + ${V.n18}, moins les ${V.cn18} tirages comptés deux fois.`],
    [ent(V.c18 + V.n18), false, `Les ${V.cn18} tirages communs sont dans les ${V.c18} et dans les ${V.n18}. Ils sont comptés deux fois.`, `Où se trouvent les ${V.cn18} tirages communs ?`],
    [ent(V.c18 + V.n18 - 2 * V.cn18), false, `Tu as retiré les ${V.cn18} tirages communs deux fois. Il faut les garder une fois.`, "Un tirage commun convient-il ?"]]) } },
{ cle: "places", beat: 5, scene: "places", sujet: "avec ordre, les places d’une couleur", set: { j: "tirages", co: 0, od: 0, ti: "Six boules : deux blanches, quatre noires", su: "" },
  text: [`Trois tirages successifs, <b>avec remise</b> : ${V.t6} tirages possibles.`, "On veut exactement deux blanches.", { t: "Combien de tirages conviennent ?", fort: true }],
  pari: { reveal: [{ p: { od: 4 }, d: 2600 }], apres: { html: `Dès que l’ordre compte, demande-toi à quelles <b>places</b>. La probabilité est ${V.deuxB}/${V.t6} = ${fs(V.deuxB, V.t6)}.` }, ...VF([
    [ent(V.deuxB), true, `Oui : 2 × 2 × 4 = ${V.bbn} quand la noire sort en dernier. Elle peut sortir au 1er, au 2e ou au 3e tirage : 3 × ${V.bbn}.`],
    [ent(V.bbn), false, "2 × 2 × 4 compte seulement blanche, blanche, noire. La noire peut aussi sortir plus tôt.", "La noire sort-elle toujours en dernier ?"],
    [ent(V.bbn * 6), false, "Tu as compté six ordres. Mais échanger les deux blanches est déjà compté dans 2 × 2 : seule la place de la noire change.", "Écris les ordres de couleurs possibles."]]) } },
{ cle: "somme", beat: 5, scene: "urne", tag: "Sciences expérimentales, 2024 normale", sujet: "une condition sur une somme", set: { ...U0, res: 2, u: "n24", ti: "Sept boules numérotées", su: "" }, html: () => enonce("Une urne contient sept boules : quatre boules portant le numéro 1, deux boules portant le numéro 2 et une boule portant le numéro 3. Toutes les boules sont indiscernables au toucher."),
  text: [`On tire deux boules simultanément : ${V.t24} tirages.`, "L’événement B : « La somme des numéros des boules tirées est 4 ».", { t: "Combien de tirages réalisent B ?", fort: true }],
  pari: { reveal: [{ p: { l: ["1 et 3 : 4 × 1 = 4 tirages", "2 et 2 : 1 tirage"], n: 2 }, d: 1200 }], apres: { html: `Une condition sur une somme : d’abord la liste des paires de numéros, ensuite le compte. Ici, p(B) = ${fs(V.s4, V.t24)}.` }, ...VF([
    [ent(V.s4), true, "Oui : 1 et 3, soit 4 × 1 ; ou 2 et 2, soit 1."],
    ["4", false, "Tu as compté 1 et 3. La somme 4 s’obtient aussi avec 2 et 2.", "Écris toutes les paires de numéros dont la somme est 4."],
    ["2", false, "Deux paires de <b>numéros</b>, oui. Mais plusieurs boules portent le 1.", "Combien de boules portent le 1 ?"]]) } },

/* ===== 6. au bac ===== */
{ cle: "bac-geste", beat: 6, scene: "urne", tag: TAG19, sujet: "le premier geste", set: { ...U0, res: 1, u: "n19", ti: "L’urne du sujet", su: "V : verte, R : rouge, N : noire" }, html: () => enonce(E19),
  text: ["Voici l’exercice 3 de 2019. Il vaut 3 points.", "Il demande plusieurs probabilités.", { t: "Quel est le premier geste ?", fort: true }],
  pari: { apres: { tex: [[`\\text{Card }\\Omega=${Ct(10, 3)}=${V.pompons}`, `Card Ω = C(10,3) = ${V.pompons}`]], html: `${V.pompons}, comme les pompons : trois objets parmi dix.` }, ...VF([
    ["Compter tous les tirages de trois boules", true, "Oui : ce nombre servira à toutes les questions. « Simultanément » dit comment le compter."],
    ["Calculer directement la première probabilité", false, "Toute probabilité a un dénominateur. C’est lui qu’il faut d’abord.", "Que mets-tu en bas de la fraction ?"],
    ["Donner une chance sur trois à chaque couleur", false, "Les couleurs n’ont pas la même chance : six rouges, une seule noire. Compte des boules.", "Quel mot de l’énoncé dit comment on tire ?"]]) } },
{ cle: "bac-copie", beat: 6, scene: "urne", tag: TAG19, sujet: "compter les cas favorables", set: { ...U0, res: 1, u: "n19", ti: "L’urne du sujet", su: "V : verte, R : rouge, N : noire" },
  text: ["Question 1 : « Montrer que p(A) = 1/120 et p(B) = 7/40 ».", "A : « Obtenir trois boules vertes. »", { t: "La copie s’arrête à la troisième ligne. Laquelle écris-tu ?", fort: true }],
  deriv: [
    { tex: "\\text{Les cas sont équiprobables.}", alt: "Les cas sont équiprobables.", r: "Les boules sont indiscernables au toucher." },
    { tex: `\\text{Card }\\Omega=${Ct(10, 3)}=${V.pompons}`, alt: `Card Ω = C(10,3) = ${V.pompons}`, r: "Le tirage est simultané : trois boules parmi dix, sans ordre." }],
  pari: { reveal: [{ p: { s: [0, 1, 2], so: 1 }, d: 700 }], apres: { tex: [[`p(A)=\\dfrac{\\text{Card }A}{\\text{Card }\\Omega}=\\dfrac{1}{${V.pompons}}`, `p(A) = Card A / Card Ω = 1/${V.pompons}`]] }, ...VF([
    [M(`\\text{Card }A=${Ct(3, 3)}`, "Card A = C(3,3)"), true, "Oui : les trois vertes, et c’est la seule façon. Card A = 1."],
    [M(`\\text{Card }A=${Ct(3, 1)}`, "Card A = C(3,1)"), false, "C’est choisir <b>une</b> verte. Il en faut trois.", "Combien de vertes faut-il prendre, parmi combien ?"],
    [M(`\\text{Card }A=${At(3, 3)}`, "Card A = A(3,3)"), false, `Cela fait 6 : tu comptes les ordres en haut, alors que ${V.pompons} est compté sans ordre.`, `Comment a-t-on compté ${V.pompons} ?`]]) } },
{ cle: "bac-b", beat: 6, scene: "urne", tag: TAG19, sujet: "trois boules de même couleur", set: { ...U0, res: 1, u: "n19", ti: "L’urne du sujet", su: "V : verte, R : rouge, N : noire" },
  text: ["B : « Obtenir trois boules de même couleur. »", "On doit trouver 7/40.", { t: "Quelle ligne écris-tu pour Card B ?", fort: true }],
  pari: { reveal: [{ p: { s: [0, 1, 2, 3, 4, 5, 6, 7, 8], so: 1 }, d: 700 }, { p: { l: [`3 vertes : 1 tirage ; 3 rouges : ${V.b19 - 1} tirages`], n: 1 }, d: 600 }], apres: { tex: [[`p(B)=\\dfrac{1+20}{${V.pompons}}=\\dfrac{${V.b19}}{${V.pompons}}=\\dfrac{7}{40}`, `p(B) = ${V.b19}/${V.pompons} = 7/40`]], html: "Le sujet donne le résultat : si tu ne le retrouves pas, cherche ton erreur." }, ...VF([
    [M(`${Ct(3, 3)}+${Ct(6, 3)}`, "C(3,3) + C(6,3)"), true, "Oui : trois vertes ou trois rouges. Une seule noire ne peut pas en faire trois."],
    [M(`${Ct(3, 3)}\\times ${Ct(6, 3)}`, "C(3,3) × C(6,3)"), false, "Trois vertes <b>et</b> trois rouges, cela ferait six boules.", "Est-ce « et », ou « ou » ?"],
    [M(`${Ct(3, 3)}+${Ct(6, 3)}+${Ct(1, 1)}`, "C(3,3) + C(6,3) + C(1,1)"), false, "Le dernier terme tire une seule boule, la noire. Il en faut trois.", "Combien de boules doit contenir chaque tirage ?"]]) } },
{ cle: "bac-c", beat: 6, scene: "urne", tag: TAG19, sujet: "penser au contraire", set: { ...U0, res: 1, u: "n19", ti: "L’urne du sujet", su: "V : verte, R : rouge, N : noire" },
  text: ["Question 2 : « Calculer p(C). »", "C : « Obtenir au moins deux boules de même couleur. »", { t: "Quel compte mène le plus vite à p(C) ?", fort: true }],
  pari: { reveal: [{ p: { l: [`3 × 6 × 1 = ${V.d19} tirages sans couleur répétée`], n: 1 }, d: 900 }], apres: { tex: [[`p(C)=1-\\dfrac{${V.d19}}{${V.pompons}}=\\dfrac{${simp(V.pompons - V.d19, V.pompons)[0]}}{${simp(V.pompons - V.d19, V.pompons)[1]}}`, `p(C) = 1 − ${V.d19}/${V.pompons} = ${fs(V.pompons - V.d19, V.pompons)}`]], html: "« Au moins » dans l’énoncé : regarde d’abord si le contraire est plus court." }, ...VF([
    ["Compter les tirages de trois couleurs différentes", true, `Oui : c’est le contraire de C, et il est court : 3 × 6 × 1 = ${V.d19}.`],
    ["Compter les tirages d’exactement deux boules de même couleur", false, `Ce chemin aboutit, mais il est long : il y en a ${V.e19}, et il manque encore les ${V.b19} tirages d’une seule couleur.`, "Dans quels tirages C échoue-t-il ?"],
    ["Compter les tirages de trois boules de même couleur", false, "C’est B, déjà calculé. « Au moins deux » accepte aussi deux.", "Dans quels tirages C échoue-t-il ?"]]) } },
{ cle: "seul-total", beat: 6, scene: "urne", tag: TAG24R, sujet: "nommer le modèle", set: { ...U0, res: 1, u: "r24", ti: "L’urne du sujet", su: "B : blanche, N : noire, V : verte" }, html: () => enonce(E24R),
  text: ["Un second exercice, plus seul. Cherche chaque question sur ta feuille avant de choisir.", `« Vérifier que le nombre de tirages possibles est égal à ${V.t24r} ».`, { t: `${V.t24r} = 8 × 7 × 6. Pourquoi ce calcul ?`, fort: true }],
  pari: { ...VF([
    ["Avec ordre, sans remise", true, `Oui : c’est ${A(8, 3)}.`],
    ["Avec ordre, avec remise", false, "Ce serait 8 × 8 × 8.", "Combien de boules reste-t-il au deuxième tirage ?"],
    ["Sans ordre, sans remise", false, `Il faudrait encore diviser par 6 : on aurait ${V.t24r / 6}.`, "« Successivement » : y a-t-il une première boule ?"]]) } },
{ cle: "seul-a", beat: 6, scene: "urne", tag: TAG24R, sujet: "trois blanches, avec ordre", set: { ...U0, res: 1, u: "r24", ti: "Trois tirages successifs, sans remise", su: `Card Ω = ${V.t24r}` },
  text: ["Question 2 : « Calculer la probabilité de l’évènement A : « Tirer trois boules blanches ». »", { t: "Que trouves-tu ?", fort: true }],
  pari: { reveal: [{ p: { s: [0, 1, 2, 3], so: 1 }, d: 700 }, { p: { l: [`3 parmi ces 4, avec ordre : ${V.a24r} tirages`], n: 1 }, d: 600 }], apres: { tex: [[`p(A)=\\dfrac{${At(4, 3)}}{${At(8, 3)}}=\\dfrac{4\\times3\\times2}{${V.t24r}}=\\dfrac{1}{14}`, `p(A) = A(4,3)/A(8,3) = ${V.a24r}/${V.t24r} = 1/14`]] }, ...VF([
    [FS(V.a24r, V.t24r), true, `Oui : 4 × 3 × 2 = ${V.a24r}, et ${V.a24r}/${V.t24r} = ${fs(V.a24r, V.t24r)}.`],
    [FS(4, V.t24r), false, `Tu as compté ${4} trios de blanches, sans ordre. Mais ${V.t24r} est compté avec ordre.`, `Comment as-tu compté ${V.t24r} ?`],
    [FS(64, V.t24r), false, `Tu as fait 4³/${V.t24r}. Une blanche tirée ne revient pas.`, "Combien de blanches reste-t-il au deuxième tirage ?"]]) } },
{ cle: "seul-b", beat: 6, scene: "urne", tag: TAG24R, sujet: "même couleur, avec ordre", set: { ...U0, res: 1, u: "r24", ti: "Trois tirages successifs, sans remise", su: `Card Ω = ${V.t24r}` },
  text: ["Question 3 : « Montrer que la probabilité de l’évènement B : « Tirer trois boules de même couleur » est p(B) = 5/56 ».", { t: "Quelle ligne est juste ?", fort: true }],
  pari: { reveal: [{ p: { s: [0, 1, 2, 3, 4, 5, 6], so: 1 }, d: 700 }, { p: { l: [`3 blanches : ${V.a24r} tirages ; 3 noires : ${V.b24r - V.a24r} tirages`], n: 1 }, d: 600 }], ...VF([
    [M(`\\dfrac{${At(4, 3)}+${At(3, 3)}}{${V.t24r}}`, `(A(4,3) + A(3,3))/${V.t24r}`), true, `Oui : ${V.a24r} + 6 = ${V.b24r}, et ${V.b24r}/${V.t24r} = ${fs(V.b24r, V.t24r)}. En haut comme en bas, l’ordre compte.`],
    [M(`\\dfrac{${Ct(4, 3)}+${Ct(3, 3)}}{${V.t24r}}`, `(C(4,3) + C(3,3))/${V.t24r}`), false, "En haut, sans ordre ; en bas, avec ordre. Compte des deux côtés de la même façon.", `Comment as-tu compté ${V.t24r} ?`],
    [M(`\\dfrac{${At(4, 3)}\\times ${At(3, 3)}}{${V.t24r}}`, `(A(4,3) × A(3,3))/${V.t24r}`), false, "Trois blanches <b>ou</b> trois noires : on ajoute.", "Peut-on avoir les deux dans le même tirage ?"]]) } },
{ cle: "seul-c", beat: 6, scene: "urne", tag: TAG24R, sujet: "au moins deux couleurs", set: { ...U0, res: 1, u: "r24", ti: "Trois tirages successifs, sans remise", su: `Card Ω = ${V.t24r}` },
  text: ["Question 4 : « Calculer la probabilité de l’évènement C : « Obtenir au moins deux couleurs différentes ». »", "Cherche d’abord sur ta feuille.", { t: "Que trouves-tu ?", fort: true }],
  pari: { ...VF([
    [FS(V.t24r - V.b24r, V.t24r), true, `Oui : « au moins deux couleurs » est le contraire de « une seule couleur ». C’est 1\u00a0−\u00a0${fs(V.b24r, V.t24r)}.`],
    [FS(V.b24r, V.t24r), false, "C’est p(B). C est son contraire.", "Quand C échoue-t-il ?"],
    [FS(V.t24r - V.a24r, V.t24r), false, "Tu as fait 1 − p(A). Trois noires ne font pas non plus deux couleurs.", "Quels tirages n’ont qu’une couleur ?"]]) } },
{ cle: "bac-redige", beat: 6, scene: "urne", tag: "Sciences expérimentales, 2022 normale", sujet: "rédiger un dénombrement, sans ordre", set: { ...U0, res: 1, u: "n22", ti: "L’urne du sujet", su: "B : blanche, V : verte, R : rouge" }, d: 1,
  text: ["Une question neuve, à rédiger seul : c’est l’exercice 3 du sujet."],
  html: () => enonce("Une urne contient dix boules : trois boules blanches, trois boules vertes et quatre boules rouges indiscernables au toucher. On tire au hasard simultanément trois boules de l’urne.") + ty(cite(`3) (0,75) Montrer que ${M("p(C)=\\dfrac{1}{2}", "p(C) = 1/2")} ; où C est l’évènement « Obtenir exactement une boule rouge »`)),
  etats: [{ p: { s: [3, 4, 6], so: 1, l: [`${V.c22} tirages sur ${V.pompons}, comme V, V, R`], n: 1 } }],
  redige: { sur: 0.75, p: { s: [3, 4, 6], so: 1, l: [`${V.c22} tirages sur ${V.pompons}, comme V, V, R`], n: 1 },
    consigne: "Prends une feuille. Rédige la démonstration, comme au bac. Ensuite, on compare.",
    indices: ["Compte d’abord tous les tirages : l’ordre compte-t-il ? Puis compte ceux de C.", "Un tirage de C : une boule parmi les rouges, et les autres parmi les boules qui ne sont pas rouges."],
    lignes: [
      { t: `J’ai justifié et compté tous les tirages : simultanés, donc sans ordre, avec des boules indiscernables, donc équiprobables.<br>${M(`\\text{Card}\\,\\Omega=${Ct(10, 3)}=${V.pompons}`, `Card Ω = C(10,3) = ${V.pompons}`)}.`, p: 0.25 },
      { t: `J’ai compté les tirages de C, une rouge parmi 4 et deux boules parmi les 6 autres :<br>${M(`${Ct(4, 1)}\\times ${Ct(6, 2)}=4\\times 15=${V.c22}`, `C(4,1) × C(6,2) = 4 × 15 = ${V.c22}`)}.`, p: 0.25 },
      { t: `J’ai conclu avec le quotient : ${M(`p(C)=\\dfrac{${V.c22}}{${V.pompons}}=\\dfrac{1}{2}`, `p(C) = ${V.c22}/${V.pompons} = 1/2`)}.`, p: 0.25 }],
    note: "Compter avec ordre, en haut comme en bas, est juste aussi : 360/720. Le sujet compte 0,75 point pour cette question. Le partage ligne par ligne est le nôtre." } },
{ cle: "double", beat: 6, scene: "table", tag: "Sciences expérimentales, 2022 normale", sujet: "le même trio compté plusieurs fois", set: { ...T0, T: "copie", ti: "Une copie", su: "" },
  text: ["D : « Obtenir au moins deux boules rouges ».", `Cette copie choisit deux rouges parmi les quatre, puis une boule parmi les huit restantes : ${C(4, 2)} × ${C(8, 1)}.`, { t: "Que vaut-elle ?", fort: true }],
  pari: { reveal: [{ p: { dv: 4 }, d: 2400 }], apres: { tex: [[`p(D)=\\dfrac{${Ct(4, 2)}\\times ${Ct(6, 1)}+${Ct(4, 3)}}{120}`, "p(D) = (C(4,2) × C(6,1) + C(4,3))/120"], [`p(D)=\\dfrac{${V.d22a}+${V.d22b}}{120}=\\dfrac{1}{3}`, `p(D) = (${V.d22a} + ${V.d22b})/120 = 1/3`]], html: "Sépare les cas : exactement deux rouges, puis exactement trois." }, ...VF([
    ["Fausse : les trios de rouges y sont comptés plusieurs fois", true, "Oui : R₁R₂ puis R₃, ou R₁R₃ puis R₂, c’est le même trio. Il est compté trois fois."],
    ["Fausse : les trios de rouges n’y sont pas comptés du tout", false, "La boule prise parmi les huit restantes peut être rouge. Ces tirages y sont, mais trop souvent.", "Écris deux façons d’obtenir R₁R₂R₃ avec ce calcul."],
    ["Juste : chaque tirage voulu y est compté une seule fois", false, "Le trio R₁R₂R₃ s’obtient de trois façons : il est compté trois fois.", "Écris deux façons d’obtenir R₁R₂R₃ avec ce calcul."]]) } },

/* ===== 7. bilan ===== */
{ cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: [`Dix couleurs, trois brins : ${V.pompons} pompons. Dix boules, trois tirées : ${V.pompons} poignées.`, { t: "C’est le même compte. Seul l’habillage change.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  indiscernables: { t: "indiscernables", d: "La main ne peut pas les reconnaître. Aucune boule n’a donc plus de chance qu’une autre." },
  equiprobabilite: { t: "équiprobabilité", d: "Tous les cas ont la même chance. Sans elle, on n’a pas le droit de diviser un nombre de cas par un autre." },
  "p-liste": { t: "p-liste", d: "Une liste ordonnée de p objets, où le même objet peut revenir. Il y en a n × n × … × n, avec p facteurs." },
  arrangement: { t: "arrangement", d: `Une liste ordonnée de p objets tous différents, pris parmi n. Leur nombre se note ${M("A_n^p", "A(n,p)")} : p facteurs qui descendent à partir de n. Exemple : 7 × 6 × 5.` },
  factorielle: { t: "factorielle", d: "n! est le produit 1 × 2 × … × n : le nombre de façons de ranger n objets. On convient que 0! = 1." },
  combinaison: { t: "combinaison", d: `Un choix de p objets parmi n, sans ordre. Leur nombre se note ${M("C_n^p", "C(n,p)")}, ou ${M("\\binom{n}{p}", "(n p)")}, et se lit « p parmi n ». Beaucoup de calculatrices le donnent avec la touche nCr.` },
  "evenement-contraire": { t: "événement contraire", d: `Il se réalise exactement quand A échoue. Il se note ${M("\\overline{A}", "A barre")}, et sa probabilité est 1 − p(A).` },
  incompatibles: { t: "incompatibles", d: "Deux événements qui ne peuvent pas se réaliser ensemble. Alors p(A ou B) = p(A) + p(B)." },
  cardinal: { t: "Card Ω", d: "Le nombre d’éléments de Ω, donc le nombre de cas possibles. Tu peux aussi l’écrire en français : « le nombre de tirages possibles est… »." },
  "triangle-pascal": { t: "triangle de Pascal", d: `Un tableau de nombres. Les bords valent 1, et chaque autre nombre est la somme des deux placés au-dessus. Il donne tous les ${M("C_n^p", "C(n,p)")}. Pour aller plus loin : la leçon n’en a pas besoin.` },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["remise", "trois-fils", "puissance"], "le nombre de choix mal enchaîné", "l’exercice 1"],
  [["sans-remise", "simultane", "rappel", "seul-total"], "le mauvais modèle de tirage", "l’exercice 1"],
  [["diviser", "retour", "symetrie", "tous"], "l’ordre mal retiré", "l’exercice 2"],
  [["deux-comptes", "bac-copie", "seul-a", "seul-b"], "le haut et le bas comptés différemment", "l’exercice 3"],
  [["et", "ou", "bac-b"], "« puis » et « ou » confondus", "l’exercice 3"],
  [["savoir", "proba", "bac-geste"], "les couleurs prises pour des cas égaux", "l’exercice 3"],
  [["contraire", "au-moins", "seul-c", "bac-c"], "le contraire d’« au moins »", "l’exercice 4"],
  [["places"], "les places oubliées", "l’exercice 4"],
  [["inter", "reunion", "somme"], "deux conditions sur les mêmes boules", "l’exercice 5"],
  [["double"], "le même tirage compté plusieurs fois", "l’exercice 6"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("pompons") != null) paris.push(ctx.rep("pompons") === 1 ? `tu avais trouvé les ${V.pompons} pompons dès le début` : `les ${V.pompons} pompons t’ont surpris`);
  if (ctx.rep("ordre") != null) paris.push(ctx.rep("ordre") === 1 ? "tu avais vu que chaque pompon occupe deux cases" : "la grille repliée t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Un piège, ${p} : ${e}.</li>`).join("");
  return ty(`<p class="dn-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="dn-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="dn-res">Dans les exercices, l’urne change à chaque fois.</p><a class="lien-exos" href="/pilote/denombrement/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">La suite</div><p>Et si on te dit déjà quelque chose sur le tirage ? La grille se réduit : ce sera la probabilité conditionnelle.</p></div></details>`);
}

/* ---------- contrôles par étape ---------- */
function coupleHTML() {
  return `<div class="ctl dn-couple">${["Premier fil", "Second fil"].map((t, k) => `<div role="group" aria-label="${t}"><span class="dn-src">${t}</span><div class="dn-fils">${FILS.map((c) => `<button type="button" class="ctl-btn dn-fil" data-rang="${k}" data-fil="${c}" aria-pressed="false">${c}</button>`).join("")}</div></div>`).join("")}</div><p class="ctl-note" id="dnmsg" aria-live="polite"></p>`;
}
const CTL = {
  // deux fils au choix : la case s'encadre, son pompon se noue à côté (les boutons sont rendus par `html`, avant la question)
  couple: { html: () => "", init(st) {
    const sc = scenes.grille;
    const sync = () => {
      const [a, b] = S.co, ok = a != null && b != null, meme = ok && a === b, fini = ctx.rep("ordre") != null;
      root.querySelectorAll("[data-fil]").forEach((x) => { const on = S.co[+x.dataset.rang] === x.dataset.fil; x.setAttribute("aria-pressed", String(on)); x.disabled = fini; });
      $("#dnmsg").innerHTML = ty(fini ? "" : !ok ? "Choisis un premier fil, puis un second." : meme ? `La case ${a}${b} est partie avec la diagonale.` : `La case ${a}${b} donne un pompon ${[a, b].sort((x, y) => FILS.indexOf(x) - FILS.indexOf(y)).join(" et ")}.`);
      $("#dnmsg").hidden = fini; sc.onPli = fini ? null : () => sync(); // le pari fait, les boutons se grisent
      if (!fini) { sc.p.sel = ok && !meme ? a + b : ""; sc.render(); }
    };
    root.querySelectorAll("[data-fil]").forEach((x) => x.addEventListener("click", () => { if (ctx.rep("ordre") != null) return; S.co[+x.dataset.rang] = x.dataset.fil; sync(); }));
    sc.onCell = (i) => { if (ctx.rep("ordre") != null || !$("#dnmsg")) return; S.co = [FILS[Math.floor(i / 5)], FILS[i % 5]]; sync(); };
    sync();
  } },
  // une phrase à la fois : l'élève choisit la liste des nombres de rouges ; une mauvaise liste se grise et reçoit son retour
  relier: { html: () => ty(`<p class="ctl-note" id="dnmsg" aria-live="polite"></p><div class="ctl"><div class="dn-listes" role="group" aria-label="Les nombres de rouges possibles">${LISTES.map((t, j) => `<button type="button" class="ctl-btn dn-liste" data-li="${j}">${t}</button>`).join("")}</div></div><div class="apres" id="dnfin"></div>`),
    init(st) {
      const sc = scenes.table, Z = S.tr;
      const montrer = (anime) => { st.base.nl = Z.n; st.pre.nl = Z.n; if (anime) { ctx.stop(); ctx.tween(sc, { nl: Z.n }, 500); } };
      const sync = (msg) => {
        const fini = Z.n >= PHRASES.length;
        root.querySelectorAll("[data-li]").forEach((b) => { b.disabled = fini || Z.ko.includes(+b.dataset.li); });
        root.querySelector(".dn-listes").hidden = fini;
        $("#dnmsg").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "<b>Les quatre phrases sont traduites.</b>" : `<b>« ${PHRASES[Z.n][0]} » : combien de rouges ?</b>`));
        $("#dnfin").innerHTML = fini ? ty("<p>Écris cette liste au brouillon avant tout calcul.</p>") : "";
      };
      root.querySelectorAll("[data-li]").forEach((b) => b.addEventListener("click", () => {
        if (Z.n >= PHRASES.length) return; const j = +b.dataset.li, t = LISTES[j];
        if (t === PHRASES[Z.n][1]) { Z.n++; Z.ko = []; montrer(true); sync("Oui."); ctx.majNav(); }
        else { Z.ko.push(j); sync(FAUX[Z.n][t]); }
        const s = root.querySelector("[data-li]:not([disabled])"); if (s && document.activeElement !== b) s.focus({ preventScroll: true });
      }));
      montrer(false); sync("");
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  reset() { neuf(); const st = STEPS.find((x) => x.cle === "traduire"); if (st.base) { st.base.nl = 0; st.pre.nl = 0; } },
  plain: (s) => s.replace(/([RB])₁/g, "$1 1").replace(/([RB])₂/g, "$1 2").replace(/([RB])₃/g, "$1 3").replace(/×/g, " fois ") };
});
}
