# Spec v3 : lire une chaîne de montagnes (`svt/geologie`, leçon 1 sur 3)

> Plan d'auteur pour `/pilote/geologie-chaines` (fichiers `geologie-chaines-*.js`), pour **SVT et Sciences Physiques**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible Geo1 et Geo2 (`docs/bible/04-svt.md`). Leçon minée, non portée : `content/svt/chaines-de-montagnes/`.
> Prérequis : la tectonique des plaques du collège (`content/svt/theorie-tectonique-plaques`). Ensuite : [`geologie-subduction`](geologie-subduction.md), puis [`geologie-granites`](geologie-granites.md).
>
> **36 étapes**, rappel à l'étape 18 (50 %), 8 gabarits. **Aucune scène d'un type nouveau** (§3).
> État : plan critiqué par deux lecteurs neufs (pédagogie, fidélité au bac), puis révisé le 25 décembre ; ce qui a changé est au §9.

## 0. Le découpage du domaine : trois leçons, pas quatre

La bible a quatre fiches : Geo1 (types de chaînes), Geo2 (déformations), Geo3 (métamorphisme), Geo4 (granitisation). On en fait **trois leçons, rangées par question posée au terrain** :

| Leçon | Question | Cadre (SVT ; PC : même rang, `4.` au lieu de `6.`) | Étapes |
|---|---|---|---|
| 1. `geologie-chaines` | Qu'a fait la poussée ? | 6.1 et 6.2 | 36 |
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
| `6.1.1` / `4.1.1` | « Dégager les caractéristiques structurales et pétrographiques des chaines de montagnes récentes à partir de l'étude de cartes et de coupes géologiques ; » | 19, 20, 24, 25, 27 à 29, 31, 34 |
| `6.1.2` / `4.1.2` | « Etablir la relation entre les chaines de montagnes récentes et la dynamique des plaques ; » | 3, 21 à 25 |
| `6.1.3` / `4.1.3` | « Déterminer les étapes de la genèse des chaines de montagnes récentes à partir de l'exploitation des données de coupes géologiques ; » | 26, 30, 32 |
| `6.1.4` / `4.1.4` | « Représenter graphiquement les conditions de formation d'une chaine de montagnes récente ; » | 35 |
| `6.1.5` / `4.1.5` | « Réaliser un schéma de synthèse des étapes de formation d'une chaine de montagnes récente. » | 32, 35 |
| `6.2.1` / `4.2.1` | « Classer les plis et les failles ; » | 6 à 9, 12 |
| `6.2.2` / `4.2.2` | « Analyser des cartes et des coupes géologiques de chaines de montagnes récentes ; » | 15 à 17, 27, 28, 31, 34 |
| `6.2.3` / `4.2.3` | « Déterminer les caractéristiques structurales des nappes de charriage ; » | 13 à 18 |
| `6.2.4` / `4.2.4` | « Etablir la relation entre les déformations et les contraintes tectoniques ; » | 4, 5, 9 à 12, 18, 28 |
| `6.2.5` / `4.2.5` | « Etablir la relation entre les déformations tectoniques et les conditions de formation des chaines de subduction et de collision ; » | 24, 25, 31, 34 |
| `6.2.6` / `4.2.6` | « Schématiser les déformations tectoniques en relation avec les contraintes tectoniques. » | 9, 35 |

### 1.2 Dedans parce que des sujets lus l'exigent
Nappe de charriage, klippe et fenêtre (2025 N, IV), pli-faille (2019 N, III-d), vocabulaire du pli (2023 R, IV), filons de dolérite (2017 R, 2019 N, 2022 R), obduction (2016 N, 2017 R, 2019 N, 2025 N).
Définir une nappe de charriage revient aussi en 2026 N, PC, partie I.

### 1.3 Dehors
- Dérive des continents, dorsales, expansion : prérequis, pas de capacité dans ce domaine.
- Plis isoclinaux, en genou, plongement d'axe : aucun sujet lu ne les nomme. **Droit, déversé, couché** sont enseignés et demandés (étape 8, G1) : le cadre dit « Classer les plis et les failles ». Déjeté : dans la fiche.
- Anticlinal formé par un dôme de sel, inversion de bassin (Haut Atlas) : une fiche facultative, **enrichissement**.
- Minéraux, P-T, magma : leçons 2 et 3. Ici un texte ne dit jamais « schiste bleu » ni « fusion partielle ».

