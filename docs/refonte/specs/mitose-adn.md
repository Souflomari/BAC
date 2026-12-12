# Spec v3 : l'information génétique, localisation, mitose, ADN et réplication (`svt/mitose-adn`)

> **Plan d'auteur** (43 étapes, 9 gabarits) pour la leçon pilote `/pilote/mitose-adn`, filières **SVT et PC**.
> Dans le programme, elle **précède** `/pilote/expression-genetique` et `/pilote/meiose`, construites avant
> elle : ce plan leur livre ce qu'elles supposent acquis (chromatide, centromère, phase S, quantité d'ADN) et
> n'enseigne rien de ce qu'elles enseignent. Fiche : bible **G1** (`docs/bible/04-svt.md`, l. 378-467).
> Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md).
> Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md). L'auteur suit ce plan ; il rédige les
> textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Tout nombre (quantités d'ADN, comptes de
> chromosomes et de chromatides, fractions de Meselson-Stahl, séquences) est **calculé** par
> `mitose-adn-outils.js`. **Aucun type de scène nouveau** : dix scènes, toutes copiées et adaptées (§3.2).

## Avant / après

| | Avant la leçon | Après la leçon |
|---|---|---|
| Ce qu'il sait | 46 chromosomes par cellule humaine, dans le noyau (2AC) ; un chromosome « en X » vu en photo | chromatide, centromère, chromatides sœurs ; mono- et bichromatidien ; G1, S, G2, mitose ; nucléotide, complémentarité A-T et G-C ; réplication semi-conservative ; yeux de réplication |
| Ce qu'il croit | qu'un chromosome a toujours la forme d'un X ; que diviser, c'est partager en deux moitiés ; que la mitose double l'ADN ; que chromatide et chromosome, c'est pareil ; que l'hérédité est portée par les protéines, ou « par toute la cellule » ; que les cellules d'un même individu ont des ADN différents | que le X est un chromosome **dupliqué et condensé** ; que la phase S copie et que la mitose partage ; que l'ADN double sans que le nombre de chromosomes change ; que chaque chromatide est une molécule d'ADN ; que chaque molécule fille garde un brin de la mère |
| Ce qu'il sait faire | réciter des noms de phases, sans les justifier | déduire du document que l'information est dans le noyau ; nommer une phase en **trois observations** (plaque ou pôles, une ou deux chromatides, nombre) ; tracer et lire la courbe d'ADN d'un cycle et y placer une cellule ; interpréter Griffith, Avery, Hershey-Chase ; écrire un brin complémentaire ; prédire les bandes de Meselson-Stahl à la génération *n* ; schématiser une phase de mitose et un fragment d'ADN ; répondre aux QCM de Partie I (G1, fin de S, mitose) |

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

Les deux cadres ont **le même libellé** pour chaque capacité (`svt-svt.yaml` l. 176-185, `svt-pc.yaml`
l. 164-173, page 10 dans les deux).

| Ids | Libellé | Où |
|---|---|---|
| `svt-svt 2.1.1`, `svt-pc 2.1.1` | Déduire la localisation de l'information génétique dans le noyau de la cellule à partir de l'analyse de données ; | partie 3 |
| `svt-svt 2.1.2`, `svt-pc 2.1.2` | Décrire et identifier les phases de la mitose ; | partie 2, bac |
| `svt-svt 2.1.3`, `svt-pc 2.1.3` | Construire et représenter le cycle cellulaire et déduire son rôle dans la stabilité de l'information génétique ; | partie 6 (figure-clé), retour, bac |
| `svt-svt 2.1.4`, `svt-pc 2.1.4` | Déduire le rôle des chromosomes dans la transmission de l'information génétique d'une cellule à une autre à partir de l'exploitation des données de l'observation et de l'expérimentation ; | énigme, parties 2 et 3 (`chromosomes-role`) |
| `svt-svt 2.1.5`, `svt-pc 2.1.5` | Déterminer la nature chimique du matériel génétique à partir de l'exploitation de données de l'observation et de l'expérimentation afin d'appliquer le raisonnement scientifique (formuler un problème, proposer et éprouver / vérifier une hypothèse, proposer un protocole expérimental…) ; | partie 4 |
| `svt-svt 2.1.6`, `svt-pc 2.1.6` | Montrer / Mettre en évidence la relation entre les chromosomes et la molécule d'ADN ; | parties 5 et 7 |
| `svt-svt 2.1.7`, `svt-pc 2.1.7` | Montrer / Mettre en évidence le rôle de la réplication de l'ADN dans la stabilité de l'information génétique ; | partie 8, retour |
| `svt-svt 2.1.10`, `svt-pc 2.1.10` | Réaliser des schémas en relation avec les phases de la mitose et des schémas en relation avec la nature chimique du matériel génétique. | `ordre-phases`, `cycle-roue` (M), gabarits 1, 6, 8 |

Connaissances du cadre (identiques, p. 10) : « Localisation de l'information génétique dans le noyau de la
cellule ; » (PC : « La localisation… ») ; « Le rôle des chromosomes dans la transmission de l'information
génétique d'une cellule à une autre : ○ Les phases de la mitose chez la cellule végétale et la cellule
animale ; ○ Le cycle cellulaire. » ; « La nature chimique du matériel génétique : ○ Composition et structure
des chromosomes et de l'ADN ; ○ Mécanisme de réplication de l'ADN. »

### 1.2 Ce que les leçons suivantes font déjà (vérifié dans le code)

- **`expression-genetique`** (`expression-genetique-moteur.js`) : `chromosome` et `gene` (zoom cellule →
  ADN), **`nucleotide`** et **`double-brin`** (nucléotide, quatre bases, A-T et G-C, brins 5′/3′
  antiparallèles), puis transcription, code, traduction, mutation. **Ici** : `2.1.8` et `2.1.9` ne sont pas
  enseignés ; la structure de l'ADN l'est (elle est au cadre en `2.1`, « Composition et structure »), en deux
  étapes seulement (`nucleotide`, `complementaire`), sans 5′/3′ ni ARN. Voir §10 q. 6.
- **`meiose`** (`meiose-moteur.js`) : `v-savoir` (le X, chromosome dupliqué), `sav-chromatides` (phase S, scène
  `division`, `rep` 0 → 1), `interphase` (2q → 4q), la courbe `adn` en mode mitose, le mot
  [[bichromatidien]], la vignette « mitose : un par un » de `metaphase1`. **Ici** : rien de la méiose, des
  homologues appariés, des tétrades, des brassages. Les deux homologues restent colorés (père `k-a`, mère
  `k-ink`) **sans jamais s'apparier** : c'est ce que `meiose` opposera à la mitose.
- **Convention de quantité d'ADN** : celle de la méiose, décision 3 du 2026-11-23 (`meiose-…md` §9) : « le
  gamète vaut q (2q → 4q → 2q → q), partout. La future leçon sur le cycle cellulaire s'aligne sur cette
  convention. » Ici : **G1 = 2q, G2 = 4q, cellule fille = 2q**. La fiche G1 et la demande écrivent
  « q → 2q → q » : écart signalé, §10 q. 1.

### 1.3 Hors périmètre

`2.1.8`, `2.1.9` (leçon `expression-genetique`) ; méiose, fécondation, brassages, caryotype (`meiose`) ; génie
génétique (`svt-svt 2.3`, SVT seule) ; sous-stades de la prophase, prométaphase ; fragments d'Okazaki, brin
continu et discontinu, sens 5′ → 3′ de l'ADN polymérase, enzymes autres que l'ADN polymérase ; règles de
Chargaff (aucune source dans la bible, à vérifier si un sujet les demande) ; durées des phases ; points de
contrôle du cycle et cancer (bible, « Pour aller plus loin », à vérifier) ; longueur de l'ADN d'une cellule
(bible : « à vérifier avant de citer un chiffre ») ; la dénaturation par la chaleur de Meselson-Stahl (non
vérifiée, §9.3). Watson, Crick, Franklin et la photo 51 : une fiche de mot, pas une place d'histoire.

### 1.4 Filières

