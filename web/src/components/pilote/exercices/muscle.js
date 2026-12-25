// @ts-nocheck
/**
 * Les exercices de la leçon « Le muscle strié squelettique » (V3). Format : voir modele.js.
 * Capacités : svt-svt 1.2.1 à 1.2.9 et 1.3.1 ; svt-pc 1.2.1 à 1.2.9 et 1.3.1 (mêmes libellés, mêmes gabarits).
 *
 * La réponse est CALCULÉE par muscle-outils.js : les bandes du sarcomère par `sarcomere()`, les tracés par
 * `tension()`, `regime()` et `secouseP()`, les courbes d'énergie par `reserves()` et `recuperation()`, les
 * pourcentages de fibres par `coupe()`. Chaque leurre est une erreur classique nommée.
 *
 * VERROU DES SUJETS (plan muscle §10 q. 1) : les gabarits 3 et 7 ne citent aucun sujet et ne
 * tirent que les règles établies par la leçon, et tous les barèmes sont « indicatifs ». Les durées de 15 s et de
 * 75 s ne sont jamais tirées (hors cadre) ; aucune valeur physiologique absolue n'est affichée sans la mention
 * « valeurs d'exercice » ; le gabarit 7 ne nomme aucune molécule réelle. Le gabarit 1 est marqué « entraînement » :
 * aucun sujet lu ne contient de myogramme.
 */
import {
  fr, sarcomere, REPOS, DLMAX, mesureH, echelle, FREQS, REGIMES, regime, TYPES_EFFORT, DOMINANTE_TIREE, EFFORTS, TABLES, coupe, pct, ATP_GLUCOSE,
} from "../muscle-outils.js";
import { figSecousse, figRepete, svgSarc, svgMyofil, svgBilan, svgCoupe, svgReserves, tableHTML, rang } from "../muscle-figures.js";

const CAP = (...ids) => ids.flatMap((id) => [`svt-svt ${id}`, `svt-pc ${id}`]);
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const fmt = (x, d = 2) => String(Number(x.toFixed(d))).replace(".", ",");
const IND = "(barème indicatif)";

/* ---------- 1 : lire un myogramme ---------- */
const NOM_REG = { isolées: "des secousses isolées", imparfait: "un tétanos imparfait", parfait: "un tétanos parfait" };
function optsRegime(h, reg) {
  const fb = {
    isolées: { imparfait: "Tu as vu un tétanos imparfait là où la tension revient à zéro entre deux stimulations : ce sont des secousses isolées.", parfait: "Tu as vu un plateau lisse là où chaque secousse se termine avant la suivante : ce sont des secousses isolées." },
    imparfait: { isolées: "Tu as vu des secousses isolées. La tension ne revient pas à zéro entre deux stimulations : elle ondule, c’est un tétanos imparfait.", parfait: "Tu as confondu tétanos imparfait et tétanos parfait. Le tracé ondule encore : le muscle a le temps de commencer à se relâcher." },
    parfait: { isolées: "Tu as vu des secousses isolées. La tension ne retombe plus : les secousses sont fusionnées.", imparfait: "Tu as confondu tétanos parfait et tétanos imparfait. Le plateau est lisse : le muscle n’a plus le temps de se relâcher." },
  };
  const err = (r) => (r === "isolées" || reg === "isolées" ? "secousse et tétanos confondus" : "tétanos imparfait et parfait confondus");     // l'étiquette suit le couple (bonne réponse, leurre)
  return h.melange(REGIMES.map((r) => (r === reg ? opt(NOM_REG[r], true) : opt(NOM_REG[r], false, fb[reg][r], err(r)))));
}
const ex1 = {
  id: "myogramme", titre: "Lire un myogramme (entraînement)", niveau: 1,
  capacites: [...CAP("1.2.1")],
  erreurs: ["latence et contraction confondues", "secousse et tétanos confondus", "tétanos imparfait et parfait confondus"],
  gen(h) {
    // les fréquences dont le tracé se lit sans équivoque à 390 px : à 6 et à 8 l'ondulation ne fait que 1 à 3 px
    const tl = h.int(2, 4), tp = h.int(2, 3), reg = h.pick(REGIMES), f = h.pick(FREQS.filter((x) => regime(x) === reg && x !== 6 && x !== 8));
    // les trois explications physiologiques, les mêmes quel que soit le tracé : les options de cette question ne donnent pas la réponse de la précédente
    const EXPL = { isolées: "chaque secousse se termine avant la stimulation suivante", imparfait: "le muscle commence à se relâcher entre deux stimulations", parfait: "le muscle n’a plus le temps de se relâcher entre deux stimulations" };
    const pourquoi = REGIMES.map((r) => (r === reg ? opt(EXPL[r], true) : opt(EXPL[r], false, `Tu as expliqué un autre tracé : cette explication est celle de ${NOM_REG[r]}. Ici, (b) montre ${NOM_REG[reg]} : ${EXPL[reg]}.`, r === "isolées" || reg === "isolées" ? "secousse et tétanos confondus" : "tétanos imparfait et parfait confondus")));
    return {
      enonce: `<p>On enregistre la tension d’un muscle (myogramme). (a) : une seule stimulation. (b) : des stimulations répétées, de même intensité. Sur (a), un carreau horizontal représente une durée fixe ; le trait sous le cadre marque la stimulation.</p>`,
      figure: rang(figSecousse("a", tl, tp), figRepete("b", f)),
      questions: [
        { type: "nombre", q: h.pick(["Sur (a), combien de carreaux séparent le trait de stimulation du début de la montée ?", "Sur (a), quel est le temps de latence, en carreaux ?"]), reponse: tl, tol: { abs: 0.6 }, unite: "carreaux", indice: "Le début de la montée est l’endroit où le tracé quitte la ligne de base.", pieges: [{ v: tl + tp, fb: "Tu as lu jusqu’au sommet de la courbe : tu as confondu la latence et la phase de contraction. La latence s’arrête quand la tension commence à monter.", erreur: "latence et contraction confondues" }] },
        { type: "qcm", q: h.pick(["Que montre le tracé (b) ?", "Comment nomme-t-on le tracé (b) ?"]), options: optsRegime(h, reg) },
        { type: "qcm", q: "Pourquoi le tracé (b) a-t-il cette forme ?", options: h.melange(pourquoi) },
      ],
      correction: [
        { t: `Latence : elle va du trait de stimulation au début de la montée, soit ${tl} carreaux sur (a).` },
        { t: `Le tracé (b) montre ${NOM_REG[reg]} : ${reg === "isolées" ? "la tension revient à zéro entre deux stimulations" : reg === "imparfait" ? "la tension ondule sans revenir à zéro" : "la tension forme un plateau lisse"}.` },
        { t: reg === "isolées" ? "Les stimulations sont assez espacées pour que chaque secousse se termine." : reg === "imparfait" ? "À cette fréquence, le muscle commence à se relâcher entre deux stimulations." : "À cette fréquence, le muscle n’a plus le temps de se relâcher : les secousses fusionnent." },
      ],
    };
  },
};

