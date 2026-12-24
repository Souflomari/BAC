# Spec v3 : lire une chaîne de montagnes (`svt/geologie`, leçon 1 sur 3)

> Plan d'auteur pour `/pilote/geologie-chaines` (fichiers `geologie-chaines-*.js`), pour **SVT et Sciences Physiques**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible Geo1 et Geo2 (`docs/bible/04-svt.md`). Leçon minée, non portée : `content/svt/chaines-de-montagnes/`.
> Prérequis : la tectonique des plaques du collège (`content/svt/theorie-tectonique-plaques`). Ensuite : [`geologie-subduction`](geologie-subduction.md), puis [`geologie-granites`](geologie-granites.md).
>
> **37 étapes**, rappel à l'étape 19 (51 %), 8 gabarits. **Aucune scène d'un type nouveau** (§3). État : plan, rien n'est construit.

## 0. Le découpage du domaine : trois leçons, pas quatre

La bible a quatre fiches : Geo1 (types de chaînes), Geo2 (déformations), Geo3 (métamorphisme), Geo4 (granitisation). On en fait **trois leçons, rangées par question posée au terrain** :

| Leçon | Question | Cadre (SVT ; PC : même rang, `4.` au lieu de `6.`) | Étapes |
|---|---|---|---|
| 1. `geologie-chaines` | Qu'a fait la poussée ? | 6.1 et 6.2 | 37 |
| 2. `geologie-subduction` | Que devient la plaque qui plonge ? | 6.3 (côté subduction), magmatisme de 6.1 | 34 |
| 3. `geologie-granites` | Que devient la croûte qui s'épaissit ? | 6.3 (côté collision), 6.4, bilan 6.5 | 35 |

1. **L'ordre de compréhension.** On ne peut pas expliquer un minéral de haute pression sans savoir ce qui enfouit la roche. Donc d'abord la poussée et ses traces, ensuite ce qui se passe en profondeur.
2. **Geo1 et Geo2 ne se séparent pas.** « Quel indice montre la convergence ? » se répond avec un pli ou un chevauchement ; « quelles étapes ? » avec une ophiolite. Les sujets posent les deux dans la même question
   (2026 N, question 1). Geo2 seule ferait une vingtaine d'étapes.
3. **Geo3 se coupe en deux.** Le cadre lui-même oppose « zones de subduction » et « zones de collision ». Un seul exercice lu fait suivre les deux trajets (2019 R) ; partout ailleurs, c'est la plaque qui plonge (gabbro, glaucophane, grenat, jadéite)
   **ou** la croûte enfouie (chlorite, andalousite, sillimanite). La première finit au volcan, la seconde au granite : chaque moitié a sa suite naturelle.
4. **Les exercices tombent juste dans ce découpage.** 2017 N et 2022 N tiennent dans la leçon 2 ; 2023 N PC, 2018 N et 2025 R PC dans la leçon 3. Les sujets longs (2017 R, 2023 R PC, 2026 N) commencent dans la 1 et finissent dans la 2.

**Filières.** SVT : domaine 6, 18 % (`svt-svt.yaml`, p. 17-19). PC : domaine 4, 25 % (`svt-pc.yaml`, p. 14-16), mêmes phrases. SM-A : aucune géologie dans son cadre.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| SVT / PC | Libellé | Étapes |
|---|---|---|
| `6.1.1` / `4.1.1` | « Dégager les caractéristiques structurales et pétrographiques des chaines de montagnes récentes à partir de l'étude de cartes et de coupes géologiques ; » | 20, 21, 23, 25, 26, 28 à 30, 32 |
| `6.1.2` / `4.1.2` | « Etablir la relation entre les chaines de montagnes récentes et la dynamique des plaques ; » | 22 à 26 |
| `6.1.3` / `4.1.3` | « Déterminer les étapes de la genèse des chaines de montagnes récentes à partir de l'exploitation des données de coupes géologiques ; » | 27, 31, 33 |
| `6.1.4` / `4.1.4` | « Représenter graphiquement les conditions de formation d'une chaine de montagnes récente ; » | 35 |
| `6.1.5` / `4.1.5` | « Réaliser un schéma de synthèse des étapes de formation d'une chaine de montagnes récente. » | 35 |
| `6.2.1` / `4.2.1` | « Classer les plis et les failles ; » | 7 à 11 |
| `6.2.2` / `4.2.2` | « Analyser des cartes et des coupes géologiques de chaines de montagnes récentes ; » | 11, 17, 18, 28, 32, 34 |
| `6.2.3` / `4.2.3` | « Déterminer les caractéristiques structurales des nappes de charriage ; » | 14 à 18 |
| `6.2.4` / `4.2.4` | « Etablir la relation entre les déformations et les contraintes tectoniques ; » | 5, 6, 9 à 12, 19 |
| `6.2.5` / `4.2.5` | « Etablir la relation entre les déformations tectoniques et les conditions de formation des chaines de subduction et de collision ; » | 12, 13, 26, 34 |
| `6.2.6` / `4.2.6` | « Schématiser les déformations tectoniques en relation avec les contraintes tectoniques. » | 9, 13, 35 |

