/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Des tonnes de poissons morts » : les eaux polluées et ce qui s'y accumule (SVT, 2ᵉ Bac, Sciences Physiques), format v3.
 * Plan d'auteur : docs/refonte/specs/eaux-polluees.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * docs/sujets/svt/matieres-organiques-pc.md et epreuve-2024-rattrapage-filiere-pc.md.
 *
 * Sept parties : l'énigme, un flacon et la rivière (la figure-clé, réglable), les stations, les engrais, ce qui s'accumule, le bac, le bilan.
 * Les scènes : eaux-scenes-{a,b,c}.js ; les nombres, le modèle de rivière et les tableaux des sujets : eaux-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./eaux-autrement";
import { outilsEaux, GOELAND, OUALIDIA, fbc, creux, rejetMax, fr, fr1, clamp } from "./eaux-outils";
import { scenesA } from "./eaux-scenes-a";
import { scenesB } from "./eaux-scenes-b";
import { scenesC } from "./eaux-scenes-c";

const FIN = [
  ["Trop de matière organique : le dioxygène manque.", "Des microbes l’oxydent, et ils respirent."],
  ["Trop d’engrais : des algues, puis moins de dioxygène.", "Au fond, les algues mortes sont décomposées."],
  ["Un toxique s’élimine très lentement : il s’accumule.", "Et il monte dans la chaîne alimentaire."],
  ["Une eau se juge à une norme, ligne par ligne.", "Mesure, norme, verdict."],
];
const COPIE = [["Décrire", "trois mesures, départ et arrivée", "0,5"], ["Déduire", "la qualité en S₁", "0,5"], ["Déduire", "la qualité en S₂", "0,5"], ["Expliquer", "la chaîne, de la cause à la mesure", "1"]];
const PAIRES = [
  { cause: "un champ trop fertilisé", mesure: "mettre moins d’engrais azotés" },
  { cause: "des maisons sans égout", mesure: "construire un réseau d’assainissement" },
  { cause: "un insecticide répandu chaque année", mesure: "libérer un prédateur de l’insecte" },
  { cause: "une usine qui rejette du cadmium", mesure: "traiter les rejets de l’usine" },
];
const ORDRE_PAIRES = [2, 0, 3, 1];

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

