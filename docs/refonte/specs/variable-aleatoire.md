# La variable aléatoire et la loi binomiale : plan v3 (`variable-aleatoire`, maths, toutes les filières)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 3 sur 4 des probabilités ; le découpage est dans
> [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§5). Les textes d'écran sont des propositions à polir ;
> les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : `docs/sujets/maths/{denombrement,probabilites-conditionnelles}.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md`
> (second lecteur à passer). Leçon minée, non portée : `content/maths/probabilites-conditionnelles/` (R5b, R5c).

**34 étapes**, « Vérifie » en 17ᵉ (50 %). Six gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.5.5` (p. 4) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses différents paramètres. » | `nombre` à `rappel`, les `bac-*`, `seul-arret`, `seul-loi` | G1 à G3, G6 |
| `sm 2.3.5` (p. 5) « Déterminer la loi de probabilité d'une variable aléatoire et calculer ses divers paramètres. » | les mêmes | les mêmes |
| `sexp 2.5.6` (p. 4) « Reconnaitre la loi binomiale et l'appliquer dans des situations variées. » | `chemin` à `moyenne-bin`, `seul-param` à `seul-esperance` | G4, G5 |
| `sm 2.3.7` (p. 5) « Reconnaitre la loi binomiale et l'appliquer dans des situations probabilistes. » | les mêmes | les mêmes |

« Différents paramètres » : l'espérance, la variance, l'écart type [DÉDUIT : le cadre ne les nomme pas]. En SExp, l'espérance est tombée deux fois en 16 sessions, la variance jamais ;
en SM, la variance une fois (2010 R). On enseigne les trois, et la variance en trois étapes seulement.

### 1.2 Hors de cette leçon
- La fonction de répartition : `sm 2.3.6`, leçon 4 (SM). Un élève de PC ou de SVT n'en voit rien.
- Les lois continues, la loi géométrique sous son nom : absentes du cadre. Le tirage « jusqu'à la première blanche » se traite à la main (2023 R).

### 1.3 Ce que l'élève sait déjà
Compter un tirage (leçon 1), multiplier le long d'un chemin (leçon 2). `savoir` teste le premier ; `chemin` refait le second.

## 2. La chaîne des idées

1. **Énigme.** Un jeu : gagner 20 points de temps en temps, en perdre 5 souvent. Et à la longue ?
2. **Un nombre par résultat.** On range les tirages par valeur : des colonnes. C'est la loi.
3. **La somme fait 1.** Tous les tirages sont rangés, aucun deux fois.
4. **La moyenne à la longue.** Chaque valeur pèse ce que pèse sa colonne. C'est l'espérance.
5. **L'écart.** Deux jeux de même moyenne ne se ressemblent pas.
6. **Répéter.** Un chemin, puis le nombre de chemins : la loi binomiale.
7. **La copie.** 2017 rattrapage commenté ; 2018 normale et 2023 rattrapage, que l'élève mène.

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

**Garde (M9)** : `range`, `moy`, `sig` et `cpt` valent 0 avant la réponse qu'ils donnent. **Mouvement réduit** : l'état final.
**À 390 px** : cinq colonnes au plus ; les fractions s'écrivent au-dessus, sur deux lignes.

| Scène | Copiée de | Étapes |
|---|---|---|
| `loi` | `poly`, mode bâtons (`biometrie-scenes-a.js`) | `savoir`, `nombre` à `evenement`, `centre`, `pas-valeur`, `deux-jeux`, `galton`, `seul-esperance` |
| `table` | `table` (`biometrie-scenes-b.js`), qui calcule déjà xᵢpᵢ et les carrés des écarts | `gain`, `longue` à `esperance`, `carres`, `variance`, le bac |
| `arbre` | `schema`, jeu `synthese` (`respiration-fermentation-scenes-b.js`) | `chemin` à `formule`, `seul-x2`, `seul-arret` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`variable-aleatoire-outils.js`) : `loi(def)`, `esp(loi)`, `varr(loi)`, `bin(n,p,k)` en fractions exactes. Un test vérifie que chaque loi a pour somme 1.

## 4. Les 34 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation. ✓ la bonne ; C1 à C9 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `loi`, `range` 0 : les dix cases, une par paire de boules ; R₁, R₂, R₃ rouges, B₁, B₂ blanches.
- Texte : « Une urne : trois boules rouges, deux blanches. » « On en tire deux simultanément : voici les dix tirages. » « Quelle est la probabilité d'avoir exactement une rouge ? »
- ✓ « 6/10 » : « Oui : trois choix pour la rouge, deux pour la blanche, sur dix tirages. »
- ✗ « 3/5 × 1/2 » : « C'est le chemin « rouge puis rouge » : 3/10. Compte plutôt les cases. » Indice : « Montre les cases qui ont un R et un B. »
- ✗ « 1/3 » (C1) : « Zéro, une ou deux rouges : trois cas, mais pas la même chance pour chacun. » Indice : « Compte les cases qui ont un R et un B. »

### Partie 1. Un jeu

**2. `jeu`, P (`sansMarque`)**
- Scène : `table` : un dé ; deux lignes, « 6 : +20 points » et « autre : −5 points ».
- Texte : « On lance un dé. Un 6 te donne 20 points. » « Sinon, tu perds 5 points. » « Tu joues 600 fois. Comment finis-tu ? »
- « Avec beaucoup de points » : « Vingt, c'est bien plus que cinq. Garde ton idée : on la calculera. »
- « Avec moins qu'au début » : « Garde ton idée. Il reste à dire combien on perd par partie. »
- « À peu près comme au début » : « Tu penses que les deux se compensent. Garde ton idée : on la calculera. »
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
- Après : « C'est la première ligne de la copie, toujours. »

**5. `loi`, P** · figure-clé
- Scène : les dix cases ; dessous, un axe avec 0, 1, 2, vide.
- Texte : « Chaque case va se poser au-dessus de sa valeur. » « Trois colonnes vont se former. » « À quoi vont-elles ressembler ? »
- « Trois colonnes de même hauteur » (C1) : « Trois valeurs ne veut pas dire trois chances égales. Ce sont les cases qui ont la même chance. »
- « La plus haute au-dessus de 1 » (`vrai`) : « Oui : six cases ont une rouge et une blanche. »
- « La plus haute au-dessus de 2 » : « Les rouges sont plus nombreuses, mais seules trois paires sont toutes rouges. »
- Après : les cases glissent : 1, 6, 3. « p(X=0) = 1/10, p(X=1) = 6/10, p(X=2) = 3/10. C'est la **loi** de X. »

**6. `somme`, Q**
- Scène : `loi` : quatre colonnes pour une autre variable : 0 : 1/10 ; 1 : 3/10 ; 3 : 2/10 ; la colonne de 2 est vide.
- Texte : « Une autre variable, une autre loi. » « Il manque une probabilité. » « Que vaut p(X=2) ? »
- ✓ « 4/10 » : « Oui : la somme fait 1, car chaque tirage est rangé une fois et une seule. »
- ✗ « 1/4 » (C1) : « Quatre valeurs, mais pas la même chance pour chacune. » Indice : « Combien font toutes les colonnes ensemble ? »
- ✗ « 6/10 » : « C'est la somme des trois autres. Il faut ce qui manque pour aller à 1. » Indice : « 6/10 plus combien font 1 ? »
- Après : « Contrôle gratuit : à la fin d'un tableau de loi, **fais la somme**. »

**7. `evenement`, Q**
- Scène : la même loi, complète : 1/10, 3/10, 4/10, 2/10.
- Texte : « On veut la probabilité que X soit **au moins** égale à 2. » « On l'écrit p(X ≥ 2). » « Que vaut-elle ? »
- ✓ « 6/10 » : « Oui : les colonnes de 2 et de 3, soit 4/10 + 2/10. »
- ✗ « 2/10 » : « Tu as gardé X = 3 seulement. « Au moins 2 » garde aussi 2. » Indice : « La valeur 2 convient-elle ? »
- ✗ « 4/10 » : « C'est exactement 2. Trois convient aussi. » Indice : « La valeur 3 convient-elle ? »

**8. `gain`, Q**
- Scène : `table` : le jeu du dé, sans sa loi.
- Texte : « Retour au jeu. G est le nombre de points gagnés en une partie. » « Un 6 donne 20 points, le reste en retire 5. » « Quelle est la loi de G ? »
- ✓ « p(G=20) = 1/6 et p(G=−5) = 5/6 » : « Oui : deux valeurs, et une perte est une valeur négative. »
- ✗ « p(G=20) = 1/2 et p(G=−5) = 1/2 » (C1) : « Deux valeurs, mais une seule face sur six donne 20. » Indice : « Combien de faces donnent −5 ? »
- ✗ « p(G=20) = 1/6 et p(G=5) = 5/6 » (C3) : « Perdre 5 points, c'est G = −5. » Indice : « Ton total monte-t-il ou descend-il ? »

### Partie 3. La moyenne à la longue

**9. `longue`, Q**
- Scène : `table` : « 600 parties : environ 100 fois un 6, environ 500 fois autre chose ».
- Texte : « Joue 600 fois : on attend environ cent 6. » « Les 500 autres parties te coûtent chacune 5 points. » « Quel total attends-tu ? »
- ✓ « Environ −500 » : « Oui : 100 × 20 = 2 000 gagnés, 500 × 5 = 2 500 perdus. »
- ✗ « Environ +1 500 » (C4) : « Tu as fait 100 × 15, comme si chaque 6 ne payait qu'une perte. Il y a 500 pertes. » Indice : « Combien perds-tu en 500 parties ? »
- ✗ « Environ 0 » : « Compare les points gagnés aux points perdus. » Indice : « Calcule 100 × 20, puis 500 × 5. »
- Après : « −500 en 600 parties, soit −5/6 de point par partie. Tu avais parié : regarde. »

**10. `esperance`, D, l'élève choisit la ligne**
- Scène : `table` : la loi de G.
- Texte : « On veut −5/6 sans jouer 600 fois. » « Il suffit de la loi : 20 avec 1/6, −5 avec 5/6. » « Quelle ligne donne la moyenne par partie ? »
- ✓ « 20 × 1/6 + (−5) × 5/6 » : « Oui : 20/6 − 25/6 = −5/6. Chaque valeur est multipliée par sa chance. »
- ✗ « (20 + (−5)) / 2 » (C4) : « Cela donne 7,5 : comme si on gagnait une fois sur deux. » Indice : « Gagne-t-on aussi souvent que l'on perd ? »
- ✗ « 20 × 1/6 + 5 × 5/6 » (C3) : « Les pertes sont devenues des gains. » Indice : « Quel est le signe d'une perte ? »
- Après : « $E(X) = x_1p_1 + x_2p_2 + \dots + x_np_n$ : l'**espérance**, la moyenne à la longue. »

**11. `centre`, Q** · figure-clé
- Scène : `loi` : les trois colonnes 1/10, 6/10, 3/10 au-dessus de 0, 1, 2 ; pas de pointe.
- Texte : « Retour aux boules rouges. » « Voici la loi de X. » « Que vaut son espérance ? »
- ✓ « 1,2 » : « Oui : 0 × 1/10 + 1 × 6/10 + 2 × 3/10 = 12/10. »
- ✗ « 1 » (C4) : « C'est la moyenne de 0, 1 et 2, sans leurs chances. La colonne de 2 pèse plus que celle de 0. » Indice : « Multiplie chaque valeur par sa probabilité. »
- ✗ « 0,4 » (C4) : « Tu as divisé 1,2 par 3. Les probabilités font déjà la moyenne. » Indice : « Faut-il encore diviser ? »
- Après : la pointe se pose à 1,2 : les colonnes tiennent en équilibre.

**12. `pas-valeur`, P**
- Scène : la loi, la pointe à 1,2.
- Texte : « E(X) = 1,2. » « On fait un seul tirage. » « Peut-on obtenir X = 1,2 ? »
- « Oui, c'est le cas le plus probable » (C5) : « Le plus probable, c'est 1. Et 1,2 boule rouge, cela n'existe pas. »
- « Oui, mais rarement » (C5) : « X vaut 0, 1 ou 2. Jamais 1,2. »
- « Non, jamais » (`vrai`) : « Oui : 1,2 est une moyenne sur beaucoup de tirages, pas le résultat d'un seul. »

**13. `juste`, Q**
- Scène : `table` : le jeu du dé ; le gain du 6 est un cadre vide.
- Texte : « Un jeu est équitable quand son espérance est nulle. » « Un non-6 fait toujours perdre 5 points. » « Combien un 6 doit-il rapporter ? »
- ✓ « 25 points » : « Oui : un 6 pour cinq pertes de 5 points. 25/6 − 25/6 = 0. »
- ✗ « 5 points » (C4) : « Un 6 arrive cinq fois moins souvent que le reste. Il doit payer cinq pertes. » Indice : « Pour un 6, combien de pertes ? »
- ✗ « 30 points » : « Tu as compté six pertes. Sur six lancers, l'un est le 6. » Indice : « Pour un 6, combien de pertes ? »
- Après : « Avec 20 au lieu de 25, celui qui organise le jeu gagne à la longue. C'est vrai de toute loterie. »

### Partie 4. L'écart

**14. `deux-jeux`, P**
- Scène : `loi` : deux lois ; à gauche −1 et 1, à droite −10 et 10, chaque colonne à 1/2.
- Texte : « Deux jeux à pile ou face. » « L'un fait gagner ou perdre 1 point, l'autre 10. » « En quoi diffèrent-ils ? »
- « En rien : même espérance, même jeu » (C6) : « Les deux espérances sont nulles, oui. Mais dans le second, on peut perdre dix fois plus. »
- « Le second s'écarte plus de sa moyenne » (`vrai`) : « Oui : même centre, mais les valeurs sont plus loin. »
- « Le second rapporte plus en moyenne » (C5) : « Calcule : −10/2 + 10/2 = 0, comme le premier. »
- Après : « L'espérance dit où est le centre. Il faut un second nombre pour l'écart. »

**15. `carres`, Q**
- Scène : `table` : les écarts à la moyenne du second jeu : −10 et +10.
- Texte : « On veut mesurer l'écart moyen au centre. » « Les écarts sont −10 et +10, une chance sur deux chacun. » « Quelle moyenne distingue ce jeu du premier ? »
- ✓ « La moyenne des carrés des écarts » : « Oui : (100 + 100)/2 = 100, contre 1 pour le premier jeu. »
- ✗ « La moyenne des écarts » (C6) : « −10 et +10 s'annulent : elle vaut 0 pour les deux jeux. » Indice : « Calcule-la pour les deux jeux. »
- ✗ « Le carré de la moyenne des écarts » (C6) : « La moyenne vaut déjà 0, et son carré aussi. » Indice : « Mets au carré **avant** de faire la moyenne. »
- Après : « C'est la **variance** V(X). Sa racine carrée est l'**écart type** σ(X) : ici 10 points. »

**16. `variance`, D, l'élève choisit la ligne**
- Scène : `table` : X, les rouges : E(X) = 1,2 ; ligne des carrés : 0, 1, 4 ; ligne « x² × p » : 0 ; 6/10 ; 12/10.
- Texte : « Il existe un calcul plus court : la moyenne des carrés, moins le carré de la moyenne. » « Ici, E(X²) = 18/10 = 1,8. » « Quelle ligne donne V(X) ? »
- ✓ « 1,8 − 1,2² » : « Oui : 1,8 − 1,44 = 0,36, et σ(X) = 0,6. »
- ✗ « 1,8 − 1,2 » : « Tu as oublié d'élever 1,2 au carré. » Indice : « Moins le **carré** de la moyenne. »
- ✗ « 1,2² − 1,8 » : « Cela donne −0,36. Une moyenne de carrés n'est jamais négative. » Indice : « Dans quel ordre dit-on la phrase ? »
- Après : « $V(X) = E(X^2) - \left(E(X)\right)^2$, et $\sigma(X) = \sqrt{V(X)}$. » Le calcul par les écarts redonne 0,36 dans le tableau.

**17. `rappel`, Q, « Vérifie »**
- Scène : `table` : un dé ; « 1, 2, 3 ou 4 : 0 point » ; « 5 ou 6 : 3 points ».
- Texte : « Pause. Sans regarder en arrière. » « Y est le nombre de points gagnés en un lancer. » « Quelle est l'espérance de Y ? »
- ✓ « 1 » : « Oui : 0 × 4/6 + 3 × 2/6. En moyenne, un point par lancer. »
- ✗ « 1,5 » (C4) : « C'est la moyenne de 0 et 3. Mais 0 arrive deux fois plus souvent. » Indice : « Combien de faces donnent 3 points ? »
- ✗ « 1/3 » (C2) : « C'est p(Y=3), une probabilité. » Indice : « Multiplie chaque gain par sa chance. »

### Partie 5. Répéter la même expérience

**18. `chemin`, Q**
- Scène : `arbre` : trois lancers ; un seul chemin tracé : S, puis E, puis E ; ses branches sans nombre.
- Texte : « On lance un dé trois fois. Succès S : 5 ou 6, soit 1/3. Échec E : 2/3. » « Un lancer n'influence pas les autres. » « Quelle est la probabilité du chemin S, E, E ? »
- ✓ « 1/3 × 2/3 × 2/3 » : « Oui : le long d'un chemin, on multiplie. Cela fait 4/27. »
- ✗ « 1/3 + 2/3 + 2/3 » : « Cela dépasse 1. » Indice : « Le long d'un chemin, que fait-on ? »
- ✗ « 1/3 » (C7) : « Tu n'as compté que le succès. Les deux échecs doivent arriver aussi. » Indice : « Que se passe-t-il au deuxième lancer ? »

**19. `chemins`, Q**
- Scène : l'arbre entier, huit chemins, sans lettre au bout.
- Texte : « On veut **exactement un** succès en trois lancers. » « S, E, E convient, et sa probabilité est 4/27. » « Quelle est la probabilité cherchée ? »
- ✓ « 3 × 4/27 » : « Oui : le succès peut venir en premier, en deuxième ou en troisième. »
- ✗ « 4/27 » (C8) : « C'est un seul chemin. E, S, E convient aussi. » Indice : « À quels rangs peut venir le succès ? »
- ✗ « 8 × 4/27 » (C8) : « Il y a huit chemins en tout, mais tous n'ont pas un seul succès. » Indice : « À quels rangs peut venir le succès ? »
- Après : SEE, ESE, EES s'allument. « 12/27 = 4/9. »

**20. `combien`, Q**
- Scène : quatre cases vides, 1er à 4e lancer.
- Texte : « Quatre lancers, exactement deux succès. » « Un chemin, c'est le choix de deux rangs pour les succès. » « Combien de chemins ? »
- ✓ « 6 » : « Oui : choisir 2 rangs parmi 4, sans ordre. $C_4^2 = 6$. »
- ✗ « 12 » : « Tu as compté les rangs 1 et 3, puis 3 et 1. C'est le même chemin. » Indice : « L'ordre des deux rangs compte-t-il ? »
- ✗ « 8 » : « 4 × 2 ne compte rien ici. Écris les paires de rangs. » Indice : « 1 et 2, 1 et 3, 1 et 4… »

**21. `formule`, D, l'élève choisit la ligne**
- Scène : `arbre` : un chemin de quatre lancers à deux succès allumé.
- Texte : « Quatre lancers. Le succès a pour probabilité 1/3. » « X est le nombre de succès. » « Quelle ligne donne p(X=2) ? »
- ✓ « $C_4^2 \times (1/3)^2 \times (2/3)^2$ » : « Oui : le nombre de chemins, les succès, les échecs. On trouve 8/27. »
- ✗ « $C_4^2 \times (1/3)^2$ » (C7) : « Il manque les deux échecs. Tu calcules « au moins ces deux succès ». » Indice : « Que se passe-t-il aux deux autres lancers ? »
- ✗ « $(1/3)^2 \times (2/3)^2$ » (C8) : « C'est la probabilité d'un seul chemin. » Indice : « Combien de chemins ont deux succès ? »
- Après : « $p(X=k) = C_n^k\, p^k (1-p)^{n-k}$. On dit : X suit la **loi binomiale** de paramètres n et p. »

**22. `galton`, P** · tag « Londres, années 1870 »
- Scène : `loi` : quatre rangées de clous dessinées au-dessus de cinq cases vides.
- Texte : « Francis Galton lâche des billes sur une planche à clous. » « À chaque clou, une bille va à gauche ou à droite, une chance sur deux. » « Après quatre rangées, où trouve-t-on le plus de billes ? »
- « Sur les bords » : « Pour finir au bord, il faut aller quatre fois du même côté : un seul chemin sur seize. »
- « Au milieu » (`vrai`) : « Oui : deux fois à gauche, deux fois à droite, dans n'importe quel ordre. Six chemins sur seize. »
- « Autant partout » (C1) : « Chaque clou est équilibré, mais les cases n'ont pas le même nombre de chemins. »
- Après : les colonnes 1, 4, 6, 4, 1 montent. « La loi binomiale, dessinée par des billes. »

**23. `reconnaitre`, Q**
- Scène : trois cartes d'expérience, sans commentaire.
- Texte : « La loi binomiale compte des succès. » « Il faut **la même** expérience, répétée un nombre fixé de fois, sans influence de l'une sur l'autre. » « Laquelle convient ? »
- ✓ « On lance un dé dix fois ; X compte les 6 » : « Oui : dix fois la même chose, et 1/6 à chaque fois. »
- ✗ « On tire trois boules sans remise ; X compte les rouges » (C9) : « L'urne change après chaque tirage : la probabilité aussi. » Indice : « La chance reste-t-elle la même à chaque fois ? »
- ✗ « On lance un dé jusqu'au premier 6 ; X compte les lancers » (C9) : « Le nombre de lancers n'est pas fixé d'avance. » Indice : « Sait-on d'avance combien de fois on répète ? »
- Après : « Au bac, le mot à repérer : *on répète l'expérience … fois*. »

**24. `moyenne-bin`, Q**
- Scène : `table` : « 60 lancers, succès : 5 ou 6 ».
- Texte : « On lance un dé 60 fois. X compte les 5 et les 6. » « Un tiers des lancers, en moyenne, est un succès. » « Que vaut E(X) ? »
- ✓ « 20 » : « Oui : 60 × 1/3. »
- ✗ « 30 » (C1) : « Succès ou échec, mais pas une chance sur deux. » Indice : « Quelle est la probabilité d'un succès ? »
- ✗ « 1/3 » (C2) : « C'est la chance d'un seul lancer. On attend un nombre de succès. » Indice : « Combien de lancers fais-tu ? »
- Après : « Pour la loi binomiale : $E(X) = np$ et $V(X) = np(1-p)$. »

### Partie 6. Au bac : à toi

**25. `bac-geste`, Q** · tag « Sciences expérimentales, 2017 rattrapage »
- Scène : l'énoncé, mot pour mot : « Une urne contient 10 boules indiscernables au toucher : Cinq boules blanches , trois boules rouges et deux boules vertes » ; « On tire au hasard, simultanément, quatre boules de l'urne. » ; « Soit $X$ la variable aléatoire qui à chaque tirage associe le nombre de boules vertes tirées. »
- Texte : « Voici la question 2 : 1,5 point. » « Quel est le premier geste ? »
- ✓ « Écrire que X prend les valeurs 0, 1 et 2 » : « Oui : quatre boules tirées, mais deux vertes seulement dans l'urne. »
- ✗ « Écrire que X prend les valeurs 0 à 4 » : « Peut-on tirer trois vertes ? » Indice : « Combien de vertes dans l'urne ? »
- ✗ « Écrire que X suit une loi binomiale » (C9) : « Les quatre boules sont prises ensemble : rien n'est répété. » Indice : « L'expérience est-elle répétée ? »

**26. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · question 2 a) (0,5)
- Scène : la copie s'écrit ; à droite, la raison.
- Texte : « « Montrer que $p(X=2)=\frac{2}{15}$ » » « Avant chaque ligne, dis-toi ce qu'elle compte. »
- Lignes : « Card Ω = $C_{10}^4$ = 210 » ; « X = 2 : les deux vertes, et deux boules parmi les huit autres » ; « $C_2^2 \times C_8^2$ = 1 × 28 = 28 » ; « p(X=2) = 28/210 = 2/15 ».

**27. `bac-zero`, Q** · question 2 b) (1)
- Scène : l'urne ; p(X=2) = 2/15, p(X=1) = 8/15 (« question 1 : une seule verte ») ; la case de 0 est vide.
- Texte : « « Déterminer la loi de probabilité de la variable aléatoire $X$ » » « Il reste p(X=0). » « Quelle ligne écris-tu ? »
- ✓ « $C_8^4$ / 210 » : « Oui : quatre boules parmi les huit qui ne sont pas vertes. 70/210 = 1/3. »
- ✗ « $C_5^4$ / 210 » : « Tu n'as pris que les blanches. Les rouges ne sont pas vertes non plus. » Indice : « Combien de boules ne sont pas vertes ? »
- ✗ « 1 − 2/15 » : « Il reste aussi p(X=1) à retirer. » Indice : « Quelle est la somme des trois probabilités ? »
- Après : « Contrôle : 5/15 + 8/15 + 2/15 = 1. »

**28. `bac-esperance`, Q** · question 2 b), fin
- Scène : le tableau de la loi, complet ; pas de E(X).
- Texte : « « montrer que l'espérance mathématique $E(X)$ est égale à $\frac45$ » » « Laquelle de ces lignes le montre ? »
- ✓ « 0 × 5/15 + 1 × 8/15 + 2 × 2/15 » : « Oui : 12/15 = 4/5. »
- ✗ « 0 × 5/15 + 1 × 8/15 + 1 × 2/15 » : « La valeur 2 est devenue 1 : tu trouves 10/15. » Indice : « Relis la première ligne du tableau. »
- ✗ « (0 + 1 + 2) / 3 » (C4) : « Cela donne 1. Les trois valeurs n'ont pas la même chance. » Indice : « Où sont les probabilités ? »

**29. `seul-param`, Q** · tag « Sciences expérimentales, 2018 normale » · question 2 a) (0,5)
- Scène : l'énoncé, mot pour mot : « On répète l'expérience précédente trois fois avec remise dans l'urne des trois boules tirées après chaque tirage, et on considère la variable aléatoire $X$ qui est égale au nombre de fois de réalisation de l'événement $A$ ». Rappel : neuf boules, trois tirées ; p(A) = 1/6, p(B) = 1/4.
- Texte : « À toi, maintenant. » « « Déterminer les paramètres de la variable aléatoire binomiale $X$ » »
- ✓ « n = 3 et p = 1/6 » : « Oui : trois répétitions, et le succès est A. »
- ✗ « n = 9 et p = 1/6 » : « Neuf, c'est le nombre de boules. n compte les répétitions. » Indice : « Combien de fois refait-on l'expérience ? »
- ✗ « n = 3 et p = 1/3 » : « Un tiers ne vient pas de l'énoncé. Le succès est l'événement A. » Indice : « Quelle est la probabilité de A ? »

**30. `seul-x2`, Q** · question 2 b) (1)
- Scène : n = 3, p = 1/6 ; un arbre de trois répétitions, sans nombre.
- Texte : « « Montrer que $p(X=1)=\frac{25}{72}$ et calculer $p(X=2)$ » » « Écris les deux lignes sur ta feuille. » « Que trouves-tu pour p(X=2) ? »
- ✓ « 5/72 » : « Oui : 3 × (1/6)² × 5/6 = 15/216. Et p(X=1) = 3 × 1/6 × (5/6)² = 75/216 = 25/72. »
- ✗ « 5/216 » (C8) : « C'est un seul chemin. L'échec peut venir en premier, en deuxième ou en troisième. » Indice : « Combien de chemins ont deux succès ? »
- ✗ « 1/12 » (C7) : « Tu as fait 3 × (1/6)². Il manque la probabilité de l'échec. » Indice : « Que se passe-t-il à la répétition qui reste ? »

**31. `seul-esperance`, Q** · tag « Sciences expérimentales, 2025 normale » · question 2 b) (0,25)
- Scène : « On répète l'expérience précédente trois fois successives. » ; p(A) = 2/5 ; X compte les réalisations de A.
- Texte : « Un quart de point, une seule ligne. » « « Calculer l'espérance $E(X)$ de la variable aléatoire $X$ » »
- ✓ « 6/5 » : « Oui : X est binomiale, donc E(X) = 3 × 2/5. »
- ✗ « 2/5 » (C2) : « C'est p(A), pour une seule fois. » Indice : « Combien de répétitions ? »
- ✗ « 3/2 » (C4) : « C'est la moyenne de 0, 1, 2 et 3, sans leurs chances. » Indice : « Quelle est la loi de X ? »

**32. `seul-arret`, Q** · tag « Sciences expérimentales, 2023 rattrapage » · question 2 b) (0,25)
- Scène : l'énoncé, mot pour mot : « Une urne contient quatre boules blanches et deux boules noires, indiscernables au toucher. » ; « on tire des boules de l'urne, une après l'autre et sans remise et on arrête le tirage lorsqu'on obtient une boule blanche pour la première fois. » X : le nombre de tirages.
- Texte : « Cette fois, rien n'est répété à l'identique : pas de loi binomiale. » « « Montrer que $p(X=2)=\frac{4}{15}$ » » « Quelle ligne le montre ? »
- ✓ « 2/6 × 4/5 » : « Oui : noire, puis blanche parmi les cinq qui restent. 8/30 = 4/15. »
- ✗ « 2/6 × 4/6 » (C9) : « L'urne n'a plus que cinq boules au second tirage. » Indice : « Remet-on la première boule ? »
- ✗ « 2/6 + 4/5 » : « Cela dépasse 1. » Indice : « Le long d'un chemin, que fait-on ? »

**33. `seul-loi`, Q** · questions 2 c) et 2 d) (0,5 + 0,5)
- Scène : `table` : valeurs 1, 2, 3 ; p(X=1) = 10/15, p(X=2) = 4/15 ; la case de 3 est vide.
- Texte : « « Déterminer la loi de probabilité de la variable aléatoire $X$ » » « « Quelle est la probabilité d'obtenir au moins une boule noire ? » » « Donne p(X=3), puis cette probabilité. »
- ✓ « 1/15, puis 5/15 » : « Oui : la somme fait 1. Et une noire sort dès que X vaut 2 ou 3. »
- ✗ « 1/15, puis 1/15 » : « X = 2 commence aussi par une noire. » Indice : « Quels chemins contiennent une noire ? »
- ✗ « 1/15, puis 14/15 » : « Tu as retiré X = 3. Le contraire d'« au moins une noire », c'est « blanche tout de suite ». » Indice : « Quand n'y a-t-il aucune noire ? »
- Après : « 1 − 10/15 = 1/3 : le contraire, encore. »

### Partie 7. Bilan

**34. `fin`**
- Retour au jeu : « −5/6 de point par partie : sur 600 parties, environ 500 points perdus. »
- Quatre lignes : « Les valeurs d'abord. » · « La somme fait 1. » · « L'espérance : chaque valeur fois sa chance. » · « Répété à l'identique, n fois : binomiale. Sinon, à la main. »
- Puis « piège → exercice » (§5). Pour les SM : lien vers la leçon 4.

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Toutes les valeurs ont la même chance | `loi` | `savoir`, `somme`, `gain`, `galton` | G1 |
| C2 | Valeur et probabilité confondues | `nombre` | `rappel`, `moyenne-bin`, `seul-esperance` | G1, G2 |
| C3 | Une perte comptée positive | `gain` | `esperance` | G2 |
| C4 | E(X) = moyenne simple des valeurs | `esperance` | `longue`, `centre`, `juste`, `rappel`, `bac-esperance` | G2 |
| C5 | E(X) est la valeur la plus probable, ou une valeur possible | `pas-valeur` | `deux-jeux` | G2 |
| C6 | Même espérance, même loi ; les écarts mesurés sans carré | `deux-jeux` | `carres` | G3 |
| C7 | Oublier les échecs | `chemin` | `formule`, `seul-x2` | G4 |
| C8 | Oublier le nombre de chemins | `chemins` | `formule`, `seul-x2` | G4 |
| C9 | Binomiale sans répétition identique | `reconnaitre` | `bac-geste`, `seul-arret` | G5 |

## 6. Au bac

- **Commenté** : 2017 R, exercice 2, question 2 (1,5 point) : la loi, puis E(X). La question 1 est du comptage (leçon 1) ; son résultat p(A) = 8/15 sert ici.
- **Mené par l'élève** : 2018 N, question 2 (1,5 point) : la loi binomiale nommée par le sujet. Puis 2025 N, 2 b).
- **Seul** : 2023 R, question 2 (1,5 point, dont 1,25 dans les étapes ; 2 a) est donnée) : la loi d'un tirage qui s'arrête, le leurre naturel de la binomiale.
- En SExp, loi et répétition : 14,25 points sur 45, dans 9 sessions sur 16. En SM : loi, espérance, variance et répétition font 11,25 points sur 19 (2010 R, 2013 R, 2015 R, 2017 R, 2018 R, 2019 R).

## 7. Exercices générés (`exercices/variable-aleatoire.js`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `loi-urne` | 1 | sexp 2.5.5, sm 2.3.5 | Urne à deux ou trois couleurs, 2 ou 3 boules : valeurs, une probabilité, la dernière par la somme | valeurs équiprobables (C1) ; valeur 0 oubliée |
| G2 `esperance` | 1 | sexp 2.5.5, sm 2.3.5 | Un jeu avec une perte : loi du gain, E, jeu équitable ? | C2, C3, C4 |
| G3 `variance` | 2 | sexp 2.5.5, sm 2.3.5 | Loi à 3 ou 4 valeurs entières : E(X²), V, σ ; en SM, V est un carré de fraction une fois sur deux | E(X²) − E(X) ; signe échangé |
| G4 `binomiale` | 2 | sexp 2.5.6, sm 2.3.7 | n de 3 à 5, p fraction simple : p(X=k), p(X ≥ 1), E | C7, C8 ; n et p échangés |
| G5 `binomiale-ou-non` | 2 | sexp 2.5.6, sm 2.3.7 | Une expérience : binomiale ? paramètres, ou la condition qui manque | C9 |
| G6 `type-bac` | 3 | toutes | Forme de 2017 R, 2022 R et 2023 R : comptage donné, loi, « au moins », E | C1, C4 ; somme différente de 1 |

Rejets : E(X) entière quand la question porte sur C5 ; E égale à la moyenne simple des valeurs ; loi symétrique dans G2 ; dénominateur final au-dessus de 1 000.
Dans G1, pour SExp, les valeurs vont de 0 au plus petit de deux nombres : la taille du tirage et le nombre de boules de la couleur.

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** : lois {1/10, 6/10, 3/10}, E = 1,2, E(X²) = 1,8, V = 0,36 ; −5/6, 25 ; 4/27, 12/27, 8/27 ; 1, 4, 6, 4, 1 sur 16 ; 2017 R : 28/210, 70/210, 4/5 ; 2018 N : 25/72, 5/72 ; 2025 N : 6/5 ; 2023 R : 2/3, 4/15, 1/15, 1/3.

**Histoire : une place.** Francis Galton et sa planche à clous (« quincunx »), années 1870, décrite dans *Natural Inheritance* (1889, p. 62 et suivantes) [S : [arXiv 2603.07742](https://arxiv.org/abs/2603.07742), [Wikipedia](https://en.wikipedia.org/wiki/Galton_board), lus par extrait].
Les sources ne s'accordent pas sur l'année exacte (1873, 1875 ou 1877) : l'écran dit « années 1870 ». La planche du dessin a quatre rangées, pas celle de Galton : le dire en sous-titre.
Galton est aussi le fondateur de l'eugénisme ; la fiche `galton` le dit en une phrase, l'étape ne le célèbre pas. Jacques Bernoulli (1713) : non sourcé dans la bible, non utilisé.

**Points ouverts.**
- « Différents paramètres » : la liste (E, V, σ) est notre lecture **[À VÉRIFIER]** dans les orientations pédagogiques.
- La formule V = E(X²) − E(X)² est montrée égale au calcul par les écarts sur un exemple, pas démontrée : le cadre ne demande pas la preuve. Un [cours marocain de SM](https://www.alloschool.com/element/136058/pdf) la donne sous le nom de Koenig [S].

**Décidé par défaut.** Le jeu se joue en points, jamais en argent. La binomiale arrive par les chemins, pas par la formule.

**Fiches** : `variable-aleatoire`, `loi-de-probabilite`, `esperance`, `variance`, `ecart-type`, `loi-binomiale`, `epreuves-independantes`, `galton`.
