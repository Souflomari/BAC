# Relecture à l’aveugle : `piles`

- **Route** : `/pilote/piles` et `/pilote/piles/exercices`
- **Commit relu** : `0a22961` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Écrans regardés** : `1280×800` et `390×844` (thème clair), sous `npx next dev` (port `3001`)
- **Décompte** : **0 bloquant · 3 à corriger · 4 à discuter** (total : 7)

## Vérifications automatiques (résumé)

- `pilotes-fuites.mjs --pilote piles` : 0 signalement (plafond 0).
- `pilotes-fuites-ecran.mjs --pilote piles` : 0 signalement E1/E2 sur 21 questions lues / 38 étapes (plafond 0).
- `pilotes-exercices-ruses.mjs --pilote piles` : 0 signalement R2–R5 (plafond 0) ; info R1 × 3 sur `pil-idees` (questions a, b, c selon tirage : « Pour mesurer la f.é.m. d’une pile, on branche… » — l’option la plus proche des autres est la bonne).
- `pilotes-mouvement.mjs --pilote piles` : 38 étapes, 1 avertissement d’hydratation React au `chargement` sous `next dev` (non reproduit ni vérifié sous `next start`).
- `pilotes-captures.mjs` (1280×800 et 390×844, 38/38 étapes, 166 images par format) : 0 blocage, 0 erreur de page.
- `pilotes-exercices-captures.mjs` (390×844 × 2 tirages, 1280×800 × 1 tirage, 8/8 exercices) : 0 défaut mesuré, 0 erreur de page.
- **Audit Node indépendant** (`piles-outils.js`, `CALC`, `exercices/piles.js`) : toutes les valeurs de la leçon et des 5 sujets du bac recalculées (écarts ≤ 0,06 %, tous dans les tolérances), 7 pièges `CALC` et parseur d’unités testés (aucun piège accepté, arrondis à 2 et 3 chiffres significatifs acceptés), **300 tirages × 8 gabarits** (0 `NaN`/`undefined`, 0 doublon d’option, 0 mauvaise clé, 0 paire `Zn-Cr`, 0 tirage des nombres de 2012 N en `pil-sens`, 0 piège accepté dans la tolérance, 0 erreur d’arrondi avec `=` dans les corrections).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

### 1. Nombres écrits à la main dans le moteur et les cartes de scène
- **Étapes / lieux** : `piles-moteur.js` l. 33, 624, 627, 638, 645, 647, 653, 662–664 ; `piles-scenes-b.js` l. 56, 66, 71 (`bac24-num`, `bac21-duree`, `bac21-conc`, `bac17-charge`, `bac-redige`).
- **Preuve** :
  - `web/src/components/pilote/piles-moteur.js` l. 33 écrit `kCu = "5·10<sup>36</sup>"` en dur au lieu de dériver de `K.znCu` (contrairement à `kNi` calculé depuis `K.znNi` sur la même ligne).
  - Les messages `CALC` des lignes 624, 627, 638, 645, 647, 653, 662, 663, 664 écrivent en dur `10 min = 600 s`, `500 mA = 0,500 A`, `60 mA = 0,060 A`, `0,22 mol·L⁻¹`, `0,2 mol·L⁻¹`, `600 mL`, `0,65 à 0,16 mol·L⁻¹`, `0,16 mol·L⁻¹` et `65 mL = 0,065 L` au lieu de formater depuis `B24`, `B21` et `B17`.
  - `web/src/components/pilote/piles-scenes-b.js` l. 56, 66, 71 écrit en dur `"1F = 9,65.10^{4} C.mol^{−1}"`, `"[Cu^{2+}]_{i} = 6,5.10^{−1} mol.L^{−1}"`, `"[Cu^{2+}]_{i} = [Zn^{2+}]_{i} = 10^{−2} mol.L^{−1}"` et `"*K* = 5.10^{36}"` au lieu de formater depuis `B24.F`, `B17.F`, `B17.ci`, `B12.c`, `B12.F` et `K.znCu`.
- **Correctif** : Formater tous ces nombres depuis `piles-outils.js` (`K`, `B24`, `B21`, `B17`, `B12`) pour supprimer les doublons manuels.

### 2. Accolades parasites autour d’équations LaTeX (`\${...}$`)
- **Exercice / lieu** : `pil-sens` et constante `FARADAY` (`web/src/components/pilote/exercices/piles.js` l. 82, 131).
- **Preuve** :
  - l. 82 : ``const FARADAY = `\${F=${FTEX}\\ ${m("C\\cdot mol^{-1}")}}$`;`` produit `${F=9{,}65\cdot10^{4}\ \mathrm{C\cdot mol^{-1}}}$` (testé en Node).
  - l. 131 : ``Sa constante d’équilibre vaut \${K=${Ktex}}$`` produit `${K=5\cdot10^{36}}$` (testé en Node).
  - KaTeX tolère aujourd’hui ce groupe `{…}` en mode mathématique (rendu propre sur `ex01-t1-enonce.png` et `ex05-t1-enonce.png` à 390 px), mais la coquille `\$` reste fragile pour tout outil de lecture ou d’export du LaTeX.
