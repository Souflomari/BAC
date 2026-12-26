/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La seconde dose » : quand la défense se trompe, quand on l'aide (SVT, 2ᵉ Bac, filière SVT), format v3.
 * Plan d'auteur : docs/refonte/specs/immunite-aides.md. Sujets et corrigés, mot pour mot, coquilles comprises :
 * docs/sujets/svt/epreuve-{2017-normale,2019-normale,2026-normale}-filiere-svt.md, docs/sujets/svt/energie.md (2024 normale, I. a),
 * docs/sujets/_incoming/svt-{2018-n-immunologie,2018-r-immunologie,2023-n-2025-r-partie1}.md.
 *
 * Neuf parties : l'énigme, ce qu'il faut savoir, l'allergie, le VIH, deux courbes, le vaccin et le sérum, la greffe de moelle, le bac, le bilan.
 * Les scènes : immunite-aides-scenes-{a,b,c}.js ; les données et les règles : immunite-aides-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./immunite-aides-autrement";
import { outilsImmunite, CHAINE, LU19, LU18, LOTS, fr } from "./immunite-aides-outils";
import { scenesA } from "./immunite-aides-scenes-a";
import { scenesB } from "./immunite-aides-scenes-b";
import { scenesC } from "./immunite-aides-scenes-c";

