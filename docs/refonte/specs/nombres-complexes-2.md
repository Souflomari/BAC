# Spec v3 : nombres complexes, deuxième partie (`maths/nombres-complexes-2`)

> Plan d'auteur pour la leçon pilote `/pilote/complexes-2` (dossier de contenu
> `content/maths/nombres-complexes-2/`, fichiers `complexes-2-*.js`), **suite directe de
> `/pilote/complexes`** (première partie, plan [`nombres-complexes-1.md`](nombres-complexes-1.md)). Ligne
> « Nombres complexes, 2e partie » de la carte [`10-premier-semestre.md`](../10-premier-semestre.md) §4
> (en classe vers février [SEC] ; complexes + probabilités 30 % en sciences expérimentales,
> `maths-sexp.yaml` l. 84 ; complexes + structures 35 % en SM, `maths-sm.yaml` l. 91). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md` §2 et §5. Modèles de forme : [`rlc-libre.md`](rlc-libre.md),
> [`suites-numeriques.md`](suites-numeriques.md). Fiche : bible B2 (`docs/bible/01-maths.md`, l. 650-698).
> Leçon minée, non portée : `content/maths/nombres-complexes-2/` (`lesson.md`, `items.yaml` : trente
> `misconceptions`). Sujets : `docs/sujets/maths/nombres-complexes-1.md` (les sept sujets SExp, 2018 à
> 2024, dont la seconde moitié relève de cette leçon) et `nombres-complexes-2.md` (les neuf sujets SM,
> 2017 à 2025).
>
> **Le chapitre ne tient pas en 35 étapes. Coupe proposée (décision 1, §10).** Le cadre range dans
> cette notion, pour les deux filières, les formes trigonométrique et exponentielle, Moivre, la
> linéarisation, la géométrie (angles, alignement, orthogonalité) et les transformations ; la SM y
> ajoute zⁿ = a, les composées de transformations, le barycentre et la cocyclicité (§1.3). Cette leçon,
> **séance 1, « Tourner et agrandir »**, prend ce que les sept sujets SExp lus demandent dans leur
> seconde moitié : argument, formes trigonométrique et exponentielle (dans les deux sens), règles du
> produit et du quotient, Moivre, écriture et reconnaissance de la translation, de l'homothétie et de
> la rotation, angle et alignement par un quotient, nature d'un triangle. Une **séance 2, « Euler,
> racines et configurations »** (`/pilote/complexes-3`, à écrire), prend la linéarisation et les
> formules d'Euler, puis les ensembles de points définis par un module (toutes filières), puis une
> partie SM : zⁿ = a, composées, cocyclicité, barycentre.
>
> **Format allégé** : 38 étapes, 28 questions à bonne réponse (aucun pari de prédiction pur, §10
> décision 4), 1 manipulation, 7 gabarits. Plan révisé le 2026-12-07 d'après deux critiques (§11). **Aucune scène d'un type nouveau** : `savoir`, `plan`,
> `quiz`, `end` se copient de `/pilote/complexes` ; `plan` reçoit des gestes et des vues de plus
> (§3.4), à confirmer comme copie adaptée (décision 2). **Tout nombre est à recalculer par le code**
> (`complexes-2-outils.js`) ; les valeurs écrites ici sont des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

**De la première partie** (`/pilote/complexes`, plan §3 et leçon livrée) : i² = −1 ; le plan
complexe, un repère orthonormé, « l'axe des réels », « l'axe des imaginaires » ; le complexe
z = a + ib a pour **image** le point M(a ; b), z est l'**affixe** de M ; les points sont étiquetés par
leur affixe (« 3 + 2i »), jamais par leurs seules coordonnées ; **multiplier par i, c'est tourner d'un
quart de tour autour de O** (`fois-i`, avec z = 3 + 2i et iz = −2 + 3i) ; −z est le demi-tour ; z̄ est
le miroir par rapport à l'axe des réels ; |z| = √(a² + b²) = √(z z̄) est la distance OM (le cercle de
rayon √13 pour z = 3 + 2i) ; AB = |z_B − z_A| ; |z − ω| = r est un cercle ; diviser par le conjugué ;
Δ < 0 donne deux racines conjuguées. Son second exemple de bac était **SExp 2018, question 1**
(2z² + 2z + 5 = 0, racine a = −½ + (3/2)i) : cette leçon reprend **la suite du même sujet** (§7).

**Ce que la première partie n'a pas nommé** : l'affixe d'un vecteur (z_B − z_A pour AB⃗). Elle
s'en est servie pour les distances sans le dire. Cette leçon le nomme dans la première ligne de
`rotation` (fiche de mot `affixe-vecteur`).

**D'avant le 2ème Bac** (bible B2, prérequis) : le radian, le cercle trigonométrique, les valeurs
remarquables, les formules d'addition (1ère Bac) ; les angles orientés et leur mesure principale
(1ère Bac) ; la rotation, l'homothétie et la translation comme transformations géométriques
(tronc commun ; 1ère Bac en SM).

**Le fil : « multiplier, c'est tourner et agrandir ».** La première partie a vu un seul cas : ×i
tourne d'un quart de tour sans agrandir. Cette leçon généralise : un nombre porte un angle (son
argument) et un facteur (son module) ; le multiplier ajoute l'un et multiplie par l'autre. Tout le
reste s'en tire : la rotation est une multiplication par e^{iθ} autour d'un centre, et le quotient de
deux affixes de vecteurs donne l'angle et le rapport des longueurs.

### 1.2 Les capacités officielles

Cadres 2025 (`maths-sexp.yaml` l. 109-119, sous-domaine 2.4 ; `maths-sm.yaml` l. 106-118,
sous-domaine 2.2), mot pour mot, et place dans la leçon. La colonne « p. » est la page du PDF du
cadre (champ `page` des YAML).

| Filière | Id | p. | Libellé | Étapes |
|---|---|---|---|---|
| PC, SVT | `sexp 2.4.1` | 4 | Maitriser le calcul algébrique sur les nombres complexes (dans ses différentes écritures : algébrique, trigonométrique et exponentielle). | `trigo`, `expo`, `produit`, `quotient`, `conj-arg`, `moivre`, `retour` |
| PC, SVT | `sexp 2.4.2` | 4 | Passer de l'écriture algébrique à l'écriture trigonométrique d'un complexe et réciproquement. | `argument`, `trigo`, `arg-calc`, `rappel`, `bac-a` ; réciproquement : `vers-alg`, `bac-2` (`apres`), `q3` |
| PC, SVT | `sexp 2.4.3` | 4 | Linéariser des monômes trigonométriques en utilisant l'écriture exponentielle d'un nombre complexe. | **séance 2** (§1.3) |
| PC, SVT | `sexp 2.4.4` | 4 | Traduire les notions géométriques suivantes : distance de deux points, mesure des angles, alignement de points, colinéarité et orthogonalité de vecteurs, en utilisant l'outil complexe. | `ou-va`, `wessel`, `angle`, `angle-calc`, `nature`, `aligne`, `somme-arg` (distance : première partie) |
| PC, SVT | `sexp 2.4.5` | 4 | Exprimer la translation, l'homothétie et la rotation en utilisant l'outil complexe. | `rotation`, `transfos`, `homothetie`, `bac-2`, `bac-2-b` |
| PC, SVT | `sexp 2.4.6` | 4 | Reconnaitre une translation, une homothétie ou une rotation à partir de leurs expressions complexes. | `reconnaitre`, `centre`, `homothetie`, `q2` |
| PC, SVT | `sexp 2.4.7` | 4 | Utiliser les nombres complexes pour résoudre des problèmes de géométrie (alignement, orthogonalité ...). | `nature`, `aligne`, `bac` à `bac-2-b`, `q1` |
| SM | `sm 2.2.1` | 4 | Maitriser le calcul algébrique sur les nombres complexes (dans chacune de leurs écritures : algébrique, trigonométrique et exponentielle). | comme `sexp 2.4.1` |
| SM | `sm 2.2.2` | 4 | Traduire, en utilisant l'outil complexe, les concepts géométriques suivants : distance de deux points, mesure d'angles, barycentre, alignement de points, colinéarité et orthogonalité de vecteurs et cocyclicité de quatre points... | sans le barycentre ni la cocyclicité (séance 2) |
| SM | `sm 2.2.3` | 4 | Interpréter géométriquement des expressions complexes. | `fois-a`, `fois-a-curseur`, `conj-arg`, `angle` |
| SM | `sm 2.2.4` | 4 | Utiliser les nombres complexes dans le calcul trigonométrique (formules de transformations, linéarisation et développement). | **séance 2** |
| SM | `sm 2.2.7` | 4 | Résoudre des équations du type z^n = a et reconnaitre l'interprétation géométrique de l'ensemble de ses solutions. | **séance 2** |
| SM | `sm 2.2.8` | 5 | Déterminer les expressions complexes des transformations usuelles et de leurs composées (composée de deux rotations, …, composée d'une rotation et d'une homothétie). | les transformations seules (`rotation`, `transfos`, `reconnaitre`, `homothetie`) ; les composées : séance 2 |
| SM | `sm 2.2.9` | 5 | Utiliser les expressions complexes des transformations usuelles pour l'étude de situations géométriques. | `rotation`, `centre`, bac |
| SM | `sm 2.2.10` | 5 | Utiliser les nombres complexes dans la résolution de problèmes géométriques. | `nature`, `aligne`, bac |

**Ce que la SM a en plus**, d'après les deux cadres : le barycentre et la cocyclicité (`sm 2.2.2`),
le calcul trigonométrique « formules de transformations … et développement » (`sm 2.2.4`, la SExp n'a
que la linéarisation, `sexp 2.4.3`), zⁿ = a (`sm 2.2.7`, p. 4), les composées (`sm 2.2.8`, p. 5). Ces
deux dernières sont absentes du cadre SExp (2.4.1 à 2.4.9, p. 4) et présentes seulement en SM
(`maths-sm.yaml` l. 115-116) ; voir aussi notre note de lecture, `maths-sexp.yaml` l. 133 (une note
de notre transcription, pas un texte du CNEE).
Les sujets SM lus emploient en plus des paramètres complexes (m, α) et des configurations à quatre
points (SM 2017, 2018, 2021, 2025 : cocyclicité).

Prérequis non testés seuls : formules d'addition (dans `produit`), valeurs remarquables, mesure
principale (`sav-test`).

### 1.3 Hors de cette leçon

**Renvoyé à la séance 2**, avec la ligne du cadre qui l'y met :
- la linéarisation et les formules d'Euler cos x = (e^{ix} + e^{−ix})/2 : `sexp 2.4.3` (l. 113),
  `sm 2.2.4` (l. 112). Recherche dans `docs/sujets/maths/` (« linéaris », « cos^ », « sin^ ») :
  aucune occurrence ; la linéarisation n'est demandée dans aucun des seize sujets de complexes lus (7 SExp, 9 SM).
  Elle peut l'être dans un exercice d'intégrale non transcrit (§9.3, point 4) ;
- la factorisation par l'angle moitié, 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2} (`lesson.md` R2) : nommée par
  aucun cadre [DÉDUIT : technique de `sm 2.2.1` ; employée en SM 2020, I.2.b, m = 1 + e^{iπ/3}, seule
  occurrence lue]. En séance 2, elle est marquée **« pour aller plus loin »** pour la SExp ;
- **les ensembles de points définis par un module ou un argument de quotient**, pour toutes les
  filières au moins pour le module : |(z − a)/(z − b)| = 1 est la médiatrice de [AB], une distance
  (`sexp 2.4.4`, p. 4, « distance de deux points, mesure des angles »). Absents des sept sujets SExp
  lus ; présents en SM 2017 (partie 2, 2.b : cercle de diamètre [AB]) et SM 2018 (II.2.c). Aucun
  cadre ne les réserve à la SM ;
- **propres au cadre SM** : zⁿ = a et les racines n-ièmes (`sm 2.2.7`, l. 115, p. 4) ; les composées
  (`sm 2.2.8`, l. 116, p. 5) ; le barycentre et la cocyclicité (`sm 2.2.2`, l. 110, p. 4).

**Hors cadre, qu'on n'enseigne pas** : le mot « similitude » (aucun des deux cadres ne le contient ;
`lesson.md` R5 le donnait en SM) [DÉDUIT] ; e^{iθ} comme somme d'une série, ou comme vraie exponentielle
(la leçon pose une **notation**, justifiée par la règle du produit) ; les arguments en degrés ; le
logarithme complexe.

**L'énigme multiplie par 1 + i**, qui tourne et agrandit à la fois. La leçon le **lit** comme une
conséquence de la règle du produit (`sexp 2.4.1`, `2.4.4` : angles et distances), sans le nommer
« composée d'une rotation et d'une homothétie » (`sm 2.2.8`, p. 5), et aucun gabarit ne demande à un
élève SExp de reconnaître une telle transformation (décision 3). Un sujet SExp lit de même le module
et l'argument d'un quotient de module différent de 1 : SExp 2024, Q2a, b/a = ((3 + √3)/3)e^{iπ/3}.
La spirale de `ou-va` est **une image du calcul**, et l'`apres` de `ou-va` le dit (§5.1).

### 1.4 Filières

| | PC, SVT | SM |
|---|---|---|
| Les 38 étapes | toutes | toutes |
| Capacités | `sexp 2.4.1`, `2.4.2`, `2.4.4` à `2.4.7` | `sm 2.2.1`, `2.2.2` (partiel), `2.2.3`, `2.2.8` (partiel), `2.2.9`, `2.2.10` |
| Séance 2 | linéarisation, ensembles de points par un module | linéarisation, formules de transformation, ensembles de points, puis partie SM |
| Au bac (sujets lus) | 7 sur 7 ont une question de cette leçon | 9 sur 9 (configurations à paramètre) |

Aucune ligne « pas à ton programme » dans cette leçon : ce que la SM a en plus est tout entier en
séance 2. Les exemples de bac sont SExp (§7) ; ils emploient des outils que la SM a aussi.

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** La première partie a fini sur ×i : un quart de tour, sans agrandir.
1. **`ou-va`** : multiplie z = 3 + 2i (le point de la première partie) par **1 + i**. Où va le
   point ? Trois emplacements sont marqués A, B, C : **A** le quart de tour de ×i (−2 + 3i), **B** le
   produit (1 + 5i), **C** la translation de 1 + i (4 + 3i) (même ordre qu'au §5.1). L'élève calcule
   (1 + i)(3 + 2i) = 1 + 5i. La révélation fait glisser M sur un arc de spirale jusqu'à M′, puis écrit
   OM = √13 et OM′ = √26 : le point a tourné **et** s'est éloigné, ni quart de tour ni translation.
2. **`wessel`** (histoire, B8, tag 1797) : l'arpenteur danois Caspar Wessel calcule avec des
   segments qui ont une longueur et une direction ; pour leur produit, il pose une règle sur les
   directions. **Le texte affiché avant la question s'arrête là.** La base du raisonnement est à
   l'écran : le point 1 + i et son arc « π/4 », les arcs axe → OM et axe → OM′ tracés **sans valeur**,
   et le cas déjà vu (« i fait l'angle π/2 avec l'axe, et iz est z tourné de π/2 »). Quelle règle,
   d'après la figure ? Réponse : on ajoute à l'angle de z celui de 1 + i. La règle de Wessel et le
   produit des longueurs (√13 × √2 = √26) ne paraissent que dans l'`apres` [S, §9.2].

**Les deux questions qui restent ouvertes** : cette règle vaut-elle pour tous les nombres, et
pourquoi ? Comment lire, sur un nombre, l'angle dont il fait tourner et le facteur dont il agrandit ?
La première se ferme à `produit` (partie 3), la seconde à `argument` et `trigo` (partie 2).

**Le retour (`retour`, partie 5, juste avant `rotation`).** L'élève a la règle du produit, la forme
exponentielle et Moivre. La question construit ce que `rotation` utilisera : par quel nombre
multiplier z pour tourner de π/4 **sans** agrandir ? Le texte rappelle l'énigme (« multiplier par
1 + i faisait tourner M de π/4 et l'éloignait ») sans écrire de combien. L'`apres` ferme l'énigme :
1 + i = √2e^{iπ/4}, le √2 agrandit, le π/4 fait tourner ; (1 + i)/√2 = e^{iπ/4}, de module 1 ;
multiplier par e^{iθ}, c'est tourner de θ autour de O sans agrandir. C'est la forme des rotations des
sujets (z′ = ½(√3 + i)z en 2024, z′ = ½az en 2019 et 2023). Aucune phrase forte à cette étape : les
deux phrases fortes du fil sont celles de `wessel` et de `produit`.

---

## 3. La chaîne des idées

1. Énigme : ×(1 + i) tourne et agrandit → 2. Wessel : les angles depuis l'axe s'ajoutent, les
longueurs se multiplient → 3. l'angle d'un point depuis l'axe est l'argument, défini à 2π près ; il se
lit sur cos θ **et** sin θ → 4. a = r cos θ, b = r sin θ : la forme trigonométrique, puis la notation
e^{iθ}, et le retour à la forme algébrique → 5. prédire ×2e^{iπ/3}, puis le démontrer pour tous :
|zz′| = |z||z′|, arg(zz′) = arg z + arg z′ → 6. le quotient, et ce qui ne marche pas : la somme ; le
conjugué et l'opposé → 7. la puissance (Moivre) → (pause et rappel) → 8. retour à l'énigme : diviser
par le module ; e^{iθ} tourne de θ sans agrandir → 9. tourner autour d'un autre centre :
z′ − ω = e^{iθ}(z − ω) ; l'homothétie et la translation → 10. reconnaître z′ = az + b, trouver le
centre comme point fixe → 11. le quotient (c − a)/(b − a) : son argument est l'angle (AB⃗, AC⃗), son
module AC/AB → 12. réel : alignés ; imaginaire pur : perpendiculaires ; nature d'un triangle → 13. le
bac.

### 3.1 La figure-clé : tourner et agrandir (scène `plan`)

Les valeurs de l'énigme reprennent la première partie : **z = 3 + 2i** (|z| = √13). Douze étapes, un
changement chacune.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `ou-va` | M(3 + 2i) et trois emplacements A, B, C ; au `reveal`, M glisse en M′(1 + 5i) sur un arc de spirale ; lectures OM = √13, OM′ = √26 |
| 2 | `wessel` | les emplacements s'effacent ; les arcs paraissent : π/4 (axe → 1 + i, étiqueté), axe → OM et axe → OM′ (sans valeur) ; au `reveal`, l'arc OM → OM′ « π/4 » et les étiquettes θ, θ + π/4 |
| 3 | `argument` | M′ et le point 1 + i s'effacent ; l'arc θ reste, étiqueté « arg z » |
| 4 | `trigo` | projections de M sur les axes, étiquetées r cos θ et r sin θ ; le segment OM étiqueté r |
| 5 | `arg-calc` | rien de neuf avant la question ; au `reveal`, le point −√3 − i et son arc (sens indirect) « −5π/6 » |
| 6 | `fois-a` | M(1 + i) et trois emplacements ; au `reveal`, M tourne de π/3 et va deux fois plus loin |
| 7 | `fois-a-curseur` | le curseur de a (module et argument à crans) ; M′ = az suit |
| 8 | `conj-arg` | M(3 + 2i) et son arc θ ; au `reveal`, le miroir (z̄), puis le demi-tour (−z̄) et l'arc π − θ |
| 9 | `moivre` | les points 1 et 1 + i ; au `reveal`, cadre large, les neuf points (1 + i)ᵏ sur leur spirale, jusqu'à 16 |
| 10 | `retour` | M(3 + 2i), M′ = (1 + i)z ; au `reveal`, le point e^{iπ/4}z sur [OM′), à la distance √13 |
| 11 | `rotation` | Ω(1) et M(3 + 2i) ; au `reveal`, M tourne d'un quart de tour autour de Ω, équerre en Ω |
| 12 | `nature` | le triangle A(1 + i), B(3 + 2i), C(3i) ; au `reveal`, l'équerre en A et les deux côtés égaux marqués |

**Ses trois paris** (questions à bonne réponse, décision 4) : `ou-va` (où va le point quand on
multiplie par 1 + i ?), `fois-a` (et par un complexe de module 2 et d'argument π/3 ?), `moivre`
(où arrive 1 après huit multiplications par 1 + i ?).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 2 |
| 2 | L'argument | Argument | 5 |
| 3 | Multiplier | Produit | 6 |
| 4 | Les puissances | Puissances | 2 |
| 5 | Retour à l'énigme | Retour | 1 |
| 6 | Les transformations | Transformer | 5 |
| 7 | La géométrie par les complexes | Géométrie | 4 |
| 8 | Au bac | Au bac | 7 |
| 9 | Bilan | Bilan | 4 |

**38 étapes**, dans toutes les filières. Notation : **Q** question (une `ok`, indice, second essai) ;
**V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 17ᵉ étape sur 38 (45 %)**,
précédé de la pause. A7 : la plus longue suite sans question est de 2 étapes (`argument`, `trigo` ;
`bac-a`, `bac-b`). Les titres de partie ne nomment aucune réponse : la partie 3 s'appelle
« Multiplier » et non « Multiplier, c'est tourner » ; la partie 7 « La géométrie par les complexes »
et non « Angles et alignement » (réponse de `aligne`). Deux phrases fortes portent le fil, pas
davantage : celle de `wessel` et celle de `produit` (§4).

**Règle des options, ajoutée à la révision** : quand la réponse a deux composantes (module et
argument, rapport et centre, longueur et angle), **un leurre au moins se trompe sur les deux**. Sans
cela, la bonne option est la seule qui partage une composante avec chaque leurre, et un vote entre
options la donne sans calcul. Contrôle fait question par question au §4 (« vote : »).

### 3.3 Conventions, notations, écriture des formules

**Notations des sujets, tenues partout** : « repère orthonormé direct (O, u⃗, v⃗) » (tous les sujets
SExp sauf 2022, qui écrit « repère orthonormé ») ; **arg(z) ≡ θ [2π]** (2023, 3.b ; 2024, 1) ; forme
trigonométrique r(cos θ + i sin θ), **r > 0** (2020, 2.c : « a = 4(cos π/12 + i sin π/12) ») ; forme
exponentielle re^{iθ} (2024 : « √6 e^{iπ/12} ») ; angle orienté (AC⃗, AB⃗) (2023, 4.c), (BI⃗, BD⃗)
(2021, 5.c) ; « la rotation R de centre O et d'angle π/6 » ; « la translation t de vecteur OA⃗ » ;
« l'homothétie h de centre O » (2021, 3). De la première partie : z̄, |z|, Re, Im, « axe des réels »,
« axe des imaginaires », points étiquetés par leur affixe. **Les angles en radians, jamais en
degrés.** Le sens direct est le sens contraire des aiguilles d'une montre. La mesure principale est
prise dans ]−π ; π] (bible B2, prérequis) [DÉDUIT : le cadre ne la nomme pas].

**Formules sur un écran de 390 px.**
- Ligne 2 de `produit` : `\begin{aligned}` sur deux rangées, coupée après le premier crochet
  (« = rr′[(cos θ cos θ′ − sin θ sin θ′) » puis « + i(sin θ cos θ′ + cos θ sin θ′)] »).
- `reconnaitre` : les trois écritures, une par rangée de `tex`.
- Énoncés de bac : en `html`, jamais en une seule formule détachée.
- **Un angle négatif s'écrit comme dans les sujets, le moins au numérateur** : « d'angle
  \dfrac{-\pi}{3} » (SExp 2019, Q3), « \arg(a) \equiv \dfrac{-\pi}{4}\ [2\pi] » (SExp 2024, Q1),
  « \dfrac{-\pi}{12} » (SExp 2024, Q3a). Donc, dans KaTeX, `\dfrac{-5\pi}{6}` dans les énoncés, les
  options et les formules (`arg-calc`, `reconnaitre`, `rappel`, `angle-calc`, `q3`) ; en exposant,
  `e^{-i\frac{\pi}{3}}` ; l'intervalle `\left]-\pi\,;\,\pi\right]` (jamais `]-\pi`). Dans le SVG, le
  signe U+2212 (« −5π/6 »), comme `pasMoins` de la première partie.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `complexes-scenes-a.js` | **adaptée** | le test 7π/4 ; trois rappels (valeurs remarquables ; \|z\| = OM ; ×i = quart de tour) |
| `plan` | `complexes-scenes-b.js` | **adaptée** (décision 2) | voir ci-dessous |
| `quiz`, `end` | `complexes-scenes-c.js` | **telles quelles** | contenus seulement |

`cardan` ne sert pas. Aucune scène `courbe` : la linéarisation est en séance 2.

**`plan`, ce qui se garde** : le repère orthonormé, les deux cadres de la première partie, les
paramètres `vue`, `axeI`, `lab`, `zv`, `zr`, `zi`, `geste`, `u`, `pts`, `pv`, `opts`, `ov`, `proj`,
`eq`, `t1`, `t2`, `lv`, `sub` ; les gestes `miroir` et `demi` ; un seul paramètre animé par étape.

**`plan`, ce qui s'ajoute** (tout calculé par `complexes-2-outils.js`) :
- **Des affixes non entières.** La première partie n'étiquette que des points à coordonnées
  entières (`zc` n'existe que si `zr` et `zi` sont entiers). Ici : √3, (1 ± √3)/2, etc. Les points
  viennent de listes fermées des outils, chacun avec sa position numérique et son étiquette exacte.
  Représentation conseillée : r·e^{ikπ/12} (r de la forme p√q) pour multiplier, et la forme
  algébrique dans ℚ(√2, √3) pour additionner et étiqueter ; au choix de l'auteur, pourvu qu'elle soit
  exacte.
- **Le geste `rot`** : centre `rc`, angle `rth`, rapport `rk` (clés de listes fermées). À l'instant u,
  le point est à l'angle u·θ autour du centre et à la distance |z − ω|·k^u (spirale régulière ; cercle
  si k = 1). Aller, retour et saut donnent la même image. Équerre au centre si θ = ±π/2 et `eq` = 1.
- **`arcs`** : liste d'arcs d'angle, chacun avec son étiquette exacte, « θ », ou **sans étiquette**
  (un champ `lab:0` par arc) : `arg1i` (axe → O(1 + i), « π/4 »), `argz` (axe → OM), `argz2`
  (axe → OM′), `rot` (ΩM → ΩM′, ou OM → OM′), `triA` (AB⃗ → AC⃗ en A). Un arc de mesure négative se trace
  dans le sens indirect. L'étiquette paraît quand l'arc est fini, jamais avant.
- **`tri`** : un triangle par clé, ses sommets étiquetés ; `eg` marque deux côtés égaux d'un trait.
- **`spir`** (0 à 8) : les points (1 + i)ᵏ et la ligne qui les joint ; étiquettes seulement à 1, 2i,
  −4, −8i, 16 (au plus dix étiquettes à l'écran).
- **Vues** : 0 (x de −5,5 à 7,5, la première partie) ; 2 `spirale` (x de −6 à 18, y de −9,5 à 3,5,
  graduations de 2 en 2 ; échelle commune min(860/24 ; 544/13) ≈ 35,8 px par unité) ; 3 `bac18`
  (x de −3 à 2, y de −2 à 2 ; ≈ 136 px par unité).
- **`opts`** : listes `ouva` et `foisa` (cercles pointillés A, B, C, sans affixe).
- **`ctl:'a'`** (`fois-a-curseur`) : module de a à crans {½ ; 1 ; 2}, argument à crans {π/6 ; π/3 ;
  π/2 ; 2π/3} ; z = 1 + i fixe ; lecture « a = re^{iα} ; az = … » en forme exponentielle (exacte :
  module r√2, argument α + π/4). `need` : deux crans de module et deux d'argument essayés, ou
  « Montre-moi » après deux essais ou 20 s (mécanisme de `fois-i-curseur`).
- **Garde (M9)** : avant le `reveal` de `ou-va`, ni M′ ni lecture de longueur ; avant celui de
  `wessel`, seuls l'arc `arg1i` (étiqueté) et les arcs `argz`, `argz2` **sans étiquette** ; ni l'arc
  OM → OM′ ni les valeurs θ, θ + π/4 ; `arg-calc` et `vers-alg` ne dessinent leur point qu'au
  `reveal` ; `fois-a` n'a pas az avant le `reveal` ; `conj-arg` n'a ni z̄ ni −z̄ ; `moivre` reste dans
  la vue 0 avec deux points ; `retour` n'a pas le point e^{iπ/4}z ; `rotation` n'a pas M′ ; `nature`
  n'a ni équerre ni marque d'égalité ; **`aligne` vide la scène** (aucun triangle) et ne montre trois
  points alignés qu'au `reveal` ; au bac 2018, B et C n'apparaissent qu'avec `bac-a` et `bac-b` ; au
  bac 2019, H n'apparaît qu'à l'`apres` de `bac-2-b`.
- Règles 08 §3 : positions calculées ; texte d'au moins 11 px réels à 390 px ; un seul accent,
  l'objet qui bouge ; aucun texte ne nomme une couleur (« le point M′ », « l'arc pointillé »). Le
  point 1 + 5i est à y = 5 dans une vue qui monte à 5,6 : son étiquette se pose à côté, pas au-dessus.
  **L'auteur construit d'abord les gestes nouveaux de `plan`, seuls, et regarde leurs captures
  (ordinateur et 390 px) avant d'écrire les étapes.**

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, titre de scène, ce que la
figure dessine et écrit, texte, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ;
les trois options (✓ juste ; ✗ leurre → conception du §6). Les options d'une question ont la même
forme ; une justification va dans `fb`, l'indice ou `apres`. **Règle tenue** : aucune option n'égale
une valeur affichée comme vraie plus haut dans la leçon (texte, révélation, `apres`, lecture),
aucune bonne réponse ne se lit dans l'étape qui précède, et **aucune règle n'est affichée avant la
question qui la fait trouver** (elle va dans `apres`). Quand la réponse a deux composantes, la
colonne « Options » note le contrôle du vote (§3.2). Capacités entre parenthèses.

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V · `ctl:'saut'` (prérequis, bible B2) | « Ce qu'il faut savoir » ; titre « les angles orientés » ; l'écran : « 7π/4 ramené dans ]−π ; π] : ? ». Rien d'autre. | « 7π/4 − 2π = −π/4 » ; « un tour vaut 2π » | « La mesure principale de 7π/4 ? » ✓ −π/4 · ✗ 3π/4 (B-2 : on a retranché π) · ✗ π/4 (+0 : 2π − 7π/4, soustraction à l'envers) |
| 2 `sav-rappel` · sans action | trois lignes : cos et sin de π/6, π/4, π/3 ; \|z\| = OM ; multiplier par i fait tourner d'un quart de tour autour de O (le dernier rappel ne dit rien d'un autre facteur que i) | | |

### Partie 1 · L'énigme (scène `plan`, vue 0)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `ou-va` · Q (2.4.4) | entièrement rédigée au §5.1 | | |
| 4 `wessel` · Q · tag 1797 (2.4.4) | « L'énigme » ; titre « Une règle sur les directions » ; M(3 + 2i), M′ (sans étiquette d'affixe), OM = √13, OM′ = √26 ; le point 1 + i et son arc **« π/4 »** (`arg1i`) ; les arcs axe → OM et axe → OM′ **sans valeur** ; aucun arc OM → OM′. Texte (trois phrases) : « En 1797, l'arpenteur danois Caspar Wessel calcule avec des segments qui ont une longueur et une direction. Pour leur produit, il pose une règle sur les directions. Le cas que tu connais : i fait l'angle π/2 avec l'axe des réels, et iz est z tourné de π/2. » **Le texte s'arrête là : la règle n'est pas écrite.** Avant : l'`apres` de `ou-va`, sans angle chiffré. | `reveal` : l'arc OM → OM′ étiqueté « π/4 », les arcs axe → OM et axe → OM′ étiquetés θ et θ + π/4 ; `apres` : « Wessel pose que la direction du produit s'écarte de celle d'un facteur autant que l'autre facteur s'écarte de l'axe : les angles depuis l'axe s'ajoutent. Et les longueurs se multiplient : √13 × √2 = √26. » ; `fort` : « Multiplier, c'est tourner et agrandir. » ; puis les deux questions ouvertes (§2) | « D'après la figure, la direction de (1 + i)z s'obtient… » ✓ « en ajoutant à l'angle de z celui de 1 + i » · ✗ « en multipliant l'angle de z par celui de 1 + i » (I-f ; le cas de i le réfute : θ × π/2 n'est pas « tourné de π/2 ») · ✗ « en gardant l'angle de z : seule la longueur change » (+3 ; les deux arcs sans valeur sont visiblement différents). Une composante : pas de vote. |

### Partie 2 · L'argument (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `argument` · sans action (2.4.2) | M(3 + 2i), arc θ « arg z ». Texte : pour z ≠ 0 d'image M, un [[argument\|argument]] de z est une mesure de l'angle orienté (u⃗, OM⃗) ; il est défini à 2π près, arg(z) ≡ θ [2π] ; ainsi arg(1 + i) ≡ π/4 [2π] ; 0 n'a pas d'argument. | | |
| 6 `trigo` · sans action (2.4.1, 2.4.2) | `proj:1` : r cos θ, r sin θ, r. Texte : M est à la distance r = \|z\| de O, dans la direction θ : a = r cos θ et b = r sin θ, donc z = r(cos θ + i sin θ), la [[trigo\|forme trigonométrique]], avec r > 0. | | |
| 7 `arg-calc` · Q (2.4.2) | titre « Un argument » ; **aucun point dessiné** ; texte : « z = −√3 − i, et \|z\| = 2. » Avant : la forme r(cos θ + i sin θ). | `reveal` : le point −√3 − i, l'arc indirect « −5π/6 » ; `apres` : « cos θ = −√3/2 et sin θ = −1/2 : les deux signes placent M en bas à gauche. z = 2(cos(−5π/6) + i sin(−5π/6)). » (KaTeX : `\dfrac{-5\pi}{6}`, §3.3) | « Un argument de z ? » ✓ −5π/6 · ✗ 5π/6 (I-a : le seul cosinus, arccos) · ✗ π/6 (+5 : tan θ = b/a, sans le quadrant). **Indices du second essai** (le passage par π/6, que `sav-rappel` ne donne pas, est dans l'indice) : après 5π/6, « Tu as lu le seul cosinus. Même cosinus en valeur absolue que π/6 ; sin θ < 0 place M en bas à gauche : π − π/6, puis le signe moins. » ; après π/6, « tan θ ne voit pas le quadrant. Les signes de cos θ et sin θ placent M en bas à gauche : π − π/6, puis le signe moins. » |
| 8 `expo` · sans action (2.4.1) | Texte : on note e^{iθ} = cos θ + i sin θ ; alors z = re^{iθ}, la [[forme-expo\|forme exponentielle]] ; −√3 − i = 2e^{−i5π/6}. « La notation se justifie dans la partie suivante. » Fiche de mot : Euler, 1748 [S]. | | |
| 9 `vers-alg` · Q (2.4.2, « et réciproquement » ; forme SExp 2021, Q2a) | titre « Retour à la forme algébrique » ; scène vide. Texte : « z = 2e^{i3π/4}. » Avant : e^{iθ} = cos θ + i sin θ (`expo`). | `reveal` : le point −√2 + i√2 et son arc « 3π/4 » ; `apres` : « 2(cos(3π/4) + i sin(3π/4)) = 2(−√2/2 + i√2/2). Au bac : « Ecrire a sous forme algébrique » (SExp 2021, Q2a, a = e^{iπ/6}). » | « La forme algébrique de z ? » ✓ −√2 + i√2 · ✗ √2 − i√2 (I-d : cos et sin intervertis) · ✗ √2 + i√2 (+6 : cos(3π/4) lu comme cos(π/4), le signe du quadrant perdu). Vote : partie réelle √2 deux fois (fausse), partie imaginaire √2 deux fois (juste) : le vote donne √2 + i√2, faux. Indices : I-d, « e^{iθ} = cos θ + i sin θ : lequel donne la partie réelle ? » ; +6, « 3π/4 est en haut à gauche : quel est le signe de son cosinus ? » |

Coïncidence écartée : avec −√3 − i, aucune méthode fausse ne tombe sur −5π/6 (arccos donne 5π/6,
arcsin −π/6, arctan π/6). Avec −√3 + i, arccos aurait donné la bonne réponse par une méthode fausse.

### Partie 3 · Multiplier (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `fois-a` · Q · pari de la figure 2/3 (sm 2.2.3, 2.4.4) | « Multiplier » ; titre « Multiplier par a » / « a = 2e^{iπ/3} » ; M(1 + i) étiqueté « 1 + i » ; trois cercles pointillés A ≈ (−0,37 ; 1,37), B (2 ; 2), C ≈ (−0,73 ; 2,73), sans affixe. Texte : « Le module de a est 2, son argument π/3. » Avant : la règle de Wessel (`apres` de `wessel`), puis la notation re^{iθ}. L'élève applique la règle à la figure : reconnaître le cercle à la bonne distance **et** dans la bonne direction. | `reveal` : geste `rot` (O, π/3, 2) ; lectures OM = √2, OM′ = 2√2, arc π/3 ; `apres` : « az = (1 + i√3)(1 + i) = (1 − √3) + (1 + √3)i. » | « Où arrive le point d'affixe az ? » ✓ « en C » · ✗ « en A » (+2) · ✗ « en B » (+3). **Les justifications vont dans `fb`** : C, « tourné de π/3 et deux fois plus loin de O : le module 2 agrandit, l'argument π/3 fait tourner » ; A, « A est tourné de π/3 mais à la même distance de O : tu as oublié le module 2 » ; B, « B est deux fois plus loin, sans tourner : tu as oublié l'argument π/3 ». Une composante (un emplacement) : pas de vote. |
| 11 `fois-a-curseur` · M `ctl:'a'` | la scène du `reveal` ; curseur de a | `apres` : « Le module de a règle la distance, son argument l'angle. » (sans `fort`, §3.2) | (manipulation) |
| 12 `produit` · D puis Q (2.4.1) | entièrement rédigée au §5.2 | | |
| 13 `quotient` · Q (2.4.1) | même scène ; texte : « z′ ≠ 0. Écris z = (z/z′) × z′ et applique la règle du produit. » Avant : `apres` de `produit` (règles du produit). | `apres.tex` : \|z/z′\| = \|z\|/\|z′\|, arg(z/z′) ≡ arg z − arg z′ [2π] ; 1/z = (1/r)e^{−iθ} | « \|z/z′\| et arg(z/z′) ? » ✓ « \|z\|/\|z′\| et arg z − arg z′ » · ✗ « \|z\|/\|z′\| et arg z′ − arg z » (I-f : la fraction renversée sur les arguments) · ✗ « \|z\| − \|z′\| et arg z′ − arg z » (I-e, avec I-f ; le `fb` nomme les deux). Vote : \|z\|/\|z′\| deux fois (juste), arg z′ − arg z deux fois (faux) : le vote donne le premier leurre. |
| 14 `somme-arg` · Q (2.4.4) | titre neutre « L'argument de √3 + i » ; points √3 et i dessinés sur les axes, leur somme non dessinée. Texte : « arg(√3) ≡ 0 et arg(i) ≡ π/2 [2π]. » | `reveal` : le point √3 + i et son arc ; `apres` : « La règle vaut pour un produit, pas pour une somme. » | « Un argument de √3 + i ? » ✓ π/6 · ✗ π/2 (B-1 : la somme des arguments) · ✗ π/3 (I-d : cos et sin intervertis) |
| 15 `conj-arg` · Q (2.4.1, sm 2.2.3) | titre « Miroir et demi-tour » ; M(3 + 2i), arc θ « arg z » ; ni z̄ ni −z̄. Texte : « z̄ est le miroir de z par rapport à l'axe des réels, −z le demi-tour autour de O (première partie). » | `reveal` : `miroir` (z̄), puis `demi` (−z̄), arc π − θ ; `apres.tex` : arg z̄ ≡ −arg z ; arg(−z) ≡ arg z + π | « arg z ≡ θ. Un argument de −z̄ ? » ✓ π − θ · ✗ θ + π (I-c : l'opposé seul) · ✗ −θ (I-c : le conjugué seul) |

Coïncidence écartée (`somme-arg`) : la « moyenne des arguments » vaudrait π/4, juste quand les deux
modules sont égaux ; ici \|√3\| ≠ \|i\|, et π/4 n'est pas une option.

### Partie 4 · Les puissances

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `moivre` · Q · pari de la figure 3/3 (2.4.1) | « Les puissances » ; titre « Huit multiplications » ; vue 0, les points 1 et 1 + i. Texte : « 1 + i = √2e^{iπ/4}. Multiplie 1 par 1 + i, huit fois de suite. » | `reveal` : `vue:2`, `spir` 0 → 8 (250 ms par point) ; `apres.tex` : (re^{iθ})ⁿ = rⁿe^{inθ}, (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ), la [[moivre\|formule de Moivre]] ; `fort` : « Puissance n : le module à la puissance n, l'argument fois n. » | « (1 + i)⁸ = ? » ✓ 16 · ✗ 8√2 (I-g : module multiplié par 8) · ✗ 8√2e^{iπ/4} (I-g et I-t : module multiplié par 8, argument non multiplié ; le `fb` nomme les deux). Vote : module 8√2 deux fois (faux), argument 0 deux fois (juste) : le vote donne 8√2, faux. |
| 17 `rappel` · V (pause, A8 ; rappel espacé de `arg-calc`, étape 7) | texte : « mi-parcours : une pause, puis un rappel » ; scène `plan` vide (`zv:0`). « z = 1 − i√3. » | `reveal` : le point 1 − i√3 et son arc indirect ; `apres` : « \|z\| = 2 ; cos θ = ½ et sin θ = −√3/2 : M est en bas à droite. » Prépare a = 1 − i√3, le nombre de `bac-2`. | « Un argument de 1 − i√3 ? » ✓ \dfrac{-\pi}{3} · ✗ π/3 (I-a : le seul cosinus, arccos) · ✗ 2π/3 (B-2 : π ajouté sans raison, l'argument lu modulo π) |

### Partie 5 · Retour à l'énigme (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 18 `retour` · Q (2.4.1, 2.4.5) | « Retour à l'énigme » ; M(3 + 2i), M′(1 + 5i), lectures √13 et √26. Texte : « Dans l'énigme, multiplier par 1 + i faisait tourner M de π/4 autour de O, et l'éloignait. » **Le texte ne dit pas de combien** (aucun « agrandit de √2 »). Avant : le rappel ; plus haut, `moivre` a écrit 1 + i = √2e^{iπ/4} : l'élève doit relire le module comme facteur à retirer. | `reveal` : le point e^{iπ/4}z sur [OM′), à la distance √13 ; `apres` : « 1 + i = √2e^{iπ/4} : le √2 agrandit, le π/4 fait tourner. (1 + i)/√2 = e^{iπ/4}, de module 1 : multiplier par e^{iθ}, c'est tourner de θ autour de O, sans agrandir. C'est la forme des rotations des sujets : z′ = ½(√3 + i)z (2024). » (sans `fort`) | « Par quel nombre multiplier z pour tourner de π/4 sans agrandir ? » ✓ (1 + i)/√2 · ✗ 1 + i (+2b : le module oublié) · ✗ (1 + i)/2 (I-b : divisé par \|1 + i\|², sans la racine) |

### Partie 6 · Les transformations (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `rotation` · D puis Q (2.4.5) | entièrement rédigée au §5.3 ; s'appuie sur `retour`, fait à l'étape précédente | | |
| 20 `transfos` · sans action (2.4.5) | titre « Homothétie et translation » ; scène vide. Texte (deux `tex`) : homothétie de centre Ω, de rapport k réel non nul : z′ − ω = k(z − ω) ; translation de vecteur w⃗ d'affixe b : z′ = z + b. « Avec la rotation, ces trois écritures ont la forme z′ = az + b. » | | |
| 21 `reconnaitre` · Q (2.4.6) | titre « Reconnaître » ; scène vide. Texte : « z′ = ½(√3 − i)z. » Avant : les trois écritures (`rotation`, `transfos`). | `apres` : « ½(√3 − i) = cos(−π/6) + i sin(−π/6) = e^{−iπ/6}, de module 1. » | « C'est… » ✓ « une rotation de centre O, d'angle \dfrac{-\pi}{6} » · ✗ « une rotation de centre O, d'angle π/6 » (I-a : le signe de sin θ perdu) · ✗ « une homothétie de centre O, de rapport ½ » (B-3, avec +10 : le coefficient, qui porte un angle, lu comme un rapport ½ sans calculer le module). Vote : « rotation » deux fois (juste), angle ou rapport trois valeurs distinctes ; le leurre « homothétie, ½ » se trompe sur les deux composantes. |
| 22 `centre` · Q (2.4.6, sm 2.2.9) | titre « Le centre » ; scène vide. Texte : « z′ = iz + 2 − 2i est une rotation d'angle π/2. Son centre est le seul point fixe : ω = iω + 2 − 2i. » | `reveal` : Ω(2), un point et son image ; `apres` : « ω(1 − i) = 2 − 2i, donc ω = 2. En général, ω = b/(1 − a). Si a = 1, aucun point fixe : une translation. » | « ω = ? » ✓ 2 · ✗ 2 − 2i (+11 : le centre lu sur b) · ✗ −2 (+12 : signe perdu en isolant ω) |
| 23 `homothetie` · Q (2.4.5, 2.4.6 ; forme SExp 2021, Q3) | titre « Une homothétie » ; scène vide. Texte : « z′ = −2z + 3i est une homothétie. Son centre est son point fixe. » Avant : `centre` (ω = b/(1 − a)). | `reveal` : Ω(i), un point M et son image M′ de l'autre côté de Ω ; `apres` : « z′ − i = −2(z − i) : rapport −2, centre le point d'affixe i. Un rapport négatif envoie M′ de l'autre côté de Ω. » | « Son rapport et son centre ? » ✓ « rapport −2, centre le point d'affixe i » · ✗ « rapport −2, centre le point d'affixe 3i » (+11) · ✗ « rapport 2, centre le point d'affixe −3i » (+15 : le signe du rapport perdu, puis le centre recalculé avec 2 : 3i/(1 − 2)). Vote : rapport −2 deux fois (juste), centre trois valeurs distinctes ; le second leurre se trompe sur les deux. |

### Partie 7 · La géométrie par les complexes (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `angle` · D puis Q (2.4.4) | titre « Un angle, deux vecteurs » ; triangle A(1), B(1 + √3 + i), C(1 + 2i), vecteurs AB⃗ et AC⃗, **aucun arc**. Lignes : b − a et c − a sont les affixes de AB⃗ et AC⃗ (r : `rotation`, ligne 1) ; arg((c − a)/(b − a)) ≡ arg(c − a) − arg(b − a) (r : la règle du quotient) | `arcs:[triA]` sans valeur ; `apres.tex` : (AB⃗, AC⃗) ≡ arg((c − a)/(b − a)) [2π] et AC/AB = \|(c − a)/(b − a)\| | « Donc arg((c − a)/(b − a)) mesure… » ✓ « l'angle orienté (AB⃗, AC⃗) » · ✗ « l'angle orienté (u⃗, AC⃗) » (I-q) · ✗ « l'angle orienté (OB⃗, OC⃗) » (I-n) |
| 25 `angle-calc` · Q (2.4.4) | même triangle, arc en A sans valeur. Texte : « arg(c − a) ≡ π/2 et arg(b − a) ≡ π/6 [2π]. » | l'arc étiqueté « π/3 » | « (AB⃗, AC⃗) ≡ ? » ✓ π/3 · ✗ 2π/3 (I-f : les arguments ajoutés) · ✗ \dfrac{-\pi}{3} (I-f : l'ordre inversé) |
| 26 `nature` · Q (2.4.7) | titre « Le triangle ABC » / « A(1 + i), B(3 + 2i), C(3i) » ; le triangle tracé, sommets étiquetés, ni équerre ni marque d'égalité. | `reveal` : équerre en A, `eg` sur AB et AC ; `apres` : « \|i\| = 1 : AB = AC. arg i ≡ π/2 : (AB⃗, AC⃗) ≡ π/2. ABC est rectangle et isocèle en A. » | « (c − a)/(b − a) = ? » ✓ i · ✗ −i (I-f : la fraction renversée) · ✗ 5i (+7 : le numérateur (−1 + 2i)(2 − i) = 5i est juste, mais la division par \|2 + i\|² = 5 est oubliée). Les trois options ont la même forme. |
| 27 `aligne` · Q (2.4.4, 2.4.7) | **la scène est vidée** (le triangle de `nature` et son équerre s'effacent). Texte : « Trois points A, B, C. Cette fois, (c − a)/(b − a) est un réel non nul. » Avant : l'`apres` de `nature` (imaginaire pur : angle droit). | `reveal` : A(−1), B(1 + i), C(3 + 2i), alignés ((c − a)/(b − a) = 2) ; `apres.tex` : réel ⇔ (AB⃗, AC⃗) ≡ 0 ou π ⇔ alignés (vecteurs colinéaires) ; imaginaire pur non nul ⇔ (AB) ⊥ (AC) | « Que dire de A, B et C ? » ✓ « A, B et C sont alignés » · ✗ « (AB) et (AC) sont perpendiculaires » (I-o : réel et imaginaire pur confondus) · ✗ « AB = AC » (I-o : réel lu comme module 1) |

### Partie 8 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `bac` · Q | « Au bac » ; « Sujet SExp 2018, session normale, exercice 2, questions 2 et 3 » ; énoncé cité (§7) ; `plan` vue 3, le point A seul. Une ligne le dit : « 2)a) est une application directe (comme à l'étape “Un argument”) ; le premier geste qui demande de choisir est celui de 2)b). `bac-a` commente les deux. » | `apres` : la ligne b = e^{i2π/3}a | « Pour 2)b), premier geste ? » ✓ « traduire B = R(A) : b = e^{i2π/3}a » · ✗ « développer d·a et y reconnaître b » (+13) · ✗ « montrer que \|b\| = \|a\| » (+14) |
| 29 `bac-a` · D commenté | lignes du §7 (2.a, 2.b) ; B apparaît | | (sans action) |
| 30 `bac-b` · D commenté | lignes du §7 (3.a) ; C apparaît | | (sans action) |
| 31 `bac-c` · Q (2.4.4, 2.4.7) | 3)b) cité ; c/a = ½ + (√3/2)i (fin de `bac-b`) ; O, A, C sans marque | `reveal` : `eg` sur OA, OC, arc π/3 en O ; `apres` : « OA = OC et l'angle en O vaut π/3 : les deux autres valent (π − π/3)/2 = π/3. OAC est équilatéral. » | « Donc… » ✓ « OA = OC et (OA⃗, OC⃗) ≡ π/3 [2π] » · ✗ « OC = ½·OA et (OA⃗, OC⃗) ≡ π/3 [2π] » (+10) · ✗ « OC = ½·OA et (OC⃗, OA⃗) ≡ π/3 [2π] » (+10 et I-f : l'ordre des vecteurs ; le `fb` nomme les deux). Vote : OC = ½·OA deux fois (faux), (OA⃗, OC⃗) deux fois (juste) : le vote donne le premier leurre. |
| 32 `bac-copie` · `html` | la rédaction 2)a) à 3)b), barème du sujet | | (sans action) |
| 33 `bac-2` · Q (2.4.5) | « Sujet SExp 2019, session normale, exercice 2 » ; question 3 citée ; a = 1 − i√3 ; vue 0, A, B, C. | `apres` : « e^{−iπ/3} = ½ − (√3/2)i = ½(1 − i√3) = ½a. » (le passage exponentielle → algébrique, déjà fait à `vers-alg`) | « Première ligne : z′ = ? » ✓ z′ = e^{−iπ/3}z · ✗ z′ = e^{iπ/3}z (I-k) · ✗ z′ = −(π/3)z (I-l) |
| 34 `bac-2-b` · Q puis D commenté (2.4.5, 2.4.7) | question 4 citée. Avant : la question 3 (« Vérifier que z′ = ½az ») et l'`apres` de `bac-2`. **h n'est pas affiché.** | `apres`, lignes commentées : h = ½ab = (1 + √3) + (1 − √3)i (r : le calcul) ; p = a − c = (1 − √3) − (1 + √3)i (r : l'énoncé) ; ip = (1 + √3) + (1 − √3)i = h (r : i(x + iy) = −y + ix) ; « h/p = i : OH = OP et (OP⃗, OH⃗) ≡ π/2. » H apparaît | « H = R(B). Première ligne : h = ? » ✓ h = ½ab (réutiliser la question 3) · ✗ h = ½a + b (+1 : l'image par une rotation prise pour une somme) · ✗ h = e^{iπ/3}b (I-k : le signe de l'angle perdu) |

### Partie 9 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 35 `q1` · V · copie fautive | « Une copie : “(c − a)/(b − a) = 2i, donc le triangle ABC est rectangle.” Que lui manque-t-il ? » | `apres` : « \|2i\| = 2 : AC = 2AB, il n'est pas isocèle. » | ✓ « le sommet : il est rectangle en A » · ✗ « rien : le mot « rectangle » suffit » (B-4) · ✗ « « isocèle » : \|2i\| donne AB = AC » (I-o) |
| 36 `q2` · V · copie fautive | « Une copie : “z′ = iz + 4 est la rotation de centre O et d'angle π/2.” Son erreur ? » | `apres` : « ω = 4/(1 − i) = 2 + 2i. » | ✓ « le centre : c'est le point d'affixe 2 + 2i » · ✗ « le centre : c'est le point d'affixe 4 » (+11) · ✗ « aucune : z′ = iz + 4 tourne autour de O » (I-j) |
| 37 `q3` · V · copie fautive (2.4.2 ; forme « Ecrire … sous forme trigonométrique », SExp 2018 2)a), SExp 2021 5)b)) | « Une copie : “z = −2(cos(π/5) + i sin(π/5)) : c'est une forme trigonométrique, de module −2 et d'argument π/5.” Son erreur ? » | `apres` : « Une forme trigonométrique exige r > 0. −2(cos(π/5) + i sin(π/5)) = 2(cos(6π/5) + i sin(6π/5)) : module 2, un argument 6π/5 (ou \dfrac{-4\pi}{5}). » | ✓ « le module est 2, et un argument est π/5 + π » · ✗ « aucune : r = −2 est permis » (+8 : r > 0 ignoré) · ✗ « le module est 2, et un argument est \dfrac{-\pi}{5} » (I-c : l'opposé traité comme le conjugué). Vote : module 2 deux fois (juste), argument trois valeurs ; le premier leurre se trompe sur les deux. Renvoi : gabarit 1. |
| 38 `fin` · `end` | cinq lignes : arg(z) ≡ θ [2π] se lit sur cos θ et sin θ ; z = r(cos θ + i sin θ) = re^{iθ}, r > 0, et retour par cos θ et sin θ ; produit : modules multipliés, arguments ajoutés (pas pour une somme) ; z′ − ω = e^{iθ}(z − ω), z′ − ω = k(z − ω), z′ = z + b ; (c − a)/(b − a) : angle (AB⃗, AC⃗) et rapport AC/AB. Les trois paris rappelés ; renvois piège par piège (§8) ; la séance 2 annoncée. | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `ou-va` · question, pari de la figure 1/3 (étape 3)

- **Partie** : L'énigme. **Scène** `plan`, `set: { vue: 0, axeI: 1, lab: 1, zv: 1, z: '3+2i', geste: 'rot',
  rc: 'O', rth: 'pi/4', rk: 'r2', u: 0, opts: 'ouva', ov: 1, sub: 'Multiplier par 1 + i' }`. M étiqueté
  « 3 + 2i ». Trois cercles pointillés A, B, C, centrés aux points d'affixes −2 + 3i, 1 + 5i et
  4 + 3i, sans étiquette d'affixe sur la figure. Aucun arc, aucune longueur, aucun autre point.
- **Texte** : « Dans la première partie, multiplier par i faisait tourner le point d'un quart de tour
  autour de O. » « Multiplie maintenant z = 3 + 2i par 1 + i. » `fort` : « Où arrive le point d'affixe
  (1 + i)z ? »
- **Question** (`VF`, la bonne n'est pas la première) :
  1. ✗ « en A, au point d'affixe −2 + 3i » · fb : « Tu as fait un quart de tour, comme pour i. Mais le
     facteur est 1 + i, pas i : le produit se développe. » · indice : « Développe (1 + i)(3 + 2i) avec
     i² = −1 : quelle partie réelle trouves-tu ? »
  2. ✓ « en B, au point d'affixe 1 + 5i » · fb : « Oui : (1 + i)(3 + 2i) = 3 + 2i + 3i + 2i² = 1 + 5i. »
  3. ✗ « en C, au point d'affixe 4 + 3i » · fb : « Tu as ajouté 1 + i : c'est la translation de la première
     partie. Ici, on multiplie. » · indice : « z + (1 + i) ou (1 + i) × z : lequel cherche-t-on ? »
- **Révélation** : `ov` 1 → 0 ; `u` 0 → 1 (1 800 ms) : M glisse sur l'arc de spirale (angle u·π/4,
  distance √13 × (√2)^u) ; à la fin seulement, l'étiquette « M′ », les segments OM et OM′ en
  pointillé, `t1` « OM = √13 », `t2` « OM′ = √26 ». **Aucun arc, aucun angle chiffré** : c'est la
  question suivante.
- **Après** (`html`) : « Le point a tourné autour de O, et il s'est éloigné : OM′ = √2 × OM. Ni quart
  de tour, ni translation. La spirale montre le résultat du calcul, rien de plus. » (La dernière
  phrase répond à la critique de fidélité sur `sm 2.2.8` : la spirale n'est pas présentée comme une
  transformation à reconnaître, décision 3.)
- Conceptions : (1) I-p ; (3) +1. Coïncidences écartées : i² = +1 donne 5 + 5i, le produit terme à
  terme 3 + 2i ; aucun n'est une option.

### 5.2 `produit` · dérivation avec une ligne choisie (étape 12)

- **Partie** : Multiplier. **Scène** `plan`, l'état final de `fois-a-curseur` (z, a, az), sans curseur.
- **Texte** : « Prends deux nombres non nuls z et z′ sous forme trigonométrique, et calcule zz′. »
  (Le texte ne redit pas la règle attendue.)
- **`deriv`** :
  1. zz′ = rr′(cos θ + i sin θ)(cos θ′ + i sin θ′) · r : « z = r(cos θ + i sin θ), z′ = r′(cos θ′ + i sin θ′) :
     on regroupe les modules »
  2. = rr′[(cos θ cos θ′ − sin θ sin θ′) + i(sin θ cos θ′ + cos θ sin θ′)] · r : « on développe, avec
     i² = −1 » (deux rangées, §3.3)
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne ; `label` « La ligne suivante ? ») :
  1. ✗ « rr′[cos(θ − θ′) + i sin(θ − θ′)] » · fb : « Tu as pris les deux formules de différence. Avec
     un signe moins entre les produits de cosinus, c'est cos(a + b) ; avec un signe plus entre les
     produits mixtes, c'est sin(a + b). » · indice : « cos θ cos θ′ − sin θ sin θ′ : quelle formule
     de trigonométrie reconnais-tu ? »
  2. ✓ « rr′[cos(θ + θ′) + i sin(θ + θ′)] » · fb : « Oui : ce sont les formules d'addition. Le module de
     zz′ est rr′, et θ + θ′ en est un argument. »
  3. ✗ « rr′[cos(θ − θ′) + i sin(θ + θ′)] » · fb : « Tu as pris la formule de cos(a − b). Avec un signe
     moins entre les deux produits, c'est cos(a + b). » · indice : « cos(a + b) = cos a cos b … sin a sin b :
     quel signe ? »
- **Après** : `tex` |zz′| = |z| × |z′| ; arg(zz′) ≡ arg z + arg z′ [2π] ; re^{iθ} × r′e^{iθ′} = rr′e^{i(θ + θ′)}.
  `html` : « C'est pour cela qu'on écrit e^{iθ} : les exposants s'ajoutent, comme pour une
  exponentielle. » `fort` : « Les modules se multiplient, les arguments s'ajoutent. »
- Conceptions : (1) +4, les deux faces (confusion de signe complète) ; (3) +4, une face. Vote :
  cos(θ − θ′) deux fois (faux), sin(θ + θ′) deux fois (juste) : le vote donne l'option 3, fausse.
  I-f reste affrontée par `wessel`, `quotient`, `angle-calc`, `nature`. Capacité `sexp 2.4.1`. La
  première question ouverte de l'énigme (« vaut-elle pour tous les nombres ? ») est fermée ici.

### 5.3 `rotation` · dérivation, puis un calcul (étape 19)

- **Partie** : Les transformations. **Scène** `plan`, `set: { zv: 1, z: '3+2i', pts: 'omega1', pv: 1,
  geste: 'rot', rc: '1', rth: 'pi/2', rk: '1', u: 0, eq: 0, sub: 'Tourner autour de Ω' }`. Ω étiqueté
  « Ω(1) », M étiqueté « M(3 + 2i) ». Rien d'autre.
- **Texte** : « Tu viens de le trouver : autour de O, tourner de θ, c'est multiplier par e^{iθ}. »
  « Pour tourner autour d'un autre point Ω, d'affixe ω, fais tourner le vecteur ΩM⃗. » (La règle
  s'appuie sur `retour`, l'étape précédente ; elle n'est plus affirmée sans avoir été construite.)
- **`deriv`** :
  1. ΩM⃗ a pour affixe z − ω · r : « l'[[affixe-vecteur|affixe d'un vecteur]] : celle de l'extrémité
     moins celle de l'origine, comme dans AB = |b − a| »
  2. z′ − ω = e^{iθ}(z − ω) · r : « ΩM′⃗ est ΩM⃗ tourné de θ : on multiplie par e^{iθ} »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « Ω(1), θ = π/2 et M(3 + 2i). z′ = ? »
  1. ✗ « −2 + 2i » · fb : « Tu as calculé z′ − ω, pas z′ : il reste à ajouter ω = 1. » · indice : « La
     ligne 2 donne z′ − ω. Que vaut z′ ? »
  2. ✓ « −1 + 2i » · fb : « Oui : e^{iπ/2} = i, z′ − 1 = i(2 + 2i) = −2 + 2i, donc z′ = −1 + 2i. »
  3. ✗ « 3 − 2i » · fb : « Tu as tourné dans le sens des aiguilles d'une montre, avec −i. Un angle de
     π/2 se compte dans le sens direct : e^{iπ/2} = i. » · indice : « cos(π/2) + i sin(π/2) = ? »
- **Révélation** : `u` 0 → 1 (1 600 ms) : M tourne autour de Ω sur un cercle ; à la fin, ΩM et ΩM′ en
  pointillé, `eq` 0 → 1 (équerre en Ω), étiquette « M′(−1 + 2i) ».
- **Après** : `tex` z′ − ω = e^{iθ}(z − ω) ; `html` : « Vérifie : ΩM = |2 + 2i| = 2√2 = |−2 + 2i| = ΩM′. »
- Conceptions : (1) I-m ; (3) I-k. Coïncidence écartée : centre oublié, iz = −2 + 3i, n'est pas une
  option (et vaut la réponse de `fois-i` de la première partie : à garder hors des options).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/nombres-complexes-2/items.yaml` (I-, préfixe
`mc.math.maths_complexes_trigo.`) ; bible B2 (B-) ; première partie (cx1) ; ajoutées ici (+), avec leur
raison. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape(s) (leurre) |
|---|---|---|---|
| B-1 | arg(z + z′) = arg z + arg z′ | bible | `somme-arg` ; gabarit 7 |
| B-2 | l'argument réduit modulo π, ou la mauvaise mesure principale | bible ; I-h | `sav-test`, `rappel` (2π/3) ; gabarits 1, 2 |
| B-3 | le rapport et l'angle confondus dans z′ − ω = a(z − ω) | bible ; I-i | `reconnaitre` (le coefficient ½(√3 − i), qui porte un angle, lu comme un rapport ½ ; avec +10) ; gabarit 4 (« homothétie de rapport complexe a ») |
| B-4 | « rectangle » sans dire en quel sommet | bible | `q1` ; gabarit 5 |
| I-a | l'argument lu sur un seul des deux nombres cos θ, sin θ | items | `arg-calc` (cos), `rappel` (cos), `reconnaitre` (sin) ; gabarit 1 |
| I-b | le module sans la racine | items | `retour` ; gabarit 1 |
| I-c | arg z̄ = −arg z et arg(−z) = arg z + π mal composés (une seule règle, ou elles s'annulent ; l'opposé traité comme le conjugué) | items | `conj-arg` (deux faces), `q3` ; gabarit 7 |
| I-d | e^{iθ} mal défini : cos et sin intervertis | items | `somme-arg`, `vers-alg` ; gabarit 1 |
| I-e | les modules additionnés (produit) ou soustraits (quotient) | items | `quotient` ; gabarit 2 |
| I-f | l'opération ou l'ordre faux sur les arguments (multipliés, soustraits pour un produit, ajoutés pour un quotient, fraction ou vecteurs dans le mauvais ordre) | items | `wessel`, `quotient`, `angle-calc` (deux faces), `nature`, `bac-c` ; gabarits 2, 5 |
| I-g | Moivre : module multiplié par n | items | `moivre` ; gabarit 2 |
| I-h | Moivre : la puissance lue modulo π (2π pris pour π) | items | rangée sous B-2 : `sav-test`, `rappel` ; gabarit 2 (nθ réduit modulo π). N'est plus un leurre de `moivre` (option remplacée, §4) |
| I-i | le complexe pris pour un rapport d'homothétie | items | gabarit 4 (avec B-3) |
| I-j | la transformation écrite autour de O alors que le centre est ailleurs | items | `q2` ; gabarit 3 |
| I-k | e^{−iθ} pour un angle +θ (ou l'inverse) | items | `rotation`, `bac-2`, `bac-2-b` ; gabarit 3 |
| I-l | θ pris pour coefficient au lieu de e^{iθ} | items | `bac-2` ; gabarit 3 |
| I-m | le + ω oublié en isolant z′ | items | `rotation` ; gabarit 3 |
| I-n | le sommet ignoré : le rapport pris depuis O (c/b) | items | `angle` ; gabarit 5 |
| I-o | lecture du quotient : module et argument intervertis ou à moitié lus, réel et imaginaire pur confondus | items | `aligne` (deux faces), `q1` ; gabarit 5 |
| I-p | toute multiplication fait un quart de tour | items | `ou-va` |
| I-q | l'angle lu comme une direction depuis l'axe au lieu d'un écart | items | `angle` ; gabarit 5 |
| I-r | une rotation inventée quand a est un réel positif | items | gabarits 4, 7 |
| I-s | module et argument intervertis (`similitude-module-argument-roles`, sans le mot « similitude ») | items | gabarit 2 |
| I-t | Moivre : argument non multiplié par n | items | `moivre` (avec I-g) ; gabarit 2 |
| cx1 | multiplier par i, c'est échanger Re et Im | première partie (`fois-i`) | affrontée dans la première partie ; plus de leurre ici (`bac-2-b` changé, §4) ; la ligne ip commentée de `bac-2-b` rappelle le bon geste |
| +0 | mesure principale : 2π − x au lieu de x − 2π | ajoutée (signe d'une soustraction) | `sav-test` |
| +1 | multiplier par w, c'est translater par w ; l'image par une transformation prise pour une somme | ajoutée (la somme de la première partie) | `ou-va`, `bac-2-b` |
| +2 | multiplier ne fait que tourner (le module oublié) ; +2b : le module de 1 + i oublié en voulant tourner | ajoutée (héritée de ×i, de module 1) | `fois-a`, `retour` |
| +3 | multiplier n'agrandit que (l'argument oublié) | ajoutée | `wessel`, `fois-a` |
| +4 | cos(a + b) confondu avec cos(a − b), sin(a + b) avec sin(a − b) | ajoutée (formules d'addition) | `produit` (deux faces) |
| +5 | θ tiré de tan θ = b/a, sans le quadrant | ajoutée (méthode courante à la calculatrice) | `arg-calc` ; gabarit 1 |
| +6 | e^{iθ} vers la forme algébrique : la valeur remarquable prise sans le signe du quadrant | ajoutée (passage « réciproquement », `sexp 2.4.2`) | `vers-alg` ; gabarit 1 |
| +7 | le quotient par le conjugué sans diviser par \|b − a\|² | ajoutée (calcul réel du quotient, première partie « diviser par le conjugué ») | `nature` ; gabarit 5 |
| +8 | une écriture r(cos θ + i sin θ) avec r < 0 prise pour une forme trigonométrique | ajoutée (forme des questions « Ecrire … sous forme trigonométrique », SExp 2018 2)a), 2021 5)b) ; fréquence en copie non vérifiée) | `q3` ; gabarit 1 |
| +10 | le module lu sur la partie réelle ou sur le coefficient (\|½ + (√3/2)i\| pris pour ½, ½(√3 − i) lu « rapport ½ ») | ajoutée | `bac-c`, `reconnaitre` |
| +11 | le centre lu sur b dans z′ = az + b | ajoutée | `centre`, `homothetie`, `q2` ; gabarit 4 |
| +12 | signe perdu en isolant ω : b/(a − 1) | ajoutée | `centre` ; gabarit 4 |
| +13 | « montrer que » traité en développant le résultat sans connaître l'un des membres | ajoutée (forme de copie) | `bac` |
| +14 | l'égalité des modules suffit à placer un point | ajoutée | `bac` |
| +15 | le signe d'un rapport d'homothétie négatif perdu | ajoutée (déjà un piège du gabarit 3) | `homothetie` ; gabarits 3, 4 |

