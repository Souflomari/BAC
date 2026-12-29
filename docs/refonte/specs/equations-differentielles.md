# Spec v3 : équations différentielles (`maths/equations-differentielles`)

> Plan d'auteur pour la leçon pilote `/pilote/equations-differentielles` (dossier de contenu
> `content/maths/equations-differentielles/`, fichiers `equations-differentielles-*.js`). File
> Antigravity, lot 6, ligne 5 « `equations-differentielles` ». Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> [`09-regles-du-mouvement.md`](../09-regles-du-mouvement.md), `.claude/skills/lecon-pilote/SKILL.md`.
> Modèle de forme : [`limites-continuite.md`](limites-continuite.md), [`derivation.md`](derivation.md).
> Fiche bible : A8 (`docs/bible/01-maths.md`, l. 447-498). Leçon minée, non portée :
> `content/maths/equations-differentielles/` (`lesson.md`, `items.yaml` : vingt-quatre `misconceptions`).
> Sujet vérifié : `docs/sujets/maths/equations-differentielles.md` (SExp 2022 N, Exercice 4, Q2-a/b).
>
> **Le chapitre tient en une seule leçon (35 étapes)** : 1er ordre ($y' = ay$, $y' = ay + b$, condition
> initiale, pont physique RC), 2nd ordre ($y'' + \omega^2 y = 0$, équation caractéristique
> $y'' + ay' + by = 0$ pour $\Delta > 0$, $\Delta = 0$, $\Delta < 0$), changement de fonction (`sm 1.3.20`,
> marqué programme SM), retour à l'énigme, bac et bilan.
>
> **Format allégé** : 35 étapes, 33 questions (5 paris de prédiction, 28 questions à bonne réponse),
> 1 manipulation (`champ-curseur`, champ des pentes), 6 gabarits d'exercices. **Aucune scène d'un type
> nouveau** : `ed` est une copie adaptée de `lim` / `der` enrichie d'un champ de petits segments de pente
> et d'une famille de courbes ; `savoir`, `quiz`, `end` se copient. **Tout nombre est recalculé par le
> code** (`equations-differentielles-outils.js`).

---

## 0. La leçon livrée

- **Route** : `/pilote/equations-differentielles` et `/pilote/equations-differentielles/exercices`.
- **Fichiers** : `web/src/components/pilote/equations-differentielles-{outils,scenes-a,scenes-c,moteur}.js`,
  `web/src/components/pilote/EquationsDifferentiellesPilote.tsx`,
  `web/src/app/pilote/equations-differentielles/{page.tsx,equations-differentielles.css,exercices/page.tsx}`,
  `web/src/components/pilote/exercices/equations-differentielles.js`,
  `web/scripts/apprentissage-gen/spec-equations-differentielles.mjs`,
  `web/src/lib/apprentissage-catalogue/equations-differentielles.ts`.
- **Chiffres** : 35 étapes (10 parties), 33 questions (5 paris de prédiction, 28 questions à bonne réponse),
  1 manipulation (`champ-curseur`, champ des pentes de $y' = -0{,}5y + 2$), rappel à l'étape 15/35 (43 %),
  6 gabarits d'exercices (400 tirages chacun, 0 défaut), 19 conceptions `ed.*` dans le graphe transversal.
- **Écarts mineurs au plan** :
  - `bac-calc` demande le système $(B = 1,\ A + B = 2)$ issu de la dérivation de $(Ax + B)e^x$ plutôt que la
    valeur finale de $h(x)$, afin que l'énoncé de `bac` (qui affiche $h(x) = (x+1)e^x$ d'après le sujet réel
    2022 N) ne donne pas la réponse à l'étape suivante.
  - `palier-pari` masque le champ des pentes avant le pari et le révèle avec le palier et les courbes après
    réponse, pour ne pas éliminer visuellement $k = 12$ et $k = -4$ par la fenêtre $[0 ; 10]$.
- **Contrôles locaux (Windows)** : `tsc --noEmit` (0 erreur), `token-gate.mjs` ✓, `contrast-gate.mjs` ✓,
  vérificateur local équivalent (fuites F1–F7 = 0, règles A1–A9 = 0, exercices 6 × 400 tirages = 0, lookbehind = 0),
  parcours complet en navigateur réel (Edge headless sous `next dev`, 35/35 étapes à `1280×800` clair et
  `390×844` sombre, exercices à `390×844` : 0 erreur console/KaTeX, 0 formule large, 0 fuite écran, 0 texte
  SVG < 11 px, 0 débordement horizontal) et inspection visuelle des captures et révélations animées.
- **Non lancés sous Windows** (scripts POSIX/Unix dans le dépôt, non modifiés conformément à `AGENTS.md`) :
  `next build`, `scripts/verif-commit.sh`, `pilotes-parcours.mjs`, `pilotes-regles.mjs`, `pilotes-exercices.mjs`,
  `pilotes-fuites.mjs`, `pilotes-fuites-ecran.mjs`, `syntaxe-vieux-moteurs.mjs`, `liens-fichiers.mjs`,
  `typo-francaise.mjs`, `test-apprentissage.mjs`.

---

## 1. Périmètre

### 1.1 Prérequis et liens

**Prérequis** (bible A8) : dérivée de $e^{ax}$, équation du second degré dans $\mathbb{R}$ et dans
$\mathbb{C}$ (`/pilote/complexes`), dérivées de $\cos(\omega x)$ et $\sin(\omega x)$. Le test d'entrée
(`sav-test`) vérifie $(e^{3x})'$ et rappelle les quatre formules utiles.

**Liens avec la physique.** `y' = ay` (radioactivité, décharge RC), `y' = ay + b` (charge RC,
établissement RL), `y'' + \omega^2 y = 0` (circuit LC idéal, pendule), `y'' + ay' + by = 0` ($\Delta < 0$,
circuit RLC amorti). L'étape `physique-rc` fait explicitement le pont sans re-dériver la loi des mailles.

