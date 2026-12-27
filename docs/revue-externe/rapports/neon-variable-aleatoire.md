# Relecture à l’aveugle — `variable-aleatoire`

- **Routes relues** : `/pilote/variable-aleatoire` et `/pilote/variable-aleatoire/exercices`
- **Base** : commit `e75793a`.
- **Outils automatiques** (une ligne chacun) :
  - `node scripts/pilotes-fuites.mjs --pilote variable-aleatoire --detail` : `0 signalement(s) (plafond 0)`.
  - `node scripts/pilotes-fuites-ecran.mjs --pilote variable-aleatoire --base http://localhost:3011` : `0 signalement(s) E1/E2` sur 34 questions lues sur 42 étapes.
  - `node scripts/pilotes-exercices-ruses.mjs --pilote variable-aleatoire` : `0 signalement(s) R2 à R5, R1 pour information ;` (aucun R1).
  - `node scripts/pilotes-mouvement.mjs --pilote variable-aleatoire --base http://localhost:3011` : 42 étapes, 1 défaut (avertissement d’hydratation React à `chargement` sous `next dev`, 0 défaut d’animation).
  - `node scripts/pilotes-captures.mjs --pilote variable-aleatoire` (1280×800 et 390×844) : 42/42 étapes, 193 images par format.
  - `node scripts/pilotes-exercices-captures.mjs --pilote variable-aleatoire` (14 tirages à 390×844, 7 tirages à 1280×800) : 0 défaut mesuré (7/7 gabarits).
  - Audit indépendant sur 400 graines par gabarit : 0 incohérence mathématique, 0 entrée `AUTREMENT` incohérente.

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

Aucun défaut à corriger relevé.

## À discuter

1. **`reconnaitre`** (`24-reconnaitre-avant.png` à 390×844 ; [`variable-aleatoire-scenes-a.js`](../../../web/src/components/pilote/variable-aleatoire-scenes-a.js#L57), [l. 98-105](../../../web/src/components/pilote/variable-aleatoire-scenes-a.js#L98-L105)) — À 390 px, le texte des deux cartes du bas `B₁B₂` et `R₂R₃` est réduit automatiquement par le dispositif anti-chevauchement du lecteur, ce qui les rend nettement plus petites que les huit autres cartes (alors que toutes les dix ont la même taille à 1280 px et dans `06-loi-apres.png`). **Correction** : ajuster légèrement l’espacement vertical au-dessus de l’axe `AX` dans la scène `loi` afin d’éviter le rétrécissement sélectif de ces deux cartes à 390 px.
2. **Exercice 2 (`esperance`)** ([`variable-aleatoire.js`](../../../web/src/components/pilote/exercices/variable-aleatoire.js#L115)) — La chaîne écrit `${"$"}{p(G=...}$`, ce qui produit des accolades externes superflues (valides et bien rendues en KaTeX sur `ex02-t1-enonce.png`). **Correction** : retirer les accolades externes si le fichier est repris.

## Vérifications visuelles et de fond

- Calculs et clés vérifiés sur l’ensemble des étapes (`LOIS` et `V` recoupés en double par formule et énumération dans `variable-aleatoire-outils.js`), notamment `E(Z) = 1,7`, `E(Z²) = 3,7`, `V(Z) = 0,81`, `E(G) = −5/6`, planche de Galton (`1/16`, `4/16`, `6/16`, `4/16`, `1/16`), loi binomiale et contre-exemple sans remise (`12/25` vs `6/10`), et les sujets 2017 R, 2018 N, 2022 R (`35/220`, `105/220`, `70/220`, `10/220`, `p(X≥2) = 80/220 = 4/11`), 2023 N (`1/12`), 2023 R (`10/15`, `4/15`, `1/15`, `5/15 = 1/3`), 2025 N (`27/125`, `54/125`, `36/125`, `8/125`, `E(X) = 6/5`).
- Aucune fuite de réponse avant réponse dans `index.json` (42 étapes) ni sur les captures inspectées à 1280×800 et 390×844 (`05-ranger`, `06-loi`, `14-deux-jeux`, `16-moyenne-carres`, `17-variance`, `19-chemin`, `21-combien`, `23-galton`, `24-reconnaitre`, `28-bac-copie`, `33-seul-x2`, `34-seul-tableau`, `37-seul-arret`, `40-seul-produit`, `41-bac-redige`, `42-fin`).
- `41-bac-redige-entree.png` vérifiée à 390×844 et 1280×800 : l’urne ne montre aucune probabilité avant révélation (les valeurs `7/44`, `21/44`, `14/44`, `2/44` n’apparaissent qu’à la révélation).
- Bandes d’animation `06-loi-revelation-bande.png` et `23-galton-revelation-bande.png` : rangement des sept tirages en colonnes et descente des 16 billes sur les clous fluides, sans saut ni chevauchement final (`23-galton-apres.png`).
- Exercices `ex01` à `ex07` à 390×844 : lisibles, 0 débordement, 0 texte brut, rendu KaTeX propre sur `ex02`.

## Décompte

- **Bloquant** : 0
- **À corriger** : 0
- **À discuter** : 2
- **Total** : 2

## Ce que je n’ai pas pu vérifier

- Avertissement d’hydratation React signalé par `pilotes-mouvement` sur `chargement` sous `next dev` (non rejoué en `next start`).
- Concordance mot pour mot des énoncés et barèmes des sujets cités avec leurs scans officiels : hors périmètre de cette relecture à l’aveugle.
- Relecture du mouvement limitée aux bandes d’images capturées (`pilotes-captures`).
