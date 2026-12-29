/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Une lave sous-marine à 2 634 m » : lire une chaîne de montagnes (SVT, 2ᵉ Bac, SVT et Sciences Physiques), format v3.
 * Plan d'auteur : docs/refonte/specs/geologie-chaines.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * content/svt/chaines-de-montagnes/bank.yaml (2016 N, 2017 R, 2019 N, 2022 R, 2023 R, 2023 R PC, 2025 N, 2026 N).
 *
 * Sept parties : l'énigme, ce qu'il faut savoir, plier ou casser, le vieux sur le jeune, un océan dans la montagne, le bac, le retour.
 * Les scènes : geologie-chaines-scenes-{a,b,c}.js ; les couches et les plaques : geologie-chaines-outils.js ; les coupes des sujets :
 * geologie-chaines-sujets.js. Les leçons 2 et 3 (subduction, granites) prennent les minéraux et le magma : rien ici.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./geologie-chaines-autrement";
import { outilsGeologie, clamp, epaisseur, fr } from "./geologie-chaines-outils";
import { scenesCoupe } from "./geologie-chaines-scenes-b";
import { scenesC } from "./geologie-chaines-scenes-c";

const FIN = [
  ["Pousser raccourcit et épaissit.", "La roche plie, ou elle casse."],
  ["Du vieux, venu de loin, sur du jeune : une nappe.", "L’érosion y laisse des klippes et des fenêtres."],
  ["Une ophiolite : un morceau d’océan.", "Entre deux continents, un océan s’est fermé."],
  ["Un indice, puis ce qu’il montre.", "« Je lis…, donc… »"],
];
/** indices : trois groupes d'indices, trois sens */
const INDICES = [
  { cause: "des plis, des failles inverses, des chevauchements", mesure: "une compression" },
  { cause: "des ophiolites, en pleine montagne", mesure: "un océan disparu" },
  { cause: "une croûte très épaisse, deux continents l’un contre l’autre", mesure: "une collision" },
];
const MOTS_PLI = [{ cause: "1", mesure: "pli anticlinal" }, { cause: "2", mesure: "charnière" }, { cause: "3", mesure: "plan axial" }, { cause: "4", mesure: "flanc" }];
const PLIS = [{ cause: "Le premier pli", mesure: "droit" }, { cause: "Le deuxième", mesure: "déversé" }, { cause: "Le troisième", mesure: "couché" }];
const FAILLES = [{ cause: "Le premier dessin", mesure: "les deux blocs se sont rapprochés" }, { cause: "Le deuxième", mesure: "les deux blocs se sont éloignés" }, { cause: "Le troisième", mesure: "les deux blocs ont coulissé" }];
const TROIS = [{ cause: "Les Andes", mesure: "une chaîne de subduction" }, { cause: "La chaîne d’Oman", mesure: "une chaîne d’obduction" }, { cause: "L’Himalaya", mesure: "une chaîne de collision" }];
const CAUCASE = [{ cause: "De −95 à −75 Ma", mesure: "la subduction de l’océan" }, { cause: "De −75 à −65 Ma", mesure: "le blocage, puis la collision" }, { cause: "De −13 à −6 Ma", mesure: "la suture et les déformations" }];

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

