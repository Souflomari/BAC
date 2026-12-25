/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Une Terre à −18 °C » : l'air, le climat et l'énergie nucléaire (SVT, 2ᵉ Bac, Sciences Physiques), format v3.
 * Plan d'auteur : docs/refonte/specs/air-climat-nucleaire.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * docs/sujets/svt/matieres-organiques-pc.md, epreuve-2024-normale-filiere-pc.md et epreuve-2021-rattrapage-filiere-pc.md.
 *
 * Huit parties : l'énigme, ce qui retient la chaleur (la figure-clé, réglable), relier des figures, chercher, l'ozone et la pluie,
 * l'énergie et l'atome, le bac, le bilan. Un point d'arrêt : `halte`, avant l'énergie.
 * Les scènes : climat-scenes-{a,b,c}.js ; les nombres, le modèle de température et les tableaux des sujets : climat-outils.js.
 * Sur le nucléaire : les avantages et les dangers, sans prise de position ; quand un sujet demande une opinion, la leçon apprend à la justifier.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./climat-autrement";
import { outilsClimat, temperature, degres, methane, ecart, part, fossiles, RIZIERES, SOL_RIZ, MANGEURS, OCEAN, SCENARIOS, DISSOUS, WALLONIE, MAROC, METHANE_HA, fr, clamp } from "./climat-outils";
import { scenesA } from "./climat-scenes-a";
import { scenesB } from "./climat-scenes-b";
import { scenesC } from "./climat-scenes-c";

const FIN = [
  ["Effet de serre : des infrarouges du sol,", "retenus par des gaz. Il est naturel, et nous l’augmentons."],
  ["Ozone d’en haut : un filtre à ultraviolets.", "Un autre gaz, un autre rayonnement."],
  ["Une boucle : la conséquence relance la cause.", "L’océan, le sol gelé."],
  ["Une demi-vie : la moitié de ce qui reste.", "Après deux demi-vies, il reste un quart."],
];
const COPIE = [["1. Décrire", "deux périodes, des valeurs", "0,5"], ["2. Relier", "quatre idées, une chaîne", "1,25"], ["3. Expliquer", "du sol sous l’eau au méthane", "0,5"], ["4. Calculer", "puis expliquer la hausse", "1,5"], ["5. Comparer", "puis proposer deux solutions", "1,25"]];
/** halte : trois gaz, trois effets */
const PAIRES = [
  { cause: "le CO₂ et le méthane", mesure: "absorbent les infrarouges du sol" },
  { cause: "le chlore des CFC", mesure: "détruit l’ozone de haute altitude" },
  { cause: "les oxydes de soufre et d’azote", mesure: "rendent la pluie acide" },
];
/** dechets : trois fûts, trois restes */
const RESTES = [
  { cause: "l’iode 131", mesure: "plus rien de mesurable" },
  { cause: "le césium 137", mesure: "environ un millième" },
  { cause: "le plutonium 239", mesure: "presque tout" },
];
/** balance : la carte, sa place, et le retour si on la pose ailleurs */
const CARTES = [
  { t: "pas de gaz à effet de serre à la centrale", court: "pas de gaz à effet de serre", bac: "av", r: { da: "La centrale ne brûle rien. Que rejette une combustion ?", ho: "La question parle de produire de l’énergie. Cette carte aussi." } },
  { t: "des examens médicaux", court: "examens médicaux", bac: "ho", r: { av: "C’est utile. Mais c’est un usage de la radioactivité, pas de l’énergie nucléaire.", da: "Est-ce que cela produit de l’énergie ?" } },
  { t: "les fuites radioactives lors d’un accident", court: "fuites lors d’un accident", bac: "da", r: { av: "Que devient l’iode qui s’échappe ?", ho: "L’accident arrive dans une centrale : la question en parle." } },
  { t: "un faible coût de production", court: "faible coût de production", bac: "av", r: { da: "Un faible coût : pour celui qui paie, est-ce un ennui ?", ho: "Produire de l’énergie a un prix. La carte répond à la question." } },
  { t: "des déchets actifs très longtemps", court: "déchets actifs très longtemps", bac: "da", r: { av: "Pense au troisième fût, après 300 ans.", ho: "Ces déchets sortent de la centrale : la question en parle." } },
  { t: "beaucoup d’électricité produite", court: "beaucoup d’électricité", bac: "av", r: { da: "Produire beaucoup, pour qui a besoin d’énergie : est-ce un ennui ?", ho: "La question parle de produire de l’énergie. Cette carte aussi." } },
  { t: "la stérilisation d’aliments", court: "stérilisation d’aliments", bac: "ho", r: { av: "C’est utile. Mais on n’en tire pas d’énergie.", da: "Souviens-toi des fraises. Et la question parle d’énergie." } },
  { t: "l’eau réchauffée autour des centrales", court: "eau réchauffée autour", bac: "da", r: { av: "Que devient le dioxygène d’une eau qui chauffe ? Un gaz s’y dissout moins bien.", ho: "La centrale rejette de la chaleur dans l’eau : la question en parle." } },
];
const BACS = [["av", "Avantage"], ["da", "Danger"], ["ho", "Ne répond pas"]];

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const NB = "\u00a0";