**B-3 dans `reconnaitre`** : l'ancien leurre « homothétie de rapport ½(√3 − i) » était éliminé par
l'écran (le catalogue dit « rapport k réel ») ; le nouveau, « homothétie de rapport ½ », garde la
conception de la fiche (le nombre a, qui porte l'angle, pris pour un rapport) sous une forme que
l'écran ne réfute pas : il faut calculer le module de ½(√3 − i) pour l'écarter.

**Un leurre principal par question** : `sav-test` B-2, `ou-va` I-p, `wessel` I-f, `arg-calc` I-a,
`vers-alg` I-d, `fois-a` +2, `produit` +4, `quotient` I-f, `somme-arg` B-1, `conj-arg` I-c, `moivre`
I-g, `rappel` I-a, `retour` +2, `rotation` I-m, `reconnaitre` B-3, `centre` +11, `homothetie` +15,
`angle` I-q, `angle-calc` I-f, `nature` +7, `aligne` I-o, `bac` +13, `bac-c` +10, `bac-2` I-k,
`bac-2-b` I-k, `q1` B-4, `q2` +11, `q3` +8. Les quatre conceptions de la fiche bible ont un leurre
dans la leçon.

**Conceptions d'`items.yaml` laissées ailleurs** : séance 2 : equation-complexe-cherche-reels,
racines-nombre-incomplet, racines-pas-2pi-sur-n, racines-module-non-racine,
ensemble-points-locus-confondu, demi-angle-coefficient-negatif-mal-corrige, angle-moitie-perdu,
puissance-confondue-angle-multiple, linearisation-facteur-2n-oublie ; première partie :
mult-par-i-non-rotation ; gabarits seulement : similitude-module-argument-roles (gabarit 2, sous le
nom « module et argument intervertis » : le mot « similitude » n'est pas employé).

---

## 7. Au bac (B6)

### 7.1 L'exemple commenté

**Bac SExp 2018, session normale, exercice 2, questions 2 et 3** (3 points pour l'exercice ;
2)a) 0,25, 2)b) 0,5, 3)a) 0,75, 3)b) 0,75 ; `docs/sujets/maths/nombres-complexes-1.md`, statut
« vérifié avec correction de fond », a = −½ + (3/2)i sans radical, confirmé au zoom). C'est la suite du
second exemple de la première partie : a y était la racine de partie imaginaire positive de
2z² + 2z + 5 = 0. Le sujet n'a pas de figure : la scène (vue 3) est une aide de la leçon, et l'écran le
dit (« le sujet ne donne pas de figure »).