| | SVT | PC | SM-A |
|---|---|---|---|
| Capacités | `svt-svt 2.1.1-2.1.7`, `2.1.10` | `svt-pc 2.1.1-2.1.7`, `2.1.10` (même texte) | **absente** du cadre SM-A (bible G1 ; `svt-sma 2.1` porte la variation et la statistique) |
| Poids | domaine 2 : 18 % (`poids_page` 10) ; génétique 45-50 % de l'épreuve (bible, C-S1 p. 22) | domaine 2 : 25 % (`svt-pc.yaml` l. 151) | |
| Formes vues | Partie I : QCM 2020 R (mitose), 2024 N et 2021 N (bible, non transcrits) | Partie I : QCM 2024 R (G1, fin de S) ; **2026 N** Griffith, Avery, Hershey-Chase, 5 pts (bible, non transcrit) | |
| Prérequis propres | isotopes : leçon de physique `noyaux` (à vérifier : vue avant cette leçon dans l'année) | idem | |

Une seule leçon, déclarée pour **SVT et PC** en entier ; aucun parcours par filière.

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `enigme`).** Toutes les cellules d'un corps viennent d'une seule, l'œuf, par divisions
successives ; une cellule de la peau et un neurone ont les mêmes 46 chromosomes. La scène `mitose` montre une
cellule à **2n = 4** (on note 2n le nombre de chromosomes ; la figure en dessine quatre pour qu'on les
suive). Elle va se diviser en deux. **Pari : combien de chromosomes recevra chaque cellule fille ?** La
révélation joue la division entière et compte : 4 et 4. `apres` (en `fort`) : **trois questions restent
ouvertes : partager en deux sans perdre la moitié, comment ? Est-ce bien les chromosomes qui portent
l'information, et de quoi est-elle faite ? Comment la copie peut-elle être exacte ?**

**Le retour (partie 9).** `retour-enigme` : la phase S copie chaque molécule d'ADN (chaque chromosome a alors
deux chromatides identiques), l'anaphase en donne une à chaque pôle : chaque fille reçoit une copie complète.
La question 2 est résolue aux parties 3 et 4 (noyau, chromosomes, ADN), la 3 à la partie 8 (chaque brin sert
de modèle). `memes-adn` ferme la boucle de l'énigme : neurone et cellule de peau ont le même ADN.

Fil rouge : « **la phase S copie, la mitose partage** ».

---

## 3. La chaîne des idées

1. Ce qu'on sait : 46 chromosomes, dans le noyau → 2. l'énigme : une cellule se divise, chaque fille garde
autant de chromosomes que la mère → 3. au début de la division, chaque chromosome a **déjà** deux chromatides
identiques ; la mitose les aligne un par un, sépare les chromatides, partage : **elle ne copie pas** ;
quatre phases qui se reconnaissent ; la cellule végétale se partage par une cloison → 4. qui commande ? le
noyau (greffes d'acétabulaire) ; dans le noyau, les chromosomes sont les seuls à être copiés puis partagés un
exemplaire chacun → 5. de quoi est faite l'information ? Griffith (un principe transformant), Avery (c'est
l'ADN), Hershey-Chase (seul l'ADN entre) → 6. un chromosome = ADN + protéines ; une chromatide = **une**
molécule d'ADN, condensée ou non → 7. on mesure l'ADN d'une cellule au fil du temps : il double en phase S,
**sans** que le nombre de chromosomes change ; la condensation ne change pas la quantité ; la chute est le
partage ; le cycle G1, S, G2, mitose ; la stabilité → 8. la molécule : nucléotides, A-T, G-C, deux brins →
9. comment la copier ? trois modèles ; Meselson et Stahl tranchent : semi-conservative ; l'ADN polymérase,
les yeux de réplication ; deux molécules filles identiques → 10. retour à l'énigme → 11. le bac.

**Pourquoi cet ordre.** L'énigme porte sur le partage : on regarde d'abord la division (partie 2). Elle montre
des chromosomes déjà doubles : « qu'est-ce qui a été doublé ? » appelle la nature de l'information (parties 3
à 5) ; une fois l'ADN identifié, on peut le **mesurer** (partie 6, figure-clé), puis expliquer **comment** il
se copie (parties 7-8). La courbe d'ADN vient donc après Avery et Hershey-Chase, et non avant.

**Figure-clé : « la courbe et le chromosome »** (scène `cycle`, 8 étapes, un changement par étape ; le
chromosome dessiné au-dessus du point courant, image-clé de la bible G1) : `g1` (le point en G1, à 2q ; le
chromosome caché ; Q) · `phase-s` (**pari 1** : la courbe monte, le chromosome montre des yeux de
réplication puis deux chromatides) · `g2-compte` (le point avance en G2, à 4q ; Q) · `ou-mitose` (**pari 2** :
la suite de la courbe apparaît sans étiquette ; la révélation surligne la mitose) · `condensation` (le point
entre en mitose, le chromosome se condense en X ; Q) · `chute` (la courbe redescend, le chromosome se sépare
en deux chromatides ; Q) · `g1-fille` (le point en G1 d'une fille, chromosome décondensé, une chromatide) ·
`rappel` (le point revient en métaphase ; V, la pause). Deux paris de prédiction, cinq questions.

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | La division | Division | 6 |
| 3 | Qui commande ? | Noyau | 3 |
| 4 | De quoi est faite l'information | Molécule | 4 |
| 5 | Le chromosome | Chromosome | 2 |
| 6 | La vie d'une cellule | Cycle | 9 (dont `rappel`) |
| 7 | La molécule d'ADN | ADN | 2 |
| 8 | La copie | Copie | 5 |
| 9 | Retour à l'énigme | Retour | 2 |
| 10 | Au bac | Bac | 7 |
| 11 | Bilan | Bilan | 1 |

Les titres ne donnent aucune réponse (« La division », pas « La mitose partage » ; « Qui commande ? », pas
« Le noyau » au titre long ; « De quoi est faite l'information », pas « L'ADN »).

**43 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite : 1 V · 2 P · 3 Q · 4 P · 5 Q · 6 – · 7 M · 8 Q · 9 P · 10 Q · 11 Q · 12 P ·
13 P · 14 P · 15 Q · 16 – · 17 Q · 18 Q · 19 P · 20 Q · 21 P · 22 Q · 23 Q · 24 – · 25 M · 26 V · 27 – · 28 Q ·
29 – · 30 P · 31 Q · 32 – · 33 Q · 34 Q · 35 Q · 36 Q · 37 Q · 38 Q · 39 P · 40 D+Q · 41 Q · 42 Q · 43 –.
**A7** : la plus longue suite sans pari, « Vérifie » ni question est de 2 (`telophase` puis `ordre-phases` ;
`g1-fille` puis `cycle-roue`). **A6** : aucune option « je ne sais pas ». **A8** : `rappel` est l'étape
**26 sur 43 (60 %)**, à la frontière des parties 6 et 7 ; le texte propose la pause.

### 3.2 Les scènes

Toutes copiées dans les fichiers de la leçon (les leçons ne partagent pas de fichier de scène, précédent :
`transmission-scenes-e.js`) ; aucune importée.

| Scène | Origine (fichier, fonction) | Étapes |
|---|---|---|
| `zoom` | copie de `expression-genetique-scenes-a.js`, `scene('zoom')` (4 panneaux : cellule, noyau, chromosome, ADN), sans le mode gènes (`gv`, `gn`, `hl` retirés) | 1, 16, 17, 35 |
| `mitose` | **copie adaptée de `division`** (`meiose-scenes-d.js`, `scenesD`), voir ci-dessous | 2-6, 8, 11, 34, 38 |
| `cycle` | copie adaptée de `adn` (`meiose-scenes-b.js`, `scene("adn")`, mode `mit:1`, tableau `MITOSE`) | 18-24, 26, 36, 37 |
| `schema` | copie adaptée de `schema` (`meiose-scenes-c.js`) et de `REPERES` ; cellules par `dessinCellule` copiée | 7, 25 |
| `table` | copie de la structure de `table` (`meiose-scenes-b.js`) : lignes révélées une à une, contenu remplacé par des documents | 9, 10, 12-15 |
| `nucleo` | copie de `expression-genetique-scenes-a.js`, `scene('nucleo')` (avec `pentagone`), inchangée | 27 |
| `replic` | copie adaptée de `trans` (`expression-genetique-scenes-b.js`) | 28, 29, 32, 33 |
| `densite` | copie adaptée de `rule` (`logarithme-moteur.js`, `scene('rule')`) | 30, 31 |
| `bac` | copie adaptée de `bac` (`meiose-scenes-c.js`) | 39-42 |
| `end` | copie de `end` (`meiose-scenes-c.js`) | 43 |

**`mitose` : le dessin des chromosomes de la méiose, copié et adapté.** On copie
`web/src/components/pilote/meiose-scenes-d.js` **en entier** dans `mitose-adn-scenes-a.js` : la fonction
`scenesD` (renommée `scenesA`), la scène `division` (renommée `mitose`), les fonctions `cle`, `pos`, `arcD`,
`mkChrom`, `ln`, `setL`, `lerp`, `clamp`, `lisse`, `bump`, et les constantes `CY`, `PL`, `SPR`, `BUL`, `WCH`,
`Y0`, `Y1`, `CHR`, `DISP`. C'est la scène portée depuis la maquette d'Antigravity (`MaquetteMeiose.tsx`,
`ChromosomeBichromatidien`) : deux chromatides en arcs, **un** centromère, le fuseau (pôles et une fibre par
chromatide), la plaque en pointillé. Du fichier `meiose-outils.js`, on copie dans `mitose-adn-outils.js`
`etat` et `lignesCompteur`, **réécrits pour la mitose** (`etatMitose(u)`).

Adaptations (mitose : **2n, aucun appariement, une seule division**) :
1. **Un seul paramètre `u`, paliers nommés partagés avec `cycle`** (M3), dans `outils` : 0 G1 (une chromatide,
   noyau entier) · 1 fin de phase S (deux chromatides ; remplace `rep`) · 2 G2 · 3 prophase (condensation,
   l'enveloppe s'efface, les deux pôles apparaissent) · 4 métaphase · 5 anaphase · 6 télophase (deux cellules)
   · 7 G1 des deux filles (enveloppes refaites, chromosomes décondensés, trait plus fin).
2. **`cle(c, k)` réécrite** : plus de tétrades (`BIV` retiré) ; en métaphase, les **quatre** chromosomes ont le
   centromère **sur** la plaque (x = `PL`), empilés à des hauteurs calculées ; leurs deux chromatides de part
   et d'autre de la plaque, chacune reliée à **son** pôle (le code des fibres de la division II, `fib[0]`,
   `fib[1]`, appliqué à une seule paire de pôles `polI`). Le centromère se clive à u > 4,5 (au lieu de u > 4
   pour la division II) ; jamais avant.
