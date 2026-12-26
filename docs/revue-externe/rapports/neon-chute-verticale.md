# Relecture à l’aveugle — `chute-verticale`

- **Commit relu** : `0a22961e873bfbdd7c7747aa57adc5007048a1ab` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Routes vérifiées** : `/pilote/chute-verticale` (44 étapes, 1280×800 et 390×844, bandes de mouvement réel) et `/pilote/chute-verticale/exercices` (8 gabarits, 390×844 et 1280×800, 300 graines par gabarit).
- **Contrôles automatiques (1 ligne chacun)** :
  - `pilotes-fuites.mjs --pilote chute-verticale --detail` : 0 signalement (plafond 0).
  - `pilotes-fuites-ecran.mjs --pilote chute-verticale` : 0 signalement E1/E2 sur 31 questions lues / 44 étapes (plafond 0).
  - `pilotes-exercices-ruses.mjs --pilote chute-verticale` : 0 signalement R2 à R5 (plafond 0) ; info R1 × 1 sur `cv-ed` question a (graine 1).
  - `pilotes-mouvement.mjs` : 44 étapes parcourues sans blocage ; 1 avertissement d’hydratation React au `chargement` sous `next dev`.
  - Captures navigateur (`pilotes-captures.mjs`, `pilotes-exercices-captures.mjs`) : 44/44 étapes à 1280×800 et à 390×844, 0 blocage, 0 erreur de page ; 8/8 exercices capturés à 390×844 (16 tirages) et 1280×800 (8 tirages), 0 erreur de page.
- **Vérification scientifique et sujets du bac** : formules et valeurs de `web/src/components/pilote/chute-verticale-outils.js` recalculées de façon indépendante (`vVide(1500) = 173,21` → `620 km/h`, `vVide(3000) = 244,95` → `880 km/h`, `T_SOMMET = 0,8`, `H_SOMMET = 3,2`, `VL = 2`, `TAU = 0,2`, `V_A_TAU/VL = 63,21 %`, `EULER` à `dt = 0,05` : `0 ; 0,5 ; 0,875 ; 1,1563 ; 1,3672`, exact `1,2642`, écarts `[0,2358 ; 0,1029 ; 0,0485]`, `BAC24.rhoL = 1657,8`, `BAC18.a3 = 6,92648`, `BAC18.v4 = 0,1606324`, `BAC23.tau = 0,6667`, `vavant = -10`, `vapres = -9,67`, `BAC22.rhoR = 936`). Les données de `BAC24`, `BAC18`, `BAC23`, `BAC21` et `BAC22` concordent avec `docs/sujets/pc/chute-mouvements-plans.md`. Sur 300 graines × 8 gabarits d’exercices : 0 `NaN`/`undefined`, 0 doublon d’option, 0 piège égal à la réponse, 0 clé fausse.

---

## Bloquant

Aucun défaut bloquant relevé.

---

## À corriger

