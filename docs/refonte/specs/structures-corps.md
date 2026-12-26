# Structures algébriques 2 : anneaux, corps, espaces vectoriels (`structures-corps`, maths, SM-A et SM-B)

> **Statut : plan révisé le 25 décembre 2026**, avant l'écriture, après deux critiques (pédagogie, fidélité au bac) et une seconde lecture des
> scans ; ce qui a changé est au §9. Leçon 2 sur 2 des structures, après [`structures-groupes.md`](structures-groupes.md), dont le §0 donne la raison de la coupe.
> Les textes de l'écran vivent dans le moteur ; ce plan fixe l'ordre, les questions, les réponses et les leurres.
> Étiquettes : [V] vérifié ; [DÉDUIT] notre lecture ; [À VÉRIFIER] non sourcé, donc absent de l'écran.
> Toutes les valeurs sont refaites par `structures-corps-outils.js`, qui refuse de se charger si l'une d'elles est fausse.

**53 étapes**, « Vérifie » en 25ᵉ (47 %). Neuf gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 5) | Étapes | Gabarits |
|---|---|---|
| `sm 2.4.2` « Reconnaitre les structures algébriques figurant au programme (groupe, anneau, corps et espace vectoriel). » | `anneau`, `corps`, `corps-modulo`, `prouver-corps`, `externe`, `heritage`, `corps-ou-non`, `bac-anneau`, `bac-corps`, `seul-corps`, `bac-redige` | G1, G2, G9 |
| `sm 2.4.3` « Maitriser les techniques des opérations dans les ensembles usuels et dans les diverses structures algébriques figurant au programme. » | `sav-inverse`, `faux-pas`, `deux-ordres` à `sans-inverse`, `integre`, `carre-k`, `produit`, `bac-produit`, `bac-un`, `bac-inverse`, `seul-inverse` à `seul-symetrique` | G1, G3, G7, G9 |
| `sm 2.4.4` « Utiliser les structures algébriques des ensembles usuels dans l'étude des structures d'autres ensembles. » | `heritage`, `bac-anneau`, `bac-un`, `bac-nul`, `bac-integre` | G7 |
| `sm 2.4.5` « Transférer la structure algébrique d'un ensemble muni d'une loi de composition interne vers un autre ensemble muni d'une loi de composition interne en utilisant les concepts d'homomorphisme et d'isomorphisme. » | `phi-deux`, `zero-un`, `transport-corps`, `bac-phi`, `seul-phi`, `seul-corps` | G8, G9 |
| `sm 2.4.6` « Utiliser la propriété caractéristique d'un sous-espace vectoriel et celle d'un sous-groupe. » | `sous-espace` à `critere-espace`, `bac-sous-groupe` | G4 |
| `sm 2.4.7` « Reconnaitre une famille libre, une famille génératrice et une base dans un espace vectoriel réel donné » | `atteindre` à `libre`, `base-ik` | G5 |
| `sm 2.4.8` « Déterminer les composantes d'un vecteur dans une base donnée d'un espace vectoriel. » | `base` | G6 |

Et, dans la même épreuve, `sm 2.1.7` (arithmétique, « la structure de (ℤ/nℤ, +, .) ») : `diviseur-zero`, `corps-modulo`, `retour-carre`.

### 1.2 Hors de cette leçon
- Déjà fait (leçon 1) : loi interne, groupe, sous-groupe, homomorphisme, transport d'une loi.
- **Que le cadre ne nomme pas et qu'aucun sujet transcrit ne demande** : la dimension, les applications linéaires, leur noyau et leur image. Une fiche « pour aller plus loin » dit ce qu'est la dimension, sans exercice.
- L'intégrité n'est pas nommée par le cadre. Elle reste : 2022 normale, 4 b), l'emploie.

### 1.3 Honnêteté sur le poids
Dans les neuf sujets de structures sûrs que nous avons transcrits, une seule question porte sur les espaces vectoriels (0,25 point, 2023 normale) ; un sujet retypé (2018) leur donne 0,75. D'autres sujets existent, que nous n'avons pas (`CENSUS.md`). Le cadre leur consacre deux capacités et la moitié d'une troisième : la leçon leur donne onze étapes, et `fin` dit ce poids à l'élève.

