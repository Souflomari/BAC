/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Deux granites, deux histoires » : le métamorphisme des collisions, l'anatexie et les deux granites (SVT, 2ᵉ Bac, SVT et Sciences Physiques),
 * format v3. Plan d'auteur : docs/refonte/specs/geologie-granites.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * content/svt/chaines-de-montagnes/bank.yaml (2016 N, 2022 R, 2023 R, 2023 N PC, 2025 N) et docs/sujets/_incoming/svt-{pc-2025-r,2019-r}-geologie.md.
 *
 * Huit parties : l'énigme, ce qu'il faut savoir, l'argile enfouie, lire P et T, le gneiss qui fond, le magma qui monte, le bac, le bilan.
 * Les scènes : geologie-granites-scenes-{a,b}.js ; les domaines, la courbe de fusion, les documents : geologie-granites-outils.js ; les contours des
 * sujets : geologie-granites-sujets.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./geologie-granites-autrement";
import { outilsGeologie, clamp, fr, fusionA, distance, BAC25 } from "./geologie-granites-outils";
import { scenesCoupe, poser, BILAN } from "./geologie-granites-scenes-a";
import { scenesGraphes } from "./geologie-granites-scenes-b";
import { doc6 } from "./geologie-granites-figures";

const FIN = [
  ["Une roche enfouie change sans fondre.", "Ses minéraux gardent la trace de P et de T."],
  ["Si elle passe la courbe, elle fond en partie.", "Sur place : migmatite, granite d’anatexie."],
  ["Si le magma monte, il coupe et il cuit.", "Granite intrusif, avec son auréole."],
  ["Regarde le bord d’un granite.", "Il dit d’où vient ce granite."],
];

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