const O = outilsGeologie(ctx);
const { ty } = O;
scenesCoupe(ctx, O);
scenesC(ctx, O, { FIN, PAIRES: INDICES });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const ENONCES = {
  r23iv: { t: "L’énoncé (2023 rattrapage, question IV)", d: `<p>« <b>IV.</b> Le document ci-contre représente un schéma d’une déformation tectonique accompagnant la formation des chaînes de montagnes. <b>Recopiez</b> sur votre feuille de rédaction les numéros des éléments indiqués par des flèches et <b>attribuez</b> à chaque élément le nom qui lui correspond. <b>(1pt)</b> »</p>`, n: "Le schéma de la scène est celui du sujet, redessiné." },
  r17a: { t: "L’énoncé (2017 rattrapage, exercice 4, question 1)", d: `<p>« […] la Nouvelle Calédonie est une ile située à la frontière entre la plaque australienne et la plaque pacifique, longue de 400Km et large de 40 à 50Km, comportant une chaine de montagne qui culmine à 1650m. le document 1 présente une coupe géologique schématique de la partie nord de la Nouvelle Calédonie. »</p><p>« 1. A partir de l’exploitation des données du document 1, <b>décrivez</b> la répartition des nappes ophiolitiques de l’Est vers l’Ouest, et <b>déduisez</b>, en <b>justifiant</b> votre réponse, la nature des contraintes tectoniques qui ont affectées cette région. (0,75 pts) »</p>`, n: "La scène redessine le document 1." },
  r17b: { t: "L’énoncé (2017 rattrapage, exercice 4, question 2)", d: `<p>« 2. <b>Comparez</b> la structure de la nappe ophiolitique de Poya et celle de la lithosphère océanique, puis déduisez le phénomène géologique qui a eu lieu dans cette région. »</p>`, n: "Le sujet a oublié les points de cette question. D’après le total de l’exercice, elle vaut 1 point." },
  r17d: { t: "L’énoncé (2017 rattrapage, exercice 4, question 4)", d: `<p>« 4. <b>En vous basant</b> sur les données précédentes, <b>proposez</b> une succession des étapes essentielles de la formation de la chaine de montagne de la Nouvelle calédonie. (0,5 pt) »</p>`, n: "" },
  n26a: { t: "L’énoncé (2026 normale, exercice 4, question 1)", d: `<p>« <b>1.</b> À partir du document 1, <b>dégagez</b> un indice montrant la convergence entre deux plaques lithosphériques, et un autre indice indiquant la fermeture d’un ancien océan. <b>(0.5 pt)</b> »</p>`, n: "Le document 1 est une carte et une coupe. La scène redessine la coupe." },
  n26d: { t: "L’énoncé (2026 normale, exercice 4, question 4)", d: `<p>« <b>4.</b> À partir du document 4 et les données précédentes, <b>déterminez</b> les étapes de la formation de la chaine du Petit Caucase, en <b>précisant</b> les principaux phénomènes géologiques qui ont affecté la région. <b>(1 pt)</b> »</p>`, n: "La scène redessine le document 4, en plus simple." },
  r23a: { t: "L’énoncé (2023 rattrapage, exercice 4, question 1)", d: `<p>« <b>Donnée 1 :</b> Le Chenaillet est une montagne de 2 634 m d’altitude, il fait partie des Alpes qui est une chaîne de collision. Au niveau de cette montagne affleurent des roches de la lithosphère océanique (basaltes en coussin, gabbros et péridotites) formant un complexe ophiolitique. »</p><p>« <b>1- En se basant</b> sur la donnée 1, <b>formuler</b> un problème scientifique lié à la mise en place de ce complexe rocheux. <b>(0.5 pt)</b> »</p>`, n: "" },
  r23b: { t: "L’énoncé (2023 rattrapage, exercice 4, question 2)", d: `<p>« <b>2- En exploitant</b> les données du document 1, <b>dégager</b> les indices qui témoignent de la fermeture d’un ancien océan et d’une collision. <b>(1.25 pt)</b> »</p>`, n: "Le document 1 : une carte des Alpes et cette coupe. Chenaillet, Queyras et Viso sont trois sites d’ophiolites." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail ge-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="ge-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="ge-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const volet = (t, d) => `<details class="detail"><summary>${t}</summary>${d}</details>`;
const liste = (L, t = "Compare avec ta feuille") => `<div class="pari-k">${t}</div><ul class="ge-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour] ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est pas le suivant ;
   phrase : les maillons forment une phrase ; P : ce que la scène montre après chaque maillon. */
const CHAINES = {
  doublee: { phrase: 1, M: ["Je lis : le forage traverse deux fois la couche C,", "donc la région s’est raccourcie."], X: [["Je lis : le forage traverse une seule fois la couche C,", "Suis le forage de haut en bas : combien de fois traverse-t-il la couche C ?"], ["donc la région s’est étirée.", "Étire une pile de cartes : les couches s’écartent. Aucune ne passe au-dessus d’elle-même."], ["donc la région s’est décalée sur le côté.", "Un décalage sur le côté ne superpose rien."]], ordre: [3, 2, 1, 4, 0], P: [{}, { r: 1 }],
    I: ["Commence par ce que tu vois. La déduction vient après.", "Une couche posée au-dessus d’elle-même : la région a-t-elle gagné ou perdu de la longueur ?"],
    suite: `<p>C’est l’œuvre d’une [[faille-inverse|faille inverse]]. Garde ces deux temps : <i>je lis…</i>, puis <i>donc…</i> Ils servent à chaque document.</p>` },
  "pli-faille": { M: ["les couches sont à plat", "la poussée les courbe : un pli se forme", "un flanc du pli s’étire, puis il casse", "le dessus avance sur le dessous"], X: [["la faille déjà faite se courbe, et donne le pli", "Une couche déjà coupée peut-elle encore faire ce pli d’un seul tenant ?"]], ordre: [2, 4, 0, 3, 1], P: [{ n: 1 }, { n: 2 }, { n: 3 }, { n: 4 }],
    I: ["Pars d’avant la poussée.", "On commence à pousser. Que font les couches ?", "Le pli se resserre. Que devient le côté le plus étiré ?", "La cassure est faite, et on pousse encore."],
    suite: `<p>Un item de 2019, en session normale :</p>${cite("« Un pli-faille résulte d’une faille suivie d’un pli. »")}<p>Réponse : <i>faux</i>. Dans un [[pli-faille|pli-faille]], le nom donne l’ordre : pli, puis faille.</p><p>Si le dessus avance loin, sur une faille peu inclinée, c’est un [[chevauchement|chevauchement]].</p>` },
  nappe: { phrase: 1, M: ["Des masses énormes de couches géologiques,", "déplacées sur plusieurs dizaines de kilomètres,", "le long d’un plan de chevauchement,", "à cause d’une compression."], X: [["entraînées par l’eau,", "Une nappe de charriage n’a rien d’une nappe d’eau. Ce qui se déplace, ce sont des couches."], ["à cause d’un étirement.", "Pour qu’un paquet passe sur l’autre, faut-il pousser ou tirer ?"]], ordre: [4, 1, 3, 0, 5, 2],
    I: ["Commence par ce que c’est.", "Qu’arrive-t-il à ces couches ?", "Sur quoi glissent-elles ?", "Il reste la cause."],
    suite: `<p>C’est une [[nappe|nappe de charriage]]. Le corrigé de 2023, au rattrapage (0,5 pt) :</p>${cite("« Nappe de charriage : masses énormes de couches géologiques qui ont été déplacées (sur plusieurs dizaines de kilomètres) le long du plan de chevauchement suite à un mouvement tectonique compressif »")}` },
  rif: { phrase: 1, M: ["Je lis : des flyschs nés au nord reposent, au sud, sur des couches d’Afrique,", "donc ils ont été charriés vers le sud."], X: [["Je lis : des flyschs nés au sud reposent, au nord, sur des couches d’Afrique,", "Regarde où est la mer profonde, sur le premier dessin."], ["donc ils se sont déposés sur place.", "Une mer profonde, à cet endroit ? Compare les deux dessins."], ["donc ils ont été charriés vers le nord.", "Pars de la mer profonde, et suis-les jusqu’à aujourd’hui."]], ordre: [2, 4, 0, 3, 1], P: [{}, { r: 1 }],
    I: ["Commence par ce que montrent les deux dessins.", "D’où partent-ils, et où sont-ils ?"],
    suite: `<p>Le Rif est une chaîne de nappes. Plus exactement, le déplacement va vers le sud-ouest.</p><p class="ge-note">Deux dessins très simplifiés, hors échelle.</p>` },
  colonne: { M: ["des sédiments : une boue tombée au fond de l’eau", "du basalte en coussins : une lave refroidie dans l’eau", "des filons de dolérite : un magma figé dans des fentes", "du gabbro : un magma refroidi lentement, plus bas", "de la péridotite : la roche du manteau"], X: [["du granite : un magma refroidi dans un continent", "Relis la fin de la carte. Où descends-tu ?"]], ordre: [3, 5, 1, 4, 0, 2], P: [{ n: 1 }, { n: 2 }, { n: 3 }, { n: 4 }, { n: 5 }],
    I: ["Tu es au fond de l’eau. Qu’est-ce qui y tombe chaque jour ?", "Sous la boue : une roche qui a touché l’eau.", "Par où la lave est-elle montée ?", "Un magma qui n’est pas sorti refroidit plus bas.", "Il ne reste que le dessous de la croûte."],
    suite: `<p>Une question de 2022, au rattrapage, montre cette pile et demande quatre noms (1 pt). Le corrigé, de haut en bas :</p>${cite("« 1. Basalte en coussinets (pillow lavas) »", "« 2. Filons de Dolérite »", "« 3. Gabbro »", "« 4. Péridotite »")}` },
  etapes: { M: ["les deux continents se rapprochent", "l’océan plonge sous un continent : la subduction", "l’océan se ferme", "les deux continents se heurtent : la collision", "la croûte se plisse, se casse et s’épaissit"], X: [["une dorsale s’ouvre entre les deux continents", "Une dorsale éloigne les plaques. Ici, elles se rapprochent."]], ordre: [3, 5, 1, 4, 0, 2], P: [{ n: 1 }, { n: 2 }, { n: 3 }, { n: 4 }, { n: 5 }],
    I: ["Pour que l’océan se ferme, que doivent d’abord faire les deux continents ?", "Quelque chose doit céder la place. Quoi ?", "L’océan plonge encore et encore. Que devient-il ?", "Il n’y a plus d’océan entre eux.", "La poussée continue."],
    suite: `<p>La trace qui reste entre les deux continents s’appelle une [[suture|suture]].</p>` },
  "bac17-deduire": { phrase: 1, M: ["Je lis : des failles inverses et des nappes de charriage,", "donc la région a subi une compression."], X: [["Je lis : une chaîne qui culmine à 1650 m,", "Une altitude ne dit pas dans quel sens on a poussé. Cherche des roches déformées."], ["donc la région a subi un étirement.", "Reprends le forage : une faille inverse raccourcit-elle, ou allonge-t-elle ?"], ["donc la région a subi une érosion.", "Elle a bien eu lieu, mais ce n’est pas une contrainte tectonique."]], ordre: [3, 2, 4, 0, 1],
    I: ["Commence par la preuve, lue sur la coupe.", "Que disent ces déformations ?"],
    suite: `Le corrigé (0,25 pt) :${cite("« La région est sous régime compressif → présence de plis et de failles inverses et les nappes de charriages »")}<p>Il cite aussi les plis : ajoute-les à ta liste.</p>` },
  "bac26-indices": { bravo: "Tes deux indices sont complets.", ouvre: "Choisis le premier indice.", M: ["des failles inverses et des chevauchements", "donc deux plaques ont convergé", "des ophiolites, dans la suture", "donc un ancien océan s’est fermé"], X: [["le lac Sevan, entre deux reliefs", "C’est un lac d’aujourd’hui. Un océan disparu laisse des roches."], ["donc les deux plaques se sont écartées", "Une faille inverse vient-elle d’un étirement ?"]], ordre: [2, 5, 1, 4, 0, 3],
    I: ["La question commence par la convergence. Cherche des roches poussées.", "Et ce que cet indice montre ?", "Passe à l’océan. Quelles roches en viennent ?", "Écris ce que cet indice montre."],
    suite: `Le corrigé, 0,25 pt par indice :${cite("« Présence de déformations tectoniques (failles inverses et chevauchements). »", "« Présence de suture ophiolitique ; »", "« Des sédiments océaniques. »")}<p>Pour l’océan, un seul des deux suffit.</p>` },
};

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const RELIERS = ["pli-mots", "plis-types", "failles", "trois-chaines", "indices", "bac26-etapes"];
const neuf = () => {
  S.geCh = {}; for (const k in CHAINES) S.geCh[k] = { pose: [], ko: new Set() };
  S.geLi = {}; for (const k of RELIERS) S.geLi[k] = { n: 0, ko: new Set() };
  S.geRg = { fini: false, q: false, dit: "", ko: new Set() }; S.geF = {};
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Plier ou casser", court: "Plier" }, { name: "Le vieux sur le jeune", court: "Nappes" },
  { name: "Un océan dans la montagne", court: "Océan" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Le retour", court: "Retour" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.geCh[k].pose.length >= CHAINES[k].M.length;
const relieFait = (k, n) => () => S.geLi[k].n >= n;
const LIEU = (lieu, ti = "", su = "", p = {}) => ({ lieu, r: 0, s: 0, n: 0, ti, su, ...p });
const SVT17 = "SVT, 2017 rattrapage", SVT26 = "SVT, 2026 normale", PC23 = "Sciences Physiques, 2023 rattrapage";

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "enigme", beat: 0, scene: "coupe", set: LIEU("chenaillet", "Le Chenaillet, dans les Alpes : un schéma", ""),
  text: ["Au sommet de cette montagne, tu marches sur du basalte en coussins.", "Une lave ne prend cette forme ronde que si elle coule sous l’eau.", { t: "Comment est-elle arrivée à 2 634 m ?", fort: true }],
  pari: { tranche: "obduction", apres: { html: "<p>Garde ton idée. On y revient quand tu sauras lire une montagne.</p>" }, ...BET([
    ["La mer montait autrefois jusque-là", "Ce serait simple. Il faudra trouver où est passée toute cette eau."],
    ["Un morceau de fond d’océan a voyagé", "L’idée est hardie. Il faudra trouver ce qui peut porter une roche si haut.", 1],
    ["Un volcan de montagne l’a faite sur place", "Un volcan fait bien du basalte. Il faudra expliquer les coussins."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "sav-ordre", beat: 1, scene: "coupe", set: LIEU("pile", "Cinq couches, au fond d’une mer", ""), sujet: "l’âge des couches",
  text: ["Avant de répondre, un rappel.", "Ces cinq couches se sont déposées l’une après l’autre.", { t: "Laquelle est la plus ancienne ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 900 }], ...VF([
    ["Celle du bas", true, "Oui : il fallait qu’elle soit là pour que les autres se posent dessus."],
    ["Celle du haut", false, "Elle s’est posée sur les quatre autres. Étaient-elles déjà là ?", "Pense à une pile d’assiettes : laquelle as-tu posée la première ?"],
    ["La plus épaisse", false, "L’épaisseur dit combien de matière s’est déposée, pas quand.", "Oublie l’épaisseur. Laquelle était là avant les autres ?"]]) } },
{ cle: "sav-plaques", beat: 1, scene: "coupe", set: LIEU("plaques", "Deux plaques se rapprochent", "coupe hors échelle"), sujet: "ce que devient l’océan",
  text: ["Une [[plaque|plaque]] porte un océan. L’autre porte un continent.", { t: "Elles se rapprochent. Que fait en général la plaque de l’océan ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 1100 }], ...VF([
    ["Elle plonge sous l’autre", true, "Oui : la plaque de l’océan est la plus dense. C’est la [[subduction|subduction]]."],
    ["Elle s’arrête contre l’autre", false, "Les plaques continuent d’avancer. Il faut que l’une passe quelque part.", "La plaque de l’océan est la plus dense des deux. Dans quel sens part-elle ?"],
    ["Elle fond au contact de l’autre", false, "Le contact ne la fait pas fondre : c’est de la roche froide et solide.", "Elle reste solide. Par où peut-elle passer ?"]]) } },

/* ===== 2. plier ou casser ===== */
{ cle: "hall", beat: 2, scene: "coupe", tag: "Écosse, publié en 1815", set: LIEU("etoffes", "L’expérience de James Hall", ""),
  text: ["Hall empile des étoffes et pose dessus une porte chargée de poids.", "Puis il rapproche les deux bouts, à coups de maillet.", { t: "Que font les étoffes ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 2600 }], ...BET([
    ["Elles glissent et restent à plat", "Il leur faudrait de la place. Les deux bouts se rapprochent."],
    ["Elles se plissent toutes ensemble", "Oui : Hall retrouvait la forme des falaises plissées de sa côte.", 1],
    ["Elles s’amincissent au milieu", "C’est ce qui arrive quand on tire. Ici, on pousse."]]) } },
{ cle: "raccourci", beat: 2, scene: "coupe", set: LIEU("bande", "Une bande de roche que l’on pousse", "la quantité de roche ne change pas"), ctl: "regler", need: () => S.geRg.q, needLabel: "Pousse, puis réponds", sujet: "raccourcir et épaissir",
  text: ["Une bande de roche : 100 km de long, 10 km d’épaisseur.", { t: "Pousse-la avec le curseur, jusqu’à 70 km de long.", fort: true }] },
{ cle: "anticlinal", beat: 2, scene: "coupe", set: LIEU("pli", "Deux plis, sous un sol plat", "coupe hors échelle"), sujet: "reconnaître un anticlinal",
  text: ["L’érosion a tout aplani. Il ne reste que l’âge des couches.", { t: "À quoi reconnais-tu l’anticlinal ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 900 }], ...VF([
    ["Au cœur, la couche la plus ancienne", true, "Oui : la bosse a disparu, l’[[anticlinal|anticlinal]] est toujours là. Au cœur du [[synclinal|synclinal]], c’est l’inverse."],
    ["Au cœur, la couche la plus récente", false, "Regarde les numéros sous chaque nom.", "Lis le numéro au centre de chaque pli."],
    ["Au-dessus, une bosse dans le paysage", false, "Le sol est plat ici, au-dessus des deux plis.", "Oublie le relief, regarde les âges."]]) } },
{ cle: "pli-mots", beat: 2, scene: "coupe", tag: "SVT, 2023 rattrapage", set: LIEU("mots", "", ""), ctl: "mots", need: relieFait("pli-mots", 4), needLabel: "Nomme les quatre repères", sujet: "les mots du pli", html: () => enonce("r23iv"),
  text: ["Un schéma du bac, et quatre repères. (1 pt)", "Trois mots servent pour tous les plis : [[charniere|charnière]], [[flanc|flanc]] et [[plan-axial|plan axial]].", { t: "Donne son nom à chacun.", fort: true }] },
{ cle: "plis-types", beat: 2, d: 1, scene: "coupe", set: LIEU("types", "Trois plis", "en rouge, le plan axial"), ctl: "types", need: relieFait("plis-types", 3), needLabel: "Classe les trois plis", sujet: "classer les plis",
  text: ["On classe un pli d’après la position de son [[plan-axial|plan axial]].", { t: "Quel nom donnes-tu à chaque pli ?", fort: true }] },
{ cle: "failles", beat: 2, d: 1, scene: "coupe", set: LIEU("failles", "Trois blocs cassés", ""), ctl: "failles", need: relieFait("failles", 3), needLabel: "Lis les trois failles", sujet: "classer les failles",
  text: ["Une [[faille|faille]] : une cassure, et deux blocs qui ont bougé.", "Suis la même couche, d’un bloc à l’autre.", { t: "Qu’ont fait les deux blocs ?", fort: true }] },
{ cle: "doublee", beat: 2, scene: "coupe", set: LIEU("forage", "Un forage à travers une faille", "coupe hors échelle"), ctl: "chaine", need: chaineFaite("doublee"), needLabel: "Construis la phrase", sujet: "lire, puis déduire",
  text: ["On perce la roche, tout droit, vers le bas.", { t: "Construis la phrase : ce que tu lis, puis ce que tu en déduis.", fort: true }] },
{ cle: "casse-ou-plie", beat: 2, d: 1, scene: "coupe", set: LIEU("profil", "Un même calcaire, à deux endroits", ""),
  text: ["Près de la surface, ce calcaire casse quand on le pousse.", "Le même calcaire se trouve aussi une dizaine de kilomètres plus bas. On le pousse lentement.", { t: "Que fait-il, là-dessous ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1400 }], ...BET([
    ["Il casse aussi, c’est la même roche", "La même roche, oui. Mais elle est chaude, et serrée de tous côtés."],
    ["Il plie, sans se casser", "Oui : la chaleur, la pression et la lenteur le rendent souple. Le nom de la roche ne suffit pas à décider.", 1],
    ["Il fond, à cause de la chaleur", "Il fait chaud, mais pas assez pour le faire fondre. Il reste solide."]]) } },
{ cle: "pli-faille", beat: 2, scene: "coupe", set: LIEU("plifaille", "La naissance d’un pli-faille", "coupes hors échelle"), ctl: "chaine", need: chaineFaite("pli-faille"), needLabel: "Range les quatre moments", sujet: "le pli-faille dans l’ordre",
  text: ["Parfois, on trouve un pli et une faille ensemble : un pli-faille.", { t: "Raconte sa naissance.", fort: true }] },

/* ===== 3. le vieux sur le jeune ===== */
{ cle: "glaris", beat: 3, scene: "coupe", tag: "Alpes suisses", set: LIEU("nappe", "Une montagne à l’envers", "coupe hors échelle"),
  text: ["Des roches anciennes reposent sur des roches bien plus jeunes.", "C’est ainsi sur des dizaines de kilomètres.", { t: "Comment est-ce possible ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1100 }], apres: { html: `<p>C’est le chevauchement de Glaris. En 1866, Arnold Escher y voyait deux grands plis couchés, face à face. En 1884, Marcel Bertrand propose un seul paquet glissé. Il n’était pas encore allé sur place ; les géologues ont fini par lui donner raison.</p>` }, ...BET([
    ["Les couches se sont déposées dans cet ordre", "Il faudrait que la couche du dessus soit là avant celle du dessous."],
    ["Deux grands plis se sont couchés face à face", "Un grand géologue l’a cru pendant des années. Il existe plus simple."],
    ["Un grand paquet de roches a glissé par-dessus", "Oui : un seul mouvement explique tout.", 1]]) } },
{ cle: "nappe", beat: 3, scene: "coupe", set: LIEU("nappe", "Le vieux sur le jeune", "coupe hors échelle", { r: 1 }), ctl: "chaine", need: chaineFaite("nappe"), needLabel: "Assemble la définition", sujet: "définir une nappe de charriage",
  text: ["Ce grand paquet déplacé porte un nom, et le bac en demande la définition.", { t: "Assemble-la.", fort: true }] },
{ cle: "klippe", beat: 3, scene: "coupe", set: LIEU("klippe", "Un îlot de roches anciennes", "coupe hors échelle"), sujet: "un îlot isolé",
  text: ["À gauche, un îlot de roches anciennes, posé sur des roches jeunes.", { t: "D’où vient-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1100 }], apres: { html: `<p>L’îlot est une [[klippe|klippe]]. À droite, la vallée perce la nappe et laisse voir les roches jeunes : c’est une [[fenetre|fenêtre]].</p>` }, ...VF([
    ["Il tenait à la nappe, l’érosion l’a isolé", true, "Oui : les mêmes roches, sur le même contact. Il manque seulement ce qui les reliait."],
    ["Il a glissé seul, bien après la nappe", false, "Compare ses roches et son contact à ceux du grand paquet.", "De quel paquet a-t-il les roches ?"],
    ["Il est monté du dessous, par une faille", false, "Sous lui, il n’y a que des roches jeunes, et aucune faille qui monte.", "Regarde ce qu’il y a juste sous l’îlot."]]) } },
{ cle: "carte-signe", beat: 3, scene: "coupe", set: LIEU("carte", "", ""), sujet: "lire un chevauchement sur une carte",
  text: ["Sur la carte, une ligne à triangles marque un chevauchement.", "Compare la carte et la coupe.", { t: "De quel côté sont les triangles ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 800 }], apres: { html: `<p>Le paquet du dessus est [[allochtone|allochtone]] : il vient d’ailleurs. Celui du dessous est [[autochtone|autochtone]] : il est resté là. Les triangles ne disent pas dans quel sens on a poussé.</p><p>Une question de 2025, en session normale, montre une coupe comme celle-ci. (1 pt)</p>${cite("« Sur votre feuille de rédaction, donnez le nom de cette structure et les noms des éléments numérotés 1, 2 et 3. »")}<p>Sur la figure : 1, l’îlot ; 2, le trou ; 3, le contact. Écris les quatre noms.</p>${volet("Compare avec le corrigé", cite("« Nom de la structure : Nappe de charriage ; 1- klippe ; 2- fenêtre ; 3- faille inverse (chevauchement). »"))}` }, ...VF([
    ["Du côté du paquet du dessus", true, "Oui : autour de l’îlot, ils sont dedans ; autour du trou, ils sont dehors."],
    ["Du côté du paquet du dessous", false, "Regarde l’îlot : ses triangles sont-ils dedans ou dehors ?", "Sur la coupe, quel paquet forme l’îlot ?"],
    ["Du côté du relief le plus haut", false, "Un triangle parle de la position des roches, pas de l’altitude.", "Pose le doigt sur l’îlot : quelle roche y a-t-il sous les triangles ?"]]) } },
{ cle: "rif", beat: 3, d: 1, scene: "coupe", tag: "Maroc", set: LIEU("rif", "", ""), ctl: "chaine", need: chaineFaite("rif"), needLabel: "Construis la phrase", sujet: "les nappes du Rif",
  text: ["Dans le Rif, on trouve des flyschs : des couches de sable et d’argile, nées au fond d’une mer profonde.", { t: "Construis la phrase : ce que tu lis, puis ce que tu en déduis.", fort: true }] },
{ cle: "rappel", beat: 3, scene: "coupe", set: LIEU("muette", "", ""), sujet: "lire une coupe inconnue",
  text: ["Pause. Sans regarder en arrière.", "Voici une coupe que tu n’as jamais vue.", { t: "Que lis-tu ?", fort: true }],
  verifie: { apres: { html: `<p><b>Tu peux t’arrêter ici.</b> La leçon garde ta place sur cet appareil. La suite ouvre un paquet déplacé, pour voir de quoi il est fait.</p>` }, ...VF([
    ["Une nappe sur un anticlinal, après une compression", true, "Oui : la couche 1 au-dessus de la 5, et la 2 au cœur du pli."],
    ["Une nappe sur un anticlinal, après un étirement", false, "La structure est la bonne. Reprends la cause.", "Étirer fait-il passer un paquet sur un autre ?"],
    ["Un dépôt normal sur un synclinal, sans aucune poussée", false, "La plus ancienne est tout en haut : ce n’est pas un dépôt normal.", "Lis les numéros, de haut en bas, au milieu."]]) } },

/* ===== 4. un océan dans la montagne ===== */
{ cle: "colonne", beat: 4, scene: "colonne", set: { jeu: "seule", n: 0, r: 0, ti: "Sous le fond d’un océan", su: "épaisseurs hors échelle" }, ctl: "chaine", need: chaineFaite("colonne"), needLabel: "Descends jusqu’au manteau", sujet: "la pile du plancher océanique",
  text: ["Tu perces le plancher d’un océan, du fond de l’eau jusqu’au manteau.", "Chaque carte dit comment la roche s’est formée.", { t: "Dans quel ordre les rencontres-tu ?", fort: true }] },
{ cle: "ophiolite", beat: 4, scene: "colonne", set: { jeu: "trois", n: 0, r: 0, ti: "", su: "" }, sujet: "reconnaître un morceau d’océan",
  text: ["Trois piles de roches, trouvées sur des continents.", { t: "Laquelle est un morceau d’océan ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["La pile A", false, "Elle commence bien. Mais sous le plancher d’un océan, pas de granite.", "Lis chaque pile jusqu’en bas."],
    ["La pile B", true, "Oui : la pile entière, jusqu’au manteau. C’est une [[ophiolite|ophiolite]]."],
    ["La pile C", false, "Des cendres et de l’andésite, l’une sur l’autre : c’est la pile d’un volcan de continent.", "Compare la pile entière, pas une seule roche."]]) } },
{ cle: "sav-croute", beat: 4, scene: "coupe", tag: "SVT, 2019 normale", set: LIEU("croutes", "Deux croûtes à comparer", ""), sujet: "comparer deux croûtes",
  text: ["Un item du bac, mot pour mot. (0,5 pt)", "« En comparaison avec la croûte continentale, la croûte océanique est : »", { t: "Choisis la bonne suite.", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 1000 }], apres: { html: `<p>Une question de 2025, en session normale, demande « deux différences » entre les deux <i>lithosphères</i>. Le corrigé accepte :</p>${cite("« l’épaisseur, la densité, la composition, l’âge et la localisation. »")}` }, ...VF([
    ["a. plus épaisse et plus dense", false, "Plus dense, oui. Pour l’épaisseur, demande-toi laquelle porte les hautes montagnes.", "Une moitié est juste. Laquelle ?"],
    ["b. plus épaisse et moins dense", false, "Si elle était moins dense, plongerait-elle ?", "Souviens-toi : c’est la plaque de l’océan qui plonge."],
    ["c. moins épaisse et plus dense", true, "Oui : c’est parce qu’elle est dense qu’elle plonge."],
    ["d. moins épaisse et moins dense", false, "Moins épaisse, oui. Mais c’est elle qui plonge.", "Une moitié est juste. Laquelle ?"]]) } },
{ cle: "plonge", beat: 4, scene: "coupe", set: LIEU("serre", "L’océan est fermé", "coupe hors échelle"),
  text: ["L’océan s’est fermé : presque tout son plancher a plongé. Un second continent arrive contre le premier.", "La poussée continue.", { t: "Que fait la croûte continentale ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1800 }], ...BET([
    ["Elle plonge à son tour, comme l’océan", "Un bord peut s’enfoncer un moment. Mais elle est légère, et elle résiste."],
    ["Elle résiste, et la chaîne s’épaissit", "Oui : elle se plisse et se casse. C’est une [[collision|collision]].", 1],
    ["Elle s’arrête, et plus rien ne bouge", "Les plaques avancent encore. Il faut que quelque chose cède."]]) } },
{ cle: "obduction", beat: 4, scene: "coupe", tag: "SVT, 2016 normale", set: LIEU("deux", "Deux coupes", "hors échelle"), sujet: "l’obduction", 
  text: ["Deux coupes : une subduction, une obduction. C’est l’obduction qui laisse les grandes nappes d’ophiolites.", "« La formation des chaînes d’obduction est le résultat: » (0,5 pt)", { t: "Choisis la bonne suite, en regardant les deux coupes.", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 800 }], apres: { html: `<p><b>Retour à l’énigme.</b> Le basalte du Chenaillet vient du fond d’un océan. L’océan s’est fermé, et un morceau de son plancher a été porté sur un continent.</p><p>Par quel chemin exact ? Les coussins seuls ne le disent pas. Un sujet du bac part de cette question, et tu vas la retrouver.</p>` }, ...VF([
    ["a- Du déplacement d’une lithosphère continentale au dessus d’une lithosphère océanique", false, "C’est la coupe A : l’océan est dessous.", "Dans une obduction, laquelle des deux est au-dessus ?"],
    ["b- Du déplacement d’une lithosphère océanique au dessus d’une lithosphère continentale", true, "Oui, la coupe B : l’océan passe dessus. C’est l’[[obduction|obduction]]."],
    ["c- De l’enfouissement d’une lithosphère océanique sous une lithosphère océanique", false, "Il n’y aurait aucun continent dans l’histoire.", "Sur quoi trouve-t-on une ophiolite ?"],
    ["d- De l’enfouissement d’une lithosphère océanique sous une lithosphère continentale", false, "Enfouie sous un continent : c’est une subduction.", "Dans une obduction, laquelle des deux est au-dessus ?"]]) } },
{ cle: "trois-chaines", beat: 4, scene: "coupe", set: LIEU("trois", "Trois chaînes de montagnes", "coupes très simplifiées"), ctl: "trois", need: relieFait("trois-chaines", 3), needLabel: "Classe les trois chaînes", sujet: "trois types de chaînes",
  text: ["Trois chaînes, et ce qu’on y trouve.", { t: "Quelle histoire raconte chacune ?", fort: true }] },
{ cle: "indices", beat: 4, scene: "bac", cadreToile: [0, 0, 1000, 720], set: { n: 0, ti: "Un indice, ce qu’il montre", su: "" }, ctl: "indices", need: relieFait("indices", 3), needLabel: "Relie les trois indices", sujet: "des indices à leur sens",
  text: ["Un indice sert à montrer quelque chose. Au bac, écris les deux.", { t: "Relie chaque groupe d’indices à son sens.", fort: true }] },
{ cle: "etapes", beat: 4, scene: "coupe", set: LIEU("histoire", "Une chaîne de collision", "coupe hors échelle"), ctl: "chaine", need: chaineFaite("etapes"), needLabel: "Raconte l’histoire", sujet: "les étapes d’une collision",
  text: ["Un océan sépare deux continents.", { t: "Raconte l’histoire, jusqu’à la chaîne de montagnes.", fort: true }] },

/* ===== 5. au bac ===== */
{ cle: "bac17-decrire", beat: 5, scene: "coupe", tag: SVT17, set: LIEU("poya", "La Nouvelle-Calédonie, partie nord", "document 1 du sujet"), sujet: "lire une coupe du bac", html: () => enonce("r17a"),
  text: ["Commence par la légende. Puis repère l’Est et l’Ouest : l’Ouest est à gauche.", "La question demande de décrire les nappes, « de l’Est vers l’Ouest ».", { t: "Au milieu, que sont devenues les ophiolites ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé de la description (0,5 pt) :${cite("« à l’est les nappes ophiolitiques sont charriées sur la croûte continentale ; »", "« au niveau des unités Puebo et Koumac-Diahot : absence de nappes ophiolitiques suit au phénomène de l’érosion. »", "« à l’ouest, au niveau de l’unité de Poya, les nappes ophiolitiques sont charriées sur la croûte continentale »")}` }, ...VF([
    ["Elles y étaient, l’érosion les a enlevées", true, "Oui : c’est ce que disent les tirets, et la légende."],
    ["Elles n’ont jamais recouvert cette zone", false, "Que représente alors la ligne en tirets ?", "Relis la légende des tirets."],
    ["Elles sont enfouies sous Koumac et Puebo", false, "La ligne en tirets passe au-dessus de ces unités, pas dessous.", "Suis la ligne en tirets avec ton doigt."]]) } },
{ cle: "bac17-deduire", beat: 5, scene: "coupe", tag: SVT17, set: LIEU("poya", "La Nouvelle-Calédonie, partie nord", "document 1 du sujet"), ctl: "chaine", need: chaineFaite("bac17-deduire"), needLabel: "Construis la phrase", sujet: "déduire une contrainte", html: () => enonce("r17a"),
  text: ["La fin de la même question : « déduisez, en justifiant votre réponse, la nature des contraintes tectoniques ».", { t: "Donne la preuve, puis la déduction.", fort: true }] },
{ cle: "bac17-comparer", beat: 5, scene: "colonne", tag: SVT17, set: { jeu: "deux", n: 0, r: 0, ti: "Deux colonnes à comparer", su: "document 2 du sujet" }, sujet: "comparer deux colonnes", html: () => enonce("r17b"),
  text: ["« Comparez la structure de la nappe ophiolitique de Poya et celle de la lithosphère océanique […] »", { t: "Quelle phrase compare ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,25 puis 0,5 pt) :${cite("« La nappe ophiolitique présente la même lithologie que lithosphère océanique »", "« La nappe ophiolitique de Poya, est une partie de lithosphère océanique, charriée sur la croute continentale. Donc le phénomène géologique qui a lieu dans la région étudiée est l’obduction »")}<p>La lithologie, c’est la nature des roches. Le corrigé compte 0,75 pt ici, et le reste à la question 3.</p>` }, ...VF([
    ["Les mêmes roches, dans le même ordre des deux côtés", true, "Oui : les deux colonnes sont dans ta phrase."],
    ["À Poya : sédiments, basalte, dolérite, gabbro, péridotite", false, "C’est une description d’une seule colonne.", "Une comparaison parle des deux colonnes. Laquelle manque ?"],
    ["La nappe de Poya se trouve à l’ouest de la coupe", false, "C’est vrai, mais cela dit où elle est, pas de quoi elle est faite.", "La question porte sur la structure. Que contiennent les colonnes ?"]]) } },
{ cle: "bac17-etapes", beat: 5, scene: "coupe", tag: SVT17, set: LIEU("poya", "La Nouvelle-Calédonie, partie nord", "document 1 du sujet"), sujet: "proposer des étapes", html: () => enonce("r17d"),
  text: ["La question 3 établit qu’une roche de Puebo a subi une subduction.", "La question 4 demande les étapes de la formation de la chaîne. (0,5 pt)", { t: "Quelle suite écris-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,5 pt) :${cite("« Rapprochement des plaques australienne et pacifique →Subduction →blocage de la subduction →obduction→formation de la chaine de montagne de la nouvelle calédonie »")}<p>C’est le modèle du sujet. Les géologues en discutent encore le détail.</p>` }, ...VF([
    ["rapprochement → obduction → blocage → subduction", false, "Ici, la nappe est posée avant que l’océan plonge. Qu’est-ce qui l’a poussée là ?", "Laquelle vient en premier : la plaque plonge, ou elle se bloque ?"],
    ["rapprochement → subduction → blocage → obduction", true, "Oui : l’océan plonge, cela se bloque, et un morceau d’océan passe dessus."],
    ["éloignement → subduction → blocage → obduction", false, "Tu viens de montrer une compression.", "Les deux plaques s’éloignent-elles ?"]]) } },
{ cle: "bac26-indices", beat: 5, scene: "coupe", tag: SVT26, set: LIEU("vedi", "Le Petit Caucase, de A à B", "document 1 du sujet"), ctl: "chaine", need: chaineFaite("bac26-indices"), needLabel: "Donne les deux indices", sujet: "dégager deux indices", html: () => enonce("n26a"),
  text: ["Une autre chaîne. On te demande un indice de convergence, puis un indice d’océan fermé. (0,5 pt)", { t: "Écris chaque indice, puis ce qu’il montre.", fort: true }] },
{ cle: "bac26-etapes", beat: 5, scene: "coupe", tag: SVT26, set: LIEU("caucase", "Document 4 du sujet ; Ma : million d’années", ""), ctl: "caucase", need: relieFait("bac26-etapes", 3), needLabel: "Nomme les trois étapes", sujet: "nommer des étapes", html: () => enonce("n26d"),
  text: ["La figure montre trois états de la région. (1 pt)", { t: "Nomme ce qui se passe à chacun.", fort: true }] },
{ cle: "bac-probleme", beat: 5, scene: "coupe", tag: PC23, set: LIEU("chenaillet", "Le Chenaillet, dans les Alpes : un schéma", ""), sujet: "formuler un problème", html: () => enonce("r23a", true),
  text: ["Te revoilà au Chenaillet. (0,5 pt)", { t: "Quelle question est le problème scientifique ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,5 pt) :${cite("« On observe que la montagne du Chenaillet est constituée de roches de péridotites, gabbros et de basaltes, On sait que ces roches sont constitutives de la lithosphère océanique (ophiolite). Donc, comment expliquer la présence de ces roches typiques de la lithosphère océanique sur la croûte continentale ? »")}<p>Trois temps : <i>on observe</i>, <i>on sait</i>, <i>comment expliquer</i>.</p>` }, ...VF([
    ["Quelles roches de la lithosphère océanique trouve-t-on au Chenaillet ?", false, "La donnée 1 y répond déjà. Un problème cherche ce qu’on ne sait pas.", "Cherche la réponse dans la donnée 1. Pour quelle question n’y est-elle pas ?"],
    ["Comment expliquer la présence de ces roches d’océan sur un continent ?", true, "Oui : elle part de la surprise, et elle ne donne pas de réponse."],
    ["Une obduction a-t-elle porté ces roches d’océan sur le continent ?", false, "Elle propose déjà une réponse : c’est une hypothèse.", "Laquelle ne contient aucune réponse ?"]]) } },
{ cle: "bac-redige", beat: 5, scene: "coupe", tag: PC23, set: LIEU("alpes", "", ""), sujet: "dégager des indices sur une coupe", html: () => enonce("r23b", true),
  text: ["La suite du même sujet, et une coupe que tu n’as jamais vue.", { t: "Rédige deux listes : l’océan fermé, puis la collision.", fort: true }],
  redige: { sur: 1.25, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["L’océan : cherche dans la légende ce qui vient de la mer, puis regarde entre quelles plaques cela se trouve.", "La collision : regarde l’épaisseur de la croûte, les roches déformées, et les flèches."],
    lignes: [
      { t: "Océan fermé. J’ai cité les ophiolites et les sédiments océaniques, et dit qu’ils sont entre deux plaques continentales.", p: 0.5 },
      { t: "Collision. J’ai écrit que la croûte est épaissie.", p: 0.25 },
      { t: "Collision. J’ai cité des déformations : des failles, des plis.", p: 0.25 },
      { t: "Collision. J’ai écrit que les deux plaques convergent.", p: 0.25 }],
    note: "Ce partage est celui du corrigé. Les plis se lisent sur les sédiments, « plissés » dans la légende." } },

