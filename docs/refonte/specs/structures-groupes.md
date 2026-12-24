# Structures algébriques 1 : lois et groupes (`structures-groupes`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 1 sur 2 des structures ; la suite est
> [`structures-corps.md`](structures-corps.md). Forme : celle de [`probabilites-sm.md`](probabilites-sm.md).
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Calculs faits à la main, à refaire par `structures-groupes-outils.js` (§8).

**35 étapes**, « Vérifie » en 17ᵉ (49 %). Huit gabarits.

## 0. Pourquoi deux leçons pour le chapitre, espaces vectoriels compris

| Leçon | Ce qui tient ensemble | Au bac |
|---|---|---|
| 1. `structures-groupes` | **Une seule loi** : interne, propriétés, neutre, symétrique, groupe, sous-groupe, homomorphisme, transport | 2024 rattrapage, exercice 4 ; 2020 normale, exercice 2, en entier |
| 2. `structures-corps` | **Une loi de plus** : × (anneau, corps) ou la multiplication par un réel (espace vectoriel) | 2023 normale, exercice 5, partie I ; 2025 normale, exercice 4, en entier |

- **La coupe suit les sujets.** 2019, 2020, 2024 (les deux sessions) ne posent que des groupes. 2017, 2022, 2023 et 2025 ajoutent la seconde loi.
- **Pas de troisième leçon pour les espaces vectoriels.** Dans les neuf sujets de structures sûrs que nous avons lus (sept de session normale, deux de rattrapage), ils pèsent en tout 0,25 point (2023 normale) ; un sujet retypé (2018) leur donne 0,75. Le cadre leur donne pourtant trois capacités : elles sont toutes enseignées, en sept étapes.
- **Leur place est dans la leçon 2, après l'anneau.** Dans les sujets, l'ensemble est presque toujours fait des matrices aI + bK : un plan. Dire « (I, K) est une base » réduit alors toute la multiplication à une question : que vaut K² ? L'espace vectoriel sert au lieu d'attendre.
- Une seule leçon ferait plus de 60 étapes.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 5) | Étapes | Gabarits |
|---|---|---|
| `sm 2.4.1` « Reconnaitre une loi de composition interne et ses propriétés. » | `composer` à `symetrique`, `bac-geste` à `bac-assoc` | G1, G2, G3 |
| `sm 2.4.2` « Reconnaitre les structures algébriques figurant au programme (groupe, anneau, corps et espace vectoriel). » (en partie : groupe) | `groupe`, `bac-pas-groupe`, `bac-symetrique`, `bac-contre-exemple`, `seul-groupe` | G4 |
| `sm 2.4.3` « Maitriser les techniques des opérations dans les ensembles usuels et dans les diverses structures algébriques figurant au programme. » (en partie) | `savoir`, `simplifier`, `chaussettes`, `bac-assoc`, `seul-stable` | G3, G8 |
| `sm 2.4.4` « Utiliser les structures algébriques des ensembles usuels dans l'étude des structures d'autres ensembles. » | `heritage`, `bac-transport`, `seul-groupe`, `seul-neutre` | G5, G7 |
| `sm 2.4.5` « Transférer la structure algébrique d'un ensemble muni d'une loi de composition interne vers un autre ensemble muni d'une loi de composition interne en utilisant les concepts d'homomorphisme et d'isomorphisme. » | `deux-tables` à `isomorphisme`, `bac-transport`, `seul-phi`, `seul-neutre` | G6, G7, G8 |
| `sm 2.4.6` « Utiliser la propriété caractéristique d'un sous-espace vectoriel et celle d'un sous-groupe. » (en partie : sous-groupe) | `sous-groupe`, `critere`, `bac-transport` | G5 |

### 1.2 Hors de cette leçon
- Dans la leçon 2 : anneau, corps, transport de deux lois, espace vectoriel.
- Hors du texte du cadre, laissé dehors : le noyau d'un homomorphisme, l'ordre d'un élément, les groupes cycliques, le théorème de Lagrange. La leçon actuelle enseigne le noyau ; ici, une fiche « pour aller plus loin ».

## 2. La chaîne des idées

1. **Composer.** Deux gestes à la suite font un geste : une loi. Son résultat doit rester dans l'ensemble.
2. **Pour tous, ou un seul.** Une propriété se prouve avec des lettres ; un seul couple suffit à la réfuter.
3. **Ne rien faire, défaire.** Le neutre, le symétrique.
4. **Le groupe.** Quatre exigences. Ce qu'on y gagne : le droit de simplifier.
5. **Un groupe dans un groupe.** Presque tout s'hérite ; il reste une ligne à vérifier.
6. **La même table, déguisée.** Une application qui respecte les lois transporte la structure.
7. **La copie.** 2024 rattrapage commenté ; 2020 normale, menée par l'élève.

**L'énigme** : on tourne un matelas à chaque saison pour l'user partout. Un même geste, répété, passe-t-il par les quatre positions ? Le retour (`deux-tables`) : quatre gestes, et une horloge à quatre heures ; deux tables qu'aucun changement de noms ne superpose.

**L'exemple qui revient** : x * y = xy − 3x − 3y + 12 sur ℝ∖{3}. Interne (`stable`), neutre 4, symétrique de 5 : 7/2 (`symetrique`) ; puis φ(x) = x + 3 explique tout, et redonne 7/2 (`image-symetrique`).

## 3. La figure-clé : deux tables qui se colorient ensemble

| Scène | Copiée de | Sert à |
|---|---|---|
| `savoir` | `complexes-4-scenes-a.js` | `savoir` |
| `matelas` | `plan` (`complexes-4-scenes-b.js`) : quatre points, segments, étiquettes ; axes cachés | `matelas`, `composer` |
| `tables` | `grille` (`denombrement-scenes-a.js`) : en-têtes, cases, clic, mise en valeur ; une ou deux grilles, comme `trois` | `remplir`, `sous-groupe`, `deux-tables`, `bonne-table` |
| `lignes` | `table` (`suites-scenes-b.js`) | `interne`, `moyenne` à `groupe`, `chaussettes`, `rappel`, `transport`, `isomorphisme` |
| `copie` | `bac` (`transformations-non-totales-scenes-d.js`) | `stable`, `simplifier`, `critere`, `homomorphisme`, parties 6 et 7 |
| `end` | `complexes-4-scenes-c.js` | `fin` |