3. **Longueurs réduites** pour que quatre chromosomes tiennent sur une plaque de `Y0` à `Y1` : proposition
   `LG` = 50, `LP` = 34 (au lieu de 70 et 48), espacement calculé ; **à vérifier sur capture**, à 390 px.
4. **Retirés** : `tet` et `tetR`, `o` et `SW` (orientation), `gam`, `cmp`, `frz` (frise 2n → n), `PII` (pôles
   de la division II), `mit` et le groupe `MG` (la vignette : la scène entière est une mitose). La vignette
   n'est **pas** reprise : elle couche les chromosomes en travers de la plaque, chromatides l'une au-dessus de
   l'autre ; la figure animée doit les tourner chacune vers un pôle.
5. **Gardés** : les couleurs (père `k-a`, mère `k-ink`), `al` (inutilisé par défaut), `cnt`, le partage d'une
   cellule en deux (le calcul `R`, `s1` de la division I, déplacé à u 5,65 → 6).
6. **`cnt` réécrit** par `etatMitose(u)` : « 4 chromosomes · 4 chromatides · ADN : 2q » (G1) ; « 4 · 8 · 4q »
   (fin de S à métaphase) ; à l'anaphase, **« vers chaque pôle : 4 chromosomes à 1 chromatide »** (jamais
   « 8 chromosomes dans la cellule », §10 q. 9) ; puis « dans chaque cellule : 4 · 4 · 2q ».
7. **Ajoutés** : `veg` (cellule végétale : contour rectangulaire épais `k-ink`, la paroi ; à la télophase, une
   cloison `k-ink` naît au milieu et s'étend vers les bords, au lieu de l'étranglement) ; `nm` (0 retire le
   nom de la phase du sous-titre, pour `metaphase` et `anaphase` ; M9).
8. **Titre** : « Mitose d'une cellule à 2*n* = 4 » ; sous-titre par palier (`SOUS(u)` réécrit).

**`cycle` (copie adaptée de `adn`).** Garde les axes, `Yv`, la graduation, le tracé de `MITOSE`, la classe des
étiquettes sous l'axe. Change : graduations **2q et 4q** seulement ; la courbe descend dans la moitié basse
(axe à y ≈ 600, 4q à y ≈ 360) ; le palier haut est coupé en **G2** puis **mitose** ; la chute est placée à la
fin de la mitose (télophase). Ajoute : `u` (mêmes paliers que `mitose`) qui pose un **point** sur la courbe ;
`chr` (0/1) : au-dessus du point, dans la moitié haute, **un** chromosome dessiné avec `arcD` et `mkChrom`
copiés de `mitose` : filament fin à une chromatide (G1), filament avec deux ou trois **yeux de réplication**
en `k-a` (phase S), deux chromatides fines jointes au centromère (G2), X condensé (prophase, métaphase), deux
chromatides séparées (anaphase), une chromatide fine (G1 fille) ; `vis` (0 : la courbe s'arrête au point ;
1 : la suite est tracée, sans étiquette) ; `lab` (0 à 3 : aucune, G1, + S et G2, + mitose) ; `hl` (surligne le
segment « mitose » en `k-a`). Sous-titre : « en *q*, celle d'un spermatozoïde ou d'un ovule ». **Caché jusqu'à
la réponse** : le chromosome (`chr`), les étiquettes de phase non encore nommées, le surlignage.

**`schema` (copie adaptée).** Contrôle `ctl:'schema'` et `need` copiés du moteur de la méiose. Deux modes :
`phases`, quatre cellules dans le désordre (`REPERES` : anaphase, prophase, télophase, métaphase), dessinées
par `dessinCellule` copiée dans `outils`, où l'on ajoute deux phases à `mitose-meta` et `mitose-ana`
existantes : `mitose-pro` (2n chromosomes en X épars, contour du noyau en pointillé) et `mitose-telo` (deux
cellules, 2n chromosomes à une chromatide chacune) ; `cycle`, un anneau de quatre arcs numérotés à légender
(G1, S, G2, mitose), angles calculés, mention « durées non à l'échelle ».

**`replic` (copie adaptée de `trans`).** Garde les barreaux, les lettres, l'ouverture `open`, le rectangle de
l'enzyme (classe `eg-enz`). Une séquence de 12 paires calculée par `outils` (pas HBB). Retire l'ARN (`mg`), U,
les noms « brin transcrit / non transcrit », les flèches de lecture. Ajoute : `cmp` (le brin du bas caché
jusqu'à la réponse) ; à l'ouverture, **deux** brins neufs en `k-a`, chacun en face d'un brin ancien en `k-ink`,
deux enzymes « ADN polymérase » ; `two` (les deux molécules filles côte à côte, chacune un brin ancien, un
neuf) ; `mod` 0, 1, 2 avec `bars:1` (les brins en barres de couleur, pas en lettres : modèles conservatif,
semi-conservatif, dispersif, deux molécules filles par modèle).

**`densite` (copie adaptée de `rule`).** Le corps de la règle devient une **bande de lecture horizontale**
« densité de l'ADN », trois repères nommés : léger (¹⁴N), intermédiaire, lourd (¹⁵N), positions calculées,
schématiques (aucune densité chiffrée). Une rangée par génération (`g` : 0 à 3 rangées), à la manière des
bandes photographiées ; épaisseur de chaque bande proportionnelle à la part de l'ADN (calculée : hybrides
2/2ⁿ, légères 1 − 2/2ⁿ). Retire les graduations logarithmiques et l'équation ; le curseur glissant (`cg`,
`drag`) est **désactivé par défaut** (§10 q. 4).

**`bac` (copie adaptée).** Document 1 : une courbe d'ADN en **UA**, valeurs calculées (G1 = 10 UA, G2 = 20 UA,
« exercice type ») ; document 2 : trois cellules a, b, c d'un animal à 2n = 6 (`mitose-pro`, `mitose-meta`,
`mitose-ana`) ; `e1` la grille d'observation (`decrit` copié et étendu aux phases de mitose) ; `e2` les marques
sur la courbe. `ex2` : le second exercice, un tableau des bandes aux générations 0 à 3, dessiné par la scène.

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| quantité d'ADN | 2*q* (G1), 4*q* (G2), *q* = un spermatozoïde ou un ovule | décision 3 de `meiose` (§9) ; bible T1 ; **à vérifier** sur un sujet (§9.3) |
| quantité d'ADN, documents | UA, valeurs calculées | forme des sujets (bible G1, « courbes de quantité d'ADN par cellule ») |
| nombre de chromosomes | 2*n* = 4 (figure) ; 2*n* = 46 (Homme) | `meiose` ; bible T5 |
| état du chromosome | monochromatidien, bichromatidien ; condensé, non condensé | QCM PC 2024 R (transcrit, vérifié) |
| isotopes | ¹⁵N, ¹⁴N ; ³²P, ³⁵S | bible G1 ; [V] pages Meselson-Stahl, Hershey-Chase |
| phases | G1, phase S, G2 ; prophase, métaphase, anaphase, télophase | « phase G₁ de l'interphase », « phase S de l'interphase » : QCM PC 2024 R |
| brins | lettres A, T, G, C, de gauche à droite ; brin ancien `k-ink`, brin neuf `k-a` | leçon ; pas de 5′/3′ ici (`expression-genetique`) |

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché → Après** = ce que la scène garde jusqu'à la réponse, puis
montre. ✓ juste ; ✗ leurre → conception (nom du §5). Les options d'une même question ont la même forme.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ dans le noyau, 46 · ✗ dans le cytoplasme, 46 (« l'information est partout dans la cellule ») · ✗ dans le noyau, 23 (cellule et gamète confondus) | `zoom`, z 0 → 2 (cellule, noyau) ; « Où sont les chromosomes d'une cellule humaine, et combien ? » | rien de caché ; réussi du premier coup : bouton « Passer à l'énigme » (`ctl:'saut'`, comme `meiose`) |
| `enigme` P | « 2 : chacune reçoit la moitié » · « 4 : chacune autant que la mère » · « cela dépend du hasard du partage » | `mitose`, u 0, `cnt:0`, `nm:0` ; texte : l'œuf, les 46 chromosomes de toutes les cellules, 2n ; « Combien de chromosomes recevra chaque fille ? » | u 0 → 7, puis `cnt:1` : « 4 » et « 4 ». `apres` : les trois questions du §2, en `fort` |

