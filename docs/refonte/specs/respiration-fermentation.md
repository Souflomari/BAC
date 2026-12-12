# Spec v3 : respiration cellulaire et fermentation (`svt/respiration-fermentation`)

> **Plan d'auteur, format allégé** (38 étapes, 5 gabarits) pour la leçon pilote `/pilote/respiration-fermentation`,
> filière SVT, et filière PC qui a les mêmes capacités. Carte [`10-premier-semestre.md`](../10-premier-semestre.md)
> ligne 10 (S1, unité 1, sept.-oct. ; le chapitre est **déjà passé** en classe : leçon de rattrapage). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md). Modèle de forme :
> [`genetique-humaine.md`](genetique-humaine.md). Fiche : bible E1 (frontière : E2). Remplace l'ancienne leçon
> `content/svt/liberation-energie-matiere-organique/` (§1.2).
> L'auteur suit ce plan ; il rédige les textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Tout
> compte d'ATP, de RH₂, de carbones, tout rendement, toute courbe ExAO est **calculé** par
> `respiration-fermentation-outils.js` ; les courbes sont un modèle, jamais présentées comme une mesure.
> **Sujets** : `docs/sujets/svt/` n'a rien sur l'énergie. Trois sujets 2024 et leurs corrigés officiels ont été
> **lus le 2026-12-12** sur alloschool / moutamadris (§6, §9.2) ; ils doivent être transcrits dans
> `docs/sujets/svt/energie.md` et relus par un second lecteur **avant** l'écriture de la partie 12 (§10, q. 7).

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

Le texte est celui de `svt-svt.yaml` (l. 124-133, 159) ; la colonne PC donne `svt-pc.yaml` (l. 112-121, 147)
quand il diffère.

