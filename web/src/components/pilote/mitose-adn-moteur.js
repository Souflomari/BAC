/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'information génétique : mitose, ADN, réplication » (SVT et PC, 2ᵉ Bac), format v3.
 * Plan d'auteur : docs/refonte/specs/mitose-adn.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Douze parties : l'énigme (combien de chromosomes recevra chaque cellule fille ?), ce qu'il faut savoir, la division
 * (les quatre phases de la mitose, la cellule végétale), qui commande (l'algue, le noyau, les chromosomes), de quoi est
 * faite l'information (Griffith, Avery, Hershey et Chase), le chromosome (une chromatide, une molécule d'ADN), la vie
 * d'une cellule (la figure-clé : la courbe de la quantité d'ADN et le chromosome), la molécule d'ADN, la copie
 * (Meselson et Stahl, la réplication), le retour à l'énigme, au bac, le bilan.
 *
 * Les scènes vivent dans mitose-adn-scenes-{a,b,c,d}.js, les outils et TOUS les nombres dans mitose-adn-outils.js ; le
 * déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune valeur numérique affichée
 * n'est tapée à la main : elle sort d'un calcul de mitose-adn-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./mitose-adn-autrement";
import {
  fr, N2, N, etatMitose, ADN_G1, ADN_S, ADN_G2, ADN_FILLE, CHROMATIDES_G2, CHROMATIDES_G1, BAC_N2, BAC_N, UA_G1, UA_G2, HC_P32_CULOT,
  SEQ6, compl, mot, FAUSSE, fracTxt, partHybrideTxt, partLegereTxt, outilsScene,
} from "./mitose-adn-outils";
import { scenesA } from "./mitose-adn-scenes-a";
import { scenesB, REPERES, REPERES_CYCLE } from "./mitose-adn-scenes-b";
import { scenesC } from "./mitose-adn-scenes-c";
import { scenesD } from "./mitose-adn-scenes-d";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
const { scenes, hooks, S } = ctx;
const $ = ctx.$;
const O = outilsScene(ctx);
const { ty } = O;

/* ---------- ce que le script calcule ---------- */
const A = etatMitose(5);                                              // l'anaphase : ce qui part vers chaque pôle
const BAREME = [0.75, 0.5, 0.75];                                      // le premier exercice type, indicatif
const bar = (x) => fr(x, x * 100 % 10 === 0 && x * 10 === Math.round(x * 10) ? 1 : 2);
const S6 = mot(SEQ6), C6 = mot(compl(SEQ6)), F6 = mot(SEQ6.map((b) => FAUSSE[b]));
const FIN = [
  ["La phase S copie, la mitose partage.", "Chaque fille reçoit un exemplaire de chaque chromosome."],
  ["Quatre phases, trois observations.", "Plaque ou pôles ? Une ou deux chromatides ? Combien ?"],
  [`${ADN_G1}*q* → ${ADN_G2}*q* → ${ADN_FILLE}*q*`, "L’ADN double, pas le nombre de chromosomes."],
  ["L’information est portée par l’ADN.", "Une chromatide = une molécule d’ADN."],
  ["La réplication est semi-conservative.", "Chaque molécule fille garde un brin de la mère."],
];

scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O);
scenesD(ctx, O, FIN);