const FIN = [
  ["L’allergie est une mémoire qui se trompe.", "Des IgE arment les mastocytes."],
  ["Le VIH entre dans les LT4.", "Sans eux, les deux réponses faiblissent."],
  ["Un vaccin laisse une mémoire.", "Il prépare, souvent pour des années."],
  ["Un sérum donne des anticorps.", "Il agit tout de suite, puis s’efface."],
  ["Une greffe de moelle refait la source.", "Il faut un donneur au CMH compatible."],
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
  vih1: { t: "L’énoncé (2019 normale, exercice 4, question 1)", d: `<p>« Le document 1 montre l’évolution du nombre des lymphocytes T4 et de la charge virale suite à l’infection par le VIH. »</p><p>« <b>Remarque : La charge virale correspond à la concentration du virus dans le sang et elle est indiquée en nombre de copies d’ARN viral par millilitre de plasma.</b> »</p><p><b>1.</b> En vous basant sur le document 1, <b>décrivez</b> l’évolution du nombre des lymphocytes T4 et de la charge virale, puis <b>déduisez</b> l’effet de l’infection par le VIH sur la réponse immunitaire. <b>(1.25pts)</b></p>`, n: "Le document 1 est redessiné dans la scène." },
  vih3: { t: "L’énoncé (2019 normale, exercice 4, question 3)", d: `<p>« Les macaques du premier lot ont reçus une série de cinq injections de ce vaccin. » « Les macaques du deuxième lot n’ont reçus aucune injection. » « Par la suite, les macaques des deux lots ont été exposés au virus. »</p><p><b>3. Comparez</b> la charge virale chez des macaques vaccinés et des macaques non vaccinés, puis <b>déduisez</b> l’action du vaccin expérimenté sur la charge virale. <b>(0.75 pt)</b></p>`, n: "Le document 3 est redessiné dans la scène." },
  vih4: { t: "L’énoncé (2019 normale, exercice 4, question 4)", d: `<p>« L’étude des mécanismes de la destruction des lymphocytes T4, infectés par le VIH, par les lymphocytes T cytotoxiques permet de dégager deux mécanismes conduisant à la mort de la cellule cible. »</p><p>« <b>N.B : malgré la destruction des LT4 infectées par le VIH, les macaques continue à produire des LT4 sain.</b> »</p><p><b>4.</b> En vous basant sur le document 4 et votre réponse aux questions 2 et 3, <b>expliquez</b> le mécanisme d’action du vaccin testé chez les macaques étudiés. <b>(1 pt)</b></p>`, n: "Le document 4 montre un LTc et un LT4 infecté. Dans une figure, le LTc envoie une molécule qui donne l’ordre de mourir ; dans l’autre, il libère des perforines et des granzymes." },
  tetanos: { t: "L’énoncé (2018 normale, exercice 3, question 1)", d: `<p>« Le document 1 représente la variation de la quantité d’anticorps en fonction du temps, après contamination par le bacille tétanique, chez une personne non vaccinée contre le tétanos (figure -a-) et chez une autre personne vaccinée contre cette maladie (figure -b-). »</p><p><b>1. Comparez</b> la réaction de l’organisme contre le bacille tétanique chez la personne vaccinée à celle chez la personne non vaccinée. (1 pt)</p>`, n: "Le document 1 est redessiné dans la scène." },
  lots: { t: "L’énoncé (2018 normale, exercice 3, question 2)", d: `<p>« Deux lots de souris A et B reçoivent une première injection de globules rouges de mouton (GRM) au jour 0. Après 30 jours, les souris du lot A reçoivent une seconde injection de GRM, alors que les souris du lot B reçoivent une injection de globules rouges de lapin (GRL).Ces GRM et GRL jouent le rôle d’antigènes pour les souris. »</p><p><b>2. Déduisez</b> les deux caractéristiques de la réponse immunitaire mises en évidence à partir des résultats présentés dans le document 2. <b>Justifiez</b> votre réponse. (1 pt)</p>`, n: "La scène garde du document 2 le nombre le plus haut de plasmocytes, contre l’antigène de la seconde injection." },
  red18: { t: "L’énoncé (2018 rattrapage, exercice 4, question 1)", d: `<p>« Dans certains cas comme celui du SIDA, le dérèglement de la fonction des LT4 entraîne des conséquences graves sur la réponse immunitaire. Le document 1 présente l’évolution du nombre des LT4 et du nombre de virus VIH dans le sang d’une personne infectée par le VIH. »</p><p><b>1.</b> En vous basant sur les données du document 1, <b>décrivez</b> l’évolution du nombre de VIH et des LT4 entre la 6eme et la 12eme semaine d’une part et pendant la phase du SIDA déclaré d’autre part, puis <b>expliquez</b> l’évolution du nombre de VIH durant les deux phases. (1pt)</p>`, n: "Le document 1 est redessiné dans la scène : en trait plein le virus, en tirets les LT4. À la semaine 6, le document porte aussi la mention « Apparition d’anticorps spécifiques »." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail im-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}<p class="im-note">${e.n || NOTE}</p></details>`); };
const cite = (...L) => `<blockquote class="im-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;

/* ---------- les chaînes à construire ----------
   M : les maillons, dans l'ordre ; X : [maillon en trop, retour] ; ordre : l'ordre des boutons ; I : l'indice si le maillon choisi n'est pas le suivant ;
   phrase : les maillons forment une phrase ; P : ce que la scène montre après chaque maillon. */
const N_ = (n) => Array.from({ length: n }, (_, i) => ({ n: i + 1 }));
const CHAINES = {
  "ige-ordre": { M: ["une cellule présente l’allergène à un LT4", "des LB, aidés, deviennent des plasmocytes", "ces plasmocytes sécrètent des IgE", "les IgE se fixent sur des mastocytes"], X: [["les mastocytes sécrètent des IgE", "Une seule famille de cellules sécrète des anticorps. Laquelle ?"], ["les mastocytes libèrent leur histamine", "Pas au premier contact : aucun signe ne se voit. Que manque-t-il encore au mastocyte ?"]], ordre: [3, 5, 1, 0, 4, 2], P: N_(4),
    I: ["Comme toute réponse spécifique : qui montre l’intrus ?", "Le LT4 est prévenu. Qui aide-t-il ?", "Que font des plasmocytes ?", "Les IgE sont sorties. Où vont-elles ?"],
    suite: `<p>C’est la <b>sensibilisation</b>. Rien ne se voit, mais le [[mastocyte|mastocyte]] est armé.</p>Au bac 2026 (0,5 pt), « Au cours de la phase de la sensibilisation allergique : »${cite("« Les plasmocytes secrètent les immunoglobulines de type E (IgE). »")}<p>Au bac 2017 (0,25 pt), réponse « vrai » :</p>${cite("« La phase de sensibilisation allergique consiste en la fixation des anticorps spécifiques de l’allergène sur les membranes des mastocytes et des basophiles. »")}<p>Les basophiles sont des cellules du sang, armées de la même façon.</p>` },
  contact2: { M: ["l’allergène relie deux IgE voisines", "le mastocyte vide ses grains", "l’histamine se répand dans le tissu", "les vaisseaux s’élargissent et fuient"], X: [["de nouveaux plasmocytes se forment", "Il faudrait plusieurs jours. Ici, tout va vite : sers-toi de ce qui est déjà en place."], ["des LTc percent les mastocytes", "Le mastocyte n’est pas infecté. Aucun LTc ne le vise."]], ordre: [2, 4, 0, 5, 3, 1], P: N_(4),
    I: ["L’allergène revient. Que trouve-t-il sur le mastocyte ?", "Le mastocyte est alerté. Que contient-il ?", "Les grains sont sortis. Que contiennent-ils ?", "Finis par le vaisseau. Que lui fait l’[[histamine|histamine]] ?"],
    suite: `<p>Quelques minutes suffisent, car tout était déjà en place. De là viennent les signes : rougeur, gonflement, nez qui coule, bronches qui se serrent.</p><p><b>Et le chien de Richet ?</b> On l’explique aujourd’hui ainsi : sa première dose l’avait armé. À la seconde, l’histamine part dans tout le corps à la fois. Les vaisseaux s’ouvrent tous, la tension s’effondre : c’est le [[choc|choc]].</p>` },
  definir: { phrase: 1, M: ["C’est une réaction immunitaire spécifique,", "dirigée contre certaines substances,", "souvent inoffensives pour le corps :", "les allergènes."], X: [["C’est un manque de défense du corps,", "Compte ce que tu as vu : des LB aidés, des anticorps, un second contact plus vif. Est-ce un manque ?"], ["toujours dangereuses pour le corps :", "Le poisson et les cacahuètes nourrissent la plupart des gens. Sont-ils toujours dangereux ?"]], ordre: [4, 2, 0, 5, 3, 1],
    I: ["Commence par ce que c’est.", "Une réaction contre quoi ?", "Ces substances sont-elles des poisons ?", "Finis par leur nom."],
    suite: `Le corrigé (0,5 pt) :${cite("« réaction immunitaire spécifique dirigée contre certaines substances souvent inoffensives pour le corps (les allergènes) »")}<p>Le programme précise : <b>hypersensibilité immédiate</b>. Immédiate, car les signes viennent en quelques minutes.</p>` },
  "vih-cycle": { M: ["la gp120 se fixe au récepteur CD4", "l’ARN du virus et ses enzymes entrent", "l’ARN est copié en ADN", "cet ADN s’intègre à celui de la cellule", "la cellule fabrique ARN et protéines du virus", "de nouveaux virus s’assemblent et sortent"], X: [["le virus se divise en deux", "Un virus n’est pas une cellule : il ne se divise pas. Qui le fabrique ?"]], ordre: [3, 6, 0, 4, 2, 5, 1], P: N_(6),
    I: ["Le virus est dehors. Que fait-il d’abord ?", "Il est accroché. Qu’est-ce qui passe dans la cellule ?", "L’ARN est dedans. Quelle enzyme l’attend ?", "La copie est en ADN. Où va-t-elle ?", "Les gènes du virus sont dans le noyau. Qui les lit ?", "Toutes les pièces sont là. Finis."],
    suite: `<p>Une fois dans l’ADN de la cellule, les gènes du virus y restent. Si la cellule se divise, elle les copie avec les siens.</p><p>La sortie s’appelle le <b>bourgeonnement</b> : le virus part avec un morceau de membrane. C’est son enveloppe.</p>` },
  seropositif: { phrase: 1, M: ["C’est la présence, dans le sérum,", "d’anticorps spécifiques,", "dirigés contre le VIH."], X: [["de maladies opportunistes,", "Relis le tableau : cette personne n’en a aucune, et elle est séropositive."], ["dirigés contre tous les virus.", "Un anticorps vise un seul antigène. Lequel cherche-t-on ici ?"]], ordre: [3, 1, 4, 0, 2],
    I: ["Où cherche-t-on ?", "Que trouve-t-on dans ce sérum ?", "Ces anticorps, contre quoi ?"],
    suite: `Le corrigé (0,5 pt) :${cite("« présence d’anticorps spécifiques contre les déterminants antigéniques du VIH dans le sérum. »")}<p>Séropositif : la personne est infectée, souvent sans aucun signe. SIDA : la dernière étape, quand les LT4 manquent. Entre les deux, il peut se passer des années.</p><p>Une exception : un nouveau-né peut porter, jusqu’à 18 mois environ, les anticorps de sa mère, sans être infecté.</p>` },
  "bac19-copie": { phrase: 1, M: ["Les LT4 diminuent progressivement,", `d’environ ${LU19.lt4} à environ ${LU19.fin} cellules/µL après 10 ans.`, "La charge virale monte jusqu’à un pic vers la 6ᵉ semaine,", "entre 10⁶ et 10⁷ copies/mL.", "Puis elle se stabilise entre 10³ et 10⁴,", "et elle remonte après 8 ans, au-delà de 10⁷."], X: [["d’environ 10⁷ à environ 10³ cellules/µL après 10 ans.", "Ces puissances de 10 sont sur l’autre axe, celui du virus. Lis les LT4 à gauche."], ["Puis elle devient nulle pendant des années,", "La courbe pleine s’approche-t-elle du bas ? Lis sa valeur, à droite."]], ordre: [4, 6, 2, 0, 7, 5, 1, 3],
    I: ["Commence par les LT4.", "Donne deux valeurs, au début et à la fin.", "Passe à l’autre courbe : que fait-elle d’abord ?", "Donne la hauteur de ce pic.", "Après le pic, que devient la charge ?", "Et à la fin ?"],
    suite: `Le corrigé (0,5 + 0,5 pt) :${cite("« Le nombre des lymphocytes T₄ a diminué progressivement après l’infection par le virus VIH. Il est passé de 900 cellules/µl à environ 50 cellules/µl après 10 ans de l’infection »", "« La charge virale a augmenté rapidement après l’infection pour atteindre son pic (entre 10⁶ et 10⁷ copies/ml de plasma) après la 6ᵉᵐᵉ semaine de l’infection. Après elle a diminuée pour se stabiliser à une valeur (entre 10³ et 10⁴ copies/ml de plasma. Après 8 ans elle a augmenté de nouveau pour atteindre une valeur supérieure à 10⁷ copies/ml de plasma »")}<p>Il lit ${LU19.corrige} au départ, on lit plutôt ${LU19.lt4} : écris « environ ». Les LT4 remontent un peu vers la 12ᵉ semaine. Le corrigé ne le dit pas ; tu peux l’écrire.</p>` },
  "bac19-deduire": { M: CHAINE["bac19-deduire"], X: [["le nombre de macrophages baisse", "Aucune courbe ne montre les macrophages. Déduis de ce que tu as lu."], ["le virus libère une toxine", "Le document ne parle d’aucune toxine. Quelle cellule voit-on diminuer ?"]], ordre: [3, 4, 1, 0, 5, 2], P: N_(4),
    I: ["Pars de la cause.", "Quelle courbe descend ?", "À quoi servaient ces cellules ?", "Finis par ce que subit le malade."],
    suite: `Le corrigé (0,25 pt) :${cite("« infection par VIH → ↓ LT4 → ↓ défenses immunitaires de l’organisme → organisme exposé aux maladies opportunistes. »")}<p>Des flèches suffisent, si chaque maillon entraîne le suivant.</p>` },
  tracer: { M: ["le virus fait un pic, les LT4 chutent", "le virus baisse, les LT4 remontent un peu", "le virus reste bas, les LT4 baissent lentement", "le virus remonte, les LT4 disparaissent presque"], X: [["le virus est à zéro, les LT4 sont stables", "Pendant ces années, le virus se copie toujours. Que deviennent alors les LT4 ?"]], ordre: [2, 4, 1, 3, 0], P: N_(4),
    I: ["Les premières semaines : le virus arrive, il se multiplie vite.", "Vers trois mois, le pic est passé.", "Des années sans signe. Les LT4 sont-ils à l’abri ?", "La dernière phase, celle des maladies opportunistes."],
    suite: "<p>Refais ce tracé sur une feuille, sans regarder. Il te faut un titre, deux axes avec leur nom, et une légende.</p><p>On te demande l’allure : les phases dans le bon ordre, et le bon sens de chaque courbe.</p>" },
  "bac18-lire": { phrase: 1, M: ["Les deux personnes produisent des anticorps contre le tétanos.", "Chez la personne vaccinée, ils apparaissent presque tout de suite,", "alors que l’autre attend environ 7 jours.", `Elle en produit bien plus : environ ${LU18.vacc} UA,`, `contre environ ${LU18.non} UA chez l’autre.`, "Et ses anticorps persistent plus longtemps."], X: [["Seule la personne vaccinée produit des anticorps.", "Regarde la figure de gauche : la courbe est basse, mais elle existe."], ["contre environ 600 UA chez l’autre.", "Sur cet axe, chaque graduation multiplie par dix. Entre 1 et 10, on lit combien ?"]], ordre: [5, 2, 6, 0, 4, 7, 1, 3],
    I: ["Commence par ce que les deux ont en commun.", "Première différence : le délai.", "Un délai seul ne compare rien. Et chez l’autre ?", "Deuxième différence : la quantité.", "Il manque la valeur de l’autre personne.", "Dernière différence : la durée."],
    suite: `Le corrigé (4 × 0,25 pt) :${cite("« Production d’anticorps anti-titaniques chez les deux personnes après contact avec l’antigène. »", "« La réponse immunitaire se manifeste après sept jours de la contamination chez la personne non vaccinée, alors qu’elle est immédiate chez la personne vaccinée »", "« La personne vaccinée produit une forte quantité d’anticorps (≈ 8000 UA), contrairement à la personne non vaccinée qui produit une faible quantité d’anticorps (≈ 8 UA). »", "« Les anticorps persistent pendant une plus longue durée dans le corps de la personne vaccinée par rapport à la personne non vaccinée. »")}<p>Il lit ${LU18.corrige[0]} et ${LU18.corrige[1]} ; sur la courbe, on lit plutôt ${LU18.vacc} et ${LU18.non}. Sur un tel axe, écris « environ ».</p>` },
  "moelle-ordre": { M: CHAINE["moelle-ordre"], X: [["injecter les cellules dans la moelle épinière", "La moelle épinière est faite de neurones. Par où les cellules du sang voyagent-elles ?"]], ordre: [4, 2, 5, 0, 3, 1], P: N_(5),
    I: ["Avant tout, il faut quelqu’un.", "Il reste des cellules malades. Qu’en fait-on ?", "La place est libre. Par où entrent les nouvelles cellules ?", "Elles circulent dans le sang. Où s’arrêtent-elles ?", "Elles sont chez elles. Que font-elles ?"],
    suite: "<p>Il faut plusieurs semaines. Pendant ce temps, le malade est presque sans défense : on le protège des microbes.</p><p>On cherche d’abord parmi les frères et sœurs. Pour chacun, la chance d’avoir les deux mêmes blocs de CMH est d’une sur quatre.</p>" },
  "seul19-vaccin": { M: CHAINE["seul19-vaccin"], X: [["les LT4 percent les virus libres", "Percer des cellules, c’est le travail des LTc. Et leur cible est une cellule."], ["le vaccin détruit lui-même les virus", "Le vaccin est injecté bien avant le virus. Quelles cellules a-t-il préparées ?"]], ordre: [2, 5, 0, 4, 6, 1, 3], P: N_(5),
    I: ["Pars du vaccin : quelles cellules prépare-t-il ?", "Que fait un LTc à une cellule infectée ?", "Ces cellules fabriquaient quelque chose. Quoi ?", "Moins de virus fabriqués. Que voit-on dans le sang ?", "Finis par le corps entier."],
    suite: `Le corrigé (0,25 + 0,5 + 0,25 pt) :${cite("« L’utilisation du vaccin conduit à l’augmentation des LTc »", "« → destruction des lymphocytes LT₄ infectées par le VIH à travers deux voies : la libération de la perforine et des granzymes ou des signaux provoquant la mort cellulaire de la cellule infectée → diminution de nombres des lymphocytes T₄ infectées »", "« →diminution de la charge virale→ éviter l’apparition des maladies opportunistes »")}<p>« Diminution » : par rapport aux non vaccinés. Pour le demi-point, nomme les deux voies. Et reste mesuré : ce vaccin d’essai freine le virus, il ne l’élimine pas.</p>` },
};

/* ---------- relier : une question à la fois, les réponses au choix ----------
   q(a) : la question ; f(a, b) : la ligne posée ; paires ; X : [réponse en trop, retour] ; non : l'indice de chaque question. */
const RELIER = {
  "vih-carte": { q: (a) => `${a} : que fait-${/ARN$/.test(a) ? "il" : "elle"} ?`, f: (a, b) => `${a} : <b>${b}</b>`, paires: [["1. La gp120", "se fixe au récepteur CD4"], ["2. L’enveloppe", "entoure le virus, comme une membrane"], ["3. La capside", "protège l’ARN, au centre"], ["4. L’ARN", "porte les gènes du virus, en deux copies"], ["5. La transcriptase inverse", "copie l’ARN en ADN"]], X: [["fabrique l’énergie du virus", "Un virus ne fabrique pas d’énergie. Il utilise la cellule."]], ordre: [2, 5, 0, 4, 1, 3], P: N_(5),
    non: ["Elle dépasse, à la surface. Qui touche-t-elle en premier ?", "Regarde sa place : c’est le cercle le plus grand.", "Elle est au centre, autour de quelque chose.", "Où sont écrites les instructions d’un virus ?", "Son nom le dit : l’inverse de la transcription."], fini: "<b>Cinq noms, cinq rôles.</b>",
    suite: "<p>L’enveloppe vient de la membrane de la cellule d’où le virus est sorti. La transcriptase inverse, elle, est déjà dans le virus quand il arrive.</p>" },
  "sans-chef": { q: (a) => a, f: (a, b) => `${a} <b>${b[0].toUpperCase()}${b.slice(1)}.</b>`, paires: [["Que font les LB, sans interleukines ?", "ils donnent peu d’anticorps"], ["Et les LT8 ?", "ils donnent peu de LTc"], ["Alors, que risque le malade ?", "des microbes d’habitude sans danger"]], X: [["ils sont infectés à leur tour", "Reprends le tableau : LB et LT8 ne portent pas CD4. Le virus n’y entre pas."]], ordre: [2, 3, 1, 0], P: [{ pa: 1 }, { pl: 1 }, {}],
    non: ["Suis la flèche vers le bas : que devait donner un LB ?", "De l’autre côté du schéma : que devait donner un LT8 ?", "Les deux armes manquent. Qui en profite ?"], fini: "<b>Un seul maillon manque, et tout faiblit.</b>",
    suite: "<p>Ces infections sont des [[opportuniste|maladies opportunistes]]. Quand elles se déclarent, on parle de [[sida|SIDA]].</p><p>Aujourd’hui, des médicaments bloquent la multiplication du virus. Ils ne guérissent pas, mais les LT4 remontent, et la personne peut vivre longtemps en bonne santé.</p>" },
  comparer: { q: (a) => a, f: (a, b) => `${a} <b>${b}</b>`, paires: [["Que reçoit-on ?", "vaccin : un antigène ; sérum : des anticorps"], ["Quand est-on protégé ?", "vaccin : après des semaines ; sérum : aussitôt"], ["Pour combien de temps ?", "vaccin : souvent des années ; sérum : peu de temps"], ["Le corps en garde-t-il une mémoire ?", "vaccin : oui ; sérum : non"]], X: [["vaccin : aussitôt ; sérum : après des semaines", "C’est l’inverse. Lequel des deux donne une arme toute prête ?"]], ordre: [3, 1, 4, 0, 2], P: N_(4),
    non: ["Repense aux deux flacons.", "Lequel laisse le corps faire tout le travail ?", "Des anticorps reçus s’usent. Une mémoire, bien moins.", "Dans quel cas les LB ont-ils travaillé ?"], fini: "<b>Ton tableau est complet.</b>",
    suite: `Au bac 2023 (0,25 pt chacun), la sérothérapie est :${cite("« Moyen d’aide au système immunitaire à action rapide. »")}et la vaccination :${cite("« Moyen d’aide au système immunitaire basé sur la mémoire immunitaire. »")}` },
  "seul19-charge": { q: (a) => a, f: (a, b) => `${a} <b>${b[0].toUpperCase()}${b.slice(1)}.</b>`, paires: [["À 8 semaines, la charge des non vaccinés, face à celle des vaccinés ?", "elle est environ 5 fois plus grande"], ["De 8 à 24 semaines, chez les non vaccinés ?", "elle est à peu près multipliée par 2"], ["De 8 à 24 semaines, chez les vaccinés ?", "elle augmente très peu"], ["Donc, que fait le vaccin testé ?", "il freine la multiplication du virus"]], X: [["elle est environ 20 fois plus grande", "25 moins 4,6, cela fait environ 20. C’est une différence. « Combien de fois » demande une division."], ["il élimine le virus du corps", "La barre des vaccinés est-elle à zéro ?"]], ordre: [4, 1, 5, 3, 0, 2], P: [{}, {}, {}, {}],
    non: ["Divise 25 par 4,6.", "Compare les deux barres vides.", "Compare les deux barres pleines.", "Reviens au vaccin : une cause, un effet."], fini: "<b>Deux comparaisons, une déduction.</b>",
    suite: `Le corrigé (3 × 0,25 pt) :${cite("« A la 8ᵉ semaine, de l’exposition au virus, la charge virale chez les macaques non vaccinés est presque 5 fois plus importante que chez les macaques vaccinés. »", "« Après 24 semaines la charge virale n’a pas beaucoup augmenté chez les macaques vaccinés alors que chez les non vaccinés elle s’est multipliée par deux »", "« Le vaccin expérimenté inhibe la multiplication du VIH »")}` },
  synthese: { q: (a) => a, f: (a, b) => `${a} <b>${b[0].toUpperCase()}${b.slice(1)}.</b>`, paires: [["Que détruit le VIH ?", "les LT4, qui aident les autres"], ["Dans l’allergie, qu’est-ce qui arme les mastocytes ?", "des IgE, contre une cible inoffensive"], ["Que laisse un vaccin ?", "des lymphocytes mémoire"], ["Que donne un sérum ?", "des anticorps tout faits, pour un temps"], ["Que remplace une greffe de moelle ?", "la source des lymphocytes"]], X: [["les macrophages, qui avalent les microbes", "Aucune de ces cinq situations ne passe d’abord par eux."]], ordre: [2, 4, 5, 0, 3, 1], P: N_(5),
    non: ["Repense au tableau des quatre cellules.", "Un seul type d’anticorps se fixe sur les mastocytes.", "Que trouve-t-on encore des années après ?", "C’est ce que Behring a pris à un animal pour l’autre.", "Remonte tout en haut du schéma."], fini: "<b>Deux dérèglements, trois aides.</b>",
    suite: "<p>Ce schéma est celui de la leçon. Au bac, on peut te demander d’en réaliser un sur les dérèglements : garde les LT4 au centre, l’allergie d’un côté, le SIDA de l’autre.</p>" },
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
  { name: "Le chien de Richet", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "À savoir" }, { name: "Une réaction en quelques minutes", court: "Minutes" }, { name: "Le VIH", court: "Le VIH" },
  { name: "Lire deux courbes", court: "Courbes" }, { name: "Vaccin, sérum", court: "Vaccin" }, { name: "Refaire la source", court: "La source" }, { name: "Au bac : à toi", court: "Au bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const chaineFaite = (k) => () => S.irCh[k].pose.length >= CHAINES[k].M.length;
const relierFait = (k) => () => S.irRe[k].n >= RELIER[k].paires.length;
const SCHEMA = "schéma : tailles non réelles";
/** la machine, au repos ou au travail : ce qu'on ne nomme pas est éteint */
const REPOS = { jeu: "machine", n: 0, tg: 0, mo: 1, lb: 0, lt4: 0, lt8: 0, aide: 0, ac: 0, ltc: 0, mem: 0, x4: 0, xm: 0, ser: 0, neu: 0, vac: 0, gre: 0, q: 0, mq: 0, pa: 0, pl: 0 };
const PLEIN = { ...REPOS, lb: 1, lt4: 1, lt8: 1, aide: 1, ac: 1, ltc: 1, mem: 1 };
const BASSE = [10, 10, 980, 480];

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "chien-pari", beat: 0, scene: "carte", tag: "Richet et Portier, 1902", set: { lieu: "chien", r: 0, ti: "Deux doses de poison", su: "" }, sujet: "un second contact qui surprend",
  text: ["Richet et Portier étudient un poison d’anémone de mer. Ils en injectent une petite dose à un chien : il la supporte bien.", "Trois semaines plus tard, ils injectent la même dose.", { t: "Que devient le chien ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 1000 }], apres: { html: "Richet et Portier ne s’attendaient pas à ce résultat. Richet a reçu le prix Nobel pour ce travail, en 1913. Pourquoi une mémoire se retourne-t-elle contre le corps ? Garde la question : la réponse vient dans la partie « Une réaction en quelques minutes »." }, ...BET([
    ["Il va bien : la première dose l’a protégé", "C’est ce qu’on attend d’un second contact. Mais le chien meurt, d’une dose déjà supportée."],
    ["Il va mal : la première dose l’a préparé au pire", "Oui. Il meurt, d’une dose qu’il avait supportée trois semaines plus tôt.", 1],
    ["Il réagit comme la première fois, ni plus ni moins", "La dose est la même, mais pas l’effet : cette fois, le chien meurt."]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "sav-anticorps", beat: 1, scene: "cellule", set: { jeu: "plasmo", r: 0, n: 0, ti: "Une cellule au travail", su: SCHEMA }, sujet: "l’origine des anticorps",
  text: ["Deux rappels, pour la suite. Voici d’abord une cellule qui sécrète des anticorps.", { t: "Quelle cellule est-ce ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["Un LTc, venu d’un lymphocyte T8", false, "Un LTc perce des cellules infectées. Il ne sécrète pas d’anticorps.", "Que libère un LTc : des anticorps, ou des perforines ?"],
    ["Un plasmocyte, venu d’un lymphocyte B", true, "Oui : le LB se multiplie, puis se différencie en plasmocyte."],
    ["Un macrophage, venu d’une cellule du sang", false, "Un macrophage avale et présente. Il ne sécrète pas d’anticorps.", "Quel est le travail du macrophage ?"]]) } },
{ cle: "sav-adn", beat: 1, scene: "schema", set: { jeu: "gene", r: 0, ti: "D’un gène à une protéine", su: "" }, sujet: "de l’ADN à la protéine",
  text: ["Dans nos cellules, un gène sert à fabriquer une protéine. L’information passe par trois molécules.", { t: "Dans quel ordre ?", fort: true }],
  verifie: { reveal: [{ p: { r: 1 }, d: 700 }], ...VF([
    ["L’ARN, puis l’ADN, puis la protéine", false, "Le gène est écrit en ADN : c’est lui le départ.", "En quelle molécule sont écrits nos gènes ?"],
    ["La protéine, puis l’ARN, puis l’ADN", false, "C’est l’ordre inverse. La protéine est le résultat.", "La protéine est-elle le départ, ou l’arrivée ?"],
    ["L’ADN, puis l’ARN, puis la protéine", true, "Oui : transcription, puis traduction."]]) } },

/* ===== 2. l'allergie ===== */
{ cle: "avant", beat: 2, scene: "table", set: { T: "sang", res: 1, n: 0 }, sujet: "le premier contact",
  text: ["Un enfant mange des cacahuètes. Ses parents pensent que c’est la première fois. En quelques minutes, ses lèvres gonflent.", "On analyse tout de suite son sang. Tu sais qu’il faut des jours pour fabriquer des anticorps.", { t: "Que déduis-tu de ce tableau ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "La cacahuète a pu toucher sa peau, ou être cachée dans un gâteau. Ce premier contact ne s’est pas vu : c’est la <b>sensibilisation</b>. La substance qui la provoque, souvent inoffensive pour les autres, est un [[allergene|allergène]]." }, ...VF([
    ["Son corps a déjà rencontré la cacahuète", true, "Oui : ces anticorps n’ont pas pu naître en quelques minutes."],
    ["Son corps réagit dès le premier contact", false, "Alors ces anticorps n’auraient pas eu le temps de se former.", "Combien de temps faut-il pour fabriquer des anticorps ?"],
    ["Son corps se défend mal depuis la naissance", false, "Ses lymphocytes sont en nombre normal, et il fait des anticorps. Sa défense travaille.", "Lis la seconde ligne du tableau."]]) } },
{ cle: "peau-pari", beat: 2, scene: "table", set: { T: "peau1", res: 0, n: 0 }, sujet: "ce que transporte un sérum",
  text: ["L’allergie est-elle dans le sang ? On injecte un peu de sérum sous la peau d’une personne qui n’est pas allergique, à deux endroits.", "Le lendemain, on injecte un extrait de poisson aux deux endroits.", { t: "Où la peau gonfle-t-elle ?", fort: true }],
  pari: { reveal: [{ p: { res: 1 }, d: 700 }], apres: { html: "Pour savoir ce qui cause un effet, on transfère une seule chose à la fois. L’endroit 2 sert de témoin. Un essai de ce genre a été fait en 1921. On ne le fait plus : injecter le sang d’un autre est risqué." }, ...BET([
    ["Nulle part : cette personne n’est pas allergique", "Elle ne l’est pas, et pourtant l’endroit 1 gonfle. Le sérum a apporté quelque chose."],
    ["Aux deux endroits : le poisson irrite la peau", "L’endroit 2 a reçu le même poisson, et il n’a pas changé. Le poisson seul ne suffit pas."],
    ["À l’endroit 1 : ce sérum a apporté la cause", "Oui : seul le sérum change entre les deux endroits.", 1]]) } },
{ cle: "peau-lire", beat: 2, scene: "table", set: { T: "peau2", res: 1, n: 0 }, sujet: "la molécule de l’allergie",
  text: ["On ajoute un troisième endroit : le même sérum, mais un extrait d’œuf.", { t: "Que contient ce sérum, d’après les trois lignes ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une molécule du sang, qui ne vise qu’un seul antigène : c’est un anticorps. Dans l’allergie, il est d’un type particulier, l’[[ige|IgE]]. Les endroits 2 et 3 sont ajoutés par nous, pour la comparaison." }, ...VF([
    ["Une molécule qui vise tous les aliments", false, "Alors l’endroit 3 gonflerait aussi. Avec l’œuf, rien ne se passe.", "Compare les endroits 1 et 3."],
    ["Une molécule qui vise le poisson", true, "Oui : elle agit avec le poisson, pas avec l’œuf."],
    ["Un reste du poisson mangé la veille", false, "Le lendemain, les deux premiers endroits reçoivent du poisson. Un seul gonfle.", "Du poisson, l’endroit 2 en reçoit aussi. Gonfle-t-il ?"]]) } },
{ cle: "ige-ordre", beat: 2, scene: "cellule", cadreToile: BASSE, set: { jeu: "masto", n: 0, r: 0, ti: "Le premier contact", su: SCHEMA }, ctl: "chaine", need: chaineFaite("ige-ordre"), needLabel: "Complète la chaîne", sujet: "la sensibilisation",
  text: ["Comment ces IgE apparaissent-elles ? Tu connais presque toute l’histoire : c’est une réponse humorale.", "Une cellule est nouvelle : le [[mastocyte|mastocyte]]. Il attend dans les tissus, plein de grains.", { t: "Que se passe-t-il au premier contact, dans l’ordre ?", fort: true }] },
{ cle: "contact2", beat: 2, scene: "cellule", cadreToile: BASSE, set: { jeu: "contact", n: 0, r: 0, ti: "Le même allergène revient", su: SCHEMA }, ctl: "chaine", need: chaineFaite("contact2"), needLabel: "Complète la chaîne", sujet: "le second contact",
  text: ["Le mastocyte porte ses IgE. L’allergène revient, et les signes arrivent en quelques minutes.", { t: "Que se passe-t-il, dans l’ordre ?", fort: true }] },
{ cle: "definir", beat: 2, scene: "cellule", cadreToile: BASSE, tag: "2024 normale", set: { jeu: "contact", n: 4, r: 0, ti: "La réponse allergique", su: SCHEMA }, ctl: "chaine", need: chaineFaite("definir"), needLabel: "Compose la définition", sujet: "définir l’allergie",
  text: ["Au bac 2024, dans la première partie, il fallait définir « La réponse allergique. » (0,5 pt).", { t: "Compose la définition, morceau par morceau.", fort: true }] },

/* ===== 3. le VIH ===== */
{ cle: "cible-lire", beat: 3, scene: "table", set: { T: "cible", res: 1, n: 0 }, sujet: "la cible du VIH",
  text: ["Autre dérèglement : cette fois, la défense s’éteint. Un virus en est la cause, le [[vih|VIH]].", "CD4 est un récepteur, à la surface de certaines cellules.", { t: "Dans quelles cellules le VIH entre-t-il ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Sa protéine de surface, la gp120, s’emboîte dans CD4. Au bac 2026, vrai ou faux (0,25 pt), réponse « faux » :${cite("« Le VIH se fixe sur les lymphocytes T₄ après reconnaissance entre la protéine gp₁₂₀ et le récepteur CD₈. »")}` }, ...VF([
    ["Dans celles qui portent CD4", true, "Oui : surtout les LT4, et certains macrophages."],
    ["Dans tous les lymphocytes", false, "Les LB et les LT8 sont aussi des lymphocytes. Le virus n’y entre pas.", "Lis la ligne des LB."],
    ["Dans celles qui portent CD8", false, "Les LT8 portent CD8, et le virus n’y entre pas.", "Quel lymphocyte porte CD8 ? Lis sa ligne."]]) } },
{ cle: "vih-adn", beat: 3, scene: "cellule", set: { jeu: "adn", r: 0, n: 0, ti: "L’ARN du virus est entré", su: SCHEMA }, sujet: "de l’ARN à l’ADN",
  text: ["Les gènes du VIH sont écrits en ARN. Ceux de la cellule sont en ADN, dans le noyau. Le virus va glisser les siens parmi eux.", { t: "Que lui faut-il fabriquer d’abord ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 2600 }], apres: { html: "L’enzyme qui fait cette copie s’appelle la [[ti|transcriptase inverse]]. D’habitude, on va de l’ADN à l’ARN. Le VIH, lui, commence à l’envers." }, ...VF([
    ["Une copie en ARN des gènes de la cellule", false, "C’est ce que la cellule fait chaque jour. Cela n’installe pas les gènes du virus.", "De quels gènes le virus veut-il une copie ?"],
    ["Une protéine à partir de ses propres gènes", false, "Une protéine ne se glisse pas parmi des gènes.", "En quelle molécule les gènes de la cellule sont-ils écrits ?"],
    ["Une copie en ADN de ses propres gènes", true, "Oui : dans l’ADN, seul de l’ADN peut s’insérer."]]) } },
{ cle: "vih-carte", beat: 3, scene: "schema", cadreToile: BASSE, set: { jeu: "vih", n: 0, r: 0, ti: "Le VIH, en coupe", su: "" }, ctl: "relier", need: relierFait("vih-carte"), needLabel: "Trouve les 5 rôles", sujet: "la structure du VIH",
  text: ["Le virus est minuscule, et il a peu de pièces.", { t: "Que fait chacune ?", fort: true }] },
{ cle: "vih-cycle", beat: 3, scene: "cellule", cadreToile: [10, 10, 980, 510], set: { jeu: "cycle", n: 0, r: 0, ti: "Un VIH et un LT4", su: "" }, ctl: "chaine", need: chaineFaite("vih-cycle"), needLabel: "Complète le cycle", sujet: "le cycle du VIH",
  text: ["Un virus rencontre un LT4. Un jour plus tard environ, des virus en sortent.", { t: "Que s’est-il passé entre les deux ?", fort: true }] },
{ cle: "silence-pari", beat: 3, scene: "courbe", tag: "2019 normale", set: { jeu: "vih19", r: 0, ax: 0, n: 0, ti: "Le virus dans le sang, sans traitement", su: "" }, sujet: "les années sans signe",
  text: ["Après un pic, il y a bien moins de virus dans le sang. Pendant des années, la personne se sent en bonne santé.", { t: "Pendant ces années, que devient le nombre de LT4 ?", fort: true }],
  pari: { reveal: [{ p: { r: 1, ax: 1 }, d: 1000 }], apres: { html: "On appelle ces années la phase de latence. Le mot trompe : « latent » veut dire caché, pas arrêté. Dans les cellules, le virus se copie toujours." }, ...BET([
    ["Il revient à son départ : le virus a presque disparu", "La courbe en tirets descend. Il reste du virus, et il entre encore dans des LT4."],
    ["Il baisse peu à peu : le virus se copie toujours", "Oui : année après année, sans aucun signe.", 1],
    ["Il ne bouge plus : le virus dort dans les cellules", "La courbe en tirets descend sans arrêt. Le virus est rare, mais il travaille."]]) } },
{ cle: "deux-morts", beat: 3, scene: "cellule", tag: "2017 normale", set: { jeu: "mort", r: 0, n: 0, ti: "Un LT4 infecté", su: SCHEMA }, sujet: "la mort des LT4",
  text: ["Le virus fatigue la cellule qui le fabrique, et elle peut en mourir. Mais elle montre aussi, sur son CMH de classe I, un morceau du virus.", { t: "Quelle cellule du corps va la détruire ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 1000 }], apres: { html: `Au bac 2017 (0,5 pt) : « Citez deux mécanismes différents de destruction des lymphocytes T4 suite à une infection par le VIH. » Deux suffisent, parmi ceux du corrigé :${cite("« destruction des LT4 infectées par les lymphocytes LTc ; »", "« Multiplication du VIH dans les LT4 ce qui cause leur mort. »", "« Fixation des anticorps spécifiques au VIH sur les LT4 infectées. »", "« Formation de syncytiums à partir des LT4. »", "« Mort des LT4 infectées par apoptose. »")}Un [[syncytium|syncytium]] : des cellules qui ont fusionné.` }, ...VF([
    ["Un LTc, qui perce sa membrane", true, "Oui : il lit ce morceau, puis il perce la cellule. En se défendant, le corps détruit ses propres LT4 infectés."],
    ["Un mastocyte, qui vide ses grains", false, "Le mastocyte réagit à un allergène. Ses grains ne percent pas une cellule.", "Quelle cellule lit un peptide sur un CMH de classe I ?"],
    ["Un plasmocyte, qui avale le virus", false, "Un plasmocyte sécrète des anticorps. Il n’avale rien.", "Quelle cellule porte des perforines ?"]]) } },
{ cle: "sans-chef", beat: 3, scene: "schema", cadreToile: BASSE, set: { ...PLEIN, lt4: 0, aide: 0, x4: 1, ti: "La défense, sans LT4", su: "" }, ctl: "relier", need: relierFait("sans-chef"), needLabel: "Suis les conséquences", sujet: "l’effet du manque de LT4",
  text: ["Voici la machine de la leçon d’avant. Le VIH en a retiré un bloc : les LT4, et leurs messages. Suis les flèches.", { t: "Que deviennent les autres ?", fort: true }] },
{ cle: "seropositif", beat: 3, scene: "table", cadreToile: [20, 10, 960, 460], tag: "2017 normale", set: { T: "sero", res: 1, n: 0 }, ctl: "chaine", need: chaineFaite("seropositif"), needLabel: "Compose la définition", sujet: "définir la séropositivité",
  text: ["Cette personne se sent bien. Le médecin lui dit pourtant qu’elle est séropositive.", "La question du bac 2017 (0,5 pt) : « Qu’est ce qu’une séropositivité vis-à-vis du VIH ? »", { t: "Compose la réponse.", fort: true }] },