| Id (SVT = PC) | Page | Libellé (`svt-svt`) | Écart `svt-pc` | Où |
|---|---|---|---|---|
| 1.1.1 | 8 | Comparer la respiration et la fermentation à partir de l'exploitation de données d'observation et d'expérimentation ; | identique | `exao-sans-o2`, `bilan-2`, `retour-pasteur`, gabarit 1 |
| 1.1.2 | 8 | Montrer / Mettre en évidence la relation entre la respiration, la fermentation et les structures cellulaires intervenant à partir de l'exploitation de données ; | « Montrer / mettre en évidence … à partir de l'exploitation de données d'observation et d'expérimentation ; » | `mito-levures`, `radio-c14`, `mito-isolees`, gabarit 4 |
| 1.1.3 | 8 | Appliquer le raisonnement scientifique (formuler un problème, proposer et éprouver / vérifier une hypothèse, proposer un protocole expérimental…) sur des données liées à la respiration et à la fermentation ; | identique | `exao-glucose` (témoin), `mito-levures` (hypothèse), `mitchell` (l'éprouver), gabarit 5 |
| 1.1.4 | 8 | Déduire les conditions de la respiration et de la fermentation à partir de l'exploitation de données d'observation et d'expérimentation ; | « … à partir de l'exploitation **des** données … » | `exao-sans-o2`, `pari-sans-o2`, gabarit 1 |
| 1.1.5 | 8 | Déterminer les étapes essentielles des réactions responsables de la libération de l'énergie emmagasinée dans la matière organique, et déduire le bilan énergétique. | « déterminer … et déduire **son** bilan énergétique ; » | parties 3 à 7, gabarit 2 |
| 1.1.6 | 8 | Décrire la structure et l'ultrastructure de la mitochondrie et les mettre en relation avec les réactions de la respiration cellulaire ; | « Décrire **les constituants,** la structure et l'ultrastructure … » | `ultra` (constituants dans l'`apres`), gabarit 4 |
| 1.1.7 | 8 | Comparer le bilan énergétique de la respiration et de la fermentation ; | identique | `bilan-2`, `retour-pasteur` |
| 1.1.8 | 8 | Calculer le rendement énergétique de la respiration et de la fermentation ; | identique | partie 10, gabarit 3 (la capacité absente de l'ancienne leçon) |
| 1.1.9 | 8 | Représenter graphiquement les aspects de la respiration et de la fermentation ; | identique | `exao-pente`, gabarit 1 |
| 1.1.10 | 8 | Réaliser un schéma de synthèse du bilan énergétique de la respiration et de la fermentation. | identique | `synthese` (M) |
| 1.3.1 | 9 | Réaliser un schéma de synthèse de la consommation de la matière organique et du flux d'énergie dans la cellule. | identique | **partiel** : `synthese`, sans la partie muscle (§1.5) |

Connaissances du cadre (p. 8, identiques sauf la dernière) : « Notion de respiration ; », « Notion de
fermentation ; », « Les étapes essentielles de la glycolyse ; », « Bilan énergétique de la glycolyse ; »,
« Structure et ultrastructure de la mitochondrie ; » (PC : « ultra-structure »), « Les étapes essentielles du
cycle de Krebs ; », « Bilan énergétique du cycle de Krebs ; », « La chaine respiratoire et la phosphorylation
oxydative; », « Bilan énergétique de la respiration ; », « Les étapes essentielles de la fermentation ; »,
« Bilan énergétique de la fermentation ; », « Le rendement énergétique de la respiration et de la
fermentation. » (PC : « Le rendement énergétique. »).

### 1.2 Ce que la leçon reprend de l'ancienne (`content/svt/liberation-energie-matiere-organique/`)

**Miné, pas porté.** Repris : l'image du barrage (R4), le compte des carbones 2 + 4 = 6 (R3), l'investissement
de 2 ATP (R2), le rôle de la fermentation, régénérer le coenzyme (R6), la comparaison en tableau (R7),
l'exercice des deux flacons de levures (R8, devenu `exao-sans-o2` et gabarit 1), les cinq conceptions de
`items.yaml` (ids réutilisés au §5). `checkpoints.yaml` et les médias SVG ne sont pas repris (format ancien ; les
scènes du §3.2 les remplacent).

**Corrigé.**
- Notation : `NADH,H⁺` seul → `RH₂` des sujets, avec ses deux formes quand on compte (§3.3, §10 q. 1).
- Bilan « 36 à 38 » et la note sur les navettes → **38**, présenté comme le bilan des sujets avec **leurs** taux
  (3 ATP par NADH,H⁺, 2 par FADH₂, NB du sujet SVT 2024 N) ; la parenthèse « 36 » sort (§1.3).
- « L'acide lactique responsable de la sensation de brûlure » (R0, R7) : **retiré** (bible E1 « à trancher » ;
  non vérifié) ; et le sprinter / marathonien part dans la leçon du muscle (§1.5).
- « Plusieurs dizaines de kilogrammes d'ATP par jour » (R1) : non sourcé ; remplacé, si on l'affiche, par
  « chaque ATP est recyclé 1 000 à 1 500 fois par jour » [V] (§9.2).
- R8, prompt 2c (des bactéries lactiques qui « auraient pu respirer ») : retiré, le fait n'est pas vérifié.
- Le mot « rendement » n'existait pas : partie 10 entière (`1.1.8`).
- Les enzymes que les sujets donnent comme repères (hexokinase, SDH, MDH, citrate synthase, LDH) : absentes ;
  ajoutées comme fiches de mots (lecture de documents, pas matière d'examen en soi).

### 1.3 Hors périmètre

Le nom des dix réactions de la glycolyse et des intermédiaires du cycle (seuls « hexokinase », « acétyl-CoA »
et « acides organiques du cycle » apparaissent, comme dans les documents des sujets) ; les navettes du NADH
cytosolique et le bilan « 36 » ; les rapports modernes (2,5 et 1,5 ATP, total 30 à 32) : un enrichissement
signalé comme tel, **jamais** affiché dans la leçon (§10 q. 2) ; le mécanisme rotatif de l'ATP synthase ;
les autres substrats (lipides, protéines) ; la photosynthèse ; les fermentations industrielles et le nom des
micro-organismes des produits marocains (bible « à vérifier ») ; l'histoire de Lavoisier, Buchner, Krebs (bible
E1) : non affichée (trois places au plus, §9.1).

### 1.4 Filières

| | SVT | PC | SM-A |
|---|---|---|---|
| Capacités | `svt-svt 1.1.1-1.1.10`, `1.3.1` | `svt-pc 1.1.1-1.1.10`, `1.3.1` : mêmes ids, écarts de libellé du §1.1 sans effet sur le contenu, sauf « les constituants » (1.1.6), traités dans `ultra` pour les deux | absent (`svt-sma.yaml`, en-tête) |
| Poids | domaine 1, recouvrement 17 % ; 15 ou 25 % de l'épreuve, 3 ou 5 pts (C-S1 p. 22, bible E1) | domaine 1, 25 %, 5 pts (C-S2 p. 19 ; `svt-pc.yaml` l. 84) | |
| Forme vue (lue, §6) | Partie I : « Définissez … La chaîne respiratoire » (2024 N) ; Partie II : exercice de 3 pts, bilan sur document puis inhibiteur (2024 N, 2-DG) | Partie I : QCM glycolyse et fermentation (2024 N), « sens de déplacement des protons H⁺ » (2024 R) ; Partie II : exercice de 5 pts, découplage (UCP, 2024 N), endurance + document 5 (2024 R) | |

Une seule leçon, déclarée pour **SVT et PC** sans parcours par filière : le contenu est le même. Les deux
exemples du bac (§6) viennent l'un de la filière SVT, l'autre de la filière PC ; chaque étape dit sa filière.

### 1.5 Frontière avec le muscle (leçon à part, bible E2)

Le domaine « énergie-muscle » tombe dans 9 sujets SVT sur 10 (bible E1) et les sujets **mélangent** les deux
sous-domaines dans un même exercice (RS 34F 2024 : fibres I / II puis document 5, la chaîne et l'ATP synthase ;
NS 34F 2024 : QCM 3 fermentation « dans le sarcoplasme », QCM 4 bandes du sarcomère). La frontière est donc
tracée par **capacité**, pas par sujet.

| Cette leçon (`1.1.x`, `1.3.1` partiel) | La leçon du muscle (`1.2.1` à `1.2.9`, `1.3.1` complet) |
|---|---|
| respiration et fermentation **dans une cellule quelconque** (levure, cellule animale, mitochondries isolées) | myogramme, secousse, tétanos (`1.2.1`) |
| glycolyse, décarboxylation oxydative, cycle de Krebs, chaîne respiratoire, ATP synthase, leurs lieux | fibre au repos et contractée, sarcomère, myofilaments (`1.2.2`, `1.2.4`, `1.2.9`) |
| bilans 2 + 2 + 34 = 38 et 2 ; rendements calculés | phénomènes thermiques et chimiques de la contraction (`1.2.5`, `1.2.6`) |
| le fait que les cellules musculaires **peuvent** faire la fermentation lactique (un fait, dans `lactique`, d'après NS 34F 2024 QCM 3) | **voies de régénération de l'ATP** : phosphocréatine, fermentation lactique, respiration (`1.2.7`) |
| les enzymes repères comme outils de **localisation** (SDH, MDH, citrate synthase : cycle de Krebs ; LDH : fermentation lactique ; hexokinase : glycolyse) | relation **voie / type d'effort**, fibres de type I et II, myoglobine, capillaires, entraînement (`1.2.8`) |
| schéma de synthèse cellulaire (`1.1.10`, `1.3.1` sans le muscle) | schéma de synthèse complet `1.3.1` (cellule + contraction) |

**Ce que cette leçon ne dit pas** : rien sur la durée d'un effort, rien sur « quelle voie selon l'effort »,
rien sur la phosphocréatine, ni sur les fibres. Le mot « muscle » n'apparaît que dans `lactique` (un fait) et
dans `vers-muscle`.

**Le pont : `vers-muscle`** (étape 37, sans action, scène `end`) : « Une fibre musculaire qui se contracte
consomme de l'ATP sans arrêt. Comment le refait-elle, et lequel des deux chemins de cette leçon prend-elle
selon l'effort ? C'est la leçon suivante. » Elle n'enseigne rien ; elle annonce. La leçon du muscle reprendra
en prérequis : 38 et 2 ATP, le rôle de l'O₂, la fermentation lactique, les enzymes repères (sa `v-savoir`).

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `pasteur`).** 1857 : Pasteur cultive des levures dans un bouillon sucré, aéré ou non ;
avec de l'air, la croissance des cellules augmente et la fermentation diminue [V]. L'élève parie (plus /
autant / moins de levures avec de l'air). **Trois questions restent ouvertes** (`apres`, en `fort`) : avec le
même sucre, pourquoi plus de levures quand il y a de l'air ? Que fait l'air **dans** une cellule ? Sans air, de
quoi vit la levure ?

**Le retour (partie 9, `retour-pasteur`).** Avec O₂, un glucose donne 38 ATP ; sans O₂, 2 : 19 fois plus
d'énergie utilisable par glucose (calculé). La question 2 a été résolue par le barrage (parties 5-6), la 3 par la
fermentation (partie 8), la 1 ici.

Fil rouge : « **le glucose ne donne presque rien ; ce sont ses électrons, qui tombent jusqu'à l'O₂, qui
paient** », puis « **sans O₂, on ne garde que la petite monnaie de la glycolyse** ».

---

## 3. La chaîne des idées

1. La respiration des poumons apporte l'O₂ ; chaque cellule le consomme → 2. on mesure les échanges d'une
cellule (ExAO) : avec du glucose, O₂ baisse et CO₂ monte, et un témoin le prouve ; une courbe se trace à partir
d'un tableau → 3. sans O₂, le CO₂ monte encore et de l'éthanol apparaît : la levure **fermente** ; une levure
aérobie a beaucoup de mitochondries : hypothèse → 4. le glucose est coupé en deux dans le **hyaloplasme**
(glycolyse) : 2 pyruvates, 2 ATP nets, 2 RH₂ ; seul le pyruvate entre dans la mitochondrie → 5. la
mitochondrie : deux membranes, deux compartiments, des crêtes, des sphères pédonculées → 6. dans la matrice :
tout le carbone part en CO₂ ; ce qui sort surtout, ce sont des RH₂, presque pas d'ATP → 7. les électrons des
RH₂ descendent la chaîne jusqu'à l'**O₂, accepteur final** → 8. leur chute pompe les H⁺ de la matrice vers
l'espace intermembranaire ; la membrane interne les retient : un **gradient** (le pH baisse) → 9. le seul retour
est l'ATP synthase des sphères pédonculées : le gradient fait l'ATP (Mitchell) → *pause* → 10. une fuite :
O₂ toujours consommé, ATP en chute, chaleur → 11. le cyanure bloque le complexe IV : tout s'arrête ; l'ATP n'est
pas une réserve → 12. sans O₂ : les RH₂ s'accumulent, il manque des R, la glycolyse elle-même s'arrêterait →
13. des mitochondries isolées utilisent le pyruvate, pas le glucose → 14. compter : 12 RH₂ → 34 ATP ;
2 + 2 + 34 = 38 → 15. la fermentation refait les R : une petite chute sans pompe ; alcoolique (CO₂ + éthanol)
ou lactique (sans CO₂, aussi dans des cellules humaines) ; 2 ATP → 16. retour à Pasteur → 17. rendement
calculé, 40,5 % et 2,1 % ; où va le reste → 18. le schéma de synthèse → 19. le bac → 20. vers le muscle.

**Figure-clé : « le barrage à protons »** (étapes 12 à 19, 8 étapes, scène `barrage`, une seule mitochondrie
vue en coupe ; un changement par étape) : `pompes` (les H⁺ s'entassent au-dessus de la membrane) · `ph-espace`
(le pH-mètre de l'espace intermembranaire s'affiche) · `mitchell` (la turbine tourne : les H⁺ redescendent
par la sphère pédonculée, le compteur d'ATP avance) · `rappel` (rien ne change : pause) · `pari-fuite` (**pari
1** : une fuite s'ouvre dans la membrane) · `chaleur` (le symbole de chaleur sur la fuite) · `pari-cyanure`
(**pari 2** : la fuite est refermée au départ ; une croix sur le complexe IV) · `pari-sans-o2` (**pari 3** :
l'arrivée d'O₂ se coupe ; jauge des R). Les trois paris sont ceux de la bible E1 (« membrane percée »,
« cyanure ») plus l'arrêt de l'O₂, qui amène la fermentation.

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Mesurer les échanges | ExAO | 4 |
| 3 | Le glucose coupé en deux | Hyaloplasme | 2 |
| 4 | Dans la mitochondrie | Matrice | 2 |
| 5 | Où vont les électrons | Barrage | 5 (dont `rappel`) |
| 6 | Percer, bloquer, priver | Paris | 5 |
| 7 | Le compte des ATP | Compte | 1 |
| 8 | Sans dioxygène | Sans O₂ | 4 |
| 9 | Retour à Pasteur | Retour | 1 |
| 10 | Le rendement | Rendement | 3 |
| 11 | Le schéma de synthèse | Synthèse | 1 |
| 12 | Au bac | Bac | 6 |
| 13 | Et le muscle ? | Suite | 1 |
| 14 | Bilan | Bilan | 1 |

Titres neutres : aucun ne donne une réponse (« Où vont les électrons », pas « L'O₂ accepteur final » ; « Le
glucose coupé en deux » ne dit ni où ni combien d'ATP).

**38 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite des actions : 1 V · 2 P · 3 Q · 4 Q · 5 Q · 6 Q · 7 Q · 8 D+Q · 9 M · 10 D+Q ·
11 Q · 12 Q · 13 Q · 14 Q · 15 V · 16 P · 17 Q · 18 P · 19 P · 20 Q · 21 D+Q · 22 Q · 23 Q · 24 Q · 25 Q ·
26 Q · 27 D+Q · 28 Q · 29 Q · 30 M · 31 Q · 32 D+Q · 33 Q · 34 Q · 35 Q · 36 Q · 37 – · 38 –.
A7 : la plus longue suite sans question, pari ni « Vérifie » est de 2 (fin). A6 : aucune option « je ne sais
pas ». **A8 : `rappel` est l'étape 15 sur 38 (39 %)**, au milieu de la figure-clé, quand le barrage est monté et
avant les trois paris qui l'éprouvent. **34 étapes à question** : 4 paris de prédiction (`pasteur`,
`pari-fuite`, `pari-cyanure`, `pari-sans-o2`), 2 « Vérifie » (`v-savoir`, `rappel`), 23 questions, 5 calculs
où l'élève choisit la ligne (`glycolyse-bilan`, `krebs-bilan`, `bilan-34`, `rendement-resp`, `bac-q1`) ;
2 manipulations (`ultra`, `synthese`) ; 2 étapes sans action (`vers-muscle`, `fin`).

### 3.2 Les scènes (aucun type nouveau : chaque scène est une copie adaptée)

| Scène | Source (fichier, scène) | Étapes |
|---|---|---|
| `zoom` | `zoom` de `expression-genetique-scenes-a.js` (déjà copiée dans `meiose-scenes-b.js`) | 1, 6 |
| `ballons` | `solution` de `cinetique-scenes-a.js` (fonction `becher`, jeu `quatre` pour plusieurs flacons à valeur masquée, jeu `chocs` pour les points à graine fixe et les compteurs `cp`) | 2, 26 |
| `courbe` | `courbe` de `cinetique-scenes-b.js` (elle-même copie de celle de `dipole-rc`) | 3, 4, 5, 20 |
| `table` | `table` de `cinetique-scenes-a.js` (jeu `cin` : `lig`, `det`, `cache`, `rv`) | 7, 8, 10, 21, 23, 24, 25, 27, 28, 29 |
| `schema` | `schema` de `expression-genetique-scenes-c.js` (repères à légender `REPERES`, `pl`, `cur`) | 9, 30 |
| `niveaux` | `niveaux` de `noyaux-scenes-a.js` (niveaux horizontaux, flèches verticales cotées) | 11, 22 |
| `barrage` | `circuit` de `dipole-rc-scenes-a.js` (boucle, charges `ch` qui suivent `q`, lampe dont l'éclat suit `i`, interrupteur `K`, branche parallèle du jeu `para`, flèches `fi`/`fa`, `real`) | 12-19 |
| `bac` | `bac` de `cinetique-scenes-a.js` (jeu `s21` : `q` questions, `n` lignes de copie) | 31-36 |
| `end` | `end` de `genetique-humaine-scenes-c.js` | 37, 38 |

**`barrage` (copie adaptée de `circuit`) : la correspondance.** La boucle de `circuit` devient le trajet des H⁺ :
matrice (en bas) → complexes (le générateur, éclaté en trois pompes C_I, C_III, C_IV ; C_II dessiné, sans
pompe) → espace intermembranaire (en haut) → sphère pédonculée (la lampe) → matrice. Les deux armatures et
leurs charges deviennent les deux faces de la membrane interne et les H⁺ (`SLOTS`, nombre suivant `H`) ; l'isolant
entre les armatures, c'est la membrane interne imperméable. L'éclat de la lampe devient la rotation de la
turbine et un compteur d'ATP. L'interrupteur K devient l'arrivée d'O₂. La branche parallèle du jeu `para`
devient la fuite. Ce que la copie **ajoute** : le trajet des électrons (`e`), un trait qui suit la membrane de
C_I à C_IV puis descend vers « ½ O₂ → H₂O » dans la matrice ; une jauge R / RH₂ (`r`). La membrane externe est
un trait discret au-dessus, sans rôle dans la figure.
**Paramètres** : `e` (0 → 1, électrons en mouvement), `pomp` (pompes actives), `H` (0 → 1, entassement des
H⁺), `sens` (flèches H⁺ : montée par les pompes, descente par la turbine), `syn` (0 → 1, turbine et compteur
d'ATP), `ph` (pH-mètre dans l'espace : « pH plus bas que dans la matrice », sans nombre), `fuite` (0 → 1),
`chal` (chaleur sur la fuite), `cn` (croix sur C_IV), `o2` (1 / 0, arrivée d'O₂), `r` (jauge R / RH₂), `nm`
(noms des compartiments et des complexes, forme NS 34F 2024 doc. 4 : C_I à C_IV, « Espace inter-membranaire »,
« Membrane interne », « Matrice », « ATP synthase »), `tag` (« 1933 · dinitrophénol », « 1961 · Mitchell »).
**Cache jusqu'à la réponse** : `sens`, le compteur d'ATP, `ph`, `chal`, la jauge `r`. **Avant `mitchell`** la
sphère pédonculée est dessinée (vue dans `ultra`), immobile. **390 px** : les trois pompes, la fuite et la
turbine tiennent sur une ligne ; les noms des complexes passent en indice sous la membrane. **Exactitude** :
C_II ne pompe pas ; l'O₂ est réduit côté matrice ; l'ATP sort côté matrice.

**`courbe` (copie).** Jeux `exao` (levures, bioréacteur ; O₂ et CO₂ en µmol/L, deux échelles : la seconde dans
l'encart de la copie, ancien `ni`), `anaer` (O₂ épuisé, puis CO₂ qui monte encore ; une troisième courbe,
éthanol, `et`), `mito` (mitochondries isolées : injection glucose puis pyruvate puis cyanure). Repères
d'injection (ancien `v8`) ; témoin sans levures (ancien `gh`) ; points d'un tableau (ancien `np`). Tout vient de
`outils` (modèle linéaire par morceaux) ; sous-titre « courbes modèles ».

**`ballons` (copie de `solution`).** Deux ou trois flacons ; levures en points à graine fixe ; bulles d'air
(`air`) ; compteurs (`cp` : levures, ATP par glucose) ; légende « schéma, pas une mesure ».

**`zoom` (copie).** Panneaux : cellule (hyaloplasme, noyau, mitochondries) → mitochondrie → crête. Ajouts :
`o2` (une flèche d'O₂ qui entre jusqu'à la mitochondrie), `deux` (deux levures côte à côte, `mt` nombre et
taille des mitochondries, aérobie / anaérobie, d'après le type de document du §9.2).

**`table`, `schema`, `niveaux`, `bac`, `end`** : copies sans ajout de paramètre. `niveaux` : RH₂ en haut, O₂ / H₂O
en bas, trois marches (C_I, C_III, C_IV), positions **qualitatives** et dites telles (« niveaux non à
l'échelle ») ; jeu `ferm` : la même échelle, la chute s'arrête au pyruvate, tout près du haut.

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| coenzyme réduit (nom général) | `RH₂`, oxydé `R` ; « 2RH₂ », « 12RH₂ », « 12R » | RS 34F 2024, doc. 5 (« RH₂ : Transporteur d'hydrogène ») |
| ses deux formes, quand on compte | `NADH,H⁺` (écrit « (NADH, H⁺) » ou « NADH,H⁺ ») et `FADH₂` | NS 32F 2024, doc. 1 et NB ; NS 34F 2024, doc. 4 et QCM 2 |
| taux de la chaîne | 1 (NADH, H⁺) → 3 ATP ; 1 FADH₂ → 2 ATP | NB de NS 32F 2024 Ex. 1 (« la réoxydation de 1(NADH, H⁺) libère 3ATP et la réoxydation de 1 FADH₂ libère 2 ATP ») |
| bilan de la respiration | `2 + 2 + 34 = 38 ATP` (la somme est calculée ; le doc. 5 imprime « 2ATP », « 2ATP », « 34 ATP ») | RS 34F 2024, doc. 5 |
| ligne de calcul d'un corrigé | « (8x3) + (2x2) +2=30 ATP » | NR 32F 2024, Ex. 1 Q1 |
| complexes | C_I, C_II, C_III, C_IV, Cyt.c, Q | NS 34F 2024, doc. 4 |
| lieux | « hyaloplasme », « matrice », « membrane interne », « espace inter-membranaire », « sphère pédonculée » | NS 32F 2024 doc. 1 ; RS 34F 2024 I.2 ; NS 34F 2024 doc. 4 |
| accepteur final | `½ O₂ + 2 H⁺ + 2 e⁻ → H₂O` | NS 34F 2024, doc. 4 (« ½ O₂ », « H₂O ») ; équation équilibrée par l'auteur |
| pyruvate | « acide pyruvique » ou « pyruvate », `CH₃COCOOH` | NS 32F 2024 doc. 1, corrigé NR 32F ; cours [S] |
| équations | `C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O` ; fermentations : `C₆H₁₂O₆ → 2 CO₂ + 2 CH₃CH₂OH` et `C₆H₁₂O₆ → 2 CH₃CHOHCOOH`, chacune « + 2 ATP » | cours marocain [S] (§9.2) ; **à vérifier** sur un corrigé |
| énergies | 2 860 kJ par mole de glucose ; 30,5 kJ par mole d'ATP | cours marocain [S] ; 30,5 : [V] ; 2 860 : **à vérifier** (§9.3) |
| rendement | `38 × 30,5 / 2 860 × 100 ≈ 40,5 %` ; `2 × 30,5 / 2 860 × 100 ≈ 2,1 %` | calculés ; le cours marocain écrit « 40% » et « 2% » (arrondi à vérifier, §9.3) |

Règle de la leçon (§10 q. 1) : le texte dit `RH₂` ; dès qu'on compte des ATP, il écrit les deux formes, parce
que le taux diffère et que le NB du sujet le donne par forme. Les étapes du bac citent chaque sujet **tel quel**.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché → Après** = ce que la scène garde, puis la révélation. ✓ juste ;
✗ leurre → conception (nommée au §5). Les trois options ont la même forme.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ dans chaque cellule du corps · ✗ dans les poumons, où il devient du CO₂ (respiration = respirer) · ✗ dans le sang, qui le change en CO₂ (organe de transport pris pour lieu de consommation) | `zoom`, `z:0`, panneau « cellule » seul ; texte : « Le dioxygène que tu inspires : où est-il consommé ? » | `o2` : la flèche entre dans une cellule, puis `z` 0 → 1 jusqu'à une mitochondrie ; `apres` : « Les poumons apportent l'O₂ ; chaque cellule le consomme : c'est la [[respiration-cellulaire]]. » |
| `pasteur` P | « plus de levures avec de l'air » · « autant dans les deux flacons » · « plus de levures sans air » | `ballons`, deux flacons, même sucre, même nombre de levures, `air` sur le premier ; tag « 1857 · Pasteur » ; texte : il cultive des levures dans un bouillon sucré, avec ou sans air | les levures se multiplient (`n` 0 → 1), plus dans le flacon aéré ; légende « avec air : croissance plus forte, fermentation plus faible » [V] ; `apres` : les trois questions du §2 en `fort` |

### Partie 2 : mesurer les échanges

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `exao-glucose` Q | ✓ un flacon de glucose sans levures, où O₂ et CO₂ restent stables · ✗ aucun : le glucose ne réagit pas avec l'O₂ (témoin jugé inutile) · ✗ un flacon de levures avec glucose, sans O₂ (on change deux choses à la fois) | `courbe`, jeu `exao`, les deux courbes entières : stables, puis O₂ baisse et CO₂ monte après l'injection de glucose (repère) ; texte : « Pour conclure que ce sont les levures qui consomment l'O₂, quel témoin faut-il ? » | `gh` : la courbe témoin, plate ; `apres` : « Avec du glucose, les levures absorbent l'O₂ et rejettent du CO₂ : elles respirent. » |
| `exao-pente` Q | ✓ une droite qui descend, de pente constante · ✗ une courbe qui descend de plus en plus vite (on lit les valeurs, pas leurs écarts) · ✗ une droite qui monte (axe du temps et axe de l'O₂ confondus) | même scène ; à droite, un tableau O₂ toutes les 5 min (valeurs de `outils`, écarts égaux) ; axes vides ; texte : « Représente ce tableau : quelle allure ? » | `np` 0 → 5 : les points se placent, la droite se trace ; `apres` : « O₂ consommé en 20 min : Δ = … µmol/L » (calculé) |
| `exao-sans-o2` Q | ✓ elle dégrade encore le glucose, sans O₂, et rejette du CO₂ · ✗ elle respire encore : tout CO₂ vient de la respiration · ✗ elle respire avec l'oxygène contenu dans le glucose | jeu `anaer` : bioréacteur fermé, O₂ tombe à 0 vers 12 min, CO₂ monte encore après ; texte : « L'O₂ est épuisé. Le CO₂ monte toujours. Que fait la levure ? » | `et` : la courbe d'éthanol apparaît après l'épuisement de l'O₂ ; fiche [[fermentation]] |
| `mito-levures` Q | ✓ les mitochondries interviennent dans la respiration · ✗ elles interviennent dans la fermentation : la levure sans air les a usées · ✗ elles fabriquent l'O₂ que la levure consomme | `zoom`, `deux:1`, deux levures, conditions écrites dessous (avec / sans O₂) ; la levure aérobie a des mitochondries nombreuses et grandes, à crêtes ; texte : « Quelle hypothèse ces deux cellules suggèrent-elles ? » | `apres` : « Une hypothèse s'éprouve : il faudra isoler des mitochondries et mesurer leur O₂ (partie 6). » |

### Partie 3 : le glucose coupé en deux

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `radio-c14` Q | ✓ dans le hyaloplasme : P y apparaît avant la mitochondrie · ✗ dans la mitochondrie : on y trouve P · ✗ dans la mitochondrie : le glucose y entre d'abord | `table`, glucose marqué au ¹⁴C ; lignes t₀ à t₄ ; colonnes milieu extracellulaire, hyaloplasme, mitochondrie ; G (glucose), P (acide pyruvique), K (acides du cycle) ; texte : « Où le glucose devient-il acide pyruvique ? » | `rv` : la colonne hyaloplasme en `k-a` à t₁-t₂ ; `apres` : « G n'entre jamais dans la mitochondrie. » Fiche [[glycolyse]], [[hyaloplasme]] |
| `glycolyse-bilan` D+Q | ✓ 2 ATP et 2 RH₂ · ✗ 4 ATP et 2 RH₂ (investissement oublié) · ✗ 1 ATP et 1 RH₂ (un seul pyruvate) | `deriv` : (1) 1 glucose (6 C) → 2 pyruvates (3 C), aucun CO₂ ; (2) au début : − 2 ATP ; (3) ensuite : + 4 ATP et 2 RH₂. Q « Bilan de la glycolyse ? » | `apres.tex` : `C₆H₁₂O₆ + 2 ADP + 2 Pi + 2 R → 2 CH₃COCOOH + 2 ATP + 2 RH₂` |

### Partie 4 : dans la mitochondrie

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `ultra` M | `ctl` : six repères à placer (membrane externe, membrane interne, crête, matrice, espace intermembranaire, sphère pédonculée), `need` 6 ; indice par repère | `schema`, jeu `mito` : coupe d'une mitochondrie, repères numérotés 1 à 6, sans nom ; au plus fort grossissement, un encart de membrane interne avec ses sphères | chaque repère touché reçoit son nom ; une erreur rend l'indice du repère ; `apres` : les constituants (membrane interne très riche en protéines : transporteurs d'électrons, ATP synthases ; matrice : enzymes du cycle, R) [S] |
| `krebs-bilan` D+Q | ✓ 6 CO₂, 2 ATP, 10 RH₂ (8 NADH,H⁺ et 2 FADH₂) · ✗ 3 CO₂, 1 ATP, 5 RH₂ (un seul pyruvate) · ✗ 6 CO₂ et 34 ATP : le cycle fait l'ATP (Krebs pris pour la source de l'ATP) | `table` ; `deriv` par pyruvate : (1) décarboxylation oxydative : pyruvate (3 C) → acétyl-CoA (2 C) + CO₂ + RH₂ ; (2) un tour de cycle : 2 CO₂, 3 NADH,H⁺, 1 FADH₂, 1 ATP. Q « Pour un glucose, la matrice produit ? » | `apres` : « 6 carbones entrés, 6 CO₂ sortis : l'oxydation est complète. Presque pas d'ATP : des RH₂. » Fiches [[matrice]], [[cycle-de-krebs]], [[rh2]] (ses deux formes) |

### Partie 5 : où vont les électrons (début de la figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `chute` Q | ✓ le dioxygène, réduit en eau · ✗ le dioxygène fournit les électrons à la chaîne (O₂ pris pour donneur) · ✗ l'ATP synthase, qui en fait de l'ATP (électrons crus changés en ATP) | `niveaux`, jeu `chaine` : RH₂ en haut, trois marches C_I, C_III, C_IV, le bas marqué « ? » ; « niveaux non à l'échelle » ; texte : « Les RH₂ cèdent leurs électrons. Qui les reçoit en bas ? » | le bas devient « ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O » ; fiches [[accepteur-final]], [[chaine-respiratoire]] (la définition du corrigé NR 32F, §6) |
| `pompes` Q | **rédigée au §8.1** | `barrage`, `nm:1`, aucun H⁺, sphère pédonculée immobile, électrons en route (`e`) | `pomp`, `H` 0 → 1, `sens` (flèches montantes) |
| `ph-espace` Q | ✓ il baisse : les H⁺ s'y entassent · ✗ il monte : les H⁺ en partent (sens inversé) · ✗ il ne change pas : les H⁺ repassent aussitôt (membrane interne crue perméable) | même scène, H⁺ entassés ; texte : « Le pH de l'espace intermembranaire, quand la chaîne fonctionne ? » | `ph:1` : « pH plus bas que dans la matrice » ; `apres` : fiche [[gradient]] : « La membrane interne ne laisse pas repasser les H⁺ : ils s'accumulent. » |
| `mitchell` Q | ✓ elle fait de l'ATP, si ses sphères pédonculées sont là · ✗ rien : sans électrons ni O₂, pas d'ATP (la chaîne crue nécessaire à la synthèse) · ✗ de l'ATP, même sans sphères : le gradient suffit (sans ATP synthase) | tag « 1961 · Mitchell » ; texte : « Mitchell propose : le gradient de H⁺ suffit à faire l'ATP [V]. Si c'est vrai, que fera une vésicule de membrane interne, sans chaîne active, avec un gradient de H⁺ et de l'ADP ? » | `syn` 0 → 1 : les H⁺ redescendent par la sphère, la turbine tourne, le compteur d'ATP avance ; `apres.html` : le tableau des trois milieux (sans gradient : pas d'ATP ; gradient et sphères : ATP ; gradient sans sphères : pas d'ATP) [S], et « proposition peu acceptée en 1961, prix Nobel en 1978 » [V] |
| `rappel` V (pause) | ✓ glycolyse : hyaloplasme ; cycle de Krebs : matrice · ✗ glycolyse : hyaloplasme ; cycle de Krebs : hyaloplasme · ✗ glycolyse : matrice ; cycle de Krebs : membrane interne | texte : « mi-parcours, le bon moment pour une pause » ; la scène `barrage` reste ; **aucun** nom de lieu nouveau à l'écran | `apres.html` : le tableau des quatre lieux et de ce qui s'y passe (hyaloplasme, matrice, membrane interne, sphères pédonculées) |

### Partie 6 : percer, bloquer, priver (fin de la figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `pari-fuite` P | **rédigé au §8.2** | `barrage` en marche : H⁺ entassés, turbine qui tourne, compteur d'ATP ; tag « 1933 · dinitrophénol » | `fuite` 0 → 1 ; `H` retombe ; `syn` → 0,2 ; `e` continue |
| `chaleur` Q | ✓ en chaleur, au passage des H⁺ par la fuite · ✗ nulle part : elle est détruite (énergie qui disparaît) · ✗ dans l'ATP quand même : la fuite fait tourner la turbine (fuite prise pour une turbine) | état final de `pari-fuite` ; texte : « La chaîne tourne, l'ATP manque. Où passe l'énergie de la chute des électrons ? » | `chal:1` ; `apres` : « Une membrane qui laisse repasser les H⁺ chauffe sans faire d'ATP. Tu retrouveras cette idée au bac. » |
| `pari-cyanure` P | « O₂ n'est plus consommé ; l'ATP de la chaîne s'arrête » · « O₂ n'est plus consommé ; l'ATP tient longtemps : la cellule en a en réserve » · « O₂ est consommé plus vite : la chaîne compense » | `set` : `fuite:0`, `chal:0` (la fuite refermée, dit dans le texte) ; texte : « Le cyanure se fixe sur le complexe IV, le dernier de la chaîne [V]. » | `cn:1` : les électrons s'arrêtent à C_IV, les pompes s'arrêtent, `H` retombe en faisant tourner la turbine un instant, puis tout s'arrête ; `apres` : « L'ATP n'est pas une réserve : chaque molécule est refaite sans cesse » (fiche [[atp]], [V] §9.2) |
| `pari-sans-o2` P | « la chaîne s'arrête, et la glycolyse avec elle, faute de R » · « la chaîne s'arrête, la glycolyse continue sans limite » · « la chaîne continue avec un autre accepteur » | `set` : `cn:0` ; texte : « On coupe l'arrivée d'O₂. » ; jauge `r` cachée | `o2:0` ; la chaîne s'arrête ; `r` : les RH₂ montent, les R tombent à 0 ; `apres` (fort) : « Sans autre accepteur d'électrons, la glycolyse s'arrêterait aussi. La cellule en a un : partie 8. » |
| `mito-isolees` Q | ✓ O₂ ne baisse qu'après le pyruvate · ✗ O₂ baisse dès le glucose (le glucose cru entrer dans la mitochondrie) · ✗ O₂ ne baisse jamais : il faut une cellule entière (mitochondrie crue inactive seule) | `courbe`, jeu `mito`, repères : glucose à 2 min, pyruvate à 6 min, cyanure à 10 min ; courbe tracée jusqu'à 2 min ; texte : « Des mitochondries isolées, dans un milieu riche en O₂. » | `curve` 0 → 1 : plate après le glucose, descend après le pyruvate, plate après le cyanure ; `apres` : « L'hypothèse de `mito-levures` est éprouvée. » |

### Parties 7 et 8 : le compte des ATP, sans dioxygène

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `bilan-34` D+Q | ✓ 10 × 3 + 2 × 2 = 34 ATP · ✗ 12 × 3 = 36 ATP (FADH₂ compté comme NADH,H⁺) · ✗ 12 ATP : un ATP par RH₂ (coenzyme compté comme un ATP) | `table` ; `deriv` : (1) RH₂ par glucose : 2 + 2 + 8 = 12, soit 10 NADH,H⁺ et 2 FADH₂ ; (2) NB des sujets : NADH,H⁺ → 3 ATP, FADH₂ → 2 ATP. Q « ATP de la chaîne ? » | `apres.tex` : `2 + 2 + 34 = 38 ATP` (glycolyse, matrice, chaîne) ; fiche : FADH₂ entre à C_II, qui ne pompe pas : moins de H⁺, moins d'ATP |
| `fermentation-role` Q | ✓ à refaire des R : la glycolyse continue et donne ses 2 ATP · ✗ à fabriquer des ATP en plus, en réduisant le pyruvate (fermentation crue productrice d'ATP) · ✗ à produire de l'O₂ pour relancer la chaîne (O₂ cru fabriqué) | `niveaux`, jeu `ferm` : la même échelle, la chaîne grisée ; une petite flèche RH₂ → pyruvate, tout près du haut ; texte : « Sans O₂, la levure réduit le pyruvate avec ses RH₂. À quoi cela lui sert-il ? » | la jauge R remonte ; la légende « petite chute : aucune pompe, aucun ATP » |
| `alcoolique` Q | ✓ pyruvate → éthanal + CO₂, puis éthanal + RH₂ → éthanol + R · ✗ pyruvate + RH₂ → éthanol, sans CO₂ (la levure confondue avec la fermentation lactique) · ✗ pyruvate → CO₂ + H₂O, comme dans la matrice (fermentation confondue avec respiration) | `table`, produits mesurés chez la levure sans O₂ (CO₂ : oui ; éthanol : oui ; O₂ consommé : non) ; texte : « Le devenir d'un pyruvate chez la levure ? » | `apres.tex` : l'équation de la fermentation alcoolique, « + 2 ATP » ; tout dans le hyaloplasme |
| `lactique` Q | ✓ aucun CO₂ : les trois carbones restent dans le lactate · ✗ du CO₂, comme chez la levure (lactique pris pour alcoolique) · ✗ aucune : une cellule humaine ne fermente pas (fermentation = bactéries) | `table`, ligne « bactéries du lait » et ligne « cellule musculaire sans assez d'O₂ » ; texte : « Elles réduisent le pyruvate en acide lactique. Quelle phrase est juste ? » | `apres` : équation lactique ; « Les cellules musculaires la pratiquent aussi » (fait, NS 34F 2024 QCM 3) ; fiches [[fermentation-lactique]] (définition du corrigé RR 34F, §6), [[ldh]] |
| `bilan-2` Q | ✓ 2 ATP : ceux de la glycolyse · ✗ aucun : sans O₂, plus d'ATP · ✗ 4 ATP : la réduction du pyruvate en ajoute deux | `table`, la ligne glycolyse de `glycolyse-bilan` ; texte : « Par glucose, la fermentation rapporte ? » | `apres.html` : le tableau de comparaison respiration / fermentation (O₂, lieux, produits, ATP : 38 et 2) |

### Parties 9 à 11 : retour à Pasteur, rendement, synthèse

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `retour-pasteur` Q | ✓ avec l'air, un glucose donne 38 ATP au lieu de 2 · ✗ l'air apporte l'énergie : l'O₂ est un aliment (O₂ source d'énergie) · ✗ sans air, le sucre n'est pas utilisé (fermentation ignorée) | `ballons` de `pasteur`, compteurs cachés ; texte : « Même sucre : pourquoi plus de levures avec de l'air ? » | `cp` : « 38 ATP par glucose », « 2 ATP par glucose », « × 19 » (calculé) ; `fort` : « Les trois questions de l'énigme sont résolues. » |
| `rendement-resp` D+Q | ✓ 1 159 / 2 860 × 100 ≈ 40,5 % · ✗ 38 / 2 860 × 100 ≈ 1,3 % (30,5 oublié) · ✗ 2 860 / 1 159 ≈ 2,5 (rapport inversé) | `table` ; `deriv` : (1) 1 mole de glucose oxydée libère 2 860 kJ ; (2) 1 mole d'ATP hydrolysée libère 30,5 kJ ; (3) dans l'ATP : 38 × 30,5 = 1 159 kJ. Q « Rendement de la respiration ? » | `apres` : « Le reste, environ 59,5 %, part en chaleur. » Fiche [[rendement]] |
| `rendement-ferm` Q | ✓ 2 × 30,5 / 2 860 × 100 ≈ 2,1 % · ✗ 2 / 38 × 100 ≈ 5,3 % (la respiration prise pour référence) · ✗ 61 / 2 860 ≈ 0,02 % (× 100 oublié) | même tableau, ligne fermentation | `apres` : 40,5 % contre 2,1 % |
| `ou-energie` Q | ✓ dans l'éthanol ou le lactate, encore riches en énergie · ✗ détruite pendant la fermentation (énergie qui disparaît) · ✗ dans le CO₂ rejeté (CO₂ cru riche en énergie) | texte : « Fermentation : 2,1 % de l'énergie dans l'ATP. Où est l'essentiel du reste ? » | `apres` : « Une oxydation incomplète : les déchets organiques gardent l'énergie. Le CO₂ et l'eau n'en contiennent plus. » [S] |
| `synthese` M | `ctl` : huit repères à placer sur une cellule schématique (glycolyse, pyruvate, fermentation, cycle de Krebs, RH₂, chaîne respiratoire, ATP synthase, ½ O₂ → H₂O), `need` 8 | `schema`, jeu `synthese`, repères numérotés, sans nom | chaque repère reçoit son nom ; `apres` : « Tu viens de faire le schéma de synthèse demandé (1.1.10 ; 1.3.1 sans le muscle). » |

### Parties 12 à 14 : au bac (B6, §6), le pont, la fin

`vers-muscle` : §1.5. `fin` (scène `end`) : cinq lignes (le glucose cède ses électrons, l'O₂ les reçoit en bas ;
la chute pompe les H⁺, leur retour par la sphère pédonculée fait l'ATP ; percer : chaleur, bloquer : tout
s'arrête ; sans O₂ la fermentation refait les R, 2 ATP ; 38 et 2, 40,5 % et 2,1 %) ; les paris `pasteur`,
`pari-fuite`, `pari-cyanure`, `pari-sans-o2` rappelés ; le renvoi piège par piège (B7) : témoin oublié, CO₂ =
respiration → gabarit 1 ; investissement oublié, un seul pyruvate, FADH₂ à 3 → gabarit 2 ; 30,5 oublié → gabarit 3 ;
Krebs dans le hyaloplasme, glucose dans la mitochondrie → gabarit 4 ; cyanure qui accélère, fuite qui fait plus
d'ATP → gabarit 5.

---

## 5. Conceptions erronées → étape et leurre (B5)

Une conception par pari : `pasteur` → « l'O₂ ne change rien à la croissance » ; `pari-fuite` → « la chaîne et
l'ATP marchent ou s'arrêtent ensemble » ; `pari-cyanure` → « l'ATP est une réserve » ; `pari-sans-o2` → « la
glycolyse ne dépend pas de la chaîne ».

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Respiration = respirer » | bible E1 | `v-savoir` (✗ 1) |
| L'organe de transport pris pour le lieu de consommation | ajoutée | `v-savoir` (✗ 2) |
| « L'O₂ ne change rien à la croissance » ; « sans air, plus de levures » | ajoutée | `pasteur` (pari : « autant », « plus sans air ») |
| « L'O₂ est un aliment, une source d'énergie » | ajoutée | `retour-pasteur` (✗ 1) |
| Témoin jugé inutile ; deux variables changées à la fois | ajoutée (1.1.3) | `exao-glucose` (✗ 1, ✗ 2) |
| Lire une courbe par ses valeurs et non ses écarts ; axes confondus | ajoutée (1.1.9) | `exao-pente` (✗ 1, ✗ 2) |
| « Tout CO₂ vient de la respiration » | ajoutée | `exao-sans-o2` (✗ 1) |
| « La levure respire avec l'oxygène du glucose » | ajoutée | `exao-sans-o2` (✗ 2) |
| Mitochondries liées à la fermentation ; « les mitochondries fabriquent l'O₂ » | ajoutée | `mito-levures` (✗ 1, ✗ 2) |
| Localisation confondue (Krebs dans le hyaloplasme, glycolyse dans la mitochondrie) | bible E1 ; `localisation-des-etapes-confondue` | `rappel` (✗ 1, ✗ 2), `radio-c14` (✗ 1), gabarit 4 |
| « Le glucose entre dans la mitochondrie » | ajoutée | `radio-c14` (✗ 2), `mito-isolees` (✗ 1), gabarit 1 |
| Bilan compté à moitié : investissement de 2 ATP oublié ; un seul pyruvate | bible E1 ; `bilan-metabolique-incomplet` | `glycolyse-bilan` (✗ 1, ✗ 2), `krebs-bilan` (✗ 1), `bac-q1` (✗ 2) |
| Coenzymes comptés comme ATP | bible E1 ; `bilan-metabolique-incomplet` | `bilan-34` (✗ 2) |
| FADH₂ compté comme NADH,H⁺ | ajoutée | `bilan-34` (✗ 1), gabarit 2 |
| Glycolyse comptée dans le bilan des pyruvates | ajoutée (forme 2024 N) | `bac-q1` (✗ 1), `bac-doc` (✗ 1) |
| « Le cycle de Krebs fabrique l'essentiel de l'ATP » | ancienne leçon R3 | `krebs-bilan` (✗ 2) |
| « Le dioxygène fournit les électrons » ; « l'O₂ alimente l'ATP synthase » | bible E1 ; `role-du-dioxygene-inverse` | `chute` (✗ 1, ✗ 2) |
| Électrons et H⁺ confondus (« les électrons traversent la membrane ») | ajoutée | `pompes` (✗ 2) |
| Sens des H⁺ inversé | bible E1 (2024 R) | `pompes` (✗ 1), `ph-espace` (✗ 1), `bac-p1-sens`, `bac-2-q3` (✗ 2) |
| Membrane interne crue perméable aux H⁺ | ajoutée | `ph-espace` (✗ 2) |
| « La chaîne fabrique l'ATP elle-même » ; « le gradient fait l'ATP sans ATP synthase » | ajoutée | `mitchell` (✗ 1, ✗ 2) |
| « Chaîne et ATP s'arrêtent ou marchent ensemble » ; « un découpleur fait plus d'ATP » | ajoutée | `pari-fuite` (pari), `bac-2` (✗ 1), `bac-2-q3` (✗ 1), gabarit 5 |
| « L'énergie perdue est détruite » | ajoutée | `chaleur` (✗ 1), `ou-energie` (✗ 1) |
| « L'ATP est une réserve d'énergie » | bible E1 ; `atp-reserve-plutot-que-monnaie` | `pari-cyanure` (pari : « l'ATP tient longtemps ») |
| « Un inhibiteur de la chaîne fait consommer plus d'O₂ » | ajoutée | `pari-cyanure` (pari), gabarit 5 |
| « La glycolyse ne dépend pas de la mitochondrie » | ajoutée | `pari-sans-o2` (pari), `bac-q3` (✗ 2) |
| « Sans O₂, plus d'ATP » | ancienne leçon R6 ; `fermentation-mal-comprise` | `bilan-2` (✗ 1) |
| « La fermentation produit de l'ATP en plus » | `fermentation-mal-comprise` | `fermentation-role` (✗ 1), `bilan-2` (✗ 2) |
| « La fermentation fabrique de l'O₂ » | ajoutée | `fermentation-role` (✗ 2) |
| Fermentations alcoolique et lactique confondues (CO₂ dans la lactique) | `fermentation-mal-comprise` | `alcoolique` (✗ 1), `lactique` (✗ 1) |
| Fermentation confondue avec la respiration | ajoutée | `alcoolique` (✗ 2) |
| « La fermentation, c'est l'affaire des bactéries » | bible E1 | `lactique` (✗ 2) |
| « Le CO₂ rejeté contient l'énergie » | ajoutée | `ou-energie` (✗ 2) |
| Rendement : 30,5 oublié, rapport inversé, × 100 oublié, mauvaise référence | ajoutée (1.1.8) | `rendement-resp` (✗ 1, ✗ 2), `rendement-ferm` (✗ 1, ✗ 2) |
| Réciter le bilan du cours au lieu de lire le document | ajoutée | `bac-doc` (✗ 2) |
| Cible d'un inhibiteur confondue (hexokinase prise pour la chaîne) | ajoutée (forme 2024 N) | `bac-q3` (✗ 1) |
| « La fermentation est aussi rentable » | ajoutée | `bac-q3` (✗ 2) |

Conception de la bible **non affrontée, et pourquoi** : « l'acide lactique fait la brûlure » (à trancher, non
vérifiée : la leçon n'en dit rien, §1.2).

---

## 6. Au bac (B6)

Trois sujets officiels 2024 et leurs corrigés (« éléments de réponse », CNEE), **lus le 2026-12-12** (images des
pages), cités ici au plus près. **Ils ne sont pas encore transcrits** dans `docs/sujets/svt/` ni relus par un
second lecteur : c'est un préalable à l'écriture de cette partie (§10 q. 7). Points **imprimés au corrigé**.

**L'exemple commenté : SVT (filière SVT), 2024, session normale, NS 32F, Exercice 1 (3 pts), questions 1
(0,75 pt) et 3 (1,25 pt)** ; corrigé NR 32F p. 1-2. Le document 1 (redessiné dans la scène `bac`, sous-titre
« d'après le document 1 ») : hyaloplasme (glucose, hexokinase, 2 ATP, 2 (NADH, H⁺), 2 pyruvates) et mitochondrie
(2 acétyl-CoA, 2 CO₂, 2 (NADH, H⁺), cycle de Krebs : 6 (NADH, H⁺), 2 FADH₂, 2 ATP, 4 CO₂ ; phosphorylation
oxydative). NB du sujet : 3 ATP par (NADH, H⁺), 2 par FADH₂.
- **`bac-doc`** Q · texte : l'énoncé de Q1 cité (« déterminez les produits de dégradation du glucose au niveau
  de l'hyaloplasme, puis calculez le bilan énergétique (le nombre de molécules d'ATP) de l'oxydation complète des
  deux molécules de pyruvate au niveau de la mitochondrie »), « Premier geste ? ». ✓ « Séparer dans le document
  ce qui se passe dans le hyaloplasme et dans la mitochondrie » ✗ « Additionner tous les ATP et RH₂ du
  document » (glycolyse comptée dans le bilan des pyruvates) ✗ « Écrire le bilan du cours, 38 ATP » (réciter au
  lieu de lire). **Après** : le cadre de la mitochondrie en `k-a`.
- **`bac-q1`** D+Q · **rédigée au §8.3**.
- **`bac-q3`** Q · texte : l'énoncé de Q3 cité ; document 4 : activité de l'hexokinase 1,1 UA sans 2-DG, 0,37
  avec. « La chaîne d'explication ? » ✓ « 2-DG → hexokinase inhibée → peu de glucose-phosphate → peu d'acide
  pyruvique dans la mitochondrie → peu d'ATP → moins de divisions » ✗ « 2-DG → chaîne respiratoire bloquée →
  peu d'ATP → moins de divisions » (cible confondue : l'hexokinase agit dans le hyaloplasme) ✗ « 2-DG →
  hexokinase inhibée → la cellule fermente → autant d'ATP » (fermentation crue aussi rentable). **Après** : la
  ligne du corrigé citée (« Traitement par 2-DG → Inhibition de l'enzyme Hexokinase → Faible transformation du
  glucose en Glucose-P → Faible quantité de l'acide pyruvique au niveau mitochondrial → Faible synthèse d'ATP →
  Réduction du nombre des divisions cellulaires → Régression du cancer », 0,75 pt), puis « Comparaison » 0,25 et
  « Vérification de l'hypothèse » 0,25.

**Le second, que l'élève complète : SVT (filière PC), 2024, session normale, NS 34F, Exercice 1 (5 pts),
questions 2 (1 pt) et 3 (2 pts)** ; corrigé NR 34F p. 1. Souris WT et Cox6A, régime riche en graisses ; doc. 3 :
température (Cox6A 38 °C, WT 37 °C) et quantité d'UCP (6 et 2 UA) ; donnée 2 : l'UCP, dans la membrane interne,
« agit comme un canal responsable de l'augmentation de la perméabilité de cette membrane aux protons H⁺ » ;
doc. 4 : le schéma de la membrane avec C_I à C_IV, l'UCP et l'ATP synthase. L'élève choisit **deux** lignes.
- **`bac-2`** Q · « Q2 : la déduction ? » ✓ « Chez les souris Cox6A, la quantité élevée d'UCP entraîne une
  libération importante de chaleur » ✗ « Chez les souris Cox6A, l'UCP fait plus d'ATP, donc plus de chaleur »
  (un découpleur fait plus d'ATP) ✗ « Chez les souris Cox6A, l'UCP consomme l'O₂ et produit la chaleur » (UCP
  prise pour un complexe de la chaîne). **Après** : les deux « différences observées » (0,25 + 0,25) et la
  déduction du corrigé (0,5).
- **`bac-2-q3`** Q · « Q3 : la chaîne d'explication ? » ✓ « C_IV moins actif → UCP plus active → retour des H⁺
  vers la matrice par l'UCP → gradient dissipé en chaleur → dépenses accrues → perte de poids » ✗ « … → retour
  des H⁺ par l'ATP synthase → plus d'ATP → perte de poids » (découpleur qui fait de l'ATP) ✗ « … → l'UCP pompe
  les H⁺ vers l'espace intermembranaire → gradient renforcé → perte de poids » (sens des H⁺ inversé). Les trois
  options partent du même début (« C_IV moins actif → UCP plus active ») et ne diffèrent que par la suite.
  **Avant** : doc. 4 redessiné, sans flèche de H⁺ sur l'UCP. **Après** : la ligne du corrigé
  citée (« Diminution de l'activité enzymatique du complexe IV chez les souris Cox6A → Augmentation de
  l'activité de l'UCP → Retour (Important) des protons H⁺ vers la matrice à travers la protéine UCP →
  Dissipation du gradient de protons H⁺ sous forme de chaleur → Augmentation des dépenses énergétiques → Perte
  de poids (Protection contre l'obésité) », 1,5 pt) et « Vérification de l'hypothèse » 0,5 pt.

**La Partie I (restitution, 5 pts) : un item réel, sous sa forme d'examen.**
- **`bac-p1-sens`** Q · SVT (filière PC), 2024, rattrapage, RS 34F, Partie I, I.2 (« Déterminer le sens de
  déplacement des protons H⁺ dans la mitochondrie au cours : a. du fonctionnement de la chaîne respiratoire.
  (0.25pt) b. du fonctionnement de la sphère pédonculée. (0.25 pt) ») ; corrigé RR 34F p. 1. ✓ « a : de la matrice
  vers l'espace intermembranaire ; b : de l'espace intermembranaire vers la matrice » ✗ « a : de l'espace
  intermembranaire vers la matrice ; b : de la matrice vers l'espace intermembranaire » (sens inversé) ✗ « a et
  b : de la matrice vers l'espace intermembranaire » (la turbine prise pour une pompe). **Après** : les deux lignes
  du corrigé, 0,25 + 0,25.
- Deux définitions réelles vivent dans les fiches de mots, **citées comme « une définition acceptée »** (les deux
  corrigés écrivent « Accepter toute définition correcte telle que ») : [[chaine-respiratoire]] (NR 32F 2024 I.b,
  0,5 pt : « ensemble de transporteurs d'électrons au niveau de la membrane mitochondriale interne responsables
  des réactions d'oxydoréduction ») et [[fermentation-lactique]] (RR 34F 2024 I.1, 0,5 pt : « Dégradation
  incomplète du glucose dans le hyaloplasme en absence du dioxygène (en anaérobiose) avec production de l'acide
  lactique et d'une faible quantité d'énergie »).
- Les QCM de NS 34F 2024 Partie I, II.1 à II.3 (glycolyse : « 2 pyruvates, 2ATP et 2NADH,H⁺ » ; CO₂ « du
  pyruvate en éthanol » ; fermentation dans le sarcoplasme « anaérobies qui produisent du lactate et de l'ATP » ;
  corrigé NR 34F : (1, a) ; (2, a) ; (3, c)) nourrissent le gabarit 4 et le gabarit 2, sous leur forme.

---

## 7. Les exercices générés (`components/pilote/exercices/respiration-fermentation.js`)

Format de `genetique-humaine.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le
gabarit rejette tout tirage où deux options ont la même valeur. Taux de la chaîne : **3 et 2 seulement** (ceux
des sujets), donnés dans un NB comme au bac. Barèmes : ceux des corrigés cités, sinon « indicatif ». Courbes :
« courbes modèles ». Inhibiteurs nommés : seulement ceux des sujets lus ou de la bible (cyanure / HCN, 2-DG,
UCP), plus le dinitrophénol de la leçon.

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `exao` | 2 | 1.1.1, 1.1.3, 1.1.4, 1.1.9 (SVT = PC) | matériel : levures (70 %) ou mitochondries isolées (30 %) ; événements tirés dans l'ordre : glucose ou pyruvate injecté, arrêt de l'aération, cyanure ; durée 15 à 30 min, pentes tirées dans `outils` (O₂ entre 3 et 15 µmol/L/min, valeurs « modèles ») ; questions : décrire (choisir la phrase), calculer la quantité d'O₂ consommée entre deux instants (lecture graduée), déduire la voie (respiration / fermentation), choisir le témoin, **représenter** : choisir la courbe qui représente un tableau de 5 valeurs | témoin jugé inutile ; tout CO₂ vient de la respiration ; glucose dans la mitochondrie (seule réponse fausse quand le matériel est « mitochondries » et l'injection « glucose ») ; cyanure qui accélère ; lecture d'une valeur au lieu d'un écart ; axes confondus |
| 2 | `bilan` | 1-2 | 1.1.5, 1.1.7, 1.1.10 | étape : glycolyse, oxydation de *n* pyruvates (1 à 4), respiration de *n* glucoses (1 à 3), fermentation (alcoolique ou lactique) de *n* glucoses ; document fourni sous la forme NS 32F (molécules listées par lieu) ou RS 34F (RH₂ en bloc, « 34 ATP ») ; réponse : ATP, RH₂ (avec ses formes), CO₂ ; une fois sur trois, la question QCM sous la forme NS 34F II.2 | investissement oublié ; un seul pyruvate ; RH₂ compté comme ATP ; FADH₂ compté à 3 ; glycolyse comptée dans les pyruvates ; « sans O₂, aucun ATP » ; « la fermentation ajoute des ATP » ; Krebs source de l'ATP |
| 3 | `rendement` | 2 | 1.1.8 | voie : respiration (38 ATP) ou fermentation (2 ATP) ; énergie du glucose 2 860 kJ/mol et de l'ATP 30,5 kJ/mol, **données dans l'énoncé** (valeurs à vérifier, §9.3 ; tirage bloqué tant qu'elles ne le sont pas) ; second temps optionnel : masse de glucose (9 à 90 g, M = 180 g/mol) → énergie stockée dans l'ATP, en kJ ; arrondi au dixième de pourcent | 30,5 oublié ; rapport inversé ; × 100 oublié ; la respiration prise pour référence ; masse prise pour des moles |
| 4 | `localisation` | 1 | 1.1.2, 1.1.6 | objet tiré : une étape (glycolyse, décarboxylation oxydative, cycle de Krebs, chaîne respiratoire, phosphorylation de l'ADP, fermentation), une enzyme repère (hexokinase → hyaloplasme ; citrate synthase, MDH → matrice ; **SDH → « mitochondrie, cycle de Krebs »**, jamais « matrice » seule, voir §9.3 ; LDH → hyaloplasme), ou un repère d'ultrastructure à nommer (schéma numéroté de 1 à 6) ; réponse : la structure | Krebs dans le hyaloplasme ; chaîne dans la matrice ; fermentation dans la mitochondrie ; ATP synthase sur la membrane externe ; glucose dans la mitochondrie |
| 5 | `inhibiteur` | 2-3 | 1.1.3, 1.1.4, 1.1.5 | agent : cyanure (complexe IV), découpleur (UCP ou dinitrophénol : perméabilité aux H⁺), 2-DG (hexokinase), absence d'O₂ ; question tirée : effet sur O₂ consommé, ATP produit, gradient de H⁺, chaleur (tableau à cocher, trois lignes, chaque ligne une question), puis **la chaîne d'explication** sous la forme « → » des corrigés (NR 32F Q3, NR 34F Q3) : l'élève choisit la chaîne juste parmi trois ; niveau 3 : proposer l'expérience qui éprouve l'hypothèse (forme 1.1.3) | cyanure qui fait consommer plus d'O₂ ; découpleur qui fait plus d'ATP ; ATP réserve (« l'ATP tient ») ; cible confondue (2-DG sur la chaîne) ; sens des H⁺ inversé ; la glycolyse indépendante de la chaîne |

Aucun gabarit pour le schéma de synthèse (`1.1.10`, `1.3.1`) : il se fait en manipulation dans la leçon
(`synthese`) ; un tirage le réduirait à des étiquettes (§10 q. 6).

---

## 8. Trois étapes rédigées en exemple

### 8.1 `pompes` (le sens des H⁺)

```js
{ cle: "pompes", beat: 5, scene: "barrage", sujet: "le sens des H⁺ dans la chaîne respiratoire",
  set: { nm: 1, e: 0, pomp: 0, H: 0, sens: 0, syn: 0, ph: 0, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0 },
  seq: [{ p: { e: 1 }, d: 1500 }],
  text: ["Les électrons des RH₂ descendent la chaîne, de complexe en complexe, jusqu’à l’O₂.",
    "Leur chute fait passer des ions H⁺ d’un côté à l’autre de la membrane interne.",
    { t: "Dans quel sens ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { pomp: 1, H: 1 }, d: 1500 }, { p: { sens: 1 }, d: 500 }],
    ...VF([
    ["de la matrice vers l’espace intermembranaire", true,
     "Oui. C_I, C_III et C_IV pompent les H⁺ hors de la matrice : ils s’entassent entre les deux membranes."],
    ["de l’espace intermembranaire vers la matrice", false,
     "Tu as inversé le sens. Les pompes chassent les H⁺ hors de la matrice ; leur retour se fait par un autre passage.",
     "Les RH₂ sont dans la matrice : d’où partent les H⁺ qu’ils libèrent ?"],
    ["aucun : ce sont les électrons qui la traversent", false,
     "Tu as confondu électrons et ions H⁺. Les électrons suivent la membrane d’un complexe à l’autre ; ce sont les H⁺ qui la traversent.",
     "Suis le trait des électrons : passe-t-il d’un côté à l’autre ?"]]),
    apres: { html: "Ligne de copie (forme du corrigé RR 34F 2024) : « au cours du fonctionnement de la chaîne respiratoire : de la matrice vers l’espace intermembranaire »." } } }
```
Avant : la mitochondrie en coupe, les noms de la forme NS 34F doc. 4 ; la sphère pédonculée dessinée,
immobile ; aucun H⁺, aucune flèche de H⁺ ; le trait des électrons avance pendant `seq`. Les trois options ont 44
à 47 caractères (A5). Le retour juste nomme les trois complexes qui pompent (C_II ne pompe pas, voir `bilan-34`).
Un seul changement : les H⁺ s'entassent, puis leurs flèches.

### 8.2 `pari-fuite` (pari 1 : une membrane percée)

```js
{ cle: "pari-fuite", beat: 6, scene: "barrage", sujet: "le découplage : membrane perméable aux H⁺",
  set: { nm: 1, e: 1, pomp: 1, H: 1, sens: 1, syn: 1, ph: 1, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0, tag: "1933 · dinitrophénol" },
  text: ["1933 : un médicament amaigrissant, le dinitrophénol, fait repasser les H⁺ à travers la membrane interne.",
    "Ils reviennent dans la matrice sans passer par l’ATP synthase.",
    { t: "Que deviennent la consommation d’O₂ et la production d’ATP ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { fuite: 1 }, d: 800 }, { p: { H: 0.25, syn: 0.2 }, d: 1500 }],
    ...BET([
    ["O₂ toujours consommé ; ATP en forte baisse",
     "C’est ce qui arrive. Les électrons tombent toujours jusqu’à l’O₂ ; mais les H⁺ repassent par la fuite, et la turbine ralentit."],
    ["O₂ et ATP s’arrêtent tous les deux",
     "La chaîne ne s’arrête pas : rien ne bloque les électrons. Seul le retour des H⁺ change de chemin : l’ATP baisse, l’O₂ est toujours consommé."],
    ["O₂ et ATP augmentent tous les deux",
     "L’O₂ est bien toujours consommé, mais l’ATP baisse : les H⁺ qui passent par la fuite ne font pas tourner la turbine."]]),
    apres: { html: "Le dinitrophénol a été interdit en 1938 aux États-Unis : trop dangereux. La chaîne tourne, l’ATP manque." } } }
```
Avant : le barrage en marche depuis `mitchell` (turbine, compteur d'ATP, pH bas) ; aucune fuite dessinée ;
le tag de date. Pari de prédiction : aucune option marquée juste, la révélation tranche. Ce que la révélation
montre : la fuite s'ouvre, l'entassement des H⁺ retombe, la turbine ralentit, les électrons continuent (donc
l'O₂ est consommé). La chaleur n'est **pas** montrée : c'est l'étape suivante (`chaleur`). Faits affichés : la
date, l'usage amaigrissant, le mécanisme (protonophore), l'interdiction en 1938 [V, §9.1] ; aucun chiffre de
victimes. Note d'exactitude : la consommation d'O₂ **augmente** avec un découpleur (contrôle respiratoire levé) ;
le retour du pari 3 dit « l'O₂ est bien toujours consommé », sans affirmer la hausse, faute de source lue (§9.3).

### 8.3 `bac-q1` (SVT 2024 N, Ex. 1, Q1 : le bilan des deux pyruvates)

```js
{ cle: "bac-q1", beat: 12, scene: "bac", sujet: "le bilan énergétique sur un document (SVT 2024 N)",
  set: { jeu: "s24", q: 1, n: 0, mit: 1 },
  text: ["SVT, filière SVT, 2024, session normale, exercice 1, question 1 (0,75 pt).",
    "Le NB du sujet : 1 (NADH, H⁺) libère 3 ATP ; 1 FADH₂ libère 2 ATP."],
  deriv: [
    { tex: "\\text{hyaloplasme : 2 acide pyruvique, 2 (NADH, H}^+\\text{), 2 ATP}", alt: "hyaloplasme : 2 acide pyruvique, 2 (NADH, H+), 2 ATP", r: "première ligne du corrigé, 0,25 pt" },
    { tex: "\\text{mitochondrie : 8 (NADH, H}^+\\text{) ; 2 FADH}_2\\text{ ; 2 ATP}", alt: "mitochondrie : 8 (NADH, H+) ; 2 FADH2 ; 2 ATP", r: "2 + 6 (NADH, H⁺) : décarboxylation, puis cycle" }],
  pari: { label: "Réponds", reveal: [{ p: { n: 3 }, d: 600 }],
    ...VF([
    ["(8 × 3) + (2 × 2) + 2 = 30 ATP", true,
     "Oui : c’est la ligne du corrigé, « Donc le bilan est (8x3) + (2x2) +2=30 ATP », 0,5 pt."],
    ["(10 × 3) + (2 × 2) + 4 = 38 ATP", false,
     "Tu as compté la glycolyse. La question porte sur les deux pyruvates, dans la mitochondrie seulement.",
     "Où sont produits les 2 (NADH, H⁺) et les 2 ATP de la première ligne ?"],
    ["(6 × 3) + (2 × 2) + 2 = 24 ATP", false,
     "Tu as oublié les 2 (NADH, H⁺) de la décarboxylation : le pyruvate en libère avant d’entrer dans le cycle.",
     "Combien de (NADH, H⁺) le document montre-t-il entre les pyruvates et l’acétyl-CoA ?"]]),
    apres: { html: "Corrigé NR 32F : « Les molécules énergétiques issues de l’oxydation complète de deux molécules d’acide pyruvique au niveau de la mitochondrie sont : 8 (NADH, H⁺) ; 2FADH₂ ; 2ATP. Donc le bilan est (8x3) + (2x2) +2=30 ATP » (0,5 pt)." } } }
```
Avant : la scène `bac` montre le document 1 redessiné et le cadre de la mitochondrie souligné (`mit:1`, laissé
par `bac-doc`) ; la question n'apparaît qu'après les deux lignes de `deriv` (règle du kit). Les trois options
ont la même forme, 30 à 32 caractères (A5) ; trois résultats distincts (B3). La notation est celle du sujet
(`(NADH, H⁺)`), pas `RH₂` : on ne reformule pas une citation. **Préalable** : transcription et second lecteur
(§10 q. 7).

---

## 9. Histoire, sources, à vérifier

### 9.1 Histoire (trois places, chacune un pari ou une question)

1. **Pasteur, 1857** (`pasteur`, `retour-pasteur`). [V] « In 1857, microbiologist Louis Pasteur showed that
   aeration of yeasted broth causes cell growth to increase while the fermentation rate decreases »
   ([Pasteur effect](https://en.wikipedia.org/wiki/Pasteur_effect), relu le 2026-12-12). La leçon dit
   exactement cela, sans chiffre ni détail d'expérience ; l'explication par 38 contre 2 ATP est un
   raisonnement de la leçon, pas une citation.
2. **Mitchell, 1961** (`mitchell`). [V] article de 1961 dans *Nature*, « Coupling of Phosphorylation to Electron
   and Hydrogen Transfer by a Chemi-Osmotic type of Mechanism » ; prix Nobel de chimie 1978
   ([Peter D. Mitchell](https://en.wikipedia.org/wiki/Peter_D._Mitchell)) ; « a radical proposal at the time,
   and was not well accepted » ; « no high energy intermediate was ever found »
   ([Chemiosmosis](https://en.wikipedia.org/wiki/Chemiosmosis)), relus le 2026-12-12. La bible dit « jugée
   hérétique » et « laboratoire privé » : **non confirmé** (Glynn Research Ltd était « a charitable company ») ;
   la leçon dit seulement « peu acceptée ».
3. **Le dinitrophénol, 1933** (`pari-fuite`). [V] Tainter (Stanford) « published successful results in 1933 » ;
   « In living cells, DNP acts as a protonophore » ; « It dissipates the proton gradient across the
   mitochondrial membrane » ; « Instead of producing ATP, the energy of the proton gradient is lost as heat » ;
   interdit à la consommation humaine par la loi de 1938 ([2,4-Dinitrophenol](https://en.wikipedia.org/wiki/2,4-Dinitrophenol),
   relu le 2026-12-12). Aucun chiffre d'usagers ni de victimes affiché.

### 9.2 Faits affichés et leurs sources

- **Sujets et corrigés officiels lus le 2026-12-12** (images des pages) :
  SVT 2024 N, NS 32F ([sujet](https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-normal-SVT-BIOF.pdf),
  p. 1-3) et NR 32F ([corrigé](https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2024-normale-corrige.pdf),
  p. 1-2) ; PC 2024 N, NS 34F ([sujet](https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-normal-SPC-BIOF.pdf),
  p. 1-3) et NR 34F ([corrigé](https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-normale-corrige.pdf),
  p. 1-2) ; PC 2024 R, RS 34F ([sujet](https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-sujet.pdf),
  p. 1-3, dont le doc. 5 aux RH₂) et RR 34F ([corrigé](https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-corrige.pdf),
  p. 1-2). Statut : **lu, un lecteur** ; à transcrire.
- **Un cours marocain de 2ème Bac** (M. Kammah, moutamadris.ma, 18 p., [PDF](https://moutamadris.ma/wp-content/uploads/2020/03/cours-svt-2bac-sp-international-fr-1-3.pdf),
  lu le 2026-12-12) [S] : montage ExAO des levures ; levures aérobies et anaérobies au microscope électronique ;
  glucose au ¹⁴C (tableau G / P / K par compartiment) ; mesure du pH après injection d'O₂ à des mitochondries
  (« la membrane externe … est perméable aux proton H⁺ ») ; vésicules de membrane interne, trois milieux (pH 7 / 7,
  4 / 8,5 avec sphères, 4 / 8,5 sans) ; 2 860 kJ, 30,5 kJ, « 40% », « 2% » ; NADH₂ → 3 ATP, FADH₂ → 2 ; « sphérules
  pédonculées ». Ce n'est **pas** le manuel officiel : les types de documents servent de modèle aux scènes ; aucune
  valeur n'est affichée sur sa seule foi, sauf celles du §9.3 marquées.
- **Cyanure** : « Cyanide, azide, and carbon monoxide all bind to cytochrome c oxidase » ; « the last enzyme in
  the respiratory electron transport chain » ; « transfers them to one oxygen molecule and four protons,
  producing two molecules of water » [V] ([Cytochrome c oxidase](https://en.wikipedia.org/wiki/Cytochrome_c_oxidase)).
  Que l'O₂ cesse d'être consommé et l'ATP de la chaîne de se faire : **déduit** (et attendu par PC 2026 N, bible E1).
- **ATP** : hydrolyse « −30.5 kJ/mol … under standard conditions » ; « Each equivalent of ATP is recycled
  1000–1500 times during a single day » [V] ([Adenosine triphosphate](https://en.wikipedia.org/wiki/Adenosine_triphosphate)).
- **Fermentation lactique dans les cellules musculaires** : NS 34F 2024, QCM II.3 et corrigé (3, c) [V, un
  lecteur].
- Recherche de sujets : la recherche web n'a trouvé **aucun** autre sujet marocain transcrit en texte ; les
  sujets français (cyanure, laurier-cerise, ECE 2025) n'ont pas été utilisés.

### 9.3 À vérifier avant mise en ligne (rien de ceci n'est affiché comme sûr)

- **Transcription des trois sujets 2024** (NS 32F Ex. 1 et Partie I, NS 34F Ex. 1 et Partie I, RS 34F Partie I et
  doc. 5) dans `docs/sujets/svt/energie.md`, avec un second lecteur, avant d'écrire la partie 12 et les fiches
  [[chaine-respiratoire]], [[fermentation-lactique]].
- **2 860 kJ par mole de glucose** : vu dans un cours marocain seulement ; selon les ouvrages, 2 840, 2 860 ou
  2 870 kJ (enthalpie ou enthalpie libre). À lire dans le manuel marocain ou un sujet. D'ici là, le gabarit 3 est
  bloqué et l'étape `rendement-resp` affiche la valeur avec « donnée de l'énoncé ».
- **Arrondi attendu** : 40,5 % (calculé) ou « 40 % » (cours) ; 2,1 % ou « 2 % ». Aucun corrigé lu ne calcule de
  rendement.
- **Notation des équations de fermentation** (« + 2 ATP », « 2 ADP + 2 Pi ») : cours seulement ; aucun corrigé lu.
- **SDH** : les sujets la donnent comme « enzyme du cycle de Krebs » ; elle est liée à la membrane interne
  (complexe II), pas soluble dans la matrice. Règle du gabarit 4 : jamais « matrice » comme seule réponse pour la
  SDH. À relire par le second lecteur scientifique.
- **Découpleur et O₂** : la hausse de la consommation d'O₂ sous découpleur n'est pas affirmée (aucune source lue
  ne le dit) ; la leçon dit « toujours consommé ».
- **Expérience des vésicules** (trois milieux) : connue du cours [S] ; non attribuée à un sujet ; valeurs de pH
  à ne pas afficher comme mesures tant qu'une source n'est pas lue (la scène dit « plus acide », « moins acide »).
- **Le pH de l'espace intermembranaire** (`ph-espace`) : qualitatif seulement ; la mesure réelle porte sur la
  suspension (membrane externe perméable) [S].
- **Mitochondries isolées et glucose** (`mito-isolees`) : fait classique, déduit du tableau ¹⁴C du cours [S] ;
  aucune source primaire lue.
- **PC 2026 N** (manioc, HCN, complexe IV), **SVT 2023 N** (NARP), **SVT 2026 N** (fibres) : connus par la bible
  seulement ; non lus. Le sujet PC 2026 N n'a pas été retrouvé (bible, `verification-svt.md` §6).
- **Les sujets ont-ils déjà donné d'autres taux** (2,5 et 1,5) ? Non vu dans les trois sujets lus ; à surveiller
  pour le gabarit 2.
- **Bible E1, « 3ème année collège, respiration » et « la cellule, rappel illustré »** : contenu exact du collège
  non vérifié (prérequis de `v-savoir`).
- **L'acide lactique et la brûlure musculaire** : non traité ici ; à trancher dans la leçon du muscle.
- **Pasteur** : le détail de l'expérience de 1857 (milieu, mesures) ; la leçon n'affiche que la phrase du §9.1.

---

## 10. Questions au propriétaire (le défaut sera pris)

1. **Notation des coenzymes.** Les sujets lus utilisent **les deux** : `RH₂` (RS 34F 2024, doc. 5) et `(NADH, H⁺)`
   / `FADH₂` (NS 32F 2024, NS 34F 2024). Le bilan de 34 ATP exige de distinguer les deux formes (3 et 2 ATP).
   **Défaut** : le texte de la leçon dit `RH₂` (« transporteur d'hydrogène ») ; dès qu'on compte, il écrit
   « RH₂ : NADH,H⁺ ou FADH₂ » ; les étapes du bac citent chaque sujet tel quel ; la fiche [[rh2]] donne
   l'équivalence. Pas de `R'H₂` (aucun sujet lu ne l'écrit).
2. **Le bilan de 38.** **Défaut** : 38 est présenté comme « le bilan avec les taux que donnent les sujets », jamais
   comme une constante mesurée ; ni 36, ni 30 à 32 dans la leçon (enrichissement hors leçon).
3. **La scène `barrage`** est une copie adaptée de `circuit` (dipole-rc) : même structure (boucle, accumulation de
   part et d'autre d'un isolant, lampe qui s'allume par le retour, interrupteur, branche parallèle), dessin
   biologique. **Défaut** : on la tient pour une adaptation, pas un type nouveau. Si vous jugez que c'en est un :
   repli sur `niveaux` (la chute) et `table` (les états), au prix d'une figure-clé moins parlante.
4. **Le dinitrophénol** comme place d'histoire (un médicament dangereux). **Défaut** : oui, sur un ton factuel,
   sans chiffre de victimes, avec l'interdiction de 1938.
5. **Un sujet de la filière PC comme second exemple** dans une leçon déclarée SVT et PC. **Défaut** : oui ; chaque
   étape dit sa filière ; les capacités sont les mêmes.
6. **Le schéma de synthèse** (`1.1.10`, `1.3.1`) n'a pas de gabarit d'exercice. **Défaut** : pas de gabarit ; la
   manipulation `synthese` le porte ; la leçon du muscle complétera `1.3.1`.
7. **Ordre de travail.** **Défaut** : transcrire d'abord les trois sujets 2024 (§9.3, second lecteur), puis écrire
   la leçon ; les étapes du bac ne s'écrivent pas sur la seule lecture de ce plan.
8. **Les enzymes repères** (hexokinase, SDH, MDH, citrate synthase, LDH) : fiches de mots et gabarit 4, comme
   outils de lecture. **Défaut** : oui ; la relation enzymes / fibres / effort reste au muscle (§1.5).
9. **Valeur 2 860 kJ.** **Défaut** : on attend la lecture du manuel marocain ; d'ici là, le rendement s'affiche avec
   « donnée de l'énoncé » et le gabarit 3 reste bloqué.
