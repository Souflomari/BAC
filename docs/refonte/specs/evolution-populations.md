# Les facteurs de variation d'une population, et l'espèce : plan v3 (`evolution-populations`, SVT, filières SVT et SM-A)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Suite de « L'équilibre de Hardy-Weinberg » (`genetique-populations`), dont elle garde les mots et la scène `generations`. Fiche P2 de la bible.
> Elle tient trois promesses de la leçon d'avant : « Quand l'une manque, c'est la leçon suivante » (`conditions`) ; « La sélection peut-elle agir sur eux ? » (`cachette`) ; « Pourquoi plus d'hétérozygotes qu'attendu, en Afrique équatoriale ? » (`bac2-conclure`).
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets lus, avec leur corrigé : SM-A 2022 R, 2023 N, 2023 R, 2026 N ; SVT 2016 N, 2022 N, 2022 R.

**33 étapes**, « Vérifie » en 14ᵉ (42 %). Neuf gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `svt 4.2.1` (p. 14), `sma 2.2.4` (p. 6) « Montrer / mettre en évidence les modes d'action des facteurs de variation génétique de la population sur sa structure génétique à partir de l'exploitation de données; » | `mutation` à `distinguer`, `bac-chaine`, `seul-chaine`, `seul-lent` | G1, G2, G4 à G7 |
| `svt 4.2.2`, `sma 2.2.5` « Déduire l'effet des facteurs de variation génétique de la population sur la structure génétique de la population à partir de l'exploitation de données. » | `distinguer`, `bac-decrire` à `seul-synthese` | G1, G3, G8 |
| `svt 4.3.1`, `sma 2.2.6` « Déterminer les critères distinctifs de l'espèce et donner sa définition. » | `espece` à `definition` | G9 |

Connaissances du cadre : les mutations, la sélection naturelle, la dérive génétique, la migration ; les critères caractérisant l'espèce ; sa définition.
**Sciences physiques : non.** `svt-pc` ne contient ni génétique des populations ni espèce : la leçon n'est pas proposée à cette filière.

### 1.2 Hors de cette leçon
- Tout ce que `genetique-populations` enseigne : fréquences, loi, test d'équilibre, gène lié au sexe. On cite ses résultats.
- La valeur sélective chiffrée (w, s), les formules de la dérive (variance, taille efficace) : hors cadre.
- La formation des espèces : le cadre demande les critères et la définition, pas la spéciation.
- L'évolution des lignées, les arbres : hors cadre.

### 1.3 Le goulot d'étranglement
Le mot n'est pas au cadre. Il est au corrigé officiel (SM-A 2023 R, question 4, 0,25 point), et aucune leçon en ligne ne l'enseigne. Il est donc enseigné, comme un cas de la dérive, avec l'effet fondateur (SM-A 2022 R, II-4).

### 1.4 Honnêteté sur le poids
Les facteurs de variation tombent dans les 7 sujets listés plus haut, pour 1,5 à 4 points environ [DÉDUIT : somme des questions]. La sélection naturelle est la réponse attendue dans six d'entre eux ; la dérive dans deux (2022 R, 2023 R, SM-A) ; la migration dans un item de 0,5 point. La définition de l'espèce n'est tombée qu'à l'envers (2022 R, III-d : une définition de l'espèce donnée pour celle de la population).

## 2. La chaîne des idées

1. **Quand une condition manque, p change.** C'est cela, évoluer : la structure génétique n'est plus la même.
2. **Mutation : du neuf, au hasard.** Elle crée l'allèle, sans viser. Seule, elle déplace à peine p.
3. **Sélection : un tri.** Avantage → survie → reproduction → transmission → fréquence. Le milieu décide de ce qui avantage.
4. **Le récessif se cache.** La sélection voit les phénotypes ; l'allèle rare se maintient chez les porteurs.
5. **Dérive : un tirage.** Sans cause, sans sens. Elle est partout, forte quand la population est petite.
6. **Goulot et fondateurs.** Un effectif qui s'effondre, ou un petit groupe qui part : le tirage se fait une fois, et marque longtemps.
7. **Migration : des allèles qui entrent.** L'île se rapproche du continent.
8. **Reconnaître le facteur sur un document.** Un sens, et une raison dans le milieu ? Sélection. Pas de sens commun, effectif petit ? Dérive.
9. **L'espèce : la limite du pool génique.** Descendance fertile, ou pas.
10. **La copie.** Décrire, puis expliquer en chaîne, puis nommer le facteur.

## 3. La figure-clé : une même population, tirée plusieurs fois

| Scène | Copiée de | Sert à |
|---|---|---|
| `generations` | `generations` (`genetique-populations-scenes-c.js`) : axes 0 à 1, générations 0 à 10, tracé dévoilé. Ajout : plusieurs séries, et l'axe « fréquence de l'allèle » | `savoir`, `recessif` à `taille`, `goulot`, `migration`, `distinguer`, `seul-decrire` à `seul-lent` |
| `urne` | `urne` (`denombrement-scenes-b.js`), une urne `gam` : sept B, trois b | `tirage`, `pingelap` |
| `barres` | `barres` (`climat-scenes-c.js`) | `phalene`, `bac-decrire`, `bac-addo`, `seul-paludisme` |
| `chaine` | `chaine` (`eaux-scenes-c.js`) : des cases reliées par des flèches ; jeu ajouté : quatre cases de texte en colonne, l'une vide | `chaine`, `phenotype`, `bac-chaine`, `seul-chaine` |
| `table` | `table` (`climat-scenes-c.js`) | `enigme`, `mutation`, `velours`, `fixation`, `criteres`, `bac-derive`, `seul-synthese` |
| `bac` | `bac` (`climat-scenes-c.js`), la copie qui se remplit | l'après des étapes du bac |
| `end` | `genetique-populations-scenes-c.js` | `fin` |

Aucun type nouveau. Repli si plusieurs tracés ne tiennent pas dans `generations` : `courbe` (`climat-scenes-c.js`), deux séries à la fois. **Aucun dessin réaliste** d'animal n'est nécessaire : papillons, éléphants et mouches sont des barres et des mots.

