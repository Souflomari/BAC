# Arithmétique 1 : diviser, Bézout, Gauss (`arithmetique-bezout`, maths, SM-A et SM-B)

> **Statut : plan révisé le 25 décembre 2026** après deux critiques neuves (pédagogie, fidélité au bac) et une seconde lecture
> des scans. Ce qui a changé et pourquoi : §9. Leçon 1 sur 2 de l'arithmétique ; la suite est
> [`arithmetique-fermat.md`](arithmetique-fermat.md). Forme : celle de [`probabilites-sm.md`](probabilites-sm.md).
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [DÉDUIT] notre lecture.
> Les calculs sont refaits par le code (`arithmetique-bezout-outils.js` refuse de se charger si l'un d'eux est faux).

**53 étapes**, « Vérifie » en 26ᵉ (49 %). Douze réponses saisies, une réponse rédigée sur papier. Huit gabarits.

## 0. Pourquoi deux leçons pour le chapitre

| Leçon | Ce qui tient ensemble | Au bac |
|---|---|---|
| 1. `arithmetique-bezout` | Tout naît de m = nq + r : le reste, la congruence, l'écriture en base b, Euclide, Bézout, l'inverse modulo n, Gauss, ax + by = c | 2024 rattrapage, exercice 5, en entier : aucun nombre premier requis |
| 2. `arithmetique-fermat` | Tout naît de « p est premier » : décomposition, p divise un produit, Fermat, deux modules à la fois | 2020 normale, exercice 1 ; 2021 normale, parties II et III |

- **La coupe suit la compréhension.** Fermat se démontre avec Gauss et se sert de l'inverse. L'inverse vient de Bézout. L'ordre inverse n'existe pas.
- **Elle suit un sujet.** Le sujet 2021 normale a trois parties : la première (47x − 43y = 1) est menée ici, les deux autres finissent la leçon suivante, et la partie III s'en sert.
- **La numération est ici.** Le cadre lui donne trois capacités sur neuf ; aucun des onze exercices relus (§1.3) ne la pose. La mettre à part en ferait un chapitre sans suite. « m = 10q + r » en fait au contraire le début du sujet de 2024.
- Une seule leçon ferait plus de 90 étapes. Trois sépareraient Gauss de Bézout, qui le démontre.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 4 ; page relue sur le scan du cadre) | Étapes | Gabarits |
|---|---|---|
| `sm 2.1.3` « Utiliser l'algorithme d'Euclide pour déterminer le plus grand diviseur commun de deux entiers et pour déterminer les coefficients de Bezout dans l'écriture : a ∧ b = au + bv » | `pas` à `portee`, `bac-geste`, `bac-u` | G4 |
| `sm 2.1.4` « Ecrire un entier naturel dans un système de numération de base donnée » | `base`, `base-retour` | G2 |
| `sm 2.1.5` « Additionner, multiplier et comparer deux entiers dans un système de numération de base donnée. » | `base-calcul`, `base-produit` ; comparer : une phrase, puis G2 | G2 |
| `sm 2.1.6` « Utiliser les écritures dans des systèmes de numération dans des situations d'arithmétique. » | `tour`, `base-critere`, `preuve-19`, `bac-equivalence` | G3, G8 |
| `sm 2.1.7` « Utiliser la congruence modulo n, les propriétés des opérations dans ℤ/nℤ et la structure de (ℤ/nℤ, +, .) dans des situations d'arithmétique. » (en partie ; la structure : `structures-corps`) | `congru` à `simplifier`, `inverse` à `rappel`, `bac-systeme` | G1, G5, G8 |
| `sm 2.1.8` « Utiliser la divisibilité, la division euclidienne, les théorèmes de Gauss, de Bezout et de Fermat, le théorème fondamental et les propriétés des nombres premiers et des nombres premiers entre eux dans des situations d'arithmétique. » (en partie : sans Fermat ni théorème fondamental) | `savoir`, `combi`, `reste-negatif`, `gauss-cas` à `preuve-retour`, `bac-equivalence` | G1, G6 |
| `sm 2.1.9` « Résoudre l'équation ax + by = c dans ℤ × ℤ » | `existence` à `reciproque`, `seul-soustraire` à `bac-redige` | G7 |

