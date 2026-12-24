# Structures algébriques 2 : anneaux, corps, espaces vectoriels (`structures-corps`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 2 sur 2 des structures, après
> [`structures-groupes.md`](structures-groupes.md), dont le §0 donne la raison de la coupe.
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Calculs faits à la main, à refaire par `structures-corps-outils.js` (§8).

**37 étapes**, « Vérifie » en 19ᵉ (51 %). Neuf gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 5) | Étapes | Gabarits |
|---|---|---|
| `sm 2.4.2` « Reconnaitre les structures algébriques figurant au programme (groupe, anneau, corps et espace vectoriel). » | `anneau`, `corps`, `corps-modulo`, `externe`, `heritage`, `corps-ou-non`, `bac-anneau`, `bac-corps`, `seul-corps` | G1, G2, G9 |
| `sm 2.4.3` « Maitriser les techniques des opérations dans les ensembles usuels et dans les diverses structures algébriques figurant au programme. » | `savoir` à `faux-pas`, `absorbant` à `sans-inverse`, `integre`, `produit`, `bac-produit`, `seul-inverse`, `seul-stable`, `seul-groupe` | G1, G3, G7 |
| `sm 2.4.4` « Utiliser les structures algébriques des ensembles usuels dans l'étude des structures d'autres ensembles. » | `heritage`, `bac-geste`, `bac-anneau` | G7 |
| `sm 2.4.5` « Transférer la structure algébrique d'un ensemble muni d'une loi de composition interne vers un autre ensemble muni d'une loi de composition interne en utilisant les concepts d'homomorphisme et d'isomorphisme. » | `deux-lois`, `zero-un`, `seul-phi`, `seul-corps` | G8, G9 |
| `sm 2.4.6` « Utiliser la propriété caractéristique d'un sous-espace vectoriel et celle d'un sous-groupe. » | `sous-espace` à `critere-espace`, `bac-sous-groupe` | G4 |
| `sm 2.4.7` « Reconnaitre une famille libre, une famille génératrice et une base dans un espace vectoriel réel donné » | `libre`, `trois-vecteurs`, `base`, `plan-matrices` | G5 |
| `sm 2.4.8` « Déterminer les composantes d'un vecteur dans une base donnée d'un espace vectoriel. » | `base` | G6 |

Et, dans la même épreuve, `sm 2.1.7` (chapitre arithmétique, « la structure de (ℤ/nℤ, +, .) ») : `diviseur-zero`, `corps-modulo`, `retour-carre`.

### 1.2 Hors de cette leçon
- Déjà fait (leçon 1) : loi interne, groupe, sous-groupe, homomorphisme, transport d'une loi.
- **Que le cadre ne nomme pas**, laissé dehors : la dimension, les applications linéaires, leur noyau et leur image. La leçon actuelle les enseigne. Une fiche « pour aller plus loin » les définit en deux lignes, sans exercice.
- L'intégrité n'est pas nommée non plus. Elle reste, car deux sujets l'utilisent : 2022 normale, 4 b), avec le mot ; 2023 normale, partie I, 4, sans le mot.

### 1.3 Honnêteté sur le poids
Espaces vectoriels : 0,25 point dans les neuf sujets sûrs lus (2023 normale, partie I, 2) ; 0,75 dans le sujet retypé de 2018. La leçon leur donne sept étapes sur 37, parce que le cadre leur consacre trois capacités, et le dit à l'élève (`fin`).

## 2. La chaîne des idées

1. **Une preuve qui casse.** « Un produit nul a un facteur nul » n'est pas vrai partout.
2. **L'anneau.** Deux lois, et un seul lien entre elles : la distributivité.
3. **Le diviseur de zéro.** Il ne peut pas avoir d'inverse.
4. **Le corps.** On peut diviser par tout ce qui n'est pas zéro. Donc aucun diviseur de zéro.
5. **L'espace vectoriel.** Ajouter, et étirer par un réel. Une base : assez de vecteurs, aucun de trop.
6. **Un plan de matrices.** Tout élément s'écrit aI + bK. La multiplication entière tient dans une question : que vaut K² ?
7. **Transporter deux lois.** Le zéro et l'unité d'arrivée sont des images.
8. **La copie.** 2023 normale, partie I, commentée ; 2025 normale, menée par l'élève.

**L'énigme** : x² = x a deux solutions dans ℝ. Modulo 6, il y en a quatre. Où la preuve habituelle casse-t-elle ?

## 3. La figure-clé : le plan aI + bK

| Scène | Copiée de | Sert à |
|---|---|---|
| `savoir` | `complexes-4-scenes-a.js` | `savoir` |
| `table` | `grille` (`denombrement-scenes-a.js`) : en-têtes, cases, clic, mise en valeur | `carre`, `diviseur-zero`, `corps-modulo` |
| `plan` | `complexes-4-scenes-b.js` : repère, points, segments fléchés par groupes, une droite, un cercle | `sous-espace`, `groupe-pas-espace`, `trois-vecteurs`, `base`, `plan-matrices`, `corps-ou-non`, `bon-signe` |
| `lignes` | `table` (`suites-scenes-b.js`) | `anneau`, `sans-inverse`, `corps`, `retour-carre`, `externe`, `rappel`, `zero-un` |
| `copie` | `bac` (`transformations-non-totales-scenes-d.js`) | `faux-pas`, `absorbant`, `integre`, `critere-espace`, `libre`, `produit`, `heritage`, `deux-lois`, parties 7 et 8 |
| `end` | `complexes-4-scenes-c.js` | `fin` |

**La figure-clé, un changement par étape** : 1) ℝ² et une droite passant par l'origine ; 2) la droite se décale et perd l'origine ; 3) les points de ℤ², et ½ · (1 ; 1) entre eux ; 4) trois flèches dans le plan ; 5) deux flèches u et v, et leur quadrillage ; 6) les axes changent de nom, I et K ; 7) deux droites s'allument, x = y et x = −y : les diviseurs de zéro quand K² = I ; 8) K² = 2I : les deux droites s'écartent ; 9) K² = −I : elles disparaissent.
**Jeux ajoutés** : `table` : `n` de 6 à 9, `op` ; `plan` : `grid` (quadrillage de la base u, v), `droites` (deux droites de pente ±p, p de 0 à 2), `noms` des axes. Aucun type nouveau.
**Repli** : si le quadrillage oblique ne tient pas dans `plan`, seules les deux flèches et la somme −u + 2v sont tracées.
**Garde (M9)** : `carre` montre une grille vide ; `diviseur-zero` n'a pas de grille avant la réponse ; `base` n'écrit pas les composantes ; `corps-ou-non` et `bon-signe` tracent leurs droites après.
**Mouvement réduit** : l'état final. **À 390 px** : `table` 9 × 9 sans cadre de case, chiffres seuls ; matrices 3 × 3 sur leur propre ligne.

