# Spec v3 : la plaque qui plonge (`svt/geologie`, leçon 2 sur 3)

> Plan d'auteur pour `/pilote/geologie-subduction` (fichiers `geologie-subduction-*.js`), pour **SVT et Sciences Physiques**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible Geo1 et Geo3. Leçon minée, non portée : `content/svt/chaines-de-montagnes/` (R1, R5).
> Avant : [`geologie-chaines`](geologie-chaines.md), **prérequis strict** ; le découpage du domaine et sa raison y sont au §0. Après : [`geologie-granites`](geologie-granites.md).
>
> **31 étapes**, rappel à l'étape 16 (52 %), une réponse écrite à l'étape 29, 8 gabarits. **Aucune scène d'un type nouveau** (§3).
>
> Plan révisé le 26 décembre après deux critiques (pédagogie, fidélité au bac) et une seconde lecture des sujets sur les scans : ce qui a changé est au §9.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| SVT / PC | Libellé | Étapes |
|---|---|---|
| `6.3.1` / `4.3.1` | « Déterminer les caractéristiques minéralogiques et structurales des roches métamorphiques dans les zones de subduction et dans les zones de collision à partir de l'étude d'échantillons de roches et de lames minces, et de l'analyse de données (tableaux de composition minéralogique et chimique) ; » | 10, 11, 26, 28 (côté subduction) |
| `6.3.2` / `4.3.2` | « Déterminer les domaines de stabilité des minéraux index / indicateurs constituant les roches métamorphiques et les domaines du métamorphisme en utilisant le diagramme pression - température des roches; » | 8, 9, 12, 13, 16 |
| `6.3.3` / `4.3.3` | « Etablir la relation entre les minéraux index / indicateurs, la série métamorphique et le type de métamorphisme dominant dans les chaines de subduction et dans les chaines de collision ; » | 13, 14, 27 |
| `6.3.4` / `4.3.4` | « Distinguer/reconnaitre le métamorphisme dynamique et le métamorphisme thermodynamique; » | 14, 27 ; la comparaison finit en leçon 3 |
| `6.3.5` / `4.3.5` | « Représenter graphiquement les étapes du métamorphisme en utilisant le diagramme de variation des conditions de pression et de température ; » | 14, 27 |
| `6.3.6` / `4.3.6` | « Déduire, à partir de l'étude de cartes et de coupes géologiques, les caractéristiques minéralogiques et structurales des roches métamorphiques dans les zones de subduction et dans les zones de collision en relation avec la tectonique des plaques. » | 7, 25, 28 |
| `6.1.1`, `6.1.2` / `4.1.1`, `4.1.2` | caractéristiques « structurales et pétrographiques » des chaînes de subduction, relation avec la dynamique des plaques (libellés entiers : leçon 1) | 2, 4, 17 à 25, 29 |
| `6.5.1` / `4.5.1` | « Réaliser une synthèse de données en établissant la relation entre les différents phénomènes géologiques étudiés et la tectonique des plaques ; » | 21, 28 |

**À savoir** : aucune capacité ne nomme la fusion de la péridotite ni l'andésite. Elles entrent par la connaissance « Les caractéristiques structurales et pétrographiques des chaines de subduction, des chaines d'obduction et des chaines de
collision ; ». Les sujets, eux, y reviennent sans cesse : 2017 N et 2022 N en font un exercice entier.

### 1.2 Dedans parce que des sujets lus l'exigent
Anomalies thermiques (2019 N, II-4 ; 2022 N), faciès schiste vert, schiste bleu, éclogite (2023 R PC), la suite de ces trois faciès (« série métamorphique » du cadre), structure microlitique et grenue, andésite (2019 N, IV), granodiorite (2023 R, III),
prisme d'accrétion (2022 R, I), foyers sismiques et plan de Bénioff (2019 N, II-4 et III-b), minéral index (le cadre), le mégapascal (2026 N et 2023 R PC sont en MPa).