## 2. La chaîne des idées

1. **Une preuve qui casse.** « Un produit nul a un facteur nul » n'est pas vrai partout.
2. **L'anneau.** Deux lois, et un lien entre elles : la distributivité.
3. **Le diviseur de zéro.** Il n'a jamais d'inverse.
4. **Le corps.** Tout ce qui n'est pas zéro a un inverse. Donc aucun diviseur de zéro. On le prouve par deux groupes et une distributivité.
5. **L'espace vectoriel.** Ajouter, et étirer par un réel. Atteindre tous les vecteurs, sans rien de trop : une base.
6. **Un plan de matrices.** Tout élément s'écrit aI + bK. La multiplication tient dans une question : que vaut K² ?
7. **Transporter deux lois.** Le zéro et l'unité d'arrivée sont des images.
8. **La copie.** 2022 normale commentée ; 2025 normale menée par l'élève ; 2017 normale, question 4, rédigée sur papier.

**L'énigme** : x² = x a deux solutions dans ℝ, quatre modulo 6. L'élève trouve la ligne de la preuve qui casse. Question laissée ouverte : pour quels modules cette preuve reste-t-elle bonne ? La réponse vient du cours (`retour-carre`) : quand ℤ/nℤ est un corps. **Garde-fou** : modulo 9, l'équation n'a que 0 et 1, et pourtant 3 × 3 ≡ 0 ; la leçon ne dit jamais « deux solutions si et seulement si n est premier ».

## 3. Les scènes

| Scène | Copiée de | Sert à |
|---|---|---|
| `table` | `tables` (`structures-groupes-scenes-a.js`) et `grille` (`denombrement-scenes-a.js`) | `carre`, `modules`, `corps-modulo`, `retour-carre` |
| `plan` | `complexes-4-scenes-b.js` : repère, points, segments fléchés, une droite | l'espace vectoriel, le plan aI + bK, les points à coordonnées entières de 2022 |
| `axes` | `structures-groupes-scenes-a.js` | `zero-un` |
| `copie` | `structures-groupes-scenes-b.js` : une copie qui s'écrit ligne à ligne, matrices comprises | les preuves, les sujets du bac |
| `quiz`, `end` | `complexes-4-scenes-c.js` | bilan |

**La figure-clé** : u et v dans ℝ², et le quadrillage qu'ils fabriquent ; il s'écrase sur une droite quand v s'aligne sur u ; les axes changent de nom, I et K ; les droites des diviseurs de zéro s'allument ; avec K² = −I elles disparaissent ; avec a et b entiers, les points passent à côté.
**Géométrie** : I en abscisse, K en ordonnée. Pour K² = tI, les droites sont a = ±√t b, de pente ±1/√t : elles se rapprochent de l'axe I quand t grandit. Pour t = 0, une seule droite, a = 0, verticale.
**Jeux ajoutés** à `plan` : le quadrillage de (u, v), les noms des axes, les droites a = ±√t b, les points entiers. Aucun type nouveau.
**Garde (M9)** : `carre` montre une diagonale vide ; `atteindre` ne trace pas la droite ; `base` n'écrit pas les composantes ; `corps-ou-non`, `bon-signe` et `bac-nul` tracent leurs droites après.
**Mouvement réduit** : l'état final.

## 4. Les 53 étapes

P = pari ; Q = question à options, second essai après l'indice ; S = l'élève saisit sa réponse ; R = rédaction sur papier. C1 à C12 : §5.

