# Spec v3 : deux granites, deux histoires (`svt/geologie`, leçon 3 sur 3)

> Plan d'auteur pour `/pilote/geologie-granites` (fichiers `geologie-granites-*.js`), pour **SVT et Sciences Physiques**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible Geo3 et Geo4. Leçon minée, non portée : `content/svt/granitisation-deformation/`.
> Avant : [`geologie-chaines`](geologie-chaines.md) (le découpage du domaine y est au §0) et [`geologie-subduction`](geologie-subduction.md), **prérequis stricts**. Après : rien, c'est la dernière leçon de géologie.
>
> **37 étapes**, rappel à l'étape 14 (38 %), 9 gabarits. **Aucune scène d'un type nouveau** (§3).
>
> **Plan corrigé le 26 décembre 2026, avant d'écrire.** Ce qui a changé :
> - l'énigme ouvre la leçon, « Ce qu'il faut savoir » suit (règle B11) ;
> - les sujets 2025 R PC, 2018 N et 2019 R sont transcrits (`docs/sujets/_incoming/`) ; les valeurs « relevées à l'œil » sont remplacées par celles des transcriptions ;
> - la question 3 de 2025 R PC devient l'étape `bac-redige` : l'ancienne étape `bac25-histoire` en donnait la réponse, elle disparaît ;
> - une étape `trajet` (inventée) apprend à lire un trajet qui croise la courbe de fusion : sans elle, `bac-redige` demandait un geste jamais appris ;
> - la question 2 de 2025 R PC dit « déterminer les conditions » : l'élève **écrit les nombres** (`bac25-lire`) ;
> - `collision-type` pose l'item de 2025 N, au lieu de le citer après coup ; `foliation` définit les deux mots avant de les demander ;
> - les options reconnaissables à leur forme sont réécrites ; aucune ne dépasse les autres.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| SVT / PC | Libellé | Où |
|---|---|---|
| `6.3.1` / `4.3.1` | (libellé entier : leçon 2) roches métamorphiques, côté **collision** | `serie`, `foliation`, `lire-zones`, `bac23-tableau` ; G1, G2 |
| `6.3.2` / `4.3.2` | « Déterminer les domaines de stabilité des minéraux index / indicateurs constituant les roches métamorphiques et les domaines du métamorphisme en utilisant le diagramme pression - température des roches; » | `alumine`, `expliquer`, `bac25-lire` ; G3 |
| `6.3.3` / `4.3.3` | « Etablir la relation entre les minéraux index / indicateurs, la série métamorphique et le type de métamorphisme dominant dans les chaines de subduction et dans les chaines de collision ; » | `zones`, `geothermes`, `bac23-geotherme` ; G4 |
| `6.3.4` / `4.3.4` | « Distinguer/reconnaitre le métamorphisme dynamique et le métamorphisme thermodynamique; » | `trois-types`, `collision-type`, `rappel` ; G4 |
| `6.4.1` / `4.4.1` | « Déterminer les caractéristiques minéralogiques et structurales du granite d'anatexie et des roches métamorphiques avoisinantes en se basant sur l'étude d'échantillons de roches et de lames minces et sur l'analyse de données (tableaux de composition minéralogique et chimique) ; » | `migmatite`, `anatexie`, `deux-granites` ; G6 |
| `6.4.2` / `4.4.2` | « Utiliser le diagramme de variation des conditions de pression et de température pour déterminer l'origine du granite d'anatexie ; » | `temps-pari`, `franchir`, `trajet` ; G5 |
| `6.4.3` / `4.4.3` | la même phrase que 6.4.1, avec « du granite intrusif » | `aureole`, `contact`, `bac25-tableau` ; G6, G7 |
| `6.4.4` / `4.4.4` | « Analyser des cartes et des coupes géologiques montrant la relation entre granitisation et métamorphisme ; » | `hutton`, `zaer`, `bac19-indices` ; G6, G7 |
| `6.4.5` / `4.4.5` | « Exprimer graphiquement la relation entre granitisation et métamorphisme. » | `feuille` ; G9 |
| `6.5.1` / `4.5.1` | « Réaliser une synthèse de données en établissant la relation entre les différents phénomènes géologiques étudiés et la tectonique des plaques ; » | `bac-redige`, `bilan` ; G9 |
| `6.5.2` / `4.5.2` | « Réaliser un schéma de synthèse montrant la relation entre les différents phénomènes géologiques étudiés et la tectonique des plaques. » | `bilan`, `feuille` ; G9 |

