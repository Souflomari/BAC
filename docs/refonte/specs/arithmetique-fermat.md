# Arithmétique 2 : nombres premiers et théorème de Fermat (`arithmetique-fermat`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 2 sur 2 de l'arithmétique, après
> [`arithmetique-bezout.md`](arithmetique-bezout.md), dont le §0 donne la raison de la coupe.
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Calculs faits à la main, à refaire par `arithmetique-fermat-outils.js` (§8).

**34 étapes**, « Vérifie » en 16ᵉ (47 %). Huit gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 4) | Étapes | Gabarits |
|---|---|---|
| `sm 2.1.1` « Utiliser la décomposition en produit de facteurs premiers dans la détermination du plus petit multiple commun et du plus grand diviseur commun de deux ou plusieurs entiers. » | `pgcd-ppcm` | G2 |
| `sm 2.1.2` « Utiliser la décomposition en produit de facteurs premiers dans la détermination des diviseurs d'un entier. » | `decomposer`, `compter` | G2 |
| `sm 2.1.7` « Utiliser la congruence modulo n, les propriétés des opérations dans ℤ/nℤ et la structure de (ℤ/nℤ, +, .) dans des situations d'arithmétique. » (en partie) | `savoir` à `periode`, `melange`, `reduire`, `systeme`, `fondre`, `bac-cube`, `bac-douze`, `seul-lineaire`, `seul-527`, `seul-fin` | G3, G5 |
| `sm 2.1.8` « Utiliser la divisibilité, la division euclidienne, les théorèmes de Gauss, de Bezout et de Fermat, le théorème fondamental et les propriétés des nombres premiers et des nombres premiers entre eux dans des situations d'arithmétique. » | `test`, `premier-produit` à `fermat`, `supposer`, `racine-un`, `aucune`, parties 7 et 8 | G1, G4, G6, G7, G8 |
| `sm 2.1.9` « Résoudre l'équation ax + by = c dans ℤ × ℤ » (enseignée à la leçon 1, réutilisée) | `seul-527` | |

### 1.2 Hors de cette leçon
- Déjà fait (leçon 1) : division, congruence, numération, Euclide, Bézout, inverse, Gauss, ax + by = c.
- **À enseigner ici, avant `fondre`** (retiré de la leçon 1, révisée le 25 décembre) : si a et b divisent N et a ∧ b = 1, alors ab divise N ; 6 et 10 divisent 30, 60 non.
- Hors du cadre, laissé dehors : l'indicatrice d'Euler, les résidus quadratiques comme théorie, le théorème de Wilson, le chiffrement RSA (une ligne dans la fiche `fermat`, « pour aller plus loin »).
- Pas enseigné ici, et pourtant demandé par des sujets : p divise $C_p^k$ (2023 normale, 3), une somme de puissances (2023 rattrapage), « le plus petit diviseur premier de n » (2022 normale). Voir §6.

### 1.3 Honnêteté sur le poids
Fermat sert dans **neuf sujets sur neuf** en session normale de 2017 à 2025 (2018 : source retypée). Un seul sujet lu s'en passe : 2024 rattrapage. PGCD, PPCM et diviseurs par décomposition : aucun sujet lu ne les demande seuls.

## 2. La chaîne des idées

1. **Les restes d'une division qui ne finit pas.** Il y en a un nombre fini : ils reviennent.
2. **Les atomes.** Un nombre est un produit de facteurs premiers, d'une seule façon : on y lit ses diviseurs.
3. **Le premier ne se partage pas.** S'il divise un produit, il divise un facteur.
4. **Multiplier mélange.** Modulo p, multiplier par a range 1, 2, …, p − 1 dans un autre ordre. D'où Fermat.
5. **S'en servir.** Réduire un exposant ; supposer une solution et trouver deux valeurs pour la même puissance.
6. **Deux modules.** x connu modulo p et modulo q, donc modulo pq.
7. **La copie.** 2020 normale commenté ; 2021 normale, parties II et III, menées par l'élève.

**L'énigme** : 1/7 = 0,142857 142857… se répète tous les 6 chiffres. Et 1/17 ? Pourquoi la longueur divise-t-elle toujours p − 1 ? Parce que les restes de la division sont les puissances de 10 modulo p.

## 3. La figure-clé : l'horloge des restes

| Scène | Copiée de | Sert à |
|---|---|---|
| `savoir` | `complexes-4-scenes-a.js` | `savoir` |
| `horloge` | `plan` (`complexes-4-scenes-b.js`) : cercle, points nommés, segments fléchés par groupes | `division`, `periode`, `melange`, `retour-periode`, `reduire`, `racine-un`, `aucune` |
| `lignes` | `table` (`suites-scenes-b.js`) : lignes révélées une à une | `division` (à côté de `horloge`), `test` à `premiers-entre-eux`, `rappel`, `cinq-essais` à `fondre` |
| `copie` | `bac` (`transformations-non-totales-scenes-d.js`) | `produit`, `supposer`, parties 7 et 8 |
| `end` | `complexes-4-scenes-c.js` | `fin` |

**`horloge`, un changement par étape** : 1) sept points sur un cercle, de 0 à 6 ; 2) une flèche de 1 à 3, premier reste ; 3) les cinq autres flèches, une par ligne de la division : 3 → 2 → 6 → 4 → 5 → 1 ; 4) le cercle à 17 points, vide ; 5) son tour en 16 flèches ; 6) retour à 7 points : six pions sur 1 à 6 ; 7) les six pions glissent ensemble, chacun vers son triple ; 8) modulo 6 avec × 2 : deux pions sur la même case ; 9) le tour de 13, deux fois six flèches ; 10) les carrés modulo 7 : quatre cases atteintes seulement.
**Jeux ajoutés** à la copie de `plan` : `mod` (n points placés à 2πk/n), `mul` (le multiplicateur), `k` (nombre de flèches faites), `pions` (0 à 1). Repère et axes cachés. Aucun type nouveau.
**Repli** : si les flèches par groupes ne suffisent pas, `lignes` seule porte les restes (une colonne « reste », une ligne par division).
**Garde (M9)** : `division` montre les six divisions, pas ce qui suit ; `periode` a un cercle sans flèche ; `melange` a six pions immobiles ; `aucune` n'encadre aucun carré.
**Mouvement réduit** : l'état final. **À 390 px** : à 17 points, seuls 0, 1 et 16 sont écrits.

