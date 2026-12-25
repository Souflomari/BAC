/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La génétique humaine : arbres généalogiques, hérédité liée au sexe, caryotypes » (SVT 2ᵉ Bac,
 * filières SVT et SM-A), format v3, suite de /pilote/meiose et /pilote/transmission.
 * Plan d'auteur : docs/refonte/specs/genetique-humaine.md (il fait foi pour l'ordre, les paris et les
 * leurres) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Douze parties, 41 étapes : l'énigme de Victoria, ce qu'il faut savoir, lire une famille, le couple
 * décisif (la figure-clé : « l'arbre détective », la famille A), le risque pour un enfant, une autre
 * famille, les chromosomes sexuels, le retour à Victoria, compter les chromosomes (caryotypes et
 * non-disjonction), le diagnostic prénatal, deux exercices du bac, le bilan.
 * Couvertes : svt-svt 3.3.1 à 3.3.3, 3.1.2, 3.2.1 (la moitié « gène lié au sexe ») ; svt-sma 1.3.1 à 1.3.3,
 * 1.1.2, 1.2.1. Hors de cette leçon : la codominance et le parcours PC (compléments de `transmission`).
 *
 * Les scènes vivent dans genetique-humaine-scenes-{a,b,c}.js, les outils et TOUS les nombres dans
 * genetique-humaine-outils.js. Aucune valeur affichée n'est tapée à la main : elle sort d'un calcul
 * (l'énumération des génotypes, les échiquiers, les comptes de chromosomes).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./genetique-humaine-autrement";
import {
  FAM, TRIO, PAIRE_X, compte, pereMaladeFilleSaine, mereSaineFilsMalade, grilleAuto, grilleX, fLab, caryo, xs, xh, lab, ESPECES,
  gametesNd, etiqN, etiqGamete, oeufX, diploide, PIEGES_FIN, outilsGh,
} from "./genetique-humaine-outils.js";
import { scenesA } from "./genetique-humaine-scenes-a";
import { scenesB } from "./genetique-humaine-scenes-b";
import { scenesC } from "./genetique-humaine-scenes-c";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsGh(ctx);
const { ty } = O;

/* ---------- ce que le script calcule ---------- */
const sx = (x) => x === "M" ? "♂" : "♀";
// les échiquiers de la scène : cases, en-têtes, légende
const celX = (cells) => cells.map((c) => ({ ri: c.ri, ci: c.ci, t1: c.geno, t2: `${sx(c.sx)} ${c.phe}`, t3: c.cond ? "conductrice" : null }));
const gX = (mere, pere, dom, rec, sub) => {
  const cells = grilleX(mere, pere, dom, rec);
  const pm = mere.length === 1 ? "1" : "½", pp = pere.length === 1 ? "1" : "½";
  return { sub, cols: pere.map((a) => ({ pl: pp, t: a === "Y" ? "Y" : xs(a) })), rows: mere.map((a) => ({ pl: pm, t: xs(a) })), cells: celX(cells), brut: cells };
};
const MERE_X = ["H", "h"], PERE_X = ["H", "Y"];
const GR = {
  xhx: gX(MERE_X, PERE_X, "H", "h", `${sx("F")} ${xs("H", "h")} × ${sx("M")} ${xs("H", "Y")}`),
  xhh: gX(["H", "h"], ["h", "Y"], "H", "h", `${sx("F")} ${xs("H", "h")} × ${sx("M")} ${xs("h", "Y")}`),
  rec1: gX(["n"], ["N", "Y"], "N", "n", `croisement 1 : ${sx("F")} ${xs("n", "n")} × ${sx("M")} ${xs("N", "Y")}`),
  rec2: gX(["N"], ["n", "Y"], "N", "n", `réciproque : ${sx("F")} ${xs("N", "N")} × ${sx("M")} ${xs("n", "Y")}`),
};
const NN = grilleAuto(["N", "n"], ["N", "n"], "N", "n");
GR.nn = { sub: "II₃ × II₄ : N//n × N//n", cols: ["N", "n"].map((t) => ({ pl: "½", t })), rows: ["N", "n"].map((t) => ({ pl: "½", t })),
  cells: NN.map((c) => ({ ri: c.ri, ci: c.ci, t1: c.geno, t2: `${c.phe} ${c.ill ? "malade" : "sain"}`, t3: null, bar: c.ill })), brut: NN };
const NN_ILL = NN.filter((c) => c.ill).length, NN_N = NN.length;                    // 1 case sur 4 : n//n
const NN_SAINES = NN.filter((c) => !c.ill), NN_PORT = NN_SAINES.filter((c) => c.hetero).length;      // 3 cases saines, dont 2 N//n
const F_QUART = fLab(NN_ILL, NN_N), F_MOITIE = fLab(NN.filter((c) => c.hetero).length, NN_N), F_TROIS_Q = fLab(NN_N - NN_ILL, NN_N), F_DEUX_T = fLab(NN_PORT, NN_SAINES.length);
const fa = FAM.A, nes = fa.pers.filter((p) => p.par && p.par[0] === "II3" && p.par[1] === "II4" && !(p.id === "N2"));        // les enfants nés de II₃ × II₄ à l'étape `independance`
const F_FRATRIE = fLab(nes.filter((p) => p.ill).length, nes.length);
// les arbres du bac
const C24 = compte(FAM.bac24), C22 = compte(FAM.bac22);
const FILS_MERE22 = mereSaineFilsMalade(FAM.bac22), PERE_FILLE24 = pereMaladeFilleSaine(FAM.bac24);
// la table d'un échiquier (HTML), pour les « après »
const tabHTML = (cols, rows, cells, ligne) => `<table class="gh-tab"><thead><tr><th></th>${cols.map((c) => `<th>${c.pl} ${c.t}/</th>`).join("")}</tr></thead><tbody>${rows.map((r, ri) => `<tr><th>${r.pl} ${r.t}/</th>${cols.map((c, ci) => { const x = cells.find((k) => k.ri === ri && k.ci === ci); return `<td${x.ill ? ' class="mal"' : ""}>${x.geno}<br>${x.phe}</td>`; }).join("")}</tr>`).join("")}</tbody></table>`;
// les caryotypes
const DIP = (n) => diploide(n).replace("2n", "2<i>n</i>");
const K_XXY = caryo("XXY"), K_T = caryo("X"), K_21 = caryo("XY", true), K_N = caryo("XY");
const G1 = gametesNd(1);
const OEUF_TURNER = oeufX(0, "X"), OEUF_TURNER_AUTRE = oeufX(2, "X");
const AUTO = ESPECES.homme46.auto, N_HOMME = ESPECES.homme46.n2;

/* ---------- les états de scène ---------- */
const AR = (o) => ({ fam: null, leg: 0, lcd: 0, cd: 0, gt: {}, win: [], wcap: "", hl: [], q: 0, inc: [], gen: 0, ti: "Une famille, trois générations", su: "carré : homme · cercle : femme · plein : malade", src: "", nb: "", cartes: [], ...o });
const KA = (o) => ({ tri: 1, sx: "XY", t21: 0, trl: 0, num: 0, orig: 0, cnt: 0, frm: 0, nom: "", hl: null, src: "", tit: "Un caryotype", vide: 0, ...o });
const ND = (o) => ({ u: 0, nd: 0, pr: "21", al: 0, alT: "H h", cnt2: 0, etq: ["", "", "", ""], cur: -1, flash: -1, fz: 0, fg: 0, fp: "", fzf: "", nom: "", ...o });
const EC = (o) => ({ G: null, fill: 99, cd: 0, cls: [], bar: 0, barl: "", v2: 1, ...o });
const BAC24 = { fam: "bac24", leg: 1, src: "Document 5 · SVT 2024, session normale", nb: "NB : M et m", ti: "Document 5 : arbre généalogique", su: "carré : homme · cercle : femme · plein : malade · « ? » : enfant attendu" };
const FAV24 = { fam: "bac24sma", ti: "", su: "" };
const BAC22 = { fam: "bac22", leg: 1, src: "Document 4 · SVT 2022, session normale", nb: "NB : B et b", ti: "Document 4 : arbre généalogique", su: "carré : homme · cercle : femme · plein : malade" };

const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const LB = (s) => s.replace(/ ([?:;!»])/g, " $1");
const FORME = "(forme indicative)";

/* ---------- les étapes ---------- */
const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "victoria", beat: 0, scene: "arbre", tag: "1853 · la reine Victoria", set: AR({ fam: "victoria", leg: 1, ti: "La famille de la reine Victoria", su: "carré : homme · cercle : femme · plein : malade · arbre simplifié" }), sujet: "d’où vient l’allèle de Leopold",
  text: ["Leopold, plus jeune fils de la reine Victoria, est le premier de sa famille à manifester l’[[hemophilie|hémophilie]]. Ses trois frères aînés ne l’ont pas.", { t: "D’où vient l’allèle de la maladie, chez Leopold ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { cd: 1, lcd: 1 }, d: 800 }],
    apres: { html: "Un parent qui porte l’allèle sans être malade : chez une femme, on l’appelle [[conductrice]]. <b>Trois questions restent ouvertes : comment une femme saine transmet-elle une maladie ? pourquoi un fils, et pas les filles ? comment le prouver sur un arbre ?</b>" },
    ...BET([
    ["d’un de ses parents, qui le porte sans être malade", "Tu avais vu juste : Alice et Béatrice, saines, portent aussi l’allèle. Trois enfants le portent, il était donc chez un parent.", 1],
    ["d’aucun parent : l’allèle est apparu chez Leopold", "Un allèle apparu chez Leopold seul n’expliquerait pas Alice et Béatrice, saines mais [[conductrice|conductrices]]. Trois enfants le portent : il était chez un parent."],
    ["d’un grand-parent, sans passer par ses parents", "Un allèle ne saute pas un parent : pour venir d’un grand-parent, il est passé par l’un des parents de Leopold, qui le portait sans être malade."]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "v-savoir", beat: 1, scene: "caryotype", set: KA({ tri: 1, sx: "XY", orig: 0, num: 0, tit: "Le caryotype d’un garçon" }), sujet: "d’où viennent le X et le Y d’un garçon",
  text: ["Pour suivre un allèle dans une famille, il faut savoir qui donne quel chromosome. Voici le caryotype d’un garçon : ses chromosomes, rangés par paires. Les deux derniers sont ses [[gonosome|gonosomes]], X et Y.", { t: "Un fils reçoit-il son X de son père ou de sa mère ?", fort: true }],
  verifie: { reveal: [{ p: { orig: 1 }, d: 700 }], ...VF([
    ["de sa mère : son père lui donne le Y", true, "Oui : un fils reçoit le Y de son père et son seul X de sa mère. Une fille reçoit un X de chacun de ses parents."],
    ["de son père : il lui donne la paire XY", false, "Tu as confondu le caryotype d’un fils avec ce que son père transmet. Un père donne un seul gonosome à son fils : le Y.", "Un spermatozoïde contient-il la paire XY, ou un seul gonosome ?"],
    ["de l’un ou de l’autre : cela dépend du hasard", false, "Tu as traité les gonosomes comme des autosomes. Le Y vient forcément du père : le seul X d’un fils vient donc de sa mère.", "Qui peut donner le Y à un garçon ?"]]) } },

/* ===== 2. lire une famille ===== */
{ cle: "difficultes", beat: 2, scene: "arbre", set: AR({ fam: "A", leg: 1 }), sujet: "pourquoi l’Homme s’étudie par des arbres",
  text: ["Voici une famille dont certains membres sont atteints d’une maladie héréditaire : un [[arbre-genealogique|arbre généalogique]].", { t: "Pourquoi ne peut-on pas l’étudier comme on étudie la drosophile ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "On ne fait pas les croisements : on lit des croisements déjà faits, que l’arbre rassemble." }, ...VF([
    ["on ne choisit pas les unions : peu d’enfants, générations longues", true, "Oui : on ne choisit ni les unions ni le nombre d’enfants, et une génération dure des décennies. Les lois de la méiose, elles, valent pour toute l’espèce."],
    ["la méiose humaine est différente : les proportions de Mendel n’y valent pas", false, "Tu as cru que la méiose humaine suit d’autres règles. Les gamètes se forment comme ceux de la drosophile : seul le choix des unions manque.", "Les chromosomes de l’Homme se séparent-ils autrement que ceux de la drosophile ?"],
    ["les gènes de l’Homme sont trop nombreux : on ne peut pas les suivre un à un", false, "Tu as cru que le nombre de gènes empêche l’étude. La drosophile en a aussi des milliers, et on n’en suit qu’un ou deux à la fois ; ce qui manque à l’Homme, c’est le choix des unions.", "Suit-on tous les gènes à la fois chez la drosophile ?"]]) } },

/* ===== 3. le couple décisif (la figure-clé) ===== */
{ cle: "couple-decisif", beat: 3, scene: "arbre", sujet: "deux parents sains, un enfant malade",
  set: AR({ fam: "A", leg: 1 }),
  text: ["Regarde le couple II₃ et II₄ : tous deux sains.", "Leur fils III₂ est malade.", { t: "Quelle conclusion, avec quelle raison, la copie doit-elle donner ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: TRIO, wcap: "deux parents sains → un enfant malade" }, d: 700 }],
    apres: { html: `Ligne de copie : « II₃ et II₄, sains, ont un fils malade, III₂ : cela montre que l’allèle responsable de la maladie est récessif. » ${FORME}` },
    ...VF([
    ["récessif : III₂ a reçu cet allèle de deux parents sains", true, "Oui. Si l’allèle était dominant, le parent qui l’a transmis à III₂ serait malade ; or II₃ et II₄ sont sains."],
    ["dominant : il s’exprime chez III₂, pas chez ses parents", false, "Tu as pris « il apparaît » pour « il domine ». Un allèle dominant s’exprime chez tout porteur : le parent qui l’a transmis serait malade.", "D’où vient l’allèle de III₂ ? S’il était dominant, que verrait-on chez ce parent ?"],
    ["récessif : peu de personnes sont malades dans la famille", false, "La conclusion est juste, la raison ne l’est pas. Le nombre de malades ne dit rien de la dominance ; c’est le couple sain et son enfant malade qui la prouvent.", "Une maladie dominante peut-elle être rare ? Cherche un couple et son enfant."]]) } },
{ cle: "deux-axes", beat: 3, scene: "arbre", sujet: "un test pour la dominance, un autre pour le chromosome",
  set: AR({ fam: "A", leg: 1, win: TRIO, wcap: "deux parents sains → un enfant malade" }),
  text: ["Ce trio prouve « récessif ».", { t: "Que dit-il du chromosome qui porte l’allèle ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { wcap: "récessif : prouvé · chromosome : ?" }, d: 500 }], apres: { html: "Une question, un test : la dominance d’abord, le chromosome ensuite." }, ...VF([
    ["rien encore : il faut un autre couple de l’arbre", true, "Oui : ce trio répond à une seule question, la dominance. Pour le chromosome, il faut un autre test sur un autre couple."],
    ["autosome : deux parents sains ont un enfant malade", false, "Tu as cru qu’un test répond aux deux questions. Les parents sains disent « récessif » ; ils ne disent pas sur quel chromosome.", "Un fils malade d’une mère saine peut-il avoir reçu son X de sa mère ?"],
    ["X : la maladie saute une génération, de I₁ à III₂", false, "Tu as pris le saut de génération pour un signe de gène lié au sexe. Sous X, I₁ donne son Y à son fils II₃, pas son X : le saut ne prouve rien.", "Que donne un père à son fils : son X ou son Y ?"]]) } },
{ cle: "fille-pere-sain", beat: 3, scene: "arbre", sujet: "fille malade, père sain : pas sur X",
  set: AR({ fam: "A", leg: 1, win: TRIO, wcap: "récessif : prouvé · chromosome : ?" }),
  text: ["Teste l’hypothèse « gène porté par X » : l’allèle récessif s’écrirait <i>X<sup>n</sup></i>.", { t: "Quel couple père-enfant de l’arbre la contredit ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: PAIRE_X, wcap: "fille malade, père sain : pas sur X" }, d: 700 }],
    apres: { html: `Ligne de copie : « La présence de femmes malades montre que l’allèle n’est pas porté par le chromosome Y ; la fille III₁ malade, issue du père II₂ sain, montre qu’il n’est pas porté par le chromosome X ; donc l’allèle est porté par un autosome. » ${FORME}` },
    ...VF([
    ["II₂ et sa fille III₁ : père sain, fille malade", true, "Oui. Malade, III₁ serait <i>X<sup>n</sup>X<sup>n</sup></i> ; son père, qui lui donne son seul X, serait <i>X<sup>n</sup>Y</i>, donc malade. Or II₂ est sain."],
    ["II₃ et son fils III₂ : père sain, fils malade", false, "Tu as raisonné pour un fils comme pour une fille. Un fils reçoit le Y de son père et son seul X de sa mère : ce couple ne teste pas X.", "D’où vient le X d’un fils ?"],
    ["I₁ et sa fille II₁ : père malade, fille saine", false, "Ce test écarte X pour un allèle dominant. Ici l’allèle est récessif : II₁ peut avoir reçu <i>X<sup>n</sup></i> de son père et rester saine.", "Si l’allèle est récessif, une fille qui reçoit un seul <i>X<sup>n</sup></i> est-elle malade ?"]]) } },
{ cle: "genotypes-parents", beat: 3, scene: "arbre", sujet: "les génotypes d’un couple sain qui a un enfant malade",
  set: AR({ fam: "A", leg: 1, win: PAIRE_X, wcap: "fille malade, père sain : pas sur X" }),
  text: ["L’allèle est récessif et porté par un autosome : N est l’allèle normal, n celui de la maladie.", { t: "Quels sont les génotypes de II₃ et II₄ ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { gt: { II3: "N//n", II4: "N//n", III2: "n//n" } }, d: 900 }], ...VF([
    ["N//n et N//n : chacun a transmis un allèle n", true, "Oui : III₂ est n//n, donc chacun de ses parents lui a donné un allèle n. Sains, ils sont tous deux N//n."],
    ["N//N et N//N : les deux parents sont sains", false, "Tu as cru qu’un parent sain ne transmet pas l’allèle. Un parent N//n est sain et transmet n à la moitié de ses gamètes.", "III₂ est n//n : d’où viennent ses deux allèles n ?"],
    ["N//n et N//N : un seul des deux a transmis n", false, "Tu as cru que l’enfant reçoit l’allèle d’un seul parent. Il reçoit un allèle de chacun : n//n demande un n du père et un n de la mère.", "Combien de parents donnent un allèle à un enfant ?"]]) } },

/* ===== 4. le risque pour un enfant ===== */
{ cle: "quart", beat: 4, scene: "arbre", sujet: "le risque d’un enfant n//n",
  set: AR({ fam: "A", leg: 1, q: 1, gt: { II3: "N//n", II4: "N//n", III2: "n//n" } }),
  text: ["II₃ et II₄ attendent un enfant, dessiné « ? ».", { t: "Quelle est la probabilité qu’il soit malade ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Échiquier : N/ et n/ du père, N/ et n/ de la mère.${tabHTML(GR.nn.cols, GR.nn.rows, GR.nn.brut)}Une case sur quatre est n//n : ½ × ½ = ${F_QUART}.` }, ...VF([
    [`${F_QUART} : il reçoit n de son père et n de sa mère`, true, `Oui : il faut n du père (½) et n de la mère (½), soit ½ × ½ = ${F_QUART}.`],
    [`${F_MOITIE} : le père donne n une fois sur deux`, false, "Tu as raisonné sur un seul parent. Il faut un n du père et un n de la mère : ½ × ½.", "Combien de parents doivent donner n pour que l’enfant soit n//n ?"],
    [`${F_TROIS_Q} : trois enfants sur quatre sont sains`, false, "Tu as pris la part des sains pour celle des malades. Trois cases sur quatre sont saines ; un seul génotype est malade, n//n.", "Combien de génotypes sur quatre sont n//n ?"]]) } },
{ cle: "deux-tiers", beat: 4, scene: "echiquier", sujet: "une sœur saine : porteuse ou non",
  set: EC({ G: "nn", fill: 4 }),
  text: ["Voici l’échiquier de II₃ × II₄. III₃, leur fille, est saine.", { t: "Quelle est la probabilité qu’elle soit N//n ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { bar: 1, barl: "exclue : III₃ est saine", cls: NN.map((c, i) => (c.hetero ? i : -1)).filter((i) => i >= 0) }, d: 800 }],
    apres: { html: "On exclut une case parce que l’énoncé donne une information : on compte alors sur les cases qui restent." }, ...VF([
    [`${F_DEUX_T} : deux des trois cases saines sont N//n`, true, `Oui : III₃ est saine, la case n//n est exclue. Il reste ${NN_SAINES.length} cases, dont ${NN_PORT} sont N//n.`],
    [`${F_MOITIE} : deux cases sur quatre sont N//n`, false, "Tu as lu la probabilité dans l’échiquier entier. Comme III₃ est saine, la case n//n est exclue : on compte sur trois cases.", "III₃ peut-elle être n//n, puisqu’elle est saine ?"],
    [`${F_TROIS_Q} : trois cases sur quatre sont saines`, false, "Tu as pris « sain » pour « porteur ». Parmi les trois cases saines, une seule est N//N : les deux autres portent n.", "Les trois cases saines ont-elles toutes un allèle n ?"]]) } },
{ cle: "independance", beat: 4, scene: "arbre", sujet: "le risque ne dépend pas des enfants déjà nés",
  set: AR({ fam: "A", leg: 1, q: 2 }),
  text: ["Le « ? » est né : c’est III₄, un garçon malade. Le couple attend un autre enfant.", { t: "Quel est le risque qu’il soit malade ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Chaque naissance tire à nouveau deux gamètes : le risque d’un enfant ne dépend pas des enfants déjà nés." }, ...VF([
    [`${F_QUART} : comme pour chaque enfant`, true, `Oui : le risque est celui de chaque enfant, ${F_QUART}, quels que soient les enfants déjà nés.`],
    [`${F_FRATRIE} : deux des trois enfants nés sont malades`, false, "Tu as pris la fréquence de la fratrie pour une probabilité. Trois enfants ne suffisent pas à fixer le risque d’un quatrième.", "Les gamètes qui ont fait les premiers enfants servent-ils encore ?"],
    ["presque nul : le couple a déjà eu plus que son quart de malades", false, "Tu as cru que le risque change selon les enfants déjà nés. Les gamètes sont tirés à nouveau à chaque naissance : le hasard n’a pas de mémoire.", "Un gamète déjà utilisé change-t-il ceux de la prochaine naissance ?"]]) } },
{ cle: "garrod", beat: 4, scene: "arbre", tag: "1902 · Garrod", sujet: "la consanguinité rapproche deux copies d’un allèle",
  set: AR({ fam: "garrod", leg: 1, gen: 2, ti: "Deux cousins germains et leur enfant attendu", su: "double trait : union entre cousins germains · « ? » : enfant attendu" }),
  text: ["L’alcaptonurie est une maladie héréditaire rare. Ce couple est formé de deux cousins germains : la mère de l’un et le père de l’autre sont frère et sœur.", { t: "Chez les enfants de cousins germains, cette maladie est-elle plus, aussi ou moins fréquente que chez les autres ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { gen: 0, hl: ["I1", "II1", "II3", "III1", "III2"], gt: { I1: "N//n" }, wcap: "un seul allèle, deux chemins" }, d: 900 }],
    apres: { html: "La [[consanguinite|consanguinité]] ne crée pas l’allèle : elle rapproche deux copies d’un même allèle rare, venu d’un grand-parent commun." }, ...BET([
    ["plus fréquente", "Tu avais vu juste : Garrod l’a observé en 1902. Les deux cousins ont pu recevoir le même allèle rare d’un grand-parent commun.", 1],
    ["aussi fréquente", "Tu as supposé que les allèles se tirent au hasard dans la population. Garrod a observé en 1902 que la maladie est plus fréquente chez les enfants de cousins germains."],
    ["moins fréquente", "Garrod a observé le contraire en 1902 : la maladie est plus fréquente chez les enfants de cousins germains."]]) } },

/* ===== 5. une autre famille ===== */
{ cle: "dominant-hetero", beat: 5, scene: "arbre", sujet: "un hétérozygote malade : allèle dominant",
  set: AR({ fam: "B", leg: 1 }),
  text: ["Voici une autre famille. D est l’allèle de la maladie, d l’allèle normal.", "On sait que II₃ est [[heterozygote|hétérozygote]].", { t: "Quelle conclusion, avec quelle raison, la copie doit-elle donner ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: ["II3"] }, d: 600 }], apres: { html: `Ligne de copie : « II₃, hétérozygote, est malade : cela montre que l’allèle responsable de la maladie est dominant. » ${FORME}` }, ...VF([
    ["dominant : II₃ porte les deux allèles et il est malade", true, "Oui : chez un hétérozygote, seul l’allèle dominant s’exprime. II₃ porte D et d, et il est malade."],
    ["dominant : les malades sont nombreux dans l’arbre", false, "La conclusion est juste, la raison ne l’est pas. Le nombre de malades ne dit rien de la dominance : c’est l’hétérozygote malade qui la prouve.", "Une maladie dominante peut-elle être rare ? Regarde plutôt II₃."],
    ["récessif : un hétérozygote est un porteur sain", false, "Tu as appliqué une règle apprise à un cas qui ne la suit pas. Un hétérozygote reste sain pour un allèle récessif ; ici II₃ est malade, donc D est dominant.", "Chez un hétérozygote malade, quel allèle s’exprime ?"]]) } },
{ cle: "dominant-homozygote", beat: 5, scene: "arbre", sujet: "le génotype d’un enfant malade d’une mère saine homozygote",
  set: AR({ fam: "B", leg: 1 }),
  text: ["II₂, saine, est [[homozygote]] ; son fils III₁ est malade.", { t: "Quel est le génotype de III₁ ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: ["II2", "III1"], gt: { II2: "d//d", II3: "D//d", III1: "D//d" }, wcap: "II₂ ne donne que d : III₁ tient D de son père" }, d: 900 }],
    apres: { html: `Ligne de copie : « II₂, saine, est d//d et ne donne que d : son fils III₁, malade, est donc D//d. » ${FORME}` }, ...VF([
    ["D//d : il a reçu d de sa mère et D de son père", true, "Oui : II₂ est homozygote saine, d//d : elle ne donne que d. III₁, malade, a donc reçu D de son père, et il est D//d."],
    ["D//D : il est malade, donc il a deux allèles D", false, "Tu as cru qu’un malade est homozygote. Un seul D suffit quand D est dominant, et sa mère d//d ne lui a donné que d.", "Combien d’allèles D faut-il pour être malade quand D est dominant ?"],
    ["d//d : comme sa mère, qui est d//d", false, "Tu as copié le génotype de la mère. Un enfant reçoit un allèle de chacun de ses parents : III₁, malade, porte au moins un D, venu de son père.", "Combien de parents donnent un allèle à III₁ ?"]]) } },
{ cle: "rappel", beat: 5, scene: "arbre", sujet: "les gamètes d’un homozygote",
  set: AR({ fam: null, ti: "Un rappel", su: "les gamètes d’un homozygote", cartes: ["♂ n//n   ×   ♀ N//N", "leurs enfants : ?"] }),
  text: ["Mi-parcours : c’est le bon moment pour une pause. Avant de repartir, un rappel.", { t: "Un homme n//n et une femme N//N : leurs enfants ?", fort: true }],
  verifie: { apres: { html: `Échiquier : un seul gamète de chaque côté.${tabHTML([{ pl: "1", t: "n" }], [{ pl: "1", t: "N" }], grilleAuto(["n"], ["N"], "N", "n"))}` }, ...VF([
    ["tous sains, de génotype N//n", true, "Oui : l’homme ne donne que n, la femme que N. Tous leurs enfants sont N//n, donc sains."],
    ["moitié malades n//n, moitié sains N//n", false, "Tu as appliqué un test-cross. Ici la femme N//N ne donne que N : aucun enfant n’est malade.", "Combien de types de gamètes donne une femme N//N ?"],
    ["tous sains, moitié N//N, moitié N//n", false, "Tu as cru que tout individu donne deux types de gamètes. Un homozygote n’en donne qu’un : tous les enfants reçoivent N et n.", "N//N donne-t-elle un seul type de gamète, ou deux ?"]]) } },

/* ===== 6. les chromosomes sexuels ===== */
{ cle: "echiquier-x", beat: 6, scene: "echiquier", set: EC({ G: "xhx", fill: -1, cd: 1 }), ctl: "case", need: () => S.cases.size >= GR.xhx.cells.length, needLabel: "Remplis quatre cases", sujet: "l’échiquier d’un gène de l’X",
  text: ["Un gène peut être porté par le chromosome X. <i>X<sup>H</sup></i> est l’allèle normal de la coagulation, <i>X<sup>h</sup></i> celui de l’hémophilie.", "Un homme n’a qu’un X : il est [[hemizygote|hémizygote]]. Le Y ne porte pas ce gène.", { t: "Remplis les quatre cases : chacune naît de la rencontre de deux gamètes.", fort: true }] },
{ cle: "fille-atteinte", beat: 6, scene: "echiquier", sujet: "une fille hémophile : deux X porteurs",
  set: EC({ G: "xhx", fill: 99, cd: 1 }),
  text: ["Dans cette grille, aucune fille n’est atteinte.", { t: "Une fille peut-elle être hémophile ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { G: "xhh" }, d: 700 }], apres: { html: `Une fille hémophile est <i>X<sup>h</sup>X<sup>h</sup></i> : c’est rare, car il faut un père hémophile.` }, ...VF([
    ["possible : son père est hémophile et sa mère au moins conductrice", true, "Oui : <i>X<sup>h</sup>X<sup>h</sup></i> exige un <i>X<sup>h</sup></i> de chaque parent. Le père le donne s’il est hémophile ; la mère, au moins conductrice, en a un à donner."],
    ["impossible : une maladie liée à X ne touche que les garçons", false, "Tu as cru qu’une maladie liée à X ne touche que les garçons. Une fille hémophile existe : elle a reçu <i>X<sup>h</sup></i> de ses deux parents.", "Qui donne un X à une fille : un seul parent, ou les deux ?"],
    ["possible : sa mère conductrice suffit, comme pour un fils", false, "Tu as traité une fille comme un fils. Un fils est malade avec un seul <i>X<sup>h</sup></i> ; une fille en a deux : il lui faut aussi <i>X<sup>h</sup></i> de son père.", "Combien d’allèles <i>X<sup>h</sup></i> faut-il à une fille pour être hémophile ?"]]) } },
{ cle: "dominant-x", beat: 6, scene: "arbre", sujet: "père malade, fille saine : pas sur X",
  set: AR({ fam: "C", leg: 1 }),
  text: ["Dans cette famille, l’allèle D de la maladie est dominant.", "II₁, malade, a une fille III₁ saine.", { t: "Que dit ce couple d’un gène porté par X ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: ["II1", "III1"], wcap: "père malade, fille saine : pas sur X" }, d: 700 }], ...VF([
    ["pas sur X : un père <i>X<sup>D</sup>Y</i> donne <i>X<sup>D</sup></i> à toutes ses filles", true, "Oui : un père malade <i>X<sup>D</sup>Y</i> donne son <i>X<sup>D</sup></i> à chacune de ses filles ; saine, III₁ ne l’a pas reçu. Le gène n’est donc pas sur X."],
    ["sur X : III₁ est conductrice, saine mais porteuse de D", false, "Tu as raisonné comme pour un allèle récessif. Sous dominance, une fille qui porte D est malade : « conductrice » n’existe pas ici.", "Une fille <i>X<sup>D</sup>X<sup>d</sup></i> est-elle saine ou malade quand D est dominant ?"],
    ["rien à dire : II₁ a pu donner son autre X à sa fille", false, "Tu as oublié qu’un homme n’a qu’un X. II₁ n’a que <i>X<sup>D</sup></i>, et c’est celui-là qu’il donne à toutes ses filles.", "Combien de X II₁ possède-t-il ?"]]) } },
{ cle: "dominant-x-fils", beat: 6, scene: "arbre", sujet: "fils malade, mère saine : pas sur X",
  set: AR({ fam: "C", leg: 1 }),
  text: ["D est toujours dominant. III₂, malade, est le fils de II₂, saine.", { t: "Que dit ce couple d’un gène porté par X ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: ["II2", "III2"], wcap: "fils malade, mère saine : pas sur X" }, d: 700 }],
    apres: { html: "Sous dominance, deux couples écartent X : un père malade et sa fille saine, ou une mère saine et son fils malade." }, ...VF([
    ["son seul X vient de sa mère, saine : il ne peut pas porter D", true, "Oui : un fils reçoit son seul X de sa mère. Saine, elle est <i>X<sup>d</sup>X<sup>d</sup></i> : III₂ serait sain si D était sur X."],
    ["il tient son X de son père, malade : <i>X<sup>D</sup></i>", false, "Tu as cru qu’un père donne un X à son fils. Un fils reçoit le Y de son père : son X ne peut venir que de sa mère.", "Qui donne le Y à un garçon ?"],
    ["sa mère, saine, porte D sur un X : elle est conductrice", false, "Tu as appelé conductrice une femme saine sous dominance. Une mère qui porte D est malade : II₂, saine, n’a que des allèles d.", "Sous dominance, une femme qui porte D est-elle saine ?"]]) } },
{ cle: "y-lie", beat: 6, scene: "arbre", sujet: "un gène porté par Y",
  set: AR({ fam: "Y", leg: 1, ti: "Un père et ses enfants", inc: ["II1", "II2", "II3", "II4"] }),
  text: ["Supposons maintenant que l’allèle de la maladie soit porté par Y. I₁ est malade ; ses quatre enfants sont dessinés « ? ».", { t: "Quels enfants de I₁ seraient malades ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { inc: [] }, d: 800 }], apres: { html: "Une seule femme malade suffit donc à écarter Y : c’est la première ligne des corrigés." }, ...VF([
    ["tous ses fils, aucune de ses filles : seuls les fils reçoivent son Y", true, "Oui : le Y passe du père à tous ses fils, et à aucune fille. Un gène de Y ne touche jamais une femme."],
    ["tous ses enfants, fils et filles : chacun reçoit un chromosome de lui", false, "Tu as traité Y comme un autosome. Un père donne son Y à ses fils seulement ; ses filles reçoivent son X.", "Une fille reçoit-elle le Y de son père ?"],
    ["la moitié de ses fils, au hasard : le Y se transmet une fois sur deux", false, "Tu as traité Y comme un X de la mère, qui se partage une fois sur deux. Le père n’a qu’un Y, et il le donne à tous ses fils.", "Un père a combien de Y ? Combien en donne-t-il à un fils ?"]]) } },
{ cle: "reciproques", beat: 6, scene: "echiquier", sujet: "des croisements réciproques qui diffèrent",
  set: EC({ G: ["rec1", "rec2"], fill: 99, v2: 0 }),
  text: ["Chez un animal à gonosomes XX et XY, un gène est porté par X. Le premier croisement est dessiné.", { t: "Et le croisement réciproque, ♀ X<sup>N</sup>X<sup>N</sup> × ♂ X<sup>n</sup>Y ?", fort: true }],
  verifie: { reveal: [{ p: { v2: 1 }, d: 700 }], apres: { html: "Des réciproques qui diffèrent : la signature d’un gène porté par X." }, ...VF([
    ["filles et fils tous [N] : la mère ne donne que <i>X<sup>N</sup></i>", true, "Oui : la mère <i>X<sup>N</sup>X<sup>N</sup></i> ne donne que <i>X<sup>N</sup></i>, donc tous les enfants sont [N]. Le premier croisement donnait des fils [n] : les réciproques diffèrent."],
    ["filles [N] et fils [n] : comme dans le premier croisement", false, "Tu as cru que les réciproques sont toujours identiques. Le fils reçoit son X de sa mère, ici <i>X<sup>N</sup>X<sup>N</sup></i> : il est [N].", "D’où vient le X d’un fils ?"],
    ["filles [n] et fils [N] : le contraire du premier croisement", false, "Tu as supposé une symétrie. Ici la mère n’a que des <i>X<sup>N</sup></i> : ni fille ni fils ne peut être [n].", "Cette mère possède-t-elle un allèle n à donner ?"]]) } },

/* ===== 7. retour à Victoria ===== */
{ cle: "retour-victoria", beat: 7, scene: "arbre", sujet: "une conductrice et un hémizygote",
  set: AR({ fam: "victoria", leg: 1, cd: 2, lcd: 1, ti: "La famille de la reine Victoria", su: "carré : homme · cercle : femme · plein : malade · arbre simplifié" }),
  text: ["Victoria porte l’allèle h sans être malade ; Leopold le porte et l’est.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { gt: { Vic: xs("H", "h"), Ali: xs("H", "h"), Bea: xs("H", "h"), Leo: xs("h", "Y"), Alb: xs("H", "Y"), K1: xs("H", "Y"), K2: xs("H", "Y"), K3: xs("H", "Y") } }, d: 900 }],
    apres: { html: "<b>Les questions 1 et 2 sont résolues.</b> Une femme saine transmet la maladie parce qu’elle porte l’allèle sur l’un de ses deux X ; un fils la subit parce qu’il n’a qu’un X." }, ...VF([
    ["elle a un second X, avec H : Leopold n’a qu’un X", true, "Oui : Victoria est <i>X<sup>H</sup>X<sup>h</sup></i>, saine grâce à son second X. Leopold, <i>X<sup>h</sup>Y</i>, n’a qu’un X : son allèle h s’exprime."],
    ["h domine chez l’homme : la dominance change avec le sexe", false, "Tu as cru que la dominance dépend du sexe. L’allèle h est récessif pour tous : une femme a un second X pour le compenser, un homme n’en a pas.", "Un homme et une femme ont-ils le même nombre de X ?"],
    ["Leopold a reçu h de ses deux parents : père et mère", false, "Tu as cru qu’un père donne un X à son fils. Albert, sain, a donné son Y à Leopold : l’allèle h vient de sa mère, Victoria.", "Que donne un père à son fils : son X ou son Y ?"]]) } },
{ cle: "chromosomes-victoria", beat: 7, scene: "nd", sujet: "où sont H et h dans les cellules, et dans les ovules",
  set: ND({ pr: "X X", al: 0, alT: "H h", nd: 0, u: 0 }),
  text: ["Victoria est <i>X<sup>H</sup>X<sup>h</sup></i>. Une seule paire est dessinée : ses deux X.", { t: "Où sont H et h dans ses cellules, et que reçoivent ses ovules ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { al: 1 }, d: 500 }, { p: { u: 6 }, d: 6000 }], apres: { html: "Un gamète reçoit un chromosome de chaque paire, donc un allèle de chaque gène." }, ...VF([
    ["H sur un X, h sur l’autre : chaque ovule reçoit l’un ou l’autre", true, "Oui : H et h sont deux allèles du même gène, chacun sur un X. À la méiose les deux X se séparent : un ovule reçoit un seul X."],
    ["H et h sur le même X : chaque ovule reçoit les deux", false, "Tu as mis deux allèles d’un gène sur un même chromosome. Un chromosome porte un seul allèle de chaque gène : les deux X portent H et h.", "Un chromosome porte-t-il un allèle ou deux allèles d’un même gène ?"],
    ["H sur un X, h sur l’autre : chaque ovule reçoit les deux X", false, "Tu as oublié la ségrégation des X. Un gamète reçoit un seul chromosome de chaque paire : un X, donc H ou h.", "Combien de chromosomes de chaque paire un gamète reçoit-il ?"]]) } },

/* ===== 8. compter les chromosomes ===== */
{ cle: "gautier", beat: 8, scene: "caryotype", tag: "1958 · Marthe Gautier", sujet: "un chromosome en trop",
  set: KA({ tri: 0, sx: "XY", t21: 1, tit: "Les chromosomes d’un garçon" }),
  text: [`En 1958, Marthe Gautier cultive les cellules d’un garçon atteint du syndrome de Down. Elle étale et compte leurs chromosomes. Une cellule humaine normale en a ${N_HOMME}.`, { t: "Combien en compte-t-elle ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { cnt: 1 }, d: 400 }, { p: { tri: 1, num: 1, hl: 21 }, d: 6500 }, { p: { nom: "trisomie 21" }, d: 400 }],
    apres: { html: "Un troisième chromosome 21 : c’est la [[trisomie]] 21. Elle ne vient pas d’un allèle mais d’un chromosome en trop : une anomalie du nombre." }, ...BET([
    [`${N_HOMME}, comme tout le monde : la maladie vient d’un gène`, `Tu as supposé un nombre normal. Gautier compte ${K_21.total} chromosomes : un petit chromosome en trop, qu’on identifiera comme un troisième 21. La maladie ne vient pas d’un gène.`],
    [`${K_21.total} : un chromosome en trop`, `Tu avais vu juste : ${K_21.total} chromosomes, un petit chromosome en trop, qu’on identifiera comme un troisième 21. C’est une anomalie du nombre, pas un allèle.`, 1],
    [`${N_HOMME - 1} : un chromosome manque`, `Un chromosome qui manque donnerait ${N_HOMME - 1}. Gautier en compte ${K_21.total} : un petit chromosome en trop, qu’on identifiera comme un troisième 21.`]]) } },
{ cle: "caryotype-lire", beat: 8, scene: "caryotype", sujet: "la formule chromosomique",
  set: KA({ tri: 1, sx: "XXY", t21: 0, num: 1, tit: "Le caryotype d’une personne" }),
  text: ["Voici le caryotype d’une personne : ses chromosomes, photographiés pendant une mitose, rangés par paires.", "Compte-les, puis regarde la dernière place.", { t: "Quelle est sa formule chromosomique ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cnt: 1, hl: "G" }, d: 600 }, { p: { frm: 1, nom: "syndrome de Klinefelter" }, d: 600 }], apres: { html: `Une écriture possible ${FORME} : le nombre total, puis le détail, ${DIP(K_XXY.total)} = ${K_XXY.auto}A + XXY.` }, ...VF([
    [`${DIP(K_XXY.total)} = ${K_XXY.auto}A + XXY : un homme`, true, `Oui : ${K_XXY.auto} autosomes et trois gonosomes. Avec un Y, c’est un homme, malgré ses deux X : le syndrome de Klinefelter.`],
    [`${DIP(K_XXY.total)} = ${K_XXY.auto}A + XXY : une femme`, false, `Tu as lu le sexe sur le nombre de X. Une personne ${K_XXY.auto}A + XXY est un homme : c’est le syndrome de Klinefelter.`, "Regarde le groupe des gonosomes : y a-t-il un Y ?"],
    [`${DIP(K_N.total)} = ${K_N.auto}A + XY : un homme`, false, "Tu as compté le groupe des gonosomes comme une paire. Compte les chromosomes un par un : la dernière place en porte trois.", "Combien de lettres sous la dernière place ?"]]) } },
{ cle: "nd-1", beat: 8, scene: "nd", sujet: "les gamètes après une non-disjonction à la division I",
  set: ND({ pr: "21", nd: 1, u: 0, cnt2: 0 }),
  text: ["À l’anaphase I, les deux chromosomes 21 partent au même pôle. Une seule paire est dessinée.", { t: "Sur quatre gamètes, combien sont anormaux ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { u: 6 }, d: 6000 }, { p: { cnt2: 1 }, d: 500 }],
    apres: { html: `Deux gamètes à ${etiqN(2)} et deux à ${etiqN(0)} : une [[non-disjonction]] à la division I donne quatre gamètes anormaux.` }, ...BET([
    ["les quatre", `Tu avais vu juste : deux gamètes ont un 21 de trop, deux autres n’en ont aucun. Une erreur à la division I touche les quatre gamètes.`, 1],
    ["deux", "Il n’y en a pas deux seulement. La cellule qui a reçu les deux 21 donne deux gamètes n + 1 ; l’autre, vide, donne deux gamètes n − 1 : les quatre sont anormaux."],
    ["un seul", "Une erreur ne touche pas un seul gamète. À la division I, ce sont deux cellules entières qui sont anormales, donc les quatre gamètes."]]) } },
{ cle: "origine-t21", beat: 8, scene: "caryotype", sujet: "l’origine d’un chromosome en trop",
  set: KA({ tri: 1, sx: "XY", t21: 1, num: 1, cnt: 1, tit: "Le caryotype d’un enfant atteint de trisomie 21" }),
  text: ["Le plus souvent, les parents d’un enfant atteint de trisomie 21 n’ont eux-mêmes aucune anomalie chromosomique.", { t: "D’où vient le chromosome 21 en plus ?", fort: true }],
  verifie: { reveal: [{ p: { orig: 1, hl: 21 }, d: 900 }], apres: { html: "Deux des trois chromosomes 21 ont la même couleur : ils viennent du même parent, dont un gamète en avait deux." }, ...VF([
    ["d’une non-disjonction, qui laisse deux chromosomes 21 dans un gamète", true, "Oui : un gamète n + 1 féconde avec un gamète normal, et l’œuf a trois chromosomes 21. Les parents, eux, ont un caryotype normal."],
    ["d’un échange de fragments entre les deux chromosomes 21 d’un parent, au cours de la méiose", false, "Tu as confondu l’échange de fragments (le crossing-over) et la non-disjonction. Un échange de fragments ne change pas le nombre de chromosomes : un chromosome en trop vient d’une séparation ratée.", "Un échange de fragments entre homologues change-t-il le nombre de chromosomes d’un gamète ?"],
    ["de la fécondation, qui ajoute un chromosome 21 à l’œuf", false, "Tu as cru que la fécondation ajoute un chromosome. Elle réunit deux gamètes : l’un d’eux avait déjà un 21 de trop.", "D’où vient le gamète qui avait deux chromosomes 21 ?"]]) } },
{ cle: "nd-2", beat: 8, scene: "nd", sujet: "une non-disjonction à la division II",
  set: ND({ pr: "21", nd: 2, u: 3, cnt2: 0 }),
  text: ["À la division II, dans l’une des deux cellules seulement, les chromatides sœurs du 21 partent au même pôle.", { t: "Combien de gamètes sont anormaux ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { u: 6 }, d: 4500 }, { p: { cnt2: 1 }, d: 500 }], apres: { html: "Une erreur à la division II ne touche que deux gamètes sur quatre." }, ...VF([
    [`deux : un à ${etiqN(2)}, un à ${etiqN(0)}`, true, `Oui : la cellule qui se divise mal donne un gamète ${etiqN(2)} et un gamète ${etiqN(0)} ; l’autre cellule donne deux gamètes normaux.`],
    [`quatre : deux à ${etiqN(2)}, deux à ${etiqN(0)}`, false, "Tu as recopié la division I. Ici l’erreur n’a lieu que dans une cellule : l’autre donne deux gamètes normaux.", "L’autre cellule se divise-t-elle normalement ?"],
    [`deux : tous deux à ${etiqN(2)}`, false, "Tu as cru que les deux gamètes d’une même cellule ont tous deux un 21 en trop. Ce qui est en trop chez l’un manque chez l’autre.", "Les deux chromatides vont au même pôle : que reçoit l’autre pôle ?"]]) } },
{ cle: "nd-schema", beat: 8, scene: "nd", sujet: "le schéma d’une non-disjonction des X",
  set: ND({ pr: "X X", nd: 1, u: 6, cnt2: 0, cur: 0 }), ctl: "etiq", need: () => S.eqN >= 4, needLabel: "Étiquette les quatre gamètes",
  text: ["Chez une mère, les deux X partent au même pôle à l’anaphase I.", "Des quatre cellules issues de la méiose, une seule deviendra l’ovule : on étiquette les quatre gamètes possibles.", { t: "Étiquette chaque gamète.", fort: true }] },
{ cle: "turner", beat: 8, scene: "nd", sujet: "la formule d’un œuf à un seul X",
  set: ND({ pr: "X X", nd: 1, u: 6, cnt2: 0, etq: G1.map(etiqGamete) }),
  text: [`L’ovule est l’une des quatre cellules : ici « ${etiqGamete(0)} », sans X. Il est fécondé par un spermatozoïde « ${etiqGamete(1)} ».`, { t: "Quelle est la formule de l’œuf, et le sexe de la personne ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { fz: 1, fg: G1.indexOf(0), fp: etiqGamete(1), fzf: OEUF_TURNER.formuleS, nom: "syndrome de Turner" }, d: 900 }], ...VF([
    [`${OEUF_TURNER.formuleH} : une fille`, true, `Oui : ${OEUF_TURNER.A} autosomes et un seul X, soit ${OEUF_TURNER.total} chromosomes. C’est une fille atteinte du syndrome de Turner.`],
    [`${OEUF_TURNER.formuleH} : un garçon`, false, "Tu as cru que le syndrome de Turner touche les garçons parce qu’il n’y a qu’un X. Il ne touche que des filles, à un seul X.", "Cherche un Y dans l’œuf : y en a-t-il un ?"],
    [`${OEUF_TURNER_AUTRE.formuleH} : une fille`, false, `Tu as pris l’autre gamète de la non-disjonction pour celui qui féconde. L’ovule « ${etiqGamete(0)} » est celui qui féconde ; « ${etiqGamete(2)} » donnerait ${OEUF_TURNER_AUTRE.A}A + XXX.`, "Quel ovule féconde ici : celui qui porte XX, ou celui qui n’a pas de X ?"]]) } },
{ cle: "gene-ou-chromosome", beat: 8, scene: "caryotype", sujet: "un caryotype ne voit pas une substitution",
  set: KA({ vide: 1, tri: 1, sx: "XX", num: 1, tit: "Un caryotype à venir" }),
  text: ["Rappel : la drépanocytose est due à la substitution d’un seul nucléotide dans un gène. On réalise le caryotype d’une personne atteinte.", { t: "Que va-t-on voir ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vide: 0 }, d: 700 }, { p: { cnt: 1 }, d: 400 }], apres: { html: "Le caryotype compte les chromosomes, pas les allèles." }, ...VF([
    [`${caryo("XX").total} chromosomes normaux : le changement est trop petit pour se voir`, true, "Oui : le caryotype compte et range les chromosomes. Une substitution dans un gène ne change ni leur nombre ni leur aspect."],
    [`${caryo("XX").total + 1} chromosomes : toute maladie héréditaire change le caryotype`, false, "Tu as cru que toute maladie héréditaire change le caryotype. Une maladie génique laisse un nombre normal de chromosomes ; seule une anomalie de nombre ou de structure se voit.", "Le caryotype montre-t-il les allèles, ou seulement les chromosomes ?"],
    ["un chromosome raccourci : le gène a muté à cet endroit", false, "Tu as cru qu’une mutation se voit au microscope. Un seul nucléotide est bien trop petit pour changer l’aspect d’un chromosome.", "Un nucléotide est-il visible sur un chromosome entier ?"]]) } },
{ cle: "translocation", beat: 8, scene: "caryotype", sujet: "une translocation équilibrée",
  set: KA({ tri: 1, sx: "XX", num: 1, trl: 1, tit: "Le caryotype d’une personne" }),
  text: ["Une [[translocation]] : deux chromosomes non homologues échangent un segment.", { t: "Une personne qui porte une telle translocation…", fort: true }],
  verifie: { reveal: [{ p: { cnt: 1 }, d: 600 }], apres: { html: "Ses gamètes peuvent, en revanche, être déséquilibrés." }, ...VF([
    ["est en général saine : tous ses gènes sont présents", true, `Oui : aucun gène n’est perdu, la personne est en général saine. Ses chromosomes ont changé de structure, pas de nombre : ${caryo("XX").total} chromosomes.`],
    ["est malade : ses chromosomes sont anormaux", false, "Tu as cru qu’une translocation se voit toujours dans le phénotype. Sans perte de gène, la personne est en général saine, même si son caryotype est modifié.", "Tous les gènes sont-ils présents, ou en manque-t-il ?"],
    ["a un chromosome en plus : une translocation en ajoute un", false, "Tu as confondu structure et nombre. Les segments changent de chromosome, mais le total reste le même.", "Compte les chromosomes avant et après l’échange : change-t-il ?"]]) } },

