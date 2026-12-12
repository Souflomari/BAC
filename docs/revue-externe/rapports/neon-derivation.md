# Relecture à l'aveugle : `derivation` (Dérivation et étude de fonctions)

- **Commit relu (`claude/vibrant-fermi-v1lxj5`)** : `17f46d1a`
- **Date** : 2026-12-11
- **Périmètre** : `/pilote/derivation` (35 étapes, bureau 1280×800 avec mauvais essais et bandes de mouvement réel + mobile 390×844), `/pilote/derivation/exercices` (7 gabarits, 50 tirages contrôlés par gabarit, rendu bureau et mobile), moteur, scènes, outils, feuille de style et plan (`docs/refonte/specs/derivation.md`).
- **Condition d'aveugle** : aucun rapport existant de `docs/revue-externe/rapports/` ni aucun fichier de `docs/revue-externe/etalon/` n'a été ouvert.

## Bloquant

- `q1`, `q2`, `q3` : `q1` annonce « Trois copies fautives, pour finir » (`web/src/components/pilote/derivation-moteur.js` l. 537), `q2` annonce « un extremum conclu trop vite » (`l. 549`), `q3` annonce « une branche infinie conclue trop vite » (`l. 561`) et les trois étapes demandent « Quelle est son erreur ? » (`l. 537`, `549`, `561`), ce qui disqualifie d'avance le leurre « aucune erreur : … » aux trois questions (`l. 542`, `554`, `566`, vérifié sur capture `32-q1-avant.png`) et souffle dans `q2` et `q3` que la copie a omis une condition. → Neutraliser les amorces (« Trois copies d'élèves, pour finir », sans « fautives » ni « conclu(e) trop vite ») et demander « Que penses-tu de cette copie ? », ou remplacer les trois leurres « aucune erreur » par de fausses diagnoses.
- `fermat` : l'étape (`web/src/components/pilote/derivation-moteur.js` l. 423-434, vérifié sur capture `26-fermat-apres.png`) est codée en pari non noté (`BET`, sans option `ok`, sans `indice` et sans second essai) alors que ses retours corrigent un calcul (« Oui : le quotient vaut 10 − 2x − e… » `l. 427` ; « tu as multiplié par 2 au lieu de diviser » `l. 428`) ; de plus, l'option 2 (`"en x = 20, là où la tangente est horizontale"`, `l. 428`) énonce une fausseté mathématique (pour `f(x) = x(10 − x)`, `f′(20) = 10 − 40 = −30 ≠ 0`, la tangente n'y est pas horizontale). → Convertir l'étape en question `VF` avec indices de second essai (ou neutraliser ses retours de prédiction) et retirer la mention fausse « là où la tangente est horizontale » de l'option `x = 20`.
- `anguleux` : l'étape (`web/src/components/pilote/derivation-moteur.js` l. 165-175, vérifié sur capture `07-anguleux-apres.png`) est codée en pari non noté (`BET`, sans option `ok`, sans `indice` et sans second essai) alors que ses retours tranchent comme une question notée (« Oui : pour x > 2… » `l. 169` ; « Tu as oublié que |x − 2| = … » `l. 171`). → Passer l'étape en question `VF` avec indices de second essai, ou neutraliser les retours de prédiction (sans « Oui : » ni « Tu as oublié »).

## À corriger

- `rappel` : la scène affichée avant et pendant la question (`web/src/components/pilote/derivation-moteur.js` l. 290, `set: Z("bille", { cb: 1, pt: 1 })`, vérifié sur capture `16-rappel-avant.png`) montre la courbe de la bille `d(t) = t²` avec `A(2 ; 4)`, sans aucun lien avec la dérivée de `h(x) = (2x + 5)³` demandée dans le panneau. → Afficher une scène neutre ou dédiée à `h(x)` (tracé au `reveal`).
- `bille-curseur` : le bouton « Montre-moi » (`web/src/components/pilote/derivation-moteur.js` l. 669-676) met `S.hMontre = true` et appelle `ctx.majNav()` immédiatement au clic, avant que la boucle asynchrone de 2,75 s n'ait amené le curseur à `0,001 s` (capture `04-bille-curseur-fin.png` figée à `h = 1 s` avec `Suivant →` déjà actif). → N'activer `S.hMontre` et `ctx.majNav()` qu'en fin de boucle, une fois `H_FIN` atteint.
- `bac` : le leurre 2 (`web/src/components/pilote/derivation-moteur.js` l. 471 : `"calculer la dérivée 3x² + 3 sans revenir à la limite du taux"`) annonce lui-même son erreur par la précision « sans revenir à la limite du taux ». → Reformuler le leurre sans auto-disqualification (par exemple `"dériver x³ + 3x en 3x² + 3 puis évaluer en 0"`).
- `bac-calc` : l'encadré d'énoncé (`web/src/components/pilote/derivation-moteur.js` l. 484, vérifié sur capture `29-bac-calc-avant.png`) omet la définition de `h(x)` et surtout l'encadré « Admis ici » de l'étape `bac` (`lim_{x→0⁺} (h(x) − h(0))/x = −∞`), pourtant nécessaire pour répondre à la question 8 c) sans revenir en arrière. → Rappeler dans l'encadré de `bac-calc` la définition de `h` et la limite à droite admise (`−∞`).
- `composee-puiss` : sur mobile 390 px (`11-composee-puiss-apres.png`), l'étiquette `tangente horizontale` (`web/src/components/pilote/derivation-scenes-a.js` l. 124, `lx: 0.8, ancre: "start"`) déborde au-delà de l'abscisse maximale `1,5` jusqu'au bord droit du SVG. → Ancrer l'étiquette à droite (`ancre: "end"`, `lx: 1.4`) ou la placer à gauche du sommet.
- `produit`, `quotient`, `composee-puiss`, `signe-monotonie`, `concavite`, `inflexion-piege`, `optimisation`, `bac-calc`, `bac-2-inflexion`, `q1` : plusieurs expressions chiffrées et coefficients dérivés sont écrits en dur dans `web/src/components/pilote/derivation-moteur.js` (notamment `6x² + 2x − 6` `l. 206` ; `(2x − 1)` et `x − 2` `l. 214-219` ; `3x − 1` `l. 224-232` ; `3x² − 3` `l. 268` ; `6x` `l. 347-352` ; `12x²` `l. 357-362` ; `12`, `4`, `8` `l. 370-378` ; `3` `l. 482`, `489-491` ; `2` `l. 526-529` ; exposant `2` `l. 45`, `48`, `541-543`) au lieu de venir de `derivation-outils.js`. → Sortir ces coefficients dans `derivation-outils.js` et les interpoler.
- `exercice 4` : dans le mode `"noext"` (`web/src/components/pilote/exercices/derivation.js` l. 341), le leurre `"croissante sur ]−∞, a[ ∪ ]a, +∞[ mais pas sur ℝ"` porte l'étiquette `erreur: "monotonie conclue sur une réunion d’intervalles"`, alors qu'il s'agit du défaut inverse (refuser la monotonie sur `ℝ` en un point où `f′(a) = 0`), et la vraie erreur de réunion d'intervalles (`−1/x` sur `ℝ*`) n'est testée par aucun tirage du gabarit. → Corriger l'étiquette de `l. 341` en `"monotonie refusée là où f′ s’annule"` et ajouter un cas sur `ℝ \ {a}` (type `−k/(x − a)`) pour tester la réunion d'intervalles.
- `exercice 6` : dans le mode `"deg4"` (`web/src/components/pilote/exercices/derivation.js` l. 446-453, reproduit sur les graines 1, 10, 11, 13), la question est une question oui/non (`"La courbe de f admet-elle un point d’inflexion en a ?"`) et la bonne option (`"pas de point d’inflexion en $a$ : $f''(x) \ge 0$ des deux côtés"`, 63–64 caractères) est environ 1,5× plus longue que la médiane des leurres (41–43 caractères), tandis que le leurre 3 (`"courbe concave des deux côtés de $a$"`) ne répond pas directement à la question. → Poser une question ouverte (« Que conclure sur la concavité et le point d'abscisse `a` ? ») avec trois options parallèles de même longueur.
- `exercice 7` : dans le mode `"br-ob"` (`web/src/components/pilote/exercices/derivation.js` l. 498-501, reproduit sur les graines 7, 8, 9), la bonne option (`"branche parabolique de direction asymptotique la droite $y = ax$"`, 63–64 caractères) est 1,6× plus longue que les deux leurres (`40` et `41` caractères, au-delà du ratio 1,3 de la règle A5). → Raccourcir la bonne option en `"branche parabolique de direction $y = ax$"` ou harmoniser la longueur des trois options.

## À discuter

- `bac-2` : le leurre 2 (`web/src/components/pilote/derivation-moteur.js` l. 512) écrit `"f′(2) = 0 et change de sens en 2"` au lieu de `"change de signe en 2"` (le signe porte sur `f′`, le sens de variation sur `f`). → Remplacer « change de sens » par « change de signe ».
- `extremum-pari` : la question (`web/src/components/pilote/derivation-moteur.js` l. 278-283) pose des options qui embarquent leur justification (`"un minimum local, car la dérivée est positive"` est peu crédible juste après `signe-monotonie`). → Garder des options courtes (conclusion seule) et placer la justification dans les retours.
- `tangente-eq` : la courbe complète et `A(3 ; 6)` sont déjà tracés avant la réponse (`web/src/components/pilote/derivation-moteur.js` l. 152, capture `06-tangente-eq-avant.png`), ce qui aide à écarter visuellement `y = 4x + 6` (ordonnée à l'origine `6`). → Tracer la courbe au `reveal` si l'on veut éviter l'élimination graphique.
- `exercice 1` : dans le cas `absCase` (`web/src/components/pilote/exercices/derivation.js` l. 119-123), le leurre 2 (`"dérivable en a : tangente horizontale car f est continue en a"`, 67 caractères) est nettement plus long que les deux autres options (`38` et `50` caractères) et seul justifié par « car ». → Raccourcir en `"dérivable en a : tangente horizontale"`.

## Décompte et non vérifié

- **Décompte** : 3 bloquants, 9 à corriger, 4 à discuter (16 constats).
- **Contrôles exécutés** : `pilotes-fuites-ecran.mjs --pilote derivation --detail` (0 signalement E1/E2 sur 27 questions / 35 étapes), captures mobile 390×844 complètes (`100` images, 0 blocage, 0 erreur page), captures bureau 1280×800 avec mauvais essais et bandes de mouvement réel (`bille-pari`, `bille-curseur`, `anguleux`, `composee-puiss`, `signe-monotonie`, `concavite`, etc.), audit de 50 tirages par gabarit sur les 7 exercices, vérification navigateur de `/pilote/derivation/exercices` à 1280×800 et 390×844 (0 erreur console/page, 0 erreur KaTeX, 0 débordement horizontal), recalcul indépendant de toutes les valeurs numériques et vérifications verbatim des sujets Bac 2020 et 2021.
- **Non vérifié** : thème sombre (non capturé), lecture vocale, captures 1280×800 des dernières étapes 24–35 en bande de mouvement réel (vérifiées en code et en 390×844), `pilotes-fuites.mjs` (chargeur ESM sous Windows) et contrôles POSIX (`verif-commit.sh`, `pilotes-parcours.mjs`, `pilotes-regles.mjs`).

## Suite donnée par la séance de finitions (11–12 décembre)

ADR 0052 : chaque constat a été vérifié dans le code de `finitions/11-dec` (90778f9) avant d'être confié au correcteur. Corrections dans le commit 46e0be0 (branche `correction/derivation-neon`), intégré sur `finitions/11-dec`. La séance a relu le diff et regardé à 390 px les captures avant réponse de q1 et de bac-calc.

**Bloquants**
- **q1, q2, q3** : confirmé et corrigé. Les amorces disaient « fautives » et « conclu trop vite » ; elles deviennent « Trois copies d'élèves, pour finir », « Deuxième copie : un extremum », « Troisième copie : une branche infinie ». La question devient « Que penses-tu de cette copie ? ». Les options sont inchangées.
- **fermat** : écarté.
  - Format : les paris (BET) sont une prédiction avant la révélation, et la rétroaction commente l'option choisie. C'est le format du pari, pas un défaut de la leçon.
  - Leurre x = 20 : « là où la tangente est horizontale » y est faux, comme l'est tout leurre.
- **anguleux** : écarté, pour la même raison de format (pari avant révélation).

**À corriger**
- **rappel** : confirmé, et déjà corrigé avant ce rapport par la finition du 11 décembre (scène neutre « Pause de mi-parcours »).
- **bille-curseur, Montre-moi** : confirmé et corrigé. « Suivant » n'est déverrouillé qu'en fin de boucle. Mesure : désactivé au clic et à mi-boucle, actif à h = 0,001.
- **bac, leurre qui s'annonce** : confirmé et corrigé. Le leurre devient « dériver x³ + 3x en 3x² + 3, puis évaluer en 0 ».
- **bac-calc, énoncé non rappelé** : confirmé et corrigé. La définition de h (texte du sujet, inchangé) et l'encadré « Admis ici » sont rappelés.
- **composee-puiss, étiquette au bord à 390** : confirmé, et déjà corrigé par la finition du 11 décembre. L'étiquette est sous l'axe, à environ 50 px du bord.
- **nombres en dur** : confirmé, non corrigé. Déplacement important dans les outils, sans défaut visible pour l'élève.
- **exercice 4, noext** : confirmé et corrigé.
  - L'étiquette devient « monotonie refusée là où f′ s'annule » (nouvelle conception `der.monotonie-refusee` dans `graphe-transversal.ts`).
  - Le cas −k/(x − a) n'est pas ajouté : aucun exercice ne teste plus la réunion d'intervalles, que l'étape `reunion` enseigne toujours.
- **exercice 6, deg4** : confirmé et corrigé. La question devient ouverte (« Que conclure en a ? »), avec trois options parallèles. Sur 999 tirages, le rapport des longueurs est de 1,11 au plus.
- **exercice 7, br-ob** : confirmé et corrigé. La bonne option devient « branche parabolique de direction y = ax ». Le rapport des longueurs passe de 1,6 à 1,12 au plus.

**À discuter**
- **bac-2** : confirmé et corrigé. « change de sens » devient « change de signe ».
- **extremum-pari** : non corrigé. Les justifications dans les options sont un choix de rédaction, sans indice de forme mesuré.
- **tangente-eq** : écarté après capture. La tangente n'est pas tracée avant la réponse, et la courbe coupe l'axe des ordonnées en 3 : l'ordonnée à l'origine de la tangente (6) ne s'y lit pas.
- **exercice 1, |x − a|** : confirmé et corrigé. Le leurre devient « dérivable en a : tangente horizontale ». Sur 485 tirages, la bonne option n'est jamais la plus longue.

**Contrôles du correcteur sur 46e0be0** : tous les contrôles du skill `lecon-pilote` passent.
- `next build` : vert à la deuxième tentative. Le premier échec venait du chargeur de police ; la cause n'est pas élucidée.
- pilotes-parcours : 35/35 à 1280 et à 390.
- pilotes-fuites : 0.
- pilotes-regles : vert.
- pilotes-exercices : 2 100 tirages, aucun défaut.
- Captures d'exercices : 0 défaut.
- jetons, contrastes, tsc, catalogue `--strict`, typographie : verts.

**Non vérifié**
- L'exercice 4 en mode noext à l'écran (vérifié par comptage seulement).
- Les bandes de mouvement.
- Le thème sombre.
