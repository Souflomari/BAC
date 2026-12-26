/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La molécule jamais vue » : la réponse immunitaire spécifique (SVT, 2ᵉ Bac, filière SVT), format v3.
 * Plan d'auteur : docs/refonte/specs/immunite-reponse.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * docs/sujets/svt/epreuve-{2016-normale,2017-normale,2017-rattrapage,2022-normale,2022-rattrapage,2023-rattrapage,2024-normale,2024-rattrapage,2026-normale}-filiere-svt.md.
 *
 * Neuf parties : l'énigme, ce qu'il faut savoir, Nossal et la figure-clé, l'anticorps, les lymphocytes T, un sujet entier, la mémoire, le bac, le bilan.
 * Les scènes : immunite-reponse-scenes-{a,b,c}.js ; les données et les règles : immunite-reponse-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./immunite-reponse-autrement";
import { outilsImmunite, CHAINE, LU, TRANSFERT, fr } from "./immunite-reponse-outils";
import { scenesA } from "./immunite-reponse-scenes-a";
import { scenesB } from "./immunite-reponse-scenes-b";
import { scenesC } from "./immunite-reponse-scenes-c";

const FIN = [
  ["L’antigène trouve la bonne cellule.", "Elle existait déjà. Puis elle se multiplie."],
  ["Un anticorps se fixe, il ne tue pas.", "Il agit dehors, jamais dans la cellule."],
  ["Un LTc lit le CMH et le peptide.", "Puis il perce la cellule infectée."],
  ["Les LT4 aident les LB et les LT8.", "Leur message : les interleukines."],
  ["La mémoire, ce sont des lymphocytes.", "La seconde réponse est rapide et forte."],
];

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

const O = outilsImmunite(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O, { FIN });

