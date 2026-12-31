# Relecture à l’aveugle — `integrales-sm-2`

- Base : commit `43d5095` (branche de travail `antigravity/relecture-integrales-sm-2`).
- Plan : [`docs/refonte/specs/integrales-sm-2.md`](../../refonte/specs/integrales-sm-2.md)
- Périmètre relu : `/pilote/integrales-sm-2` (40 étapes, 20 questions + 11 calculs saisis) et `/pilote/integrales-sm-2/exercices` (9 gabarits), à 1280×800 (`--mauvaise` sur la leçon) et à 390×844, avant et après chaque réponse, avec bandes de mouvement (`-entree-bande.png`, `-revelation-bande.png`).
- Lecture seule sur la leçon ; aucun rapport antérieur sur `integrales-sm-2` n’a été ouvert.

## Contrôles automatiques (1 ligne chacun)

- `node scripts/pilotes-fuites.mjs --pilote integrales-sm-2 --detail` : 0 signalement (plafond 0).
- `node scripts/pilotes-fuites-ecran.mjs --pilote integrales-sm-2 --detail --base http://localhost:3012` : 0 signalement E1/E2 sur 20 questions / 40 étapes (plafond 0).
- `node scripts/pilotes-mouvement.mjs --pilote integrales-sm-2 --base http://localhost:3012` : 40 étapes parcourues, 1 défaut (`chargement`, avertissement d’hydratation React sous `next dev`).
- `node scripts/pilotes-exercices-ruses.mjs --pilote integrales-sm-2 --detail` : 0 signalement R2–R5 (plafond 0), R1 (info) : 1.
- `pilotes-captures.mjs` : 40/40 étapes à 1280×800 (181 images, 0 blocage, 0 erreur de page) et 40/40 à 390×844 (161 images, 0 blocage, 0 erreur de page).
- `pilotes-exercices-captures.mjs` : 9/9 gabarits, 18 tirages à 390×844 (0 défaut mesuré) et 9 tirages à 1280×800 (0 défaut mesuré).

## Erreurs de mathématiques et mauvaises réponses données pour justes

**Aucune erreur de mathématiques ni mauvaise réponse donnée pour juste trouvée** dans `integrales-sm-2-outils.js`, `integrales-sm-2-moteur.js`, `integrales-sm-2-autrement.js` ou les 9 gabarits d’exercices.

