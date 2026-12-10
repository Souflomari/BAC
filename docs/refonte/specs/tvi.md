# Spec v3 : le théorème des valeurs intermédiaires (`maths/limites-continuite`, seconde des deux leçons)

> Plan d'auteur pour la leçon pilote `/pilote/tvi` (dossier de contenu `content/maths/limites-continuite/`,
> fichiers `tvi-*.js`). Seconde leçon du chapitre ; la première, `/pilote/limites` (continuité **en un
> point**), est en ligne, son plan est [`limites-continuite.md`](limites-continuite.md), dont le §1.5 donne
> le squelette suivi ici. File Antigravity, ligne 11 « `tvi` ». Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md`. Fiche : bible A2 (`docs/bible/01-maths.md`, l. 137-192). Leçon
> minée, non portée : `content/maths/limites-continuite/lesson.md`, partie R5 (l. 302-433), et `items.yaml`
> (l. 206-235, 306-359). Sujets : `docs/sujets/maths/limites-continuite.md`, `fonction-logarithme.md`,
> `fonction-exponentielle.md`, et sept sujets SM de `docs/sujets/_incoming/` (statut « vérifié », §9.3),
> dont les gabarits ne reprennent que la forme : **aucun énoncé SM n'est affiché dans les étapes**.
>
> **Format allégé** : 33 étapes (30 en PC et SVT, qui sautent la partie SM), 28 questions (4 paris de
> prédiction, 24 questions à bonne réponse dont 5 « Vérifie »), 2 manipulations, 6 gabarits.
> **Aucune scène d'un type nouveau** : `courbe` est une copie adaptée de `lim` (leçon A) ; `savoir`,
> `quiz`, `end` se copient. **Tout nombre est à recalculer par le code** (`tvi-outils.js`) ; les valeurs
> écrites ici sont des contrôles faits à la main (§9.1).
>
> **Révisé le 2026-12-10** d'après deux critiques (pédagogie, fidélité) : ce qui a changé est au §11.

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que les leçons suivantes attendent

**De la leçon A** (`/pilote/limites`) : la continuité en un point (`continu-def`), les limites latérales,
les limites à l'infini et en un point, la phrase « les polynômes, les quotients de polynômes et √ sont
continus là où ils sont définis (admis) » (`recoller`, `apres`). **Rien n'est réenseigné** : `sav-test`
vérifie la continuité en un point ; `image-ouvert` se sert de deux limites données.

**De la 1ère Bac** : lire un tableau de variations, « strictement croissante » (x₁ < x₂ ⇒ f(x₁) < f(x₂)).
Non vérifié dans le programme de 1ère (§9.3 point 9) : `strict` redonne la définition dans son texte, et
son `apres` dit comment se lit une flèche du tableau.

**Ce que les leçons suivantes attendent de celle-ci.**
- Exponentielle (`fonction-exponentielle.md` §1.1) : « TVI `sexp 1.2.4`, `sm 1.2.4` (sert à montrer que
  ln prend toute valeur) », donc l'image d'un intervalle **ouvert** par les limites (`image-ouvert`), et
  f(x) = λ pour λ dans l'image (`image-sol`).
- Suites (`suites-numeriques.md`) : « f continue sur un intervalle I et f(I) ⊂ I » (`sexp 1.1.4`,
  `sm 1.1.4`) : la continuité sur un intervalle et l'image (parties 2 et 5) ; et la décision 4 de son
  relecteur : « Suites définies par f_n(x_n) = 0 : […] elles iront avec le théorème des valeurs
  intermédiaires » (§10 point 6).
- Dérivation et réciproque (`sexp 1.2.11`, `sm 1.2.6`-`1.2.7`) : « g admet une fonction réciproque définie
  sur un intervalle J qu'on déterminera » (§7.3) : J est l'image d'un intervalle (partie 5). La leçon
  n'enseigne pas la réciproque : le mot n'apparaît que dans un renvoi cité (`image-ouvert`, SExp 2022 N,
  7-a). En SM, une ligne marquée « Filière SM » nomme la bijection (`image-sol`, §1.2).

**Le fil : « continue sur un intervalle, f prend toutes les valeurs entre deux de ses valeurs ;
strictement monotone, chacune une seule fois. »** Le randonneur croise forcément sa propre trace
(`sentier-pari`), une fonction qui saute peut éviter 0 (`saut`), Bolzano écrit « au moins une »
(`bolzano`), la stricte monotonie donne « au plus une » (`strict`), et le retour démontre les deux
(`retour-sentier`, `retour-combien`).

### 1.2 Les capacités officielles (mot pour mot)

Sous-domaines : « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (SExp,
`maths-sexp.yaml` l. 43) ; « Deuxième sous-domaine : limite et continuité » (SM, `maths-sm.yaml` l. 43).
Pages : cadre SExp, **p. 2 du PDF** (page imprimée 1, `maths-sexp.yaml` l. 14) ; cadre SM, **p. 2**
(pagination du document = pagination du PDF, `maths-sm.yaml` l. 13).

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.2.2` | 2 (impr. 1) | « Déterminer l'image d'un segment ou d'un intervalle par une fonction continue ou par une fonction continue et strictement monotone. » | `image-dec`, `image-bosse`, `image-ouvert`, `image-sol`, `q3` ; gabarits 3, 5(b) |
| `sexp 1.2.3` | 2 (impr. 1) | « Appliquer le théorème des valeurs intermédiaires pour étudier certaines équations et inéquations ou pour étudier le signe de certaines expressions... » | `entre`, `bolzano`, `tvi-nom`, `rappel`, `auxiliaire`, `signe`, `encadrer`, `retour-sentier`, `bac` à `bac-calc`, `q2` ; gabarits 1, 4, 5(a) |
| `sexp 1.2.4` | 2 (impr. 1) | « Appliquer le théorème des valeurs intermédiaires dans le cas d'une fonction continue et strictement monotone sur un intervalle pour prouver l'unicité de la solution de l'équation f(x) = λ » | `strict`, `unique-tab`, `image-sol`, `retour-combien`, `bac-2` à `bac-2-fin`, `q1` ; gabarits 2, 5 |
| SExp, sans id : continuité sur un intervalle | | prérequis implicite de `sexp 1.2.2`-`1.2.4` et `1.1.4`, qui supposent « une fonction continue » sur un intervalle ; le sujet SExp 2021 N, Ex. 1, 2 ne se traite pas sans elle [DÉDUIT] (comme le plan de la leçon A, `limites-continuite.md` l. 77) | `continue-nom`, `boite`, `bac-calc` (ligne 2) ; gabarit 1 |
| `sm 1.2.2` | 2 | « Etudier la continuité d'une fonction sur un intervalle en utilisant la continuité des fonctions usuelles, les propriétés des opérations sur les fonctions continues et la composée de deux fonctions continues. » | `continue-nom`, `boite`, `bac-calc` (ligne 2) ; gabarit 1 |
| `sm 1.2.3` | 2 | « Déterminer l'image d'un intervalle ou d'un segment par une fonction continue. » | comme `sexp 1.2.2` |
| `sm 1.2.4` | 2 | « Appliquer le théorème des valeurs intermédiaires pour prouver l'existence de solutions de certaines équations ou pour étudier le signe de certaines expressions.... » | comme `sexp 1.2.3` : **l'existence seulement** ; et la ligne « existence » des gabarits 2 et 5 |
| `sm 1.2.5` | 2 | « Utiliser la méthode de la dichotomie. » | `dicho-moitie`, `dicho-curseur`, `dicho-etapes` ; gabarit 6 |
| `sm 1.2.7` (**partiel**) | 2 | « Appliquer le théorème de la fonction réciproque (l'existence, la continuité, les variations et la représentation graphique de la fonction réciproque). » : **seulement l'existence** (f continue et strictement monotone sur I est une bijection de I sur f(I)), c'est-à-dire l'unicité de la solution de f(x) = λ | `strict`, `unique-tab`, `image-sol` (ligne « Filière SM », le mot « bijection »), `bac-2` à `bac-2-fin`, `q1` ; gabarits 2, 5 |
| `sm 1.2.6` (non déclarée) | 2 | « Déterminer la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle. » | aucune étape ; à la leçon qui enseignera la réciproque |

**La continuité sur un intervalle en SExp** n'a pas de capacité propre : elle est enseignée aux quatre
filières (partie 2) et étiquetée, en PC et SVT, comme prérequis implicite [DÉDUIT] (ligne ci-dessus).
**L'unicité en SM** est exigée à chaque session transcrite (§7.3). **Le cadre SM place la réciproque
(`sm 1.2.6`, `1.2.7`) dans ce même sous-domaine** « limite et continuité » (`maths-sm.yaml` l. 43-51,
p. 2), pas dans la dérivation. Le renvoi de la réciproque à la leçon de dérivation n'est que notre
correspondance (`notions_app`, qui n'appartient pas au document, `maths-sm.yaml` l. 3) [DÉDUIT]. Ici :
l'existence (partiel), rien d'autre. La ligne 7 de la file d'Antigravity (« dérivation et étude de
fonctions », maths A3, A4) porte la fiche A3 (réciproque) mais ne nomme pas `sm 1.2.6`-`1.2.7` : à
reporter dans son plan, sinon ce sous-domaine perd deux capacités (§9.3 point 14).

### 1.3 Hors de cette leçon

- **Déjà fait en leçon A** : continuité en un point, calcul des limites, prolongement, encadrement.
- **Leçon de dérivation** : la réciproque (sa détermination, sa continuité, ses variations, sa dérivée) ;
  le signe de f′ et le tableau de variations (ici le tableau est **donné** : `unique-tab`, `bac-2`).
- **Suites** : f(I) ⊂ I et la récurrence ; la comparaison de x_n et x_{n+1} pour une suite implicite.
- **Hors cadre** [DÉDUIT] : la démonstration du théorème (complétude de ℝ) ; le théorème des bornes
  atteintes est **admis** dans sa forme utile (« l'image d'un segment par une fonction continue est un
  segment », `image-bosse`), que les capacités `sexp 1.2.2` et `sm 1.2.3` supposent (§9.3 point 7).
- **Gardé, enrichissement marqué** : aucun.

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 30 (parties 0 à 8, 10) | 30 | 33 |
| Partie 9 (dichotomie) | sautée : « Filière SM. En PC et SVT, ce n'est pas à ton programme. », bouton « Passer à la suite → » (`data-aller="q1"`, précédent : `complexes-moteur.js` l. 305-306). Source de la frontière : `maths-sexp.yaml` l. 133, note de lecture « Ni dichotomie […] : ces capacités sont propres au cadre SM. », et aucune dichotomie dans la liste SExp `1.2.1`-`1.2.24` | idem | faite |
| Capacités | `sexp 1.2.2`-`1.2.4` ; la continuité sur un intervalle comme prérequis implicite [DÉDUIT] | idem | `sm 1.2.2`-`1.2.5`, `1.2.7` (partiel) |
| Calcul | aucune étape ne demande de calculatrice : les décimales sont affichées par la scène ou le texte | idem | sans calculatrice (bible §1) |
| Bac (sujets affichés) | SExp 2020 N (`encadrer`), 2021 N (§7.1), 2022 N (renvoi de `image-ouvert`), 2024 N (§7.2) | idem | idem ; les sujets SM ne donnent que la forme des gabarits 2, 5 (§7.3) |

**Le kit n'a pas de variable de filière** (`PiloteCoquille` affiche la chaîne « SM · PC · SVT » et rien
d'autre) : tout ce qui est propre à SM se marque « Filière SM » dans le texte, comme la partie 9.

---

## 2. L'énigme et son retour

**L'énigme (partie 1 ; origine au §9.2, non affichée).** Un randonneur monte du village au refuge, 12 km
de sentier : il part à 8 h, arrive à 17 h, à son rythme. Le lendemain, il redescend par le même sentier,
de 8 h à 17 h, à un autre rythme.

1. **`sentier-pari`** (pari) : « Un endroit où il passe à la même heure les deux jours… » existe toujours,
   ou seulement s'il marche au même rythme les deux jours, ou par chance ? La révélation pose le second
   jour sur le même graphique : un marcheur qui monte, un autre qui descend, le même jour ; les courbes
   se croisent.
2. **`sentier-curseur`** (manipulation) : l'élève change le rythme du second jour (trois crans) ; le
   croisement bouge, il ne disparaît jamais. Les lectures donnent l'heure seulement (§4).

**Les questions laissées ouvertes : pourquoi forcément ? et combien de fois ?**

**Le retour (partie 7).** `retour-sentier` : d(t) = m(t) − n(t) (distances au village, même heure) ;
d(8) < 0 < d(17) ; d est continue (on ne se téléporte pas) ; le théorème donne un instant où d(t) = 0.
La question se pose sur le graphe de d **sans courbe** (deux points), les deux trajets masqués.
`retour-combien` : « Il n'y en a qu'un… » ; la révélation montre un premier jour avec un demi-tour sans
pause (l'heure du demi-tour est un zéro de m₂′, **calculée par `tvi-outils.js`** ; contrôle à la main
≈ 13 h 55, §9.1) : trois croisements. S'il avance sans cesse les deux jours, m croît et n décroît, donc
d = m − n est strictement croissante : un seul. Phrase forte : « Quel que soit son rythme : un instant
où il est au même endroit les deux jours. »

---

## 3. La chaîne des idées

1. Continuité en un point (rappel) → 2. énigme : deux trajets en sens contraires se croisent toujours →
3. une fonction définie sur [a ; b], négative en a, positive en b, peut ne jamais s'annuler : elle saute →
4. le nom : continue sur un intervalle (d'un seul trait) ; les fonctions usuelles et les opérations →
5. une fonction continue de A à B prend toute valeur entre f(a) et f(b), pas celles d'au-delà →
6. Bolzano, 1817 : « au moins une » racine, et la courbe qui en a trois → 7. le nom : théorème des
valeurs intermédiaires (k entre f(a) et f(b), dans un ordre ou dans l'autre) ; le cas k = 0 →
8. strictement monotone : au plus une, donc exactement une ; une flèche du tableau de variations se lit
« strictement monotone » → 9. l'image d'un segment : dans l'ordre du sens de variation ; sans
monotonie, chercher le minimum et le maximum ; d'un intervalle ouvert : par les limites ; λ dans f(I) et
f strictement monotone : f(x) = λ a une seule solution dans I (SM : f est une bijection de I sur f(I)) →
(pause et rappel) → 10. f(x) = x se ramène à φ(x) = f(x) − x = 0 ; le signe de part et d'autre de α ;
encadrer α entre deux décimales → 11. retour → 12. le bac → 13. (SM) couper en deux, garder la moitié où
le signe change, compter les coupes.

**Une lettre par objet** : f, la fonction générique du théorème ; u, v, w (`boite`) ; q (`image-bosse`) ;
φ = f − x (`auxiliaire`) ; s (`signe`) ; g (`encadrer`) ; d, m, n (le sentier) ; h (le bac 2021, posée par
la copie) ; p (partie 9). **k est réservé à la valeur visée** du théorème.

### 3.1 La figure-clé : de A à B, d'un trait ou non (scène `courbe`)

Un repère, A(0 ; −2) sous l'axe, B(4 ; 3) au-dessus, et ce qui les relie. Puis la même figure porte
l'image d'un intervalle (un segment épais sur l'axe des ordonnées) et la dichotomie (une bande verticale
qui se resserre).

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `saut` | au `reveal`, deux morceaux : cercle vide en (2 ; −1,5), point plein en (2 ; 2,5) ; f ne s'annule pas |
| 2 | `continue-nom` | les deux morceaux s'effacent ; une courbe d'un seul trait de A à B |
| 3 | `entre` | au `reveal`, la courbe, la droite y = −1 et le point (c ; −1) |
| 4 | `bolzano` | au `reveal`, la cubique qui coupe l'axe trois fois, ses trois points |
| 5 | `tvi-nom` | les étiquettes f(a), f(b), k |
| 6 | `strict` | au `reveal`, la cubique s'efface ; la courbe strictement croissante, un croisement |
| 7 | `unique-tab` | au `reveal`, une courbe décroissante qui coupe y = 1 une fois |
| 8 | `image-dec` | au `reveal`, le segment épais [−1 ; 5] sur l'axe des ordonnées |
| 9 | `image-bosse` | au `reveal`, la parabole, le point (0 ; 0), le segment [0 ; 9] |
| 10 | `image-ouvert` | au `reveal`, la courbe, y = 2 en pointillés, le segment ouvert en 2 |
| 11 | `image-sol` | la courbe s'efface, le segment ]−∞ ; 2[ reste, la droite y = 0 paraît ; au `reveal`, la courbe revient et le point (0,5 ; 0) |
| 12 | `signe` | au `reveal`, la courbe décroissante par (α ; 0), « + » à gauche, « − » à droite |
| 13 | `encadrer` | au `reveal`, la courbe de g et la bande [0,6 ; 0,7] |
| 14 | `dicho-moitie` | au `reveal`, la courbe de p et la bande [0,5 ; 1] |
| 15 | `dicho-curseur` | la bande se resserre à chaque cran, la fenêtre suit |

**Hors figure** : `boite` (jeu `boite`, une bande sur [0 ; 2]) s'intercale entre `continue-nom` et
`entre`, et `auxiliaire` (jeu `fx`) entre `rappel` et `signe`. Ce sont des exercices sur un autre jeu, pas
des pas de la figure ; `entre` repart de A et B sans courbe (§10 point 14).

**Ses paris** : `saut` (des signes contraires suffisent-ils ?), `bolzano` (exactement une ? au moins
une ? au milieu ?). Les deux autres paris sont sur la figure de l'énigme (`sentier-pari`,
`retour-combien`).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Des signes contraires | Signes | 3 |
| 3 | Le théorème | Théorème | 3 |
| 4 | Combien de solutions ? | Combien | 2 |
| 5 | L'image d'un intervalle | Image | 5 (dont le rappel) |
| 6 | Situer la solution | Situer | 3 |
| 7 | Retour à l'énigme | Retour | 2 |
| 8 | Au bac | Au bac | 5 |
| 9 | SM : la dichotomie | Dichotomie | 3 |
| 10 | Bilan | Bilan | 4 |

**33 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D `deriv` ;
M manipulation. **Le rappel est la 16ᵉ étape sur 33 (48 %)**, précédé de la pause ; en PC et SVT, 16ᵉ
sur 30 (53 %). A7 : les étapes sans action (`continue-nom`, `tvi-nom`, `fin`) ne sont jamais deux de
suite. **Titres** : aucun titre de partie ni de scène ne dit « une seule », « au moins », « monotone »
avant `bolzano` et `strict` ; le titre de page est « Le théorème des valeurs intermédiaires » (§10 point 10).

### 3.3 Conventions et notations

- Intervalles avec **point-virgule** dans toute la leçon (`[0 ; 4]`, `]0 ; +∞[`, `[0,6 ; 0,7]`), parce
  que des bornes sont décimales ; **la partie 8 écrit la virgule** du sujet (`[-1, 0]`, `]-1, 0[`), dans
  l'énoncé comme dans les options, et `bac` le dit une fois : « [a ; b] et [a, b] désignent le même
  intervalle ; le sujet écrit la virgule. » Avec −∞ : `\left]-\infty ; 2\right[` ou `]{-\infty} ; 2[`
  (§10 point 11).
- « continue sur [a ; b] », « strictement croissante », « l'image de [a ; b], notée f([a ; b]) » ; la
  solution s'appelle α (les sujets écrivent α, a, x_n).
- Le théorème est nommé en entier dans le texte ; « TVI » n'apparaît que dans les copies du bac, entre
  parenthèses la première fois.
- Virgule décimale ; heures « 13 h 22 » ; distances en km.
- Couleurs : aucun texte n'en nomme une.
- **390 px** : le tableau de variations (`unique-tab` : deux rangées ; `bac-2` : trois rangées, x, f′(x),
  f(x)) est un `\begin{array}` KaTeX ; les options longues du bac tiennent sur deux lignes ; à regarder
  sur les captures.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `limites-scenes-a.js` (`savoir`) | **copiée** | test « au point 1 ? » sur une fonction à deux formules ; trois lignes de rappel |
| `courbe` | `limites-scenes-a.js` (`lim`) | **adaptée** (§10 point 2) | liste fermée `f` (§9.1 : `sentier`, `dif`, `saut`, `lisse`, `cub`, `mono`, `tab`, `dec`, `parab`, `ouv`, `fx`, `sgn`, `g3`, `p3`, `boite`, `bac21e`, `bac24`), chacune avec sa fenêtre calculée. Gardés de `lim` : courbes (trois emplacements), points avec pointillés, cercle vide et point plein, droite horizontale (`asy`, ici y = k), lectures, curseur, paramètre de forme (`a` de `s1`, ici `r` pour le rythme et `dt` pour le demi-tour). Adaptés : `bande` (l'aplat entre deux courbes devient une bande verticale x ∈ [a ; b]) ; `ecart` (le segment vertical devient le segment de l'image sur l'axe des ordonnées, `seg`, avec bout ouvert) ; deux points sur deux courbes à la même heure ; le croisement de deux courbes (`croise`, abscisse calculée par dichotomie dans les outils) ; `sg`, deux étiquettes « + » et « − » sur l'axe ; `rv`, deux lignes de texte révélées l'une après l'autre (mécanisme de `quiz`) ; `n`, l'étape de dichotomie, qui pilote la bande et la fenêtre (comme `dz` de `course`) |
| `quiz` | `limites-scenes-c.js` | **copiée** | les trois copies du bilan |
| `end` | `limites-scenes-c.js` | **copiée** | six lignes (§4, `fin`) |
| `table` | `suites-scenes-b.js` | repli seulement | si les lectures de `dicho-curseur` ne tiennent pas à 390 px : trois colonnes (étape, intervalle, signe de p(m)) |

**Le tableau de variations n'est pas une scène** : un `tex` dans le panneau (§10 point 2).

---

## 4. Les étapes, question par question (avant / après)

Même lecture que la leçon A : **avant** (partie, scène : titre / sous-titre, valeurs, ce que la figure
dessine, ce que l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du
§6). **Trois options de même forme** : même tournure, et une raison pour toutes ou pour aucune ; la
bonne n'est jamais la seule nuancée ni la seule justifiée. **Aucune bonne réponse n'est affichée avant sa
question**, ni aucun leurre réfuté par l'écran avant la question. Leurres qui reprennent une donnée
affichée, parce que c'est l'erreur affrontée : `image-bosse` ([4 ; 9]), `encadrer`
(−0,184 < α < 0,043), `dicho-moitie` (α ≈ 0,5), `dicho-etapes` (7) (§10 point 12).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (leçon A, `1.2.1`) · `ctl:'saut'` | « Ce qu'il faut savoir » / « la continuité en un point » ; au centre, sur deux rangées, f(x) = x² + 1 si x < 1 ; f(x) = 3x − 1 si x ≥ 1, et « au point 1 ? » ; trois lignes cachées. | lignes : « continue en a : lim_{x→a} f(x) = f(a) » ; « en un point de jonction : les deux limites latérales et f(a) » ; « polynômes, quotients de polynômes, √ : continus là où ils sont définis (admis) ». `apres.tex` : lim_{1⁻} f = 2 ; f(1) = lim_{1⁺} f = 2 | ✓ continue au point 1 : à gauche, à droite et en 1, on trouve 2 · ✗ pas continue au point 1 : la formule change en 1 (I-dc) · ✗ continue à droite seulement : 3x − 1 commence en 1 (I-lat) |

### Partie 1 · L'énigme (scène `courbe`, jeu `sentier`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `sentier-pari` · P | « L'énigme » ; « Le sentier » / « Deux jours, un sentier » ; axes t (h) de 8 à 17, distance au village (km) de 0 à 12 ; **la courbe du premier jour seule**. Texte : le randonneur, 12 km, de 8 h à 17 h ; le lendemain, retour par le même sentier, de 8 h à 17 h, à un autre rythme. | la courbe du second jour (r = 2) sur le même repère, puis le croisement, lecture « 13 h 22 » (l'heure seule) ; texte : « Pose les deux jours sur un même graphique : un marcheur monte, un autre descend, le même jour. » | « Un endroit où il passe à la même heure les deux jours… » « existe, quel que soit son rythme » · « existe seulement s'il marche au même rythme les deux jours » (+1) · « n'existe que par chance » (+1). Leurre principal +1 |
| 3 `sentier-curseur` · M · `ctl:'r'` | même scène, deux courbes ; curseur « rythme du second jour » à trois crans : lent puis rapide (r = 2), très lent puis très rapide (r = 4), rapide puis lent (r = 0,5) ; `need` : les trois crans vus, ou « Montre-moi » après deux essais ou 20 s. | à chaque cran, la courbe du second jour change, le croisement suit : 13 h 22 ; 14 h 13 ; 11 h 40 (l'heure seule : la distance du croisement n'est lue qu'au retour). `fort` : « Quel que soit son rythme, les deux courbes se croisent. » Texte : les deux questions ouvertes du §2. | (manipulation) |

### Partie 2 · Des signes contraires (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `saut` · P · figure-clé | entièrement rédigée au §5.1 | | |
| 5 `continue-nom` · sans action | la figure du `reveal` de `saut`. Texte : f est [[continue-intervalle\|continue sur un intervalle]] I quand elle est continue en chaque point de I ; sa courbe se trace alors sans lever le crayon (une image, pas la définition). | `seq` : les deux morceaux s'effacent ; une courbe d'un seul trait de A à B (`lisse`) ; étiquette « d'un seul trait ». `fort` : « Continue sur un intervalle : une courbe d'un seul trait. » | |
| 6 `boite` · Q (SM : `sm 1.2.2` ; PC, SVT : prérequis implicite de `sexp 1.2.2`-`1.2.4`, `1.1.4` [DÉDUIT], cf. SExp 2021 N, Ex. 1, 2) · jeu `boite` | « Trois fonctions » / « sur [0 ; 2] » ; la bande x ∈ [0 ; 2], **aucune courbe**. Texte (le catalogue admis, déplacé ici depuis `continue-nom`) : admis, les polynômes ; les quotients de polynômes et √ là où ils sont définis ; les sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues. | v tracée sur [0 ; 2] ; `apres` : « u n'est pas définie en 1, et 1 est dans [0 ; 2]. w saute en 1 : à gauche, w tend vers 2 ; w(1) = 1. » | « Laquelle est continue sur [0 ; 2] ? » ✗ u(x) = (x + 1)/(x − 1) (+8) · ✓ v(x) = (x + 1)/(x − 3) · ✗ w(x) = 2 si x < 1 ; w(x) = x si x ≥ 1 (+9). Indices : (u) « Où le dénominateur de u s'annule-t-il ? Ce point est-il dans [0 ; 2] ? » ; (w) « Compare la limite de w à gauche de 1 et w(1). » |

### Partie 3 · Le théorème (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `entre` · Q (`sexp 1.2.3`, `sm 1.2.4`) · jeu `lisse` | « Le théorème » ; « D'un seul trait » / « f continue sur [0 ; 4] » ; A(0 ; −2), B(4 ; 3), **aucune courbe** (la scène de `boite` a remplacé celle de `continue-nom`). Texte : f est continue sur [0 ; 4], f(0) = −2, f(4) = 3 ; on ne connaît pas sa formule. | une courbe de A à B, la droite y = −1, le point (c ; −1), c ≈ 1,37 ; `apres` : « Toute valeur entre −2 et 3 est prise : pour aller de la hauteur de A à celle de B, le trait traverse chaque hauteur intermédiaire. 3,5 ou −3 peuvent être prises, rien ne l'impose. » (sans « au moins une » : c'est la réponse de `bolzano`) | « Quelle valeur f prend-elle forcément sur [0 ; 4] ? » ✓ −1 · ✗ 3,5 (+4) · ✗ −3 (I-k). Indices : (3,5) « 3,5 est entre 0 et 4, deux abscisses. Le trait monte de quelle hauteur à quelle hauteur ? » ; (−3) « Une courbe de A à B doit-elle descendre sous −2 ? » |
| 8 `bolzano` · P · histoire · tag `1817` | entièrement rédigée au §5.2 | | |
| 9 `tvi-nom` · sans action | la cubique et ses trois points. Texte : c'est le [[tvi\|théorème des valeurs intermédiaires]]. tex : f continue sur [a ; b] et k entre f(a) et f(b), **dans un ordre ou dans l'autre** ⇒ il existe au moins un c ∈ [a ; b] tel que f(c) = k. Le cas k = 0 : si f(a) × f(b) < 0, f(x) = 0 a au moins une solution dans ]a ; b[ (ni a ni b, puisque f(a) ≠ 0 et f(b) ≠ 0). | étiquettes f(a), f(b), k ; `fort` : « Continue sur [a ; b] : toute valeur entre f(a) et f(b) est prise au moins une fois. » | |

### Partie 4 · Combien de solutions ? (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `strict` · Q (`sexp 1.2.4` ; `sm 1.2.7` partiel) · jeu `mono` | « Combien de solutions ? » ; « Strictement croissante » / « f continue sur [0 ; 4] » ; A, B, la cubique de `bolzano` en trait discret. Texte : f est continue et strictement croissante sur [0 ; 4] : si x₁ < x₂, f(x₁) < f(x₂). f(0) = −2, f(4) = 3. | la cubique s'efface ; la courbe strictement croissante, un seul croisement ; `apres.tex` : x₁ < x₂ ⇒ f(x₁) < f(x₂) : f(x₁) et f(x₂) ne valent pas 0 toutes les deux ; `apres` : « Dans un tableau de variations, une flèche se lit : f est strictement monotone sur cet intervalle. » (§9.3 point 15) `fort` : « Le théorème donne au moins une solution ; la stricte monotonie, au plus une. » | « Sur [0 ; 4], f(x) = 0 a… » ✓ exactement une solution · ✗ au moins une, peut-être trois (+2) · ✗ peut-être une infinité, sur un palier (+3). Indices : (+2) « Pour couper l'axe trois fois, la courbe devrait redescendre. Le peut-elle ? » ; (+3) « Sur un palier, f(x₁) = f(x₂) avec x₁ < x₂. Est-ce permis ici ? » |
| 11 `unique-tab` · Q (`sexp 1.2.4` ; `sm 1.2.7` partiel) · jeu `tab` | « Un tableau de variations » / « f continue sur [0 ; 3] » ; points (0 ; 4) et (3 ; −2), droite y = 1 en pointillés, **aucune courbe**. Panneau : le tableau (x : 0, 3 ; f(x) : 4 ↘ −2). | une courbe décroissante qui coupe y = 1 une fois ; `apres` : « 1 est entre −2 et 4 ; f est continue et strictement décroissante sur [0 ; 3] : une solution, et une seule. » | « Dans [0 ; 3], l'équation f(x) = 1 admet… » ✓ une seule solution : f décroît strictement, et −2 < 1 < 4 · ✗ au moins une solution : le tableau ne dit pas combien de fois (+20) · ✗ aucune solution : 1 n'est pas une valeur écrite dans le tableau (I-int). Longueurs ≈ 57 / 61 / 64 (A5). Indices : (+20) « Que dit une flèche du tableau sur le sens de variation de f ? » ; (I-int) « Le théorème demande-t-il que k soit écrit dans le tableau, ou seulement entre deux valeurs ? » |

### Partie 5 · L'image d'un intervalle (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `image-dec` · Q (`sexp 1.2.2`, `sm 1.2.3`) · jeu `dec` | « L'image d'un intervalle » ; « Strictement décroissante » / « f continue sur [1 ; 4] » ; points (1 ; 5), (4 ; −1), aucune courbe. Texte : l'ensemble des valeurs f(x) pour x dans [1 ; 4] est l'[[image\|image]] de [1 ; 4], notée f([1 ; 4]). f est continue et strictement décroissante, f(1) = 5, f(4) = −1. | la courbe, puis le segment épais de −1 à 5 sur l'axe des ordonnées ; `apres.tex` : croissante : f([a ; b]) = [f(a) ; f(b)] ; décroissante : f([a ; b]) = [f(b) ; f(a)] | « f([1 ; 4]) = ? » ✓ [−1 ; 5] · ✗ [5 ; −1] (I-ord) · ✗ ]−1 ; 5[ (+7). Indices : (I-ord) « Dans [u ; v], u est le plus petit. Lequel de 5 et −1 l'est ? » ; (+7) « f(1) = 5 : la valeur 5 est-elle prise ? » |
| 13 `image-bosse` · Q (`sexp 1.2.2`, `sm 1.2.3`) · jeu `parab` | « q(x) = x² » / « sur [−3 ; 2] » ; bande x ∈ [−3 ; 2], points (−3 ; 9) et (2 ; 4), **aucune courbe**. Texte : q est continue sur [−3 ; 2] ; q(−3) = 9, q(2) = 4. | la parabole, le point (0 ; 0), le segment [0 ; 9] ; `apres` : « q décroît sur [−3 ; 0], puis croît sur [0 ; 2] : le minimum est q(0) = 0. L'image d'un segment par une fonction continue est un segment [m ; M] (admis) : sans monotonie, on cherche m et M. » | « q([−3 ; 2]) = ? » ✓ [0 ; 9] · ✗ [4 ; 9] (I-ext) · ✗ [0 ; 4] (+21). Indices : (I-ext) « Que vaut q(0) ? 0 est-il dans [−3 ; 2] ? » ; (+21) « q(−3) = 9 : la valeur 9 est-elle prise ? » |
| 14 `image-ouvert` · Q (`sexp 1.2.2`, `sm 1.2.3`) · jeu `ouv` | « Un intervalle ouvert » / « f(x) = 2 − 1/x sur ]0 ; +∞[ » ; axes, aucune courbe. Texte : f est continue et strictement croissante sur ]0 ; +∞[ ; lim_{x→0⁺} f(x) = −∞ et lim_{x→+∞} f(x) = 2 (leçon « Les limites »). | la courbe, y = 2 en pointillés, le segment sur l'axe des ordonnées ouvert en 2 (cercle vide), prolongé vers le bas ; `apres` : « Aux bornes ouvertes, les limites ; elles ne sont pas atteintes. » ; `html` (renvoi, §7.3) : « Tu le reverras avec la fonction réciproque. Bac 2022, sciences expérimentales, problème, 7-a : “Montrer que la fonction $f$ admet une fonction réciproque $f^{-1}$ définie sur $\mathbb{R}$” : ℝ y est l'image de ℝ par f, trouvée par les limites. » | « f(]0 ; +∞[) = ? » ✓ ]−∞ ; 2[ · ✗ ]−∞ ; 2] (+6) · ✗ ]0 ; 2[ (+4). Indices : (+6) « 2 est une limite en +∞. Existe-t-il x tel que 2 − 1/x = 2 ? » ; (+4) « 0 est une borne de l'intervalle de départ, pas une valeur de f. Que devient f(x) quand x → 0⁺ ? » |
| 15 `image-sol` · Q (`sexp 1.2.2`, `1.2.4` ; `sm 1.2.3`, `1.2.7` partiel) · jeu `ouv` | « Une équation » / « f(x) = 0 sur ]0 ; +∞[ » ; **la courbe s'efface** ; restent le segment ]−∞ ; 2[ sur l'axe des ordonnées et la droite y = 0 en pointillés. Texte : f est continue et strictement croissante sur ]0 ; +∞[, et f(]0 ; +∞[) = ]−∞ ; 2[. | la courbe revient, le point (0,5 ; 0) ; `apres` : « λ est dans f(I), f est continue et strictement monotone sur I : f(x) = λ a une seule solution dans I. Ici, 2 − 1/x = 0 se résout (x = 0,5) ; au bac, l'équation ne se résout pas, et ce geste suffit. » Ligne marquée « Filière SM » : « on dit aussi que f est une [[bijection\|bijection]] de ]0 ; +∞[ sur ]−∞ ; 2[ : chaque valeur de l'image est prise une fois, et une seule. » `fort` : « λ dans f(I), f strictement monotone : une solution, et une seule. » | « Dans ]0 ; +∞[, l'équation f(x) = 0 a… » ✓ une seule solution : 0 est dans ]−∞ ; 2[, et f est strictement croissante · ✗ au moins une solution : 0 est dans ]−∞ ; 2[, sans savoir combien (+20) · ✗ rien de sûr : sans segment [a ; b], le théorème ne s'applique pas (+23). Indices : (+20) « Que t'apprend “strictement croissante” sur le nombre de solutions ? » ; (+23) « Que dit l'image f(]0 ; +∞[) sur les valeurs que prend f ? » |
| 16 `rappel` · V (pause, A8) · jeu `sentier` | texte : « mi-parcours : c'est le bon moment pour une pause, puis un rappel ». Le sentier, sans lecture. La question porte sur la partie 3, pas sur l'écran. | `apres` : « k doit être entre f(a) et f(b), dans un ordre ou dans l'autre. Le théorème ne dit pas combien de solutions. » | « f est continue sur [−1 ; 2], f(−1) = 3 et f(2) = −4. Pour f(x) = 0 sur [−1 ; 2], le théorème garantit… » ✓ au moins une solution : 0 est entre 3 et −4 · ✗ exactement une solution : 0 est entre 3 et −4 (B-2) · ✗ rien : il faudrait f(−1) < f(2) (+5) |

### Partie 6 · Situer la solution (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `auxiliaire` · Q (`sexp 1.2.3`, `sm 1.2.4`) · jeu `fx` | « Situer la solution » ; « f(x) = x » / « f continue sur [0 ; 1] » ; points (0 ; 0,5) et (1 ; 0,2), **ni courbe ni droite y = x**. Texte : f est continue sur [0 ; 1], f(0) = 0,5, f(1) = 0,2. On veut montrer que l'équation f(x) = x a une solution dans [0 ; 1]. | la courbe de f, la droite y = x, leur croisement (α ; α) ; `apres.tex` : φ(x) = f(x) − x ; φ(0) = 0,5 > 0 ; φ(1) = −0,8 < 0 ; φ(α) = 0, donc f(α) = α. **Aucune citation SM** (§9.3 point 6). | « On applique le théorème… » ✓ à φ = f − x : φ(0) = 0,5 et φ(1) = −0,8 · ✗ à φ = f − x : φ(0) = 0,5 et φ(1) = 0,2 (+22) · ✗ à f, avec k = x : f(0) = 0,5 et f(1) = 0,2 (+10). Indices : (+22) « φ(1) = f(1) − 1. Que vaut-il ? » ; (+10) « Dans le théorème, k est un nombre fixé. Ici, x change : ramène tout d'un côté. » |
| 18 `signe` · Q (`sexp 1.2.3`, `sm 1.2.4`) · jeu `sgn` | « Le signe » / « s continue sur ℝ » ; le point (α ; 0) étiqueté α, **aucune courbe**. Texte : s est continue et strictement décroissante sur ℝ, et s(α) = 0. | la courbe, puis « + » à gauche de α, « − » à droite ; `apres.tex` : tableau de signe ; `html` : « s(x) > 0 équivaut à x < α : une inéquation résolue sans connaître α. » | « Pour x < α, s(x) est… » ✓ strictement positif · ✗ strictement négatif (+12) · ✗ de signe inconnu sans la formule (I-int). Indices : (+12) « Quand x augmente, s augmente-t-elle ou diminue-t-elle ? » ; (I-int) « Que dit “strictement décroissante” quand on compare x et α ? » |
| 19 `encadrer` · Q (`sexp 1.2.3`, `1.2.4` ; `sm 1.2.4`) · jeu `g3` | « Encadrer α » / « g(x) = x³ + x − 1 » ; fenêtre x ∈ [0 ; 1] ; points (0 ; −1), (0,6 ; −0,184), (0,7 ; 0,043), (1 ; 1), **aucune courbe**. Texte : g est continue et strictement croissante sur [0 ; 1], g(0) = −1, g(1) = 1 : g(x) = 0 a une solution unique α dans ]0 ; 1[. Et g(0,6) = −0,184, g(0,7) = 0,043. | la courbe, la bande [0,6 ; 0,7], α marqué ; `apres` : « g(0,6) < 0 < g(0,7), g continue et strictement croissante : 0,6 < α < 0,7. » ; `html` : SExp 2020 N, problème, 6, cité (§7.3) | « Donc… » ✓ 0,6 < α < 0,7 · ✗ −0,184 < α < 0,043 (+4) · ✗ 0 < α < 0,6 (I-moit). Indices : (+4) « −0,184 et 0,043 sont des valeurs de g. α est une abscisse : entre quelles abscisses g change-t-elle de signe ? » ; (I-moit) « g(0) et g(0,6) sont tous deux négatifs. Où le signe change-t-il ? » |

### Partie 7 · Retour à l'énigme (scène `courbe`, jeux `dif`, `sentier`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `retour-sentier` · D puis Q | entièrement rédigée au §5.3 | | |
| 21 `retour-combien` · P | les deux courbes (r = 2), le croisement de 13 h 22. Texte : « Un instant existe. Il n'y en a qu'un… » | `seq` : `dt` 0 → 1, la courbe du premier jour prend un demi-tour sans pause (il redescend chercher un objet oublié, puis remonte ; l'heure du demi-tour est calculée par `tvi-outils.js`, aucune heure écrite à la main) ; trois croisements marqués. `apres` : « Un demi-tour, sans aucune pause : trois instants. S'il avance sans cesse les deux jours, m croît et n décroît, donc d = m − n est strictement croissante : un seul instant. Le théorème donne au moins un ; la stricte monotonie, au plus un. » | « Il n'y en a qu'un… » « toujours, quoi qu'il fasse en route » (B-2) · « s'il avance sans cesse les deux jours » · « s'il ne fait aucune pause en route » (+3). Leurre principal B-2. Retours : (B-2) « Regarde : un demi-tour suffit à en faire trois. » ; (+3) « Le demi-tour se fait sans pause, et donne trois instants : ce qui compte, c'est d'avancer sans cesse. » |

### Partie 8 · Au bac (§7 ; scène `courbe`, jeux `bac21e`, `bac24` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `bac` · Q (`sexp 1.2.3`, `sm 1.2.4`) | « Au bac » ; scène : titre « Bac 2021, session normale », sous-titre « Exercice 1, question 2 », axes sans courbe ; panneau : la question citée (§7.1), l'encadré « admis ici », et la phrase « [a ; b] et [a, b] désignent le même intervalle ; le sujet écrit la virgule. » | `apres` : « On ramène l'équation à h(x) = 0, puis on vérifie les hypothèses du théorème. » | « Premier geste ? » ✓ poser h(x) = e^{2x} + eˣ + 4x, et dire que h est continue sur [−1, 0] · ✗ poser t = eˣ, puis résoudre en t l'équation t² + t + 4x = 0 (+13) · ✗ calculer h(−1) et h(0) : des signes contraires suffisent (B-c). Longueurs ≈ 66 / 58 / 56 (A5 : 1,3 × 57 ≈ 74). Indices : (+13) « La question demande une solution, pas sa valeur. Et 4x ne s'écrit pas avec t. » ; (B-c) « Des signes contraires suffisent-ils ? Repense à la fonction qui saute. » |
| 23 `bac-calc` · D commenté, une ligne choisie (ligne 2 : SM `sm 1.2.2` ; PC, SVT prérequis implicite [DÉDUIT]) | les lignes 1 et 2 du §7.1 ; barème 0,5 cité | lignes 4 et 5 ; la courbe de h, son croisement vers −0,32 (sans valeur affichée) | « La ligne suivante ? » (ligne 3) ✓ h(−1) = e^{−2} + e^{−1} − 4 < 0 · ✗ h(−1) = e^{−2} + e^{−1} + 4 > 0 (S-1) · ✗ h(−1) = e² + e − 4 > 0 (+18). Indices : (S-1) « 4x en x = −1 vaut combien ? » ; (+18) « e^{2x} en x = −1, c'est e à quelle puissance ? » |
| 24 `bac-2` · Q (`sexp 1.2.4` ; `sm 1.2.4`, `1.2.7` partiel) | titre « Bac 2024, session normale », sous-titre « Problème, partie II, question 3-c » ; panneau : la définition de f et 3-c cités, le tableau de 3-b (supposé traité, trois rangées : x, f′(x), f(x)), l'encadré (§7.2) ; la ligne 1 écrite ; **f non tracée**. | `apres` : la ligne 3, f(0) = 1 − ln 1 = 1 > 0 | « La ligne de f(−1) ? » ✓ f(−1) = −ln(1 + e^{−1}) < 0, car 1 + e^{−1} > 1 · ✗ f(−1) = −ln(e^{−1} − 1) : f n'est pas définie en −1 (S-1) · ✗ f(−1) = −ln(1 + e^{−1}) > 0, car 1 + e^{−1} > 0 (+19). Les deux leurres concluent faux (B3) |
| 25 `bac-2-mono` · Q | les trois premières lignes écrites ; le tableau de 3-b reste au panneau. | `apres` : « 3-b : f′(x) > 0 sur ]−∞, 1[ et f′(1) = 0 ; f est strictement croissante sur ]−∞, 1], et [−1, 0] ⊂ ]−∞, 1]. » | « La ligne de la monotonie ? » ✓ f est strictement croissante sur ]−∞, 1] (3-b), donc sur [−1, 0] · ✗ f est strictement croissante sur ℝ, donc sur [−1, 0] (+15) · ✗ f′ ne s'annule pas sur ℝ, donc f est strictement croissante sur [−1, 0] (+14). Les trois options ont la même conclusion ; les deux leurres ont une prémisse fausse (B3). Indices : (+15) « Relis le tableau de 3-b : que fait f après 1 ? » ; (+14) « Que vaut f′(1) dans le tableau ? Et 1 est-il dans [−1, 0] ? » |
| 26 `bac-2-fin` · Q | les quatre lignes écrites. | f tracée sur [−1, 0], croisement α marqué (sans valeur) ; barème 0,75 cité | « La conclusion ? » ✓ f(−1) ≠ 0 et f(0) ≠ 0 : la solution unique α est dans ]−1, 0[ · ✗ f(x) = 0 a une solution unique α dans [−1, 0] (+16) · ✗ la solution unique est α = −1/2, le milieu de ]−1, 0[ (I-mil). Indices : (+16) « La question demande ]−1, 0[. Que disent les lignes 2 et 3 de f(−1) et de f(0) ? » ; (I-mil) « Le théorème dit-il où se trouve α dans l'intervalle ? ». Retour (+16) : « Ta conclusion vaut pour [−1, 0] ; la question demande ]−1, 0[. Ajoute : f(−1) ≠ 0 et f(0) ≠ 0, donc α n'est pas une borne. » (B3 : §7.2) |

### Partie 9 · SM : la dichotomie (scène `courbe`, jeu `p3`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 27 `dicho-moitie` · Q (`sm 1.2.5`) | « SM : la dichotomie » ; « Couper en deux » / « p(x) = x³ + 2x − 2 sur [0 ; 1] » ; points (0 ; −2), (1 ; 1), (0,5 ; −0,875), **aucune courbe** (une fonction neuve : α n'a encore été encadré nulle part). Texte : « Filière SM. En PC et SVT, ce n'est pas à ton programme. » ; bouton « Passer à la suite → » ; « p est continue et strictement croissante sur [0 ; 1], p(0) < 0 < p(1). Pour approcher α, coupe [0 ; 1] en deux : p(0,5) = −0,875. » | la courbe de p, la bande [0,5 ; 1] ; `apres` : « On garde la moitié où le signe change, et l'on recommence : c'est la méthode de [[dichotomie\|dichotomie]]. » | « Que faire ? » ✓ on garde [0,5 ; 1] · ✗ on garde [0 ; 0,5] (I-moit) · ✗ on s'arrête : α ≈ 0,5 (I-mil). Indices : (I-moit) « p(0) et p(0,5) sont négatifs tous les deux. Où le signe change-t-il ? » ; (I-mil) « 0,5 est le milieu, pas α : p(0,5) ≠ 0. » |
| 28 `dicho-curseur` · M · `ctl:'n'` | la bande [0,5 ; 1] ; curseur « étape n » de 1 à 7 ; `need` : n = 7 atteint, ou « Montre-moi ». Texte : « Pousse jusqu'à une largeur inférieure à 0,01. » | à chaque cran : le milieu, le signe de p(m), la moitié gardée, la fenêtre resserrée ; lectures « [a ; b] » et « largeur 1/2ⁿ = … » (§9.1). À n = 7 : 0,7656 < α < 0,7734, largeur 0,0078. `fort` : « Chaque coupe divise la largeur par 2. » | (manipulation) |
| 29 `dicho-etapes` · Q (`sm 1.2.5`) | la scène à n = 7. Texte : « Sur [5 ; 7], combien de coupes faut-il pour une largeur au plus égale à 0,01 ? » | `apres.tex` : 2/2⁷ ≈ 0,0156 > 0,01 ; 2/2⁸ ≈ 0,0078 ≤ 0,01 ; `html` : « Une décimale de plus demande trois ou quatre coupes : 2³ = 8 < 10 < 16 = 2⁴. » | ✓ 8 · ✗ 7 (I-prec) · ✗ 2 (+17). Indices : (7) « La largeur de départ est 7 − 5 = 2, pas 1. » ; (2) « Une coupe divise la largeur par 2, pas par 10. » |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 30 `q1` · V · copie fautive | « Une copie : “f est continue sur [0 ; 2], f(0) = −1 et f(2) = 3, donc f(x) = 0 a une solution unique dans ]0 ; 2[.” Son erreur ? » | | ✓ l'unicité demande que f soit strictement monotone sur [0 ; 2] · ✗ aucune : des signes contraires donnent une solution unique (B-2) · ✗ il faut aussi f(1), pour savoir où est la solution (I-int) |
| 31 `q2` · V · copie fautive | « Une copie : “f(x) = x³ − 3x + 1 ; f(0) = 1 > 0 et f(1) = −1 < 0, donc, d'après le théorème des valeurs intermédiaires (TVI), f(x) = 0 a une solution dans ]0 ; 1[.” Son erreur ? » | `apres` : « La conclusion est juste, mais la copie ne dit pas pourquoi le théorème s'applique : “f est continue sur [0 ; 1] (polynôme)”. La fonction qui saute de `saut` avait les mêmes signes. » | ✓ elle n'écrit pas que f est continue sur [0 ; 1] : sans cela, le théorème ne s'applique pas · ✗ aucune : des signes contraires aux bornes suffisent (B-c) · ✗ elle doit donner la solution, pas seulement dire qu'elle existe (+13) |
| 32 `q3` · V · copie fautive | « Une copie : “f est continue et strictement décroissante sur [2 ; 5], f(2) = 7 et f(5) = 1, donc f([2 ; 5]) = [7 ; 1].” Son erreur ? » | | ✓ f décroît : f([2 ; 5]) = [1 ; 7] · ✗ aucune : on écrit f(2), puis f(5) (I-ord) · ✗ il faut ]1 ; 7[ : les bornes ne sont pas prises (+7) |
| 33 `fin` · `end` | six lignes : continue sur un intervalle : d'un seul trait ; toute valeur entre f(a) et f(b) est prise au moins une fois ; strictement monotone : une seule fois ; l'image : [f(a) ; f(b)] ou [f(b) ; f(a)] selon le sens, sinon le minimum et le maximum, et aux bornes ouvertes les limites ; f(x) = x : étudier f(x) − x ; (SM) la dichotomie garde la moitié où le signe change. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `saut` · pari de prédiction, figure-clé (étape 4)

- **Partie** : Des signes contraires. **Scène** `courbe`, `set: { f: 'saut', cb: 0, pA: 1, pB: 1 }`. Titre
  « Une fonction sur [0 ; 4] » ; sous-titre « f(0) = −2 ; f(4) = 3 ». Repère x ∈ [−0,5 ; 4,5],
  y ∈ [−3 ; 4], gradué ; les points pleins A(0 ; −2) et B(4 ; 3) ; aucune courbe. Avant : la fin de
  `sentier-curseur` (les courbes qui se croisent, les deux questions ouvertes).
- **Texte** : « f est définie sur tout l'intervalle [0 ; 4]. En 0, elle est négative ; en 4, positive. »
  Pas un mot sur la continuité : c'est ce qui manque, la révélation le montre.
- **Question** (`BET`) : « Entre 0 et 4, f s'annule… » Trois options de même forme (une fréquence, puis
  pour quelles f) :
  1. « au moins une fois, quelle que soit f » · fb : « Ce serait vrai si la courbe se traçait sans lever
     le crayon. Rien ne l'impose ici : regarde. »
  2. « une seule fois, quelle que soit f » · fb : « Ici, f peut ne jamais s'annuler : regarde. Le nombre
     de solutions viendra plus loin. » (ne dit pas « plusieurs » : réponse de `bolzano`)
  3. « peut-être jamais, pour certaines f » · fb : « Oui : une fonction peut sauter par-dessus 0. Il
     manque une hypothèse pour être sûr. »
  Longueurs 36 / 34 / 34 (A5 ne vise que les questions à bonne réponse, mais aucune option ne se
  distingue par sa forme).
