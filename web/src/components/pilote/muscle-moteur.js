/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le muscle strié squelettique : contraction et régénération de l’ATP » (SVT 2ᵉ Bac, filières SVT et PC),
 * format v3, suite de la leçon sur la respiration et la fermentation.
 * Plan d’auteur : docs/refonte/specs/muscle.md (il fait foi pour l’ordre, les paris et les leurres) ;
 * règles : docs/refonte/07-regles-du-format.md.
 *
 * Douze parties, 45 étapes : l’énigme (la rigidité), ce qu’il faut savoir, le myogramme, dans la fibre, le
 * sarcomère se raccourcit (la figure-clé : « le sarcomère qui glisse »), le moteur moléculaire, retour à l’énigme,
 * chaleur et consommation, régénérer l’ATP, deux types de fibres, au bac, le bilan.
 * Couvertes : svt-svt 1.2.1 à 1.2.9 et la partie « muscle » de 1.3.1 ; svt-pc 1.2.1 à 1.2.9 et 1.3.1.
 *
 * Les scènes vivent dans muscle-scenes-{a,b,c}.js, les outils et TOUS les nombres dans muscle-outils.js. Aucune
 * valeur affichée n’est tapée à la main : les longueurs de bandes viennent de `sarcomere()`, les courbes de
 * `trace()`, `reserves()` et `recuperation()`, les « + » de `TABLES`.
 *
 * VERROU DES SUJETS (plan, en-tête et §10 q. 1) : aucun sujet ni corrigé n’est transcrit dans docs/sujets/svt/.
 * La partie « Au bac » ne cite donc AUCUN sujet : ses documents et ses consignes sont écrits pour la leçon, dans
 * la forme d’un sujet, et tous ses barèmes sont « indicatifs ». À reprendre une fois les sujets transcrits et relus.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./muscle-autrement";
import {
  fr, REPOS, CONTRACTE, mesureH, FREQS, regime, REGIMES, ATP_GLUCOSE, LEG_SARC, LEG_MYOF, LEG_BILAN, ORDRE, ORDRE_AFFICHE, arretCycle, C_CONTRACTE,
  DLMAX, TYPES_EFFORT, T_PCR, T_EGAL, outilsMu,
} from "./muscle-outils.js";
import { scenesA } from "./muscle-scenes-a";
import { scenesB } from "./muscle-scenes-b";
import { scenesC } from "./muscle-scenes-c";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S, esc } = ctx;
const $ = ctx.$;
const O = outilsMu(ctx);
const { ty } = O;

/* ---------- ce que le script calcule ---------- */
// les longueurs de bandes, lues sur le modèle de sarcomère : relâché (c = 0) et contracté (c = C_CONTRACTE)
const G = { A: REPOS.A, I0: REPOS.I, I1: CONTRACTE.I, H0: REPOS.H, H1: CONTRACTE.H, L0: REPOS.L, L1: CONTRACTE.L, dL: CONTRACTE.dL };
const MH = mesureH(G.dL);
const MAX_C = 10;                                                       // les pas du bouton « Contracter » : DLMAX graduations en tout
const PAS_C = 1 / DLMAX;                                                // un cran du bouton = une graduation de ΔL
const REG = FREQS.map((f) => regime(f));                                // le régime de chaque fréquence du bouton (modèle)

/* ---------- les états de scène ---------- */
const MY = (o) => ({ jeu: "secousse", ph: 0, noms: 0, s2: 0, f: FREQS[0], tri: 0, fat: 1, tit: "", sub: "", ...o });
const FB = (o) => ({ n: 3, nm: 2, tit: "Du muscle à la fibre", sub: "chaque cadre agrandit une partie du précédent", ...o });
const SA = (o) => ({ c: 0, cm: C_CONTRACTE, lab: 0, la: 0, labf: 0, rep: 0, pl: 0, cmp: 0, mes: 0, hl: "", dl: 0, rg: 1, mH: 1, dv: 1, tit: "", sub: "", ...o });
const CY = (o) => ({ k: 0, ca: 1, atp: 1, hyd: 1, arr: 0, tete: 1, mol: 0, lab: 0, rep: 0, pl: 0, eq: 0, pos: 0, ord: 0, tit: "", sub: "", ...o });
const RE = (o) => ({ jeu: "sprint", a: 0, b: 0, c: 0, r1: 0, r2: 0, tit: "", sub: "", ...o });
const VO = (o) => ({ zones: 0, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "", sub: "", ...o });
const TA = (o) => ({ mode: "chaleur", v: 2, vf: 1, tit: "", sub: "", ...o });
const BI = (o) => ({ vis: 3, nm: 0, rep: 0, ng: 0, tit: "", sub: "", ...o });

const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const LB = (s) => s.replace(/ ([?:;!»])/g, " $1");
const INDICATIF = "(barème indicatif)";