const O = outilsClimat(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O, { FIN, COPIE, PAIRES, CARTES });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const ENONCES = {
  n22a: { t: "L’énoncé (2022 normale, exercice 2, question 1)", d: `<p>1- <b>En exploitant</b> la figure (a) du document 1, <b>décrivez</b> la variation de la quantité du méthane dans l’atmosphère. <b>(0.5 pt)</b></p>`, n: "La figure a est celle de la scène." },
  n22b: { t: "L’énoncé (2022 normale, exercice 2, question 2)", d: `<p>« Donnée 1 : Dans plusieurs régions du monde les riziculteurs transforment de grandes superficies de marécages en rizières. C’est ainsi que la superficie de ces marécages a subi une réduction importante entre les années 1800 et 2000. »</p><p>2- <b>En exploitant</b> la donnée 1 et les figures (a, b et c) du document 1, <b>montrez</b> la relation entre la riziculture et le réchauffement climatique. <b>(1,25 pt)</b></p>`, n: "Sur le sujet, les figures b et c sont des disques. La scène en fait des barres, avec les mêmes nombres." },
  n22c: { t: "L’énoncé (2022 normale, exercice 2, question 3)", d: `<p>3- <b>En vous basant</b> sur la figure (a) du document 2, <b>expliquez</b> la formation du méthane dans les rizières. <b>(0.5pt)</b></p><p>« Remarque : Methanothrix sp est une bactérie anaérobie méthanogène (produit le méthane), qui se trouve dans le sol des rizières. »</p>`, n: "" },
  n22d: { t: "L’énoncé (2022 normale, exercice 2, question 4)", d: `<p>4- <b>En vous basant</b> sur la figure (b) du document 2, <b>calculez</b> la quantité de méthane libéré par les rizières en 1950 et en 1986, et <b>expliquez</b> la contribution des rizières dans l’évolution de la quantité de CH4, observée après 1950 dans le document 1. <b>(1,5pt)</b></p><p>« Remarque : un hectare de rizière libère en moyenne 0.6 tonnes de méthane par an. »</p>`, n: "" },
  n22e: { t: "L’énoncé (2022 normale, exercice 2, question 5)", d: `<p>5- En exploitant le document 3, comparez les résultats obtenus lors de chaque étude et proposez deux solutions pour réduire l’impact de la pollution liée à la riziculture. <b>(1.25pt)</b></p>`, n: "" },
  n24a: { t: "L’énoncé (2024 normale, exercice 3, question 1)", d: `<p><b>1.</b> En <b>exploitant</b> les données du document 1, <b>calculer</b> la différence entre la quantité des émissions de CO₂ et celle de CO₂ absorbé en 1995 et en 2015, puis <b>formuler</b> un problème scientifique en relation avec cette différence. <b>(0.75pt)</b></p>`, n: "Le document 1 est la figure de la scène." },
  n24q2: { t: "L’énoncé (2024 normale, exercice 3, question 2)", d: `<p><b>2.</b> En <b>exploitant</b> les figures du document 2, <b>déduire</b> le lieu final de stockage du CO₂. <b>(1pt)</b></p><p>Document 2, figure (a), un schéma de l’océan. Ce que montrent ses flèches :</p><ul><li>CO₂ de l’atmosphère → « Dissolution » → CO₂ de l’eau océanique</li><li>CO₂ de l’eau, avec Ca²⁺ → « Calcaire (CaCO₃) » → « Dépôt » → couche « Sédiments »</li><li>CO₂ de l’eau → « Algues (Assimilation par Photosynthèse) » → « Matière organique (C H O) » → « Dépôt » → couche « Sédiments »</li></ul>`, n: "La figure (a) est écrite en mots. La figure (b) est le tableau de la scène. Gt : gigatonne, un milliard de tonnes." },
  n24b: { t: "L’énoncé (2024 normale, exercice 3, question 3)", d: `<p><b>3.</b> En <b>exploitant</b> le document 3 et les données précédentes, <b>expliquer</b> la variation de la différence entre la quantité des émissions de CO₂ et celle de CO₂ absorbée par les océans entre 1995 et 2015. <b>(1pt)</b></p>`, n: "Le document 3 : deux courbes, la température de l’eau de l’océan et la quantité de CO₂ dissous." },
  n24c: { t: "L’énoncé (2024 normale, exercice 3, question 4)", d: `<p>« […] la technique de captage et de stockage de CO₂ qui consiste à capter le CO₂ lors de sa production par les usines puis à le stocker dans les sédiments profonds. »</p><p><b>4. En utilisant</b> le document 4, les données précédentes et vos connaissances, <b>calculer</b> la différence de la variation de la température selon chaque scénario entre 2000 et 2100 puis <b>justifier</b> le recours à la technique de captage et de stockage artificiel de CO₂ pour éviter le scénario qui aura le plus grand impact sur le réchauffement climatique . <b>(1.25pt)</b></p>`, n: "" },
  n26a: { t: "L’énoncé (2026 normale, exercice 3, question 1)", d: `<p><b>1.</b> En se basant sur les documents 1 et 2, <b>décrire</b> la variation de la température dans la couche active et dans le pergélisol ainsi que la variation de la superficie du pergélisol dégelé dans la Péninsule de Yamal, puis <b>proposer</b> une hypothèse expliquant la variation de la superficie du pergélisol dégelé au niveau de la péninsule de Yamal. <b>(1.5 pt)</b></p>`, n: "La scène redessine les documents 1 et 2, en plus simple. Yamal est au nord de la Russie." },
  n26b: { t: "L’énoncé (2026 normale, exercice 3, question 2)", d: `<p><b>2. En exploitant</b> le document 3 et en se basant sur les documents 3 et 4, <b>montrer</b> la relation entre le réchauffement climatique et la production de CO₂ et de CH₄ dans l’Arctique puis <b>vérifier</b> votre hypothèse. <b>(1.75 pt)</b></p><p>« Remarque : Les bactéries méthanogènes produisent le méthane en anaérobie et les bactéries méthanotrophes consomment le méthane en aérobie. »</p>`, n: "La courbe de la scène est le document 3 ; le schéma, le document 4." },
  n26c: { t: "L’énoncé (2026 normale, exercice 3, question 3)", d: `<p>« Le CO₂ et le CH₄ sont des gaz à effet de serre qui absorbent les rayonnements infrarouges. »</p><p><b>3. En exploitant</b> le document 5 et les donnéees précédentes, <b>montrer</b> que la perturbation du pergélisol de l’Arctique amplifie le réchauffement climatique. <b>(1.75 pt)</b></p>`, n: "Le document 5 est la figure de la scène : des prévisions, de 2020 à 2100." },
  n20: { t: "L’item (2020 normale, choix 1, II-3)", d: `<p>« 3- L’effet de serre s’explique par les évènements suivants :</p><p>1. absorption d’une partie des rayonnement solaire par la surface terrestre; 2. réflexion d’une partie de rayonnement solaire à la surface de la terre ; 3. réception de la surface terrestre de rayonnement solaire ; 4. blocage et absorption de rayonnement solaire par les gaz à effet de serre ; 5. augmentation de la température de la surface de la terre. »</p>`, n: "" },
  r17a: { t: "L’énoncé (2017 rattrapage, exercice 4, question 1-a)", d: `<p>1. En exploitant les figures du document 1 :<br>a. <b>Montrez</b> la relation entre l’effet de serre et la production d’électricité. <b>(1.5pts)</b></p>`, n: "La figure a est un disque sur le sujet. Les valeurs de la figure b sont nos lectures." },
  r17c: { t: "L’énoncé (2017 rattrapage, exercice 4, question 3)", d: `<p>3. En exploitant les données du document 3, <b>déterminez</b> les effets de l’utilisation de l’énergie nucléaire dans la production de l’électricité. <b>(1pt)</b></p>`, n: "Le document 3 donne aussi les rejets de gaz rares, et le pourcentage des décès." },
  r17d: { t: "L’énoncé (2017 rattrapage, exercice 4, question 4)", d: `<p>4. A partir des données précédentes, <b>donnez</b> votre opinion à propos des choix énergétiques du Maroc par rapport au modèle d’énergie nucléaire adopté par d’autres pays. <b>(1pt)</b></p>`, n: "" },
  r20c: { t: "L’énoncé (2020 rattrapage, exercice 4, question 3)", d: `<p>« Dans le but d’éliminer progressivement la production des substances qui détruisent la couche d’ozone, l’accord de Copenhague en 1992 a recommandé l’abandonnement complète des composés CFC. »</p><p>3. En vous basant sur le document 4 et 5, <b>exprimez</b> votre opinion sur l’efficacité de la décision prise par les pays producteurs de CFC. <b>Justifiez</b> votre réponse. <b>(1.5 pts)</b></p>`, n: "Le document 4 porte sur la région de Wallonie, en Belgique. HFC et HCFC sont deux produits de remplacement." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail cl-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="cl-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="cl-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const volet = (t, d) => `<details class="detail"><summary>${t}</summary>${d}</details>`;
const liste = (L, t = "Compare avec ta feuille") => `<div class="pari-k">${t}</div><ul class="cl-liste">${L.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; V : [autre écriture d'un maillon, son rang] ; X : [maillon en trop, retour] ; ordre : l'ordre des boutons ;
   I : l'indice si le maillon choisi n'est pas le suivant ; phrase : les maillons forment une phrase ; libre : positions acceptées selon ce qui est posé ;
   debut, fin : des maillons déjà posés ; P : ce que la scène montre après chaque maillon. */
const n17 = (pose, k) => (pose.length < k ? Array.from({ length: k }, (_, i) => i).filter((i) => !pose.includes(i)) : [pose.length]);
const E95 = ecart(25, 15), E15 = ecart(45, 20);
const CHAINES = {
  ordre: { M: ["la lumière du Soleil atteint le sol", "le sol absorbe cette lumière et se réchauffe", "le sol émet des infrarouges", "des gaz absorbent les infrarouges et en renvoient vers le sol"], X: [["des gaz réfléchissent la lumière du Soleil vers le sol", "Ces gaz laissent passer la lumière. Que fait un sol chaud ?"]], ordre: [3, 1, 4, 0, 2],
    I: ["Tout part du Soleil.", "La lumière arrive : que fait le sol ?", "Un sol chaud ne garde pas tout. Que fait-il ?", "Il reste le rôle des gaz."], P: [{ lum: 1 }, { chaud: 1 }, { ir: 1 }, { ret: 1, noms: 1 }],
    suite: () => `<p>C’est l’[[effet-serre|effet de serre]].</p>${enonce("n20")}<p>La réponse officielle : 3 → 1 → 2 → 4 → 5. Le sujet ajoute deux événements : une partie de la lumière est réfléchie, et le sol se réchauffe à la fin.</p><p>Le sujet y écrit « rayonnement solaire » pour les gaz. Au bac, écris <i>infrarouge</i>, comme le sujet de 2026.</p>` },
  decrire: { phrase: 1, M: ["Entre 1600 et 1800,", "le CH₄ reste stable, à 650 UA.", "Entre 1800 et 2000,", "le CH₄ augmente de 650 à 1600 UA."], X: [["le CH₄ augmente beaucoup, à cause du riz.", "<i>Décrire</i>, c’est dire ce que montre la courbe. La cause vient à la question suivante."]], ordre: [4, 2, 1, 3, 0],
    I: ["Commence par la première période.", "Que fait la courbe pendant ces deux siècles ?", "Passe à la période suivante.", "Donne le sens, et les deux valeurs."],
    suite: `Le corrigé (0,25 pt par ligne) :${cite("« Entre 1600 et 1800, la quantité du CH4 reste stable à 650 UA »", "« Entre 1800 et 2000, la quantité du CH4 a subi une augmentation progressive. Elle passe de 650 UA à 1600 UA »")}` },
  relier: { debut: "les surfaces de rizières augmentent", fin: "la riziculture accentue le réchauffement", M: ["les rizières donnent 31 % du méthane émis", "le méthane compte pour 18 % du réchauffement", "le méthane de l’air augmente après 1800"], X: [["le CO₂ compte pour 49 % du réchauffement", "C’est vrai, mais la question parle de riz. Quel gaz en sort ?"]], ordre: [3, 1, 0, 2], libre: (p) => n17(p, 3),
    oui: ["Oui : tu as lu la figure b.", "Oui : tu as lu la figure c.", "Oui : tu as lu la figure a."], I: ["", "", ""], ouvre: "Choisis une carte. L’ordre de ces trois-là est libre.",
    suite: `<p>Chaque idée vaut 0,25. La dernière ligne du corrigé :</p>${cite("« Augmentation des superficies des rizières → augmentation des émissions de méthane → accentuation du réchauffement climatique »")}` },
  probleme: { phrase: 1, M: ["Comment expliquer que", "l’écart entre le CO₂ émis et le CO₂ absorbé", "augmente entre 1995 et 2015 ?"], X: [["Faut-il que", "Une opinion. Les courbes n’y répondent pas."], ["augmente à cause des usines ?", "C’est déjà une réponse. Le problème la cherche."]], ordre: [3, 1, 4, 0, 2],
    I: ["Commence par les mots qui demandent une explication.", "De quoi parles-tu ? Nomme ce que tu as calculé.", "Que fait cet écart ?"],
    suite: `Le corrigé (0,25 pt) :${cite("« Augmentation de la différence entre les quantités émises de CO₂ et celles absorbées par les océans en fonction du temps → accumulation du CO₂ dans l’atmosphère. Comment expliquer cette accumulation ? »")}<p>Il accepte toute formulation logique.</p>` },
  boucle: { debut: "le climat se réchauffe", retour: "le climat se réchauffe encore", M: ["l’océan se réchauffe", "l’océan dissout une part plus faible du CO₂", "davantage de CO₂ reste dans l’air"], X: [["l’océan chaud dissout mieux le CO₂", "Souviens-toi des deux verres."]], ordre: [2, 3, 0, 1], P: [{ n: 1 }, { n: 2 }, { n: 4 }],
    I: ["Le climat se réchauffe : et l’eau de l’océan ?", "L’eau est plus chaude. Que devient le CO₂ dissous ?", "Où va le CO₂ que l’océan ne prend pas ?"],
    suite: `Le corrigé (0,5 pt) :${cite("« Réchauffement climatique → Augmentation de la température des eaux océaniques → Diminution de la dissolution du CO₂ dans l’eau océanique → Diminution de dépôt de la matière organique et du calcaire dans les sédiments océaniques → Diminution de la capacité de stockage de CO₂ par les océans entre 1995 et 2015. »")}<p>Sa chaîne va en ligne, jusqu’aux sédiments. La boucle est de nous.</p>${volet("L’exploitation du document 3 (0,5 pt)", cite("« Figure(a) : La variation de la température de l’eau océanique augmente de 0.2°C à 0.8°C entre 1995 et 2015. »", "« Figure (b) : La dissolution du CO₂ dans l’eau diminue de 1.2 mol/l à 0 mol/l avec l’augmentation de la température de l’eau de 0°C à 40°C. »"))}` },
  verifier: { M: ["l’Arctique se réchauffe", "le pergélisol dégèle", "sans dioxygène, des microbes méthanogènes produisent du CH₄", "avec du dioxygène, des méthanotrophes consomment du CH₄ et rejettent du CO₂", "l’hypothèse est vérifiée"], X: [["le pergélisol dégèle, donc l’Arctique se réchauffe", "Ici, on cherche la cause du dégel. L’effet en retour vient à l’étape suivante."]], ordre: [3, 1, 5, 4, 0, 2],
    I: ["Pars de ce que montre la courbe.", "Que fait un sol gelé quand il fait moins froid ?", "Suis le schéma, de gauche à droite.", "Le CH₄ arrive dans l’eau. Qui le consomme ?", "Il reste à conclure."],
    suite: `Le corrigé, la mise en relation (1 pt) :${cite("« Réchauffement climatique → dégel du pergélisol → production du méthane (CH₄) par des bactéries méthanogènes à partir de la matière organique en conditions anaérobies → consommation du méthane par les bactéries méthanotrophes pour produire du dioxyde de carbone (CO₂) en aérobiose. »")}${volet("L’exploitation du document 3 (0,5 pt), la vérification (0,25 pt)", cite("« Entre 1940 et 1980, la variation de la température diminue de 1.5 à 0°C »", "« Entre 1980 et 2020, la variation de la température a augmenté, de 0 à 3°C. »", "« l’hypothèse est vérifiée ou non »"))}` },
  amplifie: { debut: "le climat se réchauffe", retour: "le climat se réchauffe encore", M: ["le pergélisol dégèle", "la matière organique du sol devient accessible aux microbes", "les microbes libèrent du CO₂ et du CH₄", "ces gaz retiennent plus de chaleur"], X: [["le sol dégelé absorbe le CO₂ de l’air", "Alors le réchauffement ralentirait. Le document montre des émissions qui montent."]], ordre: [3, 4, 1, 0, 2],
    I: ["Lis la figure a : que devient ce sol ?", "Qu’est-ce qui était gelé dans ce sol ?", "Des microbes ont maintenant de quoi manger. Lis les figures b et c.", "Que font ces gaz dans l’air ?"],
    suite: `Le corrigé (1 pt) :${cite("« Le réchauffement climatique → fonte du pergélisol → libération de la matière organique → libération de grandes quantités de gaz à effet de serre (CO₂ et CH₄) → Rétention de la chaleur dans l’atmosphère → amplification du réchauffement climatique. »")}${volet("Les trois lectures du document 5 (0,25 pt chacune)", cite("« Figure (a) : Entre 2020 et 2100, la superficie du pergélisol dans l’Arctique diminue de 10 à 1.5 millions Km². »", "« Figure (b) : Entre 2020 et 2100, la quantité de CO₂ libérée dans l’Arctique augmente de 0.8 à 7 Gt/an. »", "« Figure (c) : Entre 2020 et 2100, la quantité de CH₄ libérée dans l’Arctique augmente, de 0.01 à 0.03 Gt/an. »"))}` },
  electricite: { M: [`le charbon, le gaz et le pétrole donnent ${fossiles()} % de l’électricité`, "le charbon, le gaz et le pétrole émettent le plus de CO₂", "le CO₂ s’accumule dans l’air", "l’effet de serre s’aggrave"], X: [["le nucléaire émet le plus de CO₂", "Relis la figure b : sa barre est la plus basse."]], ordre: [2, 4, 1, 3, 0], libre: (p) => n17(p, 2),
    I: ["Commence par ce que montrent les deux figures.", "Il te manque l’autre figure.", "Où va ce CO₂ ?", "Finis par le mot de la question."],
    suite: `Le corrigé (0,5 pt par idée) :${cite("« la figure a : 68% de la production mondiale de l’électricité se fait à partir des ressources fossiles (charbon, gaz et pétrole) »", "« la figure b : la production d’électricité à partir des ressources fossiles émis plus de CO2. »", "« La production d’électricité de sources fossiles libère de grande quantité de CO2 dans l’atmosphère, l’un des gaz à effet de serre, ce qui aggrave l’effet de serre. »")}` },
  dechets: { phrase: 1, M: ["Comment isoler", "des déchets actifs pendant des milliers d’années", "de l’eau, du sol et des êtres vivants ?"], X: [["des déchets qui ne perdent jamais leur activité", "Ils la perdent, très lentement."]], ordre: [3, 2, 0, 1],
    I: ["Commence par les mots qui posent la question.", "De quels déchets parles-tu ?", "De quoi faut-il les séparer ?"],
    suite: `<p>Les [[dechets-nucleaires|déchets nucléaires]] posent ce problème.</p><p>Un item de 2025, au rattrapage : « Les déchets nucléaires peuvent être classés selon leur activité radioactive et leur durée de vie. » Réponse : <i>vrai</i>.</p>` },
  opinion: { phrase: 1, M: ["Cette décision est efficace,", `car en Wallonie les émissions baissent de ${WALLONIE[1995]} à ${WALLONIE[2004]} tonnes entre 1995 et 2004,`, "et les remplaçants des CFC durent moins longtemps et détruisent peu ou pas l’ozone."], V: [["Cette décision est en partie efficace,", 0]], X: [["car il faut protéger la planète,", "C’est vrai, mais aucun document ne le montre."]], ordre: [1, 4, 3, 2, 0],
    I: ["Les données y sont. Et toi, qu’en penses-tu ?", "Appuie ton avis sur le premier document.", "Il manque le second document."],
    suite: `Le corrigé (0,5 pt par idée) :${cite("« Document 4 : l’application de l’accord de Copenhague dans la région de Wallonie a permet une diminution importante de la quantité du complexe CFC dans la stratosphère de 450 tonnes en 1995 à 120 tonnes en 2004. »", "« Document 5 : les produits de substitution HFC et HCFC se caractérisent par une durée de vie courte et une capacité de destruction d’ozone très faibles à nulle en comparaison avec les CFC. »", "« Accepter tout opinion logique : La décision prise dans l’accord de Copenhague est efficace pour la protection de la couche d’ozone de sa destruction par le CFC. »")}<p>Une limite, pour nuancer : les HFC sont aussi de puissants gaz à effet de serre (EPA). Un accord de 2016 prévoit d’en réduire la production.</p>` },
};

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const neuf = () => {
  S.clCh = {}; for (const k in CHAINES) S.clCh[k] = { pose: [], ko: new Set() };
  S.clRg = { err: 0, dit: "", fini: false, q: false, ko: new Set() }; S.clLi = {}; for (const k of ["halte", "dechets"]) S.clLi[k] = { n: 0, ko: new Set() };
  S.clNb = { err: 0, dit: "", fini: false }; S.clBa = { n: 0, ko: new Set() }; S.clF = {};
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Une Terre à −18 °C", court: "Énigme" }, { name: "Ce qui retient la chaleur", court: "Chaleur" }, { name: "Relier des figures", court: "Relier" }, { name: "Problème, hypothèse, vérification", court: "Chercher" },
  { name: "L’ozone et la pluie", court: "Ozone" }, { name: "L’énergie et l’atome", court: "Atome" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.clCh[k].pose.length >= CHAINES[k].M.length;
const SERRE = { jeu: "serre", a: 0.6, lum: 0, chaud: 0, ir: 0, ret: 0, noms: 0, temp: 0, marais: 0 };

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "gelee", beat: 0, scene: "serre", set: { ...SERRE, jeu: "terres", r: 0, ti: "Deux températures moyennes", su: "" },
  text: ["Avec la seule lumière du Soleil, un calcul donne à la Terre −18 °C en moyenne.", "On mesure environ 15 °C.", { t: "D’où viennent ces 33 degrés ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], ...BET([
    ["De la pollution des usines et des voitures", "Elle en ajoute un peu, depuis deux siècles. Mais il faisait déjà doux bien avant les usines."],
    ["De gaz naturellement présents dans l’air", "Oui : sans atmosphère, presque toute l’eau de la planète serait gelée. Cherchons lesquels.", 1],
    ["De la chaleur du centre de la Terre", "Elle existe, mais elle est très faible en surface à côté de celle du Soleil."]]) } },

/* ===== 1. ce qui retient la chaleur ===== */
{ cle: "tyndall", beat: 1, scene: "tubes", tag: "Londres, vers 1860", set: { v: 0, ti: "Quatre tubes, quatre gaz", su: "" },
  text: ["John Tyndall remplit un tube de gaz, devant une plaque chaude.", "Au bout, un détecteur mesure la chaleur qui traverse.", { t: "Quel gaz en arrête une partie ?", fort: true }],
  pari: { reveal: [{ p: { v: 1 }, d: 2400 }], ...BET([
    ["Le diazote et le dioxygène, presque tout l’air", "C’est ce qui est le plus abondant. Pourtant, ils laissent passer presque toute cette chaleur."],
    ["Le CO₂ et la vapeur d’eau, peu abondants dans l’air", "Oui, et c’est la surprise de Tyndall : très peu de gaz suffit.", 1],
    ["Aucun de ces gaz, puisqu’un gaz est transparent", "Transparent pour tes yeux, oui. La plaque chaude émet un rayonnement que tu ne vois pas."]]) } },
{ cle: "rayons", beat: 1, scene: "serre", set: { ...SERRE, soleil: 1, lum: 0, ir: 0, ti: "Le Soleil, l’air, le sol", su: "" }, sujet: "le rayonnement absorbé",
  text: ["Trois rayonnements passent dans l’air. Le Soleil envoie sa lumière et des ultraviolets ; le sol, chauffé, émet des infrarouges.", "Des gaz comme le CO₂ agissent surtout sur l’un des trois.", { t: "Lequel ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { lum: 1, ir: 1 }, d: 900 }, { p: { ret: 1, noms: 1 }, d: 1000 }], apres: { html: `Un item du bac (2024, rattrapage) :${cite("« L’effet de serre s’explique par l’absorption d’une partie des rayonnements ultraviolets par le CO2 atmosphérique. »")}Réponse : <i>faux</i>. Ce sont les infrarouges.` }, ...VF([
    ["Les infrarouges émis par le sol", true, "Oui : comme la plaque chaude de Tyndall. On les appelle [[gaz-serre|gaz à effet de serre]]."],
    ["Les ultraviolets venus du Soleil", false, "Eux, c’est l’ozone de haute altitude qui les arrête. C’est une autre histoire.", "Dans l’expérience, qui émettait : un Soleil, ou une plaque chaude ?"],
    ["La lumière visible venue du Soleil", false, "Elle traverse l’air : tu vois le jour. Pense à ce qui repart.", "Que fait un sol chaud, même la nuit ?"]]) } },
{ cle: "ordre", beat: 1, scene: "serre", set: { ...SERRE, ti: "Du Soleil au climat", su: "" }, ctl: "chaine", need: chaineFaite("ordre"), needLabel: "Range les quatre cartes", sujet: "l’effet de serre dans l’ordre",
  text: [{ t: "Range l’histoire, du Soleil au climat.", fort: true }] },
{ cle: "regler", beat: 1, scene: "serre", set: { ...SERRE, a: 0, lum: 1, ir: 1, ret: 1, noms: 1, temp: 1, ti: "Une atmosphère à régler", su: "modèle simplifié" }, ctl: "regler", need: () => S.clRg.q, needLabel: "Règle, puis réponds", sujet: "régler l’atmosphère",
  text: ["Voici une atmosphère sans gaz à effet de serre.", "Ajoutes-en avec le curseur.", { t: `Trouve notre Terre : 15 °C en moyenne.`, fort: true }] },

/* ===== 2. relier des figures ===== */
{ cle: "riziere", beat: 2, scene: "chaine", tag: "Sciences Physiques, 2022 normale", set: { lieu: "riziere", r: 0, ti: "Une rizière, en coupe", su: "" }, sujet: "le méthane des rizières", html: () => enonce("n22c"),
  text: ["Le riz pousse dans un sol couvert d’eau.", "La question 3 demande d’expliquer la formation du méthane.", { t: "Quelle chaîne écris-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: `Le corrigé (0,5 pt) :${cite("« Culture du riz dans les sols submergés → milieu anaérobie → dégradation anaérobie (fermentation) de la matière organique du sol par les bactéries méthanogènes → libération du méthane (CH4) »")}` }, ...VF([
    ["sol sous l’eau → pas de dioxygène → fermentation → méthane", true, "Oui : sans air, des microbes [[methanogene|méthanogènes]] fermentent la matière organique du sol, comme dans un marais."],
    ["sol sous l’eau → beaucoup de dioxygène → respiration → méthane", false, "L’eau empêche l’air d’entrer, et la respiration donne du CO₂.", "Une boue sous l’eau reçoit-elle de l’air ?"],
    ["plants de riz → photosynthèse → fermentation → méthane", false, "La plante ne fabrique pas de méthane. Cherche qui vit dans le sol.", "Quel microbe la remarque du sujet cite-t-elle ?"]]) } },
{ cle: "decrire", beat: 2, scene: "courbe", tag: "Sciences Physiques, 2022 normale", set: { jeu: "ch4", ti: "Le méthane de l’air, de 1600 à 2000", su: "document 1, figure a" }, ctl: "chaine", need: chaineFaite("decrire"), needLabel: "Construis les deux phrases", sujet: "décrire une courbe", html: () => enonce("n22a"),
  text: ["« […] décrivez la variation de la quantité du méthane dans l’atmosphère. » (0,5 pt)", "Une phrase par période : les dates, le sens, les valeurs.", { t: "Construis les deux phrases.", fort: true }] },
{ cle: "relier", beat: 2, scene: "barres", tag: "Sciences Physiques, 2022 normale", set: { jeu: "trois", ti: "Trois figures à relier", su: "" }, ctl: "chaine", need: chaineFaite("relier"), needLabel: "Construis la relation", sujet: "mettre en relation", html: () => enonce("n22b"),
  text: ["« […] montrez la relation entre la riziculture et le réchauffement climatique. » (1,25 pt)", "Le sujet dit aussi que des rizières remplacent des marécages.", { t: "Quel gaz relie les trois figures ? Construis la relation.", fort: true }] },
{ cle: "calculer", beat: 2, scene: "table", tag: "Sciences Physiques, 2022 normale", set: { T: "rizieres", hr: [0], hl: 0 }, ctl: "nombre", need: () => S.clNb.fini, needLabel: "Calcule d’abord", sujet: "calculer une émission", html: () => enonce("n22d"),
  text: [`Un hectare de rizière libère en moyenne ${fr(METHANE_HA)} tonne de méthane par an.`, "En 1986, le sujet compte 2 000 000 ha.", { t: "Combien de tonnes de méthane par an ?", fort: true }] },
{ cle: "solutions", beat: 2, scene: "barres", tag: "Sciences Physiques, 2022 normale", set: { jeu: "sol", ti: "Deux façons d’arroser le riz", su: "document 3, valeurs du corrigé" }, sujet: "proposer une solution à partir d’un document", html: () => enonce("n22e"),
  text: ["On vide la rizière de son eau, puis on l’irrigue à nouveau.", `Les émissions tombent de ${SOL_RIZ[0][1]} à ${SOL_RIZ[1][1]} μmol/m².`, { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    ["L’air entre dans le sol, et la fermentation ralentit", true, "Oui : tu as coupé la première flèche de la chaîne. C’est une des deux solutions du corrigé."],
    ["L’eau évacuée emporte tout le méthane avec elle", false, "Un peu, peut-être. Mais le sol en refabriquerait aussitôt s’il restait sans air.", "Les microbes du méthane travaillent-ils avec ou sans air ?"],
    ["Le riz pousse moins, donc il émet moins de gaz", false, "Le riz ne fabrique pas ce méthane, et le document ne parle pas de récolte.", "Qui fabrique le méthane ?"]]) } },
{ cle: "methanotrophes", beat: 2, scene: "courbe", tag: "Sciences Physiques, 2022 normale", set: { jeu: "mangeurs", ti: "Deux sols, pendant deux jours", su: "valeurs du corrigé" }, sujet: "des bactéries qui consomment le méthane",
  text: ["D’autres bactéries consomment le méthane et rejettent du CO₂. Il leur faut du dioxygène.", "Un seul des deux sols contient ces bactéries. Le sujet dit lequel ; ici, c’est à toi de le trouver.", { t: "Que conclus-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,75 pt pour les comparaisons, 0,5 pour les deux solutions). Sa seconde solution :${cite("« introduction des bactéries méthanotrophes dans les rizières »")}<p>Dans une rizière, elles vivent là où il reste un peu de dioxygène : à la surface du sol et autour des racines.</p>` }, ...VF([
    ["Courbe 1 : elles sont là ; en apporter réduirait les émissions", true, `Oui : avec elles, on reste à ${MANGEURS.avec[1]}. Ce sont les [[methanotrophe|méthanotrophes]].`],
    ["Courbe 2 : elles sont là ; leur travail libère plus de méthane", false, "Elles consomment le méthane. Leur sol devrait en émettre moins.", "Que mesure l’axe vertical ?"],
    ["Courbe 1 : elles sont là, mais elles ne changent rien au total", false, `Compare : sans elles, on arrive à ${MANGEURS.sans[1]}.`, "Quel est l’écart entre les deux courbes au deuxième jour ?"]]) } },
{ cle: "bac-copie", beat: 2, scene: "bac", tag: "Sciences Physiques, 2022 normale", set: { jeu: "copie", n: 0, ti: "L’exercice entier", su: "5 points" }, ctl: "lignes",
  text: ["L’exercice entier, comme sur une copie. Les lignes sont celles du corrigé.", { t: "Avant chaque ligne, dis-toi quelle figure elle lit.", fort: true }],
  deriv: [
    { tex: "", alt: "question 1", h: "« Entre 1600 et 1800, la quantité du CH4 reste stable à 650 UA » ; « Entre 1800 et 2000, […] Elle passe de 650 UA à 1600 UA »", r: "Question 1, décrire : les dates, le sens, les valeurs. 0,5 pt.", p: { n: 1 } },
    { tex: "", alt: "question 2", h: "« Figure b : les rizières contribuent à la production du méthane à une proportion de 31% » ; « Figure c : le méthane est un gaz à effet de serre qui contribue au réchauffement climatique à une proportion de 18% » […]", r: "Question 2, relier : la donnée 1, une idée par figure, puis la chaîne. 1,25 pt.", p: { n: 2 } },
    { tex: "", alt: "question 3", h: "« Culture du riz dans les sols submergés → milieu anaérobie → dégradation anaérobie (fermentation) […] → libération du méthane (CH4) »", r: "Question 3, expliquer : de la cause à la conséquence. 0,5 pt.", p: { n: 3 } },
    { tex: "", alt: "question 4, le calcul", h: "« 200 000 x 0.6 = 120 000 tonnes par an » ; « 2 000 000 x 0.6 = 1 200 000 tonnes par an »", r: "Question 4, calculer : le calcul écrit, avec l’unité. 0,5 pt.", p: { n: 3.5 } },
    { tex: "", alt: "question 4, l’explication", h: "« Après 1950, il y a eu une augmentation de la superficie des rizières […] → dégagement important de méthane par fermentation → […] (10 fois plus) → contribution à l’augmentation des émissions de méthane à l’échelle mondiale »", r: "Puis expliquer : chaque hectare libère autant, et il y en a dix fois plus. 1 pt.", p: { n: 4 } },
    { tex: "", alt: "question 5", h: "« Dans le sol submergé, les émissions de CH4 sont importantes (700 μmol/m2) par rapport à celles du sol drainé puis irrigué (100 μmol/m2) » […] « drainage puis irrigation du sol des rizières » ; « introduction des bactéries méthanotrophes dans les rizières »", r: "Question 5 : trois comparaisons, puis deux solutions. 1,25 pt.", p: { n: 5 } },
  ] },