## 4. Les 37 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation, l'élève choisit une ligne. ✓ la bonne ; C1 à C11 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `savoir` : « modulo 6 : 0, 1, 2, 3, 4, 5 ».
- Texte : « Modulo 6, on calcule, puis on garde le reste. » « Que vaut 4 × 5 modulo 6 ? »
- ✓ « 2 » : « Oui : 20 = 18 + 2. »
- ✗ « 3 » : « C'est 4 + 5 = 9 ≡ 3. » Indice : « Multiplie, puis divise par 6. »
- ✗ « 20 » : « Il reste à prendre le reste de 20. » Indice : « Multiplie, puis divise par 6. »

### Partie 1. Une équation, trop de solutions

**2. `carre`, P**, geste de l'élève après la réponse
- Scène : `table` : modulo 6, la diagonale vide.
- Texte : « Dans ℝ, x² = x a deux solutions : 0 et 1. » « Et modulo 6 ? » « Combien de solutions, parmi 0, 1, 2, 3, 4, 5 ? »
- « Deux » : « 0 et 1 marchent encore. Remplis la diagonale pour voir les autres. »
- « Trois » : « Remplis la diagonale : il y en a encore une de plus. »
- « Quatre » (`vrai`) : « Oui : 0, 1, 3 et 4. Par exemple, 4² = 16 ≡ 4. »
- Après : l'élève remplit la diagonale : 0, 1, 4, 3, 4, 1.

**3. `faux-pas`, D**
- Scène : `copie`, lignes numérotées : 1. « x² = x » ; 2. « x² − x = 0 » ; 3. « x(x − 1) = 0 » ; 4. « x = 0 ou x − 1 = 0 ».
- Texte : « Voici la preuve pour ℝ. » « On la relit modulo 6, avec x = 3. » « Quel passage casse ? »
- ✓ « De la ligne 3 à la ligne 4 » : « Oui : 3 × 2 ≡ 0, et ni 3 ni 2 n'est nul. »
- ✗ « De la ligne 2 à la ligne 3 » (C1) : « 3 × 2 = 6 ≡ 0 : la ligne 3 est vraie. » Indice : « Remplace x par 3, ligne par ligne. »
- ✗ « De la ligne 1 à la ligne 2 » : « 9 − 3 = 6 ≡ 0 : la ligne 2 est vraie. » Indice : « Remplace x par 3, ligne par ligne. »
- Après : « Un produit nul sans facteur nul : il faut savoir où cela arrive. »

### Partie 2. L'anneau

**4. `anneau`, Q**
- Scène : `lignes` : « (A, +) : groupe commutatif » ; « × : interne, associative » ; « × distributive sur + ».
- Texte : « Un **anneau** a deux lois et ces trois lignes. » « Avec + et × habituelles, lequel est un anneau ? »
- ✓ « Les a + b√2, a et b entiers » : « Oui : (a + b√2)(c + d√2) = (ac + 2bd) + (ad + bc)√2. »
- ✗ « Les b√2, b entier » (C2) : « √2 × √2 = 2 : on sort. » Indice : « Teste + et ×, puis les opposés. »
- ✗ « Les a + b√2, a et b naturels » (C2) : « 1 n'a pas d'opposé. » Indice : « Teste + et ×, puis les opposés. »
- Après : « Unitaire : × a un neutre. Commutatif : × est commutative. »

**5. `absorbant`, D**
- Scène : `copie` : « a × 0 = a × (0 + 0) » ; « a × (0 + 0) = a × 0 + a × 0 » ; « donc a × 0 = 0 ».
- Texte : « Dans tout anneau, a × 0 = 0. Voici pourquoi. » « Quelle propriété donne la deuxième ligne ? »
- ✓ « La distributivité » : « Oui : c'est le seul lien entre + et ×. »
- ✗ « L'associativité » : « Elle déplace des parenthèses avec une seule loi. » Indice : « La ligne mélange + et ×. »
- ✗ « La commutativité » : « Rien n'a été échangé. » Indice : « La ligne mélange + et ×. »
- Après : « La dernière ligne vient du groupe (A, +) : on simplifie par a × 0. »

**6. `diviseur-zero`, Q**
- Scène : `lignes` : « a ≠ 0, b ≠ 0 et a × b = 0 ».
- Texte : « On dit alors que a et b sont des **diviseurs de zéro**. » « Modulo 15, lequel en est un ? »
- ✓ « 6 » : « Oui : 6 × 5 = 30 ≡ 0. »
- ✗ « 4 » (C1) : « 4 × 4 = 16 ≡ 1. S'il y avait 4b ≡ 0, on aurait b ≡ 0. » Indice : « Cherche un diviseur commun avec 15. »
- ✗ « 8 » (C1) : « 8 × 2 = 16 ≡ 1. Il a un inverse. » Indice : « Cherche un diviseur commun avec 15. »
- Après : « Un anneau sans diviseur de zéro est dit intègre : ℤ, ℝ, ℂ. »

**7. `sans-inverse`, Q**
- Scène : `lignes` : deux matrices A et B, « A × B = O, A ≠ O ».
- Texte : « A et B sont deux matrices carrées. Leur produit est nul, et A n'est pas nulle. » « Que peux-tu affirmer ? »
- ✓ « B n'a pas d'inverse » : « Oui : sinon, A = A × B × B⁻¹ = O. »
- ✗ « B est la matrice nulle » (C1) : « Prends $A = \begin{pmatrix} 0&1\\0&0 \end{pmatrix}$ et $B = \begin{pmatrix} 1&0\\0&0 \end{pmatrix}$. » Indice : « Suppose que B a un inverse, et multiplie. »
- ✗ « B × A est aussi nul » (C3) : « Avec les deux matrices $\begin{pmatrix} 0&1\\0&0 \end{pmatrix}$ et $\begin{pmatrix} 1&0\\0&0 \end{pmatrix}$, l'autre ordre donne A. » Indice : « Suppose que B a un inverse, et multiplie. »
- Après : « **Un diviseur de zéro n'a jamais d'inverse.** »