### 1.2 Hors de cette leçon
- Dans la leçon 2 : nombres premiers, décomposition (`sm 2.1.1`, `2.1.2`), Fermat, systèmes de deux congruences en général.
- Hors du cadre, laissé dehors : l'indicatrice d'Euler, le théorème chinois sous son nom, les changements de base sans passer par la base 10.
- La division dans une base autre que 10 : le cadre dit « additionner, multiplier et comparer ».

### 1.3 Honnêteté sur le poids
Arithmétique et probabilités font 15 % de l'épreuve SM (cadre). L'exercice vaut 3 points d'habitude, 3,5 en 2020 (au choix), 4 en 2021.
Onze exercices relus de 2017 à 2025 : neuf en session normale (2018 sur un document retapé, non officiel) et deux en rattrapage (2023, 2024).
Aucun ne demande d'écrire ni de calculer dans une base autre que 10. Les rattrapages 2022 et 2025 ne sont pas transcrits. Pour 2010 à 2016,
seul le texte des treize fichiers a été fouillé : même résultat, mais 2011 N parle de « l'écriture dans la base décimale » (N = 11…1).
La leçon le dit en une phrase (`fin`), sans dire que la numération ne tombe jamais.

## 2. La chaîne des idées

1. **Le reste.** m = nq + r, avec 0 ≤ r < n. Même reste, même case : a ≡ b [n].
2. **On calcule avec les restes.** Ajouter, multiplier, élever : oui. Diviser : pas toujours.
3. **Un chiffre est un reste.** Écrire un nombre, c'est diviser par la base, encore et encore.
4. **Les restes baissent.** Euclide s'arrête sur le PGCD ; en remontant, PGCD = au + bv.
5. **L'inverse.** au + nv = 1, lu modulo n : multiplier par u défait la multiplication par a.
6. **Gauss.** Le même 1 = au + bv, multiplié par c.
7. **L'équation.** Une solution, une soustraction, Gauss, la réciproque.
8. **La copie.** 2024 rattrapage commenté ; 2021 normale, partie I, menée par l'élève.

**L'énigme** : une astuce reconnaît les multiples de 19 (barrer le dernier chiffre, ajouter son double). Par quoi remplacer le double pour 23 ?
Le retour a deux temps : pourquoi 2 (`pourquoi-deux`, `preuve-19`), puis le nombre pour 23, que le sujet de 2024 fait trouver (`bac-u`).

## 3. La figure-clé : le même objet, le reste

| Scène | Copiée de | Sert à |
|---|---|---|
| `savoir` | l'urne de `denombrement-scenes-b.js` : des objets rangés en lignes | `savoir` |
| `lignes` | `table` (`suites-scenes-b.js`) : des lignes révélées une à une | `tour`, la numération, Euclide, l'inverse, Gauss |
| `droite` | `echelle` (`evolution-spontanee-scenes-a.js`) : axe gradué, marques, flèches | `reste-negatif`, `congru`, `pas`, `existence`, `parametre`, `bac-petit` |
| `grille` | `grille` (`denombrement-scenes-a.js`) : cases, mise en valeur, clic | `simplifier` |
| `copie` | `bac` (`transformations-non-totales-scenes-d.js`) : la copie, ligne à ligne | les preuves et les deux sujets |
| `end` | `denombrement-scenes-b.js` | `fin` |

**La figure-clé est `droite`** : 1) graduée tous les 5, −17 posé ; 2) la flèche du reste ; 3) 38 et sa flèche, égale ; 4) un pion en 0, des sauts de 10 et de 6 ;
5) les cases atteintes, multiples de 2 ; 6) des sauts de 84 et de 30 : 8 reste hors d'atteinte ; 7) cinq sauts de 14, quatorze sauts de −5, retour au même point ;
8) graduée tous les 23, q + 7 à placer.
**Jeux ajoutés** : `droite` reçoit l'écart des graduations, la liste des sauts, un pion que l'élève déplace ; `grille` devient la ligne d'une table modulo 6. Aucun type nouveau.
**Garde (M9)** : avant la réponse, ni flèche du reste, ni case marquée, ni ligne à trouver.

## 4. Les 53 étapes

P = pari ; Q = question à choix, second essai après l'indice ; S = l'élève saisit sa réponse, les erreurs connues sont nommées ; M = geste.
✓ la bonne ; C1 à C14 : §5. Les textes complets sont dans `arithmetique-bezout-moteur.js`.