### Partie 2 : la division (scène `mitose`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `prophase` Q | ✓ deux chromatides identiques, unies par un centromère · ✗ deux chromosomes collés : il y en a donc 8 (chromatide et chromosome confondus) · ✗ deux chromatides, une du père, une de la mère (chromatides sœurs prises pour homologues) | u 2 → 3 (condensation) ; `cnt:0` ; texte : les chromosomes deviennent visibles, l'enveloppe s'efface | `cnt:1` « 4 chromosomes · 8 chromatides » ; fiches [[chromatide]], [[centromere]], [[bichromatidien]] |
| `metaphase` P | « un par un, sur une même ligne » · « par paires, les deux d'une même couleur côte à côte » · « en désordre » | u 3 ; `nm:0` ; les deux couleurs visibles ; « Ils gagnent le milieu de la cellule : comment s'y placent-ils ? » | u 3 → 4 : alignés un par un, centromère sur la plaque ; fiches [[plaque-equatoriale]], [[fuseau]]. Retour de « par paires » : « Les deux chromosomes d'une même couleur restent séparés : aucun appariement en mitose. » |
| `anaphase` Q | ✓ les deux chromatides de chaque chromosome · ✗ les deux chromosomes de chaque paire (« diviser, c'est prendre la moitié ») · ✗ les chromosomes, partis au hasard vers un pôle ou l'autre (« partage au hasard ») | u 4, `nm:0` ; « Que va séparer l'anaphase ? » | u 4 → 5 : le centromère se clive ; `cnt` « vers chaque pôle : 4 chromosomes à 1 chromatide » |
| `telophase` – | | u 5 → 7 : deux cellules, enveloppes refaites ; `fort` : « La mitose partage : elle ne copie pas. » ; fiche [[monochromatidien]] | |
| `ordre-phases` M | `ctl:'schema'`, `need` : 4 légendes ; légende fausse : indice « Sur la plaque ou vers les pôles ? Une ou deux chromatides ? » | `schema`, mode `phases`, quatre cellules dans le désordre | chaque légende posée ; `apres` : « Trois observations décident d'une phase. » |
| `vegetale` Q | ✓ une cloison se construit au milieu, entre les deux noyaux · ✗ elle s'étrangle au milieu, comme une cellule animale (« végétale et animale se divisent pareil ») · ✗ elle garde deux noyaux, sans se partager (paroi crue indivisible) | `mitose`, `veg:1`, u 5,9 (fin d'anaphase) ; « Une cellule de pointe de racine a une paroi rigide. Comment se partage-t-elle ? » | u → 7 : la cloison s'étend. Libellé exact **à vérifier** (§9.3) |

### Parties 3 et 4 : qui commande, de quoi est faite l'information (scène `table`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `acetabulaire` P | « celle de l'espèce du pied, où est le noyau » · « reste celle de son espèce » · « un mélange des deux » | `table`, `doc:'acet'` : une algue faite d'**une seule** cellule, un seul noyau, dans le pied ; espèce 1, chapeau en disque ; espèce 2, chapeau découpé ; on échange les chapeaux de deux individus d'espèces différentes. « Peu à peu, chaque chapeau prend la forme… » ; aucun nom, aucune date | colonne « résultat » : chaque chapeau prend la forme de l'espèce du pied [S] |
| `noyau-conclusion` Q | ✓ l'information qui commande la forme est dans le noyau · ✗ dans le cytoplasme, la plus grande partie de la cellule (taille prise pour rôle) · ✗ moitié dans le noyau, moitié dans le cytoplasme (« mélange ») | le tableau, résultat visible | `apres` : ligne de copie « Le chapeau prend la forme de l'espèce qui fournit le noyau : l'information qui commande la forme est dans le noyau. » (forme indicative) |
| `chromosomes-role` Q | ✓ chacun est copié, puis chaque fille en reçoit un exemplaire · ✗ ils sont dans le noyau, comme tout le contenu du noyau (localisation prise pour preuve) · ✗ le cytoplasme est partagé aussi : il porte autant l'information (partage confondu avec copie exacte) | `mitose`, u 5 (anaphase), `cnt:1` ; « Dans le noyau, qu'est-ce qui désigne les chromosomes comme porteurs de l'information ? » | `apres` : « Les chromosomes transmettent l'information d'une cellule à ses filles. » (`2.1.4`) |
| `griffith` P | « elle vit : aucune des deux ne tue seule » · « elle meurt, et son sang contient des S vivants » · « elle meurt, mais son sang ne contient que des R » | tag « 1928 · Griffith » ; `doc:'griffith'`, trois lignes : R vivants → vit ; S vivants → meurt ; S tués par la chaleur → vit ; quatrième ligne : S tués + R vivants → ? | « elle meurt » ; des S vivants dans le sang [V]. `apres` : « Quelque chose des S morts a transformé des R : un [[principe-transformant|principe transformant]]. » |
| `avery` P | « les protéines » · « l'ADN » · « les deux : il faut les deux » | tag « 1944 · Avery, MacLeod, McCarty » ; `doc:'avery'` : un extrait de S tués qui transforme les R ; on y détruit une sorte de molécule à la fois ; « La transformation disparaît quand on détruit… » | protéines détruites : transformation gardée ; ADN détruit : perdue [V] |
| `hershey-chase` P | « surtout dans le culot, avec les bactéries » · « surtout dans le surnageant, avec les enveloppes » · « à moitié dans chacun » | tag « 1952 · Hershey et Chase » ; `doc:'hc'` : un virus de bactérie (fiche [[bacteriophage]]) ; lot 1 : protéines au ³⁵S ; lot 2 : ADN au ³²P ; un mixeur détache les enveloppes, la centrifugation sépare culot et surnageant ; « Où est le ³²P ? » | ³²P surtout dans le culot (environ 80 %), ³⁵S dans le surnageant [V] ; fiche [[isotope]] |
| `adn-support` Q | ✓ l'ADN, seul à entrer dans la bactérie · ✗ les protéines, plus variées, donc plus aptes (obstacle historique, bible) · ✗ les deux, puisque le virus a besoin des deux | le tableau complet | `apres` : « L'information génétique est portée par l'ADN. » (`fort`) |

### Partie 5 : le chromosome

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `chromatine` – | | `zoom` z 2 → 4 : chromosome, puis ADN ; texte : un chromosome = ADN + protéines ; en interphase, l'ADN est déroulé (fiche [[chromatine]]) ; en division, condensé | |
| `une-molecule` Q | ✓ une seule, très longue, repliée · ✗ une par gène : des centaines (gène pris pour molécule) · ✗ deux, comme les deux bras d'un X (X pris pour la règle) | panneau « chromosome » non dupliqué ; « Une chromatide contient combien de molécules d'ADN ? » | `apres` : « Une chromatide = une molécule d'ADN. Un chromosome à deux chromatides en porte deux, identiques. » |