- **Correctif** : Remplacer `\${` par `$` et retirer la seconde accolade fermante inutile aux lignes 82 et 131.

### 3. Couleur inversée pour les électrons `e⁻` à l’étape `retour`
- **Étape / lieu** : `retour` (`web/src/components/pilote/piles-scenes-a.js` l. 167–170).
- **Preuve** : Dans toute la leçon (`sens`, `courant-pari`, `pole`, `renverser-pari`, captures `14-renverser-pari-apres.png`), le rouge signal (`k-a` / `s-a`) est réservé au courant *I* et les électrons `e⁻` sont en noir (`k-ink` / `s-ink`). À l’étape `retour` (`37-retour-apres.png` à 1280 et 390 px), les deux flèches de `e⁻` et leurs étiquettes sont dessinées en rouge signal (`k-a`, `s-a`), ce qui casse la convention couleur établie plus tôt.
- **Correctif** : Passer les deux flèches et étiquettes `e⁻` de la scène `retour` en noir (`k-ink`, `s-ink`, marqueur `piarw`).

## À discuter

### 1. Ions du pont salin placés du mauvais côté avant réponse à `pont` et `pont-sens`
- **Étapes / lieu** : `pont`, `pont-sens` (`web/src/components/pilote/piles-scenes-a.js` l. 213–217).
- **Preuve** : Sur `07-pont-apres.png` et `09-pont-sens-avant.png`, `K⁺` est dessiné à gauche (vers le zinc) et `NO₃⁻` à droite (vers le cuivre), puis la bande `09-pont-sens-revelation-bande.png` les efface entre 0,3 s et 0,6 s avant de les échanger (`NO₃⁻ ← → K⁺`). Le choix est volontaire et documenté en commentaire pour ne pas souffler la réponse, mais montre brièvement une disposition inversée avant l’action.
- **Piste** : Empiler ou centrer les deux noms d’ions au milieu du pont avant révélation, puis les écarter chacun vers son compartiment.

### 2. Saut d’unité implicite dans la correction de `pil-masse`
- **Exercice / lieu** : `pil-masse` (`web/src/components/pilote/exercices/piles.js` l. 304).
- **Preuve** : La capture `ex05-t1-correction.png` (390 px) affiche `Δm = +n(Ag) M(Ag)` puis directement `Δm ≈ +151 mg` (pour `n ≈ 1,40 × 10⁻³ mol` et `M = 108 g·mol⁻¹`, soit `0,151 g`). C’est physiquement exact, mais sans ligne intermédiaire en grammes ni mention du `× 1 000`, un élève en difficulté peut se tromper d’unité.
- **Piste** : Ajouter la conversion explicite (`= +0,151 g ≈ +151 mg` ou `× 10^3` vers les milligrammes).

### 3. Écart entre commentaire (`8,70`) et valeur de référence (`8,71`) pour `B24.dm`
- **Lieu** : `web/src/components/pilote/piles-outils.js` l. 53 et 84.
- **Preuve** : `0,5 × 600 × 56 / (2 × 96 500) = 0,0870466… g`, qui s’arrondit à `8,70 × 10⁻² g` (comme écrit l. 53) ; `VERIF_DEFAUTS` l. 84 compare à `8.71e-2` (absorbé par la tolérance `rel = 0,006`). Sans effet à l’écran, où `sciH` / `sciF` affichent `8,7 × 10⁻² g` (`31-bac24-num-fin.png`).
- **Piste** : Aligner la référence de `VERIF_DEFAUTS` l. 84 sur `8.70e-2` (et la note correspondante dans le plan §8).

### 4. Écho lexical léger à l’étape `demi-pile`
- **Étape / lieu** : `demi-pile` (`web/src/components/pilote/piles-moteur.js` l. 150–156).
- **Preuve** : « Avec une lame d’argent, on prend une solution… » propose `d’ions argent Ag⁺`, `d’ions zinc Zn²⁺` et `d’ions cuivre Cu²⁺` (`05-demi-pile-avant.png`). La réponse est la seule à reprendre le mot « argent », même si ces leurres correspondent bien aux confusions de couples prévues par le plan.
- **Piste** : Garder en l’état si l’étape vise d’abord la définition de base (une question de mise en train), ou accepter ce rappel assumé.

## Ce que je n’ai pas pu vérifier

- Le comportement en build de production (`npx next start`) : l’avertissement d’hydratation React au `chargement` a été observé uniquement sous `npx next dev`.
- Les scans d’origine externes (AlloSchool) et les pages Wikipédia citées dans `piles-outils.js` : les citations ont été comparées aux transcriptions présentes dans le dépôt (`docs/sujets/_incoming/pc-spc-2024-r.md`, `pc-spc-2021-r.md`, `pc-2017-n.md`, `pc-2011-r.md`, `docs/sujets/pc/evolution-spontanee.md`).
- Le thème sombre et l’ensemble des bandes de mouvement étape par étape hors points clés ouverts.
