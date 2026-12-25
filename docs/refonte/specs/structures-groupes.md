# Structures algébriques 1 : lois et groupes (`structures-groupes`, maths, SM-A et SM-B)

> **Statut : leçon écrite le 25 décembre 2026, d'après le plan révisé le même jour** après deux critiques (pédagogie, fidélité au bac) et une seconde lecture des
> scans ; ce qui a changé est au §9. Leçon 1 sur 2 des structures ; la suite est [`structures-corps.md`](structures-corps.md).
> Les textes de l'écran vivent dans le moteur ; ce plan fixe l'ordre, les questions, les réponses et les leurres.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [DÉDUIT] notre lecture.
> Toutes les valeurs sont refaites par `structures-groupes-outils.js`, qui refuse de se charger si l'une d'elles est fausse.

**48 étapes**, « Vérifie » en 22ᵉ (46 %). Huit gabarits.

## 0. Pourquoi deux leçons pour le chapitre, espaces vectoriels compris

| Leçon | Ce qui tient ensemble | Au bac |
|---|---|---|
| 1. `structures-groupes` | **Une seule loi** : interne, propriétés, neutre, symétrique, groupe, sous-groupe, homomorphisme, transport | 2024 rattrapage, exercice 4 ; 2020 normale, exercice 2, en entier |
| 2. `structures-corps` | **Une loi de plus** : × (anneau, corps) ou la multiplication par un réel (espace vectoriel) | 2023 normale, exercice 5, partie I ; 2025 normale, exercice 4, en entier |

- **La coupe suit les sujets.** 2019, 2020, 2024 (les deux sessions) ne posent que des groupes. 2017, 2022, 2023 et 2025 ajoutent la seconde loi.
- **Pas de troisième leçon pour les espaces vectoriels.** Dans les neuf sujets de structures sûrs que nous avons lus (sept de session normale, deux de rattrapage), ils pèsent en tout 0,25 point (2023 normale) ; un sujet retypé (2018) leur donne 0,75. Le cadre leur donne pourtant trois capacités : elles sont toutes enseignées, en sept étapes.
- **Leur place est dans la leçon 2, après l'anneau.** Dans deux des neuf sujets (2022 et 2023 normales), l'ensemble est fait des matrices aI + bK : un plan. Dire « (I, K) est une base » réduit alors toute la multiplication à une question : que vaut K² ?
- Une seule leçon ferait plus de 60 étapes.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 5) | Étapes | Gabarits |
|---|---|---|
| `sm 2.4.1` « Reconnaitre une loi de composition interne et ses propriétés. » | `composer` à `symetrique`, `bac-commut`, `bac-assoc`, `bac-neutre` à `bac-autre-cote`, `seul-stable` | G1, G2, G3, G8 |
| `sm 2.4.2` « Reconnaitre les structures algébriques figurant au programme (groupe, anneau, corps et espace vectoriel). » (en partie : groupe) | `groupe`, `bac-pas-groupe`, `bac-contre-exemple` | G4 |
| `sm 2.4.3` « Maitriser les techniques des opérations dans les ensembles usuels et dans les diverses structures algébriques figurant au programme. » (en partie) | `simplifier`, `symetrique-produit`, `bac-assoc`, `matrices`, `seul-phi` | G3, G8 |
| `sm 2.4.4` « Utiliser les structures algébriques des ensembles usuels dans l'étude des structures d'autres ensembles. » | `heritage`, `conclure`, `bac-transport`, `seul-neutre` | G5, G7 |
| `sm 2.4.5` « Transférer la structure algébrique d'un ensemble muni d'une loi de composition interne vers un autre ensemble muni d'une loi de composition interne en utilisant les concepts d'homomorphisme et d'isomorphisme. » | `bonne-table` à `isomorphisme`, `bac-transport`, `seul-phi`, `seul-neutre` | G6, G7 |
| `sm 2.4.6` « Utiliser la propriété caractéristique d'un sous-espace vectoriel et celle d'un sous-groupe. » (en partie : sous-groupe) | `sous-groupe` à `heritage`, `bac-sous-groupe`, `bac-redige` | G5 |