- **Révélation** : `cb` 0 → 1 en 1 400 ms : le morceau gauche de A à (2 ; −1,5), qui finit sur un
  cercle vide ; puis le morceau droit, du point plein (2 ; 2,5) à B ; l'étiquette « le trait se lève
  en 2 » paraît en dernier. Aucune lecture.
- **Après** (`html`) : « f(x) = −2 + x/4 si x < 2 ; f(x) = 2 + x/4 si x ≥ 2. À gauche de 2, f reste
  sous −1,5 ; à droite, elle vaut au moins 2,5 : elle ne vaut jamais 0. Des signes contraires aux bornes
  ne suffisent pas. »
- Conceptions : (1) **B-c**, leurre principal ; (2) B-2. Le saut revient à `bac` (indice) et à `q2`
  (`apres`).

### 5.2 `bolzano` · pari de prédiction, histoire (étape 8)

- **Partie** : Le théorème. **Scène** `courbe`, `set: { f: 'cub', cb: 0, pA: 1, pB: 1, rv: 0 }`. Titre
  « 1817 : Bolzano » ; sous-titre « un titre à compléter ». A(0 ; −2), B(4 ; 3), aucune courbe. Avant :
  `entre` et son `apres`, qui dit « toute valeur entre −2 et 3 est prise », sans dire combien de fois ni
  où.