### Partie 0. L'énigme
**1. `tour`, P**, `tranche: 'bac-u'`. 1387 → 152 → 19 ; 1386 → 150 → 15. « Barre le dernier chiffre, ajoute son double, recommence. » « 1387 mène à 19 : c'est un multiple de 19. » « On veut la même astuce pour 23. Combien de fois faut-il ajouter le chiffre barré ? »
« Par rien : on garde le double » (46 → 16) ; « Par un autre nombre, toujours le même » (`vrai`) ; « Par un nombre qui change à chaque fois ».

### Partie 1. Ce qu'il faut savoir
**2. `savoir`, Q.** « Avant de chercher pourquoi, un rappel. » 43 stylos, boîtes de 8 : le reste ? ✓ 3 ; ✗ 5 (quotient) ; ✗ −5 (C1). Après : m = nq + r avec 0 ≤ r < n.
**3. `combi`, Q.** 7 divise a, 7 divise b : lequel est sûrement un multiple de 7 ? ✓ 3a − 5b ; ✗ 3a − 5 ; ✗ a + b + 5. Ce fait porte toutes les preuves.

### Partie 2. Même reste
**4. `reste-negatif`, S.** Reste de −17 par 5 : 3. Erreurs : −2, 2 (C1).
**5. `congru`, Q.** 38 et −17 ont le même reste : que dire de leur différence ? ✓ un multiple de 5 ; ✗ égale à 0 ; ✗ plus petite que 5. Après : définition de a ≡ b [n].
**6. `operations`, Q.** a ≡ 3 [5] : reste de a² + 2a ? ✓ 0 ; ✗ 1 ; ✗ 4 (C2).
**7. `proprietes`, Q.** On sait : n divise a − b et c − d. On veut : n divise ac − bd. Quel geste ? ✓ ajouter et retirer ad ; ✗ mettre a en facteur ; ✗ multiplier a − b par c − d. Après : la ligne, la conclusion, puis aᵏ ≡ bᵏ [n].
**8. `puissance`, Q.** a ≡ −1 [n] : a³⁷ ≡ ? ✓ −1 ; ✗ 1 ; ✗ −37 (C13).
**9. `simplifier`, M puis Q.** 2x ≡ 4 [6] : l'élève remplit la ligne du 2, puis compte. ✓ deux ; ✗ une (C3) ; ✗ trois. Après : on ne divise pas ; ces restes et leurs opérations se notent ℤ/6ℤ.

### Partie 3. Un chiffre est un reste
**10. `base`, S.** Barrer le dernier chiffre, c'est diviser par 10. Même chose avec 5 : 43 = 5 × 8 + 3, continue. Écriture : 133. Erreurs : 331, 83 (C4).
**11. `base-retour`, S.** Que vaut $\overline{214}_{(5)}$ ? 59. Erreurs : 214, 7 (C4), 107.
**12. `base-calcul`, S.** $\overline{133}_{(5)}$ + $\overline{24}_{(5)}$ : 212. Erreurs : 157, 112 (C5).
**13. `base-produit`, S.** $\overline{24}_{(5)}$ × 3 : 132. Erreurs : 72, 112 (C5). Après : comparer, on compte les chiffres, puis on lit de gauche à droite.
**14. `base-critere`, Q.** Reste de $\overline{1243}_{(5)}$ par 4, avec 5 ≡ 1 [4]. ✓ 2 ; ✗ 3 (dernier chiffre) ; ✗ 0 (somme alternée) (C6). Après : 9 en base 10.

