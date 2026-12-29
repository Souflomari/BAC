# Compter un tirage : plan v3 (`denombrement`, maths, toutes les filières)

> **Statut : plan relu une seconde fois et corrigé le 24 décembre 2026 (§10), leçon écrite dessus (`/pilote/denombrement`).** Leçon 1 sur 4 des probabilités ; le découpage, les fréquences et les scènes
> disponibles sont dans [`demande-probabilites-espace.md`](demande-probabilites-espace.md). Les textes d'écran sont des propositions à polir ;
> les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture, aucun texte ne l'imprime.
> Sujets : `docs/sujets/maths/denombrement.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md` (2024 R, exercice 3 : second lecteur passé).
> Leçon minée, non portée : `content/maths/denombrement/` (R1 à R7, conceptions `mc.math.maths_denombrement.*`).

**35 étapes**, « Vérifie » en 18ᵉ (51 %). Six gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.5.1` (p. 4) « Utiliser le modèle de dénombrement convenable selon la situation étudiée. » | `remise` à `tous`, `rappel`, `places`, `somme`, `seul-total` | G1, G2 |
| `sm 2.3.1` (p. 5) « Utiliser le modèle combinatoire adéquat suivant la situation étudiée. » | les mêmes | G1, G2 |
| `sexp 2.5.2` (p. 4) « Calculer la probabilité de la réunion de deux évènements, de l'évènement contraire d'un évènement et de l'intersection de deux évènements. » | `proba` à `ou`, `contraire`, `au-moins`, `inter`, `reunion`, tout le bac ; l'intersection revient en leçon 2 | G3 à G6 |
| `sm 2.3.2` (p. 5) « Calculer la probabilité de la réunion de deux événements, la probabilité de l'événement contraire d'un événement et la probabilité de l'intersection de deux événements. » | les mêmes | G3 à G6 |

### 1.2 Hors de cette leçon
- « Sachant que », l'arbre pondéré, l'indépendance : leçon 2. Les variables aléatoires : leçon 3. Le tirage à n boules : leçon 4 (SM).
- Le triangle de Pascal et la formule du binôme : ni le cadre ni les 23 exercices lus ne les demandent [DÉDUIT]. Une fiche, `triangle-pascal`.
- La formule générale des permutations avec répétition (anagrammes) : même raison. Le seul cas utile, les places d'une couleur, est l'étape `places`.

### 1.3 Ce que l'élève sait déjà
Une probabilité est un nombre entre 0 et 1 ; un dé a six issues également probables (`savoir` le teste et le redonne : la leçon ne dépend d'aucune hypothèse sur la 1ère). Un élève de SM a vu les combinaisons en 1ère (bible, B3) ;
un élève de PC ou de SVT, non. La leçon part donc de zéro, et l'élève de SM va vite : aucune étape ne lui est retirée.

## 2. La chaîne des idées

1. **Énigme.** Dix couleurs de soie, trois par pompon : combien de pompons ?
2. **Une grille.** Deux choix qui se suivent font une grille : lignes fois colonnes.
3. **Trois comptes sur la même grille.** Toutes les cases (avec remise) ; sans la diagonale (sans remise) ; la moitié (l'ordre ne compte pas).
4. **De deux à trois.** On multiplie encore. Puis on divise par le nombre de façons de ranger le même groupe.
5. **La probabilité** est une part de la grille. En haut et en bas, on compte de la même façon.
6. **Les mots.** Choisir ceci **puis** cela : on multiplie. Deux cas séparés : on ajoute. « Au moins » : penser au contraire. Deux conditions à la fois : on cherche les tirages communs.
7. **La copie.** 2019 normale commentée ; 2024 rattrapage, que l'élève mène ; un piège de 2022.

## 3. La figure-clé : une grille, trois comptes

Scène `grille` : copie adaptée de `rencontre` (`genetique-populations-scenes-a.js`). L'échiquier 2 × 2 devient une grille 5 × 5 ; la rencontre des gamètes devient celle du premier fil (ligne) et du second (colonne).

| Paramètre | Ce qu'il fait |
|---|---|
| `fill` | 0 à 25 : les cases se remplissent dans l'ordre ; une ligne à la fois quand l'étape le demande |
| `diag` | 0 à 1 : les cinq cases de la diagonale pâlissent et sortent |
| `pli` | 0 à 1 : la moitié sous la diagonale se rabat sur l'autre ; deux cases symétriques n'en font qu'une |
| `sel` | la case touchée par l'élève, encadrée ; à côté, le pompon qu'elle donne. Jamais la symétrique : c'est à l'élève de la trouver |
| `ev` | la liste des cases d'un événement, hachurées |
| `cpt` | 0 ou 1 : le compte écrit sous la grille |

**Le trajet** : `remise` remplit 25 cases ; `sans-remise` retire la diagonale ; `ordre` replie. À `proba`, les cinq fils deviennent cinq boules, et l'événement se hachure sur la même grille repliée.
**Garde (M9)** : `cpt` vaut 0 avant chaque réponse ; avant `remise`, une seule ligne est dessinée ; `pli` ne bouge qu'à la réponse de `ordre`.
**Mouvement réduit** : l'état final. **À 390 px** : cases de 52 unités au moins, une lettre par case ; les libellés des lignes et des colonnes sont des lettres (R, O, V, J, N : rouge, orange, vert, jaune, noir ; B ne sert que pour « blanche », à partir de `proba`), jamais une couleur seule.

| Scène | Copiée de | Étapes |
|---|---|---|
| `grille` | `rencontre` (`genetique-populations-scenes-a.js`) | `remise` à `simultane`, `proba` à `ou`, `au-moins` |
| `places` | `table` (`respiration-fermentation-scenes-a.js`), une ligne de cases vides | `puissance`, `rappel`, `places` |
| `urne` | `des` (`radioactivite-scenes-b.js`) : grille d'objets ; ici, des disques avec une lettre ou un nombre | `savoir`, `pompons`, `retour`, `symetrie`, `tous`, `inter`, `reunion`, `somme`, le bac |
| `table` | `table` (`respiration-fermentation-scenes-a.js`) | `trois-fils`, `paquets`, `diviser`, `traduire`, `contraire`, `double` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`denombrement-outils.js`) : `puis(n,p)`, `arr(n,p)`, `comb(n,p)`, et `enum(urne, p, mode)`, qui énumère les tirages un à un. Toute valeur affichée est calculée deux fois, par la formule et par l'énumération ; un test compare.

## 4. Les 35 étapes

P = pari (`BET`) ; Q = question (`VF`, second essai après l'indice) ; D = dérivation ; M = manipulation. ✓ la bonne ; C1 à C11 : la conception du leurre (§5). La dernière phrase du texte est la phrase `fort`.
« Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `urne` : cinq boules, trois blanches (B) et deux rouges (R).
- Texte : « Une urne contient trois boules blanches et deux rouges, indiscernables au toucher. » « On en tire une au hasard. » « Quelle est la probabilité de tirer une rouge ? »
- ✓ « 2/5 » : « Oui : cinq boules ont la même chance, deux sont rouges. »
- ✗ « 1/2 » (C10) : « Il y a deux couleurs, mais pas autant de boules de chaque. Ce sont les boules qui ont la même chance. » Indice : « Combien de boules peux-tu attraper ? »
- ✗ « 2/3 » : « Tu as comparé les rouges aux blanches. On compare les rouges à toutes les boules. » Indice : « Combien y a-t-il de cas possibles en tout ? »
- Après : « Quand toutes les issues ont la même chance : p(A) = nombre de cas favorables / nombre de cas possibles. C'est vrai parce que les cas sont **équiprobables** : ils ont la même chance. Il reste à savoir les compter. »

### Partie 1. Les pompons de Marrakech

**2. `pompons`, P (120 est marqué vrai à partir de `retour`)** · tag « Marrakech, vers 1200 »
- Scène : `urne` : dix bobines, numérotées de 1 à 10 ; un pompon à trois brins.
- Texte : « À Marrakech, Ibn Mun'im se pose une question de pompons. » « Il a des fils de dix couleurs. Chaque pompon en mêle trois différentes. » « Combien de pompons différents peut-on faire ? »
- « 30 », « 120 », « 720 » : un seul retour pour les trois : « Garde ton idée. On la teste d'abord sur un cas plus petit. »
- Après : « Prenons cinq couleurs et deux brins. Là, on peut tout dessiner. »

**3. `remise`, Q** · figure-clé
- Scène : `grille` : la ligne R seule, ses cinq cases remplies (RR, RO, RV, RJ, RN) ; quatre lignes vides, sans quadrillage.
- Texte : « Un premier fil : la ligne. Un second fil : la colonne. » « On note les deux dans l'ordre, et la même couleur peut resservir. » « Combien de cases aura la grille entière ? »
- ✓ « 25 » : « Oui : cinq lignes de cinq cases. Pour chaque premier choix, il y a cinq seconds choix. »
- ✗ « 10 » (C1) : « Tu as ajouté 5 et 5. Mais chaque premier fil ouvre à lui seul cinq cases. » Indice : « La ligne R a cinq cases. Et la ligne O ? »
- ✗ « 9 » (C1) : « Tu as ajouté une case par ligne restante. Chaque ligne en a cinq. » Indice : « La ligne R a cinq cases. Et la ligne O ? »
- Après : la grille se remplit ligne par ligne. « Deux choix qui se suivent : on **multiplie**. 5 × 5 = 25. »

**4. `sans-remise`, Q** · figure-clé
- Scène : les 25 cases.
- Texte : « Même jeu, mais une couleur prise n'est pas remise. » « Combien de cases restent possibles ? »
- ✓ « 20 » : « Oui : la diagonale s'en va, RR, OO, VV, JJ et NN. »
- ✗ « 25 » (C2) : « La case RR demande deux fois le fil rouge. Il n'est plus là au second choix. » Indice : « La case RR est-elle encore possible ? »
- ✗ « 24 » : « Tu as retiré une seule case. Il y en a une par ligne. » Indice : « Que se passe-t-il dans la ligne O ? »
- Après : la diagonale pâlit et sort. « Cinq choix, puis **quatre** : 5 × 4 = 20. »

**5. `ordre`, P** · figure-clé, geste de l'élève
- Scène : les 20 cases. Deux rangées de boutons (premier fil, second fil), ou un doigt sur la grille : la case choisie dessine à côté son pompon noué.
- Texte : « Chaque case donne deux fils. On les noue : cela fait un pompon. » « Choisis quelques cases et regarde les pompons. » « Combien de pompons **différents** obtient-on avec ces 20 cases ? »
- « 20 » (C3) : « Essaie RO, puis OR : deux cases, un seul pompon. Chaque pompon est compté deux fois. »
- « 10 » (`vrai`) : « Oui : chaque pompon occupe deux cases. Il y en a deux fois moins que de cases. »
- « 15 » : « 15, c'est avec les pompons d'une seule couleur. La diagonale est déjà partie. »
- Après : la moitié basse se rabat sur la moitié haute. « Un pompon n'a ni premier ni second fil : l'ordre ne compte plus. 20 / 2 = 10. »

**6. `simultane`, Q**
- Scène : les trois grilles en petit, sans leurs comptes : pleine, sans diagonale, repliée.
- Texte : « Au bac, les fils sont des boules dans une urne. » « Le sujet écrit : *on tire simultanément deux boules*. » « Quelle grille montre chaque poignée une seule fois ? »
- ✓ « La grille repliée » : « Oui : prises ensemble, les boules sont différentes et n'ont pas d'ordre. »
- ✗ « La grille sans diagonale » (C3) : « Elle montre RO et OR : la même poignée, deux fois. » Indice : « Laquelle des deux boules est la première ? »
- ✗ « La grille pleine » (C2) : « Elle contient RR : la même boule prise deux fois. » Indice : « Peut-on tenir deux fois la même boule ? »
- Après, les mots des sujets : « **successivement et avec remise** : grille pleine ; **successivement et sans remise** : sans diagonale ; **simultanément** : repliée ».

**7. `puissance`, Q**
- Scène : `places` : trois cases vides, 1er, 2e, 3e fil ; les cinq couleurs à côté.
- Texte : « Trois fils maintenant, au lieu de deux. » « Une couleur prise peut resservir. » « Combien de listes de trois fils ? »
- ✓ « 125 » : « Oui : 5 × 5 × 5, qu'on écrit 5³. »
- ✗ « 243 » (C2) : « C'est 3⁵ : cinq fils, avec trois couleurs. » Indice : « Combien de choix pour le premier fil ? »
- ✗ « 15 » (C1) : « C'est 5 × 3. Mais chaque début de deux fils ouvre cinq suites. » Indice : « Il y avait 25 listes de deux fils. Et ensuite ? »
- Après : « p tirages successifs **avec remise** parmi n : $n^p$. »

### Partie 2. De deux à trois

**8. `trois-fils`, Q**
- Scène : `table` : la liste qui commence par RO : ROV, ROJ, RON.
- Texte : « Trois fils encore, mais une couleur prise ne ressert plus. » « Il y avait 20 débuts possibles. » « Combien de listes de trois fils ? »
- ✓ « 60 » : « Oui : 5 × 4 × 3. Après deux fils posés, il reste trois couleurs. »
- ✗ « 23 » (C1) : « Tu as ajouté 3 à 20. Chacun des 20 débuts a trois suites. » Indice : « RO a trois suites. Et RV ? »
- ✗ « 100 » (C2) : « Tu as laissé cinq choix pour le troisième fil. Deux couleurs sont déjà prises. » Indice : « Que peut-on mettre après RO ? »
- Après : « Ce nombre se note $A_5^3$ : on part de 5, on multiplie 3 facteurs qui descendent de 1 en 1. »

**9. `paquets`, P**
- Scène : `table` : les 60 listes, en tout petit ; une seule est lisible, ROV ; elles ne sont pas encore rangées en paquets.
- Texte : « Un pompon rouge, orange et vert. » « Dans les 60 listes, on trouve ROV. » « Combien de listes donnent ce même pompon, en tout ? »
- « 3 listes » : « Une par couleur en tête, mais chaque tête laisse encore deux ordres pour les autres. »
- « 6 listes » (`vrai`) : « Oui : trois choix pour le premier, deux pour le deuxième, un pour le dernier. »
- « 2 listes » : « C'était vrai avec deux fils. Avec trois, il y a plus de façons de les ranger. »
- Après : les six listes s'allument : ROV, RVO, ORV, OVR, VRO, VOR. « 3 × 2 × 1 = 6 se note 3! (factorielle 3). »

**10. `diviser`, D, l'élève choisit la ligne**
- Scène : `table` : les 60 listes, rangées en paquets ; seul le premier est lisible, et le nombre de paquets n'est pas écrit.
- Texte : « On a 60 listes de trois fils. » « On cherche le nombre de pompons. » « Quelle ligne écris-tu ? »
- ✓ « 60 / 6 » : « Oui : chaque pompon occupe six listes. Autant de pompons que de paquets de six. »
- ✗ « 60 / 2 » (C3) : « On divisait par 2 avec deux fils. Avec trois, il y a six ordres. » Indice : « Combien de listes pour rouge, orange et vert ? »
- ✗ « 60 / 3 » (C3) : « Un pompon a trois fils, mais il occupe six listes. » Indice : « Combien de listes pour rouge, orange et vert ? »
- Après, ligne par ligne : « 60 / 6 = 10. » « Ce nombre se note $C_5^3$ : choisir 3 objets parmi 5, sans ordre. » « $C_n^p = \dfrac{A_n^p}{p!}$ ». Sur la calculatrice : touche nCr (PC et SVT ; en SM, à la main).

**11. `retour`, Q** · retour à l'énigme
- Scène : les dix bobines et le pompon.
- Texte : « Dix couleurs, trois différentes par pompon. » « Tu avais parié. » « Quel calcul donne la réponse ? »
- ✓ « (10 × 9 × 8) / 6 » : « Oui : 720 listes, et chaque pompon en occupe six. Cela fait 120. »
- ✗ « 10 × 9 × 8 » (C3) : « 720 compte les listes. Le même pompon y revient six fois. » Indice : « L'ordre des brins change-t-il le pompon ? »
- ✗ « (10 × 9 × 8) / 3 » (C3) : « Diviser par 3, c'est oublier la moitié des ordres. » Indice : « De combien de façons range-t-on trois brins ? »
- Après : « 30 ajoutait les choix, 720 comptait les ordres. Il y a 120 pompons. » « Le livre d'Ibn Mun'im a un chapitre entier sur ces comptes. » [S, §8]

**12. `symetrie`, Q**
- Scène : dix boules, aucune entourée.
- Texte : « Une urne contient dix boules. On en prend huit, d'une seule poignée. » « Le calcul direct est long. Cherche un chemin plus court. » « Combien de poignées possibles ? »
- ✓ « 45 » : « Oui : autant que de façons d'en laisser 2, soit (10 × 9) / 2. »
- ✗ « 90 » (C3) : « 10 × 9 compte chaque paire laissée deux fois. » Indice : « Laisser A et B, ou B et A : est-ce différent ? »
- ✗ « 80 » (C1) : « C'est 10 × 8. Mais 8 est le nombre de boules prises, pas un second choix. » Indice : « Combien de boules restent dans l'urne ? »
- Après : huit boules s'entourent, deux restent. « Choisir celles qu'on prend, c'est choisir celles qu'on laisse. » « $C_{10}^{8} = C_{10}^{2}$. Prends toujours le plus petit des deux. » « Et $C_5^3 = C_5^2 = 10$ : ce n'était pas un hasard. »

**13. `tous`, Q**
- Scène : sept boules dans l'urne.
- Texte : « Une urne contient sept boules. » « On les tire toutes, simultanément. » « Combien de tirages possibles ? »
- ✓ « 1 » : « Oui : une seule poignée possible, l'urne entière. $C_7^7 = 1$. »
- ✗ « 7 » : « Sept, c'est le nombre de façons d'en prendre **une** : $C_7^1 = 7$. » Indice : « Que reste-t-il dans l'urne ? »
- ✗ « 5 040 » (C3) : « C'est 7!, le nombre de façons de les sortir une par une. Ici, il n'y a pas d'ordre. » Indice : « Deux poignées de sept boules peuvent-elles être différentes ? »
- Après : « $C_n^n = 1$, $C_n^1 = n$, et $C_n^0 = 1$ : une seule façon de ne rien prendre. »

### Partie 3. La probabilité, une part de la grille

**14. `proba`, Q**
- Scène : `grille` repliée, dix cases ; les cinq boules sont R₁, R₂, R₃, B₁, B₂ (« B : blanche »). Aucune hachure.
- Texte : « Trois boules rouges, deux blanches. On en tire deux simultanément. » « La main ne les distingue pas. Nous, on les numérote : toutes les cases ont la même chance. » « Quelle est la probabilité d'avoir deux rouges ? »
- ✓ « 3/10 » : « Oui : R₁R₂, R₁R₃, R₂R₃. Trois cases sur dix. »
- ✗ « 1/3 » (C10) : « Deux rouges, deux blanches ou une de chaque : trois cas, mais pas la même chance. Ce sont les cases qui ont la même chance. » Indice : « Nomme les cases qui n'ont que des R. »
- ✗ « 3/5 » : « C'est la probabilité de tirer une rouge en une seule fois. Ici, il en faut deux. » Indice : « Compte des cases, pas des boules. »
- Après : les trois cases se hachurent. « $\dfrac{C_3^2}{C_5^2} = \dfrac{3}{10}$ » « L'ensemble des cas possibles se note Ω, son nombre de cas Card Ω. Ici, Card Ω = 10. »

**15. `deux-comptes`, Q**
- Scène : trois copies, une ligne chacune ; à côté, la grille repliée et la grille sans diagonale, sans hachure.
- Texte : « Trois copies calculent la probabilité d'avoir deux rouges. » « Amine : 3/10. Salma : 6/20. Yassine : 6/10. » « Laquelle est fausse ? »
- ✓ « Celle de Yassine » : « Oui : 6 est compté avec ordre, 10 sans ordre. Il a mélangé les deux grilles. »
- ✗ « Celle de Salma » (C4) : « Elle compte avec ordre en haut **et** en bas : 6/20 = 3/10. » Indice : « Pour chaque copie : d'où vient le haut, d'où vient le bas ? »
- ✗ « Celle d'Amine » (C4) : « Il compte sans ordre en haut et en bas. » Indice : « Pour chaque copie : d'où vient le haut, d'où vient le bas ? »
- Après : « Pour le **nombre** de tirages simultanés, il faut la grille repliée. Pour la **probabilité**, l'autre grille donne la même part. **Compte le haut comme tu as compté le bas.** »

**16. `et`, Q**
- Scène : la grille repliée, sans hachure.
- Texte : « Même urne : trois rouges, deux blanches, deux boules tirées. » « On veut une rouge et une blanche. » « Combien de cases ? »
- ✓ « 6 » : « Oui : trois choix pour la rouge, et pour chacun deux choix pour la blanche. »
- ✗ « 5 » (C5) : « Tu as ajouté 3 et 2. Ce sont deux choix qui se suivent : on multiplie. » Indice : « Avec R₁, combien de blanches possibles ? »
- ✗ « 1 » (C10) : « Une rouge et une blanche, c'est une seule combinaison de couleurs, mais plusieurs paires de boules. » Indice : « R₁B₁ et R₂B₁ sont-elles la même case ? »
- Après : « $C_3^1 \times C_2^1 = 6$, donc la probabilité est 6/10. » « Choisir une rouge, **puis** une blanche : on multiplie. »

**17. `ou`, D, l'élève choisit la ligne**
- Scène : la grille repliée, sans hachure ; une copie : « p(même couleur) = … ».
- Texte : « On veut deux boules de même couleur. » « Quelle ligne donne la probabilité ? »
- ✓ « (3 + 1) / 10 » : « Oui : 3 cases toutes rouges, 1 case toute blanche. Deux cas séparés : on ajoute. »
- ✗ « (3 × 1) / 10 » (C5) : « Aucune case n'est à la fois toute rouge et toute blanche. On n'enchaîne pas deux choix : on ajoute deux cas. » Indice : « Nomme toutes les cases qui conviennent. »
- ✗ « (3 + 2) / 10 » (C10) : « 2 est le nombre de boules blanches. Elles ne font qu'une seule case, B₁B₂. » Indice : « Nomme toutes les cases qui conviennent. »
- Après : « Contrôle : 4/10 + 6/10 = 1. Même couleur, ou deux couleurs : il n'y a rien d'autre. »

**18. `rappel`, Q, « Vérifie »**
- Scène : `places` : trois cases, « or », « argent », « bronze » ; sept numéros de dossard à côté.
- Texte : « Pause. Sans regarder en arrière. » « Sept coureurs, trois marches : or, argent, bronze. » « Combien de podiums possibles ? »
- ✓ « 210 » : « Oui : 7 × 6 × 5. Les marches sont différentes : l'ordre compte. »
- ✗ « 35 » (C3) : « Tu as divisé par 6. Ici, changer l'or et le bronze change le podium. » Indice : « Les trois places se valent-elles ? »
- ✗ « 343 » (C2) : « 7³ laisse un coureur gagner deux médailles. » Indice : « Qui peut encore être deuxième ? »

### Partie 4. Lire l'énoncé

**19. `traduire`, M (`ctl: etiq`, relier)**
- Scène : `table` : quatre phrases à gauche ; à droite, cinq listes de nombres de rouges, mêlées.
- Texte : « Une urne contient cinq rouges et cinq blanches. On tire trois boules. » « Chaque phrase fixe le nombre de rouges. » « Relie chaque phrase à sa liste. »
- Paires : « exactement deux rouges » et {2} ; « au moins deux rouges » et {2 ; 3} ; « au plus une rouge » et {0 ; 1} ; « aucune rouge » et {0}. Intruse : {1}.
- Retours : « au moins deux » vers {2}, « Avec trois rouges, a-t-on au moins deux rouges ? » ; « au plus une » vers {1}, « Zéro rouge dépasse-t-il une rouge ? » ; « au plus » et « au moins » échangés, « *Au plus une* : une est le maximum. »
- Après : « Écris cette liste au brouillon avant tout calcul. »

**20. `contraire`, Q**
- Scène : `table` : une ligne, les nombres de rouges possibles : 0, 1, 2, 3. Rien n'est encadré.
- Texte : « Même urne : cinq rouges, cinq blanches, trois boules tirées. A : « au moins une rouge ». » « Le contraire de A se réalise quand A échoue. » « Quel est ce contraire ? »
- ✓ « Aucune rouge » : « Oui : A demande 1, 2 ou 3 rouges. Il ne reste que 0. »
- ✗ « Une seule rouge » (C6) : « Avec une rouge, A est déjà réalisé. » Indice : « Pour quels nombres de rouges A est-il vrai ? »
- ✗ « Trois rouges » (C6) : « Avec trois rouges, il y en a au moins une : A est réalisé. » Indice : « Pour quels nombres de rouges A échoue-t-il ? »
- Après : 1, 2 et 3 s'encadrent, 0 reste seul. « $p(\overline{A}) = 1 - p(A)$ »

**21. `au-moins`, D, l'élève choisit la ligne**
- Scène : la grille repliée, trois rouges et deux blanches.
- Texte : « Deux boules tirées parmi trois rouges et deux blanches. » « On cherche la probabilité d'avoir au moins une rouge. » « Quelle ligne est juste ? »
- ✓ « 1 − 1/10 » : « Oui : une seule case n'a aucune rouge, B₁B₂. Il reste 9/10. »
- ✗ « 1 − 3/10 » (C6) : « 3/10, c'est deux rouges. Le contraire d'« au moins une », c'est « aucune ». » Indice : « Quelle case n'a pas de R ? »
- ✗ « 1 − 6/10 » (C6) : « 6/10, c'est exactement une rouge. Ce n'est pas le contraire. » Indice : « La paire R₁R₂ convient-elle ? »
- Après : neuf cases se hachurent d'un coup, puis B₁B₂ reste vide. « Par le chemin long : 6/10 + 3/10 = 9/10. »

**22. `inter`, Q** · tag « Urne du bac 2018, session normale »
- Scène : `urne` : cinq rouges portant 1 ; 1 ; 2 ; 2 ; 2, quatre blanches portant 1 ; 2 ; 2 ; 2.
- Texte : « On tire trois boules simultanément : 84 tirages. » « 14 donnent trois boules de même couleur. 21 donnent trois boules de même nombre. » « Combien donnent les deux à la fois ? »
- ✓ « 2 » : « Oui : les trois rouges portant 2, ou les trois blanches portant 2. $C_3^3 + C_3^3$. »
- ✗ « 35 » (C7) : « Tu as ajouté les 14 tirages de même couleur et les 21 de même nombre. Il faut ceux qui sont dans les deux listes. » Indice : « Écris un tirage qui convient, avec ses couleurs et ses nombres. »
- ✗ « 1 » : « Tu as trouvé une seule couleur. Regarde aussi l'autre. » Indice : « Écris un tirage qui convient. L'autre couleur en donne-t-elle un ? »
- Après : « A : même couleur. B : même nombre. « A et B à la fois » se note $A \cap B$ : on cherche les tirages **communs**. $p(A \cap B) = \dfrac{2}{84} = \dfrac{1}{42}$. »

**23. `reunion`, Q** · même urne, question ajoutée (le sujet ne la pose pas)
- Scène : la même urne ; « même couleur : 14 tirages » ; « même nombre : 21 tirages » ; « les deux : 2 tirages ».
- Texte : « 14 tirages donnent la même couleur, 21 le même nombre. » « On accepte maintenant l'un **ou** l'autre, ou les deux. » « Combien de tirages conviennent ? »
- ✓ « 33 » : « Oui : 14 + 21, moins les 2 tirages comptés deux fois. »
- ✗ « 35 » (C7) : « Les 2 tirages communs sont dans les 14 et dans les 21. Ils sont comptés deux fois. » Indice : « Où se trouvent les 2 tirages communs ? »
- ✗ « 31 » (C7) : « Tu as retiré les 2 tirages communs deux fois. Il faut les garder une fois. » Indice : « Un tirage commun convient-il ? »
- Après : « $p(A \cup B) = p(A) + p(B) - p(A \cap B)$. Ici, 33/84 = 11/28. » « Sans tirage commun, on ajoute simplement : A et B sont *incompatibles*. »

**24. `places`, Q**
- Scène : `places` : trois cases vides, 1er, 2e, 3e tirage ; six boules : deux blanches, quatre noires.
- Texte : « Trois tirages successifs, **avec remise**, parmi six boules : 216 tirages. » « On veut exactement deux blanches. » « Combien de tirages conviennent ? »
- ✓ « 48 » : « Oui : 2 × 2 × 4 = 16 pour blanche, blanche, noire. Et la noire peut sortir en 1er, en 2e ou en 3e : 3 × 16. »
- ✗ « 16 » (C8) : « 2 × 2 × 4 compte seulement blanche, blanche, noire. La noire peut aussi sortir en premier. » Indice : « La noire sort-elle toujours en dernier ? »
- ✗ « 96 » (C8) : « Tu as compté six ordres. Échanger les deux blanches est déjà compté dans 2 × 2 : seule la place de la noire change. » Indice : « Écris les ordres de couleurs possibles. »
- Après : les trois ordres s'écrivent en toutes lettres. « Dès que l'ordre compte, demande-toi : à quelles **places** ? 48/216 = 2/9. »

**25. `somme`, Q** · tag « Sciences expérimentales, 2024 normale » · question 2 (0,5)
- Scène : `urne` : l'énoncé, mot pour mot : « Une urne contient sept boules : quatre boules portant le numéro 1, deux boules portant le numéro 2 et une boule portant le numéro 3. »
- Texte : « On tire deux boules simultanément : 21 tirages. » « B : « La somme des numéros des boules tirées est 4 » » « Combien de tirages réalisent B ? »
- ✓ « 5 » : « Oui : 1 et 3, soit 4 × 1 ; ou 2 et 2, soit 1. Donc p(B) = 5/21. »
- ✗ « 4 » (C5) : « Tu as compté 1 et 3. La somme 4 s'obtient aussi avec 2 et 2. » Indice : « Écris toutes les paires de numéros dont la somme est 4. »
- ✗ « 2 » (C10) : « Deux paires de **numéros**, mais plusieurs boules portent le 1. » Indice : « Combien de boules portent le 1 ? »
- Après : « Une condition sur une somme : d'abord la liste des paires, ensuite le compte. »

### Partie 5. Au bac : à toi

**26. `bac-geste`, Q** · tag « Sciences expérimentales, 2019 normale »
- Scène : l'énoncé, mot pour mot : « Une urne contient dix boules : trois boules vertes, six boules rouges et une boule noire indiscernables au toucher. On tire au hasard et simultanément trois boules de l'urne. » Puis les trois événements A, B, C.
- Texte : « Voici l'exercice 3 de 2019. Il vaut 3 points. » « Quel est le premier geste ? »
- ✓ « Compter tous les tirages de trois boules » : « Oui : c'est $C_{10}^{3} = 120$, et il servira à toutes les questions. »
- ✗ « Calculer directement la probabilité de A » : « p(A) a un dénominateur. C'est lui qu'il faut d'abord. » Indice : « Que mets-tu en bas de la fraction ? »
- ✗ « Donner une chance sur trois à chaque couleur » (C10) : « Les couleurs n'ont pas la même chance : six rouges, une seule noire. Compte des boules. » Indice : « Quel mot de l'énoncé dit comment on tire ? »
- Après : « 120, comme les pompons : trois objets parmi dix. »

**27. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · question 1, p(A)
- Scène : la copie s'écrit ligne à ligne ; à droite, la raison ; la troisième ligne est vide.
- Texte : « Le sujet demande : « Montrer que p(A) = 1/120 et p(B) = 7/40 ». » « A : « Obtenir trois boules vertes. » » « Quelle est la ligne qui manque ? »
- Lignes : « Le tirage est simultané, et les boules sont indiscernables : il y a équiprobabilité. » ; « Card Ω = $C_{10}^{3}$ = 120 » ; **la ligne à choisir** ; après la réponse seulement, « p(A) = 1/120 ».
- ✓ « Card A = $C_3^3$ » : « Oui : les trois vertes, et c'est la seule façon. Card A = 1. »
- ✗ « Card A = $C_3^1$ » : « C'est choisir **une** verte. Il en faut trois. » Indice : « Combien de vertes faut-il prendre, parmi combien ? »
- ✗ « Card A = $A_3^3$ » (C4) : « Cela fait 6 : tu comptes les ordres en haut, alors que 120 est compté sans ordre. » Indice : « Comment a-t-on compté 120 ? »

**28. `bac-b`, Q** · question 1, p(B) (2 points avec p(A))
- Scène : l'urne : V V V, R R R R R R, N ; la ligne « Card B = … » vide.
- Texte : « B : « Obtenir trois boules de même couleur. » » « On doit trouver 7/40. » « Quelle ligne écris-tu ? »
- ✓ « $C_3^3 + C_6^3$ » : « Oui : trois vertes ou trois rouges, 1 + 20 = 21. Une seule noire ne peut pas en faire trois. 21/120 = 7/40. »
- ✗ « $C_3^3 \times C_6^3$ » (C5) : « Trois vertes **et** trois rouges, cela ferait six boules. » Indice : « Est-ce « et », ou « ou » ? »
- ✗ « $C_3^3 + C_6^3 + C_1^1$ » : « Le dernier terme tire une seule boule noire. Il en faut trois. » Indice : « Combien de boules doit contenir chaque tirage ? »

**29. `bac-c`, Q** · question 2 (1 point)
- Scène : la même urne ; p(A) = 1/120, p(B) = 7/40 ; aucune ligne écrite.
- Texte : « C : « Obtenir au moins deux boules de même couleur. » » « Quel est le chemin le plus court ? »
- ✓ « Compter les tirages de trois couleurs différentes » : « Oui : c'est le contraire de C, et il est court : 3 × 6 × 1 = 18. »
- ✗ « Compter les tirages d'exactement deux boules de même couleur » (C11) : « Ce chemin aboutit, mais il est long : il y en a 81, et il manque encore les 21 tirages d'une seule couleur. » Indice : « Dans quels tirages C échoue-t-il ? »
- ✗ « Compter encore les tirages de trois boules de même couleur » (C6) : « B, c'est trois de même couleur. « Au moins deux » en accepte aussi deux. » Indice : « Dans quels tirages C échoue-t-il ? »
- Après : « $p(C) = 1 - \dfrac{18}{120} = \dfrac{17}{20}$ » « « Au moins » dans l'énoncé : regarde d'abord si le contraire est plus court. »

**30. `seul-total`, Q** · tag « Sciences expérimentales, 2024 rattrapage » · question 1 (0,25)
- Scène : l'énoncé, mot pour mot : « Une urne contient huit boules : quatre boules blanches, trois boules noires et une boule verte. Toutes les boules sont indiscernables au toucher. On tire au hasard successivement et sans remise trois boules de l'urne. »
- Texte : « Un second exercice, plus seul. Cherche chaque question sur ta feuille avant de choisir. » « « Vérifier que le nombre de tirages possibles est égal à $336$ » » « 336 = 8 × 7 × 6. Pourquoi ce calcul ? »
- ✓ « L'ordre compte, et une boule tirée ne revient pas » : « Oui : c'est $A_8^3$. »
- ✗ « L'ordre compte, et une boule tirée peut revenir » (C2) : « Ce serait 8 × 8 × 8. » Indice : « Combien de boules reste-t-il au deuxième tirage ? »
- ✗ « L'ordre ne compte pas, et une boule tirée ne revient pas » (C3) : « Il faudrait encore diviser par 6 : on aurait 56. » Indice : « *Successivement* : y a-t-il une première boule ? »

**31. `seul-a`, Q** · question 2 (0,5)
- Scène : l'urne ; « Card Ω = 336 ».
- Texte : « « Calculer la probabilité de l'évènement $A$ : « Tirer trois boules blanches ». » » « Que trouves-tu ? »
- ✓ « 1/14 » : « Oui : $A_4^3 = 4 \times 3 \times 2 = 24$, et 24/336 = 1/14. »
- ✗ « 1/84 » (C4) : « $C_4^3 = 4$ compte sans ordre, 336 avec ordre. » Indice : « Comment as-tu compté 336 ? »
- ✗ « 4/21 » (C2) : « Tu as fait 4³/336. Une blanche tirée ne revient pas. » Indice : « Combien de blanches reste-t-il au deuxième tirage ? »

**32. `seul-b`, Q** · question 3 (0,75)
- Scène : l'urne ; « Card Ω = 336 ».
- Texte : « « Montrer que la probabilité de l'évènement B : «Tirer trois boules de même couleur » est p(B) = 5/56 » » « Quelle ligne est juste ? »
- ✓ « ($A_4^3 + A_3^3$) / 336 » : « Oui : 24 + 6 = 30, et 30/336 = 5/56. En haut comme en bas, l'ordre compte. »
- ✗ « ($C_4^3 + C_3^3$) / 336 » (C4) : « En haut, sans ordre ; en bas, avec ordre. Compte des deux côtés de la même façon. » Indice : « Comment as-tu compté 336 ? »
- ✗ « ($A_4^3 \times A_3^3$) / 336 » (C5) : « Trois blanches **ou** trois noires : on ajoute. » Indice : « Peut-on avoir les deux dans le même tirage ? »

**33. `seul-c`, Q** · question 4 (0,5)
- Scène : l'urne ; p(A) = 1/14 et p(B) = 5/56.
- Texte : « « Calculer la probabilité de l'évènement C : « Obtenir au moins deux couleurs différentes ». » » « Cherche d'abord sur ta feuille. » « Que trouves-tu ? »
- ✓ « 51/56 » : « Oui : « au moins deux couleurs » est le contraire de « une seule couleur ». 1 − 5/56. »
- ✗ « 5/56 » : « C'est p(B). C est son contraire. » Indice : « Quand C échoue-t-il ? »
- ✗ « 13/14 » (C6) : « Tu as fait 1 − p(A). Trois noires ne font pas non plus deux couleurs. » Indice : « Quels tirages n'ont qu'une couleur ? »

**34. `double`, Q** · tag « Sciences expérimentales, 2022 normale » · question 4 (0,75)
- Scène : `table` : l'urne (trois blanches, trois vertes, quatre rouges, trois tirées parmi dix) et une copie : « p(D) = ($C_4^2 \times C_8^1$) / 120 ».
- Texte : « D : « Obtenir au moins deux boules rouges ». » « Cette copie choisit deux rouges, puis une boule parmi les huit restantes. » « Que vaut-elle ? »
- ✓ « Fausse : elle compte plusieurs fois les trios de rouges » : « Oui : R₁R₂ puis R₃, ou R₁R₃ puis R₂ : le même trio, compté trois fois. »
- ✗ « Fausse : elle oublie les tirages de trois rouges » (C9) : « La boule prise parmi les huit restantes peut être rouge : ces tirages y sont, mais trop souvent. » Indice : « Écris deux façons d'obtenir R₁R₂R₃. »
- ✗ « Juste : deux rouges, puis n'importe quelle troisième » (C9) : « Le trio R₁R₂R₃ s'obtient de trois façons : il est compté trois fois. » Indice : « Écris deux façons d'obtenir R₁R₂R₃. »
- Après : « Sépare les cas : exactement deux, $C_4^2 \times C_6^1 = 36$ ; exactement trois, $C_4^3 = 4$. $p(D) = \dfrac{40}{120} = \dfrac{1}{3}$. »

### Partie 6. Bilan

**35. `fin`**
- Retour aux pompons : « Dix couleurs, trois brins : 120. Dix boules, trois tirées : 120. »
- Les quatre questions à se poser, dans l'ordre : « Remet-on ? » · « L'ordre compte-t-il ? » · « Puis, ou, à la fois, au moins ? » · « Ai-je compté le haut comme le bas ? »
- Puis « piège → exercice » (§5) et la suite : « Et si on te dit quelque chose sur le tirage ? » (leçon 2).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Deux choix qui se suivent s'ajoutent (`additif-vs-multiplicatif`) | `remise` | `trois-fils`, `puissance`, `symetrie` | G1 |
| C2 | Remise et sans remise confondues ; p^n pour n^p (`remise-avec-vs-sans`, `base-exposant-inverse`) | `sans-remise` | `puissance`, `simultane`, `rappel`, `seul-total` | G1 |
| C3 | L'ordre compte toujours, ou on divise par p au lieu de p! (`ordre-arrangement-vs-combinaison`) | `ordre` | `paquets`, `diviser`, `retour`, `rappel` | G1, G2 |
| C4 | Haut et bas de la fraction comptés différemment (`proba-quotient-denombrement`) | `deux-comptes` | `bac-copie`, `seul-a`, `seul-b` | G3 |
| C5 | Choix qui se suivent ajoutés, cas séparés multipliés ou oubliés | `et` | `ou`, `somme`, `bac-b`, `seul-b` | G3 |
| C6 | Le contraire d'« au moins un » est « un seul » ou « tous » | `contraire` | `au-moins`, `bac-c`, `seul-c` | G4 |
| C7 | La réunion est toujours une somme ; l'intersection, un produit ou une somme | `inter` | `reunion` | G5 |
| C8 | Avec ordre, oublier les places | `places` | | G4 |
| C9 | « Au moins deux » : en choisir deux, puis n'importe quoi | `double` | | G6 |
| C10 | Les couleurs ont la même chance | `savoir` | `proba`, `et`, `somme`, `bac-geste` | G3 |
| C11 | Ne pas penser au contraire devant « au moins » (bible, B3) | `bac-c` | `seul-c` | G4, G6 |

## 6. Au bac

- **Exemple commenté** : 2019 N, exercice 3, entier (3 points). Il a les trois outils : « et », « ou », le contraire. Il redonne 120.
- **Exemple que l'élève mène** : 2024 R, exercice 3 (2 points) : quatre questions, toutes faites par l'élève sur sa feuille, puis choisies à l'écran.
- **Un piège, seul** : 2022 N, question 4.
- **Deux questions prises à part** : 2018 N, p(C) (`inter`) ; 2024 N, question 2 (`somme`).
- **Pour les gabarits** : 2017 R (quatre boules), 2018 N et 2018 R (couleur, nombre, somme), 2024 N, 2025 N.
- La réunion avec tirages communs est au cadre ; aucun des sujets lus ne la demande. Une étape, dite « question ajoutée ».
- En SM : jamais en session normale lue ; au rattrapage, 3,75 points sur les 19 relevés, dont deux questions de comptage pur en 2019 R (2 points, leçon 4). 2013 R en demande aussi au passage.

## 7. Exercices générés (`exercices/denombrement.js`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `quel-modele` | 1 | sexp 2.5.1, sm 2.3.1 | Une situation parmi neuf (code, podium, comité, poignée de boules, mot, cadenas…), n de 4 à 10, p de 2 à 4 : le modèle, puis le nombre | les deux autres modèles (C2, C3) ; n × p (C1) ; pⁿ (C2) |
| G2 `combinaison` | 1 | sexp 2.5.1, sm 2.3.1 | $C_n^p$ à la main, n ≤ 12 ; symétrie, cas 0, 1, n | $A_n^p$ ; division par p (C3) ; 0 pour $C_n^0$ |
| G3 `deux-couleurs` | 2 | sexp 2.5.2, sm 2.3.2 | Urne à deux couleurs, 2 ou 3 boules, simultané ou successif : p(toutes rouges), p(une de chaque), p(même couleur) | haut et bas mélangés (C4) ; et, ou (C5) ; couleurs égales (C10) |
| G4 `au-moins` | 2 | sexp 2.5.2, sm 2.3.2 | Trois tirages, avec ou sans remise : p(au moins une), p(exactement deux) | contraire faux (C6) ; places oubliées (C8) |
| G5 `couleur-et-nombre` | 2 | sexp 2.5.2, sm 2.3.2 | Boules colorées et numérotées (forme de 2018 N) : p(A), p(B), p(A ∩ B), p(A ∪ B) ; une somme de numéros (forme de 2018 R et 2024 N) | somme sans correction (C7) ; intersection prise pour un produit |
| G6 `type-bac` | 3 | toutes | Forme de 2019 N et 2022 N : trois couleurs, trois ou quatre boules, quatre questions enchaînées dont une « au moins deux » | double compte (C9) ; terme impossible gardé |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre (SExp 50/35/15 ; SM 40/40/20, donc plus de niveau 3) ; la séance tire selon ces poids.
Rejets : deux options égales après simplification ; un événement de probabilité 0 ou 1 ; une couleur moins nombreuse que ce qu'on en demande, sauf dans G6 où c'est le piège voulu ; un total au-dessus de 1 000. Réponses en fraction, tolérance nulle sur la fraction simplifiée.
Le code énumère tous les tirages et compare à la formule, pour chaque graine.

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** (énumération) : 25, 20, 10 ; 60, 10 ; 720, 120 ; 45 ; 210 ; 3/10, 6/20, 6/10, 4/10, 9/10 ; 2018 N : 84, 14, 21, 2, 33 ; 2024 N : 21, 5 ; 48/216 ; 2019 N : 1/120, 7/40, 17/20, et 81 + 21 + 18 = 120 ; 2024 R : 336, 1/14, 5/56, 51/56 ; 2022 N : 1/3, et la copie fautive 48/120.

**Histoire : une place.** Ibn Mun'im, mathématicien et médecin à Marrakech vers 1200, mort en 1228. Son livre, *Fiqh al-ḥisāb*, consacre un chapitre entier à la combinatoire ; il y demande combien de pompons de 3 couleurs on fait avec des fils de 10 couleurs. La soie n'est pas à l'écran : la source lue dit « fils de couleur ».
[S : module pédagogique de la [MAA](https://old.maa.org/sites/default/files/pdf/upload_library/46/Schwartz_Modules/combos+sums+(Stats+Finite).pdf), lu par extrait ; [Wikipedia](https://en.wikipedia.org/wiki/Ahmad_ibn_Munim_al-Abdari)]
La traduction de référence est celle d'A. Djebbar ([Orsay, 1985](https://bibliotheque.imo.universite-paris-saclay.fr/media/filer_public/fb/b1/fbb1f217-5037-44f8-b667-29dbcc0523e5/d_djebbar_85_01.pdf)), non lue ici. Ne pas dire « le premier au monde ». Que son texte donne lui-même 120 n'est pas vérifié (Djebbar inaccessible le 24 décembre : erreur 503) : l'écran ne le lui attribue pas.

**Points ouverts.**
- $C_n^p$ et $A_n^p$ : un [cours marocain de SM](https://www.alloschool.com/element/136058/pdf) écrit $C_n^k$ [S] ; rien de lu pour $A_n^p$, et aucun document officiel. Décision du 24 décembre : on garde les deux ; les fiches `combinaison` et `arrangement` disent en mots ce que chaque écriture compte, et `combinaison` montre aussi $\binom{n}{p}$.
- « Card Ω » : aucun barème lu ne tranche ; la fiche `cardinal` dit qu'une phrase en français convient aussi à la leçon.
- 2024 R (`seul-*`) : relu mot pour mot sur le scan le 24 décembre (element/145811, upload-87502, p. 3), conforme.
- L'exigence « il y a équiprobabilité » dans la copie : la leçon la donne comme la raison du calcul, jamais comme une exigence du correcteur.

**Décidé par défaut.** Les fils et les boules portent des lettres, jamais une couleur seule. Une seule histoire. Le triangle de Pascal est une fiche.

**Fiches** : `factorielle`, `arrangement`, `combinaison`, `p-liste`, `evenement-contraire`, `incompatibles`, `equiprobabilite`, `cardinal`, `triangle-pascal` (« pour aller plus loin »).

## 9. Critiques traitées (24 décembre 2026)

Deux critiques indépendantes, pédagogie et fidélité au bac ; chaque constat vérifié avant d'être suivi.
- **Suivi, bloquants** : `ordre`, `places` et `bac-c` donnaient l'idée dans le texte ; l'intersection était évaluée sans être enseignée (étape `inter`, sur p(C) de 2018 N) ; ne pas penser au contraire est devenu C11.
- **Suivi** : `puissance` remis dans l'ordre, sur les mêmes fils ; 25 ajouté à `sans-remise` ; `deux-comptes` montre enfin le mélange ; `ou` en trois lignes ; `traduire` avant `contraire`, avec une intruse, sur une urne dite ; `bac-copie` avec une ligne à choisir ; `seul-a` rendue à l'élève ; `somme` ajoutée (deux sujets la demandent) ; la lettre B réservée à « blanche » ; chaque scène rattachée à une scène existante ; retours de `places` et `double` réparés.
- **Suivi en partie** : le tirage multiple reste montré dans `deux-comptes` sans contredire `simultane` (« une seule fois », puis « la même part »).
- **Non suivi** : retirer $A_n^p$ des écrans. Les sujets ne l'impriment pas, mais l'élève en a besoin pour écrire son calcul ; la réserve est au §8.

## 10. Seconde relecture, avant l'écriture (24 décembre 2026)

Tous les nombres recalculés par énumération (`denombrement-outils.js` compare chaque valeur à sa formule), les cinq sujets cités relus sur les scans.
- **Réponse donnée d'avance** : `symetrie` (le texte disait l'idée et la scène montrait les deux boules laissées), `bac-copie` (« = 1 » se lisait avec 1/120 et 120), `paquets` (les listes étaient déjà rangées par six), `proba` (« dix cases » écrivait le dénominateur).
- **Options** : `ou` avait deux leurres égaux, (3 × 1)/10 et 3/10 ; `au-moins`, `puissance`, `bac-geste` et `bac-c` avaient une option d'une autre forme ; à `inter`, 294 était exclu par « 84 tirages ».
- **Calcul** : `bac-c` annonçait quatre calculs sans les montrer ; compter « exactement deux » est un chemin juste mais long : la question demande maintenant le plus court.
- **Énoncé incomplet** : `inter` réfutait 35 par « 14 et 21 », jamais donnés avant ; ils entrent dans le texte, et leur calcul dans la suite.
- **Sources** : « soie » retiré de l'écran ; plus aucun [À VÉRIFIER] affiché.

**Écarts pris en écrivant, après la relecture de la leçon** (elle fait foi sur ces points) :
- `double` : les options disent maintenant combien de fois les trios de rouges sont comptés, au lieu de « juste » ou « fausse ».
- `fin` : « ou » se résume par « on ajoute, moins les communs », et « on divise par le nombre d'ordres » porte sa condition, sans remise.
- `inter` et `reunion` nomment l'intersection et la réunion, les mots du cadre ; la leçon dit ce que note $A\cup B$.
- Bilan de fin : une ligne « les couleurs prises pour des cas égaux » ; un piège n'est plus rangé sous un autre nom que le sien.
- Exercices : un tirage est rejeté quand une erreur visée donnerait la bonne réponse ; la tolérance est celle de la consigne (0,001).
- `diviser` : les options gardent toutes le 6 (÷, ×, −), puisque l'étape d'avant vient de le donner ; « diviser par p » se teste à `retour`.
- `ordre` : le pli montre d'abord OR rejoindre RO, seule, puis les neuf autres cases une à une.
- `places` : chaque rangée porte ses trois nombres de choix et son 16 ; `reunion` : la figure dit les deux tirages comptés deux fois.
- `seul-total` : options sur une ligne ; `seul-c` : p(B) n'est plus rappelé au-dessus de la question.
- `fin` : « puis », « ou », « à la fois », « au moins » ont chacun leur ligne.