/* ---------- les énoncés : les questions mot pour mot, les données en bref ---------- */
const NOTE = "Les phrases entre guillemets sont celles du sujet ; le reste est résumé.";
const ENONCES = {
  nossal: { t: "L’énoncé (2023 rattrapage, exercice 4, questions 1 et 2)", d: `<p>« Gustav Nossal a injecté des bactéries des deux souches A et B à des rats. Après quelques jours il a prélevé des plasmocytes dans les ganglions lymphatiques proches du point d’injection. »</p><p>Dans quatre micropuits, « un seul plasmocyte auquel il a ajouté cinq à six bactéries de la souche A ». Puis il « introduit des bactéries de la souche B dans les micropuits « 2 » et « 4 » ».</p><p>« NB : Aucun contact membranaire n’est établi entre le plasmocyte et les bactéries des deux souches A et B à l’intérieur des micropuits. »</p><p>1. a. <b>Comparez</b> les résultats observés puis <b>déduisez,</b> en <b>justifiant</b> votre réponse, le type de la réponse immunitaire. <b>(0.5pt)</b></p><p>b. <b>Expliquer</b> les différences observées. <b>(0.5pt)</b></p><p>2. <b>Décrivez</b> les résultats de la figure b du document 2 et <b>dégagez</b> la caractéristique de la réponse immunitaire mise en évidence. <b>Justifiez</b> votre réponse. <b>(1pt)</b></p>`, n: NOTE },
  hema: { t: "L’énoncé (2022 normale, exercice 3, question 2)", d: `<p>« l’hémagglutinine est une protéine présente à la surface du virus de la grippe. Cette protéine lui permet de se fixer à un récepteur situé sur la cellule cible et ainsi de l’infecter. »</p><p><b>2. En exploitant</b> les données du document 2, <b>expliquez</b> le mode d’action des anticorps contre le virus de la grippe. <b>(0, 5 pt)</b></p>`, n: "Le document 2 est redessiné dans la scène." },
  lyse: { t: "L’énoncé (2022 normale, exercice 3, question 3)", d: `<p>« on cultive des cellules dermiques (de la peau) de souris saines ainsi que d’autres infectées par un virus (virus A ou virus B) dans des milieux de culture convenables »</p><p>« <b>NB : les souris origine des cellules dermiques et celles origine des Tc sont de même souche.</b> »</p><p><b>3. a.</b> En exploitant les résultats du document 3, <b>dégagez</b> les conditions de lyse des cellules dermiques par les Tc. <b>(0,75 pt)</b></p><p><b>b.</b> À partir des données du document 4, <b>expliquez</b> comment les lymphocytes T cytotoxiques (Tc) interviennent dans l’élimination des cellules infectées par le virus<b>.</b> <b>(0,75 pt)</b></p>`, n: "Le document 3 est le tableau de l’étape ; le document 4 est redessiné. Tc et LTc : la même cellule." },
  digeorge: { t: "L’énoncé (2022 rattrapage, exercice 4, début)", d: `<p>« Le syndrome de <b>Di George</b> est un déficit immunitaire, provoqué par un développement anormal du thymus. Ce déficit immunitaire est caractérisé par la survenue d’infections récurrentes et sévères, bactériennes et virales. Des analyses réalisées chez certains patients souffrant de ce déficit montrent une absence complète de lymphocytes T circulant, un taux normal de lymphocytes B et une concentration faible en anticorps sériques. »</p>`, n: "La question posée ici est la nôtre. La suite de la phrase du sujet vient après ta réponse." },
  lots: { t: "L’énoncé (2022 rattrapage, exercice 4, question 1)", d: `<p>« <b>NB :</b> Dans cette expérience, les GRM (globules rouges de mouton) jouent le rôle d’un antigène. L’agglutination indique le déroulement d’une réponse immunitaire. »</p><p><b>1- a.</b> A partir des données du document 1, <b>montrez</b> que la réponse immunitaire nécessite une coopération cellulaire. <b>(0,5 pt)</b></p><p><b>b. Déduisez</b> la nature de la réponse immunitaire mise en évidence. <b>Justifiez</b> votre réponse. <b>(0,5 pt)</b></p>`, n: "Le document 1 est le tableau de la scène. Irradiation : « destruction de tous les lymphocytes ». Une semaine après l’injection, on mêle une goutte de sérum à des GRM." },
  milieux: { t: "L’énoncé (2022 rattrapage, exercice 4, question 2)", d: `<p>« Ces cellules sont mises en culture en présence d’une substance, la PHA, qui joue le rôle d’antigène. Le sérum surnageant (sérum S) de cette culture est prélevé puis introduit dans des milieux de cultures de lymphocytes T ou B préalablement activées et qui ne se divisaient pas avant l’introduction du sérum S. »</p><p><b>2.</b> A partir des données du document 2, <b>montrez</b> comment se déroule la coopération cellulaire au cours de la réponse immunitaire. <b>Justifiez</b> votre réponse. <b>(0, 5 pt)</b></p>`, n: "Le document 2 est le tableau de la scène. Une remarque du sujet vient après ta réponse." },
  inter: { t: "L’énoncé (2022 rattrapage, exercice 4, question 3)", d: `<p>« Pour étudier le rôle des interleukines (substances secrétées par les lymphocytes T matures) dans la différenciation des lymphocytes B en plasmocytes, on met dans des milieux de culture des lymphocytes B avec des concentrations croissantes d’interleukines. Les lymphocytes B sont préalablement activés par contact avec un antigène. »</p><p><b>3- a.</b> En vous basant sur le graphique du document 3, <b>montrez</b> la relation entre la concentration des interleukines et la différenciation des lymphocytes B. <b>(0,5 pt)</b></p><p><b>b.</b> Sachant que les plasmocytes sont les cellules responsables de la production des anticorps, <b>expliquez</b> la survenue des infections virales et bactériennes, chez les personnes atteintes par le syndrome de Di George. <b>(1 pt)</b></p>`, n: "Le document 3 est la courbe de l’étape 3. a." },
  grippe: { t: "L’énoncé (2017 rattrapage, exercice 3, question 2)", d: `<p>« Le document 1 présente la réponse immunitaire contre le virus de la grippe chez des souris infectées pour la première fois par ce virus (figure a) et chez d’autres souris infectées pour la deuxième fois par le même virus (figure b). »</p><p>2. <b>Comparez</b> la réaction du système immunitaire lors d’une réponse immunitaire primaire et d’une réponse secondaire, et <b>déduisez</b>, en <b>justifiant</b> votre réponse, l’existence d’une mémoire immunitaire. (0,75 pts)</p>`, n: "Les deux figures sont redessinées, l’une au-dessus de l’autre." },
  cholera: { t: "L’énoncé (2017 rattrapage, exercice 3, question 3)", d: `<p>« Afin de déterminer les éléments responsables de la mémoire immunitaire, on présente Le document 2 qui montre les résultats d’une expérience de transfert de lymphocytes chez les souris. (Les souris numéro 2,3 et 4 n’ont jamais été en contact avec la bactérie responsable du choléra ou avec la toxine qu’elle produit). »</p><p>3. <b>Comparez</b> les résultats de l’expérience et <b>déduisez</b> les cellules responsables de la mémoire immunitaire. (0,75 pts)</p>`, n: "Le document 2 est résumé dans la scène." },
  aslo: { t: "L’énoncé (2024 normale, exercice 4, question 1)", d: `<p>« Au sein de l’organisme, les bactéries streptocoques libèrent une toxine appelée la streptolysine O, qui induit la lyse des globules rouges […]. Le système immunitaire réagit contre cette toxine par la libération des anticorps spécifiques appelés antistreptolysines O (ASLO). »</p><p>« on prélève le sérum de deux sujets <b>A</b> et <b>B</b> auquel on ajoute des globules rouges normaux et de la streptolysine O. »</p><p><b>1.</b> En vous basant sur les documents 1 et 2, <b>expliquez</b> les résultats du test chez le sujet A et chez le sujet B, puis <b>déduisez</b> lequel des sujets (A ou B) est infecté par les streptocoques. <b>(1pt)</b></p>`, n: "Le document 1 est redessiné. Le document 2 montre que la toxine agit en se fixant sur un récepteur du globule rouge." },
  aslo3: { t: "L’énoncé (2024 normale, exercice 4, question 3)", d: `<p>« on réalise des prélèvements réguliers du sang de la rate des souris du lot 4, et on procède à l’énumération (comptage) des lymphocytes B, des plasmocytes, et au dosage des anticorps ASLO. »</p><p><b>3.</b> En vous basant sur le document 4 et les données précédentes et vos connaissances : <b>a. Etablissez</b> la relation entre les variations du nombre de lymphocytes B, de plasmocytes et de la concentration des anticorps ASLO. <b>(0,75 pt)</b></p><p><b>b. Réalisez</b> un schéma de synthèse montrant comment les lymphocytes T et B interviennent dans la réaction immunitaire contre les bactéries streptocoques. <b>(1,25 pts)</b>.</p>`, n: "Les souris du lot 4 ont reçu des streptocoques, des lymphocytes B et des lymphocytes T." },
  thc1: { t: "L’énoncé (2024 rattrapage, exercice 4, question 1)", d: `<p>« Lot 1 (témoin) : souris non injectées par le THC. » « Lot 2 : souris injectées par le THC. »</p><p>« Les souris des deux lots sont soumises à une implantation de cellules tumorales non irradiées ».</p><p><b>1.</b> A partir du document 1, <b>décrivez</b> les résultats obtenus, et <b>proposez une hypothèse</b> déterminant l’effet du THC sur la réponse immunitaire. <b>(1pt)</b></p>`, n: "Le document 1 est résumé dans le tableau." },
  thc4: { t: "L’énoncé (2024 rattrapage, exercice 4, question 4)", d: `<p>« Le document 4 présente un modèle explicatif de la coopération cellulaire lors d’une réponse immunitaire anti- tumorale précisant l’intervention de IFN γ. »</p><p><b>4.</b> En vous aidant du document 4 et des données précédentes, <b>expliquez</b> l’effet du THC sur la réponse immunitaire anti-tumorale et <b>vérifiez</b> l’hypothèse proposée. <b>(1,25 pts)</b></p>`, n: "Le document 4 montre un LT4 activé par une cellule présentatrice : il libère de l’IFN-γ, « Multiplication et différenciation des T8 en Tc », puis un Tc détruit la cellule tumorale." },
  poumons: { t: "L’énoncé (2016 normale, exercice 4, question 2)", d: `<p>« Chez des souris infectées par le virus de la grippe, on mesure l’évolution, en fonction du temps, du nombre de lymphocytes T cytotoxiques dans les poumons et l’évolution de la concentration sanguine en virus de la grippe. Le document 2 présente les résultats obtenus. »</p><p><b>2. En vous aidant</b> des données du document 2, <b>précisez</b> la relation entre l’évolution de la concentration sanguine en virus de la grippe et celle du nombre de lymphocytes T cytotoxiques, et <b>déduisez</b>, en <b>justifiant</b> votre réponse, le type de réaction immunitaire intervenant dans l’élimination du virus de la grippe. (1 pt)</p>`, n: "Le document 2 est la figure de la scène : le virus en courbe, les LTc en barres." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail im-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}${e.n ? `<p class="im-note">${e.n}</p>` : ""}</details>`); };
const cite = (...L) => `<blockquote class="im-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour] ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est pas le suivant ;
   phrase : les maillons forment une phrase ; P : ce que la scène montre après chaque maillon. */
const N_ = (n) => Array.from({ length: n }, (_, i) => ({ n: i + 1 }));
const CHAINES = {
  phases: { numeros: 1, M: ["induction : l’antigène choisit une cellule", "amplification : cette cellule se multiplie", "phase effectrice : des anticorps sont libérés"], X: [["création : l’antigène fabrique une cellule", "Tu l’as vu : la cellule qui convient existait déjà. Que fait l’antigène, alors ?"]], ordre: [2, 3, 0, 1], P: N_(3),
    I: ["Image 1 : une seule cellule, et l’antigène posé sur son récepteur.", "Image 2 : compte les cellules, et compare leurs récepteurs.", "Image 3 : les cellules ont grossi. Que sort-il d’elles ?"],
    suite: `<p>Ces lymphocytes sont des [[lb|lymphocytes B]]. Ils deviennent des [[plasmocyte|plasmocytes]] : ce changement de forme et de travail s’appelle la <b>différenciation</b>.</p><p>Le bac 2024, rattrapage (0,5 pt), dit « prolifération » pour l’amplification :</p>${cite("« Induction → Prolifération → Phase effectrice. »")}` },
  neutraliser: { M: ["l’anticorps se fixe sur l’hémagglutinine du virus", "le virus ne reconnaît plus le récepteur de la cellule", "le virus ne peut pas entrer", "la cellule n’est pas infectée"], X: [["l’anticorps bouche le récepteur de la cellule", "Regarde la figure : les anticorps sont posés sur le virus. Les récepteurs de la cellule sont vides."], ["le virus est percé et détruit", "Sur la figure, le virus est entier. Que ne peut-il plus faire ?"]], ordre: [4, 1, 5, 3, 0, 2],
    I: ["Pars des anticorps : où sont-ils posés ?", "L’hémagglutinine est couverte. À quoi servait-elle au virus ?", "Sans se fixer à la cellule, que peut faire le virus ?", "Finis par la cellule."],
    suite: `Le corrigé (0,5 pt) :${cite("« Les anticorps anti-hémagglutinine se fixent sur les protéines hémagglutinine ce qui empêche les virus de reconnaitre les récepteurs de la cellule cible et empêche l’infection de cette cellule. »")}<p>On dit que l’anticorps <b>neutralise</b> le virus. Un phagocyte avale ensuite le tout : il a des récepteurs pour les anticorps.</p>` },
  perce: { M: ["son récepteur T se fixe au CMH et au peptide", "il libère des perforines, qui trouent la membrane", "des granzymes entrent par le trou", "la cellule infectée meurt"], X: [["il avale la cellule entière", "Avaler, c’est le travail du phagocyte. Le LTc reste dehors, et il libère quelque chose."], ["il libère des anticorps contre le virus", "Les anticorps viennent des plasmocytes. Regarde ce que contient la vésicule du LTc."]], ordre: [2, 4, 0, 5, 3, 1], P: N_(4),
    I: ["D’abord, il doit reconnaître la cellule.", "Que contient sa vésicule ? Une des deux molécules perce.", "La membrane a un trou. Qui passe ?", "Finis par la cellule."],
    suite: `Le corrigé de 2022 (3 × 0,25 pt) :${cite("« Le récepteur T des LTc se fixe sur le complexe CMHI – antigène de la cellule infectée »", "« Libération des perforines et des granzymes »", "« Formation des pores dans la membrane de la cellule infectée et entrée du granzyme, entrainant le déclenchement de la mort de la cellule infectée (cellule cible) »")}<p>Cette mort programmée s’appelle l’[[apoptose|apoptose]]. Le LTc porte aussi un marqueur, [[cd|CD8]] : au bac 2017, un QCM l’associe au récepteur T.</p>` },
  cooperation: { M: ["un macrophage montre un peptide sur son CMH II", "un LT4 le reconnaît, et s’active", "le LT4 libère des interleukines", "les LB et les LT8 activés se multiplient", "ils deviennent des plasmocytes et des LTc"], X: [["les LT4 percent les cellules infectées", "Percer, c’est le travail des LTc. Le LT4, lui, envoie des messagers."], ["tous les lymphocytes du corps se multiplient", "Seuls répondent ceux qui ont déjà rencontré l’antigène. Sinon, plus de spécificité."]], ordre: [3, 5, 1, 0, 6, 4, 2], P: N_(5),
    I: ["Un LT4 ne lit qu’un peptide sur un CMH II. Qui le lui montre ?", "Le peptide est montré. Qui le lit ?", "Le LT4 est actif. Quel message envoie-t-il ?", "Le message arrive. Que font les lymphocytes activés ?", "Ces cellules sont nombreuses. Que deviennent-elles ?"],
    suite: `<p>À gauche, la réponse à <b>médiation humorale</b> : des anticorps. À droite, la réponse à <b>médiation cellulaire</b> : des LTc. Le LT4 aide les deux.</p><p>« Activés » : ils ont déjà rencontré l’antigène, chacun par son récepteur.</p>` },
  "bac22-chaine": { M: CHAINE["bac22-chaine"], X: [["pas de lymphocytes B", "Relis le tableau du début : leur taux est normal."], ["les LB ne passent plus dans le thymus", "Les LB mûrissent dans la moelle osseuse. Qui mûrit dans le thymus ?"]], ordre: [4, 6, 1, 0, 7, 3, 5, 2], P: N_(6),
    I: ["Pars de l’organe qui ne va pas.", "Qui mûrit dans le thymus ?", "Que sécrètent les lymphocytes T ?", "Sans ce message, que ne font plus les LB ? Pense à la courbe.", "Qui fabrique les anticorps ?", "Finis par ce que subit le malade."],
    suite: `Le corrigé (1 pt) :${cite("« Les personnes atteintes de la maladie de Di George ont un thymus anormal et non fonctionnel → pas de maturation des lymphocytes T et pas de libération des interleukines → Pas de différenciation des lymphocytes B en plasmocytes → faible concentration d’anticorps et survenu des infections virales et bactériennes. »")}<p>Tu peux ajouter : sans LT8, pas de LTc non plus. Les virus en profitent.</p>` },
  "bac17-copie": { phrase: 1, M: ["Les deux souris produisent des anticorps contre la toxine.", `La souris 2 en produit beaucoup plus : environ ${fr(TRANSFERT[0][1])} UA,`, `contre environ ${fr(TRANSFERT[1][1])} UA pour la souris 4.`, "Donc la mémoire est portée par des lymphocytes."], X: [["Seule la souris 2 produit des anticorps.", "Regarde bien la barre de la souris 4 : elle est petite, mais pas nulle."], ["Donc la mémoire est portée par des anticorps.", "Qu’a-t-on injecté aux souris 2 et 4 ? Pas des anticorps."]], ordre: [5, 1, 4, 0, 3, 2],
    I: ["Commence par ce que les deux souris ont en commun.", "Puis la différence : la souris 2, avec sa valeur.", "Une valeur seule ne compare rien. Il manque l’autre.", "Après la comparaison, la déduction. Qu’a-t-on transféré ?"],
    suite: `Le corrigé (3 × 0,25 pt) :${cite("« Les deux souris 2 et 4 produisent des anticorps anti-toxine cholérique. »", "« La souris 2, a produit une quantité d’anticorps antitoxine cholérique supérieure à celle produite par la souris 4 : (22UA) contre (2UA) »", "« les cellules responsables de la mémoire immunitaire sont les lymphocytes. »")}<p>Au bac 2017, normale (0,5 pt), la mémoire se manifeste par :</p>${cite("« Des lymphocytes spécifiques sensibilisés qui persistent longtemps dans le corps; »")}<p>On les appelle lymphocytes mémoire : une partie du clone reste après la première réponse.</p>` },
  "seul24-test": { M: ["le sérum B contient des anticorps ASLO", "ils se fixent sur la toxine", "la toxine ne se fixe plus sur les globules rouges", "les globules restent intacts, le liquide incolore", "donc le sujet B est infecté"], X: [["le sérum B contient la toxine", "La toxine, c’est le laborantin qui l’ajoute, dans les deux tubes. Que contient ce sérum en plus ?"], ["donc le sujet B est sain", "D’où viendraient ces anticorps, sans rencontre avec la bactérie ?"]], ordre: [6, 2, 0, 5, 3, 1, 4],
    I: ["Dans le tube B, la toxine n’a rien fait. Qu’est-ce qui l’a arrêtée ?", "Que fait un anticorps à son antigène ?", "La toxine est prise. Que ne peut-elle plus faire ?", "Passe à ce qu’on voit dans le tube.", "Finis par la déduction : pourquoi B a-t-il ces anticorps ?"],
    suite: `Le corrigé écrit aussi la chaîne du sujet A (0,25 pt) :${cite("« le sérum ne contient pas les anticorps ASLO → fixation de la streptolysine O sur le récepteur membranaire du globule rouge → lyse du globule rouge → libération de l’hémoglobine → coloration rouge du liquide »")}<p>Celle de B vaut 0,25 pt, et la déduction 0,5 pt.</p><p>Le test voit les anticorps, pas la bactérie : il dit que B l’a rencontrée. Le corrigé écrit « infecté ».</p>` },
  "seul24-schema": { M: [...CHAINE["seul24-schema"], "neutralisation : une flèche vers la toxine"], X: [["les LT sécrètent les anticorps", "Les anticorps viennent des plasmocytes. Les LT envoient des messagers."]], ordre: [3, 6, 0, 7, 4, 1, 5, 2], P: N_(7),
    I: ["Pars de l’intrus.", "Que libère cette bactérie ?", "Quelles cellules s’entraident ?", "Que deviennent les LB aidés ?", "Que font les plasmocytes ?", "L’anticorps rencontre son antigène. Que forment-ils ?", "Quel effet ce complexe a-t-il sur la toxine ?"],
    suite: `<p>Ce sont les six cadres du corrigé, et sa dernière flèche, « Neutralisation ». Le tout vaut 1,25 pt.</p><p>Sur ta copie : un cadre par étape, des flèches dans un seul sens, un titre.</p>` },
  verifier: { M: [...CHAINE.verifier, "donc l’hypothèse est vérifiée"], X: [["les LT4 détruisent moins de cellules", "Les LT4 ne détruisent pas les cellules. Que sécrètent-ils ?"], ["donc l’hypothèse est rejetée", "Relis la chaîne : le THC a-t-il affaibli la défense, ou non ?"]], ordre: [5, 7, 2, 0, 8, 4, 1, 6, 3], P: [...N_(6), { n: 6 }],
    I: ["Pars de la cause : ce que le lot 2 a reçu.", "On vient de te le donner : quel messager diminue ?", "À quoi servait ce messager ?", "Que libèrent les LTc ?", "Avec moins de ces molécules, que deviennent les cellules tumorales ?", "Et la tumeur ?", "Reviens à l’hypothèse."],
    suite: `Le corrigé (1 pt) :${cite("« En présence de la THC → diminution de la sécrétion des IFN-ɤ par les lymphocytes T₄ → réduction de la multiplication et la différentiation de T₈ en Tc → réduction de la sécrétion des perforines et des granzymes → pas de destruction des cellules tumorales → développement de la tumeur »")}<p>Pour la vérification (0,25 pt), il accepte « toute vérification logique ». La phrase finale est la nôtre.</p>` },
};

/* ---------- relier : une question à la fois, les réponses au choix ----------
   q(a) : la question ; f(a, b) : la ligne posée ; paires ; X : [réponse en trop, retour] ; non : l'indice de chaque question. */
const RELIER = {
  "lyse-lire": { q: (a) => `${a} Quelle condition de la lyse en tires-tu ?`, f: (a, b) => `<b>${b[0].toUpperCase()}${b.slice(1)}</b>`, paires: [["Compare les deux cases encadrées, sur la même ligne.", "la cellule de peau doit être infectée"], ["Maintenant, deux cases de la même colonne.", "les LTc doivent avoir rencontré un virus avant"], ["Encore deux cases, sur la même ligne.", "les LTc doivent avoir rencontré ce virus-là"]], X: [["les LTc doivent recevoir des anticorps", "Aucune case ne parle d’anticorps. On ne déduit que de ce qui change."]], ordre: [2, 3, 0, 1],
    P: [{ hc: [[0, 1], [1, 1]] }, { hc: [[1, 1], [1, 2]] }, { hc: [[1, 1], [1, 2]] }],
    non: ["Les LTc sont les mêmes dans les deux cases. Qu’est-ce qui change, chez la cellule de peau ?", "Un seul virus est en jeu ici. Ces deux cases montrent qu’il faut une rencontre, pas encore laquelle.", "Les deux cellules sont infectées, et les LTc sont les mêmes. Alors, qu’est-ce qui change ?"], fini: "<b>Trois comparaisons, trois conditions.</b>",
    suite: `Le corrigé (3 × 0,25 pt) :${cite("« La cellule doit être infectée. »", "« Les LTc doivent être sensibilisées contre le virus. »", "« Les LTc doivent être sensibilisées par le même virus qui a infecté la cellule cible. »")}<p>[[sensibilise|Sensibilisé]] : qui a déjà rencontré cet antigène. C’est encore la <b>spécificité</b>. Une réponse faite par des cellules est dite à [[cellulaire|médiation cellulaire]].</p>` },
  organes: { q: (a) => `${a} ?`, f: (a, b) => `${a} : <b>${b}</b>`, paires: [["Où naissent toutes les cellules immunitaires", "dans la moelle osseuse, avec les cellules du sang"], ["Où mûrissent les lymphocytes B", "dans la moelle osseuse, sur place"], ["Où mûrissent les lymphocytes T", "dans le thymus"], ["Où rencontrent-ils l’antigène", "dans les ganglions et la rate"]], X: [["dans le foie", "Le foie n’est pas sur la figure. Cherche parmi les organes montrés."]], ordre: [2, 4, 0, 3, 1], P: N_(4),
    non: ["C’est un tissu, à l’intérieur des os. Deux réponses le citent : laquelle parle de toutes les cellules ?", "Ils ne changent pas d’organe avant d’être mûrs.", "Repense aux souris de Miller : que leur manquait-il ?", "Ce sont des organes où passent la lymphe et le sang."], fini: "<b>Quatre questions, trois lieux.</b>",
    suite: `<p>T comme thymus. La moelle osseuse et le thymus sont les [[lymphoide|organes lymphoïdes]] <b>centraux</b>. Les ganglions et la rate sont <b>périphériques</b>.</p>Au bac 2026 (0,5 pt), « Les organes lymphoïdes centraux sont : »${cite("« La moelle osseuse et le thymus. »")}` },
  "seul24-courbes": { q: (a) => `${a}. Pourquoi ?`, f: (a, b) => `${a} : <b>${b}</b>`, paires: [["Les lymphocytes B augmentent en premier", "ils se multiplient, avec l’aide des LT"], ["Puis ils diminuent, et les plasmocytes augmentent", "des lymphocytes B se différencient"], ["Les anticorps augmentent en dernier", "les plasmocytes les sécrètent"]], X: [["les anticorps fabriquent les plasmocytes", "Regarde l’ordre des courbes : laquelle monte en premier, celle des plasmocytes ou celle des anticorps ?"]], ordre: [1, 3, 2, 0], P: [{}, {}, {}],
    non: ["Un nombre de cellules augmente. Que font-elles pour cela ?", "Une population baisse quand l’autre monte. Quel lien entre les deux ?", "Les anticorps suivent les plasmocytes de quelques jours. Qui dépend de qui ?"], fini: "<b>Trois courbes, une seule histoire.</b>",
    suite: `Le corrigé (0,75 pt) :${cite("« En présence des lymphocytes T, les lymphocytes B se multiplient et se différencient en plasmocytes qui sécrètent des anticorps. »")}<p>Mettre en relation, c’est dire ce qui entraîne quoi. Ajoute les jours : ta réponse sera plus précise.</p>` },
};

/* ---------- l'état des contrôles ---------- */
const BASES = {};
const neuf = () => {
  S.irCh = {}; for (const k in CHAINES) S.irCh[k] = { pose: [], ko: new Set() };
  S.irRe = {}; for (const k in RELIER) S.irRe[k] = { n: 0, ko: new Set() };
  // ce qu'un geste a laissé dans la scène repart à zéro
  for (const k in BASES) Object.assign(BASES[k].st.base, BASES[k].p);
};
/** la scène garde l'effet du geste quand on revient à l'étape */
const garder = (st, p) => { if (!BASES[st.cle]) BASES[st.cle] = { st, p: { ...st.base } }; Object.assign(st.base, p); };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Une molécule jamais vue", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "À savoir" }, { name: "L’expérience de Nossal", court: "Nossal" }, { name: "Ce que fait un anticorps", court: "Anticorps" },
  { name: "Les lymphocytes T", court: "LT" }, { name: "Un malade, trois documents", court: "Un malade" }, { name: "Le même virus, deux fois", court: "Deux fois" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.irCh[k].pose.length >= CHAINES[k].M.length;
const relierFait = (k) => () => S.irRe[k].n >= RELIER[k].paires.length;
const SCHEMA = "schéma : tailles non réelles";
const NOTE_PARI = "Pari noté. La réponse vient dans la partie « L’expérience de Nossal ».";

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "avance-pari", beat: 0, scene: "carte", set: { lieu: "souris", r: 0, ti: "Une molécule fabriquée en laboratoire", su: "" }, sujet: "l’origine des anticorps",
  text: ["Un chimiste fabrique une molécule qui n’existe pas dans la nature. Il l’attache à une protéine, puis l’injecte à une souris.", "Quelques jours plus tard, la souris a des [[anticorps|anticorps]] qui s’ajustent à cette molécule.", { t: "D’où vient leur forme ?", fort: true }],
  pari: { tranche: "choisir", ...BET([
    ["De la molécule : elle a servi de moule", NOTE_PARI],
    ["De la souris : elle savait déjà la fabriquer", NOTE_PARI, 1],
    ["De nulle part : un anticorps prend toutes les formes", NOTE_PARI]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "sav-cmh", beat: 1, scene: "cellule", set: { jeu: "montre", r: 0, ti: "Un macrophage, après la digestion", su: SCHEMA }, sujet: "le CMH de classe II",
  text: ["Avant de répondre, un rappel : tu en auras besoin pour la suite.", "Ce [[macrophage|macrophage]] a avalé et digéré une bactérie. Il en montre un morceau.", { t: "Sur quoi le pose-t-il ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["Sur son propre CMH, de classe II", true, "Oui : la classe II sert à montrer ce que la cellule a avalé."],
    ["Sur son propre CMH, de classe I", false, "La classe I montre ce que la cellule fabrique elle-même. Ici, le morceau a été avalé.", "Le CMH est bien le sien. Mais ce morceau, l’a-t-il fabriqué ou avalé ?"],
    ["Sur le CMH de la bactérie avalée", false, "Une bactérie n’a pas de CMH. C’est le macrophage qui fabrique le support.", "À qui appartient le support que montre une cellule ?"]]) } },
{ cle: "sav-mitose", beat: 1, scene: "schema", set: { jeu: "mitose", r: 0, ti: "Une cellule se divise", su: "" }, sujet: "la mitose",
  text: ["Une cellule se divise par mitose. Puis ses filles se divisent, puis leurs filles.", { t: "Qu’obtient-on après trois divisions ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["8 cellules, avec les mêmes gènes", true, "Oui : 2, 4, puis 8. La mitose copie l’ADN avant de partager."],
    ["6 cellules, avec les mêmes gènes", false, "Chaque division double le nombre : 2, 4, puis 8.", "À chaque division, on ajoute deux cellules, ou on double ?"],
    ["8 cellules, avec des gènes différents", false, "Le nombre est bon. Mais la mitose donne des cellules aux mêmes gènes.", "Le compte est bon. Que fait la cellule de son ADN avant de se diviser ?"]]) } },

/* ===== 2. l'expérience de Nossal ===== */
{ cle: "nossal-lire", beat: 2, scene: "flacons", tag: "2023 rattrapage", set: { jeu: "puits", b: 0, ti: "Quatre puits, une heure après", su: "" }, sujet: "comment agit un plasmocyte", html: () => enonce("nossal"),
  text: ["Des rats ont reçu des bactéries A et B. On met un de leurs plasmocytes par puits, avec des bactéries A. Ces cellules de défense ne touchent jamais les bactéries.", "Dans les puits 2 et 4, les bactéries ne nagent plus.", { t: "Comment le plasmocyte a-t-il fait ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Cette substance, ce sont des [[anticorps|anticorps]]. Le corrigé (0,25 pt) :${cite("« Réponse immunitaire à médiation humorale, car il y’a production des anticorps par les plasmocytes ( Action des plasmocytes malgré l’absence de contact avec les bactéries) »")}[[humorale|Humorale]] : par des molécules libres. Et les puits 1 et 3 ? Leurs plasmocytes n’ont pas fait d’anticorps contre A.` }, ...VF([
    ["Il a libéré une substance dans le liquide", true, "Oui : sans contact, il faut que quelque chose voyage dans le liquide."],
    ["Il a bloqué les flagelles avec sa membrane", false, "Les flagelles sont bien visés. Mais sa membrane n’a touché aucune bactérie.", "Relis le texte : le plasmocyte touche-t-il les bactéries ?"],
    ["Il a avalé les bactéries, puis les a rejetées", false, "Avaler demande un contact. Et ce travail est celui du phagocyte.", "Pour avaler, il faut toucher. Est-ce le cas ici ?"]]) } },
{ cle: "nossal-pari", beat: 2, scene: "flacons", tag: "2023 rattrapage", set: { jeu: "puits", b: 0, ti: "On ajoute des bactéries B", su: "" }, sujet: "la spécificité", html: () => enonce("nossal"),
  text: ["On ajoute des bactéries B dans les puits 2 et 4. Elles ont aussi des flagelles, mais avec d’autres [[antigene|antigènes]].", { t: "Que font les bactéries B ?", fort: true }],
  pari: { reveal: [{ p: { b: 1 }, d: 900 }], apres: { html: `En tirets, les bactéries B : elles nagent. Le corrigé (0,5 pt) :${cite("« Les anticorps produits par les plasmocytes des milieux 2 et 4 ont reconnu les antigènes de la souche A mais n’ont pas reconnu les antigènes de la souche B → <b>Spécificité de la réponse immunitaire</b> »")}Un plasmocyte ne fait donc qu’un seul type d’anticorps. La question entière vaut 1 pt : décris d’abord.` }, ...BET([
    ["Elles s’arrêtent : les anticorps sont déjà là", "Les anticorps sont là, c’est vrai. Mais ils visent les flagelles de A, pas ceux de B."],
    ["Elles nagent : ces anticorps visent la souche A", "Oui : un anticorps ne se fixe qu’à son antigène.", 1],
    ["Elles nagent : les anticorps ont déjà tous servi", "Elles nagent, mais pas pour cela. Le plasmocyte continue à fabriquer des anticorps, contre A."]]) } },
{ cle: "choisir", beat: 2, scene: "boites", set: { jeu: "clones", r: 0, n: 0, ti: "Vingt-quatre lymphocytes", su: "situation construite" }, sujet: "la cellule qui existait déjà",
  text: ["Un plasmocyte vient d’un [[lymphocyte|lymphocyte]]. Voici ceux d’une souris qui n’a jamais rencontré l’antigène A. Le carré plein, au-dessus, est leur récepteur.", "On y mêle de l’antigène A marqué.", { t: "Combien de ces lymphocytes le fixent ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1600 }], apres: { get html() { return `Chaque lymphocyte porte un seul type de récepteur, avant toute rencontre. L’antigène ne fabrique donc pas la bonne cellule : il la <b>trouve</b>. ${pariForme()}Ici, six formes ; en vrai, des millions. [[selection|Ce choix a un nom]].`; } }, ...BET([
    ["Aucun : ils ne l’ont jamais rencontré", "Pourtant, deux cellules le fixent. Leur récepteur avait déjà la bonne forme, avant la rencontre."],
    ["Quelques-uns : leur récepteur lui va déjà", "Oui : deux sur vingt-quatre. Les autres ont une autre forme, et le laissent.", 1],
    ["Tous : un récepteur s’adapte à l’antigène", "Alors les vingt-quatre seraient encadrés. Deux seulement le sont : la forme d’un récepteur ne change pas."]]) } },
{ cle: "phases", beat: 2, scene: "boites", set: { jeu: "phases", r: 0, n: 0, ti: "Du lymphocyte aux anticorps", su: SCHEMA }, ctl: "chaine", need: chaineFaite("phases"), needLabel: "Nomme les trois images", sujet: "les trois phases de la réponse",
  text: ["La bonne cellule est trouvée, mais elle est presque seule. Il faut plusieurs jours pour la suite.", { t: "Que montre chaque image, de 1 à 3 ?", fort: true }] },

