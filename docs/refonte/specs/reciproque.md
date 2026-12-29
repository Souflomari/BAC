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
> cités) ; pour l'IAF et le TAF au bac SM, `docs/sujets/_incoming/maths-sm-202{1..5}-n.md` (statut
> « vérifié » en tête de chaque fichier, 2026-08-27). Décision de cadrage : ADR 0052, point 4 (partie SM
> montrée à tous, rien de masqué). **Révisé le 2026-12-11** d'après deux critiques (§11).
>
> **Format** : 40 étapes (24 en PC et SVT, qui sautent la partie SM), 34 questions (8 paris de prédiction,
> 26 questions à bonne réponse dont 5 « Vérifie »), 2 manipulations, 4 étapes sans action, 10 gabarits. **Partie commune** (fiche
> A3) : étapes 1 à 20 ; **partie « Programme SM »** (fiche A5) : étapes 21 à 36 ; **bilan** commun : 37 à 40.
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
verticale. La droite y = x est celle que les sujets appellent **la première bissectrice** du repère
(SExp 2020 N, 8-b, `fonction-exponentielle.md` l. 112) : la leçon emploie ce mot dès `pliage`. Puis, en
SM : « entre deux points d'une courbe lisse, une tangente est parallèle à la corde ».

### 1.2 Les capacités officielles (mot pour mot)

Cadres 2025 : `docs/referentiel/maths-sexp.yaml` (SExp, p. 2 du PDF) et `maths-sm.yaml` (SM, p. 2-3).
Sous-domaines : SExp « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (l. 43) ;
SM « Deuxième sous-domaine : limite et continuité » (l. 43) pour `1.2.6`-`1.2.7`, « Troisième sous-domaine :
Dérivation et étude de fonctions » (l. 53) pour `1.3.7`, `1.3.17`.

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.2.11` (l. 55) | 2 | « Déterminer la dérivée et la monotonie de la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle et la représenter graphiquement. » | `reciproque-nom`, `image-j`, `point-reflet` à `asymptote`, `pente-pari` à `retour-cube`, `rappel`, `bac` à `bac-2-trace`, `q1`, `q2`, `q3` ; gabarits 1, 3, 4, 5 |
| `sm 1.2.6` (l. 50) | 2 | « Déterminer la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle. » | `expression` (marquée « Programme SM ») ; gabarit 2 |
| `sm 1.2.7` (l. 51) | 2 | « Appliquer le théorème de la fonction réciproque (l'existence, la continuité, les variations et la représentation graphique de la fonction réciproque). » (**complète ici** ce que la leçon TVI a déclaré partiel) | `restreindre`, `reciproque-nom`, `image-j`, `point-reflet` à `asymptote`, `rappel`, `bac` à `bac-2-trace`, `q1`, `q2` ; gabarits 1, 4, 5 |
| `sm 1.3.7` (l. 61) | 2 | « Etudier la dérivabilité et déterminer la dérivée de la fonction réciproque d'une fonction continue et strictement monotone sur un intervalle. » | `pente-pari`, `formule`, `verticale-pari`, `retour-cube`, `bac-calc`, `bac-2-trace`, `q3` ; gabarits 3, 5 |
| `sm 1.3.17` (l. 71) | 3 | « Appliquer le théorème de Rolle, le théorème des accroissements finis et l'inégalité des accroissements finis dans l'étude de suites numériques du type u_{n+1} = f(u_n) ou dans l'encadrement d'expressions, de formules algébriques, de nombres réels et d'intégrales... » | `rolle-1691` à `bac-sm-fin` (partie SM) ; gabarits 6 à 10. **Suites** : `iaf-ecart`, `contraction-pari`, `bac-sm-suite` ; **expressions** (pour tout t) : `taf-encadre` ; **nombres réels** : `iaf-borne` ; **intégrales** : renvoyé à `calcul-integral` (§1.3) |

**Ce que `sexp 1.2.11` ne demande pas** : déterminer l'expression f⁻¹(x). Le sujet SExp 2024 N le dit
(« *(Il n'est pas demandé de déterminer $g^{-1}(x)$)* », `fonction-logarithme.md` l. 193). L'étape
`expression` reste montrée à tous (ADR 0052 point 4) mais porte en première ligne « Programme SM ; en PC et
SVT, le bac ne demande pas f⁻¹(x) (2024 N, II 5-a) » (§10 point 4) ; son gabarit (2) est
`filieres: ['SM']`, et aucune question du bilan commun ne demande une expression de f⁻¹. **Le mot
« bijection »** n'est pas dans le cadre SExp ni dans les sujets SExp, qui écrivent « admet une fonction
réciproque $f^{-1}$ définie sur un intervalle $J$ » (2021 N 7-a, 2024 N II 5-a) ; le sujet SM l'emploie
(« bijection de $[0\,;1]$ vers $[0\,;\beta]$ », « bijection réciproque », `_incoming/maths-sm-2024-n.md`
l. 304-306). La leçon suit la TVI (`image-sol`) : la formulation des sujets SExp pour tous, le mot
« bijection » sur une ligne marquée « Programme SM » (`reciproque-nom`).
**L'existence de la réciproque en SExp** n'a pas de capacité propre : elle est le chemin de « la fonction
réciproque d'une fonction continue et strictement monotone » de `1.2.11`, et la question qui tombe à chaque
session (§7.3) [DÉDUIT].

### 1.3 Hors de cette leçon

- **Déjà fait** : dérivabilité, composée, variations, concavité (leçon A) ; image d'un intervalle, unicité de
  f(x) = λ (TVI). `image-j` et `bac-2` s'en servent sans les réenseigner.
- **Hors cadre** [DÉDUIT] : les démonstrations des théorèmes de Rolle et des accroissements finis (admis,
  comme dans `lesson.md` l. 322) ; la dérivabilité de f⁻¹ en b quand f′(f⁻¹(b)) ≠ 0 (admise ; la formule
  se retrouve par la composée, `formule`).
- **Non listés dans le cadre, mais présents au bac SM** : arctan (SM 2025 N, I 5-b,
  `_incoming/maths-sm-2025-n.md` l. 194) et x^{1/3} (couvert par `sm 1.3.15` « Maitriser le calcul sur les
  puissances réelles », `maths-sm.yaml` l. 69, p. 3) ; la notation ∛ et les racines n-ièmes sont à la bible A3
  en « Pour aller plus loin ». **Renvoyés** à `fonction-exponentielle` (puissances réelles) et à
  `calcul-integral` (arctan) ; rien n'est affiché ici (§9.3 point 4).
- **Renvoyé à `calcul-integral`** : l'encadrement d'intégrales, dernière forme de `sm 1.3.17`, se traite avec
  `sm 1.4.4` « Appliquer le calcul intégral pour prouver certaines inégalités… » (`maths-sm.yaml` l. 81, p. 3).
- **Laissé aux suites (séance 2)** : la monotonie et la limite d'une suite contractante au-delà d'un pas de
  majoration ; l'intervalle instable et k = 1 (ids `iaf-intervalle-instable`, `contraction-k-pas-strict`,
  `suites-numeriques.md` l. 523).
- **Enrichissement marqué** : la lecture affine « 1 L de plus, le côté grandit d'à peu près 1/12 dm » de
  `retour-cube` (une image de la tangente, pas une capacité du cadre ; marquée « une image » dans le texte).

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 24 (1 à 20, 37 à 40) | 24 | 40 |
| Partie SM (21 à 36) | montrée, sous le titre « Programme SM » ; première ligne de `rolle-1691` : « Programme SM. En PC et SVT, ce n'est pas à ton programme. », bouton « Passer à la suite » (`data-aller="q1"`, forme de la partie SM de `complexes-moteur.js`). Source de la frontière : le sous-domaine SExp 1.2 (`maths-sexp.yaml` l. 45-68, p. 2-3) ne contient aucune capacité Rolle, TAF ou IAF, que le cadre SM porte en `sm 1.3.17` (`maths-sm.yaml` l. 71, p. 3) ; renvoi : la note de lecture du transcripteur, `maths-sexp.yaml` l. 133. Décision : ADR 0052 point 4 (on ne masque rien) | idem | faite |
| `expression` (`sm 1.2.6`) | montrée, première ligne « Programme SM ; en PC et SVT, le bac ne demande pas f⁻¹(x) (2024 N, II 5-a) » ; aucun bouton (l'étape est courte, et son leurre B-inv sert à tous) | idem | faite |
| `reciproque-nom` | formulation des sujets SExp ; la ligne « bijection » marquée « Programme SM » | idem | faite |
| Calcul | « L'utilisation de la calculatrice non programmable est autorisée » (en-tête des sujets SExp, `_incoming/maths-sexp-2018-n.md` l. 232) ; aucune étape n'en demande | idem | « L'usage de la calculatrice n'est pas autorisé » (en-tête des sujets SM, `_incoming/maths-sm-2021-n.md` l. 236) : toute réponse est exacte (fractions, entiers, √ de carrés) ; les décimales affichées (énigme) viennent de la scène. Le cadre de maths ne dit rien de la calculatrice (`maths-sm.yaml` l. 143 ; `maths-sexp.yaml` l. 132) |
| Bac affiché | SExp 2020 N (§7.1), 2021 N (§7.2), 2024 N (`q3`) | idem | idem, plus SM 2024 N, Ex. 1, 8 (commenté) et SM 2019 N (complété) (partie 9) |

---

## 2. L'énigme et son retour

**L'énigme (partie 1, situation modèle annoncée comme telle).** Un réservoir cubique contient 8 L : son
côté mesure 2 dm (1 L = 1 dm³). On veut qu'il contienne 9 L.

1. **`cube-pari`** (pari) : « Le côté doit grandir de… » environ 8 mm · environ 2,5 cm (le côté grandit
   comme le volume, d'un huitième) · environ 1 dm (un litre de plus, un décimètre de plus). La révélation
   trace V = c³ (c ≥ 0), la droite V = 9 et lit c ≈ 2,08 dm : 8 mm.
2. **`cube-curseur`** (manipulation) : le curseur fixe le volume V (cinq crans : 1 ; 2 ; 4 ; 6 ; 9 L) ; la
   droite horizontale descend jusqu'à la courbe et la scène lit le côté (1 ; 1,26 ; 1,59 ; 1,82 ; 2,08 dm,
   calculés par le code). À chaque volume, **un seul** côté. Fenêtre orthonormée [0 ; 10]² (le reflet de
   `retour-cube` l'exige ; le cran de 20 L, qui imposait [0 ; 20]² et écrasait la courbe, est retiré).

**Les questions laissées ouvertes : le côté est-il une fonction du volume, et comment la tracer ? Pourquoi
un litre de plus ne donne-t-il que 8 mm ?**

**Le retour (partie 5, `retour-cube`, §5.3).** Le côté est f⁻¹(V), f(c) = c³ ; sa courbe est le reflet de
celle de f dans y = x ; la pente de la tangente en (8 ; 2) est (f⁻¹)′(8) = 1/f′(2) = 1/12 : un litre de plus
fait grandir le côté d'à peu près 1/12 dm, environ 8 mm (une image de la tangente, §1.3 ; 1/12 dm ≈ 8,3 mm,
la vraie valeur est 8,0 mm).

---

## 3. La chaîne des idées

1. Résoudre y = ax + b en x ; symétrique par rapport à y = x (rappel) → 2. énigme : du volume au côté,
un seul côté par volume → 3. q(x) = x² prend deux fois la valeur 4 : on restreint à un intervalle où q est
strictement monotone → 4. le nom : continue et strictement monotone sur I, f admet une fonction réciproque
f⁻¹ définie sur J = f(I) ; f⁻¹ : J → I ; y = f(x) ⇔ x = f⁻¹(y) (en SM : f est une bijection de I sur J) →
5. (SM) trouver f⁻¹(x) en résolvant, et f⁻¹ n'est pas 1/f → 6. J se calcule, dans le sens des variations,
avec les limites aux bornes ouvertes → 7. un point (a ; b) devient (b ; a) → 8. toute la courbe se reflète
dans la première bissectrice ; f⁻¹ est continue → 9. même sens de variation → 10. une asymptote
horizontale devient verticale → 11. une pente m devient 1/m → (pause et rappel) → 12. la formule
(f⁻¹)′(b) = 1/f′(f⁻¹(b)), par la composée → 13. f′(a) = 0 : tangente verticale, f⁻¹ non dérivable en b →
14. retour → 15. le bac (2020 N commenté, 2021 N complété) → 16. (SM) Rolle, 1691 : entre deux racines de
P, une racine du polynôme dérivé → 17. le théorème de Rolle ; |x| le fait tomber ; l'appliquer à f′ pour
atteindre f″ → 18. la corde et la tangente parallèle : le TAF → 19. le TAF encadre une expression pour tout
t, c restant inconnu → 20. l'IAF ; majorer |f′|, pas f′ → 21. la contraction |u_{n+1} − α| ≤ k|u_n − α|,
puis kⁿ → 22. SM 2024 N, Ex. 1, 8 (commenté), puis SM 2019 N, Ex. 4, I-3 (complété) → 23. bilan.

**Une lettre par objet** : f, la fonction générique, et le cube f(c) = c³ (énigme, `point-reflet`,
`pliage`, `retour-cube`) ; q(x) = x² (`restreindre`) ; r(x) = x² + 1 (`expression`) ; g(x) = (x + 1)/(x − 1)
(`image-j`, `sens-pari`) ; h(x) = 2 − 1/x (`asymptote`) ; k(x) = (x − 1)³ + 1 (`pente-pari`,
`verticale-pari`) ; f et g des sujets du bac, telles que les sujets les nomment (f, a, (a_n) pour SM 2024 N) ;
P (Rolle) ; d(x) = x³ − 3x (`rolle-fprime`) ; s(x) = √x (`corde-pari`, `taf-encadre`, `iaf-borne`) ;
v(x) = 1/x (`valeur-abs`) ; w(x) = √(x + 2) et (u_n) (`iaf-ecart`, `contraction-pari`). **k comme lettre de
fonction ne sert qu'aux étapes 12 et 15** ; à partir de la partie 8, k est la lettre de l'auteur pour la
borne de |f′| (le cadre ne nomme aucune constante, `maths-sm.yaml` l. 71 ; les sujets donnent sa valeur,
1/2 ou 1/3 : `_incoming/maths-sm-2021-n.md` l. 390, `maths-sm-2022-n.md` l. 188) : `iaf-borne` le dit une fois.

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
| 10 | `retour-cube` | le cube, la tangente en (2 ; 8) de pente 12 ; au `reveal`, le reflet, la tangente en (8 ; 2), et les étiquettes d'axes qui s'échangent (« V (L) » en abscisse, « c (dm) » en ordonnée) |

**Hors figure** : `restreindre`, `reciproque-nom`, `expression`, `image-j` sont sur `courbe` (une courbe, des
droites horizontales, l'image J en segment épais sur l'axe des ordonnées : ce que `courbe` sait déjà
faire) ; `rappel` (entre `pente-pari` et `formule`) est sur `reflet`, jeu `cube`, sans lecture : `formule`
revient au jeu `k3` tel que `pente-pari` l'a laissé ; la partie 6 sur `reflet` (jeux `bac20`, `bac21`).

**Le nombre de fonctions** (cube, g, h, k, cube) : une critique propose de remplacer h par g pour
l'asymptote. Non retenu (§11) : g est prise sur ]1 ; 3] pour que J ait une borne fermée (`image-j`), et n'y
a pas d'asymptote horizontale. Chaque étape qui change de fonction (`point-reflet`, `sens-pari`,
`asymptote`) le fait **avant** sa question, reflet caché : le seul changement révélé reste le reflet.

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
| 7 | `taf-encadre` | la même courbe, corde de 1 à 1 + t (t = 3 affiché) ; au `reveal`, les tangentes en 1 et en 1 + t, pentes 1/2 et 1/4, de part et d'autre de la corde |
| 8 | `iaf-borne` | s près de 9 : la corde de 9 à 9,3 et la tangente en 9 de pente 1/6 |
| 9 | `valeur-abs` | v(x) = 1/x sur [2 ; 4], tangentes en 2 et 4 ; au `reveal`, leurs pentes −1/4 et −1/16 |

`iaf-ecart` et `contraction-pari` sont sur `toile` (l'escalier et la jauge des écarts) ; la partie 9 sur
`der` (jeux `bac24`, sans courbe, puis `bac19`). **Ses paris** : `rolle-abs`, `corde-pari` ; `rolle-1691`
(histoire) et `contraction-pari` (toile) complètent.

### 3.3 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Un seul antécédent | Antécédent | 4 |
| 3 | La courbe de f⁻¹ | Courbe | 4 |
| 4 | La pente de f⁻¹ | Pente | 4 (dont le rappel) |
| 5 | Retour à l'énigme | Retour | 1 |
| 6 | Au bac | Au bac | 4 |
| 7 | Programme SM : Rolle | Rolle | 4 |
| 8 | Programme SM : accroissements finis | TAF | 7 |
| 9 | Programme SM : au bac | Bac SM | 5 |
| 10 | Bilan | Bilan | 4 |

**40 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D `deriv` ;
M manipulation. **Le rappel est la 13ᵉ étape sur 40 (32,5 %)**, après `pente-pari` (A8 ; `pilotes-regles.mjs`
calcule `n / etapes.length` avec n compté à partir de 1, seuil 0,3 : la 12ᵉ place aurait donné 30,0 %, à la
limite ; §10 point 9). En PC et SVT, l'élève le rencontre à la 13ᵉ étape sur 24 vues. A7 : les étapes sans
action (`reciproque-nom`, `rolle-nom`, `taf-nom`, `fin`) ne sont jamais deux de suite ; aucune série de plus
de 5 étapes sans pari ni « Vérifie » (le code compte toute étape à `pari` ou `verifie`, Q compris ;
ici, jamais deux étapes sans question de suite).
**Titres** : aucun titre ne dit « symétrique », « 1/m », « verticale », « parallèle », « milieu »,
« hypothèse », « négative » avant le pari ou la question qui le révèle (« La courbe de f⁻¹ » plutôt que
« Le miroir »).

### 3.4 Les scènes : réutilisées, adaptées (aucun type nouveau)

| Scène | Origine (fichier, scène) | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `derivation-scenes-a.js`, `savoir` | **copiée** | test « y = 2x + 3 : x = ? » ; trois lignes de rappel |
| `reflet` | `exponentielle-scenes-a.js`, `miroir` | **adaptée** | ln et exp remplacés par une liste fermée (`cube0` : V = c³, c ≥ 0, fenêtre [0 ; 10]², axes « c (dm) », « V (L) », étiquettes échangées quand `refl` passe à 1 ; `cube`, `homo`, `h2`, `k3`, `bac20`, `bac21`), chacune avec sa fenêtre orthonormée calculée. **Gardés** : la diagonale (`diag`), un point, son reflet et le segment perpendiculaire (`pA`, `pA2`, `perp`), le pliage (`refl`, `pathAt` généralisé à toute f), la tangente et sa reflétée avec le triangle de pente qui échange ses côtés (`tanB`, `tanB2`, `rb`), l'asymptote et son reflet (`asym`), la droite horizontale y = k, son point et sa lecture (`kOn`, `k`, `kT` : énigme et curseur). **Adapté** : le cas m = 0 (la reflétée devient verticale, sans triangle). **Retirés** : les zones, la tangente y = x + 1 et le zoom |
| `courbe` | `tvi-scenes-a.js`, `courbe` | **copiée**, liste neuve | jeux `parab3` (x² sur [−3 ; 3], droite y = 4, deux points), `r1` (x² + 1 sur [0 ; +∞[), `homo` (g sur ]1 ; 3], asymptote x = 1, segment J sur l'axe des ordonnées, ouvert vers +∞, fermé en 2) ; `seg`, `asy`, points et lectures inchangés |
| `der` | `derivation-scenes-a.js`, `der` | **adaptée** | jeux `rolle` (P), `abs1` (copie de `abs` avec |x| sur [−1 ; 1]), `cub` et `cub2` (repris tels quels), `corde` (√x, corde par `sec` avec a = 1, h = 3 ; sert aussi `taf-encadre`, tangentes par `tans`), `rac9` (√x sur [8 ; 10]), `inv24` (1/x sur [2 ; 4]), `bac24` (axes seuls : l'énoncé est dans le panneau), `bac19`. **Ajout** : `par` (0 → 1), une droite de la pente de la corde qui glisse depuis la corde jusqu'au point de contact calculé par les outils (mêmes primitives que `tans`) |
| `toile` | `suites-scenes-a.js`, `toile` | **copiée**, jeu neuf | jeu `rac2` (w(x) = √(x + 2), I = [0 ; +∞[, α = 2, u₀ = 0) ; escalier (`k`), jauge des écarts |u_n − α| (`gj`) |
| `quiz` | `derivation-scenes-c.js`, `quiz` | **copiée** | trois copies fautives du bilan |
| `end` | `derivation-scenes-c.js`, `end` | **copiée** | six lignes (§4, `fin`) |

---

## 4. Les étapes, question par question (avant / après)

Même lecture que la leçon TVI : **avant** (partie, scène : titre / sous-titre, ce que la figure dessine, ce
que l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du §6). Trois options
de même forme, aucune question oui/non ; aucune bonne réponse affichée avant sa question ; aucun leurre réfuté
par l'écran avant la question. Leurres qui reprennent une forme mal écrite, parce que c'est l'erreur
affrontée : `rappel` et `q2` ([3 ; −1], I-ord, comme `image-dec` de la TVI). **Options exclusives** : deux
options ne sont jamais l'une un cas particulier de l'autre (sinon la plus prudente se devine). **Copies du
bilan** : la consigne est « Que penses-tu de cette copie ? », jamais « Son erreur ? » (qui dirait d'avance
qu'il y en a une).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V | « Ce qu'il faut savoir » / « aller et retour » ; au centre « y = 2x + 3 : x = ? » ; trois lignes cachées. | lignes : « f strictement croissante sur [a ; b] : f([a ; b]) = [f(a) ; f(b)] ; décroissante : [f(b) ; f(a)] » ; « le symétrique de (a ; b) par rapport à y = x est (b ; a) » ; « (u∘v)′ = v′ × (u′∘v) ». | ✓ x = (y − 3)/2 · ✗ x = (y + 3)/2 (S-1) · ✗ x = 2y + 3 (+ech) |

### Partie 1 · L'énigme (scène `reflet`, jeu `cube0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `cube-pari` · P | entièrement rédigée ci-dessous | | |
| 3 `cube-curseur` · M · `ctl:'V'` | même scène ; curseur « volume » à cinq crans (1 ; 2 ; 4 ; 6 ; 9 L) ; `need` : trois crans vus, ou « Montre-moi ». | à chaque cran, la droite horizontale et le point suivent, lecture « c ≈ … dm ». `fort` : « À chaque volume, un seul côté. » Texte : les deux questions ouvertes du §2. | (manipulation) |

