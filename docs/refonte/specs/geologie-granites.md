# Spec v3 : deux granites, deux histoires (`svt/geologie`, leçon 3 sur 3)

> Plan d'auteur pour `/pilote/geologie-granites` (fichiers `geologie-granites-*.js`), pour **SVT et Sciences Physiques**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible Geo3 et Geo4. Leçon minée, non portée : `content/svt/granitisation-deformation/`.
> Avant : [`geologie-chaines`](geologie-chaines.md) (le découpage du domaine y est au §0) et [`geologie-subduction`](geologie-subduction.md), **prérequis stricts**. Après : rien, c'est la dernière leçon de géologie ; elle porte le bilan du domaine.
>
> **35 étapes**, rappel à l'étape 13 (37 %), 8 gabarits. **Aucune scène d'un type nouveau** (§3). État : plan, rien n'est construit.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| SVT / PC | Libellé | Étapes |
|---|---|---|
| `6.3.1` / `4.3.1` | (libellé entier : leçon 2) roches métamorphiques, côté **collision** | 5, 6, 8, 24 |
| `6.3.2` / `4.3.2` | « Déterminer les domaines de stabilité des minéraux index / indicateurs constituant les roches métamorphiques et les domaines du métamorphisme en utilisant le diagramme pression - température des roches; » | 9, 10, 25, 29 |
| `6.3.3` / `4.3.3` | « Etablir la relation entre les minéraux index / indicateurs, la série métamorphique et le type de métamorphisme dominant dans les chaines de subduction et dans les chaines de collision ; » | 7, 11, 12, 27 |
| `6.3.4` / `4.3.4` | « Distinguer/reconnaitre le métamorphisme dynamique et le métamorphisme thermodynamique; » | 12, 13, 29 |
| `6.3.6` / `4.3.6` | (libellé entier : leçon 2) déduire les roches d'une carte ou d'une coupe | 7, 32 |
| `6.4.1` / `4.4.1` | « Déterminer les caractéristiques minéralogiques et structurales du granite d'anatexie et des roches métamorphiques avoisinantes en se basant sur l'étude d'échantillons de roches et de lames minces et sur l'analyse de données (tableaux de composition minéralogique et chimique) ; » | 16, 17, 23, 26, 31 |
| `6.4.2` / `4.4.2` | « Utiliser le diagramme de variation des conditions de pression et de température pour déterminer l'origine du granite d'anatexie ; » | 14, 15, 26 |
| `6.4.3` / `4.4.3` | la même phrase que 6.4.1, avec « du granite intrusif » | 19 à 23, 28 |
| `6.4.4` / `4.4.4` | « Analyser des cartes et des coupes géologiques montrant la relation entre granitisation et métamorphisme ; » | 20 à 22, 31 |
| `6.4.5` / `4.4.5` | « Exprimer graphiquement la relation entre granitisation et métamorphisme. » | 23, 33 |
| `6.5.1` / `4.5.1` | « Réaliser une synthèse de données en établissant la relation entre les différents phénomènes géologiques étudiés et la tectonique des plaques ; » | 30, 32 |
| `6.5.2` / `4.5.2` | « Réaliser un schéma de synthèse montrant la relation entre les différents phénomènes géologiques étudiés et la tectonique des plaques. » | 33 |

Connaissance du cadre : « métamorphisme de contact », nommé avec le granite intrusif.

### 1.2 Dedans parce que des sujets lus l'exigent
Schistosité et foliation (2016 N, 2022 R), série argile, schiste, micaschiste, gneiss (2022 R, II-2), auréole (2016 N, 2022 R), migmatite (2016 N, 2023 R, 2025 N, 2023 N PC), métamorphisme **thermique**, troisième domaine des diagrammes (2018 N, 2025 R PC).

### 1.3 Dehors
- Faciès granulite et amphibolite de la croûte, isogrades : le mot « isograde » n'apparaît dans aucun sujet lu ; on dit « ligne d'apparition d'un minéral » (légende de 2018 N).
- Classification des granites (types I, S), datation radioactive : hors cadre.
- Trajet P-T-temps en trois phases : le sujet 2025 R PC en donne un ; il est lu à l'étape 30, pas construit.
- Durée exacte de cristallisation d'un pluton : aucun chiffre à l'écran.