Vérifications refaites indépendamment :
- `enigme` (`01-enigme-avant.png`) : `u₄ = 4/17 + 4/20 + 4/25 + 4/32 ≈ 0,7203` (barres `0,235`, `0,200`, `0,160`, `0,125` exactes) ; limite `∫₀¹ dt/(1 + t²) = π/4 ≈ 0,7854`.
- `lire-u` (`13-lire-u-avant.png`) : `n/(n² + k²) = (1/n)·1/(1 + (k/n)²)`. Pour `n = 4, k = 3` : aire `4/25 = 0,16 = (1/4) × 0,64`.
- `volume-oy` (`26-volume-oy-avant.png`) : `y = x²` sur `[0 ; 2]` tournant autour de `(Oy)` ⇒ disque de rayon `x = √y` (barre rouge à `y ≈ 2,2`, bord droit à `x ≈ 1,48`).
- `bac-copie` / `bac-majorer` (SM 2024 rattrapage, 4-a et 5-a) : `0 ≤ n/(n² + k²) ≤ 1` pour tous `n ≥ 1, k ≥ 1` (`n ≤ n² + 1 ≤ n² + k²`), donc `3-b` s’applique et `(n/(n² + k²))² = (1/n)·(1/n)·φ(k/n)` avec `∫₀¹ φ ≤ 1`, d’où `wₙ − uₙ ≤ e/(2n)`.
- `pas-beta` (SM 2024 normale, ex. 2, 2-a) : `Sₙ = (1/n) Σ_{k=1}^{n} F⁻¹((k/n)β) = (1/β)·(β/n) Σ F⁻¹((k/n)β) → (1/β) ∫₀^β F⁻¹(t) dt`.
- `seul-somme` (SM 2023 normale, ex. 2, 2-a) : `f(x) = √(1 + e^{2x})`.
- `seul-telescope` / `seul-limite-l` (SM 2022 normale, E-1-b et E-2-c) : `Σ_{k=0}^{n−1} (f(k) − f(k+1)) = f(0) − f(n)`. Courbe `f(x) = (x − ln(1 + x))/x²` : `f(0) = 0,5`, `f(1) ≈ 0,307`, `f(2) ≈ 0,225`, `f(3) ≈ 0,179`, conformes à la figure. `S₁ = Δ₀ = f(0) − ∫₀¹ f(t) dt = 1/2 − (2 ln 2 − 1) = 3/2 − 2 ln 2 ≤ ℓ ≤ 1/2`.
- `bac-redige` (SM 2025 normale, ex. 1, partie III, `37-bac-redige-fin.png`) : `f(x) = eˣ/(e²ˣ + e)` vérifie `f(1 − x) = f(x)` (`f(0) = f(1) ≈ 0,269`, `f(0,5) ≈ 0,303`, conformes au graphe). `J = ∫₀¹ x f(x) dx = ∫₀¹ (1 − t) f(t) dt = ∫₀¹ f(t) dt − J ⇒ J = ∫₀^{1/2} f(t) dt = (1/√e)(arctan(√e) − π/4)`. Puis `Sₙ = (n/(n+1))·(1/n) Σ_{k=1}^{n} g(k/n) → J`. Les 4 cases à `0,25` somment `1,0` (`0,5 + 0,5`), partage ligne par ligne signalé explicitement comme propre à la leçon.
- Exercices : `ex04` (`uₙ = (1/n) Σ √(3 + 5k/n)`, `[3 ; 8]`), `ex06` (`5 f(n + 5) ≤ uₙ ≤ 5 f(n)`, limite `20`), `ex07` (`1 − t ≤ 1/(1 + t) ≤ 1 − t + t²`, exact car `1 − t² ≤ 1 ≤ 1 + t³`), `ex08` (`y = 2x` autour de `(Oy)` ⇒ `x² = y²/4`, `V/π = 16/3`) ; 200 tirages par gabarit hors ligne sans anomalie. (Dans `ex08` / `rs-volume`, `exercices/integrales-sm-2.js:353-372`, le préfixe uniforme `$x^2 = ...$` sur les leurres évite de révéler la bonne forme : choix délibéré.)

Note : la conformité mot pour mot, les données et les barèmes des sujets `2022`, `2023`, `2024` et `2025` avec les scans officiels n’ont pas été vérifiés ici ; cela relève de la vérification sur scans officiels.

## Bloquant

**Aucun.**

## À corriger

**Aucun.**

## À discuter (3)

1. **Espacement serré devant `J` italique dans `bac-redige` (`web/src/components/pilote/integrales-sm-2-moteur.js:299`, `37-bac-redige-fin.png` à 390 px)** : la deuxième case à cocher rend visuellement `écritJ = ∫₀¹ f(t) dt − J` de façon très resserrée (la source contient bien une espace).
2. **Mot orphelin `x` en 390 px sur `fin` (`web/src/components/pilote/integrales-sm-2-moteur.js:37`, `40-fin-entree.png`)** : « `Autour de l’axe des ordonnées, le rayon est` / `x` » rejette la lettre `x` seule sur une ligne ; une espace insécable `est\u00a0*x*` l’évite.
3. **Coupure de ligne `t ≥` / `0.` dans `ex06` à 390 px (`ex06-t1-enonce.png`)** : mineur, une espace insécable ou `\u00a0` / `{t \ge 0}` garderait l’inégalité entière.

## Ce que je n’ai pas pu vérifier

- Confrontation des énoncés et barèmes des sujets `2022`, `2023`, `2024` et `2025` avec les scans officiels d’examen (traitée à part lors de la vérification sur scans officiels).
- Rendu en mode sombre et rendu sur build de production (`next start`).
- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` (`chargement`) est commun aux leçons sous `next dev` et n’a pas été reproduit sous build de production.

## Décompte

- Bloquant : 0
- À corriger : 0
- À discuter : 3
