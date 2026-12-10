# Spec v3 : le théorème des valeurs intermédiaires (`maths/limites-continuite`, seconde des deux leçons)

> Plan d'auteur pour la leçon pilote `/pilote/tvi` (dossier de contenu `content/maths/limites-continuite/`,
> fichiers `tvi-*.js`). Seconde leçon du chapitre ; la première, `/pilote/limites` (continuité **en un
> point**), est en ligne, son plan est [`limites-continuite.md`](limites-continuite.md), dont le §1.5 donne
> le squelette suivi ici. File Antigravity, ligne 11 « `tvi` ». Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md`. Fiche : bible A2 (`docs/bible/01-maths.md`, l. 137-192). Leçon
> minée, non portée : `content/maths/limites-continuite/lesson.md`, partie R5 (l. 302-433), et `items.yaml`
> (l. 206-235, 306-359). Sujets : `docs/sujets/maths/limites-continuite.md`, `fonction-logarithme.md`,
> `fonction-exponentielle.md`, et sept sujets SM de `docs/sujets/_incoming/` (statut « vérifié », §9.3).
>
> **Format allégé** : 32 étapes (29 en PC et SVT, qui sautent la partie SM), 27 questions (4 paris de
> prédiction, 23 questions à bonne réponse dont 5 « Vérifie »), 2 manipulations, 6 gabarits.
> **Aucune scène d'un type nouveau** : `courbe` est une copie adaptée de `lim` (leçon A) ; `savoir`,
> `quiz`, `end` se copient. **Tout nombre est à recalculer par le code** (`tvi-outils.js`) ; les valeurs
> écrites ici sont des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que les leçons suivantes attendent

**De la leçon A** (`/pilote/limites`) : la continuité en un point (`continu-def`), les limites latérales,
les limites à l'infini et en un point, la phrase « les polynômes, les quotients de polynômes et √ sont
continus là où ils sont définis (admis) » (`recoller`, `apres`). **Rien n'est réenseigné** : `sav-test`
vérifie la continuité en un point ; `image-ouvert` se sert de deux limites données.

**De la 1ère Bac** : lire un tableau de variations, « strictement croissante » (x₁ < x₂ ⇒ f(x₁) < f(x₂)).
Non vérifié dans le programme de 1ère (§9.3 point 9) : `strict` redonne la définition dans son texte.

**Ce que les leçons suivantes attendent de celle-ci.**
- Exponentielle (`fonction-exponentielle.md` §1.1) : « TVI `sexp 1.2.4`, `sm 1.2.4` (sert à montrer que
  ln prend toute valeur) », donc l'image d'un intervalle **ouvert** par les limites (`image-ouvert`).
- Suites (`suites-numeriques.md`) : « f continue sur un intervalle I et f(I) ⊂ I » (`sexp 1.1.4`,
  `sm 1.1.4`) : la continuité sur un intervalle et l'image (parties 2 et 5) ; et la décision 4 de son
  relecteur : « Suites définies par f_n(x_n) = 0 : […] elles iront avec le théorème des valeurs
  intermédiaires » (§10 point 6).
- Dérivation et réciproque (`sexp 1.2.11`, `sm 1.2.6`-`1.2.7`) : « g admet une fonction réciproque définie
  sur un intervalle J qu'on déterminera » (§7.3) : J est l'image d'un intervalle (partie 5). La leçon ne
  dit pas le mot « réciproque ».

**Le fil : « continue sur un intervalle, f prend toutes les valeurs entre deux de ses valeurs ;
strictement monotone, chacune une seule fois. »** Le randonneur croise forcément sa propre trace
(`sentier-pari`), une fonction qui saute peut éviter 0 (`saut`), Bolzano écrit « au moins une »
(`bolzano`), la stricte monotonie donne « au plus une » (`strict`), et le retour démontre les deux
(`retour-sentier`, `retour-combien`).

### 1.2 Les capacités officielles (mot pour mot)

Sous-domaines : « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (SExp,
`maths-sexp.yaml` l. 43) ; « Deuxième sous-domaine : limite et continuité » (SM, `maths-sm.yaml` l. 43).

| Id | Libellé (cadre 2025) | Étapes |
|---|---|---|
| `sexp 1.2.2` | « Déterminer l'image d'un segment ou d'un intervalle par une fonction continue ou par une fonction continue et strictement monotone. » | `image-dec`, `image-bosse`, `image-ouvert`, `q3` ; gabarit 3 |
| `sexp 1.2.3` | « Appliquer le théorème des valeurs intermédiaires pour étudier certaines équations et inéquations ou pour étudier le signe de certaines expressions... » | `entre`, `bolzano`, `tvi-nom`, `rappel`, `auxiliaire`, `signe`, `encadrer`, `bac` à `bac-calc`, `q2` ; gabarits 1, 4 |
| `sexp 1.2.4` | « Appliquer le théorème des valeurs intermédiaires dans le cas d'une fonction continue et strictement monotone sur un intervalle pour prouver l'unicité de la solution de l'équation f(x) = λ » | `strict`, `unique-tab`, `retour-combien`, `bac-2` à `bac-2-fin`, `q1` ; gabarits 2, 5 |
| `sm 1.2.2` | « Etudier la continuité d'une fonction sur un intervalle en utilisant la continuité des fonctions usuelles, les propriétés des opérations sur les fonctions continues et la composée de deux fonctions continues. » | `continue-nom`, `boite`, `bac-calc` (ligne 2) ; gabarit 1 |
| `sm 1.2.3` | « Déterminer l'image d'un intervalle ou d'un segment par une fonction continue. » | comme `sexp 1.2.2` |
| `sm 1.2.4` | « Appliquer le théorème des valeurs intermédiaires pour prouver l'existence de solutions de certaines équations ou pour étudier le signe de certaines expressions.... » | comme `sexp 1.2.3` |
| `sm 1.2.5` | « Utiliser la méthode de la dichotomie. » | `dicho-moitie`, `dicho-curseur`, `dicho-etapes` ; gabarit 6 |
| `sm 1.2.6`, `1.2.7` (effleurées) | « Déterminer la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle. » ; « Appliquer le théorème de la fonction réciproque (l'existence, la continuité, les variations et la représentation graphique de la fonction réciproque). » | l'unicité par la stricte monotonie seulement (`strict`) ; non déclarées dans les gabarits (§10 point 5) |

**La continuité sur un intervalle en SExp** n'a pas de capacité propre, mais `sexp 1.2.2`-`1.2.4` et
`1.1.4` la supposent : elle est enseignée aux quatre filières (partie 2). **L'unicité en SM** est exigée à
chaque session transcrite (§7.3) ; le cadre SM la range sous `1.2.6`-`1.2.7` (notion « dérivation ») :
la leçon enseigne son usage, la réciproque reste à la leçon de dérivation.

### 1.3 Hors de cette leçon

- **Déjà fait en leçon A** : continuité en un point, calcul des limites, prolongement, encadrement.
- **Leçon de dérivation** : la réciproque, sa dérivée ; le signe de f′ et le tableau de variations (ici
  le tableau est **donné** : `unique-tab`, `bac-2`).
- **Suites** : f(I) ⊂ I et la récurrence ; la comparaison de x_n et x_{n+1} pour une suite implicite.
- **Hors cadre** [DÉDUIT] : la démonstration du théorème (complétude de ℝ) ; le théorème des bornes
  atteintes est **admis** dans sa forme utile (« l'image d'un segment par une fonction continue est un
  segment », `image-bosse`).
- **Gardé, enrichissement marqué** : aucun.

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 29 (parties 0 à 8, 10) | 29 | 32 |
| Partie 9 (dichotomie) | sautée : « Filière SM. En PC et SVT, ce n'est pas à ton programme. », bouton « Passer à la suite → » (`data-aller="q1"`, précédent : `complexes-moteur.js` l. 305-306) | idem | faite |
| Capacités | `sexp 1.2.2`-`1.2.4` | idem | `sm 1.2.2`-`1.2.5` |
| Calcul | aucune étape ne demande de calculatrice : les décimales sont affichées par la scène ou le texte | idem | sans calculatrice (bible §1) |
| Bac (sujets utilisés) | 2021 N, 2024 N (SExp) | idem | idem, plus les formes SM des gabarits 5 et 6 (§7.3) |

---

## 2. L'énigme et son retour

**L'énigme (partie 1, situation modèle ; origine au §9.2, non affichée).** Un randonneur monte du village
au refuge, 12 km de sentier : il part à 8 h, arrive à 17 h, à son rythme. Le lendemain, il redescend par
le même sentier, de 8 h à 17 h, à un autre rythme.

1. **`sentier-pari`** (pari) : « Un endroit où il passe à la même heure les deux jours… » existe toujours,
   ou faut-il la même vitesse, ou de la chance ? La révélation pose le second jour sur le même graphique :
   un marcheur qui monte, un autre qui descend, le même jour ; les courbes se croisent.
2. **`sentier-curseur`** (manipulation) : l'élève change le rythme du second jour (trois crans) ; le
   croisement bouge, il ne disparaît jamais.

**Les questions laissées ouvertes : pourquoi forcément ? et combien de fois ?**

**Le retour (partie 7).** `retour-sentier` : d(t) = m(t) − n(t) (distances au village, même heure) ;
d(8) < 0 < d(17) ; d est continue (on ne se téléporte pas) ; le théorème donne un instant où d(t) = 0.
`retour-combien` : un seul instant ? La révélation montre un premier jour avec un demi-tour : trois
croisements. S'il avance sans cesse les deux jours, d est strictement croissante : un seul. Phrase forte :
« Quel que soit son rythme : un instant où il est au même endroit les deux jours. »

---

## 3. La chaîne des idées

1. Continuité en un point (rappel) → 2. énigme : deux trajets en sens contraires se croisent toujours →
3. une fonction définie sur [a ; b], négative en a, positive en b, peut ne jamais s'annuler : elle saute →
4. le nom : continue sur un intervalle (d'un seul trait) ; les fonctions usuelles et les opérations →
5. une fonction continue de A à B prend toute valeur entre f(a) et f(b), pas celles d'au-delà →
6. Bolzano, 1817 : « au moins une » racine, et la courbe qui en a trois → 7. le nom : théorème des
valeurs intermédiaires ; le cas k = 0 → 8. strictement monotone : au plus une, donc exactement une ;
lu sur un tableau de variations → 9. l'image d'un segment : dans l'ordre du sens de variation ; sans
monotonie, chercher le minimum et le maximum ; d'un intervalle ouvert : par les limites → (pause et
rappel) → 10. f(x) = x se ramène à g(x) = f(x) − x = 0 ; le signe de part et d'autre de α ; encadrer α
entre deux décimales → 11. retour → 12. le bac → 13. (SM) couper en deux, garder la moitié où le signe
change, compter les coupes.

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
| 11 | `signe` | au `reveal`, la courbe décroissante par (α ; 0), « + » à gauche, « − » à droite |
| 12 | `encadrer` | au `reveal`, la courbe de g et la bande [0,6 ; 0,7] |
| 13 | `dicho-moitie` | au `reveal`, la bande [0,5 ; 1] |
| 14 | `dicho-curseur` | la bande se resserre à chaque cran, la fenêtre suit |

**Ses paris** : `saut` (des signes contraires suffisent-ils ?), `bolzano` (exactement une ? au moins
une ? au plus une ?). Les deux autres paris sont sur la figure de l'énigme (`sentier-pari`,
`retour-combien`).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Des signes contraires | Signes | 3 |
| 3 | Le théorème | Théorème | 3 |
| 4 | Combien de solutions ? | Combien | 2 |
| 5 | L'image d'un intervalle | Image | 4 (dont le rappel) |
| 6 | Situer la solution | Situer | 3 |
| 7 | Retour à l'énigme | Retour | 2 |
| 8 | Au bac | Au bac | 5 |
| 9 | SM : la dichotomie | Dichotomie | 3 |
| 10 | Bilan | Bilan | 4 |

**32 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D `deriv` ;
M manipulation. **Le rappel est la 15ᵉ étape sur 32 (47 %)**, précédé de la pause ; en PC et SVT, 15ᵉ
sur 29 (52 %). A7 : les étapes sans action (`continue-nom`, `tvi-nom`, `fin`) ne sont jamais deux de
suite. **Titres** : aucun titre de partie ni de scène ne dit « une seule », « au moins », « monotone »
avant `bolzano` et `strict` ; le titre de page est « Le théorème des valeurs intermédiaires » (§10 point 10).

### 3.3 Conventions et notations

- Intervalles avec **point-virgule** dans toute la leçon (`[0 ; 4]`, `]0 ; +∞[`, `[0,6 ; 0,7]`), parce
  que des bornes sont décimales ; les citations du bac gardent leur notation (`[-1, 0]`, `]0\,;1[`) ;
  avec −∞ : `\left]-\infty ; 2\right[` ou `]{-\infty} ; 2[` (§10 point 11).
- « continue sur [a ; b] », « strictement croissante », « l'image de [a ; b], notée f([a ; b]) » ; la
  solution s'appelle α (les sujets écrivent α, a, x_n).
- Le théorème est nommé en entier dans le texte ; « TVI » n'apparaît que dans les copies du bac, entre
  parenthèses la première fois.
- Virgule décimale ; heures « 13 h 22 » ; distances en km.
- Couleurs : aucun texte n'en nomme une.
- **390 px** : le tableau de variations (`unique-tab`, `bac-2`) est un `\begin{array}` KaTeX de deux
  rangées ; les options longues du bac tiennent sur deux lignes ; à regarder sur les captures.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `limites-scenes-a.js` (`savoir`) | **copiée** | test « au point 1 ? » sur une fonction à deux formules ; trois lignes de rappel |
| `courbe` | `limites-scenes-a.js` (`lim`) | **adaptée** (§10 point 2) | liste fermée `f` (§9.1 : `sentier`, `saut`, `lisse`, `cub`, `mono`, `tab`, `dec`, `parab`, `ouv`, `fx`, `sgn`, `g3`, `boite`, `bac21e`, `bac24`), chacune avec sa fenêtre calculée. Gardés de `lim` : courbes (trois emplacements), points avec pointillés, cercle vide et point plein, droite horizontale (`asy`, ici y = k), lectures, curseur, paramètre de forme (`a` de `s1`, ici `r` pour le rythme et `dt` pour le demi-tour). Adaptés : `bande` (l'aplat entre deux courbes devient une bande verticale x ∈ [a ; b]) ; `ecart` (le segment vertical devient le segment de l'image sur l'axe des ordonnées, `seg`, avec bout ouvert) ; deux points sur deux courbes à la même heure ; le croisement de deux courbes (`croise`, abscisse calculée par dichotomie dans les outils) ; `sg`, deux étiquettes « + » et « − » sur l'axe ; `rv`, deux lignes de texte révélées l'une après l'autre (mécanisme de `quiz`) ; `n`, l'étape de dichotomie, qui pilote la bande et la fenêtre (comme `dz` de `course`) |
| `quiz` | `limites-scenes-c.js` | **copiée** | les trois copies du bilan |
| `end` | `limites-scenes-c.js` | **copiée** | six lignes (§4, `fin`) |
| `table` | `suites-scenes-b.js` | repli seulement | si les lectures de `dicho-curseur` ne tiennent pas à 390 px : trois colonnes (étape, intervalle, signe de g(m)) |

**Le tableau de variations n'est pas une scène** : un `tex` dans le panneau (§10 point 2).

---

## 4. Les étapes, question par question (avant / après)

Même lecture que la leçon A : **avant** (partie, scène : titre / sous-titre, valeurs, ce que la figure
dessine, ce que l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du
§6). Trois options de même forme. **Aucune bonne réponse n'est affichée avant sa question.** Leurres qui
reprennent une donnée affichée, parce que c'est l'erreur affrontée : `image-bosse` ([4 ; 9]),
`encadrer` (−0,184 < α < 0,043), `dicho-moitie` (α ≈ 0,5), `dicho-etapes` (7) (§10 point 12).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (leçon A, `1.2.1`) · `ctl:'saut'` | « Ce qu'il faut savoir » / « la continuité en un point » ; au centre, sur deux rangées, f(x) = x² + 1 si x < 1 ; f(x) = 3x − 1 si x ≥ 1, et « au point 1 ? » ; trois lignes cachées. | lignes : « continue en a : lim_{x→a} f(x) = f(a) » ; « en un point de jonction : les deux limites latérales et f(a) » ; « polynômes, quotients de polynômes, √ : continus là où ils sont définis (admis) ». `apres.tex` : lim_{1⁻} f = 2 ; f(1) = lim_{1⁺} f = 2 | ✓ continue au point 1 : à gauche, à droite et en 1, on trouve 2 · ✗ pas continue au point 1 : la formule change en 1 (I-dc) · ✗ continue à droite seulement : 3x − 1 commence en 1 (I-lat) |

### Partie 1 · L'énigme (scène `courbe`, jeu `sentier`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `sentier-pari` · P | « L'énigme » ; « Le sentier » / « situation modèle » ; axes t (h) de 8 à 17, distance au village (km) de 0 à 12 ; **la courbe du premier jour seule**. Texte : le randonneur, 12 km, de 8 h à 17 h ; le lendemain, retour par le même sentier, de 8 h à 17 h, à un autre rythme. | la courbe du second jour (r = 2) sur le même repère, puis le croisement, lecture « 13 h 22 : 7,7 km du village » ; texte : « Pose les deux jours sur un même graphique : un marcheur monte, un autre descend, le même jour. » | « Un endroit où il passe à la même heure les deux jours… » « existe, quel que soit son rythme » · « existe s'il garde la même vitesse » (+1) · « n'existe que par chance » (+1). Leurre principal +1 |
| 3 `sentier-curseur` · M · `ctl:'r'` | même scène, deux courbes ; curseur « rythme du second jour » à trois crans : lent puis rapide (r = 2), très lent puis très rapide (r = 4), rapide puis lent (r = 0,5) ; `need` : les trois crans vus, ou « Montre-moi » après deux essais ou 20 s. | à chaque cran, la courbe du second jour change, le croisement suit : 13 h 22, 7,7 km ; 14 h 13, 9,3 km ; 11 h 40, 4,3 km. `fort` : « Quel que soit son rythme, les deux courbes se croisent. » Texte : les deux questions ouvertes du §2. | (manipulation) |

### Partie 2 · Des signes contraires (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `saut` · P · figure-clé | entièrement rédigée au §5.1 | | |
| 5 `continue-nom` · sans action | la figure du `reveal` de `saut`. Texte : f est [[continue-intervalle\|continue sur un intervalle]] I quand elle est continue en chaque point de I ; sa courbe se trace alors sans lever le crayon (une image, pas la définition). Admis : polynômes ; quotients de polynômes et √ là où ils sont définis ; sommes, produits, quotients (dénominateur non nul) et composées de fonctions continues. | `seq` : les deux morceaux s'effacent ; une courbe d'un seul trait de A à B (`lisse`) ; étiquette « d'un seul trait ». `fort` : « Continue sur un intervalle : une courbe d'un seul trait. » | |
| 6 `boite` · Q (`sm 1.2.2`) · jeu `boite` | « Trois fonctions » / « sur [0 ; 2] » ; la bande x ∈ [0 ; 2], **aucune courbe**. Avant : la liste admise. | f tracée sur [0 ; 2] ; `apres` : « g n'est pas définie en 1, et 1 est dans [0 ; 2]. k saute en 1 : à gauche, k tend vers 2 ; k(1) = 1. » | « Laquelle est continue sur [0 ; 2] ? » ✓ f(x) = (x + 1)/(x − 3) · ✗ g(x) = (x + 1)/(x − 1) (+8) · ✗ k(x) = 2 si x < 1 ; k(x) = x si x ≥ 1 (+9). Indices : (g) « Où le dénominateur de g s'annule-t-il ? Ce point est-il dans [0 ; 2] ? » ; (k) « Compare la limite de k à gauche de 1 et k(1). » |

### Partie 3 · Le théorème (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `entre` · Q (`sexp 1.2.3`, `sm 1.2.4`) · jeu `lisse` | « Le théorème » ; « D'un seul trait » / « f continue sur [0 ; 4] » ; A(0 ; −2), B(4 ; 3), **aucune courbe** (la scène de `boite` a remplacé celle de `continue-nom`). Texte : f est continue sur [0 ; 4], f(0) = −2, f(4) = 3 ; on ne connaît pas sa formule. | une courbe de A à B, la droite y = −1, le point (c ; −1), c ≈ 1,37 ; `apres` : « Toute valeur entre −2 et 3 est prise : pour aller de la hauteur de A à celle de B, le trait traverse chaque hauteur intermédiaire. 3,5 ou −3 peuvent être prises, rien ne l'impose. » (sans « au moins une » : c'est la réponse de `bolzano`) | « Quelle valeur f prend-elle forcément sur [0 ; 4] ? » ✓ −1 · ✗ 3,5 (+4) · ✗ −3 (I-k). Indices : (3,5) « 3,5 est entre 0 et 4, deux abscisses. Le trait monte de quelle hauteur à quelle hauteur ? » ; (−3) « Une courbe de A à B doit-elle descendre sous −2 ? » |
| 8 `bolzano` · P · histoire · tag `1817` | entièrement rédigée au §5.2 | | |
| 9 `tvi-nom` · sans action | la cubique et ses trois points. Texte : c'est le [[tvi\|théorème des valeurs intermédiaires]]. tex : f continue sur [a ; b] et k entre f(a) et f(b) ⇒ il existe au moins un c ∈ [a ; b] tel que f(c) = k. Le cas k = 0 : si f(a) × f(b) < 0, f(x) = 0 a au moins une solution dans ]a ; b[ (ni a ni b, puisque f(a) ≠ 0 et f(b) ≠ 0). | étiquettes f(a), f(b), k ; `fort` : « Continue sur [a ; b] : toute valeur entre f(a) et f(b) est prise au moins une fois. » | |

### Partie 4 · Combien de solutions ? (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `strict` · Q (`sexp 1.2.4`) · jeu `mono` | « Combien de solutions ? » ; « Strictement croissante » / « f continue sur [0 ; 4] » ; A, B, la cubique de `bolzano` en trait discret. Texte : f est continue et strictement croissante sur [0 ; 4] : si x₁ < x₂, f(x₁) < f(x₂). f(0) = −2, f(4) = 3. | la cubique s'efface ; la courbe strictement croissante, un seul croisement ; `apres.tex` : x₁ < x₂ ⇒ f(x₁) < f(x₂) : f(x₁) et f(x₂) ne valent pas 0 toutes les deux. `fort` : « Le théorème donne au moins une solution ; la stricte monotonie, au plus une. » | « Sur [0 ; 4], f(x) = 0 a… » ✓ exactement une solution · ✗ au moins une, peut-être trois (+2) · ✗ peut-être une infinité, sur un palier (+3). Indices : (+2) « Pour couper l'axe trois fois, la courbe devrait redescendre. Le peut-elle ? » ; (+3) « Sur un palier, f(x₁) = f(x₂) avec x₁ < x₂. Est-ce permis ici ? » |
| 11 `unique-tab` · Q (`sexp 1.2.4`) · jeu `tab` | « Un tableau de variations » / « f continue sur [0 ; 3] » ; points (0 ; 4) et (3 ; −2), droite y = 1 en pointillés, **aucune courbe**. Panneau : le tableau (x : 0, 3 ; f(x) : 4 ↘ −2). | une courbe décroissante qui coupe y = 1 une fois ; `apres` : « 1 est entre −2 et 4 ; f est continue et strictement décroissante sur [0 ; 3] : une solution, et une seule. » | « Dans [0 ; 3], l'équation f(x) = 1 admet… » ✓ une solution unique · ✗ au moins une, sans savoir combien (+20) · ✗ aucune : 1 n'est pas une valeur du tableau (I-int). Indices : (+20) « Que dit la flèche du tableau sur f entre 0 et 3 ? » ; (I-int) « Le théorème demande-t-il que k soit écrit dans le tableau, ou seulement entre deux valeurs ? » |

### Partie 5 · L'image d'un intervalle (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `image-dec` · Q (`sexp 1.2.2`, `sm 1.2.3`) · jeu `dec` | « L'image d'un intervalle » ; « Strictement décroissante » / « f continue sur [1 ; 4] » ; points (1 ; 5), (4 ; −1), aucune courbe. Texte : l'ensemble des valeurs f(x) pour x dans [1 ; 4] est l'[[image\|image]] de [1 ; 4], notée f([1 ; 4]). f est continue et strictement décroissante, f(1) = 5, f(4) = −1. | la courbe, puis le segment épais de −1 à 5 sur l'axe des ordonnées ; `apres.tex` : croissante : f([a ; b]) = [f(a) ; f(b)] ; décroissante : f([a ; b]) = [f(b) ; f(a)] | « f([1 ; 4]) = ? » ✓ [−1 ; 5] · ✗ [5 ; −1] (I-ord) · ✗ ]−1 ; 5[ (+7). Indices : (I-ord) « Dans [u ; v], u est le plus petit. Lequel de 5 et −1 l'est ? » ; (+7) « f(1) = 5 : la valeur 5 est-elle prise ? » |
| 13 `image-bosse` · Q · jeu `parab` | « q(x) = x² » / « sur [−3 ; 2] » ; bande x ∈ [−3 ; 2], points (−3 ; 9) et (2 ; 4), **aucune courbe**. Texte : q est continue sur [−3 ; 2] ; q(−3) = 9, q(2) = 4. | la parabole, le point (0 ; 0), le segment [0 ; 9] ; `apres` : « q décroît sur [−3 ; 0], puis croît sur [0 ; 2] : le minimum est q(0) = 0. L'image d'un segment par une fonction continue est un segment [m ; M] (admis) : sans monotonie, on cherche m et M. » | « q([−3 ; 2]) = ? » ✓ [0 ; 9] · ✗ [4 ; 9] (I-ext) · ✗ [0 ; 4] (I-ord, seconde face). Indices : (I-ext) « Que vaut q(0) ? 0 est-il dans [−3 ; 2] ? » ; ([0 ; 4]) « q(−3) = 9 : la valeur 9 est-elle prise ? » |
| 14 `image-ouvert` · Q · jeu `ouv` | « Un intervalle ouvert » / « f(x) = 2 − 1/x sur ]0 ; +∞[ » ; axes, aucune courbe. Texte : f est continue et strictement croissante sur ]0 ; +∞[ ; lim_{x→0⁺} f(x) = −∞ et lim_{x→+∞} f(x) = 2 (leçon « Les limites »). | la courbe, y = 2 en pointillés, le segment sur l'axe des ordonnées ouvert en 2 (cercle vide), prolongé vers le bas ; `apres` : « Aux bornes ouvertes, les limites ; elles ne sont pas atteintes. 0 est dans ]−∞ ; 2[ : f(x) = 0 a une solution unique dans ]0 ; +∞[. » ; `html` : SM 2023 N, Ex. 1, III-1, cité (§7.3) | « f(]0 ; +∞[) = ? » ✓ ]−∞ ; 2[ · ✗ ]−∞ ; 2] (+6) · ✗ ]0 ; 2[ (+4). Indices : (+6) « 2 est une limite en +∞. Existe-t-il x tel que 2 − 1/x = 2 ? » ; (+4) « 0 est une borne de l'intervalle de départ, pas une valeur de f. Que devient f(x) quand x → 0⁺ ? » |
| 15 `rappel` · V (pause, A8) · jeu `sentier` | texte : « mi-parcours : c'est le bon moment pour une pause, puis un rappel ». Le sentier, sans lecture. La question porte sur la partie 3, pas sur l'écran. | `apres` : « k doit être entre f(a) et f(b), dans un ordre ou dans l'autre. Le théorème ne dit pas combien de solutions. » | « f est continue sur [−1 ; 2], f(−1) = 3 et f(2) = −4. Pour f(x) = 0 sur [−1 ; 2], le théorème garantit… » ✓ au moins une solution · ✗ exactement une solution (B-2) · ✗ rien : il demande f(−1) < f(2) (+5) |

### Partie 6 · Situer la solution (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `auxiliaire` · Q (`sexp 1.2.3`, `sm 1.2.4`) · jeu `fx` | « Situer la solution » ; « f(x) = x » / « f continue sur [0 ; 1] » ; points (0 ; 0,5) et (1 ; 0,2), **ni courbe ni droite y = x**. Texte : f est continue sur [0 ; 1], f(0) = 0,5, f(1) = 0,2. On veut montrer que l'équation f(x) = x a une solution dans [0 ; 1]. | la courbe de f, la droite y = x, leur croisement (α ; α) ; `apres.tex` : g(x) = f(x) − x ; g(0) = 0,5 > 0 ; g(1) = −0,8 < 0 ; `html` : SM 2025 N, Ex. 1, II 2-b et 2-c, cités (§7.3) | « On applique le théorème… » ✓ à g(x) = f(x) − x, avec la valeur 0 · ✗ à f, avec la valeur k = x (+10) · ✗ à f, avec la valeur 0 (+11). Indices : (+10) « Dans le théorème, k est un nombre fixé. Ici, x change : ramène tout d'un côté. » ; (+11) « f(x) = 0 n'est pas l'équation demandée. Laquelle équivaut à f(x) = x ? » |
| 17 `signe` · Q (`sexp 1.2.3`, `sm 1.2.4`) · jeu `sgn` | « Le signe » / « g continue sur ℝ » ; le point (α ; 0) étiqueté α, **aucune courbe**. Texte : g est continue et strictement décroissante sur ℝ, et g(α) = 0. | la courbe, puis « + » à gauche de α, « − » à droite ; `apres.tex` : tableau de signe ; `html` : « g(x) > 0 équivaut à x < α : une inéquation résolue sans connaître α. » | « Pour x < α, g(x) est… » ✓ strictement positif · ✗ strictement négatif (+12) · ✗ de signe inconnu sans la formule (I-int). Indices : (+12) « x < α et g décroît : compare g(x) et g(α). » ; (I-int) « La stricte décroissance suffit : x < α donne g(x) > g(α). Que vaut g(α) ? » |
| 18 `encadrer` · Q (`sexp 1.2.3`, `1.2.4` ; `sm 1.2.4`) · jeu `g3` | « Encadrer α » / « g(x) = x³ + x − 1 » ; fenêtre x ∈ [0 ; 1] ; points (0 ; −1), (0,6 ; −0,184), (0,7 ; 0,043), (1 ; 1), **aucune courbe**. Texte : g est continue et strictement croissante sur [0 ; 1], g(0) = −1, g(1) = 1 : g(x) = 0 a une solution unique α dans ]0 ; 1[. Et g(0,6) = −0,184, g(0,7) = 0,043. | la courbe, la bande [0,6 ; 0,7], α marqué ; `apres` : « g(0,6) < 0 < g(0,7), g continue et strictement croissante : 0,6 < α < 0,7. » ; `html` : SExp 2020 N, problème, 6, cité (§7.3) | « Donc… » ✓ 0,6 < α < 0,7 · ✗ −0,184 < α < 0,043 (+4) · ✗ 0 < α < 0,6 (I-moit). Indices : (+4) « −0,184 et 0,043 sont des valeurs de g. α est une abscisse : entre quelles abscisses g change-t-elle de signe ? » ; (I-moit) « g(0) et g(0,6) sont tous deux négatifs. Où le signe change-t-il ? » |

### Partie 7 · Retour à l'énigme (scène `courbe`, jeu `sentier`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `retour-sentier` · D puis Q | entièrement rédigée au §5.3 | | |
| 20 `retour-combien` · P | les deux courbes (r = 2), le croisement de 13 h 22. Texte : « Un instant existe. Combien peut-il y en avoir ? » | `seq` : `dt` 0 → 1, la courbe du premier jour prend un demi-tour (vers 14 h 30, il redescend chercher un objet oublié) ; trois croisements marqués. `apres` : « Avec un demi-tour, trois instants. S'il avance sans cesse les deux jours, d est strictement croissante : un seul. Le théorème donne au moins un ; la stricte monotonie, au plus un. » | « Des instants où il est au même endroit les deux jours, il y en a… » « un seul, quoi qu'il fasse en route » (B-2) · « un seul, s'il avance sans cesse, sans demi-tour » · « un seul, s'il garde la même vitesse » (+1). Leurre principal B-2 |

### Partie 8 · Au bac (§7 ; scène `courbe`, jeux `bac21e`, `bac24` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `bac` · Q | « Au bac » ; scène : titre « Bac 2021, session normale », sous-titre « Exercice 1, question 2 », axes sans courbe ; panneau : la question citée (§7.1) et l'encadré « admis ici ». | `apres` : « On ramène l'équation à h(x) = 0, puis on vérifie les hypothèses du théorème. » | « Premier geste ? » ✓ poser h(x) = e^{2x} + eˣ + 4x et dire que h est continue sur [−1, 0] · ✗ poser t = eˣ et résoudre, comme en 1-a (+13) · ✗ calculer h(−1) et h(0), puis conclure (B-c). Indices : (+13) « La question demande une solution, pas sa valeur. Et 4x ne s'écrit pas avec t. » ; (B-c) « Des signes contraires suffisent-ils ? Repense à la fonction qui saute. » |
| 22 `bac-calc` · D commenté, une ligne choisie | les lignes 1 et 2 du §7.1 ; barème 0,5 cité | lignes 4 et 5 ; la courbe de h, son croisement vers −0,32 (sans valeur affichée) | « La ligne suivante ? » (ligne 3) ✓ h(−1) = e^{−2} + e^{−1} − 4 < 0 · ✗ h(−1) = e^{−2} + e^{−1} + 4 > 0 (S-1) · ✗ h(−1) = e² + e − 4 > 0 (+18). Indices : (S-1) « 4x en x = −1 vaut combien ? » ; (+18) « e^{2x} en x = −1, c'est e à quelle puissance ? » |
| 23 `bac-2` · Q | titre « Bac 2024, session normale », sous-titre « Problème, partie II, question 3-c » ; panneau : la définition de f et 3-c cités, le tableau de 3-b (supposé traité), l'encadré (§7.2) ; la ligne 1 écrite ; **f non tracée**. | `apres` : la ligne 3, f(0) = 1 − ln 1 = 1 > 0 | « La ligne de f(−1) ? » ✓ f(−1) = −ln(1 + e^{−1}) < 0, car 1 + e^{−1} > 1 · ✗ f(−1) = −ln(e^{−1} − 1) : f n'est pas définie en −1 (S-1) · ✗ f(−1) = −ln(1 + e^{−1}) > 0, car 1 + e^{−1} > 0 (+19). Les deux leurres concluent faux (B3) |
| 24 `bac-2-mono` · Q | les trois premières lignes écrites. | `apres` : « 3-b : f′(x) > 0 sur ]−∞, 1[ ; [−1, 0] en fait partie. » | « La ligne de la monotonie ? » ✓ [−1, 0] ⊂ ]−∞, 1] : f est strictement croissante sur [−1, 0] · ✗ f change de sens en 1 : f n'est pas monotone sur [−1, 0] (+15) · ✗ f′(1) = 0 : f n'est pas strictement croissante sur [−1, 0] (+14). Indices : (+15) « La question porte sur [−1, 0]. 1 est-il dans cet intervalle ? » ; (+14) « Sur [−1, 0], quel est le signe de f′ ? » |
| 25 `bac-2-fin` · Q | les quatre lignes écrites. | f tracée sur [−1, 0], croisement α marqué (sans valeur) ; barème 0,75 cité | « La conclusion ? » ✓ solution unique α ; f(−1) ≠ 0 et f(0) ≠ 0, donc α ∈ ]−1, 0[ · ✗ solution unique α dans [−1, 0], peut-être α = −1 (+16) · ✗ solution unique α = −1/2, le milieu de ]−1, 0[ (I-mil). Les deux leurres concluent faux (B3) |

### Partie 9 · SM : la dichotomie (scène `courbe`, jeu `g3`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `dicho-moitie` · Q (`sm 1.2.5`) | « SM : la dichotomie » ; « Couper en deux » / « g(x) = x³ + x − 1 sur [0 ; 1] » ; points (0 ; −1), (1 ; 1), (0,5 ; −0,375), **aucune courbe**. Texte : « Filière SM. En PC et SVT, ce n'est pas à ton programme. » ; bouton « Passer à la suite → » ; « Pour approcher α, coupe [0 ; 1] en deux : g(0,5) = −0,375. » | la bande [0,5 ; 1] ; `apres` : « On garde la moitié où le signe change, et l'on recommence : c'est la méthode de [[dichotomie\|dichotomie]]. » | « Que faire ? » ✓ on garde [0,5 ; 1] · ✗ on garde [0 ; 0,5] (I-moit) · ✗ on s'arrête : α ≈ 0,5 (I-mil). Indices : (I-moit) « g(0) et g(0,5) sont négatifs tous les deux. Où le signe change-t-il ? » ; (I-mil) « 0,5 est le milieu, pas α : g(0,5) ≠ 0. » |
| 27 `dicho-curseur` · M · `ctl:'n'` | la bande [0,5 ; 1] ; curseur « étape n » de 1 à 7 ; `need` : n = 7 atteint, ou « Montre-moi ». Texte : « Pousse jusqu'à une largeur inférieure à 0,01. » | à chaque cran : le milieu, le signe de g(m), la moitié gardée, la fenêtre resserrée ; lectures « [a ; b] » et « largeur 1/2ⁿ = … » (§9.1). À n = 7 : 0,6797 < α < 0,6875, largeur 0,0078. `fort` : « Chaque coupe divise la largeur par 2. » | (manipulation) |
| 28 `dicho-etapes` · Q | la scène à n = 7. Texte : « Sur [5 ; 7], combien de coupes faut-il pour une largeur au plus égale à 0,01 ? » | `apres.tex` : 2/2⁷ ≈ 0,0156 > 0,01 ; 2/2⁸ ≈ 0,0078 ≤ 0,01 ; `html` : « Une décimale de plus demande trois ou quatre coupes : 2³ = 8 < 10 < 16 = 2⁴. » | ✓ 8 · ✗ 7 (I-prec) · ✗ 2 (+17). Indices : (7) « La largeur de départ est 7 − 5 = 2, pas 1. » ; (2) « Une coupe divise la largeur par 2, pas par 10. » |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 29 `q1` · V · copie fautive | « Une copie : “f est continue sur [0 ; 2], f(0) = −1 et f(2) = 3, donc f(x) = 0 a une solution unique dans ]0 ; 2[.” Son erreur ? » | | ✓ l'unicité demande que f soit strictement monotone sur [0 ; 2] · ✗ aucune : des signes contraires donnent une solution unique (B-2) · ✗ il faut aussi f(1), pour savoir où est la solution (I-int) |
| 30 `q2` · V · copie fautive | « Une copie : “f(x) = 1/x ; f(−1) = −1 < 0 et f(1) = 1 > 0, donc 1/x = 0 a une solution dans [−1 ; 1].” Son erreur ? » | `apres` : « 1/x ne s'annule jamais. » | ✓ f n'est pas continue sur [−1 ; 1] : elle n'est pas définie en 0 · ✗ aucune : les signes sont contraires (B-c) · ✗ la solution est 0, le milieu de [−1 ; 1] (I-mil) |
| 31 `q3` · V · copie fautive | « Une copie : “f est continue et strictement décroissante sur [2 ; 5], f(2) = 7 et f(5) = 1, donc f([2 ; 5]) = [7 ; 1].” Son erreur ? » | | ✓ f décroît : f([2 ; 5]) = [1 ; 7] · ✗ aucune : on écrit f(2), puis f(5) (I-ord) · ✗ il faut ]1 ; 7[ : les bornes ne sont pas prises (+7) |
| 32 `fin` · `end` | six lignes : continue sur un intervalle : d'un seul trait ; toute valeur entre f(a) et f(b) est prise au moins une fois ; strictement monotone : une seule fois ; l'image : [f(a) ; f(b)] ou [f(b) ; f(a)] selon le sens, sinon le minimum et le maximum, et aux bornes ouvertes les limites ; f(x) = x : étudier f(x) − x ; (SM) la dichotomie garde la moitié où le signe change. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `saut` · pari de prédiction, figure-clé (étape 4)

- **Partie** : Des signes contraires. **Scène** `courbe`, `set: { f: 'saut', cb: 0, pA: 1, pB: 1 }`. Titre
  « Une fonction sur [0 ; 4] » ; sous-titre « f(0) = −2 ; f(4) = 3 ». Repère x ∈ [−0,5 ; 4,5],
  y ∈ [−3 ; 4], gradué ; les points pleins A(0 ; −2) et B(4 ; 3) ; aucune courbe. Avant : la fin de
  `sentier-curseur` (les courbes qui se croisent, les deux questions ouvertes).
- **Texte** : « f est définie sur tout l'intervalle [0 ; 4]. En 0, elle est négative ; en 4, positive. »
  Pas un mot sur la continuité : c'est ce qui manque, la révélation le montre.
- **Question** (`BET`) : « Entre 0 et 4, f s'annule… »
  1. « forcément, au moins une fois » · fb : « Ce serait vrai si la courbe se traçait sans lever le
     crayon. Rien ne l'impose ici : regarde. »
  2. « peut-être jamais » · fb : « Oui : une fonction peut sauter par-dessus 0. Il manque une
     hypothèse pour être sûr. »
  3. « forcément, une seule fois » · fb : « Ici, elle peut ne jamais s'annuler : regarde. Le nombre de
     solutions viendra plus loin. » (ne dit pas « plusieurs » : réponse de `bolzano`)
  Longueurs 29 / 17 / 26 (A5 ne vise que les questions à bonne réponse).
- **Révélation** : `cb` 0 → 1 en 1 400 ms : le morceau gauche de A à (2 ; −1,5), qui finit sur un
  cercle vide ; puis le morceau droit, du point plein (2 ; 2,5) à B ; l'étiquette « le trait se lève
  en 2 » paraît en dernier. Aucune lecture.
- **Après** (`html`) : « f(x) = −2 + x/4 si x < 2 ; f(x) = 2 + x/4 si x ≥ 2. À gauche de 2, f reste
  sous −1,5 ; à droite, au-dessus de 2,5 : elle ne vaut jamais 0. Des signes contraires aux bornes ne
  suffisent pas. »
- Conceptions : (1) **B-c**, leurre principal ; (3) B-2. Le saut revient à `bac` (indice) et à `q2`.

### 5.2 `bolzano` · pari de prédiction, histoire (étape 8)

- **Partie** : Le théorème. **Scène** `courbe`, `set: { f: 'cub', cb: 0, pA: 1, pB: 1, rv: 0 }`. Titre
  « 1817 : Bolzano » ; sous-titre « Prague, 60 pages ». A(0 ; −2), B(4 ; 3), aucune courbe. Avant :
  `entre` et son `apres`, qui dit « toute valeur entre −2 et 3 est prise », sans dire combien de fois.
- **Angle** : `entre` a fait trouver quelles valeurs sont prises ; `bolzano` demande combien de fois,
  en faisant prédire ce qu'un mathématicien a écrit (B8).
- **Texte** : « En 1817, à Prague, Bernard Bolzano publie une “démonstration purement analytique” de ce
  que tu viens de voir. » « Son titre dit qu'entre deux valeurs qui donnent des résultats de signes
  opposés, l'équation a… »
- **Question** (`BET`) : « Le mot qui manque : … racine réelle. »
  1. « exactement une » · fb : « C'est ce qu'on croit souvent. Bolzano écrit “wenigstens eine” : au
     moins une. Une courbe d'un seul trait peut couper l'axe plusieurs fois. »
  2. « au moins une » · fb : « Oui : “wenigstens eine reelle Wurzel”, au moins une racine réelle. Le
     théorème promet qu'il en existe, pas combien. »
  3. « au plus une » · fb : « “Au plus une” interdirait d'en avoir deux. Bolzano dit l'inverse : il y
     en a au moins une, peut-être plusieurs. »
- **Révélation** : `rv` 0 → 1 : sous le titre, « wenigstens eine reelle Wurzel » ; `rv` 1 → 2 : « au
  moins une racine réelle » ; puis `cb` 0 → 1 : la cubique de A à B ; puis ses trois points sur l'axe
  et l'étiquette « 3 solutions ».
- **Après** (`html`) : « Bolzano, *Rein analytischer Beweis des Lehrsatzes…* (Prague, 1817). Le titre
  allemand finit par “wenigstens eine reelle Wurzel der Gleichung liege” : qu'il se trouve au moins une
  racine réelle de l'équation. » (traduction de la leçon, d'après la traduction anglaise de Russ, §9.2)
- Conceptions : (1) **B-2**, leurre principal ; (3) B-2 retourné (existence et unicité échangées). Le
  pari revient à `retour-combien`.

### 5.3 `retour-sentier` · dérivation avec une ligne choisie (étape 19)

- **Partie** : Retour à l'énigme. **Scène** `courbe`, `set: { f: 'sentier', r: 2, cb: 1, c2: 1,
  croise: 0, dt: 0 }` : les deux courbes, sans le croisement marqué. Avant : `encadrer`.
- **Texte** (dépend du pari `sentier-pari`) : « Deux questions restaient : pourquoi forcément ? combien
  de fois ? » puis, selon le pari : (0) « Tu avais parié qu'il existe, quel que soit son rythme : voici
  pourquoi. » ; (1) « Tu avais parié qu'il faudrait la même vitesse : au curseur, les rythmes étaient
  tous différents. Voici pourquoi. » ; (2) « Tu avais parié sur la chance : voici pourquoi il n'en faut
  pas. » ; sinon « Voici pourquoi. »
- **`deriv`** :
  1. d(t) = m(t) − n(t) · r : « m(t) et n(t) : sa distance au village à l'heure t, le premier et le
     second jour »
  2. d(8) = 0 − 12 < 0 et d(17) = 12 − 0 > 0 · r : « à 8 h, il part du village le premier jour, du
     refuge le second »
  3. d est continue sur [8 ; 17] · r : « on ne se téléporte pas : m et n sont continues, leur
     différence aussi »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 3ᵉ ligne) : « La conclusion ? »
  1. ✓ « il existe t dans ]8 ; 17[ tel que d(t) = 0, donc m(t) = n(t) » · fb : « Oui : 0 est entre d(8)
     et d(17), et d est continue sur [8 ; 17]. C'est le théorème des valeurs intermédiaires. »
  2. ✗ « d(12,5) = 0 : ils se croisent à 12 h 30, au milieu de la journée » · fb : « Le théorème dit
     qu'un instant existe, pas lequel. Au rythme du curseur, c'était 13 h 22. » · indice : « Le théorème
     donne-t-il la valeur de t, ou seulement son existence ? »
  3. ✗ « il existe t tel que d(t) = 0, si les deux vitesses sont égales » · fb : « Aucune vitesse
     n'entre dans les trois lignes : seules comptent la continuité et les signes. » · indice : « Quelle
     ligne parle de vitesse ? »
  Longueurs 62 / 63 / 59.
- **Après** : `croise` 0 → 1, le croisement marqué « 13 h 22 » ; `fort` : « Quel que soit son rythme :
  un instant où il est au même endroit les deux jours. »
- Conceptions : (2) I-mil ; (3) +1. Retour au pari `sentier-pari` (+1). Le « combien » passe à
  `retour-combien`.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/limites-continuite/items.yaml` (I-, préfixe `mc.math.maths_limites_continuite.`) ;
bible A2 (B-) ; `content/maths/suites-numeriques/items.yaml` (`mc.math.sma_suites_numeriques.tvi-sans-stricte-monotonie`,
l. 103) ; leçon A (I-dc, I-lat) ; ajoutées ici (+). **L'id `tvi-hypotheses-ou-conclusion-mal-cernees`
porte six faces** (sa description l. 209-222) : on les distingue par une lettre, pour que chaque face ait
son étape. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| B-2 | le théorème donne l'unicité | bible A2 ; items `tvi-hypotheses…` (« conclut à l'unicité… sans avoir vérifié la stricte monotonie ») ; suites `tvi-sans-stricte-monotonie` | `bolzano` (pari, principal), `rappel`, `retour-combien` (pari, principal), `q1` ; gabarits 2, 5 |
| B-c | des signes contraires suffisent ; la continuité oubliée | bible A2 ; items `tvi-hypotheses…` (« ignore que la continuité doit être vérifiée ») | `saut` (pari, principal), `bac`, `q2` ; gabarit 1 |
| I-k | k pris hors de [f(a) ; f(b)] | items `tvi-hypotheses…` (« applique le théorème à une valeur k qui n'est pas comprise entre f(a) et f(b) ») | `entre` (−3) ; gabarit 1 |
| I-int | il faudrait une valeur intérieure, ou la formule | items `tvi-hypotheses…` (« pense qu'il faut connaître la valeur de f en un point intérieur ») | `unique-tab`, `signe`, `q1` ; gabarit 1 |
| I-mil | le milieu pris pour la solution | items `tvi-hypotheses…` (« le milieu pris pour la solution elle-même ») | `retour-sentier`, `bac-2-fin`, `dicho-moitie`, `q2` ; gabarit 6 |
| I-prec | une précision plus fine que la largeur ; les coupes mal comptées | items `tvi-hypotheses…` (« une précision plus fine que la largeur ») ; LIMCONT-40 (items.yaml l. 299-301) | `dicho-etapes` (7) ; gabarit 6 |
| I-ord | l'ordre des bornes de l'image recopié | items `image-segment-ordre-des-bornes-recopie` | `image-dec`, `image-bosse` ([0 ; 4]), `q3` ; gabarit 3 |
| I-ext | l'extremum intérieur oublié | items `image-segment-extremum-interieur-oublie` | `image-bosse` ; gabarit 3 |
| I-moit | la moitié gardée est celle où le signe ne change pas | items `dichotomie-moitie-sans-changement-de-signe` | `encadrer`, `dicho-moitie` ; gabarits 4, 6 |
| I-dc, I-lat | continuité en un point mal appliquée | leçon A | `sav-test` |
| +1 | une rencontre à la même heure est une coïncidence ; il faudrait la même vitesse | ajoutée ; c'est la réponse que Koestler dit recevoir (§9.2, [S]) | `sentier-pari` (principal), `retour-sentier`, `retour-combien` |
| +2 | une courbe « croissante en gros » prise pour strictement croissante | ajoutée | `strict` |
| +3 | croissante et strictement croissante confondues (le palier) | ajoutée | `strict` |
| +4 | images et antécédents confondus | ajoutée | `entre` (3,5), `image-ouvert` (]0 ; 2[), `encadrer` ; gabarits 1, 3, 4 |
| +5 | le théorème lu comme exigeant f(a) < f(b) | ajoutée | `rappel` ; gabarit 1 |
| +6 | une limite en une borne ouverte prise pour une valeur atteinte | leçon A (+5) transposée | `image-ouvert` ; gabarit 3 |
| +7 | les bornes d'un segment exclues de son image | ajoutée | `image-dec`, `q3` ; gabarit 3 |
| +8 | un quotient dit continu sans regarder où il est défini | ajoutée | `boite` ; gabarit 1 |
| +9 | chaque morceau est continu, donc la fonction l'est | ajoutée, voisine de I-dc | `boite` |
| +10 | f(x) = x traité comme f(x) = k, avec k = x | ajoutée | `auxiliaire` ; gabarit 5 |
| +11 | f(x) = x remplacé par f(x) = 0 | ajoutée | `auxiliaire` ; gabarit 5 |
| +12 | le signe de part et d'autre de α lu sans le sens de variation | ajoutée | `signe` ; gabarit 4 |
| +13 | chercher la solution exacte au lieu d'appliquer le théorème | ajoutée, voisine d'items (« pense que le TVI exige une expression algébrique explicite ») | `bac` |
| +14 | une dérivée nulle en un point hors de l'intervalle crue interdire la stricte monotonie | ajoutée | `bac-2-mono` ; gabarit 2 |
| +15 | la monotonie lue sur tout l'ensemble de définition au lieu de l'intervalle | ajoutée | `bac-2-mono` ; gabarit 2 |
| +16 | la solution placée peut-être en une borne (intervalle ouvert non justifié) | ajoutée | `bac-2-fin` ; gabarit 2 |
| +17 | une coupe en deux par décimale | ajoutée (bible : « compter les étapes pour gagner une décimale (≈ 3,3 étapes) ») | `dicho-etapes` ; gabarit 6 |
| +18 | un exposant négatif perdu (e^{−2} lu e²) | ajoutée | `bac-calc` |
| +19 | ln u > 0 lu pour u > 0 | ajoutée (relève de la leçon logarithme) | `bac-2` |
| +20 | la flèche d'un tableau de variations non lue comme stricte monotonie | ajoutée | `unique-tab` ; gabarit 2 |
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

**Encadré « admis ici »** (hors de l'énoncé, ainsi titré) : « Tu verras la fonction exponentielle plus
tard. Ici, il suffit de : x ↦ eˣ est continue sur ℝ ; e⁰ = 1 ; 0 < eˣ < 1 si x < 0 ;
e^{2x} = (eˣ)². »

- `bac` : le premier geste (Q, §4).
- `bac-calc` (D commenté, une ligne choisie, B3) :
  1. on pose h(x) = e^{2x} + eˣ + 4x · r : l'équation s'écrit h(x) = 0
  2. h est continue sur [−1, 0] · r : x ↦ e^{2x} (composée de x ↦ 2x et de exp) et x ↦ eˣ sont
     continues, x ↦ 4x aussi ; une somme de fonctions continues est continue (`sm 1.2.2`)
  3. **choisie** : h(−1) = e^{−2} + e^{−1} − 4 < 0 · r : e^{−2} < 1 et e^{−1} < 1, donc h(−1) < 1 + 1 − 4
  4. h(0) = 1 + 1 + 0 = 2 > 0 · r : e⁰ = 1
  5. 0 est entre h(−1) et h(0), h est continue sur [−1, 0] : d'après le théorème des valeurs
     intermédiaires (TVI), l'équation admet au moins une solution dans [−1, 0]
  Barème : « question 2 : 0,5 point (barème imprimé du sujet) ». Les deux leurres de la ligne 3
  concluent h(−1) > 0, donc « pas de changement de signe » : faux (B3).

**La continuité oubliée n'est pas un leurre de ligne ici** : une copie sans continuité conclut juste (une
solution existe), ce que B3 interdit. Elle est affrontée à `saut`, `bac` et `q2` (§10 point 9).

### 7.2 Le second exemple, que l'élève complète : SExp 2024, session normale, problème, partie II, 3-c (0,75 point)

Statut « vérifié (corrigé sur re-lecture) » (`fonction-logarithme.md` l. 155). Texte affiché, copié de
l. 175 et 185 : « On considère la fonction numérique $f$ définie par $f(x) = x + 1 - \ln\left(e^x - x\right)$. » ;
« c) (0,75) Montrer que l'équation $f(x) = 0$ admet une solution unique dans l'intervalle $]-1, 0[$ ».
Et, pour situer, l. 184 : « b) (0,5) Etudier le signe de la fonction dérivée de $f$, puis déduire le
tableau de variations de $f$ sur $\mathbb{R}$ » (« Etudier » sans accent, comme le scan).

