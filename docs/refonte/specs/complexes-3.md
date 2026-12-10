# Spec v3 : nombres complexes, troisième leçon (`maths/nombres-complexes-2`, seconde séance)

> Plan d'auteur pour la leçon pilote `/pilote/complexes-3` (dossier de contenu
> `content/maths/nombres-complexes-2/`, fichiers `complexes-3-*.js`), **suite de `/pilote/complexes-2`**
> (plan [`nombres-complexes-2.md`](nombres-complexes-2.md), dont le §10, point 1, renvoie ici la
> linéarisation, les formules d'Euler, les ensembles de points, puis une partie SM). File Antigravity,
> tableau du lot 6, ligne 12 (`docs/revue-externe/FILE-ANTIGRAVITY.md` l. 68 : « toutes, puis SM », « à faire
> (plan à écrire) »). Règles : [`07-regles-du-format.md`](../07-regles-du-format.md),
> [`08-kit-de-lecon.md`](../08-kit-de-lecon.md). Modèles de forme : [`tvi.md`](tvi.md),
> [`nombres-complexes-2.md`](nombres-complexes-2.md). Fiche : bible B2 (`docs/bible/01-maths.md`,
> l. 650-698). Leçon minée, non portée : `content/maths/nombres-complexes-2/lesson.md` (R2 « une
> factorisation utile », R3 « linéariser », R4 « racines n-ièmes », R6 « trois lieux ») et `items.yaml`
> (les neuf conceptions que le plan précédent laissait à cette séance, §6). Sujets :
> `docs/sujets/maths/nombres-complexes-1.md` (SExp) et `nombres-complexes-2.md` (les neuf sujets SM).
>
> **La partie SM ne tient pas dans cette leçon. Coupe proposée (décision 1, §10).** Deux raisons, l'une
> de place, l'autre de visibilité. *Place* : la partie SM (zⁿ = a, développement et formules de
> transformation, angle moitié, composées, cercle de diamètre et cocyclicité, barycentre) demande à elle
> seule une vingtaine d'étapes pour enseigner chaque idée avant de la demander ; la loger en dix étapes
> derrière les vingt-six de la partie commune donnerait une étape par notion. *Visibilité* : le kit n'a
> pas de variable de filière (`PiloteCoquille` affiche la chaîne « SM · PC · SVT », rien d'autre ;
> `noyau.js` ne saute aucune étape selon la filière). Le précédent (`complexes-moteur.js` l. 303-305, la
> partie « Filière SM » de la première leçon, et la partie 9 de `tvi`) **montre** la partie SM à l'élève
> de PC ou de SVT, avec « ce n'est pas à ton programme » et un bouton pour passer : c'est ce que la règle
> de cette commande interdit. Donc : **`complexes-3`, 26 étapes, les trois filières, aucune étape
> réservée** ; **`complexes-4`, leçon SM seule** (route à part, `filieres="SM-A · SM-B"`), dont le §11
> donne l'esquisse (31 étapes), le plan détaillé restant à écrire.
>
> **Format** : 26 étapes, 1 pari de prédiction, 18 questions à bonne réponse (dont 6 « Vérifie »),
> 1 manipulation, 6 étapes sans action, 5 gabarits. **Scènes** : `savoir`, `quiz`, `end` copiées de `/pilote/complexes-2` ;
> `plan` copie adaptée de `complexes-2-scenes-b.js`, avec le cercle tracé de `complexes-scenes-b.js` ;
> **`onde`, copie adaptée de `lim`** (`limites-scenes-a.js`), comme `courbe` l'est dans le plan de `tvi`.
> Ce n'est pas un type nouveau à mes yeux (un repère, des courbes d'une liste fermée, un curseur), **mais
> c'est la première courbe dans une leçon de complexes : à confirmer par le propriétaire (décision 2)**.
> **Tout nombre est à recalculer par le code** (`complexes-3-outils.js`) ; les valeurs écrites ici sont
> des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que la suite attend

**De `/pilote/complexes`** : le plan complexe, l'affixe, |z − a| = AM, « |z − ω| = r est un cercle »
(étape `cercle`), z̄ miroir de z, la translation de vecteur w (la somme), et le bac SExp 2022, question 4
(deux cercles définis par un module). **De `/pilote/complexes-2`** : l'argument, z = re^{iθ},
e^{iθ} = cos θ + i sin θ, la règle du produit (e^{ia}e^{ib} = e^{i(a+b)}), Moivre ((e^{iθ})ⁿ = e^{inθ},
étape `moivre`), arg z̄ ≡ −arg z (`conj-arg`), le quotient (c − a)/(b − a), réel ou imaginaire pur. **De
la 1ère Bac** : les identités (a + b)² et (a + b)³ [À VÉRIFIER : le binôme au cube en 1ère, §9.3 point 5],
les valeurs remarquables, la période d'une fonction.

**Moivre n'est pas réenseigné** : il sert dans `sav-rappel` et dans `retour-cube` ((e^{ix})³ = e^{3ix}).
Le **développement** (cos 3x en fonction de cos x par Moivre et le binôme) relève de `sm 2.2.4` seul :
il passe à `complexes-4`.

**Le fil : « les complexes font le calcul trigonométrique ».** Une puissance de cosinus ressemble à une
onde (`onde-pari`) ; e^{ix} et son miroir e^{−ix} ont pour somme un réel, 2cos x (`euler-somme`, Euler
1748) ; on remplace, on développe, on regroupe, et la puissance devient une somme d'ondes (`carre`,
`retour-cube`). Puis le module mesure des distances : |z − a| = |z − b| est une médiatrice. Au bac,
le même fil donne des valeurs exactes : cos(π/12), tan(π/12).

### 1.2 Les capacités officielles (mot pour mot)

Cadres 2025 : SExp, sous-domaine « 2.4. Quatrième sous - domaine : Nombres complexes »
(`maths-sexp.yaml` l. 109-117), page 4 ; SM, « Deuxième sous-domaine : Les nombres complexes »
(`maths-sm.yaml` l. 107-118), pages 4 et 5 (champ `page`).

| Filière | Id | p. | Libellé (cadre 2025) | Étapes ; gabarits |
|---|---|---|---|---|
| PC, SVT | `sexp 2.4.1` | 4 | « Maitriser le calcul algébrique sur les nombres complexes (dans ses différentes écritures : algébrique, trigonométrique et exponentielle). » | `sav-test`, `euler-somme`, `euler-diff`, `bac-a`, `bac-2` ; G1, G5 |
| PC, SVT | `sexp 2.4.2` | 4 | « Passer de l'écriture algébrique à l'écriture trigonométrique d'un complexe et réciproquement. » | `bac`, `bac-a`, `bac-b`, `bac-2-b` ; G5 |
| PC, SVT | `sexp 2.4.3` | 4 | « Linéariser des monômes trigonométriques en utilisant l'écriture exponentielle d'un nombre complexe. » | `onde-pari`, `onde-curseur`, `euler-nom`, `carre`, `sin-carre`, `lin-nom`, `rappel`, `retour-cube`, `q1`, `q3` ; G1, G2 |
| PC, SVT | `sexp 2.4.4` | 4 | « Traduire les notions géométriques suivantes : distance de deux points, mesure des angles, alignement de points, colinéarité et orthogonalité de vecteurs, en utilisant l'outil complexe. » (la distance seulement) | `mediatrice`, `mediatrice-calc`, `cercle-module`, `q2` ; G3, G4 |
| SM | `sm 2.2.1` | 4 | « Maitriser le calcul algébrique sur les nombres complexes (dans chacune de leurs écritures : algébrique, trigonométrique et exponentielle). » | comme `sexp 2.4.1` et `2.4.2` |
| SM | `sm 2.2.2` (**partiel**) | 4 | « Traduire, en utilisant l'outil complexe, les concepts géométriques suivants : distance de deux points, mesure d'angles, barycentre, alignement de points, colinéarité et orthogonalité de vecteurs et cocyclicité de quatre points... » : **la distance** ; barycentre et cocyclicité à `complexes-4` | comme `sexp 2.4.4` |
| SM | `sm 2.2.3` | 4 | « Interpréter géométriquement des expressions complexes. » | `euler-somme` (la somme d'un nombre et de son conjugué), `mediatrice`, `cercle-module` ; G3, G4 |
| SM | `sm 2.2.4` (**partiel**) | 4 | « Utiliser les nombres complexes dans le calcul trigonométrique (formules de transformations, linéarisation et développement). » : **la linéarisation**, et le calcul de valeurs exactes du bac (`bac-b`, `bac-2-b`) ; formules de transformation et développement à `complexes-4` | comme `sexp 2.4.3` ; `bac-b`, `bac-2-b` ; G1, G2, G5 |

**Les ensembles de points** ne sont nommés par aucun des deux cadres. Ceux que définit un module
(cercle, médiatrice) se tirent de « distance de deux points » (`sexp 2.4.4`, `sm 2.2.2`) et le bac SExp
les emploie (2022, question 4, deux cercles) [DÉDUIT]. Ceux que définit un argument (droite, cercle de
diamètre, cocyclicité) vont à `complexes-4` (décision 4).

**Prérequis non testés seuls** : la période d'une fonction (`onde-pari`), le binôme (`sav-rappel`).

### 1.3 Hors de cette leçon

- **`complexes-4` (SM seule, §11)** : zⁿ = a (`sm 2.2.7`, p. 4) ; le développement et les formules de
  transformation (`sm 2.2.4`, p. 4) ; l'angle moitié 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2} (technique de
  `sm 2.2.1`, employée en SM 2020, I.2.b) ; les composées (`sm 2.2.8`, p. 5) ; le barycentre et la
  cocyclicité (`sm 2.2.2`, p. 4) ; les ensembles définis par un argument. La note de lecture de notre
  transcription, `maths-sexp.yaml` l. 133, range « ni z^n = a, ni composées de transformations » parmi
  les capacités propres au cadre SM ; c'est notre note, pas un texte du CNEE, et la liste SExp 2.4.1 à
  2.4.9 (p. 4) le confirme.
- **Déjà fait** : la forme exponentielle, Moivre, les transformations, le quotient (`complexes-2`) ; le
  cercle |z − ω| = r et le bac SExp 2022 question 4 (`complexes`).