/* ===== 9. le diagnostic prénatal ===== */
{ cle: "dpn", beat: 9, scene: "caryotype", sujet: "obtenir le caryotype d’un fœtus",
  set: KA({ tri: 0, sx: "XY", tit: "Les chromosomes d’un fœtus" }),
  text: ["On veut connaître le caryotype d’un fœtus avant sa naissance : c’est le [[diagnostic-prenatal|diagnostic prénatal]].", { t: "Que faut-il faire ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { src: "cellules fœtales, prélevées par amniocentèse" }, d: 500 }], apres: { html: "Cette technique s’appelle l’[[amniocentese|amniocentèse]]. Le caryotype du fœtus se lit ensuite comme n’importe quel caryotype." }, ...VF([
    ["une ponction de liquide amniotique, où l’on prend des cellules du fœtus", true, "Oui : le liquide amniotique contient des cellules du fœtus, qu’on met en culture pour en faire le caryotype."],
    ["une échographie du fœtus, qui permet de compter ses chromosomes", false, "Tu as pris une image pour un caryotype. L’échographie montre le fœtus, pas ses chromosomes : il faut des cellules.", "Une échographie donne-t-elle des cellules à examiner ?"],
    ["une prise de sang des parents, pour faire leur propre caryotype", false, "Tu as cherché l’anomalie chez les parents. Ils ont, le plus souvent, un caryotype normal : l’erreur s’est produite à la formation d’un gamète.", "Les parents d’un enfant trisomique ont-ils eux-mêmes une anomalie ?"]]) } },
{ cle: "opinion", beat: 9, scene: "caryotype", sujet: "exprimer une opinion à partir de données",
  set: KA({ tri: 1, sx: "XY", t21: 1, num: 1, tit: "Le caryotype d’un fœtus", src: "cellules fœtales, prélevées par amniocentèse" }),
  text: ["Le programme demande d’exprimer son opinion sur le diagnostic prénatal, à partir de données.", { t: "Quelle réponse est construite comme il faut ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cnt: 1 }, d: 500 }], apres: { html: "<b>Trois temps :</b> une position, une donnée du document qui l’appuie, une limite. La leçon ne prend aucune position à ta place." }, ...VF([
    [`« Je suis favorable au diagnostic prénatal : le caryotype du fœtus révèle une anomalie du nombre de chromosomes. Mais il ne la soigne pas : la décision revient aux parents. »`, true, `Oui : une position, une donnée du document (${K_21.total} chromosomes au caryotype du fœtus), puis une limite (le diagnostic ne soigne pas).`],
    ["« Le diagnostic prénatal est un ensemble de techniques, dont l’amniocentèse, qui prélèvent des cellules du fœtus pour en faire le caryotype et repérer des anomalies. »", false, "Tu as récité le cours. Une opinion demande une position : définir et décrire les techniques ne répond pas à la consigne.", "La consigne demande-t-elle de définir, ou de se positionner ?"],
    ["« Je suis favorable au diagnostic prénatal : savoir est toujours préférable, et chacun a le droit de connaître l’avenir de son enfant, quoi qu’il arrive. »", false, "Tu as donné un avis sans données. L’opinion doit s’appuyer sur le document : une position nette seule ne suffit pas.", "Sur quoi la consigne demande-t-elle de s’appuyer ?"]]) } },