/* ---------- le script ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "La division", court: "Division" },
  { name: "Qui commande ?", court: "Commande" }, { name: "De quoi est faite l’information", court: "Molécule" }, { name: "Le chromosome", court: "Contenu" },
  { name: "La vie d’une cellule", court: "Cycle" }, { name: "La molécule d’ADN", court: "ADN" }, { name: "La copie", court: "Copie" },
  { name: "Retour à l’énigme", court: "Retour" }, { name: "Au bac", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const q = (n) => `${n}<i>q</i>`;
// les états de base de chaque scène : tout ce que les étapes précédentes ont pu laisser est remis à zéro
const MI = (o) => ({ u: 0, cnt: 0, nm: 1, veg: 0, fd: 0, uB: 7, ...o });
const CY = (o) => ({ u: 0, chr: 0, vis: 0, lab: 0, hl: 0, ...o });
const TB = (doc, rows, rv) => ({ doc, rows, rv });
const RP = (o) => ({ nb: 12, cmp: 1, open: 0, n: 0, two: 0, bars: 0, mod: 0, enz: 1, ...o });
const P32 = "<sup>32</sup>P", S35 = "<sup>35</sup>S", N15 = "<sup>15</sup>N", N14 = "<sup>14</sup>N";

const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "enigme", beat: 0, scene: "mitose", set: MI({ u: 0, nm: 0 }), sujet: "le partage des chromosomes",
  text: ["Toutes les cellules d’un corps viennent d’une seule, l’œuf, par divisions successives.",
    `Voici une cellule à 2<i>n</i> = ${N2} : ses ${N2} chromosomes vont par deux, l’un venu du père, l’autre de la mère, d’où les deux couleurs. Elle va se diviser en deux.`,
    { t: "Combien de chromosomes recevra chaque cellule fille ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { fd: 1 }, d: 1500 }, { p: { cnt: 1 }, d: 600 }],
    apres: { html: "<b>Trois questions restent ouvertes : partager en deux sans perdre la moitié, comment ? Est-ce bien les chromosomes qui portent l’information génétique, et de quoi est-elle faite ? Comment la copie peut-elle être exacte ?</b>" },
    ...BET([
      [`${N2 / 2} : chacune reçoit la moitié`, `Tu as partagé les chromosomes en deux moitiés. Chaque cellule fille en reçoit ${N2}, autant que la mère : ${N2} et ${N2}.`],
      [`${N2} : chacune autant que la mère`, `Oui : ${N2} et ${N2}. Chaque fille a autant de chromosomes que la mère. Comment cela se passe-t-il ? La suite le montre.`, 1],
      ["cela dépend du hasard du partage", `Pas de hasard dans ce résultat : chaque fille reçoit exactement ${N2} chromosomes, comme la mère.`]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "v-savoir", beat: 1, scene: "zoom", set: { z: 0, c46: 1 }, sujet: "où sont les chromosomes",
  text: ["Une cellule humaine aussi contient des chromosomes. Un petit test avant de regarder la division.", { t: "Où sont-ils, et combien y en a-t-il ?", fort: true }],
  verifie: { reveal: [{ p: { z: 2 }, d: 1600 }], ...VF([
    ["dans le noyau, 46", true, "Oui : 46 chromosomes, dans le noyau de chaque cellule du corps."],
    ["dans le cytoplasme, 46", false, "Tu as cru que l’information est répartie dans toute la cellule. Les chromosomes sont dans le noyau.", "Que contient le noyau d’une cellule ?"],
    ["dans le noyau, 23", false, "Tu as pris le nombre d’un spermatozoïde ou d’un ovule pour celui d’une cellule. Une cellule du corps en a 46.", "Une cellule de la peau est-elle un spermatozoïde ou un ovule ?"]]) } },

/* ===== 2. la division ===== */
{ cle: "prophase", beat: 2, scene: "mitose", set: MI({ u: 2 }), d: 1, seq: [{ p: { u: 3 }, d: 2400, w: 300 }], sujet: "les deux bâtonnets d’un chromosome",
  text: ["Les chromosomes deviennent visibles et l’enveloppe du noyau s’efface.", "Chaque chromosome est fait de deux bâtonnets.", { t: "Que sont ces deux bâtonnets ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cnt: 1 }, d: 600 }],
    apres: { html: `Ce sont deux [[chromatide|chromatides]] sœurs, reliées par le [[centromere|centromère]] : le chromosome est [[bichromatidien]]. La cellule garde ${N2} chromosomes, soit ${etatMitose(3).chromatides} chromatides.` },
    ...VF([
      ["deux copies identiques, jointes en un point", true, "Oui : deux copies identiques du même chromosome."],
      [`deux chromosomes collés : il y en a donc ${2 * N2}`, false, `Tu as pris deux bâtonnets pour deux chromosomes. Un bâtonnet n’est pas un chromosome : la cellule en compte toujours ${N2}.`, "Combien de chromosomes la cellule comptait-elle avant, quand chacun n’avait qu’un bâtonnet ?"],
      ["une copie du père, une copie de la mère", false, "Tu as pris les deux bâtonnets pour un chromosome du père et un de la mère. Ceux-là sont deux chromosomes distincts ; ici, les deux bâtonnets sont des copies l’un de l’autre.", "Le père et la mère donnent-ils des chromosomes identiques ?"]]) } },
{ cle: "metaphase", beat: 2, scene: "mitose", set: MI({ u: 3, nm: 0 }), sujet: "l’alignement des chromosomes",
  text: ["Les chromosomes gagnent le milieu de la cellule.", `Chaque fille devra en recevoir ${N2}, autant que la mère.`, { t: "Comment s’y placent-ils ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { u: 4, nm: 1 }, d: 2200 }],
    apres: { html: "Les chromosomes s’alignent sur la [[plaque-equatoriale|plaque équatoriale]], tirés par les fibres du [[fuseau]] : c’est la métaphase." },
    ...BET([
      ["un par un, sur une même ligne", "Oui : alignés un par un, centromère sur la plaque.", 1],
      ["par paires, les deux de même taille côte à côte", "Tu as apparié les deux chromosomes de même taille : en mitose, ils restent séparés, chacun sur la ligne."],
      ["en désordre", "Pas de désordre : à ce moment, ils sont alignés un par un sur la plaque."]]) } },
{ cle: "anaphase", beat: 2, scene: "mitose", set: MI({ u: 4, nm: 0 }), sujet: "ce que sépare l’anaphase",
  text: ["Les chromosomes sont alignés, tirés par les fibres du fuseau.", { t: "Que va séparer l’anaphase ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { u: 5, nm: 1 }, d: 2200 }, { p: { cnt: 1 }, d: 600 }],
    apres: { html: `Le centromère se clive : chaque chromatide, devenue chromosome, part vers un pôle. Chaque pôle reçoit ${A.chrom} chromosomes à une chromatide.` },
    ...VF([
      ["les deux chromatides de chaque chromosome", true, `Oui : une chromatide de chaque chromosome part vers chaque pôle, donc ${N2} chromosomes à chaque pôle.`],
      ["les deux chromosomes de chaque paire", false, `Tu as cru que diviser, c’est prendre la moitié : chaque fille n’aurait que ${N2 / 2} chromosomes. La mitose sépare les deux chromatides de chacun.`, "Chaque fille doit-elle recevoir tous les chromosomes, ou la moitié ?"],
      ["les chromosomes, partis au hasard vers un pôle ou l’autre", false, "Pas de hasard : chaque chromatide est tirée vers un pôle par sa fibre, l’une vers chaque pôle.", "Combien de fibres tirent un même chromosome, et vers quels pôles ?"]]) } },
{ cle: "telophase", beat: 2, scene: "mitose", set: MI({ u: 5, cnt: 1 }), seq: [{ p: { u: 7 }, d: 2600, w: 300 }], sujet: "la fin de la mitose",
  text: ["Les chromosomes arrivent aux pôles, la cellule se partage en deux, puis les chromosomes se décondensent et l’enveloppe du noyau se reforme.",
    `Chaque cellule fille a ${N2} chromosomes, [[monochromatidien|monochromatidiens]] : une seule chromatide chacun.`, { t: "La mitose partage.", fort: true }] },
{ cle: "ordre-phases", beat: 2, scene: "schema", set: { mod: 0, on: 1, pl: 0 }, ctl: "schema", mode: "phases", need: () => S.sch.phases >= REPERES.length, needLabel: "Légende les quatre cellules", sujet: "reconnaître une phase",
  text: ["Quatre cellules en division, dessinées dans le désordre.", { t: "Choisis la légende de chaque cellule, l’une après l’autre.", fort: true }] },
{ cle: "vegetale", beat: 2, scene: "mitose", set: MI({ u: 5.6, nm: 0, veg: 1 }), sujet: "la division d’une cellule végétale",
  text: ["Une cellule de pointe de racine est entourée d’une paroi rigide.", "Ses chromosomes sont arrivés aux pôles.", { t: "Comment la cellule se partage-t-elle ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { u: 7, nm: 1 }, d: 2600 }],
    apres: { html: `La cellule végétale se partage par une cloison, construite du centre vers les bords ; la cellule animale, par un étranglement. Dans les deux cas, chaque fille reçoit ${N2} chromosomes.` },
    ...VF([
      ["une cloison se construit au milieu de la cellule", true, "Oui : une cloison se construit au milieu, entre les deux lots de chromosomes, et s’étend jusqu’à la paroi."],
      ["la cellule s’étrangle au milieu, comme une cellule animale", false, "Tu as cru que végétale et animale se divisent pareil. La paroi rigide empêche l’étranglement : une cloison se construit à la place.", "Une paroi rigide peut-elle se pincer en son milieu ?"],
      ["elle garde deux noyaux dans une seule cellule", false, "La paroi n’empêche pas le partage : une cloison sépare les deux lots de chromosomes et fait deux cellules.", "Chaque fille doit-elle être une cellule à part entière ?"]]) } },

/* ===== 3. qui commande ===== */
{ cle: "acetabulaire", beat: 3, scene: "table", set: TB("acet", 4, 2), sujet: "qui commande la forme",
  text: ["Une algue géante est faite d’une seule cellule, avec un seul noyau, dans le pied.", "On coupe le chapeau de deux individus d’espèces différentes, puis on greffe sur le pied de chacun la tige de l’autre espèce.", { t: "Le chapeau qui repousse prend la forme…", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { rv: 4 }, d: 1400 }],
    apres: { html: "Ce qui commande la forme est dans le pied. Mais le pied contient le noyau <b>et</b> du cytoplasme." },
    ...BET([
      ["celle de l’espèce du pied", "Oui : le chapeau qui repousse prend la forme de l’espèce du pied, quelle que soit l’origine de la tige.", 1],
      ["celle de l’espèce de la tige greffée", "Tu as cru que la partie qui montre la forme la porte : la tige greffée vient de l’autre espèce, mais le chapeau qui repousse prend la forme de l’espèce du pied."],
      ["un mélange des deux", "À terme, pas de mélange : le chapeau qui repousse prend la forme de l’espèce du pied."]]) } },
{ cle: "noyau-conclusion", beat: 3, scene: "table", set: TB("acet", 5, 5), sujet: "isoler le noyau",
  text: ["On ajoute un noyau de l’espèce 2 à une algue entière de l’espèce 1, qui garde son noyau et son cytoplasme.", "Le chapeau qui pousse porte des caractères des deux espèces.", { t: "Qu’ajoute cette ligne à la greffe de tiges ?", fort: true }],
  pari: { label: "Réponds",
    apres: { html: "Un noyau ajouté, sans cytoplasme de l’autre espèce, suffit à changer la forme : l’information qui commande la forme est dans le noyau." },
    ...VF([
      ["ce qui commande la forme est dans le noyau", true, "Oui : ajouter un noyau seul change la forme du chapeau. Le noyau porte l’information qui commande la forme."],
      ["ce qui commande la forme est dans le noyau et le cytoplasme réunis", false, "Tu as conclu comme avec la greffe seule, qui garde le noyau et le cytoplasme du pied ensemble. Cette ligne ajoute un noyau sans cytoplasme de l’autre espèce : il suffit à changer la forme.", "La greffe d’une tige sépare-t-elle le noyau du cytoplasme du pied ?"],
      ["ce qui commande la forme est dans le cytoplasme", false, "Tu as pris la taille pour le rôle : le cytoplasme est la plus grande partie, mais ici c’est l’ajout d’un noyau qui change la forme.", "Qu’a-t-on ajouté à l’algue entière : du cytoplasme ou un noyau ?"]]) } },
{ cle: "chromosomes-role", beat: 3, scene: "table", set: TB("caryo", 0, 0), sujet: "le rôle des chromosomes",
  text: ["Voici, côte à côte, les chromosomes d’une cellule de pointe de racine avant sa division, et ceux de ses deux cellules filles.", "Document type : les formes sont celles d’un schéma.", { t: "Qu’est-ce qui désigne les chromosomes comme porteurs de l’information ?", fort: true }],
  pari: { label: "Réponds",
    apres: { html: "Les chromosomes transmettent l’information d’une cellule à ses filles." },
    ...VF([
      ["chaque fille en reçoit un exemplaire de chacun", true, "Oui : les deux filles ont les mêmes chromosomes que la mère, en nombre et en forme."],
      ["ils se trouvent dans le noyau de la cellule", false, "Être dans le noyau ne prouve pas un rôle dans la transmission : c’est le fait que chaque fille reçoive le même lot qui le montre.", "Le document montre-t-il où ils sont, ou ce que reçoivent les filles ?"],
      ["ils sont répartis au hasard entre les deux filles", false, "Le document montre le contraire : mêmes nombres, mêmes formes dans les deux filles. Pas de hasard dans ce partage.", "Les deux filles ont-elles des chromosomes différents ?"]]) } },

/* ===== 4. de quoi est faite l'information ===== */
{ cle: "griffith", beat: 4, scene: "table", tag: "1928 · Griffith", set: TB("griffith", 4, 3), sujet: "l’expérience de Griffith",
  text: ["Griffith injecte à des souris deux souches de la même bactérie, R et S. Les trois premières lignes sont connues.", { t: "Dernière injection : des S tuées par la chaleur et des R vivantes, ensemble. Que devient la souris ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { rv: 4 }, d: 1200 }],
    apres: { html: "Quelque chose des S mortes a transformé des R en S : un [[principe-transformant|principe transformant]]." },
    ...BET([
      ["elle vit : aucune des deux ne tue seule", "Tu as cru que ce qui est mort ne transmet rien. Pourtant la souris meurt : quelque chose des S tuées a agi sur les R."],
      ["elle meurt, et son sang contient des S vivantes", "Oui : elle meurt, et on retrouve des S vivantes dans son sang.", 1],
      ["elle meurt, mais son sang ne contient que des R", "Elle meurt bien, mais on retrouve des S vivantes dans son sang : les R ont été transformées en S."]]) } },
{ cle: "avery-protocole", beat: 4, scene: "table", set: TB("avery", 1, 1), sujet: "proposer un protocole",
  text: ["Un extrait de bactéries S tuées transforme des R vivantes en S. Il contient notamment des protéines et de l’ADN.", "Le problème : laquelle de ces molécules transforme les R ?", { t: "Quelle expérience permet de le savoir ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 3 }, d: 900 }],
    apres: { html: "Une seule différence entre deux lots : c’est ainsi qu’on éprouve une hypothèse." },
    ...VF([
      ["détruire un type de molécule de l’extrait, puis l’ajouter aux R", true, "Oui : on ne change qu’une chose entre les lots, et on regarde si la transformation reste."],
      ["injecter l’extrait entier à beaucoup plus de souris", false, "Répéter la même expérience ne dit pas quelle molécule agit : il faut faire varier un seul facteur.", "Répéter une expérience change-t-il quelque chose dans l’extrait ?"],
      ["observer l’extrait entier au microscope électronique", false, "Observer ne suffit pas à éprouver une hypothèse : il faut un résultat qui départage les deux molécules.", "Un microscope dit-il quelle molécule transforme les R ?"]]) } },
{ cle: "avery", beat: 4, scene: "table", tag: "1944 · Avery, MacLeod, McCarty", set: TB("avery", 3, 1), sujet: "l’expérience d’Avery",
  text: ["En 1944, on pense que seules les protéines, plus variées, peuvent porter l’hérédité.", { t: "La transformation disparaît quand on détruit…", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { rv: 3 }, d: 1600 }],
    ...BET([
      ["les protéines", "Tu as suivi l’idée de l’époque : les protéines, plus variées, semblaient mieux placées. Mais sans protéines, les R sont encore transformées."],
      ["l’ADN", "Oui : sans ADN, plus de transformation ; sans protéines, elle reste.", 1],
      ["les deux : il faut les deux", "Sans protéines seulement, la transformation reste : il n’en faut donc pas les deux."]]) } },
{ cle: "hershey-chase", beat: 4, scene: "table", tag: "1952 · Hershey et Chase", set: TB("hc", 2, 0), sujet: "l’expérience de Hershey et Chase",
  text: ["Un [[bacteriophage|virus de bactérie]] se fixe sur une bactérie ; peu après, la bactérie fabrique de nouveaux virus.",
    `On marque les protéines au ${S35}, l’ADN au ${P32}, deux [[isotope|isotopes]] radioactifs. Un mixeur détache les enveloppes ; la centrifugation sépare le culot (les bactéries) du surnageant (les enveloppes).`,
    { t: `Où est le ${P32} ?`, fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { rv: 2 }, d: 1200 }],
    ...BET([
      ["surtout dans le culot, avec les bactéries", `Oui : environ ${HC_P32_CULOT} % du ${P32} est dans le culot, avec les bactéries (valeur illustrative).`, 1],
      ["surtout dans le surnageant, avec les enveloppes", `Pas tout à fait : le ${P32} est surtout dans le culot, avec les bactéries ; c’est le ${S35} qui reste dans le surnageant.`],
      ["à moitié dans chacun", `Pas à égalité : le ${P32} est surtout dans le culot, avec les bactéries.`]]) } },
{ cle: "adn-support", beat: 4, scene: "table", set: TB("hc", 2, 2), sujet: "la molécule de l’hérédité",
  text: ["Les bactéries ont fabriqué de nouveaux virus.", { t: "Quelle molécule porte l’information génétique ?", fort: true }],
  pari: { label: "Réponds",
    apres: { html: "<b>L’information génétique est portée par l’ADN.</b>" },
    ...VF([
      ["l’ADN du virus", true, `Oui : le ${P32} est entré dans les bactéries, le ${S35} est resté dehors, et la bactérie fabrique de nouveaux virus : ce qui entre porte l’information.`],
      ["les protéines, plus variées que l’ADN", false, "Tu as suivi l’idée de l’époque. Mais ce sont les protéines qui restent dehors : elles ne portent pas l’information.", "Qu’est-ce qui entre dans la bactérie : les protéines ou l’ADN ?"],
      ["les deux, que le virus utilise tout entier", false, "Le virus a besoin de ses deux molécules, mais seul l’ADN entre dans la bactérie : c’est lui qui porte l’information.", "Les protéines entrent-elles dans la bactérie ?"]]) } },

/* ===== 5. le chromosome ===== */
{ cle: "coloration", beat: 5, scene: "table", set: TB("feulgen", 3, 3), sujet: "ADN et chromosomes",
  text: ["Le réactif de Feulgen ne colore que l’ADN. On le verse sur une pointe de racine.", { t: "Que montre ce document ?", fort: true }],
  pari: { label: "Réponds",
    apres: { html: "L’analyse chimique des chromosomes y trouve aussi des protéines : un chromosome = ADN + protéines. L’ADN s’y enroule autour de protéines, les histones, en [[nucleosome|nucléosomes]] : des perles sur un fil." },
    ...VF([
      ["les chromosomes contiennent de l’ADN", true, "Oui : la coloration montre de l’ADN dans les chromosomes, et dans le noyau des cellules qui ne se divisent pas."],
      ["les chromosomes ne sont faits que d’ADN", false, "La coloration montre ce qu’elle colore, pas l’absence d’autre chose : elle prouve de l’ADN, rien de plus.", "Le colorant dit-il ce qu’il ne colore pas ?"],
      ["l’ADN se trouve partout dans la cellule", false, "Le cytoplasme reste incolore : on n’y détecte pas d’ADN, qui est dans le noyau.", "Que devient le cytoplasme après coloration ?"]]) } },
{ cle: "une-molecule", beat: 5, scene: "zoom", set: { z: 2, c46: 0 }, sujet: "une chromatide, une molécule",
  text: ["Un chromosome non copié n’a qu’une chromatide.", { t: "Une chromatide contient combien de molécules d’ADN ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { z: 3 }, d: 1400 }],
    apres: { html: "Une chromatide = une molécule d’ADN. Un chromosome à deux chromatides en porte deux, identiques." },
    ...VF([
      ["une seule, très longue, repliée", true, "Oui : une seule molécule, immense, repliée sur elle-même."],
      ["plusieurs, mises bout à bout", false, "Tu as cru la chromatide faite de morceaux. C’est une seule molécule, très longue, qui se replie.", "Une chromatide est-elle faite de morceaux collés, ou d’un seul fil ?"],
      ["deux, une du père et une de la mère", false, "Tu as pris les chromatides sœurs pour les chromosomes du père et de la mère. Une chromatide est une seule molécule.", "Une chromatide vient-elle des deux parents à la fois ?"]]) } },

/* ===== 6. la vie d'une cellule (la figure-clé) ===== */
{ cle: "g1", beat: 6, scene: "cycle", set: CY({ u: 0, chr: 0, vis: 0, lab: 1 }), sujet: "le chromosome en G₁",
  text: [`Une cellule vient de naître d’une mitose, et elle est en G₁. On note <i>q</i> la quantité d’ADN d’un spermatozoïde ou d’un ovule : cette cellule en a ${q(ADN_G1)}.`, { t: "Que contient un de ses chromosomes ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chr: 1 }, d: 700 }],
    apres: { html: `Un sujet peut noter <i>Q</i> la quantité d’ADN de G₁ : c’est la même quantité, écrite autrement.` },
    ...VF([
      ["une chromatide, en long filament", true, "Oui : en G₁, l’ADN n’est pas encore copié. Le chromosome n’a qu’une chromatide, déroulée en long filament."],
      ["deux chromatides, en X", false, "Tu as cru qu’un chromosome a toujours la forme d’un X. Il ne l’a qu’après la copie de l’ADN, et condensé : en G₁, ni l’un ni l’autre.", "Le chromosome est-il déjà copié, et déjà replié ?"],
      ["deux chromatides, en filament", false, "Tu as supposé la copie déjà faite. En G₁, l’ADN n’est pas encore copié : une seule chromatide.", "Que fait la cellule avant de copier son ADN ?"]]) } },
{ cle: "phase-s", beat: 6, scene: "cycle", sujet: "la phase S double l’ADN", set: CY({ u: 0, chr: 1, vis: 0, lab: 1 }),
  text: ["La cellule ne se divise pas : elle est en interphase, la période qui sépare deux divisions.",
    `On suit la quantité d’ADN de la cellule au fil du temps. Au départ, ${q(ADN_G1)}.`,
    { t: "D’ici la fin de la prochaine division, quand cette quantité double-t-elle, s’il y a lieu ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { u: 1, lab: 2 }, d: 2400 }],
    ...BET([
      ["à aucun moment", `Tu as pris l’interphase pour un repos : la mesure double en pleine interphase, de ${q(ADN_G1)} à ${q(ADN_S)}. La cellule y copie son ADN.`],
      ["pendant l’interphase", `Oui, pendant l’interphase : de ${q(ADN_G1)} à ${q(ADN_S)}, avant toute division. Regarde le chromosome : il se copie par morceaux, puis il a deux chromatides.`, 1],
      ["pendant la division", `Tu as attribué la copie à la division : la mesure double avant elle, en pleine interphase, de ${q(ADN_G1)} à ${q(ADN_S)}.`]]),
    apres: { html: "Cette montée est la [[phase-s|phase S]] de l’[[interphase]] : l’ADN est copié. Avant elle, la phase G₁ ; après, la phase G₂. Les bulles sur le chromosome sont des [[oeil-de-replication|yeux de réplication]]." } } },
{ cle: "g2-compte", beat: 6, scene: "cycle", set: CY({ u: 1, chr: 0, vis: 0, lab: 2 }), seq: [{ p: { u: 2 }, d: 1400, w: 300 }], sujet: "les chromosomes en G₂",
  text: ["La cellule est maintenant en G₂ : la phase S est finie.", { t: "Combien a-t-elle de chromosomes, et de chromatides par chromosome ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chr: 1 }, d: 700 }],
    apres: { html: "L’ADN double, le nombre de chromosomes ne change pas." },
    ...VF([
      [`${N2}, chacun à deux chromatides`, true, `Oui : ${N2} chromosomes, ${CHROMATIDES_G2} chromatides. C’est l’ADN qui a doublé, pas le nombre de chromosomes.`],
      [`${CHROMATIDES_G2}, chacun à une chromatide`, false, `Tu as confondu le nombre de chromosomes et la quantité d’ADN. Ce sont les chromatides qui sont deux fois plus nombreuses (${CHROMATIDES_G2} contre ${CHROMATIDES_G1}), pas les chromosomes.`, "La copie crée-t-elle de nouveaux chromosomes, ou une seconde chromatide dans chacun ?"],
      [`${CHROMATIDES_G2}, chacun à deux chromatides`, false, `Tu as doublé deux fois. Il y a toujours ${N2} chromosomes : ce sont eux qui ont chacun deux chromatides.`, "Combien de chromosomes la cellule avait-elle avant la phase S ?"]]) } },
{ cle: "ou-mitose", beat: 6, scene: "cycle", set: CY({ u: 2, chr: 1, vis: 1, lab: 0 }), sujet: "la mitose sur la courbe",
  text: ["Voici la suite de la courbe, jusqu’à la naissance des deux cellules filles.", { t: "Où placer la mitose sur cette courbe ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { lab: 3, hl: 1 }, d: 1200 }],
    apres: { html: "<b>La mitose est sur le palier haut : elle ne copie pas, elle partage. La phase S copie, la mitose partage.</b>" },
    ...BET([
      ["sur la montée", "Tu as fait doubler l’ADN par la mitose : la montée est la phase S, en interphase."],
      ["à la fin du palier haut, jusqu’à la chute", "Oui : la mitose est sur le palier haut, jusqu’à la chute. L’ADN y est déjà doublé : elle ne copie pas, elle partage.", 1],
      ["sur le palier bas, après la chute", "Après la chute, les deux cellules sont déjà formées : c’est la phase G₁ de chaque fille, pas la mitose."]]) } },
{ cle: "condensation", beat: 6, scene: "cycle", set: CY({ u: 2, chr: 1, vis: 1, lab: 3, hl: 1 }), seq: [{ p: { u: 3 }, d: 1800, w: 300 }], sujet: "ce que change la condensation",
  text: ["Début de la mitose. Au microscope, le chromosome ressemble maintenant à un X : c’est la condensation.", { t: "Qu’est-ce que la condensation change dans le chromosome ?", fort: true }],
  pari: { label: "Réponds",
    apres: { html: "Même ADN, même quantité : seul l’emballage change. L’ADN déroulé de l’interphase s’appelle la [[chromatine]] ; le mot [[mitose]] vient du grec « fil »." },
    ...VF([
      ["sa forme : le même ADN, replié, devient visible", true, "Oui : l’ADN est le même, seulement replié. La courbe reste plate, la quantité ne change pas."],
      ["sa quantité d’ADN : un X contient deux fois plus d’ADN", false, "Tu as pris la condensation pour une copie. La copie a eu lieu en phase S ; replier l’ADN n’en change pas la quantité.", "La courbe monte-t-elle pendant la condensation ?"],
      ["son nombre : chaque X compte pour deux chromosomes", false, `Tu as compté un X pour deux chromosomes : un X est un chromosome à deux chromatides. La cellule en compte toujours ${N2}.`, "Un X a deux bâtonnets : sont-ce deux chromosomes ?"]]) } },
{ cle: "chute", beat: 6, scene: "cycle", set: CY({ u: 4.4, chr: 0, vis: 1, lab: 3, hl: 1 }), sujet: "ce que reçoit une fille",
  text: ["La mitose se termine : la cellule se partage en deux, et la courbe redescend.", { t: "Chaque cellule fille contient…", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chr: 1 }, d: 700 }, { p: { u: 6 }, d: 2800, w: 300 }],
    ...VF([
      [`${N2} chromosomes à une chromatide, ${q(ADN_FILLE)}`, true, `Oui : ${N2} chromosomes à une chromatide, soit ${ADN_FILLE}<i>q</i>, comme une cellule en G₁.`],
      [`${N2 / 2} chromosomes à deux chromatides, ${q(ADN_FILLE)}`, false, `Tu as partagé les chromosomes en deux moitiés : chaque fille en reçoit ${N2}, comme la mère. La quantité, ${ADN_FILLE}<i>q</i>, est juste ; c’est le nombre de chromosomes qui ne l’est pas.`, "Chaque fille reçoit-elle la moitié des chromosomes, ou un exemplaire de chacun ?"],
      [`${N2} chromosomes à deux chromatides, ${q(ADN_FILLE)}`, false, `Tu as gardé les deux chromatides. Mais ${ADN_FILLE}<i>q</i> correspond à ${CHROMATIDES_G1} chromatides pour ${N2} chromosomes : une chacun.`, `Combien de chromatides correspondent à ${q(ADN_FILLE)} ?`]]) } },
{ cle: "g1-fille", beat: 6, scene: "cycle", set: CY({ u: 6, chr: 1, vis: 1, lab: 3, hl: 1 }), seq: [{ p: { u: 7 }, d: 1800, w: 300 }],
  text: ["La cellule fille est en G₁ : ses chromosomes sont décondensés.", { t: "Chaque fille a autant de chromosomes et d’ADN que la mère en G₁ : l’information est stable.", fort: true }] },
{ cle: "cycle-roue", beat: 6, scene: "schema", set: { mod: 1, on: 1, pl: 0 }, ctl: "schema", mode: "cycle", need: () => S.sch.cycle >= REPERES_CYCLE.length, needLabel: "Légende les quatre arcs", sujet: "le cycle cellulaire",
  text: ["Voici le [[cycle-cellulaire|cycle d’une cellule]] : la suite de ses étapes, dans le sens des flèches.", { t: "Légende les quatre arcs, l’un après l’autre.", fort: true }] },
// la courbe entière, le point en G₁ : le placer en métaphase donnerait 4q avant la réponse
{ cle: "rappel", beat: 6, scene: "cycle", set: CY({ u: 0, chr: 0, vis: 1, lab: 3 }), sujet: "une cellule en métaphase",
  text: ["Mi-parcours : c’est le bon moment pour une pause.", { t: `Une cellule à 2<i>n</i> = ${N2}, en métaphase, contient…`, fort: true }],
  verifie: { ...VF([
    [`${N2} chromosomes à deux chromatides, ${q(etatMitose(4).adn)}`, true, `Oui : ${N2} chromosomes, ${etatMitose(4).chromatides} chromatides, soit ${etatMitose(4).adn}<i>q</i>.`],
    [`${etatMitose(4).chromatides} chromosomes à une chromatide, ${q(etatMitose(4).adn)}`, false, `Tu as compté les chromatides comme des chromosomes. La cellule a ${N2} chromosomes, de deux chromatides chacun.`, "Un chromosome à deux chromatides compte-t-il pour un chromosome, ou pour deux ?"],
    [`${N2} chromosomes à une chromatide, ${q(ADN_G1)}`, false, `Tu as oublié la copie : en métaphase, chaque chromosome a deux chromatides, soit ${etatMitose(4).adn}<i>q</i>.`, "La copie de l’ADN a-t-elle eu lieu avant ou après la métaphase ?"]]) } },

/* ===== 7. la molécule d'ADN ===== */
{ cle: "nucleotide", beat: 7, scene: "nucleo", set: { nu: 0, n: 0, pr: 0 }, seq: [{ p: { nu: 1 }, d: 1200, w: 300 }, { p: { n: 4 }, d: 2400, w: 600 }, { p: { pr: 2 }, d: 1800, w: 600 }], sujet: "les nucléotides et leurs bases",
  text: ["L’ADN est une suite de [[nucleotide|nucléotides]] : chacun a un phosphate, un sucre et une base.", { t: "Il y a quatre bases : A, T, G et C.", a: 1 },
    { t: "Elles s’apparient d’un brin à l’autre, A avec T et G avec C : deux brins forment la [[double-helice|double hélice]].", a: 2, fort: true }] },
{ cle: "complementaire", beat: 7, scene: "replic", set: RP({ nb: SEQ6.length, cmp: 0 }), sujet: "le brin complémentaire",
  text: [`Voici un brin d’ADN de ${SEQ6.length} bases, lu de gauche à droite.`, { t: "Quelle est la séquence du brin complémentaire ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cmp: 1 }, d: 900 }],
    ...VF([
      [C6, true, `Oui : A face à T, G face à C, base par base.`],
      [S6, false, "Tu as copié le brin : complémentaire ne veut pas dire identique. En face d’un A, il faut un T.", "En face d’un A, trouve-t-on un autre A ?"],
      [F6, false, "Tu as apparié A avec G et T avec C. Les paires sont A-T et G-C.", "Rappelle-toi les paires vues juste avant : A avec quelle base ?"]]) } },

/* ===== 8. la copie ===== */
{ cle: "trois-modeles", beat: 8, scene: "replic", set: RP({ nb: 6, cmp: 0, bars: 1, mod: 0 }), seq: [{ p: { mod: 0 }, d: 200 }, { p: { mod: 1 }, d: 1200, w: 1600 }, { p: { mod: 2 }, d: 1200, w: 1600 }], sujet: "les trois façons de copier",
  text: ["Comment copier une molécule d’ADN ? Trois modèles sont possibles.",
    { t: "Conservatif : la molécule mère reste entière, une fille est toute neuve.", a: 0 },
    { t: "Semi-conservatif : chaque fille garde un brin de la mère, et fabrique l’autre.", a: 1 },
    { t: "Dispersif : chaque brin mêle de l’ancien et du neuf.", a: 2 }] },
{ cle: "meselson-1", beat: 8, scene: "densite", tag: "1958 · Meselson et Stahl", set: { g: 0 }, sujet: "la première génération",
  text: [`Des bactéries ont poussé sur un milieu au ${N15} : leur ADN est lourd. On les transfère sur du ${N14}, léger, le temps d’une seule copie.`, { t: "Où est l’ADN après cette copie ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { g: 1 }, d: 1400 }],
    ...BET([
      ["deux bandes, une lourde et une légère", "Tu as gardé la molécule mère entière : c’est le modèle conservatif. Meselson et Stahl trouvent une seule bande, intermédiaire : il est écarté."],
      ["une seule bande, intermédiaire", "Oui : une seule bande, entre le lourd et le léger. Le modèle conservatif est écarté ; le semi-conservatif et le dispersif restent possibles.", 1],
      ["une seule bande, légère", "Une bande légère supposerait que tout l’ADN est neuf. Or les brins lourds ne disparaissent pas : il en reste dans chaque molécule."]]) } },
{ cle: "meselson-2", beat: 8, scene: "densite", set: { g: 1 }, sujet: "la deuxième génération tranche",
  text: [`Après une copie sur ${N14}, une seule bande, intermédiaire.`, `Les bactéries se divisent une seconde fois, toujours sur ${N14}.`, { t: "Si la copie est semi-conservative, où sera l’ADN ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { g: 2 }, d: 1600 }],
    apres: { html: "Le modèle dispersif prévoyait une seule bande : il est écarté. Reste la réplication [[semi-conservative]] : chaque molécule fille garde un brin de la molécule mère." },
    ...VF([
      ["deux bandes, intermédiaire et légère, égales", true, "Oui : chaque molécule hybride donne une hybride et une légère. C’est ce que Meselson et Stahl observent."],
      [`deux bandes, intermédiaire et légère, ${fracTxt(1, 4)} et ${fracTxt(3, 4)}`, false, `Tu as compté 1/2ⁿ de molécules hybrides : il y a deux brins lourds au départ, donc 2 hybrides sur 4 molécules, ${partHybrideTxt(2)} et ${partLegereTxt(2)}.`, "Combien de brins lourds au départ ? Combien de molécules après deux copies ?"],
      ["une seule bande, entre intermédiaire et légère", false, "Tu as appliqué le modèle dispersif, où l’ancien ADN se répartit partout. En semi-conservatif, chaque brin reste entier.", "Une molécule hybride a un brin lourd entier. Après sa copie, dans combien de molécules est-il ?"]]) } },
{ cle: "deux-filles", beat: 8, scene: "replic", set: RP({ nb: 12, cmp: 1, open: 1, n: 0, two: 0, enz: 0 }), sujet: "deux molécules filles",
  text: ["Avant de se diviser, la cellule copie cette molécule : la double hélice s’ouvre, et chaque brin ancien va servir de modèle.", { t: "Quand la copie sera finie, que dira-t-on des deux molécules filles ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { n: 12 }, d: 3600, w: 300 }, { p: { two: 1 }, d: 1200 }],
    apres: { html: "Deux molécules identiques à la molécule mère : chacune garde un brin ancien et un brin neuf." },
    ...VF([
      ["identiques entre elles et à la molécule mère", true, "Oui : chaque brin sert de modèle, les deux filles ont la même séquence que la mère."],
      ["complémentaires l’une de l’autre", false, "Tu as pris le brin complémentaire pour la molécule complémentaire : chaque fille est une molécule entière, et les deux ont la même séquence.", "Chaque fille est-elle un brin seul, ou une molécule à deux brins ?"],
      ["l’une ancienne, l’autre neuve", false, "Ce serait le modèle conservatif, déjà écarté : ici, chaque fille garde un brin ancien.", "Chaque fille reçoit-elle un brin ancien ?"]]) } },
{ cle: "replication", beat: 8, scene: "replic", set: RP({ nb: 12, cmp: 1, open: 0, n: 0, two: 0 }), d: 1, seq: [{ p: { open: 1 }, d: 1200 }, { p: { n: 12 }, d: 4200, w: 300 }], sujet: "les ADN polymérases",
  text: ["Regardons la copie de plus près : la double hélice s’ouvre et deux ADN polymérases fabriquent chacune un brin neuf.",
    { t: "Chaque brin ancien sert de modèle : en face de lui, le brin neuf est construit base par base.", a: 1 },
    { t: "Dans la cellule, la copie commence en de nombreux points : les [[oeil-de-replication|yeux de réplication]] s’agrandissent et se rejoignent.", a: 1 }] },

/* ===== 9. retour à l'énigme ===== */
{ cle: "retour-enigme", beat: 9, scene: "mitose", set: MI({ u: 0, nm: 1, cnt: 0 }), sujet: "comment une fille reçoit tout",
  text: ["Au début, tu as parié sur le nombre de chromosomes de chaque fille.", { t: `Comment chaque fille reçoit-elle ${N2} chromosomes complets ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { u: 7, cnt: 2 }, d: 6400 }],
    apres: { html: "<b>Les trois questions de l’énigme sont résolues</b> : le partage (la mitose), l’information (l’ADN, dans les chromosomes), la copie exacte (chaque brin sert de modèle)." },
    ...VF([
      ["la phase S copie chaque ADN, la mitose en donne un à chaque fille", true, "Oui : la phase S copie, la mitose partage. Chaque fille reçoit une copie complète de chaque chromosome."],
      ["la mitose copie chaque ADN, puis en donne un à chaque fille", false, "Tu as attribué la copie à la mitose : la copie a lieu avant, en phase S. La mitose partage les deux copies.", "Quand l’ADN est-il copié : avant la mitose, ou pendant ?"],
      ["chaque fille reçoit la moitié des chromosomes, puis les refait", false, "Tu as partagé en deux moitiés. Chaque fille reçoit un exemplaire complet de chaque chromosome : rien n’est à refaire.", "Une fille reçoit-elle la moitié des chromosomes, ou tous ?"]]) } },
{ cle: "memes-adn", beat: 9, scene: "zoom", set: { z: 1, c46: 0 }, sujet: "le même ADN dans toutes les cellules",
  text: [{ t: "Que dire de l’ADN d’un neurone et de celui d’une cellule de la peau d’une même personne ?", fort: true }],
  pari: { label: "Réponds",
    apres: { html: "Même ADN, mais elles n’en utilisent pas les mêmes parties. <i>(Pour aller plus loin.)</i>" },
    ...VF([
      ["le même : toutes deux viennent de l’œuf, par mitoses", true, "Oui : la mitose donne des filles identiques, de l’œuf jusqu’à chaque cellule du corps."],
      ["différent : elles font des choses différentes", false, "Tu as cru que des cellules différentes ont des ADN différents. Toutes viennent de l’œuf : avant chaque mitose, l’ADN est copié à l’identique.", "La mitose donne-t-elle des filles identiques à la mère ?"],
      ["le même nombre de chromosomes : un ADN différent", false, "Tu as séparé le nombre et le contenu : des chromosomes copiés puis partagés par mitose gardent le même contenu.", "Les chromosomes d’une fille sont-ils des copies de ceux de la mère ?"]]) } },

/* ===== 10. au bac ===== */
{ cle: "bac-qcm-g1", beat: 10, scene: "cycle", set: CY({ u: 0, chr: 0, vis: 1, lab: 3, hl: 0 }), sujet: "le chromosome en G₁",
  text: ["Un vrai item du bac : Sciences Physiques, rattrapage 2024, première partie, II (0,5 pt par couple).",
    "<span class=\"ma-citation\">« 2. Au cours de la phase G₁ de l'interphase, chaque chromosome est : a. monochromatidien condensé. b. monochromatidien non condensé. c. bichromatidien non condensé. d. bichromatidien condensé. »</span>",
    { t: "Quel couple écris-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chr: 1 }, d: 700 }], apres: { html: "Corrigé officiel (RR 34F) : (2, b), 0,5 pt." },
    ...VF([
      ["(2, a)", false, "Tu as pris le chromosome de G₁ pour celui de la division. En G₁, il est déroulé : non condensé.", "En G₁, la cellule se divise-t-elle ?"],
      ["(2, b)", true, "Oui : une seule chromatide, pas encore copiée, et déroulée en long filament."],
      ["(2, c)", false, "Tu as placé la copie avant G₁. La phase S vient après G₁ : en G₁, une seule chromatide.", "La copie de l’ADN, c’est avant ou après G₁ ?"],
      ["(2, d)", false, "Tu as pris le chromosome de G₁ pour celui de la métaphase, copié et condensé ; en G₁, il n’est ni l’un ni l’autre.", "Le X, c’est un chromosome à quel moment ?"]]) } },
{ cle: "bac-qcm-s", beat: 10, scene: "cycle", set: CY({ u: 1, chr: 0, vis: 1, lab: 3, hl: 0 }), sujet: "la fin de la phase S",
  text: ["Même bloc : Sciences Physiques, rattrapage 2024, première partie, II (0,5 pt par couple).",
    "<span class=\"ma-citation\">« 4. A la fin de la phase S de l'interphase, les chromosomes sont : a. bichromatidiens et ne présentent pas des yeux de réplication. b. monochromatidiens et présentent des yeux de réplication. c. bichromatidiens et présentent des yeux de réplication. d. monochromatidiens et ne présentent pas des yeux de réplication. »</span>",
    { t: "Quel couple écris-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chr: 1 }, d: 700 }], apres: { html: "Corrigé officiel (RR 34F) : (4, a), 0,5 pt." },
    ...VF([
      ["(4, a)", true, "Oui : la copie est finie, chaque chromosome a deux chromatides, et les yeux de réplication ont disparu."],
      ["(4, b)", false, "Tu as pris la fin de la phase S pour son début : la copie est finie, donc deux chromatides par chromosome.", "À la fin de la copie, un chromosome a-t-il encore une seule chromatide ?"],
      ["(4, c)", false, "Tu as cru que les yeux de réplication persistent après la phase S. À la fin de la copie, les yeux se sont rejoints.", "Que deviennent les yeux de réplication quand la copie s’achève ?"],
      ["(4, d)", false, "Tu as cru que la phase S n’avait rien copié. À sa fin, chaque chromosome a deux chromatides.", "Que fait la phase S de l’ADN ?"]]) } },
{ cle: "bac-qcm-mitose", beat: 10, scene: "mitose", set: MI({ u: 0, nm: 0 }), sujet: "ce que permet la mitose",
  text: [    "<span class=\"ma-citation\">« 4. La mitose est une division qui permet : a. le brassage intrachromosomique suite au phénomène d'enjambement chromosomique ; b. la conservation du nombre des chromosomes chez les cellules filles en comparaison avec la cellule mère ; c. le passage d'une cellule mère diploïde à deux cellules filles haploïdes ; d. la séparation des chromosomes homologues lors de l'anaphase. »</span>",
    { t: "Item du bac (SVT, rattrapage 2020, I, II ; 0,5 pt par couple) : quel couple écris-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { fd: 1, nm: 1 }, d: 1500 }, { p: { cnt: 1 }, d: 600 }], apres: { html: "Corrigé officiel (RR 32F) : (4, b), 0,5 pt." },
    ...VF([
      ["(4, a)", false, "Tu as pris la méiose pour la mitose : l’enjambement et le brassage sont propres à la méiose. En mitose, les filles sont identiques à la mère.", "Les deux filles sont-elles différentes de la mère en mitose ?"],
      ["(4, b)", true, `Oui : chaque fille garde les ${N2} chromosomes de la mère.`],
      ["(4, c)", false, "Tu as pris la méiose pour la mitose : passer de diploïde à haploïde, c’est la méiose. En mitose, les filles restent diploïdes.", "Les filles ont-elles autant de chromosomes que la mère, ou moitié moins ?"],
      ["(4, d)", false, "Tu as pris la méiose pour la mitose : en mitose, les chromosomes homologues ne se séparent pas, ce sont les chromatides sœurs qui se séparent.", "Qu’as-tu vu se séparer à l’anaphase de la mitose ?"]]) } },
{ cle: "bac-doc", beat: 10, scene: "bac", set: { doc: 1, e1: 0, e2: 0, ex2: 0 }, seq: [{ p: { doc: 1 }, d: 800, w: 300 }], sujet: "exploiter un document",
  text: [`Exercice type, pas un sujet du bac : un animal à 2<i>n</i> = ${BAC_N2}, la quantité d’ADN par cellule (document 1) et trois cellules a, b, c (document 2).`,
    `Questions : 1. nomme la phase de chaque cellule en justifiant ; 2. situe a et b sur la courbe ; 3. explique comment la quantité d’ADN est conservée d’une génération de cellules à l’autre (barème indicatif : ${BAREME.map(bar).join(", ")}).`,
    { t: "Quel est ton premier geste ?", fort: true }],
  pari: { label: "Premier geste ?", reveal: [{ p: { e1: 1 }, d: 1800 }],
    ...BET([
      ["Décrire chaque cellule : plaque ou pôles, chromatides, nombre", "C’est le bon réflexe : trois observations décident de la phase, la place des chromosomes, les chromatides et leur nombre.", 1],
      ["Réciter les quatre phases dans l’ordre", "Réciter le cours ne répond pas à la question : il faut exploiter le document. Compte d’abord ce que montre chaque cellule."],
      ["Lire d’abord la courbe, puis les cellules", "Deux phases différentes peuvent avoir la même quantité d’ADN : la courbe seule ne nomme pas une cellule. Commence par les cellules."]]) } },
{ cle: "bac-lignes", beat: 10, scene: "bac", set: { doc: 1, e1: 1, e2: 0, ex2: 0 }, ctl: "lignes", sujet: "nommer une phase et situer une cellule",
  text: [`Question 1 : nomme la phase de chaque cellule, en justifiant (barème indicatif : ${bar(BAREME[0] / 3)} par cellule).`],
  deriv: [
    { tex: "", alt: `a : ${2 * BAC_N} chromosomes à 2 chromatides, épars dans la cellule : prophase`, h: `<b>a</b> : ${2 * BAC_N} chromosomes à 2 chromatides, épars dans la cellule : <b>prophase</b>`, r: `Les chromosomes sont visibles, mais pas encore alignés : prophase. (${bar(BAREME[0] / 3)} indicatif)` },
    { tex: "", alt: `b : ${2 * BAC_N} chromosomes à 2 chromatides, centromère sur la plaque : métaphase`, h: `<b>b</b> : ${2 * BAC_N} chromosomes à 2 chromatides, centromère sur la plaque : <b>métaphase</b>`, r: `Des chromosomes à deux chromatides alignés sur la plaque : métaphase. (${bar(BAREME[0] / 3)} indicatif)` },
    { tex: "", alt: `c : ${2 * BAC_N} chromosomes à 1 chromatide vers chaque pôle : anaphase`, h: `<b>c</b> : ${2 * BAC_N} chromosomes à 1 chromatide vers chaque pôle : <b>anaphase</b>`, r: `Les chromatides se sont séparées, une chromatide de chaque chromosome part vers chaque pôle : anaphase. (${bar(BAREME[0] / 3)} indicatif)` }],
  pari: { label: "Ligne 4 : où sont a et b sur la courbe ?", reveal: [{ p: { e2: 1 }, d: 1200 }],
    apres: { html: `Question 3 : la phase S double l’ADN, de ${UA_G1} à ${UA_G2} UA ; à l’anaphase, une chromatide de chaque chromosome part vers chaque pôle ; chaque fille reçoit ${2 * BAC_N} chromosomes et ${UA_G1} UA. (${bar(BAREME[2])} indicatif)` },
    ...VF([
      [`a et b sur le palier à ${UA_G2} UA`, true, `Oui : en prophase et en métaphase, la copie est faite et la cellule n’est pas encore divisée : ${UA_G2} UA. (${bar(BAREME[1])} indicatif)`],
      [`a sur la montée, b sur le palier à ${UA_G2} UA`, false, `Tu as fait copier l’ADN par la prophase : la copie a lieu avant, en phase S. En prophase, l’ADN est déjà à ${UA_G2} UA.`, "La copie est-elle déjà faite quand les chromosomes ont deux chromatides ?"],
      [`a sur le palier à ${UA_G2} UA, b sur le palier à ${UA_G1} UA`, false, `Tu as placé la métaphase après le partage. En métaphase, la cellule n’est pas encore divisée : l’ADN est encore à ${UA_G2} UA.`, "La cellule est-elle déjà partagée en métaphase ?"]]) } },
{ cle: "bac-2", beat: 10, scene: "bac", set: { doc: 0, e1: 0, e2: 0, ex2: 1 }, sujet: "écarter le modèle conservatif",
  text: [`Second exercice type : des bactéries cultivées sur ${N15}, puis transférées sur ${N14} ; la figure donne trois modèles de copie et les bandes des générations 0 à 3. Consigne : montrer que la réplication est semi-conservative.`, { t: "Quelle est la ligne 1 de la copie ?", fort: true }],
  pari: { label: "Ligne 1 ?", ...VF([
    ["Génération 1 : une seule bande, intermédiaire : le modèle conservatif est écarté", true, "Oui : le conservatif donnerait une bande lourde et une légère. Il est écarté."],
    ["Génération 1 : une seule bande, intermédiaire : la réplication est semi-conservative", false, "Tu as conclu trop vite : la génération 1 écarte le conservatif, mais le dispersif donnerait aussi une bande intermédiaire.", "Quels modèles donnent une bande intermédiaire à la génération 1 ?"],
    ["Génération 1 : l’ADN est plus léger : il a été dégradé", false, "Tu as pris la densité pour la quantité : une bande moins lourde ne veut pas dire de l’ADN détruit, mais de l’ADN en partie neuf.", "Une bande plus légère signifie-t-elle moins d’ADN, ou un ADN de densité différente ?"]]) } },
{ cle: "bac-2-suite", beat: 10, scene: "bac", set: { doc: 0, e1: 0, e2: 0, ex2: 1 }, sujet: "écarter le modèle dispersif",
  text: ["La ligne 1 est écrite. Reste la génération 2.", { t: "Quelle est la ligne 2 ?", fort: true }],
  pari: { label: "Ligne 2 ?",
    apres: { html: "<b>Conclusion</b> : seul le modèle semi-conservatif rend compte des générations 1 et 2. <i>(Barème indicatif.)</i>" },
    ...VF([
      ["Génération 2 : deux bandes distinctes : le modèle dispersif est écarté", true, "Oui : le dispersif donnerait une seule bande, de plus en plus légère. Deux bandes distinctes l’écartent."],
      ["Génération 2 : deux bandes distinctes : le modèle conservatif revient", false, "Tu as pris deux bandes pour la signature du conservatif, qui donnerait une bande lourde. Ici, une bande intermédiaire et une légère.", "Le conservatif donnerait-il une bande lourde ou intermédiaire ?"],
      ["Génération 2 : deux bandes distinctes : la moitié de l’ADN est dégradée", false, "Tu as pris la densité pour la quantité : les deux bandes sont de l’ADN de densités différentes, pas de l’ADN détruit.", "Une bande légère est-elle de l’ADN détruit ?"]]) } },
{ cle: "bac-redige", beat: 10, scene: "mitose", set: MI({ u: 0, nm: 0 }), sujet: "définir la mitose",
  text: ["SVT, filière SVT, 2021, session normale, Partie I (restitution des connaissances).",
    "« I. Définir les termes suivants : a. Mitose. […] (1pt) » D’après le corrigé, cette définition vaut 0,5 pt.",
    { t: "À toi de rédiger, en une phrase complète.", fort: true }],
  redige: { sur: 0.5, consigne: "Prends une feuille et écris ta définition. Ensuite, on compare avec le corrigé.",
    indices: ["Dis d’abord de quoi on part et ce qu’on obtient à la fin.", "Compare ensuite ce qu’on obtient à ce dont on est parti."],
    lignes: [
      { t: "J’ai écrit que c’est la division d’une cellule mère.", p: 0.125 },
      { t: "J’ai écrit qu’elle donne deux cellules filles.", p: 0.125 },
      { t: "J’ai écrit qu’elles portent la même information génétique que la cellule mère.", p: 0.25 }],
    note: "Le corrigé accepte toute définition correcte et donne 0,5 pour l’ensemble ; le partage est le nôtre. « Génétiquement identiques à la cellule mère » compte aussi. « Le même nombre de chromosomes » est juste, mais incomplet : l’information aussi est conservée.",
    p: { fd: 1, nm: 1, cnt: 1 } } },

/* ===== 11. bilan ===== */
{ cle: "fin", beat: 11, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: ["Fin de la leçon sur l’information génétique."], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  chromatide: { t: "chromatide", d: "Un chromosome non copié a une chromatide, une molécule d’ADN. Copié, il en a deux, les chromatides sœurs, identiques, reliées par le centromère." },
  centromere: { t: "centromère", d: "L’endroit où les deux chromatides sœurs d’un chromosome copié sont reliées. Sur la figure, c’est le rond au milieu du chromosome." },
  bichromatidien: { t: "bichromatidien", d: "Un chromosome bichromatidien a deux chromatides : il a été copié, et ses chromatides ne sont pas encore séparées." },
  monochromatidien: { t: "monochromatidien", d: "Un chromosome monochromatidien n’a qu’une chromatide : il n’a pas été copié, ou ses chromatides sont déjà séparées." },
  "plaque-equatoriale": { t: "plaque équatoriale", d: "Le plan, au milieu de la cellule, où les chromosomes s’alignent en métaphase." },
  fuseau: { t: "fuseau", d: "Des fibres tendues entre les deux pôles de la cellule : certaines s’accrochent aux chromosomes et les déplacent." },
  interphase: { t: "interphase", d: "Tout ce qui sépare deux divisions : les phases G₁, S et G₂. La cellule n’y est pas au repos : elle grandit et copie son ADN." },
  "phase-s": { t: "phase S", d: "La phase de l’interphase où l’ADN est copié : la quantité d’ADN double, le nombre de chromosomes ne change pas." },
  "oeil-de-replication": { t: "œil de réplication", d: "Une bulle, le long de l’ADN, là où la copie est en cours : les deux brins sont ouverts et chacun sert de modèle. Les yeux s’agrandissent et se rejoignent." },
  nucleosome: { t: "nucléosome", d: "Un petit bout d’ADN enroulé autour d’un groupe de protéines, les histones. Vue au microscope électronique, la chromatine ressemble à un collier : chaque perle est un nucléosome." },
  chromatine: { t: "chromatine", d: "L’ADN déroulé et ses protéines, tel qu’il est dans le noyau d’une cellule qui ne se divise pas." },
  mitose: { t: "mitose", d: "La division d’une cellule en deux cellules filles qui ont les mêmes chromosomes qu’elle. Du grec « fil » : Flemming, qui voyait des fils dans le noyau en division, la nomme ainsi en 1882." },
  "cycle-cellulaire": { t: "cycle cellulaire", d: "La suite des étapes d’une cellule, de sa naissance à son partage en deux cellules filles, qui recommencent. Les durées ne sont pas égales." },
  "double-helice": { t: "double hélice", d: "La forme de l’ADN : deux brins enroulés l’un autour de l’autre, reliés par les paires de bases A-T et G-C. Watson et Crick, 1953." },
  "semi-conservative": { t: "semi-conservative", d: "Une réplication où chaque molécule fille garde un brin de la molécule mère et fabrique l’autre : la moitié est conservée." },
  "principe-transformant": { t: "principe transformant", d: "Le nom que Griffith donne à ce qui, dans les bactéries S tuées, transforme les R en S." },
  bacteriophage: { t: "bactériophage", d: "Un virus qui infecte les bactéries : il se fixe sur la bactérie, qui fabrique alors de nouveaux virus." },
  isotope: { t: "isotope", d: "Des atomes d’un même élément, de masses différentes. Un isotope radioactif, comme le ³²P ou le ³⁵S, permet de suivre une molécule." },
  nucleotide: { t: "nucléotide", d: "Le maillon de l’ADN : un phosphate, un sucre (le désoxyribose) et l’une des quatre bases A, T, G, C." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
function finHTML() {
  // [étape, ce qui est acquis (un énoncé juste), l'exercice, le piège]
  const P = [["g2-compte", "chromatide et chromosome", "l’exercice 2 (les comptes à chaque moment du cycle)", "chromatide et chromosome"], ["condensation", "la condensation ne double pas l’ADN", "l’exercice 3 (la courbe d’ADN d’un cycle)", "la mitose double l’ADN"],
    ["anaphase", "l’anaphase sépare les chromatides", "l’exercice 1 (reconnaître une phase)", "ce que sépare l’anaphase"], ["complementaire", "complémentaire n’est pas identique", "l’exercice 6 (le brin complémentaire)", "complémentaire n’est pas identique"],
    ["meselson-2", "les bandes de Meselson et Stahl", "l’exercice 7 (prédire les bandes)", "les bandes de Meselson et Stahl"], ["avery-protocole", "éprouver une hypothèse", "l’exercice 5 (la nature de l’ADN)", "éprouver une hypothèse"]];
  const res = P.map(([k]) => ctx.juste(k));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("enigme") != null) paris.push(r("enigme") === 1 ? "tu avais vu que chaque fille reçoit autant de chromosomes que la mère" : "le même nombre de chromosomes pour la mère et ses filles t’a surpris");
  if (r("phase-s") != null) paris.push(r("phase-s") === 1 ? "tu avais placé la copie de l’ADN pendant l’interphase" : "la copie de l’ADN pendant l’interphase t’a surpris");
  if (r("ou-mitose") != null) paris.push(r("ou-mitose") === 1 ? "tu avais placé la mitose sur le palier haut" : "la mitose sur le palier haut t’a surpris");
  if (r("meselson-1") != null) paris.push(r("meselson-1") === 1 ? "tu avais prévu la bande intermédiaire" : "la bande intermédiaire t’a surpris");
  const liste = paris.length ? `<div class="pari-k">Tes paris</div><ul class="ma-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : "";
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P[i][3]} » : ${P[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const suite = ["la leçon sur l’expression de l’information génétique : comment l’ADN commande la fabrication des protéines", "puis la leçon sur la méiose : la division qui fabrique les gamètes"];
  return ty(`<p class="ma-res">${phrase}</p>${liste}<a class="lien-exos" href="/pilote/mitose-adn/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `${plan ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">La suite</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
S.sch = { phases: 0, cycle: 0 }; S.schKo = new Set();
const resetS = () => { S.sch = { phases: 0, cycle: 0 }; S.schKo = new Set(); };
const CTL = {
  // le schéma à légender : un repère à la fois, l'élève choisit sa légende ; une légende fausse reçoit un indice et se grise
  schema: {
    html: (st) => { const L = (st.mode === "cycle" ? REPERES_CYCLE : REPERES).map((r) => r.t).sort((a, b) => a.localeCompare(b, "fr"));
      return `<div class="ctl"><div class="ma-chips" role="group" aria-label="Les légendes">${L.map((t) => `<button type="button" class="ma-chip ctl-btn" data-leg="${t}">${t}</button>`).join("")}</div></div><p class="ctl-note" id="schfb" aria-live="polite"></p>`; },
    init(st) {
      const sc = scenes.schema, cyc = st.mode === "cycle", R = cyc ? REPERES_CYCLE : REPERES, key = cyc ? "cycle" : "phases";
      const fin = cyc ? "Les quatre étapes sont légendées : après la mitose, la cellule fille reprend en G₁." : "Trois observations décident d’une phase : sur la plaque ou vers les pôles, une ou deux chromatides, combien de chromosomes.";
      const sync = (msg) => { const n = S.sch[key], fini = n >= R.length; sc.p.pl = n; sc.p.on = 1; sc.render();
        root.querySelectorAll("[data-leg]").forEach((b) => { const t = b.dataset.leg, place = R.findIndex((r) => r.t === t) < n; b.disabled = fini || place || S.schKo.has(t); b.classList.toggle("ma-place", place); });
        $("#schfb").innerHTML = ty((msg ? msg + "<br>" : "") + (fini ? fin : `Repère ${n + 1} : quelle légende ?`)); };
      root.querySelectorAll("[data-leg]").forEach((b) => b.addEventListener("click", () => {
        const n = S.sch[key]; if (n >= R.length) return;
        const t = b.dataset.leg, Rn = R[n];
        if (t === Rn.t) { S.sch[key] = n + 1; S.schKo = new Set(); sync(`<b>${n + 1}. ${t}</b> : juste.`); ctx.majNav(); }
        else { S.schKo.add(t); sync(`Pas « ${t} » pour le repère ${n + 1}. Indice : ${Rn.i}`); }
      }));
      sync("");
    } },
  // une rédaction ligne à ligne, dans la police de l'interface : les lignes reçoivent leur HTML avant que le noyau n'appelle KaTeX
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("ma-ligne"); } }); } },
};
return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  plain: (s) => s.replace(/\bq\b/g, " q ").replace(/\b2n\b/g, "2 n").replace(/⁄/g, " sur ") };
});
}