**Résultat de 3-b, supposé traité** (calculé par la leçon, pas cité) : f est croissante sur ]−∞, 1],
décroissante sur [1, +∞[ (f′(x) = (1 − x)/(eˣ − x), question 3-a, l. 183) ; en `tex`, deux rangées.

**Encadré « admis ici »** : « ln 1 = 0 ; ln u > 0 si u > 1 (leçon logarithme). f est continue sur ℝ
(somme et composée de fonctions continues, admis). Les questions 1-a, 3-a et 3-b sont supposées
traitées. »

Lignes : 1. f est continue sur [−1, 0] (donnée) ; 2. **choisie** (`bac-2`) f(−1) ; 3. f(0) = 1 − ln 1 = 1 > 0
(donnée) ; 4. **choisie** (`bac-2-mono`) la monotonie ; 5. **choisie** (`bac-2-fin`) la conclusion.
L'élève choisit trois lignes ; chaque leurre conclut faux (B3). Barème : « 3-c : 0,75 point (barème
imprimé du sujet) ».

### 7.3 Les questions de TVI, d'unicité et d'image, telles qu'elles tombent (sujets transcrits, statut « vérifié »)

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2021 N, Ex. 1, 2 (0,5) | « Montrer que l'équation $e^{2x} + e^x + 4x = 0$ admet une solution dans l'intervalle $[-1, 0]$ » | `limites-continuite.md` l. 116 | §7.1 ; gabarit 1 |
| SExp 2024 N, problème, II 3-c (0,75) | « Montrer que l'équation $f(x) = 0$ admet une solution unique dans l'intervalle $]-1, 0[$ » | `fonction-logarithme.md` l. 185 | §7.2 ; gabarit 2 |
| SExp 2020 N, problème, 6 (0,5) | « Montrer que l'équation $f(x) = 0$ admet une solution unique $\alpha$ telle que $2 + \ln 3 < \alpha < 2 + \ln 4$ » | `fonction-exponentielle.md` l. 98 | `encadrer` (`html`) ; gabarit 4 |
| SExp 2021 N, problème, 7-a (0,5) | « Montrer que la fonction $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ qu'on déterminera. » | `fonction-logarithme.md` l. 100 | gabarit 3 (J est une image) |
| SExp 2024 N, problème, II 5-a (0,5) | « Montrer que $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ que l'on déterminera. *(Il n'est pas demandé de déterminer $g^{-1}(x)$)* » | `fonction-logarithme.md` l. 193 | gabarit 3 |
| SExp 2022 N, problème, 7-a (0,5) | « Montrer que la fonction $f$ admet une fonction réciproque $f^{-1}$ définie sur $\mathbb{R}$ » | `fonction-exponentielle.md` l. 146 | gabarit 3 (image ℝ par les limites) |
| SM 2019 N, Ex. 4, I 2-c (0,5) | « Montrer qu'il existe un unique réel $\alpha$ dans l'intervalle $\left]\dfrac{3}{2},2\right[$ tel que $f(\alpha) = 0$ *(On prendra $e^{\frac{3}{2}} = 4,5$)* » | `fonction-exponentielle.md` l. 29 | gabarit 2 |
| SM 2021 N, Ex. 1, II 1-a (0,5) | « Montrer que l'équation $f_0(x) = x$ admet une unique solution $\alpha$ dans $\mathbb{R}$ » | `_incoming/maths-sm-2021-n.md` l. 386 | gabarit 5 |
| SM 2021 N, Ex. 1, III 1-a (0,5) | « Montrer que pour tout entier $n \ge 2$, il existe un unique réel $x_n$ solution de l'équation $f_n(x) = 0$ » | idem, l. 400 | gabarit 5 (variante x_n) |
| SM 2022 N, Ex. 1, C-1 (0,5) | « Montrer qu'il existe un unique réel $\alpha \in\, ]0\,;1[$ tel que $f(\alpha) = \alpha$. » | `_incoming/maths-sm-2022-n.md` l. 180 | `auxiliaire` ; gabarit 5 |
| SM 2023 N, Ex. 1, III-1 (0,5) | « Montrer que l'équation d'inconnue $x$ : $f(x) = 3x$, admet une unique solution $\alpha$ dans $]0, +\infty[$. » | `_incoming/maths-sm-2023-n.md` l. 160 | `image-ouvert` (`html`) ; gabarit 5 |
| SM 2024 N, Ex. 1, 7 (0,5) | « Montrer que l'équation $f(x) = x - 1$ admet une unique solution $a$ dans $]1,2[$. » | `_incoming/maths-sm-2024-n.md` l. 172 | gabarit 5 |
| SM 2025 N, Ex. 1, II 2-b (0,25), 2-c (0,5) | « Montrer que la fonction $g : x \mapsto g(x) = f(x) - x$ est strictement décroissante sur $\mathbb{R}$ » ; « En déduire qu'il existe un unique réel $\alpha \in\, \left]0\,;\dfrac{1}{2}\right[$ tel que : $f(\alpha) = \alpha$ » | `_incoming/maths-sm-2025-n.md` l. 208, 210 | `auxiliaire` (`html`) ; gabarit 5 |
| SM 2017 N, Ex. 4, partie 3, 1-a (0,5) | « Montrer que pour tout entier naturel non nul $n$, il existe un nombre réel strictement positif unique $a_n$ tel que : $f(a_n) = e^{-\frac{1}{n}}$ » | `_incoming/maths-sm-2017-n.md` l. 243 | gabarit 5 (f(x) = λ par l'image) |
| SM 2023 R, Ex. 1, II 2-a (0,5) | « Montrer que pour tout entier $n$ non nul, il existe un unique réel $x_n \in\, ]1; e[$ tel que : $f_n(x_n) = 1$ » | `_incoming/maths-sm-2023-r.md` l. 105 | gabarit 5 (variante x_n) |
| SM 2024 R, Ex. 1, 3-a (0,5) | « Montrer que pour tout $n \geq 2$, il existe un unique réel $\alpha_n \in\ ]1;2[$ tel que : $f_n(\alpha_n) = 0$ » | `_incoming/maths-sm-2024-r.md` l. 104 | gabarit 5 (variante x_n) |

**Ce qu'on ne trouve pas** : aucune question de dichotomie dans les sujets transcrits (recherche
« dichotom » dans `docs/sujets/` : aucune réponse) ; la forme « vérifier que 1,2 < α < 1,3 » de la bible
n'apparaît pas telle quelle (la plus proche : SExp 2020 N, 6) ; aucune question SExp « déterminer
f([a, b]) » isolée, l'image n'y tombe que par la réciproque (J). Aucune phrase sur ce que « le correcteur »
fait.

---

## 8. Les exercices générés (`components/pilote/exercices/tvi.js`), six gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Formulations** : celles des sujets (« Montrer que l'équation … admet une
solution unique dans … », « Montrer qu'il existe un unique réel α … tel que … », « … définie sur un
intervalle J qu'on déterminera »). **Rejet** : tirage rejeté si un leurre égale la réponse ou un autre
leurre (10⁻⁹ près), si une valeur testée annule g à 10⁻³ près (signe illisible), si la solution tombe au
milieu de l'intervalle à 0,02 près (le leurre I-mil retomberait juste). **Saisie** : les réponses sont
des intervalles, des encadrements ou des lignes : QCM partout, sauf le nombre de coupes (entier).
**Niveaux** : H1, H2, H3 des cadres (`maths-sexp.yaml` l. 23-25, `maths-sm.yaml` l. 21-23), poids comme la
leçon A (SExp 50 / 35 / 15 ; SM 40 / 40 / 20) ; classement [DÉDUIT], à relire.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `tvi-existence` | H1 | f polynôme de degré 2 ou 3 (coefficients entiers dans {−5…5}) ou quotient (αx + β)/(x − c) ; [a ; b] à bornes entières, b − a ∈ {1, 2, 3} ; une fois sur quatre, c ∈ ]a ; b[ (f non continue) ; k tiré entre f(a) et f(b), ou hors, ou entre a et b seulement. « L'équation f(x) = k admet-elle une solution dans [a ; b] ? » Réponse : « au moins une, par le théorème » ou « le théorème ne s'applique pas », avec la raison | `sexp 1.2.3` ; `sm 1.2.2`, `1.2.4` | « au moins une » quand c ∈ ]a ; b[ (B-c, +8) ; k hors de [f(a) ; f(b)] accepté (I-k) ; k entre a et b (+4) ; « rien, f(a) > f(b) » (+5) ; « une seule » (B-2). **Rejet** : f(a) = k ou f(b) = k |
| 2 | `tvi-unicite` | H2 | (a) f(x) = x³ + px + q, p ∈ {1…5}, q ∈ {−9…9}∖{0}, racine dans ]m ; m + 1[, m entier ; (b) un tableau de variations donné (deux sens), l'intervalle dans un seul sens, une borne où f′ s'annule hors de l'intervalle (forme 2024 N, 3-c ; SM 2019 N, I 2-c). « Montrer que l'équation f(x) = 0 admet une solution unique dans ]m ; m + 1[ » : l'élève choisit trois lignes (valeur en une borne, monotonie, conclusion) | `sexp 1.2.4` ; `sm 1.2.3`, `1.2.4` | signe perdu en une borne négative (S-1) ; « pas monotone, f change de sens ailleurs » (+15) ; « f′ s'annule en une borne : pas strictement » (+14) ; « au moins une, sans savoir combien » (+20) ; « peut-être en une borne » (+16) ; « α = milieu » (I-mil) |
| 3 | `image-intervalle` | H1 (a), H2 (b, c) | (a) f continue strictement monotone sur [a ; b], f(a) et f(b) donnés (sens tiré) ; (b) q(x) = (x − s)² + t sur [a ; b], s ∈ ]a ; b[ entier ou demi-entier ; (c) f continue strictement monotone sur un intervalle ouvert ou non borné, limites aux bornes données (forme « J qu'on déterminera », 2021 N 7-a, 2024 N II 5-a, 2022 N 7-a) | `sexp 1.2.2` ; `sm 1.2.3` | bornes dans l'ordre de a, b (I-ord) ; extremum intérieur oublié (I-ext) ; maximum lu à droite (I-ord) ; segment ouvert (+7) ; borne fermée là où c'est une limite (+6) ; borne de départ recopiée (+4). **Rejet** : (b) f(a) = f(b) ; s à une borne |
| 4 | `encadrer-signe` | H2 | g(x) = x³ + px + q ou −(x³ + px + q), racine α ; deux décimales consécutives d/10, (d + 1)/10 encadrant α, g affiché à trois décimales ; (a) l'encadrement de α ; (b) le signe de g sur ]−∞ ; α[ ; (c) l'ensemble des solutions de g(x) > 0 | `sexp 1.2.3`, `1.2.4` ; `sm 1.2.4` | l'encadrement par les valeurs de g (+4) ; la moitié de même signe (I-moit) ; le signe lu sans le sens (+12) ; « sans formule, rien » (I-int) |
| 5 | `equation-auxiliaire` | H2 (a), H3 (b) | (a) f(x) = x sur [a ; b] : f donnée (par exemple 1/(x + 1), (x + 2)/(x + 1), 0,5 − 0,3x²), g = f − x strictement décroissante ; « Montrer qu'il existe un unique réel α ∈ ]a ; b[ tel que f(α) = α » (forme SM 2022 N C-1, 2025 N II 2-c) ; (b) sans découpage : f(x) = λ ou f(x) = mx sur un intervalle ouvert ou non borné, par la stricte monotonie et les limites (forme SM 2023 N III-1, 2017 N 3-1a), ou, une fois sur trois, « pour tout n ≥ 1, il existe un unique x_n ∈ ]0 ; 1[ tel que x³ + nx − 1 = 0 » (forme SM 2021 N III-1a, 2023 R II 2-a, 2024 R 3-a ; existence et unicité seulement) | `sexp 1.2.4` ; `sm 1.2.3`, `1.2.4` | k = x (+10) ; f(x) = 0 (+11) ; unicité sans monotonie (B-2) ; borne de l'image fermée là où c'est une limite (+6). **Rejet** : g(a) ou g(b) = 0 |
| 6 | `dichotomie` (`filieres: ['SM']`) | H1 (a), H2 (b, c) | g polynôme sur [a ; b], g(a)g(b) < 0 ; (a) g(m) donné : la moitié à garder ; (b) largeur b − a ∈ {1, 2, 3}, précision ε ∈ {10⁻¹, 10⁻², 10⁻³} : n = le plus petit entier tel que (b − a)/2ⁿ ≤ ε ; (c) l'intervalle après n coupes : ce qu'on peut affirmer | `sm 1.2.5` | la moitié de même signe (I-moit) ; le milieu pris pour α (I-mil) ; largeur de départ comptée 1 (I-prec) ; une coupe par décimale (+17) ; précision annoncée plus fine que la largeur (I-prec). **Rejet** : (b) b − a = 1 quand le leurre I-prec retomberait juste |

Toutes les capacités déclarées sont enseignées (B7) ; `sm 1.2.6`-`1.2.7` ne sont pas déclarées (§10
point 5). **Renvois de `fin`** : continuité et hypothèses → 1 ; unicité → 2 ; image → 3 ; signe et
encadrement → 4 ; f(x) = x → 5 ; dichotomie (SM) → 6.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Énigme** (`sentier`) : u = (t − 8)/9 ; premier jour m(u) = 12(3u² − 2u³) (strictement croissante sur
]0 ; 1[, m′ = 72u(1 − u)) ; second jour n_r(u) = 12(1 − u^r). Croisements (calculés ici par
dichotomie à la main, le code les refait) : r = 2 : 4u² − 2u³ = 1, u ≈ 0,597, t ≈ 13,37 h (13 h 22),
n ≈ 7,72 km ; r = 4 : u ≈ 0,691, t ≈ 14,22 h (14 h 13), ≈ 9,27 km ; r = 0,5 : u ≈ 0,407, t ≈ 11,66 h
(11 h 40), ≈ 4,34 km. **r = 1 est exclu** : le croisement tombe exactement à 12 h 30 et 6 km (milieu),
ce qui nourrirait I-mil. Leurre de `retour-sentier` « 12 h 30 » : faux pour r = 2. **Demi-tour**
(`retour-combien`) : m₂(u) = m(u) − 6 exp(−((u − 0,75)/0,05)²), avec r = 2 ; d₂ = m₂ − n₂ :
d₂(0,65) ≈ +1,58 ; d₂(0,72) ≈ −0,26 ; d₂(0,75) ≈ −1,13 ; d₂(0,77) ≈ +0,39 ; trois croisements, u ≈ 0,60,
0,715, 0,765 (vers 13 h 22, 14 h 26, 14 h 53). Le code vérifie qu'il y en a exactement trois et que
0 ≤ m₂ ≤ 12.

**Figure-clé** : `saut` f = −2 + x/4 (x < 2), 2 + x/4 (x ≥ 2) : f(0) = −2, f(4) = 3, ne s'annule pas.
`lisse` et `mono` : s(x) = −2 + 5(x/4)^{1,5}, strictement croissante ; s = −1 en x ≈ 1,368 (`entre`),
s = 0 en x ≈ 2,171. `entre` : −1 ∈ [−2 ; 3] ∖ [0 ; 4] ; 3,5 ∈ [0 ; 4] ∖ [−2 ; 3] ; −3 hors des deux.
`cub` : a(x − 0,5)(x − 1,8)(x − r₃) par A et B : a·0,9·r₃ = 2 et a·7,7·(4 − r₃) = 3, d'où a ≈ 0,6530,
r₃ ≈ 3,4033 ; f(0) ≈ −2,000, f(4) ≈ 3,000 ; bosses ≈ +0,63 (x ≈ 1,1) et ≈ −0,91 (x ≈ 2,7).
`tab` : 4 − 6(x/3)^{1,3}, = 1 en x ≈ 1,76. `dec` : 5 − 6((x − 1)/3)^{0,8}. `parab` : 9, 0, 4.
`ouv` : 2 − 1/x, zéro en 0,5. `fx` : 0,5 − 0,3x², croise y = x en x ≈ 0,4415 ; g(1) = −0,8.
`sgn` : 1,2 − x − 0,1x³, α ≈ 1,0756.

**g(x) = x³ + x − 1** (`encadrer`, partie 9) : g(0) = −1 ; g(1) = 1 ; g(0,5) = −0,375 ; g(0,6) = −0,184 ;
g(0,7) = 0,043 ; α ≈ 0,68233. Dichotomie : n = 1 [0,5 ; 1] ; 2 [0,5 ; 0,75] (g(0,75) = 0,171875) ;
3 [0,625 ; 0,75] (g(0,625) ≈ −0,1309) ; 4 [0,625 ; 0,6875] (g(0,6875) ≈ 0,0125) ; 5 [0,65625 ; 0,6875]
(g ≈ −0,0611) ; 6 [0,671875 ; 0,6875] (g ≈ −0,0248) ; 7 [0,6796875 ; 0,6875] (g ≈ −0,0063), largeur
1/128 ≈ 0,0078. `dicho-etapes` : 2/2⁷ ≈ 0,0156 > 0,01 ; 2/2⁸ ≈ 0,0078 ≤ 0,01 → 8 ; leurre 7 = la réponse
pour une largeur 1.

**Bac** : `bac21e` h(−1) = e^{−2} + e^{−1} − 4 ≈ −3,497 ; leurres e^{−2} + e^{−1} + 4 ≈ 4,503 et
e² + e − 4 ≈ 6,107 (tous deux > 0, B3) ; h(0) = 2 ; zéro ≈ −0,315. `bac24` f(−1) = −ln(1 + e^{−1}) ≈
−0,313 ; leurre e^{−1} − 1 ≈ −0,632 < 0 (ln non défini) ; f(0) = 1 ; zéro ≈ −0,784 (relevé aussi dans la
vérification du sujet, « ≈ −0,78 ») ; leurre « −1/2 » faux.

**Divers** : `sav-test` lim_{1⁻} = 1 + 1 = 2, f(1) = 3 − 1 = 2. `boite` : pôle de g en 1 ∈ [0 ; 2] ;
lim_{1⁻} k = 2 ≠ k(1) = 1 ; pôle de f en 3 ∉ [0 ; 2].

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse ; aucune bonne réponse n'est
écrite avant sa question (les graduations des axes exceptées) ; les leurres de dérivation concluent faux
(B3 : `bac-calc`, `bac-2`, `bac-2-mono`, `bac-2-fin`, `retour-sentier`).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `bolzano` (pari, tag `1817`) | **Affiché** : Bernard Bolzano, Prague, 1817, 60 pages ; titre « Rein analytischer Beweis des Lehrsatzes, dass zwischen je zwey Werthen, die ein entgegengesetztes Resultat gewähren, wenigstens eine reelle Wurzel der Gleichung liege » ; traduction anglaise « Purely Analytic Proof of the Theorem, that between any two Values which give Results of Opposite Sign, there lies at least one real Root of the Equation ». La leçon n'affiche que « démonstration purement analytique », le fragment « wenigstens eine reelle Wurzel » et sa traduction « au moins une racine réelle » | S. Russ (éd.), *The Mathematical Works of Bernard Bolzano*, Oxford University Press, 2004, « Abbreviations for the Works », p. x, entrée RB ([pages liminaires, Warwick](https://www.dcs.warwick.ac.uk/bolzano/MWB/contents.pdf), lues le 2026-12-10) | [V] titre, lieu, année, pagination ; la traduction française est celle de la leçon |
| 2. l'énigme (non affichée) | Le problème du moine qui monte puis descend la montagne : Arthur Koestler, *The Act of Creation* (1964), le rapporte d'après *Scientific American* (juin 1961) et l'attribue au psychologue Karl Duncker ; ses amis mathématiciens jugeaient la rencontre « une coïncidence improbable » (d'où +1) | résumé d'une recherche ([jaist.ac.jp, notes de cours citant Koestler](https://jaist.ac.jp/~g-kampis/Lecture_One/Creativity_Studies.html)) ; le livre n'a pas été lu | [S] ; la leçon dit « situation modèle », sans nom |
| 3. aucune | Non utilisés : Cauchy, *Cours d'analyse* (1821), formulation moderne et preuve ; Simon Stevin, preuve pour les polynômes par un algorithme qui découpe l'intervalle en 10 parts ; « les auteurs antérieurs tenaient le résultat pour évident » | [Wikipédia, *Intermediate value theorem*, History](https://en.wikipedia.org/wiki/Intermediate_value_theorem) ; Stevin y est sourcé par Katz et Katz (2011), sans date pour Stevin | [S] ; Stevin aurait pu servir `dicho-etapes` (10 parts contre 2) : non affiché tant que non vérifié |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Bolzano** : le titre est lu dans Russ (2004), pas sur l'imprimé de 1817 (scan :
   [dml.cz](https://www.dml.cz/bitstream/handle/10338.dmlcz/400016/Bolzano_24-1817-1_1.pdf), non lu).
   L'orthographe « zwey Werthen », « dass » (Russ) contre « daß » (catalogues) est à fixer sur le scan ; la
   leçon n'affiche que « wenigstens eine reelle Wurzel ».
2. **L'origine de l'énigme** (Duncker, Koestler) : source secondaire ; rien n'est affiché.
3. **Stevin, Cauchy** : non affichés.
4. **La dichotomie au bac SM** : aucun sujet transcrit n'en contient ; la bible (« en SM, une ou deux
   étapes de dichotomie ») n'est pas sourcée. Les formes du gabarit 6 sont celles de l'ancienne leçon
   (LIMCONT-39, LIMCONT-40), pas d'un sujet.
5. **« Vérifier que 1,2 < α < 1,3 »** (bible) : forme non trouvée telle quelle ; `encadrer` s'appuie sur
   SExp 2020 N, 6.
6. **Les sujets SM cités viennent de `docs/sujets/_incoming/`** : chaque exercice porte « Statut :
   vérifié », et `_incoming/README.md` dit la chaîne bouclée ; mais la règle du sas veut qu'un exercice
   vérifié en sorte. À déplacer vers `docs/sujets/maths/` (hors de ce plan) avant qu'un énoncé SM soit
   affiché ; les gabarits n'en reprennent que la forme.
7. **L'image d'un intervalle ouvert par les limites** (`image-ouvert`) et **l'image d'un segment par une
   fonction continue est un segment** (`image-bosse`) : admises ; à confirmer dans le programme officiel
   (le cadre dit seulement « Déterminer l'image d'un intervalle ou d'un segment »).
8. **Les encadrés « admis ici »** (§7.1, §7.2) ne sont pas dans les sujets ; ils doivent être visiblement
   séparés de l'énoncé. Le tableau de 3-b (§7.2) est calculé par la leçon, pas cité.
9. **La définition de « strictement croissante » en 1ère Bac** : non vérifiée ; `strict` la redonne.
10. **Les transcriptions** : je me suis fié à leur statut « vérifié » ; je n'ai pas relu les scans.
11. **Les conceptions ajoutées** (+1 à +20) : sans mesure de fréquence ; +19 relève de la leçon
    logarithme.
12. **Les niveaux H1/H2/H3** des gabarits : lecture de l'auteur.
13. **390 px** : le tableau de variations en `tex`, les options longues de `bac-2` à `bac-2-fin`, les
    lectures de `dicho-curseur` (repli `table`), les deux lignes de `bolzano` sous le titre.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La dichotomie** (`sm 1.2.5`) : **choix par défaut, dans la leçon**, partie 9, trois étapes en fin de
   parcours, marquées SM, avec « Passer à la suite → » (précédent : la partie SM de `complexes-moteur.js`).
   L'autre voie, la renvoyer à une leçon SM à part, laisserait `sm 1.2.5` sans leçon : aucune autre ligne
   de la file ne la porte.
2. **La scène `courbe`** : copie adaptée lourde de `lim` (bande verticale, segment d'image, deux points
   sur deux courbes, croisement calculé, étape de dichotomie), pas un type nouveau. **Le tableau de
   variations** : un `\begin{array}` dans le panneau. Une scène `tabvar` serait un type nouveau ; je ne la
   demande pas. Si les captures à 390 px montrent que le `tex` ne tient pas, la solution sans scène
   nouvelle est de dessiner les deux points et la flèche dans `courbe` (deux points, un segment fléché).
3. **L'énigme du randonneur**, situation modèle (origine [S] non affichée) ; **Bolzano** en histoire.
4. **Les exemples du bac touchent eˣ et ln** : encadré « admis ici », comme la leçon A.
5. **L'unicité en SM** : les gabarits 2 et 5 déclarent `sm 1.2.3` et `1.2.4`, pas `sm 1.2.6`-`1.2.7`
   (enseignées en dérivation). Les déclarer en « partiel » serait plus fidèle à l'usage du bac, mais B7
   l'interdit tant que la réciproque n'est pas enseignée. À confirmer.
6. **Les suites implicites** (x_n, a_n, α_n : SM 2017 N, 2021 N, 2023 R, 2024 R) : le relecteur des suites
   les a envoyées ici. **Choix par défaut** : aucune étape ; le gabarit 5 (b) tire, une fois sur trois,
   l'existence et l'unicité de x_n à n fixé (même geste). La comparaison x_n / x_{n+1} et la limite
   restent aux suites. D'accord ?
7. **`auxiliaire`** (f(x) = x → g = f − x) gardée : cinq sujets SM transcrits l'emploient, et les suites
   s'en servent pour ℓ = f(ℓ).
8. **`image-ouvert`** gardée : elle sert SM 2023 N III-1, SM 2017 N 3-1a, SExp 2022 N 7-a et la leçon
   exponentielle (ln prend toute valeur).
9. **B3 au bac** : la continuité oubliée conclut juste, donc n'est pas un leurre de ligne ; affrontée à
   `saut`, `bac` (premier geste) et `q2`.
10. **Le titre de page** : « Le théorème des valeurs intermédiaires » plutôt que « Ne pas lever le
    crayon » (§1.5 de la leçon A), qui soufflerait le pari `saut`. La fin de la leçon A annonce « La
    prochaine leçon : ne pas lever le crayon » : la laisser (une annonce, pas un titre), ou la changer
    (fichier d'une autre leçon : à la séance principale).
11. **Les intervalles avec point-virgule** dans cette leçon (bornes décimales), virgule dans la leçon A
    (bornes entières) et dans les citations : harmoniser le chapitre ?
12. **Leurres qui reprennent une donnée affichée** (règle lue strictement sur la bonne réponse, comme la
    leçon A, décision 8) : `image-bosse` [4 ; 9], `encadrer` −0,184 < α < 0,043, `dicho-moitie`
    α ≈ 0,5, `dicho-etapes` 7.
13. **Route et fichiers** : `/pilote/tvi`, `tvi-*.js`, `exercices/tvi.js`, contenu dans
    `content/maths/limites-continuite/`.

---

## 11. Critiques

Aucune encore. Ce plan est à relire avant écriture par un modèle plus fort : exactitude (§9, citations
du §7), puis B1 à B8 (« rien à l'écran ne donne la réponse avant la question » en premier).
