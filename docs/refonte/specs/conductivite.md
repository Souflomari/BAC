# La conductivité d'une solution : plan v3 (`conductivite`, chimie, PC, SM et SVT)

> **Statut : plan révisé le 26 décembre 2026 après deux critiques (pédagogie, fidélité au bac).** Leçon courte.
> Étiquettes : [V] vérifié ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets : 2010 N, 2013 R, 2015 N, 2019 N (PC), relus sur les scans (alloschool, cours 422 : `upload-70311/0002`, `upload-70329/0002` et `0003`, `upload-70340/0002` et `0003`, `upload-54757/0002` et `0003`) et comparés aux transcriptions du dépôt : aucun écart de fond [V].

**30 étapes** (26 pour un élève de SVT), « Vérifie » en 12ᵉ (40 %), douze nombres à taper, une question à rédiger. Six gabarits.

## 1. Portée

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| PC et SM `2.2.2.1`, SVT `2.2.4.1` « Utiliser la relation liant la conductance G, d'une partie de solution, aux concentrations molaires effectives [Xi] des ions Xi en solution. » | toutes | tous |

**Déjà enseigné, rappelé en une ligne ou par un lien** : x_f, x_max, τ, [H₃O⁺]_f = C τ (`transformations-non-totales`) ; K_A, pK_A et K_A = C τ²/(1 − τ) (`acides-bases`, étape `ka-tau`) ; le suivi d'une réaction et t½ (`cinetique`, étapes `methode` et `sigma`).

**Filières.** σ, G, τ et K_A : les trois. La ligne `2.1.2.3` cite « sa conductivité électrique, sa conductance » en PC et SM, et seulement quantité, concentration, avancement en SVT [V] ; nous en déduisons que suivre une réaction par G ne concerne que PC et SM [DÉDUIT], comme le dit déjà `cinetique`. `bac-conc` à `monte` portent « PC et SM », avec un bouton qui les saute. `bac-ions` (compter les ions) reste pour les trois.