const O = outilsEaux(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O, { FIN, COPIE, PAIRES });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const ENONCES = {
  n18a: { t: "L’énoncé (2018 normale, exercice 3, question 1)", d: `<p>1. En exploitant les documents 1, 2 et 3 :<br>a- <b>Comparez</b> les valeurs des mesures réalisées dans les stations 2 et 3 aux valeurs de la station 1. <b>(1pt)</b></p>`, n: "Le document 2 est le tableau de la scène. Oued Za et ses affluents ; la station 1 est « considérée comme station de référence »." },
  n18s2: { t: "L’énoncé (2018 normale, exercice 3, question 1-b)", d: `<p>1. En exploitant les documents 1, 2 et 3 : […]<br>b- <b>Expliquez</b> les résultats enregistrés dans la station 2 en précisant son impact sur les eaux du fleuve Moulouya. <b>(1.5pt)</b></p><p>Document 1, une carte : l’oued Al-Kariyane et l’oued Et-tyour se rejoignent à la station 2. Leurs eaux arrivent ensuite dans l’oued Za, qui se jette dans la Moulouya.</p><p>Document 3 : « […] Le secteur industriel de Taourirt renferme 75 unités industrielles dont 67 sont des conserveries d’olives. Il génère 2321 m³/an de déchets qui sont déversés sans traitement préalable dans Oued Al-Kariyane. Les eaux usées de la ville de Taourirt sont déversées dans oued Et-tyuor, seuls 65% de ces eaux sont traitées au niveau de la station d’épuration depuis 2005, mais son efficacité et son rendement ont chuté du fait de la croissance du volume des rejets de l’industrie d’olives et des conserveries (poisson, olives, abricot…) »</p>`, n: "Le document 2 est le tableau de la scène. La carte du document 1 est résumée." },
  r22: { t: "L’énoncé (2022 rattrapage, exercice 3, question 1)", d: `<p>1. En vous basant sur les données du document 1,<br>a. <b>Décrivez</b> l’évolution de la DB05, de la DCO et d’O₂ dissout, puis <b>déduisez</b> la qualité de l’eau de ces deux stations. <b>(1.5pt)</b><br>b. <b>Expliquez</b> la différence de concentration en dioxygène dissout dans les deux stations. <b>(1pt)</b></p><p>Oued Boufekrane, mesures de 2015 (mg/L) :</p><ul><li>S₁, en amont de la décharge : DBO₅ 8 ; DCO 30 ; O₂ 4,5</li><li>S₂, en aval de la décharge : DBO₅ 300 ; DCO 900 ; O₂ 0,5</li></ul>`, n: "Les mesures sont résumées ; les questions sont recopiées telles quelles." },
  r25: { t: "L’item (2025 rattrapage, III-4)", d: `<p>L’eutrophisation résulte des évènements suivants :</p><p>1. Mort des êtres vivants ; 2. Diminution de la quantité de dioxygène dissoute dans l’eau profonde ; 3. Multiplication des algues en surface ; 4. Apport excessif en nitrates et en phosphates ; 5. Arrêt de la pénétration de la lumière et interruption de la photosynthèse et décomposition des algues mortes par les bactéries aérobies en profondeur.</p><p>L’ordre chronologique de ces évènements est : (quatre ordres sont proposés)</p>`, n: "" },
  n25: { t: "L’énoncé (2025 normale, exercice 3, question 1)", d: `<p>1. En <b>exploitant</b> les documents 1 et 2, <b>déterminer</b> la relation entre l’utilisation des engrais azotés dans la plaine de Triffa et son impact possible sur la santé. <b>(1.5 pt)</b></p><p>« Les agriculteurs dans cette plaine recourent à l’utilisation massive d’engrais azotés qui constituent une source de nitrates pour les plantes. »</p><p>Document 2 : « La méthémoglobinémie, est une maladie qui empêche le sang de transporter efficacement le dioxygène dans le corps. 97,3 % des cas atteints par cette maladie sont directement liés à une consommation des eaux de puits contaminée par les nitrates. 8,6 % des personnes atteintes sont décédées à cause de cette maladie. »</p>`, n: "Le document 1 est la figure de la scène. Le document 2 vient d’une étude faite en Allemagne sur 745 enfants atteints." },
  n25b: { t: "L’énoncé (2025 normale, exercice 3, question 2)", d: `<p>« Une étude publiée en 2019 a montré que 81% de la population de la commune de Madagh, située au centre de la plaine de Triffa, utilise les fosses septiques (un système souterrain de collecte des eaux usées) à cause de la faible couverture par le réseau d’assainissement qui sert à évacuer les eaux usées. »</p><p>« L’organisation mondiale de la santé recommande l’absence totale des coliformes et des streptocoques fécaux dans les eaux potables. »</p><p>2. <b>En exploitant</b> le document 3, <b>montrer</b> l’impact des fosses septiques sur la potabilité des eaux des six puits étudiés dans la plaine de Triffa. <b>(1pt)</b></p>`, n: "Le document 3 est une carte : la scène en fait un tableau." },
  n25c: { t: "L’énoncé (2025 normale, exercice 3, question 3)", d: `<p>3. En se basant sur les données du document 4 :<br><b>a. Comparer</b> les valeurs des paramètres mesurés à l’entrée et à la sortie de la STEP puis <b>déduire</b> l’importance du traitement des eaux usées par la STEP. <b>(1.5pt)</b><br><b>b. Montrer</b> que les eaux traitées par la STEP étudiée ne peuvent pas être réutilisées dans l’irrigation. <b>(0.5pt)</b></p>`, n: "STEP : station d’épuration des eaux usées." },
  n25d: { t: "L’énoncé (2025 normale, exercice 3, question 4)", d: `<p>4. En utilisant les données précédentes et vos connaissances, <b>proposer</b> une mesure pour préserver les eaux souterraines contre la pollution par les nitrates et une autre mesure pour préserver la qualité des eaux des puits avoisinants la commune de Madagh. <b>(0.5pt)</b></p>`, n: "" },
  n18b: { t: "L’énoncé (2018 normale, exercice 3, question 2)", d: `<p>« La zone industrielle de la ville de Zaio renferme une usine de sucrerie qui déverse ses rejets industriels, constitués principalement de matière organique et chimique, directement dans oued Sebra (affluent de Moulouya). Cet oued reçoit aussi les rejets domestiques de la ville de Zaio. En 2011 les rives de la Moulouya de la région ont jeté des tonnes de poissons morts. »</p><p>2. En exploitant les données des documents 4 et 5, <b>expliquez</b> la mort des poissons dans la Moulouya. <b>(1.75pt)</b></p>`, n: "Le document 5 est le tableau de la scène : S₁, S₂ et S₃ sont ses trois stations." },
  r23: { t: "L’énoncé (2023 rattrapage, exercice 3, question 4)", d: `<p>4. En vous basant sur le document 5 et vos connaissances, <b>montrer</b> l’intérêt de l’utilisation des bioplastiques comme alternative des plastiques pétrochimiques. Puis <b>proposer</b> deux autres solutions adéquates pour faire face au problème de la pollution par le plastique. <b>(2 pt)</b></p>`, n: "Le bioplastique est fait de matières organiques naturelles : maïs, pomme de terre, algues, banane." },
  r26b: { t: "L’énoncé (2026 rattrapage, exercice 3, question 2)", d: `<p>« La lagune d’Oualidia abrite une biodiversité importante et constitue une zone d’élevage des moules qui se nourrissent en filtrant de grandes quantités d’eau de mer. »</p><p>2. En exploitant le document 3, <b>calculer</b> le FBC du cadmium chez les moules, puis <b>expliquer</b> sa concentration mesurée dans les tissus des moules. <b>(1 pt)</b></p>`, n: "Le document 3 est le tableau de la scène." },
  r26d: { t: "L’énoncé (2026 rattrapage, exercice 3, question 4)", d: `<p>« Selon l’Arrêté ministériel n°1950-17, l’office national de sécurité sanitaire des produits alimentaires (ONSSA) a décidé que les moules provenant de zones où la concentration en cadmium est supérieure ou égale à 2 mg/Kg de tissus de moules ne doivent pas être récoltées en vue de la consommation humaine. »</p><p>4. En se basant sur la donnée 4 et sur ce qui précède, <b>montrer</b> l’importance de la décision prise par l’ONSSA d’interdire la récolte des moules, puis <b>justifier</b> pourquoi les moules de la station S2 ne doivent pas être consommées. <b>(1 pt)</b></p>`, n: "Le document 4, en bref : chez des souris qui reçoivent du cadmium, le cerveau pèse moins lourd, et les femelles ont environ 10 gamètes au lieu de 25." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail ea-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="ea-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="ea-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const volet = (t, d) => `<details class="detail"><summary>${t}</summary>${d}</details>`;
const liste = (L) => `<div class="pari-k">Compare avec ta feuille</div><ul class="ea-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour] ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est pas le suivant ;
   phrase : les maillons forment une phrase ; libre : positions acceptées selon ce qui est posé ; P : ce que la scène montre après chaque maillon. */
const CHAINES = {
  reference: { phrase: 1, M: ["La DBO₅ est bien plus forte à la station 2", "(881,6 mg/L)", "qu’à la station 1, la référence (1 mg/L)."], X: [["La DBO₅ est très forte à la station 2", "Forte par rapport à quoi ? Il faut un mot qui compare."], ["que le dioxygène (0,1 mg/L).", "Garde la même mesure, et change de station."]], ordre: [3, 2, 0, 4, 1],
    I: ["Commence par nommer la mesure et la station.", "Une valeur accompagne chaque comparaison : laquelle a la station 2 ?", "À quoi compares-tu la station 2 ?"],
    suite: `<p>Même geste pour les autres mesures. Matières en suspension et NH₄⁺ : plus élevés. Dioxygène : plus faible.</p><p>L’écart est très fort en station 2 (0,1 contre 8,46 pour le dioxygène). Il est faible en station 3 (7,13 contre 8,46).</p>Le corrigé (1 pt) :${cite("« Par rapport à la station 1 (référence), les résultats de mesure relevés au niveau des stations 2 et 3 sont plus élevés sauf le taux d’O₂ dissout dans l’eau qui est plus faible »")}` },
  chaine: { M: ["la décharge apporte de la matière organique", "les bactéries se multiplient", "les bactéries consomment plus de dioxygène", "le dioxygène dissous diminue en S₂"], X: [["la décharge absorbe le dioxygène de l’eau", "Une décharge ne respire pas. Qui respire ici ?"]], ordre: [2, 4, 0, 3, 1],
    I: ["Pars de ce qui arrive dans l’oued.", "Cette nourriture arrive : qui en profite d’abord ?", "Elles sont plus nombreuses. Que font-elles ensuite ?", "Finis par la mesure du document."], P: [{ r: 1 }],
    suite: `Le corrigé (1 pt) :${cite("« La station S2 est située en aval d’une décharge publique → les conditions sont favorables à une importante multiplication bactérienne → Augmentation de la consommation de dioxygène → diminution de sa concentration par rapport à la station S1. »")}<p>Il passe tout de suite aux bactéries. Notre premier maillon dit pourquoi elles se multiplient.</p>` },
  ordre: { numeros: 1, M: ["4. Apport excessif en nitrates et en phosphates", "3. Multiplication des algues en surface", "5. Arrêt de la pénétration de la lumière et interruption de la photosynthèse et décomposition des algues mortes par les bactéries aérobies en profondeur", "2. Diminution de la quantité de dioxygène dissoute dans l’eau profonde", "1. Mort des êtres vivants"], X: [], ordre: [4, 3, 1, 0, 2],
    I: ["Qu’est-ce qui arrive en premier dans le lac ?", "De quoi se nourrissent les algues ? C’est déjà là.", "Que se passe-t-il sous une couche d’algues ?", "Qui consomme le dioxygène au fond ? Et de quoi meurent les êtres vivants ?", "Il ne reste que la dernière conséquence."], P: [{ nut: 1 }, { alg: 1 }, { mort: 1 }, { jg: 1, fond: 0.08 }, { vie: 0 }],
    suite: `<p>C’est la réponse officielle : 4 → 3 → 5 → 2 → 1.</p><p>On appelle ce phénomène l’[[eutrophisation|eutrophisation]].</p>` },
  sahla: { M: ["les huileries rejettent des margines (périodes 1 et 3)", "les margines enrichissent l’eau en matière organique, azote et phosphates", "les algues et les bactéries se multiplient (périodes 2 et 4)", "le degré d’eutrophisation monte vers 5 UA"], X: [["les algues se multiplient (périodes 1 et 3)", "Lis la courbe : pendant ces périodes, elle reste près de 0,5."]], ordre: [4, 3, 1, 0, 2],
    I: ["Pars de ce que font les huileries.", "Que reçoit l’eau du barrage ?", "Qui se nourrit de tout cela ?", "Finis par ce que la courbe mesure."],
    suite: `Le corrigé (3 × 0,25 pt) :${cite("« Rejets des margines riches en matières organiques et en composés azotés et phosphatés par les huileries en amont du barrage Sahla durant les périodes 1 et 3 → Multiplication importante des algues et des bactéries dans les eaux du barrage durant les périodes 2 et 4 → augmentation du degré d’eutrophisation des eaux du barrage Sahla »")}<p>Le sujet ne parle pas de la chaleur de l’été : ne l’écris pas comme une donnée.</p>` },
  maladie: { M: ["des engrais azotés sont utilisés en grande quantité", "les nitrates dépassent 50 mg/L dans l’eau des puits", "des habitants boivent l’eau des puits", "la méthémoglobinémie devient possible"], X: [["les nitrates font pousser des algues dans les puits", "Ça, c’était le lac. Dans un puits, il n’y a pas de lumière pour les algues."]], ordre: [1, 3, 4, 0, 2],
    I: ["Pars du champ.", "Que montre le document 1 ?", "Comment ces nitrates entrent-ils dans le corps ?", "Finis par la santé."],
    suite: `Le corrigé, la mise en relation (0,75 pt) :${cite("« L’utilisation massive des engrais azotés dans l’agriculture → augmentation de la concentration des nitrates dans les eaux des puits (> 50mg/L) → consommation des eaux contaminées et atteinte possible par la Méthémoglobinémie. »")}Et sa ligne sur le document 2 (0,25 pt) :${cite("« La consommation des eaux de puits contenant les nitrates a causé la Méthémoglobinémie (97,3%) et a entrainé la mort de 8.6% des personnes atteintes »")}` },
  "bac-comparer": { phrase: 1, M: ["La DBO₅ baisse", "de 455 mg/L à l’entrée", "à 73 mg/L à la sortie,", "donc le traitement réduit la matière organique."], X: [["à 100 mg/L à la sortie,", "100, c’est la DCO. Garde la même ligne du tableau."], ["donc le traitement rend l’eau propre.", "Baisser n’est pas passer sous une norme. Dis seulement ce que la station fait."]], ordre: [4, 1, 5, 0, 3, 2],
    I: ["Commence par la mesure, et par ce qu’elle fait.", "D’où part-elle ?", "Où arrive-t-elle ?", "Après la comparaison, la déduction."],
    suite: `<p>Fais pareil pour la DCO et les deux bactéries : 0,25 pt par ligne. Puis la déduction du corrigé (0,5 pt) :</p>${cite("« Le traitement des eaux usées par la STEP permet la réduction des polluants organiques et des bactéries fécales »")}` },
  "retour-poissons": { M: ["par rapport à S₁, le dioxygène chute en S₂ (0) et en S₃ (1,2)", "la sucrerie et la ville de Zaio rejettent de la matière organique", "les microbes oxydent cette matière et consomment le dioxygène", "les poissons manquent de dioxygène et meurent"], X: [["un métal s’accumule dans les poissons", "Aucune mesure du document ne porte sur un métal."]], ordre: [3, 2, 4, 1, 0], libre: (pose) => (pose.length === 0 ? [0, 1] : pose.length === 1 ? [1 - pose[0]] : [pose.length]),
    I: ["Commence par ce que montre le tableau, ou par la source.", "Il te manque la comparaison, ou la source des rejets.", "Qui relie les rejets au dioxygène ?", "Finis par la réponse à la question."],
    suite: () => `<p>Les quatre parts du corrigé :</p>${cite("« Par rapport à la station S1, on note au niveau de S2 et S3 une diminution du taux d’O₂ dissout dans l’eau, et une augmentation du DBO5, et de la concentration de la matière en suspension, d’où la pollution des eaux au niveau de S2 et S3 » <b>(0,5)</b>", "« Le déversement des rejets industriels d’usine de sucrerie et les rejets domestiques de Zaio directement dans oued Sebra entraine la pollution de la Moulouya » <b>(0,5)</b>", "« La charge importante de la matière en suspension dans les eaux de la Moulouya entraine une activité intense des microorganismes qui oxydent la matière organique, ce qui explique l’augmentation de la DBO5 et la diminution du taux d’O₂ dissout dans l’eau » <b>(0,5)</b>", "« La diminution du taux d’oxygène dissout dans l’eau est la cause de la mort des poissons » <b>(0,25)</b>")}${pariPoissons()}` },
};
const RETOUR_PARI = ["Tu cherchais un poison. Le sujet cite des rejets chimiques, sans les mesurer.", "Tu voulais mesurer le dioxygène. C’est la mesure qui répond.", "Tu voulais mesurer la température. Le sujet ne la donne pas. Une eau chaude contient moins de dioxygène, mais pas zéro."];
const pariPoissons = () => { const r = ctx.rep("poissons"); return r == null ? "" : `<div class="pari-k">Ton pari du début</div><p>${RETOUR_PARI[r]}</p>`; };

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const neuf = () => {
  S.eaCh = {}; for (const k in CHAINES) S.eaCh[k] = { pose: [], ko: new Set() };
  S.eaRg = { err: 0, dit: "", fini: false }; S.eaLi = { n: 0, ko: new Set() }; S.eaNb = { err: 0, dit: "", fini: false }; S.eaF = {};
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Des tonnes de poissons morts", court: "Énigme" }, { name: "Un flacon et du sucre", court: "Flacon" }, { name: "Lire des stations", court: "Stations" }, { name: "Trop d’engrais", court: "Engrais" },
  { name: "Un lac, une moule, une anguille", court: "Lac" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.eaCh[k].pose.length >= CHAINES[k].M.length;
const RIVIERE = { ti: "Une rivière, de l’amont vers l’aval", su: "modèle simplifié, valeurs inventées" };
const LAC0 = { lieu: "lac", r: 0, nut: 0, alg: 0, mort: 0, fond: 1, vie: 1, cache: 0, jg: 0 };

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "poissons", beat: 0, scene: "carte", tag: "Moulouya, 2011", set: { lieu: "moulouya", r: 0, ti: "La Moulouya et son affluent", su: "" },
  text: ["En 2011, la Moulouya rejette des tonnes de poissons morts sur ses rives.", "En amont, un affluent reçoit les eaux d’une sucrerie et de la ville de Zaio.", { t: "Quelle mesure ferais-tu en premier dans cette eau ?", fort: true }],
  pari: { sansMarque: "la réponse se construit à l’étape « retour-poissons », 31 étapes plus loin", ...BET([
    ["Je cherche un poison", "Pari noté. Tu y reviens à la fin."],
    ["Je mesure le dioxygène de l’eau", "Pari noté. Tu y reviens à la fin."],
    ["Je mesure la température de l’eau", "Pari noté. Tu y reviens à la fin."]]) } },

/* ===== 1. un flacon et du sucre ===== */
{ cle: "flacon", beat: 1, scene: "flacons", set: { jeu: "sucre", t: 0, v: 0, ti: "Deux flacons d’eau de rivière", su: "fermés, dans le noir" },
  text: ["Deux flacons d’eau de rivière, fermés, dans le noir.", "Dans l’un, on ajoute un peu de sucre.", { t: "Cinq jours après, où reste-t-il le moins de dioxygène ?", fort: true }],
  pari: { reveal: [{ p: { t: 1 }, d: 3200 }], ...BET([
    ["Dans le flacon sans sucre", "Tu as peut-être pensé que le sucre nourrit la vie, donc l’oxygène. Il nourrit des microbes, et eux respirent."],
    ["Dans le flacon avec le sucre", "Oui : il y a plus à manger pour les microbes de l’eau, donc plus de respiration.", 1],
    ["Pareil : le sucre n’est pas vivant", "Le sucre ne respire pas, c’est vrai. Mais l’eau de rivière contient des microbes qui s’en nourrissent."]]) } },
{ cle: "qui", beat: 1, scene: "flacons", set: { jeu: "bouilli", ti: "Avec de l’eau bouillie", su: "" }, sujet: "qui consomme le dioxygène",
  text: ["On recommence avec de l’eau bouillie, puis refroidie et aérée.", "Cette fois, après cinq jours, le sucre ne change presque rien.", { t: "Qu’est-ce que l’ébullition a enlevé ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Les microbes, qui consommaient le dioxygène", true, "Oui : sans eux, le sucre reste là, et le dioxygène aussi."],
    ["Le sucre, qui absorbait le dioxygène", false, "Le sucre a été ajouté après : il est bien là. Ce sont les microbes qui manquent.", "À quel moment ajoute-t-on le sucre ?"],
    ["Le dioxygène, que l’eau avait dissous", false, "L’ébullition le chasse, mais on a aéré l’eau ensuite. Il est revenu.", "Que fait-on après avoir refroidi l’eau ?"]]) } },
{ cle: "dbo5", beat: 1, scene: "flacons", set: { jeu: "dbo", v: 0, ti: "Le même flacon, à cinq jours d’écart", su: "fermé, dans le noir" }, sujet: "calculer une DBO₅",
  text: ["Au début, le flacon contient 9 mg/L de dioxygène.", "Après cinq jours à l’obscurité, il en reste 3.", "La [[dbo5|DBO₅]] est la demande des microbes pendant ces cinq jours.", { t: "Combien vaut-elle ici ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { v: 1 }, d: 700 }], apres: { html: "Eau peu chargée : DBO₅ petite. Eau très chargée : DBO₅ grande. Elle peut dépasser 300 : une telle eau viderait le flacon. On la dilue donc, et on en tient compte dans le calcul." }, ...VF([
    ["6 mg/L", true, "Oui : la DBO₅ est ce qui a été consommé, 9 moins 3."],
    ["3 mg/L", false, "C’est ce qui reste. La DBO₅ compte ce que les microbes ont pris.", "Que veut dire le D de DBO₅ ?"],
    ["12 mg/L", false, "Tu as ajouté. Une consommation est une différence : ce qu’il y avait, moins ce qui reste.", "Combien de dioxygène a disparu ?"]]) } },
{ cle: "dco", beat: 1, scene: "barres", set: { jeu: "dco", hl: 0, ti: "Deux mesures de la même eau", su: "en aval d’une décharge" }, sujet: "distinguer DBO₅ et DCO",
  text: ["En aval d’une décharge, on lit : DBO₅ 300 et DCO 900 mg/L.", "La [[dco|DCO]] se mesure avec un produit chimique, sans microbes.", { t: "Pourquoi est-elle plus grande ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Les microbes n’oxydent qu’une partie de la matière", true, "Oui : le produit chimique oxyde aussi ce que les microbes laissent."],
    ["L’eau contient plus de dioxygène que de microbes", false, "Les deux nombres sont des demandes, pas des réserves.", "Que mesurent les deux nombres : ce qu’il y a, ou ce qu’il faut ?"],
    ["La mesure chimique dure plus longtemps que l’autre", false, "Elle est plus courte. C’est la quantité de matière oxydée qui change.", "Que peut oxyder le produit, que les microbes laissent ?"]]) } },
{ cle: "courant", beat: 1, scene: "riviere", set: { ...RIVIERE, rejet: 24, o2: 0, cr: 0, lim: 0 },
  text: ["Un tuyau verse des eaux sucrées dans une rivière.", "L’eau avance de 20 km par jour.", { t: "Où le dioxygène est-il le plus bas ?", fort: true }],
  pari: { reveal: [{ p: { o2: 1 }, d: 3000 }, { p: { cr: 1 }, d: 500 }], apres: { html: "Au bac, il n’y a que deux ou trois stations. La valeur la plus basse est souvent celle qui suit le rejet : personne n’a mesuré entre deux." }, ...BET([
    ["Juste à la sortie du tuyau", "C’est là qu’il y a le plus de sucre. Mais les microbes ont besoin de temps, et l’eau avance pendant qu’ils respirent."],
    ["Plus loin, en aval du tuyau", "Oui : pendant que les microbes consomment, l’eau avance. Le creux arrive plus loin.", 1],
    ["Partout pareil après le tuyau", "Il faudrait que rien ne se passe en route. Or les microbes consomment, et il leur faut du temps."]]) } },
{ cle: "remonte", beat: 1, scene: "riviere", set: { ...RIVIERE, rejet: 24, o2: 1, cr: 1, lim: 0 }, sujet: "la remontée du dioxygène",
  text: ["Après le creux, le dioxygène remonte.", "Personne n’a nettoyé la rivière.", { t: "Que s’est-il passé ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Il reste moins à oxyder, et l’air en redonne", true, "Oui : la demande baisse, et le dioxygène de l’air se dissout dans l’eau."],
    ["Les microbes ont fini par en fabriquer", false, "Ces microbes consomment du dioxygène, ils n’en produisent pas.", "D’où peut venir du dioxygène, au-dessus de l’eau ?"],
    ["La matière organique est tombée au fond", false, "Une partie se dépose, mais au fond elle demande encore du dioxygène.", "Qui a mangé le sucre en route ?"]]) } },
{ cle: "regler", beat: 1, scene: "riviere", tag: "pour aller plus loin", set: { ...RIVIERE, rejet: 4, o2: 1, cr: 1, lim: 1 }, ctl: "regler", need: () => S.eaRg.fini, needLabel: "Règle le rejet", sujet: "le rejet qu’une rivière supporte",
  text: ["Une rivière peut digérer un petit rejet.", "Règle le tuyau : garde le dioxygène à 5 mg/L ou plus, partout.", { t: "Quel est le plus gros rejet possible ?", fort: true }] },

/* ===== 2. lire des stations ===== */
{ cle: "reference", beat: 2, scene: "table", tag: "Sciences Physiques, 2018 normale", set: { T: "stations", hr: [], hl: 0 }, ctl: "chaine", need: chaineFaite("reference"), needLabel: "Construis la phrase", sujet: "comparer à la référence", html: () => enonce("n18a"),
  text: ["La question : « Comparez les valeurs des mesures réalisées dans les stations 2 et 3 aux valeurs de la station 1. »", "Commence par la DBO₅ de la station 2.", { t: "Construis la comparaison.", fort: true }] },
{ cle: "grille", beat: 2, scene: "table", tag: "Sciences Physiques, 2022 rattrapage", set: { T: "grille", hr: [2], hl: 0 }, sujet: "juger par une norme",
  text: ["Sur l’oued Boufekrane : S₁ avant une décharge, S₂ après.", "S₂ a 0,5 mg/L de dioxygène : moins de 1, donc <i>très mauvaise</i>.", "S₁ a 4,5 de dioxygène, 8 de DBO₅ et 30 de DCO.", { t: "Quelle est sa qualité ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 700 }], ...VF([
    ["Moyenne : ses trois mesures le disent", true, "Oui : 4,5 est entre 3 et 5 ; 8 entre 5 et 10 ; 30 entre 25 et 40."],
    ["Bonne : elle est avant la décharge", false, "Être en amont ne donne pas une note. Seules les mesures la donnent.", "Sur quelle ligne tombe 4,5 ?"],
    ["Mauvaise : sa DBO₅ dépasse la valeur 5", false, "Au-dessus de 5, on entre dans <i>moyenne</i>, jusqu’à 10.", "Quelles sont les deux bornes autour de 8 ?"]]) } },
{ cle: "chaine", beat: 2, scene: "carte", tag: "Sciences Physiques, 2022 rattrapage", set: { lieu: "decharge", r: 0, ti: "L’oued Boufekrane", su: "" }, ctl: "chaine", need: chaineFaite("chaine"), needLabel: "Pose les maillons", sujet: "expliquer par une chaîne",
  text: ["« Expliquez la différence de concentration en dioxygène dissout dans les deux stations. »", { t: "Pose les maillons, de la cause à la mesure.", fort: true }] },
{ cle: "bac-copie", beat: 2, scene: "bac", tag: "Sciences Physiques, 2022 rattrapage", set: { jeu: "copie", n: 0, ti: "La question 1 sur la copie", su: "2,5 points" }, ctl: "lignes", html: () => enonce("r22"),
  text: ["La question 1 en entier, comme on l’écrit sur une copie.", { t: "Avant chaque ligne, devine : va-t-elle <i>décrire</i>, <i>déduire</i> ou <i>expliquer</i> ?", fort: true }],
  deriv: [
    { tex: "", alt: "Trois verbes dans la question, donc trois sortes de lignes.", h: "Trois verbes dans la question, donc trois sortes de lignes.", r: "Souligne-les avant d’écrire." },
    { tex: "", alt: "description", h: "« Lorsqu’on passe de la station S1 à la station S2, on note une augmentation importante de la DBO5, (de 8 mg/L à 300 mg/L), de la DCO (de 30mg/L à 900 mg/L) et une diminution de la quantité d’O₂ dissout, (de 4,5mg/L à 0,5 mg/L) »", r: "Décrire : chaque mesure, du départ à l’arrivée. 0,5 pt.", p: { n: 1 } },
    { tex: "", alt: "qualité de S1", h: "« Pour la station S1 : Les teneurs analysées des paramètres (DBO5, DCO, dioxygène dissout) montrent que la qualité des eaux est moyenne »", r: "Déduire : le verdict de la grille. 0,5 pt.", p: { n: 2 } },
    { tex: "", alt: "qualité de S2", h: "« Pour la station S2 […] montrent que la qualité des eaux est très mauvaise »", r: "Déduire, pour l’autre station. 0,5 pt.", p: { n: 3 } },
    { tex: "", alt: "la chaîne", h: "« La station S2 est située en aval d’une décharge publique → les conditions sont favorables à une importante multiplication bactérienne → Augmentation de la consommation de dioxygène → diminution de sa concentration par rapport à la station S1. »", r: "Expliquer : la chaîne, de la cause à la mesure. 1 pt.", p: { n: 4 } },
  ] },
{ cle: "claire", beat: 2, scene: "carte", set: { lieu: "verre", r: 0, ti: "L’eau d’un puits", su: "" }, sujet: "la potabilité",
  text: ["L’eau d’un puits est limpide et sans odeur.", { t: "Que peux-tu dire de cette eau ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1400 }], apres: { html: "L’analyse : 20 [[coliformes|bactéries fécales]] dans 100 mL. La norme du sujet 2025 en demande zéro : cette eau n’est pas potable. <i>Très peu</i> ne suffit pas." }, ...BET([
    ["On peut la boire : une pollution se verrait, ou elle sentirait", "Une bactérie ne se voit pas dans un verre. Regarde l’analyse."],
    ["On ne sait pas encore si on peut la boire : il faut une analyse", "Oui : on juge une eau par une mesure et une norme.", 1],
    ["On ne peut pas la boire : l’eau d’un puits est toujours polluée", "Certains puits sont bons. Tu en verras deux au bac 2025."]]) } },
{ cle: "habitants", beat: 2, scene: "carte", set: { lieu: "vase", r: 0, ti: "Une rivière, lundi", su: "" }, sujet: "l’indice biotique",
  text: ["Lundi, l’eau d’une rivière est bien oxygénée.", "Au fond, les animaux qui ont besoin de beaucoup de dioxygène ont disparu.", { t: "Que conclus-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 700 }], apres: { html: "Pour l’eau, on compte les animaux de la vase : IB. Pour un sol, on fait pareil : [[ibqs|IBQS]]. L’IBQS est tombé en 2025, au rattrapage." }, ...VF([
    ["L’eau a manqué de dioxygène avant lundi", true, "Oui : les animaux gardent la trace du passé. C’est l’idée de l’[[ib|indice biotique]]."],
    ["L’eau est bonne, et la mesure de lundi le prouve", false, "Elle le prouve pour lundi. Avant, la vase a vécu autre chose.", "Pourquoi ces animaux seraient-ils partis ?"],
    ["La mesure de lundi est fausse, et il faut la refaire", false, "Les deux peuvent être vraies : elles ne parlent pas du même moment.", "Un rejet peut-il s’arrêter ?"]]) } },

/* ===== 3. trop d'engrais ===== */
{ cle: "algues", beat: 3, scene: "carte", set: { ...LAC0, nut: 1, alg: 1, cache: 1, ti: "Un lac, en coupe", su: "" },
  text: ["Des engrais arrivent dans un lac.", "En surface, les algues se multiplient, et elles produisent du dioxygène.", { t: "Que devient le dioxygène au fond du lac, à la fin de l’été ?", fort: true }],
  pari: { reveal: [{ p: { cache: 0, vie: 1, jg: 1 }, d: 700 }, { p: { mort: 1 }, d: 1800 }, { p: { fond: 0.12 }, d: 1500 }], apres: { html: "Et en surface, les algues font de l’ombre : plus bas, les plantes ne reçoivent plus de lumière." }, ...BET([
    ["Il augmente, grâce aux algues", "Le jour et en surface, oui. Mais ces algues meurent, tombent au fond, et des microbes les décomposent."],
    ["Il diminue, malgré les algues", "Oui : mortes, elles deviennent de la matière organique. Au fond, des microbes la décomposent en respirant.", 1],
    ["Il ne change pas : le fond est trop loin", "Les algues mortes tombent. Le fond reçoit tout ce que la surface a produit."]]) } },
{ cle: "ordre", beat: 3, scene: "carte", tag: "Sciences Physiques, 2025 rattrapage", set: { ...LAC0, ti: "Le même lac, depuis le début", su: "" }, d: 1, ctl: "chaine", need: chaineFaite("ordre"), needLabel: "Range les évènements", sujet: "l’eutrophisation dans l’ordre",
  text: ["Le bac te donne cinq évènements, mêlés et numérotés.", { t: "Range-les, de la cause à la conséquence.", fort: true }] },
{ cle: "rappel", beat: 3, scene: "carte", set: { ...LAC0, lieu: "laiterie", ti: "Une petite rivière", su: "" }, sujet: "une eau trop chargée",
  text: ["Pause. Sans regarder en arrière.", "Une laiterie verse du lait dans une petite rivière.", { t: "Que mesures-tu quelques kilomètres plus bas ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["Moins de dioxygène : des microbes oxydent le lait", true, "Oui : sucre, lait ou algues mortes, c’est la même histoire."],
    ["Rien de spécial : le lait est un produit naturel", false, "Naturel ne veut pas dire sans effet. Trop de matière organique vide l’eau de son dioxygène.", "De quoi se nourrissent les microbes de la rivière ?"],
    ["Plus de dioxygène : les microbes sont bien nourris", false, "Bien nourris, ils respirent davantage : ils en consomment plus.", "Un microbe qui respire prend-il ou donne-t-il du dioxygène ?"]]) } },
{ cle: "sahla", beat: 3, scene: "courbe", tag: "Sciences Physiques, 2024 rattrapage", set: { jeu: "sahla", ti: "Le barrage Sahla, près de Taounate", su: "novembre 1996 à octobre 1998" }, ctl: "chaine", need: chaineFaite("sahla"), needLabel: "Pose les maillons", sujet: "expliquer un décalage",
  text: ["Les huileries versent leurs [[margines|margines]] pendant les périodes 1 et 3.", "Le barrage s’eutrophise pendant les périodes 2 et 4.", { t: "Explique ce retard, maillon par maillon.", fort: true }],
  html: () => ty(volet("D’abord, décrire la courbe : le corrigé", `${cite("« Le degré d’eutrophisation varie d’une façon périodique »", "« Durant les périodes 1 et 3, le degré d’eutrophisation est faible et proche de 0.5UA »", "« Durant les périodes 2 et 4, le degré d’eutrophisation augmente pour atteindre des valeurs maximales proches de 5UA puis diminue vers la fin de la période »")}<p>0,25 pt par ligne.</p>`)) },
{ cle: "cout", beat: 3, scene: "barres", tag: "Sciences Physiques, 2024 rattrapage", set: { jeu: "reactifs", hl: 0, ti: "La station M’kansa, sur le Sebou", su: "les réactifs mis dans l’eau" }, sujet: "l’impact économique",
  text: ["Autre lieu : la station M’kansa rend potable l’eau de l’oued Sebou.", "Quand les huileries travaillent, la chaux passe de 10 à 90 mg/L, et le mètre cube de 0,87 à 5,12 dirhams.", { t: "Quelle chaîne écris-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,75 pt) :${cite("« Rejets des margines riches en matières organiques et en composés azotés et phosphatés dans l’Oued Sbou → Pollution importante des eaux de l’Oued → Augmentation de la quantité des réactifs de traitement utilisés → Augmentation du coût de traitement des eaux par la station M’kansa durant la période d’activité des huileries. »")}` }, ...VF([
    ["margines rejetées → eau plus polluée → plus de réactifs → coût plus élevé", true, "Oui : c’est la chaîne du corrigé. L’économie est au bout."],
    ["margines rejetées → huileries plus actives → coût plus élevé pour la ville", false, "Les deux bouts sont là. Il manque ce que fait la station.", "Que montrent les barres du document ?"],
    ["margines rejetées → eau plus polluée → poissons morts → coût plus élevé", false, "Le document parle de réactifs, pas de poissons. Reste dans ses données.", "Que met la station dans l’eau ?"]]) } },
{ cle: "nappe", beat: 3, scene: "carte", set: { lieu: "nappe", r: 0, ti: "Un champ et un puits, en coupe", su: "" }, sujet: "la pollution de la nappe",
  text: ["Un agriculteur met plus d’engrais que ses plantes n’en prennent.", "Son puits est à cent mètres, loin de toute rivière.", { t: "Comment les nitrates y arrivent-ils ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1200 }], apres: { html: "Le fumier aussi : dans le sol, l’ammoniac devient nitrate, puis l’eau de pluie l’emporte vers la [[nappe|nappe]]. C’est la chaîne du corrigé 2017 (1,25 pt)." }, ...VF([
    ["L’eau les dissout, puis s’infiltre jusqu’à la nappe", true, "Oui : pluie ou irrigation, l’eau descend et emporte les nitrates."],
    ["Ils n’y arrivent pas : le sol les retient tous", false, "Le sol retient bien certaines substances, mais les nitrates sont très solubles : ils suivent l’eau.", "Que devient du sel dans l’eau ?"],
    ["Le vent les pousse, puis ils tombent dans le puits", false, "Un puits couvert en contient aussi. Le chemin est sous tes pieds.", "D’où vient l’eau d’un puits ?"]]) } },
{ cle: "sante", beat: 3, scene: "barres", tag: "Sciences Physiques, 2025 normale", set: { jeu: "puits", hl: 0, ti: "Six puits de la plaine de Triffa", su: "document 1 du sujet" }, sujet: "de l’engrais à la santé", html: () => enonce("n25"),
  text: ["Au bac, on te demande de relier les engrais azotés à la santé. Le document 1 vient d’abord.", "Le seuil tolérable est 50 mg/L. Lis chaque barre.", { t: "Quelle conclusion tires-tu du document 1 ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 700 }], ...VF([
    ["Quatre puits sur six sont pollués, car ils dépassent 50 mg/L", true, "Oui : P1 (40) et P6 (45) sont dessous. P2 à P5 vont de 90 à 140, d’après le corrigé."],
    ["Les six puits sont pollués, car tous contiennent des nitrates", false, "En contenir ne suffit pas : c’est le seuil qui juge. P1 et P6 sont dessous.", "Combien de barres passent la ligne des 50 ?"],
    ["Les six puits sont pollués, car leur moyenne dépasse 50 mg/L", false, "La moyenne dépasse bien 50. Mais on ne boit pas une moyenne : chaque puits se compare au seuil.", "Que vaut P1, tout seul ?"]]) } },
{ cle: "maladie", beat: 3, scene: "barres", tag: "Sciences Physiques, 2025 normale", set: { jeu: "puits", hl: 1, ti: "Six puits de la plaine de Triffa", su: "document 1 du sujet" }, ctl: "chaine", need: chaineFaite("maladie"), needLabel: "Pose les maillons", sujet: "de l’engrais à la maladie",
  text: ["Le document 2 : 97,3 % des cas étudiés de [[methemoglobinemie|méthémoglobinémie]] viennent d’une eau de puits riche en nitrates.", "C’est une maladie du sang.", { t: "Construis la mise en relation, du champ à la maladie.", fort: true }] },