### 1.2 Hors de cette leçon
- Dans la leçon 2 : anneau, corps, « intègre », transport de deux lois, espace vectoriel. La leçon 1 ne nomme pas la leçon 2 et n'y renvoie pas : elle n'existe pas encore.
- Hors du texte du cadre, laissé dehors : le noyau d'un homomorphisme, l'ordre d'un élément, les groupes cycliques, le théorème de Lagrange. La leçon actuelle enseigne le noyau ; ici, une fiche « pour aller plus loin ».

## 2. La chaîne des idées

1. **Composer.** Deux gestes à la suite font un geste : une loi. Son résultat reste dans l'ensemble.
2. **Pour tous, ou un seul.** Une propriété se prouve avec des lettres ; un seul couple suffit à la réfuter.
3. **Ne rien faire, défaire.** Le neutre, le symétrique, toujours des deux côtés.
4. **Le groupe.** Quatre exigences. Ce qu'on y gagne : le droit de simplifier.
5. **Un groupe dans un groupe.** Presque tout s'hérite ; il reste une ligne à vérifier, et on dit pourquoi elle suffit.
6. **La même table, déguisée.** Une application qui respecte les lois transporte la structure. Trois faits, puis « donc ».
7. **La copie.** 2024 rattrapage commenté ; 2020 normale menée par l'élève ; 2024 normale, question 5, rédigée sur papier.

**L'énigme.** Un matelas a deux faces et deux bouts : quatre positions. L'élève répète un geste, puis un autre : deux positions à chaque fois. Question laissée ouverte : un geste inventé, en en enchaînant plusieurs, ferait-il mieux ? La réponse vient du cours (`enigme`) : la table est fermée, donc tout enchaînement est N, P, C ou T ; sa diagonale ne contient que N. La roue, elle, passe par ses quatre positions (`deux-tables`).

**L'exemple qui revient** : x * y = xy − 3x − 3y + 12 sur ℝ − {3}. Stable (`stable`), neutre 4, symétrique de 5 : 7/2 ; puis un nouveau nom, X = x − 3, change * en × (`renommer`) ; et la leçon conclut : c'est un groupe commutatif (`conclure`).

## 3. Les scènes

| Scène | Copiée de | Sert à |
|---|---|---|
| `matelas` | `plan` (`complexes-4-scenes-b.js`) : une figure, des étiquettes, une transformation | l'énigme, `composer` |
| `tables` | `grille` et `trois` (`denombrement-scenes-a.js`) | `remplir`, `enigme`, `deux-tables`, `bonne-table` |
| `cadran` | le cercle et son rayon de `plan` | `horloge` |
| `axes` | les graduations et les points de `plan` | `renommer`, `image-symetrique` |
| `copie` | `bac` (`transformations-non-totales-scenes-d.js`) : une copie qui s'écrit ligne à ligne | toutes les preuves, `matrices`, « Ce qu'il faut savoir » |
| `quiz`, `end` | `complexes-4-scenes-c.js` | bilan |

**La copie est la figure des preuves** : une ligne, sa raison dessous ; la ligne que l'élève choisit s'écrit après sa réponse. **La figure-clé** : la table du matelas, puis l'horloge à côté, puis {1, i, −1, −i} ; les cases se colorient deux par deux.
**Garde (M9)** : `matelas` ne compte pas à la place de l'élève ; `remplir` a ses trois cases vides ; `deux-tables` et `bonne-table` ne colorient rien avant la réponse ; `copie` marque d'un « ? » la ligne attendue.
**Mouvement réduit** : l'état final.

## 4. Les 48 étapes

P = pari ; Q = question à options, second essai après l'indice ; S = l'élève saisit sa réponse ; M = manipulation ; R = rédaction sur papier. C1 à C9 : §5.