/* ---------- 2 : mesurer un sarcomère ---------- */
const ex2 = {
  id: "sarcomere-mesure", titre: "Mesurer un sarcomère", niveau: 2,
  capacites: [...CAP("1.2.2", "1.2.4")],
  erreurs: ["bandes claire et sombre inversées", "raccourcissement des filaments (ressorts)", "mesure multipliée au lieu d’être divisée par l’échelle", "mesure de l’image prise pour la grandeur réelle", "2 ΔL pour la zone H", "ΔL / 2 pour la zone H"],
  gen(h) {
    // valeurs d'exercice : la leçon travaille en graduations ; ici une échelle tirée donne des micromètres
    let u, bg, cm, c, barreVal, barreCm, Acm, E;
    const R = REPOS;
    do {                                  // deux pièges de même valeur (barre de 2 cm pour 0,5 µm : multiplier ne change rien) : on tire de nouveau
      u = h.pick([0.05, 0.06, 0.08]); bg = h.pick([6, 8, 10]); cm = h.pick([0.2, 0.25, 0.3]); c = h.pick([0.2, 0.4, 0.6, 0.8]);
      barreVal = Number((bg * u).toFixed(2)); barreCm = Number((bg * cm).toFixed(2)); Acm = Number((R.A * cm).toFixed(2)); E = echelle(Acm, barreCm, barreVal);
    } while (Math.abs(E.leurre - Acm) < 1e-6 || Math.abs(E.leurre - E.juste) < 1e-6 || Math.abs(Acm - E.juste) < 1e-6);
    const K = sarcomere(c), mh = mesureH(K.dL);
    const Lcm = Number((R.L * cm).toFixed(2)), L2cm = Number((K.L * cm).toFixed(2)), dH = Number((mh.juste * u).toFixed(3));
    const barre = { grad: bg, etiquette: `${fmt(barreVal)} µm` };
    const Aum = Number(E.juste.toFixed(2));
    return {
      enonce: `<p>Deux images schématisées d’un même sarcomère, relâché puis contracté (valeurs d’exercice). Sur l’image, la barre d’échelle mesure ${fmt(barreCm)} cm et représente ${fmt(barreVal)} µm. À l’état relâché, le sarcomère mesure ${fmt(Lcm)} cm et sa bande sombre ${fmt(Acm)} cm. À l’état contracté, le sarcomère mesure ${fmt(L2cm)} cm.</p>`,
      figure: rang(svgSarc(0, { nom: "relâché", barre }), svgSarc(c, { nom: "contracté", barre })),
      questions: [
        { type: "nombre", q: "Quelle est la longueur réelle de la bande sombre du sarcomère relâché, en µm ?", reponse: Aum, tol: { rel: 0.03 }, unite: "µm", indice: "La barre d’échelle donne la correspondance entre des cm sur l’image et des µm réels.", pieges: [{ v: Number(E.leurre.toFixed(2)), fb: "Tu as multiplié au lieu de diviser par l’échelle. On divise la mesure par la longueur de la barre, puis on multiplie par la valeur qu’elle représente.", erreur: "mesure multipliée au lieu d’être divisée par l’échelle" }, { v: Acm, fb: "Tu as pris la mesure de l’image pour la grandeur réelle. Les cm de l’image sont agrandis : il faut passer par la barre d’échelle.", erreur: "mesure de l’image prise pour la grandeur réelle" }] },
        { type: "qcm", q: "Quelle bande garde sa longueur entre les deux états ?", options: h.melange([opt("la bande sombre", true), opt("la bande claire", false, "Tu as inversé la bande claire et la bande sombre. La bande claire raccourcit ; c’est la bande sombre, qui a la longueur des filaments de myosine, qui ne change pas.", "bandes claire et sombre inversées"), opt("aucune : toutes les bandes raccourcissent, comme des ressorts", false, "Tu as repris l’idée du ressort. Les filaments gardent leur longueur ; seules la bande claire et la zone H raccourcissent.", "raccourcissement des filaments (ressorts)")]) },
        { type: "nombre", q: "De combien la zone H a-t-elle raccourci, en µm ?", reponse: dH, tol: { rel: 0.03 }, unite: "µm", indice: "Quels filaments bordent la zone H, et lesquels changent de longueur ? Convertissez ensuite avec l’échelle.", pieges: [{ v: Number((mh.leurres[0] * u).toFixed(3)), fb: "Tu as compté le déplacement de chaque côté en plus du raccourcissement du sarcomère. H perd exactement ce que perd le sarcomère, pas le double.", erreur: "2 ΔL pour la zone H" }, { v: Number((mh.leurres[1] * u).toFixed(3)), fb: "Tu n’as compté qu’un côté du sarcomère. La zone H est bordée par les actines des deux côtés : elle perd ce que perd le sarcomère entier.", erreur: "ΔL / 2 pour la zone H" }] },
      ],
      correction: [
        { t: `La bande sombre mesure ${fmt(Acm)} / ${fmt(barreCm)} × ${fmt(barreVal)} = ${fmt(Aum)} µm.` },
        { t: "La bande sombre garde sa longueur : elle a la longueur des filaments de myosine, qui ne raccourcissent pas." },
        { t: `Le sarcomère raccourcit de ${fmt(Number((Lcm - L2cm).toFixed(2)))} cm, soit ${fmt(dH, 3)} µm ; la zone H raccourcit autant : I = L − A et H = L − 2 × (longueur d’actine) perdent la même longueur.` },
      ],
    };
  },
};

