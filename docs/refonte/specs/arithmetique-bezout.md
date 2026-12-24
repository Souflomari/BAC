# Arithmétique 1 : diviser, Bézout, Gauss (`arithmetique-bezout`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 1 sur 2 de l'arithmétique ; la suite est
> [`arithmetique-fermat.md`](arithmetique-fermat.md). Forme : celle de [`probabilites-sm.md`](probabilites-sm.md).
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Calculs faits à la main, à refaire par `arithmetique-bezout-outils.js` (§8).

**37 étapes**, « Vérifie » en 19ᵉ (51 %). Huit gabarits.

## 0. Pourquoi deux leçons pour le chapitre

| Leçon | Ce qui tient ensemble | Au bac |
|---|---|---|
| 1. `arithmetique-bezout` | Tout naît de m = nq + r : le reste, la congruence, l'écriture en base b, Euclide, Bézout, l'inverse modulo n, Gauss, ax + by = c | 2024 rattrapage, exercice 5, en entier : aucun nombre premier requis |
| 2. `arithmetique-fermat` | Tout naît de « p est premier » : décomposition, p divise un produit, Fermat, deux modules à la fois | 2020 normale, exercice 1 ; 2021 normale, parties II et III |

- **La coupe suit la compréhension.** Fermat se démontre avec Gauss et se sert de l'inverse. L'inverse vient de Bézout. L'ordre inverse n'existe pas.
- **Elle suit un sujet.** Le sujet 2021 normale a trois parties : la première (47x − 43y = 1) finit cette leçon, les deux autres finissent la suivante, et elles utilisent la première.
- **La numération est ici.** Le cadre lui donne trois capacités sur neuf ; aucun des sujets lus ne la pose. La mettre à part en ferait un chapitre sans suite. « m = 10q + r » en fait au contraire le début du sujet de 2024.
- Une seule leçon ferait plus de 65 étapes. Trois sépareraient Gauss de Bézout, qui le démontre.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 4) | Étapes | Gabarits |
|---|---|---|
| `sm 2.1.3` « Utiliser l'algorithme d'Euclide pour déterminer le plus grand diviseur commun de deux entiers et pour déterminer les coefficients de Bezout dans l'écriture : a ∧ b = au + bv » | `pas` à `bezout-un`, `bac-geste`, `bac-u` | G4 |
| `sm 2.1.4` « Ecrire un entier naturel dans un système de numération de base donnée » | `dernier-chiffre`, `base` | G2 |
| `sm 2.1.5` « Additionner, multiplier et comparer deux entiers dans un système de numération de base donnée. » | `base-calcul` | G2 |
| `sm 2.1.6` « Utiliser les écritures dans des systèmes de numération dans des situations d'arithmétique. » | `tour`, `base-critere`, `preuve-19`, `bac-equivalence` | G3, G8 |
| `sm 2.1.7` « Utiliser la congruence modulo n, les propriétés des opérations dans ℤ/nℤ et la structure de (ℤ/nℤ, +, .) dans des situations d'arithmétique. » (en partie ; la structure : `structures-corps`) | `congru` à `simplifier`, `inverse` à `rappel`, `bac-systeme` | G1, G5, G8 |
| `sm 2.1.8` « Utiliser la divisibilité, la division euclidienne, les théorèmes de Gauss, de Bezout et de Fermat, le théorème fondamental et les propriétés des nombres premiers et des nombres premiers entre eux dans des situations d'arithmétique. » (en partie : sans Fermat ni théorème fondamental) | `savoir`, `reste-negatif`, `gauss-cas` à `deux-diviseurs`, `bac-equivalence` | G1, G6 |
| `sm 2.1.9` « Résoudre l'équation ax + by = c dans ℤ × ℤ » | `existence` à `reciproque`, `seul-soustraire` à `seul-solutions` | G7 |

### 1.2 Hors de cette leçon
- Dans la leçon 2 : nombres premiers, décomposition (`sm 2.1.1`, `2.1.2`), Fermat, systèmes de deux congruences en général.
- Hors du cadre, laissé dehors : l'indicatrice d'Euler, le théorème chinois sous son nom, les changements de base sans passer par la base 10.
- La division dans une base autre que 10 : le cadre dit « additionner, multiplier et comparer ».

### 1.3 Honnêteté sur le poids
Arithmétique et probabilités font 15 % de l'épreuve SM (cadre). Neuf sujets d'arithmétique lus en session normale (2017 à 2025) et deux en rattrapage (2023, 2024) : **aucun ne pose une question de numération** telle quelle. La leçon le dit en une phrase (`fin`).

## 2. La chaîne des idées

1. **Le reste.** m = nq + r, avec 0 ≤ r < n. Même reste, même case : a ≡ b [n].
2. **On calcule avec les restes.** Ajouter, multiplier, élever : oui. Diviser : pas toujours.
3. **Un chiffre est un reste.** Écrire un nombre, c'est diviser par la base, encore et encore.
4. **Les restes baissent.** Euclide s'arrête sur le PGCD ; en remontant, PGCD = au + bv.
5. **L'inverse.** au + nv = 1, lu modulo n : multiplier par u défait la multiplication par a.
6. **Gauss.** Le même 1 = au + bv, multiplié par c.
7. **L'équation.** Une solution, une soustraction, Gauss, la réciproque.
8. **La copie.** 2024 rattrapage commenté ; 2021 normale, partie I, menée par l'élève.

**L'énigme** : une règle pour savoir si 19 divise un nombre (barrer le dernier chiffre, ajouter son double). Le retour : pourquoi 2 ? Parce que 2 est l'inverse de 10 modulo 19. Le bac demande la même règle pour 23, et l'élève trouve le nombre.

## 3. La figure-clé : le même objet, le reste

| Scène | Copiée de | Sert à |
|---|---|---|
| `savoir` | `complexes-4-scenes-a.js` | `savoir` |
| `lignes` | `table` (`suites-scenes-b.js`) : des lignes révélées une à une | `tour`, `dernier-chiffre` à `base-critere`, `euclide`, `remonter`, `inverse`, `resoudre`, `rappel`, `preuve-19` |
| `droite` | `echelle` (`evolution-spontanee-scenes-a.js`) : axe gradué, marque, flèches | `reste-negatif`, `congru`, `pas`, `existence` |
| `grille` | `grille` (`denombrement-scenes-a.js`) : cases, mise en valeur, clic | `simplifier`, `existe` |
| `copie` | `bac` (`transformations-non-totales-scenes-d.js`) : énoncé encadré, copie ligne à ligne | `proprietes`, `gauss-preuve`, `particuliere` à `reciproque`, partie 8 et 9 |
| `end` | `complexes-4-scenes-c.js` | `fin` |

