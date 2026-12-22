# Relecture : `rlc-libre`

- Commit relu : `ab39db91` (`origin/claude/vibrant-fermi-v1lxj5`)
- Relecture à l’aveugle : aucun rapport de `docs/revue-externe/rapports/` propre à `rlc-libre`, aucun rapport `neon-*`, rien dans `docs/revue-externe/etalon/` et aucune branche `antigravity/correction-*` n’ont été ouverts.
- Captures : 1280×800 (`--mauvaise`, avec bandes de mouvement) et 390×844 (`--sans-bandes`), thème clair, sous `npx next dev`.
- Contrôles exécutés : `pilotes-fuites-ecran.mjs --pilote rlc-libre --detail` (`0 signalement(s) (plafond 0) · 23 question(s) lue(s) sur 35 étapes`), `pilotes-captures.mjs` (35/35 étapes, 0 blocage, 0 erreur de page à 1280 px et à 390 px), contrôle de style (0 hit), vérification numérique des valeurs physiques et des énoncés/notations des sujets 2020, 2022, 2023, 2024 et 2025 dans `docs/sujets/pc/rlc-serie.md`, test aléatoire des 7 gabarits d’exercices (`exercices/rlc-libre.js`, 200 tirages par gabarit, 0 plantage) et contrôle des longueurs rendues des options.

## Bloquant

- `exercice 1` (`rlc-periode`, `web/src/components/pilote/exercices/rlc-libre.js` l. 128) : la question 2 écrit « et la période est de `${nT}` divisions », donnant en clair la lecture graphique que l’élève doit faire sur l’oscillogramme tracé (`figureU`, 10 divisions, `f(x) = 1.8 * cos(2πx/nT)`). Correction : retirer « et la période est de `${nT}` divisions » de l’énoncé de la question 2.

## À corriger

- `exercice 3` (`rlc-equation`, `web/src/components/pilote/exercices/rlc-libre.js` l. 170 et 184) : deux étiquettes `erreur` émises par les pièges de la question 2 (`"racine prise pour le coefficient"` et `"préfixe non converti"`, relevées dès `seed 1`) manquent dans `ex.erreurs` (l. 170). Correction : ajouter ces deux chaînes au tableau `erreurs` de `rlc-equation`.
- `pseudo-pari` (`web/src/components/pilote/rlc-libre-moteur.js` l. 237 ; capture `1280/16-pseudo-pari-avant.png`) : bien qu’il s’agisse d’un pari (`BET`), l’option juste est la seule à invoquer l’examen (« voisine de T₀ : au bac on prend T ≈ T₀ »), ce qui la trahit par le registre de langue. Correction : retirer « : au bac on prend T ≈ T₀ » de l’option et réserver cette précision à `apres`.
- `bac`, `bac-C`, `bac-Em` (`web/src/components/pilote/rlc-libre-scenes-b.js` l. 103–105 et 176–185 ; captures `1280/26-bac-avant.png`, `28-bac-C-avant.png`, `29-bac-Em-avant.png`) : la figure 4 du sujet 2023 remplace le coin en L de deux flèches d’une division chacune (`docs/sujets/pc/rlc-serie.md` l. 811–821) par un encadré flottant « 5V / 0,5 ms » en haut à droite ; en outre, l’étiquette verticale est `"u_{C}"` (droit, sans unité), et les repères `0` et `t (ms)` manquent. Correction : tracer le coin en L d’une division sur la grille (`5 V` vertical, `0,5 ms` horizontal), écrire `*u*_{C} (V)` et ajouter `0` et `*t* (ms)`.
- `bac-2a`, `bac-2b`, `bac-2c` (`web/src/components/pilote/rlc-libre-scenes-b.js` l. 191–199 ; captures `1280/30-bac-2a-avant.png`, `32-bac-2c-avant.png`) : la figure 3 du sujet 2025 omet l’étiquette `*t*` sur l’axe horizontal (présente sur l’original, `docs/sujets/pc/rlc-serie.md` l. 519). Correction : ajouter l’étiquette `*t*` au bout de l’axe des abscisses.
- `regimes` (`web/src/components/pilote/rlc-libre-moteur.js` l. 436 ; captures `1280/17-regimes-fin.png`, `390/17-regimes-fin.png`) : la ligne de suivi `ks.map(...).join(' ')` affiche `✓ R ✓ L ✓ C.` de façon trop serrée entre chaque lettre et la coche suivante. Correction : espacer ou séparer les trois repères (par exemple `join(' · ')`).
- `exercice 2` (`rlc-montage`, `web/src/components/pilote/exercices/rlc-libre.js` l. 88) : le commentaire du cas `"para"` parle d’un « second condensateur » alors que le circuit dessiné n’en comporte qu’un (en parallèle de la bobine ; le tracé SVG est correct). Correction : corriger le commentaire en « le condensateur est branché aux bornes de la bobine ».