/* ===== 6. le retour ===== */
{ cle: "feuille", beat: 6, scene: "coupe", cadreToile: [0, 0, 1000, 720], set: LIEU("vignettes", "À toi de dessiner", ""), ctl: "feuille", need: () => !!S.geF.feuille, needLabel: "Dessine d’abord", sujet: "schématiser une collision",
  text: ["Le programme te demande un schéma de synthèse.", { t: "Dessine une collision en trois vignettes : avant, pendant, après.", fort: true }] },
{ cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Une lave sous-marine à 2 634 m : c’est la trace d’un océan fermé.", { t: "Tu sais maintenant lire une coupe, et dire ce que chaque indice montre.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  plaque: { t: "plaque", d: "Un morceau rigide de l’enveloppe de la Terre : la croûte et le haut du manteau. Cette enveloppe s’appelle la lithosphère." },
  subduction: { t: "subduction", d: "Une plaque plonge sous une autre. C’est en général la plus dense : celle d’un océan." },
  collision: { t: "collision", d: "Deux continents se heurtent, une fois l’océan fermé. Au bac, une chaîne de collision : « chaîne de montagne résultante d’un affrontement de deux lithosphères continentales suite à la fermeture du domaine océanique qui les séparait » (2019, normale)." },
  obduction: { t: "obduction", d: "Un morceau de lithosphère océanique passe sur un continent. L’inverse d’une subduction." },
  anticlinal: { t: "anticlinal", d: "Un pli qui a les couches les plus anciennes au cœur. Il est bombé vers le haut, mais l’érosion peut avoir effacé la bosse." },
  synclinal: { t: "synclinal", d: "Un pli qui a les couches les plus récentes au cœur. Il est creusé vers le bas." },
  charniere: { t: "charnière", d: "La ligne où un pli se courbe le plus." },
  flanc: { t: "flanc", d: "Un côté du pli : la partie qui descend, ou qui monte, à partir de la charnière." },
  "plan-axial": { t: "plan axial", d: "La surface qui partage un pli en deux et passe par sa charnière. Entre un pli droit et un pli déversé, certains cours placent le pli déjeté, un peu penché." },
  faille: { t: "faille", d: "Une cassure des roches, avec deux blocs qui se sont déplacés l’un par rapport à l’autre." },
  "faille-inverse": { t: "faille inverse", d: "Au bac : « déformation tectonique cassante caractérisée par un mouvement relatif de raccourcissement des deux compartiments séparés » (2019, normale). Un compartiment, c’est un bloc." },
  "pli-faille": { t: "pli-faille", d: "Un pli dont un flanc s’est étiré, puis a cassé. Le pli vient d’abord, la faille ensuite." },
  chevauchement: { t: "chevauchement", d: "Une faille inverse peu inclinée : un paquet de roches passe sur un autre, parfois loin." },
  nappe: { t: "nappe de charriage", d: "Un très grand paquet de couches, déplacé sur plusieurs dizaines de kilomètres par-dessus d’autres, à cause d’une compression." },
  klippe: { t: "klippe", d: "Un morceau de nappe isolé par l’érosion : du vieux, tout seul, posé sur du jeune." },
  fenetre: { t: "fenêtre", d: "Un trou creusé par l’érosion dans une nappe. On y voit les roches du dessous." },
  allochtone: { t: "allochtone", d: "Qui vient d’ailleurs : la nappe, et ses klippes." },
  autochtone: { t: "autochtone", d: "Qui est resté à sa place : les roches sous la nappe." },
  ophiolite: { t: "ophiolite", d: "Au bac : « complexe rocheux qui présente une composition pétrographique semblable à celle de la lithosphère océanique » (2022, rattrapage). Parfois, un niveau manque." },
  suture: { t: "suture", d: "La ligne où deux continents se sont soudés. On y trouve souvent des ophiolites, restes de l’océan qui les séparait." },
};