**La figure-clé est `droite`, un changement par étape** : 1) graduations tous les 5, le nombre −17 posé ; 2) le reste, une flèche de −20 à −17 ; 3) 38 et sa flèche, égale ; 4) l'écart 55, onze pas de 5 ; 5) graduations effacées, un pion en 0 ; 6) sauts de 10 et de 6 faits par l'élève ; 7) les cases atteintes se marquent ; 8) il ne reste que les multiples de 2.
**Jeux ajoutés** : `droite` reçoit `pas` (l'écart des graduations), `sauts` (liste des flèches), `marques` ; `grille` reçoit `n` (4 à 6) et `op` (+ ou ×). Aucun type nouveau.
**Repli** : si `droite` ne peut recevoir les sauts, `pas` se joue dans `lignes` (la liste des sauts et la case atteinte).
**Garde (M9)** : `reste-negatif` n'a pas de flèche ; `pas` ne marque aucune case ; `simplifier` a sa ligne vide ; aucune ligne à choisir n'est lisible dans `copie`.
**Mouvement réduit** : l'état final. **À 390 px** : 9 graduations écrites au plus ; `grille` 6 × 6 sans titre de colonnes répété.

## 4. Les 37 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation, l'élève choisit une ligne ; M = manipulation. ✓ la bonne ; C1 à C12 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `savoir` : « 43 divisé par 8 ».
- Texte : « On range 43 stylos par boîtes de 8. » « On remplit le plus de boîtes possible. » « Quel est le reste de la division de 43 par 8 ? »
- ✓ « 3 » : « Oui : 43 = 8 × 5 + 3, et 3 est plus petit que 8. »
- ✗ « 5 » : « C'est le nombre de boîtes, le quotient. Le reste est ce qui n'entre pas. » Indice : « Combien de stylos restent sur la table ? »
- ✗ « −5 » (C1) : « 43 = 8 × 6 − 5 est vrai, mais un reste n'est jamais négatif. » Indice : « Remplis cinq boîtes, pas six. »
- Après : « m = nq + r avec **0 ≤ r < n** : la division euclidienne. »

### Partie 1. Le tour

**2. `tour`, P**, `tranche: 'preuve-19'`
- Scène : `lignes`, une à une : « 1387 → 138 + 2 × 7 = 152 » ; « 152 → 15 + 2 × 2 = 19 ».
- Texte : « Barre le dernier chiffre. Ajoute son double à ce qui reste. Recommence. » « On arrive à 19, et 19 divise 1387. » « Qu'en penses-tu ? »
- « Un hasard, propre à 1387 » : « Pari noté. On essaie 1388 : 138 + 16 = 154, puis 15 + 8 = 23. »
- « Une règle qui marche pour 19 » (`vrai`) : « Pari noté. Reste à le prouver, pour tous les nombres. »
- « Une règle pour tout diviseur » : « Pari noté. Essaie avec 7 et le nombre 14 : 1 + 8 = 9, et 7 ne divise pas 9. »
- Après : « Deux questions pour la suite. Pourquoi le double ? Et pour 23, par quoi multiplier ? »

### Partie 2. Même reste

**3. `reste-negatif`, Q**
- Scène : `droite` : graduations −25, −20, −15, …, 10 ; un point sur −17.
- Texte : « On divise −17 par 5. » « La règle ne change pas : 0 ≤ r < 5. » « Quel est le reste ? »
- ✓ « 3 » : « Oui : −17 = 5 × (−4) + 3. On part du multiple juste en dessous, −20. »
- ✗ « −2 » (C1) : « −17 = 5 × (−3) − 2 est vrai, mais un reste n'est jamais négatif. » Indice : « Quel multiple de 5 est juste à gauche de −17 ? »
- ✗ « 2 » (C1) : « C'est le reste de 17. Pour −17, on ne change pas seulement le signe. » Indice : « Quel multiple de 5 est juste à gauche de −17 ? »
- Après : la flèche de −20 à −17.

**4. `congru`, Q**
- Scène : `droite` : −17 et sa flèche ; 38 et sa flèche, de 35 à 38.
- Texte : « 38 et −17 ont le même reste dans la division par 5. » « Que peux-tu dire de leur différence ? »
- ✓ « C'est un multiple de 5 » : « Oui : 38 − (−17) = 55. Les restes s'annulent. »
- ✗ « Elle est égale à 0 » : « Même reste ne veut pas dire même nombre. » Indice : « Calcule 38 − (−17). »
- ✗ « Elle est plus petite que 5 » : « C'est le reste qui est plus petit que 5. » Indice : « Calcule 38 − (−17). »
- Après : « On écrit 38 ≡ −17 [5] et on lit « congru à, modulo 5 ». **a ≡ b [n] veut dire : n divise a − b.** »

**5. `operations`, Q**
- Scène : `lignes` : « a ≡ 3 [5] ».
- Texte : « On peut ajouter et multiplier des congruences. » « a ≡ 3 [5]. On ne connaît pas a. » « Quel est le reste de a² + 2a dans la division par 5 ? »
- ✓ « 0 » : « Oui : 9 + 6 = 15, multiple de 5. »
- ✗ « 1 » (C2) : « Tu as ajouté 2 au lieu de 2a : a compte pour 3, partout. » Indice : « Remplace chaque a par 3. »
- ✗ « 4 » (C2) : « C'est le reste de a² seul. » Indice : « Il reste à ajouter 2a. »

**6. `proprietes`, D**
- Scène : `copie` : « On sait : n divise a − b, et n divise c − d. » « On veut : n divise ac − bd. »
- Texte : « Pourquoi a-t-on le droit de multiplier ? Première preuve. » « On écrit ce qu'on sait, puis ce qu'on veut. » « Quelle ligne relie les deux ? »
- ✓ « ac − bd = a(c − d) + d(a − b) » : « Oui : on a ajouté et retiré ad. Chaque terme est un multiple de n. »
- ✗ « ac − bd = (a − b)(c − d) » : « Développe : des termes ad et bc apparaissent. » Indice : « Essaie avec a = 2, b = 1, c = 3, d = 1. »
- ✗ « ac − bd = a(c − d) + b(a − b) » : « Développe : le terme bd n'apparaît jamais. » Indice : « Essaie avec a = 3, b = 1, c = 2, d = 0. »
- Après : « Conclusion : n divise ac − bd, donc ac ≡ bd [n]. » « Trois temps : **ce que je sais, le pas qui relie, ce que je conclus.** »

**7. `simplifier`, Q**, geste de l'élève après la réponse
- Scène : `grille` : modulo 6, la ligne du 2, vide ; en-têtes 0 à 5.
- Texte : « Et diviser ? » « 2x ≡ 4 [6]. » « Combien de valeurs de x conviennent, parmi 0, 1, 2, 3, 4, 5 ? »
- ✓ « Deux » : « Oui : 2, et aussi 5, car 2 × 5 = 10 ≡ 4 [6]. »
- ✗ « Une » (C3) : « Tu as divisé par 2 : x = 2. Teste aussi 5. » Indice : « Remplis la ligne du 2. »
- ✗ « Trois » : « 2x prend trois valeurs, 0, 2 et 4. On ne garde que 4. » Indice : « Remplis la ligne du 2. »
- Après : l'élève remplit la ligne : 0, 2, 4, 0, 2, 4. « **On ne divise pas une congruence comme une égalité.** »

### Partie 3. Un chiffre est un reste

**8. `dernier-chiffre`, Q**
- Scène : `lignes` : « 1387 = 10 × 138 + 7 ».
- Texte : « Dans le tour, on barre le dernier chiffre de 1387. » « Que garde-t-on ? »
- ✓ « Le quotient de 1387 par 10 » : « Oui : 138. Et le chiffre barré, 7, est le reste. »
- ✗ « Le reste de 1387 par 10 » : « C'est 7, le chiffre barré. » Indice : « Lis la division posée. »
- ✗ « La différence 1387 − 10 » : « C'est 1377. » Indice : « Lis la division posée. »
- Après : « Écrire un nombre en base 10, c'est diviser par 10, encore et encore. »

**9. `base`, Q**
- Scène : `lignes` : « 43 = 5 × 8 + 3 » ; « 8 = 5 × 1 + 3 » ; « 1 = 5 × 0 + 1 ».
- Texte : « On fait pareil en divisant par 5. » « Les restes sont les chiffres de 43 en base 5. » « Comment s'écrit 43 ? »
- ✓ « 133 » : « Oui : 1 × 25 + 3 × 5 + 3 = 43. Le premier reste est le chiffre des unités. »
- ✗ « 331 » (C4) : « Tu as lu les restes dans l'ordre où ils sortent. Le premier compte les unités. » Indice : « Calcule 3 × 25 + 3 × 5 + 1. »
- ✗ « 83 » (C4) : « En base 5, les chiffres vont de 0 à 4. Il faut encore diviser 8. » Indice : « Quels chiffres existent en base 5 ? »
- Après : « On note $\overline{133}_{(5)}$. »

**10. `base-calcul`, Q**
- Scène : `lignes` : l'addition posée de $\overline{133}_{(5)}$ et $\overline{24}_{(5)}$, sans résultat.
- Texte : « On ajoute en base 5, colonne par colonne. » « 3 + 4 = 7, c'est un paquet de 5 et 2 unités. » « Quel est le résultat ? »
- ✓ « 212 » : « Oui : 7 = 5 + 2, puis 3 + 2 + 1 = 6 = 5 + 1, puis 1 + 1 = 2. »
- ✗ « 157 » (C5) : « C'est l'addition en base 10. Le chiffre 7 n'existe pas en base 5. » Indice : « Une colonne déborde dès 5. »
- ✗ « 112 » (C5) : « La colonne du milieu déborde aussi : 6 = 5 + 1. » Indice : « Reporte la retenue de la deuxième colonne. »
- Après : « Contrôle : 43 + 14 = 57 = 2 × 25 + 5 + 2. Multiplier, c'est pareil : 24 × 3 s'écrit 132. Pour comparer, on compte d'abord les chiffres, puis on lit de gauche à droite. »

**11. `base-critere`, Q**
- Scène : `lignes` : « $\overline{214}_{(5)}$ = 2 × 5² + 1 × 5 + 4 » ; « 5 ≡ 1 [4] ».
- Texte : « Sans calculer ce nombre. » « 5 ≡ 1 [4], donc 5² ≡ 1 [4]. » « Quel est son reste dans la division par 4 ? »
- ✓ « 3 » : « Oui : 2 + 1 + 4 = 7, et 7 = 4 + 3. »
- ✗ « 0 » (C6) : « Tu n'as regardé que le dernier chiffre. Il donne le reste par 5. » Indice : « Remplace 5² et 5 par 1. »
- ✗ « 1 » (C6) : « C'est la somme alternée, 4 − 1 + 2 = 5. Elle sert quand la base vaut −1. » Indice : « Remplace 5² et 5 par 1. »
- Après : « En base 10, 10 ≡ 1 [9] : d'où la somme des chiffres pour 9. »

### Partie 4. Euclide et Bézout

**12. `pas`, P**, geste de l'élève après la réponse
- Scène : `droite` graduée de −20 à 20, un pion en 0, quatre boutons : +10, −10, +6, −6.
- Texte : « Le pion saute de 10 cases ou de 6 cases, dans les deux sens. » « Il part de 0. » « Quelle est la plus petite case positive où il peut s'arrêter ? »
- « 1 » : « Essaie. Les sauts sont pairs : le pion reste sur des cases paires. »
- « 2 » (`vrai`) : « Oui : 6 + 6 − 10 = 2. »
- « 4 » : « 10 − 6 = 4, c'est possible. Mais en deux sauts de 6 et un de −10, on fait mieux. »
- Après : l'élève saute ; les cases atteintes se marquent. « Ce sont les multiples de 2, le PGCD de 10 et 6. »

**13. `euclide`, Q**
- Scène : `lignes` : « 84 = 30 × 2 + 24 » ; « 30 = 24 × 1 + 6 » ; « 24 = 6 × 4 + 0 ».
- Texte : « Un diviseur de 84 et de 30 divise aussi le reste, 24. » « On remplace donc (84, 30) par (30, 24), et on recommence. » « Quel est le PGCD de 84 et 30 ? »
- ✓ « 6 » : « Oui : le dernier reste non nul. »
- ✗ « 0 » (C7) : « 0 dit que c'est fini. Le PGCD est le reste d'avant. » Indice : « Quel est le PGCD de 6 et 0 ? »
- ✗ « 24 » (C7) : « C'est le premier reste. 24 ne divise pas 30. » Indice : « Va jusqu'au reste nul. »
- Après : « On note 84 ∧ 30 = 6. »

**14. `remonter`, D**
- Scène : `lignes` : « 6 = 30 − 24 » ; « 24 = 84 − 2 × 30 ».
- Texte : « On remonte, de la dernière division à la première. » « On garde 84 et 30, on fait disparaître 24. » « Quelle ligne obtiens-tu ? »
- ✓ « 6 = 3 × 30 − 1 × 84 » : « Oui : 30 − (84 − 2 × 30). Contrôle : 90 − 84 = 6. »
- ✗ « 6 = 1 × 84 − 3 × 30 » (C7) : « 84 − 90 = −6 : les signes sont inversés. » Indice : « Calcule le membre de droite. »
- ✗ « 6 = −1 × 30 − 1 × 84 » (C7) : « Le moins change aussi le signe de 2 × 30. » Indice : « Calcule le membre de droite. »
- Après : « **Pour tous a et b, il existe des entiers u et v avec a ∧ b = au + bv.** » Fiche `bezout`.

**15. `bezout-un`, Q**
- Scène : `lignes` : « 2(3n + 2) − 3(2n + 1) = 1 ».
- Texte : « Cette égalité est vraie pour tout entier n. » « Développe pour t'en assurer. » « Que peux-tu conclure ? »
- ✓ « 3n + 2 et 2n + 1 sont premiers entre eux » : « Oui : un diviseur commun divise aussi 1. »
- ✗ « 3n + 2 et 2n + 1 sont des nombres premiers » (C8) : « Avec n = 2, on a 8 et 5. Le nombre 8 n'est pas premier. » Indice : « Teste n = 2. »
- ✗ « 3n + 2 et 2n + 1 sont des nombres consécutifs » : « Avec n = 2, on a 8 et 5. » Indice : « Teste n = 2. »
- Après : « **a ∧ b = 1 si et seulement s'il existe u et v avec au + bv = 1** : le théorème de Bézout. Attention : au + bv = 2 ne donne pas a ∧ b = 2. Par exemple, 2 × 5 − 2 × 4 = 2, et 5 ∧ 4 = 1. »

### Partie 5. Défaire une multiplication

**16. `inverse`, Q**
- Scène : `lignes` : « 5 × 7 − 2 × 17 = 1 ».
- Texte : « On lit cette égalité modulo 17. » « 17 devient 0. » « Par quel nombre multiplier 7 pour obtenir 1, modulo 17 ? »
- ✓ « 5 » : « Oui : 35 = 34 + 1. 5 est l'inverse de 7 modulo 17. »
- ✗ « −2 » (C9) : « C'est le nombre qui multiplie 17. Modulo 17, son terme disparaît. » Indice : « Quel terme reste, modulo 17 ? »
- ✗ « 3 » : « 7 × 3 = 21 ≡ 4 [17]. » Indice : « Quel terme reste, modulo 17 ? »
- Après : « Et modulo 19 : 10 × 2 = 20 ≡ 1. Tiens, le 2 du tour. »

**17. `existe`, Q**
- Scène : `grille` éteinte ; « modulo 21 ».
- Texte : « Tous les nombres n'ont pas d'inverse. » « Modulo 21, lequel en a un ? »
- ✓ « 10 » : « Oui : 10 ∧ 21 = 1. Bézout donne l'inverse, 19 : 190 = 189 + 1. »
- ✗ « 7 » (C8) : « 7 est premier, mais 7 divise 21. 7u et 21v sont multiples de 7 : leur somme ne vaut jamais 1. » Indice : « Cherche un diviseur commun avec 21. »
- ✗ « 14 » : « 7 divise 14 et 21. » Indice : « Cherche un diviseur commun avec 21. »
- Après : « **a a un inverse modulo n si et seulement si a ∧ n = 1.** »

**18. `resoudre`, D**
- Scène : `copie` : « 7x ≡ 4 [17] » ; « 5 × 7 ≡ 1 [17] ».
- Texte : « On cherche tous les entiers x. » « On ne divise pas : on multiplie par l'inverse. » « Quelle est la ligne suivante ? »
- ✓ « 5 × 7x ≡ 5 × 4 [17] » : « Oui : le 7 disparaît, x ≡ 20 ≡ 3 [17]. »
- ✗ « x ≡ 4/7 [17] » (C3) : « 4/7 n'est pas un entier : la congruence n'a plus de sens. » Indice : « Quel nombre défait la multiplication par 7 ? »
- ✗ « x ≡ 4 − 7 [17] » : « 7x est un produit, pas une somme. » Indice : « Quel nombre défait la multiplication par 7 ? »
- Après : « Réciproque : si x ≡ 3 [17], alors 7x ≡ 21 ≡ 4 [17]. S = {3 + 17k / k ∈ ℤ}. »

**19. `rappel`, Q, « Vérifie »**
- Scène : `lignes` : « 5 × 11 − 3 × 18 = 1 ».
- Texte : « Pause. Sans regarder en arrière. » « Résous 11x ≡ 2 [18]. »
- ✓ « x ≡ 10 [18] » : « Oui : l'inverse de 11 est 5, et 5 × 2 = 10. »
- ✗ « x ≡ 5 [18] » (C9) : « 5 est l'inverse de 11. Il reste à multiplier le 2. » Indice : « Multiplie les deux membres. »
- ✗ « x ≡ 12 [18] » (C9) : « Tu as multiplié par −3, qui va avec 18. » Indice : « Modulo 18, quel terme de l'égalité reste ? »

### Partie 6. Gauss

**20. `gauss-cas`, Q**
- Scène : `lignes`, vide.
- Texte : « 12 divise un produit. » « Dans quel cas peux-tu affirmer que 12 divise c, pour tout entier c ? »
- ✓ « 12 divise 35 × c » : « Oui : 35 n'apporte aucun facteur de 12. »
- ✗ « 12 divise 8 × c » (C10) : « Avec c = 3, le produit vaut 24. 12 ne divise pas 3. » Indice : « Cherche ce que 12 partage avec l'autre facteur. »
- ✗ « 12 divise 9 × c » (C10) : « Avec c = 4, le produit vaut 36. 12 ne divise pas 4. » Indice : « Cherche ce que 12 partage avec l'autre facteur. »
- Après : « **Si a divise bc et a ∧ b = 1, alors a divise c** : le théorème de Gauss. »

**21. `gauss-preuve`, D**
- Scène : `copie` : « On sait : a divise bc, et a ∧ b = 1. » « On veut : a divise c. » « Il existe u et v avec au + bv = 1. »
- Texte : « La preuve tient en un geste. » « On veut voir apparaître c. » « Quelle ligne écris-tu ? »
- ✓ « acu + bcv = c » : « Oui : a divise acu, et a divise bcv car il divise bc. Donc a divise c. »
- ✗ « acu + bcv = 1 » : « Tu as multiplié à gauche seulement. » Indice : « Multiplie les deux membres. »
- ✗ « acu + bv = c » : « Le second terme n'a pas été multiplié. » Indice : « Multiplie tous les termes par c. »
- Après : la copie entière : « Il existe… », « donc acu + bcv = c », « a divise les deux termes », « donc a divise c ».

**22. `preuve-19`, D** · retour à l'énigme
- Scène : `copie` : « m = 10q + r » ; « 10(q + 2r) = 10q + 20r ≡ 10q + r [19] » ; « donc 10(q + 2r) ≡ m [19] ».
- Texte : « On reprend le tour. m est le nombre, r son dernier chiffre. » « Supposons que 19 divise m. Alors 19 divise 10(q + 2r). » « Pourquoi 19 divise-t-il q + 2r ? »
- ✓ « Car 19 et 10 sont premiers entre eux » : « Oui, c'est Gauss. »
- ✗ « Car 19 est plus grand que 10 » (C10) : « 12 est plus grand que 8, et 12 divise 8 × 3 sans diviser 3. » Indice : « Quel théorème parle d'un produit ? »
- ✗ « Car 10 et q + 2r sont premiers entre eux » (C10) : « On n'en sait rien. Gauss demande autre chose. » Indice : « Quels sont les deux nombres de Gauss, ici ? »
- Après : « Réciproque : si 19 divise q + 2r, il divise 10(q + 2r), donc m. La règle marche pour tous les nombres. Le 2 est l'inverse de 10 modulo 19. Pour 23, il faudra un autre nombre. »

**23. `deux-diviseurs`, Q**
- Scène : `lignes`, vide.
- Texte : « a divise N, et b divise N. » « Dans quel cas peux-tu affirmer que ab divise N ? »
- ✓ « a = 9 et b = 10 » : « Oui : 9 ∧ 10 = 1. Un nombre divisible par 9 et par 10 l'est par 90. »
- ✗ « a = 6 et b = 10 » (C10) : « N = 30 convient, et 60 ne divise pas 30. » Indice : « Cherche un N plus petit que ab. »
- ✗ « a = 10 et b = 15 » (C10) : « N = 30 convient, et 150 ne divise pas 30. » Indice : « Cherche un N plus petit que ab. »
- Après : « Preuve : N = ak, b divise ak et a ∧ b = 1, donc b divise k. »

### Partie 7. L'équation ax + by = c

**24. `existence`, Q**
- Scène : `droite`, un pion en 0 ; « sauts de 84, sauts de 30 ».
- Texte : « On cherche des entiers x et y avec 84x + 30y = 8. » « Rappelle-toi le pion. » « Combien de couples trouves-tu ? »
- ✓ « Aucun » : « Oui : 6 divise 84x + 30y, et 6 ne divise pas 8. »
- ✗ « Un seul » : « S'il y en avait un, on en aurait d'autres : x + 5, y − 14. » Indice : « Quelles cases le pion atteint-il ? »
- ✗ « Une infinité » (C11) : « C'est vrai quand il y en a un. Ici, le pion n'atteint que des multiples de 6. » Indice : « Quelles cases le pion atteint-il ? »
- Après : « **ax + by = c a des solutions si et seulement si a ∧ b divise c.** »

**25. `particuliere`, Q**
- Scène : `lignes` : « 84 × (−1) + 30 × 3 = 6 ».
- Texte : « Maintenant : 84x + 30y = 12. » « Quel couple est une solution ? »
- ✓ « (−2 ; 6) » : « Oui : on a tout multiplié par 2, car 12 = 2 × 6. »
- ✗ « (−1 ; 3) » (C12) : « Ce couple donne 6. On veut 12. » Indice : « Par quoi multiplier 6 pour avoir 12 ? »
- ✗ « (−12 ; 36) » (C12) : « Tu as multiplié par 12 : on obtient 72. » Indice : « Par quoi multiplier 6 pour avoir 12 ? »

**26. `generale`, D**
- Scène : `copie` : « 84x + 30y = 12 équivaut à 14x + 5y = 2 » ; « 14 × (−2) + 5 × 6 = 2 » ; « on soustrait : 14(x + 2) = 5(6 − y) ».
- Texte : « On a divisé par 6. » « On soustrait la solution connue. » « Quelle est la ligne suivante ? »
- ✓ « 5 divise x + 2, car 5 ∧ 14 = 1 » : « Oui : 5 divise 14(x + 2), et Gauss conclut. »
- ✗ « 14 divise x + 2, car 5 ∧ 14 = 1 » (C12) : « 14 est du même côté que x + 2. C'est 5 qui est de l'autre. » Indice : « Quel nombre divise le membre de droite ? »
- ✗ « 14 = 6 − y et x + 2 = 5, par identification » (C10) : « 2 × 6 = 3 × 4, et pourtant 2 n'est pas 4. » Indice : « Deux produits égaux n'ont pas forcément les mêmes facteurs. »
- Après : « Il existe k ∈ ℤ avec x = −2 + 5k. »

**27. `parametre`, Q**
- Scène : `copie` : « 14(x + 2) = 5(6 − y) » ; « x + 2 = 5k ».
- Texte : « On remplace x + 2 par 5k. » « Que vaut y ? »
- ✓ « y = 6 − 14k » : « Oui : 14 × 5k = 5(6 − y), donc 6 − y = 14k. »
- ✗ « y = 6 + 14k » (C12) : « Vérifie : 14x + 5y ne reste pas égal à 2. Quand x augmente, y diminue. » Indice : « Simplifie par 5, puis isole y. »
- ✗ « y = 6 + 5k » (C12) : « 5 accompagne x. Avec y, c'est 14. » Indice : « Simplifie par 5, puis isole y. »

**28. `reciproque`, Q**
- Scène : `copie` : les lignes précédentes.
- Texte : « On a montré : si (x, y) est solution, alors x = −2 + 5k et y = 6 − 14k. » « Que manque-t-il pour conclure ? »
- ✓ « Vérifier que ces couples sont solutions » : « Oui : 14(−2 + 5k) + 5(6 − 14k) = 2. Les k se détruisent. »
- ✗ « Chercher une autre solution particulière » : « Une seule suffit : les autres sont déjà dans la formule. » Indice : « On a prouvé un sens. Et l'autre ? »
- ✗ « Trouver la bonne valeur de k » (C11) : « Toutes les valeurs de k conviennent. » Indice : « On a prouvé un sens. Et l'autre ? »
- Après : « S = {(−2 + 5k ; 6 − 14k) / k ∈ ℤ}. **Quatre temps : une solution, on soustrait, Gauss, réciproque.** »

### Partie 8. Au bac, exemple commenté (sans calculatrice)

Tag : « Sciences mathématiques, 2024 rattrapage, exercice 5 (3 points) ».

**29. `bac-geste`, Q** · question 1 (0,5)
- Scène : `copie`, mot pour mot : « En utilisant l'algorithme d'Euclide, déterminer l'entier $u \in \{1, 2, \ldots, 22\}$ tel que : $10u \equiv 1\ [23]$ »
- Texte : « Voici le nombre du tour, pour 23. » « Quel est le premier geste ? »
- ✓ « Écrire 23 = 10 × 2 + 3 » : « Oui : la première division de l'algorithme. »
- ✗ « Écrire 10 = 23 × 0 + 10 » : « C'est vrai, mais cela ne fait qu'échanger 10 et 23. » Indice : « Divise le plus grand par le plus petit. »
- ✗ « Essayer u = 1, puis u = 2 » : « On finirait par trouver. L'énoncé demande l'algorithme d'Euclide. » Indice : « Relis les premiers mots de la question. »

**30. `bac-u`, D** · question 1, fin
- Scène : `copie` : « 23 = 10 × 2 + 3 » ; « 10 = 3 × 3 + 1 ».
- Texte : « On remonte : 1 = 10 − 3 × 3, et 3 = 23 − 2 × 10. » « Quelle ligne écris-tu ? »
- ✓ « 1 = 7 × 10 − 3 × 23 » : « Oui : 70 − 69 = 1. Modulo 23, 10 × 7 ≡ 1 : u = 7. »
- ✗ « 1 = 3 × 23 − 7 × 10 » (C7) : « 69 − 70 = −1. » Indice : « Calcule le membre de droite. »
- ✗ « 1 = 10 × 10 − 3 × 23 » (C7) : « 100 − 69 = 31. On compte 1 + 6 fois le nombre 10. » Indice : « Calcule le membre de droite. »

**31. `bac-equivalence`, D** · questions 2 a) (0,5) et 2 b) (0,75)
- Scène : `copie`, énoncé mot pour mot : « Soient $m$ un entier naturel et $q$ et $r$, respectivement, le quotient et le reste de la division euclidienne de $m$ par $10$ » ; « Montrer que : $m \equiv 10(q + ur)\ [23]$ » ; « Montrer que : $23$ divise $m \iff 23$ divise $(q + ur)$ ». Copie : « 10(q + 7r) = 10q + 70r » ; « 70 = 3 × 23 + 1, donc 10(q + 7r) ≡ 10q + r = m [23] » ; « Si 23 divise m, il divise 10(q + 7r). Or 23 ∧ 10 = 1, donc 23 divise q + 7r (Gauss). »
- Texte : « Un sens est écrit. » « Quelle est la première ligne de l'autre sens ? »
- ✓ « On suppose que 23 divise q + 7r » : « Oui : alors 23 divise 10(q + 7r), donc m. »
- ✗ « On suppose que 23 divise 10q + r » : « 10q + r, c'est m : c'est le sens déjà fait. » Indice : « Pars de l'autre côté du signe ⟺. »
- ✗ « On suppose que 23 divise 10 » : « C'est faux. On part de l'autre côté du signe ⟺. » Indice : « Quel est le membre de droite de l'équivalence ? »

