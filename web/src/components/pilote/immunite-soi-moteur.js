/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le rein du jumeau » : le soi, le non-soi et la première défense (SVT, 2ᵉ Bac, filière SVT), format v3.
 * Plan d'auteur : docs/refonte/specs/immunite-soi.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * docs/sujets/svt/epreuve-{2016-normale,2017-normale,2024-rattrapage,2025-normale,2026-normale}-filiere-svt.md.
 *
 * Sept parties : l'énigme, ce qu'il faut savoir, ce que montre une cellule (la figure-clé), chercher un donneur, la première ligne, le bac, le bilan.
 * Les scènes : immunite-soi-scenes-{a,b,c}.js ; les données et les règles : immunite-soi-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./immunite-soi-autrement";
import { outilsImmunite, THC, CHANCE, fr } from "./immunite-soi-outils";
import { scenesA } from "./immunite-soi-scenes-a";
import { scenesB } from "./immunite-soi-scenes-b";
import { scenesC } from "./immunite-soi-scenes-c";

const FIN = [
  ["Une cellule à noyau montre ce qu’elle fabrique.", "Des peptides, posés sur son CMH."],
  ["Infectée, elle garde le même CMH.", "Des peptides changent : c’est du soi modifié."],
  ["Un greffon est rejeté pour ce qu’il a en plus.", "Un CMH que le receveur n’a pas."],
  ["Une lésion suffit à déclencher l’inflammation.", "Des phagocytes passent du sang au tissu."],
  ["La première défense agit sans attendre.", "Phagocytes et complément : non spécifiques."],
];
const MAILLONS = ["une lésion ou un microbe", "des messagers sont libérés", "les vaisseaux s’élargissent", "plasma et phagocytes sortent", "les phagocytes avalent l’intrus"];

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

