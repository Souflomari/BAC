/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Hérédité liée au sexe et codominance » (SVT, 2ᵉ Bac, filières SVT, PC et SM-A), format v3 ; à l'écran,
 * « Quand Mendel ne suffit plus » : le titre ne donne pas la réponse. Suite de « Les lois statistiques de la
 * transmission », avant « La génétique humaine ».
 * Plan d'auteur, critiqué deux fois et arrêté : docs/refonte/specs/codominance-letal-sexe.md.
 *
 * Huit parties, 32 étapes : les mouches de Morgan (une F2 sans femelle aux yeux blancs, le gène sur l'X), le
 * croisement inverse (la signature d'un gène lié au sexe), une pause et un rappel, les bovins rouans (codominance),
 * un cas construit (allèles codominants sur l'X), un exemple du bac (SVT 2026 N, exercice 3), un second à faire
 * (SM-A 2024 R, exercice 2, questions 2.b et 4), une réponse à rédiger (PC 2024 N, exercice 2, partie II), le bilan.
 * Le gène létal est enseigné dans `transmission` : il ne revient ici que dans la question `q2`.
 *
 * Les scènes vivent dans heredite-sexe-scenes-{a,b,c}.js (copies adaptées, aucun type nouveau) ; les croisements
 * et les effectifs dans heredite-sexe-outils.js : aucune part affichée n'est tapée à la main.
 *
 * À garder : les lettres des bovins (R, B) ne s'affichent pas avant la réponse de `ecrire-codo` ; les trois mâles
 * aux yeux blancs de la F1 de Morgan ne se citent qu'après `v-f2` ; le croisement 4 du sujet SM-A n'est pas repris
 * (ses effectifs ne s'accordent pas avec les parents imprimés).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./heredite-sexe-autrement";
import { ent, NB, CR, MORGAN, MALES_F2, grille, part, parSexe, surTout, dire, enHTML, tableHTML, outilsTr } from "./heredite-sexe-outils.js";
import { scenesA } from "./heredite-sexe-scenes-a";
import { scenesB } from "./heredite-sexe-scenes-b";
import { scenesC } from "./heredite-sexe-scenes-c";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsTr(ctx);
const { ty } = O;
// un génotype ne se coupe pas en fin de ligne : « Xʳ Y » tient par une insécable
const H = (s) => enHTML(String(s).replace(/(\^\{[^}]*\}) (?=Y|X\^)/g, "$1\u00a0"));
const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });

/* ---------- ce que les scènes dessinent ---------- */
const M2 = MORGAN.f2, MR = MORGAN.retour;
const R_ = "oeil:rouge", B_ = "oeil:blanc";
const CROIX = {
  mouche: { titre: "Le croisement de Morgan", sous: "mouches drosophiles, 1910", p: ["♀ yeux rouges", "♂ yeux blancs"], ic: [R_, B_], gen: "F₁", res: [{ t: "aux yeux rouges", n: ent(MORGAN.f1), ic: R_ }] },
  f2: { titre: "La F₁ croisée avec elle-même", sous: "mouches drosophiles, 1910", p: ["♀ yeux rouges", "♂ yeux rouges"], pn: ["de la F₁", "de la F₁"], ic: [R_, R_], gen: "F₂",
    res: { f: [{ t: "yeux rouges", n: ent(M2.Fr), ic: R_ }, { t: "yeux blancs", n: ent(M2.Fb), ic: B_, abs: true }], m: [{ t: "yeux rouges", n: ent(M2.Mr), ic: R_ }, { t: "yeux blancs", n: ent(M2.Mb), ic: B_ }] } },
  retour: { titre: "La F₁ croisée avec le mâle aux yeux blancs", sous: "mouches drosophiles, 1910", p: ["♀ yeux rouges", "♂ yeux blancs"], pn: ["de la F₁", "le premier mâle"], ic: [R_, B_], gen: "Petits",
    res: [{ t: "" }] },
};
CROIX.deux = { ...CROIX.f2, titre: "Les deux générations", sous: "", haut: ["♀ yeux rouges × ♂ yeux blancs", `→ F₁ : ${ent(MORGAN.f1)} mouches aux yeux rouges`], pn: null };
const F1_1 = { nom: "Premier croisement", p: ["♀ yeux rouges", "♂ yeux blancs"], ic: [R_, B_], gen: "F₁", res: { f: [{ t: "yeux rouges", ic: R_ }], m: [{ t: "yeux rouges", ic: R_ }] }, vu: 1 };
const F1_2 = { nom: "Croisement inversé", p: ["♀ yeux blancs", "♂ yeux rouges"], ic: [B_, R_], gen: "F₁", res: { f: [{ t: "yeux rouges", ic: R_ }], m: [{ t: "yeux blancs", ic: B_ }] } };
CROIX.duo = { titre: "On échange le sexe des parents", duo: [F1_1, F1_2] };
CROIX.sign = { titre: "Deux caractères, deux croisements chacun", tab: [
  { nom: "Mouche : les yeux", l: [[["♀", R_, "rouges"], ["♂", B_, "blancs"], ["♀", R_, "rouges"], ["♂", R_, "rouges"]], [["♀", B_, "blancs"], ["♂", R_, "rouges"], ["♀", R_, "rouges"], ["♂", B_, "blancs"]]] },
  { nom: "Rongeur : le pelage", l: [[["♀", "robe:gris", "gris"], ["♂", "robe:blanc", "blanc"], ["♀", "robe:gris", "gris"], ["♂", "robe:gris", "gris"]], [["♀", "robe:blanc", "blanc"], ["♂", "robe:gris", "gris"], ["♀", "robe:gris", "gris"], ["♂", "robe:gris", "gris"]]] }] };
CROIX.copie = { titre: "Le croisement à rédiger", p: ["♀ yeux blancs", "♂ yeux rouges"], pn: ["lignée pure", "lignée pure"], ic: [B_, R_], gen: "F₁", res: F1_2.res };
CROIX.veaux = { titre: "Bovins Shorthorn", p: ["♀ robe rouge", "♂ robe blanche"], pn: ["lignée pure", "lignée pure"], ic: ["robe:rouge", "robe:blanc"], gen: "F₁", res: [{ t: "tous rouans", ic: "robe:rouan" }], note: "Le croisement réciproque donne la même F₁." };
const partsR = surTout(CR.rouans);
CROIX.veaux2 = { titre: "Bovins Shorthorn", p: ["♀ rouanne", "♂ rouan"], ic: ["robe:rouan", "robe:rouan"], gen: "Veaux", res: [{ t: "" }], note: "R : poils rouges · B : poils blancs" };
const GRI = {
  f2: grille(CR.f2, { sub: "les mouches de la F₁, croisées entre elles" }),
  retour: grille(CR.retour, { sub: "♀ de la F₁ × ♂ aux yeux blancs", bilan: [`Compté par Morgan : ♀ ${MR.Fr} rouges, ${MR.Fb} blanches`, `♂ ${MR.Mr} rouges, ${MR.Mb} blancs`] }),
  rouans: grille(CR.rouans, { sub: "R : poils rouges · B : poils blancs", sexes: false, bilan: [`Attendu : ${part(partsR["[R]"])} [R] rouges, ${part(partsR["[RB]"])} [RB] rouans, ${part(partsR["[B]"])} [B] blancs`] }),
  construit: grille(CR.construit, { sub: "E : poils gris · F : poils roux", bilan: [`♀ : ${dire(parSexe(CR.construit).F)}`, `♂ : ${dire(parSexe(CR.construit).M)}`] }),
  sma: grille(CR.sma, { sub: "R, r : les yeux · N, n : les ailes" }),
};
const MALE_R = { titre: "Le mâle aux yeux blancs", l: [{ a: "r", geno: "X^{r} Y", phe: "yeux blancs" }] };
const MALE_E = { titre: "Un mâle, ses deux gonosomes", l: [{ a: "E", geno: "X^{E} Y", phe: "[E], gris" }, { a: "F", geno: "X^{F} Y", phe: "[F], roux" }] };

/* les énoncés du bac, mot pour mot (docs/sujets/svt/heredite-liee-au-sexe-codominance.md), coupés en lignes */
const BAC = [
  { titre: "Hamster syrien : couleur et longueur des poils (extrait)", fs: 30, pas: 40, blocs: [
    { gras: 14, l: ["Croisement 1 : entre des mâles à pelage jaune et à poils courts", "(lignée pure), et des femelles à pelage noir et à poils longs", "(lignée pure).", "F₁ : « Toutes les femelles présentent un pelage noir tacheté de", "jaune et des poils courts. »", "« Tous les mâles présentent un pelage noir et des poils courts. »"] },
    { gras: 14, l: ["Croisement 2 : entre des mâles à pelage noir et à poils longs", "(lignée pure), et des femelles à pelage jaune et à poils courts", "(lignée pure).", "F’₁ : « Toutes les femelles présentent un pelage noir tacheté de", "jaune et des poils courts. »", "« Tous les mâles présentent un pelage jaune et des poils courts. »"] }] },
  { titre: "Drosophile : la couleur du corps et des yeux (extrait)", fs: 31, pas: 44, blocs: [
    { gras: 0, l: ["deux races pures de drosophiles P₃ et P₄ :", "P₃ à \"corps gris\" et \"yeux framboise\" ;", "P₄ à \"corps black\" et \"yeux rouges\"."] },
    { gras: 14, l: ["Croisement 3 : P₃ ♀ x ♂ P₄", "F’₁ : - ♀ corps gris et yeux rouges.", "- ♂ corps gris et yeux framboise."] },
    { gras: 10, l: ["Remarque : le croisement réciproque donne une génération", "uniforme à \"corps gris\" et \"yeux rouges\""] },
    { gras: 0, l: ["2. b. montrez que : le gène responsable de la couleur du corps et", "le gène responsable de la couleur des yeux sont indépendants."] }] },
  { titre: "Drosophile : la couleur des yeux et la forme des ailes (extrait)", fs: 31, pas: 46, blocs: [
    { gras: 0, l: ["4. En vous aidant d’un échiquier de croisement, donnez les", "proportions des phénotypes attendus d’un croisement entre une", "femelle hybride, aux yeux rouges et aux ailes normales, et un mâle", "aux yeux framboise et aux ailes vestigiales."] },
    { gras: 0, l: ["Utilisez les symboles :", "- (N) et (n) pour les allèles du gène responsable de la forme", "des ailes ;", "- (R) et (r) pour les allèles du gène responsable de la couleur", "des yeux."] }] },
  { titre: "Drosophile : le corps et les ailes (résumé de l’énoncé)", fs: 31, pas: 48, blocs: [
    { gras: 18, l: ["Premier croisement, entre races pures", "♀ gris, avec nervures × ♂ jaune, sans nervures", "F₁ : tous gris, avec nervures"] },
    { gras: 19, l: ["Deuxième croisement, entre races pures", "♀ jaune, sans nervures × ♂ gris, avec nervures", "F₁ : femelles grises, avec nervures ;", "mâles jaunes, sans nervures"] },
    { gras: 0, l: ["Symboles : G et g pour le corps, N et n pour les ailes"] }] },
];
const QUIZ = [
  { tag: "Rappel", l: ["♀ X^{R} X^{r}   ×   ♂ X^{R} Y", "R : yeux rouges · r : yeux blancs"], r: ["le père donne X^{R} à toutes ses filles"] },
  { tag: "Bilan, question 1 · cas construit", l: ["♀ [d]   ×   ♂ [D]", "leurs filles : toutes [D]", "leurs fils : tous [d]"], r: ["♀ X^{d} X^{d}   ×   ♂ X^{D} Y", "F₁ : ♀ X^{D} X^{d}, ♂ X^{d} Y"] },
  { tag: "Bilan, question 2 · cas construits", l: ["A : 228 et 72", "B : 76, 149 et 75", "C : 202 et 98"], r: ["A : 3 pour 1", "B : 1, 2, 1", "C : 2 pour 1"] },
  { tag: "Bilan, question 3 · exercice type", l: ["Partie I : vrai ou faux", "quatre propositions"], r: ["♀ yeux rouges × ♂ yeux blancs : F₁ rouge", "♀ yeux blancs × ♂ yeux rouges : fils blancs"] },
];
const FIN = [
  ["Un mâle tient son seul X de sa mère.", "Pour un gène de l’X, on compte sexe par sexe."],
  ["Réciproques identiques : gène d’un autosome.", "Réciproques différentes : gène lié au sexe."],
  ["La copie s’ouvre sur le mode de transmission.", "Puis génotypes, gamètes, échiquier, résultats."],
  ["Codominance : l’hybride montre les deux allèles.", "Deux hybrides donnent ¼, ½, ¼ : trois phénotypes."],
  ["Sur l’X, seule une femelle montre les deux allèles.", "Un mâle n’a qu’un X, donc un seul allèle."],
];
scenesA(ctx, O);
scenesB(ctx, O, GRI.f2);
scenesC(ctx, O, BAC, QUIZ, FIN);

const EX = (o) => ({ crx: 1, cr: null, fcnt: 0, grille: 0, G: null, fill: 99, phe: 1, geno: 1, cls: "", leg: 0, gros: 0, ...o });
const FE = (o) => ({ u: 0, seul: 0, al: 0, deux: 0, male: null, ...o });
const VU = [{ p: { fcnt: 1 }, d: 900 }];
// du schéma à l'échiquier : la grille arrive vide, se remplit case par case, puis le bilan s'écrit
const VERS_GRILLE = (n) => [{ p: { crx: 0, grille: 1, fill: 0 }, d: 900 }, { p: { fill: n }, d: 2000 }, { p: { leg: 1 }, d: 600 }];
const cite = (l, pt) => `<div class="hs-cite">${l.map((x) => `<p>« ${x} »</p>`).join("")}<p class="hs-pt">Corrigé officiel${pt ? ` · ${pt}` : ""}</p></div>`;
const copie = (l) => `<div class="hs-copie">${l.map((x) => `<p>${H(x)}</p>`).join("")}</div>`;
const lig = (b, t) => ({ tex: "", alt: `${b} : ${t.replace(/\^\{([^}]*)\}/g, " $1")}`, h: `<b>${b}</b> : ${H(t)}` });
const TAG26 = "SVT 2026, session normale · Exercice 3", TAG24 = "SM-A 2024, rattrapage · Exercice 2", TAGP24 = "PC 2024, session normale · Exercice 2";
const PARI1 = ["Tu avais parié sur un quart dans les deux sexes.", "Tu avais parié sur des mâles seulement.", "Tu avais parié sur des yeux rouges."];

/* ---------- les étapes ---------- */
const STEPS = [
/* ===== 0. les mouches de Morgan ===== */
{ cle: "mouche", beat: 0, scene: "echiquier", tag: "1910 · Morgan", set: EX({ cr: CROIX.mouche, fcnt: 1 }), sujet: "lire la dominance sur une F₁",
  text: ["Dans un élevage de drosophiles, un mâle naît avec des yeux blancs. Thomas Morgan le croise avec ses sœurs, aux yeux rouges, et compte 1 237 mouches aux yeux rouges en F₁.", { t: "Que dit cette F₁ des deux allèles ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Le rouge est dominant", true, "Oui : un hybride porte les deux allèles, et c’est le rouge qui se voit."],
    ["Le blanc a disparu", false, "Tu as pris « caché » pour « disparu ». Un allèle récessif est présent chez l’hybride sans se voir.", "Que porte un hybride, s’il a reçu un allèle de chaque parent ?"],
    ["Le blanc est dominant", false, "Tu as inversé les deux. L’allèle dominant est celui qui se voit chez l’hybride.", "Quelle couleur voit-on chez les hybrides ?"]]) } },
{ cle: "pari-f2", beat: 0, scene: "echiquier", tag: "1910 · Morgan", set: EX({ cr: CROIX.f2 }), sujet: "la F₂ des mouches de Morgan",
  text: ["Morgan croise les mouches de la F₁ entre elles.", { t: "Quelle F₂ attends-tu ?", fort: true }],
  pari: { label: "Ton pari", reveal: VU, apres: { html: "Pourquoi aucune femelle ? <b>C’est l’énigme de cette leçon.</b>" }, ...BET([
    ["Un quart d’yeux blancs, chez les mâles comme chez les femelles", "C’est la F₂ de Mendel. Morgan n’a compté aucune femelle aux yeux blancs : ici, le sexe change le résultat."],
    ["Des yeux blancs, mais chez des mâles seulement", `C’est ce que Morgan a compté : ${M2.Mb} mâles aux yeux blancs, et aucune femelle.`, 1],
    ["Que des yeux rouges, comme en F₁", `L’allèle du blanc était caché en F₁. Il se voit de nouveau chez ${M2.Mb} mâles.`]]) } },
{ cle: "gonosomes", beat: 0, scene: "fecond", set: FE({}), sujet: "d’où vient le X d’un mâle",
  text: ["Cherche ce qui distingue les deux sexes. Chez la drosophile comme chez l’Homme, une femelle a deux chromosomes X ; un mâle a un X et un Y, ses [[gonosome|gonosomes]].", { t: "D’où vient le X d’un mâle ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { u: 1 }, d: 2200 }], ...VF([
    ["De sa mère", true, "Oui : son père lui a donné le Y, donc son seul X vient de sa mère."],
    ["De son père", false, "Tu as donné au fils l’X de son père. Un père donne son X à ses filles, et son Y à ses fils.", "Qui peut donner le Y à un mâle ?"],
    ["De l’un ou de l’autre", false, "Tu as traité les gonosomes comme des autosomes. Le Y vient toujours du père : le X d’un mâle vient donc de sa mère.", "La mère a-t-elle un Y à donner ?"]]) } },
{ cle: "ou-gene", beat: 0, scene: "echiquier", tag: "1910 · Morgan", set: EX({ cr: CROIX.deux, fcnt: 1 }), sujet: "placer le gène sur un chromosome",
  text: ["Reprends les deux générations. En F₁, des mâles et des femelles aux yeux rouges. En F₂, aucune femelle aux yeux blancs.", { t: "Où placer le gène pour expliquer cette classe vide ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "C’est une hypothèse. Il reste à la mettre à l’épreuve." }, ...VF([
    ["Sur le chromosome X", true, "Oui : une femelle de F₂ reçoit l’X de son père, qui a les yeux rouges. Un mâle n’a que l’X de sa mère."],
    ["Sur le chromosome Y", false, "Tu as lu « des mâles seulement » comme « sur le Y ». Les fils de la F₁ ont reçu le Y du mâle aux yeux blancs, et leurs yeux sont rouges.", "Les mâles de la F₁ ont reçu le Y du mâle aux yeux blancs. De quelle couleur sont leurs yeux ?"],
    ["Sur un autosome", false, "Tu as oublié le sexe. Un autosome se transmet de la même façon aux deux sexes : des femelles auraient aussi les yeux blancs.", "Avec un autosome, mâles et femelles auraient-ils des résultats différents ?"]]) } },
{ cle: "genotype-male", beat: 0, scene: "fecond", set: FE({ seul: 1, male: MALE_R }), sujet: "écrire le génotype d’un mâle",
  text: ["L’allèle s’écrit en exposant, sur le chromosome qui le porte : R pour les yeux rouges, r pour les yeux blancs.", { t: "Quel est le génotype du mâle aux yeux blancs ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { al: 1 }, d: 800 }], apres: { html: "Un mâle n’a qu’un exemplaire de ce gène : il est [[hemizygote|hémizygote]] pour lui." }, ...VF([
    [H("X^{r} Y"), true, "Oui : un seul X, donc un seul allèle, et il se voit."],
    [H("X^{r} X^{r}"), false, "Tu as écrit deux X : c’est le génotype d’une femelle.", "Combien de X a un mâle ?"],
    [H("X^{r} Y^{r}"), false, "Tu as mis un allèle sur le Y. Le gène est sur l’X : le Y ne le porte pas, on l’écrit sans exposant.", "Sur quel chromosome as-tu placé le gène à l’étape précédente ?"]]) } },
{ cle: "f2-cases", beat: 0, scene: "rencontre", set: { c0: 0, c1: 0, c2: 0, c3: 0, man: 1 }, ctl: "cases", sujet: "remplir l’échiquier d’un gène de l’X",
  need: () => S.cases.size >= 4, needLabel: "Remplis quatre cases",
  text: [H("La femelle de F₁ a reçu X^{R} de sa mère et X^{r} de son père. Le mâle de F₁ est X^{R} Y."), { t: "Remplis les quatre cases : chacune naît de la rencontre de deux gamètes.", fort: true }] },
{ cle: "v-f2", beat: 0, scene: "echiquier", set: EX({ crx: 0, grille: 1, G: GRI.f2 }), sujet: "une part comptée parmi les mâles",
  text: () => [...(PARI1[ctx.rep("pari-f2")] ? [PARI1[ctx.rep("pari-f2")]] : []), { t: "Parmi les mâles, quelle part attend-on aux yeux blancs ?", fort: true }],
  verifie: { reveal: [{ p: { cls: "M" }, d: 300 }], apres: { html: `Morgan compte ${M2.Mb} mâles aux yeux blancs sur ${ent(MALES_F2)}, moins que la moitié attendue. <b>La preuve n’est pas ce rapport, c’est la classe vide : aucune femelle aux yeux blancs.</b><details class="detail"><summary>Le compte complet de 1910</summary><p>En F₁, Morgan a aussi compté trois mâles aux yeux blancs. Il les attribue à une nouvelle mutation et les laisse de côté.</p></details>` }, ...VF([
    ["La moitié", true, "Oui : deux cases sont des mâles, une seule a les yeux blancs."],
    ["Le quart", false, "Tu as compté sur toute la descendance. La question porte sur les mâles : deux cases, pas quatre.", "Combien de cases sont des mâles ?"],
    ["Tous", false, H("Tu as pris un caractère vu chez des mâles pour un caractère de tous les mâles. Celui qui reçoit X^{R} a les yeux rouges."), "Quels gamètes la mère donne-t-elle à ses fils ?"]]) } },
{ cle: "femelle-blanche", beat: 0, scene: "echiquier", tag: "1910 · Morgan", set: EX({ cr: CROIX.retour, G: GRI.retour, fill: 0 }), sujet: "une femelle aux yeux blancs",
  text: ["Morgan croise des femelles de la F₁ avec le mâle aux yeux blancs.", { t: "Parmi leurs filles, quelle part attend-on aux yeux blancs ?", fort: true }],
  pari: { label: "Réponds", reveal: VERS_GRILLE(4), apres: { html: H("Les quatre classes existent ; Morgan compte un peu moins de blancs qu’attendu. Une femelle peut avoir les yeux blancs : X^{r} X^{r}.") }, ...VF([
    ["La moitié", true, H("Oui : chaque fille reçoit X^{r} de son père, et X^{R} ou X^{r} de sa mère.")],
    ["Aucune", false, H("Tu as cru les yeux blancs réservés aux mâles. Une femelle les a quand elle reçoit X^{r} de ses deux parents."), "Quel X le père aux yeux blancs donne-t-il à ses filles ?"],
    ["Le quart", false, "Tu as compté sur toute la descendance, ou récité la F₂ de Mendel. La question porte sur les filles seulement.", "Parmi les filles seulement, quels X la mère peut-elle donner ?"]]) } },