| | Clé | | La question | ✓ | ✗ |
|---|---|---|---|---|---|
| | **0. L'énigme** | | | | |
| 1 | `matelas` | M | Répète un même geste. Essaie au moins deux gestes. | | |
| 2 | `matelas-pari` | P | Un geste inventé, fait de plusieurs gestes : combien de positions au plus ? | 2 (gardé pour `enigme`) | 3 ; 4 |
| | **1. Ce qu'il faut savoir** | | | | |
| 3 | `sav-test` | Q | « x − y = y − x pour tous x et y » : que faut-il pour prouver que c'est faux ? | un seul couple où l'égalité est fausse | plusieurs couples ; un calcul avec des lettres |
| 4 | `sav-rappel` | | ∀ et ∃ ; 2ⁿ ÷ 2ᵐ = 2ⁿ⁻ᵐ ; bijection | | |
| | **2. Composer** | | | | |
| 5 | `composer` | Q | Sur le côté, puis à plat : quel geste seul ? | T | C ; P |
| 6 | `remplir` | M | Trois cases : P puis T, T puis C, T puis T | C ; P ; N | |
| 7 | `enigme` | Q | Un enchaînement aussi long qu'on veut est égal à… | N, P, C ou T | N, toujours ; un geste nouveau, parfois |
| 8 | `interne` | Q | Pour quel ensemble l'addition est-elle interne ? | les entiers pairs | impairs (C1) ; premiers (C1) |
| | **3. Une loi, ses propriétés** | | | | |
| 9 | `stable` | Q | x * y − 3 = (x − 3)(y − 3) : pourquoi jamais nul ? | x ≠ 3 et y ≠ 3 | x ≠ 0 et y ≠ 0 ; x ≠ y |
| 10 | `moyenne` | Q | La moyenne est… | commutative, pas associative | l'inverse (C2) ; les deux (C2) |
| 11 | `quelconque` | Q | (1 * 2) * 5 = 1 * (2 * 5) : que manque-t-il à cette preuve ? | le même calcul avec x, y, z | avec des négatifs (C3) ; avec 2, 1 et 5 (C3) |
| 12 | `neutre` | S | e tel que x * e = e * x = x | 4 | 1 et 0 (C4) ; 3 |
| 13 | `deux-cotes` | Q | x ⊥ y = x + 2y ; « x ⊥ 0 = x, donc 0 est neutre » : que faut-il encore vérifier ? | 0 ⊥ x = x, pour tous les x | 0 ⊥ 0 = 0 ; x ⊥ 1 ≠ x |
| 14 | `symetrique` | S | y tel que 5 * y = 4 | 7/2 | 1/5 (C4) ; 4 (C5) ; −5 |
| | **4. Le groupe** | | | | |
| 15 | `groupe` | Q | (ℝ, ×) n'est pas un groupe : pourquoi ? | 0 n'a pas de symétrique | −1 n'a pas de symétrique (C5) ; pas de neutre (C5) |
| 16 | `simplifier` | Q | a′ * (a * x) = a′ * (a * y) : le membre de gauche, à la ligne suivante ? | (a′ * a) * x | (a * a′) * x (C6) ; (a′ * x) * a (C6) |
| 17 | `symetrique-produit` | Q | Le symétrique de a * b ? | b′ * a′ | a′ * b′ (C6) ; b * a |
| | **5. Un groupe dans un groupe** | | | | |
| 18 | `sous-groupe` | Q | {1, 2, 4, 8, …} dans (ℝ*₊, ×) : que manque-t-il ? | des symétriques | un neutre ; la stabilité (C1) |
| 19 | `pourquoi` | Q | On sait que x * y′ ∈ H pour tous x, y de H. Quel choix donne le neutre ? | y = x | y = x′ ; x = e |
| 20 | `critere` | Q | K = {2ⁿ} : la ligne décisive ? | x × 1/y = 2ⁿ⁻ᵐ, n − m ∈ ℤ | x × y = 2ⁿ⁺ᵐ, n + m ∈ ℤ ; n − m ∈ ℕ |
| 21 | `heritage` | Q | D'où vient l'associativité dans K ? | de ℝ*₊, qui contient K | de la stabilité de K ; de la commutativité (C2) |
| 22 | `rappel` | Q, « Vérifie » | x * y = x + y + 5 : le neutre ? | −5 | 0 (C4) ; 5 |
| | **6. La même table, déguisée** | | | | |
| 23 | `horloge` | S | Cadran à quatre heures : il est 3 h, avance de 2 h | 1 | 5 |
| 24 | `deux-tables` | Q | 1 h, répétée, montre les quatre heures. Quel geste du matelas peut s'appeler 1 h ? | aucun des trois | P, tourner à plat (C7) ; C ou T, basculer (C7) |
| 25 | `bonne-table` | Q | {1, i, −1, −i} : 1 h devient i. Que devient 2 h ? | −1 | 2i (C8) ; −i |
| 26 | `renommer` | Q | Quel nom X donner à x pour que * devienne × ? | X = x − 3 | x + 3 ; 3x |
| 27 | `homomorphisme` | Q | φ(X) = X + 3 : que vaut φ(X) * φ(Y) ? | (X + 3 − 3)(Y + 3 − 3) + 3 | (X + 3)(Y + 3) (C8) ; (X + 3)(Y + 3) + 3 ; (X + 3 + 3)(Y + 3 + 3) + 3 |
| 28 | `image` | Q | φ(ℝ*) = ℝ − {3} : un sens est fait. L'autre ? | y ≠ 3 : y = φ(y − 3), et y − 3 ≠ 0 | y = φ(y + 3) ; « si φ(X) = 3, alors X = 0 » (le même sens) |
| 29 | `image-symetrique` | S | 1 = φ(−2) : le symétrique de 1 pour * ? | 5/2 | 1 (C9) ; −1/2 (C9) |
| 30 | `transport` | Q | φ : homomorphisme du groupe (A, ⊥) vers (B, T). Que peut-on affirmer ? | φ(A) est un groupe pour T | B est un groupe (C7) ; φ est bijective (C7) |
| 31 | `conclure` | Q | La phrase finale sur ℝ − {3} : quel fait manque ? | (ℝ*, ×) est un groupe commutatif | φ est une bijection (C7) ; la loi * est interne |
| 32 | `isomorphisme` | Q | Lequel est un isomorphisme ? | ln x, de (ℝ*₊, ×) vers (ℝ, +) | ln x, de (ℝ*₊, +) vers (ℝ, ×) (C8) ; ln \|x\|, de (ℝ*, ×) vers (ℝ, +) |
| | **7. Au bac** (2024 rattrapage, ex. 4) | | | | |
| 33 | `bac-commut` | S | 2i * 1 | 32 | 2 (C6) ; 10 |
| 34 | `bac-assoc` | Q | La partie réelle du second membre | x(y′y″) + y⁵(x′y″ + y′⁵x″) | (yy′)⁵ à la place de y⁵ ; y′ à la place de y′⁵ |
| 35 | `bac-pas-groupe` | Q | Si (ℂ, *) était un groupe, on aurait… | 2i = 1 + 2i, en simplifiant par 1 | 2 = 32 (C6) ; 2 = 2i (C4) |
| 36 | `bac-neutre` | Q | Le neutre dans E | i | 1 (C4) ; −i |
| 37 | `bac-symetrique` | Q | y′ = 1/y ; x′ ? | −x/y⁶ | −x/y⁵ ; −x/y⁴ |
| 38 | `bac-autre-cote` | Q | On a z * z′ = i. Que reste-t-il à écrire ? | z′ * z = i, par le calcul | … car * est commutative (C6) ; … car * est associative (C6) |
| 39 | `bac-contre-exemple` | Q | Quel couple montre que E n'est pas commutatif ? | 1 + i et 2i | 1 et 2i (C1) ; i et 2i |
| 40 | `bac-sous-groupe` | Q | yi * (i/t) = (y/t)i : que faut-il encore ? | y/t ≠ 0 | y/t > 0 ; y/t ≠ 1 |
| 41 | `bac-transport` | Q | Quels deux faits avant « donc (G, *) est un groupe commutatif » ? | φ homomorphisme, et φ(ℝ) = G | φ homomorphisme, et φ(ℝ) ⊂ G (C7) ; G stable, et i ∈ G (C1) |
| | **8. À toi** (2020 normale, ex. 2) | | | | |
| 42 | `matrices` | S | Un produit de deux matrices : la case en haut à droite | 11 | 5 (addition) ; 6 ; 3 |
| 43 | `seul-stable` | Q | La forme est bonne. Que faut-il encore ? | yy′ ≠ 0 | x′ + xy′ ≠ 0 ; yy′ ≠ 1 |
| 44 | `seul-phi` | Q | M(x) × M(y), en haut à droite | (y − 1) + (x − 1)y | (x − 1)(y − 1) ; (y − 1) + (x − 1) |
| 45 | `seul-neutre` | S | Les quatre cases du neutre de F | 1, 0, 0, 1 | M(0) (C4) ; quatre fois 1 |
| 46 | `bac-redige` | R | 2024 normale, ex. 4, 5-a) et 5-b), 1 point | | |
| | **9. Bilan** | | | | |
| 47 | `q1` | Q | Une copie : « ℕ est stable pour + et contient 0, donc ℕ est un sous-groupe de (ℤ, +). » | il manque des symétriques dans ℕ | + n'y est pas associative ; le neutre n'y est pas |
| 48 | `fin` | | | | |