/* ---------- le bilan ---------- */
const PIEGES = [
  [["anticlinal", "sav-ordre"], "lire un pli à ses âges", "l’exercice 1"],
  [["klippe", "carte-signe", "rappel"], "la nappe, sa klippe et sa fenêtre", "l’exercice 3"],
  [["ophiolite"], "la pile entière, pas une roche", "l’exercice 4"],
  [["bac17-decrire", "bac17-comparer"], "lire avant de conclure", "l’exercice 5"],
  [["bac17-etapes"], "les étapes dans l’ordre", "l’exercice 6"],
  [["obduction", "sav-plaques"], "dessous ou dessus", "l’exercice 7"],
  [["sav-croute", "bac-probleme"], "un item lu trop vite", "l’exercice 8"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  const dire = (k, i, oui, non) => { if (ctx.rep(k) != null) paris.push(ctx.rep(k) === i ? oui : non); };
  dire("enigme", 1, "tu avais deviné le voyage du fond d’océan", "le Chenaillet t’a surpris");
  dire("hall", 1, "tu avais prévu les plis de Hall", "les étoffes de Hall t’ont surpris");
  dire("casse-ou-plie", 1, "tu savais que le même calcaire peut plier", "le calcaire souple t’a surpris");
  dire("glaris", 2, "tu avais vu le paquet glissé de Glaris", "Glaris t’a surpris, comme bien des géologues");
  dire("plonge", 1, "tu avais prévu que le continent résiste", "le continent qui résiste t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="ge-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="ge-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="ge-res">Dans les exercices, d’autres coupes t’attendent.</p><a class="lien-exos" href="/pilote/geologie-chaines/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Devant une coupe</div><ol><li>Lis la légende avant le dessin.</li><li>Repère les côtés et l’échelle.</li><li>Écris un indice, puis ce qu’il montre.</li><li>Décris d’abord. Déduis ensuite, avec <i>donc</i>.</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const suivantLibre = (sel) => { const s = root.querySelector(`${sel}:not([disabled])`); if (s) s.focus({ preventScroll: true }); };
const versSuivant = () => { const n = $("#next"); if (n) n.focus({ preventScroll: true }); };
/** les fiches de mots, dans un texte posé par un contrôle */
function fiches(h) { return h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, c, t) => (mots[c] ? `<button type="button" class="mot" data-mot="${c}" aria-expanded="false">${t || c}</button>` : t || c)); }

/** une chaîne, ou une phrase, à construire maillon par maillon ; un maillon faux se grise et reçoit un indice */
const CHAINE_HTML = `<div id="gepose"></div><p class="ctl-note" id="gedit" aria-live="polite"></p><div class="ctl ge-pile" id="gechx" role="group" aria-label="Les morceaux à choisir"></div><div class="ge-suite" id="gefin"></div>`;
function monterChaine(st) {
  const C = CHAINES[st.cle], Z = S.geCh[st.cle], V = C.V || [], nM = C.M.length, tous = [...C.M, ...V.map((x) => x[0]), ...C.X.map((x) => x[0])], sc = scenes[st.scene];
  const rang = (i) => (i < nM ? i : i < nM + V.length ? V[i - nM][1] : -1);
  const attendus = () => (C.libre ? C.libre(Z.pose.map(rang)) : [Z.pose.length]);
  const sync = (msg, rate) => {
    const fini = Z.pose.length >= nM, li = (t, c = "") => `<li${c ? ` class="${c}"` : ""}>${t}</li>`;
    const L = [...(C.debut ? [li(C.debut)] : []), ...Z.pose.map((i) => li(tous[i])), ...(fini && C.fin ? [li(C.fin)] : [])];
    const dit = $("#gedit"), pile = $("#gechx"); pile.before(dit);
    $("#gepose").innerHTML = !L.length ? "" : ty(C.phrase ? `<p class="ge-phrase">${Z.pose.map((i) => tous[i]).join(" ")}${fini ? "" : " …"}</p>` : `<ol class="ge-chaine">${L.join("")}</ol>`);
    $("#gedit").innerHTML = ty(msg || (fini ? "" : C.ouvre || (C.phrase ? "Choisis le premier morceau." : C.debut ? "Choisis le maillon suivant." : "Choisis le premier maillon.")));
    $("#gechx").innerHTML = fini ? "" : C.ordre.filter((i) => !Z.pose.includes(i) && !(rang(i) >= 0 && Z.pose.map(rang).includes(rang(i)))).map((i) => `<button type="button" class="ctl-btn ge-choix" data-m="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(tous[i])}</button>`).join("");
    $("#gefin").innerHTML = fini ? fiches(ty(typeof C.suite === "function" ? C.suite() : C.suite)) : "";
    // le retour d'une erreur se lit sous la carte touchée : plus haut, la figure le cacherait au téléphone
    const touche = rate == null ? null : pile.querySelector(`[data-m="${rate}"]`); if (touche) touche.after(dit);
    root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => clic(+b.dataset.m)));
  };
  const clic = (i) => {
    if (rang(i) >= 0 && attendus().includes(rang(i))) {
      Z.pose.push(i); Z.ko = new Set([...Z.ko].filter((j) => rang(j) < 0)); const p = C.P && C.P[Z.pose.length - 1], fini = Z.pose.length >= nM;
      if (p) { garder(st, p); ctx.stop(); ctx.tween(sc, p, 900); }
      sync(fini ? (C.phrase ? "<b>Ta phrase est complète.</b>" : C.bravo ? `<b>${C.bravo}</b>` : "<b>Ta chaîne est complète.</b>") : "Oui. Et ensuite ?"); ctx.majNav();
    } else { Z.ko.add(i); sync(rang(i) < 0 ? C.X[i - nM - V.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`, i); }
    if (Z.pose.length >= nM) versSuivant(); else suivantLibre("[data-m]");
  };
  sync(Z.pose.length && Z.pose.length < nM ? "Et ensuite ?" : "");
}

/** des paires : la scène montre la cause en cours et garde les paires faites */
const RELIER_HTML = `<p class="ctl-note" id="gerd" aria-live="polite"></p><div class="ctl ge-pile" id="gerx" role="group" aria-label="Les réponses"></div><div class="ge-suite" id="gerf"></div>`;
function monterRelier(st, { P, ordre, question, faux, bien, suite, apres }) {
  const Z = S.geLi[st.cle], sc = scenes[st.scene], N = P.length;
  const sync = (msg) => {
    const fini = Z.n >= N;
    $("#gerd").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : question(P[Z.n])));
    $("#gerx").innerHTML = fini ? "" : ordre.filter((i) => i >= Z.n).map((i) => `<button type="button" class="ctl-btn ge-choix" data-r="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(P[i].mesure)}</button>`).join("");
    $("#gerf").innerHTML = fini && suite ? ty(suite) : "";
    root.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.r;
      if (i === Z.n) { Z.n++; Z.ko = new Set(); garder(st, { n: Z.n }); ctx.stop(); ctx.tween(sc, { n: Z.n }, 900); sync(Z.n >= N ? bien : "Oui."); if (Z.n >= N && apres) apres(); ctx.majNav(); }
      else { Z.ko.add(i); sync(faux); }
      if (Z.n < N) suivantLibre("[data-r]"); else if (apres) suivantLibre("[data-m]"); else versSuivant();
    }));
  };
  sync(Z.n >= N ? bien : "");
  if (Z.n >= N && apres) apres();
}