1. **`archimede`** (`web/src/components/pilote/chute-verticale-moteur.js:236`, `web/src/components/pilote/chute-verticale-scenes-b.js:81,86,90`) — `set:` n’est pas enveloppé dans `Q(...)` et omet `five: 0`, donc le trait vertical pointillé à `5τ = 1,0 s` hérité de `regimes` reste tracé et traverse la première lettre des étiquettes « sans Archimède » et « avec Archimède » (constaté sur `26-archimede-apres.png` à 1280 px et à 390 px). **Correction** : passer `set: Q({ jeu: 'arch', ... })` (ou ajouter `five: 0`) à l’étape `archimede`.
2. **`fin`** (`web/src/components/pilote/chute-verticale-moteur.js:44`, `web/src/components/pilote/chute-verticale-scenes-a.js:282`, rendu via `setFx` dans `web/src/components/pilote/mouvement-plan-outils.js:170`) — Sur l’écran de bilan (constaté à 1280 px et à 390 px sur `44-fin-entree.png`), l’espace suivant une variable en italique entourée d’astérisques est avalé dans le SVG (`fgrandit`, `fet Archimède`, `m/kse lit`, `f= k v²,`, `arecalculée`). **Correction** : préserver l’espace en fin de fragment italique dans `FIN` ou dans le rendu `setFx` partagé.
3. **`rappel`, `euler-a`, `euler-v`, `pas-pari`, `bac24-lire`, `bac24-mu`, `bac24-rho`, `bac18-a`, `bac18-v`, `bac-redige`** (`web/src/components/pilote/chute-verticale-moteur.js:202-207,279-299,315-356`) — Plusieurs valeurs non verbatim d’énoncés du bac sont écrites à la main dans le moteur au lieu de provenir de `web/src/components/pilote/chute-verticale-outils.js` (par exemple `0,070` l. 315, `50` l. 321, `5,526·10³` l. 324, `0,94 g·cm⁻³` l. 356, `0,875` l. 292, `10 − 5v` / `0,05 s` / `2,5` l. 279-283, et `20 g` / `0,10` / `2,0` / `0,20` / `2000` l. 202-207). **Correction** : définir ces valeurs dans `chute-verticale-outils.js` et les injecter via `n(...)` ou `sc(...)`.

---

## À discuter

1. **`sommet-pari`, `hauteur`, `diagramme`, `vlim`, `tau`, `trop-vite`, `bac24-lire`, `bac24-mu`, `bac24-rho`** (`web/src/components/pilote/chute-verticale-moteur.js:111,118,122,124,139,193,214,215,262,263,268,313,316,317,324`) — Des zéros finaux sont ajoutés à la main après `n(...)` (ex. `${n(T_SOMMET,2)}0`, `${n(V0,0)},0`, `${n(5*TAU,1)},0`) parce que `n()` passe par `Number(...)` ; le rendu actuel est juste (`0,80`, `8,0`, `1,0`, `7,0`, `0,70`, `0,10`, `2,0`, `4,0`), mais ce bricolage deviendrait faux si une constante changeait. **Correction** : ajouter un formateur à zéros fixes (`v.toFixed(d).replace('.', ',')`) dans le moteur.
2. **`bac24-lire`** (`web/src/components/pilote/chute-verticale-scenes-b.js:133-135`) — Le palier pointillé rouge à `0,7 m·s⁻¹` commence à `t = 0,3 s` et ne rejoint pas la tangente `(T)` en `(0,1 s ; 0,7 m·s⁻¹)`, ce qui oblige à prolonger mentalement la ligne sur le quadrillage (visible sur `36-bac24-lire-avant.png`). **Correction** : prolonger le palier jusqu’à l’axe des ordonnées si l’on souhaite une lecture directe de la pente sans gêner la question suivante.
3. **`cv-libre`** (`web/src/components/pilote/exercices/chute-verticale.js:83-84`) — Lorsque l’axe `(Oz)` est orienté vers le bas, la correction passe de `z(t) = 5t² − v₀t` (« au sommet, z = −H ») à `H = v₀ t_s − 5 t_s²` sans écrire l’étape intermédiaire `H = −z(t_s)` (constaté sur `ex01-t1-correction.png`). **Correction** : insérer la ligne `H = -z(t_s)` avant le calcul numérique dans le cas `haut === false`.
4. **Commentaire d’en-tête** (`web/src/app/pilote/chute-verticale/exercices/page.tsx:2`) — Le commentaire indique `/pilote/radioactivite/exercices` au lieu de `/pilote/chute-verticale/exercices`. **Correction** : corriger le nom de route dans le commentaire.

---

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 4
- **Total** : 7

---

## Ce que je n’ai pas pu vérifier

- Les scans originaux externes des sujets PC 2018 N, 2021 N, 2022 N, 2023 N et 2024 N (vérification faite sur les transcriptions vérifiées dans `docs/sujets/pc/chute-mouvements-plans.md`).
- La cause exacte de l’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` au `chargement` sous `next dev` (non rejoué sous `next start`).
