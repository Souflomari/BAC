# La conductivité d'une solution : plan v3 (`conductivite`, chimie, PC, SM et SVT)

> **Statut : première version, 26 décembre 2026, avant critique.** Leçon courte.
> Étiquettes : [V] vérifié ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets : 2010 N, 2013 R, 2015 N, 2019 N (PC), relus sur les scans (alloschool, cours 422 : `upload-70311/0002`, `upload-70329/0002` et `0003`, `upload-70340/0002` et `0003`, `upload-54757/0002` et `0003`) et comparés aux transcriptions du dépôt : aucun écart de fond [V].

**27 étapes**, « Vérifie » en 11ᵉ (41 %), sept nombres à taper, une question à rédiger. Six gabarits.

## 1. Portée

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| PC et SM `2.2.2.1`, SVT `2.2.4.1` « Utiliser la relation liant la conductance G, d'une partie de solution, aux concentrations molaires effectives [Xi] des ions Xi en solution. » | toutes | tous |

**Déjà enseigné, rappelé en une ligne ou par un lien** : x_f, x_max, τ, [H₃O⁺]_f = C τ (`transformations-non-totales`) ; K_A, pK_A et K_A = C τ²/(1 − τ) (`acides-bases`, étape `ka-tau`) ; le suivi d'une réaction et t½ (`cinetique`, étapes `methode` et `sigma`).

**Filières.** σ, G, τ et K_A : les trois. Suivre une réaction par G : PC et SM seulement (`2.1.2.3` cite « sa conductivité électrique, sa conductance » ; la ligne SVT ne cite que quantité, concentration, avancement) [V]. Les étapes `remplace` à `bac-baisse` portent donc « PC et SM », avec un bouton qui les saute. C'est ce que dit déjà `cinetique`.

**Hors de la leçon.** Mesure au laboratoire (étalonnage, réglages), dosage conductimétrique, influence de la température, G = I/U.

**Honnêteté sur le poids.** Sujets PC lus : 2010 N, 2013 R, 2015 N, 2019 N, 2021 N. Aucun sujet SVT du dépôt ; un sujet SVT de 2026 (rattrapage) est signalé par la bible, il n'est pas transcrit : il n'est pas cité.

## 2. La chaîne des idées

1. Dans l'eau, ce sont les ions qui portent le courant. Les molécules ne comptent pas.
2. Tous les ions ne se valent pas : chacun a son λ.
3. Chaque ion apporte λ × [X] ; on ajoute : σ = Σ λᵢ[Xᵢ]. La cellule de mesure donne G = k σ.
4. λ est en S·m²·mol⁻¹ : [X] se met en mol·m⁻³.
5. À l'envers : σ mesurée donne [H₃O⁺], donc τ. Puis K_A et pH, mais là C est en mol·L⁻¹.
6. Pendant une réaction, on compare les ions qui partent et ceux qui arrivent.

## 3. Figures

Scènes de types existants : `solution` (jeu ajouté `cellule` : deux plaques dans un bécher, des ions qui se déplacent, un conductimètre), `barres` (λ des ions, puis les parts λ[X] empilées), `bac`, `quiz`, `end`.
**Garde** : l'afficheur reste masqué avant la réponse ; les barres empilées n'arrivent qu'après.

## 4. Les 27 étapes

P pari ; Q question à second essai ; N nombre tapé ; ✓ la bonne ; C : §5. λ en 10⁻³ S·m²·mol⁻¹ : H₃O⁺ 35,0 ; HO⁻ 19,9 ; Cl⁻ 7,63 ; HCO₂⁻ 5,46 ; Na⁺ 5,01 ; CH₃COO⁻ 4,09 ; C₆H₅COO⁻ 3,23.

