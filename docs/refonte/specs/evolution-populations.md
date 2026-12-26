# Les facteurs de variation d'une population, et l'espèce : plan v3 (`evolution-populations`, SVT, filières SVT et SM-A)

> **Statut : plan critiqué, vérifié et révisé le 25 décembre 2026.** Deux critiques neuves (pédagogie, fidélité au bac) ; chaque constat a été vérifié avant d'être suivi (§9). Suite de « L'équilibre de Hardy-Weinberg » (`genetique-populations`), dont la leçon garde les mots, les notations et la scène `generations`. Fiche P2 de la bible.
> Elle tient quatre promesses de la leçon d'avant : « Quand l'une manque, c'est la leçon suivante » (`conditions`) ; « Une condition manquait : laquelle, et comment elle agit » (`comparer`) ; « La sélection peut-elle agir sur eux ? » (`cachette`) ; « Pourquoi plus d'hétérozygotes qu'attendu, en Afrique équatoriale ? » (`bac2-conclure`).
> Étiquettes : [V] vérifié ; [S] source secondaire ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets relus sur les scans, avec leur corrigé, mot pour mot : SM-A 2022 R, 2023 N, 2023 R, 2026 N ; SVT 2016 N, 2022 N, 2022 R. Aucun écart avec nos transcriptions.

**29 étapes**, « Vérifie » en 13ᵉ (45 %). Neuf gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `svt 4.2.1` (p. 14), `sma 2.2.4` (p. 6) « Montrer / mettre en évidence les modes d'action des facteurs de variation génétique de la population sur sa structure génétique à partir de l'exploitation de données; » | `velours` à `migration`, `seul-chaine` | G2, G4 à G7 |
| `svt 4.2.2`, `sma 2.2.5` « Déduire l'effet des facteurs de variation génétique de la population sur la structure génétique de la population à partir de l'exploitation de données. » | `fondateurs`, `distinguer`, `bac-decrire` à `bac-redige` | G1, G3, G8 |
| `svt 4.3.1`, `sma 2.2.6` « Déterminer les critères distinctifs de l'espèce et donner sa définition. » | `espece`, `definition` | G9 |

Connaissances du cadre : les mutations, la sélection naturelle, la dérive génétique, la migration ; les critères caractérisant l'espèce ; sa définition.
**Sciences physiques : non.** `svt-pc` ne contient ni génétique des populations ni espèce.

### 1.2 Hors de cette leçon
- Tout ce que `genetique-populations` enseigne : on cite ses résultats.
- La valeur sélective chiffrée (w, s), les formules de la dérive : hors cadre. Aucune formule nouvelle n'est à apprendre.
- La formation des espèces, l'évolution des lignées, les arbres : hors cadre.

### 1.3 Le goulot d'étranglement
Le mot n'est pas au cadre. Il est au corrigé (SM-A 2023 R, question 4, 0,25 point). Il est enseigné comme un cas de la dérive, avec l'effet fondateur (SM-A 2022 R, II-4).

### 1.4 Honnêteté sur le poids
Les facteurs tombent dans sept sujets de notre dépôt, pour 1,5 à 4 points [DÉDUIT : somme des questions]. En SVT : trois épreuves (2016 N, 2022 N, 2022 R), toujours la sélection naturelle ; la dérive, la migration et l'espèce n'y sont pas tombées. En SM-A : quatre épreuves. L'élève doit nommer lui-même la sélection dans quatre sujets ; elle est nommée par l'énoncé dans deux (SVT 2016 N, SM-A 2026 N). La dérive : deux sujets SM-A. La migration : un item de 0,5 point. L'espèce : seulement à l'envers (2022 R, III-d), et c'est notre lecture : le corrigé dit seulement « d: Faux ». Les sujets non transcrits (`docs/sujets/svt/epreuves-disponibles.md`) ne sont pas comptés.

## 2. La chaîne des idées