**32. `bac-systeme`, D** · question 3 a) (0,75)
- Scène : `copie`, mot pour mot : « On considère dans $\mathbb{N}$ le système $(S) : \begin{cases} x \equiv 1\ [23] \\ x \equiv 2\ [10] \end{cases}$ » ; « Montrer que si $x$ est une solution du système $(S)$ alors il existe $q \in \mathbb{N}$ tel que $x = 10q + 2$ et $23$ divise $(q+7)$ ». Copie : « x ≡ 2 [10] et x ∈ ℕ : x = 10q + 2, q ∈ ℕ » ; « 10q + 2 ≡ 1 [23], donc 10q ≡ −1 [23] ».
- Texte : « La dernière ligne contient 10q. » « On veut q. Quelle est la ligne suivante ? »
- ✓ « q ≡ −7 [23], en multipliant par 7 » : « Oui : 7 est l'inverse de 10. Donc 23 divise q + 7. »
- ✗ « q ≡ −11 [23], en retirant 10 » : « 10q est un produit. » Indice : « Quel nombre défait la multiplication par 10 ? »
- ✗ « q ≡ −1/10 [23], en divisant par 10 » (C3) : « Une congruence ne contient que des entiers. » Indice : « Quel nombre défait la multiplication par 10 ? »

**33. `bac-conclure`, Q** · question 3 b) (0,5)
- Scène : `copie`, mot pour mot : « Résoudre dans $\mathbb{N}$ le système $(S)$ ». Copie : « 23 divise q + 7, avec q ∈ ℕ ».
- Texte : « Relis bien l'ensemble : ℕ. » « Quelle est la plus petite valeur de q ? »
- ✓ « 16 » : « Oui : 16 + 7 = 23. »
- ✗ « −7 » : « q + 7 vaut 0, multiple de 23. Mais q doit être dans ℕ. » Indice : « q est un entier naturel. »
- ✗ « 23 » : « C'est q + 7 qui vaut 23. » Indice : « Écris q + 7 = 23. »
- Après : « q = 16 + 23t, donc x = 162 + 230t, avec t ∈ ℕ. Réciproque : 162 = 7 × 23 + 1, et 162 finit par 2. S = {162 + 230t / t ∈ ℕ}. »