**Paramètres ajoutés à `generations`** : `jeu` (la liste des séries), `seg` (génération atteinte), `ns` (nombre de tracés visibles, 1 à 5), `N` (l'effectif, écrit), `ref` (la ligne du départ).

| Pas | Ce qui change | Étape |
|---|---|---|
| 1 | la ligne plate de Hardy-Weinberg, p = 0,7 | `savoir` |
| 2 | un allèle récessif contre-sélectionné : le départ, puis pari, puis la courbe qui ralentit | `recessif` |
| 3 | N = 20 : le départ à 0,7, rien d'autre ; pari | `derive` |
| 4 | un premier tracé, en zigzag | `derive` |
| 5 | quatre autres, même départ | `derive` |
| 6 | l'urne : dix gamètes tirés, comptés | `tirage` |
| 7 | N = 1 000 : cinq tracés serrés autour de 0,7 | `taille` |
| 8 | N = 20, cent générations : des tracés touchent 0 ou 1 et y restent | `fixation` |
| 9 | l'effectif s'effondre puis remonte ; la fréquence a sauté, et ne revient pas | `goulot` |
| 10 | l'île monte vers la ligne du continent | `migration` |
| 11 | deux panneaux : trois tracés parallèles, trois tracés dispersés | `distinguer` |

**Garde (M9)** : `seg` reste à 0 et `ns` à 0 jusqu'à la réponse ; le nombre N n'est pas écrit quand il est la question.
**Hasard déterministe** : les tracés sont tirés dans les outils d'une graine fixe, écrite, choisie parce que les cinq tracés de `derive` n'ont pas tous le même sens. L'élève le lit : « tracés calculés, population d'étude ».
**Mouvement réduit** : l'état final. **À 390 px** : cinq tracés sans étiquette ; seuls le départ et l'axe portent des nombres. Dans `fixation`, l'axe va de 0 à 100 par vingtaines.
**Outils** (`evolution-populations-outils.js`) : `derive(p, N, G, graine)` (2N gamètes tirés), `recessif(q, G)` = q/(1 + Gq), `ile(p0, pc, m, G)`, et les données des sujets.

## 4. Les 33 étapes

P = pari ; Q = question, second essai après l'indice ; D = l'élève choisit un maillon ou une ligne ; M = manipulation. ✓ la bonne ; C1 à C12 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `generations`, un seul point : f(B) = 0,7 à la génération 0.
- Texte : « Une [[population]] d'étude, très grande. » « Unions au hasard, ni mutation, ni migration, ni sélection. » « f(B) = 0,7. Et dix générations plus tard ? »
- ✓ « 0,7 » : « Oui : c'est l'équilibre de Hardy-Weinberg. »
- ✗ « 1 » : « Dominant ne veut pas dire envahissant. » Indice : « Quand les conditions sont réunies, que font p et q ? »
- ✗ « 0,5 » : « Rien ne pousse les deux allèles à l'égalité. » Indice : « Quand les conditions sont réunies, que font p et q ? »
- Après : « Aucune population réelle ne réunit tout. **Quand une condition manque, p change.** »

### Partie 1. Un atoll sans couleurs

**2. `enigme`, P** · histoire, place 1
- Scène : `table` : « dans le monde : environ 1 personne sur 30 000 ne voit aucune couleur » ; « à Pingelap, un atoll du Pacifique : entre 5 et 10 sur 100 ».
- Texte : « La maladie est héréditaire, récessive. » « En 1775, un typhon ravage l'atoll : une vingtaine de survivants. » « Pourquoi tant de malades aujourd'hui ? »
- « Le typhon a provoqué la mutation » (C1) : « Une tempête ne change pas les gènes. L'allèle était là avant. »
- « Ne pas voir les couleurs aidait à survivre » (C6) : « C'est chercher un avantage à tout prix. Aucun n'est nécessaire ici. »
- « Le hasard, parmi si peu de survivants » (`vrai`) : « Oui. Il reste à comprendre comment le hasard peut faire cela. »
- Après : « Quatre facteurs font varier une population : la mutation, la sélection naturelle, la dérive génétique, la migration. L'un d'eux explique Pingelap. »

### Partie 2. La mutation : du neuf, au hasard

**3. `mutation`, P** · tag « Sciences mathématiques A, 2023 normale », document 2
- Scène : `table` : léopard clair « … TGC TGC GAC … » ; léopard sombre « … TGC TGA GAC … ». Rien n'est souligné.
- Texte : « Un nucléotide a changé dans le gène AGOUTI : le pelage est sombre. » « En forêt dense, un léopard sombre se voit moins. » « D'où vient l'allèle sombre ? »
- « La forêt l'a fait apparaître, car il y est utile » (C1) : « La forêt ne peut pas écrire dans l'ADN. »
- « Une erreur de copie, sans rapport avec l'utilité » (`vrai`) : « Oui : une [[mutation]], au hasard. Utile ou non, cela se joue après. »
- « Les léopards ont foncé, puis transmis leur couleur » (C2) : « Un pelage qui change pendant la vie ne change pas les gamètes. »
- Après : le corrigé : « une mutation ponctuelle par substitution dans la position 333 ».

**4. `velours`, P** · histoire, place 2 : une expérience à prédire
- Scène : `table` : une boîte de colonies de bactéries ; un tampon de velours ; trois boîtes vides avec un antibiotique.
- Texte : « 1952, Esther et Joshua Lederberg : un velours, pressé sur une boîte de colonies, en imprime une copie sur trois autres boîtes. » « Elles contiennent un antibiotique : presque tout meurt. » « Où sont les rares colonies résistantes ? »
- « À des places différentes sur chaque boîte » (C1) : « Ce serait le cas si l'antibiotique créait la résistance, chaque fois au hasard. »
- « Aux mêmes places sur les trois boîtes » (`vrai`) : « Oui : la résistance était déjà dans la boîte de départ. »
- « Partout, après un temps d'habitude » (C2) : « Une bactérie sensible meurt. Elle ne s'habitue pas. »
- Après : « **La mutation arrive avant. Le milieu trie après.** »

**5. `seule`, Q**
- Scène : `generations`, le départ : f(B) = 0,7.
- Texte : « Dans cette population d'étude, un B sur 100 000 devient b à chaque génération. » « Rien d'autre n'agit. » « Après une génération, f(B)… »
- ✓ « a très peu baissé » : « Oui : 0,7 devient 0,699993. »
- ✗ « est tombée de moitié » (C3) : « Un allèle sur 100 000, c'est très peu. » Indice : « Sur 100 000 allèles B, combien changent ? »
- ✗ « n'a pas du tout changé » (C3) : « Elle a changé, mais si peu qu'on ne le verrait pas. » Indice : « Sur 100 000 allèles B, combien changent ? »
- Après : « **La mutation crée des allèles nouveaux. Pour qu'un allèle rare devienne fréquent, il faut un autre facteur.** »

### Partie 3. La sélection naturelle : un tri

**6. `phalene`, P** · histoire, place 3 : une expérience à prédire
- Scène : `barres` : près de Birmingham, bois noirci par la suie ; mangés par les oiseaux : surtout des papillons clairs. Une place vide : Dorset, bois propre, troncs clairs.
- Texte : « Années 1950. Bernard Kettlewell lâche des phalènes claires et des sombres. » « Près de Birmingham, les oiseaux mangent surtout les claires. » « Et dans le Dorset ? »
- « Surtout les claires aussi » (C4) : « La couleur n'est pas mauvaise en soi. Tout dépend du tronc. »
- « Autant des deux couleurs » : « Une couleur se voit toujours mieux que l'autre sur un tronc donné. »
- « Surtout les sombres » (`vrai`) : « Oui : sur un tronc clair, c'est la sombre qui se voit. »
- Après : « **Le milieu décide de ce qui avantage.** » « L'expérience a été critiquée ; Michael Majerus l'a refaite, avec 4 864 papillons, et a confirmé le rôle des oiseaux. »

**7. `chaine`, D, l'élève choisit le maillon**
- Scène : `chaine` : « claires visibles sur les troncs noirs » → « plus de claires mangées » → **vide** → « l'allèle de la couleur claire devient moins fréquent ».
- Texte : « Voici comment on explique, à l'écrit : une chaîne de flèches. » « Quel maillon manque ? »
- ✓ « moins de descendants pour transmettre l'allèle » : « Oui : mourir ne compte que parce qu'on ne se reproduit plus. »
- ✗ « les claires foncent pour se cacher » (C2) : « Un papillon ne change pas de couleur. » Indice : « Comment un allèle passe-t-il à la génération suivante ? »
- ✗ « l'allèle clair se change en allèle sombre » (C1) : « Ce serait une mutation, au hasard. » Indice : « Comment un allèle passe-t-il à la génération suivante ? »
- Après : « **Avantage → survie → reproduction → transmission → fréquence.** C'est la [[selection-naturelle]]. »

**8. `phenotype`, Q**
- Scène : la même chaîne, complète.
- Texte : « Un oiseau voit une couleur. Il ne voit pas les allèles. » « Le tri change-t-il quand même les fréquences des allèles ? »
- ✓ « Oui, car chaque mangé emporte ses allèles » : « Oui : le tri se fait sur le phénotype, l'effet se lit sur les allèles. »
- ✗ « Non, seuls les phénotypes sont triés » (C5) : « Un phénotype trié, ce sont des génotypes qui ne se reproduisent plus. » Indice : « Que porte un papillon qui n'aura pas de descendants ? »
- ✗ « Oui, car l'oiseau choisit un allèle » (C5) : « Il choisit une proie. L'allèle suit. » Indice : « Que porte un papillon qui n'aura pas de descendants ? »

**9. `recessif`, P** · figure-clé, pas 2 ; la promesse de `cachette`
- Scène : `generations` : f(b) = 0,3 à la génération 0.
- Texte : « b est récessif. Aucun b//b ne se reproduit. » « Le tri est le plus sévère possible. » « Après dix générations, l'allèle b… »
- « a disparu » (C7) : « Les b//b partent, pas les porteurs B//b, qui transmettent b. »
- « est rare, mais présent » (`vrai`) : « Oui : 0,3 devient 0,075. »
- « est aussi fréquent qu'avant » (C5) : « À chaque génération, des b sont perdus avec les b//b. »
- Après : la courbe descend vite, puis lentement. « Plus b est rare, plus il est caché chez les porteurs. **La sélection agit sur eux aussi, mais pas dans ce cas : leur phénotype est normal.** » « Contre un allèle dominant, le même tri finirait en une génération. »

### Partie 4. La dérive : un tirage

**10. `derive`, P** · figure-clé, pas 3 à 5
- Scène : `generations` : N = 20 ; f(B) = 0,7 ; aucun tracé.
- Texte : « Une petite population d'étude : 20 individus à chaque génération. » « Unions au hasard, aucun avantage, aucune mutation, aucune migration. » « Que fait f(B) en dix générations ? »
- « Elle reste à 0,7 » (C8) : « Ce serait vrai avec un très grand effectif. Vingt individus, c'est quarante allèles tirés. »
- « Elle change, dans un sens imprévisible » (`vrai`) : « Oui : chaque génération est un petit tirage. »
- « Elle monte, car B est dominant » : « Dominant dit ce qu'on voit, pas ce qu'on transmet. »
- Après : un tracé, puis quatre autres, partis du même point. « **Un changement de fréquence dû au seul hasard des transmissions : la [[derive-genetique]].** »

**11. `tirage`, M (`ctl: tirer`)** · pas 6
- Scène : `urne` : sept boules B, trois boules b ; un compteur vide.
- Texte : « Voici pourquoi. » « L'urne a la fréquence des parents : 7 B sur 10. » « Tire dix gamètes, en remettant la boule chaque fois. » « Recommence cinq fois. »
- Attendu : cinq tirages ; chaque compte s'affiche (« 8 B : f(B) = 0,8 »).
- Après : « Tu n'as pas eu 7 à chaque fois. Avec dix gamètes, tomber juste sur 7 arrive environ une fois sur quatre. » « Et le tirage suivant part de la nouvelle fréquence, pas de 0,7. » *(si l'élève a cinq fois 7, la phrase change : « C'est rare : recommence. »)*

**12. `taille`, Q** · pas 7
- Scène : à gauche, les cinq tracés de N = 20 ; à droite, cinq tracés serrés autour de 0,7, sans effectif écrit.
- Texte : « À droite, une grande population : 1 000 individus. » « La dérive y est-elle à l'œuvre ? »
- ✓ « Oui, mais ses effets sont faibles » : « Oui : plus le tirage est grand, plus il est proche de la fréquence de départ. »
- ✗ « Non, elle ne touche que les petites » (C8) : « Regarde de près : les tracés ne sont pas plats. » Indice : « Les tracés de droite sont-ils parfaitement plats ? »
- ✗ « Oui, et ses effets sont plus forts » (C8) : « Compare les écarts à la ligne de départ. » Indice : « De quel côté les tracés s'écartent-ils le plus ? »

**13. `fixation`, Q** · pas 8
- Scène : N = 20, cent générations : deux tracés sont arrivés à 1, un à 0.
- Texte : « Ici, l'allèle b a disparu de la population. » « Peut-il revenir ? »
- ✓ « Oui, par mutation ou par migration » : « Oui : il faut qu'un b soit créé, ou qu'il arrive d'ailleurs. »
- ✗ « Oui, par le hasard des tirages » (C8) : « Une urne sans b ne donne jamais b. » Indice : « Que peut-on tirer d'une urne qui n'a que des B ? »
- ✗ « Oui, s'il redevient utile » (C1) : « Le besoin ne crée rien. » Indice : « Que peut-on tirer d'une urne qui n'a que des B ? »
- Après, un item de bac (SM-A 2022 rattrapage) : « Dans le cas de dérive génétique, et au cours du temps, le pool génique de la population devient : » « de plus en plus petit, ce qui réduit la variabilité génétique; ».

**14. `rappel`, Q, « Vérifie »** (pause)
- Scène : `table` : « avant l'insecticide : presque tous les moustiques meurent » ; « deux ans après : presque tous survivent ». *(cas d'étude)*
- Texte : « Pause. Sans regarder en arrière. » « On répand le même insecticide pendant deux ans. » « Qu'est-ce qui s'est passé ? »
- ✓ « Des résistants existaient, et ils ont eu plus de descendants » : « Oui : la mutation avant, le tri après. »
- ✗ « Les moustiques se sont habitués, et l'ont transmis » (C2) : « Un moustique sensible meurt. Il ne transmet rien. » Indice : « Qui a survécu au premier jour ? »
- ✗ « L'insecticide a créé la résistance chez les moustiques » (C1) : « Souviens-toi du velours : la résistance était là avant. » Indice : « Qui a survécu au premier jour ? »