1. **Quatre facteurs font changer p** (des unions non au hasard changent les génotypes, pas p).
2. **La mutation crée un allèle, au hasard, avant que le milieu ne trie.** Seule, elle est très lente.
3. **La sélection est un tri.** Avantage → survie → reproduction → transmission → fréquence. Le milieu décide de ce qui avantage.
4. **Le récessif se cache** chez les porteurs, que le tri ne voit pas.
5. **La dérive est une suite de tirages**, sans sens prévisible, forte quand la population est petite.
6. **Le goulot** : peu de survivants, des allèles perdus.
7. **La migration** fait entrer des allèles. Un petit groupe qui part fonde une population : c'est encore un tirage.
8. **Reconnaître le facteur** : un sens commun et une raison dans le milieu, ou un petit effectif et des sens différents.
9. **L'espèce** : des petits, qui peuvent eux-mêmes en avoir.
10. **La copie** : décrire, expliquer en chaîne, nommer le facteur.

## 3. Les scènes : des types existants, copiés et adaptés

| Scène | Copiée de | Sert à |
|---|---|---|
| `generations` | `genetique-populations-scenes-c.js` : axes, tracé dévoilé. Ajout : plusieurs séries, deux panneaux | `savoir`, `recessif`, `derive`, `tirage`, `taille`, `fixation`, `atoll`, `migration`, `distinguer`, `seul-decrire` |
| `urne` | `denombrement-scenes-b.js`. Jeux ajoutés : `gam` (dix boules, B et b), `boites` (des colonies dans des boîtes), `pop` (vingt survivants) | `tirage`, `velours`, `pingelap` |
| `barres` | `climat-scenes-c.js` | `goulot`, `reproducteurs` |
| `chaine` | `eaux-scenes-c.js` : jeu ajouté, des cases de texte en colonne, dont une vide | `chaine`, `bac-chaine`, `seul-chaine` |
| `table` | `climat-scenes-c.js` | `enigme`, `seule`, `phalene`, `rappel`, `fondateurs`, `espece`, `definition`, `bac-*`, `seul-synthese` |
| `end` | `genetique-populations-scenes-c.js` | `fin` |

Aucun type nouveau. Aucun dessin réaliste d'animal.

- **Garde (M9)** : avant la réponse, seulement le point de départ. Les tracés, les barres d'arrivée et les colonies des copies n'existent qu'à la révélation.
- **Hasard déterministe** : les tracés viennent d'une graine fixe, écrite dans les outils. L'écran dit « tracés calculés, population d'étude ». Dans `tirage`, le hasard est celui de l'élève.
- **Pas d'état faux** : un effectif ou un jeu se pose d'un coup, jamais par interpolation ; un changement d'axe redessine.
- **Outils** (`evolution-populations-outils.js`) : `derive(p, N, G, graine)` (2N gamètes par génération), `recessif(q, G)`, `ile(p0, pc, m, G)`, et les données des sujets. Aucun nombre affiché n'est tapé dans la leçon.

## 4. Les 29 étapes

P = pari ; Q = question, second essai après l'indice ; C = calcul saisi ; M = manipulation ; O = ordre à remettre ; R = réponse rédigée. ✓ la bonne ; C1 à C14 : §5.

### Partie 0. Un atoll sans couleurs
**1. `enigme`, P** (`tranche: "atoll"`). Table : dans le monde, environ 1 personne sur 30 000 ne voit aucune couleur ; à Pingelap, entre 5 et 10 sur 100. « La maladie est héréditaire et récessive. En 1775, un typhon ne laisse qu'une vingtaine de survivants. Pourquoi tant de malades aujourd'hui ? » Options : « Le typhon a créé la maladie » (C1) ; « La maladie aidait à survivre » (C6) ; « Le hasard a choisi les survivants » (vrai). Retour identique et neutre pour les trois : le pari est gardé.

### Partie 1. Ce qu'il faut savoir
**2. `savoir`, Q.** « Avant de répondre, un rappel de la leçon d'avant. » Population d'étude très grande, unions au hasard, ni mutation, ni migration, ni sélection ; f(B) = 0,7. Dix générations plus tard ? ✓ « 0,7 : rien ne la fait changer » ; ✗ « 1 : B, dominant, s'impose » ; ✗ « 0,5 : B et b s'égalisent ». Après : aucune population réelle ne réunit tout ; **quatre facteurs font changer p** : mutation, sélection naturelle, dérive génétique, migration.