- **Angle** : `entre` a fait trouver quelles valeurs sont prises ; `bolzano` demande combien de fois et
  où, en faisant prédire ce qu'un mathématicien a écrit (B8).
- **Texte** : « En 1817, à Prague, Bernard Bolzano publie une “démonstration purement analytique” de ce
  que tu viens de voir. » « Son titre dit qu'entre deux valeurs qui donnent des résultats de signes
  opposés, il se trouve… »
- **Question** (`BET`) : « Les mots qui manquent : … de l'équation. » Trois options de même forme (une
  racine, et ce qu'on en sait) :
  1. « exactement une racine » · fb : « C'est ce qu'on croit souvent. Bolzano écrit “wenigstens eine” :
     au moins une. Une courbe d'un seul trait peut couper l'axe plusieurs fois. »
  2. « au moins une racine » · fb : « Oui : “wenigstens eine reelle Wurzel”, au moins une racine réelle.
     Le théorème promet qu'il en existe, pas combien ni où. »
  3. « une racine, au milieu » · fb : « Bolzano ne dit pas où : “wenigstens eine”, au moins une. La
     courbe qui suit en a trois, et aucune au milieu de [0 ; 4]. »
  Longueurs 21 / 20 / 22.
- **Révélation** : `rv` 0 → 1 : sous le titre, « wenigstens eine reelle Wurzel » ; `rv` 1 → 2 : « au
  moins une racine réelle » ; puis `cb` 0 → 1 : la cubique de A à B ; puis ses trois points sur l'axe
  et l'étiquette « 3 solutions ».
