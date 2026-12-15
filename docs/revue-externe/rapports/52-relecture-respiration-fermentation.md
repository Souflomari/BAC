# Relecture de la leçon pilote « respiration-fermentation » (tour 1)

Décompte : 2 bloquants (en réalité 11 entrées bloquantes, voir ci-dessous), 13 à corriger (en réalité 39 entrées), 8 à discuter (en réalité 13 entrées). Le signalement E2 de pilotes-fuites-ecran (bac-doc) est confirmé en partie et classé « à corriger ».
Les chemins `/tmp/lecon-respiration-fermentation/...` sont ceux des captures du relecteur. Fichiers : `web/src/components/pilote/respiration-fermentation-{moteur,outils,scenes-a,scenes-b,scenes-c}.js` et `web/src/components/pilote/exercices/respiration-fermentation.js`.

## Bloquants

1. **mitchell** — Avant la question, la scène nomme la sphère « ATP synthase » (scenes-b.js:212, posée dès `pompes`). Le panneau élimine déjà « rien » ; il ne reste qu'à choisir entre « en tout point » et « par les sphères pédonculées », et l'étiquette tranche. La suite (moteur:189) présente comme conclusion ce que la figure affichait déjà. Correction : effacer l'étiquette « ATP synthase » jusqu'à la révélation de `mitchell` (par exemple « sphère pédonculée » seule), puis la poser à la révélation. Preuve : captures-1280/15-mitchell-avant.png, 13-pompes-avant.png.
2. **pari-sans-o2** — À la fin de la révélation, la chaîne et la glycolyse sont arrêtées, le compteur d'ATP est à 1/6, mais la jauge « ATP cellule » reste pleine (moteur:232 ne touche pas `stock`). `pari-cyanure` (moteur:223, `stock: 0`) la vide et enseigne « L'ATP n'est pas une réserve ». Correction : ajouter `stock: 0` à la révélation. Preuve : 20-pari-sans-o2-apres.png contre 19-pari-cyanure-apres.png.
3. **synthese** — Phase des flèches, « Une flèche part de « glycolyse » : vers quel bloc ? » : seule « pyruvate » est acceptée ; « RH₂ » donne « Ces deux blocs ne s'enchaînent pas directement », faux (la glycolyse forme 2 RH₂, comptés dans les 34 ATP). Preuve : outils.js l.238 LIENS sans [gly, rh2] ; moteur.js l.545-550. Correction : ajouter [gly, rh2] à LIENS, la question acceptant plusieurs cibles depuis « glycolyse » ; à défaut, un retour juste pour (gly, rh2).
4. **exercice 1** — Scénario « glucose » : le leurre « la mitochondrie isolée est inactive » se défend avec les données à l'écran ; le retour invoque un pyruvate absent (« Avec du pyruvate, elle consomme de l'O₂ »). Preuve : exercices l.60 et l.85. Correction : ajouter une injection de pyruvate après le glucose (comme `mito-isolees`) ou remplacer le leurre. (Signalé deux fois.)
5. **exercice 2** — Branche lactique : « Une levure ou une bactérie lactique (fermentation lactique) dégrade … » attribue la fermentation lactique à la levure. Preuve : exercices l.165 (graine 20). Correction : « Une levure (fermentation alcoolique) » / « Une bactérie lactique (fermentation lactique) ». (Signalé deux fois.)
6. **exercice 6, legender, repère 2** — La pastille « 2 » (membrane interne) est en pleine matrice : svgMito l.282, pos[1] = [120,150], bord de l'ellipse interne à x ≈ 79 (graine 62). Correction : la placer sur l'ellipse interne, par exemple (79,160) ; pastille 3 (crête) sur une crête, par exemple (280,100). (Signalé deux fois.)
7. **exercice 6, qcm, proposition 1** — Le retour du leurre « de l'acide lactique en pyruvate » dit « le CO₂ vient de l'éthanol », faux (l.269). Correction : « le CO₂ est libéré quand le pyruvate devient éthanol (il perd un carbone en devenant éthanal) ».
8. **exercice 6, legender, repère 5** — Pastille (180,70), r = 14, posée sur la membrane interne (graine 80, pos[4]). Correction : la centrer au milieu de l'espace intermembranaire, par exemple (250,52) si l'écart suffit.

## À corriger

