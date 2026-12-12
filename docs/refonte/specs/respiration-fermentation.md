# Spec v3 : respiration cellulaire et fermentation (`svt/respiration-fermentation`)

> **Plan d'auteur, format allégé** (38 étapes, 6 gabarits) pour la leçon pilote `/pilote/respiration-fermentation`,
> filière SVT, et filière PC qui a les mêmes capacités. Carte [`10-premier-semestre.md`](../10-premier-semestre.md)
> ligne 10 (S1, unité 1, sept.-oct. ; le chapitre est **déjà passé** en classe : leçon de rattrapage). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md). Modèle de forme :
> [`genetique-humaine.md`](genetique-humaine.md). Fiche : bible E1 (frontière : E2). Remplace l'ancienne leçon
> `content/svt/liberation-energie-matiere-organique/` (§1.2).
> L'auteur suit ce plan ; il rédige les textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Tout
> compte d'ATP, de RH₂, de carbones, tout rendement, toute courbe ExAO est **calculé** par
> `respiration-fermentation-outils.js` ; les courbes sont un modèle, jamais présentées comme une mesure.
> **Sujets : préalable bloquant.** `docs/sujets/svt/` ne contient que `expression-information-genetique.md` et
> `meiose-fecondation-brassages.md` : **aucune** citation de la partie 12 ni des fiches [[chaine-respiratoire]],
> [[fermentation-lactique]] n'a aujourd'hui de source vérifiable dans le dépôt. Trois sujets 2024 et leurs
> corrigés ont été **lus le 2026-12-12 par un seul lecteur** (§6, §9.2) ; ils doivent être transcrits dans
> `docs/sujets/svt/energie.md` et relus par un second lecteur **avant d'écrire une ligne** de la partie 12 ou de
> ces deux fiches (§10, q. 7). Les PDF des sujets SVT 2024 N et PC 2024 R sont ceux déjà cités dans
> `meiose-fecondation-brassages.md` (l. 137-144, 216-223, 301) : il suffit d'y transcrire l'exercice énergie.
> **Levée le 2026-12-12 (q. 7 appliquée) :** les exercices énergie de NS 32F 2024, NS 34F 2024 et RS 34F 2024, avec leurs corrigés et leurs blocs de Première partie, sont transcrits dans `docs/sujets/svt/energie.md` et vérifiés par un second lecteur (re-fetch indépendant, diff, figures mesurées). **Toute citation de la partie 12 et des deux fiches se recopie depuis ce fichier**, pas depuis ce plan. RA 34F 2026 et NS 32F 2026 : non trouvés (q. 11 reste ouverte). Doc. 5 de RS 34F : les 2 RH₂ de la glycolyse et de l'acétyl-CoA rejoignent la flèche du cycle ; « 12RH₂ » est le total.
> **Partie 10** : bloquée à la mise en ligne tant que 2 860 kJ n'est pas lu dans une source d'examen (§9.3, B9).

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

Le texte est celui de `svt-svt.yaml` (l. 124-133, 159) ; la colonne PC donne `svt-pc.yaml` (l. 112-121, 147)
quand il diffère.

