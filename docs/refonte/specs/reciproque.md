# Spec v3 : fonction réciproque, Rolle et accroissements finis (`maths/derivabilite-etude-fonctions`, seconde des deux leçons)

> Plan d'auteur pour la leçon pilote `/pilote/reciproque`, titre « Fonction réciproque, Rolle et accroissements
> finis » (dossier de contenu `content/maths/derivabilite-etude-fonctions/`, fichiers `reciproque-*.js`).
> Leçon B du découpage de [`derivation.md`](derivation.md) §1.5, dont le squelette est suivi ici. Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md`. Modèle de forme : [`tvi.md`](tvi.md). Fiches : bible A3
> (`docs/bible/01-maths.md`, l. 196-240) et A5 (l. 300-346). Leçon minée, non portée :
> `content/maths/derivabilite-etude-fonctions/lesson.md`, parties R4b (l. 320-395) et R5b (l. 529-663), et
> `items.yaml` (l. 75-78, 112-124). Sujets : `docs/sujets/maths/fonction-exponentielle.md`,
> `fonction-logarithme.md`, `derivabilite-etude-fonctions.md` (statut « vérifié » pour les quatre problèmes
> cités). Décision de cadrage : ADR 0052, point 4 (partie SM montrée à tous, rien de masqué).
>
> **Format** : 38 étapes (24 en PC et SVT, qui sautent la partie SM), 32 questions (8 paris de prédiction,
> 24 questions à bonne réponse dont 5 « Vérifie »), 2 manipulations, 4 étapes sans action, 9 gabarits. **Partie commune** (fiche
> A3) : étapes 1 à 20 ; **partie « Programme SM »** (fiche A5) : étapes 21 à 34 ; **bilan** commun : 35 à 38.
> **Aucune scène d'un type nouveau** (§3.4) : `reflet` est une copie adaptée de `miroir` (exponentielle),
> `der` une copie adaptée de `der` (dérivation), `courbe` une copie de `courbe` (tvi), `toile` une copie
> de `toile` (suites) ; `savoir`, `quiz`, `end` se copient. **Tout nombre est à recalculer par le code**
> (`reciproque-outils.js`) ; les valeurs écrites ici sont des contrôles faits à la main (§9.1).

---

## 0. Statut

Plan seul, rien de construit. Route `/pilote/reciproque` et `/pilote/reciproque/exercices` ; fichiers
proposés `reciproque-{outils,scenes-a,scenes-b,scenes-c,moteur}.js`, `ReciproquePilote.tsx` (convention
de `DerivationPilote.tsx`), `exercices/reciproque.js`, `apprentissage-catalogue/reciproque.ts`.

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que les leçons suivantes attendent

**De la leçon A (`/pilote/derivation`)** : nombre dérivé et tangente, dérivée d'une composée
(`composee-puiss`), signe de f′ et monotonie, tangente horizontale (`extremum-pari`), point anguleux de
|x − 2| (`anguleux`), demi-tangente verticale de √x (`verticale`), concavité et point d'inflexion. **Rien
n'est réenseigné.** Les deux sujets SExp de la partie 6 (2020 N et 2021 N) sont **les mêmes problèmes** que
ceux de la leçon A (questions 4-5 et 8) : l'élève les reconnaît.

**De `/pilote/tvi`** : image d'un intervalle par une fonction continue et strictement monotone (`image-dec`,
`image-ouvert`), unicité de la solution de f(x) = λ, et, en SM, le mot « bijection » (`image-sol`). La
leçon TVI déclare `sm 1.2.7` **partielle** (l'existence seulement) et renvoie ici le reste (tvi.md §1.2) :
continuité, variations, courbe de la réciproque, et `sm 1.2.6`.

**De la 1ère Bac** : résoudre y = ax + b en x ; symétrique d'un point par rapport à la droite y = x (bible
A3, prérequis, non vérifié dans le programme de 1ère : `sav-test` le rappelle).

**Ce que les leçons suivantes attendent.** Exponentielle : la formule (f⁻¹)′(y) = 1/f′(f⁻¹(y)) et la
symétrie par rapport à y = x sont **supposées acquises** par `fonction-exponentielle.md` (l. 48, l. 320,
« à confirmer » l. 529) : cette leçon doit venir avant (§10 point 5). Suites (séance 2, SM) : l'inégalité
des accroissements finis |u_{n+1} − α| ≤ k|u_n − α| (`suites-numeriques.md` l. 85, gabarit 14).

**Le fil : « la réciproque lit la même courbe dans l'autre sens ; le miroir y = x échange avancer et
monter ».** Un point (a ; b) devient (b ; a) ; une pente m devient 1/m ; une tangente horizontale devient
verticale. Puis, en SM : « entre deux points d'une courbe lisse, une tangente est parallèle à la corde ».

### 1.2 Les capacités officielles (mot pour mot)

Cadres 2025 : `docs/referentiel/maths-sexp.yaml` (SExp, p. 2 du PDF) et `maths-sm.yaml` (SM, p. 2-3).
Sous-domaines : SExp « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (l. 43) ;
SM « Deuxième sous-domaine : limite et continuité » (l. 43) pour `1.2.6`-`1.2.7`, « Troisième sous-domaine :
Dérivation et étude de fonctions » (l. 53) pour `1.3.7`, `1.3.17`.

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.2.11` (l. 55) | 2 | « Déterminer la dérivée et la monotonie de la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle et la représenter graphiquement. » | `reciproque-nom`, `image-j`, `point-reflet` à `asymptote`, `rappel`, `pente-pari` à `retour-cube`, `bac` à `bac-2-trace`, `q2`, `q3` ; gabarits 1, 3, 4, 5 |
| `sm 1.2.6` (l. 50) | 2 | « Déterminer la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle. » | `expression`, `q1` ; gabarit 2 |
| `sm 1.2.7` (l. 51) | 2 | « Appliquer le théorème de la fonction réciproque (l'existence, la continuité, les variations et la représentation graphique de la fonction réciproque). » (**complète ici** ce que la leçon TVI a déclaré partiel) | `restreindre`, `reciproque-nom`, `image-j`, `point-reflet` à `asymptote`, `rappel`, `bac` à `bac-2-trace`, `q2` ; gabarits 1, 4, 5 |
| `sm 1.3.7` (l. 61) | 2 | « Etudier la dérivabilité et déterminer la dérivée de la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle. » | `pente-pari`, `formule`, `verticale-pari`, `retour-cube`, `bac-calc`, `bac-2-trace`, `q3` ; gabarits 3, 5 |
| `sm 1.3.17` (l. 71) | 3 | « Appliquer le théorème de Rolle, le théorème des accroissements finis et l'inégalité des accroissements finis dans l'étude de suites numériques du type u_{n+1} = f(u_n) ou dans l'encadrement d'expressions, de formules algébriques, de nombres réels et d'intégrales... » | `rolle-1691` à `bac-sm-fin` (partie SM) ; gabarits 6 à 9 |

**Ce que `sexp 1.2.11` ne demande pas** : déterminer l'expression f⁻¹(x). Le sujet SExp 2024 N le dit
(« *(Il n'est pas demandé de déterminer $g^{-1}(x)$)* », `fonction-logarithme.md` l. 193). L'étape
`expression` reste montrée à tous (§10 point 4) ; son gabarit (2) est `filieres: ['SM']`.
**L'existence de la réciproque en SExp** n'a pas de capacité propre : elle est le chemin de « la fonction
réciproque d'une fonction continue et strictement monotone » de `1.2.11`, et la question qui tombe à chaque
session (§7.3) [DÉDUIT].

### 1.3 Hors de cette leçon

- **Déjà fait** : dérivabilité, composée, variations, concavité (leçon A) ; image d'un intervalle, unicité de
  f(x) = λ (TVI). `image-j` et `bac-2` s'en servent sans les réenseigner.
- **Hors cadre** [DÉDUIT] : les démonstrations des théorèmes de Rolle et des accroissements finis (admis,
  comme dans `lesson.md` l. 322) ; la dérivabilité de f⁻¹ en b quand f′(f⁻¹(b)) ≠ 0 (admise ; la formule
  se retrouve par la composée, `formule`) ; arctan, la notation ∛ et les racines n-ièmes (bible A3, « Pour
  aller plus loin » : non affichées, §9.3 point 4).
- **Laissé aux suites (séance 2)** : la monotonie et la limite d'une suite contractante au-delà d'un pas de
  majoration ; l'intervalle instable et k = 1 (ids `iaf-intervalle-instable`, `contraction-k-pas-strict`,
  `suites-numeriques.md` l. 523).
- **Enrichissement marqué** : la lecture affine « 1 L de plus, le côté grandit d'à peu près 1/12 dm » de
  `retour-cube` (une image de la tangente, pas une capacité du cadre ; marquée « une image » dans le texte).

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 24 (1 à 20, 35 à 38) | 24 | 38 |
| Partie SM (21 à 34) | montrée, sous le titre « Programme SM » ; première ligne de `rolle-1691` : « Programme SM. En PC et SVT, ce n'est pas à ton programme. », bouton « Passer à la suite » (`data-aller="q1"`, forme de la partie SM de `complexes-moteur.js`). Source de la frontière : `maths-sexp.yaml` l. 133, « Ni dichotomie, ni Rolle / accroissements finis, […] : ces capacités sont propres au cadre SM. » Décision : ADR 0052 point 4 (on ne masque rien) | idem | faite |
| `expression` (`sm 1.2.6`) | montrée à tous, sans mention SM (elle porte le pari contre « f⁻¹ = 1/f ») | idem | faite |
| Calcul | calculatrice non programmable ; aucune étape n'en demande | idem | **sans calculatrice** : toute réponse est exacte (fractions, entiers, √ de carrés) ; les décimales affichées (énigme) viennent de la scène |
| Bac affiché | SExp 2020 N (§7.1), 2021 N (§7.2), 2024 N (`q3`) | idem | idem, plus SM 2019 N (partie 9) |

---

## 2. L'énigme et son retour

**L'énigme (partie 1, situation modèle annoncée comme telle).** Un réservoir cubique contient 8 L : son
côté mesure 2 dm (1 L = 1 dm³). On veut qu'il contienne 9 L.

1. **`cube-pari`** (pari) : « Le côté doit grandir de… » environ 8 mm · environ 2,5 cm (le côté grandit
   comme le volume, d'un huitième) · environ 1 dm (un litre de plus, un décimètre de plus). La révélation
   trace V = c³ (c ≥ 0), la droite V = 9 et lit c ≈ 2,08 dm : 8 mm.
2. **`cube-curseur`** (manipulation) : le curseur fixe le volume V (cinq crans : 1 ; 2 ; 4 ; 9 ; 20 L) ; la
   droite horizontale descend jusqu'à la courbe et la scène lit le côté (1 ; 1,26 ; 1,59 ; 2,08 ; 2,71 dm,
   calculés par le code). À chaque volume, **un seul** côté.

**Les questions laissées ouvertes : le côté est-il une fonction du volume, et comment la tracer ? Pourquoi
un litre de plus ne donne-t-il que 8 mm ?**

**Le retour (partie 5, `retour-cube`, §5.3).** Le côté est f⁻¹(V), f(c) = c³ ; sa courbe est le reflet de
celle de f dans y = x ; la pente de la tangente en (8 ; 2) est (f⁻¹)′(8) = 1/f′(2) = 1/12 : un litre de plus
fait grandir le côté d'à peu près 1/12 dm, soit 8 mm (une image de la tangente, §1.3).

---

## 3. La chaîne des idées

1. Résoudre y = ax + b en x ; symétrique par rapport à y = x (rappel) → 2. énigme : du volume au côté,
un seul côté par volume → 3. q(x) = x² prend deux fois la valeur 4 : on restreint à un intervalle où q est
strictement monotone → 4. le nom : continue et strictement monotone sur I, f est une bijection de I sur
J = f(I) ; f⁻¹ : J → I ; y = f(x) ⇔ x = f⁻¹(y) → 5. trouver f⁻¹(x) en résolvant, et f⁻¹ n'est pas 1/f →
6. J se calcule, dans le sens des variations, avec les limites aux bornes ouvertes → 7. un point (a ; b)
devient (b ; a) → 8. toute la courbe se reflète ; f⁻¹ est continue → 9. même sens de variation →
10. une asymptote horizontale devient verticale → (pause et rappel) → 11. une pente m devient 1/m →
12. la formule (f⁻¹)′(b) = 1/f′(f⁻¹(b)), par la composée → 13. f′(a) = 0 : tangente verticale, f⁻¹ non
dérivable en b → 14. retour → 15. le bac (2020 N commenté, 2021 N complété) → 16. (SM) Rolle, 1691 : entre
deux racines, une racine de la « cascade » → 17. le théorème de Rolle ; |x| le fait tomber ; l'appliquer à
f′ pour atteindre f″ → 18. la corde et la tangente parallèle : le TAF → 19. l'IAF ; majorer |f′|, pas f′ →
20. la contraction |u_{n+1} − α| ≤ k|u_n − α|, puis kⁿ → 21. SM 2019 N, Ex. 4, I-3 → 22. bilan.

**Une lettre par objet** : f, la fonction générique, et le cube f(c) = c³ (énigme, `point-reflet`,
`pliage`, `retour-cube`) ; q(x) = x² (`restreindre`) ; r(x) = x² + 1 (`expression`) ; g(x) = (x + 1)/(x − 1)
(`image-j`, `sens-pari`) ; h(x) = 2 − 1/x (`asymptote`) ; k(x) = (x − 1)³ + 1 (`pente-pari`,
`verticale-pari`) ; f et g des sujets du bac, telles que les sujets les nomment ; P (Rolle) ; d(x) = x³ − 3x
(`rolle-fprime`) ; s(x) = √x (`corde-pari`, `iaf-borne`) ; v(x) = 1/x (`valeur-abs`) ; w(x) = √(x + 2) et
(u_n) (`iaf-ecart`, `contraction-pari`). **k comme lettre de fonction ne sert qu'aux étapes 13 et 15** ; à
partir de la partie 8, k est la constante de l'IAF (le cadre et les sujets l'écrivent ainsi) : `iaf-borne`
le dit une fois.

### 3.1 La figure-clé : la courbe et son reflet (scène `reflet`)

Un repère orthonormé (même unité sur les deux axes, sinon le reflet ne se voit pas), la droite y = x en
tirets, une courbe tirée d'une liste fermée, un point et son reflet, une tangente et sa tangente reflétée
avec leur triangle de pente.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `cube-pari` | au `reveal`, la courbe V = c³ (c ≥ 0), la droite V = 9, le point (2,08 ; 9) et la lecture |
| 2 | `cube-curseur` | la droite horizontale suit le curseur ; le point et la lecture suivent |
| 3 | `point-reflet` | la courbe s'étend à ℝ ; le point (−2 ; −8) ; au `reveal`, y = x, le point (−8 ; −2) et le segment perpendiculaire |
| 4 | `pliage` | la courbe glisse dans le miroir (mécanisme `refl` de `miroir`) ; le reflet reste |
| 5 | `sens-pari` | courbe g sur ]1 ; 3] et son asymptote x = 1 ; au `reveal`, son reflet sur [2 ; +∞[ |
| 6 | `asymptote` | courbe h et y = 2 ; au `reveal`, le reflet et la droite x = 2 |
| 7 | `pente-pari` | courbe k, tangente en (2 ; 2) et triangle « 1 → 3 » ; au `reveal`, tangente et triangle reflétés |
| 8 | `formule` | un point courant (a ; b), son reflet (b ; a), les deux pentes étiquetées m et 1/m |
| 9 | `verticale-pari` | tangente horizontale en (1 ; 1) ; au `reveal`, sa reflétée, verticale, et le reflet de k |
| 10 | `retour-cube` | le cube, la tangente en (2 ; 8) de pente 12 ; au `reveal`, le reflet et la tangente en (8 ; 2) |

**Hors figure** : `restreindre`, `reciproque-nom`, `expression`, `image-j` sont sur `courbe` (une courbe, des
droites horizontales, l'image J en segment épais sur l'axe des ordonnées : ce que `courbe` sait déjà
faire) ; `rappel` est sur `reflet` sans lecture ; la partie 6 sur `reflet` (jeux `bac20`, `bac21`).

**Ses paris** : `sens-pari`, `pente-pari`, `verticale-pari`. Le quatrième pari de la partie commune est celui
de l'énigme (`cube-pari`).

### 3.2 La figure-clé SM : la corde et la tangente parallèle (scène `der`)

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `rolle-1691` | les racines 0, 1, 3 de P sur l'axe ; au `reveal`, la courbe de P, la tangente horizontale en c ≈ 2,22 et le milieu 2 en tirets |
| 2 | `rolle-nom` | la corde horizontale [1 ; 3] et l'étiquette f(a) = f(b) |
| 3 | `rolle-abs` | |x| sur [−1 ; 1], les points (−1 ; 1), (1 ; 1) ; au `reveal`, les demi-tangentes de pentes −1 et +1 |
| 4 | `rolle-fprime` | d(x) = x³ − 3x, ses tangentes horizontales en −1 et 1 ; au `reveal`, le point d'inflexion (0 ; 0) |
| 5 | `corde-pari` | s(x) = √x sur [1 ; 4], la corde AB ; au `reveal`, la parallèle glisse et touche en (9/4 ; 3/2) |
| 6 | `taf-nom` | les étiquettes « pente de la corde » et « f′(c) » |
| 7 | `iaf-borne` | s près de 9 : la corde de 9 à 9,3 et la tangente en 9 de pente 1/6 |
| 8 | `valeur-abs` | v(x) = 1/x sur [2 ; 4], tangentes en 2 et 4 ; au `reveal`, leurs pentes −1/4 et −1/16 |

`iaf-ecart` et `contraction-pari` sont sur `toile` (l'escalier et la jauge des écarts) ; la partie 9 sur
`der` (jeu `bac19`). **Ses paris** : `rolle-abs`, `corde-pari` ; `rolle-1691` (histoire) et
`contraction-pari` (toile) complètent.

### 3.3 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Un seul antécédent | Antécédent | 4 |
| 3 | La courbe de f⁻¹ | Courbe | 5 (dont le rappel) |
| 4 | La pente de f⁻¹ | Pente | 3 |
| 5 | Retour à l'énigme | Retour | 1 |
| 6 | Au bac | Au bac | 4 |
| 7 | Programme SM : Rolle | Rolle | 4 |
| 8 | Programme SM : accroissements finis | TAF | 6 |
| 9 | Programme SM : au bac | Bac SM | 4 |
| 10 | Bilan | Bilan | 4 |

**38 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D `deriv` ;
M manipulation. **Le rappel est la 12ᵉ étape sur 38 (31,6 %) ; en PC et SVT, 12ᵉ sur 24 (50 %)** (A8 ; marge
basse en SM, §10 point 9). A7 : les étapes sans action (`reciproque-nom`, `rolle-nom`, `taf-nom`, `fin`) ne
sont jamais deux de suite ; aucune série de plus de 5 étapes sans pari ni « Vérifie ». **Titres** : aucun
titre ne dit « symétrique », « 1/m », « verticale », « parallèle », « milieu » avant le pari qui le révèle
(« La courbe de f⁻¹ » plutôt que « Le miroir »).

### 3.4 Les scènes : réutilisées, adaptées (aucun type nouveau)

| Scène | Origine (fichier, scène) | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `derivation-scenes-a.js`, `savoir` | **copiée** | test « y = 2x + 3 : x = ? » ; trois lignes de rappel |
| `reflet` | `exponentielle-scenes-a.js`, `miroir` | **adaptée** | ln et exp remplacés par une liste fermée (`cube0` : V = c³, c ≥ 0, axes « c (dm) », « V (L) » ; `cube`, `homo`, `h2`, `k3`, `bac20`, `bac21`), chacune avec sa fenêtre orthonormée calculée. **Gardés** : la diagonale (`diag`), un point, son reflet et le segment perpendiculaire (`pA`, `pA2`, `perp`), le pliage (`refl`, `pathAt` généralisé à toute f), la tangente et sa reflétée avec le triangle de pente qui échange ses côtés (`tanB`, `tanB2`, `rb`), l'asymptote et son reflet (`asym`), la droite horizontale y = k, son point et sa lecture (`kOn`, `k`, `kT` : énigme et curseur). **Adapté** : le cas m = 0 (la reflétée devient verticale, sans triangle). **Retirés** : les zones, la tangente y = x + 1 et le zoom |
| `courbe` | `tvi-scenes-a.js`, `courbe` | **copiée**, liste neuve | jeux `parab3` (x² sur [−3 ; 3], droite y = 4, deux points), `r1` (x² + 1 sur [0 ; +∞[), `homo` (g sur ]1 ; 3], asymptote x = 1, segment J sur l'axe des ordonnées, ouvert vers +∞, fermé en 2) ; `seg`, `asy`, points et lectures inchangés |
| `der` | `derivation-scenes-a.js`, `der` | **adaptée** | jeux `rolle` (P), `abs1` (copie de `abs` avec |x| sur [−1 ; 1]), `cub` et `cub2` (repris tels quels), `corde` (√x, corde par `sec` avec a = 1, h = 3), `rac9` (√x sur [8 ; 10]), `inv24` (1/x sur [2 ; 4]), `bac19`. **Ajout** : `par` (0 → 1), une droite de la pente de la corde qui glisse depuis la corde jusqu'au point de contact calculé par les outils (mêmes primitives que `tans`) |
| `toile` | `suites-scenes-a.js`, `toile` | **copiée**, jeu neuf | jeu `rac2` (w(x) = √(x + 2), I = [0 ; +∞[, α = 2, u₀ = 0) ; escalier (`k`), jauge des écarts |u_n − α| (`gj`) |
| `quiz` | `derivation-scenes-c.js`, `quiz` | **copiée** | trois copies fautives du bilan |
| `end` | `derivation-scenes-c.js`, `end` | **copiée** | six lignes (§4, `fin`) |

---

## 4. Les étapes, question par question (avant / après)

Même lecture que la leçon TVI : **avant** (partie, scène : titre / sous-titre, ce que la figure dessine, ce
que l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du §6). Trois options
de même forme, aucune question oui/non ; aucune bonne réponse affichée avant sa question ; aucun leurre réfuté
par l'écran avant la question. Leurres qui reprennent une forme mal écrite, parce que c'est l'erreur
affrontée : `rappel` et `q2` ([3 ; −1], I-ord, comme `image-dec` de la TVI).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V | « Ce qu'il faut savoir » / « aller et retour » ; au centre « y = 2x + 3 : x = ? » ; trois lignes cachées. | lignes : « f strictement croissante sur [a ; b] : f([a ; b]) = [f(a) ; f(b)] ; décroissante : [f(b) ; f(a)] » ; « le symétrique de (a ; b) par rapport à y = x est (b ; a) » ; « (u∘v)′ = v′ × (u′∘v) ». | ✓ x = (y − 3)/2 · ✗ x = (y + 3)/2 (S-1) · ✗ x = 2y + 3 (+ech) |

### Partie 1 · L'énigme (scène `reflet`, jeu `cube0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `cube-pari` · P | entièrement rédigée ci-dessous | | |
| 3 `cube-curseur` · M · `ctl:'V'` | même scène ; curseur « volume » à cinq crans (1 ; 2 ; 4 ; 9 ; 20 L) ; `need` : trois crans vus, ou « Montre-moi ». | à chaque cran, la droite horizontale et le point suivent, lecture « c ≈ … dm ». `fort` : « À chaque volume, un seul côté. » Texte : les deux questions ouvertes du §2. | (manipulation) |

`cube-pari` (P) : « L'énigme » ; « Le réservoir cubique » / « situation modèle » ; axes c (dm) et V (L),
**aucune courbe**, le point (2 ; 8) seul. Texte : 8 L, côté 2 dm, 1 L = 1 dm³ ; on veut 9 L. « Le côté doit
grandir de… » « environ 8 mm » · « environ 2,5 cm » (+prop, principal) · « environ 1 dm » (+lin). Révélation :
la courbe V = c³ se trace, puis la droite V = 9 et le point (2,08 ; 9), lecture « c ≈ 2,08 dm ». Retours : (+prop)
« Le volume a grandi d'un huitième ; le côté, bien moins : regarde la lecture. » ; (+lin) « Un litre est un
cube de 1 dm de côté, pas une longueur ajoutée au côté. »

### Partie 2 · Un seul antécédent (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `restreindre` · Q (`sm 1.2.7`) · jeu `parab3` | « Un seul antécédent » ; « q(x) = x² » / « sur [−3 ; 3] » ; la parabole, la droite y = 4, **sans les points**. Texte : q(−2) = q(2) = 4 : la valeur 4 a deux antécédents. On veut que chaque valeur n'en ait qu'un. | les deux points (−2 ; 4), (2 ; 4) ; la moitié droite de la parabole en trait plein, la gauche en discret ; `apres` : « Sur [0 ; 3], q est strictement croissante : chaque valeur de [0 ; 9] a un seul antécédent. [−3 ; 0] conviendrait aussi. » | « On garde q sur… » ✓ [0 ; 3] · ✗ [−3 ; 3] (B-restr) · ✗ [−2 ; 2] (+ant). Indices : (B-restr) « Sur [−3 ; 3], combien d'antécédents a 4 ? » ; (+ant) « Sur [−2 ; 2], combien d'antécédents a 1 ? » |
| 5 `reciproque-nom` · sans action | la moitié droite de la parabole. Texte : [[bijection\|bijection]], [[reciproque\|fonction réciproque]]. `tex` : f continue et strictement monotone sur I ⇒ f est une bijection de I sur J = f(I) ; f⁻¹ : J → I ; pour x ∈ I et y ∈ J, y = f(x) ⇔ x = f⁻¹(y). | `seq` : une flèche de y vers x sur la courbe ; `apres` : « f⁻¹ est continue sur J et strictement monotone, de même sens que f (tu le verras sur sa courbe). » `fort` : « f⁻¹ remonte d'une valeur à son unique antécédent. » | |
| 6 `expression` · Q (`sm 1.2.6` ; tous) · jeu `r1` | « Trouver f⁻¹ » / « r(x) = x² + 1 sur [0 ; +∞[ » ; la courbe, **sans lecture**. Texte : r est continue et strictement croissante, r([0 ; +∞[) = [1 ; +∞[. Pour y ≥ 1, on résout y = x² + 1 avec x ≥ 0. | lecture « y = 5 → x = 2 = √(5 − 1) » ; `apres.tex` : r⁻¹(x) = √(x − 1), x ∈ [1 ; +∞[ ; `apres` : « f⁻¹ n'est pas 1/f : le −1 est une notation, pas un exposant. » | « r⁻¹(x) = ? » ✓ √(x − 1) · ✗ −√(x − 1) (B-restr) · ✗ 1/(x² + 1) (B-inv, principal). Indices : (B-restr) « r⁻¹ prend ses valeurs dans [0 ; +∞[. −√(x − 1) peut-il en être ? » ; (B-inv) « r⁻¹(5) doit être l'antécédent de 5. Que vaut 1/(5² + 1) ? » |
| 7 `image-j` · Q (`sexp 1.2.11`, `sm 1.2.7`) · jeu `homo` | « L'intervalle J » / « g(x) = (x + 1)/(x − 1) sur ]1 ; 3] » ; la courbe, l'asymptote x = 1, **aucun segment**. Texte : g′(x) = −2/(x − 1)² ; g(3) = 2 ; lim_{x→1⁺} g(x) = +∞. | le segment J sur l'axe des ordonnées, fermé en 2, ouvert vers le haut ; `apres` : « g décroît : la borne fermée 3 donne la borne fermée 2, et la borne ouverte 1 donne la limite +∞. J se calcule, il ne se recopie pas. » | « g⁻¹ est définie sur J = ? » ✓ [2 ; +∞[ · ✗ ]1 ; 3] (I-rec) · ✗ ]2 ; +∞[ (I-ord : crochets recopiés de I). Indices : (I-rec) « J est l'ensemble des valeurs de g. 3 en est-il une ? » ; (I-ord) « g(3) = 2 : la valeur 2 est-elle prise ? » |

### Partie 3 · La courbe de f⁻¹ (scène `reflet`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `point-reflet` · Q (`sexp 1.2.11`, `sm 1.2.7`) · jeu `cube` | « La courbe de f⁻¹ » ; « f(x) = x³ » / « sur ℝ » ; la courbe de f, le point (−2 ; −8) ; **ni diagonale ni reflet**. Texte : f est continue, strictement croissante, bijection de ℝ sur ℝ ; f(−2) = −8. | la diagonale y = x, le point (−8 ; −2), le segment qui les joint, perpendiculaire à y = x ; `apres` : « Échanger les coordonnées, c'est la symétrie par rapport à y = x. » | « Quel point est sur la courbe de f⁻¹ ? » ✓ (−8 ; −2) · ✗ (2 ; 8) (+sym) · ✗ (−2 ; −1/8) (B-inv). Indices : (+sym) « f⁻¹(−8) est l'antécédent de −8. Lequel ? » ; (B-inv) « f⁻¹(−2) n'est pas 1/f(−2). Quel nombre a pour cube −8 ? » |
| 9 `pliage` · M · `ctl:'plie'` | même scène ; texte : « Plie la figure le long de y = x. » ; `need` : pliage fait, ou « Montre-moi ». | la courbe glisse et reste en reflet ; `fort` : « La courbe de f⁻¹ est la symétrique de celle de f par rapport à y = x. » `apres` : « Le reflet d'une courbe d'un seul trait est d'un seul trait : f⁻¹ est continue sur J. » | (manipulation) |
| 10 `sens-pari` · P · jeu `homo` | « Le sens de variation » / « g(x) = (x + 1)/(x − 1) sur ]1 ; 3] » ; la courbe de g, l'asymptote x = 1, la diagonale ; **reflet caché**. Texte : g est strictement décroissante (`image-j`). « Sur J = [2 ; +∞[, g⁻¹… » | le reflet sur [2 ; +∞[, de (2 ; 3) vers la droite ; `apres` : « Le miroir échange x et y sans retourner la montée : f⁻¹ a le sens de variation de f. » | « elle décroît, comme g » · « elle croît : le miroir renverse le sens » (+sens, principal) · « elle croît, comme 1/g, l'inverse de g » (B-inv). Retours : (+sens) « Regarde : en descendant de gauche à droite, le reflet descend aussi. » ; (B-inv) « 1/g croît bien, mais g⁻¹ n'est pas 1/g. » |
| 11 `asymptote` · Q (`sexp 1.2.11`) · jeu `h2` | « Une asymptote » / « h(x) = 2 − 1/x sur ]0 ; +∞[ » ; la courbe, la droite y = 2, la diagonale ; **reflet caché**. Texte : h est une bijection de ]0 ; +∞[ sur ]−∞ ; 2[ ; lim_{x→+∞} h(x) = 2. | le reflet et la droite x = 2 en pointillés ; `apres` : « Le reflet d'une droite horizontale est verticale. Une droite perpendiculaire à y = x est sa propre symétrique : elle reste asymptote. » (sert le bac 2020, 8-b) | « Sa symétrique, pour la courbe de h⁻¹ : » ✓ l'asymptote verticale x = 2 · ✗ l'asymptote horizontale y = 2 (+asy) · ✗ l'asymptote verticale x = −2 (+sym). Indices : (+asy) « Le miroir échange les axes. Une droite horizontale reste-t-elle horizontale ? » ; (+sym) « Le point (5 ; 2 − 1/5) devient (2 − 1/5 ; 5). Son abscisse est proche de quoi ? » |
| 12 `rappel` · V (pause, A8) · jeu `cube` | texte : « mi-parcours : c'est le bon moment pour une pause, puis un rappel ». Le cube et son reflet, sans lecture. La question porte sur la partie 2. | `apres` : « J se calcule : f décroît, les bornes s'échangent. » | « f(x) = 3 − 2x sur [0 ; 2]. f⁻¹ est définie sur… » ✓ [−1 ; 3] · ✗ [0 ; 2] (I-rec) · ✗ [3 ; −1] (I-ord) |

### Partie 4 · La pente de f⁻¹ (scène `reflet`, jeu `k3`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 13 `pente-pari` · P | « La pente de f⁻¹ » / « k(x) = (x − 1)³ + 1 » ; la courbe de k, la diagonale, la tangente en (2 ; 2) et son triangle « avance 1, monte 3 » ; **reflet de k caché**. Texte : k′(x) = 3(x − 1)², k′(2) = 3 ; (2 ; 2) est sur y = x. « Reflétée dans y = x, la pente de cette tangente devient… » | la tangente et son triangle se reflètent (`rb`, 2 600 ms) : « avance 3, monte 1 » ; `apres` : « Le miroir échange avancer et monter : une pente m devient 1/m. » | « 1/3 » · « 3 » (+garde, principal) · « −3 » (+sens). Retours : (+garde) « Le triangle a échangé ses côtés : avancer de 3 pour monter de 1. » ; (+sens) « La reflétée monte encore : sa pente reste positive. » |
| 14 `formule` · D puis Q (`sexp 1.2.11`, `sm 1.3.7`) | un point courant (a ; b) sur k, (b ; a) sur le reflet (révélé), les pentes m et 1/m. `deriv` : 1. f(f⁻¹(y)) = y pour tout y de J · r : « f⁻¹(y) est l'antécédent de y » ; 2. f′(f⁻¹(y)) × (f⁻¹)′(y) = 1 · r : « dérivée d'une composée (leçon A) ; f⁻¹ dérivable en y quand f′(f⁻¹(y)) ≠ 0, admis » | `apres.tex` : (f⁻¹)′(b) = 1/f′(a), avec a = f⁻¹(b) ; `fort` : « On dérive f au point de départ a, jamais au point d'arrivée b. » | « La ligne suivante ? » ✓ (f⁻¹)′(y) = 1/f′(f⁻¹(y)), si f′(f⁻¹(y)) ≠ 0 · ✗ (f⁻¹)′(y) = 1/f′(y), si f′(y) ≠ 0 (B-fb) · ✗ (f⁻¹)′(y) = f′(f⁻¹(y)), si f′(f⁻¹(y)) ≠ 0 (+inv). Indices : (B-fb) « Dans la ligne 2, en quel point f′ est-elle calculée ? » ; (+inv) « La ligne 2 est un produit égal à 1. Que vaut alors (f⁻¹)′(y) ? » |
| 15 `verticale-pari` · P | entièrement rédigée au §5.1 | | |

### Partie 5 · Retour à l'énigme (scène `reflet`, jeu `cube0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `retour-cube` · D puis Q | entièrement rédigée au §5.3 | | |

### Partie 6 · Au bac (§7 ; scène `reflet`, jeux `bac20`, `bac21` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `bac` · Q | « Au bac » ; scène : titre « Bac 2020, session normale », sous-titre « Problème, question 8 », axes sans courbe ; panneau : 8-a, 8-b, 8-c cités (§7.1), l'encadré « admis ici ». | `apres` : « Le sujet ne demande pas f⁻¹(x) : la continuité, la stricte monotonie et les limites suffisent. » | « Premier geste pour 8-a ? » ✓ dire que f est continue et strictement décroissante sur ℝ, puis calculer ses limites aux bornes · ✗ résoudre l'équation f(x) = y pour écrire f⁻¹(x) (+expl) · ✗ montrer que f′(x) < 0 pour tout réel x, puis conclure (+strict). Indices : (+expl) « 8-a demande-t-il l'expression de f⁻¹ ? » ; (+strict) « Que vaut f′(2) ? » |
| 18 `bac-calc` · D commenté, une ligne choisie (8-c) | lignes 1 à 3 du §7.1 (8-a, 8-b) ; barèmes 0,5 et 0,75 cités ; la courbe de f, Δ, A(2 ; 2), puis le reflet. | ligne 5 ; la tangente reflétée en (2 − ln 3 ; 2 + ln 3), pente −1/4 ; barème 0,5 cité | « La ligne de 8-c ? » ✓ (f⁻¹)′(2 − ln 3) = 1/f′(2 + ln 3) = 1/(−4) = −1/4 · ✗ (f⁻¹)′(2 − ln 3) = 1/f′(2 − ln 3) = −9/4 (B-fb) · ✗ (f⁻¹)′(2 − ln 3) = 1/f′(2 + ln 3) = 1/4 (S-1). Indices : (B-fb) « La remarque du sujet donne f⁻¹(2 − ln 3). À quoi sert-elle ? » ; (S-1) « f′(x) = −(e^{x−2} − 1)² : quel est son signe ? » |
| 19 `bac-2` · Q (une ligne choisie, 7-a) | titre « Bac 2021, session normale », sous-titre « Problème, question 7 » ; panneau : la définition de f, 7, 7-a, 7-b cités (§7.2), l'encadré ; ligne 1 écrite ; **g non tracée**. | `apres` : ligne 3 écrite ; barème 0,5 cité | « La ligne de J ? » ✓ J = g([1, +∞[) = [−2, +∞[ · ✗ J = [1, +∞[ (I-rec) · ✗ J = ]−2, +∞[ (+7). Indices : (I-rec) « J est l'ensemble des valeurs de g. Que vaut g(1) ? » ; (+7) « g(1) = −2 : la valeur −2 est-elle prise ? » |
| 20 `bac-2-trace` · Q (une ligne choisie, 7-b) | les trois lignes écrites ; la courbe de g et la diagonale ; **reflet caché**. | le reflet, sa tangente verticale en (−2 ; 1) ; barème 0,75 cité | « Où commence la courbe de g⁻¹, et comment ? » ✓ en (−2 ; 1), avec une tangente verticale, car g′(1) = 0 · ✗ en (1 ; −2), avec une tangente horizontale, car g′(1) = 0 (+sym) · ✗ en (−2 ; 1), avec une tangente horizontale, car g′(1) = 0 (B-0). Indices : (+sym) « Le point (1 ; −2) est sur la courbe de g. Et son reflet ? » ; (B-0) « Que devient une droite horizontale dans le miroir y = x ? » |

### Partie 7 · Programme SM : Rolle (scène `der`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `rolle-1691` · P (histoire, B8) · tag `1691` | entièrement rédigée au §5.2 | | |
| 22 `rolle-nom` · sans action · jeu `rolle` | la courbe de P et sa tangente horizontale. Texte : [[rolle\|théorème de Rolle]] (admis). `tex` : f continue sur [a ; b], dérivable sur ]a ; b[, f(a) = f(b) ⇒ il existe c ∈ ]a ; b[ tel que f′(c) = 0. | la corde horizontale de (1 ; 0) à (3 ; 0), l'étiquette « f(a) = f(b) » ; `apres` : « Le théorème dit qu'un c existe, pas où il est. » `fort` : « Même hauteur aux deux bouts, dérivable entre : une tangente horizontale. » | |
| 23 `rolle-abs` · P · jeu `abs1` | « Une hypothèse de trop ? » / « f(x) = \|x\| sur [−1 ; 1] » ; les points (−1 ; 1), (1 ; 1), la corde ; **courbe cachée**. Texte : f est continue sur [−1 ; 1] et f(−1) = f(1). « Sur ]−1 ; 1[, la dérivée de f… » | le V, les demi-tangentes de pentes −1 et +1 en (0 ; 0) ; `apres` : « f n'est pas dérivable en 0 : f′ vaut −1 puis +1, jamais 0. Sans la dérivabilité sur ]a ; b[, Rolle ne dit rien. » | « ne vaut jamais 0, faute d'être dérivable en 0 » · « vaut 0 en x = 0, au creux du V » (R-hyp, principal) · « vaut 0 quelque part, puisque f(−1) = f(1) » (R-hyp). Retours : (creux) « Au creux, deux demi-tangentes de pentes −1 et +1 : aucune n'est horizontale. » ; (f(−1) = f(1)) « Les hauteurs égales ne suffisent pas : il manque la dérivabilité en 0. » |
| 24 `rolle-fprime` · Q (`sm 1.3.17`) · jeu `cub` | « Rolle pour f″ » / « d(x) = x³ − 3x » ; la courbe et ses tangentes horizontales en −1 et 1. Texte : d′(x) = 3x² − 3, donc d′(−1) = d′(1) = 0. On veut un c de ]−1 ; 1[ tel que d″(c) = 0. | jeu `cub2` : le point d'inflexion (0 ; 0) ; `apres` : « d″ est la dérivée de d′, comme d′ est celle de d : on applique Rolle à d′. Ici d″(x) = 6x donne c = 0 ; au bac, c ne se calcule pas. » | « On applique Rolle à… » ✓ d′, car d′(−1) = d′(1) = 0 · ✗ d, car d(−1) = d(1) (R-fonc) · ✗ d″, car c'est d″ qui doit s'annuler (R-fonc). Indices : (d) « Calcule d(−1) et d(1). » ; (d″) « Rolle appliqué à une fonction fait s'annuler sa dérivée. La dérivée de quoi est d″ ? » |

### Partie 8 · Programme SM : accroissements finis (scènes `der`, `toile`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `corde-pari` · P · jeu `corde` | « Une corde » / « s(x) = √x sur [1 ; 4] » ; la courbe, A(1 ; 1), B(4 ; 2), la corde AB de pente 1/3. Texte : on fait glisser, vers le haut, une droite parallèle à la corde. « En glissant, la parallèle… » | `par` 0 → 1 (1 600 ms) : la parallèle touche la courbe en (9/4 ; 3/2) ; le milieu 5/2 en tirets ; `apres.tex` : s′(c) = 1/(2√c) = 1/3 ⇔ c = 9/4 | « touche la courbe en un point entre A et B » · « ne la touche qu'en A ou en B » (+bord) · « la touche au point d'abscisse 5/2, au milieu » (I-mil, principal). Retours : (+bord) « Entre A et B, la courbe passe au-dessus de la corde : la parallèle la rencontre avant. » ; (I-mil) « Le contact est en 9/4, pas en 5/2 : rien n'impose le milieu. » |
| 26 `taf-nom` · sans action | la figure du `reveal`. Texte : [[taf\|théorème des accroissements finis]] (admis). `tex` : f continue sur [a ; b], dérivable sur ]a ; b[ ⇒ il existe c ∈ ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a). Rolle en est le cas f(a) = f(b). | étiquettes « pente de la corde » et « f′(c) » ; `apres` : « Une moyenne de 120 km/h entre deux radars : à un instant, le compteur affichait 120. » `fort` : « Une tangente au moins est parallèle à la corde. » | |
| 27 `iaf-borne` · Q · jeu `rac9` | « Sans calculatrice » / « s(x) = √x, de 9 à 9,3 » ; la corde de 9 à 9,3 et la tangente en 9 de pente 1/6. Texte : conséquence du TAF, l'[[iaf\|inégalité des accroissements finis]] : si \|f′(x)\| ≤ k sur I, alors \|f(b) − f(a)\| ≤ k\|b − a\| pour a, b dans I (k est désormais une constante). Sur [9 ; +∞[, s′(x) = 1/(2√x) ≤ 1/6. | `apres.tex` : 0 ≤ √9,3 − 3 ≤ (1/6) × 0,3 = 0,05 ; `apres` : « On borne sans calculer √9,3. » | « Donc… » ✓ √9,3 − 3 ≤ 0,05 · ✗ √9,3 − 3 ≤ 0,3 (+k) · ✗ √9,3 − 3 = 0,05 (R-c). Indices : (+k) « Où intervient la borne 1/6 de s′ ? » ; (R-c) « Le théorème donne une inégalité : c est-il connu ? » |
| 28 `valeur-abs` · Q · jeu `inv24` | « Une pente négative » / « v(x) = 1/x sur [2 ; 4] » ; la courbe ; **tangentes cachées**. Texte : v′(x) = −1/x², qui va de −1/4 en 2 à −1/16 en 4. | tangentes en 2 et 4, pentes −1/4 et −1/16 ; `apres` : « \|v(4) − v(2)\| = 1/4. Avec k = 1/16 : 1/16 × 2 = 1/8 < 1/4, faux. On majore \|f′\|, jamais f′. » | « Quel k donne \|v(b) − v(a)\| ≤ k\|b − a\| sur [2 ; 4] ? » ✓ 1/4 · ✗ 1/16 (A5-abs) · ✗ 0 (A5-abs). Indices : (1/16) « Où \|v′\| est-elle la plus grande sur [2 ; 4] ? » ; (0) « v′ ≤ 0, mais \|v(4) − v(2)\| vaut-il 0 ? » |
| 29 `iaf-ecart` · D puis Q · scène `toile`, jeu `rac2` | « Une suite » / « u_{n+1} = √(u_n + 2), u₀ = 0 » ; l'escalier jusqu'à u₂, la diagonale, α = 2. `deriv` : 1. α = w(α), donc u_{n+1} − α = w(u_n) − w(α) · r : « w(2) = √4 = 2 » ; 2. u_n et α sont dans I = [0 ; +∞[ (récurrence, admise ici) ; sur I, \|w′(x)\| = 1/(2√(x + 2)) ≤ 1/2 · r : « √(x + 2) ≥ √2 ≥ 1 » | `apres.tex` : \|u_{n+1} − 2\| ≤ ½\|u_n − 2\| | « La ligne suivante ? » ✓ \|w(u_n) − w(α)\| ≤ ½\|u_n − α\|, par l'IAF sur I · ✗ w(u_n) − w(α) ≤ ½(u_n − α), sans valeurs absolues (A5-abs) · ✗ \|w(u_n) − w(α)\| ≤ ½\|u_n − α\|, car \|w′\| ≤ ½ sur ℝ (A5-hyp). Indices : (sans \|·\|) « u₀ = 0 < 2 : quel est le signe de chaque membre ? » ; (ℝ) « w est-elle définie sur ℝ ? Où l'IAF s'applique-t-elle ? » |
| 30 `contraction-pari` · P · `toile` | même scène, jauge des écarts vide. Texte : à chaque pas, l'écart est au plus divisé par 2 ; \|u₀ − 2\| = 2. « Après 10 pas, \|u₁₀ − 2\| est… » | la jauge se remplit, une barre par terme, chacune sous la moitié de la précédente ; `apres.tex` : \|u_n − 2\| ≤ (½)ⁿ × 2, et (½)ⁿ → 0, donc u_n → 2 ; `fort` : « 0 ≤ k < 1 : l'écart fond comme kⁿ. » | « au plus 1/512 » · « au plus 1/10 » (+n, principal) · « au plus 1 » (+k1). Retours : (+n) « Dix fois divisé par 2, c'est divisé par 2¹⁰ = 1 024, pas par 20. » ; (+k1) « La majoration se répète à chaque pas : regarde les barres. » |

### Partie 9 · Programme SM : au bac (scène `der`, jeu `bac19` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 31 `bac-sm` · Q (3-a) | titre « Bac SM 2019, session normale », sous-titre « Exercice 4, partie I, question 3 » ; panneau : la définition de f, 2-a, 3-a, 3-b, 3-c cités (§7.3), l'encadré ; **courbe cachée**. | `apres` : f′(0) = 4(1 − 1)(1) = 0 et f′(1) = 4(e^{−1} − 1)(0) = 0 ; Rolle sur [0, 1] donne x₀ ; barème 0,5 cité | « Premier geste pour 3-a ? » ✓ vérifier que f′ est continue sur [0, 1], dérivable sur ]0, 1[, et f′(0) = f′(1) · ✗ vérifier que f est continue sur [0, 1], dérivable sur ]0, 1[, et f(0) = f(1) (R-fonc) · ✗ calculer f″, puis résoudre f″(x) = 0 dans ]0, 1[ (R-c). Indices : (R-fonc) « Calcule f(0) et f(1). Et le sujet dit d'appliquer Rolle à quoi ? » ; (R-c) « (x − 2)e^{−x} + 1 = 0 se résout-il à la main ? » |
| 32 `bac-sm-taf` · Q (3-b, ligne choisie) | ligne 1 écrite : f″(x) = 4((x − 2)e^{−x} + 1), dérivable sur ℝ ; pour x ≠ x₀ dans [0, 1]. | ligne 2 écrite ; barème 0,5 cité | « Le TAF appliqué à f″ entre x et x₀ donne… » ✓ il existe c entre x et x₀ tel que f″(x) − f″(x₀) = (x − x₀) f‴(c) · ✗ il existe c entre x et x₀ tel que f‴(c) = 0 (R-fonc) · ✗ f″(x) − f″(x₀) = (x − x₀) f‴(x₀) (R-c) |
| 33 `bac-sm-signe` · Q (3-b, ligne choisie) | lignes 1 et 2 écrites. | ligne 3 : f″(x₀) = 0, donc f″(x)/(x − x₀) = f‴(c) > 0 ; la courbe de f″ sur [0, 1] | « La ligne de f‴ ? » ✓ f‴(x) = 4(3 − x)e^{−x} > 0 sur [0, 1] · ✗ f‴(x) = 4(x − 1)e^{−x} ≤ 0 sur [0, 1] (S-1) · ✗ f‴(x) = −4e^{−x} < 0 sur [0, 1] (I-prod). Indices : (S-1) « Quelle est la dérivée de e^{−x} ? » ; (I-prod) « (x − 2)e^{−x} est un produit : u′v + uv′. » |
| 34 `bac-sm-fin` · Q (3-c) | les trois lignes écrites. | la courbe de f, le point I marqué (sans coordonnées) ; barème 0,25 cité | « La conclusion ? » ✓ f″(x) < 0 avant x₀, f″(x) > 0 après : f″ change de signe en x₀, I est un point d'inflexion · ✗ f″(x) > 0 pour tout x ≠ x₀ de [0, 1] : (C) est convexe, sans inflexion (+q) · ✗ x₀ n'est pas connu : on ne peut rien conclure sur le point I (R-c). Indices : (+q) « Si x < x₀, quel est le signe de x − x₀ ? » ; (R-c) « Pour conclure, faut-il la valeur de x₀ ou le signe de f″ ? » |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 35 `q1` · V · copie fautive | « Une copie : “f(x) = 2x + 4 est une bijection de ℝ sur ℝ, et f⁻¹(x) = 1/(2x + 4).” Son erreur ? » | | ✓ f⁻¹ n'est pas 1/f : de y = 2x + 4, on tire f⁻¹(x) = (x − 4)/2 · ✗ aucune : f⁻¹ se lit « f puissance −1 », c'est bien 1/f (B-inv) · ✗ il faut f⁻¹(x) = 2x − 4 : on change le signe de la constante (+alg) |
| 36 `q2` · V · copie fautive | « Une copie : “f est continue et strictement décroissante sur [0 ; 4], f(0) = 3 et f(4) = −5, donc f⁻¹ est définie sur [0 ; 4].” Son erreur ? » | | ✓ J se calcule : f⁻¹ est définie sur f([0 ; 4]) = [−5 ; 3] · ✗ aucune : f⁻¹ est définie là où f est définie (I-rec) · ✗ il faut [3 ; −5], dans l'ordre de 0 puis 4 (I-ord) |
| 37 `q3` · V · copie fautive (forme SExp 2024 N, II 5-b) | « Une copie : “g(0) = 1 et g′(1) = 0, donc g⁻¹ n'est pas dérivable en 1.” Son erreur ? » Panneau : 5-b cité (`fonction-logarithme.md` l. 194), g′(x) = (1 − x)/(eˣ − x) admis. | `apres` : « g⁻¹(1) = 0 et g′(0) = 1 ≠ 0 : (g⁻¹)′(1) = 1. » | ✓ on dérive g en l'antécédent 0 de 1 : g′(0) = 1, donc (g⁻¹)′(1) = 1 · ✗ aucune : g′(1) = 0 donne une tangente verticale en 1 (B-fb) · ✗ g′(1) = 0 donne (g⁻¹)′(1) = 0 : une tangente horizontale (+garde) |
| 38 `fin` · `end` | six lignes : continue et strictement monotone sur I : f⁻¹ existe, de J = f(I) vers I ; J se calcule, dans le sens des variations ; f⁻¹ n'est pas 1/f ; la courbe de f⁻¹ est le reflet de celle de f dans y = x, de même sens ; (f⁻¹)′(b) = 1/f′(a) avec a = f⁻¹(b), et f′(a) = 0 donne une tangente verticale ; (SM) Rolle et le TAF donnent un c qu'on ne calcule pas, l'IAF majore avec \|f′\|. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `verticale-pari` · pari de prédiction, figure-clé (étape 15)

- **Partie** : La pente de f⁻¹. **Scène** `reflet`, `set: { f: 'k3', diag: 1, refl: 0, pA: 1, tanB: 1, tanB2: 0,
  rb: 0 }`. Titre « Une pente nulle » ; sous-titre « k(x) = (x − 1)³ + 1, au point (1 ; 1) ». Repère
  orthonormé x, y ∈ [−1 ; 3] ; la courbe de k, la diagonale, le point (1 ; 1) et la tangente horizontale
  y = 1 ; **le reflet de k et la tangente reflétée cachés**. Avant : `formule`, dont le `fort` dit « on dérive
  f au point de départ ».
- **Texte** : « k′(x) = 3(x − 1)², donc k′(1) = 0. Le point (1 ; 1) est sur y = x : il est son propre
  reflet. » « Reflétée dans y = x, la tangente horizontale devient… »
- **Question** (`BET`) : trois options de même forme (une droite, puis ce qu'on en tire) :
  1. « verticale : k⁻¹ n'est pas dérivable en 1 » · fb : « Oui : le miroir échange avancer et monter. Une
     droite qui avance sans monter devient une droite qui monte sans avancer. »
  2. « horizontale : (k⁻¹)′(1) = 0 » · fb : « Tu as gardé la tangente. Le miroir change sa direction :
     l'horizontale y = 1 devient la verticale x = 1. »
  3. « absente : un point anguleux en 1 » · fb : « k est dérivable en 1, sa courbe n'a pas de coin. Son
     reflet non plus : il a une tangente, verticale. »
  Longueurs 40 / 34 / 34.
- **Révélation** : `refl` 0 → 1 (le reflet de k se trace, 1 400 ms), puis `tanB2` 0 → 1 et `rb` 0 → 1
  (2 000 ms) : la tangente pivote autour de (1 ; 1) jusqu'à la verticale x = 1 ; l'étiquette « 1/0 : pas de
  pente » paraît en dernier.
- **Après** (`html`) : « Dans 1/f′(a), f′(a) = 0 n'a pas d'inverse : la tangente reflétée est verticale, et
  f⁻¹ n'est pas dérivable en b. Avant d'écrire 1/f′(a), on vérifie f′(a) ≠ 0. » (`fort`)
- Conceptions : (2) **+garde**, leurre principal ; (2) aussi B-0 (« ne pas vérifier f′ ≠ 0 ») ; (3) +ang. Le
  pari revient à `bac-2-trace` (g′(1) = 0, tangente verticale en (−2 ; 1)).

### 5.2 `rolle-1691` · pari de prédiction, histoire (étape 21)

- **Partie** : Programme SM : Rolle. **Scène** `der`, `set: { f: 'rolle', cb: 0, pt: 1, tan: 0 }`. Titre
  « 1691 : Rolle » ; sous-titre « un polynôme et sa “cascade” ». Repère x ∈ [−0,5 ; 3,5], y ∈ [−2,5 ; 1] ;
  les trois racines 0, 1, 3 marquées sur l'axe ; **aucune courbe**.
- **Première ligne du panneau** : « Programme SM. En PC et SVT, ce n'est pas à ton programme. » et le bouton
  « Passer à la suite » (`data-aller="q1"`).
- **Texte** : « En 1691, à Paris, l'algébriste Michel Rolle étudie les racines des polynômes. Il tire de
  chaque polynôme P un autre, sa “première cascade” : c'est notre P′. » « Ici, P(x) = x(x − 1)(x − 3).
  Entre les racines 1 et 3, la cascade P′… »
- **Question** (`BET`) : trois options de même forme (ce que fait P′ entre 1 et 3) :
  1. « s'annule au moins une fois entre elles » · fb : « Oui : la courbe part de 0 en 1 et y revient en 3 ;
     entre les deux, elle cesse de descendre pour remonter, et la tangente y est horizontale. »
  2. « s'annule en 2, au milieu des deux racines » · fb : « Le creux n'est pas au milieu : P′(2) = −1. Il
     est en (4 + √7)/3, vers 2,22. »
  3. « ne s'annule pas : elle garde un signe constant » · fb : « Si P′ gardait un signe, P serait
     strictement monotone entre 1 et 3, et ne pourrait pas valoir 0 deux fois. »
  Longueurs 37 / 43 / 46.
- **Révélation** : `cb` 0 → 1 (la courbe de P, 1 400 ms), puis `tan` 0 → 1 : la tangente horizontale au creux
  (abscisse calculée par `reciproque-outils.js`), puis le milieu x = 2 en tirets, étiqueté « milieu ».
- **Après** (`html`) : « Rolle l'écrit pour les polynômes : entre deux racines consécutives de P, il y a une
  racine de P′. Le théorème qui porte son nom vaut pour toute fonction dérivable. »
- Conceptions : (2) **I-mil**, leurre principal ; (3) R-sig (voisine : « un signe constant » pris pour une
  hypothèse ou une conclusion du théorème). Le pari revient à `corde-pari` (le milieu encore).
- **Sources** : §9.2, ligne 1. La phrase « il fut un adversaire du calcul infinitésimal, puis s'y rallia »
  n'est **pas** affichée (B4 ; elle irait à la fiche de glossaire `rolle`, §9.3 point 1).

### 5.3 `retour-cube` · dérivation avec une question (étape 16)

- **Partie** : Retour à l'énigme. **Scène** `reflet`, `set: { f: 'cube0', diag: 1, refl: 0, pA: 1, tanB: 1,
  tanB2: 0, rb: 0, kOn: 0 }` : la courbe V = c³ (c ≥ 0), le point (2 ; 8), la tangente en (2 ; 8) ; **le reflet
  caché**. Avant : `verticale-pari`.
- **Texte** (dépend de `cube-pari`) : « Deux questions restaient : le côté est-il une fonction du volume, et
  pourquoi si peu ? » puis, selon le pari : (0) « Tu avais parié sur 8 mm : voici pourquoi. » ; (1) « Tu avais
  parié que le côté grandit comme le volume : voici pourquoi il grandit moins. » ; (2) « Tu avais parié sur
  1 dm : voici pourquoi c'est bien moins. » ; sinon « Voici pourquoi. »
- **`deriv`** :
  1. Le côté est c = f⁻¹(V), avec f(c) = c³ · r : « c ↦ c³ est continue et strictement croissante sur
     [0 ; +∞[ : à chaque volume, un seul côté (le curseur) »
  2. f′(c) = 3c², donc f′(2) = 12 · r : « f⁻¹(8) = 2 : le point de départ est c = 2 »
- **Question** (`pari` avec `ok`, cachée jusqu'à la ligne 2) : « La pente de la courbe du côté, au volume
  8 L : (f⁻¹)′(8) = ? »
  1. ✓ « 1/12 » · fb : « Oui : on dérive f au point de départ 2, f′(2) = 12, et le miroir inverse la pente. »
  2. ✗ « 1/192 » · fb : « Tu as dérivé f au point d'arrivée : f′(8) = 192. La formule demande f′(f⁻¹(8)) =
     f′(2). » · indice : « 8 est un volume. En quel côté dérive-t-on c³ ? »
  3. ✗ « 12 » · fb : « 12 est la pente de la courbe du volume. Celle du côté est son inverse. » · indice :
     « Que fait le miroir y = x à une pente ? »
  Longueurs 4 / 5 / 2 (nombres).
- **Après** : `seq` : le reflet se trace (`refl`), la tangente se reflète en (8 ; 2), pente 1/12 ; puis la droite
  V = 9 de l'énigme et le point (9 ; 2,08) sur le reflet. `tex` : (f⁻¹)′(8) = 1/f′(2) = 1/12. `html` : « Une
  image : près de 8 L, la courbe du côté suit presque sa tangente ; 1 L de plus, le côté grandit d'à peu près
  1/12 dm, soit 8 mm. » `fort` : « Le côté est la réciproque du volume : sa pente est l'inverse. »
- Conceptions : (2) **B-fb** ; (3) +garde. Retour au pari `cube-pari` (+prop, +lin) par le texte.

---

## 6. Conceptions erronées → étapes (B5)

Sources : bible A3 (l. 219-223) et A5 (l. 324-327) (B-, A5-) ; `content/maths/derivabilite-etude-fonctions/items.yaml`,
préfixe `mc.math.maths_derivabilite_etude_fonctions.` (I-, R-) ; leçon A et TVI (S-1, I-prod, I-mil, +7) ;
ajoutées ici (+). **L'id `rolle-taf-hypotheses-mal-identifiees` porte quatre faces** (sa description, l. 77) :
mauvaise fonction (R-fonc), hypothèse oubliée (R-hyp), signe constant ou valeurs non nulles exigés (R-sig), c
calculé (R-c). **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| B-inv | « f⁻¹ = 1/f » | bible A3 l. 220 | `expression` (principal), `point-reflet`, `sens-pari`, `q1` ; gabarit 2 |
| B-restr | oublier de restreindre à un intervalle où f est strictement monotone | bible A3 l. 221 | `restreindre` (principal), `expression` (−√) ; gabarit 2 |
| B-fb | (f⁻¹)′(y) = 1/f′(y) au lieu de 1/f′(f⁻¹(y)) | bible A3 l. 222 ; items (commentaire l. 117-120, rattachée à `confond-valeur-et-nombre-derive`) | `formule`, `retour-cube` (principal), `bac-calc`, `q3` ; gabarits 3, 5 |
| B-0 | ne pas vérifier f′(f⁻¹(y)) ≠ 0 (tangente verticale) | bible A3 l. 223 | `verticale-pari`, `bac-2-trace` ; gabarits 3, 4 |
| I-rec | J recopié depuis I | items `intervalle-image-recopie-sans-calcul` (l. 121-124) | `image-j`, `rappel`, `bac-2`, `q2` ; gabarits 1, 5 |
| I-ord | bornes de J rangées dans l'ordre de I (crochets compris) quand f décroît | même id, seconde face (« range les bornes de J dans le même ordre ») | `image-j` (]2 ; +∞[), `rappel` ([3 ; −1]), `q2` ; gabarit 1 |
| R-hyp | Rolle appliqué sans la dérivabilité sur ]a ; b[ (\|x\|) | items `rolle-taf-hypotheses…` + bible A5 l. 325 (« oublier les hypothèses ») + lesson.md l. 332 | `rolle-abs` (principal) ; gabarit 6 |
| R-fonc | Rolle ou le TAF appliqué à la mauvaise fonction (f au lieu de f′, f′ au lieu de f″, Rolle au lieu du TAF) | items, face 1 | `rolle-fprime`, `bac-sm`, `bac-sm-taf` ; gabarit 7 |
| R-sig | ces théorèmes exigeraient un signe constant ou des valeurs non nulles | items, face 2 | `rolle-1691` (option 3, voisine) ; gabarit 6 (face exacte : « Rolle ne s'applique pas, f(a) = f(b) = 0 ») |
| R-c | c calculé, ou remplacé par une borne ; égalité au lieu d'inégalité | items, face 3 ; bible A5 l. 327 (« croire que c est connu ») | `iaf-borne`, `bac-sm`, `bac-sm-taf`, `bac-sm-fin` ; gabarits 7, 8 |
| I-mil | c au milieu de [a ; b] | bible A5 l. 327 (« ou qu'il est le milieu ») ; TVI (I-mil) | `rolle-1691` (principal), `corde-pari` (principal) ; gabarit 6 |
| A5-abs | majorer f′ et non \|f′\| | bible A5 l. 326 | `valeur-abs`, `iaf-ecart` ; gabarit 8 |
| A5-hyp | oublier les hypothèses ou le « il existe c entre u_n et α » (l'intervalle) | bible A5 l. 325 | `iaf-ecart` ; gabarit 9 |
| S-1 | signe perdu | leçon A, TVI | `sav-test`, `bac-calc` (1/4), `bac-sm-signe` ; gabarit 3 |
| I-prod | dérivée d'un produit faite en u′v′ | leçon A (`regle-produit-mal-appliquee`) | `bac-sm-signe` |
| +7 | une borne atteinte prise pour ouverte | TVI (+7) | `bac-2` ; gabarit 1 |
| +prop | le côté grandit dans la proportion du volume | ajoutée | `cube-pari` (principal) |
| +lin | 1 L de plus = 1 dm de plus | ajoutée | `cube-pari` |
| +ech | résoudre y = f(x) en échangeant x et y sans résoudre | ajoutée | `sav-test` |
| +ant | restreindre entre deux antécédents d'une valeur au lieu d'un intervalle de monotonie | ajoutée | `restreindre` |
| +sym | une autre symétrie (par rapport à O, ou pas d'échange) | ajoutée | `point-reflet`, `asymptote`, `bac-2-trace` ; gabarit 4 |
| +sens | le miroir renverse le sens de variation | ajoutée | `sens-pari` (principal), `pente-pari` (−3) ; gabarit 4 |
| +asy | une asymptote garde sa direction dans le miroir | ajoutée | `asymptote` ; gabarit 4 |
| +garde | le miroir garde la pente (m au lieu de 1/m ; horizontale reste horizontale) | ajoutée | `pente-pari` (principal), `verticale-pari` (principal), `retour-cube`, `q3` ; gabarits 3, 4 |
| +inv | (f⁻¹)′(b) = f′(a), l'inverse oublié | ajoutée | `formule`, `retour-cube` ; gabarit 3 |
| +ang | tangente horizontale reflétée prise pour un point anguleux | ajoutée | `verticale-pari` |
| +expl | chercher l'expression de f⁻¹ quand le sujet demande l'existence | ajoutée | `bac` |
| +strict | stricte monotonie crue exiger f′ < 0 partout | TVI (+14) | `bac` ; gabarit 5 |
| +alg | f⁻¹ affine obtenue en changeant des signes | ajoutée | `q1` ; gabarit 2 |
| +bord | la parallèle ne toucherait qu'aux extrémités | ajoutée | `corde-pari` |
| +k | IAF : la borne k oubliée | ajoutée | `iaf-borne` ; gabarit 8 |
| +n | kⁿ confondu avec k × n | ajoutée | `contraction-pari` (principal) ; gabarit 9 |
| +k1 | la majoration lue pour un seul pas | ajoutée | `contraction-pari` |
| +q | signe d'un quotient lu sans le signe du dénominateur | ajoutée | `bac-sm-fin` |

**Un leurre principal par pari** (B5) : `cube-pari` +prop ; `sens-pari` +sens ; `pente-pari` +garde ;
`verticale-pari` +garde ; `rolle-1691` I-mil ; `rolle-abs` R-hyp ; `corde-pari` I-mil ; `contraction-pari` +n.

**Toutes les conceptions que le §1.5 de la leçon A laissait à celle-ci ont leur étape** :
`rolle-taf-hypotheses-mal-identifiees` (quatre faces), `intervalle-image-recopie-sans-calcul` (deux faces),
les quatre de la bible A3 (B-inv, B-restr, B-fb, B-0), les trois de la bible A5 (A5-hyp et R-hyp, A5-abs,
R-c et I-mil). **Laissées aux suites** : `iaf-intervalle-instable`, `contraction-k-pas-strict`.

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot depuis les fichiers cités ; rien ici ne les reformule.

### 7.1 L'exemple commenté : SExp 2020, session normale (NS 22F), problème, question 8 (1,75 point)

Statut « vérifié » (`fonction-exponentielle.md` l. 58). Même problème que le second exemple de la leçon A
(questions 4 et 5). Texte affiché, copié de l. 88 et l. 111-113 :

« On considère la fonction numérique $f$ définie sur $\mathbb{R}$ par $f(x) = -x + \dfrac{5}{2} - \dfrac{1}{2}e^{x-2}\left(e^{x-2} - 4\right)$ »

« 8. a) (0,5) Montrer que la fonction $f$ admet une fonction réciproque $f^{-1}$ définie sur $\mathbb{R}$ »
(le ℝ est un glyphe cassé sur le scan, résolu par le contexte : §9.3 point 2)

« b) (0,75) Construire dans le même repère $(O,\vec{i}\,,\vec{j})$ la courbe représentative de la fonction $f^{-1}$ *(remarquer que la droite $(\Delta)$ est perpendiculaire à la première bissectrice du repère)* »

« c) (0,5) Calculer $\left(f^{-1}\right)'(2 - \ln 3)$ *(Remarquer que $f^{-1}(2 - \ln 3) = 2 + \ln 3$)* »

**Encadré « admis ici »** (hors de l'énoncé, ainsi titré) : « Questions 1, 2-a et 4-a, supposées traitées :
lim_{−∞} f = +∞, lim_{+∞} f = −∞ ; (Δ) : y = −x + 5/2 est asymptote à (C) en −∞ ; f′(x) = −(e^{x−2} − 1)².
Et e^{ln 3} = 3, e^{−ln 3} = 1/3. »

- `bac` : le premier geste (Q, §4).
- `bac-calc` (D commenté, une ligne choisie, B3) :
  1. f est dérivable, donc continue, sur ℝ ; f′(x) = −(e^{x−2} − 1)² ≤ 0, nulle seulement en 2 : f est
     strictement décroissante sur ℝ · r : un seul zéro de f′ n'empêche pas la stricte monotonie (leçon A)
  2. lim_{−∞} f = +∞ et lim_{+∞} f = −∞, donc f(ℝ) = ℝ : f admet une réciproque f⁻¹ définie sur ℝ (8-a)
  3. (8-b) la courbe de f⁻¹ est la symétrique de (C) par rapport à y = x ; A(2 ; 2) est sur y = x, donc sur
     les deux courbes, et f′(2) = 0 y donne à f⁻¹ une tangente verticale ; (Δ) est perpendiculaire à y = x,
     donc sa propre symétrique : asymptote à la courbe de f⁻¹ en +∞ · r : `asymptote`, `verticale-pari`
  4. f⁻¹(2 − ln 3) = 2 + ln 3 (remarque du sujet) et f′(2 + ln 3) = −(e^{ln 3} − 1)² = −(3 − 1)² = −4 ≠ 0
  5. **choisie** : (f⁻¹)′(2 − ln 3) = 1/f′(2 + ln 3) = −1/4
  Barème : « 8-a : 0,5 ; 8-b : 0,75 ; 8-c : 0,5 (barème imprimé du sujet) ». Les deux leurres de la ligne 5
  donnent −9/4 et 1/4, faux (B3).

### 7.2 Le second exemple, que l'élève complète : SExp 2021, session normale (NS 22F), problème, question 7 (1,25 point)

Statut « vérifié » (`fonction-logarithme.md` l. 59). Même problème que l'exemple commenté de la leçon A
(question 8). Texte affiché, copié de l. 84 et l. 99-101 :

« Soit la fonction $f$ définie sur $[0, +\infty[$ par : $f(0) = 0$ et $f(x) = 2x\ln x - 2x$ si $x > 0$ »

« 7. Soit $g$ la restriction de la fonction $f$ à l'intervalle $[1, +\infty[$ »

« a) (0,5) Montrer que la fonction $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ qu'on déterminera. »

« b) (0,75) Construire dans le même repère $(O, \vec{i}, \vec{j})$ la courbe représentative de la fonction $g^{-1}$ »

**Encadré « admis ici »** : « Questions 2-a et 3-b, supposées traitées : lim_{+∞} f = +∞ ; f′(x) = 2 ln x
sur ]0, +∞[. Et ln 1 = 0, ln x > 0 si x > 1. »

Lignes : 1. g est continue sur [1, +∞[ ; g′(x) = 2 ln x > 0 pour x > 1 et g′(1) = 0 : g est strictement
croissante sur [1, +∞[ (donnée) ; 2. g(1) = −2 et lim_{+∞} g = +∞ (donnée) ; 3. **choisie** (`bac-2`) J ;
4. **choisie** (`bac-2-trace`) le départ de la courbe de g⁻¹. L'élève choisit deux lignes (B6). **B3** : les
leurres de la ligne 3 donnent [1, +∞[ et ]−2, +∞[, faux ; ceux de la ligne 4 donnent un mauvais point ou une
mauvaise tangente, faux.

### 7.3 Les questions de réciproque, de Rolle et d'accroissements finis, telles qu'elles tombent

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2020 N, problème, 8-a, b, c | §7.1 | `fonction-exponentielle.md` l. 111-113 | §7.1 ; gabarits 1, 3, 4 |
| SExp 2021 N, problème, 7-a, b | §7.2 | `fonction-logarithme.md` l. 99-101 | §7.2 ; gabarits 1, 4, 5 |
| SExp 2022 N, problème, 7-a (0,5), 7-b (0,25) | « Montrer que la fonction $f$ admet une fonction réciproque $f^{-1}$ définie sur $\mathbb{R}$ » ; « Calculer $\left(f^{-1}\right)'(\ln 4)$ » | `fonction-exponentielle.md` l. 146-147 | gabarit 3 (forme) ; **f(ln 4) = ln 4** : le leurre B-fb y retombe juste, d'où la règle de rejet du gabarit 3 (§8) |
| SExp 2024 N, problème, II 5-a (0,5), 5-b (0,75) | « Montrer que $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ que l'on déterminera. *(Il n'est pas demandé de déterminer $g^{-1}(x)$)* » ; « Vérifier que $g^{-1}$ est dérivable en $1$ et calculer $\left(g^{-1}\right)'(1)$ » | `fonction-logarithme.md` l. 192-194 | `q3` (5-b) ; gabarits 3, 5 |
| SM 2019 N, Ex. 4, I 3-a (0,5), 3-b (0,5), 3-c (0,25) | « En appliquant le théorème de ROLLE à la fonction $f'$, montrer qu'il existe un réel $x_0$ de l'intervalle $]0,1[$ tel que : $f''(x_0) = 0$ » ; « En appliquant le théorème des accroissements finis à la fonction $f''$, montrer que, pour tout réel $x$ différent de $x_0$ de l'intervalle $[0,1]$, on a : $\dfrac{f''(x)}{x - x_0} > 0$ » ; « En déduire que $I\left(x_0, f(x_0)\right)$ est un point d'inflexion de la courbe $(C)$ » | `fonction-exponentielle.md` l. 31-33 ; extrait : `derivabilite-etude-fonctions.md` l. 69-78 | partie 9 ; gabarit 7 |

**Partie 9, texte affiché** : la définition (l. 23) « On considère la fonction $f$ définie sur $\mathbb{R}$ par :
$f(x) = 4x\left(e^{-x} + \dfrac{1}{2}x - 1\right)$ », 2-a (l. 27) « Montrer que $f$ est dérivable sur
$\mathbb{R}$ et que $(\forall x \in \mathbb{R})\ ;\ f'(x) = 4\left(e^{-x} - 1\right)(1 - x)$ », et 3-a, b, c
ci-dessus. **Encadré « admis ici »** : « 2-a supposée traitée. (e^{−x})′ = −e^{−x} ; e^{−x} > 0 ; e⁰ = 1. »
Lignes : 1. f″(x) = 4((x − 2)e^{−x} + 1) (calculée par la leçon, pas citée) ; `bac-sm` (premier geste de
3-a) ; `bac-sm-taf` et `bac-sm-signe` (deux lignes choisies de 3-b) ; `bac-sm-fin` (3-c). Barèmes cités.

**Ce qu'on ne trouve pas** : aucune question d'IAF appliquée à une suite (|u_{n+1} − α| ≤ k|u_n − α|) dans
les sujets transcrits de `docs/sujets/maths/` (la bible A5 l. 302-304 la dit « marqueur » des problèmes SM,
[PROPRE], §9.3 point 6) ; aucune question SExp « déterminer f⁻¹(x) ». Aucune phrase sur ce que « le
correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/reciproque.js`), neuf gabarits

Format de `exercices/modele.js` : réponse calculée, leurres construits en nombres et filtrés par valeur, chaque
leurre porte `fb` et `erreur` (id du §6), chaque question `sujet`. **Exact partout** (SM sans calculatrice) :
fractions, entiers, √ de carrés parfaits, ln et e laissés en symboles. **Niveaux** : H1, H2, H3 des cadres
(`maths-sexp.yaml` l. 23-25 : 50 / 35 / 15 ; `maths-sm.yaml` l. 21-23 : 40 / 40 / 20), lus R / E / P (R
application directe = H1, E connaissance non explicite en situation habituelle = H2, P situation inhabituelle
= H3) [DÉDUIT], comme ADR 0052 point 2.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `rec-intervalle-j` | R | f d'une liste fermée (affine, x² + c sur une demi-droite, (ax + b)/(x − c), √(ax + b), et les formes des sujets avec ln, exp admises), sens de variation donné ou tableau donné ; I segment, demi-ouvert ou non borné ; « Montrer que f admet une réciproque définie sur un intervalle J qu'on déterminera » (forme 2021 N 7-a) : J | `sexp 1.2.11` ; `sm 1.2.7` | J = I (I-rec) ; crochets recopiés (I-ord) ; borne atteinte ouverte (+7) ; limite prise pour atteinte (TVI +6). **Rejet** : J = I par coïncidence |
| 2 | `rec-expression` (`filieres: ['SM']`) | E | f affine (a ∈ {−3…3}∖{0}), x² + c sur [0 ; +∞[ ou ]−∞ ; 0], (ax + b)/(cx + d) avec ad − bc ≠ 0, √(ax + b) : f⁻¹(x) et son domaine J | `sm 1.2.6` | 1/f (B-inv) ; mauvaise branche ±√ (B-restr) ; signes changés (+alg) ; domaine I (I-rec) |
| 3 | `rec-derivee-point` | E | f de la liste (polynômes x³ + px, (x − m)³ + n, homographiques ; formes ln, exp admises), a tiré, b = f(a) affiché avec la remarque « f⁻¹(b) = a » (forme 2020 N 8-c) ou, en SM, a à trouver parmi des entiers ; (f⁻¹)′(b) exact ; une fois sur quatre, f′(a) = 0 : « f⁻¹ n'est pas dérivable en b » | `sexp 1.2.11` ; `sm 1.3.7` | 1/f′(b) (B-fb) ; f′(a) (+inv) ; signe perdu (S-1) ; « dérivable » quand f′(a) = 0 (B-0). **Rejet** : a = b (le leurre B-fb retombe juste, B3 ; cas 2022 N 7-b) ; f′(b) non défini |
| 4 | `rec-courbe` | R | des éléments de (C_f) donnés : un point, une tangente de pente m ∈ {−3, −2, −1/2, 2, 3} ou horizontale, une asymptote horizontale, verticale, ou oblique perpendiculaire à y = x (forme 2020 N 8-b) ; l'élément correspondant de la courbe de f⁻¹, et son sens de variation | `sexp 1.2.11` ; `sm 1.2.7`, `1.3.7` | pas d'échange ou mauvaise symétrie (+sym) ; pente m gardée (+garde) ; horizontale gardée (B-0) ; asymptote gardée (+asy) ; sens renversé (+sens) |
| 5 | `rec-probleme` | P | restriction g de f à I, tableau de variations donné (trois rangées, f′ nulle en une borne : forme 2021 N 7, 2024 N II 5) : (a) existence et J ; (b) le départ de la courbe de g⁻¹ ; (c) (g⁻¹)′(b) avec la remarque ; l'élève choisit trois lignes | `sexp 1.2.11` ; `sm 1.2.7`, `1.3.7` | f′ nulle en une borne prise pour un défaut de stricte monotonie (+strict) ; J recopié (I-rec) ; 1/g′(b) (B-fb) ; tangente horizontale gardée (B-0) |
| 6 | `rolle-hypotheses` (`filieres: ['SM']`) | R | f et [a ; b] tirés : polynôme avec f(a) = f(b) ; \|x − m\| ou une fonction par morceaux à coin intérieur ; f(a) ≠ f(b) ; f(a) = f(b) = 0. « Que peut-on affirmer sur ]a ; b[ ? » | `sm 1.3.17` | Rolle sans dérivabilité (R-hyp) ; « Rolle ne s'applique pas car f(a) = 0 » (R-sig) ; c au milieu (I-mil) ; Rolle quand f(a) ≠ f(b) (R-hyp) |
| 7 | `rolle-derivees` (`filieres: ['SM']`) | E | f polynôme de degré 3 ou 4 dont f′ a deux zéros entiers connus, ou forme 2019 N (f′ donnée avec deux zéros) : montrer l'existence d'un zéro de f″ (Rolle à f′), puis le signe de f″(x)/(x − x₀) par le TAF à f″ | `sm 1.3.17` | Rolle à f au lieu de f′ (R-fonc) ; Rolle à la place du TAF (R-fonc) ; c remplacé par x₀ (R-c) ; c calculé (R-c) |
| 8 | `iaf-encadrer` (`filieres: ['SM']`) | E | f ∈ {√x près d'un carré n², 1/x sur [p ; q], x³ sur [0 ; 1]} : majorer \|f′\| sur I par k exact, puis \|f(b) − f(a)\| ≤ k\|b − a\| ; forme « √(n² + ε) − n ≤ ε/(2n) » | `sm 1.3.17` | k = sup f′ pour f décroissante (A5-abs) ; k oublié (+k) ; égalité (R-c) |
| 9 | `iaf-suite` (`filieres: ['SM']`) | P | u_{n+1} = f(u_n), f ∈ {√(x + p), (x + p)/(x + q) sur un intervalle stable}, α point fixe exact, \|f′\| ≤ k ∈ {1/2, 1/3, 1/4} sur I : \|u_{n+1} − α\| ≤ k\|u_n − α\|, \|u_n − α\| ≤ kⁿ\|u₀ − α\|, la limite | `sm 1.3.17`, `sm 1.1.4` | k·n (+n) ; IAF hors de I (A5-hyp) ; sans valeurs absolues (A5-abs) ; exposant décalé k^{n+1} (suites, gabarit 14) |

**Poids de tirage par filière** [DÉDUIT], à relire :

| Gabarit (niveau) | PC, SVT | SM |
|---|---|---|
| 1 (R) | 25 | 10 |
| 4 (R) | 25 | 10 |
| 6 (R) | — | 20 |
| 2 (E) | — | 10 |
| 3 (E) | 35 | 10 |
| 7 (E) | — | 10 |
| 8 (E) | — | 10 |
| 5 (P) | 15 | 10 |
| 9 (P) | — | 10 |
| **Total** | R 50, E 35, P 15 | R 40, E 40, P 20 |

**Couverture (B7)** : `sexp 1.2.11` (1, 3, 4, 5), `sm 1.2.6` (2), `sm 1.2.7` (1, 4, 5), `sm 1.3.7` (3, 4, 5),
`sm 1.3.17` (6 à 9). Aucun gabarit ne tire une capacité non enseignée. **Renvois de `fin`** : J → 1 ;
f⁻¹(x) → 2 ; (f⁻¹)′(b) → 3 ; courbe de f⁻¹ → 4 ; bac → 5 ; (SM) Rolle → 6, 7 ; IAF → 8, 9. Bilan : `q1` → 2,
`q2` → 1, `q3` → 3.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

- **Énigme** : ∛9 ≈ 2,0801 (2,08³ = 8,9989) : +0,080 dm = 8,0 mm ; leurres : 2 × 9/8 = 2,25 dm (+2,5 cm),
  +1 dm. Curseur : ∛1 = 1 ; ∛2 ≈ 1,260 ; ∛4 ≈ 1,587 ; ∛9 ≈ 2,080 ; ∛20 ≈ 2,714.
- `sav-test` : y = 2x + 3 ⇔ x = (y − 3)/2.
- `restreindre` : q(±2) = 4 ; sur [−2 ; 2], q(±1) = 1 (leurre +ant faux).
- `expression` : r(x) = x² + 1, x ≥ 0 ; y = x² + 1 ⇔ x = √(y − 1) ; r(2) = 5 ; 1/(5² + 1) = 1/26 ≠ 2.
- `image-j` : g(3) = 4/2 = 2 ; g′(x) = ((x − 1) − (x + 1))/(x − 1)² = −2/(x − 1)² < 0 ; lim_{1⁺} g = 2/0⁺ = +∞.
- `point-reflet` : (−2)³ = −8. `sens-pari` : g⁻¹ définie sur [2 ; +∞[, à valeurs dans ]1 ; 3], décroissante ;
  1/g croît (leurre B-inv faux pour g⁻¹).
- `asymptote` : h(x) = 2 − 1/x, h⁻¹(x) = 1/(2 − x) sur ]−∞ ; 2[, asymptote verticale x = 2.
- `rappel` : f(x) = 3 − 2x, f(0) = 3, f(2) = −1, décroissante : J = [−1 ; 3].
- `pente-pari`, `verticale-pari` : k(x) = (x − 1)³ + 1 ; k(2) = 2, k′(2) = 3 ; k(1) = 1, k′(1) = 0 ; k⁻¹(x) =
  1 + ∛(x − 1) (non affiché) a une tangente verticale en (1 ; 1).
- `retour-cube` : f′(2) = 12 → 1/12 ; leurre f′(8) = 192 → 1/192.
- **Bac 2020** : f(2 + ln 3) = 2 − ln 3 (vérifié dans le statut du sujet, l. 58) ; f′(2 + ln 3) = −(3 − 1)² = −4 →
  −1/4 ; leurre f′(2 − ln 3) = −(1/3 − 1)² = −4/9 → −9/4 ; leurre de signe 1/4. f′(2) = 0 (leurre +strict).
- **Bac 2021** : f′(x) = 2 ln x + 2 − 2 = 2 ln x ; g(1) = −2 ; J = [−2, +∞[ (vérifié dans le statut, l. 59) ;
  g′(1) = 0 : tangente verticale de g⁻¹ en (−2 ; 1).
- **Bac 2024, II 5-b** (`q3`) : f(0) = 0 + 1 − ln(1 − 0) = 1 ; f′(0) = (1 − 0)/(1 − 0) = 1 ; f′(1) = 0 ; 0 ∈ I = ]−∞, 1].
- **Bac 2022, 7-b** : f(ln 4) = ln 4 × (2 − 1)² = ln 4 (point fixe) ; f′(ln 4) = 1 + 2 ln 4.
- `rolle-1691` : P(x) = x³ − 4x² + 3x, P′(x) = 3x² − 8x + 3, racines (4 ± √7)/3 ≈ 0,451 et 2,215 ; P′(2) = −1.
- `rolle-abs` : \|x\| : pentes −1 et +1. `rolle-fprime` : d(−1) = 2, d(1) = −2 (leurre R-fonc faux) ; d″(x) = 6x.
- `corde-pari` : s(1) = 1, s(4) = 2, pente 1/3 ; 1/(2√c) = 1/3 ⇔ c = 9/4, s(9/4) = 3/2 ; s′(5/2) = 1/(2√2,5) ≈ 0,316 ≠ 1/3.
- `iaf-borne` : 1/(2√9) = 1/6 ; (1/6) × 0,3 = 0,05 ; √9,3 ≈ 3,04959, écart ≈ 0,0496 < 0,05 (leurre « = » faux).
- `valeur-abs` : \|v(4) − v(2)\| = 1/4 ; k = 1/4 : 1/2 ≥ 1/4 ; k = 1/16 : 1/8 < 1/4 (faux) ; k = 0 faux.
- `iaf-ecart`, `contraction-pari` : w(2) = 2 ; \|w′\| ≤ 1/(2√2) ≈ 0,354 ≤ 1/2 sur [0 ; +∞[ ; w([0 ; +∞[) =
  [√2 ; +∞[ ⊂ I ; u₁ = √2 ≈ 1,414 (écart 0,586 ≤ 1) ; 2 × (1/2)¹⁰ = 1/512 ; leurres 1/10 et 1. Leurre
  « sans valeurs absolues » : pour u_n < 2, w(u_n) − w(2) = w′(c)(u_n − 2) ≥ ½(u_n − 2), l'inégalité écrite
  est fausse.
- **SM 2019** : f′(0) = 4(1 − 1)(1) = 0, f′(1) = 0 ; f(0) = 0, f(1) = 4e^{−1} − 2 ≈ −0,53 (leurre R-fonc faux) ;
  f″(x) = 4((x − 2)e^{−x} + 1) ; f‴(x) = 4(3 − x)e^{−x} > 0 sur [0, 1] ; leurres 4(x − 1)e^{−x} ≤ 0 et −4e^{−x} < 0
  (conclusions fausses, B3) ; f″(0) = −4, f″(1) = 4(1 − e^{−1}) > 0 ; x₀ ≈ 0,443 (e^{x₀} = 2 − x₀), calculé par
  le code, jamais affiché.

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse ; aucune bonne réponse n'est écrite
avant sa question (graduations exceptées) ; les reflets sont cachés avant `sens-pari`, `asymptote`,
`pente-pari`, `verticale-pari`, `retour-cube`, `bac-2-trace` ; les courbes de P et de \|x\| sont cachées
avant leur pari ; les leurres des lignes choisies concluent faux (B3), sauf l'option « sur ℝ » de
`iaf-ecart`, prémisse fausse et conclusion juste, même lecture que `bac-2-mono` de la TVI (§10 point 10).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `rolle-1691` (pari, tag `1691`) | **Affiché** : Michel Rolle, 1691, Paris ; il appelle « première cascade » le polynôme tiré de P qui est notre P′ ; entre deux racines consécutives de P, il y a une racine de P′. **Lu, non affiché** : le titre *Démonstration d'une méthode pour resoudre les egalitez de tous les degrez* (Paris, 1691) ; l'élection à l'Académie (1685) ; « In 1846 Giusto Bellavitis gave Rolle's name to the present theorem » ; la querelle de l'Académie (1700-1701) et le ralliement de l'automne 1706 « to Varignon, Fontenelle, and Malebranche » | J. Itard, « Rolle, Michel », *Complete Dictionary of Scientific Biography* (Scribner's, 2008), reproduit par encyclopedia.com ([PDF, MacTutor](https://mathshistory.st-andrews.ac.uk/DSB/Rolle.pdf), lu le 2026-12-11) | [V] sur le DSB (source secondaire savante) ; l'imprimé de 1691 n'est pas lu |
| 2. aucune (partie commune) | La bible A3 (l. 232-233) n'a « pas d'anecdote propre à la notion » ; Napier et Briggs (tables lues dans les deux sens) relèvent du logarithme. L'énigme du cube est une situation modèle | bible A3 | non utilisé |
| 3. aucune | Non utilisés : « Rolle's 1691 proof covered only the case of polynomial functions » et « did not use the methods of differential calculus » (sans note dans l'article) ; « first proved by Cauchy in 1823 » ; le nom « Rolle's theorem » employé d'abord par Drobisch (1834) puis Bellavitis (1846), d'après Cajori ; Rolle aurait décrit le calcul infinitésimal comme « a collection of ingenious fallacies » | [Wikipédia, *Rolle's theorem*, History](https://en.wikipedia.org/wiki/Rolle%27s_theorem) ; [MacTutor, *Michel Rolle*](https://mathshistory.st-andrews.ac.uk/Biographies/Rolle/) | [S] ; la formule « ingenious fallacies » est celle de MacTutor, pas une citation de Rolle |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Rolle** : l'énoncé « entre deux racines consécutives » et le mot « cascade » sont lus dans le DSB, pas
   dans l'imprimé de 1691 (non trouvé en ligne lors de cette séance ; une source MAA,
   `old.maa.org/.../Washington_Rolle_ed.pdf`, n'a pas répondu). La bible (A4 l. 289-290, A5 l. 337-339)
   marque [V] « collection d'ingénieux sophismes » : c'est la paraphrase de MacTutor, non une citation de
   Rolle ; à corriger dans la bible (autre séance) et à ne pas afficher entre guillemets. Le nom du théorème :
   Bellavitis 1846 (DSB, MacTutor) ou Drobisch 1834 (Wikipédia d'après Cajori) : non tranché, non affiché.
2. **Le ℝ de 2020 N, 8-a** : glyphe cassé sur le scan, résolu par le contexte dans la vérification du sujet
   (`fonction-exponentielle.md` l. 58, l. 77-84) ; on l'affiche comme ℝ, comme le fichier.
3. **Les transcriptions** (2020 N, 2021 N, 2024 N, SM 2019 N) : statut « vérifié » repris sans relire les
   scans. L'extrait SM 2019 de `derivabilite-etude-fonctions.md` n'a pas eu de vérification propre (l. 34-37).
4. **∛ et les racines n-ièmes** : absentes des capacités du cadre SM (`maths-sm.yaml` l. 37-75) ; la bible les
   met en « pour aller plus loin ». Aucun ∛ n'est affiché ; la scène calcule.
5. **La dérivabilité de f⁻¹** (f′(f⁻¹(b)) ≠ 0 ⇒ f⁻¹ dérivable en b) : admise dans `formule`. Non vérifié si
   le programme SM la démontre ; `sm 1.3.7` dit « Etudier la dérivabilité ».
6. **L'IAF appliquée aux suites au bac SM** : la bible (A5 l. 302-308) la dit « marqueur » des problèmes SM
   [PROPRE] ; aucun sujet transcrit de `docs/sujets/maths/` ne la contient (`_incoming/` non consulté pour
   cette question). Les gabarits 8 et 9 portent `sujet` « forme d'entraînement ».
7. **La lecture affine de `retour-cube`** (1 L → 1/12 dm) : hors capacité ; affichée comme « une image ».
8. **L'ordre des leçons** : l'exponentielle suppose la formule de la réciproque acquise
   (`fonction-exponentielle.md` l. 529, « à confirmer ») ; à vérifier dans `web/src/lib/curriculum.ts` que
   `reciproque` précède `exponentielle` dans le parcours.
9. **Les encadrés « admis ici »** (§7) ne sont pas dans les sujets ; f″ de SM 2019 est calculée par la leçon,
   pas citée.
10. **Les conceptions ajoutées** (+prop à +q) : sans mesure de fréquence.
11. **Niveaux R / E / P** des gabarits et poids de tirage : lecture de l'auteur.
12. **390 px** : options longues de `bac`, `bac-2-trace`, `bac-sm`, `bac-sm-fin` (deux lignes chacune) ; la
    fenêtre orthonormée de `cube` (x³ sort vite du cadre : fenêtre [−9 ; 9]², à regarder) ; la jauge de `toile`
    avec un jeu neuf.
13. **`toile`** : le jeu `rac2` (√(x + 2)) n'est pas dans la liste `FONCS` de `suites-outils.js` ; à ajouter
    dans la copie, pas dans l'original.
14. **Les fiches de glossaire** `bijection` (déjà demandée par la TVI), `reciproque`, `rolle`, `taf`, `iaf` sont
    à écrire.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **Une leçon, deux parties** : partie commune (A3) puis « Programme SM » (A5) montrée à tous avec « Passer à
   la suite », comme ADR 0052 point 4. **Choix par défaut : retenu.** L'autre voie (A5 dans une leçon SM à part,
   comme `complexes-4`) laisserait la route `/pilote/reciproque` à 24 étapes et créerait une route de plus.
2. **L'énigme du cube** (situation modèle). **Choix par défaut : retenu**, parce qu'elle porte les trois idées
   (un seul antécédent, le reflet, la pente 1/m) et le pari de la bible (f⁻¹(8) = 2, et non 1/512). L'autre
   voie : la table de conversion lue dans les deux sens (bible, analogie), linéaire, donc sans tangente.
3. **Pas d'histoire dans la partie commune** (la bible n'en a pas) ; Rolle 1691 en pari d'histoire SM.
   **Choix par défaut : retenu.**
4. **`expression` (`sm 1.2.6`) montrée à tous**, sans mention SM, parce qu'elle porte le pari contre « f⁻¹ =
   1/f » ; son gabarit (2) est réservé à SM. **Choix par défaut : retenu.** L'autre voie (la marquer « Programme
   SM ») ferait perdre B-inv aux PC et SVT ailleurs qu'en `q1`.
5. **Recouvrement avec l'exponentielle** (`reflet-pente`, `derivee` y font déjà la pente 1/m et la formule) :
   **choix par défaut**, garder `pente-pari` et `formule` ici sur une fonction générique, et placer cette
   leçon avant l'exponentielle dans le parcours (§9.3 point 8). Si l'ordre ne peut pas changer, `pente-pari`
   devient une question « Vérifie » qui renvoie à l'exponentielle.
6. **L'IAF et les suites** : cette leçon enseigne l'IAF et un pas de contraction (`iaf-ecart`,
   `contraction-pari`, gabarit 9) ; la séance 2 des suites a déjà un gabarit 14 `accroissements-finis`.
   **Choix par défaut** : le gabarit 9 d'ici et le 14 des suites partagent le même code (un module), chaque
   leçon le tire avec ses poids ; l'intervalle instable et k = 1 restent aux suites.
7. **Bilan sur la partie commune seule** (les PC et SVT qui ont sauté la partie SM ne voient pas de copie de
   Rolle). **Choix par défaut : retenu** ; les pièges SM sont renvoyés aux gabarits 6 à 9 par `fin`.
8. **Les scènes** : six copies (§3.4), dont `courbe` pour quatre étapes seulement. **Choix par défaut :
   retenu** (le segment J sur l'axe des ordonnées existe dans `courbe`, pas dans `miroir`). L'autre voie :
   ajouter le segment à `reflet` et retirer `courbe`.
9. **Le rappel à 31,6 %** en SM (12ᵉ sur 38), au-dessus du seuil de 30 % d'A8 de peu. **Choix par défaut :
   retenu**. Si `pilotes-regles` compte autrement (par exemple sans `fin`), déplacer `rappel` après
   `pente-pari` (13ᵉ : 34 % en SM, 54 % en PC et SVT).
10. **L'option « sur ℝ » de `iaf-ecart`** : prémisse fausse, conclusion juste (même lecture que `bac-2-mono` de
    la TVI). **Choix par défaut : retenu**, à confirmer par le relecteur avec la décision 15 de la TVI.
11. **Les intervalles** : virgule comme la leçon A (`[0, 3]`) ou point-virgule comme la TVI ? **Choix par
    défaut** : point-virgule dans les étapes (des bornes décimales : `[9 ; 9,3]`), virgule dans les citations
    et les lignes du bac, comme la TVI (une phrase de `bac` le dit).
12. **Leurres mal formés** ([3 ; −1] dans `rappel` et `q2`, I-ord) : **choix par défaut : retenus**, comme
    `image-dec` et `q3` de la TVI (c'est l'erreur écrite par les élèves, `lesson.md` l. 569).
13. **Le titre de page** « Fonction réciproque, Rolle et accroissements finis » : ne souffle aucun pari.
    **Choix par défaut : retenu.**
14. **SM 2019 affiché à tous** (partie 9) : le sujet est hors de `_incoming/` (statut vérifié), et ADR 0052
    point 3 montre déjà un sujet SM à toutes les filières. **Choix par défaut : retenu**, dans la partie
    « Programme SM ».