/* ===== 1. le croisement inverse ===== */
{ cle: "pari-reciproque", beat: 1, scene: "echiquier", tag: "1910 · Morgan", set: EX({ cr: CROIX.duo }), sujet: "la F₁ du croisement inversé",
  text: ["Mets l’hypothèse à l’épreuve. On inverse le sexe des parents : une femelle aux yeux blancs, un mâle aux yeux rouges.", { t: "Quelle F₁ attends-tu ?", fort: true }],
  pari: { label: "Ton pari", reveal: VU, apres: { html: "Morgan a observé ce résultat : il va dans le sens de l’hypothèse. Deux croisements où l’on échange le sexe des parents sont dits [[croisements-reciproques|réciproques]]." }, ...BET([
    ["Que des yeux rouges, comme la première F₁", H("C’est vrai pour un autosome. Ici chaque fils reçoit l’X de sa mère, X^{r} : il a les yeux blancs.")],
    ["Des filles aux yeux rouges, des fils aux yeux blancs", H("C’est ce que l’hypothèse prédit : chaque fils reçoit l’X de sa mère, X^{r}."), 1],
    ["Des filles aux yeux blancs, des fils aux yeux rouges", H("Tu as donné à chaque enfant l’X du parent de son sexe. Un fils tient son X de sa mère ; une fille reçoit aussi X^{R} de son père.")]]) } },
{ cle: "signature", beat: 1, scene: "echiquier", set: EX({ cr: CROIX.sign }), sujet: "reconnaître un gène lié au sexe",
  text: ["Un autre gène, chez un rongeur : pelage gris ou blanc (cas construit). Les deux croisements réciproques donnent la même F₁, grise.", { t: "Où est ce gène ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `<ul class="hs-regle"><li>Réciproques identiques : autosome.</li><li>Réciproques différentes : gène [[lie-au-sexe|lié au sexe]].</li><li>Chez la mouche, des femelles ont aussi les yeux blancs : ce n’est pas le Y, c’est l’X.</li></ul>` }, ...VF([
    ["Sur un autosome", true, "Oui : échanger le sexe des parents ne change rien, le sexe n’intervient pas."],
    ["Sur le chromosome X", false, "Tu as étendu le cas de la mouche. Avec un gène de l’X, l’un des deux croisements donnerait des fils différents des filles.", "Avec la mouche, les deux F₁ étaient-elles identiques ?"],
    ["Sur le chromosome Y", false, "Un gène du Y passe du père à ses fils seulement. Échanger les parents aurait changé les fils.", "Que donnerait un père gris à ses fils, puis un père blanc aux siens ?"]]) } },
{ cle: "copie-x", beat: 1, scene: "echiquier", set: EX({ cr: CROIX.copie, fcnt: 1 }), ctl: "lignes", sujet: "ouvrir la copie sur le mode de transmission",
  text: ["Rédige l’interprétation du croisement ♀ yeux blancs × ♂ yeux rouges, de lignées pures.", { t: "Quelle phrase ouvre ta copie ?", fort: true }],
  deriv: [lig("Phénotypes", "♀ [r] × ♂ [R]"), lig("F₁", "♀ [R], ♂ [r]")],
  pari: { label: "Réponds", apres: { html: `La suite de la copie (forme indicative, calquée sur un corrigé du bac) :${copie(["<b>Dominance</b> : les femelles de F₁ ont reçu R et r, et sont [R] : R domine r", "<b>Génotypes</b> : ♀ X^{r} X^{r} × ♂ X^{R} Y", "<b>Gamètes</b> : 1 X^{r} × ½ X^{R} ; ½ Y", `<b>Résultats</b> : ${CR.inverse.map((c) => `${part(c.p)} ${c.sexe === "F" ? "♀" : "♂"} ${c.geno} ${c.phe}`).join(" ; ")}`])}Dans l’ordre, écris : le mode de transmission et sa raison, la dominance, les génotypes, les gamètes, l’échiquier, puis les résultats par sexe.` }, ...VF([
    ["F₁ séparée selon le sexe : gène lié au sexe", true, "Oui : les parents sont purs, et chaque phénotype va avec un sexe."],
    ["F₁ à deux phénotypes : un parent est hybride", false, "Tu as pris deux phénotypes pour le signe d’un hybride. Les parents sont ici de lignée pure, et chaque phénotype va avec un seul sexe.", "Dans la F₁, trouve-t-on des mâles aux yeux rouges ?"],
    ["Des mâles aux yeux blancs : gène porté par Y", false, "Tu as confondu « vu chez des mâles » et « porté par le Y ». Leur père a les yeux rouges, et c’est lui qui donne le Y.", "De quelle couleur sont les yeux de celui qui a donné le Y ?"]]) } },