### 1.3 Dehors
- Le côté chaud du diagramme (sillimanite, solidus du granite), les faciès amphibolite et granulite : leçon 3 pour le premier, nulle part pour les seconds. La question 3-a de 2023 R PC, qui les demande, n'est donc pas posée.
- Séries magmatiques, cristallisation fractionnée : une phrase de prudence (§8), pas une question.
- Une photo de lame mince : le kit l'interdit. La lame est redessinée, avec ses étiquettes, et l'élève en tire lui-même les minéraux.

### 1.4 Ce que l'élève sait déjà
Subduction, obduction, collision, suture, ophiolite (leçon 1) ; gabbro, basalte, péridotite par leur place dans la pile.

## 2. L'énigme et la chaîne des idées

**L'énigme (`enigme`), première étape (B11).** Une plaque s'enfonce. Loin au-dessus d'elle, des volcans s'alignent, à l'aplomb de l'endroit où elle atteint une centaine de kilomètres de profondeur. **Qu'est-ce qui fond ?** Réponse à l'étape 21, reprise au bac à l'étape 24.

**Le fil : « la plaque ne fond pas. Elle s'essore, et c'est le manteau d'au-dessus qui fond. »** (Phrase gardée pour l'étape 21 : jamais avant. À l'étape 15, on écrit « l'eau quitte la roche ».)

1. Les séismes dessinent la plaque qui plonge → 2. des isothermes donnent la température sous terre → 3. la plaque est froide pour sa profondeur → 4. la pression monte vite, la température peu : ses minéraux changent, à l'état solide → 5. chaque association
a son domaine, donc un minéral raconte une profondeur → 6. ces réactions rejettent de l'eau → **pause, rappel** → 7. l'eau monte dans le manteau du dessus → 8. elle abaisse sa température de fusion → 9. il fond en partie → 10. le magma monte : andésite en
surface, granodiorite en profondeur → 11. le bac.

**Titre à l'écran** : « Ce qui fond sous les volcans ». **Titre au catalogue** : « Subduction, métamorphisme et magma ».
**Pourquoi cette leçon** : 1. deux exercices entiers du bac (2017 N et 2022 N) sont construits sur cette histoire · 2. lire une coupe à isothermes et un diagramme pression-température · 3. elle ferme l'énigme du Chenaillet, laissée ouverte par la leçon 1.
**`BEATS`** : L'énigme · Ce qu'il faut savoir · La température sous terre · Dans la plaque qui s'enfonce · Sous les volcans · Au bac · Le retour. (Aucun titre ne dit « sans fondre » ni « ce qui fond » : ils répondraient.)

**Valeurs de la leçon** (modèle, `outils`) : loin de la plaque, 500 °C à 40 km, 800 °C à 70 km, 1 000 °C à 100 km ; points à (300 °C ; 1,0 GPa) et (380 °C ; 1,5 GPa). Les nombres des sujets n'apparaissent pas avant l'étape 23.

## 3. Les figures

Toutes viennent de types existants. **`coupe`** (scène de la leçon 1, un lieu à la fois) : `plaque`, `foyers`, `iso`, `fusion`, `bac17`, `bac22`, `trois`, `ferme`. **`profondeur`** (copie de `courbe`, `climat-scenes-c.js`) : la température en haut, la
pression ou la profondeur vers le bas ; jeux `axes`, `facies`, `trajet`, `solidus`, `bac17f`, `bac26`. **`mineraux`** (copie de `table`) et ses jeux ; `lames` de 2026 N. **`end`** : le bilan.

| # | Étape | Scène, lieu ou jeu | Le changement (un seul) |
|---|---|---|---|
| 1 | `isotherme` | `coupe`, `iso` | trois isothermes, loin de la plaque ; la plaque est masquée |
| 2 | `froide` | la même ; `reveal` | les isothermes plongent avec la plaque |
| 3 | `diagramme` | `profondeur`, `axes` | un point ; ses repères arrivent avec la réponse |
| 4 | `domaine` | `facies` | les trois associations de minéraux |
| 5 | `dynamique` | `trajet`, curseur `s` | la roche descend ; à côté, la température d'une roche restée loin de la plaque |
| 6 | `rappel` | `facies`, muet | un point seul |
| 7 | `solidus` | `solidus` | une première courbe, la péridotite sèche |
| 8 | `eau-pari` | la même ; `reveal` | la courbe se déplace vers le froid |
| 9 | `geotherme` | la même | la courbe de la température du manteau, au-dessus de la plaque |
| 10 | `verdict` | `coupe`, `fusion` | l'eau monte, la poche apparaît, le conduit s'ouvre (`n` de 0 à 5) |

