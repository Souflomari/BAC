# Relecture de `dosage` (Le dosage acido-basique)

- **Commit relu** : `ab39db91` (`claude/vibrant-fermi-v1lxj5`)
- **Relecture à l’aveugle** : aucun rapport existant de `docs/revue-externe/rapports/` portant sur cette leçon, aucun fichier `neon-*`, aucun contenu de `docs/revue-externe/etalon/` ni aucune branche `antigravity/correction-*` n’ont été ouverts.
- **Contrôles lancés** : lecture intégrale de `dosage-outils.js`, `dosage-moteur.js`, `dosage-scenes-a.js`, `dosage-scenes-b.js`, `dosage-scenes-c.js`, `exercices/dosage.js`, `dosage.css`, `DosagePilote.tsx`, `lib/apprentissage-catalogue/dosage.ts` et des transcriptions correspondantes de `docs/sujets/pc/reactions-acido-basiques.md` (2018, 2020, 2021, 2022, 2024, 2025) ; revérification indépendante des calculs chimiques et de l’unicité des zones dans `dos-indicateur` (2 000 tirages) et `dos-lecture` (500 tirages) sous Node ; `pilotes-fuites-ecran.mjs --pilote dosage --detail` (4 signalements E2 dus aux données d’énoncé, plafond 4) ; 200 tirages par gabarit d’exercice et contrôle des longueurs rendues des QCM ; captures `1280×800` clair (`--mauvaise`, 49/49 étapes, 253 images, 0 erreur console/page) et `390×844` clair (`--sans-bandes`, 49/49 étapes, 138 images, 0 erreur console/page), inspection visuelle d’étapes clés, des bandes de révélation (`goutte`, `allure`, `bande`) et des écrans mobiles (`390/`).

## Bloquant

Aucun constat bloquant relevé lors de cette relecture (0 erreur console/page, calculs et courbes exacts, `dos-indicateur` sans ambiguïté sur 2 000 tirages, données et barèmes des sujets nationaux conformes, score final `38 sur 38` sur la capture `390/`).

## À corriger

1. `exercice dos-lecture` — **Étiquettes et graduations de `svgCourbe` sous 11 px réels sur mobile.**  
   Preuve : `web/src/components/pilote/exercices/dosage.js` l. 124, 128 et 130-137 définit un `viewBox="0 0 470 264"` avec des graduations à `font-size="11"` et l’indice `B` à `font-size="9"` (`max-width:470px`). Sur un écran de 390 px, cela représente environ `8,2` à `9,1 px` réels pour les graduations et `6,7` à `7,5 px` pour l’indice.  
   Correction : porter les textes de `svgCourbe` à au moins `15–16` unités dans ce `viewBox` (et l’indice à `12` minimum), afin d’atteindre 11 px réels à 390 px.

2. `page` — **Textes secondaires SVG (`.ds-s`, `.t-sous`) sous 11 px réels sur mobile.**  
   Preuve : `web/src/app/pilote/dosage/dosage.css` l. 27-32 fixe `.ds-s`, `.t-sous` et `.t-tick` à `22px` dans un `viewBox` de 1 000 unités, sans règle `@media (max-width: 639px)` de relèvement, soit environ `8,6 px` réels à 390 px (visible sur `390/10-avant-E-avant.png` pour « 1 jeton = 1,0 × 10⁻⁴ mol », `390/31-dilution-avant.png` pour les valeurs dans les boîtes, et `390/46-q1-apres.png` pour le sous-titre).  
   Correction : ajouter un relèvement de taille sous `@media (max-width: 639px)` dans `dosage.css` (environ `28px` pour `.ds-s`, `.t-sous`, `.t-tick`) et vérifier qu’aucun texte ne déborde des encadrés de `chaine` ou `montage`.

3. `exercice dos-chaine` — **Option juste plus longue et leurre arithmétiquement faux dans la question sur l’étiquette (`cas === 2`, question 2).**  
   Preuve : `web/src/components/pilote/exercices/dosage.js` l. 679-681 affiche `[OK] (69 car.) L’étiquette est vérifiée : écart relatif ≈ 0,16 %, faible`, contre `(45 car.) L’étiquette est vérifiée : 499 = 500` et `(49 car.) L’étiquette n’est pas vérifiée : 499 ≠ 500` (signalé sur `fuzz-exos`, écart de +22 car. face à la médiane des leurres). En outre, écrire `499 = 500` s’auto-invalide immédiatement à la lecture.  
   Correction : remplacer le leurre `499 = 500` par un raisonnement vraisemblable mais faux (par exemple conclure sans calculer d’écart relatif ou inverser le rôle de l’incertitude) et équilibrer les longueurs des trois options.

