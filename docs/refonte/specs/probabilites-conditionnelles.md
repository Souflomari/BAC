# Sachant que… : plan v3 (`conditionnelles`, maths, toutes les filières)

> **Statut : plan relu et corrigé le 24 décembre 2026 (§10), leçon écrite d'après lui.** Leçon 2 sur 4 des probabilités ; le découpage est dans
> [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§5). Les textes d'écran sont des propositions à polir ;
> les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : `docs/sujets/maths/{probabilites-conditionnelles,denombrement}.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md` (second lecteur passé le 24 décembre 2026 pour 2018 R, 2022 R et 2025 N).
> Leçon minée, non portée : `content/maths/probabilites-conditionnelles/` (R0 à R5 ; R5b et R5c vont à la leçon 3).

**32 étapes**, « Vérifie » en 15ᵉ (47 %). Six gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.5.3` (p. 4) « Calculer la probabilité conditionnelle et l'appliquer pour le calcul de la probabilité de l'intersection de deux évènements. » | `sachant` à `rebours`, `rappel`, `bac-sachant`, les `seul-*` | G1 à G4, G6 |
| `sm 2.3.3` (p. 5) « Calculer la probabilité conditionnelle et l'utiliser pour la détermination de la probabilité de l'intersection de deux événements. » | les mêmes | les mêmes |
| `sexp 2.5.4` (p. 4) « Reconnaitre l'indépendance de deux évènements » | `rien-change` à `remise`, `bac-copie`, `seul-indep`, `copie` | G5, G6 |
| `sm 2.3.4` (p. 5) « Reconnaitre l'indépendance de deux événements. » | les mêmes | les mêmes |
| `sexp 2.5.2` (p. 4) « Calculer la probabilité de la réunion de deux évènements, de l'évènement contraire d'un évènement et de l'intersection de deux évènements. » (**partiel** : l'intersection) | `savoir`, `multiplier`, `bac-inter`, `seul-inter` | G2, G5 |
| `sm 2.3.2` (p. 5) « Calculer la probabilité de la réunion de deux événements, la probabilité de l'événement contraire d'un événement et la probabilité de l'intersection de deux événements. » (**partiel** : l'intersection) | les mêmes | les mêmes |

La formule des probabilités totales n'est pas nommée au cadre. Les sujets la demandent (2023 N, 1b ; 2025 R, 2b, session retapée [S] ; SM 2016 R, 3 ; SM 2013 R, II-2) : on l'enseigne comme une lecture de l'arbre.

### 1.2 Hors de cette leçon
- La formule de Bayes **sous son nom** : absente du cadre et des sujets. Le calcul, lui, est demandé (2023 N, 2 ; SM 2013 R, II-3) et enseigné : on lit l'arbre à rebours. Une fiche, `bayes`.
- L'indépendance de trois événements, les épreuves répétées : leçon 3 pour les secondes.
- La loi de X dans 2023 N (question 3) : leçon 3.

### 1.3 Ce que l'élève sait déjà
Compter un tirage, « et », « ou », le contraire (leçon 1). `savoir` le teste ; la scène garde sous les yeux les boules à compter, donc un élève qui commence ici peut suivre.

## 2. La chaîne des idées

1. **Énigme.** Un test positif. Est-on malade ?
2. **Sachant que.** Apprendre quelque chose, c'est faire sortir des cas du jeu. On recompte parmi ceux qui restent.
3. **Le sens.** « Le 1 sachant rouge » et « rouge sachant le 1 » n'ont pas le même univers.
4. **Deux temps.** L'arbre : on multiplie le long d'un chemin, on ajoute les chemins.
5. **À rebours.** On voit la fin, on cherche le début.
6. **Rien ne change.** Quand l'information ne sert à rien, les événements sont indépendants. Ce n'est pas la même chose qu'incompatibles.
7. **La copie.** 2018 rattrapage commenté ; 2023 normale, que l'élève mène ; une question de 2022 seul, du premier au dernier geste.

## 3. La figure-clé : ceux qui sortent du jeu, puis l'arbre

| Scène | Copiée de | Sert à |
|---|---|---|
| `jeu` | `des` (`radioactivite-scenes-b.js`) : une grille d'objets ; ceux qui ne conviennent pas sortent (`leave`) | `savoir` à `retour`, `portes`, `rappel`, `rien-change` à `incompatibles`, `bac-geste` à `bac-sachant` |
| `arbre` | `schema`, jeu `synthese` (`respiration-fermentation-scenes-b.js`) : des blocs à placer (`pl`), des liaisons à tracer (`lk`) ; ici, les blocs sont les fractions | `deux-temps` à `rebours`, `remise`, les `seul-*` de 2023 |
| `table` | `table` (`respiration-fermentation-scenes-a.js`) | `lire`, `regle`, `copie` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

`jeu`, paramètres : `pop` (la clé d'une population : `dix`, `cent`, `douze`), `sort` (0 à 1 : la part du jeu qui sort), `quoi` (l'information : « rouge », « porte 1 », « positif »), `hach` (les cas favorables), `cpt` (0 ou 1, le compte écrit).
**L'urne qui sert partout, `dix`** : six rouges portant 1 ; 1 ; 1 ; 1 ; 2 ; 2, quatre bleues portant 1 ; 2 ; 2 ; 2. R : « rouge » ; N : « porte le 1 ». Donc p(R) = 6/10, p(N) = 5/10, p(R ∩ N) = 4/10. U et V ne désignent que des urnes.
**Le trajet** : à `sachant`, les bleues sortent ; à `sens`, elles reviennent, et ce sont les 2 qui sortent ; à `retour`, quatre-vingt-dix personnes sortent d'un coup.
**Garde (M9)** : rien ne sort avant la réponse ; `cpt` 0 avant la réponse. Dans `arbre`, une branche sans nombre porte un cadre vide, jamais « ? » coloré.
**Mouvement réduit** : l'état final. **À 390 px** : lettre et nombre dans chaque disque ; l'arbre a deux étages au plus, quatre bouts de chemin au plus (trois premiers choix dans 2023 N : l'arbre passe à la verticale).

**Outils** (`conditionnelles-outils.js`) : `sachant(pop, A, B)` compte ; `arbre(def)` rend les produits et les sommes en fractions exactes. Toute valeur sort de là.

## 4. Les 32 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation ; M = manipulation. ✓ la bonne ; C1 à C9 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `jeu`, `dix` : les dix boules, couleur en lettre (R, B) et nombre.
- Scène, corrigée : l'urne en rangées nommées comme dans la leçon 1 (« rouges : 1 1 1 1 2 2 », « bleues : 1 2 2 2 »), pas « R1 », que la leçon 1 réserve à la rouge numéro 1.
- Texte : « Dix boules, indiscernables au toucher. On en tire une. » « Certaines sont rouges, certaines portent le 1. » « Quelle est la probabilité de tirer une boule rouge **qui porte le 1** ? »
- ✓ « 4/10 » : « Oui : quatre boules sont rouges et portent le 1, sur dix. »
- ✗ « 3/10 » (C5) : « 6/10 × 5/10 donne 3/10, mais quatre boules conviennent. Ce produit ne marche pas toujours. » Indice : « Montre du doigt les boules qui conviennent. »
- ✗ « 7/10 » : « Tu as pris les rouges **ou** les 1. Ici, il faut les deux à la fois. » Indice : « Une rouge qui porte le 2 convient-elle ? »
- Après : « R : la boule est rouge. N : elle porte le 1. Les deux à la fois : $p(R \cap N)$ = 4/10. »

### Partie 1. Le test est positif

**2. `test`, P (`vrai` sur « Environ 10 % », `tranche: "retour"`)**
- Scène : `jeu`, `cent` : cent personnes, toutes pareilles.
- Texte : « Sur 100 personnes, une seule est malade, et le test la trouve. » « Il donne le bon résultat 91 fois sur 100 : ses 9 erreurs sont des personnes saines, au test positif. » « Tu es une de ces 100 personnes, prise au hasard. Ton test est positif. Quelle est la probabilité que tu sois malade ? »
- « Plus de 90 % », « Environ 50 % », « Environ 10 % » : un seul retour pour les trois : « Garde ton idée : on va apprendre à compter. »
- Après : « D'abord, une question plus simple. » (« population d'étude, nombres inventés », sous-titre de la scène)

### Partie 2. Une boule cachée

**3. `sachant`, P** · figure-clé
- Scène : `jeu`, `dix`, les dix boules ; une main fermée.
- Texte : « Je tire une boule et je la cache. » « Je te dis : elle est rouge. » « Quelle est maintenant la probabilité qu'elle porte le 1 ? »
- « 5/10 » (C1) : « C'était vrai avant. Tu sais maintenant qu'elle n'est pas bleue : quatre boules sont exclues. »
- « 4/6 » (`vrai`) : « Oui : il ne reste que les six rouges, et quatre portent le 1. »
- « 4/10 » (C2) : « Quatre boules conviennent, mais pas sur dix. Les bleues ne sont plus possibles. »
- Après : les quatre bleues sortent du jeu. « On écrit p(N/R) : la probabilité de N **sachant** R. » « On peut recompter parce que les six boules restantes ont la même chance. »

**4. `formule`, D, l'élève choisit la ligne**
- Scène : les dix boules ; les rouges entourées.
- Texte : « On a compté 4 boules parmi 6. » « Avec des probabilités : p(R ∩ N) = 4/10, p(R) = 6/10 et p(N) = 5/10. » « Quel calcul redonne 4/6 ? »
- ✓ « (4/10) / (6/10) » : « Oui : la part des deux à la fois, rapportée à la part des rouges. »
- ✗ « (5/10) / (6/10) » (C8) : « La barre de p(N/R) n'est pas une division de p(N) par p(R). Un des 1 est bleu : il ne compte plus. » Indice : « Combien de boules sont rouges **et** portent le 1 ? »
- ✗ « (4/10) / (5/10) » (C3) : « 5/10, c'est la part des 1. On sait « rouge », pas « 1 ». » Indice : « Quelle information a-t-on donnée ? »
- Après : « $p(N/R) = \dfrac{p(R \cap N)}{p(R)}$. En bas, toujours l'événement **que l'on sait**. » « Même dénominateur en haut et en bas : les dixièmes se simplifient, il reste 4/6. »

**5. `sens`, Q** · figure-clé
- Scène : les dix boules, toutes revenues.
- Texte : « Je tire une autre boule et je la cache. » « Cette fois, je te dis : elle porte le 1. » « Quelle est la probabilité qu'elle soit rouge ? »
- ✓ « 4/5 » : « Oui : il reste les cinq boules qui portent le 1, et quatre sont rouges. »
- ✗ « 4/6 » (C3) : « C'est l'autre question : le 1 sachant rouge. Ici, ce sont les 2 qui sortent du jeu. » Indice : « Quelles boules sont maintenant exclues ? »
- ✗ « 6/10 » (C1) : « C'était vrai avant l'information. » Indice : « Quelles boules sont maintenant exclues ? »
- Après : les 2 sortent. « Même haut, 4. Pas le même bas : p(R/N) = 4/5 et p(N/R) = 4/6. »

**6. `lire`, Q**
- Scène : `table` : la phrase, seule.
- Texte : « Dans un lycée, « 30 % des internes font du théâtre ». » « I : l'élève est interne. T : l'élève fait du théâtre. » « Que vaut 0,3 ? »
- ✓ « p(T/I) » : « Oui : 30 % **des internes**. On regarde seulement les internes. »
- ✗ « p(I/T) » (C3) : « Ce serait : 30 % de ceux qui font du théâtre sont internes. » Indice : « 30 % de qui ? »
- ✗ « p(I ∩ T) » (C7) : « Ce serait : 30 % de tout le lycée. » Indice : « 30 % de qui ? »
- Après : « Demande-toi : 30 % **de qui** ? Ce groupe va après la barre. « Parmi les internes, 30 % font du théâtre » dit la même chose. »

**7. `retour`, Q** · retour à l'énigme
- Scène : `jeu`, `cent` : la malade et les neuf personnes saines au test positif portent un « + » ; les autres, rien.
- Texte : « Retour au test. Le signe + marque un test positif. » « Le tien est positif. » « Quelle est la probabilité que tu sois malade ? »
- ✓ « 1/10 » : « Oui : dix tests positifs, une seule malade. Les neuf autres sont en bonne santé. »
- ✗ « 1/100 » (C1) : « C'était vrai avant le test. Quatre-vingt-dix personnes viennent de sortir du jeu. » Indice : « Qui est encore possible ? »
- ✗ « 91/100 » : « C'est la part des bons résultats, malades et bien portants ensemble. Ton test à toi est positif. » Indice : « Combien de personnes portent un + ? »
- Après : « p(positif/malade) = 1, mais p(malade/positif) = 1/10. Ici, un test positif ne dit pas encore que l'on est malade. »

### Partie 3. Deux temps, un arbre

**8. `deux-temps`, Q**
- Scène : `arbre` : une urne de trois rouges et deux blanches ; premier étage écrit, 3/5 et 2/5 ; second étage, cadres vides.
- Texte : « On tire deux boules, l'une après l'autre, sans remise. » « Chaque trait de l'**arbre** est un tirage possible, avec sa probabilité. » « La première est rouge. » « Quelle est la probabilité que la seconde soit rouge aussi ? »
- ✓ « 2/4 » : « Oui : il reste quatre boules, dont deux rouges. »
- ✗ « 3/5 » (C1) : « L'urne a changé : une rouge est sortie. » Indice : « Que contient l'urne maintenant ? »
- ✗ « 2/5 » : « Deux rouges, oui, mais sur combien de boules ? » Indice : « Combien de boules reste-t-il ? »
- Après : « Une branche du second étage porte toujours un **sachant** : ici, p(R₂/R₁). »

**9. `multiplier`, Q**
- Scène : l'arbre, avec 3/5 puis 2/4 ; le bout du chemin est vide.
- Texte : « Trois tirages sur cinq commencent par une rouge. » « Parmi eux, la moitié continue par une rouge. » « Quelle est la probabilité d'avoir deux rouges ? »
- ✓ « 3/10 » : « Oui : la moitié de trois cinquièmes, 3/5 × 2/4. »
- ✗ « 11/10 » (C4) : « Tu as ajouté 3/5 et 2/4. C'est plus que 1. On prend une part d'une part : on multiplie. » Indice : « Une probabilité peut-elle dépasser 1 ? »
- ✗ « 2/4 » (C2) : « C'est vrai seulement si la première est déjà rouge. » Indice : « La première est-elle toujours rouge ? »
- Après : « $p(R_1 \cap R_2) = p(R_1) \times p(R_2/R_1)$. La leçon précédente trouvait aussi 3/10, en comptant des paires. »

**10. `arbre`, M (`ctl: schema`, placer)**
- Scène : l'arbre entier ; quatre cadres vides : la seconde branche après une rouge, les deux après une blanche, et le bout du chemin « blanche puis blanche ».
- Texte : « Complète l'arbre. L'urne avait trois rouges et deux blanches. » « Pose chaque fraction à sa place. »
- Étiquettes : « 2/4 », « 3/4 », « 1/4 », « 1/10 ». Intruses : « 2/5 » (C1), « 13/20 » (C4).
- Retours : 2/5 au second étage, « Il ne reste que quatre boules. » ; 1/4 et 3/4 échangés, « Une blanche est sortie. Que reste-t-il ? » ; 13/20 au bout du chemin, « Tu as ajouté 2/5 et 1/4. Le long d'un chemin, on multiplie. »
- Après : « Contrôle : les branches qui partent d'un même point ont pour somme 1. »

**11. `bouts`, Q**
- Scène : l'arbre complet ; au bout des quatre chemins : 3/10, 3/10, 3/10, 1/10.
- Texte : « On ne regarde que la **seconde** boule. » « Quelle est la probabilité qu'elle soit rouge ? »
- ✓ « 6/10 » : « Oui : rouge puis rouge, ou blanche puis rouge. 3/10 + 3/10. »
- ✗ « 5/8 » (C4) : « Tu as pris le milieu entre 2/4 et 3/4. Mais commencer par une rouge est plus fréquent que par une blanche. » Indice : « Quels chemins finissent par une rouge ? »
- ✗ « 3/10 » (C4) : « C'est un seul des deux chemins. » Indice : « La première boule était-elle forcément rouge ? »
- Après : « 6/10, comme la première boule. Tant qu'on ne sait rien de la première, la seconde a la même chance. »

**12. `totales`, Q**
- Scène : un dé ; deux urnes : U, trois rouges et une blanche ; V, une rouge et trois blanches. L'arbre : cadres du premier étage vides.
- Texte : « On lance un dé. Avec 1 ou 2, on tire dans U ; sinon, dans V. » « On tire une boule. » « Quelle est la probabilité qu'elle soit rouge ? »
- ✓ « 1/3 × 3/4 + 2/3 × 1/4 » : « Oui : deux chemins, 3/12 + 2/12 = 5/12. »
- ✗ « 1/2 × 3/4 + 1/2 × 1/4 » : « Les deux urnes n'ont pas la même chance : deux faces du dé contre quatre. » Indice : « Avec quelles faces tire-t-on dans U ? »
- ✗ « (1/3 + 3/4) × (2/3 + 1/4) » (C4) : « Les opérations sont échangées : le long d'un chemin, on multiplie. » Indice : « Suis d'abord un seul chemin : U, puis rouge. »
- Après : « $p(R) = p(U) \times p(R/U) + p(V) \times p(R/V)$ : la formule des probabilités totales. »

**13. `rebours`, Q**
- Scène : le même arbre, complet ; le dé est caché.
- Texte : « Quelqu'un a lancé le dé sans te le montrer. » « Il te tend une boule rouge. » « Quelle est la probabilité qu'elle vienne de U ? »
- ✓ « 3/5 » : « Oui : (3/12) / (5/12). Parmi les chemins rouges, la part de celui qui passe par U. »
- ✗ « 3/4 » (C3) : « C'est p(R/U) : rouge sachant U. On cherche U sachant rouge. » Indice : « Que sais-tu, et que cherches-tu ? »
- ✗ « 1/3 » (C1) : « C'était vrai avant de voir la boule. U donne plus de rouges : la voir te renseigne. » Indice : « Quels chemins finissent par rouge ? »
- Après : les deux chemins blancs sortent. « Même geste qu'avec les boules cachées : garder ce qui reste possible. »

**14. `portes`, P** · tag « Pour aller plus loin · États-Unis, 1990 » · étape que l'élève peut passer
- Scène : trois portes ; derrière l'une, une voiture ; derrière les autres, une chèvre.
- Texte : « Tu choisis une porte. L'animateur sait où est la voiture. » « Il ouvre toujours une autre porte, avec une chèvre. » « Il te propose de changer. Que vaut-il mieux faire ? »
- « Garder sa porte » : « Ta porte avait une chance sur trois au départ. Il ouvre une chèvre dans tous les cas : cela ne l'améliore pas. »
- « Changer de porte » (`vrai`) : « Oui : si ton premier choix est faux, deux fois sur trois, changer te donne la voiture. »
- « Peu importe, c'est pareil » (C9) : « Tu as recompté les portes. Mais les deux qui restent n'ont plus la même chance : il a choisi laquelle ouvrir en connaissant la voiture. »
- Après : l'arbre à deux branches : « premier choix juste, 1/3 : changer perd » ; « premier choix faux, 2/3 : changer gagne ». « En 1990, des milliers de lecteurs, dont des docteurs, ont écrit que la bonne réponse était fausse. » [§8]

**15. `rappel`, Q, « Vérifie »**
- Scène : `jeu` : vingt élèves : huit portent des lunettes ; cinq sont gauchers ; trois sont l'un et l'autre.
- Texte : « Pause. Sans regarder en arrière. » « On choisit un élève au hasard : il est gaucher. » « Quelle est la probabilité qu'il porte des lunettes ? »
- ✓ « 3/5 » : « Oui : cinq gauchers, dont trois à lunettes. »
- ✗ « 3/8 » (C3) : « C'est gaucher sachant lunettes. On sait « gaucher ». » Indice : « Qui sort du jeu ? »
- ✗ « 8/20 » (C1) : « C'était vrai avant de savoir qu'il est gaucher. » Indice : « Qui sort du jeu ? »

### Partie 4. Une autre urne

**16. `rien-change`, P**
- Scène : `jeu`, `douze` : six rouges portant 1 ; 1 ; 2 ; 2 ; 2 ; 2, six bleues portant 1 ; 1 ; 2 ; 2 ; 2 ; 2.
- Texte : « Une nouvelle urne, douze boules. J'en tire une et je la cache. » « Je te dis : elle est rouge. » « La probabilité qu'elle porte le 1 a-t-elle changé ? »
- « Elle a augmenté » : « Avant : 4 sur 12. Après : 2 sur 6. Compare ces deux fractions. »
- « Elle a diminué » : « Il y a moins de 1, mais aussi moins de boules. 4 sur 12, puis 2 sur 6. »
- « Elle n'a pas changé » (`vrai`) : « Oui : 4/12, puis 2/6. C'est toujours 1/3 : la couleur ne renseigne pas sur le nombre. »
- Après : « L'information ne sert à rien : on dit que les deux événements sont **indépendants**. p(N/R) = p(N). »

**17. `regle`, D, l'élève choisit la ligne**
- Scène : `table` : « p(R) = 6/12 ; p(N) = 4/12 » ; dessous, la règle du chemin : p(R ∩ N) = p(R) × p(N/R).
- Texte : « Dans cette urne, « rouge » et « porte le 1 » sont indépendants. » « La règle du chemin reste vraie. » « Quelle ligne donne p(R ∩ N), sans compter les boules ? »
- ✓ « 6/12 × 4/12 » : « Oui : p(N/R) vaut p(N). On trouve 2/12, et deux boules rouges portent le 1. »
- ✗ « 6/12 + 4/12 » (C4) : « Le long d'un chemin, on multiplie. » Indice : « Relis la règle du chemin : quelle opération ? »
- ✗ « 6/12 ÷ 4/12 » : « On divise pour trouver un « sachant ». Ici, on suit un chemin. » Indice : « Relis la règle du chemin : quelle opération ? »
- Après : « A et B sont indépendants **quand** $p(A \cap B) = p(A) \times p(B)$. L'égalité suffit, et il la faut exacte. »

**18. `produit`, Q**
- Scène : l'urne `dix` du début, avec p(R) = 6/10 et p(N) = 5/10.
- Texte : « Retour à l'urne du début. » « « Rouge » et « porte le 1 » : calcule p(R ∩ N), puis compare. » « Sont-ils indépendants ? »
- ✓ « Non, car p(R ∩ N) ≠ p(R) × p(N) » : « Oui : quatre boules sur dix d'un côté, 3/10 de l'autre. »
- ✗ « Oui, car p(R ∩ N) = p(R) × p(N) » (C5) : « Tu as supposé l'égalité. Compte : quatre boules sont rouges et portent le 1, pas trois. » Indice : « Obtiens p(R ∩ N) en comptant, sans le produit. »
- ✗ « Oui, car p(R ∩ N) ≠ 0 » (C6) : « Pouvoir arriver ensemble ne suffit pas. Compare les nombres. » Indice : « Obtiens p(R ∩ N) en comptant, sans le produit. »
- Après : « Le test : trois nombres, un produit, une comparaison, une phrase. Comparer p(A/B) et p(A) convient aussi. » « Au bac des sciences expérimentales, cette question vaut 0,5 point : 2018 rattrapage, 2024 et 2025 normales. » (vrai pour tout lecteur : pas de masquage)

**19. `incompatibles`, P**
- Scène : l'urne `dix`.
- Texte : « Une seule boule tirée. R : elle est rouge. B : elle est bleue. » « R et B ne peuvent pas arriver ensemble. » « Sont-ils indépendants ? »
- « Oui : ils n'ont rien en commun » (C6) : « Rien en commun, c'est **incompatibles**. Savoir « bleue » te dit pourtant tout sur « rouge ». »
- « Non : l'un interdit l'autre » (`vrai`) : « Oui : p(R/B) = 0 alors que p(R) = 6/10. L'information change tout. »
- « Cela dépend du nombre de boules » : « Dès qu'il y a des rouges et des bleues, p(R/B) = 0 et p(R) ne l'est pas. »
- Après, deux lignes : « **incompatibles** : p(A ∩ B) = 0 » ; « **indépendants** : p(A ∩ B) = p(A) × p(B) ».

**20. `remise`, Q**
- Scène : `arbre` : l'urne de trois rouges et deux blanches ; aucun nombre au second étage.
- Texte : « On tire une boule, on la **remet**, on en tire une autre. » « Trois rouges, deux blanches. » « Quelle est la probabilité d'avoir deux rouges ? »
- ✓ « 9/25 » : « Oui : l'urne est la même au second tirage. 3/5 × 3/5 : les deux tirages sont indépendants. »
- ✗ « 3/10 » : « C'était sans remise : 3/5 × 2/4. » Indice : « Que contient l'urne au second tirage ? »
- ✗ « 9/20 » : « Trois rouges, oui. Mais la boule est remise : il y a de nouveau cinq boules. » Indice : « Que contient l'urne au second tirage ? »
- Après : « Avec remise, les tirages sont indépendants. La leçon suivante part de là. »

### Partie 5. Au bac : à toi

**21. `bac-geste`, Q** · tag « Sciences expérimentales, 2018 rattrapage »
- Scène : `jeu` : les douze boules ; l'énoncé, mot pour mot : « Une urne contient 12 boules indiscernables au toucher : 3 boules de couleur rouge portant chacune le nombre 1 , et 3 boules de couleur rouge portant chacune le nombre 2 , et 6 boules de couleur verte portant chacune le nombre 2 ». Les événements A et B, et « p(A) = 13/22, p(B) = 6/11 ».
- Texte : « On tire deux boules simultanément. A : même nombre. B : couleurs différentes. » « Question 2 a) : « Montrer que p(A∩B) = 3/11 » » « Quel est le premier geste ? »
- ✓ « Traduire « A∩B » en français » : « Oui : deux couleurs différentes **et** le même nombre. Ensuite seulement, on compte. »
- ✗ « Multiplier p(A) par p(B) » (C5) : « Ce serait vrai s'ils étaient indépendants. C'est justement la question d'après. » Indice : « Sait-on déjà qu'ils sont indépendants ? »
- ✗ « Regarder si A et B sont indépendants » : « Pour le savoir, il faut déjà p(A∩B). » Indice : « De quoi a-t-on besoin pour tester l'indépendance ? »

**22. `bac-inter`, Q** · question 2 a) (0,5)
- Scène : les douze boules ; aucune entourée.
- Texte : « Couleurs différentes **et** même nombre. » « Il y a 66 tirages en tout. » « Quelles paires de boules conviennent ? »
- ✓ « Une rouge portant 2, et une verte » : « Oui : 3 × 6 = 18 paires, et 18/66 = 3/11. »
- ✗ « Une rouge au choix, et une verte » : « C'est B. Une rouge portant 1 avec une verte n'a pas le même nombre. » Indice : « Quel nombre portent les vertes ? »
- ✗ « Deux boules au choix portant 2 » : « Deux vertes portent 2, mais ont la même couleur. » Indice : « Vérifie les deux conditions. »

**23. `bac-copie`, D, exemple commenté, l'élève choisit la fin** · question 2 b) (0,5)
- Scène : la copie s'écrit ; à droite, la raison ; la dernière ligne est vide.
- Texte : « « Les événements A et B sont – ils indépendants ? Justifier la réponse. » » « Deux lignes sont écrites. » « Laquelle termine la copie ? »
- Lignes : « p(A) × p(B) = 13/22 × 6/11 = 39/121 » ; « p(A∩B) = 3/11 = 33/121 » (même dénominateur : la comparaison se voit) ; **la ligne à choisir**.
- ✓ « 39/121 ≠ 33/121 : A et B ne sont pas indépendants » : « Oui : la comparaison, puis la phrase. »
- ✗ « 39/121 ≠ 33/121 : A et B sont incompatibles » (C6) : « Incompatibles, ce serait p(A∩B) = 0. » Indice : « Que compare-t-on à un produit ? »
- ✗ « 33/121 ≠ 0 : A et B ne sont pas indépendants » (C6) : « Cela dit seulement qu'ils ne sont pas incompatibles. » Indice : « Que compare-t-on à un produit ? »

**24. `bac-sachant`, Q** · question 3 (0,5)
- Scène : p(A) = 13/22, p(B) = 6/11, p(A∩B) = 3/11.
- Texte : « « Sachant que l'événement B est réalisé, calculer la probabilité d'obtenir deux boules portant le même nombre . » » « Quelle ligne écris-tu ? »
- ✓ « p(A/B) = (3/11) / (6/11) » : « Oui : B est ce que l'on sait, il va en bas. On trouve 1/2. »
- ✗ « p(A/B) = (3/11) / (13/22) » (C3) : « Tu as divisé par p(A). C'est B que l'on sait. » Indice : « Quel événement suit « Sachant que » ? »
- ✗ « p(A/B) = (13/22) / (6/11) » (C8) : « La barre ne dit pas de diviser p(A) par p(B). On trouverait plus que 1. » Indice : « Parmi les tirages de B, lesquels comptes-tu en haut ? »
- Après : contrôle en comptant : « B a 36 paires, dont 18 au même nombre : 18/36. »

**25. `seul-branche`, Q** · tag « Sciences expérimentales, 2023 normale » · étape de préparation, le sujet ne la pose pas
- Scène : l'énoncé de l'exercice 3, mot pour mot ; l'arbre : premier étage écrit (a = 0 : 2/6 ; a = 1 : 3/6 ; a = 2 : 1/6), second étage vide.
- Texte : « U₁ : 0 ; 0 ; 1 ; 1 ; 1 ; 2. U₂ : 1 ; 1 ; 1 ; 2 ; 2. » « La boule tirée de U₁ passe dans U₂, puis on tire dans U₂. » « La première porte le 1. Quelle est la probabilité que la seconde porte le 2 ? »
- ✓ « 2/6 » : « Oui : U₂ a maintenant six boules, dont deux portent le 2. »
- ✗ « 2/5 » (C1) : « U₂ a reçu une boule. » Indice : « Combien de boules dans U₂ maintenant ? »
- ✗ « 3/6 » : « La boule ajoutée porte le 1, pas le 2. » Indice : « Écris le nouveau contenu de U₂. »

**26. `seul-b`, Q** · question 1 b) (0,5)
- Scène : l'arbre, premier étage écrit ; au second, seule la branche « 1 puis 2 » est écrite.
- Texte : « a : le nombre de la première boule ; b : celui de la seconde. » « B : « le produit ab est égal à 2 » » « « Montrer que p(B) = 1/4 » : quelle ligne est juste ? »
- ✓ « 3/6 × 2/6 + 1/6 × 3/6 » : « Oui : 1 puis 2, ou 2 puis 1. 6/36 + 3/36 = 1/4. »
- ✗ « 3/6 × 2/6 + 1/6 × 4/6 » : « Pour le second chemin, la boule passée porte le 2. U₂ garde trois boules portant 1. » Indice : « Écris le contenu de U₂ après avoir reçu un 2. »
- ✗ « 3/6 × 2/5 + 1/6 × 3/5 » (C1) : « U₂ a reçu une boule : elle en contient six. » Indice : « Combien de boules dans U₂ au second tirage ? »

**27. `seul-sachant`, Q** · question 2 (0,75)
- Scène : l'arbre complet pour B ; p(B) = 1/4.
- Texte : « « Calculer p(A/B) » » « A : la boule tirée de U₁ porte le 1. » « Que trouves-tu ? »
- ✓ « 2/3 » : « Oui : (6/36) / (9/36). Des deux chemins qui donnent 2, celui qui commence par 1 pèse le double. »
- ✗ « 1/3 » (C3) : « C'est p(B/A), la branche. On te demande l'inverse. » Indice : « Que sais-tu : la première boule, ou le produit ? »
- ✗ « 1/6 » (C2) : « C'est p(A∩B), le bout d'un seul chemin. Il reste à diviser par p(B). » Indice : « Rapporte ce chemin à tous ceux qui donnent 2. »

**28. `seul-inter`, Q** · tag « Sciences expérimentales, 2022 rattrapage » · question 1 b) (0,75), premier pas
- Scène : l'énoncé, mot pour mot : « Une urne contient trois boules blanches, quatre boules rouges et cinq boules vertes, indiscernables au toucher. On tire au hasard et simultanément trois boules de l'urne. » 220 tirages.
- Texte : « Sans arbre cette fois. » « A : « Obtenir exactement deux boules rouges ». B : « Obtenir exactement une boule verte ». » « Quels tirages réalisent A et B à la fois ? »
- Question, corrigée : « Combien de tirages réalisent A et B à la fois ? »
- ✓ « 30 » : « Oui : deux rouges et une verte, $C_4^2 \times 5$ = 6 × 5. »
- ✗ « 11 » : « Tu as ajouté 6 et 5. Deux rouges, puis une verte : on multiplie. » Indice : « Avec deux rouges choisies, combien de vertes possibles ? »
- ✗ « 60 » : « 4 × 3 × 5 compte chaque paire de rouges deux fois. » Indice : « Le tirage est simultané : l'ordre des deux rouges compte-t-il ? »

**29. `seul-court`, Q** · question 1 b), deuxième pas
- Scène : l'urne ; « A∩B : 30 tirages » ; p(A) = 12/55, p(B) = 21/44.
- Texte : « « Calculer p(A/B) » » « Que trouves-tu ? »
- ✓ « 2/7 » : « Oui : B a 5 × 21 = 105 tirages. 30/105 = 2/7. »
- ✗ « 5/8 » (C3) : « Tu as divisé par p(A). C'est p(B/A). » Indice : « Quel événement est écrit après la barre ? »
- ✗ « 3/22 » (C2) : « C'est p(A∩B) : 30 tirages sur 220. » Indice : « Combien de tirages réalisent B ? »

**30. `seul-indep`, Q** · question 1 b), fin
- Scène : p(A/B) = 2/7 ; p(A) = 12/55 ; p(B) = 21/44.
- Texte : « « Les événements A et B sont-ils indépendants ? » » « Quelle phrase écris-tu ? »
- ✓ « Non, car p(A/B) n'est pas égal à p(A) » : « Oui : 2/7 et 12/55 sont différents. Savoir B change la probabilité de A. »
- ✗ « Non, car p(A/B) n'est pas égal à p(B) » : « C'est la probabilité de A, avant et après l'information, que l'on compare. » Indice : « Avant de savoir B, que valait la probabilité de A ? »
- ✗ « Oui, car p(A/B) n'est pas égal à 0 » (C6) : « Cela dit qu'ils ne sont pas incompatibles. » Indice : « Avant de savoir B, que valait la probabilité de A ? »

**31. `copie`, Q** · tag « Sciences expérimentales, 2025 normale » · question 1 c) (0,5)
- Scène : `table` : une copie **inventée**, dite telle : « p(A) × p(B) = 2/5 × 7/15 ≈ 0,19 ; p(A∩B) = 1/5 = 0,2 ; 0,19 ≈ 0,2, donc A et B sont indépendants. »
- Texte : « Cette copie répond à la question d'indépendance de 2025. » « Les trois probabilités sont justes. » « Que penses-tu de la conclusion ? »
- ✓ « Fausse : les deux nombres ne sont pas égaux » : « Oui : 14/75 et 15/75. On compare des fractions, jamais des arrondis. »
- ✗ « Juste : l'écart est trop petit pour compter » : « Un écart, même petit, montre qu'ils ne sont pas indépendants. » Indice : « 0,19 est-il la valeur exacte du produit ? »
- ✗ « Fausse : p(A∩B) n'est pas égal à 0 » (C6) : « Cela dit qu'ils ne sont pas incompatibles. L'indépendance se lit sur le produit. » Indice : « 0,19 est-il la valeur exacte du produit ? »

### Partie 6. Bilan

**32. `fin`**
- Retour au test : « 100 personnes, 10 tests positifs, 1 malade. »
- Quatre lignes : « Sachant B : on ne garde que B. » · « Le long d'un chemin, on multiplie. Entre chemins, on ajoute. » · « À rebours : ce chemin, divisé par tous ceux qui restent. » · « Indépendants : l'information ne change rien. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Une information ne change pas l'univers | `sachant` | `sens`, `deux-temps`, `rebours`, `rappel`, `seul-branche` | G1, G3 |
| C2 | p(A/B) et p(A ∩ B) confondues | `sachant` | `multiplier`, `bac-sachant`, `seul-sachant`, `seul-court` | G1, G2 |
| C3 | p(A/B) = p(B/A) | `sens` | `retour`, `rebours`, `rappel`, les trois calculs du bac | G1, G4 |
| C4 | Dans l'arbre, ajouter le long d'un chemin, ou ajouter des branches | `multiplier` | `arbre`, `bouts`, `totales`, `seul-b` | G3 |
| C5 | p(A ∩ B) = p(A) × p(B), toujours | `produit` | `savoir`, `bac-geste` | G5 |
| C6 | Indépendants = incompatibles | `incompatibles` | `produit`, `bac-copie`, `seul-indep`, `copie` | G5 |
| C7 | « 30 % des internes » lu comme 30 % de tous | `lire` | | G2 |
| C8 | La barre de p(A/B) lue comme la division p(A) par p(B) [DÉDUIT, absente de la bible] | `formule` | | G2 |
| C9 | Les cas qui restent ont toujours la même chance | `portes` | | |

## 6. Au bac

- **Commenté** : 2018 R, exercice 3, questions 2 et 3 (1,5 point) ; p(A) et p(B) sont données, c'est la leçon 1.
- **Mené par l'élève** : 2023 N, exercice 3, questions 1 b) et 2 (1,25 point), avec l'arbre que le sujet suggère (« On peut utiliser l'arbre des possibilités »). 1 a) est donnée par l'arbre. La question 3 est dans la leçon 3 (`seul-produit`).
- **Seul** : 2022 R, exercice 4, question 1 b) (0,75), sans arbre, en trois pas : c'est le seul sujet lu qui enchaîne « sachant » et indépendance. Puis une copie fautive, inventée, sur 2025 N, 1 c).
- **De réserve** : 2024 N, questions 3 et 4 (0,5 + 0,5), vérifiée : p(A∩B) = 1/21, produit 5/63, pas indépendants. Forme de G6 ; elle remplace 2018 R ou 2025 N si leur relecture tarde.
- En SExp, ces questions pèsent 6,5 points sur 45, dans 6 sessions sur 16. En SM, 4 points sur 19 : 2016 R, questions 2 à 4 (2,5) et 2013 R, II (1,5). Un élève de SM retrouve la forme de ces exercices dans G6 (`filieres: ['SM']`). L'indépendance n'est tombée dans aucun sujet SM lu.
- La phrase « sachant que … est réalisé » est dans les cinq exercices transcrits ; $p(A/B)$ dans deux, en SExp. Passer de la phrase à la notation est donc un geste à travailler (`bac-sachant`, G2). $p_B(A)$ : vue dans aucun sujet lu **[À VÉRIFIER]**, dans la fiche `sachant` seulement.

## 7. Exercices générés (`exercices/conditionnelles.js`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `sachant-compter` | 1 | sexp 2.5.3, sm 2.3.3 | Un tableau à double entrée de 20 à 60 élèves : p(A/B), p(B/A), p(A ∩ B) | les deux autres (C2, C3) ; p(A) (C1) |
| G2 `traduire` | 1 | sexp 2.5.3, sm 2.3.3 | Une phrase, avec un pourcentage ou « sachant que l'événement E est réalisé » : quelle notation ? puis p(A ∩ B) | C2, C3, C7, C8 |
| G3 `arbre-deux-tirages` | 2 | sexp 2.5.3, sm 2.3.3 | Urne à deux couleurs, sans remise ou boule ajoutée : une branche, un chemin entier, p(seconde rouge) | urne inchangée (C1) ; somme sur un chemin, un seul chemin (C4) |
| G4 `rebours` | 2 | sexp 2.5.3, sm 2.3.3 | Deux urnes et un dé, ou un test et une population (effectifs entiers) : p(cause sachant effet) | la branche (C3) ; le chemin seul (C2) ; la probabilité de départ (C1) |
| G5 `independance` | 2 | sexp 2.5.4, sm 2.3.4 | Trois probabilités en fractions : indépendants ? une fois sur trois, oui ; une fois, l'écart est petit | incompatibles (C6) ; arrondi ; produit supposé (C5) |
| G6 `type-bac` | 3 | toutes | Forme de 2018 R, 2022 R et 2024 N : intersection, indépendance, sachant. Pour SM : forme de 2016 R et 2013 R (l'urne change selon la première boule) | C1, C3, C4 |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre (SExp 50/35/15 ; SM 40/40/20).
Rejets : p(A/B) = p(B/A), ou p(A/B) = p(A) (le piège disparaît), sauf dans G5 ; une branche à 0 ou à 1 ; un dénominateur final au-dessus de 500 ; dans G3, l'élève ne doit jamais avoir à choisir entre 2/4 et 1/2 comme deux options.
À savoir pour G4 : avec deux tirages sans remise dans la même urne, p(R₁/R₂) = p(R₂/R₁) toujours. Ce cas ne peut donc pas servir à opposer les deux sens.

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** : 4/10, 4/6, 4/5 ; 1/10 ; 2/4, 3/10, 1/10, 6/10 ; 5/12, 3/5 ; 1/3 et 2/3 (portes) ; 9/25 ; 2018 R : 66 tirages, 18, 36, 3/11, 39/121, 1/2 ; 2023 N : 1/6 + 1/12 = 1/4, 2/3 ; 2024 N : 1/21 contre 5/63 ; 2022 R : 3/22, 2/7, 5/8 ; 2025 N : 14/75, 1/5.

**Histoire : une place.** Monty Hall, 1990 : la chronique de Marilyn vos Savant, et les lettres reçues, dont près de mille signées par des docteurs [V dans la bible, B3 ; source à recopier avec la leçon]. L'énoncé doit dire que l'animateur **sait** et ouvre **toujours** une chèvre : sans ces deux mots, la réponse change.

**Points ouverts.**
- Le test médical : nombres inventés, dits tels à l'écran. Ne nommer aucune maladie.
- « Un test positif se vérifie par un second test » : usage médical courant, non sourcé **[À VÉRIFIER]** : **coupé**, aucune source ouverte.
- « 0,5 point » (`produit`) : 2018 R, 2024 N et 2025 N, marge des sujets SExp ; masqué en SM.
- « Des milliers de lecteurs » (`portes`) : article « Monty Hall problem » de Wikipédia, relu le 24 décembre 2026 : « approximately 10,000 readers, including nearly 1,000 with PhDs, wrote to the magazine, most of them calling Savant wrong » [S].
- $p_B(A)$ : jamais vue dans un sujet lu. La fiche la donne comme une écriture possible, sans rien dire de sa fréquence au bac.
- 2018 R, 2022 R et 2025 N : comparés aux scans le 24 décembre 2026, conformes à deux points finaux près (corrigés dans le sas).

**Décidé par défaut.** On écrit p(A/B) comme les sujets. L'arbre n'arrive qu'après l'univers réduit : l'élève doit savoir ce que porte une branche avant de la remplir.

**Fiches** : `sachant`, `arbre-pondere`, `probabilites-totales`, `independants`, `incompatibles`, `bayes` (« pour aller plus loin »), `faux-positif`.

## 9. Critiques traitées (24 décembre 2026)

Deux critiques indépendantes, pédagogie et fidélité au bac ; chaque constat vérifié avant d'être suivi.
- **Suivi, bloquants** : `rappel` donnait 2/5 = 8/20, donc C1 tombait juste (nouveaux nombres : 3/5 contre 8/20, et un rejet dans les gabarits) ; les titres des parties 2 et 4 donnaient l'idée ; la relecture du sas est inscrite.
- **Suivi** : N pour « porte le 1 », U et V pour les urnes ; `produit` coupé en deux, avec enfin un cas indépendant (`regle`) ; C5 affrontée là où l'élève suppose le produit ; C8 ajoutée ; 2022 R en trois pas, l'indépendance rendue à l'élève ; `bac-copie` avec une ligne à choisir ; « feuille » remplacée par « bout du chemin » ; `portes` marquée « pour aller plus loin » ; points de SM corrigés.
- **Non suivi** : retirer `portes`. Elle affronte C9, que la leçon risque de créer, et l'élève peut la passer.

## 10. Corrections avant l'écriture (24 décembre 2026)

- **La bonne option se reconnaissait à sa forme** : `retour` (« 1 » parmi des fractions), `multiplier`, `bouts` et `remise` (des leurres au-dessus de 1, écartés sans rien savoir), `regle` (« × 1 »), `formule` (seule ligne faite des deux nombres donnés), `seul-b` (un seul terme contre deux), `bac-copie` et `bac-sachant` (une forme à part). Leurres de même forme, nés d'une erreur qu'un élève fait.
- **La réponse donnée d'avance** : `seul-inter` demandait « quels tirages » et disait déjà « deux rouges » dans l'énoncé ; il demande maintenant un compte. `test` promettait un nombre d'étapes.
- **Une étiquette ambiguë** : « R1 » voulait dire « rouge portant 1 » ici, « première rouge » dans la leçon 1. Les rangées sont nommées, comme l'urne de la leçon 1.
- **Coupé** : le second test médical, sans source.
- **Calculs refaits** : tous justes, et tenus deux fois par le code (formule et énumération).

## 11. Corrections après l'écriture (24 décembre 2026)

- **`portes`** : la porte ouverte n'a plus de numéro. « Ici, la 3 » demandait une hypothèse de plus (que fait l'animateur quand il a le choix ?), et la méthode de la leçon, appliquée aux trois cas dessinés, menait à 1/2. Les trois cas sont ceux du départ ; la porte ouverte y est marquée.
- **`retour`** : « le tien aussi » pouvait se lire « tu n'es pas la malade ». L'élève est redit pris au hasard parmi les cent.
- **`regle`** : la scène montre la règle avec son signe × ; les leurres « + » et « ÷ » tombaient sans rien savoir. Ils portent maintenant sur la valeur de p(N/R).
- **`seul-b`** : un leurre contredisait la branche écrite juste avant ; l'erreur est passée dans le second chemin.
- **`rien-change`, `portes`, `multiplier`** : l'égalité 4/12 = 2/6, la raison des trois cas et le nom « règle du chemin » sont écrits dans la suite commune, donc lus aussi après une erreur.
- **`produit`** : la bonne option était la seule « pas indépendants » ; un leurre porte la même conclusion avec une mauvaise raison.
- **Exercices** : G6 est coupé en deux, `type-bac` (couleur et nombre, un tirage sur trois indépendant) et `type-bac-sm` (l'urne change selon la première boule, SM seulement). Dans `traduire`, les questions b et c sont posées en mots : en notation, elles donnaient a par élimination.
- **Laissé** : la question avant l'énoncé du sujet, et le bas des fractions rogné dans les corrections d'exercices (`.exos-f`). Les deux viennent du code commun à toutes les leçons.
