# Relecture externe 40 : /pilote/tvi (tour 1, commit afdb97b)

Rapport de relecture (écran, science, exercices). Les points sont reproduits avec leur défaut et leur
correction ; les preuves sont abrégées (captures sous `/tmp/lecon-tvi/`). Plusieurs points (exercices 1, 3, 4)
sont signalés par deux lecteurs et gardés tels quels.

## Bloquants

1. **unique-tab** : l'étape d'avant donne la réponse. La « suite » de `strict`, encore à l'écran au clic sur « Suivant », finit par « Dans un tableau de variations, une flèche se lit : f est strictement monotone sur cet intervalle. » La question suivante demande ce que donne un tableau à une flèche ↘ pour f(x) = 1 : cette règle est le raisonnement testé, et elle contredit le leurre « au moins une solution : le tableau ne dit pas combien de fois ». La bonne option est la plus longue et la seule chiffrée. Correction : retirer la phrase de la suite de `strict` (tvi-moteur.js:142), la garder dans la rétroaction de `unique-tab` (:143-151), ou inverser les deux étapes.
2. **exercice 4** : quand g est décroissante (neg, un tirage sur deux), la formule affichée a le mauvais signe pour le terme constant ; g(lo), g(hi), l'encadrement et le signe sont calculés avec la vraie g = −x³ − px − q, l'énoncé affiche −x³ − px + q. Graine 1 : « g(x) = −x³ − 4x − 9 … g(1,4) = 0,656 » ; avec la formule affichée g(1,4) = −17,344. 213 tirages sur les graines 1 à 400 (second lecteur : 501 sur 1000). tvi.js l.312. Correction : écrire le signe de −q, ou construire gTex avec poly([−1, 0, −p, −q]) ; ajouter au générateur un contrôle qui recalcule g depuis le texte affiché.
3. **exercice 4** : dans environ 2 % des tirages (55 sur 3000 ; 25 sur 1000 au second lecteur), le leurre « encadrement par les valeurs de g » est vrai (α proche de 0). Exemple : bonne réponse « −0,4 < α < −0,3 », leurre « −0,473 < α < 0,064 ». Ligne 321. Correction : rejeter le tirage quand min(g(lo), g(hi)) < lo et max(g(lo), g(hi)) > hi, ou supprimer le leurre dans ce cas.
4. **exercice 1** : la question demande si l'équation « admet-elle une solution », non ce que le théorème permet de conclure ; deux leurres énoncent une conclusion vraie, comptée fausse pour la seule justification. Mode « entre » : « une seule solution » vraie dans 1402 tirages sur 1407. Mode « hors » : « au moins une solution » vraie dans 20 tirages sur 768 (graine 170). Lignes 123, 135, 145. Correction : « Que permet de conclure le théorème des valeurs intermédiaires ? », leurres reformulés en conclusions tirées du théorème, et en « hors » rejeter les tirages où f prend la valeur k sur [a ; b].

## À corriger