/* ===== 4. lire deux courbes ===== */
{ cle: "bac19-geste", beat: 4, scene: "courbe", tag: "2019 normale", set: { jeu: "vih19", r: 1, ax: 1, n: 0, ti: "Le document 1", su: "" }, sujet: "deux courbes, deux axes", html: () => enonce("vih1"),
  text: ["Un vrai sujet, qu’on fait ensemble. Il y a deux courbes, et deux axes qui ne comptent pas pareil.", { t: "Que fais-tu avant de lire une valeur ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Les tirets, ce sont les LT4 : axe de gauche, de 400 en 400. Le trait plein, c’est la charge virale : axe de droite, chaque graduation multiplie par dix. En bas, le temps passe des semaines aux années : l’axe est coupé." }, ...VF([
    ["Je cherche où les courbes se croisent", false, "Deux unités différentes : ce croisement ne veut rien dire.", "Des cellules et des copies d’ARN : peut-on les comparer ?"],
    ["J’explique pourquoi les LT4 diminuent", false, "Le sujet dit « décrivez ». L’explication vient après.", "Relis le verbe de la question."],
    ["Je relie chaque courbe à son axe", true, "Oui : sinon, toutes les valeurs seront fausses."]]) } },
{ cle: "bac19-copie", beat: 4, scene: "courbe", cadreToile: [10, 10, 985, 520], tag: "2019 normale", set: { jeu: "vih19", r: 1, ax: 1, n: 0, ti: "Le document 1", su: "" }, ctl: "chaine", need: chaineFaite("bac19-copie"), needLabel: "Compose la description", sujet: "décrire deux courbes", html: () => enonce("vih1"),
  text: ["Une courbe après l’autre : le sens, puis les valeurs, avec leur unité. Les LT4 d’abord.", { t: "Compose la description.", fort: true }] },
{ cle: "bac19-deduire", beat: 4, scene: "schema", cadreToile: [10, 10, 980, 300], tag: "2019 normale", set: { jeu: "chaine", k: "bac19-deduire", n: 0, r: 0, ti: "La déduction", su: "" }, ctl: "chaine", need: chaineFaite("bac19-deduire"), needLabel: "Complète la chaîne", sujet: "déduire l’effet du virus", html: () => enonce("vih1"),
  text: ["Reste la fin de la question : l’effet du VIH sur la réponse immunitaire.", { t: "Déduis-le, maillon par maillon.", fort: true }] },
{ cle: "tracer", beat: 4, scene: "courbe", cadreToile: [10, 10, 980, 490], set: { jeu: "allure", r: 0, ax: 0, n: 0, ti: "L’allure des deux courbes", su: "sans traitement" }, ctl: "chaine", need: chaineFaite("tracer"), needLabel: "Trace les 4 phases", sujet: "tracer l’évolution",
  text: ["Au bac, on peut te demander ce graphique, sans document. Pas de valeurs à retenir, mais une allure.", "Chaque phrase que tu poses trace un morceau, de gauche à droite.", { t: "Que se passe-t-il à chaque phase ?", fort: true }] },
{ cle: "rappel", beat: 4, scene: "carte", tag: "Pause", set: { lieu: "deux", r: 0, ti: "Deux malades", su: "situation construite" }, sujet: "deux dérèglements",
  text: ["Sans revenir en arrière. Le premier malade gonfle quand il mange des noix. Le second attrape des infections rares, que les autres ne prennent pas.", { t: "Que trouve-t-on dans leur sang ?", fort: true }],
  verifie: VF([
    ["Le premier a peu de LT4, le second a des IgE contre la noix", false, "C’est inversé. Des infections rares, c’est une défense affaiblie.", "Lequel des deux a une défense affaiblie ?"],
    ["Le premier a des IgE contre la noix, le second a peu de LT4", true, "Oui : une cible inoffensive d’un côté, un maillon perdu de l’autre."],
    ["Le premier a des LTc contre la noix, le second a peu de LB", false, "Des signes en quelques minutes passent par des mastocytes. Et des infections rares font penser aux LT4.", "Quelle molécule arme les mastocytes ?"]]) },