### Partie 5. Peu de survivants, peu de fondateurs

**15. `goulot`, P** · pas 9
- Scène : `generations` : un effectif de 20 000 qui tombe à 20, puis remonte à 20 000 ; la fréquence n'est pas tracée.
- Texte : « Une catastrophe tue au hasard. » « Des siècles plus tard, l'effectif est revenu. » « Et la diversité des allèles ? »
- « Elle est revenue avec l'effectif » (C9) : « Les nouveaux individus descendent tous des 20 survivants. »
- « Les allèles perdus le restent » (`vrai`) : « Oui : seule une mutation ou une migration peut les ramener. »
- « Elle a augmenté pour compenser » (C1) : « Rien ne compense : les mutations ne viennent pas à la demande. »
- Après : la fréquence saute au moment du creux. « **Le [[goulot]] d'étranglement : l'effectif s'effondre, et le hasard choisit les allèles qui restent.** C'est une dérive. »

**16. `pingelap`, Q** · retour à l'énigme
- Scène : `urne` : vingt personnes, une seule porteuse, marquée « M//m ».
- Texte : « Supposons un seul porteur sain parmi les 20 survivants. » « Quelle est la fréquence de l'allèle de la maladie, juste après le typhon ? »
- ✓ « 1/40 » : « Oui : 20 personnes portent 40 allèles, dont un seul m. »
- ✗ « 1/20 » : « C'est la fréquence des porteurs. Chacun a deux allèles. » Indice : « Combien d'allèles portent 20 personnes ? »
- ✗ « 1/400 » : « Tu as mis 1/20 au carré : ce serait pour deux allèles malades. » Indice : « Combien d'allèles portent 20 personnes ? »
- Après : « Dans 1 000 personnes, ce porteur aurait compté pour 1/2 000. » « Ensuite, la petite population a continué à dériver, et des porteurs se sont unis entre eux. » « Aucun avantage, aucune mutation nouvelle : **un goulot d'étranglement**. »