/* ===== 2. pause ===== */
{ cle: "rappel", beat: 2, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "les filles d’un père aux yeux rouges",
  text: ["Mi-parcours : c’est le bon moment pour une pause. Avant de repartir, un rappel.", { t: H("Une femelle X^{R} X^{r} et un mâle X^{R} Y : quelle part des filles a les yeux blancs ?"), fort: true }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 800 }], ...VF([
    ["Aucune", true, H("Oui : chaque fille reçoit X^{R} de son père.")],
    ["Le quart", false, H("Tu as raisonné comme pour un autosome. Une fille reçoit toujours l’X de son père, ici X^{R}."), "Quel gonosome un père donne-t-il à toutes ses filles ?"],
    ["La moitié", false, H("Tu as donné aux filles le résultat des fils. Les fils ont l’X de leur mère seul ; une fille a aussi X^{R} de son père."), "Une fille a deux X : d’où vient le second ?"]]) } },

/* ===== 3. les bovins ===== */
{ cle: "pari-rouan", beat: 3, scene: "echiquier", set: EX({ cr: CROIX.veaux }), sujet: "la F₁ de deux robes",
  text: ["Chez les bovins Shorthorn, on croise une lignée pure à robe rouge et une lignée pure à robe blanche. Le croisement réciproque donne la même F₁.", { t: "À quoi ressembleront les veaux ?", fort: true }],
  pari: { label: "Ton pari", reveal: VU, ...BET([
    ["Tous rouges, ou tous blancs", "C’est la F₁ des pois de Mendel, où un allèle domine. Ici, aucun veau n’est tout rouge ni tout blanc : tous sont [[rouan|rouans]]."],
    ["Moitié rouges, moitié blancs", "Deux lignées pures donnent une F₁ homogène : chaque veau a reçu un allèle de chaque parent. Tous sont [[rouan|rouans]]."],
    ["Tous pareils, mais différents des deux parents", "C’est le résultat attendu : tous les veaux sont [[rouan|rouans]].", 1]]) } },
{ cle: "rouan-lire", beat: 3, scene: "echiquier", set: EX({ cr: CROIX.veaux, fcnt: 1, gros: 1 }), sujet: "ce que dit un pelage rouan",
  text: ["Sur un veau rouan, chaque poil est rouge ou blanc.", { t: "Que dit ce pelage des deux allèles ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "C’est la <b>codominance</b>." }, ...VF([
    ["Aucun des deux ne masque l’autre", true, "Oui : un hybride montre ici les deux caractères à la fois."],
    ["Le rouge domine, mais il est affaibli", false, "Tu as cherché un allèle dominant à tout prix. Un allèle dominant masquerait l’autre : on ne verrait aucun poil blanc.", "Si le rouge dominait, verrais-tu des poils blancs ?"],
    ["Les deux couleurs se sont mélangées", false, "Tu as imaginé une teinte moyenne. Chaque poil garde sa couleur : les deux allèles s’expriment, ils ne fusionnent pas.", "Y a-t-il des poils d’une couleur entre rouge et blanc ?"]]) } },
{ cle: "ecrire-codo", beat: 3, scene: "echiquier", set: EX({ cr: CROIX.veaux, fcnt: 1 }), sujet: "écrire deux allèles codominants",
  text: ["Une lettre minuscule désigne un allèle masqué chez l’hybride. R est l’allèle des poils rouges ; l’autre est celui des poils blancs.", { t: "Comment écrire le génotype d’un veau rouan ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Deux allèles qui s’expriment tous les deux chez l’hybride : c’est la [[codominance]]." }, ...VF([
    ["R//B", true, "Oui : deux majuscules, car les deux allèles s’expriment. Son phénotype s’écrit [RB]."],
    ["R//r", false, "Tu as écrit une dominance. La minuscule annonce un allèle masqué, et les poils blancs se voient.", "Quel allèle est masqué chez un rouan ?"],
    ["RB", false, "Tu as écrit un phénotype sans crochets. Le génotype montre deux chromosomes : une double barre sépare les allèles.", "Comment sépare-t-on les deux allèles d’un génotype ?"]]) } },
{ cle: "pari-f2-rouan", beat: 3, scene: "echiquier", set: EX({ cr: CROIX.veaux2, G: GRI.rouans, fill: 0 }), sujet: "les veaux de deux rouans",
  text: ["On croise un taureau rouan et une vache rouanne.", { t: "Quels veaux attends-tu ?", fort: true }],
  pari: { label: "Ton pari", reveal: VERS_GRILLE(4), apres: { html: "Chaque robe désigne un seul génotype : pas besoin de croisement-test. Avec un parent pur, un rouan donnerait deux robes, moitié-moitié." }, ...BET([
    ["Que des rouans, comme leurs parents", "Tu as pris les rouans pour une lignée pure. Un rouan est R//B : la moitié de ses gamètes porte R, l’autre B."],
    ["Trois quarts d’une robe, un quart d’une autre", "C’est le 3 pour 1 de la dominance. Sans allèle masqué, R//R et R//B n’ont pas la même robe : il y a trois classes."],
    ["Des rouges, des rouans et des blancs", "C’est ce que donne l’échiquier : un quart, une moitié, un quart.", 1]]) } },