/* ---------- les étapes ---------- */
const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "rigidite", beat: 0, scene: "cycle", set: CY({ tete: 0, ca: 0, atp: 0, tit: "L’énigme", sub: "après la mort" }), sujet: "ce que devient un muscle privé d’ATP",
  text: ["Après la mort, les cellules ne régénèrent plus leur [[atp|ATP]].", { t: "Que deviennent les muscles ?", fort: true }],
  pari: { label: "Ton pari",
    apres: { html: "Les muscles deviennent raides : c’est la [[rigidite|rigidité cadavérique]]. <b>Trois questions restent ouvertes : qu’est-ce qui raccourcit dans un muscle ? pourquoi un muscle sans ATP se bloque-t-il au lieu de se relâcher ? comment un muscle vivant ne manque-t-il jamais d’ATP ?</b>" },
    ...BET([
    ["ils deviennent mous", "Tu as pensé qu’un muscle à l’arrêt ne peut que se relâcher. Les muscles deviennent raides : c’est la rigidité cadavérique."],
    ["ils deviennent raides", "Tu avais vu juste : sans ATP, les muscles se raidissent. C’est la rigidité cadavérique.", 1],
    ["ils restent comme avant", "Tu as pensé que l’arrêt de l’ATP ne change rien au muscle. Les muscles deviennent raides : c’est la rigidité cadavérique."]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "v-savoir", beat: 1, scene: "cycle", set: CY({ tete: 0, ca: 0, tit: "Ce qu’on sait déjà", sub: "un filament d’actine, un filament de myosine" }), sujet: "la réaction qui libère l’énergie qu’une cellule utilise",
  text: ["Commence par le muscle vivant. Une cellule musculaire se contracte : elle utilise pour cela l’énergie d’une réaction chimique.", { t: "Quelle réaction libère l’énergie qu’une cellule utilise directement ?", fort: true }],
  verifie: { reveal: [{ p: { eq: 1 }, d: 900 }], apres: { html: "Si cette réaction t’a échappé, la leçon sur la respiration et la fermentation la reprend pas à pas." }, ...VF([
    ["l’hydrolyse de l’ATP en ADP + Pi", true, "Oui : l’hydrolyse de l’ATP libère l’énergie que la cellule utilise directement ; la respiration, elle, sert à refaire l’ATP."],
    ["l’oxydation du glucose par la respiration", false, "Tu as pris la source lointaine pour la source directe. L’oxydation du glucose sert à refaire l’ATP ; c’est l’hydrolyse de l’ATP qui libère l’énergie utilisée.", "Le glucose fournit-il l’énergie à la cellule directement, ou par une autre molécule ?"],
    ["la synthèse de l’ATP à partir d’ADP + Pi", false, "Tu as inversé le sens de la réaction. La synthèse de l’ATP demande de l’énergie ; c’est son hydrolyse qui en libère.", "Dans quel sens la réaction libère-t-elle de l’énergie : de l’ATP vers ADP + Pi, ou l’inverse ?"]]) } },

/* ===== 2. le myogramme ===== */
{ cle: "secousse", beat: 2, scene: "myo", set: MY({ jeu: "secousse", ph: 0, tit: "Un myogramme", sub: "la tension du muscle au cours du temps" }), sujet: "le temps de latence sur un myogramme",
  text: ["On stimule un muscle une seule fois. Un appareil, le myographe, enregistre sa tension : la courbe est un [[myogramme]]. Le trait sous le cadre marque la stimulation.", { t: "Où se lit le temps de latence ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ph: 1 }, d: 1300 }], apres: { html: "Une secousse a trois phases : la latence, la contraction (la tension monte), le relâchement (elle redescend)." }, ...VF([
    ["du trait de stimulation au début de la montée", true, "Oui : la latence est le délai entre la stimulation et le début de la réponse du muscle."],
    ["du trait de stimulation au sommet de la courbe", false, "Tu as confondu la latence et la phase de contraction. La latence s’arrête quand la tension commence à monter ; la montée jusqu’au sommet est la contraction.", "La latence se termine-t-elle au sommet de la courbe, ou quand la tension commence à monter ?"],
    ["du début de la montée au retour à zéro", false, "Tu as lu la secousse entière. La latence n’en est que le début : du trait de stimulation au début de la montée.", "Le muscle réagit-il déjà pendant la latence, ou seulement après ?"]]) } },
{ cle: "deux-chocs", beat: 2, scene: "myo", set: MY({ jeu: "deux", s2: 0, ph: 0, tit: "Deux stimulations", sub: "la seconde arrive pendant le relâchement" }), sujet: "ce que donne une seconde stimulation rapprochée",
  text: ["Une seconde stimulation arrive avant que le muscle ait fini de se relâcher.", { t: "Que va faire le muscle ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { s2: 1 }, d: 1900 }], apres: { html: "Les secousses s’additionnent." },
    ...BET([
    ["la même secousse, une seconde fois", "Tu as pensé que chaque stimulation donne la même secousse, sans lien avec la précédente. La seconde part du relâchement en cours : elle s’ajoute à la première et monte plus haut."],
    ["une secousse qui part de plus haut, et monte plus haut", "Tu avais vu juste : la seconde secousse part du relâchement en cours, et son sommet dépasse celui de la première.", 1],
    ["une secousse plus petite : le muscle est fatigué", "Tu as pensé à la fatigue, qui vient après de longues séries. Ici la seconde secousse s’ajoute à la première : elle monte plus haut."]]) } },
{ cle: "frequence", beat: 2, scene: "myo", set: MY({ jeu: "freq", f: FREQS[0], noms: 0, tri: 0, tit: "Des stimulations répétées", sub: "même intensité, fréquence réglable" }), ctl: "freq", need: () => S.regVus.size >= REGIMES.length, needLabel: "Règle la fréquence",
  sujet: "ce que devient le tracé quand la fréquence augmente",
  text: ["Le muscle reçoit des stimulations de même intensité, de plus en plus rapprochées.", { t: "Augmente la fréquence. Que devient le tracé ?", fort: true }] },
{ cle: "tetanos", beat: 2, scene: "myo", set: MY({ jeu: "freq", tri: 1, noms: 0, tit: "Trois tracés", sub: "les stimulations, sous chaque tracé" }), sujet: "pourquoi un tracé ondule",
  text: ["(a) montre des secousses séparées ; (b) ondule ; (c) est lisse.", { t: "Pourquoi (b) ondule-t-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { noms: 1, sub: "même intensité de stimulation" }, d: 900 }],
    apres: { html: "(b) est un <b>tétanos imparfait</b> : le muscle commence à se relâcher entre deux stimulations. (c) est un <b>tétanos parfait</b> : il n’en a plus le temps, le plateau est lisse. (a) : des <b>secousses isolées</b>." }, ...VF([
    ["le muscle commence à se relâcher entre deux stimulations", true, "Oui : la tension n’a pas le temps de revenir à zéro entre deux stimulations, mais elle redescend un peu."],
    ["le muscle se fatigue à chaque stimulation", false, "Tu as pris l’ondulation pour de la fatigue. Les stimulations sont rapprochées, non épuisantes : (b) ondule parce que le muscle commence à se relâcher entre deux d’entre elles.", "Une fatigue ferait-elle baisser peu à peu la hauteur du tracé ? Est-ce le cas de (b) ?"],
    ["les stimulations de (b) sont plus faibles que celles de (c)", false, "Tu as confondu fréquence et intensité. Les traits de stimulation sont de même hauteur : seule leur cadence change.", "Compare la hauteur des traits de stimulation sous (b) et sous (c)."]]) } },

/* ===== 3. dans la fibre ===== */
{ cle: "fibre", beat: 3, scene: "fibre", set: FB({ n: 3, nm: 2 }), sujet: "ce qu’est une fibre musculaire",
  text: ["Du muscle au faisceau, du faisceau à une fibre.", { t: "Qu’est-ce qu’une fibre musculaire ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { n: 5, nm: 5 }, d: 2600 }], apres: { html: "Chaque fibre contient des [[myofibrille|myofibrilles]], faites d’une suite de [[sarcomere|sarcomères]]." }, ...VF([
    ["une seule cellule, très allongée", true, "Oui : une fibre est une seule cellule, très allongée, qui porte de nombreux noyaux."],
    ["plusieurs cellules collées bout à bout", false, "Tu as pris les noyaux multiples pour des cellules multiples. Une fibre n’a qu’une membrane : c’est une seule cellule.", "Combien de membranes entourent la fibre sur le dessin ?"],
    ["un long filament de protéine, comme l’actine", false, "Tu as confondu fibre et filament. Une fibre est une cellule entière ; les filaments d’actine et de myosine sont à l’intérieur, bien plus fins.", "Une fibre porte des noyaux : un filament de protéine en porte-t-il ?"]]) } },
{ cle: "bande-sombre", beat: 3, scene: "sarcomere", set: SA({ c: 0, la: 1, labf: 1, hl: "A", tit: "Un sarcomère", sub: "entre deux stries Z" }), sujet: "ce qui forme la bande sombre",
  text: ["Voici un sarcomère. Les deux sortes de filaments sont nommées ; la bande sombre est surlignée.", { t: "Pourquoi la bande sombre est-elle sombre ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: "myosine" }, d: 900 }, { p: { hl: "actine" }, d: 1100 }, { p: { hl: "", lab: 1 }, d: 800 }],
    apres: { html: "La bande claire, elle, ne contient que de l’actine ; la zone H, que de la myosine." }, ...VF([
    ["elle contient la myosine, en partie chevauchée par l’actine", true, "Oui : la bande sombre est la zone des filaments de myosine ; l’actine s’y superpose sur les côtés, et la zone H n’a que de la myosine."],
    ["elle ne contient que de l’actine, sans aucune myosine", false, "Tu as inversé la bande claire et la bande sombre. La bande claire n’a que de l’actine ; la bande sombre contient la myosine.", "Quel filament est le plus épais, donc le plus dense : la myosine ou l’actine ?"],
    ["elle ne contient que de la myosine, sans aucune actine", false, "Tu as pris la zone H pour toute la bande sombre. Seule la zone H n’a que de la myosine : sur les côtés de la bande sombre, l’actine chevauche la myosine.", "Observe les côtés de la bande sombre : y vois-tu des filaments fins ?"]]) } },
{ cle: "legendes", beat: 3, scene: "sarcomere", set: SA({ c: 0, lab: 0, la: 0, labf: 0, rep: 1, pl: 0, hl: "", rg: 0, tit: "Un sarcomère à légender", sub: "six repères numérotés" }), ctl: "sarc", need: () => S.sch.sarc >= LEG_SARC.length, needLabel: "Place les légendes", sujet: "les six légendes d’un sarcomère",
  text: ["Au bac, on demande de légender un sarcomère.", "Pour chaque repère, du 1 au 6, choisis sa légende."] },

/* ===== 4. le sarcomère se raccourcit (la figure-clé) ===== */
{ cle: "bande-constante", beat: 4, scene: "sarcomere", tag: "1954 · deux équipes", sujet: "ce que deviennent les bandes à la contraction",
  set: SA({ c: 0, lab: 1, la: 1, labf: 0, rep: 0, cmp: 0, mes: 0, mH: 0, hl: "", dl: 0, rg: 1, tit: "Un sarcomère au repos", sub: "bande claire (I) · bande sombre (A) · zone H" }),
  text: ["Voici un sarcomère au repos, ses bandes nommées, une règle dessous.", "On le photographie de nouveau, une fois le muscle contracté.", { t: "Que deviennent la bande sombre et la bande claire ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cmp: 1, tit: "Le sarcomère relâché et contracté", sub: "mesuré sur la règle, en graduations" }, d: 1600 }, { p: { mes: 1 }, d: 900 }, { p: { hl: "A" }, d: 600 }],
    apres: { html: "La bande sombre garde sa longueur ; la bande claire et la zone H raccourcissent. En 1954, deux équipes font cette même mesure." },
    ...BET([
    ["la sombre garde sa longueur, la claire raccourcit", `Tu avais vu juste : la bande sombre mesure ${fr(G.A)} graduations dans les deux états ; la claire passe de ${fr(G.I0)} à ${fr(G.I1)}. La zone H, elle aussi, raccourcit.`, 1],
    ["la claire garde sa longueur, la sombre raccourcit", `Tu as pensé que la bande où il n’y a que de l’actine restait fixe. Elle passe de ${fr(G.I0)} à ${fr(G.I1)} graduations ; c’est la bande sombre qui garde ses ${fr(G.A)} graduations.`],
    ["toutes deux raccourcissent", `Tu as supposé que tout raccourcit, comme un ressort. La bande sombre garde ${fr(G.A)} graduations ; seules la bande claire et la zone H raccourcissent.`]]) } },
{ cle: "glisser", beat: 4, scene: "sarcomere", sujet: "ce que deviennent les filaments quand le sarcomère raccourcit",
  set: SA({ c: 0, lab: 1, la: 1, cmp: 1, mes: 1, mH: 0, hl: "", tit: "Le sarcomère relâché et contracté", sub: "mesuré sur la règle, en graduations" }),
  text: ["A ne change pas, I et H raccourcissent.", { t: "Qu’en déduis-tu sur les filaments ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: "actine" }, d: 1000, w: 200 }, { p: { hl: "myosine" }, d: 1000, w: 800 }],
    apres: { html: "C’est ce qu’en tirent, en 1954, les deux équipes qui ont fait cette mesure : le [[glissement]] des filaments." }, ...VF([
    ["les filaments gardent leur longueur et glissent les uns sur les autres", true, "Oui : les filaments d’actine et de myosine gardent leur longueur ; ce qui change, c’est de combien ils se recouvrent."],
    ["les filaments raccourcissent, chacun un peu, comme des ressorts", false, "Tu as pris le raccourcissement du sarcomère pour celui de ses filaments. La bande sombre garde sa longueur : la myosine ne raccourcit pas, et l’actine non plus.", "La bande sombre mesure-t-elle moins de graduations dans le sarcomère contracté ?"],
    ["la myosine raccourcit, l’actine garde sa longueur", false, "Tu as cru qu’une seule sorte de filament agit. La bande sombre garde sa longueur : la myosine ne raccourcit pas, aucun des deux filaments ne raccourcit.", "Quelle bande reflète la longueur des filaments de myosine, et a-t-elle changé ?"]]) } },
{ cle: "mesure-h", beat: 4, scene: "sarcomere", sujet: "de combien la zone H raccourcit quand le sarcomère raccourcit de ΔL",
  set: SA({ c: 0, lab: 1, la: 1, cmp: 1, mes: 0, mH: 0, dv: 1, hl: "", dl: 1, tit: "Le sarcomère relâché et contracté", sub: "ΔL : le raccourcissement du sarcomère" }),
  text: ["Le sarcomère a raccourci de ΔL.", { t: "De combien la zone H a-t-elle raccourci ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { mes: 1, mH: 1 }, d: 1000 }],
    apres: { html: "I = L − A et H = L − 2 × (longueur d’actine) : tant que A et l’actine gardent leur longueur, I et H perdent ΔL." }, ...VF([
    [`de ${fr(MH.juste)} graduations : autant que le sarcomère`, true, `Oui : H raccourcit de ${fr(MH.juste)} graduations, comme le sarcomère entier et comme la bande claire.`],
    [`de ${fr(MH.leurres[0])} graduations : l’actine avance de ${fr(MH.juste)} de chaque côté`, false, `Tu as pris le raccourcissement du sarcomère pour le déplacement de chaque côté. Chaque actine n’avance que de ${fr(MH.juste / 2)} ; à deux, elles font perdre ${fr(MH.juste)} graduations à H.`, "Le sarcomère raccourcit de ΔL en tout : chaque actine avance-t-elle de ΔL ou d’une partie de ΔL ?"],
    [`de ${fr(MH.leurres[1])} graduations : seul un côté du sarcomère compte`, false, `Tu as pris le déplacement d’un seul côté pour celui de H. La zone H est bordée par les actines des deux côtés : elles avancent ensemble, H perd ${fr(MH.juste)} graduations.`, "Combien de filaments d’actine bordent la zone H : ceux d’un seul côté, ou des deux ?"]]) } },
{ cle: "degre", beat: 4, scene: "sarcomere", set: SA({ c: 0, lab: 1, la: 1, cmp: 0, mes: 1, hl: "", dl: 0, rg: 1, tit: "Contracte le sarcomère", sub: "chaque cran : une graduation de moins" }), ctl: "degre", need: () => S.dg.fini, needLabel: "Contracte, puis relâche", sujet: "la limite du modèle de sarcomère",
  text: ["Contracte toi-même. Regarde la règle."] },

/* ===== 5. le moteur moléculaire ===== */
{ cle: "calcium", beat: 5, scene: "cycle", sujet: "le rôle du Ca²⁺",
  set: CY({ k: 0, ca: 0, lab: 1, tete: 1, pos: 0, tit: "Un filament d’actine et une tête de myosine", sub: "vue agrandie" }),
  text: ["L’excitation libère le Ca²⁺ du [[reticulum|réticulum sarcoplasmique]].", { t: "À quoi sert-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ca: 1 }, d: 1900 }], apres: { html: "Le Ca²⁺ se fixe sur la troponine ; la tropomyosine glisse et découvre les sites de fixation de l’actine." }, ...VF([
    ["il se fixe sur la troponine, ce qui démasque là où la tête s’accroche", true, "Oui : en se fixant sur la troponine, le Ca²⁺ déplace la tropomyosine, et les sites de l’actine se découvrent."],
    ["il se fixe sur la tête de myosine et lui apporte l’énergie", false, "Tu as pris le Ca²⁺ pour une source d’énergie. Il ne se fixe pas sur la tête : il se fixe sur la troponine, ce qui découvre les sites.", "Le Ca²⁺ fournit-il de l’énergie, ou commande-t-il l’accès aux sites de l’actine ?"],
    ["il se glisse entre la tête de myosine et l’actine et les relie", false, "Tu as pris le Ca²⁺ pour un lien mécanique entre la tête et l’actine. Il se fixe sur la troponine ; c’est la tête elle-même qui s’accroche aux sites découverts.", "Le Ca²⁺ est-il fixé sur la tête, sur l’actine, ou sur la troponine ?"]]) } },
{ cle: "myofilaments", beat: 5, scene: "cycle", sujet: "la structure moléculaire des deux myofilaments",
  set: CY({ k: 0, ca: 1, lab: 0, rep: 1, pl: 0, mol: 1, tit: "Les deux myofilaments", sub: "cinq repères numérotés" }), ctl: "myof", need: () => S.sch.myof >= LEG_MYOF.length, needLabel: "Place les légendes",
  text: ["Le filament fin et le filament épais, en loupe.", "Légende les cinq repères, du 1 au 5."] },
{ cle: "pivot", beat: 5, scene: "cycle", sujet: "le sens du déplacement de l’actine quand la tête pivote",
  set: CY({ k: 1, ca: 1, lab: 0, rep: 0, pl: 0, mol: 0, pos: 1, tit: "Une tête accrochée", sub: "la strie Z et le centre du sarcomère" }),
  text: ["La tête accrochée pivote.", { t: "Vers où va l’actine ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { k: 2 }, d: 2000 }], apres: { html: "En pivotant, la tête tire l’actine d’un cran vers le centre ; l’ADP et le Pi partent." }, ...VF([
    ["vers le milieu, loin de la strie Z", true, "Oui : la tête tire l’actine vers le centre du sarcomère, ce qui rapproche les deux stries Z."],
    ["vers la strie Z, loin du centre", false, "Tu as inversé le sens. L’actine est ancrée à la strie Z : en la tirant vers le centre, la tête rapproche les stries Z.", "Où se trouve la strie Z, et où doit aller l’actine pour que le sarcomère raccourcisse ?"],
    ["nulle part, la tête avance sur l’actine", false, "Tu as pris la myosine pour la partie mobile. La myosine est le point d’appui : c’est l’actine, ancrée à la strie Z, qui est tirée.", "Quel filament est ancré à la strie Z, et peut donc entraîner le sarcomère ?"]]) } },
{ cle: "atp-decroche", beat: 5, scene: "cycle", sujet: "ce que fait la fixation d’un ATP sur une tête accrochée",
  set: CY({ k: 2, ca: 1, atp: 1, arr: 0, hyd: 1, lab: 1, pos: 0, tit: "Une tête accrochée, pivotée", sub: "" }),
  text: ["La tête a pivoté ; l’actine a avancé d’un cran. La tête reste accrochée.", "Un ATP arrive et se fixe sur la tête.", { t: "Que fait alors la tête ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { arr: 1 }, d: 1400 }, { p: { k: 3 }, d: 1800 }],
    apres: { html: "La fixation d’un ATP décroche la tête de myosine." },
    ...BET([
    ["elle lâche l’actine aussitôt", "Tu avais vu juste : la fixation de l’ATP suffit, la tête lâche l’actine.", 1],
    ["elle attend que l’ATP soit coupé", "Tu as confondu la fixation de l’ATP et son hydrolyse. Regarde : la tête lâche dès que l’ATP se fixe, avant qu’il soit coupé."],
    ["elle tire l’actine d’un cran", "Tu as pensé que l’ATP sert à tirer. Regarde : la tête ne tire pas, elle lâche l’actine dès que l’ATP se fixe."]]) } },
{ cle: "rearmer", beat: 5, scene: "cycle", sujet: "ce que fait l’hydrolyse de l’ATP sur la tête décrochée",
  set: CY({ k: 3, ca: 1, atp: 1, arr: 1, hyd: 1, lab: 1, tit: "Une tête décrochée", sub: "l’ATP est fixé" }),
  text: ["La tête hydrolyse son ATP.", { t: "À quoi sert cette hydrolyse ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { k: 4 }, d: 1800 }], apres: { html: "L’hydrolyse redresse la tête, prête pour le pivot suivant. Un cycle, un cran." }, ...VF([
    ["à redresser la tête, prête à pivoter de nouveau", true, "Oui : l’hydrolyse de l’ATP redresse la tête, qui est de nouveau prête à s’accrocher et à pivoter."],
    ["à fournir l’énergie qui fait lâcher l’actine", false, "Tu as confondu fixation et hydrolyse de l’ATP. C’est la fixation de l’ATP qui a fait lâcher l’actine ; l’hydrolyse vient ensuite et redresse la tête.", "Qui a fait lâcher la tête : la fixation de l’ATP ou son hydrolyse ? Elle a déjà lâché."],
    ["à libérer le Ca²⁺ dans la fibre musculaire", false, "Tu as confondu l’ATP et le Ca²⁺. Le Ca²⁺ vient du réticulum sarcoplasmique ; l’ATP hydrolysé agit sur la tête.", "Le Ca²⁺ vient-il de l’hydrolyse de l’ATP, ou du réticulum sarcoplasmique ?"]]) } },
{ cle: "cycle-ordre", beat: 5, scene: "cycle", sujet: "l’ordre des quatre temps du cycle de la tête",
  set: CY({ k: 0, ca: 1, atp: 1, arr: 0, hyd: 1, lab: 0, ord: 1, pl: 0, tit: "Le cycle de la tête de myosine", sub: "quatre temps à ranger" }), ctl: "ordre", need: () => S.sch.ordre >= ORDRE.length, needLabel: "Range les quatre temps",
  text: ["Range les quatre temps du cycle, du premier au quatrième."] },
{ cle: "sans-hydrolyse", beat: 5, scene: "cycle", sujet: "ce que devient la tête quand l’hydrolyse de l’ATP est bloquée",
  set: CY({ k: 2, ca: 1, atp: 1, hyd: 0, arr: 0, lab: 0, ord: 0, pl: 0, tit: "Un poison", sub: "l’hydrolyse de l’ATP est bloquée" }),
  text: ["Un poison bloque l’hydrolyse de l’ATP ; l’ATP reste présent.", { t: "Que deviennent les têtes de myosine ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { arr: 1 }, d: 1300 }, { p: { k: arretCycle({ ca: 1, atp: 1, hyd: 0 }, 2) }, d: 2500 }], apres: { html: "Sans hydrolyse : têtes décrochées, plus de tension." }, ...VF([
    ["elles se décrochent puis ne se réarment plus, la tension tombe", true, "Oui : l’ATP fixé décroche la tête, mais sans hydrolyse elle ne se redresse pas et ne pivote plus."],
    ["elles restent accrochées à l’actine, le muscle se raidit", false, "Tu as confondu fixation et hydrolyse de l’ATP. Les têtes se décrochent dès la fixation de l’ATP, que l’hydrolyse soit possible ou non.", "Qu’est-ce qui décroche la tête : la fixation de l’ATP ou son hydrolyse ?"],
    ["rien ne change, l’ATP fixé suffit pour continuer à tirer", false, "Tu as cru l’hydrolyse inutile. Sans elle la tête reste décrochée et non redressée : elle ne peut plus pivoter.", "Que fait l’hydrolyse pour une tête qui vient de lâcher l’actine ?"]]) } },

/* ===== 6. retour à l'énigme ===== */
{ cle: "retour-rigidite", beat: 6, scene: "cycle", sujet: "pourquoi un muscle sans ATP est raide",
  set: CY({ k: 1, ca: 1, atp: 0, hyd: 1, arr: 0, lab: 0, ord: 0, pos: 0, tit: "Retour à l’énigme", sub: "un muscle privé d’ATP" }),
  text: ["Revenons à l’énigme : pourquoi un muscle sans ATP est-il raide ?"],
  pari: { label: "Réponds", reveal: [{ p: { k: arretCycle({ ca: 1, atp: 0, hyd: 1 }, 1) }, d: 1800 }],
    apres: { html: "Il faut de l’ATP pour séparer la tête de l’actine : sans ATP, la tête reste accrochée et le muscle reste bloqué. Plus tard, des enzymes dégradent les protéines du muscle et il se relâche : l’ATP ne revient pas. <b>Les questions 1 et 2 sont résolues.</b>" }, ...VF([
    ["sans ATP, les têtes restent accrochées, rien ne les décroche", true, "Oui : sans ATP, rien ne décroche la tête de l’actine, et le muscle reste bloqué."],
    ["sans ATP, les têtes se décrochent, la raideur vient des filaments", false, "Tu as cru l’ATP nécessaire à l’accrochage. Il est nécessaire au décrochage : sans ATP, les têtes restent accrochées.", "Qu’est-ce qui décroche la tête de l’actine ?"],
    ["sans ATP, les filaments d’actine raccourcissent et durcissent", false, "Tu as repris l’idée du ressort. Les filaments gardent leur longueur ; c’est le blocage des têtes accrochées qui raidit le muscle.", "Les filaments changent-ils de longueur pendant la contraction ?"]]) } },
{ cle: "relachement", beat: 6, scene: "cycle", sujet: "pourquoi un muscle se relâche quand les stimulations cessent",
  set: CY({ k: 0, ca: 1, atp: 1, hyd: 1, arr: 0, lab: 0, tit: "Les stimulations cessent", sub: "" }),
  text: ["Les stimulations cessent ; le muscle se relâche.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ca: 0 }, d: 1900 }], apres: { html: "Les ions Ca²⁺ retournent dans le réticulum sarcoplasmique : la tropomyosine recouvre les sites." }, ...VF([
    ["le Ca²⁺ retourne dans le réticulum, les sites se recouvrent", true, "Oui : sans Ca²⁺ sur la troponine, la tropomyosine recouvre les sites, et les têtes ne peuvent plus s’accrocher."],
    ["l’ATP vient à manquer, les têtes lâchent", false, "Tu as cru le relâchement dû à un manque d’ATP. Sans ATP, les têtes ne lâchent pas ; c’est le retour du Ca²⁺ dans le réticulum qui recouvre les sites.", "Qu’est-ce qui décroche une tête : la présence ou l’absence d’ATP ?"],
    ["les filaments d’actine reprennent leur longueur", false, "Tu as repris l’idée du ressort. Les filaments gardent leur longueur ; le muscle se relâche parce que les sites de l’actine sont recouverts.", "Les filaments ont-ils changé de longueur pendant la contraction ?"]]) } },
{ cle: "rappel", beat: 6, scene: "sarcomere", sujet: "ce que deviennent les bandes quand le sarcomère se contracte",
  set: SA({ c: 0, lab: 1, la: 1, cmp: 0, mes: 0, hl: "", dl: 0, rg: 1, tit: "Un sarcomère relâché", sub: "bande claire (I) · bande sombre (A) · zone H" }),
  text: ["Mi-parcours, le bon moment pour une pause.", "Un sarcomère passe de l’état relâché à l’état contracté.", { t: "Que deviennent ses bandes ?", fort: true }],
  verifie: { reveal: [{ p: { cmp: 1, tit: "Le sarcomère relâché et contracté", sub: "mesuré sur la règle, en graduations" }, d: 1600 }, { p: { mes: 1 }, d: 900 }], apres: { html: "C’est le pari du début de la partie « Le sarcomère se raccourcit »." }, ...VF([
    ["la bande sombre garde sa longueur, la claire et H raccourcissent", true, "Oui : la bande sombre ne change pas ; la bande claire et la zone H raccourcissent d’autant que le sarcomère."],
    ["la bande sombre raccourcit, la claire et H raccourcissent", false, "Tu as repris l’idée du ressort : la bande sombre garde sa longueur, car les filaments de myosine ne raccourcissent pas.", "Quelle bande a la longueur des filaments de myosine, et change-t-elle ?"],
    ["la bande sombre raccourcit, la claire et H gardent leur longueur", false, "Tu as inversé les bandes. C’est la bande sombre qui garde sa longueur ; la bande claire et la zone H raccourcissent.", "Quelle bande contient la myosine, dont la longueur ne change pas ?"]]) } },

/* ===== 7. chaleur et consommation ===== */
{ cle: "chaleur", beat: 7, scene: "table", sujet: "l’origine de la chaleur dégagée par un muscle qui travaille",
  set: TA({ mode: "chaleur", v: 1, vf: 1, tit: "Un muscle au repos et au travail", sub: "la chaleur dégagée" }),
  text: ["Un muscle qui travaille s’échauffe.", { t: "D’où vient la chaleur ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { v: 2 }, d: 1400 }], apres: { html: "La chaleur accompagne la contraction, qui consomme de l’énergie chimique." }, ...VF([
    ["des réactions chimiques qui fournissent l’énergie", true, "Oui : la contraction consomme de l’énergie chimique, et une partie de cette énergie est libérée sous forme de chaleur."],
    ["du frottement des filaments qui glissent", false, "Tu as attribué la chaleur au mouvement des filaments. Elle vient de l’énergie chimique que la contraction consomme : une part n’est pas convertie en travail.", "Qu’est-ce que la contraction consomme, et que devient cette énergie ?"],
    ["du sang chaud qui arrive dans le muscle", false, "Tu as pensé que la chaleur est apportée. Le muscle la produit lui-même : la contraction consomme de l’énergie chimique.", "Le sang apporte-t-il de la chaleur au muscle, ou de quoi fabriquer de l’énergie ?"]]) } },
{ cle: "consommation", beat: 7, scene: "table", sujet: "pourquoi un muscle au travail consomme plus de O₂ et de glucose",
  set: TA({ mode: "consommation", v: 1, vf: 1, tit: "Un muscle au repos et au travail", sub: "dioxygène et glucose" }),
  text: ["Au travail, le muscle consomme bien plus de dioxygène et de glucose qu’au repos.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { v: 2 }, d: 1400 }], apres: { html: "Mais un sprint démarre en un instant : l’ATP peut-il être refait assez vite ?" }, ...VF([
    ["il oxyde le glucose pour refaire l’ATP qu’il consomme", true, "Oui : la contraction consomme de l’ATP ; le muscle oxyde du glucose, avec du O₂, pour le refaire."],
    ["il stocke le O₂ et le glucose pour plus tard", false, "Tu as pris la consommation pour un stockage. Ce qui est consommé est utilisé, pas mis de côté : le glucose et le O₂ servent à refaire l’ATP.", "Une molécule consommée est-elle encore là après, ou a-t-elle été transformée ?"],
    ["il se sert du glucose pour construire ses filaments", false, "Tu as pris la matière pour de l’énergie. Les filaments ne se reconstruisent pas à chaque contraction : le glucose sert à refaire l’ATP.", "Les filaments changent-ils de longueur ou de nombre à chaque contraction ?"]]) } },