### Partie 3. Le corps

**8. `corps`, Q**
- Scène : `lignes` : « un anneau unitaire, où tout élément non nul a un inverse ».
- Texte : « C'est un **corps** : ℚ, ℝ, ℂ. » « ℤ n'en est pas un. Pourquoi ? »
- ✓ « 2 n'a pas d'inverse dans ℤ » : « Oui : 1/2 n'est pas un entier. »
- ✗ « 0 n'a pas d'inverse dans ℤ » (C4) : « 0 n'en a jamais, même dans ℝ : la définition l'écarte. » Indice : « Relis : tout élément non nul. »
- ✗ « 2 est un diviseur de zéro » : « 2b = 0 donne b = 0 : ℤ est intègre. » Indice : « Relis : tout élément non nul. »

**9. `corps-modulo`, Q**
- Scène : `table` éteinte ; « modulo 7 · modulo 9 ».
- Texte : « On calcule modulo 7, puis modulo 9. » « Où tout élément non nul a-t-il un inverse ? »
- ✓ « Modulo 7 seulement » : « Oui : 7 est premier, Bézout donne chaque inverse. Modulo 9, 3 × 3 ≡ 0. »
- ✗ « Modulo 9 seulement » : « Modulo 9, 3 × 3 ≡ 0. » Indice : « Cherche un diviseur de zéro. »
- ✗ « Dans les deux cas » (C4) : « 3 n'a pas d'inverse modulo 9 : 3 × 3 ≡ 0. » Indice : « Cherche un diviseur de zéro. »
- Après : « **ℤ/nℤ est un corps si et seulement si n est premier.** »

**10. `integre`, D**
- Scène : `copie` : « Dans un corps : a × b = 0, et a ≠ 0. » « On veut : b = 0. »
- Texte : « Quelle ligne écris-tu ? »
- ✓ « a⁻¹ × (a × b) = a⁻¹ × 0 » : « Oui : a a un inverse, car a ≠ 0. Il reste b = 0. »
- ✗ « (a × b) × b⁻¹ = 0 × b⁻¹ » (C4) : « b est peut-être nul : on ne sait pas s'il a un inverse. » Indice : « Quel élément a sûrement un inverse ? »
- ✗ « a = 0 ou b = 0, produit nul » (C1) : « C'est ce qu'on veut démontrer. » Indice : « Quel élément a sûrement un inverse ? »
- Après : « Un corps est intègre. Donc **un seul diviseur de zéro suffit pour dire : ce n'est pas un corps**. »

**11. `retour-carre`, Q** · retour à l'énigme
- Scène : `lignes` : « x(x − 1) ≡ 0 [17] ».
- Texte : « Modulo 17, combien x² ≡ x a-t-elle de solutions, de 0 à 16 ? »
- ✓ « Deux » : « Oui : 17 est premier, le produit nul a un facteur nul. »
- ✗ « Quatre » : « C'est le compte modulo 6, à cause de 2 × 3. » Indice : « 17 est premier. Que dit la dernière étape ? »
- ✗ « Dix-sept » : « 2² = 4, et 4 n'est pas 2. » Indice : « 17 est premier. Que dit la dernière étape ? »

### Partie 4. L'espace vectoriel

**12. `externe`, Q**
- Scène : `lignes` : « α · (β · u) = (αβ) · u ».
- Texte : « On peut ajouter deux vecteurs, et multiplier un vecteur par un réel. » « Le réel vient d'un autre ensemble : la loi · est **externe**. » « Dans la ligne affichée, où multiplie-t-on deux réels ? »
- ✓ « Dans αβ » : « Oui. Partout ailleurs, c'est un réel fois un vecteur. »
- ✗ « Dans β · u » (C5) : « u est un vecteur. » Indice : « Qui est un réel, ici ? »
- ✗ « Dans α · (β · u) » (C5) : « β · u est un vecteur. » Indice : « Qui est un réel, ici ? »
- Après : « Un espace vectoriel réel : (E, +) groupe commutatif, et quatre règles pour · . Fiche `espace-vectoriel`. ℝ², ℝ³ et M₂(ℝ) en sont. »

**13. `sous-espace`, Q**
- Scène : `plan` : ℝ² et l'origine.
- Texte : « Un **sous-espace vectoriel** contient le vecteur nul et toutes les combinaisons αu + βv de ses vecteurs. » « Lequel en est un, dans ℝ² ? »
- ✓ « x + 2y = 0 » : « Oui : une droite qui passe par l'origine. »
- ✗ « x + 2y = 1 » (C6) : « (0 ; 0) n'y est pas. » Indice : « Teste (0 ; 0), puis le double d'un vecteur. »
- ✗ « x + 2y² = 0 » (C6) : « (−2 ; 1) y est, son double (−4 ; 2) n'y est pas. » Indice : « Teste (0 ; 0), puis le double d'un vecteur. »
- Après : les trois ensembles, l'un après l'autre.

**14. `groupe-pas-espace`, Q**
- Scène : `plan` : les points de ℤ².
- Texte : « ℤ² est un sous-groupe de (ℝ², +). » « Est-ce un sous-espace vectoriel ? »
- ✓ « Non : un produit par ½ peut en sortir » : « Oui : ½ · (1 ; 1) n'a pas des coordonnées entières. »
- ✗ « Non : une somme peut en sortir » : « La somme de deux couples d'entiers en est un. » Indice : « Quelle loi un sous-groupe ignore-t-il ? »
- ✗ « Oui : c'est déjà un sous-groupe » (C7) : « Un sous-groupe ne dit rien de la multiplication par un réel. » Indice : « Quelle loi un sous-groupe ignore-t-il ? »