/* ===== 4. un cas construit ===== */
{ cle: "male-x", beat: 4, scene: "fecond", tag: "Cas construit", set: FE({ seul: 1, male: MALE_E }), sujet: "un mâle et deux allèles codominants",
  text: ["Imagine un gène de l’X à deux allèles codominants : E donne des poils gris, F des poils roux.", { t: "Quels phénotypes un mâle peut-il montrer ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { deux: 1 }, d: 1000 }, { p: { al: 1 }, d: 700 }], ...VF([
    ["[E] ou [F]", true, "Oui : un seul X, donc un seul des deux allèles."],
    ["[E], [F] ou [EF]", false, "Tu as donné deux allèles à un mâle. Il n’a qu’un X : [EF] demande deux X.", "Combien d’allèles de ce gène un mâle porte-t-il ?"],
    ["[E] seulement", false, H("Tu as fait de E un allèle dominant. Un mâle X^{F} Y n’a que F, et F s’exprime."), H("Que montre un mâle qui a reçu X^{F} ?")]]) } },
{ cle: "mele-x", beat: 4, scene: "echiquier", tag: "Cas construit", set: EX({ crx: 0, grille: 1, G: GRI.construit, fill: 0 }), sujet: "deux allèles codominants sur l’X",
  text: [H("On croise une femelle X^{E} X^{F} et un mâle X^{E} Y."), { t: "Quelle descendance attends-tu, sexe par sexe ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { fill: 4 }, d: 2000 }, { p: { leg: 1 }, d: 600 }], ...VF([
    ["♀ ½ [E], ½ [EF] ; ♂ ½ [E], ½ [F]", true, H("Oui : les filles ont aussi l’X^{E} de leur père ; les fils n’ont que l’X de leur mère.")],
    ["♀ ½ [E], ½ [EF] ; ♂ ½ [E], ½ [EF]", false, "Tu as donné aux fils le résultat des filles. Un fils n’a qu’un X : il ne peut pas être [EF].", "Un fils peut-il porter E et F ?"],
    ["♀ ½ [E], ½ [EF] ; ♂ tous [E]", false, H("Tu as donné aux fils l’X de leur père. Leur X vient de leur mère : X^{E} ou X^{F}."), "D’où vient l’X d’un fils ?"]]) } },