### Partie 6 : la vie d'une cellule (figure-clé, scène `cycle`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `g1` Q | ✓ une chromatide, en long filament · ✗ deux chromatides, en X (« toujours un X ») · ✗ deux chromatides, en filament (copie supposée faite) | u 0, `vis:0`, `lab:1` (G1), `chr:0` ; la courbe : un point à 2*q* ; texte : une cellule née d'une mitose, convention *q* | `chr:1` : le filament |
| `phase-s` P | **rédigée au §8.1** | | |
| `g2-compte` Q | ✓ 4, chacun à deux chromatides · ✗ 8, à une chromatide chacun (2n et quantité d'ADN confondus) · ✗ 8, à deux chromatides chacun (doublé deux fois) | u 2, `lab:2` ; le point à 4*q* ; le chromosome à deux chromatides fines ; « Combien de chromosomes ? » | `apres` : « L'ADN double, le nombre de chromosomes ne change pas. » |
| `ou-mitose` P | « sur la montée » · « à la fin du palier haut, jusqu'à la chute » · « sur le palier bas, après la chute » | u 2, `vis:1` : la suite de la courbe tracée, **sans** étiquette ; « Où placer la mitose sur cette courbe ? » (bible G1) | `hl:1`, `lab:3`. Le retour de « sur la montée » nomme « la mitose double l'ADN » |
| `condensation` Q | ✓ sa forme : le même ADN, replié, devient visible · ✗ sa quantité : un X contient deux fois plus d'ADN (condensation prise pour copie ; « la mitose double l'ADN ») · ✗ leur nombre : chaque X compte pour deux chromosomes (chromatide et chromosome) | u 3 → 4, le chromosome se condense en X ; la courbe (tracée depuis `ou-mitose`) reste plate à 4*q* : l'élève peut s'en servir pour raisonner ; « Que change la condensation ? » | `apres` : fiche [[mitose]] (du grec « fil ») |
| `chute` Q | ✓ 4 chromosomes à une chromatide, 2*q* · ✗ 2 chromosomes à deux chromatides, 2*q* (« la moitié ») · ✗ 4 chromosomes à deux chromatides, 2*q* (rien de séparé ; 2*q* incohérent : retour par le calcul) | u 5 → 6 : la courbe redescend ; le chromosome caché (`chr:0`) ; « Chaque cellule fille contient… » | `chr:1` : une chromatide |
| `g1-fille` – | | u 7 : `fort` « Chaque fille a autant de chromosomes et d'ADN que la mère en G1 : l'information est stable. » (`2.1.3`) | |
| `cycle-roue` M | `ctl:'schema'`, mode `cycle`, `need` : 4 légendes (G1, S, G2, mitose) | anneau, quatre arcs numérotés | légendes posées ; fiche [[cycle-cellulaire]] |
| `rappel` V | ✓ 4 chromosomes à deux chromatides, 4*q* · ✗ 8 chromosomes à une chromatide, 4*q* (chromatide et chromosome) · ✗ 4 chromosomes à une chromatide, 2*q* (X oublié) | `cycle`, u 4 (métaphase), `chr:0` ; « Mi-parcours, le bon moment pour une pause. » ; « Une cellule à 2n = 4, en métaphase, contient… » | `chr:1`. Mêle les parties 2, 5 et 6 |

### Parties 7 et 8 : la molécule d'ADN, la copie

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `nucleotide` – | | `nucleo` : `nu`, `n:4`, `pr:2` ; nucléotide = phosphate, désoxyribose, base ; A-T, G-C ; deux brins, enroulés en double hélice (fiche [[double-helice]]) | |
| `complementaire` Q | ✓ la séquence complémentaire (calculée) · ✗ la même séquence (complémentaire pris pour identique) · ✗ A face à G, T face à C (règle d'appariement fausse) | `replic`, `cmp:0` : brin du haut, 6 bases tirées par `outils` | `cmp:1` |
| `trois-modeles` – | | `replic`, `bars:1`, `mod` 0 → 2 : trois façons de copier, brins anciens `k-ink`, neufs `k-a` ; aucun nom de savant | |
| `meselson-1` P | « deux bandes, une lourde et une légère » · « une seule bande, intermédiaire » · « une seule bande, légère » | tag « 1958 · Meselson et Stahl » ; `densite`, `g:0` : une bande lourde ; texte : ¹⁵N, puis ¹⁴N le temps d'une copie | `g:1` : une bande intermédiaire [V] ; retours : le conservatif est écarté ; semi et dispersif restent |
| `meselson-2` Q | **rédigée au §8.2** | | |
| `replication` – | | `replic`, `open` 0 → 1, `n` 0 → 12 : deux ADN polymérases, un brin neuf en face de chaque brin ancien ; texte : la copie commence en de nombreux points, les [[oeil-de-replication|yeux de réplication]] s'agrandissent et se rejoignent | |
| `deux-filles` Q | ✓ identiques entre elles et à la molécule mère · ✗ complémentaires l'une de l'autre (brin complémentaire pris pour molécule complémentaire) · ✗ l'une ancienne, l'autre neuve (modèle conservatif, déjà écarté) | `replic`, fin de copie, `two:0` | `two:1` : les deux molécules côte à côte |

### Partie 9 : retour à l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `retour-enigme` Q | ✓ en phase S, chaque ADN est copié ; l'anaphase en donne une copie à chaque fille · ✗ la mitose double l'ADN, puis le partage entre les filles · ✗ chaque fille reçoit la moitié, puis la recopie | `mitose`, u 0 ; texte renvoie au pari `enigme` (« Tu avais parié… », forme de `orientation` dans `meiose`) | u 0 → 7 rejoué, `cnt:1` ; `fort` : « Les questions de l'énigme sont résolues. » |
| `memes-adn` Q | ✓ le même : toutes deux viennent de l'œuf, par mitoses · ✗ différent, puisqu'elles font des choses différentes (bible G1) · ✗ le même nombre de chromosomes, mais pas les mêmes gènes | `zoom` z 1 ; « Un neurone et une cellule de la peau d'une même personne ont-ils le même ADN ? » | `apres` : « Elles n'utilisent pas les mêmes gènes : c'est la leçon suivante. » |

### Partie 10 : au bac (B6). Voir §6.

### Partie 11 : `fin`

Scène `end` : cinq lignes (la phase S copie, la mitose partage ; quatre phases, trois observations ;
2*q* → 4*q* → 2*q*, le nombre de chromosomes ne change pas ; l'information est l'ADN, une chromatide = une
molécule ; semi-conservative). Paris rappelés : `enigme`, `phase-s`, `ou-mitose`, `meselson-1`. Renvoi piège
par piège (B7) : chromatide et chromosome → gabarit 2 ; la mitose double l'ADN → gabarit 3 ; nommer une
phase → gabarit 1 ; complémentaire = identique → gabarit 6 ; bandes de Meselson-Stahl → gabarit 7. La suite
annoncée : `expression-genetique`, puis `meiose`.

---

## 5. Conceptions erronées → étape et leurre (B5)

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Un chromosome a toujours la forme d'un X » | bible G1 | `g1` (✗ 2), `une-molecule` (✗ 3), `bac-qcm-g1` (d) |
| « La mitose double l'ADN » | bible G1 | `phase-s` (pari 3), `ou-mitose` (pari 1), `condensation` (✗ 2), `retour-enigme` (✗ 2) |
| « Chromatide et chromosome, c'est pareil » | bible G1 | `prophase` (✗ 2), `rappel` (✗ 2), `condensation` (✗ 3), `g2-compte` (✗ 1), `bac-qcm-s` (b, d) |
| « Les cellules d'un même individu ont des ADN différents » | bible G1 | `memes-adn` (✗ 1, ✗ 2) |
| « La réplication garde la molécule mère intacte » (conservatif) | bible G1 | `meselson-1` (pari 1), `deux-filles` (✗ 3) |
| 2n et quantité d'ADN confondus (une cellule 2n en G2 a deux fois l'ADN de G1, pas deux fois plus de chromosomes) | bible G1 | `g2-compte` (✗ 1, ✗ 2), `chute` (✗ 1), gabarit 2 |
| « Diviser, c'est partager en deux moitiés » | ajoutée | `enigme` (pari 1), `anaphase` (✗ 2), `chute` (✗ 1), `retour-enigme` (✗ 3) |
| « Le partage des chromosomes se fait au hasard » | ajoutée | `enigme` (pari 3), `anaphase` (✗ 3) |
| « En mitose, les homologues s'apparient » ; chromatides sœurs prises pour homologues | ajoutée (préparer `meiose`) | `metaphase` (pari 2), `prophase` (✗ 3), `bac-qcm-mitose` (d) |
| « L'interphase est une phase de repos » | ajoutée | `phase-s` (pari 1) |
| « La condensation change la quantité d'ADN » | ajoutée | `condensation` (✗ 2) |
| « Végétale et animale se divisent pareil » | ajoutée (cadre : « cellule végétale et … animale ») | `vegetale` (✗ 2) |
| « L'information est partout dans la cellule » ; la plus grande partie (le cytoplasme) commande | ajoutée | `v-savoir` (✗ 2), `acetabulaire` (pari 2, 3), `noyau-conclusion` (✗ 2, ✗ 3), `chromosomes-role` (✗ 3) |
| « Être dans le noyau suffit à prouver un rôle » | ajoutée | `chromosomes-role` (✗ 2) |
| « Les protéines, plus variées, portent l'hérédité » | bible G1 (l'obstacle historique) | `avery` (pari 1, 3), `hershey-chase` (pari 2), `adn-support` (✗ 2, ✗ 3) |
| « Une chromatide contient plusieurs molécules d'ADN » (une par gène, une par bras) | ajoutée | `une-molecule` (✗ 2, ✗ 3) |
| « Complémentaire veut dire identique » ; appariement A-G, T-C | ajoutée | `complementaire` (✗ 2, ✗ 3), gabarit 6 |
| « Les deux molécules filles sont complémentaires » | ajoutée | `deux-filles` (✗ 2), gabarit 8 |
| « La génération 1 tranche entre semi-conservatif et dispersif » ; brins lourds répartis partout | ajoutée | `meselson-1` (retours), `meselson-2` (✗ 2, ✗ 3), gabarit 7 |
| Mitose et méiose confondues (brassage, haploïdes, homologues séparés) | QCM SVT 2020 R (transcrit) | `bac-qcm-mitose` (a, c, d) |
| Les yeux de réplication persistent après la phase S | QCM PC 2024 R (transcrit) | `bac-qcm-s` (c) |
| Réciter le cours au lieu d'exploiter le document | bible §2.4 (cité par `meiose`) | `bac-doc` (pari 2) |