| Id (SVT = PC) | Page | Libellé (`svt-svt`) | Écart `svt-pc` | Où |
|---|---|---|---|---|
| 1.1.1 | 8 | Comparer la respiration et la fermentation à partir de l'exploitation de données d'observation et d'expérimentation ; | identique | `exao-sans-o2`, `bilan-2`, `retour-pasteur`, gabarit 1 |
| 1.1.2 | 8 | Montrer / Mettre en évidence la relation entre la respiration, la fermentation et les structures cellulaires intervenant à partir de l'exploitation de données ; | « Montrer / mettre en évidence … à partir de l'exploitation de données d'observation et d'expérimentation ; » | `mito-levures`, `radio-c14`, `mito-isolees`, gabarits 4 et 6 |
| 1.1.3 | 8 | Appliquer le raisonnement scientifique (formuler un problème, proposer et éprouver / vérifier une hypothèse, proposer un protocole expérimental…) sur des données liées à la respiration et à la fermentation ; | identique | `exao-glucose` (témoin), `mito-levures` (hypothèse), `mito-isolees` (l'éprouver, juste après), `mitchell` (une hypothèse et son épreuve), gabarit 5 |
| 1.1.4 | 8 | Déduire les conditions de la respiration et de la fermentation à partir de l'exploitation de données d'observation et d'expérimentation ; | « … à partir de l'exploitation **des** données … » | `exao-sans-o2`, `pari-sans-o2`, gabarit 1 |
| 1.1.5 | 8 | Déterminer les étapes essentielles des réactions responsables de la libération de l'énergie emmagasinée dans la matière organique, et déduire le bilan énergétique. | « déterminer … et déduire **son** bilan énergétique ; » | parties 3 à 8, gabarits 2 et 6 |
| 1.1.6 | 8 | Décrire la structure et l'ultrastructure de la mitochondrie et les mettre en relation avec les réactions de la respiration cellulaire ; | « Décrire **les constituants,** la structure et l'ultrastructure … » | `ultra` (constituants dans l'`apres`), gabarits 4 et 6 (légende) |
| 1.1.7 | 8 | Comparer le bilan énergétique de la respiration et de la fermentation ; | identique | `bilan-2`, `retour-pasteur` |
| 1.1.8 | 8 | Calculer le rendement énergétique de la respiration et de la fermentation ; | identique | partie 10 (bloquée, §9.3), gabarit 3 (bloqué) |
| 1.1.9 | 8 | Représenter graphiquement les aspects de la respiration et de la fermentation ; | identique | `exao-pente` (**M** : l'élève choisit l'échelle et place les points), gabarit 1 (vérification seulement) |
| 1.1.10 | 8 | Réaliser un schéma de synthèse du bilan énergétique de la respiration et de la fermentation. | identique | `synthese` (**M** : placer **et relier** les blocs, compter les ATP) |
| 1.3.1 | 9 | Réaliser un schéma de synthèse de la consommation de la matière organique et du flux d'énergie dans la cellule. | identique | **partiel** : `synthese`, sans la partie muscle (§1.5) ; **non comptée comme couverte** tant que la leçon du muscle n'existe pas (§10 q. 10) |

Connaissances du cadre (p. 8, identiques sauf la dernière) : « Notion de respiration ; », « Notion de
fermentation ; », « Les étapes essentielles de la glycolyse ; », « Bilan énergétique de la glycolyse ; »,
« Structure et ultrastructure de la mitochondrie ; » (PC : « ultra-structure »), « Les étapes essentielles du
cycle de Krebs ; », « Bilan énergétique du cycle de Krebs ; », « La chaine respiratoire et la phosphorylation
oxydative; », « Bilan énergétique de la respiration ; », « Les étapes essentielles de la fermentation ; »,
« Bilan énergétique de la fermentation ; », « Le rendement énergétique de la respiration et de la
fermentation. » (PC : « Le rendement énergétique. »).

**Pour comprendre, pas exigé au bac** (jamais la bonne réponse d'un gabarit, jamais un leurre) : quels complexes
pompent (C_II ne pompe pas), et l'entrée de FADH₂ à C_II comme explication du taux 2. Le cadre dit seulement « La
chaine respiratoire et la phosphorylation oxydative » ; le NB des sujets donne les taux 3 et 2 sans les expliquer.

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
- « Plusieurs dizaines de kilogrammes d'ATP par jour » (R1) : non sourcé ; remplacé par « chaque ATP est
  recyclé 1 000 à 1 500 fois par jour » [V] (§9.2), dans l'`apres` de `pari-cyanure`.
- R8, prompt 2c (des bactéries lactiques qui « auraient pu respirer ») : retiré, le fait n'est pas vérifié.
- Le mot « rendement » n'existait pas : partie 10 entière (`1.1.8`).
- Les enzymes que les sujets donnent comme repères (hexokinase, SDH, MDH, citrate synthase, LDH) : absentes ;
  ajoutées comme fiches de mots (lecture de documents, pas matière d'examen en soi).

### 1.3 Hors périmètre

Le nom des dix réactions de la glycolyse et des intermédiaires du cycle (seuls « hexokinase », « acétyl-CoA »,
« éthanal » et « acides organiques du cycle » apparaissent, comme dans les documents des sujets et le cours) ; les
navettes du NADH cytosolique et le bilan « 36 » ; les rapports modernes (2,5 et 1,5 ATP, total 30 à 32) : un
enrichissement signalé comme tel, **jamais** affiché dans la leçon (§10 q. 2) ; le mécanisme rotatif de l'ATP
synthase ; les autres substrats (lipides, protéines) ; la photosynthèse ; les fermentations industrielles et le
nom des micro-organismes des produits marocains (bible « à vérifier ») ; l'histoire de Lavoisier, Buchner, Krebs
(bible E1) : non affichée (trois places au plus, §9.1).

### 1.4 Filières et forme d'examen

| | SVT | PC | SM-A | SM-B |
|---|---|---|---|---|
| Capacités | `svt-svt 1.1.1-1.1.10`, `1.3.1` | `svt-pc 1.1.1-1.1.10`, `1.3.1` : mêmes ids, écarts de libellé du §1.1 sans effet sur le contenu, sauf « les constituants » (1.1.6), traités dans `ultra` pour les deux | absent (`svt-sma.yaml` l. 4 : « Génétique seulement : ni énergie ») | pas de cadre SVT dans `docs/referentiel/` |
| Poids | domaine 1 ; 15 ou 25 % de l'épreuve, 3 ou 5 pts (C-S1 p. 22, `svt-svt.yaml` l. 94) | domaine 1, 25 %, 5 pts (C-S2 p. 19 ; `svt-pc.yaml` l. 84) | | |
| **Forme 2025 (cadre)** | l'énergie est **soit** toute la Partie I (5 pts de restitution : QCM, vrai / faux, appariement, sériation, définir, légender un schéma ; C-S1 p. 20, `svt-svt.yaml` l. 60), **soit** un exercice de Partie II (3 pts) ; **jamais les deux** (« 0% si ce domaine principal figure dans la partie I », l. 94) | **soit** la Partie I (5 pts, mêmes formes ; C-S2 p. 17), **soit** un exercice de Partie II (5 pts) ; jamais les deux (`svt-pc.yaml` l. 46-48, 84) | | |
| Forme vue, **sujets antérieurs au cadre 2025** (2024, Partie I mixte : `verification-svt.md` l. 163, 167, 227-228) | Partie I : « Définissez … La chaîne respiratoire » (2024 N) **et** Partie II : exercice de 3 pts, bilan sur document puis inhibiteur (2024 N, 2-DG) | Partie I : QCM glycolyse et fermentation (2024 N), « sens de déplacement des protons H⁺ » (2024 R) ; Partie II : exercice de 5 pts, découplage (UCP, 2024 N), endurance + document 5 (2024 R) | | |
| Forme vue, **sujets 2026** (conformes au cadre ; `verification-svt.md` l. 195-213) | NS 32F 2026 : énergie en Partie II-1 (3 pts), côté muscle (fibres, SDH, MDH, LDH) : frontière §1.5 ; **non lu** | RA 34F 2026 (corrigé seul, sujet non retrouvé) : Partie II-1 (5 pts), manioc, HCN, complexe IV, O₂ consommé, ATP, sphères pédonculées ; **non lu** | | |

Une seule leçon, déclarée pour **SVT et PC** sans parcours par filière : le contenu est le même. Les deux
exemples du bac (§6) viennent l'un de la filière SVT, l'autre de la filière PC ; chaque étape dit sa filière, et
**chaque exemple 2024 dit « sujet antérieur au cadre 2025 »** : en 2025 et après, l'élève n'aura pas à la fois une
Partie I et un exercice de Partie II sur l'énergie. La leçon prépare donc les **deux** formes : la restitution
(gabarit 6, `bac-p1-sens`) et l'exercice sur documents (gabarits 1 à 5, `bac-doc` à `bac-2-q3`).

### 1.5 Frontière avec le muscle (leçon à part, bible E2)

Le domaine « énergie-muscle » tombe dans 9 sujets SVT sur 10 (bible E1) et les sujets **mélangent** les deux
sous-domaines dans un même exercice (RS 34F 2024 : fibres I / II puis document 5, la chaîne et l'ATP synthase ;
NS 34F 2024 : QCM 3 fermentation « dans le sarcoplasme », QCM 4 bandes du sarcomère ; NS 32F 2026 II-1 : fibres,
SDH, MDH, LDH, non lu). La frontière est donc tracée par **capacité**, pas par sujet.

| Cette leçon (`1.1.x`, `1.3.1` partiel) | La leçon du muscle (`1.2.1` à `1.2.9`, `1.3.1` complet) |
|---|---|
| respiration et fermentation **dans une cellule quelconque** (levure, cellule animale, mitochondries isolées) | myogramme, secousse, tétanos (`1.2.1`) |
| glycolyse, décarboxylation oxydative, cycle de Krebs, chaîne respiratoire, ATP synthase, leurs lieux | fibre au repos et contractée, sarcomère, myofilaments (`1.2.2`, `1.2.4`, `1.2.9`) |
| bilans 2 + 2 + 34 = 38 et 2 ; rendements calculés | phénomènes thermiques et chimiques de la contraction (`1.2.5`, `1.2.6`) |
| le fait que les cellules musculaires **peuvent** faire la fermentation lactique (un fait, révélé dans `lactique`, d'après NS 34F 2024 QCM 3) | **voies de régénération de l'ATP** : phosphocréatine, fermentation lactique, respiration (`1.2.7`) |
| les enzymes repères comme outils de **localisation** (SDH, MDH, citrate synthase : cycle de Krebs ; LDH : fermentation lactique ; hexokinase : glycolyse) | relation **voie / type d'effort**, fibres de type I et II, myoglobine, capillaires, entraînement (`1.2.8`) |
| schéma de synthèse cellulaire (`1.1.10`, `1.3.1` sans le muscle) | schéma de synthèse complet `1.3.1` (cellule + contraction) |

**Ce que cette leçon ne dit pas** : rien sur la durée d'un effort, rien sur « quelle voie selon l'effort »,
rien sur la phosphocréatine, ni sur les fibres. Le mot « muscle » n'apparaît que dans la révélation de `lactique`
(un fait) et dans `vers-muscle`.

**Le pont : `vers-muscle`** (étape 37, sans action, scène `end`) : « Une fibre musculaire qui se contracte
consomme de l'ATP sans arrêt. Comment le refait-elle, et lequel des deux chemins de cette leçon prend-elle
selon l'effort ? C'est la leçon suivante. » Elle n'enseigne rien ; elle annonce. La leçon du muscle reprendra
en prérequis : 38 et 2 ATP, le rôle de l'O₂, la fermentation lactique, les enzymes repères (sa `v-savoir`).

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `pasteur`).** 1857 : Pasteur cultive des levures dans un bouillon sucré, aéré ou non ;
avec de l'air, la croissance des cellules augmente et la fermentation diminue [V]. L'élève parie (plus /
autant / moins de levures avec de l'air). La révélation ne dit pas encore le mot « fermentation » (construit à
l'étape 5) : « avec air : plus de levures, moins d'alcool ». **Trois questions restent ouvertes** (`apres`, en
`fort`) : avec le même sucre, pourquoi plus de levures quand il y a de l'air ? Que fait l'air **dans** une
cellule ? Sans air, de quoi vit la levure ?

**Le retour (partie 9, `retour-pasteur`).** Avec O₂, un glucose donne 38 ATP ; sans O₂, 2 : 19 fois plus
d'énergie utilisable par glucose (calculé). La question 2 a été résolue par le barrage (parties 5-6), la 3 par la
fermentation (partie 8), la 1 ici.

Fil rouge : « **le glucose ne donne presque rien ; ce sont ses électrons, qui tombent jusqu'à l'O₂, qui
paient** », puis « **sans O₂, on ne garde que la petite monnaie de la glycolyse** ».

---

## 3. La chaîne des idées

1. La respiration des poumons apporte l'O₂ ; chaque cellule le consomme → 2. on mesure les échanges d'une
cellule (ExAO) : avec du glucose, O₂ baisse et CO₂ monte, et un témoin le prouve ; un tableau de mesures se
**trace** → 3. sans O₂, le CO₂ monte encore et de l'éthanol apparaît : la levure **fermente** ; une levure
aérobie a beaucoup de mitochondries : hypothèse → 4. le glucose devient pyruvate dans le **hyaloplasme** (¹⁴C) ;
des mitochondries isolées consomment l'O₂ avec du pyruvate, jamais avec du glucose : l'hypothèse est éprouvée →
5. glycolyse : 2 pyruvates, 2 ATP nets, 2 RH₂ → 6. la mitochondrie : deux membranes, deux compartiments, des
crêtes, des sphères pédonculées → 7. dans la matrice : tout le carbone part en CO₂ ; ce qui sort surtout, ce sont
des RH₂, presque pas d'ATP → 8. les électrons des RH₂ descendent la chaîne jusqu'à l'**O₂, accepteur final** ;
en les cédant, RH₂ redevient R, prêt à resservir → 9. leur chute pompe les H⁺ de la matrice vers l'espace
intermembranaire ; la membrane interne les retient : un **gradient** (le pH y est plus bas) → 10. le seul retour
est l'ATP synthase des sphères pédonculées : le retour des H⁺ fait l'ATP (Mitchell) → *pause* → 11. une fuite :
O₂ toujours consommé, ATP en chute, chaleur → 12. le cyanure bloque le complexe IV : tout s'arrête, et le stock
d'ATP s'épuise : ce n'est pas une réserve → 13. sans O₂ : les RH₂ s'accumulent, il manque des R, la glycolyse
elle-même s'arrête → 14. compter : 12 RH₂ → 34 ATP ; 2 + 2 + 34 = 38 → 15. la fermentation refait les R : une
petite chute sans pompe ; alcoolique (CO₂ + éthanol) ou lactique (sans CO₂, aussi dans des cellules humaines) ;
2 ATP → 16. retour à Pasteur → 17. rendement calculé, 40,5 % et 2,1 % ; où va le reste → 18. le schéma de
synthèse, construit par l'élève → 19. le bac → 20. vers le muscle.

**Figure-clé : « le barrage à protons »** (étapes 13 à 20, 8 étapes, scène `barrage`, une seule mitochondrie
vue en coupe ; un changement par étape) : `pompes` (les H⁺ s'entassent au-dessus de la membrane) · `ph-espace`
(le pH-mètre de l'espace intermembranaire s'affiche) · `mitchell` (la turbine tourne : les H⁺ redescendent
par la sphère pédonculée, le compteur d'ATP avance) · `rappel` (pause : les noms s'effacent, la figure ne bouge
pas) · `pari-fuite` (**pari 1** : une fuite s'ouvre dans la membrane) · `chaleur` (le symbole de chaleur sur la
fuite) · `pari-cyanure` (**pari 2** : une croix sur le complexe IV) · `pari-sans-o2` (**pari 3** : l'arrivée
d'O₂ se coupe). Les trois paris sont ceux de la bible E1 (« membrane percée », « cyanure ») plus l'arrêt de
l'O₂, qui amène la fermentation.

**Ce qui compte comme « un changement »** (réponse à la question ouverte sur `pari-cyanure`) : le changement de
l'étape est celui de la **révélation**. Un `set` qui remet la mitochondrie dans son **état de référence** (« la
mitochondrie entière, en marche » : `e:1`, fuite fermée, cyanure retiré, noms affichés) n'en est pas un, à deux
conditions : il ne montre rien de nouveau, et le texte le dit en une phrase (« On referme la fuite. »). Le seul
`set` qui s'écarte de l'état de référence est celui de `mitchell` (`e:0`, la vésicule sans chaîne active) : c'est
la condition de l'expérience, dite dans l'énoncé.

### 3.1 Les parties (`BEATS`)

`court` s'affiche dans la barre des parties pendant **toute** la leçon (`noyau.js` l. 351) : aucun `court` ne
nomme un lieu, un nombre ou un mécanisme qu'une question demande.

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Mesurer les échanges | ExAO | 4 |
| 3 | Le glucose coupé en deux | Glucose | 3 |
| 4 | Dans la mitochondrie | Mitochondrie | 2 |
| 5 | Où vont les électrons | Barrage | 5 (dont `rappel`) |
| 6 | Percer, bloquer, priver | Paris | 4 |
| 7 | Le compte des ATP | Compte | 1 |
| 8 | Sans dioxygène | Sans O₂ | 4 |
| 9 | Retour à Pasteur | Retour | 1 |
| 10 | Le rendement | Rendement | 3 |
| 11 | Le schéma de synthèse | Synthèse | 1 |
| 12 | Au bac | Bac | 6 |
| 13 | Et le muscle ? | Suite | 1 |
| 14 | Bilan | Bilan | 1 |

Titres neutres : aucun ne donne une réponse (« Où vont les électrons », pas « L'O₂ accepteur final » ; « Le
glucose coupé en deux » ne dit ni où ni combien d'ATP ; « Glucose » et « Mitochondrie » ne disent pas où se fait la
glycolyse, ni dans quel compartiment tourne le cycle).

**38 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite des actions : 1 V · 2 P · 3 Q · 4 M · 5 Q · 6 Q · 7 Q · 8 Q · 9 D+Q · 10 M ·
11 D+Q · 12 Q · 13 Q · 14 Q · 15 Q · 16 V · 17 P · 18 Q · 19 P · 20 P · 21 D+Q · 22 Q · 23 Q · 24 Q · 25 Q ·
26 Q · 27 D+Q · 28 Q · 29 Q · 30 M · 31 Q · 32 D+Q · 33 Q · 34 Q · 35 Q · 36 Q · 37 – · 38 –.
A7 : la plus longue suite sans question, pari ni « Vérifie » est de 2 (fin). A6 : aucune option « je ne sais
pas ». **A8 : `rappel` est l'étape 16 sur 38 (42 %)**, au milieu de la figure-clé, quand le barrage est monté et
avant les trois paris qui l'éprouvent. **33 étapes à question** : 4 paris de prédiction (`pasteur`,
`pari-fuite`, `pari-cyanure`, `pari-sans-o2`), 2 « Vérifie » (`v-savoir`, `rappel`), 22 questions, 5 calculs
où l'élève choisit la ligne (`glycolyse-bilan`, `krebs-bilan`, `bilan-34`, `rendement-resp`, `bac-q1`) ;
3 manipulations (`exao-pente`, `ultra`, `synthese`) ; 2 étapes sans action (`vers-muscle`, `fin`).

### 3.2 Les scènes (aucun type nouveau : chaque scène est une copie adaptée)

| Scène | Source (fichier, scène) | Étapes |
|---|---|---|
| `zoom` | `zoom` de `expression-genetique-scenes-a.js` (déjà copiée dans `meiose-scenes-b.js`) | 1, 6 |
| `ballons` | `solution` de `cinetique-scenes-a.js` (fonction `becher`, jeu `quatre` pour plusieurs flacons à valeur masquée, jeu `chocs` pour les points à graine fixe et les compteurs `cp`) | 2, 26 |
| `courbe` | `courbe` de `cinetique-scenes-b.js` (elle-même copie de celle de `dipole-rc`) | 3, 4, 5, 8 |
| `table` | `table` de `cinetique-scenes-a.js` (jeu `cin` : `lig`, `det`, `cache`, `rv`) | 7, 9, 11, 21, 23, 24, 25, 27, 28, 29 |
| `schema` | `schema` de `expression-genetique-scenes-c.js` (repères à légender `REPERES`, `pl`, `cur`) | 10, 30 |
| `niveaux` | `niveaux` de `noyaux-scenes-a.js` (niveaux horizontaux, flèches verticales cotées) | 12, 22 |
| `barrage` | `circuit` de `dipole-rc-scenes-a.js` (boucle, charges `ch` qui suivent `q`, lampe dont l'éclat suit `i`, interrupteur `K`, branche parallèle du jeu `para`, flèches `fi`/`fa`, `real`) | 13-20 |
| `bac` | `bac` de `cinetique-scenes-a.js` (jeu `s21` : `q` questions, `n` lignes de copie) | 31-36 |
| `end` | `end` de `genetique-humaine-scenes-c.js` | 37, 38 |

**`barrage` (copie adaptée de `circuit`) : la correspondance.** La boucle de `circuit` devient le trajet des H⁺ :
matrice (en bas) → complexes (le générateur, éclaté en trois pompes C_I, C_III, C_IV ; C_II dessiné, sans
pompe, détail non exigé, §1.1) → espace intermembranaire (en haut) → sphère pédonculée (la lampe) → matrice. Les
deux armatures et leurs charges deviennent les deux faces de la membrane interne et les H⁺ (`SLOTS`, nombre suivant
`H`) ; l'isolant entre les armatures, c'est la membrane interne imperméable. L'éclat de la lampe devient la
rotation de la turbine et un compteur d'ATP. L'interrupteur K devient l'arrivée d'O₂. La branche parallèle du jeu
`para` devient la fuite. Ce que la copie **ajoute** : le trajet des électrons (`e`), un trait qui suit la membrane
de C_I à C_IV puis descend vers « ½ O₂ → H₂O » dans la matrice ; une flèche d'O₂ qui arrive, **animée tant que des
électrons atteignent C_IV** ; une jauge R / RH₂ (`r`) ; au bord gauche, un petit robinet « glycolyse » (`gly`)
qui prend des R et rend des RH₂, et s'arrête quand la jauge n'a plus de R ; une jauge « ATP de la cellule »
(`stock`, légende « schéma, durée non à l'échelle ») à côté du compteur. La membrane externe est un trait
discret au-dessus, sans rôle dans la figure.
**Paramètres** : `e` (0 → 1, électrons en mouvement), `pomp` (pompes actives), `H` (0 → 1, entassement des
H⁺), `sens` (flèches H⁺ : montée par les pompes, descente par la turbine), `syn` (0 → 1, turbine et compteur
d'ATP), `stock` (0 → 1, jauge d'ATP de la cellule), `ph` (pH-mètre dans l'espace : « pH plus bas que dans la
matrice », sans nombre), `fuite` (0 → 1), `chal` (chaleur sur la fuite), `cn` (croix sur C_IV), `o2` (1 / 0,
arrivée d'O₂), `r` (part de R dans la jauge : 0,5 à l'équilibre, 0 quand tout est RH₂), `gly` (robinet de
glycolyse : 1 tant que `r` > 0), `nm` (noms des compartiments et des complexes : C_I à C_IV, « Espace
intermembranaire », « Membrane interne », « Matrice », « ATP synthase » ; graphie de la leçon, pas une citation),
`tag` (« 1933 · dinitrophénol », « 1961 · Mitchell » : histoire, §9.1).
**Visible dès `pompes`** (l'état de départ de la figure) : `e`, la flèche d'O₂, la jauge `r` à l'équilibre (0,5)
et le robinet `gly` qui tourne : l'élève voit qu'un RH₂ redevient R en cédant ses électrons, et que la glycolyse
reprend ces R. **Cache jusqu'à la réponse** : `sens`, le compteur d'ATP et la jauge `stock` (jusqu'à `mitchell`),
`ph`, `chal`. **Avant `mitchell`** la sphère pédonculée est dessinée (vue dans `ultra`), immobile. **390 px** : les
trois pompes, la fuite et la turbine tiennent sur une ligne ; les noms des complexes passent en indice sous la
membrane ; le robinet et les deux jauges en colonne à gauche. **Exactitude** : l'O₂ est réduit côté matrice ;
l'ATP sort côté matrice ; les H⁺ pompés sont pris côté matrice.

**`courbe` (copie).** Jeux `exao` (levures, bioréacteur ; O₂ et CO₂ dans l'unité relevée sur les documents ExAO
des sujets à la transcription, µmol/L par défaut, §9.3 ; deux échelles : la seconde dans l'encart de la copie,
ancien `ni`), `trace` (axes vides, trois échelles verticales au choix, points à placer : la manipulation de
`exao-pente`), `anaer` (O₂ épuisé, puis CO₂ qui monte encore ; une troisième courbe, éthanol, `et`), `mito`
(mitochondries isolées : injection de glucose puis de pyruvate ; **pas** de cyanure, qui reste aux gabarits 1 et
5). Repères d'injection (ancien `v8`) ; témoin sans levures (ancien `gh`) ; points d'un tableau (ancien `np`).
Tout vient de `outils` (modèle linéaire par morceaux) ; sous-titre « courbes modèles ».

**`ballons` (copie de `solution`).** Deux ou trois flacons ; levures en points à graine fixe ; bulles d'air
(`air`) ; compteurs (`cp` : levures, ATP par glucose) ; légende « schéma, pas une mesure ».

**`zoom` (copie).** Panneaux : **corps** (poumons, un vaisseau sanguin, un groupe de cellules, sans flèche d'O₂ au
départ) → cellule (hyaloplasme, noyau, mitochondries) → mitochondrie → crête. Ajouts : `o2` (une flèche d'O₂ qui
suit poumons → sang → cellule → mitochondrie), `deux` (deux levures côte à côte, `mt` nombre et taille des
mitochondries, aérobie / anaérobie, d'après le type de document du §9.2).

**`schema` (copie).** Jeu `mito` (légender six repères, `ultra`) ; jeu `synthese` (une cellule vide où l'on
**place** des blocs et **trace** des liaisons, `synthese`). **`table`, `niveaux`, `bac`, `end`** : copies sans
ajout de paramètre. `niveaux` : haut et bas d'abord marqués « ? », trois marches (C_I, C_III, C_IV), positions
**qualitatives** et dites telles (« niveaux non à l'échelle ») ; jeu `ferm` : la même échelle, la chute s'arrête
à une molécule issue du pyruvate, tout près du haut.

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| coenzyme réduit (nom général) | `RH₂`, oxydé `R` ; « 2RH₂ », « 12RH₂ », « 12R » | RS 34F 2024, doc. 5 (« RH₂ : Transporteur d'hydrogène ») [un lecteur, à transcrire] |
| ses deux formes, quand on compte | `NADH,H⁺` (écrit « (NADH, H⁺) » ou « NADH,H⁺ ») et `FADH₂` | NS 32F 2024, doc. 1 et NB ; NS 34F 2024, doc. 4 et QCM 2 [un lecteur] |
| taux de la chaîne | 1 (NADH, H⁺) → 3 ATP ; 1 FADH₂ → 2 ATP | NB de NS 32F 2024 Ex. 1 (« la réoxydation de 1(NADH, H⁺) libère 3ATP et la réoxydation de 1 FADH₂ libère 2 ATP ») [un lecteur] |
| bilan de la respiration | `2 + 2 + 34 = 38 ATP` (la somme est calculée ; le doc. 5 imprime « 2ATP », « 2ATP », « 34 ATP ») | RS 34F 2024, doc. 5 ; `verification-svt.md` l. 191 |
| ligne de calcul d'un corrigé | « (8x3) + (2x2) +2=30 ATP » | NR 32F 2024, Ex. 1 Q1 [un lecteur] |
| complexes | C_I, C_II, C_III, C_IV, Cyt.c, Q | NS 34F 2024, doc. 4 [un lecteur] |
| lieux | texte de la leçon : « hyaloplasme », « matrice », « membrane interne », « espace intermembranaire », « sphère pédonculée » ; **dans une étape qui cite un sujet ou redessine son document**, la graphie du sujet telle quelle (NS 34F 2024 doc. 4 : « Espace inter-membranaire » ; celle de RR 34F à relever à la transcription) ; la fiche [[espace-intermembranaire]] donne les deux | NS 32F 2024 doc. 1 ; RS 34F 2024 I.2 ; NS 34F 2024 doc. 4 |
| accepteur final | `½ O₂ + 2 H⁺ + 2 e⁻ → H₂O` | NS 34F 2024, doc. 4 (« ½ O₂ », « H₂O ») ; équation équilibrée par l'auteur |
| pyruvate | « acide pyruvique » ou « pyruvate », `CH₃COCOOH` | NS 32F 2024 doc. 1, corrigé NR 32F ; cours [S] |
| équation de la glycolyse | `C₆H₁₂O₆ + 2 ADP + 2 Pi + 2 R → 2 CH₃COCOOH + 2 ATP + 2 RH₂` | cours marocain [S] (§9.2) ; **à vérifier** sur un corrigé (§9.3) |
| équations globales | `C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O` ; fermentations : `C₆H₁₂O₆ → 2 CO₂ + 2 CH₃CH₂OH` et `C₆H₁₂O₆ → 2 CH₃CHOHCOOH`, chacune « + 2 ATP » | cours marocain [S] (§9.2) ; **à vérifier** sur un corrigé |
| énergies | 2 860 kJ par mole de glucose ; 30,5 kJ par mole d'ATP | cours marocain [S] ; 30,5 : [V] ; 2 860 : **à vérifier** (§9.3) |
| rendement | `38 × 30,5 / 2 860 × 100 ≈ 40,5 %` ; `2 × 30,5 / 2 860 × 100 ≈ 2,1 %` | calculés ; le cours marocain écrit « 40% » et « 2% » (arrondi à vérifier, §9.3) |

Règle de la leçon (§10 q. 1) : le texte dit `RH₂` ; dès qu'on compte des ATP, il écrit les deux formes, parce
que le taux diffère et que le NB du sujet le donne par forme. Les étapes du bac citent chaque sujet **tel quel**,
graphie comprise.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran, barre des parties comprise ; **Caché → Après** = ce que la scène garde,
puis la révélation. ✓ juste ; ✗ leurre → conception (nommée au §5). Les trois options ont la même forme et des
longueurs voisines (A5) ; aucune ne reprend l'énoncé ; aucune n'est réfutée par ce qui est à l'écran.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ dans chaque cellule, qui le consomme · ✗ dans les poumons, qui le consomment (respiration = respirer) · ✗ dans le sang, qui le consomme (organe de transport pris pour lieu de consommation) | `zoom`, panneau **corps** : poumons, un vaisseau, un groupe de cellules, aucune flèche d'O₂ ; texte : « Le dioxygène que tu inspires : où est-il consommé ? » | `o2` : la flèche suit poumons → sang → une cellule, puis `z` jusqu'à une mitochondrie ; `apres` : « Les poumons apportent l'O₂, le sang le transporte, chaque cellule le consomme : c'est la [[respiration-cellulaire]]. » |
| `pasteur` P | « plus de levures avec de l'air » · « autant dans les deux flacons » · « plus de levures sans air » | `ballons`, deux flacons, même sucre, même nombre de levures, `air` sur le premier ; tag « 1857 · Pasteur » (histoire) ; texte : il cultive des levures dans un bouillon sucré, avec ou sans air | les levures se multiplient (`n` 0 → 1), plus dans le flacon aéré ; légende « avec air : plus de levures, moins d'alcool » [V, §9.1] (le mot « fermentation » attend l'étape 5) ; `apres` : les trois questions du §2 en `fort` |

### Partie 2 : mesurer les échanges

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `exao-glucose` Q | ✓ un flacon de glucose sans levures, à 20 °C · ✗ un second flacon identique, à 20 °C (répétition prise pour un témoin) · ✗ un flacon de levures sans glucose, à 20 °C (témoin d'une autre variable) | `courbe`, jeu `exao`, le bioréacteur (levures dans l'eau, 20 °C) et les deux courbes entières : stables, puis O₂ baisse et CO₂ monte après l'injection de glucose (repère) ; texte : « Pour attribuer cette consommation d'O₂ aux cellules, et non au milieu, quel témoin faut-il ? » | `gh` : la courbe témoin, plate ; `apres` : « Avec du glucose, les levures absorbent l'O₂ et rejettent du CO₂ : elles respirent. Un témoin ne change qu'une chose : la présence des cellules. » |
| `exao-pente` M | `ctl:'trace'` : (1) choisir l'échelle verticale parmi trois (une adaptée, une qui coupe les premières valeurs, une si serrée que les points se confondent) ; (2) placer les 5 points ; `need` : échelle adaptée et 5 points à la tolérance près ; retour par erreur (voir §5) | `courbe`, jeu `trace` : les courbes de `exao-glucose` **effacées** ; axes vides, gradués en temps seulement ; à droite, un tableau « O₂ restant dans le bioréacteur » toutes les 5 min (valeurs de `outils`, écarts égaux) ; texte : « Représente ce tableau. » | la droite passe par les points ; `apres` : « O₂ consommé en 20 min : Δ = … » (calculé, unité du §9.3) ; « Une perte régulière : une droite qui descend, de pente constante. » |
| `exao-sans-o2` Q | ✓ elle dégrade le glucose par une autre voie · ✗ elle respire encore, sans dioxygène (tout CO₂ vient de la respiration) · ✗ elle utilise l'oxygène du glucose (respire avec l'oxygène du glucose) | jeu `anaer` : bioréacteur fermé, O₂ tombe à 0 vers 12 min, CO₂ monte encore après ; texte : « L'O₂ est épuisé. Le CO₂ monte toujours. Que fait la levure ? » | `et` : la courbe d'éthanol apparaît après l'épuisement de l'O₂ ; fiche [[fermentation]] : le mot arrive ici |
| `mito-levures` Q | ✓ elles interviennent dans la respiration · ✗ elles interviennent dans la fermentation (mitochondries liées à la fermentation) · ✗ elles fabriquent l'O₂ consommé (« les mitochondries fabriquent l'O₂ ») | `zoom`, `deux:1`, deux levures, conditions écrites dessous (avec / sans O₂) ; la levure aérobie a des mitochondries nombreuses et grandes, à crêtes ; texte : « Les mitochondries : quelle hypothèse ces deux cellules suggèrent-elles ? » | `apres` : « Une hypothèse s'éprouve : il faudra isoler des mitochondries et mesurer leur O₂. C'est l'étape 8. » |

### Partie 3 : le glucose coupé en deux

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `radio-c14` Q | ✓ hyaloplasme : P y apparaît d'abord · ✗ mitochondrie : P y est à t₃ (glycolyse placée dans la mitochondrie) · ✗ dans les deux : P est dans les deux colonnes (présence lue à la place de l'ordre d'apparition) | `table`, glucose marqué au ¹⁴C ; lignes t₀ à t₄ ; colonnes milieu extracellulaire, hyaloplasme, mitochondrie ; G (glucose), P (acide pyruvique), K (acides du cycle) ; texte : « Où le glucose devient-il acide pyruvique ? » ; barre des parties : « Glucose » | `rv` : la colonne hyaloplasme en `k-a` à t₁-t₂ ; `apres` : « G n'entre jamais dans la mitochondrie : seul P y entre. » Fiches [[glycolyse]], [[hyaloplasme]] |
| `mito-isolees` Q | ✓ O₂ ne baisse qu'après le pyruvate · ✗ O₂ baisse dès le glucose (le glucose cru entrer dans la mitochondrie) · ✗ O₂ ne baisse jamais (mitochondrie crue inactive seule) | `courbe`, jeu `mito`, repères : glucose à 2 min, pyruvate à 6 min ; courbe tracée jusqu'à 2 min, plate ; texte : « Des mitochondries isolées, dans un milieu riche en O₂. On injecte du glucose, puis du pyruvate. Prévois la courbe d'O₂. » | `curve` 0 → 1 : plate après le glucose, descend après le pyruvate ; `apres` : « L'hypothèse de l'étape 6 est éprouvée : les mitochondries consomment l'O₂, à partir du pyruvate. » |
| `glycolyse-bilan` D+Q | ✓ 2 ATP et 2 RH₂ · ✗ 4 ATP et 2 RH₂ (investissement oublié) · ✗ 0 ATP et 1 RH₂ (un seul pyruvate : 2 − 2) | `deriv` : (1) 1 glucose (6 C) → 2 moitiés à 3 C → 2 pyruvates, aucun CO₂ ; (2) au début : − 2 ATP ; (3) ensuite, **chaque moitié à 3 C** donne 2 ATP et 1 RH₂. Q « Bilan net de la glycolyse, pour un glucose ? » | `apres.tex` : `C₆H₁₂O₆ + 2 ADP + 2 Pi + 2 R → 2 CH₃COCOOH + 2 ATP + 2 RH₂` (à vérifier, §3.3) ; « R est pris, RH₂ est rendu : il faudra le refaire. » |

### Partie 4 : dans la mitochondrie

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `ultra` M | `ctl` : six repères à placer (membrane externe, membrane interne, crête, matrice, espace intermembranaire, sphère pédonculée), `need` 6 ; indice par repère | `schema`, jeu `mito` : coupe d'une mitochondrie, repères numérotés 1 à 6, sans nom ; au plus fort grossissement, un encart de membrane interne avec ses sphères | chaque repère touché reçoit son nom ; une erreur rend l'indice du repère ; `apres` : les constituants (membrane interne très riche en protéines : transporteurs d'électrons, ATP synthases ; matrice : enzymes du cycle, R) [S] |
| `krebs-bilan` D+Q | ✓ 6 CO₂, 2 ATP, 10 RH₂ · ✗ 3 CO₂, 1 ATP, 5 RH₂ (un seul pyruvate) · ✗ 4 CO₂, 2 ATP, 8 RH₂ (décarboxylation oxydative oubliée) | `table` ; `deriv` par pyruvate : (1) décarboxylation oxydative : pyruvate (3 C) → acétyl-CoA (2 C) + CO₂ + RH₂ ; (2) un tour de cycle : 2 CO₂, 3 NADH,H⁺, 1 FADH₂, 1 ATP. Q « Pour un glucose, la matrice produit ? » | `apres` : « 6 carbones entrés, 6 CO₂ sortis : l'oxydation est complète. Les 10 RH₂ : 8 NADH,H⁺ et 2 FADH₂. Presque pas d'ATP : des RH₂. » Fiches [[matrice]], [[cycle-de-krebs]], [[rh2]] (ses deux formes) |

### Partie 5 : où vont les électrons (début de la figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `chute` Q | ✓ des RH₂ vers l'O₂ · ✗ de l'O₂ vers les RH₂ (O₂ pris pour donneur d'électrons) · ✗ des RH₂ vers l'ATP synthase (électrons crus changés en ATP) | `niveaux`, jeu `chaine` : trois marches C_I, C_III, C_IV, le haut et le bas marqués « ? » ; « niveaux non à l'échelle » ; texte : « Dans la membrane interne, une chaîne de transporteurs fait descendre des électrons, de complexe en complexe. D'où viennent-ils, où finissent-ils ? » | le haut devient « RH₂ → R + 2 H⁺ + 2 e⁻ », le bas « ½ O₂ + 2 H⁺ + 2 e⁻ → H₂O » ; `apres` : « En cédant ses électrons, RH₂ redevient R, prêt à resservir. L'O₂ les reçoit en bas : c'est l'accepteur final. » Fiches [[accepteur-final]], [[chaine-respiratoire]] (définition du corrigé NR 32F, après transcription, §6) |
| `pompes` Q | **rédigée au §8.1** | `barrage`, état de départ : `nm:1`, électrons en route (`e`), flèche d'O₂ animée, jauge `r` à l'équilibre, robinet `gly` qui tourne ; aucun H⁺ ; sphère pédonculée immobile | `pomp`, `H` 0 → 1, puis `sens` (flèches montantes) |
| `ph-espace` Q | ✓ il baisse : plus de H⁺, pH plus bas · ✗ il monte : plus de H⁺, pH plus élevé (sens du pH inversé) · ✗ il ne change pas : les H⁺ n'agissent pas sur le pH (H⁺ et pH sans lien) | même scène, H⁺ entassés ; texte : « Le pH de l'espace intermembranaire, quand la chaîne fonctionne ? » | `ph:1` : « pH plus bas que dans la matrice » ; `apres` : fiche [[gradient]] : « La membrane interne ne laisse pas repasser les H⁺ : ils s'accumulent ; plus de H⁺, pH plus bas. » |
| `mitchell` Q | ✓ de l'ATP, par les sphères pédonculées · ✗ rien : sans électrons, pas d'ATP (la chaîne crue fabriquer l'ATP elle-même) · ✗ de l'ATP, en tout point de la membrane (le gradient crue faire l'ATP sans ATP synthase) | `set` : `e:0` (la chaîne arrêtée, dit dans l'énoncé), H⁺ entassés ; tag « 1961 · Mitchell » posé sur l'hypothèse seule ; texte : « 1961 : Mitchell propose que le retour des H⁺ fait l'ATP [V]. Une expérience plus tardive : des vésicules de membrane interne, sans chaîne active, reçoivent un gradient de H⁺ et de l'ADP. Que font-elles ? » | `syn` 0 → 1 : les H⁺ redescendent par la sphère, la turbine tourne, le compteur d'ATP et la jauge `stock` apparaissent et montent ; `apres.html` : le tableau des trois milieux de cette expérience (sans gradient : pas d'ATP ; gradient et sphères : ATP ; gradient sans sphères : pas d'ATP) [S, sans date ni nom, §9.3] ; « Pour aller plus loin : proposition peu acceptée en 1961, prix Nobel en 1978 » [V, histoire, pas au cadre] |
| `rappel` V (pause) | ✓ glycolyse : hyaloplasme ; cycle de Krebs : matrice · ✗ glycolyse : hyaloplasme ; cycle de Krebs : hyaloplasme · ✗ glycolyse : matrice ; cycle de Krebs : membrane interne | `set` : `nm:0` (les noms s'effacent pendant la question), `e:1` (état de référence, dit : « La mitochondrie entière, en marche. ») ; texte : « mi-parcours, le bon moment pour une pause » ; la barre des parties dit « Glucose », « Mitochondrie », « Barrage » : **aucun** nom de compartiment à l'écran | `nm:1` ; `apres.html` : le tableau des quatre lieux et de ce qui s'y passe (hyaloplasme, matrice, membrane interne, sphères pédonculées) |

### Partie 6 : percer, bloquer, priver (fin de la figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `pari-fuite` P | **rédigé au §8.2** | `barrage` en marche (état de référence) : H⁺ entassés, turbine qui tourne, compteur et jauge `stock`, flèche d'O₂ animée ; tag « 1933 · dinitrophénol » (histoire) | `fuite` 0 → 1 ; `H` retombe ; `syn` → 0,2 ; `stock` baisse ; `e` et la flèche d'O₂ continuent |
| `chaleur` Q | ✓ dans la chaleur, au passage des H⁺ par la fuite · ✗ dans l'eau, formée au bout de la chaîne (énergie crue gardée dans le produit) · ✗ nulle part, elle est détruite (énergie qui disparaît) | état final de `pari-fuite` ; texte : « La chaîne tourne, l'ATP manque. Où passe l'énergie de la chute des électrons ? » | `chal:1` ; `apres` : « Une membrane qui laisse repasser les H⁺ chauffe sans faire d'ATP. Tu retrouveras cette idée au bac. » |
| `pari-cyanure` P | « O₂ non consommé ; ATP de la cellule vite épuisé » · « O₂ non consommé ; ATP de la cellule qui tient longtemps » · « O₂ consommé plus vite ; ATP de la cellule maintenu » | `set` : retour à l'état de référence (`fuite:0`, `chal:0`, `stock:1`), dit : « On referme la fuite. » ; texte : « Le cyanure se fixe sur le complexe IV, le dernier de la chaîne [V]. » | `cn:1` : les électrons s'arrêtent à C_IV, la flèche d'O₂ s'arrête, les pompes s'arrêtent, `H` retombe en faisant tourner la turbine un instant, puis tout s'arrête ; la jauge `stock` se vide (« schéma, durée non à l'échelle ») ; `apres` : « L'ATP n'est pas une réserve : chaque molécule est refaite 1 000 à 1 500 fois par jour » (fiche [[atp]], [V] §9.2) |
| `pari-sans-o2` P | « la chaîne s'arrête ; la glycolyse s'arrête, faute de R » · « la chaîne s'arrête ; la glycolyse continue sans limite » · « la chaîne continue, avec l'oxygène du glucose ; la glycolyse aussi » | `set` : retour à l'état de référence (`cn:0`, `stock:1`), dit : « On retire le cyanure. » ; texte : « On coupe l'arrivée d'O₂. » ; la jauge `r` à l'équilibre, le robinet `gly` qui tourne | `o2:0` ; la flèche d'O₂ s'arrête, la chaîne s'arrête ; `r` : les RH₂ montent, les R tombent à 0 ; le robinet `gly` ralentit puis s'arrête ; `apres` (fort) : « Sans O₂, plus rien ne refait les R : la glycolyse s'arrête aussi. Pourtant, la levure de l'étape 5 continuait sans O₂. Comment ? Partie 8. » |

### Parties 7 et 8 : le compte des ATP, sans dioxygène

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `bilan-34` D+Q | ✓ 10 × 3 + 2 × 2 = 34 ATP · ✗ 12 × 3 = 36 ATP (FADH₂ compté comme NADH,H⁺) · ✗ 12 × 1 = 12 ATP (coenzyme compté comme un ATP) | `table` ; `deriv` : (1) RH₂ par glucose : 2 + 2 + 8 = 12, soit 10 NADH,H⁺ et 2 FADH₂ ; (2) NB des sujets : NADH,H⁺ → 3 ATP, FADH₂ → 2 ATP. Q « ATP de la chaîne ? » | `apres.tex` : `2 + 2 + 34 = 38 ATP` (glycolyse, matrice, chaîne) ; fiche [[fadh2]], **pour comprendre, pas exigé au bac** : FADH₂ entre plus bas dans la chaîne, moins de H⁺ pompés, moins d'ATP |
| `fermentation-role` Q | ✓ à refaire des R pour la glycolyse · ✗ à fabriquer des ATP en plus (fermentation crue productrice d'ATP) · ✗ à éliminer le pyruvate, un déchet toxique (pyruvate pris pour un déchet) | `niveaux`, jeu `ferm` : la même échelle, la chaîne grisée ; une petite flèche RH₂ → « une molécule issue du pyruvate », tout près du haut ; la jauge R vide (état final de `pari-sans-o2`) ; texte : « Sans O₂, la cellule cède les électrons de ses RH₂ à une molécule issue du pyruvate. À quoi cela lui sert-il ? » | la jauge R remonte, la glycolyse repart ; légende « petite chute : aucune pompe, cette étape ne fait pas d'ATP » |
| `alcoolique` Q | ✓ dans un CO₂ rejeté · ✗ dans un RH₂ réduit (RH₂ cru porteur de carbone) · ✗ dans un acide lactique (fermentations alcoolique et lactique confondues) | `table`, deux lignes seulement : « pyruvate : 3 C », « éthanol : 2 C » ; texte : « Chez la levure sans O₂, un pyruvate devient un éthanol. Où va le troisième carbone ? » | `rv` : la ligne « CO₂ : 1 C » ; `apres.tex` : pyruvate → éthanal + CO₂, puis éthanal + RH₂ → éthanol + R (sans bilan d'ATP : il se calcule à `bilan-2`) ; tout dans le hyaloplasme ; fiche [[ethanal]] |
| `lactique` Q | ✓ aucun CO₂ : les 3 carbones restent dans le lactate · ✗ un CO₂ : comme chez la levure (lactique prise pour alcoolique) · ✗ trois CO₂ : le pyruvate est oxydé en entier (fermentation confondue avec la respiration) | `table`, une seule ligne : « bactéries du lait, sans O₂ » ; formules `CH₃COCOOH` (pyruvate) et `CH₃CHOHCOOH` (acide lactique) ; texte : « Ces bactéries cèdent les électrons de leurs RH₂ au pyruvate lui-même : il devient acide lactique. Combien de CO₂ par pyruvate ? » | `rv` : la ligne « cellule musculaire sans assez d'O₂ : acide lactique aussi » apparaît ; `apres` : équation lactique ; « Des cellules humaines la pratiquent aussi » (fait, NS 34F 2024 QCM 3, un lecteur) ; fiches [[fermentation-lactique]] (définition du corrigé RR 34F, après transcription, §6), [[ldh]] |
| `bilan-2` Q | ✓ 2 ATP : ceux de la glycolyse · ✗ 0 ATP : sans O₂, plus d'ATP · ✗ 4 ATP : la réduction du pyruvate en ajoute deux | `table` vide, une ligne « fermentation : ATP par glucose ? » ; texte : « Glycolyse, puis réduction d'une molécule issue du pyruvate. Par glucose, la fermentation rapporte ? » (aucun « 2 ATP » à l'écran : `fermentation-role` et `alcoolique` n'en donnent pas) | `apres.html` : le tableau de comparaison respiration / fermentation (O₂, lieux, produits, ATP : 38 et 2) |

### Parties 9 à 11 : retour à Pasteur, rendement, synthèse

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `retour-pasteur` Q | ✓ avec l'air, le glucose donne 38 ATP au lieu de 2 · ✗ avec l'air, l'O₂ apporte 38 ATP en plus du glucose (O₂ source d'énergie) · ✗ sans air, le glucose donne 0 ATP : il reste inutilisé (fermentation ignorée) | `ballons` de `pasteur`, compteurs cachés ; texte : « Même sucre : pourquoi plus de levures avec de l'air ? » | `cp` : « 38 ATP par glucose », « 2 ATP par glucose », « × 19 » (calculé) ; `fort` : « Les trois questions de l'énigme sont résolues. » |
| `rendement-resp` D+Q | ✓ 38 × 30,5 / 2 860 × 100 ≈ 40,5 % · ✗ 38 / 2 860 × 100 ≈ 1,3 % (30,5 oublié) · ✗ 2 860 / (38 × 30,5) × 100 ≈ 247 % (rapport inversé) | `table` ; `deriv` : (1) 1 mole de glucose oxydée libère 2 860 kJ (« donnée de l'énoncé ») ; (2) 1 mole d'ATP hydrolysée libère 30,5 kJ. **Pas** de ligne (3). Q « Rendement de la respiration ? » | `apres` : « Dans l'ATP : 38 × 30,5 = 1 159 kJ. Le reste, environ 59,5 %, part en chaleur. » Fiche [[rendement]]. **Bloquée à la mise en ligne** (§9.3) |
| `rendement-ferm` Q | ✓ 2 × 30,5 / 2 860 × 100 ≈ 2,1 % · ✗ 2 × 30,5 / (38 × 30,5) × 100 ≈ 5,3 % (la respiration prise pour référence) · ✗ 2 × 30,5 / 2 860 ≈ 0,02 % (× 100 oublié) | même tableau, ligne fermentation | `apres` : 40,5 % contre 2,1 %. **Bloquée** (§9.3) |
| `ou-energie` Q | ✓ dans l'éthanol ou le lactate, encore riches en énergie · ✗ en chaleur, comme pour la respiration (analogie avec la respiration) · ✗ dans le CO₂ rejeté, riche en énergie (CO₂ cru riche en énergie) | texte : « Fermentation : 2,1 % de l'énergie du glucose dans l'ATP. Où est l'essentiel du reste ? » | `apres` : « Une oxydation incomplète : les déchets organiques gardent l'énergie. Le CO₂ et l'eau n'en contiennent plus. » [S]. **Bloquée** avec la partie 10 |
| `synthese` M | `ctl:'relier'` : (1) **placer** huit blocs dans une cellule vide (glycolyse, pyruvate, fermentation, décarboxylation et cycle de Krebs, RH₂, chaîne respiratoire, ATP synthase, ½ O₂ → H₂O) ; (2) **relier** dans l'ordre glycolyse → pyruvate → Krebs ou fermentation → RH₂ → chaîne → ATP synthase ; (3) **écrire** l'ATP de chaque voie (2, 2, 34 ; 2) ; `need` : les trois temps justes ; retour par erreur (§5) | `schema`, jeu `synthese` : une cellule et une mitochondrie dessinées, **sans** nom, **sans** bloc ni flèche ; les blocs en réserve sous la figure, dans le désordre | les liaisons s'animent (flux de matière, flux d'énergie) ; `apres` : « Tu viens de réaliser le schéma de synthèse demandé (1.1.10 ; 1.3.1 sans le muscle). Au bac, tu le dessines à la main : mêmes blocs, mêmes flèches. » |

### Parties 12 à 14 : au bac (B6, §6), le pont, la fin

`vers-muscle` : §1.5. `fin` (scène `end`) : cinq lignes (le glucose cède ses électrons, l'O₂ les reçoit en bas ;
la chute pompe les H⁺, leur retour par la sphère pédonculée fait l'ATP ; percer : chaleur, bloquer : tout
s'arrête ; sans O₂ la fermentation refait les R, 2 ATP ; 38 et 2, 40,5 % et 2,1 %) ; les paris `pasteur`,
`pari-fuite`, `pari-cyanure`, `pari-sans-o2` rappelés ; le renvoi piège par piège (B7) : témoin oublié, CO₂ =
respiration, O₂ consommé tracé au lieu de l'O₂ restant → gabarit 1 ; investissement oublié, un seul pyruvate,
décarboxylation oubliée, FADH₂ à 3 → gabarit 2 ; 30,5 oublié → gabarit 3 (quand il sera débloqué) ; Krebs dans le
hyaloplasme, glucose dans la mitochondrie → gabarits 4 et 6 ; cyanure qui accélère, fuite qui fait plus d'ATP →
gabarit 5 ; sens des H⁺, définitions → gabarit 6.

---

## 5. Conceptions erronées → étape et leurre (B5)

**Une conception par pari (la liste « conception → étape » de B5)** : `pasteur` → « l'O₂ ne change rien à la
croissance » ; `pari-fuite` → « la chaîne et l'ATP marchent ou s'arrêtent ensemble » ; `pari-cyanure` → « l'ATP
est une réserve » ; `pari-sans-o2` → « la glycolyse ne dépend pas de la chaîne ». La troisième option de chaque
pari porte une conception voisine (table ci-dessous), qui n'est pas celle que le pari affronte.

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Respiration = respirer » | bible E1 | `v-savoir` (✗ 1) |
| L'organe de transport pris pour le lieu de consommation | ajoutée | `v-savoir` (✗ 2) |
| « L'O₂ ne change rien à la croissance » ; « sans air, plus de levures » | ajoutée | `pasteur` (pari : « autant », « plus sans air ») |
| « L'O₂ est un aliment, une source d'énergie » | ajoutée | `retour-pasteur` (✗ 1) |
| Répétition prise pour un témoin ; témoin d'une autre variable | ajoutée (1.1.3) | `exao-glucose` (✗ 1, ✗ 2) |
| O₂ consommé tracé à la place de l'O₂ restant ; échelle qui coupe les valeurs | ajoutée (1.1.9) | `exao-pente` (retours de la manipulation), gabarit 1 |
| Lire une courbe par ses valeurs et non ses écarts | ajoutée (1.1.9) | gabarit 1 (choix de l'allure, vérification) |
| « Tout CO₂ vient de la respiration » | ajoutée | `exao-sans-o2` (✗ 1), gabarit 1 |
| « La levure respire avec l'oxygène du glucose » | ajoutée | `exao-sans-o2` (✗ 2), `pari-sans-o2` (3ᵉ option) |
| Mitochondries liées à la fermentation ; « les mitochondries fabriquent l'O₂ » | ajoutée | `mito-levures` (✗ 1, ✗ 2) |
| Localisation confondue (Krebs dans le hyaloplasme, glycolyse dans la mitochondrie) | bible E1 ; `localisation-des-etapes-confondue` | `radio-c14` (✗ 1), `rappel` (✗ 1, ✗ 2), gabarits 4 et 6 |
| Lire la présence d'un marqueur, pas son ordre d'apparition | ajoutée (1.1.2) | `radio-c14` (✗ 2) |
| « Le glucose entre dans la mitochondrie » | ajoutée | `mito-isolees` (✗ 1), gabarit 1 |
| La mitochondrie crue inactive hors de la cellule | ajoutée | `mito-isolees` (✗ 2) |
| Bilan compté à moitié : investissement de 2 ATP oublié ; un seul pyruvate | bible E1 ; `bilan-metabolique-incomplet` | `glycolyse-bilan` (✗ 1, ✗ 2), `krebs-bilan` (✗ 1), gabarit 2 |
| Décarboxylation oxydative oubliée (le cycle seul) | ajoutée (forme 2024 N) | `krebs-bilan` (✗ 2), `bac-q1` (✗ 1), gabarit 2 |
| Coenzymes comptés comme ATP | bible E1 ; `bilan-metabolique-incomplet` | `bilan-34` (✗ 2) |
| FADH₂ compté comme NADH,H⁺ | ajoutée | `bilan-34` (✗ 1), gabarit 2 |
| Glycolyse comptée dans le bilan des pyruvates | ajoutée (forme 2024 N) | `bac-doc` (✗ 1), `bac-q1` (✗ 2), gabarit 2 |
| « Le cycle de Krebs fabrique l'essentiel de l'ATP » | ancienne leçon R3 | gabarits 2 et 6 ; l'`apres` de `krebs-bilan` (« presque pas d'ATP ») |
| « Le dioxygène fournit les électrons » | bible E1 ; `role-du-dioxygene-inverse` | `chute` (✗ 1), gabarit 6 |
| « Les électrons deviennent de l'ATP » (à l'ATP synthase) | ajoutée | `chute` (✗ 2) |
| Électrons et H⁺ confondus (« les électrons traversent la membrane ») | ajoutée | gabarit 6 (vrai / faux) |
| Sens des H⁺ inversé | bible E1 (2024 R) | `pompes` (✗ 1), `bac-p1-sens` (✗ 1), `bac-2-q3` (✗ 2), gabarits 5 et 6 |
| Membrane interne crue perméable aux H⁺ (« dans les deux sens, autant ») | ajoutée | `pompes` (✗ 2) |
| Sens du pH inversé (plus de H⁺, pH plus élevé) ; H⁺ et pH sans lien | ajoutée | `ph-espace` (✗ 1, ✗ 2) |
| « La chaîne fabrique l'ATP elle-même » ; « le gradient fait l'ATP sans ATP synthase » | ajoutée | `mitchell` (✗ 1, ✗ 2) |
| « Chaîne et ATP s'arrêtent ou marchent ensemble » | ajoutée | `pari-fuite` (pari : « O₂ non consommé ; ATP arrêté »), gabarit 5 |
| « Un découpleur fait plus d'ATP » | ajoutée | `pari-fuite` (3ᵉ option), `bac-2` (✗ 1), `bac-2-q3` (✗ 1), gabarit 5 |
| L'énergie crue gardée dans le produit (l'eau) | ajoutée | `chaleur` (✗ 1) |
| « L'énergie perdue est détruite » | ajoutée | `chaleur` (✗ 2) |
| « L'ATP est une réserve d'énergie » | bible E1 ; `atp-reserve-plutot-que-monnaie` | `pari-cyanure` (pari : « ATP de la cellule qui tient longtemps ») |
| « Un inhibiteur de la chaîne fait consommer plus d'O₂ » | ajoutée | `pari-cyanure` (3ᵉ option), gabarit 5 |
| « La glycolyse ne dépend pas de la mitochondrie » | ajoutée | `pari-sans-o2` (pari), gabarit 5 |
| « Sans O₂, plus d'ATP » | ancienne leçon R6 ; `fermentation-mal-comprise` | `bilan-2` (✗ 1) |
| « La fermentation produit de l'ATP en plus » | `fermentation-mal-comprise` | `fermentation-role` (✗ 1), `bilan-2` (✗ 2), gabarit 6 |
| Le pyruvate pris pour un déchet toxique | ajoutée | `fermentation-role` (✗ 2) |
| RH₂ cru porteur de carbone | ajoutée | `alcoolique` (✗ 1) |
| Fermentations alcoolique et lactique confondues | `fermentation-mal-comprise` | `alcoolique` (✗ 2), `lactique` (✗ 1), gabarit 6 |
| Fermentation confondue avec la respiration (oxydation complète) | ajoutée | `lactique` (✗ 2), gabarit 2 |
| « La fermentation, c'est l'affaire des bactéries » | bible E1 | `lactique` (révélation : la ligne « cellule musculaire ») |
| Analogie respiration : « le reste part en chaleur » aussi pour la fermentation | ajoutée | `ou-energie` (✗ 1) |
| « Le CO₂ rejeté contient l'énergie » | ajoutée | `ou-energie` (✗ 2) |
| Rendement : 30,5 oublié, rapport inversé, × 100 oublié, mauvaise référence | ajoutée (1.1.8) | `rendement-resp` (✗ 1, ✗ 2), `rendement-ferm` (✗ 1, ✗ 2), gabarit 3 |
| Schéma de synthèse : fermentation placée dans la mitochondrie ; Krebs avant la glycolyse | ajoutée (1.1.10) | `synthese` (retours de la manipulation) |
| Réciter le bilan du cours au lieu de lire le document | ajoutée | `bac-doc` (✗ 2) |
| Cible d'un inhibiteur confondue (hexokinase prise pour la chaîne) | ajoutée (forme 2024 N) | `bac-q3` (✗ 1) |
| « La fermentation est aussi rentable » | ajoutée | `bac-q3` (✗ 2) |
| UCP prise pour un complexe de la chaîne | ajoutée | `bac-2` (✗ 2) |
| La turbine (ATP synthase) prise pour une pompe | ajoutée | `bac-p1-sens` (✗ 2) |

Conception de la bible **non affrontée, et pourquoi** : « l'acide lactique fait la brûlure » (à trancher, non
vérifiée : la leçon n'en dit rien, §1.2).

---

## 6. Au bac (B6)

**Préalable bloquant.** Aucune des citations de cette partie n'est encore dans `docs/sujets/` : elles viennent
d'une lecture des images des pages par **un seul lecteur**, le 2026-12-12. Avant d'écrire une ligne des étapes
31 à 36 et des fiches [[chaine-respiratoire]], [[fermentation-lactique]] : transcrire NS 32F / NR 32F 2024 Ex. 1
et Partie I, NS 34F / NR 34F 2024 Ex. 1 et Partie I, RS 34F / RR 34F 2024 Partie I et doc. 5 dans
`docs/sujets/svt/energie.md`, au format de `meiose-fecondation-brassages.md`, avec un second lecteur. Les textes
ci-dessous sont le **plan** de ces étapes, pas leur source ; une citation qui diffère à la transcription se
corrige ici, jamais l'inverse. Points **imprimés au corrigé**.

**Les trois sujets sont antérieurs au cadre 2025** (Partie I mixte, §1.4) : chaque étape l'affiche
(« sujet de 2024, avant le cadre 2025 : aujourd'hui l'énergie est soit en Partie I, soit en Partie II »). Le
seul sujet énergie postérieur au cadre en filière PC, **RA 34F 2026 II-1** (5 pts, manioc, HCN, complexe IV), n'est
connu que par son corrigé, le sujet n'a pas été retrouvé (`verification-svt.md` l. 208-213) ; il est **non lu**.
**Défaut** (§10 q. 11) : si le sujet est retrouvé et transcrit, il **remplace** NS 34F 2024 comme second exemple
(forme actuelle) ; sinon NS 34F 2024 reste, marqué antérieur.

**L'exemple commenté : SVT (filière SVT), 2024, session normale, NS 32F, Exercice 1 (3 pts), questions 1
(0,75 pt) et 3 (1,25 pt)** ; corrigé NR 32F p. 1-2. Le document 1 (redessiné dans la scène `bac`, sous-titre
« d'après le document 1 ») : hyaloplasme (glucose, hexokinase, 2 ATP, 2 (NADH, H⁺), 2 pyruvates) et mitochondrie
(2 acétyl-CoA, 2 CO₂, 2 (NADH, H⁺), cycle de Krebs : 6 (NADH, H⁺), 2 FADH₂, 2 ATP, 4 CO₂ ; phosphorylation
oxydative). NB du sujet : 3 ATP par (NADH, H⁺), 2 par FADH₂.
- **`bac-doc`** Q · texte : l'énoncé de Q1 cité (« déterminez les produits de dégradation du glucose au niveau
  de l'hyaloplasme, puis calculez le bilan énergétique (le nombre de molécules d'ATP) de l'oxydation complète des
  deux molécules de pyruvate au niveau de la mitochondrie »), « Premier geste ? ». ✓ « Séparer hyaloplasme et
  mitochondrie » ✗ « Additionner tout le document » (glycolyse comptée dans le bilan des pyruvates) ✗ « Écrire le
  bilan du cours, 38 ATP » (réciter au lieu de lire). **Après** : le cadre de la mitochondrie en `k-a`.
- **`bac-q1`** D+Q · **rédigée au §8.3** : le `deriv` s'arrête à la ligne du hyaloplasme ; l'élève choisit la ligne
  de la mitochondrie ; le calcul de 30 ATP vient dans l'`apres`.
- **`bac-q3`** Q · texte : l'énoncé de Q3 cité ; document 4 : activité de l'hexokinase 1,1 UA sans 2-DG, 0,37
  avec. « La chaîne d'explication ? » Trois chaînes de **quatre flèches** chacune : ✓ « 2-DG → hexokinase inhibée
  → peu d'acide pyruvique → peu d'ATP → moins de divisions » ✗ « 2-DG → chaîne inhibée → peu de RH₂ réoxydés → peu
  d'ATP → moins de divisions » (cible confondue : l'hexokinase agit dans le hyaloplasme) ✗ « 2-DG → hexokinase
  inhibée → fermentation accrue → autant d'ATP → autant de divisions » (fermentation crue aussi rentable).
  **Après** : la ligne du corrigé citée (« Traitement par 2-DG → Inhibition de l'enzyme Hexokinase → Faible
  transformation du glucose en Glucose-P → Faible quantité de l'acide pyruvique au niveau mitochondrial → Faible
  synthèse d'ATP → Réduction du nombre des divisions cellulaires → Régression du cancer », 0,75 pt), puis
  « Comparaison » 0,25 et « Vérification de l'hypothèse » 0,25.

**Le second, que l'élève complète : SVT (filière PC), 2024, session normale, NS 34F, Exercice 1 (5 pts),
questions 2 (1 pt) et 3 (2 pts)** ; corrigé NR 34F p. 1 (sujet antérieur au cadre ; remplacé par RA 34F 2026 s'il
est transcrit). Souris WT et Cox6A, régime riche en graisses ; doc. 3 : température (Cox6A 38 °C, WT 37 °C) et
quantité d'UCP (6 et 2 UA) ; donnée 2 : l'UCP, dans la membrane interne, « agit comme un canal responsable de
l'augmentation de la perméabilité de cette membrane aux protons H⁺ » ; doc. 4 : le schéma de la membrane avec C_I
à C_IV, l'UCP et l'ATP synthase (graphie « Espace inter-membranaire » conservée). **L'élève choisit deux lignes de
la même copie** : la ligne de Q2 (`bac-2`) s'écrit dans la copie (`n` 1 → 2), puis la ligne de Q3 (`bac-2-q3`)
s'écrit en dessous (`n` 2 → 3) ; la copie complète, deux lignes de l'élève et les lignes du corrigé, s'affiche à la
fin de `bac-2-q3`.
- **`bac-2`** Q · « Q2 : la déduction ? » ✓ « Chez les souris Cox6A, la quantité élevée d'UCP entraîne une
  libération importante de chaleur » ✗ « Chez les souris Cox6A, l'UCP fait plus d'ATP, donc plus de chaleur »
  (un découpleur fait plus d'ATP) ✗ « Chez les souris Cox6A, l'UCP consomme l'O₂ et produit la chaleur » (UCP
  prise pour un complexe de la chaîne). **Après** : les deux « différences observées » (0,25 + 0,25) et la
  déduction du corrigé (0,5).
- **`bac-2-q3`** Q · « Q3 : la chaîne d'explication ? » Trois chaînes de **quatre flèches**, même début : ✓ « C_IV
  moins actif → UCP plus active → H⁺ revenus par l'UCP → gradient dissipé en chaleur → perte de poids » ✗ « C_IV
  moins actif → UCP plus active → H⁺ revenus par l'ATP synthase → plus d'ATP → perte de poids » (découpleur qui
  fait de l'ATP) ✗ « C_IV moins actif → UCP plus active → H⁺ pompés vers l'espace → gradient renforcé → perte de
  poids » (sens des H⁺ inversé). **Avant** : doc. 4 redessiné, sans flèche de H⁺ sur l'UCP. **Après** : la ligne du
  corrigé citée (« Diminution de l'activité enzymatique du complexe IV chez les souris Cox6A → Augmentation de
  l'activité de l'UCP → Retour (Important) des protons H⁺ vers la matrice à travers la protéine UCP →
  Dissipation du gradient de protons H⁺ sous forme de chaleur → Augmentation des dépenses énergétiques → Perte
  de poids (Protection contre l'obésité) », 1,5 pt) et « Vérification de l'hypothèse » 0,5 pt.

**La Partie I (restitution, 5 pts) : un item réel, sous sa forme d'examen ; les autres formes au gabarit 6.**
- **`bac-p1-sens`** Q · SVT (filière PC), 2024, rattrapage, RS 34F, Partie I, I.2 (« Déterminer le sens de
  déplacement des protons H⁺ dans la mitochondrie au cours : a. du fonctionnement de la chaîne respiratoire.
  (0.25pt) b. du fonctionnement de la sphère pédonculée. (0.25 pt) ») ; corrigé RR 34F p. 1. Options (graphie de
  RR 34F pour l'espace, à relever à la transcription ; forme courte ici) : ✓ « a : de la matrice vers l'espace ;
  b : de l'espace vers la matrice » ✗ « a : de l'espace vers la matrice ; b : de la matrice vers l'espace » (sens
  inversé) ✗ « a : de la matrice vers l'espace ; b : de la matrice vers l'espace » (la turbine prise pour une
  pompe). **Après** : les deux lignes du corrigé, 0,25 + 0,25.
- Deux définitions réelles vivent dans les fiches de mots, **citées comme « une définition acceptée »** (les deux
  corrigés écrivent « Accepter toute définition correcte telle que ») et nourrissent le gabarit 6 :
  [[chaine-respiratoire]] (NR 32F 2024 I.b, 0,5 pt : « ensemble de transporteurs d'électrons au niveau de la
  membrane mitochondriale interne responsables des réactions d'oxydoréduction ») et [[fermentation-lactique]]
  (RR 34F 2024 I.1, 0,5 pt : « Dégradation incomplète du glucose dans le hyaloplasme en absence du dioxygène (en
  anaérobiose) avec production de l'acide lactique et d'une faible quantité d'énergie »).
- Les QCM de NS 34F 2024 Partie I, II.1 à II.3 (glycolyse : « 2 pyruvates, 2ATP et 2NADH,H⁺ » ; CO₂ « du
  pyruvate en éthanol » ; fermentation dans le sarcoplasme « anaérobies qui produisent du lactate et de l'ATP » ;
  corrigé NR 34F : (1, a) ; (2, a) ; (3, c)) donnent sa forme au QCM du gabarit 6.

---

## 7. Les exercices générés (`components/pilote/exercices/respiration-fermentation.js`)

Format de `genetique-humaine.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le
gabarit rejette tout tirage où deux options ont la même valeur. Taux de la chaîne : **3 et 2 seulement** (ceux
des sujets), donnés dans un NB comme au bac. Barèmes : ceux des corrigés cités (après transcription), sinon
« indicatif ». Courbes : « courbes modèles ». Inhibiteurs nommés : seulement ceux des sujets lus ou de la bible
(cyanure / HCN, 2-DG, UCP) ; le dinitrophénol n'apparaît que comme **donnée d'un document** (« une molécule X,
qui rend la membrane interne perméable aux H⁺ »), jamais comme un nom à connaître. Aucun gabarit ne prend pour
bonne réponse ce qui est marqué « pour comprendre, pas exigé au bac » (§1.1). **Équilibre des habiletés** : les deux
formes d'examen de 2025 (§1.4) sont tirées, la restitution (gabarit 6) et l'exercice sur documents (gabarits 1
à 5).

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `exao` | 2 | 1.1.1, 1.1.3, 1.1.4, 1.1.9 (SVT = PC) | matériel : levures (70 %) ou mitochondries isolées (30 %) ; événements tirés dans l'ordre : glucose ou pyruvate injecté, arrêt de l'aération, cyanure ; durée 15 à 30 min, pentes tirées dans `outils` (O₂ entre 3 et 15 unités/min, unité du §9.3, valeurs « modèles ») ; questions : décrire (choisir la phrase), calculer la quantité d'O₂ consommée entre deux instants (lecture graduée), déduire la voie (respiration / fermentation), choisir le témoin ; **représenter** : placer les points d'un tableau de 5 valeurs sur des axes à échelle choisie (comme `exao-pente`), puis, en **vérification**, choisir l'allure parmi trois | répétition prise pour un témoin ; témoin d'une autre variable ; tout CO₂ vient de la respiration ; glucose dans la mitochondrie (seule réponse fausse quand le matériel est « mitochondries » et l'injection « glucose ») ; cyanure qui accélère ; lecture d'une valeur au lieu d'un écart ; O₂ consommé tracé au lieu de l'O₂ restant |
| 2 | `bilan` | 1-2 | 1.1.5, 1.1.7, 1.1.10 | étape : glycolyse, oxydation de *n* pyruvates (1 à 4), respiration de *n* glucoses (1 à 3), fermentation (alcoolique ou lactique) de *n* glucoses ; document fourni sous la forme NS 32F (molécules listées par lieu) ou RS 34F (RH₂ en bloc, « 34 ATP ») ; réponse : ATP, RH₂ (avec ses formes), CO₂ | investissement oublié ; un seul pyruvate ; décarboxylation oubliée ; RH₂ compté comme ATP ; FADH₂ compté à 3 ; glycolyse comptée dans les pyruvates ; « sans O₂, aucun ATP » ; « la fermentation ajoute des ATP » ; Krebs source de l'ATP ; fermentation confondue avec la respiration |
| 3 | `rendement` | 2 | 1.1.8 | voie : respiration (38 ATP) ou fermentation (2 ATP) ; énergie du glucose 2 860 kJ/mol et de l'ATP 30,5 kJ/mol, **données dans l'énoncé** (valeurs à vérifier, §9.3 ; **tirage bloqué** tant qu'elles ne le sont pas) ; second temps optionnel : masse de glucose (9 à 90 g, M = 180 g/mol) → énergie stockée dans l'ATP, en kJ ; arrondi au dixième de pourcent | 30,5 oublié ; rapport inversé ; × 100 oublié ; la respiration prise pour référence ; masse prise pour des moles |
| 4 | `localisation` | 1 | 1.1.2, 1.1.6 | objet tiré : une étape (glycolyse, décarboxylation oxydative, cycle de Krebs, chaîne respiratoire, phosphorylation de l'ADP, fermentation), une enzyme repère (hexokinase → hyaloplasme ; citrate synthase, MDH → matrice ; **SDH → « mitochondrie, cycle de Krebs »**, jamais « matrice » seule, voir §9.3 ; LDH → hyaloplasme) donnée comme dans un document ; réponse : la structure | Krebs dans le hyaloplasme ; chaîne dans la matrice ; fermentation dans la mitochondrie ; ATP synthase sur la membrane externe ; glucose dans la mitochondrie |
| 5 | `inhibiteur` | 2-3 | 1.1.3, 1.1.4, 1.1.5 | agent : cyanure (complexe IV), découpleur (UCP, ou une molécule X donnée par le document), 2-DG (hexokinase), absence d'O₂ ; question tirée : effet sur O₂ consommé, ATP produit, gradient de H⁺, chaleur (tableau à cocher, trois lignes, chaque ligne une question), puis **la chaîne d'explication** sous la forme « → » des corrigés (NR 32F Q3, NR 34F Q3) : l'élève choisit la chaîne juste parmi trois, **de même nombre de flèches** ; niveau 3 : proposer l'expérience qui éprouve l'hypothèse (forme 1.1.3) | cyanure qui fait consommer plus d'O₂ ; découpleur qui fait plus d'ATP ; ATP réserve (« l'ATP tient ») ; cible confondue (2-DG sur la chaîne) ; sens des H⁺ inversé ; la glycolyse indépendante de la chaîne |
| 6 | `restitution` | 1 | 1.1.2, 1.1.5, 1.1.6 (connaissances du cadre p. 8) | forme tirée parmi celles de la Partie I (C-S1 p. 20, C-S2 p. 17) : (a) **définir** : respiration cellulaire, fermentation alcoolique, fermentation lactique, glycolyse, chaîne respiratoire, phosphorylation oxydative ; l'élève choisit la définition juste parmi trois, puis lit « une définition acceptée » du corrigé quand elle est transcrite (forme « Accepter toute définition correcte ») ; (b) **QCM** sous la forme NS 34F II.1-3 (nombre de propositions relevé à la transcription), une seule juste ; (c) **vrai / faux**, trois ou quatre affirmations ; (d) **appariement** étape ↔ lieu (glycolyse, cycle de Krebs, chaîne respiratoire, fermentation ↔ hyaloplasme, matrice, membrane interne, hyaloplasme) ; (e) **sériation** : ordonner glycolyse, décarboxylation oxydative, cycle de Krebs, chaîne respiratoire, phosphorylation oxydative ; (f) **légender** le schéma de la mitochondrie (six repères numérotés) ; (g) sens des H⁺ sous la forme RS 34F I.2 ; barème : 0,25 par item, « indicatif » jusqu'à la transcription | localisation confondue ; Krebs source de l'ATP ; fermentation productrice d'ATP ; O₂ donneur d'électrons ; électrons et H⁺ confondus (vrai / faux : « les électrons traversent la membrane interne ») ; sens des H⁺ inversé ; CO₂ dans la fermentation lactique ; membranes externe et interne confondues ; turbine prise pour une pompe |

Le schéma de synthèse (`1.1.10`, `1.3.1`) n'a pas de gabarit : un tirage le réduirait à des étiquettes ; la leçon
le fait **réaliser** (`synthese` : placer, relier, compter). Le tracer **à la main**, comme au bac, reste hors de
l'écran : l'`apres` de `synthese` le dit (§10 q. 6).

---

## 8. Trois étapes rédigées en exemple

### 8.1 `pompes` (le sens des H⁺)

```js
{ cle: "pompes", beat: 5, scene: "barrage", sujet: "le sens des H⁺ dans la chaîne respiratoire",
  set: { nm: 1, e: 0, pomp: 0, H: 0, sens: 0, syn: 0, stock: 0, ph: 0, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0.5, gly: 1 },
  seq: [{ p: { e: 1 }, d: 1500 }],
  text: ["Les électrons des RH₂ descendent la chaîne jusqu’à l’O₂. À gauche, la jauge : des RH₂ redeviennent R, la glycolyse les reprend.",
    "Pendant cette chute, les complexes font passer des ions H⁺ à travers la membrane interne.",
    { t: "Dans quel sens ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { pomp: 1, H: 1 }, d: 1500 }, { p: { sens: 1 }, d: 500 }],
    ...VF([
    ["de la matrice vers l’espace intermembranaire", true,
     "Oui. Les complexes de la chaîne pompent les H⁺ hors de la matrice : ils s’entassent entre les deux membranes."],
    ["de l’espace intermembranaire vers la matrice", false,
     "Tu as inversé le sens. Les pompes chassent les H⁺ hors de la matrice ; leur retour se fait par un autre passage.",
     "Les complexes prennent les H⁺ du côté où les RH₂ cèdent leurs électrons. Où sont les RH₂ ?"],
    ["dans les deux sens, autant de chaque côté", false,
     "Une pompe ne rend pas ce qu’elle prend : la membrane interne ne laisse pas repasser les H⁺, ils vont dans un seul sens et s’entassent.",
     "Si les H⁺ passaient autant dans les deux sens, pourraient-ils s’entasser d’un côté ?"]]),
    apres: { html: "Ligne de copie, forme du corrigé RR 34F 2024 (à recopier tel quel depuis <code>docs/sujets/svt/energie.md</code>, graphie comprise) : « au cours du fonctionnement de la chaîne respiratoire : de la matrice vers l’espace intermembranaire »." } } }
```
Avant : la mitochondrie en coupe, les noms de la leçon ; la sphère pédonculée dessinée, immobile ; la jauge `r` à
l'équilibre et le robinet de glycolyse (l'élève y voit RH₂ redevenir R, ce que `pari-sans-o2` et
`fermentation-role` réutilisent) ; aucun H⁺, aucune flèche de H⁺ ; le trait des électrons avance pendant `seq`.
L'énoncé dit que des H⁺ traversent, pas dans quel sens : les trois options répondent toutes à « dans quel sens ? ».
Le leurre « dans les deux sens » n'a pas la forme « de X vers Y » : c'est la seule forme qui porte l'erreur
« membrane perméable » ; les trois ont 41 à 44 caractères (A5). L'indice du leurre 1 est exact (les H⁺ pompés sont
pris côté matrice, là où les RH₂ sont oxydés). Le retour juste ne dit pas quels complexes pompent (non exigé,
§1.1). Un seul changement : les H⁺ s'entassent, puis leurs flèches.

### 8.2 `pari-fuite` (pari 1 : une membrane percée)

```js
{ cle: "pari-fuite", beat: 6, scene: "barrage", sujet: "le découplage : membrane perméable aux H⁺",
  set: { nm: 1, e: 1, pomp: 1, H: 1, sens: 1, syn: 1, stock: 1, ph: 1, fuite: 0, chal: 0, cn: 0, o2: 1, r: 0.5, gly: 1, tag: "1933 · dinitrophénol" },
  text: ["La mitochondrie entière, en marche.",
    "1933 : un médicament amaigrissant, le dinitrophénol, fait repasser les H⁺ à travers la membrane interne.",
    "Ils reviennent dans la matrice sans passer par l’ATP synthase.",
    { t: "Que deviennent la consommation d’O₂ et la production d’ATP ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { fuite: 1 }, d: 800 }, { p: { H: 0.25, syn: 0.2, stock: 0.4 }, d: 1500 }],
    ...BET([
    ["O₂ consommé ; ATP en forte baisse",
     "C’est ce qui arrive. Regarde l’O₂ : il arrive toujours, les électrons tombent toujours. Mais les H⁺ repassent par la fuite, et la turbine ralentit."],
    ["O₂ non consommé ; ATP arrêté",
     "La chaîne ne s’arrête pas : rien ne bloque les électrons, et l’O₂ arrive toujours. Seul le retour des H⁺ change de chemin : l’ATP baisse."],
    ["O₂ consommé ; ATP en hausse",
     "L’O₂ est bien consommé, mais l’ATP baisse : les H⁺ qui passent par la fuite ne font pas tourner la turbine."]]),
    apres: { html: "La chaîne tourne, l’ATP manque." } } }
```
Avant : le barrage en marche, état de référence (turbine, compteur et jauge d'ATP, pH bas, flèche d'O₂ animée) ;
aucune fuite dessinée ; le tag de date (histoire). Pari de prédiction : aucune option marquée juste, la révélation
tranche, **sur les deux moitiés** : la flèche d'O₂ continue d'arriver (l'O₂ est consommé), la turbine ralentit et
la jauge d'ATP baisse (l'ATP chute). Les trois options ont la même forme « O₂ … ; ATP … » et 26 à 33 caractères
(A5) ; aucune n'est à moitié vraie : chacune dit seulement « consommé » ou « non consommé ». La chaleur n'est
**pas** montrée : c'est l'étape suivante (`chaleur`). L'interdiction de 1938 est dans la fiche [[dinitrophenol]],
marquée histoire, pas dans l'`apres`. Conception affrontée par ce pari : « chaîne et ATP marchent ou s'arrêtent
ensemble » (option 2) ; l'option 3 porte « un découpleur fait plus d'ATP », reprise au bac (`bac-2`).
Note d'exactitude : la consommation d'O₂ **augmente** sous découpleur (contrôle respiratoire levé) ; le retour de
l'option 3 de ce pari dit « l'O₂ est bien consommé », sans affirmer la hausse, faute de source lue (§9.3).

### 8.3 `bac-q1` (SVT 2024 N, Ex. 1, Q1 : le bilan des deux pyruvates)

```js
{ cle: "bac-q1", beat: 12, scene: "bac", sujet: "le bilan énergétique sur un document (SVT 2024 N)",
  set: { jeu: "s24", q: 1, n: 0, mit: 1 },
  text: ["SVT, filière SVT, 2024, session normale (sujet antérieur au cadre 2025), exercice 1, question 1 (0,75 pt).",
    "Le NB du sujet : 1 (NADH, H⁺) libère 3 ATP ; 1 FADH₂ libère 2 ATP.",
    { t: "Ligne 2 de la copie : dans la mitochondrie, pour les deux pyruvates ?", fort: true }],
  deriv: [
    { tex: "\\text{hyaloplasme : 2 acide pyruvique, 2 (NADH, H}^+\\text{), 2 ATP}", alt: "hyaloplasme : 2 acide pyruvique, 2 (NADH, H+), 2 ATP", r: "première ligne du corrigé, 0,25 pt" }],
  pari: { label: "Réponds", reveal: [{ p: { n: 2 }, d: 600 }, { p: { n: 3 }, d: 600 }],
    ...VF([
    ["8 (NADH, H⁺) ; 2 FADH₂ ; 2 ATP", true,
     "Oui : 2 (NADH, H⁺) de la décarboxylation des deux pyruvates, puis 6 du cycle ; 2 FADH₂ et 2 ATP du cycle."],
    ["6 (NADH, H⁺) ; 2 FADH₂ ; 2 ATP", false,
     "Tu as pris le cycle seul. Chaque pyruvate libère déjà un (NADH, H⁺) en devenant acétyl-CoA.",
     "Regarde le document entre les pyruvates et l’acétyl-CoA : que s’y forme-t-il ?"],
    ["10 (NADH, H⁺) ; 2 FADH₂ ; 4 ATP", false,
     "Tu as compté le hyaloplasme. La question porte sur les deux pyruvates, dans la mitochondrie seulement.",
     "Les 2 (NADH, H⁺) et les 2 ATP de la première ligne : où sont-ils produits ?"]]),
    apres: { html: "Puis le calcul, avec le NB : (8 × 3) + (2 × 2) + 2 = 30 ATP. Corrigé NR 32F : « Les molécules énergétiques issues de l’oxydation complète de deux molécules d’acide pyruvique au niveau de la mitochondrie sont : 8 (NADH, H⁺) ; 2FADH₂ ; 2ATP. Donc le bilan est (8x3) + (2x2) +2=30 ATP » (0,5 pt)." } } }
```
Avant : la scène `bac` montre le document 1 redessiné et le cadre de la mitochondrie souligné (`mit:1`, laissé
par `bac-doc`) ; une seule ligne de `deriv`, celle du hyaloplasme ; la question (`fort`) n'apparaît qu'après elle
(règle du kit). **Rien** à l'écran ne donne 8, 2 + 6 ni 30 : le geste que le bac note, tirer 2 + 6 du document,
reste à l'élève. Les trois options ont la même forme, 30 à 32 caractères (A5) ; trois lignes distinctes (B3) ; le
leurre 1 porte « décarboxylation oubliée », le leurre 2 « glycolyse comptée dans les pyruvates ». La révélation
écrit la ligne 2 dans la copie, puis la ligne 3 (le calcul de 30 ATP), que l'`apres` commente. La notation est
celle du sujet (`(NADH, H⁺)`), pas `RH₂` : on ne reformule pas une citation. **Préalable** : transcription et
second lecteur ; la citation de l'`apres` se recopie depuis `docs/sujets/svt/energie.md`, pas depuis ce plan
(§10 q. 7).

---

## 9. Histoire, sources, à vérifier

### 9.1 Histoire (trois places, chacune un pari ou une question)

Les trois places sont de l'**histoire**, pas du cadre : leurs dates, le prix Nobel et l'interdiction de 1938 ne
sont jamais une bonne réponse ni un leurre ; leurs tags et fiches portent la mention « histoire » ou « pour aller
plus loin ».

1. **Pasteur, 1857** (`pasteur`, `retour-pasteur`). [V] « In 1857, microbiologist Louis Pasteur showed that
   aeration of yeasted broth causes cell growth to increase while the fermentation rate decreases »
   ([Pasteur effect](https://en.wikipedia.org/wiki/Pasteur_effect), relu le 2026-12-12). La leçon dit
   exactement cela, sans chiffre ni détail d'expérience ; « moins d'alcool » traduit « fermentation rate
   decreases » (l'alcool est le produit de cette fermentation) ; l'explication par 38 contre 2 ATP est un
   raisonnement de la leçon, pas une citation.
2. **Mitchell, 1961** (`mitchell`, l'hypothèse seule). [V] article de 1961 dans *Nature*, « Coupling of
   Phosphorylation to Electron and Hydrogen Transfer by a Chemi-Osmotic type of Mechanism » ; prix Nobel de chimie
   1978 ([Peter D. Mitchell](https://en.wikipedia.org/wiki/Peter_D._Mitchell)) ; « a radical proposal at the
   time, and was not well accepted » ; « no high energy intermediate was ever found »
   ([Chemiosmosis](https://en.wikipedia.org/wiki/Chemiosmosis)), relus le 2026-12-12. La bible dit « jugée
   hérétique » et « laboratoire privé » : **non confirmé** (Glynn Research Ltd était « a charitable company ») ;
   la leçon dit seulement « peu acceptée ». **L'expérience des vésicules** n'est **ni** de Mitchell **ni** de 1961 à
   notre connaissance : elle est présentée comme « une expérience plus tardive », sans date ni nom (§9.3).
3. **Le dinitrophénol, 1933** (`pari-fuite`). [V] Tainter (Stanford) « published successful results in 1933 » ;
   « In living cells, DNP acts as a protonophore » ; « It dissipates the proton gradient across the
   mitochondrial membrane » ; « Instead of producing ATP, the energy of the proton gradient is lost as heat » ;
   interdit à la consommation humaine par la loi de 1938 ([2,4-Dinitrophenol](https://en.wikipedia.org/wiki/2,4-Dinitrophenol),
   relu le 2026-12-12). L'interdiction est dans la fiche [[dinitrophenol]] (histoire), pas dans l'étape. Aucun
   chiffre d'usagers ni de victimes affiché.

### 9.2 Faits affichés et leurs sources

- **Sujets et corrigés officiels lus le 2026-12-12** (images des pages, **un lecteur**) :
  SVT 2024 N, NS 32F ([sujet](https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-normal-SVT-BIOF.pdf),
  p. 1-3 ; le même sujet sur alloschool, element/145877, est déjà cité dans `meiose-fecondation-brassages.md`
  l. 216) et NR 32F ([corrigé](https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2024-normale-corrige.pdf),
  p. 1-2) ; PC 2024 N, NS 34F ([sujet](https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-normal-SPC-BIOF.pdf),
  p. 1-3) et NR 34F ([corrigé](https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-normale-corrige.pdf),
  p. 1-2) ; PC 2024 R, RS 34F ([sujet](https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-sujet.pdf),
  p. 1-3, dont le doc. 5 aux RH₂ ; cité aussi dans `meiose-fecondation-brassages.md` l. 301) et RR 34F
  ([corrigé](https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-corrige.pdf),
  p. 1-2). Statut : **lu, un lecteur ; non transcrit** ; sujets **antérieurs au cadre 2025**.
- **Un cours marocain de 2ème Bac** (M. Kammah, moutamadris.ma, 18 p., [PDF](https://moutamadris.ma/wp-content/uploads/2020/03/cours-svt-2bac-sp-international-fr-1-3.pdf),
  lu le 2026-12-12) [S] : montage ExAO des levures ; levures aérobies et anaérobies au microscope électronique ;
  glucose au ¹⁴C (tableau G / P / K par compartiment) ; mesure du pH après injection d'O₂ à des mitochondries
  (« la membrane externe … est perméable aux proton H⁺ ») ; vésicules de membrane interne, trois milieux (pH 7 / 7,
  4 / 8,5 avec sphères, 4 / 8,5 sans) ; 2 860 kJ, 30,5 kJ, « 40% », « 2% » ; NADH₂ → 3 ATP, FADH₂ → 2 ; « sphérules
  pédonculées » ; équation de la glycolyse et des fermentations. Ce n'est **pas** le manuel officiel : les types de
  documents servent de modèle aux scènes ; aucune valeur n'est affichée sur sa seule foi, sauf celles du §9.3
  marquées.
- **Cyanure** : « Cyanide, azide, and carbon monoxide all bind to cytochrome c oxidase » ; « the last enzyme in
  the respiratory electron transport chain » ; « transfers them to one oxygen molecule and four protons,
  producing two molecules of water » [V] ([Cytochrome c oxidase](https://en.wikipedia.org/wiki/Cytochrome_c_oxidase)).
  Que l'O₂ cesse d'être consommé et l'ATP de la chaîne de se faire : **déduit** (et attendu par le corrigé RA 34F
  2026 d'après `verification-svt.md` l. 213, non lu).
- **ATP** : hydrolyse « −30.5 kJ/mol … under standard conditions » ; « Each equivalent of ATP is recycled
  1000–1500 times during a single day » [V] ([Adenosine triphosphate](https://en.wikipedia.org/wiki/Adenosine_triphosphate)).
  La jauge `stock` de `pari-cyanure` qui se vide est un **schéma** (« durée non à l'échelle ») : la source ne donne
  pas la durée d'épuisement, et la leçon n'en affiche aucune.
- **Fermentation lactique dans les cellules musculaires** : NS 34F 2024, QCM II.3 et corrigé (3, c) [V, un
  lecteur].
- Recherche de sujets : la recherche web n'a trouvé **aucun** autre sujet marocain transcrit en texte ; les
  sujets français (cyanure, laurier-cerise, ECE 2025) n'ont pas été utilisés.

### 9.3 À vérifier avant mise en ligne (rien de ceci n'est affiché comme sûr)

- **Transcription des trois sujets 2024** (NS 32F Ex. 1 et Partie I, NS 34F Ex. 1 et Partie I, RS 34F Partie I et
  doc. 5) dans `docs/sujets/svt/energie.md`, avec un second lecteur, **avant d'écrire** la partie 12 et les fiches
  [[chaine-respiratoire]], [[fermentation-lactique]]. Relever au passage : la graphie de l'espace
  intermembranaire dans RR 34F ; la forme exacte des QCM de NS 34F (nombre de propositions) ; l'unité des courbes
  ExAO s'il y en a.
- **RA 34F 2026 II-1** (corrigé ; sujet à retrouver) et **NS 32F 2026 II-1** (fibres, 3 pts) : à lire et
  transcrire ; le premier est candidat au second exemple (§6, §10 q. 11), le second fixe la frontière du §1.5.
- **2 860 kJ par mole de glucose** : vu dans un cours marocain seulement ; selon les ouvrages, 2 840, 2 860 ou
  2 870 kJ (enthalpie ou enthalpie libre). À lire dans le manuel marocain ou un sujet. **B9 tranche** : ce qui n'est
  pas vérifié ne s'affiche pas ; d'ici là, **la partie 10 (`rendement-resp`, `rendement-ferm`, `ou-energie`) et le
  gabarit 3 sont bloqués à la mise en ligne**. Comme 1.1.8 est au cadre, la leçon ne passe pas en ligne sans cette
  lecture : c'est un préalable de publication, pas une partie facultative.
- **Arrondi attendu** : 40,5 % (calculé) ou « 40 % » (cours) ; 2,1 % ou « 2 % ». Aucun corrigé lu ne calcule de
  rendement.
- **Équation de la glycolyse** (`… + 2 R → … + 2 RH₂`) et **équations des fermentations** (« + 2 ATP »,
  « 2 ADP + 2 Pi ») : cours seulement ; aucun corrigé lu.
- **Unité des courbes ExAO** : µmol/L par défaut ; les documents ExAO marocains emploient souvent mg/L ou % :
  aligner sur la transcription.
- **SDH** : les sujets la donnent comme « enzyme du cycle de Krebs » ; elle est liée à la membrane interne
  (complexe II), pas soluble dans la matrice. Règle du gabarit 4 : jamais « matrice » comme seule réponse pour la
  SDH. À relire par le second lecteur scientifique.
- **Découpleur et O₂** : la hausse de la consommation d'O₂ sous découpleur n'est pas affirmée (aucune source lue
  ne le dit) ; la leçon dit « consommé ».
- **Expérience des vésicules** (trois milieux) : connue du cours [S] ; non attribuée, ni datée ; valeurs de pH à
  ne pas afficher comme mesures tant qu'une source n'est pas lue (la scène dit « plus acide », « moins acide »).
- **Le pH de l'espace intermembranaire** (`ph-espace`) : qualitatif seulement ; la mesure réelle porte sur la
  suspension (membrane externe perméable) [S].
- **Mitochondries isolées et glucose** (`mito-isolees`) : fait classique, déduit du tableau ¹⁴C du cours [S] ;
  aucune source primaire lue.
- **SVT 2023 N** (NARP) : connu par la bible seulement ; non lu.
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
   biologique, plus deux jauges et un robinet. **Défaut** : on la tient pour une adaptation, pas un type nouveau. Si
   vous jugez que c'en est un : repli sur `niveaux` (la chute) et `table` (les états), au prix d'une figure-clé
   moins parlante.
4. **Le dinitrophénol** comme place d'histoire (un médicament dangereux). **Défaut** : oui, sur un ton factuel,
   sans chiffre de victimes ; l'interdiction de 1938 dans sa fiche, marquée histoire.
5. **Un sujet de la filière PC comme second exemple** dans une leçon déclarée SVT et PC. **Défaut** : oui ; chaque
   étape dit sa filière ; les capacités sont les mêmes.
6. **Le schéma de synthèse** (`1.1.10`, `1.3.1`) n'a pas de gabarit d'exercice. **Défaut** : pas de gabarit ; la
   manipulation `synthese` le fait réaliser (placer, relier, compter) ; le tracé à la main reste au cahier ; la
   leçon du muscle complétera `1.3.1`.
7. **Ordre de travail.** **Défaut** : transcrire d'abord les trois sujets 2024 (§9.3, second lecteur), puis écrire
   la leçon ; les étapes du bac ne s'écrivent pas sur la seule lecture de ce plan.
8. **Les enzymes repères** (hexokinase, SDH, MDH, citrate synthase, LDH) : fiches de mots et gabarit 4, comme
   outils de lecture. **Défaut** : oui ; la relation enzymes / fibres / effort reste au muscle (§1.5).
9. **Valeur 2 860 kJ.** **Défaut** : on attend la lecture du manuel marocain ou d'un sujet ; d'ici là la partie 10
   et le gabarit 3 sont **bloqués**, et la leçon ne passe pas en ligne (B9).
10. **1.3.1 partielle.** **Défaut** : `1.3.1` n'est pas comptée comme couverte tant que la leçon du muscle n'existe
    pas ; la dépendance est à inscrire dans `docs/ETAT.md` par celui qui fusionne ce plan (ce plan ne modifie que
    lui-même).
11. **Second exemple : RA 34F 2026 ou NS 34F 2024.** **Défaut** : RA 34F 2026 II-1 (forme du cadre 2025) s'il est
    retrouvé et transcrit ; sinon NS 34F 2024, marqué « sujet antérieur au cadre 2025 ».

---

## 11. Critiques traitées (revue du 2026-12-12)

Deux critiques, « pédagogie » et « fidélité ». Aucune contradiction directe entre elles ; là où une correction
proposée créait un nouvel indice à l'écran, la règle « rien à l'écran ne donne la réponse avant la question » a
tranché.

**Ce qui a changé.**
- **Barre des parties** : `court` « Hyaloplasme » et « Matrice » → « Glucose » et « Mitochondrie » (ils donnaient
  `radio-c14` et `rappel`).
- **Réponses données avant la question** : `bac-q1` (le `deriv` s'arrête au hyaloplasme ; l'élève choisit la ligne
  mitochondrie ; 30 ATP dans l'`apres`) ; `pompes` (leurre « aucun : électrons » remplacé par « dans les deux
  sens ») ; `mitchell` (énoncé « le retour des H⁺ fait l'ATP », `e:0`, trois options de même forme) ; `chute`
  (question « d'où, vers où », haut et bas en « ? ») ; `ph-espace` (leurres sur le sens du pH) ; `chaleur` (leurre
  « dans l'eau ») ; `v-savoir` (panneau corps entier, options parallèles) ; `exao-pente` (courbes effacées) ;
  `exao-sans-o2`, `radio-c14`, `alcoolique` (seulement « éthanol : 2 C »), `lactique` (ligne musculaire révélée
  après) ; `bilan-2` (les trois « 2 ATP » antérieurs retirés) ; `rendement-resp` (ligne (3) cachée) ; `rappel`
  (`nm:0`).
- **Formes d'options** : `pari-fuite`, `pari-cyanure`, `pari-sans-o2` (même forme « … ; … »), `exao-glucose`,
  `krebs-bilan`, `bilan-34`, `fermentation-role`, `retour-pasteur`, `rendement-resp`, `ou-energie`, `bac-doc`,
  `bac-q3`, `bac-2-q3` (même nombre de flèches), `bac-p1-sens`, `mito-levures`.
- **Exactitude** : `pari-fuite` (plus d'option à moitié vraie ; la révélation montre l'O₂) ; `pari-cyanure`
  (jauge `stock` et flèche d'O₂, pour trancher « réserve ») ; `pari-sans-o2` (robinet de glycolyse, leurre
  « oxygène du glucose », `apres` qui ne donne plus raison à un leurre) ; `fermentation-role` (« une molécule issue
  du pyruvate », juste pour la fermentation alcoolique) ; `glycolyse-bilan` (ligne (3) par moitié, leurre
  « 0 ATP et 1 RH₂ ») ; indice de `pompes` exact.
- **Construction manquante** : « RH₂ redevient R » dans l'`apres` de `chute`, jauge `r` et robinet visibles dès
  `pompes`.
- **Démarche 1.1.3** : `mito-isolees` déplacée juste après `radio-c14` (étape 8), sans cyanure, avec sa question ;
  la partie 6 n'a plus que les paris et `chaleur`.
- **Histoire** : tag de Mitchell sur l'hypothèse seule, expérience des vésicules « plus tardive » ; interdiction de
  1938 dans la fiche ; tags marqués histoire ; dinitrophénol jamais un nom à connaître au gabarit 5.
- **Fidélité au cadre** : §1.4 réécrit (forme 2025 : Partie I **ou** Partie II, jamais les deux ; colonne SM-B ;
  sujets 2024 marqués antérieurs ; sujets 2026) ; gabarit 6 `restitution` ajouté (définir, QCM, vrai / faux,
  appariement, sériation, légende) ; `exao-pente` devient une manipulation (échelle et points), le choix d'allure
  passe en vérification au gabarit 1 ; `synthese` fait placer **et relier** les blocs et compter les ATP ; équation
  de la glycolyse sourcée [S] et « à vérifier » ; graphie « inter-membranaire » conservée dans les étapes qui citent
  un sujet ; le détail C_II / FADH₂ marqué « pour comprendre, pas exigé » et exclu des bonnes réponses.
- **Sources** : partie 12 et deux fiches déclarées **bloquées** jusqu'à la transcription (préalable en tête de
  plan et au §6) ; RA 34F 2026 et NS 32F 2026 ajoutés aux lectures dues ; unité ExAO à aligner.
- **Points « à discuter » tranchés** : B9 et 2 860 kJ → partie 10 bloquée à la mise en ligne (§9.3, §10 q. 9) ;
  `pari-cyanure` et « un changement » → règle du §3 (le `set` de retour à l'état de référence, dit dans le texte,
  ne compte pas ; le changement est la révélation) ; B6 → les deux réponses du second exemple s'écrivent comme deux
  lignes d'une même copie ; « retour du pari 3 » au §8.2 reformulé (« retour de l'option 3 de ce pari ») ;
  `pompes` reste une question (la figure-clé a déjà ses trois paris) avec un indice exact.

**Ce que je n'ai pas suivi, et pourquoi.**
- **`alcoolique`, leurre « dans l'éthanol, qui en garde 3 »** : l'écran affiche « éthanol : 2 C », qui le réfute
  avant la question. Remplacé par « dans un acide lactique » (fermentations confondues).
- **`exao-sans-o2`, options proposées** (« elle respire l'O₂ resté dissous », « elle respire avec l'oxygène du
  glucose ») : deux leurres commençaient encore par « elle respire », le défaut même que la critique relevait, et
  la courbe à 0 réfutait « l'O₂ resté dissous ». Options réécrites (« elle dégrade… », « elle respire encore… »,
  « elle utilise… »).
- **`pari-cyanure`, jauge qui se vide « en quelques secondes » appuyée sur « 1 000 à 1 500 fois par jour »** : ce
  chiffre donne un renouvellement moyen de l'ordre de la minute, pas des secondes, et aucune source lue ne donne la
  durée d'épuisement. La jauge se vide, légendée « schéma, durée non à l'échelle » ; aucune durée affichée.
- **`rappel`, ajouter le sens des H⁺** : les flèches de H⁺ sont sur la figure pendant la pause ; la question se
  répondrait en regardant. Le sens est repris au gabarit 6 et dans `bac-p1-sens`.
- **`pompes`, leurre de même forme « de X vers Y »** : la seule erreur réelle qui reste (membrane perméable) ne
  s'écrit pas sous cette forme sans répéter l'option juste ; j'ai pris la formulation proposée par la critique
  (« dans les deux sens, autant »), qui répond à la même question.
- **Transcrire les sujets dans `docs/sujets/svt/energie.md`, lire RA 34F 2026, inscrire 1.3.1 dans
  `docs/ETAT.md`** : hors du fichier que cette révision a le droit de modifier. Ils sont posés comme préalables
  bloquants (tête de plan, §6, §9.3) et comme décisions (§10 q. 10 et 11). Je n'ai lu ni RA 34F 2026 ni NS 32F 2026.
- **`exao-pente`, garder un choix d'allure dans la leçon** : une fois les points placés, l'allure est visible ; le
  choix d'allure passe au gabarit 1, où la vérification se fait sans les points.