Énoncé cité mot pour mot :

> 2) Dans le plan complexe rapporté à un repère orthonormé direct $(O, \vec{u}, \vec{v})$, on considère la rotation $R$ de centre $O$ et d'angle $\dfrac{2\pi}{3}$
>    a) (0,25) Ecrire sous forme trigonométrique le nombre complexe $d = -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i$
>    b) (0,5) On considère le point $A$ d'affixe $a = -\dfrac{1}{2} + \dfrac{3}{2}i$ et le point $B$ image du point $A$ par la rotation $R$. Soit $b$ l'affixe du point $B$, montrer que $b = d \cdot a$
> 3) Soit $t$ la translation de vecteur $\overrightarrow{OA}$ et $C$ l'image de $B$ par la translation $t$ et $c$ l'affixe de $C$
>    a) (0,75) Vérifier que $c = b + a$ et en déduire que $c = a\left(\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i\right)$ *(on pourra utiliser la question 2)b))*
>    b) (0,75) Déterminer $\arg\left(\dfrac{c}{a}\right)$ puis en déduire que le triangle $OAC$ est équilatéral.

- `bac` : le premier geste (question, §4).
- `bac-a` (D commenté) : |d| = √(¼ + ¾) = 1 ; cos θ = −½ et sin θ = √3/2 (r : les deux signes ; ici le
  cosinus seul donnerait déjà 2π/3, parce que sin θ > 0 : regarde toujours les deux) ;
  d = cos(2π/3) + i sin(2π/3) = e^{i2π/3} ; B = R(A) : b = e^{i2π/3}a = d·a (r : rotation de centre O).