### Partie 4. Euclide et Bézout
**15. `pas`, P puis M.** Sauts de 10 et de 6 : la première case, à droite de 0 ? 1 ; 2 (`vrai`) ; 4. Puis l'élève amène le pion en 2.
**16. `euclide-pourquoi`, Q.** 24 = 84 − 2 × 30, d divise 84 et 30 : d divise aussi ? ✓ 24 ; ✗ 28 ; ✗ 2. La scène montre 84 = 30 × 2 + r : écrire 24 donnerait la réponse. Après : les deux paires ont les mêmes diviseurs communs.
**17. `euclide`, S.** 126 ∧ 45 = 9. Erreurs : 0, 36 (C7), 3.
**18. `remonter`, Q.** 6 = 30 − 24 et 24 = 84 − 2 × 30. ✓ 6 = 3 × 30 − 1 × 84 ; ✗ signes échangés ; ✗ moins oublié (C7). Après : pourquoi c'est toujours possible, puis l'énoncé.
**19. `remonter-long`, Q.** 50 et 18, trois divisions. Après 2 = 14 − 3 × 4 : ✓ 2 = 4 × 14 − 3 × 18 ; ✗ 2 = −2 × 14 − 3 × 18 ; ✗ 2 = 1 × 14 − 3 × 18 (C7).
**20. `coefficient`, S.** 2 = 50 × 4 + 18 × v : v = −11. Erreurs : 11, −5, −3 (C7).
**21. `bezout-un`, Q.** 2(3n + 2) − 3(2n + 1) = 1. ✓ premiers entre eux ; ✗ deux nombres premiers (C8) ; ✗ un diviseur commun, 2 ou 3. « Premiers entre eux » est défini avant.
**22. `portee`, Q.** au + bv = 2 : le PGCD ? ✓ 1 ou 2 ; ✗ exactement 2 ; ✗ au moins 2 (C14).

### Partie 5. Défaire une multiplication
**23. `inverse`, S.** 7x ≡ 4 [17] : on cherche u avec 7u ≡ 1 [17] ; Bézout donne 5 × 7 − 2 × 17 = 1. u = 5. Erreurs : −2, 2 (C9).
**24. `existe`, Q.** Modulo 21, lequel a un inverse ? ✓ 10 ; ✗ 7 (C8) ; ✗ 9. Après : l'inverse existe si et seulement si a ∧ n = 1 ; alors on peut simplifier.
**25. `resoudre`, Q.** 7x ≡ 4 [17], ligne suivante : ✓ 5 × 7x ≡ 5 × 4 ; ✗ 5 × 7x ≡ 4 ; ✗ 7x ≡ 5 × 4 (C3).
**26. `rappel`, Q, « Vérifie ».** Résoudre dans ℤ 11x ≡ 2 [18], scène vide. ✓ x ≡ 10 ; ✗ x ≡ 5 ; ✗ x ≡ 12 (C9).

### Partie 6. Gauss
**27. `gauss-cas`, Q.** Dans quel cas 12 divise-t-il c à coup sûr ? ✓ 12 divise 35c ; ✗ 8c ; ✗ 9c (C10).
**28. `gauss-preuve`, Q.** De au + bv = 1 à c : ✓ acu + bcv = c ; ✗ acu + bcv = 1 ; ✗ acu + bv = c.
**29. `raison`, Q.** Pourquoi a divise-t-il bcv ? ✓ car a divise bc ; ✗ car a divise b ; ✗ car a ∧ b = 1. Après : « on suppose », « or », « donc », « réciproquement ».
**30. `copie-fausse`, Q.** Une copie de quatre lignes ; la ligne fausse est la 3 (C10).
**31. `pourquoi-deux`, S.** 10u ≡ 1 [19], u entre 1 et 18 : 2.
**32. `preuve-19`, Q.** 19 divise 10(q + 2r). Pourquoi divise-t-il q + 2r ? ✓ 19 ∧ 10 = 1 ; ✗ 19 plus grand que 10 ; ✗ 10 et q + 2r premiers entre eux (C10).
**33. `preuve-retour`, Q.** La phrase qui ouvre l'autre sens : ✓ on suppose que 19 divise q + 2r ; ✗ … 10q + r ; ✗ … 10.

### Partie 7. L'équation ax + by = c
**34. `existence`, Q.** 84x + 30y = 8 : ✓ aucun couple ; ✗ un seul ; ✗ une infinité (C11).
**35. `particuliere`, Q.** 84x + 30y = 12 : ✓ (−2, 6) ; ✗ (−1, 3) ; ✗ (−12, 36) (C12).
**36. `soustraire`, Q.** Que faire de deux égalités qui valent 12 ? ✓ les soustraire ; ✗ les additionner ; ✗ les multiplier.
**37. `avant-gauss`, Q.** 84(x + 2) = 30(6 − y) : ✓ 14(x + 2) = 5(6 − y) ; ✗ donc 30 divise x + 2 ; ✗ donc 84 divise 6 − y (C10 : (3, −8) est solution).
**38. `generale`, Q.** 14(x + 2) = 5(6 − y), avec 5 ∧ 14 = 1 : ✓ 5 divise x + 2 ; ✗ 14 divise x + 2 ; ✗ x + 2 = 5 (C10, C12).
**39. `parametre`, Q.** x + 2 = 5k : ✓ y = 6 − 14k ; ✗ 6 + 14k ; ✗ 6 − 5k (C12). Révélation sur `droite` : 5 sauts de 14, 14 sauts de −5.
**40. `copie-echoue`, S.** x = −2 + 5k, y = 6 − 14j, avec k = 1 et j = 0 : 14x + 5y = 72. Erreurs : 2, 3.
**41. `reciproque`, Q.** La ligne qui vérifie tous les couples à la fois (C11).