- **Hors cadre, qu'on n'enseigne pas** : e^{ix} comme somme d'une série (la leçon garde la notation de
  `complexes-2`) ; les primitives de cos³x (la leçon ne dit pas « tu t'en serviras pour les intégrales » :
  le placement du chapitre n'est pas vérifié, §9.3 point 6) ; le mot « Euler » pour autre chose que les
  deux formules.
- **Enrichissement** : aucun.

### 1.4 Filières

| | PC, SVT | SM-A, SM-B |
|---|---|---|
| `complexes-3` | les 26 étapes | les 26 étapes |
| Capacités | `sexp 2.4.1` à `2.4.4` (2.4.4 : la distance) | `sm 2.2.1`, `2.2.2` (partiel), `2.2.3`, `2.2.4` (partiel) |
| Étapes réservées | aucune | aucune |
| `complexes-4` | **jamais affichée** (route SM, §11) | toute |
| Bac affiché | SExp 2020 (§7.1) ; SM 2023, question 1, qui n'emploie que des outils du cadre SExp (§7.2, décision 6) | idem |
| Gabarits | les cinq | les cinq |

**Ce qu'un élève de PC ou de SVT voit de la partie SM : rien.** Aucune étape, aucun titre de partie,
aucun gabarit de `complexes-3` n'est réservé à SM. Une ligne déjà en ligne contredit cela : la fin de
`complexes-2` annonce à tous « en SM : les racines n-ièmes, les composées de transformations, la
cocyclicité » (`complexes-2-moteur.js` l. 404). Elle est à changer si la coupe est retenue (hors de ce
plan, §9.3 point 8).

---

## 2. L'énigme et son retour

**L'énigme (partie 1, scène `onde`).** L'élève voit la courbe de cos x, une onde de période 2π entre −1 et
1. On élève chaque valeur au carré.
1. **`onde-pari`** (pari de prédiction) : la courbe de cos²x est-elle l'onde de cos x (période 2π),
   l'onde de cos(2x), ou une onde de période π qui ne descend pas sous 0 ? La révélation trace cos²x :
   période π, entre 0 et 1, et elle a l'air d'une onde de cosinus montée de ½.
2. **`onde-curseur`** (manipulation) : n de 1 à 4, la courbe de cosⁿx. Les puissances paires se répètent
   tous les π et restent au-dessus de 0 ; les impaires gardent la période 2π. cos³x ressemble à cos x,
   aplatie.

**Les deux questions laissées ouvertes** : cos²x est-elle **exactement** une onde de cosinus, et laquelle ?
Et cos³x, est-ce une seule onde ? La première se ferme à `carre` (partie 3) : cos²x = ½ + ½cos 2x, et la
révélation pose cette onde exactement sur la courbe. La seconde se ferme au **retour**.

**Le retour (`retour-cube`, partie 4, juste après le rappel).** L'élève linéarise cos³x en choisissant la
ligne du regroupement. La révélation pose sur la courbe de cos³x ses deux composantes, ¼cos 3x et ¾cos x,
puis leur somme, qui recouvre la courbe : cos³x n'est pas une onde, c'est la somme de deux. `fort` :
« Linéariser, c'est écrire une puissance comme une somme d'ondes. »

---

## 3. La chaîne des idées

1. (rappel) e^{−iθ} est le conjugué de e^{iθ} ; produit et puissance des exponentielles → 2. énigme : une
puissance de cos x a l'allure d'une onde, sans être cos(nx) → 3. e^{ix} + e^{−ix} : un nombre et son miroir
ont une somme réelle, 2cos x (Euler, 1748) ; leur différence est imaginaire pure, 2i sin x → 4. le nom :
formules d'Euler ; e^{ikx} + e^{−ikx} = 2cos(kx) → 5. cos²x : remplacer, développer, regrouper ;
cos²x = ½ + ½cos 2x → 6. sin²x : (2i)² = −4 → 7. le nom : linéariser → (pause et rappel) → 8. retour :
cos³x, somme de deux ondes → 9. |z − a| = |z − b| : la médiatrice ; la lire dans un calcul ; un cercle
|kz − w| = r à remettre sous la forme |z − ω| = r → 10. au bac : deux écritures d'un même nombre donnent
cos(π/12), puis tan(π/12).

**Une lettre par objet** : x, la variable des fonctions trigonométriques (jamais θ dans les parties 1 à 4,
pour ne pas mêler l'angle d'un point et la variable d'une courbe) ; z, l'affixe du point M ; a, b, c, les
affixes nommées par les sujets.

### 3.1 La figure-clé : une onde et ses deux exponentielles (scènes `onde` puis `plan`)

| # | Étape | Scène | Le changement (un seul) |
|---|---|---|---|
| 1 | `onde-pari` | `onde` | la courbe de cos x, discrète ; au `reveal`, la courbe de cos²x et deux lectures (« période π », « entre 0 et 1 ») |
| 2 | `onde-curseur` | `onde` | le curseur n ; la courbe de cosⁿx suit |
| 3 | `euler-somme` | `plan` | le cercle de rayon 1, le point e^{iπ/3} et son miroir e^{−iπ/3} ; au `reveal`, le parallélogramme et le point d'affixe 1 sur l'axe des réels |
| 4 | `euler-diff` | `plan` | le parallélogramme s'efface ; au `reveal`, −e^{−iπ/3}, puis le point i√3 sur l'axe des imaginaires |
| 5 | `euler-nom` | `plan` | les deux points d'arrivée restent, étiquetés 2cos x et 2i sin x |
| 6 | `carre` | `onde` | la courbe de cos²x ; au `reveal`, la courbe de ½ + ½cos 2x posée dessus, puis la droite y = ½ en pointillés |
| 7 | `sin-carre` | `onde` | la courbe de sin²x ; au `reveal`, ½ − ½cos 2x posée dessus |
| 8 | `retour-cube` | `onde` | la courbe de cos³x ; au `reveal`, ¼cos 3x et ¾cos x en trait discret, puis leur somme sur la courbe |

**Ses paris** : `onde-pari` (pari de prédiction : quelle onde ?), `euler-somme` (question, et
l'histoire : où tombe la somme ?), `retour-cube` (question, une ligne choisie : la somme de quelles
ondes ?). Le pari de l'énigme revient deux fois : à `carre` (la période π était juste) et à `retour-cube`.

**Hors figure** : la partie 5 (ensembles de points) est sur `plan`, une autre configuration ; le bac est
sur `plan`, vue du bac.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Un nombre et son miroir | Euler | 3 |
| 3 | Linéariser | Linéariser | 3 |
| 4 | Retour à l'énigme | Retour | 2 (dont le rappel) |
| 5 | Le module et les ensembles de points | Ensembles | 3 |
| 6 | Au bac | Au bac | 6 |
| 7 | Bilan | Bilan | 5 |

**26 étapes**, dans les trois filières. Notation : P pari de prédiction ; Q question (une `ok`, indice,
second essai) ; V `verifie` ; D `deriv` ; M manipulation. **Le rappel est la 11ᵉ étape sur 26 (42 %)**,
précédé de la pause, en tête de la partie 4. A7 : la plus longue suite sans action est d'une étape
(`sav-rappel`, `euler-nom`, `lin-nom`, `bac-a`, `bac-copie`, `fin`, jamais deux de suite). **Titres** :
aucun ne donne une réponse. La partie 2 s'appelle « Un nombre et son miroir », pas « La somme est
réelle » ; la partie 5 « Le module et les ensembles de points », pas « La médiatrice ».

**Règle des options**, reprise de `complexes-2` (§3.2) : quand la réponse a deux composantes (centre et
rayon, module et argument, constante et coefficient), un leurre au moins se trompe sur les deux, pour
qu'un vote entre options ne donne pas la bonne. Contrôle noté au §4 (« vote : »).

### 3.3 Conventions et notations

- Notations des sujets : « repère orthonormé direct (O, u⃗, v⃗) » ; e^{iθ} ; forme trigonométrique
  r(cos θ + i sin θ), r > 0. Les angles en radians. Un angle négatif s'écrit `\dfrac{-\pi}{3}` dans KaTeX,
  `e^{-i\frac{\pi}{3}}` en exposant, U+2212 dans le SVG (comme `complexes-2`, §3.3).
- **cos²x s'écrit cos²x, jamais cos x²** ; dans KaTeX `\cos^2 x`. cos(2x) avec ses parenthèses partout où
  il voisine cos²x (`onde-pari`, `q1`), pour que la différence se voie.
- Les formules d'Euler écrites dans l'ordre des sujets et d'Euler lui-même : cos x d'abord.
- 390 px : les lignes de `retour-cube` (fraction sur 8 de quatre exponentielles) sur deux rangées
  `aligned` ; les énoncés du bac en `html`.
- Aucun texte ne nomme une couleur.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `complexes-2-scenes-a.js` | **copiée** | le test (conjugué de e^{iπ/3}) ; trois lignes de rappel |
| `onde` | `lim` de `limites-scenes-a.js` | **copie adaptée (décision 2)** | voir ci-dessous |
| `plan` | `complexes-2-scenes-b.js` (`plan`) | **copie adaptée** | voir ci-dessous |
| `quiz`, `end` | `complexes-2-scenes-c.js` | **copiées** | contenus seulement |

**`onde`, ce qui se garde de `lim`** : le repère, les courbes d'une liste fermée (`FN`, chacune avec sa
fenêtre calculée), plusieurs courbes à la fois, une droite horizontale en pointillés (`asy`), les
lectures, le curseur. **Ce qui change** : la liste `f` (`cos`, `cos2`, `cos3`, `cos4`, `sin2`, `lin2`
= ½ + ½cos 2x, `lin2s` = ½ − ½cos 2x, `c3a` = ¼cos 3x, `c3b` = ¾cos x, `lin3` = leur somme), une seule
fenêtre x ∈ [−π ; 2π], y ∈ [−1,2 ; 1,2], graduée en π/2 (étiquettes « π/2 », « π », exactes) ; le
paramètre `n` (1 à 4) qui choisit cosⁿx ; un paramètre `sup` (0 → 1) qui trace la courbe posée par-dessus
dans le même mouvement que `cb`. Aucune lecture chiffrée de période n'est calculée à l'œil : la période
de chaque courbe de la liste est écrite par `complexes-3-outils.js`.

**`plan`, ce qui se garde** (de `complexes-2`) : le repère orthonormé, les vues, les points d'une liste
fermée avec étiquette exacte, le geste `conjdemi` (le miroir), les segments, la droite. **Ce qui
s'ajoute** : le cercle tracé (`cercles`, `cu` de `complexes-scenes-b.js` : le cercle de rayon 1 de la
partie 2, celui de `cercle-module`) ; le geste `trans` de la première leçon (la somme comme
translation), qui dessine le parallélogramme de `euler-somme` ; une droite d'équation donnée (la
médiatrice), tracée de bord à bord ; des points M posés un à un sur la médiatrice (`pv` par groupes) ;
la vue du bac `bac20` (x de −1 à 5, y de −1 à 4 : a, b, c et le cercle de rayon 4 de §7.1).