- `bac-b` (D commenté) : c = b + a (r : la translation de vecteur OA⃗ ajoute a) ; = da + a = a(d + 1)
  (r : 2)b)) ; d + 1 = ½ + (√3/2)i.
- `bac-c` : la conclusion de 3)b) (question, §4).
- `bac-copie` (`html`) : la rédaction en quatre blocs ; « Barème du sujet : 0,25 + 0,5 + 0,75 + 0,75. La
  question 1 (0,75) était l'exemple de la première partie. » Aucune phrase sur ce que fait « le
  correcteur ».

### 7.2 Le second exemple, que l'élève complète

**Bac SExp 2019, session normale, exercice 2, questions 3 et 4** (3 points pour l'exercice ; 3) 0,5,
4)a) 0,5, 4)b) 0,5 ; même fichier, statut vérifié). L'élève choisit deux lignes (`bac-2`, `bac-2-b`).

> 2. Dans le plan complexe rapporté à un repère orthonormé direct $(O,\vec{u},\vec{v})$, on considère les points $A$, $B$, $C$ et $D$ d'affixes respectives $a = 1 - i\sqrt{3}$, $b = 2 + 2i$, $c = \sqrt{3} + i$ et $d = -2 + 2\sqrt{3}$
>
> 3. (0,5) On considère $z$ l'affixe d'un point $M$ et $z'$ l'affixe de $M'$ image de $M$ par la rotation $R$ de centre $O$ et d'angle $\dfrac{-\pi}{3}$
>    Vérifier que $z' = \dfrac{1}{2}az$
> 4. Soient $H$ l'image du point $B$ par la rotation $R$, $h$ son affixe et $P$ le point d'affixe $p$ tel que $p = a - c$
>    a) (0,5) Vérifier que $h = ip$
>    b) (0,5) Montrer que le triangle $OHP$ est rectangle et isocèle en $O$