**17. `fondateurs`, Q** · tag « Sciences mathématiques A, 2022 rattrapage », II-4 (0,5)
- Scène : `table` : l'item, mot pour mot : « L'effet fondateur est un phénomène de : » ; la suite commune aux options : « … qui conduit à la formation d'une nouvelle population à partir d'un petit groupe de migrants ».
- Texte : « Quelques oiseaux partent peupler une île vide. » « Le sujet propose deux noms pour ce phénomène ; nous en ajoutons un. » « Lequel ? »
- ✓ « dérive génétique » : « Oui : ce petit groupe est un tirage. Ses fréquences diffèrent par hasard. »
- ✗ « migration » (C10) : « Il y a un voyage, mais l'île était vide : aucun allèle n'entre dans une population. » Indice : « Pourquoi les fréquences de l'île diffèrent-elles ? »
- ✗ « sélection naturelle » (C6) : « Rien ne dit que ces oiseaux avaient un avantage. » Indice : « Pourquoi les fréquences de l'île diffèrent-elles ? »

### Partie 6. La migration : des allèles qui entrent

**18. `migration`, P** · pas 10
- Scène : `generations` : une ligne à 0,9 (le continent) ; l'île au départ à 0,2.
- Texte : « Une île, un grand continent. » « À chaque génération, 1 habitant de l'île sur 10 vient du continent. » « Rien d'autre n'agit. » « Vers quelle valeur va f(B) dans l'île ? »
- « 0,2, sa valeur de départ » : « Chaque arrivée apporte neuf B sur dix : la fréquence monte. »
- « 0,55, le milieu des deux » (C11) : « Le continent ne reçoit rien : il reste à 0,9 et continue d'envoyer. »
- « 0,9, celle du continent » (`vrai`) : « Oui : elle s'en approche, de moins en moins vite. »
- Après : « Première génération : 0,9 × 0,2 + 0,1 × 0,9 = 0,27. À la dixième : environ 0,66. » « **La [[migration]] rapproche les populations.** Au bac (2022 rattrapage) : elle change « la structure génétique de la population "île" (de petit effectif) ». »

**19. `distinguer`, Q** · pas 11
- Scène : deux panneaux, trois populations séparées dans chacun, même départ 0,5. À gauche : 0,88 ; 0,91 ; 0,90. À droite : 0,10 ; 0,95 ; 0,60.
- Texte : « Deux allèles, suivis dans trois îles sans échange. » « Les trois îles ont le même climat. » « Où la dérive explique-t-elle seule les tracés ? »
- ✓ « À droite » : « Oui : aucun sens commun. Le hasard va dans tous les sens. »
- ✗ « À gauche » (C6) : « Trois fois le même sens, trois fois la même valeur : il y a une cause commune, la sélection. » Indice : « Le hasard irait-il trois fois dans le même sens ? »
- ✗ « Dans les deux » (C6) : « À gauche, trois îles montent ensemble : le hasard seul le ferait rarement. » Indice : « Le hasard irait-il trois fois dans le même sens ? »
- Après : « **Pour nommer le facteur : y a-t-il un sens ? une raison dans le milieu ? un petit effectif ? un allèle qui entre ?** »

### Partie 7. L'espèce