/* ===== 10. au bac ===== */
{ cle: "bac-doc", beat: 10, scene: "arbre", sujet: "le premier geste devant un arbre",
  set: AR({ ...BAC24 }),
  text: ["SVT, 2024, session normale, exercice 2, question 3 (1,25 pt).", "« A partir du le document 5, et sachant que l’individu IV₄ est hétérozygote, montrez que l’allèle responsable de la maladie de Charcot est dominant et porté par un chromosome non sexuel (autosome). (1,25pts) » (sic)", { t: "Quel est ton premier geste ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: ["IV4"] }, d: 700 }], ...VF([
    ["Repérer IV₄, dont le sujet donne le génotype", true, "Oui : le sujet donne le génotype de IV₄, et elle est malade. C’est le seul individu dont on connaisse à la fois génotype et phénotype."],
    ["Compter les hommes et les femmes malades", false, `Tu as pris une fréquence pour une preuve. Ici ${C24.h} hommes et ${C24.f} femmes sont malades : ce nombre ne prouve aucun mode.`, "Un nombre de malades prouve-t-il un mode ? Cherche l’individu dont l’énoncé donne le génotype."],
    ["Faire l’échiquier de III₁ × III₂", false, "Tu as calculé avant de lire. Un échiquier demande des génotypes : on les déduit d’abord du document.", "Un échiquier demande des génotypes : les connais-tu déjà ?"]]) } },
{ cle: "bac-q3", beat: 10, scene: "arbre", ctl: "lignes", sujet: "déterminer le mode de transmission sur un arbre",
  set: AR({ ...BAC24, win: ["IV4"] }),
  text: ["Question 3, le corrigé en quatre lignes (0,5 + 0,25 + 0,25 + 0,25 pt). Les deux premières sont données."],
  deriv: [
    { tex: "", alt: "Ligne 1 : IV₄ hétérozygote et malade : dominant.", h: "<b>Ligne 1</b> (0,5 pt) : « L’individu IV₄ hétérozygote portant les 2 allèles, son phénotype “malade”, montre que l’allèle responsable de la maladie est dominant noté M, et l’allèle normal est récessif noté m »", r: "Chez un hétérozygote malade, c’est l’allèle dominant qui s’exprime." },
    { tex: "", alt: "Ligne 2 : des femmes malades : pas Y.", h: "<b>Ligne 2</b> (0,25 pt) : « La présence des femmes malades montre que l’allèle morbide n’est pas porté par le chromosome Y »", r: "Une femme n’a pas de Y : elle ne peut pas tenir sa maladie de lui." }],
  pari: { label: LB("Ligne 3 ?"), reveal: [{ p: { win: PERE_FILLE24, wcap: "père malade, fille saine : pas sur X" }, d: 700 }],
    apres: { html: `<b>Ligne 4</b> (0,25 pt) : « Donc l’allèle morbide est porté par un autosome ». Question 4.a (0,5 pt) : « L’individu III₁ → individu sain et l’allèle normal récessif : m//m » (0,25 pt) ; « L’individu III₂ → individu malade (porteur d’un allèle M) et son père II₁ sain [m] : M//m » (0,25 pt).` }, ...VF([
    ["La femme III₄, saine, fille du père II₃ malade : l’allèle n’est pas porté par X", true, "Oui : un père malade donnerait son X à sa fille, qui serait malade sous dominance. III₄ est saine : l’allèle n’est pas sur X. (0,25 pt)"],
    ["Autant d’hommes que de femmes sont malades : l’allèle n’est pas porté par X", false, "Tu as pris des effectifs pour une preuve. Seul un père malade qui a une fille saine permet d’écarter X sous dominance.", "Cherche un père malade et sa fille : que donne un père à sa fille ?"],
    ["La femme III₄, saine, fille du père II₃ malade, est conductrice : l’allèle est sur X", false, "Tu as appelé conductrice une femme saine sous dominance. Une femme qui porte M est malade : III₄, saine, n’a pas reçu le X de son père.", "Sous dominance, une femme qui porte l’allèle M est-elle saine ?"]]) } },
{ cle: "bac-2", beat: 10, scene: "arbre", sujet: "la ligne de la dominance",
  set: AR({ ...BAC22 }),
  text: ["À toi : SVT, 2022, session normale, exercice 1, question 3.a (1 pt).", "« Sachant que les individus I₂, II₂ et II₆ sont homozygotes, montrez le mode de transmission de cette maladie. (1 pt) »", { t: "La ligne de la dominance ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: ["I2", "II2", "II6"] }, d: 700 }],
    apres: { html: "Le corrigé : « Chaque individu malade est issu d’un parent malade (ou la maladie se manifeste dans toutes les générations), et puisque les individus I₂ ,II₂ et II₆ sont homozygotes, donc l’allèle responsable de la maladie est dominant et l’allèle normal est récessif » (0,5 pt)." }, ...VF([
    ["chaque malade a un parent malade ; I₂, II₂, II₆ homozygotes : dominant", true, "Oui : les malades viennent de parents malades, et les homozygotes sains ne cachent aucun allèle de la maladie. L’allèle est dominant."],
    ["I₂, homozygote et saine, a un fils II₁ malade : récessif", false, "Tu as conclu « récessif » à partir d’un seul parent sain. I₂ est homozygote saine : elle ne donne que l’allèle normal, donc l’allèle de II₁ vient de son père malade : il est dominant.", "I₂ est homozygote et saine : peut-elle donner un allèle de la maladie à son fils ?"],
    ["les malades sont nombreux dans l’arbre généalogique : dominant", false, "Tu as pris « dominant » pour « fréquent ». Le nombre de malades ne prouve pas la dominance ; ce sont les parents malades et les homozygotes sains qui la prouvent.", "Une maladie dominante peut-elle être rare ? Quels individus le sujet donne-t-il ?"]]) } },
{ cle: "bac-2-x", beat: 10, scene: "arbre", sujet: "la ligne du chromosome",
  set: AR({ ...BAC22 }),
  text: ["La ligne de la dominance est écrite. Reste le chromosome, dans la même question 3.a.", { t: "La ligne du chromosome ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: FILS_MERE22, wcap: "fils malade, mère saine : pas sur X" }, d: 700 }],
    apres: { html: "Le corrigé : « La maladie touche les mâles et les femelles, donc l’allèle responsable de la maladie n’est pas porté par le chromosome Y, Les mâles malades sont issus de mères saines, donc l’allèle responsable de la maladie n’est pas porté par le chromosome X. → La maladie est portée par un autosome (chromosome non sexuel) » (0,5 pt)." }, ...VF([
    ["mâles et femelles malades : pas Y ; mâles malades issus de mères saines : pas X", true, "Oui : des mâles et des femelles sont malades, donc pas Y ; des mâles malades naissent de mères saines, donc pas X. Le gène est sur un autosome."],
    ["mâles et femelles malades : pas Y ; donc l’allèle est porté par un autosome", false, "Tu as conclu « autosome » après un seul test. Écarter Y ne dit rien de X : il faut encore un couple pour tester X.", "Des femmes malades écartent-elles aussi X ?"],
    ["les mâles malades sont plus nombreux : l’allèle est porté par X", false, `Tu as conclu d’un effectif. Ici ${C22.h} hommes et ${C22.f} femmes sont malades, mais un effectif ne localise aucun gène : ce sont les couples qui testent X.`, "Plus d’hommes malades prouve-t-il un chromosome ? Cherche un fils malade et sa mère."]]) } },
{ cle: "bac-2-suite", beat: 10, scene: "arbre", sujet: "les génotypes des parents, puis l’échiquier",
  set: AR({ ...BAC22 }),
  text: ["Question 3.b (1 pt) : « En vous aidant d’un échiquier de croisement, calculez la probabilité pour que le couple (II₅ et II₆) donne naissance à un enfant sain. (Utilisez les symboles B et b pour désigner les allèles du gène étudié). »", { t: "La ligne des génotypes ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { gt: { II5: "B//b", II6: "b//b" } }, d: 800 }],
    apres: { html: (() => { const c = grilleAuto(["B", "b"], ["b"], "B", "b").map((x) => ({ ...x, ill: !x.ill })), sain = c.filter((x) => !x.ill).length; return `Gamètes : « (50%) B/ et (50%) b/ · (100%) b/ » (0,25 pt). Échiquier (0,25 pt) :${tabHTML([{ pl: "(50%)", t: "B" }, { pl: "(50%)", t: "b" }], [{ pl: "(100%)", t: "b" }], c)}« La probabilité d’avoir un enfant sain est de ${fLab(sain, c.length)} (${Math.round((100 * sain) / c.length)}%) » (0,25 pt). Les génotypes valent 0,25 pt.`; })() }, ...VF([
    ["II₅ B//b · II₆ b//b", true, "Oui : II₅ est malade et sa mère I₂ est b//b, donc II₅ est B//b ; II₆, saine, est b//b."],
    ["II₅ B//B · II₆ b//b", false, "Tu as pris un malade dominant pour un homozygote. Sa mère I₂ est b//b : II₅ a reçu b d’elle, il est B//b.", "Quel allèle II₅ a-t-il reçu de sa mère I₂, homozygote saine ?"],
    ["II₅ B//b · II₆ B//b", false, "Tu as pris un individu sain pour un hétérozygote. II₆ est saine, et le sujet la dit homozygote : b//b.", "II₆ est saine, et B est l’allèle de la maladie : porte-t-elle B ?"]]) } },
{ cle: "bac-p1-qcm", beat: 10, scene: "arbre", sujet: "un QCM sur l’hérédité liée à l’X dominante",
  set: AR({ fam: null, ti: "Partie I : restitution des connaissances", su: "SVT, 2020, session de rattrapage", cartes: ["Un allèle dominant porté par le chromosome X", "quatre propositions : a, b, c, d"] }),
  text: ["Partie I, II, donnée 2 (0,5 pt). « Dans le cas d’une maladie héréditaire liée à un allèle dominant porté par le chromosome X : » a. le père atteint de la maladie est hétérozygote ; b. une femme saine donne naissance à un garçon malade ; c. un père atteint de la maladie donne naissance à une fille saine ; d. un père atteint de la maladie donne naissance à une fille malade.", { t: "Copier le couple (2, …) : ton couple ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Le corrigé : « (2,d) » (0,5 pt)." }, ...VF([
    ["(2, d)", true, "Oui : un père atteint donne son <i>X<sup>D</sup></i> à toutes ses filles, qui sont malades."],
    ["(2, b)", false, "Tu as raisonné comme pour un allèle récessif. Sous dominance, une femme qui porte l’allèle est malade : une femme saine ne le porte pas.", "Sous dominance, une femme saine peut-elle porter l’allèle ?"],
    ["(2, c)", false, "Tu as oublié qu’un père n’a qu’un X. Atteint, il donne son seul X à toutes ses filles : aucune ne peut être saine.", "Combien de X un père donne-t-il à une fille ?"]]) } },
{ cle: "bac-p1-vf", beat: 10, scene: "arbre", sujet: "un vrai-faux sur le diagnostic prénatal",
  set: AR({ fam: null, ti: "Partie I : restitution des connaissances", su: "SVT, 2024, session de rattrapage", cartes: ["Le diagnostic prénatal", "proposition b : Vrai ou Faux ?"] }),
  text: ["SVT, 2024, session de rattrapage, Partie I, III, proposition b (0,25 pt). « Le diagnostic prénatal permet de détecter des anomalies chromosomiques chez le fœtus. »", { t: "Écris « Vrai » ou « Faux » devant la lettre b.", fort: true }],
  pari: { label: LB("Écris :"), apres: { html: "Le corrigé : « (b, Vrai) » (0,25 pt)." }, ...VF([
    ["(b, Vrai) : il détecte les anomalies de chromosomes du fœtus", true, "Oui : le diagnostic prénatal examine les cellules du fœtus et y repère, entre autres, des anomalies chromosomiques."],
    ["(b, Faux) : il ne repère que les maladies d’un gène", false, "Tu as confondu caryotype et gène. Le diagnostic prénatal repère des anomalies de chromosomes : un caryotype ne regarde pas les gènes.", "Que montre un caryotype : des chromosomes ou des allèles ?"],
    ["(b, Faux) : il examine les parents, pas le fœtus", false, "Tu as oublié les cellules du fœtus. Le diagnostic prénatal examine le fœtus lui-même, par ses cellules prélevées.", "Sur quelles cellules fait-on le caryotype d’un fœtus ?"]]) } },
{ cle: "bac-redige", beat: 10, scene: "arbre", cadreToile: [0, 125, 1000, 425], tag: "SM-A, 2024 normale", sujet: "le mode de transmission du favisme",
  set: AR({ ...FAV24 }),
  html: () => ty("<details class=\"detail\" open><summary>L’énoncé (exercice 2, question 1)</summary><p>« Le favisme est une maladie héréditaire chez l’Homme qui est due à un déficit dans le métabolisme des globules rouges. » Le document 1 est l’arbre d’une famille dont certains membres sont atteints. Carré : homme. Cercle : femme. Plein : atteint. Losange : fœtus.</p><p>« <b>1.</b> Sachant que l’individu II₅ ne porte pas l’allèle morbide, <b>déterminez</b> le mode de transmission de cette maladie. <b>(1 pt)</b> »</p></details>"),
  text: ["Un arbre neuf, et une donnée en plus sur un individu.", { t: "Rédige ta démonstration : la dominance d’abord, le chromosome ensuite.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta démonstration, avec les numéros des individus. Ensuite, on compare.", p: { win: ["I1", "I2", "II3"] },
    indices: ["Pour la dominance : cherche un enfant dont le phénotype n’est celui d’aucun de ses parents.", "Pour le chromosome : le sujet te parle de II₅. Regarde ses enfants, et demande-toi ce qu’il a pu leur donner. Pense aux trois cas : autosome, Y, X."],
    lignes: [
      { t: "J’ai cité un couple sain et son enfant atteint : I₁, I₂ et II₃.", p: 0.25 },
      { t: "J’en ai déduit que l’allèle responsable de la maladie est récessif.", p: 0.25 },
      { t: "J’ai écrit que III₅ est atteint alors que son père II₅ ne porte pas l’allèle : le gène n’est ni sur un autosome, ni sur le chromosome Y.", p: 0.25 },
      { t: "J’ai conclu que le gène est porté par le chromosome X.", p: 0.25 }],
    note: "Le corrigé donne 0,5 pt à la dominance et 0,5 pt au chromosome, et accepte toute justification logique : II₄, II₅ et III₅ prouvent aussi le caractère récessif. Le partage en quatre lignes est le nôtre." } },

/* ===== 11. bilan ===== */
{ cle: "fin", beat: 11, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: ["Fin de la leçon « La génétique humaine »."], html: () => finHTML() },
];

/* ---------- les parties ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Lire une famille", court: "Arbre" },
  { name: "Le couple décisif", court: "Trio" }, { name: "Le risque pour un enfant", court: "Risque" }, { name: "Une autre famille", court: "Famille B" },
  { name: "Les chromosomes sexuels", court: "Gonosomes" }, { name: "Retour à Victoria", court: "Retour" }, { name: "Compter les chromosomes", court: "Caryotype" },
  { name: "Le diagnostic prénatal", court: "Prénatal" }, { name: "Au bac", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  "arbre-genealogique": { t: "arbre généalogique", d: "Un schéma qui représente les membres d’une famille sur plusieurs générations : un carré pour un homme, un cercle pour une femme, un symbole plein pour une personne malade. Il montre qui est malade, pas les génotypes." },
  conductrice: { t: "conductrice", d: "Une femme qui porte l’allèle d’une maladie liée à l’X sans être malade. Elle peut le transmettre à ses enfants." },
  hemizygote: { t: "hémizygote", d: "Un individu qui n’a qu’un exemplaire d’un gène, comme un homme pour un gène porté par l’X : le Y ne porte pas ce gène. L’allèle qu’il porte s’exprime toujours." },
  hemophilie: { t: "hémophilie", d: "Une maladie héréditaire : le sang coagule mal." },
  consanguinite: { t: "consanguinité", d: "L’union de deux personnes qui ont un ancêtre commun, par exemple deux cousins germains. Elle ne crée pas d’allèle : elle rapproche deux copies d’un même allèle." },
  heterozygote: { t: "hétérozygote", d: "Un individu qui porte deux allèles différents d’un gène, comme D//d. Pour un allèle dominant, il en montre le caractère." },
  homozygote: { t: "homozygote", d: "Un individu qui porte deux fois le même allèle d’un gène, comme N//N ou n//n. Il ne produit qu’un type de gamète pour ce gène." },
  gonosome: { t: "gonosome", d: `Un chromosome sexuel : X ou Y. Une femme a deux X, un homme un X et un Y. Les ${AUTO} autres paires de l’espèce humaine sont des autosomes.` },
  trisomie: { t: "trisomie", d: "La présence de trois exemplaires d’un chromosome au lieu de deux. Dans la trisomie 21, ce sont trois chromosomes 21." },
  "non-disjonction": { t: "non-disjonction", d: "Une erreur de la méiose : deux chromosomes homologues (division I) ou deux chromatides sœurs (division II) partent au même pôle. Elle donne des gamètes n + 1 et n − 1." },
  translocation: { t: "translocation", d: "Un échange de segments entre deux chromosomes non homologues." },
  "diagnostic-prenatal": { t: "diagnostic prénatal", d: "Un ensemble de techniques qui examinent un fœtus avant la naissance, par exemple pour repérer une anomalie chromosomique." },
  amniocentese: { t: "amniocentèse", d: "Un prélèvement de liquide amniotique, qui contient des cellules du fœtus : on les cultive pour faire son caryotype." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
function finHTML() {
  const P = [
    ["deux-axes", "un seul test pour deux questions", "l’exercice « Le mode de transmission d’un arbre »"],
    ["genotypes-parents", "un parent sain qui ne transmet pas l’allèle", "l’exercice « Les génotypes d’un arbre »"],
    ["independance", "le risque qui change selon les enfants déjà nés", "l’exercice « Le risque pour un enfant »"],
    ["deux-tiers", "l’échiquier lu en entier", "l’exercice « Le porteur conditionnel »"],
    ["caryotype-lire", "deux X, donc une femme", "l’exercice « La formule d’un caryotype »"],
    ["nd-2", "la division I recopiée sur la division II", "l’exercice « La non-disjonction »"],
  ];
  const res = P.map(([k]) => ctx.juste(k));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("victoria") != null) paris.push(r("victoria") === 0 ? "tu avais vu que l’allèle de Leopold venait d’un parent" : "l’origine de l’allèle de Leopold t’a surpris");
  if (r("garrod") != null) paris.push(r("garrod") === 0 ? "tu avais vu la maladie plus fréquente chez les enfants de cousins germains" : "la fréquence chez les enfants de cousins germains t’a surpris");
  if (r("gautier") != null) paris.push(r("gautier") === 1 ? "tu avais vu le chromosome en trop" : "le chromosome en trop t’a surpris");
  if (r("nd-1") != null) paris.push(r("nd-1") === 0 ? "tu avais vu les quatre gamètes anormaux" : "les quatre gamètes anormaux t’ont surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P[i][1]} » : ${P[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const exos = P.map(([, piege, ex]) => `${piege} : ${ex}`);
  const suite = ["la transmission de deux gènes, dans la leçon sur les lois statistiques de la transmission", "ce que tu as fait ici couvre les capacités du programme sur les arbres généalogiques, les caryotypes et les anomalies chromosomiques"];
  return ty(`<p class="gh-res">${ligne}</p><a class="lien-exos" href="/pilote/genetique-humaine/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `${plan ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Piège par piège</div><ol>${exos.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
    + `<div class="next"><div class="pari-k">La suite</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div></details>`);
}

/* ---------- scènes (après les états : elles lisent GR et PIEGES_FIN) ---------- */
scenesA(ctx, O);
scenesB(ctx, O, GR);
scenesC(ctx, O, PIEGES_FIN);

/* ---------- contrôles par étape ---------- */
const ETQ = [etiqGamete(2), etiqGamete(1), etiqGamete(0)];
S.cases = new Set(); S.eq = [null, null, null, null]; S.eqN = 0; S.eqBan = [[], [], [], []];
const resetS = () => { S.cases = new Set(); S.eq = [null, null, null, null]; S.eqN = 0; S.eqBan = [[], [], [], []]; };
let minuteur = null;
const CTL = {
  // case : l'élève remplit les quatre cases de l'échiquier, une par une (boutons, ou un toucher sur la case)
  case: { html: () => { const g = GR.xhx.brut; return `<div class="ctl">${g.map((c, i) => `<button type="button" class="ctl-btn alt" data-case="${i}">${xh(MERE_X[c.ri])} avec ${xh(PERE_X[c.ci])}</button>`).join("")}</div><p class="ctl-note" id="casefb" aria-live="polite"></p>`; },
    init() {
      const sc = scenes.echiquier, g = GR.xhx.brut;
      sc.manual = new Set(S.cases);
      const sync = (i) => {
        root.querySelectorAll("[data-case]").forEach((b) => { const k = +b.dataset.case, fait = S.cases.has(k); b.disabled = fait; b.classList.toggle("fait", fait); });
        const f = g.filter((c) => c.sx === "F"), m = g.filter((c) => c.sx === "M");
        const fin = S.cases.size >= g.length ? ` Filles : ${f.filter((c) => c.ill).length} malade sur ${f.length}, ${f.filter((c) => c.cond).length} conductrice. Fils : ${m.filter((c) => c.ill).length} hémophile sur ${m.length}.` : "";
        $("#casefb").innerHTML = ty(i == null ? "Touche une case, ou un bouton." : `Case remplie : ${g[i].genoH}, ${g[i].sx === "F" ? "une fille" : "un fils"}.${fin}`);
      };
      const remplir = (i) => { if (S.cases.has(i)) return; S.cases.add(i); sc.manual.add(i); sc.render(); sync(i); ctx.majNav(); };
      root.querySelectorAll("[data-case]").forEach((b) => b.addEventListener("click", () => remplir(+b.dataset.case)));
      sc.onCell = (i) => { if (ctx.etape() && ctx.etape().cle === "echiquier-x") remplir(i); };
      sync(null);
    } },
  // etiq : l'élève étiquette les quatre gamètes possibles, un par un ; une erreur grise l'étiquette et fait clignoter la cellule
  etiq: { html: () => `<div class="ctl" id="eqz">${ETQ.map((t, j) => `<button type="button" class="ctl-btn" data-eq="${j}">${t}</button>`).join("")}</div><p class="ctl-note" id="eqfb" aria-live="polite"></p>`,
    init() {
      const sc = scenes.nd, vrai = G1.map(etiqGamete);
      const sync = (msg) => {
        const cur = S.eqN;
        sc.p.etq = S.eq.map((x) => x || ""); sc.p.cur = cur < 4 ? cur : -1; sc.render();
        root.querySelectorAll("[data-eq]").forEach((b) => { const j = +b.dataset.eq; b.disabled = cur >= 4 || S.eqBan[cur].includes(j); });
        $("#eqfb").innerHTML = ty(msg || (cur >= 4 ? "Les quatre gamètes sont étiquetés : deux reçoivent les deux X, deux n’en reçoivent aucun." : `Gamète ${cur + 1} sur 4 : choisis son étiquette.`));
      };
      root.querySelectorAll("[data-eq]").forEach((b) => b.addEventListener("click", () => {
        const cur = S.eqN, j = +b.dataset.eq;
        if (cur >= 4) return;
        if (ETQ[j] === vrai[cur]) { S.eq[cur] = ETQ[j]; S.eqN++; sync(); }
        else {
          S.eqBan[cur].push(j); sc.p.flash = cur; sc.render();
          clearTimeout(minuteur); minuteur = setTimeout(() => { sc.p.flash = -1; sc.render(); }, 900);
          sync(`Compte les chromosomes X dessinés dans le gamète ${cur + 1}.`);
        }
        ctx.majNav();
      }));
      sync();
    } },
  // une rédaction ligne à ligne, dans la police de l'interface : les lignes reçoivent leur HTML avant que le noyau n'appelle KaTeX
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("gh-ligne"); } }); } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  plain: (s) => s.replace(/\/\//g, " barre ").replace(/→/g, " donne "),
  demonter() { clearTimeout(minuteur); } };
});
}