**La figure-clé, un changement par étape** : 1) le matelas, « dessus » au centre, « tête » à gauche ; 2) un geste, l'étiquette change ; 3) deux gestes à la suite ; 4) la table 4 × 4 des gestes, vide sauf la ligne et la colonne de « rien » ; 5) la table remplie ; 6) à côté, la table de l'horloge à quatre heures ; 7) une case se colorie des deux côtés, et les couleurs ne tombent pas au même endroit ; 8) la première table est remplacée par celle de {1, i, −1, −i} ; 9) l'élève associe les noms ; 10) les cases se colorient deux par deux, au même endroit.
**Jeux ajoutés** : `matelas` : le rectangle et deux étiquettes (pas de rotation en volume, un fondu entre deux positions) ; `tables` : `n` = 4, `noms`, `op`, `couple` (0 à 1, la mise en valeur liée). Aucun type nouveau.
**Repli** : si deux grilles liées ne tiennent pas à 390 px, on les montre l'une au-dessus de l'autre, et on ne colorie qu'une ligne à la fois.
**Garde (M9)** : `matelas` n'offre les gestes qu'après le pari ; `remplir` a ses trois cases vides ; `deux-tables` ne colorie rien ; `bonne-table` n'écrit pas φ(2).
**Mouvement réduit** : l'état final, positions côte à côte.

## 4. Les 35 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation, l'élève choisit une ligne ; M = manipulation. ✓ la bonne ; C1 à C9 : §5. « Scène » dit ce qui est visible **avant** la réponse. x′ est le symétrique de x.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `savoir` : le produit $\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \times \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$.
- Texte : « Une ligne de la première, une colonne de la seconde. » « Quel nombre est en haut à droite du produit ? »
- ✓ « 5 » : « Oui : 1 × 3 + 2 × 1. »
- ✗ « 6 » : « Tu as multiplié les deux cases du même endroit. » Indice : « Première ligne contre seconde colonne. »
- ✗ « 3 » : « Il manque le terme 2 × 1. » Indice : « Première ligne contre seconde colonne. »

### Partie 1. Le matelas

**2. `matelas`, P**, geste de l'élève après la réponse
- Scène : `matelas` : « dessus » au centre, « tête » à gauche.
- Texte : « Un matelas a deux faces et deux bouts : quatre positions. » « Trois gestes : le tourner à plat, le basculer sur le côté, le basculer de la tête aux pieds. » « Tu répètes toujours le même geste. Combien de positions vois-tu, au plus ? »
- « 2 » (`vrai`) : « Oui : fait deux fois, chaque geste ramène au départ. »
- « 3 » : « Essaie chaque geste deux fois de suite. »
- « 4 » : « Ce serait commode. Essaie chaque geste deux fois de suite. »
- Après : trois boutons ; l'élève répète un geste. « Pour voir les quatre positions, il faut alterner deux gestes. »

**3. `composer`, Q**
- Scène : `matelas` au départ.
- Texte : « Bascule-le sur le côté. Puis tourne-le à plat. » « Quel geste seul mène au même endroit ? »
- ✓ « Basculer de la tête aux pieds » : « Oui : la face a changé, et la tête aussi. »
- ✗ « Basculer sur le côté » : « La tête a aussi changé de bout. » Indice : « Suis la face, puis la tête. »
- ✗ « Ne rien faire » : « La face du dessous est passée dessus. » Indice : « Suis la face, puis la tête. »
- Après : « Composer deux gestes donne un geste. » On les note N (rien), P (à plat), C (côté), T (tête aux pieds).

**4. `remplir`, M (`ctl: cases`)**
- Scène : `tables` : la table des quatre gestes ; la ligne et la colonne de N sont écrites ; C puis P = T est écrit ; trois cases à remplir : P puis P, P puis C, C puis T.
- Texte : « À toi de remplir trois cases. »
- Attendu : N ; T ; P. Retours : « Fais les deux gestes sur le matelas. » ; pour C puis T : « La face change deux fois, la tête une fois. »
- Après : la table entière. « Sur la diagonale, partout N : chaque geste se défait lui-même. »

### Partie 2. Une loi, ses propriétés

**5. `interne`, Q**
- Scène : `lignes`, vide.
- Texte : « Une loi est **interne** quand le résultat reste toujours dans l'ensemble. » « Pour lequel l'addition est-elle interne ? »
- ✓ « Les entiers pairs » : « Oui : 2a + 2b = 2(a + b). »
- ✗ « Les entiers impairs » (C1) : « 1 + 3 = 4 : on sort. » Indice : « Essaie deux nombres de l'ensemble. »
- ✗ « Les nombres premiers » (C1) : « 3 + 5 = 8 : on sort. » Indice : « Essaie deux nombres de l'ensemble. »

**6. `stable`, D**
- Scène : `copie` : « Sur ℝ∖{3} : x * y = xy − 3x − 3y + 12 » ; « Soient x ≠ 3 et y ≠ 3. » ; « x * y − 3 = xy − 3x − 3y + 9 ».
- Texte : « On veut montrer que x * y n'est jamais égal à 3. » « Quelle est la ligne suivante ? »
- ✓ « x * y − 3 = (x − 3)(y − 3) » : « Oui : deux facteurs non nuls, produit non nul. Donc x * y ≠ 3. »
- ✗ « x * y − 3 = (x + 3)(y + 3) » : « En développant, on aurait +3x. » Indice : « Développe chaque produit. »
- ✗ « x * y − 3 = (x − 3)(y + 3) » : « En développant, on aurait −9. » Indice : « Développe chaque produit. »
- Après : « La loi est interne. Garde cette forme : x * y = (x − 3)(y − 3) + 3. »

