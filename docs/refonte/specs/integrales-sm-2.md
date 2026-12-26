# Sommes de Riemann et suites d'intégrales : plan v3 (`integrales-sm-2`, maths, SM-A et SM-B)

> **Statut : plan révisé le 26 décembre 2026 après deux critiques (pédagogie, fidélité au bac) ; première version du 24 décembre.** Seconde de deux leçons, après [`integrales-sm.md`](integrales-sm.md).
> Étiquettes : [V] vérifié ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets : les transcriptions de `docs/sujets/_incoming/` (SM 2017 N, 2021 N, 2022 N, 2023 N, 2023 R, 2024 N, 2024 R, 2025 N) et 2019 N (`docs/sujets/maths/`). Aucun scan n'est au dépôt : la comparaison mot pour mot est faite avec ces transcriptions.

**40 étapes**, « Vérifie » en 19ᵉ (47 %), douze nombres à taper, une question à rédiger. Neuf gabarits.

## 1. Portée

| Capacité (texte exact, p. 3) | Étapes | Gabarits |
|---|---|---|
| `sm 1.4.6` « Déterminer la limite de chacune des deux suites u_n = ((b−a)/n) Σ_{k=1}^{n} f(a + k(b−a)/n) et v_n = ((b−a)/n) Σ_{k=0}^{n−1} f(a + k(b−a)/n) où f est une fonction continue sur le segment [a,b] » | `enigme` à `rappel`, `pas-beta`, `seul-somme`, `seul-justifier`, `bac-redige`, `q1`, `q2` | G1 à G4, G9 |
| `sm 1.4.7` « Etudier des fonctions et des suites définies par une intégrale. » (les suites) | `suite` à `suite-borne`, `simplifie`, `seul-telescope`, `seul-limite-l` | G5, G6 |
| `sm 1.4.4` « Appliquer le calcul intégral pour prouver certaines inégalités, calculer certaines limites et donner des approximations... » (le reste) | `tranche`, `approcher`, `bac-geste` à `bac-majorer` | G6, G7 |
| `sm 1.4.3` « Maitriser le calcul du volume d'un solide de révolution engendré par la rotation de la courbe d'une fonction continue autour de l'un des deux axes du repère. » (le reste : l'axe des ordonnées) | `volume-oy`, `volume-calcul` | G8 |

**Déjà enseigné, rappelé en une ligne** : le théorème des gendarmes (`limites`, étape `gendarmes` ; et non `suites`, comme le disait la première version) ; suite monotone bornée (`suites`) ; ordre (`primitives`) ; volume autour de (Ox) (`integration-parties`, et non `integrales-sm`) ; F′ = f et changement de variable (`integrales-sm`). **Le signe Σ n'est enseigné dans aucune leçon de maths** : il l'est ici, dans « Ce qu'il faut savoir ».

**Hors de la leçon.** La preuve du théorème pour f seulement continue est admise ; celle de la leçon vaut pour f monotone et sert à comprendre (au bac, on cite le théorème). Trapèzes et milieux : non nommés par le cadre, absents des sujets lus [DÉDUIT].

**Honnêteté sur le poids.** Une somme de Riemann est tombée dans 4 des 9 sujets SM dont l'analyse est au dépôt : 2023 N, 2024 N, 2024 R, 2025 N ; chaque fois 0,5 point pour la limite elle-même. Aucun ne demande un volume autour de (Oy) : le seul volume vu, 2023 R III-2-c (0,5), tourne autour de l'axe des abscisses. Deux étapes suffisent.

## 2. La chaîne des idées

1. Chaque terme tend vers 0, mais il y en a n : terme à terme, on ne conclut pas.
2. Une somme est une aire : n rectangles de largeur 1/n.
3. Deux escaliers ; leur écart se range dans une colonne qui s'amincit.
4. Lire une somme : sortir 1/n, faire apparaître k/n, nommer f, nommer le segment.
5. Une suite d'intégrales se compare sous le signe ∫, ou tranche par tranche.
6. Autour de (Oy), le rayon est x : on écrit x avec y.

## 3. Figures

