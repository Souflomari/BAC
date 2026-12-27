# Relecture externe — `oscillateur-elastique`

Périmètre : `/pilote/oscillateur-elastique` (37 étapes, 28 questions avec « Explique-moi autrement ») et `/pilote/oscillateur-elastique/exercices` (8 gabarits), vérifiés sur `e75793a` (branche `antigravity/relecture-oscillateur-elastique`), captures 1280×800 et 390×844 px en thème clair, animations en mouvement réel et recalcul complet des constantes et de 400 tirages par gabarit (3 200 instances, 0 anomalie mathématique ou de tolérance). Relecture faite à l’aveugle (aucun rapport antérieur ouvert).

## Contrôles automatiques

- `pilotes-fuites` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses` : 0 signalement R2 à R5.
- `pilotes-fuites-ecran` : 0 signalement E1/E2 sur 28 questions (2 informations sur `lire-periode` liées aux graduations d’axe `1,0` et `2,0`, hors porte).
- `pilotes-mouvement` : 1 alerte d’hydratation React à `chargement` sous `next dev` (aucun défaut d’animation ni de recouvrement détecté sur les 37 étapes).
- `pilotes-exercices-captures` : 0 défaut mesuré sur 16 tirages à 390 px et 8 tirages à 1280 px.

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

1. **`pc23`, `sm22`, `bac-redige` (et proximité sur `svt19-a`, `svt19-b`, `svt19-c`)** — `web/src/components/pilote/oscillateur-elastique-scenes-b.js` (l. 158) et `web/src/components/pilote/oscillateur-elastique-moteur.js` (l. 519, 531, 543) : à 1280×800 px, l’étiquette encadrée `SUJET PC · NOTION À TON PROGRAMME` / `SUJET SM · NOTION À TON PROGRAMME` en haut à gauche de la scène `courbe` touche et chevauche le bord supérieur du titre de la figure (`PC 2023 R, figure 3`, `SM 2022 R, figure 5`, `PC 2025 N, figure 3`), et effleure le titre `SVT 2019 R, figure (3)` sur `30-svt19-a-avant.png` (alors que `29-svt19-geste-avant.png`, en scène `mobile`, dispose d’une marge confortable).
   - **Correction** : abaisser le titre de la scène `courbe` ou augmenter la marge haute du cadre quand une étiquette `tag` est affichée.

2. **`types`** — `web/src/components/pilote/oscillateur-elastique-moteur.js` (l. 421) : le leurre « l’une ou l’autre » ne correspond à aucune erreur réelle devant deux courbes dont les baisses de crêtes sont visiblement différentes (`4,0 → 3,2 → 2,4 → 1,6` contre `4,0 → 2,8 → 2,0 → 1,4`), ce qui ramène la question à un choix binaire.
   - **Correction** : remplacer « l’une ou l’autre » par un leurre fondé sur une confusion réelle (par exemple sur le régime ou l’effet de la vitesse).

3. **`oe-resonance` (question d)** — `web/src/components/pilote/exercices/oscillateur-elastique.js` (l. 429) : même option « l’une ou l’autre » devant deux courbes `P` et `Q` de hauteurs et de largeurs nettement distinctes, transformant la question à trois options en choix binaire.
   - **Correction** : remplacer « l’une ou l’autre » par un leurre plausible (par exemple confondre la hauteur et la largeur du pic).

4. **`fin`** — `web/src/components/pilote/oscillateur-elastique-moteur.js` (l. 628) : `${pv.length} faits` ne s’accorde pas au singulier (affichera `0 faits` ou `1 faits` si moins de deux paris ont été posés).
   - **Correction** : accorder `fait`/`faits` selon `pv.length > 1`.

## À discuter

1. **`station-pari`, `retour`** — `web/src/components/pilote/oscillateur-elastique-scenes-a.js` (l. 93 et 102) : en mode `siege = 1`, l’extrémité droite du ressort s’arrête à `cx - 58` alors que le dossier du siège est à `cx - 46`, laissant un léger jour visible entre le ressort et le siège sur `01-station-pari-avant.png` et `36-retour-apres.png`.
   - **Correction** : ajuster `av` pour que le ressort rejoigne le dossier du siège.

2. **`milieu-pari`** — `web/src/components/pilote/oscillateur-elastique-scenes-a.js` (l. 118) : lorsque le ressort est comprimé à gauche de O (images 4 à 6 de `04-milieu-pari-revelation-bande.png`), l’étiquette `F⃗` se place à l’intérieur du rectangle du solide, près du point `G`, au lieu de rester au-dessus du solide comme quand le ressort est étiré.
   - **Correction** : garder l’étiquette `F⃗` au-dessus du solide dans les deux sens de compression/allongement.

3. **`trois-reglages`** — `web/src/components/pilote/oscillateur-elastique-moteur.js` (l. 659) : le bouton « Ajoute 50 g » utilise `% REG.m.length` ; à la masse maximale (`1,50 kg`), un clic ramène brusquement le curseur à `0,05 kg`.
   - **Correction** : borner à `REG.m.length - 1` et désactiver le bouton à la masse maximale.

4. **En-tête interne de `STEPS`** — `web/src/components/pilote/oscillateur-elastique-moteur.js` (l. 85) : le commentaire indique `36 étapes` alors que l’en-tête (l. 6) et le tableau `STEPS` en comptent `37`.
   - **Correction** : mettre le commentaire à jour (`37 étapes`).

5. **Espaces insécables** — `web/src/components/pilote/oscillateur-elastique-moteur.js` (l. 584) : l’expression régulière de `pct` omet `g` et `Hz`, laissant des espaces sécables devant ces unités (`250 g`, `50 g`, `1,0 Hz`).
   - **Correction** : ajouter `g` et `Hz` à la liste d’unités dans `pct`.

6. **`svt19-b`, `bac-redige`** — `web/src/components/pilote/oscillateur-elastique-scenes-b.js` (l. 109 et 133) : les axes des sujets écrivent `m.s⁻²` et `m.s⁻¹` (avec point), alors que `lire-v` et le reste de la leçon emploient le point médian `m·s⁻¹` et `m·s⁻²` (alignement fidèle aux sujets ou harmonisation typographique à trancher).
   - **Correction** : décider si les figures de sujets conservent la graphie d’origine ou adoptent le point médian.

7. **`fin`** — `web/src/components/pilote/oscillateur-elastique-scenes-b.js` (l. 173-176) : à 390 px (`37-fin-entree.png`), la seconde ligne du point 4 (`lourd : plus lent ; raide : plus vite ; l’amplitude ne compte pas`) effleure le bord droit du cadre et le titre `Ce que tu as compris` paraît décalé vers la droite par rapport à la colonne numérotée.
   - **Correction** : raccourcir légèrement cette ligne ou réduire son corps de police pour préserver une marge droite, et aligner le titre si souhaité.

## Ce que je n’ai pas pu vérifier

- L’alerte d’hydratation React signalée par `pilotes-mouvement` à `chargement` sous `next dev` (non rejouée sur une build de production dans ce passage).
- Le thème sombre et le mode `--mauvaise` (captures réalisées en thème clair).
- La conformité mot pour mot des énoncés cités aux scans officiels SVT 2019 R, PC 2023 R, SM 2022 R et PC 2025 N (hors de cette relecture à l’aveugle).

## Décompte

- Bloquant : 0
- À corriger : 4
- À discuter : 7
- Total : 11