## 4. Les 34 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation, l'élève choisit une ligne. ✓ la bonne ; C1 à C10 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `savoir` : « 2⁵ modulo 7 ».
- Texte : « On calcule avec les restes. » « Quel est le reste de 2⁵ dans la division par 7 ? »
- ✓ « 4 » : « Oui : 32 = 28 + 4. »
- ✗ « 3 » : « C'est 2 × 5 = 10 ≡ 3. Un exposant n'est pas un facteur. » Indice : « Écris les cinq facteurs. »
- ✗ « 1 » : « C'est 2³ = 8 ≡ 1. Il reste deux facteurs. » Indice : « 2⁵ = 2³ × 2². »

### Partie 1. Une division qui tourne en rond

**2. `division`, Q**
- Scène : `lignes` : « 10 = 7 × 1 + 3 », « 30 = 7 × 4 + 2 », « 20 = 7 × 2 + 6 », « 60 = 7 × 8 + 4 », « 40 = 7 × 5 + 5 », « 50 = 7 × 7 + 1 » ; `horloge` : les flèches suivent les restes.
- Texte : « On pose 1 ÷ 7. Les chiffres sortent : 1, 4, 2, 8, 5, 7. » « Le reste est revenu à 1, comme au départ. » « Que va-t-il se passer ? »
- ✓ « Les mêmes chiffres vont revenir » : « Oui : même reste, même suite. 1/7 = 0,142857 142857… »
- ✗ « La division va s'arrêter » : « Elle s'arrête quand le reste est 0. Ici, il vaut 1. » Indice : « Quelle division fais-tu après un reste 1 ? »
- ✗ « De nouveaux chiffres vont sortir » : « La division d'un reste 1 est déjà faite, tout en haut. » Indice : « Quelle division fais-tu après un reste 1 ? »

**3. `periode`, P**
- Scène : `horloge` : 17 points, aucune flèche.
- Texte : « On pose maintenant 1 ÷ 17. Elle ne s'arrête pas. » « Au bout de combien de chiffres, au plus, est-on sûr que cela recommence ? »
- « 10 » (C1) : « Il y a dix chiffres, mais un même chiffre peut venir de deux restes différents. Ce sont les restes qu'on compte. »
- « 16 » (`vrai`) : « Oui : les restes possibles sont 1, 2, …, 16. Au dix-septième, l'un est déjà venu. »
- « Aucune limite » : « Les restes sont tous plus petits que 17 : il n'y en a pas une infinité. »
- Après : le tour en 16 flèches. « Longueurs trouvées : 6 pour 7, 6 pour 13, 2 pour 11, 3 pour 37, 16 pour 17. **Chaque fois, un diviseur de p − 1.** Pourquoi ? »

### Partie 2. Les nombres premiers

**4. `test`, Q**
- Scène : `lignes` : « 323 : ni 2, ni 3, ni 5, ni 7, ni 11, ni 13 ».
- Texte : « On cherche si 323 est premier. » « On a essayé tous les nombres premiers jusqu'à 13. Aucun ne le divise. » « Que fais-tu ? »
- ✓ « J'essaie encore 17 » : « Oui : 17² = 289 est plus petit que 323. Et 323 = 17 × 19. »
- ✗ « Je conclus : il est premier » (C2) : « 323 = 17 × 19. On s'est arrêté trop tôt. » Indice : « Calcule 17². »
- ✗ « J'essaie jusqu'à 322 » (C2) : « C'est juste, mais trop long. Si 323 = ab, le plus petit des deux ne dépasse pas √323. » Indice : « Calcule 17², puis 19². »
- Après : « On essaie les nombres premiers p tant que p² ≤ n. »

**5. `decomposer`, Q**
- Scène : `lignes` : « 504 = 2³ × 3² × 7 ».
- Texte : « Tout entier plus grand que 1 est un produit de nombres premiers, d'une seule façon. » « Sans division : lequel divise 504 ? »
- ✓ « 36 » : « Oui : 36 = 2² × 3², pris dans la réserve. »
- ✗ « 48 » : « 48 = 2⁴ × 3. Il faut quatre 2, et 504 n'en a que trois. » Indice : « Décompose 48. »
- ✗ « 54 » : « 54 = 2 × 3³. Il faut trois 3, et 504 n'en a que deux. » Indice : « Décompose 54. »

**6. `compter`, Q**
- Scène : `lignes` : « 504 = 2³ × 3² × 7 » ; « un diviseur : 2ᵃ × 3ᵇ × 7ᶜ ».
- Texte : « Pour former un diviseur positif, on choisit les trois exposants. » « Combien 504 a-t-il de diviseurs positifs ? »
- ✓ « 24 » : « Oui : 4 choix pour a, 3 pour b, 2 pour c. »
- ✗ « 6 » (C3) : « Tu as fait 3 × 2 × 1. L'exposant 0 compte aussi. » Indice : « Quelles valeurs peut prendre a ? »
- ✗ « 9 » (C3) : « Tu as ajouté 4 + 3 + 2. Les choix se suivent : on multiplie. » Indice : « Pour chaque a, combien de b ? »