### Partie 9. À toi

Tag : « Sciences mathématiques, 2021 normale, exercice 3, partie I (1 point) ».

**34. `seul-soustraire`, Q** · questions 1 (0,25) et 2 (0,75)
- Scène : `copie`, mot pour mot : « On considère dans $\mathbb{Z} \times \mathbb{Z}$ l'équation $(E)$ : $47x - 43y = 1$ » ; « Vérifier que le couple $(11,12)$ est une solution particulière de l'équation $(E)$ » ; « Résoudre dans $\mathbb{Z} \times \mathbb{Z}$ l'équation $(E)$ ».
- Texte : « Tu as vérifié la première question : 517 − 516 = 1. » « Quelle ligne ouvre la seconde ? »
- ✓ « 47x − 43y = 47 × 11 − 43 × 12 » : « Oui : les deux membres valent 1. On regroupe : 47(x − 11) = 43(y − 12). »
- ✗ « 47x − 43y = 47 × 12 − 43 × 11 » : « Ce membre vaut 564 − 473 = 91. » Indice : « Dans (11, 12), qui remplace x ? »
- ✗ « 47x = 47 × 11 et 43y = 43 × 12 » (C11) : « Tu ne trouverais que le couple déjà connu. » Indice : « Écris une seule égalité, les deux membres égaux à 1. »