/* ===== 8. régénérer l'ATP ===== */
{ cle: "stock-atp", beat: 8, scene: "reserves", sujet: "ce que devient la quantité d’ATP d’un muscle pendant un sprint",
  set: RE({ jeu: "sprint", a: 0, b: 0, tit: "Un effort maximal", sub: "la quantité d’ATP du muscle" }),
  text: ["La réserve d’ATP d’un muscle ne suffit qu’à quelques secondes de sprint.", { t: "Pendant un sprint, que devient la quantité d’ATP du muscle ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { a: 1 }, d: 2600 }], apres: { html: "Quelque chose refait l’ATP aussi vite qu’il est consommé." },
    ...BET([
    ["elle s’effondre en quelques secondes", "Tu as pensé que l’ATP consommé n’est pas refait pendant l’effort. La courbe reste presque plate : l’ATP est refait à mesure."],
    ["elle reste presque constante", "Tu avais vu juste : elle reste presque constante, parce que l’ATP est refait à mesure, pas parce qu’il y en a beaucoup.", 1],
    ["elle augmente", "Tu as pensé que l’effort fait monter l’ATP. Il est consommé, puis refait : sa quantité reste presque constante, elle ne monte pas."]]) } },
{ cle: "protocole", beat: 8, scene: "reserves", sujet: "l’expérience qui éprouve une hypothèse",
  set: RE({ jeu: "iodo", c: 0, tit: "Une hypothèse à éprouver", sub: "l’énergie de la contraction vient de la fermentation lactique" }),
  text: ["Une hypothèse : l’énergie de la contraction vient de la fermentation lactique.", { t: "Quelle expérience peut l’éprouver ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Il faut aussi un <b>témoin</b> : un muscle identique, non empoisonné, stimulé de la même façon. C’est l’expérience de Lundsgaard, en 1930." }, ...VF([
    ["bloquer la fermentation, puis stimuler le muscle", true, "Oui : on supprime la voie dont on teste le rôle, puis on regarde si la contraction se fait encore."],
    ["stimuler le muscle, puis doser l’acide lactique produit", false, "Tu as observé un résultat attendu au lieu d’éprouver l’hypothèse. Doser l’acide lactique ne dit pas si la contraction en dépend ; il faut bloquer la fermentation.", "Cette expérience peut-elle montrer que la contraction a besoin de la fermentation, ou seulement que celle-ci a lieu ?"],
    ["bloquer la fermentation, puis laisser le muscle au repos", false, "Tu as bloqué la fermentation sans rien mesurer de ce que l’hypothèse prédit. Il faut stimuler le muscle pour voir s’il se contracte encore.", "Que prédit l’hypothèse pour un muscle dont la fermentation est bloquée, et que faut-il faire pour le vérifier ?"]]) } },
{ cle: "lundsgaard", beat: 8, scene: "reserves", tag: "1930 · Lundsgaard", sujet: "ce que fait un muscle dont la fermentation est bloquée",
  set: RE({ jeu: "iodo", c: 0, tit: "Un muscle empoisonné", sub: "la glycolyse est bloquée par le mono-iodoacétate" }),
  text: ["Lundsgaard bloque la glycolyse d’un muscle par un poison, le mono-iodoacétate, puis il le stimule.", { t: "Ce muscle peut-il encore se contracter ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { c: 1 }, d: 2600 }], apres: { html: "L’énergie venait de liaisons phosphate. <b>Quelle molécule ?</b>" },
    ...BET([
    ["il ne se contracte plus : sans fermentation, pas d’énergie", "Tu as pensé que la fermentation est la seule source d’énergie du muscle. Le muscle empoisonné se contracte encore."],
    ["il se contracte encore : une autre source d’énergie prend le relais", "Tu avais vu juste : le muscle se contracte encore, donc l’énergie ne venait pas seulement de la fermentation.", 1],
    ["il se contracte encore, mais seulement avec plus de glucose", "Tu as pensé que plus de glucose compenserait. La fermentation étant bloquée, le glucose n’y change rien : le muscle se contracte grâce à une autre source."]]) } },
{ cle: "phosphocreatine", beat: 8, scene: "reserves", sujet: "ce que fait la phosphocréatine",
  set: RE({ jeu: "sprint", a: 1, b: 1, tit: "Un effort maximal", sub: "ATP et phosphocréatine, en % de la valeur de repos" }),
  text: ["Pendant ce sprint, la phosphocréatine disparaît.", { t: "Que fait-elle ?", fort: true }],
  pari: { label: "Réponds", apres: { tex: [["\\text{PCr} + \\text{ADP} \\rightarrow \\text{Cr} + \\text{ATP}", "PCr + ADP → Cr + ATP"]], html: `La [[phosphocreatine|phosphocréatine]] refait l’ATP en quelques secondes ; sa réserve s’épuise vite (vers ${T_PCR} s, pour aller plus loin). <b>Première réponse à la question 3 de l’énigme.</b>` }, ...VF([
    ["elle donne son phosphate à l’ADP et refait de l’ATP sans O₂", true, "Oui : la phosphocréatine donne son phosphate à l’ADP et refait de l’ATP, sans dioxygène, en quelques secondes."],
    ["elle est hydrolysée et sert elle-même à la contraction", false, "Tu as pris la phosphocréatine pour un carburant direct. Elle ne fait pas contracter : elle donne son phosphate à l’ADP et refait de l’ATP.", "Quelle molécule la tête de myosine hydrolyse-t-elle : l’ATP ou la phosphocréatine ?"],
    ["elle stocke le dioxygène dans le muscle", false, "Tu as confondu la phosphocréatine et la myoglobine. La phosphocréatine est une réserve de phosphate, pas de dioxygène.", "La phosphocréatine fixe-t-elle un gaz, ou donne-t-elle un phosphate ?"]]) } },
{ cle: "rappel-e1", beat: 8, scene: "bilan", sujet: "l’ATP rapporté par la fermentation lactique et par la respiration",
  set: BI({ vis: 3, nm: 3, rep: 0, ng: 0, tit: "Deux voies à partir du glucose", sub: "vues dans la leçon sur la respiration et la fermentation" }),
  text: ["La phosphocréatine s’épuise vite. Deux autres voies refont l’ATP à partir du glucose : tu les as vues dans la leçon sur la respiration et la fermentation.", { t: "Combien d’ATP rapporte chacune, par glucose ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ng: 1 }, d: 900 }], apres: { html: "La respiration rapporte plus d’ATP par glucose. Ce glucose vient du sang, ou de la réserve du muscle : le [[glycogene|glycogène]]." }, ...VF([
    [`${ATP_GLUCOSE.fermentation} ATP en fermentation lactique, ${ATP_GLUCOSE.respiration} en respiration`, true, `Oui : la fermentation lactique rapporte ${ATP_GLUCOSE.fermentation} ATP par glucose, la respiration ${ATP_GLUCOSE.respiration}.`],
    [`${ATP_GLUCOSE.respiration} ATP dans les deux cas, seule la vitesse change`, false, `Tu as confondu rendement et vitesse. Les deux voies ne rapportent pas autant : ${ATP_GLUCOSE.fermentation} ATP pour la fermentation lactique, ${ATP_GLUCOSE.respiration} pour la respiration.`, "Les deux voies dégradent-elles le glucose aussi complètement l’une que l’autre ?"],
    [`${ATP_GLUCOSE.fermentation} ATP en respiration, ${ATP_GLUCOSE.respiration} en fermentation lactique`, false, `Tu as inversé les deux voies. La respiration oxyde complètement le glucose et rapporte le plus : ${ATP_GLUCOSE.respiration} ATP ; la fermentation lactique, ${ATP_GLUCOSE.fermentation}.`, "Quelle voie va jusqu’à l’oxydation complète du glucose ?"]]) } },
{ cle: "trente-secondes", beat: 8, scene: "voies", sujet: "les voies de régénération de l’ATP pendant un effort maximal de 30 s",
  set: VO({ zones: 0, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "La durée d’un effort", sub: "échelle logarithmique" }),
  text: ["Un effort maximal de 30 s : on donne tout, du début à la fin.", { t: "Sur l’ensemble de cet effort, d’où vient l’ATP refait ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cur: 30 }, d: 900 }, { p: { zones: 1, zone: "moyen" }, d: 900 }, { p: { m75: 1 }, d: 900 }],
    apres: { html: `Les trois voies travaillent ensemble dès le début de l’effort ; leurs parts changent avec le type d’effort. Sur l’ensemble d’un effort maximal de 30 s, les voies anaérobies fournissent la plus grande part de l’ATP. <em>Pour aller plus loin : les deux parts ne s’égalisent que pour un effort maximal d’environ ${T_EGAL} s.</em>` },
    ...BET([
    ["surtout des voies anaérobies ; la respiration y participe déjà", "Tu avais vu juste : sur l’ensemble de cet effort, la phosphocréatine et la fermentation lactique fournissent la plus grande part, et la respiration travaille déjà.", 1],
    ["seulement des voies anaérobies ; la respiration n’a pas commencé", "Tu as pensé que les voies se relaient : l’une s’arrête, l’autre commence. Or la respiration travaille dès le début ; sur cet effort, elle fournit seulement la plus petite part."],
    ["surtout de la voie aérobie ; elle domine dès le début", "Tu as pensé que la voie qui rapporte le plus d’ATP par glucose en fournit aussi le plus vite. Sur l’ensemble de cet effort, les voies anaérobies en fournissent la plus grande part."]]) } },
{ cle: "type-effort", beat: 8, scene: "voies", sujet: "la voie qui domine dans un effort bref et intense",
  set: VO({ zones: 1, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "Trois types d’effort", sub: "la durée de l’effort, en échelle logarithmique" }),
  text: ["Un saut en hauteur : l’effort dure un instant.", { t: "Quelle voie régénère surtout l’ATP ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ic: "bref" }, d: 800 }, { p: { voie: 1 }, d: 900 }], apres: { html: "Le type d’effort (bref et intense, ou modéré et prolongé) choisit la voie qui domine." }, ...VF([
    ["la phosphocréatine, car elle refait l’ATP en quelques secondes", true, "Oui : sur un effort bref et intense, la phosphocréatine refait l’ATP la première, sans dioxygène."],
    ["la fermentation lactique, car elle se passe de dioxygène", false, "Tu as oublié la phosphocréatine. La fermentation se passe de dioxygène, mais elle refait l’ATP moins vite : sur un effort bref c’est la phosphocréatine qui domine.", "Quelle voie refait l’ATP le plus vite, et domine donc quand l’effort ne dure qu’un instant ?"],
    ["la respiration, car elle rapporte le plus d’ATP par glucose", false, "Tu as retenu le rendement et non la vitesse. La respiration rapporte le plus d’ATP, mais elle refait l’ATP plus lentement : sur un effort bref, la phosphocréatine domine.", "Sur un effort de quelques secondes, compte-t-il l’ATP rapporté en tout, ou la vitesse à laquelle l’ATP est refait ?"]]) } },
{ cle: "recuperation", beat: 8, scene: "reserves", sujet: "à quoi sert le dioxygène consommé après un effort",
  set: RE({ jeu: "recup", r1: 0, r2: 0, tit: "Après l’effort", sub: "un muscle après l’effort" }),
  text: ["Après un sprint, on respire fort encore un moment.", { t: "À quoi sert ce O₂ ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r1: 1 }, d: 2200 }, { p: { r2: 1 }, d: 1200 }], apres: { html: "Après l’effort, la respiration reconstitue les réserves." }, ...VF([
    ["à reconstituer les réserves du muscle", true, "Oui : la phosphocréatine consommée pendant l’effort remonte, et elle ne remonte qu’avec du dioxygène."],
    ["à refroidir le muscle échauffé", false, "Tu as pris la respiration pour un moyen de refroidir. Le O₂ consommé après l’effort sert à reconstituer les réserves du muscle.", "À quoi sert le O₂ consommé par une cellule : à la refroidir ou à refaire de l’ATP et ses réserves ?"],
    ["à faire contracter de nouveau le muscle", false, "Tu as lié la consommation de O₂ au mouvement seul. Après l’effort le muscle ne se contracte plus : il consomme encore du O₂ pour reconstituer ses réserves.", "Le muscle se contracte-t-il encore après l’effort ? Qu’a-t-il épuisé pendant l’effort ?"]]) } },
{ cle: "schema-bilan", beat: 8, scene: "bilan", set: BI({ vis: 6, nm: 0, rep: 1, ng: 0, tit: "Le schéma de synthèse, partie muscle", sub: "six repères à légender" }), ctl: "bilan", need: () => S.sch.bilan >= LEG_BILAN.length, needLabel: "Place les légendes", sujet: "le schéma de synthèse de l’énergie du muscle",
  text: ["Au bac, on demande le schéma de synthèse de l’énergie dans la cellule.", "Pour chaque repère, du 1 au 6, choisis sa légende."] },