const O = outilsGeologie(ctx);
const { ty } = O;
scenesCoupe(ctx, O);
scenesGraphes(ctx, O, { FIN });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const ENONCES = {
  n23b: { t: "L’énoncé (2023 normale, exercice 4, question 2)", d: `<p>« <b>2.</b> A partir des données du document 3, <b>déterminer</b> les changements de la composition minéralogique en passant de R₁ à R₂ et de R₃ à R₄. <b>(1 pt)</b> »</p>`, n: "Les cinq roches viennent du massif de l’Arize, dans les Pyrénées : schiste (R₁), micaschistes (R₂ et R₃), gneiss (R₄), migmatite (R₅)." },
  n23c: { t: "L’énoncé (2023 normale, exercice 4, question 3)", d: `<p>« <b>3. En exploitant</b> les données des documents 3 et 4, <b>expliquer</b> les changements observés dans la composition minéralogique en passant de la roche R₁ à R₂ et de R₃ à R₄. <b>(1.5 pt)</b> »</p>`, n: "Chlor : chlorite. Biot : biotite. Mus : muscovite. Qz : quartz. FK : feldspath potassique. And, Sill, Dist : andalousite, sillimanite, disthène. En tirets, la courbe 4 : le début de la fusion." },
  n23d: { t: "L’énoncé (2023 normale, exercice 4, question 4)", d: `<p>« <b>4. En se basant</b> sur le document 4, sur vos connaissances et sachant que la migmatite provient du gneiss, <b>expliquer</b> le mode de formation de la migmatite. <b>(1pt)</b> »</p>`, n: "R₄ est le gneiss, R₅ la migmatite. La courbe 4, en tirets, est celle du début de la fusion." },
  n23e: { t: "L’énoncé (2023 normale, exercice 4, question 5)", d: `<p>« <b>5. En exploitant</b> les documents 4 et 5, <b>dégager</b> les conditions de pression et de température dans lesquelles s’est formée chacune des roches (R₁, R₃ et R₅) et <b>justifier</b> que cette région a connu une collision. <b>(1 pt)</b> »</p>`, n: "" },
  n25a: { t: "L’énoncé (2025 rattrapage, exercice 4, question 1)", d: `<p>« <b>1.</b> En se basant sur les documents 1 et 2, <b>déterminer</b> les changements minéralogiques lorsqu’on passe de la roche R1 à la roche R2 et lorsqu’on passe de la roche R2 à la roche R3 puis <b>montrer</b> que la région étudiée a subi un métamorphisme. <b>(1.5pt)</b> »</p>`, n: "Les trois roches « ont la même composition chimique ». Sur la carte, R₃ touche le granite d’Andlau ; R₂ vient ensuite ; R₁ est la plus loin." },
  n25b: { t: "L’énoncé (2025 rattrapage, exercice 4, question 2)", d: `<p>« <b>2.</b> En se basant sur les documents 3 et 4, <b>déterminer</b> les conditions de pression et de température de la formation des roches R1, R2 et R3 puis <b>montrer</b> le type de métamorphisme qu’a subi la région étudiée. <b>(1.5pt)</b> »</p>`, n: "Courbes 1 et 2 : apparition de la biotite, puis de la cordiérite. Courbe 3 : disparition de la muscovite. En tirets : la fusion partielle." },
  n25c: { t: "L’énoncé (2025 rattrapage, exercice 4, question 3)", d: `<p>« Le document 5 présente un modèle explicatif montrant la relation entre la mise en place du granite d’Andlau et la collision de deux masses continentales. »</p><p>« Le document 6 représente les étapes 1, 2 et 3 du trajet PTt (Pression - température - temps) des roches continentales avec les conditions de la fusion partielle conduisant à la genèse du magma granitique. »</p>${doc6()}<p>« <b>3.</b> En se basant sur les documents 5 et 6, <b>expliquer</b> les conditions de la formation du granite d’Andlau et sa relation avec la formation des roches R1, R2 et R3<b>. (2pts)</b> »</p>`, n: "La scène montre le document 5. Le document 6 est ici, redessiné. Le sujet y écrit aussi « Fusion partielle », à droite du solidus." },
  n19: { t: "L’énoncé (2019 rattrapage, exercice 4, question 1)", d: `<p>« <b>1.</b> En vous basant sur le document 1, <b>dégagez</b> les indices qui témoignent que cette région à subit un métamorphisme régionale suivi d’une anatexie. <b>(0.75 pt)</b> »</p>`, n: "Granitoïdes : la famille des granites. La carte montre le massif Armoricain, au nord-ouest de la France. La légende du sujet dit : « Roches métamorphiques et migmatiques »." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail ge-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="ge-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="ge-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const volet = (t, d) => `<details class="detail"><summary>${t}</summary>${d}</details>`;
const liste = (L, t = "Compare avec ta feuille") => `<div class="pari-k">${t}</div><ul class="ge-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour, rang où il se juge] ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est
   pas le suivant ; phrase : les maillons forment une phrase ; libre : les rangs encore permis ; P : ce que la scène montre après chaque maillon. */
const CHAINES = {
  serie: { M: ["une pâte de grains minuscules, sans feuillets", "de fins feuillets, aux grains invisibles à l’œil nu", "des feuillets brillants, aux micas bien visibles", "des lits clairs et des lits sombres, en alternance"], X: [["une pâte remplie de bulles, comme une éponge", "Des bulles, c’est du gaz sorti d’un liquide. Notre roche est toujours restée solide."]], ordre: [2, 4, 0, 3, 1],
    P: [{ s: 0, n: 1 }, { s: 0.33, n: 2 }, { s: 0.66, n: 3 }, { s: 1, n: 4 }], ouvre: "Choisis l’état de départ.", bravo: "Les quatre états sont rangés.",
    I: ["Au départ, c’est de la boue séchée.", "La pression a commencé à aligner les grains. Ils sont encore minuscules.", "Les cristaux ont grandi : on commence à les voir.", "Les minéraux se séparent en couches de deux couleurs."],
    suite: `<p>Argile, [[schiste]], [[micaschiste]], [[gneiss]] : c’est une <b>série métamorphique</b>. Même matière au départ, de plus en plus transformée.</p><p>Au bac, cette suite s’écrit telle quelle (2022, rattrapage) :</p>${cite("« argile - schiste - micaschiste - gneiss. »")}` },
  "bac23-expliquer": { phrase: 1, M: ["De R₃ à R₄, la température et la pression augmentent.", "La roche sort des domaines de l’andalousite et de la muscovite.", "Elle entre dans ceux de la sillimanite et du feldspath potassique.", "Donc les deux premiers minéraux disparaissent, et les deux autres apparaissent."], X: [["De R₃ à R₄, la température augmente et la pression baisse.", "L’axe de la pression descend. R₄ est-il plus haut, ou plus bas que R₃ ?"], ["Donc la muscovite est devenue de la sillimanite.", "Le tableau dit qui part et qui arrive. Il ne dit pas qui devient quoi.", 3]], ordre: [4, 2, 0, 5, 1, 3],
    I: ["Commence par ce que font la température et la pression.", "Quels domaines la roche quitte-t-elle ?", "Où arrive-t-elle ?", "Il reste la conséquence sur les minéraux."],
    suite: `Le corrigé (0,75 pt) :${cite("« De R3 à R4 : augmentation de la température et de la pression → passage des domaines de stabilité de l’andalousite et de la muscovite vers les domaines de stabilité de la sillimanite et du feldspath potassique → disparition de l’andalousite et de la muscovite et apparition de la sillimanite et du feldspath potassique. »")}` },
  "bac23-migmatite": { M: ["La température et la pression du gneiss R₄ augmentent.", "La courbe 4 est franchie : une partie du gneiss fond.", "On a un mélange : du magma et du gneiss encore solide.", "Le magma refroidit lentement, en profondeur : une migmatite."], X: [["La courbe 4 est franchie : le gneiss fond tout entier.", "La migmatite garde des lits de gneiss. Auraient-ils survécu ?", 1], ["Le magma sort en surface et refroidit vite : une migmatite.", "Sa partie claire a de gros cristaux. Que faut-il pour cela ?", 3]], ordre: [5, 1, 3, 0, 2, 4], ouvre: "Choisis la première étape.", bravo: "Tes quatre étapes sont complètes.",
    I: ["Pars du gneiss, et de ce qui change autour de lui.", "Que se passe-t-il sur la courbe en tirets ?", "Qu’est-ce qui est liquide ? Qu’est-ce qui est encore solide ?", "Il reste à faire durcir la partie liquide."],
    suite: `Le corrigé (1 pt) :${cite("« Augmentation de la température et de la pression de la roche R4 (de structure foliée) → Dépassement de la courbe 4 et fusion partielle (anatexie) → Formation d’un mélange de magma et de fragments solides (gneiss) → refroidissement lent du magma en profondeur et formation de la migmatite (structure foliée-grenue). »")}<p>Deux parties, deux structures : foliée pour le gneiss, grenue pour le granite.</p>` },
  "bac25-tableau": { M: ["De R₁ à R₂ : les minéraux argileux disparaissent ; la biotite, la cordiérite et l’andalousite apparaissent.", "De R₂ à R₃ : la muscovite, la cordiérite et l’andalousite disparaissent ; la sillimanite apparaît.", "Même composition chimique, mais d’autres minéraux : la région a subi un métamorphisme."], X: [["De R₂ à R₃ : la cordiérite et l’andalousite disparaissent ; la sillimanite apparaît.", "Relis la ligne de la muscovite, de R₂ à R₃.", 1], ["D’autres minéraux, donc une autre composition chimique : la région a subi un métamorphisme.", "L’énoncé dit que la composition chimique est la même pour les trois.", 2]], ordre: [3, 2, 0, 4, 1], bravo: "Ta réponse est complète.", ouvre: "Choisis le premier passage.",
    I: ["Commence par le passage qui part de R₁.", "Passe à R₃.", "Il reste à montrer le métamorphisme."],
    suite: `Le corrigé (trois fois 0,5 pt) :${cite("« -lorsqu’on passe de la roche R1 à la roche R2 : disparition des minéraux argileux et apparition de la biotite, cordiérite et andalousite »", "« -lorsqu’on passe de la roche R2 à la roche R3 : disparition de la muscovite, de la cordiérite et d’andalousite et apparition de la sillimanite »", "« Les trois roches R1, R2 et R3 ont la même composition chimique et le passage de la roche R1 à la roche R2 et de la roche R2 à la roche R3 se traduit par la disparition de certains minéraux et l’apparition d’autres, donc la région d’Andlau a subi un métamorphisme »")}` },
  "bac19-indices": { M: ["Les granitoïdes sont liés à des roches métamorphiques.", "Les roches métamorphiques couvrent une grande surface.", "On trouve des migmatites, comme à Arzon."], X: [["Des roches sédimentaires couvrent une partie du massif.", "Une roche sédimentaire n’a été ni enfouie très bas, ni fondue. Que prouverait-elle ?"], ["Le massif se trouve au bord de la mer.", "Sa place sur la côte ne dit rien de ce que ses roches ont vécu."]], ordre: [3, 1, 4, 2, 0], libre: (p) => [0, 1, 2].filter((i) => !p.includes(i)), ouvre: "Choisis un premier indice, dans l’ordre que tu veux.", bravo: "Tes trois indices sont justes.", encore: "Oui. Un autre indice ?",
    I: ["", "", ""],
    suite: `Le corrigé (0,25 pt par indice) :${cite("« Les indices : -Les granitoïdes liées à des roches métamorphiques ; - Les roches métamorphiques réparties sur une grande surface ; - Présence des migmatites. »")}<p>Une grande surface : ce métamorphisme n’est pas une simple auréole. Les migmatites : l’anatexie a commencé.</p>` },
};
const chaineFaite = (k) => () => S.geCh[k].pose.length >= CHAINES[k].M.length;

/* ---------- les six cartes, deux colonnes ---------- */
const COLONNES = ["Granite intrusif", "Granite d’anatexie"];
const CARTES = [
  ["un bord net, qui coupe les roches voisines", 0, "Le magma s’est ouvert un passage.", "Pour couper une roche, il faut venir d’ailleurs."],
  ["du gneiss, puis de la migmatite, puis du granite, sans limite nette", 1, "La fusion s’est faite ici, plus ou moins loin.", "Où voit-on la roche fondre peu à peu ?"],
  ["un magma qui a durci là où il est né", 1, "Il n’a presque pas bougé.", "Relis le mot anatexie : où la roche fond-elle ?"],
  ["une auréole de roches cuites tout autour", 0, "Un magma chaud est entré dans des roches plus froides.", "Pour cuire ses voisines, il doit être bien plus chaud qu’elles."],
  ["des roches métamorphiques dans toute la région", 1, "C’est la région entière qui a été enfouie et chauffée.", "Une auréole reste près du granite. Ici, c’est toute la région."],
  ["une petite étendue, bien délimitée", 0, "Il occupe la place que le magma a prise.", "Lequel des deux a un contour qu’on peut suivre du doigt ?"],
];
/* ---------- la synthèse : un repère, une roche ---------- */
const OU = ["la lave du volcan", "le même magma, resté sous le volcan", "la croûte de l’océan, très bas dans la plaque", "un morceau d’océan, coincé entre deux continents", "du gneiss qui a fondu en partie", "une roche cuite au bord d’un granite"];
const SYNTHESE = OU.map((cause, i) => ({ cause, mesure: BILAN[i] }));
const NOMS3 = [["en bas à gauche : pression haute, température basse", "dynamique"], ["au milieu : la pression et la température montent ensemble", "thermodynamique"], ["tout en haut : température haute, pression basse", "thermique"]].map(([cause, mesure]) => ({ cause, mesure }));

/* ---------- les nombres à lire : 2025 rattrapage, document 3 ---------- */
const [, C2, C3] = BAC25.corrige;
const LECTURES = [
  { q: "R₂ : quelle température ?", u: "°C", v: C2[1], tol: 20, g: 2, k: "T" }, { q: "R₂ : quelle pression ?", u: "GPa", v: C2[2], tol: 0.03, g: 2, k: "P" },
  { q: "R₃ : quelle température ?", u: "°C", v: C3[1], tol: 20, g: 3, k: "T" }, { q: "R₃ : quelle pression ?", u: "GPa", v: C3[2], tol: 0.03, g: 3, k: "P" },
];
const REGLES = ["franchir", "aureole"], RELIERS = { "trois-types": 3, bilan: 6 };

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const neuf = () => {
  S.geCh = {}; for (const k in CHAINES) S.geCh[k] = { pose: [], ko: new Set() };
  S.geLi = {}; for (const k in RELIERS) S.geLi[k] = { n: 0, ko: new Set() };
  S.geRg = {}; for (const k of REGLES) S.geRg[k] = { fini: false, q: false, err: "", ko: new Set() };
  S.geTr = { n: 0, ko: new Set() }; S.geNb = { n: 0, err: 0, dit: "", vals: [] }; S.geF = {};
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Une argile qu’on enfouit", court: "Argile" }, { name: "Lire P et T", court: "P et T" },
  { name: "Quand le gneiss fond", court: "Fusion" }, { name: "Un magma qui monte", court: "Magma" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Le bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const LIEU = (lieu, ti = "", su = "", p = {}) => poser(lieu, ti, su, p);
const GR = (jeu, ti = "", su = "", p = {}) => ({ jeu, T: 450, P: 0.3, pt: 0, g: 0, hp: 1, r: 0, n: 0, rr: 0, tr: 0, z: 0, hl: 0, ti, su, ...p });
const TAB = (T, p = {}) => ({ T, hr: [], hl: 0, ...p });
const DEUX = (a, na, b, nb, p = {}) => LIEU("roches", "Deux roches, vues de près", "dessins simplifiés", { a, na, b, nb, ...p });
const PC23 = "Sciences Physiques, 2023 normale", PC25 = "Sciences Physiques, 2025 rattrapage", SVT19 = "SVT, 2019 rattrapage";

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "enigme", beat: 0, scene: "coupe", set: LIEU("deux", "Deux massifs de granite", ""),
  text: ["Deux massifs de granite : mêmes minéraux, mêmes gros cristaux.", "Le premier a un bord net, et une ceinture de roches très dures. Le second n’a pas de bord : le gneiss devient granite peu à peu.", { t: "Pourquoi leurs bords sont-ils si différents ?", fort: true }],
  pari: { tranche: "deux-granites", apres: { html: "<p>Garde ton idée. On va suivre une roche qui s’enfonce, jusqu’à ce qu’elle fonde.</p>" }, ...BET([
    ["Ils sont nés au même endroit, puis l’érosion les a usés autrement", "L’érosion use tout le massif. Il faudrait expliquer la ceinture de roches dures."],
    ["L’un a durci là où il est né, l’autre est venu d’ailleurs", "Ce serait deux histoires pour une même roche. Il faudra trouver des preuves.", 1],
    ["L’un est sorti par un volcan, l’autre est resté sous la terre", "Un volcan donne une lave. Il faudra regarder la taille des cristaux."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "sav-solide", beat: 1, scene: "coupe", set: LIEU("roches", "Avant, après", "dessins simplifiés", { a: "gabbro", na: "gabbro", b: "eclogite", nb: "éclogite", n: 1 }), sujet: "le métamorphisme",
  text: ["Avant de répondre, un rappel.", "Dans une plaque qui plonge, un gabbro devient une éclogite. Ses minéraux changent.", { t: "Pendant ce changement, dans quel état est la roche ?", fort: true }],
  verifie: { ...VF([
    ["Toute solide", true, "Oui : c’est le [[metamorphisme|métamorphisme]]. Les minéraux changent, et la roche ne fond pas."],
    ["Toute liquide", false, "Liquide, ce serait un magma.", "Cette plaque reste froide. Peut-elle fondre ?"],
    ["En partie liquide", false, "Une partie liquide, ce serait déjà un début de fusion.", "Cette plaque reste froide. Peut-elle fondre ?"]]) } },
{ cle: "sav-epais", beat: 1, scene: "coupe", set: LIEU("epais"), sujet: "l’épaississement de la croûte",
  text: ["Deux continents se serrent. La croûte s’épaissit : une roche se retrouve bien plus bas qu’avant.", "Elle a des millions d’années pour prendre la température de l’endroit.", { t: "Que deviennent ses conditions ?", fort: true }],
  verifie: { ...VF([
    ["La pression monte, la température monte", true, "Oui : plus de roche au-dessus, et la chaleur de la profondeur."],
    ["La pression monte, la température baisse", false, "Plus on descend dans la croûte, plus il fait chaud.", "Pense à une mine : fait-il plus frais, ou plus chaud au fond ?"],
    ["La pression baisse, la température monte", false, "La roche porte maintenant plus de poids qu’avant.", "Combien de roche y a-t-il maintenant au-dessus d’elle ?"]]) } },
{ cle: "sav-grenue", beat: 1, scene: "coupe", set: LIEU("roches", "Un granite, vu de près", "dessin simplifié", { a: "granite", na: "granite", n: 1 }), sujet: "la structure du granite",
  text: ["Le granite vient d’un magma. Ses cristaux sont gros et serrés les uns contre les autres : une structure [[grenue|grenue]].", { t: "Comment ce magma a-t-il refroidi ?", fort: true }],
  verifie: { ...VF([
    ["Lentement, en profondeur", true, "Oui : les cristaux ont eu le temps de grandir."],
    ["Rapidement, en surface", false, "C’est le cas d’une lave : ses cristaux restent minuscules.", "Un gros cristal a besoin de temps. Où en a-t-il ?"],
    ["Rapidement, sous la mer", false, "L’eau refroidit la lave encore plus vite.", "Un gros cristal a besoin de temps. Où en a-t-il ?"]]) } },

/* ===== 2. une argile qu'on enfouit ===== */
{ cle: "serie", beat: 2, scene: "coupe", set: LIEU("serie", "Une argile s’enfonce"), ctl: "chaine", need: chaineFaite("serie"), needLabel: "Range les quatre états", sujet: "la série métamorphique", etats: [{ p: { s: 1, n: 4 } }],
  text: ["Une argile est prise dans une collision. Elle s’enfonce, de plus en plus bas. Elle reste solide.", { t: "Range ses quatre états, du départ au plus profond.", fort: true }] },
{ cle: "foliation", beat: 2, scene: "coupe", tag: "SVT, 2022 rattrapage", set: DEUX("schiste", "schiste", "gneiss", "gneiss"), sujet: "schistosité ou foliation",
  text: ["[[schistosite|Schistosité]] : la roche se fend en feuillets fins.", "[[foliation|Foliation]] : des lits clairs et des lits sombres alternent.", { t: "« Le Gneiss est une roche : »", fort: true }],
  pari: { label: "Réponds", apres: { html: `<p>Un item de 2016, en session normale, est à juger vrai ou faux :</p>${cite("« La schistosité est une structure caractéristique des roches métamorphiques qui apparait dans les conditions extrêmes du métamorphisme. »")}<p>Faux : elle apparaît dès le schiste, au début de la série.</p>` }, ...VF([
    ["magmatique à schistosité", false, "Deux erreurs : cette roche n’a pas fondu, et elle a des lits de deux couleurs.", "La roche a-t-elle fondu pour devenir un gneiss ?"],
    ["magmatique à foliation", false, "La structure est la bonne. Mais le gneiss n’est pas né d’un magma.", "La roche a-t-elle fondu pour devenir un gneiss ?"],
    ["métamorphique à schistosité", false, "Métamorphique, oui. Mais regarde ses lits.", "Des feuillets fins, ou des lits de deux couleurs ?"],
    ["métamorphique à foliation", true, "Oui : transformé à l’état solide, avec des lits clairs et des lits sombres."]]) } },
{ cle: "zones", beat: 2, scene: "coupe", set: LIEU("zones", "Écosse, 1893"), sujet: "les zones de Barrow",
  text: ["En 1893, George Barrow publie son étude des roches des Highlands. Trois minéraux y apparaissent l’un après l’autre : la staurotide, le disthène, la sillimanite.", "D’une vallée à l’autre, l’ordre reste le même.", { t: "Que raconte cet ordre ?", fort: true }],
  pari: { apres: { html: "<p>Chacun de ces minéraux est un [[mineral-index|minéral index]] : il dit quelles conditions la roche a connues.</p>" }, ...BET([
    ["Des roches de plus en plus vieilles", "L’âge ne suffit pas : une roche jeune descendue très bas change plus qu’une vieille restée en haut."],
    ["Des roches de plus en plus chauffées", "Oui : de la zone 1 à la zone 3, les roches ont connu des conditions de plus en plus fortes.", 1],
    ["Des boues venues de mers différentes", "Le départ est à peu près la même argile. C’est la suite qui diffère."]]) } },
{ cle: "lire-zones", beat: 2, scene: "mineraux", set: TAB("zones"), sujet: "lire un tableau de minéraux",
  text: ["Voici trois zones, avec leurs minéraux. Un + qui devient − : le minéral disparaît. Un − qui devient + : il apparaît.", "De la zone 1 à la zone 2 : la chlorite disparaît, la biotite apparaît.", { t: "Et de la zone 2 à la zone 3 ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hr: [2, 4], hl: 1 }, d: 700 }], ...VF([
    ["La muscovite disparaît, la sillimanite apparaît", true, "Oui : une ligne passe de + à −, une autre de − à +."],
    ["La sillimanite disparaît, la muscovite apparaît", false, "C’est le chemin inverse, de la zone 3 à la zone 2.", "Lis de gauche à droite, de la zone 2 vers la zone 3."],
    ["La chlorite disparaît, la sillimanite apparaît", false, "La chlorite avait déjà disparu avant la zone 2.", "Compare seulement les deux dernières colonnes."]]) } },

/* ===== 3. lire P et T ===== */
{ cle: "alumine", beat: 3, scene: "profondeur", set: GR("al", "Trois minéraux, trois domaines", "", { pt: 1, T: 450, P: 0.2 }), sujet: "les domaines de trois minéraux",
  text: ["L’[[andalousite]], le [[disthene|disthène]] et la [[sillimanite]] ont la même formule. Un seul est stable à un endroit donné.", "Le point rouge est à 450 °C, dans le domaine de l’andalousite.", { t: "À 450 °C aussi, une autre roche contient du disthène. Quelle était sa pression ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { P: 0.7 }, d: 1300 }], ...VF([
    ["Plus forte", true, "Oui : à la même température, il faut descendre sur le diagramme pour trouver le disthène."],
    ["Plus faible", false, "Vers le haut, on reste chez l’andalousite.", "La pression augmente vers le bas. Où est le disthène ?"],
    ["La même", false, "Au même point, on trouverait le même minéral.", "Peut-on être dans deux domaines à la fois ?"]]) } },
{ cle: "expliquer", beat: 3, scene: "profondeur", set: GR("al", "Une roche qui se transforme", "", { pt: 1, T: 500, P: 0.25 }), seq: [{ p: { T: 700, P: 0.42 }, w: 500, d: 1500 }], sujet: "expliquer un changement",
  text: ["Une roche va de 500 °C et 0,25 GPa à 700 °C et 0,42 GPa.", "La question dit : « expliquer » l’apparition de la sillimanite.", { t: "Quelle copie explique ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "<p>La méthode, en trois temps : ce que font P et T ; le domaine quitté et le domaine atteint ; le minéral qui disparaît et celui qui apparaît.</p>" }, ...VF([
    ["L’andalousite disparaît et la sillimanite apparaît, car la composition minéralogique de la roche a changé.", false, "Cette copie décrit deux fois la même chose. La cause manque.", "Cherche la copie qui parle de ce que la roche a subi."],
    ["T et P ont augmenté : la roche est passée du domaine de l’andalousite à celui de la sillimanite.", true, "Oui : la cause d’abord, les domaines ensuite."],
    ["La roche a vieilli pendant des millions d’années : l’andalousite s’est usée, la sillimanite l’a remplacée.", false, "Le temps seul ne change pas de domaine.", "Cherche la copie qui se sert du diagramme."]]) } },
{ cle: "geothermes", beat: 3, scene: "profondeur", set: GR("geo", "La température à 30 km", "un modèle, avec des nombres ronds"), sujet: "deux températures à 30 km",
  text: ["Dans une plaque qui plonge, il fait environ 300 °C à 30 km.", "Une croûte épaissie, elle, reste sur place des millions d’années. Ses roches produisent aussi un peu de chaleur.", { t: "À 30 km dans cette croûte, quelle température ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1500 }], apresScene: true, apres: { html: "<p>À la même profondeur, la pression est la même. C’est la température qui sépare les deux endroits.</p>" }, ...BET([
    ["Environ 150 °C", "Il ferait plus froid que dans la plaque venue du fond de l’océan. La croûte a eu tout le temps de chauffer."],
    ["Environ 300 °C", "La profondeur est la même. Mais ici, la roche a eu le temps de chauffer."],
    ["Environ 650 °C", "Oui : la roche a eu le temps de chauffer.", 1]]) } },
{ cle: "trois-types", beat: 3, scene: "profondeur", set: GR("trois", "Trois façons de transformer une roche"), ctl: "types", need: () => S.geLi["trois-types"].n >= 3, needLabel: "Nomme les trois zones", sujet: "trois métamorphismes", etats: [{ p: { n: 3 } }],
  text: ["Trois noms. Dynamique : c’est surtout la pression qui agit. Thermique : c’est surtout la température. Thermodynamique : les deux ensemble.", { t: "Quel nom va à chaque zone ?", fort: true }] },
{ cle: "collision-type", beat: 3, scene: "coupe", tag: "SVT, 2025 normale", set: LIEU("epais"), sujet: "le métamorphisme des collisions",
  text: ["Reviens à la croûte épaissie, et à la roche marquée en rouge.", { t: "« Le métamorphisme qui caractérise les zones de collision résulte d’une : »", fort: true }],
  pari: { label: "Réponds", apres: { html: "<p>C’est le [[metamorphisme-thermodynamique|métamorphisme thermodynamique]]. En face, celui de la subduction est dynamique : haute pression, basse température.</p>" }, ...VF([
    ["basse pression et d’une basse température", false, "La roche est loin sous terre : rien n’est bas.", "Combien de roche y a-t-il au-dessus du point rouge ?"],
    ["haute pression et d’une basse température", false, "C’est la plaque de la leçon d’avant, celle qui plonge vite.", "La roche a-t-elle eu le temps de chauffer ?"],
    ["basse pression et d’une haute température", false, "La température est bonne. Mais la roche porte toute la montagne.", "Combien de roche y a-t-il au-dessus du point rouge ?"],
    ["haute pression et d’une haute température", true, "Oui : enfouie, et avec le temps de chauffer."]]) } },
{ cle: "rappel", beat: 3, scene: "profondeur", set: GR("trois", "Où ce gneiss s’est-il formé ?", "", { pt: 1, T: 580, P: 0.75 }), sujet: "retrouver le lieu",
  text: ["Une pause, et une question sans aide.", "Les minéraux d’un gneiss indiquent 580 °C et 0,75 GPa, soit environ 25 km de profondeur.", { t: "Où s’est-il formé ?", fort: true }],
  verifie: { ...VF([
    ["Dans une plaque qui plonge", false, "À 25 km, cette plaque est bien plus froide que 580 °C.", "Dans quelle zone est le point : 1, 2 ou 3 ?"],
    ["Dans une croûte épaissie", true, "Oui : la zone 2, où la pression et la température montent ensemble."],
    ["Dans la lave d’un volcan", false, "Un gneiss n’a pas fondu : il s’est transformé à l’état solide.", "Le gneiss est-il magmatique, ou métamorphique ?"]]) } },

/* ===== 4. quand le gneiss fond ===== */
{ cle: "temps-pari", beat: 4, scene: "profondeur", set: GR("fus", "Un gneiss, à 500 °C", "", { T: 500, P: 0.4 }), seq: [{ p: { pt: 1 }, w: 900, d: 300 }], sujet: "le temps et la fusion",
  text: ["En tirets, la courbe où un gneiss commence à fondre. À gauche, il est solide.", "Ce gneiss est à 500 °C. Rien ne change autour de lui pendant cent millions d’années.", { t: "Que devient-il ?", fort: true }],
  pari: { apres: { html: "<p>Un glaçon gardé à −10 °C ne fond jamais, même après un an. Pour fondre, il faut passer la courbe.</p>" }, ...BET([
    ["Il finit par fondre", "Le temps ne suffit pas : le point est toujours à gauche de la courbe."],
    ["Il reste solide", "Oui : tant que le point ne passe pas la courbe, rien ne fond.", 1],
    ["Il redevient une argile", "Pour cela, il faudrait remonter en surface, au contact de l’eau et de l’air."]]) } },
{ cle: "franchir", beat: 4, scene: "profondeur", set: GR("fus", "Le même gneiss, qu’on chauffe", "", { pt: 1, T: 500, P: 0.4 }), ctl: "chauffer", need: () => S.geRg.franchir.q, needLabel: "Chauffe, puis réponds", sujet: "passer la courbe de fusion", etats: [{ p: { T: 740, z: 1 } }],
  text: ["La pression ne bouge pas. C’est toi qui règles la température.", { t: "Chauffe ce gneiss jusqu’à 740 °C.", fort: true }] },
{ cle: "trajet", beat: 4, scene: "profondeur", set: GR("fus", "Le trajet d’une roche", "un trajet inventé", { tr: 1 }), sujet: "suivre un trajet",
  text: ["Une roche est enfouie, puis elle remonte. En rouge, son trajet : la flèche donne le sens.", "Entre A et B, elle remonte déjà. Mais elle continue de chauffer.", { t: "Où commence-t-elle à fondre ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1, z: 1 }, d: 900 }], apres: { html: "<p>Une roche peut donc fondre <b>pendant sa remontée</b>. Il suffit que sa température passe la courbe.</p>" }, ...VF([
    ["Au point A", false, "C’est le plus profond. Mais il est à gauche de la courbe : la roche est solide.", "Suis le trajet, et cherche où il touche la ligne en tirets."],
    ["Au point B", true, "Oui : c’est là que le trajet passe la courbe. Avant, tout est solide."],
    ["Au point C", false, "Ici, elle est repassée à gauche : elle a fini de durcir.", "Suis le trajet, et cherche où il touche la ligne en tirets."]]) } },
{ cle: "migmatite", beat: 4, scene: "coupe", tag: "SVT, 2025 normale", set: LIEU("roches", "Le gneiss qui a fondu en partie", "dessin simplifié", { a: "migma", na: "migmatite" }), sujet: "la migmatite",
  text: ["La partie fondue a durci sur place : ce sont les poches claires. Le reste a gardé ses lits.", "Cette roche s’appelle une [[migmatite]].", { t: "« La migmatite est une roche intermédiaire entre : »", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["le gneiss et le granite.", true, "Oui : des lits de gneiss, et des poches à gros cristaux, comme un granite."],
    ["le granite et le basalte.", false, "Le basalte est une lave sombre. Rien ici n’est sorti d’un volcan.", "Regarde les deux parties du dessin, l’une après l’autre."],
    ["le gneiss et le schiste", false, "Le gneiss, oui. Mais les poches claires ont de gros cristaux serrés.", "À quelle roche ressemblent les poches claires ?"],
    ["le schiste et le micaschiste.", false, "Ces deux roches n’ont pas fondu du tout.", "Regarde les deux parties du dessin, l’une après l’autre."]]) } },
{ cle: "anatexie", beat: 4, scene: "coupe", tag: "SVT, 2016 normale", set: LIEU("naitre", "Une coupe dans la croûte épaissie"), sujet: "l’anatexie",
  text: ["La fusion partielle des roches de la croûte, en profondeur, s’appelle l’[[anatexie]].", { t: "« L’anatexie accompagnée de la formation de la migmatite est un phénomène qui : »", fort: true }],
  pari: { label: "Réponds", apres: { html: "<p>Si la fusion va plus loin, les poches se rejoignent : on obtient un massif de granite, sans bord net. C’est le [[granite-anatexie|granite d’anatexie]].</p>" }, ...VF([
    ["Aboutit à la formation d’un magma granitique", true, "Oui : la partie fondue a la composition d’un granite."],
    ["Aboutit à la fusion partielle de la péridotite", false, "La péridotite est la roche du manteau. Ici, c’est la croûte qui fond.", "Quelle roche fond ici ?"],
    ["Aboutit à la formation de roches métamorphiques", false, "Ces roches étaient là avant. L’anatexie commence quand elles fondent.", "Un métamorphisme se fait à l’état solide. Et ici ?"],
    ["Résulte d’une augmentation de la pression et de la température lors de la subduction", false, "Les deux augmentent bien, mais dans une collision. La plaque qui plonge reste trop froide.", "Dans quel type de zone la croûte s’épaissit-elle ?"]]) } },
{ cle: "maintenant", beat: 4, scene: "coupe", set: LIEU("dehors", "Une migmatite, sous tes pieds"), sujet: "l’histoire d’une migmatite",
  text: ["Tu marches sur une migmatite, au soleil. Il fait 20 °C.", { t: "Que s’est-il passé ici ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1200 }], apres: { html: "<p>La montagne s’est usée. Ses racines sont montées, et nous marchons dessus.</p>" }, ...VF([
    ["Elle a fondu en partie, jadis, en profondeur", true, "Oui : tout ce qui était au-dessus a disparu depuis."],
    ["Elle a fondu en partie, jadis, sur un volcan", false, "Sur un volcan, la lave refroidit vite. Les poches claires ont de gros cristaux.", "Où un magma refroidit-il lentement ?"],
    ["Elle fond encore un peu, juste sous nos pieds", false, "Sous nos pieds, la roche est froide et toute solide.", "Il faut près de 700 °C pour commencer à fondre."]]) } },

/* ===== 5. un magma qui monte ===== */
{ cle: "hutton", beat: 5, scene: "coupe", set: LIEU("veines", "Glen Tilt, en Écosse", "dessin simplifié"), sujet: "l’âge d’un granite",
  text: ["En 1785, beaucoup de savants pensent que le granite s’est déposé dans l’eau, avant toutes les autres roches.", "James Hutton trouve ceci dans le lit d’une rivière : du granite en veines, à travers des schistes.", { t: "Que dire de l’âge de ce granite ?", fort: true }],
  pari: { apres: { html: "<p>Hutton en conclut que le granite était liquide et chaud. Il est entré de force, puis il a durci.</p>" }, ...BET([
    ["Il est plus ancien que les schistes", "Pour couper une roche, il faut qu’elle soit déjà là."],
    ["Il est plus jeune que les schistes", "Oui : ce qui coupe est plus jeune que ce qui est coupé.", 1],
    ["Il a le même âge que les schistes", "Les veines traversent les feuillets : les feuillets étaient là avant."]]) } },
{ cle: "aureole", beat: 5, scene: "coupe", set: LIEU("aureole", "Vers un granite, à profondeur égale"), ctl: "marcher", need: () => S.geRg.aureole.q, needLabel: "Marche, puis réponds", sujet: "l’auréole d’un granite", etats: [{ p: { s: 1 } }],
  text: ["Un magma très chaud est monté dans des schistes plus froids. Il a durci là : un granite.", { t: "Pars de 3 km, et marche jusqu’au granite.", fort: true }] },
{ cle: "contact", beat: 5, scene: "coupe", set: LIEU("aureole", "La même marche", "", { s: 1 }), sujet: "le métamorphisme de contact",
  text: ["Toutes ces roches étaient à la même profondeur quand le magma est arrivé.", { t: "Qu’est-ce qui augmente, quand on s’approche du granite ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `<p>C’est le [[metamorphisme-thermique|métamorphisme thermique]], ou de contact. La ceinture de roches cuites s’appelle l’[[aureole|auréole]].</p><p>Un item de 2016, en session normale, à juger vrai ou faux :</p>${cite("« L’auréole de métamorphisme est formée de roches qui résultent d’un métamorphisme régional. »")}<p>Faux : c’est un métamorphisme de contact.</p>` }, ...VF([
    ["La pression", false, "À la même profondeur, le poids au-dessus est le même.", "On marche à plat : la profondeur change-t-elle ?"],
    ["La température", true, "Oui : le magma chauffe ses voisines, et les plus proches chauffent le plus."],
    ["Les deux ensemble", false, "La température, oui. Mais le poids au-dessus reste le même.", "On marche à plat : la profondeur change-t-elle ?"]]) } },
{ cle: "zaer", beat: 5, scene: "coupe", tag: "Maroc", set: LIEU("zaer", "Les Zaër, au sud-est de Rabat", "carte très simplifiée"), sujet: "le granite des Zaër",
  text: ["Le granite des Zaër est entouré de schistes anciens. Près de lui, ces schistes contiennent de l’andalousite.", { t: "Quel est ce granite ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "<p>Tout contre un granite intrusif, la roche devient souvent une [[corneenne|cornéenne]] : dure, sans feuillets. Cette carte simplifiée ne la montre pas.</p>" }, ...VF([
    ["D’anatexie : ces schistes ont fondu sur place", false, "On verrait des migmatites, et aucun bord net.", "Le bord est-il net, ou progressif ?"],
    ["Intrusif : un magma a coupé et cuit ces schistes", true, "Oui : un bord net, et une auréole à andalousite."],
    ["Volcanique : une lave a recouvert ces schistes", false, "Un granite a de gros cristaux : il a refroidi lentement, en profondeur.", "Une lave a-t-elle de gros cristaux ?"]]) } },
{ cle: "deux-granites", beat: 5, scene: "coupe", set: LIEU("deux", "Les deux massifs du début", ""), ctl: "tri", need: () => S.geTr.n >= CARTES.length, needLabel: "Classe les six cartes", sujet: "les deux granites", etats: [{ p: { r: 1 } }],
  text: ["Tu as de quoi répondre à l’énigme.", { t: "Classe chaque carte : à quel granite va-t-elle ?", fort: true }] },

/* ===== 6. au bac ===== */
{ cle: "bac23-tableau", beat: 6, scene: "mineraux", tag: PC23, set: TAB("bac23", { hr: [] }), sujet: "décrire un tableau", html: () => enonce("n23b"),
  text: ["Regarde le premier passage, de R₁ à R₂ : la chlorite disparaît ; on voit apparaître la biotite et la muscovite. L’andalousite reste : on ne la cite pas.", { t: "À toi : de R₃ à R₄.", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hr: [2, 3, 4, 5], hl: 1 }, d: 700 }], apres: { html: `Le corrigé (0,5 pt) :${cite("« En passant de la roche R3 à la roche R4 : disparition de l’andalousite et de la muscovite et apparition de la sillimanite et du feldspath potassique. »")}` }, ...VF([
    ["Disparaît : l’andalousite. Apparaissent : la sillimanite et le feldspath potassique.", false, "Il manque un minéral qui disparaît.", "Lis toutes les lignes, une par une, entre R₃ et R₄."],
    ["Disparaissent : l’andalousite et la muscovite. Apparaissent : la sillimanite et le feldspath potassique.", true, "Oui : deux lignes passent de + à −, deux de − à +."],
    ["Disparaissent : la sillimanite et le feldspath potassique. Apparaissent : l’andalousite et la muscovite.", false, "Le sens est inversé : c’est le passage de R₄ à R₃.", "Pars bien de la colonne R₃."]]) } },
{ cle: "bac23-expliquer", beat: 6, scene: "profondeur", tag: PC23, set: GR("bac23a", "Document 4 : les cinq roches", "", { n: 2 }), ctl: "chaine", need: chaineFaite("bac23-expliquer"), needLabel: "Construis l’explication", sujet: "expliquer avec un diagramme", html: () => enonce("n23c"),
  text: ["And : andalousite. Sill : sillimanite. Mus : muscovite. FK : feldspath potassique.", "De R₁ à R₂ : T et P augmentent ; la roche passe la courbe 1, du domaine de la chlorite à celui de la biotite et de la muscovite ; donc l’une disparaît, les autres apparaissent.", { t: "Même modèle, de R₃ à R₄.", fort: true }] },
{ cle: "bac23-migmatite", beat: 6, scene: "profondeur", tag: PC23, set: GR("bac23a", "Document 4 : les cinq roches", "", { n: 3 }), ctl: "chaine", need: chaineFaite("bac23-migmatite"), needLabel: "Raconte dans l’ordre", sujet: "expliquer une migmatite", html: () => enonce("n23d"),
  text: ["R₄ est un gneiss. R₅ est la migmatite.", { t: "Explique comment elle s’est formée.", fort: true }] },
{ cle: "bac23-geotherme", beat: 6, scene: "profondeur", tag: PC23, set: GR("bac23b", "Document 5 : trois géothermes"), sujet: "justifier une collision", html: () => enonce("n23e"),
  text: ["Sur le document 4, on a lu : R₁, 350 °C et 0,2 GPa ; R₃, 500 °C et 0,3 GPa ; R₅, 700 °C et 0,5 GPa.", "Place-les ici, avec ton doigt.", { t: "Quelle phrase se sert bien du document 5 ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rr: 1 }, d: 900 }], apres: { html: `Le corrigé :${cite("« La projection de ces valeurs de conditions de pression et de température sur le graphe du document 5 montre que cette région a subit une collision »")}<p class="ge-note">Dans la nature, ces roches sont plus vieilles que les Pyrénées : elles viennent d’une chaîne plus ancienne, au même endroit. Le sujet ne le demande pas.</p>` }, ...VF([
    ["Les trois roches sont dans les Pyrénées, une montagne : il y a donc eu une collision.", false, "La montagne est ce qu’on cherche à expliquer. La preuve doit venir du document 5.", "Sers-toi des nombres et des bandes."],
    ["Les trois points tombent sur la bande de la subduction : une plaque a donc plongé ici.", false, "À 0,5 GPa, cette bande est vers 210 °C. R₅ est à 700 °C.", "Place d’abord R₅ : descends de 700 °C jusqu’à 0,5 GPa."],
    ["Les trois points tombent sur la bande de la collision : une croûte épaissie les a chauffées.", true, "Oui : R₁ est au bord de la bande, les deux autres sont dedans. On nomme la bande, on conclut."]]) } },
{ cle: "bac25-tableau", beat: 6, scene: "mineraux", tag: PC25, set: TAB("bac25"), ctl: "chaine", need: chaineFaite("bac25-tableau"), needLabel: "Construis la réponse", sujet: "montrer un métamorphisme", html: () => enonce("n25a"),
  text: ["Un autre sujet : trois roches près du granite d’Andlau, dans les Vosges. Leur composition chimique est la même.", { t: "Décris les deux passages, puis conclus.", fort: true }] },
{ cle: "bac25-lire", beat: 6, scene: "profondeur", tag: PC25, set: GR("bac25a", "Document 3 : les trois roches", "", { g: 1 }), ctl: "nombres", need: () => S.geNb.n >= LECTURES.length, needLabel: "Lis R₂ et R₃", sujet: "lire une pression et une température", html: () => enonce("n25b"), etats: [{ p: { g: 3 } }],
  text: ["Lis R₁ d’abord : tout droit vers le haut, environ 310 °C ; tout droit vers la gauche, environ 0,2 GPa.", { t: "À toi : lis R₂ et R₃.", fort: true }] },
{ cle: "bac25-type", beat: 6, scene: "profondeur", tag: PC25, set: GR("trois", "Document 4, simplifié", "", { n: 3 }), sujet: "nommer le métamorphisme", html: () => enonce("n25b"),
  text: ["R₁ : 310 °C et 0,2 GPa. R₂ : 540 °C et 0,25 GPa. R₃ : 660 °C et 0,26 GPa.", "Place-les sur ce diagramme.", { t: "Quel métamorphisme la région a-t-elle subi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rr: 3 }, d: 1200 }], apres: { html: `Le corrigé (0,75 pt) :${cite("« La projection des valeurs de la pression et de la température de la formation des trois roches montre que ces roches se sont formés dans le domaine du métamorphisme thermique »", "« Donc la région étudiée a subi un métamorphisme thermique ou métamorphisme de contact »")}<p>De R₁ à R₃, la pression bouge à peine : 0,06 GPa. La température, elle, gagne 350 °C.</p>` }, ...VF([
    ["Un métamorphisme dynamique", false, "Il faudrait une forte pression. Ici, elle ne dépasse pas 0,3 GPa.", "Place R₃ : descends de 660 °C jusqu’à 0,26 GPa."],
    ["Un métamorphisme thermodynamique", false, "Les points sont proches de la limite, mais au-dessus d’elle.", "Place R₃ : descends de 660 °C jusqu’à 0,26 GPa."],
    ["Un métamorphisme thermique", true, "Oui : les trois points sont dans la zone du haut."]]) } },
{ cle: "bac19-indices", beat: 6, scene: "coupe", tag: SVT19, set: LIEU("armor", "Document 1 : le massif Armoricain"), ctl: "chaine", need: chaineFaite("bac19-indices"), needLabel: "Choisis trois indices", sujet: "dégager des indices", html: () => enonce("n19", true),
  text: ["Une carte, et le dessin d’une roche.", { t: "Trois de ces faits sont des indices. Lesquels ?", fort: true }] },
{ cle: "bac-redige", beat: 6, scene: "coupe", tag: PC25, set: LIEU("andlau", "Document 5 : d’où vient ce granite"), sujet: "raconter un granite", html: () => enonce("n25c", true),
  text: ["La fin du sujet sur Andlau. Tu as les roches et leur métamorphisme. Il reste l’histoire du granite.", { t: "Raconte-la, avec les deux documents.", fort: true }],
  redige: { sur: 2, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Suis le document 6 dans l’ordre des numéros. Pour chaque étape, dis ce que font P et T.", "Pour chaque étape, demande-toi où est la roche sur la coupe, et si elle est solide. Finis par les roches autour du granite."],
    lignes: [
      { t: "J’ai écrit que la collision raccourcit et épaissit la croûte continentale.", p: 0.5 },
      { t: "J’ai écrit qu’une partie de la croûte est enfouie : P et T augmentent, des roches métamorphiques se forment (étape 1).", p: 0.5 },
      { t: "J’ai écrit que ces roches remontent : P baisse, T reste élevée, et une fusion partielle donne le magma (étape 2).", p: 0.5 },
      { t: "J’ai écrit que le magma monte et refroidit lentement en profondeur (étape 3), et que sa chaleur transforme les roches voisines : R₁, R₂ et R₃.", p: 0.5 }],
    note: "Ce partage est celui du corrigé. Ce granite est intrusif, et pourtant son magma vient d’une anatexie, plus bas. Dans la nature, les deux histoires se suivent souvent." } },

/* ===== 7. le bilan ===== */
{ cle: "bilan", beat: 7, scene: "coupe", set: LIEU("bilan", "Une subduction, puis une collision", ""), ctl: "synthese", need: () => S.geLi.bilan.n >= 6, needLabel: "Pose les six noms", sujet: "la synthèse du chapitre", etats: [{ p: { n: 6 } }],
  text: ["Six roches du chapitre, chacune à sa place. En haut, un océan se ferme. En bas, les continents se sont touchés.", { t: "Quel nom va à chaque repère ?", fort: true }] },
{ cle: "feuille", beat: 7, scene: "coupe", set: LIEU("papier", "À toi de dessiner"), ctl: "feuille", need: () => !!S.geF.feuille, needLabel: "Dessine d’abord", sujet: "schématiser les granites", etats: [{ p: { lieu: "bilan", n: 6 } }],
  text: ["Le programme demande un schéma qui relie les granites, le métamorphisme et les plaques.", { t: "Dessine une collision, avec ses deux granites et leurs roches voisines.", fort: true }] },
{ cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Deux granites, la même roche, deux histoires.", { t: "Tu sais lire un diagramme P et T, expliquer un minéral, et dire d’où vient un granite.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  metamorphisme: { t: "métamorphisme", d: "Au bac : « ensemble de transformations minéralogiques et structurales que subit une roche préexistante à l’état solide sous l’effet de l’augmentation de la température et de la pression » (2022, rattrapage)." },
  schiste: { t: "schiste", d: "Une argile un peu transformée. Elle se fend en feuillets fins, et ses grains restent invisibles à l’œil nu." },
  micaschiste: { t: "micaschiste", d: "Un schiste plus transformé : ses micas ont grandi, il brille." },
  gneiss: { t: "gneiss", d: "Une roche très transformée, à lits clairs et à lits sombres. Beaucoup viennent d’une argile. Un granite enfoui peut aussi en donner un." },
  schistosite: { t: "schistosité", d: "Des feuillets fins et parallèles. La roche se fend le long de ces feuillets." },
  foliation: { t: "foliation", d: "Une alternance de lits clairs et de lits sombres. C’est la structure du gneiss." },
  "mineral-index": { t: "minéral index", d: "Un minéral qui n’existe que dans un petit domaine de température et de pression. S’il est dans une roche, elle est passée par là." },
  andalousite: { t: "andalousite", d: "Un minéral des basses pressions. On la trouve souvent autour des granites." },
  disthene: { t: "disthène", d: "Même formule que l’andalousite, mais stable à plus forte pression." },
  sillimanite: { t: "sillimanite", d: "Même formule que l’andalousite, mais stable à plus haute température." },
  "metamorphisme-thermodynamique": { t: "métamorphisme thermodynamique", d: "Celui des zones de collision : la pression et la température sont hautes toutes les deux. Beaucoup de livres disent aussi « métamorphisme régional »." },
  "metamorphisme-thermique": { t: "métamorphisme thermique", d: "Celui qu’on trouve autour d’un granite intrusif : haute température, basse pression. On dit aussi « de contact »." },
  migmatite: { t: "migmatite", d: "Au bac : « Roche (Affleurement) formée de la juxtaposition d’un matériel métamorphique sombre (gneiss) et d’un matériel granitique clair (structure grenue) résultat de l’anatexie » (2023, rattrapage)." },
  anatexie: { t: "anatexie", d: "La fusion partielle, en profondeur, des roches de la croûte continentale. Elle donne un magma granitique." },
  "granite-anatexie": { t: "granite d’anatexie", d: "Un granite qui a durci presque là où son magma est né. Il passe peu à peu à la migmatite, puis au gneiss." },
  "granite-intrusif": { t: "granite intrusif", d: "Un granite dont le magma est monté dans d’autres roches. Son bord est net, et il a cuit ses voisines." },
  aureole: { t: "auréole de métamorphisme", d: "L’anneau de roches cuites autour d’un granite intrusif." },
  corneenne: { t: "cornéenne", d: "La roche la plus cuite de l’auréole, contre le granite. Dure, sans feuillets." },
  grenue: { t: "structure grenue", d: "Des cristaux visibles à l’œil nu, serrés les uns contre les autres : le magma a refroidi lentement." },
};

/* ---------- le bilan ---------- */
const PIEGES = [
  [["foliation", "sav-solide"], "schistosité ou foliation", "l’exercice 1"],
  [["lire-zones", "expliquer", "bac23-tableau"], "décrire n’est pas expliquer", "l’exercice 2"],
  [["alumine"], "la pression qui augmente vers le bas", "l’exercice 3"],
  [["collision-type", "rappel", "bac25-type", "bac23-geotherme"], "le bon type de métamorphisme", "l’exercice 4"],
  [["trajet"], "le bon côté de la courbe de fusion", "l’exercice 5"],
  [["zaer", "maintenant", "anatexie"], "deux granites à ne pas confondre", "l’exercice 6"],
  [["contact"], "la chaleur, pas la pression", "l’exercice 7"],
  [["migmatite"], "un item lu trop vite", "l’exercice 8"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  const dire = (k, i, oui, non) => { if (ctx.rep(k) != null) paris.push(ctx.rep(k) === i ? oui : non); };
  dire("enigme", 1, "tu avais deviné les deux histoires", "les deux histoires du granite t’ont surpris");
  dire("geothermes", 2, "tu avais prévu une croûte épaissie bien chaude", "la chaleur de la croûte épaissie t’a surpris");
  dire("temps-pari", 1, "tu savais que le temps ne fait pas fondre", "la roche qui ne fond pas avec le temps t’a surpris");
  dire("hutton", 1, "tu avais lu l’âge du granite dans ses veines", "l’âge du granite t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="ge-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="ge-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="ge-res">Dans les exercices, d’autres roches et d’autres massifs t’attendent.</p><a class="lien-exos" href="/pilote/geologie-granites/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Trois verbes, trois gestes</div><ol><li><i>Déterminer</i> les changements : ce qui disparaît, ce qui apparaît.</li><li><i>Expliquer</i> : P et T, les domaines, puis la conséquence.</li><li><i>Justifier</i> : placer les points, nommer la zone, conclure.</li></ol></div></details>`);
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
  const quand = (i) => C.X[i - nM - V.length][2] || 0; // le rang où un maillon en trop se juge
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
      sync(fini ? (C.phrase ? "<b>Ta phrase est complète.</b>" : C.bravo ? `<b>${C.bravo}</b>` : "<b>Ta chaîne est complète.</b>") : C.encore || "Oui. Et ensuite ?"); ctx.memoriser(); ctx.majNav();
    } else { Z.ko.add(i); sync(rang(i) < 0 && quand(i) <= Z.pose.length ? C.X[i - nM - V.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`, i); }
    if (Z.pose.length >= nM) versSuivant(); else suivantLibre("[data-m]");
  };
  sync(Z.pose.length && Z.pose.length < nM ? C.encore || "Et ensuite ?" : "");
}

/** des paires : la scène montre la cause en cours et garde les paires faites */
const RELIER_HTML = `<p class="ctl-note" id="gerd" aria-live="polite"></p><div class="ctl ge-pile" id="gerx" role="group" aria-label="Les réponses"></div><div class="ge-suite" id="gerf"></div>`;
function monterRelier(st, { P, ordre, question, faux, bien, suite, apres }) {
  const Z = S.geLi[st.cle], sc = scenes[st.scene], N = P.length;
  const sync = (msg) => {
    const fini = Z.n >= N;
    $("#gerd").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : question(P[Z.n])));
    $("#gerx").innerHTML = fini ? "" : ordre.filter((i) => i >= Z.n).map((i) => `<button type="button" class="ctl-btn ge-choix" data-r="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(P[i].mesure)}</button>`).join("");
    $("#gerf").innerHTML = fini && suite ? fiches(ty(suite)) : "";
    root.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => {
      const i = +b.dataset.r;
      if (i === Z.n) { Z.n++; Z.ko = new Set(); garder(st, { n: Z.n }); ctx.stop(); ctx.tween(sc, { n: Z.n }, 900); sync(Z.n >= N ? bien : "Oui."); if (Z.n >= N && apres) apres(); ctx.memoriser(); ctx.majNav(); }
      else { Z.ko.add(i); sync(typeof faux === "function" ? faux(P[i], P[Z.n]) : faux); }
      if (Z.n < N) suivantLibre("[data-r]"); else if (apres) suivantLibre("[data-m]"); else versSuivant();
    }));
  };
  sync(Z.n >= N ? bien : "");
  if (Z.n >= N && apres) apres();
}