**Le fil : « une équation différentielle donne la pente en chaque point ; la condition initiale choisit
une courbe dans la famille ».**

### 1.2 Capacités officielles (cadre 2025, mot pour mot)

| Id | Libellé (cadre 2025) | Étapes |
|---|---|---|
| `sexp 1.2.23` | « Résoudre l'équation différentielle de type y' = ay + b , où a ∈ ℝ et b ∈ ℝ » | `eq-def` à `physique-rc`, `rappel`, `retour-cafe`, `q1` ; gabarits 1, 2, 5 |
| `sm 1.3.18` | « Résoudre l'équation différentielle y' = ay + b. » | mêmes étapes et gabarits |
| `sexp 1.2.24` | « Résoudre l'équation différentielle de type y'' + ay' + by = 0, où a ∈ ℝ et b ∈ ℝ » | `osc-pari` à `delta-neg-ci`, `bac` à `bac-2-ci`, `q2`, `q3` ; gabarits 3, 4 |
| `sm 1.3.19` | « Résoudre l'équation différentielle y'' + ay' + by = 0. » | mêmes étapes et gabarits |
| `sm 1.3.20` | « Résoudre des équations différentielles dont la résolution se ramène à l'une des équations différentielles y' = ay + b ou y'' + ay' + by = 0. » | `sm-ramener`, `sm-changement` ; gabarit 6 (SM) |

### 1.3 Hors de cette leçon

- Équations différentielles non linéaires, à variables séparables générales, variation de la constante ou
  Wronskien : hors des deux cadres 2025.
- Démonstration de l'exhaustivité des solutions du 2nd ordre : admise (hors programme).

### 1.4 Filières

| | PC, SVT | SM-A, SM-B |
|---|---|---|
| Parties 0 à 5, 7 à 9 | toutes (`1.2.23`, `1.2.24` : **y″ + ay′ + by = 0 est bien au cadre SExp**) | toutes (`1.3.18`, `1.3.19`) |
| Partie 6 (`sm-ramener`, `sm-changement`) | notée « Programme SM (utile pour tous) » | obligatoire (`1.3.20`) |
| Calcul | calculatrice non programmable | sans calculatrice : **tous les calculs sont exacts et mentaux** (les décimales du café sont lues sur la scène) |

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Une tasse de café est posée à $90\ °\text{C}$ dans une pièce à $20\ °\text{C}$
(situation modèle, annoncée sur la scène).

1. **`cafe`** (Q) : entre $0$ et $5$ min, la température chute de $90$ à $62{,}5\ °\text{C}$, soit $5{,}5\ °\text{C/min}$ ;
   entre $5$ et $10$ min, elle passe de $62{,}5$ à $45{,}8\ °\text{C}$ — le rythme n'est pas constant.