/* ===== 9. deux types de fibres ===== */
{ cle: "rouge-pale", beat: 9, scene: "myo", sujet: "lequel, du muscle rouge ou du muscle pâle, se fatigue le premier",
  set: MY({ jeu: "fatigue", fat: 0, tit: "Deux muscles, des stimulations répétées", sub: "même stimulation, même cadence" }),
  text: ["Certains muscles sont rouges, d’autres plus pâles.", "On les stimule de la même façon, par des secousses répétées.", { t: "Lequel se fatigue le premier ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { fat: 1 }, d: 3400 }], apres: { html: "Rouges : fibres de type I ; pâles : fibres de type II. La couleur vient de la [[myoglobine]]." },
    ...BET([
    ["le muscle rouge", "Tu as pensé que le muscle le plus coloré est le plus fragile. C’est le muscle pâle qui se fatigue le premier : sa tension décroît vite."],
    ["le muscle pâle", "Tu avais vu juste : la tension du muscle pâle décroît vite, celle du muscle rouge se maintient.", 1],
    ["les deux en même temps", "Tu as pensé que deux muscles se fatiguent pareil. Le muscle pâle se fatigue bien plus vite : sa tension décroît vite, celle du rouge se maintient."]]) } },
{ cle: "fibres-tableau", beat: 9, scene: "table", sujet: "la voie qui domine dans chaque type de fibre",
  set: TA({ mode: "fibres", v: 2, vf: 0, tit: "Les deux types de fibres", sub: "plus il y a de « + », plus la valeur est élevée" }),
  text: ["Les muscles rouges et pâles diffèrent par leurs fibres : de type I, de type II.", "La LDH est l’enzyme qui transforme le pyruvate en lactate.", { t: "Quelle voie domine dans chaque type ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Les enzymes du cycle de Krebs sont le signe de la respiration cellulaire ; la LDH, celui de la fermentation lactique." }, ...VF([
    ["type I : respiration ; type II : fermentation lactique", true, "Oui : les fibres de type I sont riches en mitochondries et en enzymes du cycle de Krebs ; les fibres de type II, en LDH."],
    ["type I : fermentation ; type II : respiration", false, "Tu as lu la LDH comme la marque de la respiration. La LDH est une enzyme de la fermentation lactique : elle est élevée dans le type II, qui fermente.", "La LDH intervient dans quelle voie : celle qui forme du lactate, ou le cycle de Krebs ?"],
    ["type I : respiration ; type II : respiration, plus lente", false, "Tu as lu « + » comme une lenteur. Dans le type II, les enzymes du cycle de Krebs n’ont qu’un « + » : la respiration n’y domine pas.", "Que dit la ligne des enzymes du cycle de Krebs pour le type II : beaucoup, ou peu ?"]]) } },
{ cle: "type-ii", beat: 9, scene: "table", sujet: "ce que les fibres de type II disent de l’endurance d’un muscle",
  set: TA({ mode: "fibres", v: 2, vf: 0, tit: "Les deux types de fibres", sub: "plus il y a de « + », plus la valeur est élevée" }),
  text: ["Un muscle est riche en fibres de type II.", { t: "Que dire de ce muscle pour un marathon ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vf: 1 }, d: 1500 }], apres: { html: "Rapides, mais vite fatiguées : faites pour les efforts brefs et intenses." }, ...VF([
    ["il est mal adapté, car la fermentation domine dans ses fibres", true, "Oui : la fermentation domine dans les fibres de type II, qui s’épuisent vite : un effort prolongé leur convient mal."],
    ["il est mal adapté, car ses fibres sont trop faibles", false, "Tu as pris « type II » pour « faible ». Ces fibres se contractent vite ; ce qui limite l’endurance, c’est leur fatigue rapide.", "Une fibre peu endurante est-elle forcément une fibre faible ?"],
    ["il est bien adapté, car ses fibres se contractent vite", false, "Tu as pris la vitesse de contraction pour de l’endurance. Ces fibres se contractent vite, mais la fermentation y domine : elles s’épuisent vite.", "Se contracter vite, est-ce pouvoir tenir longtemps ?"]]) } },

