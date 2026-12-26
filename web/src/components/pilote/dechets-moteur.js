/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le gaz du marais » : les ordures ménagères (SVT, 2ᵉ Bac, filière Sciences Physiques), format v3.
 * Plan d'auteur : docs/refonte/specs/ordures-menageres.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * docs/sujets/svt/matieres-organiques-pc.md.
 *
 * Six parties : une énigme, le sac (deux documents de 2018), deux bacs avec ou sans air (la figure-clé), le reste du
 * sac, le bac (2018 commenté puis construit, 2022 seul), le bilan.
 * Les scènes : dechets-scenes-{a,b}.js ; les tableaux, les courbes et les chaînes : dechets-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./dechets-autrement";
import { NB, pc, fr, part, PAYS, SACS, CHAINES, VALEURS, produits, DBO0, DBO20, metal, outilsDe } from "./dechets-outils";
import { scenesA } from "./dechets-scenes-a";
import { scenesB } from "./dechets-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsDe(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);

const [MA, FRA, USA] = PAYS;
const AV = produits(true), SA = produits(false);
const cite = (...L) => `<blockquote class="de-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const corrige = (...L) => `<p class="de-src">Le corrigé dit :</p>${cite(...L)}`;
const question = (t) => ty(`<p class="de-src">La question du sujet :</p>${cite(t)}`);

/* ---------- les énoncés, mot pour mot ---------- */
const Q18 = {
  1: "1. <b>A partir</b> du document 1, <b>décrivez</b> l’évolution de chaque composante des ordures ménagères au Maroc et <b>montrez</b> pourquoi elles présentent un risque pour l’environnement ? (1,5pt)",
  2: "2. En vous <b>basant</b> sur le document 2, <b>comparez</b> les taux de la matière organique et de l’humidité des ordures ménagères des trois pays et <b>déduisez</b> deux caractéristiques des ordures ménagères au Maroc. (1pt)",
  3: "3. D’après votre réponse à la question 2 et vos connaissances <b>proposez</b> deux techniques adéquates pour valoriser les ordures ménagères au Maroc. (0,5pt)",
  4: "4. En vous <b>basant</b> sur le document 4, <b>Comparez</b> l’évolution de la DBO5 et DCO dans les lixiviats aérés et les lixiviats témoins. (1pt)",
  5: "5. En vous <b>appuyant</b> sur les documents 3 et 4 et sur vos connaissances, <b>expliquez</b> la variation de la DBO5 et de la DCO dans les lixiviats aérés. (1pt)",
};
const Q22 = "2. <b>En vous basant</b> sur les documents 2 et 3, <b>comparez</b> la concentration en métaux lourds dans les lixiviats dans les deux décharges et <b>expliquez</b> la composition de lixiviat de la décharge de Marrakech. <b>(1.5pt)</b>";
const DOC3 = "Le tannage est la transformation de la peau animale en cuir en utilisant des produits chimiques. C’est une activité importante dans la ville de Marrakech. 70% à 80% du cuir est produit par le procédé de tannage au chrome. Vue la complexité de la transformation de la peau animale en cuir, les artisans utilisent plusieurs éléments chimiques (Zn, Cu, Ni, As …). Cette activité rejette une quantité importante de déchets solides qui sont stockés dans la décharge publique de Marrakech.";
// 2024 rattrapage (Sciences Physiques), exercice 3, question 3
const Q24 = "3. En se basant sur le document 3 et les données précédentes, <b>déterminer</b> l’importance de ce traitement dans la diminution des impacts des margines sur l’environnement et sur l’économie. <b>(1pt)</b>";
const M24 = ["« […] une quantité non négligeable de déchets riches en matières organiques et en composés azotés et phosphatés comme les margines, que les huileries (unités industrielles d’extraction de l’huile d’olive) déversent directement dans le milieu environnant […] »", "« Remarque : l’électrocoagulation est une technique de traitement des margines, qui utilise le courant électrique pour coaguler et précipiter les substances organiques. »"];
const volet = (t, d) => ty(`<details class="detail"><summary>${t}</summary>${d}</details>`);

/** les mots à définition, dans ce qu'un contrôle écrit lui-même (le noyau le fait pour les textes d'une étape) */
const motsHTML = (h) => h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]((?:\u202F|\u00A0)?[:;.,!?»)]+)?/g, (m, c, t, ponct) => `<span class="nw"><button type="button" class="mot" data-mot="${c}" aria-expanded="false">${t || c}</button>${ponct || ""}</span>`);

/* ---------- construire : des blocs à choisir, dans l'ordre ---------- */
const PH = {
  decrire: { qs: ["Ça monte, ou ça baisse ?", "D’où part-on : quelle valeur, en quelle année ?", "Où arrive-t-on : quelle valeur, en quelle année ?"], lien: " ",
    L: ["La part du plastique augmente", `de ${pc(part("pl", 1960))} en 1960`, `à ${pc(part("pl", 2013))} en 2013`],
    ko: { "Le plastique est très présent": "C’est une impression. Dis d’abord dans quel sens ça va.", [`à ${pc(part("pl", 2013))}`]: "Une valeur sans date ne dit pas quand.", "de 1960 à 2013": "Les dates y sont. Il manque les nombres que tu as lus." },
    fin: () => corrige("Le plastique : augmentation importante de son pourcentage de 0,3% en 1960 à 10% en 2013") + "<p>Le sens, deux valeurs, deux dates : 0,25 point.</p>" },
  comparer: { qs: ["Dans quel pays y en a-t-il le plus ?", "Quelle est la valeur de ce pays ?", "Et dans les deux autres pays ?"], lien: " ",
    L: ["La matière organique est plus abondante au Maroc", `(${pc(MA.mo)})`, `qu’en France (${pc(FRA.mo)}) et aux USA (${pc(USA.mo)})`],
    ko: { [`La matière organique fait ${pc(MA.mo)} au Maroc`]: "Une valeur seule ne compare rien.", [`que l’humidité (${pc(MA.hu)})`]: "Tu compares deux grandeurs. Garde la même, et change de pays." },
    fin: () => `<p>Pour l’humidité, c’est la même phrase : elle est plus élevée au Maroc (${pc(MA.hu)}) qu’en France (${pc(FRA.hu)}) et aux USA (${pc(USA.hu)}).</p><p>Ici, ${pc(MA.mo)} de matière organique. Le tableau d’avant disait ${pc(part("mo", 2013))} : c’est un autre document. Cite toujours celui de la question.</p>` },
  produits: { q: "Quelle étiquette", lien: null, but: ["le gaz du bac ouvert", "le reste du bac ouvert", "le gaz du bac fermé", "le reste du bac fermé"], sc: "bacs",
    L: [AV.gaz, AV.reste, SA.gaz, SA.reste],
    faux: (t, n) => ([AV.gaz, SA.gaz].includes(t) !== (n % 2 === 0) ? (n % 2 ? "C’est un gaz. On cherche ce qui reste dans le bac." : "C’est un reste. On cherche le gaz.") : t === SA.gaz ? "Ce bac-là a de l’air. Dans lequel manque-t-il du dioxygène ?" : t === AV.gaz ? "Il s’en forme aussi, mais mêlé au gaz qui brûle. Quel bac n’a que lui ?" : "Lequel des deux bacs est retourné, et reçoit de l’air ?"),
    fin: () => "<p>Cette sorte de terreau s’appelle le [[compost]]. Le gaz qui brûle, mêlé à du CO₂, s’appelle le [[biogaz]].</p>" },
  interet: { q: "Que rapporte", lien: null, but: VALEURS.map(([a]) => a), sc: "schema",
    L: VALEURS.map(([, b]) => b),
    ko: { "moins de déchets dans la nature": "C’est un intérêt <i>écologique</i>. La question dit <i>économique</i> : qui y gagne de l’argent ou une ressource ?" },
    faux: (t, n) => ["Le compost ressemble à un terreau. À qui sert-il ?", "Quel gaz du biogaz brûle ?", "Que donne un feu ?", "Que fait-on d’une vieille canette ?"][n],
    fin: () => corrige("Compostage : l’obtention d’un complexe semblable à l’humus utilisable en agriculture.", "Production du biogaz : obtention d’une quantité importante du méthane utilisé dans la production d’énergie.", "Incinération : production d’énergie.", "Recyclage : utilisation des déchets (le papier, le plastique et le verre) comme matière première pour fabriquer d’autres matériaux.") },
  lixiviat: { q: "Qu’est-ce qui vient", lien: " → ", but: ["en premier", "en deuxième", "en troisième", "en quatrième", "en dernier"], sc: "schema", param: "lx",
    L: CHAINES.puits,
    ko: { "le sol nettoie tout le lixiviat": "Un sol en retient une part, pas tout. S’il nettoyait tout, un puits voisin d’une décharge ne serait jamais pollué." },
    faux: (t, n) => (n === 0 ? "Pars du jus, sous la décharge. Que fait-il en premier ?" : `Qu’arrive-t-il juste après « ${CHAINES.puits[n - 1]} » ?`),
    fin: () => `<p>Environnement, santé, économie : le programme demande les trois.</p><p>En 2016, « L’infiltration du lixiviat dans le sol provoque : » attendait « la pollution des nappes phréatiques ».</p>` },
  "bac-comparer": { qs: ["Que fait la DBO₅ dans le lixiviat aéré, face à l’autre ?", "Et dans l’autre lixiviat ?", "Quels nombres le montrent, à la même date ?"], lien: " ",
    L: ["La DBO₅ baisse plus vite dans le lixiviat aéré", "que dans le témoin :", `au 20ᵉ jour, environ ${fr(DBO20.aere)} contre ${fr(DBO20.temoin)} mg/L`],
    ko: { "La DBO₅ baisse beaucoup dans le lixiviat aéré": "Où est le témoin ? Comparer, c’est les deux dans la même phrase.", "et reste stable dans le témoin": "Regarde les tirets : ils descendent aussi, moins vite au début." },
    fin: (sc) => { sc.p.k = "dco"; sc.p.mk = 0; sc.p.su = "Et la DCO : document 4, figure b"; sc.render(); return corrige("DBO5 : diminution rapide de sa concentration dans les lixiviats aérés par rapport aux lixiviats témoins … 0.5 pt", "DCO : diminution rapide de sa concentration dans les lixiviats aérés par rapport aux lixiviats témoins où le DCO diminue légèrement après le 10ème jour … 0.5 pt"); } },
  "bac-chaine": { q: "Qu’est-ce qui vient", lien: " → ", but: ["en premier", "en deuxième", "en troisième", "en quatrième", "en dernier"], sc: "schema", param: "lx",
    L: CHAINES.aeration,
    ko: { "la matière organique donne du méthane": "Avec ou sans dioxygène, ici ?" },
    faux: (t, n) => (n === 0 ? "Pars de ce qui diffère entre les deux bacs du dessin." : `Qu’arrive-t-il juste après « ${CHAINES.aeration[n - 1]} » ?`),
    fin: () => corrige("La diminution de la DCO des lixiviats aérés est expliquée par l’effet de la force du courant d’air qui entraîne la dégradation de la matière oxydable … 0.5pt", "La diminution de la DBO5 des lixiviats aérés est due à leur oxygénation (aération) d’où l’augmentation de l’activité des microorganismes aérobies qui oxydent la matière organique … 0.5pt") + "<p>Pour la DCO, il reprend la remarque du document : la force du courant d’air.</p>" },
};
const neuf = () => { S.de = Object.fromEntries(Object.keys(PH).map((k) => [k, { n: 0, ko: new Set() }])); };
neuf();
const construire = (k) => ({ ctl: "phrase", need: () => S.de[k].n >= PH[k].L.length, needLabel: k === "produits" ? "Place les quatre étiquettes" : k === "interet" ? "Complète les quatre lignes" : k === "lixiviat" || k === "bac-chaine" ? "Construis la chaîne" : "Construis la phrase" });

/* ---------- le script ---------- */
const BEATS = [
  { name: "Le gaz du marais", court: "Marais" }, { name: "Ce qu’il y a dans le sac", court: "Sac" }, { name: "Avec ou sans air", court: "Air" },
  { name: "Le reste du sac", court: "Reste" }, { name: "Au bac : à toi", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const B0 = { marais: 0, b: 0, feu: 0, feuilles: 0, mic: 0, air: 0, o2d: 0, test: 0, mil: 0, pl: 0, cases: 0, tech: 0, ti: "Les mêmes épluchures, dans deux bacs", su: "Un schéma : ni quantité, ni durée" };
const M0 = { ...B0, marais: 1, ti: "Un marais, vu en coupe", su: "Un schéma, sans échelle" };
const K0 = { jeu: "four", eau: 0, vap: 0, q: 0, out: 0, rep: 0, coeur: 0, pl: 0, terre: 0, pluie: 0, jus: 0, gaz: 0, puits: 0, lx: 0, casier: 0, ti: "", su: "" };
const T0 = { h: -1, h2: -1, hc: -1 };
const TAG18 = "Sciences Physiques, 2018 rattrapage";

const STEPS = [
/* ===== 0. le gaz du marais ===== */
{ cle: "marais", beat: 0, scene: "bacs", tag: "Lac Majeur, 1776", set: { ...M0 }, seq: [{ p: { b: 1 }, d: 3200, w: 400 }],
  text: ["Alessandro Volta remue la boue d’un marais avec un bâton.", "Des bulles montent. Il les recueille dans un flacon.", { t: "Il approche une flamme du gaz : que se passe-t-il ?", fort: true }],
  pari: { reveal: [{ p: { feu: 1 }, d: 900 }], apres: { html: "On l’appelle aujourd’hui le [[methane|méthane]], CH₄." }, ...BET([
    ["La flamme s’éteint, comme dans du CO₂", "Tu as pensé au gaz de la respiration. Celui-ci n’éteint rien : il brûle."],
    ["Le gaz prend feu, avec une flamme bleue", "C’est ce que Volta observe. Il parle d’un « air inflammable ».", 1],
    ["Rien, car c’est de l’air pris dans la boue", "Tu as pensé à de l’air enfoui. L’air ne prend pas feu ; ce gaz, lui, brûle."]]) } },
{ cle: "boue", beat: 0, scene: "bacs", set: { ...M0, b: 1, feuilles: 1 }, sujet: "l’origine du méthane",
  text: ["Au fond du marais, il y a des feuilles mortes.", "Le gaz se forme jour après jour.", { t: "D’où vient-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { mic: 1 }, d: 900 }], ...VF([
    ["De microbes, qui se nourrissent des feuilles", true, "Oui : ils décomposent la matière organique. Reste à savoir pourquoi ils font du méthane ici."],
    ["Des feuilles mortes, qui respirent sous l’eau", false, "Une feuille morte ne respire plus. Ce sont des microbes qui travaillent.", "Une feuille morte est-elle encore vivante ?"],
    ["De la terre, qui laisse monter un gaz profond", false, "Le gaz vient de la vase elle-même. Sans feuilles à décomposer, il n’y en aurait pas.", "Pourquoi y a-t-il des bulles là où il y a des feuilles ?"]]) } },

/* ===== 1. ce qu'il y a dans le sac ===== */
{ cle: "sac", beat: 1, scene: "barres", tag: TAG18, set: { jeu: "tas", v: 0, ti: "Un sac d’ordures ménagères, trié", su: "Quatre tas parmi d’autres, au Maroc, en 2013" },
  text: ["Voici un sac d’ordures ménagères, au Maroc.", "On le trie en plusieurs tas.", { t: "Lequel prend la plus grande part ?", fort: true }],
  pari: { reveal: [{ p: { v: 1 }, d: 1400 }], ...BET([
    ["Les emballages et les sacs en plastique", `On les voit partout. Dans ce document, ils font ${pc(part("pl", 2013))} des ordures en 2013.`],
    ["Les restes de cuisine et les épluchures", `C’est la [[matiere-organique|matière organique]] : ${pc(part("mo", 2013))} des ordures en 2013, dans ce document.`, 1],
    ["Les journaux, le papier et le carton", `C’était ${pc(part("pa", 1960))} en 1960. En 2013, c’est ${pc(part("pa", 2013))}.`]]) } },
{ cle: "decrire", beat: 1, scene: "table", tag: TAG18, set: { ...T0, T: "plastique" }, ...construire("decrire"),
  text: ["Au bac, on te demande de décrire une évolution.", { t: "Construis la phrase pour le plastique, avec trois blocs.", fort: true }] },
{ cle: "metaux", beat: 1, scene: "table", set: { ...T0, T: "metaux", h: 1 }, sujet: "décrire quand le sens change",
  text: ["Les métaux ne suivent pas la même allure.", "Lis la ligne en entier avant d’écrire.", { t: "Quelle phrase la décrit le mieux ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hc: 3 }, d: 1 }], apres: { html: `Le corrigé de 2018 ne cite que les deux bouts : « de 0.4% en 1960 à 2% en 2013 ». La bonne phrase dit plus : elle cite aussi la valeur où le sens change.` }, ...VF([
    [`Ils montent de ${pc(part("me", 1960))} en 1960 à ${pc(part("me", 2004))} en 2004, puis baissent à ${pc(part("me", 2013))} en 2013`, true, "Oui : quand le sens change, on cite la valeur où il change."],
    [`Ils montent sans arrêt, avec ${pc(part("me", 1960))} en 1960 au départ, et ${pc(part("me", 2013))} en 2013 à l’arrivée`, false, "Les deux bouts sont justes. Mais entre 2004 et 2013, la valeur descend.", "Compare 2004 et 2013."],
    [`Ils baissent de moitié, avec ${pc(part("me", 2004))} en 2004 au départ, et ${pc(part("me", 2013))} en 2013 à l’arrivée`, false, "C’est vrai pour la fin. Il manque la montée depuis 1960.", "Que se passe-t-il avant 2004 ?"]]) } },
{ cle: "risque", beat: 1, scene: "table", tag: TAG18, set: { ...T0, T: "entier" }, sujet: "le risque d’une composante",
  text: ["La question demande aussi de montrer le risque pour l’environnement.", { t: "Quelles composantes restent un danger pendant des siècles ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { h: 11, h2: 12, hc: 5 }, d: 1 }], apres: { html: corrige("Les ordures ménagères constituent une menace pour l’environnement au Maroc vu la variété de sa composition et son enrichissement par le plastique et les métaux qui demandent une longue durée pour leur décomposition dans la nature") + "<p>Trois idées, pour 0,5 point.</p>" }, ...VF([
    ["Le plastique et les métaux", true, "Oui : 450 ans, et 200 à 500 ans. Ce qu’on jette s’ajoute à ce qui est déjà là."],
    ["Les matières organiques", false, "C’est la plus grande part, mais elles se décomposent en 3 à 6 mois.", "Quelle colonne parle de durée ?"],
    ["Le papier et le carton", false, "3 à 12 mois : c’est court. Leur part baisse aussi.", "Cherche les durées en années, pas en mois."]]) } },
{ cle: "comparer", beat: 1, scene: "barres", tag: TAG18, set: { jeu: "pays", v: 0, ti: "Trois pays, deux taux", su: "Document 2, valeurs du corrigé" }, html: () => question(Q18[2]), ...construire("comparer"),
  text: ["Commence par la matière organique.", { t: "Construis la phrase qui compare les trois pays.", fort: true }] },
{ cle: "deduire", beat: 1, scene: "barres", set: { jeu: "pays", v: 0, ti: "Trois pays, deux taux", su: "Document 2, valeurs du corrigé" }, sujet: "déduire une caractéristique",
  text: ["Tu as comparé. Maintenant, la question dit <i>déduisez</i>.", { t: "Quelle phrase va plus loin que les barres ?", fort: true }],
  pari: { label: "Réponds", apres: { html: corrige("Les ordures ménagères au Maroc sont caractérisés par leur richesse en matière organique et par leur taux élevé d’humidité … 0.5 pt") }, ...VF([
    ["Les ordures du Maroc sont surtout organiques, et elles sont très humides", true, "Oui : cette phrase dit ce que les nombres montrent."],
    [`Les ordures du Maroc ont ${pc(MA.mo)} de matière organique et ${pc(MA.hu)} d’eau`, false, "Ce sont encore les valeurs lues. Dis ce qu’elles montrent face aux autres pays.", "Ces taux sont-ils forts ou faibles ?"],
    ["Les ordures du Maroc sont plus abondantes que celles des deux autres pays", false, "Le document donne des taux, pas des tonnes. Il ne dit rien de la quantité.", "Les barres sont-elles en %, ou en tonnes ?"]]) } },

/* ===== 2. avec ou sans air ===== */
{ cle: "deux-bacs", beat: 2, scene: "bacs", set: { ...B0 },
  text: ["Les mêmes épluchures, dans deux bacs.", "Le premier est ouvert et retourné chaque semaine. Le second est plein et fermé.", { t: "Lequel fait le même gaz que le marais ?", fort: true }],
  pari: { reveal: [{ p: { air: 1, o2d: 1 }, d: 900 }, { p: { o2d: 0 }, d: 1500 }, { p: { test: 1 }, d: 900 }], apres: { html: "Avec dioxygène, on dit [[aerobie|aérobie]]. Sans dioxygène, [[anaerobie|anaérobie]]." }, ...BET([
    ["Le bac ouvert", "Ses microbes sont actifs, mais ils ont de l’air. Ils respirent, et rejettent du CO₂, qui ne brûle pas."],
    ["Le bac fermé", "Comme la boue sous l’eau, il ne reçoit plus d’air. Ses microbes fermentent, et font du méthane.", 1],
    ["Les deux bacs", "La matière est la même. Mais avec ou sans dioxygène, les microbes ne font pas le même travail."]]) } },
{ cle: "produits", beat: 2, scene: "bacs", set: { ...B0, mil: 1, cases: 1, ti: "Un gaz et un reste, pour chaque bac" }, ...construire("produits"),
  text: ["Chaque bac donne un gaz et un reste.", { t: "Place les quatre étiquettes.", fort: true }] },
{ cle: "nommer", beat: 2, scene: "bacs", tag: "Sciences Physiques, 2020 normale", set: { ...B0 }, sujet: "nommer la technique", html: () => cite("Se produit en aérobie sous l’action des microorganismes qui oxydent la matière organique."),
  text: ["Voici une définition du sujet de 2020.", { t: "Quelle technique décrit-elle ?", fort: true }],
  pari: { label: "Réponds", fixe: true, reveal: [{ p: { tech: 1 }, d: 700 }], apres: { html: `L’autre bac, c’est la [[methanisation|méthanisation]], ou production du biogaz. Le sujet la décrit ainsi :${cite("Se produit en anaérobie sous l’action des microorganismes qui décomposent la matière organique par fermentation.")}` }, ...VF([
    ["La production du biogaz", false, "Le biogaz se forme sans dioxygène : en anaérobie.", "« Aérobie », c’est quel bac ?"],
    ["Le compostage", true, "Oui : le mot « aérobie » décide. C’est le bac ouvert."],
    ["L’incinération", false, "Incinérer, c’est brûler. Aucun microbe n’y travaille.", "Quelle technique a besoin de microbes ?"],
    ["Le recyclage", false, "Recycler, c’est refaire un objet avec la matière d’un autre. Aucun microbe n’y travaille.", "Quelle technique a besoin de microbes ?"]]) } },
{ cle: "bruler", beat: 2, scene: "schema", set: { ...K0, eau: 1, ti: "Brûler les ordures", su: "Un schéma : ni quantité, ni échelle" }, sujet: "l’effet de l’humidité",
  text: ["Une troisième technique : brûler les ordures dans un four. C’est l’[[incineration|incinération]].", "La chaleur sert à faire de l’électricité.", { t: "Que change une ordure très humide ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vap: 1 }, d: 1000 }], ...VF([
    ["La chaleur utile baisse, car l’eau en prend pour s’évaporer", true, "Oui : il en reste moins pour l’électricité."],
    ["La chaleur utile augmente, car la vapeur nourrit le feu", false, "L’eau ne brûle pas. L’évaporer prend de la chaleur.", "Un bois mouillé brûle-t-il mieux qu’un bois sec ?"],
    ["La chaleur utile ne change pas, car tout finit par brûler", false, "La matière sèche brûle, oui. Mais l’eau prend une part de sa chaleur.", "Que faut-il pour changer de l’eau en vapeur ?"]]) } },
{ cle: "lequel", beat: 2, scene: "schema", set: { ...K0, jeu: "sacs", ti: "Deux communes, deux sacs", su: "Humidités inventées pour l’exercice" }, sujet: "choisir une technique",
  text: ["Deux communes veulent produire de l’énergie avec leurs ordures.", "Regarde ce qu’il y a dans chaque sac.", { t: "Que leur conseilles-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rep: 1 }, d: 800 }], apres: { html: "Au bac, l’incinération reste une réponse acceptée. Le corrigé de 2025 dit qu’elle permet « de réduire le volume des déchets et de produire de l’énergie électrique »." }, ...VF([
    ["La méthanisation pour A, l’incinération pour B", true, "Oui : humide et organique pour les microbes, sec pour le four. La technique suit le sac."],
    ["L’incinération pour A, la méthanisation pour B", false, "Tu as croisé les deux. L’eau gêne le four, pas les microbes : la boue du marais est trempée.", "Lequel des deux sacs ressemble à la boue ?"],
    ["L’incinération pour A comme pour B", false, "Elle est possible pour A, mais une grande part de la chaleur évaporerait l’eau.", "Relis l’humidité du sac A."]]) } },
{ cle: "rappel", beat: 2, scene: "schema", tag: "Pause", set: { ...K0, jeu: "tas", ti: "Un tas d’épluchures, sous la pluie" }, sujet: "avec ou sans dioxygène",
  text: ["Fais une pause, puis réponds de mémoire.", "Un tas d’épluchures est tassé, trempé, jamais retourné.", { t: "Qu’est-ce qui se forme au cœur du tas ?", fort: true }],
  verifie: { reveal: [{ p: { coeur: 1 }, d: 900 }], ...VF([
    ["Du méthane, car l’air n’y entre plus", true, "Oui : au cœur, c’est comme dans un marais. On retourne un compost pour cette raison."],
    ["Du compost, car les microbes ont chaud", false, "Il leur manque le dioxygène. Sans lui, ils fermentent.", "L’air passe-t-il dans un tas trempé ?"],
    ["Rien, car les microbes s’arrêtent sans air", false, "Certains microbes vivent très bien sans dioxygène. Pense à la boue du marais.", "Que se passait-il dans la boue ?"]]) } },

/* ===== 3. le reste du sac ===== */
{ cle: "tri", beat: 3, scene: "feuille", tag: "Sciences Physiques, 2016 rattrapage", set: { page: "tri", n: 0 }, sujet: "les étapes du tri",
  html: () => cite("Le tri des déchets est une opération qui se déroule selon les étapes suivantes :", "E1 : transport des colis de déchets triés vers les unités de recyclage.", "E2 : collecte des déchets.", "E3 : tri des déchets à la maison.", "E4 : déchargement des déchets au niveau des centres de tri.", "E5 : tri au niveau des centres de tri."),
  text: ["Un sac contient aussi du métal, du verre, du papier. Il faut les séparer : c’est le [[tri]].", { t: "Dans quel ordre se suivent ces étapes ?", fort: true }],
  pari: { label: "Réponds", fixe: true, reveal: [{ p: { n: 1 }, d: 700 }], ...VF([
    ["E3 → E2 → E4 → E5 → E1", true, "Oui : la maison, la collecte, le déchargement, le second tri, puis le [[recyclage]]."],
    ["E3 → E5 → E4 → E1 → E2", false, "Ici, on trie au centre avant d’y être arrivé. La collecte E2 vient juste après la maison.", "Qui apporte les déchets au centre de tri ?"],
    ["E3 → E4 → E1 → E2 → E5", false, "Ici, on décharge au centre avant d’avoir collecté.", "Qui apporte les déchets au centre de tri ?"],
    ["E3 → E1 → E2 → E5 → E4", false, "Ici, les colis partent au recyclage avant le tri du centre.", "D’où partent les colis triés ?"]]) } },
{ cle: "interet", beat: 3, scene: "schema", tag: "Sciences Physiques, 2021 rattrapage", set: { ...K0, jeu: "relier", ti: "Valoriser : tirer quelque chose d’utile du déchet" }, html: () => cite("<b>Citez</b> deux techniques permettant la valorisation des ordures ménagères en précisant leur intérêt économique :"), ...construire("interet"),
  text: ["Le bac demande souvent à quoi sert une technique.", { t: "Donne à chaque technique ce qu’elle rapporte.", fort: true }] },
{ cle: "cendres", beat: 3, scene: "schema", set: { ...K0, q: 1, ti: "Un incinérateur", su: "Un schéma : ni quantité, ni échelle" }, sujet: "ce qui sort d’un incinérateur",
  text: ["Un camion d’ordures entre dans un incinérateur.", "Tout ce qui peut brûler brûle.", { t: "Que sort-il de l’usine ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { out: 1 }, d: 900 }], ...VF([
    ["De la chaleur, des cendres et des fumées", true, "Oui : le volume baisse beaucoup, d’environ 90\u00a0%. Mais il reste des cendres, et des fumées à filtrer."],
    ["De la chaleur, et plus aucun déchet", false, "La matière ne se change pas en chaleur dans un feu. Elle part en gaz et en cendres.", "Que reste-t-il dans une cheminée ?"],
    ["De la chaleur, de l’eau et du méthane", false, "Le méthane vient de microbes sans dioxygène. Un four brûle avec de l’air, et sans microbes.", "Qui fabrique le méthane ?"]]) } },
{ cle: "pluie", beat: 3, scene: "schema", set: { ...K0, jeu: "decharge", terre: 1, ti: "Une décharge recouverte, vue en coupe", su: "" },
  text: ["Ce qui reste part à la décharge.", "On la recouvre de terre, et l’herbe pousse.", { t: "Dix ans après, que sort-il encore de ces ordures ?", fort: true }],
  pari: { reveal: [{ p: { pluie: 1 }, d: 900 }, { p: { jus: 1 }, d: 1100 }, { p: { gaz: 1 }, d: 900 }], apres: { html: "Ce jus s’appelle le [[lixiviat]] : de l’eau chargée de matière organique, de microbes et de métaux.<p>Le tableau disait 3 à 6 mois, dans la nature. Enfouies et sans air, les épluchures mettent des années.</p>" }, ...BET([
    ["Rien : la terre les a enfermées", "La terre laisse passer la pluie. Et dessous, les microbes travaillent sans air."],
    ["Un jus sale, mais pas de gaz", "Le jus, oui. Mais des épluchures tassées, sans air : pense au marais."],
    ["Un jus sale, et un gaz qui brûle", "La pluie traverse, et emporte ce qu’elle dissout. Les microbes sans air font du méthane.", 1]]) } },
{ cle: "probleme", beat: 3, scene: "schema", set: { ...K0, jeu: "decharge", terre: 1, puits: 1, ti: "Une décharge et un puits", su: "Un schéma, sans échelle" }, sujet: "formuler un problème",
  text: ["Près d’une décharge, l’eau d’un puits sent mauvais.", "Au bac, tu dois savoir <i>formuler un problème</i>.", { t: "Laquelle de ces phrases en est un ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Comment une décharge peut-elle polluer un puits voisin ?", true, "Oui : une question, née des faits, à laquelle une étude peut répondre. On y répond maintenant."],
    ["La décharge a peut-être pollué l’eau du puits voisin.", false, "C’est une hypothèse : une réponse possible. Le problème vient avant, et c’est une question.", "Laquelle est une question qu’une mesure peut trancher ?"],
    ["Faut-il interdire toutes les décharges dans ce pays ?", false, "C’est une question d’opinion, plus large que les faits.", "Laquelle peut se vérifier par des mesures ?"]]) } },
{ cle: "lixiviat", beat: 3, scene: "schema", set: { ...K0, jeu: "decharge", terre: 1, jus: 1, puits: 1, ti: "Du jus jusqu’à la santé", su: "Un schéma, sans échelle" }, ...construire("lixiviat"),
  text: ["Le lixiviat est sous la décharge, sur un sol [[permeable|perméable]].", { t: "Construis la suite, avec cinq maillons sur six.", fort: true }] },
{ cle: "casier", beat: 3, scene: "feuille", tag: "Sciences Physiques, 2025 rattrapage", set: { page: "casier", n: 0 }, sujet: "le but de l’enfouissement",
  html: () => cite("La technique d’enfouissement des déchets vise :", "a. la valorisation des déchets plastiques.", "b. la valorisation des déchets en produisant du compost.", "c. le dépôt des déchets dans des casiers pour éviter la pollution de l’environnement.", "d. la valorisation des déchets métalliques."),
  text: ["Il reste une technique : l’enfouissement. On met les déchets sous la terre.", { t: "Quelle proposition du sujet choisis-tu ?", fort: true }],
  pari: { label: "Réponds", fixe: true, reveal: [{ p: { n: 1 }, d: 700 }], apres: { html: "Le mot à retenir : [[enfouissement]]." }, ...VF([
    ["La proposition a", false, "[[valoriser|Valoriser]], c’est tirer quelque chose du déchet. Un plastique enfoui reste là, sans servir.", "Récupère-t-on quelque chose d’utile quand on enfouit ?"],
    ["La proposition b", false, "Un compost se fait à l’air, et on le récupère. Un déchet enfoui ne l’est pas.", "Récupère-t-on quelque chose d’utile quand on enfouit ?"],
    ["La proposition c", true, "Oui : enfouir, c’est isoler le déchet du sol et de l’eau. On n’en tire rien."],
    ["La proposition d", false, "[[valoriser|Valoriser]] un métal, c’est le recycler. Enfoui, il est perdu.", "Récupère-t-on quelque chose d’utile quand on enfouit ?"]]) } },
{ cle: "mesures", beat: 3, scene: "schema", tag: "Sciences Physiques, 2020 normale", set: { ...K0, jeu: "decharge", terre: 0, jus: 1, puits: 1, lx: 3, ti: "Où couper la chaîne ?", su: "Un schéma, sans échelle" }, sujet: "proposer des mesures",
  html: () => cite("<b>Proposez</b> deux mesures appropriées pour réduire l’impact des déchets ménagers sur les eaux souterraines. (1pt)"),
  text: ["Une bonne mesure coupe un lien de ta chaîne.", { t: "Quelles deux mesures choisis-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { casier: 1 }, d: 1600 }], apres: { html: corrige("Implantation de décharges contrôlées respectant les normes de protection de l’environnement.", "Traitement du lixiviat.", "Traitement des eaux usées.") + "<p>Deux suffisent : 0,5 point chacune.</p><p>Le dessin montre une décharge équipée dès le départ. Une nappe déjà polluée ne se nettoie pas aussi vite.</p>" }, ...VF([
    ["Un fond étanche sous la décharge, et le traitement du lixiviat", true, "Oui : la première coupe l’infiltration, la seconde nettoie le jus recueilli."],
    ["Une couche de terre sur la décharge, et des arbres plantés tout autour", false, "La pluie traverse la terre. Le lixiviat se forme toujours, et descend.", "La terre arrête-t-elle la pluie ?"],
    ["Des puits fermés, et de l’eau livrée par camion", false, "On protège les habitants, un temps. La nappe, elle, continue à recevoir le lixiviat.", "La nappe est-elle moins polluée ?"]]) } },

/* ===== 4. au bac : à toi ===== */
{ cle: "bac-verbes", beat: 4, scene: "table", tag: TAG18, set: { ...T0, T: "entier" }, sujet: "lire la consigne", html: () => question(Q18[1]),
  text: ["Voici l’exercice de 2018 en entier. Tu connais déjà ses deux premiers documents.", { t: "Quel est ton premier geste ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Repérer les verbes qui disent quoi faire", true, "Oui : il faut décrire, puis montrer. Deux verbes, donc deux réponses, et des points pour chacune."],
    ["Recopier le tableau, sans oublier de valeur", false, "Le tableau est déjà sur le sujet. Les points vont à ce que tu en dis.", "Combien de choses la question demande-t-elle ?"],
    ["Chercher dans le cours ce qu’est un déchet", false, "La question part du document. Le cours viendra pour expliquer.", "Par quels mots la question commence-t-elle ?"]]) } },
{ cle: "bac-copie", beat: 4, scene: "table", set: { ...T0, T: "entier" }, ctl: "lignes", html: () => volet("Relire la question 1", cite(Q18[1])),
  text: ["Voici la réponse du corrigé à la question 1, ligne par ligne.", { t: "Avant chaque ligne, dis-toi quel verbe elle sert.", fort: true }],
  deriv: [
    ["La matière organique : faible diminution de son pourcentage de 75% en 1960 à 70% en 2013", "décrire · 0,25", { h: 10 }],
    ["Le plastique : augmentation importante de son pourcentage de 0,3% en 1960 à 10% en 2013", "décrire · 0,25", { h: 11 }],
    ["Les métaux : augmentation de son pourcentage de 0.4% en 1960 à 2% en 2013", "décrire · 0,25", { h: 12 }],
    ["Le papier-carton : diminution importante de son pourcentage de 20% en 1960 à 7% en 2013", "décrire · 0,25", { h: 13 }],
    ["Les ordures ménagères constituent une menace pour l’environnement au Maroc vu la variété de sa composition et son enrichissement par le plastique et les métaux qui demandent une longue durée pour leur décomposition dans la nature", "montrer · 0,5", { h: 11, h2: 12, hc: 5 }],
  ].map(([h, r, p]) => ({ tex: "", alt: h, h, r, p, d: 1 })) },
{ cle: "bac-valoriser", beat: 4, scene: "barres", set: { jeu: "pays", v: 0, ti: "Trois pays, deux taux", su: "Document 2, valeurs du corrigé" }, sujet: "proposer deux techniques",
  html: () => volet("Relire la question 2 et le corrigé", cite(Q18[2]) + corrige("La matière organique : augmentation de son pourcentage dans les ordures ménagères au Maroc (80%) par rapport à la France (30%) et USA (18%) … 0.25 pt", "L’humidité : : augmentation de son taux dans les ordures ménagères au Maroc (60%) par rapport à la France (35%) et USA (33%) … 0.25 pt", "Les ordures ménagères au Maroc sont caractérisés par leur richesse en matière organique et par leur taux élevé d’humidité … 0.5 pt")) + question(Q18[3]),
  text: ["La question 2, tu l’as déjà faite. La question 3 part de là.", { t: "Quelles techniques proposes-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: corrige("Vu que les ordures ménagères du Maroc sont riche en matière organique on peut utiliser comme technique de traitement : le compostage et la bio- méthanisation … 0.5pt") }, ...VF([
    ["Le compostage et la méthanisation", true, "Oui : dans les deux, des microbes se nourrissent de matière organique, et ils ont besoin d’humidité. Le compost, on le retourne pour lui garder de l’air."],
    ["Le recyclage et l’enfouissement", false, "Recycler sert au métal ou au papier. Enfouir ne valorise rien.", "Que contiennent surtout ces ordures ?"],
    ["L’incinération et l’enfouissement", false, "Des ordures humides brûlent mal. Et enfouir ne valorise rien.", "Qui se nourrit de matière organique ?"]]) } },
{ cle: "dbo", beat: 4, scene: "feuille", tag: TAG18, set: { page: "dbo", n: 0 }, sujet: "lire la DBO₅",
  text: ["La suite de l’exercice traite un lixiviat. La [[dbo5|DBO₅]] est le dioxygène que des microbes consomment en 5 jours, dans un litre d’eau, pour oxyder la matière organique.", { t: `Que veut dire une DBO₅ de ${fr(DBO0)} mg/L ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { n: 1 }, d: 700 }], apres: { html: "La [[dco|DCO]] mesure le même besoin, mais avec un produit chimique, qui oxyde presque tout." }, ...VF([
    ["Il y a beaucoup de matière à oxyder", true, "Oui : plus il y a à décomposer, plus les microbes demandent de dioxygène."],
    ["Il y a beaucoup de dioxygène dissous", false, "C’est une demande, pas une réserve.", "Dans la définition, le dioxygène est-il fourni ou consommé ?"],
    ["Il y a beaucoup de microbes morts", false, "La DBO₅ ne compte pas les microbes. Elle mesure ce qu’ils demandent.", "Quelle grandeur mesure-t-on : des microbes, ou du dioxygène ?"]]) } },
{ cle: "bac-comparer", beat: 4, scene: "courbe", set: { k: "dbo", mk: 1, ti: "Lixiviat aéré et lixiviat témoin", su: "Document 4, figure a, redessinée" }, html: () => question(Q18[4]), ...construire("bac-comparer"),
  text: ["Commence par la DBO₅, au 20ᵉ jour.", { t: "Construis la phrase qui compare.", fort: true }] },
{ cle: "bac-chaine", beat: 4, scene: "schema", set: { ...K0, jeu: "aeration", ti: "Deux bacs de lixiviat", su: "Document 3, redessiné et simplifié" }, html: () => question(Q18[5]) + volet("La remarque du document 3", cite("Remarque : la force du courant d’air généré par les aérateurs du dispositif d’aération contribue à la dégradation des matières oxydables")), ...construire("bac-chaine"),
  text: ["Cherche ce qui diffère entre les deux bacs.", { t: "Construis la chaîne jusqu’à la DBO₅.", fort: true }] },
{ cle: "seul-comparer", beat: 4, scene: "table", tag: "Sciences Physiques, 2022 rattrapage", set: { ...T0, T: "lourds" }, sujet: "comparer deux lixiviats", html: () => question(Q22),
  text: ["Un autre sujet, sans aide. Écris d’abord ta comparaison sur une feuille.", { t: "Laquelle s’en rapproche le plus ?", fort: true }],
  pari: { label: "Réponds : quelle comparaison ?", apres: { html: corrige("Le lixiviat de Marrakech présente des teneurs élevées en métaux lourds (Zn, Cu, Ni, Cr, As) par rapport à celle de Rabat … 0.75") + "<p>Ajoute un couple de valeurs : il montre ce que tu dis.</p>" }, ...VF([
    [`Les cinq métaux sont plus concentrés à Marrakech : chrome, ${fr(metal("Cr").marrakech)} contre ${fr(metal("Cr").rabat)} ppm`, true, "Oui : l’idée générale, puis un couple de valeurs qui la montre."],
    [`Le cuivre est le plus concentré à Marrakech : ${fr(metal("Cu").marrakech)} ppm, contre ${fr(metal("As").marrakech)} pour l’arsenic`, false, "Tu as comparé des métaux entre eux. La question compare deux décharges.", "Quels sont les deux lieux à opposer ?"],
    [`Les cinq métaux sont présents dans les deux villes : zinc, ${fr(metal("Zn").marrakech)} et ${fr(metal("Zn").rabat)} ppm`, false, `C’est vrai, et cela cache l’essentiel : l’écart entre ${fr(metal("Zn").marrakech)} et ${fr(metal("Zn").rabat)}.`, "Que dit l’écart entre ces deux nombres ?"]]) } },
{ cle: "seul-expliquer", beat: 4, scene: "table", set: { ...T0, T: "lourds" }, sujet: "expliquer une composition", html: () => ty(`<p class="de-src">Le document 3 :</p>${cite(DOC3)}`),
  text: ["Seconde moitié : « expliquez la composition ». Écris ta chaîne sur une feuille.", { t: "Laquelle est juste, du début à la fin ?", fort: true }],
  pari: { label: "Réponds : quelle chaîne ?", apres: { html: corrige("Les artisans travaillant le cuir utilisent le tannage au chrome et autres éléments → Rejet des déchets solides qui contiennent les métaux lourds dans la décharge de Marrakech → lixiviats fortement chargés en métaux lourds … 0.75") + liste(["la source : le tannage", "le déchet, chargé en métaux", "le lieu : la décharge", "le résultat : le lixiviat"]) }, ...VF([
    ["tannage → déchets chargés en métaux → décharge → lixiviat chargé", true, "Oui : la source, le déchet, le lieu, le résultat."],
    ["tannage → métaux versés dans l’oued → décharge → lixiviat chargé", false, "Le document dit où vont ces déchets : à la décharge. Il ne parle pas d’un oued.", "Où les déchets solides sont-ils stockés ?"],
    ["tannage → cuir chargé en métaux → décharge → lixiviat chargé", false, "Le cuir est le produit de l’atelier. Suis plutôt ce que l’atelier rejette.", "Qu’est-ce qui sort de l’atelier, en plus du cuir ?"]]) } },
{ cle: "definir", beat: 4, scene: "feuille", tag: "Sciences Physiques, 2025 rattrapage", set: { page: "definir", n: 0 }, sujet: "définir une notion",
  text: ["En première partie, on te demande de définir. Ici, le lixiviat.", "Écris ta définition sur une feuille.", { t: "Laquelle a tout ce qu’il faut ?", fort: true }],
  pari: { label: "Réponds : quelle définition ?", reveal: [{ p: { n: 1 }, d: 800 }], apres: { html: corrige("Liquide résiduel, issu de l’infiltration de l’eau à travers les déchets, enrichi de polluants organiques , de métaux lourds et de microbes.") + "<p>D’autres mots tombent : compostage, méthanisation, incinération, tri, [[fertilisant-organique|fertilisant organique]].</p>" }, ...VF([
    ["Un liquide issu de l’eau qui traverse les déchets, chargé de polluants", true, "Oui : ce que c’est, d’où ça vient, ce que ça contient."],
    ["Un liquide très sale et toxique, qu’on trouve sous toutes les décharges", false, "C’est une description. Il manque d’où il vient : l’eau qui traverse.", "Comment ce liquide se forme-t-il ?"],
    ["Un gaz issu de la fermentation des déchets, chargé en méthane", false, "Tu as défini le biogaz. Le lixiviat est un liquide.", "Pense à la pluie sur la décharge."]]) } },
{ cle: "bac-redige", beat: 4, scene: "schema", cadreToile: [10, 118, 970, 465], tag: "Sciences Physiques, 2024 rattrapage", set: { ...K0, jeu: "margines", ti: "", su: "" }, sujet: "l’intérêt d’un traitement des margines", html: () => question(Q24) + ty(`<p class="de-src">Ce que dit le sujet :</p>${cite(M24[0], M24[1])}<p class="de-src">Ce qu’on a trouvé avant :</p><ul><li>Après les rejets, les algues et les bactéries se multiplient dans les eaux du barrage Sahla : c’est l’eutrophisation.</li><li>À la station de M’kansa, l’eau polluée demande plus de réactifs. Produire un mètre cube d’eau potable coûte environ 5,12 Dh, au lieu de 0,87 Dh.</li></ul>`),
  text: ["Les margines sont les déchets liquides des huileries d’olive. Le schéma, tiré du document 3, montre un traitement et ce qui en sort.", { t: "Rédige ta réponse : deux idées pour l’environnement, deux pour l’économie.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Pars de chaque sortie du schéma. Pour chacune, demande-toi ce qu’elle évite, ou ce qu’elle remplace.", "Relie aussi l’eau traitée aux deux résultats trouvés avant : le barrage, et le prix de l’eau."],
    lignes: [
      { t: "Environnement. J’ai écrit une idée juste : moins de polluants dans l’eau, ou moins de risque d’eutrophisation, ou moins de pollution par les engrais chimiques.", p: 0.25 },
      { t: "Environnement. J’en ai écrit une deuxième de cette liste.", p: 0.25 },
      { t: "Économie. J’ai écrit une idée juste : moins de réactifs, donc une eau potable moins chère ; ou le méthane réduit la facture d’énergie ; ou le fertilisant réduit les dépenses en engrais.", p: 0.25 },
      { t: "Économie. J’en ai écrit une deuxième de cette liste.", p: 0.25 }],
    note: "Le corrigé donne 0,5 pt à l’environnement et 0,5 pt à l’économie, et accepte deux idées pour chacun. Nous comptons 0,25 pt par idée." } },