/* ---------- 3 : les conditions de la contraction ---------- */
const MIL = {
  atp: { nom: "ATP seul", contr: false, why: "les sites de l’actine restent couverts" },
  ca: { nom: "Ca²⁺ seul", contr: false, why: "les têtes restent accrochées à l’actine" },
  atpca: { nom: "ATP et Ca²⁺", contr: true },
  poison: { nom: "ATP, Ca²⁺ et poison de l’hydrolyse", contr: false, why: "les têtes ne se redressent plus" },
};
const ex3 = {
  id: "conditions-contraction", titre: "Les conditions de la contraction", niveau: 2,
  capacites: [...CAP("1.2.3", "1.2.4")],
  erreurs: ["fixation et hydrolyse de l’ATP confondues", "Ca²⁺ pris pour une source d’énergie", "une condition oubliée", "expliquer au lieu de décrire", "témoin qui change deux facteurs", "un milieu sur trois décrit"],
  gen(h) {
    const autres = h.melange(["atp", "ca", "poison"]).slice(0, 2), ids = h.melange(["atpca", ...autres]), K = autres[0];
    const dit = (id) => `${MIL[id].nom} : ${MIL[id].contr ? "contraction" : "pas de contraction"}`;
    const ligneJuste = ids.map(dit).join(" ; ");
    const expl = ids.map((id) => (id === autres[1] ? `${dit(id)}, car ${MIL[id].why}` : dit(id))).join(" ; ");
    // l’explication porte sur le milieu que la question b n’interroge pas
    const part = [dit(ids[0]), dit(ids[1])].join(" ; ");
    const lignes = [opt(ligneJuste, true), opt(expl, false, "Tu as expliqué au lieu de décrire. La description dit ce qu’on observe dans chaque milieu ; le « car » est une explication, qui vient après.", "expliquer au lieu de décrire"), opt(part, false, "Tu as décrit seulement deux milieux sur trois. La description couvre tous les milieux du document.", "un milieu sur trois décrit")];
    const DED = {
      atp: [opt("la présence de Ca²⁺ est nécessaire", true), opt("la présence d’ATP est nécessaire", false, "Tu as retenu la condition que ces deux milieux partagent. L’ATP est présent dans les deux : ce qui change, c’est le Ca²⁺.", "une condition oubliée"), opt("le Ca²⁺ fournit l’énergie de la contraction", false, "Tu as pris le Ca²⁺ pour une source d’énergie. Il découvre les sites de l’actine ; l’énergie vient de l’hydrolyse de l’ATP.", "Ca²⁺ pris pour une source d’énergie")],
      ca: [opt("la présence d’ATP est nécessaire", true), opt("la présence de Ca²⁺ est nécessaire", false, "Tu as retenu la condition que ces deux milieux partagent. Le Ca²⁺ est présent dans les deux : ce qui change, c’est l’ATP.", "une condition oubliée"), opt("l’ATP fixé suffit : son hydrolyse est inutile", false, "Tu as confondu fixation et hydrolyse de l’ATP. La fixation décroche la tête ; sans ATP, rien ne la décroche, et la contraction s’arrête.", "fixation et hydrolyse de l’ATP confondues")],
      poison: [opt("l’hydrolyse de l’ATP est nécessaire, pas seulement sa présence", true), opt("la présence d’ATP suffit, son hydrolyse est inutile", false, "Tu as confondu fixation et hydrolyse de l’ATP. L’ATP est présent dans les deux milieux ; seule l’hydrolyse est bloquée, et la contraction s’arrête.", "fixation et hydrolyse de l’ATP confondues"), opt("la présence de Ca²⁺ est nécessaire, pas seulement celle d’ATP", false, "Tu as retenu une condition que ces deux milieux partagent. Le Ca²⁺ est présent dans les deux : ce qui change, c’est l’hydrolyse.", "une condition oubliée")],
    };
    const qs = [
      { type: "qcm", q: "Quelle est la ligne de description des résultats ?", options: h.melange(lignes) },
      { type: "qcm", q: `Que déduit-on de la comparaison de « ${MIL.atpca.nom} » et de « ${MIL[K].nom} » ?`, options: h.melange(DED[K]) },
    ];
    const corr = [{ t: `Description : ${ligneJuste}.` }, { t: `Déduction : en comparant « ${MIL.atpca.nom} » et « ${MIL[K].nom} », ${DED[K][0].t}.` }];
    if (ids.includes("poison") && K !== "poison") {          // le témoin du milieu empoisonné n'est demandé que si Q2 ne les a pas déjà comparés (sinon Q2 donne la réponse de Q3)
      qs.push({ type: "qcm", q: `Pour éprouver l’hypothèse « l’hydrolyse de l’ATP est nécessaire », quel milieu sert de témoin au milieu « ${MIL.poison.nom} » ?`, options: h.melange([opt("ATP et Ca²⁺, sans poison", true), opt("ATP seul, sans poison", false, "Tu as changé deux facteurs à la fois : ce milieu diffère du milieu empoisonné par le Ca²⁺ et par le poison. Un témoin ne diffère que par le facteur qu’on teste.", "témoin qui change deux facteurs"), opt("Ca²⁺ seul, sans poison", false, "Tu as changé deux facteurs à la fois : ce milieu diffère du milieu empoisonné par l’ATP et par le poison. Un témoin ne diffère que par le facteur qu’on teste.", "témoin qui change deux facteurs")]) });
      corr.push({ t: "Témoin : le milieu « ATP et Ca²⁺ » ne diffère du milieu empoisonné que par le poison, le facteur testé." });
    }
    corr.push({ t: `Barème des lignes : décrire d’abord, puis déduire ${IND}.` });
    return { enonce: `<p>Des myofibrilles isolées sont placées dans trois milieux différents. Les milieux possibles sont : ATP seul ; Ca²⁺ seul ; ATP et Ca²⁺ ; ATP, Ca²⁺ et un poison qui bloque l’hydrolyse de l’ATP. Les trois milieux de l’expérience sont : ${ids.map((id) => `« ${MIL[id].nom} »`).join(", ")}. Résultats : contraction dans ${ids.filter((id) => MIL[id].contr).map((id) => `« ${MIL[id].nom} »`).join(", ")} ; pas de contraction dans ${ids.filter((id) => !MIL[id].contr).map((id) => `« ${MIL[id].nom} »`).join(", ")}.</p>`, questions: qs, correction: corr };
  },
};

