# Spec v3 : la réponse immunitaire spécifique (`immunite-reponse`, SVT, filière SVT)

> **Statut : plan à relire avant d'écrire.** Leçon 2 sur 3 du domaine 5 (découpage et raisons : [`immunite-soi`](immunite-soi.md), §0). Avant : `immunite-soi`, **prérequis strict**. Après : [`immunite-aides`](immunite-aides.md). Fiche : bible I3.
> Étiquettes et légende des tableaux : celles d'`immunite-soi`.
>
> **37 étapes**, le rappel en 16ᵉ (43 %), 9 gabarits. **Aucune scène d'un type nouveau** (§3). C'est la leçon la plus rentable du domaine : 8 des 9 exercices transcrits de Partie II y sont.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| Capacité | Libellé | Étapes | Gabarits |
|---|---|---|---|
| 5.2.3 | « Exploiter, en appliquant une démarche scientifique, les données de l'observation et de l'expérimentation en relation avec les étapes et les mécanismes de la réponse immunitaire spécifique ; » | 3 à 15, 27 à 32 | 1 à 5, 8 |
| 5.2.4 | « Appliquer le raisonnement scientifique (formuler un problème, proposer et éprouver / vérifier une hypothèse, proposer un protocole expérimental…) à des données liées à la réponse immunitaire ; » | 19, 34, 35 | 7 |
| 5.2.5 | « Montrer / Mettre en évidence le rôle de la coopération cellulaire dans la réponse immunitaire spécifique à partir de l'exploitation des données de l'observation et de l'expérimentation ; » | 20 à 26 | 6 |
| 5.2.6 | « Représenter graphiquement les manifestations et les mécanismes de la réponse immunitaire ; » | 7, 14, 33 | 9 |
| 5.2.7 | « Réaliser un schéma de synthèse résumant les étapes de la réponse immunitaire. » | 33 | 9 |

Connaissances : les deux médiations, leurs éléments et leurs mécanismes ; « (spécificité et mémoire immunitaire) » ; organes ; « Origine des cellules immunitaires et lieux de maturation des lymphocytes » ; « (l'induction, l'amplification et la phase effectrice) » ; « La coopération cellulaire. »

### 1.2 Ce que l'ancien contenu n'enseignait pas, et pourquoi c'est ici

| Point | Raison de le traiter | Étapes |
|---|---|---|
| Interleukines | cadre : « La coopération cellulaire » ; sujets 2022 R, 2023 R, 2025 N (et IFN-γ, 2024 R) | 23 à 26, 35 |
| Perforine et granzymes | cadre : « mécanismes » ; sujets 2016 N, 2019 N, 2022 N, 2024 R, 2025 N | 14, 35 |
| Transfert de lymphocytes | la preuve expérimentale de 5.2.5 et de la mémoire ; sujets 2017 R, 2022 R, 2024 N | 20, 21, 28, 31 |
| Organes et maturation | cadre, mot pour mot ; sujets 2022 R (thymus), 2026 N (II. 1) | 17, 18 |

### 1.3 Hors de cette leçon
- Classes d'anticorps (sauf IgE, leçon 3), recombinaison des gènes d'anticorps, sélection dans le thymus, cellules NK, Th1 et Th2 : ni cadre, ni sujets transcrits.
- « Sélection clonale » : le mot n'est pas dans le cadre. L'idée sert à comprendre la spécificité (étape 6) ; le nom et Burnet vont dans une fiche marquée **enrichissement**.
- Vaccin, VIH, allergie : leçon 3.

### 1.4 Ce que l'élève sait déjà
Leçon 1 : CMH I et II, peptide, soi modifié, macrophage qui montre un morceau, complément, comparer puis déduire. `mitose-adn` : une cellule donne deux cellules identiques.

## 2. L'énigme et la chaîne des idées

**L'énigme (`avance-pari`).** Un chimiste fabrique une molécule qui n'existe pas dans la nature. On l'attache à une protéine et on l'injecte à un lapin. Quelques jours plus tard, le lapin a des anticorps qui s'y ajustent. **D'où vient leur forme ?** L'hypothèse du
moule a été défendue par des savants : le pari est honnête. Réponse à l'étape 6, reprise à l'étape 36.