/* ===== 3. ce que fait un anticorps ===== */
{ cle: "tube-pari", beat: 3, scene: "flacons", set: { jeu: "tube", t: 0, ti: "Des virus et des anticorps", su: "aucune cellule, pas de complément" }, sujet: "ce qu’un anticorps ne fait pas",
  text: ["Dans ce tube, des virus, et les anticorps qui les visent. Rien d’autre.", { t: "Une heure après, dans quel état sont les virus ?", fort: true }],
  pari: { reveal: [{ p: { t: 1 }, d: 1800 }], apres: { html: `Un anticorps et son antigène forment un <b>complexe immun</b>. Au bac 2026 (0,5 pt), « Le complexe immun se forme par liaison entre : »${cite("« Les anticorps et l’antigène. »")}Pour détruire le virus, il faut encore un phagocyte, ou le complément.` }, ...BET([
    ["Percés : les anticorps les ont détruits", "Un anticorps n’a rien pour percer. Il se fixe, et c’est tout."],
    ["Entiers, avec des anticorps fixés dessus", "Oui : l’anticorps se fixe. Il ne perce pas, il ne digère pas.", 1],
    ["Entiers, sans aucun anticorps dessus", "Ces anticorps visent ce virus : ils s’y fixent, même sans cellule autour."]]) } },
{ cle: "y", beat: 3, scene: "cellule", set: { jeu: "y", r: 0, ti: "Un anticorps, de près", su: SCHEMA }, sujet: "les deux bouts d’un anticorps",
  text: ["Regarde les deux creux, au bout des bras.", { t: "Que peut-il fixer en même temps ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1200 }], apres: { html: `Avec deux bouts, il attache des antigènes entre eux : ils forment des paquets. C’est une [[agglutination|agglutination]]. Au bac 2024 (0,5 pt), « Les anticorps sont des immunoglobulines formées de : »${cite("« Deux chaines lourdes et deux chaines légères. »")}` }, ...VF([
    ["Deux antigènes du même type", true, "Oui : les deux creux ont la même forme."],
    ["Deux antigènes de types différents", false, "Il faudrait deux creux différents. Compare-les : ils sont identiques.", "Compare la forme des deux creux."],
    ["Un antigène et un plasmocyte", false, "Aucun bout ne va au plasmocyte. Une fois sécrété, l’anticorps est libre.", "Où est le plasmocyte, une fois l’anticorps sécrété ?"]]) } },
{ cle: "neutraliser", beat: 3, scene: "cellule", cadreToile: [10, 10, 980, 535], tag: "2022 normale", set: { jeu: "bloque", ti: "Le document 2", su: SCHEMA }, ctl: "chaine", need: chaineFaite("neutraliser"), needLabel: "Complète l’explication", sujet: "la neutralisation", html: () => enonce("hema"),
  text: ["Le virus porte des bâtonnets, l’hémagglutinine. Elle lui sert à se fixer aux cellules.", "À quoi sert ici l’anticorps ? Lis le document : qui est couvert, qui est libre ?", { t: "Explique, maillon par maillon.", fort: true }] },
{ cle: "limite-pari", beat: 3, scene: "cellule", set: { jeu: "entre", r: 0, ti: "Le virus est déjà entré", su: SCHEMA }, sujet: "la limite des anticorps",
  text: ["Cette fois, les anticorps arrivent trop tard : le virus est déjà dans la cellule.", { t: "Que devient cette cellule ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1600 }], apres: { html: "Un anticorps agit dehors. Il attrapera les nouveaux virus à la sortie. Mais la cellule infectée, elle, continue d’en fabriquer. Il faut une autre arme." }, ...BET([
    ["Elle guérit : les anticorps y entrent", "Un anticorps est trop gros pour traverser la membrane. Il reste dehors."],
    ["Elle fait des virus : les anticorps restent dehors", "Oui : la membrane protège aussi le virus.", 1],
    ["Elle s’arrête : les anticorps bloquent le virus dedans", "Pour bloquer le virus dedans, il faudrait entrer. Un anticorps ne traverse pas la membrane."]]) } },