/* ===== 10. au bac (documents et consignes écrits pour la leçon : aucun sujet n'est cité) ===== */
{ cle: "bac-doc", beat: 10, scene: "sarcomere", sujet: "le premier geste devant un document : comparer avant d’expliquer",
  set: SA({ c: 0, lab: 1, la: 1, cmp: 1, mes: 0, hl: "", dl: 0, rg: 1, tit: "Document : un sarcomère", sub: "à l’état relâché et à l’état contracté" }),
  text: ["Un sujet donne ce document : un sarcomère relâché, puis le même contracté.", `Consigne : « Comparez les deux états du sarcomère. » (0,5 pt, ${"indicatif"})`, { t: "Quel est le premier geste ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: "A" }, d: 900 }, { p: { hl: "I" }, d: 900 }, { p: { hl: "H" }, d: 900 }], apres: { html: "On relève d’abord, bande par bande, ce qui change et ce qui reste identique ; l’explication vient ensuite." }, ...VF([
    ["relever, pour chaque bande, ce qui change et ce qui ne change pas", true, "Oui : on décrit d’abord ce que montre le document, bande par bande, avant toute explication."],
    ["expliquer, pour chaque bande, ce qui change par le glissement des filaments", false, "Tu as expliqué avant de décrire. Le glissement est une explication ; la consigne demande de comparer ce que montre le document.", "La consigne demande-t-elle d’expliquer, ou de comparer ce qu’on voit ?"],
    ["relever, pour une seule bande, ce qui ne change pas", false, "Tu as cherché seulement ce qui ne change pas. Comparer, c’est relever ce qui change et ce qui reste identique, bande par bande.", "Comparer deux états, est-ce chercher une seule bande ou les passer toutes en revue ?"]]) } },
{ cle: "bac-q1", beat: 10, scene: "sarcomere", ctl: "lignes", sujet: "relever les modifications d’une structure, ligne à ligne",
  set: SA({ c: 0, lab: 1, la: 1, cmp: 1, mes: 0, hl: "", dl: 0, rg: 1, tit: "Document : un sarcomère", sub: "à l’état relâché et à l’état contracté" }),
  text: [`Consigne : « Relevez trois modifications du sarcomère entre les deux états. » (0,75 pt, indicatif)`, "Voici les deux premières lignes de la copie.", { t: "Quelle est la troisième modification ?", fort: true }],
  deriv: [
    { tex: "l1", h: "Le sarcomère se raccourcit : les stries Z se rapprochent.", alt: "Le sarcomère se raccourcit : les stries Z se rapprochent.", r: `de ${fr(G.L0)} à ${fr(G.L1)} graduations` },
    { tex: "l2", h: "La zone H se raccourcit.", alt: "La zone H se raccourcit.", r: `de ${fr(G.H0)} à ${fr(G.H1)} graduations` }],
  pari: { label: "Réponds", apres: { html: "Ligne de copie : « La bande claire se raccourcit. » La bande claire et la zone H raccourcissent avec le sarcomère ; la bande sombre garde sa longueur. Chaque modification relevée vaut 0,25 pt (indicatif)." }, ...VF([
    ["le raccourcissement de la bande claire", true, `Oui : la bande claire passe de ${fr(G.I0)} à ${fr(G.I1)} graduations, comme le sarcomère.`],
    ["le raccourcissement de la bande sombre", false, `Tu as repris l’idée du ressort. La bande sombre garde ses ${fr(G.A)} graduations dans les deux états.`, "Quelle bande a la longueur des filaments de myosine, et a-t-elle changé ?"],
    ["le raccourcissement des filaments d’actine", false, "Tu as confondu glissement et raccourcissement. Les filaments gardent leur longueur ; ce sont les bandes qui changent, par le recouvrement.", "Les filaments changent-ils de longueur, ou seulement de recouvrement ?"]]) } },
{ cle: "bac-q2", beat: 10, scene: "table", sujet: "décrire des résultats sans les expliquer",
  set: TA({ mode: "milieux", v: 1, vf: 1, tit: "Document : la tension de myofibrilles isolées", sub: "trois milieux" }),
  text: ["Consigne : « Décrivez les résultats, puis déduisez les conditions nécessaires à la contraction. » (0,75 pt, indicatif)", { t: "Quelle est la ligne de description ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Description (0,5 pt, indicatif), sans « parce que ». Déduction (0,25 pt, indicatif) : il faut de l’ATP et son hydrolyse, et du Ca²⁺ libre." }, ...VF([
    ["avec ATP et Ca²⁺ la tension est présente, elle est nulle quand l’hydrolyse est bloquée ou le Ca²⁺ fixé", true, "Oui : la description dit ce qu’on mesure dans chaque milieu, sans l’expliquer."],
    ["avec ATP et Ca²⁺ la tension est présente, elle est nulle quand l’hydrolyse est bloquée, car les têtes ne se réarment plus", false, "Tu as expliqué au lieu de décrire. « Car les têtes ne se réarment plus » est une explication ; la description s’arrête à ce qu’on mesure.", "La description contient-elle un « car » ?"],
    ["quand l’hydrolyse est bloquée la tension est nulle, alors que l’ATP est présent", false, "Tu as décrit un seul milieu. La description couvre les trois : tension présente avec ATP et Ca²⁺, nulle dans les deux autres milieux.", "Combien de milieux le document présente-t-il, et ta ligne les décrit-elle tous ?"]]) } },
{ cle: "bac-q4", beat: 10, scene: "cycle", sujet: "enchaîner les événements de la contraction",
  set: CY({ k: 1, ca: 1, atp: 1, hyd: 1, arr: 0, lab: 0, tit: "Enchaîner les événements", sub: "de l’excitation au glissement" }),
  text: ["Consigne : « Établissez l’enchaînement des événements, de l’excitation au glissement des filaments. » (0,75 pt, indicatif)", { t: "Quel enchaînement ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "L’ATP intervient ensuite : sa fixation décroche les têtes, son hydrolyse les réarme." }, ...VF([
    ["excitation → libération du Ca²⁺ → sites découverts → accrochage des têtes → glissement des filaments", true, "Oui : le Ca²⁺ découvre les sites, les têtes s’accrochent, puis pivotent : les filaments glissent."],
    ["excitation → hydrolyse de l’ATP → libération du Ca²⁺ → accrochage des têtes → glissement des filaments", false, "Tu as pris l’ATP pour le déclencheur. C’est l’excitation qui libère le Ca²⁺ ; sans Ca²⁺, les sites restent couverts.", "Qu’est-ce qui découvre les sites de l’actine, et à quel moment ?"],
    ["excitation → libération du Ca²⁺ → accrochage des têtes → sites découverts → glissement des filaments", false, "Tu as accroché les têtes avant de découvrir les sites. Une tête ne s’accroche qu’à un site déjà découvert par le Ca²⁺.", "Une tête peut-elle s’accrocher à un site que la tropomyosine recouvre encore ?"]]) } },
{ cle: "bac2-q1", beat: 10, scene: "table", sujet: "comparer, puis déduire une voie à partir d’un tableau",
  set: TA({ mode: "fibres", v: 2, vf: 1, tit: "Document : les deux types de fibres", sub: "plus il y a de « + », plus la valeur est élevée" }),
  text: ["Consigne : « Comparez les deux types de fibres et déduisez la voie dominante de chacun. » (1 pt, indicatif)", { t: "Quelle est la ligne de déduction ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une bonne copie compare d’abord, ligne à ligne, puis déduit une voie par type : 0,5 pt pour chaque partie (indicatif)." }, ...VF([
    ["type I : aérobie, car riche en enzymes de Krebs ; type II : anaérobie, car riche en LDH", true, "Oui : la ligne déduit une voie par type et la justifie par une donnée du tableau."],
    ["type I : anaérobie, car pauvre en LDH ; type II : aérobie, car très riche en LDH", false, "Tu as lu la LDH comme la marque de la respiration. La LDH est une enzyme de la fermentation lactique : forte dans le type II, qui fermente.", "La LDH intervient dans quelle voie ?"],
    ["type I : aérobie, car pauvre en LDH ; type II : aérobie aussi, mais moins vite", false, "Tu as lu « + » comme une lenteur. Dans le type II, les enzymes du cycle de Krebs n’ont qu’un « + » : la respiration n’y domine pas.", "Que dit la ligne des enzymes du cycle de Krebs pour le type II ?"]]) } },
{ cle: "bac2-q2", beat: 10, scene: "fibre", sujet: "montrer qu’un muscle n’est pas adapté à un effort",
  set: FB({ n: 3, nm: 0, cp: 1, tit: "Document : une coupe de muscle", sub: "d’un jeune athlète (schéma redessiné)" }),
  text: ["Une coupe montre les fibres de type I et de type II ; la légende donne leur teinte.", "Consigne : « Montrez que ce muscle n’est pas adapté aux efforts prolongés. » (0,5 pt, indicatif)", { t: "Quelle est la ligne qui le montre ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une ligne complète va de la donnée à la conclusion : la proportion des fibres avec la voie dominante, puis l’effort auquel le muscle est adapté (0,25 pt chacune, indicatif)." }, ...VF([
    ["prédominance des fibres de type II, donc voie anaérobie dominante, non adaptée aux efforts prolongés", true, "Oui : la coupe montre une majorité de fibres de type II ; elles fermentent et s’épuisent vite."],
    ["prédominance des fibres de type I, donc voie aérobie dominante, non adaptée aux efforts prolongés", false, "Tu as inversé les types I et II à la lecture de la légende. Les fibres de type I sont ici les moins nombreuses.", "Quelle teinte est la plus fréquente sur la coupe, et de quel type est-elle ?"],
    ["prédominance des fibres de type II, plus faibles, donc non adaptée aux efforts prolongés", false, "Tu as pris « type II » pour « faible ». Ces fibres sont rapides ; c’est leur fatigue rapide, liée à la fermentation, qui les rend inadaptées.", "Une fibre peu endurante est-elle forcément faible ?"]]) } },
{ cle: "bac-p1", beat: 10, scene: "cycle", sujet: "apparier des éléments du mécanisme à leur fonction",
  set: CY({ k: 0, ca: 0, atp: 1, hyd: 1, arr: 0, lab: 0, tit: "Partie I : restitution des connaissances", sub: "un appariement" }),
  text: ["Partie I, appariement : relie chaque élément de la liste 1 à sa fonction dans la liste 2 (0,25 pt par couple, indicatif).", { t: "Quels sont tes quatre couples ?", fort: true }],
  html: () => `<div class="mu-app"><ol><li>Ca²⁺</li><li>ATP</li><li>phosphocréatine</li><li>troponine</li></ol><ul><li>porte le site de fixation du Ca²⁺ et déplace la tropomyosine</li><li>se fixe sur la tête de myosine et la décroche de l’actine</li><li>donne son phosphate à l’ADP</li><li>se fixe sur la troponine</li></ul></div>`,
  pari: { label: LB("Tes couples ?"), apres: { html: "Un appariement se note couple par couple : une erreur n’en fait pas perdre d’autres." }, ...VF([
    ["(1, d) ; (2, b) ; (3, c) ; (4, a)", true, "Oui : le Ca²⁺ se fixe sur la troponine, l’ATP décroche la tête, la phosphocréatine donne son phosphate, la troponine porte le site du Ca²⁺."],
    ["(1, b) ; (2, d) ; (3, c) ; (4, a)", false, "Tu as pris le Ca²⁺ pour ce qui décroche la tête. Le Ca²⁺ se fixe sur la troponine ; c’est l’ATP qui décroche la tête.", "Quelle molécule se fixe sur la troponine : le Ca²⁺ ou l’ATP ?"],
    ["(1, d) ; (2, c) ; (3, b) ; (4, a)", false, "Tu as inversé l’ATP et la phosphocréatine. La phosphocréatine donne son phosphate à l’ADP ; l’ATP se fixe sur la tête et la décroche.", "Qui donne son phosphate à l’ADP : l’ATP ou la phosphocréatine ?"]]) } },