**Règles.** Pression et profondeur vers le bas, température en haut : c'est la forme des sujets. Une lecture se fait avec les deux repères en pointillé. Les trois domaines suivent le tracé de **2017 N, document 3a** (trois associations, celles de la leçon),
et non 2017 R, dont les quatre domaines ne portent pas ces trois noms. Aucune figure n'écrit « froid » avant l'étape 6.

**`outils`** : `DOMAINES` (2017 N, 3a), `SOLIDUS` (2022 N, document 2), `loin(km)`, `pression(km)` = 0,031 × km (2022 N : 2,5 GPa pour 80 km), `trajet(s)`, `domaineDe(T, P)`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **M** manipulation. ✓ juste ; ✗ leurre (→ §5) ; ◦ option juste d'un pari.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `enigme` P, `tranche: 'verdict'` | « Qu'est-ce qui fond ? » | ✗ la croûte de l'océan, dans la plaque (PLA) · ◦ le manteau, juste au-dessus de la plaque · ✗ la croûte du continent, sous les volcans |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-plonge` M (relier) | « Avant de répondre, un rappel. » Le schéma de 2016 N, IV (1 pt) | les quatre noms du corrigé. Après : plaque **chevauchante** et plaque **subduite** ; le prisme d'accrétion |
| 3 | `sav-peridotite` V | La roche du manteau | ✓ la péridotite · ✗ le gabbro · ✗ le basalte |
| | **2. La température sous terre** | | |
| 4 | `foyers` P | Une vue de dessus : la fosse, les volcans, des séismes. Plus on va vers le continent, plus les foyers sont… | ◦ profonds · ✗ proches de la surface · ✗ rares, à la même profondeur. Après : le **plan de Bénioff** |
| 5 | `isotherme` Q | Un point de la coupe | ✓ 70 km et 800 °C · ✗ 70 km et 1 000 °C · ✗ 40 km et 800 °C |
| 6 | `froide` P | À 100 km, loin de la plaque : 1 000 °C. Dans la plaque ? | ✗ autant (CHA) · ◦ bien plus froid · ✗ bien plus chaud (CHA) |
| 7 | `anomalies` Q | L'anomalie, définie ; 2019 N, II-4 | les quatre options du sujet |
| | **3. Dans la plaque qui s'enfonce** | | |
| 8 | `pression` Q | De 30 à 60 km de profondeur | ✓ elle double, à peu près · ✗ elle reste la même (PRE) · ✗ elle diminue de moitié (PRE). Après : 1 GPa = 1 000 MPa |
| 9 | `diagramme` Q | Un point du diagramme | ✓ 300 °C et 1,0 GPa · ✗ 200 °C et 1,0 GPa · ✗ 300 °C et 32 GPa (l'axe des kilomètres) (AXE) |
| 10 | `gabbro-pari` P | Un gabbro descend de 10 à 60 km | ✗ les mêmes, plus serrés (SOL) · ◦ d'autres minéraux, dans une roche solide · ✗ un liquide (SOL). Après : **métamorphisme** ; mêmes atomes, à l'eau près |
| 11 | `mineraux` Q | Trois roches, un tableau | ce qui disparaît, ce qui apparaît, de la première à la deuxième |
| 12 | `domaine` Q | Les trois domaines | « à partir de quelle pression, du glaucophane ? » ✓ 0,5 GPa · ✗ 1,4 GPa (le bas du domaine) · ✗ 25 GPa (AXE) |
| 13 | `index` Q | Trois roches trouvées en surface | laquelle dit le mieux jusqu'où elle est descendue ? ✓ celle à glaucophane · ✗ celle à pyroxène · ✗ la plus sombre (COU). Après : minéral index, les trois faciès, la série |
| 14 | `dynamique` M (curseur), Q | La descente, puis 2016 N, I-2 | les quatre options du sujet. Après : **métamorphisme dynamique** ; « basse » veut dire basse pour cette profondeur |
| 15 | `eau` Q | Des pastilles « contient de l'eau » ; l'eau de mer est entrée dans la roche au fond de l'océan | l'eau ✓ quitte la roche · ✗ entre dans le grenat · ✗ disparaît |
| 16 | `rappel` V, pause | (380 °C ; 1,5 GPa), sans noms. Que lui est-il arrivé ? | ✓ enfoncée, restée froide · ✗ enfoncée, très chauffée (CHA) · ✗ chauffée près de la surface |
| | **4. Sous les volcans** | | |
| 17 | `eau-monte` P | L'eau quitte la plaque | ◦ elle monte dans le manteau du dessus · ✗ elle descend dans la plaque · ✗ elle remonte le long de la plaque jusqu'à la mer |
| 18 | `solidus` Q | De la péridotite sèche, 100 km, 1 000 °C | ✓ toute solide · ✗ toute liquide (TOT) · ✗ en partie liquide |
| 19 | `eau-pari` P | On ajoute de l'eau, sans chauffer | ✗ elle durcit (EAU) · ◦ elle commence à fondre · ✗ rien ne change (EAU) |
| 20 | `geotherme` Q | La température du manteau au-dessus de la plaque, et deux solidus | quatre options, 2 × 2 : avec ou sans eau, à toute profondeur ou dans une zone (EAU) |
| 21 | `verdict` M (`chaine`, un intrus) | L'histoire entière | intrus : la plaque fond en frottant (PLA). Après : la phrase du fil, le verdict du pari, 2023 R, II-2 |
| 22 | `deux-vitesses` Q | Un même magma, deux chemins | ✓ trop petits pour l'œil · ✗ gros, tous visibles (GRE) · ✗ gros au centre… Après : microlitique (andésite), grenue (granodiorite) |
| | **5. Au bac** | | |
| 23 | `bac17-lire` Q | 2017 N, question 1. A est lu en modèle ; l'élève lit B | ✓ 140 km et 400 °C · ✗ 140 km et 800 °C · ✗ 120 km et 400 °C |
| 24 | `bac17-tester` M (phrase) | Question 2-a, avec la bonne figure à choisir | roche, domaine, état, verdict (VER). Après : C, puis A (2-b) et la condition |
| 25 | `bac17-eau` M (chaîne) | Question 3 | cause, réactions, eau |
| 26 | `bac26-mineraux` M (chaîne) | 2026 N, question 2, les quatre lames | trois passages |
| 27 | `bac26-trajet` M (chaîne) | Question 3, les deux passages | P monte, T baisse ; P monte beaucoup, T change à peine ; dynamique (CHA) |
| 28 | `deux-hypotheses` Q | 2023 R PC : les minéraux du Chenaillet, de Queyras et du Viso, les deux hypothèses du sujet | (VER) Après : le corrigé de 3-b et de 4 |
| 29 | `bac-redige` | **2022 N, question 3 (1 pt)**, avec le document 1 ; les conditions de la question 2 sont données | quatre lignes à 0,25 pt, celles du corrigé |
| | **6. Le retour** | | |
| 30 | `retour` Q | Un océan fermé depuis longtemps ; les volcans se sont éteints | ✓ plus aucune plaque n'apporte d'eau · ✗ la plaque plongée a fini de fondre (PLA) · ✗ la croûte épaissie s'est refroidie |
| 31 | `fin`, scène `end` | Le bilan | |

Exemple commenté : 23 et 24 (2017 N). Complétés par l'élève : 25 à 27. Rédigé : 29 (2022 N).

## 5. Conceptions → étapes (B5), avec l'indice du second essai

Source : bible Geo3 et `items.yaml` de `chaines-de-montagnes` ; « + » : ajoutée ici, **à valider par un enseignant**.

| | Conception | Étape qui la réfute (aussi) | Indice |
|---|---|---|---|
| PLA + | la plaque qui plonge fond, par frottement ou chaleur | `enigme`, tranchée en **`verdict`** (24, 30) | À quelle température est-elle, à cette profondeur ? |
| CHA | plus profond, donc toujours plus chaud | **`froide`** (14, 16, 27) | Suis l'isotherme quand il entre dans la plaque |
| PRE | la pression vient de l'altitude | **`pression`** | Qu'est-ce qui pèse sur la roche ? |
| AXE + | axes échangés, pression lue vers le haut | **`diagramme`** (12) | Température en haut, pression à gauche |
| SOL | métamorphisme = fusion, ou simple tassement | **`gabbro-pari`** | La roche est restée solide. Et ses minéraux ? |
| ATO + | les atomes changent | `gabbro-pari` (après) | D'où viendraient d'autres atomes ? |
| COU | minéral index = une affaire de couleur | **`index`** | Pourrait-on le trouver à n'importe quelle pression ? |
| EAU + | l'eau refroidit la roche, ou n'y fait rien | **`eau-pari`** (20, 24) | Le sel fait fondre la glace sans la chauffer |
| TOT + | le manteau fond en entier | **`solidus`** (21) | Entre solide et liquide, il y a un domaine |
| GRE + | structure d'après la composition, pas d'après la vitesse | **`deux-vitesses`**, G8 | Qui a eu le temps de grandir ? |
| VER + | hypothèse non tranchée, ou retenue contre les données | **`bac17-tester`** (28) | Solide : le magma peut-il venir de là ? |
| IND + | un indice sans rapport avec la condition demandée | **`bac-redige`**, G6 | Cette preuve montre-t-elle l'eau, la profondeur ou la température ? |

## 6. Au bac

| Sujet | Rôle | État |
|---|---|---|
| 2017 N, SVT, ex. 4 (`bk-2017-n-x4`) | 23 à 25 | transcrit, relu deux fois |
| 2026 N, SVT, ex. 4, questions 2 et 3 (`bk-2026-n-x4`) | 26 et 27 | transcrit, relu deux fois |
| 2023 R PC, ex. 4, questions 3-b et 4 (`bk-2023-r-x4-pc`) | 28 | transcrit, relu deux fois |
| **2022 N, SVT, ex. 4, question 3** (`bk-2022-n-x4`) | **réponse écrite**, 29 ; les questions 1 et 2 ne sont pas posées | transcrit, relu deux fois |
| Parties I : 2016 N, 2019 N, 2023 R | 2, 7, 14, 21 ; les autres items en G8 | transcrits, relus |
| PC 2022 N (ex. 3, 5 pts) | rien à l'écran : absent de la banque ; à transcrire, ce serait un beau sujet blanc | lu sur l'image |

Les énoncés et les corrigés cités sont ceux de `content/svt/chaines-de-montagnes/bank.yaml`, coquilles comprises.

**La méthode, dite à l'écran.** Décrire un trajet : *de … à … , la pression passe de … à … (unité), la température de … à …* ; puis *donc*. Tester une hypothèse : *le point est dans le domaine …, la roche y est …, donc l'hypothèse est …*. Écrire le
verdict : il est noté.

## 7. Exercices générés (`exercices/geologie-subduction.js`)

| Gabarit | Niv. | Capacité (SVT) | Tirage, demande | Leurres |
|---|---|---|---|---|
| G1 `isothermes` | 1 | 6.1.1, 6.3.6 | Un point sur une coupe à isothermes : profondeur, température, puis l'anomalie | AXE ; isotherme voisin ; CHA |
| G2 `domaine-mineraux` | 1 | 6.3.2 | Une association tirée : intervalles de P et de T de son domaine, en GPa ou en MPa | AXE ; domaine voisin |
| G3 `trajet` | 2 | 6.3.1, 6.3.5 | Trois roches, un tableau : ce qui disparaît, ce qui apparaît, l'évolution de P et de T | sens inversé ; CHA |
| G4 `tester-hypothese` | 2 | 6.1.2 | Un point et un solidus : l'état, puis le sort de l'hypothèse, calculés | VER ; PLA ; mauvais côté de la courbe |
| G5 `eau-et-magma` | 3 | 6.3.1, 6.5.1 | Une copie trouée ou fausse sur « des transformations de la plaque au magma » | PLA ; EAU ; maillon sauté |
| G6 `conditions` | 2 | 6.1.1, 6.1.2 | Un géotherme et deux solidus tirés : la zone de fusion, avec et sans eau | EAU ; bornes sur le mauvais axe |
| G7 `plonge-ou-non` | 3 | 6.3.3, 6.3.6 | Une ophiolite et ses minéraux : a-t-elle plongé ? | VER ; un minéral commun pris pour une preuve |
| G8 `partie-un` | 1 | 6.1, 6.3 | Items officiels, mot pour mot, absents de la leçon | ceux des sujets |

Rejets : un point trop près d'une frontière ou d'une courbe. Tolérance de lecture : ± 40 °C, ± 0,15 GPa, ± 10 km ; le corrigé la montre.

## 8. Faits, sources, simplifications

| Fait | Étape | Source |
|---|---|---|
| L'eau vient de la plaque, le manteau du dessus fond | 15 à 21 | corrigés 2017 N et 2022 N |
| Fusion entre 80 et 160 km | 20, 29 | corrigé 2022 N ; d'autres cours disent 100 à 150 ou 80 à 120 km [S] : la leçon dit « une centaine de kilomètres », les bornes restent celles du document |
| L'eau abaisse la température de fusion | 19 | sujets 2017 N (① hydratée, ② non hydratée) et 2022 N (**numéros inversés** : ① non hydratée) ; la leçon nomme les courbes, sans numéro |
| 2,5 GPa pour 80 km | 8 | graduations de 2022 N |
| Trois domaines de minéraux | 12, 16 | relevé de 2017 N, document 3a |
| Chenaillet : obduit sans subduction ; Queyras : haute pression, basse température | 28 | sujet et corrigé 2023 R PC ; [S : [BRGM, atlas pétrographique](https://geolfrance.brgm.fr/sites/default/files/upload/documents/atlas_petrographique_chenaillet_edition_3_finale.pdf), extraits] |
| Schistes bleus de la région de Bou Azzer (Anti-Atlas) : trace d'une subduction très ancienne | fiche, **enrichissement** | [S : [Hefferan et coll., 2002](https://instruct.uwo.ca/earth-sci/fieldlog/pan_african/maroc/boublueschist/heff2002.pdf), extrait]. Chaîne ancienne, hors des « chaînes récentes » du cadre : pas en question |

**Histoire : aucune place.** Le pari le plus fort ici est une expérience de laboratoire (le solidus avec et sans eau), pas un récit. Bénioff reste un nom dans une fiche, sans date ni récit : son rôle et celui de Wadati n'ont pas été vérifiés, donc rien n'en est dit.

**Simplifications dites à l'écran**
- « Le magma andésitique se forme suite à une fusion partielle d'une roche nommée : la péridotite » : c'est l'item II-4 de 2025 N. L'histoire réelle du magma pendant sa montée est plus longue ; une note le dit à l'étape 22, sans détail.
- « Mêmes atomes » : à l'eau près. Le métagabbro du Chenaillet en prend, l'éclogite en perd.
- « Métamorphisme dynamique » veut dire ici haute pression et basse température. 2017 R écrit « forte pression et moyenne température » : c'est le même métamorphisme.
- Les isothermes et les tracés sont un modèle, et la figure le dit.

**Lectures où le corrigé et la figure divergent.** Montrer la valeur du corrigé et dire la marge :
2017 N : A ≈ 115 km, B ≈ 145, C ≈ 215 sur la figure, 120, 140 et 220 au corrigé · 2026 N : R₁ à 200-250 MPa et R₂ à 270 °C sur la figure, 350 MPa et 240 °C au corrigé (« Accepter une température constante » pour R₂ à R₃) ·
2022 N : 890 à 1 320 °C sur la figure, 800 à 1 250 °C au corrigé · 2017 R : 0,85 à 1,95 GPa sur la figure, 0,8 à 1,8 GPa au corrigé.

**Défaut du sujet à contourner.** 2023 R PC, document 3 : le faciès éclogite y est noté « Pl + Jd + Gt », avec du plagioclase, et la lame de Viso aussi. Une éclogite n'en contient normalement plus, et la réaction ④ du même sujet le consomme. Suivre le
sujet dans son exercice ; dans la figure de la leçon, garder « grenat + jadéite » (2017 N, 2026 N).

**Glossaire** : `prisme-accretion`, `benioff`, `isotherme`, `anomalie-thermique`, `metamorphisme` (corrigé 2022 R), `metamorphisme-dynamique`, `mineral-index`, `facies`, `schiste-vert`, `schiste-bleu`, `eclogite`, `glaucophane`, `solidus`, `geotherme`,
`fusion-partielle`, `peridotite`, `andesite`, `granodiorite`, `microlitique`, `grenue`.

**Points ouverts** : les pages web citées au §8 ont été lues par extraits ; les conceptions « + » sont à valider par un enseignant ; transcrire PC 2022 N.

## 9. Révision du 26 décembre : ce que les deux critiques ont changé

- L'énigme passe devant le rappel (B11) ; la bonne option n'est plus la seule à dire « du dessus ».
- Une étape manquait : l'eau **monte** (`eau-monte`). Sans elle, l'élève devinait la phrase centrale.
- Une réponse écrite entre (2022 N, question 3). Les étapes qui la donnaient d'avance sortent (`bac-indices`, `bac22-conditions`).
- `chenaillet` sort : son énoncé contient la réponse, et ses deux faciès ne sont pas enseignés.
- `trajet` rejoint `dynamique` ; `partielle` rejoint `verdict` ; `quatre-roches` passe en G8 ; `bac17-a` passe dans `bac17-tester`.
- 2026 N se fait en entier : les lames, puis les deux passages, dont celui où la température **baisse**.
- Les domaines viennent de 2017 N ; les solidus n'ont plus de numéro ; les MPa sont enseignés ; la pression est une condition de fusion à part (2022 N).
- **Laissé** : la leçon 1 dit, dans le retour d'une mauvaise option, que la plaque est « de la roche froide et solide ». C'est vrai, et peu d'élèves le liront ; cela affaiblit un peu le pari `froide`. À décider avec la leçon 1.

**Pendant l'écriture et les relectures (science, exercices)**
- `rappel` : le point est à (380 °C ; 1,5 GPa), comparé aux 580 °C du manteau à l'écart. À (250 °C ; 0,8 GPa), l'écart était trop petit pour se lire.
- La poche de fusion est dessinée vers 95 km, dans la zone que donne `geotherme` (85 à 160 km), et la courbe rouge se nomme « dans le manteau » : à 100 km, juste sous les volcans, on est déjà sur la plaque froide.
- Les isothermes remontent sous l'arc, comme dans le document 1 de 2022 N : sans cela, la figure donnait raison au leurre de l'anomalie négative.
- Les minéraux changent dès 16 km dans le modèle : la plaque perd son eau tout au long de la descente.
- Limite gardée : loin de la plaque, le modèle (500 °C à 40 km) traverse les domaines du glaucophane et du grenat entre 16 et 44 km. La vraie croûte y est plus chaude. Le tracé en pointillé, qui le montrait, est ôté.

**Relecture au navigateur**
- `retour` montre d'abord l'océan qui se ferme et son volcan, puis les continents soudés : le texte parle de « ces volcans ».
- Dans une chaîne, un maillon en trop choisi trop tôt reçoit l'indice de l'étape en cours : son propre retour donnait la suite.
- `bac26-trajet` : un second nom de métamorphisme est proposé, l'élève choisit. `anomalies` et `eau-monte` ne soufflent plus leur réponse.
- Les chaînes, les noms du schéma et la descente finis survivent à un rechargement de la page.