/* ===== 4. les lymphocytes T ===== */
{ cle: "lyse-lire", beat: 4, scene: "table", cadreToile: [20, 10, 960, 410], tag: "2022 normale", set: { T: "lyse", hr: [], hl: 0, res: 1, hc: [[1, 0], [1, 1]] }, ctl: "relier", need: relierFait("lyse-lire"), needLabel: "Trouve les trois conditions", sujet: "les conditions de la lyse", html: () => enonce("lyse"),
  text: ["Une autre famille de lymphocytes : les [[ltc|lymphocytes T cytotoxiques]], ou LTc. On les met avec des cellules de peau. [[lyse|Lyse]] : la cellule est détruite.", { t: "À quelles conditions détruisent-ils une cellule ?", fort: true }] },
{ cle: "souche", beat: 4, scene: "table", set: { T: "souche", hr: [2], hl: 1, res: 1, hc: [] }, sujet: "la double reconnaissance",
  text: ["Toujours des LTc sensibilisés contre A. À la dernière ligne, la cellule vient d’une autre souche : son CMH est différent.", { t: "Que lit donc ce LTc, sur une cellule ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "C’est la <b>double reconnaissance</b>. Le peptide porté par le CMH s’appelle aussi le [[determinant|déterminant antigénique]]. Ces LTc-ci sont choisis contre A, et l’essai dure quelques heures. D’autres LT, eux, visent un CMH étranger : ils rejettent une greffe en quelques jours." }, ...VF([
    ["Le peptide du virus, seul", false, "À la dernière ligne, le peptide de A est bien là. Pourtant, pas de lyse.", "Compare la première et la dernière ligne : le peptide est le même. Le résultat aussi ?"],
    ["Le CMH de la cellule, seul", false, "À la deuxième ligne, le CMH est le bon. Pourtant, pas de lyse.", "Compare les deux premières lignes : le CMH est le même. Le résultat aussi ?"],
    ["Le peptide et le CMH, ensemble", true, "Oui : si l’un des deux change, il n’y a plus de lyse."]]) } },
{ cle: "perce", beat: 4, scene: "cellule", cadreToile: [10, 10, 980, 505], tag: "2022 normale", set: { jeu: "perce", n: 0, ti: "Un LTc contre une cellule infectée", su: SCHEMA }, ctl: "chaine", need: chaineFaite("perce"), needLabel: "Complète la chaîne", sujet: "l’action des LTc", html: () => enonce("lyse"),
  text: ["Dans le LTc, une vésicule est prête : des bâtonnets et des ronds.", { t: "Que fait-il, dans l’ordre ?", fort: true }] },
{ cle: "rappel", beat: 4, scene: "cellule", tag: "Pause", set: { jeu: "trois", ti: "Deux dangers", su: SCHEMA }, sujet: "les deux voies de la réponse",
  text: ["Sans revenir en arrière. Deux malades : l’un n’a pas de lymphocytes B, l’autre n’a pas de [[lt8|LT8]], les cellules qui deviennent des LTc.", { t: "Contre quel danger chacun se défend-il mal ?", fort: true }],
  verifie: VF([
    ["Sans LB : la toxine. Sans LT8 : le virus dans la cellule.", true, "Oui : les anticorps agissent dehors, les LTc sur les cellules infectées."],
    ["Sans LB : le virus dans la cellule. Sans LT8 : la toxine.", false, "C’est inversé. Un LTc lit une cellule. Une toxine libre n’en est pas une.", "Que lit un LTc : une molécule libre, ou une cellule ?"],
    ["Sans LB : les deux dangers. Sans LT8 : aucun des deux.", false, "Un anticorps n’entre pas dans une cellule : contre le virus caché, il faut des LTc.", "Un anticorps peut-il atteindre un virus dans une cellule ?"],
    ["Sans LB : aucun des deux. Sans LT8 : les deux dangers.", false, "Contre une toxine libre, il faut des anticorps. Ils viennent des LB.", "Qui arrête une toxine libre ? D’où vient-il ?"]]) },
{ cle: "thymus-pari", beat: 4, scene: "carte", tag: "Miller, 1961", set: { lieu: "miller", r: 0, n: 0, ti: "Sans thymus", su: "" }, sujet: "le rôle du thymus",
  text: ["Miller retire à des souris nouveau-nées un organe de la poitrine, le [[thymus|thymus]]. Plus tard, il leur greffe un tissu étranger.", "D’habitude, ce sont des lymphocytes T qui font rejeter un tel greffon.", { t: "Que devient celui-ci ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: "Avant cette expérience, on ne savait pas à quoi servait le thymus." }, ...BET([
    ["Rejeté : les anticorps suffisent", "Le greffon est gardé. Les anticorps n’ont pas remplacé les lymphocytes T."],
    ["Rejeté : les LT mûrissent ailleurs", "S’ils mûrissaient ailleurs, le greffon serait rejeté. Il est gardé."],
    ["Gardé : il manque des LT", "Oui : sans thymus, presque pas de lymphocytes T. Rien ne détruit le greffon.", 1],
    ["Gardé : il manque tous les lymphocytes", "Gardé, oui. Mais ces souris ont encore des lymphocytes B : ils ne dépendent pas du thymus."]]) } },
{ cle: "organes", beat: 4, scene: "carte", set: { lieu: "corps", r: 0, n: 0, ti: "Où vivent ces cellules", su: "" }, ctl: "relier", need: relierFait("organes"), needLabel: "Réponds aux 4 questions", sujet: "les organes lymphoïdes",
  text: ["Une cellule de défense naît, puis elle [[mature|mûrit]], puis elle rencontre l’antigène. Pas toujours au même endroit.", { t: "Quel organe pour chaque question ?", fort: true }] },