/* ===== 3. problème, hypothèse, vérification ===== */
{ cle: "probleme", beat: 3, scene: "courbe", tag: "Sciences Physiques, 2024 normale", set: { jeu: "co2", ti: "Le CO₂ émis et le CO₂ absorbé", su: "document 1, valeurs du corrigé" }, ctl: "chaine", need: chaineFaite("probleme"), needLabel: "Assemble le problème", sujet: "formuler un problème", html: () => enonce("n24a"),
  text: [`L’écart en 1995 : 25 − 15 = ${E95} Gt/an. En 2015 : 45 − 20 = ${E15} Gt/an.`, "La question 1 demande de formuler un problème scientifique. Une gigatonne (Gt), c’est un milliard de tonnes.", { t: "Assemble-le.", fort: true }] },
{ cle: "ocean", beat: 3, scene: "chaine", set: { lieu: "verres", r: 0, ti: "Deux verres d’eau", su: "valeurs du sujet de 2024" },
  text: ["Le CO₂ de l’air se dissout dans l’eau.", "Deux verres : l’un à 0 °C, l’autre à 30 °C.", { t: "Lequel en dissout le plus ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1200 }], ...BET([
    ["L’eau à 30 °C, comme pour le sucre", "Le sucre, oui. Un gaz fait l’inverse : une boisson gazeuse tiède perd ses bulles."],
    ["L’eau à 0 °C, malgré le froid", `Oui : ${fr(DISSOUS[0][1])} mol/L contre ${fr(DISSOUS[3][1])} dans le document. Un gaz se dissout mieux dans l’eau froide.`, 1],
    ["Autant dans les deux verres d’eau", `La même eau, mais pas la même température : le document passe de ${fr(DISSOUS[0][1])} à ${fr(DISSOUS[3][1])} mol/L.`]]) } },
{ cle: "boucle", beat: 3, scene: "chaine", tag: "Sciences Physiques, 2024 normale", set: { lieu: "boucle", n: 0, ti: "Une histoire qui tourne", su: "" }, ctl: "chaine", need: chaineFaite("boucle"), needLabel: "Construis la boucle", sujet: "une boucle qui s’aggrave", html: () => enonce("n24b"),
  text: [`L’océan absorbe 15, puis 20 Gt par an.`, `Mais sa <i>part</i> baisse : ${part(15, 25)} % du CO₂ émis en 1995, puis ${part(20, 45)} % en 2015.`, { t: "Construis la suite, qui revient au départ.", fort: true }] },
{ cle: "captage", beat: 3, scene: "courbe", tag: "Sciences Physiques, 2024 normale", set: { jeu: "scen", ti: "Trois scénarios pour 2100", su: "valeurs du corrigé" }, sujet: "justifier une technique", html: () => enonce("n24c"),
  text: ["Le [[captage|captage]] prend le CO₂ à la sortie des usines et le stocke dans des sédiments profonds.", `Sans mesures, c’est le scénario 3 : +${fr(SCENARIOS[2][1])} °C.`, { t: "Comment justifies-tu cette technique ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Les trois calculs du corrigé (0,75 pt) :${cite("« Scénario 1 : 1.5 – 0 = 1.5 °C »", "« Scénario 2 : 2.5 – 0 = 2.5 °C »", "« Scénario 3 : 4.5 – 0 = 4.5 °C »")}<p>Puis la justification (0,5 pt) :</p>${cite("« La technique de captage et de stockage artificiel du CO2 → Stockage du CO2 dans les sédiments profonds → Limiter l’émission du CO2 dans l’atmosphère → Limiter l’augmentation de la température moyenne de la surface terrestre → l’atténuation du réchauffement climatique→ éviter le scénario 3 ayant le plus grand impact sur le réchauffement climatique. »")}` }, ...VF([
    ["Moins de CO₂ dans l’air → climat moins chaud → on évite les 4,5 °C", true, "Oui : l’idée du corrigé, avec la valeur du document au bout."],
    ["Davantage de CO₂ dans le sol → le sol se refroidit → on évite les 4,5 °C", false, "Le CO₂ stocké ne refroidit rien. Il n’est simplement pas ajouté à l’air.", "Où le CO₂ agit-il sur la température ?"],
    ["Moins de CO₂ dans l’air → océan plus chaud → on évite les 4,5 °C", false, "Moins de CO₂, c’est moins de chaleur retenue, donc un océan moins chaud.", "Reprends la boucle de l’étape d’avant."]]) } },
{ cle: "rappel", beat: 3, scene: "serre", set: { ...SERRE, a: 0.5, marais: 1, ti: "Une région de marais", su: "" }, sujet: "des gaz qui réchauffent",
  text: ["Pause. Sans regarder en arrière.", "Une région se couvre de marais. Du méthane monte dans l’air.", { t: "Comment ce méthane réchauffe-t-il le sol ?", fort: true }],
  verifie: { reveal: [{ p: { ir: 1 }, d: 700 }, { p: { ret: 1 }, d: 700 }], apres: { html: `<p><b>Tu peux t’arrêter ici.</b> La leçon garde ta place sur cet appareil. La suite commence par un sol gelé, au nord de la Russie.</p>` }, ...VF([
    ["Il absorbe des infrarouges émis par le sol", true, "Oui, et il en renvoie une partie vers le bas."],
    ["Il laisse entrer davantage d’ultraviolets", false, "Le méthane n’ouvre rien vers le ciel. Il retient ce qui repart du sol.", "Un sol chaud émet lui aussi un rayonnement. Que devient-il ?"],
    ["Il renvoie vers le sol la lumière du Soleil", false, "Cette lumière traverse le méthane, à l’aller comme au retour.", "Que mesurait Tyndall au bout de son tube ?"]]) } },
{ cle: "hypothese", beat: 3, scene: "courbe", tag: "Sciences Physiques, 2026 normale", set: { jeu: "gel", ti: "Un sol gelé, au nord de la Russie", su: "" }, sujet: "proposer une hypothèse", html: () => enonce("n26a"),
  text: ["Le [[pergelisol|pergélisol]] est un sol gelé toute l’année. À Yamal, une partie a dégelé, et elle s’étend de 2004 à 2016.", "On te demande une hypothèse qui l’explique. Écris-la sur une feuille.", { t: "Puis cherche : laquelle est une hypothèse ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `${liste(["elle propose une cause", "elle parle de l’étendue dégelée", "des mesures pourraient la vérifier"], "Et la tienne ?")}Le corrigé (0,75 pt) :${cite("« Accepter toute hypothèse logique expliquant la relation entre le réchauffement climatique et la variation de la superficie du pergélisol dégelé. »")}${volet("La description, avant l’hypothèse (0,75 pt)", `<p>Le corrigé accepte toute valeur dans ces intervalles. Couche active : −12 à −2 °C en hiver, −1 à 8 °C en été. Pergélisol : −3 à 0 °C en hiver, −2 à 0 °C en été. Puis :</p>${cite("« Entre 2004 et 2016, la superficie du pergélisol dégelé a augmenté dans la Péninsule de Yamal. »")}`)}` }, ...VF([
    ["Le réchauffement du climat ferait dégeler ce sol", true, "Oui : une cause possible, qu’on pourra vérifier."],
    ["L’étendue dégelée augmente de 2004 à 2016", false, "C’est la description. Une hypothèse propose une cause.", "Cette phrase explique-t-elle, ou décrit-elle ?"],
    ["On devrait protéger ce sol gelé du dégel", false, "C’est une opinion. Elle ne dit pas pourquoi le sol dégèle.", "Laquelle répond à la question <i>pourquoi</i> ?"]]) } },
{ cle: "verifier", beat: 3, scene: "courbe", tag: "Sciences Physiques, 2026 normale", set: { jeu: "arct", ti: "L’Arctique et son sol dégelé", su: "documents 3 et 4 du sujet" }, ctl: "chaine", need: chaineFaite("verifier"), needLabel: "Construis la relation", sujet: "relier, puis vérifier", html: () => enonce("n26b"),
  text: ["L’hypothèse à vérifier : <i>le réchauffement du climat fait dégeler ce sol</i>.", "La question demande la relation entre le réchauffement et les deux gaz, puis la vérification. (1,75 pt)", { t: "Construis la relation, puis conclus sur l’hypothèse.", fort: true }] },
{ cle: "amplifie", beat: 3, scene: "courbe", tag: "Sciences Physiques, 2026 normale", set: { jeu: "proj", ti: "L’Arctique, de 2020 à 2100", su: "document 5 : des prévisions" }, ctl: "chaine", need: chaineFaite("amplifie"), needLabel: "Construis la boucle", sujet: "une amplification", html: () => enonce("n26c"),
  text: ["« […] montrer que la perturbation du pergélisol de l’Arctique amplifie le réchauffement climatique. » (1,75 pt)", "Ce sol gelé contient des restes de plantes.", { t: "Construis la boucle, comme pour l’océan.", fort: true }] },