### Partie 2. D'où vient un allèle nouveau ?
**3. `velours`, P.** 1952, Esther et Joshua Lederberg : un velours pressé sur une boîte de colonies sert de tampon pour d'autres boîtes, où un antibiotique tue presque tout. Où sont les rares colonies qui survivent ? « Chaque fois à une autre place » (C1) ; « Aux mêmes places partout » (vrai) ; « Sur une seule des trois boîtes ». Révélation : les colonies, aux mêmes places. Après : la résistance était là avant ; c'est une [[mutation]], au hasard ; **elle ne vise pas, mais elle fournit ce que la sélection trie** (III-c).
**4. `seule`, P.** Un B sur 100 000 devient b à chaque génération, rien d'autre n'agit. Combien de générations pour que f(B) soit divisée par deux ? « environ 100 » (C3) ; « environ 1 000 » (C3) ; « environ 70 000 » (vrai : 69 314). Après : seule, la mutation est très lente.

### Partie 3. Un tri
**5. `phalene`, P.** Table. Années 1950, Bernard Kettlewell. Près de Birmingham, troncs noircis : les oiseaux mangent surtout les papillons clairs. Dans le Dorset, troncs clairs ? « Surtout les clairs » (C4) ; « Autant des deux » ; « Surtout les sombres » (vrai). Après : **le milieu décide de ce qui avantage.** Fiche `phalene` : la critique, et Majerus.
**6. `chaine`, Q.** Le maillon vide de la chaîne des papillons clairs près de Birmingham. ✓ « ils laissent moins de descendants » ; ✗ « ils foncent pour se cacher » (C2) ; ✗ « leur allèle clair devient sombre » (C1). Après : la chaîne générale, puis celle des sombres : **une chaîne par phénotype**. Sélection positive, sélection négative.
**7. `reproducteurs`, C.** 100 individus d'étude : 49 B//B, 42 B//b, 9 b//b. Les b//b ne se reproduisent pas. f(b) chez les reproducteurs ? 42 ÷ 182 ≈ 0,23. Erreurs nommées : 0,3 (C5), 0 (C7), 0,21 (ancien total), 0,46 (individus). Après : le tri se fait sur le phénotype, l'effet se lit sur les allèles.
**8. `recessif`, P.** Même tri, dix générations. f(b) ? « 0 » (C7) ; « environ 0,08 » (vrai : 0,075) ; « environ 0,3 » (C5). Après : la courbe ralentit. La sélection ne trie pas les porteurs : leur phénotype est normal. C'est la réponse à `cachette`.

### Partie 4. Vingt individus seulement
**9. `derive`, P.** N = 20, f(B) = 0,7, aucun avantage, aucune mutation, aucune migration. Que fait f(B) ? « Elle reste à 0,7 » (C8) ; « Elle monte peu à peu » ; « Elle varie au hasard » (vrai). Révélation : un tracé, puis quatre autres. Après : la [[derive-genetique]].
**10. `tirage`, M.** L'élève tire dix gamètes ; l'urne se remplit à la nouvelle fréquence ; il recommence. Cinq générations tracent sa courbe à côté de l'urne. Après : « l'échantillonnage aléatoire des gamètes », mots du corrigé 2023 R. Dix gamètes : cinq individus, dit à l'écran.
**11. `taille`, P.** À gauche les cinq tracés de N = 20, à droite un cadre vide, N = 1 000. À la 10ᵉ génération ? « tous à 0,7 exactement » (C8) ; « entre 0,6 et 0,8 » (vrai) ; « aussi dispersés qu'à gauche ». Écarts types à dix générations : 0,032 contre 0,217.
**12. `fixation`, Q.** L'item II-2 de SM-A 2022 R, entier, quatre suggestions, mot pour mot ; scène : N = 20, cent générations, des tracés arrivés à 0 ou à 1. ✓ a.