### 1.4 Ce que l'élève sait déjà
Lire un diagramme pression-température, un minéral index, un solidus ; structure grenue et microlitique (leçon 2) ; croûte épaissie, compression (leçon 1).

## 2. L'énigme et la chaîne des idées

**L'énigme (`enigme`).** Deux massifs de granite. Mêmes minéraux, mêmes gros cristaux. Le premier a un bord net, et les roches voisines sont durcies tout autour. Le second n'a pas de bord : on passe du gneiss au granite sans pouvoir dire où.
**Ont-ils la même histoire ?** Réponse à l'étape 23.

**Le fil : « regarde le bord d'un granite : il dit d'où il vient. »** (Phrase gardée pour l'étape 23.)

1. Une argile enfouie devient schiste, micaschiste, gneiss → 2. ses minéraux donnent P et T → 3. à profondeur égale, une croûte épaissie est bien plus chaude qu'une plaque qui plonge : trois types de métamorphisme → **pause, rappel** →
4. si la courbe de fusion est franchie, le gneiss fond en partie, sur place : migmatite, granite d'anatexie → 5. si le magma s'en va, il coupe des roches froides et les cuit : granite intrusif, auréole → 6. on compare les deux bords →
7. le bac → 8. toutes les roches du domaine sur une seule coupe.

**Titre à l'écran** : « Deux granites, deux histoires ». **Titre au catalogue** : « Métamorphisme de collision et granitisation ».
**Pourquoi cette leçon** : 1. un exercice entier de 5 points en Sciences Physiques, deux fois (2023 N, 2025 R) · 2. la question « expliquez les changements » a une rédaction type, à savoir par cœur · 3. « citez deux différences » entre les deux granites est
tombé en 2025 · 4. le schéma de synthèse du domaine se fait ici.
**`BEATS`** : Ce qu'il faut savoir · L'énigme · Une argile qu'on enfouit · Lire P et T · Quand le gneiss fond · Un magma qui monte · Au bac · Le bilan.

**Valeurs de la leçon** (modèle, `outils`) : (400 °C ; 0,20 GPa), (550 °C ; 0,6 GPa), (620 °C ; 0,45 GPa) ; 30 km. Celles des sujets n'apparaissent pas avant l'étape 24.

## 3. La figure-clé : le bord du granite

Scène **`massif`**, copie de `chaine` (`climat-scenes-b.js`) : un lieu à la fois, `r` pour la révélation, `n` pour les maillons, et un paramètre continu `s` (enfouissement, ou distance au granite), comme `nut` dans `eaux-scenes-b.js`. Elle porte **les cartes et les
coupes**. Les diagrammes vont à **`profondeur`**, la scène de la leçon 2 (copie de `courbe`, jeu `gel`, `climat-scenes-c.js`), avec les jeux `alumine`, `trois` et `anatexie`.

| # | Étape | Scène, lieu ou jeu | Le changement (un seul) |
|---|---|---|---|
| 1 | `enigme` | `massif`, `deux` | deux massifs vus en carte, un bord net, un bord fondu |
| 2 | `serie` | `massif`, `enfouir`, curseur `s` | des feuillets apparaissent, puis des lits |
| 3 | `zones` | `massif`, `traverse` | trois lignes d'apparition coupent la carte |
| 4 | `alumine` | `profondeur`, `alumine` | trois domaines, un point que l'on déplace |
| 5 | `geothermes` | `profondeur`, `trois` ; `reveal` | une deuxième courbe, plus chaude |
| 6 | `trois-types` | `trois` | trois bandes sans nom |
| 7 | `temps-pari` | `profondeur`, `anatexie` | un point immobile, le temps passe |
| 8 | `franchir` | `anatexie`, curseur | le point passe la courbe de fusion |
| 9 | `migmatite` | `massif`, `lits` | des poches claires entre les lits sombres |
| 10 | `hutton` | `massif`, `veines` | le granite entre dans les schistes et les coupe |
| 11 | `aureole` | `massif`, `aureole`, curseur | on marche vers le granite, la roche change |
| 12 | `deux-granites` | `massif`, `deux` | retour de l'énigme, deux coupes sous les deux cartes |

**Paris de la figure** : 1, 5, 7, 10 ; et `zones`.

| Scène | Copiée de | Sert à |
|---|---|---|
| `massif` | `chaine`, `climat-scenes-b.js` | lieux ci-dessus, plus `arize`, `andlau`, `armor`, `bilan` |
| `profondeur` | `courbe`, jeu `gel`, `climat-scenes-c.js` | jeux `alumine`, `trois`, `anatexie`, `bac23a`, `bac23b`, `bac25` |
| `mineraux` | `table`, `climat-scenes-c.js` | les tableaux + et − |
| `copie`, `end` | `bac` (jeux `copie`, `relier`, et `balance` pour trier en colonnes), `end` | tris, réponses, bilan |

**Repli.** Le bord « fondu » du second granite : des croix de moins en moins serrées sur une bande de gneiss, sans dégradé ni flou. Si l'auréole en curseur est lourde : quatre arrêts fixes. Si `trois` a trop de noms à 390 px : les noms arrivent après la question, un par un.

**Règles de la figure.** Mêmes motifs que dans les leçons 1 et 2 : croix pour le granite. Température en haut, pression vers le bas ; **exception annoncée** : le document 3 de 2018 N met la pression vers le haut, un gabarit le reprend tel quel et le dit.
Une photo de roche ne se copie pas : un schéma, qui dit qu'il en est un.

**`outils`** : `ALUMINE` (point triple à 545 °C et 0,46 GPa, trois droites), `FUSION` (relevé de 2023 N PC, courbe 4), `GEOTHERMES` (trois bandes de 2023 N PC, document 5), `TYPES` (2018 N, document 3), `domaineDe(T, P)`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **M** manipulation. ✓ juste ; ✗ leurre (→ §5) ; ◦ option juste d'un pari, `vrai: true`, non marquée avant le choix.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-solide` V | Un gabbro est devenu une éclogite. « Pendant ce changement, la roche était… » | ✓ solide · ✗ liquide (SOL) · ✗ en partie liquide (SOL). Après : la définition du corrigé 2022 R (0,5 pt), mot pour mot |
| 2 | `sav-epais` V | Une collision double l'épaisseur de la croûte. « Une roche prise à sa base devient… » | ✓ plus serrée et plus chaude · ✗ plus serrée, mais plus froide · ✗ plus chaude, mais moins serrée |
| 3 | `sav-grenue` V | Un granite : des cristaux tous visibles à l'œil nu. « Son magma a refroidi… » | ✓ lentement, en profondeur · ✗ rapidement, à la surface (GRV) · ✗ lentement, au fond de la mer (GRV) |
| | **1. L'énigme** | | |
| 4 | `enigme` P, `tranche: 'deux-granites'` | L'énigme du §2. « Ces deux granites sont… » | ✗ nés pareil, puis usés différemment (DEU) · ◦ l'un né sur place, l'autre venu d'ailleurs · ✗ l'un sorti d'un volcan, l'autre non (GRV). « Pari noté. » |
| | **2. Une argile qu'on enfouit** | | |
| 5 | `serie` M (curseur, puis `lignes`, un intrus) | On enfouit une argile. Les feuillets se forment, les cristaux grandissent, les lits se séparent. Ranger les roches | Argile, schiste, micaschiste, gneiss ; intrus : basalte. Après : 2022 R, II-2 ; même roche de départ, plus de P et de T |
| 6 | `foliation` Q | « Le Gneiss est une roche : » (2022 R, II-1, quatre options) | ✓ « métamorphique à foliation. » ; les trois autres du sujet (FOL). Après : **schistosité**, des feuillets, déjà dans le schiste ; **foliation**, des lits clairs et sombres. 2016 N, III-d (« dans les conditions extrêmes ») : faux |
| 7 | `zones` P, histoire | Highlands d'Écosse, 1893. Barrow marche d'une vallée à l'autre sur d'anciennes argiles. Des minéraux nouveaux apparaissent toujours dans le même ordre. « C'est la trace… » | ✗ d'argiles de plus en plus anciennes (AGE) · ◦ de conditions de plus en plus fortes · ✗ d'argiles venues de mers différentes |
| 8 | `lire-zones` Q | Le tableau de la leçon : zones 1, 2 et 3. « De la zone 2 à la zone 3… » | ✓ la muscovite disparaît, la sillimanite apparaît · ✗ la muscovite devient de la sillimanite (TRA) · ✗ la sillimanite disparaît, la muscovite apparaît. Après : *disparition de… et apparition de…* : les mots du corrigé |
| | **3. Lire P et T** | | |
| 9 | `alumine` M (point à déplacer), Q | Andalousite, disthène, sillimanite : une seule formule, Al₂SiO₅. « Si une roche contient du disthène plutôt que de l'andalousite, elle a connu… » | ✓ une plus forte pression · ✗ une plus faible pression · ✗ une autre composition (TRA) |
| 10 | `expliquer` Q | Question type : « **expliquer** les changements ». « Quelle copie explique ? » | ✗ La muscovite disparaît et la sillimanite apparaît quand on change de zone (elle décrit) · ✓ P et T augmentent : on quitte le domaine de l'une pour celui de l'autre · ✗ P et T augmentent : la première se change en la seconde, plus solide (TRA) |
| 11 | `geothermes` P | À 30 km, dans une plaque qui plonge, il fait environ 300 °C. À 30 km, dans une croûte de collision, il fait… | ✗ à peu près autant (CHA) · ◦ nettement plus chaud · ✗ nettement plus froid. Après : la profondeur ne suffit pas, il faut le lieu |
| 12 | `trois-types` M (relier) | Trois bandes du diagramme : beaucoup de pression, peu de chaleur ; les deux ensemble ; beaucoup de chaleur, peu de pression | Dynamique, thermodynamique, thermique ; puis subduction, collision, autour d'un magma (CHA). Après : 2025 N, II-2 (« haute pression et d'une haute température ») |
| 13 | `rappel` V, pause | Sans revenir en arrière. Un gneiss à sillimanite, à lits clairs et sombres ; le diagramme muet : 620 °C et 0,45 GPa. « Cette roche raconte… » | ✓ une croûte épaissie · ✗ une plaque qui plonge (CHA) · ✗ une coulée refroidie (GRV). **13/35** |
| | **4. Quand le gneiss fond** | | |
| 14 | `temps-pari` P | Un gneiss reste à 500 °C pendant des dizaines de millions d'années. La courbe de fusion est plus loin. « Il… » | ✗ finit par fondre, avec le temps (TPS) · ◦ reste solide jusqu'au bout · ✗ redevient peu à peu une argile. Après : ce n'est pas l'âge, c'est la courbe |
| 15 | `franchir` M (curseur), Q | On le chauffe : il passe la courbe. « Juste après, le gneiss est… » | ✓ en partie liquide · ✗ entièrement liquide (TOT) · ✗ encore tout solide. Après : quartz, feldspath et mica donnent un liquide clair, de composition granitique ; le reste, sombre, ne fond pas |
| 16 | `migmatite` Q | « La migmatite est une roche intermédiaire entre : » (2025 N, II-3, quatre options) | ✓ « le gneiss et le granite. » ; les trois autres du sujet. Après : la définition du corrigé 2023 R (0,5 pt), lits sombres et parties claires |
| 17 | `anatexie` Q | « L'anatexie accompagnée de la formation de la migmatite est un phénomène qui : » (2016 N, I-4, quatre options) | ✓ « Aboutit à la formation d'un magma granitique ; » ; les trois autres du sujet. Après : **granite d'anatexie**, né sur place |
| 18 | `maintenant` Q | On marche sur une migmatite, en plein soleil. « Sous nos pieds, elle… » | ✓ a fondu jadis, en profondeur · ✗ fond encore, plus bas, en ce moment (TPS) · ✗ a fondu ici, sous un ancien volcan (GRV). Après : soulèvement et érosion l'ont amenée au jour |
| | **5. Un magma qui monte** | | |
| 19 | `hutton` P, histoire | Glen Tilt, Écosse, 1785. Beaucoup croient le granite déposé par l'eau, avant toutes les autres roches. Hutton voit des veines de granite entrer dans les schistes et les briser. « Ce granite est donc… » | ✗ plus ancien que ces schistes, et solide (AGE) · ◦ plus jeune que ces schistes, et venu liquide · ✗ du même âge que ces schistes, et déposé par l'eau |
| 20 | `aureole` M (curseur), Q | On marche vers un granite. Loin, un schiste ordinaire ; puis un schiste taché ; puis une roche dure, sans feuillets, la cornéenne. « La cornéenne est la plus… » | ✓ chauffée des trois · ✗ enfouie des trois (PRC) · ✗ ancienne des trois (AGE). Après : **auréole** |
| 21 | `contact` Q | Le long de cette marche, la profondeur était la même. « Ce qui a changé, c'est… » | ✓ la température · ✗ la pression (PRC) · ✗ les deux ensemble (PRC). Après : métamorphisme **de contact**, ou thermique : quelques minéraux nouveaux, une bande étroite, pas de foliation ; à l'état solide (2023 R, II-4) |
| 22 | `zaer` Q, Maroc | Massif des Zaër, au Maroc : un granite, et autour, des schistes à andalousite. « Ce granite est… » | ✓ intrusif · ✗ d'anatexie (DEU) · ✗ volcanique (GRV) |
| 23 | `deux-granites` M (tri en deux colonnes) | Six cartes : bord net, bord flou ; gneiss et migmatites autour, auréole autour ; magma resté sur place, magma monté | Verdict de l'énigme, et la phrase du fil. Après : 2025 N, I-a, « **Citez** deux différences entre : […] Le granite intrusif et le granite d'anatexie. » : deux critères, deux phrases |
| | **6. Au bac** | | |
| 24 | `bac23-tableau` modèle rédigé, Q | 2023 N PC, exercice 4, question 2 (1 pt). « Premier geste : » | ✓ comparer les deux colonnes, ligne par ligne · ✗ chercher les minéraux dans le diagramme (c'est la question 3) · ✗ dire que la température augmente (c'est la question 3). Après : la rédaction |
| 25 | `bac23-expliquer` Q | Question 3 (1,5 pt). De R1 à R2, compléter la chaîne : « augmentation de P et de T, puis… » | ✓ passage d'un domaine de stabilité à un autre · ✗ fusion de la chlorite, qui disparaît (SOL) · ✗ transformation de la chlorite en andalousite (TRA). Après : la chaîne du corrigé, deux fois |
| 26 | `bac23-migmatite` M (`lignes`, un intrus) | Question 4 (1 pt) | P et T augmentent ; la courbe 4 est dépassée ; fusion partielle ; mélange de magma et de gneiss ; refroidissement lent. Intrus : le magma sort en surface (GRV) |
| 27 | `bac23-geotherme` Q | Question 5 (1 pt). Les trois points tombent dans une bande. « On écrit… » | ✓ projection dans le géotherme de collision, donc collision · ✗ projection dans le géotherme de subduction, donc collision · ✗ température élevée, donc collision (rien n'est projeté) |
| 28 | `bac25-tableau` M (`lignes`), complété par l'élève | 2025 R PC, exercice 4, question 1 (1,5 pt) : tableau de R1, R2, R3 | Bâtir trois lignes : R1 à R2, R2 à R3, puis la preuve (même composition chimique, minéraux différents, donc métamorphisme). Deux cartes en trop |
| 29 | `bac25-type` Q | Question 2 (1,5 pt). De R1 à R3, 310 à 660 °C, et 0,2 à 0,26 GPa | ✓ T monte seule : thermique, ou de contact · ✗ T et P montent : thermodynamique (PRC) · ✗ P monte seule : dynamique (CHA) |
| 30 | `bac25-histoire` M (`lignes`) | Question 3 (2 pts), documents 5 et 6 | Collision et épaississement ; enfouissement ; fusion partielle ; une partie du magma monte ; il refroidit lentement ; il chauffe l'encaissant : R1, R2, R3 |
| 31 | `bac19-indices` M, choisir trois lignes | 2019 R, exercice 4, question 1 (0,75 pt) : carte et migmatite du Massif armoricain | ✓ granitoïdes liés aux roches métamorphiques · ✓ roches métamorphiques sur une grande surface · ✓ migmatites · ✗ roches sédimentaires au centre · ✗ mer au nord (IND) |
| | **7. Le bilan** | | |
| 32 | `bilan` M (placer) | Une seule coupe : subduction à gauche, collision à droite. Placer six roches | Éclogite, andésite, granodiorite ; ophiolite, migmatite, cornéenne. Un retour par roche mal placée |
| 33 | `feuille` M, sur papier | Dessiner le schéma de synthèse du domaine | À comparer, puis à cocher : la plaque qui plonge ; l'eau et la fusion du manteau ; l'arc ; la suture ; un chevauchement ; le gneiss et la migmatite ; un granite et son auréole ; trois mots : dynamique, thermodynamique, thermique |
| 34 | `retour` Q | Un granite neuf : bord flou, gneiss et migmatites autour, pas d'auréole. « Il est né… » | ✓ sur place, d'une croûte qui a fondu · ✗ plus bas, d'un magma qui est monté (DEU) · ✗ en surface, d'une lave épaisse (GRV) |
| 35 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège, dans les trois leçons | |

Exemple commenté : 24 à 27 (2023 N PC). Complété par l'élève : 28 à 30 (2025 R PC), puis 31. Toutes les étapes sauf la dernière portent une action.

## 5. Conceptions → étapes (B5), avec l'indice du second essai

Source : bible Geo3, Geo4 et `content/svt/granitisation-deformation/items.yaml` ; « + » : ajoutée ici, **à valider par un enseignant**.

| | Conception | Étape qui la réfute (aussi) | Indice |
|---|---|---|---|
| SOL | métamorphisme = fusion | **`sav-solide`** (25) | A-t-elle passé la courbe de fusion ? |
| GRV | le granite est volcanique, ou sédimentaire | **`sav-grenue`** (4, 18, 22, 26, 34) | Des cristaux de cette taille demandent quoi ? |
| FOL + | schistosité et foliation échangées, ou données aux roches magmatiques | **`foliation`** | Des feuillets, ou des lits de deux couleurs ? |
| AGE | plus transformé, donc plus vieux | **`zones`** (19, 20) | Une roche jeune peut-elle descendre très bas ? |
| TRA | un minéral se change directement en un autre | **`expliquer`** (8, 9, 25) | Écris « disparition » et « apparition », puis nomme les domaines |
| CHA | à même profondeur, même température partout | **`geothermes`** (12, 13, 29) | Repense à la plaque de la leçon 2 |
| TPS | la roche fond parce qu'elle est enfouie depuis longtemps | **`temps-pari`** (18) | De quel côté de la courbe est le point ? |
| TOT | la roche fond d'un seul coup | **`franchir`** | Tous ses minéraux fondent-ils à la même température ? |
| PRC | le métamorphisme de contact vient de la pression | **`contact`** (20, 29) | On marche à la même profondeur |
| DEU | tous les granites ont la même origine | `enigme`, tranchée en **`deux-granites`** (22, 34) | Regarde le bord, puis les voisines |
| IND | un fait de la carte qui ne prouve rien | **`bac19-indices`** | Ce fait serait-il différent sans métamorphisme ? |

## 6. Au bac

| Sujet | Rôle | État |
|---|---|---|
| 2023 N PC, ex. 4, questions 2 à 5 (`bk-2023-n-x4-pc`) | exemple commenté, 24 à 27 | transcrit, relu |
| 2025 R PC, ex. 4, entier (5 pts) | complété par l'élève, 28 à 30 | **lu sur l'image du sujet et du corrigé, non transcrit** ; sans lui, aucun exercice transcrit ne porte sur le granite intrusif |
| 2019 R SVT, ex. 4, question 1 | 31 | **idem** |
| 2018 N SVT, ex. 4, entier (3 pts), massif de l'Agly | gabarits 2 et 4 ; sujet blanc | **idem** |
| Parties I : 2016 N, 2022 R, 2023 R, 2025 N | 1, 6, 12, 16, 17, 21, 23 et gabarit 8 | transcrits, relus |

**Condition avant d'écrire** : transcrire 2025 R PC, 2019 R et 2018 N (sujets et corrigés : `course-399` et `course-398` d'AlloSchool, voir `docs/sujets/svt/epreuves-disponibles.md`), avec un second lecteur. **Repli si ce n'est pas fait** : 28 à 30 passent à
2023 N PC, question 2 (R3 à R4) et question 3 (seconde moitié), laissées à l'élève ; 31 devient un item de 2016 N.

