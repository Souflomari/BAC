# Relecture à l’aveugle — `arithmetique-bezout`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-arithmetique-bezout`).
- Plan : [`docs/refonte/specs/arithmetique-bezout.md`](../../refonte/specs/arithmetique-bezout.md)
- Périmètre relu : `/pilote/arithmetique-bezout` (53 étapes, 37 questions + calculs saisis) et `/pilote/arithmetique-bezout/exercices` (8 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `arithmetique-bezout` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote arithmetique-bezout --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote arithmetique-bezout --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 37 questions / 53 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote arithmetique-bezout --base http://localhost:3012` : 53 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote arithmetique-bezout --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 1.
- `pilotes-captures.mjs` : 53/53 étapes à 1280×800 (272 images, 0 blocage, 0 erreur de page) et 53/53 à 390×844 (235 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 8/8 gabarits, 16 tirages à 390×844 (0 défaut mesuré) et 8 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans `arithmetique-bezout-outils.js`, `arithmetique-bezout-moteur.js` ou les 8 gabarits d’exercices (`ex01`–`ex08` inspectés à 390 px et 200 tirages hors ligne sans anomalie).

Vérifications refaites indépendamment :
- `savoir`, `reste-negatif`, `base`, `base-retour`, `base-calcul`, `base-produit`, `base-critere` : `43 = 8 × 5 + 3` (`3`) ; `−17 = 5 × (−4) + 3` (`3`) ; `43 = 1 × 25 + 3 × 5 + 3 = 133_(5)` ; `214_(5) = 59` ; `43 + 14 = 57 = 212_(5)` ; `1243_(5) ≡ 1 + 2 + 4 + 3 = 10 ≡ 2 [4]`.
- `euclide-pourquoi`, `remonter`, `remonter-long` : `84 = 30 × 2 + 24`, `30 = 24 × 1 + 6`, `6 = 3 × 30 − 1 × 84 = 90 − 84 = 6` ; `4 × 14 − 3 × 18 = 56 − 54 = 2`.
- `existe`, `resoudre`, `rappel` : `10 ∧ 21 = 1` (contrairement à `9` et `7`) ; `5 × 7 = 35 ≡ 1 [17]` ⇒ `5 × 7x ≡ 5 × 4 [17]` ; `11 × 10 = 110 = 6 × 18 + 2 ≡ 2 [18]`.
- `gauss-cas`, `copie-fausse` (`30-copie-fausse-avant.png` et bande) : `12 ∧ 35 = 1` ; la copie échoue bien à la ligne 3 (`6` ne divise pas `4` ne donne pas `6 ∧ 4 = 1`).
- `particuliere`, `avant-gauss`, `generale`, `parametre`, `copie-echoue`, `reciproque` : `84(−2) + 30(6) = −168 + 180 = 12` ; `84(x + 2) = 30(6 − y) ⇔ 14(x + 2) = 5(6 − y)` avec `14 ∧ 5 = 1`, donc `x = −2 + 5k`, `y = 6 − 14k` (`k ∈ ℤ`) ; `k = 1, j = 0` donne `14 × 3 + 5 × 6 = 72 ≠ 2`.
- `bac-geste` à `bac-solutions` (SM 2024 rattrapage, ex. 5) : `23 = 10 × 2 + 3`, `10 = 3 × 3 + 1`, `7 × 10 − 3 × 23 = 1`, donc `u = 7` ; `10(q + 7r) = 10q + 70r ≡ 10q + r = m [23]` ; `q + 7 = 23k` (`k ≥ 1`), `q = 23k − 7`, `x = 10q + 2 = 230k − 68 = 162 + 230t` (`t ∈ ℕ`) ; vérification `162 = 7 × 23 + 1 = 16 × 10 + 2` et `230 = 10 × 23`.
- `seul-soustraire` à `seul-solutions` (SM 2021 normale) : `47 × 11 − 43 × 12 = 517 − 516 = 1`, `47(x − 11) = 43(y − 12)`, `43 ∧ 47 = 1` ⇒ `S = {(11 + 43k, 12 + 47k) / k ∈ ℤ}`.
- `bac-redige` (SM 2012 normale, ex. 3 q. 1) : `143 ∧ 195 = 13`, `52 = 13 × 4`, `143(−1) − 195(−1) = 52`, `11(x + 1) = 15(y + 1)`, `S = {(−1 + 15k, −1 + 11k) / k ∈ ℤ}` (réciproque exacte pour tout `k ∈ ℤ`). Barème `0,5 + 0,75 = 1,25` (`5 × 0,25`).

Note : la conformité mot pour mot, les données et les barèmes des sujets `2012`, `2021` et `2024` avec les scans officiels n’ont pas été vérifiés ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger

**Aucun.**

## À discuter (3)

1. **Indice involontaire / tournure asymétrique sur `avant-gauss` (`web/src/components/pilote/arithmetique-bezout-moteur.js:267-272`, étape 37/53, `37-avant-gauss-avant.png`)** : le sous-titre `84 ∧ 30 = 6` affiche directement le diviseur `6` avant la question, et l’option juste (`J’utilise Gauss, après avoir tout divisé par 6`) n’a pas la même forme syntaxique que les deux leurres (`J’utilise Gauss, et 30 divise x + 2` / `J’utilise Gauss, et 84 divise 6 − y`). Un élève qui repère le `6` peut cocher la bonne réponse sans vérifier le PGCD ni la condition de Gauss. Si le `6` est assumé comme prérequis affiché, harmoniser les trois options ou masquer le sous-titre jusqu’à la révélation.
2. **Espace serrée avant `/` dans `bac-solutions` (`web/src/components/pilote/arithmetique-bezout-moteur.js:329-334`, étape 48/53, `48-bac-solutions-avant.png` à 390 px)** : les options s’affichent `{162 + 230t/ t ∈ ℤ}`, avec le `t` italique collé à la barre oblique, contrairement à `51-seul-solutions-avant.png` et à `bac-redige` ligne 5 (`\ /`).
3. **Coupure de la formule finale dans `bac-redige` à 390 px (`web/src/components/pilote/arithmetique-bezout-moteur.js:366`, étape 52/53, `52-bac-redige-fin.png`)** : `S = {(−1 + 15k, −1 + 11k) / k ∈ ℤ}.` se coupe en deux lignes entre `−1 +` et `11k)`. Par ailleurs, sur la capture statique `43-bac-u-fin.png` et `52-bac-redige-fin.png`, la dernière ligne est saisie en cours de fondu ; `48-bac-solutions-revelation-bande.png` confirme que l’enchaînement des lignes aboutit bien à opacité pleine en `1,5 s`.

## Ce que je n’ai pas pu vérifier

- Confrontation des énoncés et barèmes des sujets `2012`, `2021` et `2024` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 0
- À discuter : 3
