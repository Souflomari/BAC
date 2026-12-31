# Relecture à l’aveugle : `plans-spheres`

- Leçon : `/pilote/plans-spheres` et `/pilote/plans-spheres/exercices` (`web/src/components/pilote/plans-spheres-*.js`, `web/src/components/pilote/exercices/plans-spheres.js`)
- Plan : [`docs/refonte/specs/geometrie-plans-spheres.md`](../../refonte/specs/geometrie-plans-spheres.md)
- Base : commit `43d5095`
- Mode : lecture seule, à l’aveugle (aucun rapport antérieur ouvert)

## Synthèse

**Aucune erreur de mathématiques ni mauvaise clé détectée** sur les 41 étapes de la leçon (y compris les calculs de `plans-spheres-outils.js` et les textes de `plans-spheres-autrement.js`) ni sur les 7 gabarits d’exercices testés sur 300 tirages chacun. Deux points sont à corriger (une fuite visuelle par élimination sur `developpee` et une animation inversée au début de la révélation de `vide`) ; les autres remarques relèvent de la typographie et de la finition visuelle.

## Contrôles exécutés

- `pilotes-fuites.mjs --pilote plans-spheres --detail` : 0 signalement (plafond 0).
- `pilotes-fuites-ecran.mjs --pilote plans-spheres --detail --base http://localhost:3012` : 0 signalement E1/E2 (plafond 0), 33 questions lues sur 41 étapes.
- `pilotes-mouvement.mjs --pilote plans-spheres --base http://localhost:3012` : 41 étapes, 1 défaut (`chargement` : avertissement d’hydratation React sous `next dev`).
- `pilotes-exercices-ruses.mjs --pilote plans-spheres --detail` : 0 signalement R2–R5 (plafond 0) ; info R1 × 1 (`ex1 orthogonaux`, q a, 78 %, graine 1).
- Captures inspectées : 1280 × 800 (`--mauvaise`, 41/41 étapes, 221 images, 0 blocage, 0 erreur page), 390 × 844 (41/41 étapes, 188 images, 0 blocage, 0 erreur page), exercices 390 × 844 (14 tirages, 0 défaut mesuré) et 1280 × 800 (7 tirages, 0 défaut mesuré).
- Vérification des calculs hors navigateur : toutes les assertions de `plans-spheres-outils.js` (SAV, ORANGE, SC, PLAN, PC, DC, DE, DEUX, RAP, SPH, DEV, VIDE, N24, N18, R18, R24, R23, `place()`) passent ; 300 tirages par gabarit dans `exercices/plans-spheres.js` sans réponse dupliquée ni valeur non finie ni erreur de formule.

## Bloquant

Aucun.

## À corriger

1. **`developpee`** (`web/src/components/pilote/plans-spheres-moteur.js:51`, `:268-274`) — Avant de répondre à « Quel est le centre de la sphère ? », la scène affiche `x² − 4x = (x − 2)² − 4` (et l’étape précédente `carre`, ligne 264, vient d’afficher `(x − 2)²`), ce qui donne la première coordonnée `2` et élimine à elle seule les deux leurres `(−2 ; 1 ; −3)` et `(−4 ; 2 ; −6)`. — *Correction :* masquer la ligne `x² − 4x = (x − 2)² − 4` avant la réponse et/ou inclure au moins un leurre commençant par `2` (par exemple `(2 ; 1 ; −3)`).
2. **`vide`** (`web/src/components/pilote/plans-spheres-moteur.js:285`) — La révélation passe `ra` de `-0.1` à `1` en 900 ms tout en allumant `lr2: 1`, si bien que la bande d’animation montre brièvement « à droite : un nombre négatif » à `0,3 s`, puis fait grossir la sphère jusqu’à « à droite : 4 » avant de la rétrécir vers 0 et le négatif. — *Correction :* poser `ra: 1` sans transition (`d: 0`) avant d’afficher `lr2: 1`, afin de montrer uniquement la décroissance de 4 vers le négatif.

## À discuter