- **Après** (`html`) : « Bolzano, *Rein analytischer Beweis des Lehrsatzes…* (Prague, 1817). Le titre
  allemand finit par “wenigstens eine reelle Wurzel der Gleichung liege” : qu'il se trouve au moins une
  racine réelle de l'équation. » (traduction de la leçon, d'après la traduction anglaise de Russ, §9.2)
- Conceptions : (1) **B-2**, leurre principal ; (3) I-mil (la cubique la réfute : aucune racine en x = 2,
  §9.1). Le pari revient à `retour-combien`.

### 5.3 `retour-sentier` · dérivation avec une ligne choisie (étape 20)

- **Partie** : Retour à l'énigme. **Scène** `courbe`, `set: { f: 'dif', r: 2, cb: 0, pA: 0, pB: 0,
  croise: 0 }` : un repère neuf, t (h) de 8 à 17, d (km) de −12 à 12, **aucune courbe** ; les deux
  trajets m et n sont masqués. Avant : `encadrer`.
- **Texte** (dépend du pari `sentier-pari`) : « Deux questions restaient : pourquoi forcément ? combien
  de fois ? » puis, selon le pari : (0) « Tu avais parié qu'il existe, quel que soit son rythme : voici
  pourquoi. » ; (1) « Tu avais parié qu'il faudrait le même rythme : au curseur, les rythmes étaient tous
  différents. Voici pourquoi. » ; (2) « Tu avais parié sur la chance : voici pourquoi il n'en faut
  pas. » ; sinon « Voici pourquoi. »
- **`deriv`** :
  1. d(t) = m(t) − n(t) · r : « m(t) et n(t) : sa distance au village à l'heure t, le premier et le
     second jour »
  2. d(8) = 0 − 12 < 0 et d(17) = 12 − 0 > 0 · r : « à 8 h, il part du village le premier jour, du
     refuge le second » ; la scène marque les points (8 ; −12) et (17 ; 12), rien d'autre
  3. d est continue sur [8 ; 17] · r : « on ne se téléporte pas : m et n sont continues, leur
     différence aussi »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 3ᵉ ligne) : « La conclusion ? »
  1. ✓ « il existe t dans ]8 ; 17[ tel que d(t) = 0 : ce jour-là, m(t) = n(t) » · fb : « Oui : 0 est
     entre d(8) et d(17), et d est continue sur [8 ; 17]. C'est le théorème des valeurs
     intermédiaires. »
  2. ✗ « il existe t tel que m(t) = n(t) = 6 : ils se croisent à mi-chemin » · fb : « Le théorème dit
     qu'un instant existe, pas à quel endroit ils se croisent : regarde la révélation. » · indice : « Le
     théorème donne-t-il la valeur de m(t), ou seulement l'existence de t ? »
  3. ✗ « il existe t dans ]−12 ; 12[, entre d(8) et d(17), tel que d(t) = 0 » · fb : « −12 et 12 sont
     des valeurs de d, pas des heures. 0 est entre d(8) et d(17) ; t, lui, est entre 8 et 17. » ·
     indice : « Sur quel axe lit-on −12 et 12 : celui des heures, ou celui de d ? »
  Longueurs 66 / 65 / 64. Aucun leurre n'est réfuté par l'écran : les courbes sont masquées, et les
  lectures de la partie 1 ne donnaient que l'heure.
- **Après** : `seq` : la courbe de d (r = 2), son zéro marqué « 13 h 22 » ; puis les deux trajets
  reviennent (jeu `sentier`), le croisement marqué « 13 h 22, à 7,7 km du village » ; `fort` : « Quel que
  soit son rythme : un instant où il est au même endroit les deux jours. »
- Conceptions : (2) I-mil ; (3) +4. Retour au pari `sentier-pari` (+1) par le texte. Le « combien » passe
  à `retour-combien`.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/limites-continuite/items.yaml` (I-, préfixe `mc.math.maths_limites_continuite.`) ;
