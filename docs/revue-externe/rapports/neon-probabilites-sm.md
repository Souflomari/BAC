# Relecture : `probabilites-sm`

Leçon : `/pilote/probabilites-sm` (30 étapes) et `/pilote/probabilites-sm/exercices` (5 gabarits).
Base : commit `e75793a`.

## Constats

### Erreurs de science et mauvaises réponses données pour justes

Aucune erreur de science ni mauvaise réponse donnée pour juste relevée sur les 30 étapes et les 5 gabarits vérifiés.

### Critiques

Aucun.

### Majeurs

1. **Étape `glisser` (`4/30`) : « Avancer pour moi » (`#psauto`) reste bloqué silencieusement si le trajet part de `−0,7` ou `−0,3` (flottant IEEE 754), et redémarre à chaque clic.**
   - **Preuve** : dans [`probabilites-sm-moteur.js`](../../../web/src/components/pilote/probabilites-sm-moteur.js#L336-L340), le gestionnaire de clic sur `#psauto` appelle `poserTout(sc, st, { x: v0, t: v0 })` puis `ctx.tween(sc, { x: 1.9, t: 1.9 }, 3200).then(() => { if (moi !== marche || !sl.isConnected || sc.p.x < 1.9) return; sl.value = 1.9; dire(1.9); fin(); ctx.memoriser(); })`.
   - En arithmétique flottante IEEE 754, l’interpolation `a + (b - a) * 1` de [`noyau.js`](../../../web/src/components/pilote/noyau.js#L323) renvoie **`1.8999999999999997`** (`1.9 − 2,22×10⁻¹⁶ < 1.9`) pour `v0 = -0.7` et `v0 = -0.3`. La condition `sc.p.x < 1.9` coupe donc l’exécution avant `fin()`.
   - De plus, `#psauto` n’est ni désactivé ni masqué pendant les `3200 ms` de l’animation : un nouveau clic incrémente `marche` et relance un trajet complet de `3200 ms` depuis la valeur arrondie du curseur.
   - **Vérification navigateur** :
     - Clic simple depuis `x = −1` (390×844, mouvement réel) : atteint `1.9`, masque `#psauto` et débloque `#next` en `3609 ms`.
     - Double clic (`0 ms` puis `900 ms`, 1280×800, mouvement réel) : à `900 ms`, `val = -0.8` ; `200 ms` après le second clic, `val = -0.7` ; à `+4200 ms` après le second clic (`6122 ms` écoulés), l’interface affiche `x = 1,9 : le total vaut 7/10.`, **mais `#psauto` reste visible (`hidden: false`) et `#next` reste désactivé (`nextDis: true`)**.
     - Effet de bord sur l’outillage : `pilotes-captures.mjs` (qui reclique un `.ctl-btn` actif toutes les `900 ms`) échoue sur `glisser (étape 4) : étape inachevée après 120 s`.
   - **Conséquence** : un élève qui place le curseur sur `−0,7` ou `−0,3` puis clique « Avancer pour moi » (ou qui double-clique ce bouton pendant son avance) voit l’animation atteindre `1,9` sans jamais débloquer « Suivant → ».

### Mineurs

1. **Indice structurel `R1` dans `avec-n` (forme `bloc`, question a).**
   - **Preuve** : dans [`exercices/probabilites-sm.js`](../../../web/src/components/pilote/exercices/probabilites-sm.js#L158) (`Combien d’ordres de sortie conviennent ?`), la bonne option `$(n - r + 1)!$` est signalée par `pilotes-exercices-ruses.mjs` (`R1`, 75 % des tirages, graine 10) : elle partage le facteur `$(n - r + 1)!$` avec `$r! \times (n - r + 1)!$` et la forme `$(n - …)!$` avec `$(n - r)!$`.
2. **Indice structurel `R1` dans `derniere-boule` (question a).**
   - **Preuve** : dans [`exercices/probabilites-sm.js`](../../../web/src/components/pilote/exercices/probabilites-sm.js#L195) (`Quelles valeurs X peut-elle prendre ?`), la bonne option `Les entiers de r à n` est signalée par `pilotes-exercices-ruses.mjs` (`R1`, 100 % des tirages, graine 1) : elle combine `de … à n` (partagé avec `Les entiers de 1 à n`) et `r` (partagé avec `Les entiers de 0 à r`).

### À discuter

1. **Révélation de `seul-traduire` (`26/30`) : boule `1` dessinée dans la case `…`.**
   - **Preuve** : dans [`probabilites-sm-moteur.js`](../../../web/src/components/pilote/probabilites-sm-moteur.js#L245) (`26-seul-traduire-revelation-bande.png`), le tableau `dans: ["", "3", "", "1", "2", "", ""]` place la boule `1` à l’intérieur de la case portant l’étiquette `…` située juste avant `k`. L’intention (« une des trois en `k`, les deux autres avant ») reste lisible, mais la case `…` peut légèrement surprendre.
2. **Étape `savoir` (`2/30`) : coïncidence `4/10` sur le diagramme de `Z`.**
   - **Preuve** : dans [`probabilites-sm-moteur.js`](../../../web/src/components/pilote/probabilites-sm-moteur.js#L141), la loi `Z` (reprise de la leçon `variable-aleatoire`) donne `p(Z ≤ 1) = 1/10 + 3/10 = 4/10`, qui est aussi la hauteur de la colonne `Z = 2` (`4/10`). Un élève peut obtenir la bonne réponse par erreur en lisant la colonne `2`.

## Vérifications exécutées

- `pilotes-fuites.mjs` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses.mjs --detail` : 0 signalement R2 à R5 (plafond 0), R1×2 (`avec-n` 75 %, `derniere-boule` 100 %).
- `pilotes-fuites-ecran.mjs` : 0 signalement E1/E2 (plafond 0), 13 questions lues sur 30 étapes, 2 info sur `rappel` (`étape 12`, étiquettes d’axe `0,8` / absence de `0,5` conformes à une lecture directe du saut).
- `pilotes-mouvement.mjs` : 30 étapes, 1 défaut (`chargement`, avertissement d’hydratation React propre à `next dev`).
- `pilotes-captures.mjs` (1280×800, thème clair) : échec à l’étape 4 (`glisser`, `étape inachevée après 120 s`, voir Majeur n° 1). Relancé avec `--etapes` : 26/30 étapes (5 à 30, 95 images) à 1280×800 et 29/30 étapes (1 à 3 et 5 à 30, 109 images) à 390×844.
- Sonde Playwright directe sur `glisser` (`étape 4`) : captures d’entrée et de fin à 390×844, mesure clic simple (`3609 ms`, OK) vs double clic (`900 ms`, bloqué avec `val = 1.9`, `#psauto` visible et `#next` désactivé).
- `pilotes-exercices-captures.mjs` : 10 tirages à 390×844 (2 par gabarit) et 5 à 1280×800 (1 par gabarit), 0 défaut mesuré.
- Audit indépendant sur [`probabilites-sm-outils.js`](../../../web/src/components/pilote/probabilites-sm-outils.js) (permutations énumérées pour 6 boules, fractions exactes SM 2010 R, SM 2017 R, SM 2018 R, SM 2019 R, énigme) et 50 tirages par gabarit sur [`exercices/probabilites-sm.js`](../../../web/src/components/pilote/exercices/probabilites-sm.js) : 0 erreur numérique ni fuite.
- Observations visuelles : étapes `01` à `30` clés à 390 px (dont `04-glisser`), `01` à `04`, `28` et `30` à 1280 px, bandes d’animation (`03-au-plus`, `06-cote`, `23-seul-suite`, `26-seul-traduire`), et exercices `ex01`–`ex05` à 390 px (`ex01` et `ex02` aussi à 1280 px).

## Ce que je n’ai pas pu vérifier

- L’avertissement d’hydratation React à `chargement` (environnement `next dev`), non testé sur build de production.
- La conformité mot à mot des citations d’énoncés et des barèmes (`SM 2010 R`, `SM 2017 R`, `SM 2018 R`, `SM 2019 R`) aux scans PDF originaux (hors périmètre de cette relecture à l’aveugle).
- Le thème sombre et l’ensemble des captures intermédiaires et bandes d’animation non listées ci-dessus.
- Les exercices `ex03` à `ex05` à 1280 px (inspectés à 390 px uniquement).

## Décompte

- Critiques : 0
- Majeurs : 1
- Mineurs : 2
- À discuter : 2
- Total (hors « À discuter ») : 3