/* ===== 4. l'ozone et la pluie ===== */
{ cle: "cycle", beat: 4, scene: "chaine", tag: "Sciences Physiques, 2020 rattrapage", set: { lieu: "reactions", ti: "Deux réactions, l’une après l’autre", su: "document 3 du sujet" }, sujet: "le danger du chlore",
  text: ["En haute altitude, une couche d’ozone (O₃) filtre les ultraviolets. Les [[cfc|CFC]] y libèrent du chlore (Cl).", "« Montrez la dangerosité du chlore sur l’ozone stratosphérique. » (0,5 pt)", { t: "Que montrent ces deux réactions ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `La première idée du corrigé (0,25 pt) :${cite("« La dangerosité du chlore réside dans sa capacité à diminuer la quantité d’ozone dans la stratosphère par le biais de la réaction suivante : Cl + O3 → ClO + O2 »")}` }, ...VF([
    ["Le chlore détruit l’ozone, puis il est libéré", true, "Oui : Cl est de retour à la fin de la seconde réaction."],
    ["Le chlore détruit l’ozone, puis il est consommé", false, "Regarde la fin de la seconde réaction : Cl est de retour.", "Où retrouves-tu Cl ?"],
    ["Le chlore produit du dioxygène, il est utile", false, "Il en produit, en détruisant l’ozone qui nous protège.", "Que devient O₃ ?"]]) } },
{ cle: "chlore", beat: 4, scene: "chaine", set: { lieu: "couche", r: 0, ti: "Un atome de chlore dans l’ozone", su: "" },
  text: ["Un seul atome de chlore entre dans la couche d’ozone.", { t: "Combien de molécules d’ozone détruit-il ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 3200 }], apres: { html: `<p>Plus de 100 000, selon l’agence américaine de l’environnement (EPA).</p><p>La seconde idée du corrigé de 2020 (0,25 pt) :</p>${cite("« La libération du chlore à partir du ClO par le biais de la réaction : ClO + O → Cl + O2 permet son insertion dans de nouveaux cycles de destruction d’ozone. »")}` }, ...BET([
    ["Une seule : une réaction, une molécule", "Oui pour la première réaction. Mais la seconde le rend libre : il recommence."],
    ["Deux : une molécule par réaction", "La seconde réaction n’use pas d’ozone. Elle libère le chlore, qui recommence."],
    ["Des milliers, l’une après l’autre", "Oui : libéré à chaque tour, il recommence.", 1]]) } },
{ cle: "ozone-ou-serre", beat: 4, scene: "chaine", set: { lieu: "journal", r: 0, ti: "", su: "" }, sujet: "deux phénomènes à ne pas confondre",
  text: ["Un journal écrit : <i>le trou d’ozone laisse entrer la chaleur, donc la Terre se réchauffe</i>.", { t: "Que réponds-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: `<p>Sur une feuille : définis <i>trou d’ozone</i>, puis <i>effet de serre</i>.</p>${volet("Compare avec les corrigés", `<p>2021, rattrapage (0,5 pt) :</p>${cite("« le trou d’ozone : exprime un amincissement de la couche d’ozone résultant de la pollution de l’air. »")}<p>2016, rattrapage (0,5 pt) :</p>${cite("« Effet de serre : phénomène naturel qui aboutit au réchauffement de la terre. »")}`)}` }, ...VF([
    ["Le trou laisse passer des ultraviolets ; la chaleur est retenue par d’autres gaz", true, "Oui : deux gaz, deux rayonnements, deux problèmes."],
    ["Le trou laisse passer la chaleur du Soleil ; elle réchauffe toute la planète", false, "Le trou laisse passer un peu plus d’ultraviolets, pas beaucoup plus de chaleur.", "Que filtre l’ozone de haute altitude ?"],
    ["Le trou est percé par la chaleur du sol ; elle détruit l’ozone en montant", false, "Le trou vient de produits chlorés. Tu viens de voir leur chlore à l’œuvre.", "Qui détruisait l’ozone, à l’étape d’avant ?"]]) } },
{ cle: "deux-ozones", beat: 4, scene: "chaine", set: { lieu: "air", ti: "L’air, du sol à 35 km", su: "hauteurs hors échelle" }, sujet: "deux ozones",
  text: ["L’été, en ville, on respire aussi de l’ozone.", "Il se forme près du sol, avec les gaz des voitures et la lumière.", { t: "Que fait cet ozone-là ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Un item de 2025, au rattrapage :${cite("« L’ozone troposphérique est un gaz à effet de serre résultant de la pollution de l’air. »")}Réponse : <i>vrai</i>.` }, ...VF([
    ["Il irrite les poumons et retient de la chaleur", true, "Oui : le même gaz protège là-haut et pollue ici. C’est l’[[ozone-tropospherique|ozone troposphérique]]."],
    ["Il monte peu à peu et répare le trou d’ozone", false, "Il réagit et disparaît bien avant d’y arriver.", "À quelle altitude est la couche d’ozone ?"],
    ["Il arrête les ultraviolets et protège la ville", false, "Le filtre est là-haut. Près du sol, on respire surtout un polluant.", "Où se trouve cet ozone par rapport à ton nez ?"]]) } },
{ cle: "pluies", beat: 4, scene: "chaine", set: { lieu: "pluie", r: 0, ti: "Sous le vent d’une centrale", su: "" }, sujet: "les pluies acides",
  text: ["Une centrale brûle du charbon.", "Plus loin, sous le vent, la pluie est très acide : la forêt et la pêche en souffrent.", { t: "Quels gaz en sont la cause ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 700 }], apres: { html: `L’environnement et l’économie sont touchés. Un item de 2016, au rattrapage :${cite("« Les pluies acides résultent de l’augmentation du taux des oxydes d’azote et des oxydes de soufre dans l’atmosphère. »")}Réponse : <i>vrai</i>.` }, ...VF([
    ["Les oxydes de soufre et d’azote des fumées", true, "Oui : dans l’eau du nuage, ils donnent des acides. C’est la [[pluie-acide|pluie acide]]."],
    ["Le CO₂ des fumées, qui est bien plus abondant", false, "Il la rend un peu acide, partout. Ici elle l’est bien plus : le charbon contient aussi du soufre.", "Quels autres gaz sortent d’un charbon qui n’est pas pur ?"],
    ["Les CFC et le chlore contenus dans les fumées", false, "Eux attaquent l’ozone, en altitude.", "Où as-tu rencontré les CFC : dans une fumée de charbon ?"]]) } },
{ cle: "halte", beat: 4, scene: "bac", set: { jeu: "relier", n: 0, ti: "Trois causes, trois effets", su: "" }, ctl: "relier", need: () => S.clLi.halte.n >= PAIRES.length, needLabel: "Relie les trois groupes", sujet: "trois gaz, trois problèmes",
  text: ["Un court rappel.", "Tu connais maintenant trois problèmes de l’air.", { t: "Donne à chaque groupe de gaz son effet.", fort: true }] },