/* ---------- 4 : le cycle de la tête de myosine et le mécanisme ---------- */
const EVT = ["l’excitation", "la libération du Ca²⁺", "la découverte des sites de l’actine", "l’accrochage de la tête", "le pivot de la tête", "la fixation d’un ATP", "l’hydrolyse de l’ATP"];
const PAIRE_ERR = { "5,6": "fixation et hydrolyse de l’ATP confondues", "3,4": "pivot et accrochage confondus", "0,1": "étapes dans le désordre", "1,2": "étapes dans le désordre", "4,5": "étapes dans le désordre" };
const FONCTIONS = [
  ["le Ca²⁺", "se fixe sur la troponine"], ["la troponine", "déplace la tropomyosine"], ["la tropomyosine", "recouvre ou découvre les sites de l’actine"],
  ["la fixation d’un ATP", "décroche la tête de l’actine"], ["l’hydrolyse de l’ATP", "redresse la tête"], ["le pivot de la tête", "tire l’actine vers le centre"],
];
const DEFS = [
  ["un sarcomère", "l’unité de la myofibrille, entre deux stries Z", ["une cellule musculaire longue, à plusieurs noyaux", "la réponse du muscle à une seule stimulation"], ["fibre et myofibrille confondues", "définition de la secousse prise pour celle du tétanos"]],
  ["une myofibrille", "un cylindre fin, fait d’une suite de sarcomères, dans la fibre", ["une cellule musculaire longue, à plusieurs noyaux", "l’unité contractile limitée par deux stries Z"], ["fibre et myofibrille confondues", "sarcomère et myofibrille confondus"]],
  ["une secousse musculaire", "la réponse du muscle à une seule stimulation", ["la contraction d’un muscle stimulé à une fréquence élevée", "le raccourcissement d’une seule myofibrille"], ["définition de la secousse prise pour celle du tétanos", "secousse et myofibrille confondues"]],
  ["un tétanos parfait", "une contraction continue, sans relâchement entre les stimulations", ["une réponse à une seule stimulation", "une contraction qui se relâche un peu entre deux stimulations"], ["définition de la secousse prise pour celle du tétanos", "tétanos imparfait et parfait confondus"]],
  ["un tétanos imparfait", "une contraction qui se relâche un peu entre deux stimulations", ["une contraction continue, sans relâchement entre les stimulations", "une réponse à une seule stimulation"], ["tétanos imparfait et parfait confondus", "définition de la secousse prise pour celle du tétanos"]],
];
// une affirmation juste et deux fausses sur le même thème ; `sauf` : les formes qui écrivent déjà la réponse sur la même page
const AFFIRMATIONS = [
  { sauf: ["appariement", "ordre"], juste: "Le Ca²⁺ se fixe sur la troponine.", faux: [["Le Ca²⁺ se fixe sur la tête de myosine.", "Tu as mis le Ca²⁺ à la place de l’ATP, la source d’énergie, qui se fixe sur la tête. Le Ca²⁺ se fixe sur la troponine.", "Ca²⁺ pris pour une source d’énergie"], ["Le Ca²⁺ se fixe sur la tropomyosine.", "Tu as échangé troponine et tropomyosine. La troponine fixe le Ca²⁺, puis elle déplace la tropomyosine.", "troponine et tropomyosine inversées"]] },
  { sauf: ["appariement", "ordre"], juste: "La fixation d’un ATP décroche la tête de l’actine.", faux: [["L’hydrolyse de l’ATP décroche la tête de l’actine.", "Tu as confondu fixation et hydrolyse de l’ATP. La fixation décroche la tête ; l’hydrolyse la redresse ensuite.", "fixation et hydrolyse de l’ATP confondues"], ["Le pivot de la tête la décroche de l’actine.", "Tu as cru que la tête lâche l’actine en pivotant. Elle pivote accrochée, et tire l’actine ; c’est la fixation d’un ATP qui la décroche.", "pivot et accrochage confondus"]] },
  { sauf: [], juste: "À la contraction, l’actine et la myosine gardent leur longueur.", faux: [["À la contraction, l’actine raccourcit, la myosine garde sa longueur.", "Tu as repris l’idée du ressort pour l’actine. Les deux filaments gardent leur longueur ; ils glissent l’un sur l’autre.", "ressorts : filaments raccourcis"], ["À la contraction, la myosine raccourcit, l’actine garde sa longueur.", "Tu as repris l’idée du ressort pour la myosine. Les deux filaments gardent leur longueur ; ils glissent l’un sur l’autre.", "ressorts : filaments raccourcis"]] },
  { sauf: ["definir"], juste: "Une fibre musculaire est une seule cellule, à plusieurs noyaux.", faux: [["Une fibre musculaire est une file de cellules, à un noyau chacune.", "Tu as pris les noyaux pour autant de cellules. Une fibre est une seule cellule, à plusieurs noyaux.", "fibre et myofibrille confondues"], ["Une fibre musculaire est une suite de sarcomères, sans noyau.", "Tu as confondu la fibre et la myofibrille. La suite de sarcomères est la myofibrille ; la fibre est la cellule qui la contient.", "fibre et myofibrille confondues"]] },
];
const ex4 = {
  id: "cycle-mecanisme", titre: "Le mécanisme de la contraction", niveau: 2,
  capacites: [...CAP("1.2.4", "1.2.9")],
  erreurs: ["fixation et hydrolyse de l’ATP confondues", "Ca²⁺ pris pour une source d’énergie", "pivot et accrochage confondus", "troponine et tropomyosine inversées", "définition de la secousse prise pour celle du tétanos", "fibre et myofibrille confondues", "tétanos imparfait et parfait confondus", "secousse et myofibrille confondues", "sarcomère et myofibrille confondus", "ressorts : filaments raccourcis", "étapes dans le désordre", "actine et troponine confondues", "actine et tête de myosine confondues", "actine et tropomyosine confondues", "troponine et tête de myosine confondues", "tête et molécule de myosine confondues", "troponine et molécule de myosine confondues", "tropomyosine et tête de myosine confondues"],
  gen(h) {
    const formes = h.melange(["ordre", "appariement", "legende", "definir", "vf"]).slice(0, 3), qs = [], corr = [];
    for (const forme of formes) {
      if (forme === "ordre") {
        const d = h.int(0, 3), n = h.int(4, 5), idx = Array.from({ length: n }, (_, i) => d + i).filter((i) => i < EVT.length);
        const vrai = idx.slice(), swaps = h.melange(vrai.slice(0, -1).map((_, i) => i)), faux = swaps.slice(0, 2).map((i) => { const a = vrai.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; return { a, err: PAIRE_ERR[`${vrai[i]},${vrai[i + 1]}`] || "étapes dans le désordre" }; });
        const txt = (a) => a.map((i) => EVT[i]).join(" → ");
        qs.push({ type: "qcm", q: "Quel est l’enchaînement correct ?", options: h.melange([opt(txt(vrai), true), ...faux.map((f) => opt(txt(f.a), false, "Tu as inversé deux étapes consécutives. Reprends le cycle : le Ca²⁺ découvre les sites, la tête s’accroche et pivote, un ATP se fixe et décroche la tête, son hydrolyse la redresse.", f.err))]) });
        corr.push({ t: `Enchaînement : ${txt(vrai)}.` });
      } else if (forme === "appariement") {
        const pick = h.melange(FONCTIONS).slice(0, 4), lettres = h.melange(pick.map((_, i) => i)), vrai = pick.map((_, i) => lettres[i]);               // la lettre sous laquelle la liste 2 place la fonction de l’élément i
        const L = (a) => a.map((v, i) => `(${i + 1}, ${"abcd"[v]})`).join(" ; ");
        const sw = (p) => { const a = vrai.slice(); p.forEach(([i, j]) => { [a[i], a[j]] = [a[j], a[i]]; }); return a; };
        const err = (i, j) => { const k = [pick[i][0], pick[j][0]].join("|"); return /Ca²⁺/.test(k) && /ATP|pivot/i.test(k) ? "Ca²⁺ pris pour une source d’énergie" : /fixation.*hydrolyse|hydrolyse.*fixation/.test(k) ? "fixation et hydrolyse de l’ATP confondues" : /troponine.*tropomyosine|tropomyosine.*troponine/.test(k) ? "troponine et tropomyosine inversées" : "étapes dans le désordre"; };
        // deux échanges doubles : chaque élément change dans chaque leurre, aucun couple n’est commun aux trois options
        const paires = h.melange([[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]]).slice(0, 2);
        const err2 = (p) => p.map(([i, j]) => err(i, j)).find((e) => e !== "étapes dans le désordre") || "étapes dans le désordre";
        qs.push({ type: "qcm", q: "Quels sont les quatre couples ?", options: h.melange([opt(L(vrai), true), ...paires.map((p) => opt(L(sw(p)), false, "Tu as échangé des couples. Relis chaque élément de la liste 1 et ce qu’il fait réellement dans le mécanisme.", err2(p)))]) });
        corr.push({ t: `Liste 1 : ${pick.map((p, i) => `${i + 1}. ${p[0]}`).join(" ; ")}. Liste 2 : ${lettres.map((l, i) => i).map((i) => `${"abcd"[i]}. ${pick[lettres.indexOf(i)][1]}`).join(" ; ")}.` });
        corr.push({ t: `Couples : ${L(vrai)}.` });
        qs[qs.length - 1].q = `Liste 1 : ${pick.map((p, i) => `${i + 1}. ${p[0]}`).join(" ; ")}. Liste 2 : ${[0, 1, 2, 3].map((i) => `${"abcd"[i]}. ${pick[lettres.indexOf(i)][1]}`).join(" ; ")}. Quels sont les quatre couples ?`;
      } else if (forme === "legende") {
        const R = h.melange([["actine", "une molécule d’actine"], ["tropo", "la tropomyosine"], ["trop", "la troponine"], ["mol", "une molécule de myosine"], ["tete", "une tête de myosine"]]), cible = R[0], autres = R.slice(1);
        const FAUX_LEG = {
          actine: [["la troponine", "actine et troponine confondues"], ["une tête de myosine", "actine et tête de myosine confondues"]],
          tropo: [["la troponine", "troponine et tropomyosine inversées"], ["une molécule d’actine", "actine et tropomyosine confondues"]],
          trop: [["la tropomyosine", "troponine et tropomyosine inversées"], ["une tête de myosine", "troponine et tête de myosine confondues"]],
          mol: [["une tête de myosine", "tête et molécule de myosine confondues"], ["la troponine", "troponine et molécule de myosine confondues"]],
          tete: [["une molécule de myosine", "tête et molécule de myosine confondues"], ["la tropomyosine", "tropomyosine et tête de myosine confondues"]],
        }[cible[0]];
        qs.push({ type: "qcm", q: "Quelle est la légende du repère numéroté 1 ?", figure: undefined, options: h.melange([opt(cible[1], true), ...FAUX_LEG.map(([t, e]) => opt(t, false, `Tu as nommé le repère d’après un autre élément du schéma. Ici, c’est ${cible[1]}.`, e))]) });
        qs[qs.length - 1].q += " (voir le schéma)";
        corr.push({ t: `Repère 1 : ${cible[1]}.` });
        h.__legende = cible[0]; void autres;
      } else if (forme === "definir") {
        const [mot, juste, fausses, errs] = h.pick(DEFS);
        qs.push({ type: "qcm", q: `Quelle est la définition de « ${mot} » ?`, options: h.melange([opt(juste, true), ...fausses.map((t, i) => opt(t, false, `Tu as donné la définition d’un autre terme. ${mot[0].toUpperCase() + mot.slice(1)} : ${juste}.`, errs[i]))]) });
        corr.push({ t: `Définition : ${mot} est ${juste}.` });
      } else {
        const { juste, faux } = h.pick(AFFIRMATIONS.filter((x) => !x.sauf.some((f) => formes.includes(f))));
        qs.push({ type: "qcm", q: "Quelle affirmation est exacte ?", options: h.melange([opt(juste, true), ...faux.map(([t, fb, e]) => opt(t, false, fb, e))]) });
        corr.push({ t: `Affirmation exacte : ${juste}` });
      }
    }
    const leg = h.__legende;
    return { enonce: `<p>Trois questions sur le mécanisme de la contraction du muscle strié squelettique.</p>`, figure: leg ? svgMyofil([{ id: leg, n: 1 }]) : undefined, questions: qs, correction: corr };
  },
};