**7. `pgcd-ppcm`, Q**
- Scène : `lignes` : « 504 = 2³ × 3² × 7 » ; « 540 = 2² × 3³ × 5 ».
- Texte : « On veut le plus grand diviseur commun. » « Il doit tenir dans les deux réserves. » « Lequel est-ce ? »
- ✓ « 2² × 3² » : « Oui : pour chaque facteur commun, le plus petit exposant. C'est 36. »
- ✗ « 2³ × 3³ » (C4) : « 2³ ne divise pas 540. » Indice : « Combien de 2 dans chacun ? »
- ✗ « 2³ × 3³ × 5 × 7 » (C4) : « C'est le plus petit multiple commun, 7560. » Indice : « Un diviseur commun est plus petit que 504. »
- Après : « PPCM : tous les facteurs, avec le plus grand exposant. Contrôle : 36 × 7560 = 504 × 540. »

**8. `premier-produit`, Q**
- Scène : `lignes` : « p est premier, et p divise x² ».
- Texte : « Un nombre premier ne se partage pas entre deux facteurs. » « Que peux-tu affirmer ? »
- ✓ « p divise x » : « Oui : si p divise ab, il divise a ou b. Ici, a = b = x. »
- ✗ « p² divise x » : « Avec p = 3 et x = 6 : 3 divise 36, et 9 ne divise pas 6. » Indice : « Teste p = 3 et x = 6. »
- ✗ « p est égal à x » (C5) : « Avec p = 3 et x = 6 : 3 divise 36, et 3 n'est pas 6. » Indice : « Teste p = 3 et x = 6. »
- Après : « La raison est Gauss. De même, **si p ne divise pas x, il ne divise aucune puissance de x**. Avec 6, c'est faux : 6 divise 4 × 9. »

**9. `premiers-entre-eux`, Q**
- Scène : `lignes`, vide.
- Texte : « 13 est premier. » « Quels sont les entiers x qui ne sont pas premiers avec 13 ? »
- ✓ « Les multiples de 13 » : « Oui : un diviseur commun ne peut être que 1 ou 13. »
- ✗ « Les nombres non premiers » (C6) : « 4 n'est pas premier, et pourtant 4 ∧ 13 = 1. » Indice : « Teste x = 4. »
- ✗ « Les diviseurs de 13 » : « 1 divise 13, et 1 ∧ 13 = 1. » Indice : « Teste x = 26. »
- Après : « Pour p premier : **p ∧ x = 1 veut dire que p ne divise pas x.** »

### Partie 3. Multiplier mélange

**10. `melange`, P**
- Scène : `horloge` : 7 points, un pion sur chacun des nombres 1 à 6.
- Texte : « Chaque pion part sur le triple de son nombre, modulo 7. » « Où sont les six pions, à l'arrivée ? »
- « Sur les six mêmes cases, mélangés » (`vrai`) : « Oui : 3, 6, 2, 5, 1, 4. »
- « Sur les cases 3 et 6 seulement » : « 3 × 3 = 9 ≡ 2 : modulo 7, un triple n'est pas toujours 3 ou 6. »
- « Sur six cases, certaines en double » (C7) : « Il faudrait 3a ≡ 3b. Comme 3 a un inverse modulo 7, on aurait a ≡ b. »
- Après : « Modulo 6, avec le double : 2, 4, 0, 2, 4. Deux pions se rejoignent, car 2 divise 6. »

**11. `produit`, D**
- Scène : `copie` : « (3×1)(3×2)(3×3)(3×4)(3×5)(3×6) ≡ 1×2×3×4×5×6 [7] » ; « 3⁶ × 6! ≡ 6! [7] ».
- Texte : « Les six mêmes nombres : le même produit. » « On range les 3 à gauche. » « Quelle est la ligne suivante ? »
- ✓ « 3⁶ ≡ 1 [7], car 7 ne divise pas 6! » : « Oui : 6! a donc un inverse modulo 7. Contrôle : 729 = 7 × 104 + 1. »
- ✗ « 3⁶ ≡ 0 [7], en soustrayant 6! » : « 3⁶ × 6! est un produit : soustraire ne détache pas 6!. » Indice : « Par quoi multiplier pour effacer 6! ? »
- ✗ « 3⁶ ≡ 6! [7], en divisant par 6! » : « À droite, 6! divisé par 6! donne 1. » Indice : « Que reste-t-il à droite ? »

**12. `fermat`, Q**
- Scène : `lignes`, vide.
- Texte : « **p premier, p ne divise pas a : a^{p−1} ≡ 1 [p].** C'est le théorème de Fermat. » « Laquelle de ces lignes te donne-t-il ? »
- ✓ « 5¹² ≡ 1 [13] » : « Oui : 13 est premier, il ne divise pas 5, et 12 = 13 − 1. »
- ✗ « 26¹² ≡ 1 [13] » (C8) : « 13 divise 26 : la puissance est congrue à 0. » Indice : « Vérifie les deux conditions. »
- ✗ « 5⁸ ≡ 1 [9] » (C8) : « 9 n'est pas premier. En fait, 5⁸ ≡ 7 [9]. » Indice : « Vérifie les deux conditions. »
- Après : « Une forme sans seconde condition : p premier donne a^p ≡ a [p] pour tout a. »