/* ===== 5. bilan ===== */
{ cle: "fin", beat: 5, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Une décharge tassée et humide ressemble à un marais. Elle fait du méthane, elle aussi.", { t: "Avec ou sans dioxygène : c’est la question à te poser devant chaque tas.", fort: true }], html: () => finHTML() },
];
function liste(L) { return `<p class="de-src">Compare avec ta feuille :</p><ul class="de-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`; }

/* ---------- les mots ---------- */
const mots = {
  methane: { t: "méthane", d: "Un gaz de formule CH₄, qui brûle avec une flamme bleue. C’est aussi un gaz à effet de serre : on en parlera dans la leçon sur l’air." },
  aerobie: { t: "aérobie", d: "Avec du dioxygène. Les microbes aérobies en ont besoin pour respirer." },
  anaerobie: { t: "anaérobie", d: "Sans dioxygène. Des microbes y vivent très bien : ils fermentent." },
  compost: { t: "compost", d: "Le reste émietté du compostage. Il ressemble à un terreau, et enrichit le sol." },
  methanisation: { t: "méthanisation", d: "Au bac : « Décomposition biologique des déchets organiques en condition d’anaérobiose pour produire du biogaz. » (sujet 2024, normale) Pour aller plus loin : son reste pâteux s’appelle le digestat." },
  biogaz: { t: "biogaz", d: "Un mélange de méthane, qui brûle, et de CO₂. Il se forme quand des microbes décomposent la matière organique sans dioxygène." },
  incineration: { t: "incinération", d: "Au bac : « Technique de traitement des déchets qui consiste à les brûler dans des fours. Elle permet de réduire le volume des déchets et de produire de l’énergie électrique » (corrigé 2025, rattrapage)." },
  recyclage: { t: "recyclage", d: "Se servir d’un déchet comme matière première pour fabriquer un nouvel objet : du métal, du papier, du verre, du plastique." },
  tri: { t: "tri", d: "Au bac : « opération visant à séparer les ordures ménagères en différentes catégories en vue d’en faciliter leur élimination par des processus spécifiques à chaque catégorie. » (corrigé 2020, normale)" },
  lixiviat: { t: "lixiviat", d: "Au bac : « est le liquide résiduel engendré par la percolation de l’eau et des liquides à travers une zone de stockage de déchets, il se caractérise par son enrichissement par les microbes, les métaux lourds et la matière organique » (corrigé 2019, rattrapage). En simple : l’eau sale qui a traversé les déchets." },
  "fertilisant-organique": { t: "fertilisant organique", d: "Au bac : « fertilisant obtenu par la décomposition de la matière organique des déchets en aérobie sous l’action des microorganismes » (corrigé 2019, rattrapage)." },
  permeable: { t: "perméable", d: "Qui laisse passer l’eau. Le contraire est imperméable, ou étanche." },
  nappe: { t: "nappe", d: "De l’eau souterraine, dans une roche ou un sable qu’elle remplit. Les puits y prennent leur eau." },
  enfouissement: { t: "enfouissement", d: "Déposer les déchets dans des casiers, creusés et préparés pour éviter la pollution." },
  dbo5: { t: "DBO₅", d: "Au bac : « indicateur qui exprime la demande en oxygène nécessaire pour l’oxydation biologique de la matière organique dans un litre d’eau pendant cinq jours en obscurité. » (sujet 2019, rattrapage)" },
  dco: { t: "DCO", d: "La demande en oxygène pour l’oxydation chimique de la matière organique, dans un litre d’eau." },
  valoriser: { t: "valoriser", d: "Tirer du déchet une matière ou une énergie utile. Au bac, l’incinération en fait partie, car on récupère de la chaleur." },
  "matiere-organique": { t: "matière organique", d: "La matière qui vient des êtres vivants : épluchures, restes, feuilles. Des microbes peuvent la décomposer." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["rappel", "nommer"], "avec ou sans dioxygène", "l’exercice 3"],
  [["lequel", "casier", "bac-valoriser", "bruler"], "la technique qui va avec le sac", "l’exercice 4"],
  [["risque"], "la plus grande part prise pour la plus durable", "l’exercice 1"],
  [["metaux", "deduire", "bac-verbes"], "des valeurs lues, sans la phrase qui va avec", "l’exercice 1"],
  [["seul-comparer"], "une valeur seule à la place d’une comparaison", "l’exercice 2"],
  [["cendres"], "brûler fait tout disparaître", "l’exercice 4"],
  [["mesures", "seul-expliquer"], "un maillon oublié", "l’exercice 5"],
  [["definir"], "une définition incomplète", "l’exercice 8"],
  [["tri", "probleme"], "les items de première partie", "l’exercice 7"],
  [["dbo"], "la DBO₅ prise pour une réserve", "l’exercice 6"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("sac") != null) paris.push(ctx.rep("sac") === 1 ? "tu avais vu que la matière organique prend la plus grande part" : "la part de la matière organique t’a surpris");
  if (ctx.rep("pluie") != null) paris.push(ctx.rep("pluie") === 2 ? "tu avais prévu le jus et le gaz de la décharge" : "ce qui sort d’une décharge recouverte t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="de-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="de-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="de-res">Dans les exercices, d’autres villes et d’autres déchets t’attendent.</p><a class="lien-exos" href="/pilote/dechets/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Les trois gestes</div><ol><li><b>Décrire</b> : le sens, les valeurs, les dates, et la valeur où le sens change.</li><li><b>Comparer</b> : la même grandeur, deux lieux, une seule phrase.</li><li><b>Expliquer</b> : une chaîne, sans maillon manquant.</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const CTL = {
  // une phrase, une chaîne ou des cases à remplir : un bloc à la fois ; un mauvais bloc se grise et reçoit un indice
  phrase: { html: (st) => { const P = PH[st.k], L = [...P.L, ...Object.keys(P.ko || {})].sort((a, b) => a.localeCompare(b, "fr"));
      return ty(`${P.lien ? '<p class="de-phrase" id="deph"></p>' : ""}<p class="ctl-note" id="demsg" aria-live="polite"></p><div class="ctl"><div class="de-chips" role="group" aria-label="Les blocs">${L.map((t) => `<button type="button" class="de-chip ctl-btn" data-bloc="${t}">${t}</button>`).join("")}</div></div><div class="apres" id="defin"></div>`); },
    init(st) {
      const P = PH[st.k], Z = S.de[st.k], sc = scenes[st.scene], prm = P.param || "pl";
      const montrer = (anime) => { if (!P.sc) return; st.base[prm] = Z.n; st.pre[prm] = Z.n; if (anime) { ctx.stop(); ctx.tween(sc, { [prm]: Z.n }, 600); } };
      const sync = (msg) => { const n = Z.n, fini = n >= P.L.length;
        root.querySelectorAll("[data-bloc]").forEach((b) => { const t = b.dataset.bloc, i = P.L.findIndex((x) => ty(x) === t || x === t), pose = i >= 0 && i < n; b.disabled = fini || pose || Z.ko.has(t); b.classList.toggle("de-place", pose); });
        root.querySelector(".de-chips").hidden = fini; // tout est posé : la phrase et le corrigé prennent la place
        const ph = $("#deph"); if (ph) ph.innerHTML = ty(n ? P.L.slice(0, n).join(P.lien) + (fini ? "." : ` ${P.lien.trim() || ""} …`) : "…");
        $("#demsg").innerHTML = ty((msg ? msg + "<br>" : "") + (fini ? "<b>C’est complet.</b>" : `<b>${P.qs ? P.qs[n] : P.q + (/^(Que rapporte|Qu’est-ce)/.test(P.q) ? ` ${P.but[n]} ?` : ` pour ${P.but[n]} ?`)}</b>`));
        $("#defin").innerHTML = fini ? motsHTML(ty(P.fin(sc))) : ""; };
      root.querySelectorAll("[data-bloc]").forEach((b) => b.addEventListener("click", () => {
        const n = Z.n; if (n >= P.L.length) return; const t = b.dataset.bloc, i = P.L.findIndex((x) => ty(x) === t || x === t);
        if (i === n) { Z.n = n + 1; Z.ko = new Set(); montrer(true); sync("Oui."); ctx.majNav(); }
        else { const k = P.ko && Object.keys(P.ko).find((x) => ty(x) === t || x === t); Z.ko.add(t); sync(k ? P.ko[k] : P.faux ? P.faux(P.L[i], n) : "Pas à cette place."); }
        const s = root.querySelector("[data-bloc]:not([disabled])"); if (s) s.focus({ preventScroll: true });
        // au téléphone, la scène reste collée en haut : le retour et la phrase doivent rester visibles sous elle
        const d = root.querySelector(".stage-wrap").getBoundingClientRect(), m = ($("#deph") || $("#demsg")).getBoundingClientRect();
        if (d.right > m.left && m.top < d.bottom + 8) window.scrollBy(0, m.top - d.bottom - 8);
      }));
      montrer(false); sync("");
    } },
  // la copie, ligne à ligne, dans la police de l'interface
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("de-ligne"); } }); } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  reset() { neuf(); STEPS.forEach((st) => { const P = PH[st.cle]; if (P && P.sc && st.base) { const q = P.param || "pl"; st.base[q] = 0; st.pre[q] = 0; } }); },
  plain: (s) => s.replace(/→/g, " donne ").replace(/₂/g, " 2").replace(/₄/g, " 4").replace(/₅/g, " 5") };
});
}