const O = outilsImmunite(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O, { FIN, MAILLONS });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const ENONCES = {
  thc: { t: "L’énoncé (2024 rattrapage, exercice 4, question 3)", d: `<p>« Le cannabis (<i>Cannabis sativa</i>) est une plante utilisée comme drogue dont la substance active est le tétrahydrocannabinol (THC). »</p><p>Deux lots de souris, immunisées contre une tumeur. « Lot 1 (témoin) : souris non injectées par le THC. » « Lot 2 : souris injectées par le THC. »</p><p>« Les réactions anti-tumorales font intervenir des molécules appelées cytokines, secrétées par certaines cellules immunitaires. La concentration de l’IFN-γ (type de cytokines secrétées) a été mesurée au niveau de la tumeur et au niveau de la rate chez les souris des deux lots. »</p><p>3. En vous basant sur le document 3, <b>comparez</b> la concentration de l’IFN-γ, au niveau de la tumeur et au niveau de la rate, chez les deux lots de souris, puis <b>dégagez</b> l’effet du THC sur la sécrétion de l’IFN-γ. <b>(1pt)</b></p>`, n: "Le document 3 est le tableau de la scène. Les phrases entre guillemets sont celles du sujet ; le début est résumé." },
  grippe: { t: "L’énoncé (2016 normale, exercice 4, question 1)", d: `<p>« La grippe est une infection virale associée à une réaction inflammatoire au niveau de la muqueuse du nez et de la gorge. En plus de la fièvre, ses principaux symptômes sont un écoulement nasal abondant, des maux de gorge et des migraines. »</p><p>1- <b>En exploitant</b> les données du document 1, <b>décrivez</b> les résultats obtenus et <b>déduisez</b> le type de la réponse immunitaire spécifique développée par l’organisme contre le virus de la grippe. <b>(1 pt)</b></p>`, n: "Le document 1 est la figure de la scène. La déduction demande la suite du cours. Ici, on décrit une courbe : celle du virus." },
  listeria: { t: "L’énoncé (2025 normale, exercice 4, question 1)", d: `<p>« In vitro, des macrophages sont isolés à partir de souris, qui n’ont pas été préalablement infectées par <i>Listeria monocytogenes</i> (souris naïves). Ces macrophages sont ensuite répartis dans deux tubes à essai :</p><ul><li><b>Tube 1</b> : contient les macrophages et la bactérie <i>Listeria monocytogenes</i>.</li><li><b>Tube 2</b> : contient les macrophages et la bactérie <i>Listeria monocytogenes</i> ainsi que, des interleukines sécrétées par les lymphocytes T4 spécifiques à cette bactérie. »</li></ul><p>1. En vous basant sur le document 2, <b>comparez</b> le pourcentage de déstruction de <i>Listeria</i> dans les deux tubes, puis <b>déduisez</b> la condition nécessaire à la destruction de cette bactérie par les macrophages. <b>(1pt)</b></p>`, n: "Le document 2 est la figure de la scène ; les jours sont en abscisse." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail im-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="im-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="im-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const liste = (L) => `<div class="pari-k">Compare avec ta feuille</div><ul class="im-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour] ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est pas le suivant ;
   phrase : les maillons forment une phrase ; P : ce que la scène montre après chaque maillon. */
/** ne se coupe pas en bout de ligne */
const IFN = "<span class=\"im-nc\">IFN-γ</span>";
const CHAINES = {
  "cmh-def": { phrase: 1, M: ["Un ensemble de gènes", "qui contrôlent", "les marqueurs membranaires CMH."], X: [["Un ensemble d’anticorps", "Regarde la figure : à gauche, c’est une région d’un chromosome."], ["les marqueurs des groupes sanguins.", "Les groupes sanguins ont leurs propres gènes, ailleurs. La figure montre autre chose."]], ordre: [2, 0, 3, 1, 4],
    I: ["Commence par dire ce que c’est, à gauche de la figure.", "Que font ces gènes ? Cherche le verbe.", "Finis par ce qu’ils commandent, à droite de la figure."],
    suite: `Le corrigé de 2017 (0,5 pt) :${cite("« ensemble de gènes qui contrôlent les marqueurs membranaires CMH (les protéines CMH). »")}<p>Attention : « CMH » désigne les gènes, et aussi leurs protéines. Dis toujours lequel.</p>` },
  "phago-ordre": { numeros: 1, M: ["adhésion", "ingestion", "digestion", "rejet des débris"], X: [["sécrétion d’anticorps", "Un phagocyte avale. Les anticorps viennent d’autres cellules."]], ordre: [2, 4, 0, 3, 1], P: [{ n: 1 }, { n: 2 }, { n: 3 }, { n: 4 }],
    I: ["Image 1 : la bactérie touche la membrane, sans entrer. Quel mot dit « se coller » ?", "Image 2 : la cellule l’entoure de ses bras. Quel mot dit « faire entrer » ?", "Image 3 : la bactérie est en morceaux, dans une vésicule.", "Image 4 : des morceaux sortent."],
    suite: `<p>L’ensemble s’appelle la <b>phagocytose</b>.</p><p>Parfois, le microbe résiste à la digestion. Tu en verras un au bac.</p>` },
  schema: { M: MAILLONS.map((x) => x), X: [["des anticorps sont sécrétés", "Les anticorps arrivent plusieurs jours après. Ici, tout se passe dans les premières heures."]], ordre: [3, 1, 5, 4, 0, 2], P: MAILLONS.map((_, i) => ({ n: i + 1 })),
    I: ["Pars de ce qui déclenche tout.", "Comment les vaisseaux sont-ils prévenus ?", "Que font alors les vaisseaux ?", "Que laisse passer un vaisseau élargi ?", "Finis par ce que font ces cellules."],
    suite: `<p>Une flèche veut dire « provoque ». Garde ce sens dans tous tes schémas.</p><p>Et le complément ? Il rejoint la chaîne deux fois : il attire les phagocytes, et il marque les microbes à avaler.</p>` },
  "bac24-copie": { phrase: 1, M: [`Au niveau de la tumeur, l’${IFN} est à ${fr(THC.tumeur[1])} pg/ml/500\u00a0mg dans le lot 2,`, `alors qu’il est à ${fr(THC.tumeur[0])} chez le témoin.`, `Au niveau de la rate, il est à ${fr(THC.rate[1])} pg/ml/10⁶\u00a0cellules dans le lot 2,`, `contre ${fr(THC.rate[0])} chez le témoin.`, `Donc le THC diminue la sécrétion de l’${IFN}.`], X: [["et il est faible.", "Faible par rapport à quoi ? Il faut l’autre lot."], [`Donc le THC tue les cellules qui sécrètent l’${IFN}.`, "Le tableau mesure une quantité d’IFN-γ. Il ne dit rien de ces cellules."]], ordre: [3, 0, 5, 1, 6, 2, 4],
    I: ["Commence par la première colonne du tableau.", "Tu as la valeur du lot 2. À quoi la compares-tu ?", "Passe à la deuxième colonne.", "Même geste : la valeur du témoin.", "Après la comparaison, l’effet, en une phrase."],
    suite: `Le corrigé (0,5 + 0,5 pt) :${cite("« La concentration de l’IFN-ɤ dans la rate et dans la tumeur chez le lot 2 est faible par rapport au lot 1 (témoin) dont la concentration est plus forte »", "« La THC entraine la diminution de la sécrétion des IFN-ɤ par certaines cellules immunitaires »")}<p>Il ne cite pas les valeurs. Les écrire rend ta comparaison précise. L’unité est en tête de colonne.</p>` },
  seul16: { phrase: 1, M: ["La concentration du virus augmente rapidement", "jusqu’à une valeur maximale au 2ᵉ jour.", "Elle reste constante jusqu’au 5ᵉ jour,", "puis elle diminue jusqu’à s’annuler au 9ᵉ jour."], X: [["jusqu’à une valeur maximale au 5ᵉ jour.", "Suis la courbe : à quel jour cesse-t-elle de monter ?"], ["car les anticorps détruisent le virus.", "C’est une explication. La question demande de décrire."]], ordre: [2, 0, 4, 1, 5, 3],
    I: ["Commence par la grandeur, et par ce qu’elle fait au début.", "Jusqu’où monte-t-elle, et quel jour ?", "Que fait-elle entre le 2ᵉ et le 5ᵉ jour ?", "Finis par la fin de la courbe."],
    suite: `Le corrigé pour cette courbe (0,25 pt) :${cite("« la concentration du virus dans le sang augmente rapidement pour atteindre une valeur maximale au 2ème jour, et reste constante jusqu’au 5ème jour, ensuite elle diminue jusqu’à ce quelle s’annule au 9éme jour. »")}<p>Quatre temps : le départ, le maximum, le plateau, la fin. Avec un jour à chaque fois.</p><p>Sur ta copie, décris aussi la troisième courbe, celle des anticorps (0,25 pt).</p>` },
};

/* ---------- relier : une question à la fois, les réponses au choix ---------- */
const RELIER = {
  signes: { q: "La cause", paires: [["les vaisseaux s’élargissent", "rougeur et chaleur"], ["du plasma sort des vaisseaux", "gonflement"], ["des nerfs sont stimulés", "douleur"]], X: ["fièvre", "La fièvre touche tout le corps. Ici, on cherche un signe à l’endroit blessé."], ordre: [1, 3, 2, 0], P: [{ lar: 1 }, { pla: 1 }, { ner: 1 }],
    non: ["Plus de sang passe sous la peau. Qu’est-ce que cela change à voir, et à toucher ?", "Du liquide s’ajoute dans le tissu. Que fait son volume ?", "Un nerf envoie un message au cerveau. Lequel ?"], fini: "<b>Quatre signes, trois causes.</b>",
    suite: `<p>C’est la [[inflammation|réaction inflammatoire]]. Une lésion a suffi, sans microbe.</p><p>Les vaisseaux obéissent à des messagers libérés sur place, dont l’[[histamine|histamine]] et les prostaglandines.</p>Au bac 2026, vrai ou faux (0,25 pt), réponse « vrai » :${cite("« Au cours de la réaction immunitaire non spécifique il y a sécrétion des histamines et des prostaglandines. »")}` },
  complement: { q: "Regarde l’image", paires: [["1", "percer la membrane du microbe"], ["2", "marquer le microbe pour qu’il soit avalé"], ["3", "attirer les phagocytes vers le microbe"]], X: ["fabriquer des anticorps", "Ce sont des cellules qui les fabriquent. Que fait cette image ?"], ordre: [2, 0, 3, 1], P: [{ n: 1 }, { n: 2 }, { n: 3 }],
    non: ["Suis la flèche : elle traverse quelque chose.", "Le microbe est entier, et couvert de protéines.", "Suis la flèche : qui se déplace, et vers quoi ?"], fini: "<b>Trois rôles.</b>",
    suite: `<p>Leurs noms : [[cam|complexe d’attaque membranaire]], [[opsonisation|opsonisation]], attraction par C3a et C5a.</p><p>Au bac 2024, rattrapage (0,5 pt), on demande de définir « Les facteurs du complément ». Le corrigé :</p>${cite("« sont des protéines sériques qui, en présence d’antigène, s’activent en cascade et jouent plusieurs rôles dans les réponses immunitaires »")}<p>« Sériques » : du sérum. « En cascade » : chacune active la suivante.</p>` },
};

/* ---------- le tri : une carte à la fois ---------- */
const TAS = ["Soi", "Non-soi", "Soi modifié"];
const CARTES = [
  ["ton globule rouge", 0, "Ses molécules viennent de tes gènes, même sans CMH de classe I.", "Il n’a pas de CMH de classe I. Mais ses autres molécules viennent-elles de tes gènes ?"],
  ["une bactérie", 1, "Ses molécules ne viennent pas de tes gènes.", "Ses molécules viennent-elles de tes gènes ?"],
  ["ta cellule infectée par un virus", 2, "Ton CMH, avec des peptides du virus.", "Regarde les deux : le support, puis ce qu’il porte."],
  ["une cellule de peau d’un inconnu", 1, "Son CMH n’est pas le tien.", "Elle est humaine et saine. Mais son CMH est-il le tien ?"],
  ["ta cellule de foie, en bonne santé", 0, "Ton CMH, avec des peptides de tes protéines.", "Qu’y a-t-il d’étranger sur cette cellule ?"],
  ["ta cellule cancéreuse", 2, "Ton CMH, avec des peptides de protéines anormales.", "Elle vient de toi. Mais ses protéines sont-elles toutes normales ?"],
];

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const neuf = () => {
  S.imCh = {}; for (const k in CHAINES) S.imCh[k] = { pose: [], ko: new Set() };
  S.imRe = {}; for (const k in RELIER) S.imRe[k] = { n: 0, ko: new Set() };
  S.imTr = { n: 0, ko: new Set() }; S.imNb = { err: 0, dit: "", fini: false }; S.imF = {};
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Le rein du jumeau", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "À savoir" }, { name: "Ce que montre une cellule", court: "Cellule" }, { name: "Chercher un donneur", court: "Donneur" },
  { name: "La première ligne", court: "Première ligne" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.imCh[k].pose.length >= CHAINES[k].M.length;
const relierFait = (k) => () => S.imRe[k].n >= RELIER[k].paires.length;
const SCHEMA = "schéma : tailles non réelles";

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "jumeau-pari", beat: 0, scene: "carte", tag: "Boston, 23 décembre 1954", set: { lieu: "boston", r: 0, ti: "Un rein pour Richard", su: "" },
  text: ["Un chirurgien donne à Richard un rein de Ronald, son vrai jumeau. Richard vivra huit ans de plus.", "À l’époque, le rein d’un inconnu est détruit par le corps qui le reçoit.", { t: "Que lit le corps, pour faire la différence ?", fort: true }],
  pari: { tranche: "inconnus", ...BET([
    ["La taille et la forme de l’organe", "Pari noté. Tu y reviens dans la partie « Chercher un donneur »."],
    ["Des molécules, à la surface des cellules", "Pari noté. Tu y reviens dans la partie « Chercher un donneur ».", 1],
    ["L’ADN, dans le noyau des cellules", "Pari noté. Tu y reviens dans la partie « Chercher un donneur »."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "sav-genes", beat: 1, scene: "schema", set: { jeu: "gene", ti: "La même protéine, chez deux personnes", su: "" }, sujet: "le gène, l’allèle, la protéine",
  text: ["Avant de répondre, un rappel : tu en auras besoin pour comprendre l’expérience qui vient.", "Un gène commande une protéine.", { t: "Chez Sami et Lina, une même protéine diffère un peu. D’où vient la différence ?", fort: true }],
  verifie: VF([
    ["De leurs allèles, qui sont différents", true, "Oui : un allèle est une version d’un gène. Deux versions peuvent donner deux protéines un peu différentes."],
    ["De leurs ribosomes, qui sont différents", false, "Un ribosome assemble ce qu’on lui donne à lire. Il est le même chez les deux.", "Le ribosome assemble. Qui lui donne le texte à lire ?"],
    ["De leurs codes génétiques, différents", false, "Le code génétique est le même chez presque tous les êtres vivants. C’est le texte du gène qui change.", "Le code est la règle de lecture. Est-ce la règle qui change, ou le texte ?"]]) },
{ cle: "sav-noyau", beat: 1, scene: "schema", set: { jeu: "rouge", ti: "Deux cellules du corps", su: SCHEMA }, sujet: "le noyau et les gènes",
  text: ["Les gènes sont dans le noyau. En mûrissant, un globule rouge perd le sien.", { t: "Qu’est-ce que ce globule rouge ne peut plus faire ?", fort: true }],
  verifie: VF([
    ["Copier un gène en ARN", true, "Oui : sans noyau, plus de gène à copier. Il ne fabrique plus de nouvelles protéines."],
    ["Transporter du dioxygène", false, "Il le transporte très bien : l’hémoglobine est déjà fabriquée.", "L’hémoglobine est déjà dans la cellule. A-t-elle besoin du noyau ?"],
    ["Circuler dans le sang", false, "Il circule environ quatre mois, poussé par le cœur.", "Qui pousse un globule rouge dans les vaisseaux ?"]]) },

/* ===== 2. ce que montre une cellule ===== */
{ cle: "greffes-lire", beat: 2, scene: "table", set: { T: "greffes", hr: [0, 1], hl: 0 }, sujet: "lire un tableau de greffes",
  text: ["Deux [[souche|souches]] de souris, A et B. On greffe un morceau de peau d’une souris à une autre. L’opération est toujours la même.", { t: "Quelles lignes montrent que l’opération ne suffit pas à faire rejeter ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 500 }], ...VF([
    ["A sur A, et B sur B", true, "Oui : on a opéré, et la peau est gardée. Le rejet a donc une autre cause."],
    ["A sur B, et B sur A", false, "Là, la peau est rejetée. Ces lignes ne disent pas si c’est l’opération ou autre chose.", "Cherche des souris opérées qui gardent la peau."],
    ["A sur A, et A sur B", false, "La première ligne convient. Dans la seconde, la peau est rejetée.", "Une de ces deux lignes convient. Que devient la peau dans l’autre ?"]]) } },
{ cle: "greffes-cause", beat: 2, scene: "table", set: { T: "greffes", hr: [2, 3], hl: 0 }, sujet: "la cause du rejet",
  text: ["Tu as lu. Maintenant, tu déduis.", { t: "Qu’est-ce qui décide du rejet ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 500 }], apres: { html: "Ce qui vient de tes propres gènes, c’est le [[soi|soi]]. Le reste, c’est le [[nonsoi|non-soi]]. Si on greffe à quelqu’un sa propre peau, on parle d’[[autogreffe|autogreffe]] : elle est gardée." }, ...VF([
    ["Des gènes différents chez les deux souris", true, "Oui : entre souris de la même souche, les gènes sont les mêmes et la peau est gardée."],
    ["Une souche plus fragile que l’autre", false, "A rejette la peau de B, et B rejette la peau de A. Aucune n’est plus fragile.", "Compare les deux dernières lignes : une seule souche rejette, ou les deux ?"],
    ["Le passage d’un animal à un autre", false, "« A sur A », ce sont aussi deux animaux. Et la peau est gardée.", "Dans la ligne « A sur A », combien y a-t-il d’animaux ?"]]) } },
{ cle: "region-pari", beat: 2, scene: "schema", set: { jeu: "souches", r: 0, ti: "Deux souches presque identiques", su: "" }, sujet: "la région qui décide",
  text: ["Deux souches de souris ont tous leurs gènes en commun, sauf une petite région d’un chromosome.", { t: "On greffe la peau de l’une sur l’autre. Que devient cette peau ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 600 }], ...BET([
    ["Gardée : presque tous les gènes sont pareils", "Compter les gènes semblait raisonnable. Mais tous ne comptent pas autant : cette région suffit au rejet."],
    ["Gardée : une si petite région change peu la peau", "La peau semble identique, c’est vrai. Pourtant le corps lit cette petite différence."],
    ["Rejetée : toute peau d’un autre animal l’est", "Elle est rejetée, mais pas pour cette raison. Entre souris de la même souche, la peau est gardée."],
    ["Rejetée : cette région suffit à elle seule", "Oui. Dans une expérience réelle de ce type, la peau a tenu neuf jours.", 1]]) } },
{ cle: "cmh-def", beat: 2, scene: "schema", set: { jeu: "cmh", ti: "Du chromosome à la membrane", su: SCHEMA }, ctl: "chaine", need: chaineFaite("cmh-def"), needLabel: "Compose la phrase", sujet: "définir le CMH",
  text: ["Cette région s’appelle le [[cmh|complexe majeur d’histocompatibilité]], ou CMH.", "Au bac 2017, on demande de définir : « Les gènes du complexe majeur d’histocompatibilité. »", { t: "Compose la définition, morceau par morceau.", fort: true }] },
{ cle: "cmh-ou", beat: 2, scene: "cellule", set: { jeu: "quatre", ti: "Quatre cellules et leur CMH", su: SCHEMA }, sujet: "les cellules qui portent le CMH",
  text: ["Chaque petit support est une molécule de CMH, posée sur la membrane.", "Compare ces quatre cellules, dedans et dehors.", { t: "Quelles cellules portent ces molécules ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "On parle de CMH de [[classe1|classe I]]. Presque toutes tes cellules à noyau en portent." }, ...VF([
    ["Celles qui ont un noyau", true, "Oui : le noyau porte les gènes du CMH. Le globule rouge n’en a plus."],
    ["Celles qui défendent le corps", false, "La peau et le rein en portent aussi. Ce ne sont pas des cellules de défense.", "Regarde la cellule du rein : est-elle là pour défendre ?"],
    ["Celles qui circulent dans le sang", false, "Le globule rouge circule, et il n’en porte pas. La peau ne circule pas, et elle en porte.", "Compare les deux cellules du sang entre elles."]]) } },
{ cle: "peptides", beat: 2, scene: "cellule", set: { jeu: "une", vir: 0, pep: 0, ti: "Une cellule en bonne santé", su: SCHEMA }, sujet: "l’origine des peptides",
  text: ["Chaque molécule de CMH porte un petit morceau de protéine : un [[peptide|peptide]].", "Dans la cellule et autour d’elle, tu vois aussi des protéines entières ou des morceaux.", { t: "Compare les formes. D’où viennent les morceaux exposés ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "La cellule pose sans cesse sur son CMH des morceaux de ce qu’elle fabrique. Le corps peut lire le dedans en regardant le dehors." }, ...VF([
    ["Des protéines de la cellule elle-même", true, "Oui : rond, carré, triangle. Les mêmes formes qu’à l’intérieur."],
    ["Des protéines du liquide autour d’elle", false, "Autour, ce sont des losanges. Aucun support n’en porte.", "Quelle forme flotte autour de la cellule ? La vois-tu sur un support ?"],
    ["Des protéines d’une cellule voisine", false, "Rien ne vient d’une voisine ici. Les trois formes exposées sont déjà dans la cellule.", "Cherche les trois formes exposées. Où sont-elles aussi ?"]]) } },
{ cle: "montre-pari", beat: 2, scene: "cellule", set: { jeu: "une", vir: 1, pep: 0, ti: "La même cellule, infectée", su: SCHEMA }, sujet: "ce que montre une cellule infectée",
  text: ["Un virus est entré dans la cellule. Il s’y multiplie.", { t: "Que verra-t-on sur sa membrane ?", fort: true }],
  pari: { reveal: [{ p: { pep: 1 }, d: 1600 }], apres: { html: "Ton CMH avec des peptides étrangers : c’est du [[soimodifie|soi modifié]]. Une cellule cancéreuse aussi montre des peptides anormaux.<br><b>Le support ne change pas. Ce qu’il porte change.</b>" }, ...BET([
    ["Rien de neuf : le virus reste caché dedans", "Le virus est bien dedans. Mais la cellule fabrique ses protéines, et elle montre des morceaux de tout ce qu’elle fabrique."],
    ["Le même CMH, avec des peptides du virus", "Oui : la cellule fabrique les protéines du virus, et elle en montre des morceaux.", 1],
    ["Un autre CMH, avec les mêmes peptides", "C’est l’inverse. Les gènes du CMH n’ont pas changé. Ce sont des morceaux de virus qui arrivent."]]) } },

/* ===== 3. chercher un donneur ===== */
{ cle: "cmh-genes", beat: 3, scene: "cellule", set: { jeu: "famille", vir: 0, pep: 0, ti: "Un gène du CMH, dans une famille", su: SCHEMA }, sujet: "l’expression des allèles du CMH",
  text: ["Le père transmet l’allèle 1, la mère l’allèle 2. Chacun commande une molécule de forme différente.", { t: "Regarde la cellule de l’enfant. Que peux-tu en déduire ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "On dit que les allèles du CMH sont [[codominance|codominants]]. Et il y a plusieurs gènes du CMH, côte à côte sur le chromosome 6." }, ...VF([
    ["Les deux allèles s’expriment", true, "Oui : la cellule porte les deux formes, celle du père et celle de la mère."],
    ["L’allèle dominant s’exprime seul", false, "Si un seul s’exprimait, tu ne verrais qu’une forme. Il y en a deux.", "Combien de formes de support vois-tu sur la cellule ?"],
    ["Un allèle s’exprime, au hasard", false, "Alors la cellule ne porterait qu’une forme. Elle porte les deux.", "Combien de formes de support vois-tu sur la cellule ?"]]) } },
{ cle: "fratrie-pari", beat: 3, scene: "rencontre", set: { jeu: "parents", fill: 0, hl: 0, ti: "Une famille, deux chromosomes 6 par parent", su: "" }, sujet: "la chance dans une fratrie",
  text: ["Un enfant malade cherche un donneur. Ses parents ont chacun deux chromosomes 6 : a et b, c et d.", "Les gènes du CMH sont côte à côte : ils passent en bloc, avec le chromosome.", { t: "Quelle est la chance que sa sœur ait exactement le même CMH que lui ?", fort: true }],
  pari: { sansMarque: "la réponse se compte à l’étape suivante, « fratrie-compte »", ...BET([
    ["C’est sûr : ils ont les mêmes parents", "Pari noté. On compte à l’étape suivante."],
    ["Une chance sur deux", "Pari noté. On compte à l’étape suivante."],
    ["Une chance sur quatre", "Pari noté. On compte à l’étape suivante."]]) } },
{ cle: "fratrie-compte", beat: 3, scene: "rencontre", set: { jeu: "cases", fill: 0, hl: 0, ti: "Les enfants possibles", su: "" }, seq: [{ p: { fill: 4 }, d: 2400, w: 200 }], ctl: "nombre", need: () => S.imNb.fini, needLabel: "Écris la chance", sujet: "compter dans l’échiquier",
  text: ["L’enfant malade a reçu a et c. Les quatre cases ont la même chance.", { t: "Quelle est la chance, en pour cent, que sa sœur soit identique à lui ?", fort: true }] },
{ cle: "hybrides", beat: 3, scene: "table", set: { T: "hybrides", hr: [2, 3], hl: 0 }, sujet: "la règle du rejet",
  text: ["On croise les souches A et B. Leurs petits, A×B, portent les CMH de A et de B.", "On greffe dans les deux sens.", { t: "Quand un greffon est-il rejeté ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 500 }], apres: { html: "Au début, tu as lu : des gènes différents. Tu peux préciser : ce qui compte, c’est ce que le greffon a <b>en plus</b>." }, ...VF([
    ["Quand il porte un CMH absent chez le receveur", true, "Oui : la peau A×B apporte à la souris A le CMH de B. La peau de A n’apporte rien de neuf au petit A×B."],
    ["Quand il lui manque un CMH du receveur", false, "La peau de A n’a pas le CMH de B. Pourtant, le petit A×B la garde.", "Regarde la première ligne : que manque-t-il à cette peau ? Est-elle rejetée ?"],
    ["Quand son CMH diffère de celui du receveur", false, "A et A×B diffèrent dans les deux sens. Mais un seul sens donne un rejet.", "Compare la première et la troisième ligne : la différence est la même. Le résultat aussi ?"]]) } },
{ cle: "abo-lire", beat: 3, scene: "flacons", set: { jeu: "abo", ti: "Deux gouttes du même sang", su: "" }, sujet: "lire un groupe sanguin",
  text: ["Les globules rouges portent d’autres marqueurs : A, B, les deux, ou aucun (groupe O).", "Un sérum anti-A contient des [[anticorps|anticorps]] qui se fixent au marqueur A. Les globules se collent alors en paquets.", { t: "De quel groupe est ce sang ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Du groupe A", true, "Oui : l’anti-A colle ces globules, donc ils portent A. L’anti-B ne trouve rien."],
    ["Du groupe B", false, "Avec anti-B, rien ne se colle. Ces globules ne portent donc pas B.", "Quelle goutte montre des paquets ?"],
    ["Du groupe AB", false, "Il faudrait des paquets dans les deux gouttes.", "Combien de gouttes montrent des paquets ?"],
    ["Du groupe O", false, "Sans marqueur, aucune goutte ne ferait de paquets.", "Que ferait un sang sans marqueur dans la goutte de gauche ?"]]) } },
{ cle: "abo-don", beat: 3, scene: "flacons", set: { jeu: "don", t: 0, ti: "Une transfusion", su: "" }, sujet: "ce que vise le plasma",
  text: ["Un blessé est du groupe O. Ses globules n’ont ni A ni B. Son plasma contient des anti-A et des anti-B.", { t: "On lui passe des globules du groupe A. Que deviennent-ils ?", fort: true }],
  pari: { reveal: [{ p: { t: 1 }, d: 1600 }], apres: { html: "Pour des globules, cherche deux choses : le marqueur <b>du donneur</b>, et l’anticorps <b>du receveur</b>. Des globules O passés à un blessé du groupe B seraient gardés : ils n’ont rien à viser. Deux groupes différents peuvent donc aller ensemble." }, ...BET([
    ["Détruits : son plasma vise le marqueur A", "Oui : les anti-A du blessé se fixent sur les globules reçus. Collés en paquets, ils sont détruits.", 1],
    ["Gardés : le blessé n’a aucun marqueur à viser", "Tu as regardé les marqueurs du blessé. Or ce sont les globules reçus qui sont visés."],
    ["Détruits : deux groupes ne vont jamais ensemble", "Ils sont détruits, mais pas pour cette raison. Des globules O passeraient chez un blessé B."]]) } },
{ cle: "abo-rein", beat: 3, scene: "carte", set: { lieu: "rein", r: 0, ti: "Le même groupe sanguin", su: "aucun traitement contre le rejet" }, sujet: "deux familles de marqueurs",
  text: ["Un malade reçoit le rein d’un inconnu. Ils ont le même groupe ABO. On ne donne aucun traitement.", { t: "Que devient ce rein ?", fort: true }],
  pari: { apres: { html: "Le CMH regroupe les marqueurs <b>majeurs</b>. Le programme appelle les marqueurs ABO les marqueurs <b>mineurs</b>. Mineur ne veut pas dire sans danger : tu viens de le voir." }, ...BET([
    ["Gardé : les deux ont le même groupe", "Le groupe ABO est le bon. Mais les cellules du rein portent aussi un CMH, et celui-ci n’est pas le même."],
    ["Rejeté : un rein n’a pas de marqueurs ABO", "Le rein porte aussi des marqueurs ABO, et ils conviennent. Le problème vient d’ailleurs."],
    ["Rejeté : d’autres marqueurs sont différents", "Oui : le CMH de l’inconnu porte des molécules absentes chez le malade.", 1]]) } },
{ cle: "inconnus", beat: 3, scene: "cellule", set: { jeu: "famille", vir: 0, pep: 0, ti: "Deux allèles, chez un enfant", su: SCHEMA }, sujet: "la diversité du CMH",
  text: ["Deux inconnus n’ont presque jamais le même CMH.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", apres: { get html() { return `${pariJumeau()}Au bac 2024, rattrapage (0,5 pt), les gènes du CMH sont…${cite("« Multi-alléliques avec codominance. »")}Multi-alléliques : beaucoup d’allèles pour chaque gène.`; } }, ...VF([
    ["Chaque gène du CMH a beaucoup d’allèles", true, "Oui : des milliers pour certains. Et il y a plusieurs gènes. Deux inconnus ont très peu de chances de tomber pareil."],
    ["Chaque personne a ses propres gènes du CMH", false, "Nous avons tous les mêmes gènes du CMH. Ce sont les versions qui diffèrent.", "Gène ou allèle : lequel des deux change d’une personne à l’autre ?"],
    ["Chaque infection modifie les gènes du CMH", false, "Une infection change les peptides montrés. Les gènes du CMH restent les mêmes.", "Repense à la cellule infectée : qu’est-ce qui avait changé ?"]]) } },
{ cle: "tri", beat: 3, scene: "cellule", set: { jeu: "une", vir: 0, pep: 0, ti: "Pour comparer : ta cellule, saine", su: SCHEMA }, ctl: "tri", need: () => S.imTr.n >= CARTES.length, needLabel: "Range les six cartes", sujet: "ranger soi et non-soi",
  text: ["Six cartes, trois tas. « C’est étranger » ne suffit pas : cherche quelle molécule le corps verrait.", { t: "Où ranges-tu chaque carte ?", fort: true }] },
{ cle: "rappel", beat: 3, scene: "cellule", tag: "Pause", set: { jeu: "trois", r: 0, ti: "Trois cellules de peau", su: SCHEMA }, sujet: "le support et ce qu’il porte",
  text: ["Sans revenir en arrière. Ce que ces cellules montrent est caché. Tu compares à ta cellule saine deux autres cellules : celle d’un inconnu, et la tienne, infectée.", { t: "Qu’est-ce qui les distingue de ta cellule saine ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["Chez l’inconnu, le CMH ; chez l’infectée, des peptides", true, "Oui : un autre support d’un côté, un autre contenu de l’autre."],
    ["Chez l’inconnu, des peptides ; chez l’infectée, le CMH", false, "C’est inversé. Tes gènes du CMH ne changent pas quand un virus entre.", "Un virus entre dans ta cellule. Change-t-il tes gènes du CMH ?"],
    ["Chez l’inconnu, le CMH ; chez l’infectée, le CMH aussi", false, "Juste pour l’inconnu. Ta cellule infectée, elle, garde ton CMH.", "La première moitié est juste. Reprends la cellule infectée : support, ou contenu ?"]]) } },

/* ===== 4. la première ligne ===== */
{ cle: "epine-pari", beat: 4, scene: "carte", tag: "Messine, 1882", set: { lieu: "larve", r: 0, ti: "Une épine dans une larve", su: "larve d’étoile de mer, au microscope" }, sujet: "l’expérience de l’épine",
  text: ["Metchnikoff glisse une épine de rosier dans une larve d’étoile de mer, transparente. Le lendemain matin, il regarde au microscope.", { t: "Que voit-il ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 2400 }], apres: { html: "Une telle cellule, qui entoure et avale, s’appelle un [[phagocyte|phagocyte]]." }, ...BET([
    ["La larve inchangée : une épine n’est pas un microbe", "Une épine n’est pas un microbe, c’est vrai. Le corps réagit quand même : il est blessé."],
    ["Des cellules mobiles, venues entourer l’épine", "Oui : elles se sont déplacées dans la larve jusqu’à l’intruse.", 1],
    ["Un liquide clair, qui a commencé à dissoudre l’épine", "L’épine est intacte. Ce sont des cellules entières qui sont venues."]]) } },
{ cle: "signes", beat: 4, scene: "carte", set: { lieu: "peau", lar: 0, pla: 0, ner: 0, ti: "Sous la peau, en coupe", su: SCHEMA }, ctl: "relier", need: relierFait("signes"), needLabel: "Relie les trois causes", sujet: "les signes de l’inflammation",
  text: ["Tu te tords la cheville. La peau est intacte, aucun microbe n’est entré. Pourtant elle devient rouge, chaude, gonflée et douloureuse.", { t: "Quel signe vient de quelle cause ?", fort: true }] },
{ cle: "sortie", beat: 4, scene: "table", set: { T: "sortie", hr: [1], hl: 0 }, sujet: "suivre des cellules marquées",
  text: ["On marque 100 phagocytes dans le sang d’un animal. Puis on blesse sa peau, et on cherche où sont les marqués.", { t: "Que peux-tu déduire de ce tableau ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 500 }], apres: { html: "Ils se glissent entre les cellules de la paroi du vaisseau : c’est la [[diapedese|diapédèse]]. L’inflammation fait donc sortir du liquide, et aussi des cellules." }, ...VF([
    ["Des phagocytes passent du sang au tissu", true, "Oui : 60 ont quitté le sang, et on en retrouve 60 dans le tissu."],
    ["Des phagocytes naissent dans le tissu", false, "Des cellules nées dans le tissu ne seraient pas marquées. Or on ne compte que les marquées.", "Où étaient les cellules marquées, au départ ?"],
    ["Des phagocytes meurent dans le sang", false, "Fais le total à chaque heure : toujours 100. Aucun n’a disparu.", "Additionne les deux lignes, à 0 h puis à 24 h."]]) } },
{ cle: "avale-pari", beat: 4, scene: "cellule", set: { jeu: "avale", t: 0, ti: "Un phagocyte, deux espèces de bactéries", su: SCHEMA }, sujet: "ce qu’avale un phagocyte",
  text: ["Deux phagocytes à connaître : le [[macrophage|macrophage]] et le [[neutrophile|polynucléaire neutrophile]].", "L’un d’eux rencontre deux espèces de bactéries. Ce corps ne les a jamais vues.", { t: "Que fait-il ?", fort: true }],
  pari: { reveal: [{ p: { t: 1 }, d: 3000 }], apres: { html: `Cette défense est [[nonspecifique|non spécifique]] : elle n’est pas réservée à un microbe. Au bac 2017, vrai ou faux (0,25 pt), réponse « faux » :${cite("« Les Macrophages reconnaissent spécifiquement les antigènes. »")}` }, ...BET([
    ["Il avale les deux, dès la première rencontre", "Oui : il n’a rien à apprendre avant.", 1],
    ["Il en avale une, celle qu’il sait reconnaître", "Choisir une cible précise, c’est le travail d’autres cellules. Lui avale beaucoup de microbes différents."],
    ["Il attend : il doit d’abord les apprendre", "D’autres défenses ont besoin de plusieurs jours. Celle-ci agit dès les premières heures."]]) } },
{ cle: "phago-ordre", beat: 4, scene: "cellule", set: { jeu: "phago", n: 0, ti: "Une bactérie avalée, en quatre images", su: SCHEMA }, ctl: "chaine", need: chaineFaite("phago-ordre"), needLabel: "Nomme les quatre images", sujet: "les étapes de la phagocytose",
  text: ["Regarde les images 1 à 4, dans l’ordre.", { t: "Donne son nom à chaque image.", fort: true }] },
{ cle: "serum-pari", beat: 4, scene: "flacons", tag: "Bordet, 1895", set: { jeu: "tubes", r: 0, ti: "Trois tubes et des bactéries", su: "" }, sujet: "l’expérience de Bordet",
  text: ["Le [[serum|sérum]] d’un animal immunisé contient des anticorps. Il détruit des bactéries. Chauffé à 55\u00a0°C, il ne les détruit plus.", "Bordet y ajoute un peu de sérum frais, d’un animal jamais immunisé.", { t: "Que deviennent les bactéries ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1000 }], apres: { html: "Les anticorps résistent à cette chaleur. Ce qu’elle détruit, c’est le [[complement|complément]] : des protéines que tout sérum frais contient, même sans infection." }, ...BET([
    ["Elles survivent : cet animal n’est pas immunisé", "Il n’a pas les bons anticorps, c’est vrai. Mais le sérum chauffé les contient encore. Il lui manquait autre chose."],
    ["Elles meurent : ce sérum apporte des anticorps", "Elles meurent, mais pas pour cela : un animal jamais immunisé n’a pas ces anticorps."],
    ["Elles meurent : ce sérum rend ce qui était détruit", "Oui : la chaleur avait enlevé quelque chose que le sérum frais apporte.", 1]]) } },
{ cle: "serum-temoin", beat: 4, scene: "flacons", set: { jeu: "tubes", r: 1, ti: "Trois tubes et des bactéries", su: "" }, sujet: "choisir un tube témoin",
  text: ["Dans le troisième tube, deux liquides sont mélangés. Un doute reste : faut-il vraiment les deux ?", { t: "Quel tube faut-il ajouter pour le savoir ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Des bactéries et le sérum frais seul", true, "Oui : c’est un témoin. S’il ne détruit rien seul, c’est bien le mélange qui agit."],
    ["Des bactéries et le sérum chauffé seul", false, "Ce tube existe déjà : c’est le deuxième.", "Regarde les trois tubes : lequel de ceux proposés existe déjà ?"],
    ["Du sérum frais seul, sans bactéries", false, "Sans bactéries, il n’y a rien à voir détruire.", "Que veux-tu observer dans ce tube ? Y est-ce ?"]]) } },
{ cle: "complement", beat: 4, scene: "schema", set: { jeu: "roles", n: 0, ti: "Ce que fait le complément", su: SCHEMA }, ctl: "relier", need: relierFait("complement"), needLabel: "Relie les trois images", sujet: "les rôles du complément",
  text: ["Au bac 2026 (0,5 pt) : « Citez deux rôles du système du complément. » Voici de quoi en citer trois.", { t: "Que fait le complément sur chaque image ?", fort: true }] },
{ cle: "protocole", beat: 4, scene: "schema", set: { jeu: "produit", ti: "Un produit et une question", su: "situation construite" }, sujet: "construire une expérience",
  text: ["L’inflammation aide-t-elle à éliminer les bactéries, ou non ? On a un produit qui la bloque.", { t: "Quels lots de souris faut-il comparer ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une seule chose change d’un lot à l’autre : le produit. Le reste est pareil. Le lot sans produit est le témoin." }, ...VF([
    ["Deux lots infectés, dont un seul reçoit le produit", true, "Oui : si les bactéries diffèrent, seul le produit peut l’expliquer."],
    ["Deux lots avec le produit, dont un seul est infecté", false, "Le produit est partout : on ne verra pas ce qu’il change.", "On veut l’effet du produit. Qu’est-ce qui doit changer d’un lot à l’autre ?"],
    ["Un lot infecté, observé avant puis après le produit", false, "Les bactéries changent aussi avec le temps. On ne saura pas si c’est le temps ou le produit.", "Entre avant et après, qu’est-ce qui change en plus du produit ?"]]) } },
{ cle: "bloque-pari", beat: 4, scene: "carte", set: { lieu: "souris", r: 0, ti: "On bloque l’inflammation", su: "situation construite" }, sujet: "le rôle de l’inflammation",
  text: ["Deux lots de souris infectées, le même jour. Un seul reçoit le produit qui bloque l’inflammation.", { t: "Deux jours après, combien ces souris ont-elles de bactéries, par rapport aux autres ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: "L’inflammation fait mal, et elle défend. Trop forte ou trop longue, elle peut aussi abîmer : c’est au médecin de décider s’il faut la calmer." }, ...BET([
    ["Moins : l’inflammation les rendait malades", "L’inflammation gêne, c’est vrai. Mais ce sont les bactéries qui rendent malade, et elle amène de quoi les avaler."],
    ["Plus : les phagocytes arrivent moins bien", "Oui : sans vaisseaux élargis, moins de phagocytes sortent du sang.", 1],
    ["Autant : l’inflammation n’est qu’un signe", "Rougeur et douleur sont des signes. Derrière eux, des cellules arrivent et avalent."]]) } },
{ cle: "pont", beat: 4, scene: "cellule", set: { jeu: "pont", ti: "Après la digestion", su: SCHEMA }, sujet: "ce que montre un macrophage",
  text: ["Le macrophage ne jette pas tout. Il pose un morceau de bactérie sur une molécule de son propre CMH, dite de classe II.", "Seules quelques cellules de défense portent cette classe II.", { t: "Que montre-t-il ainsi ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "C’est le même montage que le soi modifié. Mais ce macrophage n’est pas infecté : il a avalé la bactérie. À qui la montre-t-il ? À d’autres cellules de défense, qui, elles, choisissent leur cible. C’est la suite du chapitre." }, ...VF([
    ["Du non-soi, porté par une molécule du soi", true, "Oui : le morceau vient de la bactérie, le CMH vient de toi."],
    ["Du soi, porté par une molécule du non-soi", false, "C’est inversé. La molécule de CMH est fabriquée par ton macrophage.", "D’où vient le support ? Et le morceau ?"],
    ["Du non-soi, porté par une molécule du non-soi", false, "Juste pour le morceau. Le CMH, lui, vient de tes gènes.", "Le morceau est étranger. Et la molécule qui le porte ?"]]) } },
{ cle: "schema", beat: 4, scene: "schema", set: { jeu: "chaine", n: 0, ti: "La première ligne, en un schéma", su: "" }, ctl: "chaine", need: chaineFaite("schema"), needLabel: "Complète la chaîne", sujet: "le schéma de la première défense",
  text: ["Au bac, on peut te demander un schéma. Commence par la chaîne des causes.", { t: "Qu’est-ce qui provoque quoi ?", fort: true }] },

/* ===== 5. au bac ===== */
{ cle: "bac24-geste", beat: 5, scene: "table", tag: "2024 rattrapage", set: { T: "thc", hr: [0, 1], hl: 0 }, sujet: "le premier geste d’une comparaison", html: () => enonce("thc"),
  text: ["Une vraie question du bac. L’[[ifn|IFN-γ]] est un messager des cellules de défense : c’est tout ce qu’il faut en savoir ici.", "On te demande de comparer, puis de dégager un effet.", { t: "Par quoi commences-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 500 }], ...VF([
    ["Repérer ce qui change d’un lot à l’autre", true, "Oui : ici, le THC. Le lot 1 est le témoin, on compare toujours à lui."],
    ["Expliquer comment le THC agit sur la tumeur", false, "On ne te demande pas d’expliquer. Et ce tableau ne le dit pas.", "Relis les deux verbes en gras dans l’énoncé."],
    ["Comparer la tumeur et la rate du lot 1", false, "Les deux colonnes n’ont pas la même unité. On compare les lots, dans une même colonne.", "La question dit « chez les deux lots ». Lesquelles de tes valeurs viennent des deux lots ?"]]) } },
{ cle: "bac24-copie", beat: 5, scene: "table", tag: "2024 rattrapage", set: { T: "thc", hr: [], hl: 0 }, ctl: "chaine", need: chaineFaite("bac24-copie"), needLabel: "Compose la réponse", sujet: "rédiger une comparaison", html: () => enonce("thc"),
  text: ["On écrit la réponse ensemble. Une colonne à la fois, et le témoin à chaque fois.", { t: "Compose la copie, morceau par morceau.", fort: true }] },
{ cle: "seul16", beat: 5, scene: "courbe", tag: "2016 normale", set: { jeu: "grippe", ti: "Onze jours de grippe", su: "" }, ctl: "chaine", need: chaineFaite("seul16"), needLabel: "Compose la description", sujet: "décrire une courbe", html: () => enonce("grippe"),
  text: ["Un exemple, avec les symptômes. Ils augmentent jusqu’à un maximum au 2ᵉ jour, puis diminuent et disparaissent au 9ᵉ jour.", { t: "À toi : décris la courbe du virus.", fort: true }] },
{ cle: "partie-un", beat: 5, scene: "bac", tag: "2026 normale", set: { ti: "Première partie", su: "0,5 point" }, ctl: "feuille", need: () => !!S.imF["partie-un"], needLabel: "Écris ta réponse", sujet: "citer deux types de cellules",
  text: ["« Citez deux types de cellules qui interviennent dans la réponse immunitaire non spécifique. »", { t: "Écris ta réponse sur une feuille, sans revenir en arrière.", fort: true }] },
{ cle: "bac-redige", beat: 5, scene: "courbe", cadreToile: [20, 95, 960, 565], tag: "2025 normale", set: { jeu: "listeria", nu: 1 }, sujet: "comparer deux tubes et déduire", html: () => enonce("listeria", true),
  text: ["Listeria échappe parfois à la digestion. Les [[interleukine|interleukines]] sont des messagers : rien d’autre à savoir sur elles ici.", { t: "Rédige la réponse, seul, comme au bac.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Qu’est-ce que le tube 2 contient de plus que le tube 1 ?", "Une phrase avec « alors que » et une valeur par tube. Puis une phrase courte pour la condition."],
    lignes: [
      { t: "J’ai écrit que la destruction est très forte dans le tube 2, avec une valeur : environ 80\u00a0% au bout de 2 jours, par exemple.", p: 0.25 },
      { t: "J’ai comparé au tube 1 : la destruction y reste faible, sous 20\u00a0%.", p: 0.25 },
      { t: "J’ai déduit la condition : la présence des interleukines sécrétées par les lymphocytes T4 spécifiques à Listeria.", p: 0.5 }],
    note: "Le corrigé donne 0,5 pt à la comparaison et 0,5 pt à la déduction ; le partage de la première moitié est le nôtre. Il écrit « presque 95% dans 4 jours » ; sur la courbe, on lit environ 90. Les deux lectures vont. Une phrase par tube, ou un tableau à deux colonnes, vaut aussi." } },

/* ===== 6. bilan ===== */
{ cle: "retour", beat: 6, scene: "rencontre", set: { jeu: "mere", r: 0, ti: "Un rein de mère à fils", su: "" }, sujet: "le donneur qui n’est pas un jumeau",
  text: ["Richard n’a pas rejeté le rein de son jumeau. Aujourd’hui, une mère donne un rein à son fils. Il devra prendre un traitement contre le rejet.", { t: "Pourquoi ce traitement ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 600 }], apres: { html: "Le rein de Ronald ne portait rien que Richard n’avait déjà. C’est la réponse à l’énigme du début." }, ...VF([
    ["Le rein porte un bloc absent chez le fils", true, "Oui : le bloc b. Pour le corps du fils, ces molécules sont du non-soi."],
    ["Il manque au rein un bloc présent chez le fils", false, "Il lui manque c, c’est vrai. Mais un manque ne se voit pas : c’est ce qui est en plus qui est lu.", "Repense aux petits A×B : un greffon est-il rejeté pour ce qui lui manque ?"],
    ["Le rein est plus âgé que le corps du fils", false, "L’âge compte peut-être pour sa durée. Le rejet, lui, vient des molécules de CMH.", "Que lit le corps, sur les cellules d’un greffon ?"]]) } },
{ cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3000, w: 300 }],
  text: ["Une cellule à noyau montre des morceaux de ce qu’elle fabrique. Un macrophage montre aussi ce qu’il a avalé.", { t: "Le corps regarde ce qu’elle montre. Tu sais maintenant le lire aussi.", fort: true }], html: () => finHTML() },
];

const RETOUR_PARI = ["Tu avais choisi la taille et la forme. Deux reins de même forme peuvent être l’un gardé, l’autre rejeté.", "Tu avais choisi les molécules de surface. C’est bien elles : le CMH.", "Tu avais choisi l’ADN. Il commande ces molécules, mais il reste dans le noyau. Le corps lit ce qui est à la surface."];
function pariJumeau() { const r = ctx.rep("jumeau-pari"); return r == null ? "" : `<div class="pari-k">Ton pari du début</div><p>${RETOUR_PARI[r]} Chez de vrais jumeaux, ce CMH est le même.</p>`; }

/* ---------- les mots ---------- */
const mots = {
  souche: { t: "souche", d: "Un groupe d’animaux de laboratoire élevés entre eux depuis longtemps. Ils ont tous les mêmes gènes, dans les mêmes versions." },
  soi: { t: "soi", d: "Toutes les molécules normales qui viennent des gènes de l’individu. Certaines sont exposées sur les cellules : ce sont les marqueurs du soi." },
  nonsoi: { t: "non-soi", d: "Toute molécule que le corps reconnaît comme différente du soi : celles d’un microbe, ou d’un autre individu." },
  autogreffe: { t: "autogreffe", d: "Définition du corrigé 2017 (0,5 pt) : « greffe d’un tissu ou d’un organe (greffon) d’un donneur qui est lui-même le receveur. »" },
  cmh: { t: "CMH", d: "Histo : tissu. Compatibilité : aller ensemble. Le nom vient des greffes. Chez l’Homme, ces gènes sont sur le chromosome 6." },
  classe1: { t: "classe I et classe II", d: "Classe I : presque toutes les cellules à noyau. Classe II : quelques cellules de défense, dont le macrophage." },
  peptide: { t: "peptide", d: "Une courte chaîne d’acides aminés. Ici, un morceau découpé dans une protéine." },
  soimodifie: { t: "soi modifié", d: "Une molécule de CMH du soi, qui porte un peptide étranger ou anormal. Exemples : une cellule infectée, une cellule cancéreuse." },
  codominance: { t: "codominance", d: "Les deux allèles s’expriment en même temps, sans que l’un cache l’autre. Comme A et B dans le groupe sanguin AB." },
  anticorps: { t: "anticorps", d: "Une protéine libre, dans le plasma. Elle se fixe à une molécule précise. La suite du chapitre dira qui la fabrique." },
  inflammation: { t: "réaction inflammatoire", d: "Première réponse immunitaire d’un tissu blessé ou infecté. Une réponse immunitaire : ce que fait le corps contre ce qui le menace." },
  histamine: { t: "histamine", d: "Un messager chimique, libéré par des cellules du tissu blessé. Elle élargit les petits vaisseaux et les rend plus perméables." },
  phagocyte: { t: "phagocyte", d: "Du grec phagein, manger. Une cellule qui entoure un intrus, l’avale et le digère." },
  macrophage: { t: "macrophage", d: "Un grand phagocyte. Il vit dans les tissus, ou y arrive depuis le sang." },
  neutrophile: { t: "polynucléaire neutrophile", d: "Un phagocyte du sang. Son noyau a plusieurs lobes, d’où son nom. Il arrive vite, et en nombre, dans un tissu blessé." },
  diapedese: { t: "diapédèse", d: "Le passage de cellules du sang vers un tissu, entre les cellules de la paroi du vaisseau." },
  nonspecifique: { t: "non spécifique", d: "Qui agit contre beaucoup de microbes, sans en viser un seul. Un phagocyte reconnaît des motifs communs à de nombreux microbes." },
  serum: { t: "sérum", d: "Le liquide qui reste quand le sang a coagulé et qu’on a enlevé le caillot. Il contient des protéines, sans cellules." },
  complement: { t: "complément", d: "Des protéines du sérum. Elles attendent, inactives. En présence d’un intrus, elles s’activent l’une après l’autre." },
  cam: { t: "complexe d’attaque membranaire", d: "Des protéines du complément s’assemblent en un tube dans la membrane du microbe. L’eau entre, il éclate. Au bac : CAM. L’histamine n’y participe pas." },
  opsonisation: { t: "opsonisation", d: "Des protéines couvrent le microbe. Le phagocyte s’y accroche plus facilement, et l’avale mieux." },
  ifn: { t: "IFN-γ", d: "Interféron gamma : un messager sécrété par certaines cellules de défense. Le sujet l’appelle une cytokine." },
  interleukine: { t: "interleukines", d: "Des messagers que des cellules de défense s’envoient. Ici, elles viennent des lymphocytes T4, d’autres cellules de défense." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["greffes-lire", "greffes-cause", "hybrides", "retour"], "ce que le greffon a en plus", "l’exercice 1"],
  [["cmh-ou", "peptides", "rappel", "pont"], "le support et ce qu’il porte", "l’exercice 2"],
  [["abo-lire"], "le marqueur et l’anticorps", "l’exercice 3"],
  [["cmh-genes", "inconnus"], "les allèles du CMH", "l’exercice 4"],
  [["sortie"], "les cellules qui sortent du sang", "l’exercice 5"],
  [["serum-temoin", "protocole", "bac24-geste"], "le témoin", "l’exercice 7"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [], P = (k, v, oui, non) => { if (ctx.rep(k) != null) paris.push(ctx.rep(k) === v ? oui : non); };
  P("montre-pari", 1, "tu avais prévu les peptides du virus", "la cellule infectée t’a surpris"); P("epine-pari", 1, "tu avais prévu les cellules autour de l’épine", "l’épine de Metchnikoff t’a surpris"); P("bloque-pari", 1, "tu avais vu à quoi sert l’inflammation", "le rôle de l’inflammation t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="im-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="im-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="im-res">Dans les exercices, d’autres greffes et d’autres tubes t’attendent.</p><a class="lien-exos" href="/pilote/immunite-soi/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Devant un document</div><ol><li>Ce qui change d’un lot à l’autre.</li><li>Le témoin, et une valeur pour chaque lot.</li><li>« Alors que », dans la même phrase.</li><li>Une déduction courte, sans mécanisme.</li></ol></div><p class="im-note">Le système Rhésus et les maladies auto-immunes ne figurent pas dans le cadre de l’examen : cette leçon n’en parle pas.</p></details>`);
}