bible A2 (B-) ; `content/maths/suites-numeriques/items.yaml` (`mc.math.sma_suites_numeriques.tvi-sans-stricte-monotonie`,
l. 103) ; leçon A (I-dc, I-lat) ; ajoutées ici (+). **L'id `tvi-hypotheses-ou-conclusion-mal-cernees`
porte six faces** (sa description l. 209-222) : on les distingue par une lettre, pour que chaque face ait
son étape. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| B-2 | le théorème donne l'unicité | bible A2 ; items `tvi-hypotheses…` (« conclut à l'unicité… sans avoir vérifié la stricte monotonie ») ; suites `tvi-sans-stricte-monotonie` | `saut` (2), `bolzano` (pari, principal), `rappel`, `retour-combien` (pari, principal), `q1` ; gabarits 2, 5 |
| B-c | des signes contraires suffisent ; la continuité oubliée | bible A2 ; items `tvi-hypotheses…` (« ignore que la continuité doit être vérifiée ») | `saut` (pari, principal), `bac`, `q2` ; gabarit 1 |
| I-k | k pris hors de [f(a) ; f(b)] | items `tvi-hypotheses…` (« applique le théorème à une valeur k qui n'est pas comprise entre f(a) et f(b) ») | `entre` (−3) ; gabarit 1 |
| I-int | il faudrait une valeur intérieure, ou la formule | items `tvi-hypotheses…` (« pense qu'il faut connaître la valeur de f en un point intérieur ») | `unique-tab`, `signe`, `q1` ; gabarit 1 |
| I-mil | le milieu pris pour la solution | items `tvi-hypotheses…` (« le milieu pris pour la solution elle-même ») | `bolzano` (3), `retour-sentier` (« à mi-chemin »), `bac-2-fin`, `dicho-moitie` ; gabarits 2, 6 |
| I-prec | une précision plus fine que la largeur ; les coupes mal comptées | items `tvi-hypotheses…` (« une précision plus fine que la largeur ») ; LIMCONT-40 (items.yaml l. 299-301) | `dicho-etapes` (7) ; gabarit 6 |
| I-ord | l'ordre des bornes de l'image recopié | items `image-segment-ordre-des-bornes-recopie` | `image-dec`, `q3` ; gabarit 3 |
| I-ext | l'extremum intérieur oublié | items `image-segment-extremum-interieur-oublie` | `image-bosse` ; gabarit 3 |
| I-moit | la moitié gardée est celle où le signe ne change pas | items `dichotomie-moitie-sans-changement-de-signe` | `encadrer`, `dicho-moitie` ; gabarits 4, 6 |
| I-dc, I-lat | continuité en un point mal appliquée | leçon A | `sav-test` |
| +1 | une rencontre à la même heure est une coïncidence ; il faudrait le même rythme | ajoutée ; c'est la réponse que Koestler dit recevoir (§9.2, [S]) | `sentier-pari` (principal) ; rappelée par le texte de `retour-sentier` |
| +2 | une courbe « croissante en gros » prise pour strictement croissante | ajoutée | `strict` |
| +3 | croissante et strictement croissante confondues (le palier) ; seconde face : le palier cru seul obstacle à l'unicité (le demi-tour oublié) | ajoutée | `strict`, `retour-combien` (« aucune pause ») |
| +4 | images et antécédents confondus | ajoutée | `entre` (3,5), `image-ouvert` (]0 ; 2[), `encadrer`, `retour-sentier` (t dans ]−12 ; 12[) ; gabarits 1, 3, 4 |
| +5 | le théorème lu comme exigeant f(a) < f(b) | ajoutée | `rappel` ; gabarit 1 |
| +6 | une limite en une borne ouverte prise pour une valeur atteinte | leçon A (+5) transposée | `image-ouvert` ; gabarits 3, 5 |
| +7 | les bornes d'un segment exclues de son image | ajoutée | `image-dec`, `q3` ; gabarit 3 |
| +8 | un quotient dit continu sans regarder où il est défini | ajoutée | `boite` ; gabarit 1 |
| +9 | chaque morceau est continu, donc la fonction l'est | ajoutée, voisine de I-dc | `boite` |
| +10 | f(x) = x traité comme f(x) = k, avec k = x | ajoutée | `auxiliaire` ; gabarit 5 |
| +11 | f(x) = x remplacé par f(x) = 0 | ajoutée | gabarit 5 seulement (sortie de `auxiliaire`, dont les options montrent maintenant les valeurs aux bornes) |
| +12 | le signe de part et d'autre de α lu sans le sens de variation | ajoutée | `signe` ; gabarit 4 |
| +13 | chercher la solution exacte au lieu d'appliquer le théorème | ajoutée, voisine d'items (« pense que le TVI exige une expression algébrique explicite ») | `bac`, `q2` |
| +14 | la stricte monotonie crue exiger que f′ ne s'annule nulle part : l'élève affirme « f′ ne s'annule pas » (f′(1) = 0 caché) | ajoutée | `bac-2-mono` ; gabarit 2 |
| +15 | la monotonie lue sur tout l'ensemble de définition au lieu de l'intervalle | ajoutée | `bac-2-mono` ; gabarit 2 |
| +16 | la conclusion arrêtée au segment [a ; b] : l'intervalle ouvert demandé n'est pas justifié | ajoutée ; l'erreur de copie qui manque le point sur ]−1, 0[ | `bac-2-fin` ; gabarit 2 |
| +17 | une coupe en deux par décimale | ajoutée (bible : « compter les étapes pour gagner une décimale (≈ 3,3 étapes) ») | `dicho-etapes` ; gabarit 6 |
| +18 | un exposant négatif perdu (e^{−2} lu e²) | ajoutée | `bac-calc` |
| +19 | ln u > 0 lu pour u > 0 | ajoutée (relève de la leçon logarithme) | `bac-2` |
| +20 | la stricte monotonie donnée mais non exploitée pour l'unicité (la flèche d'un tableau en est un cas) | ajoutée | `unique-tab`, `image-sol` ; gabarit 2 |
| +21 | le minimum corrigé, le maximum lu à la borne de droite | ajoutée (ancien « I-ord, seconde face ») | `image-bosse` ([0 ; 4]) ; gabarit 3 |
| +22 | les valeurs de f recopiées pour celles de f − x | ajoutée | `auxiliaire` ; gabarit 5 |
| +23 | le théorème cru réservé aux segments à bornes calculées : les limites et l'image d'un intervalle ouvert ne servent pas | ajoutée | `image-sol` ; gabarit 5(b) |
| S-1 | un signe perdu (terme en x évalué en un négatif) | `rlc-libre.md`, leçon A | `bac-calc`, `bac-2` ; gabarit 2 |

**Un leurre principal par pari** (B5) : `sentier-pari` +1 ; `saut` B-c ; `bolzano` B-2 ; `retour-combien`
B-2 (le pari de `bolzano` revient).

**Toutes les conceptions que le §1.5 de la leçon A laissait à celle-ci ont leur étape** : bible « le TVI
donne l'unicité » (B-2) et « oublier la continuité » (B-c) ; items `tvi-hypotheses…` (six faces),
`image-segment-ordre-des-bornes-recopie`, `image-segment-extremum-interieur-oublie`,
`dichotomie-moitie-sans-changement-de-signe`. **Laissée aux suites** : « x_n et x_{n+1} comparés à vue »
(`suites-numeriques.md` §6, dernière ligne).

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot depuis les fichiers cités ; rien ici ne les reformule.

### 7.1 L'exemple commenté : SExp 2021, session normale, Exercice 1, question 2 (0,5 point)

Statut « vérifié » (`limites-continuite.md` l. 81). Même exercice que l'exemple commenté de la leçon A
(question 1-c) : l'élève le reconnaît. Texte affiché, copié de l. 116 :
« 2. (0,5) Montrer que l'équation $e^{2x} + e^x + 4x = 0$ admet une solution dans l'intervalle $[-1, 0]$ »

Seule la question 2 est affichée : aucune option ne renvoie à 1-a, 1-b ou 1-c.

**Encadré « admis ici »** (hors de l'énoncé, ainsi titré) : « Tu verras la fonction exponentielle plus
tard. Ici, il suffit de : x ↦ eˣ est continue sur ℝ ; e⁰ = 1 ; 0 < eˣ < 1 si x < 0 ;
e^{2x} = (eˣ)². »

- `bac` : le premier geste (Q, §4).
- `bac-calc` (D commenté, une ligne choisie, B3) :
  1. on pose h(x) = e^{2x} + eˣ + 4x · r : l'équation s'écrit h(x) = 0
  2. h est continue sur [−1, 0] · r : x ↦ e^{2x} (composée de x ↦ 2x et de exp) et x ↦ eˣ sont
     continues, x ↦ 4x aussi ; une somme de fonctions continues est continue (SM : `sm 1.2.2` ; PC,
     SVT : prérequis implicite de `sexp 1.2.2`-`1.2.4` et `1.1.4` [DÉDUIT])
  3. **choisie** : h(−1) = e^{−2} + e^{−1} − 4 < 0 · r : e^{−2} < 1 et e^{−1} < 1, donc h(−1) < 1 + 1 − 4
  4. h(0) = 1 + 1 + 0 = 2 > 0 · r : e⁰ = 1
  5. 0 est entre h(−1) et h(0), h est continue sur [−1, 0] : d'après le théorème des valeurs
     intermédiaires (TVI), l'équation admet au moins une solution dans [−1, 0]
  Barème : « question 2 : 0,5 point (barème imprimé du sujet) ». Les deux leurres de la ligne 3
  concluent h(−1) > 0, donc « pas de changement de signe » : faux (B3).

**La continuité oubliée n'est pas un leurre de ligne ici** : une copie sans continuité conclut juste (une
solution existe), ce que B3 interdit pour une ligne choisie. Elle est affrontée à `saut`, `bac` (leurre
« des signes contraires suffisent ») et `q2` (une copie juste qui n'écrit pas la continuité, au format
« Son erreur ? », §10 point 9).

### 7.2 Le second exemple, que l'élève complète : SExp 2024, session normale, problème, partie II, 3-c (0,75 point)

Statut « vérifié (corrigé sur re-lecture) » (`fonction-logarithme.md` l. 155). Texte affiché, copié de
l. 175 et 185 : « On considère la fonction numérique $f$ définie par $f(x) = x + 1 - \ln\left(e^x - x\right)$. » ;
« c) (0,75) Montrer que l'équation $f(x) = 0$ admet une solution unique dans l'intervalle $]-1, 0[$ ».
Et, pour situer, l. 184 : « b) (0,5) Etudier le signe de la fonction dérivée de $f$, puis déduire le
tableau de variations de $f$ sur $\mathbb{R}$ » (« Etudier » sans accent, comme le scan).