**7. `moyenne`, Q**
- Scène : `lignes` : « m(x, y) = (x + y)/2 ».
- Texte : « **Commutative** : on échange deux éléments. **Associative** : on déplace les parenthèses entre trois. » « La moyenne de deux réels est une loi. Laquelle est vraie ? » (un seul `fort` : « les parenthèses entre trois »)
- ✓ « Commutative, pas associative » : « Oui : (0 et 0) puis 4 donne 2 ; 0 puis (0 et 4) donne 1. »
- ✗ « Associative, pas commutative » (C2) : « (x + y)/2 = (y + x)/2 : on peut échanger. » Indice : « Essaie avec 0, 0 et 4. »
- ✗ « Commutative et associative » (C2) : « Échanger ne dit rien des parenthèses. » Indice : « Essaie avec 0, 0 et 4. »

**8. `quelconque`, Q**
- Scène : `lignes` : « (1 * 2) * 5 = 1 * (2 * 5) ».
- Texte : « Un élève doit montrer que * est associative. » « Il vérifie cette égalité, et elle est vraie. » « Que vaut sa preuve ? »
- ✓ « Elle ne dit rien des autres nombres » : « Oui : il faut trois lettres, x, y et z. »
- ✗ « Elle suffit, car l'égalité est vraie » (C3) : « Un exemple n'est pas « pour tous ». » Indice : « La définition dit : pour tous x, y, z. »
- ✗ « Elle suffit, avec un second exemple » (C3) : « Deux exemples ne sont pas « pour tous ». » Indice : « La définition dit : pour tous x, y, z. »
- Après : « Ici : (x * y) * z − 3 = (x − 3)(y − 3)(z − 3), et l'autre côté donne pareil. À l'inverse, **un seul contre-exemple suffit à réfuter**. »

**9. `neutre`, Q**
- Scène : `lignes` : « x * e = (x − 3)(e − 3) + 3 ».
- Texte : « Le neutre e ne change personne : x * e = x, pour tout x. » « Que vaut e ? »
- ✓ « 4 » : « Oui : e − 3 = 1, et (x − 3) × 1 + 3 = x. »
- ✗ « 1 » (C4) : « 1 est le neutre de ×. Ici, x * 1 = −2x + 9. » Indice : « Combien doit valoir e − 3 ? »
- ✗ « 3 » : « 3 n'est pas dans l'ensemble, et x * 3 = 3 pour tout x. » Indice : « Combien doit valoir e − 3 ? »

**10. `symetrique`, Q**
- Scène : `lignes` : « 5 * y = 2(y − 3) + 3 » ; « neutre : 4 ».
- Texte : « Le symétrique de 5 est le nombre y tel que 5 * y donne le neutre. » « Que vaut y ? »
- ✓ « 7/2 » : « Oui : 2(y − 3) + 3 = 4, donc y − 3 = 1/2. Et 7/2 ≠ 3 : il est dans l'ensemble. »
- ✗ « 1/5 » (C4) : « C'est le symétrique pour ×. » Indice : « Résous 5 * y = 4. »
- ✗ « 4 » (C5) : « 4 est le neutre. 5 * 4 = 5. » Indice : « Résous 5 * y = 4. »

### Partie 3. Le groupe

**11. `groupe`, Q**
- Scène : `lignes` : « interne · associative · un neutre · un symétrique pour chacun ».
- Texte : « Quatre exigences : c'est un **groupe**. S'il est aussi commutatif, on le dit. » « ℝ muni de × n'en est pas un. Pourquoi ? »
- ✓ « 0 n'a pas de symétrique » : « Oui : 0 × y = 0, jamais 1. D'où (ℝ*, ×). »
- ✗ « Il n'y a pas de neutre » (C5) : « 1 est neutre pour ×. » Indice : « Cherche un élément qu'on ne peut pas défaire. »
- ✗ « × n'est pas associative » : « Elle l'est : (xy)z = x(yz). » Indice : « Cherche un élément qu'on ne peut pas défaire. »

**12. `simplifier`, D**
- Scène : `copie` : « Dans un groupe : a * x = a * y » ; « on compose à gauche par a′ : a′ * (a * x) = a′ * (a * y) ».
- Texte : « On veut arriver à x = y. » « Quelle est la ligne suivante ? »
- ✓ « (a′ * a) * x = (a′ * a) * y » : « Oui, par associativité. Et a′ * a est le neutre : x = y. »
- ✗ « a * (a′ * x) = a * (a′ * y) » (C6) : « Tu as échangé a et a′ : le groupe n'est peut-être pas commutatif. » Indice : « Déplace les parenthèses, pas les éléments. »
- ✗ « (a′ * x) * a = (a′ * y) * a » (C6) : « L'ordre des éléments a changé. » Indice : « Déplace les parenthèses, pas les éléments. »
- Après : « **Dans un groupe, on peut simplifier.** Si on ne peut pas, ce n'est pas un groupe. »

**13. `chaussettes`, Q**
- Scène : `lignes`, vide.
- Texte : « Tu mets tes chaussettes, puis tes chaussures. » « Pour tout enlever, dans quel ordre ? » « Dans un groupe, quel est le symétrique de a * b ? »
- ✓ « b′ * a′ » : « Oui : (a * b) * (b′ * a′) = a * a′, le neutre. »
- ✗ « a′ * b′ » (C6) : « Cela ne marche que si a et b se laissent échanger. » Indice : « Qu'enlèves-tu en premier ? »
- ✗ « a * b′ » : « a n'est pas défait. » Indice : « Qu'enlèves-tu en premier ? »
- Après : « Sans commutativité, on vérifie le neutre et le symétrique **des deux côtés**. »

### Partie 4. Un groupe dans un groupe