| | Clé | | La question | ✓ | ✗ |
|---|---|---|---|---|---|
| | **0. L'énigme** | | | | |
| 1 | `carre` | P | Modulo 6, combien de nombres sont égaux à leur carré ? | 4 | 2 ; 3 |
| 2 | `faux-pas` | Q | La preuve de ℝ relue avec x = 3 : quel passage casse ? | de la ligne 3 à la ligne 4 | de 2 à 3 (C1) ; de 1 à 2 |
| 3 | `modules` | P | Pour quel module cette preuve reste-t-elle bonne ? | 17 (gardé pour `retour-carre`) | 9 ; 15 |
| | **1. Ce qu'il faut savoir** | | | | |
| 4 | `sav-inverse` | S | 3 × y ≡ 1 modulo 11 : y ? | 4 | 8 (l'opposé) ; 1/3 |
| 5 | `sav-rappel` | | groupe commutatif ; homomorphisme ; ℤ/nℤ | | |
| | **2. L'anneau** | | | | |
| 6 | `anneau` | Q | Avec + et × habituelles, lequel est un anneau ? (après 7 × 12 = 7 × 10 + 7 × 2, dans ℤ) | les a + b√2, a et b entiers | les b√2 (C2) ; a et b naturels (C2) |
| 7 | `deux-ordres` | S | A × B = O est écrit ; calcule B × A | 3, 3, −3, −3 | 0 partout (C3) |
| 8 | `diviseur-zero` | Q | Modulo 15, lequel est un diviseur de zéro ? | 6 | 4 (C1) ; 8 (C1) |
| 9 | `sans-inverse` | Q | A × B = O, et ni A ni B n'est nulle. Qui a un inverse ? | ni A ni B | A seulement ; B seulement |
| | **3. Le corps** | | | | |
| 10 | `corps` | Q | Pourquoi ℤ n'est-il pas un corps ? | 2 n'a pas d'inverse dans ℤ | 0 n'a pas d'inverse dans ℤ (C4) ; 2 est un diviseur de zéro |
| 11 | `corps-modulo` | Q | Lequel est un corps ? | ℤ/7ℤ | ℤ/9ℤ ; ℤ/15ℤ |
| 12 | `integre` | Q | Dans un corps, a × b = 0 et a ≠ 0 : la ligne suivante ? | a⁻¹ × (a × b) = a⁻¹ × 0 | (a × b) × b⁻¹ = 0 × b⁻¹ (C4) ; a × b = a, donc b = 1 |
| 13 | `retour-carre` | Q | Modulo 17, pourquoi peut-on passer de la ligne 3 à la ligne 4 ? | 17 est premier | 17 est impair ; 17 n'est pas un carré |
| 14 | `prouver-corps` | Q | (K, +) groupe commutatif, × distributive sur + : que faut-il encore pour un corps commutatif ? | (K − {0}, ×) groupe commutatif | (K, ×) groupe commutatif (C4) ; (K − {0}, +) groupe commutatif |
| | **4. L'espace vectoriel** | | | | |
| 15 | `combiner` | S | 2·(1, 2) + (3, 5) | (5, 9) | (8, 14) ; (4, 7) |
| 16 | `externe` | Q | Quelle règle justifie 2u + 3u = 5u ? | (α + β)·u = α·u + β·u | α·(u + v) = α·u + α·v (C5) ; α·(β·u) = (αβ)·u (C5) |
| 17 | `sous-espace` | Q | Lequel est un sous-espace de ℝ² ? | x + 2y = 0 | x + 2y = 1 (C6) ; x + 2y² = 0 (C6) |
| 18 | `groupe-pas-espace` | Q | Quelle opération fait sortir de ℤ² ? | multiplier (1, 1) par 1/2 | ajouter (1, 2) et (3, 5) ; multiplier (2, 3) par −1 (C7) |
| 19 | `critere-espace` | Q | x + 2y − z = 0 : la ligne qui prouve αu + βv ∈ F ? | α(x + 2y − z) + β(x′ + 2y′ − z′) = 0 | sans α ni β (C7) ; l'égalité des deux |
| 20 | `atteindre` | Q | Avec (1, 2) et (2, 4), quel vecteur peut-on fabriquer ? | (3, 6) | (3, 5) ; (2, 1) (C9) |
| 21 | `generatrice` | Q | Première ligne : « (u, v) est génératrice » | on part de (x, y) quelconque et on cherche α et β | on part de α et β (C9) ; on part de (0, 0) (C8) |
| 22 | `en-trop` | Q | Quelle égalité prouve qu'un des trois vecteurs est de trop ? | 2e₁ + 3e₂ − w = 0 | 0e₁ + 0e₂ + 0w = 0 (C8) ; e₁ + e₂ + w = (3, 4) |
| 23 | `libre` | Q | Première ligne : « (u, v) est libre » | on suppose αu + βv = 0 | on suppose α = β = 0 (C8) ; on suppose u ≠ v |
| 24 | `base` | S | Les composantes de (5, 8) dans (u, v) | (−1, 2) | (5, 8) (C10) ; (2, −1) (C10) |
| 25 | `rappel` | Q, « Vérifie » | Modulo 14, lequel a un inverse ? | 9 | 7 (C4) ; 8 (C4) |
| | **5. Un plan de matrices** | | | | |
| 26 | `base-ik` | Q | (I, K) engendre E : que reste-t-il à montrer pour une base ? | si aI + bK = O, alors a = b = 0 | la réciproque (C8) ; aI + bK est dans E (C9) |
| 27 | `carre-k` | S | K² pour K = (0 1 ; 1 0) | 1, 0, 0, 1 | K (chaque case au carré) |
| 28 | `produit` | Q | (aI + bK)(cI + dK) = ? | (ac + bd)I + (ad + bc)K | K² pris pour K ; termes croisés oubliés |
| 29 | `heritage` | Q | Pour un anneau, que manque-t-il ? | la distributivité, vraie dans M₂(ℝ) | un inverse (C4) ; un opposé |
| 30 | `corps-ou-non` | Q | Quelle matrice non nulle de E n'a pas d'inverse ? | I + K | K ; 2I |
| 31 | `bon-signe` | Q | Pour quelle valeur de K² le produit (aI + bK)(aI − bK) n'est-il nul que si a = b = 0 ? | K² = −I | K² = 2I (C1) ; K² = O (C1) |
| | **6. Transporter deux lois** | | | | |
| 32 | `deux-lois` | S | x ⊕ y = x + y − 1, x ⊗ y = x + y − xy : 3 ⊕ 2 et 3 ⊗ 2 | 4 et −1 | 5 et 6 (C11) |
| 33 | `phi-deux` | Q | φ(x) = 1 − x : φ(x) ⊗ φ(y) = ? | (1 − x) + (1 − y) − (1 − x)(1 − y) | (1 − x)(1 − y) (C11) ; … − xy (C11) |
| 34 | `transport-corps` | Q | Avant « donc (ℝ, ⊕, ⊗) est un corps commutatif », quel fait manque ? | φ(ℝ) = ℝ, car φ(φ(x)) = x | φ(0) = 0 (C11) ; ⊕ est commutative |
| 35 | `zero-un` | S | Le seul réel sans inverse pour ⊗ ? | 1 | 0 (C11) |
| | **7. Au bac** (2022 normale, ex. 4) | | | | |
| 36 | `bac-sous-groupe` | Q | 1-a) la ligne du critère | M(a, b) − M(c, d) = M(a − c, b − d) | la somme ; le produit (C7) |
| 37 | `bac-produit` | S | 1-b) K = M(0, 1) : K² | 3, 0, 0, 3 | 0, 9, 1, 0 |
| 38 | `bac-anneau` | Q | 1-c) pourquoi × est-elle commutative dans E ? | la formule de 1-b) ne change pas quand on échange | elle l'est dans M₂(ℝ) (C3) ; + l'est (C3) |
| 39 | `bac-phi` | Q | 2) (ac + 3bd)² − 3(ad + bc)² = ? | (a² − 3b²)(c² − 3d²) | la somme ; avec des + |
| 40 | `bac-un` | Q | 3-b) φ(X) × φ(Y) = 1 : pourquoi φ(X) = 1 ? | ce sont des entiers naturels | des réels non nuls ; des nombres égaux |
| 41 | `bac-inverse` | S | 3-c) l'inverse de M(2, 1) | 2, −3, −1, 2 | −2, −3, −1, −2 ; des 1/x (C11) |
| 42 | `bac-nul` | Q | 4-a) a² = 3b² et b ≠ 0 : que dirait-on de √3 ? | √3 serait rationnel | √3 serait entier ; √3 serait nul |
| 43 | `bac-integre` | Q | 4-b) X × Y = O : la ligne suivante ? | φ(X) × φ(Y) = φ(O) = 0 | X⁻¹ × X × Y = O (C4) ; X = O ou Y = O (C1) |
| 44 | `bac-corps` | Q | 4-c) quelle matrice non nulle prouve que E n'est pas un corps ? | M(2, 0) | M(2, 1) ; M(7, 4) (C12) |
| | **8. À toi** (2025 normale, ex. 4) | | | | |
| 45 | `seul-inverse` | Q | 2-b) la première ligne | M(1/2) a un inverse | N a un inverse ; M(1/2) est nulle (C1) |
| 46 | `seul-stable` | Q | 3) l'identité donne… | x + y − 2xy ≠ 1/2 | … ≠ 0 ; … ≠ 1 |
| 47 | `seul-symetrique` | S | 4) M(2) × M(y) = I : y ? | 2/3 | 1/2 (C11) ; −2 ; −2/3 |
| 48 | `seul-phi` | Q | 5-a) φ(x) T φ(y) = M(?) | (1 − x)/2 + (1 − y)/2 − 1/2 | sans −1/2 (C11) ; le produit (C11) |
| 49 | `seul-corps` | Q | 6) φ(x) × (φ(y) T φ(z)) = ? | φ(x(y + z)) | φ(x + yz) ; φ(xy + z) (C11) |
| 50 | `bac-redige` | R | 2017 normale, ex. 1, 4- a) et b), 1 point | | |
| | **9. Bilan** | | | | |
| 51 | `q1` | Q | Copie : « α = β = 0 donne αu + βv = 0, donc (u, v) est libre. » | la preuve est à l'envers | deux erreurs qui n'y sont pas |
| 52 | `q2` | Q | Copie : « ℤ est intègre, donc ℤ est un corps. » | intègre ne donne pas d'inverse | deux raisons fausses |
| 53 | `fin` | | | | |