const relier = (o) => ({ html: () => RELIER_HTML, init: (st) => monterRelier(st, o) });

/** un curseur à pousser jusqu'au bout, puis une question ; poser(v) donne la scène, dire(v) ce qu'on lit */
const REGLE_HTML = (nom, moins, plus) => ty(`<p class="ctl-note" id="gedit" aria-live="polite"></p><div class="ctl ge-regle"><button type="button" class="ge-pas" id="gemoins" aria-label="${moins}">−</button><label class="ge-cur"><span>${nom}</span><input type="range" id="gerj" min="0" max="24" step="1" value="0"></label><button type="button" class="ctl-btn ge-pas" id="geplus" aria-label="${plus}">+</button></div><div class="ctl ge-pile" id="gechx" role="group" aria-label="Ta réponse"></div><div class="ge-suite" id="gefin"></div>`);
const regler = ({ nom, moins, plus, scene, etat, dire, lire, question, OPT, bien, suite, apres }) => ({ html: () => REGLE_HTML(nom, moins, plus), init(st) {
  const sc = scenes[scene], r = $("#gerj"), G = S.geRg[st.cle], BUT = 24, juste = OPT.findIndex((x) => !x[1]);
  const poserA = (v) => { if (G.fini) return; const x = clamp(Math.round(v), 0, BUT); ctx.stop(); garder(st, etat(x / BUT)); Object.assign(sc.p, st.base); sc.render(); r.value = String(x); r.setAttribute("aria-valuetext", dire(x / BUT)); if (x >= BUT) { G.fini = true; if (apres) { garder(st, apres); ctx.tween(sc, apres, 700); } ctx.memoriser(); ctx.majNav(); } voir(); if (G.fini) suivantLibre("[data-q]"); };
  const voir = () => {
    r.disabled = G.fini; $("#gemoins").disabled = G.fini; $("#geplus").disabled = G.fini; r.closest(".ge-regle").hidden = G.fini;
    $("#gedit").innerHTML = ty(G.q ? `<b>${bien}</b>` : G.fini ? `${G.err ? `${G.err}<br>` : ""}${dire(1)}<br><b>${question}</b>` : dire(+r.value / BUT));
    $("#gechx").innerHTML = G.fini && !G.q ? OPT.map(([t], i) => `<button type="button" class="ctl-btn ge-choix" data-q="${i}"${G.ko.has(i) ? " disabled" : ""}>${ty(t)}</button>`).join("") : "";
    $("#gefin").innerHTML = G.q ? fiches(ty(suite)) : "";
    root.querySelectorAll("[data-q]").forEach((q) => q.addEventListener("click", () => { const i = +q.dataset.q;
      if (i === juste) { G.q = true; ctx.memoriser(); voir(); ctx.majNav(); versSuivant(); } else { G.ko.add(i); G.err = OPT[i][1]; voir(); suivantLibre("[data-q]"); } }));
  };
  // l'étape reprend la figure où l'élève l'a laissée
  ctx.stop(); Object.assign(sc.p, st.base); sc.render();
  r.addEventListener("input", () => poserA(+r.value));
  $("#gemoins").addEventListener("click", () => poserA(+r.value - 4)); $("#geplus").addEventListener("click", () => poserA(+r.value + 4));
  const v0 = G.fini ? BUT : Math.round(lire(st.base) * BUT); r.value = String(v0); r.setAttribute("aria-valuetext", dire(v0 / BUT)); voir();
} });
const CHAUD = [500, 740], tempA = (x) => CHAUD[0] + (CHAUD[1] - CHAUD[0]) * x;

