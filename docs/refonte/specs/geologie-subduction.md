# Spec v3 : la plaque qui plonge (`svt/geologie`, leçon 2 sur 3)

> Plan d'auteur pour `/pilote/geologie-subduction` (fichiers `geologie-subduction-*.js`), pour **SVT et Sciences Physiques**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible Geo1 et Geo3. Leçon minée, non portée : `content/svt/chaines-de-montagnes/` (R1, R5).
> Avant : [`geologie-chaines`](geologie-chaines.md), **prérequis strict** ; le découpage du domaine et sa raison y sont au §0. Après : [`geologie-granites`](geologie-granites.md).
>
> **34 étapes**, rappel à l'étape 15 (44 %), 8 gabarits. **Aucune scène d'un type nouveau** (§3). État : plan, rien n'est construit.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| SVT / PC | Libellé | Étapes |
|---|---|---|
| `6.3.1` / `4.3.1` | « Déterminer les caractéristiques minéralogiques et structurales des roches métamorphiques dans les zones de subduction et dans les zones de collision à partir de l'étude d'échantillons de roches et de lames minces, et de l'analyse de données (tableaux de composition minéralogique et chimique) ; » | 9, 10, 28, 30 (côté subduction) |
| `6.3.2` / `4.3.2` | « Déterminer les domaines de stabilité des minéraux index / indicateurs constituant les roches métamorphiques et les domaines du métamorphisme en utilisant le diagramme pression - température des roches; » | 7, 8, 11, 15 |
| `6.3.3` / `4.3.3` | « Etablir la relation entre les minéraux index / indicateurs, la série métamorphique et le type de métamorphisme dominant dans les chaines de subduction et dans les chaines de collision ; » | 11, 13, 29 |
| `6.3.4` / `4.3.4` | « Distinguer/reconnaitre le métamorphisme dynamique et le métamorphisme thermodynamique; » | 13, 29 ; la comparaison finit en leçon 3 |
| `6.3.5` / `4.3.5` | « Représenter graphiquement les étapes du métamorphisme en utilisant le diagramme de variation des conditions de pression et de température ; » | 12, 29 |
| `6.3.6` / `4.3.6` | « Déduire, à partir de l'étude de cartes et de coupes géologiques, les caractéristiques minéralogiques et structurales des roches métamorphiques dans les zones de subduction et dans les zones de collision en relation avec la tectonique des plaques. » | 6, 15, 31 |
| `6.1.1`, `6.1.2` / `4.1.1`, `4.1.2` | caractéristiques « structurales et pétrographiques » des chaînes de subduction, relation avec la dynamique des plaques (libellés entiers : leçon 1) | 1, 2, 16 à 22, 24 à 27, 32 |
| `6.5.1` / `4.5.1` | « Réaliser une synthèse de données en établissant la relation entre les différents phénomènes géologiques étudiés et la tectonique des plaques ; » | 20, 31 |

**À savoir** : aucune capacité ne nomme la fusion de la péridotite ni l'andésite. Elles entrent par la connaissance « Les caractéristiques structurales et pétrographiques des chaines de subduction, des chaines d'obduction et des chaines de
collision ; ». Les sujets, eux, y reviennent sans cesse : 2017 N et 2022 N en font un exercice entier.

### 1.2 Dedans parce que des sujets lus l'exigent
Anomalies thermiques (2019 N, II-4 ; 2022 N), faciès schiste vert, schiste bleu, éclogite, amphibolite (2023 R PC ; 2016 R), structure microlitique et grenue, andésite, granodiorite (2016 N à 2025 N), prisme d'accrétion (2022 R, I),
plan de Bénioff (2019 N), minéral index (« Les minéraux index » : 2023 N PC, et le cadre).

### 1.3 Dehors
- Le côté chaud du diagramme (sillimanite, solidus du granite) : leçon 3. Une flèche grisée l'annonce, sans nom.
- Séries magmatiques, cristallisation fractionnée : une phrase de prudence (§8), pas une question.
- Lecture d'une vraie lame mince : le kit interdit la photo. Une lame devient un tableau « minéraux présents ».

### 1.4 Ce que l'élève sait déjà
Subduction, obduction, collision, suture, ophiolite (leçon 1) ; gabbro, basalte, péridotite par leur place dans la pile.