**Résultat de 3-b, supposé traité** (calculé par la leçon, pas cité) : f′(x) = (1 − x)/(eˣ − x) (question
3-a, l. 183) ; f′(x) > 0 sur ]−∞, 1[, f′(1) = 0, f′(x) < 0 sur ]1, +∞[ ; f est strictement croissante sur
]−∞, 1], strictement décroissante sur [1, +∞[. En `tex`, **trois rangées** (x, f′(x), f(x)) : la rangée
f′(x) porte le 0 sous 1, que le leurre +14 contredit. **Une seule notation** dans tout l'exemple :
]−∞, 1] pour la croissance, ]−∞, 1[ pour f′ > 0.

**Encadré « admis ici »** : « ln 1 = 0 ; ln u > 0 si u > 1 (leçon logarithme). f est continue sur ℝ
(somme et composée de fonctions continues, admis). Les questions 1-a, 3-a et 3-b sont supposées
traitées. »

Lignes : 1. f est continue sur [−1, 0] (donnée) ; 2. **choisie** (`bac-2`) f(−1) ; 3. f(0) = 1 − ln 1 = 1 > 0
(donnée) ; 4. **choisie** (`bac-2-mono`) la monotonie ; 5. **choisie** (`bac-2-fin`) la conclusion.
L'élève choisit trois lignes. **B3, ligne par ligne** : à `bac-2`, les leurres concluent faux ; à
`bac-2-mono`, les trois options ont la même conclusion et les leurres une prémisse fausse ; à
`bac-2-fin`, I-mil conclut faux, et +16 conclut sur [−1, 0], ce qui n'est pas ce que la question demande
(]−1, 0[) : la ligne ne démontre pas l'énoncé, je la compte comme un résultat faux au sens de B3 (§10
point 15). Barème : « 3-c : 0,75 point (barème imprimé du sujet) ».

