/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Respiration cellulaire et fermentation » (SVT 2ᵉ Bac, filières SVT et PC), format v3.
 * Plan d'auteur : docs/refonte/specs/respiration-fermentation.md (il fait foi pour l'ordre, les paris et les
 * leurres) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Quinze parties, 39 étapes : l'énigme de Pasteur, ce qu'il faut savoir, mesurer les échanges (ExAO), le glucose
 * coupé en deux, la mitochondrie, où vont les électrons (la figure-clé « le barrage à protons », huit étapes de
 * `pompes` à `pari-sans-o2`, avec le rappel au milieu), le compte des ATP, sans dioxygène, retour à Pasteur, le
 * rendement, le schéma de synthèse, deux exercices du bac et une restitution, le pont vers le muscle, le bilan.
 * Capacités : svt-svt et svt-pc 1.1.1 à 1.1.10 ; 1.3.1 seulement en partie (sans le muscle).
 *
 * Les scènes vivent dans respiration-fermentation-scenes-{a,b,c}.js, les outils et TOUS les nombres dans
 * respiration-fermentation-outils.js : aucune valeur affichée n'est tapée à la main (2 + 2 + 34 = 38, 40,5 %, 19 fois).
 * La partie 10 (le rendement) donne 2 860 kJ par mole de glucose comme une donnée d'énoncé : c'est la valeur des cours
 * marocains lus (plan §9.3), et l'élève lit que l'énoncé du bac fait foi.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./respiration-fermentation-autrement";
import {
  R1, F1, G1, M1, RAPPORT, R_RESP, R_FERM, R_RESTE, KJ_ATP_RESP, ATP_KJ, GLUCOSE_KJ, TAUX, TAB_O2, DELTA_O2, ECHELLES, TOL_Y, UNITE, REPERES, BLOCS, LIENS, SYNTH_ATP,
  BAC_Q1, DOC3, rendement, matrice, glycolyse, lieuxHTML, vesiculesHTML, compHTML, fr, ent, NB, EXAO,
} from "./respiration-fermentation-outils.js";
import { outilsRf } from "./respiration-fermentation-outils.js";
import { scenesA } from "./respiration-fermentation-scenes-a";
import { scenesB } from "./respiration-fermentation-scenes-b";
import { scenesC } from "./respiration-fermentation-scenes-c";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsRf(ctx);
const { ty } = O;

/* ---------- ce que le script calcule ---------- */
const P1 = matrice(1);                                             // la matrice, par pyruvate
const ATP = R1.atp, ATPF = F1.atp;
const sc1 = (x) => fr(x, 1);
// les options de `rendement-resp` et `rendement-ferm`
const RR = { juste: `${R1.atp} × ${fr(ATP_KJ)} / ${ent(GLUCOSE_KJ)} × 100 ≈ ${fr(R_RESP)}${NB}%`,
  oubli: `${R1.atp} / ${ent(GLUCOSE_KJ)} × 100 ≈ ${fr(R1.atp / GLUCOSE_KJ * 100)} %`,
  inverse: `${ent(GLUCOSE_KJ)} / (${R1.atp} × ${fr(ATP_KJ)}) × 100 ≈ ${Math.round(GLUCOSE_KJ / (R1.atp * ATP_KJ) * 100)} %` };
const RF = { juste: `${F1.atp} × ${fr(ATP_KJ)} / ${ent(GLUCOSE_KJ)} × 100 ≈ ${fr(R_FERM)}${NB}%`,
  ref: `${F1.atp} × ${fr(ATP_KJ)} / (${R1.atp} × ${fr(ATP_KJ)}) × 100 ≈ ${fr(F1.atp / R1.atp * 100)} %`,
  cent: `${F1.atp} × ${fr(ATP_KJ)} / ${ent(GLUCOSE_KJ)} ≈ ${fr(F1.atp * ATP_KJ / GLUCOSE_KJ, 2)} %` };
const T3 = (a, b) => `${a}${NB}ATP`;
const NADH = "NADH,H⁺";

/* ---------- les états de scène ---------- */
const ZM = (o) => ({ z: 0, o2: 0, deux: 0, ti: "", su: "", ...o });
const BL = (o) => ({ n: 0, air: 0, cp: 0, leg: "", ti: "", su: "", ...o });
const CB = (o) => ({ jeu: "exao", c: 1, gh: 0, et: 0, curve: 0, ech: -1, ligne: 0, mk: 1, ti: "", su: "", ...o });
const TB = (o) => ({ T: "c14", rv: 0, ...o });
const SC = (o) => ({ jeu: "mito", lab: [], cur: -1, flash: -1, pl: [], lk: [], at: {}, ti: "", su: "", ...o });
const NV = (o) => ({ jeu: "chaine", top: 0, bot: 0, r: 0, ti: "", su: "", leg: "", ...o });
const BR = (o) => ({ e: 0, pomp: 0, H: 0, sens: 0, syn: 0, sk: 0, stock: 0, ph: 0, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0.5, gly: 1, nm: 1, sn: 0, ti: "", su: "", ...o });
const BC = (o) => ({ jeu: "s24", doc: 3, mit: 0, cp: [], n: 0, ti: "", su: "", ...o });
const BARRAGE_REF = { nm: 1, sn: 1, e: 1, pomp: 1, H: 1, sens: 1, syn: 1, sk: 1, stock: 1, ph: 1, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0.5, gly: 1 };
const TI_BARRAGE = "Une mitochondrie, en coupe", SU_BARRAGE = "schéma : les zones sont nommées";

const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const LB = (s) => s.replace(/ ([?:;!»])/g, " $1");
const ANTERIEUR = "sujet antérieur au cadre 2025";
const QCOPIE = {
  q2: "Q2 : chez les souris Cox6A, plus d’UCP libère plus de chaleur",
  q3: "Q3 : complexe IV moins actif → UCP plus active → H⁺ revenus par l’UCP → gradient dissipé en chaleur → perte de poids",
};