**15. `critere-espace`, D**
- Scène : `copie` : « F = {(x, y, z) ∈ ℝ³ / x + 2y − z = 0} » ; « (0, 0, 0) ∈ F » ; « Soient u = (x, y, z) et v = (x′, y′, z′) dans F, α et β réels. »
- Texte : « On veut αu + βv ∈ F. » « Quelle ligne écris-tu ? »
- ✓ « (αx + βx′) + 2(αy + βy′) − (αz + βz′) = α × 0 + β × 0 » : « Oui : on a regroupé α et β. La somme est nulle, αu + βv ∈ F. »
- ✗ « (x + x′) + 2(y + y′) − (z + z′) = 0 + 0 » (C7) : « C'est la somme seule : α et β ont disparu. » Indice : « Écris d'abord les coordonnées de αu + βv. »
- ✗ « α(x + 2y − z) = β(x′ + 2y′ − z′), car tout est nul » : « C'est vrai, mais αu + βv n'y est pas. » Indice : « Écris d'abord les coordonnées de αu + βv. »

**16. `libre`, D**
- Scène : `copie` : « u = (1, 2), v = (3, 5) ».
- Texte : « Une famille est **libre** si la seule façon de fabriquer le vecteur nul est de prendre tous les coefficients nuls. » « Quelle est la première ligne de la preuve ? »
- ✓ « Soient α et β tels que αu + βv = 0 » : « Oui : α + 3β = 0 et 2α + 5β = 0, donc β = 0, puis α = 0. »
- ✗ « Soient α = 0 et β = 0 : αu + βv = 0 » (C8) : « C'est vrai pour toutes les familles : cela ne prouve rien. » Indice : « Pars de la combinaison nulle. »
- ✗ « On a u ≠ 0 et v ≠ 0, avec u ≠ v » (C8) : « (1, 2) et (2, 4) aussi, et pourtant 2u − v = 0. » Indice : « Pars de la combinaison nulle. »

**17. `trois-vecteurs`, Q**
- Scène : `plan` : trois flèches, (1 ; 0), (0 ; 1), (2 ; 3).
- Texte : « Une famille est **génératrice** si elle fabrique tous les vecteurs. » « Que dire de ces trois vecteurs, dans ℝ² ? »
- ✓ « Génératrice, mais pas libre » : « Oui : les deux premiers suffisent, et le troisième vaut 2e₁ + 3e₂. »
- ✗ « Libre, mais pas génératrice » (C9) : « 2e₁ + 3e₂ − w = 0 : elle n'est pas libre. » Indice : « Peut-on fabriquer (2 ; 3) avec les autres ? »
- ✗ « Libre et génératrice » (C9) : « Le troisième vecteur est de trop. » Indice : « Peut-on fabriquer (2 ; 3) avec les autres ? »
- Après : « **Base : libre et génératrice.** Assez de vecteurs, aucun de trop. »

**18. `base`, Q**
- Scène : `plan` : u = (1 ; 2) et v = (3 ; 5), la cible w = (5 ; 8).
- Texte : « (u, v) est une base de ℝ². » « w = αu + βv, d'une seule façon. » « Quelles sont ses composantes dans cette base ? »
- ✓ « (−1 ; 2) » : « Oui : −(1 ; 2) + 2(3 ; 5) = (5 ; 8). »
- ✗ « (5 ; 8) » (C10) : « Ce sont ses composantes dans la base canonique. » Indice : « Résous α + 3β = 5 et 2α + 5β = 8. »
- ✗ « (2 ; −1) » (C10) : « 2u − v = (−1 ; −1). L'ordre compte. » Indice : « Résous α + 3β = 5 et 2α + 5β = 8. »
- Après : le quadrillage de (u, v), et le chemin −u puis 2v.

**19. `rappel`, Q, « Vérifie »**
- Scène : `lignes`, vide.
- Texte : « Pause. Sans regarder en arrière. » « Modulo 14, lequel a un inverse pour × ? »
- ✓ « 9 » : « Oui : 9 × 11 = 99 = 98 + 1. »
- ✗ « 7 » (C4) : « 7 × 2 ≡ 0 : c'est un diviseur de zéro. » Indice : « Cherche ce que chaque nombre partage avec 14. »
- ✗ « 8 » (C4) : « 8 × 7 = 56 ≡ 0 : c'est un diviseur de zéro. » Indice : « Cherche ce que chaque nombre partage avec 14. »

### Partie 5. Un plan de matrices

**20. `plan-matrices`, Q**
- Scène : `plan`, axes nommés I et K ; « $K = \begin{pmatrix} 0&1\\1&0 \end{pmatrix}$, E = {aI + bK / (a, b) ∈ ℝ²} ».
- Texte : « Les ensembles du bac ressemblent souvent à E. » « (I, K) engendre E, par définition. » « Que reste-t-il à montrer pour avoir une base ? »
- ✓ « Si aI + bK = O, alors a = 0 et b = 0 » : « Oui : $\begin{pmatrix} a&b\\b&a \end{pmatrix} = O$ donne a = b = 0. »
- ✗ « Si a = 0 et b = 0, alors aI + bK = O » (C8) : « C'est toujours vrai. Il faut l'autre sens. » Indice : « Récite la définition de « libre ». »
- ✗ « Pour tous a et b, aI + bK appartient à E » (C9) : « C'est la définition de E. » Indice : « Récite la définition de « libre ». »

**21. `produit`, D**
- Scène : `copie` : « (aI + bK)(cI + dK) = acI + adK + bcK + bdK² » ; « K² = I ».
- Texte : « On a développé avec la distributivité. » « Quelle est la ligne suivante ? »
- ✓ « (ac + bd)I + (ad + bc)K » : « Oui : bdK² = bdI. Le résultat est dans E. »
- ✗ « acI + (ad + bc + bd)K » : « K² vaut I, pas K. » Indice : « Remplace K² par I. »
- ✗ « acI + bdK » : « Les deux termes croisés ont disparu. » Indice : « Garde les quatre termes. »
- Après : « **Toute la multiplication de E tient dans une seule question : que vaut K² ?** »

**22. `heritage`, Q**
- Scène : `copie` : « (E, +) : groupe commutatif, car E est un sous-espace » ; « × interne dans E, et commutative : la formule » ; « × associative dans M₂(ℝ), donc dans E » ; « I ∈ E ».
- Texte : « On veut : (E, +, ×) est un anneau commutatif unitaire. » « Que manque-t-il ? »
- ✓ « La distributivité, vraie dans M₂(ℝ) » : « Oui : elle s'hérite, comme l'associativité. »
- ✗ « Un inverse pour chaque matrice non nulle » (C4) : « Un corps le demande, pas un anneau. » Indice : « Quel lien entre + et × ? »
- ✗ « L'opposé de aI + bK, à chercher dans E » : « Il est déjà là : (E, +) est un groupe. » Indice : « Quel lien entre + et × ? »