### Partie 8. Au bac, exemple commenté
Tag : « Sciences mathématiques, 2024 rattrapage ». Énoncé mot pour mot, sans calculatrice (page 1 du sujet relue).
**42. `bac-geste`, Q** (question 1). ✓ 23 = 10 × 2 + 3 ; ✗ 23 = 10 × 3 − 7 ; ✗ 10 = 23 × 0 + 10.
**43. `bac-u`, S.** u = 7. Erreurs : 16, 3, 20 (C7, C9). Retour : le nombre de l'astuce pour 23.
**44. `bac-congruence`, Q** (2 a). 10(q + 7r) = 10q + 70r : ✓ 70 ≡ 1 ; ✗ 70 ≡ 0 ; ✗ 70 ≡ 7 [23].
**45. `bac-equivalence`, Q** (2 b). La première ligne du sens réciproque, le sens direct écrit : ✓ la conclusion du premier sens ; ✗ son hypothèse ; ✗ les deux à la fois (les phrases elles-mêmes se liraient sur la copie).
**46. `bac-systeme`, Q** (3 a). 10q ≡ −1 [23] : ✓ q ≡ −7 ; ✗ q ≡ −11 ; ✗ q ≡ 7. Après : l'autre voie, celle du sujet (x − 1 = 10q + 1 et la question 2 b).
**47. `bac-petit`, S** (3 b). Le plus petit x : 162. Erreurs : 16 (q), 160, −68.
**48. `bac-solutions`, Q.** ✓ {162 + 230t / t ∈ ℕ} ; ✗ 23t ; ✗ t ∈ ℤ. Réciproque pour tout t.

### Partie 9. À toi
Tag : « Sciences mathématiques, 2021 normale », exercice 3, partie I (1 point).
**49. `seul-soustraire`, Q. 50. `seul-gauss`, Q. 51. `seul-solutions`, Q** : 47x − 43y = 1, solution particulière (11, 12), S = {(11 + 43k, 12 + 47k)}.
**52. `bac-redige`** : 2012 normale, exercice 3, question 1 (0,5 + 0,75). « On considère dans ℤ² l'équation (E) : 143x − 195y = 52 ». Cinq lignes de 0,25, partage maison : Euclide et 13 ; 13 divise 52 ; simplifier puis soustraire ; Gauss avec sa raison, x et y avec le même k ; réciproque et S.