- **pari-fuite** — L'étiquette « ATP synthase » (scenes-b.js:212, y = 426) recouvre la rangée de pastilles d'ATP (207-209, cy = 428) : « ATF ». Vu sur pari-fuite, chaleur, pari-cyanure, pari-sans-o2, révélation de mitchell. Correction : descendre la rangée d'ATP ou poser l'étiquette à côté de la sphère.
- **pari-fuite (390 px)** — Dans la scène barrage, l'indice « R · RH₂ » touche « ATP cellule », la flèche de retour des H⁺ passe sur « Membrane interne », « ATP synthase » est minuscule. Correction : écarter les jauges, déplacer l'étiquette de membrane.
- **mitchell** — La flèche de retour des H⁺ (scenes-b.js:195, x = SYN + 30) longe la tige et ne traverse pas l'ATP synthase ; elle ressemble à la fuite (FU, :187). Correction : la faire passer dans la tige, côté matrice.
- **mitchell** — « sans chaîne active », mais la flèche pointillée « O₂ » arrive encore (o2 = 1, scenes-b.js:202-204, :231) ; même reste après le cyanure. Correction : `o2: 0` quand la chaîne est arrêtée.
- **exao-sans-o2** — La courbe d'éthanol (classe `k-b`, scenes-a.js:153) est noire comme O₂ et part du point où O₂ touche 0 : on lit un V ; l'étiquette n'apparaît qu'au bout. Correction : couleur ou pointillé distinct, étiquette dès le début.
- **bac-2-q3** — Document 4 : (1) la flèche C_I → Q (scenes-c.js:71) passe sur C_II ; (2) le cercle de la sphère (:75) coupe « ADP + Pi → ATP » (:76) ; (3) au téléphone « Cyt.c » déborde et « Membrane interne » bute sur la tige.
- **bac-q1** — Document 1 : le titre « Phosphorylation oxydative » (scenes-c.js:50) surplombe la liste des produits du cycle ; au téléphone « 6 (NADH, H⁺) » et « 2 FADH₂ » sont bien plus petits que « 2 ATP », « 4 CO₂ ». Correction : séparer visuellement, taille unique lisible à 390 px.
- **bac-doc** — Signalement E2 de pilotes-fuites-ecran, confirmé en partie : le sous-titre « hyaloplasme et mitochondrie » (moteur:320, 329, 340) reprend la bonne option (:325). Correction : sous-titre « le document du sujet » ; leurres au même vocabulaire.
- **bilan-2** — Le leurre « 4 ATP : la réduction du pyruvate en ajoute deux » est contredit par `fermentation-role` (moteur:255-256). Correction : retirer l'affirmation ou changer le leurre.
- **v-savoir** — Après la révélation le sous-titre reste « le corps, vu de loin » (moteur:75) ; pendant le zoom le jeton O₂ saute de la cellule. Correction : sous-titre « dans une cellule », jeton sur la cellule visée.
- **chute** — La dernière flèche rouge traverse « 2 H⁺ » de « ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O », l'étiquette e⁻ la touche (scenes-b.js:156) ; idem estompé dans `fermentation-role`. Correction : équation à droite du dernier palier.
- **ph-espace** — Le lien de fiche coupe après l'apostrophe : « dans l' » / « espace intermembranaire » (moteur:177). Correction : inclure « l' » dans le lien ou insécable.
- **bac-q3** — Traits d'union coupés : « 2- » / « désoxy-glucose », « 2- » / « DG » (moteur:341-342). Correction : U+2011.
- **exao-sans-o2** — Les courbes contredisent la stœchiométrie : éthanol 6/min contre CO₂ 5/min en fermentation ; en respiration CO₂ 0,4 × O₂ ici et 0,75 dans `exao-glucose` (outils.js l.83, 104-109). Correction : égaler les pentes.
- **exercice 1** — Mêmes pentes incohérentes dans les tirages (l.51-56 : p, pc, pc2, pe). Correction : pc = p, pe = pc2.
- **exao-pente** — Le retour pour l'échelle 0-120 ne nomme que 240 et 200 alors que 240, 200, 160 sortent (outils.js l.99). Correction : TAB_O2.filter(r => r.o2 > 120).
- **ultra** — La pastille du repère 4 « matrice » chevauche l'extrémité d'une crête (scenes-b.js l.51 : POS6[3] = [350,412], r = 17 ; crête i = 3 à 16,3 px). Correction : par exemple [MC.cx − 60, MC.cy + 10].
- **ph-espace** — Retour du leurre 3 « plus elle est grande, plus le pH change » (moteur.js l.182). Correction : « Le pH mesure la concentration en H⁺ : plus elle est grande, plus le pH est bas. »
- **mitchell** — Les vésicules ne reçoivent qu'« un gradient de H⁺ et de l'ADP » (moteur.js l.186). Correction : « … de l'ADP et du phosphate (Pi) ».
- **bilan-34** — La question et le schéma attribuent l'ATP à la chaîne (moteur.js l.241, l.191 ; outils.js l.241 SYNTH_ATP id cha), alors que `mitchell` corrige cette idée. Correction : « l'ATP formé grâce à la chaîne (phosphorylation oxydative) », case « chaîne + ATP synthase » ou « phosphorylation oxydative ».
- **bac-doc** — Document 1 redessiné : la liste des produits du cycle est posée sous « Phosphorylation oxydative », sans flèche (scenes-c.js l.50-51 ; original energie.md l.77) ; le leurre « 38 ATP » est écrit en dur (moteur.js l.327). Correction : liste près du cercle « Cycle de Krebs », flèches depuis NADH et FADH₂, `${R1.atp}`.
- **bac-q1** — « 1 (NADH, H⁺) libère 3 ATP » (moteur.js l.331, l.404 ; fiche [[rh2]]) : le NB du sujet dit « la réoxydation de 1 (NADH, H⁺) libère 3 ATP » (energie.md l.81). Correction : reprendre le NB, dans la fiche rh2 aussi.
- **bilan-2** — Le leurre et son retour parlent de « la réduction du pyruvate » pour la fermentation alcoolique (moteur.js l.278 ; outils.js l.70). Correction : « la réduction de la molécule issue du pyruvate ».
- **exercice 2** — Indice « La fermentation ne forme pas d'ATP » alors que la question demande l'ATP et que la réponse vaut 2n (l.167-168 ; moteur l.399 ; QCM_NS l.271). Correction : « La réduction qui suit la glycolyse ne forme pas d'ATP : l'ATP de la fermentation est celui de la glycolyse. » Retour du piège : « la réduction de la molécule issue du pyruvate est une petite chute sans pompe ».
- **exercice 2** — Branche « pyr » : « dans la matrice » puis bilan « chaîne comprise » (l.136-138). Correction : « dans la mitochondrie ».
- **exercice 4** — « une levure aérobie » avec fermentation et LDH tirables (l.219, 204, 209). Correction : énoncé neutre « dans une cellule » (signalé deux fois).
- **exercice 5** — Agent « sansO2 » : retour « Elle ne forme aucun ATP » (l.233-236) ; 2 et 38 écrits à la main, aussi dans l'exercice 1 (l.84). Correction : « Sa réduction ne forme aucun ATP : le bilan tombe à celui de la glycolyse. » ; calculer avec fermentation(1).atp et respiration(1).atp.
- **fin** — FIN[4] affiche « 40,5 % contre 2,1 % de rendement » hors partie 10 (outils.js l.40, l.266). Correction : « 38 ATP contre 2 par glucose ».
- **exercice 1** — La bonne option des QCM d'évolution de l'O₂ se reconnaît à sa forme (66-68 caractères contre 39-42 ; l.76, 77, 80). Correction : leurres en deux temps.
- **exercice 1** — « allure de la droite » : instants non donnés, bonne réponse seule qualifiée (l.102). Correction : donner les couples (t ; O₂), qualifier tous les leurres.
- **exercice 1** — Le leurre « le pyruvate fabrique l'O₂ » porte l'étiquette « O₂ consommé tracé au lieu de l'O₂ restant » (l.86, E_OXY). Correction : étiquette « rôle de l'O₂ inversé ».
- **exercice 1** — ~7 % des tirages de levures en respiration : courbes O₂ et CO₂ qui se rejoignent, étiquettes superposées (graine 47 ; svgCourbes l.38 ; tirage l.51-52). Correction : rejeter |O₂(tmax) − CO₂(tmax)| < 0,15 × vmax.
- **exercice 1** — Étiquette « quantité prise pour une vitesse » absente de `erreurs` (l.95, l.71).
- **exercice 2** — Étiquette « un seul glucose compté » absente de `erreurs` (l.127, l.117).
- **exercice 3** — Gabarit bloqué : « 2860 kJ » sans espace des milliers (l.187, l.190). Correction : ent(GLUCOSE_KJ).
- **exercice 4** — SDH : bonne réponse seule justifiée, de forme différente (l.208). Correction : retirer la SDH de OBJETS ou trois organites de même forme.
- **exercice 4** — Décarboxylation : le leurre « dans le hyaloplasme » porte « cycle de Krebs placé dans le hyaloplasme » (l.201). Correction : étiquette « décarboxylation oxydative placée dans le hyaloplasme ».
- **exercice 5** — Question « Que devient … ? » : étiquettes du leurre « il augmente » infidèles, retours sans « Tu as… » (l.229, 233, 235). Correction : étiquettes fidèles, diagnostic en tête.
- **exercice 5** — La bonne réponse de « Quelle expérience éprouve l'hypothèse… ? » est la plus longue (l.251). Correction : leurres de même longueur et précision.
- **exercice 5** — sansO2 : « refaire deux fois l'expérience avec l'O₂ » ; `à ${ag}` donne « à le 2-DG » (l.251). Correction : « sans O₂ » ; forme contractée par agent.
- **exercice 5** — Agent 2-DG : « moins de divisions » sans que l'énoncé parle de divisions (l.233-234 ; NS 32F l.73, 83). Correction : ajouter le contexte à `don`.
- **exercice 5** — sansO2 : « Que devient le fonctionnement de la chaîne… ? » / « elle s'arrête » : accord ; « elle s'accélère » mal étiqueté (l.235, l.249). Correction : « Que devient la chaîne respiratoire ? », étiquette « effet de l'absence d'O₂ inversé ».
- **exercice 6, definir** — La bonne définition est la plus longue (l.261-265). Correction : ne pas toucher à la citation RR 34F ; allonger les leurres.
- **exercice 6, definir** — Trois étiquettes de leurres inadaptées (l.261, 264). Correction : « étape définie à la place d'une autre ».
- **exercice 6, qcm** — Le leurre « 2 pyruvates, 6ATP et 2NADH,H⁺ » porte « investissement de 2 ATP oublié » (l.270, E_INV). Correction : « ATP brut surévalué », sans toucher aux options citées. Retour du CO₂ : voir bloquant 7.
- **exercice 6, legender** — « Le repère k est la ${nom} » → « la espace intermembranaire » ; diagnostic dépendant du nom seul (l.323-325). Correction : article par nom, retour indexé sur le couple (repère réel, nom choisi).
- **exercice 6, legender, repère 3** — Pastille à 6 px du trait de crête (pos[2] = [260,120]). Correction : centrer sur la crête (280, 100).