**14. `sous-groupe`, Q**
- Scène : `lignes` : « H = {1, 2, 4, 8, 16, …} dans (ℝ*₊, ×) ».
- Texte : « Un **sous-groupe** est une partie qui est elle-même un groupe, pour la même loi. » « Qu'est-ce qui manque à H ? »
- ✓ « Des symétriques » : « Oui : 1/2 n'est pas dans H. »
- ✗ « Un neutre » : « 1 est dans H. » Indice : « Peut-on défaire × 2 en restant dans H ? »
- ✗ « La stabilité » (C1) : « 4 × 8 = 32 : on reste dans H. » Indice : « Peut-on défaire × 2 en restant dans H ? »

**15. `critere`, D**
- Scène : `copie` : « K = {2ⁿ / n ∈ ℤ} » ; « 1 = 2⁰ ∈ K, donc K n'est pas vide » ; « Soient x = 2ⁿ et y = 2ᵐ dans K. »
- Texte : « Le critère : **H non vide, et x * y′ ∈ H pour tous x, y de H.** Une ligne pour la stabilité et les symétriques. » « Quelle ligne termine ? »
- ✓ « x × y′ = 2ⁿ⁻ᵐ, et n − m ∈ ℤ » : « Oui : x × y′ est dans K. K est un sous-groupe. »
- ✗ « x × y = 2ⁿ⁺ᵐ, et n + m ∈ ℤ » : « C'est la stabilité seule. Les symétriques manquent. » Indice : « Le critère parle de y′. »
- ✗ « x × y′ = 2ⁿᐟᵐ, et n/m ∈ ℤ » : « On soustrait les exposants. Et n/m n'est pas toujours entier. » Indice : « y′ = 1/2ᵐ. »

**16. `heritage`, Q**
- Scène : `copie` : la fin de `critere`.
- Texte : « On n'a pas parlé d'associativité. » « Faut-il l'ajouter ? »
- ✓ « Non : elle est vraie dans tout ℝ*₊ » : « Oui : ce qui vaut pour tous vaut pour ceux de K. »
- ✗ « Oui : K est un autre ensemble » (C3) : « La loi est la même. » Indice : « K est contenu dans ℝ*₊. »
- ✗ « Oui : le critère ne la donne pas » : « C'est vrai, le critère ne la donne pas. Mais ℝ*₊ la donne déjà. » Indice : « K est contenu dans ℝ*₊. »
- Après : « L'héritage descend, il ne remonte pas : une propriété fausse dans le grand ensemble peut être vraie dans une partie. »

**17. `rappel`, Q, « Vérifie »**
- Scène : `lignes`, vide.
- Texte : « Pause. Sans regarder en arrière. » « Sur ℝ, x * y = x + y + 5. » « Quel est le neutre ? »
- ✓ « −5 » : « Oui : x − 5 + 5 = x. »
- ✗ « 0 » (C4) : « 0 est le neutre de +. Ici, x * 0 = x + 5. » Indice : « Résous x * e = x. »
- ✗ « 5 » : « x * 5 = x + 10. » Indice : « Résous x * e = x. »

### Partie 5. La même table, déguisée

**18. `deux-tables`, P** · retour à l'énigme
- Scène : `tables` : à gauche, les gestes du matelas ; à droite, l'horloge à quatre heures, 0, 1, 2, 3 avec l'addition modulo 4.
- Texte : « Deux groupes de quatre éléments. » « Peut-on renommer les gestes 0, 1, 2, 3 pour obtenir exactement la table de droite ? »
- « Oui, d'une seule façon » : « Le neutre N devient 0. Mais ensuite, qui devient 1 ? Regarde la diagonale. »
- « Oui, de plusieurs façons » (C7) : « Quatre éléments de chaque côté ne suffisent pas. Regarde la diagonale. »
- « Non, d'aucune façon » (`vrai`) : « Oui : chaque geste fait deux fois donne N, mais 1 + 1 = 2. »
- Après : « C'est la raison du matelas : aucun geste n'avance comme l'heure. »

**19. `bonne-table`, Q**, geste de l'élève après la réponse
- Scène : `tables` : à gauche, l'horloge à quatre heures ; à droite, {1, i, −1, −i} avec ×. « φ(0) = 1, φ(1) = i ».
- Texte : « Cette fois, on peut renommer. » « Il faut que φ(1 + 1) = φ(1) × φ(1). » « Que vaut φ(2) ? »
- ✓ « −1 » : « Oui : i × i. À gauche on ajoute, à droite on multiplie. »
- ✗ « 2i » (C8) : « Tu as ajouté des deux côtés. À droite, la loi est ×. » Indice : « Calcule φ(1) × φ(1). »
- ✗ « −i » : « C'est φ(3) : i × i × i. » Indice : « Calcule φ(1) × φ(1). »
- Après : l'élève touche une case à gauche ; sa jumelle se colorie à droite.

**20. `homomorphisme`, D**
- Scène : `copie` : « φ(x) = x + 3, de (ℝ*, ×) vers (ℝ∖{3}, *) » ; « φ(xy) = xy + 3 ».
- Texte : « Un **homomorphisme** respecte les deux lois : φ(x × y) = φ(x) * φ(y). » « On calcule l'autre côté. Quelle ligne écris-tu ? »
- ✓ « φ(x) * φ(y) = (x + 3 − 3)(y + 3 − 3) + 3 » : « Oui : on applique la loi *. On trouve xy + 3. »
- ✗ « φ(x) * φ(y) = (x + 3)(y + 3) » (C8) : « C'est ×. À l'arrivée, la loi est *. » Indice : « Reprends la forme de * : (a − 3)(b − 3) + 3. »
- ✗ « φ(x) * φ(y) = (x + 3) + (y + 3) − 3 » (C8) : « La loi * multiplie, elle n'ajoute pas. » Indice : « Reprends la forme de * : (a − 3)(b − 3) + 3. »