**20. `espece`, P**
- Scène : `table` : cheval, 64 chromosomes ; âne, 62 ; mulet, 63.
- Texte : « Une jument et un âne ont un petit : le mulet. » « Le mulet est robuste, mais presque toujours stérile. » « Cheval et âne : une seule espèce ? »
- « Oui, ils ont un petit ensemble » (C12) : « Il faut aussi que ce petit puisse se reproduire. »
- « Non, ils ne se ressemblent pas assez » (C12) : « La forme ne tranche pas : deux chiens de races éloignées se ressemblent parfois moins. »
- « Non, leur petit est en général stérile » (`vrai`) : « Oui : leurs allèles ne se mélangent pas de génération en génération. »
- Après : « Presque : quelques mules ont eu un petit. La règle garde son sens. »

**21. `criteres`, Q**
- Scène : `table` : deux populations d'oiseaux d'étude : même forêt, même taille, même plumage ; chants différents ; aucune union observée.
- Texte : « Pour séparer deux espèces, on compare la forme, le milieu de vie, le comportement, les molécules. » « Lequel de ces constats compte le plus ici ? »
- ✓ « Aucune union entre elles » : « Oui : ce sont deux espèces, malgré la ressemblance. »
- ✗ « Le même plumage » (C12) : « La forme aide, mais elle trompe : un caniche et un berger sont de la même espèce. » Indice : « Qu'est-ce qui sépare deux ensembles d'allèles ? »
- ✗ « La même forêt » (C12) : « Beaucoup d'espèces partagent une forêt. » Indice : « Qu'est-ce qui sépare deux ensembles d'allèles ? »
- Après : « Le critère décisif est la reproduction. Il a ses limites : on ne peut pas l'appliquer à un fossile, ni à un être qui se reproduit sans union. Là, on revient à la forme et à l'ADN. »

**22. `definition`, Q** · tag « Sciences mathématiques A, 2022 rattrapage », III-d (0,5)
- Scène : `table` : l'item, mot pour mot : « La population est formée par tous les individus capables de se reproduire entre eux pour donner une descendance fertile. »
- Texte : « « Vrai » ou « faux » ? » « Et pourquoi ? »
- ✓ « Faux : c'est la définition de l'espèce » : « Oui : une population est une partie de l'espèce, dans un même lieu. »
- ✗ « Faux : la descendance peut être stérile » (C12) : « Fertile est le bon mot. Le lieu manque. » Indice : « Un loup d'Europe et un loup d'Asie : même espèce ? même population ? »
- ✗ « Vrai : tous se croisent entre eux » : « Tous les individus de l'espèce le peuvent, même très loin. Une population vit en un lieu. » Indice : « Un loup d'Europe et un loup d'Asie : même espèce ? même population ? »
- Après : « **[[espece]] : l'ensemble des individus capables de se reproduire entre eux et de donner une descendance fertile.** »

### Partie 8. Au bac

**23. `bac-decrire`, Q** · tag « Sciences mathématiques A, 2023 rattrapage », exercice 3 (5 points) · 1-a (0,5)
- Scène : `barres` : le document 2 : femelles sans défenses (%) : 1969 : 10 ; 1989 : 38 ; 1993 : 29 ; effectifs 35000, 2500, 6000.
- Texte : « En Zambie, on tue les éléphants pour leurs défenses. Un parc est créé en 1989. » « « **Décrivez** l'évolution du nombre d'individus et le pourcentage des femelles sans défense dans cette population. » » « Quelle phrase écris-tu pour le pourcentage ? »
- ✓ « Il passe de 10 à 38 en 1989, puis à 29 en 1993 » : « Oui : un sens, des dates, des valeurs. »
- ✗ « Il monte, car on tue ceux qui ont des défenses » (C13) : « C'est expliquer. On te demande de décrire. » Indice : « Décrire : ce qu'on lit, sans "car". »
- ✗ « Il monte de 10 en 1969 jusqu'à 29 en 1993 » (C13) : « Il est passé par 38 : tu as sauté une étape. » Indice : « Combien de dates y a-t-il ? »

**24. `bac-chaine`, D, exemple commenté, l'élève choisit le maillon** · 1-b (1)
- Scène : `chaine`, le corrigé : « Création du parc » → « arrêt de braconnage des éléphants avec défenses » → **vide** → « augmentation du nombre des individus avec défenses et diminution des individus sans défenses ».
- Texte : « « **Expliquez** l'évolution du pourcentage des femelles sans défense dans la population après la création du parc puis **déduisez** le facteur responsable de cette évolution. » » « Le sujet dit que les défenses servent à se nourrir et à s'accoupler. » « Quel maillon manque ? »
- ✓ « avantage pour la nutrition et la reproduction sexuée » : « Oui : c'est le mot du corrigé, et il vient de l'énoncé. »
- ✗ « apparition de défenses chez les femelles protégées » (C2) : « Une femelle née sans défenses n'en aura pas. » Indice : « À quoi servent les défenses, dit l'énoncé ? »
- ✗ « transformation de l'allèle muté en allèle sauvage » (C1) : « Une mutation ne vient pas parce qu'il y a un parc. » Indice : « À quoi servent les défenses, dit l'énoncé ? »
- Après : la copie : l'explication (0,5) ; « Le facteur de variation responsable de cette évolution : la sélection naturelle. » (0,5). « Le facteur n'est pas "le parc" ni "le braconnage" : ce sont des causes dans le milieu. »

**25. `bac-addo`, Q** · 2-b (0,75)
- Scène : `barres` : le document 3 : 1931 : 50 ; 2015 : 98 ; « 11 individus dont la moitié sans défenses », puis 400 en 2015.
- Texte : « À Addo, la population est aussi protégée par un parc. » « « **Montrez** si la population d'éléphants du parc Addo et celles du parc au Sud Luangwa, ont subi l'action du même facteur de variation. » » « Que réponds-tu ? »
- ✓ « Non : ici, la part sans défenses augmente » : « Oui : la sélection, à Luangwa, la faisait baisser. »
- ✗ « Oui : un parc protège les deux populations » (C6) : « Même protection, effets contraires : ce n'est pas le même facteur. » Indice : « Dans chaque parc, le pourcentage monte-t-il ou baisse-t-il ? »
- ✗ « Non : les éléphants d'Addo sont moins nombreux » (C6) : « C'est vrai, et cela servira à la question 4. Mais un effectif différent ne prouve pas que le facteur diffère. » Indice : « Dans chaque parc, le pourcentage monte-t-il ou baisse-t-il ? »