**23. `corps-ou-non`, P**
- Scène : `plan`, axes I et K ; « K² = I ».
- Texte : « E est un anneau commutatif unitaire. » « Est-ce un corps ? »
- « Oui, car sa multiplication est commutative » (C3) : « Un corps demande des inverses, pas la commutativité. Calcule (I + K)(I − K). »
- « Non, car I + K n'a pas d'inverse » (`vrai`) : « Oui : (I + K)(I − K) = I − K² = O. C'est un diviseur de zéro. »
- « Non, car K n'a pas d'inverse » : « K × K = I : K est son propre inverse. Cherche ailleurs. »
- Après : deux droites s'allument, a = b et a = −b.

**24. `bon-signe`, Q**
- Scène : `plan`, axes I et K ; « (aI + bK)(aI − bK) = a²I − b²K² ».
- Texte : « On change de matrice K. » « On veut que ce produit soit nul seulement quand a = b = 0. » « Quelle valeur de K² convient ? »
- ✓ « K² = −I » : « Oui : on trouve (a² + b²)I, et l'inverse de aI + bK est (aI − bK)/(a² + b²). E est un corps. »
- ✗ « K² = 2I » (C1) : « Avec a = √2 et b = 1, le produit est nul. » Indice : « Remplace K² et cherche a et b réels. »
- ✗ « K² = O » (C1) : « Avec a = 0 et b = 1, le produit est nul. » Indice : « Remplace K² et cherche a et b réels. »
- Après : « K² = −I : tu reconnais i. aI + bK se comporte comme a + ib. »

### Partie 6. Transporter deux lois

**25. `deux-lois`, D**
- Scène : `copie` : « Sur ℝ : x ⊕ y = x + y − 1 et x ⊗ y = x + y − xy » ; « φ(x) = 1 − x » ; « φ(x) ⊕ φ(y) = (1 − x) + (1 − y) − 1 = φ(x + y) ».
- Texte : « φ respecte la première loi. » « On passe à la seconde. Que vaut φ(x) ⊗ φ(y) ? »
- ✓ « (1 − x) + (1 − y) − (1 − x)(1 − y) » : « Oui : on trouve 1 − xy = φ(xy). φ respecte aussi la seconde. »
- ✗ « (1 − x) × (1 − y) » (C11) : « Tu as gardé la loi de départ. » Indice : « Applique la formule de ⊗ à 1 − x et 1 − y. »
- ✗ « (1 − x) + (1 − y) − xy » (C11) : « Le produit porte sur 1 − x et 1 − y. » Indice : « Applique la formule de ⊗ à 1 − x et 1 − y. »
- Après : « φ est une bijection qui respecte les deux lois. (ℝ, +, ×) est un corps commutatif, donc (ℝ, ⊕, ⊗) aussi. »

**26. `zero-un`, Q**
- Scène : `lignes` : « φ(0) = 1 ; φ(1) = 0 ».
- Texte : « Dans le corps (ℝ, ⊕, ⊗), un seul élément n'a pas d'inverse pour ⊗. » « Lequel ? »
- ✓ « 1 » : « Oui : 1 = φ(0) est le neutre de ⊕, le zéro de ce corps. En effet, 1 ⊗ y = 1. »
- ✗ « 0 » (C11) : « 0 = φ(1) est le neutre de ⊗ : 0 ⊗ y = y. » Indice : « Le zéro d'un corps est le neutre de sa première loi. »
- ✗ « −1 » : « (−1) ⊗ ½ = −1 + ½ + ½ = 0, le neutre de ⊗. » Indice : « Le zéro d'un corps est le neutre de sa première loi. »

### Partie 7. Au bac, exemple commenté (sans calculatrice)

Tag : « Sciences mathématiques, 2023 normale, exercice 5, partie I (2 points) ». Énoncé mot pour mot : « On considère l'ensemble $E = \left\{ M(x,y) = \begin{pmatrix} x+y & y \\ 2y & x-y \end{pmatrix} \ /\ (x,y) \in \mathbb{R}^2 \right\}$ »

**27. `bac-geste`, Q** · avant la question 1
- Scène : `copie` : l'énoncé ; « Montrer que $E$ est un sous-groupe de $(M_2(\mathbb{R}), +)$. » ; « Montrer que $E$ est un sous-espace vectoriel de $(M_2(\mathbb{R}), +, \cdot)$. »
- Texte : « Quel est le premier geste ? »
- ✓ « Écrire M(x, y) = xI + yK » : « Oui : avec K = M(0, 1). On retrouve le plan. »
- ✗ « Calculer M(x, y) × M(x′, y′) » : « Les deux premières questions parlent de + et de · . » Indice : « Sépare ce qui dépend de x et ce qui dépend de y. »
- ✗ « Chercher l'inverse de M(x, y) » (C7) : « Le groupe est pour + : on cherche des opposés. » Indice : « Sépare ce qui dépend de x et ce qui dépend de y. »

**28. `bac-sous-groupe`, D** · questions 1 (0,5) et 2 (0,25)
- Scène : `copie` : « O = M(0, 0) ∈ E » ; « Soient M(x, y) et M(x′, y′) dans E. »
- Texte : « Tu utilises le critère du sous-groupe, pour +. » « Quelle ligne écris-tu ? »
- ✓ « M(x, y) − M(x′, y′) = M(x − x′, y − y′) » : « Oui : la différence est dans E. »
- ✗ « M(x, y) + M(x′, y′) = M(x + x′, y + y′) » : « La stabilité seule ne donne pas les opposés. » Indice : « Pour +, le symétrique est l'opposé. »
- ✗ « M(x, y) × M(x′, y′) = M(xx′, yy′) » (C7) : « La loi du groupe est +. Et ce produit est faux. » Indice : « Pour +, le symétrique est l'opposé. »
- Après : « Question 2 : αM(x, y) + βM(x′, y′) = M(αx + βx′, αy + βy′) ∈ E. Une seule ligne, avec α = 1 et β = −1, donne aussi la question 1. »