/* ===== 5. l'énergie et l'atome ===== */
{ cle: "electricite", beat: 5, scene: "barres", tag: "Sciences Physiques, 2017 rattrapage", set: { jeu: "elec", ti: "L’électricité du monde, en 2006", su: "document 1 ; figure b : valeurs lues" }, ctl: "chaine", need: chaineFaite("electricite"), needLabel: "Construis la relation", sujet: "de l’électricité à l’effet de serre", html: () => enonce("r17a"),
  text: ["« Montrez la relation entre l’effet de serre et la production d’électricité. » (1,5 pt)", { t: "Lis les deux figures, puis construis la relation.", fort: true }] },
{ cle: "sources", beat: 5, scene: "chaine", set: { lieu: "energies", ti: "Cinq énergies", su: "" }, sujet: "classer les énergies",
  text: ["Trois élèves classent ces énergies.", { t: "Quelle phrase est juste ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Un item de 2023, en session normale :${cite("« La production de l’énergie électrique dans une centrale nucléaire nécessite l’utilisation d’un carburant fossile. »")}<p>Réponse : <i>faux</i>.</p><p>Sur une feuille, définis <i>énergies renouvelables</i>.</p>${volet("Compare avec le corrigé (2020 normale, 0,5 pt)", cite("« sont des énergies qui se servent de sources naturelles non épuisables comme le soleil et le vent. »"))}` }, ...VF([
    ["La chaleur interne de la Terre est une énergie renouvelable", true, "Oui : c’est la [[geothermie|géothermie]]. On ne brûle rien, et elle se reconstitue."],
    ["Le gaz naturel est une énergie renouvelable", false, "<i>Naturel</i> ne veut pas dire renouvelable. Il a mis des millions d’années à se former.", "Combien de temps pour refaire du gaz ?"],
    ["L’uranium est une énergie fossile, comme le charbon", false, "C’est un minerai, en quantité limitée : ni fossile, ni renouvelable.", "Le charbon vient d’êtres vivants. Et l’uranium ?"]]) } },
{ cle: "irradie", beat: 5, scene: "chaine", set: { lieu: "fraises", r: 0, ti: "Des fraises et un compteur", su: "" },
  text: ["Certains noyaux sont instables : ils se désintègrent et émettent un rayonnement. C’est la [[radioactivite-naturelle|radioactivité]].", "Pour tuer les microbes, on expose des fraises à ce rayonnement, puis on les retire.", { t: "Que mesure ensuite un compteur posé dessus ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 700 }], apres: { html: `<p>Recevoir un rayonnement : [[irradiation|irradiation]]. Porter ou avaler de la matière radioactive : [[contamination|contamination]].</p>Trois usages de la radioactivité, au corrigé de 2016 :${cite("« Diagnostic des maladies : domaine médical. »", "« Production de l’énergie : station nucléaire. »", "« Stérilisation des aliments. »")}` }, ...BET([
    ["Beaucoup : elles sont devenues radioactives", "Être éclairé par une lampe ne transforme pas en lampe. Le rayonnement est passé, la source est restée."],
    ["Autant que sur des fraises ordinaires", "Oui : un peu, comme tout aliment. Elles ont reçu un rayonnement, pas de matière radioactive.", 1],
    ["Rien : une fraise n’est jamais radioactive", "Tout aliment l’est un peu, naturellement. Mais tu as raison sur un point : la boîte n’y a rien ajouté."]]) } },
{ cle: "iode", beat: 5, scene: "chaine", set: { lieu: "village", r: 0, ti: "Loin de la centrale", su: "" }, sujet: "de l’accident à la santé",
  text: ["En 1986, l’accident de Tchernobyl disperse de l’iode radioactif.", "Des enfants l’accumulent dans la thyroïde, une glande du cou.", { t: "Comment est-il arrivé jusqu’à eux, si loin ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1200 }], apres: { html: `Un item de 2023, en session normale :${cite("« L’exposition aux rayonnements ionisants, provenant de la désintégration des radioéléments, peut provoquer le cancer. »")}Réponse : <i>vrai</i>.` }, ...VF([
    ["Il est tombé sur l’herbe, puis passé dans le lait", true, "Oui : une contamination, par la chaîne alimentaire."],
    ["Le rayonnement de la centrale a voyagé jusqu’à eux", false, "À cette distance, l’air l’a arrêté depuis longtemps. C’est la matière qui a voyagé.", "Qu’est-ce que le vent peut transporter ?"],
    ["Ils ont côtoyé des personnes déjà irradiées", false, "Une personne irradiée n’est pas une source. Cherche ce qui est entré dans leur corps.", "Qu’est-ce que ces enfants ont pu avaler ?"]]) } },
{ cle: "demi-vie", beat: 5, scene: "decroit", set: { jeu: "cesium", tr: 0, ti: "Du césium 137", su: "" }, sujet: "ce qui reste",
  text: ["Le césium 137 a une [[demi-vie|demi-vie]] de 30 ans.", "On part d’une quantité donnée.", { t: "Que reste-t-il après 60 ans ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { tr: 0.8 }, d: 3000 }], apres: { html: `Un item de 2019, au rattrapage :${cite("« La demi-vie est le temps au bout duquel toute la matière radioactive est désintégrée. »")}Réponse : <i>faux</i>. <a href="/pilote/radioactivite">La leçon de physique sur la radioactivité</a> dit d’où vient cette loi.` }, ...VF([
    ["Un quart de la quantité", true, "Oui : la moitié, puis la moitié de la moitié."],
    ["Rien de mesurable", false, "Deux moitiés ne se retirent pas du même tas : la seconde se prend sur ce qui reste.", "Combien en reste-t-il après 30 ans ?"],
    ["La moitié de la quantité", false, "C’est ce qui reste après 30 ans. Il s’en passe encore 30.", "Combien de demi-vies dans 60 ans ?"]]) } },
{ cle: "dechets", beat: 5, scene: "decroit", set: { jeu: "futs", n: 0, ti: "Trois fûts, gardés 300 ans", su: "" }, ctl: "dechets", need: chaineFaite("dechets"), needLabel: "Relie, puis assemble", sujet: "le problème des déchets nucléaires",
  text: ["On garde trois déchets pendant 300 ans.", { t: "Que reste-t-il de chacun ?", fort: true }] },
{ cle: "proteger", beat: 5, scene: "chaine", set: { lieu: "site", r: 0, ti: "Deux dangers, deux chemins", su: "" }, sujet: "réduire les effets du nucléaire",
  text: ["Une bonne mesure coupe une flèche.", "Il en faut une après un accident, une autre pour les déchets.", { t: "Quelle paire convient ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["Interdire le lait touché, et confiner les déchets loin des nappes", true, "Oui : deux flèches coupées. La première coûte cher aux éleveurs : l’économie est touchée aussi."],
    ["Faire bouillir le lait touché, et diluer les déchets dans un fleuve", false, "La chaleur ne change pas un noyau, et diluer répand la matière.", "L’ébullition détruit-elle un atome d’iode ?"],
    ["Interdire le lait touché, et planter des arbres près des déchets", false, "La première est bonne. Les arbres absorbent du CO₂ ; ils n’arrêtent pas des noyaux radioactifs.", "Quelle flèche coupent les arbres ?"]]) } },
{ cle: "balance", beat: 5, scene: "bac", tag: "Sciences Physiques, 2021 rattrapage", set: { jeu: "balance", av: 0, da: 0, ho: 0, ti: "L’énergie nucléaire", su: "" }, ctl: "balance", need: () => S.clBa.n >= CARTES.length, needLabel: "Range les huit cartes", sujet: "avantages et dangers",
  text: ["« Citez les avantages et les dangers de l’utilisation des matières radioactives dans la production de l’énergie nucléaire. » (1 pt)", "La question parle de <i>production d’énergie</i>.", { t: "Range chaque carte.", fort: true }] },