Trois scènes de types existants, comme la première leçon : `aire` (jeux ajoutés), `quiz`, `end`. Jeux de `aire` : `bar` (les termes de l'énigme), `esc` (x², deux escaliers, écarts qui glissent), `rect` (un rectangle sans graduations), `inv2` (1/(1+x²)), `rac`, `pui`, `dec`, `app`, `vol`, `phi`, `b22`, `b25`, `rien` (lignes sans repère).
**Garde** : aucune valeur de somme avant la réponse ; aucun axe gradué quand la réponse s'y lirait (`hauteur`).

## 4. Les 40 étapes

P pari ; Q question à second essai ; N nombre tapé ; ✓ la bonne ; C : §5.

| # | Étape | Type | Question | Réponses |
|---|---|---|---|---|
| | **0. L'énigme** | | | |
| 1 | `enigme` | P | u_n = n/(n²+1) + n/(n²+2²) + … + n/(n²+n²) ; chaque terme tend vers 0 ; et la somme ? | un nombre non nul ✓ ; 0 (C1) ; +∞ (C2). Tranché à `lire-u` |
| | **1. Ce qu'il faut savoir** | | bouton « Passer à la suite » | |
| 2 | `savoir-somme` | N | Σ_{k=1}^{4} k² | 30 ; pièges 16, 10, 100, 14 |
| 3 | `savoir-gendarmes` | N | 0 ≤ a_n − 3 ≤ 5/n : limite de a_n | 3 ; pièges 0, 5, 8 |
| 4 | `savoir-arctan` | N | ∫₀¹ dx/(1+x²), au centième | 0,79 ; pièges 0,69, 0,5, 45 |
| | **2. Deux escaliers** | | | |
| 5 | `rectangles` | P | x² sur [0 ; 1], hauteur au bord droit : l'aire des rectangles ? | plus grande ✓ ; plus petite (C3) ; égale |
| 6 | `terme` | N | aire du troisième rectangle | 9/64 ; pièges 9/16 (C4), 9/4 (C5), 1/16 (C3) |
| 7 | `gauche` | Q | hauteurs au bord gauche : k va de… | 0 à 3 ✓ ; 1 à 4, 0 à 4 (C6) |
| 8 | `ecart` | P | de 4 à 100 bandes, l'écart total… | est divisé par 25 ✓ ; ne change pas ; est divisé par 625. Puis curseur n |
| 9 | `ecart-nombre` | N | f croissante, f(0) = 2, f(1) = 5, n = 100 : l'écart | 0,03 ; pièges 0,01, 3, 0,05 |
| 10 | `gendarmes` | Q | trois encadrements vrais de u_n − I : lequel suffit ? | majorant (f(1)−f(0))/n ✓ ; f(1)−f(0) ; n(f(1)−f(0)) (C7) |
| 11 | `theoreme` | – | l'énoncé ; f décroissante : les inégalités se retournent ; f continue : admis | |
| | **3. Lire une somme** | | | |
| 12 | `hauteur` | N | n = 4, k = 3 : le terme 4/25 est l'aire d'un rectangle de largeur 1/4 ; sa hauteur ? | 0,64 ; pièges 0,16, 0,04 |
| 13 | `lire-u` | Q | n/(n²+k²) = (1/n) × ? | 1/(1+(k/n)²) ✓ ; 1/(1+k²), 1/(1+k²/n) (C5). Puis π/4 et la question 1-b de 2024 R, citée |
| 14 | `lire-autre` | N | limite de Σ k/(n²+k²) | (1/2) ln 2 ≈ 0,35 ; pièges 0,79, 0,21, 0,69 |
| 15 | `sans-facteur` | P | Σ 1/(1+(k/n)²), sans 1/n | +∞ ✓ ; π/4 (C4) ; 0 (C1) |
| 16 | `indices` | Q | 1/(n+1) au lieu de 1/n | la même limite ✓ ; plus petite (C8) ; 0 (C1) |
| 17 | `intervalle` | Q | (2/n) Σ √(1+2k/n) : de quel nombre à quel nombre va 1+2k/n ? | de 1 à 3 ✓ ; de 0 à 2 ; de 1 à 2 (C9). Puis la forme du cadre ; ∫₀² √(1+x) est la même intégrale |
| 18 | `pas` | N | limite de (1/n) Σ (3k/n)² | 3 ; pièges 9 (C9), 1/3, 27 |
| 19 | `rappel` | Q « Vérifie » | limite de Σ 1/(n+k) | ln 2 ✓ ; 1 − ln 2, π/4 (C5) |
| | **4. Des suites d'intégrales** | | | |
| 20 | `suite` | P | I_n = ∫₀¹ xⁿ/(1+x) dx | tend vers 0 ✓ ; vers 1/2 (C10) ; vers un nombre entre les deux |
| 21 | `suite-sens` | Q | sur [0 ; 1], quelle ligne ? | x^{n+1} ≤ xⁿ donc I_{n+1} ≤ I_n ✓ ; les deux autres (C11) |
| 22 | `suite-borne` | Q | par quoi majorer la fonction ? | xⁿ ✓ ; 1/(1+x) ; xⁿ/2 (C7) |
| 23 | `tranche` | Q | f décroissante : encadrer J_k = ∫_k^{k+1} f | f(k+1) ≤ J_k ≤ f(k) ✓ ; inversé, 0 ≤ J_k ≤ f(k+1) (C3) |
| 24 | `simplifie` | N | hauteurs 6, 3, 2, 1,5 : somme des f(k) − f(k+1), k de 0 à 2 | 4,5 ; pièges 4, 1,5 (C6), 12,5 |
| 25 | `approcher` | N | 1 − t ≤ 1/(1+t), intégrée de 0 à 0,2 : le minorant de ln 1,2 | 0,18 ; pièges 0,8, 0,98 (C12), 0,2 |
| | **5. L'autre axe** | | | |
| 26 | `volume-oy` | P | y = x² sur [0 ; 2] ; la région entre la courbe et (Oy) tourne : rayon de la tranche à la hauteur y ? | √y ✓ ; y ; y² (C13) |
| 27 | `volume-calcul` | N | V ÷ π | 8 ; pièges 2, 16/3, 32/5 (C13) |
| | **6. Au bac** | | barème affiché : seulement celui de ce que l'élève fait | |
| 28 | `bac-geste` | Q | 2024 R, ex. 2 : w_n = Σ (e^{n/(n²+k²)} − 1), premier geste ? | comparer à u_n ✓ ; sortir 1/n (C4) ; la limite de chaque terme (C1) |
| 29 | `bac-copie` | Q | 4-a (0,25) : la ligne qui permet 3-b | 0 ≤ x ≤ 1 pour chaque k ✓ ; … |
| 30 | `bac-tranche` | Q | 4-c (0,25) ; 4-b donnée | φ(x) ≥ φ(k/n) ✓ ; … (C3) |
| 31 | `bac-majorer` | Q | 5-a (0,5) : Σ (n/(n²+k²))² ≤ ? | 1/n ✓ ; 1 ; 1/n². Puis 5-b |
| 32 | `pas-beta` | Q | 2024 N, 2-a (0,5) ; la limite était imprimée : la phrase est citée après | (1/β)∫₀^β F⁻¹ ✓ ; … (C9) |
| 33 | `seul-somme` | Q | 2023 N, 2-a donnée : quelle f ? | √(1+e^{2x}) ✓ ; … (C5) |
| 34 | `seul-justifier` | Q | 2-b (0,5) : la ligne qui manque | f est continue ✓ ; positive ; croissante |
| 35 | `seul-telescope` | Q | 2022 N, E-1-b (0,5) ; f et 1-a données | f(0) − f(n) ✓ ; … (C6) |
| 36 | `seul-limite-l` | Q | E-2-c (0,25) : quel terme calculer ? | S₁ ✓ ; S₀ ; Δ₁ |
| 37 | `bac-redige` | écrit | **2025 N, III-1-b et III-2, sur 1 point** | quatre lignes à 0,25 |
| | **7. Bilan** | | | |
| 38 | `q1` | Q | copie : 1/n oublié | |
| 39 | `q2` | Q | copie : limite terme à terme | |
| 40 | `fin` | – | | |

**`bac-redige`.** Énoncé : banque `fonction-exponentielle`, `qIII-1a`, `qIII-1b`, `qIII-2`. Donné, en le disant : f(x) = e^x/(e^{2x}+e), f(1−x) = f(x) (I-1-a), ∫₀¹ f = 2∫₀^{1/2} f (I-4-b), ∫₀^{1/2} f = (1/√e)(arctan √e − π/4) (I-5-b), III-1-a. Lignes : t = 1 − x mène à J = ∫(1−t)f(t)dt ; J = ∫₀¹ f − J, donc le résultat ; S_n = (n/(n+1)) × (1/n)Σ g(k/n), g(x) = x f(x) continue sur [0 ; 1] ; n/(n+1) → 1, la limite et sa valeur. La coquille du sujet, (S_n)_{n ∈ ℕ} pour ℕ*, est gardée.

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Chaque terme tend vers 0, donc la somme aussi | `enigme` | `sans-facteur`, `indices`, `bac-geste`, `q2` | G3 |
| C2 | De plus en plus de termes, donc +∞ | `enigme` | | G3 |
| C3 | Bord haut et bord bas inversés | `rectangles` | `tranche`, `bac-tranche` | G1, G6 |
| C4 | Le facteur 1/n oublié | `sans-facteur` | `terme`, `q1` | G1, G3 |
| C5 | f mal lue : k au lieu de k/n | `lire-u` | `terme`, `lire-autre`, `seul-somme` | G2, G3 |
| C6 | Un terme de trop ou de moins | `gauche` | `simplifie`, `seul-telescope` | G1 |
| C7 | Un majorant qui ne tend pas vers la bonne limite suffit | `gendarmes` | `suite-borne` | G5, G9 |
| C8 | 1/(n+1) change la limite | `indices` | | G3 |
| C9 | Le segment ou le pas mal lus | `intervalle` | `pas`, `pas-beta` | G4 |
| C10 | La hauteur en un point décide de l'aire | `suite` | | G5 |
| C11 | On compare n et n+1 au lieu des fonctions | `suite-sens` | | G5 |
| C12 | Remplacer t par x au lieu d'intégrer | `approcher` | | G7 |
| C13 | Autour de (Oy), garder f(y) ou les bornes de x | `volume-oy` | `volume-calcul` | G8 |

## 6. Questions du bac, où elles sont travaillées

| Question lue | Étape |
|---|---|
| 2024 R, ex. 2 | 1-a `savoir-arctan` ; 1-b `lire-u` ; 4-a, 4-c, 5-a menées ; 2, 3, 4-b données ; 5-b dite |
| 2024 N, ex. 2 | 2-a `pas-beta` ; 2-b et 2-c : banque |
| 2023 N, ex. 2 | 2-b ; 1-a à 2-a données ou renvoyées à la banque |
| 2022 N, ex. 1, E | 1-b, 2-c menées ; 1-a montrée à `tranche` |
| 2025 N, ex. 1, III | 1-b et 2 : `bac-redige` ; 1-a donnée |
| 2017 N, ex. 4, P2 q4 | G6, avec d'autres fonctions |

## 7. Exercices générés (`exercices/integrales-sm-2.js`)

| Gabarit | Niv. | Capacité |
|---|---|---|
| G1 `rs-rectangles` : un terme, au-dessus ou au-dessous | 1 | 1.4.6 |
| G2 `rs-directe` : 1/n déjà sorti ; f, puis la limite | 1 | 1.4.6 |
| G3 `rs-cachee` : somme écrite avec n et k ; parfois 1/(n+1), parfois sans 1/n | 2 | 1.4.6 |
| G4 `rs-segment` : [a ; b], facteur qui n'est pas le pas | 2 | 1.4.6 |
| G5 `rs-suite` : sens, encadrement | 1 | 1.4.7 |
| G6 `rs-tranche` : u_n = ∫ₙ^{n+c} f | 2 | 1.4.7 |
| G7 `rs-approcher` : intégrer un encadrement donné | 2 | 1.4.4 |
| G8 `rs-volume` : autour de (Oy) | 1 | 1.4.3 |
| G9 `rs-rediger` : première ligne, ligne décisive | 3 | 1.4.6 |

La fonction de 2025 N, rédigée dans la leçon, n'est tirée nulle part. « À partir de quel n l'erreur est-elle plus petite que… » est retiré : aucun sujet lu ne le demande.

## 8. Ce que la révision a changé, points ouverts

**Changé.** Énigme avant « Ce qu'il faut savoir » (B11). Σ et les gendarmes préparés. « Sortir 1/n » découpé en deux étapes, un nombre puis le cas général. Des nombres tapés là où le sujet dit « calculer ». Options de même forme. `bac-redige` et deux copies ajoutées. Le pas décisif de 2024 R, 5-a, est demandé. Retirées : `seul-corde` (une distance), `seul-1-moins-x`, `seul-2025` (la question se rédige), `seul-u-reciproque` (banque). Les barèmes de questions données ne sont plus affichés.

**Constat non retenu.** Rédiger 2017 N, partie 2, question 4 : elle repose sur le théorème des accroissements finis, que cette leçon n'enseigne pas. La question de 2025 N est au cœur de la leçon.

**Points ouverts.**
- « Rotation de la courbe […] autour de l'un des deux axes » : pour (Oy), nous faisons tourner la région entre la courbe et cet axe [DÉDUIT]. Une recherche n'a donné aucun manuel marocain qui le précise. L'écran décrit donc la région, sans attribuer cette lecture au cadre ni au bac.
- 2019 R, 2020 N, 2022 R et 2025 R ne sont pas transcrits : la leçon ne dit rien d'eux.
- 2023 N : les signes ≤ et ℕ sont restitués par le vérificateur de la transcription ; 2023 N et 2024 N ont été vérifiés avant les quatre contrôles anti-cache.
- Aucun corrigé officiel au dépôt : le partage ligne par ligne est le nôtre, et la leçon le dit.

**Après les relectures de la leçon écrite.** `seul-somme` impose la forme (1/n) Σ f(k/n) : sans elle, √(1+eˣ) sur [0 ; 2] se défendait. Les hypothèses (continuité, repère orthonormé, f positive à `indices`) sont dites. G2, G3, G9 : tirages où la fonction fausse donnait la même réponse arrondie retirés. G5 : la question du sens part de la différence, et ne répète plus l'étape de la leçon.

**Histoire** (hors leçon) : Riemann présente cette définition à Göttingen en 1854, publiée en 1868 ([Riemann integral](https://en.wikipedia.org/wiki/Riemann_integral)).
