# Probabilités, compléments pour les SM : plan v3 (`probabilites-sm`, maths, SM-A et SM-B)

> **Statut : révisé le 25 décembre 2026 après deux critiques neuves (§9), puis construit.** Leçon 4 sur 4 des probabilités, sur le modèle de
> `complexes-4` (ADR 0052) : ce qui n'est qu'au cadre SM vit dans sa propre leçon. Découpage : [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§4, §5).
> Le texte d'écran qui fait foi est celui du code ; ce plan arrête l'ordre, les questions, les réponses, les pièges et les raisons.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.

**30 étapes**, « Vérifie » en 12ᵉ (40 %). Cinq gabarits. Onze réponses se tapent au clavier.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sm 2.3.6` (p. 5) « Déterminer et représenter la fonction de répartition. » | `au-plus` à `rappel`, `bac-f`, `enigme-fin` | G1, G2, G4 |
| `sm 2.3.1` (p. 5) « Utiliser le modèle combinatoire adéquat suivant la situation étudiée. » | `n-boules` à `rang`, `seul-suite`, `seul-ordre` | G3 |
| `sm 2.3.5` (p. 5) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses divers paramètres. » | `savoir`, `bac-carres`, `bac-variance`, `freq-valeurs`, `seul-valeurs` à `seul-rang`, `bac-redige` | G4 |
| `sm 2.3.7` (p. 5) « Reconnaitre la loi binomiale et l'appliquer dans des situations probabilistes. » | `freq-moitie`, `freq-neuf` | G5 |

Le paramètre n (2017 R, 2019 R), la fréquence (2018 R) et le calcul à la main ne sont pas dans le texte du cadre : ils viennent des sujets [DÉDUIT].

### 1.2 Hors de cette leçon
- Ce que les leçons 1 à 3 enseignent déjà : tirages, conditionnelle, loi, espérance, binomiale. 2010 R commence comme l'exercice de la leçon 3
  (`seul-arret`, `seul-loi`) et son gabarit SM le tire déjà : ici, on part de sa loi.
- Les propriétés générales de F (continuité à droite, limites) : une fiche.
- La limite d'une probabilité quand n grandit ; Bienaymé-Tchebychev ; la loi des grands nombres : ni au cadre, ni dans les sujets lus.
- La conditionnelle des sujets SM (2013 R II, 2016 R) : leçon 2.

### 1.3 Honnêteté sur le poids
F est au cadre et n'est tombée dans **aucun** des 7 exercices SM de probabilités lus (tous des rattrapages, 2010 à 2019 ; 2014 R introuvable). `fin` le dit en une phrase.

## 2. La chaîne des idées

0. **L'énigme.** Dix boules, trois numéros attendus : combien de tirages pour avoir plus d'une chance sur deux ? La dernière étape y répond avec F **et** avec le comptage : elle tient ensemble les deux moitiés.
1. **Jusqu'à x.** « X a-t-elle déjà été dépassée quand j'arrive à x ? »
2. **Un escalier.** Entre deux valeurs, rien ne s'ajoute ; à une valeur, on monte de sa probabilité.
3. **Le bon côté.** La valeur au saut est celle du haut.
4. **À l'envers.** Des marches, on retrouve la loi.
5. **Une lettre à la place d'un nombre.** On range six boules, puis n.
6. **La copie.** Quatre sujets SM : 2010 R, 2018 R, 2019 R, puis 2017 R rédigé sur papier.

## 3. Les scènes (types existants seulement)

| Scène | Copiée de | Sert à |
|---|---|---|
| `escalier` | `courbe` (`tvi-scenes-a.js`) : segments, points pleins, cercles vides, graduations | partie 2, `bac-f`, `enigme-fin` |
| `loi` | la scène de la leçon 3 (bâtons), au-dessus de `escalier`, même axe | partie 2 : deux vues liées |
| `places` | la scène de la leçon 1 : cases et boules numérotées | `bloc`, `ordre`, `rang`, `seul-*` |
| `urne`, `table`, `end` | leçons 1 et 3 | `n-boules` ; les sujets ; `fin` |

**La figure-clé, le geste** (`glisser`) : l'élève fait glisser x. En haut, les colonnes dépassées se remplissent ; en bas, la hauteur est leur somme.
**Garde (M9)** : l'escalier ne se trace que derrière x, et x ne dépasse pas ce que l'étape a montré ; aucun point plein ni vide avant `cote` ; aucune hauteur écrite à `cote`.
**Mouvement réduit** : l'état final. **Échelle** : à `bac-f`, la dernière marche (1/66) est trop petite pour l'œil ; la légende le dit.

## 4. Les 30 étapes

P = pari ; Q = question ; N = nombre tapé ; M = manipulation ; ✓ la bonne ; C1 à C8 : §5.

### Partie 0. Trois numéros
1. **`enigme`, P.** Dix boules de 1 à 10, tirées une à une sans remise ; on attend 1, 2 et 3. À partir de combien de tirages a-t-on plus d'une chance sur deux de les avoir tous les trois ? 5 · 7 · **9**. Aucune réponse donnée ; repris à `enigme-fin`.

### Partie 1. Ce qu'il faut savoir
2. **`savoir`, Q.** Rappel : la loi Z de la leçon 3 (0 : 1/10, 1 : 3/10, 2 : 4/10, 3 : 2/10). « Au plus 1 but » ? ✓ 4/10 ; ✗ 3/10 (« exactement », C1) ; ✗ 9/10 (« au moins »).

### Partie 2. Jusqu'à x
3. **`au-plus`, P.** Loi de X : 1/10, 6/10, 3/10 en 0, 1, 2. x va de 0 à 1 ; on ajoute ce qu'on a dépassé. La hauteur : monte peu à peu (C2) · **reste plate, puis saute** · retombe à 0, puis saute (C1). La réponse est jouée par la scène.
4. **`glisser`, M.** L'élève mène x de −1 à 1,9. Puis la définition : F(x) = p(X ≤ x). x est l'endroit où l'on regarde ; X est le nombre au hasard.
5. **`saut`, N.** En x = 2, de combien F monte-t-elle ? ✓ 3/10 ; pièges : 1 (hauteur atteinte, C3), 7/10 (hauteur de départ, C3), 6/10 (marche d'avant).
6. **`cote`, Q.** Une autre variable, Y ; F(x) = p(Y ≤ x) est rappelée. En 3, quel point ? ✓ celui du haut ; ✗ celui du bas (C4) ; ✗ les deux (C2). La scène mène ensuite x à 3 et remplit la colonne. Après : si l'énoncé définit F avec « < », suis l'énoncé.
7. **`crochets`, Q.** La ligne de 1/10 : ✓ 0 ≤ x < 1 ; ✗ 0 < x ≤ 1 (C4) ; ✗ 0 ≤ x ≤ 1 (C4). Trois encadrements de même forme.
8. **`crochets-2`, Q.** La ligne suivante : ✓ 7/10 si 1 ≤ x < 2 ; ✗ 6/10 si 1 ≤ x < 2 (C3) ; ✗ 7/10 si 1 ≤ x ≤ 2 (C4). Après : F entière.
9. **`representer`, M.** Loi −1 : 1/4 ; 0 : 1/2 ; 2 : 1/4. L'escalier se construit palier par palier : la hauteur avant −1, la hauteur en −1, le bout plein, où finit le palier (1 ou 2), la hauteur suivante, la dernière.
10. **`lire`, N.** Un escalier seul : 0,2 en 1 ; 0,7 en 3 ; 1 en 4. p(X = 3) ? ✓ 0,5 ; pièges 0,7 (C3), 0,3, 0,2. Après : la loi en tableau.
11. **`difference`, Q.** p(1 < X ≤ 4) ? ✓ F(4) − F(1) ; ✗ F(4) − F(3) ; ✗ F(3) − F(1).
12. **`rappel`, Q, « Vérifie ».** Un autre escalier ; F en un saut : ✓ 0,8 ; ✗ 0,3 (point vide, C4) ; ✗ 0,5 (la marche, C3).

### Partie 3. Une lettre à la place d'un nombre
13. **`n-boules`, Q.** n blanches, deux noires, deux tirages sans remise ; p(deux blanches) ? ✓ n(n−1)/((n+2)(n+1)) ; ✗ n²/(n+2)² (C5) ; ✗ n(n−1)/(n+2)² (C5). Après : avec n = 3, 6/20, déjà trouvé en leçon 1.
14. **`bloc`, N, geste.** Six boules, 720 ordres. 1, 2, 3 à la suite, dans cet ordre ; l'élève déplace le bloc. ✓ 24 ; pièges 4 (places du bloc), 6 (les autres boules), 144 (3! × 4!) (C7).
15. **`ordre`, N.** 1 avant 2 avant 3, pas forcément à la suite. ✓ 120 ; pièges 24 (le bloc), 240, 360. Après : les six ordres de 1, 2, 3 défilent aux mêmes places.
16. **`rang`, N.** 20 choix de trois places parmi six ; la dernière des trois sort au tirage 5. ✓ 6 ; pièges 10 (au plus tard en 5, C1), 4, 1.

### Partie 4. Au bac : à toi
17. **`bac-carres`, N.** SM 2010 R, question 2 b) ; la loi 55/66, 10/66, 1/66 est donnée. E(X²) ? ✓ 104/66 = 52/33 ; pièges 78/66 (E(X)), 169/121 (E(X)²).
18. **`bac-variance`, Q.** La ligne qui donne V(X) : ✓ 52/33 − (13/11)² ; ✗ 52/33 − 13/11 ; ✗ (13/11)² − 52/33. Après : 65/363.
19. **`bac-f`, N.** Le sujet ne le demande pas : on prolonge, et l'écran le dit. F écrite sur papier, puis la hauteur du palier qui commence en 2 : ✓ 65/66 ; pièges 10/66 (C3), 1/66, 1.
20. **`freq-valeurs`, Q.** SM 2018 R, 1 a). ✓ 0 ; 1/10 ; … ; 1 ; ✗ 0 ; 1 ; … ; 10 (C8) ; ✗ 1/10 ; 2/10 ; … ; 1 (zéro oublié).
21. **`freq-moitie`, N.** 1 b). ✓ 252/1024 = 63/256 ; pièges 1/2, 1/1024, 5/10.
22. **`freq-neuf`, N.** 2. ✓ 11/1024 ; pièges 10/1024, 1/1024.
23. **`seul-suite`, Q.** SM 2019 R, question 1. Combien d'ordres parmi n! ? ✓ (n−2)! ; ✗ (n−3)! ; ✗ 3! (n−2)! (C7). Après : p = 1/(n(n−1)) ; avec n = 6 : 1/30 = 24/720.
24. **`seul-ordre`, N.** Question 2. ✓ 1/6 ; pièges 1/3, 1/2, 1/30. Après : avec n = 3, la réponse fausse (n−3)! de l'étape d'avant tombait juste aussi : teste un petit n, pas le plus petit.
25. **`seul-valeurs`, Q.** Question 3, premier pas. ✓ de 3 à n ; ✗ de 1 à n ; ✗ de 0 à 3.
26. **`seul-traduire`, Q.** X_n = k veut dire : ✓ la dernière des trois sort au tirage k ; ✗ les trois sont sorties au tirage k ou avant (C1) ; ✗ les trois sont sorties avant le tirage k (C1).
27. **`seul-rang`, Q.** Combien de choix de trois places ? ✓ C(k−1, 2) ; ✗ C(k, 3) (C1) ; ✗ C(k−1, 3). Après : la loi, contrôlée avec n = 6 et k = 5 : 6/20.
28. **`bac-redige`.** SM 2017 R, exercice 2, questions 1 (0,75), 3 a) (0,5), 3 b) (0,25) : 1,5 point. La question 2 est coupée, et la coupe se voit. Le partage des points à l'intérieur de chaque question est le nôtre.

### Partie 5. Bilan
29. **`enigme-fin`, N.** F(8) pour dix boules : ✓ 56/120 = 7/15 ; pièges 7/40 (p(X = 8), C1), 7/10 (F(9)), 1/120. Après : F(8) < 1/2 < F(9) = 7/10 ; il faut neuf tirages. L'escalier entier.
30. **`fin`.** Trois phrases, l'honnêteté du §1.3, puis « piège → exercice ».

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | F(x) confondue avec p(X = x) | `glisser` | `savoir`, `rang`, `seul-traduire`, `seul-rang`, `enigme-fin` | G1, G4 |
| C2 | F tracée comme une courbe continue | `au-plus` | `cote` | G1 |
| C3 | La marche prise pour la hauteur | `saut` | `crochets-2`, `representer`, `lire`, `rappel`, `bac-f` | G1, G2 |
| C4 | Le point plein du mauvais côté | `cote` | `crochets`, `crochets-2`, `representer`, `rappel` | G1 |
| C5 | Avec n, oublier la boule sortie | `n-boules` | | G3 |
| C6 | Valeurs mal listées (trop tôt, zéro oublié) | `seul-valeurs` | `freq-valeurs` | G4, G5 |
| C7 | Un bloc, un ordre et des places confondus | `bloc` | `ordre`, `seul-suite`, `seul-ordre` | G3 |
| C8 | La fréquence prise pour le nombre de succès | `freq-valeurs` | `freq-moitie` | G5 |

## 6. Au bac
- **Menés par l'élève** : 2019 R, exercice 2, entier ; 2018 R, exercice 3, entier ; 2010 R, question 2 b), prolongée par F ; 2017 R, questions 1 et 3, rédigées.
- **Ailleurs** : 2010 R, question 1, et 2013 R (I) dans le gabarit SM de la leçon 3 ; 2013 R (II) et 2016 R en leçon 2.
- **Calculatrice** [V, page 1 des sujets] : non autorisée en 2015 R, 2017 R et 2018 R ; en 2010 R, seules les programmables sont interdites. Chaque fraction se simplifie à la main.

## 7. Exercices générés (`exercices/probabilites-sm.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Questions | Leurres |
|---|---|---|---|---|
| G1 `repartition` | 1 | 2.3.6 | Une loi : F en une valeur, entre deux valeurs, la ligne d'un palier | C1, C2, C3, C4 |
| G2 `escalier-loi` | 2 | 2.3.6 | F donnée : p(X = a), p(a < X ≤ b) | C3 |
| G3 `avec-n` | 2 | 2.3.1 | Une urne, un bloc ou un ordre : la formule, puis sa valeur | C5, C7 |
| G4 `derniere-boule` | 3 | 2.3.5, 2.3.6 | 2019 R, question 3, avec des nombres : valeurs, comptage, F(k) | C1, C6 |
| G5 `frequence` | 2 | 2.3.7 | Forme de 2018 R, jamais dix lancers | C6, C8 |