`6.1.4`, `6.1.5` et `6.2.6` ne sont **pas** déclarées : aucun schéma de cette leçon ne les fait vraiment travailler.

Connaissance du cadre : « métamorphisme de contact », nommé avec le granite intrusif.

### 1.2 Dedans parce que des sujets lus l'exigent
Schistosité et foliation (2016 N, 2022 R), série argile, schiste, micaschiste, gneiss (2022 R, II-2), auréole (2016 N, 2022 R), migmatite (2016 N, 2023 R, 2025 N, 2023 N PC), métamorphisme **thermique**, troisième domaine des diagrammes (2018 N, 2025 R PC).

### 1.3 Dehors
- Faciès granulite et amphibolite de la croûte, isogrades : le mot « isograde » n'apparaît dans aucun sujet lu ; on dit « ligne d'apparition d'un minéral » (légende de 2018 N).
- Classification des granites (types I, S), datation radioactive : hors cadre.
- Trajet P-T-temps en trois phases : l'élève en lit un, inventé, à l'étape `trajet`, puis celui de 2025 R PC. Il n'en construit pas.
- Durée exacte de cristallisation d'un pluton : aucun chiffre à l'écran.

### 1.4 Ce que l'élève sait déjà
Lire un diagramme pression-température, un minéral index, un solidus ; structure grenue et microlitique (leçon 2) ; croûte épaissie, compression (leçon 1).

## 2. L'énigme et la chaîne des idées

**L'énigme (`enigme`).** Deux massifs de granite. Mêmes minéraux, mêmes gros cristaux. Le premier a un bord net, et les roches voisines sont durcies tout autour. Le second n'a pas de bord : on passe du gneiss au granite sans pouvoir dire où.
**D'où vient cette différence ?** Réponse à l'étape `deux-granites`.

**Le fil : « regarde le bord d'un granite : il dit d'où il vient. »** (Phrase gardée pour `deux-granites`.)

1. Une argile enfouie devient schiste, micaschiste, gneiss → 2. ses minéraux donnent P et T → 3. à profondeur égale, une croûte épaissie est bien plus chaude qu'une plaque qui plonge : trois types de métamorphisme → **pause, rappel** →
4. si la courbe de fusion est franchie, le gneiss fond en partie, sur place : migmatite, granite d'anatexie → 5. si le magma s'en va, il coupe des roches froides et les cuit : granite intrusif, auréole → 6. on compare les deux bords →
7. le bac → 8. toutes les roches du domaine sur une seule coupe.

**Titre à l'écran** : « Deux granites, deux histoires ». **Parties** : L'énigme · Ce qu'il faut savoir · Une argile qu'on enfouit · Lire P et T · Quand le gneiss fond · Un magma qui monte · Au bac : à toi · Le bilan.

## 3. La figure-clé : le bord du granite

Quatre scènes, des types des leçons 1 et 2 : **`coupe`** (un lieu à la fois : cartes, coupes, échantillons), **`profondeur`** (température en haut, pression vers le bas, un jeu à la fois), **`mineraux`** (tableaux + et −), **`end`**.

Mêmes motifs que dans les leçons 1 et 2 : croix pour le granite et la croûte continentale, aplat sombre pour les roches de l'océan, petits points pour le manteau. Une photo de roche ne se copie pas : un schéma, qui dit qu'il en est un.