/* ===== 5. un malade, trois documents ===== */
{ cle: "probleme", beat: 5, scene: "table", tag: "2022 rattrapage", set: { T: "malade", hr: [2, 3], hl: 0, res: 1, hc: [] }, sujet: "formuler un problème", html: () => enonce("digeorge"),
  text: ["On fait un sujet entier, ensemble. D’abord, on se demande quoi chercher.", "Certains de ces résultats s’expliquent avec ce que tu sais déjà. Un autre surprend.", { t: "Quel résultat reste à expliquer ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: 1 }, d: 500 }], apres: { html: `Le sujet pose ce problème. Il y ajoute les infections :${cite("« Afin d’expliquer la faible quantité d’anticorps malgré la présence des lymphocytes B et la survenue des infections chez les personnes atteintes de ce déficit, on présente les données suivantes »")}` }, ...VF([
    ["Peu d’anticorps, avec un taux de LB normal", true, "Oui : les anticorps viennent des LB. Ils sont là, et pourtant les anticorps manquent."],
    ["Aucun lymphocyte T, avec un thymus anormal", false, "Tu sais l’expliquer : les LT mûrissent dans le thymus.", "Repense aux souris de Miller : est-ce une surprise ?"],
    ["Des infections, avec peu d’anticorps", false, "Tu sais l’expliquer : sans anticorps, les microbes libres circulent.", "Que font les anticorps contre un microbe ? Alors, est-ce une surprise ?"]]) } },
{ cle: "lots", beat: 5, scene: "table", cadreToile: [9, 10, 980, 590], tag: "2022 rattrapage", set: { T: "lots", hr: [3], hl: 0, res: 0, hc: [] }, sujet: "éprouver une hypothèse", html: () => enonce("lots"),
  text: ["Une hypothèse : pour faire des anticorps, les LB ont besoin des LT.", "Les lots 1, 2 et 3 n’ont plus que les lymphocytes injectés. Les [[grm|GRM]] sont l’antigène.", { t: "Si l’hypothèse est juste, quels lots irradiés auront un sérum qui [[agglutination|agglutine]] les GRM ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { res: 1, hl: 1 }, d: 700 }], ...VF([
    ["Le lot 3 seul", true, "Oui : c’est le seul lot irradié qui a les deux. Et c’est ce que l’expérience montre."],
    ["Les lots 1 et 3", false, "Ce serait vrai si les LB se passaient des LT. L’hypothèse dit le contraire.", "Le lot 1 a des LB. A-t-il aussi ce que demande l’hypothèse ?"],
    ["Les lots 2 et 3", false, "Le lot 2 n’a pas de LB : qui y ferait des anticorps ?", "Quelles cellules deviennent des plasmocytes ? Le lot 2 en a-t-il ?"]]) } },
{ cle: "bac22-cooperer", beat: 5, scene: "table", cadreToile: [9, 10, 980, 590], tag: "2022 rattrapage", set: { T: "lots", hr: [3], hl: 0, res: 1, hc: [] }, sujet: "choisir les lots à comparer", html: () => enonce("lots"),
  text: ["Question 1. a : « <b>montrez</b> que la réponse immunitaire nécessite une coopération cellulaire ».", { t: "Quels lots compares-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,5 pt) :${cite("« L’apparition d’une réponse immunitaire nécessite des lymphocytes B et T (lot 3) »")}Cite aussi les lots 1 et 2 : ce sont eux qui le prouvent.` }, ...VF([
    ["1, 2 et 3 : les LB, les LT, puis les deux", true, "Oui : chaque famille seule échoue, les deux ensemble réussissent."],
    ["1, 3 et 4 : les LB, les deux, puis le témoin", false, "Il manque les LT seuls. Peut-être suffisent-ils ?", "Avec ces lots, sais-tu ce que font les LT seuls ?"],
    ["2, 3 et 4 : les LT, les deux, puis le témoin", false, "Il manque les LB seuls. Peut-être suffisent-ils ?", "Avec ces lots, sais-tu ce que font les LB seuls ?"]]) } },
{ cle: "bac22-nature", beat: 5, scene: "table", cadreToile: [9, 10, 980, 590], tag: "2022 rattrapage", set: { T: "lots", hr: [3], hl: 0, res: 1, hc: [] }, sujet: "justifier la nature de la réponse", html: () => enonce("lots"),
  text: ["Question 1. b : la nature de la réponse, et sa justification. La justification vaut la moitié des points.", { t: "Que réponds-tu ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,25 + 0,25 pt) :${cite("« Réponse immunitaire spécifique à médiation humorale »", "« intervention des anticorps (présents dans le sérum) »")}Écris bien « spécifique » : ce corrigé l’écrit.` }, ...VF([
    ["Humorale : le sérum agglutine les GRM", true, "Oui : le sérum n’a pas de cellules. Ce qui agglutine, ce sont ses anticorps."],
    ["Humorale : on a injecté des LB à la souris", false, "La nature est juste, pas la preuve. Le lot 1 a aussi reçu des LB, sans aucune réponse.", "Le lot 1 a reçu des LB. Y a-t-il une réponse ?"],
    ["Cellulaire : on a injecté des LT à la souris", false, "Les LT aident ici. Mais ce qui agit sur les GRM se trouve dans le sérum.", "Qu’a-t-on prélevé pour le test : des cellules, ou du sérum ?"],
    ["Cellulaire : le sérum agglutine les GRM", false, "La preuve est bonne, mais elle dit le contraire : un sérum n’a pas de cellules.", "Que contient un sérum ? Des cellules ?"]]) } },
{ cle: "lt4", beat: 5, scene: "cellule", set: { jeu: "lt4", r: 0, ti: "Un LT4 et une bactérie", su: SCHEMA }, sujet: "ce que reconnaît un LT4",
  text: ["Les LT qui aident les LB s’appellent les [[lt4|LT4]]. Celui-ci croise une bactérie entière, libre dans la lymphe.", { t: "Que fait-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1000 }], apres: { html: `Il attend qu’une [[cpa|cellule présentatrice d’antigène]], comme le macrophage, lui montre un morceau. Au bac 2026, vrai ou faux (0,25 pt), réponse « faux » :${cite("« Au cours de la réaction immunitaire spécifique, les lymphocytes T₄ reconnaissent directement l’antigène. »")}` }, ...VF([
    ["Rien : il lit un peptide sur un CMH II", true, "Oui : une bactérie entière n’a pas de CMH. Il ne la voit pas."],
    ["Il la tue : il libère des perforines", false, "Percer, c’est le travail des LTc, et sur des cellules infectées.", "Quelles cellules libèrent des perforines ?"],
    ["Il s’active : il reconnaît la bactérie", false, "Un LB peut fixer un antigène libre. Un LT a besoin d’un CMH.", "Repense au LTc : que lui fallait-il, en plus du peptide ?"]]) } },
{ cle: "messager", beat: 5, scene: "table", cadreToile: [9, 10, 980, 495], tag: "2022 rattrapage", set: { T: "milieux", hr: [2], hl: 1, res: 1, hc: [] }, sujet: "le message des LT", html: () => enonce("milieux"),
  text: ["On active des LT avec un produit, la [[pha|PHA]]. On garde le liquide où ils ont vécu, sans les cellules : c’est le liquide S.", "On le verse sur d’autres lymphocytes, déjà activés.", { t: "Dans les milieux 2 et 3, qu’est-ce qui les fait se diviser ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le sujet le précise : « le surnageant contient des substances appelées [[interleukine|interleukines]] ». Le corrigé (0,25 + 0,25 pt) :${cite("« La coopération est induite par des substances contenues dans le surnageant appelées interleukines »", "« la prolifération cellulaire ne se déroule qu’en présence de sérum contenant des interleukines qui provient du milieu de culture des lymphocytes T »")}En 2023, le corrigé d’une expérience semblable nomme cette caractéristique : « Coopération cellulaire ».` }, ...VF([
    ["Un message dissous dans le liquide", true, "Oui : milieux 2 et 3, avec le liquide seul, ils se divisent."],
    ["Un contact avec les premiers LT", false, "Le liquide a été versé sans les premiers LT. Et pourtant, les lymphocytes des milieux 2 et 3 se divisent.", "Les premiers LT sont-ils dans les milieux 2 et 3 ?"],
    ["Le temps passé dans ces cultures", false, "Dans les milieux 1 et 4, sans liquide S, ils ne se divisent pas.", "Compare le milieu 1 au milieu 2 : qu’est-ce qui change ?"]]) } },
{ cle: "cooperation", beat: 5, scene: "schema", cadreToile: [10, 10, 980, 425], set: { jeu: "coop", n: 0, r: 0, ti: "La coopération cellulaire", su: "" }, ctl: "chaine", need: chaineFaite("cooperation"), needLabel: "Complète le schéma", sujet: "le schéma de la coopération",
  text: ["Tu as toutes les pièces : qui montre, qui lit, qui parle, qui répond.", { t: "Reconstruis le schéma, du haut vers le bas.", fort: true }] },
{ cle: "bac22-courbe", beat: 5, scene: "courbe", tag: "2022 rattrapage", set: { jeu: "il", r: 0, ti: "Le document 3", su: "" }, sujet: "lire un axe en puissances de 10", html: () => enonce("inter"),
  text: ["Des LB déjà activés, avec de plus en plus d’interleukines. À partir de 10, chaque graduation multiplie la concentration par dix.", { t: "Comment varie le nombre de plasmocytes ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (2 × 0,25 pt) dit ce que cela signifie. Entre 0 et 10, « pas de différenciation des lymphocytes B en plasmocytes ». Au-dessus de 10² :${cite("« différenciation des lymphocytes B en plasmocytes → augmentation progressive du nombre des plasmocytes »")}Pour le seuil, il accepte 10 ou 10² : sur la courbe, la hausse est faible entre les deux.` }, ...VF([
    ["Il reste bas jusqu’à 10, puis il augmente", true, "Oui : environ 50 plasmocytes à 0 et à 10, puis environ 1000 à 10⁴."],
    ["Il augmente dès le départ, de 0 à 10", false, "À 10, on lit la même valeur qu’à 0 : environ 50.", "Lis la valeur à 0, puis à 10."],
    ["Il augmente jusqu’à 10³, puis se stabilise", false, "Entre 10³ et 10⁴, la courbe monte encore : d’environ 700 à environ 1000.", "Lis la valeur à 10³, puis à 10⁴."]]) } },
{ cle: "bac22-chaine", beat: 5, scene: "schema", cadreToile: [10, 10, 980, 425], tag: "2022 rattrapage", set: { jeu: "chaine", k: "bac22-chaine", n: 0, r: 0, ti: "De l’organe au malade", su: "" }, ctl: "chaine", need: chaineFaite("bac22-chaine"), needLabel: "Complète la chaîne", sujet: "expliquer une maladie", html: () => enonce("inter"),
  text: ["Question 3. b, la plus payée : 1 point. Les trois documents servent, avec ce que tu sais du thymus.", { t: "Explique les infections, maillon par maillon.", fort: true }] },