**21. `image-symetrique`, Q**
- Scène : `lignes` : « φ(1) = 4 » ; « φ(2) = 5 ».
- Texte : « φ envoie 1, neutre de ×, sur 4, neutre de *. » « Dans ℝ*, le symétrique de 2 est 1/2. » « Où est le symétrique de φ(2) ? »
- ✓ « En φ(1/2) = 7/2 » : « Oui : le 7/2 que tu avais trouvé en résolvant une équation. »
- ✗ « En 1/φ(2) = 1/5 » (C9) : « C'est l'inverse pour ×. À l'arrivée, la loi est *. » Indice : « Applique φ au symétrique. »
- ✗ « En 1/2, comme au départ » (C9) : « 1/2 vit au départ. Il faut son image. » Indice : « Applique φ au symétrique. »

**22. `transport`, Q**
- Scène : `lignes` : « φ : homomorphisme du groupe (A, *) vers (B, ⊤) ».
- Texte : « On sait que A est un groupe. » « On ne sait rien sur B, sauf que ⊤ est interne. » « Que peux-tu affirmer ? »
- ✓ « φ(A) est un groupe pour ⊤ » : « Oui : le neutre, les symétriques, l'associativité et la commutativité passent par φ. »
- ✗ « B est un groupe pour ⊤ » (C7) : « φ ne dit rien des éléments qu'elle n'atteint pas. » Indice : « Quels éléments de B sont des images ? »
- ✗ « φ est une bijection de A sur B » (C7) : « x ↦ x² respecte ×, et envoie 2 et −2 au même endroit. » Indice : « Pense à x ↦ x² sur ℝ*. »
- Après : « **L'image d'un groupe est un groupe, l'image d'un groupe commutatif est un groupe commutatif.** Si φ(A) = B, tout B est un groupe. »

**23. `isomorphisme`, Q**
- Scène : `lignes`, vide.
- Texte : « Un **isomorphisme** est un homomorphisme bijectif. » « Lequel en est un, de (ℝ*₊, ×) vers (ℝ, +) ? »
- ✓ « x ↦ ln x » : « Oui : ln(xy) = ln x + ln y, et ln est une bijection de ℝ*₊ sur ℝ. »
- ✗ « x ↦ x² » (C8) : « Il respecte ×, mais à l'arrivée la loi est +. » Indice : « Il faut φ(xy) = φ(x) + φ(y). »
- ✗ « x ↦ 1/x » (C8) : « 1/(xy) = 1/x × 1/y : un produit, pas une somme. » Indice : « Il faut φ(xy) = φ(x) + φ(y). »

### Partie 6. Au bac, exemple commenté (sans calculatrice)

Tag : « Sciences mathématiques, 2024 rattrapage, exercice 4 (3,5 points) ». Énoncé mot pour mot : « On munit l'ensemble $\mathbb{C}$ des nombres complexes de la loi de composition interne $*$ définie par : $\forall (x, x', y, y') \in \mathbb{R}^4$ ; $(x+iy) * (x'+iy') = (xy' + y^5 x') + iyy'$ »

**24. `bac-geste`, Q** · I, question 1 a) (0,25)
- Scène : `copie` : l'énoncé ; « Vérifier que : $1 * 2i = 2$ ».
- Texte : « Avant tout calcul, on lit les quatre nombres. » « Que valent x, y, x′ et y′, dans cet ordre ? »
- ✓ « 1, 0, 0, 2 » : « Oui : (1 × 2 + 0 × 0) + i × 0 × 2 = 2. »
- ✗ « 1, 0, 2, 0 » : « 2i a pour partie imaginaire 2. » Indice : « Écris 2i sous la forme x′ + iy′. »
- ✗ « 0, 1, 2, 0 » : « Les parties réelles et imaginaires sont échangées. » Indice : « Écris 1 sous la forme x + iy. »

**25. `bac-commut`, Q** · I, question 1 b) (0,25)
- Scène : `copie` : « Montrer que la loi de composition interne $*$ n'est pas commutative. » ; « 1 * 2i = 2 ».
- Texte : « On calcule dans l'autre ordre. » « Que vaut 2i * 1 ? »
- ✓ « 32 » : « Oui : y⁵x′ = 2⁵ × 1. Un contre-exemple suffit : 2 ≠ 32. »
- ✗ « 2 » (C6) : « Tu as supposé la loi commutative. » Indice : « Ici, y = 2 et x′ = 1. »
- ✗ « 10 » : « 2⁵ n'est pas 2 × 5. » Indice : « Ici, y = 2 et x′ = 1. »

**26. `bac-assoc`, D** · I, question 2 (0,5)
- Scène : `copie` : « Montrer que la loi $*$ est associative. » ; « z * z′ = X + iY, avec X = xy′ + y⁵x′ et Y = yy′ » ; « (z * z′) * z″ a pour partie réelle Xy″ + Y⁵x″ ».
- Texte : « On nomme le résultat, puis on applique la loi une seconde fois. » « Que vaut cette partie réelle ? »
- ✓ « (xy′ + y⁵x′)y″ + (yy′)⁵x″ » : « Oui. L'autre côté donne x(y′y″) + y⁵(x′y″ + y′⁵x″) : c'est pareil. »
- ✗ « (xy′ + y⁵x′)y″ + yy′⁵x″ » : « Y entier est à la puissance 5, donc y aussi. » Indice : « Remplace Y avec ses parenthèses. »
- ✗ « (xy′ + y⁵x′)y″ + (xy′)⁵x″ » : « C'est la partie imaginaire Y qui est à la puissance 5. » Indice : « Remplace Y avec ses parenthèses. »
- Après : « Partie imaginaire des deux côtés : yy′y″. »