### Partie 10. Bilan
**53. `fin`** : trois lignes, l'honnêteté sur la numération, « piège → exercice », la suite sans lien.

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.maths_arithmetique.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Un reste négatif, ou celui de l'opposé (`reste-non-normalise`) | `reste-negatif` | `savoir` | G1 |
| C2 | Réduire une partie du calcul seulement [DÉDUIT] | `operations` | | G1 |
| C3 | Diviser une congruence comme une égalité (`congruence-lineaire-mal-resolue`) | `simplifier` | `resoudre`, `bac-systeme` | G5 |
| C4 | Restes lus à l'envers, chiffre trop grand, écriture prise pour le nombre (`numeration-restes-ordre-inverse`, `numeration-contraintes-sur-les-chiffres`, `numeration-ecriture-prise-pour-le-nombre`) | `base`, `base-retour` | | G2 |
| C5 | Retenue à dix, ou oubliée (`numeration-retenue-a-dix`) | `base-calcul` | `base-produit` | G2 |
| C6 | Un critère de chiffres pris pour un autre (`critere-divisibilite-mal-applique`) | `base-critere` | | G3 |
| C7 | Euclide mal lu, signes perdus en remontant (`pgcd-plus-grand-oublie`) | `euclide`, `remonter`, `remonter-long` | `bac-u` | G4 |
| C8 | Premier et premiers entre eux confondus (`premier-vs-premiers-entre-eux`) | `bezout-un` | `existe` | G4, G5 |
| C9 | Le mauvais coefficient de Bézout pris pour inverse (`congruence-lineaire-mal-resolue`) | `inverse` | `rappel` | G5 |
| C10 | Gauss sans l'hypothèse, ou sans simplifier d'abord (`gauss-condition-ignoree`) | `gauss-cas`, `copie-fausse`, `avant-gauss` | `preuve-19`, `generale`, `seul-gauss` | G6 |
| C11 | Existence ou nombre de solutions mal jugés (`diophantienne-critere-existence`, `solution-unique-vs-infinie`) | `existence` | `reciproque`, `seul-soustraire` | G7 |
| C12 | Mauvaise échelle, coefficients échangés, signe (`solution-mise-a-echelle`, `solution-generale-mal-parametree`) | `particuliere`, `parametre` | `generale`, `seul-solutions` | G7 |
| C13 | Exposant pris pour un facteur, parité oubliée (`congruence-puissance-mal-reduite`) | `puissance` | | G1 |
| C14 | au + bv = d lu comme « PGCD = d » (`bezout-portee`) | `portee` | | G4 |

**La rédaction d'une preuve** : le geste (`proprietes`, `gauss-preuve`, `soustraire`), la raison et les mots (`raison`), la faute à trouver (`copie-fausse`),
l'autre sens (`preuve-retour`, `bac-equivalence`), le besoin de la réciproque (`copie-echoue`, `reciproque`), puis une copie entière (`bac-redige`).

## 6. Au bac

- **Commenté** : 2024 rattrapage, exercice 5, en entier (3 points : 0,5 ; 0,5 ; 0,75 ; 0,75 ; 0,5). Déjà dans la banque (`bk-2024-r-x5`).
- **Mené par l'élève** : 2021 normale, exercice 3, partie I (1 point : 0,25 ; 0,75) ; les parties II et III sont menées dans la leçon 2.
- **Rédigé** : 2012 normale, exercice 3, question 1 (1,25 point), jamais transcrite avant ce jour dans le dépôt.
- **Dans « S'entraîner »** : 2019 normale, 1 a) demande de passer de « 2969 premier ne divise pas n » à « premiers entre eux » ; c'est la leçon 2.

## 7. Exercices générés (`exercices/arithmetique-bezout.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `reste` | 1 | sm 2.1.8, 2.1.7 | n de 5 à 13, a de −200 à 200 : le reste ; le reste d'un polynôme en a ; une puissance de a quand a ≡ −1 | reste négatif, reste de l'opposé, quotient (C1) ; un seul terme réduit (C2) |
| G2 `base` | 1 | sm 2.1.4, 2.1.5 | b de 3 à 8 : écrire, revenir à la base 10, additionner, multiplier par un chiffre, comparer | ordre inverse, chiffre ≥ b (C4) ; retenue à dix ou oubliée (C5) |
| G3 `chiffres` | 2 | sm 2.1.6 | reste modulo b − 1, puis la même question en base 10 par 9 | somme simple contre somme alternée, dernier chiffre (C6) |
| G4 `euclide` | 1 | sm 2.1.3 | a de 60 à 400, b < a, 3 à 5 divisions : le PGCD, puis u et v | 0, premier reste, signes échangés (C7) |
| G5 `inverse` | 2 | sm 2.1.7 | n de 11 à 40, a ∧ n = 1 : l'inverse, puis ax ≡ b [n] | l'autre coefficient, l'inverse seul (C9), le quotient (C3) |
| G6 `gauss` | 2 | sm 2.1.8 | choisir la raison d'une déduction, ou le contre-exemple quand elle est fausse | taille, mauvaise paire, facteurs identifiés (C10) |
| G7 `equation` | 2 | sm 2.1.9 | ax + by = c : existence, solution, forme générale, réciproque | multiplié par c, échange, signe (C11, C12) |
| G8 `type-bac` | 3 | sm 2.1.6, 2.1.7 | forme de 2024 rattrapage : u avec 10u ≡ 1 [p], l'équivalence, le système x ≡ a [p], x ≡ r [10] | C7, C9, oubli de ℕ |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre SM (40 %, 40 %, 20 %).
**Conditions de tirage.** G1 : reste non nul, et reste de a différent de celui de −a. G2 : au moins une retenue ; l'écriture n'est pas un palindrome ; le résultat diffère de l'addition en base 10. G3 : les trois restes (somme, somme alternée, dernier chiffre) sont distincts. G4 : PGCD entre 2 et 15, |u| et |v| au plus 12. G5 : l'inverse n'est ni 1 ni n − 1 ; les trois réponses sont distinctes modulo n. G7 : a ∧ b divise c dans deux tirages sur trois ; a ≠ b ; jamais (47, 43) ni (143, 195) ; les leurres sont recalculés et refusés s'ils sont solutions. G8 : p dans {7, 13, 17, 19, 29, 31}, jamais 23 ; inverses attendus 5, 4, 12, 2, 3, 28.

