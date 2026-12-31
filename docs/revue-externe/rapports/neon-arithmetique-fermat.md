# Relecture à l’aveugle — `arithmetique-fermat`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-arithmetique-fermat`).
- Plan : [`docs/refonte/specs/arithmetique-fermat.md`](../../refonte/specs/arithmetique-fermat.md)
- Périmètre relu : `/pilote/arithmetique-fermat` (46 étapes, 31 questions + calculs saisis) et `/pilote/arithmetique-fermat/exercices` (9 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `arithmetique-fermat` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote arithmetique-fermat --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote arithmetique-fermat --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 31 questions / 46 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote arithmetique-fermat --base http://localhost:3012` : 46 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote arithmetique-fermat --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 3.
- `pilotes-captures.mjs` : 46/46 étapes à 1280×800 (235 images, 0 blocage, 0 erreur de page) et 46/46 à 390×844 (204 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 9/9 gabarits, 18 tirages à 390×844 (0 défaut mesuré) et 9 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans `arithmetique-fermat-outils.js`, `arithmetique-fermat-moteur.js` ou les 9 gabarits d’exercices (`ex01`–`ex09` inspectés à 390 px et 200 tirages hors ligne sans anomalie).

Vérifications refaites indépendamment :
- `diviseur`, `ppcm`, `deux-diviseurs`, `premier-produit`, `carre` : `504 = 2³ × 3² × 7`, `36 = 2² × 3²` divise `504` (`48` et `54` non) ; `6 | N` et `10 | N` ⇒ `ppcm(6, 10) = 30 | N` (`14-deux-diviseurs-avant.png`).
- `produit`, `fermat` (`20-fermat-revelation-bande.png`) : `3⁶ × 6! ≡ 6! [7]` et `7 ∤ 6!` ⇒ `3⁶ ≡ 1 [7]` ; contre-exemples exacts : `26 ≡ 0 [13]`, `9 = 3 × 3` et `5⁸ ≡ 7 [9]` (`5² = 25 ≡ 7`, `5⁴ ≡ 4`, `5⁸ ≡ 16 ≡ 7 [9]`).
- `rappel`, `racine-un`, `litteral` (`30-litteral-avant.png`), `deux-exposants`, `fondre` : `3³⁴ = (3¹⁰)³ × 3⁴ ≡ 81 ≡ 4 [11]` ; `(x²)^{(p−1)/2} = x^{p−1}` ; `x⁷ ≡ 1` et `x¹⁰ ≡ 1` ⇒ `x²¹ ≡ 1` (`x ≡ 1 [11]`) ; `x ≡ 17 [5]` et `[7]` ⇒ `35 | x − 17`.
- `bac-geste` à `bac-conclure` (SM 2020 normale, `(D) : 7x³ − 13y = 5`) : `13 | x ⇒ 13 | 5` impossible ; `x¹² ≡ 1 [13]` ; `7x³ ≡ 5 [13] ⇒ 14x³ ≡ 10 ⇒ x³ ≡ 10 ≡ −3 [13]` ; `(x³)⁴ = x¹² ≡ (−3)⁴ = 81 = 6 × 13 + 3 ≡ 3 [13]` ; `13 ∤ 3 − 1`, aucune solution.
- `seul-premiers` à `seul-fin` (SM 2021 normale, `x⁴¹ ≡ 4 [43]`, `x⁴⁷ ≡ 10 [47]`) : `x⁴² = x × x⁴¹ ≡ 4x [43]` et `4 × 11 = 44 ≡ 1 [43]` ⇒ `x ≡ 11 [43]` ; `11⁴² ≡ 1 ≡ 44 [43] ⇒ 11⁴¹ ≡ 4 [43]` ; `x⁴⁷ ≡ x [47] ⇒ x ≡ 10 [47]` ; `527 = 43 × 12 + 11 = 47 × 11 + 10`, `43 × 47 = 2021`.
- `bac-redige` (SM 2017 normale, ex. 3 q. 1, `45-bac-redige-fin.png`) : `p` premier `≥ 5`, `p < 2017`, `px + y^{p−1} = 2017` ⇒ `p ∤ y` (sinon `p | 2017`, premier), Fermat `y^{p−1} ≡ 1 [p]`, donc `2017 ≡ 1 [p]`, `p | 2016 = 2⁵ × 3² × 7`, donc `p = 7`. Barème `0,5 + 0,75 + 0,5 = 1,75`.
- Exercices `ex01` (`181` premier, dernier essai `13`, `107` premier contre `187 = 11 × 17` et `77 = 7 × 11`), `ex02` (`264 = 2³ × 3 × 11`, `ppcm(A, B) = 2³ × 3³ × 7 × 11`), `ex04` (`16⁶ ≡ 1 [7]`, `52 = 4 × 13`, `32⁷ ≡ 4 [7]`), `ex05` (`x₀ = 34`, période `65`, `ppcm(8, 10) = 40`), `ex06` (`x⁸ ≡ 13 [17]`, `13² ≡ 16 [17]`), `ex07` (`y² ≡ 36 [19]` ⇒ `y = 13` ; `y² ≡ 12 [13]` ⇒ `y = 5`), `ex08` (`x = 94` vérifie `94 ≡ 2 [23]` et `94 ≡ 6 [11]`), `ex09` (`n = 91 = 7 × 13 = 5 × 18 + 1`) : tous exacts.

Note : la conformité mot pour mot, les données et les barèmes des sujets `2017`, `2020` et `2021` avec les scans officiels n’ont pas été vérifiés ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger

**Aucun.**

## À discuter (2)

1. **Espacement serré entre variable italique et deux-points dans les scènes `lignes` / `copie` (`web/src/components/pilote/arithmetique-fermat-moteur.js:185, 235, 334`)** : sur `20-fermat-revelation-bande.png` (`p premier, et p ne divise pas a:`), `30-litteral-avant.png` (`p ne divise pas x:`) et `45-bac-redige-fin.png` (`Si p divise y:`), le `:` semble collé à la lettre italique alors que la source contient une espace avant `:`. L’espace est correcte dans le panneau de droite (`45-bac-redige-fin.png`).
2. **Orthographe « Bezout » sans accent dans l’en-tête de programme des exercices (`ex01`–`ex09` à 390 px)** : le texte affiché sous le titre (`Au programme : ... les théorèmes de Gauss, de Bezout et de Fermat`) écrit `Bezout` sans accent aigu (issu du catalogue commun, à harmoniser seulement si le cadre officiel n’est pas reproduit mot pour mot).

## Ce que je n’ai pas pu vérifier

- Confrontation des énoncés et barèmes des sujets `2017`, `2020` et `2021` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 0
- À discuter : 2