**Garde (M9)** : `onde-pari` ne trace pas cos²x avant le `reveal` ; `carre` et `sin-carre` ne posent la
courbe linéarisée qu'au `reveal` ; `retour-cube` ne trace ni ¼cos 3x ni ¾cos x avant ; `euler-somme` n'a
ni le parallélogramme ni le point 1 marqué avant (le point 1 reste une graduation de l'axe, comme toute
graduation) ; `euler-diff` n'a pas i√3 ; `mediatrice` n'a ni point M ni droite ; `mediatrice-calc` et
`cercle-module` dessinent leur ensemble au `reveal` seulement ; `bac-b` ne lit pas cos(π/12) sur la
figure. Règles 08 §3 : positions calculées, 11 px au moins à 390 px, un seul accent.

**Le repli, si le propriétaire refuse `onde`** : l'énigme passe sur `plan` (le point e^{ix} qui tourne,
cos x lu sur l'axe des réels), mais la courbe est ce qui fait l'énigme (« ça ressemble à une onde, est-ce
une ? ») ; je ne le recommande pas.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève voit **avant** de répondre ; ce qui n'apparaît qu'**après** ; les options
(✓ juste ; ✗ leurre → conception du §6). Options de même forme ; une justification va dans `fb`,
l'indice ou `apres`. **Aucune bonne réponse n'est affichée avant sa question**, aucune règle avant la
question qui la fait trouver. Capacités entre parenthèses, filières **S1 = SM, S2 = SExp (PC, SVT)**.

### Partie 0 · Ce qu'il faut savoir (scène `savoir`) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V · `ctl:'saut'` (`complexes-2`, `conj-arg` ; 2.4.1, sm 2.2.1) | « Ce qu'il faut savoir » / « le conjugué » ; au centre « le conjugué de e^{iπ/3} : ? » | `apres.tex` : \overline{e^{iθ}} = cos θ − i sin θ = e^{−iθ} | ✓ e^{−iπ/3} · ✗ −e^{iπ/3} (I-c : l'opposé pris pour le conjugué) · ✗ e^{i2π/3} (I-c, autre face : π − θ, qui est −z̄). Indices : (−e^{iπ/3}) « Le miroir par l'axe des réels change-t-il le signe de la partie réelle ? » ; (e^{i2π/3}) « Le conjugué garde la partie réelle ½. Que vaut cos(2π/3) ? » |
| 2 `sav-rappel` · sans action | trois lignes : e^{ia} × e^{ib} = e^{i(a + b)} ; (e^{ix})ⁿ = e^{inx} (Moivre) ; (a + b)² = a² + 2ab + b² et (a + b)³ = a³ + 3a²b + 3ab² + b³ | | |

### Partie 1 · L'énigme (scène `onde`) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `onde-pari` · P (2.4.3 ; sm 2.2.4) | entièrement rédigée au §5.1 | | |
| 4 `onde-curseur` · M · `ctl:'n'` (2.4.3) | la scène du `reveal` ; curseur « puissance n » à quatre crans (1, 2, 3, 4) ; `need` : trois crans vus, ou « Montre-moi » après deux essais ou 20 s | à chaque cran, la courbe de cosⁿx et deux lectures (« période », « valeurs entre ») ; `apres` : « Les puissances paires se répètent tous les π et restent au-dessus de 0. cos²x a l'allure d'une onde de cosinus montée de ½. Est-ce exactement une onde ? Et cos³x ? » (sans `fort`) | (manipulation) |

### Partie 2 · Un nombre et son miroir (scène `plan`) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `euler-somme` · Q · histoire, tag `1748` (2.4.1, 2.4.3 ; sm 2.2.3, 2.2.4) | entièrement rédigée au §5.2 | | |
| 6 `euler-diff` · Q (2.4.1) | même cercle ; e^{iπ/3} et e^{−iπ/3} ; le parallélogramme effacé, le point 1 reste marqué « 2cos(π/3) ». Texte : « Et la différence ? Écris-la pour tout x. » | `reveal` : le point −e^{−iπ/3}, puis la somme e^{iπ/3} + (−e^{−iπ/3}) au point i√3 ; `apres` : « (cos x + i sin x) − (cos x − i sin x) = 2i sin x. Ici, 2i sin(π/3) = i√3. » | « e^{ix} − e^{−ix} = ? » ✓ 2i sin x · ✗ 2 sin x (+e2 : le i perdu) · ✗ −2i sin x (+e3 : la différence prise dans l'autre ordre). Indices : (2 sin x) « Pour x = π/3, le point d'arrivée est-il sur l'axe des réels ? » ; (−2i sin x) « cos x + i sin x moins cos x − i sin x : quel signe devant i sin x ? » |
| 7 `euler-nom` · sans action (2.4.3 ; sm 2.2.4) | les deux points d'arrivée, étiquetés « 2cos x » et « 2i sin x ». Texte : les [[formules-euler\|formules d'Euler]] ; `tex` : cos x = (e^{ix} + e^{−ix})/2 ; sin x = (e^{ix} − e^{−ix})/(2i) ; « et pour tout entier k : e^{ikx} + e^{−ikx} = 2cos(kx) ». | `fort` : « Un nombre et son miroir : leur somme est réelle, 2cos x. » | |

### Partie 3 · Linéariser (scène `onde`) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `carre` · D puis Q (2.4.3 ; sm 2.2.4) | la courbe de cos²x (la scène de `onde-curseur` à n = 2). `deriv` : 1. cos²x = ((e^{ix} + e^{−ix})/2)² · r : Euler ; 2. = (e^{2ix} + 2e^{ix}e^{−ix} + e^{−2ix})/4 · r : (a + b)², et 2² = 4 | `reveal` : `sup` 0 → 1, la courbe de ½ + ½cos 2x se pose exactement sur cos²x, puis y = ½ en pointillés ; `apres.tex` : cos²x = ½ + ½cos 2x ; `html` : « Une onde de période π, autour de ½, d'amplitude ½ : ton pari sur la période était juste ou non, la courbe le dit. » ; `fort` : « cos²x = ½ + ½cos 2x. » | « La ligne suivante ? » ✓ = (2 + 2cos 2x)/4 · ✗ = (2 + cos 2x)/4 (+e4 : le 2 d'Euler oublié en regroupant) · ✗ = (2cos 2x)/4 (+e5 : e^{ix}e^{−ix} pris pour 0). En x = 0 : 1, ¾, ½ ; les leurres concluent faux (B3). Indices : (+e4) « e^{2ix} + e^{−2ix} = ? Relis la dernière ligne d'Euler. » ; (+e5) « e^{ix} × e^{−ix} = e^{i(x − x)} = ? » |
| 9 `sin-carre` · Q (2.4.3) | la courbe de sin²x. Texte : « Même geste avec sin x = (e^{ix} − e^{−ix})/(2i). » | `reveal` : ½ − ½cos 2x posée sur sin²x ; `apres.tex` : (2i)² = −4 ; (e^{ix} − e^{−ix})² = e^{2ix} − 2 + e^{−2ix} ; sin²x = ½ − ½cos 2x | « sin²x = ? » ✓ ½ − ½cos 2x · ✗ −½ + ½cos 2x (I-lin, face sinus : (2i)² pris pour 4) · ✗ ½ + ½cos 2x (+e6 : la linéarisation de cos² recopiée). Vote : constante ½ deux fois (juste), coefficient +½ deux fois (faux) : le vote donne le second leurre. Indices (**en x = π/2**, pas en 0, où le premier leurre tombe juste) : (I-lin) « (2i)² = 4i² = ? Teste en x = π/2 : sin²(π/2) = 1. » ; (+e6) « Le terme du milieu de (e^{ix} − e^{−ix})² a quel signe ? » |
| 10 `lin-nom` · sans action (2.4.3) | Texte : [[lineariser\|linéariser]], c'est écrire une puissance de cos x ou de sin x comme une somme de cos(kx) et de sin(kx). Trois gestes : remplacer (Euler), développer (binôme), regrouper (e^{ikx} + e^{−ikx} = 2cos(kx)). « Pour vérifier, teste en une valeur où les deux membres se calculent. » | | |

### Partie 4 · Retour à l'énigme · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `rappel` · V (pause, A8 ; rappel espacé de `euler-somme` et `euler-nom`, étapes 5 et 7) · scène `plan` vide | texte : « mi-parcours : une pause, puis un rappel ». Rien d'affiché des formules d'Euler. « e^{2ix} + e^{−2ix} = ? » | `apres` : « Un nombre et son miroir, pour l'angle 2x : la somme est 2cos 2x. » | ✓ 2cos 2x · ✗ 2cos²x (I-pc : l'angle doublé pris pour un carré) · ✗ cos 2x (+e4) |
| 12 `retour-cube` · D puis Q (2.4.3 ; sm 2.2.4) | entièrement rédigée au §5.3 | | |

