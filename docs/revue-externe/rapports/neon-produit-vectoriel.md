# Relecture à l’aveugle — `produit-vectoriel`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-produit-vectoriel`).
- Plan : [`docs/refonte/specs/geometrie-produit-vectoriel.md`](../../refonte/specs/geometrie-produit-vectoriel.md)
- Périmètre relu : `/pilote/produit-vectoriel` (33 étapes, 26 questions) et `/pilote/produit-vectoriel/exercices` (6 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `produit-vectoriel` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote produit-vectoriel --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote produit-vectoriel --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 26 questions / 33 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote produit-vectoriel --base http://localhost:3012` : 33 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote produit-vectoriel --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 0.
- `pilotes-captures.mjs` : 33/33 étapes à 1280×800 (184 images, 0 blocage, 0 erreur de page) et 33/33 à 390×844 (158 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 6/6 gabarits, 12 tirages à 390×844 (0 défaut mesuré) et 6 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans le moteur, les outils, les aides « Explique-moi autrement » ou les 6 gabarits d’exercices.

Vérifications refaites indépendamment :
- `bac-copie` (`produit-vectoriel-moteur.js:271-280`, Sciences expérimentales 2022 normale) : `A(0 ; 1 ; 1)`, `B(1 ; 2 ; 0)`, `C(−1 ; 1 ; 2)` → `AB⃗(1 ; 1 ; −1)`, `AC⃗(−1 ; 0 ; 1)` → composantes de `AB⃗ ∧ AC⃗` : `1×1 − (−1)×0 = 1`, `(−1)×(−1) − 1×1 = 0`, `1×0 − 1×(−1) = 1`, soit `i⃗ + k⃗`. Plan `(ABC)` : `x + z − 1 = 0` (`A`, `B`, `C` vérifient `0+1−1=0`, `1+0−1=0`, `−1+2−1=0`).
- `bac-tangente` (`produit-vectoriel-moteur.js:289-294`, 2022 normale) : `Ω(1 ; 1 ; 2)`, `R = √2`, `(Δ) : x = −1 + t, y = 1, z = 2 + t` → `(t − 2)² + 0 + t² = 2 ⇔ 2t² − 4t + 2 = 0 ⇔ 2(t − 1)² = 0 ⇔ t = 1` → `D(0 ; 1 ; 3)`. Distance de `Ω` à `(Δ)` : `CΩ⃗(2 ; 0 ; 0) ∧ (1 ; 0 ; 1) = (0 ; −2 ; 0)`, norme `2`, divisée par `√2` = `√2 = R`.
- `bac-distance` (`produit-vectoriel-moteur.js:295`, 2022 normale) : `AC⃗(−1 ; 0 ; 1) · (1 ; 0 ; 1) = −1 + 0 + 1 = 0` → `(AC) ⊥ (Δ)` en `C`, donc `d(A, (Δ)) = AC = √2`.
- `bac-redige` (Sciences expérimentales 2019 normale, `32-bac-redige-fin.png`) : `A(1 ; −1 ; −1)`, `B(0 ; −2 ; 1)`, `C(1 ; −2 ; 0)` → `AB⃗(−1 ; −1 ; 2)`, `AC⃗(0 ; −1 ; 1)` → `AB⃗ ∧ AC⃗ = (1 ; 1 ; 1) = i⃗ + j⃗ + k⃗`. Plan : `x + y + z + d = 0` ; avec `A`, `1 − 1 − 1 + d = 0 ⇒ d = 1` ; contrôle `B` (`0 − 2 + 1 + 1 = 0`) et `C` (`1 − 2 + 0 + 1 = 0`). Exact.
- `seul-milieu` / `seul-paralleles` (2023 normale) : `A(0 ; 1 ; 4)`, `B(2 ; 1 ; 2)`, `C(2 ; 5 ; 0)` → `AB⃗(2 ; 0 ; −2)`, `AC⃗(2 ; 4 ; −4)` → 2e composante `(−2)×2 − 2×(−4) = −4 + 8 = 4`. Plan `(ABC) : 2x + y + 2z − 9 = 0`, `Ω(3 ; 4 ; 4)` → `2×3 + 4 + 2×4 − 9 = 9`, norme `3`, distance `3` ; à distance `2` : `|18 + k| / 3 = 2 ⇔ |18 + k| = 6 ⇔ k = −12` ou `k = −24`.
- Contrôle hors ligne sur `outils`, `moteur` et `exercices/produit-vectoriel.js` : assertions exactes vérifiées, 0 doublon de QCM sur 200 tirages, 0 anomalie sur 300 tirages, 0 collision piège/bonne réponse sur `ex1` Q0 sur 500 tirages.

Note : l’énoncé, les données et le barème de `bac-redige` (2019 normale) n’ont pas été confrontés au scan officiel ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger (2)

1. **Fuite inter-questions dans l’exercice 4 (`aire`, `web/src/components/pilote/exercices/produit-vectoriel.js:218-228`)**
   - Le commentaire en tête de fichier (ligne 11) énonce : « Les questions d’un exercice sont à l’écran ensemble : aucune ne donne la réponse d’une autre. » Or les options de `c)` (« Quelle est la distance de C à la droite `(AB)` ? ») exposent le facteur issu de `‖AB⃗ ∧ AC⃗‖`, ce qui élimine le leurre calculé avec la somme des valeurs absolues dans `b)` (« Quelle est l’aire du triangle ABC ? »).
   - Preuve visuelle à 390 px :
     - `ex04-t1-enonce.png` (tirage n° 6596) : `b)` propose `7`, `11/2`, `7/2` (`11/2` vient de `|−3|+|−2|+|6| = 11`) tandis que `c)` propose `7/5`, `7√5/5`, `7√5/10` — les trois options portent `7`, ce qui élimine `11/2`.
     - `ex04-t2-enonce.png` (tirage n° 6834) : `b)` propose `3/2`, `3/4`, `√5/2` tandis que `c)` propose `3/17`, `3√17/17`, `3` — les trois options portent `3`, ce qui élimine `√5/2`.
   - Mesure sur 100 tirages (`aire`) : le leurre issu de la somme des valeurs absolues apparaît dans `b)` sur 92/100 tirages ; il est absent des trois options de `c)` sur 67/100 tirages (et dans 12/100 tirages, le facteur exact de la bonne réponse de `b)` figure explicitement dans les trois options de `c)`).
   - Piste : introduire dans `c)` une option bâtie sur le même `som`, ou masquer le facteur de `N` avant validation de `b)`.

2. **Désynchronisation entre la question et la ligne masquée sur `bac-copie` (`web/src/components/pilote/produit-vectoriel-moteur.js:271-277`, étape 21/33)**
   - La question posée est « Quel calcul donne la troisième composante ? ». Pourtant, avant réponse (`21-bac-copie-avant.png` à 1280 px et à 390 px), la scène `composantes` garde `cache: 2` : la **deuxième** ligne (`y`) porte « ligne cachée » — ce qui masque précisément les coordonnées `y` de `AB⃗` (`1`) et de `AC⃗` (`0`) dont l’élève a besoin — tandis que la **troisième** ligne (`z : −1 ; 1`) reste visible.
   - Ensuite, dans `21-bac-copie-revelation-bande.png`, la révélation saute brutalement à `cache: 3` dès l’image 1/6 (`0,0 s`).
   - Conséquence pédagogique : un élève qui lit le tableau pour croiser les quatre nombres visibles regarde `x` et `z` au lieu de `x` et `y`, et ne dispose même pas des valeurs de la ligne `y` sur le tableau.
   - Piste : ne plus afficher le bandeau « ligne cachée » sur la ligne `y` pendant la question (ou passer `cache` à `3` à l’entrée de la question si l’on ne demande pas d’identifier la ligne à cacher — mais `produit-vectoriel-autrement.js:20` pose justement « Pour la troisième composante, quelle ligne caches-tu ? », donc retirer simplement le masque `y` avant réponse est plus cohérent).

## À discuter (5)

1. **Espace visuel collé devant `i⃗` dans le titre de `bac-tangente` (`web/src/components/pilote/produit-vectoriel-moteur.js:289`, étape 23/33)** : la source contient bien une espace (`"(Δ) passe par C, de direction *i⃗* + *k⃗*"`), mais à l’écran la scène rend `de directioni⃗ + k⃗` (constaté à 1280 px et à 390 px sur `23-bac-tangente-avant.png` et `23-bac-tangente-apres.png`). À aérer (espace fine/insécable ou ajustement du rendu SVG inline des vecteurs).
2. **Croisement bref de `u⃗` et `A` en mouvement sur `quel-point` (étape 17/33)** : dans `17-quel-point-revelation-bande.png`, vers `1,2 s` (image 5/6), l’étiquette rouge `u⃗` passe sur le `A` noir avant de s’en séparer à `1,5 s` (image 6/6).
3. **Mention de filière manquante sur les trois dernières étapes de la partie 06 (`produit-vectoriel-moteur.js:328, 335, 342, 349`)** : `seul-milieu` affiche `Sciences expérimentales, 2023 normale`, tandis que `seul-contact`, `seul-distance` et `seul-paralleles` n’affichent que `2023 normale` (`29-seul-contact-avant.png`, `31-seul-paralleles-avant.png`).
4. **Commentaire obsolète (`produit-vectoriel-moteur.js:103`)** : indique `32 étapes`, alors que la leçon en compte `33`.
5. **Détails mineurs de mise en page** : en 390 px, `ex01` Q2 coupe `v⃗ ∧` / `u⃗ ?` sur deux lignes ; sur `24-bac-distance-apres.png` (1280 px), le sous-titre `AC⃗(−1 ; 0 ; 1)` passe assez près du titre `La droite (Δ) et le point A`. La question `bac-redige` (2019 normale) propose 5 cases à 0,25 (total 1,25) en indiquant honnêtement que le partage ligne par ligne est propre à la leçon (sujet : 0,75 pour a et 0,5 pour b).

## Ce que je n’ai pas pu vérifier

- Confrontation de `bac-redige` (2019 normale), des étapes `2022 normale` et `2023 normale` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 2
- À discuter : 5
