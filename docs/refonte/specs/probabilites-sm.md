# Probabilités, compléments pour les SM : plan v3 (`probabilites-sm`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 4 sur 4 des probabilités, sur le modèle de `complexes-4` (ADR 0052) :
> ce qui n'est qu'au cadre SM vit dans sa propre leçon. Le découpage est dans [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§4, §5).
> Les textes d'écran sont des propositions à polir ; les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : le sas `_incoming/maths-probabilites-espace-2010-2025.md` (SM 2010 R, 2018 R, 2019 R ; second lecteur à passer).

**22 étapes**, « Vérifie » en 10ᵉ (45 %). Quatre gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sm 2.3.6` (p. 5) « Déterminer et représenter la fonction de répartition. » | `savoir` à `rappel`, `bac-f` | G1, G2 |
| `sm 2.3.1` (p. 5) « Utiliser le modèle combinatoire adéquat suivant la situation étudiée. » (**avec un paramètre n**) | `n-boules`, `grand-n`, `seul-suite`, `seul-ordre`, `seul-rang` | G3 |
| `sm 2.3.5` (p. 5) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses divers paramètres. » (**sans calculatrice, avec un paramètre**) | `bac-geste` à `bac-variance`, `seul-rang` | G4 |
| `sm 2.3.7` (p. 5) « Reconnaitre la loi binomiale et l'appliquer dans des situations probabilistes. » (**la fréquence**) | `seul-frequence` | G4 |

### 1.2 Hors de cette leçon
- Tout ce que les leçons 1 à 3 enseignent déjà : tirages, conditionnelle, loi, espérance, binomiale.
- Les propriétés générales de F (continuité à droite, limites) : une phrase à l'écran, pas de preuve.
- L'inégalité de Bienaymé-Tchebychev, la loi des grands nombres : hors du cadre.

### 1.3 Honnêteté sur le poids
La fonction de répartition est au cadre et n'est tombée dans **aucun** des 7 exercices SM de probabilités lus. Aucune session normale lue n'a de probabilités. La leçon le dit à l'élève en une phrase (`fin`) : à savoir faire, pas à craindre.

## 2. La chaîne des idées

1. **Jusqu'à x.** Au lieu de « combien vaut X ? », « X a-t-elle déjà été rangée quand j'arrive à x ? ».
2. **Un escalier.** Entre deux valeurs, rien ne s'ajoute : la marche est plate. À une valeur, on monte de sa probabilité.
3. **Le bon côté.** La valeur au saut est celle du haut.
4. **À l'envers.** Des marches, on retrouve la loi.
5. **Une lettre à la place d'un nombre.** On compte avec n comme avec 5.
6. **La copie.** 2010 rattrapage commenté, avec sa fonction de répartition ; 2019 et 2018 rattrapage, que l'élève mène.

## 3. La figure-clé : les colonnes deviennent un escalier

| Scène | Copiée de | Sert à |
|---|---|---|
| `escalier` | `courbe` (`tvi-scenes-a.js`) : segments, points pleins, cercles vides, graduations | `jusqua` à `difference`, `bac-f` |
| `loi` | la scène de la leçon 3 (`poly`, mode bâtons), au-dessus de `escalier`, même axe | les mêmes : deux vues liées (M2) |
| `urne` | `des` (`radioactivite-scenes-b.js`) | `n-boules`, `grand-n`, `bac-geste`, `seul-*` |
| `table` | `table` (`biometrie-scenes-b.js`) | `rappel`, `bac-copie` à `bac-variance`, `seul-frequence` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

`escalier`, paramètres : `x` (le curseur, glissé par l'élève), `mont` (0 à 1 : l'escalier se trace jusqu'à x), `pts` (0 : aucun cercle ; 1 : pleins et vides), `lab` (les hauteurs écrites).
**Le geste** : l'élève fait glisser x. En haut, les colonnes déjà dépassées se remplissent ; en bas, la hauteur est leur somme.
**Garde (M9)** : l'escalier ne se trace que derrière x, et x ne dépasse pas ce que l'étape a déjà montré ; `pts` 0 avant `cote`.
**Mouvement réduit** : l'état final. **À 390 px** : trois marches, quatre au plus.

**Outils** (`probabilites-sm-outils.js`) : `rep(loi, x)` ; les formules en n sont vérifiées par énumération pour n de 3 à 7.

## 4. Les 22 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation ; M = manipulation. ✓ la bonne ; C1 à C7 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `loi` : 0 : 1/10 ; 1 : 6/10 ; 2 : 3/10.
- Texte : « Deux boules tirées parmi trois rouges et deux blanches. » « X est le nombre de rouges. Voici sa loi. » « Que vaut p(X ≤ 1) ? »
- ✓ « 7/10 » : « Oui : X vaut 0 ou 1, donc 1/10 + 6/10. »
- ✗ « 6/10 » (C1) : « C'est p(X = 1). Zéro est aussi plus petit que 1. » Indice : « Quelles valeurs sont au plus égales à 1 ? »
- ✗ « 1/10 » : « C'est p(X < 1). Le signe ≤ garde aussi 1. » Indice : « La valeur 1 convient-elle ? »

### Partie 1. L'escalier

**2. `jusqua`, M (`ctl: glisser`)** · figure-clé
- Scène : `loi` en haut ; `escalier` en bas, vide ; x à −1.
- Texte : « Pour chaque réel x, on note **F(x) = p(X ≤ x)**. » « Fais glisser x de −1 jusqu'à 0,9. » « Regarde quand la hauteur change. »
- Après : la hauteur est 0, puis 1/10 dès que x atteint 0. « F est la *fonction de répartition* de X. »

**3. `entre`, P** · figure-clé
- Scène : l'escalier tracé jusqu'à 1 ; F(1) = 7/10 écrit ; rien au-delà.
- Texte : « F(1) = 7/10. » « La valeur suivante de X est 2. » « Que vaut F(1,5) ? »
- « 0 : X ne vaut jamais 1,5 » (C1) : « C'est p(X = 1,5) qui vaut 0. F(1,5) compte tout ce qui est au plus égal à 1,5. »
- « 7/10 » (`vrai`) : « Oui : entre 1 et 2, aucune valeur nouvelle. Rien ne s'ajoute. »
- « 8,5/10 : à mi-chemin de 1 » (C2) : « Tu as tracé une pente. Aucune colonne ne se trouve entre 1 et 2. »
- Après : le palier s'étire jusqu'à 2, sans y arriver.

**4. `saut`, Q**
- Scène : l'escalier jusqu'à 1,9, sans hauteur écrite sauf 7/10.
- Texte : « x arrive à 2. » « F va monter d'un coup. » « De combien ? »
- ✓ « 3/10 » : « Oui : la hauteur de la marche est p(X = 2). F atteint 1. »
- ✗ « 1 » (C3) : « 1 est la hauteur atteinte, pas la marche. » Indice : « De quelle hauteur part-on ? »
- ✗ « 6/10 » (C3) : « C'est la marche d'avant, en x = 1. » Indice : « Quelle colonne vient de s'ajouter ? »
- Après : « **Le saut en a est égal à p(X = a).** Avant la première valeur, F vaut 0. Après la dernière, F vaut 1. »

**5. `cote`, Q**
- Scène : l'escalier entier ; en x = 1, deux points sans remplissage, l'un à 1/10, l'autre à 7/10.
- Texte : « En x = 1, le trait saute de 1/10 à 7/10. » « La fonction n'a qu'une valeur en ce point. » « Laquelle ? »
- ✓ « 7/10 » : « Oui : X ≤ 1 contient la valeur 1. Le point plein est en haut. »
- ✗ « 1/10 » (C4) : « 1/10 vaut pour x juste avant 1. En x = 1, la valeur 1 compte. » Indice : « F(1) = p(X ≤ 1). »
- ✗ « 4/10, au milieu » (C2) : « Une fonction ne coupe pas en deux : F(1) est une somme de probabilités. » Indice : « F(1) = p(X ≤ 1). »
- Après : pleins en haut, vides en bas. « Si un énoncé définit F(x) = p(X < x), c'est l'inverse. Lis la définition donnée. »

**6. `crochets`, D, l'élève choisit la ligne**
- Scène : l'escalier et ses points ; une copie : « F(x) = 0 si x < 0 », « F(x) = 1/10 si 0 ≤ x < 1 », puis une ligne vide.
- Texte : « On écrit F par morceaux. » « Quelle est la ligne suivante ? »
- ✓ « F(x) = 7/10 si 1 ≤ x < 2 » : « Oui : 1 est compris, 2 ne l'est pas encore. »
- ✗ « F(x) = 7/10 si 1 < x ≤ 2 » (C4) : « En x = 2, F vaut déjà 1. » Indice : « De quel côté est le point plein ? »
- ✗ « F(x) = 6/10 si 1 ≤ x < 2 » (C3) : « 6/10 est la marche. La hauteur est 1/10 + 6/10. » Indice : « F ajoute toutes les colonnes dépassées. »
- Après : « F(x) = 1 si x ≥ 2. »

**7. `representer`, M (`ctl: points`)**
- Scène : un repère vide ; une loi : −1 : 1/4 ; 0 : 1/2 ; 2 : 1/4.
- Texte : « À toi de représenter. » « Pose le début de chaque palier : le point plein. »
- Attendu : (−1 ; 1/4), (0 ; 3/4), (2 ; 1).
- Retours : (0 ; 1/2) posé, « 1/2 est la marche. À quelle hauteur arrive-t-on ? » ; (1 ; …) posé, « X ne prend pas la valeur 1 : aucune marche ici. »
- Après : les paliers se tracent, cercles vides à droite. L'échelle respecte l'écart entre 0 et 2.

**8. `lire`, Q**
- Scène : un escalier seul, sans sa loi : 0, puis 0,2 en x = 1, puis 0,7 en x = 3, puis 1 en x = 4.
- Texte : « On te donne F. On cherche la loi. » « Que vaut p(X = 3) ? »
- ✓ « 0,5 » : « Oui : la marche en 3 va de 0,2 à 0,7. »
- ✗ « 0,7 » (C3) : « C'est F(3) = p(X ≤ 3). La valeur 1 y est aussi. » Indice : « Mesure la marche, pas la hauteur. »
- ✗ « 0,3 » : « C'est la marche en 4. » Indice : « Place-toi en x = 3. »

**9. `difference`, Q**
- Scène : le même escalier.
- Texte : « On cherche p(1 < X ≤ 4). » « Avec F seulement. » « Quel calcul ? »
- ✓ « F(4) − F(1) » : « Oui : 1 − 0,2 = 0,8. On retire tout ce qui est au plus égal à 1. »
- ✗ « F(4) − F(3) » (C3) : « Cela ne garde que la valeur 4. La valeur 3 convient aussi. » Indice : « Que faut-il retirer de F(4) ? »
- ✗ « F(4) + F(1) » : « Cela dépasse 1. » Indice : « Que faut-il retirer de F(4) ? »

**10. `rappel`, Q, « Vérifie »**
- Scène : `table` : un dé à six faces ; Y est le nombre lu.
- Texte : « Pause. Sans regarder en arrière. » « On lance un dé, Y est le nombre obtenu. » « Que vaut F(4,2) ? »
- ✓ « 4/6 » : « Oui : 1, 2, 3 et 4 sont au plus égaux à 4,2. »
- ✗ « 4,2/6 » (C2) : « F ne monte pas entre 4 et 5. » Indice : « Quelles faces sont au plus égales à 4,2 ? »
- ✗ « 0 » (C1) : « C'est p(Y = 4,2). » Indice : « Quelles faces sont au plus égales à 4,2 ? »

### Partie 2. Une lettre à la place d'un nombre

**11. `n-boules`, Q**
- Scène : `urne` : n boules blanches (points de suspension), deux noires.
- Texte : « Une urne : n boules blanches, deux noires. » « On tire deux boules, l'une après l'autre, sans remise. » « Quelle est la probabilité d'avoir deux blanches ? »
- ✓ « $\frac{n(n-1)}{(n+2)(n+1)}$ » : « Oui : n + 2 boules, puis n + 1. »
- ✗ « $\frac{n^2}{(n+2)^2}$ » (C5) : « C'est avec remise. » Indice : « Combien de blanches reste-t-il au second tirage ? »
- ✗ « $\frac{n(n-1)}{n(n+1)}$ » (C5) : « Au premier tirage, l'urne a n + 2 boules. » Indice : « N'oublie pas les noires dans le total. »
- Après : « Contrôle avec un petit nombre : n = 3 donne 6/20 = 3/10, la valeur de la leçon 1. **Teste toujours ta formule sur un cas que tu connais.** »

**12. `grand-n`, P**
- Scène : deux colonnes « avec remise » et « sans remise », pour n = 3 : 9/25 et 6/20.
- Texte : « Pour n = 3, avec ou sans remise, les probabilités diffèrent : 0,36 et 0,30. » « On prend n = 1 000. » « Que devient l'écart ? »
- « Il grandit avec n » : « Retirer une boule sur cinq change beaucoup l'urne. Une sur mille, presque pas. »
- « Il devient presque nul » (`vrai`) : « Oui : les deux expressions ont la même limite, 1, et l'urne remarque à peine la boule retirée. »
- « Il reste le même » : « 0,06 pour n = 3. Pour n = 1 000, les deux nombres sont proches de 0,996. »
- Après : « $\lim_{n\to+\infty}\frac{n(n-1)}{(n+2)(n+1)} = 1$ : la probabilité est une suite, et on sait étudier les suites. »

### Partie 3. Au bac : à toi (sans calculatrice)

**13. `bac-geste`, Q** · tag « Sciences mathématiques, 2010 rattrapage »
- Scène : l'énoncé, mot pour mot : « Une urne contient 10 boules blanches et deux boules rouges. On extrait les boules de l'urne l'une après l'autre et sans remise jusqu'à l'obtention pour la première fois d'une boule blanche, puis on arrête l'expérience. Soit X la variable aléatoire égale au nombre de boule tirée . »
- Texte : « Trois points au bac 2010. » « « Déterminer l'ensemble des valeurs prises par X » » « Que réponds-tu ? »
- ✓ « {1 ; 2 ; 3} » : « Oui : au pire, les deux rouges sortent d'abord, et la troisième est blanche. »
- ✗ « {1 ; 2 ; … ; 12} » (C6) : « On s'arrête à la première blanche. Combien de rouges peuvent sortir avant ? » Indice : « Écris le tirage le plus long possible. »
- ✗ « {0 ; 1 ; 2} » (C6) : « C'est le nombre de rouges tirées. X compte la blanche aussi. » Indice : « Si la première est blanche, combien de tirages ? »

**14. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · questions 1 b) et 1 c) (1)
- Scène : la copie s'écrit ; à droite, la raison.
- Texte : « « calculer la probabilité de l'événement $[X=1]$ » » « « Montrer que : $p[X=2]=\frac{5}{33}$ » » « Suis les tirages un par un. »
- Lignes : « p(X=1) = 10/12 = 5/6 » ; « X = 2 : rouge, puis blanche » ; « p(X=2) = 2/12 × 10/11 » (il reste onze boules, dix blanches) ; « = 1/6 × 10/11 = 5/33 » (simplifier avant de multiplier : pas de calculatrice).

**15. `bac-trois`, Q** · question 1 d) (0,5)
- Scène : p(X=1) = 5/6, p(X=2) = 5/33.
- Texte : « « calculer la probabilité de l'événement $[X=3]$ » » « Deux chemins y mènent. » « Que trouves-tu ? »
- ✓ « 1/66 » : « Oui : 2/12 × 1/11 × 1. Ou 1 − 55/66 − 10/66. »
- ✗ « 1/6 » (C6) : « C'est 1 − 5/6. Il faut aussi retirer p(X=2). » Indice : « Quelle est la somme des trois ? »
- ✗ « 1/36 » (C5) : « Tu as fait 2/12 × 2/12. Une rouge est déjà sortie. » Indice : « Au second tirage, combien de rouges, sur combien de boules ? »

**16. `bac-variance`, Q** · question 2 (0,5 + 0,75)
- Scène : la loi 55/66, 10/66, 1/66 ; E(X) = 13/11 ; E(X²) = 104/66 = 52/33.
- Texte : « « Calculer $E(X^2)$ ,et en déduire la valeur de la variance $V(X)$ » » « E(X²) = 52/33 est fait. » « Quelle ligne termine ? »
- ✓ « 52/33 − (13/11)² » : « Oui : 572/363 − 507/363 = 65/363. »
- ✗ « 52/33 − 13/11 » : « Il faut le carré de l'espérance. » Indice : « La moyenne des carrés, moins quoi ? »
- ✗ « (52/33)² − (13/11)² » : « E(X²) est déjà une moyenne de carrés. » Indice : « Qu'est-ce qui est déjà au carré ? »
- Après : « E(X) = (55 + 20 + 3)/66 = 78/66 = 13/11. »

**17. `bac-f`, Q** · le sujet ne le demande pas : on prolonge
- Scène : `escalier` vide, la loi au-dessus.
- Texte : « Le sujet s'arrête là. Le cadre demande aussi F. » « Loi de X : 55/66, 10/66, 1/66. » « Que vaut F sur [2 ; 3[ ? »
- ✓ « 65/66 » : « Oui : 55/66 + 10/66. Puis F vaut 1 dès x = 3. »
- ✗ « 10/66 » (C3) : « C'est la marche en 2. » Indice : « Ajoute toutes les colonnes dépassées. »
- ✗ « 1/66 » (C3) : « C'est ce qui reste à monter. » Indice : « Ajoute toutes les colonnes dépassées. »

**18. `seul-suite`, Q** · tag « Sciences mathématiques, 2019 rattrapage » · question 1 (1)
- Scène : l'énoncé, mot pour mot : « Une urne contient $n$ boules numérotées de $1$ à $n$ ($n\in\mathbb N^*$, $n\ge3$). On retire, sans remise, l'une après l'autre toutes les boules de cette urne. Toutes les boules sont indiscernables au toucher. »
- Texte : « « Quelle est la probabilité pour que les boules 1, 2 et 3 sortent consécutivement et dans cet ordre ? » » « Il y a n! ordres. » « Combien conviennent ? »
- ✓ « (n−2)! » : « Oui : 1, 2, 3 forment un bloc. Ce bloc et les n−3 autres boules : n−2 objets à ranger. »
- ✗ « (n−3)! » (C7) : « C'est ranger les autres boules quand le bloc est au début. Il peut être ailleurs. » Indice : « Combien d'objets ranges-tu si 1, 2, 3 est un seul bloc ? »
- ✗ « 3! × (n−2)! » (C7) : « Tu laisses le bloc changer d'ordre. Il doit rester 1, 2, 3. » Indice : « Dans quel ordre doivent-elles sortir ? »
- Après : « p = (n−2)!/n! = 1/(n(n−1)). Contrôle : n = 3 donne 1/6. »

**19. `seul-ordre`, Q** · question 2 (1)
- Scène : une rangée de n places ; trois places quelconques encadrées, vides.
- Texte : « « Calculer la probabilité que les boules 1, 2 et 3 sortent dans cet ordre (consécutivement ou pas) ? » » « Que trouves-tu ? »
- ✓ « 1/6 » : « Oui : à trois places données, les boules 1, 2, 3 se rangent de 6 façons, également probables. Une seule convient, quel que soit n. »
- ✗ « 1/(n(n−1)) » (C7) : « C'est la question d'avant : consécutivement. » Indice : « Fixe les trois places. Combien d'ordres pour 1, 2 et 3 ? »
- ✗ « 1/3 » (C7) : « Trois boules, mais six ordres. » Indice : « Écris les ordres de 1, 2 et 3. »

**20. `seul-rang`, Q** · question 3 (1)
- Scène : la rangée de n places ; la place k marquée.
- Texte : « « On considère la variable aléatoire $X_n$ égale au nombre de tirages nécessaire pour obtenir les boules 1, 2 et 3. » » « X_n = k : la dernière des trois sort au tirage k. » « Les trois places forment un choix parmi $C_n^3$. Combien conviennent ? »
- ✓ « $C_{k-1}^2$ » : « Oui : une place est k, les deux autres sont avant. Et k va de 3 à n. »
- ✗ « $C_k^3$ » (C1) : « Tu as choisi trois places jusqu'à k. Aucune n'est forcément k : c'est X_n ≤ k. » Indice : « La place k doit-elle être prise ? »
- ✗ « $C_{k-1}^3$ » (C7) : « Tes trois places sont avant k : on aurait fini plus tôt. » Indice : « Combien de places restent à choisir avant k ? »
- Après : « $p(X_n=k) = \dfrac{C_{k-1}^2}{C_n^3} = \dfrac{3(k-1)(k-2)}{n(n-1)(n-2)}$. Et le leurre $C_k^3/C_n^3$, c'est la fonction de répartition F(k). »

**21. `seul-frequence`, Q** · tag « Sciences mathématiques, 2018 rattrapage » · question 2 (1)
- Scène : l'énoncé, mot pour mot : « On lance 10 fois de suite une pièce de monnaie parfaitement équilibrée. On désigne par $X$ la variable aléatoire égale à la fréquence d'apparition de la face « pile ». ( le nombre de fois d'apparition de la face « pile » divisé par 10) »
- Texte : « « Quelle est la probabilité de l'évènement : $X$ supérieur ou égale à $\frac{9}{10}$ ? » » « Que trouves-tu ? »
- ✓ « 11/1024 » : « Oui : 9 ou 10 piles, donc 10 + 1 chemins sur 2¹⁰. »
- ✗ « 10/1024 » : « Tu n'as gardé que 9 piles. Dix piles conviennent aussi. » Indice : « Quels nombres de piles donnent X ≥ 9/10 ? »
- ✗ « 1/1024 » : « C'est dix piles seulement. » Indice : « Quels nombres de piles donnent X ≥ 9/10 ? »
- Après : « 10X suit la loi binomiale, pas X. Traduis d'abord en nombre de piles : p(X = 1/2) = $C_{10}^5$/2¹⁰ = 252/1024 = 63/256. »

### Partie 4. Bilan

**22. `fin`**
- Trois lignes : « F(x) : tout ce qui est au plus égal à x. » · « La marche est la probabilité, la hauteur est la somme. » · « Avec n : compte comme avec 5, puis teste n = 3. »
- Une phrase d'honnêteté : « La fonction de répartition est au programme ; nous ne l'avons trouvée dans aucun des sujets de rattrapage lus, de 2010 à 2025. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | F(x) confondue avec p(X = x) | `entre` | `savoir`, `rappel`, `seul-rang` | G1 |
| C2 | F tracée comme une courbe continue | `entre` | `cote`, `rappel` | G1 |
| C3 | La marche prise pour la hauteur | `saut` | `crochets`, `lire`, `difference`, `bac-f` | G1, G2 |
| C4 | Le point plein du mauvais côté | `cote` | `crochets` | G1 |
| C5 | Avec n, oublier la boule sortie ou les autres couleurs | `n-boules` | `bac-trois` | G3 |
| C6 | Valeurs d'un tirage « jusqu'à » mal listées | `bac-geste` | `bac-trois` | G4 |
| C7 | Un bloc, un ordre et des places confondus | `seul-suite` | `seul-ordre`, `seul-rang` | G3 |

## 6. Au bac

- **Commenté** : 2010 R, exercice 3 (3 points), prolongé par F.
- **Mené par l'élève** : 2019 R, exercice 2, entier (3 points) ; 2018 R, exercice 3, question 2.
- **Dans les exercices** : 2013 R (I et II), 2016 R, 2018 R question 1, par la forme seulement.
- Pas de calculatrice : chaque fraction se simplifie avant de multiplier ; un outil n'en propose jamais une.

## 7. Exercices générés (`exercices/probabilites-sm.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `repartition` | 1 | sm 2.3.6 | Une loi à 3 ou 4 valeurs, écarts inégaux : F en un point, entre deux valeurs, sur un intervalle ; choisir le bon escalier | C1, C2, C3, C4 |
| G2 `de-F-a-la-loi` | 2 | sm 2.3.6 | Un escalier : p(X = a), p(a < X ≤ b), E(X) | hauteur prise pour marche (C3) |
| G3 `avec-n` | 2 | sm 2.3.1 | Urne à n boules : une probabilité en n, sa valeur pour n = 3, sa limite | C5, C7 |
| G4 `type-bac` | 3 | sm 2.3.5, 2.3.7 | Forme de 2010 R (jusqu'à) ou de 2018 R (fréquence) : valeurs, loi, E, V, puis F | C6 ; E(X²) − E(X) ; X prise pour binomiale au lieu de nX |

Rejets : deux marches de même hauteur dans G2 ; valeurs régulièrement espacées dans la moitié des tirages de G1 au plus ; dénominateur au-dessus de 1 100. Les formules de G3 sont comparées à l'énumération pour n de 3 à 7.

## 8. Contrôles, points non sourcés

**Recalculé par script** : F : 1/10, 7/10, 1 ; 1/4, 3/4, 1 ; n = 3 : 6/20 et 9/25 ; n = 1 000 : 0,9960 des deux côtés ; 2010 R : 5/6, 5/33, 1/66, 13/11, 52/33, 65/363, 65/66 ; 2019 R énuméré de n = 3 à 7 ; 2018 R : 63/256, 11/1024.

**La définition de F.** Un [cours marocain de 2ᵉ Bac SM](https://www.alloschool.com/element/136058/pdf) (AlloSchool, partie 6-4, définition 15) écrit F(x) = P(X ≤ x) [S]. La bible laissait la convention ouverte (B4). Aucun document officiel ni sujet lu ne la fixe **[À VÉRIFIER]** : l'étape `cote` dit quoi faire si l'énoncé en donne une autre.

**Points ouverts.**
- Les sujets 2015 R et 2017 R ne sont pas transcrits au sas : seuls leurs résultats ont été recalculés. À transcrire avant d'en faire un gabarit.
- Une place d'histoire : aucune. La leçon est courte, et rien de sourcé ne sert l'idée.

**Dans `pilotes.ts`** : `{ cle: "probabilites-sm", matiere: "maths", chapitre: "probabilites-conditionnelles", titre: "Compléments pour les SM", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `fonction-de-repartition`, `continue-a-droite` (« pour aller plus loin »), `factorielle` (reprise).