/* ---------- 5 : les voies de régénération de l'ATP ---------- */
const ex5 = {
  id: "voies-atp", titre: "Les voies de régénération de l’ATP", niveau: 2,
  capacites: [...CAP("1.2.7", "1.2.8", "1.3.1")],
  erreurs: ["ATP non refait pendant l’effort", "phosphocréatine oubliée", "relais strict des voies", "phosphocréatine prise pour un carburant direct", "consommation de O₂ liée au mouvement seul", "respiration externe et respiration cellulaire confondues", "observer au lieu d’éprouver", "poison pris pour une source d’énergie", "Ca²⁺ pris pour une source d’énergie"],
  gen(h) {
    const tirage = h.melange(["sprint", "iodo", "effort", "bilan", "recup"]);
    // « sprint » et « effort » demandent tous deux la voie d’un effort : jamais ensemble
    const variantes = [tirage[0], tirage.slice(1).find((v) => !(["sprint", "effort"].includes(v) && ["sprint", "effort"].includes(tirage[0])))], qs = [], corr = [];
    const figures = [];
    let enonce = "";
    for (const v of variantes) {
      if (v === "sprint") {
        enonce += "<p>Le graphique montre l’ATP et la phosphocréatine d’un muscle pendant un effort maximal, en pourcentage de la valeur de repos.</p>"; figures.push(svgReserves("sprint"));
        qs.push({ type: "qcm", q: "Que montre la courbe d’ATP ?", options: h.melange([opt("l’ATP reste presque constant : il est refait à mesure", true), opt("l’ATP s’effondre : il est consommé sans être refait", false, "Tu as pensé que l’ATP consommé n’est pas refait. La courbe reste presque plate : quelque chose le refait aussi vite qu’il est consommé.", "ATP non refait pendant l’effort"), opt("l’ATP augmente : l’effort en produit plus qu’il n’en consomme", false, "Tu as lu une hausse là où la courbe reste presque plate. L’ATP est consommé, puis refait : sa quantité varie peu.", "ATP non refait pendant l’effort")]) });
        qs.push({ type: "qcm", q: "Quelle voie domine au tout début de cet effort ?", options: h.melange([opt("la phosphocréatine", true), opt("la fermentation lactique", false, "Tu as oublié la phosphocréatine. La fermentation lactique travaille déjà, mais c’est la phosphocréatine qui domine les premières secondes.", "phosphocréatine oubliée"), opt("la respiration cellulaire", false, "Tu as pris la voie qui rapporte le plus d’ATP pour la plus rapide. La phosphocréatine domine les premières secondes, sans dioxygène.", "relais strict des voies")]) });
        corr.push({ t: "L’ATP reste presque constant parce qu’il est refait à mesure ; la phosphocréatine, qui donne son phosphate à l’ADP, le refait la première." });
      } else if (v === "iodo") {
        enonce += "<p>On bloque la fermentation lactique d’un muscle isolé par un poison, puis on le stimule : il se contracte encore.</p>";
        qs.push({ type: "qcm", q: "Que conclure ?", options: h.melange([opt("la contraction a une autre source d’énergie que la fermentation", true), opt("la fermentation est la seule source d’énergie du muscle", false, "Tu as ignoré le résultat : le muscle se contracte alors que la fermentation est bloquée. Une autre source d’énergie existe.", "phosphocréatine oubliée"), opt("le poison apporte lui-même l’énergie de la contraction", false, "Tu as attribué l’énergie au poison. Un poison bloque une voie, il n’apporte pas d’énergie ; l’énergie vient d’une autre voie, comme la phosphocréatine.", "poison pris pour une source d’énergie")]) });
        qs.push({ type: "qcm", q: "Quelle expérience complète le protocole, pour éprouver l’hypothèse « l’énergie vient de la fermentation » ?", options: h.melange([opt("un muscle témoin, non empoisonné, stimulé de la même façon", true), opt("doser l’acide lactique produit par le muscle empoisonné", false, "Tu as observé un résultat attendu au lieu d’éprouver l’hypothèse. Un témoin identique, sans poison, permet de comparer.", "observer au lieu d’éprouver"), opt("laisser le muscle empoisonné au repos", false, "Tu as supprimé la stimulation : sans elle, rien ne peut être comparé. Il faut stimuler le muscle témoin et le muscle empoisonné de la même façon.", "observer au lieu d’éprouver")]) });
        corr.push({ t: "Le muscle se contracte alors que la fermentation est bloquée : l’énergie vient d’une autre source. Il faut un témoin non empoisonné, stimulé de la même façon." });
      } else if (v === "effort") {
        const t = h.pick(DOMINANTE_TIREE), ex = h.pick(EFFORTS[t.id]);
        enonce += `<p>Un effort : ${ex}. Plusieurs voies y participent à la fois, mais l’une d’elles domine.</p>`;
        const bonne = t.voie, autres = ["phosphocréatine", "fermentation lactique", "respiration cellulaire"].filter((x) => x !== (t.id === "bref" ? "phosphocréatine" : "respiration cellulaire"));
        const nom = (x) => (x === "respiration" ? "respiration cellulaire" : x);
        qs.push({ type: "qcm", q: "Quelle voie domine ?", options: h.melange([opt(nom(bonne), true), ...autres.map((x) => opt(x, false, t.id === "bref" ? "Tu as oublié que la phosphocréatine refait l’ATP la première : sur un effort bref et intense, c’est elle qui domine." : "Tu as pris une voie rapide pour celle qui domine sur un effort prolongé : c’est la respiration cellulaire qui y fournit l’ATP.", t.id === "bref" ? (x === "fermentation lactique" ? "phosphocréatine oubliée" : "relais strict des voies") : (x === "phosphocréatine" ? "phosphocréatine prise pour un carburant direct" : "relais strict des voies")))]) });
        corr.push({ t: `Sur ${t.id === "bref" ? "un effort bref et intense" : "un effort modéré et prolongé"}, la voie qui domine est ${t.id === "bref" ? "celle de la phosphocréatine" : "la respiration cellulaire"} ; les trois voies travaillent pourtant ensemble.` });
      } else if (v === "bilan") {
        // « l’ATP » n’est caché que si l’autre variante n’en parle pas sur la même page
        const cache = h.pick(variantes.includes("sprint") ? ["ferm", "resp"] : ["ferm", "resp", "atp"]), NOMS = { ferm: "la fermentation lactique", resp: "la respiration cellulaire", atp: "l’ATP" };
        const VOIES = [["la phosphocréatine", "Tu as pris la phosphocréatine pour une voie qui part du glucose. Elle donne directement son phosphate à l’ADP ; ici, la flèche vient du glucose.", "phosphocréatine prise pour un carburant direct"], ["la respiration externe", "Tu as pris les échanges de gaz dans les poumons pour une voie qui refait l’ATP. La dégradation du glucose se fait dans la cellule.", "respiration externe et respiration cellulaire confondues"]];
        const leurres = cache === "atp"
          ? [["la phosphocréatine", "Tu as pris la phosphocréatine pour le carburant direct de la contraction. Elle sert à refaire la molécule que la contraction consomme : l’ATP.", "phosphocréatine prise pour un carburant direct"], ["le Ca²⁺", "Tu as pris le Ca²⁺ pour une source d’énergie. Il découvre les sites de l’actine ; les deux voies refont l’ATP.", "Ca²⁺ pris pour une source d’énergie"]]
          : VOIES;
        enonce += `<p>Un schéma de synthèse, partie muscle${cache === "atp" ? "" : ` (${fr(ATP_GLUCOSE.fermentation)} ATP et ${fr(ATP_GLUCOSE.respiration)} ATP par glucose)`}.</p>`; figures.push(svgBilan(cache));
        qs.push({ type: "qcm", q: "Quelle est la légende du repère « ? » ?", options: h.melange([opt(NOMS[cache], true), ...leurres.map(([t, fb, e]) => opt(t, false, fb, e))]) });
        corr.push({ t: `Le repère « ? » est ${NOMS[cache]}.` });
      } else {
        enonce += "<p>Le graphique montre la phosphocréatine du muscle après l’effort, avec et sans dioxygène.</p>"; figures.push(svgReserves("recup"));
        qs.push({ type: "qcm", q: "À quoi sert le dioxygène consommé après l’effort ?", options: h.melange([opt("à reconstituer les réserves du muscle", true), opt("à refroidir le muscle échauffé", false, "Tu as pris la respiration pour un moyen de refroidir. Le dioxygène consommé après l’effort sert à reconstituer les réserves.", "consommation de O₂ liée au mouvement seul"), opt("à faire contracter de nouveau le muscle", false, "Tu as lié la consommation de dioxygène au mouvement seul. Après l’effort le muscle ne se contracte plus : il en consomme encore pour reconstituer ses réserves.", "consommation de O₂ liée au mouvement seul")]) });
        corr.push({ t: "La phosphocréatine ne remonte qu’avec du dioxygène : après l’effort, la respiration reconstitue les réserves." });
      }
    }
    corr.push({ t: `Barème : une ligne par voie reconnue ${IND}.` });
    return { enonce, figure: figures.length > 1 ? rang(...figures) : figures[0], questions: qs, correction: corr };
  },
};