## 8. Contrôles et sources

**Calculs** : tous refaits par le code le 25 décembre (la règle du 19 et celle du 23 sur mille nombres, les inverses, les PGCD, les écritures en base 5, les solutions de (S) jusqu'à 1000).

**Sujets relus sur le scan** [V] : 2024 rattrapage, exercice 5 (RS 25, p. 5) et page 1 (« L'usage de la calculatrice n'est pas autorisé ») ; 2021 normale, exercice 3 (NS 24F, p. 4) ;
2012 normale, exercice 3 (NS 25, traduction française officielle, p. 3 ; le signe ℤ y est une case vide, restitué d'après le sens). Transcrit dans `docs/sujets/maths/arithmetique.md`.

**Notation de la base** : le cadre officiel n'en fixe aucune (p. 4 relue). $\overline{abc}_{(b)}$, avec (b) en indice, est celle de l'ancienne leçon et d'un cours marocain de 2ᵉ Bac SM
([elboutkhili](https://www.elboutkhili.jimdofree.com), Arithmétique, p. 20) [S]. La leçon ne dit pas « le bac note ».

**Histoire** : rien dans le fil. La fiche `bezout` n'en parle pas non plus : le texte de 1624 n'a pas été ouvert.

**Dans `pilotes.ts`** : `{ cle: "arithmetique-bezout", matiere: "maths", chapitre: "arithmetique", titre: "Diviser, Bézout, Gauss", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `division-euclidienne`, `congruence`, `base`, `pgcd`, `premiers-entre-eux`, `bezout`, `inverse-modulo`, `gauss`, `reciproque`.

## 9. Ce que la révision du 25 décembre a changé

- **Ordre** : l'énigme ouvre, « Ce qu'il faut savoir » suit (B11). L'énigme pose une vraie question (le nombre pour 23), au lieu d'une réponse lisible dans le texte.
- **Rédiger** : `raison`, `copie-fausse`, `preuve-retour`, `copie-echoue`, et `bac-redige` sur un sujet neuf.
- **Saisir** : douze réponses, dont `bac-u` (« déterminer ») et `bac-petit` (« Résoudre »).
- **Trous comblés** : la combinaison linéaire de multiples, les puissances, la remontée longue, la portée de Bézout, l'erreur de Gauss sans simplifier, le retour d'une base à la base 10, le produit.
- **Retiré** : `dernier-chiffre` (vide) ; `deux-diviseurs` passe à la leçon 2, qui s'en sert ; le chiffre manquant de G3, que la leçon ne montre pas.
- **Non suivi** : 2021 N, partie I, n'est pas la question à rédiger : 2012 N demande en toutes lettres « les étapes de la résolution », avec un PGCD différent de 1 ;
  2019 N, 1 a) n'est pas menée ici, elle a besoin de « premier et ne divise pas », qui est à la leçon 2 ; comparer en base b reste une phrase et un exercice.
- **Après la relecture de la leçon écrite** : la raison « d'après 2 a) » et la ligne générale en k paraissent dans la copie de 2024 ; l'autre sens d'Euclide est dit ; la correction des exercices écrit la remontée et les retenues ligne par ligne.
  Laissés : `pourquoi-deux` fait saisir 2, que l'élève connaît (c'est la raison qui est neuve) ; ℤ/6ℤ est nommé sans parler de classes.