---

## 6. Au bac (B6)

**Aucun exercice de Partie II sur cette notion n'est transcrit** dans `docs/sujets/`.
`expression-information-genetique.md` (2022 N, 2024 N, PC 2024 R) ne contient **aucun** item de mitose,
d'ADN ou de réplication. Les items vérifiés sont trois QCM de Partie I, transcrits dans
`meiose-fecondation-brassages.md`, statut « vérifié, second lecteur, 2026-11-24 ». La leçon les pose tels
quels, puis deux **exercices types**, dits tels à l'écran, barème **« indicatif »** (même règle que la
décision 2 de `meiose`).

**Trois items réels (Partie I), cités sans reformulation, options = les couples.**
- **`bac-qcm-g1`** : PC 2024 R, Première partie, II, proposition 2 (RS 34F ; corrigé RR 34F p. 1, « (2, b) »,
  0,5) : **rédigée au §8.3**.
- **`bac-qcm-s`** Q : même bloc, proposition 4 : « **4. A la fin de la phase S de l'interphase, les chromosomes
  sont :** a. bichromatidiens et ne présentent pas des yeux de réplication. b. monochromatidiens et présentent
  des yeux de réplication. c. bichromatidiens et présentent des yeux de réplication. d. monochromatidiens et ne
  présentent pas des yeux de réplication. » ✓ (4, a) · ✗ (4, b) (copie encore en cours, chromatide et
  chromosome) · ✗ (4, c) (les yeux persistent) · ✗ (4, d) (la phase S n'a rien copié). Scène `cycle`, u 1,
  `chr:0` ; après : `chr:1`, corrigé « (4, a) », 0,5 pt imprimé.
- **`bac-qcm-mitose`** Q : SVT 2020 R, Partie I, II, donnée 4 (RS 32F ; corrigé RR 32F p. 1, « (4,b) », 0,5) :
  « **4. La mitose est une division qui permet :** a. le brassage intrachromosomique suite au phénomène
  d'enjambement chromosomique ; b. la conservation du nombre des chromosomes chez les cellules filles en
  comparaison avec la cellule mère ; c. le passage d'une cellule mère diploïde à deux cellules filles
  haploïdes ; d. la séparation des chromosomes homologues lors de l'anaphase. » ✓ (4, b) · ✗ (4, a), (4, c),
  (4, d) : mitose et méiose confondues (retour : « c'est la méiose, la leçon qui suit » ; pour d : l'étape
  `anaphase`). Scène `mitose`, u 7, `cnt:1`.

**L'exemple commenté (exercice type)** : un animal à 2n = 6. Document 1 : la quantité d'ADN par cellule (UA)
au cours d'un cycle ; document 2 : trois cellules a, b, c. Questions : 1. nomme la phase de chaque cellule en
justifiant (0,75 indicatif) ; 2. situe a, b, c sur la courbe (0,5 indicatif) ; 3. explique comment la quantité
d'ADN est conservée d'une génération de cellules à l'autre (0,75 indicatif).
- **`bac-doc`** P (pari de prédiction, décision 5 de `meiose`) · `bac`, `doc:1` · « Quel est ton premier
  geste ? » : « Décrire chaque cellule : plaque ou pôles, chromatides, nombre » / « Réciter les quatre phases
  dans l'ordre » (réciter au lieu d'exploiter) / « Lire d'abord la courbe » (la courbe ne distingue pas les
  phases de la mitose : elles sont toutes sur le palier haut). `reveal` : `e1:1`, la grille sous chaque
  cellule.
- **`bac-lignes`** D+Q · **D** : (1) a : chromosomes à deux chromatides, épars → prophase ; (2) b : six
  chromosomes à deux chromatides, centromère sur la plaque → métaphase ; (3) c : six chromosomes à une
  chromatide vers chaque pôle → anaphase (0,25 indicatif chacune). **Q** « Ligne 4 : où sont a, b, c sur la
  courbe ? » ✓ « toutes trois sur le palier haut, 20 UA, avant la chute » · ✗ « a sur la montée : la
  prophase copie l'ADN » (la mitose double l'ADN) · ✗ « c après la chute : ses chromatides sont séparées »
  (séparation prise pour partage ; la cellule n'est pas encore coupée). Après : `e2:1` ; `apres.html` : la
  réponse 3 en trois lignes (phase S : 10 → 20 UA ; anaphase : une chromatide de chaque chromosome à chaque
  pôle ; chaque fille : 6 chromosomes, 10 UA), « indicatif ».

**Le second, que l'élève complète (exercice type)** : des bactéries sur ¹⁵N transférées sur ¹⁴N ; un tableau
des bandes aux générations 0, 1, 2, 3 (`ex2:1`, parts calculées). Consigne : montrer que la réplication est
semi-conservative. L'élève choisit **deux** lignes de la copie.
- **`bac-2`** Q · « Ligne 1 ? » ✓ « Génération 1 : une seule bande, intermédiaire : le modèle conservatif est
  écarté » · ✗ « Génération 1 : une seule bande, intermédiaire : la réplication est semi-conservative » (la
  génération 1 ne tranche pas avec le dispersif) · ✗ « Génération 1 : l'ADN est plus léger : il a été
  dégradé » (densité prise pour quantité).
- **`bac-2-suite`** Q · « Ligne 2 : la génération 3 » ✓ « ¼ intermédiaire, ¾ léger : 2 molécules hybrides
  sur 8 » · ✗ « ½ intermédiaire, ½ léger » (la génération 2 recopiée) · ✗ « ⅛ intermédiaire, ⅞ léger »
  (1/2ⁿ au lieu de 2/2ⁿ). B3 : ¼, ½ et ⅛ distincts, calculés. `apres` : la conclusion, « indicatif ».

À remplacer par un vrai sujet dès qu'un exercice de Partie II est transcrit (PC 2026 N d'abord, §9.3). La
leçon n'est pas montrée aux élèves avant (même règle que `meiose`).

---

## 7. Les exercices générés (`components/pilote/exercices/mitose-adn.js`)

