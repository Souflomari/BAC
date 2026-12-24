# Compter un tirage : plan v3 (`denombrement`, maths, toutes les filières)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 1 sur 4 des probabilités ; le découpage, les fréquences et les scènes
> disponibles sont dans [`demande-probabilites-espace.md`](demande-probabilites-espace.md). Les textes d'écran sont des propositions à polir ;
> les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture, aucun texte ne l'imprime.
> Sujets : `docs/sujets/maths/denombrement.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md` (second lecteur à passer).
> Leçon minée, non portée : `content/maths/denombrement/` (R1 à R7, conceptions `mc.math.maths_denombrement.*`).

**32 étapes**, « Vérifie » en 18ᵉ (56 %). Six gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.5.1` (p. 4) « Utiliser le modèle de dénombrement convenable selon la situation étudiée. » | `remise` à `tous`, `rappel`, `places`, `seul-total` | G1, G2 |
| `sm 2.3.1` (p. 5) « Utiliser le modèle combinatoire adéquat suivant la situation étudiée. » | les mêmes | G1, G2 |
| `sexp 2.5.2` (p. 4) « Calculer la probabilité de la réunion de deux évènements, de l'évènement contraire d'un évènement et de l'intersection de deux évènements. » | `proba` à `ou`, `contraire`, `au-moins`, `reunion`, tout le bac | G3 à G6 |
| `sm 2.3.2` (p. 5) « Calculer la probabilité de la réunion de deux événements, la probabilité de l'événement contraire d'un événement et la probabilité de l'intersection de deux événements. » | les mêmes | G3 à G6 |

### 1.2 Hors de cette leçon
- « Sachant que », l'arbre pondéré, l'indépendance : leçon 2. Les variables aléatoires : leçon 3. Le tirage à n boules : leçon 4 (SM).
- Le triangle de Pascal et la formule du binôme : ni le cadre ni les 23 exercices lus ne les demandent [DÉDUIT]. Une fiche, `triangle-pascal`.
- Les permutations avec répétition (anagrammes) : même raison. Aucune étape.

### 1.3 Ce que l'élève sait déjà
Une probabilité est un nombre entre 0 et 1 ; un dé a six issues également probables (`savoir` le teste). Un élève de SM a vu les combinaisons en 1ère (bible, B3) ;
un élève de PC ou de SVT, non. La leçon part donc de zéro, et l'élève de SM va vite : aucune étape ne lui est retirée.

## 2. La chaîne des idées

1. **Énigme.** Dix couleurs de soie, trois par pompon : combien de pompons ?
2. **Une grille.** Deux choix qui se suivent font une grille : lignes fois colonnes.
3. **Trois comptes sur la même grille.** Toutes les cases (avec remise) ; sans la diagonale (sans remise) ; la moitié (l'ordre ne compte pas).
4. **De deux à trois.** On multiplie encore. Puis on divise par le nombre de façons de ranger le même groupe.
5. **La probabilité** est une part de la grille. En haut et en bas, on compte de la même façon.
6. **Les mots.** « Et » multiplie, « ou » ajoute, « au moins » passe par le contraire.
7. **La copie.** 2019 normale commentée ; 2024 rattrapage, que l'élève mène ; un piège de 2022.

## 3. La figure-clé : une grille, trois comptes

Scène `grille` : copie adaptée de `rencontre` (`genetique-populations-scenes-a.js`). L'échiquier 2 × 2 devient une grille 5 × 5 ; la rencontre des gamètes devient celle du premier fil (ligne) et du second (colonne).

| Paramètre | Ce qu'il fait |
|---|---|
| `fill` | 0 à 25 : les cases se remplissent dans l'ordre ; une ligne à la fois quand l'étape le demande |
| `diag` | 0 à 1 : les cinq cases de la diagonale pâlissent et sortent |
| `pli` | 0 à 1 : la moitié sous la diagonale se rabat sur l'autre ; deux cases symétriques n'en font qu'une |
| `sel` | une case et sa symétrique, encadrées (l'élève touche une case) |
| `ev` | la liste des cases d'un événement, hachurées |
| `cpt` | 0 ou 1 : le compte écrit sous la grille |

**Le trajet** : `remise` remplit 25 cases ; `sans-remise` retire la diagonale ; `ordre` replie. À `proba`, les cinq fils deviennent cinq boules, et l'événement se hachure sur la même grille repliée.
**Garde (M9)** : `cpt` vaut 0 avant chaque réponse ; avant `remise`, une seule ligne est dessinée ; `pli` ne bouge qu'à la réponse de `ordre`.
**Mouvement réduit** : l'état final. **À 390 px** : cases de 52 unités au moins, une lettre par case ; les libellés des lignes et des colonnes sont des lettres (R, B, V, J, N), jamais une couleur seule.

| Scène | Copiée de | Étapes |
|---|---|---|
| `grille` | `rencontre` (`genetique-populations-scenes-a.js`) | `remise` à `simultane`, `proba` à `ou`, `au-moins` |
| `urne` | `des` (`radioactivite-scenes-b.js`) : grille d'objets ; ici, des disques avec une lettre ou un nombre | `savoir`, `pompons`, `retour`, `symetrie`, `tous`, `reunion`, `places`, le bac |
| `table` | `table` (`respiration-fermentation-scenes-a.js`) | `trois-fils`, `paquets`, `traduire`, `double` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`denombrement-outils.js`) : `puis(n,p)`, `arr(n,p)`, `comb(n,p)`, et `enum(urne, p, mode)`, qui énumère les tirages un à un. Toute valeur affichée est calculée deux fois, par la formule et par l'énumération ; un test compare.

## 4. Les 32 étapes

P = pari (`BET`) ; Q = question (`VF`, second essai après l'indice) ; D = dérivation ; M = manipulation. ✓ la bonne ; C1 à C10 : la conception du leurre (§5). La dernière phrase du texte est la phrase `fort`.
« Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `urne` : cinq boules, trois blanches (B) et deux rouges (R).
- Texte : « Une urne contient trois boules blanches et deux rouges, indiscernables au toucher. » « On en tire une au hasard. » « Quelle est la probabilité de tirer une rouge ? »
- ✓ « 2/5 » : « Oui : cinq boules ont la même chance, deux sont rouges. »
- ✗ « 1/2 » (C10) : « Il y a deux couleurs, mais pas autant de boules de chaque. Ce sont les boules qui ont la même chance. » Indice : « Combien de boules peux-tu attraper ? »
- ✗ « 2/3 » : « Tu as comparé les rouges aux blanches. On compare les rouges à toutes les boules. » Indice : « Combien y a-t-il de cas possibles en tout ? »
- Après : « Quand toutes les issues ont la même chance : p(A) = nombre de cas favorables / nombre de cas possibles. Tout le chapitre est là : savoir compter les cas. »

### Partie 1. Les pompons de Marrakech

**2. `pompons`, P (`sansMarque`)** · tag « Marrakech, vers 1200 »
- Scène : `urne` : dix bobines de soie, numérotées de 1 à 10 ; un pompon à trois brins.
- Texte : « Ibn Mun'im enseigne à Marrakech. Il étudie des pompons de soie. » « Il a dix couleurs, et chaque pompon en mêle trois différentes. » « Combien de pompons différents peut-il faire ? »
- « 30 » : « Tu as pensé à dix couleurs, trois fois. Garde ton idée : on la teste sur un cas plus petit. »
- « 120 » : « Garde ce nombre. On va le vérifier sur un cas plus petit, puis revenir. »
- « 720 » : « Tu as peut-être pensé à dix, puis neuf, puis huit. Garde ton idée : on la teste sur un cas plus petit. »
- Après : « Prenons cinq couleurs et deux brins. Là, on peut tout dessiner. »

**3. `remise`, Q** · figure-clé
- Scène : `grille` : la ligne R seule, ses cinq cases remplies (RR, RB, RV, RJ, RN) ; quatre lignes vides, sans quadrillage.
- Texte : « Un premier fil : la ligne. Un second fil : la colonne. » « On note les deux dans l'ordre, et la même couleur peut resservir. » « Combien de cases aura la grille entière ? »
- ✓ « 25 » : « Oui : cinq lignes de cinq cases. Pour chaque premier choix, il y a cinq seconds choix. »
- ✗ « 10 » (C1) : « Tu as ajouté 5 et 5. Mais chaque premier fil ouvre à lui seul cinq cases. » Indice : « La ligne R a cinq cases. Et la ligne B ? »
- ✗ « 20 » : « Tu as retiré les paires de même couleur. Ici, elles sont permises. » Indice : « La case RR est-elle interdite ? »
- Après : la grille se remplit ligne par ligne. « Deux choix qui se suivent : on **multiplie**. 5 × 5 = 25. »

**4. `sans-remise`, Q** · figure-clé
- Scène : les 25 cases.
- Texte : « Même jeu, mais une couleur prise n'est pas remise. » « Certaines cases deviennent impossibles. » « Combien en reste-t-il ? »
- ✓ « 20 » : « Oui : la diagonale s'en va, RR, BB, VV, JJ et NN. »
- ✗ « 24 » : « Tu as retiré une seule case. Il y en a une par ligne. » Indice : « Quelle case disparaît dans la ligne B ? »
- ✗ « 15 » (C2) : « Tu as retiré deux cases par ligne. Une seule est interdite dans chaque ligne. » Indice : « Dans la ligne R, quels seconds fils restent ? »
- Après : la diagonale pâlit et sort. « Cinq choix, puis **quatre** : 5 × 4 = 20. »

**5. `ordre`, P** · figure-clé, geste de l'élève (il touche une case)
- Scène : les 20 cases. L'élève en touche une : elle s'encadre ; rien d'autre.
- Texte : « Un pompon rouge et bleu, c'est le même qu'un pompon bleu et rouge. » « L'ordre des fils ne compte plus. » « Combien de pompons différents dans cette grille ? »
- « 20 » (C3) : « Cherche RB et BR : deux cases, un seul pompon. Chaque pompon est compté deux fois. »
- « 10 » (`vrai`) : « Oui : chaque pompon occupe deux cases. Il y en a deux fois moins que de cases. »
- « 15 » : « Tu as gardé la diagonale. Elle est déjà partie : il reste 20 cases, prises deux par deux. »
- Après : la moitié basse se rabat sur la moitié haute. « 20 / 2 = 10. »

**6. `simultane`, Q**
- Scène : les trois grilles en petit, sans leurs comptes : pleine, sans diagonale, repliée.
- Texte : « Au bac, les fils sont des boules dans une urne. » « Le sujet écrit : *on tire simultanément deux boules*. » « Quelle grille faut-il ? »
- ✓ « La grille repliée » : « Oui : prises ensemble, les boules sont différentes et n'ont pas d'ordre. »
- ✗ « La grille sans diagonale » (C3) : « Elle distingue RB de BR. Dans une poignée, il n'y a ni première ni seconde. » Indice : « Laquelle des deux boules est la première ? »
- ✗ « La grille pleine » (C2) : « Elle contient RR : la même boule prise deux fois. » Indice : « Peut-on tenir deux fois la même boule ? »
- Après, trois mots à garder : « **avec remise** : grille pleine ; **sans remise** : sans diagonale ; **simultanément** : repliée ».

### Partie 2. De deux à trois

**7. `trois-fils`, Q**
- Scène : `table` : la liste qui commence par RB : RBV, RBJ, RBN.
- Texte : « Trois fils maintenant, posés l'un après l'autre, sans remise. » « Il y avait 20 débuts possibles. Chacun se prolonge. » « Combien de listes de trois fils ? »
- ✓ « 60 » : « Oui : 5 × 4 × 3. Après deux fils posés, il reste trois couleurs. »
- ✗ « 23 » (C1) : « Tu as ajouté 3 à 20. Chacun des 20 débuts a trois suites. » Indice : « RB a trois suites. Et RV ? »
- ✗ « 100 » (C2) : « Tu as laissé cinq choix pour le troisième fil. Deux couleurs sont déjà prises. » Indice : « Que peut-on mettre après RB ? »
- Après : « Ce nombre se note $A_5^3$ : on part de 5, on multiplie 3 facteurs qui descendent de 1 en 1. »

**8. `puissance`, Q**
- Scène : un cadenas à quatre roues, chacune de 0 à 9.
- Texte : « Avec remise, chaque choix garde toutes ses possibilités. » « Un cadenas a quatre roues de dix chiffres. » « Combien de codes ? »
- ✓ « 10⁴ » : « Oui : 10 × 10 × 10 × 10. Le nombre de choix en bas, le nombre de fois en haut. »
- ✗ « 4¹⁰ » (C2) : « Ce serait dix roues de quatre chiffres. » Indice : « Combien de choix pour la première roue ? »
- ✗ « 10 × 4 » (C1) : « Quarante, c'est le nombre de chiffres gravés, pas le nombre de codes. » Indice : « Pour chaque chiffre de la première roue, combien de choix sur la deuxième ? »
- Après : « p tirages **avec remise** parmi n : $n^p$. »

**9. `paquets`, P**
- Scène : `table` : les 60 listes, en tout petit ; une seule est lisible, RBV.
- Texte : « Un pompon rouge, bleu et vert. » « Dans les 60 listes, il revient plusieurs fois : RBV, puis BRV… » « Combien de fois en tout ? »
- « 3 fois » : « Une par couleur en tête, mais chaque tête laisse encore deux ordres pour les autres. »
- « 6 fois » (`vrai`) : « Oui : trois choix pour le premier, deux pour le deuxième, un pour le dernier. »
- « 2 fois » : « C'était vrai avec deux fils. Avec trois, il y a plus de façons de les ranger. »
- Après : les six listes s'allument : RBV, RVB, BRV, BVR, VRB, VBR. « 3 × 2 × 1 = 6 se note 3! (factorielle 3). »

**10. `diviser`, D, l'élève choisit la ligne**
- Scène : les 60 listes, rangées en paquets ; le nombre de paquets n'est pas écrit.
- Texte : « 60 listes. Chaque pompon en occupe 6. » « On cherche le nombre de pompons. » « Quelle ligne écris-tu ? »
- ✓ « 60 / 6 » : « Oui : autant de pompons que de paquets de six. »
- ✗ « 60 − 6 » : « Tu retires un seul paquet. On veut compter les paquets. » Indice : « Combien de paquets de six dans soixante ? »
- ✗ « 60 / 3 » (C3) : « Un pompon a trois fils, mais il occupe six listes. » Indice : « Combien de listes pour rouge, bleu et vert ? »
- Après, ligne par ligne : « 60 / 6 = 10. » « Ce nombre se note $C_5^3$ : choisir 3 objets parmi 5, sans ordre. » « $C_n^p = \dfrac{A_n^p}{p!}$ ». Sur la calculatrice : touche nCr (PC et SVT ; en SM, à la main).

**11. `retour`, Q** · retour à l'énigme
- Scène : les dix bobines et le pompon.
- Texte : « Dix couleurs, trois différentes par pompon, sans ordre. » « Tu avais parié. » « Quel calcul donne la réponse ? »
- ✓ « (10 × 9 × 8) / 6 » : « Oui : 720 listes, et chaque pompon en occupe six. Cela fait 120. »
- ✗ « 10 × 9 × 8 » (C3) : « 720 compte les listes. Le même pompon y revient six fois. » Indice : « L'ordre des brins change-t-il le pompon ? »
- ✗ « (10 × 9 × 8) / 3 » (C3) : « Diviser par 3, c'est oublier la moitié des ordres. » Indice : « De combien de façons range-t-on trois brins ? »
- Après : « Ibn Mun'im trouvait 120. Son livre a un chapitre entier sur ces comptes. » [S, §8]

**12. `symetrie`, Q**
- Scène : dix boules ; huit entourées, deux laissées.
- Texte : « On choisit 8 boules parmi 10. » « Choisir celles qu'on prend, c'est aussi choisir celles qu'on laisse. » « Combien de choix ? »
- ✓ « 45 » : « Oui : autant que de façons d'en laisser 2, soit (10 × 9) / 2. »
- ✗ « 90 » (C3) : « 10 × 9 compte chaque paire laissée deux fois. » Indice : « Laisser A et B, ou B et A : est-ce différent ? »
- ✗ « 80 » (C1) : « 10 × 8 mélange deux nombres qui ne sont pas deux choix successifs. » Indice : « Combien de boules laisse-t-on ? »
- Après : « $C_{10}^{8} = C_{10}^{2}$. Prends toujours le plus petit des deux. »

**13. `tous`, Q**
- Scène : sept boules dans l'urne.
- Texte : « Une urne contient sept boules. » « On les tire toutes, simultanément. » « Combien de tirages possibles ? »
- ✓ « 1 » : « Oui : une seule poignée possible, l'urne entière. $C_7^7 = 1$. »
- ✗ « 7 » : « Sept, c'est le nombre de façons d'en prendre **une** : $C_7^1 = 7$. » Indice : « Que reste-t-il dans l'urne ? »
- ✗ « 5 040 » (C3) : « C'est 7!, le nombre de façons de les sortir une par une. Ici, il n'y a pas d'ordre. » Indice : « Deux poignées de sept boules peuvent-elles être différentes ? »

### Partie 3. La probabilité, une part de la grille

**14. `proba`, Q**
- Scène : `grille` repliée, dix cases ; les cinq boules sont R₁, R₂, R₃, B₁, B₂. Aucune hachure.
- Texte : « Trois boules rouges, deux blanches. On en tire deux simultanément. » « Les dix cases ont la même chance. » « Quelle est la probabilité d'avoir deux rouges ? »
- ✓ « 3/10 » : « Oui : R₁R₂, R₁R₃, R₂R₃. Trois cases sur dix. »
- ✗ « 6/10 » (C4) : « Six, c'est en comptant R₁R₂ et R₂R₁. La grille repliée ne les distingue pas. » Indice : « Nomme les cases qui n'ont que des R. »
- ✗ « 3/5 » : « C'est la probabilité de tirer une rouge en une seule fois. Ici, il en faut deux. » Indice : « Compte des cases, pas des boules. »
- Après : les trois cases se hachurent. « $\dfrac{C_3^2}{C_5^2} = \dfrac{3}{10}$ »

**15. `deux-comptes`, Q**
- Scène : à gauche la grille repliée (3 cases hachurées), à droite la grille sans diagonale (6 cases hachurées).
- Texte : « Amine compte sans ordre : 3/10. » « Salma compte avec ordre : 6/20. » « Qui a raison ? »
- ✓ « Les deux » : « Oui : c'est la même part. En haut et en bas, chacun compte de la même façon. »
- ✗ « Amine seul » : « Le compte de Salma est cohérent : elle double en haut et en bas. » Indice : « Simplifie 6/20. »
- ✗ « Salma seule » : « La simultanéité dit d'oublier l'ordre, et Amine l'oublie partout. » Indice : « Compare les deux fractions. »
- Après : « L'erreur, c'est de mélanger : 6/10 ou 3/20. **Compte le haut comme tu as compté le bas.** »

**16. `et`, Q**
- Scène : la grille repliée, sans hachure.
- Texte : « Même urne : trois rouges, deux blanches, deux boules tirées. » « On veut une rouge **et** une blanche. » « Combien de cases ? »
- ✓ « 6 » : « Oui : trois choix pour la rouge, et pour chacun deux choix pour la blanche. »
- ✗ « 5 » (C5) : « Tu as ajouté 3 et 2. Ce sont deux choix qui se suivent : on multiplie. » Indice : « Avec R₁, combien de blanches possibles ? »
- ✗ « 1 » (C10) : « Une rouge et une blanche, c'est une seule combinaison de couleurs, mais plusieurs paires de boules. » Indice : « R₁B₁ et R₂B₁ sont-elles la même case ? »
- Après : « $C_3^1 \times C_2^1 = 6$, donc la probabilité est 6/10. »

**17. `ou`, Q**
- Scène : la grille repliée, sans hachure.
- Texte : « On veut deux boules de même couleur. » « C'est deux rouges **ou** deux blanches. » « Quelle est la probabilité ? »
- ✓ « 4/10 » : « Oui : 3 cases rouges et 1 case blanche. Deux cas séparés : on ajoute. »
- ✗ « 3/10 » (C5) : « Tu as fait 3 × 1. Aucune case n'est à la fois toute rouge et toute blanche : on ajoute. » Indice : « Nomme les cases des deux cas. »
- ✗ « 6/10 » : « C'est une boule de chaque couleur, l'événement d'avant. » Indice : « La paire B₁B₂ compte-t-elle ? »
- Après : « Contrôle : 4/10 + 6/10 = 1. Même couleur, ou deux couleurs : il n'y a rien d'autre. »

**18. `rappel`, Q, « Vérifie »**
- Scène : un podium à trois marches, sept numéros de dossard à côté.
- Texte : « Pause. Sans regarder en arrière. » « Sept coureurs, trois marches : or, argent, bronze. » « Combien de podiums possibles ? »
- ✓ « 210 » : « Oui : 7 × 6 × 5. Les marches sont différentes : l'ordre compte. »
- ✗ « 35 » (C3) : « Tu as divisé par 6. Ici, changer l'or et le bronze change le podium. » Indice : « Les trois places se valent-elles ? »
- ✗ « 343 » (C2) : « 7³ laisse un coureur gagner deux médailles. » Indice : « Qui peut encore être deuxième ? »

**19. `contraire`, Q**
- Scène : une droite des nombres de rouges : 0, 1, 2, 3. Rien n'est encadré.
- Texte : « On tire trois boules. A : « au moins une rouge ». » « Le contraire de A se réalise quand A échoue. » « Quel est ce contraire ? »
- ✓ « Aucune rouge » : « Oui : A demande 1, 2 ou 3 rouges. Il ne reste que 0. »
- ✗ « Une seule rouge » (C6) : « Avec une rouge, A est déjà réalisé. » Indice : « Pour quels nombres de rouges A est-il vrai ? »
- ✗ « Trois rouges » (C6) : « Avec trois rouges, il y en a au moins une : A est réalisé. » Indice : « Pour quels nombres de rouges A échoue-t-il ? »
- Après : 1, 2 et 3 s'encadrent, 0 reste seul. « $p(\overline{A}) = 1 - p(A)$ »

**20. `au-moins`, D, l'élève choisit la ligne**
- Scène : la grille repliée, trois rouges et deux blanches.
- Texte : « Deux boules tirées parmi trois rouges et deux blanches. » « On cherche la probabilité d'avoir au moins une rouge. » « Quelle ligne est la plus courte, et juste ? »
- ✓ « 1 − 1/10 » : « Oui : une seule case n'a aucune rouge, B₁B₂. Il reste 9/10. »
- ✗ « 1 − 3/10 » (C6) : « 3/10, c'est deux rouges. Le contraire d'« au moins une », c'est « aucune ». » Indice : « Quelle case n'a pas de R ? »
- ✗ « 6/10 » (C6) : « C'est exactement une rouge. Deux rouges conviennent aussi. » Indice : « La paire R₁R₂ convient-elle ? »
- Après : neuf cases se hachurent d'un coup, puis B₁B₂ reste vide. « Par le chemin long : 6/10 + 3/10 = 9/10. »

**21. `reunion`, Q**
- Scène : `urne` : l'urne du bac 2018 : cinq rouges portant 1 ; 1 ; 2 ; 2 ; 2, quatre blanches portant 1 ; 2 ; 2 ; 2.
- Texte : « Trois boules sont tirées parmi neuf, soit 84 tirages. » « 14 donnent la même couleur, 21 le même nombre, et 2 donnent les deux à la fois. » « Combien donnent la même couleur **ou** le même nombre ? »
- ✓ « 33 » : « Oui : 14 + 21, moins les 2 tirages comptés deux fois. »
- ✗ « 35 » (C7) : « Les 2 tirages communs sont dans les 14 et dans les 21. Ils sont comptés deux fois. » Indice : « Où se trouvent les 2 tirages communs ? »
- ✗ « 31 » (C7) : « Tu as retiré les 2 tirages communs deux fois. Il faut les garder une fois. » Indice : « Un tirage commun convient-il ? »
- Après : « $p(A \cup B) = p(A) + p(B) - p(A \cap B)$. Ici, 33/84 = 11/28. » « Sans tirage commun, on ajoute simplement : A et B sont *incompatibles*. »

### Partie 4. Lire l'énoncé

**22. `traduire`, M (`ctl: etiq`, relier)**
- Scène : `table` : quatre phrases à gauche ; à droite, quatre listes de nombres de rouges, mêlées.
- Texte : « On tire trois boules. Chaque phrase fixe le nombre de rouges. » « Relie chaque phrase à sa liste. »
- Paires : « exactement deux rouges » et {2} ; « au moins deux rouges » et {2 ; 3} ; « au plus une rouge » et {0 ; 1} ; « aucune rouge » et {0}.
- Retours : « au moins deux » vers {2}, « Avec trois rouges, a-t-on au moins deux rouges ? » ; « au plus une » vers {1}, « Zéro rouge dépasse-t-il une rouge ? » ; « au plus » et « au moins » échangés, « *Au plus une* : une est le maximum. »
- Après : « Écris cette liste au brouillon avant tout calcul. »

**23. `places`, Q**
- Scène : trois cases vides, 1er, 2e, 3e tirage ; six boules, deux blanches et quatre autres.
- Texte : « Trois tirages **avec remise** parmi six boules : 216 tirages. » « On veut exactement deux blanches. » « Blanche, blanche, autre : 2 × 2 × 4 = 16 tirages. Et en tout ? »
- ✓ « 48 » : « Oui : l'autre boule peut sortir en 1er, en 2e ou en 3e. Trois places, 3 × 16. »
- ✗ « 16 » (C8) : « Tu n'as compté que blanche, blanche, autre. L'autre boule peut aussi sortir en premier. » Indice : « Écris les ordres possibles. »
- ✗ « 96 » (C8) : « Tu as compté six ordres. Les deux blanches se suivent sans créer de nouvel ordre de couleurs. » Indice : « Où peut se trouver la boule non blanche ? »
- Après : BBA, BAB, ABB. « Dès que l'ordre compte, demande-toi : à quelles **places** ? 48/216 = 2/9. »

### Partie 5. Au bac : à toi

**24. `bac-geste`, Q** · tag « Sciences expérimentales, 2019 normale »
- Scène : l'énoncé, mot pour mot : « Une urne contient dix boules : trois boules vertes, six boules rouges et une boule noire indiscernables au toucher. On tire au hasard et simultanément trois boules de l'urne. » Puis les trois événements A, B, C.
- Texte : « Voici l'exercice 3 de 2019. Il vaut 3 points. » « Quel est le premier geste ? »
- ✓ « Repérer « simultanément », puis compter tous les tirages » : « Oui : c'est $C_{10}^{3} = 120$, et il servira à toutes les questions. »
- ✗ « Calculer d'abord p(A), puisque c'est la première question » : « p(A) a un dénominateur. C'est lui qu'il faut d'abord. » Indice : « Que mets-tu en bas de la fraction ? »
- ✗ « Dessiner un arbre avec les trois couleurs à chaque étage » (C10) : « Les couleurs n'ont pas la même chance. Compte des boules. » Indice : « Quel mot de l'énoncé dit comment on tire ? »
- Après : « 120, comme les pompons : trois objets parmi dix. »

**25. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · question 1, p(A)
- Scène : la copie s'écrit ligne à ligne ; à droite, la raison.
- Texte : « Montrer que p(A) = 1/120, où A est « Obtenir trois boules vertes. » » « Avant chaque ligne, dis-toi ce qu'elle compte. »
- Lignes : « Le tirage est simultané, et les boules sont indiscernables : il y a équiprobabilité. » (sans cette phrase, le quotient n'a pas de raison) ; « Card Ω = $C_{10}^{3}$ = 120 » ; « Card A = $C_3^3$ = 1 » ; « p(A) = 1/120 ».

**26. `bac-b`, Q** · question 1, p(B) (2 points avec p(A))
- Scène : l'urne : V V V, R R R R R R, N ; la ligne « Card B = … » vide.
- Texte : « B : « Obtenir trois boules de même couleur. » » « On doit trouver 7/40. » « Quelle ligne écris-tu ? »
- ✓ « $C_3^3 + C_6^3$ » : « Oui : trois vertes ou trois rouges, 1 + 20 = 21. Une seule noire ne peut pas en faire trois. 21/120 = 7/40. »
- ✗ « $C_3^3 \times C_6^3$ » (C5) : « Trois vertes **et** trois rouges, cela ferait six boules. » Indice : « Est-ce « et », ou « ou » ? »
- ✗ « $C_3^3 + C_6^3 + C_1^1$ » : « Le dernier terme tire une seule boule noire. Il en faut trois. » Indice : « Combien de boules doit contenir chaque tirage ? »

**27. `bac-c`, Q** · question 2 (1 point)
- Scène : la même urne ; aucune ligne écrite.
- Texte : « C : « Obtenir au moins deux boules de même couleur. » » « Pense au contraire. » « Quel est-il ? »
- ✓ « Trois boules de trois couleurs différentes » : « Oui : si aucune couleur ne se répète, il y a une verte, une rouge et la noire. »
- ✗ « Trois boules de la même couleur, verte ou rouge » (C6) : « Trois de même couleur, cela en fait au moins deux : C est réalisé. » Indice : « Dans quel tirage aucune couleur ne se répète-t-elle ? »
- ✗ « Deux boules d'une couleur et une d'une autre » (C6) : « C'est un cas où C est réalisé. » Indice : « Cherche un tirage où C échoue. »
- Après : « $p(C) = 1 - \dfrac{3 \times 6 \times 1}{120} = 1 - \dfrac{18}{120} = \dfrac{17}{20}$ »

**28. `seul-total`, Q** · tag « Sciences expérimentales, 2024 rattrapage » · question 1 (0,25)
- Scène : l'énoncé, mot pour mot : « Une urne contient huit boules : quatre boules blanches, trois boules noires et une boule verte. Toutes les boules sont indiscernables au toucher. On tire au hasard successivement et sans remise trois boules de l'urne. »
- Texte : « Un second exercice : cette fois, c'est toi qui écris. » « « Vérifier que le nombre de tirages possibles est égal à 336 » » « Quelle ligne le montre ? »
- ✓ « $A_8^3 = 8 \times 7 \times 6$ » : « Oui : successivement et sans remise, l'ordre compte. »
- ✗ « $C_8^3 = 8 \times 7 \times 6$ » (C3) : « $C_8^3$ vaut 56. Il se calcule en divisant par 6. » Indice : « *Successivement* : y a-t-il une première boule ? »
- ✗ « $8^3 = 8 \times 7 \times 6$ » (C2) : « 8³ vaut 512 : ce serait avec remise. » Indice : « Combien de boules reste-t-il au deuxième tirage ? »

**29. `seul-b`, Q** · question 3 (0,75)
- Scène : l'urne ; « Card Ω = 336 ».
- Texte : « « Montrer que la probabilité de l'évènement B : «Tirer trois boules de même couleur » est p(B) = 5/56 » » « Écris ta ligne sur une feuille. » « Laquelle est juste ? »
- ✓ « ($A_4^3 + A_3^3$) / 336 » : « Oui : 24 + 6 = 30, et 30/336 = 5/56. En haut comme en bas, l'ordre compte. »
- ✗ « ($C_4^3 + C_3^3$) / 336 » (C4) : « En haut, sans ordre ; en bas, avec ordre. Compte des deux côtés de la même façon. » Indice : « Comment as-tu compté 336 ? »
- ✗ « ($A_4^3 \times A_3^3$) / 336 » (C5) : « Trois blanches **ou** trois noires : on ajoute. » Indice : « Peut-on avoir les deux dans le même tirage ? »
- Après : « p(A) = $A_4^3$/336 = 24/336 = 1/14 : la question 2, déjà faite. »

**30. `seul-c`, Q** · question 4 (0,5)
- Scène : « p(B) = 5/56 ».
- Texte : « « Calculer la probabilité de l'évènement C : « Obtenir au moins deux couleurs différentes ». » » « Cherche d'abord sur ta feuille. » « Que trouves-tu ? »
- ✓ « 51/56 » : « Oui : « au moins deux couleurs » est le contraire de « une seule couleur ». 1 − 5/56. »
- ✗ « 5/56 » : « C'est p(B). C est son contraire. » Indice : « Quand C échoue-t-il ? »
- ✗ « 13/14 » (C6) : « Tu as fait 1 − p(A). Trois noires ne font pas non plus deux couleurs. » Indice : « Quels tirages n'ont qu'une couleur ? »

**31. `double`, Q** · tag « Sciences expérimentales, 2022 normale » · question 4 (0,75)
- Scène : `table` : l'urne (trois blanches, trois vertes, quatre rouges, trois tirées parmi dix) et une copie : « p(D) = ($C_4^2 \times C_8^1$) / 120 ».
- Texte : « D : « Obtenir au moins deux boules rouges ». » « Cette copie choisit deux rouges, puis une boule parmi les huit restantes. » « Que vaut-elle ? »
- ✓ « Fausse : elle compte plusieurs fois les trios de rouges » : « Oui : R₁R₂ puis R₃, ou R₁R₃ puis R₂ : le même trio, compté trois fois. »
- ✗ « Fausse : elle oublie les tirages de trois rouges » (C9) : « La huitième boule peut être rouge. Ils y sont, mais trop souvent. » Indice : « Écris deux façons d'obtenir R₁R₂R₃. »
- ✗ « Juste : deux rouges, puis n'importe quelle troisième » (C9) : « Compte le trio R₁R₂R₃ : de combien de façons l'obtient-on ainsi ? » Indice : « Quelles deux rouges choisit-on d'abord ? »
- Après : « Sépare les cas : exactement deux, $C_4^2 \times C_6^1 = 36$ ; exactement trois, $C_4^3 = 4$. $p(D) = \dfrac{40}{120} = \dfrac{1}{3}$. »

### Partie 6. Bilan

**32. `fin`**
- Retour aux pompons : « Dix couleurs, trois brins : 120. Dix boules, trois tirées : 120. »
- Les quatre questions à se poser, dans l'ordre : « Remet-on ? » · « L'ordre compte-t-il ? » · « Et, ou, au moins ? » · « Ai-je compté le haut comme le bas ? »
- Puis « piège → exercice » (§5) et la suite : « Et si on te dit quelque chose sur le tirage ? » (leçon 2).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Deux choix qui se suivent s'ajoutent (`additif-vs-multiplicatif`) | `remise` | `trois-fils`, `puissance`, `symetrie` | G1 |
| C2 | Remise et sans remise confondues ; p^n pour n^p (`remise-avec-vs-sans`, `base-exposant-inverse`) | `sans-remise` | `puissance`, `simultane`, `rappel`, `seul-total` | G1 |
| C3 | L'ordre compte toujours, ou on divise par p au lieu de p! (`ordre-arrangement-vs-combinaison`) | `ordre` | `paquets`, `diviser`, `retour`, `rappel` | G1, G2 |
| C4 | Haut et bas de la fraction comptés différemment (`proba-quotient-denombrement`) | `deux-comptes` | `proba`, `seul-b` | G3 |
| C5 | « Et » s'ajoute, « ou » se multiplie | `et` | `ou`, `bac-b`, `seul-b` | G3 |
| C6 | Le contraire d'« au moins un » est « un seul » ou « tous » | `contraire` | `au-moins`, `bac-c`, `seul-c` | G4 |
| C7 | La réunion est toujours une somme | `reunion` | | G5 |
| C8 | Avec ordre, oublier les places | `places` | | G4 |
| C9 | « Au moins deux » : en choisir deux, puis n'importe quoi | `double` | | G6 |
| C10 | Les couleurs ont la même chance | `savoir` | `et`, `bac-geste` | G3 |

## 6. Au bac

- **Exemple commenté** : 2019 N, exercice 3, entier (3 points). Il a les trois outils : « et », « ou », le contraire. Il redonne 120.
- **Exemple que l'élève mène** : 2024 R, exercice 3 (2 points) : quatre questions, l'ordre compte. L'élève écrit trois lignes sur quatre ; la question 2 est donnée en `apres`.
- **Un piège, seul** : 2022 N, question 4.
- **Pour les gabarits** : 2017 R (quatre boules), 2018 N (couleur et nombre), 2018 R, 2024 N, 2025 N, questions 1 seulement.
- En SM, ce type de question n'est tombé qu'à l'intérieur d'exercices plus longs (2015 R, 2016 R, 2017 R, 2019 R). La leçon ne promet donc pas de points à un élève de SM ; elle prépare les leçons 2 à 4.

## 7. Exercices générés (`exercices/denombrement.js`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `quel-modele` | 1 | sexp 2.5.1, sm 2.3.1 | Une situation parmi neuf (code, podium, comité, poignée de boules, mot, cadenas…), n de 4 à 10, p de 2 à 4 : le modèle, puis le nombre | les deux autres modèles (C2, C3) ; n × p (C1) ; pⁿ (C2) |
| G2 `combinaison` | 1 | sexp 2.5.1, sm 2.3.1 | $C_n^p$ à la main, n ≤ 12 ; symétrie, cas 0, 1, n | $A_n^p$ ; division par p (C3) ; 0 pour $C_n^0$ |
| G3 `deux-couleurs` | 2 | sexp 2.5.2, sm 2.3.2 | Urne à deux couleurs, 2 ou 3 boules, simultané ou successif : p(toutes rouges), p(une de chaque), p(même couleur) | haut et bas mélangés (C4) ; et, ou (C5) ; couleurs égales (C10) |
| G4 `au-moins` | 2 | sexp 2.5.2, sm 2.3.2 | Trois tirages, avec ou sans remise : p(au moins une), p(exactement deux) | contraire faux (C6) ; places oubliées (C8) |
| G5 `couleur-et-nombre` | 2 | sexp 2.5.2, sm 2.3.2 | Boules colorées et numérotées (forme de 2018 N) : p(A), p(B), p(A ∩ B), p(A ∪ B) | somme sans correction (C7) ; intersection prise pour un produit |
| G6 `type-bac` | 3 | toutes | Forme de 2019 N et 2022 N : trois couleurs, trois ou quatre boules, quatre questions enchaînées dont une « au moins deux » | double compte (C9) ; terme impossible gardé |

Rejets : deux options égales après simplification ; un événement de probabilité 0 ou 1 ; une couleur moins nombreuse que ce qu'on en demande, sauf dans G6 où c'est le piège voulu ; un total au-dessus de 1 000. Réponses en fraction, tolérance nulle sur la fraction simplifiée.
Le code énumère tous les tirages et compare à la formule, pour chaque graine.

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** (énumération) : 25, 20, 10 ; 60, 10 ; 720, 120 ; 45 ; 210 ; 3/10, 6/20, 6/10, 4/10, 9/10 ; 2018 N : 84, 14, 21, 2, 33 ; 48/216 ; 2019 N : 1/120, 7/40, 17/20 ; 2024 R : 336, 1/14, 5/56, 51/56 ; 2022 N : 1/3, et la copie fautive 48/120.

**Histoire : une place.** Ibn Mun'im, mathématicien et médecin à Marrakech vers 1200, mort en 1228. Son livre, *Fiqh al-ḥisāb*, consacre un chapitre entier à la combinatoire ; il y compte des pompons de soie, dont ceux de 3 couleurs parmi 10.
[S : module pédagogique de la [MAA](https://old.maa.org/sites/default/files/pdf/upload_library/46/Schwartz_Modules/combos+sums+(Stats+Finite).pdf), lu par extrait ; [Wikipedia](https://en.wikipedia.org/wiki/Ahmad_ibn_Munim_al-Abdari)]
La traduction de référence est celle d'A. Djebbar ([Orsay, 1985](https://bibliotheque.imo.universite-paris-saclay.fr/media/filer_public/fb/b1/fbb1f217-5037-44f8-b667-29dbcc0523e5/d_djebbar_85_01.pdf)), non lue ici. Ne pas dire « le premier au monde ». **[À VÉRIFIER]** avant affichage : que le texte donne bien 120.

**Points ouverts.**
- $C_n^p$ et $A_n^p$ : notation d'un [cours marocain de SM](https://www.alloschool.com/element/136058/pdf) ($C_n^k$) [S] ; aucun document officiel lu. La fiche `combinaison` montre aussi $\binom{n}{p}$.
- « Card Ω » : même statut. Une phrase en français vaut autant : l'outil l'accepte.
- L'exigence « il y a équiprobabilité » dans la copie : usage, aucun barème lu ne la chiffre **[À VÉRIFIER]**.

**Décidé par défaut.** Les fils et les boules portent des lettres, jamais une couleur seule. Une seule histoire. Le triangle de Pascal est une fiche.

**Fiches** : `factorielle`, `arrangement`, `combinaison`, `p-liste`, `evenement-contraire`, `incompatibles`, `equiprobabilite`, `cardinal`, `triangle-pascal` (« pour aller plus loin »).