**35. `seul-gauss`, Q**
- Scène : `copie` : « 47(x − 11) = 43(y − 12) » ; « 43 divise 47(x − 11) ».
- Texte : « On veut écrire : 43 divise x − 11. » « Quelle raison donnes-tu ? »
- ✓ « 43 et 47 sont premiers entre eux » : « Oui, et tu l'as déjà : 47 × 11 − 43 × 12 = 1. C'est Bézout. »
- ✗ « 43 est plus petit que 47 » (C10) : « La taille ne dit rien sur les diviseurs. » Indice : « Quelle est l'hypothèse de Gauss ? »
- ✗ « 43 et x − 11 sont premiers entre eux » (C10) : « Alors 43 ne pourrait pas diviser x − 11. » Indice : « Quels sont les deux nombres de Gauss, ici ? »

**36. `seul-solutions`, Q**
- Scène : `copie` : « x − 11 = 43k » ; « 47 × 43k = 43(y − 12) ».
- Texte : « Quels sont tous les couples solutions, avec k ∈ ℤ ? »
- ✓ « (11 + 43k ; 12 + 47k) » : « Oui : y − 12 = 47k. »
- ✗ « (11 + 47k ; 12 + 43k) » (C12) : « Les deux nombres sont échangés. Teste k = 1. » Indice : « Avec k = 1, calcule 47x − 43y. »
- ✗ « (11 + 47k ; 12 − 43k) » (C12) : « Les nombres sont échangés, et le signe ne va pas : l'équation a déjà un moins. » Indice : « Avec k = 1, calcule 47x − 43y. »
- Après : la réciproque : « 47(11 + 43k) − 43(12 + 47k) = 1. » « Ce couple (11, 12) servira encore : les parties II et III sont dans la leçon suivante. »