/* ===== 5. au bac : un exemple (SVT 2026 N, exercice 3) ===== */
{ cle: "bac-geste", beat: 5, scene: "bac", tag: TAG26, set: { ex: 0, z: -1 }, sujet: "par où commencer",
  text: ["Lis les deux croisements. La question 1 demande le mode de transmission des deux caractères.", { t: "Quel est ton premier geste ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Les deux exemples viennent des filières SVT et SM-A ; la réponse à rédiger, à la fin, vient de la filière PC. La capacité est la même." }, ...VF([
    ["Comparer F₁ et F’₁, sexe par sexe, pour chaque caractère", true, "Oui : la question 1 demande le mode de transmission, et il se lit dans cette comparaison."],
    ["Dresser l’échiquier de chaque croisement, avec les gamètes", false, "Tu as calculé avant de lire. L’échiquier demande de savoir où sont les gènes : c’est la question 2.", "Peux-tu écrire un génotype sans savoir quel chromosome porte le gène ?"],
    ["Chercher un rapport 9:3:3:1 dans la descendance", false, "Tu as récité une F₂. Les parents sont ici de lignée pure et l’énoncé ne donne aucun effectif.", "Quelle génération l’énoncé décrit-il ?"]]) } },
{ cle: "bac-couleur", beat: 5, scene: "bac", tag: TAG26, set: { ex: 0, z: -1 }, sujet: "le mode de transmission de la couleur",
  text: ["Question 1, premier caractère : la couleur du pelage.", { t: "Que concluent les deux croisements ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `${cite(["La génération F₁ est hétérogène pour la couleur de pelage, malgré que les parents soient de lignée pure → exception de la première loi de Mendel (accepter aussi que le croisement réciproque donne des résultats différents)→ gène de la couleur est lié au sexe (porté par chromosome X).", "Les femelles de F₁ sont noires tachetées de jaune → caractère intermédiaire → codominance entre l’allèle responsable du pelage jaune (J) et l’allèle responsable du pelage noir (N)."], "0,5 pt")}Le corrigé écrit « caractère intermédiaire » : ici, le mot veut dire que l’hybride ne ressemble à aucun des deux parents.` }, ...VF([
    ["Gène de l’X, allèles codominants", true, "Oui : les mâles changent d’un croisement à l’autre, et les femelles montrent les deux couleurs."],
    ["Gène de l’X, allèle du noir dominant", false, "Tu as lu les mâles de F₁ seulement. Les femelles sont noires tachetées de jaune : aucun allèle ne masque l’autre.", "De quelles couleurs est le pelage des femelles ?"],
    ["Gène d’un autosome, allèles codominants", false, "Tu as oublié de comparer les mâles : noirs en F₁, jaunes en F’₁.", "Les mâles sont-ils les mêmes dans les deux croisements ?"]]) } },
{ cle: "bac-longueur", beat: 5, scene: "bac", tag: TAG26, set: { ex: 0, z: -1 }, sujet: "le mode de transmission de la longueur",
  text: ["Deuxième caractère : la longueur des poils.", { t: "Que concluent les deux croisements ?", fort: true }],
  pari: { label: "Réponds", apres: { html: cite(["Le croisement réciproque donne les mêmes résultats que le premier croisement → gène de la longueur est porté par un chromosome autosomal.", "Dans les deux croisements F1 et F₁’ ont des poils courts→ l’allèle responsable du poils courts <i>(sic)</i> est dominat <i>(sic)</i> (A) et l’allèle responsable du poils longs <i>(sic)</i> est récessif (a)."], "0,5 pt") }, ...VF([
    ["Gène d’un autosome, poils courts dominants", true, "Oui : les deux F₁ sont identiques, et tous les hybrides ont des poils courts."],
    ["Gène de l’X, poils courts dominants", false, "Tu as étendu à ce caractère le résultat de la couleur. Les deux F₁ sont ici identiques.", "La longueur des poils change-t-elle d’un croisement à l’autre ?"],
    ["Gène d’un autosome, poils longs dominants", false, "Tu as inversé la dominance. L’allèle dominant est celui que montre la F₁.", "Quelle longueur de poils voit-on chez les hybrides ?"]]) } },
{ cle: "bac-indep", beat: 5, scene: "bac", tag: TAG26, set: { ex: 0, z: -1 }, sujet: "justifier l’indépendance des deux gènes",
  text: ["Fin de la question 1 : « montrez que les deux gènes sont indépendants ».", { t: "Quel argument écris-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: cite(["Le gène de la couleur est porté par un chromosome sexuel (X) et le gène de la longueur des poils est porté par un autosome.", "Les deux gènes sont portés par des chromosomes différents, donc les deux gènes sont indépendants."], "0,5 pt") }, ...VF([
    ["Ils sont portés par deux chromosomes différents", true, "Oui : le premier est sur l’X, le second sur un autosome."],
    ["Les deux caractères n’ont aucun rapport", false, "Tu as confondu les caractères et les gènes. Deux caractères sans rapport peuvent dépendre de deux gènes d’un même chromosome.", "Où se trouve chacun des deux gènes ?"],
    ["La F₁ montre deux phénotypes à parts égales", false, "Tu as pris une égalité pour une preuve. Ces deux phénotypes séparent les mâles des femelles, ils ne disent rien des deux gènes ensemble.", "À quoi correspondent ces deux moitiés ?"]]) } },
{ cle: "bac-2a", beat: 5, scene: "bac", tag: TAG26, set: { ex: 0, z: 0 }, ctl: "lignes", sujet: "les gamètes d’un gène de l’X et d’un gène d’autosome",
  text: ["Question 2.a : l’échiquier du croisement 1. N : pelage noir ; J : pelage jaune ; A, a : longueur des poils.", { t: "Quels gamètes le mâle donne-t-il ?", fort: true }],
  deriv: [lig("Phénotypes", "♂ [J, A] × ♀ [N, a]"), lig("Génotypes", "♂ X^{J} Y ; A//A × ♀ X^{N} X^{N} ; a//a")],
  pari: { label: "Réponds", apres: { html: `La femelle donne un seul type de gamète, ${H("1 X^{N} a/")}.${tableHTML(CR.bac1)}Résultats en F₁ : ${CR.bac1.map((c) => `${part(c.p)} ${c.sexe === "F" ? "♀" : "♂"} ${c.phe}`).join(" ; ")}. Barème : gamètes 0,25, échiquier 0,25, résultats 0,25.` }, ...VF([
    [H("½ X^{J} A/ ; ½ Y A/"), true, "Oui : chaque gamète porte un gonosome et un autosome."],
    [H("½ X^{J} A/ ; ½ Y^{J} A/"), false, "Tu as mis J sur le Y. Le Y ne porte pas ce gène.", "Quel chromosome porte le gène de la couleur ?"],
    [H("½ X^{J} Y ; ½ A//A"), false, "Tu as séparé les gènes au lieu de séparer les chromosomes. Un gamète reçoit un chromosome de chaque paire.", "Combien de chromosomes de chaque paire dans un gamète ?"]]) } },
{ cle: "bac-2b", beat: 5, scene: "bac", tag: TAG26, set: { ex: 0, z: 1 }, ctl: "lignes", sujet: "le génotype des fils du croisement 2",
  text: ["Question 2.b : le croisement 2.", { t: "Quel est le génotype des mâles de F’₁ ?", fort: true }],
  deriv: [lig("Phénotypes", "♂ [N, a] × ♀ [J, A]"), lig("Génotypes", "♂ X^{N} Y ; a//a × ♀ X^{J} X^{J} ; A//A"), lig("Gamètes", "½ X^{N} a/ ; ½ Y a/ × 1 X^{J} A/")],
  pari: { label: "Réponds", apres: { html: `${tableHTML(CR.bac2)}Résultats en F’₁ : ${CR.bac2.map((c) => `${part(c.p)} ${c.sexe === "F" ? "♀" : "♂"} ${c.phe}`).join(" ; ")}. Même barème. <b>Vérifie toujours : l’échiquier doit redonner l’énoncé.</b>` }, ...VF([
    [H("X^{J} Y ; A//a"), true, "Oui : leur X vient de leur mère, donc leur pelage est jaune."],
    [H("X^{N} Y ; A//a"), false, "Tu as donné aux fils l’X de leur père. Un père donne son Y à ses fils.", "De quelle couleur sont les mâles de F’₁, dans l’énoncé ?"],
    [H("X^{N} X^{J} ; A//a"), false, "Tu as écrit le génotype des femelles : deux X.", "Combien de X a un mâle ?"]]) } },