**27. `bac-pas-groupe`, Q** · I, question 3 (0,25 + 0,25)
- Scène : `copie` : « Vérifier que : $1 * (1+2i) = 2$ » ; « En déduire que $(\mathbb{C}, *)$ n'est pas un groupe. » ; « 1 * 2i = 2 et 1 * (1 + 2i) = 2 ».
- Texte : « Suppose que (ℂ, *) est un groupe. » « Quelle absurdité obtiens-tu ? »
- ✓ « 2i = 1 + 2i, en simplifiant par 1 » : « Oui : dans un groupe, on peut simplifier. Ici, non : ce n'est pas un groupe. »
- ✗ « 1 * 2i = 2i * 1, en échangeant » (C6) : « Un groupe n'est pas toujours commutatif. » Indice : « Compare les deux lignes déjà écrites. »
- ✗ « 1 * 2i = 2i, car 1 est neutre » (C4) : « 1 est le neutre de ×, pas de *. » Indice : « Compare les deux lignes déjà écrites. »

**28. `bac-symetrique`, Q** · I, question 4 (0,25 + 0,5)
- Scène : `copie` : « Soit $E$ le sous-ensemble de $\mathbb{C}$ défini par $E = \left\{ x + yi\ /\ x \in \mathbb{R} \text{ et } y \in \mathbb{R}^* \right\}$ » ; « E stable : yy′ ≠ 0 » ; « neutre : i » ; « symétrique : xy′ + y⁵x′ = 0 et yy′ = 1 ».
- Texte : « On trouve y′ = 1/y. » « Que vaut x′ ? »
- ✓ « −x/y⁶ » : « Oui : y⁵x′ = −x/y. Et y′ = 1/y ≠ 0 : le symétrique est dans E. »
- ✗ « −x/y⁵ » : « Il reste un y : y′ = 1/y. » Indice : « Remplace y′ par 1/y, puis isole x′. »
- ✗ « −x/y⁴ » : « y⁵x′ = −x/y : on divise encore par y⁵. » Indice : « Remplace y′ par 1/y, puis isole x′. »
- Après : la copie : associativité héritée de ℂ ; i des deux côtés ; le symétrique des deux côtés, car x′y + y′⁵x = −x/y⁵ + x/y⁵ = 0.

**29. `bac-contre-exemple`, Q** · I, question 4 b), fin
- Scène : `copie` : « Montrer que $(E, *)$ est un groupe non commutatif. » ; « 1 * 2i = 2 ; 2i * 1 = 32 ».
- Texte : « Il reste « non commutatif ». » « Peux-tu reprendre 1 et 2i ? »
- ✓ « Non, car 1 n'est pas dans E » : « Oui : sa partie imaginaire est 0. On prend (1 + i) * 2i = 2 + 2i et 2i * (1 + i) = 32 + 2i. »
- ✗ « Oui, car 2 est différent de 32 » (C1) : « C'est vrai dans ℂ. Mais 1 a pour partie imaginaire 0 : il n'est pas dans E. » Indice : « Quelle condition définit E ? »
- ✗ « Oui, car le calcul est déjà fait » (C1) : « Le contre-exemple doit vivre dans E. » Indice : « Quelle condition définit E ? »

**30. `bac-transport`, Q** · II (0,5 + 0,25 + 0,25 + 0,25)
- Scène : `copie`, mot pour mot : « On considère les sous-ensembles de $E$ définies par : $F = \left\{ yi\ /\ y \in \mathbb{R}^* \right\}$ et $G = \left\{ x + i\ /\ x \in \mathbb{R} \right\}$ ». Copie : « F : i ∈ F, et yi * (1/y′)i = (y/y′)i ∈ F » ; « φ(x) = x + i ; φ(ℝ) = G » ; « φ(x) * φ(x′) = (x + x′) + i = φ(x + x′) ».
- Texte : « « En déduire que $(G, *)$ est un groupe commutatif. » » « Quelle raison donnes-tu ? »
- ✓ « G est l'image du groupe commutatif (ℝ, +) » : « Oui : φ transporte tout, la commutativité aussi. »
- ✗ « G est une partie du groupe (E, *) » (C1) : « Une partie n'est pas toujours un groupe. Et E n'est pas commutatif. » Indice : « La question commence par « En déduire ». »
- ✗ « G est l'image d'un groupe, donc commutatif » (C6) : « Il faut que le groupe de départ soit commutatif. » Indice : « Que sais-tu de (ℝ, +) ? »
- Après : « E n'est pas commutatif, et sa partie G l'est : l'héritage ne remonte pas. L'énoncé donne ℂ comme arrivée ; comme G ⊂ E, φ va aussi vers (E, *). »

### Partie 7. À toi

Tag : « Sciences mathématiques, 2020 normale, exercice 2 (3,5 points) ». Énoncé mot pour mot : « On considère le sous-ensemble $E$ de $M_2(\mathbb{R})$ défini par : $E = \left\{ \begin{pmatrix} 1 & x \\ 0 & y \end{pmatrix} \ /\ x \in \mathbb{R}\ \text{ et }\ y \in \mathbb{R}^* \right\}$ »

**31. `seul-stable`, D** · question 1 a) (0,5)
- Scène : `copie` : « Montrer que $E$ est une partie stable de $(M_2(\mathbb{R}),\times)$ » ; le produit : « première ligne 1 et x′ + xy′, seconde ligne 0 et yy′ ».
- Texte : « La forme est la bonne. » « Que dois-tu écrire pour conclure ? »
- ✓ « yy′ ≠ 0, car y ≠ 0 et y′ ≠ 0 » : « Oui : c'est la condition qui définit E. »
- ✗ « x′ + xy′ ≠ 0, car y′ ≠ 0 » : « Aucune condition sur cette case : x est un réel quelconque. » Indice : « Relis la définition de E. »
- ✗ « yy′ = 1, car E contient I » : « Avec y = 2 et y′ = 3, yy′ = 6. » Indice : « Relis la définition de E. »