**Saisies** : 12, 14, 23, 29, 33, 42, 45. Une erreur connue est nommée, une autre renvoie au premier geste ; « Voir le calcul » reste offert.

### `bac-redige`

« Sciences mathématiques, 2024, session normale, exercice 4 (3,5 points) », questions 5-a) et 5-b), 0,5 + 0,5. L'énoncé de la loi T est cité avec « ($\bar d$ étant le conjugué du nombre complexe $d$) ». Donné, en le disant : (ℂ × ℂ*, T) est un groupe, de neutre (0, 1), et le symétrique de (a, b) est (−a/b̄, 1/b), avec la barre.

| Ligne | Points |
|---|---|
| J'ai pris (a, b) et (c, d) dans ℝ × ℝ*, et écrit d̄ = d car d est réel : (a, b) T (c, d) = (ad + c, bd). | 0,25 |
| J'ai écrit que ad + c est réel, et que bd est réel et non nul car b ≠ 0 et d ≠ 0 : stable. | 0,25 |
| J'ai écrit que ℝ × ℝ* est une partie de ℂ × ℂ* et qu'elle contient le neutre (0, 1). | 0,25 |
| J'ai écrit que le symétrique de (a, b) est (−a/b, 1/b), dans ℝ × ℝ*, et j'ai conclu : sous-groupe. | 0,25 |