### Partie 10. Bilan

**37. `fin`**
- Trois lignes : « Diviser, c'est garder un reste. » · « Bézout donne l'inverse, et Gauss. » · « Une preuve : ce que je sais, le pas qui relie, ce que je conclus. »
- Une phrase d'honnêteté : « La numération est au programme ; nous ne l'avons trouvée telle quelle dans aucun des onze sujets d'arithmétique lus (2017 à 2025). »
- Un geste pour finir, sans question notée : « Pour 23, barre le dernier chiffre et ajoute-le sept fois : 1541 → 154 + 7 = 161 → 16 + 7 = 23. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.maths_arithmetique.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Un reste négatif, ou celui de l'opposé (`reste-non-normalise`) | `reste-negatif` | `savoir` | G1 |
| C2 | Réduire une partie du calcul seulement [DÉDUIT] | `operations` | | G1 |
| C3 | Diviser une congruence comme une égalité (`congruence-lineaire-mal-resolue`) | `simplifier` | `resoudre`, `bac-systeme` | G5 |
| C4 | Restes lus dans l'ordre de sortie, chiffre trop grand (`numeration-restes-ordre-inverse`, `numeration-contraintes-sur-les-chiffres`) | `base` | | G2 |
| C5 | Retenue à dix, ou oubliée (`numeration-retenue-a-dix`) | `base-calcul` | | G2 |
| C6 | Un critère de chiffres pris pour un autre (`critere-divisibilite-mal-applique`) | `base-critere` | | G3 |
| C7 | Euclide mal lu, signes perdus en remontant (`pgcd-plus-grand-oublie`) | `euclide`, `remonter` | `bac-u` | G4 |
| C8 | Premier et premiers entre eux confondus (`premier-vs-premiers-entre-eux`) | `bezout-un` | `existe` | G4, G5 |
| C9 | Le mauvais coefficient de Bézout pris pour inverse (`congruence-lineaire-mal-resolue`) | `inverse` | `rappel` | G5 |
| C10 | Gauss sans l'hypothèse (`gauss-condition-ignoree`) | `gauss-cas` | `preuve-19`, `deux-diviseurs`, `generale`, `seul-gauss` | G6 |
| C11 | Existence ou nombre de solutions mal jugés (`diophantienne-critere-existence`, `solution-unique-vs-infinie`) | `existence` | `reciproque`, `seul-soustraire` | G7 |
| C12 | Mauvaise échelle, coefficients échangés, signe (`solution-mise-a-echelle`, `solution-generale-mal-parametree`) | `particuliere`, `parametre` | `generale`, `seul-solutions` | G7 |