**2023 N PC, question 3** : « **3. En exploitant** les données des documents 3 et 4, **expliquer** les changements observés dans la composition minéralogique en passant de la roche R1 à R2 et de R3 à R4. **(1.5 pt)** ». Corrigé, R1 à R2 : « augmentation de la
température et de la pression → passage du domaine de stabilité de la chlorite vers le domaine de stabilité de la biotite et de la muscovite → disparition de la chlorite et apparition de la biotite et de la muscovite. **(0.75)** ».
Question 4 : « **4. En se basant** sur le document 4, sur vos connaissances et sachant que la migmatite provient du gneiss, **expliquer** le mode de formation de la migmatite. **(1pt)** ».

**2025 R PC, relevé à l'œil, à confirmer par la transcription.** Tableau : R1 schiste de Steige (quartz, minéraux argileux, muscovite) ; R2 schiste tacheté (quartz, biotite, muscovite, cordiérite, andalousite) ; R3 cornéenne à sillimanite (quartz, biotite,
sillimanite). Corrigé : R1 0,2 GPa et 310 °C ; R2 0,25 GPa et 540 °C ; R3 0,26 GPa et 660 °C ; « métamorphisme thermique ou métamorphisme de contact ».

**2018 N, relevé à l'œil.** Le document 3 donne les trois noms : « Métamorphisme dynamique », « Métamorphisme thermodynamique », « Métamorphisme thermique ». Corrigé 3-b : « Thermodynamique ». Il tranche la question laissée ouverte par la bible.