La note accepte la voie du critère, ((a − c)/d, b/d). Le partage est le nôtre, et la note le dit.

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.structures_algebriques.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | On reste forcément dans l'ensemble (`cloture-non-verifiee`) | `interne` | `sous-groupe`, `bac-contre-exemple`, `bac-transport` | G1, G5 |
| C2 | Commutative et associative confondues (`assoc-commut-confusion`) | `moyenne` | `heritage` | G2 |
| C3 | Un exemple vaut une preuve (`generalisation-hative`) | `quelconque` | | G2 |
| C4 | Le neutre est toujours 0 ou 1 [DÉDUIT ; aucun id exact dans `items.yaml`] | `neutre` | `symetrique`, `rappel`, `bac-neutre`, `seul-neutre` | G3 |
| C5 | Symétrique confondu avec le neutre, ou oublié (`neutre-vs-symetrique`, `axiome-oublie`) | `symetrique`, `groupe` | `q1` | G3, G4 |
| C6 | Un groupe est commutatif ; un seul côté suffit (`groupe-implique-commutatif`) | `deux-cotes`, `simplifier` | `symetrique-produit`, `bac-commut`, `bac-autre-cote` | G4, G8 |
| C7 | Même nombre d'éléments, ou un homomorphisme, et tout est pareil [DÉDUIT ; aucun id exact] | `deux-tables`, `transport` | `conclure`, `bac-transport` | G6, G7 |
| C8 | La loi d'arrivée remplacée par celle de départ (bible B8) | `bonne-table` | `homomorphisme`, `isomorphisme` | G6 |
| C9 | Le neutre ou le symétrique repris sans passer par φ (`neutre-non-transporte`) | `image-symetrique` | | G7 |