**26. `bac-derive`, D** · 4 (1,25)
- Scène : `table` : le document 4 : D : 0.32 en 1931, 0.07 en 2007 ; d : 0.68, puis 0.93. La copie, premier maillon vide.
- Texte : « « En vous basant sur les données de l'exercice, **expliquez** l'évolution de la structure génétique de la population du parc Addo. » » « Par quoi commences-tu ? »
- ✓ « Taille réduite de la population : 11 individus » : « Oui : c'est la donnée qui appelle le hasard. »
- ✗ « Avantage des éléphants sans défenses dans le parc » (C6) : « L'énoncé dit le contraire : les défenses aident à se nourrir. » Indice : « Quelle donnée de l'énoncé est très petite ? »
- ✗ « Mutation de D en d chez les éléphants du parc » (C3) : « La mutation seule est bien trop lente pour cela. » Indice : « Quelle donnée de l'énoncé est très petite ? »
- Après, le corrigé, mot pour mot : « l'échantillonnage aléatoire des gamètes lors de la reproduction sexuée a permis l'augmentation de l'effectif des individus sans défenses dans la population → augmentation de la fréquence de l'allèle « d » […] » (1 point) ; « C'est la dérive génétique favorisée par l'effet du goulot d'étranglement. » (0,25).

**27. `seul-decrire`, Q** · tag « SVT, 2022 normale », exercice 2 · question 4 (0,25) ; à toi
- Scène : `generations`, axe 0 à 50 : la courbe du document 3 ; repères 0,8 au départ, 0,1 à la fin.
- Texte : « Des drosophiles dans une cage ; la nourriture est suspendue en hauteur. » « Au départ, 80 % ont des ailes vestigiales, très petites. » « « **Décrivez** l'évolution de la fréquence du phénotype « ailes vestigiales » au fil des générations (document 3). » »
- ✓ « Elle diminue, de 0,8 au départ à 0,1 à la 50ᵉ » : « Oui : le sens et deux valeurs. »
- ✗ « Elle diminue, car ces mouches ne volent pas » (C13) : « C'est l'explication, la question d'après. » Indice : « Quelles deux valeurs lis-tu ? »
- ✗ « Elle diminue de 0,1 à chaque génération » (C13) : « La baisse n'est pas régulière : rapide, puis lente. » Indice : « Quelles deux valeurs lis-tu ? »

**28. `seul-chaine`, D** · question 5 (1,25)
- Scène : `chaine`, le corrigé : « incapables de voler pour atteindre la nourriture » → « La mort des individus à ailes vestigiales » → **vide** → « Diminution de la fréquence du phénotype "ailes vestigiales" ».
- Texte : « « En exploitant les données de l'expérience, **expliquez** la variation de la fréquence du phénotype « ailes vestigiales » au fil des générations chez cette population de drosophiles. » » « Quel maillon manque ? »
- ✓ « elles se reproduisent moins et transmettent moins l'allèle » : « Oui : le corrigé lui donne 0,25 point, comme à chaque maillon. »
- ✗ « elles perdent l'allèle à force de ne plus voler » (C2) : « Ne pas se servir d'un organe ne change pas les gènes. » Indice : « Quel est le lien entre mourir et la génération suivante ? »
- ✗ « elles apprennent à atteindre la nourriture en marchant » (C2) : « Alors leur fréquence ne baisserait pas. » Indice : « Quel est le lien entre mourir et la génération suivante ? »

**29. `seul-nommer`, Q** · question 5, la déduction (0,25)
- Scène : la chaîne complète ; la dernière ligne vide.
- Texte : « « **Déduisez** le facteur responsable de la variation des fréquences phénotypiques observée. » » « Qu'écris-tu ? »
- ✓ « La sélection naturelle » : « Oui. Le corrigé précise : « sélection négative envers les individus à ailes vestigiales ». »
- ✗ « Le manque de nourriture » (C14) : « C'est la cause dans le milieu. On demande le facteur de variation. » Indice : « Cite les quatre facteurs. »
- ✗ « La dérive génétique » (C6) : « Il y a un sens, et une raison : voler donne accès à la nourriture. » Indice : « Y a-t-il une raison dans le milieu ? »

**30. `seul-lent`, Q** · au-delà du sujet : on relie
- Scène : la même courbe, la fin éclairée (de la 10ᵉ à la 50ᵉ génération).
- Texte : « « Ailes vestigiales » est récessif. » « La baisse est rapide, puis très lente. » « Pourquoi ? »
- ✓ « L'allèle se cache chez des mouches à ailes longues » : « Oui : les porteuses volent, mangent et transmettent. »
- ✗ « La sélection s'arrête quand l'allèle devient rare » (C7) : « Une mouche à ailes vestigiales meurt toujours autant. » Indice : « Quel est le phénotype d'une porteuse ? »
- ✗ « De nouvelles mutations remplacent les allèles perdus » (C3) : « Elles sont bien trop rares pour cela. » Indice : « Quel est le phénotype d'une porteuse ? »

**31. `seul-paludisme`, Q** · tag « Sciences mathématiques A, 2026 normale », exercice 3 · question 4 (0,5)
- Scène : `barres` : le document 3 : HbA//HbA : 15 ; HbA//HbS : 5 ; HbS//HbS : 2 (taux d'infection, %).
- Texte : « 5000 enfants d'Afrique équatoriale. » « « **déterminez** la relation entre le génotype des individus et le taux d'infection par le paludisme. » » « Qu'écris-tu ? »
- ✓ « Le taux diminue quand HbS est présent » : « Oui : 15 %, puis 5 %, puis 2 %. »
- ✗ « Le taux augmente quand HbS est présent » : « Relis les barres : la plus haute n'a pas HbS. » Indice : « Quel génotype est le plus infecté ? »
- ✗ « Le paludisme fait apparaître l'allèle HbS » (C1) : « Le document compare des enfants. Il ne montre aucune mutation. » Indice : « Quel génotype est le plus infecté ? »

**32. `seul-synthese`, Q** · question 5 (1,5)
- Scène : `table` : « HbS//HbS : drépanocytose, espérance de vie très réduite » ; « HbA//HbA : plus infectés par le paludisme » ; la ligne HbA//HbS est vide.
- Texte : « HbS rend malade, et pourtant il reste fréquent en Afrique équatoriale. » « La leçon d'avant y comptait plus d'hétérozygotes que prévu. » « Pourquoi ? »
- ✓ « Les porteurs échappent mieux aux deux maladies » : « Oui : ils transmettent HbS autant que HbA. »
- ✗ « La sélection n'agit pas sur une maladie récessive » (C7) : « Elle agit : les HbS//HbS vivent moins longtemps. » Indice : « Quel génotype évite la drépanocytose et résiste au paludisme ? »
- ✗ « La mutation recrée HbS à chaque génération » (C3) : « Bien trop rare pour expliquer 1 700 porteurs sur 5 000. » Indice : « Quel génotype évite la drépanocytose et résiste au paludisme ? »
- Après, les lignes du corrigé : la mutation « a augmenté la diversité génétique dans la population par l'apparition d'un nouvel allèle HbS » (0,5) ; la drépanocytose, « sélection naturelle négative sur les individus portant l'allèle HbS » (0,25) ; le paludisme, positive sur HbS, négative sur HbA (0,25 × 2) ; « L'effet combiné de ces facteurs maintient la diversité génétique au sein des populations de l'Afrique » (0,25).