/* ===== 11. bilan ===== */
{ cle: "fin", beat: 11, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: ["Fin de la leçon « Le muscle strié squelettique »."], html: () => finHTML() },
];

/* ---------- les parties ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Le myogramme", court: "Myogramme" },
  { name: "Dans la fibre", court: "Fibre" }, { name: "Le sarcomère se raccourcit", court: "Sarcomère" }, { name: "Le moteur moléculaire", court: "Moteur" },
  { name: "Retour à l’énigme", court: "Retour" }, { name: "Chaleur et consommation", court: "Chaleur" }, { name: "Régénérer l’ATP", court: "ATP" },
  { name: "Deux types de fibres", court: "Fibres" }, { name: "Au bac", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  myogramme: { t: "myogramme", d: "L’enregistrement de la tension d’un muscle au cours du temps, quand on le stimule." },
  atp: { t: "ATP", d: "Une petite molécule présente dans toutes les cellules vivantes. Tu l’as rencontrée dans la leçon sur la respiration." },
  rigidite: { t: "rigidité cadavérique", d: "Le raidissement des muscles après la mort. Pour aller plus loin : c’est un fait d’observation que la leçon explique ensuite ; il n’est pas à savoir pour lui-même." },
  reticulum: { t: "réticulum sarcoplasmique", d: "Un réseau de la cellule musculaire qui stocke les ions Ca²⁺ et les libère quand le muscle est excité." },
  myofibrille: { t: "myofibrille", d: "Un cylindre très fin, qui parcourt la fibre dans sa longueur. Elle est faite d’une suite de sarcomères, d’où l’aspect strié de la fibre." },
  sarcomere: { t: "sarcomère", d: "L’unité de la myofibrille, entre deux stries Z. Il contient les filaments d’actine et de myosine." },
  glissement: { t: "glissement des filaments", d: "Les filaments d’actine glissent le long des filaments de myosine, sans changer de longueur : le sarcomère raccourcit. L’idée a été proposée en 1954 par deux équipes, A. Huxley et Niedergerke d’une part, H. Huxley et Hanson d’autre part." },
  phosphocreatine: { t: "phosphocréatine", d: "Une réserve du muscle : elle donne un phosphate à l’ADP et refait ainsi de l’ATP, sans dioxygène." },
  glycogene: { t: "glycogène", d: "La réserve de glucose du muscle et du foie : une très longue molécule faite de glucoses attachés. Au repos, la cellule en fabrique ; pendant l’effort, elle le découpe pour récupérer du glucose. Chaque sens a son enzyme : si l’une manque, la réserve ne se fait pas, ou ne sert plus." },
  myoglobine: { t: "myoglobine", d: "Une protéine du muscle qui fixe le dioxygène et lui donne sa couleur rouge. Pour aller plus loin : les fibres de type I en sont riches." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
const FIN = [
  ["les filaments glissent, ils ne raccourcissent pas", "A garde sa longueur ; I et H raccourcissent"],
  ["le Ca²⁺ découvre, l’ATP décroche, l’hydrolyse réarme", "sans ATP, les têtes restent accrochées"],
  ["secousse, tétanos imparfait, tétanos parfait", "la fusion vient de la fréquence"],
  ["trois voies refont l’ATP, ensemble", "le type d’effort choisit celle qui domine"],
  ["type I : aérobie ; type II : anaérobie", "la proportion des deux dit l’effort adapté"],
];
function finHTML() {
  const P = [
    ["bande-constante", "les filaments pris pour des ressorts", "l’exercice « Mesurer un sarcomère »"],
    ["atp-decroche", "la fixation et l’hydrolyse de l’ATP confondues", "l’exercice « Les conditions de la contraction »"],
    ["calcium", "le Ca²⁺ pris pour une source d’énergie", "l’exercice « Le mécanisme de la contraction »"],
    ["tetanos", "la fusion prise pour de la fatigue", "l’exercice « Lire un myogramme »"],
    ["chaleur", "la chaleur prise pour un frottement", "l’exercice « Chaleur et consommation d’un muscle »"],
    ["trente-secondes", "les voies prises pour un relais", "l’exercice « Les voies de régénération de l’ATP »"],
    ["type-ii", "les fibres de type II prises pour des fibres faibles", "l’exercice « Les deux types de fibres »"],
  ];
  // un pari n'a pas de propriété `ok` (il n'est jamais noté) : ctx.juste y rendrait toujours faux ; on compare le choix à la bonne prévision
  const PREVU = { "bande-constante": 0, "atp-decroche": 0, "trente-secondes": 0 };
  const res = P.map(([k]) => (k in PREVU ? (ctx.rep(k) == null ? null : ctx.rep(k) === PREVU[k]) : ctx.juste(k)));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("rigidite") != null) paris.push(r("rigidite") === 1 ? "tu avais vu les muscles se raidir" : "la raideur des muscles sans ATP t’a surpris");
  if (r("bande-constante") != null) paris.push(r("bande-constante") === 0 ? "tu avais vu que la bande sombre garde sa longueur" : "la bande sombre qui garde sa longueur t’a surpris");
  if (r("atp-decroche") != null) paris.push(r("atp-decroche") === 0 ? "tu avais vu que l’ATP décroche la tête" : "l’ATP qui décroche la tête t’a surpris");
  if (r("stock-atp") != null) paris.push(r("stock-atp") === 1 ? "tu avais vu l’ATP rester presque constant" : "l’ATP presque constant t’a surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P[i][1]} » : ${P[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const exos = P.map(([, piege, ex]) => `${piege} : ${ex}`);
  const suite = ["la phase de la respiration et de la fermentation, dans la leçon qui précède celle-ci", "ce que tu as fait ici couvre les capacités du programme sur le muscle strié squelettique"];
  return ty(`<p class="mu-res">${ligne}</p><a class="lien-exos" href="/pilote/muscle/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `${plan ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Piège par piège</div><ol>${exos.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
    + `<div class="next"><div class="pari-k">La suite</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div></details>`);
}

/* ---------- scènes ---------- */
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O, FIN);