**Non traité, notre choix [DÉDUIT]** (le cadre ne l'exclut pas) : le geste au laboratoire (étalonnage), le dosage conductimétrique, la température, G = I/U. La partie 4 est le calcul du TP 4 de l'annexe PC et SM (« Détermination de la constante d'équilibre chimique par mesure de la conductance »).

**Honnêteté sur le poids.** Sujets PC lus : 2010 N, 2013 R, 2015 N, 2019 N, 2021 N. Trois sur cinq vont de σ à τ puis pK_A ; deux (2010 N, 2021 N) suivent une réaction. Aucun sujet SM ou SVT de conductivité au dépôt ; un sujet SVT de 2026 (rattrapage), signalé par la bible, n'est pas transcrit : il n'est pas cité.

## 2. La chaîne des idées

1. Les molécules ne conduisent pas : ce sont les ions qui se déplacent.
2. Tous les ions ne se valent pas : chacun a son λ.
3. Chaque ion apporte λ × [X] ; on ajoute : σ = Σ λᵢ[Xᵢ]. S·m²·mol⁻¹ × mol·m⁻³ = S·m⁻¹ : [X] est en mol·m⁻³.
4. La cellule de mesure donne G = k σ.
5. À l'envers : σ donne [H₃O⁺], donc τ. Puis pH et K_A, mais là, en mol·L⁻¹.
6. Pendant une réaction, on compare les ions qui partent et ceux qui arrivent.

## 3. Figures

Scènes de types existants : `solution` (jeu ajouté : deux plaques dans un bécher, des ions qui se déplacent, un conductimètre), `barres` (λ des ions, puis les parts λ[X] empilées), `avancement`, `bac` (lignes de calcul), `quiz`, `end`.
**Garde** : l'afficheur reste masqué avant la réponse ; les parts empilées n'arrivent qu'après.

## 4. Les 30 étapes

P pari ; Q question à second essai ; N nombre tapé ; ✓ la bonne ; C : §5. λ en 10⁻³ S·m²·mol⁻¹ : H₃O⁺ 35,0 ; HO⁻ 19,9 ; Cl⁻ 7,63 ; HCO₂⁻ 5,46 ; Na⁺ 5,01 ; CH₃COO⁻ 4,09 ; C₆H₅COO⁻ 3,23.

| # | Étape | Type | Question | Réponses |
|---|---|---|---|---|
| | **0. L'énigme** | | | |
| 1 | `enigme` | P | eau salée et acide chlorhydrique, même concentration, autant d'ions : laquelle conduit le mieux ? | l'acide ✓ ; l'eau salée ; autant (C1). Tranché à `lambda` |
| | **1. Ce qu'il faut savoir** | | bouton « Passer à la suite » | |
| 2 | `savoir-unite` | N | 5,0·10⁻³ mol·L⁻¹ en mol·m⁻³ | 5 ; pièges 5·10⁻⁶, 5·10⁻³ (C4) |
| 3 | `savoir-tau` | N | C = 10 mol·m⁻³, τ = 0,30 : [H₃O⁺]_f | 3 ; pièges 33, 7 |
| | **2. Ce qui conduit** | | | |
| 4 | `sucre` | P | du sucre (des molécules) dans l'eau salée : elle conduit… | presque pareil ✓ ; mieux (C3) ; beaucoup moins bien |
| 5 | `mouvement` | P | que font Na⁺ et Cl⁻ entre les plaques ? | ils partent en sens opposés ✓ ; dans le même sens ; ils restent, des électrons passent (C2) |
| 6 | `lambda` | Q | λ ; eau salée, soude, acide chlorhydrique, même concentration : laquelle conduit le mieux ? | l'acide ✓ ; … (C1). Tranche l'énigme |
| 7 | `somme` | N | σ = Σ λᵢ[Xᵢ] ; eau salée, C = 10 mol·m⁻³ | 0,126 ; pièges 0,0763 et 0,0501 (C7), 0,0632 |
| | **3. Écrire σ, écrire G** | | | |
| 8 | `sigma-litre` | N | eau salée, C = 2,0·10⁻³ mol·L⁻¹ : σ | 0,025 ; piège 2,5·10⁻⁵ (C4) |
| 9 | `cellule` | N | G = k σ, k = 0,010 m : G de cette solution | 2,5·10⁻⁴ ; pièges 2,5 (division), 0,025 (C5) |
| 10 | `retrouver-c` | N | même cellule, G = 6,3·10⁻⁴ S, eau salée : C en mol·m⁻³ | 5,0 ; pièges 0,050 (k oublié, C5), 12,6 et 8,3 (C7) |
| 11 | `especes` | Q | acide éthanoïque ; on néglige HO⁻ : σ ? | λ₁[H₃O⁺] + λ₂[CH₃COO⁻] ✓ ; … + λ₂C (C8) ; … + λ₃[CH₃COOH] (C3) |
| 12 | `rappel` | Q « Vérifie » | soude, 4,0·10⁻³ mol·L⁻¹ : σ | 1,0·10⁻¹ ✓ ; 1,0·10⁻⁴ (C4) ; 8,0·10⁻² (C7) |
| | **4. De σ à l’acidité** | | acide éthanoïque, C = 2,0·10⁻² mol·L⁻¹, σ = 2,3·10⁻² S·m⁻¹ | |
| 13 | `remonter` | Q | [H₃O⁺]_f = | σ/(λ₁+λ₂) ✓ ; σ/λ₁ (C7) ; σ/λ₁ + σ/λ₂ |
| 14 | `calc-h` | N | [H₃O⁺]_f en mol·m⁻³ | 0,59 ; pièges 0,66, 5,6 |
| 15 | `calc-tau` | N | τ | 0,029 ; pièges 29 (C4), 0,29 |
| 16 | `calc-ph` | N | pH | 3,2 ; piège 0,23 (C6). Puis la règle : avec λ, mol·m⁻³ ; pH et K_A, mol·L⁻¹ |
| 17 | `calc-pka` | N | pK_A | 4,75 ; piège 1,75 (C6) |
| | **5. Une réaction suivie** | | 2010 N | |
| 18 | `bac-ions` | Q | question 1 (0,75) : les ions présents | Na⁺, OH⁻, HCO₂⁻ ✓ ; sans Na⁺ (C7) ; avec CH₃OH (C3) |
| 19 | `bac-conc` | Q | PC, SM : tableau donné ; [OH⁻] = | (n_B − x)/V ✓ ; n_B/V − x ; (n_B − x)V |
| 20 | `bac-g` | N | PC, SM : question 3 (1), le coefficient de x | −0,72 ; pièges 0,72, −1,44·10⁻², 1,27. Le résultat imprimé est cité après |
| 21 | `bac-baisse` | Q | PC, SM : question 4 (0,5) | HCO₂⁻ conduit moins bien que OH⁻ ✓ ; OH⁻ disparaît sans être remplacé (C1) ; HCO₂⁻ se forme moins vite |
| 22 | `monte` | Q | PC, SM : trois équations, laquelle fait monter G ? | R-Cl + 2 H₂O → R-OH + H₃O⁺ + Cl⁻ ✓ ; saponification ; H₃O⁺ + HO⁻ → 2 H₂O |
| | **6. Au bac** | | | |
| 23 | `bac-exprimer` | Q | 2019 N, 3.1 (0,75) | (λ₁ + λ₂)[H₃O⁺] ✓ ; λ₁λ₂[H₃O⁺] ; λ₁[H₃O⁺] + λ₂ |
| 24 | `bac-geste` | Q | 2015 N, 1-1 (0,75), exemple commenté : premier geste ? | [H₃O⁺] à partir de σ ✓ ; le pH ; K_A |
| 25 | `bac-pka` | N | 2015 N, 1-3 (0,75) ; C en mol.m⁻³ | 4,25 ; piège 1,25 (C6) |
| 26 | `bac-redige` | écrit | **2013 R, 1-2, 1-3, 1-4 (1,75 point)** | cinq lignes |
| 27 | `bac-tau` | N | 2019 N, 3.2 : la valeur (une partie des 0,75) ; C en mol.L⁻¹ | 0,22 ; piège 225 (C4) |
| | **7. Bilan** | | | |
| 28 | `q1` | Q | copie : pK_A avec C en mol·m⁻³ (C6) | |
| 29 | `q2` | Q | copie : soude, Na⁺ oublié (C7) | |
| 30 | `fin` | – | | |

**`bac-redige`.** Énoncé et données mot pour mot, coquilles comprises (« la concentrations molaires effectives », « sa conductivité molaire ioniques », « Trover », « pKa »). L'équation est donnée (question 1-1). Lignes : σ = (λ + λ′)Cτ, donc τ = σ/(C(λ + λ′)) (0,5) ; τ ≈ 0,20 (0,25) ; [H₃O⁺] = Cτ ≈ 9,9·10⁻⁴ mol·L⁻¹, pH ≈ 3,0 (0,5) ; K_A = Cτ²/(1 − τ) avec C = 5,0·10⁻³ mol·L⁻¹ (0,25) ; pKa ≈ 3,6 (0,25).

## 5. Conceptions → étape

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Autant d'ions, donc même conductivité | `enigme` | `lambda`, `bac-baisse` | G5 |
| C2 | Des électrons traversent la solution | `mouvement` | | – |
| C3 | Les molécules comptent aussi | `sucre` | `especes`, `bac-ions` | G3, G5 |
| C4 | [X] laissée en mol·L⁻¹ dans σ | `sigma-litre` | `rappel`, `calc-tau`, `bac-tau` | G1 à G4, G6 |
| C5 | G et σ confondues, k oublié | `cellule` | `retrouver-c` | G2 |
| C6 | C en mol·m⁻³ dans le pH ou K_A | `calc-ph` | `calc-pka`, `bac-pka`, `q1` | G4, G6 |
| C7 | Un ion oublié, souvent le spectateur | `somme` | `rappel`, `bac-ions`, `q2` | G1, G5, G6 |
| C8 | L'acide faible est entièrement ionisé | `especes` | | G3, G6 |

## 6. Exercices générés (`exercices/conductivite.js`)

| Gabarit | Niv. | Filières |
|---|---|---|
| G1 `cd-sigma` : solution entièrement ionisée, σ à partir de C en mol·L⁻¹ | 1 | toutes |
| G2 `cd-conductance` : de G et k à σ, puis à C | 1 | toutes |
| G3 `cd-tau` : acide faible, [H₃O⁺] puis τ | 2 | toutes |
| G4 `cd-pka` : de σ à pK_A, C dans l'une ou l'autre unité | 2 | toutes |
| G5 `cd-suivi` : saponification, G = a x + b, le sens de variation | 2 | PC et SM |
| G6 `cd-copie` : la ligne fausse d’une copie, puis la bonne valeur | 3 | toutes |

## 7. Place

`pilotes.ts` : après `acides-bases`, avant `dosage`, chapitre `etat-equilibre`, sans restriction de filière. Le cadre place la relation (2.2.2.1) avant K_A ; mais trois sujets sur cinq vont jusqu'à pK_A, et il faut pour cela les deux leçons d'avant. Le chapitre `etat-equilibre` n'avait aucune leçon ; Q_r et K sont enseignés dans `acides-bases`, vers laquelle la leçon renvoie.

Pas de contradiction avec `cinetique` : `methode` explique une baisse par des ions qui disparaissent, `bac-baisse` par un ion remplacé ; le retour oppose les deux cas.

## 8. Ce que la révision a changé

- G est calculée dans les deux sens (`cellule`, `retrouver-c`) : la première version n'en parlait qu'en mots.
- HO⁻ est négligé en le disant (`especes`), comme dans trois sujets.
- `lambda` coupée en deux (`lambda`, `somme`) ; `sucre` passe avant et ne parle plus de σ.
- Le pH se calcule (`calc-ph`), et les deux sens de conversion sont annoncés.
- 2010 N : l'étape n/V est ajoutée, et le coefficient est tapé avant d'être cité. `remplace` retirée : la question 4 du sujet fait ce travail.
- 2019 N 3.2 imprime la formule que 2013 R demande de trouver : elle passe après la rédaction.
- C7 et C8 séparées de C1 et C3 ; leurres refaits (`lambda`, `remonter`, `monte`, `q1`, `q2`).

**Points ouverts.** `monte` ne vient d'aucun sujet lu : c'est un transfert. `bac-baisse` recoupe une question d'exercice de `cinetique`, avec une autre réaction.