**29. `bac-produit`, Q** · question 3 a) (0,25)
- Scène : `copie` : « Vérifier que : $\forall(x, y, x', y') \in \mathbb{R}^4$ ; $M(x,y) \times M(x',y') = M(xx' + 3yy',\ xy' + yx')$ ».
- Texte : « On développe (xI + yK)(x′I + y′K). » « D'où vient le 3 de l'énoncé ? »
- ✓ « De K² = 3I » : « Oui : $\begin{pmatrix} 1&1\\2&-1 \end{pmatrix}^2 = \begin{pmatrix} 3&0\\0&3 \end{pmatrix}$. »
- ✗ « De K² = 3K » : « Le 3 serait alors dans la seconde composante, celle de K. » Indice : « Calcule K × K. »
- ✗ « De I² = 3I » : « I × I = I. » Indice : « Calcule K × K. »

**30. `bac-anneau`, Q** · question 3 b) (0,5)
- Scène : `copie` : « En déduire que $(E, +, \times)$ est un anneau commutatif et unitaire. » ; « (E, +) groupe commutatif : question 1 » ; « × interne : question 3 a) » ; « associativité, distributivité : héritées de M₂(ℝ) » ; « unité : I = M(1, 0) ∈ E ».
- Texte : « Pourquoi × est-elle commutative dans E ? »
- ✓ « La formule de 3 a) reste la même si on échange » : « Oui : xx′ + 3yy′ et xy′ + yx′ ne changent pas. »
- ✗ « La multiplication est commutative dans M₂(ℝ) » (C3) : « L'énoncé dit le contraire : anneau non commutatif. » Indice : « La question commence par « En déduire ». »
- ✗ « Le groupe (E, +) est commutatif, donc × aussi » (C3) : « Ce sont deux lois différentes. » Indice : « La question commence par « En déduire ». »

**31. `bac-corps`, D** · question 4 (0,25 + 0,25)
- Scène : `copie` : « Vérifier que : $M(\sqrt{3}, 1) \times M(-\sqrt{3}, 1) = O$ » ; « En déduire que $(E, +, \times)$ n'est pas un corps. » ; « M(−3 + 3, √3 − √3) = O ».
- Texte : « Quelle ligne manque avant de conclure ? »
- ✓ « Aucune des deux matrices n'est nulle » : « Oui : ce sont des diviseurs de zéro. Un corps n'en a pas. »
- ✗ « Une des deux matrices est nulle » (C1) : « M(√3, 1) contient un 1. Elle n'est pas nulle. » Indice : « Relis la définition d'un diviseur de zéro. »
- ✗ « Les deux matrices sont opposées » : « L'opposée de M(√3, 1) est M(−√3, −1). » Indice : « Relis la définition d'un diviseur de zéro. »
- Après : « La partie II garde les mêmes matrices, avec x et y rationnels. √3 n'est pas rationnel : plus de diviseur de zéro. »

### Partie 8. À toi

Tag : « Sciences mathématiques, 2025 normale, exercice 4 (3,5 points) ». Énoncé mot pour mot : « Soient la matrice $A = \begin{pmatrix} -1 & -1 & 0 \\ -1 & -1 & 0 \\ -1 & 1 & -2 \end{pmatrix}$ et l'ensemble $E = \left\{ M(x) = I + xA\ /\ x \in \mathbb{R} \right\}$. »

**32. `seul-inverse`, D** · questions 1 (0,25 + 0,25) et 2 (0,25 + 0,25)
- Scène : `copie` : « A² = −2A » ; « M(x) × M(y) = I + (x + y)A + xyA² = M(x + y − 2xy) » ; « M(1/2) × N = O, avec $N = \begin{pmatrix} 0&0&0\\0&0&0\\0&0&1 \end{pmatrix}$ » ; « En déduire que la matrice $M\!\left(\dfrac{1}{2}\right)$ n'est pas inversible dans $(M_3(\mathbb{R}),\times)$. »
- Texte : « Les calculs sont faits. Il reste à déduire. » « Quelle est ta première ligne ? »
- ✓ « Supposons que M(1/2) a un inverse » : « Oui : on multiplie à gauche, et N = O. C'est faux. »
- ✗ « Supposons que N a un inverse » : « On parle de M(1/2). » Indice : « Quel est le contraire de la conclusion ? »
- ✗ « Supposons que M(1/2) est nulle » (C1) : « Une matrice peut être non nulle et sans inverse. » Indice : « Quel est le contraire de la conclusion ? »

**33. `seul-stable`, Q** · question 3 (0,25)
- Scène : `copie` : « Montrer que : $E - \left\{ M\!\left(\dfrac{1}{2}\right) \right\}$ est stable pour la multiplication dans $M_3(\mathbb{R})$ » ; « $\left(x - \dfrac{1}{2}\right)\left(y - \dfrac{1}{2}\right) = -\dfrac{1}{2}\left(x + y - 2xy - \dfrac{1}{2}\right)$ » ; « x ≠ 1/2 et y ≠ 1/2 ».
- Texte : « Que déduis-tu de l'identité ? »
- ✓ « x + y − 2xy ≠ 1/2 » : « Oui : le membre de gauche n'est pas nul. Donc M(x + y − 2xy) ≠ M(1/2), car A ≠ O. »
- ✗ « x + y − 2xy ≠ 0 » : « Prends x = y = 0 : cela vaut 0, et M(0) est permis. » Indice : « Quelle valeur est interdite ? »
- ✗ « x + y ≠ 1/2 » : « La formule a aussi le terme −2xy. » Indice : « Quelle valeur est interdite ? »

**34. `seul-groupe`, Q** · question 4 (1)
- Scène : `copie` : « Montrer que : $\left( E - \left\{ M\!\left(\dfrac{1}{2}\right) \right\}, \times \right)$ est un groupe commutatif. » ; « stable : question 3 » ; « associative : héritée » ; « commutative : x + y − 2xy » ; « neutre : I = M(0) » ; « symétrique : x + y − 2xy = 0 ».
- Texte : « Que vaut y, pour x ≠ 1/2 ? »
- ✓ « x/(2x − 1) » : « Oui : y(1 − 2x) = −x. Et y ≠ 1/2, sinon 2x = 2x − 1. »
- ✗ « x/(1 − 2x) » : « Le signe : y(1 − 2x) = −x. » Indice : « Mets y en facteur. »
- ✗ « 1/x » (C11) : « C'est l'inverse de x pour ×. Ici, on résout x + y − 2xy = 0. » Indice : « Mets y en facteur. »
- Après : « Un point entier : cinq lignes, dont « y ≠ 1/2 ». »