Format de `meiose.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; rejet de tout
tirage où deux options ont la même valeur. Chaque gabarit déclare les deux ids (`svt-svt`, `svt-pc`).
Barèmes : « indicatif ». Unité d'ADN tirée : *q* (convention §1.2) ou UA (G1 ∈ {6, 8, 10, 12} UA, G2 le
double), jamais de picogrammes sans source.

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `phase-mitose` | 1 | `2.1.2`, `2.1.10` | 2n ∈ {4, 6, 8} ; phase ∈ {prophase, métaphase, anaphase, télophase} ; cellule animale ou végétale ; nommer la phase **et** choisir la justification (trois observations) ; une fois sur quatre, schéma à compléter (étiqueter plaque, chromatide, centromère, pôle) | métaphase lue comme anaphase ; « par paires » ; télophase végétale par étranglement ; justification par la forme seule |
| 2 | `comptes-cycle` | 2 | `2.1.3` | 2n ∈ {4, 6, 8, 46} ; moment ∈ {G1, G2, prophase, métaphase, anaphase (par pôle), cellule fille} ; donner chromosomes, chromatides, ADN | 2n et ADN confondus (2 × 2n en G2) ; chromatides comptées comme chromosomes ; « la moitié » en cellule fille |
| 3 | `courbe-cycle` | 2 | `2.1.3` | courbe tracée par le code, unité tirée ; un segment surligné à nommer (G1, S, G2, mitose), ou une cellule décrite à placer | mitose sur la montée ; S sur la chute ; cellule en anaphase placée après la chute |
| 4 | `cycle-ordre` | 1 | `2.1.2`, `2.1.3` | quatre à six événements (réplication, condensation, alignement, séparation des chromatides, cloison ou étranglement, décondensation) à ordonner ; ou associer phase et caractéristique (forme du bloc IV, SVT 2024 R, **non transcrit** : « forme indicative ») | réplication placée en mitose ; anaphase avant métaphase |
| 5 | `nature-adn` | 2-3 | `2.1.1`, `2.1.5` | document tiré : greffe (deux espèces, échange de chapeaux) ; transformation (quatre injections, une case cachée) ; enzymes (protéines, ADN détruits, une ligne cachée) ; marquage (³²P ou ³⁵S, part dans le culot tirée entre 70 et 85 % pour le ³²P, **valeur illustrative** dite telle) ; conclure | cytoplasme majoritaire ; protéines plus variées ; isotope du surnageant pris pour l'information ; « les bactéries mortes revivent » |
| 6 | `complementaire` | 1 | `2.1.6`, `2.1.10` | brin de 6 à 12 bases tiré ; écrire le brin complémentaire, ou compléter un schéma de double brin | complémentaire = identique ; A-G et T-C ; séquence inversée |
| 7 | `meselson` | 2-3 | `2.1.7` | n ∈ {1, 2, 3, 4} ; sens ¹⁵N → ¹⁴N ou ¹⁴N → ¹⁵N ; modèle tiré (semi, conservatif, dispersif) ; prédire bandes et parts (hybrides 2/2ⁿ) ; ou, données en main, écarter un modèle | 1/2ⁿ ; ½ et ½ à toute génération ; génération 1 crue décisive ; dispersif à deux bandes |
| 8 | `replication-filles` | 2 | `2.1.7`, `2.1.10` | fragment de 6 à 10 paires ; écrire les deux molécules filles en marquant brin ancien et brin neuf | filles complémentaires ; une fille ancienne, une neuve ; brin neuf identique à son modèle |
| 9 | `partie-1` | 1 | `2.1.2`, `2.1.3`, `2.1.6` | QCM de forme Partie I : état du chromosome (mono / bichromatidien, condensé ou non, yeux de réplication) à un moment tiré ; quatre suggestions engendrées par le code, **une seule** juste | X en G1 ; yeux après S ; mitose qui double |

B7 : aucun gabarit ne teste la transcription, le code, la mutation, la méiose. `cycle-ordre`, forme
« association », reste « indicative » tant que le bloc IV de SVT 2024 R n'est pas transcrit.

---

## 8. Trois étapes rédigées en exemple

### 8.1 `phase-s` (pari 1 de la figure-clé)

```js
{ cle: "phase-s", beat: 6, scene: "cycle", sujet: "la phase S double l’ADN",
  set: { u: 0, chr: 1, vis: 0, lab: 1, hl: 0 },
  text: ["La cellule ne se divise pas : elle est en [[interphase]].",
    `On suit la quantité d’ADN de la cellule au fil du temps. Au départ, ${ADN_G1}<i>q</i>.`,
    { t: "Avant la prochaine division, que fait cette quantité ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { u: 1 }, d: 2400 }, { p: { u: 2, lab: 2 }, d: 1200 }],
    ...BET([
      ["elle reste la même : la cellule se repose", `La mesure double en pleine interphase, de ${ADN_G1}<i>q</i> à ${ADN_S}<i>q</i>. L’interphase n’est pas un repos : la cellule copie son ADN.`],
      ["elle double, pendant l’interphase", `Oui : de ${ADN_G1}<i>q</i> à ${ADN_S}<i>q</i>, avant toute division. Regarde le chromosome : il se copie par morceaux, puis il a deux chromatides.`],
      ["elle double, mais pendant la division", `Elle double avant la division, en pleine interphase. La division viendra ensuite partager ces ${ADN_S}<i>q</i>.`]]),
    apres: { html: "Cette montée est la [[phase-s|phase S]] : l’ADN est copié. Avant elle, la phase G1 ; après, la phase G2. Les bulles sur le chromosome sont des [[oeil-de-replication|yeux de réplication]]." } } }
```
Avant : le point à 2*q*, l'étiquette G1, le filament à une chromatide (réponse de `g1`) ; rien de la courbe
au-delà du point (`vis:0`). Le reveal fait avancer le seul `u` : la courbe se trace jusqu'à G2 pendant que le
chromosome passe par les yeux de réplication (M2 dans une même scène, M9 : rien ne bouge avant le choix). Les
nombres viennent de `outils` (`ADN_G1`, `ADN_S`).

### 8.2 `meselson-2` (écarter le modèle dispersif)

```js
{ cle: "meselson-2", beat: 8, scene: "densite", sujet: "la deuxième génération tranche",
  set: { g: 1, drag: 0 },
  text: ["Après une copie sur ¹⁴N, une seule bande, intermédiaire.",
    "Les bactéries se divisent une seconde fois, toujours sur ¹⁴N.",
    { t: "Si la copie est semi-conservative, où sera l’ADN ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { g: 2 }, d: 1600 }],
    ...VF([
      ["deux bandes, intermédiaire et légère, égales", true, "Oui : chaque molécule hybride donne une hybride et une légère. C’est ce que Meselson et Stahl observent."],
      ["une seule bande, entre intermédiaire et légère", false, "C’est la prédiction du modèle dispersif, où l’ancien ADN se répartit partout. En semi-conservatif, chaque brin reste entier.", "Une molécule hybride a un brin lourd entier. Après sa copie, dans combien de molécules est-il ?"],
      ["une seule bande, encore intermédiaire", false, "Tu as mis un brin lourd dans chaque molécule. Il n’y en a que deux par molécule de départ : les copies des brins légers sont entièrement légères.", "Un brin léger sert de modèle : son nouveau partenaire est-il lourd ou léger ?"]]),
    apres: { html: "Le modèle dispersif prévoyait une seule bande : il est écarté. Reste la réplication [[semi-conservative]] : chaque molécule fille garde un brin de la molécule mère." } } }
```
Avant : la rangée g0 (lourde) et la rangée g1 (intermédiaire), seules. Les trois options ont 37 à 46
caractères ; la juste (44) reste sous 1,3 × la médiane des fausses (A5). L'élève **déduit** la prédiction du modèle (B1), la scène montre ensuite l'observation de
1958 [V] (« equal amounts of DNA with two different densities »).

### 8.3 `bac-qcm-g1` (un item réel, cité tel quel)

```js
{ cle: "bac-qcm-g1", beat: 10, scene: "cycle", sujet: "le chromosome en G1",
  set: { u: 0, chr: 0, vis: 1, lab: 3, hl: 0 },
  text: ["Un vrai item du bac : Sciences Physiques, rattrapage 2024, première partie, II (0,5 pt par couple).",
    "« 2. Au cours de la phase G₁ de l'interphase, chaque chromosome est : a. monochromatidien condensé. b. monochromatidien non condensé. c. bichromatidien non condensé. d. bichromatidien condensé. »",
    { t: "Quel couple écris-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { chr: 1 }, d: 700 }], apres: { html: "Corrigé officiel (RR 34F) : (2, b), 0,5 pt." },
    ...VF([
      ["(2, a)", false, "Tu as pris le chromosome de G1 pour celui de la division. En G1, il est déroulé : non condensé.", "En G1, la cellule se divise-t-elle ?"],
      ["(2, b)", true, "Oui : une seule chromatide, pas encore copiée, et déroulée en long filament."],
      ["(2, c)", false, "Tu as placé la copie avant G1. La phase S vient après G1 : en G1, une seule chromatide.", "La copie de l’ADN, c’est avant ou après G1 ?"],
      ["(2, d)", false, "C’est le chromosome en X de la métaphase. En G1, il n’est ni copié, ni condensé.", "Le X, c’est un chromosome à quel moment ?"]]) } }
```
Avant : toute la courbe étiquetée, le point en G1, **sans** le chromosome (sinon la réponse se lirait). La
citation est celle de `meiose-fecondation-brassages.md` (bloc PC 2024 R, II), lettre pour lettre ; le barème
est imprimé au corrigé (« 0.5 x 4 »).

---

## 9. Histoire, sources, à vérifier

### 9.1 Histoire (3 places, chacune un pari)

1. **Griffith 1928, puis Avery, MacLeod et McCarty 1944** (`griffith`, `avery`). [V] « While neither alone
   harmed the mice, the combination was able to kill its host » ; des souches R et S vivantes isolées du sang
   des souris mortes ; « transforming principle » ([Griffith's experiment](https://en.wikipedia.org/wiki/Griffith%27s_experiment),
   relu le 2026-12-12). [V] 1944 : enzymes des protéines (trypsine, chymotrypsine) et de l'ARN (ribonucléase)
   « did not affect it » ; l'enzyme de l'ADN « destroyed the extract's transforming power »
   ([Avery–MacLeod–McCarty](https://en.wikipedia.org/wiki/Avery%E2%80%93MacLeod%E2%80%93McCarty_experiment),
   relu le 2026-12-12). La leçon ne nomme ni trypsine ni ribonucléase ; l'ARN n'est pas une option (inconnu
   à ce point).
2. **Hershey et Chase, 1952** (`hershey-chase`). [V] ³²P dans l'ADN, ³⁵S dans les protéines ; le mixeur
   détache les enveloppes ; pour le ³²P, « only about 20% remained outside » ; le ³⁵S reste dehors ;
   conclusion « DNA, not protein, was the genetic material » ([Hershey–Chase](https://en.wikipedia.org/wiki/Hershey%E2%80%93Chase_experiment),
   relu le 2026-12-12 ; bible G1 et 02 §5.3).
3. **Meselson et Stahl, 1958** (`meselson-1`, `meselson-2`). [V] *E. coli*, gradient de CsCl ; « After one
   replication, the DNA was found to have intermediate density » : « conservative replication was excluded » ;
   à la deuxième génération, « equal amounts of DNA with two different densities » : « inconsistent with
   dispersive replication » ; « the most beautiful experiment in biology », mot attribué à John Cairns
   ([Meselson–Stahl](https://en.wikipedia.org/wiki/Meselson%E2%80%93Stahl_experiment), relu le 2026-12-12).
   **Le dispersif est écarté par la génération 2** ; la dénaturation par la chaleur ne figure pas sur la page
   lue : non utilisée.

**Hors du fil (fiches de mots seulement).** [[mitose]] : Flemming, salamandre, *Zellsubstanz, Kern und
Zelltheilung* (1882), du grec « fil » [V] (bible G1). [[double-helice]] : Watson et Crick, *Nature*, 25 avril
1953, même numéro que Wilkins et Franklin-Gosling ; photo 51 [V] (bible G1). Miescher (1869) : non utilisé.

### 9.2 Faits affichés hors histoire, et leur source

- **Acétabulaire** (`acetabulaire`) : [S] une seule cellule, un seul noyau « located in the rhizoid » ;
  échange de chapeaux entre *A. mediterranea* et *A. crenulata* : chaque chapeau « gradually changed … toward
  the form typical of the base » ; « the nucleus controlled the form of the cap »
  ([Acetabularia](https://en.wikipedia.org/wiki/Acetabularia), relu le 2026-12-12). **Absente de la bible** :
  présentée sans nom ni date (elle n'est pas une place d'histoire), et à relire sur une seconde source avant
  affichage (§9.3).
- Phases de la mitose, G1/S/G2, complémentarité A-T et G-C, chromatine : connaissances du cadre (p. 10) et
  bible G1 ; vocabulaire mono- / bichromatidien, condensé, yeux de réplication : QCM PC 2024 R [OFF-sujet].

### 9.3 À vérifier avant mise en ligne (rien de ceci n'est affiché tel quel)

- **Sujets.** Les trois items de Partie I utilisés sont transcrits et **vérifiés** (`meiose-fecondation-brassages.md`).
  `expression-information-genetique.md`, la source indiquée pour cette leçon, ne contient **aucun** item de
  mitose ou d'ADN : ses blocs sont vérifiés, mais ne servent pas ici. **Non transcrits, donc non vérifiés** :
  SVT 2024 N Partie I (QCM : chromosome en métaphase, réplication semi-conservative en phase S), SVT 2021 N
  Partie I, PC 2026 N (Griffith, Avery, Hershey-Chase, 5 pts), SVT 2024 R bloc IV (association phases de la
  mitose / caractéristiques, signalé dans `meiose-fecondation-brassages.md` l. 469). Les transcrire, dans cet
  ordre de priorité : PC 2026 N, SVT 2024 R IV, SVT 2024 N.
- **Convention de quantité d'ADN** (G1 = 2*q*) : décision de la méiose, d'après la bible T1 et un QCM SM-A ;
  aucun sujet SVT ou PC transcrit ne la montre. Les documents du bac sont en UA dans la leçon et les gabarits.
- **Griffith** : « S vivants → la souris meurt » est la prémisse classique, non citée en toutes lettres sur
  la page lue (qui dit seulement que les deux autres lots, seuls, sont sans effet).
- **Acétabulaire** : seconde source (manuel, article) ; la nuance du premier chapeau intermédiaire, parfois
  enseignée, n'est **pas** affichée.
- **Cellule végétale** (`vegetale`) : la cloison au milieu (plaque cellulaire) et l'étranglement de la cellule
  animale sont du savoir de manuel, **aucune source lue** ; vocabulaire attendu au Maroc (« phragmoplaste » ?
  « plaque cellulaire » ? asters absents ?) à relever sur un manuel ou un corrigé.
- **Yeux de réplication** : « la copie commence en de nombreux points » : savoir de manuel, aucune source
  lue ; le mot vient du QCM PC 2024 R.
- **« ADN polymérase »** : terme attendu au bac, à confirmer sur un corrigé.
- **Acquis de collège et de tronc commun** : complémentarité A-T, G-C (bible : « 2AC ou tronc commun [À
  VÉRIFIER] ») ; isotopes (leçon `noyaux`) vus avant cette leçon dans l'année.
- **« Même ADN dans toutes les cellules »** (`memes-adn`) : énoncé au niveau du bac ; les exceptions (mutations
  somatiques, gamètes) ne sont pas affichées ; la cellule fille porte « la même information », pas « le même
  nombre de gènes exprimés ».
- **Comptes à l'anaphase** : la leçon dit « 4 chromosomes à une chromatide vers chaque pôle » ; la convention
  d'un corrigé (« 8 chromosomes » ou « 4 + 4 ») est à relever (§10 q. 9).
- **390 px** : `mitose` à quatre chromosomes sur une plaque (longueurs réduites), le chromosome de `cycle`
  au-dessus du point, les rangées de `densite` : captures avant d'écrire les étapes.

---

## 10. Questions ouvertes, avec le choix par défaut

1. **Convention de quantité d'ADN.** La demande et la fiche G1 écrivent q → 2q → q (« 2n en G2 = 2q ») ; la
   décision 3 de `meiose` impose « le gamète vaut q, partout », et `meiose` l'affiche déjà (`ADN_G1` = 2q).
   **Par défaut : G1 = 2*q*, G2 = 4*q*** (la décision écrite) ; le piège est énoncé sans unité (« deux fois
   l'ADN de G1, le même nombre de chromosomes ») ; les documents du bac et des gabarits sont en UA.
2. **L'ordre** mitose (partie 2) avant noyau et ADN (parties 3-5), et courbe d'ADN après Avery et
   Hershey-Chase. **Par défaut : l'ordre du §3** (l'énigme appelle d'abord la division).
3. **Aucun exercice de Partie II transcrit.** **Par défaut** : trois QCM réels, puis deux exercices types,
   barème « indicatif » ; la leçon n'est pas montrée aux élèves avant qu'un vrai sujet remplace l'exemple
   commenté (règle de `meiose`).
4. **Double hélice en 3D, tube de centrifugation (bible).** Tous deux demanderaient un type de scène nouveau.
   **Par défaut, aucun** : la double hélice est le panneau ADN de `zoom` (2D) et l'échelle de `replic` ; le tube
   devient la bande de lecture de `densite` (copie de `rule`), rangées horizontales, choix par options. Le
   glissement des bandes par l'élève (le `drag` de `rule`) reste désactivé ; à rallumer plus tard s'il passe le
   contrôle du parcours.
5. **Acétabulaire**, absente de la bible. **Par défaut** : gardée comme document, sans nom ni date, source [S]
   relue ; si aucune seconde source n'est trouvée avant la mise en ligne, l'étape devient un « document type »
   aux espèces non nommées, sans changer de pari.
6. **Doublon avec `expression-genetique`** (`nucleotide`, `double-brin`). **Par défaut** : la structure est
   enseignée ici, en deux étapes, sans 5′/3′ ; la leçon `expression-genetique` n'est pas modifiée par ce plan
   (ses deux étapes deviennent un rappel de fait ; les raccourcir est une décision à part).
7. **Cellule végétale** (`vegetale`). **Par défaut** : une étape, gardée parce que le cadre la nomme ; son
   texte attend la vérification du vocabulaire (§9.3) ; sinon elle passe en fiche de mot.
8. **Ajouts de dessin dans des scènes copiées** (le chromosome de `cycle`, les barres de `replic`, l'anneau de
   `schema`, les rangées de `densite`). **Par défaut : ce sont des adaptations**, sur le précédent des
   paramètres ajoutés à `echiquier` dans `genetique-humaine` ; si le propriétaire les juge des types nouveaux,
   le chromosome de `cycle` est retiré et la figure-clé alterne `cycle` et `mitose` au même `u`.
9. **Nombre de chromosomes à l'anaphase.** **Par défaut** : par pôle (« 4 chromosomes à une chromatide vers
   chaque pôle »), jamais un total pour la cellule ; aucun gabarit ne demande ce total.
10. **« Premier geste » au bac** : **par défaut, un pari de prédiction** (décision 5 de `meiose`).
11. **Histoire** : **par défaut, trois places** (Griffith → Avery ; Hershey-Chase ; Meselson-Stahl) ;
    Flemming, Watson, Crick et Franklin en fiches seulement.