**Saisies** : 4, 7, 15, 24, 27, 32, 34, 37, 41, 47. Une erreur connue est nommée ; « Voir le calcul » reste offert.

**Définitions, telles que l'écran les donne.** Anneau : (A, +) groupe commutatif, × interne et associative, × distributive sur + des deux côtés. Intègre, dit d'un anneau commutatif unitaire non réduit à {0} : a × b = 0 entraîne a = 0 ou b = 0. Corps : anneau unitaire **où 1 ≠ 0** et où tout élément non nul a un inverse ; « commutatif » se dit en plus, comme dans les sujets. ℤ/nℤ, **pour n ≥ 2**, est un corps si et seulement si n est premier.

### `bac-redige`

« Sciences mathématiques, 2017, session normale, exercice 1 (3,5 points) », questions 4- a) et b), 0,5 + 0,5, mot pour mot. Donné, en le disant : E est un sous-groupe de (M₃(ℝ), +) ; M(a, b) T M(c, d) = M(ac − bd, ad + bc) ; (E*, T) est un groupe commutatif.

| Ligne | Points |
|---|---|
| J'ai pris trois matrices quelconques de E, et montré que M T (N + P) = (M T N) + (M T P). | 0,25 |
| J'ai traité l'autre côté : par le calcul, ou parce que T est commutative dans E. | 0,25 |
| J'ai écrit que (E, +) est un groupe commutatif, et que T est distributive par rapport à +. | 0,25 |
| J'ai écrit que (E*, T) est un groupe commutatif, où E* est E privé de son zéro M(0, 0), et j'ai conclu. | 0,25 |