/* ===== 5. vaccin, sérum ===== */
{ cle: "phipps-pari", beat: 5, scene: "table", tag: "Jenner, 1796", set: { T: "phipps", res: 0, n: 0 }, sujet: "le principe du vaccin",
  text: ["La variole tuait beaucoup. La vaccine, elle, est une maladie bénigne des vaches. Les deux virus sont différents, mais voisins.", "Le médecin Jenner donne la vaccine à un enfant, James Phipps. Près de sept semaines après, il lui inocule la variole.", { t: "Que devient l’enfant ?", fort: true }],
  pari: { reveal: [{ p: { res: 1 }, d: 700 }], apres: { html: "Les deux virus portent des antigènes en commun. La première rencontre a laissé une mémoire, et elle sert pour la seconde. Le mot « vaccin » vient de là. Un tel essai sur un enfant serait interdit aujourd’hui." }, ...BET([
    ["Il tombe malade : ce sont deux virus différents", "Différents, mais voisins : ils ont des antigènes en commun. L’enfant reste sain."],
    ["Il reste sain : la vaccine a tué la variole", "Il reste sain, oui. Mais sept semaines après, ce n’est pas la vaccine qui agit. Ce sont ses lymphocytes."],
    ["Il reste sain : ses lymphocytes la reconnaissent", "Oui : la vaccine les avait préparés.", 1]]) } },
{ cle: "bac18-lire", beat: 5, scene: "courbe", cadreToile: [10, 10, 980, 490], tag: "2018 normale", set: { jeu: "tetanos", r: 0, ax: 0, n: 0, ti: "Contamination par le tétanos au jour 0", su: "" }, ctl: "chaine", need: chaineFaite("bac18-lire"), needLabel: "Compose la comparaison", sujet: "comparer avec et sans vaccin", html: () => enonce("tetanos"),
  text: ["Un sujet entier sur le vaccin. Ordre conseillé : ce qui est commun, puis le délai, la quantité, la durée.", { t: "Compare les deux personnes.", fort: true }] },
{ cle: "lotb-pari", beat: 5, scene: "barres", tag: "2018 normale", set: { jeu: "lots", r: 0, ti: "Une seconde injection, un mois après", su: "" }, sujet: "un vaccin pour une cible", html: () => enonce("lots"),
  text: ["Les deux lots de souris ont d’abord reçu des globules de mouton. Un mois après, le lot A en reçoit encore. Le lot B, lui, reçoit des globules de lapin, pour la première fois.", { t: "Contre le lapin, combien de plasmocytes dans le lot B, au plus haut ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: `Deux caractéristiques (0,25 pt chacune, puis 0,25 pt par justification) : la <b>mémoire</b>, avec le lot A ; la <b>spécificité</b>, avec le lot B. Le corrigé :${cite("« chez le lot A, on note que le nombre des plasmocytes sécréteurs d’anticorps anti-GRM augmente considérablement suite à la deuxième injection par ce même antigène »", "« l’antigène introduit lors de la première injection (GRM) est différent de celui introduit lors de la deuxième injection (GRL) »")}Un vaccin protège donc contre une cible, pas contre toutes.` }, ...BET([
    [`Environ ${LOTS.a2} milliers, comme le lot A`, "La mémoire du mouton ne sert pas contre le lapin. Le lot B répond comme à un premier contact."],
    [`Environ ${LOTS.b2} milliers, bien moins que le lot A`, `Oui : à peu près comme le lot A à sa première injection, ${LOTS.a1} milliers.`, 1],
    ["Zéro, car le lot B n’a jamais vu le lapin", "Il ne l’a jamais vu, mais il a des LB qui lui vont. Il fait une première réponse, plus faible."]]) } },
{ cle: "vaccin-contenu", beat: 5, scene: "schema", cadreToile: BASSE, set: { ...REPOS, vac: 1, mq: 1, ti: "Un vaccin, et des années plus tard", su: "" }, sujet: "ce que laisse un vaccin",
  text: ["Ce vaccin contient un antigène du microbe, rendu inoffensif. Il disparaît en quelque temps.", { t: "Des années après, qu’est-ce qui protège surtout ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { mem: 1 }, d: 900 }], apres: { html: "Le corps a travaillé lui-même : c’est une immunité [[active|active]]. Un <b>rappel</b> est une nouvelle injection du même vaccin : la mémoire répond, et elle se renforce." }, ...VF([
    ["Des restes du vaccin, gardés dans le bras", false, "Le produit du vaccin est éliminé. Que laisse-t-il derrière lui ?", "Le texte dit ce que devient le vaccin."],
    ["Des lymphocytes mémoire, propres au microbe", true, "Oui : nombreux, et prêts à répondre vite."],
    ["Des mastocytes, armés contre le microbe", false, "Les mastocytes armés d’IgE, c’est l’allergie.", "Quelle cellule fait une seconde réponse rapide et forte ?"]]) } },
{ cle: "behring-pari", beat: 5, scene: "schema", cadreToile: BASSE, tag: "Behring et Kitasato, 1890", set: { ...REPOS, ser: 1, ti: "Un animal reçoit un sérum", su: "" }, sujet: "le principe du sérum",
  text: ["Un animal est immunisé contre une [[toxine|toxine]]. On prend son sérum, et on le donne à un second animal, qui n’a jamais vu cette toxine.", "Aussitôt après, on donne la toxine au second.", { t: "Que devient-il ?", fort: true }],
  pari: { reveal: [{ p: { ac: 1, neu: 1 }, d: 900 }], apres: { html: `C’est la <b>sérothérapie</b> : soigner avec un sérum. Au bac 2017 (0,5 pt), elle assure au corps :${cite("« Une protection instantanée contre les antigènes; »")}` }, ...BET([
    ["Il survit : les anticorps reçus arrêtent la toxine", "Oui : des anticorps tout faits agissent aussitôt.", 1],
    ["Il survit : ce sérum lui fait produire des anticorps", "Il survit, oui. Mais il n’a pas eu le temps d’en produire : cela demande des jours."],
    ["Il meurt : son corps n’a pas appris à se défendre", "Il n’a rien appris, c’est vrai. Mais les anticorps reçus font le travail à sa place."]]) } },
{ cle: "six-mois-pari", beat: 5, scene: "schema", cadreToile: BASSE, set: { ...REPOS, ac: 0, q: 1, ti: "Un autre animal, six mois plus tard", su: "" }, sujet: "la durée d’un sérum",
  text: ["Un autre animal reçoit le même sérum, et rien d’autre. Six mois passent. On lui donne alors la toxine, pour la première fois.", { t: "Que devient-il ?", fort: true }],
  pari: { reveal: [{ p: { q: 0 }, d: 900 }], apres: { html: "Des anticorps reçus durent de quelques semaines à trois ou quatre mois, à peu près. Ses propres LB, eux, n’ont pas été mis au travail : aucune mémoire. C’est une immunité [[passive|passive]]." }, ...BET([
    ["Il est protégé : il garde ces anticorps", "Un anticorps est une protéine. Il s’use, et personne ici ne le remplace."],
    ["Il est mieux protégé : il les a multipliés", "Un anticorps ne se multiplie pas. Seules des cellules le font, et il n’en a pas reçu."],
    ["Il est sans protection : ils ont disparu", "Oui : les anticorps du sérum se sont usés.", 1]]) } },
{ cle: "blessure", beat: 5, scene: "table", set: { T: "plaie", res: 1, n: 0 }, sujet: "sérum ou vaccin",
  text: ["Une personne se blesse avec un clou sale. Elle n’a jamais été vaccinée contre le tétanos. La toxine peut agir dans les jours qui viennent.", "On veut la protéger maintenant, et aussi pour les années à venir.", { t: "Que lui donne le médecin ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "On les injecte à deux endroits différents, pour que les anticorps du sérum ne bloquent pas le vaccin. Des rappels suivront. Cette leçon n’est pas un avis médical : devant une plaie sale, on va voir un soignant." }, ...VF([
    ["Le sérum seul : il agit ce soir, et il dure", false, "Il agit ce soir, oui. Mais ses anticorps s’usent en quelques mois.", "Repense à l’animal, six mois plus tard."],
    ["Le vaccin seul : il agit ce soir, et il dure", false, "Il dure, oui. Mais il faut des semaines pour être bien protégé.", "Combien de temps faut-il pour fabriquer ses propres anticorps ?"],
    ["Les deux : l’un agit ce soir, l’autre dure", true, "Oui : le sérum pour maintenant, le vaccin pour plus tard."]]) } },
{ cle: "comparer", beat: 5, scene: "table", cadreToile: [20, 10, 960, 500], set: { T: "comparer", res: 0, n: 0 }, ctl: "relier", need: relierFait("comparer"), needLabel: "Remplis le tableau", sujet: "vaccin et sérum",
  text: ["Ce tableau revient souvent au bac. Tu as déjà vu chaque ligne.", { t: "Remplis-le, de haut en bas.", fort: true }] },