| # | Étape | Type | Question | Réponses |
|---|---|---|---|---|
| | **0. L'énigme** | | | |
| 1 | `enigme` | P | eau salée (Na⁺, Cl⁻) et acide chlorhydrique (H₃O⁺, Cl⁻), même concentration, autant d'ions : laquelle conduit le mieux ? | l'acide ✓ ; l'eau salée ; autant l'une que l'autre (C1). Tranché à `lambda` |
| | **1. Ce qu'il faut savoir** | | bouton « Passer à la suite » | |
| 2 | `savoir-unite` | N | 2,0·10⁻³ mol·L⁻¹ en mol·m⁻³ | 2 ; pièges 2·10⁻⁶, 2·10⁻³ (C4) |
| 3 | `savoir-tau` | N | C = 10 mol·m⁻³, τ = 0,20 : [H₃O⁺]_f | 2 ; pièges 50, 8 |
| | **2. Ce qui conduit** | | | |
| 4 | `qui-porte` | P | qui transporte le courant entre les plaques ? | des ions ✓ ; des électrons (C2) ; des molécules d'eau (C3) |
| 5 | `sucre` | P | on ajoute un peu de sucre (des molécules) à l'eau salée | σ ne change presque pas ✓ ; augmente (C3) ; diminue |
| 6 | `lambda` | P | λ défini ; chaque ion apporte λ[X] ; λ(H₃O⁺) est 7 fois λ(Na⁺) ; on remplace Na⁺ par H₃O⁺ : σ est… | multipliée par moins de 7 ✓ (3,4) ; par 7 ; inchangée (C1) |
| 7 | `sigma-calc` | N | eau salée, C = 10 mol·m⁻³ : σ | 0,126 ; pièges 0,0763, 0,0501, 0,063 |
| | **3. Écrire σ, écrire G** | | | |
| 8 | `especes` | Q | acide éthanoïque dans l'eau : quelle expression de σ ? | λ₁[H₃O⁺] + λ₂[CH₃COO⁻] ✓ ; λ₁[H₃O⁺] + λ₂C ; (λ₁ + λ₂)C (C3) |
| 9 | `sigma-litre` | N | eau salée, C = 2,0·10⁻³ mol·L⁻¹ : σ | 0,025 ; piège 2,5·10⁻⁵ (C4) |
| 10 | `cellule` | P | même solution, autre cellule (k double) | G change, σ non ✓ ; les deux ; ni l'une ni l'autre (C5). Puis G = k σ |
| 11 | `rappel` | Q « Vérifie » | soude, 4,0·10⁻³ mol·L⁻¹ : σ | 1,0·10⁻¹ ✓ ; 1,0·10⁻⁴ (C4) ; 8,0·10⁻² (C1) |
| | **4. De σ à K_A** | | acide éthanoïque, C = 2,0·10⁻² mol·L⁻¹, σ = 2,3·10⁻² S·m⁻¹ | |
| 12 | `remonter` | Q | les deux ions se forment un pour un : [H₃O⁺] = | σ/(λ₁+λ₂) ✓ ; σ/λ₁ ; σ/(λ₁λ₂) |
| 13 | `calc-h` | N | [H₃O⁺]_f en mol·m⁻³ | 0,59 ; pièges 0,66, 5,6 |
| 14 | `calc-tau` | N | τ | 0,029 ; pièges 29 (C4), 0,29 |
| 15 | `quelle-unite` | Q | dans K_A = Cτ²/(1 − τ), C se met en… | mol·L⁻¹ ✓ ; mol·m⁻³ ; l'une ou l'autre (C6). Puis pH |
| 16 | `calc-pka` | N | pK_A | 4,75 ; piège 1,75 (C6) |
| | **5. Pendant une réaction (PC et SM)** | | bouton qui saute à `bac-tau` | |
| 17 | `remplace` | P | HO⁻ remplacé un pour un par CH₃COO⁻ : G | baisse ✓ ; ne change pas (C1) ; monte |
| 18 | `monte` | Q | trois équations : dans laquelle G monte-t-elle ? | celle qui crée H₃O⁺ et Cl⁻ à partir de molécules ✓ |
| | **6. Au bac** | | | |
| 19 | `bac-ions` | Q | 2010 N, 1 (0,75) : les ions présents à l'instant t | Na⁺, OH⁻, HCO₂⁻ ✓ ; sans Na⁺ (C7) ; avec CH₃OH (C3) |
| 20 | `bac-g` | Q | 2010 N, 3 (1) : la bonne ligne de départ | (k/V)[λ(Na⁺)n_B + λ(OH⁻)(n_B − x) + λ(HCO₂⁻)x] ✓ ; sans Na⁺ (C7) ; OH⁻ constant |
| 21 | `bac-baisse` | Q | 2010 N, 4 (0,5) : la raison | OH⁻ remplacé par un ion de plus petit λ ✓ ; moins d'ions (C1) ; Na⁺ disparaît (C7) |
| 22 | `bac-tau` | N | 2019 N, 3.2 (0,75) : C en mol.L⁻¹ | 0,22 ; piège 225 (C4) |
| 23 | `bac-pka` | N | 2015 N, 1-3 (0,75) : C en mol.m⁻³ | 4,25 ; piège 1,25 (C6) |
| 24 | `bac-redige` | écrit | **2013 R, 1-2, 1-3, 1-4 (1,75 point)** | cinq lignes |
| | **7. Bilan** | | | |
| 25 | `q1` | Q | copie : τ = 180 (C4) | |
| 26 | `q2` | Q | copie : σ = λ₁[H₃O⁺] + λ₂C (C3) | |
| 27 | `fin` | – | | |