La note accepte M × A × (N + P) = M × A × N + M × A × P. Le partage est le nôtre, et la note le dit.

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.structures_algebriques.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Un produit nul a toujours un facteur nul [DÉDUIT] | `faux-pas` | `diviseur-zero`, `bon-signe`, `bac-integre`, `seul-inverse` | G1, G3 |
| C2 | On reste forcément dans l'ensemble (`cloture-non-verifiee`) | `anneau` | | G2 |
| C3 | × est commutative, ou le devient parce que + l'est (`groupe-implique-commutatif`) | `deux-ordres` | `bac-anneau` | G7 |
| C4 | Corps : « tout élément non nul a un inverse » oublié ou mal lu (`groupe-anneau`, `axiome-oublie`) | `corps`, `prouver-corps` | `integre`, `rappel`, `heritage`, `bac-integre` | G1, G2 |
| C5 | Les règles de · confondues entre elles [DÉDUIT] | `externe` | | |
| C6 | Le vecteur nul oublié, ou jugé suffisant (`sous-espace-affine-confondu`, `sous-espace-zero-suffit`) | `sous-espace` | | G4 |
| C7 | Sous-groupe et sous-espace confondus (`sous-espace-vs-sous-groupe`) | `groupe-pas-espace` | `critere-espace` | G4 |
| C8 | Libre prouvée à l'envers (`famille-libre-mal-testee`) | `libre` | `en-trop`, `base-ik`, `q1` | G5 |
| C9 | Génératrice crue sur parole (`famille-generatrice-non-verifiee`) | `atteindre` | `generatrice`, `base-ik` | G5 |
| C10 | Composantes lues dans la mauvaise base, ou dans le désordre [DÉDUIT] | `base` | | G6 |
| C11 | Loi, zéro ou unité de départ gardés à l'arrivée (`neutre-non-transporte`) | `phi-deux`, `zero-un` | `deux-lois`, `transport-corps`, `seul-symetrique`, `seul-phi` | G8, G9 |
| C12 | Intègre, donc corps [DÉDUIT] | `bac-corps` | `q2` | G7 |