### 1.2 Dedans parce que des sujets lus l'exigent
Nappe de charriage, klippe et fenêtre (2025 N, IV), pli-faille (2019 N, III-d), vocabulaire du pli (2023 R, IV), filons de dolérite (2017 R, 2019 N, 2022 R), obduction (2016 N, 2017 R, 2019 N, 2025 N).

### 1.3 Dehors
- Dérive des continents, dorsales, expansion : prérequis, pas de capacité dans ce domaine.
- Plis isoclinaux, en genou, plongement d'axe : aucun sujet lu ne les nomme. On enseigne droit, déjeté, déversé, couché **dans une fiche** [À VÉRIFIER : liste attendue en classe], jamais en question.
- Anticlinal formé par un dôme de sel, inversion de bassin (Haut Atlas) : une fiche facultative, **enrichissement**.
- Minéraux, P-T, magma : leçons 2 et 3. Ici un texte ne dit jamais « schiste bleu » ni « fusion partielle ».

### 1.4 Ce que l'élève sait déjà
Plaques, lithosphère, dorsale et fosse ; au collège, la subduction. Densités et épaisseurs sont vérifiées à l'étape 1.

## 2. L'énigme et la chaîne des idées

**L'énigme (`enigme`).** Au Chenaillet, dans les Alpes, on marche à 2 634 m d'altitude (chiffre du sujet 2023 R PC) sur des basaltes en coussins : une lave qui ne prend cette forme que sous l'eau.
**Comment sont-ils arrivés là ?** La réponse vient à l'étape 24.

**Le fil : « une roche déplacée garde la trace de ce qui l'a déplacée. »**

1. Pousser raccourcit et épaissit → 2. la roche plie, ou casse, selon l'endroit → 3. si la poussée continue, un paquet entier passe sur l'autre : du vieux sur du jeune, une nappe → 4. l'érosion la découpe, en klippes et en
fenêtres → **pause, rappel** → 5. parmi les paquets déplacés, certains sont des morceaux d'océan → 6. donc un océan s'est fermé là → 7. ce qui plonge et ce qui se bloque fait trois types de chaînes → 8. chaque indice dit une
étape ; rangés, ils font une histoire → 9. le bac.

**Titre à l'écran** : « De l'océan en haut d'une montagne ». **Titre au catalogue** : « Chaînes de montagnes et déformations ».
**Pourquoi cette leçon** : 1. la géologie vaut de 3 à 5 points dans la plupart des sujets lus · 2. la question « dégagez les indices » se gagne avec une méthode, pas avec de la mémoire · 3. lire une coupe sert aux deux leçons suivantes ·
4. le Rif, au nord du Maroc, est une chaîne de nappes.
**`BEATS`** : Ce qu'il faut savoir · L'énigme · Plier ou casser · Le vieux sur le jeune · Un océan dans la montagne · Au bac · Le retour.

## 3. La figure-clé : une pile de couches que l'on pousse

Scène **`coupe`**, copie de `chaine` (`climat-scenes-b.js`) : un lieu à la fois (`LIEUX`), `r` pour ce que la réponse révèle. On y ajoute un paramètre continu `s` (le raccourcissement, de 0 à 1), comme `nut` et `alg` dans la scène `carte` de
`eaux-scenes-b.js`. **C'est elle qui porte toutes les coupes et toutes les cartes de la leçon.** Une couche est un polygone calculé par `geologie-chaines-outils.js`, jamais posé à l'œil.