/* ---------- 6 : chaleur et consommation ---------- */
const LIGNES6 = [["O₂ consommé", "O₂"], ["glucose consommé", "glucose"], ["chaleur dégagée", "chaleur"]];
const ex6 = {
  id: "phenomenes", titre: "Chaleur et consommation d’un muscle", niveau: 1,
  capacites: [...CAP("1.2.5", "1.2.6")],
  erreurs: ["chaleur prise pour un frottement", "chaleur apportée par le sang", "consommation prise pour un stockage", "consommation prise pour une construction", "valeur de repos lue pour celle du travail"],
  gen(h) {
    const n1 = h.int(2, 3), lignes = h.melange(LIGNES6).slice(0, 2), L = lignes[0];
    const tab = tableHTML(["repos", "contraction"], lignes.map(([nom]) => [nom, [1, n1]]));
    const consomme = lignes.find((l) => l[1] !== "chaleur"), chal = lignes.find((l) => l[1] === "chaleur");
    const OPT1 = L[1] === "chaleur"
      ? [opt("elle est plus élevée au travail : le muscle dégage plus de chaleur", true), opt("elle est identique au repos et au travail : le travail ne change rien", false, "Tu as lu la colonne du repos pour celle du travail. Le tableau compte plus de « + » à la contraction.", "valeur de repos lue pour celle du travail"), opt("elle est plus faible au travail : le muscle se refroidit", false, "Tu as lu les colonnes à l’envers. Au travail, la valeur est plus élevée : le muscle dégage plus de chaleur.", "valeur de repos lue pour celle du travail")]
      : [opt("elle est plus élevée au travail : le muscle consomme plus", true), opt("elle est identique au repos et au travail : le travail ne change rien", false, "Tu as lu la colonne du repos pour celle du travail. Le tableau compte plus de « + » à la contraction.", "valeur de repos lue pour celle du travail"), opt("elle est plus faible au travail : le muscle stocke", false, "Tu as pris la consommation pour un stockage. Au travail, la valeur est plus élevée : le muscle consomme plus.", "consommation prise pour un stockage")];
    const q1 = { type: "qcm", q: `D’après le tableau, que dire de la ligne « ${L[0]} » au travail, par rapport au repos ?`, options: h.melange(OPT1) };
    const filaments = consomme && consomme[1] === "O₂" ? "à construire les filaments, en s’y fixant" : "à construire les filaments du muscle";
    const q2 = consomme ? { type: "qcm", q: `À quoi sert le ${consomme[1] === "O₂" ? "dioxygène" : "glucose"} consommé pendant la contraction ?`, options: h.melange([opt(consomme[1] === "O₂" ? "à oxyder le glucose, pour refaire l’ATP" : "à refaire l’ATP, une fois oxydé", true), opt("à former une réserve, pour plus tard", false, "Tu as pris la consommation pour un stockage. Ce qui est consommé est utilisé : le glucose et le dioxygène servent à refaire l’ATP.", "consommation prise pour un stockage"), opt(filaments, false, "Tu as pris la matière consommée pour un matériau de construction. Les filaments ne se reconstruisent pas à chaque contraction : la matière sert à refaire l’ATP.", "consommation prise pour une construction")]) } : null;
    const q3 = chal ? { type: "qcm", q: "D’où vient la chaleur dégagée pendant la contraction ?", options: h.melange([opt("des réactions chimiques qui fournissent l’énergie", true), opt("du frottement des filaments qui glissent", false, "Tu as attribué la chaleur au mouvement des filaments. Elle vient de l’énergie chimique que la contraction consomme.", "chaleur prise pour un frottement"), opt("du sang chaud qui arrive dans le muscle", false, "Tu as pensé que la chaleur est apportée. Le muscle la produit lui-même.", "chaleur apportée par le sang")]) } : null;
    return { enonce: `<p>Un muscle au repos puis en contraction : plus il y a de « + », plus la valeur est élevée.</p>${tab}`, questions: [q1, q2, q3].filter(Boolean), correction: [{ t: `Au travail, la ligne « ${L[0]} » passe de 1 à ${n1} « + » : le phénomène accompagne la contraction.` }, { t: "La contraction consomme de l’énergie chimique : le muscle oxyde du glucose, avec du dioxygène, pour refaire l’ATP ; une partie de l’énergie est libérée sous forme de chaleur." }] };
  },
};

