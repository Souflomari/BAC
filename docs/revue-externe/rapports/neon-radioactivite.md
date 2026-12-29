# Relecture — `radioactivite` (Décroissance radioactive)

- **Commit relu** : `ab39db91` (branche `claude/vibrant-fermi-v1lxj5`, branche de travail `antigravity/relecture-radioactivite`)
- **Relecture à l’aveugle** : oui (aucun rapport existant contenant `radioactivite`, aucun rapport `neon-*`, aucun fichier de `docs/revue-externe/etalon/` ni aucune branche `antigravity/correction-*` n’ont été ouverts).
- **Contrôles exécutés** :
  - Lecture intégrale du moteur, des outils, des scènes A/B/C/D, de la feuille CSS, des pages Next.js, du composant `RadioactivitePilote.tsx`, des 12 gabarits d’exercices, du catalogue `radioactivite.ts`, des référentiels `pc-pc.yaml` / `pc-sm.yaml` / `pc-svt.yaml` (`1.2.1.*`) et des transcriptions vérifiées `docs/sujets/pc/decroissance-radioactive.md`.
  - Vérification mathématique Node de toutes les constantes de `radioactivite-outils.js`, contrôle de conservation de `A`/`Z` et de numéros atomiques sur les 19 entrées de `DESINT` et `ELEMENTS`, vérification des positions par rapport à la vallée de stabilité pour les 15 noyaux de `nz-diagramme`.
  - Simulation hors ligne des 12 gabarits d’exercices (`500` tirages via `fuzz-exos.mjs`, `1 000` tirages sur `hasard(1..1000)`, longueurs visibles des QCM sur `200` tirages).
  - Serveur `next dev` sur `127.0.0.1:3000` : `pilotes-fuites-ecran.mjs --pilote radioactivite --detail` (`2` signalements E1 au plafond `2`), `pilotes-captures.mjs` à `1280x800` et `390x844` clair (arrêté à l’étape 15 `des`, `erreursPage: []`), puis script Playwright complémentaire (`?graine=123`) ayant parcouru les étapes `1` à `59` sans erreur JS (`errs=0`) à `1280x800` et `390x844`.
  - Inspection visuelle des étapes `1, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15` (`pilotes-captures`) et `19, 21, 27, 28, 34, 39, 41, 43, 48, 49, 50, 51, 52, 55, 56, 57, 58, 59` (script complémentaire) à `1280 px`, et `3, 13, 14, 15, 28, 50, 59` à `390 px`.

## Bloquant