**32. `seul-groupe`, Q** · questions 1 b) (0,5), 1 c) (0,5) et 2 (0,5)
- Scène : `copie` : « Montrer que $(E,\times)$ est un groupe non commutatif. » ; « E est stable ; I ∈ E ; chaque matrice a un inverse dans E (1 c) ; × n'est pas commutative dans E (1 b) ».
- Texte : « Que manque-t-il ? »
- ✓ « L'associativité, héritée de M₂(ℝ) » : « Oui : (M₂(ℝ), +, ×) est un anneau, l'énoncé le rappelle. »
- ✗ « La commutativité, héritée de M₂(ℝ) » (C6) : « × n'est commutative ni dans M₂(ℝ), ni dans E. » Indice : « Récite les quatre exigences. »
- ✗ « L'unicité du neutre, à démontrer » : « Elle est toujours vraie : s'il y en a deux, e * f vaut e et f. » Indice : « Récite les quatre exigences. »
- Après : un contre-exemple pour 1 b) : x = 1, y = 1 et x′ = 0, y′ = 2 donnent 2 en haut à droite dans un ordre, 1 dans l'autre.

**33. `seul-phi`, D** · question 3 a) (0,5)
- Scène : `copie`, mot pour mot : « $F = \left\{ M(x) = \begin{pmatrix} 1 & x-1 \\ 0 & x \end{pmatrix} \ /\ x \in \mathbb{R}^* \right\}$ » ; « Montrer que l'application $\varphi$ définie par : $(\forall x \in \mathbb{R}^*)$ ; $\varphi(x) = M(x)$ est un homomorphisme de $(\mathbb{R}^*,\times)$ vers $(E,\times)$. »
- Texte : « Tu calcules M(x) × M(y). » « Que vaut la case en haut à droite ? »
- ✓ « (y − 1) + (x − 1)y = xy − 1 » : « Oui : c'est la case de M(xy). Donc φ(x) × φ(y) = φ(xy). »
- ✗ « (x − 1)(y − 1) = xy − 1 » : « Ce n'est pas le produit des deux cases, et le développement est faux. » Indice : « Première ligne contre seconde colonne. »
- ✗ « (y − 1) + (x − 1) = x + y − 2 » (C8) : « Le second terme est multiplié par y. » Indice : « Première ligne contre seconde colonne. »

**34. `seul-neutre`, Q** · question 3 b) (1)
- Scène : `copie`, mot pour mot : « En déduire que $(F,\times)$ est un groupe commutatif dont on précisera l'élément neutre. » ; « F = φ(ℝ*), et (ℝ*, ×) est un groupe commutatif : (F, ×) aussi. »
- Texte : « Quel est son élément neutre ? »
- ✓ « φ(1) = M(1) » : « Oui : et M(1) = I. »
- ✗ « φ(0) = M(0) » (C4) : « 0 n'est pas dans ℝ*. Et le neutre de × est 1. » Indice : « Quel est le neutre au départ ? »
- ✗ « 1, comme dans ℝ* » (C9) : « Les éléments de F sont des matrices. » Indice : « Applique φ au neutre de départ. »

### Partie 8. Bilan

**35. `fin`**
- Trois lignes : « Pour prouver : des lettres. Pour réfuter : un exemple, pris dans l'ensemble. » · « Un groupe, c'est pouvoir défaire, donc simplifier. » · « φ respecte les lois : elle transporte le neutre, les symétriques, la commutativité. »
- Un regard : « Une roue de voiture, elle, se tourne d'un quart de tour à chaque fois et passe par ses quatre positions : c'est l'horloge. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.structures_algebriques.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | On reste forcément dans l'ensemble (`cloture-non-verifiee`) | `interne` | `sous-groupe`, `bac-contre-exemple`, `bac-transport` | G1, G5 |
| C2 | Commutative et associative confondues (`assoc-commut-confusion`) | `moyenne` | | G2 |
| C3 | Un exemple vaut une preuve (`generalisation-hative`) | `quelconque` | `heritage` | G2 |
| C4 | Le neutre est toujours 0 ou 1 [DÉDUIT ; voisin de `neutre-non-transporte`] | `neutre` | `symetrique`, `rappel`, `bac-pas-groupe`, `seul-neutre` | G3 |
| C5 | Symétrique confondu avec le neutre, ou oublié (`neutre-vs-symetrique`, `axiome-oublie`) | `symetrique`, `groupe` | | G3, G4 |
| C6 | Un groupe est commutatif ; un symétrique « d'un seul côté » (`groupe-implique-commutatif`) | `simplifier`, `chaussettes` | `bac-commut`, `bac-pas-groupe`, `bac-transport`, `seul-groupe` | G4, G8 |
| C7 | Même nombre d'éléments, ou un homomorphisme, et tout est pareil [DÉDUIT] | `deux-tables` | `transport` | G6, G7 |
| C8 | La loi d'arrivée remplacée par celle de départ (bible B8 : « confondre les deux lois ») | `bonne-table` | `homomorphisme`, `isomorphisme`, `seul-phi` | G6 |
| C9 | Le neutre ou le symétrique repris sans passer par φ (`neutre-non-transporte`) | `image-symetrique` | `seul-neutre` | G7 |

Pièges de la bible B8 : loi interne (C1), symétrique à droite seulement (C6), confusion des deux lois (C8) ; « tout élément non nul est inversible » est dans la leçon 2.

**La rédaction d'une preuve** : des lettres, pas un exemple (`quelconque`) ; pas décisif (`stable`, `bac-assoc`, `seul-phi`) ; condition d'appartenance (`critere`, `seul-stable`, `bac-contre-exemple`) ; « en déduire » (`bac-pas-groupe`, `bac-transport`, `seul-neutre`).

## 6. Au bac

- **Commenté** : 2024 rattrapage, exercice 4, en entier (3,5 points).
- **Mené par l'élève** : 2020 normale, exercice 2, en entier (3,5 points : cinq fois 0,5, puis 1). 1 b) et 1 c) sont données dans l'énoncé de `seul-groupe` et en « Après ».
- **À portée après la leçon** (banque) : 2019 normale, exercice 1, en entier ; 2024 normale, exercice 4, en entier ; 2025 normale, 1 à 5 ; 2023 rattrapage, 1 à 4.
- **Un pas que la leçon ne montre pas** : déduire que la loi n'est pas associative de ce qu'un même élément a plusieurs symétriques (2023 rattrapage, 3 c)). `moyenne` réfute l'associativité par un triplet, pas ainsi.