/* ---------- les étapes ---------- */
const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "pasteur", beat: 0, scene: "ballons", tag: "1857 · Pasteur", set: BL({ n: 0, air: 1, cp: 0, leg: "", ti: "Des levures dans un bouillon sucré", su: "avec ou sans air" }), sujet: "l’effet de l’air sur la culture de levures",
  text: ["1857 : Pasteur cultive des levures dans un bouillon sucré.", "Un flacon reçoit de l’air, l’autre n’en reçoit pas. Même sucre, même nombre de levures au départ.", { t: "Après quelques jours, où y a-t-il le plus de levures ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { n: 1 }, d: 2600 }, { p: { leg: "avec air : plus de levures, moins d’alcool" }, d: 300 }],
    apres: { html: "<b>Trois questions restent ouvertes : avec le même sucre, pourquoi plus de levures quand il y a de l’air ? À quoi l’air sert-il ? Sans air, de quoi vit la levure ?</b>" },
    ...BET([
    ["plus de levures avec de l’air", "Tu avais vu juste : avec de l’air, les levures se multiplient davantage.", 1],
    ["autant dans les deux flacons", "Tu as cru que l’air ne change rien à la croissance. Avec de l’air, les levures se multiplient davantage."],
    ["plus de levures sans air", "Tu as cru que les levures prospèrent mieux sans air. C’est l’inverse : avec de l’air, elles se multiplient davantage."]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "v-savoir", beat: 1, scene: "zoom", set: ZM({ z: 0, o2: 0, ti: "Le dioxygène que tu inspires", su: "le corps, vu de loin" }), sujet: "où le dioxygène est consommé",
  text: ["Commence par toi : tu inspires du dioxygène (O₂), un gaz de l’air.", { t: "Où est-il consommé ?", fort: true }],
  verifie: { reveal: [{ p: { o2: 1 }, d: 1300 }, { p: { o2: 2, z: 1 }, d: 1300 }, { p: { su: "dans une cellule" }, d: 1 }, { p: { o2: 3, z: 2 }, d: 1300 }, { p: { su: "dans une mitochondrie" }, d: 1 }],
    apres: { html: "Les poumons apportent l’O₂, le sang le transporte, chaque cellule le consomme : c’est la [[respiration-cellulaire|respiration cellulaire]]." }, ...VF([
    ["dans chaque cellule, qui le consomme", true, "Oui : chaque cellule consomme l’O₂ pour libérer l’énergie de ses nutriments. Les poumons l’apportent, le sang le transporte."],
    ["dans les poumons, qui le consomment", false, "Tu as pris « respirer » pour « consommer ». Les poumons font passer l’O₂ de l’air au sang : ils ne sont pas le lieu où il est utilisé.", "Les poumons reçoivent l’air : qui utilise ensuite le dioxygène qu’ils passent au sang ?"],
    ["dans le sang, qui le consomme", false, "Tu as pris un organe de transport pour un lieu de consommation. Le sang transporte l’O₂ jusqu’aux cellules : c’est là qu’il est consommé.", "Le sang est-il un lieu où l’on consomme, ou un lieu où l’on transporte ?"]]) } },

/* ===== 2. mesurer les échanges ===== */
{ cle: "exao-glucose", beat: 2, scene: "courbe", set: CB({ jeu: "exao", c: 0, gh: 0, mk: 1, ti: "Un bioréacteur d’ExAO", su: "courbes modèles" }), seq: [{ p: { c: 1 }, d: 2400 }], sujet: "le témoin d’une expérience",
  text: ["Un montage d’ExAO (expérimentation assistée par ordinateur) mesure en continu l’O₂ et le CO₂ d’une culture de levures. On injecte du glucose à l’instant marqué.", { t: "Pour attribuer cette consommation d’O₂ aux cellules, et non au milieu, quel témoin faut-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { gh: 1 }, d: 900 }],
    apres: { html: "Avec du glucose, les levures absorbent l’O₂ et rejettent du CO₂ : elles respirent. Un témoin ne change qu’une chose : la présence des cellules." }, ...VF([
    ["un flacon de glucose sans levures, à 20 °C", true, "Oui. Si l’O₂ du milieu ne bouge pas sans levures, c’est bien elles qui le consomment : le témoin ne change que la présence des cellules."],
    ["un second flacon identique, à 20 °C", false, "Tu as pris une répétition pour un témoin. Un flacon identique refait l’expérience ; il ne dit pas si le milieu consomme l’O₂ tout seul.", "Que doit-on changer entre l’expérience et le témoin : rien, ou une seule chose ?"],
    ["un flacon de levures sans glucose, à 20 °C", false, "Ce témoin change une autre variable : il compare la présence du glucose. Pour attribuer l’O₂ aux cellules, il faut garder le glucose et retirer les levures.", "Qu’est-ce qui est en cause ici : la présence du glucose ou celle des cellules ?"]]) } },
{ cle: "exao-pente", beat: 2, scene: "courbe", set: CB({ jeu: "trace", c: 0, gh: 0, ech: -1, ligne: 0, mk: 0, ti: "Un tableau à représenter", su: "courbes modèles" }), ctl: "trace", need: () => S.tr.n >= TAB_O2.length, needLabel: "Place les cinq points", sujet: "représenter un tableau de mesures",
  text: [`On a relevé l’O₂ restant dans le bioréacteur toutes les ${EXAO.ech} min. Le tableau est à droite.`, { t: "Représente ce tableau : choisis l’échelle verticale, puis place les cinq points.", fort: true }] },
{ cle: "exao-sans-o2", beat: 2, scene: "courbe", set: CB({ jeu: "anaer", c: 1, et: 0, mk: 0, ti: "Le bioréacteur fermé", su: "courbes modèles" }), sujet: "ce que fait la levure sans dioxygène",
  text: ["Un autre bioréacteur, fermé : l’O₂ n’y est pas renouvelé.", { t: "L’O₂ est épuisé. Le CO₂ monte toujours. Que fait la levure ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { et: 1 }, d: 2200 }],
    apres: { html: "De l’éthanol apparaît : une cellule qui dégrade le glucose sans O₂, en rejetant du CO₂ et de l’éthanol, fait une [[fermentation]]." }, ...VF([
    ["elle dégrade le glucose par une autre voie", true, "Oui. Sans O₂, la levure ne respire plus ; elle dégrade quand même le glucose et rejette du CO₂. L’éthanol qui apparaît le montre."],
    ["elle respire encore, sans dioxygène", false, "Tu as pris tout le CO₂ pour celui de la respiration. Respirer consomme de l’O₂ ; or il n’y en a plus, et le CO₂ monte pourtant.", "La respiration consomme de l’O₂. Que devient-elle quand il n’y en a plus ?"],
    ["elle utilise l’oxygène du glucose", false, "Tu as cru que la levure respire avec l’oxygène du glucose. Cet oxygène est lié dans la molécule : ce n’est pas du dioxygène, il ne remplace pas l’O₂ dissous.", "L’oxygène d’une molécule de glucose est-il du dioxygène O₂ ?"]]) } },
{ cle: "mito-levures", beat: 2, scene: "zoom", set: ZM({ z: 0, o2: 0, deux: 1, ti: "Deux levures", su: "au microscope électronique" }), sujet: "les mitochondries d’une levure",
  text: ["Voici deux levures, l’une avec O₂, l’autre sans.", { t: "Les mitochondries : quelle hypothèse ces deux cellules suggèrent-elles ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une hypothèse s’éprouve : il faudra isoler des mitochondries et mesurer leur O₂. C’est la suite." }, ...VF([
    ["elles interviennent dans la respiration", true, "Oui : la levure qui a de l’O₂ a beaucoup de grandes mitochondries, celle qui n’en a pas en a peu. C’est une hypothèse : il faut l’éprouver."],
    ["elles interviennent dans la fermentation", false, "Tu as lié les mitochondries à la fermentation. La levure qui fermente, sans O₂, en a peu ; celle qui a de l’O₂ en a beaucoup.", "Dans quelle cellule les mitochondries sont-elles les plus nombreuses : avec ou sans O₂ ?"],
    ["elles fabriquent l’O₂ consommé", false, "Tu as cru que les mitochondries fabriquent l’O₂. Elles sont nombreuses là où il y en a : elles ne le produisent pas.", "Si les mitochondries fabriquaient l’O₂, la cellule privée d’O₂ en aurait-elle plus ou moins ?"]]) } },

/* ===== 3. le glucose coupé en deux ===== */
{ cle: "radio-c14", beat: 3, scene: "table", set: TB({ T: "c14", rv: 0 }), sujet: "où le glucose devient acide pyruvique",
  text: ["On suit du glucose marqué au ¹⁴C : le marqueur passe de molécule en molécule.", { t: "Où le glucose devient-il acide pyruvique ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 700 }], apres: { html: "G n’entre jamais dans la mitochondrie : seul P y entre. Fiches : [[glycolyse]], [[hyaloplasme]]." }, ...VF([
    ["dans le hyaloplasme : P y apparaît d’abord", true, "Oui. P, l’acide pyruvique, apparaît dans le hyaloplasme dès t₁, avant d’apparaître dans la mitochondrie."],
    ["dans la mitochondrie : P y est à t₃", false, "Tu as lu la mitochondrie à t₃. P y est, mais il est déjà dans le hyaloplasme depuis t₁ : c’est l’ordre d’apparition qui dit où il se forme.", "Dans quelle colonne P est-il écrit le premier ?"],
    ["dans les deux : P est dans les deux colonnes", false, "Tu as lu la présence de P au lieu de son ordre d’apparition. Il est dans les deux colonnes à t₃, mais il apparaît d’abord dans le hyaloplasme.", "À t₁, P est dans quelle colonne ? Et à t₃ ?"]]) } },
{ cle: "mito-isolees", beat: 3, scene: "courbe", set: CB({ jeu: "mito", c: 1, curve: 0, mk: 1, et: 0, gh: 0, ti: "Des mitochondries isolées", su: "courbes modèles" }), sujet: "éprouver l’hypothèse sur des mitochondries isolées",
  text: ["Des mitochondries isolées, dans un milieu riche en O₂. On injecte du glucose, puis du pyruvate.", { t: "Prévois la courbe d’O₂.", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { curve: 1 }, d: 2800 }], apres: { html: "L’hypothèse est éprouvée : les mitochondries consomment l’O₂, à partir du pyruvate." }, ...VF([
    ["O₂ ne baisse qu’après le pyruvate", true, "Oui : le glucose seul ne change rien, le pyruvate fait baisser l’O₂. Le glucose n’entre pas dans la mitochondrie ; le pyruvate, si."],
    ["O₂ baisse dès le glucose", false, "Tu as fait entrer le glucose dans la mitochondrie. Il est dégradé avant, dans le hyaloplasme ; seul son produit, le pyruvate, y entre.", "À l’étape précédente, qui entrait dans la mitochondrie : G ou P ?"],
    ["O₂ ne baisse jamais", false, "Tu as cru la mitochondrie inactive hors de la cellule. Isolée, avec ce qu’elle utilise, elle consomme de l’O₂.", "Une mitochondrie isolée peut-elle fonctionner si on lui donne ce qu’elle utilise ?"]]) } },
{ cle: "glycolyse-bilan", beat: 3, scene: "table", set: TB({ T: "glyc", rv: 0 }), sujet: "le bilan net de la glycolyse",
  text: ["La glycolyse coupe un glucose en deux moitiés.", { t: "Quel est son bilan net, pour un glucose ?", fort: true }],
  deriv: [
    { tex: `\\text{1 glucose (6 C)} \\to ${G1.pyr} \\times (3\\ \\text{C})`, alt: `1 glucose (6 C) → ${G1.pyr} moitiés à 3 C`, r: `le glucose est coupé en deux moitiés, ce qui donne ${G1.pyr} pyruvates ; aucun CO₂ n’est libéré` },
    { tex: `\\text{début : } -${G1.invest}\\ \\text{ATP}`, alt: `début : −${G1.invest} ATP`, r: `la cellule investit ${G1.invest} ATP pour activer le glucose`, p: { rv: 1 } },
    { tex: `\\text{chaque moitié : } +${G1.atpBrut / G1.pyr}\\ \\text{ATP},\\ +${G1.rh2 / G1.pyr}\\ \\text{RH}_2`, alt: `chaque moitié : +${G1.atpBrut / G1.pyr} ATP, +${G1.rh2 / G1.pyr} RH₂`, r: "chaque moitié à 3 C donne ces produits", p: { rv: 2 } }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 4 }, d: 700 }],
    apres: { tex: [[`\\mathrm{C_6H_{12}O_6 + ${G1.atp}\\,ADP + ${G1.atp}\\,P_i + ${G1.rh2}\\,R}`, `C₆H₁₂O₆ + ${G1.atp} ADP + ${G1.atp} Pi + ${G1.rh2} R`], [`\\to\\ \\mathrm{${G1.pyr}\\,CH_3COCOOH + ${G1.atp}\\,ATP + ${G1.rh2}\\,RH_2}`, `→ ${G1.pyr} CH₃COCOOH + ${G1.atp} ATP + ${G1.rh2} RH₂`]], html: "R est pris, RH₂ est rendu : il faudra le refaire." }, ...VF([
    [`${G1.atp} ATP et ${G1.rh2} RH₂`, true, `Oui : ${G1.pyr} × ${G1.atpBrut / G1.pyr} = ${G1.atpBrut} ATP formés, moins ${G1.invest} investis, soit ${G1.atp} ATP nets ; ${G1.pyr} × ${G1.rh2 / G1.pyr} = ${G1.rh2} RH₂.`],
    [`${G1.atpBrut} ATP et ${G1.rh2} RH₂`, false, `Tu as oublié l’investissement du début. Les ${G1.atpBrut} ATP formés ne sont pas tous gagnés : ${G1.invest} ont servi à activer le glucose.`, `La première ligne coûte ${G1.invest} ATP : où les retrouves-tu dans ton compte ?`],
    [`${G1.atpBrut / G1.pyr - G1.invest} ATP et ${G1.rh2 / G1.pyr} RH₂`, false, `Tu n’as compté qu’une moitié (${G1.atpBrut / G1.pyr} − ${G1.invest} = 0 ATP, ${G1.rh2 / G1.pyr} RH₂). Un glucose donne deux moitiés à 3 C : tout est à doubler.`, "Combien de moitiés à 3 C un glucose donne-t-il ?"]]) } },

/* ===== 4. dans la mitochondrie ===== */
{ cle: "ultra", beat: 4, scene: "schema", set: SC({ jeu: "mito", lab: [], cur: 0, flash: -1, ti: "Une mitochondrie en coupe", su: "six repères numérotés" }), ctl: "ultra", need: () => S.ul.n >= 6, needLabel: "Nomme les six repères", sujet: "la structure de la mitochondrie",
  text: ["Voici une mitochondrie coupée, et sa membrane interne très agrandie.", "Six repères sont numérotés.", { t: "Nomme-les un par un.", fort: true }] },
{ cle: "krebs-bilan", beat: 4, scene: "table", set: TB({ T: "krebs", rv: 0 }), sujet: "ce que produit la matrice pour un glucose",
  text: ["Chaque pyruvate entre dans la matrice. Un acide organique du cycle est régénéré à chaque tour.", { t: "Pour un glucose, que produit la matrice ?", fort: true }],
  deriv: [
    { tex: `\\text{pyruvate (3 C)} \\to \\text{acétyl-CoA (2 C)} + \\text{CO}_2 + \\text{RH}_2`, alt: "pyruvate (3 C) → acétyl-CoA (2 C) + CO₂ + RH₂", r: "décarboxylation oxydative : un carbone part en CO₂", p: { rv: 1 } },
    { tex: `\\text{un tour : } ${P1.cycle.co2}\\ \\text{CO}_2,\\ ${P1.cycle.atp}\\ \\text{ATP},\\ ${P1.cycle.nadh + P1.cycle.fadh}\\ \\text{RH}_2`, alt: `un tour : ${P1.cycle.co2} CO₂, ${P1.cycle.atp} ATP, ${P1.cycle.nadh + P1.cycle.fadh} RH₂`, r: `${P1.cycle.nadh} ${NADH} et ${P1.cycle.fadh} FADH₂ font ${P1.cycle.nadh + P1.cycle.fadh} RH₂ par tour`, p: { rv: 2 } }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 3 }, d: 700 }],
    apres: { html: `${R1.g.pyr * 3} carbones entrés, ${M1.co2} CO₂ sortis : l’oxydation est complète. Les ${M1.rh2} RH₂ : ${M1.nadh} ${NADH} et ${M1.fadh} FADH₂. Presque pas d’ATP : des RH₂. Fiches : [[matrice]], [[cycle-de-krebs|cycle de Krebs]], [[rh2|RH₂]] ; enzymes repères des documents : [[citrate-synthase|citrate synthase]], [[mdh|MDH]], [[sdh|SDH]].` }, ...VF([
    [`${M1.co2} CO₂, ${M1.atp} ATP, ${M1.rh2} RH₂`, true, `Oui : par pyruvate, ${P1.co2} CO₂, ${P1.atp} ATP et ${P1.rh2} RH₂ ; il y a ${M1.pyr} pyruvates.`],
    [`${P1.co2} CO₂, ${P1.atp} ATP, ${P1.rh2} RH₂`, false, "Tu n’as compté qu’un pyruvate. Un glucose en donne deux : tout est à doubler.", "Combien de pyruvates la glycolyse a-t-elle donnés ?"],
    [`${M1.cycle.co2} CO₂, ${M1.cycle.atp} ATP, ${M1.cycle.nadh + M1.cycle.fadh} RH₂`, false, `Tu as oublié la décarboxylation oxydative, qui précède le cycle : elle libère déjà ${P1.decarb.co2} CO₂ et ${P1.decarb.nadh} RH₂ par pyruvate.`, "Que se passe-t-il entre le pyruvate et l’entrée dans le cycle ?"]]) } },