/* ===== 6. refaire la source ===== */
{ cle: "moelle-pari", beat: 6, scene: "schema", cadreToile: BASSE, set: { ...REPOS, mo: 0, xm: 1, ti: "Une moelle osseuse qui ne marche plus", su: "" }, sujet: "le principe de la greffe",
  text: ["Chez ce malade, la moelle osseuse ne fait plus de lymphocytes. Aucune défense spécifique ne se forme.", "On cherche un seul don, qui serve toute la vie.", { t: "Que lui donne-t-on ?", fort: true }],
  pari: { reveal: [{ p: { xm: 0, gre: 1, mo: 1, lb: 1, lt4: 1, lt8: 1, aide: 1, ac: 1, ltc: 1, mem: 1, ti: "Une moelle osseuse saine" }, d: 1400 }], apres: { html: "La moelle osseuse contient des [[souche|cellules souches]]. Elles se divisent toute la vie, et donnent toutes les cellules du sang." }, ...BET([
    ["Un sérum riche en anticorps", "Ces anticorps s’useraient en quelques mois. Il faudrait recommencer sans fin."],
    ["De la moelle osseuse saine", "Oui : on ne remplace pas les défenses, on remplace leur source.", 1],
    ["Des lymphocytes adultes sains", "Ils aideraient un temps. Mais chacun ne vise qu’un antigène, et rien ne les renouvelle."]]) } },
{ cle: "moelle-lieu", beat: 6, scene: "carte", set: { lieu: "corps", r: 0, ti: "Trois endroits du corps", su: "" }, sujet: "où est la moelle osseuse",
  text: ["Il faut prélever ces cellules chez un donneur, qui est endormi.", { t: "Où pique-t-on ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: "Deux organes, presque le même nom. La moelle <b>osseuse</b> est dans les os larges, et le donneur refait vite ce qu’il a donné. La moelle <b>épinière</b> est faite de neurones : on n’y touche pas." }, ...VF([
    ["Dans l’os du bassin", true, "Oui : c’est un os large, riche en moelle osseuse."],
    ["Dans la colonne, près des nerfs", false, "C’est là que passe la moelle épinière. Elle ne fait pas de sang.", "Veut-on des neurones, ou des cellules du sang ?"],
    ["Dans le crâne, près du cerveau", false, "On n’approche pas du cerveau pour cela. Un os plus large et plus sûr convient mieux.", "Quel os est large, et loin des nerfs ?"]]) } },
{ cle: "moelle-ordre", beat: 6, scene: "schema", cadreToile: [10, 10, 980, 425], set: { jeu: "chaine", k: "moelle-ordre", n: 0, r: 0, ti: "Une greffe de moelle osseuse", su: "" }, ctl: "chaine", need: chaineFaite("moelle-ordre"), needLabel: "Remets dans l’ordre", sujet: "les étapes de la greffe",
  text: ["Un autre malade a une leucémie : sa moelle osseuse fabrique des cellules malades, sans arrêt.", { t: "Dans quel ordre se fait la greffe ?", fort: true }] },
{ cle: "moelle-cmh", beat: 6, scene: "schema", tag: "Pour aller plus loin", set: { jeu: "greffe", r: 0, n: 0, ti: "Un CMH mal choisi", su: "" }, sujet: "l’importance du CMH",
  text: ["Dans la leçon « Le rein du jumeau », le receveur rejetait un rein au mauvais CMH. Ici, la moelle du malade a été détruite, et le CMH du donneur ne lui va pas.", { t: "Qui risque d’attaquer qui ?", fort: true }],
  pari: { reveal: [{ p: { r: 1 }, d: 900 }], apres: { html: "La défense vient maintenant du donneur. Pour elle, l’étranger, c’est le malade. Voilà pourquoi on cherche un CMH aussi proche que possible." }, ...BET([
    ["Le malade attaque la moelle reçue", "Avec quels lymphocytes ? Sa propre moelle a été détruite."],
    ["Personne : la défense est détruite", "Celle du malade, oui. Mais la moelle reçue apporte la sienne."],
    ["La moelle reçue attaque le malade", "Oui : ses lymphocytes lisent un CMH qui n’est pas le leur.", 1]]) } },