### Partie 5. Peu de survivants
**13. `rappel`, Q, « Vérifie »** (pause). Cas d'étude : un insecticide répandu deux ans, les moustiques meurent puis survivent. ✓ « Des résistants existaient et ont eu plus de petits » ; ✗ C2 ; ✗ C1. Après : ici un sens et une raison ; la dérive n'a ni l'un ni l'autre.
**14. `goulot`, P.** Barres : six allèles d'un gène, dont trois rares, avant une catastrophe ; 20 000 individus, puis 20 survivants au hasard, puis 20 000. Et la diversité ? « Elle revient avec l'effectif » (C9) ; « Elle reste plus faible » (vrai) ; « Elle dépasse celle d'avant » (C1). Révélation : les barres après. Un allèle à 1 % échappe à 40 tirages deux fois sur trois. Le [[goulot]] d'étranglement.
**15. `pingelap`, C.** « Supposons un seul porteur sain parmi 20 survivants. » Fréquence de l'allèle ? 1/40. Erreurs nommées : 1/20, 1/400.
**16. `atoll`, P-Q, retour à l'énigme.** 1/40 au carré : 1 malade sur 1 600. Or il y en a 5 à 10 sur 100. Qu'a-t-il pu se passer, dans une population restée petite ? ✓ « La dérive a fait monter l'allèle » ; ✗ « Le typhon l'a fait muter chez d'autres » (C1) ; ✗ « Les malades ont été avantagés » (C6). Révélation : une trajectoire possible, de 0,025 à plus de 0,22. Après : le pari est tranché ; on dit ce qu'on ne sait pas (le nombre de porteurs, les unions entre proches).

### Partie 6. Des voyageurs
**17. `migration`, P.** Continent à 0,9, île à 0,2, 1 habitant sur 10 vient du continent à chaque génération. Vers quelle valeur ? « 0,2 » ; « 0,55 » (C11) ; « 0,9 » (vrai). Après : première génération 0,27, dixième 0,66. À l'écran : pour l'item II-3, la réponse du corrigé est b : l'île change, le continent non.
**18. `fondateurs`, Q.** « D'après SM-A 2022 R, II-4. » Quelques oiseaux fondent une population sur une île vide : l'effet fondateur est un phénomène de… ✓ « dérive génétique » ; ✗ « migration » (C10) ; ✗ « sélection naturelle » (C6).
**19. `distinguer`, Q.** Deux panneaux, trois îles sans échange dans chacun, même départ, même climat. Où la dérive explique-t-elle seule les tracés ? ✓ « à droite » ; ✗ « à gauche » ; ✗ « dans les deux » (C6). Révélation : les effectifs. Après : les quatre questions pour nommer le facteur.

### Partie 7. Une ou deux espèces ?
**20. `espece`, Q.** Jument, âne, mulet ; 64, 62 et 63 chromosomes. Que faut-il savoir du mulet pour trancher ? ✓ « s'il peut avoir des petits » ; ✗ « s'il ressemble à ses parents » ; ✗ « s'il vit au même endroit qu'eux » (C12). Révélation : presque toujours stérile. Après : les critères (morphologique, écologique, physiologique, interfécondité), le dernier étant décisif, et ses limites.
**21. `definition`, Q.** L'item III-d de SM-A 2022 R, mot pour mot, faux au corrigé. Quel changement le rend juste ? ✓ « population » → « espèce » ; ✗ « fertile » → « stérile » ; ✗ « tous » → « certains ». Après : la définition de l'espèce ; le bac demande seulement « vrai » ou « faux ».