| # | Étape | Lieu, état | Le changement (un seul) |
|---|---|---|---|
| 1 | `sav-ordre` | `pile`, `s` = 0 | cinq couches à plat |
| 2 | `hall` | `etoffes` ; `reveal` : `s` monte | la pile se plisse |
| 3 | `raccourci` | `pile`, curseur `s` | longueur et épaisseur affichées |
| 4 | `pli-mots` | `pli` | quatre repères sans nom |
| 5 | `anticlinal` | `pli`, surface aplanie par `r` | la bosse disparaît, le cœur reste |
| 6 | `failles` | `failles`, trois blocs | les demi-flèches |
| 7 | `casse-ou-plie` | `profil` | un même calcaire, en haut et en bas |
| 8 | `pli-faille` | `pli`, `n` de 0 à 4 | le flanc casse, le dessus avance |
| 9 | `glaris` | `nappe` | `r` : le contact et la flèche |
| 10 | `klippe` | `nappe`, curseur d'érosion | la nappe se découpe |
| 11 | `carte-signe` | `bloc` | la carte au-dessus, la coupe dessous |
| 12 | `rappel` | `muette` | une coupe neuve, sans légende |

**Paris de la figure** : 2, 7, 9. Autres paris : `enigme`, `plonge`.

| Scène | Copiée de | Sert à |
|---|---|---|
| `coupe` | `chaine`, `climat-scenes-b.js` | `pile`, `etoffes`, `pli`, `failles`, `profil`, `nappe`, `bloc`, `muette`, `rif`, `alpes` (deux plaques et leur frontière), `poya`, `caucase`, `arize` |
| `colonne` | `schema`, jeu `decharge` (`dechets-scenes-b.js`) : couches posées une à une par `lx` | la pile de l'ophiolite, puis deux colonnes côte à côte |
| `tableau` | `table`, `climat-scenes-c.js` (`hr`, `hl`) | indices et significations |
| `copie` | `bac`, `climat-scenes-c.js` (jeux `copie`, `relier`) | réponses rédigées, tris |
| `end` | `end` | le bilan |

**Repli.** Si le pli calculé est illisible à 390 px : trois états fixes (`s` = 0 ; 0,5 ; 1) au lieu du curseur. Si carte et coupe ne tiennent pas ensemble : deux étapes, carte puis coupe. Les cartes des sujets se redessinent en schéma simplifié ;
les tracés existants de `content/svt/chaines-de-montagnes/media/` (2017 R, 2023 N PC, 2023 R PC, 2025 N, 2026 N) donnent les positions.

**Règles de la figure.** Une coupe porte toujours deux repères de côté, une échelle ou « hors échelle ». Même motif pour la même roche dans les trois leçons : traits de vague pour les sédiments, croix pour le granite, aplat sombre pour
l'ophiolite, petits points pour le manteau. Le rouge sert à une seule chose par étape. Aucun nom de structure à l'écran ni dans l'`aria-label` avant la question.