/* ---------- contrôles par étape ---------- */
S.sch = { sarc: 0, myof: 0, bilan: 0, ordre: 0 }; S.ko = { sarc: new Set(), myof: new Set(), bilan: new Set(), ordre: new Set() };
S.regVus = new Set(); S.fi = 0; S.dg = { c: 0, max: 0, fini: false };
const resetS = () => { S.sch = { sarc: 0, myof: 0, bilan: 0, ordre: 0 }; S.ko = { sarc: new Set(), myof: new Set(), bilan: new Set(), ordre: new Set() }; S.regVus = new Set(); S.fi = 0; S.dg = { c: 0, max: 0, fini: false }; };
let minuteur = 0;
// les manipulations « légender » et « ranger » : un repère à la fois, l'élève choisit sa légende ; une légende fausse reçoit un indice et se grise
function repere(id, scene, LEG, { ordre = false, fini, prop = "pl" }) {
  const items = () => (ordre ? ORDRE_AFFICHE.map((i) => LEG[i]) : [...LEG].sort((a, b) => a.t.localeCompare(b.t, "fr")));
  return {
    html: () => `<div class="ctl mu-ctl"><div class="mu-chips" role="group" aria-label="${ordre ? "Les quatre temps" : "Les légendes"}">${items().map((l) => `<button type="button" class="ctl-btn mu-chip" data-leg="${esc(l.t)}">${ty(l.t)}</button>`).join("")}</div></div><p class="ctl-note" id="${id}-fb" aria-live="polite"></p>`,
    init() {
      const sc = scenes[scene];
      const sync = (msg) => {
        const n = S.sch[id], f = n >= LEG.length;
        sc.p[prop] = n; sc.render();
        root.querySelectorAll("[data-leg]").forEach((b) => { const t = b.dataset.leg, place = LEG.findIndex((l) => l.t === t) < n; b.disabled = f || place || S.ko[id].has(t); b.classList.toggle("mu-place", place); });
        $(`#${id}-fb`).innerHTML = ty((msg ? msg + "<br>" : "") + (f ? fini : `${ordre ? "Temps" : "Repère"} ${n + 1} sur ${LEG.length} : ${ordre ? "lequel vient ensuite ?" : "quelle légende ?"}`));
      };
      root.querySelectorAll("[data-leg]").forEach((b) => b.addEventListener("click", () => {
        const n = S.sch[id]; if (n >= LEG.length) return;
        const t = b.dataset.leg, R = LEG[n];
        if (t === R.t) { S.sch[id] = n + 1; S.ko[id] = new Set(); sync(`<b>${n + 1}. ${R.t}</b> : juste.`); if (S.sch[id] >= LEG.length && id === "ordre") rejouer(); ctx.majNav(); }
        else { S.ko[id].add(t); sync(`Pas « ${t} » pour ${ordre ? "le temps" : "le repère"} ${n + 1}. Indice : ${R.i}`); }
      }));
      sync("");
    },
  };
}
// le cycle rejoué dans l'ordre, une fois les quatre temps rangés (k de 0 à 4, l'ATP qui arrive entre le pivot et la fixation)
async function rejouer() {
  const sc = scenes.cycle, vivant = () => ctx.etape() && ctx.etape().cle === "cycle-ordre";
  const pas = [[{ k: 2 }, 2200], [{ arr: 1 }, 1100], [{ k: 3 }, 1700], [{ k: 4 }, 1700]];
  sc.p.k = 0; sc.p.arr = 0; sc.render();
  for (const [p, d] of pas) { if (!vivant()) return; await ctx.tween(sc, p, d); }
}
const CTL = {
  sarc: repere("sarc", "sarcomere", LEG_SARC, { fini: "Les six repères sont légendés : c’est le schéma demandé au bac." }),
  myof: repere("myof", "cycle", LEG_MYOF, { fini: "Le filament fin : actine, tropomyosine, troponine. Le filament épais : des molécules de myosine, dont les têtes dépassent." }),
  bilan: repere("bilan", "bilan", LEG_BILAN, { prop: "nm", fini: "La partie muscle du schéma de synthèse est légendée." }),
  ordre: repere("ordre", "cycle", ORDRE, { ordre: true, fini: "Ce cycle est le schéma du mécanisme demandé au bac." }),
  // freq : l'élève augmente la fréquence, par boutons ou par le curseur ; le nom du régime n'est jamais écrit ici
  freq: { html: () => `<div class="ctl mu-ctl"><label class="mu-cur" for="mu-fcur">Fréquence des stimulations<input id="mu-fcur" type="range" min="0" max="${FREQS.length - 1}" step="1" value="0"></label><button type="button" class="ctl-btn" id="mu-fup">Fréquence plus haute</button><button type="button" class="ctl-btn alt" id="mu-fdown">Plus basse</button></div><p class="ctl-note" id="mu-ffb" aria-live="polite"></p>`,
    init() {
      const sc = scenes.myo, cur = $("#mu-fcur");
      const sync = () => {
        sc.p.f = FREQS[S.fi]; sc.render(); cur.value = String(S.fi); S.regVus.add(REG[S.fi]);
        $("#mu-fup").disabled = S.fi >= FREQS.length - 1; $("#mu-fdown").disabled = S.fi <= 0;
        $("#mu-ffb").textContent = ty(`Niveau ${S.fi + 1} sur ${FREQS.length}.`);
        ctx.majNav();
      };
      $("#mu-fup").addEventListener("click", () => { S.fi = Math.min(FREQS.length - 1, S.fi + 1); sync(); });
      $("#mu-fdown").addEventListener("click", () => { S.fi = Math.max(0, S.fi - 1); sync(); });
      cur.addEventListener("input", () => { S.fi = +cur.value; sync(); });
      sync();
    } },
  // degre : l'élève contracte le sarcomère, cran par cran, jusqu'à ce que H vaille 0, puis le relâche
  degre: { html: () => `<div class="ctl mu-ctl"><button type="button" class="ctl-btn" id="mu-dc">Contracter</button><button type="button" class="ctl-btn alt" id="mu-dr">Relâcher</button></div><p class="ctl-note" id="mu-dfb" aria-live="polite"></p>`,
    init() {
      const sc = scenes.sarcomere;
      const sync = () => {
        const c = S.dg.c; sc.p.c = c; sc.render();
        if (c >= 1 - 1e-9) S.dg.max = 1;
        if (S.dg.max >= 1 && c <= 1e-9) S.dg.fini = true;
        // une fois la limite du modèle atteinte, il ne reste qu'à relâcher ; ensuite les deux sens sont libres
        $("#mu-dc").disabled = c >= 1 - 1e-9 || (S.dg.max >= 1 && !S.dg.fini); $("#mu-dr").disabled = c <= 1e-9;
        $("#mu-dfb").textContent = ty(S.dg.fini ? "A ne bouge jamais. Dans ce modèle, on s’arrête quand H vaut 0." : S.dg.max >= 1 ? "La zone H vaut 0 : dans ce modèle, on ne peut pas aller plus loin. Relâche." : "Contracte jusqu’à la limite du modèle.");
        ctx.majNav();
      };
      $("#mu-dc").addEventListener("click", () => { S.dg.c = Math.min(1, Math.round((S.dg.c + PAS_C) * 1000) / 1000); sync(); });
      $("#mu-dr").addEventListener("click", () => { S.dg.c = Math.max(0, Math.round((S.dg.c - PAS_C) * 1000) / 1000); sync(); });
      sync();
    } },
  // une rédaction ligne à ligne, dans la police de l'interface : les lignes reçoivent leur HTML avant que le noyau n'appelle KaTeX
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("mu-ligne"); } }); } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  plain: (s) => s.replace(/→/g, " puis ").replace(/ΔL/g, "delta L").replace(/Ca²⁺/g, "calcium"),
  demonter() { clearTimeout(minuteur); } };
});
}