(La ligne de la question 2 est citée parce qu'elle définit a, b, c ; ses sous-questions a) et b),
l'alignement de A, C et D, ne sont pas demandées ici : gabarit 5.) La conclusion de 4)b) est écrite
dans l'énoncé : la leçon ne la pose donc pas en question. Le geste du bac en 4)a) est de **réutiliser
la question 3** : H = R(B) donne h = ½ab. C'est la ligne que l'élève choisit (`bac-2-b`) ; l'`apres`
commente ensuite p = a − c, ip = h, puis h/p = i, OH = OP, (OP⃗, OH⃗) ≡ π/2. Les deux lignes choisies
de B6 sont donc z′ = e^{−iπ/3}z (`bac-2`) et h = ½ab (`bac-2-b`).

**Le premier geste de l'exemple commenté** (B6) : `bac` le pose sur 2)b), et l'écran dit pourquoi
(2)a) est une application directe, déjà faite à `arg-calc` ; `bac-a` la commente).

**Autres sujets lus, gardés pour les gabarits** : SExp 2020 (a = 4(cos π/12 + i sin π/12), z′ = ¼az,
a⁴ = 128b et alignement), 2021 (homothétie de centre O, rotation de centre A, argument de d − b, angle
(BI⃗, BD⃗)), 2022 (translation de vecteur OA⃗, rotation de centre D d'angle 2π/3, (b − c)/(a − c) sous
forme trigonométrique), 2023 (forme trigonométrique de a, alignement, 2arg(b) ≡ π/4, z′ = ½az, angle
(AC⃗, AB⃗)), 2024 (|a| = √6, arg a ≡ −π/4, b/a sous forme exponentielle, b²⁴ réel, z′ = ½(√3 + i)z,
triangle rectangle en O). Côté SM : 2019 II.1 (quotient (b − a)/ω, orthogonalité), 2024 II.1-2
(alignement, quotient imaginaire pur), 2025 II.1 (perpendicularité, alignement par quotients) emploient
les outils de cette leçon sur des nombres à paramètre ; le reste des sujets SM relève de la séance 2.