## 7. Exercices générés (`exercices/structures-groupes.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `interne` | 1 | sm 2.4.1 | un ensemble et une loi : interne ou non, avec le couple qui sort | contre-exemple pris hors de l'ensemble (C1) |
| G2 `proprietes` | 1 | sm 2.4.1 | une loi donnée par une formule : commutative ? associative ? quelle preuve ? | propriétés échangées (C2), un exemple (C3) |
| G3 `neutre-symetrique` | 2 | sm 2.4.1, 2.4.3 | x * y = k(x − a)(y − a) + a sur ℝ∖{a}, ou x + y + c : neutre, symétrique d'un nombre | 0 ou 1 (C4), le neutre (C5), 1/x |
| G4 `groupe-ou-non` | 1 | sm 2.4.2 | un ensemble usuel et une loi : groupe, ou l'exigence qui tombe | exigence voisine (C5), « commutatif » exigé (C6) |
| G5 `sous-groupe` | 2 | sm 2.4.6, 2.4.4 | une partie de (ℤ, +), (ℝ*, ×), (ℂ*, ×) ou de matrices : le critère, ligne à ligne | stabilité seule, ensemble vide non traité (C1) |
| G6 `homomorphisme` | 2 | sm 2.4.5 | φ et deux lois : choisir la ligne de φ(x) ⊤ φ(y) ; bijective ou non | loi de départ gardée (C8), bijection supposée (C7) |
| G7 `transport` | 2 | sm 2.4.5, 2.4.4 | φ(A) = B : la phrase de déduction, le neutre, un symétrique de B | neutre de départ (C9), B au lieu de φ(A) (C7) |
| G8 `type-bac` | 3 | sm 2.4.1, 2.4.5 | forme de 2024 rattrapage : (x + iy) * (x′ + iy′) = (xy′ + yⁿx′) + iyy′ : non commutative, associative, symétrique, G image de (ℝ, +) | puissance mal placée, symétrique d'un côté (C6) |

**Conditions de tirage.** G2 : loi associative dans la moitié des tirages ; pour les autres, un triplet de contrôle calculé. G3 : k ∈ {1, 2, −1, ½}, a entre −4 et 4 et non nul ; neutre a + 1/k différent de 0 et de 1 ; le nombre tiré n'est ni a ni le neutre. G5 : au plus un tirage sur trois où la partie est vraiment un sous-groupe évident ({neutre} exclu). G6 : la ligne fausse donne une autre valeur que la bonne sur deux couples de contrôle. G8 : n ∈ {2, 3, 4, 7}, jamais 1 (la loi serait commutative) ni 5 (le sujet) ; symétrique x′ = −x/yⁿ⁺¹ vérifié des deux côtés par le code ; contre-exemple contrôlé dans E.

## 8. Contrôles, points non sourcés

**Refait à la main** : 1 × 3 + 2 × 1 = 5 ; C puis P = T, C puis T = P ; (x − 3)(y − 3) + 3 = xy − 3x − 3y + 12 ; moyenne : 2 et 1 ; neutre 4, x * 1 = −2x + 9, x * 3 = 3 ; 5 * 7/2 = 2 × ½ + 3 = 4 ; φ(x) * φ(y) = xy + 3 ; 2024 rattrapage : 1 * 2i = 2, 2i * 1 = 32, 1 * (1 + 2i) = 2, associativité, neutre i des deux côtés, symétrique −x/y⁶ + i/y des deux côtés, (1 + i) * 2i = 2 + 2i, 2i * (1 + i) = 32 + 2i, yi * (1/y′)i = (y/y′)i ; 2020 normale : produit, M(x)M(y) = M(xy), contre-exemple : $\begin{pmatrix} 1&1\\0&1 \end{pmatrix}\begin{pmatrix} 1&0\\0&2 \end{pmatrix}$ a 2 en haut à droite, l'autre ordre a 1.
Le symétrique de yi pour * est i/y : la formule donne x′ = 0.

**L'énigme.** « Aucun geste répété ne passe par les quatre positions » est démontré par la table. L'idée vient d'un essai de Brian Hayes, repris dans *Group Theory in the Bedroom* (2008) [S : [compte rendu de Kirkus](https://www.kirkusreviews.com/book-reviews/brian-hayes/group-theory-in-the-bedroom/print/), qui énonce ce résultat ; l'essai n'a pas été ouvert]. Rien n'en est cité à l'élève.

**Histoire : aucune place dans le fil.** Abel (1824) et Galois (1832) sont dans la bible B8 [V, bible], mais leur problème, l'équation de degré 5, ne se prédit pas avec les outils de la leçon (règle B8). Une ligne dans la fiche `groupe`.

**Points ouverts**
- Le mot : le cadre et les sujets lus écrivent « homomorphisme ». La leçon écrit de même ; « morphisme » est dit dans la fiche.
- Le sujet 2024 rattrapage vient du sas (`_incoming/maths-sm-2024-r.md`), vérifié le 23 août 2026, pas encore rangé dans le fichier de notion.
- Le produit de deux matrices d'ordre 2 est supposé connu ; l'année où il est enseigné n'est pas vérifiée **[À VÉRIFIER]**. Si besoin, `savoir` se dédouble.
- C4 et C7 n'ont pas d'identifiant exact dans `items.yaml`.

**Dans `pilotes.ts`** : `{ cle: "structures-groupes", matiere: "maths", chapitre: "structures-algebriques", titre: "Lois et groupes", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `loi-interne`, `associative`, `neutre`, `symetrique`, `groupe`, `sous-groupe`, `homomorphisme`, `isomorphisme`, `noyau` (« pour aller plus loin »).