**35. `seul-phi`, D** · question 5 (0,5 + 0,25)
- Scène : `copie` : « $\forall(x,y) \in \mathbb{R}^2\ ;\ M(x)\,T\,M(y) = M\!\left(x + y - \dfrac{1}{2}\right)$ » ; « $\varphi(x) = M\!\left(\dfrac{1-x}{2}\right)$ » ; « Montrer que $\varphi$ est un homomorphisme de $(\mathbb{R},+)$ vers $(E,T)$ et que $\varphi(\mathbb{R}) = E$. »
- Texte : « Tu calcules φ(x) T φ(y). » « Quelle ligne écris-tu ? »
- ✓ « M((1 − x)/2 + (1 − y)/2 − 1/2) » : « Oui : on trouve M((1 − (x + y))/2) = φ(x + y). »
- ✗ « M((1 − x)/2 + (1 − y)/2) » (C11) : « La loi T retire 1/2. » Indice : « Applique la formule de T. »
- ✗ « M((1 − x)/2 × (1 − y)/2) » (C11) : « T n'est pas un produit. » Indice : « Applique la formule de T. »
- Après : « φ(ℝ) = E, car M(t) = φ(1 − 2t). Donc (E, T) est un groupe commutatif, comme (ℝ, +). »

**36. `seul-corps`, Q** · question 6 (0,5)
- Scène : `copie` : « Montrer que $(E,T,\times)$ est un corps commutatif. » ; « (E, T) : groupe commutatif, question 5 » ; « × distributive sur T : à montrer ».
- Texte : « Un corps a un zéro : le neutre de sa première loi. » « Quel est le zéro de (E, T, ×) ? »
- ✓ « φ(0) = M(1/2) » : « Oui : l'élément retiré à la question 4. Les autres ont donc un inverse. »
- ✗ « φ(1) = M(0) » (C11) : « C'est I, le neutre de ×. » Indice : « Transporte le neutre de (ℝ, +). »
- ✗ « O, la matrice nulle » (C11) : « O n'est pas dans E : I + xA ne s'annule jamais. » Indice : « Transporte le neutre de (ℝ, +). »
- Après : la distributivité : « φ(x) × φ(y) = φ(xy), calcul fait. Donc φ(x) × (φ(y) T φ(z)) = φ(x(y + z)) = φ(xy + xz) = (φ(x) × φ(y)) T (φ(x) × φ(z)). »

### Partie 9. Bilan

**37. `fin`**
- Trois lignes : « Un diviseur de zéro, et ce n'est pas un corps. » · « Une base : libre et génératrice. » · « E = {aI + bK} : tout tient dans K². »
- Une phrase d'honnêteté : « Les espaces vectoriels sont au programme ; dans les sujets que nous avons lus, ils tiennent dans une petite question. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.structures_algebriques.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Un produit nul a toujours un facteur nul [DÉDUIT] | `faux-pas` | `diviseur-zero`, `sans-inverse`, `bon-signe`, `bac-corps` | G1, G3 |
| C2 | On reste forcément dans l'ensemble (`cloture-non-verifiee`) | `anneau` | | G2 |
| C3 | × est commutative, ou le devient parce que + l'est (`groupe-implique-commutatif`) | `sans-inverse` | `corps-ou-non`, `bac-anneau` | G7 |
| C4 | Corps : « tout élément non nul inversible » oublié ou mal lu (`groupe-anneau`, `axiome-oublie`) | `corps`, `corps-modulo` | `integre`, `rappel`, `heritage` | G1, G2 |
| C5 | Réel et vecteur confondus [DÉDUIT] | `externe` | | G4 |
| C6 | Le vecteur nul oublié, ou jugé suffisant (`sous-espace-affine-confondu`, `sous-espace-zero-suffit`) | `sous-espace` | | G4 |
| C7 | Sous-groupe et sous-espace confondus (`sous-espace-vs-sous-groupe`) | `groupe-pas-espace` | `critere-espace`, `bac-geste`, `bac-sous-groupe` | G4 |
| C8 | Libre prouvée à l'envers (`famille-libre-mal-testee`) | `libre` | `plan-matrices` | G5 |
| C9 | Libre et génératrice échangées ; trois vecteurs pris pour une base de ℝ² (`famille-generatrice-non-verifiee`) | `trois-vecteurs` | `plan-matrices` | G5 |
| C10 | Composantes lues dans la mauvaise base, ou dans le désordre [DÉDUIT] | `base` | | G6 |
| C11 | Loi, zéro ou unité de départ gardés à l'arrivée (`neutre-non-transporte`) | `deux-lois`, `zero-un` | `seul-groupe`, `seul-phi`, `seul-corps` | G8, G9 |

Pièges de la bible B8 (corps : C4) et B9 (vecteur nul : C6 ; libre et génératrice, trois vecteurs : C9) : tous affrontés.

**La rédaction d'une preuve** : trouver la ligne fausse (`faux-pas`) ; justifier une ligne (`absorbant`, `bac-anneau`) ; première ligne (`libre`, `seul-inverse`) ; pas décisif (`integre`, `critere-espace`, `deux-lois`) ; phrase manquante avant la conclusion (`bac-corps`, `seul-stable`).

## 6. Au bac