---

## 8. Les exercices générés (`components/pilote/exercices/complexes-2.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Réponses exactes** (choix parmi des options exactes, ou expression exacte
comparée par sa valeur) : aucune tolérance numérique. Les angles tirés sont des multiples de π/12 ;
les modules de la forme p√q. **Rejet** : un tirage est refusé si un leurre égale la réponse (par la
valeur, modulo 2π pour un angle) ou un autre leurre. **Aucune question ne redonne une valeur qu'une
question précédente du même exercice fait trouver** (toutes sont à l'écran ensemble).

**Niveaux** : les trois habiletés du cadre, 1 « application directe », 2 « connaissances non
explicites, situation habituelle », 3 « situations inhabituelles, synthèse ». **Poids de tirage** : PC,
SVT 50 / 35 / 15 (`maths-sexp.yaml` l. 23-25) ; SM 40 / 40 / 20 (`maths-sm.yaml` l. 21-23). Aucun
gabarit n'est réservé à une filière.

| # | id | Niveau | Tirage et réponse | Pièges (calcul) et rejets | Capacités |
|---|---|---|---|---|---|
| 1 | `forme-trigo` | 1 | θ ∈ {±π/6, ±π/4, ±π/3, ±2π/3, ±3π/4, ±5π/6} ; r ∈ {1, √2, 2, √3, 2√2, 2√3, 4, √6} ; z donné sous forme algébrique exacte. Questions : \|z\| ; **un argument de z** (forme des sujets : « un argument », SExp 2021 Q5a ; « arg(a) ≡ −π/4 [2π] », SExp 2024 Q1), réponse comparée **modulo 2π** ; la forme exponentielle (sans redonner r ni θ). **Dans l'autre sens** (forme SExp 2021, Q2a, « Ecrire a sous forme algébrique ») : un second z′ = r′e^{iθ′}, tiré à part, à écrire sous forme algébrique. Réponse : r, θ, re^{iθ} ; r′cos θ′ + ir′sin θ′. | r² (I-b) ; arccos(a/r) (I-a, face cos) ; arcsin(b/r) (I-a, face sin) ; arctan(b/a) (+5) ; π/2 − θ (I-d) ; θ ± π (B-2) ; −r(cos θ″ + i sin θ″) proposé comme forme trigonométrique (+8). On garde deux leurres d'argument distincts de θ **modulo 2π** et entre eux, dans cet ordre de priorité ; au premier quadrant, où arccos, arcsin et arctan donnent tous θ, il reste π/2 − θ et θ − π (si θ = π/4, π/2 − θ = θ : on prend θ − π et −θ). Sens réciproque : cos et sin intervertis (I-d) ; le signe du quadrant perdu (+6) ; **rejet si θ′ ≡ π/4 [π]** pour I-d (cos θ′ = sin θ′ : l'intervertir tombe juste) ; si θ′ ≡ −π/4 [π], on vérifie que le leurre I-d diffère du leurre +6. La mesure principale reste un prérequis (`sav-test`), pas une exigence du gabarit. | `sexp 2.4.1`, `2.4.2` ; `sm 2.2.1` |
| 2 | `produit-puissance` | 1-2 (3 pour « le plus petit n ») | z₁ = r₁e^{iθ₁}, z₂ = r₂e^{iθ₂} (mêmes listes) ; z₁z₂, z₁/z₂, z₁ⁿ (n ∈ {2 … 12}) ; aux niveaux 1-2, **« vérifier que zⁿ est réel »** pour un n donné (forme SExp 2024 Q2b, « vérifier que b²⁴ est un nombre réel » ; SExp 2020 Q3d, « montrer que a⁴ = 128b ») ; au niveau 3 seulement, « le plus petit n ≥ 1 tel que zⁿ soit réel ». Réponse : module r₁r₂, r₁/r₂, r₁ⁿ ; argument réduit ; nθ ≡ 0 [π] ; n minimal avec nθ ≡ 0 [π]. | r₁ + r₂ (I-e) : **rejet si r₁ + r₂ = r₁r₂** (r₁ = r₂ = 2) ; θ₁ − θ₂ pour un produit, θ₂ − θ₁ pour un quotient (I-f) ; n·r (I-g) : **rejet si n·r = rⁿ** (r = 2, n = 2) ; θ (I-t) ; nθ non réduit, ou réduit modulo π (B-2) ; n minimal avec nθ ≡ 0 [2π] (le réel exigé positif, B-2 ; ex. θ = π/12 : 24 au lieu de 12) ; module et argument intervertis (I-s). | `sexp 2.4.1` ; `sm 2.2.1`, `2.2.3` |
| 3 | `ecrire-transformation` | 1-2 | type : translation (b entier de Gauss non nul) ; homothétie (ω entier de Gauss, k ∈ {−3, −2, −½, ½, 2, 3}) ; rotation (ω entier de Gauss, θ ∈ {±π/2, π, ±π/3, ±2π/3, ±π/4, ±π/6}) ; M entier de Gauss ≠ ω. Questions : l'écriture z′ = az + b ; l'affixe de M′. Réponse : a ∈ {1, k, e^{iθ}}, b = ω(1 − a) (ou b donné). | z′ = az (I-j) : **rejet si ω = 0** ; z′ = a(z − ω) (I-m) : rejet si ω = 0 ; e^{−iθ} (I-k) : **rejet si θ = π** (e^{−iπ} = e^{iπ}) ; z′ = θz (I-l, en option seulement) ; homothétie de rapport \|k\| pour k < 0 (signe perdu). | `sexp 2.4.5` ; `sm 2.2.8` (sans composées), `2.2.9` |
| 4 | `reconnaitre-transformation` | 2 | z′ = az + b, a ∈ {1} ∪ {−3, −2, −½, ½, 2, 3} ∪ {e^{iθ}, θ dans la liste du gabarit 3, écrit sous forme algébrique : i, −i, ½(√3 ± i), ½(1 ± i√3), (√2/2)(1 ± i), ½(−1 ± i√3)} ; b entier de Gauss, non nul si a = 1. Questions : nature ; rapport ou angle ; centre ω = b/(1 − a), ou vecteur d'affixe b. **a = −1 exclu** (homothétie de rapport −1 et rotation d'angle π à la fois). | homothétie de rapport complexe a (I-i, B-3) ; rotation pour a réel positif (I-r) ; angle de signe perdu ou cos et sin intervertis (I-a, I-d) ; centre b (+11) ; centre b/(a − 1) (+12) : distinct dès que b ≠ 0. | `sexp 2.4.6` ; `sm 2.2.8`, `2.2.9` |
| 5 | `angle-alignement` | 2-3 | A entier de Gauss ; u = b − a entier de Gauss non nul ; q ∈ {k réel ∉ {0 ; ±1}, ki (k ∉ {0 ; ±1}), ±i, e^{±iπ/3}, e^{±iπ/4}·√2} ; C = A + q·u (exact). Questions : (c − a)/(b − a) ; la conclusion (alignés, rectangle en A, isocèle en A, rectangle et isocèle, équilatéral) ; la mesure de (AB⃗, AC⃗). | c/b (I-n) : **rejet si a = 0** ; (b − a)/(c − a) (I-f) : rejet si q = 1/q ; module oublié ou ajouté (I-o) ; réel et imaginaire pur confondus (I-o) ; mauvais sommet (B-4) ; −arg q (I-f) ; arg(c − a) seul (I-q) : **rejet si arg(b − a) ≡ 0**, où l'erreur tombe juste. | `sexp 2.4.4`, `2.4.7` ; `sm 2.2.2` (partiel), `2.2.3`, `2.2.10` |
| 6 | `probleme-rotation` | 3 (enchaîné) | forme SExp 2018, 2019, 2023, 2024 : a = re^{iα} (algébrique exacte) ; R de centre O et d'angle θ ∈ {±π/6, ±π/4, ±π/3, ±2π/3} ; c tel que e^{iθ} = c/2 ou c/4 (forme « z′ = ½az ») ; un point B. Questions : forme trigonométrique de a ; la ligne z′ = e^{iθ}z puis l'identification ; l'argument de l'image de A (α + θ, sans rappeler α) ; la nature du triangle OAA′ (isocèle en O, équilatéral si θ = ±π/3, rectangle isocèle si ±π/2). | pièges des gabarits 1, 3 et 5 ; e^{iθ} écrit ½c quand c/4 est demandé (coefficient lu sans module) ; nature lue sans le sommet O (B-4). | `sexp 2.4.1`, `2.4.2`, `2.4.5`, `2.4.7` ; `sm 2.2.1`, `2.2.9`, `2.2.10` |
| 7 | `proprietes-argument` | 1-2 | z = re^{iθ} ; arg z̄, arg(−z), arg(−z̄), arg(kz) (k réel non nul, négatif une fois sur deux), arg(1/z), arg(iz) ; arg(z + w) pour z, w sur les axes, **de modules différents**. | une seule des deux règles, ou elles s'annulent (I-c) ; k < 0 sans effet, ou k > 0 qui ajoute π (I-r) ; arg(1/z) = 1/θ ; arg(z + w) = arg z + arg w (B-1) ; la moyenne des arguments, juste si les modules sont égaux : d'où des modules différents. | `sexp 2.4.1`, `2.4.4` ; `sm 2.2.1`, `2.2.3` |

Chaque capacité de gabarit est enseignée dans la leçon (B7) : le passage dans les deux sens par
`arg-calc` et `vers-alg` ; r > 0 par `trigo` et `q3` ; l'homothétie par `transfos` et la question
`homothetie` (rapport et centre, forme SExp 2021 Q3) ; la translation par `transfos`, l'`apres` de
`centre` (a = 1) et `bac-b` (commenté) ; la colinéarité par `aligne`. Renvois de `fin` : argument,
quadrant, retour à la forme algébrique, r > 0 → 1 ; produit, quotient, Moivre → 2 ; écrire une
rotation → 3 ; reconnaître, centre, homothétie → 4 ; quotient, sommet, nature → 5 ; sujet complet →
6 ; conjugué, opposé, somme → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

- **Énigme** : (1 + i)(3 + 2i) = 3 + 2i + 3i + 2i² = 1 + 5i ; |3 + 2i| = √13 ; |1 + 5i| = √26 = √2 × √13 ;
  i(3 + 2i) = −2 + 3i ; z + 1 + i = 4 + 3i ; leurres non proposés : 5 + 5i (i² = +1), 3 + 2i (terme à
  terme). arg(1 + 5i) − arg(3 + 2i) = π/4 (car 1 + 5i = (1 + i)z).
- **`sav-test`** : 7π/4 − 2π = −π/4 ; 7π/4 − π = 3π/4 ; 2π − 7π/4 = π/4.
- **`arg-calc`** : |−√3 − i| = 2 ; cos θ = −√3/2, sin θ = −½ → −5π/6 ; arccos(−√3/2) = 5π/6 ;
  arcsin(−½) = −π/6 ; arctan(1/√3) = π/6 : quatre valeurs distinctes.
- **`vers-alg`** : 2e^{i3π/4} = 2(−√2/2 + i√2/2) = −√2 + i√2 ; cos et sin intervertis : √2 − i√2 ;
  signe du quadrant perdu : √2 + i√2 ; trois valeurs distinctes, aucune affichée plus haut ; le point
  (−1,41 ; 1,41) est dans la vue 0.
- **`fois-a`** : a = 2e^{iπ/3} = 1 + i√3 ; az = (1 + i√3)(1 + i) = (1 − √3) + (1 + √3)i ≈ (−0,732 ; 2,732) ;
  |az| = √((1 − √3)² + (1 + √3)²) = √8 = 2√2 ; arg az = π/4 + π/3 = 7π/12 ; e^{iπ/3}(1 + i) =
  ((1 − √3) + (1 + √3)i)/2 ≈ (−0,366 ; 1,366) ; 2z = 2 + 2i.
- **`somme-arg`** : √3 + i → r = 2, cos ½√3, sin ½ → π/6 ; intervertis → π/3 ; 0 + π/2 = π/2.
- **`conj-arg`** : z = 3 + 2i, z̄ = 3 − 2i, −z̄ = −3 + 2i ; arg(−z̄) = π − θ.
- **`moivre`** : (1 + i)² = 2i ; (1 + i)³ = −2 + 2i ; (1 + i)⁴ = −4 ; (1 + i)⁵ = −4 − 4i ; (1 + i)⁶ = −8i ;
  (1 + i)⁷ = 8 − 8i ; (1 + i)⁸ = 16 ; (√2)⁸ = 16, 8 × π/4 = 2π ; leurres 8√2 ≈ 11,3 (module × 8) et
  8√2e^{iπ/4} (module × 8, argument non multiplié). Cadre de la vue 2 : x de −4 à 16, y de −8 à 2, contenu.
- **`rappel`** : |1 − i√3| = 2 ; cos θ = ½, sin θ = −√3/2 → −π/3 ; arccos(½) = π/3 ; −π/3 + π = 2π/3 ;
  arctan(−√3) = −π/3 tombe juste ici (quatrième quadrant) : il n'est donc pas proposé comme leurre.
  Aucune de ces trois valeurs n'est affichée comme argument de 1 − i√3 avant l'étape.
- **`rotation`** : z − ω = 2 + 2i ; i(2 + 2i) = −2 + 2i ; z′ = −1 + 2i ; −i(2 + 2i) = 2 − 2i, d'où 3 − 2i ;
  ΩM = ΩM′ = 2√2.
- **`reconnaitre`** : ½(√3 − i) : module √(¾ + ¼) = 1, cos √3/2, sin −½ → −π/6 ; le leurre « rapport ½ »
  est le coefficient lu sans module.
- **`centre`** : ω(1 − i) = 2 − 2i → ω = 2 ; (2 − 2i)/(i − 1) = −2.
- **`homothetie`** : ω = 3i/(1 − (−2)) = i ; contrôle −2i + 3i = i ; signe perdu : 3i/(1 − 2) = −3i ;
  centre lu sur b : 3i. Trois centres distincts.
- **`angle-calc`** : A(1), B(1 + √3 + i), C(1 + 2i) : b − a = √3 + i (π/6), c − a = 2i (π/2) ;
  π/2 − π/6 = π/3 ; somme 2π/3 ; ordre inverse −π/3.
- **`nature`** : c − a = −1 + 2i, b − a = 2 + i ; (−1 + 2i)(2 − i) = −2 + i + 4i − 2i² = 5i, et
  5i/5 = i ; sans la division par |2 + i|² = 5 : 5i (leurre) ; 1/i = −i ; c/b = (6 + 9i)/13, retiré
  des options ; avec i² = +1 : (−4 + 5i)/3, non proposé.
- **`aligne`** (révélation) : A(−1), B(1 + i), C(3 + 2i) : c − a = 4 + 2i = 2(2 + i) = 2(b − a).
- **`q3`** : −2(cos(π/5) + i sin(π/5)) = 2(cos(π/5 + π) + i sin(π/5 + π)) ; 6π/5 − 2π = −4π/5.
- **`retour`** : |(1 + i)/√2| = 1 ; |1 + i| = √2 ; |(1 + i)/2| = √2/2.
- **Bac 2018** : |d| = 1, d = e^{i2π/3} ; |a| = √10/2 ; b = da = (1 − 3√3)/4 − ((3 + √3)/4)i ≈ (−1,049 ;
  −1,183), |b| ≈ 1,581 = |a| ; c = b + a = (−1 − 3√3)/4 + ((3 − √3)/4)i ≈ (−1,549 ; 0,317) =
  a(½ + (√3/2)i) ; c/a = e^{iπ/3} ; les trois points dans la vue 3.
- **Bac 2019** : e^{−iπ/3} = ½ − (√3/2)i = ½a ; h = ½ab = (1 + √3) + (1 − √3)i ; p = a − c =
  (1 − √3) − (1 + √3)i ; ip = (1 + √3) + (1 − √3)i = h ; tous les points dans la vue 0. Leurres de
  `bac-2-b` : ½a + b = 5/2 + (2 − √3/2)i ≠ h ; e^{iπ/3}b = (1 − √3) + (1 + √3)i ≠ h. Cette dernière
  valeur égale az de `fois-a` : les options de `bac-2-b` sont donc écrites sous forme d'expressions
  (« h = e^{iπ/3}b »), jamais développées.
- **`q2`** : 4/(1 − i) = 2(1 + i) = 2 + 2i ; contrôle i(2 + 2i) + 4 = 2 + 2i.
- **Aucune option fausse ne coïncide avec une bonne réponse** ; deux coïncidences ont été trouvées et
  écartées en changeant les nombres : `arg-calc` avec −√3 + i (arccos tombait juste) et `somme-arg` avec
  deux modules égaux (la moyenne tombait juste). Une troisième est assumée parce que le sujet est réel :
  dans `bac-a`, d = −½ + (√3/2)i, le cosinus seul donne 2π/3 ; l'étape est commentée, sans question, et
  le commentaire le dit.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `wessel` (pari) | **Affiché avant la question** : en 1797, l'arpenteur danois Caspar Wessel calcule avec des segments qui ont une longueur et une direction ; pour leur produit, il pose une règle sur les directions. Rien de plus : la règle donnerait la réponse. **Affiché dans `apres`** : la direction du produit s'écarte de celle d'un facteur autant que l'autre facteur s'écarte de l'unité (de l'axe), et le produit est à un facteur ce que l'autre facteur est à 1 (d'où : angles ajoutés, longueurs multipliées). **Non affiché** : l'année de publication | [Dictionary of Scientific Biography, « Wessel, Caspar », Phillip S. Jones (encyclopedia.com)](https://www.encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/wessel-caspar) : mémoire lu à l'Académie royale danoise le 10 mars 1797, imprimé en 1798 ; « the product vector should differ in direction from one factor by the same amount » que l'autre facteur diffère de l'unité. [MacTutor, biographie de Wessel](https://mathshistory.st-andrews.ac.uk/Biographies/Wessel/) : présenté le 10 mars 1797, publié en 1799, « Wessel was a surveyor », traduction française de Zeuthen en 1897 | [S] : source primaire non lue (traduction anglaise de F. Damhus, *Matematisk-fysiske Meddelelser* 46) |
| 2. fiche de mot `forme-expo` (sans pari) | Euler publie e^{ix} = cos x + i sin x en 1748, dans *Introductio in analysin infinitorum* | [Wikipédia, Euler's formula, History](https://en.wikipedia.org/wiki/Euler%27s_formula) | [S] tertiaire : à confirmer sur MacTutor avant la mise en ligne |
| 3. aucune | | | |

[V] (source primaire lue) : aucun. Argand (1806), Moivre : non utilisés (pas de pari, pas de source
lue ici). La phrase de `wessel` ne dit ni « premier », ni « ignoré pendant un siècle » : le premier
point est disputé (Argand), le second n'apporte rien au pari.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Wessel** : publication 1798 (DSB) ou 1799 (MacTutor, Wikipédia) ; seule « 1797 » (la lecture à
   l'Académie, les deux sources d'accord) s'affiche. La formulation de la règle vient d'une source
   secondaire savante, pas du mémoire.
2. **Euler 1748** : source tertiaire seulement.
3. **La mesure principale dans ]−π ; π]** : convention prise de la bible B2 ; le cadre ne la nomme
   pas ; les sujets lus écrivent « un argument » (SExp 2021 Q5a) ou « arg(a) ≡ −π/4 [2π] » (SExp 2024
   Q1) sans exiger la mesure principale. Les retours acceptent donc toute mesure (« 7π/6 est la même
   direction que −5π/6 ») et le gabarit 1 compare modulo 2π ; seul `sav-test` la demande, comme
   prérequis de 1ère Bac.
4. **La linéarisation au bac** : absente des seize sujets de complexes lus et de tout
   `docs/sujets/maths/` (recherche « linéaris », « cos^ », « sin^ ») ; elle peut figurer dans un
   exercice d'intégrale non transcrit. La coupe (décision 1) ne dépend pas de ce point.
5. **Le placement en classe** (« vers février ») : [SEC] dans `10-premier-semestre.md`, non vérifié.
6. **Le programme (et non le cadre)** : que la linéarisation et les formules d'Euler soient enseignées
   dans le même chapitre que la forme trigonométrique, ou plus tard, n'a pas été vérifié ; la séance 2
   peut se placer après l'intégrale si c'est le cas.
7. **Les figures** : le sujet 2018 n'a pas de figure (transcription) ; 2019 non plus d'après la
   transcription (aucune mention) : à confirmer sur le scan avant d'écrire « le sujet ne donne pas de
   figure » pour 2019.
8. **Le leurre de `q3`** (r < 0 pris pour une forme trigonométrique, +8) : sa fréquence dans les
   copies est affirmée par une critique, non vérifiée ici ; la forme de la question, elle, est celle
   des sujets lus (SExp 2018 2)a), 2021 5)b)).
