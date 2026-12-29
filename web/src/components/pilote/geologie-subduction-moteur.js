/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Ce qui fond sous les volcans » : la subduction, le métamorphisme et le magma (SVT, 2ᵉ Bac, SVT et Sciences Physiques), format v3.
 * Plan d'auteur : docs/refonte/specs/geologie-subduction.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * content/svt/chaines-de-montagnes/bank.yaml (2016 N, 2017 N, 2019 N, 2022 N, 2022 R, 2023 R, 2023 R PC, 2026 N).
 *
 * Sept parties : l'énigme, ce qu'il faut savoir, la température sous terre, dans la plaque, sous les volcans, le bac, le retour.
 * Les scènes : geologie-subduction-scenes-{a,b}.js ; la plaque, les courbes et les domaines : geologie-subduction-outils.js ; les contours des sujets :
 * geologie-subduction-sujets.js. Le gneiss, les granites et le côté chaud du diagramme restent à la leçon 3 : rien ici.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./geologie-subduction-autrement";
import { outilsGeologie, clamp, fr, trajet, loin } from "./geologie-subduction-outils";
import { scenesCoupe, poser, NOMS16 } from "./geologie-subduction-scenes-a";
import { scenesGraphes } from "./geologie-subduction-scenes-b";

const FIN = [
  ["La plaque plonge vite : elle reste froide.", "Loin d’elle, à la même profondeur, il fait bien plus chaud."],
  ["La pression monte : d’autres minéraux.", "La roche change sans fondre. C’est du métamorphisme."],
  ["Les minéraux qui changent rejettent de l’eau.", "Elle monte dans le manteau du dessus."],
  ["Avec cette eau, le manteau fond en partie.", "Le magma nourrit les volcans."],
];
const LEGENDE = NOMS16.map((mesure, i) => ({ cause: String(i + 1), mesure }));

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