`cube-pari` (P) : « L'énigme » ; « Le réservoir cubique » / « situation modèle » ; axes c (dm) et V (L),
**aucune courbe**, le point (2 ; 8) seul. Texte : 8 L, côté 2 dm, 1 L = 1 dm³ ; on veut 9 L. « Le côté doit
grandir de… » « environ 8 mm » · « environ 2,5 cm » (+prop, principal) · « environ 1 dm » (+lin). Révélation :
la courbe V = c³ se trace, puis la droite V = 9 et le point (2,08 ; 9), lecture « c ≈ 2,08 dm ». Retours : (+prop)
« Le volume a grandi d'un huitième ; le côté, bien moins : regarde la lecture. » ; (+lin) « Un litre est un
cube de 1 dm de côté, pas une longueur ajoutée au côté. »

### Partie 2 · Un seul antécédent (scène `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `restreindre` · Q (`sm 1.2.7`) · jeu `parab3` | « Un seul antécédent » ; « q(x) = x² » / « sur [−3 ; 3] » ; la parabole, la droite y = 4, **sans les points**. Texte : q(−2) = q(2) = 4 : la valeur 4 a deux antécédents. On veut que chaque valeur n'en ait qu'un. | les deux points (−2 ; 4), (2 ; 4) ; la moitié droite de la parabole en trait plein, la gauche en discret ; `apres` : « Sur [0 ; 3], q est strictement croissante : chaque valeur de [0 ; 9] a un seul antécédent. [−3 ; 0] conviendrait aussi. » | « On garde q sur… » ✓ [0 ; 3] · ✗ [−1 ; 3] (B-restr) · ✗ [−2 ; 2] (+ant). Trois intervalles de même allure, dont aucun n'est réfuté par le texte (qui ne parle que de 4). Indices : (B-restr) « Sur [−1 ; 3], combien d'antécédents a 1 ? » ; (+ant) « Sur [−2 ; 2], combien d'antécédents a 1 ? » |
| 5 `reciproque-nom` · sans action | la moitié droite de la parabole. Texte : [[reciproque\|fonction réciproque]]. `tex` : f continue et strictement monotone sur un intervalle I ⇒ f admet une fonction réciproque f⁻¹ définie sur l'intervalle J = f(I) ; f⁻¹ : J → I ; pour x ∈ I et y ∈ J, y = f(x) ⇔ x = f⁻¹(y). Ligne marquée « Programme SM » : « on dit que f est une [[bijection\|bijection]] de I sur J ». | `seq` : une flèche de y vers x sur la courbe ; `fort` : « f⁻¹ remonte d'une valeur à son unique antécédent. » (Rien sur la continuité ni sur le sens de variation de f⁻¹ : `pliage` et `sens-pari` les font trouver.) | |
| 6 `expression` · Q (`sm 1.2.6`) · jeu `r1` | « Trouver f⁻¹ » / « r(x) = x² + 1 sur [0 ; +∞[ » ; la courbe, **sans lecture**. Première ligne : « Programme SM ; en PC et SVT, le bac ne demande pas f⁻¹(x) (2024 N, II 5-a). » Texte : r est continue et strictement croissante, r([0 ; +∞[) = [1 ; +∞[. Pour y ≥ 1, on résout y = x² + 1. | lecture « y = 5 → x = 2 = √(5 − 1) » ; `apres.tex` : r⁻¹(x) = √(x − 1), x ∈ [1 ; +∞[ ; `apres` : « f⁻¹ n'est pas 1/f : le −1 est une notation, pas un exposant. » | « r⁻¹(x) = ? » ✓ √(x − 1) · ✗ −√(x − 1) (B-restr) · ✗ 1/(x² + 1) (B-inv, principal). Indices : (B-restr) « r⁻¹ prend ses valeurs dans [0 ; +∞[. −√(x − 1) peut-il en être ? » ; (B-inv) « r⁻¹(5) doit être l'antécédent de 5. Que vaut 1/(5² + 1) ? » |
| 7 `image-j` · Q (`sexp 1.2.11`, `sm 1.2.7`) · jeu `homo` | « L'intervalle J » / « g(x) = (x + 1)/(x − 1) sur ]1 ; 3] » ; la courbe, l'asymptote x = 1, **aucun segment**. Texte : g′(x) = −2/(x − 1)² ; g(3) = 2 ; lim_{x→1⁺} g(x) = +∞. | le segment J sur l'axe des ordonnées, fermé en 2, ouvert vers le haut ; `apres` : « g décroît : la borne fermée 3 donne la borne fermée 2, et la borne ouverte 1 donne la limite +∞. J se calcule, il ne se recopie pas. » | « g⁻¹ est définie sur J = ? » ✓ [2 ; +∞[ · ✗ ]1 ; 3] (I-rec) · ✗ ]2 ; +∞[ (+7 : borne atteinte prise pour ouverte). Indices : (I-rec) « J est l'ensemble des valeurs de g. 3 en est-il une ? » ; (+7) « g(3) = 2 : la valeur 2 est-elle prise ? » |

### Partie 3 · La courbe de f⁻¹ (scène `reflet`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `point-reflet` · Q (`sexp 1.2.11`, `sm 1.2.7`) · jeu `cube` | « La courbe de f⁻¹ » ; « f(x) = x³ » / « sur ℝ » ; la courbe de f, le point (−2 ; −8) ; **ni diagonale ni reflet**. Texte : f est continue et strictement croissante sur ℝ, et f(ℝ) = ℝ : f admet une réciproque définie sur ℝ ; f(−2) = −8. | la diagonale y = x, le point (−8 ; −2), le segment qui les joint, perpendiculaire à y = x ; `apres` : « Échanger les coordonnées, c'est la symétrie par rapport à y = x. » | « Quel point est sur la courbe de f⁻¹ ? » ✓ (−8 ; −2) · ✗ (2 ; 8) (+sym) · ✗ (−2 ; −1/8) (B-inv). Indices : (+sym) « f⁻¹(−8) est l'antécédent de −8. Lequel ? » ; (B-inv) « f⁻¹(−2) n'est pas 1/f(−2). Quel nombre a pour cube −8 ? » |
| 9 `pliage` · M · `ctl:'plie'` | même scène ; texte : « Plie la figure le long de y = x. » ; `need` : pliage fait, ou « Montre-moi ». | la courbe glisse et reste en reflet ; `fort` : « La courbe de f⁻¹ est la symétrique de celle de f par rapport à la première bissectrice, la droite d'équation y = x. » `apres` : « Le reflet d'une courbe d'un seul trait est d'un seul trait : f⁻¹ est continue sur J. » | (manipulation) |
| 10 `sens-pari` · P · jeu `homo` | « Le sens de variation » / « g(x) = (x + 1)/(x − 1) sur ]1 ; 3] » ; la courbe de g, l'asymptote x = 1, la diagonale ; **reflet caché**. Texte : g est strictement décroissante (`image-j`). « Sur J = [2 ; +∞[, g⁻¹… » | le reflet sur [2 ; +∞[, de (2 ; 3) vers la droite ; `apres` : « Le miroir échange x et y sans retourner la montée : f⁻¹ a le sens de variation de f. » | « elle décroît, comme g » · « elle croît : le miroir renverse le sens » (+sens, principal) · « elle croît, comme 1/g, l'inverse de g » (B-inv). Retours : (+sens) « Regarde : en descendant de gauche à droite, le reflet descend aussi. » ; (B-inv) « 1/g croît bien, mais g⁻¹ n'est pas 1/g. » |
| 11 `asymptote` · Q (`sexp 1.2.11`) · jeu `h2` | « Une asymptote » / « h(x) = 2 − 1/x sur ]0 ; +∞[ » ; la courbe, la droite y = 2, la diagonale ; **reflet caché**. Texte : h est continue et strictement croissante sur ]0 ; +∞[ ; elle admet une réciproque définie sur ]−∞ ; 2[ ; lim_{x→+∞} h(x) = 2. | le reflet et la droite x = 2 en pointillés ; `apres` : « Dans la symétrie par rapport à la première bissectrice, l'asymptote y = 2 devient x = 2. » (Rien de général sur les droites horizontales : c'est la réponse de `verticale-pari`. La perpendiculaire à y = x, sa propre symétrique, est dite à la ligne 3 de `bac-calc`, où le sujet en a besoin.) | « Sa symétrique, pour la courbe de h⁻¹ : » ✓ l'asymptote verticale x = 2 · ✗ l'asymptote horizontale y = 2 (+asy) · ✗ l'asymptote verticale x = 0 (+asy : l'autre asymptote de h, gardée telle quelle). Indices : (y = 2) « Le point (5 ; 2 − 1/5) devient (2 − 1/5 ; 5). Quand l'ordonnée grandit, de quoi l'abscisse s'approche-t-elle ? » ; (x = 0) « x = 0 est déjà asymptote à la courbe de h. Le miroir laisse-t-il les axes en place ? » |

### Partie 4 · La pente de f⁻¹ (scène `reflet`, jeu `k3`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `pente-pari` · P | « La pente de f⁻¹ » / « k(x) = (x − 1)³ + 1 » ; la courbe de k, la diagonale, la tangente en (2 ; 2) et son triangle « avance 1, monte 3 » ; **reflet de k caché**. Texte : k′(x) = 3(x − 1)², k′(2) = 3 ; (2 ; 2) est sur y = x. « Reflétée dans y = x, la pente de cette tangente devient… » | la tangente et son triangle se reflètent (`rb`, 2 600 ms) : « avance 3, monte 1 » ; `apres` : « Le miroir échange avancer et monter : une pente m devient 1/m. » | « 1/3 » · « 3 » (+garde, principal) · « −3 » (+sens). Retours : (+garde) « Le triangle a échangé ses côtés : avancer de 3 pour monter de 1. » ; (+sens) « La reflétée monte encore : sa pente reste positive. » |
| 13 `rappel` · V (pause, A8) · jeu `cube` | texte : « mi-parcours : c'est le bon moment pour une pause, puis un rappel ». Le cube et son reflet, sans lecture. La question porte sur la partie 2. | `apres` : « J se calcule : f décroît, les bornes s'échangent. » Puis `formule` remet le jeu `k3` et sa tangente reflétée, tels que `pente-pari` les a laissés. | « f(x) = 3 − 2x sur [0 ; 2]. f⁻¹ est définie sur… » ✓ [−1 ; 3] · ✗ [0 ; 2] (I-rec) · ✗ [3 ; −1] (I-ord) |
| 14 `formule` · D puis Q (`sexp 1.2.11`, `sm 1.3.7`) | un point courant (a ; b) sur k, (b ; a) sur le reflet (révélé), les pentes m et 1/m. `deriv` : 1. f(f⁻¹(y)) = y pour tout y de J · r : « f⁻¹(y) est l'antécédent de y » ; 2. f′(f⁻¹(y)) × (f⁻¹)′(y) = 1 · r : « dérivée d'une composée (leçon A) ; f⁻¹ dérivable en y quand f′(f⁻¹(y)) ≠ 0, admis » | `apres.tex` : (f⁻¹)′(b) = 1/f′(a), avec a = f⁻¹(b) ; `fort` : « On dérive f au point de départ a, jamais au point d'arrivée b. » | « La ligne suivante ? » ✓ (f⁻¹)′(y) = 1/f′(f⁻¹(y)), si f′(f⁻¹(y)) ≠ 0 · ✗ (f⁻¹)′(y) = 1/f′(y), si f′(y) ≠ 0 (B-fb) · ✗ (f⁻¹)′(y) = f′(f⁻¹(y)), si f′(f⁻¹(y)) ≠ 0 (+inv). Indices : (B-fb) « Dans la ligne 2, en quel point f′ est-elle calculée ? » ; (+inv) « La ligne 2 est un produit égal à 1. Que vaut alors (f⁻¹)′(y) ? » |
| 15 `verticale-pari` · P | entièrement rédigée au §5.1 | | |

### Partie 5 · Retour à l'énigme (scène `reflet`, jeu `cube0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `retour-cube` · D puis Q | entièrement rédigée au §5.3 | | |

### Partie 6 · Au bac (§7 ; scène `reflet`, jeux `bac20`, `bac21` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `bac` · Q | « Au bac » ; scène : titre « Bac 2020, session normale », sous-titre « Problème, question 8 », axes sans courbe ; panneau : 8-a, 8-b, 8-c cités (§7.1), l'encadré « admis ici ». Dans les lignes du bac (parties 6 et 9), coordonnées et intervalles à la virgule, comme les sujets cités (« $A(2,2)$ », « $[1, +\infty[$ ») ; une phrase le dit. | `apres` : « Le sujet ne demande pas f⁻¹(x) : la continuité, la stricte monotonie et les limites suffisent. » | « Premier geste pour 8-a ? » ✓ dire que f est continue et strictement décroissante sur ℝ, puis calculer ses limites aux bornes · ✗ résoudre l'équation f(x) = y pour écrire f⁻¹(x) (+expl) · ✗ montrer que f′(x) < 0 pour tout réel x, puis conclure (+strict). Indices : (+expl) « 8-a demande-t-il l'expression de f⁻¹ ? » ; (+strict) « Que vaut f′(2) ? » |
| 18 `bac-calc` · D commenté, une ligne choisie (8-c) | lignes 1 à 3 du §7.1 (8-a, 8-b) ; barèmes 0,5 et 0,75 cités ; la courbe de f, Δ, A(2,2), puis le reflet. Pour 8-c, seule la première moitié de la ligne 4 est écrite : « f⁻¹(2 − ln 3) = 2 + ln 3 (remarque du sujet) ». Aucune valeur de f′ n'est affichée. | ligne 4 complète, puis ligne 5 ; la tangente reflétée en (2 − ln 3, 2 + ln 3), pente −1/4 ; barème 0,5 cité | « La suite de la ligne 4 ? » ✓ f′(2 + ln 3) = −(e^{ln 3} − 1)² = −4 ≠ 0 · ✗ f′(2 − ln 3) = −(e^{−ln 3} − 1)² = −4/9 ≠ 0 (B-fb ; mène à −9/4) · ✗ f′(2 + ln 3) = (e^{ln 3} − 1)² = 4 ≠ 0 (S-1 ; mène à 1/4). Indices : (B-fb) « La remarque du sujet donne f⁻¹(2 − ln 3). À quoi sert-elle ? » ; (S-1) « f′(x) = −(e^{x−2} − 1)² : quel est son signe ? » |
| 19 `bac-2` · Q (une ligne choisie, 7-a) | titre « Bac 2021, session normale », sous-titre « Problème, question 7 » ; panneau : la définition de f, 7, 7-a, 7-b cités (§7.2), l'encadré ; **seule la ligne 1 écrite** (continuité, stricte croissance) ; **g non tracée**. | `apres` : ligne 2 écrite ; barème 0,5 cité | « La ligne de J ? » ✓ g(1) = −2 et lim_{+∞} g = +∞, donc J = g([1, +∞[) = [−2, +∞[ · ✗ g est définie sur [1, +∞[, donc J = [1, +∞[ (I-rec) · ✗ g(1) = −2 et lim_{+∞} g = +∞, donc J = ]−2, +∞[ (+7). Indices : (I-rec) « J est l'ensemble des valeurs de g. Que vaut g(1) ? » ; (+7) « g(1) = −2 : la valeur −2 est-elle prise ? » |
| 20 `bac-2-trace` · Q (une ligne choisie, 7-b) | les deux lignes écrites ; la courbe de g et la diagonale ; **reflet caché**. | le reflet, sa tangente verticale en (−2, 1) ; barème 0,75 cité | « Où commence la courbe de g⁻¹, et comment ? » ✓ en (−2, 1), avec une tangente verticale, car g′(1) = 0 · ✗ en (1, −2), avec une tangente horizontale, car g′(1) = 0 (+sym) · ✗ en (−2, 1), avec une tangente horizontale, car g′(1) = 0 (B-0). Indices : (+sym) « Le point (1, −2) est sur la courbe de g. Et son reflet ? » ; (B-0) « Que devient une droite horizontale dans la symétrie par rapport à la première bissectrice ? » |

### Partie 7 · Programme SM : Rolle (scène `der`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `rolle-1691` · P (histoire, B8) · tag `1691` | entièrement rédigée au §5.2 | | |
| 22 `rolle-nom` · sans action · jeu `rolle` | la courbe de P et sa tangente horizontale. Texte : [[rolle\|théorème de Rolle]] (admis). `tex` : f continue sur [a ; b], dérivable sur ]a ; b[, f(a) = f(b) ⇒ il existe c ∈ ]a ; b[ tel que f′(c) = 0. | la corde horizontale de (1 ; 0) à (3 ; 0), l'étiquette « f(a) = f(b) » ; `apres` : « Le théorème dit qu'un c existe, pas où il est. » `fort` : « Même hauteur aux deux bouts, dérivable entre : une tangente horizontale. » | |
| 23 `rolle-abs` · P · jeu `abs1` | « f(x) = \|x\| sur [−1 ; 1] » / « entre −1 et 1 » (titre neutre) ; les points (−1 ; 1), (1 ; 1), la corde ; **courbe cachée**. Texte : f est continue sur [−1 ; 1] et f(−1) = f(1). « Sur ]−1 ; 1[, la dérivée de f… » | le V, les demi-tangentes de pentes −1 et +1 en (0 ; 0) ; `apres` : « f n'est pas dérivable en 0 : f′ vaut −1 puis +1, jamais 0. Sans la dérivabilité sur ]a ; b[, Rolle ne dit rien. » | « ne vaut jamais 0, faute d'être dérivable en 0 » · « vaut 0 en x = 0, au creux du V » (R-hyp, principal) · « vaut 0 quelque part, puisque f(−1) = f(1) » (R-hyp). Retours : (creux) « Au creux, deux demi-tangentes de pentes −1 et +1 : aucune n'est horizontale. » ; (f(−1) = f(1)) « Les hauteurs égales ne suffisent pas : il manque la dérivabilité en 0. » |
| 24 `rolle-fprime` · Q (`sm 1.3.17`) · jeu `cub` | « Rolle pour f″ » / « d(x) = x³ − 3x » ; la courbe et ses tangentes horizontales en −1 et 1 (sans étiquette de valeur). Texte : d′(x) = 3x² − 3. On veut un c de ]−1 ; 1[ tel que d″(c) = 0. | jeu `cub2` : le point d'inflexion (0 ; 0) ; `apres` : « d′(−1) = d′(1) = 0, et d″ est la dérivée de d′, comme d′ est celle de d : on applique Rolle à d′. Ici d″(x) = 6x donne c = 0 ; au bac, c ne se calcule pas. » | « On applique… » ✓ Rolle à d′ sur [−1 ; 1] · ✗ Rolle à d sur [−1 ; 1] (R-fonc) · ✗ Rolle à d″ sur [−1 ; 1] (R-fonc). Indices : (d) « Calcule d(−1) et d(1). » ; (d″) « Rolle appliqué à une fonction fait s'annuler sa dérivée. La dérivée de quoi est d″ ? » |

### Partie 8 · Programme SM : accroissements finis (scènes `der`, `toile`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `corde-pari` · P · jeu `corde` | « Une corde » / « s(x) = √x sur [1 ; 4] » ; la courbe, A(1 ; 1), B(4 ; 2), la corde AB de pente 1/3. Texte : on fait glisser, vers le haut, une droite parallèle à la corde, jusqu'à ce qu'elle touche la courbe. « Elle la touche… » | `par` 0 → 1 (1 600 ms) : la parallèle touche la courbe en (9/4 ; 3/2) ; le milieu 5/2 en tirets ; `apres.tex` : s′(c) = 1/(2√c) = 1/3 ⇔ c = 9/4 | trois options exclusives : « en x = 5/2, le milieu » (I-mil, principal) · « en un x de ]1 ; 5/2[ » ✓ · « en un x de ]5/2 ; 4[ » (+cote). On peut raisonner : la courbe se courbe vers le bas, sa pente décroît, et s′(5/2) ≈ 0,316 < 1/3 (non affiché). Retours : (I-mil) « Le contact est en 9/4, pas en 5/2 : rien n'impose le milieu. » ; (+cote) « La pente de √x décroît : elle vaut 1/3 avant le milieu, en 9/4 = 2,25. » |
| 26 `taf-nom` · sans action | la figure du `reveal`. Texte : [[taf\|théorème des accroissements finis]] (admis). `tex` : f continue sur [a ; b], dérivable sur ]a ; b[ ⇒ il existe c ∈ ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a). Rolle en est le cas f(a) = f(b). | étiquettes « pente de la corde » et « f′(c) » ; `apres` : « Une moyenne de 120 km/h entre deux radars : à un instant, le compteur affichait 120. » `fort` : « Une tangente au moins est parallèle à la corde. » | |
| 27 `taf-encadre` · Q (`sm 1.3.17`, encadrement d'expressions ; forme SM 2024 N, Ex. 1, 3-b) · jeu `corde` | « Pour tout t > 0 » / « s(x) = √x sur [1 ; 1 + t] » ; la courbe, la corde de (1 ; 1) à (1 + t ; √(1 + t)) avec t = 3 affiché ; **tangentes cachées**. Texte : le TAF sur [1 ; 1 + t] donne un c tel que √(1 + t) − 1 = t × 1/(2√c), avec 1 < c < 1 + t. On ne connaît pas c. « Donc, pour tout t > 0 : » | les tangentes en 1 et en 1 + t, pentes 1/2 et 1/4, la corde (pente 1/3) entre les deux ; `apres` : « c est inconnu, mais coincé entre 1 et 1 + t, et 1/(2√c) décroît : cela suffit pour encadrer. Inégalités strictes, car c ∈ ]1 ; 1 + t[. » | ✓ t/(2√(1 + t)) < √(1 + t) − 1 < t/2 · ✗ t/2 < √(1 + t) − 1 < t/(2√(1 + t)) (+dec) · ✗ √(1 + t) − 1 = t/(2√(1 + t/2)) (I-mil : c pris au milieu). Indices : (+dec) « Quand c grandit, 1/(2√c) grandit-elle ou diminue-t-elle ? » ; (I-mil) « Le TAF dit-il où est c ? » |
| 28 `iaf-borne` · Q · jeu `rac9` | « Sans calculatrice » / « s(x) = √x, de 9 à 9,3 » ; la corde de 9 à 9,3 et la tangente en 9 de pente 1/6. Texte : conséquence du TAF, l'[[iaf\|inégalité des accroissements finis]] : si \|f′(x)\| ≤ k sur I, alors \|f(b) − f(a)\| ≤ k\|b − a\| pour a, b dans I (k est désormais une constante). Sur [9 ; +∞[, s′(x) = 1/(2√x) ≤ 1/6. | `apres.tex` : 0 ≤ √9,3 − 3 ≤ (1/6) × 0,3 = 0,05 ; `apres` : « On borne sans calculer √9,3. » | « Donc… » ✓ √9,3 − 3 ≤ 0,05 · ✗ √9,3 − 3 ≤ 0,3 (+k) · ✗ √9,3 − 3 = 0,05 (R-c). Indices : (+k) « Où intervient la borne 1/6 de s′ ? » ; (R-c) « Le théorème donne une inégalité : c est-il connu ? » |
| 29 `valeur-abs` · Q · jeu `inv24` | « Une majoration » / « v(x) = 1/x sur [2 ; 4] » ; la courbe ; **tangentes cachées**. Texte : v′(x) = −1/x², qui va de −1/4 en 2 à −1/16 en 4. | tangentes en 2 et 4, pentes −1/4 et −1/16 ; `apres` : « \|v(4) − v(2)\| = 1/4. Avec k = 1/16 : 1/16 × 2 = 1/8 < 1/4, faux. On majore \|f′\|, jamais f′. » | « Quel k donne \|v(b) − v(a)\| ≤ k\|b − a\| sur [2 ; 4] ? » ✓ 1/4 · ✗ 1/16 (A5-abs : la valeur absolue du plus grand v′) · ✗ −1/16 (A5-abs : k = le plus grand v′, l'erreur littérale). Indices : (1/16) « Où \|v′\| est-elle la plus grande sur [2 ; 4] ? » ; (−1/16) « k majore une valeur absolue : peut-il être négatif ? » |
| 30 `iaf-ecart` · D puis Q · scène `toile`, jeu `rac2` | « Une suite » / « u_{n+1} = √(u_n + 2), u₀ = 0 » ; l'escalier jusqu'à u₂, la diagonale, α = 2. `deriv` : 1. α = w(α), donc u_{n+1} − α = w(u_n) − w(α) · r : « w(2) = √4 = 2 » ; 2. u_n et α sont dans I = [0 ; +∞[ (récurrence, admise ici) ; sur I, \|w′(x)\| = 1/(2√(x + 2)) ≤ 1/2 · r : « √(x + 2) ≥ √2 ≥ 1 » | `apres.tex` : (∀ n ∈ ℕ) ; \|u_{n+1} − 2\| ≤ ½\|u_n − 2\| (forme des sujets) | « La ligne suivante ? » ✓ \|w(u_n) − w(α)\| ≤ ½\|u_n − α\|, par l'IAF sur I · ✗ w(u_n) − w(α) ≤ ½(u_n − α), par l'IAF sur I (A5-abs) · ✗ \|w(u_n) − w(α)\| = ½\|u_n − α\|, par le TAF sur I (R-c). Les deux leurres concluent faux (B3, §9.1). Indices : (sans \|·\|) « u₀ = 0 < 2 : quel est le signe de chaque membre ? » ; (=) « Le c du TAF est-il connu ? w′(c) vaut-il ½ ? » |
| 31 `contraction-pari` · P · `toile` | même scène, jauge des écarts vide. Texte : à chaque pas, l'écart est au plus la moitié du précédent ; \|u₀ − 2\| = 2. « Répétée dix fois, cette majoration borne \|u₁₀ − 2\|. La plus petite borne qu'elle garantit est… » | la jauge se remplit, une barre par terme, chacune sous la moitié de la précédente ; `apres.tex` : par récurrence, (∀ n ∈ ℕ) ; \|u_n − 2\| ≤ (½)ⁿ × 2, et (½)ⁿ → 0, donc u_n → 2 ; `fort` : « 0 ≤ k < 1 : l'écart fond comme kⁿ. » | « 1/512 » · « 1/10 » (+n, principal) · « 1 » (+k1). Retours : (+n) « Dix fois divisé par 2, c'est divisé par 2¹⁰ = 1 024, pas par 20. » ; (+k1) « La majoration se répète à chaque pas : regarde les barres. » |

### Partie 9 · Programme SM : au bac (scène `der`, jeux `bac24` puis `bac19` ; l'énoncé dans le panneau)

**B6 en SM** : un exemple commenté (SM 2024 N, Ex. 1, 8 : l'IAF sur une suite, la forme SM la plus
fréquente, §7.3), qui commence par le premier geste et dont l'élève choisit cette ligne-là, les autres lignes
étant écrites et commentées ; puis un second exemple que l'élève complète (SM 2019 N, Ex. 4, I-3 : quatre
lignes choisies).

| Clé | Avant | Après | Options |
|---|---|---|---|
| 32 `bac-sm-suite` · D commenté, une ligne choisie (8-a ; le premier geste) · jeu `bac24` | titre « Bac SM 2024, session normale », sous-titre « Exercice 1, question 8 » ; panneau : la définition de f, 8, 8-a, 8-b cités (§7.4), l'encadré « admis ici » ; axes seuls ; **aucune ligne écrite**. | lignes 2 à 4 du §7.4 écrites et commentées (r : « a_n et a doivent être dans l'intervalle où \|f′\| ≤ ½ », A5-hyp ; « 8-b : par récurrence, comme le sujet le demande ») ; barèmes 8-a 0,5 et 8-b 0,5 cités | « Premier geste pour 8-a ? » ✓ écrire a = 1 + f(a), donc a_{n+1} − a = f(a_n) − f(a) · ✗ écrire a_{n+1} − a = f(a_n − a), puis majorer \|f′\| (+f-lin) · ✗ calculer a, puis comparer a_{n+1} et a (R-c). Indices : (+f-lin) « f(a_n) − f(a) et f(a_n − a), est-ce la même chose ? Essaie f(x) = x². » ; (R-c) « f(x) = x − 1 se résout-il à la main ? La question 7 donne-t-elle a ? » |
| 33 `bac-sm` · Q (3-a) · jeu `bac19` | titre « Bac SM 2019, session normale », sous-titre « Exercice 4, partie I, question 3 » ; panneau : la définition de f, 2-a, 3-a, 3-b, 3-c cités (§7.3), l'encadré ; **courbe cachée**. | `apres` : f′(0) = 4(1 − 1)(1) = 0 et f′(1) = 4(e^{−1} − 1)(0) = 0 ; f′ est dérivable sur ℝ (produit de fonctions dérivables), donc continue sur [0, 1] et dérivable sur ]0, 1[ ; Rolle à f′ sur [0, 1] donne x₀ ; barème 0,5 cité | « Premier geste pour 3-a ? » ✓ vérifier que f′ est continue sur [0, 1], dérivable sur ]0, 1[, et f′(0) = f′(1) · ✗ vérifier que f′(0) = f′(1) = 0, puis conclure (R-hyp : continuité et dérivabilité de f′ oubliées, des points perdus) · ✗ calculer f″, puis résoudre f″(x) = 0 dans ]0, 1[ (R-c). Indices : (R-hyp) « Rolle a trois hypothèses. Combien en vérifies-tu ? » ; (R-c) « (x − 2)e^{−x} + 1 = 0 se résout-il à la main ? » |
| 34 `bac-sm-taf` · Q (3-b, ligne choisie) | ligne 1 écrite : f″(x) = 4((x − 2)e^{−x} + 1), dérivable sur ℝ ; pour x ≠ x₀ dans [0, 1]. | ligne 2 écrite ; barème 0,5 cité | « Le TAF appliqué à f″ entre x et x₀ donne… » ✓ il existe c entre x et x₀ tel que f″(x) − f″(x₀) = (x − x₀) f‴(c) · ✗ il existe c entre x et x₀ tel que f‴(c) = 0 (R-fonc) · ✗ f″(x) − f″(x₀) = (x − x₀) f‴(x₀) (R-c) |
| 35 `bac-sm-signe` · Q (3-b, ligne choisie) | lignes 1 et 2 écrites. | ligne 3 : f″(x₀) = 0, donc f″(x)/(x − x₀) = f‴(c) > 0 ; la courbe de f″ sur [0, 1] | « La ligne de f‴ ? » ✓ f‴(x) = 4(3 − x)e^{−x} > 0 sur [0, 1] · ✗ f‴(x) = 4(x − 1)e^{−x} ≤ 0 sur [0, 1] (S-1) · ✗ f‴(x) = −4e^{−x} < 0 sur [0, 1] (I-prod). Indices : (S-1) « Quelle est la dérivée de e^{−x} ? » ; (I-prod) « (x − 2)e^{−x} est un produit : u′v + uv′. » |
| 36 `bac-sm-fin` · Q (3-c) | les trois lignes écrites. | la courbe de f, le point I marqué (sans coordonnées) ; barème 0,25 cité | « La conclusion ? » ✓ f″(x) < 0 avant x₀, f″(x) > 0 après : f″ change de signe en x₀, I est un point d'inflexion · ✗ f″(x) > 0 pour tout x ≠ x₀ de [0, 1] : (C) est convexe, sans inflexion (+q) · ✗ x₀ n'est pas connu : on ne peut rien conclure sur le point I (R-c). Indices : (+q) « Si x < x₀, quel est le signe de x − x₀ ? » ; (R-c) « Pour conclure, faut-il la valeur de x₀ ou le signe de f″ ? » |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 37 `q1` · V · copie à juger (`sexp 1.2.11`, `sm 1.2.7` ; aucune expression de f⁻¹ demandée ; pari de la bible A3, l. 220) | « Une copie : “f(x) = x³ + 1 est continue et strictement croissante sur ℝ, donc f⁻¹(9) = 1/f(9) = 1/730.” Que penses-tu de cette copie ? » | | ✓ fausse : f⁻¹(9) est le nombre dont l'image est 9 ; x³ + 1 = 9 donne 2 · ✗ juste : f⁻¹ se lit « f puissance −1 », c'est bien 1/f (B-inv) · ✗ fausse : f⁻¹(9) = 1/9, on inverse le nombre, pas f(9) (B-inv, seconde face) |
| 38 `q2` · V · copie à juger | « Une copie : “f est continue et strictement décroissante sur [0 ; 4], f(0) = 3 et f(4) = −5, donc f⁻¹ est définie sur [0 ; 4].” Que penses-tu de cette copie ? » | | ✓ fausse : J se calcule, f⁻¹ est définie sur f([0 ; 4]) = [−5 ; 3] · ✗ juste : f⁻¹ est définie là où f est définie (I-rec) · ✗ fausse : il faut [3 ; −5], dans l'ordre de 0 puis 4 (I-ord) |
| 39 `q3` · V · copie à juger (forme SExp 2024 N, II 5-b) | « Une copie : “g(0) = 1 et g′(1) = 0, donc g⁻¹ n'est pas dérivable en 1.” Que penses-tu de cette copie ? » Panneau : 5-b cité (`fonction-logarithme.md` l. 194), g′(x) = (1 − x)/(eˣ − x) admis. | `apres` : « g⁻¹(1) = 0 et g′(0) = 1 ≠ 0 : (g⁻¹)′(1) = 1. » | ✓ fausse : on dérive g en l'antécédent 0 de 1 ; g′(0) = 1, donc (g⁻¹)′(1) = 1 · ✗ juste : g′(1) = 0 donne une tangente verticale en 1 (B-fb) · ✗ fausse : g′(1) = 0 donne (g⁻¹)′(1) = 0, une tangente horizontale (+garde) |
| 40 `fin` · `end` | six lignes : continue et strictement monotone sur I : f⁻¹ existe, de J = f(I) vers I ; J se calcule, dans le sens des variations ; f⁻¹ n'est pas 1/f ; la courbe de f⁻¹ est la symétrique de celle de f par rapport à la première bissectrice, de même sens ; (f⁻¹)′(b) = 1/f′(a) avec a = f⁻¹(b), et f′(a) = 0 donne une tangente verticale ; (SM) Rolle et le TAF donnent un c qu'on ne calcule pas mais qui suffit à encadrer, l'IAF majore avec \|f′\|. Renvois piège par piège (§8). | | |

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
  3. « deux demi-tangentes : un point anguleux en 1 » · fb : « k est dérivable en 1 : sa courbe a une
     seule tangente, pas deux demi-tangentes. Son reflet aussi : une seule tangente, verticale. »
  Longueurs 40 / 27 / 44 (bonne / médiane des fausses : 40 / 35,5, sous le seuil de 1,3).
- **Révélation** : `refl` 0 → 1 (le reflet de k se trace, 1 400 ms), puis `tanB2` 0 → 1 et `rb` 0 → 1
  (2 000 ms) : la tangente pivote autour de (1 ; 1) jusqu'à la verticale x = 1 ; l'étiquette « m = 0 : 1/m
  n'existe pas » paraît en dernier.
- **Après** (`html`) : « Si k⁻¹ était dérivable en 1, la ligne 2 de `formule` donnerait
  k′(1) × (k⁻¹)′(1) = 1, soit 0 = 1 : k⁻¹ n'est pas dérivable en 1, sa tangente est verticale. » `fort` :
  « Avant d'écrire 1/f′(a), on vérifie f′(a) ≠ 0. » (Le texte n'écrit jamais 1/0.)
- Conceptions : (2) **+garde**, leurre principal ; (2) aussi B-0 (« ne pas vérifier f′ ≠ 0 ») ; (3) +ang. Le
  pari revient à `bac-2-trace` (g′(1) = 0, tangente verticale en (−2 ; 1)).

### 5.2 `rolle-1691` · pari de prédiction, histoire (étape 21)

- **Partie** : Programme SM : Rolle. **Scène** `der`, `set: { f: 'rolle', cb: 0, pt: 1, tan: 0 }`. Titre
  « 1691 : Rolle » ; sous-titre « un polynôme et son polynôme dérivé ». Repère x ∈ [−0,5 ; 3,5],
  y ∈ [−2,5 ; 1] ; les trois racines 0, 1, 3 marquées sur l'axe, et la graduation 2 ; **aucune courbe**.
- **Première ligne du panneau** : « Programme SM. En PC et SVT, ce n'est pas à ton programme. » et le bouton
  « Passer à la suite » (`data-aller="q1"`).
- **Texte** : « En 1691, à Paris, l'algébriste Michel Rolle étudie les racines des polynômes. Il tire de
  chaque polynôme P un autre polynôme : le polynôme dérivé, notre P′. » « Ici, P(x) = x(x − 1)(x − 3).
  Entre les racines 1 et 3, P′ s'annule… » (Le mot « cascade » n'est pas affiché : §9.3 point 1.)
- **Question** (`BET`) : trois options exclusives, de même forme (où P′ s'annule entre 1 et 3) :
  1. « en un x de ]2 ; 3[ » · fb : « Oui : la courbe part de 0 en 1 et y revient en 3 ; elle cesse de
     descendre pour remonter vers 2,22, et la tangente y est horizontale. »
  2. « en x = 2, au milieu des racines » · fb : « Le creux n'est pas au milieu : P′(2) = −1, la courbe
     descend encore en 2. Il est en (4 + √7)/3, vers 2,22. »
  3. « en un x de ]1 ; 2[ » · fb : « P′(2) = −1 : en 2, la courbe descend encore. Le creux vient après 2. »
  Longueurs 19 / 32 / 19 (bonne / médiane des fausses : 19 / 25,5 ; écart sous 12 caractères).
- **Révélation** : `cb` 0 → 1 (la courbe de P, 1 400 ms), puis `tan` 0 → 1 : la tangente horizontale au creux
  (abscisse calculée par `reciproque-outils.js`), puis le milieu x = 2 en tirets, étiqueté « milieu ».
- **Après** (`html`) : « Rolle l'énonce pour les polynômes : entre deux racines de P, il y a une racine de
  P′. Le théorème qui porte son nom vaut pour toute fonction dérivable. »
- Conceptions : (2) **I-mil**, leurre principal ; (3) +cote (le point placé du mauvais côté du milieu). Le
  pari revient à `corde-pari` (le milieu encore). R-sig n'a plus de leurre ici ; il reste au gabarit 6.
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
  2. f′(c) = 3c² · r : « dérivée de c³ »
  (Ni f′(2) ni f⁻¹(8) = 2 ne sont écrits : trouver le point où l'on dérive est la question. La tangente
  affichée en (2 ; 8) n'a **pas** d'étiquette de pente.)
- **Question** (`pari` avec `ok`, cachée jusqu'à la ligne 2) : « La pente de la courbe du côté, au volume
  8 L : (f⁻¹)′(8) = ? »
  1. ✓ « 1/12 » · fb : « Oui : on dérive f au point de départ 2, f′(2) = 12, et le miroir inverse la pente. »
  2. ✗ « 1/192 » · fb : « Tu as dérivé f au point d'arrivée : f′(8) = 192. La formule demande f′(f⁻¹(8)) =
     f′(2). » · indice : « 8 est un volume. En quel côté dérive-t-on c³ ? »
  3. ✗ « 12 » · fb : « 12 est la pente de la courbe du volume. Celle du côté est son inverse. » · indice :
     « Que fait le miroir y = x à une pente ? »
  Longueurs 4 / 5 / 2 (nombres).
- **Après** : `seq` : le reflet se trace (`refl`) et les étiquettes d'axes s'échangent (« V (L) » en
  abscisse, « c (dm) » en ordonnée) ; la tangente se reflète en (8 ; 2), pente 1/12 ; puis la droite
  verticale V = 9 de l'énigme et le point (9 ; 2,08) sur le reflet. `tex` : f⁻¹(8) = 2, f′(2) = 12,
  (f⁻¹)′(8) = 1/f′(2) = 1/12. `html` : « Une image : près de 8 L, la courbe du côté suit presque sa
  tangente ; 1 L de plus, le côté grandit d'à peu près 1/12 dm, environ 8 mm. » `fort` : « Le côté est la
  réciproque du volume : sa pente est l'inverse. »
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
| B-inv | « f⁻¹ = 1/f » (seconde face : f⁻¹(b) = 1/b) | bible A3 l. 220 | `expression` (principal en SM), `point-reflet`, `sens-pari`, `q1` (les deux faces, sans expression de f⁻¹ : PC, SVT et SM) ; gabarits 2, 4 |
| B-restr | oublier de restreindre à un intervalle où f est strictement monotone | bible A3 l. 221 | `restreindre` ([−1 ; 3]), `expression` (−√ ; le texte ne dit plus « x ≥ 0 ») ; gabarit 2 |
| B-fb | (f⁻¹)′(y) = 1/f′(y) au lieu de 1/f′(f⁻¹(y)) | bible A3 l. 222 ; items (commentaire l. 117-120, rattachée à `confond-valeur-et-nombre-derive`) | `formule`, `retour-cube` (principal ; ligne 2 arrêtée à f′(c) = 3c²), `bac-calc` (ligne 4), `q3` ; gabarits 3, 5 |
| B-0 | ne pas vérifier f′(f⁻¹(y)) ≠ 0 (tangente verticale) | bible A3 l. 223 | `verticale-pari`, `bac-2-trace` ; gabarits 3, 4 |
| I-rec | J recopié depuis I | items `intervalle-image-recopie-sans-calcul` (l. 121-124) | `image-j`, `rappel`, `bac-2`, `q2` ; gabarits 1, 5 |
| I-ord | bornes de J rangées dans l'ordre de I quand f décroît | même id, seconde face (« range les bornes de J dans le même ordre ») | `rappel` ([3 ; −1]), `q2` ([3 ; −5]) ; gabarit 1 |
| R-hyp | Rolle appliqué sans la dérivabilité sur ]a ; b[ (\|x\|), ou sans vérifier ses hypothèses | items `rolle-taf-hypotheses…` + bible A5 l. 325 (« oublier les hypothèses ») + lesson.md l. 332 | `rolle-abs` (principal), `bac-sm` (f′(0) = f′(1) = 0 seul) ; gabarit 6 |
| R-fonc | Rolle ou le TAF appliqué à la mauvaise fonction (f au lieu de f′, f′ au lieu de f″, Rolle au lieu du TAF) | items, face 1 | `rolle-fprime`, `bac-sm-taf` ; gabarit 7 |
| R-sig | ces théorèmes exigeraient un signe constant ou des valeurs non nulles | items, face 2 | **aucun leurre dans la leçon** (l'option 3 de `rolle-1691` est retirée, les options devant s'exclure) ; gabarit 6 (« Rolle ne s'applique pas, f(a) = f(b) = 0 ») |
| R-c | c calculé, ou remplacé par une borne ; égalité au lieu d'inégalité | items, face 3 ; bible A5 l. 327 (« croire que c est connu ») | `iaf-borne`, `iaf-ecart` (=), `bac-sm-suite` (calculer a), `bac-sm`, `bac-sm-taf`, `bac-sm-fin` ; gabarits 7, 8 |
| I-mil | c au milieu de [a ; b] | bible A5 l. 327 (« ou qu'il est le milieu ») ; TVI (I-mil) | `rolle-1691` (principal), `corde-pari` (principal), `taf-encadre` ; gabarits 6, 10 |
| A5-abs | majorer f′ et non \|f′\| | bible A5 l. 326 | `valeur-abs` (1/16 et −1/16), `iaf-ecart` ; gabarit 8 |
| A5-hyp | oublier les hypothèses ou le « il existe c entre u_n et α » (l'intervalle) | bible A5 l. 325 | **aucun leurre** (le leurre « sur ℝ » de `iaf-ecart` avait une conclusion juste, contraire à B3 : retiré) ; affrontée par le commentaire de la ligne 3 de `bac-sm-suite` et par la ligne 2 de `iaf-ecart` ; gabarit 9, où le leurre doit conclure faux |
| S-1 | signe perdu | leçon A, TVI | `sav-test`, `bac-calc` (1/4), `bac-sm-signe` ; gabarit 3 |
| I-prod | dérivée d'un produit faite en u′v′ | leçon A (`regle-produit-mal-appliquee`) | `bac-sm-signe` |
| +7 | une borne atteinte prise pour ouverte | TVI (+7) | `image-j` (]2 ; +∞[), `bac-2` ; gabarit 1 |
| +prop | le côté grandit dans la proportion du volume | ajoutée | `cube-pari` (principal) |
| +lin | 1 L de plus = 1 dm de plus | ajoutée | `cube-pari` |
| +ech | résoudre y = f(x) en échangeant x et y sans résoudre | ajoutée | `sav-test` |
| +ant | restreindre entre deux antécédents d'une valeur au lieu d'un intervalle de monotonie | ajoutée | `restreindre` |
| +sym | une autre symétrie (par rapport à O, ou pas d'échange) | ajoutée | `point-reflet`, `bac-2-trace` ; gabarit 4 |
| +sens | le miroir renverse le sens de variation | ajoutée | `sens-pari` (principal), `pente-pari` (−3) ; gabarit 4 |
| +asy | une asymptote garde sa direction, ou sa place, dans le miroir | ajoutée | `asymptote` (y = 2 ; x = 0) ; gabarit 4 |
| +garde | le miroir garde la pente (m au lieu de 1/m ; horizontale reste horizontale) | ajoutée | `pente-pari` (principal), `verticale-pari` (principal), `retour-cube`, `q3` ; gabarits 3, 4 |
| +inv | (f⁻¹)′(b) = f′(a), l'inverse oublié | ajoutée | `formule`, `retour-cube` ; gabarit 3 |
| +ang | tangente horizontale reflétée prise pour un point anguleux | ajoutée | `verticale-pari` |
| +expl | chercher l'expression de f⁻¹ quand le sujet demande l'existence | ajoutée | `bac` |
| +strict | stricte monotonie crue exiger f′ < 0 partout | TVI (+14) | `bac` ; gabarit 5 |
| +alg | f⁻¹ affine obtenue en changeant des signes | ajoutée | gabarit 2 seul (SM) |
| +cote | le point de contact (ou la racine de P′) placé du mauvais côté du milieu | ajoutée | `rolle-1691` (]1 ; 2[), `corde-pari` (]5/2 ; 4[) |
| +dec | encadrer par 1/(2√c) sans voir que la fonction de c décroît : bornes inversées | ajoutée | `taf-encadre` ; gabarit 10 |
| +k | IAF : la borne k oubliée | ajoutée | `iaf-borne` ; gabarit 8 |
| +n | kⁿ confondu avec k × n | ajoutée | `contraction-pari` (principal) ; gabarit 9 |
| +exp | exposant décalé, k^{n+1} au lieu de kⁿ | suites, gabarit 14 | gabarit 9 |
| +f-lin | f(a_n) − f(a) écrit f(a_n − a) | ajoutée | `bac-sm-suite` |
| +k1 | la majoration lue pour un seul pas | ajoutée | `contraction-pari` |
| +q | signe d'un quotient lu sans le signe du dénominateur | ajoutée | `bac-sm-fin` |

**Un leurre principal par pari** (B5) : `cube-pari` +prop ; `sens-pari` +sens ; `pente-pari` +garde ;
`verticale-pari` +garde ; `rolle-1691` I-mil ; `rolle-abs` R-hyp ; `corde-pari` I-mil ; `contraction-pari` +n.

**Toutes les conceptions que le §1.5 de la leçon A laissait à celle-ci ont leur étape** :
`rolle-taf-hypotheses-mal-identifiees` (quatre faces), `intervalle-image-recopie-sans-calcul` (deux faces),
les quatre de la bible A3 (B-inv, B-restr, B-fb, B-0), les trois de la bible A5 (A5-hyp et R-hyp, A5-abs,
R-c et I-mil). **Deux n'ont pas de leurre dans la leçon**, seulement un gabarit : R-sig (gabarit 6) et
A5-hyp (gabarit 9, plus le commentaire de `bac-sm-suite`) ; c'est le prix des règles « options exclusives »
et B3. **Laissées aux suites** : `iaf-intervalle-instable`, `contraction-k-pas-strict`.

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
  3. (8-b) la courbe de f⁻¹ est la symétrique de (C) par rapport à la première bissectrice, la droite
     d'équation y = x ; A(2,2) est sur cette droite, donc sur les deux courbes, et f′(2) = 0 y donne à f⁻¹
     une tangente verticale ; (Δ) est perpendiculaire à la première bissectrice, donc sa propre symétrique :
     asymptote à la courbe de f⁻¹ en +∞ · r : `asymptote`, `verticale-pari` ; « une droite perpendiculaire
     à y = x est sa propre symétrique » est dit ici, et seulement ici
  4. **choisie** (seule la première moitié est affichée avant la question) : f⁻¹(2 − ln 3) = 2 + ln 3
     (remarque du sujet) et f′(2 + ln 3) = −(e^{ln 3} − 1)² = −(3 − 1)² = −4 ≠ 0
  5. (f⁻¹)′(2 − ln 3) = 1/f′(2 + ln 3) = −1/4
  Barème : « 8-a : 0,5 ; 8-b : 0,75 ; 8-c : 0,5 (barème imprimé du sujet) ». Les deux leurres de la ligne 4
  mènent à −9/4 et 1/4, faux (B3).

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
croissante sur [1, +∞[ (donnée, seule ligne affichée avant `bac-2`) ; 2. **choisie** (`bac-2`) g(1) = −2 et
lim_{+∞} g = +∞, donc J = [−2, +∞[ ; 3. **choisie** (`bac-2-trace`) le départ de la courbe de g⁻¹, en
(−2, 1). L'élève choisit deux lignes (B6). **B3** : les leurres de la ligne 2 donnent [1, +∞[ et ]−2, +∞[,
faux ; ceux de la ligne 3 donnent un mauvais point ou une mauvaise tangente, faux.

### 7.3 Les questions de réciproque, de Rolle et d'accroissements finis, telles qu'elles tombent

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2020 N, problème, 8-a, b, c | §7.1 | `fonction-exponentielle.md` l. 111-113 | §7.1 ; gabarits 1, 3, 4 |
| SExp 2021 N, problème, 7-a, b | §7.2 | `fonction-logarithme.md` l. 99-101 | §7.2 ; gabarits 1, 4, 5 |
| SExp 2022 N, problème, 7-a (0,5), 7-b (0,25) | « Montrer que la fonction $f$ admet une fonction réciproque $f^{-1}$ définie sur $\mathbb{R}$ » ; « Calculer $\left(f^{-1}\right)'(\ln 4)$ » | `fonction-exponentielle.md` l. 146-147 | gabarit 3 (forme) ; **f(ln 4) = ln 4** : le leurre B-fb y retombe juste, d'où la règle de rejet du gabarit 3 (§8) |
| SExp 2024 N, problème, II 5-a (0,5), 5-b (0,75) | « Montrer que $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ que l'on déterminera. *(Il n'est pas demandé de déterminer $g^{-1}(x)$)* » ; « Vérifier que $g^{-1}$ est dérivable en $1$ et calculer $\left(g^{-1}\right)'(1)$ » | `fonction-logarithme.md` l. 192-194 | `q3` (5-b) ; gabarits 3, 5 |
| SM 2019 N, Ex. 4, I 3-a (0,5), 3-b (0,5), 3-c (0,25) | « En appliquant le théorème de ROLLE à la fonction $f'$, montrer qu'il existe un réel $x_0$ de l'intervalle $]0,1[$ tel que : $f''(x_0) = 0$ » ; « En appliquant le théorème des accroissements finis à la fonction $f''$, montrer que, pour tout réel $x$ différent de $x_0$ de l'intervalle $[0,1]$, on a : $\dfrac{f''(x)}{x - x_0} > 0$ » ; « En déduire que $I\left(x_0, f(x_0)\right)$ est un point d'inflexion de la courbe $(C)$ » | `fonction-exponentielle.md` l. 31-33 ; extrait : `derivabilite-etude-fonctions.md` l. 69-78 | partie 9 (complété) ; gabarit 7 |
| SM 2021 N, partie II, 2-a (0,5) | « Montrer que : $(\forall n \in \mathbb{N})\ ;\quad \|u_{n+1} - \alpha\| \le \dfrac{1}{2}\|u_n - \alpha\|$ » (puis 2-b, l. 392, non recopié ici) | `_incoming/maths-sm-2021-n.md` l. 390 | gabarit 9 (`sujet`) |
| SM 2022 N, partie II, 2-b (0,5) | « Montrer que : $\left(\forall n \in \mathbb{N}\right)\ ;\quad \|u_{n+1} - \alpha\| \le \dfrac{1}{3}\|u_n - \alpha\|$ » | `_incoming/maths-sm-2022-n.md` l. 188 | gabarit 9 (`sujet`) |
| SM 2023 N, 2-b (0,5) | « Montrer que : $\forall n \in \mathbb{N}\ ;\ \|u_{n+1} - \alpha\| \le \dfrac{1}{2}\|u_n - \alpha\|$ » (le ≤ est rendu « ,, » par le scan, note de lecture du fichier) | `_incoming/maths-sm-2023-n.md` l. 168 | gabarit 9 (`sujet`) |
| SM 2024 N, Ex. 1, 3-b (0,5) | « Montrer que $\left(\forall t \in\, ]0, +\infty[\right)$, $\quad -\dfrac{1}{2} < \dfrac{-\sqrt{t} + \ln\left(1+\sqrt{t}\right)}{t} < \dfrac{-1}{2(1+\sqrt{t})}$ » « *(On pourra utiliser le théorème des accroissements finis sur l'intervalle $[0\,;t]$)* » | `_incoming/maths-sm-2024-n.md` l. 148-150 | `taf-encadre` (forme) ; gabarit 10 (`sujet`) |
| SM 2024 N, Ex. 1, 8-a (0,5), 8-b (0,5) | §7.4 | `_incoming/maths-sm-2024-n.md` l. 174-180 | `bac-sm-suite` (commenté) ; gabarit 9 |
| SM 2025 N, Ex. 1, partie II, 3-b (0,5), 3-c (0,5) | « Montrer que : $(\forall n \in \mathbb{N})\ ;\quad \|u_{n+1} - \alpha\| \le \dfrac{1}{2}\|u_n - \alpha\|$ » ; « Montrer par récurrence que : $(\forall n \in \mathbb{N})\ ;\quad \|u_n - \alpha\| \le \left(\dfrac{1}{2}\right)^{n+1}$ » | `_incoming/maths-sm-2025-n.md` l. 214, l. 216 | gabarit 9 (`sujet`) ; **3-c a l'exposant n + 1** (u₀ et α dans ]0 ; 1/2[, donc \|u₀ − α\| < 1/2) : règle de rejet du leurre +exp (§8) |

Les citations de `_incoming/` sont copiées des fichiers, dont l'en-tête porte « VÉRIFIÉ » (passe
adversariale du 2026-08-27) ; les barres verticales sont échappées ici pour le tableau seulement.

**Partie 9, texte affiché** : la définition (l. 23) « On considère la fonction $f$ définie sur $\mathbb{R}$ par :
$f(x) = 4x\left(e^{-x} + \dfrac{1}{2}x - 1\right)$ », 2-a (l. 27) « Montrer que $f$ est dérivable sur
$\mathbb{R}$ et que $(\forall x \in \mathbb{R})\ ;\ f'(x) = 4\left(e^{-x} - 1\right)(1 - x)$ », et 3-a, b, c
ci-dessus. **Encadré « admis ici »** : « 2-a supposée traitée. (e^{−x})′ = −e^{−x} ; e^{−x} > 0 ; e⁰ = 1. »
Lignes : 1. f″(x) = 4((x − 2)e^{−x} + 1) (calculée par la leçon, pas citée) ; `bac-sm` (premier geste de
3-a) ; `bac-sm-taf` et `bac-sm-signe` (deux lignes choisies de 3-b) ; `bac-sm-fin` (3-c). Barèmes cités.

**Ce qu'on trouve, et ce qu'on ne trouve pas** : l'IAF appliquée à une suite (|u_{n+1} − α| ≤ k|u_n − α|)
tombe dans **cinq sessions normales SM consécutives** (2021 à 2025, ci-dessus), absente seulement des sujets
déjà convertis de `docs/sujets/maths/` ; la bible A5 l. 302-304 la disait « marqueur » des problèmes SM, ce
que les fichiers d'`_incoming/` confirment (§9.3 point 6). Aucune question SExp « déterminer f⁻¹(x) ».
Aucune phrase sur ce que « le correcteur » fait.

### 7.4 L'exemple commenté SM : SM 2024, session normale (NS 24F), exercice 1, question 8 (1 point pour 8-a et 8-b)

Statut « vérifié » (`_incoming/maths-sm-2024-n.md` l. 3, l. 122 ; re-dérivation de q8 par le vérificateur,
l. 276-279). Texte affiché, copié de l. 136-138 et l. 174-180 :

« Soit $f$ la fonction numérique définie sur l'intervalle $[1, +\infty[$ par : $f(1) = \frac{1}{2}$ et pour tout $x \in\, ]1, +\infty[\ ,\ f(x) = \frac{\ln(x)}{x^2 - 1}$ »

« 8. Soit $(a_n)_{n \in \mathbb{N}}$ la suite numérique définie par : $a_0 \in [1, +\infty[$ et pour tout $n \in \mathbb{N},\ a_{n+1} = 1 + f(a_n)$ »

« a) (0,5) Montrer que : $(\forall n \in \mathbb{N})$, $\ |a_{n+1} - a| \le \dfrac{1}{2}|a_n - a|$ »

« b) (0,5) Montrer par récurrence que : $(\forall n \in \mathbb{N})$, $\ |a_n - a| \le \left(\dfrac{1}{2}\right)^n |a_0 - a|$ »

**Encadré « admis ici »** : « Questions 1, 5-d et 7, supposées traitées : f est continue sur [1, +∞[ et
dérivable sur ]1, +∞[ ; pour tout x de ]1, +∞[, −1/2 ≤ f′(x) ≤ 0 ; l'équation f(x) = x − 1 a une unique
solution a dans ]1, 2[. Et ln x > 0 si x > 1. » (La dérivabilité sur ]1, +∞[ n'est pas une question du
sujet : elle est le cadre de 5-c et 5-d.)

Lignes (`bac-sm-suite`) :
1. **choisie** (premier geste) : f(a) = a − 1, donc a = 1 + f(a), et a_{n+1} − a = f(a_n) − f(a)
2. f ≥ 0 sur [1, +∞[ (f(1) = 1/2 ; ln x > 0 et x² − 1 > 0 pour x > 1), donc a_{n+1} = 1 + f(a_n) ≥ 1 : par
   récurrence, a_n ∈ [1, +∞[ pour tout n · r : « a_n et a doivent être dans l'intervalle où |f′| ≤ ½ »
3. f est continue sur [1, +∞[, dérivable sur ]1, +∞[, et |f′(x)| ≤ 1/2 sur ]1, +∞[ ; a_n et a sont dans
   [1, +∞[ : l'IAF donne |f(a_n) − f(a)| ≤ ½|a_n − a|, soit (8-a) |a_{n+1} − a| ≤ ½|a_n − a|
4. (8-b) par récurrence : |a_0 − a| ≤ (½)⁰|a_0 − a| ; si |a_n − a| ≤ (½)ⁿ|a_0 − a|, alors
   |a_{n+1} − a| ≤ ½|a_n − a| ≤ (½)^{n+1}|a_0 − a|
Barème : « 8-a : 0,5 ; 8-b : 0,5 (barème imprimé du sujet, l. 178 et 180 ; relevé de marge du vérificateur, l. 219-220) ». **B3** : les leurres de la ligne 1
(f(a_n − a) ; calculer a) ne mènent à aucune majoration juste. 8-c (0,25) n'est pas affichée.

---

## 8. Les exercices générés (`components/pilote/exercices/reciproque.js`), dix gabarits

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
| 3 | `rec-derivee-point` | E | f de la liste (polynômes x³ + px, (x − m)³ + n, homographiques ; formes ln, exp admises), a tiré, b = f(a) affiché avec la remarque « f⁻¹(b) = a » (forme 2020 N 8-c) ou, en SM, a à trouver parmi des entiers ; (f⁻¹)′(b) exact ; une fois sur quatre, f′(a) = 0 : « f⁻¹ n'est pas dérivable en b » ; variante « Vérifier que f⁻¹ est dérivable en b » (forme 2024 N II 5-b : la condition f′(f⁻¹(b)) ≠ 0 à énoncer) ; variante SM « f⁻¹ est dérivable sur J privé de f(a₀), où f′(a₀) = 0 » (`sm 1.3.7`, dérivabilité sur un intervalle) | `sexp 1.2.11` ; `sm 1.3.7` | 1/f′(b) (B-fb) ; f′(a) (+inv) ; signe perdu (S-1) ; « dérivable » quand f′(a) = 0 (B-0). **Rejet** : a = b (le leurre B-fb retombe juste, B3 ; cas 2022 N 7-b) ; f′(b) non défini |
| 4 | `rec-courbe` | R | des éléments de (C_f) donnés : un point, une tangente de pente m ∈ {−3, −2, −1/2, 2, 3} ou horizontale, une asymptote horizontale, verticale, ou oblique perpendiculaire à y = x (forme 2020 N 8-b) ; l'élément correspondant de la courbe de f⁻¹, et son sens de variation | `sexp 1.2.11` ; `sm 1.2.7`, `1.3.7` | pas d'échange ou mauvaise symétrie (+sym) ; pente m gardée (+garde) ; horizontale gardée (B-0) ; asymptote gardée (+asy) ; sens renversé (+sens) |
| 5 | `rec-probleme` | P | restriction g de f à I, tableau de variations donné (trois rangées, f′ nulle en une borne : forme 2021 N 7, 2024 N II 5) : (a) existence et J ; (b) le départ de la courbe de g⁻¹ ; (c) (g⁻¹)′(b) avec la remarque ; l'élève choisit trois lignes | `sexp 1.2.11` ; `sm 1.2.7`, `1.3.7` | f′ nulle en une borne prise pour un défaut de stricte monotonie (+strict) ; J recopié (I-rec) ; 1/g′(b) (B-fb) ; tangente horizontale gardée (B-0) |
| 6 | `rolle-hypotheses` (`filieres: ['SM']`) | R | f et [a ; b] tirés : polynôme avec f(a) = f(b) ; \|x − m\| ou une fonction par morceaux à coin intérieur ; f(a) ≠ f(b) ; f(a) = f(b) = 0. « Que peut-on affirmer sur ]a ; b[ ? » | `sm 1.3.17` | Rolle sans dérivabilité (R-hyp) ; « Rolle ne s'applique pas car f(a) = 0 » (R-sig) ; c au milieu (I-mil) ; Rolle quand f(a) ≠ f(b) (R-hyp) |
| 7 | `rolle-derivees` (`filieres: ['SM']`) | E | f polynôme de degré 3 ou 4 dont f′ a deux zéros entiers connus, ou forme 2019 N (f′ donnée avec deux zéros) : montrer l'existence d'un zéro de f″ (Rolle à f′), puis le signe de f″(x)/(x − x₀) par le TAF à f″ | `sm 1.3.17` | Rolle à f au lieu de f′ (R-fonc) ; Rolle à la place du TAF (R-fonc) ; c remplacé par x₀ (R-c) ; c calculé (R-c) |
| 8 | `iaf-encadrer` (`filieres: ['SM']`) | E | f ∈ {√x près d'un carré n², 1/x sur [p ; q], x³ sur [0 ; 1]} : majorer \|f′\| sur I par k exact, puis \|f(b) − f(a)\| ≤ k\|b − a\| ; forme « √(n² + ε) − n ≤ ε/(2n) » ; forme à deux bornes « m ≤ f′ ≤ M sur [a ; b] ⇒ m(b − a) ≤ f(b) − f(a) ≤ M(b − a) » (encadrement d'un nombre réel). `sujet` : « forme d'entraînement » | `sm 1.3.17` | k = sup f′ pour f décroissante (A5-abs) ; k oublié (+k) ; égalité (R-c) ; m et M échangés (+dec) |
| 9 | `iaf-suite` (`filieres: ['SM']`) | E (H2 : la chaîne revient presque à l'identique dans cinq sessions, §7.3) | u_{n+1} = f(u_n), f ∈ {√(x + p), (x + p)/(x + q) sur un intervalle stable}, α point fixe exact, \|f′\| ≤ k ∈ {1/2, 1/3, 1/4} sur I : (∀ n ∈ ℕ) ; \|u_{n+1} − α\| ≤ k\|u_n − α\|, puis, par récurrence, \|u_n − α\| ≤ kⁿ\|u₀ − α\|, la limite. `sujet` : SM 2021 N II 2-a ; 2022 N II 2-b ; 2023 N 2-b ; 2024 N Ex. 1 8-a, 8-b ; 2025 N Ex. 1 II 3-b, 3-c (§7.3) | `sm 1.3.17`, `sm 1.1.4` | k·n (+n) ; IAF hors de I (A5-hyp, seulement si la conclusion tirée est fausse : B3) ; sans valeurs absolues (A5-abs) ; exposant décalé k^{n+1} (+exp). **Rejet** : +exp quand la majoration demandée ne porte pas \|u₀ − α\| et que \|u₀ − α\| ≤ k (forme 2025 N II 3-c, où (½)^{n+1} est la bonne réponse) |
| 10 | `taf-encadrer-expression` (`filieres: ['SM']`) | P (H3) | pour tout t > 0 : le TAF sur [a ; a + t] (ou [0 ; t]) donne c ∈ ]a ; a + t[ ; f′ monotone sur l'intervalle donne un encadrement **strict** de (f(a + t) − f(a))/t. f ∈ {√x sur [1 ; 1 + t], 1/x sur [1 ; 1 + t], x³ sur [0 ; t] ; en forme sujet, −√u + ln(1 + √u) sur [0 ; t] avec sa dérivée donnée}. `sujet` : SM 2024 N Ex. 1 3-b (forme) | `sm 1.3.17` | bornes inversées pour f′ décroissante (+dec) ; c au milieu (I-mil) ; inégalités larges au lieu de strictes, ou c pris égal à une borne (R-c) |

**Poids de tirage par filière** [DÉDUIT], à relire :

| Gabarit (niveau) | PC, SVT | SM |
|---|---|---|
| 1 (R) | 25 | 10 |
| 4 (R) | 25 | 10 |
| 6 (R) | — | 20 |
| 2 (E) | — | 10 |
| 3 (E) | 35 | 10 |
| 7 (E) | — | 5 |
| 8 (E) | — | 5 |
| 9 (E) | — | 10 |
| 5 (P) | 15 | 10 |
| 10 (P) | — | 10 |
| **Total** | R 50, E 35, P 15 | R 40, E 40, P 20 |

**Couverture (B7)** : `sexp 1.2.11` (1, 3, 4, 5), `sm 1.2.6` (2), `sm 1.2.7` (1, 4, 5), `sm 1.3.7` (3, 4, 5),
`sm 1.3.17` (6 à 10). Aucun gabarit ne tire une capacité non enseignée (le 10 suit `taf-encadre`).
**Renvois de `fin`** : J → 1 ; f⁻¹(x) → 2 (SM) ; (f⁻¹)′(b) → 3 ; courbe de f⁻¹ → 4 ; bac → 5 ; (SM) Rolle →
6, 7 ; TAF et IAF → 8, 9, 10. Bilan : `q1` → 4 (un point (b ; a), donc f⁻¹(b) = a) et, en SM, 2 ; `q2` → 1 ;
`q3` → 3.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

- **Énigme** : ∛9 ≈ 2,0801 (2,08³ = 8,9989) : +0,080 dm = 8,0 mm ; leurres : 2 × 9/8 = 2,25 dm (+2,5 cm),
  +1 dm. Curseur : ∛1 = 1 ; ∛2 ≈ 1,260 ; ∛4 ≈ 1,587 ; ∛6 ≈ 1,817 ; ∛9 ≈ 2,080. Lecture affine :
  1/12 dm ≈ 0,0833 dm = 8,3 mm (« environ 8 mm »).
- `sav-test` : y = 2x + 3 ⇔ x = (y − 3)/2.
- `restreindre` : q(±2) = 4 ; sur [−1 ; 3], q(±1) = 1 (leurre B-restr faux) ; sur [−2 ; 2], q(±1) = 1 (leurre
  +ant faux).
- `expression` : r(x) = x² + 1, x ≥ 0 ; y = x² + 1 ⇔ x = √(y − 1) ; r(2) = 5 ; 1/(5² + 1) = 1/26 ≠ 2.
- `image-j` : g(3) = 4/2 = 2 ; g′(x) = ((x − 1) − (x + 1))/(x − 1)² = −2/(x − 1)² < 0 ; lim_{1⁺} g = 2/0⁺ = +∞.
- `point-reflet` : (−2)³ = −8. `sens-pari` : g⁻¹ définie sur [2 ; +∞[, à valeurs dans ]1 ; 3], décroissante ;
  1/g croît (leurre B-inv faux pour g⁻¹).
- `asymptote` : h(x) = 2 − 1/x, h⁻¹(x) = 1/(2 − x) sur ]−∞ ; 2[, asymptote verticale x = 2 ; l'asymptote
  x = 0 de h devient y = 0 (en −∞) pour h⁻¹ : le leurre « x = 0 » est faux.
- `rappel` : f(x) = 3 − 2x, f(0) = 3, f(2) = −1, décroissante : J = [−1 ; 3].
- `pente-pari`, `verticale-pari` : k(x) = (x − 1)³ + 1 ; k(2) = 2, k′(2) = 3 ; k(1) = 1, k′(1) = 0 ; k⁻¹(x) =
  1 + ∛(x − 1) (non affiché) a une tangente verticale en (1 ; 1).
- `retour-cube` : f′(2) = 12 → 1/12 ; leurre f′(8) = 192 → 1/192.
- **Bac 2020** : f(2 + ln 3) = 2 − ln 3 (vérifié dans le statut du sujet, l. 58) ; f′(2 + ln 3) = −(3 − 1)² = −4 →
  −1/4 ; leurre f′(2 − ln 3) = −(e^{−ln 3} − 1)² = −(1/3 − 1)² = −4/9 → −9/4 ; leurre de signe +4 → 1/4.
  f′(2) = 0 (leurre +strict).
- **Bac 2021** : f′(x) = 2 ln x + 2 − 2 = 2 ln x ; g(1) = −2 ; J = [−2, +∞[ (vérifié dans le statut, l. 59) ;
  g′(1) = 0 : tangente verticale de g⁻¹ en (−2, 1).
- `q1` : x³ + 1 = 9 ⇔ x = 2 ; f(9) = 730 ; leurres 1/730 et 1/9, différents de 2.
- **Bac 2024, II 5-b** (`q3`) : f(0) = 0 + 1 − ln(1 − 0) = 1 ; f′(0) = (1 − 0)/(1 − 0) = 1 ; f′(1) = 0 ; 0 ∈ I = ]−∞, 1].
- **Bac 2022, 7-b** : f(ln 4) = ln 4 × (2 − 1)² = ln 4 (point fixe) ; f′(ln 4) = 1 + 2 ln 4.
- `rolle-1691` : P(x) = x³ − 4x² + 3x, P′(x) = 3x² − 8x + 3, racines (4 ± √7)/3 ≈ 0,451 et 2,215 ; P′(1) = −2,
  P′(2) = −1, P′(3) = 6 : la seule racine de P′ dans ]1 ; 3[ est dans ]2 ; 3[ (options exclusives).
- `rolle-abs` : \|x\| : pentes −1 et +1. `rolle-fprime` : d(−1) = 2, d(1) = −2 (leurre R-fonc faux) ; d″(x) = 6x.
- `corde-pari` : s(1) = 1, s(4) = 2, pente 1/3 ; 1/(2√c) = 1/3 ⇔ c = 9/4 ∈ ]1 ; 5/2[, s(9/4) = 3/2 ;
  s′(5/2) = 1/(2√2,5) ≈ 0,316 < 1/3.
- `taf-encadre` : pour t > 0, √(1 + t) − 1 = t/(2√c), 1 < c < 1 + t, et c ↦ 1/(2√c) décroît :
  t/(2√(1 + t)) < √(1 + t) − 1 < t/2. En t = 3 : 0,75 < 1 < 1,5 ; leurre inversé 1,5 < 1, faux ; leurre
  « milieu » 3/(2√2,5) ≈ 0,949 ≠ 1, faux (et faux pour tout t > 0 : les développements diffèrent en t³).
- `iaf-borne` : 1/(2√9) = 1/6 ; (1/6) × 0,3 = 0,05 ; √9,3 ≈ 3,04959, écart ≈ 0,0496 < 0,05 (leurre « = » faux).
- `valeur-abs` : \|v(4) − v(2)\| = 1/4 ; k = 1/4 : 1/2 ≥ 1/4 ; k = 1/16 : 1/8 < 1/4 (faux) ; k = −1/16 : −1/8 < 1/4 (faux).
- `iaf-ecart`, `contraction-pari` : w(2) = 2 ; \|w′\| ≤ 1/(2√2) ≈ 0,354 ≤ 1/2 sur [0 ; +∞[ ; w([0 ; +∞[) =
  [√2 ; +∞[ ⊂ I ; u₁ = √2 ≈ 1,414 (écart 0,586 ≤ 1) ; 2 × (1/2)¹⁰ = 1/512 ; leurres 1/10 et 1. Leurre
  « sans valeurs absolues » : pour u_n < 2, w(u_n) − w(2) = w′(c)(u_n − 2) ≥ ½(u_n − 2), l'inégalité écrite
  est fausse. Leurre « = » (R-c) : w′(c) ≤ 1/(2√2) < ½, donc l'égalité est fausse dès que u_n ≠ 2 (u₀ = 0).
- **SM 2024, Ex. 1, 8** (`bac-sm-suite`) : f(1) = 1/2 ; f > 0 sur ]1, +∞[ ; a ∈ ]1, 2[ et f(a) = a − 1 ;
  −1/2 ≤ f′ ≤ 0 (5-d) ; re-dérivation du vérificateur, `_incoming/maths-sm-2024-n.md` l. 276-279. Leurre
  +f-lin : avec f(x) = x², f(3) − f(1) = 8 ≠ f(2) = 4.
- **SM 2019** : f′(0) = 4(1 − 1)(1) = 0, f′(1) = 0 ; f(0) = 0, f(1) = 4e^{−1} − 2 ≈ −0,53 (leurre R-fonc faux) ;
  f″(x) = 4((x − 2)e^{−x} + 1) ; f‴(x) = 4(3 − x)e^{−x} > 0 sur [0, 1] ; leurres 4(x − 1)e^{−x} ≤ 0 et −4e^{−x} < 0
  (conclusions fausses, B3) ; f″(0) = −4, f″(1) = 4(1 − e^{−1}) > 0 ; x₀ ≈ 0,443 (e^{x₀} = 2 − x₀), calculé par
  le code, jamais affiché.

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse ; aucune bonne réponse n'est écrite
avant sa question (graduations exceptées) ; les reflets sont cachés avant `sens-pari`, `asymptote`,
`pente-pari`, `verticale-pari`, `retour-cube`, `bac-2-trace` ; les courbes de P et de \|x\| sont cachées
avant leur pari ; les leurres des lignes choisies concluent faux (B3), **sans exception** (l'option « sur ℝ »
de `iaf-ecart` est retirée). **Ce que l'écran ne dit plus avant la question** : le sens de variation de f⁻¹
(`reciproque-nom`), la direction du reflet d'une horizontale (`asymptote`), f′(2) et f⁻¹(8) = 2 dans la
`deriv` (`retour-cube`), f′(2 + ln 3) (`bac-calc`), g(1) et la limite (`bac-2`), d′(±1) = 0 (`rolle-fprime`),
« x ≥ 0 » (`expression`), l'hypothèse en jeu (`rolle-abs`), le mot « négative » (`valeur-abs`).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `rolle-1691` (pari, tag `1691`) | **Affiché**, en paraphrase et sans guillemets : Michel Rolle, 1691, Paris ; il tire de chaque polynôme P un autre polynôme, notre P′ ; entre deux racines de P, il y a une racine de P′. **Lu, non affiché** : le mot « cascade » (« première cascade ») par lequel Rolle nommait ce polynôme, faute de l'imprimé (§9.3 point 1) ; le titre *Démonstration d'une méthode pour resoudre les egalitez de tous les degrez* (Paris, 1691) ; l'élection à l'Académie (1685) ; « In 1846 Giusto Bellavitis gave Rolle's name to the present theorem » ; la querelle de l'Académie (1700-1701) et le ralliement de l'automne 1706 « to Varignon, Fontenelle, and Malebranche » | J. Itard, « Rolle, Michel », *Complete Dictionary of Scientific Biography* (Scribner's, 2008), reproduit par encyclopedia.com ([PDF, MacTutor](https://mathshistory.st-andrews.ac.uk/DSB/Rolle.pdf), lu le 2026-12-11) | [V] sur le DSB (source secondaire savante) ; l'imprimé de 1691 n'est pas lu |
| 2. aucune (partie commune) | La bible A3 (l. 232-233) n'a « pas d'anecdote propre à la notion » ; Napier et Briggs (tables lues dans les deux sens) relèvent du logarithme. L'énigme du cube est une situation modèle | bible A3 | non utilisé |
| 3. aucune | Non utilisés : « Rolle's 1691 proof covered only the case of polynomial functions » et « did not use the methods of differential calculus » (sans note dans l'article) ; « first proved by Cauchy in 1823 » ; le nom « Rolle's theorem » employé d'abord par Drobisch (1834) puis Bellavitis (1846), d'après Cajori ; Rolle aurait décrit le calcul infinitésimal comme « a collection of ingenious fallacies » | [Wikipédia, *Rolle's theorem*, History](https://en.wikipedia.org/wiki/Rolle%27s_theorem) ; [MacTutor, *Michel Rolle*](https://mathshistory.st-andrews.ac.uk/Biographies/Rolle/) | [S] ; la formule « ingenious fallacies » est celle de MacTutor, pas une citation de Rolle |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Rolle, tranché le 2026-12-11** : le fait mathématique (entre deux racines de P, une racine du polynôme
   dérivé), la date et le lieu sont lus dans le DSB, source secondaire savante : **le DSB suffit** pour les
   afficher en paraphrase, sans guillemets [V]. Le **mot** « cascade », vocabulaire de Rolle qu'on ne peut
   citer qu'entre guillemets, exige l'imprimé de 1691 (non trouvé en ligne lors de la première séance ; une
   source MAA, `old.maa.org/.../Washington_Rolle_ed.pdf`, n'a pas répondu) : **non affiché**, ni au titre ni
   au texte de `rolle-1691`, tant que l'imprimé n'est pas lu. La bible (A4 l. 289-290, A5 l. 337-339)
   marque [V] « collection d'ingénieux sophismes » : c'est la paraphrase de MacTutor, non une citation de
   Rolle ; à corriger dans la bible (autre séance) et à ne pas afficher entre guillemets. Le nom du théorème :
   Bellavitis 1846 (DSB, MacTutor) ou Drobisch 1834 (Wikipédia d'après Cajori) : non tranché, non affiché.
2. **Le ℝ de 2020 N, 8-a** : glyphe cassé sur le scan, résolu par le contexte dans la vérification du sujet
   (`fonction-exponentielle.md` l. 58, l. 77-84) ; on l'affiche comme ℝ, comme le fichier.
3. **Les transcriptions** (2020 N, 2021 N, 2024 N, SM 2019 N, et SM 2021 à 2025 d'`_incoming/`) : statut
   « vérifié » repris sans relire les scans. L'extrait SM 2019 de `derivabilite-etude-fonctions.md` n'a pas eu de vérification propre (l. 34-37).
4. **∛, racines n-ièmes, arctan** : non listés dans le cadre SM, mais présents au bac SM (x^{1/3} relève de
   `sm 1.3.15`, `maths-sm.yaml` l. 69 ; arctan tombe en SM 2025 N, I 5-b, `_incoming/maths-sm-2025-n.md`
   l. 194) ; renvoyés à `fonction-exponentielle` et à `calcul-integral`. Aucun ∛ n'est affiché ici ; la scène
   calcule.
5. **La dérivabilité de f⁻¹** (f′(f⁻¹(b)) ≠ 0 ⇒ f⁻¹ dérivable en b) : admise dans `formule`. Non vérifié si
   le programme SM la démontre ; `sm 1.3.7` dit « Etudier la dérivabilité ».
6. **L'IAF appliquée aux suites au bac SM** : vérifié dans `_incoming/` (SM 2021 à 2025, sessions normales,
   §7.3) ; la première version de ce plan disait le contraire faute d'avoir consulté `_incoming/`. Le gabarit 9
   porte ces références en `sujet`, le gabarit 10 SM 2024 N 3-b ; seul le gabarit 8 reste « forme
   d'entraînement ». **À confirmer** : qu'une étape de leçon peut citer un sujet d'`_incoming/` non encore
   converti (`bac-sm-suite` cite SM 2024 N, statut vérifié ; §10 point 14).
7. **La lecture affine de `retour-cube`** (1 L → 1/12 dm) : hors capacité ; affichée comme « une image ».
8. **L'ordre des leçons** : l'exponentielle suppose la formule de la réciproque acquise
   (`fonction-exponentielle.md` l. 529, « à confirmer ») ; à vérifier dans `web/src/lib/curriculum.ts` que
   `reciproque` précède `exponentielle` dans le parcours.
9. **Les encadrés « admis ici »** (§7) ne sont pas dans les sujets ; f″ de SM 2019 est calculée par la leçon,
   pas citée ; la ligne 2 de SM 2024 N (a_n ≥ 1) est écrite par la leçon d'après la re-dérivation du
   vérificateur.
10. **Les conceptions ajoutées** (+prop à +q, +cote, +dec, +f-lin) : sans mesure de fréquence.
11. **Niveaux R / E / P** des gabarits et poids de tirage : lecture de l'auteur.
12. **390 px** : options longues de `bac`, `bac-2`, `bac-2-trace`, `bac-sm-suite`, `bac-sm`, `bac-sm-fin`,
    `taf-encadre` (deux lignes chacune) ; la fenêtre orthonormée de `cube` (x³ sort vite du cadre : fenêtre
    [−9 ; 9]², à regarder) et celle de `cube0` ([0 ; 10]² : les 8 mm, 0,08 unité, ne se voient pas, seule la
    lecture « c ≈ 2,08 dm » les montre) ; l'échange des étiquettes d'axes de `retour-cube` ; la jauge de
    `toile` avec un jeu neuf.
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
4. **`expression` (`sm 1.2.6`) montrée à tous, marquée « Programme SM »** (révisé : `sexp 1.2.11` ne
   demande pas f⁻¹(x), et SExp 2024 N II 5-a le dit). Son gabarit (2) est réservé à SM, et le bilan commun ne
   demande aucune expression : B-inv est affronté en PC et SVT par `point-reflet`, `sens-pari` et `q1`
   (f⁻¹(9) pour x³ + 1). **Choix par défaut : retenu.**
5. **Recouvrement avec l'exponentielle** (`reflet-pente`, `derivee` y font déjà la pente 1/m et la formule) :
   **choix par défaut**, garder `pente-pari` et `formule` ici sur une fonction générique, et placer cette
   leçon avant l'exponentielle dans le parcours (§9.3 point 8). Si l'ordre ne peut pas changer, `pente-pari`
   devient une question « Vérifie » qui renvoie à l'exponentielle.
6. **L'IAF et les suites** : cette leçon enseigne l'IAF et un pas de contraction (`iaf-ecart`,
   `contraction-pari`, gabarit 9) ; la séance 2 des suites a déjà un gabarit 14 `accroissements-finis`.
   **Choix par défaut** : le gabarit 9 d'ici et le 14 des suites partagent le même code (un module), chaque
   leçon le tire avec ses poids ; l'intervalle instable et k = 1 restent aux suites.
   **Tranché par la séance (2026-12-11)** : pour cette leçon, le gabarit 9 est une **copie adaptée** du
   gabarit 14 des suites, dans les fichiers de `reciproque` ; on ne touche pas les fichiers de la leçon des
   suites (règle du skill `lecon-pilote`, §1). La mise en commun en un module reste à faire, hors de cette leçon.
7. **Bilan sur la partie commune seule** (les PC et SVT qui ont sauté la partie SM ne voient pas de copie de
   Rolle). **Choix par défaut : retenu** ; les pièges SM sont renvoyés aux gabarits 6 à 10 par `fin`.
8. **Les scènes** : six copies (§3.4), dont `courbe` pour quatre étapes seulement. **Choix par défaut :
   retenu** (le segment J sur l'axe des ordonnées existe dans `courbe`, pas dans `miroir`). L'autre voie :
   ajouter le segment à `reflet` et retirer `courbe`.
9. **Le rappel** : 13ᵉ étape sur 40 (32,5 %), après `pente-pari` (révisé : à la 12ᵉ place, il tombait à
   30,0 %, sur le seuil exact de `pilotes-regles.mjs`). **Choix par défaut : retenu.**
10. **L'option « sur ℝ » de `iaf-ecart`** : **retirée** (révisé). Prémisse fausse et conclusion juste,
    elle contredisait B3 (« un leurre mène toujours à un résultat faux ») ; remplacée par un leurre R-c
    (égalité), qui conclut faux.
11. **Les intervalles et les points** : point-virgule dans les étapes (des bornes décimales : `[9 ; 9,3]`),
    **virgule dans les citations, les lignes du bac et toutes les coordonnées et intervalles des parties 6 et
    9**, comme les sujets cités (« $A(2,2)$ », « $[1, +\infty[$ ») ; une phrase de `bac` le dit. Le sujet
    SM 2024 N n'est pas uniforme (virgule dans $[1,+\infty[$, point-virgule dans $[0\,;t]$,
    `_incoming/maths-sm-2024-n.md` l. 187-194) : ses citations se copient telles quelles.
12. **Leurres mal formés** ([3 ; −1] dans `rappel` et `q2`, I-ord) : **choix par défaut : retenus**, comme
    `image-dec` et `q3` de la TVI (c'est l'erreur écrite par les élèves, `lesson.md` l. 569).
13. **Le titre de page** « Fonction réciproque, Rolle et accroissements finis » : ne souffle aucun pari.
    **Choix par défaut : retenu.**
14. **SM 2019 et SM 2024 affichés à tous** (partie 9) : SM 2019 est hors de `_incoming/` (statut vérifié) ;
    SM 2024 N, Ex. 1, est dans `_incoming/` (statut vérifié, non converti) ; ADR 0052 point 3 montre déjà un
    sujet SM à toutes les filières. **Choix par défaut : retenu**, dans la partie « Programme SM », sous
    réserve qu'une leçon puisse citer un fichier d'`_incoming/` (§9.3 point 6). Sinon, l'exemple commenté SM
    revient à SM 2019 N 3-a commenté en entier, et l'élève choisit deux lignes de 3-b.
15. **La lettre k** (fonction aux étapes 12 et 15, borne de |f′| à partir de la partie 8) : gardée,
    `iaf-borne` le dit une fois. L'autre voie : renommer la fonction de la partie 4 ; non fait (aucune
    lettre libre qui ne serve déjà).

---

## 11. Critiques traitées (2026-12-11)

Deux critiques indépendantes, « pédagogie » et « fidélité ». Arbitrage : le cadre officiel d'abord, puis la
règle « rien à l'écran ne donne la réponse avant la question ».

**Changé (bloquants)**
- `reciproque-nom` : l'`apres` ne dit plus le sens de variation de f⁻¹ (réponse de `sens-pari`).
- `asymptote` : l'`apres` dit seulement « y = 2 devient x = 2 » ; la phrase générale sur les horizontales
  (réponse de `verticale-pari`) est retirée, la perpendiculaire passe à la ligne 3 de `bac-calc`.
- `retour-cube` : la ligne 2 s'arrête à f′(c) = 3c² ; ni f′(2) ni f⁻¹(8) = 2 ne sont écrits, la tangente n'a
  pas d'étiquette de pente. Le leurre 1/192 (B-fb) redevient une vraie confrontation.
- `rolle-1691` : « cascade » retiré du titre et du texte. Statut tranché au §9.3 point 1 : le DSB suffit pour
  le fait mathématique en paraphrase, pas pour le mot de Rolle.
- `expression` et `q1` (fidélité) : `expression` porte « Programme SM ; en PC et SVT, le bac ne demande pas
  f⁻¹(x) (2024 N, II 5-a) » ; `q1` ne demande plus d'expression (f⁻¹(9) pour x³ + 1, pari de la bible A3).
  **Désaccord tranché par le cadre** : la pédagogie proposait un `q1` sur +strict, la fidélité un `q1` sur
  la valeur f⁻¹(b). Les deux respectent `sexp 1.2.11` ; j'ai pris la seconde, parce qu'elle garde B-inv dans
  le bilan des PC et SVT maintenant que `expression` est marquée SM, et que +strict est déjà affronté par
  `bac`.

**Changé (à corriger)**
- `verticale-pari` : l'option 3 devient « deux demi-tangentes : un point anguleux en 1 » ; l'étiquette devient
  « m = 0 : 1/m n'existe pas » ; l'`apres` raisonne par l'absurde avec la ligne 2 de `formule` (0 = 1).
- `retour-cube` : « environ 8 mm » ; les étiquettes d'axes s'échangent avec le reflet. Même correction au §2.
- `q1`, `q2`, `q3` : « Que penses-tu de cette copie ? », avec des options « juste : … » et « fausse : … ».
- `restreindre` : [−1 ; 3] remplace [−3 ; 3]. `expression` : « avec x ≥ 0 » retiré.
- `image-j` : le leurre ]2 ; +∞[ est étiqueté +7 ; la ligne I-ord du §6 ne garde que `rappel` et `q2`.
- `rolle-1691` et `corde-pari` : trois options exclusives (]1 ; 2[, 2, ]2 ; 3[ et 5/2, ]1 ; 5/2[,
  ]5/2 ; 4[) ; R-sig et +bord perdent leur leurre, +cote apparaît.
- `rolle-fprime` : d′(±1) = 0 retiré du texte, plus de « car » dans les options.
- `iaf-ecart` : le leurre « sur ℝ » (conclusion juste, contraire à B3) est remplacé par l'égalité (R-c).
  A5-hyp n'a plus de leurre ; elle reste au commentaire de `bac-sm-suite` et au gabarit 9 (§6, dit en clair).
- `contraction-pari` : « au plus la moitié du précédent ».
- `bac-calc` : la ligne choisie est la ligne 4, et seule « f⁻¹(2 − ln 3) = 2 + ln 3 » est affichée avant.
- `bac-2` : seule la ligne 1 est affichée ; la question porte sur g(1), la limite, puis J.
- `bac-sm` : le leurre R-fonc (réfuté par l'énoncé) est remplacé par « vérifier que f′(0) = f′(1) = 0, puis
  conclure » (R-hyp).
- `rolle-abs` : titre neutre, « f(x) = |x| sur [−1 ; 1] ».
- IAF sur une suite au bac SM : citée mot pour mot pour SM 2021 à 2025 (§7.3), en `sujet` du gabarit 9 ; une
  étape tirée de SM 2024 N, Ex. 1, 8 (`bac-sm-suite`, §7.4). En vérifiant, SM 2025 N II 3-c demande
  (½)^{n+1} : règle de rejet ajoutée au leurre +exp du gabarit 9.
- `sm 1.3.17`, encadrement d'expressions : étape `taf-encadre` (pour tout t > 0, c ∈ ]1 ; 1 + t[, forme
  SM 2024 N 3-b), forme à deux bornes au gabarit 8, gabarit 10 ; les intégrales renvoyées à `calcul-integral`
  (`sm 1.4.4`, §1.3).
- « Première bissectrice » : dans le `fort` de `pliage`, dans `asymptote`, `bac-calc`, `bac-2-trace`.
- Virgule pour toutes les coordonnées et tous les intervalles des parties 6 et 9 (§10 point 11).
- §1.4 : frontière SM sourcée par l'absence de Rolle, TAF et IAF dans SExp 1.2 (l. 45-68) face à `sm 1.3.17` ;
  calculatrice sourcée par les en-têtes des sujets. §3 : la phrase fausse sur la constante k est corrigée.

**Changé (à discuter, retenus)** : B6 en SM (un exemple commenté, SM 2024 N, avant SM 2019 N complété) ;
fenêtre [0 ; 10]² et crans 1 ; 2 ; 4 ; 6 ; 9 L pour `cube0` ; leurre x = 0 au lieu de x = −2 dans
`asymptote` ; `valeur-abs` titré « Une majoration », leurre −1/16 au lieu de 0 ; « bijection » sur une ligne
« Programme SM » ; justification « non listé dans le cadre, mais présent au bac SM » pour arctan et x^{1/3} ;
variante « dérivable sur J privé de f(a₀) » au gabarit 3 ; gabarit 9 reclassé E (H2), le P de SM porté par le
gabarit 10 ; quantificateur « (∀ n ∈ ℕ) » et « par récurrence » dans `iaf-ecart` et `contraction-pari`.
Conséquence : 40 étapes ; le rappel passe à la 13ᵉ place (32,5 %), la 12ᵉ tombant à 30,0 %, sur le seuil.

**Non suivi, avec la raison**
- Remplacer h par g pour l'asymptote (figure-clé) : g est prise sur ]1 ; 3] pour que J ait une borne fermée
  (`image-j`) et n'y a pas d'asymptote horizontale ; changer d'intervalle ferait perdre cette leçon. Chaque
  changement de fonction se fait avant la question, reflet caché (§3.1).
- Étape `iaf-nom` séparée de `iaf-borne` : une 41ᵉ étape, une suite plus longue sans pari dans la partie 8 ;
  l'énoncé de l'IAF et son application forment une idée (B4). Le changement de sens de k est traité au §10
  point 15. À rouvrir si le relecteur juge `iaf-borne` trop chargé à 390 px.
- `formule` (B-fb peu tentant) : accepté tel quel, comme la critique le permettait, puisque `retour-cube` est
  corrigé.
- Commenter SM 2019 N 3-a en entier (proposition pédagogique pour B6) : remplacé par SM 2024 N commenté, qui
  sert aussi la demande de fidélité (la forme SM la plus fréquente) ; la voie 2019 reste le repli du §10
  point 14.

**Pas vérifié dans cette séance** : les scans des sujets d'`_incoming/` (statut « vérifié » repris) ;
l'imprimé de Rolle (1691) ; le droit, pour une leçon, de citer un sujet d'`_incoming/` non converti.