## 2. L'énigme et la chaîne des idées

**L'énigme (`enigme`).** Une plaque s'enfonce. Au-dessus d'elle, des volcans, alignés, à l'aplomb de l'endroit où elle atteint une centaine de kilomètres de profondeur. **Qu'est-ce qui fond ?** Réponse à l'étape 20, reprise au bac à l'étape 26.

**Le fil : « la plaque ne fond pas. Elle s'essore, et c'est le manteau d'au-dessus qui fond. »** (Phrase gardée pour l'étape 20 : jamais avant.)

1. Une plaque plonge : fosse, prisme, séismes sur un plan oblique → 2. on lit la température sous terre avec des isothermes → 3. la plaque est froide pour sa profondeur → 4. la pression monte vite, la température peu : ses minéraux
changent, sans fondre → 5. chaque association a son domaine, donc un minéral raconte une profondeur → 6. ces réactions rejettent de l'eau → **pause, rappel** → 7. l'eau abaisse le point de fusion du manteau → 8. le manteau du dessus fond en
partie → 9. le magma monte : andésite en surface, granodiorite en profondeur → 10. le bac.

**Titre à l'écran** : « Ce qui fond sous les volcans » (ne rien y dire du froid : c'est le pari de l'étape 5). **Titre au catalogue** : « Subduction, métamorphisme et magma ».
**Pourquoi cette leçon** : 1. deux exercices entiers du bac sont construits sur cette histoire · 2. le diagramme pression-température se lit toujours pareil · 3. une même phrase, bien écrite, vaut le point « relation » dans plusieurs sujets ·
4. elle permet de vérifier l'énigme du Chenaillet.
**`BEATS`** : Ce qu'il faut savoir · L'énigme · La température sous terre · Changer sans fondre · Ce qui fond · Du magma à la roche · Au bac · Le retour.

**Valeurs de la leçon** (modèle, `outils`) : points à (300 °C ; 1,0 GPa), (250 °C ; 0,8 GPa) ; 90 et 100 km. Celles des sujets n'apparaissent pas avant l'étape 24.

## 3. La figure-clé : deux dessins de la même plaque

À gauche de la pensée, **la coupe** ; à droite, **le diagramme pression-température**. Le même point rouge vit dans les deux.

**`profondeur`** est une copie de `courbe` (`climat-scenes-c.js`). Son jeu `gel` dessine déjà ce qu'il faut : la température en haut, vers la droite, la profondeur **vers le bas**, deux courbes et des bandes nommées. On ajoute cinq jeux.
Les frontières de domaines et les solidus se tracent avec `ligne()`, les points avec un cercle ; les domaines n'ont pas besoin d'être coloriés. **`plongee`** est une copie de `chaine` (`climat-scenes-b.js`), avec un paramètre `s` continu (le chemin parcouru
par la roche), comme `nut` dans `eaux-scenes-b.js`.

| # | Étape | Scène, jeu | Le changement (un seul) |
|---|---|---|---|
| 1 | `isotherme` | `plongee`, `coupe` | trois isothermes apparaissent, loin de la plaque |
| 2 | `froide` | la même ; `reveal` | les isothermes plongent avec la plaque |
| 3 | `pression` | `profondeur`, `axes` | la profondeur et la pression, côte à côte |
| 4 | `diagramme` | `axes` | un point, ses deux repères |
| 5 | `domaine` | `facies` | les frontières et les associations de minéraux |
| 6 | `trajet` | `facies`, curseur `s` | le point descend, dans la coupe puis dans le diagramme |
| 7 | `dynamique` | `facies` | la flèche du trajet reste |
| 8 | `rappel` | `facies`, muet | un point seul |
| 9 | `solidus` | `fusion` | une première frontière, le solidus sec |
| 10 | `eau-pari` | `fusion` ; `reveal` | la frontière se déplace vers le froid |
| 11 | `geotherme` | `fusion` | la courbe de la température sous terre |
| 12 | `chaine-idees` | `plongee` | l'eau monte, la poche apparaît, le conduit s'ouvre (`n` de 0 à 6) |

**Paris de la figure** : 2 et 10. Autres paris : `enigme`, `gabbro-pari`.