### 7.3 Les questions de TVI, d'unicité et d'image, telles qu'elles tombent (sujets transcrits, statut « vérifié »)

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2021 N, Ex. 1, 2 (0,5) | « Montrer que l'équation $e^{2x} + e^x + 4x = 0$ admet une solution dans l'intervalle $[-1, 0]$ » | `limites-continuite.md` l. 116 | §7.1 ; gabarit 1 |
| SExp 2024 N, problème, II 3-c (0,75) | « Montrer que l'équation $f(x) = 0$ admet une solution unique dans l'intervalle $]-1, 0[$ » | `fonction-logarithme.md` l. 185 | §7.2 ; gabarit 2 |
| SExp 2020 N, problème, 6 (0,5) | « Montrer que l'équation $f(x) = 0$ admet une solution unique $\alpha$ telle que $2 + \ln 3 < \alpha < 2 + \ln 4$ » | `fonction-exponentielle.md` l. 98 | `encadrer` (`html`) ; gabarit 4 |
| SExp 2021 N, problème, 7-a (0,5) | « Montrer que la fonction $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ qu'on déterminera. » | `fonction-logarithme.md` l. 100 | gabarit 3, renvoi seulement (« tu le reverras avec la réciproque ») |
| SExp 2024 N, problème, II 5-a (0,5) | « Montrer que $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ que l'on déterminera. *(Il n'est pas demandé de déterminer $g^{-1}(x)$)* » | `fonction-logarithme.md` l. 193 | gabarit 3, renvoi seulement |
| SExp 2022 N, problème, 7-a (0,5) | « Montrer que la fonction $f$ admet une fonction réciproque $f^{-1}$ définie sur $\mathbb{R}$ » | `fonction-exponentielle.md` l. 146 | `image-ouvert` (`html`, renvoi : ℝ image de ℝ par les limites) ; gabarit 3, renvoi |
| SM 2019 N, Ex. 4, I 2-c (0,5) | « Montrer qu'il existe un unique réel $\alpha$ dans l'intervalle $\left]\dfrac{3}{2},2\right[$ tel que $f(\alpha) = 0$ *(On prendra $e^{\frac{3}{2}} = 4,5$)* » | `fonction-exponentielle.md` l. 29 | gabarit 2 (forme) |
| SM 2021 N, Ex. 1, II 1-a (0,5) | « Montrer que l'équation $f_0(x) = x$ admet une unique solution $\alpha$ dans $\mathbb{R}$ » | `_incoming/maths-sm-2021-n.md` l. 386 | gabarit 5 (forme) |
| SM 2021 N, Ex. 1, III 1-a (0,5) | « Montrer que pour tout entier $n \ge 2$, il existe un unique réel $x_n$ solution de l'équation $f_n(x) = 0$ » | idem, l. 400 | gabarit 5 (variante x_n, SM) |
| SM 2022 N, Ex. 1, C-1 (0,5) | « Montrer qu'il existe un unique réel $\alpha \in\, ]0\,;1[$ tel que $f(\alpha) = \alpha$. » | `_incoming/maths-sm-2022-n.md` l. 180 | gabarit 5 (forme) |
| SM 2023 N, Ex. 1, III-1 (0,5) | « Montrer que l'équation d'inconnue $x$ : $f(x) = 3x$, admet une unique solution $\alpha$ dans $]0, +\infty[$. » | `_incoming/maths-sm-2023-n.md` l. 160 | gabarit 5 (forme) |
| SM 2024 N, Ex. 1, 7 (0,5) | « Montrer que l'équation $f(x) = x - 1$ admet une unique solution $a$ dans $]1,2[$. » | `_incoming/maths-sm-2024-n.md` l. 172 | gabarit 5 (forme) |
| SM 2025 N, Ex. 1, II 2-b (0,25), 2-c (0,5) | « Montrer que la fonction $g : x \mapsto g(x) = f(x) - x$ est strictement décroissante sur $\mathbb{R}$ » ; « En déduire qu'il existe un unique réel $\alpha \in\, \left]0\,;\dfrac{1}{2}\right[$ tel que : $f(\alpha) = \alpha$ » | `_incoming/maths-sm-2025-n.md` l. 208, 210 | gabarit 5 (forme) |
| SM 2017 N, Ex. 4, partie 3, 1-a (0,5) | « Montrer que pour tout entier naturel non nul $n$, il existe un nombre réel strictement positif unique $a_n$ tel que : $f(a_n) = e^{-\frac{1}{n}}$ » | `_incoming/maths-sm-2017-n.md` l. 243 | gabarit 5 (f(x) = λ par l'image, forme) |
| SM 2023 R, Ex. 1, II 2-a (0,5) | « Montrer que pour tout entier $n$ non nul, il existe un unique réel $x_n \in\, ]1; e[$ tel que : $f_n(x_n) = 1$ » | `_incoming/maths-sm-2023-r.md` l. 105 | gabarit 5 (variante x_n, SM) |
| SM 2024 R, Ex. 1, 3-a (0,5) | « Montrer que pour tout $n \geq 2$, il existe un unique réel $\alpha_n \in\ ]1;2[$ tel que : $f_n(\alpha_n) = 0$ » | `_incoming/maths-sm-2024-r.md` l. 104 | gabarit 5 (variante x_n, SM) |

**Aucun énoncé SM n'est affiché dans les étapes** (le kit ne sait pas les réserver à SM, et les sujets
de `_incoming/` ne sont pas sortis du sas, §9.3 point 6) : ils ne donnent que la forme des gabarits.
**Ce qu'on ne trouve pas** : aucune question de dichotomie dans les sujets transcrits (recherche
« dichotom » dans `docs/sujets/` : aucune réponse) ; la forme « vérifier que 1,2 < α < 1,3 » de la bible
n'apparaît pas telle quelle (la plus proche : SExp 2020 N, 6) ; aucune question SExp « déterminer
f([a, b]) » isolée, l'image n'y tombe que par la réciproque (J) ; aucune suite implicite (x_n, α_n, a_n)
dans un sujet SExp transcrit. Aucune phrase sur ce que « le correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/tvi.js`), six gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Formulations** : celles des sujets pour l'existence et l'unicité (« Montrer
que l'équation … admet une solution unique dans … », « Montrer qu'il existe un unique réel α … tel
que … ») ; pour l'image, celles des capacités `sexp 1.2.2` / `sm 1.2.3` (« Déterminer f(I) »). La forme
« … définie sur un intervalle J qu'on déterminera » n'est jamais posée : elle n'apparaît que dans le
retour, en renvoi (« tu le reverras avec la réciproque »), puisque la réciproque relève de
`sexp 1.2.11` et `sm 1.2.6`-`1.2.7`, non enseignées ici. **Rejet** : tirage rejeté si un leurre égale la
réponse ou un autre leurre (10⁻⁹ près), si une valeur testée annule la fonction à 10⁻³ près (signe
illisible), si la solution tombe au milieu de l'intervalle à 0,02 près (le leurre I-mil retomberait
juste). **Saisie** : les réponses sont des intervalles, des encadrements ou des lignes : QCM partout,
sauf le nombre de coupes (entier). **Niveaux** : H1, H2, H3 des cadres (`maths-sexp.yaml` l. 23-25,
`maths-sm.yaml` l. 21-23), poids comme la leçon A (SExp 50 / 35 / 15 ; SM 40 / 40 / 20), tenus par les
poids de tirage ci-dessous ; classement [DÉDUIT], à relire.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `tvi-existence` | H1 | f polynôme de degré 2 ou 3 (coefficients entiers dans {−5…5}) ou quotient (αx + β)/(x − c) ; [a ; b] à bornes entières, b − a ∈ {1, 2, 3} ; une fois sur quatre, c ∈ ]a ; b[ (f non continue) ; k tiré entre f(a) et f(b), ou hors, ou entre a et b seulement. « L'équation f(x) = k admet-elle une solution dans [a ; b] ? » Réponse : « au moins une, par le théorème » ou « le théorème ne s'applique pas », avec la raison | `sexp 1.2.3` (+ continuité sur un intervalle, prérequis implicite [DÉDUIT]) ; `sm 1.2.2`, `1.2.4` | « au moins une » quand c ∈ ]a ; b[ (B-c, +8) ; k hors de [f(a) ; f(b)] accepté (I-k) ; k entre a et b (+4) ; « rien, f(a) > f(b) » (+5) ; « une seule » (B-2). **Rejet** : f(a) = k ou f(b) = k |
| 2 | `tvi-unicite` | H2 | (a) f(x) = x³ + px + q, p ∈ {1…5}, q ∈ {−9…9}∖{0}, racine dans ]m ; m + 1[, m entier ; (b) un tableau de variations donné (trois rangées, deux sens), l'intervalle dans un seul sens, une borne où f′ s'annule hors de l'intervalle (forme 2024 N, 3-c ; SM 2019 N, I 2-c). « Montrer que l'équation f(x) = 0 admet une solution unique dans ]m ; m + 1[ » : l'élève choisit trois lignes (valeur en une borne, monotonie, conclusion) | `sexp 1.2.4` ; `sm 1.2.4` (existence), `sm 1.2.7` partiel (l'unicité, par l'existence de la bijection) | signe perdu en une borne négative (S-1) ; « strictement croissante sur ℝ, donc sur l'intervalle » (+15) ; « f′ ne s'annule pas sur ℝ » (+14) ; « au moins une, sans savoir combien » (+20) ; conclusion arrêtée au segment (+16) ; « α = milieu » (I-mil) |
| 3 | `image-intervalle` | H1 (a), H2 (b, c) | (a) f continue strictement monotone sur [a ; b], f(a) et f(b) donnés (sens tiré) ; (b) q(x) = (x − s)² + t sur [a ; b], s ∈ ]a ; b[ entier ou demi-entier ; (c) f continue strictement monotone sur un intervalle ouvert ou non borné, limites aux bornes données : « Déterminer f(I) » ; le retour cite en renvoi la forme « J qu'on déterminera » (2021 N 7-a, 2024 N II 5-a, 2022 N 7-a) | `sexp 1.2.2` ; `sm 1.2.3` | bornes dans l'ordre de a, b (I-ord) ; extremum intérieur oublié (I-ext) ; maximum lu à droite (+21) ; segment ouvert (+7) ; borne fermée là où c'est une limite (+6) ; borne de départ recopiée (+4). **Rejet** : (b) f(a) = f(b) ; s à une borne |
| 4 | `encadrer-signe` | H2 | g(x) = x³ + px + q ou −(x³ + px + q), racine α ; deux décimales consécutives d/10, (d + 1)/10 encadrant α, g affiché à trois décimales ; (a) l'encadrement de α ; (b) le signe de g sur ]−∞ ; α[ ; (c) l'ensemble des solutions de g(x) > 0 | `sexp 1.2.3`, `1.2.4` ; `sm 1.2.4` | l'encadrement par les valeurs de g (+4) ; la moitié de même signe (I-moit) ; le signe lu sans le sens (+12) ; « sans formule, rien » (I-int) |
| 5 | `equation-auxiliaire` | H2 (a), H3 (b) | (a) f(x) = x sur [a ; b] : f donnée (par exemple 1/(x + 1), (x + 2)/(x + 1), 0,5 − 0,3x²), φ = f − x strictement décroissante ; « Montrer qu'il existe un unique réel α ∈ ]a ; b[ tel que f(α) = α » (forme SM 2022 N C-1, 2025 N II 2-c) ; (b) sans découpage : f(x) = λ ou f(x) = mx sur un intervalle ouvert ou non borné, par la stricte monotonie et l'image trouvée par les limites (forme SM 2023 N III-1, 2017 N 3-1a ; « Montrer que l'équation f(x) = λ admet une solution unique dans I », toutes filières) ; **variante x_n, `filieres: ['SM']`**, une fois sur trois en SM : « pour tout n ≥ 1, il existe un unique x_n ∈ ]0 ; 1[ tel que x³ + nx − 1 = 0 » (forme SM 2021 N III-1a, 2023 R II 2-a, 2024 R 3-a ; existence et unicité seulement) | `sexp 1.2.3`, `1.2.4`, et `1.2.2` pour (b) ; `sm 1.2.3`, `1.2.4`, `1.2.7` partiel | k = x (+10) ; f(x) = 0 (+11) ; valeurs de f recopiées pour φ (+22) ; unicité sans monotonie (B-2) ; borne de l'image fermée là où c'est une limite (+6) ; « sans segment, rien » (+23). **Rejet** : φ(a) ou φ(b) = 0 |
| 6 | `dichotomie` (`filieres: ['SM']`) | H1 (a), H2 (b, c) | g polynôme sur [a ; b], g(a)g(b) < 0 ; (a) g(m) donné : la moitié à garder ; (b) largeur b − a ∈ {1, 2, 3}, précision ε ∈ {10⁻¹, 10⁻², 10⁻³} : n = le plus petit entier tel que (b − a)/2ⁿ ≤ ε ; (c) l'intervalle après n coupes : ce qu'on peut affirmer. **Champ `sujet`** : « forme d'entraînement, aucun sujet transcrit » (formes de LIMCONT-39/40) ; aucun texte affiché ne dit ce que le bac SM demande en dichotomie | `sm 1.2.5` | la moitié de même signe (I-moit) ; le milieu pris pour α (I-mil) ; largeur de départ comptée 1 (I-prec) ; une coupe par décimale (+17) ; précision annoncée plus fine que la largeur (I-prec). **Rejet** : (b) b − a = 1 quand le leurre I-prec retomberait juste |

**Poids de tirage par filière** (pour tenir les poids H1 / H2 / H3 des cadres ; [DÉDUIT], à relire) :

| Gabarit (niveau) | PC, SVT | SM |
|---|---|---|
| 1 (H1) | 30 | 15 |
| 3(a) (H1) | 20 | 10 |
| 6(a) (H1) | — | 15 |
| 2 (H2) | 15 | 10 |
| 3(b), 3(c) (H2) | 5 | 5 |
| 4 (H2) | 10 | 10 |
| 5(a) (H2) | 5 | 10 |
| 6(b), 6(c) (H2) | — | 5 |
| 5(b) (H3) | 15, f(x) = λ seulement | 20, dont la variante x_n une fois sur trois |
| **Total** | H1 50, H2 35, H3 15 | H1 40, H2 40, H3 20 |

Toutes les capacités déclarées sont enseignées (B7) : `sm 1.2.7` est déclarée **partielle**, pour
l'existence seulement, enseignée par `strict`, `unique-tab` et `image-sol` (ligne « bijection ») ;
`sm 1.2.6` n'est pas déclarée (§10 point 5). **Renvois de `fin`** : continuité et hypothèses → 1 ;
unicité → 2 ; image → 3 ; signe et encadrement → 4 ; f(x) = x et f(x) = λ → 5 ; dichotomie (SM) → 6.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Énigme** (`sentier`) : u = (t − 8)/9 ; premier jour m(u) = 12(3u² − 2u³) (strictement croissante sur
]0 ; 1[, m′ = 72u(1 − u)) ; second jour n_r(u) = 12(1 − u^r). Croisements (calculés ici par
dichotomie à la main, le code les refait) : r = 2 : 4u² − 2u³ = 1, u ≈ 0,597, t ≈ 13,37 h (13 h 22),
n ≈ 7,72 km ; r = 4 : u ≈ 0,691, t ≈ 14,22 h (14 h 13), ≈ 9,27 km ; r = 0,5 : u ≈ 0,407, t ≈ 11,66 h
(11 h 40), ≈ 4,34 km. Les lectures des étapes 2 et 3 n'affichent que l'heure. **r = 1 est exclu** : le
croisement tombe exactement à 12 h 30 et 6 km (milieu), ce qui nourrirait I-mil.

**Retour** (`dif`, `retour-sentier`) : d = m − n₂ ; d(8) = −12, d(17) = 12 ; zéro en t ≈ 13,37 h (13 h 22).
Leurres : « m(t) = n(t) = 6 » faux pour r = 2 (7,72 km) ; « t dans ]−12 ; 12[ » faux pour r = 2
(t ≈ 13,37 > 12).

**Demi-tour** (`retour-combien`) : m₂(u) = m(u) − 6 exp(−((u − 0,75)/0,05)²), avec r = 2 ; d₂ = m₂ − n₂ :
d₂(0,65) ≈ +1,58 ; d₂(0,72) ≈ −0,26 ; d₂(0,75) ≈ −1,13 ; d₂(0,77) ≈ +0,39 ; trois croisements, u ≈ 0,60,
0,715, 0,765 (vers 13 h 22, 14 h 26, 14 h 53). **Heures du demi-tour**, zéros de
m₂′(u) = 72u(1 − u) + 4 800 (u − 0,75) exp(−((u − 0,75)/0,05)²) : m₂′ > 0 en u = 0,655, < 0 en u = 0,66,
donc le demi-tour vers u ≈ 0,658 (≈ 13 h 55) ; m₂′ < 0 en 0,747, > 0 en 0,748, donc il repart vers le
refuge vers u ≈ 0,7475 (≈ 14 h 44). Le premier croisement (13 h 22) précède le demi-tour, le deuxième
(14 h 26) tombe pendant la descente, le troisième (14 h 53) après. **Aucune de ces heures n'est écrite
à la main dans la leçon** : `tvi-outils.js` les calcule. Le code vérifie qu'il y a exactement trois
croisements, que 0 ≤ m₂ ≤ 12, et que m₂′ ne s'annule sur aucun intervalle (aucune pause).

**Figure-clé** : `saut` f = −2 + x/4 (x < 2), 2 + x/4 (x ≥ 2) : f(0) = −2, f(4) = 3, ne s'annule pas ;
à gauche de 2, f < −1,5 ; à droite, f ≥ 2,5 (f(2) = 2,5).
`lisse` et `mono` : s(x) = −2 + 5(x/4)^{1,5}, strictement croissante ; s = −1 en x ≈ 1,368 (`entre`),
s = 0 en x ≈ 2,171. `entre` : −1 ∈ [−2 ; 3] ∖ [0 ; 4] ; 3,5 ∈ [0 ; 4] ∖ [−2 ; 3] ; −3 hors des deux.
`cub` : a(x − 0,5)(x − 1,8)(x − r₃) par A et B : a·0,9·r₃ = 2 et a·7,7·(4 − r₃) = 3, d'où a ≈ 0,6530,
r₃ ≈ 3,4033 ; f(0) ≈ −2,000, f(4) ≈ 3,000 ; bosses ≈ +0,63 (x ≈ 1,1) et ≈ −0,91 (x ≈ 2,7) ; au milieu,
f(2) ≈ 0,653 × 1,5 × 0,2 × (−1,403) ≈ −0,27 ≠ 0 (le leurre « au milieu » de `bolzano` est faux).
`tab` : 4 − 6(x/3)^{1,3}, = 1 en x ≈ 1,76. `dec` : 5 − 6((x − 1)/3)^{0,8}. `parab` : 9, 0, 4.
`ouv` : 2 − 1/x, zéro en 0,5 (`image-sol`). `fx` : 0,5 − 0,3x², croise y = x en x ≈ 0,4415 ;
φ(0) = 0,5 ; φ(1) = 0,2 − 1 = −0,8 ; leurre +22 « φ(1) = 0,2 » faux.
`sgn` : s(x) = 1,2 − x − 0,1x³, α ≈ 1,0756 (la lettre affichée est s ; la fonction interne `lisse` ne
s'affiche pas).

**g(x) = x³ + x − 1** (`encadrer`, seulement) : g(0) = −1 ; g(1) = 1 ; g(0,6) = −0,184 ; g(0,7) = 0,043 ;
α ≈ 0,68233.

**p(x) = x³ + 2x − 2** (`p3`, partie 9) : p′(x) = 3x² + 2 > 0, strictement croissante ; p(0) = −2 ;
p(1) = 1 ; p(0,5) = −0,875 ; α ≈ 0,7709 (p(0,7709) ≈ −0,00006, p(0,771) ≈ +0,0003). Dichotomie :
n = 1 [0,5 ; 1] ; 2 [0,75 ; 1] (p(0,75) = −0,078125) ; 3 [0,75 ; 0,875] (p(0,875) ≈ 0,4199) ;
4 [0,75 ; 0,8125] (p(0,8125) ≈ 0,1614) ; 5 [0,75 ; 0,78125] (p(0,78125) ≈ 0,0393) ;
6 [0,765625 ; 0,78125] (p(0,765625) ≈ −0,0200) ; 7 [0,765625 ; 0,7734375] (p(0,7734375) ≈ 0,0095), largeur
1/128 ≈ 0,0078. Aucun milieu testé n'annule p à 10⁻³ près. `dicho-etapes` : 2/2⁷ ≈ 0,0156 > 0,01 ;
2/2⁸ ≈ 0,0078 ≤ 0,01 → 8 ; leurre 7 = la réponse pour une largeur 1.

**Bac** : `bac21e` h(−1) = e^{−2} + e^{−1} − 4 ≈ −3,497 ; leurres e^{−2} + e^{−1} + 4 ≈ 4,503 et
e² + e − 4 ≈ 6,107 (tous deux > 0, B3) ; h(0) = 2 ; zéro ≈ −0,315. `bac24` f(−1) = −ln(1 + e^{−1}) ≈
−0,313 ; leurre e^{−1} − 1 ≈ −0,632 < 0 (ln non défini) ; f(0) = 1 ; zéro ≈ −0,784 (relevé aussi dans la
vérification du sujet, « ≈ −0,78 ») ; leurre « −1/2 » faux ; f′(1) = 0 (leurre +14 faux) ; f décroît sur
[1, +∞[ (leurre +15 faux).

**Divers** : `sav-test` lim_{1⁻} = 1 + 1 = 2, f(1) = 3 − 1 = 2. `boite` : pôle de u en 1 ∈ [0 ; 2] ;
lim_{1⁻} w = 2 ≠ w(1) = 1 ; pôle de v en 3 ∉ [0 ; 2]. `q2` : f(x) = x³ − 3x + 1, f(0) = 1, f(1) = −1 ;
racines ≈ −1,879, 0,347, 1,532 : une seule dans ]0 ; 1[, la conclusion de la copie est juste.

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse ; aucune bonne réponse n'est
écrite avant sa question (les graduations des axes exceptées) ; aucun leurre n'est réfuté par ce que
l'écran montre avant la question (`retour-sentier` : courbes masquées ; `dicho-moitie` : fonction neuve ;
`bac-2-mono` : les trois options ont la conclusion de l'énoncé) ; les leurres de dérivation concluent faux
ou partent d'une prémisse fausse (B3 : `bac-calc`, `bac-2`, `bac-2-mono`, `bac-2-fin`, `retour-sentier`).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `bolzano` (pari, tag `1817`) | **Affiché** : Bernard Bolzano, Prague, 1817 ; « démonstration purement analytique » ; le fragment « wenigstens eine reelle Wurzel » et sa traduction « au moins une racine réelle ». **Lu, non affiché** : la pagination (60 pages) ; le titre entier « Rein analytischer Beweis des Lehrsatzes, dass zwischen je zwey Werthen, die ein entgegengesetztes Resultat gewähren, wenigstens eine reelle Wurzel der Gleichung liege » ; la traduction anglaise « Purely Analytic Proof of the Theorem, that between any two Values which give Results of Opposite Sign, there lies at least one real Root of the Equation » | S. Russ (éd.), *The Mathematical Works of Bernard Bolzano*, Oxford University Press, 2004, « Abbreviations for the Works », p. x, entrée RB ([pages liminaires, Warwick](https://www.dcs.warwick.ac.uk/bolzano/MWB/contents.pdf), lues le 2026-12-10) | [V] titre, lieu, année, pagination ; la traduction française est celle de la leçon |
| 2. l'énigme (non affichée) | Le problème du moine qui monte puis descend la montagne : Arthur Koestler, *The Act of Creation* (1964), le rapporte d'après *Scientific American* (juin 1961) et l'attribue au psychologue Karl Duncker ; ses amis mathématiciens jugeaient la rencontre « une coïncidence improbable » (d'où +1) | résumé d'une recherche ([jaist.ac.jp, notes de cours citant Koestler](https://jaist.ac.jp/~g-kampis/Lecture_One/Creativity_Studies.html)) ; le livre n'a pas été lu | [S] ; la leçon ne la nomme pas |
| 3. aucune | Non utilisés : Cauchy, *Cours d'analyse* (1821), formulation moderne et preuve ; Simon Stevin, preuve pour les polynômes par un algorithme qui découpe l'intervalle en 10 parts ; « les auteurs antérieurs tenaient le résultat pour évident » | [Wikipédia, *Intermediate value theorem*, History](https://en.wikipedia.org/wiki/Intermediate_value_theorem) ; Stevin y est sourcé par Katz et Katz (2011), sans date pour Stevin | [S] ; Stevin aurait pu servir `dicho-etapes` (10 parts contre 2) : non affiché tant que non vérifié |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Bolzano** : le titre est lu dans Russ (2004), pas sur l'imprimé de 1817 (scan :
   [dml.cz](https://www.dml.cz/bitstream/handle/10338.dmlcz/400016/Bolzano_24-1817-1_1.pdf), non lu).
   L'orthographe « zwey Werthen », « dass » (Russ) contre « daß » (catalogues) est à fixer sur le scan ; la
   leçon n'affiche que « wenigstens eine reelle Wurzel ».
2. **L'origine de l'énigme** (Duncker, Koestler) : source secondaire ; rien n'est affiché.
3. **Stevin, Cauchy** : non affichés.
4. **La dichotomie au bac SM** : aucun sujet transcrit n'en contient ; la bible (l. 146, « en SM, une ou
   deux étapes de dichotomie ») n'est pas sourcée, et aucun texte de la leçon ni des exercices ne la
   reprend. Les formes du gabarit 6 sont celles de l'ancienne leçon (LIMCONT-39, LIMCONT-40) ; son champ
   `sujet` le dit.
5. **« Vérifier que 1,2 < α < 1,3 »** (bible) : forme non trouvée telle quelle ; `encadrer` s'appuie sur
   SExp 2020 N, 6.
6. **Les sujets SM cités viennent de `docs/sujets/_incoming/`** : chaque exercice porte « Statut :
   vérifié », et `_incoming/README.md` dit la chaîne bouclée ; mais la règle du sas veut qu'un exercice
   vérifié en sorte. **Aucun énoncé SM n'est affiché dans les étapes** ; les gabarits n'en reprennent que
   la forme. Si une citation SM doit un jour paraître, elle attend la sortie du sas (hors de ce plan) et
   se marque « Filière SM ».
7. **Fermé.** L'image d'un intervalle ouvert par les limites (`image-ouvert`) et « l'image d'un segment
   par une fonction continue est un segment » (`image-bosse`) : le cadre les suppose, `sexp 1.2.2`
   (« image d'un segment ou d'un intervalle par une fonction continue ou par une fonction continue et
   strictement monotone », `maths-sexp.yaml` l. 46) et `sm 1.2.3` (« image d'un intervalle ou d'un
   segment par une fonction continue », `maths-sm.yaml` l. 47). Statut dans la leçon : admis.
8. **Les encadrés « admis ici »** (§7.1, §7.2) ne sont pas dans les sujets ; ils doivent être visiblement
   séparés de l'énoncé. Le tableau de 3-b (§7.2) est calculé par la leçon, pas cité.
9. **La définition de « strictement croissante » en 1ère Bac** : non vérifiée ; `strict` la redonne.
10. **Les transcriptions** : je me suis fié à leur statut « vérifié » ; je n'ai pas relu les scans.
11. **Les conceptions ajoutées** (+1 à +23) : sans mesure de fréquence ; +19 relève de la leçon
    logarithme.
12. **Les niveaux H1/H2/H3** des gabarits et les poids de tirage : lecture de l'auteur.
13. **390 px** : les tableaux de variations en `tex` (trois rangées à `bac-2`), les options longues de
    `bac-2` à `bac-2-fin`, les lectures de `dicho-curseur` (repli `table`), les deux lignes de `bolzano`
    sous le titre.
14. **`sm 1.2.6`-`1.2.7` dans la file** : la ligne 7 de `docs/revue-externe/FILE-ANTIGRAVITY.md`
    (dérivation, maths A3, A4) porte la fiche A3 (réciproque) mais ne nomme pas ces ids ; son plan n'est pas
    écrit. À reporter dans ce plan quand il s'écrira (hors de ce fichier).
15. **La flèche du tableau de variations** lue « strictement monotone » (`apres` de `strict`) : c'est la
    lecture que les sujets supposent (SExp 2024 N, 3-c se résout à partir du tableau de 3-b) [DÉDUIT] ;
    non vérifiée dans un manuel marocain. Si la relecture la refuse, `unique-tab` dit « strictement
    décroissante » dans son texte et l'indice +20 devient « Que dit “strictement décroissante” ? ».
16. **La fiche de glossaire `bijection`** (ligne SM de `image-sol`) est à écrire ; sa définition se tient
    au mot du cadre (`sm 1.2.7`, « l'existence »).

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La dichotomie** (`sm 1.2.5`) : **choix par défaut, dans la leçon**, partie 9, trois étapes en fin de
   parcours, marquées SM, avec « Passer à la suite → » (précédent : la partie SM de `complexes-moteur.js`).
   L'autre voie, la renvoyer à une leçon SM à part, laisserait `sm 1.2.5` sans leçon : aucune autre ligne
   de la file ne la porte.
2. **La scène `courbe`** : copie adaptée lourde de `lim` (bande verticale, segment d'image, deux points
   sur deux courbes, croisement calculé, étape de dichotomie, graphe de d), pas un type nouveau. **Le
   tableau de variations** : un `\begin{array}` dans le panneau. Une scène `tabvar` serait un type
   nouveau ; je ne la demande pas. Si les captures à 390 px montrent que le `tex` ne tient pas, la
   solution sans scène nouvelle est de dessiner les deux points et la flèche dans `courbe` (deux points,
   un segment fléché).
3. **L'énigme du randonneur** (origine [S] non affichée) ; **Bolzano** en histoire.
4. **Les exemples du bac touchent eˣ et ln** : encadré « admis ici », comme la leçon A.
5. **L'unicité en SM** : **choix par défaut**, `sm 1.2.4` pour l'existence, `sm 1.2.7` **partiel**
   (l'existence de la bijection, donc l'unicité) pour l'unicité, enseignée par `strict`, `unique-tab` et
   la ligne « Filière SM » de `image-sol`, qui dit le mot « bijection » ; `sm 1.2.6` non déclarée. Si la
   relecture juge que la ligne « bijection » n'enseigne pas assez `sm 1.2.7` (B7), l'autre voie est
   d'écrire que l'unicité SM n'a pas de capacité dans ce plan, et de retirer `sm 1.2.7` des gabarits 2
   et 5 ; jamais de l'attribuer à `sm 1.2.4`, dont le libellé dit « l'existence ».
6. **Les suites implicites** (x_n, a_n, α_n : SM 2017 N, 2021 N, 2023 R, 2024 R) : le relecteur des suites
   les a envoyées ici. **Choix par défaut** : aucune étape ; le gabarit 5 (b) tire, une fois sur trois et
   **en SM seulement** (`filieres: ['SM']`), l'existence et l'unicité de x_n à n fixé (même geste) :
   aucun sujet SExp transcrit n'a cette forme. La comparaison x_n / x_{n+1} et la limite restent aux
   suites. D'accord ?
7. **`auxiliaire`** (f(x) = x → φ = f − x) gardée : cinq sujets SM transcrits l'emploient, et les suites
   s'en servent pour ℓ = f(ℓ). Aucun énoncé SM n'y est cité.
8. **`image-ouvert` et `image-sol`** gardées : elles servent SM 2023 N III-1, SM 2017 N 3-1a, SExp 2022 N
   7-a et la leçon exponentielle (ln prend toute valeur). `image-sol` est une étape de plus (33 au lieu
   de 32) : l'idée « λ dans f(I), f strictement monotone, une seule solution » ne tenait que dans une
   phrase d'`apres`.
9. **B3 au bac** : la continuité oubliée conclut juste, donc n'est pas un leurre de ligne ; affrontée à
   `saut`, `bac` (premier geste, « des signes contraires suffisent ») et `q2`, qui montre maintenant une
   copie juste sans la continuité (format « Son erreur ? », hors de B3).
10. **Le titre de page** : « Le théorème des valeurs intermédiaires » plutôt que « Ne pas lever le
    crayon » (§1.5 de la leçon A), qui soufflerait le pari `saut`. La fin de la leçon A annonce « La
    prochaine leçon : ne pas lever le crayon » : la laisser (une annonce, pas un titre), ou la changer
    (fichier d'une autre leçon : à la séance principale).
11. **Les intervalles avec point-virgule** dans cette leçon (bornes décimales), virgule dans la leçon A
    (bornes entières), dans les citations et dans toute la partie 8 (avec la phrase de `bac`) :
    harmoniser le chapitre ?
12. **Leurres qui reprennent une donnée affichée** (règle lue strictement sur la bonne réponse, comme la
    leçon A, décision 8) : `image-bosse` [4 ; 9], `encadrer` −0,184 < α < 0,043, `dicho-moitie`
    α ≈ 0,5, `dicho-etapes` 7.
13. **Route et fichiers** : `/pilote/tvi`, `tvi-*.js`, `exercices/tvi.js`, contenu dans
    `content/maths/limites-continuite/`.
14. **`boite` hors de la figure-clé** : elle s'intercale entre `continue-nom` et `entre` sur un autre jeu,
    ce qui rompt la suite « un changement par pas ». Gardée là : l'exercice de continuité sur un intervalle
    suit sa définition et précède le théorème qui la suppose ; `entre` repart de A et B sans courbe.
    L'autre voie (après `tvi-nom`) éloignerait l'exercice de la définition.
15. **Le leurre +16 de `bac-2-fin`** (« solution unique α dans [−1, 0] ») est vrai comme énoncé mais ne
    démontre pas ce que la question demande (]−1, 0[). Je le compte comme un résultat faux au sens de B3,
    parce que c'est l'erreur de copie réelle sur cette question. À confirmer par le relecteur.
16. **Le cas k = 0 dans `tvi-nom`** : gardé dans la même étape (une seconde ligne `tex`), et non coupé :
    c'est la forme de toutes les questions du bac, et `encadrer`, `retour-sentier` et les options du
    bac emploient ]a ; b[ avant `bac-2-fin`. Si la relecture y voit deux idées (B4), le couper en une
    étape sans action placée juste avant `strict` ferait trois étapes sans pari de suite au plus.

---

## 11. Critiques traitées

Deux critiques indépendantes, pédagogie et fidélité, le 2026-12-10. Le cadre officiel a tranché les
désaccords, puis la règle « rien à l'écran ne donne la réponse avant la question ».

**Ce qui a changé.**
- *Réponses ou leurres visibles avant la question* : `dicho-moitie` prend une fonction neuve,
  p(x) = x³ + 2x − 2 (§9.1 recalculé) ; à `retour-sentier`, la question se pose sur le graphe de d sans
  courbe, les lectures de la partie 1 ne donnent plus que l'heure, et les deux leurres deviennent
  « à mi-chemin, 6 km » (I-mil) et « t dans ]−12 ; 12[ » (+4) ; à `bac-2-mono`, les trois options ont la
  conclusion de l'énoncé, les leurres une prémisse fausse (+15, +14 redéfinie) ; à `bac-2-fin`, le leurre
  +16 est la conclusion arrêtée à [−1, 0] ; `q2` montre une copie juste qui n'écrit pas la continuité.
- *Options de même forme* : `saut`, `boite`, `unique-tab`, `rappel`, `auxiliaire` (valeurs aux bornes,
  nouveau leurre +22), `retour-combien` (« Il n'y en a qu'un… », leurre « aucune pause »), `bac` (sans
  « comme en 1-a », leurre B-c réécrit). `bolzano` : le leurre « au plus une » devient « une racine, au
  milieu » (I-mil) ; « 60 pages » sort de l'écran ; « Les mots qui manquent ». Indices qui donnaient la
  réponse réécrits (`signe`).
- *Faits* : `saut`, « à droite, elle vaut au moins 2,5 » ; l'heure du demi-tour calculée par le code
  (≈ 13 h 55, et non « 14 h 30 ») ; une seule notation pour la monotonie de 3-b ; tableau de 3-b en trois
  rangées.
- *Une lettre par objet* (§3) : u, v, w ; φ ; s ; g ; p ; k réservé à la valeur.
- *Enseigné avant d'être demandé* : nouvelle étape `image-sol` (f(x) = λ, λ dans f(I)) ; la lecture de la
  flèche dans l'`apres` de `strict` ; « dans un ordre ou dans l'autre » dans `tvi-nom`.
- *Fidélité* : aucun énoncé SM affiché dans les étapes ; `image-ouvert` cite SExp 2022 N 7-a en renvoi ;
  §1.2 corrigé (la réciproque est dans le sous-domaine SM « limite et continuité » ; le renvoi à la
  dérivation est [DÉDUIT]), avec les pages du cadre ; l'unicité SM sous `sm 1.2.7` partiel, plus sous
  `sm 1.2.4` ; la continuité sur un intervalle étiquetée « prérequis implicite » en PC et SVT ; ids ajoutés
  à `image-bosse` et `image-ouvert` ; gabarit 3(c) en « Déterminer f(I) » ; gabarit 6 sans sujet du bac ;
  source de la frontière PC/SVT (`maths-sexp.yaml` l. 133).
- *Points à discuter retenus* : catalogue admis déplacé dans `boite` ; sous-titre « Deux jours, un
  sentier » ; [0 ; 4] de `image-bosse` réétiqueté +21 ; « m croît, n décroît » dans `retour-combien` ;
  variante x_n réservée à SM ; poids de tirage par filière ; phrase sur la virgule à `bac` ; ligne SM
  « bijection » ; §9.3 point 7 fermé.

**Ce que je n'ai pas suivi, et pourquoi.**
- *`signe` avec la lettre h* (pédagogie) : h est déjà la fonction de la copie du bac 2021 ; j'ai pris s.
- *Ne garder que le leurre « 12 h 30 » en masquant les courbes* (pédagogie) : masquer ne suffit pas,
  puisque « 13 h 22 » a été lu trois fois ; ce leurre est remplacé aussi.
- *Ne montrer la citation SM qu'en SM* (fidélité) : le kit n'a pas de variable de filière ; j'ai retiré
  les citations SM des étapes plutôt que de les afficher à tous, ce qui tient aussi la règle du sas.
- *Couper `tvi-nom`, et déplacer `boite` après `tvi-nom`* (pédagogie, à discuter) : non faits, raisons
  aux §10 points 16 et 14.
- *Le leurre +16 et B3* : suivi, mais c'est un choix de lecture de B3 qui reste à confirmer (§10 point 15).