/* ---------- contrôles par étape ---------- */
const suivantLibre = (sel) => { const s = root.querySelector(`${sel}:not([disabled])`); if (s) s.focus({ preventScroll: true }); };
const versSuite = () => { const n = $("#next"); if (n) n.focus({ preventScroll: true }); };
const CTL = {
  // une chaîne, ou une phrase, à construire maillon par maillon ; un maillon faux se grise et reçoit un indice
  chaine: { html: () => `<div id="impose"></div><p class="ctl-note" id="imdit" aria-live="polite"></p><div class="ctl im-pile" id="imchx" role="group" aria-label="Les morceaux à choisir"></div><div class="im-suite" id="imfin"></div>`,
    init(st) {
      const C = CHAINES[st.cle], Z = S.imCh[st.cle], tous = [...C.M, ...C.X.map((x) => x[0])], sc = scenes[st.scene];
      const sync = (msg) => {
        const fini = Z.pose.length >= C.M.length;
        $("#impose").innerHTML = !Z.pose.length ? "" : ty(C.phrase ? `<p class="im-phrase">${Z.pose.map((i) => C.M[i]).join(" ")}${fini ? "" : " …"}</p>` : `<ol class="im-chaine">${Z.pose.map((i) => `<li>${C.M[i]}</li>`).join("")}</ol>`);
        $("#imdit").innerHTML = ty(msg || (fini ? "" : C.phrase ? "Choisis le premier morceau." : C.numeros ? "Quel nom pour l’image 1 ?" : "Choisis le premier maillon."));
        $("#imchx").innerHTML = fini ? "" : C.ordre.filter((i) => !Z.pose.includes(i)).map((i) => `<button type="button" class="ctl-btn im-choix" data-m="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(tous[i])}</button>`).join("");
        $("#imfin").innerHTML = fini ? fiches(ty(C.suite)) : "";
        root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => clic(+b.dataset.m)));
      };
      const clic = (i) => {
        if (i === Z.pose.length) {
          Z.pose.push(i); Z.ko = new Set(); const p = C.P && C.P[Z.pose.length - 1], fini = Z.pose.length >= C.M.length;
          if (p) { garder(st, p); ctx.stop(); ctx.tween(sc, p, 700); }
          sync(fini ? (C.phrase ? "<b>Ta phrase est complète.</b>" : C.numeros ? "<b>Les quatre images ont leur nom.</b>" : "<b>Ta chaîne est complète.</b>") : C.numeros ? `Oui. Et l’image ${Z.pose.length + 1} ?` : "Oui. Et ensuite ?"); ctx.majNav();
        } else { Z.ko.add(i); sync(i >= C.M.length ? C.X[i - C.M.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`); }
        ctx.voir($("#imdit")); if (Z.pose.length >= C.M.length) versSuite(); else suivantLibre("[data-m]");
      };
      sync(Z.pose.length && Z.pose.length < C.M.length ? "Et ensuite ?" : "");
    } },
  // une cause ou une image à la fois, et la réponse qui lui va
  relier: { html: () => `<p class="ctl-note" id="imdit" aria-live="polite"></p><div class="ctl im-pile" id="imchx" role="group" aria-label="Les réponses à choisir"></div><div class="im-suite" id="imfin"></div>`,
    init(st) {
      const C = RELIER[st.cle], Z = S.imRe[st.cle], N = C.paires.length, sc = scenes[st.scene];
      const sync = (msg) => {
        const fini = Z.n >= N;
        $("#imdit").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : `<b>${C.q}${st.cle === "signes" ? " : " : " "}${C.paires[Z.n][0]}.</b> ${st.cle === "signes" ? "Quel signe ?" : "Que fait-il ?"}`));
        $("#imchx").innerHTML = fini ? "" : C.ordre.filter((i) => i >= Z.n).map((i) => `<button type="button" class="ctl-btn im-choix" data-r="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(i < N ? C.paires[i][1] : C.X[0])}</button>`).join("");
        $("#imfin").innerHTML = (Z.n ? `<ul class="im-paires">${C.paires.slice(0, Z.n).map(([a, b]) => `<li>${ty(st.cle === "signes" ? `${a} → <b>${b}</b>` : `image ${a} : <b>${b}</b>`)}</li>`).join("")}</ul>` : "") + (fini ? fiches(ty(C.suite)) : "");
        root.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => {
          const i = +b.dataset.r;
          if (i === Z.n) { const p = C.P[Z.n]; Z.n++; Z.ko = new Set(); garder(st, p); ctx.stop(); ctx.tween(sc, p, 700); sync(Z.n >= N ? C.fini : "Oui."); ctx.majNav(); } else { Z.ko.add(i); sync(i < N ? C.non[Z.n] : C.X[1]); }
          ctx.voir($("#imdit")); if (Z.n < N) suivantLibre("[data-r]"); else versSuite();
        }));
      };
      sync("");
    } },
  // six cartes, trois tas
  tri: { html: () => `<p class="ctl-note" id="imdit" aria-live="polite"></p><div class="ctl im-tas" id="imchx" role="group" aria-label="Les trois tas"></div><div class="im-suite" id="imfin"></div>`,
    init() {
      const Z = S.imTr, N = CARTES.length;
      const sync = (msg) => {
        const fini = Z.n >= N;
        $("#imdit").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : `<b>Carte ${Z.n + 1} sur ${N} : ${CARTES[Z.n][0]}.</b>`));
        $("#imchx").innerHTML = fini ? "" : TAS.map((t, i) => `<button type="button" class="ctl-btn im-choix" data-t="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(t)}</button>`).join("");
        $("#imfin").innerHTML = fini ? ty(TAS.map((t, i) => `<p><b>${t}</b> : ${CARTES.filter((c) => c[1] === i).map((c) => c[0]).join(" ; ")}.</p>`).join("")) : "";
        root.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => {
          const i = +b.dataset.t, c = CARTES[Z.n];
          if (i === c[1]) { Z.n++; Z.ko = new Set(); sync(`Oui. ${c[2]}`); ctx.majNav(); } else { Z.ko.add(i); sync(c[3]); }
          ctx.voir($("#imdit")); if (Z.n < N) suivantLibre("[data-t]"); else versSuite();
        }));
      };
      sync("");
    } },
  // la réponse s'écrit sur une feuille, puis se compare
  feuille: { html: () => `<div class="ctl" id="imecrit"><button type="button" class="ctl-btn">J’ai écrit ma réponse</button></div><div class="im-suite" id="imfin"></div>`,
    init(st) {
      const montrer = () => { $("#imecrit").innerHTML = ""; $("#imfin").innerHTML = ty(`${liste(["un premier type : les macrophages", "un second type : les polynucléaires neutrophiles"])}Le corrigé (0,5 pt) :${cite("« Les macrophages. »", "« Les polynucléaires (neutrophiles). »")}<p>« Phagocytes » est juste, mais ce mot regroupe les deux. Donne deux noms.</p><p>Les mastocytes et les cellules tueuses naturelles conviennent aussi. Le corrigé ne les cite pas.</p>`); };
      if (S.imF[st.cle]) return montrer();
      $("#imecrit button").addEventListener("click", () => { S.imF[st.cle] = true; montrer(); ctx.majNav(); versSuite(); });
    } },
  // une chance à écrire : les erreurs reconnues reçoivent leur retour
  nombre: { html: () => ty(`<div id="imzone"><p class="ctl-note" id="imdit" aria-live="polite"></p><form class="ctl im-form" id="imform" novalidate><button type="button" class="ctl-btn alt" id="immontre" hidden disabled>Montre-moi</button><label for="imnb">Chance (en %) :</label><input type="text" inputmode="decimal" autocomplete="off" id="imnb" class="im-nb"><button type="submit" class="ctl-btn">Vérifier</button></form></div><div class="im-suite" id="imfin"></div>`),
    init(st) {
      const G = S.imNb, sc = scenes[st.scene];
      const voir = () => { const b = $("#immontre"), on = !G.fini && G.err >= 2; b.hidden = !on; b.disabled = !on; $("#imdit").innerHTML = ty(G.dit); $("#imform").hidden = G.fini;
        $("#imfin").innerHTML = G.fini ? ty(`<p>${pariFratrie()}Dans une case sur quatre, la sœur n’a rien en commun avec lui. Dans deux cases, elle partage un bloc sur deux.</p><p class="im-note">On néglige un cas rare : un échange entre les deux chromosomes d’un parent.</p>`) : ""; };
      const fini = (aide) => { G.fini = true; G.dit = `${aide ? "" : "Oui : "}une case sur quatre porte a et c, donc <b>${CHANCE} %</b>.`; garder(st, { hl: 1 }); ctx.stop(); ctx.tween(sc, { fill: 4, hl: 1 }, 500); voir(); ctx.majNav(); };
      $("#imform").addEventListener("submit", (e) => { e.preventDefault(); if (G.fini) return;
        const t = $("#imnb").value.replace(/[\s\u00a0\u202f%]/g, "").replace(",", "."), x = /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
        if (x === CHANCE || t === "1/4") { fini(false); versSuite(); return; }
        G.err++;
        G.dit = Number.isNaN(x) ? "Écris un nombre, par exemple 40." : x === 0.25 ? "C’est la bonne fraction. Écris-la en pour cent : combien sur 100 ?" : x === 50 ? "Dans deux cases, la sœur partage un seul bloc avec lui. Cherche celles où elle a les deux." : x === 100 ? "Mêmes parents, oui. Mais chacun transmet un bloc sur deux, au hasard." : x === 75 ? "Tu as compté les cases qui ont au moins un bloc en commun. On veut les deux." : "Compte les cases qui portent a et c, sur quatre. Puis passe en pour cent."; voir(); ctx.voir($("#imzone")); });
      $("#immontre").addEventListener("click", () => { if (!G.fini) { fini(true); versSuite(); } });
      voir();
    } },
};
function pariFratrie() { const r = ctx.rep("fratrie-pari"); return r == null ? "" : r === 2 ? "Tu l’avais parié. " : r === 1 ? "Tu avais parié une sur deux : c’est la chance d’un bloc commun, pas des deux. " : "Tu avais parié que c’était sûr : les parents sont les mêmes, pas les blocs transmis. "; }
/** les fiches de mots, dans un texte posé par un contrôle */
function fiches(h) { return h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, c, t) => (mots[c] ? `<button type="button" class="mot" data-mot="${c}" aria-expanded="false">${t || c}</button>` : t || c)); }

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  plain: (s) => s.replace(/A×B/g, "A B").replace(/IFN-γ/g, "interféron gamma").replace(/2ᵉ/g, "deuxième").replace(/5ᵉ/g, "cinquième").replace(/9ᵉ/g, "neuvième") };
});
}