### Partie 5 · Le module et les ensembles de points (scène `plan`) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 13 `mediatrice` · Q (2.4.4 ; sm 2.2.2, 2.2.3) | « Le module et les ensembles de points » ; A(−1) et B(3), **rien d'autre**. Texte : « Première leçon : \|z − a\| est la distance AM. On cherche les points M d'affixe z tels que \|z + 1\| = \|z − 3\|. » | `reveal` : trois points M posés un à un, AM et BM en pointillés, puis la droite x = 1 ; `apres` : « \|z + 1\| = \|z − (−1)\| = AM et \|z − 3\| = BM : AM = BM, la [[mediatrice\|médiatrice]] de [AB], ici la droite d'équation x = 1. » | « Ces points M forment… » ✓ « la médiatrice de [AB] » · ✗ « le cercle de diamètre [AB] » (I-lieu) · ✗ « la droite (AB) » (I-lieu). Indices : (cercle) « Le milieu de [AB] est-il à égale distance de A et de B ? Et un point très loin au-dessus de lui ? » ; (droite) « Sur (AB), hors du milieu, AM = BM ? » |
| 14 `mediatrice-calc` · Q (2.4.4) | A(2i), B(−2) placés ; ni M ni droite. Texte : « \|z − 2i\| = \|z + 2\|. » | `reveal` : la droite y = −x, qui passe par O et par le milieu −1 + i ; `apres` : « \|z + 2\| = \|z − (−2)\| : B a pour affixe −2. O est à 2 de A et de B : il est sur la médiatrice. » | « L'ensemble des points M ? » ✓ « la droite d'équation y = −x » · ✗ « la droite d'équation y = x » (+e7 : \|z + 2\| lu comme la distance au point 2) · ✗ « la droite d'équation y = x + 2 » (I-lieu : la droite (AB)). Indices : (+e7) « Écris \|z + 2\| sous la forme \|z − b\| : que vaut b ? » ; (I-lieu) « y = x + 2 passe-t-elle par A et B ? Est-ce ce qu'on cherche ? » |
| 15 `cercle-module` · Q (2.4.4 ; sm 2.2.3) | scène vide. Texte : « \|2z − 2 + 4i\| = 6. Mets 2 en facteur dans le module. » | `reveal` : le cercle de centre 1 − 2i, de rayon 3 (`cu` 0 → 1) ; `apres` : « 2z − 2 + 4i = 2(z − (1 − 2i)), donc 2\|z − (1 − 2i)\| = 6 : \|z − (1 − 2i)\| = 3. » | ✓ « le cercle de centre le point d'affixe 1 − 2i et de rayon 3 » · ✗ « … de centre le point d'affixe 1 − 2i et de rayon 6 » (+e9 : le facteur sorti du module sans diviser le rayon) · ✗ « … de centre le point d'affixe −1 + 2i et de rayon 6 » (+e9 et +e7). Vote : centre 1 − 2i deux fois (juste), rayon 6 deux fois (faux) : le vote donne le premier leurre. Indices : (+e9) « \|2w\| = 2\|w\| = 6 : que vaut \|w\| ? » ; (+e7) « \|z − (1 − 2i)\| est la distance de M à quel point ? » |