### 1.4 Ce que l'élève sait déjà
Plaques, lithosphère, dorsale et fosse ; au collège, la subduction (réactivée à l'étape 3). La croûte océanique, plus mince et plus dense : étape 21, juste avant d'en avoir besoin.

## 2. L'énigme et la chaîne des idées

**L'énigme (`enigme`).** Au Chenaillet, dans les Alpes, on marche à 2 634 m d'altitude (chiffre du sujet 2023 R PC) sur des basaltes en coussins : une lave qui ne prend cette forme que sous l'eau.
**Comment sont-ils arrivés là ?** La réponse vient à l'étape 23. Le chemin exact (obduction directe ou passage en profondeur) n'est **pas** tranché ici : c'est l'objet de la question 3 du sujet et de la leçon 2.

**Le fil : « une roche déplacée garde la trace de ce qui l'a déplacée. »**

1. Pousser raccourcit et épaissit → 2. la roche plie, ou casse, selon l'endroit → 3. si la poussée continue, un paquet entier passe sur l'autre : du vieux sur du jeune, une nappe → 4. l'érosion la découpe, en klippes et en
fenêtres → **pause, rappel** → 5. parmi les paquets déplacés, certains sont des morceaux d'océan → 6. donc un océan s'est fermé là → 7. ce qui plonge et ce qui se bloque fait trois types de chaînes → 8. chaque indice dit une
étape ; rangés, ils font une histoire → 9. le bac.

**Titre à l'écran** : « Une lave sous-marine à 2 634 m » (l'ancien titre donnait la réponse). **Titre au catalogue** : « Chaînes de montagnes et déformations ».
**Pourquoi cette leçon** : 1. la géologie vaut de 3 à 5 points dans la plupart des sujets lus · 2. la question « dégagez les indices » se gagne avec une méthode, pas avec de la mémoire · 3. lire une coupe sert aux deux leçons suivantes ·
4. le Rif, au nord du Maroc, est une chaîne de nappes.
**`BEATS`** : L'énigme · Ce qu'il faut savoir · Plier ou casser · Le vieux sur le jeune · Un océan dans la montagne · Au bac · Le retour (règle B11).

## 3. La figure-clé : une pile de couches que l'on pousse

Scène **`coupe`**, copie de `chaine` (`climat-scenes-b.js`) : un lieu à la fois (`LIEUX`), `r` pour ce que la réponse révèle. On y ajoute un paramètre continu `s` (le raccourcissement, de 0 à 1), comme `nut` et `alg` dans la scène `carte` de
`eaux-scenes-b.js`. **C'est elle qui porte toutes les coupes et toutes les cartes de la leçon.** Une couche est un polygone calculé par `geologie-chaines-outils.js`, jamais posé à l'œil.

| Étape | Lieu, état | Le changement (un seul) |
|---|---|---|
| `sav-ordre` | `pile`, `s` = 0 | cinq couches à plat |
| `hall` | `etoffes` ; `reveal` : `s` monte | la pile se plisse |
| `raccourci` | `pile`, curseur `s` | longueur et épaisseur affichées |
| `anticlinal` | `pli`, surface aplanie | `r` : la bosse disparue, en pointillés |
| `pli-mots` | `mots` | quatre repères sans nom |
| `plis-types` | `types` | trois plis, leur plan axial |
| `failles` | `failles`, trois blocs | les flèches de la contrainte, après chaque réponse |
| `casse-ou-plie` | `profil` | un même calcaire, en haut et en bas |
| `pli-faille` | `plifaille`, `n` de 0 à 4 | le flanc casse, le dessus avance |
| `glaris` | `nappe` | `r` : le contact et la flèche |
| `klippe` | `klippe` | état actuel d'abord ; `r` : la nappe entière, en pointillés |
| `carte-signe` | `bloc` | la carte au-dessus, la coupe dessous |
| `rappel` | `muette` | une coupe neuve, sans légende |