| Scène | Copiée de | Sert à |
|---|---|---|
| `plongee` | `chaine`, `climat-scenes-b.js` | la coupe, les isothermes, la chaîne `n`, le Chenaillet et ses voisins |
| `profondeur` | `courbe`, jeu `gel`, `climat-scenes-c.js` | jeux `axes`, `facies`, `fusion`, `bac17a`, `bac17b`, `bac26`, `bac22` |
| `mineraux` | `table`, `climat-scenes-c.js` (`hr`, `hl`) | + et − ; tient lieu de lames minces |
| `schema` | `schema`, `dechets-scenes-b.js` (blocs et liaisons) | les deux réactions : roche, puis « eau » qui part |
| `copie`, `end` | `bac`, `end`, `climat-scenes-c.js` | réponses rédigées, tris, bilan |

**Repli.** Coupe et diagramme ne tiennent pas ensemble à 390 px : **deux étapes à la suite**, jamais deux vignettes ; le point garde sa couleur et son nom. Si les frontières de `facies` se croisent trop près : garder trois domaines (schiste vert, schiste bleu, éclogite).

**Règles de la figure.** Pression et profondeur toujours vers le bas, température toujours en haut : c'est la forme des sujets. Un sujet en fait exception (2018 N, document 3, pression vers le haut) : la leçon 3 le dit. Une lecture se fait toujours avec les deux repères
en pointillé. Le mot « froid » n'est écrit sur aucune figure avant l'étape 5.

