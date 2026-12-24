# Probabilités, compléments pour les SM : plan v3 (`probabilites-sm`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 4 sur 4 des probabilités, sur le modèle de `complexes-4` (ADR 0052) :
> ce qui n'est qu'au cadre SM vit dans sa propre leçon. Le découpage est dans [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§4, §5).
> Les textes d'écran sont des propositions à polir ; les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : le sas `_incoming/maths-probabilites-espace-2010-2025.md` (SM 2010 R, 2018 R, 2019 R ; second lecteur à passer).

**24 étapes**, « Vérifie » en 9ᵉ (38 %). Quatre gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sm 2.3.6` (p. 5) « Déterminer et représenter la fonction de répartition. » | `savoir` à `rappel`, `bac-f` | G1, G2 |
| `sm 2.3.1` (p. 5) « Utiliser le modèle combinatoire adéquat suivant la situation étudiée. » | `n-boules`, `ranger`, `bloc`, `seul-suite`, `seul-ordre`, `seul-rang` | G3 |
| `sm 2.3.5` (p. 5) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses divers paramètres. » | `bac-geste` à `bac-carres`, `seul-traduire`, `seul-rang`, `seul-valeurs` | G4 |
| `sm 2.3.7` (p. 5) « Reconnaitre la loi binomiale et l'appliquer dans des situations probabilistes. » | `seul-frequence` | G4 |

Le paramètre n, la fréquence, le calcul à la main ne sont pas dans le texte du cadre : ils viennent des sujets (2019 R, 2018 R, page 1 des sujets depuis 2015 R) [DÉDUIT].

### 1.2 Hors de cette leçon
- Tout ce que les leçons 1 à 3 enseignent déjà : tirages, conditionnelle, loi, espérance, binomiale.
- Les propriétés générales de F (continuité à droite, limites) : une fiche, « pour aller plus loin ».
- La limite d'une probabilité quand n grandit : ni au cadre des probabilités, ni dans les sujets lus.
- La conditionnelle des sujets SM (4 points sur 19) : leçon 2, G6, variante SM.
- L'inégalité de Bienaymé-Tchebychev, la loi des grands nombres : hors du cadre.

### 1.3 Honnêteté sur le poids
La fonction de répartition est au cadre et n'est tombée dans **aucun** des 7 exercices SM de probabilités lus (2014 R n'est pas ouvert). Aucune session normale lue n'a de probabilités. La leçon le dit à l'élève en une phrase (`fin`) : à savoir faire, pas à craindre.

## 2. La chaîne des idées

1. **Jusqu'à x.** Au lieu de « combien vaut X ? », « X a-t-elle déjà été rangée quand j'arrive à x ? ».
2. **Un escalier.** Entre deux valeurs, rien ne s'ajoute : la marche est plate. À une valeur, on monte de sa probabilité.
3. **Le bon côté.** La valeur au saut est celle du haut.
4. **À l'envers.** Des marches, on retrouve la loi.
5. **Une lettre à la place d'un nombre.** On range cinq boules, puis n.
6. **La copie.** 2010 rattrapage commenté, avec sa fonction de répartition ; 2019 et 2018 rattrapage, que l'élève mène.

## 3. La figure-clé : les colonnes deviennent un escalier

| Scène | Copiée de | Sert à |
|---|---|---|
| `escalier` | `courbe` (`tvi-scenes-a.js`) : segments, points pleins, cercles vides, graduations | `au-plus` à `difference`, `bac-f` |
| `loi` | la scène de la leçon 3 (`poly`, mode bâtons), au-dessus de `escalier`, même axe | les mêmes : deux vues liées (M2) |
| `urne` | `des` (`radioactivite-scenes-b.js`) | `n-boules`, `ranger`, `bloc`, `bac-geste`, `seul-suite` à `seul-rang` |
| `table` | `table` (`biometrie-scenes-b.js`) | `rappel`, `bac-copie` à `bac-carres`, `seul-valeurs`, `seul-frequence` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

`escalier`, paramètres : `x` (le curseur, glissé par l'élève), `mont` (0 à 1 : l'escalier se trace jusqu'à x), `pts` (0 : aucun cercle ; 1 : pleins et vides), `lab` (les hauteurs écrites).
**Le geste** : l'élève fait glisser x. En haut, les colonnes déjà dépassées se remplissent ; en bas, la hauteur est leur somme.
**Garde (M9)** : l'escalier ne se trace que derrière x, et x ne dépasse pas ce que l'étape a déjà montré ; `pts` 0 avant `cote`, et aucune hauteur écrite à `cote`.
**Mouvement réduit** : l'état final. **À 390 px** : trois marches, quatre au plus. À `bac-f`, la dernière marche (1/66) est trop petite pour l'œil : une loupe la montre, dite telle.

**Outils** (`probabilites-sm-outils.js`) : `rep(loi, x)` ; les formules en n sont vérifiées par énumération pour n de 3 à 7.

## 4. Les 24 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation ; M = manipulation. ✓ la bonne ; C1 à C8 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `loi` : 0 : 1/10 ; 1 : 6/10 ; 2 : 3/10.
- Texte : « Deux boules tirées parmi trois rouges et deux blanches. » « X est le nombre de rouges. Voici sa loi. » « Que vaut p(X ≤ 1) ? »
- ✓ « 7/10 » : « Oui : X vaut 0 ou 1, donc 1/10 + 6/10. »
- ✗ « 6/10 » (C1) : « C'est p(X = 1). Zéro est aussi plus petit que 1. » Indice : « Quelles valeurs sont au plus égales à 1 ? »
- ✗ « 1/10 » : « C'est p(X < 1). Le signe ≤ garde aussi 1. » Indice : « La valeur 1 convient-elle ? »

### Partie 1. Jusqu'à x

**2. `au-plus`, P** · figure-clé, geste de l'élève après la réponse (`ctl: glisser`)
- Scène : `loi` en haut : 1/10, 6/10, 3/10 au-dessus de 0, 1, 2 ; `escalier` en bas, vide ; x à −1.
- Texte : « On avance le long de l'axe, de gauche à droite. » « On ramasse chaque colonne dépassée. » « Arrivé à x = 0,5, combien a-t-on ramassé ? »
- « 0 » (C1) : « C'est la probabilité que X soit **égale** à 0,5. Mais la colonne de 0 est déjà ramassée. »
- « 1/10 » (`vrai`) : « Oui : la colonne de 0, et rien d'autre avant 1. »
- « 4/10 » (C2) : « Tu as tracé une pente, à mi-chemin entre 1/10 et 7/10. Aucune colonne n'est entre 0 et 1. »
- Après : l'élève glisse x de −1 à 1,9 : la hauteur ne change qu'en 0 et en 1. « F(x) = p(X ≤ x) : la **fonction de répartition** de X. »

**3. `saut`, Q**
- Scène : l'escalier jusqu'à 1,9, tracé par l'élève ; seule hauteur écrite : 7/10.
- Texte : « x arrive à 2. » « F va monter d'un coup. » « De combien ? »
- ✓ « 3/10 » : « Oui : la hauteur de la marche est p(X = 2). F atteint 1. »
- ✗ « 1 » (C3) : « 1 est la hauteur atteinte, pas la marche. » Indice : « De quelle hauteur part-on ? »
- ✗ « 6/10 » (C3) : « C'est la marche d'avant, en x = 1. » Indice : « Quelle colonne vient de s'ajouter ? »
- Après : « **Le saut en a est égal à p(X = a).** Avant la première valeur, F vaut 0. Après la dernière, F vaut 1. »

**4. `cote`, Q**
- Scène : l'escalier d'une autre variable Y ; en x = 3, un saut ; deux points sans remplissage, l'un en bas, l'autre en haut ; aucune hauteur écrite.
- Texte : « Voici la fonction de répartition d'une autre variable, Y. » « En x = 3, elle saute. » « Lequel des deux points appartient à la courbe ? »
- ✓ « Celui du haut » : « Oui : Y ≤ 3 contient la valeur 3. Sa colonne est ramassée. »
- ✗ « Celui du bas » (C4) : « C'est la hauteur juste avant 3. En 3, la colonne compte. » Indice : « La valeur 3 compte-t-elle dans Y ≤ 3 ? »
- ✗ « Les deux » (C2) : « Une fonction n'a qu'une valeur en un point. » Indice : « F(3) est un seul nombre. Lequel ? »
- Après : pleins en haut, vides en bas.

**5. `crochets`, D, l'élève choisit la ligne**
- Scène : l'escalier de X et ses points ; une copie : « F(x) = 0 si x < 0 », puis une ligne vide.
- Texte : « On écrit la fonction de répartition de X par morceaux. » « Quelle est la ligne suivante ? »
- ✓ « F(x) = 1/10 si 0 ≤ x < 1 » : « Oui : 0 est compris, 1 ne l'est pas encore. »
- ✗ « F(x) = 1/10 si 0 < x ≤ 1 » (C4) : « En x = 1, F vaut déjà 7/10. » Indice : « De quel côté est le point plein ? »
- ✗ « F(x) = 1/10 si x = 0 » (C1) : « F garde cette hauteur sur tout le palier, pas en un seul point. » Indice : « Que vaut F(1/2) ? »
- Après : « F(x) = 7/10 si 1 ≤ x < 2 ; F(x) = 1 si x ≥ 2. » « « 0 ≤ x < 1 » s'écrit aussi « sur [0 ; 1[ ». »

**6. `representer`, M (`ctl: points`)**
- Scène : un repère vide ; une loi : −1 : 1/4 ; 0 : 1/2 ; 2 : 1/4.
- Texte : « À toi de représenter F. » « Pose les deux bouts de chaque palier, et choisis : plein ou vide. » « Prolonge ensuite à gauche et à droite. »
- Attendu : 0 avant −1 ; palier 1/4 de (−1, plein) à (0, vide) ; palier 3/4 de (0, plein) à (2, vide) ; 1 à partir de (2, plein).
- Retours : (0 ; 1/2) ou (2 ; 1/4) posé, « C'est la marche. À quelle hauteur arrive-t-on ? » ; un bout en x = 1, « X ne prend pas la valeur 1 : aucune marche ici. » ; plein à droite, « En ce point, la colonne suivante est déjà ramassée. » ; rien à gauche ou à droite, « Que vaut F avant la première valeur ? Après la dernière ? »
- Après : l'escalier entier. L'échelle respecte l'écart entre 0 et 2.

**7. `lire`, Q**
- Scène : un escalier seul, sans sa loi : 0, puis 0,2 en x = 1, puis 0,7 en x = 3, puis 1 en x = 4.
- Texte : « On te donne F. On cherche la loi. » « Que vaut p(X = 3) ? »
- ✓ « 0,5 » : « Oui : la marche en 3 va de 0,2 à 0,7. »
- ✗ « 0,7 » (C3) : « C'est F(3) = p(X ≤ 3). La valeur 1 y est aussi. » Indice : « Mesure la marche, pas la hauteur. »
- ✗ « 0,3 » : « C'est la marche en 4. » Indice : « Place-toi en x = 3. »

**8. `difference`, Q**
- Scène : le même escalier.
- Texte : « On cherche p(1 < X ≤ 4). » « Avec F seulement. » « Quel calcul ? »
- ✓ « F(4) − F(1) » : « Oui : 1 − 0,2 = 0,8. On retire tout ce qui est au plus égal à 1. »
- ✗ « F(4) − F(3) » (C3) : « Cela ne garde que la valeur 4. La valeur 3 convient aussi. » Indice : « Quelles valeurs de X conviennent ? »
- ✗ « F(4) » : « Tu as gardé la valeur 1. Ici, X est plus grand que 1. » Indice : « Quelles valeurs de X conviennent ? »
- Après : « Avec 1 ≤ X ≤ 4, la valeur 1 compte aussi : on trouve 1. Regarde toujours le premier signe. »

**9. `rappel`, Q, « Vérifie »**
- Scène : `table` : un dé à six faces ; Y est le nombre lu.
- Texte : « Pause. Sans regarder en arrière. » « F est la fonction de répartition de Y. » « Que vaut F(4) ? »
- ✓ « 4/6 » : « Oui : 1, 2, 3 et 4 sont au plus égaux à 4. »
- ✗ « 1/6 » (C1) : « C'est p(Y = 4), la marche. » Indice : « Quelles faces F(4) compte-t-elle ? »
- ✗ « 3/6 » (C4) : « Tu t'arrêtes avant 4. Le signe ≤ garde 4. » Indice : « Quelles faces F(4) compte-t-elle ? »

### Partie 2. Une lettre à la place d'un nombre

**10. `n-boules`, Q**
- Scène : `urne` : n boules blanches (points de suspension), deux noires.
- Texte : « Une urne : n boules blanches (n ≥ 2) et deux noires, indiscernables au toucher. » « On tire deux boules, l'une après l'autre, sans remise. » « Quelle est la probabilité d'avoir deux blanches ? »
- ✓ « $\frac{n(n-1)}{(n+2)(n+1)}$ » : « Oui : n + 2 boules, puis n + 1. »
- ✗ « $\frac{n^2}{(n+2)^2}$ » (C5) : « C'est avec remise. » Indice : « Combien de blanches reste-t-il au second tirage ? »
- ✗ « $\frac{n(n-1)}{(n+2)^2}$ » (C5) : « Tu as retiré la blanche en haut, pas en bas. » Indice : « Combien de boules en tout au second tirage ? »
- Après : « Contrôle avec un petit nombre : n = 3 donne 6/20 = 3/10, la valeur de la leçon 1. **Teste toujours ta formule sur un cas que tu connais.** »

**11. `ranger`, Q**
- Scène : `urne` : cinq boules numérotées de 1 à 5 ; cinq cases vides.
- Texte : « Cinq boules numérotées de 1 à 5. » « On les tire toutes, l'une après l'autre, sans remise. » « Combien d'ordres de sortie ? »
- ✓ « 5! = 120 » : « Oui : 5 choix, puis 4, 3, 2 et 1. »
- ✗ « 5⁵ = 3125 » (C5) : « C'est avec remise. Une boule sortie ne revient pas. » Indice : « Combien de boules reste-t-il après la première ? »
- ✗ « $C_5^5$ = 1 » : « Une seule poignée de cinq, oui. Mais ici, l'ordre compte. » Indice : « 1, 2, 3, 4, 5 et 5, 4, 3, 2, 1 : même tirage ? »

**12. `bloc`, Q, geste de l'élève (`ctl: glisser`)**
- Scène : les cinq boules en ligne ; 1, 2, 3 sont attachées ; l'élève déplace le bloc entre 4 et 5.
- Texte : « On veut 1, 2 et 3 à la suite, dans cet ordre. » « Déplace le bloc. » « Combien d'ordres de sortie conviennent, sur les 120 ? »
- ✓ « 3! = 6 » : « Oui : trois objets à ranger, le bloc, la boule 4 et la boule 5. »
- ✗ « 2! = 2 » (C7) : « C'est quand le bloc sort en premier. Il peut aussi être au milieu ou à la fin. » Indice : « Où peut se placer le bloc ? »
- ✗ « 3! × 3! = 36 » (C7) : « Tu laisses 1, 2, 3 changer d'ordre dans le bloc. » Indice : « Dans quel ordre 1, 2 et 3 doivent-elles sortir ? »

### Partie 3. Au bac : à toi (sans calculatrice)

**13. `bac-geste`, Q** · tag « Sciences mathématiques, 2010 rattrapage »
- Scène : l'énoncé, mot pour mot : « Une urne contient 10 boules blanches et deux boules rouges. On extrait les boules de l'urne l'une après l'autre et sans remise jusqu'à l'obtention pour la première fois d'une boule blanche, puis on arrête l'expérience. Soit X la variable aléatoire égale au nombre de boule tirée . »
- Texte : « Cet exercice vaut 3 points. » « « Déterminer l'ensemble des valeurs prises par X » » « Que réponds-tu ? »
- ✓ « {1 ; 2 ; 3} » : « Oui : au pire, les deux rouges sortent d'abord, et la troisième est blanche. »
- ✗ « {1 ; 2 ; … ; 12} » (C6) : « On s'arrête à la première blanche. Combien de rouges peuvent sortir avant ? » Indice : « Écris le tirage le plus long possible. »
- ✗ « {0 ; 1 ; 2} » (C6) : « C'est le nombre de rouges tirées. X compte la blanche aussi. » Indice : « Si la première est blanche, combien de tirages ? »

**14. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · questions 1 b) et 1 c) (1)
- Scène : la copie s'écrit ; à droite, la raison ; la ligne de p(X=2) est vide.
- Texte : « « Montrer que : $p[X=2]=\frac{5}{33}$ » » « X = 2 : une rouge, puis une blanche. » « Quelle ligne écris-tu ? » (le sujet écrit p[X=2] ; la leçon, p(X=2) : c'est pareil)
- Lignes : « p(X=1) = 10/12 = 5/6 » ; **la ligne à choisir** ; « = 1/6 × 10/11 = 5/33 » (simplifier avant de multiplier : pas de calculatrice).
- ✓ « p(X=2) = 2/12 × 10/11 » : « Oui : après une rouge, il reste onze boules, dont dix blanches. »
- ✗ « p(X=2) = 2/12 × 10/12 » (C5) : « La rouge n'est pas remise : il reste onze boules. » Indice : « Combien de boules au second tirage ? »
- ✗ « p(X=2) = 2/12 + 10/11 » : « Le long d'un chemin, on multiplie. Ici, la somme dépasse 1. » Indice : « Une rouge **puis** une blanche : quelle opération ? »

**15. `bac-trois`, Q** · question 1 d) (0,5)
- Scène : p(X=1) = 5/6, p(X=2) = 5/33.
- Texte : « « calculer la probabilité de l'événement $[X=3]$ » » « Deux méthodes sont possibles. » « Que trouves-tu ? »
- ✓ « 1/66 » : « Oui : 2/12 × 1/11 × 1. Ou 1 − 55/66 − 10/66. »
- ✗ « 1/6 » : « C'est 1 − 5/6. Il faut aussi retirer p(X=2). » Indice : « Quelle est la somme des trois ? »
- ✗ « 1/36 » (C5) : « Tu as fait 2/12 × 2/12. Une rouge est déjà sortie. » Indice : « Au second tirage, combien de rouges, sur combien de boules ? »

**16. `bac-carres`, Q** · question 2 (0,5 + 0,75)
- Scène : `table` : la loi 55/66, 10/66, 1/66 ; deux lignes commentées : « E(X) = (1 × 55 + 2 × 10 + 3 × 1)/66 = 78/66 » ; « = 13/11, la valeur demandée au 2) a- ».
- Texte : « « Calculer $E(X^2)$ ,et en déduire la valeur de la variance $V(X)$ de la variable aléatoire X . » » « Commence par $E(X^2)$. Que trouves-tu ? »
- ✓ « 104/66 » : « Oui : (1 × 55 + 4 × 10 + 9 × 1)/66. »
- ✗ « 78/66 » : « C'est E(X). Les valeurs ne sont pas au carré. » Indice : « Quelle ligne ajoutes-tu au tableau ? »
- ✗ « 169/121 » : « C'est le carré de E(X). On veut la moyenne des carrés. » Indice : « Quelle ligne ajoutes-tu au tableau ? »
- Après : « V(X) = 52/33 − 169/121 = 572/363 − 507/363 = 65/363. »

**17. `bac-f`, Q** · le sujet ne le demande pas : on prolonge
- Scène : `escalier` vide, la loi au-dessus.
- Texte : « Le sujet s'arrête là. Le cadre demande aussi F. » « Loi de X : 55/66, 10/66, 1/66. » « Que vaut F sur [2 ; 3[ ? »
- ✓ « 65/66 » : « Oui : 55/66 + 10/66. Puis F vaut 1 dès x = 3. »
- ✗ « 10/66 » (C3) : « C'est la marche en 2. » Indice : « Ajoute toutes les colonnes dépassées. »
- ✗ « 1/66 » (C3) : « C'est ce qui reste à monter. » Indice : « Ajoute toutes les colonnes dépassées. »
- Après, la rédaction entière : « F(x) = 0 si x < 1 ; 55/66 si 1 ≤ x < 2 ; 65/66 si 2 ≤ x < 3 ; 1 si x ≥ 3. »

**18. `seul-suite`, Q** · tag « Sciences mathématiques, 2019 rattrapage » · question 1 (1)
- Scène : l'énoncé, mot pour mot : « Une urne contient $n$ boules numérotées de $1$ à $n$ ($n\in\mathbb N^*$, $n\ge3$). On retire, sans remise, l'une après l'autre toutes les boules de cette urne. Toutes les boules sont indiscernables au toucher. »
- Texte : « « Quelle est la probabilité pour que les boules 1, 2 et 3 sortent consécutivement et dans cet ordre ? » » « Il y a n! ordres. » « Combien conviennent ? »
- ✓ « (n−2)! » : « Oui : 1, 2, 3 forment un bloc. Ce bloc et les n−3 autres boules : n−2 objets à ranger. »
- ✗ « (n−3)! » (C7) : « C'est ranger les autres boules quand le bloc est au début. Il peut être ailleurs. » Indice : « Refais le raisonnement des cinq boules, avec n. »
- ✗ « 3! × (n−2)! » (C7) : « Tu laisses le bloc changer d'ordre. Il doit rester 1, 2, 3. » Indice : « Dans quel ordre doivent-elles sortir ? »
- Après : « p = (n−2)!/n! = 1/(n(n−1)). Contrôle : n = 4 donne 2/24 = 1/12. Avec n = 3, la réponse fausse (n−3)! donnait aussi 1/6 : **teste un petit n, mais pas le plus petit**. »

**19. `seul-ordre`, Q** · question 2 (1)
- Scène : une rangée de n places, vides.
- Texte : « « Calculer la probabilité que les boules 1, 2 et 3 sortent dans cet ordre (consécutivement ou pas) ? » » « Que trouves-tu ? »
- ✓ « 1/6 » : « Oui : à trois places données, les boules 1, 2, 3 se rangent de 6 façons, également probables. Une seule convient, quel que soit n. »
- ✗ « 1/(n(n−1)) » (C7) : « C'est la question d'avant : consécutivement. » Indice : « Échange les boules 1 et 2 dans un tirage : a-t-il la même chance ? »
- ✗ « 1/3 » (C7) : « Trois boules, mais six ordres. » Indice : « Écris les ordres de 1, 2 et 3. »
- Après : trois places quelconques s'encadrent, et les six ordres y défilent.

**20. `seul-traduire`, Q** · question 3 (1), premier pas
- Scène : la rangée de n places ; la place k marquée.
- Texte : « « On considère la variable aléatoire $X_n$ égale au nombre de tirages nécessaire pour obtenir les boules 1, 2 et 3. Déterminer la loi de probabilité de $X_n$ . » » « Que veut dire X_n = k ? »
- ✓ « La dernière des trois sort au tirage k » : « Oui : deux sont sorties avant, la troisième sort juste en k. »
- ✗ « Les trois sont sorties au tirage k ou avant » (C1) : « C'est X_n ≤ k : on a pu finir plus tôt. » Indice : « Au tirage k − 1, avait-on déjà fini ? »
- ✗ « Les trois sont sorties avant le tirage k » (C1) : « Alors on avait déjà fini : X_n est plus petit que k. » Indice : « Au tirage k − 1, avait-on déjà fini ? »
- Après : « Les valeurs : 3 au plus tôt, n au plus tard. X_n prend les valeurs 3, 4, …, n. »

**21. `seul-rang`, Q** · question 3, fin
- Scène : la rangée de n places ; la place k marquée.
- Texte : « Les boules 1, 2 et 3 occupent trois places parmi n : $C_n^3$ choix, de même chance. » « Combien de ces choix donnent X_n = k ? »
- ✓ « $C_{k-1}^2$ » : « Oui : une place est k, les deux autres sont avant. »
- ✗ « $C_k^3$ » (C1) : « Tu as choisi trois places jusqu'à k. Aucune n'est forcément k : c'est X_n ≤ k. » Indice : « La place k doit-elle être prise ? »
- ✗ « $C_{k-1}^3$ » (C7) : « Tes trois places sont avant k : on aurait fini plus tôt. » Indice : « La place k doit-elle être prise ? »
- Après : « $p(X_n=k) = \dfrac{C_{k-1}^2}{C_n^3} = \dfrac{3(k-1)(k-2)}{n(n-1)(n-2)}$. Contrôle : n = 4 et k = 4 donnent 3/4. » « Et $C_k^3/C_n^3$, c'est p(X_n ≤ k) : la fonction de répartition, F(k). »

**22. `seul-valeurs`, Q** · tag « Sciences mathématiques, 2018 rattrapage » · question 1 a) (1)
- Scène : l'énoncé, mot pour mot : « On lance 10 fois de suite une pièce de monnaie parfaitement équilibrée. On désigne par $X$ la variable aléatoire égale à la fréquence d'apparition de la face « pile ». ( le nombre de fois d'apparition de la face « pile » divisé par 10) »
- Texte : « « Déterminer les valeurs prise par $X$ » » « Que réponds-tu ? »
- ✓ « 0 ; 1/10 ; 2/10 ; … ; 1 » : « Oui : le nombre de piles va de 0 à 10, et on divise par 10. »
- ✗ « 0 ; 1 ; 2 ; … ; 10 » (C8) : « C'est le nombre de piles. X est ce nombre divisé par 10. » Indice : « Avec 3 piles, que vaut X ? »
- ✗ « 0 et 1 » (C8) : « C'est pour un seul lancer. » Indice : « Avec 3 piles, que vaut X ? »
- Après : « C'est 10X qui suit la loi binomiale, avec n = 10 et p = 1/2. » « Question 1 b) (1) : $[X=\frac12]$, c'est 5 piles : $C_{10}^5/2^{10}$ = 252/1024 = 63/256. »

**23. `seul-frequence`, Q** · question 2 (1)
- Scène : l'énoncé ; « 10X : nombre de piles, n = 10, p = 1/2 ».
- Texte : « « Quelle est la probabilité de l'évènement : $X$ supérieur ou égale à $\frac{9}{10}$ ? » » « Que trouves-tu ? »
- ✓ « 11/1024 » : « Oui : 9 ou 10 piles, donc 10 + 1 chemins sur 2¹⁰. »
- ✗ « 10/1024 » : « Tu n'as gardé que 9 piles. Dix piles conviennent aussi. » Indice : « Quels nombres de piles donnent X ≥ 9/10 ? »
- ✗ « 1/1024 » : « C'est dix piles seulement. » Indice : « Quels nombres de piles donnent X ≥ 9/10 ? »

### Partie 4. Bilan

**24. `fin`**
- Trois lignes : « F(x) : tout ce qui est au plus égal à x. » · « La marche est la probabilité, la hauteur est la somme. » · « Avec n : compte comme avec 5, puis teste un petit n, pas le plus petit. »
- Une phrase d'honnêteté : « La fonction de répartition est au programme ; nous ne l'avons trouvée dans aucun des 7 exercices de probabilités SM que nous avons lus (2010 à 2019). »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | F(x) confondue avec p(X = x) | `au-plus` | `savoir`, `crochets`, `rappel`, `seul-traduire`, `seul-rang` | G1 |
| C2 | F tracée comme une courbe continue | `au-plus` | `cote` | G1 |
| C3 | La marche prise pour la hauteur | `saut` | `representer`, `lire`, `difference`, `bac-f` | G1, G2 |
| C4 | Le point plein du mauvais côté | `cote` | `crochets`, `representer`, `rappel` | G1 |
| C5 | Avec n, oublier la boule sortie ou les autres couleurs | `n-boules` | `ranger`, `bac-copie`, `bac-trois` | G3 |
| C6 | Valeurs d'un tirage « jusqu'à » mal listées | `bac-geste` | | G4 |
| C7 | Un bloc, un ordre et des places confondus | `bloc` | `seul-suite`, `seul-ordre`, `seul-rang` | G3 |
| C8 | La fréquence prise pour le nombre de succès | `seul-valeurs` | | G4 |

## 6. Au bac

- **Commenté** : 2010 R, exercice 3 (3 points), prolongé par F.
- **Mené par l'élève** : 2019 R, exercice 2, entier (3 points) ; 2018 R, exercice 3, entier (3 points ; 1 b) est donnée en « Après »).
- **Ailleurs** : 2013 R (I) dans G4 de la leçon 3 ; 2013 R (II) et 2016 R dans G6 de la leçon 2, variantes SM.
- Pas de calculatrice (interdite, page 1 des sujets SM depuis 2015 R ; pour 2010, non vérifié) : chaque fraction se simplifie avant de multiplier ; un outil n'en propose jamais une.

## 7. Exercices générés (`exercices/probabilites-sm.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `repartition` | 1 | sm 2.3.6 | Une loi à 3 ou 4 valeurs, écarts inégaux : F en un point, entre deux valeurs, sur un intervalle ; choisir le bon escalier, demi-droites comprises | C1, C2, C3, C4 |
| G2 `de-F-a-la-loi` | 2 | sm 2.3.6 | Un escalier : p(X = a), p(a < X ≤ b), E(X) | hauteur prise pour marche (C3) |
| G3 `avec-n` | 2 | sm 2.3.1 | Urne à n boules : une probabilité en n, un bloc, un ordre ; sa valeur pour n = 4 | C5, C7 |
| G4 `type-bac` | 3 | sm 2.3.5, 2.3.7 | Forme de 2010 R (jusqu'à) ou de 2018 R (fréquence) : valeurs, loi, E, V, puis F | C6 ; E(X²) − E(X) ; X prise pour binomiale au lieu de nX |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre SM, 40/40/20 ; la séance tire selon ces poids.
Rejets : une valeur de contrôle où un leurre de G3 tombe juste ; deux marches de même hauteur dans G2 ; valeurs régulièrement espacées dans la moitié des tirages de G1 au plus ; dénominateur au-dessus de 1 100. Les formules de G3 sont comparées à l'énumération pour n de 3 à 7.

## 8. Contrôles, points non sourcés

**Recalculé par script** : F : 1/10, 7/10, 1 ; 1/4, 3/4, 1 ; n = 3 : 6/20 et 9/25 ; cinq boules : 120, 6 ; 2010 R : 5/6, 5/33, 1/66, 13/11, 52/33, 65/363, 65/66 ; pour n = 4 : 1/12, 1/6, 3/4 ; 2019 R énuméré de n = 3 à 7 ; 2018 R : 63/256, 11/1024.

**La définition de F.** Un [cours marocain de 2ᵉ Bac SM](https://www.alloschool.com/element/136058/pdf) (AlloSchool, partie 6-4, définition 15) écrit F(x) = P(X ≤ x) [S]. La bible laissait la convention ouverte (B4). Aucun document officiel ni sujet lu ne la fixe **[À VÉRIFIER]** : la fiche `fonction-de-repartition` dit quoi faire si l'énoncé en donne une autre (point plein en bas pour p(X < x)).

**Points ouverts.**
- 2010 R, 2018 R et 2019 R viennent du sas : un second lecteur avant la construction des étapes du bac.
- $C_n^p$ : même réserve que dans la leçon 1 (§8).
- Les sujets 2015 R et 2017 R ne sont pas transcrits au sas : seuls leurs résultats ont été recalculés. À transcrire avant d'en faire un gabarit.
- Une place d'histoire : aucune. La leçon est courte, et rien de sourcé ne sert l'idée.

**Dans `pilotes.ts`** : `{ cle: "probabilites-sm", matiere: "maths", chapitre: "probabilites-conditionnelles", titre: "Compléments pour les SM", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `fonction-de-repartition`, `continue-a-droite` (« pour aller plus loin »), `factorielle` (reprise).

## 9. Critiques traitées (24 décembre 2026)

Deux critiques indépendantes, pédagogie et fidélité au bac ; chaque constat vérifié avant d'être suivi.
- **Suivi, bloquants** : `cote` se recopiait (autre variable, sans hauteur) ; `au-plus` remplace `jusqua` et `entre`, le pari avant le geste et la définition après ; le contrôle « n = 3 » validait les réponses fausses de 2019 R (n = 4) ; `ranger` et `bloc` préparent 2019 R.
- **Suivi** : `grand-n` retirée (ni au cadre, ni dans les sujets, ni reprise) ; `representer` entière ; 2019 R question 3 citée en entier et en deux pas ; 2018 R question 1 a) rendue à l'élève, avec C8 ; E(X²) calculée par l'élève ; renvois vers les leçons 2 et 3 remis en ordre.
- **Suivi en partie** : 2010 R reprend l'expérience de 2023 R (leçon 3). On le garde comme exemple commenté : la variance et F y sont neuves, et c'est le seul sujet SM lu qui demande une variance.
