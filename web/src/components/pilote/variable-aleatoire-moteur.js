/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Un nombre au hasard » : la variable aléatoire et la loi binomiale (maths, 2ᵉ Bac, toutes les filières), format v3.
 * Leçon 3 sur 4 des probabilités, après « Compter un tirage » et « Sachant que… ». Plan d'auteur : docs/refonte/specs/variable-aleatoire.md.
 * Les sujets cités, mot pour mot : docs/sujets/maths/{denombrement,probabilites-conditionnelles}.md (2018 et 2023 normales) et
 * docs/sujets/_incoming/maths-probabilites-espace-2010-2025.md (2017, 2022 et 2023 rattrapages, 2025 normale), relus sur le scan.
 *
 * Huit parties : un jeu (l'énigme) ; ce qu'il faut savoir ; un nombre par tirage (la figure-clé : les tirages se rangent en
 * colonnes) ; la moyenne à la longue ; l'écart ; répéter (la loi binomiale) ; le bac ; le bilan.
 * Les scènes : variable-aleatoire-scenes-{a,b}.js ; les lois, en fractions exactes : variable-aleatoire-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./variable-aleatoire-autrement";
import { ecr, outilsVa } from "./variable-aleatoire-outils";
import { CASES, RR, scenesA } from "./variable-aleatoire-scenes-a";
import { feuilles, scenesB } from "./variable-aleatoire-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsVa(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);

/* ---------- les formules ---------- */
// une formule courte (« p(X=2) = 2/15 ») ne se coupe pas en fin de ligne ; une longue le peut
const M = (tex, alt) => { const m = `<span class="m" data-tex="${tex}">${alt}</span>`; return alt.length <= 16 ? `<span class="va-n">${m}</span>` : m; };
const dt = ([a, b]) => `\\dfrac{${a}}{${b}}`;
const F = (f) => M(dt(f), ecr(f));
const X = M("X", "X"), Z = M("Z", "Z"), G = M("G", "G"), Y = M("Y", "Y"), ECHEC = M("\\bar S", "S̄");
const p = (x) => M(`p(${x.replace(/≥/g, "\\geq ")})`, `p(${x})`), EX = (x) => M(`E(${x})`, `E(${x})`);
const C = (n, k) => `C_{${n}}^{${k}}`;
/** le tableau d'une loi : les valeurs en haut, les probabilités en bas */
const tab = (v, f, nom = "X", x = "x_i") => [`\\begin{array}{c|${"c".repeat(v.length)}}${x}&${v.join("&")}\\\\[2pt]\\hline p(${nom}=${x})&${f.map(([a, b]) => `\\frac{${a}}{${b}}\\rule{0pt}{15pt}`).join("&")}\\end{array}`, v.map((k, i) => `p(${nom}=${k}) = ${ecr(f[i])}`).join(", ")];

/* ---------- ranger trois tirages : le geste de l'élève ---------- */
const POSES = [
  { q: "Où ranges-tu R₁B₂ ?", bon: 1, fx: { 0: "Il y a une rouge dans cette paire : R₁.", 2: "B₂ est blanche : elle ne compte pas." } },
  { q: "Où ranges-tu B₁B₂ ?", bon: 0, fx: { 1: "Cherche un R dans cette paire.", 2: "Il y a deux boules, mais X ne compte que les rouges." } },
  { q: "Où ranges-tu R₂R₃ ?", bon: 2, fx: { 0: "Compte les R de cette paire.", 1: "Compte les R de cette paire." } },
];
const neuf = () => { S.va = { n: 0, ko: [] }; };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Un jeu", court: "Jeu" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Un nombre pour chaque tirage", court: "Loi" }, { name: "Sur un grand nombre de parties", court: "Moyenne" },
  { name: "Autour de la moyenne", court: "Écart" }, { name: "Répéter la même expérience", court: "Répéter" }, { name: "Au bac : à toi", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// le verdict attend la fin de l’expérience (`apresScene`) : le retour est le même pour les trois options
const REG_LOI = "Pari noté. Regarde les sept tirages se ranger.", REG_GALTON = "Pari noté. Regarde les billes tomber.";
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const L0 = { ax: 0, range: 0, cadre: -1, s: [], so: 0, cpt: 0, trou: [], cpl: 0, moy: 0, b: 0, ec: 0, l: "", lo: 0, su: "" };
const D0 = { ...L0, m: "dix", ti: "Trois rouges, deux blanches", su: "Les dix tirages de deux boules, simultanément" };
const Z0 = { ...L0, m: "Z", cpt: 1, ti: "Les buts d’une équipe en un match", su: "Des nombres inventés" };
const F0 = { g: [], s: [], so: 0, l: [], n: 0, su: "" };
const JEU = { ...F0, g: ["−5", "−5", "−5", "−5", "−5", "+20"], ti: "Le jeu du dé", su: "Sous chaque face, les points" };
const T0 = { R: [], wo: 0, hl: [], f: [], n: 0, k: "", ko: 0, su: "" };
const A0 = { v: [], w: [], wo: 0, ch: [], cho: 0, l: "", lo: 0, su: "" };
const U0 = { s: [], so: 0, l: [], n: 0, res: 1, su: "" };
const TX = ["*X* = *x*_{i}", "0", "1", "2"], PX = "*p*(*X* = *x*_{i})";
const cite = (...L) => `<blockquote class="va-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const enonce = (...t) => ty(`<p class="va-src">Le sujet :</p>${cite(...t)}`);
const TAG17 = "Sciences expérimentales, 2017 rattrapage", TAG18 = "Sciences expérimentales, 2018 normale", TAG25 = "Sciences expérimentales, 2025 normale", TAG23R = "Sciences expérimentales, 2023 rattrapage", TAG23N = "Sciences expérimentales, 2023 normale";
const U1 = M("U_1", "U₁"), U2 = M("U_2", "U₂"), ab = "<i>ab</i>";
const E17 = ["Une urne contient 10 boules indiscernables au toucher : Cinq boules blanches , trois boules rouges et deux boules vertes ( Voir figure ci-contre )", "On tire au hasard, simultanément, quatre boules de l’urne. […]", `Soit ${X} la variable aléatoire qui à chaque tirage associe le nombre de boules vertes tirées.`];
const E18 = `On répète l’expérience précédente trois fois avec remise dans l’urne des trois boules tirées après chaque tirage, et on considère la variable aléatoire ${X} qui est égale au nombre de fois de réalisation de l’événement <i>A</i>`;
const E25 = `On répète l’expérience précédente trois fois successives. On considère la variable aléatoire ${X} indiquant le nombre de fois que l’on réalise l’événement <i>A</i>.`;
const E23R = "Une urne contient quatre boules blanches et deux boules noires, indiscernables au toucher.";
const E23R2 = `Dans cette question, on tire des boules de l’urne, une après l’autre et sans remise et on arrête le tirage lorsqu’on obtient une boule blanche pour la première fois. Soit ${X} la variable aléatoire qui est égale au nombre de tirages effectués dans cette expérience.`;
const E23N = [`Une urne ${U1} contient six boules portant les nombres : 0 ; 0 ; 1 ; 1 ; 1 ; 2 et une urne ${U2} contient cinq boules portant les nombres : 1 ; 1 ; 1 ; 2 ; 2.`, "On suppose que les boules des deux urnes sont indiscernables au toucher.",
  `« On tire une boule de l’urne ${U1} et on note le nombre <i>a</i> qu’elle porte, puis on la met dans l’urne ${U2}, ensuite on tire une boule de l’urne ${U2} et on note le nombre <i>b</i> qu’elle porte ». […]`, `Soit ${X} la variable aléatoire qui associe à chaque résultat de l’expérience, le produit ${ab}`];
const U17 = { ...U0, u: "r17", ti: "L’urne du sujet", su: "On en tire quatre, simultanément" };
const V17 = [0, 1, 2, 3, 4, 5, 6, 7]; // les huit boules qui ne sont pas vertes

const STEPS = [

/* ===== 0. un jeu ===== */
{ cle: "jeu", beat: 0, scene: "des", set: { ...JEU },
  text: ["On lance un dé. Un 6 te donne 20 points.", "Avec une autre face, tu perds 5 points.", { t: "Tu joues 600 fois. Comment finis-tu ?", fort: true }],
  pari: { tranche: "longue", apres: { html: "Pour répondre, il faut un nombre pour chaque résultat, et la chance de chacun." }, ...BET([
    ["Avec bien plus de points", "Garde ton idée : on va la calculer."],
    ["Avec bien moins de points", "Garde ton idée : on va la calculer.", 1],
    ["À peu près comme au début", "Garde ton idée : on va la calculer."]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "loi", sujet: "compter un tirage", set: { ...D0 },
  text: ["Commence par la chance, avec une urne : trois boules rouges, deux blanches.", "On en tire deux simultanément. Voici les dix tirages possibles.", { t: "Quelle est la probabilité d’avoir deux rouges ?", fort: true }],
  pari: { reveal: [{ p: { s: RR, so: 1 }, d: 700 }], apres: { html: 'Ces dix tirages ont la même chance. C’est la méthode de <a href="/pilote/denombrement">Compter un tirage</a>.' }, ...VF([
    [F([3, 10]), true, "Oui : R₁R₂, R₁R₃ et R₂R₃, sur dix tirages."],
    [F([6, 10]), false, "3 sur 5, donc 6/10, c’est la part des rouges dans l’urne : la chance pour une seule boule.", "Montre du doigt les cases qui n’ont que des R."],
    [F([3, 20]), false, "20, c’est le nombre de tirages avec un ordre. Ici, chaque paire a une seule case.", "Combien de tirages vois-tu en tout ?"]]) } },

/* ===== 2. un nombre pour chaque tirage ===== */
{ cle: "nombre", beat: 2, scene: "loi", sujet: "ce que vaut X", set: { ...D0, cadre: 0 },
  text: [`À chaque tirage, on associe un nombre ${X} : le nombre de boules <b>rouges</b>.`, "Le tirage encadré est R₁B₂.", { t: "Que vaut X pour ce tirage ?", fort: true }],
  pari: { apres: { html: "X donne un nombre à chaque résultat. On dit que X est une [[variable-aleatoire|variable aléatoire]]." }, ...VF([
    ["1", true, "Oui : une seule rouge dans cette paire."],
    [F([1, 10]), false, "C’est la probabilité de cette case. X est un nombre de boules.", "Combien de R dans la case ?"],
    ["2", false, "Il y a deux boules, mais X ne compte que les rouges.", "Combien de R dans la case ?"]]) } },
{ cle: "valeurs", beat: 2, scene: "loi", sujet: "la liste des valeurs", set: { ...D0 },
  text: ["X est toujours le nombre de rouges parmi les deux boules.", { t: "Quelles valeurs X peut-elle prendre ?", fort: true }],
  pari: { apres: { html: "Commence toujours par cette liste. Sans elle, on oublie une valeur." }, ...VF([
    ["0, 1 et 2", true, "Oui : B₁B₂ n’a aucune rouge, et on ne tire que deux boules."],
    ["1 et 2", false, "Il existe un tirage sans aucune rouge.", "Regarde chaque case : y a-t-il toujours un R ?"],
    ["0, 1, 2 et 3", false, "Il y a trois rouges dans l’urne, mais on ne prend que deux boules.", "Combien de boules tires-tu ?"],
    ["1, 2 et 3", false, "Tu as numéroté les rouges de l’urne. X compte les rouges <b>tirées</b> : il y en a parfois zéro, et jamais trois.", "Combien de rouges au moins ? Combien au plus ?"]]) } },
{ cle: "ranger", beat: 2, scene: "loi", ctl: "ranger", set: { ...D0, ax: 1, cadre: 0 }, need: () => S.va.n >= POSES.length, needLabel: "Range les trois tirages",
  text: ["Chaque tirage va au-dessus de sa valeur de X.", { t: "Range le tirage encadré.", fort: true }] },
{ cle: "loi", beat: 2, scene: "loi", set: { ...D0, ax: 1, range: 3 },
  text: ["Trois tirages sont rangés. Les sept autres vont suivre.", { t: "À quoi vont ressembler les trois colonnes ?", fort: true }],
  pari: { apresScene: true, reveal: [{ p: { range: 10 }, d: 3400 }, { p: { cpt: 1 }, d: 600 }], apres: { tex: [tab([0, 1, 2], [[1, 10], [6, 10], [3, 10]])], html: "Ce sont les <b>tirages</b> qui ont la même chance, pas les valeurs : six tirages ont une rouge et une blanche, trois seulement ont deux rouges. C’est la [[loi-de-probabilite|loi de probabilité]] de X. Au bac, on l’écrit dans ce tableau : les valeurs en haut, les probabilités en bas." }, ...BET([
    ["Trois colonnes de même hauteur", REG_LOI],
    ["La plus haute au-dessus de 2", REG_LOI],
    ["La plus haute au-dessus de 1", REG_LOI, 1]]) } },
{ cle: "somme", beat: 2, scene: "loi", sujet: "la probabilité qui manque", set: { ...Z0, trou: [2] },
  text: [`${Z} est le nombre de buts d’une équipe en un match.`, "Voici sa loi. Une colonne manque.", { t: "Que vaut p(Z=2) ?", fort: true }],
  pari: { reveal: [{ p: { cpl: 1 }, d: 900 }], apres: { html: "Un contrôle gratuit : quand un tableau de loi est fini, <b>fais la somme</b>. Elle vaut 1." }, ...VF([
    [F([4, 10]), true, "Oui : chaque match est rangé une fois et une seule, donc la somme fait 1."],
    [F([1, 4]), false, "Quatre valeurs, mais pas la même chance pour chacune.", "Tous les matchs sont rangés : combien font les quatre colonnes ensemble ?"],
    [F([6, 10]), false, "C’est la somme des trois autres. Il faut ce qui manque pour aller à 1.", "Où sont rangés les matchs qui manquent ?"]]) } },
{ cle: "evenement", beat: 2, scene: "loi", sujet: "« au moins » dans une loi", set: { ...Z0 },
  text: ["On veut la probabilité de marquer <b>au moins</b> 2 buts.", `On l’écrit ${p("Z≥2")}.`, { t: "Que vaut-elle ?", fort: true }],
  pari: { reveal: [{ p: { s: [2, 3], so: 1 }, d: 700 }], ...VF([
    [F([6, 10]), true, "Oui : les colonnes de 2 et de 3, soit 4/10 + 2/10."],
    [F([2, 10]), false, "Tu as gardé Z = 3 seulement. « Au moins 2 » garde aussi 2.", "La valeur 2 convient-elle ?"],
    [F([4, 10]), false, "C’est exactement 2. Trois buts conviennent aussi.", "La valeur 3 convient-elle ?"]]) } },
{ cle: "gain", beat: 2, scene: "des", sujet: "la loi d’un gain", set: { ...JEU },
  text: [`Retour au jeu. ${G} est le nombre de points gagnés en une partie.`, { t: "Quelle est la loi de G ?", fort: true }],
  pari: { ...VF([
    ["p(G=20) = 1/6 et p(G=−5) = 5/6", true, "Oui : une face sur six donne 20, et une perte est une valeur négative."],
    ["p(G=20) = 1/6 et p(G=5) = 5/6", false, "Perdre 5 points, c’est G = −5.", "Avec un 3, ton total monte-t-il ou descend-il ?"],
    ["p(G=20) = 1/2 et p(G=5) = 1/2", false, "Deux valeurs, mais une seule face sur six donne 20. Et perdre 5 points, c’est −5.", "Combien de faces donnent 20 ?"],
    ["p(G=20) = 1/2 et p(G=−5) = 1/2", false, "Deux valeurs, mais une seule face sur six donne 20.", "Combien de faces donnent 20 ?"]]) } },

/* ===== 3. sur un grand nombre de parties ===== */
{ cle: "longue", beat: 3, scene: "des", sujet: "le total après 600 parties", set: { ...JEU, l: ["600 parties : environ 100 fois un 6"], n: 1 },
  text: ["Joue 600 fois : on attend environ cent 6.", "Chacune des autres parties te coûte 5 points.", { t: "Quel total attends-tu ?", fort: true }],
  pari: { reveal: [{ p: { l: ["gagnés : 100 × 20 = 2 000", "perdus : 500 × 5 = 2 500"] }, d: 1 }, { p: { n: 2 }, d: 600 }], apres: { html: "500 points perdus en 600 parties : tu finis avec bien moins de points. Cela fait −5/6 de point par partie, en moyenne." }, ...VF([
    ["Environ −500", true, "Oui : 100 × 20 = 2 000 gagnés, et 500 × 5 = 2 500 perdus."],
    ["Environ +1 500", false, "Tu as retiré 500, le nombre de parties perdues. Mais chacune coûte 5 points.", "Combien de <b>points</b> perds-tu en tout ?"],
    ["Environ 0", false, "Compare les points gagnés aux points perdus : les deux totaux sont différents.", "Calcule séparément ce que tu gagnes et ce que tu perds."]]) } },
{ cle: "esperance", beat: 3, scene: "table", sujet: "le calcul de l’espérance", set: { ...T0, R: [["*g*_{i}", "20", "−5"], ["*p*(*G* = *g*_{i})", "1/6", "5/6"]], ti: "La loi de G", su: "Les points gagnés en une partie" },
  text: ["En moyenne, on perd 5/6 de point par partie.", "On veut retrouver ce nombre sans jouer 600 fois, avec la loi seule.", { t: "Quelle ligne le donne ?", fort: true }],
  pari: { reveal: [{ p: { k: "20/6 − 25/6 = −5/6", ko: 1 }, d: 700 }], apres: { tex: [["E(X)=x_1p_1+x_2p_2+\\dots+x_np_n", "E(X) = x₁p₁ + x₂p₂ + … + xₙpₙ"]], html: "C’est l’[[esperance|espérance]] : la moyenne que l’on attend sur un très grand nombre de parties. Les x sont les valeurs de X, et les p leurs probabilités." }, ...VF([
    [M("20\\times\\frac16+(-5)\\times\\frac56", "20 × 1/6 + (−5) × 5/6"), true, "Oui : chaque valeur est multipliée par sa probabilité, puis on ajoute."],
    [M("20\\times\\frac12+(-5)\\times\\frac12", "20 × 1/2 + (−5) × 1/2"), false, "Ce serait vrai si l’on gagnait une fois sur deux.", "Gagne-t-on aussi souvent que l’on perd ?"],
    [M("20\\times\\frac16+(-5)\\times\\frac16", "20 × 1/6 + (−5) × 1/6"), false, "Cinq faces font perdre, pas une seule.", "Combien de faces font perdre ?"]]) } },
{ cle: "centre", beat: 3, scene: "loi", sujet: "l’espérance des buts", set: { ...Z0 },
  text: ["Retour aux buts : voici la loi de Z.", { t: "Que vaut son espérance ?", fort: true }],
  pari: { reveal: [{ p: { moy: 1 }, d: 1200 }], apres: { tex: [["\\begin{aligned}E(Z)&=0\\times\\tfrac1{10}+1\\times\\tfrac3{10}+2\\times\\tfrac4{10}+3\\times\\tfrac2{10}\\\\&=1{,}7\\end{aligned}", "E(Z) = 0 × 1/10 + 1 × 3/10 + 2 × 4/10 + 3 × 2/10 = 1,7"]], html: "Pose les colonnes sur la pointe : elles tiennent en équilibre. Personne ne marque 1,7 but : c’est une moyenne, pas un résultat." }, ...VF([
    ["1,7", true, "Oui : 0/10 + 3/10 + 8/10 + 6/10 = 17/10."],
    ["1,5", false, "C’est la moyenne de 0, 1, 2 et 3, sans leurs probabilités.", "Multiplie chaque valeur par sa probabilité."],
    ["2", false, "C’est la valeur la plus probable, pas la moyenne.", "Multiplie chaque valeur par sa probabilité."]]) } },
{ cle: "juste", beat: 3, scene: "des", sujet: "une espérance nulle", set: { ...JEU, g: ["−5", "−5", "−5", "−5", "−5", "?"], ti: "Un nouveau jeu" },
  text: ["On change le jeu. Cinq faces font toujours perdre 5 points.", "On veut une espérance nulle.", { t: "Combien un 6 doit-il rapporter ?", fort: true }],
  pari: { reveal: [{ p: { g: ["−5", "−5", "−5", "−5", "−5", "+25"], l: ["25 × 1/6 + (−5) × 5/6 = 0"] }, d: 1 }, { p: { n: 1 }, d: 600 }], ...VF([
    ["25 points", true, "Oui : un 6 doit payer cinq pertes de 5 points."],
    ["5 points", false, "Un 6 arrive cinq fois moins souvent que le reste. Il doit payer cinq pertes.", "Un 6 et une perte arrivent-ils aussi souvent ?"],
    ["30 points", false, "Tu as compté six pertes. Mais l’une des six faces est le 6.", "Combien de faces font perdre ?"]]) } },

/* ===== 4. autour de la moyenne ===== */
{ cle: "deux-jeux", beat: 4, scene: "loi", set: { ...L0, m: "deux", ti: "Deux jeux à pile ou face" },
  text: ["Le premier jeu fait gagner ou perdre 1 point.", "Le second fait gagner ou perdre 10 points.", { t: "Que dis-tu de ces deux jeux ?", fort: true }],
  pari: { reveal: [{ p: { ec: 1 }, d: 1200 }], apres: { html: "L’espérance dit où est le centre. Il faut un second nombre, pour dire si l’on s’en écarte beaucoup." }, ...BET([
    ["Même moyenne, mais pas le même jeu", "Oui : le même centre, mais les valeurs du second en sont plus loin.", 1],
    ["Même moyenne, donc le même jeu", "Les deux moyennes sont nulles, oui. Mais dans le second, on peut perdre dix fois plus."],
    ["Le second rapporte plus en moyenne", "Calcule : 10 × 1/2 + (−10) × 1/2 = 0, comme le premier."]]) } },
{ cle: "carres", beat: 4, scene: "table", sujet: "mesurer l’écart", set: { ...T0, R: [["écart", "−10", "+10"], ["probabilité", "1/2", "1/2"], ["?carré", "?100", "?100"]], ti: "Le second jeu", su: "Les écarts à la moyenne" },
  text: ["On veut un nombre qui dit si les valeurs sont loin du centre.", "Dans le premier jeu, les écarts sont −1 et +1. Dans le second, −10 et +10.", { t: "Quel calcul distingue les deux jeux ?", fort: true }],
  pari: { reveal: [{ p: { wo: 1 }, d: 800 }], apres: { html: "Cette moyenne des carrés est la [[variance]] V(X). Sa racine carrée est l’[[ecart-type|écart type]] σ(X) : ici, 10 points." }, ...VF([
    ["La moyenne des carrés des écarts", true, "Oui : 100 pour le second jeu, contre 1 pour le premier."],
    ["La moyenne des écarts, sans carré", false, "−10 et +10 s’annulent : elle vaut 0 pour les deux jeux.", "Fais ce calcul pour les deux jeux."],
    ["Le carré de la moyenne des écarts", false, "La moyenne des écarts vaut déjà 0, et son carré aussi.", "Fais ce calcul pour les deux jeux."]]) } },
{ cle: "moyenne-carres", beat: 4, scene: "table", sujet: "l’espérance de Z²", set: { ...T0, R: [["*Z* = *z*_{i}", "0", "1", "2", "3"], ["*p*(*Z* = *z*_{i})", "1/10", "3/10", "4/10", "2/10"], ["écart à 1,7", "−1,7", "−0,7", "0,3", "1,3"], ["carré", "2,89", "0,49", "0,09", "1,69"]], ti: "La variance de Z, par les écarts", f: ["*V*(*Z*) = 0,81"], n: 1 },
  text: ["Avec 1,7, les écarts sont longs à calculer.", `Un chemin plus court passe par ${M("E(Z^2)", "E(Z²)")}, la moyenne des carrés de Z. La valeur 0 ne rapporte rien : on ne l’écrit pas.`, { t: "Quelle ligne donne E(Z²) ?", fort: true }],
  pari: { apres: { tex: [["E(Z^2)=\\tfrac3{10}+\\tfrac{16}{10}+\\tfrac{18}{10}=3{,}7", "E(Z²) = 3/10 + 16/10 + 18/10 = 3,7"]] }, ...VF([
    [M("1^2\\times\\frac3{10}+2^2\\times\\frac4{10}+3^2\\times\\frac2{10}", "1² × 3/10 + 2² × 4/10 + 3² × 2/10"), true, "Oui : les valeurs sont au carré, les probabilités ne changent pas."],
    [M("1\\times(\\frac3{10})^2+2\\times(\\frac4{10})^2+3\\times(\\frac2{10})^2", "1 × (3/10)² + 2 × (4/10)² + 3 × (2/10)²"), false, "Tu as élevé les probabilités au carré.", "Qu’est-ce qui est au carré dans Z² ?"],
    [M("\\left(1\\times\\frac3{10}+2\\times\\frac4{10}+3\\times\\frac2{10}\\right)^2", "(1 × 3/10 + 2 × 4/10 + 3 × 2/10)²"), false, "C’est le carré de la moyenne. On veut la moyenne des carrés.", "Que fait-on d’abord : le carré, ou la moyenne ?"]]) } },
{ cle: "variance", beat: 4, scene: "table", sujet: "la formule de la variance", set: { ...T0, f: ["*E*(*Z*) = 1,7", "*E*(*Z*^{2}) = 3,7", "*V*(*Z*) = 0,81"], n: 3, ti: "Ce que l’on sait de Z" },
  text: ["Avec ces deux moyennes, on retrouve 0,81 en une ligne.", { t: "Laquelle ?", fort: true }],
  pari: { reveal: [{ p: { k: "3,7 − 2,89 = 0,81", ko: 1 }, d: 700 }], apres: { tex: [["V(X)=E(X^2)-\\left(E(X)\\right)^2", "V(X) = E(X²) − (E(X))²"], ["\\sigma(X)=\\sqrt{V(X)}", "σ(X) = √V(X)"]], html: "On l’admet : cette formule vaut pour toute variable aléatoire. Pour Z, l’écart type vaut 0,9 but." }, ...VF([
    [M("3{,}7-1{,}7^2", "3,7 − 1,7²"), true, "Oui : 3,7 − 2,89 = 0,81."],
    [M("3{,}7-1{,}7", "3,7 − 1,7"), false, "Cela donne 2. Il manque un carré sur E(Z).", "Fais le calcul : trouves-tu 0,81 ?"],
    [M("(3{,}7-1{,}7)^2", "(3,7 − 1,7)²"), false, "Cela donne 4. Le carré porte seulement sur E(Z).", "Fais le calcul : trouves-tu 0,81 ?"]]) } },
{ cle: "rappel", beat: 4, scene: "des", sujet: "retrouver une espérance", set: { ...F0, g: ["0", "0", "0", "0", "3", "3"], ti: "Un autre jeu", su: "Sous chaque face, les points" },
  text: ["Pause. Sans regarder en arrière.", `${Y} est le nombre de points gagnés en un lancer.`, { t: "Quelle est l’espérance de Y ?", fort: true }],
  verifie: { reveal: [{ p: { l: ["0 × 4/6 + 3 × 2/6 = 1"], n: 1 }, d: 700 }], ...VF([
    ["1", true, "Oui : 3 points, deux fois sur six. En moyenne, un point par lancer."],
    ["1,5", false, "C’est la moyenne de 0 et 3. Mais 0 arrive deux fois plus souvent.", "Combien de faces donnent 3 points ?"],
    [F([1, 3]), false, "C’est p(Y=3), une probabilité.", "Multiplie chaque valeur par sa probabilité."]]) } },

/* ===== 5. répéter la même expérience ===== */
{ cle: "chemin", beat: 5, scene: "arbre", sujet: "la probabilité d’un chemin", set: { ...A0, a: "chemin", ti: "Trois lancers d’un dé", su: "S : 5 ou 6. S barré : 1, 2, 3 ou 4" },
  text: ["Succès S : le dé donne 5 ou 6, soit 1/3.", `Échec ${ECHEC} : 2/3. Les lancers sont [[epreuves-independantes|indépendants]].`, `Voici un chemin : S, ${ECHEC}, ${ECHEC}.`, { t: "Quelle est sa probabilité ?", fort: true }],
  pari: { reveal: [{ p: { w: ["n0", "n1", "n2"], wo: 1 }, d: 900 }, { p: { ch: ["n2"], cho: 1, l: "1/3 × 2/3 × 2/3 = 4/27", lo: 1 }, d: 800 }], ...VF([
    [M("\\frac13\\times\\frac23\\times\\frac23", "1/3 × 2/3 × 2/3"), true, "Oui : le long d’un chemin, on multiplie. Chaque échec compte aussi."],
    [M("\\frac13\\times\\frac13\\times\\frac13", "1/3 × 1/3 × 1/3"), false, "C’est le chemin à trois succès. Ici, il y a deux échecs.", "Que se passe-t-il au deuxième lancer ?"],
    [M("\\frac13+\\frac13+\\frac13", "1/3 + 1/3 + 1/3"), false, "Tu trouves 1 : ce chemin serait certain. Et les deux échecs manquent.", "Le long d’un chemin, quelle opération fait-on ?"]]) } },
{ cle: "chemins", beat: 5, scene: "arbre", sujet: "exactement un succès", set: { ...A0, a: "trois", ti: "Trois lancers, tous les chemins", su: "Succès : 1/3 ; échec : 2/3" },
  text: ["On veut <b>exactement un</b> succès en trois lancers.", `Le chemin S, ${ECHEC}, ${ECHEC} convient, et sa probabilité est 4/27.`, { t: "Quelle est la probabilité cherchée ?", fort: true }],
  pari: { reveal: [{ p: { ch: feuilles(1), cho: 1 }, d: 1100 }, { p: { w: feuilles(1).map((f) => `t${f}`), wo: 1 }, d: 600 }], apres: { tex: [["3\\times\\dfrac{4}{27}=\\dfrac{12}{27}=\\dfrac{4}{9}", "3 × 4/27 = 12/27 = 4/9"]], html: "Les trois chemins ont les mêmes facteurs, dans un autre ordre : le même produit." }, ...VF([
    [M("3\\times\\frac{4}{27}", "3 × 4/27"), true, "Oui : le succès peut venir en premier, en deuxième ou en troisième."],
    [M("1\\times\\frac{4}{27}", "1 × 4/27"), false, "C’est un seul chemin. Le succès peut aussi venir plus tard.", "À quels rangs peut venir le succès ?"],
    [M("6\\times\\frac{4}{27}", "6 × 4/27"), false, "Six, ce sont les ordres de trois objets différents. Ici, les deux échecs sont pareils.", "À quels rangs peut venir le succès ?"]]) } },
{ cle: "combien", beat: 5, scene: "places", sujet: "le nombre de chemins", set: { six: 0, ti: "Quatre lancers" },
  text: ["Cette fois, quatre lancers et exactement deux succès.", "Un chemin, c’est le choix de deux rangs pour les succès.", { t: "Combien de chemins ?", fort: true }],
  pari: { reveal: [{ p: { six: 6 }, d: 2200 }], apres: { tex: [[`${C(4, 2)}=\\dfrac{4\\times 3}{2}=6`, "C(4,2) = 4 × 3 / 2 = 6"]] }, ...VF([
    ["6", true, "Oui : on choisit 2 rangs parmi 4, sans ordre."],
    ["12", false, "Tu as compté « rangs 1 et 3 », puis « rangs 3 et 1 ». C’est le même chemin.", "L’ordre des deux rangs compte-t-il ?"],
    ["8", false, "4 × 2 ne compte pas les paires de rangs. Écris-les.", "Mets un succès au rang 1. Où peut être l’autre ?"]]) } },
{ cle: "formule", beat: 5, scene: "arbre", sujet: "la formule de la loi binomiale", set: { ...A0, a: "quatre", ti: "Un des chemins à deux succès", su: "Succès : 1/3 ; échec : 2/3" },
  text: ["Toujours quatre lancers. X est le nombre de succès.", `Il y a ${M(C(4, 2), "C(4,2)")} chemins à deux succès, tous de même probabilité.`, { t: "Quelle ligne donne p(X=2) ?", fort: true }],
  pari: { reveal: [{ p: { w: ["n0", "n1", "n2", "n3"], wo: 1 }, d: 900 }, { p: { ch: ["n3"], cho: 1, l: "deux succès, deux échecs", lo: 1 }, d: 700 }], apres: { tex: [["p(X=k)=C_n^k\\,p^k(1-p)^{n-k}", "p(X=k) = C(n,k) × p^k × (1−p)^(n−k)"]], html: "X est le nombre de succès en <i>n</i> répétitions, et <i>p</i> la probabilité d’un succès. On dit que X suit la [[loi-binomiale|loi binomiale]] de paramètres <i>n</i> et <i>p</i>. Ici, p(X=2) = 24/81 = 8/27." }, ...VF([
    [M(`${C(4, 2)}\\left(\\frac13\\right)^2\\left(\\frac23\\right)^2`, "C(4,2) (1/3)² (2/3)²"), true, "Oui : le nombre de chemins, les deux succès, les deux échecs."],
    [M(`${C(4, 2)}\\left(\\frac13\\right)^2`, "C(4,2) (1/3)²"), false, "Il manque les deux échecs : ils doivent arriver aussi.", "Que se passe-t-il aux deux autres lancers ?"],
    [M(`${C(4, 2)}\\left(\\frac13\\right)^2\\left(\\frac13\\right)^2`, "C(4,2) (1/3)² (1/3)²"), false, "La probabilité d’un échec n’est pas 1/3.", "Avec quelles faces échoue-t-on ?"]]) } },
{ cle: "galton", beat: 5, scene: "loi", tag: "Pour aller plus loin · Londres, années 1870", set: { ...L0, m: "galton", ti: "Une planche à clous", su: "Quatre rangées de clous (celle de Galton en a plus)" },
  text: ["[[galton|Francis Galton]] fait tomber des billes sur une planche à clous.", "À chaque clou, une bille va à gauche ou à droite, avec la même chance.", { t: "Où arrivent le plus de billes ?", fort: true }],
  pari: { apresScene: true, reveal: [{ p: { b: 16 }, d: 4200 }, { p: { cpt: 1 }, d: 600 }], apres: { html: "Voici les 16 chemins possibles, une bille pour chacun. Six finissent au milieu : deux fois à gauche et deux fois à droite, dans n’importe quel ordre. Un seul va tout au bord de chaque côté. X est le nombre de fois où la bille va à droite : X suit la loi binomiale de paramètres 4 et 1/2." }, ...BET([
    ["Dans les cases du bord", REG_GALTON],
    ["Dans la case du milieu", REG_GALTON, 1],
    ["Autant dans chaque case", REG_GALTON]]) } },
{ cle: "reconnaitre", beat: 5, scene: "loi", set: { ...D0, ax: 1, range: 10, cpt: 1, l: `une copie : *p*(X=1) = C_{2}^{1} × 3/5 × 2/5 = 12/25`, lo: 1, su: "Deux boules, simultanément" },
  text: ["Pour compter les rouges, on peut aussi tirer les deux boules l’une après l’autre, <b>sans remise</b>.", "Une copie utilise la loi binomiale et trouve 12/25. Nos colonnes donnent 6/10.", { t: "Pourquoi la formule se trompe-t-elle ici ?", fort: true }],
  pari: { apres: { html: "Loi binomiale : la <b>même</b> expérience à deux issues, répétée un nombre <b>fixé</b> de fois, sans influence d’une fois sur l’autre." }, ...BET([
    ["Elle oublie un des deux ordres", `Les deux ordres y sont : c’est le facteur ${M(C(2, 1), "C(2,1)")} = 2.`],
    ["Il faut au moins trois tirages", "La formule marche aussi pour deux répétitions, si la première ne change pas la suite."],
    ["La première boule change la suite", "Oui : après une rouge, la chance d’une blanche est 2/4, pas 2/5.", 1]]) } },
{ cle: "cartes", beat: 5, scene: "table", sujet: "reconnaître une loi binomiale", set: { ...T0, f: ["La même expérience à chaque fois ?", "Un nombre de fois fixé d’avance ?", "Chaque fois, succès ou échec ?"], n: 3, ti: "Trois questions à poser" },
  text: ["Trois expériences. Pose-leur les trois questions.", { t: "Dans laquelle X suit-elle une loi binomiale ?", fort: true }],
  pari: { apres: { html: "Au bac, cherche ces mots : « on répète … fois », « successivement et avec remise »." }, ...VF([
    ["On tire quatre boules avec remise. X : nombre de rouges", true, "Oui : quatre fois la même urne, et rouge ou pas rouge."],
    ["On tire trois boules sans remise. X : nombre de rouges", false, "La chance de la suivante dépend de ce qui est déjà sorti.", "La première boule change-t-elle la suite ?"],
    ["On lance un dé jusqu’au premier 6. X : nombre de lancers", false, "Le nombre de lancers n’est pas fixé d’avance.", "Sait-on d’avance combien de fois on répète ?"]]) } },
{ cle: "moyenne-bin", beat: 5, scene: "des", sujet: "l’espérance d’une binomiale", set: { ...F0, g: ["", "", "", "", "S", "S"], ti: "Soixante lancers", su: "Succès S : 5 ou 6" },
  text: ["On lance un dé 60 fois. X est le nombre de 5 et de 6.", { t: "Que vaut E(X) ?", fort: true }],
  pari: { reveal: [{ p: { l: ["60 × 1/3 = 20"], n: 1 }, d: 700 }], apres: { tex: [["E(X)=np\\qquad V(X)=np(1-p)", "E(X) = np et V(X) = np(1−p)"], tab([0, 1, 2, 3], [[8, 27], [12, 27], [6, 27], [1, 27]])], html: "Ces deux formules sont pour la loi binomiale seulement. Contrôle avec trois lancers, dont voici la loi : E(X) = (12 + 12 + 3)/27 = 1. Et la formule donne 3 × 1/3 = 1." }, ...VF([
    ["20", true, "Oui : un lancer sur trois est un succès, sur 60 lancers."],
    ["30", false, "Succès ou échec, mais pas une chance sur deux.", "Quelle est la probabilité d’un succès ?"],
    [F([1, 3]), false, "C’est la probabilité pour un seul lancer. On attend un nombre de succès.", "Combien de lancers fais-tu ?"]]) } },

/* ===== 6. au bac ===== */
{ cle: "bac-geste", beat: 6, scene: "urne", tag: TAG17, sujet: "les valeurs avant tout calcul", set: { ...U17 }, html: () => enonce(...E17),
  text: ["Voici la question 2, notée 1,5 point : la loi de X, puis son espérance.", { t: "Quel est le premier geste ?", fort: true }],
  pari: { ...VF([
    ["Écrire que X prend les valeurs 0, 1 et 2", true, "Oui : quatre boules tirées, mais deux vertes seulement dans l’urne."],
    ["Écrire que X prend les valeurs 0, 1, 2, 3 et 4", false, "Tu as compté les boules tirées. L’urne n’a que deux vertes.", "Combien de vertes dans l’urne ?"],
    ["Écrire que X suit une loi binomiale", false, "Les quatre boules sont prises ensemble : rien n’est répété à l’identique.", "Refait-on plusieurs fois la même expérience ?"]]) } },
{ cle: "bac-copie", beat: 6, scene: "urne", tag: TAG17, sujet: "le calcul de p(X=2)", set: { ...U17 },
  text: [`Question 2 a) : « Montrer que ${M("p(X=2)=\\frac{2}{15}", "p(X=2) = 2/15")} ».`, "La première ligne est écrite.", { t: "Quel calcul compte les tirages qui conviennent ?", fort: true }],
  deriv: [{ tex: `\\text{Card}\\,\\Omega=${C(10, 4)}=210`, alt: "Card Ω = C(10,4) = 210", r: "Tirage simultané, boules indiscernables : tous les tirages ont la même chance." }],
  pari: { reveal: [{ p: { s: [8, 9], so: 1 }, d: 700 }], apres: { tex: [[`${C(2, 2)}\\times ${C(8, 2)}=1\\times 28=28`, "C(2,2) × C(8,2) = 1 × 28 = 28"], ["p(X=2)=\\dfrac{28}{210}=\\dfrac{2}{15}", "p(X=2) = 28/210 = 2/15"]] }, ...VF([
    [M(`${C(2, 2)}\\times ${C(8, 2)}`, "C(2,2) × C(8,2)"), true, "Oui : les deux vertes, puis deux boules parmi les huit autres."],
    [M(`${C(2, 2)}\\times ${C(10, 2)}`, "C(2,2) × C(10,2)"), false, "Les vertes sont déjà prises : il reste huit boules, pas dix.", "Parmi quelles boules choisit-on les deux autres ?"],
    [M(`${C(2, 2)}\\times ${C(5, 2)}`, "C(2,2) × C(5,2)"), false, "Tu as pris les deux autres parmi les blanches. Les rouges conviennent aussi.", "Parmi quelles boules choisit-on les deux autres ?"]]) } },
{ cle: "bac-zero", beat: 6, scene: "urne", tag: TAG17, sujet: "le calcul de p(X=0)", set: { ...U17, l: ["*p*(X=2) = 2/15", "*p*(X=1) = 8/15, trouvée à la question 1"], n: 2 },
  text: [`Question 2 b) : « Déterminer la loi de probabilité de la variable aléatoire ${X} […] »`, "Il reste p(X=0).", { t: "Quel calcul compte les tirages sans verte ?", fort: true }],
  pari: { reveal: [{ p: { s: V17, so: 1 }, d: 800 }], apres: { tex: [["p(X=0)=\\dfrac{70}{210}=\\dfrac{5}{15}", "p(X=0) = 70/210 = 5/15"]], html: "1 − 8/15 − 2/15 donne aussi 5/15. Mais compter laisse un contrôle : 5/15 + 8/15 + 2/15 = 1." }, ...VF([
    [M(`${C(8, 4)}=70`, "C(8,4) = 70"), true, "Oui : quatre boules parmi les huit qui ne sont pas vertes."],
    [M(`${C(8, 2)}=28`, "C(8,2) = 28"), false, "Tu n’as choisi que deux boules. On en tire quatre, sans aucune verte.", "Combien de boules faut-il choisir ?"],
    [M(`${C(10, 4)}-28=182`, "C(10,4) − 28 = 182"), false, "Tu as retiré les tirages à deux vertes. Il reste ceux qui en ont une.", "Combien de boules ne sont pas vertes ?"]]) } },
{ cle: "bac-controle", beat: 6, scene: "table", sujet: "contrôler un tableau", set: { ...T0, R: [TX, [PX, "5/210", "112/210", "28/210"]], ti: "Une copie inventée, sur la même urne" },
  text: ["Une autre copie donne cette loi. Elle contient une erreur.", "Tu n’as pas le temps de tout recompter.", { t: "Qu’est-ce qui montre l’erreur ?", fort: true }],
  pari: { reveal: [{ p: { k: "5 + 112 + 28 = 145, et non 210", ko: 1 }, d: 700 }], apres: { html: `Il manque 65 tirages. La copie a compté ${M(`${C(5, 4)}=5`, "C(5,4) = 5")} tirages sans verte : elle a oublié les rouges.` }, ...VF([
    ["La somme des trois cases", true, "Oui : elle fait 145/210. Une case au moins est fausse."],
    ["La case 112/210, trop grande", false, "Une probabilité peut dépasser 1/2. Seule, cette case ne dit rien.", "Quel contrôle porte sur toute la ligne ?"],
    ["Les trois cases, inégales", false, "Trois valeurs n’ont pas à avoir la même chance.", "Quel contrôle porte sur toute la ligne ?"]]) } },
{ cle: "bac-esperance", beat: 6, scene: "table", tag: TAG17, sujet: "rédiger l’espérance", set: { ...T0, R: [TX, [PX, "5/15", "8/15", "2/15"]], ti: "La loi de X" },
  text: [`Fin de la question 2 b) : « […] montrer que l’espérance mathématique ${EX("X")} est égale <span class="va-n">à ${M("\\frac45", "4/5")} »</span>.`, { t: "Quelle ligne le montre ?", fort: true }],
  pari: { reveal: [{ p: { k: "8/15 + 4/15 = 12/15 = 4/5", ko: 1 }, d: 700 }], ...VF([
    [M("0\\times\\frac5{15}+1\\times\\frac8{15}+2\\times\\frac2{15}", "0 × 5/15 + 1 × 8/15 + 2 × 2/15"), true, "Oui : chaque valeur fois sa probabilité."],
    [M("\\dfrac{0\\times\\frac5{15}+1\\times\\frac8{15}+2\\times\\frac2{15}}{3}", "(0 × 5/15 + 1 × 8/15 + 2 × 2/15) ÷ 3"), false, "Les probabilités font déjà la moyenne. On ne divise pas une seconde fois.", "Faut-il encore diviser ?"],
    [M("0\\times\\frac13+1\\times\\frac13+2\\times\\frac13", "0 × 1/3 + 1 × 1/3 + 2 × 1/3"), false, "Cela donne 1. Les trois valeurs n’ont pas la même chance.", "Relis les probabilités du tableau."]]) } },
{ cle: "seul-param", beat: 6, scene: "table", tag: TAG18, sujet: "les paramètres d’une binomiale", set: { ...T0, f: ["neuf boules, on en tire trois ensemble", "A : trois boules de même couleur", "*p*(A) = 1/6"], n: 3, ti: "L’expérience, et la question 1" }, html: () => enonce(E18),
  text: ["Un autre sujet : cette fois, c’est toi qui fais tout.", `Question 2 a) : « Déterminer les paramètres de la variable aléatoire binomiale ${X} ».`, { t: "Que réponds-tu ?", fort: true }],
  pari: { ...VF([
    [M("n=3\\text{ et }p=\\frac16", "n = 3 et p = 1/6"), true, "Oui : trois répétitions, et le succès est A."],
    [M("n=9\\text{ et }p=\\frac16", "n = 9 et p = 1/6"), false, "Neuf, c’est le nombre de boules. <i>n</i> compte les répétitions.", "Combien de fois refait-on l’expérience ?"],
    [M("n=9\\text{ et }p=\\frac13", "n = 9 et p = 1/3"), false, "Neuf, c’est le nombre de boules, et 1/3 la part de boules tirées. X compte les réalisations de A.", "Que compte X ?"]]) } },
{ cle: "seul-x2", beat: 6, scene: "arbre", tag: TAG18, sujet: "p(X=2), deux succès sur trois", set: { ...A0, a: "trois-2", ti: "Trois répétitions", su: "*n* = 3 et *p* = 1/6" },
  text: [`Question 2 b) : « Montrer que ${M("p(X=1)=\\frac{25}{72}", "p(X=1) = 25/72")} et calculer ${M("p(X=2)", "p(X=2)")} ».`, "Écris les deux calculs sur ta feuille.", { t: "Quel calcul donne p(X=2) ?", fort: true }],
  pari: { reveal: [{ p: { ch: feuilles(2), cho: 1 }, d: 1000 }, { p: { w: feuilles(2).map((f) => `t${f}`), wo: 1 }, d: 600 }], apres: { tex: [[`p(X=1)=${C(3, 1)}\\times\\tfrac16\\times\\left(\\tfrac56\\right)^2=\\tfrac{75}{216}=\\tfrac{25}{72}`, "p(X=1) = C(3,1) × 1/6 × (5/6)² = 75/216 = 25/72"], [`p(X=2)=${C(3, 2)}\\times\\left(\\tfrac16\\right)^2\\times\\tfrac56=\\tfrac{15}{216}=\\tfrac{5}{72}`, "p(X=2) = C(3,2) × (1/6)² × 5/6 = 15/216 = 5/72"]] }, ...VF([
    [M("3\\times\\frac1{36}\\times\\frac56", "3 × 1/36 × 5/6"), true, "Oui : trois chemins, et 5/216 pour chacun."],
    [M("1\\times\\frac1{36}\\times\\frac56", "1 × 1/36 × 5/6"), false, "C’est un seul chemin. L’échec peut venir en premier, en deuxième ou en troisième.", "Combien de chemins ont deux succès ?"],
    [M("3\\times\\frac1{36}\\times\\frac16", "3 × 1/36 × 1/6"), false, "Le dernier facteur est celui de l’échec, et un échec n’a pas une chance sur six.", "Quelle est la probabilité que A ne se réalise pas ?"]]) } },
{ cle: "seul-tableau", beat: 6, scene: "table", tag: TAG25, sujet: "compléter un tableau de loi", set: { ...T0, R: [["*X* = *x*_{i}", "0", "1", "2", "3"], [PX, "27/125", "?54/125", "?36/125", "?8/125"]], ti: "Le tableau du sujet", su: "On a déjà *p*(A) = 2/5" }, html: () => enonce(E25),
  text: ["Question 2 a) : « Recopier et compléter le tableau ci-dessous […] »", "Remplis les trois cases vides sur ta feuille.", { t: "Que vaut p(X=1) ?", fort: true }],
  pari: { reveal: [{ p: { wo: 1 }, d: 800 }], apres: { html: "Contrôle : 27 + 54 + 36 + 8 = 125. La somme fait bien 1." }, ...VF([
    [F([54, 125]), true, "Oui : 3 × 2/5 × (3/5)²."],
    [F([18, 125]), false, "C’est un seul chemin. A peut se réaliser la première, la deuxième ou la troisième fois.", "Combien de chemins ont une seule réalisation de A ?"],
    [F([36, 125]), false, "3 × (2/5)² × 3/5, c’est deux réalisations de A.", "Une fois A : combien de fois son contraire ?"]]) } },
{ cle: "seul-esperance", beat: 6, scene: "table", tag: TAG25, sujet: "l’espérance, par le chemin court", set: { ...T0, R: [["*X* = *x*_{i}", "0", "1", "2", "3"], [PX, "27/125", "54/125", "36/125", "8/125"]], ti: "La loi de X", su: "Trois répétitions, et *p*(A) = 2/5" },
  text: [`Question 2 b) : « Calculer l’espérance ${EX("X")} de la variable aléatoire ${X} ».`, { t: "Que trouves-tu ?", fort: true }],
  pari: { reveal: [{ p: { k: "(54 + 72 + 24)/125 = 150/125 = 6/5", ko: 1 }, d: 700 }], apres: { html: "Le tableau donne le même résultat : deux chemins, donc un contrôle." }, ...VF([
    [F([6, 5]), true, "Oui : X suit une loi binomiale, donc E(X) = 3 × 2/5."],
    [F([2, 5]), false, "C’est p(A), pour une seule fois.", "Combien de répétitions ?"],
    [F([3, 2]), false, "C’est la moyenne de 0, 1, 2 et 3, sans leurs probabilités.", "Quelle est la loi de X ?"]]) } },
{ cle: "seul-trois", beat: 6, scene: "urne", tag: TAG23R, sujet: "une binomiale que le sujet ne nomme pas", set: { ...U0, u: "r23", l: ["B : deux boules de même couleur", "*p*(B) = 7/15"], n: 2, ti: "L’urne du sujet", su: "On en tire deux, simultanément" }, html: () => enonce(E23R),
  text: ["Question 1 c) : « On répète cette expérience cinq fois en remettant dans l’urne les boules tirées, après chaque tirage. Quelle est la probabilité pour que l’événement <i>B</i> soit réalisé exactement trois fois. »", { t: "Quelle ligne écris-tu ?", fort: true }],
  pari: { apres: { html: "Le sujet ne nomme pas la loi. À toi de l’écrire : « le nombre de réalisations de B suit la loi binomiale de paramètres 5 et 7/15 »." }, ...VF([
    [M(`${C(5, 3)}\\left(\\frac7{15}\\right)^3\\left(\\frac8{15}\\right)^2`, "C(5,3) (7/15)³ (8/15)²"), true, "Oui : trois fois B, deux fois son contraire, et le choix des trois rangs."],
    [M(`${C(5, 3)}\\left(\\frac7{15}\\right)^2\\left(\\frac8{15}\\right)^3`, "C(5,3) (7/15)² (8/15)³"), false, "Ici, B se réalise deux fois seulement.", "Combien de fois B, et combien de fois son contraire ?"],
    [M("\\left(\\frac7{15}\\right)^3\\left(\\frac8{15}\\right)^2", "(7/15)³ (8/15)²"), false, "C’est un seul chemin, un seul ordre.", "À quels rangs B peut-il se réaliser ?"],
    [M(`${C(5, 3)}\\left(\\frac7{15}\\right)^3`, "C(5,3) (7/15)³"), false, "Il manque les deux fois où B ne se réalise pas.", "Que se passe-t-il aux deux autres répétitions ?"]]) } },
{ cle: "seul-arret", beat: 6, scene: "arbre", tag: TAG23R, sujet: "un tirage qui s’arrête", set: { ...A0, a: "arret", v: ["x1", "x2", "x3"], ti: "On s’arrête à la première blanche", su: "Quatre blanches (B), deux noires (N)" }, html: () => enonce(E23R2),
  text: ["Deux noires seulement : X vaut 1, 2 ou 3.", `Question 2 b) : « Montrer que ${M("p(X=2)=\\frac{4}{15}", "p(X=2) = 4/15")} ».`, { t: "Quelle ligne le montre ?", fort: true }],
  pari: { reveal: [{ p: { w: ["n1", "b2"], wo: 1 }, d: 900 }, { p: { ch: ["b2"], cho: 1 }, d: 700 }], apres: { html: "Pas de loi binomiale ici : l’urne change, et le nombre de tirages n’est pas fixé. On suit les chemins, à la main." }, ...VF([
    [M("\\frac26\\times\\frac45", "2/6 × 4/5"), true, "Oui : une noire, puis une blanche parmi les cinq boules qui restent. 8/30 = 4/15."],
    [M("\\frac26\\times\\frac46", "2/6 × 4/6"), false, "La première boule n’est pas remise : il en reste cinq.", "Combien de boules au second tirage ?"],
    [M(`${C(2, 1)}\\times\\frac26\\times\\frac46`, "C(2,1) × 2/6 × 4/6"), false, "C’est la formule binomiale. Mais un seul ordre convient : noire, puis blanche. Et l’urne change.", "Peut-on tirer la blanche d’abord, puis la noire ?"]]) } },
{ cle: "seul-loi", beat: 6, scene: "arbre", tag: TAG23R, sujet: "la loi d’un tirage qui s’arrête", set: { ...A0, a: "arret", v: ["x1", "x2", "x3", "n1", "b2"], ti: "On s’arrête à la première blanche", su: "Quatre blanches (B), deux noires (N)" },
  text: [`Question 2 c) : « Déterminer la loi de probabilité de la variable aléatoire ${X} ».`, "On a p(X=2) = 4/15. Calcule les deux autres.", { t: "Que vaut p(X=3) ?", fort: true }],
  pari: { reveal: [{ p: { w: ["b1", "n2", "b3"], wo: 1 }, d: 900 }, { p: { ch: ["b3"], cho: 1 }, d: 700 }], apres: { tex: [tab([1, 2, 3], [[10, 15], [4, 15], [1, 15]])], html: "La somme : 10 + 4 + 1 = 15. C’est bon." }, ...VF([
    [F([1, 15]), true, "Oui : noire, noire, puis forcément blanche. 2/6 × 1/5 × 1."],
    [F([11, 15]), false, "Tu as retiré 4/15 de 1. Il faut retirer aussi p(X=1).", "Quel chemin mène à X = 3 ?"],
    [F([1, 3]), false, "C’est 2/6 : une première noire. Il en faut une seconde.", "Quel chemin mène à X = 3 ?"]]) } },
{ cle: "seul-noire", beat: 6, scene: "table", tag: TAG23R, sujet: "traduire « au moins une noire »", set: { ...T0, R: [["*X* = *x*_{i}", "1", "2", "3"], [PX, "10/15", "4/15", "1/15"]], ti: "La loi de X", su: "X : le nombre de tirages jusqu’à la première blanche" },
  text: ["Question 2 d) : « Quelle est la probabilité d’obtenir au moins une boule noire ? »", { t: "Que trouves-tu ?", fort: true }],
  pari: { reveal: [{ p: { hl: [2, 3] }, d: 1 }], apres: { html: "Par le contraire, « blanche tout de suite » : <span class=\"va-n\">1 − 10/15</span> = 5/15 = 1/3." }, ...VF([
    [F([5, 15]), true, "Oui : une noire sort dès que X vaut 2 ou 3."],
    [F([1, 15]), false, "X = 2 commence aussi par une noire.", "Pour quelles valeurs de X une noire est-elle sortie ?"],
    [F([14, 15]), false, "Tu as retiré X = 3. Mais aucune noire, c’est X = 1.", "Quand n’y a-t-il aucune noire ?"]]) } },
{ cle: "seul-produit", beat: 6, scene: "arbre", tag: TAG23N, sujet: "une loi lue sur un arbre", set: { ...A0, a: "n23", v: ["a0", "a1", "a2"], ti: "D’abord la boule de U_{1}, puis celle de U_{2}", su: "*p*(X=0) = 1/3 et *p*(X=2) = 1/4" }, html: () => enonce(...E23N),
  text: ['Un sujet déjà vu dans <a href="/pilote/conditionnelles">Sachant que…</a>', `Question 3 b) : « Donner la loi de probabilité de ${X} […] »`, { t: "Que vaut p(X=4) ?", fort: true }],
  pari: { reveal: [{ p: { w: ["b0", "b1", "b2", "b3", "x0", "x1", "x2", "x3", "x4"], wo: 1 }, d: 900 }, { p: { ch: ["b3"], cho: 1 }, d: 700 }], apres: { tex: [tab([0, 1, 2, 4], [[4, 12], [4, 12], [3, 12], [1, 12]])], html: `Question 3 c), <i>M</i> : « le produit ${ab} est pair non nul ». Sa probabilité est 3/12 + 1/12 = 4/12, comme p(X=1).` }, ...VF([
    [F([1, 12]), true, `Oui : 2 puis 2, soit 1/6 × 3/6. ${U2} a reçu un 2.`],
    [F([1, 15]), false, `Tu as fait 1/6 × 2/5. ${U2} a une boule de plus, et elle porte un 2.`, `Écris le contenu de ${U2} après avoir reçu un 2.`],
    [F([1, 18]), false, `Tu as fait 1/6 × 2/6. La boule reçue porte un 2 : ${U2} en a maintenant trois.`, `Écris le contenu de ${U2} après avoir reçu un 2.`]]) } },
{ cle: "bac-redige", beat: 6, scene: "urne", tag: "Sciences expérimentales, 2022 rattrapage", sujet: "rédiger une loi de probabilité", set: { ...U0, u: "r22", ti: "L’urne du sujet", su: "On en tire trois, simultanément" }, d: 1,
  text: ["Une question neuve, à rédiger seul : c’est l’exercice 4 du sujet."],
  html: () => enonce("Une urne contient trois boules blanches, quatre boules rouges et cinq boules vertes, indiscernables au toucher.", "On tire au hasard et simultanément trois boules de l’urne.", `[…] 2) Soit la variable aléatoire ${X} qui associe à chaque tirage le nombre de boules vertes tirées`, `a) (1) Déterminer la loi de probabilité de ${X}`, "b) (0,5) Calculer la probabilité d’obtenir au moins deux boules vertes."),
  etats: [{ p: { l: ["*p*(X=0) = 7/44 et *p*(X=1) = 21/44", "*p*(X=2) = 14/44 et *p*(X=3) = 2/44"], n: 2 } }],
  redige: { sur: 1.5, p: { l: ["*p*(X=0) = 7/44 et *p*(X=1) = 21/44", "*p*(X=2) = 14/44 et *p*(X=3) = 2/44"], n: 2 },
    consigne: "Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.",
    indices: ["Combien de vertes peut-on tirer ? Écris toutes les valeurs de X, puis compte les tirages possibles.", "Pour chaque valeur <i>k</i> : <i>k</i> boules parmi les vertes, et les autres parmi les boules qui ne sont pas vertes."],
    lignes: [
      { t: `J’ai écrit que X prend les valeurs 0, 1, 2 et 3. J’ai compté les tirages, tous équiprobables : ${M(`${C(12, 3)}=220`, "C(12,3) = 220")}.`, p: 0.25 },
      { t: `J’ai calculé les quatre probabilités :<span style="display:block;padding-top:8px">${M(`p(X=0)=\\dfrac{${C(7, 3)}}{220}=\\dfrac{35}{220}`, "p(X=0) = C(7,3)/220 = 35/220")}</span><span style="display:block;padding-top:8px">${M(`p(X=1)=\\dfrac{5\\times ${C(7, 2)}}{220}=\\dfrac{105}{220}`, "p(X=1) = 5 × C(7,2)/220 = 105/220")}</span><span style="display:block;padding-top:8px">${M(`p(X=2)=\\dfrac{${C(5, 2)}\\times 7}{220}=\\dfrac{70}{220}`, "p(X=2) = C(5,2) × 7/220 = 70/220")}</span><span style="display:block;padding-top:8px">${M(`p(X=3)=\\dfrac{${C(5, 3)}}{220}=\\dfrac{10}{220}`, "p(X=3) = C(5,3)/220 = 10/220")}</span>`, p: 0.5 },
      { t: "J’ai présenté la loi, dans un tableau ou en quatre égalités. (Contrôle : <span class=\"va-n\">35 + 105 + 70 + 10 = 220</span>.)", p: 0.25 },
      { t: "J’ai traduit « au moins deux » par <span class='va-n'>X = 2</span> ou <span class='va-n'>X = 3</span>, et j’ai ajouté leurs probabilités.", p: 0.25 },
      { t: `J’ai calculé :<br>${M("p(X\\geq 2)=\\dfrac{80}{220}=\\dfrac{4}{11}", "p(X≥2) = 80/220 = 4/11")}.`, p: 0.25 }],
    note: "Les fractions simplifiées, 7/44, 21/44, 7/22 et 1/22, sont justes aussi. La question 1 du sujet donne déjà p(X = 1) : t’en servir est juste. Le sujet compte 1 point pour a et 0,5 point pour b. Le partage ligne par ligne est le nôtre." } },

/* ===== 7. bilan ===== */
{ cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Au jeu du dé, l’espérance vaut −5/6 : sur 600 parties, environ 500 points perdus.", { t: "Un nombre au hasard a une loi, et une moyenne.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  "variable-aleatoire": { t: "variable aléatoire", d: "Un nombre associé à chaque résultat d’une expérience : un nombre de boules rouges, un gain, un nombre de tirages. On la note souvent X." },
  "loi-de-probabilite": { t: "loi de probabilité", d: "La liste des valeurs de X, avec la probabilité de chacune. On l’écrit dans un tableau. La somme des probabilités vaut 1." },
  esperance: { t: "espérance", d: `La moyenne que l’on attend quand on répète l’expérience un très grand nombre de fois. Chaque valeur est multipliée par sa probabilité, puis on ajoute. On la note ${EX("X")}.` },
  variance: { t: "variance", d: `La moyenne des carrés des écarts à l’espérance. Elle est grande quand les valeurs sont loin du centre. Elle n’est jamais négative. On la note ${M("V(X)", "V(X)")}.` },
  "ecart-type": { t: "écart type", d: `La racine carrée de la variance, notée ${M("\\sigma(X)", "sigma de X")}. Il se lit dans la même unité que X : des points, des buts, des boules.` },
  "loi-binomiale": { t: "loi binomiale", d: "La loi du nombre de succès quand on répète <i>n</i> fois la même expérience, sans influence d’une fois sur l’autre. <i>p</i> est la probabilité d’un succès." },
  "epreuves-independantes": { t: "indépendants", d: "Le résultat d’un lancer ne change pas les chances du suivant. Un dé n’a pas de mémoire." },
  galton: { t: "Francis Galton", d: "Savant anglais (1822-1911). Sa planche à clous montre comment des hasards répétés donnent une forme régulière. Il est aussi le fondateur de l’eugénisme, une théorie qui prétendait trier les êtres humains : elle est fausse et a servi à justifier des crimes." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["savoir", "nombre", "valeurs", "somme", "evenement", "bac-geste", "bac-copie", "bac-zero", "bac-controle"], "une loi mal construite ou mal contrôlée", "l’exercice 1"],
  [["gain", "longue", "esperance", "centre", "juste", "rappel", "bac-esperance"], "l’espérance mal calculée", "l’exercice 2"],
  [["carres", "moyenne-carres", "variance"], "la variance sans le bon carré", "l’exercice 3"],
  [["chemin", "chemins", "combien", "formule", "moyenne-bin", "seul-x2", "seul-tableau", "seul-esperance", "seul-trois"], "la loi binomiale mal calculée", "l’exercice 4"],
  [["cartes", "seul-param"], "la loi binomiale mal reconnue", "l’exercice 5"],
  [["seul-arret", "seul-loi", "seul-noire", "seul-produit"], "une loi à lire sur un arbre", "l’exercice 6"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("jeu") != null) paris.push(ctx.rep("jeu") === 1 ? "tu avais vu juste pour le jeu du dé, avant tout calcul" : "le jeu du dé t’a surpris");
  if (ctx.rep("loi") != null) paris.push(ctx.rep("loi") === 2 ? "tu avais trouvé la colonne la plus haute" : "la forme des trois colonnes t’a surpris");
  if (ctx.rep("deux-jeux") != null) paris.push(ctx.rep("deux-jeux") === 0 ? "tu avais distingué les deux jeux" : "les deux jeux de même moyenne t’ont surpris");
  if (ctx.rep("galton") != null) paris.push(ctx.rep("galton") === 1 ? "tu avais vu les billes au milieu" : "la planche à clous t’a surpris");
  if (ctx.rep("reconnaitre") != null) paris.push(ctx.rep("reconnaitre") === 2 ? "tu avais vu pourquoi la formule se trompait" : "la formule mal utilisée t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, x, e]) => `<li>Un piège, ${x} : ${e}.</li>`).join("");
  return ty(`<p class="va-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="va-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="va-res">Dans les exercices, les nombres changent à chaque fois.</p><a class="lien-exos" href="/pilote/variable-aleatoire/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Avant, et après</div><p>Pour compter : <a href="/pilote/denombrement">Compter un tirage</a>. Pour les arbres : <a href="/pilote/conditionnelles">Sachant que…</a> En sciences mathématiques, il reste la fonction de répartition : ce sera la dernière leçon de probabilités.</p></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const CTL = {
  // un tirage à la fois : l'élève choisit sa valeur ; une valeur fausse se grise pour ce tirage et reçoit son retour
  ranger: { html: () => ty(`<p class="ctl-note" id="vamsg" aria-live="polite"></p><div class="ctl"><div class="va-listes" role="group" aria-label="Les valeurs de X">${[0, 1, 2].map((v) => `<button type="button" class="ctl-btn va-liste" data-v="${v}">X = ${v}</button>`).join("")}</div></div><div class="apres" id="vafin"></div>`),
    init(st) {
      const sc = scenes.loi, Q = S.va;
      const etat = () => ({ range: Q.n, cadre: Q.n < POSES.length ? Q.n : -1 });
      const poser = () => { const e = etat(); Object.assign(st.base, e); Object.assign(st.pre, e); };
      const sync = (msg) => {
        const fini = Q.n >= POSES.length;
        root.querySelectorAll("[data-v]").forEach((b) => { b.disabled = fini || Q.ko.includes(+b.dataset.v); });
        root.querySelector(".va-listes").hidden = fini;
        $("#vamsg").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "<b>Les trois tirages sont rangés.</b>" : `<b>${POSES[Q.n].q}</b>`));
        $("#vafin").innerHTML = fini ? ty("<p>Chaque tirage a une place, et une seule.</p>") : "";
      };
      root.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        if (Q.n >= POSES.length) return; const v = +b.dataset.v, P = POSES[Q.n];
        if (v === P.bon) { Q.n++; Q.ko = []; ctx.stop(); poser(); sc.p.cadre = st.base.cadre; ctx.tween(sc, { range: Q.n }, 700); sync("Oui."); ctx.majNav(); }
        else { Q.ko.push(v); sync(P.fx[v]); }
        const s = root.querySelector("[data-v]:not([disabled])"); if (s && document.activeElement !== b) s.focus({ preventScroll: true });
      }));
      poser(); Object.assign(sc.p, etat()); sc.render(); sync("");
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  reset() { neuf(); const st = STEPS.find((x) => x.cle === "ranger"); if (st.base) [st.base, st.pre].forEach((b) => { b.range = 0; b.cadre = 0; }); },
  plain: (s) => s.replace(/(\d+)\/(\d+)/g, "$1 sur $2").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de ").replace(/×/g, " fois ").replace(/S̄/g, "S barre") };
});
}
