# Relecture à l’aveugle — `integrales-sm`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-integrales-sm`).
- Plan : [`docs/refonte/specs/integrales-sm.md`](../../refonte/specs/integrales-sm.md)
- Périmètre relu : `/pilote/integrales-sm` (33 étapes, 18 questions + 6 calculs saisis) et `/pilote/integrales-sm/exercices` (8 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `integrales-sm` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote integrales-sm --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote integrales-sm --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 18 questions / 33 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote integrales-sm --base http://localhost:3012` : 33 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote integrales-sm --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 1.
- `pilotes-captures.mjs` : 33/33 étapes à 1280×800 (162 images, 0 blocage, 0 erreur de page) et 33/33 à 390×844 (144 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 8/8 gabarits, 16 tirages à 390×844 (0 défaut mesuré) et 8 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans `integrales-sm-outils.js`, `integrales-sm-moteur.js`, `integrales-sm-autrement.js` ou les 8 gabarits d’exercices.

Vérifications refaites indépendamment :
- `bac-limite` / `bac-aire` (SM 2022 normale, D-2-b et D-2-c) : `F(x) = 2 ln 2 − (1 + 1/x) ln(1 + x)` ; en `0⁺`, `ln(1+x)/x → 1` et `ln(1+x) → 0`, donc `lim F = 2 ln 2 − 1 ≈ 0,38629`. Unité `2 cm` ⇒ `1 u.a. = 4 cm²` ⇒ `4(2 ln 2 − 1) ≈ 1,5452 ≈ 1,55 cm²` (avec `ln 2 ≈ 0,69315`, `4 × 0,38630 = 1,5452 ≈ 1,55 cm²`). Courbe tracée : `f(x) = (x − ln(1+x))/x²`, `f(0) = 0,5`, `f(1) = 1 − ln 2 ≈ 0,307`, conformes à la figure (`25-bac-aire-fin.png`).
- `bac-deux` (SM 2012 rattrapage, ex. 5) : `F(x) = ∫_{1/x}^{x} ln(t)/(1 + t²) dt` ⇒ `F′(x) = ln(x)/(1 + x²) − (−1/x²)·ln(1/x)/(1 + 1/x²) = ln(x)/(1 + x²) − ln(x)/(x² + 1) = 0` (et `u = 1/t` confirme `F(x) = −F(x) ⇒ F(x) = 0` partout sur `]0 ; +∞[`). L’option `0` est bien marquée juste ; les aires signées tracées en `x = 2,5` (`1/x = 0,4`) s’équilibrent (`chaque aire ≈ 0,17`).
- `seul-change` / `seul-arctan` (SM 2025 normale) : `t = eˣ` dans `∫₀^{1/2} eˣ/(e²ˣ + e) dx` donne `∫₁^{√e} dt/(t² + e)`. Primitive `(1/√e) arctan(t/√e)` ; bornes : `(1/√e)(π/4 − arctan(1/√e)) = (1/√e)(arctan(√e) − π/4)`. Courbes en `x` (`f(0) ≈ 0,269`, `f(1/2) ≈ 0,303`) et en `t` (`g(1) ≈ 0,269`, `g(√e) ≈ 0,184`) conformes à `28-seul-change-revelation-bande.png`.
- `bac-redige` (SM 2017 normale, `30-bac-redige-fin.png`) : `F(x) = e⁻¹ − x e^{−1/x}` ⇒ `f(x) = −F′(x) = (1 + 1/x) e^{−1/x}` prolongée par `f(0) = 0` (continue en `0⁺`, `f(1) = 2e⁻¹ ≈ 0,736`, `f(2,5) ≈ 0,938`, conformes au graphe). `F(0) = lim_{0⁺} F(x) = e⁻¹`. Les 3 cases à `0,25` somment `0,75` (`0,25 + 0,5`), partage ligne par ligne signalé explicitement comme propre à la leçon.
- `change-moins` (`22-change-moins-avant.png`) : `J = ∫₀¹ x(1 − x)⁵ dx` ; `t = 1 − x` donne `∫₁⁰ (1 − t) t⁵ (−dt) = ∫₀¹ (1 − t) t⁵ dt = 1/6 − 1/7 = 1/42`. Maximum de la courbe en `x = 1/6 ≈ 0,167`, valeur `3125/46656 ≈ 0,067`, conforme au graphe.
- Exercices `ex05` (`F(x) = ln 3 − ln(1 + 2x)/x`, `F(1) = 0`, `lim_{0⁺} F(x) = ln 3 − 2`), `ex07` (`∫₀² x(3 + x²)² dx = (1/2) ∫₃⁷ t² dt = 158/3`), `ex08` (`ln(3 + t²) ≥ ln 3 ≈ 1,0986 ≥ 1`, vrai pour tout réel `t`) : exacts ; assertions de Simpson et 200 tirages hors ligne sans anomalie.

Note : la conformité mot pour mot, les données et les barèmes des sujets `2012`, `2017`, `2022`, `2024` et `2025` avec les scans officiels n’ont pas été vérifiés ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger

**Aucun.**

## À discuter (3)

1. **Repères `t = 1` et `t = 3` placés sous les graduations `0` et `3` de l’axe `x` (`change-bornes` / `change-dt`, `web/src/components/pilote/integrales-sm-moteur.js:190-205`)** : sur `20-change-bornes-apres.png` et `21-change-dt-avant.png` (1280 px), l’étiquette rouge `t = 1` apparaît directement sous `x = 0` et `t = 3` sous `x = 3,0` (alors que `ln 3 ≈ 1,099`). Un élève attentif peut confondre valeur de la nouvelle borne et abscisse sur l’axe gradué. Piste : écrire `x = 0 → t = 1` et `x = ln 3 → t = 3`, ou placer `t = 3` dans une légende hors axe.
2. **Intervalle `]0 ; 1]` sur la ligne 4 de la copie de `seul-erreur` (`web/src/components/pilote/integrales-sm-moteur.js:248-256`, étape 27/33)** : la ligne 4 affirme « `F′ > 0 sur ]0 ; 1], donc F est strictement croissante` ». C’est mathématiquement vrai pour la vraie dérivée `e^{x²}` comme pour la fausse dérivée `2x e^{x²}` écrite à la ligne 2 (qui s’annule en `0`) ; l’explication après réponse le justifie correctement. Un élève qui sait que `e^{x²}` ne s’annule pas en `0` peut toutefois hésiter brièvement sur l’ouverture du crochet en `0`.
3. **Espacement visuel serré après `cm².` dans le retour de `bac-aire` (`web/src/components/pilote/integrales-sm-moteur.js:358`, `25-bac-aire-fin.png`)** : le rendu affiche `1,55 cm².f est positive` de façon assez resserrée devant le `f` italique (alors que la source contient bien une espace).

## Ce que je n’ai pas pu vérifier

- Confrontation des énoncés et barèmes des sujets `2012`, `2017`, `2022`, `2024` et `2025` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 0
- À discuter : 3