/* ===== 6. au bac : à toi (SM-A 2024 R, exercice 2) ===== */
{ cle: "bac2-lieu", beat: 6, scene: "bac", tag: TAG24, set: { ex: 1, z: -1 }, sujet: "placer deux gènes",
  text: ["Question 2.b (0,5 pt). Compare la F’₁ et la génération du croisement réciproque, un caractère à la fois.", { t: "Où sont les deux gènes ?", fort: true }],
  pari: { label: "Réponds", apres: { html: cite(["Pour le caractère \"couleur des yeux\" : la génération F’₁ est hétérogène et le croisement réciproque donne une génération uniforme → le gène responsable est porté par le chromosome sexuel X", "Pour le caractère \"couleur du corps\" : la génération F’₁ est homogène, de même pour la génération issue du croisement réciproque → le gène responsable est porté par un autosome."], "2 × 0,25 pt") }, ...VF([
    ["Yeux : sur l’X ; corps : sur un autosome", true, "Oui : la couleur des yeux change avec le croisement et le sexe, celle du corps ne change pas."],
    ["Yeux : sur un autosome ; corps : sur l’X", false, "Tu as échangé les deux caractères. Le corps est gris dans les deux croisements.", "Quel caractère sépare les mâles des femelles ?"],
    ["Yeux et corps : chacun sur un autosome", false, "Tu as étendu aux yeux le résultat du corps. Les yeux changent avec le sexe et avec le croisement.", "La couleur des yeux est-elle la même chez les mâles et les femelles de la F’₁ ?"]]) } },
{ cle: "bac2-gametes", beat: 6, scene: "bac", tag: TAG24, set: { ex: 2, z: -1 }, sujet: "les gamètes de la femelle hybride",
  text: [H("Question 4 (1 pt). La femelle est X^{R} X^{r} ; N//n : yeux rouges, ailes normales."), { t: "Quels types de gamètes donne-t-elle ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `${copie([`<b>♀</b> : ${GRI.sma.rows.map((g) => `${g.pl} ${g.t}`).join(" ; ")}`, `<b>♂</b> : ${GRI.sma.cols.map((g) => `${g.pl} ${g.t}`).join(" ; ")}`])}${H("Le corrigé met la barre devant l’allèle : X^{R} /N. C’est le même gamète.")} Génotypes 0,25, gamètes 0,25.` }, ...VF([
    ["Quatre types, à parts égales", true, "Oui : les deux gènes sont indépendants, chaque X rencontre N ou n."],
    ["Deux types, à parts égales", false, "Tu as lié les deux gènes. L’X et l’autosome se séparent chacun de leur côté.", H("Avec X^{R}, le gamète reçoit-il toujours N ?")],
    ["Quatre types, à parts inégales", false, "Tu as pensé à des gènes liés et à un crossing-over. Ces deux gènes sont sur deux chromosomes différents.", "Ces deux gènes sont-ils sur le même chromosome ?"]]) } },
{ cle: "bac2-fin", beat: 6, scene: "echiquier", tag: TAG24, set: EX({ crx: 0, grille: 1, G: GRI.sma, fill: 0 }), sujet: "une part sur huit cases",
  text: [H("Sur ta feuille, remplis l’échiquier avec le mâle X^{r} Y ; n//n."), { t: "Quelle part de la descendance est une femelle [r ; n] ?", fort: true }],
  pari: { label: "Réponds", fixe: true, reveal: [{ p: { fill: 8 }, d: 2600 }, { p: { cls: "F[r ; n]" }, d: 300 }], apres: { html: `${cite(["¼ [ R; N]; ¼ [R; n]; ¼ [ r ; N]; ¼ [r ; n]"], "échiquier 0,25 pt, proportions 0,25 pt")}` }, ...VF([
    ["Aucune", false, H("Tu as cru le caractère récessif de l’X réservé aux mâles. Le père donne X^{r} à ses filles, la mère peut le donner aussi."), "Quel X le père donne-t-il à ses filles ?"],
    [part(CR.sma.find((c) => c.sexe === "F" && c.phe === "[r ; n]").p), true, "Oui : ¼ × ½. Une case sur huit."],
    ["1/4", false, "Tu as compté mâles et femelles ensemble. [r ; n] fait bien ¼ de la descendance, dont la moitié sont des femelles.", "Parmi les individus [r ; n], combien de cases sont des femelles ?"]]) } },
{ cle: "bac-redige", beat: 6, scene: "bac", tag: TAGP24, set: { ex: 3, z: -1 }, sujet: "déterminer et justifier un mode de transmission",
  text: ["Deux croisements de drosophiles : la couleur du corps, et des ailes avec ou sans nervures transversales.",
    "Question 3 : « En vous basant sur les résultats des deux croisements, déterminer, en justifiant votre réponse, le mode de transmission des deux caractères héréditaires étudiés. (1.5pt) »",
    { t: "À toi de rédiger : chaque conclusion avec sa preuve.", fort: true }],
  redige: { sur: 1.5, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Lis d’abord la F₁ du premier croisement : que dit une génération où tous les individus se ressemblent ?", "Compare ensuite les deux croisements, puis les mâles et les femelles du second. Finis par la place des deux gènes l’un par rapport à l’autre."],
    lignes: [
      { t: "J’ai écrit que la F₁ du premier croisement est homogène, donc que la première loi de Mendel est vérifiée.", p: 0.5 },
      { t: "J’en ai tiré les dominants : corps gris (G) et ailes avec nervures (N).", p: 0.25 },
      { t: "J’ai donné une preuve de l’hérédité liée au sexe : le second croisement, réciproque, donne une F₁ hétérogène malgré des parents de race pure.", p: 0.25 },
      { t: "J’ai conclu que les deux gènes sont portés par le chromosome X.", p: 0.25 },
      { t: "J’en ai déduit que les deux gènes sont liés.", p: 0.25 }],
    note: "Le partage des points est celui du corrigé officiel. La première ligne en réunit deux : 0,25 pour la F₁ homogène, 0,25 pour la loi. Pour l’X, une seule preuve suffit : la F₁ hétérogène, des croisements réciproques aux résultats différents, ou l’hérédité croisée (les fils ont le phénotype de leur mère, les filles celui de leur père)." } },