### Partie 9. Bilan

**33. `fin`**
- Cinq lignes : « La mutation crée, au hasard. » · « La sélection trie : un sens, une raison. » · « La dérive tire au sort : forte quand l'effectif est petit. » · « La migration fait entrer des allèles. » · « L'espèce : une descendance fertile. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | La mutation vient parce qu'on en a besoin, ou le milieu la crée | `velours` | `enigme`, `mutation`, `rappel`, `goulot`, `bac-chaine` | G1, G2 |
| C2 | L'individu s'adapte et transmet | `chaine` | `mutation`, `velours`, `rappel`, `seul-chaine` | G2 |
| C3 | La mutation, à elle seule, déplace vite les fréquences | `seule` | `bac-derive`, `seul-lent`, `seul-synthese` | G1 |
| C4 | Un caractère est bon ou mauvais en soi | `phalene` | | G8 |
| C5 | Le tri porte sur les phénotypes, donc pas sur les allèles | `phenotype` | `recessif` | G2 |
| C6 | Dérive prise pour sélection, ou l'inverse | `distinguer` | `enigme`, `fondateurs`, `bac-addo`, `bac-derive`, `seul-nommer` | G1, G6 |
| C7 | Un allèle récessif défavorable disparaît vite, ou la sélection l'épargne | `recessif` | `seul-lent`, `seul-synthese` | G5 |
| C8 | Une petite population reste à l'équilibre ; la dérive n'existe que chez les petites | `derive`, `taille` | `fixation` | G6 |
| C9 | L'effectif revenu, la diversité revient | `goulot` | | G7 |
| C10 | Effet fondateur pris pour une migration | `fondateurs` | | G1 |
| C11 | Une migration à sens unique mène à la moyenne | `migration` | | G4 |
| C12 | Se ressembler, ou avoir un petit, suffit pour être de la même espèce | `espece` | `criteres`, `definition` | G9 |
| C13 | Décrire et expliquer confondus ; description sans valeurs | `bac-decrire` | `seul-decrire` | G3 |
| C14 | La cause dans le milieu (parc, chats, chasse) donnée comme facteur | `seul-nommer` | dit dans l'« Après » de `bac-chaine` | G1, G8 |

## 6. Au bac