**13. `retour-periode`, Q** · retour à l'énigme
- Scène : `horloge` : 13 points ; un tour de 6 flèches : 1, 10, 9, 12, 3, 4, 1.
- Texte : « Dans 1 ÷ p, chaque reste est 10 fois le précédent, modulo p. » « Après k chiffres, le reste est donc 10^k. » « Pour 1 ÷ 13, quel est le reste après 12 chiffres ? »
- ✓ « 1 » : « Oui : Fermat donne 10¹² ≡ 1 [13]. »
- ✗ « 12 » : « 12 est le nombre de chiffres, l'exposant. » Indice : « Applique Fermat à 10¹². »
- ✗ « 4 » : « C'est le reste après 5 ou 11 chiffres. » Indice : « Applique Fermat à 10¹². »
- Après : « Après p − 1 chiffres, on est revenu au départ. La période fait donc un nombre entier de tours en p − 1 pas : **elle divise p − 1**. » (pour p différent de 2 et de 5, où la division s'arrête ; à dire en une ligne)

### Partie 4. S'en servir

**14. `reduire`, Q**
- Scène : `lignes` : « 2¹² ≡ 1 [13] ».
- Texte : « On veut le reste de 2¹⁰⁰ dans la division par 13. » « 100 = 12 × 8 + 4. » « Que trouves-tu ? »
- ✓ « 3 » : « Oui : (2¹²)⁸ × 2⁴ ≡ 16 ≡ 3 [13]. »
- ✗ « 1 » (C9) : « Tu as oublié les 4 facteurs qui restent. » Indice : « 2¹⁰⁰ = (2¹²)⁸ × ? »
- ✗ « 5 » (C9) : « Tu as réduit 100 modulo 13 : 2⁹ ≡ 5. L'exposant se réduit modulo 12. » Indice : « Quelle puissance de 2 donne 1 ? »

**15. `supposer`, D**
- Scène : `copie` : « (x, y) est une solution entière de 5x² − 11y = 3 » ; « Montrer que 11 ne divise pas x ».
- Texte : « Montrer que 11 ne divise pas x : on ne sait pas le voir directement. » « Quelle est la première ligne ? »
- ✓ « On suppose que 11 divise x » : « Oui : alors 11 divise 5x² − 11y, donc 11 divise 3. C'est faux. »
- ✗ « On suppose que x est premier » (C6) : « Rien ne le dit, et cela ne sert pas. » Indice : « Quel serait le contraire de la conclusion ? »
- ✗ « On écrit x¹⁰ ≡ 1 [11] » (C8) : « Fermat demande que 11 ne divise pas x : c'est ce qu'on cherche. » Indice : « Quel serait le contraire de la conclusion ? »
- Après : « **Supposer le contraire, trouver une impossibilité, conclure.** Presque tous les sujets commencent ainsi. »

**16. `rappel`, Q, « Vérifie »**
- Scène : `lignes`, vide.
- Texte : « Pause. Sans regarder en arrière. » « Quel est le reste de 3³⁴ dans la division par 11 ? »
- ✓ « 4 » : « Oui : 34 = 10 × 3 + 4, et 3⁴ = 81 = 77 + 4. »
- ✗ « 1 » (C9) : « Il reste 4 facteurs après les trois tours. » Indice : « Divise 34 par 10. »
- ✗ « 3 » (C9) : « Tu as divisé 34 par 11. L'exposant se réduit modulo 10. » Indice : « Quelle puissance de 3 donne 1 ? »

**17. `racine-un`, D**
- Scène : `copie` : « y² ≡ 1 [7] » ; « 7 divise y² − 1 = (y − 1)(y + 1) ».
- Texte : « On cherche tous les y. » « 7 est premier. » « Quelle est la ligne suivante ? »
- ✓ « 7 divise y − 1 ou 7 divise y + 1 » : « Oui : donc y ≡ 1 ou y ≡ −1 [7]. »
- ✗ « 7 divise y − 1 et 7 divise y + 1 » (C5) : « Alors 7 diviserait aussi leur différence, 2. » Indice : « Teste y = 6. »
- ✗ « 7 divise y − 1, car y² ≡ 1 » : « Tu perds une solution : y = 6 donne 36 ≡ 1. » Indice : « Teste y = 6. »
- Après : « Avec y = a^{(p−1)/2}, Fermat donne y² ≡ 1 [p], donc **a^{(p−1)/2} ≡ 1 ou −1 [p]**. Modulo 8, c'est faux : 3² ≡ 1. »

**18. `aucune`, D**
- Scène : `copie` : « On suppose que x² ≡ 3 [7]. » « 7 ne divise pas x, donc x⁶ ≡ 1 [7] (Fermat). »
- Texte : « On calcule la même puissance d'une autre façon. » « Quelle ligne écris-tu ? »
- ✓ « x⁶ ≡ 3³ ≡ 6 [7] » : « Oui : x⁶ = (x²)³. Or 1 et 6 ne sont pas congrus modulo 7. »
- ✗ « x⁶ ≡ 3⁶ ≡ 1 [7] » : « x⁶ = (x²)³ : l'exposant de 3 est 3. » Indice : « Combien de fois x² dans x⁶ ? »
- ✗ « x⁶ ≡ 3 × 3 ≡ 2 [7] » : « C'est x⁴. » Indice : « Combien de fois x² dans x⁶ ? »
- Après : « **Une puissance, deux valeurs : aucune solution.** » L'horloge montre les carrés : 0, 1, 2, 4.

### Partie 5. Fermat se trompe

**19. `cinq-essais`, P**
- Scène : `lignes` : « 3 · 5 · 17 · 257 · 65 537 », tous premiers ; puis « 4 294 967 297 ? ».
- Texte : « En 1640, Fermat regarde les nombres 2^{(2^n)} + 1. » « Les cinq premiers sont premiers. » « Que disent ces cinq essais sur le sixième ? »
- « Il est premier, lui aussi » (C10) : « C'est ce que Fermat croyait. Regarde la suite. »
- « Il est composé, cette fois » : « Il l'est. Mais les cinq essais ne le disent pas non plus. »
- « Rien : il faut une preuve » (`vrai`) : « Oui : cinq cas ne disent rien du sixième. »
- Après : « En 1732, Euler trouve un diviseur : 641. »

**20. `euler-641`, D**
- Scène : `copie` : « 641 = 5 × 2⁷ + 1 = 5⁴ + 2⁴ » ; « 5 × 2⁷ ≡ −1 [641] » ; « à la puissance 4 : 5⁴ × 2²⁸ ≡ 1 [641] » ; « 5⁴ ≡ −2⁴ [641] ».
- Texte : « Une preuve d'aujourd'hui, sans poser la division. » « On remplace 5⁴ par −2⁴. » « Quelle ligne obtiens-tu ? »
- ✓ « −2³² ≡ 1 [641] » : « Oui : 4 + 28 = 32. Donc 641 divise 2³² + 1. »
- ✗ « −2¹¹² ≡ 1 [641] » : « 2⁴ × 2²⁸ : les exposants s'ajoutent. » Indice : « Combien de facteurs 2 en tout ? »
- ✗ « 2³² ≡ 1 [641] » : « Le signe moins de −2⁴ a disparu. » Indice : « Relis la dernière ligne. »

### Partie 6. Deux modules à la fois

**21. `systeme`, D**
- Scène : `copie` : « x ≡ 2 [5] et x ≡ 3 [7] » ; « x = 5k + 2 ».
- Texte : « On porte la première condition dans la seconde. » « Quelle est la ligne suivante ? »
- ✓ « 5k ≡ 1 [7] » : « Oui : 5k + 2 ≡ 3. L'inverse de 5 est 3, donc k ≡ 3 et x = 17 convient. »
- ✗ « 5k ≡ 3 [7] » : « Tu as oublié le 2. » Indice : « Remplace x par 5k + 2. »
- ✗ « 5k ≡ 5 [7] » : « Le 2 change de signe en changeant de côté. » Indice : « Retire 2 des deux côtés. »

**22. `fondre`, Q**
- Scène : `lignes` : « x ≡ 17 [5] et x ≡ 17 [7] ».
- Texte : « Soit x une solution. » « x − 17 est divisible par 5 et par 7. » « Par quel plus grand nombre es-tu sûr qu'il est divisible ? »
- ✓ « 35 » : « Oui : 5 ∧ 7 = 1, donc 5 × 7 divise x − 17. Et x ≡ 17 [35]. »
- ✗ « 12 » : « Les diviseurs se multiplient, ils ne s'ajoutent pas. Avec x = 52, x − 17 = 35. » Indice : « Teste x = 52. »
- ✗ « 7 » : « C'est vrai, mais on peut faire mieux avec 5. » Indice : « Gauss, avec deux diviseurs premiers entre eux. »
- Après : « S = {17 + 35k / k ∈ ℤ}. »

### Partie 7. Au bac, exemple commenté (sans calculatrice)

Tag : « Sciences mathématiques, 2020 normale, exercice 1 (3,5 points) ». Énoncé mot pour mot : « On considère dans $\mathbb{Z}\times\mathbb{Z}$ l'équation $(D) : 7x^3 - 13y = 5$. » « Soit $(x,y) \in \mathbb{Z}\times\mathbb{Z}$ une solution de l'équation $(D)$. »

**23. `bac-geste`, Q** · question 1 a) (0,5)
- Scène : `copie` : l'énoncé ; « Montrer que $x$ et $13$ sont premiers entre eux. »
- Texte : « Quel est le premier geste ? »
- ✓ « Supposer que 13 divise x » : « Oui : 13 est premier, c'est le contraire de la conclusion. Alors 13 divise 7x³ − 13y = 5, ce qui est faux. »
- ✗ « Supposer que x est premier » (C6) : « x et 13 premiers entre eux ne parle pas de x premier. » Indice : « Quel est le contraire de « x ∧ 13 = 1 » ? »
- ✗ « Supposer que 13 divise y » : « Cela ne contredit rien. » Indice : « Quel est le contraire de « x ∧ 13 = 1 » ? »