/* ===== 7. bilan ===== */
{ cle: "q1", beat: 7, scene: "quiz", tag: "Cas construit", set: { qi: 1, rv: 0 }, sujet: "le génotype d’un père",
  text: ["Chez un animal à gonosomes XX et XY, on suit un gène absent du Y. Une femelle [d] et un mâle [D] ont des filles toutes [D] et des fils tous [d].", { t: "Quel est le génotype du père ?", fort: true }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    [H("X^{D} Y"), true, H("Oui : il donne X^{D} à ses filles et Y à ses fils.")],
    ["D//d", false, "Tu as vu deux phénotypes et conclu à un hybride. Un père D//d donnerait des filles [d] et des fils [D] aussi.", "Avec un père D//d, toutes les filles seraient-elles [D] ?"],
    [H("X^{D} Y^{d}"), false, "Tu as mis un allèle sur le Y, où ce gène est absent. Les fils sont [d] par l’X de leur mère.", "Que dit l’énoncé du chromosome Y ?"]]) } },
{ cle: "q2", beat: 7, scene: "quiz", tag: "Cas construits", set: { qi: 2, rv: 0 }, sujet: "lire un rapport d’effectifs",
  text: ["Trois croisements entre deux parents de même phénotype. A : 228 et 72. B : 76, 149 et 75. C : 202 et 98.", { t: "Quel type de transmission pour A, B et C ?", fort: true }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 1200 }], ...VF([
    ["A dominance, B codominance, C gène létal", true, "Oui : 3 pour 1, puis 1:2:1, puis 2 pour 1."],
    ["A gène létal, B codominance, C dominance", false, "Tu as échangé 3 pour 1 et 2 pour 1. Calcule le rapport : 228 ÷ 72 est proche de 3.", "Divise le grand effectif par le petit, pour A puis pour C."],
    ["A dominance, B gène létal, C codominance", false, "Trois classes demandent trois phénotypes : aucun allèle n’est masqué. Un gène létal retire une case de l’échiquier : 3 pour 1 devient 2 pour 1.", "Un gène létal peut-il faire apparaître une troisième classe ?"]]) } },
{ cle: "q3", beat: 7, scene: "quiz", tag: "Exercice type · Partie I", set: { qi: 3, rv: 0 }, sujet: "vrai ou faux, quatre propositions",
  text: ["1. Un mâle XY reçoit son X de sa mère.<br>2. Deux croisements réciproques donnent toujours la même F₁.<br>3. Un hybride montre toujours un caractère intermédiaire.<br>4. Un mâle XY porte un seul allèle d’un gène de l’X absent du Y.", { t: "Quelle série est juste ?", fort: true }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 900 }], ...VF([
    ["(1, V) (2, F) (3, F) (4, V)", true, "Oui : 2 est faux pour un gène lié au sexe, 3 est faux quand un allèle domine."],
    ["(1, V) (2, V) (3, F) (4, V)", false, "Tu as gardé la règle des autosomes. Rappelle-toi les deux F₁ de Morgan.", "Les deux F₁ de Morgan étaient-elles identiques ?"],
    ["(1, V) (2, F) (3, V) (4, V)", false, "Tu as fait d’un cas une règle. Les hybrides de Mendel et la première F₁ de Morgan ressemblent à un des parents.", "La première F₁ de Morgan avait-elle des yeux roses ?"]]) } },
{ cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: [H("L’énigme est résolue : une femelle de la F₂ reçoit X^{R} de son père, un mâle n’a que l’X de sa mère."), "En 1911, Morgan écrit que ce facteur est porté par le chromosome X."], html: () => finHTML() },
];