/* ===== 7. au bac ===== */
{ cle: "seul19-charge", beat: 7, scene: "barres", cadreToile: [10, 10, 980, 485], tag: "2019 normale", set: { jeu: "charge", r: 0, ti: "Des macaques exposés au virus", su: "" }, ctl: "relier", need: relierFait("seul19-charge"), needLabel: "Réponds aux 4 questions", sujet: "comparer des barres", html: () => enonce("vih3"),
  text: ["La suite du sujet de 2019. On teste un vaccin contre le VIH chez des macaques, puis on les expose au virus.", { t: "Compare les deux lots, puis déduis.", fort: true }] },
{ cle: "seul19-vaccin", beat: 7, scene: "schema", cadreToile: [10, 10, 980, 425], tag: "2019 normale", set: { jeu: "chaine", k: "seul19-vaccin", n: 0, r: 0, ti: "L’effet du vaccin", su: "" }, ctl: "chaine", need: chaineFaite("seul19-vaccin"), needLabel: "Complète la chaîne", sujet: "expliquer l’effet d’un vaccin", html: () => enonce("vih4"),
  text: ["On a trouvé, à la question 2 : les vaccinés font plus vite, et en plus grand nombre, des LT8 contre le VIH. Les LT8 deviennent des LTc.", { t: "Explique l’action du vaccin.", fort: true }] },
{ cle: "synthese", beat: 7, scene: "schema", cadreToile: BASSE, set: { ...PLEIN, tg: 1, ti: "Dérèglements et aides", su: "" }, ctl: "relier", need: relierFait("synthese"), needLabel: "Complète le schéma", sujet: "le schéma de synthèse",
  text: ["Une seule machine, et cinq situations. Chacune touche un bloc.", { t: "Place-les une par une.", fort: true }] },
{ cle: "bac-redige", beat: 7, scene: "courbe", cadreToile: [10, 75, 985, 455], tag: "2018 rattrapage", set: { jeu: "vih18", nu: 1, r: 0, ax: 0, n: 0 }, sujet: "décrire puis expliquer deux phases", html: () => enonce("red18", true),
  text: ["Une question neuve. En trait plein, le virus ; en tirets, les LT4.", { t: "Rédige la réponse, seul, comme au bac.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Deux phases, deux courbes : cela fait quatre lectures, chacune avec deux valeurs.", "Pour expliquer le virus, demande-toi à chaque phase ce que font les défenses."],
    lignes: [
      { t: "J’ai écrit qu’entre la 6ᵉ et la 12ᵉ semaine, le VIH diminue jusqu’à environ 10³ par mL, et que les LT4 augmentent, d’environ 400 à plus de 800 par µL.", p: 0.25 },
      { t: "J’ai écrit que, pendant le SIDA déclaré, le VIH augmente jusqu’à environ 10⁷ par mL, et que les LT4 diminuent, d’environ 400 à 0.", p: 0.25 },
      { t: "J’ai expliqué la baisse du VIH par une réponse immunitaire spécifique (des anticorps, plus de LT4).", p: 0.25 },
      { t: "J’ai expliqué la hausse du VIH par une déficience immunitaire, car les LT4 sont détruits.", p: 0.25 }],
    note: "Le corrigé donne 0,5 pt à la description et 0,5 pt à l’explication ; le partage en quatre est le nôtre. À la 6ᵉ semaine, il écrit 10⁷ ; sur la courbe, on lit plutôt 10⁶. Les deux vont. Des LTc cités dans la première explication sont justes aussi." } },