## 6. Au bac

- **Commenté** : 2022 normale, exercice 4, en entier (3,5 points). Le seul sujet qui écrit « intègre » ; son ensemble a la forme aI + bK, avec a et b entiers : un anneau intègre qui n'est pas un corps.
- **Mené par l'élève** : 2025 normale, exercice 4 (3,5 points) ; 1- et 2- a) sont donnés faits, en le disant.
- **Rédigé** : 2017 normale, exercice 1, 4- a) et b) (1 point).
- **2023, les deux sessions : hors de la leçon.** Les ensembles à double barre y sont illisibles ; on ne cite pas un énoncé qu'on ne lit pas.

## 7. Exercices générés (`exercices/structures-corps.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions |
|---|---|---|---|
| G1 `modulo` | 1 | sm 2.4.3, 2.4.2 | n composé : un inverse et le plus petit b > 0 tel que ab ≡ 0, saisis ; puis lequel de trois modules donne un corps |
| G2 `anneau-ou-corps` | 1 | sm 2.4.2 | un ensemble usuel : l'exigence qui tombe, ou aucune |
| G3 `equation` | 2 | sm 2.4.3 | x² ≡ x, x² ≡ 0 ou x² ≡ 1 modulo n : combien de solutions, saisi ; un produit nul sans facteur nul |
| G4 `sous-espace` | 1 | sm 2.4.6 | une partie de ℝ², ℝ³ ou M₂(ℝ) : sous-espace, ou ce qui tombe |
| G5 `famille` | 2 | sm 2.4.7 | deux ou trois vecteurs de ℝ², ou deux de ℝ³ : libre, génératrice, base ; première ligne de la preuve |
| G6 `composantes` | 1 | sm 2.4.8 | composantes de w dans (u, v), dans ℝ² ou dans {aI + bK}, saisies |
| G7 `plan-de-matrices` | 2 | sm 2.4.3, 2.4.4 | K donnée avec K² = tI : K² saisi, un produit saisi, puis corps ou non, a et b réels ou entiers |
| G8 `deux-lois` | 2 | sm 2.4.5 | x ⊕ y = x + y − c, x ⊗ y = c + k(x − c)(y − c) : zéro, unité, inverse, saisis |
| G9 `type-bac` | 3 | sm 2.4.3, 2.4.5 | forme de 2025 : A² = λA, M(x) = I + xA : la formule, l'élément exclu, un symétrique, la ligne de φ |

**Conditions de tirage.** G1 : n composé, ni 6 ni une puissance de 2, et les trois modules de la fin impairs. G3 : le compte diffère de celui de ℝ dans la moitié des tirages au moins ; la correction ne dit jamais « deux solutions, donc n premier ». G5 : vecteurs distincts et non nuls même si la famille est liée. G6 : composantes entières, distinctes, non nulles. G7 : jamais t = 3 (2022) ; K non diagonale. G8 : c ≠ 0, et jamais (c, k) = (1, −1), l'exemple de la leçon ; unité c + 1/k différente de 0 et de 1. G9 : λ ≠ −2 (le sujet), A ≠ O et A ≠ λI.

## 8. Contrôles, points ouverts