/* ===== 5. où vont les électrons (début de la figure-clé) ===== */
{ cle: "chute", beat: 5, scene: "niveaux", set: NV({ jeu: "chaine", top: 0, bot: 0, r: 0, ti: "La chute des électrons", su: "niveaux d’énergie, non à l’échelle" }), sujet: "d’où viennent les électrons de la chaîne et où ils finissent",
  text: ["Dans la membrane interne, une chaîne de transporteurs fait descendre des électrons, de complexe en complexe.", { t: "D’où viennent-ils, où finissent-ils ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { top: 1, bot: 1 }, d: 800 }],
    apres: { html: "En cédant ses électrons, RH₂ redevient R, prêt à resservir. L’O₂ les reçoit en bas : c’est l’<b>accepteur final</b>. Fiches : [[accepteur-final|accepteur final]], [[chaine-respiratoire|chaîne respiratoire]]." }, ...VF([
    ["des RH₂ vers l’O₂", true, "Oui : les RH₂ cèdent leurs électrons, qui descendent la chaîne et finissent sur l’O₂."],
    ["de l’O₂ vers les RH₂", false, "Tu as pris l’O₂ pour le donneur d’électrons. C’est lui qui les reçoit, en bas : les RH₂ les donnent.", "Qui cède les électrons : celui qui est oxydé ou celui qui est réduit ?"],
    ["des RH₂ vers l’ATP synthase", false, "Tu as cru que les électrons deviennent de l’ATP. Ils ne sont pas transformés : ils sont transférés jusqu’à l’O₂, et leur chute libère de l’énergie.", "Les électrons sont-ils transformés en une autre molécule, ou seulement transférés ?"]]) } },
{ cle: "pompes", beat: 5, scene: "barrage", sujet: "le sens des H⁺ dans la chaîne respiratoire",
  set: BR({ nm: 1, e: 0, pomp: 0, H: 0, sens: 0, syn: 0, sk: 0, stock: 0, ph: 0, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0.5, gly: 1, ti: TI_BARRAGE, su: SU_BARRAGE }),
  seq: [{ p: { e: 1 }, d: 1500 }],
  text: ["Les électrons des RH₂ descendent la chaîne jusqu’à l’O₂. À gauche, la jauge : des RH₂ redeviennent R, la glycolyse les reprend.",
    "Pendant cette chute, les complexes font passer des ions H⁺ à travers la membrane interne.",
    { t: "Dans quel sens ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { pomp: 1, H: 1 }, d: 1500 }, { p: { sens: 1 }, d: 500 }],
    ...VF([
    ["de la matrice vers l’espace intermembranaire", true, "Oui. Les complexes de la chaîne pompent les H⁺ hors de la matrice : ils s’entassent entre les deux membranes."],
    ["de l’espace intermembranaire vers la matrice", false, "Tu as inversé le sens. Les pompes chassent les H⁺ hors de la matrice ; leur retour se fait par un autre passage.", "Les complexes prennent les H⁺ du côté où les RH₂ cèdent leurs électrons. Où sont les RH₂ ?"],
    ["dans les deux sens, autant de chaque côté", false, "Une pompe ne rend pas ce qu’elle prend : la membrane interne ne laisse pas repasser les H⁺, ils vont dans un seul sens et s’entassent.", "Si les H⁺ passaient autant dans les deux sens, pourraient-ils s’entasser d’un côté ?"]]),
    apres: { html: "Au bac, cela s’écrit en une ligne de copie : « du fonctionnement de la chaîne respiratoire : de la matrice vers l’espace intermembranaire »." } } },
{ cle: "ph-espace", beat: 5, scene: "barrage", sujet: "le pH de l’espace intermembranaire",
  text: ["Les H⁺ pompés s’entassent dans [[espace-intermembranaire|l’espace intermembranaire]].", { t: "Quel est son pH, quand la chaîne fonctionne ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ph: 1 }, d: 600 }],
    apres: { html: "La membrane interne ne laisse pas repasser les H⁺ : ils s’accumulent. Cette différence entre les deux côtés est un [[gradient]] de H⁺." }, ...VF([
    ["il baisse : plus de H⁺, pH plus bas", true, "Oui : plus de H⁺ signifie plus d’acidité, donc un pH plus bas que dans la matrice."],
    ["il monte : plus de H⁺, pH plus élevé", false, "Tu as inversé le sens du pH. Plus il y a de H⁺, plus la solution est acide, donc plus son pH est bas.", "Une solution acide a-t-elle un pH plus élevé ou plus bas qu’une solution neutre ?"],
    ["il ne change pas : les H⁺ n’agissent pas sur le pH", false, "Tu as séparé les H⁺ du pH. Le pH mesure justement la concentration en H⁺ : plus elle est grande, plus le pH est bas.", "Que mesure le pH ?"]]) } },
{ cle: "mitchell", beat: 5, scene: "barrage", tag: "1961 · Mitchell", sujet: "ce que fait le retour des H⁺ par la sphère pédonculée",
  set: { e: 0, pomp: 0, o2: 0 },
  text: ["1961 : Mitchell propose que le retour des H⁺ fait l’ATP.",
    "Une expérience plus tardive : des vésicules de membrane interne, sans chaîne active, reçoivent un gradient de H⁺, de l’ADP et du phosphate (Pi).",
    { t: "Que font-elles ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { sk: 1, sn: 1 }, d: 300 }, { p: { syn: 1, stock: 1 }, d: 2200 }],
    apres: { html: `${vesiculesHTML()}Les [[sphere-pedonculee|sphères pédonculées]] sont des ATP synthases. <i>Pour aller plus loin, hors programme</i> : proposition peu acceptée en 1961, prix Nobel de chimie en 1978.` }, ...VF([
    ["de l’ATP, par les sphères pédonculées", true, "Oui : le retour des H⁺ par les sphères pédonculées fait tourner la turbine et forme l’ATP, même sans chaîne active."],
    ["rien : sans électrons, pas d’ATP", false, "Tu as cru que la chaîne fabrique elle-même l’ATP. Ici elle est arrêtée, et l’ATP se forme pourtant : c’est le retour des H⁺ qui le fait.", "La chaîne est arrêtée dans l’expérience : l’ATP pourrait-il venir d’elle ?"],
    ["de l’ATP, en tout point de la membrane", false, "Tu as cru que le gradient suffit, sans ATP synthase. Le retour des H⁺ ne fait l’ATP qu’en passant par les sphères pédonculées.", "Par où les H⁺ peuvent-ils repasser dans la membrane interne ?"]]) } },
{ cle: "rappel", beat: 5, scene: "barrage", sujet: "où se passent la glycolyse et le cycle de Krebs",
  set: BR({ ...BARRAGE_REF, nm: 0, ph: 0, ti: TI_BARRAGE, su: "schéma : les noms sont effacés" }),
  text: ["La mitochondrie entière, en marche.", "Mi-parcours, le bon moment pour une pause.", { t: "Où se passent la glycolyse et le cycle de Krebs ?", fort: true }],
  verifie: { reveal: [{ p: { nm: 1, ph: 1 }, d: 600 }], apres: { html: lieuxHTML() }, ...VF([
    ["glycolyse : hyaloplasme ; cycle de Krebs : matrice", true, "Oui : la glycolyse se fait dans le hyaloplasme, le cycle de Krebs dans la matrice de la mitochondrie."],
    ["glycolyse : hyaloplasme ; cycle de Krebs : hyaloplasme", false, "Tu as placé le cycle de Krebs dans le hyaloplasme. Il se déroule dans la mitochondrie, dans la matrice.", "Où va le pyruvate après la glycolyse : reste-t-il dans le hyaloplasme ?"],
    ["glycolyse : matrice ; cycle de Krebs : membrane interne", false, "Tu as placé la glycolyse dans la mitochondrie. Elle se fait avant, dans le hyaloplasme ; le cycle n’est pas non plus dans la membrane.", "Dans le glucose marqué, dans quelle colonne P apparaissait-il d’abord ?"]]) } },

/* ===== 6. percer, bloquer, priver ===== */
{ cle: "pari-fuite", beat: 6, scene: "barrage", tag: "1933 · dinitrophénol", sujet: "le découplage : membrane perméable aux H⁺",
  set: BR({ ...BARRAGE_REF, ti: TI_BARRAGE, su: SU_BARRAGE }),
  text: ["La mitochondrie entière, en marche.",
    "1933 : un médicament amaigrissant, le [[dinitrophenol|dinitrophénol]], fait repasser les H⁺ à travers la membrane interne.",
    "Ils reviennent dans la matrice sans passer par l’ATP synthase.",
    { t: "Que deviennent la consommation d’O₂ et la production d’ATP ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { fuite: 1 }, d: 800 }, { p: { H: 0.25, syn: 0.2, stock: 0.4 }, d: 1500 }],
    ...BET([
    ["O₂ consommé ; ATP en forte baisse", "C’est ce qui arrive. Regarde l’O₂ : il arrive toujours, les électrons tombent toujours. Mais les H⁺ repassent par la fuite, et la turbine ralentit.", 1],
    ["O₂ non consommé ; ATP arrêté", "La chaîne ne s’arrête pas : rien ne bloque les électrons, et l’O₂ arrive toujours. Seul le retour des H⁺ change de chemin : l’ATP baisse."],
    ["O₂ consommé ; ATP en hausse", "L’O₂ est bien consommé, mais l’ATP baisse : les H⁺ qui passent par la fuite ne font pas tourner la turbine."]]),
    apres: { html: "La chaîne tourne, l’ATP manque." } } },
{ cle: "chaleur", beat: 6, scene: "barrage", sujet: "où passe l’énergie de la chute des électrons quand la membrane fuit",
  text: ["La chaîne tourne, l’ATP manque.", { t: "Où passe l’énergie de la chute des électrons ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chal: 1 }, d: 600 }], apres: { html: "Une membrane qui laisse repasser les H⁺ chauffe sans faire d’ATP. Tu retrouveras cette idée au bac." }, ...VF([
    ["dans la chaleur, au passage des H⁺ par la fuite", true, "Oui : le gradient se dissipe par la fuite, et son énergie part en chaleur."],
    ["dans l’eau, formée au bout de la chaîne", false, "Tu as cru l’énergie gardée dans l’eau. L’eau se forme avec ou sans fuite : elle n’explique pas pourquoi l’ATP manque.", "L’eau se forme avec ou sans fuite : peut-elle expliquer ce qui change ?"],
    ["nulle part, elle est détruite", false, "Tu as cru l’énergie détruite. Une énergie ne disparaît pas : elle change de forme.", "Une énergie peut-elle disparaître, ou seulement changer de forme ?"]]) } },
{ cle: "pari-cyanure", beat: 6, scene: "barrage", sujet: "le blocage du complexe IV : O₂ et ATP",
  set: BR({ ...BARRAGE_REF, ti: TI_BARRAGE, su: SU_BARRAGE }),
  text: ["On referme la fuite.", "Le cyanure se fixe sur le complexe IV, le dernier de la chaîne.", { t: "Que deviennent la consommation d’O₂ et l’ATP de la cellule ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { cn: 1, pomp: 0 }, d: 900 }, { p: { H: 0 }, d: 1500 }, { p: { syn: 0, stock: 0, ph: 0 }, d: 1500 }],
    apres: { html: "L’ATP n’est pas une réserve : chaque molécule est refaite 1 000 à 1 500 fois par jour. Fiche : [[atp|ATP]]." },
    ...BET([
    ["O₂ non consommé ; ATP de la cellule vite épuisé", "Tu avais vu juste : sans le complexe IV, les électrons ne passent plus, l’O₂ n’est plus consommé et l’ATP de la cellule s’épuise vite.", 1],
    ["O₂ non consommé ; ATP de la cellule qui tient longtemps", "L’O₂ n’est plus consommé, mais l’ATP ne tient pas : il n’est pas une réserve, il est refait sans cesse."],
    ["O₂ consommé plus vite ; ATP de la cellule maintenu", "Les électrons s’arrêtent au complexe IV : l’O₂ n’est pas consommé plus vite, il n’est plus consommé du tout, et l’ATP s’épuise."]]) } },
{ cle: "pari-sans-o2", beat: 6, scene: "barrage", sujet: "la chaîne et la glycolyse quand l’O₂ manque",
  set: BR({ ...BARRAGE_REF, ti: TI_BARRAGE, su: SU_BARRAGE }),
  text: ["On retire le cyanure, puis on coupe l’arrivée d’O₂.", "Ici, seule la chaîne refait les R.", { t: "Que deviennent la chaîne et la glycolyse ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { o2: 0, e: 0, pomp: 0 }, d: 900 }, { p: { H: 0.3, syn: 0.2, r: 0, ph: 0, stock: 0 }, d: 2200 }, { p: { gly: 0 }, d: 300 }],
    apres: { html: "<b>Sans O₂, la chaîne ne refait plus les R : ici, la glycolyse s’arrête aussi.</b> Pourtant, la levure du bioréacteur continuait sans O₂. Comment ? La suite répond." },
    ...BET([
    ["la chaîne s’arrête ; la glycolyse s’arrête, faute de R", "Tu avais vu juste : sans O₂, la chaîne ne refait plus les R, et ici la glycolyse s’arrête faute de R.", 1],
    ["la chaîne s’arrête ; la glycolyse continue sans limite", "La glycolyse a besoin de R, qu’elle transforme en RH₂. Sans O₂, la chaîne ne refait plus de R, et rien d’autre ne les refait ici : la glycolyse s’arrête."],
    ["la chaîne continue, avec l’oxygène du glucose ; la glycolyse aussi", "Cet oxygène est lié dans la molécule : il ne remplace pas le dioxygène. La chaîne s’arrête, et la glycolyse avec elle."]]) } },

/* ===== 7. le compte des ATP ===== */
{ cle: "bilan-34", beat: 7, scene: "table", set: TB({ T: "b34", rv: 0 }), sujet: "l’ATP formé grâce à la chaîne respiratoire",
  text: ["Il reste à compter l’ATP formé grâce à la chaîne (phosphorylation oxydative).", { t: "Combien d’ATP forme-t-on grâce à la chaîne, pour un glucose ?", fort: true }],
  deriv: [
    { tex: `\\text{RH}_2 : ${R1.g.rh2} + ${R1.m.decarb.nadh} + ${R1.m.cycle.nadh + R1.m.cycle.fadh} = ${R1.rh2}`, alt: `RH₂ : ${R1.g.rh2} + ${R1.m.decarb.nadh} + ${R1.m.cycle.nadh + R1.m.cycle.fadh} = ${R1.rh2}`, r: `glycolyse, décarboxylation oxydative, cycle : ${R1.rh2} RH₂, soit ${R1.nadh} ${NADH} et ${R1.fadh} FADH₂`, p: { rv: 1 } },
    { tex: `1\\ \\text{NADH,H}^+ \\to ${TAUX.NADH}\\ \\text{ATP} \\qquad 1\\ \\text{FADH}_2 \\to ${TAUX.FADH2}\\ \\text{ATP}`, alt: `1 ${NADH} → ${TAUX.NADH} ATP ; 1 FADH₂ → ${TAUX.FADH2} ATP`, r: "le NB des sujets : l’ATP libéré par la réoxydation de chaque coenzyme", p: { rv: 2 } }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 3 }, d: 500 }],
    apres: { tex: [[`${R1.g.atp} + ${R1.m.atp} + ${R1.chaine} = ${R1.atp}\\ \\text{ATP}`, `${R1.g.atp} + ${R1.m.atp} + ${R1.chaine} = ${R1.atp} ATP`]], html: `glycolyse, matrice, phosphorylation oxydative : ${R1.atp} ATP par glucose, avec les taux des sujets. <i>Pour comprendre, pas exigé au bac</i> : FADH₂ entre plus bas dans la chaîne, moins de H⁺ sont pompés, donc moins d’ATP. Fiche : [[fadh2|FADH₂]].` }, ...VF([
    [`${R1.nadh} × ${TAUX.NADH} + ${R1.fadh} × ${TAUX.FADH2} = ${R1.chaine} ATP`, true, `Oui : ${R1.nadh} ${NADH} à ${TAUX.NADH} ATP et ${R1.fadh} FADH₂ à ${TAUX.FADH2} ATP font ${R1.nadh * TAUX.NADH} + ${R1.fadh * TAUX.FADH2} = ${R1.chaine} ATP.`],
    [`${R1.rh2} × ${TAUX.NADH} = ${R1.rh2 * TAUX.NADH} ATP`, false, `Tu as compté le FADH₂ comme un ${NADH}. Les deux n’ont pas le même taux : ${TAUX.FADH2} ATP par FADH₂, ${TAUX.NADH} par ${NADH}.`, "Le NB donne un taux par coenzyme : sont-ils égaux ?"],
    [`${R1.rh2} × 1 = ${R1.rh2} ATP`, false, `Tu as compté chaque coenzyme comme un ATP. Un RH₂ n’est pas de l’ATP : sa réoxydation en libère ${TAUX.NADH} ou ${TAUX.FADH2}.`, "Que libère la réoxydation d’un coenzyme, selon le NB ?"]]) } },

/* ===== 8. sans dioxygène ===== */
{ cle: "fermentation-role", beat: 8, scene: "niveaux", sujet: "le rôle de la fermentation",
  set: NV({ jeu: "ferm", top: 1, bot: 1, r: 0, leg: "", ti: "Sans O₂", su: "niveaux d’énergie, non à l’échelle" }),
  text: ["Sans O₂, la cellule cède les électrons de ses RH₂ à une molécule issue du pyruvate.", { t: "À quoi cela lui sert-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 0.5 }, d: 1600 }, { p: { leg: "petite chute : aucune pompe, cette étape ne fait pas d’ATP" }, d: 300 }], ...VF([
    ["à refaire des R pour la glycolyse", true, "Oui : en cédant ses électrons, RH₂ redevient R, et la glycolyse peut repartir. Cette petite chute n’est pas une pompe : elle ne forme pas d’ATP."],
    ["à fabriquer des ATP en plus", false, "Tu as cru que la fermentation produit de l’ATP en plus. Cette étape ne pompe aucun H⁺ : l’ATP vient de la glycolyse seule.", "Cette petite chute pompe-t-elle des H⁺ ?"],
    ["à éliminer le pyruvate, un déchet toxique", false, "Tu as pris le pyruvate pour un déchet. C’est un produit de la glycolyse ; ce qui manque quand la jauge est vide, ce sont les R.", "Que manque-t-il à la glycolyse quand la jauge R est vide ?"]]) } },
{ cle: "alcoolique", beat: 8, scene: "table", set: TB({ T: "ferm1", rv: 0 }), sujet: "la fermentation alcoolique",
  text: ["Chez la levure, sans O₂, un pyruvate devient un éthanol.", { t: "Où va le troisième carbone ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 600 }],
    apres: { tex: [["\\text{CH}_3\\text{COCOOH} \\to \\text{CH}_3\\text{CHO} + \\text{CO}_2", "CH₃COCOOH → CH₃CHO + CO₂"], ["\\text{CH}_3\\text{CHO} + \\text{RH}_2 \\to \\text{CH}_3\\text{CH}_2\\text{OH} + \\text{R}", "CH₃CHO + RH₂ → CH₃CH₂OH + R"]], html: "Tout se passe dans le hyaloplasme. Fiche : [[ethanal|éthanal]]." }, ...VF([
    ["dans un CO₂ rejeté", true, "Oui : le pyruvate (3 C) devient un éthanol (2 C) et un CO₂ (1 C) : 3 = 2 + 1."],
    ["dans un RH₂ réduit", false, "Tu as cru RH₂ porteur de carbone. RH₂ transporte de l’hydrogène et des électrons, pas du carbone.", "Que transporte RH₂, selon sa légende ?"],
    ["dans un acide lactique", false, "Tu as confondu fermentation alcoolique et lactique. Chez la levure, un carbone s’en va ; l’acide lactique garde ses 3 C.", "L’acide lactique se forme-t-il chez la levure, ou chez d’autres cellules ?"]]) } },
{ cle: "lactique", beat: 8, scene: "table", set: TB({ T: "ferm2", rv: 0 }), sujet: "la fermentation lactique",
  text: ["Ces bactéries cèdent les électrons de leurs RH₂ au pyruvate lui-même : il devient acide lactique.", { t: "Combien de CO₂ par pyruvate ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 700 }],
    apres: { tex: [["\\text{CH}_3\\text{COCOOH} + \\text{RH}_2 \\to \\text{CH}_3\\text{CHOHCOOH} + \\text{R}", "CH₃COCOOH + RH₂ → CH₃CHOHCOOH + R"]], html: "Des cellules humaines, les cellules musculaires, la pratiquent aussi. Fiches : [[fermentation-lactique|fermentation lactique]], [[ldh|LDH]]." }, ...VF([
    ["aucun CO₂ : les trois carbones restent dans le lactate", true, "Oui : le pyruvate (CH₃COCOOH) et l’acide lactique (CH₃CHOHCOOH) ont 3 carbones chacun : aucun CO₂ n’est libéré."],
    ["un CO₂ : comme chez la levure", false, "Tu as appliqué la fermentation alcoolique. Ici, le pyruvate garde ses 3 C dans le lactate : aucun carbone ne part.", "Compte les carbones du pyruvate et de l’acide lactique : combien en manque-t-il ?"],
    ["trois CO₂ : le pyruvate est oxydé en entier", false, "Tu as confondu fermentation et respiration. Oxyder le pyruvate en entier donnerait 3 CO₂ ; ici il est seulement réduit.", "Le pyruvate est-il oxydé ici, ou reçoit-il des électrons ?"]]) } },
{ cle: "bilan-2", beat: 8, scene: "table", set: TB({ T: "ferm3", rv: 0 }), sujet: "le bilan en ATP de la fermentation",
  text: ["Glycolyse, puis réduction d’une molécule issue du pyruvate.", { t: "Par glucose, combien d’ATP la fermentation rapporte-t-elle ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 600 }], apres: { html: compHTML() }, ...VF([
    [`${ATPF} ATP : ceux de la glycolyse`, true, `Oui : la réduction ne forme pas d’ATP. Les ${ATPF} ATP sont ceux de la glycolyse, sans dioxygène.`],
    ["0 ATP : sans O₂, plus d’ATP", false, `Tu as cru que sans O₂ il n’y a plus d’ATP. La glycolyse n’a pas besoin d’O₂ : elle forme ${ATPF} ATP.`, "La glycolyse a-t-elle besoin de dioxygène ?"],
    [`${ATPF + G1.rh2} ATP : les ${G1.rh2} RH₂ de la glycolyse comptent aussi`, false, `Tu as compté les RH₂ comme de l’ATP. Un RH₂ n’est pas de l’ATP : sans O₂, les ${G1.rh2} RH₂ servent à refaire les R, ils ne rapportent aucun ATP.`, "Un RH₂ est-il une molécule d’ATP ?"]]) } },

/* ===== 9. retour à Pasteur ===== */
{ cle: "retour-pasteur", beat: 9, scene: "ballons", tag: "1857 · Pasteur", sujet: "pourquoi la levure se multiplie davantage avec de l’air",
  set: BL({ n: 1, air: 1, cp: 0, leg: "", ti: "Les deux flacons de Pasteur", su: "retour à l’énigme" }),
  text: ["Retour à l’énigme du début : plus de levures avec de l’air.", { t: "Même sucre : pourquoi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cp: 1 }, d: 800 }],
    apres: { html: `<b>Les trois questions de l’énigme sont résolues.</b> L’O₂ n’apporte pas d’énergie : il permet de tirer ${RAPPORT} fois plus d’ATP du même glucose.` }, ...VF([
    [`avec l’air, le glucose donne ${ATP} ATP au lieu de ${ATPF}`, true, `Oui : avec l’O₂, la chaîne donne ${ATP} ATP par glucose au lieu de ${ATPF}, soit ${RAPPORT} fois plus d’énergie utilisable pour se multiplier.`],
    [`avec l’air, l’O₂ apporte ${ATP} ATP en plus du glucose`, false, "Tu as pris l’O₂ pour un aliment. L’O₂ est l’accepteur final des électrons : l’énergie vient du glucose, l’O₂ permet de la récupérer.", "D’où viennent les électrons de la chaîne, et que fait l’O₂ ?"],
    [`sans air, le glucose donne 0 ATP : il reste inutilisé`, false, `Tu as ignoré la fermentation. Sans air, la levure tire quand même ${ATPF} ATP du glucose.`, "Qu’a fait la levure sans O₂, dans le bioréacteur fermé ?"]]) } },

/* ===== 10. le rendement (2 860 kJ : valeur des cours marocains, donnée à l'élève comme dans un énoncé) ===== */
{ cle: "rendement-resp", beat: 10, scene: "table", set: TB({ T: "rend1", rv: 0 }), sujet: "le rendement énergétique de la respiration",
  text: ["Le rendement compare l’énergie qui se retrouve dans l’ATP à celle du glucose.", `Donnée : ${ent(GLUCOSE_KJ)} kJ par mole de glucose. Au bac, prends celle de l’énoncé.`, { t: "Quel est le rendement de la respiration ?", fort: true }],
  deriv: [
    { tex: `\\text{1 mol de glucose oxydée libère } ${ent(GLUCOSE_KJ).replace(" ", "\\,")}\\ \\text{kJ}`, alt: `1 mol de glucose oxydée libère ${ent(GLUCOSE_KJ)} kJ`, r: "donnée de l’énoncé" },
    { tex: `\\text{1 mol d’ATP hydrolysée libère } ${String(ATP_KJ).replace(".", "{,}")}\\ \\text{kJ}`, alt: `1 mol d’ATP hydrolysée libère ${fr(ATP_KJ)} kJ`, r: "donnée de l’énoncé" }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 700 }],
    apres: { html: `Dans l’ATP : ${R1.atp} × ${fr(ATP_KJ)} = ${ent(KJ_ATP_RESP)} kJ. Le reste, environ ${fr(R_RESTE)}${NB}%, part en chaleur. Fiche : [[rendement]].` }, ...VF([
    [RR.juste, true, `Oui : ${R1.atp} × ${fr(ATP_KJ)} kJ dans l’ATP, rapportés aux ${ent(GLUCOSE_KJ)} kJ du glucose : ${fr(R_RESP)}${NB}%.`],
    [RR.oubli, false, `Tu as oublié les ${fr(ATP_KJ)} kJ par ATP : ${R1.atp} est un nombre de molécules, pas une énergie.`, `${R1.atp} ATP, c’est des molécules : quelle énergie portent-elles ?`],
    [RR.inverse, false, "Tu as inversé le rapport. Le rendement est l’énergie utile, dans l’ATP, divisée par l’énergie du glucose, jamais l’inverse.", "Un rendement peut-il dépasser 100 % ?"]]) } },
{ cle: "rendement-ferm", beat: 10, scene: "table", set: TB({ T: "rend2", rv: 0 }), sujet: "le rendement énergétique de la fermentation",
  text: [`Même calcul pour la fermentation : ${ATPF} ATP par glucose.`, { t: "Quel est son rendement ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 700 }], apres: { html: `${fr(R_RESP)}${NB}% contre ${fr(R_FERM)}${NB}%.` }, ...VF([
    [RF.juste, true, `Oui : ${F1.atp} × ${fr(ATP_KJ)} kJ dans l’ATP, rapportés aux ${ent(GLUCOSE_KJ)} kJ du glucose : ${fr(R_FERM)}${NB}%.`],
    [RF.ref, false, "Tu as pris la respiration pour référence. Le rendement se rapporte toujours à l’énergie du glucose, pas à celle de l’autre voie.", "À quoi rapporte-t-on l’énergie de l’ATP dans un rendement ?"],
    [RF.cent, false, "Tu as oublié de multiplier par 100 : un rendement s’écrit en pourcentage.", "Le résultat est-il écrit en pourcentage ?"]]) } },
{ cle: "ou-energie", beat: 10, scene: "table", set: TB({ T: "rend3", rv: 0 }), sujet: "où reste l’énergie de la fermentation",
  text: [`Fermentation : ${fr(R_FERM)}${NB}% de l’énergie du glucose dans l’ATP.`, { t: "Où est l’essentiel du reste ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une oxydation incomplète : les déchets organiques gardent l’énergie. Le CO₂ et l’eau n’en contiennent plus." }, ...VF([
    ["dans l’éthanol ou le lactate, riches en énergie", true, "Oui : l’éthanol et le lactate sont des molécules organiques, encore riches en énergie : l’oxydation du glucose est incomplète."],
    ["en chaleur, comme pour la respiration", false, "Tu as appliqué ce qui est vrai de la respiration. Ici l’essentiel n’est pas perdu en chaleur : il reste dans les produits.", "Quels produits la fermentation laisse-t-elle, à la différence de la respiration ?"],
    ["dans le CO₂ rejeté, riche en énergie", false, "Tu as cru le CO₂ riche en énergie. Le CO₂ est le produit d’une oxydation complète : il n’en garde presque plus.", "Le CO₂ est-il le produit d’une oxydation complète ou incomplète ?"]]) } },

/* ===== 11. le schéma de synthèse ===== */
{ cle: "synthese", beat: 11, scene: "schema", set: SC({ jeu: "synthese", pl: [], lk: [], at: {}, cur: 0, ti: "Une cellule et sa mitochondrie", su: "sans noms : à toi de construire" }), ctl: "synthese", need: () => S.sy.done, needLabel: "Termine le schéma", sujet: "le schéma de synthèse du bilan énergétique",
  text: ["Voici une cellule et sa mitochondrie, sans nom.", { t: "Place les huit blocs, relie-les, puis écris l’ATP de chaque voie.", fort: true }] },

/* ===== 12. au bac ===== */
{ cle: "bac-doc", beat: 12, scene: "bac", sujet: "le premier geste sur un document de bilan (SVT 2024 N)",
  set: BC({ jeu: "s24", mit: 0, cp: [], n: 0, ti: "Document 1, d’après NS 32F 2024", su: "le document du sujet" }),
  text: [`SVT, filière SVT, 2024, session normale, exercice 1, question 1 (0,75 pt). Sujet antérieur au cadre 2025 : aujourd’hui, l’énergie est soit en Partie I, soit en Partie II.`,
    "« En vous basant sur le document 1, déterminez les produits de dégradation du glucose au niveau de l’hyaloplasme, puis calculez le bilan énergétique (le nombre de molécules d’ATP) de l’oxydation complète des deux molécules de pyruvate au niveau de la mitochondrie. »",
    { t: "Premier geste ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { mit: 1 }, d: 600 }], apres: { html: "Un bilan se fait zone par zone : la question distingue le hyaloplasme de la mitochondrie." }, ...VF([
    ["séparer hyaloplasme et mitochondrie", true, "Oui : la question sépare deux lieux. Le hyaloplasme donne les produits de la glycolyse ; seule la mitochondrie entre dans le bilan des deux pyruvates."],
    ["compter hyaloplasme et mitochondrie ensemble, glycolyse comprise", false, "Tu as compté la glycolyse dans le bilan des pyruvates. La question demande la mitochondrie seulement, pour les deux pyruvates.", "Le bilan demandé porte sur quoi : tout le document, ou une partie ?"],
    [`écrire le bilan du cours, ${R1.atp} ATP`, false, `Tu as récité le bilan du cours au lieu de lire le document. Le sujet donne ses propres nombres et ses taux (NB) : le total ne sera pas ${R1.atp}.`, "Le document et le NB donnent-ils déjà tout ce qu’il faut pour calculer ?"]]) } },
{ cle: "bac-q1", beat: 12, scene: "bac", sujet: "le bilan énergétique sur un document (SVT 2024 N)",
  set: BC({ jeu: "s24", mit: 1, cp: [[BAC_Q1.l1, false], [BAC_Q1.l2, true], [BAC_Q1.l3, false]], n: 0, ti: "Document 1, d’après NS 32F 2024", su: "le document du sujet" }),
  text: [`SVT, filière SVT, 2024, session normale (${ANTERIEUR}), exercice 1, question 1 (0,75 pt).`,
    `Le NB du sujet : la réoxydation de 1 (${NADH.replace(",", ", ")}) libère ${TAUX.NADH} ATP ; celle de 1 FADH₂, ${TAUX.FADH2} ATP.`,
    { t: "Ligne 2 de la copie : dans la mitochondrie, pour les deux pyruvates ?", fort: true }],
  deriv: [{ tex: `\\begin{aligned}\\text{hyaloplasme : }&${G1.pyr}\\ \\text{acide pyruvique,}\\\\&${G1.nadh}\\ \\text{(NADH, H}^+\\text{), }${G1.atp}\\ \\text{ATP}\\end{aligned}`, alt: BAC_Q1.l1, r: "première ligne du corrigé, 0,25 pt", p: { n: 1 } }],
  pari: { label: "Réponds", reveal: [{ p: { n: 2 }, d: 600 }, { p: { n: 3 }, d: 600 }],
    apres: { html: `Puis le calcul, avec le NB : (${M1.nadh} × ${TAUX.NADH}) + (${M1.fadh} × ${TAUX.FADH2}) + ${M1.atp} = ${BAC_Q1.total} ATP. Corrigé NR 32F : « Les molécules énergétiques issues de l’oxydation complète de deux molécules d’acide pyruvique au niveau de la mitochondrie sont : ${M1.nadh} (NADH, H⁺) ; ${M1.fadh}FADH₂ ; ${M1.atp}ATP Donc le bilan est (${M1.nadh}x${TAUX.NADH}) + (${M1.fadh}x${TAUX.FADH2}) +${M1.atp}=${BAC_Q1.total} ATP » (0,5 pt).` }, ...VF([
    [`${M1.nadh} (NADH, H⁺) ; ${M1.fadh} FADH₂ ; ${M1.atp} ATP`, true, `Oui : ${M1.decarb.nadh} (NADH, H⁺) de la décarboxylation des deux pyruvates, puis ${M1.cycle.nadh} du cycle ; ${M1.fadh} FADH₂ et ${M1.atp} ATP du cycle.`],
    [`${M1.cycle.nadh} (NADH, H⁺) ; ${M1.fadh} FADH₂ ; ${M1.atp} ATP`, false, "Tu as pris le cycle seul. Chaque pyruvate libère déjà un (NADH, H⁺) en devenant acétyl-CoA.", "Regarde le document entre les pyruvates et l’acétyl-CoA : que s’y forme-t-il ?"],
    [`${M1.nadh + G1.nadh} (NADH, H⁺) ; ${M1.fadh} FADH₂ ; ${M1.atp + G1.atp} ATP`, false, "Tu as compté le hyaloplasme. La question porte sur les deux pyruvates, dans la mitochondrie seulement.", `Les ${G1.nadh} (NADH, H⁺) et les ${G1.atp} ATP de la première ligne : où sont-ils produits ?`]]) } },
{ cle: "bac-q3", beat: 12, scene: "bac", sujet: "expliquer l’effet d’un inhibiteur par une chaîne (SVT 2024 N)",
  set: BC({ jeu: "s24", mit: 0, cp: [], n: 0, ti: "Document 1, d’après NS 32F 2024", su: "le document du sujet" }),
  text: ["Même exercice, question 3 (1,25 pt). « A partir du document 4, comparez l’activité de l’enzyme Hexokinase en présence et en absence du 2‑désoxy‑glucose, et en vous basant sur les données précédentes expliquez l’utilisation de la molécule 2‑DG dans le traitement du cancer, puis vérifiez l’hypothèse déjà proposée. »",
    "Document 4 : activité de l’[[hexokinase]], 1.1 UA sans 2‑DG, 0.37 UA avec 2‑DG.", { t: "La chaîne d’explication ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cp: [["2-DG → hexokinase inhibée → peu d’acide pyruvique → peu d’ATP → moins de divisions", true]], n: 1 }, d: 600 }],
    apres: { html: "Corrigé NR 32F, explication : « Traitement par 2-DG → Inhibition de l’enzyme Hexokinase → Faible transformation du glucose en Glucose-P → Faible quantité de l’acide pyruvique au niveau mitochondrial → Faible synthèse d’ATP → Réduction du nombre des divisions cellulaires → Régression du cancer » (0,75 pt). Puis la comparaison (0,25 pt) et la vérification de l’hypothèse (0,25 pt)." }, ...VF([
    ["2-DG → hexokinase inhibée → peu d’acide pyruvique → peu d’ATP → moins de divisions", true, "Oui : l’hexokinase inhibée transforme peu de glucose, d’où peu d’acide pyruvique, peu d’ATP et moins de divisions."],
    ["2-DG → chaîne inhibée → peu de RH₂ réoxydés → peu d’ATP → moins de divisions", false, "Tu as visé la chaîne respiratoire. Le 2-DG agit sur l’hexokinase, une enzyme du hyaloplasme, au tout début de la glycolyse.", "Quelle enzyme le document 4 mesure-t-il, et où agit-elle ?"],
    ["2-DG → hexokinase inhibée → fermentation accrue → autant d’ATP → autant de divisions", false, `Tu as supposé que l’ATP reste identique. Moins de glucose transformé, c’est moins d’ATP : la fermentation ne rapporte que ${ATPF} ATP contre ${ATP}.`, "Si moins de glucose est transformé, l’ATP peut-il rester identique ?"]]) } },
{ cle: "bac-2", beat: 12, scene: "bac", sujet: "déduire l’effet de l’UCP sur la chaleur (SVT 2024 N, filière PC)",
  set: BC({ jeu: "p24", doc: 3, mit: 0, cp: [], n: 0, ti: "Document 3, d’après NS 34F 2024", su: "la température du corps traduit la chaleur libérée" }),
  text: [`SVT, filière PC, 2024, session normale (${ANTERIEUR}), exercice 1. Souris WT et Cox6A, régime riche en graisses.`,
    "L’UCP est dans la membrane interne : elle « agit comme un canal responsable de l’augmentation de la perméabilité de cette membrane aux protons H⁺ ».",
    "Question 2 (1 pt) : dégager les différences observées, puis déduire l’effet de la quantité de l’UCP sur la chaleur.",
    { t: "Q2 : la déduction ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cp: [[QCOPIE.q2, true]], n: 1 }, d: 600 }],
    apres: { html: `Corrigé NR 34F : « la température corporelle des souris Cox6A est supérieure (${DOC3.temp.cox}°C) à celle des souris WT(${DOC3.temp.wt}°C) » (0.25pt) ; « la quantité de la protéine UCP chez les souris Cox6A est supérieure (${DOC3.ucp.cox}UA) à celle des souris WT (${DOC3.ucp.wt}UA) » (0.25pt) ; déduction : « Chez les souris Cox6A, la quantité élevée de la protéine UCP entraîne une libération importante de la chaleur » (0.5pt).` }, ...VF([
    ["chez Cox6A, plus d’UCP libère plus de chaleur", true, "Oui : plus d’UCP, un canal à H⁺ dans la membrane interne, et une température plus élevée : la quantité d’UCP entraîne une libération importante de chaleur."],
    ["chez Cox6A, l’UCP fait plus d’ATP, donc de la chaleur", false, "Tu as cru qu’un découpleur fait plus d’ATP. L’UCP laisse passer les H⁺ sans passer par l’ATP synthase : la chaleur s’ajoute, l’ATP n’augmente pas.", "Les H⁺ qui passent par l’UCP font-ils tourner l’ATP synthase ?"],
    ["chez Cox6A, l’UCP consomme l’O₂ et libère de la chaleur", false, "Tu as pris l’UCP pour un complexe de la chaîne. L’UCP est un canal à H⁺ : elle ne consomme pas d’O₂ elle-même.", "Dans la chaîne, quel complexe consomme l’O₂ ? L’UCP en fait-elle partie ?"]]) } },
{ cle: "bac-2-q3", beat: 12, scene: "bac", sujet: "expliquer le rôle de l’UCP par une chaîne (SVT 2024 N, filière PC)",
  set: BC({ jeu: "p24", doc: 4, cp: [[QCOPIE.q2, true]], n: 1, ti: "Document 4, d’après NS 34F 2024", su: "la membrane interne et la protéine UCP" }),
  text: ["Question 3 (2 pts) : expliquer la relation entre l’activité de l’UCP, le fonctionnement de la chaîne respiratoire et la protection contre l’obésité.",
    "Document 2 : l’activité du complexe IV est de 0.5 UA chez Cox6A, de 4 UA chez WT. L’UCP est plus active quand le complexe IV l’est moins.",
    { t: "Q3 : la chaîne d’explication ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cp: [[QCOPIE.q2, true], [QCOPIE.q3, true]], n: 2 }, d: 700 }],
    apres: { html: "Corrigé NR 34F, explication : « Diminution de l’activité enzymatique du complexe IV chez les souris Cox6A→ Augmentation de l’activité de l’UCP → Retour (Important) des protons H⁺ vers la matrice à travers la protéine UCP → Dissipation du gradient de protons H⁺ sous forme de chaleur → Augmentation des dépenses énergétiques → Perte de poids (Protection contre l’obésité) » (1.5pt), puis la vérification de l’hypothèse (0.5pt)." }, ...VF([
    ["complexe IV moins actif → UCP plus active → H⁺ revenus par l’UCP → gradient dissipé en chaleur → perte de poids", true, "Oui : les H⁺ pompés reviennent par l’UCP, le gradient se dissipe en chaleur, les dépenses énergétiques augmentent."],
    ["complexe IV moins actif → UCP plus active → H⁺ revenus par l’ATP synthase → plus d’ATP → perte de poids", false, "Tu as cru qu’un découpleur fait de l’ATP. Les H⁺ qui reviennent par l’UCP ne passent pas par l’ATP synthase : le gradient se dissipe en chaleur.", "Par où reviennent les H⁺ quand l’UCP est active ?"],
    ["complexe IV moins actif → UCP plus active → H⁺ pompés vers l’espace → gradient renforcé → perte de poids", false, "Tu as inversé le sens des H⁺. L’UCP les laisse revenir vers la matrice ; elle ne les pompe pas, et le gradient diminue.", "Dans quel sens l’UCP laisse-t-elle passer les H⁺, par rapport aux pompes ?"]]) } },
{ cle: "bac-p1-sens", beat: 12, scene: "bac", sujet: "le sens des H⁺ dans la mitochondrie (SVT 2024 R, Partie I)",
  set: BC({ jeu: "p1", cp: [], n: 0, ti: "Partie I, d’après RS 34F 2024", su: "session de rattrapage, filière PC" }),
  text: [`SVT, filière PC, 2024, rattrapage (${ANTERIEUR}), Partie I, question 2 : la restitution des connaissances.`, { t: "Quel est le sens des H⁺, en a et en b ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cp: [["a. de la matrice vers l’espace intermembranaire (0.25)", true], ["b. de l’espace intermembranaire vers la matrice (0.25)", true]], n: 2 }, d: 700 }],
    apres: { html: "Corrigé RR 34F : « a. du fonctionnement de la chaîne respiratoire : de la matrice vers l’espace intermembranaire » (0.25) ; « b. du fonctionnement de la sphère pédonculée : de l’espace intermembranaire vers la matrice » (0.25)." }, ...VF([
    ["a : de la matrice vers l’espace intermembranaire ; b : de l’espace intermembranaire vers la matrice", true, "Oui : la chaîne pompe les H⁺ de la matrice vers l’espace ; la sphère pédonculée les laisse revenir, de l’espace vers la matrice."],
    ["a : de l’espace intermembranaire vers la matrice ; b : de la matrice vers l’espace intermembranaire", false, "Tu as inversé les deux sens. Les pompes de la chaîne chassent les H⁺ hors de la matrice ; le retour se fait par la sphère.", "Dans quel compartiment les H⁺ s’accumulent-ils quand la chaîne tourne ?"],
    ["a : de la matrice vers l’espace intermembranaire ; b : de la matrice vers l’espace intermembranaire", false, "Tu as pris la sphère pédonculée pour une pompe. Elle laisse revenir les H⁺ vers la matrice, et c’est ce retour qui fait l’ATP.", "La sphère pédonculée est-elle une pompe, ou une turbine ?"]]) } },
{ cle: "bac-redige", beat: 12, scene: "table", set: TB({ T: "narp", rv: 0 }), sujet: "expliquer le lactate et le pyruvate d’un malade",
  text: [`SVT, filière PC, 2023, session normale (${ANTERIEUR}), exercice 1. Le syndrome NARP donne une acidose et une fatigue musculaire.`,
    "Question 1.b : « Expliquer la valeur de la concentration du pyruvate et celle du lactate, observées chez l’individu malade. (1.25 pt) »",
    { t: "À toi de rédiger. Pars du document, puis enchaîne les causes jusqu’au lactate.", fort: true }],
  redige: { sur: 1.25, consigne: "Prends une feuille et écris ton explication. Ensuite, on compare avec le corrigé.",
    indices: ["Compare les deux colonnes : dans la cellule, une seule propriété change. Pars d’elle.", "Le pyruvate a deux destins : l’oxydation dans la mitochondrie, ou la fermentation dans le hyaloplasme."],
    lignes: [
      { t: "J’ai écrit que l’activité mitochondriale est faible chez le malade.", p: 0.25 },
      { t: "J’ai écrit que les mitochondries oxydent donc peu de pyruvate.", p: 0.25 },
      { t: "J’en ai tiré que le pyruvate s’accumule : 0,12 au lieu de 0,08 mmol/L.", p: 0.25 },
      { t: "J’ai écrit que la fermentation lactique est alors activée.", p: 0.25 },
      { t: "J’ai conclu que le lactate augmente : 2,2 au lieu de 1 mmol/L.", p: 0.25 }],
    note: "Le partage des points est celui du corrigé officiel. Une autre formulation juste compte, et les valeurs ne sont pas exigées : ce qui est noté, c’est l’enchaînement des causes.",
    p: { rv: 1 } } },

/* ===== 13. et le muscle ? ===== */
{ cle: "vers-muscle", beat: 13, scene: "end", set: { n: 0, pont: 1 },
  text: ["Une fibre musculaire qui se contracte consomme de l’ATP sans arrêt.", "Comment le refait-elle, et lequel des deux chemins de cette leçon prend-elle selon l’effort ? C’est la leçon suivante."] },

/* ===== 14. bilan ===== */
{ cle: "fin", beat: 14, scene: "end", set: { n: 0, pont: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: ["Fin de la leçon « Respiration cellulaire et fermentation »."], html: () => finHTML() },
];

/* ---------- les parties ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Mesurer les échanges", court: "ExAO" },
  { name: "Le glucose coupé en deux", court: "Glucose" }, { name: "Dans la mitochondrie", court: "Mito" }, { name: "Où vont les électrons", court: "Barrage" },
  { name: "Percer, bloquer, priver", court: "Paris" }, { name: "Le compte des ATP", court: "Compte" }, { name: "Sans dioxygène", court: "Sans O₂" },
  { name: "Retour à Pasteur", court: "Retour" }, { name: "Le rendement", court: "Rendement" }, { name: "Le schéma de synthèse", court: "Synthèse" },
  { name: "Au bac", court: "Bac" }, { name: "Et le muscle ?", court: "Suite" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  "respiration-cellulaire": { t: "respiration cellulaire", d: "L’ensemble des réactions qui, en présence de dioxygène, dégradent entièrement une molécule organique comme le glucose en CO₂ et en eau, et libèrent l’énergie qu’elle contenait. Elle se fait dans le hyaloplasme, puis dans la mitochondrie." },
  fermentation: { t: "fermentation", d: "La dégradation incomplète d’une molécule organique comme le glucose, sans dioxygène. Elle se fait dans le hyaloplasme et rapporte peu d’ATP. Elle est alcoolique (éthanol et CO₂) ou lactique (acide lactique)." },
  glycolyse: { t: "glycolyse", d: "La première étape, dans le hyaloplasme : un glucose à 6 carbones est dégradé en deux pyruvates. Elle forme 2 ATP nets et 2 RH₂, sans dioxygène." },
  hyaloplasme: { t: "hyaloplasme", d: "Le liquide de la cellule qui entoure les organites, et où se déroulent la glycolyse et la fermentation. On dit aussi cytoplasme fondamental." },
  matrice: { t: "matrice", d: "Le compartiment central de la mitochondrie, entouré par la membrane interne. Elle contient les enzymes du cycle de Krebs." },
  "cycle-de-krebs": { t: "cycle de Krebs", d: "Une suite de réactions de la matrice qui dégrade l’acétyl-CoA en CO₂. Par tour, il forme 3 NADH,H⁺, 1 FADH₂ et 1 ATP. Les acides organiques du cycle sont régénérés à chaque tour." },
  rh2: { t: "RH₂", d: "Le nom général des coenzymes réduits, des transporteurs d’hydrogène. Il désigne NADH,H⁺ ou FADH₂. En cédant ses électrons, RH₂ redevient R. Dès qu’on compte l’ATP, on distingue les deux : la réoxydation de NADH,H⁺ libère 3 ATP, celle de FADH₂ en libère 2." },
  "accepteur-final": { t: "accepteur final", d: "La molécule qui reçoit les électrons au bout de la chaîne respiratoire : le dioxygène. Il est réduit en eau : ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O." },
  "chaine-respiratoire": { t: "chaîne respiratoire", d: "Une définition acceptée au bac (corrigé de la session normale 2024, filière SVT) : un ensemble de transporteurs d’électrons au niveau de la membrane mitochondriale interne, responsables des réactions d’oxydoréduction." },
  gradient: { t: "gradient de H⁺", d: "Une différence de concentration en H⁺ de part et d’autre de la membrane interne : plus de H⁺ dans l’espace intermembranaire, moins dans la matrice. Son énergie sert à fabriquer l’ATP." },
  atp: { t: "ATP", d: "La molécule qui fournit l’énergie utilisable par la cellule. Elle n’est pas une réserve : chaque molécule est refaite 1 000 à 1 500 fois par jour." },
  fadh2: { t: "FADH₂", d: "Un coenzyme réduit, l’une des deux formes de RH₂. Sa réoxydation libère 2 ATP, contre 3 pour NADH,H⁺ (NB des sujets)." },
  ethanal: { t: "éthanal", d: "Une molécule à deux carbones, CH₃CHO, formée dans la fermentation alcoolique quand le pyruvate perd un CO₂. Elle reçoit les électrons de RH₂ et devient l’éthanol." },
  "fermentation-lactique": { t: "fermentation lactique", d: "Une définition acceptée au bac (corrigé de la session de rattrapage 2024, filière PC) : dégradation incomplète du glucose dans le hyaloplasme en absence du dioxygène (en anaérobiose) avec production de l’acide lactique et d’une faible quantité d’énergie." },
  ldh: { t: "LDH", d: "Lactate déshydrogénase, l’enzyme qui catalyse la production d’acide lactique à partir du pyruvate. Dans un document, sa présence repère la fermentation lactique." },
  rendement: { t: "rendement", d: "Le rapport de l’énergie utile, ici celle qui se retrouve dans l’ATP, à l’énergie libérée par l’oxydation du glucose, en pourcentage." },
  "espace-intermembranaire": { t: "espace intermembranaire", d: "L’espace étroit entre la membrane externe et la membrane interne de la mitochondrie. Les sujets l’écrivent « espace intermembranaire » ou « espace inter-membranaire » : c’est le même." },
  "sphere-pedonculee": { t: "sphère pédonculée", d: "Une particule en forme de sphère portée par une tige, fixée à la membrane interne de la mitochondrie. C’est l’ATP synthase : le retour des H⁺ par elle forme l’ATP." },
  "citrate-synthase": { t: "citrate synthase", d: "Une enzyme du cycle de Krebs, que les documents des sujets utilisent comme repère de ce cycle." },
  mdh: { t: "MDH", d: "La malate déshydrogénase, une enzyme du cycle de Krebs, que les documents des sujets utilisent comme repère de ce cycle." },
  sdh: { t: "SDH", d: "La succinate déshydrogénase, une enzyme du cycle de Krebs, que les documents des sujets utilisent comme repère de ce cycle." },
  hexokinase: { t: "hexokinase", d: "L’enzyme qui catalyse la transformation du glucose en glucose-phosphate, au début de la glycolyse, dans le hyaloplasme." },
  dinitrophenol: { t: "dinitrophénol", d: "Histoire, hors programme : une molécule qui rend la membrane interne perméable aux H⁺. Utilisée comme médicament amaigrissant dans les années 1930, elle a été interdite à la consommation humaine par une loi de 1938. Au bac, un document la décrit comme « une molécule X »." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
function finHTML() {
  const P = [
    ["exao-glucose", "un témoin oublié", "l’exercice « Lire des courbes d’ExAO »"],
    ["exao-sans-o2", "tout le CO₂ attribué à la respiration", "l’exercice « Lire des courbes d’ExAO »"],
    ["krebs-bilan", "la décarboxylation oubliée, un seul pyruvate", "l’exercice « Compter les ATP »"],
    ["bilan-34", "le FADH₂ compté comme un NADH,H⁺", "l’exercice « Compter les ATP »"],
    ["radio-c14", "une étape placée dans le mauvais compartiment", "les exercices « Où se passe l’étape ? » et « Restituer les connaissances »"],
    ["chute", "l’O₂ pris pour le donneur d’électrons", "l’exercice « Restituer les connaissances »"],
    ["pompes", "le sens des H⁺ inversé", "les exercices « Restituer les connaissances » et « Un inhibiteur, une chaîne d’explication »"],
    ["chaleur", "l’énergie crue détruite quand la membrane fuit", "l’exercice « Un inhibiteur, une chaîne d’explication »"],
    ["bac-2-q3", "un découpleur qui ferait plus d’ATP", "l’exercice « Un inhibiteur, une chaîne d’explication »"],
    ["bilan-2", "« sans O₂, plus d’ATP »", "l’exercice « Compter les ATP »"],
  ];
  const res = P.map(([k]) => ctx.juste(k));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("pasteur") != null) paris.push(r("pasteur") === 0 ? "tu avais vu que l’air fait se multiplier les levures" : "l’effet de l’air sur les levures t’a surpris");
  if (r("pari-fuite") != null) paris.push(r("pari-fuite") === 0 ? "tu avais vu que la chaîne tourne quand la membrane fuit" : "la chaîne qui tourne malgré la fuite t’a surpris");
  if (r("pari-cyanure") != null) paris.push(r("pari-cyanure") === 0 ? "tu avais vu que l’ATP n’est pas une réserve" : "l’ATP qui s’épuise après le cyanure t’a surpris");
  if (r("pari-sans-o2") != null) paris.push(r("pari-sans-o2") === 0 ? "tu avais vu que la glycolyse manque de R sans O₂" : "la glycolyse arrêtée faute de R t’a surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P[i][1]} » : ${P[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const exos = P.map(([, piege, ex]) => `${piege} : ${ex}`);
  const suite = ["la leçon du muscle : comment une fibre refait son ATP, et lequel des deux chemins elle prend selon l’effort", "ce que tu as fait ici couvre les capacités du programme sur la respiration, la fermentation et le bilan énergétique, sauf la partie « muscle » du schéma de synthèse"];
  return ty(`<p class="rf-res">${ligne}</p><a class="lien-exos" href="/pilote/respiration-fermentation/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `${plan ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Piège par piège</div><ol>${exos.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
    + `<div class="next"><div class="pari-k">La suite</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div></details>`);
}

/* ---------- scènes ---------- */
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O);

/* ---------- l'état des manipulations ---------- */
const NOMS = BLOCS.map((b) => b.nom), ORDRE_REP = [3, 0, 5, 2, 4, 1];
const etatTr = () => ({ ech: -1, ok: false, ban: [], n: 0, pts: [], err: 0 });
const etatUl = () => ({ n: 0, ban: REPERES.map(() => []) });
const etatSy = () => ({ n: 0, ban: BLOCS.map(() => []), lk: [], from: null, at: null, done: false, banLk: [], essaisAt: 0 });
S.tr = etatTr(); S.ul = etatUl(); S.sy = etatSy();
const resetS = () => { S.tr = etatTr(); S.ul = etatUl(); S.sy = etatSy(); const c = scenes.courbe; if (c) { c.placed = []; c.prev = null; } };
let minuteur = null;
const flash = (sc, k) => { sc.p.flash = k; sc.render(); clearTimeout(minuteur); minuteur = setTimeout(() => { sc.p.flash = -1; sc.render(); }, 900); };

/* ---------- les contrôles par étape ---------- */
const CTL = {
  // trace : choisir l'échelle verticale, puis placer les cinq points d'un tableau (curseur, ou un toucher sur la figure)
  trace: { html: () => `<div class="ctl"><p class="ctl-q">1. Choisis l’échelle verticale.</p><div class="ctl-rang" id="tr-ech">${ECHELLES.map((e, i) => `<button type="button" class="ctl-btn alt" data-ech="${i}">${e.nom}</button>`).join("")}</div>`
    + `<div id="tr-pl" hidden><p class="ctl-q" id="tr-q"></p><label class="ctl-lab" for="tr-v">O₂ restant : <output id="tr-o"></output> ${UNITE}</label><input type="range" id="tr-v" class="ctl-curseur" min="0" max="${ECHELLES[0].max}" step="5" value="125"><button type="button" class="ctl-btn" id="tr-ok">Placer le point</button></div>`
    + `<p class="ctl-note" id="tr-fb" aria-live="polite"></p></div>`,
    init() {
      const sc = scenes.courbe, T = S.tr, v = $("#tr-v");
      sc.placed = T.pts.slice(); sc.p.ech = T.ok ? 0 : T.ech; sc.p.ligne = T.n >= TAB_O2.length ? 1 : 0; sc.prev = null;
      const apercu = () => { const k = T.n; $("#tr-o").textContent = v.value; sc.prev = k < TAB_O2.length ? { t: TAB_O2[k].t, v: +v.value } : null; sc.render(); };
      const sync = (msg) => {
        root.querySelectorAll("[data-ech]").forEach((b) => { b.disabled = T.ok || T.ban.includes(+b.dataset.ech); });
        $("#tr-pl").hidden = !T.ok;
        const k = T.n;
        $("#tr-q").textContent = k < TAB_O2.length ? `2. Place le point ${k + 1} sur ${TAB_O2.length} : t = ${TAB_O2[k].t} min.` : "Les cinq points sont placés.";
        $("#tr-ok").disabled = k >= TAB_O2.length; v.disabled = k >= TAB_O2.length;
        $("#tr-fb").innerHTML = ty((k >= TAB_O2.length && msg ? `${msg} ` : "") + (k < TAB_O2.length && msg ? msg : k >= TAB_O2.length ? `L’O₂ consommé en ${TAB_O2[TAB_O2.length - 1].t} min : Δ = ${TAB_O2[0].o2} − ${TAB_O2[TAB_O2.length - 1].o2} = ${DELTA_O2} ${UNITE}. Une perte régulière : une droite qui descend, de pente constante.` : T.ok ? "Règle le curseur, ou touche la figure, puis place le point." : "Une échelle se choisit avant de placer les points."));
        apercu();
      };
      root.querySelectorAll("[data-ech]").forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.ech, E_ = ECHELLES[i];
        sc.p.ech = i; sc.render();
        if (E_.id === "ok") { T.ok = true; T.ech = i; sync("Cette échelle convient : les valeurs du tableau tiennent dans le cadre, sans se confondre."); }
        else { T.ban.push(i); sync(E_.retour); }
      }));
      v.addEventListener("input", apercu);
      const svg = root.querySelector("[data-pilote-scene]");
      svg.addEventListener("click", (e) => {
        if (!ctx.etape() || ctx.etape().cle !== "exao-pente" || !T.ok || T.n >= TAB_O2.length) return;
        const q = ctx.svgPt(e), d = sc.donnees(q.x, q.y); if (!d) return;
        v.value = String(Math.max(0, Math.min(ECHELLES[0].max, Math.round(d.v / 5) * 5))); apercu();
      });
      $("#tr-ok").addEventListener("click", () => {
        const k = T.n, cible = TAB_O2[k], val = +v.value, conso = TAB_O2[0].o2 - cible.o2;
        const pose = (msg) => { T.pts.push({ t: cible.t, v: cible.o2 }); T.n++; T.err = 0; sc.placed = T.pts.slice(); if (T.n >= TAB_O2.length) sc.p.ligne = 1; sync(msg); ctx.majNav(); };
        if (Math.abs(val - cible.o2) <= TOL_Y) pose();
        else {
          T.err = (T.err || 0) + 1;
          if (T.err >= 2) { v.value = String(cible.o2); pose(`Le tableau donne ${cible.o2} ${UNITE} pour t = ${cible.t} min : le point est posé là.`); }
          else if (conso !== 0 && Math.abs(val - conso) <= TOL_Y) sync("Tu as tracé l’O₂ consommé : le tableau donne l’O₂ restant. Relis l’intitulé de la colonne.");
          else sync(`Relis la ligne t = ${cible.t} min du tableau : le point est mal placé.`);
        }
      });
      sync();
    } },
  // ultra : nommer les six repères, un par un ; une erreur donne l'indice du repère visé
  ultra: { html: () => `<div class="ctl" id="ulz"><div class="ctl-rang">${ORDRE_REP.map((j) => `<button type="button" class="ctl-btn" data-rep="${j}">${REPERES[j].nom}</button>`).join("")}</div><p class="ctl-note" id="ulfb" aria-live="polite"></p></div>`,
    init() {
      const sc = scenes.schema, T = S.ul;
      const sync = (msg) => {
        const cur = T.n;
        sc.p.lab = REPERES.map((_, i) => i < cur); sc.p.cur = cur < 6 ? cur : -1; sc.render();
        root.querySelectorAll("[data-rep]").forEach((b) => { const j = +b.dataset.rep; b.disabled = cur >= 6 || j < cur || T.ban[cur].includes(j) ? true : false; b.classList.toggle("fait", j < cur); });
        $("#ulfb").innerHTML = ty(msg || (cur >= 6 ? "Les six repères sont nommés. La membrane interne est très riche en protéines : transporteurs d’électrons, ATP synthases. La matrice contient les enzymes du cycle de Krebs et le coenzyme R." : `Repère ${cur + 1} sur 6 : choisis son nom.`));
      };
      root.querySelectorAll("[data-rep]").forEach((b) => b.addEventListener("click", () => {
        const cur = T.n, j = +b.dataset.rep;
        if (cur >= 6) return;
        if (j === cur) { T.n++; sync(); }
        else { T.ban[cur].push(j); flash(sc, cur); sync(REPERES[cur].indice); }
        ctx.majNav();
      }));
      sync();
    } },
  // synthese : placer huit blocs, tracer les liaisons, écrire l'ATP de chaque voie
  synthese: { html: () => `<div class="ctl" id="syz"><p class="ctl-q" id="sy-q"></p><div class="ctl-rang" id="sy-b"></div>`
    + `<form id="sy-at" hidden class="ctl-form">${SYNTH_ATP.map((a) => `<label class="ctl-lab">${a.nom} <input type="number" inputmode="numeric" min="0" max="99" data-at="${a.id}" class="ctl-nombre"> ATP</label>`).join("")}<button type="submit" class="ctl-btn">Vérifier</button></form>`
    + `<p class="ctl-note" id="sy-fb" aria-live="polite"></p></div>`,
    init() {
      const sc = scenes.schema, T = S.sy;
      const ordre = BLOCS.map((b) => b.id), perm = [5, 2, 7, 0, 3, 6, 1, 4];
      const INDICE = { gly: "Cette zone est dans le hyaloplasme, au début : le glucose y est coupé en deux.", pyr: "Au milieu du hyaloplasme : le produit de la glycolyse, que la mitochondrie reçoit.", fer: "Cette zone est dans le hyaloplasme, hors de la mitochondrie : c’est la voie sans O₂.",
        kre: "Cette zone est dans la matrice, au début de la mitochondrie.", rh2: "Dans la mitochondrie, entre les réactions de la matrice et la chaîne.", cha: "Dans la membrane interne, au milieu de la mitochondrie.", syn: "Tout en bas de la mitochondrie, sur la membrane interne.", o2: "Au bout de la chaîne, à côté d’elle." };
      const phase = () => (T.n < 8 ? 1 : T.lk.length < LIENS.length ? 2 : !T.at ? 3 : 4);
      const suivant = () => LIENS.findIndex((_, i) => !T.lk.includes(i));
      const redessine = () => { sc.p.pl = ordre.map((_, i) => i < T.n); sc.p.cur = T.n < 8 ? T.n : phase() === 2 ? ordre.indexOf(LIENS[suivant()][0]) : -1; sc.p.lk = T.lk.slice(); sc.p.at = T.at || {}; sc.render(); };
      const retourLien = (a, b) => {
        if (LIENS.some(([x, y]) => x === b && y === a)) return "Tu as inversé le sens de la flèche : elle va du bloc qui produit vers celui qui utilise.";
        if (b === "gly" || a === "syn") return "Une flèche ne revient pas vers le début : la glycolyse précède tout le reste.";
        if ((a === "kre" && b === "fer") || (a === "fer" && b === "kre")) return "La fermentation et le cycle de Krebs sont deux voies parallèles, qui partent toutes deux du pyruvate.";
        if (a === "fer" || b === "fer") return "La fermentation se fait dans le hyaloplasme, à partir du pyruvate.";
        return "Ces deux blocs ne s’enchaînent pas directement : relis l’ordre des étapes.";
      };
      const sync = (msg) => {
        const ph = phase(), cur = T.n, src = ph === 2 ? LIENS[suivant()][0] : null;
        $("#sy-b").hidden = ph === 3 || ph === 4; $("#sy-at").hidden = ph !== 3;
        const bl = $("#sy-b"); bl.innerHTML = "";
        (ph === 1 ? perm.map((i) => ordre[i]) : ordre).forEach((id) => {
          const j = ordre.indexOf(id), b = document.createElement("button"); b.type = "button"; b.className = "ctl-btn alt"; b.textContent = NOMS[j]; b.dataset.id = id;
          if (ph === 1) b.disabled = ordre.slice(0, cur).includes(id) || T.ban[cur].includes(j);
          else if (ph === 2) b.disabled = id === src || T.banLk.includes(`${src}>${id}`) || LIENS.some(([x, y], i) => x === src && y === id && T.lk.includes(i));
          else b.disabled = true;
          bl.appendChild(b);
        });
        $("#sy-q").textContent = ph === 1 ? `1. Quel bloc va dans la zone en surbrillance ? (${cur + 1} sur 8)` : ph === 2 ? `2. Une flèche part de « ${NOMS[ordre.indexOf(src)]} » : vers quel bloc ? (${T.lk.length} sur ${LIENS.length} flèches)` : ph === 3 ? "3. Écris l’ATP de chaque voie, pour un glucose." : "Le schéma est complet.";
        $("#sy-fb").innerHTML = ty(msg || (ph === 4 ? `Respiration : ${R1.g.atp} + ${R1.m.atp} + ${R1.chaine} = ${R1.atp} ATP ; fermentation : ${F1.atp} ATP. Au bac, tu le dessines à la main : mêmes blocs, mêmes flèches.` : ""));
        redessine();
        bl.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => clic(b.dataset.id)));
      };
      const clic = (id) => {
        const ph = phase();
        if (ph === 1) {
          const j = ordre.indexOf(id), cur = T.n;
          if (id === ordre[cur]) { T.n++; sync(); }
          else { T.ban[cur].push(j); flash(sc, cur); sync(INDICE[ordre[cur]]); }
        } else if (ph === 2) {
          const a = LIENS[suivant()][0], i = LIENS.findIndex(([x, y], k) => x === a && y === id && !T.lk.includes(k));
          if (i >= 0) { T.lk.push(i); sync(); }
          else { T.banLk.push(`${a}>${id}`); sync(retourLien(a, id)); }
        }
        ctx.majNav();
      };
      $("#sy-at").addEventListener("submit", (e) => {
        e.preventDefault();
        const val = {}; let bad = null;
        SYNTH_ATP.forEach((a) => { const x = root.querySelector(`[data-at="${a.id}"]`).value; val[a.id] = x === "" ? null : +x; if (val[a.id] !== a.v && !bad) bad = a; });
        T.essaisAt++;
        if (!bad || T.essaisAt >= 3) { T.at = Object.fromEntries(SYNTH_ATP.map((a) => [a.id, a.v])); T.done = true; sync(bad ? `Les valeurs sont posées : ${SYNTH_ATP.map((a) => `${a.nom} ${a.v}`).join(", ")}. Respiration : ${R1.g.atp} + ${R1.m.atp} + ${R1.chaine} = ${R1.atp} ATP. Au bac, tu le dessines à la main : mêmes blocs, mêmes flèches.` : ""); ctx.majNav(); return; }
        const x = val[bad.id], conseil = bad.id === "gly" && x === G1.atpBrut ? "Tu as oublié l’investissement du début." : bad.id === "syn" && x === R1.rh2 * TAUX.NADH ? "Tu as compté le FADH₂ comme un NADH,H⁺." : bad.id === "syn" && x === R1.rh2 ? "Tu as compté chaque RH₂ comme un ATP." : bad.id === "fer" && x === 0 ? "La glycolyse n’a pas besoin d’O₂ : elle forme de l’ATP même sans lui." : "Reprends le compte étape par étape.";
        $("#sy-fb").innerHTML = ty(`Vérifie la voie « ${bad.nom} ». ${conseil}`);
      });
      if (T.done) $("#sy-at").hidden = true;
      sync();
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  plain: (s) => s.replace(/→/g, " donne ").replace(/\//g, " sur "),
  demonter() { clearTimeout(minuteur); } };
});
}