1. **sentier-curseur** : défaut créé par afdb97b. Le sous-titre est descendu (titre y=116, sous-titre y=138) ; l'étiquette « second jour : lent, puis rapide » (px [500,122]) couvre « Deux jours, un sentier » et, au téléphone, « distance (km) », sur les trois réglages ; à « rapide, puis lent » elle est coupée par la ligne de croisement. Correction : PL.y0 + 30. tvi-scenes-a.js:94, :249-250.
2. **sav-test** : correction à moitié appliquée : l'air entre titre et sous-titre n'est que dans `courbe` ; dans `savoir`, au téléphone, « Ce qu'il faut savoir » et « la continuité en un point » se touchent. tvi-scenes-a.js:28.
3. **tvi-nom** : dans le petit texte des scènes, f et d italiques perdent leur hampe (« f(0) » se lit « ı(0) », « d(17) » se lit « a(17) »), sur saut, entre, strict, tvi-nom, retour-sentier, bilan. Correction : vérifier l'italique de la police condensée (exponentielle-outils.js:156).
4. **q1** : dans les trois copies, l'option « aucune » contredit l'écran (« Trois copies fautives », « Copie 1 sur 3 ») ; en q1 l'autre leurre est faible ; au second essai le choix est entre « aucune » et la bonne réponse. Correction : un leurre qui nomme une vraie correction fausse. tvi-moteur.js:312, 315, 321, 328.
5. **bac-2** : l'écran contredit un leurre : « f(−1) = −ln(e^{−1} − 1) : f n'est pas définie en −1 » sous « Donnée : f est continue sur ℝ (admis ici) ». Correction : un vrai leurre de calcul qui garde f définie (e^{−1} lu comme e). tvi-moteur.js:264, 268, 71.
6. **retour-sentier** : pendant la révélation, d(8) = −12 et d(17) = 12 s'effacent (les pas de `reveal` ne portent pas p1 et p2) ; à la fin, m et n sont deux courbes grises sans nom, d croise n vers 14 h 45 (faux second croisement), l'étiquette « 13 h 22, à 7,7 km du village » est coupée par les courbes. Correction : p1:1, p2:1 au premier pas, nommer les courbes, déplacer l'étiquette. tvi-moteur.js:227-229, tvi-scenes-a.js:97-105.
7. **retour-combien** : après la révélation, les deux rebroussements sont dessinés comme les trois croisements : cinq points rouges, le retour dit « trois instants ». Correction : un autre style. tvi-scenes-a.js:89-90.
8. **strict** : avant la question, la figure « Strictement croissante » ne montre que la cubique grise de l'étape d'avant (trois racines) : elle contredit l'énoncé et soutient « peut-être trois ». Correction : c1:0, ou la légender comme contre-exemple. tvi-moteur.js:135, tvi-scenes-a.js:143-146.
9. **image-ouvert** : la formule en ligne se coupe (« lim_{x→0⁺} f(x) = » / « −∞ »), à 1280 et 390 ; idem dans `bac` (« e^{2x} + e^x + » / « 4x = 0 »). Correction : formule insécable ou bloc détaché. tvi-moteur.js:171, :70.
10. **bac-2** : à 1280×800, aucune option n'est visible à la question ; dans `encadrer` la 4e (la bonne) est coupée par la barre d'action ; dans `bac` seule l'option 1 est visible ; le parcours signale un débordement sur 25 étapes. Correction : question et options avant énoncé et tableau, ou replier « Admis ici » ; raccourcir `encadrer`.
11. **fin** : le bilan 2 énonce le théorème sans son hypothèse (« Toute valeur entre f(a) et f(b) est prise au moins une fois. ») et « hors de ces valeurs, rien » se lit « f ne prend aucune valeur hors de [f(a) ; f(b)] », ce que contredit `image-bosse`. Correction : « f continue sur [a ; b] : … » et « hors de ces valeurs, le théorème ne dit rien ». tvi-scenes-c.js:35.
12. **tvi-nom** : le sous-titre « un titre à compléter » reste après la révélation de `bolzano` et pendant `tvi-nom`. Correction : second sous-titre ou retirer « à compléter ». tvi-scenes-a.js:131.
13. **auxiliaire** : étiquettes sur le dessin : « (1 ; 0,2) » sur l'axe et coupée par sa ligne pointillée ; « (3 ; −2) » en unique-tab ; la courbe traverse « B(4 ; 3) » (continue-nom, entre, tvi-nom, strict) ; dans `encadrer` elle croise « g(0,6) = −0,184 » et « g(0) = −1 » ; au téléphone dans tvi-nom « f(a) » touche la graduation −2. Correction : décaler dx/dy (tvi-scenes-a.js:75, 156, 194, 212-213).
14. **sav-test** : dans la barre des parties, « Bilan » touche « Exercices » (« BilanExercices »), à 1280. Correction : raccourcir un libellé ou ajouter un espace.
15. **exercice 3** : (b), le retour du leurre [t ; min(q(a), q(b))] dit toujours « borne de droite pour le maximum » ; quand le maximum est à droite, le leurre est la borne de gauche (402 sur 739 ; 281 sur 511 au second lecteur). l.268. Correction : « borne de ${qa > qb ? "droite" : "gauche"} » ou nommer « maximum lu à la mauvaise borne ».
16. **exercice 3** : (b), s = ±1/2 : valeurs décimales avec point (2.25, 20.25, −1.75) dans options et correction (298 sur 739) ; le retour insère nb(s) hors mode math (« \dfrac{1}{2} » brut) ; Mx hors $. l.268, 273-274. Correction : frTex/nb, `$${nb(s)}$`.
17. **exercice 6** : (b), la correction écrit « = » devant des valeurs arrondies à 4 décimales (« 2/2¹¹ = 0,0010 ≤ 10⁻³ »), ce qui cache 0,000977 ; zéro final (« = 0,1250 »). l.460. Correction : « ≈ » et chiffres significatifs (sciTex).
18. **dicho-etapes** : le retour écrit « = » pour des valeurs arrondies (« 2/2⁸ = 0,0078 ≤ 0,01 »), la ligne d'après « ≈ ». tvi-moteur.js l.305, 308. Correction : « ≈ » ou valeurs exactes.
19. **tvi-nom** : la 3e ligne du bloc de formules « f(a) × f(b) < 0 ⟹ f(x) = 0 a une solution dans ]a ; b[ » n'a ni continuité ni « au moins une » ; lue seule, elle enseigne l'erreur combattue ailleurs. tvi-moteur.js l.132 ; plan docs/refonte/specs/tvi.md l.280. Correction : « f continue sur [a ; b] et f(a) × f(b) < 0 ⟹ f(x) = 0 a au moins une solution dans ]a ; b[ ».
20. **fin** : « hors de ces valeurs, rien » (voir 11). Correction : « le théorème ne garantit rien ». tvi-scenes-c.js l.35.
21. **exercice 1** : mode « hors », 22 tirages sur 476 polynomiaux : f(x) = k a une ou deux solutions dans [a ; b], le leurre « au moins une solution : f est continue sur I » est vrai. Correction : rejeter quand f − k change de signe ou s'annule sur [a ; b], ou « d'après le théorème ».
22. **auxiliaire** : « φ = f − x » dans la bonne réponse et les leurres (fonction et nombre mélangés) ; la ligne d'après écrit φ(x) = f(x) − x. tvi-moteur.js l.198-199, 202.
23. **q3** : nombres écrits à la main (« l'ordre de 2 et 5 », « Lequel de 7 et 1 l'est ? ») ; idem q2 (« [0 ; 1] » en dur). tvi-moteur.js l.328 ; 320, 323 ; 36. Correction : Q3.a, Q3.b, Q3.fa, Q3.fb, Q2.a, Q2.b.
24. **exercice 6** : milieux et bornes en fractions (\dfrac{1}{2}, \dfrac{3}{4}) alors que `dicho-moitie` et l'exercice 4 écrivent des décimaux. tvi.js l.437-438, 468. Correction : frTex.
25. **exercice 1** : « on ne peut pas conclure avec le théorème… » est la bonne réponse et la seule de son genre (saut, hors) ; la bonne réponse est plus longue de plus de 15 % dans environ 50 % des tirages. Lignes 127, 144. Correction : leurre de même forme et faux ; en « entre » un leurre « on ne peut pas conclure ».
26. **exercice 1** : « entre », le leurre « le théorème ne s'applique pas : k n'est pas entre a et b » apparaît même quand k est entre a et b (graine 39 ; 75 sur 3000). Ligne 138. Correction : seulement quand k n'est pas dans [a ; b] (comme l.147).
27. **exercice 1** : la correction « entre » écrit « f(x) = k » avec un k non défini. Ligne 141. Correction : `${kTxt}`.
28. **exercice 2** : ligne 1 (a), le leurre aux valeurs échangées porte « signe perdu en une borne ». Ligne 187. Correction : « valeurs des bornes échangées », déclaré dans `erreurs`.
29. **exercice 2** : ligne 3 (a), la bonne réponse réunit tous les éléments, toujours la plus longue (1000/1000). Ligne 195. Correction : leurres de même longueur et structure.
30. **exercice 3** : (b), l'étiquette « maximum lu à la borne de droite » est fausse quand le maximum est à droite (graine 9). Ligne 268. Correction : « mauvaise borne » et rétroaction depuis la borne prise.
31. **exercice 3** : (c), le leurre « images et antécédents confondus » ]a0 ; l[ est mal formé dans 354 tirages sur 560 ; ternaire de la ligne 283 à deux branches identiques. Correction : le construire ordonné, rejeter a0 = l.
32. **exercice 3** : (a), f croissante, le leurre [f(b) ; f(a)] est étiqueté « ordre des bornes recopié » alors que recopier donne la bonne réponse. Ligne 257. Correction : [f(a) ; f(b)[ ou lecture sur l'axe des x.
33. **exercice 3** : ouv() écrit une borne gauche négative sans accolades après « ] » : KaTeX compose un moins binaire, la bonne réponse est composée autrement que le leurre (graine 4). Lignes 55-58 ; idem exercice 5(b). Correction : `{${nb(v)}}` dans bn() si v < 0.
34. **exercice 5** : (a), première question : trois options montrent les mêmes f(a), f(b) ; seule la bonne montre φ. Lignes 372-375. Correction : un leurre aux valeurs de φ mal calculées.
35. **exercice 5** : (a) « La conclusion ? » : la bonne réponse est toujours la plus longue (404/404) ; (b) la seule à ajouter « et f est continue et strictement croissante ». Lignes 378, 400. Correction : leurres de même structure avec une condition fausse.
36. **exercice 5** : (b), le leurre « au moins une solution : f est continue sur I » porte « limite prise pour une valeur atteinte » mais sa rétroaction décrit une autre erreur. Ligne 406. Correction : étiquette propre, déclarée dans `erreurs`.
37. **exercice 6** : (c), l'énoncé n'introduit pas α alors que question et options en parlent. Ligne 472 ; (a) le définit l.440. Correction : « On note α l'unique solution de g(x) = 0 dans [a ; b]. »
38. **exercice 6** : (b), valeurs arrondies avec « = » (« = 0,0078 », « = 0,1250 »). Ligne 460. Correction : \approx ou valeur exacte.

## À discuter

1. **rappel** : question sur une f abstraite sur [−1 ; 2], mais la scène montre la figure du sentier. tvi-moteur.js:186. Correction : figure neutre ou aucune.
2. **sav-test** : la bonne option est la plus longue et la seule chiffrée ; même motif dans image-sol et q1. tvi-moteur.js:78-80.
3. **bac-2-fin** : la bonne option est la seule à finir par « ]−1, 0[ » ; le leurre « le milieu » va contre la leçon. tvi-moteur.js:282-287. Le leurre « f continue et strictement croissante : … solution unique α dans [−1, 0] » est vrai mais incomplet (plan l.322, l.473 ; exercice 2 l.197, l.223 ; exercice 5 l.380). Correction : « … sans pouvoir exclure −1 ni 0 », ou « Quelle conclusion répond exactement à la question ? ».
4. **bac-2-mono** : f droit dans les options de bac-2-mono, bac-2-fin, q1 à q3 et rappel, italique dans les énoncés. tvi-moteur.js:191, 276-287, 314-329.
5. **q2** : au téléphone, les copies du bilan sortent à environ 9 px ; le panneau les répète.
6. **saut** : pendant la révélation, le cercle creux en (2 ; −1,5) apparaît avant la courbe de gauche. tvi-moteur.js:100. Correction : p3 après c1.
7. **exercice 1** : « entre », le leurre « une seule solution : f est continue sur I et k est entre f(a) et f(b) » est vrai quand f est monotone. tvi.js l.135. Correction : « d'après le théorème ».
8. **image-sol** : « bijection » présenté comme réservé à SM ; le cadre SExp prévoit la réciproque d'une fonction continue strictement monotone. tvi-moteur.js l.185, l.348. Correction : vérifier le libellé SExp.
9. **exercice 2** : le leurre « conclusion arrêtée au segment » est vrai (l.197, 223 ; exercice 5(a) l.380) ; la variante (b) commence à « Ligne 2 » sans ligne 1 (l.216). **exercice 3** : (b) la bonne réponse est toujours l'intervalle le plus large (l.268). **exercice 6** : bornes en fractions (5/4, 9/8).

## Ce qui n'a pas été vérifié

Écran : 1 bloquant, 14 à corriger, 6 à discuter. Alerte pilotes-fuites-ecran écartée : le « 0,8 » signalé en `auxiliaire` est la graduation 0,8 de l'axe des x. pilotes-fuites : 0 alerte.

Fait : mauvaises réponses deux fois sur sept questions à 1280×800 seulement ; curseurs sentier-curseur (trois réglages) et dicho-curseur (n = 2, 4, 7) à 1280 et 390.

Non vérifié : second essai et révélation après deux erreurs au téléphone et sur les autres questions ; boutons « Montre-moi » ; le saut « Passer à la suite » de dicho-moitie à q1 ; fenêtres du glossaire ; mode voix, thème clair au téléphone, thème sombre au bureau ; les exercices non ouverts à l'écran ; si la perte de hampe des f et d italiques se produit hors Chromium headless ; l'exactitude scientifique et des citations du bac (PDF de Russ 2004 non lu ; citations comparées aux transcriptions de docs/sujets/maths, pas aux scans ; barème 0,5 point de 2022 7-a pris sur la transcription) ; docs/bible/01-maths.md lue par recherche ; docs/referentiel/maths-sm.yaml non lu ; capacités déclarées par gabarit.
Recalculé avec node : croisements du sentier, variante avec retour, racines de la cubique, SAV, SAUT, BOITE, FX, G3, DICHO, ETAPES, valeurs bac, racine de q2. Exercices : échantillons des gabarits 1, 3, 4, 6 ; pilotes-exercices.mjs : 0 défaut sur 6 gabarits et 1800 tirages ; exercices 2 et 5 lus dans le code seulement ; rendu KaTeX testé seulement pour ']-2' contre ']{-2}' ; poids, niveaux, capacités et `filieres` non vérifiés ; indices lus jusqu'à l'exercice 6(b) seulement.

## Vérification, tour 1

Reprise à partir de 90e31ca. Chaque point du tour 2 : corrigé ou non, avec la raison.

Bloquant
- **exercice 1, leurre « mono » (« f n'est pas strictement monotone sur I »)** : corrigé. Le leurre n'existe plus qu'en mode « entre », où sa conclusion (« on ne peut pas conclure ») est fausse. En « saut » : « on ne peut pas conclure avec le théorème : k n'est pas entre f(a) et f(b) » (faux sur tous les tirages « saut », k y est toujours entre les deux). En « hors » : « … : f n'est pas continue sur I » (faux, f est continue dans ce mode). Libellés d'erreur ajoutés au spec ; catalogue régénéré.

À corriger
- **retour-sentier** : corrigé. « à 7,7 km du village » est posé à gauche du croisement gris, dans l'angle libre entre les deux courbes (dx/dy relatifs au point, plus de `ly`) ; « d(8) = −12 » au-dessus de sa courbe ; « 2nd jour » sous l'extrémité de sa courbe ; « 1er jour » au-dessus de la courbe croissante. Regardé à 1280 et 390.
- **bac-2** : corrigé pour 1280×800 : les trois options sont visibles à la pose de la question. Changements : la ligne de référence (redondante avec le titre de la scène) est retirée, la ligne « Donnée » de la dérivation perd sa raison (déjà dans « Admis ici »), l'encadré de l'énoncé est plus compact. Même traitement pour `bac` (référence raccourcie) : trois options visibles. Énoncé cité inchangé. Au téléphone, les options sont sous le panneau, comme avant (le défilement les amène).
- **dicho-etapes** : corrigé. La largeur de la scène s'écrit « = » jusqu'à 1/2⁴ (exact en 4 décimales) et « ≈ » ensuite.
- **encadrer** : corrigé. « g(0,7) = 0,043 » sous le point, à droite ; « (3 ; −2) » reculé de dix unités. Regardé à 1280 et 390.

À discuter (traités quand c'était un geste simple)
- **bac-2, inégalité qui se coupe** : corrigé (`white-space: nowrap`).
- **fin, item 2** : corrigé, la phrase est entière en gras.
- **retour-combien, « premier jour » au téléphone** : corrigé, l'étiquette glisse sous la courbe quand le demi-tour apparaît.
- **bac-2-mono / bac-2-fin / retour de bac-2, f droit** : corrigé (f en italique dans les options et rétroactions). Le « rappel » utilisait déjà l'italique dans le code.
- **q3 (leurre « minimum à l'intérieur »)** : non traité, laissé tel quel (le rapport propose de le garder).
- **rappel, figure du sentier** : non corrigé : il faudrait une scène neutre, hors du périmètre de ce tour.

## Finitions du 11 décembre

Correcteur dans sa copie (commit 7e447f5, sur 17f46d1), intégré par la séance de finitions sur `finitions/11-dec`. Diff relu ;
captures avant question regardées par la séance à 390 px : rappel, q1, bac-2-fin.

Le correcteur a repris chaque point du tour 1 dans le code de 17f46d1. Le décompte qui suit est le sien.

**Déjà corrigés avant ce jour**, revérifiés sans être retouchés :
- les 4 bloquants. Pour l'exercice 4, le rejet du leurre « encadrement par g » est en plus durci : un tirage est rejeté dès que α est entre min g et max g ;
- les à corriger 1 à 10, 12, 13, 15 à 19, 22 à 24, 26 à 38.

**Corrigés ce jour**
- **fin (11, 20)** : « le théorème ne garantit rien » ; l'hypothèse était déjà écrite.
- **exercice 1 (21, 25)** : la bonne réponse n'est plus la plus longue au-delà de 15 % (0 tirage sur 3 000, contre 74 % avant). Les leurres disent « f est continue sur I, mais… » ; la bonne réponse du cas « saut » est raccourcie.
- **rappel** (à discuter 1) : nouvelle figure neutre, sans la courbe du sentier.
  - Titre « Les hypothèses », les deux points (−1 ; 3) et (2 ; −4), aucune courbe.
- **sav-test, image-sol, q1** (à discuter 2) : options de même forme et de longueurs proches.
- **bac-2-fin** (à discuter 3) : le leurre devient « … α est dans [−1, 0], sans pouvoir exclure −1 ni 0 ».
  - Le leurre du milieu commence aussi par « f(−1) ≠ 0 et f(0) ≠ 0 ».
  - La bonne option n'est plus la seule à finir par ]−1, 0[. L'énoncé cité est inchangé.
- **f droit** (à discuter 4) : les f de saut et les m, n, d de retour-combien sont maintenant en italique.
- **copies du bilan à 9 px** (à discuter 5) : la copie s'écrit sur quatre lignes courtes, à environ 17 px au téléphone.
- **exercice 2** (à discuter 9) :
  - la variante (b) donne sa ligne 1 ;
  - les trois formulations de la ligne 2 sont harmonisées : la bonne était la plus longue dans 100 % des tirages, elle l'est dans 0 sur 3 000.
- **exercice 3(b)** (à discuter 9) : corrigé en partie. Un quatrième leurre « signe du sommet perdu dans la parenthèse » apparaît quand s ≠ 0 ; il est déclaré dans `erreurs` et au catalogue. La bonne réponse reste l'intervalle le plus large dans 74 % des tirages (100 % avant), et toujours quand s = 0.

**Non corrigés**
- **14** (« BilanExercices ») : non reproduit à 1280.
- **tvi-nom** : la cible de mots est dépassée, 62 pour 60. Ajouter « sur [a ; b] » à la ligne de formule la ferait monter encore ; la ligne dit déjà « f continue ».
- **bijection** (à discuter 8) : les référentiels SExp et SM n'emploient pas le mot. Ils ne contredisent pas le libellé « filière SM », et le libellé reste.
- **q3** (leurre « minimum à l'intérieur ») : gardé, comme le proposait le rapport.
- **retour-sentier** : d recroise la courbe de n vers 15 h. C'est un fait du tracé.

**Défauts vus en plus, non traités**
- bac-2-fin à 1280×800 : la troisième option passe en partie sous la barre d'action.
- Exercice 6(c) : l'option « α = valeur » est plus courte que les deux intervalles.

**Contrôles du correcteur sur 7e447f5**
- `next build` vert.
- pilotes-parcours à 1280 et à 390 : 33/33 étapes, 0 défaut.
- pilotes-fuites 0 (plafond 0).
- pilotes-regles vert (1 cible non atteinte, tvi-nom).
- pilotes-exercices : 6 000 tirages, aucun défaut.
- pilotes-exercices-captures : 0 défaut ; exercices 1 à 3 regardés à 390.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc : verts.
- Catalogue `--strict` : 0 écart, après régénération de tvi.
- Typographie : 0.

**Non vérifié**
- Les bandes de mouvement : les captures ont été lancées sans bandes.
- Le second essai sur les étapes retouchées.
- Le thème sombre.
- Les exercices à 1280, et un tirage 3(b) en image.

Reprise après la CI du 12 décembre (job `rendu`, `pilotes-fuites-ecran`). La bonne option d'**image-sol**, réécrite le 11, finissait par « et f est strictement croissante ». Ces mots figurent dans l'énoncé de l'étape, et le contrôle des fuites à l'écran l'a signalé (E2). L'option dit maintenant « … et f ne reprend aucune valeur ». Sur 1 leçon, pilotes-fuites-ecran donne 0 signalement, et le catalogue `--strict` 0 écart.
