# Spec v3 : dérivation et étude de fonctions (`maths/derivabilite-etude-fonctions`, première des deux leçons)

## 0. La leçon livrée

> **Refaite en leçon vitrine le 25 décembre 2026** : l'entrée, le fil, les gestes et l'ordre des étapes (53) sont dans
> [`derivation-vitrine.md`](derivation-vitrine.md) § 0. Le périmètre, les conceptions, les citations et les exercices d'ici valent toujours ;
> les numéros d'étapes, l'énigme de la bille (§ 2, § 5.3) et le tableau du § 4 décrivent la version précédente.

- **Route et fichiers** : `/pilote/derivation`, `/pilote/derivation/exercices`, `derivation-{outils,scenes-a,scenes-c,moteur}.js`, `DerivationPilote.tsx`, `exercices/derivation.js`, `apprentissage-catalogue/derivation.ts` (via `spec-derivation.mjs`).
- **Ordre réel des 35 étapes** : `sav-test` · `bille`, `bille-pari`, `bille-curseur` · `taux-def`, `tangente-eq`, `anguleux`, `verticale` · `produit`, `quotient`, `composee-puiss`, `composee-racine`, `domaine-deriv` · `signe-monotonie`, `extremum-pari`, `rappel` (16/35 = 46 %), `reunion`, `signe-tableau`, `graphique-ineq` · `concavite`, `inflexion-piege`, `optimisation` · `branche-axes`, `oblique-pari`, `oblique-calc`, `fermat` · `retour-bille` · `bac`, `bac-calc`, `bac-2`, `bac-2-inflexion` · `q1`, `q2`, `q3`, `fin`.
- **Écarts au plan** : aucun écart de périmètre ni d'ordre. Le jeu `cub2` a été séparé de `cub` dans `derivation-scenes-a.js` pour afficher la tangente traversée en `(0 ; 0)` à `concavite` sans interférer avec les tangentes horizontales de `signe-monotonie`. Dans le gabarit 1 (`der-point-tangente`), les questions « nombre dérivé » et « équation de la tangente » sont tirées séparément (`deriv` vs `tang`) afin qu'aucune pente proposée au QCM ne souffle la réponse numérique affichée au-dessus.
- **Découpage** : la seconde leçon (`/pilote/reciproque` : fiche A3 fonction réciproque + fiche A5 Rolle et accroissements finis en SM) est ajoutée à la file `docs/revue-externe/FILE-ANTIGRAVITY.md`, à faire.

---

> Plan d'auteur pour la leçon pilote `/pilote/derivation` (dossier de contenu
> `content/maths/derivabilite-etude-fonctions/`, fichiers `derivation-*.js`). Chapitre du cœur de
> l'analyse en 2ᵉ Bac (file Antigravity, lot 6, ligne 7 « `derivation` »). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> [`09-regles-du-mouvement.md`](../09-regles-du-mouvement.md), `.claude/skills/lecon-pilote/SKILL.md`.
> Modèle de forme : [`limites-continuite.md`](limites-continuite.md). Fiches bible : A4 (`docs/bible/01-maths.md`,
> l. 242-298) ; A3 (l. 196-240) et A5 (l. 300-346) renvoyées à la leçon B (§1.5). Leçon minée, non portée :
> `content/maths/derivabilite-etude-fonctions/` (`lesson.md`, `items.yaml` : dix-sept `misconceptions`).
> Sujets : `docs/sujets/maths/fonction-logarithme.md` (2021 N, problème Q8-b/c, statut vérifié),
> `docs/sujets/maths/fonction-exponentielle.md` (2020 N, problème Q4-a/b et Q5, statut vérifié),
> `docs/sujets/maths/derivabilite-etude-fonctions.md`.
>
> **Le chapitre ne tient pas en 35 étapes : il est coupé en deux leçons** (§1.5).
> **Leçon A, ce plan, `/pilote/derivation`** : dérivabilité en un point et tangente (point anguleux,
> demi-tangente verticale), règles de dérivation et composée, signe de $f'$ et monotonie (extremums,
> réunion d'intervalles, signe par tableau et courbe, inéquations graphiques), dérivée seconde (concavité,
> point d'inflexion), optimisation, branches infinies et asymptote oblique (fiche A4).
> **Leçon B, à ajouter à la file, route proposée `/pilote/reciproque`** : fonction réciproque (fiche A3,
> toutes filières), puis théorème de Rolle, théorème et inégalité des accroissements finis (fiche A5, SM
> seulement). §1.5 en donne le squelette.
>
> **Format allégé** : 35 étapes, 32 questions (5 paris de prédiction, 27 questions à bonne réponse),
> 1 manipulation, 7 gabarits d'exercices. **Aucune scène d'un type nouveau** : `der` est une copie adaptée
> de `lim` (pilote `limites`) enrichie de sécantes/tangentes et de zones de signe/concavité ; `savoir`,
> `quiz`, `end` se copient. **Tout nombre est à recalculer par le code** (`derivation-outils.js`) ; les
> valeurs écrites ici sont des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que les leçons suivantes attendent

**De la 1ère Bac et de `/pilote/limites`** (bible A4, prérequis) : nombre dérivé et dérivées usuelles
($c, x, x^n, 1/x, \sqrt{x}$), signe d'un trinôme et d'un produit/quotient, équation d'une droite de pente
donnée passant par un point, calcul de limites et asymptotes horizontales/verticales (`/pilote/limites`).
Les dérivées usuelles et la formule de la pente sont rappelées dès l'étape 1 (`sav-test`).

**Rien des leçons ln, exp, primitives** dans le cœur du cours : elles viennent après ou en parallèle.
Les deux exemples du bac (§7) font appel à $\ln x$ (2021 N) et $e^{x-2}$ (2020 N) : ce qu'il en faut
est isolé dans un encadré « Admis ici », séparé de l'énoncé verbatim.

**Ce que les leçons suivantes attendent de celle-ci.** Logarithme et exponentielle : tableau de
variations complet, dérivée d'une composée, concavité et point d'inflexion, branches infinies. Physique
et chimie : vitesse instantanée $v = dx/dt$, vitesse de réaction, pente de la tangente en $t = 0$.

**Le fil : « la dérivée est la pente de la tangente ».** Son signe dit si la courbe monte ou descend ;
sa propre dérivée $f''$ dit si cette pente augmente (courbe convexe) ou diminue (courbe concave).

### 1.2 Le nom et les capacités officielles

Sous-domaine « 1.2. Continuité, dérivation et étude de fonctions » (`docs/referentiel/maths-sexp.yaml`,
p. 2-3) et « 1.3. Dérivation et étude de fonctions » (`docs/referentiel/maths-sm.yaml`, p. 2-3). Libellés
mot pour mot :