**`outils`** : `ALUMINE` (point triple de 2025 R PC, document 3 : 548 °C et 0,48 GPa), `FUSION` (courbe 4 de 2023 N PC), `TYPES` (limites de 2025 R PC, document 4, simplifiées), `domaineDe`, `typeDe`, `fusionA`.

## 4. Les étapes

**P** pari ; **Q** question ; **C** chaîne ou geste ; ✓ juste.

| # | Clé, forme | Question | Juste ; leurres (→ §5) |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `enigme` P, `tranche: deux-granites` | Pourquoi leurs bords sont-ils si différents ? | l'un né sur place, l'autre venu d'ailleurs ; usés différemment (DEU) ; l'un sorti d'un volcan (GRV) |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-solide` Q | un gabbro devient éclogite : la roche était… | toute solide ; en partie liquide, toute liquide (SOL) |
| 3 | `sav-epais` Q | la base d'une croûte épaissie devient… | plus serrée et plus chaude ; deux mélanges |
| 4 | `sav-grenue` Q | gros cristaux : le magma a refroidi… | lentement, en profondeur ; vite en surface, vite sous la mer (GRV) |
| | **2. Une argile qu'on enfouit** | | |
| 5 | `serie` C | ranger quatre états d'une argile enfouie | intrus : une lave (GRV) |
| 6 | `foliation` Q, 2022 R II-1 | « Le Gneiss est une roche : » | les trois autres du sujet (FOL) |
| 7 | `zones` P, Barrow 1893 | pourquoi toujours le même ordre ? | conditions de plus en plus fortes ; âge (AGE) ; mers différentes |
| 8 | `lire-zones` Q | de la zone 2 à la zone 3 | disparaît, apparaît ; devient (TRA) ; échange |
| | **3. Lire P et T** | | |
| 9 | `alumine` Q | disthène plutôt qu'andalousite, à la même température | pression plus forte ; plus faible ; la même |
| 10 | `expliquer` Q | quelle copie explique ? | P et T, puis les domaines ; description seule ; se change en (TRA) |
| 11 | `geothermes` P | à 30 km dans une croûte épaissie | nettement plus chaud ; autant (CHA) ; plus froid |
| 12 | `trois-types` C (relier) | trois zones du diagramme, trois noms | dynamique, thermodynamique, thermique |
| 13 | `collision-type` Q, 2025 N II-2 | item officiel, quatre options | haute pression et haute température (CHA, PRC) |
| 14 | `rappel` Q, pause | 580 °C et 0,75 GPa : d'où vient ce gneiss ? | croûte épaissie ; plaque qui plonge (CHA) ; lave (GRV) |
| | **4. Quand le gneiss fond** | | |
| 15 | `temps-pari` P | un gneiss reste à 500 °C très longtemps | reste solide ; finit par fondre (TPS) ; redevient argile |
| 16 | `franchir` C (curseur), Q | il passe la courbe : son état | en partie liquide ; tout liquide (TOT) ; encore solide |
| 17 | `trajet` Q | une roche remonte et chauffe encore : où commence-t-elle à fondre ? | au point B, sur la courbe ; A, le plus profond ; C, près de la surface |
| 18 | `migmatite` Q, 2025 N II-3 | item officiel | « le gneiss et le granite. » |
| 19 | `anatexie` Q, 2016 N I-4 | item officiel | « Aboutit à la formation d'un magma granitique ; » |
| 20 | `maintenant` Q | la migmatite sous nos pieds | a fondu jadis, en profondeur ; fond encore (TPS) ; sous un volcan (GRV) |
| | **5. Un magma qui monte** | | |
| 21 | `hutton` P, 1785 | des veines de granite dans les schistes | plus jeune ; plus ancien (AGE) ; du même âge |
| 22 | `aureole` C (curseur), Q | en approchant, que deviennent les feuillets du schiste ? | ils se tachent, puis disparaissent ; restent les mêmes ; deviennent des lits (la cause se demande à l'étape suivante) |
| 23 | `contact` Q | ce qui a changé le long de la marche | la température ; la pression, les deux (PRC) |
| 24 | `zaer` Q, Maroc | ce granite est… | intrusif ; d'anatexie (DEU) ; volcanique (GRV) |
| 25 | `deux-granites` C (tri) | six cartes, deux granites | verdict de l'énigme ; 2025 N, I-a |
| | **6. Au bac** | | |
| 26 | `bac23-tableau` Q | 2023 N PC, question 2 : R3 à R4 | modèle : R1 à R2 est fait devant l'élève |
| 27 | `bac23-expliquer` C | question 3 : R3 à R4 | R1 à R2 est fait devant l'élève |
| 28 | `bac23-migmatite` C | question 4 | intrus : le magma sort en surface (GRV) |
| 29 | `bac23-geotherme` Q | question 5 : la phrase qui se sert bien du document 5 | projection dans le géotherme de collision |
| 30 | `bac25-tableau` C | 2025 R PC, question 1 | deux cartes en trop |
| 31 | `bac25-lire` C, **nombres écrits** | question 2 : P et T de R2 et R3 | marge du corrigé, 20 °C (le double) et 0,03 GPa (celle du corrigé : au-delà, le point change de zone) |
| 32 | `bac25-type` Q | question 2 : le type | thermique ; thermodynamique (PRC) ; dynamique (CHA) |
| 33 | `bac19-indices` C, trois indices | 2019 R, question 1 | deux faits qui ne prouvent rien (IND) |
| 34 | `bac-redige`, sur papier | 2025 R PC, question 3 (2 pts) | partage du corrigé : 4 × 0,5 |
| | **7. Le bilan** | | |
| 35 | `bilan` C (relier) | une coupe, six repères, six roches | |
| 36 | `feuille`, sur papier | le schéma de synthèse, à comparer et à cocher | |
| 37 | `fin` | | |

Exemple commenté : 26 à 29 (2023 N PC). Complété par l'élève : 30 à 33. Écrit seul : 34.

## 5. Conceptions → étapes (B5), avec l'indice du second essai

Source : bible Geo3, Geo4 et `content/svt/granitisation-deformation/items.yaml` ; « + » : ajoutée ici, **à valider par un enseignant**.

| | Conception | Étape qui la réfute (aussi) | Indice |
|---|---|---|---|
| SOL | métamorphisme = fusion | **`sav-solide`** | A-t-elle passé la courbe de fusion ? |
| GRV | le granite est volcanique, ou sédimentaire | **`sav-grenue`** (`maintenant`, `zaer`, `rappel`) | Des cristaux de cette taille demandent quoi ? |
| FOL + | schistosité et foliation échangées, ou données aux roches magmatiques | **`foliation`** | Des feuillets, ou des lits de deux couleurs ? |
| AGE | plus transformé, donc plus vieux | **`zones`** (`hutton`) | Une roche jeune peut-elle descendre très bas ? |
| TRA | un minéral se change directement en un autre | **`expliquer`** (`lire-zones`) | Écris « disparition » et « apparition », puis nomme les domaines |
| CHA | à même profondeur, même température partout | **`geothermes`** (`collision-type`, `rappel`, `bac25-type`) | Repense à la plaque de la leçon 2 |
| TPS | la roche fond parce qu'elle est enfouie depuis longtemps | **`temps-pari`** (`maintenant`) | De quel côté de la courbe est le point ? |
| TOT | la roche fond d'un seul coup | **`franchir`** | Tous ses minéraux fondent-ils à la même température ? |
| PRC | le métamorphisme de contact vient de la pression | **`contact`** (`bac25-type`) | On marche à la même profondeur |
| DEU | tous les granites ont la même origine | `enigme`, tranchée en **`deux-granites`** (`zaer`) | Regarde le bord, puis les voisines |
| IND | un fait de la carte qui ne prouve rien | **`bac19-indices`** | Ce fait serait-il différent sans métamorphisme ? |

## 6. Au bac

| Sujet | Rôle | État |
|---|---|---|
| 2023 N PC, ex. 4, questions 2 à 5 (`bk-2023-n-x4-pc`) | exemple commenté | transcrit, relu |
| 2025 R PC, ex. 4, entier (5 pts) | complété par l'élève, puis `bac-redige` | [transcrit](../../sujets/_incoming/svt-pc-2025-r-geologie.md) |
| 2019 R SVT, ex. 4, question 1 | `bac19-indices` | [transcrit](../../sujets/_incoming/svt-2019-r-geologie.md) |
| 2018 N SVT, ex. 4 (massif de l'Agly) | forme des gabarits G2 et G4 | [transcrit](../../sujets/_incoming/svt-2018-n-geologie.md) |
| Parties I : 2016 N, 2022 R, 2023 R, 2025 N | dans les étapes, et gabarit G8 | transcrits, relus |

**2023 N PC, question 3** : « **3. En exploitant** les données des documents 3 et 4, **expliquer** les changements observés dans la composition minéralogique en passant de la roche R1 à R2 et de R3 à R4. **(1.5 pt)** ». Corrigé, R1 à R2 : « augmentation de la
température et de la pression → passage du domaine de stabilité de la chlorite vers le domaine de stabilité de la biotite et de la muscovite → disparition de la chlorite et apparition de la biotite et de la muscovite. **(0.75)** ».
Question 4 : « **4. En se basant** sur le document 4, sur vos connaissances et sachant que la migmatite provient du gneiss, **expliquer** le mode de formation de la migmatite. **(1pt)** ».

**La méthode, dite à l'écran.** Trois verbes, trois gestes : *déterminer les changements* (disparition, apparition) ; *expliquer* (P et T, domaines, puis conséquence) ; *justifier* (projeter les points, nommer la bande, conclure).

## 7. Exercices générés (`exercices/geologie-granites.js`)

| Gabarit | Niv. | Capacités (SVT) | Tirage, demande |
|---|---|---|---|
| G1 `serie-structure` | 1 | 6.3.1 | une roche décrite par sa structure et ses minéraux : nom, structure, rang dans la série |
| G2 `changements` | 2 | 6.3.1, 6.3.2 | tableau + et − de trois roches, points sur le diagramme : changements, puis la copie qui explique (2018 N, 2023 N PC) |
| G3 `alumine` | 1 | 6.3.2 | un point loin des frontières : le minéral stable, puis P ou T change |
| G4 `type-metamorphisme` | 2 | 6.3.3, 6.3.4 | trois points dans une zone, pression vers le bas **ou vers le haut** (2018 N) : valeurs extrêmes écrites, type, lieu |
| G5 `fusion` | 2 | 6.4.2 | un point et la courbe de fusion : température de début écrite, état, roche obtenue |
| G6 `quel-granite` | 2 | 6.4.1, 6.4.3, 6.4.4 | une carte tirée : type de granite, argument |
| G7 `aureole` | 2 | 6.4.3, 6.4.4 | trois roches et leurs distances au granite : étendue, ordre, cause, type |
| G8 `partie-un` | 1 | 6.3.1, 6.3.4, 6.4.1, 6.4.3 | items officiels, mot pour mot, absents de la leçon |
| G9 `synthese` | 3 | 6.4.5, 6.5.1, 6.5.2 | un schéma de synthèse à la légende fausse : l'échange, le vrai nom, le récit |

Rejets : un point à moins de 25 °C ou de 0,04 GPa d'une frontière. La réponse vient de `domaineDe`, `typeDe` ou `fusionA`, jamais d'une table écrite à la main.

## 8. Faits, sources, simplifications

| Fait | Étape | Source |
|---|---|---|
| Barrow, 1893 : zones à staurotide, disthène, sillimanite, dans les Highlands (article : [Zenodo](https://zenodo.org/record/1825041/files/article.pdf)) | `zones` | [V : [Smith College](https://www.science.smith.edu/~jbrady/petrology/metrocks-topics/zones/mineralogy-page02.php)]. Ne pas lui attribuer les six zones |
| Hutton, 1785, Glen Tilt : veines dans les schistes, granite « once been molten », contre l'origine aqueuse | `hutton` | [V : [Geological Society](https://www.geolsoc.org.uk/GeositesGlenTilt) ; [Kerr, 2020](https://erudit.org/fr/revues/geocan/2020-v47-n1-2-geocan05444/1070938ar)] |
| Point triple de Al₂SiO₅ : 545 °C et 0,46 GPa (Pattison, 1992) ; la leçon prend celui du sujet | `alumine` | [S : [Smith College](https://www.science.smith.edu/~jbrady/petrology/metrocks-diagrams/Al2SiO5.php)]. D'autres auteurs donnent d'autres valeurs ; celui des sujets 2018 N et 2025 R PC est à peu près au même endroit |
| Solidus du granite saturé en eau : environ 680 °C à 0,2 GPa, 620 °C à 1 GPa | `franchir` | [S : [Melting of Granite with Excess Water](https://authors.library.caltech.edu/records/z12za-fqg16), extrait]. Compatible avec R5 à 700 °C |
| 300 °C à 30 km dans la plaque | `geothermes` | sujet 2017 N, document 3 : R2 vers 310 °C et 0,9 GPa |
| Zaër (Maroc central) : le granite « recoupe » les terrains anciens ; métamorphisme de contact à andalousite ; roche « cornéifiée » au contact | `zaer` | [V : [thèse, INPL 1996](https://hal.univ-lorraine.fr/tel-01776330v1/file/INPL_T_1996_BOUSHABA_A.pdf), pages 98 et 99, lues]. Massif ancien (hercynien) : ne pas dire « chaîne récente » |

**Histoire : deux places**, Barrow et Hutton.

**Simplifications dites à l'écran**
- « Le gneiss vient d'une argile » : beaucoup, pas tous. Un granite enfoui donne aussi un gneiss. L'appariement 2023 R (« issue des roches argileuses ») prend le premier cas.
- « Sur place » : le granite d'anatexie bouge un peu. L'opposition est celle du programme ; dans la nature, un granite intrusif naît lui aussi d'une fusion, plus bas. Le sujet 2025 R PC le montre (`bac-redige`) : le dire là.
- « Métamorphisme thermodynamique = collision » : c'est l'usage du bac (2018 N, 2023 R PC, 2025 R PC). La plupart des livres disent « métamorphisme régional ».
- La migmatite apparaît « au-delà de 25 km » dans l'ancienne leçon : **non repris**. La migmatite de l'Arize est à 0,5 GPa, une quinzaine de kilomètres.
- L'Arize et l'Agly : le sujet les range dans une chaîne récente, les Pyrénées. Leur métamorphisme est bien plus ancien, hercynien [S : [travaux sur l'Arize et l'Agly](https://pepite-depot.univ-lille.fr/LIBRE/Th_Num/1989/50376-1989-313-1.pdf), extraits ; pas de date trouvée pour l'Arize].
  Une note sous `bac23-geotherme` ; la réponse du corrigé reste la réponse.

**Écarté** : un granite marocain présenté comme granite d'anatexie, faute de source ; toute durée de refroidissement chiffrée.

**Glossaire** : `schiste`, `micaschiste`, `gneiss`, `schistosite`, `foliation`, `andalousite`, `disthene`, `sillimanite`, `metamorphisme-thermodynamique`, `metamorphisme-thermique`, `migmatite` (corrigé 2023 R), `anatexie`, `granite-anatexie`,
`granite-intrusif`, `aureole`, `corneenne`, `encaissant`, `grenue`.

**Points ouverts** : les conceptions « + » (à valider par un enseignant) ; un exemple marocain de migmatite, à demander à un enseignant de géologie.