/* ===== 8. bilan ===== */
{ cle: "retour", beat: 8, scene: "table", set: { T: "retour", res: 1, n: 0 }, sujet: "ce que laisse un premier contact",
  text: ["Retour au chien du début. Une personne vaccinée a, elle aussi, eu deux contacts.", { t: "Qu’est-ce que le premier contact a laissé à chacun ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Dans les deux cas, le corps a retenu, et il a répondu plus vite. Chez l’un, cette mémoire protège. Chez l’autre, elle libère trop d’histamine, trop vite. C’est la réponse à l’énigme du début." }, ...VF([
    ["Au chien, un reste de poison ; au vacciné, un reste de vaccin", false, "Trois semaines ou des années après, ces produits ont disparu.", "Un vaccin protège des années. Son produit reste-t-il si longtemps ?"],
    ["Au chien, des mastocytes armés ; au vacciné, une mémoire utile", true, "Oui : une trace dans les deux cas, mais pas la même arme."],
    ["Au chien, une défense affaiblie ; au vacciné, une défense renforcée", false, "La défense du chien n’est pas faible : elle réagit trop fort, et trop vite.", "Le chien est mort en moins d’une heure. Est-ce le signe d’une réaction faible ?"]]) } },
{ cle: "fin", beat: 8, scene: "end", cadreToile: [40, 10, 900, 540], set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3000, w: 300 }],
  text: ["Une même défense peut se tromper, s’éteindre, ou être aidée.", { t: "Devant un document, cherche toujours quel maillon a changé.", fort: true }], html: () => finHTML() },
];
/* À l'entrée d'une étape, ce que la précédente a révélé dans la même scène s'efface d'un coup au lieu de glisser. Le moteur le fait pour les
   questions ; il ne le sait pas pour une chaîne ou un tableau, que l'élève remplit après coup (`garder`) : la réponse d'avant se lisait une demi-seconde. */