### Partie 6 · Au bac (§7 ; scène `plan`, vue `bac20` ; l'énoncé dans le panneau) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `bac` · Q (2.4.2) | « Au bac » ; « Sujet SExp 2020, session normale, exercice 2, question 2 » ; énoncé cité (§7.1) ; « 2)a) est supposée faite : on a ac = 4b. » ; scène : b, c placés, a non placé | `apres` : « a = 4b/c : c ≠ 0, et la question dit “en déduire”. » | « Pour 2)c), premier geste ? » ✓ « écrire a = 4b/c, puis prendre les formes trigonométriques de b et c » · ✗ « chercher le module et un argument de a sur (√6 + √2) + i(√6 − √2) » (+e11 : attaquer de front ce que le sujet fait déduire) · ✗ « développer 4(cos(π/12) + i sin(π/12)) et comparer à a » (+13 : montrer en développant ce qu'on ne connaît pas encore). Indices : (+e11) « arctan((√6 − √2)/(√6 + √2)) est-il une valeur remarquable ? Que donne 2)a) ? » ; (+13) « Connais-tu cos(π/12) avant d'avoir fini ? » |
| 17 `bac-a` · D commenté (2.4.1, 2.4.2) | lignes du §7.1 (2)b) et 2)c)) ; a apparaît sur le cercle de rayon 4 | | (sans action) |
| 18 `bac-b` · Q (2.4.2 ; sm 2.2.4) · **prolongement de la leçon, dit à l'écran** | « Le sujet s'arrête à 2)c). Ligne de la leçon : a s'écrit aussi (√6 + √2) + i(√6 − √2). » | `apres` : « Deux écritures d'un même nombre : on égale les parties réelles, puis les parties imaginaires. sin(π/12) = (√6 − √2)/4. » | « Donc cos(π/12) = ? » ✓ (√6 + √2)/4 · ✗ √6 + √2 (+e12 : le module 4 oublié en identifiant) · ✗ (√6 − √2)/4 (I-d : cos et sin intervertis). Indices : (+e12) « Un cosinus peut-il dépasser 1 ? » ; (I-d) « Dans 4(cos(π/12) + i sin(π/12)), lequel est la partie réelle ? » |
| 19 `bac-copie` · `html` | la rédaction de 2)b) et 2)c), barème du sujet : 0,5 + 0,5 | | (sans action) |
| 20 `bac-2` · Q (2.4.1 ; sm 2.2.1) | « Sujet SM 2023, session normale, exercice 3, question 1 » ; « Sujet de la filière SM : ces trois questions n'emploient que des outils de ton programme. » ; énoncé cité (§7.2) ; « 1)a) donne 1 − i = √2e^{−iπ/4} et 1 + √3i = 2e^{iπ/3}. » | `apres` : « 2√2e^{iπ/12} / (2√2) = e^{iπ/12}. » | « 1)b), première ligne : (1 − i)(1 + √3i) = ? » ✓ 2√2e^{i(π/3 − π/4)} · ✗ 2√2e^{i(π/3 + π/4)} (I-f : l'argument de 1 − i pris positif) · ✗ (2 + √2)e^{i(π/3 + π/4)} (I-e et I-f). Vote : 2√2 deux fois (juste), π/3 + π/4 deux fois (faux) : le vote donne le premier leurre. |
| 21 `bac-2-b` · Q (2.4.2 ; sm 2.2.4) | 1)c) citée ; la ligne de `bac-2` écrite. Texte : « Développe aussi (1 − i)(1 + √3i) : (1 + √3) + i(√3 − 1). » | `apres.tex` : (√3 − 1)/(√3 + 1) = (√3 − 1)²/2 = (4 − 2√3)/2 = 2 − √3 ; barème cité 0,25 + 0,25 | « tan(π/12) = ? » ✓ (√3 − 1)/(√3 + 1) · ✗ (√3 + 1)/(√3 − 1) (I-d : la tangente prise à l'envers, cos sur sin) · ✗ (√3 − 1)/(2√2) (+e12 : sin(π/12) seul, sans diviser par cos(π/12)). Indices : (I-d) « tan = sin/cos : lequel est la partie imaginaire ? » ; (+e12) « Tu as écrit sin(π/12). tan = ? » |

### Partie 7 · Bilan (scènes `quiz`, `end`) · S1, S2

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `q1` · V · copie fautive (2.4.3) | « Une copie : “cos²x = cos 2x, donc cos²(π/4) = 0.” Son erreur ? » | `apres` : « cos²(π/4) = ½ : en effet ½ + ½cos(π/2) = ½. » | ✓ « cos²x n'est pas cos 2x : cos²x = ½ + ½cos 2x » · ✗ « aucune : élever au carré double l'angle » (I-pc) · ✗ « il faut cos²x = 1 + cos 2x » (I-lin : le facteur ½ oublié) |
| 23 `q2` · V · copie fautive (2.4.4) | « Une copie : “\|z − 1\| = \|z + i\|, avec A(1) et B(−i) : M est sur le cercle de diamètre [AB].” Son erreur ? » | | ✓ « AM = BM : c'est la médiatrice de [AB] » · ✗ « B a pour affixe i : c'est le cercle de diamètre [AB] avec B(i) » (+e7 et I-lieu) · ✗ « aucune » (I-lieu) |
| 24 `q3` · V · copie fautive (2.4.3) | « Une copie : “sin²x = (e^{2ix} − 2 + e^{−2ix})/4 = ½cos 2x − ½.” Son erreur ? » | `apres` : « En x = π/2, la copie donne −1 ; sin²(π/2) = 1. » | ✓ « (2i)² = −4 : sin²x = ½ − ½cos 2x » · ✗ « aucune » (I-lin) · ✗ « le −2 devait être +2 » (+e6) |
| 25 `q4` · V · copie fautive (2.4.2 ; sm 2.2.4) | « Une copie : “a = 2e^{iπ/12} = (√6 + √2)/2 + i(√6 − √2)/2, donc cos(π/12) = (√6 + √2)/2.” Son erreur ? » | | ✓ « il faut diviser par le module 2 : cos(π/12) = (√6 + √2)/4 » · ✗ « aucune » (+e12) · ✗ « cos et sin sont intervertis » (I-d) |
| 26 `fin` · `end` | six lignes : e^{−ix} est le conjugué de e^{ix} ; cos x = (e^{ix} + e^{−ix})/2, sin x = (e^{ix} − e^{−ix})/(2i) ; linéariser : remplacer, développer, regrouper, puis vérifier en une valeur ; cos²x = ½ + ½cos 2x, sin²x = ½ − ½cos 2x ; \|z − a\| = \|z − b\| : la médiatrice ; deux écritures d'un même nombre : on identifie. Renvois piège par piège (§8). Annonce, **en SM seulement** : aucune (le kit ne sait pas la réserver, décision 1) ; la leçon `complexes-4` est trouvée par l'élève de SM dans sa liste. | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `onde-pari` · pari de prédiction, figure-clé (étape 3)

- **Partie** : L'énigme. **Scène** `onde`, `set: { f: 'cos', n: 1, cb: 1, f2: 'cos2', cb2: 0, lect: 0 }`.
  Titre « Une onde » ; sous-titre « la courbe de cos x ». x ∈ [−π ; 2π] gradué en π/2 ; la courbe de
  cos x en trait discret. Avant : `sav-rappel`.
- **Texte** : « Voici la courbe de cos x : une onde de période 2π, entre −1 et 1. » « Élève chaque valeur
  au carré. » `fort` : « À quoi ressemble la courbe de cos²x ? »
- **Question** (`BET`, trois options de même forme : une onde, et ce qu'on en dit) :
  1. « une onde de période 2π, comme celle de cos x » · fb : « cos(x + π) = −cos x, et le carré efface le
     signe : la courbe se répète dès π. Regarde. »
  2. « l'onde de cos(2x), entre −1 et 1 » · fb : « cos²x n'est jamais négatif : sa courbe ne descend pas
     sous 0. cos²x et cos(2x) sont deux fonctions différentes. Regarde. »
  3. « une onde de période π, qui ne descend pas sous 0 » · fb : « Le carré efface le signe : la courbe se
     répète dès π et reste au-dessus de 0. Reste à savoir si c'est exactement une onde. Regarde. »
  Longueurs 47 / 35 / 46. Aucune option n'est marquée juste à l'écran : la révélation tranche (B1). Les
  options 1 et 3 se défendent avant la révélation.
- **Révélation** : `cb2` 0 → 1 en 1 400 ms : la courbe de cos²x se trace de −π à 2π ; puis les lectures
  « période π » et « entre 0 et 1 ».
- **Après** (`html`) : « Le carré efface le signe de cos x : la courbe se répète tous les π, entre 0 et 1.
  Elle a l'allure d'une onde de cosinus, montée de ½. »
- Conceptions : (1) +1, leurre principal ; (2) **I-pc** (`puissance-confondue-angle-multiple`). Le pari
  revient à `carre` (la période) et à `retour-cube`.

### 5.2 `euler-somme` · question, histoire, figure-clé (étape 5)

- **Partie** : Un nombre et son miroir. **Scène** `plan`, `set: { vue: 0, axeI: 1, lab: 1, cercles: 'u1',
  cu: 1, pts: 'eul', pv: 1, geste: 'trans', u: 0, sub: 'e^{iπ/3} et son conjugué' }`. Le cercle de
  centre O et de rayon 1 ; les points e^{iπ/3} et e^{−iπ/3}, étiquetés ainsi ; rien d'autre. Avant : la
  fin de `onde-curseur` (les deux questions ouvertes).
- **Angle (B8)** : faire trouver ce qu'Euler a écrit, avant de le lire.
- **Texte** : « En 1748, Euler écrit le cosinus avec deux exponentielles imaginaires. Il note √−1 ce que
  nous notons i. » « Additionne e^{iπ/3} et son conjugué. »
- **Question** (`VF`, la bonne n'est pas la première) : « e^{iπ/3} + e^{−iπ/3} = ? »
  1. ✗ « 0 » · fb : « Tu as pris le conjugué pour l'opposé. e^{−iπ/3} est le miroir de e^{iπ/3} par l'axe
     des réels : même partie réelle ½. » · indice : « Le conjugué de ½ + i(√3/2) a-t-il la même partie
     réelle ? »
  2. ✓ « 1 » · fb : « Oui : (½ + i√3/2) + (½ − i√3/2) = 1. Les parties imaginaires s'annulent, les parties
     réelles s'ajoutent. »
  3. ✗ « i√3 » · fb : « Ce sont les parties réelles que tu as annulées : c'est la différence. Pour la
     somme, les parties imaginaires s'annulent. » · indice : « ½ + ½ = ? et (√3/2) − (√3/2) = ? »
  Longueurs 1 / 1 / 3 (A5 : écart ≤ 12 caractères).
- **Révélation** : `u` 0 → 1 (1 400 ms) : le geste `trans` porte le vecteur de e^{−iπ/3} au bout de
  e^{iπ/3} ; le parallélogramme se ferme sur le point d'affixe 1, marqué « 2cos(π/3) ».
- **Après** : `tex` e^{ix} + e^{−ix} = (cos x + i sin x) + (cos x − i sin x) = 2cos x ; `html` : « Euler,
  *Introductio in analysin infinitorum* (1748), § 138 : cos v = (e^{+v√−1} + e^{−v√−1})/2. » (§9.2)
- Conceptions : (1) I-c ; (3) +e1. Le résultat sert la première question ouverte (`carre`).

### 5.3 `retour-cube` · dérivation avec une ligne choisie, retour (étape 12)

- **Partie** : Retour à l'énigme. **Scène** `onde`, `set: { f: 'cos3', cb: 1, f2: 'c3a', f3: 'c3b',
  cb2: 0, sup: 0 }` : la courbe de cos³x seule. Avant : le rappel.
- **Texte** : « Deux questions restaient : cos²x est une onde, tu l'as vu. Et cos³x ? » (Le texte ne dit
  pas « deux ondes ».)
- **`deriv`** :
  1. cos³x = (e^{ix} + e^{−ix})³/8 · r : « Euler, et 2³ = 8 »
  2. = (e^{3ix} + 3e^{ix} + 3e^{−ix} + e^{−3ix})/8 · r : « (a + b)³, et e^{2ix}e^{−ix} = e^{ix} »
     (deux rangées, §3.3)
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « La ligne suivante ? »
  1. ✗ « = (cos 3x + 3cos x)/8 » · fb : « Tu as regroupé e^{3ix} + e^{−3ix} en cos 3x : c'est 2cos 3x. » ·
     indice : « e^{ikx} + e^{−ikx} = ? »
  2. ✓ « = (2cos 3x + 6cos x)/8 » · fb : « Oui : deux paires, e^{3ix} + e^{−3ix} = 2cos 3x et
     3(e^{ix} + e^{−ix}) = 6cos x. »
  3. ✗ « = cos 3x + 3cos x » · fb : « Tu as perdu le dénominateur 8 en regroupant. En x = 0, ta ligne vaut
     4, et cos³0 = 1. » · indice : « Que devient le /8 de la ligne 2 ? »
  En x = 0 : ½, 1, 4 ; les leurres concluent faux (B3).
- **Révélation** : `cb2` 0 → 1 : ¼cos 3x et ¾cos x en trait discret ; puis `sup` 0 → 1 : leur somme se
  pose sur la courbe de cos³x.
- **Après** : `tex` cos³x = ¼cos 3x + ¾cos x ; `html` : « cos³x n'est pas une onde : c'est la somme de deux
  ondes, de périodes 2π/3 et 2π. Contrôle en x = π/3 : cos³(π/3) = 1/8, et ¼cos π + ¾cos(π/3) = −¼ + 3/8
  = 1/8. » ; `fort` : « Linéariser, c'est écrire une puissance comme une somme d'ondes. »
- Conceptions : (1) +e4 ; (3) I-lin (`linearisation-facteur-2n-oublie`). Le pari `onde-pari` est fermé.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/nombres-complexes-2/items.yaml` (préfixe `mc.math.maths_complexes_trigo.`) ;
bible B2 (B-) ; le plan de `complexes-2` (I-c, I-d, I-e, I-f, +13, sous les mêmes noms) ; ajoutées ici
(+e), avec leur raison. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape(s) (leurre) ; gabarits |
|---|---|---|---|
| I-pc | une puissance de cosinus lue comme le cosinus d'un angle multiplié (cos²x = cos 2x), ou l'inverse | items `puissance-confondue-angle-multiple` | `onde-pari` (2), `rappel` (2cos²x), `q1` ; G2 |
| I-lin | linéarisation : le 1/2ⁿ oublié, ou (2i)ⁿ mal calculé pour le sinus | items `linearisation-facteur-2n-oublie` | `sin-carre`, `retour-cube` (3), `q1`, `q3` ; G2 |
| I-lieu | les lieux confondus : médiatrice, cercle de diamètre, droite (AB) | items `ensemble-points-locus-confondu` | `mediatrice` (deux faces), `mediatrice-calc`, `q2` ; G3 |
| I-c | le conjugué pris pour l'opposé (ou pour −z̄) | items, via `complexes-2` | `sav-test` (deux faces), `euler-somme` (0) ; G1 |
| I-d | cos et sin intervertis | items, via `complexes-2` | `bac-b`, `bac-2-b`, `q4` ; G5 |
| I-e | les modules additionnés dans un produit | items, via `complexes-2` | `bac-2` ; G5 |
| I-f | l'opération ou le signe faux sur les arguments | items, via `complexes-2` | `bac-2` ; G5 |
| +13 | « montrer que » traité en développant ce qu'on ne connaît pas encore | `complexes-2` | `bac` |
| +1 | le carré garde la période | ajoutée (lecture naturelle de la courbe) | `onde-pari` (principal) |
| +e1 | somme et différence de e^{ix} et e^{−ix} confondues | ajoutée | `euler-somme` (i√3) ; G1 |
| +e2 | le i perdu : e^{ix} − e^{−ix} = 2 sin x | ajoutée | `euler-diff` ; G1 |
| +e3 | la différence prise dans l'autre ordre | ajoutée | `euler-diff` ; G1 |
| +e4 | e^{ikx} + e^{−ikx} regroupé en cos(kx) : le 2 d'Euler oublié | ajoutée | `carre`, `rappel`, `retour-cube` ; G2 |
| +e5 | e^{ix} × e^{−ix} pris pour 0 | ajoutée | `carre` ; G2 |
| +e6 | la linéarisation de cos² recopiée pour sin² (le signe du terme du milieu) | ajoutée | `sin-carre`, `q3` ; G2 |
| +e7 | \|z + b\| lu comme la distance au point d'affixe b (le signe) | ajoutée ; voisine du leurre de l'étape `cercle` de la première leçon | `mediatrice-calc`, `cercle-module`, `q2` ; G3, G4 |
| +e9 | un facteur sorti du module sans diviser le rayon | ajoutée | `cercle-module` ; G4 |
| +e11 | attaquer de front ce que le sujet fait déduire | ajoutée (forme des questions « en déduire ») | `bac` |
| +e12 | à l'identification, le module oublié (ou sin seul pris pour tan) | ajoutée | `bac-b`, `bac-2-b`, `q4` ; G5 |

**Un leurre principal par question** : `sav-test` I-c, `onde-pari` +1, `euler-somme` I-c, `euler-diff`
+e2, `carre` +e4, `sin-carre` I-lin, `rappel` I-pc, `retour-cube` I-lin, `mediatrice` I-lieu,
`mediatrice-calc` +e7, `cercle-module` +e9, `bac` +e11, `bac-b` +e12, `bac-2` I-f, `bac-2-b` I-d, `q1`
I-pc, `q2` I-lieu, `q3` I-lin, `q4` +e12.

**Les quatre conceptions de la fiche bible B2** (arg de la somme, modulo 2π, rapport et angle, sommet
du triangle) ont leur étape dans `complexes-2` (son §6). Aucune n'a de place naturelle ici ; B5 est tenue
par la paire de leçons. À la relecture de dire si elle doit l'être par chaque leçon.

**Conceptions d'`items.yaml` laissées à `complexes-4`** : `equation-complexe-cherche-reels`,
`racines-nombre-incomplet`, `racines-pas-2pi-sur-n`, `racines-module-non-racine`,
`demi-angle-coefficient-negatif-mal-corrige`, `angle-moitie-perdu`.

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot depuis les fichiers cités ; rien ici ne les reformule. **Ce qu'on ne
trouve pas** : aucune question de linéarisation ni de formule d'Euler dans les seize sujets de complexes
lus (7 SExp, 9 SM), ni ailleurs dans `docs/sujets/maths/` (recherche « linéaris », « cos^ », « sin^ »,
« e^{-i ») ; le seul « sin² x = ½(1 − cos 2x) » trouvé est un rappel donné dans un sujet de **physique**
(`_incoming/pc-2010-r.md` l. 970), dans le sas, non affiché. Les ensembles définis par un module : SExp
2022, question 4, déjà l'exemple commenté de la première leçon. Le bac de cette leçon porte donc sur ce
que les sujets demandent de cette famille : **une valeur trigonométrique exacte tirée de deux écritures
d'un même complexe**.

### 7.1 L'exemple commenté : SExp 2020, session normale, exercice 2, question 2, b) et c) (0,5 + 0,5)

`docs/sujets/maths/nombres-complexes-1.md` l. 143-168, statut « vérifié ». Texte affiché, copié de
l. 160-163 :

> 2) Soient les nombres complexes $a = \left(\sqrt{6} + \sqrt{2}\right) + i\left(\sqrt{6} - \sqrt{2}\right)$, $b = 1 + i\sqrt{3}$ et $c = \sqrt{2} + i\sqrt{2}$
>    a) (0,75) Vérifier que $b\bar{c} = a$, puis en déduire que $ac = 4b$
>    b) (0,5) Ecrire les nombres complexes $b$ et $c$ sous forme trigonométrique.
>    c) (0,5) En déduire que $a = 4\left(\cos\dfrac{\pi}{12} + i\sin\dfrac{\pi}{12}\right)$