### Partie 8. Au bac
**22. `bac-decrire`, Q** · SM-A 2023 R, exercice 3, 1-a (0,5). Tableau du document 2. Premier geste : lire le verbe. Quelle phrase décrit le pourcentage ? ✓ « De 10 à 38 entre 1969 et 1989, puis à 29 en 1993 » avec le sens ; ✗ une explication (C13) ; ✗ une étape sautée (C13). Après : les deux lignes du corrigé.
**23. `bac-chaine`, Q** · 1-b (1). Si les défenses n'apportaient aucun avantage, que ferait le pourcentage après l'arrêt du braconnage ? ✓ « il resterait près de 38 » ; ✗ « il continuerait de monter » ; ✗ « il redescendrait quand même ». Révélation : la chaîne du corrigé.
**24. `bac-addo`, Q** · 2-b et 4 (0,75 + 1,25). Un facteur et la donnée qui le montre : ✓ « la dérive : 11 individus en 1920 » ; ✗ « la sélection : de 50 à 98 % » (C6) ; ✗ « le parc : 400 individus en 2015 » (C14). Après : les lignes du corrigé.
**25. `seul-decrire`, Q** · SVT 2022 N, exercice 2, question 4 (0,25). La courbe du document 3, axe gradué, aucune valeur écrite. ✓ sens et deux valeurs lues ; ✗ C13 deux fois.
**26. `seul-chaine`, O** · question 5, l'explication (1). Les quatre maillons du corrigé, à remettre dans l'ordre. Après : le facteur (0,25) et les mots du corrigé.
**27. `seul-synthese`, Q** · SM-A 2026 N, exercice 3, question 5 (1,5). L'énoncé cité ; le tableau du document 3 ; la copie : mutation, drépanocytose, paludisme. ✓ le paludisme : « sélection positive sur HbS, négative sur HbA » ; ✗ l'inverse ; ✗ négative sur les deux. Après : le corrigé, puis notre explication : les porteurs échappent mieux aux deux maladies ; c'est la réponse à `bac2-conclure`.
**28. `bac-redige`, R** · SVT 2022 R, exercice 3, question 5 (1,25), souris et chats. Barème du corrigé : 0,5 + 0,5 + 0,25 ; le partage en cinq lignes de 0,25 est le nôtre, et l'écran le dit. Le maillon « reproduction », juste, n'est pas demandé par ce corrigé.

### Partie 9. Bilan
**29. `fin`** : cinq lignes, puis « piège → exercice ».

## 5. Conceptions → étape

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | La mutation vient parce qu'on en a besoin, ou le milieu la crée | `velours` | `chaine`, `rappel`, `goulot`, `atoll` | G1, G2 |
| C2 | L'individu s'adapte et transmet | `rappel` | `chaine` | G2 |
| C3 | La mutation seule déplace vite les fréquences | `seule` | | G1 |
| C4 | Un caractère est bon ou mauvais en soi | `phalene` | | G8 |
| C5 | Le tri porte sur les phénotypes, donc pas sur les allèles | `reproducteurs` | `recessif` | G5 |
| C6 | Dérive prise pour sélection, ou l'inverse | `distinguer` | `atoll`, `fondateurs`, `bac-addo` | G1, G6 |
| C7 | Un allèle récessif défavorable disparaît vite | `recessif` | `reproducteurs` | G5 |
| C8 | Une petite population reste à l'équilibre ; la dérive n'existe que chez les petites | `derive`, `taille` | | G6 |
| C9 | L'effectif revenu, la diversité revient | `goulot` | | G7 |
| C10 | Effet fondateur pris pour une migration | `fondateurs` | | G1 |
| C11 | Une migration à sens unique mène à la moyenne | `migration` | | G4 |
| C12 | Se ressembler, ou avoir un petit, suffit | `espece` | `definition` | G9 |
| C13 | Décrire et expliquer confondus ; description sans valeurs | `bac-decrire` | `seul-decrire` | G3 |
| C14 | La cause dans le milieu donnée comme facteur | `bac-addo` | | G1, G8 |

## 6. Au bac

**Les gestes d'écriture** : décrire (sens, dates, valeurs) ; expliquer (une chaîne par phénotype, dans chaque milieu, la reproduction jamais oubliée) ; déduire (un des quatre noms, pas la cause dans le milieu). Ce sont nos conseils : aucun corrigé lu ne dit qu'une erreur est sanctionnée.

**Les 18 questions de banque renvoyées jusqu'ici à l'ancienne leçon** : où elles sont travaillées.