STEPS.forEach((st) => { if (!st.ctl && !st.pari) return; let e = []; Object.defineProperty(st, "efface", { configurable: true, enumerable: true, set: (v) => { e = v; }, get: () => [...new Set([...e, ...["n", "r", "ax", "res"].filter((k) => typeof st.base[k] === "number")])] }); });

/* ---------- les mots ---------- */
const mots = {
  allergene: { t: "allergène", d: "Une substance souvent inoffensive (pollen, aliment, poil), qui déclenche une allergie chez certaines personnes." },
  ige: { t: "IgE", d: "Immunoglobuline E : un type d’anticorps. Son bout sans creux se fixe sur les mastocytes. On en a tous un peu ; il y en a plus dans l’allergie." },
  mastocyte: { t: "mastocyte", d: "Une cellule des tissus (peau, nez, bronches, intestin). Ses grains contiennent de l’histamine." },
  histamine: { t: "histamine", d: "Un messager chimique. Elle élargit les petits vaisseaux, les rend perméables, et fait serrer les bronches." },
  choc: { t: "choc anaphylactique", d: "Une réaction allergique dans tout le corps : la tension chute, on respire mal. C’est une urgence. Richet a créé le mot « anaphylaxie »." },
  vih: { t: "VIH", d: "Virus de l’immunodéficience humaine. Immunodéficience : manque de défense." },
  sida: { t: "SIDA", d: "Syndrome d’immunodéficience acquise. C’est la dernière étape de l’infection par le VIH, sans traitement. Pour aller plus loin : les médecins en parlent aussi quand il reste moins de 200 LT4 par µL." },
  opportuniste: { t: "maladie opportuniste", d: "Une maladie due à un microbe que des défenses normales arrêtent. Il profite de l’occasion." },
  ti: { t: "transcriptase inverse", d: "Une enzyme du virus. Elle copie de l’ARN en ADN : c’est le sens inverse de la transcription." },
  syncytium: { t: "syncytium", d: "Une grande cellule à plusieurs noyaux, née de cellules qui ont fusionné. Elle meurt vite." },
  toxine: { t: "toxine", d: "Un poison fabriqué par un être vivant. Celle du tétanos contracte les muscles sans arrêt." },
  active: { t: "immunité active", d: "Le corps rencontre l’antigène et fabrique sa propre défense. Elle demande du temps, et elle laisse une mémoire." },
  passive: { t: "immunité passive", d: "Le corps reçoit des anticorps faits par un autre. Elle est immédiate, courte, et ne laisse pas de mémoire." },
  souche: { t: "cellule souche", d: "Une cellule qui se divise sans se spécialiser, et dont les filles peuvent se spécialiser. Celles de la moelle osseuse donnent toutes les cellules du sang." },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["avant", "retour"], "le premier contact de l’allergie", "l’exercice 1"],
  [["peau-lire"], "ce que transporte un sérum", "l’exercice 2"],
  [["vih-adn"], "de l’ARN à l’ADN", "l’exercice 3"],
  [["cible-lire", "deux-morts"], "la cible du VIH", "l’exercice 3"],
  [["bac19-geste"], "deux courbes et deux axes", "l’exercice 4"],
  [["vaccin-contenu"], "ce que laisse un vaccin", "l’exercice 6"],
  [["blessure"], "sérum et vaccin", "l’exercice 7"],
  [["moelle-lieu"], "moelle osseuse et moelle épinière", "l’exercice 7"],
  [["rappel"], "allergie et SIDA", "l’exercice 9"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [], P = (k, v, oui, non) => { if (ctx.rep(k) != null) paris.push(ctx.rep(k) === v ? oui : non); };
  P("chien-pari", 1, "tu avais prévu le sort du chien de Richet", "le chien de Richet t’a surpris, comme il a surpris Richet"); P("lotb-pari", 1, "tu avais prévu la réponse du lot B", "la réponse du lot B t’a surpris"); P("six-mois-pari", 2, "tu avais prévu que le sérum s’efface", "la fin de la protection par le sérum t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="im-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="im-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="im-res">Dans les exercices, d’autres courbes et d’autres malades t’attendent.</p><a class="lien-exos" href="/pilote/immunite-aides/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Sérum ou vaccin ?</div><ol><li>Faut-il agir tout de suite ? Un sérum.</li><li>Faut-il protéger pour des années ? Un vaccin.</li><li>Les deux à la fois ? Les deux.</li><li>La source elle-même manque ? Une greffe de moelle osseuse.</li></ol></div></details>`);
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
  plain: (s) => s.replace(/gp120/g, "g p cent vingt").replace(/\bLTc\b/g, "L T c").replace(/\bLT([48])\b/g, "L T $1").replace(/2ᵉ/g, "deuxième") };
});
}