const CTL = {
  chaine: { html: () => CHAINE_HTML, init: monterChaine },
  types: relier({ P: NOMS3, ordre: [2, 0, 1], question: (p) => `<b>La zone ${NOMS3.indexOf(p) + 1}</b>, ${p.cause}.`, faux: "Lis encore les deux mots de cette zone : lequel est haut, la pression ou la température ?", bien: "<b>Les trois zones ont leur nom.</b>",
    suite: "<p>Thermique : près d’un magma, on le verra bientôt. Dynamique : dans une plaque qui plonge. Il reste le troisième.</p>" }),
  synthese: relier({ P: SYNTHESE, ordre: [4, 1, 5, 0, 3, 2], question: (p) => `<b>Repère ${SYNTHESE.indexOf(p) + 1}</b> : ${p.cause}.`, faux: (p) => `Ce nom désigne ${p.cause}. Cherche encore.`, bien: "<b>Les six roches sont à leur place.</b>",
    suite: `<p>Tout part du mouvement des plaques. Un océan plonge : du magma, et des roches de haute pression. Deux continents se serrent : la croûte s’épaissit, se transforme, et parfois fond.</p>` }),
  chauffer: regler({ nom: "Température", moins: "Refroidir", plus: "Chauffer", scene: "profondeur", etat: (x) => ({ T: tempA(x) }), lire: (b) => (b.T - CHAUD[0]) / (CHAUD[1] - CHAUD[0]), apres: { z: 1 },
    dire: (x) => { const T = Math.round(tempA(x)); return `${fr(T, 0)} °C : ${T < fusionA(0.4) ? "à gauche de la courbe, tout est solide." : "à droite de la courbe."}`; }, question: "Dans quel état est ce gneiss, maintenant ?",
    OPT: [["Tout liquide", "Ses minéraux ne fondent pas tous à la même température. À 740 °C, certains tiennent encore."], ["En partie liquide", ""], ["Encore tout solide", "Le point a passé la courbe. Que se passe-t-il à partir d’elle ?"]],
    bien: "Oui : une partie a fondu, le reste est encore solide.", suite: "<p>Le quartz et les feldspaths fondent les premiers : le liquide est clair. Les minéraux sombres restent. C’est une <b>fusion partielle</b>.</p>" }),
  marcher: regler({ nom: "Vers le granite", moins: "S’éloigner", plus: "S’approcher", scene: "coupe", etat: (x) => ({ s: x }), lire: (b) => b.s || 0,
    dire: (x) => (x >= 1 ? "Tu touches le granite." : `Tu es à ${fr(distance(x))} km du granite.`), question: "En approchant, que deviennent les feuillets du schiste ?",
    OPT: [["Ils deviennent des lits clairs et sombres", "C’est le gneiss qui a des lits. Reviens en arrière, et regarde la roche de près."], ["Ils restent les mêmes jusqu’au bout", "Retourne tout près du granite, et regarde la roche de près."], ["Ils se tachent, puis disparaissent", ""]],
    bien: "Oui : des taches d’abord, puis la cornéenne, dure et sans feuillets.", suite: "<p>Un granite qui est monté dans d’autres roches s’appelle un [[granite-intrusif|granite intrusif]]. Les roches qu’il a traversées, ici les schistes, sont ses roches <b>encaissantes</b>.</p>" }),
  // six cartes, deux colonnes
  tri: { html: () => `<p class="ctl-note" id="gedit" aria-live="polite"></p><div class="ctl ge-deux" id="gechx" role="group" aria-label="Les deux granites"></div><div class="ge-suite" id="gefin"></div>`,
    init(st) {
      const Z = S.geTr, N = CARTES.length;
      const sync = (msg) => {
        const fini = Z.n >= N;
        $("#gedit").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : `<b>Carte ${Z.n + 1} sur ${N} : ${CARTES[Z.n][0]}.</b>`));
        $("#gechx").innerHTML = fini ? "" : COLONNES.map((t, i) => `<button type="button" class="ctl-btn ge-choix" data-t="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(t)}</button>`).join("");
        const p = ctx.rep("enigme");
        $("#gefin").innerHTML = fini ? fiches(ty(COLONNES.map((t, i) => `<p><b>${t}</b> : ${CARTES.filter((c) => c[1] === i).map((c) => c[0]).join(" ; ")}.</p>`).join("") + `<p>Voilà la réponse de l’énigme${p == null ? "" : p === 1 ? ", et ton pari était le bon" : ""}. Le premier magma est venu d’ailleurs. Le second a durci là où il est né. <b>Regarde le bord d’un granite : il dit d’où il vient.</b></p><p>Une question de 2025, en session normale (0,5 pt) :</p>${cite("« Citez deux différences entre : […] Le granite intrusif et le granite d’anatexie. »")}<p>Écris deux phrases sur une feuille. Dans chacune, un critère, et les deux granites.</p>${volet("Compare avec le corrigé", cite("« Accepter deux différences en tenant compte les critères suivants : l’origine du granite, la relation avec le métamorphisme, l’étendue géographique, les conditions de formation. »"))}`)) : "";
        root.querySelectorAll("[data-t]").forEach((b) => b.addEventListener("click", () => {
          const i = +b.dataset.t, c = CARTES[Z.n];
          if (i === c[1]) { Z.n++; Z.ko = new Set(); if (Z.n >= N) { garder(st, { r: 1 }); ctx.stop(); ctx.tween(scenes.coupe, { r: 1 }, 1200); } sync(`Oui. ${c[2]}`); ctx.memoriser(); ctx.majNav(); } else { Z.ko.add(i); sync(c[3]); }
          if (Z.n < N) suivantLibre("[data-t]"); else versSuivant();
        }));
      };
      sync("");
    } },
  // quatre nombres à lire et à écrire
  nombres: { html: () => ty(`<div id="gezone"><ul class="ge-lus" id="gelus"></ul><p class="ctl-note" id="gedit" aria-live="polite"></p><form class="ctl ge-form" id="geform" novalidate><button type="button" class="ctl-btn alt" id="gemontre" hidden disabled>Montre-moi</button><label for="genb" id="gelab"></label><input type="text" inputmode="decimal" autocomplete="off" id="genb" class="ge-nb"><span id="geu"></span><button type="submit" class="ctl-btn">Vérifier</button></form></div><div class="ge-suite" id="gefin"></div>`),
    init(st) {
      const G = S.geNb, N = LECTURES.length, sc = scenes[st.scene];
      const voir = () => {
        const fini = G.n >= N, L = LECTURES[G.n], b = $("#gemontre"), on = !fini && G.err >= 2; b.hidden = !on; b.disabled = !on; $("#geform").hidden = fini;
        $("#gelus").innerHTML = ty([`R₁ : 310 °C ; 0,2 GPa`, ...[0, 2].filter((i) => G.vals[i] != null).map((i) => `${i ? "R₃" : "R₂"} : ${fr(G.vals[i], 0)} °C${G.vals[i + 1] != null ? ` ; ${fr(G.vals[i + 1], 2)} GPa` : ""}`)].map((x) => `<li>${x}</li>`).join(""));
        $("#gedit").innerHTML = ty(G.dit); if (!fini) { $("#gelab").textContent = ty(L.q); $("#geu").textContent = L.u; }
        $("#gefin").innerHTML = fini ? ty(`<p>Le corrigé : R₂, 540 °C et 0,25 GPa ; R₃, 660 °C et 0,26 GPa. (0,25 pt par roche)</p><p>Au bac, l’écart permis est petit : « T: ± 10 °C ;P : ± 0.03 GPa ». Ici, on accepte le double pour la température. Sur ta feuille, prends une règle.</p>`) : "";
      };
      const passer = (v, dit) => { const L = LECTURES[G.n]; G.vals[G.n] = v; G.n++; G.err = 0; G.dit = dit; garder(st, { g: L.g, hp: L.k === "P" ? 1 : 0 }); Object.assign(sc.p, st.base); ctx.stop(); sc.render(); $("#genb").value = ""; voir(); ctx.memoriser(); ctx.majNav(); if (G.n >= N) versSuivant(); else $("#genb").focus({ preventScroll: true }); };
      $("#geform").addEventListener("submit", (e) => { e.preventDefault(); if (G.n >= N) return; const L = LECTURES[G.n];
        const t = $("#genb").value.replace(/[\s\u00a0\u202f]/g, "").replace(/°C|C|GPa/gi, "").replace(",", "."), x = /^\d*\.?\d+$/.test(t) ? Number(t) : NaN;
        if (Math.abs(x - L.v) <= L.tol + 1e-9) return passer(x, `Oui. Le corrigé lit ${fr(L.v, 2)} ${L.u}.`);
        G.err++;
        G.dit = Number.isNaN(x) ? "Écris un nombre, sans l’unité." : L.k === "T" ? (x < 5 ? "C’est une pression. La température se lit en haut." : "Pars du point, et monte tout droit jusqu’à l’axe du haut. Chaque trait compte 100 °C.") : x > 5 ? "La pression est en GPa : ici, elle est plus petite que 1." : "Pars du point, et va tout droit jusqu’à l’axe de gauche. Entre 0,2 et 0,4, le milieu est 0,3.";
        voir(); $("#genb").select(); $("#geform").scrollIntoView({ block: "center" }); });
      $("#gemontre").addEventListener("click", () => { const L = LECTURES[G.n]; if (L) passer(L.v, `Le corrigé lit ${fr(L.v, 2)} ${L.u}. Suis les tirets rouges.`); });
      voir();
    } },
  // le schéma se dessine sur une feuille, puis se compare
  feuille: { html: () => `<div class="ctl" id="geecrit"><button type="button" class="ctl-btn">J’ai dessiné mon schéma</button></div><div class="ge-suite" id="gefin"></div>`,
    init(st) {
      const montrer = () => { $("#geecrit").innerHTML = ""; $("#gefin").innerHTML = ty(`${liste(["une croûte continentale épaissie, avec les deux flèches qui la serrent", "en profondeur, du gneiss, puis de la migmatite", "le granite d’anatexie, au milieu des migmatites, sans bord net", "plus haut, le granite intrusif, au bord net", "autour de lui seulement, l’auréole de roches cuites", "un titre, et un nom au bout de chaque trait"])}<p>La scène montre un schéma possible, en bas. Les deux granites n’y ont pas de nom : le granite d’anatexie est dans la migmatite, au repère 5 ; le granite intrusif est au milieu de la cornéenne, au repère 6.</p>`); };
      if (S.geF.feuille) return montrer();
      $("#geecrit button").addEventListener("click", () => { S.geF.feuille = true; const p = { lieu: "bilan", n: 6, ti: "Un schéma possible" }; garder(st, p); ctx.stop(); Object.assign(scenes.coupe.p, st.base); scenes.coupe.render(); montrer(); ctx.memoriser(); ctx.majNav(); versSuivant(); });
    } },
};