**`outils`** : `DOMAINES` (tracés du sujet 2017 R, document 3, repris presque à l'identique en 2023 N et en 2016 R : A 270 à 460 °C, moins de 0,8 GPa ; B 60 à 450 °C, 0,45 à 1 GPa ; C 90 à 380 °C, 0,6 à 1,5 GPa ; D 220 à 515 °C, 0,85 à 1,95 GPa),
`SOLIDUS` (relevés de 2017 N et 2022 N), `pression(km)` = 0,031 × km (graduations de 2022 N : 2,5 GPa pour 80 km), `domaineDe(T, P)`, `trajet(s)`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **M** manipulation. ✓ juste ; ✗ leurre (→ §5) ; ◦ option juste d'un pari, `vrai: true`, non marquée avant le choix.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-plonge` M (relier) | Le schéma muet de 2016 N, IV (1 pt), quatre repères | 1 lithosphère continentale, 2 lithosphère océanique, 3 fosse océanique, 4 volcanisme andésitique. Après : le prisme d'accrétion, définition du corrigé 2022 R |
| 2 | `sav-foyers` Q | Une carte : la fosse, les volcans, et trois lignes de foyers sismiques, à 50, 100 et 200 km. « De la fosse vers les volcans, les foyers sont… » | ✓ de plus en plus profonds · ✗ de moins en moins profonds · ✗ tous à la même profondeur. Après : ils dessinent un plan oblique, le **plan de Bénioff** |
| | **1. L'énigme** | | |
| 3 | `enigme` P, `tranche: 'verdict'` | L'énigme du §2. « Ce qui fond, c'est… » | ✗ la croûte de la plaque qui plonge (PLA) · ◦ le manteau de la plaque du dessus · ✗ le manteau de la plaque qui plonge (PLA). « Pari noté. » |
| | **2. La température sous terre** | | |
| 4 | `isotherme` Q | Un isotherme joint les points de même température. Un point est posé sur l'isotherme 600, à la hauteur de 90 km. « On lit… » | ✓ 90 km et 600 °C · ✗ 600 km et 90 °C (AXE) · ✗ 90 km et 1 000 °C (isotherme voisin) |
| 5 | `froide` P | À 100 km de profondeur, à l'écart, il fait 1 000 °C dans ce modèle. Dans la plaque qui plonge, à 100 km aussi, il fait… | ✗ la même température (CHA) · ◦ bien plus froid · ✗ bien plus chaud, elle frotte (CHA). Après : elle descend plus vite qu'elle ne se réchauffe |
| 6 | `anomalies` Q | « Les zones de subduction, sont caractérisées par des anomalies thermiques: » (2019 N, II-4, quatre options) | ✓ « négatives selon le plan de Bénioff et positives au niveau de l'arc volcanique. » ; les trois autres du sujet |
| | **3. Changer sans fondre** | | |
| 7 | `pression` Q | Une roche passe de 30 à 60 km de profondeur. « La pression qu'elle subit… » | ✓ double à peu près · ✗ ne change presque pas (PRE) · ✗ diminue, elle s'éloigne du sommet (PRE). Après : la pression vient du poids des roches du dessus |
| 8 | `diagramme` Q | Le diagramme : température en haut, pression vers le bas. Un point. « On lit… » | ✓ 300 °C et 1,0 GPa · ✗ 100 °C et 3,0 GPa (AXE) · ✗ 300 °C et 0,3 GPa (AXE). Après : **descendre dans la figure, c'est s'enfoncer** |
| 9 | `gabbro-pari` P | Un gabbro descend, sans fondre, de 10 à 60 km. On compare. « Au bout du chemin, il a… » | ✗ les mêmes minéraux, plus serrés (SOL) · ◦ d'autres minéraux, avec les mêmes atomes · ✗ d'autres minéraux, avec d'autres atomes (ATO). Après : **métamorphisme** : à l'état solide ; nuance : de l'eau entre ou sort |
| 10 | `mineraux` Q | Le tableau de trois roches de la leçon. « De la première à la deuxième… » | ✓ la chlorite et l'actinote disparaissent, le glaucophane apparaît · ✗ le glaucophane disparaît, la chlorite et l'actinote apparaissent · ✗ la chlorite et l'actinote augmentent, le glaucophane diminue (le tableau ne dit que + et −) |
| 11 | `domaine` Q | Les domaines de stabilité. « Le glaucophane renseigne sur la profondeur parce qu'il… » | ✗ est bleu, donc facile à repérer (COU) · ✓ n'est stable qu'à certaines pressions · ✗ est présent dans toutes les roches. Après : **minéral index** ; faciès schiste vert, schiste bleu, éclogite |
| 12 | `trajet` M (curseur), Q | On fait descendre la roche. « Pendant la descente, ce qui change le plus, c'est… » | ✓ la pression · ✗ la température (CHA) · ✗ la composition chimique (ATO). Après : la flèche, à savoir dessiner |
| 13 | `dynamique` Q | « Le métamorphisme qui caractérise les zones de subduction résulte d'une: » (2016 N, I-2, quatre options) | ✓ « Haute pression et d'une basse température ; » ; les trois autres du sujet (CHA). Après : **métamorphisme dynamique**, le mot du programme marocain |
| 14 | `eau` Q | Deux réactions (2017 N, document 3b), le dernier terme caché. « Pour équilibrer, il manque un produit : » | ✗ H₂, un gaz · ✓ H₂O, de l'eau · ✗ SiO₂, du quartz. Après : la roche s'essore ; la chlorite et l'actinote contiennent de l'eau, le grenat et la jadéite n'en contiennent pas |
| 15 | `rappel` V, pause | Sans revenir en arrière. Une roche à glaucophane et plagioclase ; le diagramme, sans noms : 250 °C et 0,8 GPa. « Cette roche vient d'une plaque… » | ✓ qui s'est enfoncée · ✗ qui s'est écartée d'une dorsale · ✗ qui a chauffé sous un volcan (CHA). **15/34** |
| | **4. Ce qui fond** | | |
| 16 | `solidus` Q | De la péridotite sèche. À gauche de la courbe, tout est solide ; à droite, une partie est liquide. Un point à 1 000 °C et 100 km. « Elle est… » | ✓ entièrement solide · ✗ entièrement liquide · ✗ en partie liquide. Après : **solidus** ; 1 000 °C ne suffisent pas |
| 17 | `eau-pari` P | On ajoute de l'eau à cette péridotite, sans la chauffer. « Elle… » | ✗ refroidit et reste solide (EAU) · ◦ commence à fondre · ✗ ne change pas du tout (EAU). Après : le solidus se déplace vers le froid |
| 18 | `geotherme` Q | On ajoute la courbe de la température sous terre. « Sous les volcans, la péridotite peut fondre… » | ✓ entre deux profondeurs, si elle est hydratée · ✗ à toute profondeur, si elle est hydratée · ✗ entre deux profondeurs, même sèche (EAU). Après : il faut les **trois** : eau, température, profondeur |
| 19 | `partielle` Q | « Le magmatisme des zones de subduction a pour origine la fusion : » (2023 R, II-2, quatre options) | ✓ « partielle de la péridotite de la plaque chevauchante. » ; les trois autres du sujet (PLA, TOT) |
| 20 | `verdict` M (`lignes`, un intrus) | Ranger l'histoire entière | La plaque s'enfonce ; la pression change ses minéraux ; elle rejette de l'eau ; le manteau du dessus s'hydrate ; il fond en partie ; le magma monte. Intrus : la plaque fond en frottant (PLA). Après : la phrase du fil, et le verdict du pari |
| | **5. Du magma à la roche** | | |
| 21 | `deux-vitesses` Q | Un même magma. Une part sort et refroidit vite ; l'autre reste en profondeur. « À la surface, les cristaux sont surtout… » | ✓ trop petits pour l'œil · ✗ gros et tous visibles (GRE) · ✗ absents, tout est verre. Après : structure **microlitique** (andésite), **grenue** (granodiorite) |
| 22 | `quatre-roches` M (relier) | Andésite, granodiorite, basalte, gabbro | Deux questions par roche : grenue ou microlitique ? croûte océanique ou zone de subduction ? (2019 N, IV ; 2023 R, III) (GRE). Après : 2025 N, II-1 |
| | **6. Au bac** | | |
| 23 | `bac-indices` M, Q | 2022 N, question 1 (1 pt) : la coupe. Choisir **quatre** caractéristiques parmi six cartes | ✓ fosse, prisme d'accrétion, volcans, anomalies thermiques · ✗ suture ophiolitique · ✗ nappe de charriage. Après : les cinq du corrigé |
| 24 | `bac17-geste` modèle rédigé, Q | 2017 N, exercice 4, question 1. « Pour lire le point A, premier geste : » | ✓ repérer l'isotherme qui passe par lui · ✗ mesurer sa distance au volcan · ✗ chercher dans quelle hypothèse il est cité. Après : la lecture de A, B, C : ≈ 120, 140, 220 km ; 1000, 400, 800 °C |
| 25 | `bac17-bc` Q | Question 2-a. B tombe dans le domaine 4, C dans le domaine 1 : solide. « Donc… » | ✓ les hypothèses 2 et 3 sont rejetées · ✗ l'hypothèse 1 est rejetée · ✗ les hypothèses 2 et 3 restent possibles (VER). Après : la rédaction : domaine, état, verdict |
| 26 | `bac17-a` Q | Question 2-b. A est dans le domaine 2. « La condition à écrire : » | ✓ la présence d'eau · ✗ une température plus élevée (EAU) · ✗ une pression plus élevée |
| 27 | `bac17-eau` Q | Question 3 (0,75 pt). « L'eau vient… » | ✓ des réactions dans la croûte qui plonge · ✗ de la mer, par les fissures du volcan · ✗ du magma, quand il refroidit. Après : la réponse complète, avec P et T, puis les réactions ① et ②. Énoncé des trois hypothèses replié, mot pour mot |
| 28 | `bac26-mineraux` M (`lignes`), complété par l'élève | 2026 N, question 2 (0,75 pt), tableau tiré du document 2 | Trois lignes à bâtir : « disparition de… et apparition de… » (Gabbro à R₁, R₁ à R₂, R₂ à R₃) ; deux cartes en trop |
| 29 | `bac26-trajet` Q | Question 3 (0,75 pt). « De R₂ à R₃… » | ✓ P augmente beaucoup, T presque pas : dynamique · ✗ T augmente beaucoup, P presque pas : dynamique · ✗ P augmente beaucoup, T presque pas : thermique. Après : les valeurs du corrigé, et la note de lecture du §8 |
| 30 | `chenaillet` Q | 2023 R PC, question 3-a (1 pt). Le gabbro de la dorsale devient un métagabbro à hornblende. « Il a donc… » | ✓ refroidi et pris de l'eau · ✗ refroidi et perdu de l'eau · ✗ chauffé et pris de l'eau (CHA). Après : la rédaction en trois temps |
| 31 | `deux-hypotheses` Q | Question 4 (1,25 pt). Queyras et Viso ont du glaucophane ; le Chenaillet n'en a pas. « On retient… » | ✗ l'hypothèse 1 : il a plongé, puis il est remonté (VER) · ✓ l'hypothèse 2 : il n'a pas plongé, il a été obduit · ✗ les deux : ses voisins ont plongé, lui aussi (VER). Après : l'énigme de la leçon 1 est fermée |
| 32 | `bac22-conditions` M, complété par l'élève | 2022 N, questions 2 et 3 (1 + 1 pt). Pour chaque condition, la preuve sur la coupe | Eau : flèches H₂O de la croûte plongeante. Profondeur : poche entre 80 et 150 km. Température : isothermes 750 et 1000 °C. Une preuve en trop : la fosse (IND) |
| | **7. Le retour** | | |
| 33 | `retour` Q | Une chaîne de collision : l'océan est fermé depuis longtemps. « Les volcans se sont éteints parce que… » | ✓ plus aucune plaque ne rejette d'eau · ✗ la plaque plongée a fini de fondre (PLA) · ✗ la croûte épaissie s'est refroidie |
| 34 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège | |

Exemple commenté : 24 à 27 (2017 N). Complété par l'élève : 28 et 29 (2026 N), puis 32 (2022 N). Toutes les étapes sauf la dernière portent une action.

## 5. Conceptions → étapes (B5), avec l'indice du second essai

Source : bible Geo3 et `items.yaml` de `chaines-de-montagnes` ; « + » : ajoutée ici, **à valider par un enseignant**.

| | Conception | Étape qui la réfute (aussi) | Indice |
|---|---|---|---|
| PLA | la plaque qui plonge fond, par frottement ou chaleur | `enigme`, tranchée en **`verdict`** (19, 33) | À quelle température est-elle, à cette profondeur ? |
| CHA | plus profond, donc toujours plus chaud | **`froide`** (12, 13, 15, 30) | Suis l'isotherme quand il entre dans la plaque |
| PRE | la pression vient de l'altitude | **`pression`** | Qu'est-ce qui pèse sur la roche ? |
| AXE + | axes échangés, pression lue vers le haut | **`diagramme`** (4) | Température en haut, pression à gauche |
| SOL | métamorphisme = fusion, ou simple tassement | **`gabbro-pari`** | La roche est restée solide. Et ses minéraux ? |
| ATO + | les atomes changent | `gabbro-pari` (12) | D'où viendraient d'autres atomes ? |
| COU | minéral index = une affaire de couleur | **`domaine`** | Pourrait-on le trouver à n'importe quelle pression ? |
| EAU | l'eau refroidit la roche, ou n'y fait rien | **`eau-pari`** (18, 26) | Le sel fait fondre la glace sans la chauffer |
| TOT + | le manteau fond en entier | **`partielle`** | Entre solide et liquide, il y a un domaine |
| GRE | structure d'après la composition, pas d'après la vitesse | **`deux-vitesses`** (22) | Qui a eu le temps de grandir ? |
| VER | hypothèse non tranchée, ou retenue contre les données | **`bac17-bc`** (31) | Solide : le magma peut-il venir de là ? |
| IND | un indice sans rapport avec la condition demandée | **`bac22-conditions`** | Cette preuve montre-t-elle l'eau, la profondeur ou la température ? |

## 6. Au bac

| Sujet | Rôle | État |
|---|---|---|
| 2017 N, SVT, ex. 4, entier (`bk-2017-n-x4`) | exemple commenté, 24 à 27 ; réactions à l'étape 14 | transcrit, relu |
| 2026 N, SVT, ex. 4, questions 2 et 3 (`bk-2026-n-x4`) | complété par l'élève, 28 et 29 | transcrit, relu |
| 2022 N, SVT, ex. 4, entier (`bk-2022-n-x4`) | 23 et 32 | transcrit, relu |
| 2023 R PC, ex. 4, questions 3 et 4 (`bk-2023-r-x4-pc`) | 30 et 31 | transcrit, relu |
| 2017 R, SVT, ex. 4, question 3 (`bk-2017-r-x4`) | gabarit 2 | transcrit, relu |
| Parties I : 2016 N, 2019 N, 2022 R, 2023 R, 2025 N | 1, 6, 13, 19, 22 et gabarit 8 | transcrits, relus |
| PC 2022 N (ex. 3, 5 pts), SVT 2023 N, 2016 R, 2019 R et 2025 R (questions de P-T) | formes des gabarits 2, 3 et 5 | **lus sur l'image, corrigés compris, non transcrits** |

**2017 N, question 2-a**, mot pour mot : « **Déterminez** le domaine auquel appartient l'échantillon de la roche B et le domaine auquel appartient l'échantillon de la roche C puis **testez** la validité des deux hypothèses 2 et 3. **(0.75 pt)** ». Corrigé 2-b :
« **La condition essentielle** pour la fusion partielle de la péridotite est la présence de l'eau ». Question 3, corrigé : « l'eau nécessaire à la genèse des magmas provient des réactions minéralogiques 1 et 2 que subissent les minéraux des roches de la
croûte océanique subduite sous l'effet de l'augmentation de la pression et de la température ».

**2026 N, question 3** : « En vous basant sur le document 3, **décrivez** l'évolution de la température et de la pression lorsqu'on passe de R₁ à R₂, ensuite de R₂ à R₃, puis **déduisez** le type de métamorphisme responsable de la formation de ces roches. **(0.75 pt)** ».

**2022 N, question 2** : « En vous basant sur le document 2, **dégagez** les conditions nécessaires à la fusion partielle de la péridotite. **(1 pt)** ».

**La méthode, dite à l'écran.** Décrire un trajet : *de … à … , la pression passe de … à … (unité), la température de … à …* ; puis *donc*. Tester une hypothèse : *le point est dans le domaine …, la roche y est …, donc l'hypothèse est …*. Écrire le
verdict : il est noté.

## 7. Exercices générés (`exercices/geologie-subduction.js`)

| Gabarit | Niv. | Capacité (SVT) | Tirage, demande | Leurres |
|---|---|---|---|---|
| G1 `isothermes` | 1 | 6.1.1, 6.3.6 | Trois points sur une coupe à isothermes : profondeur, température ; anomalie positive ou négative | AXE ; isotherme voisin ; CHA |
| G2 `domaine-mineraux` | 1 | 6.3.2 | Une association tirée (domaines A à D) : domaine, intervalles de P et de T (formes 2017 R, 2023 N, 2016 R) | AXE ; domaine voisin ; un seul des deux intervalles |
| G3 `trajet` | 2 | 6.3.1, 6.3.5 | Trois roches, tableau + et −, trois points : disparitions, apparitions, évolution chiffrée de P et de T, type | sens inversé ; CHA ; « dynamique » pour un trajet chaud |
| G4 `tester-hypothese` | 2 | 6.1.2 | Trois points et trois hypothèses, diagramme des solidus ; la bonne hypothèse est tirée au sort, le résultat calculé | VER ; PLA ; état lu du mauvais côté de la courbe |
| G5 `eau-et-magma` | 3 | 6.3.1, 6.5.1 | La copie « relation entre les transformations de la plaque et le magma » à ranger, une ligne manquante à écrire (forme PC 2022 N, question 4) | PLA ; EAU ; maillon sauté |
| G6 `conditions` | 2 | 6.1.1, 6.1.2 | Solidus et géotherme tirés : intervalle de fusion possible, avec et sans eau (forme 2022 N) | EAU ; bornes prises sur le mauvais axe |
| G7 `retour-dorsale` | 3 | 6.3.2, 6.3.5 | Un gabbro qui refroidit ou un gabbro qui plonge, tiré : le trajet, l'eau prise ou rendue, la plaque a-t-elle plongé ? (forme 2023 R PC) | trajets échangés ; hydratation pour déshydratation |
| G8 `partie-un` | 1 | 6.1, 6.3 | Items officiels, mot pour mot : deux QCM, deux vrai/faux, un appariement de roches | ceux des sujets |

Rejets : un point à moins de 40 °C ou de 0,08 GPa d'une frontière ; deux hypothèses justes à la fois. Tolérance de lecture : ± 30 °C, ± 0,1 GPa, ± 10 km, et le corrigé montre la tolérance.

## 8. Faits, sources, simplifications

| Fait | Étape | Source |
|---|---|---|
| L'eau vient de la plaque, le manteau du dessus fond | 14 à 20 | corrigés 2017 N, 2022 N, PC 2022 N |
| Fusion entre 80 et 160 km | 18, 32 | corrigé 2022 N ; d'autres cours disent 100 à 150 ou 80 à 120 km [S] : la leçon dit « une centaine de kilomètres », les bornes restent celles du document |
| L'eau abaisse la température de fusion | 17 | sujets 2017 N, 2022 N (solidus ① et ②) |
| 2,5 GPa pour 80 km | 7 | graduations de 2022 N |
| Domaines A à D | 11, 15 | relevé de 2017 R (`docs/sujets/svt/epreuve-2017-rattrapage-filiere-svt.md`) |
| Chenaillet : obduit sans subduction ; Queyras : haute pression, basse température | 30, 31 | sujet et corrigé 2023 R PC ; [S : [BRGM, atlas pétrographique](https://geolfrance.brgm.fr/sites/default/files/upload/documents/atlas_petrographique_chenaillet_edition_3_finale.pdf), extraits] |
| Schistes bleus de la région de Bou Azzer (Anti-Atlas) : trace d'une subduction très ancienne | fiche, **enrichissement** | [S : [Hefferan et coll., 2002](https://instruct.uwo.ca/earth-sci/fieldlog/pan_african/maroc/boublueschist/heff2002.pdf), extrait]. Chaîne ancienne, hors des « chaînes récentes » du cadre : pas en question |

**Histoire : aucune place.** Le pari le plus fort ici est une expérience de laboratoire (le solidus avec et sans eau), pas un récit. Bénioff reste un nom dans une fiche [À VÉRIFIER : dates et rôle de Wadati].

**Simplifications dites à l'écran**
- « Le magma andésitique vient de la fusion partielle de la péridotite » est la phrase du bac. Le premier liquide est plutôt basaltique ; il se transforme en montant, puis donne l'andésite [S : cours de classes préparatoires, extraits ; à faire relire].
  Une note sous l'étape 21 : « au bac, écris la phrase du programme ».
- « Mêmes atomes » : à l'eau près. Le métagabbro du Chenaillet en prend, l'éclogite en perd.
- « Métamorphisme dynamique » veut dire ici haute pression et basse température. Ailleurs, l'expression peut désigner le broyage le long d'une faille. Le corrigé 2023 N ajoute « (Métamorphisme d'enfouissement) » ; 2016 R et 2019 R écrivent « dynamo-métamorphisme » : accepter les trois.
- Les isothermes et les tracés sont un modèle, et la figure le dit.

**Lectures où le corrigé et la figure divergent.** Montrer la valeur du corrigé et dire la marge :
2017 N : A ≈ 115 km, B ≈ 145, C ≈ 215 sur la figure, 120, 140 et 220 au corrigé · 2026 N : R₁ à 200-250 MPa et R₂ à 270 °C sur la figure, 350 MPa et 240 °C au corrigé (« Accepter une température constante » pour R₂ à R₃) ·
2022 N : 890 à 1 320 °C sur la figure, 800 à 1 250 °C au corrigé · 2017 R : question 3-b, 0,25 pt au sujet, 0,5 pt au corrigé.

**Défaut du sujet à contourner.** 2023 R PC, document 3 : le faciès éclogite y est noté « Pl + Jd + Gt », avec du plagioclase, et la lame de Viso aussi. Une éclogite n'en contient normalement plus, et la réaction ④ du même sujet le consomme. Suivre le
sujet dans son exercice ; dans la figure de la leçon, garder « grenat + jadéite » (2017 N, 2026 N).

**Glossaire** : `prisme-accretion`, `benioff`, `isotherme`, `anomalie-thermique`, `metamorphisme` (corrigé 2022 R), `metamorphisme-dynamique`, `mineral-index`, `facies`, `schiste-vert`, `schiste-bleu`, `eclogite`, `glaucophane`, `solidus`, `geotherme`,
`fusion-partielle`, `peridotite`, `andesite`, `granodiorite`, `microlitique`, `grenue`.

**Points ouverts** : les pages citées au §8 ont été lues par extraits de recherche, pas ouvertes en entier ; relire la note sur le magma basaltique avec un enseignant ; les conceptions « + » ; transcrire PC 2022 N, le sujet le plus complet sur cette leçon (il ferait le meilleur sujet blanc).