**24. `bac-fermat`, Q** · question 1 b) (0,5)
- Scène : `copie` : « En déduire que : $x^{12} \equiv 1\ [13]$ ».
- Texte : « Quelle phrase écris-tu avant cette ligne ? »
- ✓ « 13 est premier et ne divise pas x » : « Oui : les deux conditions de Fermat, écrites. »
- ✗ « 13 et 12 sont premiers entre eux » (C8) : « C'est vrai, mais Fermat ne le demande pas. » Indice : « Récite les deux conditions. »
- ✗ « x est premier et ne divise pas 13 » (C8) : « Les rôles sont échangés. » Indice : « Qui est p, et qui est a ? »

**25. `bac-cube`, D** · question 1 c) (1)
- Scène : `copie` : « Montrer que : $x^{3} \equiv 10\ [13]$ » ; « 7x³ − 13y = 5, donc 7x³ ≡ 5 [13] ».
- Texte : « Modulo 13, le terme 13y a disparu. » « Quelle ligne isole x³ ? »
- ✓ « 2 × 7x³ ≡ 2 × 5 [13] » : « Oui : 14 ≡ 1, donc x³ ≡ 10 [13]. »
- ✗ « 7 × 7x³ ≡ 7 × 5 [13] » : « 49 ≡ 10 : le facteur est toujours là. » Indice : « Cherche l'inverse de 7 modulo 13. »
- ✗ « x³ ≡ 5 − 7 [13] » : « 7x³ est un produit. » Indice : « Cherche l'inverse de 7 modulo 13. »