/* ===== 4. ce qui s'accumule ===== */
{ cle: "grebes", beat: 4, scene: "chaine", tag: "Clear Lake, Californie", set: { v: 0, acc: 0, ti: "Trois maillons du lac", su: "" },
  text: ["On traite un lac contre des moucherons, avec un pesticide très dilué.", "Dans le plancton, on en trouve 5 mg par kg.", { t: "Que trouve-t-on dans la graisse des grèbes, des oiseaux qui mangent les poissons du lac ?", fort: true }],
  pari: { reveal: [{ p: { v: 1 }, d: 900 }], ...BET([
    ["Presque rien : le produit s’est dilué en route", "Dilué dans l’eau, oui. Dans les oiseaux, on a mesuré 1600 mg par kg. L’étape suivante cherche pourquoi."],
    ["À peu près autant que dans le plancton : 5 mg par kg", "On a mesuré 1600 mg par kg : trois cents fois plus. L’étape suivante cherche pourquoi."],
    ["Beaucoup plus : des centaines de fois le plancton", "Oui : 1600 mg par kg ont été mesurés dans leur graisse.", 1]]) } },
{ cle: "monte", beat: 4, scene: "chaine", set: { v: 1, acc: 0, ti: "Trois maillons du lac", su: "" }, sujet: "la bioamplification",
  text: ["Dans le plancton : 5 mg par kg. Dans la graisse des grèbes : 1600.", "Personne n’a donné de pesticide aux oiseaux.", { t: "D’où vient l’écart ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { acc: 1 }, d: 2600 }], apres: { html: `<p>Même montée au bac, en 2023 : du plastique dans une chaîne alimentaire (en ppm).</p><table class="ea-tab"><tbody>${GOELAND.map(([n, v]) => `<tr><td>${n}</td><td>${fr(v, 4)}</td></tr>`).join("")}</tbody></table><p>Le corrigé attend <i>bioamplification</i>, et accepte <i>bioaccumulation</i>.</p>` }, ...VF([
    ["Le pesticide avalé reste, repas après repas", true, "Oui : il s’élimine très lentement. Dans un organisme : [[bioaccumulation|bioaccumulation]]. D’un maillon à l’autre : [[bioamplification|bioamplification]]."],
    ["L’animal en fabrique lui-même en grandissant", false, "Aucun animal n’en fabrique. Tout vient de ce qu’il avale.", "Que mange un poisson, chaque jour ?"],
    ["Le pesticide du lac se renforce avec le temps", false, "Dans l’eau, il reste dilué. C’est dans les corps qu’il se concentre.", "Où a-t-on mesuré 1600 : dans l’eau, ou dans l’oiseau ?"]]) } },
{ cle: "moule", beat: 4, scene: "table", tag: "Sciences Physiques, 2019 normale", set: { T: "anza", hr: [], hl: 0 }, sujet: "l’eau et le mollusque",
  text: ["Plage d’Anza, automne 2010. Dans l’eau : 0,32 ng/L de pesticide. Dans un mollusque : 985 ng/kg, environ 3 000 fois plus.", "Il se nourrit en filtrant l’eau de mer.", { t: "Pourquoi cet écart ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `<p>La question demande les deux saisons : l’été aussi, 0,80 et 1920. L’explication du corrigé (0,5 pt) :</p>${cite("« Le mollusque bivalve se nourrit par filtration des eaux de mer ce qui entraine l’accumulation des pesticides dans ses tissus (bioaccumulation). »")}<p>Et 985 divisé par 0,32 : ce rapport porte un nom. Tu le retrouveras.</p>` }, ...VF([
    ["Litre après litre, le pesticide reste dans son corps", true, "Oui : l’eau filtrée ressort, et le pesticide s’accumule dans ses tissus."],
    ["Il vit là où l’eau de mer est la plus polluée", false, "L’eau et l’animal viennent de la même plage. L’écart est entre les deux.", "Où a-t-on prélevé l’eau ?"],
    ["L’écart vient des unités : l’une par litre, l’autre par kg", false, "Un litre d’eau de mer pèse environ un kilogramme. L’écart est bien réel.", "Combien pèse un litre d’eau ?"]]) } },
{ cle: "hypothese", beat: 4, scene: "table", tag: "Sciences Physiques, 2016 normale", set: { T: "anguille", hr: [0, 1, 2], hl: 0 }, sujet: "vérifier une hypothèse",
  text: ["Dans le Sebou, l’anguille se fait rare. Hypothèse 1 : les barrages. Hypothèse 2 : la pollution par les usines.", "Le sujet donne trois [[metaux-lourds|métaux]] mesurés dans l’anguille. Il dit qu’ils viennent tous des usines.", { t: "Quelle hypothèse est vérifiée ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 700 }], apres: { html: `<p>Le corrigé : « L’hypothèse vérifiée est la deuxième hypothèse » (0,25 pt), avec sa raison (0,75 pt).</p><p>Ces données soutiennent l’hypothèse 2. Elles ne prouvent pas que les barrages n’ont aucun effet.</p>` }, ...VF([
    ["L’hypothèse 2 : ces métaux d’usine dépassent les normes", true, "Oui : mercure 0,58 pour 0,5 ; plomb 0,51 pour 0,4 ; cadmium 0,16 pour 0,1."],
    ["L’hypothèse 1 : les barrages empêchent de migrer", false, "C’est possible, et la carte du sujet montre des barrages. Mais aucune mesure du sujet ne teste leur effet.", "Quelle hypothèse a des mesures pour elle ?"],
    ["Aucune : dépasser une norme ne veut rien dire", false, "La norme dit ce qui est normal dans l’anguille. La dépasser est une donnée.", "Compare chaque métal à sa norme."]]) } },
{ cle: "cochenille", beat: 4, scene: "courbe", tag: "Sciences Physiques, 2019 normale", set: { jeu: "cochenilles", ti: "Un insecte qui détruit les orangers", su: "valeurs lues sur le document 4" }, sujet: "un pesticide qui n’agit plus",
  text: ["Période 1 : le DDT fait chuter les cochenilles plus vite que leur prédateur.", "Période 2 : on continue le DDT, et elles redeviennent nombreuses.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `<p>Avec le prédateur, la [[lutte-biologique|lutte biologique]], elles restent rares. Question 4 : « déduisez la méthode adéquate au traitement des orangers et à la préservation des écosystèmes de la baie d’Agadir. » Le corrigé (1 pt) :</p>${cite("« la lutte biologique qui permet la continuité de l’élimination des cochenilles sans polluer l’environnement. »")}<p>Une [[alternative|alternative]] se défend avec deux raisons : elle marche, et elle ne pollue pas.</p>` }, ...VF([
    ["Les cochenilles résistantes survivent et se multiplient", true, "Oui : le corrigé attend le mot <i>résistance</i> (0,5 pt)."],
    ["Les cochenilles se sont habituées, une par une, au DDT", false, "Aucune n’apprend à résister. Quelques-unes résistaient déjà, et elles seules ont eu des petits.", "Qui survit au traitement ?"],
    ["Le DDT perd sa force, et n’agit plus sur les insectes", false, "Le produit est le même. Ce sont les cochenilles qui ont changé.", "Qu’est-ce qui a changé : le produit, ou l’insecte ?"]]) } },

