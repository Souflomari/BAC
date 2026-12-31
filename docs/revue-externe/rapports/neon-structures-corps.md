# Relecture à l’aveugle — `structures-corps`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-structures-corps`).
- Plan : [`docs/refonte/specs/structures-corps.md`](../../refonte/specs/structures-corps.md)
- Périmètre relu : `/pilote/structures-corps` (53 étapes, 38 questions + calculs saisis) et `/pilote/structures-corps/exercices` (9 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `structures-corps` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote structures-corps --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote structures-corps --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 38 questions / 53 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote structures-corps --base http://localhost:3012` : 53 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote structures-corps --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 2.
- `pilotes-captures.mjs` : 53/53 étapes à 1280×800 (274 images, 0 blocage, 0 erreur de page) et 53/53 à 390×844 (236 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 9/9 gabarits, 18 tirages à 390×844 (0 défaut mesuré) et 9 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans `structures-corps-outils.js`, `structures-corps-moteur.js`, `structures-corps-scenes-a.js`, `structures-corps-scenes-b.js`, `structures-corps-autrement.js` ou les 9 gabarits d’exercices (`ex01`–`ex09` inspectés à 390 px et 200 tirages hors ligne sans anomalie).

Vérifications refaites indépendamment :
- `anneau`, `diviseur-zero`, `sans-inverse`, `corps`, `corps-modulo`, `integre`, `retour-carre`, `prouver-corps` : `ℤ[√2]` anneau ; `ℤ/7ℤ` corps (7 premier) ; `ℤ/15ℤ` et `ℤ/9ℤ` non intègres ; `6` diviseur de zéro mod 12 ; `a⁻¹(ab) = 0 ⇒ b = 0`.
- `rappel`, `produit`, `corps-ou-non`, `bon-signe`, `phi-deux`, `transport-corps` : modulo `14`, `9 ∧ 14 = 1` (contrairement à `7` et `8`) ; avec `K² = I`, `(I + K)(I − K) = O` (`30-corps-ou-non-revelation-bande.png`) ; avec `K² = −I`, pas de diviseur de zéro ; `φ(x) = 1 − x` vérifie `φ(x) ⊗ φ(y) = 1 − xy = φ(xy)` et `φ(φ(x)) = x`.
- `bac-sous-groupe` à `bac-corps` (SM 2022 normale, `K² = 3I`) : `|(ac + 3bd)² − 3(ad + bc)²| = |(a² − 3b²)(c² − 3d²)|` ; `φ(X) = 0` et `b ≠ 0 ⇒ √3 = |a|/|b|`, impossible (`42-bac-nul-revelation-bande.png`, `M(2, 1)` donne `2² = 4` et `3 × 1² = 3`) ; `φ(M(2, 0)) = 4 ≠ 1`, donc non inversible dans `E`.
- `seul-inverse` à `seul-corps` (SM 2025 normale) : `M(x) M(y) = M(x + y − 2xy)`, `1 − 2(x + y − 2xy) = (1 − 2x)(1 − 2y) ≠ 0` pour `x, y ≠ 1/2` ; `φ(x) = (1 − x)/2` donne `φ(x) T φ(y) = M((1 − x)/2 + (1 − y)/2 − 1/2) = φ(x + y)` et `φ(1 − 2t) = M(t)` (`48-seul-phi-revelation-bande.png`).
- `bac-redige` (SM 2017 normale, ex. 1 q. 4, `50-bac-redige-fin.png`) : `M(a, b) × A × M(c, d) = M(ac − bd, ad + bc)` ; distributivité des deux côtés ; `(E, +)` et `(E*, T)` groupes commutatifs ⇒ `(E, +, T)` corps commutatif. Barème `0,5 + 0,5 = 1` (`4 × 0,25`).
- Exercices `ex01`–`ex09` : `ex01` (`19 × 11 ≡ 1 [26]`, `12 × 13 ≡ 0 [26]`, `ℤ/37ℤ` corps), `ex02` (`4ℤ` sans unité, `{a + b√3 / (a, b) ∈ ℚ²}` corps), `ex03` (`x² ≡ 0 [12]` : `2` solutions, `2 × 6 ≡ 0`), `ex04` (`2x + 4y = 0`, `(0, 1) + (2, 0) = (2, 1)`), `ex05` (`(2, 3)` et `(−6, −9)` ni libre ni génératrice), `ex06` (`α = 3, β = 1`), `ex07` (`t = −4`, `α = −16, β = 16`, anneau intègre non corps), `ex08` (zéro `5`, unité `4`, inverse de `7` = `11/2`), `ex09` (`M(x + y + 2xy)`, `a = −1/2`, `y = −3/5`, `M((x + 3) + (y + 3) − 3)`). Tous exacts.

Note : la conformité mot pour mot, les données et les barèmes des sujets `2017`, `2022` et `2025` avec les scans officiels n’ont pas été vérifiés ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger

**Aucun.**

## À discuter (3)

1. **Points du réseau `ℤ²` très proches des étiquettes `−4, −2, 2, 4` sur l’axe `b` (`bac-nul`, `42-bac-nul-avant.png` à 1280 px et 390 px)** : les points d’abscisse `−1` et `0` sur l’axe vertical affleurent ou chevauchent légèrement les signes `−` et les chiffres des graduations `b`. Décaler les étiquettes ou ajouter un léger fond opaque améliorerait la lisibilité.
2. **Pause de rappel « Modulo 14, avec × » affichée sous le titre de partie `05 — L’espace vectoriel` (`rappel`, `25-rappel-avant.png` à 1280 px et 390 px)** : la question réactive utilement la partie précédente (`Corps`), mais son rattachement visuel à l’en-tête `05 — L’espace vectoriel` peut surprendre brièvement.
3. **Orthographe « Maitriser » sans accent circonflexe dans l’en-tête de programme des exercices (`ex01`, `ex03`, `ex07`, `ex09` à 390 px)** : issu du catalogue commun, à harmoniser seulement si l’énoncé du cadre officiel n’est pas reproduit tel quel.

## Ce que je n’ai pas pu vérifier

- Confrontation des énoncés et barèmes des sujets `2017`, `2022` et `2025` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 0
- À discuter : 3