**26. `bac-douze`, Q** · question 1 d) (0,5)
- Scène : `copie` : « En déduire que : $x^{12} \equiv 3\ [13]$ ».
- Texte : « Tu as x³ ≡ 10. Tu veux x¹². » « Que fais-tu aux deux membres ? »
- ✓ « Je les élève à la puissance 4 » : « Oui : 10 ≡ −3, et (−3)⁴ = 81 = 78 + 3. »
- ✗ « Je les élève à la puissance 9 » : « (x³)⁹ = x²⁷ : les exposants se multiplient. » Indice : « (x³)^k = x^{3k}. »
- ✗ « Je les multiplie par 4 » : « On aurait 4x³, pas x¹². » Indice : « (x³)^k = x^{3k}. »

**27. `bac-conclure`, Q** · question 2 (1)
- Scène : `copie` : « Déduire des questions précédentes que l'équation $(D)$ n'admet pas de solution dans $\mathbb{Z}\times\mathbb{Z}$. » ; « x¹² ≡ 1 [13] » ; « x¹² ≡ 3 [13] ».
- Texte : « Quelle ligne termine la copie ? »
- ✓ « 1 ≡ 3 [13] est faux : il n'y a pas de solution » : « Oui : on avait supposé qu'il en existait une. »
- ✗ « x¹² a deux valeurs : il y a deux solutions » : « Un nombre n'a qu'un reste. C'est une contradiction. » Indice : « Le même nombre peut-il avoir deux restes ? »
- ✗ « x¹² ≡ 3 [13] : la solution est x ≡ 3 [13] » : « On a montré l'inverse : x n'existe pas. » Indice : « Le même nombre peut-il avoir deux restes ? »

### Partie 8. À toi

Tag : « Sciences mathématiques, 2021 normale, exercice 3, parties II et III (3 points) ».

**28. `seul-premiers`, Q** · II, question 1 a) (0,5)
- Scène : `copie`, mot pour mot : « On considère dans $\mathbb{Z}$ l'équation $(F)$ : $x^{41} \equiv 4\ [43]$ » ; « Montrer que $x$ et $43$ sont premiers entre eux, en déduire que : $x^{42} \equiv 1\ [43]$ ».
- Texte : « Tu as supposé que 43 divise x. » « Où est la contradiction ? »
- ✓ « 43 diviserait 4 » : « Oui : x⁴¹ ≡ 0, donc 0 ≡ 4 [43]. »
- ✗ « 43 diviserait 41 » : « 41 est l'exposant. » Indice : « Que devient x⁴¹ modulo 43 ? »
- ✗ « 43 serait composé » : « Le fait que 43 divise x ne change rien à 43. » Indice : « Que devient x⁴¹ modulo 43 ? »
- Après : « 43 est premier et ne divise pas x, donc x⁴² ≡ 1 [43]. »

**29. `seul-lineaire`, D** · II, question 1 b) (0,5)
- Scène : `copie` : « Montrer que : $4x \equiv 1\ [43]$, en déduire que : $x \equiv 11\ [43]$ ».
- Texte : « Tu as x⁴¹ ≡ 4 et x⁴² ≡ 1. » « Quelle ligne les relie ? »
- ✓ « x⁴² = x × x⁴¹ ≡ 4x [43] » : « Oui : donc 4x ≡ 1. Comme 4 × 11 = 44 ≡ 1, x ≡ 11 [43]. »
- ✗ « x⁴² = x + x⁴¹ ≡ x + 4 [43] » : « Un facteur de plus se multiplie. » Indice : « Combien de facteurs x dans x⁴² ? »
- ✗ « x⁴² = 42 × x ≡ 4x [43] » : « 42 est l'exposant, pas un facteur. » Indice : « Combien de facteurs x dans x⁴² ? »

**30. `seul-ensemble`, Q** · II, question 2 (0,5)
- Scène : `copie` : « Donner l'ensemble des solutions dans $\mathbb{Z}$ de l'équation $(F)$ ».
- Texte : « Si x est solution, alors x ≡ 11 [43]. » « Que vérifies-tu avant de conclure ? »
- ✓ « 11⁴¹ ≡ 4 [43] » : « Oui : 11 × 11⁴¹ = 11⁴² ≡ 1 ≡ 11 × 4, et 11 a un inverse. S = {11 + 43k / k ∈ ℤ}. »
- ✗ « 11⁴² ≡ 4 [43] » : « Relis l'exposant de (F). Avec 42, Fermat donne 1. » Indice : « Remplace x par 11 dans (F). »
- ✗ « 11 est premier » (C6) : « Cela ne dit pas que 11 est solution. » Indice : « Remplace x par 11 dans (F). »

**31. `seul-47`, Q** · III, question 1 a) (0,5)
- Scène : `copie`, mot pour mot : « On considère dans $\mathbb{Z}$ le système à deux équations suivant $(S)$ : $\begin{cases} x^{41} \equiv 4\ [43] \\ x^{47} \equiv 10\ [47] \end{cases}$ » ; « Montrer que $x$ est solution du système $(S')$ : $\begin{cases} x \equiv 11\ [43] \\ x \equiv 10\ [47] \end{cases}$ ».
- Texte : « La première ligne est faite. » « Pour la seconde, que dit Fermat pour tout entier x ? »
- ✓ « x⁴⁷ ≡ x [47] » : « Oui : 47 est premier. Donc x ≡ x⁴⁷ ≡ 10 [47]. »
- ✗ « x⁴⁷ ≡ 1 [47] » (C8) : « C'est x⁴⁶ qui donne 1, si 47 ne divise pas x. » Indice : « Quel exposant donne 1 ? »
- ✗ « x⁴⁷ ≡ 0 [47] » : « 47 est l'exposant, pas un facteur. » Indice : « Quel exposant donne 1 ? »

**32. `seul-527`, D** · III, question 1 b) (0,5)
- Scène : `copie` : « En déduire que : $x \equiv 527\ [2021]$ *(On pourra utiliser la partie I)* » ; rappel : « partie I : 47 × 11 − 43 × 12 = 1 » ; « x = 11 + 43a = 10 + 47b ».
- Texte : « Quelle équation relie a et b ? »
- ✓ « 47b − 43a = 1 » : « Oui : l'équation de la partie I. b = 11 + 43k, donc x = 10 + 517 + 2021k. »
- ✗ « 43a − 47b = 1 » : « 43a − 47b = 10 − 11 = −1. » Indice : « Mets 10 d'un côté et 43a de l'autre. »
- ✗ « 47a − 43b = 1 » : « Les lettres sont échangées : a va avec 43. » Indice : « Mets 10 d'un côté et 43a de l'autre. »
- Après : « x = 527 + 2021k, et 2021 = 43 × 47. »

