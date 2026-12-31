# Relecture à l’aveugle — `structures-groupes`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-structures-groupes`).
- Plan : [`docs/refonte/specs/structures-groupes.md`](../../refonte/specs/structures-groupes.md)
- Périmètre relu : `/pilote/structures-groupes` (48 étapes, 35 questions + calculs saisis) et `/pilote/structures-groupes/exercices` (8 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `structures-groupes` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote structures-groupes --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote structures-groupes --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 35 questions / 48 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote structures-groupes --base http://localhost:3012` : 48 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote structures-groupes --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 3.
- `pilotes-captures.mjs` : 48/48 étapes à 1280×800 (248 images, 0 blocage, 0 erreur de page) et 48/48 à 390×844 (213 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 8/8 gabarits, 16 tirages à 390×844 (0 défaut mesuré) et 8 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans `structures-groupes-outils.js`, `structures-groupes-moteur.js`, `structures-groupes-scenes-a.js`, `structures-groupes-scenes-b.js`, `structures-groupes-autrement.js` ou les 8 gabarits d’exercices (`ex01`–`ex08` inspectés à 390 px et 200 tirages hors ligne sans anomalie).

Vérifications refaites indépendamment :
- `moyenne`, `deux-cotes`, `symetrique-produit`, `rappel`, `deux-tables`, `bonne-table`, `renommer` : `(x + y)/2` commutative non associative ; `x ⊥ y = x + 2y` (`x ⊥ 0 = x` mais `0 ⊥ x = 2x`) ; `(a * b)′ = b′ * a′` ; neutre de `x + y + 5` égal à `−5` ; groupe du matelas (Klein, tous d’ordre ≤ 2) non isomorphe à `ℤ/4ℤ` (`24-deux-tables-revelation-bande.png`) ; `i² = −1` dans `{1, i, −1, −i}` ; `X = x − 3`.
- `bac-assoc` à `bac-transport` (SM 2024 rattrapage, `(x + iy) * (x′ + iy′) = (xy′ + y⁵x′) + iyy′`) :
  - Associativité (`34-bac-assoc-revelation-bande.png`) : partie réelle `xy′y″ + y⁵x′y″ + y⁵y′⁵x″` des deux côtés, partie imaginaire `yy′y″` des deux côtés.
  - Non-groupe sur `ℂ` : `1 * 2i = 2 = 1 * (1 + 2i)` ⇒ impossible de simplifier par `1`.
  - Neutre sur `E = {y ≠ 0}` : `i` ; symétrique : `y′ = 1/y` et `x/y + y⁵x′ = 0 ⇒ x′ = −x/y⁶` (vérifié des deux côtés, `bac-autre-cote`).
  - Non commutatif : `(1 + i) * (2i) = 2 + 2i ≠ 32 + 2i = (2i) * (1 + i)`.
- `seul-stable`, `seul-phi`, `seul-neutre` (SM 2020 normale, ex. 2) : `M(x, y) M(x′, y′) = M(x′ + xy′, yy′)`, condition `yy′ ≠ 0` ; pour `M(x) = [[1, x − 1], [0, x]]`, case `(1, 2)` de `M(x) M(y)` = `1 × (y − 1) + (x − 1) × y = xy − 1` (`44-seul-phi-revelation-bande.png`) ; neutre `φ(1) = [[1, 0], [0, 1]]` (`45-seul-neutre-fin.png`).
- `bac-redige` (SM 2024 normale, ex. 4 q. 5, `46-bac-redige-fin.png`) : `(a, b) T (c, d) = (ad + c, bd)` sur `ℝ × ℝ*`, neutre `(0, 1)`, symétrique `(−a/b, 1/b)`, critère en une ligne `((a − c)/d, b/d)` exact. Barème `0,5 + 0,5 = 1` (`4 × 0,25`).
- Exercices `ex01`–`ex08` : `ex01` (`(21 ; 4)` hors `ℤ*`, `ℚ*` interne), `ex02` (`x * y = x` associative non commutative), `ex03` (`e = −3`, symétrique de `−6` = `−9/2`), `ex04` (`ℝ*₋` non interne, `(ℤ, +)` groupe), `ex05` (`x − y = M(n − p, m − q)` dans `ℤ²`, `{−1 ; 1}` sous-groupe), `ex06` (`φ(0) = 6`, antécédent de `16` = `2`), `ex07` (`e = 4`, symétrique de `−4` = `4/3`), `ex08` (`3i * 1 = 81`, neutre `i`, partie réelle `−x/y⁵`, couple `1 + i` et `3i`). Tous exacts.

Note : la conformité mot pour mot, les données et les barèmes des sujets `2020` et `2024` avec les scans officiels n’ont pas été vérifiés ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger

**Aucun.**

## À discuter (4)

1. **Deux `?` rouges simultanés à l’ouverture de `seul-phi` (`web/src/components/pilote/structures-groupes-moteur.js:380-386`, `web/src/components/pilote/structures-groupes-scenes-b.js:28, 46`, `44-seul-phi-avant.png`)** : avant la réponse, un `?` rouge figure dans la case `(1, 2)` de la matrice résultat et un second `?` rouge apparaît en dessous sous `M(x) × M(y)` (pour réserver la place de la ligne de calcul `1 × (y − 1) + (x − 1) × y`). L’enchaînement dans `44-seul-phi-revelation-bande.png` résout proprement les deux à `0,3 s`, mais afficher un seul `?` (dans la matrice) avant réponse serait plus limpide.
2. **En-tête `Deux tables à quatre éléments` serré sous la barre de progression à 390 px (`24-deux-tables-avant.png`)** : la ligne du titre se place très près du trait rouge de progression en haut de l’écran mobile.
3. **Orpheline `d)` dans l’énoncé de `bac-redige` à 390 px (`46-bac-redige-fin.png`)** : `(d̄ étant le conjugué du nombre complexe / d)` coupe la lettre finale `d)` seule sur sa ligne.
4. **Coupure de `(n − p, m − q)` en milieu de parenthèse dans `ex05` à 390 px (`ex05-t1-enonce.png`)** : les options s’affichent `(n − / p, m − q) ∈ ℤ²`.

## Ce que je n’ai pas pu vérifier

- Confrontation des énoncés et barèmes des sujets `2020` et `2024` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 0
- À discuter : 4
