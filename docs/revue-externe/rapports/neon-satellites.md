# Relecture à l’aveugle — `satellites`

- **Commit relu** : `0a22961e873bfbdd7c7747aa57adc5007048a1ab` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Routes vérifiées** : `/pilote/satellites` (38 étapes, 1280×800 et 390×844, bandes de mouvement réel) et `/pilote/satellites/exercices` (8 gabarits, 390×844 et 1280×800, 400 graines par gabarit).
- **Contrôles automatiques (1 ligne chacun)** :
  - `pilotes-fuites.mjs --pilote satellites --detail` : 0 signalement (plafond 0).
  - `pilotes-fuites-ecran.mjs --pilote satellites --base http://localhost:3001 --detail` : 0 signalement E1/E2 sur 21 questions lues / 38 étapes (plafond 0).
  - `pilotes-exercices-ruses.mjs --pilote satellites` : 0 signalement R2 à R5 (plafond 0) ; info R1 × 1.
  - `pilotes-mouvement.mjs --pilote satellites --base http://localhost:3001` : 38 étapes parcourues sans blocage ; 1 avertissement d’hydratation React au `chargement` sous `next dev`.
  - Captures navigateur (`pilotes-captures.mjs`, `pilotes-exercices-captures.mjs`) : 38/38 étapes à 1280×800 et 390×844 (161 images chacune), 0 blocage, 0 erreur de page ; 8/8 exercices capturés à 390×844 (16 tirages) et 1280×800 (8 tirages), 0 erreur de page.
- **Vérification scientifique et sujets du bac** : constantes et formules de `web/src/components/pilote/satellites-outils.js` recalculées de façon indépendante (`GMT = 3,982·10¹⁴`, `SAV_AN = 2,0`, `V_RAS = 7900,2`, `CHUTE = 4,9`, `COURBURE = 4,89`, `ST.g = 8,66`, `G_PART = 88,55 %`, `T_ST = 92,69 min`, `PENTE_M = 5,98·10²⁴`, `UN.Tv = 6057,8 s`, `N25.m = 6,021·10²⁴ kg`, `R12.r = 7,790·10¹¹ m`, `R12.V = 13104`, `R12.MJ = 1,875·10²⁷ kg`, `N22.h2 = 3,590·10⁴ km`, aires de Kepler `0,2480` au périhélie et `0,2480` à l’aphélie, arguments `acos` du canon dans `[-1 ; 1]`, conversions de `lireGrandeur` testées sur 9 cas). Données et citations recoupées avec `docs/sujets/pc/chute-mouvements-plans.md` (PC 2025 N, PC 2022 N) et `docs/sujets/_incoming/pc-2012-r.md` (PC 2012 R). Sur 400 graines × 8 gabarits d’exercices : 0 `NaN`/`undefined`, 0 doublon d’option, 0 piège dans la tolérance de la réponse, 0 clé fausse, 0 altitude négative.

---

## Bloquant

Aucun défaut bloquant relevé.

---

## À corriger

1. **`fin`, `q1`, `q2`** (`web/src/components/pilote/satellites-moteur.js:46-57`, `web/src/components/pilote/satellites-scenes-b.js:44,56-57`, rendu via `setFx` dans `web/src/components/pilote/mouvement-plan-outils.js:170`) — L’espace suivant une variable en italique entourée d’astérisques est avalé dans les scènes SVG (`rpart`, `Ten s, ren m`, `Tet rdonnent` sur `38-fin-entree.png` à 1280 px et 390 px ; `vest constante`, `vconstante` sur `36-q1-apres.png` ; `rpart` sur `37-q2-apres.png`) et, à 390 px, les sous-titres des lignes 3 et 5 de `fin` effleurent le bord droit de l’écran (`38-fin-entree.png`). **Correction** : préserver l’espace en fin de fragment italique dans `setFx` (ou dans `FIN`/`QUIZ`) et raccourcir ou réduire légèrement les lignes 3 et 5 de `FIN` sur petit écran.
2. **`inverse-carre`** (`web/src/components/pilote/satellites-moteur.js:567`) — Le retour de piège écrit la valeur `400` à la main (`« Tu as pris *r* = 400 km, l’altitude. »`) au lieu de la tirer de `HSk` dans `satellites-outils.js`. **Correction** : remplacer `400` par `${HSk}`.
3. **`rayon`, `bac25-masse`** (`web/src/components/pilote/satellites-scenes-a.js:195`) — La pointe extérieure de la double flèche rouge `r` se termine contre le panneau solaire du satellite, qui la masque partiellement et fait ressembler la cote à une flèche simple vers le centre (constaté sur `07-rayon-apres.png` à 1280 px et 390 px, et `31-bac25-masse-fin.png` à 390 px). **Correction** : décaler davantage la cote `r` hors du panneau solaire (augmenter `dx`, `dy`) pour dégager ses deux pointes.

---

## À discuter

1. **`CALC` (classe `unite`)** (`web/src/components/pilote/satellites-moteur.js:594`, `web/src/app/pilote/satellites/satellites.css`) — La classe CSS `unite` appliquée au `<span>` de l’unité des champs de calcul n’est définie ni dans `satellites.css` ni dans `pilote.css` (le rendu reste lisible sur `23-droite-fin.png` et `31-bac25-masse-fin.png`). **Correction** : ajouter une règle `.unite` dédiée ou supprimer la classe inutilisée.
2. **`bac12-r`, `bac-redige`** (`web/src/components/pilote/satellites-moteur.js:459,473`) — Le glyphe Unicode `∛(` s’affiche légèrement serré devant les parenthèses sur `32-bac12-r-apres.png` et `35-bac-redige-fin.png`. **Correction** : utiliser un rendu KaTeX `\sqrt[3]{...}` si une racine cubique plus nette est souhaitée.
3. **`bac12-mj`** (`web/src/components/pilote/satellites-moteur.js:586`) — Le retour de calcul écrit `1,77 × 86 400` en dur (`1,77` est verbatim de PC 2012 R) alors que les autres valeurs proviennent de `R12`. **Correction** : remplacer `1,77` par `${fr(R12.TIj, 2)}` pour homogénéiser le bloc `CALC`.

---

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 3
- **Total** : 6

---

## Ce que je n’ai pas pu vérifier

- Les scans originaux externes des sujets PC 2025 N, PC 2022 N, PC 2012 R et PC 2010 R (recoupement effectué avec `docs/sujets/pc/chute-mouvements-plans.md` et `docs/sujets/_incoming/pc-2012-r.md`).
- L’état final de l’animation de `seconde` (le cliché `04-seconde-fin.png` est pris avant la fin de la transition `d: 2600` ms).
- La cause exacte de l’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` au `chargement` sous `next dev` (non rejoué sous `next start`).