/* ---------- 7 : les deux types de fibres ---------- */
const LIG7 = TABLES.fibres.rows.filter((r) => !/vitesse|fatigue/.test(r[0]));
const ex7 = {
  id: "fibres-types", titre: "Les deux types de fibres", niveau: 2,
  capacites: [...CAP("1.2.8")],
  erreurs: ["types I et II inversés", "vitesse prise pour la voie", "LDH lue comme la marque de la respiration", "pourcentage de I lu pour celui de II", "conclusion sans « d’après ces données »"],
  gen(h) {
    const pI = h.pick([...Array.from({ length: 17 }, (_, i) => 30 + i), ...Array.from({ length: 17 }, (_, i) => 54 + i)]) / 100, K = coupe(h, pI), I = K.nI, II = K.nII, N = K.N;
    const maj = I > II ? "I" : "II", lignes = h.melange([...LIG7.filter((r) => /^enzymes|^LDH/.test(r[0])), ...h.melange(LIG7.filter((r) => !/^enzymes|^LDH/.test(r[0]))).slice(0, 2)]);      // Krebs et LDH toujours dans le tableau : le feedback s'y appuie
    const delta = h.pick([-0.25, -0.2, 0.2, 0.25]), K2 = coupe(h, Math.min(0.85, Math.max(0.15, pI + delta))), plusI = K2.nI > I;
    const tab = tableHTML(["fibres de type I", "fibres de type II"], lignes);
    const voie = (t) => (t === "I" ? "la respiration (voie aérobie)" : "la fermentation lactique (voie anaérobie)");
    const autre = (t) => (t === "I" ? "II" : "I");
    // la question b porte sur un type tiré au sort, et les options de c ne nomment aucun type : ni l’une ni l’autre ne dit lequel domine dans la coupe
    const tp = h.pick(["I", "II"]), marathon = "au marathon, car la respiration domine dans ses fibres", sprint = "au sprint, car la fermentation domine dans ses fibres";
    const mixte = h.pick(["au marathon, car la fermentation domine dans ses fibres", "au sprint, car la respiration domine dans ses fibres"]);
    const constat = maj === "I" ? "Avant le traitement, le type I est majoritaire : riche en enzymes du cycle de Krebs, il respire et tient un effort prolongé." : "Avant le traitement, le type II est majoritaire : riche en LDH, il fermente et convient à un effort bref.";
    const memeVoie = /respiration/.test(mixte) === (maj === "I");
    const ADAPTE = [opt(maj === "I" ? marathon : sprint, true), opt(maj === "I" ? sprint : marathon, false, `Tu as inversé les types I et II. ${constat}`, "types I et II inversés"),
      opt(mixte, false, memeVoie ? `Tu as trouvé la voie, mais pas l’effort qui lui convient. ${constat}` : `Tu as pris les enzymes d’une voie pour celles de l’autre. ${constat}`, memeVoie ? "vitesse prise pour la voie" : "LDH lue comme la marque de la respiration")];
    const q = [
      { type: "nombre", q: "Quel est le pourcentage de fibres de type I sur la première coupe (avant le traitement) ?", reponse: pct(I, N), tol: { abs: 0.6 }, unite: "%", indice: "Divisez le nombre de fibres de type I par le nombre total de fibres.", pieges: [{ v: pct(II, N), fb: "Tu as lu le pourcentage de fibres de type II. Le type I est l’autre catégorie de la légende.", erreur: "pourcentage de I lu pour celui de II" }] },
      { type: "qcm", q: `Quelle voie domine dans les fibres de type ${tp} ?`, options: h.melange([opt(voie(tp), true), opt(voie(autre(tp)), false, `Tu as inversé les types I et II. Dans le tableau, le type ${tp} est ${tp === "I" ? "riche en enzymes du cycle de Krebs : la respiration y domine" : "riche en LDH : la fermentation y domine"}.`, "types I et II inversés"), opt("la respiration ou la fermentation, selon la vitesse", false, "Tu as lu la vitesse comme une voie. La voie se lit sur les enzymes : cycle de Krebs pour la respiration, LDH pour la fermentation.", "vitesse prise pour la voie")]) },
      { type: "qcm", q: "Avant le traitement, ce muscle est-il mieux adapté à un marathon ou à un sprint ?", options: h.melange(ADAPTE) },
      { type: "qcm", q: "D’après les deux coupes, comment a évolué la proportion de fibres de type I après le traitement ?", options: h.melange([opt(`elle a ${plusI ? "augmenté" : "diminué"} après le traitement`, true), opt(`elle a ${plusI ? "diminué" : "augmenté"} après le traitement`, false, "Tu as lu les coupes à l’envers. Compare le pourcentage avant et après dans l’ordre des coupes.", "pourcentage de I lu pour celui de II"), opt("elle est restée la même après le traitement", false, "Tu as conclu sans t’appuyer sur les données. Compte les fibres de type I des deux coupes : leur nombre n’est pas le même.", "conclusion sans « d’après ces données »")]) },
    ];
    return {
      enonce: `<p>Un tableau compare les deux types de fibres d’un muscle (plus il y a de « + », plus la valeur est élevée). La première coupe compte ${I} fibres de type I et ${II} fibres de type II, soit ${N} fibres. La seconde coupe est celle du même muscle après un traitement (valeurs d’exercice).</p>${tab}`,
      figure: rang(svgCoupe(K, "avant"), svgCoupe(K2, "après")),
      questions: q,
      correction: [{ t: `${I} fibres de type I sur ${N} : ${fmt((100 * I) / N, 1)} %, soit ${pct(I, N)} %.` }, { t: `Dans les fibres de type ${tp}, la voie qui domine est ${voie(tp)}, d’après les enzymes du tableau.` }, { t: `Avant le traitement, le type ${maj} est majoritaire : ce muscle convient ${maj === "I" ? "à un marathon : ses fibres, où la respiration domine, tiennent un effort prolongé" : "à un sprint : ses fibres, où la fermentation domine, sont rapides mais vite fatiguées"}.` }, { t: `D’après ces données, la proportion de fibres de type I a ${plusI ? "augmenté" : "diminué"} : de ${pct(I, N)} % à ${pct(K2.nI, N)} %. Barème indicatif.` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7];