1. **`droite`, `fin` (flèche SVG)** (`web/src/components/pilote/plans-spheres-outils.js:125`) — La fonction `longues()` décale la flèche de `AM⃗` vers la gauche dans les textes SVG : elle recouvre `A` et à peine le bord gauche de `M` (visible sur `droite` et `fin`). — *Correction :* ajuster `dx` et `textLength` de la flèche dans `longues()`.
2. **`scalaire`** (`web/src/components/pilote/plans-spheres-moteur.js:44`, `web/src/components/pilote/plans-spheres-scenes-b.js:122`) — Avant la réponse, le tableau affiche le libellé rouge « produits » face à trois cases vides (`show(t, j === 0 ? 1 : vis(r))`). — *Correction :* masquer aussi le libellé de la ligne tant que `rv` vaut 0 (ou ajouter `tout: 1` sur la ligne).
3. **`angle-droit`** (`web/src/components/pilote/plans-spheres-scenes-b.js:56-58`) — Sur la bande de révélation, lorsque `M` passe par `A` vers `1,5 s`, l’étiquette `M` frôle et chevauche brièvement `A`. — *Correction :* écarter l’étiquette de `M` selon l’angle ou masquer la collision près de `A` et `B`.
4. **`bac-redige` et exercices `droite-et-plan` / `type-bac`** (`web/src/components/pilote/plans-spheres-moteur.js:425`, `:434`, `web/src/components/pilote/exercices/plans-spheres.js:46`) — À 390 px, `Ω(1 ; 0 ; 1)` se coupe entre `; 0 ; 1)` et `drt` laisse couper `z = 1 −` / `2t` (exercice 7, tirage 3402) ou `z =` / `1 + t` (exercice 3, tirage 6170) ; à 1280 px, la ligne 4 de `bac-redige` coupe `r = √(25 − 9) =` / `4.`. — *Correction :* entourer les coordonnées et l’égalité finale d’un `<span class="nw">` et grouper chaque ligne de `drt` entre accolades TeX.
5. **`fin` à 390 px** (`web/src/components/pilote/plans-spheres-moteur.js:65`, `web/src/components/pilote/plans-spheres-scenes-b.js:136`) — La sous-ligne « le point dans l’équation, valeur absolue, on divise » arrive presque au bord droit du cadre à 390 px (sans coupure). — *Correction :* raccourcir légèrement la formulation pour préserver une marge droite.
6. **Exercices `plan`, `plan-et-sphere`, `type-bac`** (`web/src/components/pilote/exercices/plans-spheres.js:48`, `:343`) — `dansPlan` affiche littéralement `-0` lorsqu’une coordonnée vaut `0` (ex. `-3×3+2×3-0+3=0`, exercice 2, tirage 3 ; `-0-16`, exercice 7, tirage 1), et dans `sujetDeuxPlans` (question 2), `pieges` est vide sur 17 tirages sur 300 quand tous les produits partiels sont positifs ou nuls. — *Correction :* afficher `+0` ou omettre le terme nul dans `dansPlan`, et ajouter un piège de calcul (ex. opposé de `S`) lorsque la somme des valeurs absolues égale `S`.

## Ce que je n’ai pas pu vérifier

- Thème sombre non capturé (seul le thème clair a été ouvert).
- `pilotes-mouvement.mjs` a tourné sous `next dev` (pas sur un build de production), où l’avertissement d’hydratation React est émis au chargement.
- La conformité mot pour mot des énoncés et barèmes du bac (SE 2024 N, 2018 R, 2022 R, 2024 R, 2023 R, 2018 N) aux scans officiels n’est pas faite dans cette relecture ; elle est traitée dans le rapport dédié `bac-redige-maths.md`.
- Quelques étapes de texte pur (`savoir`, `equation`, `lire-normal`, `un-seul-t`, `rappel`, `carre`, `bac-geste`, `bac-droite`, `seul-tangent`, `seul-deux`, `seul-centre`, `seul-deux-plans`) n’ont eu qu’une vérification du code et de l’état `avant` ; le second essai n’a pas été ouvert visuellement sur chaque étape.

## Décompte

- Bloquant : 0
- À corriger : 2
- À discuter : 6