const relier = (o) => ({ html: () => RELIER_HTML, init: (st) => monterRelier(st, o) });
const CTL = {
  chaine: { html: () => CHAINE_HTML, init: monterChaine },
  // pousser la bande jusqu'à 70 km, puis prévoir la suite
  regler: { html: () => ty(`<p class="ctl-note" id="gedit" aria-live="polite"></p><div class="ctl ge-regle"><button type="button" class="ge-pas" id="gemoins" aria-label="Pousser moins">−</button><label class="ge-cur"><span>Pousser</span><input type="range" id="gerj" min="0" max="30" step="1" value="0"></label><button type="button" class="ctl-btn ge-pas" id="geplus" aria-label="Pousser plus">+</button></div><div class="ctl ge-pile" id="gechx" role="group" aria-label="Ta réponse"></div><div class="ge-suite" id="gefin"></div>`),
    init(st) {
      const sc = scenes.coupe, r = $("#gerj"), G = S.geRg, BUT = 30;
      const OPT = [["Elle reste la même", "À 70 km, était-elle encore de 10 km ? Où va la roche ?"], ["Elle double", ""], ["Elle diminue de moitié", "La roche ne disparaît pas. Tu l’as vue monter en poussant."]];
      const dire = (v) => r.setAttribute("aria-valuetext", `${100 - v} km de long, ${fr(epaisseur(v / 100), 1)} km d’épaisseur`);
      const poser = (v) => { if (G.q) return; const x = clamp(Math.round(v), 0, 30); ctx.stop(); garder(st, { s: x / 100 }); Object.assign(sc.p, st.base); sc.render(); r.value = String(x); dire(x); if (x >= BUT && !G.fini) { G.fini = true; voir(); suivantLibre("[data-q]"); } };
      const voir = () => {
        r.disabled = G.fini; $("#gemoins").disabled = G.fini; $("#geplus").disabled = G.fini; r.closest(".ge-regle").hidden = G.fini;
        $("#gedit").innerHTML = ty(G.fini && !G.q ? `${G.dit ? `${G.dit}<br>` : ""}<b>On la pousse encore, de 100 à 50 km en tout. Que devient l’épaisseur de départ ?</b>` : G.dit);
        $("#gechx").innerHTML = G.fini && !G.q ? OPT.map(([t], i) => `<button type="button" class="ctl-btn ge-choix" data-q="${i}"${G.ko.has(i) ? " disabled" : ""}>${t}</button>`).join("") : "";
        $("#gefin").innerHTML = G.q ? ty(`<p>Raccourcir, c’est épaissir. Une chaîne de montagnes est une région raccourcie.</p><p class="ge-note">Modèle simplifié : on pousse à l’horizontale, et la roche ne sort pas de la figure.</p>`) : "";
        root.querySelectorAll("[data-q]").forEach((q) => q.addEventListener("click", () => { const i = +q.dataset.q;
          if (i === 1) { G.q = true; G.dit = "Oui : deux fois plus courte, deux fois plus épaisse. 20 km."; garder(st, { s: 0.5 }); ctx.stop(); ctx.tween(sc, { s: 0.5 }, 1400); voir(); ctx.majNav(); versSuivant(); }
          else { G.ko.add(i); G.dit = OPT[i][1]; voir(); suivantLibre("[data-q]"); } }));
      };
      r.addEventListener("input", () => poser(+r.value));
      $("#gemoins").addEventListener("click", () => poser(+r.value - 5)); $("#geplus").addEventListener("click", () => poser(+r.value + 5));
      const v0 = Math.min(30, Math.round(st.base.s * 100)); r.value = String(v0); dire(v0); voir();
    } },
  mots: relier({ P: MOTS_PLI, ordre: [2, 0, 3, 1], question: (p) => `<b>Repère ${p.cause}</b> : quel est son nom ?`, faux: "Ce mot désigne un autre repère. Suis la flèche, ou l’accolade, jusqu’au bout.", bien: "<b>Les quatre noms sont posés.</b>",
    suite: `Le corrigé (0,25 pt par nom) :${cite("« 1 : Pli anticlinal ; 2 : Charnière (on peut accepter axe du pli) ; 3: Plan axial ; 4 : flanc »")}<p>Pour le 1, n’écris pas seulement « pli » : précise « anticlinal ».</p>` }),
  types: relier({ P: PLIS, ordre: [1, 2, 0], question: (p) => `<b>${p.cause}</b> : quel nom ?`, faux: "Ce nom va à un autre pli. Compare les plans axiaux.", bien: "<b>Droit, déversé, couché.</b>",
    suite: `<p>Plus le plan axial se couche, plus la poussée a emporté le pli d’un côté.</p>` }),
  failles: relier({ P: FAILLES, ordre: [2, 0, 1], question: (p) => `<b>${p.cause}</b> : qu’ont fait les deux blocs ?`, faux: "Suis la même couche de part et d’autre de la cassure, et les demi-flèches.", bien: "<b>Trois mouvements, trois failles.</b>",
    suite: `<p>En rouge, ce que la région a subi. Rapprocher : compression, <i>faille inverse</i>. Éloigner : étirement, <i>faille normale</i>. Coulisser : <i>décrochement</i>.</p><p>Sur une feuille, dessine une faille inverse et ses deux flèches.</p>` }),
  trois: relier({ P: TROIS, ordre: [2, 0, 1], question: (p) => `<b>${p.cause}</b> :`, faux: "Cherche ce que cette chaîne a, et que les deux autres n’ont pas.", bien: "<b>Trois chaînes, trois histoires.</b>",
    suite: `<p>Les trois ont des plis et des failles inverses : la compression ne permet pas de les trier. C’est le reste qui tranche.</p><p>Une même chaîne peut avoir connu une subduction, une obduction, puis une collision.</p>` }),
  indices: relier({ P: INDICES, ordre: [2, 0, 1], question: (p) => `<b>${p.cause[0].toUpperCase()}${p.cause.slice(1)}</b> : cela montre…`, faux: "Ce sens existe, mais il demande un autre indice.", bien: "<b>Trois indices, trois sens.</b>",
    suite: `<p>Une croûte épaisse ne suffit pas à elle seule : on en trouve aussi au-dessus d’une subduction. Cherche les deux continents.</p>` }),
  caucase: relier({ P: CAUCASE, ordre: [1, 2, 0], question: (p) => `<b>${p.cause}</b> : que se passe-t-il ?`, faux: "Ce phénomène a lieu à une autre date. Où est le bloc de gauche, sur ce dessin ?", bien: "<b>Trois étapes nommées.</b>",
    suite: `Le corrigé (0,75 pt, puis 0,25 pt pour les deux phénomènes nommés) :${cite("« Etape 1 : Subduction de la lithosphère océanique du Néotéthys sous le bloc Eurasiatique due aux forces de convergence ; »", "« Etape 2 : Blocage de la subduction et fermeture de l’ancien océan suivi d’une collision entre les blocs continentaux ; »", "« Etape 3 : Formation de suture ophiolitique, déformations tectoniques et formation de la chaine de Petit Caucase. »")}` }),
  // le schéma se dessine sur une feuille, puis se compare
  feuille: { html: () => `<div class="ctl" id="geecrit"><button type="button" class="ctl-btn">J’ai dessiné mes trois vignettes</button></div><div class="ge-suite" id="gefin"></div>`,
    init(st) {
      const montrer = () => { $("#geecrit").innerHTML = ""; $("#gefin").innerHTML = ty(`${liste(["deux flèches qui se font face, à chaque vignette", "pendant : la plaque de l’océan plonge sous l’autre", "après : une suture, avec des ophiolites", "après : une croûte épaissie, avec un pli ou une faille inverse"], "Coche ce que ton schéma contient")}<p>Il manque une case ? Ajoute-la à ton dessin. La figure montre un modèle possible.</p>`); };
      if (S.geF.feuille) return montrer();
      $("#geecrit button").addEventListener("click", () => { S.geF.feuille = true; garder(st, { r: 1 }); ctx.stop(); ctx.tween(scenes.coupe, { r: 1 }, 900); montrer(); ctx.majNav(); versSuivant(); });
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  plain: (s) => s.replace(/→/g, ", puis ").replace(/−/g, "moins ").replace(/\bMa\b/g, "millions d’années") };
});
}