**Paris** : `enigme`, `hall`, `casse-ou-plie`, `glaris`, `plonge`.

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
| | **0. L'énigme** | | |
| 1 | `enigme` P, `tranche: 'obduction'` | Des basaltes en coussins à 2 634 m : une lave qui a coulé sous l'eau. « Comment sont-ils arrivés là ? » | ✗ la mer montait autrefois jusque-là (NIV) · ◦ un morceau de fond d'océan a été déplacé · ✗ un volcan de montagne les a formés (VOL) |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-ordre` V | « Avant de répondre, un rappel. » Cinq couches déposées au fond d'une mer. La plus ancienne ? | ✓ tout en bas · ✗ tout en haut · ✗ la plus épaisse (AGE) |
| 3 | `sav-plaques` V | Une plaque porte un océan, l'autre un continent ; elles se rapprochent. Que fait en général la plaque de l'océan ? | ✓ elle plonge sous l'autre · ✗ elle s'arrête contre l'autre · ✗ elle fond au contact de l'autre. Après : subduction |
| | **2. Plier ou casser** | | |
| 4 | `hall` P, histoire | James Hall, Écosse, 1815 : des étoffes empilées, un poids dessus, on rapproche les bouts | ✗ glissent à plat · ◦ se plissent ensemble · ✗ s'amincissent au milieu (ETI) |
| 5 | `raccourci` M, Q | Le curseur va de 100 à 70 km ; l'épaisseur s'affiche. Cas non vu : « de 100 à 50 km, l'épaisseur… » | ✓ double · ✗ reste la même · ✗ diminue de moitié |
| 6 | `anticlinal` Q | Deux plis, l'un nommé anticlinal, l'autre synclinal ; le sol est plat ; couches numérotées de la plus ancienne à la plus récente. À quoi reconnaît-on l'anticlinal ? | ✓ la couche la plus ancienne est au cœur · ✗ la plus récente · ✗ le sol y fait une bosse (BOS) |
| 7 | `pli-mots` M (relier) | Le schéma de 2023 R, IV (1 pt), redessiné | pli anticlinal, charnière, plan axial, flanc |
| 8 | `plis-types` M (relier) | Trois plis, leur plan axial et leurs flancs | droit, déversé, couché |
| 9 | `failles` M (relier) | Trois blocs coupés, plan incliné visible pour les deux premiers | rapprochement, éloignement, coulissage ; puis les noms ; la scène pose les flèches de la contrainte |
| 10 | `doublee` M (deux cases « Je lis… » / « donc… ») | Un forage traverse deux fois la même couche ; une faille entre les deux | lire : la même couche deux fois ; déduire : raccourcie. ✗ étirée (ETI), ✗ décalée sur le côté |
| 11 | `casse-ou-plie` P | Un calcaire casse près de la surface. Le même, bien plus profond ? | ✗ casse aussi (ROC) · ◦ plie · ✗ fond |
| 12 | `pli-faille` M (chaîne, un intrus) | Ranger la naissance d'un pli-faille | intrus : la faille se plisse (ORD). Après : 2019 N, III-d (faux) ; le mot **chevauchement** |
| | **3. Le vieux sur le jeune** | | |
| 13 | `glaris` P, histoire | Alpes suisses : des roches anciennes sur des roches bien plus jeunes, sur des dizaines de km. **Ni date ni nom avant le pari** | ✗ déposées dans l'ordre inverse (AGE) · ✗ deux grands plis couchés, face à face · ◦ un seul paquet glissé. Après : Escher, puis Bertrand, 1884 |
| 14 | `nappe` M (phrase, un intrus) | Bâtir la définition | intrus « entraînées par l'eau » (EAU). Après : corrigé 2023 R |
| 15 | `klippe` Q | **L'état actuel seul** : un îlot de roches anciennes posé sur des jeunes, loin du reste. D'où vient-il ? | ✓ il restait attaché au grand paquet, l'érosion l'a isolé · ✗ il a glissé seul, après l'autre (KLI) · ✗ il est monté du dessous, par une faille (KLI). Après : **klippe**, **fenêtre** |
| 16 | `carte-signe` Q | Carte et coupe du même endroit, avec une klippe et une fenêtre. De quel côté sont les triangles ? | ✓ du paquet du dessus · ✗ du dessous · ✗ du relief le plus haut. Après : allochtone, autochtone ; 2025 N, IV (1 pt) à écrire puis comparer |
| 17 | `rif` M (« Je lis… » / « donc… »), Maroc | Carte simple : où les flyschs se sont déposés, où ils sont, sur quoi | lire puis déduire : charriés vers le sud. ✗ déposés sur place, ✗ vers le nord |
| 18 | `rappel` V, pause | Coupe muette ; en plus de la nappe, un pli à lire | ✓ une nappe sur un anticlinal, due à une compression · ✗ même structure, étirement (ETI) · ✗ dépôt normal sur un synclinal (AGE). **18/36** |
| | **4. Un océan dans la montagne** | | |
| 19 | `colonne` M (chaîne, un intrus) | Descendre dans le plancher océanique ; chaque carte dit **comment la roche s'est formée** | sédiments, basalte en coussins, filons de dolérite, gabbro, péridotite ; intrus granite. Après : 2022 R, IV |
| 20 | `ophiolite` Q | Trois piles trouvées sur un continent, une avec du granite, une avec de l'andésite. Laquelle vient d'un océan ? | A, B ou C (OPH, VOL). Après : **ophiolite** |
| 21 | `sav-croute` V | 2019 N, II-1, quatre options mot pour mot | DEN. Après : 2025 N, I-b, qui parle, lui, de lithosphère |
| 22 | `plonge` P | L'océan est fermé, la poussée continue. La croûte continentale qui arrive… | ✗ plonge à son tour (COL) · ◦ résiste, et la chaîne s'épaissit · ✗ s'arrête, rien ne bouge |
| 23 | `obduction` Q | Deux coupes **sans légende de phénomène** ; 2016 N, I-3, quatre options mot pour mot | OBD. Après : **verdict de l'énigme**, limité à ce qu'on sait : un morceau d'océan fermé, porté sur un continent |
| 24 | `trois-chaines` M (relier) | Trois coupes décrites par leurs roches ; **plis et failles inverses dans les trois** | subduction, obduction, collision (COL). Après : la compression ne trie pas ; une même chaîne peut avoir connu les trois |
| 25 | `indices` M (relier) | Trois groupes d'indices, trois sens | compression ; océan disparu (**suture**) ; collision (IND) |
| 26 | `etapes` M (chaîne, un intrus) | Raconter une collision | rapprochement, subduction, fermeture, collision, plis et chevauchements ; intrus : une dorsale s'ouvre |
| | **5. Au bac** | | |
| 27 | `bac17-decrire` Q | 2017 R, question 1 (0,75 pt) : méthode, coupe, légende. Au milieu, des tirets | ✓ l'érosion les a enlevées · ✗ jamais été là · ✗ enfouies |
| 28 | `bac17-deduire` M (« Je lis… » / « donc… ») | La fin de la question 1 | preuve : failles inverses et nappes ; déduction : compression. Après : le corrigé, plis compris |
| 29 | `bac17-comparer` Q | Question 2 : les deux colonnes, quatre niveaux et cinq | ✓ la phrase qui compare · ✗ celle qui décrit · ✗ celle qui situe |
| 30 | `bac17-etapes` Q | Question 4 (0,5 pt) ; l'écran **donne** le résultat de la question 3 | ✓ rapprochement, subduction, blocage, obduction ; deux ordres faux (OBD) |
| 31 | `bac26-indices` M | 2026 N, question 1 (0,5 pt) : choisir l'indice sur la coupe, puis son sens | IND. Après : le corrigé accepte aussi « Des sédiments océaniques » |
| 32 | `bac26-etapes` M (relier) | Question 4 (1 pt). La scène montre chaque état ; **l'élève nomme** | subduction ; blocage puis collision ; suture et déformations |
| 33 | `bac-probleme` Q | 2023 R PC, donnée 1 et question 1 (0,5 pt), mot pour mot | trois questions, une seule est un problème scientifique |
| 34 | `bac-redige` | **2023 R PC, question 2 (1,25 pt)**, sur papier. La coupe des Alpes n'est montrée nulle part avant | quatre lignes : 0,5 + 0,25 + 0,25 + 0,25 |
| | **6. Le retour** | | |
| 35 | `feuille` M, sur papier | Dessiner une collision en trois vignettes : avant, pendant, après | quatre critères : flèches ; plaque qui plonge ; suture ; croûte épaissie avec un pli ou une faille inverse |
| 36 | `fin`, scène `end` | le bilan ; chaque piège renvoie à son exercice | |

Exemple commenté : 27 à 30 (2017 R). Complété par l'élève : 31 et 32 (2026 N). Seul : 34. Toutes les étapes sauf la dernière portent une action.

## 5. Conceptions → étapes (B5), avec l'indice du second essai

Source : bible Geo1, Geo2 et `content/svt/chaines-de-montagnes/items.yaml` ; « + » : ajoutée ici, **à valider par un enseignant**.

| | Conception | Étape qui la réfute (aussi) | Indice |
|---|---|---|---|
| NIV | la mer montait jusqu'aux sommets | `enigme`, tranchée en 23 | L'eau peut monter ; le gabbro, lui, se forme sous le plancher |
| VOL | les montagnes sont des volcans empilés | `ophiolite` (1) | Un volcan fait-il cette pile, dans cet ordre ? |
| AGE | un contact ancien sur jeune est un dépôt | **`glaris`** (2, 17, 18) | Qu'est-ce qui se dépose en premier ? |
| ETI | un chevauchement, ou une faille inverse, traduit un étirement | **`doublee`** (4, 9, 18, 28) | La même couche deux fois : la région est-elle plus courte ou plus longue ? |
| BOS | un anticlinal est une bosse | **`anticlinal`** | Oublie le relief, regarde les âges |
| ROC | certaines roches plient, d'autres cassent, par nature | **`casse-ou-plie`** | C'est le même calcaire. Qu'est-ce qui a changé ? |
| ORD + | pli-faille : la faille d'abord | **`pli-faille`** | Une couche déjà coupée peut-elle encore faire ce pli ? |
| EAU | nappe = nappe d'eau | **`nappe`** | Ce qui se déplace, ce sont des couches |
| KLI + | une klippe est une autre nappe, ou du socle | **`klippe`** | De quel paquet a-t-elle les roches ? |
| OPH | une ophiolite est n'importe quelle roche sombre | **`ophiolite`** (19) | Compare la pile entière, pas une roche |
| COL | toute chaîne est une collision ; un continent plonge comme un océan | **`plonge`** (24) | Laquelle des deux croûtes est la moins dense ? |
| OBD | obduction et subduction échangées | **`obduction`** (30) | Qui est au-dessus ? |
| DEN | croûte océanique plus épaisse, ou moins dense | **`sav-croute`** | C'est elle qui plonge |
| IND | un indice sans ce qu'il montre, ou avec un autre sens | **`indices`** (31, 34) | Écris « … , donc … » |

## 6. Au bac

| Sujet | Rôle | État |
|---|---|---|
| 2017 R, SVT, ex. 4, questions 1, 2, 4 (`bk-2017-r-x4`) | exemple commenté, 27 à 30 | transcrit ; relu sur le scan |
| 2026 N, SVT, ex. 4, questions 1 et 4 (`bk-2026-n-x4`) | complété par l'élève, 31 et 32 | transcrit ; relu sur le scan |
| 2023 R PC, ex. 4, questions 1 et 2 (`bk-2023-r-x4-pc`) | 33, puis **`bac-redige`**, 34 | transcrit ; relu sur le scan |
| Parties I : 2016 N, 2019 N, 2022 R, 2023 R, 2025 N | 7, 12, 14, 16, 19, 21, 23 ; G8 | transcrits ; relus sur les scans |
| 2023 N SVT (Zagros), 2016 R (Alpes), 2025 R (Indo-Myanmar), 2019 R (Massif armoricain) ; 2023 N PC (Arize) | **rien à l'écran** | les quatre premiers ne sont pas transcrits : ni cités, ni nommés |

**2017 R.** Question 1 : « A partir de l'exploitation des données du document 1, **décrivez** la répartition des nappes ophiolitiques de l'Est vers l'Ouest, et **déduisez**, en **justifiant** votre réponse, la nature des contraintes tectoniques qui ont
affectées cette région. (0,75 pts) ». Question 2 : « **Comparez** la structure de la nappe ophiolitique de Poya et celle de la lithosphère océanique, puis déduisez le phénomène géologique qui a eu lieu dans cette région. » (points oubliés par le
sujet ; 1 pt par le total). Question 4 : « **En vous basant** sur les données précédentes, **proposez** une succession des étapes essentielles de la formation de la chaine de montagne de la Nouvelle calédonie. (0,5 pt) ».
Corrigé 4 : « Rapprochement des plaques australienne et pacifique →Subduction →blocage de la subduction →obduction→formation de la chaine de montagne de la nouvelle calédonie ». La question 3 (une roche descendue en profondeur) est pour la leçon 2 : l'écran en donne le résultat, dont la question 4 a besoin.

**2026 N.** Question 1 : « À partir du document 1, **dégagez** un indice montrant la convergence entre deux plaques lithosphériques, et un autre indice indiquant la fermeture d'un ancien océan. **(0.5 pt)** ».

**La méthode, dite à l'écran** : 1. Lire la légende avant le dessin. 2. Se repérer (côtés, échelle). 3. Un indice **et** ce qu'il montre, un point par ligne. 4. « Décrire » n'explique pas ; « déduire » vient après, avec « donc ».
Les points des questions sont ceux des sujets.

## 7. Exercices générés (`exercices/geologie-chaines.js`)

| Gabarit | Niv. | Capacité (SVT) | Tirage, demande | Leurres |
|---|---|---|---|---|
| G1 `pli-legende` | 1 | 6.2.1 | Un pli tiré (anticlinal ou synclinal, âges numérotés, sol aplani ; droit, déversé ou couché) : type, forme, repères | BOS ; charnière et flanc échangés |
| G2 `faille-type` | 1 | 6.2.1, 6.2.4 | Rejet de 50 à 800 m, pendage de 25 à 70°, côté du compartiment qui monte : type, contrainte | ETI ; côté mal lu |
| G3 `nappe-carte` | 2 | 6.2.2, 6.2.3 | Une carte et sa coupe, de 1 à 3 klippes, 0 ou 1 fenêtre : nommer, dire qui est dessus, sens du déplacement | KLI ; triangles lus à l'envers ; AGE |
| G4 `ophiolite-pile` | 1 | 6.1.1 | Une colonne avec un niveau manquant ou un intrus : compléter, conclure | OPH ; granite ou andésite à la place d'un niveau |
| G5 `indices-sens` | 2 | 6.1.1, 6.1.2, 6.2.5 | Une chaîne inventée, ses observations tirées : l'indice de convergence, l'indice d'océan fermé, l'intrus (forme 2026 N, question 1) | IND ; indice pétrographique donné pour tectonique |
| G6 `etapes` | 2 | 6.1.3 | Trois états datés, à ranger et à nommer (formes 2017 R, 2026 N) | OBD ; dates lues dans le mauvais sens ; étape sans phénomène nommé |
| G7 `quelle-chaine` | 2 | 6.1.1, 6.1.2 | Quatre observations tirées : subduction, obduction ou collision, avec l'observation qui tranche | COL ; observation commune aux trois |
| G8 `partie-un` | 1 | 6.1, 6.2 | Items officiels, mot pour mot, **aucun déjà posé dans la leçon** | ceux des sujets |

Rejets : deux couches de même motif côte à côte ; une coupe où deux types de chaînes restent défendables.

## 8. Faits, sources, simplifications

Pages ouvertes et lues le 25 décembre (`[V]`) ; `[S]` : extrait de recherche ou source faible.

| Fait | Étape | Source |
|---|---|---|
| Chenaillet, 2 634 m ; basaltes en coussins, gabbros, péridotites | 1, 33 | donnée du sujet 2023 R PC. Pas de complexe filonien au Chenaillet, seulement de rares filons [V : [EGU 2008](https://meetings.copernicus.org/www.cosis.net/abstracts/EGU2008/07896/EGU2008-A-07896.pdf)] : ne pas y placer « filons de dolérite » |
| Un coussin prouve l'eau (océan, lac, fonte d'un glacier), **pas à lui seul l'océan** | 1, 20, 23 | [V : [USGS](https://www.usgs.gov/observatories/calvo/news/dont-try-have-a-pillow-fight-these-pillows)]. C'est la pile entière qui signe un océan |
| Hall : étoffes de lin et de laine sous une porte chargée de poids, bouts rapprochés au maillet ; lu en 1812, publié en 1815 | 4 | [V : [mémoire](https://zenodo.org/record/2070157/files/article.pdf), [Waterloo](https://uwaterloo.ca/wat-on-earth/news/experimental-folding)] |
| Glaris : 250 à 300 Ma sur 35 à 50 Ma ; Escher, double pli, 1866 ; Bertrand, 1884, un seul chevauchement | 13 | [V : [swissinfo](https://www.swissinfo.ch/eng/climate-solutions/a-geological-window-on-the-past/7909528), [swisstopo](https://www.swisstopo.admin.ch/dam/de/sd-web/6Wvutoeg2AP5/HistoiredelaRecherche.pdf)] Bertrand n'était pas encore allé à Glaris en 1884 : [encyclopedia.com, « Albert Heim »](https://encyclopedia.com/people/history/historians-miscellaneous-biographies/albert-heim) ; il s'y rend en 1888 ([notice Lugeon](https://biblio.naturalsciences.be/rbins-publications/bulletin-de-la-societe-belge-de-geologie/063%20-%201954/bsbg_063_1954_necro_m_lugeon.pdf)) |
| Cassant en haut, ductile plus bas ; le calcaire quitte le domaine cassant à faible température et à pression modeste | 11 | [V : [Harbord, 2023](https://discovery.ucl.ac.uk/10175389/1/JGR%20Solid%20Earth%20-%202023%20-%20Harbord.pdf)]. Écrire « une dizaine de kilomètres, lentement » ; aucune limite nette, aucun seuil. Des couches peuvent aussi plisser moins bas |
| Anticlinal : les couches les plus anciennes au cœur ; il peut former une vallée | 6 | [S : [Anticline](https://en.wikipedia.org/wiki/Anticline)] |
| Pli-faille : le flanc inverse étiré est remplacé par une faille | 12 | [V : [OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/2082879/pli-faille)] |
| Triangles : du côté du bloc du dessus ; **ils ne donnent pas le sens du déplacement** | 16 | [V : [USGS](https://pubs.usgs.gov/of/1995/0525/report.pdf)] |
| Rif : les flyschs reposent sur le domaine externe, côté Afrique ; leur racine est au nord ; transport vers le sud-ouest | 17 | [V : [C. R. Géoscience, 2018](https://comptes-rendus.academie-sciences.fr/geoscience/articles/10.1016/j.crte.2018.05.006), [Universalis](https://www.universalis.fr/encyclopedie/maghreb-structure-et-milieu/5-les-maghrebides-chaine-alpine-de-l-afrique-du-nord/)]. L'écran dit « vers le sud », puis « plus exactement le sud-ouest ». La nature océanique du bassin est débattue : dire « mer profonde » |
| Oman : lithosphère océanique charriée sur la marge arabique au Crétacé supérieur, environ 550 km sur 150 km | 24 | [V : [Oxford](https://ora.ox.ac.uk/objects/uuid:e6e490be-e00e-4a67-afea-272f27b66e66)]. Aucune date à l'écran |
| Andes : la plaque Nazca plonge, volcans actifs ; plis et failles inverses | 24 | [V : [USGS](https://pubs.usgs.gov/gip/dynamic/understanding.html)] |
| Himalaya : croûte de 65 à 80 km ; ophiolites du Tsangpo | 24 | [V : [PMC524060](https://pmc.ncbi.nlm.nih.gov/articles/PMC524060), [PMC11197761](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11197761/)] |
| Une partie de la marge indienne est descendue à plus de 100 km (Tso Morari) | 22 | [S : [résumé AGU 2017](https://ui.adsabs.harvard.edu/abs/2017AGUFM.T33C0743D)]. D'où « résiste », jamais « ne peut pas plonger » |
| Nouvelle-Calédonie | 27 à 30 | le modèle du sujet, dit comme tel. Le plus haut sommet (mont Panié) n'est **pas** dans la nappe : ne pas l'associer aux péridotites |

**Histoire : deux places**, Hall (4) et Glaris (13). **Enrichissement, en fiche** : ophiolite de Bou Azzer, Anti-Atlas, environ 760 à 700 Ma selon les roches datées [S : [Archimer](https://archimer.ifremer.fr/doc/00636/74780)] ; ce n'est pas une
chaîne récente, le cadre parle de chaînes récentes. Haut Atlas : né en partie de la convergence Afrique-Europe [V : [Atlas](https://en.wikipedia.org/wiki/Atlas_Mountains)], sans ophiolite récente à montrer : ne pas l'appeler collision.
Un séisme (Agadir, Al Haouz) n'apparaît nulle part comme exemple ou comme effet.

**Simplifications dites à l'écran** : la poussée est horizontale ; les couches gardent leur aire ; l'histoire 2017 R est le modèle du sujet (les géologues discutent encore du détail de l'obduction calédonienne) ; le Chenaillet « obduit puis porté en altitude » est
le modèle du sujet 2023 R PC.

**Glossaire** : `anticlinal`, `synclinal`, `charniere`, `flanc`, `plan-axial`, `faille-inverse` (corrigé 2019 N), `faille-normale`, `pli-faille`, `chevauchement`, `nappe-de-charriage` (corrigé 2023 R), `klippe`, `fenetre`, `allochtone`,
`autochtone`, `ophiolite`, `dolerite`, `subduction`, `obduction`, `collision` (corrigé 2019 N), `suture`, `prisme-accretion` (corrigé 2022 R ; enseigné en leçon 2).

**Points ouverts**, hors de la leçon : les conceptions « + », à valider par un enseignant ; les épreuves 2023 N, 2016 R, 2019 R et 2025 R, à transcrire.

## 9. Ce que la critique du plan a changé (25 décembre)

Deux lecteurs neufs, pédagogie et fidélité au bac. Chaque constat a été vérifié sur le plan, sur la banque et sur les scans avant d'être suivi.

- **Réponses vendues.** `klippe` racontait la réponse ; `obduction` était donnée deux étapes plus tôt ; `ophiolite` était évidente après `colonne` ; l'énoncé de `glaris` disait « plus simple » ; `bac-probleme` tranchait l'énigme dès l'étape 4. Tous réécrits ou déplacés.
- **Mots avant leur enseignement.** Chevauchement (12), klippe et fenêtre (15), allochtone (16), suture (25) ; subduction, obduction, collision montrées avant d'être triées (3, 23, 24).
- **Règle B11.** L'énigme seule, puis les rappels, qui commencent par dire pourquoi on s'arrête.
- **Exploiter un document.** Deux cases, « Je lis… » puis « donc… », de l'étape 10 au bac (10, 17, 28, 31).
- **Capacités mal couvertes.** Les plis se classent (8) ; les déformations d'une chaîne de subduction sont montrées (24) ; le schéma vient en 9 (flèches) et en 35.
- **`bac-redige`.** 2023 R PC, question 2 : retirée des gabarits, coupe jamais montrée avant.
- **Corrigés complétés.** Plis (28), sédiments océaniques (31), 2022 R, II-3 et 2023 N PC sortis de la leçon.
- **Une croûte épaissie ne prouve pas seule une collision** : le corrigé de 2022 N, question 1, la donne aussi pour une zone de subduction. En 25, l'indice est « une croûte très épaisse, deux continents l'un contre l'autre ».
- **Trop long.** Sortent : `inverse` (vers G8), `himalaya`, `bac17-geste` (fondu dans 27), `bac23-arize`, `retour`.