**La rédaction d'une preuve** : des lettres, pas un exemple (`quelconque`) ; la condition d'appartenance (`stable`, `critere`, `bac-sous-groupe`, `seul-stable`) ; une copie modèle entière, avec la raison de chaque ligne (`critere`, puis `conclure` et `bac-transport`) ; les deux côtés (`bac-autre-cote`) ; « en déduire » (`bac-pas-groupe`, `bac-transport`) ; puis la feuille (`bac-redige`).

## 6. Au bac

- **Commenté** : 2024 rattrapage, exercice 4, en entier (3,5 points). Une question du sujet par étape ; ce que l'étape ne demande pas s'écrit sur la copie.
- **Mené par l'élève** : 2020 normale, exercice 2, « 3.5 points/au choix », questions 1 a), 3 a) et 3 b) (2 points sur 3,5). 1 b), 1 c) et 2 vont à la banque.
- **Rédigé** : 2024 normale, exercice 4, 5-a) et 5-b) (1 point).
- **À portée après la leçon** (banque) : 2019 normale, exercice 1, sauf 4-b) (la preuve d'une bijection) ; 2024 normale, exercice 4, questions 1 à 4, avec les règles du conjugué ; 2023 rattrapage, exercice 3, 1 à 4 sauf 3-c). Montrer φ(A) = B, demandé dans cinq des neuf sujets, a son étape (`image`).
- **2023 normale, exercice 5 : hors de la leçon.** Sur le scan et dans le PDF du CNEE, tous les ensembles à double barre sont le même rectangle vide : ℝ ou ℚ ne se lit pas, il se déduit. On ne cite pas un énoncé qu'on ne lit pas.
- **2025 normale** : appartient à la leçon 2.

## 7. Exercices générés (`exercices/structures-groupes.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions |
|---|---|---|---|
| G1 `interne` | 1 | sm 2.4.1 | un ensemble et une loi : le couple qui prouve que la loi n'est pas interne |
| G2 `proprietes` | 1 | sm 2.4.1 | kx + ky, x + ky, x + y + k ou x : trois valeurs à calculer, puis commutative ? associative ? |
| G3 `neutre-symetrique` | 1 | sm 2.4.1, 2.4.3 | x * y = k(x − a)(y − a) + a sur ℝ − {a}, ou x + y + c : neutre et symétrique, saisis |
| G4 `groupe-ou-non` | 2 | sm 2.4.2 | un ensemble usuel et une loi : l'exigence qui tombe |
| G5 `sous-groupe` | 2 | sm 2.4.6, 2.4.4 | une partie de (ℤ, +), de (ℝ*, ×) ou de matrices avec + : la ligne du critère |
| G6 `homomorphisme` | 2 | sm 2.4.5 | φ(x) = x + a et la loi * : φ(x) * φ(y), puis un antécédent et le neutre ; φ(A) = B se montre dans la correction |
| G7 `transport` | 3 | sm 2.4.5, 2.4.4 | sans route : neutre et symétrique obtenus par φ, saisis, puis la phrase de déduction |
| G8 `type-bac` | 3 | sm 2.4.1, 2.4.3 | forme de 2024 rattrapage, exposant n : valeurs, neutre, symétrique, contre-exemple dans E |

**Conditions de tirage.** G3 : neutre a + 1/k différent de 0 et de 1. G5 : ni {neutre} ni l'ensemble entier ; jamais la loi T de `bac-redige`. G8 : n ∈ {2, 3, 4}, jamais 1 (loi commutative) ni 5 (le sujet).

## 8. Contrôles, points ouverts

**L'énigme.** « Aucun geste répété ne passe par les quatre positions » est démontré par la table et refait par le code. L'idée vient d'un essai de Brian Hayes, repris dans *Group Theory in the Bedroom* (2008) [S : [compte rendu de Kirkus](https://www.kirkusreviews.com/book-reviews/brian-hayes/group-theory-in-the-bedroom/print/)]. Rien n'en est cité à l'élève.

**Histoire : aucune place dans le fil** (règle B8).

- Le cadre et les sujets lus écrivent « homomorphisme » : la leçon aussi ; « morphisme » est dit dans la fiche.
- L'année où l'on apprend le produit de deux matrices d'ordre 2 reste sans source (deux recherches le 25 décembre, aucun document officiel trouvé). La leçon n'en dit rien et refait le geste, dans `matrices`, juste avant qu'il serve.
- Le sujet 2024 rattrapage est encore dans le sas (`_incoming/maths-sm-2024-r.md`).

**Dans `pilotes.ts`** : `{ cle: "structures-groupes", matiere: "maths", chapitre: "structures-algebriques", titre: "Lois et groupes", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `loi-interne`, `stable`, `commutative`, `associative`, `neutre`, `symetrique`, `groupe`, `sous-groupe`, `homomorphisme`, `isomorphisme`.

## 9. Ce que les deux critiques ont changé

- **L'énigme** ouvre la leçon, et sa réponse vient de la table au lieu d'être dite à la deuxième étape.
- **Ce qu'il faut savoir** teste « pour tous / un seul contre-exemple », qui sert tout de suite ; le produit de matrices passe juste avant le sujet de 2020.
- **Neutre et symétrique des deux côtés**, avec une question chacun (`deux-cotes`, `bac-autre-cote`).
- **Le critère du sous-groupe** a sa raison (`pourquoi`), puis une copie modèle entière. Les trois conditions (neutre, stable, symétriques) sont acceptées aussi.
- **φ n'arrive plus tout fait** : l'horloge se calcule, φ est d'abord un changement de nom ; montrer φ(A) = B a son étape ; la phrase de transport dit ses trois faits ; l'exemple de la leçon aboutit.
- **Sept saisies**, une rédaction sur papier, des options de même forme.
- **« Anneau »** n'est plus employé : l'énoncé de 2020 le cite, la copie dit « le produit de matrices est associatif ».
- **Laissés de côté** : une question « e dépend de x » (`deux-cotes` traite déjà la définition) ; la preuve complète d'une bijection et la négation de l'associativité par deux symétriques (2023 rattrapage, 3-c)), renvoyées aux exercices de la banque ; le sous-groupe additif de matrices, au gabarit G5 et dans la leçon 2 ; un seul quiz de fin au lieu de trois, car deux des trois erreurs ont déjà leur question au bac.

## 10. Ce que la construction a changé

- `image-symetrique` part de 1 = φ(−2) : avec 4 et 7, le neutre 4 de la loi * se confondait avec l'antécédent.
- `q1` parle de ℕ dans (ℤ, +) : {2ⁿ, n ∈ ℕ} avait déjà servi à `sous-groupe`.
- `bac-sous-groupe` écrit t au lieu de y′ ; ses leurres, et ceux de `seul-stable`, sont de la même forme que la réponse.
- `matrices` et les rappels se lisent sur la scène `copie` ; `savoir` n'a pas été reprise.
- Le catalogue d'apprentissage découpe C1 à C9 en dix-huit erreurs (préfixe `sg.`), pour distinguer par exemple « stable suffit » et « on ne sort jamais ».