- `bac` : le premier geste de 2)c) (Q, §4). 2)a) est supposée faite (dit à l'écran) ; 2)b) est une
  application de `complexes-2`.
- `bac-a` (D commenté) : b = 2(cos(π/3) + i sin(π/3)) · r : |b| = 2, cos = ½, sin = √3/2 ;
  c = 2(cos(π/4) + i sin(π/4)) · r : |c| = 2 ; a = 4b/c · r : 2)a), c ≠ 0 ; = 4 × (2/2) × (cos(π/3 − π/4) +
  i sin(π/3 − π/4)) · r : la règle du quotient ; = 4(cos(π/12) + i sin(π/12)) · r : π/3 − π/4 = π/12.
- `bac-b` : **prolongement de la leçon**, et l'écran le dit (« Le sujet s'arrête à 2)c) ») : cos(π/12).
- `bac-copie` (`html`) : la rédaction ; « Barème du sujet : 2)b) 0,5 ; 2)c) 0,5. » Aucune phrase sur
  ce que fait « le correcteur ».

### 7.2 Le second exemple, que l'élève complète : SM 2023, session normale, exercice 3, question 1 (0,5 + 0,25 + 0,25)

`docs/sujets/maths/nombres-complexes-2.md` l. 199-217, statut « vérifié » (le seul glyphe douteux, ℕ,
est aux questions 2 et 3, non citées). Texte affiché, copié de l. 212-216 :

> On considère le nombre complexe : $u = 1 + (2 - \sqrt{3})\,i$
>
> 1. a) (0,5) Écrire sous forme exponentielle les nombres complexes : $1 - i$ et $1 + \sqrt{3}\,i$.
>    b) (0,25) Montrer que : $\dfrac{(1-i)(1+\sqrt{3}\,i)}{2\sqrt{2}} = e^{i\frac{\pi}{12}}$
>    c) (0,25) En déduire que : $\tan\!\left(\dfrac{\pi}{12}\right) = 2 - \sqrt{3}$

(La ligne de u est citée parce qu'elle ouvre l'exercice ; 1)d) et la suite ne sont pas demandées.)
L'élève choisit deux lignes : la forme exponentielle du produit (`bac-2`), puis le quotient qui donne la
tangente (`bac-2-b`). **Affiché à toutes les filières** avec la phrase « Sujet de la filière SM : ces trois
questions n'emploient que des outils de ton programme » : 1)a) relève de `sexp 2.4.2`, 1)b) de
`sexp 2.4.1`, 1)c) de `sexp 2.4.2` (l'identification) [DÉDUIT] ; décision 6.

### 7.3 Les sujets lus, gardés pour les gabarits et pour `complexes-4`

| Sujet | Ce qui sert | Où |
|---|---|---|
| SExp 2022, Q4 (l. 54-57) | deux cercles par un module | G4 (niveau 3, forme) |
| SExp 2024, Q3 b) (l. 106) | « a″ = √6 e^{iπ/12} » : π/12 par une rotation | G5 (forme) |
| SM 2020, I.2.b ; II.2.b (l. 70, 82) | m = 1 + e^{iπ/3} ; q = m√2 sin(7π/12) | `complexes-4` (angle moitié, Euler) |
| SM 2022, I.1 (l. 103) | « Vérifier que : j³ = 1 et 1 + j + j² = 0 » | `complexes-4` (racines cubiques de l'unité) |
| SM 2023, Q2 b) (l. 221) | x_n = cos(nπ/12)/(cos π/12)ⁿ (Moivre) | `complexes-4` |
| SM 2017, II.2.b-c (l. 289-290) ; SM 2018, II.2 (l. 323-325) ; SM 2021, 3.b (l. 255) ; SM 2025, II.2.c (l. 194) | cercle de diamètre, ensemble = cercle, cocyclicité | `complexes-4` |
| SM 2024, II.3.b (l. 154) | « Déterminer l'ensemble Γ des points Ω » | `complexes-4` |

---

## 8. Les exercices générés (`components/pilote/exercices/complexes-3.js`), cinq gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Réponses exactes** (angles multiples de π/12, coefficients rationnels, affixes
entiers de Gauss) ; une expression trigonométrique se compare par sa valeur en trois points tirés
(0, π/5, 2π/7 : aucun multiple de π/12, pour qu'une coïncidence aux valeurs remarquables ne passe pas).
**Rejet** : un tirage est refusé si un leurre égale la réponse ou un autre leurre. **Niveaux** : les trois
habiletés des cadres ; poids PC, SVT 50 / 35 / 15 (`maths-sexp.yaml` l. 23-25), SM 40 / 40 / 20
(`maths-sm.yaml` l. 21-23) [DÉDUIT, à relire]. **Aucun gabarit n'est réservé à une filière** (aucun
champ `filieres`) : tous restent dans le cadre SExp.

| # | id | Niveau | Tirage, réponse | Pièges (id) et rejets | Capacités | Filières |
|---|---|---|---|---|---|---|
| G1 | `euler` | 1 | x ∈ {±π/6, ±π/4, ±π/3, ±2π/3, ±3π/4, ±5π/6} ; questions : e^{ix} + e^{−ix}, e^{ix} − e^{−ix} (forme algébrique exacte), puis cos x ou sin x par Euler ; le conjugué de e^{ix} | 0 (I-c) ; 2 sin x (+e2) ; −2i sin x (+e3) ; somme et différence échangées (+e1) ; −e^{ix} pour le conjugué (I-c). **Rejet** si cos x = 0 ou sin x = 0 (deux leurres égaux) | `sexp 2.4.1`, `2.4.3` ; `sm 2.2.1`, `2.2.4` | S1, S2 |
| G2 | `lineariser` | 1 (cos², sin²), 2 (cos³, sin³, cos x sin x), 3 (cos⁴, sin⁴, cos²x sin²x) | f tirée ; l'élève choisit la ligne du regroupement puis le résultat. Réponses : cos²x = ½ + ½cos 2x ; sin²x = ½ − ½cos 2x ; cos³x = ¼cos 3x + ¾cos x ; sin³x = ¾sin x − ¼sin 3x ; cos x sin x = ½sin 2x ; cos⁴x = ⅛cos 4x + ½cos 2x + ⅜ ; sin⁴x = ⅛cos 4x − ½cos 2x + ⅜ ; cos²x sin²x = ⅛ − ⅛cos 4x | 1/2ⁿ oublié (I-lin) ; (2i)ⁿ pris pour 2ⁿ (I-lin, sinus) ; 2 d'Euler oublié (+e4) ; e^{ix}e^{−ix} = 0 (+e5) ; cosⁿx = cos(nx) (I-pc) ; cos² recopié pour sin² (+e6) ; coefficients du binôme 1, 1, 1, 1 au lieu de 1, 3, 3, 1. **Rejet** si un leurre égale la réponse en valeur aux trois points | `sexp 2.4.3` ; `sm 2.2.4` | S1, S2 |
| G3 | `mediatrice` | 1-2 | a, b entiers de Gauss distincts, \|a\|, \|b\| ≤ 4 ; \|z − a\| = \|z − b\| écrit avec des signes (\|z + 2\|, \|z − 3i\|) ; nature, puis équation de la droite | cercle de diamètre et droite (AB) (I-lieu) ; signe de b lu à l'envers (+e7). **Rejet** si la médiatrice et la droite du leurre +e7 coïncident | `sexp 2.4.4` ; `sm 2.2.2` (partiel), `2.2.3` | S1, S2 |
| G4 | `cercle-module` | 1-2 ; 3 pour (c) | (a) \|kz − w\| = r, k ∈ {2, 3, −2}, w entier de Gauss divisible par k ; (b) \|z̄ − w\| = r (centre w̄) ; (c) forme SExp 2022 Q4 : M sur deux cercles, en déduire z + z̄ puis les points communs | rayon non divisé (+e9) ; centre de signe faux (+e7) ; centre w au lieu de w̄ en (b) (I-c) ; pour k = −2, le signe du facteur gardé dans le rayon (+e9). **Rejet** si w = w̄ en (b) | `sexp 2.4.4` ; `sm 2.2.3` | S1, S2 |
| G5 | `valeur-exacte` | 2 ; 3 pour la tangente | forme SExp 2020 Q2 et SM 2023 Q1 : z₁ = r₁e^{iα}, z₂ = r₂e^{iβ} avec α, β ∈ {π/6, π/4, π/3, −π/4, …} et α ± β ∈ {±π/12, ±5π/12, ±7π/12} ; z₁z₂ ou z₁/z₂ donné sous forme algébrique exacte ; « en déduire cos, sin ou tan de α ± β » | module oublié (+e12) ; cos et sin intervertis (I-d) ; α + β pour un quotient ou l'inverse (I-f) ; modules additionnés (I-e) ; sin seul pour tan (+e12) | `sexp 2.4.1`, `2.4.2` ; `sm 2.2.1`, `2.2.4` | S1, S2 |

