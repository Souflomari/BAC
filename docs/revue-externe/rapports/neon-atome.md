# Relecture : `atome`

Leçon : `/pilote/atome` (30 étapes) et `/pilote/atome/exercices` (6 gabarits).
Base : commit `e75793a`.

## Constats

### Erreurs de science et mauvaises réponses données pour justes

Aucune erreur de science ni mauvaise réponse donnée pour juste relevée sur les 30 étapes et les 6 gabarits vérifiés.

### Critiques

Aucun.

### Majeurs

Aucun.

### Mineurs

1. **Point décimal anglais dans la correction d’exercices (`nm`).**
   - **Preuve** : dans [`exercices/atome.js`](../../../web/src/components/pilote/exercices/atome.js#L177) (`at-planck`) et [`exercices/atome.js`](../../../web/src/components/pilote/exercices/atome.js#L205) (`at-transition`), la chaîne est construite avec `` `soit environ ${Number((lam * 1e9).toPrecision(3))} nm` `` et `` `soit environ ${Number(lam.toPrecision(3))} nm` ``, sans conversion du point en virgule. À l’écran (390 px, `ex03-t1-correction.png`, tirage `2607`), la correction affiche `soit environ 95.1 nm` au lieu de `95,1 nm`.
   - **Effet** : rupture typographique mineure avec le reste de la leçon et des formules KaTeX environnantes.

### À discuter

1. **Marge de lecture serrée pour la raie non-hydrogène `628 nm` dans `at-spectre`.**
   - **Preuve** : dans [`exercices/atome.js`](../../../web/src/components/pilote/exercices/atome.js#L285), la liste `autre` inclut `628` (nm). Avec la tolérance de lecture `±5 nm`, une lecture haute à `633 nm` donne `E = 1,96 eV` (contre `1,98 eV` pour `628 nm`), soit seulement `3,76 %` (`0,07 eV`) au-dessus de la raie visible de l’hydrogène `657 nm` (`1,89 eV`). La borne basse de `CL = 4 %` autour de `1,977 eV` vaut `1,898 eV` et exclut bien `1,890 eV`, mais l’écart visuel entre `1,96 eV` et `1,89 eV` reste étroit sur une graduation par pas de `10 nm`.

## Vérifications exécutées

- `pilotes-fuites.mjs` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses.mjs --detail` : 0 signalement R2 à R5 (plafond 0), 0 R1.
- `pilotes-fuites-ecran.mjs` : 0 signalement E1/E2 (plafond 0), 20 questions lues sur 30 étapes.
- `pilotes-mouvement.mjs` : 30 étapes, 1 défaut (`chargement`, avertissement d’hydratation React propre à `next dev`).
- `pilotes-captures.mjs` (1280×800 et 390×844, thème clair) : 30/30 étapes, 132 images par format.
- `pilotes-exercices-captures.mjs` : 12 tirages à 390×844 (2 par gabarit) et 6 à 1280×800 (1 par gabarit), 0 défaut mesuré.
- Audit indépendant sur 50 tirages par gabarit (`exercices/atome.js`) : 0 incohérence numérique ni fuite détectée.
- Calculs vérifiés indépendamment sur [`atome-outils.js`](../../../web/src/components/pilote/atome-outils.js) : `FORCES` (`8,2·10⁻⁸ N`, `3,6·10⁻⁴⁷ N`, rapport `2,3·10³⁹`), `NIV`, `D32` (`1,89 eV`, `3,03·10⁻¹⁹ J`, `657 nm`), `RAIES` (`657, 487, 435, 411 nm`), `P15` (`3,75·10⁻¹⁹ J`), `S13` (`10,21 eV`, `122 nm`, `489 nm → 2,54 eV`, transition `4-2`, barème `[1 ; 0,5 ; 0,75]`), `S17` (`3,14·10⁻¹⁹ J`, `1,96 eV`, `20,66 − 18,70`, voisin `1,92`, barème `[0,5 ; 0,5]`).
- Observations visuelles : captures clés vérifiées à 390 px (`01`, `02`, `03`, `05`, `09`, `11`, `12`, `13`, `14`, `15`, `17`, `19`, `20`, `21`, `22`, `23`, `24`, `25`, `26`, `27`, `28`, `29`, `30`), à 1280 px (`28`, `30`), bandes d’animation (`07-satellite`, `08-rampe`, `19-montee`, `20-absorption`, `29-retour`), et exercices `ex01`–`ex06` à 390 px (`ex06` aussi à 1280 px). À noter hors défaut : sur `28-bac-redige-fin.png` (390 px et 1280 px), la flèche rouge `5-2` est figée en cours de tracé au moment de la capture automatique (`kf` animé dans [`atome-moteur.js`](../../../web/src/components/pilote/atome-moteur.js#L382)), et vise bien les niveaux `20,66 eV → 18,70 eV` ([`atome-scenes-b.js`](../../../web/src/components/pilote/atome-scenes-b.js#L58)).

## Ce que je n’ai pas pu vérifier

- L’avertissement d’hydratation React à `chargement` (environnement `next dev`), non testé sur build de production.
- La conformité mot à mot des citations d’énoncés et des barèmes officiels (`PC 2015 N`, `SM 2013 R`, `SM 2017 N`) aux scans PDF originaux (hors périmètre de cette relecture à l’aveugle).
- Le thème sombre et l’ensemble des captures intermédiaires et bandes d’animation non listées ci-dessus.
- Les exercices `ex01` à `ex05` à 1280 px (inspectés à 390 px uniquement, `ex06` inspecté dans les deux formats).
- La fin complète du tracé de la flèche `5-2` sur `bac-redige` à l’écran (vérifiée dans le code, capturée en cours d’animation).

## Décompte

- Critiques : 0
- Majeurs : 0
- Mineurs : 1
- À discuter : 1
- Total (hors « À discuter ») : 1