2. **`cafe-pari`** (P) : modèle A (chute linéaire constante jusqu'à $20\ °\text{C}$ puis arrêt net) vs
   modèle B (ralentit vers $20\ °\text{C}$ sans l'atteindre) vs modèle C (descend vers $0\ °\text{C}$).
3. **`champ-curseur`** (M, `ctl: 'y0'`) : champ des pentes de $y' = -0{,}5y + 2$ ; le curseur choisit le
   départ $y_0 \in \{0 ; 2 ; 4 ; 6 ; 8\}$ et trace la courbe qui suit les flèches vers le palier $y = 4$.
4. **`newton`** (P, histoire B8, tag `1701`, bible A8 `[V]`) : en 1701, Newton publie sa loi du
   refroidissement : qu'est-ce qui gouverne la vitesse de refroidissement $T'(t)$ ?

**Le retour (`retour-cafe`, partie 7).** $T'(t) = -0{,}1(T(t) - 20) = -0{,}1T(t) + 2$ et $T(0) = 90$
donnent $T(t) = 70e^{-0{,}1t} + 20$, qui retrouve les relevés ($T(5) \approx 62{,}5$, $T(10) \approx 45{,}8$,
$T(20) \approx 29{,}5\ °\text{C}$).

---

## 3. La chaîne des idées et les scènes

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme et le champ | Énigme | 4 |
| 2 | L'équation y′ = ay | y′ = ay | 4 |
| 3 | Le palier : y′ = ay + b | y′ = ay + b | 5 |
| 4 | Rappel et oscillateur | Oscillateur | 4 |
| 5 | L'équation caractéristique | 2ⁿᵈ ordre | 6 |
| 6 | Se ramener au cours (SM) | Ramener | 2 |
| 7 | Retour à l'énigme | Retour | 1 |
| 8 | Au bac | Au bac | 4 |
| 9 | Bilan | Bilan | 4 |

**35 étapes.** **Le rappel est la 15ᵉ étape sur 35 (43 %, règle A8).** A7 : seule `fin` n'a pas d'action.

### 3.2 Les scènes

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `derivation-scenes-a.js` | **copiée** | test `(e^{3x})′ = ?` et 3 lignes de rappel (exp, trigonométrie, discriminant) |
| `ed` | `derivation-scenes-a.js` (`der`) | **adaptée** | même repère gradué, courbes, asymptote/palier, points, plus : champ des pentes (`field`) et courbe issue de $y_0$ (`y0`, `fam`) |
| `quiz` | `derivation-scenes-c.js` | **copiée** | entrée 0 = Newton 1701 ; entrées 1 à 3 = trois copies fautives du bilan |
| `end` | `derivation-scenes-c.js` | **copiée** | six lignes récapitulatives |

---

## 4. Les étapes, question par question (avant / après)

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V | « Ce qu'il faut savoir » / « dérivées utiles » ; `(e^{3x})′ = ?` ; trois lignes cachées. | `3e^{3x}`, puis les 3 lignes : `(e^{ax})′ = a e^{ax}` ; `(cos ωx)′ = −ω sin ωx`, `(sin ωx)′ = ω cos ωx` ; discriminant `Δ = b² − 4ac` (dans `ℝ` et `ℂ`). | ✓ `3e^{3x}` · ✗ `e^{3x}` (`+1`) · ✗ `3xe^{3x}` (`+1`) |

### Partie 1 · L'énigme et le champ (scènes `ed` et `quiz`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `cafe` · Q · jeu `cafe` | « La tasse de café » / « situation modèle » ; axes $t$ (min) et $T$ (°C), **axe $T$ sans graduation**, courbe cachée. Texte : à $t = 0$, $90\ °\text{C}$ ; à $t = 5$ min, $62{,}5\ °\text{C}$. Vitesse moyenne de baisse sur $[0, 5]$ ? | axe $T$ gradué (0 à 100), points $(0 ; 90)$ et $(5 ; 62{,}5)$ ; note : entre $5$ et $10$ min, la baisse tombe à $3{,}3\ °\text{C/min}$. | ✓ `5,5 °C/min` · ✗ `12,5 °C/min` (`I-mod`) · ✗ `27,5 °C/min` (`I-mod`) |
| 3 `cafe-pari` · P · jeu `cafe` | les deux points $(0 ; 90)$ et $(5 ; 62{,}5)$, **courbe cachée**, droite $T = 20$ cachée. Texte : pièce à $20\ °\text{C}$. | courbe exponentielle tracée + points à $10$ et $20$ min + droite $T = 20$ en tirets. | « ralentit vers 20 °C sans l'atteindre » · « baisse au même rythme jusqu'à 20 °C » (`I-lin`) · « descend sans arrêt jusqu'à 0 °C » (`I-ecart`) |
| 4 `champ-curseur` · M (`ctl:'y0'`) · jeu `champ` | champ des pentes de $y' = -0{,}5y + 2$ ; curseur $y_0 \in \{0 ; 2 ; 4 ; 6 ; 8\}$ ; la courbe suit les pentes vers $y = 4$. `need` : $y_0 = 8$ atteint ou « Montre-moi ». | palier $y = 4$ où les pentes sont horizontales. | (manipulation) |
| 5 `newton` · P (histoire, B8) · tag `1701` · `quiz` | tag `1701 : Newton et le refroidissement` ; en grand `T′(t) = ?` ; lignes cachées. Texte : en 1701, Newton publie sa loi du refroidissement pour un corps chaud dans une pièce à $T_a$. | 3 lignes : `T′(t) = −k(T(t) − T_a)`, `plus l'écart est grand, plus ça refroidit vite`, `si T = T_a, alors T′ = 0`. | « proportionnelle à l'écart T − T_a » · « proportionnelle à la température T seule » (`I-ecart`) · « constante, indépendante de T » (`I-lin`) |

### Partie 2 · L'équation $y' = ay$ (scène `ed`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `eq-def` · Q · jeu `ay` | « Une inconnue fonction » / « $y' = 2y$ sur $\mathbb{R}$ » ; **courbes cachées**. Texte : dans $y' = 2y$, on cherche les fonctions dérivables telles que $y'(x) = 2y(x)$ pour tout $x$. | famille de courbes $Ce^{2x}$ ($C = -1, 0, 1, 2$). | ✓ « une famille infinie de fonctions sur ℝ » · ✗ « un seul nombre réel solution de l'équation » (`I-nb`) · ✗ « une seule fonction, l'exponentielle e^{2x} » (`I-uniq`) |
| 7 `famille-ay` · Q · jeu `ay3` | « Solutions de $y' = ay$ » / « $y' = 3y$ sur $\mathbb{R}$ » ; **courbes cachées**. Texte : toute fonction $y(x) = Ce^{ax}$ vérifie $y'(x) = aCe^{ax} = ay(x)$. Ensemble des solutions de $y' = 3y$ ? | famille $Ce^{3x}$. | ✓ `y(x) = Ce^{3x} (C ∈ ℝ)` · ✗ `y(x) = Ce^{−3x} (C ∈ ℝ)` (`I-sgn`) · ✗ `y(x) = 3x + C (C ∈ ℝ)` (`I-prim`) |
| 8 `unicite` · D puis Q · jeu `ay3` | `deriv` (2 lignes) : on pose $z(x) = y(x)e^{-ax}$, on dérive $z'(x) = e^{-ax}(y'(x) - ay(x)) = 0$. | `apres` : $z$ est constante égale à $C$, donc $y(x) = Ce^{ax}$ : ce sont TOUTES les solutions. | « Que déduit-on de z′(x) = 0 sur ℝ ? » ✓ « z est constante, donc y(x) = Ce^{ax} » · ✗ « z est nulle, donc y(x) = 0 seulement » (`I-uniq`) · ✗ « y est constante, donc y(x) = C » (`I-prim`) |
| 9 `signe-a` · Q · jeu `aym` | « Le signe de $a$ » / « $y' = -2y$ sur $\mathbb{R}$ » ; **courbes cachées**. Texte : pour $y(x) = Ce^{-2x}$ avec $C \ne 0$, que devient $y(x)$ quand $x \to +\infty$ ? | famille décroissante vers $0$. | ✓ « tend vers 0 sans l'atteindre » · ✗ « tend vers +∞ ou −∞ selon C » (`I-sa`) · ✗ « reste constante égale à −2 » (`I-sa`) |

### Partie 3 · Le palier : $y' = ay + b$ (scène `ed`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `palier-pari` · P · jeu `ayb` | **entièrement rédigée au §5.1** | | |
| 11 `forme-ayb` · Q · jeu `ayb2` | « Solutions de $y' = ay + b$ » / « $y' = 2y - 6$ » ; **courbes cachées**. Texte : $y(x) = Ce^{ax} - b/a$ ($a \ne 0$). Solutions de $y' = 2y - 6$ ? | famille autour du palier $y = 3$. | ✓ `Ce^{2x} + 3` · ✗ `Ce^{2x} − 6` (`I-pb`) · ✗ `Ce^{2x} − 3` (`I-ps`) |
| 12 `ci-zero` · Q · jeu `ayb` | « Condition initiale en 0 » / « $y' = -3y + 12$ et $y(0) = 5$ » ; palier $y = 4$ et point $(0 ; 5)$, **courbe cachée**. Texte : $y(x) = Ce^{-3x} + 4$. Valeur de $C$ ? | courbe unique $e^{-3x} + 4$. | ✓ `C = 1` · ✗ `C = 5` (`I-ci0`) · ✗ `C = 9` (`S-1`) |
| 13 `ci-x0` · Q · jeu `cix0` | « Condition initiale en $x_0$ » / « $y' = 3y$ et $y(2) = 5$ » ; point $(2 ; 5)$, **courbe cachée**. Texte : $y(x) = Ce^{3x}$. Expression de $y(x)$ ? | courbe $5e^{3(x-2)}$. | ✓ `5e^{3(x − 2)}` · ✗ `5e^{3x − 2}` (`I-cix`) · ✗ `5e^{3x}` (`I-ci0`) |
| 14 `physique-rc` · Q · jeu `rc` | « En physique : dipôle RC » / « $RC_0 u_C' + u_C = E$ » ; **courbe cachée**. Texte : on divise par $RC_0$ pour obtenir $u_C' = a u_C + b$. Que vaut le palier $-b/a$ ? | courbe de charge $E(1 - e^{-t/\tau})$ tendant vers $E$. | ✓ `E` · ✗ `E / (RC₀)` (`I-pb`) · ✗ `−E` (`I-ps`) |

### Partie 4 · Rappel et oscillateur (scène `ed`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 15 `rappel` · V (pause, A8) · jeu `ayb` | pause mi-parcours ; champ sans courbe. Question : solution de $y' = -2y + 10$ vérifiant $y(0) = 8$ ? | `apres.tex` : palier $5$, $C = 3$, $y(x) = 3e^{-2x} + 5$. | ✓ `3e^{−2x} + 5` · ✗ `8e^{−2x} + 5` (`I-ci0`) · ✗ `−2e^{−2x} + 10` (`I-pb`) |
| 16 `osc-pari` · P · jeu `osc` | « Dérivée seconde » / « $y'' = -4y$ » ; point $(0 ; 2)$ à tangente horizontale, **courbe cachée**. Texte : quand $y > 0$, la dérivée seconde $y'' = -4y$ est négative (courbe concave, rabattue vers l'axe) ; quand $y < 0$, $y'' > 0$. | courbe $2\cos(2x)$ qui oscille périodiquement. | « oscille de part et d'autre de 0 » · « tend vers 0 sans jamais le franchir » (`I-sgn2`) · « grandit vers +∞ sans s'arrêter » (`I-sgn2`) |
| 17 `osc-omega` · Q · jeu `osc9` | « L'oscillateur » / « $y'' + 9y = 0$ » ; **courbe cachée**. Texte : les solutions de $y'' + \omega^2 y = 0$ ($\omega > 0$) sont $A\cos(\omega x) + B\sin(\omega x)$. Solutions de $y'' + 9y = 0$ ? | courbes $A\cos 3x + B\sin 3x$, période $2\pi/3$. | ✓ `A cos(3x) + B sin(3x)` · ✗ `A cos(9x) + B sin(9x)` (`I-om`) · ✗ `Ae^{3x} + Be^{−3x}` (`I-sgn2`) |
| 18 `osc-ci` · Q · jeu `osc16` | « Deux conditions initiales » / « $y'' + 16y = 0$, $y(0) = 3$, $y'(0) = 8$ » ; **courbe cachée**. Texte : ici $\omega = 4$, $y(x) = A\cos 4x + B\sin 4x$. Que valent $A$ et $B$ ? | courbe $3\cos 4x + 2\sin 4x$. | ✓ `A = 3 et B = 2` · ✗ `A = 3 et B = 8` (`I-omB`) · ✗ `A = 8 et B = 3` (`I-AB`) |

### Partie 5 · L'équation caractéristique (scène `ed`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `carac-eq` · Q · jeu `dpos` | « Équation caractéristique » / « $y'' - 3y' + 2y = 0$ » ; **courbe cachée**. Texte : on cherche $y(x) = e^{rx}$ : $y' = re^{rx}$, $y'' = r^2e^{rx}$. Comme $e^{rx} \ne 0$, quelle équation porte sur $r$ ? | `apres` : équation caractéristique $r^2 - 3r + 2 = 0$, racines $1$ et $2$. | ✓ `r² − 3r + 2 = 0` · ✗ `r² + 3r + 2 = 0` (`S-1`) · ✗ `2r − 3 = 0` (`B-car`) |
| 20 `delta-pos` · Q · jeu `dpos` | « Cas Δ > 0 » / « $y'' - 3y' + 2y = 0$, $y(0) = 1$, $y'(0) = 0$ » ; **courbe cachée**. Texte : racines $1$ et $2$, donc $y(x) = Ae^x + Be^{2x}$. Avec $y(0) = 1$ et $y'(0) = 0$, que valent $A$ et $B$ ? | courbe $2e^x - e^{2x}$. | ✓ `A = 2 et B = −1` · ✗ `A = 1 et B = 0` (`+2`) · ✗ `A = −1 et B = 2` (`I-AB`) |
| 21 `delta-nul-pari` · P · jeu `dnul` | **entièrement rédigée au §5.2** | | |
| 22 `delta-nul-ci` · Q · jeu `dnul` | « Cas Δ = 0 » / « $y'' + 6y' + 9y = 0$, $y(0) = 1$, $y'(0) = -1$ » ; **courbe cachée**. Texte : $r_0 = -3$, $y(x) = (Ax + B)e^{-3x}$. Comme $y(0) = B = 1$ et $y'(0) = A - 3B$, que vaut $A$ ? | courbe $(2x + 1)e^{-3x}$. | ✓ `A = 2` · ✗ `A = −1` (`I-dbl`) · ✗ `A = −4` (`S-1`) |
| 23 `delta-neg` · Q · jeu `dneg` | « Cas Δ < 0 » / « $y'' + 4y' + 13y = 0$ » ; **courbe cachée**. Texte : $\Delta = -36$, racines complexes $-2 \pm 3i$ ($\alpha = -2$, $\beta = 3$). Forme des solutions réelles ? | courbe amortie $e^{-2x}(2\cos 3x + \sin 3x)$ et enveloppes $\pm e^{-2x}$. | ✓ `e^{−2x}(A cos 3x + B sin 3x)` · ✗ `A cos 3x + B sin 3x` (`I-alp`) · ✗ `e^{3x}(A cos 2x + B sin 2x)` (`+3`) |
| 24 `delta-neg-ci` · Q · jeu `dneg` | « Constantes avec amortissement » / « $y(0) = 2$, $y'(0) = -1$ » ; **courbe cachée**. Texte : $y(x) = e^{-2x}(A\cos 3x + B\sin 3x)$ donne $A = 2$ et $y'(0) = -2A + 3B$. Que vaut $B$ ? | courbe tracée, tangente de pente $-1$ en $(0 ; 2)$. | ✓ `B = 1` · ✗ `B = −1/3` (`I-omB`) · ✗ `B = −5/3` (`S-1`) |

### Partie 6 · Se ramener au cours — SM (`sm 1.3.20`, scène `ed`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `sm-ramener` · Q · jeu `sm1` | « Programme SM (utile pour tous) » / « $y' - 2y = 4x$ » ; **courbe cachée**. Texte : on pose $z(x) = y(x) + 2x + 1$. Alors $z' - 2z = (y' + 2) - 2(y + 2x + 1) = y' - 2y - 4x = 0$. Quelles sont les solutions $y$ ? | courbe $e^{2x} - 2x - 1$. | ✓ `Ce^{2x} − 2x − 1` · ✗ `Ce^{2x} + 2x + 1` (`S-1`) · ✗ `Ce^{−2x} − 2x − 1` (`I-sgn`) |
| 26 `sm-changement` · Q · jeu `sm2` | « Second membre constant (SM) » / « $y'' - 3y' + 2y = 4$ » ; **courbe cachée**. Texte : on cherche une constante $k$ solution ($2k = 4$, soit $k = 2$), puis $z = y - 2$ vérifie $z'' - 3z' + 2z = 0$. Solutions de l'équation ? | courbe autour du palier $2$. | ✓ `Ae^x + Be^{2x} + 2` · ✗ `Ae^x + Be^{2x} + 4` (`I-pb`) · ✗ `Ae^x + Be^{2x} − 2` (`I-ps`) |

### Partie 7 · Retour à l'énigme (scène `ed`, jeu `cafe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 27 `retour-cafe` · D puis Q | **entièrement rédigée au §5.3** | | |

### Partie 8 · Au bac (B6, scène `ed`, jeux `bac22`, `bac2`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `bac` · Q · jeu `bac22` | « Bac 2022, session normale » / « Exercice 4, questions 2-a et 2-b » ; **courbe cachée** ; énoncé verbatim (§7.1). | `apres` : $(r - 1)^2 = 0$, racine double $r_0 = 1$. | « Premier geste pour 2 a) ? » ✓ « écrire l'équation caractéristique r² − 2r + 1 = 0 » · ✗ « intégrer deux fois de suite pour trouver y(x) » (`I-prim`) · ✗ « remplacer directement x par 0 dans (E) » (`+4`) |
| 29 `bac-calc` · D puis Q · jeu `bac22` | `deriv` (2 lignes) : $r_0 = 1$ (racine double) $\implies y(x) = (Ax + B)e^x$ ; puis $y(0) = B = 1$ et $y'(x) = (Ax + A + B)e^x$. | courbe $(x + 1)e^x$ et tangente de pente $2$ en $(0 ; 1)$ ; barème imprimé 0,5 + 0,5 pt cité. | « Avec h(0) = 1 et h′(0) = 2, que trouve-t-on ? » ✓ `B = 1 et A = 1, donc h(x) = (x + 1)e^x` · ✗ `B = 1 et A = 2, donc h(x) = (2x + 1)e^x` (`I-dbl`) · ✗ `B = 2 et A = 1, donc h(x) = (x + 2)e^x` (`I-AB`) |
| 30 `bac-2` · Q · jeu `bac2` | « Exercice type bac (barème indicatif) » / « $(E') : y'' - 4y' + 13y = 0$ » ; **courbe cachée**. Énoncé : 1) (0,5 indicatif) Résoudre $(E')$. 2) (0,5 indicatif) Trouver $g$ telle que $g(0) = 1$ et $g'(0) = 5$. | `apres` : $\Delta = -36$, $r = 2 \pm 3i$. | « Solutions générales de (E′) ? » ✓ `e^{2x}(A cos 3x + B sin 3x)` · ✗ `e^{−2x}(A cos 3x + B sin 3x)` (`S-1`) · ✗ `A cos 3x + B sin 3x` (`I-alp`) |
| 31 `bac-2-ci` · Q · jeu `bac2` | même écran, $g(x) = e^{2x}(A\cos 3x + B\sin 3x)$ affiché. Question : avec $g(0) = 1$ et $g'(0) = 5$, que valent $A$ et $B$ ? | courbe $e^{2x}(\cos 3x + \sin 3x)$ ; contrôle $g(0) = 1$, $g'(0) = 5$. | ✓ `A = 1 et B = 1` · ✗ `A = 1 et B = 5/3` (`I-omB`) · ✗ `A = 1 et B = 7/3` (`S-1`) |

### Partie 9 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 32 `q1` · V · `quiz` | `Copie 1 sur 3` : `y′ = −3y + 12, donc y(x) = Ce^{−3x} + 12`. | 2 lignes : `palier = −b/a = 4`, `y(x) = Ce^{−3x} + 4`. | ✓ « le palier est −b/a = 4 : la solution est Ce^{−3x} + 4 » · ✗ « aucune erreur : le terme constant reste +12 » (`I-pb`) · ✗ « le palier est −4 : la solution est Ce^{−3x} − 4 » (`I-ps`) |
| 33 `q2` · V · `quiz` | `Copie 2 sur 3` : `y″ + 4y′ + 4y = 0 (r₀ = −2), donc y(x) = Ce^{−2x}`. | 2 lignes : `ordre 2 = deux constantes`, `y(x) = (Ax + B)e^{−2x}`. | ✓ « racine double : il faut (Ax + B)e^{−2x} » · ✗ « aucune erreur : une seule racine donne Ce^{−2x} » (`I-dbl`) · ✗ « racines ±2 : il faut Ae^{2x} + Be^{−2x} » (`S-1`) |
| 34 `q3` · V · `quiz` | `Copie 3 sur 3` : `r = −1 ± 2i, donc y(x) = A cos 2x + B sin 2x`. | 2 lignes : `partie réelle α = −1 oubliée`, `y(x) = e^{−x}(A cos 2x + B sin 2x)`. | ✓ « le facteur e^{−x} manque : e^{−x}(A cos 2x + B sin 2x) » · ✗ « aucune erreur : seule la partie imaginaire compte » (`I-alp`) · ✗ « il faut garder e^{(−1+2i)x} pour les solutions réelles » (`B-cplx`) |
| 35 `fin` · `end` | 6 lignes récapitulatives + renvois piège par piège vers les 6 gabarits. | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `palier-pari` · pari de prédiction, le piège $b$ vs $-b/a$ (étape 10)

- **Partie** : Le palier : $y' = ay + b$. **Scène** `ed`, `set: Z('ayb', { field: 1, cb: 0, asy: 0 })`.
  Titre « Chercher une solution constante », sous-titre « $y' = -3y + 12$ ». Champ des pentes tracé,
  **droite palier et courbes cachées**.
- **Texte** : « Une fonction constante $y(x) = k$ a une dérivée nulle : $y'(x) = 0$. »
- **Question** (`BET`) : « Pour $y' = -3y + 12$, quelle constante $k$ est solution ? »
  1. « $k = 4$ » · fb : « Oui : $0 = -3k + 12$ donne $k = 4$. Sur la figure, c'est la ligne où les flèches sont horizontales. »
  2. « $k = 12$ » · fb : « Si $y(x) = 12$, alors $y' = 0$ mais $-3(12) + 12 = -24 \ne 0$. Le palier vaut $-b/a = 4$, pas $b = 12$. »
  3. « $k = -4$ » · fb : « Attention au signe moins de $-b/a$ : $-12/(-3) = +4$. Avec $k = -4$, $-3(-4) + 12 = 24 \ne 0$. »
- **Révélation** : droite $y = 4$ en tirets, puis famille de courbes $Ce^{-3x} + 4$ convergeant vers $4$.
- **Après** (`fort`) : « Pour $y' = ay + b$ ($a \ne 0$), le palier est $-b/a$, jamais $b$ seul. »

### 5.2 `delta-nul-pari` · pari de prédiction, racine double (étape 21)

- **Partie** : L'équation caractéristique. **Scène** `ed`, `set: Z('dnul', { pt: 1, cb: 0 })`.
  Titre « Une seule racine : Δ = 0 », sous-titre « $y'' + 6y' + 9y = 0$, $y(0) = 1$, $y'(0) = -1$ ».
  Point $(0 ; 1)$ et amorce de pente $-1$, **courbes cachées**.
- **Texte** : « L'équation caractéristique $r^2 + 6r + 9 = (r + 3)^2 = 0$ n'a qu'une racine double : $r_0 = -3$. »
- **Question** (`BET`) : « La famille $y(x) = Ce^{-3x}$ peut-elle vérifier à la fois $y(0) = 1$ et $y'(0) = -1$ ? »
  (Reformulé sans oui/non !) → « Avec la famille $y(x) = Ce^{-3x}$, que se passe-t-il pour $y(0) = 1$ et $y'(0) = -1$ ? »
  1. « impossible : $C = 1$ impose $y'(0) = -3 \ne -1$ » · fb : « Exact : une équation du 2ⁿᵈ ordre réclame deux constantes. En multipliant par $x$, $xe^{-3x}$ est une seconde solution, d'où $(Ax + B)e^{-3x}$. »
  2. « possible : il suffit de choisir $C = 1$ » · fb : « Avec $C = 1$, $y(x) = e^{-3x}$ donne bien $y(0) = 1$, mais $y'(0) = -3$, pas $-1$. Il manque une deuxième constante. »
  3. « possible : on prend $Ae^{-3x} + Be^{-3x}$ » · fb : « $Ae^{-3x} + Be^{-3x} = (A + B)e^{-3x}$ ne fait toujours qu'une seule constante. C'est le facteur $x$ qui en apporte une seconde. »
- **Révélation** : courbe $e^{-3x}$ (en tirets, mauvaise pente $-3$) puis courbe $(2x + 1)e^{-3x}$ (en trait plein, bonne pente $-1$).
- **Après** (`tex`) : `y(x) = (Ax + B)e^{r_0 x}`.

### 5.3 `retour-cafe` · dérivation et fermeture de l'énigme (étape 27)

- **Partie** : Retour à l'énigme. **Scène** `ed`, `set: Z('cafe', { cb: 1, asy: 1, pt: 1 })`.
- **Texte** : rappel personnalisé du pari `cafe-pari`, puis « Résolvons la loi de Newton $T'(t) = -0{,}1(T(t) - 20)$ avec $T(0) = 90\ °\text{C}$. »
- **`deriv`** (2 lignes) :
  1. `T'(t) = -0{,}1\,T(t) + 2` · r : « forme $y' = ay + b$ avec $a = -0{,}1$ et $b = 2$ »
  2. `T(t) = C e^{-0{,}1 t} + 20` · r : « le palier vaut $-b/a = -2/(-0{,}1) = 20\ °\text{C}$ »
- **Question** (Q) : « Avec $T(0) = 90\ °\text{C}$, quelle est l'expression exacte de $T(t)$ ? »
  1. ✓ `70e^{−0,1t} + 20` · fb : « Oui : $C + 20 = 90$ donne $C = 70$. À $t = 5$, $70e^{-0,5} + 20 \approx 62{,}5\ °\text{C}$ : tous les relevés sont retrouvés. »
  2. ✗ `90e^{−0,1t} + 20` · fb : « Avec $C = 90$, $T(0)$ vaudrait $90 + 20 = 110\ °\text{C}$. On résout $C + 20 = 90$. » · indice : « Que vaut C + 20 quand T(0) = 90 ? »
  3. ✗ `70e^{0,1t} + 20` · fb : « Avec $+0{,}1t$, le café chaufferait sans fin. Ici $a = -0{,}1 < 0$. » · indice : « Quel est le signe du coefficient a dans T′ = −0,1T + 2 ? »
- **Après** (`fort`) : « La loi différentielle + la condition initiale déterminent toute l'évolution. »

---

## 6. Conceptions erronées → étapes (B5)

Toutes les conceptions de la bible A8 et d'`items.yaml` sont affrontées :

| # | Conception | Source | Étapes / gabarits |
|---|---|---|---|
| `I-uniq` | croit qu'une ED a une solution unique (oublie $C$) | bible A8 + items `solution-fonction-unique` | `eq-def`, `unicite` ; gabarit 1 |
| `I-nb` | croit l'inconnue numérique et non fonctionnelle | items `ed-inconnue-nombre` | `eq-def` ; gabarit 1 |
| `I-sgn` | inverse le signe de $a$ dans l'exposant $Ce^{-ax}$ | items `signe-exposant` | `famille-ay`, `sm-ramener`, `retour-cafe` ; gabarit 1 |
| `I-prim` | traite l'ED comme une simple primitive | items `ed-comme-primitive` | `famille-ay`, `unicite`, `bac` ; gabarit 1 |
| `I-sa` | inverse croissance / décroissance selon le signe de $a$ | items `signe-a-comportement` | `signe-a` ; gabarit 1 |
| `I-pb` | recopie $b$ comme palier au lieu de $-b/a$ | items `palier-recopie-b` | `palier-pari`, `forme-ayb`, `physique-rc`, `rappel`, `sm-changement`, `q1` ; gabarit 2 |
| `I-ps` | signe faux sur le palier ($+b/a$ au lieu de $-b/a$) | items `palier-signe` | `palier-pari`, `forme-ayb`, `physique-rc`, `sm-changement`, `q1` ; gabarit 2 |
| `I-ci0` | pose $C = y(0)$ en oubliant le palier | items `condition-initiale-sans-decalage` | `ci-zero`, `ci-x0`, `rappel`, `retour-cafe` ; gabarit 2 |
| `I-cix` | écrit $e^{ax - x_0}$ au lieu de $e^{a(x - x_0)}$ | items `condition-initiale-exposant-sans-a` | `ci-x0` ; gabarit 2 |
| `I-lin` | modèle de décroissance linéaire constante | items `modele-taux-constant` | `cafe-pari`, `newton` |
| `I-ecart` | oublie l'écart à la température ambiante | items `modele-sans-ecart` | `cafe-pari`, `newton` |
| `I-om` | écrit $\cos(\omega^2 x)$ au lieu de $\cos(\omega x)$ | items `omega-vs-omega2` | `osc-omega` ; gabarit 3 |
| `I-sgn2` | confond $y'' + \omega^2 y = 0$ et $y'' - \omega^2 y = 0$ | items `signe-second-membre-second-ordre` | `osc-pari`, `osc-omega` ; gabarit 3 |
| `I-omB` | pose $B = y'(0)$ sans diviser par $\omega$ (ou oublie $\alpha A$) | items `oscillateur-B-sans-omega` | `osc-ci`, `delta-neg-ci`, `bac-2-ci` ; gabarits 3, 4 |
| `I-AB` | échange les rôles de $A$ et $B$ | items `oscillateur-A-B-roles` | `osc-ci`, `delta-pos`, `bac-calc` ; gabarit 3 |
| `B-car` | confond équation caractéristique et équation différentielle | bible A8 | `carac-eq` ; gabarit 4 |
| `I-dbl` | racine double : oublie le facteur $x$ ou lit $A = y'(0)$ | items `racine-double-sans-x` | `delta-nul-pari`, `delta-nul-ci`, `bac-calc`, `q2` ; gabarit 4 |
| `I-alp` | racines complexes $\alpha \pm i\beta$ : oublie $e^{\alpha x}$ | items `complexe-alpha-perdu` | `delta-neg`, `bac-2`, `q3` ; gabarit 4 |
| `B-cplx` | laisse $e^{(\alpha + i\beta)x}$ pour des solutions réelles | bible A8 | `q3` ; gabarit 4 |

---

## 7. Au bac (B6)

### 7.1 Exemple commenté : Bac SExp 2022, session normale (NS 22F), Exercice 4, questions 2-a et 2-b

Source vérifiée : `docs/sujets/maths/equations-differentielles.md` l. 11-28. Barèmes imprimés : `0,5` + `0,5`.
Verbatim : « On considère la fonction $h$ définie sur $\mathbb{R}$ par $h(x) = (x+1)e^x$.
2. a) (0,5) Résoudre l'équation différentielle $(E) : y'' - 2y' + y = 0$.
b) (0,5) Montrer que la fonction $h$ est la solution de $(E)$ qui vérifie les conditions $h(0) = 1$ et $h'(0) = 2$. »

### 7.2 Second exemple (variation type bac, barème indicatif)

Aucun autre sujet vérifié sur ce chapitre dans `docs/sujets/maths/equations-differentielles.md` ; on
propose une variation dans le cas $\Delta < 0$ avec amortissement, marquée **barème indicatif** (règle B6) :
$(E') : y'' - 4y' + 13y = 0$, $g(0) = 1$, $g'(0) = 5 \implies g(x) = e^{2x}(\cos 3x + \sin 3x)$.

---

## 8. Les exercices générés (`components/pilote/exercices/equations-differentielles.js`), six gabarits

| # | id | Niveau | Tirage, réponse | Capacités |
|---|---|---|---|---|
| 1 | `ed-ordre1-homogene` | H1 | $y' = ay$ ($a \in \{\pm 2, \pm 3, \pm 4\}$) : forme générale, ou condition initiale $y(x_0) = y_0$ avec $x_0 \in \{1, 2, 3\}$ (la condition en $0$ se travaille à `ci-zero` et au gabarit 2) | `sexp 1.2.23`, `sm 1.3.18` |
| 2 | `ed-ordre1-palier` | H1 | $y' = ay + b$ avec $-b/a$ entier, condition initiale $y(0) = y_0$ : palier puis constante $C$ | `sexp 1.2.23`, `sm 1.3.18` |
| 3 | `ed-oscillateur` | H2 | $y'' + \omega^2 y = 0$ ($\omega \in \{2, 3, 4, 5\}$), $y(0) = A$, $y'(0) = \omega B$ : solution générale puis $A$ et $B$ | `sexp 1.2.24`, `sm 1.3.19` |
| 4 | `ed-ordre2-carac` | H2 | $y'' + ay' + by = 0$ dans les trois cas ($\Delta > 0$ racines entières distinctes, $\Delta = 0$ racine double, $\Delta < 0$ racines $\alpha \pm i\beta$ entières) : forme générale seulement (les conditions initiales en $0$ se travaillent au gabarit 3 et dans la leçon) | `sexp 1.2.24`, `sm 1.3.19` |
| 5 | `ed-physique-modele` | H2 | équation issue de RC/RL ou refroidissement ($k y' + y = E$, $y(0) = y_0$) : palier et constante $C$ | `sexp 1.2.23`, `sm 1.3.18` |
| 6 | `ed-sm-changement` | H3 | (SM) se ramener à $y' = ay + b$ ou $y'' + ay' + by = 0$ par changement de fonction constant ($y'' - 3y' + 2y = 2k$) ou affine ($y' - ay = cx$, $z = y + px + q$) | `sm 1.3.20` |

---

## 9. Contrôles, histoire et « à vérifier »

### 9.1 Contrôles de calculs (recalculés dans `equations-differentielles-outils.js`)

- `cafe` : $T(t) = 70e^{-0,1t} + 20$ ; $T(0) = 90$, $T(5) \approx 62{,}46$, $T(10) \approx 45{,}75$, $T(20) \approx 29{,}47$ ; chute moyenne $[0, 5] = (90 - 62{,}5)/5 = 5{,}5\ °\text{C/min}$.
- `palier-pari` / `ci-zero` : $y' = -3y + 12$, palier $4$, $y(0) = 5 \implies C = 1$.
- `forme-ayb` : $y' = 2y - 6$, palier $3$.
- `ci-x0` : $y' = 3y$, $y(2) = 5 \implies y(x) = 5e^{3(x - 2)}$.
- `rappel` : $y' = -2y + 10$, palier $5$, $y(0) = 8 \implies C = 3$.
- `osc-ci` : $y'' + 16y = 0$, $\omega = 4$, $y(0) = 3, y'(0) = 8 \implies A = 3, B = 2$.
- `delta-pos` : $y'' - 3y' + 2y = 0$, $r_1 = 1, r_2 = 2$, $A + B = 1, A + 2B = 0 \implies A = 2, B = -1$.
- `delta-nul-ci` : $y'' + 6y' + 9y = 0$, $r_0 = -3$, $B = 1, A - 3B = -1 \implies A = 2$.
- `delta-neg-ci` : $y'' + 4y' + 13y = 0$, $r = -2 \pm 3i$, $A = 2, -2A + 3B = -1 \implies B = 1$.
- `sm-ramener` : $y' - 2y = 4x$, $z = y + 2x + 1 \implies y(x) = Ce^{2x} - 2x - 1$.
- `sm-changement` : $y'' - 3y' + 2y = 4$, $y_p = 2 \implies y(x) = Ae^x + Be^{2x} + 2$.
- `bac` (2022 N) : $y'' - 2y' + y = 0$, $r_0 = 1$, $h(0) = 1, h'(0) = 2 \implies h(x) = (x + 1)e^x$.
- `bac-2` : $y'' - 4y' + 13y = 0$, $r = 2 \pm 3i$, $g(0) = 1, g'(0) = 5 \implies A = 1, 2(1) + 3B = 5 \implies B = 1$.

### 9.2 Histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `newton` (pari, tag `1701`) | En 1701, Newton publie anonymement sa loi du refroidissement : la vitesse de refroidissement est proportionnelle à l'écart à la température ambiante. | `docs/bible/01-maths.md` l. 487 | [S] (article latin de 1701 non relu directement) |

### 9.3 À vérifier (B9)

1. **Newton 1701** : repris de la bible A8 (`[V]` dans la bible, article original non relu ici) ; aucune citation directe affichée.
2. **Second exemple du bac** (`bac-2`) : variation construite à barème indicatif faute d'un second sujet transcrit vérifié dans `docs/sujets/maths/equations-differentielles.md`.
3. **Partie 6 (`sm 1.3.20`)** : laissée accessible à tous avec mention « Programme SM (utile pour tous) » (pas de masquage obligatoire en SExp).

---

## 10. Décisions à trancher (avec choix par défaut)

1. **Une seule leçon (35 étapes)** couvrant SExp (`1.2.23`, `1.2.24`) et SM (`1.3.18`–`1.3.20`). **Choix par défaut : retenu.**
2. **Scène `ed`** : copie adaptée de `lim` / `der` avec champ de pentes et famille de courbes. **Choix par défaut : retenu.**
3. **Second exemple du bac** : variation $\Delta < 0$ à barème indicatif en complément du sujet vérifié 2022 N ($\Delta = 0$). **Choix par défaut : retenu.**