**La méthode, dite à l'écran.** Trois verbes, trois gestes : *déterminer les changements* (disparition, apparition) ; *expliquer* (P et T, domaines, puis conséquence) ; *justifier* (projeter les points, nommer la bande, conclure).

## 7. Exercices générés (`exercices/geologie-granites.js`)

| Gabarit | Niv. | Capacité (SVT) | Tirage, demande | Leurres |
|---|---|---|---|---|
| G1 `serie-structure` | 1 | 6.3.1 | Une roche décrite par sa structure et ses minéraux : nom, rang dans la série, structure | FOL ; GRV ; rang voisin |
| G2 `changements` | 2 | 6.3.1, 6.3.2 | Tableau + et − de quatre roches tirées, points sur le diagramme : disparitions, apparitions, puis la copie qui explique (formes 2018 N, 2023 N PC) | TRA ; description donnée pour explication ; sens inversé |
| G3 `alumine` | 1 | 6.3.2 | Un point (T, P) loin des frontières : minéral stable, et ce qui se passe si P ou T change | mauvais axe ; minéral voisin |
| G4 `type-metamorphisme` | 2 | 6.3.3, 6.3.4 | Trois points alignés dans une des trois bandes, pression vers le bas ou **vers le haut** (2018 N) : valeurs extrêmes, type, contexte | CHA ; PRC ; axe de pression lu à l'envers |
| G5 `fusion` | 2 | 6.4.2 | Un trajet et la courbe de fusion : à quelle température, fond-il, que donne-t-il ? | TPS ; TOT ; fusion annoncée avant la courbe |
| G6 `quel-granite` | 2 | 6.4.1, 6.4.3, 6.4.4 | Une carte tirée (bord, voisines, étendue) : type de granite, deux arguments | DEU ; argument commun aux deux |
| G7 `aureole` | 2 | 6.4.3, 6.4.4 | Trois roches et leurs distances au granite : ordre, minéraux, cause, type (forme 2025 R PC) | PRC ; AGE ; auréole dite « régionale » (2016 N, III-a) |
| G8 `partie-un` | 1 | 6.3, 6.4, 6.5 | Items officiels des trois leçons, mot pour mot : deux QCM, deux vrai/faux, un appariement (2022 R, III) | ceux des sujets |