/* ===== 5. au bac ===== */
{ cle: "bac-puits", beat: 5, scene: "table", tag: "Sciences Physiques, 2025 normale", set: { T: "bact", hr: [1, 2, 3, 4], hl: 0 }, sujet: "montrer un impact", html: () => enonce("n25b"),
  text: ["« Montrer l’impact des fosses septiques sur la potabilité des eaux des six puits […] » (1 pt)", "La norme du sujet : zéro bactérie fécale.", { t: "Quelle phrase finit ta réponse ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 700 }], apres: { html: `<p>Les quatre lignes du corrigé, 0,25 pt chacune :</p>${cite("« Les eaux des puits P2, P3, P4 et P5 présentent des concentrations de coliformes et de streptocoques fécaux allant de 1 à 2000 bactéries/100mL »", "« Les eaux des puits P1 et P6 ne contiennent pas de coliformes et de streptocoques fécaux »", "« L’utilisation des fosses septiques entraine la pollution des eaux de puits avoisinants par infiltration des eaux chargées par les coliformes et les streptocoques fécaux »", "« Donc les eaux des puits P2, P3, P4 et P5 qui contiennent des coliformes et des streptocoques fécaux sont non potables selon la recommandation de l’organisation mondiale de la santé et les eaux des puits P1 et P6 (ne contiennent pas de bactéries) sont potables »")}<p>N’oublie pas P1 et P6 : le corrigé en parle aussi.</p>` }, ...VF([
    ["P2 à P5 dépassent la norme, zéro bactérie : eau non potable, à cause des fosses", true, "Oui : la norme, le verdict, la cause."],
    ["P2 à P5 contiennent bien plus de bactéries que P1 et P6, à cause des fosses", false, "La comparaison est juste. Il manque la norme, et le mot <i>potable</i>.", "Quel mot de la question n’apparaît pas ?"],
    ["Les six puits dépassent la norme, zéro bactérie : eau non potable, à cause des fosses", false, "P1 et P6 ont zéro bactérie : ils respectent cette norme.", "Regarde P1 et P6."]]) } },
{ cle: "bac-comparer", beat: 5, scene: "table", tag: "Sciences Physiques, 2025 normale", set: { T: "step", hr: [], hl: 0 }, ctl: "chaine", need: chaineFaite("bac-comparer"), needLabel: "Construis la phrase", sujet: "comparer, puis déduire", html: () => enonce("n25c"),
  text: ["Question 3-a, deux verbes : comparer l’entrée et la sortie de la [[station-epuration|STEP]], puis déduire l’importance du traitement. (1,5 pt)", "Commence par la DBO₅.", { t: "Construis la comparaison, puis la déduction.", fort: true }] },
{ cle: "bac-irrigation", beat: 5, scene: "table", tag: "Sciences Physiques, 2025 normale", set: { T: "stepn", hr: [0, 1, 2], hl: 0 }, sujet: "juger ligne par ligne",
  text: ["« Montrer que les eaux traitées par la STEP étudiée ne peuvent pas être réutilisées dans l’irrigation. » (0,5 pt)", "Le tableau donne quatre mesures à la sortie, et quatre normes.", { t: "Lesquelles cites-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 700 }], apres: { html: `Le corrigé (0,5 pt) :${cite("« Les valeurs de la DBO5, de la DCO et la concentration des coliformes fécaux dans l’eau à la sortie de la STEP sont supérieures aux normes marocaines d’irrigation »")}` }, ...VF([
    ["La DBO₅, la DCO et les coliformes", true, "Oui : ces trois-là dépassent. Les streptocoques sont à 10³, et la norme est ≤ 10³."],
    ["Les quatre mesures du tableau", false, "Relis les streptocoques : 10³ pour une norme ≤ 10³. Ils sont à la norme.", "Que veut dire le signe ≤ ?"],
    ["Seulement les deux sortes de bactéries", false, "73 pour une norme de 10, 100 pour 40 : la matière organique dépasse aussi.", "Compare aussi les deux premières lignes."]]) } },
{ cle: "bac-mesures", beat: 5, scene: "bac", tag: "Sciences Physiques, 2025 normale", set: { jeu: "relier", n: 0, ti: "À chaque cause sa mesure", su: "" }, ctl: "relier", need: () => S.eaLi.n >= PAIRES.length, needLabel: "Relie les quatre causes", sujet: "à chaque cause sa mesure", html: () => enonce("n25d"),
  text: ["La question 4 demande de proposer des mesures. (0,5 pt)", "Une bonne mesure répond à une cause.", { t: "Donne à chaque cause sa mesure.", fort: true }] },
{ cle: "retour-poissons", beat: 5, scene: "table", tag: "Sciences Physiques, 2018 normale", set: { T: "poissons", hr: [], hl: 0 }, ctl: "chaine", need: chaineFaite("retour-poissons"), needLabel: "Construis la réponse", sujet: "expliquer la mort des poissons", html: () => enonce("n18b"),
  text: ["Te revoilà au bord de la Moulouya. « […] expliquez la mort des poissons dans la Moulouya. » (1,75 pt)", "Le tableau a une référence, S₁.", { t: "Construis la réponse, du tableau à la mort des poissons.", fort: true }] },
{ cle: "bioplastique", beat: 5, scene: "table", tag: "Sciences Physiques, 2023 rattrapage", set: { T: "bio", hr: [], hl: 0 }, ctl: "feuille", need: () => !!S.eaF.bioplastique, needLabel: "Écris d’abord", sujet: "défendre une alternative", html: () => enonce("r23"),
  text: ["On te demande l’intérêt du bioplastique, puis deux autres solutions. (2 pts)", { t: "Écris ta réponse sur une feuille : une différence par ligne du tableau.", fort: true }] },
{ cle: "seul-fbc", beat: 5, scene: "table", tag: "Sciences Physiques, 2026 rattrapage", set: { T: "fbc", hr: [], hl: 0 }, ctl: "nombre", need: () => S.eaNb.fini, needLabel: "Calcule d’abord", sujet: "le facteur de bioconcentration", html: () => enonce("r26b"),
  text: ["Le [[fbc|FBC]] : la concentration dans les moules, divisée par la concentration dans l’eau.", { t: "Calcule le FBC du cadmium.", fort: true }] },
{ cle: "seul-decision", beat: 5, scene: "table", tag: "Sciences Physiques, 2026 rattrapage", set: { T: "jorf", hr: [1], hl: 0 }, sujet: "justifier par une norme", html: () => enonce("r26d"),
  text: ["S₂ est juste en face d’un complexe industriel. D’après le sujet, la récolte est interdite à partir de 2 mg/kg.", "Pourquoi cette décision est-elle importante, et pourquoi ne pas manger les moules de S₂ ? Écris ta réponse sur une feuille.", { t: "Laquelle est complète ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 700 }], apres: { html: "Corrigé officiel introuvable : c’est la réponse de la leçon, à titre indicatif." }, ...VF([
    ["S₂ dépasse 2 toute l’année, et le cadmium nuit à la santé", true, "Oui : la mesure, la norme, et la raison de la norme. Le document 4 porte sur des souris : dis-le."],
    ["S₂ dépasse 2 toute l’année, et la récolte y est interdite", false, "C’est juste, et c’est la moitié. Il manque pourquoi on interdit : l’effet sur la santé.", "La question a deux parties. À laquelle réponds-tu ?"],
    ["S₂ est près d’une usine, et une usine pollue les moules", false, "L’usine est une cause possible. Ce qui interdit, c’est la mesure face à la limite.", "Quelle valeur compares-tu à 2 ?"]]) } },
{ cle: "bac-redige", beat: 5, scene: "table", cadreToile: [20, 135, 960, 510], tag: "Sciences Physiques, 2018 normale", set: { T: "stations", hr: [], hl: 0, nu: 1 }, sujet: "expliquer les mesures de la station 2", html: () => enonce("n18s2", true),
  text: ["Tu as comparé ces trois stations. Reste à dire d’où vient l’écart, et où va cette eau.", { t: "Rédige l’explication, de la source jusqu’à la Moulouya.", fort: true }],
  redige: { sur: 1.5, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Commence par la carte : quels oueds arrivent à la station 2, et que porte chacun ?", "Passe ensuite au tableau, mesure par mesure. Puis suis l’eau vers l’aval."],
    lignes: [
      { t: "J’ai situé la station 2 au croisement de deux oueds : l’un reçoit les rejets industriels, l’autre les eaux usées de la ville.", p: 0.25 },
      { t: "J’ai écrit que l’efficacité de la station d’épuration a chuté.", p: 0.25 },
      { t: "J’ai écrit que l’oued Za reçoit donc beaucoup de matières organiques et chimiques.", p: 0.25 },
      { t: "J’ai relié cette charge aux mesures : moins de dioxygène, et plus de DBO₅, de matières en suspension et de NH₄⁺.", p: 0.5 },
      { t: "J’ai conclu : l’oued Za se jette dans la Moulouya, donc la Moulouya est polluée à son tour.", p: 0.25 }],
    note: "Le corrigé donne 1,5 pt à la chaîne entière ; le partage est le nôtre. Une chaîne avec des flèches vaut un texte." } },
{ cle: "definir", beat: 5, scene: "bac", tag: "Sciences Physiques, 2021 rattrapage", set: { jeu: "mot", n: 0, ti: "Première partie", su: "0,5 point" }, sujet: "définir l’eutrophisation",
  text: ["En première partie, on te demande de définir. Ici : <i>eutrophisation</i>.", "Écris ta définition sur une feuille.", { t: "Laquelle a tout ce qu’il faut ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,5 pt) :${cite("« phénomène lié à la prolifération excessive des algues à la surface des eaux suite à leur enrichissement en substances minérales et organiques. »")}` }, ...VF([
    ["La prolifération d’algues dans une eau trop riche en matières minérales et organiques", true, "Oui : ce qui se passe, et pourquoi."],
    ["La prolifération d’algues dans une eau très riche en dioxygène, du fond à la surface", false, "Les algues y sont. La cause est l’enrichissement, et le fond manque de dioxygène.", "Qu’est-ce qui nourrit les algues ?"],
    ["La mort des poissons dans une eau trop riche en pesticides et en métaux lourds", false, "Tu décris une intoxication. Ici, tout commence par des algues.", "Quel est le premier évènement de la chaîne ?"]]) } },