const O = outilsGeologie(ctx);
const { ty } = O;
scenesCoupe(ctx, O);
scenesGraphes(ctx, O, { FIN });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const HYPO17 = `<ul><li>« <b>Hypothèse 1 :</b> Le magma provient de la fusion partielle de la péridotite du manteau supérieur chevauchant »</li><li>« <b>Hypothèse 2 :</b> Le magma provient de la fusion partielle d’une roche appartenant à la croûte océanique subduite. »</li><li>« <b>Hypothèse 3</b> : Le magma provient de la fusion partielle de la péridotite du manteau subduite. »</li></ul>`;
const ENONCES = {
  n16: { t: "L’énoncé (2016 normale, question IV)", d: `<p>« <b>IV.</b> La figure ci-contre représente un schéma simplifié de la subduction, <b>recopiez</b> le numéro de chaque élément et <b>donnez</b> le nom qui lui correspond. (1pt) »</p>`, n: "Le schéma de la scène est celui du sujet, redessiné." },
  n17a: { t: "L’énoncé (2017 normale, exercice 4, question 1)", d: `<p>« Le document 1 présente la répartition des isothermes dans une zone de subduction et l’emplacement de trois échantillons de roches : l’échantillon (A), l’échantillon (B) et l’échantillon (C). »</p><p>« <b>1.</b> En utilisant le document 1, <b>déterminez</b> la profondeur et la température dans lesquelles se trouvent chacun des trois échantillons A, B et C. <b>(0,75pt)</b> »</p>`, n: "A : péridotite du manteau chevauchant. B : roche de la croûte océanique plongeante. C : péridotite du manteau plongeant." },
  n17b: { t: "L’énoncé (2017 normale, exercice 4, question 2-a)", d: `${HYPO17}<p>« <b>Remarque :</b> Le basalte est une roche qui appartient à la croûte océanique plongeante. »</p><p>« <b>a - Déterminez</b> le domaine auquel appartient l’échantillon de la roche B et le domaine auquel appartient l’échantillon de la roche C puis <b>testez</b> la validité des deux hypothèses 2 et 3. <b>(0.75 pt)</b> »</p>`, n: "Courbes 1 et 3 : roche hydratée. Courbes 2 et 4 : roche non hydratée. À gauche de sa courbe, une roche est solide (S). À droite, elle est en partie fondue (S+L)." },
  n17c: { t: "L’énoncé (2017 normale, exercice 4, question 3)", d: `<p>« ① plagioclase + chlorite + actinote → glaucophane + H₂O »</p><p>« ② plagioclase + glaucophane → jadeite + grenat + H₂O »</p><p>« <b>3.</b> En exploitant les données du document 3, <b>expliquez</b> les changements minéralogiques en passant de la roche R₁ à la roche R₂ et de la roche R₂ à la roche R₃ puis <b>déduisez</b> l’origine de l’eau nécessaire à la formation du magma dans les zones de subduction. <b>(0,75 pt)</b> »</p>`, n: "" },
  n26b: { t: "L’énoncé (2026 normale, exercice 4, question 2)", d: `<p>« <b>2.</b> En vous basant sur le document 2, <b>décrivez</b> la variation de la composition minéralogique des roches, lorsqu’on passe : »</p><ul><li>« Du Gabbro à R₁ »</li><li>« De R₁ à R₂ »</li><li>« De R₂ à R₃ »</li></ul><p>« <b>(0.75 pt)</b> »</p>`, n: "Le document 2 : quatre lames minces de roches du Petit Caucase." },
  n26c: { t: "L’énoncé (2026 normale, exercice 4, question 3)", d: `<p>« <b>3.</b> En vous basant sur le document 3, <b>décrivez</b> l’évolution de la température et de la pression lorsqu’on passe de R₁ à R₂, ensuite de R₂ à R₃, puis <b>déduisez</b> le type de métamorphisme responsable de la formation de ces roches. <b>(0.75 pt)</b> »</p>`, n: "Les nombres 1 à 5 sont des domaines de minéraux." },
  r23c: { t: "L’énoncé (2023 rattrapage, exercice 4)", d: `<ul><li>« <b>Hypothèse 1 :</b> ce complexe rocheux a subi une subduction avant d’être porté en altitude lors de la collision. »</li><li>« <b>Hypothèse 2 :</b> ce complexe n’a pas subi une subduction, mais une obduction puis porté en altitude par la collision. »</li></ul><p>La question 4 demande de « vérifier les deux hypothèses proposées ».</p>`, n: "« Ce complexe rocheux » : l’ophiolite du Chenaillet. Le document 2 montre les minéraux ; la scène les met en tableau." },
  n22: { t: "L’énoncé (2022 normale, exercice 4, question 3)", d: `<p>« Le document 1 montre quelques caractéristiques d’une zone de subduction et la localisation des magmas. »</p><p>« <b>3.</b> En exploitant les données du document 1, <b>montrez</b> que ces conditions se réalisent dans la zone de subduction. <b>(1 pt)</b> »</p>`, n: "« Ces conditions » : celles de la question 2. On a trouvé, pour la fusion partielle : une péridotite hydratée ; de 80 à 160 km de profondeur ; de 800 à 1 250 °C ; de 2,5 à 5 GPa." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail ge-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="ge-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="ge-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const volet = (t, d) => `<details class="detail"><summary>${t}</summary>${d}</details>`;
const liste = (L, t = "Compare avec ta feuille") => `<div class="pari-k">${t}</div><ul class="ge-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour, rang où il se juge] : avant ce rang, son retour donnerait la suite ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est pas le suivant ;
   phrase : les maillons forment une phrase ; P : ce que la scène montre après chaque maillon. */
const CHAINES = {
  verdict: { M: ["la plaque s’enfonce, et la pression monte", "ses minéraux changent, à l’état solide", "ils rejettent de l’eau, qui monte", "le manteau du dessus fond en partie", "le magma monte jusqu’aux volcans"], X: [["la plaque fond, en frottant contre l’autre", "À 100 km, la plaque a moins de 500 °C. Relis ce que disait la carte des isothermes."]], ordre: [3, 5, 1, 4, 0, 2], P: [{ m: 1 }, { m: 2 }, { m: 3 }, { m: 4 }, { m: 5 }],
    I: ["Pars du mouvement de la plaque.", "La pression a monté. Qu’est-ce que cela change dans la roche ?", "Les nouveaux minéraux tiennent moins d’eau. Que devient-elle ?", "L’eau est arrivée dans la péridotite chaude.", "Il y a du liquide à 100 km. Où va-t-il ?"],
    suite: `<p>Tu tiens la réponse de l’énigme. <b>La plaque ne fond pas. Elle s’essore, et c’est le manteau d’au-dessus qui fond.</b></p><p>Un item de 2023, au rattrapage : le magmatisme des zones de subduction « a pour origine la fusion ». La bonne fin :</p>${cite("« partielle de la péridotite de la plaque chevauchante. »")}` },
  "bac17-tester": { phrase: 1, M: ["B est un basalte : figure (b), domaine 4.", "Dans ce domaine, la roche est solide : pas de magma.", "L’hypothèse 2 est invalide."], X: [["B est une péridotite : figure (a), domaine 1.", "D’où vient B ? Relis la remarque de l’énoncé."], ["Dans ce domaine, la roche est en partie fondue : du magma.", "Le domaine 4 est-il à gauche ou à droite de la courbe 3 ?", 1], ["L’hypothèse 2 est valide.", "Sans liquide, cette roche peut-elle donner le magma ?", 2]], ordre: [3, 1, 5, 0, 4, 2], P: [{ n: "4" }], // un texte : la scène ne passe pas par les domaines 1, 2 et 3
   
    I: ["Commence par la roche, sa figure et son domaine.", "Lis l’état de la roche dans ce domaine.", "Il reste à juger l’hypothèse."],
    suite: `<p>Même chemin pour C, une péridotite à 220 km et 800 °C : figure (a), domaine 1, solide. Le corrigé (0,75 pt) :</p>${cite("« l’échantillon B appartient au domaine 4, l’échantillon C appartient au domaine 1 »", "« les deux échantillons appartiennent à des domaines dans lesquels les roches sont à l’état solide (S) et le magma ne peut pas se former, donc les hypothèses 2 et 3 sont invalides »")}<p>Reste A : domaine 2, entre les deux courbes. Avec de l’eau, cette péridotite fond en partie. L’hypothèse 1 est valide (question 2-b).</p>${cite("« La condition essentielle pour la fusion partielle de la péridotite est la présence de l’eau »")}` },
  "bac17-eau": { phrase: 1, M: ["La plaque s’enfonce : la pression et la température augmentent.", "Donc R₁ devient R₂ (réaction ①), puis R₂ devient R₃ (réaction ②).", "Ces réactions libèrent de l’eau.", "L’eau du magma vient donc de la croûte océanique subduite."], X: [["Ces réactions consomment de l’eau.", "De quel côté de la flèche se trouve H₂O ?", 2], ["L’eau du magma vient donc du manteau chevauchant.", "Quelle roche subit les réactions ① et ② ?", 3]], ordre: [5, 2, 0, 4, 3, 1],
    I: ["Commence par ce qui change autour de la roche.", "Cite les deux passages, avec leur réaction.", "Lis la fin de chaque réaction.", "Il reste à dire d’où vient cette eau."],
    suite: `Le corrigé (0,5 puis 0,25 pt) :${cite("« subduction de la lithosphère océanique → augmentation de la pression et de la température conduit à des réactions minéralogiques et transformation de la roche R1 en R2 (réaction 1), puis transformation de la roche R2 en R3 (réaction 2) »", "« l’eau nécessaire à la genèse des magmas provient des réactions minéralogiques 1 et 2 que subissent les minéraux des roches de la croûte océanique subduite sous l’effet de l’augmentation de la pression et de la température »")}` },
  "bac26-mineraux": { M: ["Du gabbro à R₁ : les feldspaths disparaissent ; l’actinote et le plagioclase apparaissent.", "De R₁ à R₂ : l’actinote disparaît ; le glaucophane apparaît.", "De R₂ à R₃ : le glaucophane, le pyroxène et le plagioclase disparaissent ; le grenat et la jadéite apparaissent."], X: [["De R₁ à R₂ : le glaucophane disparaît ; l’actinote apparaît.", "Lequel des deux est écrit dans la lame d’arrivée ?", 1], ["De R₂ à R₃ : le glaucophane disparaît ; le grenat et la jadéite apparaissent.", "Compte les minéraux de R₂ : lesquels retrouves-tu dans R₃ ?", 2]], ordre: [4, 1, 3, 0, 2], bravo: "Tes trois passages sont décrits.", ouvre: "Choisis le premier passage.",
    I: ["Commence par le passage qui part du gabbro.", "Passe à R₂.", "Il reste le dernier passage."],
    suite: `Le corrigé :${cite("« Du Gabbro à R1 : disparition de feldspaths et apparition d’actinote et plagioclase. »", "« De R1 à R2 : disparition d’actinote et apparition de glaucophane. »", "« De R2 à R3 : disparition de glaucophane, pyroxène et plagioclase et apparition de grenat et jadéite. »")}<p>« Décrivez » : on dit ce qu’on voit. La cause vient à la question suivante.</p><p class="ge-note">Le plagioclase est un feldspath. Garde quand même les mots des étiquettes.</p>` },
  "bac26-trajet": { phrase: 1, M: ["De R₁ à R₂, la pression monte beaucoup et la température baisse.", "De R₂ à R₃, la pression monte encore, et la température change à peine.", "C’est donc un métamorphisme dynamique."], X: [["De R₁ à R₂, la pression et la température montent ensemble.", "Suis la courbe de R₁ à R₂ : va-t-elle vers la droite, ou vers la gauche ?"], ["De R₂ à R₃, la pression change à peine, et la température monte.", "La pression se lit vers le bas. De combien la courbe descend-elle ?", 1], ["C’est donc un métamorphisme thermodynamique.", "Celui-là demande une pression et une température qui montent ensemble. Que fait la température ici ?", 2]], ordre: [3, 1, 5, 4, 2, 0],
    I: ["Commence par le premier passage.", "Décris maintenant le second passage.", "Il reste à nommer ce métamorphisme."],
    suite: `Le corrigé (0,5 puis 0,25 pt) :${cite("« De R1 à R2 : ce passage est caractérisé par une forte augmentation de la pression (de 350 à 600 MPa), et une diminution de la température (de 380 à 240°C). »", "« De R2 à R3 : ce passage est caractérisé par une forte augmentation de la pression (de 600 à1580 MPa), et une très faible augmentation de la température (240 à 300°C). »", "« Il s’agit d’un métamorphisme dynamique. »")}<p>Sur la figure, on lit plutôt 200 à 250 MPa pour R₁, et 270 °C pour R₂. Écris ce que tu lis, avec l’unité. Le sens de la variation, lui, ne change pas.</p>` },
};

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const RELIERS = ["sav-plonge"];
const neuf = () => {
  S.geCh = {}; for (const k in CHAINES) S.geCh[k] = { pose: [], ko: new Set() };
  S.geLi = {}; for (const k of RELIERS) S.geLi[k] = { n: 0, ko: new Set() };
  S.geRg = { fini: false, q: false, dit: "", err: "", ko: new Set() };
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "La température sous terre", court: "Chaleur" }, { name: "Dans la plaque qui s’enfonce", court: "Plaque" },
  { name: "Sous les volcans", court: "Volcans" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Le retour", court: "Retour" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.geCh[k].pose.length >= CHAINES[k].M.length;
const relieFait = (k, n) => () => S.geLi[k].n >= n;
const COUPE = (p = {}, ti = "Une plaque plonge sous une autre (coupe simplifiée)", su = "") => poser("plonge", ti, su, p);
const GR = (p = {}, ti = "", su = "") => ({ jeu: "pt", dom: 0, nom: 0, T: 300, P: 1, pt: 0, g: 0, s: 0, ro: 0, bas: 0, h: 0, sec: 1, geo: 0, z: 0, leg: 0, rr: 0, n: 0, ti, su, ...p });
const TAB = (T, p = {}) => ({ T, hr: [], hl: 0, ...p });
const SVT17 = "SVT, 2017 normale", SVT26 = "SVT, 2026 normale", SVT22 = "SVT, 2022 normale", PC23 = "Sciences Physiques, 2023 rattrapage";

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "enigme", beat: 0, scene: "coupe", set: COUPE(),
  text: ["Le plancher d’un océan s’enfonce sous un continent. Loin de là, des volcans s’alignent.", "En général, sous ces volcans, la plaque est arrivée vers 100 km de profondeur.", { t: "Pour nourrir ces volcans, qu’est-ce qui fond ?", fort: true }],
  pari: { tranche: "verdict", apres: { html: "<p>Garde ton idée. Il faudra d’abord savoir quelle température il fait là-dessous.</p>" }, ...BET([
    ["La croûte de l’océan, dans la plaque qui s’enfonce", "C’est elle qui descend. Il faudra vérifier si elle devient assez chaude."],
    ["Le manteau, juste au-dessus de la plaque", "Il est là depuis toujours. Il faudra trouver pourquoi il fondrait ici.", 1],
    ["La croûte du continent, au pied des volcans", "C’est la plus proche des volcans. Il faudra expliquer le rôle de la plaque."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "sav-plonge", beat: 1, scene: "coupe", set: poser("bac16", "Un schéma du bac", ""), ctl: "schema", need: relieFait("sav-plonge", 4), needLabel: "Pose les quatre noms", tag: "SVT, 2016 normale", sujet: "les noms d’un schéma", html: () => enonce("n16"), etats: [{ p: { n: 4 } }],
  text: ["Avant de répondre, un rappel.", "Une question de 2016 donne ce schéma et demande quatre noms. (1 pt)", { t: "Quel nom va à chaque numéro ?", fort: true }] },
{ cle: "sav-peridotite", beat: 1, scene: "coupe", set: COUPE({ qu: 1 }), sujet: "les roches de la lithosphère",
  text: ["Regarde sous la croûte du continent, à l’endroit du « ? ».", "C’est le manteau. Il est solide.", { t: "De quelle roche est-il fait ?", fort: true }],
  verifie: { ...VF([
    ["De la péridotite", true, "Oui : la péridotite est la roche du manteau, sous les océans comme sous les continents."],
    ["Du gabbro", false, "Le gabbro est une roche de la croûte de l’océan, au-dessus du manteau.", "Descends la pile d’une ophiolite : quelle roche trouves-tu tout en bas ?"],
    ["Du basalte", false, "Le basalte vient d’une lave : il est en haut de la croûte de l’océan.", "Descends la pile d’une ophiolite : quelle roche trouves-tu tout en bas ?"]]) } },

/* ===== 2. la température sous terre ===== */
{ cle: "foyers", beat: 2, scene: "coupe", set: COUPE({ pl: 0, f: 1 }, "Des séismes, à partir de la fosse"), sujet: "la profondeur des séismes",
  text: ["On ne voit pas la plaque descendre. Mais elle fait trembler la terre.", "Chaque croix est un séisme, noté en surface. Sous terre, son point de départ s’appelle le foyer.", { t: "En allant de la fosse vers les volcans, à quelle profondeur sont les foyers ?", fort: true }],
  pari: { reveal: [{ p: { fr: 1 }, d: 1500 }, { p: { pl: 1 }, d: 900 }], apresScene: true, apres: { html: `<p>Ces foyers dessinent une surface inclinée : le [[benioff|plan de Bénioff]]. Elle suit la plaque.</p><p>Un item de 2019, en session normale, le dit ainsi, et il est vrai :</p>${cite("« Au niveau des zones de subduction, les foyers sismiques se répartissent selon un plan oblique au dessous de la plaque chevauchante. »")}` }, ...BET([
    ["De plus en plus profonds", "Oui : les foyers descendent avec la plaque.", 1],
    ["De moins en moins profonds", "C’est l’inverse : près de la fosse, ils sont proches de la surface."],
    ["Toujours à la même profondeur", "La plaque descend, et les foyers descendent avec elle."]]) } },
{ cle: "isotherme", beat: 2, scene: "coupe", set: COUPE({ pl: 0, i: 1, pt: 1 }, "La température, loin d’une plaque"), sujet: "lire une isotherme",
  text: ["Une ligne en tirets relie les points qui ont la même température : c’est une [[isotherme|isotherme]].", "La profondeur se lit à gauche. La température se lit sur la ligne.", { t: "Où se trouve le point P ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { g: 1 }, d: 700 }], ...VF([
    ["À 70 km, et à 800 °C", true, "Oui : tout droit vers la gauche pour la profondeur, et le long de la ligne pour la température."],
    ["À 70 km, et à 1 000 °C", false, "La profondeur est bonne. Le nombre est celui de la ligne du dessous.", "Suis la ligne qui passe par P jusqu’à son nombre."],
    ["À 40 km, et à 800 °C", false, "La température est bonne. À gauche, chaque trait compte 10 km.", "Pars de 50, et compte les petits traits, de 10 en 10."]]) } },
{ cle: "froide", beat: 2, scene: "coupe", set: COUPE({ ec: 1 }, "Deux points à 100 km de profondeur"), sujet: "la température de la plaque",
  text: ["À 100 km de profondeur, à l’écart de la plaque, il fait 1 000 °C.", "La plaque, elle, arrive de la surface. Elle s’enfonce de quelques centimètres par an.", { t: "À la même profondeur, dans la plaque, quelle température ?", fort: true }],
  pari: { reveal: [{ p: { i: 1 }, d: 600 }, { p: { r: 1 }, d: 1500 }], apresScene: true, apres: { html: "<p>La plaque descend plus vite qu’elle ne se réchauffe. Les isothermes plongent avec elle.</p><p>Garde cette image : ici, <i>basse température</i> veut dire basse <b>pour cette profondeur</b>.</p>" }, ...BET([
    ["Environ 1 000 °C, comme à côté", "Il faudrait que la chaleur ait eu le temps d’entrer. Une roche se réchauffe très lentement."],
    ["Moins de 500 °C", "Oui : suis l’isotherme 500 °C, elle descend dans la plaque bien plus bas que 100 km.", 1],
    ["Plus de 1 300 °C, à cause du frottement", "Le frottement chauffe un peu le contact. Il ne rattrape pas le froid de la plaque."]]) } },
{ cle: "anomalies", beat: 2, scene: "coupe", tag: "SVT, 2019 normale", set: COUPE({ i: 1, r: 1, ab: 1 }, "Deux endroits à comparer"), sujet: "les anomalies thermiques",
  text: ["Une [[anomalie|anomalie thermique]] : un écart avec la température attendue à cette profondeur. Plus froid : négative. Plus chaud : positive.", "L’arc volcanique, c’est la ligne des volcans.", { t: "« Les zones de subduction, sont caractérisées par des anomalies thermiques: »", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["positives selon le plan de Bénioff et négatives au niveau de l’arc volcanique", false, "Les deux signes sont échangés.", "Le plan de Bénioff suit la plaque. Est-elle plus chaude, ou plus froide que prévu ?"],
    ["positives selon le plan de Bénioff et au niveau de l’arc volcanique", false, "Sous l’arc, oui. Mais la plaque est plus froide que prévu.", "Le plan de Bénioff suit la plaque. Est-elle plus chaude, ou plus froide que prévu ?"],
    ["négatives selon le plan de Bénioff et au niveau de l’arc volcanique", false, "Le long de la plaque, oui. Mais sous l’arc, un magma chaud monte.", "Et sous les volcans : plus chaud, ou plus froid que prévu ?"],
    ["négatives selon le plan de Bénioff et positives au niveau de l’arc volcanique", true, "Oui : la plaque froide d’un côté, le magma chaud de l’autre."]]) } },

/* ===== 3. dans la plaque ===== */
{ cle: "pression", beat: 3, scene: "coupe", set: poser("poids", "La roche qui pèse au-dessus d’un point", "", { d: 30 }), sujet: "la pression et la profondeur",
  text: ["Plus on descend, plus il y a de roche au-dessus. Son poids appuie : c’est la pression.", "À 30 km, la pression est proche de 1 gigapascal (GPa).", { t: "Et à 60 km ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { d: 60 }, d: 1100 }], apres: { html: "<p>Au bac, l’unité change d’un sujet à l’autre : 1 GPa = 1 000 MPa (mégapascals).</p>" }, ...VF([
    ["Elle est deux fois plus grande", true, "Oui : deux fois plus de roche au-dessus, donc près de 2 GPa."],
    ["Elle est encore la même", false, "Le point porte plus de roche qu’avant.", "Compare la hauteur de roche au-dessus du point, à 30 km et à 60 km."],
    ["Elle est deux fois plus petite", false, "Descendre ajoute de la roche au-dessus.", "Compare la hauteur de roche au-dessus du point, à 30 km et à 60 km."]]) } },
{ cle: "diagramme", beat: 3, scene: "profondeur", set: GR({ pt: 1 }, "Température et pression"), sujet: "lire un diagramme",
  text: ["Voici le graphique du bac. La température est en haut. La pression est à gauche, et elle augmente vers le bas.", "Descendre sur ce graphique, c’est s’enfoncer sous terre.", { t: "Que lis-tu pour ce point ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { g: 1 }, d: 700 }], ...VF([
    ["300 °C et 1,0 GPa", true, "Oui : tout droit vers le haut, puis tout droit vers la gauche."],
    ["200 °C et 1,0 GPa", false, "La pression est bonne. Le point est entre 200 et 400.", "Monte tout droit depuis le point : entre quels nombres arrives-tu ?"],
    ["300 °C et 32 GPa", false, "32, c’est la profondeur en km, sur l’axe de droite.", "Deux axes sont verticaux. Lequel donne la pression ?"]]) } },
{ cle: "gabbro-pari", beat: 3, scene: "coupe", set: COUPE({ q: 1 }, "Un gabbro de la croûte de l’océan"), sujet: "ce que devient la roche",
  text: ["Ce gabbro fait partie de la plaque. Il descend avec elle, de 10 à 60 km.", "La pression est multipliée par six. La température, elle, reste basse pour cette profondeur.", { t: "Que contient la roche à l’arrivée ?", fort: true }],
  pari: { reveal: [{ p: { qs: 1 }, d: 1900 }], apres: { html: "<p>Les mêmes atomes, à l’eau près, se rangent autrement. C’est le [[metamorphisme|métamorphisme]] : la roche change <b>à l’état solide</b>.</p>" }, ...BET([
    ["Les mêmes minéraux, plus serrés", "Un minéral a ses limites : au-delà d’une certaine pression, il se transforme."],
    ["D’autres minéraux, sans avoir fondu", "Oui : ses atomes se rangent autrement, dans une roche qui reste solide.", 1],
    ["Un liquide, car elle a fondu", "À 60 km, elle n’a que 430 °C environ. C’est trop froid pour fondre."]]) } },
{ cle: "mineraux", beat: 3, scene: "mineraux", set: TAB("roches"), sujet: "comparer deux roches",
  text: ["Trois morceaux du même gabbro, arrêtés à trois profondeurs. La roche 1 est la moins profonde.", "Pour comparer, cherche ce qui disparaît, puis ce qui apparaît.", { t: "De la roche 1 à la roche 2, que se passe-t-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hr: [1, 2, 3], hl: 1 }, d: 700 }], apres: { html: "<p>De la roche 2 à la roche 3, fais le même travail : le plagioclase et le glaucophane disparaissent, le grenat et la jadéite apparaissent.</p>" }, ...VF([
    ["La chlorite et l’actinote disparaissent, le glaucophane apparaît", true, "Oui : deux minéraux en moins, un en plus. Le plagioclase reste."],
    ["La chlorite et le plagioclase disparaissent, le glaucophane apparaît", false, "Le plagioclase est encore dans la roche 2.", "Lis une ligne à la fois : « oui » puis « – », le minéral disparaît."],
    ["La chlorite et l’actinote disparaissent, le grenat apparaît", false, "Le grenat n’arrive qu’à la roche 3.", "Dans la colonne de la roche 2, quel minéral est nouveau ?"]]) } },
{ cle: "domaine", beat: 3, scene: "profondeur", set: GR({ dom: 1 }, "Où chaque groupe de minéraux existe"), sujet: "lire un domaine",
  text: ["Au laboratoire, on chauffe et on presse des roches. On note quels minéraux tiennent.", "Chaque zone est le [[domaine|domaine]] d’un groupe de minéraux.", { t: "À partir de quelle pression trouve-t-on du glaucophane ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { bas: 1 }, d: 700 }], ...VF([
    ["Environ 0,5 GPa", true, "Oui : c’est le bord du haut de son domaine, vers 16 km de profondeur."],
    ["Environ 1,4 GPa", false, "C’est l’autre bord : le bas de son domaine, sur ce graphique.", "La pression augmente vers le bas. Quel bord rencontres-tu en premier ?"],
    ["Environ 16 GPa", false, "16, c’est la profondeur en km, sur l’axe de droite.", "Reprends l’axe de gauche."]]) } },
{ cle: "index", beat: 3, scene: "mineraux", set: TAB("index"), sujet: "le minéral qui renseigne",
  text: ["Trois roches ramassées au même endroit. Tu veux savoir jusqu’où elles sont descendues.", { t: "Laquelle te renseigne le mieux ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hr: [1], hl: 1 }, d: 700 }], apres: { html: `<p>Un minéral qui n’existe que dans un petit domaine s’appelle un [[mineral-index|minéral index]]. Le glaucophane en est un.</p><p>Les trois groupes ont un nom, leur [[facies|faciès]] : <b>schiste vert</b>, puis <b>schiste bleu</b>, puis <b>éclogite</b>. Dans cet ordre, ils forment une série métamorphique : celle des plaques qui plongent.</p>` }, ...VF([
    ["La roche A, avec son plagioclase", false, "On en trouve à trop de profondeurs : il ne permet pas de choisir.", "Cherche le minéral qui existe dans le moins d’endroits."],
    ["La roche B, avec son glaucophane", true, "Oui : il n’existe que dans un domaine. S’il est là, la roche y est passée."],
    ["La roche C, avec sa couleur sombre", false, "La couleur ne donne pas la profondeur. Et le pyroxène existe à bien des endroits.", "Cherche le minéral qui existe dans le moins d’endroits."]]) } },
{ cle: "dynamique", beat: 3, scene: "profondeur", tag: "SVT, 2016 normale", set: GR({ dom: 1, nom: 1, ro: 1 }, "La descente du gabbro"), ctl: "descendre", need: () => S.geRg.q, needLabel: () => (S.geRg.fini ? "Réponds" : "Fais descendre la plaque"), sujet: "le métamorphisme des subductions", etats: [{ p: { s: 1 } }, { p: { s: 0 } }],
  text: ["Le point rouge est le gabbro, dans la plaque. L’autre point est à la même profondeur, mais loin d’elle.", { t: "Fais descendre la plaque, et compare les deux températures.", fort: true }] },
{ cle: "eau", beat: 3, scene: "mineraux", set: TAB("eau"), sujet: "l’eau des minéraux",
  text: ["Au fond de l’océan, l’eau de mer est entrée dans la croûte. Elle est maintenant dans ses minéraux.", "Lis la dernière colonne, de haut en bas.", { t: "Quand la roche 1 devient la roche 3, où va cette eau ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hr: [0, 1, 2], hl: 1 }, d: 700 }], ...VF([
    ["Elle quitte la roche", true, "Oui : le grenat et la jadéite n’en gardent presque pas. L’eau sort de la plaque."],
    ["Elle passe dans le grenat", false, "Relis la dernière ligne : la roche à grenat n’a presque plus d’eau.", "Combien d’eau reste-t-il dans la roche 3 ?"],
    ["Elle reste dans la roche", false, "La roche 3 en contient bien moins que la roche 1.", "Combien d’eau reste-t-il dans la roche 3 ?"]]) } },
{ cle: "rappel", beat: 3, scene: "profondeur", set: GR({ pt: 1, T: 380, P: 1.5 }, "Une roche trouvée en montagne"), sujet: "l’histoire d’une roche",
  text: ["Une pause. Cette roche s’est transformée à l’endroit du point.", "À cette profondeur, loin d’une plaque, il fait environ 580 °C.", { t: "Que lui est-il arrivé ?", fort: true }],
  verifie: { reveal: [{ p: { g: 1 }, d: 700 }], apres: { html: "<p>Haute pression, basse température : cette roche a plongé avec une plaque.</p>" }, ...VF([
    ["Elle est descendue, et elle est restée froide pour sa profondeur", true, "Oui : 1,5 GPa, c’est près de 50 km ; et 380 °C, c’est 200 °C de moins qu’à l’écart."],
    ["Elle est descendue, et elle a chauffé comme les roches à l’écart", false, "Compare 580 °C avec la température du point.", "Lis la température du point, tout droit vers le haut."],
    ["Elle est restée près de la surface, et elle a beaucoup chauffé", false, "Lis la pression : 1,5 GPa, ce n’est pas la surface.", "Lis la pression du point. Combien de kilomètres de roche faut-il ?"]]) } },

/* ===== 4. sous les volcans ===== */
{ cle: "eau-monte", beat: 4, scene: "coupe", set: COUPE({ m: 2 }, "Le bord rouge : là où les minéraux changent"), sujet: "le chemin de l’eau",
  text: ["La plaque perd de l’eau tout au long de sa descente : certains minéraux la gardent plus longtemps. Suis celle qui sort vers 100 km.", "Elle sort au contact du manteau, et elle n’y reste pas.", { t: "Où va-t-elle ?", fort: true }],
  pari: { reveal: [{ p: { m: 3 }, d: 1500 }], ...BET([
    ["Vers le haut, dans le manteau du dessus", "Oui : elle est légère, elle monte. La péridotite qu’elle rencontre est chaude.", 1],
    ["Vers le bas, au fond de la plaque", "Elle est plus légère que la roche : elle ne s’enfonce pas."],
    ["Vers la gauche, jusque dans l’océan", "Le chemin est long, sur plus de 100 km. L’essentiel monte tout droit."]]) } },
{ cle: "solidus", beat: 4, scene: "profondeur", set: GR({ jeu: "solidus", pt: 1 }, "La péridotite au laboratoire", ""), sujet: "lire un solidus",
  text: ["Cette courbe est le [[solidus|solidus]] de la péridotite sans eau. À gauche, tout est solide. À droite, du liquide apparaît.", "Le point est à 100 km et à 1 000 °C, comme le manteau à côté de la plaque.", { t: "Dans quel état est cette péridotite ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { leg: 1 }, d: 700 }], apres: { html: "<p>Au bac, ces zones s’écrivent S (solide) et S+L (solide et liquide). Une roche qui n’a fondu qu’un peu : c’est une [[fusion-partielle|fusion partielle]].</p>" }, ...VF([
    ["Toute solide", true, "Oui : le point est à gauche de la courbe. Il lui manque environ 550 °C."],
    ["Toute liquide", false, "Même à droite de la courbe, elle ne serait pas toute liquide.", "De quel côté de la courbe est le point ?"],
    ["En partie liquide", false, "Il faudrait que le point soit à droite de la courbe.", "De quel côté de la courbe est le point ?"]]) } },
{ cle: "eau-pari", beat: 4, scene: "profondeur", set: GR({ jeu: "solidus", pt: 1, leg: 1 }, "La même péridotite, à la même température", ""), sujet: "l’effet de l’eau",
  text: ["On garde 100 km et 1 000 °C. On ne chauffe pas.", "On ajoute seulement de l’eau à la péridotite.", { t: "Que fait-elle ?", fort: true }],
  pari: { reveal: [{ p: { h: 1 }, d: 1800 }], apresScene: true, apres: { html: "<p>Le sel fait fondre la glace sans la chauffer : l’eau fait pareil avec la péridotite. Elle abaisse sa température de fusion.</p>" }, ...BET([
    ["Elle durcit, car l’eau la refroidit", "On garde 1 000 °C. L’eau ne refroidit pas la roche, elle l’aide à fondre."],
    ["Elle commence à fondre", "Oui : la courbe est passée de l’autre côté du point.", 1],
    ["Elle ne change pas, il faudrait la chauffer", "Pas besoin : c’est la courbe qui bouge, pas la température."]]) } },
{ cle: "geotherme", beat: 4, scene: "profondeur", set: GR({ jeu: "solidus", h: 1, geo: 1 }, "La température du manteau, en rouge", ""), sujet: "les conditions de la fusion",
  text: ["La courbe rouge est un [[geotherme|géotherme]] : la température à chaque profondeur, ici dans le manteau, au-dessus de la plaque.", "La péridotite fond en partie là où la courbe rouge passe à droite de son solidus.", { t: "Où, et avec quoi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { z: 1 }, d: 800 }], apres: { html: "<p>Quatre conditions à citer : de l’eau, une profondeur, une température, une pression. Ici, s’il en manque une, rien ne fond.</p><p class=\"ge-note\">Nos températures sont un modèle : des nombres ronds, proches de ceux des sujets.</p>" }, ...VF([
    ["Sans eau, à toutes les profondeurs", false, "La courbe rouge ne touche jamais le solidus sans eau.", "Suis la courbe rouge : quel solidus croise-t-elle ?"],
    ["Sans eau, de 85 à 160 km environ", false, "La profondeur est bonne. Mais c’est l’autre solidus que la courbe rouge croise.", "Suis la courbe rouge : quel solidus croise-t-elle ?"],
    ["Avec de l’eau, à toutes les profondeurs", false, "Au-dessus et au-dessous de cette zone, la courbe rouge repasse à gauche.", "La courbe rouge croise la ligne en tirets deux fois. Que se passe-t-il entre les deux ?"],
    ["Avec de l’eau, de 85 à 160 km environ", true, "Oui : entre les deux croisements, il fait assez chaud pour une péridotite hydratée."]]) } },
{ cle: "verdict", beat: 4, scene: "coupe", set: COUPE({}, "De la plaque aux volcans"), ctl: "chaine", need: chaineFaite("verdict"), needLabel: "Construis la chaîne", sujet: "de la plaque au magma", etats: [{ p: { m: 5 } }],
  text: ["Tu as tous les morceaux.", { t: "Raconte l’histoire, de la plaque jusqu’aux volcans.", fort: true }] },
{ cle: "deux-vitesses", beat: 4, scene: "coupe", set: poser("cristaux", "Un même magma, deux refroidissements", ""), sujet: "la structure d’une roche",
  text: ["Une partie du magma sort : une lave, qui refroidit vite. Le reste s’arrête en profondeur, et refroidit lentement.", "Un cristal a besoin de temps pour grandir.", { t: "Comment sont les cristaux de la lave refroidie ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { k: 1 }, d: 900 }], apres: { html: `<p>En surface, le magma donne l’[[andesite|andésite]], de structure [[microlitique|microlitique]]. En profondeur, il donne la [[granodiorite|granodiorite]], de structure [[grenue|grenue]].</p><p class="ge-note">Le magma change aussi pendant sa montée. Ce n’est pas demandé ici.</p>` }, ...VF([
    ["Petits, la plupart invisibles à l’œil nu", true, "Oui : la lave a durci avant qu’ils aient grandi."],
    ["Gros, la plupart visibles à l’œil nu", false, "C’est la roche refroidie lentement qui a de gros cristaux.", "Laquelle des deux a laissé du temps aux cristaux ?"],
    ["Gros au milieu, et petits vers le bord", false, "Toute la lave a refroidi vite, à côté du magma resté en profondeur.", "Laquelle des deux a laissé du temps aux cristaux ?"]]) } },

/* ===== 5. au bac ===== */
{ cle: "bac17-lire", beat: 5, scene: "coupe", tag: SVT17, set: poser("bac17", "Document 1 : trois échantillons", "", { n: "2" }), sujet: "lire un document du bac", html: () => enonce("n17a"),
  text: ["Ici, la plaque plonge vers la gauche. Regarde comment on lit A : tout droit vers la gauche, un peu sous 100, donc environ 120 km. Il est posé sur l’isotherme 1000 : 1 000 °C.", { t: "À toi : lis B.", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { g: 1 }, d: 700 }], apres: { html: `<p>À gauche, on lit plutôt 145 km. Le corrigé écrit 140 : un écart de 5 km est normal.</p><p>Pour C : environ 220 km et 800 °C. Le corrigé donne 0,25 pt par échantillon.</p><p>B est plus profond que A, et bien plus froid : il est dans la plaque.</p>` }, ...VF([
    ["Environ 140 km et 400 °C", true, "Oui : B est posé sur l’isotherme 400, celle qui fait un crochet dans la plaque."],
    ["Environ 140 km et 800 °C", false, "La profondeur est bonne. Suis la ligne qui passe par B jusqu’à son nombre.", "Garde le doigt sur la ligne en tirets qui passe par B."],
    ["Environ 180 km et 400 °C", false, "La température est bonne. À gauche, chaque petit trait compte 10 km.", "B est un peu au-dessus de 150."]]) } },
{ cle: "bac17-tester", beat: 5, scene: "profondeur", tag: SVT17, set: GR({ jeu: "bac17f" }, "Document 2 : quand ces roches fondent"), ctl: "chaine", need: chaineFaite("bac17-tester"), needLabel: "Teste l’hypothèse 2", sujet: "tester une hypothèse", html: () => enonce("n17b", true),
  text: ["B : 140 km et 400 °C. C’est une roche de la croûte de l’océan.", { t: "Teste l’hypothèse 2 : la roche, son état, le verdict.", fort: true }] },
{ cle: "bac17-eau", beat: 5, scene: "profondeur", tag: SVT17, set: GR({ dom: 1, rr: 3 }, "Document 3 : trois roches de la plaque"), ctl: "chaine", need: chaineFaite("bac17-eau"), needLabel: "Construis la réponse", sujet: "l’origine de l’eau", html: () => enonce("n17c", true), etats: [{ p: { rr: 3 } }],
  text: ["R₁, R₂ et R₃ sont trois roches de la croûte qui s’enfonce, de la moins profonde à la plus profonde.", { t: "Explique les changements, puis déduis d’où vient l’eau.", fort: true }] },
{ cle: "bac26-mineraux", beat: 5, scene: "mineraux", tag: SVT26, set: TAB("lames"), ctl: "chaine", need: chaineFaite("bac26-mineraux"), needLabel: "Décris les trois passages", sujet: "décrire des lames minces", html: () => enonce("n26b"),
  text: ["Une lame mince est une tranche de roche, vue au microscope. Lis les étiquettes de chaque lame.", { t: "Décris les trois passages, dans l’ordre.", fort: true }] },
{ cle: "bac26-trajet", beat: 5, scene: "profondeur", tag: SVT26, set: GR({ jeu: "bac26" }, "Document 3 : le trajet du gabbro"), ctl: "chaine", need: chaineFaite("bac26-trajet"), needLabel: "Décris le trajet", sujet: "décrire un trajet", html: () => enonce("n26c"),
  text: ["Attention à l’unité : la pression est en mégapascals.", { t: "Décris chaque passage, puis nomme le métamorphisme.", fort: true }] },
{ cle: "deux-hypotheses", beat: 5, scene: "mineraux", tag: PC23, set: TAB("alpes"), sujet: "vérifier deux hypothèses", html: () => enonce("r23c", true),
  text: ["Le Chenaillet, cette montagne faite de fond d’océan. A-t-il plongé avant d’arriver là-haut ?", "Compare-le à deux autres sites des Alpes. La hornblende n’est pas un minéral de haute pression.", { t: "Que montrent les minéraux ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hr: [1, 2], hl: 1 }, d: 700 }], apres: { html: `<p>Le corrigé range Queyras dans le « faciès schiste bleu », et Viso dans le « faciès éclogite ». Pour le Chenaillet :</p>${cite("« L’hypothèse 1 est rejetée. »", "« L’hypothèse 2 est acceptée »")}<p>Dessous, une subduction transforme la roche. Dessus, une [[obduction|obduction]] la garde presque intacte.</p><p class="ge-note">Viso a encore du plagioclase et du glaucophane : ce sont des restes, sa transformation n’est pas finie.</p>` }, ...VF([
    ["Le Chenaillet a plongé. Queyras et Viso n’ont pas plongé.", false, "Lequel des trois n’a ni glaucophane, ni jadéite, ni grenat ?", "Cherche le glaucophane, site par site."],
    ["Les trois ont plongé, car ils ont tous du plagioclase.", false, "Le plagioclase existe aussi près de la surface : il ne prouve rien.", "Cherche un minéral qui n’existe qu’en profondeur."],
    ["Queyras et Viso ont plongé. Le Chenaillet n’a pas plongé.", true, "Oui : le glaucophane, la jadéite et le grenat disent la haute pression. Le Chenaillet n’en a pas."]]) } },
{ cle: "bac-redige", beat: 5, scene: "coupe", tag: SVT22, set: poser("bac22", "", ""), sujet: "exploiter une coupe", html: () => enonce("n22", true),
  text: ["Un autre sujet, et une coupe que tu n’as jamais vue. Les conditions de la fusion partielle sont rappelées dans l’énoncé.", { t: "Montre qu’elles sont réunies ici.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Prends les conditions une par une : pour chacune, cherche sur la coupe l’endroit où elle se lit.", "Trois choses à lire autour de la zone de fusion : l’axe de gauche, les lignes en tirets, les deux flèches."],
    lignes: [
      { t: "J’ai écrit que la zone de fusion partielle est entre 80 et 150 km de profondeur environ.", p: 0.25 },
      { t: "J’ai écrit qu’elle est traversée par les isothermes 750 °C et 1000 °C.", p: 0.25 },
      { t: "J’ai écrit que la croûte océanique qui plonge libère de l’eau.", p: 0.25 },
      { t: "J’ai écrit que cette eau hydrate les péridotites du manteau.", p: 0.25 }],
    note: "Ce partage est celui du corrigé. Il ne cite pas la pression. Tu l’as ajoutée, avec la profondeur ? C’est juste aussi." } },

/* ===== 6. le retour ===== */
{ cle: "retour", beat: 6, scene: "coupe", set: poser("ferme", "Un océan refermé", "", { r: 0 }), seq: [{ p: { r: 1 }, w: 1000, d: 1000 }], sujet: "la fin d’un volcanisme",
  text: ["Il y avait un océan ici. Sa plaque a plongé jusqu’au bout. Les deux continents se sont soudés.", "Peu à peu, ces volcans se sont éteints.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["La plaque plongée a fini de fondre", false, "Elle n’a pas fondu : elle a donné son eau.", "Que donnait la plaque au manteau du dessus ?"],
    ["Le manteau ne reçoit plus d’eau", true, "Oui : sans eau, il faudrait bien plus chaud pour fondre. La péridotite reste solide."],
    ["Le manteau est devenu trop profond", false, "La croûte s’est épaissie, mais le manteau est encore chaud. Il lui manque autre chose.", "Relis les conditions de la fusion : laquelle venait de la plaque ?"]]) } },
{ cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Sous les volcans, une plaque froide a donné son eau.", { t: "Tu sais lire une coupe à isothermes, un domaine, un solidus, et tester une hypothèse.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  prisme: { t: "prisme d’accrétion", d: "Au bac : « structure qui résulte de l’accumulation de sédiments marins de la plaque plongeante au niveau de la zone de subduction » (2022, rattrapage)." },
  benioff: { t: "plan de Bénioff", d: "La surface inclinée que dessinent les foyers des séismes, sous la plaque chevauchante. Elle suit la plaque qui plonge." },
  isotherme: { t: "isotherme", d: "Une ligne qui relie les points de même température." },
  anomalie: { t: "anomalie thermique", d: "L’écart entre la température d’un endroit et celle qu’on attend à cette profondeur. Négative : plus froid que prévu. Positive : plus chaud." },
  metamorphisme: { t: "métamorphisme", d: "Au bac : « ensemble de transformations minéralogiques et structurales que subit une roche préexistante à l’état solide sous l’effet de l’augmentation de la température et de la pression » (2022, rattrapage)." },
  "metamorphisme-dynamique": { t: "métamorphisme dynamique", d: "Celui des zones de subduction : haute pression, basse température. Basse pour cette profondeur." },
  domaine: { t: "domaine de stabilité", d: "Les températures et les pressions où un groupe de minéraux existe sans se transformer." },
  "mineral-index": { t: "minéral index", d: "Un minéral qui n’existe que dans un petit domaine. S’il est dans une roche, elle est passée par là. Exemple : le glaucophane, pour la haute pression." },
  facies: { t: "faciès", d: "Un domaine de température et de pression, avec les minéraux qu’on y trouve. Il porte le nom d’une roche : schiste vert, schiste bleu, éclogite." },
  solidus: { t: "solidus", d: "La courbe où une roche commence à fondre. À gauche : solide. À droite : du liquide apparaît. Lis toujours sa légende : son numéro change d’un sujet à l’autre." },
  geotherme: { t: "géotherme", d: "La courbe qui donne la température à chaque profondeur, à un endroit." },
  "fusion-partielle": { t: "fusion partielle", d: "Une partie seulement de la roche devient liquide. Le liquide est le magma ; le reste est encore solide." },
  andesite: { t: "andésite", d: "La roche volcanique des zones de subduction. Structure microlitique : le magma a refroidi vite, en surface." },
  granodiorite: { t: "granodiorite", d: "Une roche du même magma, refroidie lentement en profondeur. Structure grenue." },
  microlitique: { t: "structure microlitique", d: "De tout petits cristaux dans une pâte : la lave a refroidi vite." },
  grenue: { t: "structure grenue", d: "Des cristaux visibles à l’œil nu, serrés les uns contre les autres : le magma a refroidi lentement." },
  obduction: { t: "obduction", d: "Un morceau de lithosphère océanique passe sur un continent. L’inverse d’une subduction." },
};

/* ---------- le bilan ---------- */
const PIEGES = [
  [["isotherme", "bac17-lire", "anomalies"], "lire une coupe à isothermes", "l’exercice 1"],
  [["diagramme", "domaine"], "pression ou profondeur : le bon axe", "l’exercice 2"],
  [["mineraux", "rappel"], "ce qui apparaît, ce qui disparaît", "l’exercice 3"],
  [["solidus"], "le bon côté du solidus", "l’exercice 4"],
  [["eau", "retour"], "l’eau de la plaque", "l’exercice 5"],
  [["geotherme", "pression"], "les conditions de la fusion", "l’exercice 6"],
  [["index", "deux-hypotheses"], "le minéral qui prouve", "l’exercice 7"],
  [["sav-peridotite", "deux-vitesses"], "un item lu trop vite", "l’exercice 8"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  const dire = (k, i, oui, non) => { if (ctx.rep(k) != null) paris.push(ctx.rep(k) === i ? oui : non); };
  dire("enigme", 1, "tu avais deviné que le manteau fond", "le manteau qui fond t’a surpris");
  dire("froide", 1, "tu avais prévu une plaque froide", "la plaque froide t’a surpris");
  dire("gabbro-pari", 1, "tu savais qu’une roche change sans fondre", "la roche qui change sans fondre t’a surpris");
  dire("eau-pari", 1, "tu avais vu que l’eau aide à fondre", "l’eau qui aide à fondre t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="ge-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="ge-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="ge-res">Dans les exercices, d’autres roches et d’autres courbes t’attendent.</p><a class="lien-exos" href="/pilote/geologie-subduction/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Devant un document</div><ol><li>Lis les axes et leurs unités.</li><li>Place la roche : sa température, sa profondeur.</li><li>Lis son domaine, et son état.</li><li>Déduis avec <i>donc</i>, puis juge l’hypothèse.</li></ol></div></details>`);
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
  const quand = (i) => C.X[i - nM - V.length][2] || 0;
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
      Z.pose.push(i); Z.ko = new Set([...Z.ko].filter((j) => rang(j) < 0 && quand(j) < Z.pose.length)); const p = C.P && C.P[Z.pose.length - 1], fini = Z.pose.length >= nM;
      if (p) { garder(st, p); ctx.stop(); ctx.tween(sc, p, 900); }
      sync(fini ? (C.phrase ? "<b>Ta phrase est complète.</b>" : C.bravo ? `<b>${C.bravo}</b>` : "<b>Ta chaîne est complète.</b>") : "Oui. Et ensuite ?"); ctx.memoriser(); ctx.majNav();
    } else { Z.ko.add(i); sync(rang(i) < 0 && quand(i) <= Z.pose.length ? C.X[i - nM - V.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`, i); }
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
      if (i === Z.n) { Z.n++; Z.ko = new Set(); garder(st, { n: Z.n }); ctx.stop(); ctx.tween(sc, { n: Z.n }, 900); sync(Z.n >= N ? bien : "Oui."); if (Z.n >= N && apres) apres(); ctx.memoriser(); ctx.majNav(); }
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
  schema: relier({ P: LEGENDE, ordre: [3, 1, 0, 2], question: (p) => `<b>Repère ${p.cause}</b> : quel est son nom ?`, faux: "Ce nom désigne un autre repère. Suis la flèche, ou l’accolade, jusqu’au bout.", bien: "<b>Les quatre noms sont posés.</b>",
    suite: `Le corrigé (0,25 pt par nom) :${cite("« 1:lithosphère continentale ; 2:lithosphère océanique; 3:fosse océanique; 4 : volcanisme andésitique. »")}<p>Deux mots reviennent partout. La plaque <b>subduite</b> plonge. La plaque <b>chevauchante</b> passe au-dessus.</p>` }),
  // la descente du gabbro, puis l'item de 2016
  descendre: { html: () => ty(`<p class="ctl-note" id="gedit" aria-live="polite"></p><div class="ctl ge-regle"><button type="button" class="ge-pas" id="gemoins" aria-label="Remonter">−</button><label class="ge-cur"><span>Profondeur</span><input type="range" id="gerj" min="0" max="48" step="1" value="0"></label><button type="button" class="ctl-btn ge-pas" id="geplus" aria-label="Descendre">+</button></div><div class="ctl ge-pile" id="gechx" role="group" aria-label="Ta réponse"></div><div class="ge-suite" id="gefin"></div>`),
    init(st) {
      const sc = scenes.profondeur, r = $("#gerj"), G = S.geRg, BUT = 48;
      const OPT = [["Haute pression et d’une haute température", "Compare les deux points : lequel est le plus chaud, à la même profondeur ?"], ["Haute pression et d’une basse température", ""], ["Basse pression et d’une haute température", "Tu as fait descendre la roche. La pression a-t-elle baissé ?"], ["Basse pression et d’une basse température", "La température est bien basse pour cette profondeur. Et la pression, à 58 km ?"]];
      const etat = (v) => { const q = trajet(v / 48); return `À ${fr(q.km, 0)} km : ${fr(Math.round(q.T / 10) * 10, 0)} °C dans la plaque, ${fr(Math.round(loin(q.km) / 10) * 10, 0)} °C à l’écart.`; };
      const poserA = (v) => { if (G.fini) return; const x = clamp(Math.round(v), 0, BUT); ctx.stop(); garder(st, { s: x / 48 }); Object.assign(sc.p, st.base); sc.render(); r.value = String(x); r.setAttribute("aria-valuetext", etat(x)); if (x >= BUT) { G.fini = true; G.dit = etat(BUT); ctx.memoriser(); ctx.majNav(); } voir(); if (G.fini) suivantLibre("[data-q]"); };
      const voir = () => {
        r.disabled = G.fini; $("#gemoins").disabled = G.fini; $("#geplus").disabled = G.fini; r.closest(".ge-regle").hidden = G.fini;
        $("#gedit").innerHTML = ty(G.q ? `<b>${G.dit}</b>` : G.fini ? `${G.err ? `${G.err}<br>` : ""}${G.dit}<br><b>« Le métamorphisme qui caractérise les zones de subduction résulte d’une: »</b>` : etat(+r.value));
        $("#gechx").innerHTML = G.fini && !G.q ? OPT.map(([t], i) => `<button type="button" class="ctl-btn ge-choix" data-q="${i}"${G.ko.has(i) ? " disabled" : ""}>${ty(t)}</button>`).join("") : "";
        $("#gefin").innerHTML = G.q ? fiches(ty(`<p>On l’appelle le [[metamorphisme-dynamique|métamorphisme dynamique]]. Basse température, mais <b>basse pour cette profondeur</b> : à 58 km, 430 °C, c’est peu.</p>`)) : "";
        root.querySelectorAll("[data-q]").forEach((q) => q.addEventListener("click", () => { const i = +q.dataset.q;
          if (i === 1) { G.q = true; G.dit = "Oui : haute pression, basse température."; ctx.memoriser(); voir(); ctx.majNav(); versSuivant(); } else { G.ko.add(i); G.err = OPT[i][1]; voir(); suivantLibre("[data-q]"); } }));
      };
      // l'étape reprend la figure où l'élève l'a laissée
      ctx.stop(); Object.assign(sc.p, st.base); sc.render();
      r.addEventListener("input", () => poserA(+r.value));
      $("#gemoins").addEventListener("click", () => poserA(+r.value - 8)); $("#geplus").addEventListener("click", () => poserA(+r.value + 8));
      const v0 = Math.round((st.base.s || 0) * 48); r.value = String(v0); r.setAttribute("aria-valuetext", etat(v0)); voir();
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  // les gestes finis survivent à un rechargement, avec ce qu'ils ont laissé dans la scène
  etat: () => ({ ch: Object.fromEntries(Object.entries(S.geCh).map(([k, z]) => [k, z.pose])), li: Object.fromEntries(Object.entries(S.geLi).map(([k, z]) => [k, z.n])), rg: { fini: S.geRg.fini, q: S.geRg.q, dit: S.geRg.dit } }),
  retablir(o) {
    neuf(); if (!o) return; const st = (k) => STEPS.find((x) => x.cle === k);
    for (const k in CHAINES) { const C = CHAINES[k], L = o.ch && o.ch[k]; if (!Array.isArray(L) || !L.length || L.length > C.M.length || L.some((x, i) => x !== i)) continue; S.geCh[k].pose = [...L]; for (let i = L.length - 1; i >= 0; i--) if (C.P && C.P[i]) { garder(st(k), C.P[i]); break; } }
    for (const k of RELIERS) { const n = o.li && o.li[k]; if (Number.isInteger(n) && n > 0 && n <= LEGENDE.length) { S.geLi[k].n = n; garder(st(k), { n }); } }
    if (o.rg && o.rg.fini) { Object.assign(S.geRg, { fini: true, q: !!o.rg.q, dit: String(o.rg.dit || "") }); garder(st("dynamique"), { s: 1 }); }
  },
  plain: (s) => s.replace(/→/g, ", donne ").replace(/−/g, "moins ").replace(/\bGPa\b/g, "gigapascals").replace(/\bMPa\b/g, "mégapascals").replace(/H₂O/g, "eau") };
});
}