| Id | Libellé (cadre 2025) | Étapes |
|---|---|---|
| `sexp 1.2.5` | « Etudier la dérivabilité d'une fonction numérique en un point et sur un intervalle. » | `zoom-pari` à `verticale`, `domaine-deriv`, `bac`, `bac-calc` ; gabarit 1 |
| `sm 1.3.1` | « Etudier la dérivabilité d'une fonction numérique en un point. » | `zoom-pari` à `verticale`, `bac`, `bac-calc` ; gabarit 1 |
| `sm 1.3.2` | « Etudier la dérivabilité d'une fonction numérique sur un intervalle en utilisant la dérivabilité des fonctions usuelles, les propriétés des opérations sur les fonctions dérivées et la composée de deux fonctions dérivables. » | `produit`, `quotient`, `composee-puiss`, `composee-racine`, `domaine-deriv`, `rappel`, `q1` ; gabarits 2, 3 |
| `sexp 1.2.6` | « Déterminer la fonction dérivée d'une fonction numérique. » | mêmes étapes et gabarits 2, 3 |
| `sexp 1.2.7` / `sm 1.3.3` | « Déterminer la monotonie d'une fonction. » | `tableau`, `signe-monotonie`, `extremum-pari`, `reunion`, `bac-2`, `q2` ; gabarit 4 |
| `sexp 1.2.8` / `sm 1.3.4` | « Déterminer le signe d'une fonction à partir de son tableau de variations. » | `signe-tableau` ; gabarit 4 |
| `sexp 1.2.9` / `sm 1.3.5` | « Déterminer le signe d'une fonction à partir de sa représentation graphique. » | `graphique-ineq` ; gabarit 5 |
| `sexp 1.2.10` | « Résoudre graphiquement des équations de la forme f(x) = g(x) et des inéquations de la forme f(x) ≤ g(x) » | `graphique-ineq` ; gabarit 5 |
| `sexp 1.2.12` | « Résoudre des problèmes d'application concernant les valeurs minimales et les valeurs maximales. » | `boite`, `optimisation`, `berlin-calc` ; gabarit 7 |
| `sexp 1.2.13` / `sm 1.3.6` | « Utiliser la dérivée première et la dérivée seconde pour l'étude d'une fonction numérique et pour prouver certaines inégalités... » | `signe-tableau`, `concavite`, `inflexion-piege`, `berlin-inflexion`, `bac-2-inflexion`, `bac-redige`, `q2` ; gabarits 4, 6 |
| `sexp 1.2.22` / `sm 1.3.16` (partiel) | « Etudier des fonctions ou des composées de fonctions figurant au programme et les représenter graphiquement (ensemble de définition, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion…). » (**branches infinies, tangentes, concavité, points d'inflexion**) | `tangente-eq`, `loin`, `branche-axes`, `oblique-pari`, `oblique-calc`, `q3` ; gabarits 1, 6, 7 |

### 1.3 Hors de cette leçon, et pourquoi

- **Dans le cadre, renvoyé à la leçon B (`/pilote/reciproque`)** : fonction réciproque (`sexp 1.2.11`,
  `sm 1.2.6`, `1.2.7`, `1.3.7`, fiche A3), théorème de Rolle, théorème et inégalité des accroissements
  finis (`sm 1.3.17`, fiche A5, SM seulement).
- **Déjà traité ailleurs** : asymptotes horizontales et verticales (`/pilote/limites`), dérivées de $\ln$
  et $\exp$ (`/pilote/logarithme`, `/pilote/exponentielle`), primitives (`/pilote/integrale` à venir).
- **Éléments de symétrie et périodicité** (`1.2.22` / `1.3.16`) : non traités en étapes propres ici
  (mentionnés en note de méthode ; aucun sujet transcrit dans `docs/sujets/maths/` ne les demande seul).

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Les 35 étapes | toutes | toutes | toutes |
| Calcul | calculatrice non programmable | idem | sans calculatrice : **tous les calculs sont exacts et mentaux** |
| Particularités | `sexp 1.2.10` (inéquations graphiques) et `1.2.12` (optimisation) explicites | idem | utiles pour les problèmes d'analyse SM (signe sur courbe, extremums) |

Aucune ligne « pas à ton programme » dans la leçon A.

### 1.5 Le découpage en deux leçons

Réunir A4 (dérivabilité en un point, règles, composée, variations, extremums, concavité, inflexion,
optimisation, branches infinies), A3 (fonction réciproque) et A5 (Rolle, TAF, IAF en SM) dépasserait
largement 50 étapes. On coupe proprement :

- **Leçon A (`/pilote/derivation`, ce plan, 35 étapes)** : fiche A4 en entier, commune aux quatre
  filières.
- **Leçon B (route proposée `/pilote/reciproque`, à ajouter à la file Antigravity)** :
  - Partie commune (toutes filières, ~18 étapes) : fiche A3 (`sexp 1.2.11`, `sm 1.2.6`, `1.2.7`,
    `1.3.7`) — bijection sur $I$, intervalle image $J = f(I)$ (inversion des bornes si $f$ décroît),
    symétrie par rapport à $y = x$, pente réfléchie $1/m$ et formule $(f^{-1})'(b) = 1/f'(f^{-1}(b))$,
    tangente verticale quand $f'(a) = 0$. Pièges : « $f^{-1} = 1/f$ », « $1/f'(b)$ », « recopier l'ordre
    des bornes ». Bac : SExp 2020 N Problème Q8-a/b/c ; SExp 2021 N Problème Q7-a/b.
  - Partie SM (~14 étapes, avec bouton « Passer à la suite » en PC/SVT) : fiche A5 (`sm 1.3.17`) —
    théorème de Rolle (contre-exemple $|x|$), TAF (corde et tangente parallèle), IAF et contraction de
    suites $|u_{n+1} - \alpha| \le k|u_n - \alpha|$. Bac : SM 2019 N Ex. 4 Partie I Q3-a/b/c.
  - Conceptions réservées à la leçon B : `rolle-taf-hypotheses-mal-identifiees`,
    `intervalle-image-recopie-sans-calcul`, plus les quatre conceptions de la bible A3 et les trois d'A5.

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Une bille roule sur une rampe. Sa distance parcourue en mètres au bout de $t$
secondes suit $d(t) = t^2$ (situation modèle, annoncée comme telle sur la scène).

1. **`bille`** (Q) : vitesse moyenne entre $t = 2$ s et $t = 3$ s ($5\text{ m/s}$). Distingue une variation
   rapportée à la durée d'une simple valeur $d(2) = 4$ ou $d(3) = 9$.
2. **`bille-pari`** (P) : « Quand la durée $h$ tend vers $0$, la vitesse moyenne sur $[2 ; 2 + h]$… »
   La révélation fait glisser le second point vers $(2 ; 4)$, la sécante pivote vers la tangente, et
   affiche les lectures $h = 0{,}1 : 4{,}1$, $h = 0{,}01 : 4{,}01$, $h = 0{,}001 : 4{,}001$.
3. **`bille-curseur`** (M) : curseur $h \in \{1 ; 0{,}5 ; 0{,}1 ; 0{,}01 ; 0{,}001\}$ ; la sécante pivote
   en direct avec $h$ et affiche la pente $4 + h$.

**Questions ouvertes :** comment démontrer sans tableau que la limite vaut $4$, et comment obtenir la
vitesse instantanée à n'importe quel instant $t$ ?

**Le retour (`retour-bille`, partie 7).** Taux d'accroissement $(d(2+h) - d(2))/h = (4h + h^2)/h = 4 + h \to 4$,
puis $d'(t) = 2t$ par les règles de la leçon. Rappel du pari `bille-pari`.

---

## 3. La chaîne des idées

1. Dérivées usuelles et pente (rappel) → 2. énigme : vitesse moyenne puis instantanée, la sécante qui
pivote → 3. nombre dérivé et équation de la tangente → 4. non-dérivabilité : point anguleux ($|x - 2|$)
et demi-tangente verticale ($\sqrt{x}$) → 5. règles produit, quotient, composée ($u^n$, $\sqrt{u}$) et
justification du domaine de dérivabilité → 6. signe de $f'$ et monotonie, contre-exemple $x^3$ ($f'(0)=0$
sans extremum) → (pause et rappel) → 7. réunion d'intervalles ($-1/x$), signe par tableau de variations,
lecture graphique d'inéquations → 8. dérivée seconde $f''$, concavité, point d'inflexion (piège $x^4$ et
hors domaine), optimisation (boîte de carton) → 9. branches infinies ($(Ox)$, $(Oy)$, $y = ax$ avec
second calcul, asymptote oblique et position relative) + histoire (Fermat, vers 1636) → 10. retour à
l'énigme → 11. deux extraits du bac (2021 N, 2020 N) → 12. bilan.

### 3.1 La figure-clé : la courbe, sa sécante et sa tangente (scène `der`)