/* ===== 6. bilan ===== */
{ cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Même sans poison, le sucre d’une usine peut tuer des poissons.", { t: "Tu sais maintenant écrire pourquoi : la référence, la mesure, la norme, puis la chaîne.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  dbo5: { t: "DBO₅", d: "Demande biologique en oxygène, sur cinq jours. Au bac : « indicateur qui exprime la demande en oxygène nécessaire pour l’oxydation biologique de la matière organique dans un litre d’eau pendant cinq jours en obscurité. » (2019, rattrapage)" },
  dco: { t: "DCO", d: "Demande chimique en oxygène. Au bac : « indicateur qui exprime la demande en oxygène nécessaire pour l’oxydation chimique de la matière organique dans un litre d’eau. » (2019, rattrapage)" },
  ib: { t: "IB, indice biotique", d: "Au bac : « indicateur d’estimation de la pollution des eaux basé sur son peuplement en invertébrés aquatiques. » (2019, rattrapage)" },
  ibqs: { t: "IBQS", d: "Indice biotique de la qualité du sol. Au bac : « indicateur de l’état du sol basé sur le peuplement des macro-invertébrés. » (2019, rattrapage)" },
  eutrophisation: { t: "eutrophisation", d: "Au bac : « phénomène négatif lié à la prolifération excessive des algues à la surface des eaux suite à leur enrichissement en substances minérales et organiques » (corrigé 2016, rattrapage). En eau douce, c’est souvent le phosphore qui limite les algues." },
  methemoglobinemie: { t: "méthémoglobinémie", d: "Une maladie du sang : il transporte mal le dioxygène. Les nourrissons y sont les plus exposés, par l’eau de leur biberon." },
  nappe: { t: "nappe phréatique", d: "De l’eau qui remplit les vides du sous-sol. C’est elle que l’on puise dans un puits." },
  coliformes: { t: "bactéries fécales", d: "Les coliformes et les streptocoques fécaux vivent dans l’intestin de l’Homme et des animaux. Dans une eau, ils montrent que des selles y sont arrivées. Une telle eau peut transmettre le choléra, la typhoïde ou l’hépatite A." },
  "station-epuration": { t: "station d’épuration", d: "Elle nettoie les eaux usées avant de les rejeter. Des microbes y oxydent la matière organique, dans des bassins où l’on souffle de l’air." },
  margines: { t: "margines", d: "Le liquide sombre qui reste quand on extrait l’huile d’olive. Il est riche en matière organique, en azote et en phosphates." },
  bioaccumulation: { t: "bioaccumulation", d: "La concentration d’un polluant augmente dans les tissus d’un être vivant : il en absorbe plus qu’il n’en élimine." },
  bioamplification: { t: "bioamplification", d: "La concentration augmente d’un maillon à l’autre de la chaîne alimentaire. Le dernier maillon est le plus chargé. Beaucoup de ces produits se fixent dans la graisse." },
  fbc: { t: "FBC, facteur de bioconcentration", d: "Il dit combien de fois un polluant est plus concentré dans l’animal que dans l’eau où il vit." },
  "lutte-biologique": { t: "lutte biologique", d: "On combat un ravageur avec un autre être vivant, par exemple son prédateur, au lieu d’un pesticide." },
  alternative: { t: "alternative", d: "Une autre solution, qui rend le même service avec moins de dégâts." },
  "metaux-lourds": { t: "métaux lourds", d: "Le mercure, le plomb, le cadmium. Ils ne se décomposent pas, et les êtres vivants les éliminent très lentement." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["dbo5", "dco", "qui"], "demande ou réserve de dioxygène", "l’exercice 1"],
  [["grille", "bac-irrigation"], "une ligne après l’autre", "l’exercice 2"],
  [["rappel", "nappe", "cout"], "la chaîne des causes", "l’exercice 3"],
  [["sante", "bac-puits", "seul-decision"], "le verdict par la norme", "l’exercice 4"],
  [["monte", "moule"], "ce qui s’accumule", "l’exercice 5"],
  [["remonte"], "la remontée du dioxygène", "l’exercice 6"],
  [["hypothese"], "l’hypothèse qui a des mesures", "l’exercice 7"],
  [["definir", "habitants"], "les mots de la première partie", "l’exercice 8"],
  [["cochenille"], "la résistance", "l’exercice 9"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("flacon") != null) paris.push(ctx.rep("flacon") === 1 ? "tu avais vu que le sucre vide le flacon de son dioxygène" : "le flacon sucré t’a surpris");
  if (ctx.rep("courant") != null) paris.push(ctx.rep("courant") === 1 ? "tu avais placé le creux plus loin que le tuyau" : "la place du creux t’a surpris");
  if (ctx.rep("grebes") != null) paris.push(ctx.rep("grebes") === 2 ? "tu avais prévu les grèbes" : "les grèbes t’ont surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="ea-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="ea-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="ea-res">Dans les exercices, d’autres rivières et d’autres puits t’attendent.</p><a class="lien-exos" href="/pilote/eaux/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Les quatre gestes</div><ol><li>La référence d’abord.</li><li>La même mesure, dans deux stations.</li><li>Le verdict par la norme.</li><li>La chaîne, de la source à la mesure.</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const suivantLibre = (sel) => { const s = root.querySelector(`${sel}:not([disabled])`); if (s) s.focus({ preventScroll: true }); };
const CTL = {
  // une chaîne, ou une phrase, à construire maillon par maillon ; un maillon faux se grise et reçoit un indice
  chaine: { html: (st) => `<div id="eapose"></div><p class="ctl-note" id="eadit" aria-live="polite"></p><div class="ctl ea-pile" id="eachx" role="group" aria-label="Les morceaux à choisir"></div><div class="ea-suite" id="eafin"></div>`,
    init(st) {
      const C = CHAINES[st.cle], Z = S.eaCh[st.cle], tous = [...C.M, ...C.X.map((x) => x[0])], sc = scenes[st.scene];
      const attendus = () => (C.libre ? C.libre(Z.pose) : [Z.pose.length]);
      const sync = (msg) => {
        const fini = Z.pose.length >= C.M.length;
        $("#eapose").innerHTML = !Z.pose.length ? "" : ty(C.phrase ? `<p class="ea-phrase">${Z.pose.map((i) => C.M[i]).join(" ")}${fini ? "" : " …"}</p>` : `<ol class="ea-chaine${C.numeros ? " ea-num" : ""}">${Z.pose.map((i) => `<li>${C.M[i]}</li>`).join("")}</ol>`);
        $("#eadit").innerHTML = ty(msg || (fini ? "" : C.phrase ? "Choisis le premier morceau." : "Choisis le premier maillon."));
        $("#eachx").innerHTML = fini ? "" : C.ordre.filter((i) => !Z.pose.includes(i)).map((i) => `<button type="button" class="ctl-btn ea-choix" data-m="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(tous[i])}</button>`).join("");
        $("#eafin").innerHTML = fini ? fiches(ty(suite())) : "";
        root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => clic(+b.dataset.m)));
      };
      const suite = () => (typeof C.suite === "function" ? C.suite() : C.suite);
      const clic = (i) => {
        if (attendus().includes(i)) {
          Z.pose.push(i); Z.ko = new Set(); const p = C.P && C.P[Z.pose.length - 1], fini = Z.pose.length >= C.M.length;
          if (p) { garder(st, p); ctx.stop(); ctx.tween(sc, p, 900); }
          sync(fini ? (C.phrase ? "<b>Ta phrase est complète.</b>" : "<b>Ta chaîne est complète.</b>") : "Oui. Et ensuite ?"); ctx.majNav();
        } else { Z.ko.add(i); const x = i >= C.M.length ? C.X[i - C.M.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`; sync(x); }
        ctx.voir($("#eadit"));
        if (Z.pose.length >= C.M.length) { const n = $("#next"); if (n) n.focus({ preventScroll: true }); } else suivantLibre("[data-m]");
      };
      sync(Z.pose.length && Z.pose.length < C.M.length ? "Et ensuite ?" : "");
    } },
  // le tuyau à régler : le plus gros rejet qui garde le dioxygène à la limite ou au-dessus
  regler: { html: () => ty(`<div id="eazone"><p class="ctl-note" id="eadit" aria-live="polite"></p><div class="ctl ea-regle"><button type="button" class="ctl-btn alt" id="eamontre" hidden disabled>Montre-moi</button><button type="button" class="ea-pas" id="eamoins" aria-label="Moins de rejet">−</button><label class="ea-cur"><span>Rejet : <b id="eaval"></b></span><input type="range" id="earj" min="0" max="30" step="1" value="4"></label><button type="button" class="ea-pas" id="eaplus" aria-label="Plus de rejet">+</button><button type="button" class="ctl-btn" id="eavalid">Valider</button></div></div>`),
    init(st) {
      const sc = scenes.riviere, r = $("#earj"), G = S.eaRg, MAX = rejetMax();
      const dire = (L) => { $("#eaval").textContent = `${L}\u00a0mg/L`; r.setAttribute("aria-valuetext", `rejet ${L} milligrammes par litre, dioxygène au plus bas ${fr1(creux(L).o2)}`); };
      // le conseil vaut pour le rejet validé : il s’efface dès que le rejet bouge, sans déplacer le curseur sous le doigt
      const poser = (v) => { if (!G.fini && G.dit) { G.dit = ""; $("#eadit").style.visibility = "hidden"; }
        const L = clamp(Math.round(v), 0, 30); ctx.stop(); garder(st, { rejet: L }); Object.assign(sc.p, st.base); sc.render(); r.value = String(L); dire(L); };
      const voir = () => { const b = $("#eamontre"), on = !G.fini && G.err >= 2; b.hidden = !on; b.disabled = !on; $("#eavalid").disabled = G.fini; $("#eadit").style.visibility = ""; $("#eadit").innerHTML = ty(G.dit); };
      const reussi = (aide) => { G.fini = true; G.dit = `${aide ? "" : "Oui. "}Avec ${MAX} mg/L, le dioxygène descend à ${fr1(creux(MAX).o2)}, juste à la limite. Pour le dioxygène, c’est la limite de l’eau <i>bonne</i> dans la grille du bac 2022.<br>As-tu remarqué ? Le creux descend, mais il reste au même endroit.`; voir(); ctx.majNav(); };
      r.addEventListener("input", () => poser(+r.value));
      $("#eamoins").addEventListener("click", () => poser(+r.value - 1)); $("#eaplus").addEventListener("click", () => poser(+r.value + 1));
      $("#eavalid").addEventListener("click", () => { if (G.fini) return; const L = +r.value; if (L === MAX) return reussi(false); G.err++; G.dit = L > MAX ? "Regarde le creux : il passe sous 5. Baisse le rejet." : L >= MAX - 2 ? "Presque : il reste un peu de place au-dessus de 5. Monte encore." : "Elle supporte plus. Monte encore."; voir(); ctx.voir($("#eazone")); });
      $("#eamontre").addEventListener("click", () => { if (G.fini) return; ctx.stop(); garder(st, { rejet: MAX }); r.value = String(MAX); dire(MAX); ctx.tween(sc, { rejet: MAX }, 900); reussi(true); });
      const L0 = Math.round(st.base.rejet); r.value = String(L0); dire(L0); voir();
    } },
  // quatre causes, quatre mesures : la scène montre la cause en cours et garde les paires faites
  relier: { html: () => `<p class="ctl-note" id="eadit" aria-live="polite"></p><div class="ctl ea-pile" id="eachx" role="group" aria-label="Les mesures"></div><div class="ea-suite" id="eafin"></div>`,
    init(st) {
      const Z = S.eaLi, sc = scenes.bac, N = PAIRES.length;
      const sync = (msg) => {
        const fini = Z.n >= N;
        $("#eadit").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : `<b>La cause : ${PAIRES[Z.n].cause}.</b> Quelle mesure ?`));
        $("#eachx").innerHTML = fini ? "" : ORDRE_PAIRES.filter((i) => i >= Z.n).map((i) => `<button type="button" class="ctl-btn ea-choix" data-r="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(PAIRES[i].mesure)}</button>`).join("");
        $("#eafin").innerHTML = fini ? ty(`<p>À toi, sur une feuille : écris deux mesures pour la Moulouya, avec sa sucrerie et sa ville.</p>${volet("Compare avec les corrigés", `<p>2018 normale, trois procédés attendus (0,75 pt) :</p>${cite("« Traitement des rejets industriels et des rejets domestiques avant de les déverser dans la Moulouya. »", "« Installation des décharges et des stations de traitement des rejets industriels. »", "« Valorisation des déchets organiques (le compostage). »")}<p>2025 normale (0,25 pt par mesure) :</p>${cite("« Réduire l’utilisation des engrais azotés. »", "« Remplacer les engrais azotés par des fertilisants organiques. »", "« Installation d’une STEP pour traiter les eaux usées domestiques. »", "« Installation d’un réseau d’assainissement pour collecter et évacuer les eaux usées. »")}<p>Le corrigé 2025 accepte toute mesure logique.</p>`)}`) : "";
        root.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => {
          const i = +b.dataset.r;
          if (i === Z.n) { Z.n++; Z.ko = new Set(); garder(st, { n: Z.n }); ctx.stop(); ctx.tween(sc, { n: Z.n }, 600); sync(Z.n >= N ? "<b>Chaque mesure répond à sa cause.</b>" : "Oui."); ctx.majNav(); }
          else { Z.ko.add(i); sync("Cette mesure est utile, mais elle n’agit pas sur cette cause."); }
          ctx.voir($("#eadit"));
          if (Z.n < N) suivantLibre("[data-r]"); else { const n = $("#next"); if (n) n.focus({ preventScroll: true }); }
        }));
      };
      sync("");
    } },
  // la réponse s'écrit sur une feuille, puis se compare
  feuille: { html: () => `<div class="ctl" id="eaecrit"><button type="button" class="ctl-btn">J’ai écrit ma réponse</button></div><div class="ea-suite" id="eafin"></div>`,
    init(st) {
      const montrer = () => { $("#eaecrit").innerHTML = ""; $("#eafin").innerHTML = ty(`${liste(["les ressources : renouvelables contre épuisables", "le besoin en pétrole", "les gaz à effet de serre", "la toxicité", "deux autres solutions"])}<p>Une case vide ? Relis cette ligne du tableau et ajoute la phrase.</p>Le corrigé (0,25 × 4, puis 0,5 × 2) :${cite("« les bioplastiques sont fabriqués à partir des ressources renouvelables et biodégradables et leur fabrication ne nécessite qu’une faible demande en pétrole et ne rejette qu’une faible quantité des gaz à effet de serre et leur toxicité est nulle en comparaison avec les plastiques pétrochimiques. »", "« éviter les plastiques jetables ; recycler les déchets en plastique. utiliser d’autre matière verres, bois…etc »")}<p>La dernière ligne du tableau est un inconvénient : le bioplastique coûte plus cher. Le corrigé n’en parle pas.</p>`); };
      if (S.eaF[st.cle]) return montrer();
      $("#eaecrit button").addEventListener("click", () => { S.eaF[st.cle] = true; montrer(); ctx.majNav(); const n = $("#next"); if (n) n.focus({ preventScroll: true }); });
    } },
  // un calcul à écrire : les erreurs reconnues reçoivent leur retour
  nombre: { html: () => ty(`<div id="eazone"><p class="ctl-note" id="eadit" aria-live="polite"></p><form class="ctl ea-form" id="eaform" novalidate><button type="button" class="ctl-btn alt" id="eamontre" hidden disabled>Montre-moi</button><label for="eanb">FBC =</label><input type="text" inputmode="text" autocomplete="off" id="eanb" class="ea-nb"><button type="submit" class="ctl-btn">Vérifier</button></form></div><div class="ea-suite" id="eafin"></div>`),
    init() {
      const G = S.eaNb, V = Math.round(fbc(OUALIDIA.moule, OUALIDIA.eau)), pres = (x, y, tol = 0.02) => Math.abs(x - y) <= tol * y;
      const lire = (s) => { const t = String(s).replace(/[\s\u00a0\u202f]/g, "").replace(",", "."); return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
      const voir = () => { const b = $("#eamontre"), on = !G.fini && G.err >= 2; b.hidden = !on; b.disabled = !on; $("#eadit").innerHTML = ty(G.dit); $("#eaform").hidden = G.fini;
        $("#eafin").innerHTML = G.fini ? ty(`<p>Et maintenant, sur ta feuille : explique ce nombre.</p>${volet("Compare avec la réponse de la leçon", `<p>${V} est entre 2000 et 5000 : le cadmium est bioaccumulable. La moule filtre l’eau et élimine très peu de cadmium : il s’accumule dans ses tissus.</p><p class="ea-note">Corrigé officiel introuvable : réponse indicative.</p>`)}`) : ""; };
      const fini = (aide) => { G.fini = true; G.dit = `${aide ? "" : "Oui : "}${fr(OUALIDIA.moule)} ÷ ${fr(OUALIDIA.eau, 4)} = <b>${V}</b>. ${aide ? "" : "Il y en a 2400 fois plus dans la moule."}`; voir(); ctx.majNav(); };
      $("#eaform").addEventListener("submit", (e) => { e.preventDefault(); if (G.fini) return; const x = lire($("#eanb").value);
        if (Number.isFinite(x) && pres(x, V)) return fini(false);
        G.err++;
        G.dit = !Number.isFinite(x) ? "Écris un nombre, par exemple 120 ou 0,5." : pres(x, 1 / V, 0.05) ? "Tu as divisé l’eau par la moule. Le facteur dit combien de fois <i>plus</i> dans la moule." : [10, 100, 1000, 0.1, 0.01, 0.001].some((k) => pres(x, V * k)) ? "Compte les zéros : 0,0006, c’est 6 dix-millièmes." : "Reprends la division : la moule en haut, l’eau en bas."; voir(); ctx.voir($("#eazone")); });
      $("#eamontre").addEventListener("click", () => { if (!G.fini) fini(true); });
      voir();
    } },
  // la copie, ligne à ligne, dans la police de l'interface
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("ea-ligne"); } }); } },
};
/** les fiches de mots, dans un texte posé par un contrôle */
function fiches(h) { return h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, c, t) => (mots[c] ? `<button type="button" class="mot" data-mot="${c}" aria-expanded="false">${t || c}</button>` : t || c)); }

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  plain: (s) => s.replace(/₅/g, " 5").replace(/₂/g, " 2").replace(/₁/g, " 1").replace(/₃/g, " 3").replace(/mg\/L/g, "milligrammes par litre").replace(/≤/g, "inférieur ou égal à") };
});
}