## À discuter

- **bac-2** — À 1280×800 la troisième option est cachée (bac-doc, bac-q1, bac-q3, bac-2-q3) ; sur `bac-2` la bonne est coupée sous les boutons. Correction : en-tête raccourci ou repère de défilement.
- **fermentation-role** — L'équation « RH₂ → R + 2 H⁺ + 2 e⁻ » en haut donne presque la réponse ; la jauge « R · RH₂ » n'a pas de légende de couleurs. Correction : « RH₂ → ? » jusqu'à la révélation, légender.
- **pari-cyanure** — Sous cyanure la jauge R reste à moitié (r = 0,5, moteur:223), puis se vide à l'étape suivante (r = 0). Correction : faire baisser R aussi.
- **retour-pasteur** — Le tableau « 38 | 2 » juste avant donne la bonne option ; le « 2 » final passe seul à la ligne. Correction : options 38 et 2 partout, insécable.
- **rendement-resp** — Le leurre « ≈ 247 % » s'élimine seul. Correction : erreur plausible.
- **lactique** — La bonne option est la plus longue et dit « lactate » seule. Correction : « acide lactique », longueurs équilibrées.
- **ultra** — L'encart « membrane interne / très agrandie » écrit un des six noms. Correction : « une zone agrandie », trait de rappel.
- **mito-levures** — Aucun organite légendé. Correction : légender une mitochondrie par cellule.
- **pari-sans-o2** — « la glycolyse s'arrête aussi » faux pour une levure (spec l.365). Correction : restreindre au modèle.
- **pari-cyanure** — « ATP de la cellule vite épuisé » / « tout s'arrête » (moteur l.226 ; outils l.264). Correction : ATP mitochondrial.
- **exercice 1, resp** — Le leurre « le milieu consomme l'O₂ tout seul » n'est pas réfuté par les données (l.83, 99). Correction : tracer un témoin plat.
- **exercice 2** — L'indice de l'ATP de la fermentation donne toute la méthode (l.167). Correction : « Quelle étape continue sans O₂, et que forme-t-elle ? »
- **exercice 4** — La correction recopie la question sans justification (l.221).
- **exercice 5** — La correction ne donne que l'hypothèse générale (l.230, 253).