9. **La fin de la première partie** annonce « la forme exponentielle, les formules de Moivre et
   d'Euler » pour la séance suivante (`complexes-moteur.js`, l. 482) : avec la coupe, les formules
   d'Euler passent en séance 2 ; la ligne est à changer dans la leçon livrée (hors de ce plan).

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La coupe en deux séances.** Celle-ci (38 étapes, toutes filières) ; la séance 2 (`/pilote/complexes-3`)
   avec la linéarisation, les formules d'Euler et les ensembles de points définis par un module (au
   moins) pour tous, puis une partie SM (zⁿ = a, composées, cocyclicité, barycentre). Alternative : une
   séance 2 SM seulement, la linéarisation au chapitre de l'intégrale ; dans ce cas, les ensembles de
   points par un module doivent trouver une autre place pour la SExp (`sexp 2.4.4`).
2. **`plan` adapté** (affixes exactes non entières, gestes `rot`, `arcs`, `tri`, `spir`, deux vues de
   plus, curseur `a`) : copie adaptée, comme `couple` dans le RLC, ou type nouveau ?
3. **L'énigme par 1 + i**, qui tourne et agrandit (une composée, `sm 2.2.8`, que la SExp ne nomme pas).
   La leçon la lit par la règle du produit sans la nommer, comme SExp 2024 Q2a lit b/a de module
   (3 + √3)/3 ; l'`apres` de `ou-va` dit que la spirale est une image du calcul. Alternative : un
   facteur de module 1 (½(√3 + i), la rotation de 2024 Q3a), moins frappant mais strictement dans le
   cadre SExp ; elle ferait perdre `retour` (diviser par le module), qui construit e^{iθ}.
