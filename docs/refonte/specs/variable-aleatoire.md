# La variable aléatoire et la loi binomiale : plan v3 (`variable-aleatoire`, maths, toutes les filières)

> **Statut : plan relu et corrigé le 24 décembre 2026 (§10), leçon écrite d'après lui (§11).** Leçon 3 sur 4 des probabilités ; le découpage est dans
> [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§5). Les textes d'écran sont des propositions à polir ;
> les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : `docs/sujets/maths/{denombrement,probabilites-conditionnelles}.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md`
> (second lecteur passé le 24 décembre 2026 pour les sujets cités). Leçon minée, non portée : `content/maths/probabilites-conditionnelles/` (R5b, R5c).

**41 étapes** (40 au plan, plus `ranger`), « Vérifie » en 18ᵉ (44 %). Sept gabarits : les six du §7, et la variante SM.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.5.5` (p. 4) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses différents paramètres. » | `nombre` à `rappel`, les `bac-*`, `seul-arret` à `seul-produit` | G1 à G3, G6 |
| `sm 2.3.5` (p. 5) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses divers paramètres. » | les mêmes | les mêmes |
| `sexp 2.5.6` (p. 4) « Reconnaitre la loi binomiale et l'appliquer dans des situations variées. » | `chemin` à `moyenne-bin`, `seul-param` à `seul-trois` | G4 à G6 |
| `sm 2.3.7` (p. 5) « Reconnaitre la loi binomiale et l'appliquer dans des situations probabilistes. » | les mêmes | les mêmes |

« Différents paramètres » : l'espérance, la variance, l'écart type [DÉDUIT : le cadre ne les nomme pas ; la bible, B4, donne les trois]. En SExp, l'espérance est tombée deux fois en 16 sessions, la variance jamais ;
en SM, la variance une fois (2010 R). On enseigne les trois, et la variance en quatre étapes seulement. L'écart type n'est dans aucun sujet lu.

### 1.2 Hors de cette leçon
- La fonction de répartition : `sm 2.3.6`, leçon 4 (SM). Un élève de PC ou de SVT n'en voit rien.
- Les lois continues, la loi géométrique sous son nom : absentes du cadre. Le tirage « jusqu'à la première blanche » se traite à la main (2023 R).

### 1.3 Ce que l'élève sait déjà
Compter un tirage (leçon 1), multiplier le long d'un chemin (leçon 2). `savoir` teste le premier ; `chemin` refait le second.

## 2. La chaîne des idées

1. **Énigme.** Un jeu : gagner 20 points de temps en temps, en perdre 5 souvent. Et sur un très grand nombre de parties ?
2. **Un nombre par résultat.** On range les tirages par valeur : des colonnes. C'est la loi.
3. **La somme fait 1.** Tous les tirages sont rangés, aucun deux fois.
4. **La moyenne à la longue.** Chaque valeur pèse ce que pèse sa colonne. C'est l'espérance.
5. **L'écart.** Deux jeux de même moyenne ne se ressemblent pas.
6. **Répéter.** Un chemin, puis le nombre de chemins : la loi binomiale.
7. **La copie.** 2017 rattrapage commenté ; 2018 et 2025 normales, puis 2023, que l'élève mène.

## 3. La figure-clé : les tirages se rangent en colonnes

Scène `loi` : copie adaptée de `poly`, mode bâtons, avec `moy` et `sig` (`biometrie-scenes-a.js`). Les dix cases de la leçon 1 (deux boules parmi trois rouges et deux blanches) glissent au-dessus de 0, 1 ou 2 : une case, six cases, trois cases.

| Paramètre | Ce qu'il fait |
|---|---|
| `def` | la loi dessinée, en fractions exactes |
| `range` | 0 à 1 : les cases quittent la grille et s'empilent sur leur valeur |
| `ax` | 0 : hauteur en cases ; 1 : hauteur en probabilité |
| `moy` | 0 à 1 : la pointe se pose sous l'axe, au point d'équilibre |
| `sig` | 0 à 1 : le segment de largeur 2σ |
| `cpt` | 0 ou 1 : les hauteurs écrites |
| `tab` | 0 à 1 : les hauteurs descendent dans un tableau xᵢ, p(X = xᵢ) |

**Garde (M9)** : `range`, `moy`, `sig` et `cpt` valent 0 avant la réponse qu'ils donnent. **Mouvement réduit** : l'état final.
**À 390 px** : cinq colonnes au plus ; les fractions s'écrivent au-dessus, sur deux lignes.

| Scène | Copiée de | Étapes |
|---|---|---|
| `loi` | `poly`, mode bâtons (`biometrie-scenes-a.js`) | `savoir`, `nombre` à `evenement`, `centre`, `deux-jeux`, `galton`, `reconnaitre` |
| `table` | `table` (`biometrie-scenes-b.js`), qui calcule déjà xᵢpᵢ et les carrés des écarts | `jeu`, `gain`, `longue`, `esperance`, `juste`, `carres` à `rappel`, `cartes`, `moyenne-bin`, le bac |
| `arbre` | `schema`, jeu `synthese` (`respiration-fermentation-scenes-b.js`) | `chemin` à `formule`, `seul-x2`, `seul-arret`, `seul-produit` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`variable-aleatoire-outils.js`) : `loi(def)`, `esp(loi)`, `varr(loi)`, `bin(n,p,k)` en fractions exactes. Un test vérifie que chaque loi a pour somme 1.
**Deux lois, deux noms** : X, les rouges parmi deux boules (1/10, 6/10, 3/10) ; Z, les buts d'une équipe en un match, nombres inventés (1/10, 3/10, 4/10, 2/10). Z sert de `somme` à `variance` : moyenne 1,7, moyenne simple 1,5, valeur la plus probable 2, trois nombres distincts.

## 4. Les 40 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation. ✓ la bonne ; C1 à C10 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `loi`, `range` 0 : les dix cases, une par paire de boules ; R₁, R₂, R₃ rouges, B₁, B₂ blanches.
- Texte : « Une urne : trois boules rouges, deux blanches. » « On en tire deux simultanément : voici les dix tirages. » « Quelle est la probabilité d'avoir deux rouges ? »
- ✓ « 3/10 » : « Oui : R₁R₂, R₁R₃, R₂R₃, sur dix tirages. »
- ✗ « 6/10 » : « Tu as compté R₁R₂ et R₂R₁. Ici, c'est une seule case. » Indice : « Nomme les cases qui n'ont que des R. »
- ✗ « 9/25 » : « C'est 3/5 × 3/5, avec remise. Les deux boules sont prises ensemble. » Indice : « Nomme les cases qui n'ont que des R. »

### Partie 1. Un jeu

**2. `jeu`, P (`sansMarque`)**
- Scène : `table` : un dé ; deux lignes, « 6 : +20 points » et « autre : −5 points ».
- Texte : « On lance un dé. Un 6 te donne 20 points. » « Sinon, tu perds 5 points. » « Tu joues 600 fois. Comment finis-tu ? »
- « Avec beaucoup de points », « Avec moins qu'au début », « À peu près comme au début » : un seul retour pour les trois : « Garde ton idée : on va la calculer. »
- Après : « Pour répondre, il faut un nombre pour chaque résultat, et la chance de chacun. »

### Partie 2. Un nombre pour chaque résultat

**3. `nombre`, Q**
- Scène : les dix cases ; la case R₁B₂ encadrée.
- Texte : « À chaque tirage, on associe un nombre X : le nombre de boules **rouges**. » « Le tirage encadré est R₁B₂. » « Que vaut X ? »
- ✓ « 1 » : « Oui : une rouge dans cette paire. »
- ✗ « 6/10 » (C2) : « C'est une probabilité. X est un nombre de boules. » Indice : « Combien de R dans la case ? »
- ✗ « 2 » : « Il y a deux boules, mais X ne compte que les rouges. » Indice : « Combien de R dans la case ? »
- Après : « X est une variable aléatoire : elle donne un nombre à chaque résultat. »

**4. `valeurs`, Q**
- Scène : les dix cases.
- Texte : « Avant toute probabilité, une question. » « Quelles valeurs X peut-elle prendre ? »
- ✓ « 0, 1 et 2 » : « Oui : B₁B₂ n'a aucune rouge, et on ne tire que deux boules. »
- ✗ « 1 et 2 » : « Il existe un tirage sans aucune rouge. » Indice : « Cherche la case qui n'a pas de R. »
- ✗ « 0, 1, 2 et 3 » : « Il y a trois rouges dans l'urne, mais on ne prend que deux boules. » Indice : « Combien de boules tires-tu ? »
- Après : « Commence par là : sans la liste des valeurs, on en oublie une. »

**5. `loi`, P** · figure-clé, geste de l'élève (`ctl: glisser`)
- Scène : les dix cases ; dessous, un axe avec 0, 1, 2, vide.
- Texte : « Pose R₁B₂, B₁B₂ et R₂R₃ au-dessus de leur valeur. » « Les sept autres cases vont suivre. » « À quoi vont ressembler les trois colonnes ? »
- « Trois colonnes de même hauteur » (C1) : « Trois valeurs ne veut pas dire trois chances égales. Ce sont les cases qui ont la même chance. »
- « La plus haute au-dessus de 1 » (`vrai`) : « Oui : six cases ont une rouge et une blanche. »
- « La plus haute au-dessus de 2 » : « Les rouges sont plus nombreuses, mais seules trois paires sont toutes rouges. »
- Après : les cases glissent : 1, 6, 3. « p(X=0) = 1/10, p(X=1) = 6/10, p(X=2) = 3/10. C'est la **loi** de X. » Puis les hauteurs descendent dans un tableau (`tab`) : « Au bac, la loi s'écrit ainsi : les valeurs en haut, les probabilités en bas. »

**6. `somme`, Q**
- Scène : `loi` : quatre colonnes : 0 : 1/10 ; 1 : 3/10 ; 3 : 2/10 ; la colonne de 2 est vide.
- Texte : « Z est le nombre de buts d'une équipe en un match. » « Voici sa loi, avec un trou. » « Que vaut p(Z=2) ? »
- ✓ « 4/10 » : « Oui : la somme fait 1, car chaque match est rangé une fois et une seule. »
- ✗ « 1/4 » (C1) : « Quatre valeurs, mais pas la même chance pour chacune. » Indice : « Tous les matchs sont rangés : combien font les quatre colonnes ensemble ? »
- ✗ « 6/10 » : « C'est la somme des trois autres. Il faut ce qui manque pour aller à 1. » Indice : « Où sont rangés les matchs qui manquent ? »
- Après : « Contrôle gratuit : à la fin d'un tableau de loi, **fais la somme**. »

**7. `evenement`, Q**
- Scène : la même loi, complète : 1/10, 3/10, 4/10, 2/10.
- Texte : « On veut la probabilité de marquer **au moins** 2 buts. » « On l'écrit p(Z ≥ 2). » « Que vaut-elle ? »
- ✓ « 6/10 » : « Oui : les colonnes de 2 et de 3, soit 4/10 + 2/10. »
- ✗ « 2/10 » : « Tu as gardé Z = 3 seulement. « Au moins 2 » garde aussi 2. » Indice : « La valeur 2 convient-elle ? »
- ✗ « 4/10 » : « C'est exactement 2. Trois convient aussi. » Indice : « La valeur 3 convient-elle ? »

**8. `gain`, Q**
- Scène : `table` : le jeu du dé, sans sa loi.
- Texte : « Retour au jeu. G est le nombre de points gagnés en une partie. » « Un 6 donne 20 points, le reste en retire 5. » « Quelle est la loi de G ? »
- ✓ « p(G=20) = 1/6 et p(G=−5) = 5/6 » : « Oui : deux valeurs, et une perte est une valeur négative. »
- ✗ « p(G=20) = 1/2 et p(G=−5) = 1/2 » (C1) : « Deux valeurs, mais une seule face sur six donne 20. » Indice : « Combien de faces donnent −5 ? »
- ✗ « p(G=20) = 1/6 et p(G=5) = 5/6 » (C3) : « Perdre 5 points, c'est G = −5. » Indice : « Ton total monte-t-il ou descend-il ? »

### Partie 3. Sur un grand nombre de parties

**9. `longue`, Q**
- Scène : `table` : « 600 parties : environ 100 fois un 6, environ 500 fois autre chose ».
- Texte : « Joue 600 fois : on attend environ cent 6. » « Les 500 autres parties te coûtent chacune 5 points. » « Quel total attends-tu ? »
- ✓ « Environ −500 » : « Oui : 100 × 20 = 2 000 gagnés, 500 × 5 = 2 500 perdus. »
- ✗ « Environ +1 500 » (C2) : « Tu as retiré 500, le nombre de parties perdues. Chacune coûte 5 points. » Indice : « Combien de **points** perds-tu en tout ? »
- ✗ « Environ 0 » : « Compare les points gagnés aux points perdus. » Indice : « Calcule séparément ce que tu gagnes et ce que tu perds. »
- Après : « −500 en 600 parties, soit −5/6 de point par partie. Tu avais parié : regarde. »

**10. `esperance`, D, l'élève choisit la ligne**
- Scène : `table` : la loi de G.
- Texte : « On veut −5/6 sans jouer 600 fois. » « Il suffit de la loi : 20 avec 1/6, −5 avec 5/6. » « Quelle ligne donne la moyenne par partie ? »
- ✓ « 20 × 1/6 + (−5) × 5/6 » : « Oui : 20/6 − 25/6 = −5/6. Chaque valeur est multipliée par sa chance. »
- ✗ « (20 + (−5)) / 2 » (C4) : « Deux valeurs, donc on divise par 2 ? Ce serait vrai si on gagnait une fois sur deux. » Indice : « Gagne-t-on aussi souvent que l'on perd ? »
- ✗ « 20 × 1/6 + 5 × 5/6 » (C3) : « Les pertes sont devenues des gains. » Indice : « Le résultat est-il bien négatif ? »
- Après : « $E(X) = x_1p_1 + x_2p_2 + \dots + x_np_n$ : l'**espérance**, la moyenne sur un très grand nombre de parties. »

**11. `centre`, Q** · figure-clé
- Scène : `loi` : les quatre colonnes de Z : 1/10, 3/10, 4/10, 2/10 au-dessus de 0, 1, 2, 3 ; pas de pointe.
- Texte : « Retour aux buts. » « Voici la loi de Z. » « Que vaut son espérance ? »
- ✓ « 1,7 » : « Oui : 0 × 1/10 + 1 × 3/10 + 2 × 4/10 + 3 × 2/10 = 17/10. »
- ✗ « 1,5 » (C4) : « C'est la moyenne de 0, 1, 2 et 3, sans leurs chances. » Indice : « Multiplie chaque valeur par sa probabilité. »
- ✗ « 2 » (C5) : « C'est la valeur la plus probable, pas la moyenne. » Indice : « Multiplie chaque valeur par sa probabilité. »
- Après : la pointe se pose à 1,7 : les colonnes tiennent en équilibre. « Personne ne marque 1,7 but : c'est une moyenne, pas un résultat. »

**12. `juste`, Q**
- Scène : `table` : le jeu du dé ; le gain du 6 est un cadre vide.
- Texte : « On change le jeu. Tout autre résultat que 6 fait toujours perdre 5 points. » « On veut une espérance nulle. » « Combien un 6 doit-il rapporter ? »
- ✓ « 25 points » : « Oui : un 6 pour cinq pertes de 5 points. 25/6 − 25/6 = 0. »
- ✗ « 5 points » (C4) : « Un 6 arrive cinq fois moins souvent que le reste. Il doit payer cinq pertes. » Indice : « Un 6 et une perte arrivent-ils aussi souvent ? »
- ✗ « 30 points » : « Tu as compté six pertes. Sur six faces, l'une est le 6. » Indice : « Combien de faces font perdre ? »

### Partie 4. Deux jeux à pile ou face

**13. `deux-jeux`, P**
- Scène : `loi` : deux lois ; à gauche −1 et 1, à droite −10 et 10, chaque colonne à 1/2.
- Texte : « L'un des jeux fait gagner ou perdre 1 point, l'autre 10. » « En quoi diffèrent-ils ? »
- « En rien : même espérance, même jeu » (C6) : « Les deux espérances sont nulles, oui. Mais dans le second, on peut perdre dix fois plus. »
- « Le second s'écarte plus de sa moyenne » (`vrai`) : « Oui : même centre, mais les valeurs sont plus loin. »
- « Le second rapporte plus en moyenne » : « Calcule : −10/2 + 10/2 = 0, comme le premier. »
- Après : « L'espérance dit où est le centre. Il faut un second nombre pour l'écart. »

**14. `carres`, Q**
- Scène : `table` : les écarts à la moyenne du second jeu : −10 et +10.
- Texte : « On veut mesurer l'écart moyen au centre. » « Les écarts sont −10 et +10, une chance sur deux chacun. » « Quelle moyenne distingue ce jeu du premier ? »
- ✓ « La moyenne des carrés des écarts » : « Oui : (100 + 100)/2 = 100, contre 1 pour le premier jeu. »
- ✗ « La moyenne des écarts » (C6) : « −10 et +10 s'annulent : elle vaut 0 pour les deux jeux. » Indice : « Calcule-la pour les deux jeux. »
- ✗ « Le carré de la moyenne des écarts » (C6) : « La moyenne vaut déjà 0, et son carré aussi. » Indice : « À quel moment les signes s'annulent-ils ? »
- Après : « C'est la **variance** V(X). Sa racine carrée est l'**écart type** σ(X) : ici 10 points. »

**15. `moyenne-carres`, D, l'élève choisit la ligne**
- Scène : `table` : Z, E(Z) = 1,7 ; ligne des écarts : −1,7 ; −0,7 ; 0,3 ; 1,3 ; leurs carrés ; « moyenne des carrés des écarts : V(Z) = 0,81 ».
- Texte : « Avec 1,7, les écarts sont longs à calculer. » « Un chemin plus court passe par $E(Z^2)$, la moyenne des carrés de Z. » « Quelle ligne donne $E(Z^2)$ ? »
- ✓ « 0² × 1/10 + 1² × 3/10 + 2² × 4/10 + 3² × 2/10 » : « Oui : on élève les valeurs au carré, pas les chances. On trouve 3,7. »
- ✗ « 0 × (1/10)² + 1 × (3/10)² + 2 × (4/10)² + 3 × (2/10)² » (C2) : « Tu as élevé les probabilités au carré. » Indice : « Qu'est-ce qui est au carré dans $Z^2$ ? »
- ✗ « (0 × 1/10 + 1 × 3/10 + 2 × 4/10 + 3 × 2/10)² » (C6) : « C'est le carré de la moyenne, 2,89. On veut la moyenne des carrés. » Indice : « Dans quel ordre : le carré, puis la moyenne ? »

**16. `variance`, D, l'élève choisit la ligne**
- Scène : `table` : « E(Z) = 1,7 ; E(Z²) = 3,7 ; V(Z) = 0,81 ».
- Texte : « Avec ces deux moyennes, on retrouve 0,81 en une ligne. » « Laquelle ? »
- ✓ « 3,7 − 1,7² » : « Oui : 3,7 − 2,89 = 0,81, et σ(Z) = 0,9. »
- ✗ « 3,7 − 1,7 » (C6) : « Cela donne 2. Il manque un carré sur E(Z). » Indice : « Calcule la ligne : trouves-tu 0,81 ? »
- ✗ « 1,7² − 3,7 » : « Cela donne −0,81. Une moyenne de carrés n'est jamais négative. » Indice : « Calcule la ligne : trouves-tu 0,81 ? »
- Après : « $V(X) = E(X^2) - \left(E(X)\right)^2$, et $\sigma(X) = \sqrt{V(X)}$. »

**17. `rappel`, Q, « Vérifie »**
- Scène : `table` : un dé ; « 1, 2, 3 ou 4 : 0 point » ; « 5 ou 6 : 3 points ».
- Texte : « Pause. Sans regarder en arrière. » « Y est le nombre de points gagnés en un lancer. » « Quelle est l'espérance de Y ? »
- ✓ « 1 » : « Oui : 0 × 4/6 + 3 × 2/6. En moyenne, un point par lancer. »
- ✗ « 1,5 » (C4) : « C'est la moyenne de 0 et 3. Mais 0 arrive deux fois plus souvent. » Indice : « Combien de faces donnent 3 points ? »
- ✗ « 1/3 » (C2) : « C'est p(Y=3), une probabilité. » Indice : « Multiplie chaque gain par sa chance. »

### Partie 5. Répéter la même expérience

**18. `chemin`, Q**
- Scène : `arbre` : trois lancers ; un seul chemin tracé : S, puis S̄, puis S̄ ; ses branches sans nombre.
- Texte : « On lance un dé trois fois. Succès S : 5 ou 6, soit 1/3. Échec S̄ : 2/3. » « Un lancer n'influence pas les autres : ils sont **indépendants**. » « Quelle est la probabilité du chemin S, S̄, S̄ ? »
- ✓ « 1/3 × 2/3 × 2/3 » : « Oui : le long d'un chemin, on multiplie. Cela fait 4/27. »
- ✗ « 1/3 + 2/3 + 2/3 » : « Tu as ajouté, et cela dépasse 1. Le long d'un chemin, on multiplie. » Indice : « Le long d'un chemin, que fait-on ? »
- ✗ « 1/3 » (C7) : « Tu n'as compté que le succès. Les deux échecs doivent arriver aussi. » Indice : « Que se passe-t-il au deuxième lancer ? »

**19. `chemins`, Q**
- Scène : l'arbre entier, huit chemins, sans lettre au bout.
- Texte : « On veut **exactement un** succès en trois lancers. » « S, S̄, S̄ convient, et sa probabilité est 4/27. » « Quelle est la probabilité cherchée ? »
- ✓ « 3 × 4/27 » : « Oui : le succès peut venir en premier, en deuxième ou en troisième. »
- ✗ « 4/27 » (C8) : « C'est un seul chemin. S̄, S, S̄ convient aussi. » Indice : « À quels rangs peut venir le succès ? »
- ✗ « 8 × 4/27 » (C8) : « Il y a huit chemins en tout, mais tous n'ont pas un seul succès. » Indice : « À quels rangs peut venir le succès ? »
- Après : trois chemins s'allument, avec leurs produits : 1/3 × 2/3 × 2/3 ; 2/3 × 1/3 × 2/3 ; 2/3 × 2/3 × 1/3. « Mêmes facteurs, même produit : 4/27 chacun. 12/27 = 4/9. »

**20. `combien`, Q**
- Scène : `table` : quatre cases vides, 1er à 4e lancer.
- Texte : « Quatre lancers, exactement deux succès. » « Un chemin, c'est le choix de deux rangs pour les succès. » « Combien de chemins ? »
- ✓ « 6 » : « Oui : choisir 2 rangs parmi 4, sans ordre. $C_4^2 = 6$. »
- ✗ « 12 » : « Tu as compté les rangs 1 et 3, puis 3 et 1. C'est le même chemin. » Indice : « L'ordre des deux rangs compte-t-il ? »
- ✗ « 8 » : « 4 × 2 ne compte rien ici. Écris les paires de rangs. » Indice : « Fixe le premier succès au rang 1. Où peut être le second ? »

**21. `formule`, D, l'élève choisit la ligne**
- Scène : `arbre` : un chemin de quatre lancers à deux succès allumé.
- Texte : « Quatre lancers. Le succès a pour probabilité 1/3. » « X est le nombre de succès. » « Quelle ligne donne p(X=2) ? »
- ✓ « $C_4^2 \times (1/3)^2 \times (2/3)^2$ » : « Oui : le nombre de chemins, les succès, les échecs. On trouve 8/27. »
- ✗ « $C_4^2 \times (1/3)^2$ » (C7) : « Il manque les deux échecs : (1/3)² ne dit rien des deux autres lancers. » Indice : « Que se passe-t-il aux deux autres lancers ? »
- ✗ « $(1/3)^2 \times (2/3)^2$ » (C8) : « C'est la probabilité d'un seul chemin. » Indice : « Combien de chemins ont deux succès ? »
- Après : « $p(X=k) = C_n^k\, p^k (1-p)^{n-k}$. On dit : X suit la **loi binomiale** de paramètres n et p. »

**22. `galton`, P** · tag « Pour aller plus loin · Londres, années 1870 » · étape que l'élève peut passer
- Scène : `loi` : quatre rangées de clous dessinées au-dessus de cinq cases vides.
- Texte : « Francis Galton lâche des billes sur une planche à clous. » « À chaque clou, une bille va à gauche ou à droite, une chance sur deux. » « Après quatre rangées, où trouve-t-on le plus de billes ? »
- « Sur les bords » : « Pour finir au bord, il faut aller quatre fois du même côté : un seul chemin sur seize. »
- « Au milieu » (`vrai`) : « Oui : deux fois à gauche, deux fois à droite, dans n'importe quel ordre. Six chemins sur seize. »
- « Autant partout » (C1) : « Chaque clou est équilibré, mais les cases n'ont pas le même nombre de chemins. »
- Après : les colonnes 1, 4, 6, 4, 1 montent. « La loi binomiale, dessinée par des billes. »

**23. `reconnaitre`, P**
- Scène : `loi` : l'urne du début et ses dix cases ; une copie : « p(X=1) = $C_2^1$ × 3/5 × 2/5 = 12/25 ».
- Texte : « Trois rouges, deux blanches, deux boules tirées sans remise. » « Une copie utilise la loi binomiale : 12/25. Les cases donnent 6/10. » « Pourquoi la formule se trompe-t-elle ? »
- « Elle oublie un des deux ordres » (C8) : « Les deux ordres y sont : c'est le facteur $C_2^1$ = 2. »
- « La seconde boule dépend de la première » (`vrai`) : « Oui : après une rouge, la chance d'une blanche est 2/4, pas 2/5. »
- « Il faut au moins trois tirages » (C9) : « La formule marche aussi pour deux répétitions, si elles sont indépendantes. »
- Après : « Loi binomiale : la **même** expérience, à deux issues, répétée un nombre **fixé** de fois, sans influence d'une fois sur l'autre. »

**24. `cartes`, Q**
- Scène : trois cartes d'expérience, sans commentaire.
- Texte : « Trois expériences. X compte quelque chose. » « Dans laquelle X suit-elle une loi binomiale ? »
- ✓ « On tire quatre fois une boule, avec remise ; X compte les rouges » : « Oui : quatre fois la même urne. »
- ✗ « On tire trois boules, sans remise ; X compte les rouges » (C9) : « La chance de la suivante dépend de ce qui est déjà sorti. » Indice : « La première boule change-t-elle la suite ? »
- ✗ « On lance un dé jusqu'au premier 6 ; X compte les lancers » (C9) : « Le nombre de lancers n'est pas fixé d'avance. » Indice : « Sait-on d'avance combien de fois on répète ? »
- Après, les mots des sujets : « *on répète … fois* ; *… fois de suite* ; *successivement et avec remise*. »

**25. `moyenne-bin`, Q**
- Scène : `table` : « 60 lancers, succès : 5 ou 6 ».
- Texte : « On lance un dé 60 fois. X compte les 5 et les 6. » « Que vaut E(X) ? »
- ✓ « 20 » : « Oui : 60 × 1/3. »
- ✗ « 30 » (C1) : « Succès ou échec, mais pas une chance sur deux. » Indice : « Quelle est la probabilité d'un succès ? »
- ✗ « 1/3 » (C2) : « C'est la chance d'un seul lancer. On attend un nombre de succès. » Indice : « Combien de lancers fais-tu ? »
- Après : « Vérifie sur trois lancers : 0 × 8/27 + 1 × 12/27 + 2 × 6/27 + 3 × 1/27 = 1, et 3 × 1/3 = 1. » « Loi binomiale : $E(X) = np$. Et $V(X) = np(1-p)$ : ici 3 × 1/3 × 2/3 = 2/3, à retrouver dans les exercices. »

### Partie 6. Au bac : à toi

**26. `bac-geste`, Q** · tag « Sciences expérimentales, 2017 rattrapage »
- Scène : l'énoncé, mot pour mot : « Une urne contient 10 boules indiscernables au toucher : Cinq boules blanches , trois boules rouges et deux boules vertes […] » (l'urne du sujet est dessinée) ; « On tire au hasard, simultanément, quatre boules de l'urne. » ; « Soit $X$ la variable aléatoire qui à chaque tirage associe le nombre de boules vertes tirées. »
- Texte : « Voici la question 2 : 1,5 point. » « Quel est le premier geste ? »
- ✓ « Écrire que X prend les valeurs 0, 1 et 2 » : « Oui : quatre boules tirées, mais deux vertes seulement dans l'urne. »
- ✗ « Écrire que X prend les valeurs 0 à 4 » : « Tu as compté les boules tirées. L'urne n'a que deux vertes. » Indice : « Combien de vertes dans l'urne ? »
- ✗ « Écrire que X suit une loi binomiale » (C9) : « Les quatre boules sont prises ensemble : rien n'est répété. » Indice : « L'expérience est-elle répétée ? »

**27. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · question 2 a) (0,5)
- Scène : la copie s'écrit ; à droite, la raison ; la deuxième ligne est vide.
- Texte : « « Montrer que $p(X=2)=\frac{2}{15}$ » » « Quatre boules tirées, dont les deux vertes. » « Quelle est la ligne qui manque ? »
- Lignes : « Tirage simultané, boules indiscernables : équiprobabilité. Card Ω = $C_{10}^4$ = 210 » ; **la ligne à choisir** ; « p(X=2) = 28/210 = 2/15 ».
- ✓ « $C_2^2 \times C_8^2$ = 28 » : « Oui : les deux vertes, puis deux boules parmi les huit autres. »
- ✗ « $C_2^2 \times C_{10}^2$ = 45 » : « Les vertes sont déjà prises : il reste huit boules, pas dix. » Indice : « Parmi quelles boules choisit-on les deux autres ? »
- ✗ « $C_2^2 + C_8^2$ = 29 » : « Les vertes, **puis** les deux autres : on multiplie. » Indice : « Deux choix qui se suivent : quelle opération ? »

**28. `bac-zero`, Q** · question 2 b) (1)
- Scène : l'urne ; p(X=2) = 2/15 ; p(X=1) = 8/15, trouvée à la question 1 ; la case de 0 est vide.
- Texte : « « Déterminer la loi de probabilité de la variable aléatoire $X$ » » « Il reste p(X=0). » « Quel calcul **compte** les tirages sans verte ? »
- ✓ « $C_8^4$ = 70 » : « Oui : quatre boules parmi les huit qui ne sont pas vertes. 70/210 = 1/3. »
- ✗ « $C_5^4$ = 5 » : « Tu n'as pris que les blanches. Les rouges ne sont pas vertes non plus. » Indice : « Combien de boules ne sont pas vertes ? »
- ✗ « 210 − 28 = 182 » : « Tu as retiré les tirages à deux vertes. Il reste ceux qui en ont une. » Indice : « Combien de boules ne sont pas vertes ? »
- Après : « 1 − 8/15 − 2/15 donne aussi 1/3. Mais compter laisse un contrôle : 5/15 + 8/15 + 2/15 = 1. »

**29. `bac-controle`, Q**
- Scène : `table` : une copie **inventée**, dite telle, sur la même urne : p(X=0) = 5/210 ; p(X=1) = 112/210 ; p(X=2) = 28/210.
- Texte : « Une autre copie donne cette loi. » « Tu n'as pas le temps de tout recompter. » « Qu'est-ce qui la dénonce ? »
- ✓ « La somme fait 145/210 » : « Oui : il manque 65 tirages. Une case au moins est fausse. »
- ✗ « 112/210 est trop grand » (C10) : « Une probabilité peut dépasser 1/2. Seule, cette case ne dit rien. » Indice : « Quel contrôle porte sur toute la ligne ? »
- ✗ « Les trois cases sont inégales » (C1) : « Trois valeurs n'ont pas à avoir la même chance. » Indice : « Quel contrôle porte sur toute la ligne ? »

**30. `bac-esperance`, Q** · question 2 b), fin
- Scène : le tableau de la loi, complet ; pas de E(X).
- Texte : « « montrer que l'espérance mathématique $E(X)$ est égale à $\frac45$ » » « Laquelle de ces lignes le montre ? »
- ✓ « 0 × 5/15 + 1 × 8/15 + 2 × 2/15 » : « Oui : 12/15 = 4/5. »
- ✗ « (0 × 5/15 + 1 × 8/15 + 2 × 2/15) / 3 » (C4) : « Les probabilités font déjà la moyenne. On ne divise plus par 3. » Indice : « Faut-il encore diviser ? »
- ✗ « (0 + 1 + 2) / 3 » (C4) : « Cela donne 1. Les trois valeurs n'ont pas la même chance. » Indice : « Où sont les probabilités ? »

**31. `seul-param`, Q** · tag « Sciences expérimentales, 2018 normale, exercice 3 » · question 2 a) (0,5)
- Scène : l'énoncé, mot pour mot : « On répète l'expérience précédente trois fois avec remise dans l'urne des trois boules tirées après chaque tirage, et on considère la variable aléatoire $X$ qui est égale au nombre de fois de réalisation de l'événement $A$ ». Rappel : neuf boules, trois tirées ; A : les trois sont de même couleur ; p(A) = 1/6, p(B) = 1/4.
- Texte : « À toi, maintenant. » « « Déterminer les paramètres de la variable aléatoire binomiale $X$ » »
- ✓ « n = 3 et p = 1/6 » : « Oui : trois répétitions, et le succès est A. »
- ✗ « n = 9 et p = 1/6 » : « Neuf, c'est le nombre de boules. n compte les répétitions. » Indice : « Combien de fois refait-on l'expérience ? »
- ✗ « n = 3 et p = 1/4 » : « 1/4, c'est p(B). X compte les réalisations de A. » Indice : « Quel événement X compte-t-elle ? »

**32. `seul-x2`, Q** · question 2 b) (1)
- Scène : n = 3, p = 1/6 ; un arbre de trois répétitions, sans nombre.
- Texte : « « Montrer que $p(X=1)=\frac{25}{72}$ et calculer $p(X=2)$ » » « Écris les deux lignes sur ta feuille. » « Que trouves-tu pour p(X=2) ? »
- ✓ « 5/72 » : « Oui : 3 × (1/6)² × 5/6 = 15/216. Et p(X=1) = 3 × 1/6 × (5/6)² = 75/216 = 25/72. »
- ✗ « 5/216 » (C8) : « C'est un seul chemin. L'échec peut venir en premier, en deuxième ou en troisième. » Indice : « Combien de chemins ont deux succès ? »
- ✗ « 1/12 » (C7) : « Tu as fait 3 × (1/6)². Il manque la probabilité de l'échec. » Indice : « Que se passe-t-il à la répétition qui reste ? »

**33. `seul-tableau`, Q** · tag « Sciences expérimentales, 2025 normale, exercice 3 » · question 2 a) (0,75)
- Scène : l'énoncé, mot pour mot : « On répète l'expérience précédente trois fois successives. On considère la variable aléatoire $X$ indiquant le nombre de fois que l'on réalise l'événement $A$. » ; p(A) = 2/5 ; le tableau : 0, 1, 2, 3, et p(X=0) = 27/125 seule.
- Texte : « « Recopier et compléter le tableau ci-dessous » » « Que vaut p(X=1) ? »
- ✓ « 54/125 » : « Oui : 3 × 2/5 × (3/5)². »
- ✗ « 18/125 » (C8) : « C'est un seul chemin. A peut se réaliser à la première, à la deuxième ou à la troisième fois. » Indice : « Combien de chemins ont une seule réalisation de A ? »
- ✗ « 36/125 » (C7) : « 3 × (2/5)² × 3/5, c'est deux réalisations de A. » Indice : « Une fois A : combien de fois son contraire ? »
- Après : le tableau se remplit : 27, 54, 36, 8 sur 125. « Somme : 125/125. »

**34. `seul-esperance`, Q** · question 2 b) (0,25)
- Scène : le tableau complet ; n = 3, p(A) = 2/5.
- Texte : « « Calculer l'espérance $E(X)$ de la variable aléatoire $X$ » » « Que trouves-tu ? »
- ✓ « 6/5 » : « Oui : X est binomiale, donc E(X) = 3 × 2/5. »
- ✗ « 2/5 » (C2) : « C'est p(A), pour une seule fois. » Indice : « Combien de répétitions ? »
- ✗ « 3/2 » (C4) : « C'est la moyenne de 0, 1, 2 et 3, sans leurs chances. » Indice : « Quelle est la loi de X ? »
- Après : « Le tableau donne pareil : (54 + 72 + 24)/125 = 150/125 = 6/5. »

**35. `seul-trois`, Q** · tag « Sciences expérimentales, 2023 rattrapage, exercice 4 » · question 1 c) (0,5)
- Scène : l'énoncé, mot pour mot : « Une urne contient quatre boules blanches et deux boules noires, indiscernables au toucher. » ; « On tire au hasard et simultanément deux boules de l'urne. » ; B : « Obtenir deux boules de même couleur » ; p(B) = 7/15.
- Texte : « « On répète cette expérience cinq fois en remettant dans l'urne les boules tirées, après chaque tirage. Quelle est la probabilité pour que l'événement $B$ soit réalisé exactement trois fois. » » « Quelle ligne écris-tu ? »
- ✓ « $C_5^3 \times (7/15)^3 \times (8/15)^2$ » : « Oui : le sujet ne nomme pas la loi. C'est à toi de reconnaître la binomiale, n = 5 et p = 7/15. »
- ✗ « $C_5^3 \times (7/15)^3$ » (C7) : « Il manque les deux fois où B ne se réalise pas. » Indice : « Que se passe-t-il aux deux autres répétitions ? »
- ✗ « $(7/15)^3 \times (8/15)^2$ » (C8) : « C'est un seul ordre des succès et des échecs. » Indice : « À quels rangs B peut-il se réaliser ? »

**36. `seul-arret`, Q** · même sujet, question 2 b) (0,25)
- Scène : la même urne ; l'énoncé, mot pour mot : « on tire des boules de l'urne, une après l'autre et sans remise et on arrête le tirage lorsqu'on obtient une boule blanche pour la première fois. » X : le nombre de tirages. 2 a), rédigée : « Deux noires seulement : au troisième tirage, la boule est forcément blanche. X vaut 1, 2 ou 3. »
- Texte : « « Montrer que $p(X=2)=\frac{4}{15}$ » » « Quelle ligne le montre ? »
- ✓ « 2/6 × 4/5 » : « Oui : noire, puis blanche parmi les cinq qui restent. 8/30 = 4/15. »
- ✗ « $C_2^1$ × 2/6 × 4/6 » (C9) : « C'est la binomiale. Ici l'urne change, et le nombre de tirages n'est pas fixé. » Indice : « Remet-on la première boule ? »
- ✗ « 2/6 + 4/5 » : « Tu as ajouté. Le long d'un chemin, on multiplie. » Indice : « Le long d'un chemin, que fait-on ? »

**37. `seul-loi`, Q** · question 2 c) (0,5)
- Scène : `table` : valeurs 1, 2, 3 ; p(X=2) = 4/15 ; les cases de 1 et de 3 sont vides.
- Texte : « « Déterminer la loi de probabilité de la variable aléatoire $X$ » » « Remplis les deux cases sur ta feuille. » « Que vaut p(X=3) ? »
- ✓ « 1/15 » : « Oui : noire, noire, blanche : 2/6 × 1/5 × 1. Et p(X=1) = 4/6 = 10/15. »
- ✗ « 11/15 » : « Tu as retiré 4/15 de 1. Il faut retirer aussi p(X=1). » Indice : « Quel chemin mène à X = 3 ? »
- ✗ « 1/3 » (C1) : « Trois valeurs, mais pas la même chance. » Indice : « Quel chemin mène à X = 3 ? »
- Après : « 10/15 + 4/15 + 1/15 = 1. »

**38. `seul-noire`, Q** · question 2 d) (0,5)
- Scène : le tableau complet : 10/15, 4/15, 1/15.
- Texte : « « Quelle est la probabilité d'obtenir au moins une boule noire ? » » « Que trouves-tu ? »
- ✓ « 5/15 » : « Oui : une noire sort dès que X vaut 2 ou 3. »
- ✗ « 1/15 » : « X = 2 commence aussi par une noire. » Indice : « Quels chemins contiennent une noire ? »
- ✗ « 14/15 » : « Tu as retiré X = 3. Le contraire, c'est « blanche tout de suite ». » Indice : « Quand n'y a-t-il aucune noire ? »
- Après : « 1 − 10/15 = 1/3 : le contraire, encore. »

**39. `seul-produit`, Q** · tag « Sciences expérimentales, 2023 normale, exercice 3 » · question 3 b) (0,5)
- Scène : l'arbre de la leçon 2, premier étage écrit (0 : 2/6 ; 1 : 3/6 ; 2 : 1/6), second étage vide. U₁ : 0 ; 0 ; 1 ; 1 ; 1 ; 2. U₂ : 1 ; 1 ; 1 ; 2 ; 2. Données : p(X=0) = 1/3, p(X=2) = 1/4.
- Texte : « La boule tirée de U₁ passe dans U₂, puis on tire dans U₂. X est le produit ab des deux nombres. » « « Donner la loi de probabilité de $X$ » » « Que vaut p(X=4) ? »
- ✓ « 1/12 » : « Oui : 2 puis 2 : 1/6 × 3/6. U₂ a reçu un 2. »
- ✗ « 1/15 » : « Tu as fait 1/6 × 2/5. U₂ a une boule de plus, et c'est un 2. » Indice : « Écris le contenu de U₂ après avoir reçu un 2. »
- ✗ « 1/4 » (C1) : « Quatre valeurs, mais pas la même chance. » Indice : « Quel chemin donne un produit égal à 4 ? »
- Après : « p(X=1) = 3/6 × 4/6 = 1/3, et 1/3 + 1/3 + 1/4 + 1/12 = 1. » « Question 3 c) : M, « pair non nul », vaut 1/4 + 1/12 = 1/3, comme p(X=1). »

### Partie 7. Bilan

**40. `fin`**
- Retour au jeu : « −5/6 de point par partie : sur 600 parties, environ 500 points perdus. »
- Quatre lignes : « Les valeurs d'abord. » · « La somme fait 1. » · « L'espérance : chaque valeur fois sa chance. » · « Répété à l'identique, n fois : binomiale. Sinon, à la main. »
- Puis « piège → exercice » (§5). Pour les SM : lien vers la leçon 4.

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Toutes les valeurs ont la même chance | `loi` | `somme`, `gain`, `galton`, `seul-loi` | G1 |
| C2 | Valeur et probabilité confondues | `nombre` | `longue`, `moyenne-carres`, `rappel`, `moyenne-bin`, `seul-esperance` | G1, G2 |
| C3 | Une perte comptée positive | `gain` | `esperance` | G2 |
| C4 | E(X) = moyenne simple des valeurs | `esperance` | `centre`, `juste`, `rappel`, `bac-esperance` | G2 |
| C5 | E(X) est la valeur la plus probable, ou une valeur possible | `centre` | | G2 |
| C6 | Même espérance, même loi ; les écarts mesurés sans carré | `deux-jeux` | `carres`, `moyenne-carres`, `variance` | G3 |
| C7 | Oublier les échecs | `chemin` | `formule`, `seul-x2`, `seul-tableau`, `seul-trois` | G4 |
| C8 | Oublier le nombre de chemins | `chemins` | `formule`, `seul-x2`, `seul-tableau`, `seul-trois` | G4 |
| C9 | Binomiale sans répétition identique | `reconnaitre` | `cartes`, `bac-geste`, `seul-arret` | G5 |
| C10 | La somme de la loi n'est pas contrôlée (bible, B4) | `bac-controle` | `somme`, `bac-zero` | G1, G6 |

## 6. Au bac

- **Commenté** : 2017 R, exercice 2, question 2 (1,5 point) : la loi, puis E(X). La question 1 est du comptage (leçon 1) ; son résultat p(A) = 8/15 sert ici.
- **Mené par l'élève** : 2018 N, question 2 (1,5 point) : la loi binomiale nommée par le sujet. Puis 2025 N, exercice 3, question 2 (1 point).
- **Seul** : 2023 R, exercice 4, 1 c) (0,5), binomiale sans que le sujet la nomme, puis question 2 (1,5 point, 2 a) rédigée) : le tirage qui s'arrête, qui n'est pas binomial. Le contraste vient du même sujet. Enfin 2023 N, question 3 (1,25), une loi lue sur un arbre.
- En SExp, loi et répétition : 14,25 points sur 45, dans 9 sessions sur 16. En SM : loi, espérance, variance et répétition font 11,25 points sur 19 (2010 R, 2013 R, 2015 R, 2017 R, 2018 R, 2019 R), au rattrapage seulement : aucune session normale lue ne contient de probabilités. 2013 R, I est exactement cette leçon : variante SM de G4.

## 7. Exercices générés (`exercices/variable-aleatoire.js`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `loi-urne` | 1 | sexp 2.5.5, sm 2.3.5 | Urne à deux ou trois couleurs, 2 ou 3 boules : valeurs, une probabilité, la dernière par la somme | valeurs équiprobables (C1) ; valeur 0 oubliée |
| G2 `esperance` | 1 | sexp 2.5.5, sm 2.3.5 | Un jeu avec une perte : loi du gain, E ; ou l'espérance d'une loi d'urne (forme de 2017 R) | C2, C3, C4 |
| G3 `variance` | 2 | sexp 2.5.5, sm 2.3.5 | Loi à 3 ou 4 valeurs entières : E(X²), V, σ ; en SM, V est un carré de fraction une fois sur deux | E(X²) − E(X) ; signe échangé |
| G4 `binomiale` | 2 | sexp 2.5.6, sm 2.3.7 | n de 3 à 5, p fraction simple : p(X=k), p(X ≥ 1), le tableau à compléter, E, V. Pour SM : quatre tirages avec remise (forme de 2013 R, I) | C7, C8 ; n et p échangés |
| G5 `binomiale-ou-non` | 2 | sexp 2.5.6, sm 2.3.7 | Une expérience : binomiale ? paramètres, ou la condition qui manque | C9 |
| G6 `type-bac` | 3 | toutes | Formes de 2017 R, 2022 R, 2023 R (2) et 2023 N (3) : comptage donné, loi, « au moins », E ; formes de 2018 N (2), 2023 R (1 c) et 2025 N (2) : répétition | C1, C4, C7, C8, C10 |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre (SExp 50/35/15 ; SM 40/40/20).
Rejets : E(X) entière, ou égale à la valeur la plus probable ; E(X²) − E(X) égale à V ou à σ ; E égale à la moyenne simple des valeurs ; loi symétrique dans G2 ; dénominateur final au-dessus de 1 000 (sauf si la réponse est une ligne non développée).
Dans G1, la plus grande valeur est le plus petit de deux nombres : la taille du tirage et le nombre de boules de la couleur. La plus petite est 0, ou la taille du tirage moins le nombre des autres boules si elle est positive.

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** : loi de Z : 1,7 ; 3,7 ; 0,81 ; 0,9 ; −5/6, 25 ; 12/25 contre 6/10 ; E = 1 et V = 2/3 pour n = 3, p = 1/3 ; 4/27, 12/27, 8/27 ; 1, 4, 6, 4, 1 sur 16 ; 2017 R : 28/210, 70/210, 4/5, 145/210 ; 2018 N : 25/72, 5/72 ; 2025 N : 27, 54, 36, 8 sur 125, 6/5 ; 2023 R : 43 904/151 875, 2/3, 4/15, 1/15, 1/3 ; 2023 N : 1/3, 1/3, 1/4, 1/12.

**Histoire : une place.** Francis Galton et sa planche à clous (« quincunx »), années 1870, décrite dans *Natural Inheritance* (1889, p. 62 et suivantes) [S : [arXiv 2603.07742](https://arxiv.org/abs/2603.07742), [Wikipedia](https://en.wikipedia.org/wiki/Galton_board), lus par extrait].
Les sources ne s'accordent pas sur l'année exacte (1873, 1875 ou 1877) : l'écran dit « années 1870 ». La planche du dessin a quatre rangées, pas celle de Galton : le dire en sous-titre.
Galton est aussi le fondateur de l'eugénisme ; la fiche `galton` le dit en une phrase, l'étape ne le célèbre pas. Jacques Bernoulli (1713) : non sourcé dans la bible, non utilisé.

**Points ouverts.**
- **La longueur** : 40 étapes, la plus longue des six. Si la mesure le confirme, la couper après `rappel` : « la variable aléatoire » (`savoir` à `rappel`, 2017 R, 2023 R question 2, 2023 N) et « la loi binomiale » (`chemin` à `moyenne-bin`, 2018 N, 2025 N, 2023 R 1 c). Chaque moitié se tient seule. Décidé le 24 décembre 2026 : la leçon reste entière.
- 2017 R, 2023 R et 2025 N viennent du sas : un second lecteur avant la construction de ces étapes.
- $C_n^k$ et « Card Ω » : mêmes réserves que dans la leçon 1 (§8).
- Idée à part : un bouton qui joue 10, 100, 600 parties et trace la moyenne qui se stabilise. Aucune scène du moteur ne le fait ; non utilisée ici.
- « Différents paramètres » : la liste (E, V, σ) est notre lecture **[À VÉRIFIER]** dans les orientations pédagogiques.
- La formule V = E(X²) − E(X)² est montrée égale au calcul par les écarts sur un exemple, pas démontrée : le cadre ne demande pas la preuve. Un [cours marocain de SM](https://www.alloschool.com/element/136058/pdf) la donne sous le nom de Koenig [S].

**Décidé par défaut.** Le jeu se joue en points, jamais en argent. La binomiale arrive par les chemins, pas par la formule.

**Fiches** : `variable-aleatoire`, `loi-de-probabilite`, `esperance`, `variance`, `ecart-type`, `loi-binomiale`, `epreuves-independantes`, `galton`.

## 9. Critiques traitées (24 décembre 2026)

Deux critiques indépendantes, pédagogie et fidélité au bac ; chaque constat vérifié avant d'être suivi.
- **Suivi, bloquants** : `savoir` donnait la figure-clé (la question porte maintenant sur deux rouges) ; la loi Z, de `somme` à `variance`, sépare moyenne, moyenne simple et valeur la plus probable, et évite 1,8 − 1,2 = σ ; `seul-loi` coupée en deux, sans donner p(X=3) ; `bac-controle` affronte enfin la somme différente de 1 (C10).
- **Suivi** : 2023 N, question 3, promise par la leçon 2, est là (`seul-produit`) ; 2023 R, 1 c), une binomiale que le sujet ne nomme pas ; 2025 N, 2 a), le tableau ; `reconnaitre` part d'une formule qui donne un nombre faux ; un geste de l'élève dans `loi` ; `variance` en deux temps ; S̄ pour l'échec ; règle des valeurs de G1 corrigée ; « équitable » et « toute loterie » retirés ; `galton` marquée « pour aller plus loin ».
- **Suivi en partie** : $V = np(1-p)$ reste dans un « Après », vérifiée sur un cas, et travaillée dans G4 : la variance d'une binomiale n'est dans aucun sujet lu.
- **Non suivi** : une simulation à la partie 3. Ce serait une scène nouvelle ; l'idée est notée au §8.

## 10. Corrections avant l'écriture (24 décembre 2026)

Le plan relu d'un œil critique, tous ses calculs refaits (justes), les cinq sujets cités relus sur leur scan (conformes). **Ce paragraphe l'emporte sur le §4.**

| Étape | Défaut du plan | Ce qui est écrit |
|---|---|---|
| `savoir` | 9/25 : seule option sur 25, donc écartée sans calcul | 3/10 ✓ ; 6/10 (part des rouges dans l'urne : une boule, pas deux) ; 3/20 (en haut sans ordre, en bas avec) |
| `jeu` | trois retours identiques, et le pari n'était jamais tranché | options de même forme ; la réponse se montre à `longue` |
| `nombre` | « 6/10 » donnait p(X=1), question de `loi` | « 1/10 », la probabilité de cette case |
| `gain` | la bonne partageait un trait avec chaque leurre | (1/6, 5/6, −5) ✓ ; (1/6, 5/6, +5) ; (1/2, 1/2, +5) |
| `esperance` | la seule ligne sans signe moins, la seule divisée par 2 | trois lignes de même forme : chances 1/6 et 5/6 ✓ ; 1/2 et 1/2 ; 1/6 et 1/6 |
| `deux-jeux` | « même espérance » avant que le mot serve à comparer | « même moyenne », même forme pour les trois |
| `variance` | 1,7² − 3,7 : négatif, écarté d'un coup d'œil | (3,7 − 1,7)², qui vaut 4 |
| `chemin` | 1/3 + 2/3 + 2/3 dépasse 1 ; « 1/3 » seul de sa forme | 1/3 × 2/3 × 2/3 ✓ ; 1/3 × 1/3 × 1/3 ; 1/3 + 1/3 + 1/3 |
| `chemins` | 8 × 4/27 dépasse 1 | 6 × 4/27 (les ordres de trois objets différents) |
| `formule` | la bonne partageait une moitié avec chaque leurre | les trois ont C₄² ; seuls les échecs changent : (2/3)² ✓ ; rien ; (1/3)². C8 reste à `chemins`, `seul-x2`, `seul-trois` |
| `bac-geste` | « 0 à 4 », seule option écrite autrement | « 0, 1, 2, 3 et 4 » |
| `bac-copie` | une somme parmi deux produits | C₂² × C₈² ✓ ; C₂² × C₁₀² ; C₂² × C₅² (les rouges oubliées) |
| `bac-zero` | C₅⁴ = 5, trop petit pour être cru | C₈² = 28 (deux boules au lieu de quatre) |
| `seul-param` | la bonne, croisement exact des deux leurres | (3, 1/6) ✓ ; (9, 1/6) ; (9, 1/4) |
| `seul-trois` | même défaut | quatre options, en croix |
| `seul-arret` | une somme, qui dépasse 1 | 2/6 × 4/5 ✓ ; 2/6 × 4/6 ; C₂¹ × 2/6 × 4/6 |
| `cartes` | les cartes répétaient les options | la scène montre les trois questions à poser, sans réponse |

Exercices : le plan refusait un dénominateur final au-dessus de 1 000. La règle ne vaut que pour les lois ; une loi binomiale la dépasse vite (16 875), et la valeur décimale à 0,001 près est acceptée partout.

La scène `loi` n'a pas de `sig` : aucune étape ne s'en sert.

Changé en écrivant :

| Étape | Au plan | Ce qui est écrit, et pourquoi |
|---|---|---|
| `ranger` | un geste dans `loi` | une étape à part, avant `loi` : le geste et le pari ne se disputent plus l'écran |
| `valeurs`, et le même choix dans G1 et G7 | trois options ; la bonne partageait un trait avec chaque leurre | quatre, en croix (« 1, 2 et 3 » ajoutée) |
| `chemins` | « 4/27 » | « 1 × 4/27 » : les trois options ont la même forme |
| `seul-param` | (9, 1/4) | (9, 1/3) : 1/4 est p(B), que l'élève ne voit pas dans cette leçon |
| `seul-x2` | 5/72 ✓, 5/216, 1/12 | des produits (3 × 1/36 × 5/6 ✓) : le sujet écrit p(X=1) = 25/72, et 72 désignait la réponse |
| `seul-trois` | p³ seul | C₅³ p³ : les échecs oubliés, sans option plus courte que les autres |
| `seul-loi` | 1/3, les trois valeurs crues égales | même valeur, retour sur « une première noire » : c'est le calcul 2/6 |
| `seul-produit` | 1/4 | 1/18 = 1/6 × 2/6 : la boule reçue oubliée en haut |
| `bac-esperance` | une troisième ligne d'une autre forme | 0 × 1/3 + 1 × 1/3 + 2 × 1/3 |
| `bac-controle` | des phrases de longueurs différentes | trois options de même forme |

## 11. Relectures de la leçon écrite (24 décembre 2026)

Trois lecteurs neufs : la science, les exercices, le navigateur. Chaque constat a été revérifié avant d'être corrigé.

### Corrigé

| Où | Défaut | Correction |
|---|---|---|
| `somme` | le cadre vide de la colonne manquante avait la hauteur de la réponse, 4/10 | un « ? » |
| `somme` | en arrivant, le numéro de la colonne cachée glissait de −1 à 2 : erreur, et colonne visible un instant | une liste, qui ne glisse pas |
| `longue` | « environ 500 fois une autre face » écrivait le 500 de la réponse, −500 | l’élève calcule ce nombre |
| `galton` | les parois passaient par le milieu des colonnes de billes | parois décalées d'une demi-case |
| les cinq paris | la bonne option toujours en deuxième (un pari garde l'ordre de l'auteur) | places variées |
| `variance`, autre explication | notes 0 et 2, moyenne 1 : les trois options donnaient 1 | notes 0 et 4 : 4, 6 et 36 |
| `moyenne-bin` | « Contrôle » suivait deux formules et n'en contrôlait qu'une ; avec les deux, trop de nombres jamais montrés | la loi des trois lancers est affichée, et le contrôle porte sur E(X) seulement |
| `gain` | une seule option portait « −5 » | quatrième option, (1/2, 1/2, −5) |
| `moyenne-carres`, `centre` | options et formule plus larges qu'un écran de 360 px | le terme de la valeur 0 n'est pas écrit ; la formule tient sur deux lignes |
| `centre` | « 1,7 » écrit sous la graduation 2 | à gauche de la pointe |
| `seul-trois` | « B » désignait à la fois l'événement et les boules blanches | boules sans lettre |
| `bac-geste`, `seul-produit` | coupes de la citation non signalées | « […] » |
| `fin` | « non : un chemin après l'autre » faux pour 2017 R, où l'on compte ; deux étapes rangées sous un mauvais diagnostic | règle et diagnostics corrigés |
| exercice 2 | lire p(X ≥ s) à l'envers donnait parfois la bonne valeur ; une valeur atteinte par deux erreurs | ces tirages sont rejetés |
| exercice 5 | la question 4 donnait la réponse d'une autre ; une seule réponse juste par question n'était pas dit ; expériences sans numéro | cas remplacé, énoncé complété, expériences numérotées |
| exercice 6, produit | la moyenne simple parfois égale à l'espérance | tirages rejetés |
| exercices 4, 6 et 7 | libellés d'erreur qui contredisaient leur retour ; p donné sans dire d'où il vient | trois libellés neufs, une ligne ajoutée |
| `loi`, `galton` | le verdict s'affichait 4 s avant la fin de l'expérience | `apresScene` : retour neutre, puis la conclusion |
| `galton` | les billes passaient sur le sous-titre ; la conclusion ne disait pas quel nombre suit la loi ; les fractions restaient un instant au retour en arrière | départ plus bas ; X est nommé ; les fractions partent avec les billes |
| `bac-copie` | les options portaient leur résultat : 2/15 × 210 = 28 suffisait pour choisir | options sans résultat |
| `bac-esperance`, `longue`, formules courtes | options plus larges que l'écran à 360 px, « 2 000 » et « p(X=2) = 2/15 » coupés en fin de ligne | une fraction ; rien ne se coupe |
| `chemin`, `seul-param` | une phrase dite deux fois ; « sans aide », alors que l'aide est là | phrases changées |
| liens vers les leçons 1 et 2 | ils ressemblaient au texte | soulignés |
| exercices 2, 5 et 7 | fractions qui se touchaient à 360 px ; « en route » pour des cartes prises ensemble ; une égalité coupée | fractions plus petites ; cartes prises une à une ; deux lignes |

### Laissé, avec la raison

- La variété des formes « arrêt » et « 2010 » est petite (5 et 6 énoncés) : les nombres qui gardent une loi simple sont rares.
- `seul-produit` à 1280 × 800 : il faut faire défiler pour voir les options. L'énoncé du bac est cité, et le raccourcir enlèverait des données utiles.
- `valeurs` : si l'élève a sauté l'étape puis revient avec « Retour », l'axe 0, 1, 2 s'efface en une demi-seconde. L'effacement est dans le noyau commun.
- La planche a quatre rangées, celle de Galton davantage : la scène le dit.

### Non vérifié

- « Différents paramètres », dans le cadre officiel, lu comme E, V et σ : notre lecture, aucune source ne le précise.
- La notation C avec les deux indices et « Card Ω » : mêmes réserves que la leçon 1.
- Koenig et Bernoulli ne sont pas affichés : leurs dates n'ont pas été vérifiées.
- Un vrai téléphone, un lecteur d'écran, le zoom du texte.
