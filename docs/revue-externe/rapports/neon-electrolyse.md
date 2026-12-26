# Relecture à l’aveugle : `electrolyse`

- **Route** : `/pilote/electrolyse` et `/pilote/electrolyse/exercices`
- **Commit relu** : `0a22961` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Écrans regardés** : `1280×800` et `390×844` (thème clair), sous `npx next dev` (port `3001`)
- **Décompte** : **0 bloquant · 5 à corriger · 5 à discuter** (total : 10)

## Vérifications automatiques (résumé)

- `pilotes-fuites.mjs --pilote electrolyse` : 0 signalement (plafond 0).
- `pilotes-fuites-ecran.mjs --pilote electrolyse` : 0 signalement E1/E2 sur 25 questions lues / 39 étapes (plafond 0).
- `pilotes-exercices-ruses.mjs --pilote electrolyse` : 0 signalement R2–R5, 0 info R1 (plafond 0).
- `pilotes-mouvement.mjs --pilote electrolyse` : 39 étapes, 1 avertissement d’hydratation React au `chargement` sous `next dev` (non vérifié sous `next start`).
- `pilotes-captures.mjs` (1280×800 et 390×844, 39/39 étapes, 175 images par format) : 0 blocage, 0 erreur de page.
- `pilotes-exercices-captures.mjs` (390×844 × 2 tirages, 1280×800 × 1 tirage, 10/10 exercices) : 0 défaut mesuré, 0 erreur de page.
- **Audit Node indépendant** (`electrolyse-outils.js`, `CALC`, `exercices/electrolyse.js`) : toutes les valeurs de la leçon et des 5 sujets du bac recalculées (écarts ≤ 0,06 % ; `PC 2022 N` Q2.1 = A et Q2.2 = B confirmés), 5 pièges `CALC` et parseur d’unités testés (aucun piège accepté, arrondis à 2 et 3 chiffres significatifs acceptés), **300 tirages × 10 gabarits** (0 `NaN`/`undefined`, 0 doublon d’option, 0 mauvaise clé, 0 paire halogénure interdite, 0 tirage des nombres de 2018 N, 0 piège accepté, 0 concentration finale négative ; `ely-faraday` : 0 rejet de pente par deux points sur 300 tirages, écart max 1,42 % pour une tolérance de 4 %).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

### 1. Promesse de saut non branchée à `sav-anode`
- **Étape / lieu** : `sav-anode` (`web/src/components/pilote/electrolyse-moteur.js` l. 94, 98–102 ; `web/src/app/pilote/electrolyse/electrolyse.css` l. 12).
- **Preuve** : L’étape `sav-anode` annonce « Avant de répondre, un rappel : juste du premier coup, tu passes à la suite. » et `electrolyse.css` définit la classe `.el-saut`, mais `electrolyse-moteur.js` ne contient ni bouton `data-aller` ni écouteur `surSaut` (une réponse juste au premier coup n’affiche aucun bouton pour sauter `sav-faraday`).
- **Correctif** : Ajouter le bouton `.el-saut` (`data-aller="retourner-pari"` ou vers la cible voulue) et son écouteur `surSaut`, ou retirer la promesse « juste du premier coup, tu passes à la suite ».

### 2. Variable brute `V_m` affichée avec un tiret bas dans les rétroactions `CALC`
- **Étapes / lieu** : `volume-gaz`, `bac15-volume` (`web/src/components/pilote/electrolyse-moteur.js` l. 718, 719, 722, 753, 755).
- **Preuve** : `electrolyse-moteur.js` n’applique que `pct()` (pas de mise en indice `ix()`), donc les chaînes `"On multiplie par V_m : V = n·V_m, avec V_m en L·mol⁻¹."` (l. 718), `"…par V_m."` (l. 719, 753), `"…Puis V = n·V_m."` (l. 722, 755) affichent `V_m` littéralement avec un tiret bas.
- **Correctif** : Remplacer `V_m` par `<i>V</i><sub>m</sub>` dans les messages `CALC` des lignes 718, 719, 722, 753 et 755.

### 3. Accolades parasites autour de la constante `FARADAY` (`\${...}$`)
- **Exercices / lieu** : `ely-masse`, `ely-duree-intensite`, `ely-volume`, `ely-solution`, `ely-demo` (`web/src/components/pilote/exercices/electrolyse.js` l. 28).
- **Preuve** : ``const FARADAY = `\${F=${FTEX}\\ ${m("C\\cdot mol^{-1}")}}$`;`` génère `${F=9{,}65\cdot10^{4}\ \mathrm{C\cdot mol^{-1}}}$` sur 300/300 tirages des cinq gabarits concernés. KaTeX l’accepte aujourd’hui comme groupe `{…}` (`ex07-t1-enonce.png`), mais l’échappement `\$` reste fragile pour tout parseur ou export LaTeX.
- **Correctif** : Remplacer `\${` par `$` et retirer la seconde accolade fermante inutile à la ligne 28.

### 4. Nombres écrits à la main dans les rétroactions `CALC`, les cartes et l’échelle
- **Étapes / lieux** : `bac22n-num`, `bac22r-duree`, `bac15-volume`, `force` (`web/src/components/pilote/electrolyse-moteur.js` l. 729, 742, 752 ; `web/src/components/pilote/electrolyse-scenes-b.js` l. 96, 101, 106, 111, 116, 161, 164).
- **Preuve** :
  - `electrolyse-moteur.js` écrit en dur `"2 h = 7 200 s"` (l. 729), `"I = 50 mA = 0,050 A."` (l. 742) et `"25 min = 1 500 s"` (l. 752) au lieu de formater depuis `C22`, `R22` et `S15`.
  - `electrolyse-scenes-b.js` écrit en dur `"1F = 9,65.10^{4} C.mol^{−1}"` (l. 96, 101), `"C₁ = 1,8.10⁻²"` / `"C₂ = 3.10⁻²"` (l. 106), `"ℱ = 9,65.10^{4}"` (l. 111), `"Δt = 3600 s"` / `"F = 9,65.10^{4}"` (l. 116), ainsi que `Math.log10(5e36)` et `"*K* = 5·10^{36}"` sur l’échelle (l. 161, 164).