## À discuter

- `phase` (`web/src/components/pilote/rlc-libre-moteur.js` l. 191 ; `rlc-libre-scenes-d.js` l. 41–43 ; capture `1280/11-phase-avant.png`) : tant que `ic: 0` masque la courbe de `i`, un large vide sépare la courbe de `u_C` (`UB = 510`) et l’axe gradué `t (ms)` (`IB = 650`). Correction : déplacer la graduation de `t` juste sous `UB` quand `ic === 0`, ou graduer aussi la ligne `u_C = 0`.
- `energie-quart` (`web/src/components/pilote/rlc-libre-moteur.js` l. 139 ; capture `1280/05-energie-quart-avant.png`) : la barre `E_e` est affichée sans nombre (`bv: 0`) et sans échelle de fond, ce qui n’apporte pas de lecture chiffrée avant la question. Correction : soit masquer les barres avant la réponse (`bar: 0`), soit graduer le cadre à 200 µJ.
- `fin` (`web/src/components/pilote/rlc-libre-scenes-c.js` l. 36 ; capture `1280/35-fin-entree.png`) : sur la ligne 4 (« `E_e a pour période T₀/2.` »), l’indice `0` de `T₀` frôle la barre oblique `/`. Correction : écrire `*T*_{0} / 2` avec une espace ou `÷ 2`.
- `sav-test` (`web/src/components/pilote/rlc-libre-moteur.js` l. 103 ; capture `1280/01-sav-test-avant.png`) : le cercle du générateur reste vide (ni lettre `G`/`E`, ni flèche) à l’étape 1. Correction : afficher le symbole du générateur (`G` ou `E`) dès cette étape.

## Décompte

- Bloquant : 1
- À corriger : 6
- À discuter : 4
- Total : 11

## Ce que je n’ai pas vérifié

- Non lancés sous Windows : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs` et `web/scripts/pilotes-exercices.mjs`.
- Non exécutés pendant le lot : `npx next build`, `npx tsc --noEmit`, `token-gate.mjs`, `contrast-gate.mjs`, `syntaxe-vieux-moteurs.mjs`, `liens-fichiers.mjs`, thème sombre, et captures de la page `/exercices` (les 7 gabarits ont été testés en script Node sur 200 tirages chacun).
- La bande `02-decharge-pari-revelation-bande.png` s’arrête à 1,5 s pendant la bascule de `K` (`900 ms`) et l’élargissement de l’axe (`700 ms`), avant le tracé de `u_C(t)` ; l’état final a été contrôlé sur `02-decharge-pari-apres.png` (et la cohérence des valeurs dans `rlc-libre-outils.js`).
- Sur les 1280 px, `35-fin-entree.png` affiche « 0 sur 23 » parce que `--mauvaise` répond faux au premier essai ; à 390 px (sans `--mauvaise`), `35-fin-entree.png` affiche bien « 23 sur 23 ».
- Les décalages d’en-tête collant visibles sur les captures `fullPage: true` à 390×844 relèvent de l’artefact Chromium sur `position: sticky`, non d’un défaut propre à `rlc-libre`.
