# Relecture à l’aveugle : `ressort-incline`

Route : `/pilote/ressort-incline` et `/pilote/ressort-incline/exercices`. Base : commit `e75793a`.

**Aucun défaut bloquant ni à corriger** relevé sur le fond scientifique, les clés de réponse, l’absence de fuite avant question, les animations ou le rendu à 390 px et 1280 px. Tous les calculs du moteur (`ressort-incline-outils.js`, `ressort-incline-moteur.js`) et des 7 gabarits (`exercices/ressort-incline.js`, vérifiés sur 50 tirages par gabarit) sont exacts. Trois points mineurs restent à discuter.

## Outils lancés (résumé en une ligne)

- `pilotes-fuites --pilote ressort-incline --detail` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses --pilote ressort-incline` : 0 signalement R2 à R5 (plafond 0), R1×2 pour information (détail ci-dessous).
- `pilotes-fuites-ecran --pilote ressort-incline` : 0 signalement E1/E2 (plafond 0), 20 questions lues sur 32 étapes.
- `pilotes-mouvement --pilote ressort-incline` : 32 étapes, 1 défaut (`chargement` : avertissement d’hydratation React propre à `next dev`, aucune erreur d’animation ni de scène).
- `pilotes-captures --pilote ressort-incline` : 32 étapes sur 32, 133 images à 1280×800 et 133 images à 390×844 (thème clair).
- `pilotes-exercices-captures --pilote ressort-incline` : 14 tirages (7 exercices) à 390×844 et 7 tirages à 1280×800, 0 défaut mesuré.

## Bloquant

Aucun.

## À corriger

Aucun.

## À discuter

1. **`ed` et exercice 2 (`ri-ed`, questions b et c)** — *Option juste à l’intersection des deux leurres (signalement R1×2).* Dans [`ressort-incline-moteur.js`](../../../web/src/components/pilote/ressort-incline-moteur.js#L168-L171), la bonne option `m·g − K·(Δℓ₀ + z)` partage `m·g −` avec `m·g − K·z` et `K·(Δℓ₀ + z)` avec `−K·(Δℓ₀ + z)` ; de même dans [`exercices/ressort-incline.js`](../../../web/src/components/pilote/exercices/ressort-incline.js#L163-L164), la bonne réponse de la question b (`±m g sin α`) est la plus proche des deux leurres sur 73 % des tirages (quand `α ≠ 90°`) et celle de la question c (`−K x`) l’est sur 100 % des tirages (entre `K x` et `−K x ± m g sin α`). *Correction :* si l’on veut réduire l’indice structurel, remplacer l’un des deux leurres par une erreur combinée ou de facteur (ex. `m·g + K·(Δℓ₀ + z)` ou `K·(Δℓ₀ + z) − m·g` dans `ed`, et `−K·(x + Δℓ₀)` dans `ri-ed` c) tout en gardant des pièges plausibles.
2. **`sm24-c` / `sm24-d`** — *Graduations chiffrées clairsemées sur l’axe du temps.* Dans [`ressort-incline-scenes-b.js`](../../../web/src/components/pilote/ressort-incline-scenes-b.js#L62), l’axe `t` va jusqu’à `0,54 s` mais seules `0,1` et `0,2` sont chiffrées (`lu: [[0.1, "0,1"], [0.2, "0,2"]]`) ; la période `T₀ = 0,4 s` reste lisible au quadrillage (`gu = 0,02 s`, retour à `0,158` en descendant au 4e bloc de 5 carreaux). *Correction :* ajouter les graduations `0,3` et `0,4` (et `0,5`) si le schéma n’est pas tenu de recopier strictement les seuls repères de la figure 5 du sujet.
3. **`bac-redige`** — *Angle `α` supérieur à 45° face à la verticale.* Dans [`ressort-incline-moteur.js`](../../../web/src/components/pilote/ressort-incline-moteur.js#L388), `al: 32` place la tige à 32° de l’horizontale, donc à 58° de la verticale alors que l’arc `α` est tracé depuis la verticale ; le calcul interne (`dl` avec `sin 32° = cos 58°`) et les projections en `cos α` restent cohérents avec la figure, sans valeur numérique imposée pour `α`. *Correction :* passer `al` autour de `55`–`60` pour que l’angle `α` tracé depuis la verticale paraisse plus fermé (inférieur à 45°).

## Ce que je n’ai pas pu vérifier

- Avertissement d’hydratation React signalé par `pilotes-mouvement` à `chargement` (lié au mode développement `next dev`, non testé en build de production).
- La fin de l’étirement de la corde sur `28-sm25-c-fin.png` (`sm25-c` et `sm25-d`) : la capture est prise avant l’aboutissement de l’animation de `1600 ms`, mais `27-sm25-b-revelation-bande.png` confirme que le jeu `saut` s’étire fluidement jusqu’à la cible.
- La conformité mot pour mot des énoncés et figures cités (`SM 2024 N`, `SM 2017 R`, `SM 2025 N`, `SM 2018 N`) par rapport aux scans officiels (hors portée de cette relecture à l’aveugle).
- Le thème sombre, les navigateurs hors Chromium et les écrans réels hors 390×844 et 1280×800.

## Décompte

- Bloquant : **0**
- À corriger : **0**
- À discuter : **3**
- Total : **3**