- **Correctif** : Dériver tous ces nombres de `electrolyse-outils.js` (`C22`, `R22`, `N11`, `S15`, `P18` et une constante `K_ZNCU = 5e36`).

### 5. Chevauchements graphiques sur `tension-pari`, `eau-pari` et `bac22r-schema`
- **Étapes / lieu** : `tension-pari`, `eau-pari`, `bac22r-schema` (`web/src/components/pilote/electrolyse-scenes-a.js` l. 125, 138, 240, 267).
- **Preuve** :
  - Sur `20-tension-pari-apres.png` (1280×800 et 390×844), un disque électron `⊖` traverse la bordure droite du rectangle de résistance `rsG` (`x = 580..656`, `y = 180..220`) parce que le masque l. 240 ne cache les électrons que derrière le générateur (`|x - 500| < 70`).
  - Sur `12-eau-pari-apres.png` et `32-bac22r-schema-apres.png` (1280×800 et 390×844), les étiquettes gazeuses `O₂`, `H₂` et `Cl₂` (`y = 370`, l. 138) sont barrées par le trait horizontal de surface du liquide (`y = 320 + 280 × 0,16 = 364,8`).
- **Correctif** : Masquer les électrons quand `p.rs` est actif et que `x` recouvre `[580, 656]` (l. 240), et relever `bulT` vers `y = 344` au-dessus de la surface du liquide (l. 138).

## À discuter

### 1. Option juste seule justifiée au pari `anode-pari`
- **Étape / lieu** : `anode-pari` (`web/src/components/pilote/electrolyse-moteur.js` l. 172–176).
- **Preuve** : Seule la bonne option (`l’anode, car on y perd des e⁻`) porte un motif explicatif (`car…`), tandis que la troisième option (`l’une ou l’autre, au hasard`) est caricaturale (non signalée par `pilotes-fuites` car c’est un pari `BET`).
- **Piste** : Donner la même forme aux trois options (`l’anode, car…` / `la cathode, car…` / sans « au hasard »).

### 2. Règle CSS `.el-copie` dupliquée
- **Lieu** : `web/src/app/pilote/electrolyse/electrolyse.css` l. 34 et 62.
- **Preuve** : Les deux lignes définissent exactement le même bloc `.pilote[data-pilote="electrolyse"] .el-copie`.
- **Piste** : Supprimer le doublon de la ligne 62.

### 3. Étiquette d’erreur imprécise dans `ely-equations` et unité/ponctuation dans `ely-solution` et `ely-idees`
- **Exercices / lieu** : `web/src/components/pilote/exercices/electrolyse.js` l. 196, 369, 510.
- **Preuve** :
  - l. 196 (`ely-equations`) étiquette `E.EAU` (« le métal supposé réagir à la place de l’eau ») sur le leurre `red(a)` (`Cu²⁺ + 2 e⁻ ⇄ Cu`, qui est la réduction cathodique et non une oxydation du métal à l’anode).
  - l. 369 (`ely-solution`) affiche l’unité `mol/L` près du champ de saisie alors que l’énoncé écrit `mol·L⁻¹` (`ex07-t1-enonce.png`).
  - l. 510 (`ely-idees`) remplace `…` par ` : `, ce qui produit par exemple « Une électrolyse est une transformation : forcée, à contre-sens de son évolution spontanée. ».
- **Piste** : Aligner l’étiquette l. 196 sur `E.OXR`, unifier l’unité en `mol·L⁻¹` l. 369 et supprimer les deux-points superflus l. 510.

### 4. Proximité entre `générateur` et le sous-titre sur `retourner-pari`
- **Étape / lieu** : `retourner-pari` (`web/src/components/pilote/electrolyse-scenes-a.js` l. 103).
- **Preuve** : Sur `01-retourner-pari-apres.png` (1280×800 et 390×844), le mot `générateur` (`y = 136`) est assez proche du sous-titre `la résistance fait place à un générateur` (`y = 92`), qui reprend le même mot.
- **Piste** : Retirer le doublon ou descendre légèrement le circuit de 12 px.

### 5. Tableau compact et zéros finaux tronqués dans `ely-faraday`
- **Exercice / lieu** : `ely-faraday` (`web/src/components/pilote/exercices/electrolyse.js` l. 393, 402, 404).
- **Preuve** : Sur `ex08-t1-enonce.png` (390×844), le tableau `Q (C) m (g)` est serré sans bordures ni espacement entre colonnes, et `String(mm)` retire le zéro final significatif (`0,13` au lieu de `0,130` pour `toPrecision(3)`).
- **Piste** : Formater les masses à 3 décimales (`toFixed(3)` ou `toFixed(4)`) et ajouter un espacement de cellules au tableau.

## Ce que je n’ai pas pu vérifier

- Le comportement en build de production (`npx next start`) : l’avertissement d’hydratation React au `chargement` a été observé uniquement sous `npx next dev`.
- Les scans d’origine externes (AlloSchool) et la page Wikipédia citée : les citations ont été comparées aux transcriptions présentes dans le dépôt (`docs/sujets/pc/electrolyse.md`, `docs/sujets/_incoming/pc-spc-2022-r.md`, `pc-2011-n.md`, `pc-2015-n.md`).
- Le thème sombre et l’ensemble des bandes de mouvement hors points clés ouverts (`08-ions-sens-revelation-bande.png`).