Rejets : une valeur de contrôle où un leurre tombe juste ; deux marches égales dans G2. Chaque clé de G3 et G4 est comparée à l'énumération.

## 8. Contrôles, points non sourcés

**Recalculé par énumération** : 720, 24, 120, 6 sur 20 ; F de l'énigme pour k de 3 à 10 : 1/120, 1/30, 1/12, 1/6, 7/24, 7/15, 7/10, 1 ; 2010 R : 13/11, 52/33, 65/363, 65/66 ; 2018 R : 63/256, 11/1024 ; 2017 R : 1/4, 1/4, 1/2 pour n de 1 à 5, E(X) = 0.

**La définition de F.** Un [cours marocain de 2ᵉ Bac SM](https://www.alloschool.com/element/136058/pdf) (définition 15) écrit F(x) = P(X ≤ x) [S]. Aucun document officiel ni sujet lu ne la fixe **[À VÉRIFIER]**. La leçon prend « ≤ », ne la dit jamais officielle, et dit quoi faire si l'énoncé en donne une autre.

**Seconde lecture** : 2010 R, 2018 R et 2019 R relus mot pour mot sur les images, conformes. 2017 R transcrit au sas, une lecture.

## 9. Critiques traitées (25 décembre 2026)

Deux critiques neuves, pédagogie et fidélité au bac ; chaque constat vérifié sur les fichiers, les scans ou par calcul.
- **Suivi** : l'énigme et son retour ; une question rédigée ; 2010 R ne refait plus la leçon 3 ; « 1/6 » ne se lit plus à l'étape qui précède `seul-ordre` ; six boules au lieu de cinq (avec cinq, 3! = 6 était juste pour une mauvaise raison) ; la ligne qui suivait le trou de l'ancienne copie donnait la réponse ; `au-plus` devient un vrai pari ; onze nombres tapés ; `rappel` ne refait plus `savoir` ; E(X) retirée de G2 ; la question 3 de 2019 R a son gabarit ; capacités réattribuées ; 2017 R cité pour le paramètre n.
- **Autrement que proposé** : la critique suggérait 2013 R (I) pour la question rédigée ; il est déjà tiré dans la leçon 3. On prend 2017 R, neuf partout, et qui a aussi un paramètre n.
- **Laissé** : `bac-f` prolonge le sujet, car aucun sujet lu ne demande F ; l'écran le dit.

**Fiches** : `fonction-de-repartition`, `continue-a-droite` (« pour aller plus loin »), `factorielle` (reprise).

## 10. Relectures après l'écriture (25 décembre 2026)

Science, exercices et navigateur, relus à neuf ; chaque constat vérifié dans le code avant de corriger.
- **Corrigé, leçon** : « nulle part ailleurs » dans `glisser` ne valait que jusqu'à 1,9 ; deux dessins de la réponse passaient à l'écran à l'entrée de `rang` et de `representer` (posés sans glissement) ; un cercle vide répondait à une question de `representer` ; l'urne de `n-boules` n'est pas celle de la leçon 3 ; un piège de `bac-carres` avait la valeur d'une autre erreur ; une fraction fausse n'est plus appelée « un arrondi » ; les options de `seul-traduire` ont la même forme.
- **Corrigé, exercices** : dans G3, une question donnait la réponse de la précédente, et quatre boules sur cinq faisaient tomber juste une méthode fausse ; dans G2, un retour ne visait pas la bonne erreur et des hauteurs touchaient un point ; G1 reconnaît la réponse 0, et sa correction dessine F.
- **Corrigé, navigateur** : en revenant sur une étape à saisie ou à geste, la figure d'une autre étape restait à l'écran ; « Avancer pour moi » donnait la conclusion avant le trait ; « un arrondi » ne se dit plus que de la valeur arrondie ou coupée ; la conclusion de `bac-f` et `enigme-fin` vient dans la vue au téléphone ; le foyer du clavier ne se perd plus.
- **Laissé** : les escaliers de `bac-f` et `enigme-fin` n'ont ni points pleins ni cercles vides, car leurs plus petites marches font 3 px ; dans `savoir`, 4/10 est aussi la colonne de 2 buts, car la loi est celle de la leçon 3.