// une étape pose son état d'un coup (`d: 1`) : en glissant depuis l'étape d'avant, l'échiquier rempli ou « 3 pour 1 »
// se lisait un tiers de seconde avant la question. Le mouvement vient des `reveal`, de `seq` et des cases à remplir.
STEPS.forEach((s) => { s.d = 1; });

/* ---------- les parties ---------- */
const BEATS = [
  { name: "Les mouches de Morgan", court: "Morgan" }, { name: "Le croisement inverse", court: "Inverse" }, { name: "Pause", court: "Pause" },
  { name: "Les bovins", court: "Bovins" }, { name: "Un cas construit", court: "Construit" }, { name: "Au bac : un exemple", court: "Bac" },
  { name: "Au bac : à toi", court: "À toi" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  gonosome: { t: "gonosome", d: "Un chromosome sexuel, X ou Y. Les autres chromosomes sont des autosomes." },
  hemizygote: { t: "hémizygote", d: "Un individu qui n’a qu’un exemplaire d’un gène, comme un mâle XY pour un gène de l’X absent du Y. L’allèle qu’il porte s’exprime toujours." },
  "lie-au-sexe": { t: "lié au sexe", d: "Se dit d’un gène porté par un chromosome sexuel. Sa transmission n’est pas la même chez les mâles et chez les femelles." },
  "croisements-reciproques": { t: "croisements réciproques", d: "Deux croisements entre les mêmes lignées, où l’on échange le sexe des parents." },
  codominance: { t: "codominance", d: "Deux allèles qui s’expriment tous les deux chez l’hybride : aucun ne masque l’autre. On écrit deux majuscules.",
    fig: `<button type="button" class="mot" data-mot="dominance-incomplete" aria-expanded="false">Et la dominance incomplète ?</button>` },
  "dominance-incomplete": { t: "dominance incomplète", d: "Certains livres séparent deux cas : codominance, quand l’hybride montre les deux caractères côte à côte ; dominance incomplète, quand il montre une teinte entre les deux. Pour un même animal, les sources ne choisissent pas toujours le même mot. Au bac, écris « codominance »." },
  rouan: { t: "rouan", d: "Robe où des poils colorés et des poils blancs sont mêlés." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
function finHTML() {
  // [étape jugée, l'acquis, l'étape à revoir, l'exercice]
  const P = [
    ["v-f2", "compter par sexe", "l’échiquier de la F₂ de Morgan", "« La F₂ d’un gène de l’X »", "à compter par sexe"],
    ["signature", "les croisements réciproques", "le rongeur gris ou blanc", "« Le croisement réciproque » et « X ou autosome »", "sur les croisements réciproques"],
    ["copie-x", "des parents purs ou hybrides", "la phrase qui ouvre la copie", "« X ou autosome »", "entre parents purs et parent hybride"],
    ["ecrire-codo", "la codominance", "les veaux de deux rouans", "« Deux hybrides codominants » et « Quel rapport, quel croisement ? »", "sur la codominance"],
    ["mele-x", "des allèles codominants de l’X", "le cas construit E et F", "« Codominance sur l’X »", "sur la codominance d’un gène de l’X"],
  ];
  const res = P.map(([k]) => ctx.juste(k));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("pari-f2") != null) paris.push(r("pari-f2") === 1 ? "tu avais vu les yeux blancs chez des mâles seulement" : "la classe vide de la F₂ t’a surpris");
  if (r("pari-reciproque") != null) paris.push(r("pari-reciproque") === 1 ? "tu avais prédit la F₁ du croisement inversé" : "la F₁ du croisement inversé t’a surpris");
  if (r("pari-rouan") != null) paris.push(r("pari-rouan") === 2 ? "tu avais vu des veaux différents de leurs parents" : "les veaux rouans t’ont surpris");
  if (r("pari-f2-rouan") != null) paris.push(r("pari-f2-rouan") === 2 ? "tu avais vu les trois robes" : "les trois robes t’ont surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const revoir = P.map(([, , etape, ex, q]) => `<li>Si tu hésites ${q} : revois ${etape}, puis fais ${ex}.</li>`).join("");
  return ty(`<p class="hs-res">${ligne}</p><a class="lien-exos" href="/pilote/heredite-sexe/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `<div class="next"><div class="pari-k">Si tu hésites</div><ol>${revoir}</ol></div>`
    + `<div class="next"><div class="pari-k">La suite, selon ta filière</div><ol><li>SVT et SM-A : <a href="/pilote/genetique-humaine">La génétique humaine</a>.</li><li>PC : les exercices de cette leçon. La génétique humaine n’est pas à ton programme.</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
S.cases = new Set();
const CTL = {
  // cases : l'élève remplit les quatre cases, une par une (boutons, ou un toucher sur la case) ; les gamètes glissent
  cases: { html: () => `<div class="ctl">${GRI.f2.cells.map((x, i) => `<button type="button" class="ctl-btn alt" data-case="${i}">${H(GRI.f2.rows[x.ri].t)} avec ${H(GRI.f2.cols[x.ci].t)}</button>`).join("")}</div><p class="ctl-note" id="casefb" aria-live="polite"></p>`,
    init() {
      const sc = scenes.rencontre, c = GRI.f2.cells;
      sc.manual = new Set(S.cases);
      const sync = (i) => {
        root.querySelectorAll("[data-case]").forEach((b) => { const k = +b.dataset.case, fait = S.cases.has(k); b.disabled = fait; b.classList.toggle("fait", fait); });
        $("#casefb").innerHTML = ty(i == null ? (S.cases.size >= 4 ? "Les quatre cases sont remplies." : "Touche une case, ou un bouton.") : `Case remplie : ${H(c[i].geno)}, ${c[i].sexe === "F" ? "une femelle" : "un mâle"}.`);
      };
      const remplir = (i) => { if (S.cases.has(i)) return; S.cases.add(i); [0, 1, 2, 3].forEach((k) => { if (k !== i && S.cases.has(k)) sc.manual.add(k); }); ctx.stop(); ctx.tween(sc, { man: 1, ["c" + i]: 1 }, 1700).then(() => { sc.manual.add(i); sc.render(); }); sync(i); ctx.majNav(); };
      root.querySelectorAll("[data-case]").forEach((b) => b.addEventListener("click", () => remplir(+b.dataset.case)));
      sc.onCell = (i) => { if (ctx.etape() && ctx.etape().cle === "f2-cases") remplir(i); };
      sync(null); sc.render();
    } },
  // une rédaction ligne à ligne, dans la police de l'interface : les lignes reçoivent leur HTML avant que le noyau n'appelle KaTeX
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("hs-ligne"); } }); } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { S.cases = new Set(); },
  plain: (s) => s.replace(/\/\//g, " barre ").replace(/♀/g, "femelle").replace(/♂/g, "mâle") };
});
}