Copie adaptée de `lim` (`limites-scenes-a.js`) : un repère cartésien gradué, une courbe tirée d'une liste
fermée, une sécante entre deux points qui pivote quand $h \to 0$, une tangente ou deux demi-tangentes,
une asymptote oblique ou verticale en tirets, une zone colorée entre deux courbes ou de concavité.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `bille` | au `reveal`, axe $d$ gradué, courbe $t^2$, points $A(2;4)$ et $B(3;9)$, sécante $AB$ |
| 2 | `bille-pari` | au `reveal`, $h$ glisse $1 \to 0{,}01$, la sécante pivote, lectures $4{,}1$ ; $4{,}01$ ; $4{,}001$ |
| 3 | `bille-curseur` | curseur $h$ à crans ; sécante pilotée et pente lue en direct |
| 4 | `taux-def` | la tangente en $A$ et son étiquette |
| 5 | `tangente-eq` | au `reveal`, tangente $T_3 : y = 4x - 6$ tracée sur $x^2 - 2x + 3$ |
| 6 | `anguleux` | au `reveal`, courbe $|x - 2|$ et ses deux demi-tangentes de pentes $-1$ et $+1$ |
| 7 | `verticale` | au `reveal`, courbe $\sqrt{x}$ et demi-tangente verticale en $(0 ; 0)$ |
| 8 | `signe-monotonie` | au `reveal`, courbe $x^3 - 3x$ et tangentes horizontales en $-1$ et $1$ |
| 9 | `extremum-pari` | au `reveal`, courbe $x^3$ traversant la tangente horizontale en $0$ |
| 10 | `reunion` | au `reveal`, les deux branches de $-1/x$ et les points $(-1;1)$ et $(1;-1)$ |
| 11 | `graphique-ineq` | au `reveal`, zone colorée entre $x^2 - 2x$ et $y = x$ sur $[0, 3]$ |
| 12 | `concavite` | au `reveal`, tangentes sur $]0, +\infty[$ et point d'inflexion $(0 ; 0)$ |
| 13 | `oblique-pari` | au `reveal`, courbe $x + \sqrt{x}$ s'écartant de $y = x$ avec segments d'écart |

**Ses quatre paris sur `der`** : `bille-pari`, `anguleux`, `extremum-pari`, `oblique-pari`. Le cinquième
pari (`fermat`, histoire) utilise `quiz`.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 3 |
| 2 | Nombre dérivé et tangente | Tangente | 4 |
| 3 | Règles et composée | Règles | 5 |
| 4 | Signe de f′ et variations | Variations | 6 |
| 5 | Concavité et extremum | Concavité | 3 |
| 6 | Branches infinies | Branches | 4 |
| 7 | Retour à l'énigme | Retour | 1 |
| 8 | Au bac | Au bac | 4 |
| 9 | Bilan | Bilan | 4 |

**35 étapes.** **Le rappel est la 16ᵉ étape sur 35 (46 %, règle A8).** A7 : au plus 1 étape sans action
de suite (`taux-def` et `fin`).

### 3.3 Conventions et notations

- Nombres dérivés latéraux : $f'_g(a)$ et $f'_d(a)$, limites en $x \to a^-$ et $x \to a^+$.
- Intervalles : $]1, +\infty[$, $\left]-\infty, -1\right]$ (jamais `]-\infty` en KaTeX : toujours `\left]-\infty`).
- Branches infinies : formulation exacte des sujets nationaux : « branche parabolique de direction
  asymptotique l'axe des abscisses $(Ox)$ / l'axe des ordonnées $(Oy)$ / la droite $y = ax$ ».
- Virgule décimale ; fractions exactes dans les réponses ; aucune couleur nommée dans les textes.
- **390 px** : toute formule longue coupée en deux rangées de `tex` ou `\begin{aligned}`.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `limites-scenes-a.js` | **copiée** | test `(x³)′ = ?` et trois lignes de rappel de 1ère Bac |
| `der` | `limites-scenes-a.js` (`lim`) | **adaptée** | même repère gradué, clip, courbes et points, plus : sécante mobile (`sec`, `h`), tangente ou demi-tangentes (`tan`), droite oblique (`asy`), segments d'écart (`ecart`), zone entre deux courbes (`band`) |
| `quiz` | `limites-scenes-c.js` | **copiée** | entrée 0 = Fermat (vers 1636) ; entrées 1 à 3 = trois copies fautives du bilan |
| `end` | `limites-scenes-c.js` | **copiée** | six lignes récapitulatives de la leçon |

---

## 4. Les étapes, question par question (avant / après)

Règle absolue : rien dans la colonne « Avant » (titre de partie, titre/sous-titre de scène, figure,
texte, étape précédente) ne donne la réponse. Les trois options ont la même forme et des longueurs
proches (A5). Aucune question oui/non.

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V | « Ce qu'il faut savoir » / « dérivation de 1ère Bac » ; `(x³)′ = ?` ; trois lignes cachées. | réponse `3x²`, puis les 3 lignes de rappel (usuelles $c, x, x^n, 1/x, \sqrt{x}$ et formule de pente). | ✓ `3x²` · ✗ `x²` (`I-puis`) · ✗ `3x³` (`I-puis`) |

### Partie 1 · L'énigme (scène `der`, jeu `bille`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `bille` · Q | « L'énigme » ; « La bille sur la rampe » / « situation modèle » ; axes $t$ (s) et $d$ (m), **axe $d$ sans graduation**, aucune courbe. Texte : $d(t) = t^2$ m. Entre $t = 2$ s et $t = 3$ s, vitesse moyenne ? | axe $d$ gradué (0 à 12), courbe $t^2$, points $A(2;4)$ et $B(3;9)$, sécante $AB$. `apres.tex` : `v_m = (9 - 4)/(3 - 2) = 5 m/s`. | ✓ `5 m/s` · ✗ `4 m/s` (`I-val`) · ✗ `9 m/s` (`I-val`) |
| 3 `bille-pari` · P | même scène, points $A(2;4)$ et $B(3;9)$, sécante $AB$ (pente 5) ; **pas de tangente, pas de 4**. Texte : on mesure sur $[2 ; 2+h]$ avec $h$ de plus en plus petit. | $h$ glisse $1 \to 0{,}01$, sécante pivote, lectures $4{,}1$ ; $4{,}01$ ; $4{,}001$. | « tend vers un nombre non nul » · « tend vers zéro » (`I-lim`) · « n'a plus de sens à un instant » (`I-lim`) |
| 4 `bille-curseur` · M (`ctl:'h'`) | curseur $h \in \{1 ; 0{,}5 ; 0{,}1 ; 0{,}01 ; 0{,}001\}$ ; sécante mobile et pente lue en direct. `need` : $h = 0{,}001$ atteint ou « Montre-moi ». | lectures de la pente $4 + h$ et écart à $4$. Deux questions ouvertes posées. | (manipulation) |

### Partie 2 · Nombre dérivé et tangente (scène `der`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `taux-def` · sans action | courbe $t^2$ et sécante en $A(2;4)$. Texte : définition du taux d'accroissement et de $f'(a)$. | tangente en $A$ et son étiquette ; `fort` : « Le nombre dérivé $f'(a)$ est la pente de la tangente au point d'abscisse $a$. » | |
| 6 `tangente-eq` · Q · jeu `tang` | « Équation de la tangente » / « $f(3) = 6$ et $f'(3) = 4$ » ; courbe et point $A(3;6)$, **tangente cachée**. Texte : formule $y = f'(a)(x - a) + f(a)$. | tangente $T_3 : y = 4x - 6$ tracée. `apres.tex` : `y = 4(x - 3) + 6 = 4x - 6`. | ✓ `y = 4x − 6` · ✗ `y = 6x − 14` (`I-val`) · ✗ `y = 4x + 6` (`+1`) |
| 7 `anguleux` · P · jeu `abs` | « Une fonction continue » / « $f(x) = \|x - 2\|$ au point $2$ » ; axes et point $(2;0)$, **courbe cachée**. Texte : $f$ est continue en $2$ avec $f(2) = 0$. | courbe en V, deux demi-tangentes de pentes $-1$ et $+1$, étiquette « point anguleux ». `apres` : $f'_g(2) = -1 \ne f'_d(2) = 1$, dérivable $\Rightarrow$ continue mais réciproque fausse. | « deux demi-tangentes de pentes différentes » · « une tangente horizontale en ce point » (`I-cont`) · « une tangente de pente 1 en ce point » (`+2`) |
| 8 `verticale` · Q · jeu `rac` | « Taux qui explose » / « $f(x) = \sqrt{x}$ à droite en $0$ » ; **courbe cachée**. `deriv` (2 lignes) : $\sqrt{x}/x = 1/\sqrt{x} \to +\infty$. | courbe $\sqrt{x}$ et demi-tangente verticale en $(0;0)$. | ✓ « une demi-tangente verticale en 0 » · ✗ « une asymptote verticale x = 0 » (`+3`) · ✗ « une demi-tangente horizontale en 0 » (`+3`) |