/* ===== 6. au bac ===== */
{ cle: "bac-nucleaire", beat: 6, scene: "table", tag: "Sciences Physiques, 2017 rattrapage", set: { T: "accident", hr: [], hl: 0 }, sujet: "déduire des effets", html: () => enonce("r17c"),
  text: ["La question 3 demande les effets de l’énergie nucléaire. (1 pt)", "En haut, la figure a : l’activité rejetée, en pétabecquerels (PBq). En bas, la figure b.", { t: "Quelle réponse utilise les deux ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (1 pt) :${cite("« L’utilisation d’énergie nucléaire compte un risque de la libération des éléments radioactifs (iode et césium) ce qui entraine de graves conséquences sur l’environnement (pollution nucléaire) et la santé humaine : élévation de cas de cancers et de la morbidité »")}<p>Le sujet écrit « goitre » : c’est le cancer de la thyroïde. Ces nombres sont ceux du sujet. En 2005, un rapport publié par l’OMS estimait jusqu’à 4000 décès, pour les seules personnes les plus exposées.</p>` }, ...VF([
    ["Un accident libère de l’iode et du césium → pollution, cancers et décès", true, "Oui : environnement et santé, reliés par la même cause."],
    ["Un accident provoque des milliers de cancers → une partie des malades en meurt", false, "C’est la figure b seule. D’où viennent ces cancers ?", "Que dit la figure a ?"],
    ["Un accident libère de l’iode et du césium → bien plus à Tchernobyl qu’à Fukushima", false, "C’est la figure a seule. Et leurs effets sur les vivants ?", "Quel mot de la question parle de conséquences ?"]]) } },
{ cle: "opinion", beat: 6, scene: "table", tag: "Sciences Physiques, 2020 rattrapage", set: { T: "cfc", hr: [], hl: 0 }, ctl: "chaine", need: chaineFaite("opinion"), needLabel: "Construis ta réponse", sujet: "justifier une opinion", html: () => enonce("r20c"),
  text: ["« […] exprimez votre opinion sur l’efficacité de la décision prise par les pays producteurs de CFC. Justifiez votre réponse. » (1,5 pt)", "Un avis, puis une donnée de chaque document.", { t: "Construis ta réponse.", fort: true }] },
{ cle: "seul-opinion", beat: 6, scene: "table", tag: "Sciences Physiques, 2017 rattrapage", set: { T: "choix", hr: [], hl: 0 }, ctl: "feuille", need: () => !!S.clF["seul-opinion"], needLabel: "Écris d’abord", sujet: "donner son avis, avec des données", html: () => enonce("r17d"),
  text: ["On te demande ton opinion sur les choix énergétiques du Maroc, comparés au nucléaire d’autres pays. (1 pt)", "Les deux positions sont acceptées, si elles sont justifiées.", { t: "Écris ton opinion sur une feuille.", fort: true }] },
{ cle: "mesures", beat: 6, scene: "bac", tag: "Sciences Physiques, 2025 rattrapage", set: { jeu: "vide", ti: "Première partie, question II", su: "" }, sujet: "réduire l’effet du CO₂",
  text: ["« Citer deux solutions permettant de réduire l’impact de la pollution par le CO2 sur l’environnement. » (1 pt)", "Écris tes deux solutions sur une feuille.", { t: "Puis choisis la paire qui convient entièrement.", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,5 pt chacune) :${cite("« Utilisation des énergies renouvelables. »", "« Plantation des arbres ( Augmenter la superficie des espaces verts) »")}<p>Il accepte d’autres solutions : « telles que ».</p>` }, ...VF([
    ["Des énergies renouvelables, et des arbres plantés", true, "Oui : moins d’émissions, et plus d’absorption."],
    ["Des arbres plantés, et des filtres à soufre", false, "Les arbres, oui. Le soufre, c’est la pluie acide.", "Quel gaz chaque solution vise-t-elle ?"],
    ["Des énergies renouvelables, et plus aucun CFC", false, "La première, oui. Mais les CFC ne sont pas du CO₂ : on les a surtout interdits pour l’ozone.", "Quel gaz chaque solution vise-t-elle ?"]]) } },
{ cle: "bac-redige", beat: 6, scene: "table", cadreToile: [20, 120, 960, 540], tag: "Sciences Physiques, 2024 normale", set: { T: "reservoirs", hr: [], hl: 0, nu: 1 }, sujet: "exploiter deux figures pour déduire", html: () => enonce("n24q2", true),
  text: ["Une question que nous avions sautée, dans le sujet sur l’océan.", { t: "Rédige : ce que dit chaque figure, puis ta déduction.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Figure (a) : suis le carbone depuis l’air. Il y a deux chemins : raconte les deux jusqu’au bout.", "Figure (b) : compare les quatre lignes. Ta déduction doit s’appuyer sur les deux figures."],
    lignes: [
      { t: "Figure (a). J’ai écrit que le CO₂ de l’air se dissout dans l’eau, puis que les algues l’assimilent et que du calcaire se forme.", p: 0.25 },
      { t: "Figure (a). J’ai écrit que la matière organique et le calcaire se déposent dans les sédiments.", p: 0.25 },
      { t: "Figure (b). J’ai écrit que la lithosphère stocke de loin le plus de carbone.", p: 0.25 },
      { t: "J’ai déduit que le lieu final de stockage est la lithosphère, c’est-à-dire les sédiments.", p: 0.25 }],
    note: "Le corrigé donne 0,5 pt à la figure (a), 0,25 pt à la figure (b) et 0,25 pt à la déduction. Le partage de la figure (a) est le nôtre. « Lithosphère » ou « sédiments » : les deux se valent." } },

/* ===== 7. bilan ===== */
{ cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Ces 33 degrés viennent de quelques gaz de l’air. Ils nous gardent au chaud, et nous en ajoutons.", { t: "Tu sais maintenant relier des figures, proposer une hypothèse et justifier un avis.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  "effet-serre": { t: "effet de serre", d: "Au bac : « Phénomène naturel qui résulte de la rétention d’une partie des rayons infrarouges par certains gaz de l’atmosphère et qui permet de maintenir une température convenable à la vie sur terre. » (2024, normale)" },
  "gaz-serre": { t: "gaz à effet de serre", d: "Un gaz qui absorbe une partie des infrarouges du sol : vapeur d’eau, CO₂, méthane, CFC, protoxyde d’azote N₂O (pas celui des pluies acides), ozone. À masse égale, le méthane réchauffe bien plus que le CO₂, mais il y en a beaucoup moins." },
  methanogene: { t: "méthanogène", d: "Un microbe qui produit du méthane, là où il n’y a pas de dioxygène : marais, rizières, décharges." },
  methanotrophe: { t: "méthanotrophe", d: "Une bactérie qui se nourrit de méthane. Elle a besoin de dioxygène, et elle rejette du CO₂." },
  pergelisol: { t: "pergélisol", d: "Un sol qui reste gelé toute l’année, surtout dans l’Arctique. Au-dessus, une couche mince dégèle l’été : la couche active." },
  cfc: { t: "CFC", d: "Des gaz fabriqués par l’Homme, utilisés autrefois dans les réfrigérateurs et les aérosols. En haute altitude, les ultraviolets en détachent du chlore." },
  "ozone-tropospherique": { t: "ozone troposphérique", d: "L’ozone de l’air que l’on respire, dans les quinze premiers kilomètres au plus. C’est un polluant. Celui de la couche d’ozone est plus haut, dans la stratosphère." },
  "pluie-acide": { t: "pluie acide", d: "Une pluie rendue acide par les oxydes de soufre et d’azote de l’air. Elle abîme les forêts, les lacs et les bâtiments." },
  captage: { t: "captage du CO₂", d: "Au bac : une technique « qui consiste à capter le CO₂ lors de sa production par les usines puis à le stocker dans les sédiments profonds. » (2024, normale)" },
  "radioactivite-naturelle": { t: "radioactivité", d: "Des noyaux instables se transforment en émettant un rayonnement. Il en existe partout, dans les roches, dans l’air et dans ton corps ; d’autres sont fabriqués." },
  irradiation: { t: "irradiation", d: "Recevoir un rayonnement venu d’une source. Quand on s’éloigne de la source, cela s’arrête." },
  contamination: { t: "contamination", d: "Avoir de la matière radioactive sur soi ou en soi. On l’emporte avec soi, et elle continue d’émettre." },
  "demi-vie": { t: "demi-vie", d: "Le temps au bout duquel il reste la moitié des noyaux radioactifs. Un sujet la dit utile pour dater des fossiles : on date en fait des roches ou des restes." },
  "dechets-nucleaires": { t: "déchets nucléaires", d: "Des matières radioactives dont on n’a plus l’usage. On les classe selon leur activité et leur durée de vie, puis on les isole. Au bac, le type B : faible activité, longue durée de vie." },
  geothermie: { t: "géothermie", d: "On utilise la chaleur interne de la Terre pour chauffer, ou pour produire de l’électricité." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["rayons", "rappel"], "le rayonnement que les gaz retiennent", "l’exercice 1"],
  [["riziere", "solutions", "methanotrophes"], "le maillon commun", "l’exercice 2"],
  [["hypothese", "captage"], "problème, hypothèse, description", "l’exercice 3"],
  [["ozone-ou-serre", "pluies", "mesures", "sources"], "un gaz ou une énergie pour une autre", "l’exercice 4"],
  [["demi-vie", "iode", "proteger"], "ce qui reste, ce qui voyage", "l’exercice 5"],
  [["bac-nucleaire"], "une réponse avec toutes les figures", "l’exercice 6"],
  [["deux-ozones"], "les deux ozones", "l’exercice 7"],
  [["cycle"], "le chlore, qui recommence", "l’exercice 8"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("gelee") != null) paris.push(ctx.rep("gelee") === 1 ? "tu avais vu que ces 33 degrés sont naturels" : "l’origine des 33 degrés t’a surpris");
  if (ctx.rep("tyndall") != null) paris.push(ctx.rep("tyndall") === 1 ? "tu avais trouvé les gaz de Tyndall" : "les gaz de Tyndall t’ont surpris");
  if (ctx.rep("ocean") != null) paris.push(ctx.rep("ocean") === 1 ? "tu savais que l’eau froide dissout mieux un gaz" : "le verre d’eau froide t’a surpris");
  if (ctx.rep("irradie") != null) paris.push(ctx.rep("irradie") === 1 ? "tu avais prévu le compteur sur les fraises" : "les fraises t’ont surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="cl-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="cl-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="cl-res">Dans les exercices, d’autres figures et d’autres isotopes t’attendent.</p><a class="lien-exos" href="/pilote/climat/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Les quatre gestes</div><ol><li>Plusieurs figures : trouve le maillon commun.</li><li>Un problème : une question.</li><li>Une hypothèse : une cause possible.</li><li>Une opinion : un avis et deux données.</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const suivantLibre = (sel) => { const s = root.querySelector(`${sel}:not([disabled])`); if (s) s.focus({ preventScroll: true }); };
const versSuivant = () => { const n = $("#next"); if (n) n.focus({ preventScroll: true }); };
/** les fiches de mots, dans un texte posé par un contrôle */
function fiches(h) { return h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, c, t) => (mots[c] ? `<button type="button" class="mot" data-mot="${c}" aria-expanded="false">${t || c}</button>` : t || c)); }

/** une chaîne, ou une phrase, à construire maillon par maillon ; un maillon faux se grise et reçoit un indice */
const CHAINE_HTML = `<div id="clpose"></div><p class="ctl-note" id="cldit" aria-live="polite"></p><div class="ctl cl-pile" id="clchx" role="group" aria-label="Les morceaux à choisir"></div><div class="cl-suite" id="clfin"></div>`;
function monterChaine(st) {
  const C = CHAINES[st.cle], Z = S.clCh[st.cle], V = C.V || [], nM = C.M.length, tous = [...C.M, ...V.map((x) => x[0]), ...C.X.map((x) => x[0])], sc = scenes[st.scene];
  const rang = (i) => (i < nM ? i : i < nM + V.length ? V[i - nM][1] : -1);
  const attendus = () => (C.libre ? C.libre(Z.pose.map(rang)) : [Z.pose.length]);
  const sync = (msg, rate) => {
    const fini = Z.pose.length >= nM, li = (t, c = "") => `<li${c ? ` class="${c}"` : ""}>${t}</li>`;
    const L = [...(C.debut ? [li(C.debut)] : []), ...Z.pose.map((i) => li(tous[i])), ...(fini && C.fin ? [li(C.fin)] : []), ...(fini && C.retour ? [li(`↺ ${C.retour}`, "cl-retour")] : [])];
    const dit = $("#cldit"), pile = $("#clchx"); pile.before(dit);
    $("#clpose").innerHTML = !L.length ? "" : ty(C.phrase ? `<p class="cl-phrase">${Z.pose.map((i) => tous[i]).join(" ")}${fini ? "" : " …"}</p>` : C.oui ? `<ul class="cl-chaine cl-idees">${L.join("")}</ul>` : `<ol class="cl-chaine">${L.join("")}</ol>`);
    $("#cldit").innerHTML = ty(msg || (fini ? "" : C.ouvre || (C.phrase ? "Choisis le premier morceau." : C.debut ? "Choisis le maillon suivant." : "Choisis le premier maillon.")));
    $("#clchx").innerHTML = fini ? "" : C.ordre.filter((i) => !Z.pose.includes(i) && !(rang(i) >= 0 && Z.pose.map(rang).includes(rang(i)))).map((i) => `<button type="button" class="ctl-btn cl-choix" data-m="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(tous[i])}</button>`).join("");
    $("#clfin").innerHTML = fini ? fiches(ty(typeof C.suite === "function" ? C.suite() : C.suite)) : "";
    // le retour d'une erreur se lit sous la carte touchée : plus haut, la figure le cacherait au téléphone
    const touche = rate == null ? null : pile.querySelector(`[data-m="${rate}"]`); if (touche) touche.after(dit);
    root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => clic(+b.dataset.m)));
  };
  const clic = (i) => {
    if (rang(i) >= 0 && attendus().includes(rang(i))) {
      Z.pose.push(i); Z.ko = new Set([...Z.ko].filter((j) => rang(j) < 0)); const p = C.P && C.P[Z.pose.length - 1], fini = Z.pose.length >= nM;
      if (p) { garder(st, p); ctx.stop(); ctx.tween(sc, p, 900); }
      sync(fini ? (C.phrase ? "<b>Ta phrase est complète.</b>" : C.retour ? "<b>La boucle est fermée.</b>" : C.oui ? "<b>Tes trois idées y sont.</b>" : "<b>Ta chaîne est complète.</b>") : C.oui ? `${C.oui[rang(i)]} Encore une figure.` : "Oui. Et ensuite ?"); ctx.majNav();
    } else { Z.ko.add(i); sync(rang(i) < 0 ? C.X[i - nM - V.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`, i); }
    if (Z.pose.length >= nM) versSuivant(); else suivantLibre("[data-m]");
  };
  sync(Z.pose.length && Z.pose.length < nM ? "Et ensuite ?" : "");
}

/** des paires : la scène montre la cause en cours et garde les paires faites */
const RELIER_HTML = `<p class="ctl-note" id="clrd" aria-live="polite"></p><div class="ctl cl-pile" id="clrx" role="group" aria-label="Les réponses"></div><div class="cl-suite" id="clrf"></div>`;
function monterRelier(st, { P, ordre, question, faux, bien, suite, apres }) {
  const Z = S.clLi[st.cle], sc = scenes[st.scene], N = P.length;
  const sync = (msg) => {
    const fini = Z.n >= N;
    $("#clrd").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : question(P[Z.n])));
    $("#clrx").innerHTML = fini ? "" : ordre.filter((i) => i >= Z.n).map((i) => `<button type="button" class="ctl-btn cl-choix" data-r="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(P[i].mesure)}</button>`).join("");
    $("#clrf").innerHTML = fini && suite ? ty(suite) : "";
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

const CTL = {
  chaine: { html: () => CHAINE_HTML, init: monterChaine },
  // la figure-clé : amener la température à 15 °C, puis prévoir la suite
  regler: { html: () => ty(`<p class="ctl-note" id="cldit" aria-live="polite"></p><div class="ctl cl-regle"><button type="button" class="ctl-btn alt" id="clmontre" hidden disabled>Montre-moi</button><button type="button" class="cl-pas" id="clmoins" aria-label="Moins de gaz">−</button><label class="cl-cur"><span>Gaz à effet de serre</span><input type="range" id="clrj" min="0" max="100" step="1" value="0"></label><button type="button" class="cl-pas" id="clplus" aria-label="Plus de gaz">+</button><button type="button" class="ctl-btn" id="clvalid">Valider</button></div><div class="ctl cl-pile" id="clchx" role="group" aria-label="Ta réponse"></div><div class="cl-suite" id="clfin"></div>`),
    init(st) {
      const sc = scenes.serre, r = $("#clrj"), G = S.clRg, BON = 77, PLUS = 80, T = (v) => temperature(v / 100);
      const OPT = [["Elle monte", ""], ["Elle baisse", "Ces gaz renvoient de la chaleur vers le sol. En ajouter, est-ce en renvoyer moins ?"], ["Elle ne bouge pas", "Tu viens de déplacer le curseur : la température a-t-elle bougé ?"]];
      const dire = (v) => r.setAttribute("aria-valuetext", `température moyenne au sol : ${degres(T(v))}`);
      const poser = (v) => { const x = clamp(Math.round(v), 0, 100); ctx.stop(); garder(st, { a: x / 100 }); Object.assign(sc.p, st.base); sc.render(); r.value = String(x); dire(x); };
      const voir = () => {
        const b = $("#clmontre"), on = !G.fini && G.err >= 2, bloque = G.fini && !G.q; b.hidden = !on; b.disabled = !on; $("#clvalid").hidden = G.fini; $("#clvalid").disabled = G.fini;
        r.disabled = bloque; $("#clmoins").disabled = bloque; $("#clplus").disabled = bloque;
        $("#cldit").innerHTML = ty(G.dit);
        $("#clchx").innerHTML = bloque ? OPT.map(([t], i) => `<button type="button" class="ctl-btn cl-choix" data-q="${i}"${G.ko.has(i) ? " disabled" : ""}>${t}</button>`).join("") : "";
        $("#clfin").innerHTML = G.q ? ty(`<p>L’effet de serre est naturel ; notre pollution l’augmente.</p><p>Un item de 2019, au rattrapage :</p>${cite("« L’effet de serre est le résultat de la pollution de l’air par : »")}<p>Réponse attendue : <i>le méthane</i>. Le sujet parle ici du gaz ajouté par la pollution.</p><p>Le curseur est à toi.</p>`) : "";
        root.querySelectorAll("[data-q]").forEach((q) => q.addEventListener("click", () => { const i = +q.dataset.q;
          if (i === 0) { G.q = true; G.dit = `Oui : elle monte. Ici, ${degres(T(PLUS))}.`; garder(st, { a: PLUS / 100 }); r.value = String(PLUS); dire(PLUS); ctx.stop(); ctx.tween(sc, { a: PLUS / 100 }, 1400); voir(); ctx.majNav(); versSuivant(); }
          else { G.ko.add(i); G.dit = OPT[i][1]; voir(); suivantLibre("[data-q]"); } }));
      };
      const reussi = (aide) => { G.fini = true; G.dit = `${aide ? "" : "Oui. "}Voilà notre Terre, à 15 °C : l’air retient une grande part des infrarouges.<br><b>On ajoute encore un peu de ces gaz. Que fait la température ?</b>`; voir(); suivantLibre("[data-q]"); };
      r.addEventListener("input", () => poser(+r.value));
      $("#clmoins").addEventListener("click", () => poser(+r.value - 1)); $("#clplus").addEventListener("click", () => poser(+r.value + 1));
      $("#clvalid").addEventListener("click", () => { if (G.fini) return; const t = Math.round(T(+r.value)); if (t === 15) return reussi(false); G.err++; G.dit = t < 15 ? `${degres(t)} : trop froid. Ajoute de ces gaz.` : `${degres(t)} : trop chaud. Enlèves-en.`; voir(); });
      $("#clmontre").addEventListener("click", () => { if (G.fini) return; ctx.stop(); garder(st, { a: BON / 100 }); r.value = String(BON); dire(BON); ctx.tween(sc, { a: BON / 100 }, 1200); reussi(true); });
      const v0 = Math.round(st.base.a * 100); r.value = String(v0); dire(v0); voir();
    } },
  // un calcul à écrire : les erreurs reconnues reçoivent leur retour
  nombre: { html: () => ty(`<p class="ctl-note" id="cldit" aria-live="polite"></p><form class="ctl cl-form" id="clform" novalidate><button type="button" class="ctl-btn alt" id="clmontre" hidden disabled>Montre-moi</button><input type="text" inputmode="text" autocomplete="off" id="clnb" class="cl-nb" aria-label="Méthane libéré en 1986, en tonnes par an"><label for="clnb">tonnes par an</label><button type="submit" class="ctl-btn">Vérifier</button></form><div class="cl-suite" id="clfin"></div>`),
    init() {
      const G = S.clNb, V = methane(RIZIERES[1986].ha), V50 = methane(RIZIERES[1950].ha), pres = (x, y, tol = 0.02) => Math.abs(x - y) <= tol * y;
      const lire = (s) => { const t = String(s).replace(/[\s\u00a0\u202f]/g, "").replace(",", "."); return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
      const voir = () => { const b = $("#clmontre"), on = !G.fini && G.err >= 2; b.hidden = !on; b.disabled = !on; $("#cldit").innerHTML = ty(G.dit); $("#clform").hidden = G.fini;
        $("#clfin").innerHTML = G.fini ? ty(`<p>En 1950 : ${fr(V50)} t. Dix fois moins de surface, dix fois moins de méthane.</p><p class="cl-note">Ces surfaces sont celles du sujet.</p>`) : ""; };
      const fini = (aide) => { G.fini = true; G.dit = `${aide ? "" : "Oui : "}${fr(RIZIERES[1986].ha)} × ${fr(METHANE_HA)} = <b>${fr(V)}</b> tonnes par an.`; voir(); ctx.majNav(); };
      $("#clform").addEventListener("submit", (e) => { e.preventDefault(); if (G.fini) return; const x = lire($("#clnb").value);
        if (Number.isFinite(x) && pres(x, V)) return fini(false);
        G.err++;
        G.dit = !Number.isFinite(x) ? "Écris un nombre entier, sans unité." : pres(x, RIZIERES[1986].ha / METHANE_HA) ? "Tu as divisé. Chaque hectare ajoute 0,6 tonne : on multiplie." : pres(x, V50) ? "C’est le résultat de 1950, avec 200 000 ha." : [10, 100, 1000, 0.1, 0.01, 0.001].some((k) => pres(x, V * k)) ? "Compte les zéros de la surface : il y en a six." : "Multiplie la surface par la quantité libérée par un hectare."; voir(); });
      $("#clmontre").addEventListener("click", () => { if (!G.fini) fini(true); });
      voir();
    } },
  relier: { html: () => RELIER_HTML, init: (st) => monterRelier(st, { P: PAIRES, ordre: [2, 0, 1], question: (p) => `<b>${p.cause[0].toUpperCase()}${p.cause.slice(1)}…</b>`, faux: "Cet effet existe, mais il vient d’un autre gaz.", bien: "<b>Trois causes, trois effets.</b>",
    suite: `<p><b>Tu peux t’arrêter ici.</b> La leçon garde ta place sur cet appareil. Au retour, ce petit rappel te remettra en route.</p><p>Il reste l’énergie, l’atome, et quatre questions du bac.</p>` }) },
  // les trois fûts, puis le problème à poser
  dechets: { html: () => `${RELIER_HTML}<div id="clsuite" hidden><p class="cl-res">Et le problème que cela pose ? Assemble la question.</p>${CHAINE_HTML}</div>`,
    init: (st) => monterRelier(st, { P: RESTES, ordre: [1, 2, 0], question: (p) => `Après 300 ans, <b>${p.cause}</b> : que reste-t-il ?`, faux: "Compte les demi-vies dans 300 ans.", bien: "<b>Trois déchets, trois durées.</b> Pour le césium, dix demi-vies : on divise par 2, dix fois de suite.", apres: () => { $("#clsuite").hidden = false; monterChaine(st); } }) },
  // huit cartes, trois places
  balance: { html: () => `<p class="ctl-note" id="cldit" aria-live="polite"></p><div class="ctl cl-pile cl-trois" id="clchx" role="group" aria-label="Où ranger la carte"></div><div class="cl-suite" id="clfin"></div>`,
    init(st) {
      const Z = S.clBa, sc = scenes.bac, N = CARTES.length;
      const sync = (msg) => {
        const fini = Z.n >= N, c = CARTES[Z.n];
        $("#cldit").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : `Carte ${Z.n + 1} sur ${N} : <b>${c.t}</b>`));
        $("#clchx").innerHTML = fini ? "" : BACS.map(([k, t]) => `<button type="button" class="ctl-btn cl-choix" data-b="${k}"${Z.ko.has(k) ? " disabled" : ""}>${t}</button>`).join("");
        $("#clfin").innerHTML = fini ? ty(`Le corrigé attend deux avantages (0,5 pt) et deux dangers (0,5 pt), parmi :${cite("« Faible cout de production »", "« pas de libération des gaz à effet de serre »")}<p>Le corrigé de 2017 dit aussi que cette production « est importante ».</p>${cite("« Pollution nucléaire résultant des explosions »", "« Pollution thermique de l’environnement des réacteurs nucléaires »", "« difficulté de se débarrasser des déchets nucléaires »")}<p>Le coût dépend des pays et des époques : cette réponse est celle du corrigé.</p>`) : "";
        root.querySelectorAll("[data-b]").forEach((b) => b.addEventListener("click", () => {
          const k = b.dataset.b, cc = CARTES[Z.n];
          if (k === cc.bac) { Z.n++; Z.ko = new Set(); const v = { [k]: CARTES.slice(0, Z.n).filter((x) => x.bac === k).length }; garder(st, v); ctx.stop(); ctx.tween(sc, v, 600); sync(Z.n >= N ? "<b>Les huit cartes sont rangées.</b>" : "Oui."); ctx.majNav(); }
          else { Z.ko.add(k); sync(cc.r[k]); }
          if (Z.n < N) suivantLibre("[data-b]"); else versSuivant();
        }));
      };
      sync("");
    } },
  // la réponse s'écrit sur une feuille, puis se compare
  feuille: { html: () => `<div class="ctl" id="clecrit"><button type="button" class="ctl-btn">J’ai écrit mon opinion</button></div><div class="cl-suite" id="clfin"></div>`,
    init(st) {
      const montrer = () => { $("#clecrit").innerHTML = ""; $("#clfin").innerHTML = ty(`${liste(["mon avis, en une phrase", "une donnée sur le CO₂ ou les énergies renouvelables", "une donnée sur le nucléaire : son CO₂, ou son risque", "un mot de liaison : <i>car</i>, <i>donc</i>, <i>mais</i>"], "Coche ce que ta réponse contient")}<p>Il manque une case ? Ajoute-la à ta copie avant de continuer.</p>${volet("Deux exemples, deux avis", `<p>L’exemple du corrigé, pas la seule réponse (1 pt) :</p>${cite("« La production d’électricité par les centrales nucléaires est importante, mais les dangers qui peuvent surgir suite aux accidents au niveau de ces centrales sont énormes sur l’environnement et la santé de l’homme, c’est pourquoi le Maroc a adopté une stratégie énergétique basée sur les énergies renouvelables, ces dernières même si elles ne produisent pas autant d’énergie que les centrales nucléaires, elles offrent une énergie propre qui ne présente aucun danger sur l’environnement et la santé de l’homme. »")}<p>Un exemple de la leçon, qui défend l’autre avis :</p>${cite(`Le choix du nucléaire se défend aussi : d’après le document 1, il émet très peu de CO₂. Or, d’après le document 2, les énergies fossiles donnent encore ${MAROC[2015]} % de l’électricité du Maroc en 2015. Mais le document 3 montre le risque d’un accident : il demande donc une surveillance très stricte.`)}<p>Les deux ont un avis, des données et une liaison.</p>`)}${volet("Le corrigé de la question 2, sur le Maroc", cite("« réduction de la production d’électricité de ressource fossiles (figure a) »", "« élévation de l’apport des énergies renouvelables par la construction des parcs éoliens et des centrales solaires (figure b), → ceci permettra au Maroc de diminuer ses émissions de CO2. »"))}`); };
      if (S.clF[st.cle]) return montrer();
      $("#clecrit button").addEventListener("click", () => { S.clF[st.cle] = true; montrer(); ctx.majNav(); versSuivant(); });
    } },
  // la copie, ligne à ligne, dans la police de l'interface
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("cl-ligne"); } }); } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  plain: (s) => s.replace(/CO₂/g, "C O 2").replace(/CH₄/g, "C H 4").replace(/O₃/g, "O 3").replace(/₂/g, " 2").replace(/Gt\/an/g, "gigatonnes par an").replace(/→/g, ", donc ").replace(/−/g, "moins ") };
});
}