**`outils`** : `couche(i, s, x)` (altitude du toit, sinusoïde d'amplitude croissante, aire conservée), `raccourcir(L0, s)`, `erode(polygones, y)`, `OPHIOLITE`, `ETAPES`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5). Dans un pari, l'option juste (« ◦ ») porte `vrai: true` et n'est pas marquée avant le choix. Une phrase entre guillemets suivie d'un
sujet est mot pour mot.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-croute` V | « En comparaison avec la croûte continentale, la croûte océanique est : » (2019 N, II-1) | ✗ « plus épaisse et plus dense » · ✗ « plus épaisse et moins dense » · ✓ « moins épaisse et plus dense » · ✗ « moins épaisse et moins dense » (DEN). Après : deux différences à savoir citer (2025 N, I-b, 0,5 pt) |
| 2 | `sav-ordre` V | Cinq couches déposées au fond d'une mer, l'une après l'autre. « La plus ancienne est… » | ✓ tout en bas de la pile · ✗ tout en haut de la pile · ✗ la plus épaisse de la pile (AGE) |
| | **1. L'énigme** | | |
| 3 | `enigme` P, `tranche: 'obduction'` | L'énigme du §2. « Ces basaltes sont en altitude parce que… » | ✗ la mer montait autrefois jusque-là (NIV) · ◦ le fond d'un océan a été déplacé · ✗ un volcan de montagne les a formés (VOL). « Pari noté. » |
| 4 | `bac-probleme` Q | 2023 R PC, donnée 1 et question 1 (0,5 pt), mot pour mot. « Quel énoncé est un problème scientifique ? » | ✗ Quelles roches trouve-t-on au sommet du Chenaillet ? (le document le dit déjà) · ✓ Comment des roches de l'océan sont-elles venues sur un continent ? · ✗ Une collision a-t-elle porté ces roches en altitude ? (une hypothèse déguisée). Trois questions : la forme ne trahit rien |
| | **2. Plier ou casser** | | |
| 5 | `hall` P, histoire | James Hall, Écosse, mémoire de 1815 : des étoffes empilées à plat, un poids dessus. On rapproche les deux bouts. « Les étoffes… » | ✗ glissent à plat l'une sur l'autre · ◦ se plissent toutes ensemble · ✗ s'amincissent vers le milieu (ETI). Après : une poussée horizontale suffit à faire des plis |
| 6 | `raccourci` M, Q | Le curseur rapproche les bords : 100 km, puis 70. « La matière qui n'est plus en largeur est… » | ✓ passée en épaisseur · ✗ perdue par frottement · ✗ tassée dans chaque couche. Après : **raccourcir, c'est épaissir** |
| 7 | `pli-mots` M (relier) | Le schéma de 2023 R, IV (1 pt), quatre repères | 1 pli anticlinal, 2 charnière, 3 plan axial, 4 flanc. Erreur : le repère s'allume avec sa définition courte |
| 8 | `anticlinal` Q | L'érosion a tout aplani : le sol est plat. Le géologue écrit pourtant « anticlinal ». « Il l'a reconnu parce qu'au cœur du pli se trouve la couche… » | ✓ la plus ancienne · ✗ la plus récente · ✗ la plus épaisse (BOS). Après : synclinal, l'inverse ; un anticlinal n'est pas une bosse du paysage |
| 9 | `failles` M (relier) | Trois blocs coupés. Le compartiment du dessus monte, descend, ou glisse de côté | À relier à : rapprochement, éloignement, coulissage. Après seulement, les noms : inverse, normale, à déplacement horizontal |
| 10 | `inverse` Q | « La faille inverse est une structure caractérisée par : » (2022 R, II-3, quatre options, mot pour mot) | ✓ « un plan de faille incliné avec rapprochement des deux compartiments de la faille. » ; les trois autres du sujet (ETI) |
| 11 | `doublee` Q | Un forage traverse deux fois la même couche, l'une sous l'autre. Entre les deux, une faille. « La région a été… » | ✓ raccourcie · ✗ étirée (ETI) · ✗ soulevée. Après : après un étirement, le forage manquerait un bout de couche |
| 12 | `casse-ou-plie` P | Un calcaire casse près de la surface. Le même calcaire, poussé pareil, à 15 km de profondeur… | ✗ casse aussi, c'est la même roche (ROC) · ◦ plie, il y est chaud et serré · ✗ fond, il y est trop chaud. Après : cassant et ductile ne sont pas des roches, ce sont des conditions |
| 13 | `pli-faille` M (`lignes`, un intrus) | Ranger : les couches sont à plat ; un pli se forme ; un flanc s'étire et casse ; le dessus avance | Intrus : la faille se plisse (ORD). Après : 2019 N, III-d, « Un pli-faille résulte d'une faille suivie d'un pli. » : faux |
| | **3. Le vieux sur le jeune** | | |
| 14 | `glaris` P, histoire | Alpes suisses : des roches anciennes reposent sur des roches bien plus jeunes. En 1866, Escher y voit deux grands plis couchés, face à face. En 1884, Bertrand propose plus simple. | ✗ des couches déposées dans l'ordre inverse (AGE) · ◦ un seul paquet glissé par-dessus · ✗ une lave ancienne étalée au-dessus (VOL) |
| 15 | `nappe` M (`lignes`, un intrus) | Bâtir la définition : quoi, de combien, sur quoi, à cause de quoi | Quatre cartes ; intrus « entraînées par l'eau » (EAU). Après : la définition du corrigé 2023 R, mot pour mot (0,5 pt) |
| 16 | `klippe` Q, curseur | L'érosion creuse la nappe. Un îlot de roches anciennes reste seul, posé sur les jeunes. « Cet îlot est… » | ✓ un reste de la nappe isolé par l'érosion · ✗ une petite nappe venue après la grande (KLI) · ✗ un morceau du socle monté par une faille (KLI). Après : **klippe** ; le trou qui montre le dessous, **fenêtre** ; allochtone, autochtone |
| 17 | `carte-signe` Q | La carte et la coupe du même endroit. « Sur la carte, les triangles sont du côté… » | ✓ du paquet du dessus · ✗ du paquet du dessous · ✗ du relief le plus haut. Après : 2025 N, IV (1 pt), quatre noms à donner |
| 18 | `rif` Q, Maroc | Rif : des sédiments d'une mer profonde, les flyschs, reposent par un contact faillé sur les couches situées au sud. « Ces flyschs ont été… » | ✓ charriés vers le sud · ✗ déposés sur place (AGE) · ✗ charriés vers le nord |
| 19 | `rappel` V, pause | Une coupe muette : un calcaire ancien, à plat, sur un grès jeune ; entre eux, un contact faillé. Sans revenir en arrière. « C'est… » | ✓ une nappe, due à une compression · ✗ une nappe, due à un étirement (ETI) · ✗ un dépôt normal, sans déformation (AGE). **19/37** |
| | **4. Un océan dans la montagne** | | |
| 20 | `colonne` M (`lignes`, un intrus) | Descendre dans le plancher océanique, du haut vers le bas | Sédiments, basalte en coussins, filons de dolérite, gabbro, péridotite ; intrus : granite. Après : 2022 R, IV (1 pt) |
| 21 | `ophiolite` Q | La même pile, dans le même ordre, sur un continent. « C'est… » | ✓ un morceau de lithosphère océanique · ✗ une variété de croûte continentale (OPH) · ✗ une série de coulées d'un volcan (VOL). Après : **ophiolite** ; ce n'est ni la couleur ni une seule roche qui compte, c'est l'ensemble |
| 22 | `plonge` P | L'océan est fermé. Deux continents se touchent et la poussée continue. La croûte continentale qui arrive… | ✗ plonge à son tour dans le manteau (COL) · ◦ se bloque, et la chaîne s'épaissit · ✗ s'arrête sans se déformer. Après : elle est peu dense, elle résiste ; une petite partie descend quand même (§8) |
| 23 | `trois-chaines` M (relier) | Andes : fosse et volcans actifs. Oman : lithosphère océanique posée sur un continent. Himalaya : deux continents, croûte épaisse, ophiolites | Subduction, obduction, collision (COL) |
| 24 | `obduction` Q | « La formation des chaînes d'obduction est le résultat: » (2016 N, I-3, quatre options) | ✓ « Du déplacement d'une lithosphère océanique au dessus d'une lithosphère continentale ; » ; les trois autres du sujet (OBD). Après : verdict de l'énigme ; un niveau de mer plus haut n'expliquerait ni le gabbro ni la péridotite |
| 25 | `himalaya` Q | L'Himalaya n'a pas d'arc de volcans. « C'est parce que… » | ✓ plus aucun océan ne plonge dessous · ✗ la chaîne est trop vieille (COL) · ✗ ses volcans sont érodés (COL) |
| 26 | `indices` M (relier) | Quatre indices, trois significations | Plis et chevauchements : compression. Ophiolites, sédiments océaniques : un océan disparu. Croûte épaissie : collision (IND) |
| 27 | `etapes` M (`lignes`, un intrus) | Raconter une collision | Les plaques se rapprochent ; l'océan plonge ; l'océan se ferme ; les continents se touchent ; la chaîne se plisse. Intrus : une dorsale s'ouvre |
| | **5. Au bac** | | |
| 28 | `bac17-geste` modèle rédigé, Q | 2017 R, exercice 4, question 1 : énoncé, coupe et légende. « Premier geste : » | ✓ lire la légende et situer chaque nappe · ✗ écrire le mot « obduction » (la question ne le demande pas encore) · ✗ recopier toute la légende |
| 29 | `bac17-decrire` Q | Au milieu, aucune ophiolite, mais des tirets. « La légende permet d'écrire que… » | ✓ l'érosion les y a enlevées · ✗ elles n'y ont jamais été · ✗ elles y sont enfouies. Après : la réponse complète, d'est en ouest, puis la déduction (compression : failles inverses, nappes) |
| 30 | `bac17-comparer` Q | Question 2 : les deux colonnes. « Quelle phrase compare ? » | ✗ La nappe a cinq niveaux, du basalte à la péridotite (elle décrit) · ✓ La nappe a les mêmes roches, dans le même ordre · ✗ La nappe est posée sur la croûte continentale (elle situe). Après : la déduction, l'obduction |
| 31 | `bac17-etapes` Q | Question 4 (0,5 pt) | ✓ rapprochement, subduction, blocage, obduction · ✗ rapprochement, obduction, blocage, subduction (OBD) · ✗ écartement, subduction, blocage, obduction. Après : le corrigé, mot pour mot |
| 32 | `bac26-indices` M, complété par l'élève | 2026 N, exercice 4, question 1 (0,5 pt). Choisir **deux** lignes parmi cinq | ✓ chevauchements et failles inverses : convergence · ✓ suture ophiolitique : océan fermé · ✗ chevauchements : océan fermé (IND) · ✗ ophiolites : volcan éteint · ✗ lac Sevan : océan fermé |
| 33 | `bac26-etapes` M (`lignes`) | Question 4 (1 pt) : trois étapes, et le nom des deux phénomènes | Subduction de la lithosphère océanique ; blocage, fermeture, collision ; suture et déformations. Après : la note du corrigé, 0,25 pt pour avoir **nommé** subduction et collision |
| 34 | `bac23-arize` Q | 2023 N PC, question 1 (0,5 pt), coupe de l'Arize | ✓ plis, chevauchements : compression · ✗ plis, chevauchements : étirement (ETI) · ✗ schiste, granite : compression (IND : ce ne sont pas des indices tectoniques) |
| | **6. Le retour** | | |
| 35 | `feuille` M, sur papier | Dessiner une collision en trois vignettes : avant, pendant, après | À comparer, puis à cocher : le sens des flèches ; la plaque qui plonge ; l'ophiolite entre les continents ; un pli et une faille inverse ; la croûte plus épaisse ; un titre et une légende |
| 36 | `retour` Q | Une carte neuve : une bande d'ophiolites entre deux continents, des chevauchements de part et d'autre. « Cette bande est… » | ✓ la cicatrice d'un océan · ✗ le bord d'un océan actuel · ✗ la trace d'un volcan (VOL). Après : suture ; le Zagros (2023 N) se lit ainsi |
| 37 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; chaque piège renvoie à son exercice | |

Exemple commenté : 28 à 31 (2017 R). Complété par l'élève : 32 et 33 (2026 N). Toutes les étapes sauf la dernière portent une action.

## 5. Conceptions → étapes (B5), avec l'indice du second essai

Source : bible Geo1, Geo2 et `content/svt/chaines-de-montagnes/items.yaml` ; « + » : ajoutée ici, **à valider par un enseignant**.

| | Conception | Étape qui la réfute (aussi) | Indice |
|---|---|---|---|
| NIV | la mer montait jusqu'aux sommets | `enigme`, tranchée en 24 | L'eau peut monter ; le gabbro, lui, se forme sous le plancher |
| VOL | les montagnes sont des volcans empilés | `ophiolite` (3, 14, 36) | Un volcan fait-il cette pile, dans cet ordre ? |
| AGE | un contact ancien sur jeune est un dépôt | **`glaris`** (2, 18, 19) | Qu'est-ce qui se dépose en premier ? |
| ETI | un chevauchement, ou une faille inverse, traduit un étirement | **`doublee`** (5, 10, 19, 34) | La même couche deux fois : la région est-elle plus courte ou plus longue ? |
| BOS | un anticlinal est une bosse | **`anticlinal`** | Oublie le relief, regarde les âges |
| ROC | certaines roches plient, d'autres cassent, par nature | **`casse-ou-plie`** | C'est le même calcaire. Qu'est-ce qui a changé ? |
| ORD + | pli-faille : la faille d'abord | **`pli-faille`** | Une couche déjà coupée peut-elle encore faire ce pli ? |
| EAU | nappe = nappe d'eau | **`nappe`** | Ce qui se déplace, ce sont des couches |
| KLI + | une klippe est une autre nappe, ou du socle | **`klippe`** | De quel paquet a-t-elle les roches ? |
| OPH | une ophiolite est n'importe quelle roche sombre | **`ophiolite`** (20) | Compare la pile entière, pas une roche |
| COL | toute chaîne est une collision ; un continent plonge comme un océan | **`plonge`** (23, 25) | Laquelle des deux croûtes est la moins dense ? |
| OBD | obduction et subduction échangées | **`obduction`** (31) | Qui est au-dessus ? |
| DEN | croûte océanique plus épaisse, ou moins dense | **`sav-croute`** | C'est elle qui plonge |
| IND | un indice sans ce qu'il montre, ou avec un autre sens | **`indices`** (32, 34) | Écris « … , donc … » |

## 6. Au bac

| Sujet | Rôle | État |
|---|---|---|
| 2017 R, SVT, ex. 4, questions 1, 2, 4 (`bk-2017-r-x4`) | exemple commenté, 28 à 31 | transcrit, relu |
| 2026 N, SVT, ex. 4, questions 1 et 4 (`bk-2026-n-x4`) | complété par l'élève, 32 et 33 | transcrit, relu |
| 2023 R PC, ex. 4, question 1 ; question 2 en gabarit (`bk-2023-r-x4-pc`) | 4 | transcrit, relu |
| 2023 N PC, ex. 4, question 1 (`bk-2023-n-x4-pc`) | 34 | transcrit, relu |
| Parties I : 2016 N, 2019 N, 2022 R, 2023 R, 2025 N | 1, 7, 10, 13, 15, 17, 20, 24 | transcrits, relus |
| 2023 N SVT (Zagros), 2016 R (Alpes), 2025 R (Indo-Myanmar), 2019 R (Massif armoricain) | gabarits 5 et 6 | **lus sur l'image du sujet et du corrigé, non transcrits** : à transcrire avant toute citation à l'écran |

**2017 R.** Question 1 : « A partir de l'exploitation des données du document 1, **décrivez** la répartition des nappes ophiolitiques de l'Est vers l'Ouest, et **déduisez**, en **justifiant** votre réponse, la nature des contraintes tectoniques qui ont
affectées cette région. (0,75 pts) ». Question 2 : « **Comparez** la structure de la nappe ophiolitique de Poya et celle de la lithosphère océanique, puis déduisez le phénomène géologique qui a eu lieu dans cette région. » (points oubliés par le
sujet ; 1 pt par le total). Question 4 : « **En vous basant** sur les données précédentes, **proposez** une succession des étapes essentielles de la formation de la chaine de montagne de la Nouvelle calédonie. (0,5 pt) ».
Corrigé 4 : « Rapprochement des plaques australienne et pacifique →Subduction →blocage de la subduction →obduction→formation de la chaine de montagne de la nouvelle calédonie ». La question 3 est pour la leçon 2 : l'écran le dit.

**2026 N.** Question 1 : « À partir du document 1, **dégagez** un indice montrant la convergence entre deux plaques lithosphériques, et un autre indice indiquant la fermeture d'un ancien océan. **(0.5 pt)** ».

**La méthode, dite à l'écran** : 1. Lire la légende avant le dessin. 2. Se repérer (côtés, échelle). 3. Un indice **et** ce qu'il montre, un point par ligne. 4. « Décrire » n'explique pas ; « déduire » vient après, avec « donc ».
Les points des questions sont ceux des sujets.

## 7. Exercices générés (`exercices/geologie-chaines.js`)

| Gabarit | Niv. | Capacité (SVT) | Tirage, demande | Leurres |
|---|---|---|---|---|
| G1 `pli-legende` | 1 | 6.2.1 | Un pli tiré (anticlinal ou synclinal, âges numérotés, relief aplani ou non) : type, repères | BOS ; charnière et flanc échangés |
| G2 `faille-type` | 1 | 6.2.1, 6.2.4 | Rejet de 50 à 800 m, pendage de 25 à 70°, côté du compartiment qui monte : type, contrainte | ETI ; côté mal lu |
| G3 `nappe-carte` | 2 | 6.2.2, 6.2.3 | Une carte et sa coupe, de 1 à 3 klippes, 0 ou 1 fenêtre : nommer, dire qui est dessus, sens du déplacement | KLI ; triangles lus à l'envers ; AGE |
| G4 `ophiolite-pile` | 1 | 6.1.1 | Une colonne avec un niveau manquant ou un intrus : compléter, conclure | OPH ; granite ou andésite à la place d'un niveau |
| G5 `indices-sens` | 2 | 6.1.1, 6.1.2, 6.2.5 | Coupe tirée parmi trois : deux, puis quatre indices avec leur signification (formes 2023 R PC, 2026 N, 2023 N) | IND ; indice pétrographique donné pour tectonique |
| G6 `etapes` | 2 | 6.1.3 | Trois coupes datées, à dater et à nommer (formes 2017 R, 2026 N) | OBD ; dates lues dans le mauvais sens ; étape sans phénomène nommé |
| G7 `quelle-chaine` | 2 | 6.1.1, 6.1.2 | Quatre observations tirées : subduction, obduction ou collision, avec l'observation qui tranche | COL ; observation commune aux trois |
| G8 `partie-un` | 1 | 6.1, 6.2 | Items officiels, mot pour mot : deux QCM, deux vrai/faux, une définition à assembler | ceux des sujets |

Rejets : deux couches de même motif côte à côte ; une coupe où deux types de chaînes restent défendables.

## 8. Faits, sources, simplifications

| Fait | Étape | Source |
|---|---|---|
| Chenaillet, 2 634 m | 3, 4 | donnée du sujet 2023 R PC. [Futura](https://www.futura-sciences.com/planete/actualites/planete-exploratorium-chenaillet-petite-balade-croute-oceanique-99139/) dit 2 650 m : garder le chiffre du sujet, dit comme tel |
| Basaltes en coussins : lave refroidie dans l'eau | 3 | [S : même page] |
| Hall : étoffes, poids, poussée latérale ; mémoire de 1815 | 5 | [S : [Université de Waterloo](https://uwaterloo.ca/wat-on-earth/news/experimental-folding), extrait du mémoire]. Il attribuait la poussée au granite : ne pas dire qu'il avait trouvé la cause |
| Glaris : Verrucano ancien sur des roches plus jeunes ; Escher 1866, deux plis ; Bertrand 1884, un seul chevauchement | 14 | [V : [Glarus thrust](https://en.wikipedia.org/wiki/Glarus_thrust) ; [Swiss J. Geosciences, 2014](https://sjg.springeropen.com/articles/10.1007/s00015-014-0158-8)]. L'historique de swisstopo cite Murchison pour les deux plis : ne pas écrire « le premier » |
| Anticlinal : défini par l'âge du cœur | 8 | [S : [Anticline](https://en.wikipedia.org/wiki/Anticline)] |
| Rif : les nappes des flyschs chevauchent vers le sud le domaine externe ; mer profonde du Jurassique au Burdigalien | 18 | [S : [Wildi, 1983](https://access.archive-ouverte.unige.ch/access/metadata/76a3566e-40fc-41d2-96df-bae4815d6ba7/download), lu par extraits]. Le Rif n'est pas l'Atlas [V : [Rif](https://en.wikipedia.org/wiki/Rif)] |
| Oman : 10 à 15 km de croûte et de manteau océaniques charriés sur la marge arabique, vers 95 Ma | 23 | [S : [Searle, Oxford](https://earth.web.ox.ac.uk/node/3827516)] |
| Une partie de la marge indienne est descendue à plus de 100 km (Tso Morari) | 22 | [S : [résumé AGU 2017](https://ui.adsabs.harvard.edu/abs/2017AGUFM.T33C0743D)]. D'où « se bloque » et « résiste », jamais « ne peut pas plonger » |
| Himalaya sans arc volcanique actif | 25 | [S : [Geological Society](https://www.geolsoc.org.uk/Plate-Tectonics/Chap3-Plate-Margins/Convergent/Continental-Collision)], qui ajoute une raison : la croûte, épaisse de 75 km, fige le magma avant la surface. La dire dans « Après ». Écrire « pas d'arc de volcans », pas « aucun volcan au Tibet » |
| Cassant en haut, ductile en bas | 12 | contenu de `granitisation-deformation`, R1 ; 15 km est un ordre de grandeur [À VÉRIFIER], la température et la roche comptent aussi |

**Histoire : deux places**, Hall (5) et Glaris (14). **Enrichissement, en fiche** : ophiolite de Bou Azzer, Anti-Atlas, environ 760 à 700 Ma selon les roches datées [S : [Archimer](https://archimer.ifremer.fr/doc/00636/74780)] ; ce n'est pas une
chaîne récente, le cadre parle de chaînes récentes. Haut Atlas : né en partie de la convergence Afrique-Europe [V : [Atlas](https://en.wikipedia.org/wiki/Atlas_Mountains)], sans ophiolite récente à montrer : ne pas l'appeler collision.
Un séisme (Agadir, Al Haouz) n'apparaît nulle part comme exemple ou comme effet.

**Simplifications dites à l'écran** : la poussée est horizontale ; les couches gardent leur aire ; l'histoire 2017 R est le modèle du sujet (les géologues discutent encore du détail de l'obduction calédonienne) ; le Chenaillet « obduit puis porté en altitude » est
le modèle du sujet 2023 R PC.

**Corrigés à lire avec prudence** : 2023 N (Zagros) compte « plus de 20 Km d'épaisseur » comme un épaississement : une croûte continentale ordinaire en fait déjà davantage ; accepter l'indice, enseigner la comparaison avec une croûte voisine.
2019 R appelle « distensives » les forces de l'étape 3 (failles normales après la collision) : hors du fil, une phrase en fiche.

**Glossaire** : `anticlinal`, `synclinal`, `charniere`, `flanc`, `plan-axial`, `faille-inverse` (corrigé 2019 N), `faille-normale`, `pli-faille`, `chevauchement`, `nappe-de-charriage` (corrigé 2023 R), `klippe`, `fenetre`, `allochtone`,
`autochtone`, `ophiolite`, `dolerite`, `subduction`, `obduction`, `collision` (corrigé 2019 N), `suture`, `prisme-accretion` (corrigé 2022 R ; enseigné en leçon 2).

**Points ouverts** : les pages citées ici ont été lues par extraits de recherche, pas ouvertes en entier (à faire avant d'écrire 14, 18 et 23) ; la liste des plis attendue en classe ; les conceptions « + » ; transcrire 2023 N, 2016 R, 2019 R et 2025 R (géologie) avant les gabarits 5 et 6.