Chaque capacité de gabarit est enseignée dans la leçon (B7) : Euler par `euler-somme` à `euler-nom` ;
la linéarisation jusqu'au degré 3 par `carre`, `sin-carre`, `retour-cube` (le degré 4 du niveau 3 est le
même geste, une ligne de binôme de plus : à la relecture de dire s'il faut une étape de plus) ; le
conjugué dans un module (G4 b) par `sav-test` et la première leçon (\|z̄\| = \|z\|) ; l'identification par
`bac-b`. **Renvois de `fin`** : Euler, conjugué → G1 ; linéariser → G2 ; médiatrice → G3 ; cercle,
facteur dans un module → G4 ; valeur exacte → G5.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

- **`sav-test`** : \overline{e^{iπ/3}} = ½ − i√3/2 = e^{−iπ/3} ; −e^{iπ/3} = −½ − i√3/2 = e^{−i2π/3} ;
  e^{i2π/3} = −½ + i√3/2. Trois valeurs distinctes.
- **`onde`** : cos²x = (1 + cos 2x)/2, période π, valeurs [0 ; 1] ; cos³x, période 2π, valeurs [−1 ; 1] ;
  cos⁴x, période π, valeurs [0 ; 1]. Graduations en π/2 sur [−π ; 2π] : sept étiquettes.
- **`euler-somme`** : e^{iπ/3} = ½ + i√3/2 ; somme 1 = 2cos(π/3) ; différence i√3 = 2i sin(π/3) ; 0.
  Trois options distinctes ; le point 1 est une graduation de l'axe, pas une valeur révélée.
- **`euler-diff`** : en x = π/3 : 2i sin x = i√3 ; 2 sin x = √3 ; −2i sin x = −i√3.
- **`carre`** : en x = 0, ✓ (2 + 2)/4 = 1 = cos²0 ; (2 + 1)/4 = ¾ ; 2/4 = ½. En x = π/2 : 0 ; ¼ ; −½.
- **`sin-carre`** : en x = π/2, ✓ ½ + ½ = 1 = sin²(π/2) ; −½ − ½ = −1 ; ½ − ½ = 0. **En x = 0, le leurre
  −½ + ½cos 2x vaut 0, comme la bonne réponse** : les indices testent en π/2.
- **`rappel`** : 2cos 2x, 2cos²x, cos 2x : en x = π/4, 0, 1, 0 ; en x = 0, 2, 2, 1. Fonctions distinctes ;
  aucun test en un point n'est demandé.
- **`retour-cube`** : en x = 0, ✓ 8/8 = 1 ; 4/8 = ½ ; 4. En x = π/3 : cos³ = 1/8 ; ¼cos π + ¾ × ½ = −¼ + 3/8 =
  1/8.
- **`mediatrice`** : A(−1), B(3) : milieu 1, médiatrice x = 1.
- **`mediatrice-calc`** : A(2i), B(−2) ; milieu −1 + i ; AB⃗ = −2 − 2i, pente 1 ; médiatrice de pente −1 par
  (−1 ; 1) : y = −x (O y est : \|0 − 2i\| = \|0 + 2\| = 2). Leurre +e7 : B′(2), milieu 1 + i, pente de AB′
  −1, médiatrice y = x. (AB) : y = x + 2 (passe par (0 ; 2) et (−2 ; 0)). Trois droites distinctes.
- **`cercle-module`** : 2z − 2 + 4i = 2(z − 1 + 2i) = 2(z − (1 − 2i)) ; \|z − (1 − 2i)\| = 3.
- **Bac 2020** : b c̄ = (1 + i√3)(√2 − i√2) = (√2 + √6) + i(√6 − √2) = a ✓ ; b = 2e^{iπ/3}, c = 2e^{iπ/4} ;
  a = 4b/c = 4e^{iπ/12} ; \|a\|² = (√6 + √2)² + (√6 − √2)² = 16 ✓ ; cos(π/12) = (√6 + √2)/4 ≈ 0,9659 ;
  sin(π/12) = (√6 − √2)/4 ≈ 0,2588 ; leurre √6 + √2 ≈ 3,86 (> 1). Le point a ≈ (3,86 ; 1,04) est dans la
  vue `bac20`.
- **Bac SM 2023** : 1 − i = √2e^{−iπ/4} ; 1 + √3i = 2e^{iπ/3} ; produit 2√2e^{iπ/12} ✓ ; forme algébrique
  (1 − i)(1 + √3i) = 1 + √3i − i − √3i² = (1 + √3) + i(√3 − 1) ✓ ; tan(π/12) = (√3 − 1)/(√3 + 1) =
  (√3 − 1)²/2 = 2 − √3 ≈ 0,268 ✓ ; leurres 2 + √3 ≈ 3,73 et (√3 − 1)/(2√2) = (√6 − √2)/4 ≈ 0,259 ; leurres
  de `bac-2` : 2√2e^{i7π/12} et (2 + √2)e^{i7π/12}.
- **`q4`** : 2e^{iπ/12} = 2(√6 + √2)/4 + 2i(√6 − √2)/4 = (√6 + √2)/2 + i(√6 − √2)/2 ✓ ; la copie lit
  cos(π/12) sans diviser par 2.
- **G2** : sin³x = (3 sin x − sin 3x)/4 ; cos⁴x = (cos 4x + 4cos 2x + 3)/8 ; sin⁴x = (cos 4x − 4cos 2x + 3)/8 ;
  cos²x sin²x = (1 − cos 4x)/8 ; cos x sin x = ½sin 2x. Chacune contrôlée en x = 0 et x = π/2 à la main.
- **Aucune option fausse ne coïncide avec une bonne réponse** ; une coïncidence en un point trouvée et
  écartée par le choix du point de test (`sin-carre` en 0).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `euler-somme` (question, tag `1748`) | **Affiché avant la question** : en 1748, Euler écrit le cosinus avec deux exponentielles imaginaires ; il note √−1 ce que nous notons i. **Affiché dans `apres`** : *Introductio in analysin infinitorum* (1748), § 138 : cos v = (e^{+v√−1} + e^{−v√−1})/2 (et sin v = (e^{+v√−1} − e^{−v√−1})/(2√−1), puis e^{+v√−1} = cos v + √−1·sin v) | L. Euler, *Introductio in analysin infinitorum*, vol. 1, chap. VIII, § 138, traduction anglaise annotée d'Ian Bruce, p. 214 ([17centurymaths.com, ch8avol1.pdf](https://www.17centurymaths.com/contents/euler/introductiontoanalysisvolone/ch8avol1.pdf), lu le 2026-12-10) | [V] sur la traduction ; le latin (E101) non lu |
| 2. fiche de mot `lineariser` (sans pari, hors du fil) | au § 130 du même chapitre, Euler écrit (cos ½v)² = (1 + cos v)/2, tiré des formules d'addition, avant toute exponentielle | même source, § 130, p. 206 | [V] sur la traduction |
| 3. aucune | Non utilisés : Moivre ; le symbole i (Euler, plus tard) ; Cotes (1714), précurseur | [Wikipédia, *Euler's formula*](https://en.wikipedia.org/wiki/Euler%27s_formula) | [S] tertiaire ; rien d'affiché |

La phrase de `euler-somme` ne dit ni « le premier », ni « inventa » : le § 138 tire les formules de son
§ 133 (la formule de Moivre écrite avec √−1) et de la limite (1 + z/i)ⁱ = eᶻ du chapitre précédent, ce que
la leçon ne montre pas.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Euler, § 138 et § 130** : lus dans la traduction d'Ian Bruce, pas dans le latin de 1748 (Euler
   Archive, E101). La page « 214 » est celle de la traduction. L'écran n'affiche que « 1748 », « § 138 »,
   la formule et « √−1 ».
2. **La linéarisation au bac** : absente de tous les sujets de maths transcrits (§7) ; elle peut figurer
   dans un sujet non transcrit, ou dans un exercice d'intégrale. Le bac de cette leçon ne la cite donc pas.
3. **`onde`** : copie adaptée de `lim` ou type nouveau (décision 2).
4. **Afficher un sujet SM (2023, Q1) à toutes les filières** (décision 6) : les trois questions citées
   n'emploient que `sexp 2.4.1`-`2.4.2` [DÉDUIT] ; à confirmer par le relecteur de fidélité.
5. **Le binôme (a + b)³ en 1ère Bac** : non vérifié dans le programme de 1ère ; `sav-rappel` le redonne.
6. **Le placement des intégrales** : la leçon ne relie pas la linéarisation aux primitives, faute de
   savoir si le chapitre des intégrales vient avant (`10-premier-semestre.md`, [SEC]).
7. **Les ensembles de points** ne sont nommés par aucun cadre : le module par « distance de deux points »
   [DÉDUIT] ; l'argument renvoyé à `complexes-4` (décision 4).
8. **La fin de `complexes-2`** (`complexes-2-moteur.js` l. 404) annonce à toutes les filières les
   contenus SM de la séance suivante : à changer si la coupe est retenue (fichier d'une autre leçon, à la
   séance principale).
9. **La visibilité de `complexes-4`** : le kit n'a pas de variable de filière ; la route seule,
   `filieres="SM-A · SM-B"`, ne la cache pas à qui a le lien. Que le tableau de bord ne la propose qu'en SM
   (`useFiliere`, `curriculum.ts`) n'a pas été vérifié : les leçons pilotes n'y figurent pas aujourd'hui
   (`curriculum.ts` l. 109-112 ne liste que `nombres-complexes-1` et `-2`).