**33. `seul-fin`, Q** · III, question 2 (0,5)
- Scène : `copie` : « Donner l'ensemble des solutions dans $\mathbb{Z}$ du système $(S)$ ».
- Texte : « Il reste la réciproque. » « Soit x = 527 + 2021k. Que vérifies-tu ? »
- ✓ « x ≡ 11 [43] et x ≡ 10 [47] » : « Oui : 527 = 43 × 12 + 11 = 47 × 11 + 10. Donc x⁴¹ ≡ 11⁴¹ ≡ 4 [43], et x⁴⁷ ≡ x ≡ 10 [47]. »
- ✗ « x ≡ 10 [43] et x ≡ 11 [47] » : « Les restes sont échangés. » Indice : « Divise 527 par 43. »
- ✗ « x ≡ 11 [43] et x ≡ 11 [47] » : « 527 = 47 × 11 + 10. » Indice : « Divise 527 par 47. »
- Après : « S = {527 + 2021k / k ∈ ℤ}. »

### Partie 9. Bilan

**34. `fin`**
- Trois lignes : « Un premier divise un produit : il divise un facteur. » · « Fermat : deux conditions à écrire, un exposant à réduire modulo p − 1. » · « Pas de solution ? Supposer, deux valeurs, contradiction. »
- Un regard : « 2017 est premier. La division 1 ÷ 2017 est revenue au départ après 2016 chiffres. Tu le sais sans la poser. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.maths_arithmetique.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Compter les chiffres au lieu des restes [DÉDUIT] | `periode` | | G3 |
| C2 | Test de primalité arrêté trop tôt, ou trop tard (`primalite-test-incomplet`) | `test` | | G1 |
| C3 | Exposant 0 oublié, choix additionnés [DÉDUIT] | `compter` | | G2 |
| C4 | PGCD pris pour PPCM (`pgcd-vs-ppcm`) | `pgcd-ppcm` | | G2 |
| C5 | Un premier qui divise un produit : les deux, ou égal (`prime-divise-produit`) | `premier-produit` | `racine-un` | G7 |
| C6 | Premier et premiers entre eux confondus (`premier-vs-premiers-entre-eux`) | `premiers-entre-eux` | `supposer`, `bac-geste`, `seul-ensemble` | G4 |
| C7 | Croire que multiplier fait des doublons [DÉDUIT] | `melange` | | G4 |
| C8 | Fermat sans ses conditions, ou mauvais exposant (`fermat-condition-ou-exposant`) | `fermat` | `supposer`, `bac-fermat`, `seul-47` | G4, G8 |
| C9 | Exposant mal réduit (`congruence-puissance-mal-reduite`) | `reduire` | `rappel` | G3 |
| C10 | Quelques essais valent une preuve [DÉDUIT ; id voisin : `mc.math.structures_algebriques.generalisation-hative`] | `cinq-essais` | | G1 |

**La rédaction d'une preuve** : première ligne (`supposer`, `bac-geste`) ; condition écrite avant le théorème (`bac-fermat`) ; pas décisif (`produit`, `aucune`, `bac-cube`, `seul-lineaire`) ; contradiction (`seul-premiers`, `bac-conclure`) ; réciproque (`seul-ensemble`, `seul-fin`).

## 6. Au bac

- **Commenté** : 2020 normale, exercice 1, en entier (3,5 points : 0,5 ; 0,5 ; 1 ; 0,5 ; 1). Cette année-là, l'exercice était au choix avec les structures.
- **Mené par l'élève** : 2021 normale, exercice 3, parties II et III (3 points, six fois 0,5).
- **À portée après la leçon** (banque) : 2017 normale, 1 ; 2019 normale ; 2024 normale ; 2025 normale, 1 à 3 ; 2023 normale, 1 et 2 ; 2023 rattrapage, en partie.
- **Un pas que la leçon ne montre pas** : 2017 normale, 2 (énumérer les couples selon p) ; 2022 normale, 2 et 3 (le plus petit diviseur premier p de n est premier avec p − 1, puis un exposant rendu positif) ; 2023 normale, 3 à 5 (p divise $C_p^k$, Moivre) ; 2023 rattrapage, 1 (la somme 1 + p + … + p^{p−1}) ; 2025 normale, 4 (forme canonique modulo 11).