## Ce qui n'a pas été vérifié

Écran : douze bandes d'animation seulement ; captures 390 de 05, 10, 13, 17, 21, 30, 31, 35 seulement (pleine page : recouvrements de barres fixes probablement dus à la capture) ; thème sombre à 1280 non vu ; gestes de exao-pente, ultra, synthese non essayés à tort ; erreurs volontaires à 1280 seulement ; clavier et voix non testés. Rendu à l'écran non vu pour `ultra` et exercice 6 (géométrie recalculée). Moteur commun noyau.js non lu. Faits sourcés ailleurs non recontrôlés (2 860 kJ, 30,5 kJ, 1 000 à 1 500 fois par jour, 1857 Pasteur, 1933 et 1938 dinitrophénol, Nobel de Mitchell 1978). Citations des sujets comparées seulement à docs/sujets/svt/energie.md. Fichiers non lus : content/svt/liberation-energie-matiere-organique/lesson.md, web/src/lib/apprentissage-catalogue/respiration-fermentation.ts, référentiel svt-pc. Exercices : tirages non lancés en masse pour les collisions ; exercice 3 vérifié en arithmétique seulement ; rendu KaTeX de `tex` (exercice 2), mise en page téléphone, contraste, accord avec la leçon, saisie de « 0 » non vérifiés.
Recalculé et juste : glycolyse 2 ATP / 2 RH₂ ; matrice 6 CO₂, 2 ATP, 10 RH₂ ; chaîne 34 ; total 38 ; NS 32F = 30 ; rendements 40,5 % et 2,1 % ; tableau ExAO ; équations ; citations NR 32F, NR 34F, RR 34F conformes. `pilotes-exercices.mjs --tirages 500` : aucun défaut.