**Le fil : « l'antigène ne fabrique pas la bonne cellule, il la trouve. Ensuite, elle se multiplie, si on l'aide. »**

1. Un plasmocyte ne vise qu'un antigène → 2. la bonne cellule existait déjà ; l'antigène la choisit, elle se multiplie, elle se transforme → 3. un anticorps se fixe et bloque, il ne tue pas → 4. il n'entre pas dans les cellules → 5. pour les cellules infectées, un
autre lymphocyte lit le CMH et le peptide, puis perce → **pause, rappel** → 6. ces deux familles naissent au même endroit et mûrissent dans deux organes → 7. sans thymus, les anticorps manquent aussi : pourquoi ? → 8. les LT4 envoient des messagers aux LB et aux LT8 →
9. après la victoire, des lymphocytes restent : la mémoire → 10. le bac.

## 3. Les scènes

**Figure-clé : le lymphocyte choisi.** Scène `boites` (copie de `genie-genetique-scenes-b.js` : une grille de cellules dont une part est triée), **jeu nouveau `clones`** : 24 lymphocytes, chacun avec un récepteur d'une forme parmi huit. Modèle : « en vrai, des millions de formes ».

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `avance-pari` | une molécule injectée, la grille est masquée par « ? » |
| 2 | `nossal-lire` | quatre puits, un plasmocyte par puits, bactéries A |
| 3 | `nossal-pari` | bactéries B ajoutées dans 2 et 4 ; `reveal` : A arrêtées, B mobiles |
| 4 | `clones` | la grille se découvre ; `reveal` : un seul récepteur s'ajuste |
| 5 | `phases` | la cellule choisie se divise, puis ses copies changent d'aspect |
| 6 | `deuxieme-pari` | l'antigène revient ; `reveal` : le groupe de départ est plus grand |
| 7 | `transfert-pari` | ce groupe est passé à une autre souris |
| 8 | `retour` | la grille avant l'injection, l'élève touche la bonne case |

**Paris dans la figure** : 1, 3 et 6.

| Autre scène | Copiée de | Sert à |
|---|---|---|
| `cellule`, jeu `montre` et jeu `perce` | `immunite-soi`, elle-même copie de `genie-genetique-scenes-a.js` | 1, 9 à 11, 13, 14, 24 |
| `table` | `eaux-scenes-a.js` | 12, 18, 21, 22, 31 |
| `flacons` | `eaux-scenes-a.js` | 20 (sérum et GRM), 23, 30 |
| `courbe` | `eaux-scenes-c.js` ; axe en puissances de 10 comme le document 3 de 2022 R | 25, 27, 32 |
| `barres` | `eaux-scenes-c.js` | 28, 29 |
| `schema` (blocs et flèches) | `dechets-scenes-b.js` | 8, 17, 26, 33, 35 |
| `bac`, `end` | `eaux-scenes-c.js` | 5, 29 à 35, 37 |

**Repli.** L'anticorps en Y (étape 8) est un tracé simple posé dans `schema` : quatre traits à nommer. Une molécule en volume serait un type nouveau : écartée. Si le jeu `perce` coûte trop, l'étape 14 se joue en étiquettes à ranger, sans figure : elle ne perd pas l'idée.

## 4. Les étapes