**`bac-redige`.** Énoncé et données mot pour mot, coquilles comprises (« la concentrations molaires effectives », « sa conductivité molaire ioniques », « Trover », « pKa »). Lignes : σ avec les deux ions, concentrations égales à Cτ, donc τ = σ/(C(λ + λ′)) (0,5) ; τ ≈ 0,20 (0,25) ; [H₃O⁺] = Cτ ≈ 0,99 mol·m⁻³ = 9,9·10⁻⁴ mol·L⁻¹ (0,25) ; pH ≈ 3,0 (0,25) ; K_A avec C en mol·L⁻¹, pKa ≈ 3,6 (0,5).

## 5. Conceptions → étape

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Autant d'ions, donc même conductivité | `enigme` | `lambda`, `remplace`, `bac-baisse` | G5 |
| C2 | Des électrons traversent la solution | `qui-porte` | | – |
| C3 | Toutes les espèces comptent, molécules comprises | `sucre` | `especes`, `bac-ions`, `q2` | G3, G6 |
| C4 | [X] laissée en mol·L⁻¹ dans σ | `sigma-litre` | `calc-tau`, `bac-tau`, `q1` | G1 à G4, G6 |
| C5 | G et σ sont la même chose | `cellule` | | G2 |
| C6 | C en mol·m⁻³ dans K_A ou le pH | `quelle-unite` | `calc-pka`, `bac-pka`, `bac-redige` | G4, G6 |
| C7 | Un ion spectateur ne compte pas | `bac-ions` | `bac-g`, `bac-baisse` | G5 |

## 6. Exercices générés (`exercices/conductivite.js`)

| Gabarit | Niv. | Filières |
|---|---|---|
| G1 `cd-sigma` : solution entièrement ionisée, σ à partir de C en mol·L⁻¹ | 1 | toutes |
| G2 `cd-conductance` : de G et k à σ, puis à C | 1 | toutes |
| G3 `cd-tau` : acide faible, [H₃O⁺] puis τ | 2 | toutes |
| G4 `cd-pka` : de σ à pK_A, C dans l'une ou l'autre unité | 2 | toutes |
| G5 `cd-suivi` : saponification, G = a x + b, le sens de variation | 2 | PC et SM |
| G6 `cd-copie` : la première ligne fausse d'une copie | 3 | toutes |

## 7. Place

`pilotes.ts` : après `acides-bases`, avant `dosage`, chapitre `etat-equilibre`, sans restriction de filière. La relation est dans la capacité 2.2.2.1, avant K_A dans le cadre ; mais les sujets la demandent toujours pour aller jusqu'à τ, puis pK_A : il faut les deux leçons d'avant. Le chapitre `etat-equilibre` n'avait aucune leçon.

## 8. Ce que la révision a changé, points ouverts

À écrire après les critiques.