- **Lecture des scans** (25 décembre) : 2022 (NS 24F), 2025 (NS 24F) et 2017 (NS 25) comparés mot pour mot aux transcriptions. En 2017 et 2022, les lettres ℝ, ℤ, ℂ et φ sortent d'une police substituée, toujours le même signe pour la même lettre, et les phrases du sujet les fixent (« (ℤ, +, ×) est un anneau commutatif unitaire et intègre »). En 2023, plusieurs ensembles partagent un rectangle vide : illisible.
- **Conventions** : « intègre » et « corps » varient d'un cours à l'autre. La leçon n'emploie « intègre » que pour un anneau commutatif unitaire non réduit à {0}, et écrit « corps commutatif » quand × commute. Aucun manuel marocain n'a été consulté **[À VÉRIFIER]** ; rien n'en est dit à l'élève.
- √3 irrationnel est donné à l'élève, en le disant (4- a) de 2022).
- **Histoire : aucune place dans le fil** (règle B8).

**Dans `pilotes.ts`** : `{ cle: "structures-corps", matiere: "maths", chapitre: "structures-algebriques", titre: "Anneaux, corps, espaces vectoriels", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `anneau`, `diviseur-de-zero`, `integre`, `corps`, `espace-vectoriel`, `sous-espace`, `libre`, `generatrice`, `base`, `dimension` (« pour aller plus loin »).

## 9. Ce que les deux critiques ont changé

- **L'énigme** ouvre la leçon et reste ouverte jusqu'à `retour-carre`. L'ancienne morale (deux solutions, donc n premier) était fausse : 9 la réfute.
- **Le sujet commenté** était 2023 normale, illisible ; c'est 2022 normale, en entier. La fin est nouvelle : intègre, et pourtant pas un corps.
- **L'espace vectoriel** part d'un calcul ; « génératrice » a son exemple et sa preuve ; la base se justifie en résolvant pour (x, y) quelconque.
- **La preuve d'un corps** comme les sujets la demandent (`prouver-corps`, puis `seul-corps` et `bac-redige`) ; l'ancien plan n'apprenait qu'à réfuter.
- **Définitions réparées** : 1 ≠ 0 dans un corps, n ≥ 2, distributivité des deux côtés.
- **Dix saisies** et une rédaction sur papier, au lieu d'aucune ; plus de « oui » ou « non » déguisé dans les options.
- **Figure** : la pente des droites est 1/√t, pas √t.
- **Tirages** : G1, G3, G8 et G9 avaient des conditions impossibles ou des leurres justes.
- **Laissés de côté** : une étape « a × 0 = 0 » (dans la fiche `anneau`) ; une étape sur K² = 2I à coefficients entiers, que `bac-nul` fait avec le sujet ; un troisième quiz sur ℤ² (`groupe-pas-espace` le traite) ; le cas général K² = pI + qK, dit en une ligne dans `bon-signe`.

## 10. Ce que la construction a changé

- `transport-corps` passe avant `zero-un` : la question « quel élément n'a pas d'inverse ? » suppose qu'on sait déjà que c'est un corps.
- `groupe-pas-espace` : les trois options sont des calculs sur des couples donnés (la seule option chiffrée était la bonne : porte F1).
- La scène `axes` ne sert plus qu'à `zero-un` ; `seul-stable` et `seul-phi` utilisent la copie, plus lisible au téléphone.
- G9 n'annonce pas « A² = λA » à calculer : l'égalité est donnée, car la dernière question l'aurait révélée. La loi T y remplace la question sur le corps.
- Le catalogue ajoute seize conceptions `sc.*` et reprend celles de « Lois et groupes » (`sg.*`) quand c'est la même erreur.
- Après les trois relectures (science, exercices, navigateur) : chaque ligne de la preuve de l'énigme porte sa raison (modulo 9, seule la raison de la ligne (4) est fausse) ; `atteindre` écarte *v* jusqu'à (−2, 1), pas (3, 5), pour que la trame couvre vraiment le plan ; un leurre avec √3 dans `bac-nul`, un leurre avec φ dans `bac-integre`.
- G5 demande la première ligne d'une preuve, sans dire si la famille est libre : l'ancienne question b) donnait la moitié de a).
