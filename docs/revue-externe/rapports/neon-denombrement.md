# Relecture à l’aveugle — `denombrement`

- **Routes relues** : `/pilote/denombrement` et `/pilote/denombrement/exercices`
- **Base** : commit `e75793a`.
- **Outils automatiques** (une ligne chacun) :
  - `node scripts/pilotes-fuites.mjs --pilote denombrement --detail` : `0 signalement(s) (plafond 0)`.
  - `node scripts/pilotes-fuites-ecran.mjs --pilote denombrement --base http://localhost:3011` : `0 signalement(s) E1/E2` sur 30 questions lues sur 36 étapes.
  - `node scripts/pilotes-exercices-ruses.mjs --pilote denombrement` : `0 signalement(s) R2 à R5, R1 pour information ;` (aucun R1).
  - `node scripts/pilotes-mouvement.mjs --pilote denombrement --base http://localhost:3011` : 36 étapes, 1 défaut (avertissement d’hydratation React à `chargement` sous `next dev`, 0 défaut d’animation).
  - `node scripts/pilotes-captures.mjs --pilote denombrement` (1280×800 et 390×844) : 36/36 étapes, 169 images par format.
  - `node scripts/pilotes-exercices-captures.mjs --pilote denombrement` (12 tirages à 390×844, 6 tirages à 1280×800) : 0 défaut mesuré (6/6 gabarits).
  - Audit indépendant sur 400 graines × 6 gabarits (2 400 tirages) : 0 incohérence mathématique, 0 entrée `AUTREMENT` incohérente, 0 clé ou étiquette de gabarit défaillante.

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

1. **`bac-copie`** (`27-bac-copie-avant.png` à 390×844 ; [`denombrement-moteur.js`](../../../web/src/components/pilote/denombrement-moteur.js#L234-L242)) — À 390 px, la première ligne du panneau (« `07 — Au bac : à toi · Sciences expérimentales,` » et « `27 / 36` ») est coupée verticalement juste sous la ligne de séparation du SVG lorsque l’urne à trois lignes et les deux cartes `deriv` sont affichées. **Correction** : ajuster la hauteur de la scène ou le défilement initial du panneau à 390 px pour que l’en-tête d’étape reste entièrement lisible.
2. **`fin`** (`36-fin-entree.png` à 390×844 ; [`denombrement-scenes-b.js`](../../../web/src/components/pilote/denombrement-scenes-b.js#L171-L176)) — À 390 px, la deuxième ligne explicative « `non, et sans remise : on divise par le nombre d’ordres` » (à `x = 124`, corps `31`) touche le bord droit du SVG sans marge. **Correction** : raccourcir légèrement cette phrase ou réduire son corps pour garder une marge droite à 390 px.

## À discuter

1. **`et`** ([`denombrement-moteur.js`](../../../web/src/components/pilote/denombrement-moteur.js#L168-L170)) — Le champ `sujet` écrit « `une rouge puis une blanche` » alors que le tirage de l’étape est simultané (« deux boules tirées simultanément. On veut une rouge et une blanche. »). **Correction** : remplacer « `puis` » par « `et` » dans `sujet`.
2. **`deux-comptes`** (`15-deux-comptes-avant.png` à 1280×800 ; [`denombrement-scenes-a.js`](../../../web/src/components/pilote/denombrement-scenes-a.js#L120-L123)) — La grille `sans ordre` (`4` colonnes de `92`, `x = 20..388`, centre `204`) colle au bord gauche avec son libellé décalé à droite (`x = 250`), et la paire asymétrique (`4` vs `5` colonnes) décale visuellement le titre par rapport à l’ensemble. **Correction** : recentrer le libellé `sans ordre` sous les quatre colonnes et répartir la marge horizontale entre les deux grilles.
3. **`simultane`** (`06-simultane-avant.png` à 1280×800 ; [`denombrement-scenes-a.js`](../../../web/src/components/pilote/denombrement-scenes-a.js#L112-L118)) — Le libellé « `repliée` » est placé en `x + 150` (`828`), ce qui le décale vers la gauche par rapport aux quatre colonnes réellement remplies de la grille triangulaire (`RO` à `RN`, de `738` à `978`, centre `858`). **Correction** : centrer le libellé sous les quatre colonnes remplies (vers `x + 180`).

## Vérifications visuelles et de fond

- Aucune fuite de réponse relevée dans `index.json` avant réponse sur les 36 étapes (l’étape `bac-redige` ne montre `60 tirages sur 120` qu’après révélation).
- Bandes d’animation `05-ordre-revelation-bande.png` et `10-diviser-revelation-bande.png` : pliage de la grille et regroupement par colonnes de 6 fluides, sans chevauchement.
- Captures d’exercices à 390×844 (`ex01`, `ex03`, `ex05`, `ex06`) lisibles, sans débordement ni chevauchement.
- Leçon conforme au contrôle de calcul sur l’ensemble des étapes (`30` questions réussies sur `30` à l’écran `36-fin-entree.png`).

## Décompte

- **Bloquant** : 0
- **À corriger** : 2
- **À discuter** : 3
- **Total** : 5

## Ce que je n’ai pas pu vérifier

- Avertissement d’hydratation React signalé par `pilotes-mouvement` sur `chargement` sous `next dev` (artefact habituel du mode développement, non rejoué en `next start`).
- Relecture du mouvement image par image limitée aux bandes d’entrée et de révélation capturées (`pilotes-captures`).