// un nombre et son unité ne se séparent jamais en fin de ligne
const souder = (v) => (typeof v === "string" ? v.replace(/(\d) (°C|GPa|km)/g, "$1\u00a0$2") : Array.isArray(v) ? v.map(souder) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, souder(x)])) : v);
STEPS.forEach((s) => { for (const k of ["text", "pari", "verifie"]) if (s[k]) s[k] = souder(s[k]); });

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  // les gestes finis survivent à un rechargement, avec ce qu'ils ont laissé dans la scène
  etat: () => ({ ch: Object.fromEntries(Object.entries(S.geCh).map(([k, z]) => [k, z.pose])), li: Object.fromEntries(Object.entries(S.geLi).map(([k, z]) => [k, z.n])), rg: Object.fromEntries(Object.entries(S.geRg).map(([k, z]) => [k, [z.fini, z.q]])), tr: S.geTr.n, nb: S.geNb.vals, f: !!S.geF.feuille }),
  retablir(o) {
    neuf(); if (!o) return; const st = (k) => STEPS.find((x) => x.cle === k);
    for (const k in CHAINES) { const C = CHAINES[k], L = o.ch && o.ch[k], n = C.M.length; if (!Array.isArray(L) || !L.length || L.length > n || new Set(L).size < L.length || L.some((x, i) => (C.libre ? !(x >= 0 && x < n) : x !== i))) continue; S.geCh[k].pose = [...L]; if (C.P) garder(st(k), C.P[L.length - 1]); }
    for (const k in RELIERS) { const n = o.li && o.li[k]; if (Number.isInteger(n) && n > 0 && n <= RELIERS[k]) { S.geLi[k].n = n; garder(st(k), { n }); } }
    for (const k of REGLES) { const r = o.rg && o.rg[k]; if (r && r[0]) { S.geRg[k].fini = true; S.geRg[k].q = !!r[1]; garder(st(k), k === "franchir" ? { T: CHAUD[1], z: 1 } : { s: 1 }); } }
    if (Number.isInteger(o.tr) && o.tr > 0 && o.tr <= CARTES.length) { S.geTr.n = o.tr; if (o.tr === CARTES.length) garder(st("deux-granites"), { r: 1 }); }
    if (Array.isArray(o.nb) && o.nb.length && o.nb.length <= LECTURES.length && o.nb.every(Number.isFinite)) { S.geNb.vals = [...o.nb]; S.geNb.n = o.nb.length; { const L = LECTURES[o.nb.length - 1]; garder(st("bac25-lire"), { g: L.g, hp: L.k === "P" ? 1 : 0 }); } }
    if (o.f) { S.geF.feuille = true; garder(st("feuille"), { lieu: "bilan", n: 6, ti: "Un schéma possible" }); }
  },
  plain: (s) => s.replace(/→/g, ", donne ").replace(/−/g, "moins ").replace(/\bGPa\b/g, "gigapascals") };
});
}