Les trois pièges de la bible B7 qui relèvent de cette leçon y sont (Gauss sans hypothèse, division d'une congruence, solution générale) ; celui de Fermat est dans la leçon 2.

**La rédaction d'une preuve** : première ligne (`bac-equivalence`, `seul-soustraire`) ; pas décisif (`proprietes`, `gauss-preuve`, `generale`) ; sa raison (`preuve-19`, `seul-gauss`) ; conclusion et réciproque (`reciproque`, `bac-conclure`).

## 6. Au bac

- **Commenté** : 2024 rattrapage, exercice 5, en entier (3 points : 0,5 ; 0,5 ; 0,75 ; 0,75 ; 0,5).
- **Mené par l'élève** : 2021 normale, exercice 3, partie I (1 point : 0,25 ; 0,75). C'est court ; les 3 points restants sont menés dans la leçon 2.
- **Dans « S'entraîner » après cette leçon** : 2019 normale, 1 a) (un inverse par Bézout). Les autres questions demandent la leçon 2.

## 7. Exercices générés (`exercices/arithmetique-bezout.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `reste` | 1 | sm 2.1.8, 2.1.7 | n de 5 à 13, a de −200 à 200 : le reste ; puis le reste d'un polynôme en a | reste négatif, reste de l'opposé, quotient (C1) ; un seul terme réduit (C2) |
| G2 `base` | 1 | sm 2.1.4, 2.1.5 | b de 3 à 8 : écrire, additionner, multiplier par un chiffre, comparer | ordre inverse, chiffre ≥ b (C4) ; retenue à dix ou oubliée (C5) |
| G3 `chiffres` | 2 | sm 2.1.6 | reste modulo b − 1 ou b + 1 ; trouver un chiffre manquant | somme simple contre somme alternée, dernier chiffre (C6) |
| G4 `euclide` | 1 | sm 2.1.3 | a de 60 à 400, b < a, 3 à 5 divisions : le PGCD, puis u et v | 0, premier reste, signes échangés (C7) |
| G5 `inverse` | 2 | sm 2.1.7 | n de 11 à 40, a ∧ n = 1 : l'inverse, puis ax ≡ b [n] | l'autre coefficient, l'inverse seul (C9), le quotient (C3) |
| G6 `gauss` | 2 | sm 2.1.8 | choisir la raison d'une déduction, ou le contre-exemple quand elle est fausse | taille, mauvaise paire, facteurs identifiés (C10) |
| G7 `equation` | 2 | sm 2.1.9 | ax + by = c : existence, solution, forme générale, réciproque | multiplié par c, échange, signe (C11, C12) |
| G8 `type-bac` | 3 | sm 2.1.6, 2.1.7 | forme de 2024 rattrapage : u avec 10u ≡ 1 [p], l'équivalence, le système x ≡ a [p], x ≡ r [10] | C7, C9, oubli de ℕ |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre SM (40 %, 40 %, 20 %).
**Conditions de tirage.** G1 : reste non nul, et reste de a différent de celui de −a. G2 : au moins une retenue ; l'écriture n'est pas un palindrome ; le résultat diffère de l'addition en base 10. G3 : les trois restes (somme, somme alternée, dernier chiffre) sont distincts. G4 : PGCD entre 2 et 15, |u| et |v| au plus 12. G5 : l'inverse n'est ni 1 ni n − 1 ; les trois réponses sont distinctes modulo n. G7 : a ∧ b divise c dans deux tirages sur trois ; a ≠ b ; les leurres sont recalculés et refusés s'ils sont solutions. G8 : p dans {7, 13, 17, 19, 29, 31}, jamais 23 ; inverses attendus 5, 4, 12, 2, 3, 28.

## 8. Contrôles, points non sourcés

**Refait à la main** : 43 = 8 × 5 + 3 ; 1387 = 19 × 73, 152 = 19 × 8 ; 1388 → 154 → 23 ; −17 = 5 × (−4) + 3 ; 38 = 35 + 3 ; 9 + 6 = 15 ; essais de `proprietes` : (2, 1, 3, 1) donne ac − bd = 5 contre 2, et (3, 1, 2, 0) donne 6 contre 8 ; $\overline{133}_{(5)}$ = 43, $\overline{24}_{(5)}$ = 14, $\overline{212}_{(5)}$ = 57, $\overline{132}_{(5)}$ = 42 ; $\overline{214}_{(5)}$ = 59 = 4 × 14 + 3 ; 84 ∧ 30 = 6 = 3 × 30 − 84 ; 2(3n + 2) − 3(2n + 1) = 1 ; 5 × 7 − 2 × 17 = 1 ; 10 × 19 = 190 = 9 × 21 + 1 ; 7 × 3 = 17 + 4 ; 5 × 11 − 3 × 18 = 1, 11 × 10 = 6 × 18 + 2 ; −168 + 180 = 12 ; −28 + 30 = 2 ; 7 × 10 − 3 × 23 = 1 ; 162 = 7 × 23 + 1 ; 47 × 11 − 43 × 12 = 1 ; 47 × 12 − 43 × 11 = 91 ; 1541 = 23 × 67.

**Histoire : aucune place dans le fil.** Rien de sourcé n'y ferait un pari utile (règle B8). Fiche `bezout` seulement : l'égalité pour les entiers est démontrée par Bachet de Méziriac dans la seconde édition (1624) de ses *Problèmes plaisants et délectables* ; Bézout, au XVIIIᵉ siècle, l'étend aux polynômes [S, [Wikipédia, Bachet](https://en.wikipedia.org/wiki/Claude_Gaspar_Bachet_de_M%C3%A9ziriac)]. Un article de 2024 conteste le nom et renvoie à Euclide ([Granville](https://arxiv.org/abs/2406.15642)) [S]. Le texte de 1624 n'a pas été ouvert.

**Points ouverts**
- La notation $\overline{abc}_{(b)}$ est celle de la leçon actuelle ; aucun sujet lu ne la fixe **[À VÉRIFIER]** dans un manuel marocain.
- Le sujet 2024 rattrapage vient du sas (`_incoming/maths-sm-2024-r.md`), vérifié le 23 août 2026, mais pas encore rangé dans `docs/sujets/maths/arithmetique.md`.
- C2 n'a pas d'identifiant dans `items.yaml`.
- L'interdiction de la calculatrice est reprise de `probabilites-sm` (page 1 des sujets SM) ; non relue ici.

**Dans `pilotes.ts`** : `{ cle: "arithmetique-bezout", matiere: "maths", chapitre: "arithmetique", titre: "Diviser, Bézout, Gauss", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `division-euclidienne`, `congruence`, `base`, `pgcd`, `premiers-entre-eux`, `bezout`, `inverse-modulo`, `gauss`, `reciproque`.