## Vérification, tour 1

Points repris de la relecture du tour 2 (0 bloquant, 8 à corriger, 7 à discuter). Corrections faites sur la copie `lecon/respiration-fermentation`, par-dessus `5fd4297e`.

### À corriger

- **bac-doc, bac-q1, bac-q3 (document 1 au téléphone)** : corrigé. Le cadre « Phosphorylation oxydative » est posé sous les produits, large de 300 unités ; « Phosphorylation » tient sur une ligne ; les flèches de (NADH, H⁺) et FADH₂ passent à droite du texte et ne traversent plus le cadre. Le cercle du cycle est agrandi (« Cycle de » ne touche plus le bord) ; ATP et CO₂ forment une rangée au-dessus du cycle. Tout reste au-dessus de la zone de copie (y ≤ 424), sans quoi la zone de copie recouvre le cadre.
- **fin** : corrigé. Les lignes passent à la ligne dans la scène, avec un interligne qui tient au téléphone. La ligne 3 est coupée en titre (« Percer la membrane : de la chaleur. ») et sous-ligne (« Bloquer la chaîne : la consommation d’O₂ et l’ATP mitochondrial s’arrêtent. »). La phrase « L’ATP n’est pas une réserve : il est refait sans cesse » est retirée du bilan : elle ne tenait plus dans la page au téléphone (l’étape pari-cyanure la dit déjà, et la fiche ATP).
- **synthese** : corrigé. Le bloc RH₂ passe au-dessus du bloc de Krebs ; plus aucune flèche ne se croise. La flèche RH₂ → chaîne descend à droite du bloc de Krebs.
- **v-savoir** : corrigé. Le sous-titre change sur une trame à part, après le zoom (« dans une cellule » une fois la cellule posée, « dans une mitochondrie » une fois la mitochondrie posée). Le jeton reste sur la mitochondrie où finit le trajet B pendant le zoom, puis part de là (ROUTE_C part de [600, 335]).
- **exao-sans-o2** : corrigé. L’étiquette « CO₂ » est sous sa courbe ; la note devient « aucun apport d’O₂ » (elle ne sort plus du cadre au téléphone).
- **pari-fuite** (et pari-cyanure, pari-sans-o2, rappel, qui partagent la scène) : corrigé. Les légendes sont à la même hauteur, centrées sous leur jauge ; « ATP cellule » passe sur deux lignes.
- **bac-2-q3** : corrigé. Le cercle du cytochrome est plus grand, son nom est « c » dans le cercle et « Cyt » au-dessus ; les complexes sont écartés ; les flèches s’arrêtent au bord du cercle Q.
- **exercice 1** : corrigé. Le retour du leurre « la levure s’arrête » écrit le nombre d’ATP calculé (`fermentation(1, "alc").atp`).

### À discuter

- **exao-sans-o2, « maintenant fermé »** : traité. Le texte dit « Un autre bioréacteur, fermé : l’O₂ n’y est pas renouvelé. »
- **bac-doc, leurre « glycolyse comprise »** : traité. « compter toute la dégradation du glucose, glycolyse comprise ».
- **exao-sans-o2, étiquette « éthanol »** : traité. Elle apparaît quand la courbe en tirets a commencé (e > 0,15).
- Non traités (ce ne sont pas des réponses lisibles avant leur question) : bac-doc sous le pli, ultra (repère 5 et titre de l’encart), fermentation-role, pari-sans-o2.
