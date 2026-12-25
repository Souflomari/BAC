/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Sachant que… » : probabilités conditionnelles et indépendance (maths, 2ᵉ Bac, toutes les filières), format v3.
 * Leçon 2 sur 4 des probabilités, après « Compter un tirage ». Plan d'auteur : docs/refonte/specs/probabilites-conditionnelles.md.
 * Les sujets cités, mot pour mot : docs/sujets/maths/probabilites-conditionnelles.md (2023 normale) et
 * docs/sujets/_incoming/maths-probabilites-espace-2010-2025.md (2018 et 2022 rattrapages, 2025 normale, relus sur le scan).
 * L'étape à rédiger : docs/sujets/maths/denombrement.md (2024 normale).
 *
 * Sept parties : un test positif (l'énigme) ; ce qu'il faut savoir ; une boule cachée (la figure-clé : ceux qui sortent du jeu) ;
 * deux temps, un arbre ; une autre urne (l'indépendance) ; le bac ; le bilan.
 * Les scènes : conditionnelles-scenes-{a,b}.js ; les valeurs (fractions et compte des cas) : conditionnelles-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./conditionnelles-autrement";
import { V, U10, CENT, CLASSE, ecr, red, outilsCd } from "./conditionnelles-outils";
import { scenesA } from "./conditionnelles-scenes-a";
import { scenesB } from "./conditionnelles-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsCd(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);

/* ---------- les formules ---------- */
const M = (tex, alt) => `<span class="m" data-tex="${tex}">${alt}</span>`;
const dt = ([a, b]) => `\\dfrac{${a}}{${b}}`;           // une fraction en TeX
const F = (f) => M(dt(f), ecr(f)), FR = (f) => F(red(f)); // la même en ligne ; FR : simplifiée
const er = (f) => ecr(red(f));
const p = (x) => M(`p(${x.replace(/∩/g, "\\cap ")})`, `p(${x.replace(/∩/g, " ∩ ")})`);
// un quotient de deux fractions, écrit en ligne : la barre du milieu ne se perd pas au téléphone
const QO = (f, g) => M(`${dt(f)}\\div${dt(g)}`, `(${ecr(f)}) / (${ecr(g)})`);

/* ---------- les cas, par leur rang dans la population ---------- */
const rangs = (L, t) => L.map((x, i) => (t(x) ? i : -1)).filter((i) => i >= 0);
const BLEUES = rangs(U10, (x) => x.c === "B"), DEUX = rangs(U10, (x) => x.n === 2), UN = rangs(U10, (x) => x.n === 1), RUN = rangs(U10, (x) => x.c === "R" && x.n === 1), ROUGES = rangs(U10, (x) => x.c === "R");
const SAINS = rangs(CENT, (x) => !x.positif), MALADE = rangs(CENT, (x) => x.malade);
const DROITIERS = rangs(CLASSE, (x) => !x.G), GL = rangs(CLASSE, (x) => x.G && x.L);

/* ---------- compléter l'arbre : quatre cadres, six fractions ---------- */
const ETIQ = ["1/4", "2/5", "2/4", "13/20", "2/20", "3/4"];
const PLACES = [
  { id: "b1", bon: "2/4", q: "La première est rouge. La seconde est blanche : quelle fraction ?", fx: { "2/5": "Il ne reste que quatre boules.", "1/4": "Une rouge est sortie. Combien de blanches reste-t-il ?", "3/4": "Combien de blanches reste-t-il, sur quatre boules ?", "2/20": "Ici, on remplit une branche, pas le bout d’un chemin.", "13/20": "Compte les blanches qui restent, puis toutes les boules qui restent." } },
  { id: "b2", bon: "3/4", q: "La première est blanche. La seconde est rouge : quelle fraction ?", fx: { "2/5": "Il ne reste que quatre boules.", "1/4": "Une blanche est sortie. Combien de rouges reste-t-il ?", "2/4": "Les rouges sont encore toutes là.", "2/20": "Ici, on remplit une branche, pas le bout d’un chemin.", "13/20": "Compte les rouges qui restent, puis toutes les boules qui restent." } },
  { id: "b3", bon: "1/4", q: "La première est blanche. La seconde aussi : quelle fraction ?", fx: { "2/5": "Il ne reste que quatre boules.", "3/4": "Une blanche est sortie. Que reste-t-il ?", "2/4": "Une blanche est sortie. Que reste-t-il ?", "2/20": "Ici, on remplit une branche, pas le bout d’un chemin.", "13/20": "Compte les blanches qui restent, puis toutes les boules qui restent." } },
  { id: "c3", bon: "2/20", q: "Au bout du chemin blanche, puis blanche : quelle fraction ?", fx: { "13/20": "Tu as ajouté 2/5 et 1/4. Le long d’un chemin, on multiplie.", "2/5": "C’est la première branche seule. Suis le chemin jusqu’au bout.", "1/4": "C’est la seconde branche seule. Suis le chemin depuis le début.", "2/4": "Suis le chemin du bas : quelles sont ses deux branches ?", "3/4": "Suis le chemin du bas : quelles sont ses deux branches ?" } },
];
const neuf = () => { S.ar = { n: 0, ko: [] }; };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Le test est positif", court: "Test" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Une boule cachée", court: "Cachée" }, { name: "Deux temps, un arbre", court: "Arbre" },
  { name: "Une autre urne", court: "Urne" }, { name: "Au bac : à toi", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const J0 = { pop: "dix", hors: [], sort: 0, s: [], so: 0, l: [], n: 0, res: 1, sg: 0, cas: 0, su: "" };
const D0 = { ...J0, ti: "Une urne de dix boules", su: "Le nombre est écrit sur la boule" };
const A0 = { v: [], w: [], wo: 0, pl: {}, cur: "", ch: [], cho: 0, ho: [], hoo: 0, l: "", lo: 0, z: 0 };
const SANS = { ...A0, a: "sans", ti: "Deux boules, l’une après l’autre, sans remise", su: "Trois rouges (R), deux blanches (B)" };
const T0 = { l: [], n: 0, k: "", ko: 0, su: "" };
const B4 = ["b0", "b1", "b2", "b3"], C4 = ["c0", "c1", "c2", "c3"];
const cite = (...L) => `<blockquote class="cd-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const enonce = (...t) => ty(`<p class="cd-src">Le sujet :</p>${cite(...t)}`);
const TAG18 = "Sciences expérimentales, 2018 rattrapage", TAG23 = "Sciences expérimentales, 2023 normale", TAG22 = "Sciences expérimentales, 2022 rattrapage", TAG25 = "Sciences expérimentales, 2025 normale";
const U1 = M("U_1", "U₁"), U2 = M("U_2", "U₂");
const E18 = ["Une urne contient 12 boules indiscernables au toucher : 3 boules de couleur rouge portant chacune le nombre 1 , et 3 boules de couleur rouge portant chacune le nombre 2 , et 6 boules de couleur verte portant chacune le nombre 2", "On tire au hasard et simultanément deux boules de l’urne."];
const E23 = [`Une urne ${U1} contient six boules portant les nombres : 0 ; 0 ; 1 ; 1 ; 1 ; 2 et une urne ${U2} contient cinq boules portant les nombres : 1 ; 1 ; 1 ; 2 ; 2.`, "On suppose que les boules des deux urnes sont indiscernables au toucher.", `« On tire une boule de l’urne ${U1} et on note le nombre <i>a</i> qu’elle porte, puis on la met dans l’urne ${U2}, ensuite on tire une boule de l’urne ${U2} et on note le nombre <i>b</i> qu’elle porte ».`];
const E22 = "Une urne contient trois boules blanches, quatre boules rouges et cinq boules vertes, indiscernables au toucher. On tire au hasard et simultanément trois boules de l’urne.";
const E25 = "Une urne contient six boules indiscernables au toucher : Quatre boules blanches numérotées : 0 ; 1 ; 1 ; 1 et deux boules noires numérotées : 0 ; 1";
const J18 = { ...J0, pop: "r18", ti: "L’urne du sujet", su: "Six rouges, six vertes" };
const N23 = { ...A0, a: "n23", ti: "D’abord la boule de U_{1}, puis celle de U_{2}", su: "Dans chaque rond, le nombre tiré" };

const STEPS = [

/* ===== 0. le test ===== */
{ cle: "test", beat: 0, scene: "jeu", set: { ...J0, pop: "cent", ti: "Cent personnes", su: "Une situation inventée, avec des nombres simples" },
  text: ["Sur ces 100 personnes, une seule est malade, et le test la trouve.", "Il se trompe 9 fois : 9 personnes saines ont aussi un test positif.", "Tu es l’une des 100, prise au hasard. Ton test est positif.", { t: "Quelle est la probabilité que tu sois malade ?", fort: true }],
  pari: { tranche: "retour", apres: { html: "D’abord, une question plus simple." }, ...BET([
    ["Plus de 90 %", "Garde ton idée : on va apprendre à compter."],
    ["Environ 50 %", "Garde ton idée : on va apprendre à compter."],
    ["Environ 10 %", "Garde ton idée : on va apprendre à compter.", 1]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "jeu", sujet: "deux conditions à la fois", set: { ...D0 },
  text: ["Dix boules, [[indiscernables]] au toucher. On en tire une.", "Certaines sont rouges, certaines portent le 1.", { t: "Quelle est la probabilité de tirer une boule rouge <b>qui porte le 1</b> ?", fort: true }],
  pari: { reveal: [{ p: { s: RUN, so: 1 }, d: 700 }], apres: { tex: [[`p(R\\cap N)=${dt(V.rn)}`, `p(R ∩ N) = ${ecr(V.rn)}`]], html: "R : la boule est rouge. N : elle porte le 1. Les deux à la fois : c’est l’intersection." }, ...VF([
    [F(V.rn), true, "Oui : quatre boules sont rouges et portent le 1, sur dix."],
    [F(V.prod10), false, "6/10 × 5/10 donne 3/10, mais quatre boules conviennent. Ce produit ne marche pas toujours.", "Montre du doigt les boules qui conviennent."],
    [F(V.rouN), false, "Tu as pris les rouges <b>ou</b> les 1. Ici, il faut les deux à la fois.", "Une rouge qui porte le 2 convient-elle ?"]]) } },

/* ===== 2. une boule cachée ===== */
{ cle: "sachant", beat: 2, scene: "jeu", set: { ...D0 },
  text: ["Je tire une boule et je la cache dans ma main.", "Je te dis : « elle est rouge ».", { t: "Quelle est maintenant la probabilité qu’elle porte le 1 ?", fort: true }],
  pari: { reveal: [{ p: { hors: BLEUES, sort: 1 }, d: 1600 }, { p: { s: RUN, so: 1 }, d: 700 }], apres: { tex: [[`p(N/R)=${dt(V.nSr)}`, `p(N/R) = ${ecr(V.nSr)}`]], html: "On lit « p de N [[sachant]] R ». Les six boules qui restent ont la même chance : on peut recompter." }, ...BET([
    [F(V.n), "C’était vrai avant. Tu sais maintenant qu’elle n’est pas bleue : quatre boules sont exclues."],
    [F(V.nSr), "Oui : il ne reste que les six rouges, et quatre portent le 1.", 1],
    [F(V.rn), "Quatre boules conviennent, mais pas sur dix. Les bleues ne sont plus possibles."]]) } },
{ cle: "formule", beat: 2, scene: "jeu", sujet: "la formule de p(N/R)", set: { ...D0, hors: BLEUES, sort: 1, s: RUN, so: 1, su: "La boule cachée est rouge" },
  text: ["On a compté 4 boules parmi 6.", `Dans l’urne entière : ${p("R∩N")} = ${ecr(V.rn)}, ${p("R")} = ${ecr(V.r)} et ${p("N")} = ${ecr(V.n)}.`, { t: "Quel calcul redonne 4/6 ?", fort: true }],
  pari: { apres: { tex: [["p(N/R)=\\dfrac{p(R\\cap N)}{p(R)}", "p(N/R) = p(R ∩ N) / p(R)"]], html: "En bas, toujours l’événement <b>que l’on sait</b>. Les dixièmes du haut et du bas se simplifient." }, ...VF([
    [QO(V.rn, V.r), true, "Oui : la part des deux à la fois, rapportée à la part des rouges."],
    [QO(V.n, V.r), false, "La barre de p(N/R) ne dit pas de diviser p(N) par p(R). Un des 1 est bleu : il ne compte plus.", "Combien de boules sont rouges <b>et</b> portent le 1 ?"],
    [QO(V.rn, V.n), false, "5/10, c’est la part des 1. On sait « rouge », pas « 1 ».", "Quelle information a-t-on donnée ?"]]) } },
{ cle: "sens", beat: 2, scene: "jeu", sujet: "l’information après la barre", set: { ...D0, hors: BLEUES },
  text: ["Je remets la boule, j’en tire une autre et je la cache.", "Cette fois, je te dis : « elle porte le 1 ».", { t: "Quelle est la probabilité qu’elle soit rouge ?", fort: true }],
  pari: { reveal: [{ p: { hors: DEUX, sort: 1 }, d: 1600 }, { p: { s: RUN, so: 1 }, d: 700 }], apres: { tex: [[`p(R/N)=${dt(V.rSn)}\\qquad p(N/R)=${dt(V.nSr)}`, `p(R/N) = ${ecr(V.rSn)} et p(N/R) = ${ecr(V.nSr)}`]], html: "Le même haut, 4. Pas le même bas." }, ...VF([
    [F(V.rSn), true, "Oui : il reste les cinq boules qui portent le 1, et quatre sont rouges."],
    [F(V.nSr), false, "C’est l’autre question : le 1 sachant rouge. Ici, ce sont les 2 qui sortent du jeu.", "Quelles boules sont maintenant exclues ?"],
    [F(V.r), false, "C’était vrai avant l’information.", "Quelles boules sont maintenant exclues ?"]]) } },
{ cle: "lire", beat: 2, scene: "table", sujet: "un pourcentage à traduire", set: { ...T0, l: ["Dans un lycée,", "« 30 % des internes", "font du théâtre »"], n: 3, ti: "Une phrase à traduire" },
  text: ["On choisit un élève de ce lycée au hasard.", "I : l’élève est interne. T : l’élève fait du théâtre.", { t: "Quelle probabilité vaut 0,3 ?", fort: true }],
  pari: { reveal: [{ p: { k: "30 % de qui ? Des internes", ko: 1 }, d: 700 }], apres: { html: "Demande-toi : 30 % <b>de qui</b> ? Ce groupe va après la barre. « Parmi les internes, 30 % font du théâtre » dit la même chose." }, ...VF([
    [p("T/I"), true, "Oui : 30 % <b>des internes</b>. On regarde seulement les internes."],
    [p("I/T"), false, "Ce serait : 30 % de ceux qui font du théâtre sont internes.", "30 % de qui ?"],
    [p("I∩T"), false, "Ce serait : 30 % de tout le lycée.", "30 % de qui ?"]]) } },
{ cle: "retour", beat: 2, scene: "jeu", sujet: "le test positif", set: { ...J0, pop: "cent", sg: 1, ti: "Retour au test", su: "Le signe + marque un test positif" },
  text: ["Une seule de ces 100 personnes est malade, et le test la trouve.", "Tu es l’une des 100, prise au hasard. Ton test est positif.", { t: "Quelle est la probabilité que tu sois malade ?", fort: true }],
  pari: { reveal: [{ p: { hors: SAINS, sort: 1 }, d: 2000 }, { p: { s: MALADE, so: 1 }, d: 700 }], apres: { tex: [[`p(\\text{malade}/\\text{positif})=${dt(V.test)}`, `p(malade/positif) = ${ecr(V.test)}`]], html: "Et p(positif/malade) = 1 : le test trouve toujours la malade. Le même haut, 1. Pas le même bas. Ici, un test positif ne dit pas encore que l’on est malade." }, ...VF([
    [F(V.test), true, "Oui : dix tests positifs, une seule malade. Les neuf autres sont en bonne santé : ce sont des [[faux-positif|faux positifs]]."],
    [F(V.avant), false, "C’était vrai avant le test. Quatre-vingt-dix personnes viennent de sortir du jeu.", "Qui est encore possible ?"],
    [F(V.bonTest), false, "C’est la part des bons résultats, malade et bien portants ensemble. Ton test à toi est positif.", "Combien de personnes portent un + ?"]]) } },

/* ===== 3. deux temps, un arbre ===== */
{ cle: "deux-temps", beat: 3, scene: "arbre", sujet: "la seconde branche de l’arbre", set: { ...SANS, v: ["a0", "a1"] },
  text: ["On tire deux boules, l’une après l’autre, sans remise.", "Chaque trait de l’[[arbre-pondere|arbre]] est un tirage possible, avec sa probabilité.", "La première est rouge.", { t: "Quelle est la probabilité que la seconde soit rouge aussi ?", fort: true }],
  pari: { reveal: [{ p: { w: ["b0"], wo: 1 }, d: 800 }], apres: { html: `Une branche du second étage porte toujours un <b>sachant</b>. Ici : ${M("p(R_2/R_1)", "p(R₂/R₁)")}, la seconde rouge sachant la première rouge.` }, ...VF([
    [F([2, 4]), true, "Oui : il reste quatre boules, dont deux rouges."],
    [F([3, 5]), false, "L’urne a changé : une rouge est sortie.", "Que contient l’urne maintenant ?"],
    [F([2, 5]), false, "Deux rouges, oui, mais sur combien de boules ?", "Combien de boules reste-t-il ?"]]) } },
{ cle: "multiplier", beat: 3, scene: "arbre", sujet: "le long d’un chemin", set: { ...SANS, v: ["a0", "a1", "b0"] },
  text: ["3 tirages sur 5 commencent par une rouge.", "Parmi eux, 2 sur 4 continuent par une rouge.", { t: "Quelle est la probabilité d’avoir deux rouges ?", fort: true }],
  pari: { reveal: [{ p: { ch: [0], cho: 1, w: ["c0"] }, d: 900 }, { p: { wo: 1 }, d: 600 }], apres: { tex: [["p(R_1\\cap R_2)=p(R_1)\\times p(R_2/R_1)", "p(R₁ ∩ R₂) = p(R₁) × p(R₂/R₁)"]], html: 'C’est la règle du chemin : le long d’un chemin, on multiplie. La leçon <a href="/pilote/denombrement">Compter un tirage</a> trouvait aussi 3/10, en comptant des paires.' }, ...VF([
    [F(V.rr), true, "Oui : une part d’une part, 3/5 × 2/4 = 6/20 = 3/10."],
    [F([11, 10]), false, "Tu as ajouté 3/5 et 2/4. C’est plus que 1. On prend une part d’une part : on multiplie.", "Une probabilité peut-elle dépasser 1 ?"],
    [F([2, 4]), false, "C’est vrai seulement si la première est déjà rouge.", "La première est-elle toujours rouge ?"]]) } },
{ cle: "arbre", beat: 3, scene: "arbre", ctl: "placer", set: { ...SANS, v: ["a0", "a1", "b0", "c0"], cur: "b1" }, need: () => S.ar.n >= PLACES.length, needLabel: "Remplis les quatre cadres",
  text: ["L’urne avait trois rouges et deux blanches.", { t: "Trouve la fraction du cadre en couleur.", fort: true }] },
{ cle: "bouts", beat: 3, scene: "arbre", sujet: "ajouter les chemins", set: { ...SANS, v: ["a0", "a1", ...B4, ...C4] },
  text: ["L’arbre est complet. On ne regarde que la <b>seconde</b> boule.", { t: "Quelle est la probabilité qu’elle soit rouge ?", fort: true }],
  pari: { reveal: [{ p: { ch: [0, 2], cho: 1 }, d: 900 }, { p: { l: "6/20 + 6/20 = 12/20 = 6/10", lo: 1 }, d: 600 }], apres: { html: "6/10, comme la première boule. Tant qu’on ne sait rien de la première, la seconde a la même chance d’être rouge." }, ...VF([
    [F(V.r2), true, "Oui : rouge puis rouge, ou blanche puis rouge. On ajoute les bouts des deux chemins."],
    [F(V.rr), false, "C’est un seul des deux chemins.", "La première boule était-elle forcément rouge ?"],
    [F([5, 8]), false, "Tu as pris le milieu entre 2/4 et 3/4. Mais commencer par une rouge est plus fréquent que par une blanche.", "Quels chemins finissent par une rouge ?"]]) } },
{ cle: "totales", beat: 3, scene: "arbre", sujet: "un dé, puis une urne", set: { ...A0, a: "de", ti: "Un dé, puis une urne", su: "Dé : 1 ou 2, urne U ; sinon, urne V" },
  text: ["On lance un dé équilibré. Avec 1 ou 2, on tire une boule dans l’urne U : trois rouges, une blanche.", "Sinon, on tire dans l’urne V : une rouge, trois blanches.", { t: "Quel calcul donne la probabilité de tirer une rouge ?", fort: true }],
  pari: { reveal: [{ p: { w: ["a0", "a1", ...B4, ...C4], wo: 1 }, d: 900 }, { p: { ch: [0, 2], cho: 1 }, d: 800 }, { p: { l: `${ecr(V.ur)} + ${ecr(V.vr)} = ${er(V.deR)}`, lo: 1 }, d: 600 }], apres: { tex: [["p(R)=p(U)\\times p(R/U)+p(V)\\times p(R/V)", "p(R) = p(U) × p(R/U) + p(V) × p(R/V)"]], html: "C’est la formule des [[probabilites-totales|probabilités totales]] : tous les chemins qui finissent par « rouge »." }, ...VF([
    [M("\\frac13\\times\\frac34+\\frac23\\times\\frac14", "1/3 × 3/4 + 2/3 × 1/4"), true, "Oui : deux chemins, et on ajoute leurs bouts."],
    [M("\\frac12\\times\\frac34+\\frac12\\times\\frac14", "1/2 × 3/4 + 1/2 × 1/4"), false, "Les deux urnes n’ont pas la même chance : deux faces du dé contre quatre.", "Avec quelles faces tire-t-on dans U ?"],
    [M("\\left(\\frac13+\\frac34\\right)\\times\\left(\\frac23+\\frac14\\right)", "(1/3 + 3/4) × (2/3 + 1/4)"), false, "Les opérations sont échangées. Le long d’un chemin, on multiplie ; entre les chemins, on ajoute.", "Suis d’abord un seul chemin : U, puis rouge."]]) } },
{ cle: "rebours", beat: 3, scene: "arbre", sujet: "remonter l’arbre", set: { ...A0, a: "de", v: ["a0", "a1", ...B4, ...C4], ti: "Un dé caché, puis une urne", su: "Dé : 1 ou 2, urne U ; sinon, urne V" },
  text: ["Quelqu’un a lancé le dé sans te le montrer.", "La boule tirée est rouge.", { t: "Quelle est la probabilité qu’elle vienne de U ?", fort: true }],
  pari: { reveal: [{ p: { ho: [1, 3], hoo: 1 }, d: 1500 }, { p: { ch: [0], cho: 1 }, d: 700 }], apres: { tex: [[`p(U/R)=\\dfrac{p(U\\cap R)}{p(R)}=${dt(V.ur)}\\div${dt([5, 12])}=${dt(V.uSr)}`, `p(U/R) = p(U ∩ R) / p(R) = (${ecr(V.ur)}) / (5/12) = ${ecr(V.uSr)}`]], html: "Le même geste qu’avec la boule cachée : garder ce qui reste possible. Ce calcul à rebours porte un nom : [[bayes|Bayes]]." }, ...VF([
    [F(V.uSr), true, "Oui : le chemin rouge qui passe par U pèse 3/12, sur 5/12 pour tous les chemins rouges."],
    [F([3, 4]), false, "C’est p(R/U) : rouge sachant U. On cherche U sachant rouge.", "Que sais-tu, et que cherches-tu ?"],
    [F([1, 3]), false, "C’était vrai avant de voir la boule. U donne plus souvent une rouge : la voir te renseigne.", "Quels chemins finissent par rouge ?"]]) } },
{ cle: "portes", beat: 3, scene: "jeu", tag: "Pour aller plus loin · États-Unis, 1990", set: { ...J0, res: 0, pop: "portes", ti: "Une voiture, deux chèvres", su: "Une seule porte cache la voiture" },
  text: ["La voiture est placée au hasard. Tu choisis la porte 1.", "L’animateur sait où elle est. Il ouvre <b>toujours</b> une autre porte, avec une chèvre.", "Il te propose de changer.", { t: "Que vaut-il mieux faire ?", fort: true }],
  pari: { reveal: [{ p: { cas: 5 }, d: 3200 }], apres: { html: "Trois cas de même chance : changer gagne dans deux. En 1990, le magazine <i>Parade</i> publie la réponse : il vaut mieux changer. Des milliers de lecteurs écrivent qu’elle est fausse, dont près de mille titulaires d’un doctorat. Elle est juste." }, ...BET([
    ["Garder sa porte", "Ta porte avait une chance sur trois au départ. Il ouvre une chèvre dans tous les cas : cela ne l’améliore pas."],
    ["Changer de porte", "Oui : ton premier choix est faux deux fois sur trois. Dans ces deux cas, changer te donne la voiture.", 1],
    ["Peu importe, c’est pareil", "Tu as recompté les portes. Mais les deux qui restent n’ont plus la même chance : il a choisi laquelle ouvrir en sachant où est la voiture."]]) } },
{ cle: "rappel", beat: 3, scene: "jeu", sujet: "retrouver qui sort du jeu", set: { ...J0, res: 1, pop: "classe", ti: "Vingt élèves", su: "L : porte des lunettes, G : est gaucher" },
  text: ["Pause. Sans regarder en arrière.", "On choisit un élève au hasard : il est gaucher.", { t: "Quelle est la probabilité qu’il porte des lunettes ?", fort: true }],
  verifie: { reveal: [{ p: { hors: DROITIERS, sort: 1 }, d: 1500 }, { p: { s: GL, so: 1 }, d: 700 }], ...VF([
    [F(V.classe), true, "Oui : cinq gauchers, dont trois à lunettes."],
    [F(V.classeInv), false, "C’est gaucher sachant lunettes. On sait « gaucher ».", "Qui sort du jeu ?"],
    [F(V.lunettes), false, "C’était vrai avant de savoir qu’il est gaucher.", "Qui sort du jeu ?"]]) } },

/* ===== 4. une autre urne ===== */
{ cle: "rien-change", beat: 4, scene: "jeu", set: { ...J0, pop: "douze", ti: "Une nouvelle urne : douze boules", su: "Le nombre est écrit sur la boule" },
  text: ["Je tire une boule de cette urne et je la cache.", "Je te dis : « elle est rouge ».", { t: "La probabilité qu’elle porte le 1 a-t-elle changé ?", fort: true }],
  pari: { reveal: [{ p: { hors: [6, 7, 8, 9, 10, 11], sort: 1 }, d: 1600 }, { p: { s: [0, 1], so: 1, l: ["avant : 4 sur 12", "après : 2 sur 6"], n: 2 }, d: 900 }], apres: { tex: [["p(N/R)=p(N)", "p(N/R) = p(N)"]], html: "4/12 et 2/6 valent tous les deux 1/3. L’information ne sert à rien : on dit que les deux événements sont [[independants|indépendants]]." }, ...BET([
    ["Elle a augmenté", "Avant : 4 sur 12. Après : 2 sur 6. Compare ces deux fractions."],
    ["Elle a diminué", "Il y a moins de 1, mais aussi moins de boules. Avant, 4 sur 12 ; après, 2 sur 6."],
    ["Elle n’a pas changé", "Oui : 4 sur 12, puis 2 sur 6. C’est toujours 1/3 : la couleur ne renseigne pas sur le nombre.", 1]]) } },
{ cle: "regle", beat: 4, scene: "table", sujet: "la règle du chemin, sans information utile", set: { ...T0, l: ["*p*(R) = 6/12", "*p*(N) = 4/12", "*p*(R ∩ N) = *p*(R) × *p*(N/R)"], n: 3, ti: "La même urne de douze boules", su: "En bas, la règle du chemin" },
  text: ["Dans cette urne, « rouge » et « porte le 1 » sont indépendants.", "La règle du chemin est écrite en bas de la scène.", { t: "Quelle ligne donne p(R ∩ N), sans compter les boules ?", fort: true }],
  pari: { reveal: [{ p: { k: "6/12 × 4/12 = 2/12", ko: 1 }, d: 700 }], apres: { tex: [["p(A\\cap B)=p(A)\\times p(B)", "p(A ∩ B) = p(A) × p(B)"]], html: "A et B sont indépendants <b>quand</b> cette égalité est vraie. Elle suffit, et il la faut exacte." }, ...VF([
    [M(`${dt(V.r12)}\\times${dt(V.n12)}`, "6/12 × 4/12"), true, "Oui : ici p(N/R) vaut p(N). On trouve 2/12, et deux boules rouges portent bien le 1."],
    [M(`${dt(V.r12)}\\times${dt(V.rn12)}`, "6/12 × 2/12"), false, "2/12, c’est déjà « rouge et 1 à la fois ». Il faut la part des 1 parmi les rouges.", "Dans cette urne, savoir « rouge » change-t-il la probabilité du 1 ?"],
    [M(`${dt(V.r12)}\\times${dt([4, 6])}`, "6/12 × 4/6"), false, "Quatre boules portent le 1, mais deux d’entre elles sont bleues. Elles ne sont pas parmi les rouges.", "Dans cette urne, savoir « rouge » change-t-il la probabilité du 1 ?"]]) } },
{ cle: "produit", beat: 4, scene: "jeu", sujet: "tester l’indépendance", set: { ...D0, ti: "Retour à l’urne de dix boules", l: ["*p*(R) = 6/10    et    *p*(N) = 5/10"], n: 1 },
  text: ["R : « rouge ». N : « porte le 1 ».", `Trouve ${p("R∩N")} avec les boules, puis compare.`, { t: "Que conclus-tu ?", fort: true }],
  pari: { reveal: [{ p: { s: RUN, so: 1 }, d: 700 }, { p: { l: ["*p*(R) = 6/10    et    *p*(N) = 5/10", "*p*(R ∩ N) = 4/10, le produit donne 3/10"], n: 2 }, d: 700 }], apres: { html: "Le test : trois nombres, un produit, une comparaison, une phrase. Comparer p(A/B) et p(A) convient aussi. Au bac des sciences expérimentales, cette question vaut 0,5 point en 2018 au rattrapage, en 2024 et en 2025." }, ...VF([
    [`Pas indépendants, car ${M("{p(R\\cap N)}\\neq {p(R)\\times p(N)}", "p(R ∩ N) ≠ p(R) × p(N)")}`, true, "Oui : quatre boules sur dix d’un côté, 3/10 de l’autre."],
    [`Indépendants, car ${M("{p(R\\cap N)}={p(R)\\times p(N)}", "p(R ∩ N) = p(R) × p(N)")}`, false, "Tu as supposé l’égalité. Quatre boules sont rouges et portent le 1, pas trois.", "Obtiens p(R ∩ N) en comptant, sans le produit."],
    [`Pas indépendants, car ${M("{p(R\\cap N)\\neq 0}", "p(R ∩ N) ≠ 0")}`, false, "Cette raison dit seulement qu’ils peuvent arriver ensemble. Elle ne dit rien de l’indépendance.", "Obtiens p(R ∩ N) en comptant, puis compare au produit."]]) } },
{ cle: "incompatibles", beat: 4, scene: "jeu", set: { ...D0 },
  text: ["Une seule boule tirée. R : elle est rouge. B : elle est bleue.", "R et B ne peuvent pas arriver ensemble.", { t: "R et B sont-ils indépendants ?", fort: true }],
  pari: { reveal: [{ p: { hors: ROUGES, sort: 1 }, d: 1500 }], apres: { tex: [["\\text{incompatibles : }p(A\\cap B)=0", "incompatibles : p(A ∩ B) = 0"], ["\\text{indépendants : }p(A\\cap B)=p(A)\\times p(B)", "indépendants : p(A ∩ B) = p(A) × p(B)"]], html: "Deux mots, deux questions. [[incompatibles|Incompatibles]] : peuvent-ils arriver ensemble ? Indépendants : l’un renseigne-t-il sur l’autre ?" }, ...BET([
    ["Indépendants : ils n’ont rien en commun", "Rien en commun, c’est <b>incompatibles</b>. Savoir « bleue » te dit pourtant tout sur « rouge »."],
    ["Pas indépendants : l’un interdit l’autre", "Oui : p(R/B) = 0, alors que p(R) = 6/10. L’information change tout.", 1],
    ["Cela dépend du nombre de boules", "Dès qu’il y a des rouges et des bleues, p(R/B) = 0 et p(R) ne l’est pas."]]) } },
{ cle: "remise", beat: 4, scene: "arbre", sujet: "deux tirages avec remise", set: { ...A0, a: "remise", ti: "Deux tirages, avec remise", su: "Trois rouges (R), deux blanches (B)" },
  text: ["On tire une boule, on la <b>remet</b>, puis on en tire une autre.", "L’urne contient trois rouges et deux blanches.", { t: "Quelle est la probabilité d’avoir deux rouges ?", fort: true }],
  pari: { reveal: [{ p: { w: ["a0", "a1", ...B4, "c0"], wo: 1 }, d: 900 }, { p: { ch: [0], cho: 1 }, d: 700 }], apres: { html: "Avec remise, les deux tirages sont indépendants : toutes les branches du second étage redisent celles du premier. La leçon suivante part de là." }, ...VF([
    [F(V.rrRemise), true, "Oui : l’urne est la même au second tirage. 3/5 × 3/5."],
    [F(V.rr), false, "C’était sans remise : 3/5 × 2/4.", "Que contient l’urne au second tirage ?"],
    [F([9, 20]), false, "Tu as fait 3/5 × 3/4. Trois rouges, oui, mais la boule est remise : il y a de nouveau cinq boules.", "Combien de boules contient l’urne au second tirage ?"]]) } },

/* ===== 5. au bac ===== */
{ cle: "bac-geste", beat: 5, scene: "jeu", tag: TAG18, sujet: "lire A∩B avant de calculer", set: { ...J18 }, html: () => enonce(...E18),
  text: ["A : « deux boules portant le même nombre ». B : « deux boules de couleurs différentes ». On a déjà p(A) = 13/22 et p(B) = 6/11.", "Question 2 a) : « Montrer que p(A∩B) = 3/11 ».", { t: "Quel est le premier geste ?", fort: true }],
  pari: { apres: { html: "« Couleurs différentes <b>et</b> même nombre » : avec cette phrase, on sait quoi compter." }, ...VF([
    ["Traduire « A∩B » en français", true, "Oui : deux couleurs différentes <b>et</b> le même nombre. Ensuite seulement, on compte."],
    ["Multiplier p(A) par p(B)", false, "Ce serait vrai s’ils étaient indépendants. C’est justement la question d’après.", "Sait-on déjà qu’ils sont indépendants ?"],
    ["Regarder si A et B sont indépendants", false, "Pour le savoir, il faut déjà p(A∩B).", "De quoi a-t-on besoin pour tester l’indépendance ?"]]) } },
{ cle: "bac-inter", beat: 5, scene: "jeu", tag: TAG18, sujet: "compter A∩B", set: { ...J18 },
  text: ["Couleurs différentes <b>et</b> même nombre.", `Il y a ${M("C_{12}^{2}=66", "C(12,2) = 66")} tirages en tout.`, { t: "Quelles paires de boules conviennent ?", fort: true }],
  pari: { reveal: [{ p: { s: [3, 4, 5, 6, 7, 8, 9, 10, 11], so: 1 }, d: 900 }, { p: { l: ["3 × 6 = 18 paires"], n: 1 }, d: 600 }], apres: { tex: [[`p(A\\cap B)=${dt([18, 66])}=${dt([3, 11])}`, "p(A ∩ B) = 18/66 = 3/11"]] }, ...VF([
    ["Une rouge portant 2, et une verte", true, "Oui : les vertes portent toutes le 2."],
    ["Une rouge au choix, et une verte", false, "C’est B. Une rouge portant 1 avec une verte n’a pas le même nombre.", "Quel nombre portent les vertes ?"],
    ["Deux boules au choix portant 2", false, "Deux vertes portent 2, mais elles ont la même couleur.", "Vérifie les deux conditions."]]) } },
{ cle: "bac-copie", beat: 5, scene: "table", tag: TAG18, sujet: "rédiger l’indépendance", set: { ...T0, l: ["*p*(A) = 13/22", "*p*(B) = 6/11", "*p*(A∩B) = 3/11"], n: 3, ti: "Ce que l’on sait", su: "A : même nombre, B : couleurs différentes" },
  text: ["Question 2 b) : « Les événements A et B sont – ils indépendants ? Justifier la réponse. »", { t: "Deux lignes sont écrites. Laquelle écris-tu ensuite ?", fort: true }],
  deriv: [
    { tex: "p(A)\\times p(B)=\\dfrac{13}{22}\\times\\dfrac{6}{11}=\\dfrac{39}{121}", alt: "p(A) × p(B) = 13/22 × 6/11 = 39/121", r: "D’abord le produit." },
    { tex: "p(A\\cap B)=\\dfrac{3}{11}=\\dfrac{33}{121}", alt: "p(A ∩ B) = 3/11 = 33/121", r: "Le même dénominateur : la comparaison se voit." }],
  pari: { ...VF([
    [`${M("\\frac{39}{121}\\neq\\frac{33}{121}", "39/121 ≠ 33/121")} : A et B ne sont pas indépendants`, true, "Oui : la comparaison, puis la phrase."],
    [`${M("\\frac{39}{121}\\neq\\frac{33}{121}", "39/121 ≠ 33/121")} : A et B sont incompatibles`, false, "Incompatibles, ce serait p(A∩B) = 0.", "Que veut dire « incompatibles » ?"],
    [`${M("\\frac{33}{121}\\neq 0", "33/121 ≠ 0")} : A et B ne sont pas indépendants`, false, "La phrase est juste, la raison ne l’est pas. « Différent de 0 » dit seulement qu’ils ne sont pas incompatibles.", "À quel nombre compare-t-on p(A∩B) ?"]]) } },
{ cle: "bac-sachant", beat: 5, scene: "table", tag: TAG18, sujet: "« sachant que » dans une question", set: { ...T0, l: ["*p*(A) = 13/22", "*p*(B) = 6/11", "*p*(A∩B) = 3/11"], n: 3, ti: "Ce que l’on sait", su: "A : même nombre, B : couleurs différentes" },
  text: ["Question 3 : « Sachant que l’événement B est réalisé, calculer la probabilité d’obtenir deux boules portant le même nombre . »", { t: "Quel calcul écris-tu ?", fort: true }],
  pari: { reveal: [{ p: { k: "B : 36 paires, dont 18 au même nombre", ko: 1 }, d: 700 }], apres: { tex: [[`p(A/B)=\\dfrac{p(A\\cap B)}{p(B)}=${dt([1, 2])}`, "p(A/B) = p(A ∩ B) / p(B) = 1/2"]], html: "Contrôle en comptant : 18 paires sur les 36 de B, c’est bien la moitié." }, ...VF([
    [QO([3, 11], [6, 11]), true, "Oui : B est ce que l’on sait, il va en bas."],
    [QO([3, 11], [13, 22]), false, "Tu as divisé par p(A). C’est B que l’on sait.", "Quel événement suit « Sachant que » ?"],
    [QO([13, 22], [6, 11]), false, "La barre de p(A/B) ne dit pas de diviser p(A) par p(B). On trouverait plus que 1.", "Parmi les tirages de B, lesquels comptes-tu en haut ?"]]) } },
{ cle: "seul-branche", beat: 5, scene: "arbre", tag: TAG23, sujet: "l’urne change selon la première boule", set: { ...N23, v: ["a0", "a1", "a2"] }, html: () => enonce(...E23),
  text: ["Un second exercice : cette fois, tu travailles sans aide.", "La première boule porte le 1. Elle passe dans l’autre urne.", { t: "Quelle est la probabilité que la seconde porte le 2 ?", fort: true }],
  pari: { reveal: [{ p: { w: ["b1"], wo: 1 }, d: 800 }], ...VF([
    [F([2, 6]), true, `Oui : ${U2} a maintenant six boules, dont deux portent le 2.`],
    [F([2, 5]), false, `${U2} a reçu une boule.`, `Combien de boules dans ${U2} maintenant ?`],
    [F([3, 6]), false, "La boule ajoutée porte le 1, pas le 2.", `Écris le nouveau contenu de ${U2}.`]]) } },
{ cle: "seul-b", beat: 5, scene: "arbre", tag: TAG23, sujet: "les chemins d’un produit", set: { ...N23, z: 1, v: ["a0", "a1", "a2", "b1"], su: "U_{1} : 0 0 1 1 1 2, et U_{2} : 1 1 1 2 2" },
  text: ["<i>a</i> : nombre de la première boule ; <i>b</i> : nombre de la seconde. B : « le produit <i>ab</i> est égal à 2 ».", `Question 1 b) : « Montrer que ${M("p(B)=\\dfrac{1}{4}", "p(B) = 1/4")} ».`, { t: "Quelle ligne est juste ?", fort: true }],
  pari: { reveal: [{ p: { w: ["b0", "b2", "b3", "c1", "c2"], wo: 1 }, d: 900 }, { p: { ch: [1, 2], cho: 1 }, d: 800 }], apres: { tex: [[`p(B)=${dt([6, 36])}+${dt([3, 36])}=${dt([9, 36])}=${dt([1, 4])}`, "p(B) = 6/36 + 3/36 = 9/36 = 1/4"]] }, ...VF([
    [M("\\frac36\\times\\frac26+\\frac16\\times\\frac36", "3/6 × 2/6 + 1/6 × 3/6"), true, "Oui : 1 puis 2, ou bien 2 puis 1."],
    [M("\\frac36\\times\\frac26+\\frac16\\times\\frac46", "3/6 × 2/6 + 1/6 × 4/6"), false, `Dans le second chemin, la boule passée porte le 2. ${U2} garde trois boules portant 1.`, `Écris le contenu de ${U2} après avoir reçu un 2.`],
    [M("\\frac36\\times\\frac26+\\frac16\\times\\frac35", "3/6 × 2/6 + 1/6 × 3/5"), false, `Dans le second chemin aussi, ${U2} a reçu une boule : elle en contient six.`, `Combien de boules dans ${U2} au second tirage ?`]]) } },
{ cle: "seul-sachant", beat: 5, scene: "arbre", tag: TAG23, sujet: "A sachant B, dans l’arbre", set: { ...N23, z: 1, v: ["a0", "a1", "a2", ...B4, "c1", "c2"], ch: [1, 2], cho: 1, su: "En couleur, les deux chemins de B" },
  text: [`Question 2 : « Calculer ${p("A/B")} ; probabilité de l’événement A sachant que l’événement B est réalisé. »`, `A : « la boule tirée de l’urne ${U1} porte le nombre 1 ».`, { t: "Que trouves-tu ?", fort: true }],
  pari: { reveal: [{ p: { ho: [0, 3], hoo: 1 }, d: 1200 }], apres: { tex: [[`p(A/B)=\\dfrac{p(A\\cap B)}{p(B)}=${dt([6, 36])}\\div${dt([9, 36])}=${dt([2, 3])}`, "p(A/B) = p(A ∩ B) / p(B) = (6/36) / (9/36) = 2/3"]] }, ...VF([
    [F(V.aSb23), true, "Oui : le chemin qui commence par 1 pèse 6/36, sur 9/36 pour les deux chemins de B."],
    [FR(V.bSa23), false, "C’est p(B/A), la branche de l’arbre. On te demande l’inverse.", "Que sais-tu : la première boule, ou le produit ?"],
    [FR(V.c12), false, "C’est p(A∩B), le bout d’un seul chemin. Il reste à diviser par p(B).", "Rapporte ce chemin à tous ceux qui donnent 2."]]) } },
{ cle: "seul-inter", beat: 5, scene: "jeu", tag: TAG22, sujet: "compter A∩B, sans arbre", set: { ...J0, pop: "r22", ti: "L’urne du sujet", su: `${V.t22} tirages possibles` }, html: () => enonce(E22),
  text: ["Sans arbre cette fois : on compte, comme dans la leçon d’avant.", "A : « Obtenir exactement deux boules rouges ». B : « Obtenir exactement une boule verte ».", { t: "Combien de tirages réalisent A et B à la fois ?", fort: true }],
  pari: { reveal: [{ p: { s: [3, 4, 5, 6, 7, 8, 9, 10, 11], so: 1 }, d: 800 }, { p: { l: ["2 rouges parmi 4, puis 1 verte parmi 5"], n: 1 }, d: 600 }], apres: { tex: [["\\text{Card}(A\\cap B)=C_{4}^{2}\\times 5=6\\times 5=30", "Card(A ∩ B) = C(4,2) × 5 = 6 × 5 = 30"]] }, ...VF([
    ["30", true, "Oui : deux rouges et une verte. Six façons de choisir les rouges, cinq pour la verte."],
    ["11", false, "Tu as ajouté 6 et 5. Deux rouges, puis une verte : on multiplie.", "Avec deux rouges choisies, combien de vertes possibles ?"],
    ["60", false, "4 × 3 × 5 compte chaque paire de rouges deux fois.", "Le tirage est simultané : l’ordre des deux rouges compte-t-il ?"]]) } },
{ cle: "seul-court", beat: 5, scene: "jeu", tag: TAG22, sujet: "A sachant B, en comptant", set: { ...J0, pop: "r22", ti: "L’urne du sujet", su: "A : deux rouges. B : une verte", l: ["A∩B : 30 tirages sur 220", "*p*(A) = 12/55    et    *p*(B) = 21/44"], n: 2 },
  text: [`Question 1 b) : « Calculer ${p("A/B")} ».`, "Cherche sur ta feuille avant de choisir.", { t: "Que trouves-tu ?", fort: true }],
  pari: { apres: { tex: [[`p(A/B)=\\dfrac{30}{5\\times C_{7}^{2}}=\\dfrac{30}{105}=\\dfrac{2}{7}`, "p(A/B) = 30/(5 × C(7,2)) = 30/105 = 2/7"]], html: "Par la formule, le même résultat : 3/22 divisé par 21/44." }, ...VF([
    [FR(V.aSb22), true, "Oui : 5 choix pour la verte, puis 21 paires parmi les sept boules qui ne sont pas vertes. B a 105 tirages, et 30 conviennent."],
    [FR(V.bSa22), false, "Tu as divisé par p(A). C’est p(B/A).", "Quel événement est écrit après la barre ?"],
    [FR(V.i22), false, "C’est p(A∩B) : 30 tirages sur 220.", "Combien de tirages réalisent B ?"]]) } },
{ cle: "seul-indep", beat: 5, scene: "table", tag: TAG22, sujet: "conclure avec p(A/B)", set: { ...T0, l: ["*p*(A/B) = 2/7", "*p*(A) = 12/55", "*p*(B) = 21/44"], n: 3, ti: "Ce que l’on sait", su: "A : deux rouges, B : une verte" },
  text: ["Fin de la question 1 b) : « Les événements A et B sont-ils indépendants ? »", { t: "Quelle phrase écris-tu ?", fort: true }],
  pari: { apres: { html: "Avec les nombres : 2/7 = 110/385 et 12/55 = 84/385." }, ...VF([
    [`Pas indépendants, car ${M("{p(A/B)\\neq p(A)}", "p(A/B) ≠ p(A)")}`, true, "Oui : savoir B change la probabilité de A."],
    [`Pas indépendants, car ${M("{p(A/B)\\neq p(B)}", "p(A/B) ≠ p(B)")}`, false, "On compare la probabilité de A avant l’information, et après.", "Avant de savoir B, que valait la probabilité de A ?"],
    [`Indépendants, car ${M("{p(A/B)\\neq 0}", "p(A/B) ≠ 0")}`, false, "Cela dit seulement qu’ils ne sont pas incompatibles.", "Avant de savoir B, que valait la probabilité de A ?"]]) } },
{ cle: "copie", beat: 5, scene: "table", tag: TAG25, sujet: "une conclusion sur des arrondis", set: { ...T0, l: ["*p*(A) × *p*(B) = 2/5 × 7/15 ≈ 0,19", "*p*(A∩B) = 1/5 = 0,2", "0,19 ≈ 0,2", "donc A et B sont indépendants"], n: 4, ti: "Une copie inventée" }, html: () => enonce(E25, "On tire au hasard et simultanément deux boules de l’urne."),
  text: ["A : « Les deux boules tirées portent le numéro 1 ». B : « Les deux boules tirées sont de même couleur ».", "Les trois probabilités de la copie sont justes.", { t: "Que penses-tu de sa conclusion ?", fort: true }],
  pari: { reveal: [{ p: { k: "14/75 d’un côté, 15/75 de l’autre", ko: 1 }, d: 700 }], apres: { html: "On compare des fractions, jamais des arrondis." }, ...VF([
    ["Fausse : les deux nombres ne sont pas égaux", true, "Oui : ils sont proches, mais différents. A et B ne sont pas indépendants."],
    ["Juste : l’écart est trop petit pour compter", false, "Un écart, même petit, montre qu’ils ne sont pas indépendants.", "0,19 est-il la valeur exacte du produit ?"],
    ["Fausse : la probabilité de A∩B n’est pas nulle", false, "Cela dit seulement qu’ils ne sont pas incompatibles. L’indépendance se lit sur le produit.", "0,19 est-il la valeur exacte du produit ?"]]) } },
{ cle: "bac-redige", beat: 5, scene: "table", tag: "Sciences expérimentales, 2024 normale", sujet: "rédiger p(A∩B), puis l’indépendance", set: { ...T0, l: ["*p*(A) = 1/3", "*p*(B) = 5/21", "", ""], n: 4, ti: "Ce que l’on sait", su: "Questions 1 et 2 du sujet" }, d: 1,
  text: ["Une question neuve, à rédiger seul : c’est l’exercice 4 du sujet."],
  html: () => enonce("Une urne contient sept boules : quatre boules portant le numéro 1, deux boules portant le numéro 2 et une boule portant le numéro 3. Toutes les boules sont indiscernables au toucher.", "On tire simultanément au hasard deux boules de cette urne.")
    + ty(`<p>On a trouvé avant : ${M("p(A)=\\dfrac{1}{3}", "p(A) = 1/3")}, où A est l’évènement « les deux boules tirées portent le même numéro », et ${M("p(B)=\\dfrac{5}{21}", "p(B) = 5/21")}, où B est l’évènement « La somme des numéros des boules tirées est 4 ».</p>`)
    + ty(cite(`3) (0,5) Calculer ${p("A∩B")}`, "4) (0,5) Les événements A et B sont-ils indépendants ? Justifier.")),
  etats: [{ p: { l: ["*p*(A) = 1/3", "*p*(B) = 5/21", "*p*(A∩B) = 1/21 = 3/63", "*p*(A) × *p*(B) = 5/63"] } }],
  redige: { sur: 1, p: { l: ["*p*(A) = 1/3", "*p*(B) = 5/21", "*p*(A∩B) = 1/21 = 3/63", "*p*(A) × *p*(B) = 5/63"] },
    consigne: "Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.",
    indices: ["Décris d’abord A∩B en mots : le même numéro, et une somme égale à 4.", `Pour l’indépendance, calcule ${M("p(A)\\times p(B)", "p(A) × p(B)")}, puis compare au même dénominateur.`],
    lignes: [
      { t: "J’ai décrit A∩B : même numéro et somme 4, donc les deux boules portent le numéro 2.", p: 0.25 },
      { t: `J’ai compté, puis calculé :<br>${M("p(A\\cap B)=\\dfrac{C_2^2}{C_7^2}=\\dfrac{1}{21}", "p(A ∩ B) = C(2,2)/C(7,2) = 1/21")}.`, p: 0.25 },
      { t: `J’ai calculé le produit :<br>${M("p(A)\\times p(B)=\\dfrac{1}{3}\\times\\dfrac{5}{21}=\\dfrac{5}{63}", "p(A) × p(B) = 1/3 × 5/21 = 5/63")}.`, p: 0.25 },
      { t: `J’ai comparé et conclu :<br>${M("\\dfrac{1}{21}=\\dfrac{3}{63}\\neq\\dfrac{5}{63}", "1/21 = 3/63 ≠ 5/63")}, donc A et B ne sont pas indépendants.`, p: 0.25 }],
    note: `Comparer ${M("p(A/B)=\\dfrac{1}{5}", "p(A/B) = 1/5")} avec p(A) est juste aussi. Le sujet compte 0,5 point pour chaque question. Le partage ligne par ligne est le nôtre.` } },

/* ===== 6. bilan ===== */
{ cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Cent personnes, dix tests positifs, une seule malade.", { t: "Tout part de là : une information fait sortir des cas du jeu.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  indiscernables: { t: "indiscernables", d: "La main ne peut pas les reconnaître. Aucune boule n’a donc plus de chance qu’une autre." },
  sachant: { t: "sachant", d: `${M("p(A/B)", "p(A/B)")} se lit « p de A sachant B » : la probabilité de A quand on sait que B est réalisé. Ce que l’on sait est toujours après la barre. Dans certains livres, on l’écrit aussi ${M("p_B(A)", "p indice B de A")}.` },
  "arbre-pondere": { t: "arbre pondéré", d: "Un dessin des étapes d’une expérience. Chaque branche porte une probabilité. Les branches qui partent d’un même point ont pour somme 1. Un sujet du bac l’appelle « arbre des possibilités »." },
  "probabilites-totales": { t: "probabilités totales", d: "Pour trouver la probabilité d’un événement, on suit tous les chemins qui y mènent. On multiplie le long de chaque chemin, puis on ajoute les bouts." },
  independants: { t: "indépendants", d: `Savoir que l’un est réalisé ne change pas la probabilité de l’autre. Pour le montrer, on vérifie que ${M("p(A\\cap B)=p(A)\\times p(B)", "p(A ∩ B) = p(A) × p(B)")}.` },
  incompatibles: { t: "incompatibles", d: "Deux événements qui ne peuvent pas se réaliser ensemble : p(A ∩ B) = 0. Ce n’est pas « indépendants »." },
  bayes: { t: "Bayes", d: "Le nom donné au calcul qui remonte un arbre : on voit la fin, on cherche le début. Pour aller plus loin : au bac, on te demande le calcul, pas le nom." },
  "faux-positif": { t: "faux positif", d: "Une personne saine dont le test est positif. Quand la maladie est rare, les faux positifs peuvent être plus nombreux que les malades trouvés." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["sens", "retour", "rappel", "bac-sachant", "seul-court"], "les deux sens de « sachant » échangés", "l’exercice 1"],
  [["formule", "lire"], "une phrase mal traduite", "l’exercice 2"],
  [["deux-temps", "multiplier", "bouts", "totales", "seul-branche", "seul-b"], "l’arbre mal rempli ou mal lu", "l’exercice 3"],
  [["rebours", "seul-sachant"], "le chemin à rebours", "l’exercice 4"],
  [["regle", "produit", "remise", "seul-indep", "copie"], "l’indépendance mal testée", "l’exercice 5"],
  [["savoir", "bac-geste", "bac-inter", "bac-copie", "seul-inter"], "l’intersection mal comptée ou mal rédigée", "l’exercice 6"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("test") != null) paris.push(ctx.rep("test") === 2 ? "tu avais vu juste pour le test, avant tout calcul" : "le test positif t’a surpris");
  if (ctx.rep("sachant") != null) paris.push(ctx.rep("sachant") === 1 ? "tu avais fait sortir les bleues du jeu" : "la boule cachée t’a surpris");
  if (ctx.rep("portes") != null) paris.push(ctx.rep("portes") === 1 ? "tu avais changé de porte" : "les trois portes t’ont surpris, comme des milliers de lecteurs");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, x, e]) => `<li>Un piège, ${x} : ${e}.</li>`).join("");
  return ty(`<p class="cd-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="cd-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="cd-res">Dans les exercices, les nombres changent à chaque fois.</p><a class="lien-exos" href="/pilote/conditionnelles/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Avant, et après</div><p>Pour compter des tirages : <a href="/pilote/denombrement">Compter un tirage</a>. Ensuite : quand chaque tirage donne un nombre, ce nombre a une loi. C’est la leçon <a href="/pilote/variable-aleatoire">Un nombre au hasard</a>.</p></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const CTL = {
  // un cadre à la fois : l'élève choisit la fraction ; une fraction fausse se grise pour ce cadre et reçoit son retour
  placer: { html: () => ty(`<p class="ctl-note" id="cdmsg" aria-live="polite"></p><div class="ctl"><div class="cd-listes" role="group" aria-label="Les fractions à poser">${ETIQ.map((t) => `<button type="button" class="ctl-btn cd-liste" data-fr="${t}">${t}</button>`).join("")}</div></div><div class="apres" id="cdfin"></div>`),
    init(st) {
      const sc = scenes.arbre, Z = S.ar;
      const montrer = () => { const p = { pl: Object.fromEntries(PLACES.slice(0, Z.n).map((x) => [x.id, x.bon])), cur: PLACES[Z.n] ? PLACES[Z.n].id : "" }; Object.assign(st.base, p); Object.assign(st.pre, p); Object.assign(sc.p, p); sc.render(); };
      const sync = (msg) => {
        const fini = Z.n >= PLACES.length;
        root.querySelectorAll("[data-fr]").forEach((b) => { b.disabled = fini || Z.ko.includes(b.dataset.fr) || PLACES.slice(0, Z.n).some((x) => x.bon === b.dataset.fr); });
        root.querySelector(".cd-listes").hidden = fini;
        $("#cdmsg").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "<b>Les quatre cadres sont remplis.</b>" : `<b>${PLACES[Z.n].q}</b>`));
        $("#cdfin").innerHTML = fini ? ty("<p>Contrôle : les branches qui partent d’un même point ont pour somme 1. Ici, 2/4 + 2/4, et 3/4 + 1/4.</p>") : "";
      };
      root.querySelectorAll("[data-fr]").forEach((b) => b.addEventListener("click", () => {
        if (Z.n >= PLACES.length) return; const t = b.dataset.fr, P = PLACES[Z.n];
        if (t === P.bon) { Z.n++; Z.ko = []; ctx.stop(); montrer(); sync("Oui."); ctx.majNav(); }
        else { Z.ko.push(t); sync(P.fx[t]); }
        const s = root.querySelector("[data-fr]:not([disabled])"); if (s && document.activeElement !== b) s.focus({ preventScroll: true });
      }));
      montrer(); sync("");
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  reset() { neuf(); const st = STEPS.find((x) => x.cle === "arbre"); if (st.base) { st.base.pl = {}; st.pre.pl = {}; st.base.cur = "b1"; st.pre.cur = "b1"; } },
  plain: (s) => s.replace(/p\(([^()/]+)\/([^()]+)\)/g, "p de $1 sachant $2").replace(/(\d+)\/(\d+)/g, "$1 sur $2").replace(/∩/g, " inter ").replace(/≠/g, " différent de ").replace(/×/g, " fois ") };
});
}