- **Commenté** : SM-A 2023 R, exercice 3 : 1-a, 1-b, 2-b, 4 (3,5 points sur 5 ; 2-a est une comparaison, G3 ; 3 est Hardy-Weinberg lié au sexe, leçon d'avant).
- **Mené par l'élève** : SVT 2022 N, exercice 2, questions 4 et 5 (1,5 point) ; SM-A 2026 N, exercice 3, questions 4 et 5 (2 points). Un élève de SVT voit d'abord 2022 N ; les étapes étiquetées SM-A restent utiles aux deux filières, puisque la capacité est la même.
- **Les gestes d'écriture**, répétés de `chaine` à `seul-synthese` : décrire (sens, dates, valeurs, sans « car ») ; expliquer (une chaîne, un maillon par flèche, la reproduction jamais oubliée) ; déduire (un des quatre noms).

**Les 18 questions de banque renvoyées jusqu'ici à l'ancienne leçon** (`content/svt/genetique-populations/bank.yaml`, `content/svt/transmission-caracteres/bank.yaml`) :

| Question | Où elle est travaillée |
|---|---|
| SM-A 2023 N, q2 (léopards, 1,5) | `mutation`, `phalene`, `chaine` ; G8, forme « deux milieux » |
| SM-A 2023 R, 1-a, 1-b, 2-a, 2-b, 4 | `bac-decrire` à `bac-derive` ; 2-a : G3 |
| SM-A 2022 R, II-2, II-3, II-4, III-c | `fixation`, `migration`, `fondateurs`, `velours` ; III-c : G1, forme « vrai ou faux » |
| SM-A 2026 N, 4 et 5 | `seul-paludisme`, `seul-synthese` |
| SVT 2022 N, q4, q5 | `seul-decrire` à `seul-lent` |
| SVT 2022 R, q4, q5 (souris et chats) | `chaine`, `seul-chaine` ; G2 et G8 |
| SVT 2016 N, q5, q6 (température) | G3 et G8, forme « deux milieux » |

Aucune n'est laissée dehors. Trois ne sont travaillées que par un gabarit : 2023 N q2, 2022 R q4-5, 2016 N q5-6.

## 7. Exercices générés (`exercices/evolution-populations.js`, `CAP` par filière comme dans `genetique-populations.js`)

| Gabarit | Niv. | Capacité (svt / sma) | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `quel-facteur` | 1 | 4.2.2 / 2.2.5 | Une situation parmi seize écrites à la main, quatre par facteur ; un indice sûr dans chacune (effectif, sens commun, arrivée, allèle nouveau) ; variante « vrai ou faux » (forme 2022 R) | les trois autres facteurs ; la cause dans le milieu (C14) ; C1, C10 |
| G2 `chaine-a-completer` | 2 | 4.2.1 / 2.2.4 | Huit chaînes de cinq maillons (souris, phalènes, ailes, défenses, moustiques, léopards, plantes, poissons) : trouver le maillon retiré, ou l'ordre | C1, C2, C5 ; le maillon « reproduction » sauté |
| G3 `decrire-ou-expliquer` | 1 | 4.2.2 / 2.2.5 | Un tableau de 3 à 4 dates : choisir la description complète ; dire si une phrase décrit ou explique ; comparer deux valeurs | C13 ; sens juste sans valeur ; étape sautée |
| G4 `ile-et-continent` | 2 | 4.2.1 / 2.2.4 | p de l'île de 0,1 à 0,4, du continent de 0,6 à 0,9, part de migrants 0,05, 0,1 ou 0,2 : f après une génération, puis la valeur vers laquelle elle va | C11 ; parts inversées ; continent modifié |
| G5 `recessif-cache` | 2 | 4.2.1 / 2.2.4 | q de 0,2 à 0,5 ; aucun b//b ne se reproduit : q après une génération (formule donnée : q/(1+q)) ; comparer avec un allèle dominant | C7 ; q² retiré au lieu de recalculer sur les survivants |
| G6 `lire-des-traces` | 2 | 4.2.1 / 2.2.4 | Trois à cinq tracés calculés, N dans {10, 20, 50, 500, 1 000} : ranger les effectifs, reconnaître une fixation, dire dérive ou sélection | C6, C8 |
| G7 `goulot` | 2 | 4.2.1 / 2.2.4 | n survivants de 5 à 25, génotypes donnés : fréquences avant et après, allèle perdu, ce qui peut le ramener | C9 ; individus comptés au lieu d'allèles |
| G8 `type-bac` | 3 | 4.2.2 / 2.2.5 | Forme SVT 2022 R, SVT 2016 N ou SM-A 2023 N : décrire, expliquer en chaîne, nommer ; un cas sur trois est une dérive | C4, C6, C14 |
| G9 `espece-ou-population` | 1 | 4.3.1 / 2.2.6 | Douze cas écrits à la main, chacun sourcé : même espèce, même population, ou aucune des deux ; compléter la définition | C12 ; « fertile » oublié ; « même lieu » ajouté à l'espèce |

**Rejets** : une situation de G1 où deux facteurs sont défendables ; dans G4, |p île − p continent| < 0,3, ou un résultat égal à la moyenne ; dans G5, q après arrondi égal à un leurre ; dans G6, des tracés de sélection et de dérive de même sens sur les trois populations, ou deux effectifs voisins (20 et 50) à ranger sur moins de quatre tracés ; dans G7, une fréquence inchangée après le goulot ; toute population inventée est dite « d'étude ».

## 8. Contrôles, sources, points non sourcés

**Recalculé à la main, à refaire par script** : 0,7 × (1 − 10⁻⁵) = 0,699993 ; q/(1 + 10q) avec q = 0,3 : 0,075 ; exactement 7 B sur 10 avec p = 0,7 : 0,267 ; écart type d'une génération : 0,072 pour N = 20, 0,010 pour N = 1 000 ; île : 0,27, puis 0,656 à la dixième ; 1/40 et 1/2 000 ; élevages des sujets : 0,93² = 0,8649.

**Histoire et biologie, lues le 24 décembre 2026**
- Pingelap [S] : typhon de 1775, environ 20 survivants, « population bottleneck » ([Pingelap](https://en.wikipedia.org/wiki/Pingelap)). La part de malades diffère selon les pages : près de 10 % là, environ 5 % dans [Achromatopsia](https://en.wikipedia.org/wiki/Achromatopsia), qui donne 1 sur 30 000 dans le monde. L'écran écrit donc « entre 5 et 10 sur 100 ». Le nombre de porteurs parmi les survivants n'est pas connu de nous : `pingelap` dit « Supposons ». La première page parle aussi d'unions entre proches : la leçon les cite.
- Lederberg, 1952 : référence [V] ([J Bacteriol 63, 399-406](https://pmc.ncbi.nlm.nih.gov/articles/PMC169282/), page vue, texte non lu) ; velours, copie des colonies dans la même disposition, mutants résistants présents avant l'antibiotique [S] ([Esther Lederberg](https://en.wikipedia.org/wiki/Esther_Lederberg)). « Aux mêmes places sur les trois boîtes » est la conséquence de ces deux faits [DÉDUIT] ; le nombre de boîtes et l'antibiotique exact sont à lire dans l'article **[À VÉRIFIER]**.
- Phalène [S] : Kettlewell, 1953 à 1956, Birmingham et Dorset ; Majerus, 4 864 individus, publié en 2012 ([Peppered moth evolution](https://en.wikipedia.org/wiki/Peppered_moth_evolution)). La page donne 75 % et 86 % dans une phrase ambiguë (part des claires mangées, ou part des mangées qui sont claires) : l'écran n'écrit donc aucun pourcentage, et les barres disent seulement « surtout ».
- Mulet [S] : 64, 62 et 63 chromosomes ; environ 60 naissances rapportées de 1527 à 2002 ([Mule](https://en.wikipedia.org/wiki/Mule)).
- Espèce [S] : définition d'Ernst Mayr, 1942, et ses limites, reproduction sans union et fossiles ([Biological species concept](https://en.wikipedia.org/wiki/Biological_species_concept)).

**Non vérifié**
- **La liste marocaine des critères de l'espèce.** Le cadre dit « les critères », sans les nommer. « Forme, milieu de vie, comportement, molécules » est notre liste [À VÉRIFIER] sur un manuel de 2ᵉ Bac SVT avant de construire `criteres`.
- Les races de chiens (caniche, berger), les loups d'Europe et d'Asie : connaissances communes, sans source notée ici [À VÉRIFIER].
- A. C. Allison a publié en 1954 sur le paludisme et la drépanocytose (*British Medical Journal*, p. 290-294, référence vue) ; ses chiffres n'ont pas été lus : ils ne sont pas donnés.

**Ce que la leçon ne tranche pas**
- **SM-A 2022 R, II-3** : le corrigé retient b (l'île change), pas c (« des fréquences alléliques homogènes »). À très long terme, le modèle sans autre facteur rapproche pourtant l'île du continent. La fiche `migration` le dit : pour l'item, la réponse attendue est b.
- **Addo** : la chasse de 1919-1920 visait l'ivoire ; elle a pu trier avant le parc. Le sujet part de 1931 et le corrigé répond « dérive » : la leçon suit le corrigé.
- **SM-A 2026 N** : le document 2 donne environ 0.63 pour HbS en Afrique équatoriale, le document 3 donne 0,19. L'écart est dans le sujet ; `seul-synthese` ne cite pas 0.63.

**Dans `pilotes.ts`** : `{ cle: "evolution-populations", matiere: "svt", chapitre: "genetique-populations", titre: "Ce qui fait varier une population", filieres: ["svt", "sm-a"] }`, après `genetique-populations`.

**Fiches** : `mutation` (reprise si elle existe), `selection-naturelle`, `derive-genetique`, `goulot`, `effet-fondateur`, `migration`, `espece`, `structure-genetique` ; reprises : `population`, `pool-genique`, `equilibre`.

## 9. Décisions ouvertes

1. **`seul-lent`** n'est demandé par aucun sujet. Elle referme la promesse de `cachette` sur une vraie courbe ; à garder si 33 étapes conviennent.
2. **L'ordre** : la dérive vient après la sélection, parce que la bonne question (« y a-t-il un sens ? ») naît de la première.
3. **Le mot « évoluer »** : la leçon dit « p change », et garde « évolution » pour les consignes des sujets.
4. Quand la leçon est en ligne : reporter les 18 `revoir:` de l'ancienne leçon vers celle-ci, et remplir `notions_app` de 4.3.1 et 2.2.6.