/* ===== 6. le même virus, deux fois ===== */
{ cle: "deuxieme-pari", beat: 6, scene: "courbe", cadreToile: [20, 10, 960, 700], tag: "2017 rattrapage", set: { jeu: "deux", r: 0, ti: "La grippe, chez des souris", su: "" }, sujet: "la seconde rencontre",
  text: ["Une première grippe, chez des souris. Puis d’autres souris, qui ont déjà eu cette grippe, rencontrent le même virus.", { t: "Comment sera la seconde réponse ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], ...BET([
    ["Pareille : tout recommence à zéro", "Compare les deux figures : la seconde n’est pas une copie de la première."],
    ["Plus forte : le corps garde une trace", "Oui : les LTc et les anticorps montent bien plus haut.", 1],
    ["Plus faible : les défenses ont déjà servi", "Les défenses ne s’usent pas : elles montent plus haut que la première fois."]]) } },
{ cle: "deux-courbes", beat: 6, scene: "courbe", cadreToile: [20, 10, 960, 700], tag: "2017 rattrapage", set: { jeu: "deux", r: 1, ti: "La grippe, chez des souris", su: "" }, sujet: "plus rapide, ou plus fort", html: () => enonce("grippe"),
  text: ["Le corrigé dit que la seconde réponse est « puissante (forte) » et « instantanée (rapide) ». Ce sont deux idées. À chacune sa preuve.", { t: "Quelle lecture montre qu’elle est plus rapide ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé lit 5 et 11 jours : sur la courbe, on lit plutôt ${LU.virus[1]} et ${LU.virus[0]}. Les deux passent. Il conclut : « présence d’une mémoire immunitaire ». Au bac 2026 (0,5 pt), la réponse secondaire est :${cite("« Plus rapide et plus forte. »")}Au jour 0 de la seconde infection, il reste des anticorps, environ 270 UA. Est-ce cela, la mémoire ?` }, ...VF([
    [`Le virus disparaît vers le jour ${LU.virus[1]}, au lieu de ${LU.virus[0]}`, true, "Oui : un temps plus court, c’est une réponse plus rapide."],
    [`Les LTc montent jusqu’à ${LU.ltc[1]}, au lieu de ${LU.ltc[0]}`, false, "Cette lecture est juste. Mais elle montre une réponse plus forte.", "Une hauteur, ou un temps ? Lequel dit « rapide » ?"],
    [`Les anticorps montent jusqu’à ${LU.ac[1]}, au lieu de ${LU.ac[0]}`, false, "Cette lecture est juste. Mais elle montre une réponse plus forte.", "Cherche une lecture en jours."]]) } },
{ cle: "transfert-pari", beat: 6, scene: "barres", tag: "2017 rattrapage", set: { jeu: "transfert", r: 0, ti: "Un transfert de lymphocytes", su: "" }, sujet: "ce qui porte la mémoire",
  text: ["Pour le savoir, on transfère seulement des lymphocytes. Les souris 2 et 4 n’ont jamais vu cette toxine. Puis on l’injecte aux deux.", { t: "Six jours après, que fait la souris 2 ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], ...BET([
    ["Autant d’anticorps que la souris 4", "Regarde les barres : les deux souris sont loin d’être à égalité."],
    ["Plus d’anticorps que la souris 4", "Oui : environ neuf fois plus. À toi maintenant d’écrire ce que cela prouve.", 1],
    ["Moins d’anticorps que la souris 4", "C’est l’inverse. Ces lymphocytes ont déjà servi, et ils font mieux que des neufs."]]) } },
{ cle: "bac17-copie", beat: 6, scene: "barres", cadreToile: [10, 10, 980, 460], tag: "2017 rattrapage", set: { jeu: "transfert", r: 1, ti: "Un transfert de lymphocytes", su: "" }, ctl: "chaine", need: chaineFaite("bac17-copie"), needLabel: "Compose la réponse", sujet: "comparer, puis déduire", html: () => enonce("cholera"),
  text: ["Un point commun, une différence chiffrée, puis une déduction.", { t: "Compose la réponse, morceau par morceau.", fort: true }] },