10. **Les transcriptions** : je me suis fié à leur statut « vérifié » ; aucun scan relu.
11. **Les conceptions ajoutées** (+1, +e1 à +e12) : aucune mesure de fréquence.
12. **Niveaux et poids des gabarits** : lecture de l'auteur.
13. **390 px** : les deux rangées de `retour-cube`, les options de `cercle-module` (longues), les énoncés
    du bac ; les sept graduations de `onde`.
14. **G2 au degré 4** : enseigné par le même geste, sans étape propre (§8) ; à confirmer (B7).

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La coupe.** `complexes-3` : 26 étapes, les trois filières, rien de réservé. `complexes-4` : la
   partie SM, leçon à part, route réservée (§11, 31 étapes en esquisse). **Alternative** : garder la
   partie SM à la fin de `complexes-3` (au plus neuf étapes, pour rester sous 35) ; il faudrait alors
   (a) une variable de filière dans `noyau.js`, qui saute une partie entière pour PC et SVT : c'est une
   demande sur le moteur commun (08 §1 : « une demande à part, pas un contournement »), et (b) accepter une
   étape par notion SM. Je recommande la coupe.
2. **La scène `onde`** : copie adaptée de `lim` (courbes d'une liste fermée, curseur, courbe posée sur
   une autre), comme la scène `courbe` du plan de `tvi` ; ou type nouveau, décision du propriétaire.
   Repli sans `onde` au §3.4, non recommandé.
3. **`plan`** : copie adaptée de `complexes-2` avec le cercle tracé et la translation de la première
   leçon, et une droite d'équation donnée.
4. **Les ensembles par un argument** (droite, cercle de diamètre) à `complexes-4`, avec la cocyclicité
   qu'ils préparent ; ici, le module seul. Alternative : `mediatrice` suivi d'une étape « (z − a)/(z − b)
   imaginaire pur » pour tous, puisque l'orthogonalité est dans `sexp 2.4.4` ; mais aucun sujet SExp lu ne
   demande un ensemble par un argument, et le cercle de diamètre demande le théorème de la médiane, qui
   ajoute une étape.
5. **L'angle moitié** (1 + e^{iθ}) à `complexes-4`, et non « pour aller plus loin » en SExp comme le
   suggérait `nombres-complexes-2.md` §1.3 : il n'apparaît que dans un sujet SM (2020) et son piège (le
   signe de 2cos(θ/2)) mérite deux étapes.
6. **Le bac** : SExp 2020 Q2 b)-c) commenté, avec la ligne cos(π/12) donnée comme prolongement de la
   leçon ; SM 2023 Q1 complété par l'élève, **affiché à toutes les filières** avec la phrase du §7.2.
   Alternative pour le second : SExp 2024, Q3 a)-b) (rotation d'angle π/6, a″ = √6e^{iπ/12}), qui reste en
   SExp mais ne donne aucune valeur trigonométrique.
7. **L'énigme des ondes** : un pari de prédiction pur (les leçons 1 et 2 n'en avaient plus, leur
   décision 4) : ici, rien ne se calcule avant Euler, et la courbe tranche.
8. **Euler** comme seule histoire du fil ([V] sur traduction) ; le § 130 en fiche de mot.
9. **Le rappel à 42 %** (11ᵉ sur 26), sur `euler-somme`, juste avant le retour.
10. **Route et fichiers** : `/pilote/complexes-3`, `complexes-3-*.js`, `exercices/complexes-3.js`,
    conceptions sous un préfixe propre (`cx3.*` proposé) ; contenu `content/maths/nombres-complexes-2/`.

---

## 11. La partie SM, coupée : esquisse de `complexes-4` (SM seule)

**Ce n'est pas un plan détaillé** : la chaîne, la liste des étapes et leurs paris, pour que le
propriétaire juge la coupe. Le plan se rédige comme celui-ci (avant / après, options, contrôles) avant
toute étape. Route `/pilote/complexes-4`, `filieres="SM-A · SM-B"` ; **jamais proposée en PC ni en SVT**
(§9.3 point 9). Toutes les étapes S1.

**Capacités** (mot pour mot au §1.2 et `maths-sm.yaml` l. 110-118) : `sm 2.2.7` « Résoudre des équations
du type z^n = a et reconnaitre l'interprétation géométrique de l'ensemble de ses solutions. » (p. 4) ;
`sm 2.2.4` « … (formules de transformations, linéarisation et développement) » : transformations et
développement (p. 4) ; `sm 2.2.8` « Déterminer les expressions complexes des transformations usuelles et
de leurs composées (composée de deux rotations, composée d'une rotation et d'une translation, composée
d'une homothétie et d'une translation et composée d'une rotation et d'une homothétie). » (p. 5) ;
`sm 2.2.2` : barycentre et cocyclicité (p. 4) ; `sm 2.2.9`, `2.2.10` (p. 5).

**Le fil : « tourner n fois pour revenir ».** Énigme : z³ = 1 a-t-il une seule solution ? (le réflexe
des réels) → les n racines, sommets d'un polygone régulier → zⁿ = a → le développement (cos 3x par
Moivre) et les formules de transformation (cos p + cos q par l'angle moitié) → (pause) → les composées
(les angles s'ajoutent, les rapports se multiplient) → l'angle droit vu de M, le cercle de diamètre, la
cocyclicité → le barycentre → le bac.

| # | Clé | Type | Contenu, leurre principal | Capacité |
|---|---|---|---|---|
| 1 | `sav-test` | V | (e^{iπ/6})⁴ = ? (Moivre) | sm 2.2.1 |
| 2 | `sav-rappel` | — | Moivre, Euler, \|z\| = 1 sur le cercle | |
| 3 | `polygone-pari` | P | « z³ = 1 a dans ℂ… » une solution (cherche-reels) / deux / trois ; révélation : le triangle équilatéral | 2.2.7 |
| 4 | `polygone-curseur` | M | n ∈ {2, 3, 4, 6, 8, 12} : les n racines (angles multiples de π/12, exacts) | 2.2.7 |
| 5 | `racines-unite` | D puis Q | ρⁿ = 1 et nα ≡ 0 [2π] ; leurre pas π/n (`racines-pas-2pi-sur-n`) | 2.2.7 |
| 6 | `racines-j` | Q | 1 + j + j² = 0 (forme SM 2022, I.1) ; leurre « = 3 » | 2.2.7 |
| 7 | `racines-a` | Q | z³ = 8i : module 2, arguments π/6 + 2kπ/3 ; leurres module 8 (`racines-module-non-racine`), Φ non divisé ; vote contrôlé | 2.2.7 |
| 8 | `racines-nombre` | Q | combien de racines distinctes pour k de 0 à 5 dans z³ = 8i ? (`racines-nombre-incomplet`) | 2.2.7 |
| 9 | `developper` | D puis Q | cos 3x = 4cos³x − 3cos x par Moivre et le binôme ; leurre cos 3x = cos³x (I-pc) | 2.2.4 |
| 10 | `moitie` | Q | 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2} ; module et argument de 1 + e^{i2π/3} ; leurre argument 2π/3 (`angle-moitie-perdu`) ; vote contrôlé | 2.2.1, 2.2.4 |
| 11 | `moitie-signe` | Q | 1 + e^{i4π/3} : coefficient négatif (`demi-angle-coefficient-negatif-mal-corrige`) | 2.2.1 |
| 12 | `transformation` | Q | cos p + cos q = 2cos((p + q)/2)cos((p − q)/2) par e^{ip} + e^{iq} | 2.2.4 |
| 13 | `rappel` | V | pause ; rappel de `racines-a` (13/31 = 42 %) | 2.2.7 |
| 14 | `composee-rot` | Q | deux rotations : angles ajoutés, centre de la composée ; leurre centre O (I-j) | 2.2.8 |
| 15 | `composee-homo` | Q | rotation puis homothétie de même centre : z′ − ω = ke^{iθ}(z − ω) ; leurre rapport et angle confondus (B-3) | 2.2.8 |
| 16 | `composee-trans` | Q | rotation puis translation : une rotation de même angle, centre à trouver ; leurre « une translation » | 2.2.8 |
| 17 | `centre-deux-points` | Q | centre de la rotation d'angle π/2 qui envoie B sur A (forme SM 2020 II, SM 2021 2.a) | 2.2.9 |
| 18 | `angle-droit` | Q | (z − a)/(z − b) imaginaire pur : le cercle de diamètre [AB] privé de A et B ; leurres médiatrice, droite (I-lieu) | 2.2.2, 2.2.3 |
| 19 | `cocyclique` | D puis Q | quatre points : le quotient des deux rapports réel ⇔ cocycliques ou alignés | 2.2.2 |
| 20 | `barycentre` | Q | g = (αa + βb)/(α + β) ; leurres poids échangés, division par 2 | 2.2.2 |
| 21 | `retour` | Q | retour à l'énigme : les sommets d'un hexagone régulier sont les racines de z⁶ = 64 ; le côté | 2.2.7 |
| 22-27 | `bac` à `bac-2-b` | Q, D, html | commenté : SM 2017, partie 2, 1.b et 2.a-b (statut « vérifié », barème 0,5 + 0,5 + 0,5) ; complété par l'élève : SM 2021, 3.a-b (cocyclicité, 0,5 + 0,5). SM 2018 écarté : « source retypée », conversion soumise à l'arbitrage du propriétaire (`nombres-complexes-2.md` l. 296) | 2.2.2, 2.2.9, 2.2.10 |
| 28-30 | `q1` à `q3` | V | copies fautives : racines incomplètes ; composée ; cercle de diamètre | |
| 31 | `fin` | end | | |

**31 étapes** (21 + 6 au bac + 3 copies + la fin), sous 35. Si le plan détaillé doit gagner de la place,
`racines-nombre` passe dans les options de `racines-a` et `composee-trans` dans le gabarit `composees`.

**À vérifier pour `complexes-4`** : aucun des neuf sujets SM lus ne pose zⁿ = a (seul j³ = 1, SM 2022) ni
une composée nommée ni un barycentre (« barycentre : non trouvé dans les leçons actuelles »,
`maths-sm.yaml` l. 110) ; les sujets SM du sas (`_incoming/`) n'ont pas été lus pour cela. Gabarits
prévus : `racines-n` (2.2.7), `developper-transformer` (2.2.4), `composees` (2.2.8), `cocyclicite`
(2.2.2), `barycentre` (2.2.2), tous `filieres: ['SM']`.