- `v-demivie` — Avant que l’élève ne réponde à « Au bout de 24 jours, quelle part des noyaux initiaux `N₀` reste-t-il ? » (avec `t₁/₂ = 8 jours`, bonne option `N₀/8, soit 12,5 %`), la scène affiche déjà `12,5 = N₀/8` sur la courbe (`set: { st1: 1, st2: 1, st3: 1, st4: 1, stSym: 1, run: 0 }`). **Preuve** : `pilotes-fuites-ecran` (`E1 v-demivie`, étape 28 : « le nombre 12,5 de la bonne réponse est écrit à l'écran (scène) »), `1280/s28.png` et `390/s28.png` ; `web/src/components/pilote/radioactivite-moteur.js` (l. 306). **Correction** : masquer `stSym` et les repères `st3`/`st4` (ou l’ensemble des étiquettes chiffrées `50`, `25`, `12,5`, `6,25` et `N₀/2ⁿ`) avant la réponse, et les révéler après validation.

## À corriger

- `alpha` / `v-ecrire` — Dans le schéma de la particule α, les nucléons sont empilés trop serrés (`noyau(pg, QX, Y, 13, 2, 2, 10)`) : seuls **3 cercles (2 blancs et 1 noir)** sont visibles au lieu de 4 alors que la légende indique `A = 4 · Z = 2`. **Preuve** : `1280/10-alpha-entree.png`, `1280/14-v-ecrire-entree.png` et `390/14-v-ecrire-entree.png` ; `web/src/components/pilote/radioactivite-scenes-a.js` (l. 202). **Correction** : augmenter le rayon de placement ou disposer explicitement les 2 protons et les 2 neutrons en losange/carré dans le cercle de rayon `34`.
- `nz` — L’étiquette `N = Z` du diagramme `(N, Z)` utilise la classe inexistante `"t-lab2"` au lieu de `"t-lab"`, ce qui la rend plus grande et en gras noir au lieu du style discret attendu. **Preuve** : `1280/13-nz-entree.png`, `1280/13-nz-apres.png`, `390/13-nz-entree.png` ; `web/src/components/pilote/radioactivite-scenes-c.js` (l. 204). **Correction** : remplacer `"t-lab2 s-dim"` par `"t-lab s-dim"`.
- `exercice 4` — Deux libellés d’erreur produits par `lire-demivie-tau` (`"τ = t½ × ln 2"` et `"τ donné pour λ"`) ne sont pas déclarés dans `ex.erreurs`. **Preuve** : `fuzz-exos.mjs` (`500` tirages) et audit Node (`1 000` tirages) ; `web/src/components/pilote/exercices/radioactivite.js` (l. 253, 272 et 274). **Correction** : ajouter `"τ = t½ × ln 2"` et `"τ donné pour λ"` au tableau `erreurs` de `lire-demivie-tau`.
- `exercice 5` — Deux libellés d’erreur produits par `lambda-unites` (`"λ = ln 2 × t½"` et `"τ = t½ × ln 2"`) ne sont pas déclarés dans `ex.erreurs`. **Preuve** : `fuzz-exos.mjs` (`500` tirages) et audit Node (`1 000` tirages) ; `web/src/components/pilote/exercices/radioactivite.js` (l. 288, 317 et 319). **Correction** : ajouter `"λ = ln 2 × t½"` et `"τ = t½ × ln 2"` au tableau `erreurs` de `lambda-unites`.
- `choisir` / `v-datation` — Le trait vertical pointillé issu de « un foyer de 10 000 ans » (`y1: 500, y2: 562`) coupe directement l’étiquette `10 000 ans` sur l’axe horizontal. **Preuve** : `1280/s49.png`, `1280/s50.png` et `390/s50.png` ; `web/src/components/pilote/radioactivite-scenes-c.js` (l. 94). **Correction** : interrompre ce trait autour du texte de graduation (`y = 514..534`) ou décaler légèrement l’étiquette `10 000 ans`.
- `page` — Dans `web/src/app/pilote/radioactivite/radioactivite.css`, `34` règles sont scopées uniquement sur `.pilote` au lieu de `.pilote[data-pilote="radioactivite"]` (seules `--rd-noir` et `--rd-clair` l. 40–41 sont scopées), exposant les autres leçons à des collisions de styles lors d’une navigation côté client. **Preuve** : audit Node sur `radioactivite.css` (`34` occurrences `.pilote ` sans `[data-pilote="radioactivite"]`). **Correction** : préfixer ces règles par `.pilote[data-pilote="radioactivite"]`, comme dans `dipole-rl.css`.

## À discuter

- `v-tau` — La scène affiche `"il reste 37 %"` au moment de demander `"quelle part des noyaux initiaux s’est déjà désintégrée ?"` (`37 %`, `50 %`, `63 %`) : cela écarte indirectement `50 %` et réduit la question à `100 − 37 = 63 %` (`1280/s43.png` ; `radioactivite-moteur.js` l. 407, `radioactivite-scenes-b.js` l. 156). À décider si cet appui visuel est assumé ou s’il faut masquer `tanP` avant la réponse.
- `fin` / `radioactivite-outils.js` — Dans `profileHTML()` (`radioactivite-moteur.js` l. 572), la ligne de bilan écrit `« Vérifie » réussies du premier coup` (nom « Questions » manquant, visible sur `1280/s59.png` et `390/s59.png`). Par ailleurs, le commentaire `radioactivite-outils.js` l. 40 mentionne `t½ = 12,32 ans (bac 2023)` tandis que l. 111 définit `T_TRITIUM = 12.3` (cohérent avec l’affichage à une décimale).
- `sav-notation` / `irhoud` / `v-datation` / `fin` — Sur mobile `390 px`, `"A = 14 : le nombre de nucléons"` (`390/03-sav-notation-entree.png`) et `"Une minute pour le thoron, des milliards d’années pour l’uranium."` (`390/s59.png`) s’approchent très près du bord droit ; dans les SVG à `1280 px` (`s48.png`, `s50.png`), l’espace fine insécable `\u202F` paraît très serrée (`5730 ans`, `11460 ans`, `17190 ans`, `22920 ans`). Le signalement `E1 v-datation` (`12,3 ans` dans la frise) est une donnée de référence, pas une fuite.
- `exercices` / `des` — Sur `1 000` tirages, quatre questions numériques ne proposent qu’un seul piège ciblé après filtrage (`noyau-composition` q0, `equation-desintegration` q0, `desintegres-entre-dates` q0, `bac-complet` q0). En outre, `pilotes-captures.mjs` s’arrête à l’étape 15 (`des`) car il ne déclenche pas le geste « Lancer les dés » (les étapes 16–59 ont donc été vérifiées par un script Playwright complémentaire).

## Décompte

- **Bloquant** : 1
- **À corriger** : 6
- **À discuter** : 4
- **Total** : 11

## Ce que je n’ai pas vérifié

- Scripts incompatibles avec Windows natif (non lancés, non modifiés) : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs`, `pilotes-exercices.mjs`.
- `next build` et `tsc --noEmit` non lancés dans le cadre de ce lot (serveur de relecture via `next dev`).
- Rendu en thème sombre non capturé (captures effectuées en thème clair à `1280x800` et `390x844`).
- `pilotes-captures.mjs` ayant stoppé à l’étape 15 (`des`), les étapes `16` à `59` ont été capturées en mouvement réduit (`reducedMotion: "reduce"`) via un script complémentaire : leurs animations d’entrée et de révélation en mouvement réel n’ont pas été inspectées image par image (en revanche les bandes `07-c14` et `11-betaplus` des étapes 1–15 l’ont été).
- Les exercices générés n’ont pas été ouverts dans le navigateur (contrôle hors ligne par Node sur `500` et `1 000` tirages uniquement).
- Le léger chevauchement d’en-tête en haut des captures `390 px` pleine page n’est pas compté (artefact connu de `position: sticky` dans Chromium).