/* ===== 7. au bac ===== */
{ cle: "seul24-test", beat: 7, scene: "flacons", cadreToile: [10, 10, 980, 425], tag: "2024 normale", set: { jeu: "aslo", ti: "Le test des ASLO", su: "sérum + globules rouges + toxine" }, ctl: "chaine", need: chaineFaite("seul24-test"), needLabel: "Complète la chaîne", sujet: "expliquer un test", html: () => enonce("aslo"),
  text: ["Des streptocoques libèrent une toxine qui détruit les globules rouges. Les ASLO sont les anticorps contre cette toxine. On teste le sérum de deux personnes.", { t: "Explique le résultat du sujet B.", fort: true }] },
{ cle: "seul24-courbes", beat: 7, scene: "courbe", cadreToile: [10, 10, 985, 505], tag: "2024 normale", set: { jeu: "aslo", r: 0, ti: "Le document 4", su: "" }, ctl: "relier", need: relierFait("seul24-courbes"), needLabel: "Explique les trois courbes", sujet: "mettre des courbes en relation", html: () => enonce("aslo3"),
  text: ["Des souris irradiées ont reçu des LB, des LT et des streptocoques.", { t: "Trois courbes montent l’une après l’autre. Pourquoi ?", fort: true }] },
{ cle: "seul24-schema", beat: 7, scene: "schema", cadreToile: [10, 10, 980, 425], tag: "2024 normale", set: { jeu: "chaine", k: "seul24-schema", n: 0, r: 0, ti: "Le schéma de synthèse", su: "" }, ctl: "chaine", need: chaineFaite("seul24-schema"), needLabel: "Complète le schéma", sujet: "le schéma de synthèse", html: () => enonce("aslo3"),
  text: ["Question 3. b : 1,25 point pour un schéma. Six cadres, et une dernière flèche.", { t: "Pose-les dans l’ordre.", fort: true }] },
{ cle: "hypothese", beat: 7, scene: "table", tag: "2024 rattrapage", set: { T: "thc", hr: [], hl: 0, res: 1, hc: [] }, sujet: "proposer une hypothèse", html: () => enonce("thc1"),
  text: ["Tu connais déjà ce sujet : des souris, une tumeur, et le THC du cannabis.", "Une hypothèse propose une cause, et on doit pouvoir la tester.", { t: "Laquelle proposes-tu, sur la réponse immunitaire ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé (0,5 pt pour l’hypothèse, 0,5 pt pour la description) :${cite("« La substance THC affaiblie la réponse immunitaire contre les cellules cancéreuses »")}` }, ...VF([
    ["Le THC affaiblit les défenses contre la tumeur", true, "Oui : elle donne une cause, et elle parle de la réponse immunitaire."],
    ["Le THC renforce les défenses contre la tumeur", false, "Alors la tumeur du lot 2 régresserait plus vite. Elle se développe.", "Avec des défenses renforcées, que ferait la tumeur du lot 2 ?"],
    ["Le THC laisse la tumeur se développer plus vite", false, "C’est le résultat, redit autrement. Il manque la cause.", "Cette phrase explique-t-elle le tableau, ou le répète-t-elle ?"]]) } },
{ cle: "verifier", beat: 7, scene: "schema", cadreToile: [10, 10, 980, 425], tag: "2024 rattrapage", set: { jeu: "chaine", k: "verifier", n: 0, r: 0, ti: "Du THC à la tumeur", su: "" }, ctl: "chaine", need: chaineFaite("verifier"), needLabel: "Complète la chaîne", sujet: "vérifier une hypothèse", html: () => enonce("thc4"),
  text: ["On a trouvé, à la question 3 : avec le THC, moins d’[[ifn|IFN-γ]]. C’est un messager des LT4, qui aide les LT8 à devenir des LTc.", "L’hypothèse : le THC affaiblit les défenses contre la tumeur.", { t: "Explique la tumeur, puis juge l’hypothèse.", fort: true }] },
{ cle: "bac-redige", beat: 7, scene: "courbe", cadreToile: [20, 75, 970, 425], tag: "2016 normale", set: { jeu: "poumons", nu: 1, r: 0 }, sujet: "relier deux grandeurs et déduire", html: () => enonce("poumons", true),
  text: ["Une question neuve. En courbe, le virus ; en barres, les LTc.", { t: "Rédige la réponse, seul, comme au bac.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Coupe le temps en trois périodes. Pour chacune, lis la courbe et les barres.", "Finis par le type de réponse, avec « car »."],
    lignes: [
      { t: "J’ai écrit qu’au début, la concentration du virus est très élevée et les LTc sont peu nombreux.", p: 0.25 },
      { t: "J’ai écrit que les LTc augmentent, jusqu’à environ 280 × 10³ au jour 6, et que la concentration du virus diminue.", p: 0.25 },
      { t: "J’ai écrit que, le virus presque disparu au jour 7, le nombre de LTc diminue.", p: 0.25 },
      { t: "J’ai déduit une réponse immunitaire spécifique à médiation cellulaire, car des LTc interviennent.", p: 0.25 }],
    note: "Le corrigé donne 0,25 pt à chacune de ces quatre idées, sans citer de valeur. Une valeur approchée rend la copie plus précise : « environ » suffit. Un tableau par période vaut aussi." } },

/* ===== 8. bilan ===== */
{ cle: "retour", beat: 8, scene: "carte", set: { lieu: "souris", r: 0, n: 0, ti: "Une minute avant l’injection", su: "" }, sujet: "ce que la souris avait déjà",
  text: ["Retour à la souris du début. On ne lui a encore rien injecté.", { t: "Qu’a-t-elle déjà contre cette molécule ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 800 }], apres: { html: "La molécule n’a rien moulé. Elle a trouvé quelques LB qui lui allaient. Ils se sont multipliés, avec l’aide des LT4, puis leurs plasmocytes ont fait les anticorps. C’est la réponse à l’énigme du début." }, ...VF([
    ["Quelques LB adaptés, mais aucun anticorps", true, "Oui : le récepteur existe déjà. Les anticorps, eux, demandent plusieurs jours."],
    ["Quelques LB adaptés, et leurs anticorps", false, "Les LB sont là. Mais sans antigène, ils ne deviennent pas des plasmocytes.", "Quelles cellules sécrètent des anticorps ? Se sont-elles déjà formées ?"],
    ["Aucun LB adapté, mais quelques anticorps", false, "D’où viendraient ces anticorps, sans LB ?", "Quelles cellules sont à l’origine des anticorps ?"],
    ["Aucun LB adapté, et aucun anticorps", false, "Alors l’antigène n’aurait trouvé aucune cellule. Repense aux vingt-quatre lymphocytes.", "Repense aux vingt-quatre lymphocytes d’une souris qui n’avait jamais vu l’antigène."]]) } },
{ cle: "fin", beat: 8, scene: "end", cadreToile: [40, 10, 900, 540], set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3000, w: 300 }],
  text: ["Ton corps a déjà des lymphocytes pour des microbes qu’il n’a jamais vus.", { t: "Il lui faut quelques jours la première fois, et moins la seconde.", fort: true }], html: () => finHTML() },
];

function pariForme() { const r = ctx.rep("avance-pari"); return r == null ? "" : r === 1 ? "C’était ton pari du début : la souris savait déjà fabriquer cette forme. " : r === 0 ? "Au début, tu avais parié sur un moule. Des savants l’ont cru aussi. " : "Au début, tu avais parié sur un anticorps sans forme fixe. La forme existe, et elle ne change pas. "; }

