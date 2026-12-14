# Relecture de la leçon /pilote/genetique-populations (tour 1)
Rapport enregistré tel quel (commit relu : 977fb12). Les passages longs de la relecture sont conservés ; les chemins de captures sous /tmp ne sont pas repris.

## Bloquants

### 1. gametes-pool

- **Défaut** : Avant la question « Quelle part de ces gamètes porte b ? », la scène titrée « L'échiquier de la population » affiche ½ au-dessus de B/ et de b/, en ligne et en colonne. C'est une valeur fausse pour la population, et c'est mot pour mot le leurre « 0,5 : un gamète sur deux, comme chez un B//b ». La figure valide donc le leurre avant le choix, et l'indice du second essai (« Les escargots de la population sont-ils tous des B//b ? ») s'affiche à côté de cette même figure qui dit ½.
- **Correction proposée** : Avant la réponse, montrer la couche « ? » des en-têtes (ECH.hdQ, h0:0, hq:1), comme à `yule`, puis passer à 0,7 / 0,3 à la révélation.
- **Preuve** : genetique-populations-moteur.js:123 `set: RC({ h0: 1, h1: 0 })` et :128 (leurre 0,5).

### 2. exercice 3

- **Défaut** : Pour le tirage « une personne sur 90 000 » (k = 5, environ 26 % des tirages), la réponse attendue à « Pour un malade, combien de porteurs sains ? » est 598, avec une tolérance de 0,5. Cette valeur est calculée sur q exact. Un élève qui repart des valeurs qu'il a écrites obtient 599 et voit sa réponse refusée.
- **Correction proposée** : N'accepter la question 4 « par malade » que si tous les chemins (2pq·n, 2pq/q_affiché², 2p_affiché/q_affiché) s'arrondissent au même entier. Sinon, retirer 90 000 de cette branche et passer par « porteurs sur M naissances », ou tolérer ±1 en le disant dans la correction.
- **Preuve** : genetique-populations.js l.167 et 179 : parMalade = 2(1−qe)/qe = 598. Avec les valeurs affichées : 2pq/(q×q) = 598,80, et 2p/q = 598,60, ce qui donne 599. Seul 0,00664 × 90 000 = 597,6 donne 598. Pour 4 900, les trois chemins donnent 138, mais 0,0282/0,0002 donne 141.

### 3. exercice 2

- **Défaut** : Le piège p × N (classe B//B) a pour retour « C'est un nombre d'exemplaires de l'allèle, pas l'effectif d'un génotype ». Le piège q × N (classe b//b) dit la même chose. C'est faux : un allèle compte 2N exemplaires, donc le nombre d'exemplaires de B est 2pN, et pN n'en est que la moitié.
- **Correction proposée** : Écrire par exemple : « Tu as calculé p × N : c'est la moitié du nombre d'exemplaires de B (2pN), pas l'effectif d'un génotype. Un B//B reçoit B deux fois : p² × N. » Faire la même chose pour q × N.
- **Preuve** : genetique-populations.js l.126 et l.127. N = 5 000, p = 0,8 : pN = 4 000, 2pN = 8 000.

### 4. exercice 3

- **Défaut** : La question « Pour un malade, combien de porteurs sains ? » attend une réponse calculée avec le q exact, alors que le fichier pose que la copie part des valeurs affichées, et ce sous-gabarit ne vérifie pas que les deux chemins s'accordent, contrairement à okM. Pour n = 90 000, un résultat juste (599) est refusé. Environ 25 % des tirages (252 sur 1 000).
- **Correction proposée** : Appliquer à `entier` le même filtre qu'à okM : garder la question seulement si Math.round(dpq / q²), Math.round(2p/q) (valeurs affichées) et Math.round(dpq × n) donnent tous la réponse attendue. Sinon, poser la variante « sur M naissances », ou élargir la tolérance à ±1,5 et le dire dans la correction.
- **Preuve** : Graine 1 (aussi 7, 13) : k = 5, q = 0,00333, p = 0,99667, 2pq = 0,00664 ; réponse attendue 598, tolérance 0,5. Valeurs affichées : 598,80 et 598,60, refusées. Pour n = 4 900, tous les chemins donnent 137,86 à 138,18.

## À corriger

### 1. p-prime

- **Défaut** : La ligne 1 visible écrit p' = f(B//B) + ½ f(B//b), et le texte dit « Les parents ont les fréquences p², 2pq et q² ». La bonne option, p' = p² + ½ × 2pq, est cette ligne une fois les fréquences substituées, et la seule qui garde le ½. Les deux leurres sont contredits par la ligne 1 avant qu'on les choisisse.
- **Correction proposée** : Garder la ligne 1 cachée jusqu'à la réponse, ou poser la question sur le passage p² + pq = p(p + q) = p.
- **Preuve** : genetique-populations-moteur.js:159-164

### 2. conditions

- **Défaut** : Le texte énumère « une très grande population ; des unions au hasard ; ni mutation, ni migration, ni sélection » puis demande « Que veut dire « ni sélection » ? ». Les deux leurres sont les deux autres éléments de la même liste : la bonne réponse sort par élimination.
- **Correction proposée** : Prendre des leurres qui ne figurent pas dans la liste, par exemple une confusion entre sélection et choix d'un phénotype par l'éleveur, ou entre sélection et dérive.
- **Preuve** : genetique-populations-moteur.js:190-194

### 3. exercice 5

- **Défaut** : Même défaut que `conditions` : l'énoncé liste les cinq conditions, puis les questions prennent leurs leurres parmi les autres conditions de cette liste.
- **Correction proposée** : Ne pas réciter la liste dans l'énoncé, ou prendre des leurres hors de la liste.
- **Preuve** : exercices/genetique-populations.js:266-271 (leurres) et :282 (énoncé)

### 4. cachette

- **Défaut** : Pour « Où sont surtout les allèles a, et quelle part en ont-ils ? », deux options disent « chez les malades » et une seule « chez les porteurs ». Avec « 1 malade, 198 porteurs » écrit au-dessus, l'option isolée se repère sans calcul. Le leurre « 1 sur 2 : chez les malades » se contredit lui-même.
- **Correction proposée** : Séparer le lieu de la part (ou ne demander que la part), et remplacer « 1 sur 2 : chez les malades » par une erreur réelle, par exemple 198 sur 199 (individus comptés au lieu des exemplaires).
- **Preuve** : genetique-populations-moteur.js:267-271

### 5. v-savoir

- **Défaut** : Après une mauvaise réponse (« ¾ »), la rétroaction dit « Tu as pris la part des bruns pour celle des b//b ». La leçon ne dit nulle part que [B] est brun : « brun » n'apparaît qu'ici et dans l'indice de `phenotypes`.
- **Correction proposée** : Écrire « la part des [B] » (ou des porteurs de B), ou dire une fois dans le texte de `v-savoir` que l'allèle B donne une coquille brune.
- **Preuve** : genetique-populations-moteur.js:77 et :171

### 6. somme

- **Défaut** : Dès le toucher de « Remplir la case vide », « Suivant → » devient actif alors que la case est encore vide. La somme p² + 2pq + q² = 0,49 + 0,42 + 0,09 = 1 n'apparaît qu'après environ 2,6 s, et jamais si l'élève avance avant : le garde `ici()` l'annule.
- **Correction proposée** : Faire porter `need` sur la fin de l'animation (état 3 de `sync`), pas sur S.cases.size >= 1.
- **Preuve** : genetique-populations-moteur.js:144, :397-400

### 7. phenotypes

- **Défaut** : L'indice « Un B//b est-il brun ? » et le retour de v-savoir supposent que [B] = brun. La leçon ne le dit jamais à l'écran ; seul le plan l'écrit.
- **Correction proposée** : Dire la couleur dans le texte de v-savoir, ou remplacer « brun » par « [B] » dans l'indice de phenotypes et dans le retour de v-savoir.
- **Preuve** : grep « brun » : seulement moteur l.77 et l.171.

### 8. somme

- **Défaut** : Le texte présente « les quatre ensemble couvrent toute la population » comme « l'idée de la loi de Hardy-Weinberg ». Or p² + 2pq + q² = (p+q)² = 1 est une identité vraie pour tout p. L'exercice 5 enseigne qu'elle ne prouve rien sur l'équilibre.
- **Correction proposée** : Relier la loi aux quatre cases (p², 2pq, q² tirés du pool), pas à leur somme. Par exemple : « Les quatre cases, tirées du pool, donnent les génotypes de la génération suivante : c'est l'idée de la loi de Hardy-Weinberg. Leur somme vaut 1, comme toute répartition. »
- **Preuve** : Moteur l.145 contre exercices/genetique-populations.js l.273.

### 9. bac-2pq

- **Défaut** : Le retour du leurre 2q (0,01414) dit « qui n'a pas les cinq chiffres demandés ». Or 0,01414 a cinq chiffres. Le défaut est la valeur (elle diffère de 2pq dès le 4e chiffre), pas la précision.
- **Correction proposée** : « Tu as pris p pour 1 : 2q = 0,01414 n'est pas 2pq = 0,01404. À cinq chiffres, p = 0,99293 compte. Calcule 2 × p × q. »
- **Preuve** : SV26.q2 = arr(2 × 0,00707, 5) = 0,01414, contre 2pq = 0,01404.

### 10. exercice 4

- **Défaut** : Dans la variante codominante, le piège 0,5 pour f(B//b) porte l'erreur « ¼ de Mendel appliqué à une population ». Son retour parle du ½ de l'échiquier.
- **Correction proposée** : Nommer l'erreur « ½ de Mendel appliqué à une population » et l'ajouter à la liste `erreurs` de ex4, ou renommer l'étiquette.
- **Preuve** : genetique-populations.js l.239.

### 11. exercice 3

- **Défaut** : Pour le rapport porteurs/malade, la correction écrit seulement « 2pq ÷ q² = 598 porteurs », sans les nombres du tirage ni la valeur de q² à prendre (1/n, et non q affiché au carré).
- **Correction proposée** : Écrire le calcul du tirage avec q² = 1/n : « 2pq ÷ q² = 0,00664 ÷ (1/90 000) ≈ 598 ». Dire aussi qu'on ne prend pas 0,00333².
- **Preuve** : Graine 1, ligne 194.

### 12. exercice 2

- **Défaut** : Dans les tirages à l'équilibre (environ la moitié), l'effectif théorique demandé est égal à l'effectif observé donné dans l'énoncé. Le piège « effectif observé recopié » est supprimé par le filtre, et l'élève qui recopie reçoit « Juste ».
- **Correction proposée** : Dans le cas eq, demander une grandeur qui n'est pas lue dans l'énoncé (par exemple la fréquence théorique p², ou 2pq).
- **Preuve** : Graine 1 : 3 200 / 1 600 / 200 sur 5 000 ; réponse 1 600, nombre de l'énoncé. Graines 10, 13, 14, 16, 20 idem.

### 13. exercice 2

- **Défaut** : La question 4 demande « Que conclut la copie, avec quelle raison ? », alors que l'énoncé ne présente aucune copie.
- **Correction proposée** : Écrire « Que conclure, et pour quelle raison ? ».
- **Preuve** : Ligne 136 ; énoncé ligne 114.

### 14. exercice 2

- **Défaut** : Dans les tirages à l'équilibre, la bonne option de conclusion est la seule qui s'appuie sur la comparaison observés/théoriques et elle est nettement plus longue que les leurres (69 caractères contre environ 40).
- **Correction proposée** : Raccourcir la bonne option (« Équilibre : observés = théoriques »). Ajouter un leurre de même forme et de même longueur qui s'appuie aussi sur les données.
- **Preuve** : Graine 1, lignes 116-118.

### 15. exercice 4

- **Défaut** : L'indice de la question 2 donne la réponse de la question 4 : « Elle se calcule sur la génération 0, puis elle ne change plus. »
- **Correction proposée** : Remplacer l'indice par « Compte les exemplaires de B à la génération 0. » et placer le QCM avant la question 2.
- **Preuve** : Ligne 222 (indice) et ligne 240 (QCM).

### 16. exercice 4

- **Défaut** : Dans les tirages codominants, le leurre « elle augmente : l'allèle B est dominant » contredit l'énoncé (« Les trois génotypes ont trois phénotypes distincts »).
- **Correction proposée** : Si type = codom, remplacer ce leurre par une erreur qui s'applique à ce cas.
- **Preuve** : Graines 1, 5, 7, 12, 17, 19 (type codom), ligne 241.

### 17. exercice 5

- **Défaut** : La bonne réponse de la notion « identite » est fausse telle qu'elle est écrite : p² + 2pq + q² = 1 n'est vraie que si p + q = 1, pas « pour toutes les valeurs de p et q ». C'est aussi la seule option justifiée et la plus longue.
- **Correction proposée** : Écrire « rien : elle est vraie dès que p + q = 1 ». Donner aux leurres une forme semblable, ou retirer la justification de la bonne option.
- **Preuve** : Ligne 272. Cette question apparaît 7 fois sur les graines 1 à 20.

### 18. exercice 5

- **Défaut** : Pour la notion « population », la bonne option est la seule complète, et les deux leurres en sont des versions amputées : on la repère comme la plus longue.
- **Correction proposée** : Donner aux leurres la même structure en trois éléments, chacun avec un élément faux.
- **Preuve** : Ligne 260.

## À discuter

### 1. p-par-genotypes

- **Défaut** : La ligne de calcul affiche p = (2 × 580 + 240) / 2 000 = 0,7, et le tableau montre les fréquences 0,58 et 0,24 : on retrouve la formule par sa valeur.
- **Correction proposée** : Masquer la valeur finale 0,7 de la ligne, ou la colonne des fréquences, jusqu'à la réponse.
- **Preuve** : genetique-populations-moteur.js:113-119

### 2. on-ne-voit-pas

- **Défaut** : Le texte pose le contraste avec les escargots juste avant le leurre « Tester l'équilibre, comme pour les escargots », qui se disqualifie.
- **Correction proposée** : Garder seulement « Ici, on ne connaît que les malades ».
- **Preuve** : genetique-populations-moteur.js:239-243

### 3. bac2-conclure

- **Défaut** : Les deux leurres sont mot pour mot ceux de `comparer`, onze étapes plus tôt, et la bonne option a la même forme.
- **Correction proposée** : Au bac, prendre des leurres propres au sujet.
- **Preuve** : genetique-populations-moteur.js:225-227 et :317-319

### 4. v-savoir

- **Défaut** : Mouvement : le gamète-ligne « B/ » traverse la case B//B déjà née ; recouvrements analogues à `deux-pq`, `somme`, et « ½ » / « 0,7 » superposés au fondu des révélations de `gametes-pool` et `yule`.
- **Correction proposée** : Faire partir le gamète-ligne par la marge ; enchaîner le fondu plutôt que de croiser.
- **Preuve** : genetique-populations-scenes-a.js:83

### 5. equilibre-def

- **Défaut** : Signalements de pilotes-fuites-ecran (info ×3) : écartés.
- **Correction proposée** : Aucune.
- **Preuve** : fuites-ecran.txt

### 6. yule

- **Défaut** : « En 1902, Yule objecte aux mendéliens… » suit Wikipédia ; Edwards (Genetics 2008) date l'objection de 1908.
- **Correction proposée** : Vérifier sur Edwards (2008) ou Crow (1999).
- **Preuve** : Moteur l.148 et l.150.

### 7. comparer

- **Défaut** : L'apres attribue le déficit d'hétérozygotes à une condition traitée « dans la leçon suivante », alors que la cause la plus classique est l'écart à la panmixie.
- **Correction proposée** : Écrire « Une condition manquait : par exemple, des unions qui ne se font pas au hasard. »
- **Preuve** : Moteur l.224.

### 8. exercice 3

- **Défaut** : Le gabarit ne produit que 4 situations ; n = 20 000, k = 5 reprend l'exercice du bac résolu dans la leçon.
- **Correction proposée** : Élargir la liste des n et retirer 20 000.
- **Preuve** : 1 000 graines : 90 000 → 252 ; 20 000 → 266 ; 4 900 → 252 ; 50 000 → 230.

### 9. exercice 1

- **Défaut** : « à trois décimales près au plus » est ambiguë.
- **Correction proposée** : Écrire « Donner les fréquences arrondies au millième ».
- **Preuve** : Graine 4 : 0,24 refusé pour 0,2384.

### 10. exercice 2

- **Défaut** : Dans le cas sans équilibre, la correction ne donne pas le sens de l'écart, et aucun leurre ne teste le sens inverse.
- **Correction proposée** : Écrire « 880 hétérozygotes observés contre 1 280 attendus : moins que prévu ». Envisager un leurre « plus d'hétérozygotes ».
- **Preuve** : Graine 6, ligne 144.

### 11. exercice 5

- **Défaut** : Les mêmes phrases servent de bonne réponse à une question et de leurre aux autres.
- **Correction proposée** : Pour chaque notion, écrire des leurres propres.
- **Preuve** : Lignes 266-271.

### 12. exercice 4

- **Défaut** : Le piège 0,5 porte l'étiquette « ¼ de Mendel » alors que son retour parle du ½.
- **Correction proposée** : Créer une étiquette « ½ de Mendel appliqué à une population ».
- **Preuve** : Ligne 238.

## Ce qui n'a pas été vérifié

Non vérifié par la relecture : bandes d'entrée et de révélation des étapes effectifs et toutes les bandes à 390 px ; révélation après deux erreurs sur rappel et retour ; fiches de vocabulaire, voix, « Rejouer l'étape », largeurs 900 et 1024 px, thème sombre à 1280 et clair à 390 ; exercices 2 à 5 à l'écran et sur plusieurs tirages ; la science, la fidélité des citations du bac et les corrigés ; captures 390 pleine page non confirmées sur un vrai téléphone ; rendu des scènes et états intermédiaires des tweens, KaTeX non affiché ; dates Hardy et Weinberg 1908 et rôle de Punnett sur source primaire ; content/svt/genetique-populations/items.yaml et checkpoints.yaml non lus ; affichage des exercices dans ExercicesPilote.tsx ; capacités du référentiel et corrigé officiel. Recalculé par node : toutes les valeurs des étapes et des tableaux ; pilotes-exercices --tirages 500 sans défaut sur les 5 gabarits.

## Vérification, tour 1

Corrigé :

- **conditions et exercice 5 « sélection » (bloquant)** : le leurre « les parents ne sont pas choisis selon leur phénotype » est remplacé par « aucun individu ne meurt avant de se reproduire » (absence de sélection confondue avec absence de mortalité).
- **conditions (second leurre)** : « les fréquences des allèles ne changent pas par hasard » (déjà écarté par la liste) est remplacé par « les génotypes restent dans les mêmes proportions dès la génération 0 », hors de la liste du texte. Même leurre dans l'exercice 5.
- **cachette** : F_MAL23 devient « 1 sur 3 » (un seul a du porteur contre deux du malade), l'erreur réelle de la question posée.
- **exercice 2, cas d'équilibre** : les observés s'écartent des théoriques de quelques unités (1 à 3) ; la question demande toujours l'effectif théorique, plus de fréquence qui se tire de l'énoncé par une division. Le piège « effectif observé recopié » vaut aussi à l'équilibre.
- **exercice 2, conclusion à l'équilibre** : bonne option « Équilibre : observés proches des théoriques » ; leurre ajouté « Pas d'équilibre : moins/plus d'hétérozygotes que prévu » (étiquette « petit écart pris pour une rupture », reliée à gp.ecart-faible).
- **exercice 5, étiquettes** : « mutation mal définie » et « migration mal définie », reliées à gp.conditions-confondues (spec, catalogue, graphe transversal).
- **exercice 5 (à discuter)** : leurres de mutation (« aucun allèle ne disparaît par hasard ») et de migration (« les individus ne se déplacent jamais à l'intérieur de la population ») remplacés par des confusions réelles.

Non traité, avec sa raison :

- somme (libellé du bouton pendant l'animation), cachette (« 198 sur 200 »), gametes-pool/yule (fondu « 0?7 ») et les points « à discuter » restants : hors du périmètre demandé (réponse lisible avant la question) ; à décider par le propriétaire.