| Question | Travaillée dans |
|---|---|
| SM-A 2023 N, q2 (léopards) | `phalene`, `chaine` ; G8 |
| SM-A 2023 R, 1-a, 1-b, 2-a, 2-b, 4 | `bac-decrire`, `bac-chaine`, `bac-addo` ; 2-a : G3 |
| SM-A 2022 R, II-2, II-3, II-4, III-c | `fixation` ; `migration` et G1 ; `fondateurs` et G1 ; `velours` et G1 |
| SM-A 2026 N, 4 et 5 | `seul-synthese` ; 4 : la lecture du tableau, G3 |
| SVT 2022 N, q4, q5 | `seul-decrire`, `seul-chaine` |
| SVT 2022 R, q4, q5 | `bac-redige` ; G3 |
| SVT 2016 N, q5, q6 | G3, G8 |

## 7. Exercices générés (`exercices/evolution-populations.js`)

| Gabarit | Niv. | Capacité (svt / sma) | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `quel-facteur` | 1 | 4.2.2 / 2.2.5 | Deux situations écrites à la main, un indice sûr dans chacune ; puis un item de SM-A 2022 R (II-3, II-4, III-c), mot pour mot | les autres facteurs ; C14, C1, C10 |
| G2 `chaine-a-completer` | 2 | 4.2.1 / 2.2.4 | Des chaînes de cas d'étude : le maillon retiré, puis la chaîne de l'autre phénotype. **Ni souris ni chats** | C1, C2 ; reproduction sautée |
| G3 `decrire-ou-expliquer` | 1 | 4.2.2 / 2.2.5 | Un tableau de trois dates : la description complète ; une comparaison à saisir ; décrire ou expliquer | C13 ; sens sans valeur ; étape sautée |
| G4 `ile-et-continent` | 2 | 4.2.1 / 2.2.4 | f après une génération, puis la valeur approchée au bout de très longtemps. « Pour aller plus loin » : aucun sujet lu ne le demande | C11 ; parts inversées |
| G5 `recessif-cache` | 2 | 4.2.1 / 2.2.4 | Des effectifs de génotypes ; les b//b ne se reproduisent pas : f(b) avant, puis chez les reproducteurs | C5, C7 ; ancien total ; individus comptés |
| G6 `lire-des-traces` | 2 | 4.2.1 / 2.2.4 | Des tracés calculés : le plus petit effectif, dérive ou sélection | C6, C8 |
| G7 `goulot` | 2 | 4.2.1 / 2.2.4 | n survivants génotypés : fréquence après, allèle perdu ou non, ce qui peut le ramener | C9 ; individus comptés |
| G8 `type-bac` | 3 | 4.2.2 / 2.2.5 | SVT 2016 N (température), SM-A 2023 N (léopards), et un cas de dérive d'étude : décrire, expliquer, nommer | C4, C6, C14 |
| G9 `espece-ou-population` | 1 | 4.3.1 / 2.2.6 | Des cas d'étude : même espèce, même population ; puis la définition | C12 ; « fertile » oublié |

**Rejets** : un leurre égal à la réponse ou à un autre leurre ; dans G4, un écart île-continent sous 0,3 ; dans G6, des tracés où les deux lectures se défendent ; dans G7, une fréquence inchangée.

## 8. Sources, et ce qui n'est pas vérifié

**Calculs refaits par script** : ln 2 ÷ 10⁻⁵ = 69 314 ; 42 ÷ 182 = 0,231 ; q après dix générations 0,075 ; écart type à dix générations 0,217 (N = 20) et 0,032 (N = 1 000) ; 0,99⁴⁰ = 0,669 ; île : 0,27, puis 0,656 ; (1/40)² = 1/1 600 ; √0,05 = 0,22 et √0,10 = 0,32.