## 7. Exercices générés (`exercices/arithmetique-fermat.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `premier` | 1 | sm 2.1.8 | n de 150 à 500 : premier ou non, et le dernier diviseur à essayer | arrêt trop tôt, « impair donc premier » (C2, C10) |
| G2 `facteurs` | 1 | sm 2.1.1, 2.1.2 | un ou deux nombres décomposés : un diviseur, leur nombre, PGCD, PPCM | exposant 0 oublié (C3), PGCD et PPCM échangés (C4) |
| G3 `puissance` | 2 | sm 2.1.7 | a^N modulo p, p de 7 à 23, N de 50 à 500 | reste oublié, exposant modulo p (C9) |
| G4 `conditions` | 1 | sm 2.1.8 | quatre lignes : lesquelles Fermat donne-t-il, et quelle condition manque ? | module composé, p divise a (C8, C6) |
| G5 `systeme` | 2 | sm 2.1.7 | x ≡ a [m], x ≡ b [n], m ∧ n = 1 : une solution, puis toutes | modulo m + n, restes échangés |
| G6 `sans-solution` | 2 | sm 2.1.8 | x^k ≡ c [p] avec k diviseur de p − 1 : remettre la preuve dans l'ordre, puis choisir la ligne manquante | mauvais exposant, condition oubliée (C8) |
| G7 `plus-ou-moins-un` | 2 | sm 2.1.8 | y² ≡ 1 [n] : combien de solutions, n premier ou non ; a^{(p−1)/2} | « et » au lieu de « ou » (C5), solution perdue |
| G8 `type-bac` | 3 | sm 2.1.8, 2.1.7 | forme de 2021 normale : x^{p−2} ≡ a [p], donc ax ≡ 1 [p] ; la réciproque ; puis un second module q | C8, réciproque oubliée |

**Conditions de tirage.** G1 : un tirage sur deux est un produit de deux premiers entre 11 et 23, différent de 221 et de 323. G2 : trois facteurs premiers au plus, exposants de 1 à 4, exposants communs différents. G3 : le reste de N modulo p − 1 n'est ni 0 ni 1, et a^{N mod p} donne un autre reste que la bonne réponse. G5 : la bonne solution n'est pas solution modulo m + n. G6 : k divise p − 1 et c^{(p−1)/k} n'est pas congru à 1 modulo p ; absence de solution confirmée par énumération. G7 : n composé tiré parmi 8, 12, 15, 21, où le nombre de solutions vaut 4. G8 : p et q premiers entre 11 et 31, jamais 43 ni 47 ; solution de contrôle par énumération.

## 8. Contrôles, points non sourcés

**Refait à la main** : 32 = 28 + 4 ; 1/7 : restes 3, 2, 6, 4, 5, 1 et chiffres 1, 4, 2, 8, 5, 7 ; périodes : 1/7 (6), 1/11 = 0,0909… (2), 1/13 = 0,076923… (6), 1/17 = 0,0588235294117647… (16), 1/37 = 0,027… (3) ; 323 = 17 × 19 ; 504 = 8 × 9 × 7, 504 ÷ 36 = 14 ; 540 = 4 × 27 × 5 ; 36 × 7560 = 272 160 = 504 × 540 ; triples modulo 7 : 3, 6, 2, 5, 1, 4 ; 3⁶ = 729 ; 5² ≡ 7, 5⁶ ≡ 1, 5⁸ ≡ 7 [9] ; puissances de 10 modulo 13 : 10, 9, 12, 3, 4, 1 ; 2⁹ = 512 = 13 × 39 + 5 ; 3⁴ = 81 = 7 × 11 + 4 ; carrés modulo 7 : 0, 1, 4, 2 ; 3³ = 27 ≡ 6 [7] ; 641 = 640 + 1 = 625 + 16 ; 17 = 3 × 5 + 2 = 2 × 7 + 3 ; 10⁴ ≡ 81 ≡ 3 [13] ; 4 × 11 = 44 ; 527 = 12 × 43 + 11 = 11 × 47 + 10 ; 2021 = 43 × 47.
À faire par script : 65 537 premier, 2³² + 1 = 641 × 6 700 417, les périodes.

**Histoire : une place, `cinq-essais` et `euler-641`.**
- Fermat envoie à Frénicle la liste 3, 5, 17, 257, 65 537, 4 294 967 297, se dit « quasi persuadé » qu'ils sont premiers et ajoute qu'il n'en a pas la démonstration exacte [S, lu dans un extrait de recherche : [Œuvres de Fermat, édition numérisée](https://www.rcin.org.pl//Content/180022/PDF/WA35_198550_12629-2_Art52.pdf)]. L'édition date la lettre d'août 1640 **avec un point d'interrogation** : l'écran dit « en 1640 », rien de plus.
- Euler montre que 641 divise 2³² + 1 dans un mémoire présenté à Saint-Pétersbourg le 26 septembre 1732, imprimé en 1738 [S : [traduction de Jordan Bell](https://arxiv.org/abs/math/0501118)]. La preuve de l'étape n'est pas la sienne : la leçon dit « d'aujourd'hui ».
- Fiche `fermat` : lettre à Frénicle du 18 octobre 1640, sans démonstration : il l'enverrait, dit-il, s'il ne craignait d'être trop long [S : [Pengelley, 2025](https://arxiv.org/html/2502.11165v1)] ; démonstration d'Euler écrite en 1736, imprimée en 1741 [V : [Euler Archive, E54](https://scholarlycommons.pacific.edu/euler-works/54/)].
- Les lettres et mémoires originaux n'ont pas été ouverts.

**Points ouverts**
- L'énoncé de 2020 vient d'un scan à police substituée ; la lecture (ℤ × ℤ, ≡) est vérifiée dans `docs/sujets/maths/arithmetique.md`.
- « Fermat dans neuf sujets sur neuf » : relevé dans les transcriptions ; pour 2018, source retypée, non citée à l'élève.
- C1, C3, C7 et C10 n'ont pas d'identifiant propre au chapitre.

**Dans `pilotes.ts`** : `{ cle: "arithmetique-fermat", matiere: "maths", chapitre: "arithmetique", titre: "Nombres premiers et théorème de Fermat", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `nombre-premier`, `decomposition`, `ppcm`, `premiers-entre-eux` (reprise), `fermat`, `par-l-absurde`, `reciproque` (reprise).