Rejets : un point à moins de 25 °C ou de 0,04 GPa d'une frontière ; une association impossible avec le domaine tiré. La réponse vient de `domaineDe`, jamais d'une table écrite à la main.

## 8. Faits, sources, simplifications

| Fait | Étape | Source |
|---|---|---|
| Barrow, 1893 : zones à staurotide, disthène, sillimanite, dans les Highlands ; Tilley, 1925, ajoute chlorite, biotite, grenat | 7 | [V : [Smith College](https://www.science.smith.edu/~jbrady/petrology/metrocks-topics/zones/mineralogy-page02.php)]. Ne pas lui attribuer les six zones |
| Hutton, 1785, Glen Tilt : veines dans les schistes, granite « once been molten », contre l'origine aqueuse | 19 | [V : [Geological Society](https://www.geolsoc.org.uk/GeositesGlenTilt) ; [Kerr, 2020](https://erudit.org/fr/revues/geocan/2020-v47-n1-2-geocan05444/1070938ar)] |
| Point triple de Al₂SiO₅ : 545 °C et 0,46 GPa (Pattison, 1992) | 9 | [S : [Smith College](https://www.science.smith.edu/~jbrady/petrology/metrocks-diagrams/Al2SiO5.php)]. D'autres auteurs donnent d'autres valeurs ; celui des sujets 2018 N et 2025 R PC est à peu près au même endroit |
| Solidus du granite saturé en eau : environ 680 °C à 0,2 GPa, 620 °C à 1 GPa | 15 | [S : [Melting of Granite with Excess Water](https://authors.library.caltech.edu/records/z12za-fqg16), extrait]. Compatible avec R5 à 700 °C |
| 300 °C à 30 km dans la plaque | 11 | sujet 2017 N, document 3 : R2 vers 310 °C et 0,9 GPa |
| Andlau : schistes de Steige, schistes tachetés, cornéennes ; Rosenbusch les décrit dès 1877 | 20, 28 | [S : [ENS Lyon, vallée d'Andlau](https://eduterre.ens-lyon.fr/ressources_gge/Vosges/aideandlau/andlau.doc/at_download/file), extrait] |
| Zaër (Maroc central) : granite intrusif, métamorphisme de contact, schistes à andalousite | 22 | [S : [IRD, extraits](https://horizon.documentation.ird.fr/exl-doc/pleins_textes/pleins_textes_5/b_fdi_20-21/26607.pdf) ; [thèse, INPL 1996](https://hal.univ-lorraine.fr/tel-01776330v1/file/INPL_T_1996_BOUSHABA_A.pdf)] ; **à rouvrir en entier avant d'écrire l'étape**. Massif ancien (hercynien) : ne pas dire « chaîne récente » |

**Histoire : deux places**, Barrow (7) et Hutton (19). Rosenbusch : une ligne en fiche, facultative.

**Simplifications dites à l'écran**
- « Le gneiss vient d'une argile » : beaucoup, pas tous. Un granite enfoui donne aussi un gneiss. L'appariement 2023 R (« issue des roches argileuses ») prend le premier cas.
- « Sur place » : le granite d'anatexie bouge un peu. L'opposition est celle du programme ; dans la nature, un granite intrusif naît lui aussi d'une fusion, plus bas. Le sujet 2025 R PC le montre (étape 30) : le dire là.
- « Métamorphisme thermodynamique = collision » : c'est l'usage du bac (2018 N, 2023 R PC, 2025 R PC). La plupart des livres disent « métamorphisme régional ».
- La migmatite apparaît « au-delà de 25 km » dans l'ancienne leçon : **non repris**. La migmatite de l'Arize est à 0,5 GPa, une quinzaine de kilomètres.
- L'Arize et l'Agly : le sujet les range dans une chaîne récente, les Pyrénées. Leur métamorphisme est bien plus ancien, hercynien [S : [travaux sur l'Arize et l'Agly](https://pepite-depot.univ-lille.fr/LIBRE/Th_Num/1989/50376-1989-313-1.pdf), extraits ; pas de date trouvée pour l'Arize].
  Une note sous l'étape 27 ; la réponse du corrigé reste la réponse.

**Lectures où le corrigé et la figure divergent** : 2018 N, corrigé 3-a, pression maximale 0,5 GPa, puis « 0.45 Gpa » dans la justification : accepter les deux, la marge du corrigé est de ± 0,05 GPa.

**Écarté** : un granite marocain présenté comme granite d'anatexie, faute de source ; toute durée de refroidissement chiffrée.

**Glossaire** : `schiste`, `micaschiste`, `gneiss`, `schistosite`, `foliation`, `andalousite`, `disthene`, `sillimanite`, `metamorphisme-thermodynamique`, `metamorphisme-thermique`, `migmatite` (corrigé 2023 R), `anatexie`, `granite-anatexie`,
`granite-intrusif`, `aureole`, `corneenne`, `encaissant`, `grenue`.

**Points ouverts** : les pages citées au §8 ont été lues par extraits de recherche, pas ouvertes en entier ; les trois transcriptions ci-dessus ; les conceptions « + » ; un exemple marocain de migmatite, à demander à un enseignant de géologie.