### Partie 3 · Règles et composée (scène `der`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 9 `produit` · Q · jeu `prod` | « Dériver un produit » / « $f(x) = (2x + 1)(x^2 - 3)$ » ; **courbe cachée**. Texte : $(uv)' = u'v + uv'$. Question : « Que vaut $f'(2)$ ? » | courbe de $f$ et tangente en $x = 2$. `apres.tex` : $f'(x) = 6x^2 + 2x - 6$, $f'(2) = 22$. | ✓ `22` · ✗ `8` (`I-prod` : $u'v'$) · ✗ `−18` (`I-prod` : $u'v - uv'$) |
| 10 `quotient` · Q · jeu `quot` | « Dériver un quotient » / « $f(x) = (x + 1)/(x - 2)$, $x \ne 2$ » ; **courbe cachée**. Texte : $(u/v)' = (u'v - uv')/v^2$. | courbe de $f$ et asymptote $x = 2$. `apres.tex` : $f'(x) = -3/(x-2)^2$. | ✓ `−3 / (x − 2)²` · ✗ `(2x − 1) / (x − 2)²` (`I-quot`) · ✗ `3 / (x − 2)²` (`I-quot`) |
| 11 `composee-puiss` · Q · jeu `comp1` | « Dériver une composée » / « $g(x) = (3x - 1)^4$ » ; **courbe cachée**. Texte : $(u \circ v)' = v' \cdot (u' \circ v)$ et $(u^n)' = n u' u^{n-1}$. | courbe de $g$ et tangente en $x = 1/3$. `apres.tex` : $g'(x) = 12(3x-1)^3$. | ✓ `12(3x − 1)³` · ✗ `4(3x − 1)³` (`I-comp`) · ✗ `12(3x − 1)⁴` (`I-puis`) |
| 12 `composee-racine` · Q · jeu `comp2` | « Dériver une racine » / « $k(x) = \sqrt{x^2 + 3}$ » ; **courbe cachée**. Texte : $(\sqrt{u})' = u'/(2\sqrt{u})$ là où $u > 0$. Question : « Que vaut $k'(1)$ ? » | courbe de $k$ et tangente de pente $1/2$ en $(1;2)$. `apres.tex` : $k'(x) = x/\sqrt{x^2+3}$, $k'(1) = 1/2$. | ✓ `1/2` · ✗ `1/4` (`I-comp`) · ✗ `1` (`+4`) |
| 13 `domaine-deriv` · V · jeu `domd` | « Justifier avant de dériver » / « $f(x) = \sqrt{x - 1}$ sur $[1, +\infty[$ » ; courbe sans demi-tangente en $1$. | demi-tangente verticale en $(1;0)$. `apres` : $x - 1 > 0$ sur $]1, +\infty[$, non dérivable en $1$. | ✓ `]1, +∞[` · ✗ `[1, +∞[` (`I-dom`) · ✗ `]0, +∞[` (`+5`) |

### Partie 4 · Signe de $f'$ et variations (scène `der`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `signe-monotonie` · Q · jeu `cub` | « Signe de $f'$ et variations » / « $f(x) = x^3 - 3x$ » ; **courbe cachée**. Texte : $f'(x) = 3(x - 1)(x + 1)$. Sur quel intervalle $f$ est-elle strictement décroissante ? | courbe de $x^3 - 3x$, tangentes horizontales en $(-1;2)$ et $(1;-2)$. | ✓ `[−1, 1]` · ✗ `]−∞, −1]` (`I-tri`) · ✗ `[1, +∞[` (`I-tri`) |
| 15 `extremum-pari` · P · jeu `x3` | **entièrement rédigée au §5.1** | | |
| 16 `rappel` · V (pause, A8) · jeu `bille` | pause mi-parcours ; courbe de l'énigme sans lecture. Question sur partie 3 : dérivée de $h(x) = (2x + 5)^3$ ? | `apres.tex` : $h'(x) = 6(2x+5)^2$. | ✓ `6(2x + 5)²` · ✗ `3(2x + 5)²` (`I-comp`) · ✗ `6(2x + 5)³` (`I-puis`) |
| 17 `reunion` · Q · jeu `inv` | « Deux intervalles séparés » / « $h(x) = -1/x$, $x \ne 0$ » ; **courbe cachée**. Texte : $h'(x) = 1/x^2 > 0$ partout sur $D_h$, pourtant $h(-1) = 1 > h(1) = -1$. | les deux branches de $-1/x$ et les points $(-1;1)$, $(1;-1)$. `fort` : monotonie sur un intervalle, jamais sur une réunion. | ✓ « croissante sur chaque intervalle, pas sur leur réunion » · ✗ « croissante sur toute la réunion des deux intervalles » (`B-reun`) · ✗ « décroissante sur l'intervalle des réels négatifs » (`+6`) |
| 18 `signe-tableau` · Q · jeu `min0` | « Signe par les variations » / « $f(x) = x^2 - 4x + 5$ » ; **courbe cachée** ; tableau de variations dans le panneau ($f$ décroît jusqu'à $f(2) = 1$, puis croît). | courbe entièrement au-dessus de $y = 1$. `apres` : un minimum positif prouve $f(x) > 0$ sur $\mathbb{R}$. | ✓ « f(x) ≥ 1, donc f(x) est positif sur ℝ » · ✗ « f(x) change de signe au point x = 2 » (`+7`) · ✗ « f(x) est négatif sur ]−∞, 2] » (`+7`) |
| 19 `graphique-ineq` · Q · jeu `ineq` | « Lire une inéquation » / « $(C_f)$ trait plein, $(D)$ tirets » ; courbes $x^2 - 2x$ et $y = x$ qui se coupent en $(0;0)$ et $(3;3)$, **sans zone colorée**. | zone colorée entre $(C_f)$ et $(D)$ sur $[0, 3]$. `apres` : $(C_f)$ sous $(D)$ sur $[0, 3]$ ; sous $(Ox)$ sur $[0, 2]$. | ✓ `[0, 3]` · ✗ `[0, 2]` (`+8`) · ✗ `]−∞, 0] ∪ [3, +∞[` (`+8`) |

### Partie 5 · Concavité et extremum (scène `der`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `concavite` · Q · jeu `cub` | « Comment la pente évolue » / « $f(x) = x^3 - 3x$ » ; courbe tracée **sans tangentes ni point d'inflexion**. Texte : $f'' > 0$ convexe, $f'' < 0$ concave ; $f'(x) = 3x^2 - 3$. Sur quel intervalle $(C_f)$ est-elle convexe ? | tangentes sur $]0, +\infty[$ et point d'inflexion $(0;0)$. `apres` : $f''(x) = 6x$ change de signe en $0$. | ✓ `]0, +∞[` · ✗ `]−∞, 0[` (`I-infl`) · ✗ `]1, +∞[` (`I-infl`) |
| 21 `inflexion-piege` · Q · jeu `x4` | « Quand $f''$ s'annule » / « $k(x) = x^4$ au point $0$ » ; **courbe cachée**. Texte : $k'(x) = 4x^3$ et $k''(x) = 12x^2$, donc $k''(0) = 0$. | courbe $x^4$ au-dessus de sa tangente $y = 0$ des deux côtés. `apres` : il faut changement de signe ET $a \in D_f$ (rappel sur $1/(x-1)$). | ✓ « convexe des deux côtés : pas d'inflexion en 0 » · ✗ « la concavité bascule : point d'inflexion en 0 » (`I-infl`) · ✗ « concave des deux côtés : pas d'inflexion en 0 » (`+9`) |
| 22 `optimisation` · Q · jeu `boite` | « Volume maximal » / « carton de 12 cm, découpe $x \in [0, 6]$ » ; **courbe cachée**. Texte : $V(x) = 4x^3 - 48x^2 + 144x$ (en cm³). Pour quel côté $x$ le volume est-il maximal ? | courbe $V(x)$ et sommet $(2 ; 128)$. `apres.tex` : $V'(x) = 12(x - 2)(x - 6)$, change de $+$ à $-$ en $x = 2$, $V(2) = 128\text{ cm}^3$. | ✓ `2 cm` · ✗ `6 cm` (`I-ext`) · ✗ `3 cm` (`+10`) |

### Partie 6 · Branches infinies (scènes `der` et `quiz`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 23 `branche-axes` · Q · jeu `br1` | « Branches infinies » / « $f(x) = \sqrt{x}$ en $+\infty$ » ; **courbe cachée**. Texte : $f(x) \to +\infty$ et $f(x)/x = 1/\sqrt{x} \to 0$. Interprétation géométrique ? | courbes $\sqrt{x}$ (direction $(Ox)$) et $x^2$ (direction $(Oy)$). | ✓ « branche parabolique de direction asymptotique (Ox) » · ✗ « branche parabolique de direction asymptotique (Oy) » (`I-br`) · ✗ « asymptote horizontale d'équation y = 0 » (`I-fxs`) |
| 24 `oblique-pari` · P · jeu `br2` | **entièrement rédigée au §5.2** | | |
| 25 `oblique-calc` · Q · jeu `rat` | « Asymptote oblique » / « $f(x) = x + 1/(x - 1)$, $x \ne 1$ » ; **courbe cachée**. Texte : $f(x) - x = 1/(x - 1) \to 0$, donc $(\Delta) : y = x$ est asymptote oblique. Sur quel intervalle $(C_f)$ est-elle au-dessus de $(\Delta)$ ? | courbe de $f$, asymptotes $y = x$ et $x = 1$, étiquettes « au-dessus » et « en dessous ». | ✓ `]1, +∞[` · ✗ `]−∞, 1[` (`+8`) · ✗ `]0, +∞[` (`I-dom`) |
| 26 `fermat` · P (histoire, B8) · tag `1636` · scène `quiz` | tag `vers 1636 : Fermat cherche un maximum` ; `x(10 − x) ≈ (x + e)(10 − x − e)` ; lignes cachées. Texte : méthode d'adégalité de Fermat (exemple $a = 10$ de la leçon). | 4 lignes révélées l'une après l'autre jusqu'à `10 − 2x = 0`, soit `x = 5`, c'est $f'(x) = 0$. | « en x = 5, là où la tangente est horizontale » · « en x = 10, là où le facteur x est maximal » (`+10`) · « en x = 0, là où le produit s'annule » (`I-lim`) |

### Partie 7 · Retour à l'énigme (scène `der`, jeu `bille`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 27 `retour-bille` · D puis Q | **entièrement rédigée au §5.3** | | |

### Partie 8 · Au bac (scène `der`, jeux `bac21h`, `bac20f`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `bac` · Q · jeu `bac21h` | « Bac 2021, session normale » / « Problème, questions 8-b et 8-c » ; **courbe cachée** ; énoncé verbatim (§7.1) + encadré « Admis ici ». | `apres` : $h(0) = 0$, on forme $(h(x) - h(0))/(x - 0)$ pour $x < 0$. | « Premier geste pour 8-b ? » ✓ « calculer la limite à gauche de (h(x) − h(0))/x avec x³ + 3x » · ✗ « calculer la dérivée 3x² + 3 sans revenir à la limite » (`+13`) · ✗ « calculer la limite à gauche de (h(x) − h(0))/x avec 2x ln x − 2x » (`+14`) |
| 29 `bac-calc` · D puis Q · jeu `bac21h` | `deriv` (2 lignes) : $h(0) = 0$ puis $(h(x) - h(0))/x = x^2 + 3 \to 3$, donc $h'_g(0) = 3$. | courbe de $h$, demi-tangente gauche de pente $3$ et demi-tangente verticale droite ; barèmes 0,5 et 0,25 cités. | ✓ « demi-tangente à gauche de pente 3 ; non dérivable en 0 car la limite à droite est −∞ » · ✗ « tangente complète de pente 3 ; dérivable en 0 car la dérivée à gauche est finie » (`+15`) · ✗ « demi-tangente horizontale en 0 ; non dérivable car la formule change en 0 » (`+15`) |
| 30 `bac-2` · D puis Q · jeu `bac20f` | « Bac 2020, session normale » / « Problème, questions 4 et 5 » ; **courbe cachée** ; énoncé verbatim (§7.2) + encadré « Admis ici ». `deriv` (2 lignes) : développement puis $f'(x) = -(e^{x-2} - 1)^2$. | `apres` : $f'$ est négative sur $\mathbb{R}$ et ne s'annule qu'en $2$. | ✓ « f′(x) ≤ 0 et s'annule seulement en 2 : f est strictement décroissante sur ℝ » · ✗ « f′(2) = 0 et change de sens en 2 : f admet un extremum au point 2 » (`I-ext`) · ✗ « f′(x) ≥ 0 car un carré est positif : f est strictement croissante sur ℝ » (`S-1`) |
| 31 `bac-2-inflexion` · Q · jeu `bac20f` | même écran, $f'(x) = -(e^{x-2} - 1)^2$ affiché. Question : ligne correcte pour Q5 ? | courbe de $f$ traversant sa tangente horizontale en $A(2;2)$ ; barèmes 0,5 / 0,25 / 0,75 cités. | ✓ « f″(x) = −2e^{x−2}(e^{x−2} − 1), qui change de signe en 2 » · ✗ « f″(x) = −2(e^{x−2} − 1), qui change de signe en 2 » (`I-comp`) · ✗ « f″(x) = 2e^{x−2}(e^{x−2} − 1), qui reste positive sur ℝ » (`S-1`) |

### Partie 9 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 32 `q1` · V · `quiz` | `Copie 1 sur 3` : `f(x) = (x² + 1)³, donc f′(x) = 3(x² + 1)²`. | 2 lignes sur la scène : `u′(x) = 2x`, donc `f′(x) = 6x(x² + 1)²`. | ✓ « il manque u′(x) = 2x : la dérivée est 6x(x² + 1)² » · ✗ « aucune erreur : la formule donne bien 3(x² + 1)² » (`I-comp`) · ✗ « l'exposant reste 3 : la dérivée est 3(x² + 1)³ » (`I-puis`) |
| 33 `q2` · V · `quiz` | `Copie 2 sur 3` : `f′(1) = 0, donc f admet un extremum en 1`. | 2 lignes : `contre-exemple x³ en 0`, `il faut que f′ change de signe`. | ✓ « f′(1) = 0 ne suffit pas : f′ doit changer de signe en 1 » · ✗ « aucune erreur : une pente nulle donne un extremum » (`I-ext`) · ✗ « il faut aussi que f″(1) s'annule pour un extremum » (`I-infl`) |
| 34 `q3` · V · `quiz` | `Copie 3 sur 3` : `lim_{+∞} f(x)/x = 2, donc y = 2x est asymptote`. | 2 lignes : `il faut calculer lim (f(x) − 2x)`, `finie → asymptote, infinie → branche parabolique`. | ✓ « il faut calculer lim (f(x) − 2x) avant de conclure » · ✗ « aucune erreur : une limite finie non nulle suffit » (`I-ob`) · ✗ « la limite vaut 2 : c'est une asymptote horizontale » (`I-fxs`) |
| 35 `fin` · `end` | 6 lignes récapitulatives + renvois piège par piège (§8) + annonce leçon B (`/pilote/reciproque`). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `extremum-pari` · pari de prédiction, figure-clé (étape 15)

- **Partie** : Signe de $f'$ et variations. **Scène** `der`, `set: Z('x3', { pt: 1, tan: 1, cb: 0 })`.
  Titre « Une tangente horizontale », sous-titre « $g(x) = x^3$, avec $g'(0) = 0$ ». Repère $x \in [-2 ; 2]$,
  $y \in [-4 ; 4]$, seul le point $(0 ; 0)$ et un petit segment horizontal de tangente ; **courbe cachée**.
- **Texte** : « Pour $g(x) = x^3$, la dérivée vaut $g'(x) = 3x^2$, donc $g'(0) = 0$. »
- **Question** (`BET`) : « Au point d'abscisse $0$, la fonction $g$ admet… »
  1. « aucun extremum : elle continue de croître » · fb : « Regarde la courbe : $3x^2$ reste positif des
     deux côtés de $0$, la courbe traverse sa tangente horizontale sans redescendre. »
  2. « un minimum local, car $g'(x)$ est positive » · fb : « Un minimum demande que $g'$ passe de négative
     à positive. Ici $3x^2$ est positive des deux côtés : $g$ croît avant $0$ et encore après $0$. »
  3. « un maximum local, car la pente s'annule » · fb : « Une tangente horizontale signale un candidat,
     jamais une preuve : $3x^2$ ne devient pas négative après $0$, la courbe continue de monter. »
- **Révélation** : `cb` $0 \to 1$ en 1 400 ms (la courbe $x^3$ se trace de $-2$ à $2$, monte jusqu'en $0$,
  s'aplatit un instant sur le trait horizontal, puis repart vers le haut).
- **Après** (`fort`) : « $f'(a) = 0$ ne suffit pas : un extremum exige un changement de signe de $f'$. »
- Conceptions : `I-ext`.

### 5.2 `oblique-pari` · pari de prédiction, branches infinies (étape 24)

- **Partie** : Branches infinies. **Scène** `der`, `set: Z('br2', { asy: 1, cb: 0, ecart: 0 })`.
  Titre « Un rapport fini », sous-titre « $f(x) = x + \sqrt{x}$ en $+\infty$ ». Repère $x \in [0 ; 100]$,
  $y \in [0 ; 115]$, droite $y = x$ en pointillés ; **courbe et segments d'écart cachés**.
- **Texte** : « Quand $x \to +\infty$, $f(x) \to +\infty$ et $f(x)/x = 1 + 1/\sqrt{x} \to 1$. »
- **Question** (`BET`) : « Au voisinage de $+\infty$, la courbe de $f$ par rapport à la droite $y = x$… »
  1. « garde la pente $1$ mais s'en écarte sans fin » · fb : « Les segments verticaux le montrent :
     $f(x) - x = \sqrt{x}$ vaut $2$ en $4$, $5$ en $25$, $10$ en $100$ et grandit sans borne. »
  2. « se rapproche de $y = x$ qui est asymptote oblique » · fb : « Un rapport $f(x)/x \to 1$ ne suffit pas
     pour une asymptote : l'écart $f(x) - x = \sqrt{x}$ tend vers $+\infty$, la courbe ne rejoint jamais la droite. »
  3. « finit par couper $y = x$ puis passer en dessous » · fb : « Pour tout $x > 0$, $\sqrt{x} > 0$, donc
     $f(x) - x$ reste positif et grandit sans fin : la courbe s'éloigne au-dessus de la droite. »
- **Révélation** : `cb` $0 \to 1$ (1 400 ms), puis `ecart` $0 \to 1$ (900 ms : trois segments verticaux en
  $x = 4, 25, 100$ montrant l'écart croissant $2, 5, 10$).
- **Après** (`tex`) : `\lim_{x\to+\infty}(f(x) - x) = \lim_{x\to+\infty}\sqrt{x} = +\infty`. « $(C_f)$ admet
  au voisinage de $+\infty$ une branche parabolique de direction asymptotique la droite $y = x$. Il faut
  toujours calculer $\lim (f(x) - ax)$. »
- Conceptions : `I-ob`, `+11`.

### 5.3 `retour-bille` · dérivation avec une question (étape 27)

- **Partie** : Retour à l'énigme. **Scène** `der`, `set: Z('bille', { cb: 1, tan: 1, pt: 1 })`.
- **Texte** : rappel personnalisé du pari `bille-pari` (« Tu avais parié que… »), puis « Calculons le
  taux d'accroissement en $t = 2$ sans tableau. »
- **`deriv`** (2 lignes) :
  1. `d(2 + h) - d(2) = (2 + h)^2 - 4 = 4h + h^2` · r : « on développe $(2 + h)^2$ »
  2. `\dfrac{d(2 + h) - d(2)}{h} = \dfrac{4h + h^2}{h} = 4 + h` · r : « $h \ne 0$, on simplifie par $h$ ; quand $h \to 0$, la limite est $4\text{ m/s}$ »
- **Question** (Q, cachée jusqu'à la ligne 2) : « Et en un instant $t$ quelconque, que vaut la vitesse
  instantanée $d'(t)$ ? »
  1. ✓ `2t` · fb : « Oui : la dérivée de $t^2$ est $2t$, ce qui redonne bien $2 \times 2 = 4\text{ m/s}$ à $t = 2$ s. »
  2. ✗ `t²` · fb : « $t^2$ est la distance $d(t)$, pas sa dérivée. La vitesse est la dérivée $d'(t) = 2t$. » · indice : « Quelle est la dérivée de la fonction $t \mapsto t^2$ ? »
  3. ✗ `4` · fb : « $4$ m/s est la vitesse à l'instant $t = 2$ s seulement. La bille accélère : à l'instant $t$, sa dérivée dépend de $t$. » · indice : « La dérivée de $t^2$ est-elle une constante ou une fonction de $t$ ? »
- **Après** : `tex` `d'(2) = 4\text{ m/s},\quad d'(t) = 2t`. `fort` : « La vitesse instantanée est la
  dérivée de la position : le tableau montrait $4$, le calcul le démontre. »

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/derivabilite-etude-fonctions/items.yaml` (`I-`), bible A4 (`B-`), ajoutées (`+`),
`S-1` (signe perdu).

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| `I-lim` | limite du taux non comprise comme processus (0/0 lu 0 ou sans sens) | items `limite-non-comprise-comme-processus` | `bille-pari`, `fermat` ; gabarit 1 |
| `I-val` | confond valeur $f(a)$ et nombre dérivé $f'(a)$ | items `confond-valeur-et-nombre-derive` | `bille`, `tangente-eq`, `retour-bille` ; gabarit 1 |
| `I-prod` | $(uv)' = u'v'$ ou signe faux dans le produit | items `regle-produit-mal-appliquee` | `produit` ; gabarit 2 |
| `I-quot` | $(u/v)'$ au signe $+$ ou ordre inversé au numérateur | items `regle-quotient-mal-appliquee` | `quotient` ; gabarit 2 |
| `I-comp` | oublie le facteur intérieur $v'(x)$ dans $(u \circ v)'$ | items `regle-composee-mal-appliquee` | `composee-puiss`, `composee-racine`, `rappel`, `bac-2-inflexion`, `q1` ; gabarit 3 |
| `I-puis` | $(x^n)'$ mal appliqué (facteur $n$ omis ou exposant inchangé) | items `regle-puissance-terme-omis` | `sav-test`, `composee-puiss`, `rappel`, `q1` ; gabarits 2, 3 |
| `I-ext` | « $f'(a) = 0$ donc extremum » sans changement de signe | items `derivee-nulle-suffit-extremum` + bible A4 | `extremum-pari`, `optimisation`, `bac-2`, `q2` ; gabarits 4, 7 |
| `I-tri` | signe d'un trinôme inversé entre et hors des racines | items `trinome-signe-mal-lu` | `signe-monotonie` ; gabarit 4 |
| `I-infl` | confond $f''(a) = 0$ et changement de signe, ou $f'$ et $f''$ | items `criteres-inflexion-extremum-confondus` + bible A4 | `concavite`, `inflexion-piege`, `q2` ; gabarit 6 |
| `I-infd` | conclut à un point d'inflexion en une valeur hors du domaine | items `inflexion-ignore-domaine` | `inflexion-piege` (apres) ; gabarit 6 |
| `I-dom` | confond domaine de définition et domaine de dérivabilité | items `domaine-fraction-mal-identifie` + bible A4 | `domaine-deriv`, `oblique-calc` ; gabarits 1, 3 |
| `I-cont` | « continue en $a$ donc dérivable en $a$ » | items `continuite-implique-derivabilite` + bible A4 | `anguleux` ; gabarit 1 |
| `I-ob` | conclut asymptote oblique dès $\lim f(x)/x = a \ne 0$ sans second calcul | items `asymptote-oblique-conclue-sans-second-calcul` | `oblique-pari`, `q3` ; gabarit 7 |
| `I-br` | inverse direction asymptotique $(Ox)$ et $(Oy)$ | items `branche-immediate-oy-ox-mal-conclue` | `branche-axes` ; gabarit 7 |
| `I-fxs` | confond $\lim f(x)/x$ avec $\lim f(x)$ | items `limite-f-sur-x-confondue-avec-limite-de-f` | `branche-axes`, `q3` ; gabarit 7 |
| `B-reun` | « $f' > 0$ sur une réunion d'intervalles donc croissante sur la réunion » | bible A4 | `reunion` ; gabarit 4 |
| `+1` | oublie $-a$ dans l'équation de tangente ($y = f'(a)x + f(a)$) | ajoutée | `tangente-eq` ; gabarit 1 |
| `+2` | ignore la valeur absolue à gauche du point anguleux | ajoutée | `anguleux` ; gabarit 1 |
| `+3` | confond demi-tangente verticale et asymptote verticale ou horizontale | ajoutée | `verticale` ; gabarit 1 |
| `+4` | oublie le facteur $2$ dans $(\sqrt{u})' = u'/(2\sqrt{u})$ | ajoutée | `composee-racine` ; gabarit 3 |
| `+5` | applique le domaine de $\sqrt{x}$ à $\sqrt{x - a}$ sans décaler | ajoutée | `domaine-deriv` |
| `+6` | conclut décroissance sur une branche à partir d'une comparaison entre branches | ajoutée | `reunion` |
| `+7` | confond décroissance et signe négatif (ou extremum et zéro) | ajoutée | `signe-tableau` ; gabarit 4 |
| `+8` | inverse au-dessus / en dessous ou confond $f \le g$ et $f \le 0$ | ajoutée | `graphique-ineq`, `oblique-calc` ; gabarit 5 |
| `+9` | croit qu'un carré $12x^2$ est négatif pour $x < 0$ | ajoutée | `inflexion-piege` |
| `+10` | place le maximum au milieu ou à une borne sans dériver | ajoutée | `optimisation`, `fermat` ; gabarit 7 |
| `+11` | suppose qu'une courbe coupe une droite sans vérifier le signe de l'écart | ajoutée | `oblique-pari` |
| `+12` | croit la dérivée constante égale à sa valeur en un point | ajoutée | `retour-bille` |
| `+13` | applique la formule de dérivation sans revenir au taux au point de raccord | ajoutée | `bac` |
| `+14` | choisit la mauvaise branche au point de raccord | ajoutée | `bac` |
| `+15` | conclut à la dérivabilité en un point avec un seul côté | ajoutée | `bac-calc` |
| `S-1` | signe moins perdu devant un produit ou un carré | `rlc-libre.md` | `bac-2`, `bac-2-inflexion` ; gabarit 2 |

**Conceptions laissées à la leçon B (`/pilote/reciproque`)** : `rolle-taf-hypotheses-mal-identifiees`,
`intervalle-image-recopie-sans-calcul`, et les conceptions propres aux fiches A3 et A5.

---

## 7. Au bac (B6)

### 7.1 Exemple commenté : Bac SExp 2021, session normale (NS 22F), Problème, questions 8-b et 8-c

Source vérifiée : `docs/sujets/maths/fonction-logarithme.md` l. 102-105. Barèmes imprimés : `0,5` et `0,25`.
Citation verbatim :
« 8. On considère la fonction $h$ définie sur $\mathbb{R}$ par $h(x) = x^3 + 3x$ ; $x \le 0$ /
$h(x) = 2x\ln x - 2x$ ; $x > 0$. b) (0,5) Etudier la dérivabilité de la fonction $h$ à gauche au point $0$
puis interpréter géométriquement le résultat. c) (0,25) La fonction $h$ est-elle dérivable au point $0$ ?
justifier. »

Encadré « Admis ici » (séparé) : « La question 3-a du même sujet montre que $\lim_{x\to 0^+} (h(x) - h(0))/x = -\infty$ (la fonction $\ln$ est traitée dans sa propre leçon). »

Étapes : `bac` (premier geste), `bac-calc` (calcul de $h'_g(0) = 3$, choix de l'interprétation et de la
conclusion de 8-c).

### 7.2 Second exemple complété par l'élève : Bac SExp 2020, session normale (NS 22F), Problème, questions 4 et 5

Source vérifiée : `docs/sujets/maths/fonction-exponentielle.md` l. 88, 95-97. Barèmes imprimés : `0,5`,
`0,25`, `0,75`. Citation verbatim :
« On considère la fonction numérique $f$ définie sur $\mathbb{R}$ par
$f(x) = -x + \frac{5}{2} - \frac{1}{2}e^{x-2}(e^{x-2} - 4)$.
4. a) (0,5) Montrer que pour tout $x$ de $\mathbb{R}$, $f'(x) = -(e^{x-2} - 1)^2$.
b) (0,25) Dresser le tableau de variations de la fonction $f$.
5. (0,75) Calculer $f''(x)$ pour tout $x$ de $\mathbb{R}$ puis montrer que $A(2, 2)$ est un point
d'inflexion de $(C)$. »

Encadré « Admis ici » (séparé) : « La fonction exponentielle est vue dans sa propre leçon :
$(e^{x-2})' = e^{x-2}$, $(e^{2(x-2)})' = 2e^{2(x-2)}$, $e^{x-2} > 0$ sur $\mathbb{R}$ et $e^0 = 1$. »

Étapes : `bac-2` (variations sans extremum malgré $f'(2) = 0$) et `bac-2-inflexion` (calcul de $f''$ par
la composée et changement de signe en $2$).

---

## 8. Les exercices générés (`components/pilote/exercices/derivation.js`), sept gabarits

Format `exercices/modele.js` : réponse calculée, leurres construits en nombres (jamais par découpe de
chaîne) et filtrés par comparaison en valeur (`distincts`), chaque leurre porte `fb` et `erreur`.
Renvois du bilan : `q1` → gabarit 3 ; `q2` → gabarits 4 et 6 ; `q3` → gabarit 7.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges |
|---|---|---|---|---|---|
| 1 | `der-point-tangente` | H1 | polynôme $f(x) = ax^2 + bx + c$ en $x_0$, calcul de $f'(x_0)$ et équation de la tangente $T_{x_0}$ ; ou dérivabilité en un point anguleux $\|x - a\|$ / racine $\sqrt{x - a}$ | `sexp 1.2.5`, `1.2.22` ; `sm 1.3.1`, `1.3.16` | confond $f(x_0)$ et $f'(x_0)$ (`I-val`) ; oublie $-x_0$ (`+1`) ; continue $\Rightarrow$ dérivable (`I-cont`) ; asymptote au lieu de demi-tangente (`+3`) |
| 2 | `der-produit-quotient` | H1 | dérivée en un point ou expression d'un produit $(ax + b)(x^2 + c)$ ou d'un quotient $(ax + b)/(x - d)$ | `sexp 1.2.6` ; `sm 1.3.2` | $u'v'$ (`I-prod`) ; $u'v + uv'$ au quotient (`I-quot`) ; signe inversé (`I-quot`, `S-1`) |
| 3 | `der-composee` | H2 | dérivée de $(ax + b)^n$ ($n \in \{3, 4\}$) ou de $\sqrt{ax^2 + b}$ en un point $x_0$ (entier ou fraction simple) | `sexp 1.2.5`, `1.2.6` ; `sm 1.3.2` | oublie $u'$ (`I-comp`) ; exposant inchangé (`I-puis`) ; oublie le $2$ de $2\sqrt{u}$ (`+4`) |
| 4 | `der-variations-signe` | H2 | fonction cubique $f(x) = x^3 + px^2 + qx + r$ à racines entières de $f'$, ou trinôme avec minimum positif : sens de variation, extremum, signe de $f$ par le tableau | `sexp 1.2.7`, `1.2.8`, `1.2.13` ; `sm 1.3.3`, `1.3.4`, `1.3.6` | signe du trinôme inversé (`I-tri`) ; $f'(a) = 0$ sans changement de signe (`I-ext`) ; décroissance prise pour signe négatif (`+7`) ; réunion d'intervalles (`B-reun`) |
| 5 | `der-graphique` | H2 | figure SVG de deux courbes $(C_f)$ parabole et $(D)$ droite à intersections entières : signe de $f$ puis résolution graphique de $f(x) \le g(x)$ | `sexp 1.2.9`, `1.2.10` ; `sm 1.3.5` | sens de l'inégalité inversé (`+8`) ; $f(x) \le 0$ au lieu de $f(x) \le g(x)$ (`+8`) |
| 6 | `der-concavite-inflexion` | H2 | polynôme de degré 3 ou 4, ou rationnelle $a + b/(x - c)$ : dérivée seconde $f''$, intervalle de convexité, existence d'un point d'inflexion | `sexp 1.2.13`, `1.2.22` ; `sm 1.3.6`, `1.3.16` | convexe/concave inversés (`I-infl`) ; $f''(a) = 0$ sans changement de signe (`I-infl`) ; valeur hors domaine prise pour inflexion (`I-infd`) |
| 7 | `der-branches-optim` | H3 | (a) étude de branche infinie ($x + k\sqrt{x}$, $ax + b + c/(x - d)$, $\sqrt{x}$, $ax^2$) et position relative ; (b) optimisation d'une boîte ou d'un rectangle de périmètre donné | `sexp 1.2.12`, `1.2.22` ; `sm 1.3.16` | asymptote conclue sans second calcul (`I-ob`) ; $(Ox)/(Oy)$ inversés (`I-br`) ; $\lim f/x$ confondue avec $\lim f$ (`I-fxs`) ; maximum placé au milieu sans dériver (`+10`) |

---

## 9. Contrôles, histoire et « à vérifier »

### 9.1 Contrôles de calculs faits à la main (à recalculer par `derivation-outils.js`)

- `bille` : $d(t) = t^2$, $d(2) = 4$, $d(3) = 9$, $v_m = (9 - 4)/(3 - 2) = 5$ ; $(d(2+h)-d(2))/h = 4 + h$.
- `tangente-eq` : $f(x) = x^2 - 2x + 3$, $f(3) = 9 - 6 + 3 = 6$, $f'(x) = 2x - 2$, $f'(3) = 4$,
  $T_3 : y = 4(x - 3) + 6 = 4x - 6$. Leurres : $6(x - 3) + 4 = 6x - 14$, $4x + 6$.
- `produit` : $f(x) = (2x + 1)(x^2 - 3)$, $u(2) = 5, u'(2) = 2, v(2) = 1, v'(2) = 4$,
  $f'(2) = 2 \times 1 + 5 \times 4 = 22$. Leurres : $u'v' = 8$, $u'v - uv' = -18$.
- `quotient` : $f(x) = (x + 1)/(x - 2)$, $f'(x) = ((x - 2) - (x + 1))/(x - 2)^2 = -3/(x - 2)^2$.
  Leurres : $(2x - 1)/(x - 2)^2$, $3/(x - 2)^2$.
- `composee-puiss` : $g(x) = (3x - 1)^4$, $g'(x) = 12(3x - 1)^3$.
- `composee-racine` : $k(x) = \sqrt{x^2 + 3}$, $k'(x) = x/\sqrt{x^2 + 3}$, $k'(1) = 1/2$.
  Leurres : $1/(2\sqrt{4}) = 1/4$, $2/\sqrt{4} = 1$.
- `signe-monotonie` / `concavite` : $f(x) = x^3 - 3x$, $f'(x) = 3(x - 1)(x + 1)$, $f(-1) = 2$, $f(1) = -2$,
  $f''(x) = 6x$, point d'inflexion $(0 ; 0)$.
- `rappel` : $h(x) = (2x + 5)^3$, $h'(x) = 6(2x + 5)^2$.
- `signe-tableau` : $f(x) = x^2 - 4x + 5 = (x - 2)^2 + 1$, minimum $f(2) = 1 > 0$.
- `graphique-ineq` : $x^2 - 2x \le x \iff x(x - 3) \le 0 \iff x \in [0, 3]$ ; $x^2 - 2x \le 0 \iff x \in [0, 2]$.
- `optimisation` : $V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$, $V'(x) = 12(x - 2)(x - 6)$,
  $V(2) = 2 \times 8^2 = 128\text{ cm}^3$, $V(3) = 3 \times 6^2 = 108$, $V(6) = 0$.
- `bac` / `bac-calc` (2021 N Q8) : $h(0) = 0$, $(x^3 + 3x)/x = x^2 + 3 \to 3$.
- `bac-2` / `bac-2-inflexion` (2020 N Q4-Q5) : $f(x) = -x + 5/2 - \frac{1}{2}e^{2(x-2)} + 2e^{x-2}$,
  $f'(x) = -1 - e^{2(x-2)} + 2e^{x-2} = -(e^{x-2} - 1)^2 \le 0$, $f(2) = -2 + 5/2 + 3/2 = 2$,
  $f''(x) = -2e^{x-2}(e^{x-2} - 1)$, change de signe en $2$ ($+$ pour $x < 2$, $-$ pour $x > 2$).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `fermat` (pari, tag `1636`) | **Affiché** : vers 1636, Fermat trouve les maxima par son « adégalité » (comparer $f(x)$ et $f(x+e)$, diviser par $e$, puis annuler $e$), une génération avant le calcul différentiel. L'exemple numérique $a = 10$ est explicitement attribué à la leçon. | `docs/bible/01-maths.md` l. 286-287 | [S] (source primaire de Fermat non relue directement) |
| 2. aucune | Newton, Leibniz, Rolle (bible A4 l. 288-290) : Rolle revient à la leçon B ; Newton/Leibniz ne servent pas de pari propre ici (B8). | bible A4 | non utilisés |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Fermat (vers 1636)** : le fait est repris de la bible A4 ([V] dans la bible, mais mémoire latin de
   Fermat non relu ici) ; on n'affiche aucune citation entre guillemets et on attribue explicitement
   $a = 10$ à la leçon.
2. **Éléments de symétrie et périodicité** (`sexp 1.2.22`, `sm 1.3.16`) : absents des étapes dédiées ;
   à confirmer si une étape ou un gabarit est souhaité sur les fonctions paires/impaires ou périodiques.
3. **Découpage A4 vs A3+A5** : à confirmer que la leçon B (`/pilote/reciproque`) regroupe bien A3
   (toutes filières) et A5 (SM seulement).
4. **Les transcriptions des sujets 2020 N et 2021 N** : reprises sur leur statut « vérifié » dans
   `docs/sujets/maths/` sans relecture des scans.

---

## 10. Décisions à trancher (avec choix par défaut)

1. **Découpage en deux leçons** : Leçon A `/pilote/derivation` (fiche A4, 35 étapes, toutes filières) et
   Leçon B `/pilote/reciproque` (fiche A3 toutes filières + fiche A5 SM seulement), ajoutée à la file
   Antigravity. **Choix par défaut : retenu.**
2. **Scène `der`** : copie adaptée de `lim` avec sécante/tangente/demi-tangentes et zone colorée
   (aucun type nouveau). **Choix par défaut : retenu.**
3. **Énigme** : la bille sur la rampe $d(t) = t^2$ (situation modèle) ; histoire : Fermat (vers 1636) en
   partie 6. **Choix par défaut : retenu.**
4. **Exemples du bac** : SExp 2021 N Q8-b/c (commenté) et SExp 2020 N Q4-a/b et Q5 (complété par l'élève),
   chacun avec son encadré « Admis ici » séparé. **Choix par défaut : retenu.**
5. **Gabarits d'exercices** : 7 gabarits couvrant `sexp 1.2.5`-`1.2.10`, `1.2.12`, `1.2.13`, `1.2.22` et
   `sm 1.3.1`-`1.3.6`, `1.3.16`. **Choix par défaut : retenu.**