/* ---------- les mots ---------- */
const mots = {
  anticorps: { t: "anticorps", d: "Une protéine libre, dans le sang et la lymphe. Elle se fixe à une molécule précise. On dit aussi immunoglobuline." },
  antigene: { t: "antigène", d: "Une molécule que des lymphocytes reconnaissent comme étrangère, et qui déclenche une réponse. Sur une bactérie, il y en a plusieurs." },
  macrophage: { t: "macrophage", d: "Une grande cellule qui avale et digère les microbes. Elle en montre des morceaux sur son CMH de classe II." },
  lymphocyte: { t: "lymphocyte", d: "Une petite cellule de défense, dans le sang, la lymphe et les ganglions. Il y a deux familles, B et T." },
  lb: { t: "lymphocyte B, LB", d: "Il porte des anticorps sur sa membrane : ce sont ses récepteurs. Il peut fixer un antigène libre." },
  plasmocyte: { t: "plasmocyte", d: "Un lymphocyte B qui s’est transformé. Il est plus gros, et il sécrète des anticorps, d’un seul type." },
  humorale: { t: "réponse à médiation humorale", d: "Du latin humor, liquide. La défense passe par des molécules libres, les anticorps." },
  cellulaire: { t: "réponse à médiation cellulaire", d: "La défense passe par des cellules, les LTc. Elles touchent leur cible." },
  selection: { t: "sélection clonale", d: "Enrichissement : ce nom n’est pas dans le programme. L’antigène choisit une cellule, qui donne un clone, des cellules toutes pareilles. Idée de Burnet. Plus tard, les anticorps s’ajustent encore un peu." },
  agglutination: { t: "agglutination", d: "Des anticorps attachent des globules ou des microbes entre eux, en paquets visibles. C’est le signe que ces anticorps sont là." },
  ltc: { t: "LTc", d: "Lymphocyte T cytotoxique : « qui tue des cellules ». Les sujets écrivent aussi Tc. Il vient d’un LT8." },
  lt8: { t: "LT8", d: "Un lymphocyte T qui porte le marqueur CD8. Activé, il se multiplie et se différencie en LTc. Les sujets écrivent aussi T₈." },
  lt4: { t: "LT4", d: "Un lymphocyte T qui porte le marqueur CD4. Il aide les autres. Les sujets écrivent aussi T₄, ou Tₕ. En anglais, helper veut dire « qui aide »." },
  cd: { t: "CD4 et CD8", d: "Des marqueurs des lymphocytes T. CD8 va avec le CMH de classe I, CD4 avec le CMH de classe II. Au bac 2017 : « Du récepteur T et du marqueur CD₈ avec le déterminant antigénique et le CMHI »." },
  lyse: { t: "lyse", d: "La destruction d’une cellule : sa membrane s’ouvre, son contenu sort." },
  sensibilise: { t: "sensibilisé", d: "Se dit d’un lymphocyte qui a déjà rencontré son antigène, et qui s’est multiplié." },
  determinant: { t: "déterminant antigénique", d: "La petite partie de l’antigène qui est reconnue. Pour un LT, c’est le peptide que porte le CMH." },
  apoptose: { t: "apoptose", d: "Une mort programmée : la cellule se démonte elle-même, sur ordre." },
  thymus: { t: "thymus", d: "Un organe de la poitrine, devant le cœur. Il est grand chez l’enfant, puis il diminue." },
  mature: { t: "maturation", d: "Le temps où un lymphocyte devient capable de répondre. Il acquiert ses récepteurs, et ceux qui viseraient le corps sont éliminés." },
  lymphoide: { t: "organe lymphoïde", d: "Un organe où les lymphocytes naissent ou mûrissent (central) ou rencontrent l’antigène (périphérique)." },
  grm: { t: "GRM", d: "Globules rouges de mouton. Pour une souris, ils sont étrangers : ils jouent le rôle d’antigène." },
  pha: { t: "PHA", d: "Une substance tirée d’une plante. Elle active beaucoup de lymphocytes à la fois. Le sujet dit qu’elle « joue le rôle d’antigène »." },
  cpa: { t: "cellule présentatrice d’antigène, CPA", d: "Une cellule qui avale un antigène, puis en montre un morceau sur son CMH de classe II. Le macrophage en est une." },
  interleukine: { t: "interleukines", d: "Des messagers que des cellules de défense s’envoient. Les LT4 en sécrètent." },
  ifn: { t: "IFN-γ", d: "Interféron gamma : un messager sécrété par des lymphocytes T. Le sujet l’appelle une cytokine, comme les interleukines." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["nossal-lire"], "ce que fait un plasmocyte", "l’exercice 1"],
  [["y"], "les deux bouts d’un anticorps", "l’exercice 3"],
  [["rappel"], "dehors ou dans la cellule", "l’exercice 3"],
  [["souche"], "le peptide et le CMH", "l’exercice 4"],
  [["lt4"], "LT4 et LTc", "l’exercice 5"],
  [["lots", "bac22-cooperer", "bac22-nature", "messager"], "les lots à comparer", "l’exercice 6"],
  [["probleme", "hypothese"], "la cause et le résultat", "l’exercice 7"],
  [["bac22-courbe", "deux-courbes"], "lire une courbe, puis dire ce qu’elle montre", "l’exercice 8"],
  [["retour"], "avant et après la rencontre", "l’exercice 2"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [], P = (k, v, oui, non) => { if (ctx.rep(k) != null) paris.push(ctx.rep(k) === v ? oui : non); };
  P("choisir", 1, "tu avais prévu les quelques cellules déjà prêtes", "les deux lymphocytes déjà prêts t’ont surpris"); P("tube-pari", 1, "tu avais prévu que l’anticorps ne détruit pas", "le virus entier, sous ses anticorps, t’a surpris"); P("transfert-pari", 1, "tu avais prévu la souris 2", "la souris 2 t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="im-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="im-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="im-res">Dans les exercices, d’autres lots et d’autres courbes t’attendent.</p><a class="lien-exos" href="/pilote/immunite-reponse/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Humorale ou cellulaire ?</div><ol><li>Cherche ce qui agit : un sérum, ou des cellules.</li><li>Les anticorps d’un sérum : humorale.</li><li>Des LTc : cellulaire.</li><li>Écris « spécifique », puis « car ».</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const suivantLibre = (sel) => { const s = root.querySelector(`${sel}:not([disabled])`); if (s) s.focus({ preventScroll: true }); };
const versSuite = () => { const n = $("#next"); if (n) n.focus({ preventScroll: true }); };
const CTL = {
  // une chaîne, ou une phrase, à construire maillon par maillon ; un maillon faux se grise et reçoit un indice
  chaine: { html: () => `<div id="impose"></div><p class="ctl-note" id="imdit" aria-live="polite"></p><div class="ctl im-pile" id="imchx" role="group" aria-label="Les morceaux à choisir"></div><div class="im-suite" id="imfin"></div>`,
    init(st) {
      const C = CHAINES[st.cle], Z = S.irCh[st.cle], tous = [...C.M, ...C.X.map((x) => x[0])], sc = scenes[st.scene];
      const sync = (msg) => {
        const fini = Z.pose.length >= C.M.length;
        $("#impose").innerHTML = !Z.pose.length ? "" : ty(C.phrase ? `<p class="im-phrase">${Z.pose.map((i) => C.M[i]).join(" ")}${fini ? "" : " …"}</p>` : `<ol class="im-chaine">${Z.pose.map((i) => `<li>${C.M[i]}</li>`).join("")}</ol>`);
        $("#imdit").innerHTML = ty(msg || (fini ? "" : C.phrase ? "Choisis le premier morceau." : C.numeros ? "Que montre l’image 1 ?" : "Choisis le premier maillon."));
        $("#imchx").innerHTML = fini ? "" : C.ordre.filter((i) => !Z.pose.includes(i)).map((i) => `<button type="button" class="ctl-btn im-choix" data-m="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(tous[i])}</button>`).join("");
        $("#imfin").innerHTML = fini ? fiches(ty(C.suite)) : "";
        root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => clic(+b.dataset.m)));
      };
      const clic = (i) => {
        if (i === Z.pose.length) {
          Z.pose.push(i); Z.ko = new Set(); const p = C.P && C.P[Z.pose.length - 1], fini = Z.pose.length >= C.M.length;
          if (p) { garder(st, p); ctx.stop(); ctx.tween(sc, p, 700); }
          sync(fini ? (C.phrase ? "<b>Ta réponse est complète.</b>" : C.numeros ? "<b>Les trois images ont leur nom.</b>" : "<b>Ta chaîne est complète.</b>") : C.numeros ? `Oui. Et l’image ${Z.pose.length + 1} ?` : "Oui. Et ensuite ?"); ctx.majNav();
        } else { Z.ko.add(i); sync(i >= C.M.length && !(/^donc /i.test(tous[i]) && Z.pose.length < C.M.length - 1) ? C.X[i - C.M.length][1] : `Pas maintenant. ${C.I[Z.pose.length]}`); }
        ctx.voir($("#imdit")); if (Z.pose.length >= C.M.length) versSuite(); else suivantLibre("[data-m]");
      };
      sync(Z.pose.length && Z.pose.length < C.M.length ? "Et ensuite ?" : "");
    } },
  // une question à la fois, et la réponse qui lui va
  relier: { html: () => `<p class="ctl-note" id="imdit" aria-live="polite"></p><div class="ctl im-pile" id="imchx" role="group" aria-label="Les réponses à choisir"></div><div class="im-suite" id="imfin"></div>`,
    init(st) {
      const C = RELIER[st.cle], Z = S.irRe[st.cle], N = C.paires.length, sc = scenes[st.scene];
      const sync = (msg) => {
        const fini = Z.n >= N;
        $("#imdit").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "" : `<b>${C.q(C.paires[Z.n][0])}</b>`));
        $("#imchx").innerHTML = fini ? "" : C.ordre.filter((i) => i >= Z.n).map((i) => `<button type="button" class="ctl-btn im-choix" data-r="${i}"${Z.ko.has(i) ? " disabled" : ""}>${ty(i < N ? C.paires[i][1] : C.X[i - N][0])}</button>`).join("");
        $("#imfin").innerHTML = (Z.n ? `<ul class="im-paires">${C.paires.slice(0, Z.n).map(([a, b]) => `<li>${ty(C.f(a, b))}</li>`).join("")}</ul>` : "") + (fini ? fiches(ty(C.suite)) : "");
        root.querySelectorAll("[data-r]").forEach((b) => b.addEventListener("click", () => {
          const i = +b.dataset.r;
          if (i === Z.n) { const p = C.P[Z.n]; Z.n++; Z.ko = new Set(); garder(st, p); ctx.stop(); ctx.tween(sc, p, 700); sync(Z.n >= N ? C.fini : "Oui."); ctx.majNav(); } else { Z.ko.add(i); sync(i < N ? C.non[Z.n] : C.X[i - N][1]); }
          ctx.voir($("#imdit")); if (Z.n < N) suivantLibre("[data-r]"); else versSuite();
        }));
      };
      sync("");
    } },
};
/** les fiches de mots, dans un texte posé par un contrôle */
function fiches(h) { return h.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, c, t) => (mots[c] ? `<button type="button" class="mot" data-mot="${c}" aria-expanded="false">${t || c}</button>` : t || c)); }

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  plain: (s) => s.replace(/IFN-γ/g, "interféron gamma").replace(/\bLTc\b/g, "L T c").replace(/\bLT([48])\b/g, "L T $1").replace(/2ᵉ/g, "deuxième") };
});
}