4. **Aucun pari de prédiction pur.** Les trois paris de la figure se calculent dès qu'on sait
   multiplier : ce sont des questions à bonne réponse, comme la première partie l'a décidé à sa relecture
   (« paris de prédiction devenus questions avec indices »). Alternative : `ou-va` en pari de prédiction
   « sans calculer », tranché par la révélation.
5. **Wessel** comme seule histoire du fil ([S], « 1797 » seulement), Euler en fiche de mot.
6. **La mesure principale** dans ]−π ; π] ([DÉDUIT], §9.3 point 3).
7. **Les exemples de bac** : 2018 Q2-3 (suite de l'exemple de la première partie) commenté ; 2019 Q3-4
   complété. Alternative pour le second : 2024 (b/a sous forme exponentielle, b²⁴ réel, rotation π/6),
   plus long (4 points).
8. **L'affixe d'un vecteur** nommée ici (`rotation`, ligne 1), alors que la première partie s'en est
   servie sans la nommer.
9. **Route et fichiers** : `/pilote/complexes-2`, fichiers `complexes-2-*.js`, conceptions du catalogue
   d'apprentissage sous un préfixe propre (`cx2.*` proposé) ; contenu `content/maths/nombres-complexes-2/`.
10. **Le rappel à 45 %** (17ᵉ sur 38), juste après Moivre, sur l'argument par le quadrant (`arg-calc`,
    dix étapes plus tôt) : la pause tombe entre le calcul et la géométrie.
11. **38 étapes** au lieu de 34 : `vers-alg`, `transfos`, `homothetie` et `q3` viennent des critiques
    (capacités `sexp 2.4.2` « réciproquement », `2.4.5`-`2.4.6` homothétie, r > 0 ; B4 pour
    `transfos`). L'ancienne partie 7 « Retour » disparaît, `retour` devient la partie 5. Si 38 est jugé trop
    long, `q3` peut passer dans le gabarit 1 seul (le r > 0 n'aurait alors plus de question dans la
    leçon).

**Tranché par la séance principale le 2026-12-07** (décisions déléguées par le propriétaire, qui peut les
reprendre avant l'écriture ; l'auteur de la leçon les suit telles quelles) :
1 : la coupe en deux séances est retenue ; la linéarisation, les formules d'Euler et les ensembles de points
vont à la séance suivante, dont le plan reste à écrire. 2 : `plan` est une copie adaptée, pas un type nouveau.
3 : l'énigme par 1 + i est gardée. 4 : pas de pari de prédiction pur, comme dans la première partie.
5 à 9 : comme proposés. 10 : le rappel reste à la 17ᵉ étape. 11 : **38 étapes acceptées** (le barème cité
à `bac-copie`, 0,25 + 0,5 + 0,75 + 0,75, est celui de la transcription du sujet de 2018, vérifié).

---

## 11. Critiques traitées (révision du 2026-12-07)

Deux critiques indépendantes : pédagogie (4 bloquants, 10 à corriger, 5 à discuter) et fidélité
(6 à corriger, 5 à discuter). Arbitrage : le cadre (`docs/referentiel/`) d'abord, puis « rien à
l'écran ne donne la réponse avant la question ».

**Ce qui a changé.**
- `wessel` : la règle sort du texte d'avant la question (elle va dans `apres`) ; la base du
  raisonnement est à l'écran (arc « π/4 » de 1 + i, arcs axe → OM et axe → OM′ sans valeur, le cas de
  i) ; §9.2 sépare « affiché avant la question » et « affiché dans `apres` » ; le leurre faible I-q
  est remplacé par +3.
- Vote entre options : nouvelle règle (§3.2) ; corrigés `quotient`, `bac-c`, `moivre` (8√2e^{iπ/4}
  remplace −16, qui était aussi un leurre faible), `fois-a` (options « en A / B / C », justifications
  dans `fb`) ; `rappel` changé de toute façon ; contrôle noté dans chaque ligne à deux composantes.
- Ordre : la question de `retour` passe juste avant `rotation` (partie 5), sans « et agrandit de √2 » ;
  elle construit « multiplier par e^{iθ}, c'est tourner sans agrandir », que `rotation` reprend.
  L'énigme se ferme là ; l'ancienne partie 7 « Retour » disparaît.
- `ou-va` : options par affixe ; ordre A, B, C aligné entre §2 et §5.1.
- `produit` : leurre « cos(θ − θ′) + i sin(θ − θ′) » au lieu de « cos(θθ′) » ; texte qui ne redit
  plus la règle.
- `nature` : leurre 5i au lieu de (6 + 9i)/13. `aligne` : scène vidée, trois points alignés au
  `reveal`. `reconnaitre` : leurre « homothétie de rapport ½ », et le catalogue part dans `transfos`.
- `rappel` : porte sur `arg-calc` (1 − i√3), prépare `bac-2`. `bac-2-b` : l'élève choisit h = ½ab ;
  ip devient une ligne commentée.
- r > 0 : nouvelle question `q3` (copie fautive), renvoi gabarit 1. `arg-calc` : indices qui donnent
  le passage par π − π/6.
- Fidélité : `vers-alg` et le gabarit 1 font le sens « réciproquement » (2.4.2) ; `homothetie`
  (rapport et centre, forme SExp 2021 Q3) ; §1.3 ne réserve plus à la SM les ensembles de points
  (source : leur absence des sujets SExp, pas le cadre) ; §1.2 cite le cadre officiel, et notre note
  de lecture comme telle ; colonne « p. » ; gabarit 1 demande « un argument », comparé modulo 2π ;
  angles négatifs en \dfrac{-5\pi}{6}, comme les sujets.
- À discuter, suivis : deux phrases fortes seulement (`wessel`, `produit`) ; titre neutre de
  `somme-arg` ; `bac` dit à l'écran pourquoi il commence par 2)b) ; spirale annoncée comme image du
  calcul ; gabarit 2 en « vérifier que zⁿ est réel » aux niveaux 1-2 ; angle moitié « pour aller plus
  loin » en SExp ; AB = |b − a| ; lignes I-h et I-s dans la table du §6.

**Ce qui n'a pas été suivi, et pourquoi.**
- Le retour placé « à la fin de la partie 3, juste avant `rotation` » : les deux ne coïncident pas
  (la partie 4 est entre elles). Il est placé juste avant `rotation`, ce qui garde l'intention (une
  étape faite, pas une affirmation), et la pause reste entre le calcul et la géométrie.
- Ne garder que deux phrases fortes : suivi, mais celle de `moivre` reste ; elle dit autre chose
  (puissance, et non produit).
- `aligne` : le leurre « AB = AC » est gardé faute d'erreur observée plus forte ; à remplacer si une
  copie en montre une.
- Translation : aucune question dédiée ajoutée. La correction demandée par la critique de fidélité
  porte sur l'homothétie (« ajouter une question d'homothétie ») ; la translation est enseignée par
  `transfos`, l'`apres` de `centre` et `bac-b`, et travaillée dans les gabarits 3 et 4.
- `reconnaitre` : la critique proposait de retirer B-3 de cette étape avec l'ancien leurre ; le
  nouveau leurre « rapport ½ » porte toujours B-3 (le nombre qui porte l'angle lu comme un rapport),
  sinon la règle B5 ne serait plus tenue pour cette conception de la fiche bible.
- La référence « SM 2017 Q2c, SM 2018 Q3c » de la critique de fidélité ne correspond pas aux
  transcriptions : on cite SM 2017 partie 2, 2.b (cercle de diamètre [AB]) et SM 2018 II.2.c.
- La fréquence en copie de l'erreur « r < 0 » n'a pas été vérifiée (§9.3, point 8).