- Pingelap [S] : typhon de 1775, une vingtaine de survivants ([Pingelap](https://en.wikipedia.org/wiki/Pingelap)) ; près de 10 % là, environ 5 % et 1 sur 30 000 dans le monde dans [Achromatopsia](https://en.wikipedia.org/wiki/Achromatopsia). Le nombre de porteurs n'est pas connu de nous : « Supposons ».
- Lederberg, 1952 : référence [V] ([J Bacteriol 63, 399-406](https://pmc.ncbi.nlm.nih.gov/articles/PMC169282/)), texte intégral non lu. Velours et motif des colonies conservé [S] ([Replica plating](https://en.wikipedia.org/wiki/Replica_plating)). **Laissés hors de la leçon** : le nom de l'antibiotique et le nombre de boîtes ; l'écran dit que les trois boîtes sont un schéma.
- Phalène [S] : Kettlewell, Birmingham et Dorset ; Majerus, 2012 ([Peppered moth evolution](https://en.wikipedia.org/wiki/Peppered_moth_evolution)). Aucun pourcentage à l'écran.
- Mulet [S] : 64, 62 et 63 chromosomes, de rares naissances rapportées ([Mule](https://en.wikipedia.org/wiki/Mule)).
- **Critères de l'espèce** [S] : « Critère morphologique. Critères écologiques. Critères physiologiques. Critères d'interfécondité et la descendance féconde. Représente le critère le plus important », cours marocain de 2ᵉ Bac ([svt20](https://www.svt20.com/chapters/2-bac/unit-4/gntique-des-populations)), lu le 25 décembre. Aucun manuel officiel n'a été vu.
- **Laissés hors de la leçon**, faute de source : les races de chiens, les loups, les chiffres d'Allison (1954).

**Ce que la leçon ne tranche pas**
- **SM-A 2022 R, II-3** : le corrigé retient b, pas c. À très long terme, le modèle rapproche pourtant l'île du continent. L'écran de `migration` le dit.
- **SM-A 2026 N** : le document 2 donne « Environ 0.63 » pour HbS en Afrique équatoriale, le document 3 donne 0,19 : l'écart est dans le sujet, `seul-synthese` ne cite pas 0.63. Le corrigé écrit « les individus portant l'allèle HbS » pour l'effet de la drépanocytose ; l'énoncé vise les HbS//HbS.

**Dans `pilotes.ts`** : `{ cle: "evolution-populations", matiere: "svt", chapitre: "genetique-populations", titre: "Ce qui fait varier une population", filieres: ["svt", "sm-a"] }`, après `genetique-populations`.

**Fiches** : `mutation`, `selection-naturelle`, `derive-genetique`, `goulot`, `effet-fondateur`, `migration`, `espece`, `structure-genetique`, `phalene`, `population`, `pool-genique`.

## 9. Les critiques, et ce qu'on en a fait

**Suivi (pédagogie)** : ordre B11 ; retour neutre à l'énigme ; titres de partie sans la réponse ; `phenotype` remplacée par un calcul ; `tirage` devenu une suite de générations ; `taille` et `seule` changées en paris ; `goulot` avec des allèles rares ; `atoll` ajoutée, l'énigme n'étant pas résolue par 1/40 ; `espece` et `criteres` réunies ; `mutation`, `seul-nommer`, `seul-lent`, `seul-paludisme` retirées ou fondues ; `fondateurs` après `migration` ; un indice par erreur ; retours qui renvoient à ce qu'on a vu.
**Suivi (bac)** : `bac-redige` ; question 5 de 2026 N citée ; modèle de `bac-decrire` complet ; avertissement sur II-3 à l'écran ; une chaîne par phénotype ; mots des corrigés ; valeurs retirées de `seul-decrire` ; fréquence par filière ; phrase sur la chasse d'Addo supprimée.
**Laissé, avec la raison**
- Saisir 0,27 dans `migration`, et les deux lectures de `seul-decrire` : aucun sujet lu ne demande ce premier calcul (il est dans G4), et le verbe du second est « Décrivez », pas « calculez ».
- « Écris la définition de l'espèce de mémoire » : l'étape rédigée existe déjà ; G9 fait compléter la définition.
- La dérive n'est jamais rédigée par l'élève : une seule réponse rédigée par leçon (`reponse-ecrite.md`).

**Après l'écriture (relectures science, exercices, navigateur)** : la règle de `savoir` nomme les quatre facteurs au lieu de dire que toute condition manquante change f(B), ce qui est faux pour des unions non au hasard ; `atoll` et `fin` disent « a pu », pas « a fait » ; la courbe de Pingelap est annoncée comme un calcul ; les chaînes et les tableaux du bac portent des mots courts dans la scène, qui rétrécit au téléphone, et ceux du corrigé dans le panneau ; le tirage se recommence.