`BEATS` : 0 « Une molécule jamais vue » (1, 2) · 1 « Un puits, une cellule » (3 à 7) · 2 « Ce que fait un anticorps » (8 à 11) · 3 « À l'intérieur des cellules » (12 à 16) · 4 « Sans thymus » (17 à 26) · 5 « Le même virus, deux fois » (27 à 29) · 6 « Au bac : à toi » (30 à 35) · 7 « Bilan » (36, 37).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| 1 | `sav-cmh` V | Un macrophage a digéré une bactérie. « Il en montre un morceau… » | ✓ sur son CMH de classe II · ✗ sur le CMH de la bactérie (+1) · ✗ dans le sang, sans support (+1) |
| 2 | `avance-pari` P | L'énigme du §2. « La forme de ces anticorps… » | ✗ « est moulée sur la molécule injectée » (MOULE) · « existait avant l'injection » · ✗ « est la même pour tous les intrus » (UNI). `apres` : une expérience va trancher |
| 3 | `nossal-lire` Q | 2023 R, exercice 4 : l'expérience de Nossal, un seul plasmocyte par puits, les mêmes bactéries A. Elles sont immobiles dans 2 et 4, mobiles dans 1 et 3. « Ce qui diffère entre les puits : » | ✓ le plasmocyte qu'on y a placé · ✗ la souche qu'on y a versée (+2) · ✗ le nombre de plasmocytes placés (+2). `apres` : sans contact, une substance agit : des **anticorps** ; réponse à médiation humorale (0,25 pt) |
| 4 | `nossal-pari` P | On ajoute des bactéries B dans les puits 2 et 4. Mêmes flagelles, autre antigène. « Les bactéries B vont… » | ✗ « s'arrêter : les anticorps sont déjà là » (UNI) · « nager : ces anticorps visent A » · ✗ « nager : les anticorps sont tous usés » (UNI). `apres` : **spécificité** |
| 5 | `nossal-copie` M | Question 2 du sujet : « **Décrivez** les résultats de la figure b du document 2 et **dégagez** la caractéristique de la réponse immunitaire mise en évidence. **Justifiez** votre réponse. (1pt) » L'élève range description, caractéristique, justification ; un intrus : « donc les anticorps tuent les bactéries A » (ACD) | corrigé : 0,5 + 0,5 ; dire « immobiles », pas « mortes » |
| 6 | `clones` Q | La grille : chaque lymphocyte porte un seul type de récepteur. L'antigène arrive. « L'antigène… » | ✓ choisit une cellule déjà prête · ✗ donne sa forme à un récepteur (MOULE) · ✗ réveille toutes les cellules (UNI). `apres` : verdict du pari 2 : le lapin avait déjà la bonne cellule, parmi des millions |
| 7 | `phases` M | Trois noms, trois images à ranger : **induction** (l'antigène est reconnu), **amplification** (la cellule se multiplie), **phase effectrice** (les plasmocytes sécrètent) ; deux étiquettes : « LB », « plasmocyte » | `apres` : c'est pourquoi une première réponse prend des jours |
| 8 | `y` M, Q | L'anticorps à nommer : deux chaînes lourdes, deux légères (2024 N, III. 4 ; 0,5 pt), deux sites. « Ses deux sites se fixent… » | ✓ au même type d'antigène · ✗ à deux types d'antigènes (UNI) · ✗ à l'antigène et au plasmocyte (+3). `apres` : l'autre bout est reconnu par les phagocytes |
| 9 | `tube-pari` P | Un tube : des virus, et les anticorps qui les visent. Rien d'autre, aucune cellule. « Une heure après, les virus sont… » | ✗ « percés par les anticorps » (ACD) · « entiers, couverts d'anticorps » · ✗ « entiers, sans rien à leur surface » (+3, « il faut une cellule pour que l'anticorps se fixe »). `apres` : **complexe immun** (2017 N, I. 1 ; 2026 N, II. 3) ; il faut un phagocyte, ou le complément, pour finir |
| 10 | `neutraliser` Q | 2022 N, document 2 : l'hémagglutinine permet au virus de se fixer à la cellule. Des anticorps la couvrent. « Le virus couvert ne peut plus… » | ✓ se fixer à la cellule cible · ✗ quitter la cellule infectée (+4) · ✗ garder son enveloppe entière (ACD). `apres` : **neutralisation** ; la chaîne du corrigé, 0,5 pt |
| 11 | `limite-pari` P | Un virus est entré dans des cellules. On verse beaucoup d'anticorps contre lui. « Les cellules déjà infectées… » | ✗ « guérissent : les anticorps y entrent » (ACIN) · « continuent à fabriquer des virus » · ✗ « éclatent : les anticorps les percent » (ACD). `apres` : les anticorps restent dehors, dans le sang et les liquides |
| 12 | `lyse-lire` Q | 2022 N, document 3 : le tableau de lyse. « Pour montrer que les Tc visent un virus précis, on compare… » | quatre options croisées : ✓ avec les Tc contre A, les cellules A et B · ✗ avec les Tc contre A, les cellules A et saines (+2 : montre l'infection, pas le virus précis) · ✗ avec les Tc sains, les cellules A et B (+2) · ✗ avec les Tc sains, les cellules A et saines (+2). `apres` : les trois conditions du corrigé, 3 × 0,25 pt ; mots **LT8** et **LTc** |
| 13 | `souche-pari` P | Sous le tableau : « NB : les souris origine des cellules dermiques et celles origine des Tc sont de même souche. » Et si la cellule infectée par A venait d'une autre souche ? « Les Tc contre A… » | ✗ « la tuent : c'est le même virus » (MONO) · « la laissent : c'est un autre CMH » · ✗ « la laissent : il leur faut un anticorps » (LBLT). `apres` : le récepteur T lit le peptide **et** le CMH : **double reconnaissance** ; CD8 va avec CMH I (2017 N, I. 4) |
| 14 | `perce` M | Le mécanisme à ranger, d'après le document 4 : reconnaissance ; libération des perforines et des granzymes ; pores dans la membrane ; entrée des granzymes ; mort programmée (apoptose). Intrus : « le LTc avale la cellule » ; « un anticorps ouvre la membrane » | corrigé 2022 N, 3. b : 3 × 0,25 pt ; médiation **cellulaire** |
| 15 | `deux-voies` Q | Une toxine circule dans le sang. Un virus se copie dans les poumons, à l'intérieur des cellules. « Ce qui agit le mieux : » | ✓ anticorps sur l'une, LTc sur l'autre · ✗ LTc sur l'une, anticorps sur l'autre (LBLT) · ✗ LTc sur l'une, LTc sur l'autre (LBLT). `apres` : contre un virus, les deux voies servent, à deux moments |
| 16 | `rappel` V, pause | Un malade fabrique de bons anticorps, mais ses LT8 ne marchent pas. « Il se défend mal surtout contre… » | ✓ un virus qui se copie dans ses cellules · ✗ une bactérie qui vit entre ses cellules (LBLT) · ✗ une toxine qui circule dans son sang (LBLT). **16/37, 43 %** |
| 17 | `thymus-pari` P, histoire | Vers 1961, Miller retire le **thymus** à des souris nouveau-nées. Plus tard, il leur greffe un tissu étranger. « Le greffon est… » | ✗ « rejeté : les anticorps suffisent » (THY) · « gardé : il manque des lymphocytes T » · ✗ « gardé : il manque tous les globules blancs » (THY). `apres` : les autres sont là ; T comme thymus |
| 18 | `organes` M | Deux lignes à compléter : tous les lymphocytes **naissent** dans la moelle osseuse ; les LB y **mûrissent**, les LT mûrissent dans le thymus ; ils **rencontrent** l'antigène dans les ganglions et la rate | 2026 N, II. 1 : « La moelle osseuse et le thymus. » (0,5 pt) ; mots « centraux » et « périphériques » (THY) |
| 19 | `probleme` Q | 2022 R, exercice 4 : le syndrome de Di George. Aucun lymphocyte T, un taux normal de LB, peu d'anticorps. « Le problème à résoudre : » | ✓ pourquoi si peu d'anticorps, avec des LB normaux ? · ✗ pourquoi si peu de LT, avec un thymus anormal ? (+5) · ✗ comment soigner les LB, qui sont trop peu nombreux ? (+5). `apres` : un problème naît de deux faits qui semblent se contredire |
| 20 | `lots-pari` P | Trois lots de souris sans lymphocytes. On leur injecte un antigène, des GRM (globules rouges de mouton). Le lot 1 a reçu des LB seuls. « Son sérum… » | ✗ « agglutine les GRM : les LB font les anticorps » (SEULB) · « n'agglutine pas les GRM : il manque quelque chose » · ✗ « agglutine un peu les GRM : la moitié suffit » (SEULB). `apres` : le document 1 se découvre, lot par lot |
| 21 | `bac22-cooperer` modèle, Q | 1. a : « A partir des données du document 1, **montrez** que la réponse immunitaire nécessite une coopération cellulaire. (0,5 pt) » « Premier geste : » | ✓ comparer les lots 1, 2 et 3 · ✗ comparer les lots 3 et 4 (+2) · ✗ comparer les lots 1 et 4 (+2). `apres` : la réponse rédigée |
| 22 | `bac22-nature` Q, modèle | 1. b, nature de la réponse, à justifier. « Elle est humorale, car… » | ✓ des anticorps du sérum agglutinent les GRM · ✗ des LB et des LT ont été injectés ensemble (+6) · ✗ des lots de souris ont été irradiés avant (+6). `apres` : 0,25 + 0,25 |
| 23 | `messager-pari` P | On cultive des LT avec un antigène, puis on retire les cellules. Le liquide seul est versé sur d'autres lymphocytes, déjà activés, qui ne se divisent pas. « Ces lymphocytes… » | ✗ « ne changent pas : il faut un contact » (CONT) · « se mettent à se multiplier » · ✗ « meurent : le liquide contient des perforines » (LBLT). `apres` : 2022 R, document 2, et Morgan et Ruscetti (2023 R) ; le liquide porte des messagers : les **interleukines** |
| 24 | `lt4` Q | Un **LT4** rencontre une bactérie entière, libre dans la lymphe. « Que fait-il ? » | ✓ il l'ignore : il lit un peptide sur un CMH II · ✗ il la tue : il libère des perforines (LT4T) · ✗ il s'active : il a reconnu son antigène (LT4D). `apres` : 2026 N, III. 2 : faux ; le macrophage lui présente, il s'active, puis il aide les LB **et** les LT8 |
| 25 | `bac22-courbe` Q, modèle | 3. a : document 3, axe en puissances de 10. « Le nombre de plasmocytes… » | ✓ reste bas jusqu'à 10, puis augmente · ✗ augmente dès la première dose ajoutée (+7) · ✗ augmente, puis reste stable après 10³ (+7). `apres` : 0,25 + 0,25 ; sur cet axe, un pas égale dix fois plus |
| 26 | `bac22-chaine` M, modèle | 3. b (1 pt) : la chaîne à construire, puis à lire à voix basse. Intrus : « pas de LB » ; « les LB passent dans le thymus » (THY) | corrigé : thymus anormal → pas de maturation des LT, pas d'interleukines → pas de plasmocytes → peu d'anticorps → infections. **L'énigme de l'étape 19 est refermée.** `apres` : ni LTc non plus, d'où les virus |
| 27 | `deuxieme-pari` P | 2017 R : une souris a guéri d'une grippe. Le même virus revient. « Cette fois, sa réponse sera… » | ✗ « la même : tout recommence à zéro » (OUBLI) · « plus rapide et plus forte » · ✗ « plus faible : elle a déjà servi » (OUBLI). `apres` : les deux figures ; virus presque nul vers 6 jours au lieu de 12 ; LTc 4900 au lieu de 500 |
| 28 | `transfert-pari` P | La souris 1 a vu la toxine du choléra il y a un an. On prend ses lymphocytes, sans son sérum, pour la souris 2. La souris 4 reçoit ceux d'une souris neuve. Puis toxine pour les deux. « La souris 2 fait… » | ✗ « autant d'anticorps que la souris 4 » (MEMAC) · « bien plus d'anticorps que la souris 4 » · ✗ « moins d'anticorps que la souris 4 » (OUBLI). `apres` : la mémoire est dans des **lymphocytes** (2017 N, I. 3) |
| 29 | `bac17-copie` F | Question 3 : « **Comparez** les résultats de l'expérience et **déduisez** les cellules responsables de la mémoire immunitaire. (0,75 pts) » | corrigé : 3 × 0,25 ; barres lues : environ 23 et 2,5 UA (corrigé : 22 et 2) ; une comparaison porte les deux nombres |
| 30 | `seul24-test` Q | 2024 N, exercice 4, documents 1 et 2 : la streptolysine O fait éclater les globules rouges ; les ASLO la bloquent. Sérum A : liquide rouge. Sérum B : incolore. « Est infecté : » | ✓ B : son sérum bloque la toxine · ✗ B : son sérum contient la toxine (SERO) · ✗ A : ses globules rouges ont éclaté (SERO). `apres` : les globules et la toxine sont **ajoutés** ; puis l'élève écrit la chaîne (1 pt) |
| 31 | `seul24-lots` F | Question 2, document 3 : décrire les quatre lots, déterminer les conditions | corrigé : 0,5 + 0,5 ; deux conditions, dont **le contact avec l'antigène**, souvent absente si on ne lit que les seringues de lymphocytes |
| 32 | `seul24-courbes` M | Question 3. a : trois maxima à placer (LB peu après le jour 7 ; plasmocytes, jours 12 à 18 ; anticorps, jours 14 à 18), puis la phrase de relation | corrigé : 0,75 pt ; l'ordre des courbes donne l'ordre des causes, il ne le prouve pas seul : les lots, oui |
| 33 | `seul24-schema` M | Question 3. b : « **Réalisez** un schéma de synthèse montrant comment les lymphocytes T et B interviennent dans la réaction immunitaire contre les bactéries streptocoques. (1,25 pts) » Blocs et flèches à placer | les six cadres du corrigé et la flèche « Neutralisation » qui revient sur la toxine ; `apres` : ajouter soi-même macrophage et interleukines, en plus du corrigé |
| 34 | `hypothese` Q | 2024 R, exercice 4 : après injection de THC, la tumeur se développe ; chez le témoin, elle régresse. « Une hypothèse : » | ✓ le THC affaiblit la défense contre la tumeur · ✗ la tumeur du lot 2 devient plus grosse (+8) · ✗ le THC a un effet sur les souris du lot 2 (+8). `apres` : une hypothèse dit une **cause** qu'on peut tester ; 0,5 pt |
| 35 | `verifier` M | Question 4 (1,25 pts) : la chaîne à compléter, avec IFN-γ, T8, Tc, perforines ; puis la phrase de vérification | corrigé : 1 pt + 0,25 pt ; « L'hypothèse est vérifiée : … » (LT4T : les LT4 n'agissent que par leurs messagers) |
| 36 | `retour` Q | Le lapin de l'étape 2, une minute avant l'injection. « Contre la molécule du chimiste, il a… » | ✓ quelques LB adaptés, aucun anticorps · ✗ aucun LB adapté, aucun anticorps (MOULE) · ✗ aucun LB adapté, quelques anticorps (MOULE) |
| 37 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège | |

Modèle commenté : 19 à 26 (2022 R, tout l'exercice). Complété par l'élève : 30 à 33 (2024 N, tout l'exercice), puis 34 et 35 (2024 R, questions 1 et 4).
**Attention à l'écriture** : l'étape 19 cite l'énoncé 2022 R (« absence complète de lymphocytes T circulant ») ; elle vient après le pari 17, qui ne doit donc pas parler de Di George.

## 5. Conceptions → étapes (B5)

`def.` = `mc.svt.svt_moyens_defense.` ; « + » : ajoutées ici, à valider par un enseignant.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| MOULE (+) | l'antigène façonne l'anticorps | **`avance-pari`** (6, 36) |
| UNI (+) | un anticorps, ou un lymphocyte, vise tout | **`nossal-pari`** (6, 8) |
| ACD (`def.anticorps-detruisent-directement`) | l'anticorps perce, digère, tue | **`tube-pari`** (5, 10, 11) |
| ACIN (`def.portee-des-anticorps-mal-situee`) | l'anticorps agit dans la cellule | **`limite-pari`** |
| LBLT (`def.confond-lb-lt`) | LB et LT font le même travail | **`deux-voies`** (13, 16, 23) |
| MONO (+) | le LTc ne lit que le virus | **`souche-pari`** |
| THY (bible I3) | le thymus fait les LB, ou ne sert à rien | **`thymus-pari`** (18, 26) |
| SEULB (+) | les LB suffisent aux anticorps | **`lots-pari`** |
| CONT (+) | coopérer demande toujours un contact | **`messager-pari`** |
| LT4T (bible I3) | les LT4 tuent les cellules infectées | **`lt4`** (35) |
| LT4D (bible I3) | les LT4 reconnaissent l'antigène seul | **`lt4`** |
| MEMAC (bible I3) | la mémoire, ce sont des anticorps qui restent | **`transfert-pari`** |
| OUBLI (+) | la seconde réponse ressemble à la première, ou s'use | **`deuxieme-pari`** (28) |
| SERO (+) | un test qui réagit prouve la toxine, pas les anticorps | **`seul24-test`** |
| +1 à +8 | support oublié ; mauvaise paire comparée ; rôle des bouts de l'anticorps ; sens de la neutralisation ; faux problème ; justification à côté ; axe en puissances de 10 ; hypothèse qui répète le résultat | 1 ; **`lyse-lire`** (3, 21) ; 8, 9 ; 10 ; **`probleme`** ; **`bac22-nature`** ; **`bac22-courbe`** ; **`hypothese`** |

## 6. Au bac (B6)

| Sujet | Rôle | Valeurs lues |
|---|---|---|
| 2022 R, exercice 4 (3 pts) | exemple commenté : 19 à 26 | plasmocytes ≈ 50, 50, 105, 710, 1010 pour 0, 10, 10², 10³, 10⁴ UI/L |
| 2024 N, exercice 4 (4 pts) | complété : 30 à 33 | LB ≈ 14 000 peu après le jour 7 ; plasmocytes ≈ 14 000, jours 12 à 18 ; ASLO > 3000 UA, jours 14 à 18 |
| 2024 R, exercice 4 (4 pts) | questions 1 et 4 : 34, 35 ; question 2 : gabarit 7 (question 3 : exemple commenté de `immunite-soi`) | 3400 à 20 700 contre 1900 à 11 000 ; IFN-γ 190 et 37,3 contre 73,2 et 21,1 |
| 2023 R, exercice 4 (3 pts) | questions 1, 2 : 3 à 5 ; question 3 : 23 et gabarit 6 | figure |
| 2022 N, exercice 3 (3 pts) | questions 2, 3 : 10, 12 à 14 ; question 1 : gabarit 8 | tableau de lyse |
| 2017 R, exercice 3 (3 pts) | questions 2, 3 : 27 à 29 ; questions 1, 4 : gabarits 8 et 4 | §4, étapes 27 à 29 |
| 2016 N, exercice 4 (3 pts) | question 1, déduction (« médiation humorale », 0,25 pt), questions 2, 3 : gabarits 8 et 3 | LTc 7, 15, 22, 80, 125, 280, 135 (×10³) |
| 2025 N, exercice 4 (3 pts) | questions 2, 3 : gabarits 8 et 5 ; question 1 : leçon 1 | milieu 1 : 100, 78, 45, 30, 9 ; milieu 2 : 99 à 100 |
| Partie I | 2017 N : I. 1, I. 3, I. 4, III. b ; 2024 N : III. 4 ; 2026 N : II. 1, II. 2, II. 3, III. 2, III. 3, IV | dans le fil et gabarit 9 |

Barème de 3. a et 3. b de 2024 N : le corrigé ne donne pas le détail ; écrire « total du sujet, détail indicatif ».
Verbes travaillés : décrire (31), comparer (29), montrer que (21), déduire et justifier (22), expliquer par une chaîne (26, 35), formuler un problème (19), une hypothèse (34), vérifier (35), réaliser un schéma (33).

## 7. Exercices générés (`exercices/immunite-reponse.js`)

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `rep-puits` | E, 1 | n puits, une cellule chacun, deux souches : tableau tiré ; la caractéristique, la preuve, la souche visée par chaque puits | 5.2.3 | UNI, +2 |
| 2 | `rep-phases` | R, 1 | étapes de l'une des deux voies mélangées ; ou le nom de la phase ; ou l'organe où elle a lieu | 5.2.3 | THY, LBLT |
| 3 | `rep-anticorps` | R, 2 | une cible tirée (toxine, virus libre, virus entré, bactérie) : l'anticorps agit-il, comment ; forme 2016 N, question 3 | 5.2.3 | ACD, ACIN |
| 4 | `rep-lyse` | E, 2 | tableau de lyse, 3 × 3 (2017 R) ou avec souche tirée : cases à prédire, conditions, caractéristique | 5.2.3 | MONO, UNI, +2 |
| 5 | `rep-ltc` | R, 1 | mécanisme à compléter (récepteur T, CD8, CMH I, perforine, granzyme, apoptose) ; un maillon tiré est bloqué : ce qui manque ensuite | 5.2.3 | LT4T, ACD |
| 6 | `rep-lots` | E, 3 | lots irradiés, transferts tirés (LB, LT, les deux, antigène ou non, liquide de culture) : anticorps ou non ; condition ; phrase « montrez que » | 5.2.5 | SEULB, CONT, +2, antigène oublié |
| 7 | `rep-hypothese` | E, 3 | un facteur tiré (forme 2024 R, valeurs du sujet ou tirées avec le même sens) : hypothèse, comparaison chiffrée, « l'hypothèse est vérifiée » ou « rejetée » (un tirage sur trois la contredit) | 5.2.4 | +8, corrélation prise pour cause, conclusion inverse |
| 8 | `rep-courbes` | E, 2 | deux ou trois courbes (formes 2016 N, 2017 R, 2022 N, 2025 N) : phases avec dates et valeurs, type de réponse à déduire, primaire ou secondaire | 5.2.3 | phases sans valeur, OUBLI, LBLT, MEMAC |
| 9 | `rep-schema-et-items` | R, 2 | schéma de synthèse à six blocs tirés, une flèche manquante ; items officiels de Partie I du §6 | 5.2.6, 5.2.7 | ceux des sujets ; flèche retournée |

Poids forts : 6, 7, 8. Rejet au tirage : deux lots qui conduisent à la même conclusion ; écart de moins de 20 % entre témoin et essai.

## 8. Faits, simplifications, incertitudes

| Point | Source, et ce que fait la leçon |
|---|---|
| Molécules artificielles, anticorps chez le lapin, hypothèse du moule | [S] Landsteiner ; Breinl et Haurowitz, 1930 (<https://pmc.ncbi.nlm.nih.gov/articles/PMC7961596>, lu par extrait). « Attachée à une protéine » est nécessaire : seule, une petite molécule ne déclenche rien. Le dire |
| Une cellule, un anticorps | sujet 2023 R (« 1959 ») ; [V] Nossal et Lederberg, **1958**, <https://en.wikipedia.org/wiki/Clonal_selection>. La leçon suit le sujet ; une fiche note l'écart de date |
| Les anticorps s'affinent pendant la réponse (mutations) | vrai et non dit dans le fil : « existait avant » est une simplification ; une ligne dans la fiche |
| « Anticorps couverts, virus entier » | l'anticorps seul ne lyse pas ; avec le complément, il peut mener à la lyse. Le tube dit « aucune cellule », et **sans sérum frais** |
| Anticorps et cellule infectée (11) | certains anticorps marquent la cellule infectée pour d'autres cellules : hors cadre, fiche. L'option dit « y entrent », ce qui est faux |
| Autre souche, pas de lyse (13) | [S] Zinkernagel et Doherty, 1974, Nobel 1996, <https://www.nobelprize.org/prizes/medicine/1996/press-release/>. Le tirage exclut la réaction directe contre un CMH étranger (rejet de greffe) : l'expérience dure quelques heures avec des Tc déjà triés ; le dire dans la fiche |
| Miller, thymus | [V] <https://en.wikipedia.org/wiki/Jacques_Miller> : sans thymus à la naissance, pas de rejet des tissus étrangers. Date de l'article : 1961. Détail de la greffe non lu : écrire « un tissu étranger » |
| Le LT4 « ignore » une bactérie libre (24) | simplification du cadre ; vrai pour la reconnaissance |
| Mémoire = lymphocytes | attendu du bac. Des plasmocytes à longue vie gardent aussi un taux d'anticorps : la figure 2017 R part de 270 UA, le dire en `apres` à l'étape 27, sinon elle contredit la leçon |
| Écarts de corrigés | 2017 R : « élimination du virus après 5 jours » attribuée à des LTc de 4900, atteints seulement vers le jour 12 : ne pas reprendre ce lien. 2025 N : « s'annuler vers le 4ème jour » ; la courbe donne 9 %. 2022 R : accepte 10 ou 10² comme seuil |
| 2022 R et 2023 R : même expérience (surnageant, PHA) | la PHA stimule beaucoup de lymphocytes à la fois : elle « joue le rôle d'antigène », mot des sujets, sans être un antigène ordinaire |

**Points ouverts** : conceptions « + » ; la longueur : si la leçon doit descendre à 34 étapes, retirer 5, 22 et 29 (elles restent en gabarits), jamais 17 à 26. **Histoire** : Nossal (3, 4), Miller (17) ; le chimiste reste sans nom dans le fil.