- **Commenté** : 2023 normale, exercice 5, partie I (2 points : 0,5 ; 0,25 ; 0,25 ; 0,5 ; 0,25 ; 0,25). Dans cette partie, l'ensemble ℝ est lisible par la logique, non par le glyphe (§8).
- **Mené par l'élève** : 2025 normale, exercice 4, en entier (3,5 points) ; les calculs de 1 et 2 a) sont donnés faits, l'élève écrit les déductions.
- **À portée après la leçon** (banque) : 2017 normale, exercice 1 ; 2023 rattrapage, exercice 3, sauf 3 c) (voir `structures-groupes`, §6) ; 2023 normale, partie II, 2 à 4 ; 2022 normale, 1 à 3 a) et 4 c).
- **Un pas que la leçon ne montre pas** : 2022 normale, 2, 3 b), 3 c), 4 a) et 4 b) (l'application |a² − 3b²|, à valeurs dans ℤ, qui décide des inverses) ; 2023 normale, partie II, 1 (√3 irrationnel).

## 7. Exercices générés (`exercices/structures-corps.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `modulo` | 1 | sm 2.4.2, 2.1.7 | n de 6 à 21 : un diviseur de zéro, un inverse, corps ou non | a premier avec n (C1), 0 pris en contre-exemple (C4) |
| G2 `anneau-ou-corps` | 1 | sm 2.4.2 | un ensemble usuel : ni l'un ni l'autre, anneau, corps, et la raison | stabilité supposée (C2), inverse oublié (C4) |
| G3 `equation` | 2 | sm 2.4.3 | x² = x, x² = 0 ou x² = 1 modulo n : combien de solutions | le compte dans ℝ (C1) |
| G4 `sous-espace` | 1 | sm 2.4.6 | une partie de ℝ², ℝ³ ou M₂(ℝ) : sous-espace, sous-groupe, ou rien | origine oubliée (C6), somme seule (C7) |
| G5 `famille` | 2 | sm 2.4.7 | deux ou trois vecteurs de ℝ² : libre, génératrice, base ; première ligne de la preuve | C8, C9 |
| G6 `composantes` | 1 | sm 2.4.8 | composantes de w dans (u, v), dans ℝ² ou dans {aI + bK} | base canonique, ordre (C10) |
| G7 `plan-de-matrices` | 2 | sm 2.4.3, 2.4.4 | K donnée avec K² = tI : le produit, ce qui s'hérite, corps ou non | commutativité supposée (C3), K² = tK |
| G8 `deux-lois` | 2 | sm 2.4.5 | x ⊕ y = x + y − c, x ⊗ y = c + k(x − c)(y − c) : zéro, unité, inverse | 0 et 1 (C11) |
| G9 `type-bac` | 3 | sm 2.4.5, 2.4.2 | forme de 2025 : A² = λA, M(x) = I + xA : la formule, l'élément exclu, le symétrique | signe, M(0) exclu, 1/x (C11) |

**Conditions de tirage.** G1 : n composé dans deux tirages sur trois ; les trois candidats ont la même parité. G3 : compte par énumération, différent de 2 dans la moitié des tirages. G5 : déterminant calculé par le code ; vecteurs distincts et non nuls même si la famille est liée. G6 : composantes entières de −4 à 4, distinctes, aucune nulle. G7 : t ∈ {−4, −1, 0, 1, 2, 4, 5}, jamais 3 (2022 et 2023) ; K non diagonale ; pour t > 0, un diviseur de zéro écrit avec √t. G8 : c de −3 à 3, k ∈ {1, −1, 2} ; unité c + 1/k ; aucun couple (zéro, unité) égal à (0, 1). G9 : λ ∈ {−3, −1, 1, 2, 3}, jamais −2 ; M(x) × M(y) = M(x + y + λxy), élément exclu −1/λ, symétrique −x/(1 + λx) ; matrices A d'ordre 2.

## 8. Contrôles, points non sourcés

**Refait à la main** : carrés modulo 6 : 0, 1, 4, 3, 4, 1 ; (a + b√2)(c + d√2) ; 6 × 5 = 30, 4 × 4 = 8 × 2 = 16 ; $\begin{pmatrix} 0&1\\0&0 \end{pmatrix}\begin{pmatrix} 1&0\\0&0 \end{pmatrix} = O$, et l'autre ordre donne $\begin{pmatrix} 0&1\\0&0 \end{pmatrix}$ ; −2 + 2 = 0 et −4 + 8 = 4 pour x + 2y² ; α = −3β puis −β = 0 ; −u + 2v = (5 ; 8), 2u − v = (−1 ; −1) ; 9 × 11 = 99, 8 × 7 = 56 ; K² = I pour la matrice d'échange ; (1 − x) + (1 − y) − (1 − x)(1 − y) = 1 − xy ; 1 ⊗ y = 1, 0 ⊗ y = y, (−1) ⊗ ½ = 0.
2023 normale : K = M(0, 1), K² = 3I ; M(√3, 1) × M(−√3, 1) = M(0, 0). 2025 normale : A² = −2A (trois lignes : (2, 2, 0), (2, 2, 0), (2, −2, 4)) ; troisième colonne de M(1/2) nulle ; y = x/(2x − 1) ; φ(x) T φ(y) = φ(x + y), φ(x) × φ(y) = φ(xy), φ(0) = M(1/2), φ(1) = M(0). G9 : 1 + λx nul pour x = −1/λ ; avec λ = −2, on retrouve 1/2.

**Histoire : aucune place dans le fil.** La bible B8 cite Hamilton (1843) et la bible B9 Grassmann (1844) [V, bible]. Aucun des deux ne donne un pari à la portée de la leçon (règle B8) : une ligne chacun dans les fiches `corps` (« les quaternions : des inverses, sans commutativité ») et `espace-vectoriel`.

**Points ouverts**
- **Glyphes du sujet 2023.** Le scan ne rend pas les lettres ℝ et ℚ. Le dépôt lit ℝ en partie I parce que M(√3, 1) ∈ E l'exige ; la leçon n'affiche que la partie I. À confirmer sur un scan propre avant de publier.
- La définition d'un corps : commutatif ou non ? Les sujets écrivent « corps commutatif », donc la leçon ne suppose pas la commutativité. « Intègre » : certains cours l'exigent commutatif **[À VÉRIFIER]** dans un manuel marocain.
- Quatre conceptions (C1, C5, C10, et l'emploi large de C3) n'ont pas d'identifiant exact.
- Les règles de l'espace vectoriel sont au cadre sous le seul mot « espace vectoriel » ; leur liste vient de la leçon actuelle.

**Dans `pilotes.ts`** : `{ cle: "structures-corps", matiere: "maths", chapitre: "structures-algebriques", titre: "Anneaux, corps, espaces vectoriels", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `anneau`, `diviseur-de-zero`, `integre`, `corps`, `espace-vectoriel`, `sous-espace`, `libre`, `generatrice`, `base`, `dimension` (« pour aller plus loin »).