4. `etiquette-ccl` — **Même leurre arithmétiquement faux dans la leçon.**  
   Preuve : `web/src/components/pilote/dosage-moteur.js` l. 548 (visible sur `1280/34-etiquette-ccl-avant.png`) propose l’option « l’étiquette est vérifiée : 499 g·L⁻¹ est égal à 500 g·L⁻¹ », manifestement fausse avant même de réfléchir à l’écart relatif.  
   Correction : reformuler ce leurre pour tester l’erreur réelle (accepter « 499 ≈ 500 » sans chiffrer l’écart relatif, ou confondre écart absolu de `1 g·L⁻¹` et écart relatif).

5. `fin` — **Accord féminin pluriel sans nom explicite dans le score final.**  
   Preuve : `web/src/components/pilote/dosage-moteur.js` l. 765 (visible sur `1280/49-fin-entree.png` et `390/49-fin-entree.png`) affiche `« Vérifie » réussies du premier coup : 38 sur 38.` sans nommer « Questions ».  
   Correction : écrire `Questions « Vérifie » réussies du premier coup :` (ou `Questions réussies du premier coup :`).

## À discuter

1. `montage` — **La fiche `burette` (déjà cliquable dès `goutte`) indique où va la solution titrante.**  
   Preuve : `web/src/components/pilote/dosage-moteur.js` l. 745 définit `mots.burette` comme « Tube gradué muni d’un robinet qui verse la solution titrante et mesure le volume versé V_B. » ; ce lien est ouvert dès l’étape `goutte` (3/49), avant la question `montage` (9/49, l. 260) dont la réponse est « dans la burette graduée ».  
   Correction : décider si ce rappel anticipé par une fiche volontairement cliquée est acceptable, ou ne définir le rôle exact de « titrant » qu’à `montage`.

2. `exercice dos-equation` — **Association entre le nom du sel et la formule de l’ion réactif.**  
   Preuve : `web/src/components/pilote/exercices/dosage.js` l. 60 et l. 191 génèrent « On dose une solution aqueuse d’hydrogénosulfite de sodium (`HSO₃⁻`) » (omettant l’ion spectateur `Na⁺` dans la formule accolée au nom complet du sel).  
   Correction : écrire « (`Na⁺ + HSO₃⁻`) » ou préciser « d’ions hydrogénosulfite (`HSO₃⁻`) » comme dans les autres cas.

3. `dilution` — **Unité absente de la boîte `C_A` dans le schéma `chaine`.**  
   Preuve : sur `1280/31-dilution-avant.png` (`web/src/components/pilote/dosage-scenes-a.js` l. 363-380), la case « Fiole jaugée » affiche `C_A = 4,8 × 10⁻²` sans `mol·L⁻¹` (présente dans le texte du panneau, alors que les trois autres cases portent leurs unités `g·L⁻¹` et `mL`).  
   Correction : ajouter `mol·L⁻¹` sous ou à côté de `C_A` si la largeur de la boîte le permet, notamment après relèvement de taille mobile.

4. `page` — **Trois étiquettes `"inattention"` pour des erreurs de formule dans le catalogue.**  
   Preuve : `web/src/lib/apprentissage-catalogue/dosage.ts` étiquette `"inattention"` les erreurs `C_A / V_A = C_B / V_E` (l. 47), `0,0462` / `21,7` dans `etiquette` (l. 68) et `"formule de la concentration massique inversée"` dans `dos-chaine` (l. 146).  
   Correction : les rattacher à des conceptions d’homogénéité / relation mathématique plutôt qu’à une simple inattention.

## Décompte

- Bloquant : 0
- À corriger : 5
- À discuter : 4
- Total : 9

## Ce que je n’ai pas vérifié

- Non lancés sous Windows : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs` (erreur ESM sur chemin `c:`), `pilotes-exercices.mjs` (chemin Windows dupliqué `C:\C:\Dev\BAC\...`).
- Non exécutés lors du lot : `npx next build`, `npx tsc --noEmit`, `token-gate.mjs`, `contrast-gate.mjs`, `syntaxe-vieux-moteurs.mjs`, `liens-fichiers.mjs`.
- Thème sombre et second essai (`-second-essai.png`) non inspectés visuellement sur `dosage` ; captures `1280/` et `390/` inspectées par échantillon représentatif (tous types de scènes et les 3 bandes de révélation `goutte`, `allure`, `bande`), pas l’intégralité des 391 images.
- Les 4 signalements `E2` de `pilotes-fuites-ecran.mjs` (`indicateur`, `choix`, `bac-ind`, `q2`) ont été vérifiés comme données d’énoncé légitimes, non des fuites.
- Non repris dans le navigateur : le rendu effectif de `/pilote/dosage/exercices` (les 12 gabarits ont été contrôlés par tirages Node).
- Le commentaire JSDoc `dosage-outils.js` l. 174 contient un tiret cadratin (`—`) ; comme il s’agit d’un commentaire non affiché, il n’est pas compté comme défaut.
