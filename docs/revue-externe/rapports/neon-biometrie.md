# Relecture pédagogique — `biometrie` (« La biométrie : étude quantitative de la variation », SM-A)

- **Cible** : `lecon/biometrie` (`91c9c9e3`)
- **Route** : `/pilote/biometrie` (33 étapes, 11 parties) et `/pilote/biometrie/exercices` (7 gabarits)
- **Contrôles lancés** :
  - `pilotes-fuites-ecran.mjs --pilote biometrie --detail` : **0 signalement** (plafond 0), 27 questions lues sur 33 étapes (79 s ; 4 notes `info` E1/E3 hors porte).
  - `pilotes-captures.mjs --pilote biometrie --ecran 1280x800 --mauvaise` : 33/33 étapes, 177 images, 0 erreur de page.
  - `pilotes-captures.mjs --pilote biometrie --ecran 390x844 --sans-bandes` : 33/33 étapes, 94 images, 0 erreur de page.
  - `pilotes-exercices-captures.mjs --pilote biometrie --ecran 390x844 --tirages 2 --porte` : 14 tirages / 7 exercices, 0 défaut mesuré.
  - `pilotes-exercices-captures.mjs --pilote biometrie --ecran 1280x800 --tirages 2 --porte` : 14 tirages / 7 exercices, 0 défaut mesuré.
  - Audit indépendant des exercices (200 tirages par gabarit ; registre `erreurs` synchronisé sur 7/7 gabarits), `valeursDuPlan()` de `biometrie-outils.js` (`[]`), recalcul JavaScript indépendant des 12 jeux de données (`D`, `D2`, `M`, `ML`, `MG`, `G1`, `G2`, `G3`, `E`, `F`, `F2`, `SEM`), et inspection des bandes animées (`04-quetelet`, `17-deux-lignees`, `19-descendance`).
- **Relecture à l’aveugle** : aucun rapport antérieur, étalon, branche de correction ni autre fichier `neon-*.md` ouvert. Aucun sujet réel transcrit dans cette leçon (mentions explicites « données inventées » et « dans le style du bac »).

## Bloquant

Aucun.

## À corriger

1. **`descendance`** — chevauchement d’étiquette avec la verticale de la moyenne. Preuve : `1280/19-descendance-avant.png`, `1280/19-descendance-revelation-bande.png` et `390/19-descendance-avant.png` : le trait pointillé rouge `semées : 92,3` traverse directement le texte rouge `graines semées` (`web/src/components/pilote/biometrie-scenes-a.js:80,188`). Correction : ajouter un halo de fond (`paint-order: stroke; stroke: var(--st-bg)`) sur `pn.bandL` ou décaler l’étiquette hors de la droite `x = MOY.SEM`.
2. **`page`** — barre secondaire coupée horizontalement sur mobile 390 px. Preuve : sur les captures initiales `390/10-meme-moyenne-avant.png`, `390/19-descendance-avant.png` et `390/23-efficace-avant.png`, les liens `Exercices`, `Où j’en suis`, `Voix`, `Mode d’emploi` sont tranchés sous la barre `bac.`. Correction : corriger la hauteur ou le décalage vertical de la barre secondaire sur petit écran dans le gabarit partagé.
3. **`exercice 5` (`homogeneite`)** — biais de longueur systématique sur `q0` (200/200 tirages). Preuve : audit 200 tirages (`okShortest=200/200`, 38,5 car. en moyenne contre 55,5 car. pour les leurres) et `exo390/ex05-t1-enonce.png`, `exo1280/ex05-t1-enonce.png` (`web/src/components/pilote/exercices/biometrie.js:319` : `"courbe bimodale : population hétérogène"` face à `"courbe unimodale : population homogène, mais très étalée"` et `"courbe bimodale : les classes ont coupé un groupe en deux"`). Correction : équilibrer la longueur et la précision des trois options.
4. **`exercice 6` (`selection`)** — biais de longueur sur tout le cas mélange (`pure === false`). Preuve : audit 200 tirages (`q0` et `q1` : `okShortest=101/200`) ; dans `exercices/biometrie.js:383`, `q0` oppose `"efficace : le décalage est de plus d’un σ"` (41 car.) à `"inefficace : les descendants ne dépassent pas les plus grands du lot de départ"` (78 car.) et `"inefficace : le décalage est très petit devant σ"` (48 car.). Correction : raccourcir le leurre long de `q0` et harmoniser la longueur des options de `q1` quand `pure === false`.
5. **`exercice 5` (`homogeneite`)** — la valeur demandée à `b)` est écrite en clair sur la figure. Preuve : `exo390/ex05-t1-enonce.png` et `exo1280/ex05-t1-enonce.png` (`exercices/biometrie.js:316`, `val: true`) impriment `23` et `34` directement au-dessus des sommets alors que `b)` demande « Combien de plantes/feuilles compte la classe la plus peuplée ? », court-circuitant la lecture de l’axe des ordonnées. Correction : passer `val: false` dans `ex5` pour que l’élève lise réellement l’ordonnée sur l’axe.

## À discuter

1. **`variance-D` et `bac-tableau`** — sur `1280/11-variance-D-avant.png` et `1280/26-bac-tableau-avant.png`, la première ligne du texte de droite est partiellement défilée au-dessus du bord supérieur après l’arrivée des trois blocs `deriv`, et dans `biometrie-scenes-b.js:31` l’indice `i` de `fᵢxᵢ` touche légèrement la hampe du `f` italique (correction de crénage minime possible).
2. **`bac-2-moyenne`** — note `info` E3 de `pilotes-fuites-ecran` : le leurre `277 / 7 ≈ 39,57` n’apparaît pas sur les axes alors que `11` et `25` y figurent ; simple coïncidence numérique liée aux bornes du tableau et de l’axe, sans fuite réelle.
3. **`exercice 3` et `exercice 6`** — ternaire redondant `unite: disc ? V.u : V.u` à `exercices/biometrie.js:212` (sans impact visible) ; léger pléonasme dans `exo390/ex06-t1-enonce.png` : « Un lot de 100 graines (la masse d’une graine, données inventées) ».
4. **`exercice 7` (`partie-1`)** — dans la forme vrai/faux (`exo390/ex07-t1-enonce.png`), la seule option `vrai :` reprend la proposition mot pour mot face à deux options `faux :` (équilibré quand la proposition est fausse, à observer sur le cas vrai).

## Décompte

- **Bloquant** : 0
- **À corriger** : 5
- **À discuter** : 4
- **Total** : 9 constats

## Ce que je n’ai pas vérifié

- Contrôles non lancés sous Windows natif (gestion POSIX des groupes de processus ou import ESM `c:`): `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs`.
- Thème sombre non capturé ; les bandes `02-johannsen`, `07-echelle`, `08-moyenne-D`, `10-meme-moyenne`, `11-variance-D`, `12-rappel`, `13-intervalle`, `14-histo-M`, `15-polygone-M`, `16-sommets`, `18-semences`, `20-pari-lignee`, `21-legeres`, `22-fluctuation`, `23-efficace`, `26-bac-tableau`, `28-bac-2-moyenne`, `29-bac-2-sigma`, `30-bac-2-polygone`, `31-bac-2-selection` n’ont pas été ouvertes image par image.
- Les avertissements `double signe dans enonce` de mon script d’audit local sur `representer`, `position` et `dispersion` ont été vérifiés comme faux positifs (`--` dans `var(--color-border-soft)` du tableau HTML).
