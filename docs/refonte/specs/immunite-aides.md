# Spec v3 : quand la défense se trompe, quand on l'aide (`immunite-aides`, SVT, filière SVT)

> **Statut : leçon écrite le 26 décembre 2026 sur ce plan, révisé le même jour** après deux critiques (pédagogie, fidélité au bac) et relecture des sujets. Leçon 3 sur 3 du domaine 5 (découpage et raisons : [`immunite-soi`](immunite-soi.md), §0). Avant : [`immunite-reponse`](immunite-reponse.md), **prérequis strict**. Fiches : bible I4 et I5 (non vérifiées : rien n'en est repris sans source, §8). Leçon minée, non portée :
> `content/svt/dysfonctionnements-immunitaires/`. Étiquettes et légende des tableaux : celles d'`immunite-soi`.
>
> **40 étapes**, le rappel en 22ᵉ (55 %), 9 gabarits. **Aucune scène d'un type nouveau** (§3).

## 1. Portée

### 1.1 Le cadre, mot pour mot

| Capacité | Libellé | Étapes | Gabarits |
|---|---|---|---|
| 5.3.1 | « Déterminer les éléments et montrer les mécanismes de l'allergie due à l'hypersensibilité immédiate à partir de l'exploitation de données de l'observation et de l'expérimentation; » | 1, 4 à 9 | 1, 2 |
| 5.3.2 | « Exploiter des données (acquis et documents) pour expliquer l'effet du VIH sur le système immunitaire ; » | 10 à 20 | 3, 4, 5 |
| 5.3.3 | « Exprimer graphiquement l'effet du VIH sur le système immunitaire ; » | 21 | 4 |
| 5.3.4 | « Réaliser un schéma de synthèse concernant les dysfonctionnements du système immunitaire. » | 37 | 9 |
| 5.4.1 | « Utiliser les données et les acquis pour expliquer les principes de la vaccination, de la sérothérapie et de la greffe de la moelle osseuse comme moyens d'aide au système immunitaire ; » | 23 à 34 | 6, 7 |
| 5.4.2 | « Montrer / Mettre en évidence l'importance de la vaccination, la sérothérapie et la greffe de la moelle osseuse comme moyens d'aide au système immunitaire. » | 24, 25, 29, 31, 35, 36 | 5, 6, 7 |

Connaissances : « Les éléments et les mécanismes de l'allergie due à l'hypersensibilité immédiate » ; « Structure du VIH et son cycle de multiplication; » « Action du VIH sur les lymphocytes T4 ; » « Evolution de l'infection par le VIH. » ; « La vaccination ; » « La sérothérapie ; » « La greffe de la moelle osseuse. »

### 1.2 Hors de cette leçon
- **Maladies auto-immunes** : pas citées par le cadre 2025, ni par un sujet lu ici. L'ancienne leçon leur donnait un palier : rien n'en est repris.
- Médicaments contre le VIH, immunité de groupe, types de vaccins, réactions allergiques retardées : hors cadre. Une phrase sobre sur le traitement du VIH (il existe, il ne guérit pas, il protège) à l'étape 16.
- Modes de transmission du VIH : non exigibles.
- **Pour aller plus loin**, dit à l'écran : la greffe contre le malade (34), le seuil de 200 LT4 (16).

### 1.3 Ce que l'élève sait déjà
Leçon 2 : LB, plasmocyte, anticorps, LT4 et interleukines, LTc et perforines, mémoire. Leçon 1 : inflammation, histamine, CMH, une chance sur quatre dans une fratrie. `expression-genetique` : ADN → ARN → protéine.

## 2. L'énigme et la chaîne des idées

**L'énigme (`chien-pari`).** Richet et Portier veulent protéger un chien contre un poison d'anémone de mer. Une première dose, bien supportée. Trois semaines plus tard, la même. La leçon 2 fait attendre un chien protégé. Il meurt (jamais écrit avant le choix). Pourquoi la mémoire tue-t-elle ici, alors qu'elle sauve ailleurs ? Réponse à l'étape 8 ; reprise à l'étape 39.

**Le fil : « la même machine. Elle réagit à une cible inoffensive, elle perd son chef, ou on l'aide : à chaque fois, demande quel maillon a changé. »**

1. une molécule du sérum, propre à l'allergène, arme les mastocytes : IgE → 2. au second contact, tout part en quelques minutes : **allergie** → 3. le VIH vise la cellule qui porte CD4 → 4. il s'écrit dans son ADN et s'y fait copier → 5. pendant des années, rien ne se voit, les LT4 baissent → 6. sans LT4, plus d'aide pour les LB ni les LT8 : **SIDA** → **bac commenté, tracé, pause, rappel** → 7. **vaccin** : une mémoire sans la maladie, lente et durable → 8. **sérum** : des anticorps tout faits, immédiats et passagers → 9. **greffe de moelle osseuse** : refaire la source → 10. le bac.

## 3. Les scènes

Types existants seulement ; les jeux sont nouveaux.

| Scène | D'où | Jeux, et étapes |
|---|---|---|
| `carte` | `immunite-reponse-scenes-a.js` | `chien` : 1 ; `deux` (deux malades) : 22 ; `corps` : 32 |
| `cellule` | idem | `plasmo` : 2 ; `masto` : 7 ; `contact` : 8, 9 ; `adn` : 11 ; `cycle` : 13 ; `mort` : 15 |
| `schema` | `immunite-reponse-scenes-c.js` | `gene` : 3 ; `vih` (coupe à cinq repères) : 12 ; `machine` (figure-clé : sept blocs, ce qui ne travaille pas est en tirets) : 16, 26 à 28, 31, 37 ; `greffe` : 34 ; `chaine` : 20, 33, 36 |
| `table` | idem | 4 à 6, 10, 17, 23, 29, 30, 39 |
| `courbe` | `immunite-reponse-scenes-b.js` | `vih19` (deux axes, l'un en puissances de 10, abscisse des semaines puis des années) : 14, 18, 19 ; `allure` : 21 ; `tetanos` : 24 ; `vih18` : 38 |
| `barres` | idem | `lots` : 25 ; `charge` : 35 |
| `end` | idem | 40 |

**Paris dans la figure** : 1, 5, 14, 23, 25, 27, 28, 31, 34.

## 4. Les étapes

`BEATS` : 0 « Le chien de Richet » (1) · 1 « Ce qu'il faut savoir » (2, 3) · 2 « Une réaction en quelques minutes » (4 à 9) · 3 « Le VIH » (10 à 17) · 4 « Lire deux courbes » (18 à 22) · 5 « Vaccin, sérum » (23 à 30) · 6 « Refaire la source » (31 à 34) · 7 « Au bac : à toi » (35 à 38) · 8 « Bilan » (39, 40).

✓ bonne réponse, ✗ leurre (conception du §5). P : pari ; Q : question ; M : chaîne à ranger, phrase à composer, ou paires à relier.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| 1 | `chien-pari` P | L'énigme, arrêtée avant la fin. « À la seconde dose, le chien… » | ✗ est protégé, comme après un vaccin (MEMB) · ✓ est bien plus malade qu'avant · ✗ réagit comme la première fois (MEMB). `apres` : il meurt en moins d'une heure ; c'est l'inverse de ce qu'ils cherchaient ; la question reste ouverte |
| 2 | `sav-anticorps` Q | « Qui fabrique les anticorps ? » | ✓ des plasmocytes, venus de LB · ✗ des LTc, venus de LT8 (LBLT) · ✗ des macrophages, venus du sang (+1) |
| 3 | `sav-adn` Q | Un gène, une protéine. « Dans une cellule, l'information va… » | ✓ de l'ADN à l'ARN, puis à la protéine · ✗ de l'ARN à l'ADN, puis à la protéine (+3) · ✗ de la protéine à l'ARN, puis à l'ADN (+3) |
| 4 | `avant` Q | Un enfant mange des cacahuètes pour la première fois, croit-on. Ses lèvres gonflent. Son sérum contient déjà des anticorps contre une protéine de cacahuète. « Ces anticorps montrent… » | ✓ un premier contact, passé inaperçu · ✗ une défense trop faible depuis la naissance (DEF) · ✗ une réaction dès le tout premier contact (ALL1). `apres` : **allergène**, **sensibilisation** |
| 5 | `peau-pari` P | Une personne non allergique reçoit sous la peau, à deux endroits, le sérum d'une personne allergique au poisson, ou le sérum d'une personne non allergique. Le lendemain, un extrait de poisson aux deux endroits. « La peau gonfle… » | ✗ nulle part (SER) · ✗ aux deux endroits (SER) · ✓ à l'endroit 1, celui du sérum de l'allergique. `apres` : la table complète, avec un troisième endroit : extrait d'œuf ; essai de 1921, qui ne se fait plus |
| 6 | `peau-lire` Q | La table entière. « Que porte ce sérum ? » | ✓ une molécule propre au poisson · ✗ une molécule qui vise tout aliment (UNI) · ✗ un reste du poisson déjà mangé (SER). `apres` : un anticorps, l'**IgE** |
| 7 | `ige-ordre` M | La sensibilisation à ranger : allergène présenté → LB aidés par des LT4 → plasmocytes → IgE sécrétées → IgE fixées sur les **mastocytes**. Intrus : « les mastocytes sécrètent les IgE » (IGM) ; « l'histamine est libérée » | 2026 N, II. 4 ; 2017 N, III. d (mastocytes et basophiles) |
| 8 | `contact2` M | Le second contact à ranger : l'allergène relie deux IgE → le mastocyte vide ses grains → l'**histamine** se répand → vaisseaux élargis et perméables, bronches serrées. Intrus : « de nouveaux plasmocytes se forment » (IGM), « les LTc percent les mastocytes » (+2) | quelques minutes : tout était déjà en place ; verdict du chien : l'histamine partout à la fois, c'est le **choc** |
| 9 | `definir` M | 2024 N, Partie I : « La réponse allergique. » (0,5 pt) : phrase à composer | corrigé mot pour mot ; intrus : « manque de défense » (DEF), « toujours dangereuses » |
| 10 | `cible-lire` Q | Table construite : quatre cellules, porte CD4 ou non, le VIH y entre ou non. « Le VIH entre… » | ✓ là où il trouve CD4 · ✗ dans tous les globules blancs (CIB) · ✗ dans les cellules tueuses surtout (CIB). `apres` : 2026 N, III. 4 : faux ; quelques macrophages aussi |
| 11 | `vih-adn` Q | Le VIH a un ARN, la cellule garde ses gènes en ADN. « Pour s'y installer, le virus fait d'abord… » | ✓ une copie en ADN de son ARN · ✗ une copie en ARN de cet ADN (+3) · ✗ une protéine à partir d'ADN (+3). `apres` : **transcriptase inverse** |
| 12 | `vih-carte` M | Relier cinq repères à leur rôle : gp120, enveloppe, capside, ARN, transcriptase inverse | cinq noms, pas plus |
| 13 | `vih-cycle` M | Le cycle à ranger : fixation → entrée → ARN en ADN → intégration → ARN et protéines du virus → assemblage et bourgeonnement. Intrus : « le virus se divise en deux » | une fois dans l'ADN, il est copié avec lui (LAT) |
| 14 | `silence-pari` P | La charge virale seule : elle s'est effondrée. Pendant des années, aucun signe. « Pendant ce temps, les LT4… » | ✗ remontent à leur nombre de départ (LAT) · ✓ diminuent peu à peu · ✗ restent au même nombre (LAT). `reveal` : la courbe des LT4, sans valeurs |
| 15 | `deux-morts` Q | 2017 N, IV. 2 (0,5 pt). « Des LT4 infectés disparaissent aussi à cause… » | ✓ des LTc du malade · ✗ des IgE du malade (CONF) · ✗ des mastocytes du malade (CONF). `apres` : les cinq mécanismes du corrigé |
| 16 | `sans-chef` M | La machine sans LT4 : dire ce que deviennent les LB, les LT8, puis le malade | les deux voies tombent ; **SIDA**, **maladies opportunistes** ; traitement en une phrase |
| 17 | `seropositif` M | 2017 N, IV. 1 (0,5 pt) : phrase à composer. Intrus : « du virus lui-même », « des maladies opportunistes » (SEROP) | corrigé ; séropositif n'est pas malade du SIDA |
| 18 | `bac19-geste` Q, modèle | 2019 N, exercice 4, document 1, question 1 (1,25 pt). « Premier geste : » | ✓ rattacher chaque courbe à son axe · ✗ chercher où les courbes se croisent (+4) · ✗ dire pourquoi les LT4 diminuent (+4) |
| 19 | `bac19-copie` M, modèle | Décrire : phrase à composer, valeurs prises sur la figure | corrigé : 0,5 + 0,5 |
| 20 | `bac19-deduire` M, modèle | La déduction à construire. Intrus : « moins de macrophages », « le virus produit une toxine » | corrigé, 0,25 pt |
| 21 | `tracer` M | 5.3.3 : construire l'allure des deux courbes, phase par phase (la figure se trace) | premières semaines : pic du virus, LT4 en baisse ; des années : virus bas, LT4 en baisse lente ; fin : virus en hausse, LT4 presque nuls |
| 22 | `rappel` V, pause | Deux malades décrits par ce qu'on trouve chez eux, sans nom de maladie. « Le maillon en cause : » | ✓ A : trop d'IgE ; B : trop peu de LT4 · ✗ l'inverse (CONF) · ✗ A : LTc ; B : LB (CONF). **22/40, 55 %** |
| 23 | `phipps-pari` P | 1796. Jenner inocule à James Phipps la vaccine, maladie bénigne des vaches. Six semaines après, du pus de variole. « L'enfant… » | ✗ tombe malade : deux virus différents (VACI) · ✓ reste sain : deux virus voisins · ✗ reste sain : la vaccine tue l'autre (VACI). `apres` : antigènes en commun ; un tel essai serait interdit |
| 24 | `bac18-lire` M | **2018 N, exercice 3, question 1 (1 pt)** : comparer deux courbes d'anticorps, phrase à composer | corrigé : ressemblance, délai, quantité, durée |
| 25 | `lotb-pari` P | 2018 N, document 2. Lot A : GRM puis GRM, 850. Lot B : GRM puis globules rouges de **lapin**. « Le maximum du lot B, contre le lapin : » | ✗ environ 850 (VACU) · ✓ environ 95 · ✗ exactement 0 (VACU). `apres` : question 2, mémoire et spécificité (1 pt) |
| 26 | `vaccin-contenu` Q | Un vaccin : un antigène rendu inoffensif. « Des années après, ce qui protège surtout : » | ✓ des lymphocytes mémoire · ✗ des restes du vaccin (VACS) · ✗ des mastocytes armés (CONF). `apres` : **immunité active**, rappels |
| 27 | `behring-pari` P | 1890. Le sérum d'un animal immunisé contre une toxine, à un animal neuf ; puis la toxine. « Cet animal… » | ✗ meurt : il n'a rien appris (PASS) · ✓ survit : ces anticorps suffisent · ✗ survit : il fait ses anticorps (PASS). `apres` : **sérothérapie** ; 2017 N, I. 2 |
| 28 | `six-mois-pari` P | Un autre animal, qui n’a reçu que le sérum ; six mois plus tard, la toxine (la toxine neutralisée de l’étape 27 aurait pu immuniser le premier). « Il est… » | ✗ encore protégé (PASS) · ✓ sans protection · ✗ mieux protégé (PASS). `apres` : **immunité passive** |
| 29 | `blessure` Q | Plaie sale, adulte jamais vacciné contre le tétanos. « Le médecin donne… » | ✓ les deux : l'un agit ce soir, l'autre dure · ✗ le sérum seul : il agit ce soir et il dure (PASS) · ✗ le vaccin seul : il agit ce soir et il dure (VACS) |
| 30 | `comparer` M | Relier : ce qu'on reçoit, début, durée, mémoire | tableau vaccin et sérum ; 2023 N, IV |
| 31 | `moelle-pari` P | Un malade dont la moelle osseuse ne fait plus de lymphocytes. Un seul don, pour la vie. « On lui donne… » | ✗ une grande dose d'anticorps (PASS) · ✓ des cellules de moelle osseuse · ✗ des lymphocytes d'adulte (+5). `apres` : **cellules souches** |
| 32 | `moelle-lieu` Q | « On prélève cette moelle… » | ✓ dans l'os du bassin · ✗ dans la colonne, près des nerfs (MEP) · ✗ dans le cerveau, sous le crâne (MEP) |
| 33 | `moelle-ordre` M | Second malade : leucémie, sa moelle fait des cellules malades. L'ordre : donneur au CMH compatible → détruire la moelle malade → injecter dans une veine → installation dans les os → nouvelles cellules du sang. Intrus : « injecter dans la moelle épinière » (MEP) | la fratrie d'abord : une chance sur quatre |
| 34 | `moelle-cmh` P, pour aller plus loin | CMH mal choisi, moelle du malade détruite. « Qui peut attaquer qui ? » | ✗ le malade attaque le greffon (GVH) · ✓ le greffon attaque le malade · ✗ personne n'attaque plus personne (GVH) |
| 35 | `seul19-charge` M | 2019 N, question 3 (0,75 pt) : comparer à 8 puis à 24 semaines, déduire | corrigé : « presque 5 fois » ; « multipliée par deux » ; « Le vaccin expérimenté inhibe la multiplication du VIH » |
| 36 | `seul19-vaccin` M | Question 4 (1 pt) : la chaîne. Intrus : « les LT4 percent le virus », « le vaccin tue le virus » (VACS) | corrigé 0,25 + 0,5 + 0,25 ; dire « freine », pas « guérit » |
| 37 | `synthese` M | 5.3.4 et 5.4 : la machine, relier chaque dérèglement et chaque aide au maillon touché | schéma de la leçon, marqué tel |
| 38 | `bac-redige` | **2018 R, exercice 4, question 1 (1 pt)**, document 1 redessiné, titre neutre | quatre lignes à 0,25 : deux de description, deux d'explication |
| 39 | `retour` Q | Le chien de l'étape 1 et la personne vaccinée. « Ce que le premier contact a laissé : » | ✓ des IgE chez l'un, une mémoire utile chez l'autre · ✗ un poison chez l'un, un vaccin chez l'autre (MEMB, VACS) · ✗ une faiblesse chez l'un, une force chez l'autre (DEF) |
| 40 | `fin`, scène `end` | Ce que tu as compris ; renvois piège par piège | |

Modèle commenté : 18 à 20 (2019 N, question 1). Complété par l'élève : 24, 25 (2018 N), 35, 36 (2019 N, questions 3 et 4). Écrit seul : 38, sur un autre sujet.
**Pour que rien ne donne la réponse de 38** : aucune étape ni aucun gabarit ne dit pourquoi la charge baisse entre les semaines 6 et 12 ; l'étape 14 pose le fait sans l'expliquer ; les valeurs de 2018 R ne sont nulle part ailleurs.

## 5. Conceptions → étapes (B5)

`dys.` = `mc.svt.svt_dysfonctionnements_immunitaires.` ; « + » : ajoutées ici, à valider par un enseignant.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ALL1 (bible I4) | l'allergie frappe au premier contact, sans préparation | **`avant`** |
| MEMB (+) | un second contact protège toujours | **`chien-pari`** (39) |
| DEF (`dys.critere-de-distinction-non-pertinent`) | l'allergie est un manque de défense | **`definir`** (4, 39) |
| IGM (+) | les mastocytes fabriquent les IgE | **`ige-ordre`** (8) |
| SER (+) | l'allergie n'est pas dans le sérum, ou passe tout entière avec lui | **`peau-pari`** (6) |
| CIB (`dys.cible-du-vih-mal-identifiee`) | le VIH détruit tous les globules blancs | **`cible-lire`** (16) |
| LAT (bible I4) | pendant la phase sans signe, le virus a disparu ou dort | **`silence-pari`** (13) |
| SEROP (bible I4) | séropositif = malade du SIDA | **`seropositif`** |
| CONF (`dys.dysfonctionnements-confondus`) | allergie et déficit, même chose | **`rappel`** (15, 26) |
| VACI (+) | un vaccin doit être le microbe lui-même, ou combat le microbe à notre place | **`phipps-pari`** |
| VACS (`dys.vaccination-serotherapie-confondues`) | vaccin et sérum interchangeables | **`blessure`** (26, 30) |
| VACU (`dys.vaccin-protection-universelle`) | un vaccin protège de tout | **`lotb-pari`** |
| PASS (`dys.immunite-passive-mal-comprise`) | des anticorps reçus restent, ou se multiplient | **`six-mois-pari`** (27, 31) |
| MEP (bible I5) | moelle osseuse = moelle épinière | **`moelle-lieu`** (33) |
| GVH (+) | seul le receveur peut attaquer | **`moelle-cmh`** |
| +1 à +6 | mauvaise cellule ; vitesse mal expliquée ; sens ARN, ADN ; expliquer au lieu de lire l'axe ; cellules adultes prises pour des souches ; rapport et différence | 2 ; 8 ; **`vih-adn`** ; **`bac19-geste`** ; 31 ; **`seul19-charge`** |

Non affrontée : allergie et auto-immunité confondues (bible I4).

## 6. Au bac (B6)

| Sujet | Rôle | Valeurs |
|---|---|---|
| 2019 N, exercice 4 | question 1 : exemple commenté, 18 à 20 ; questions 3 et 4 : 35, 36 ; question 2 : gabarit 5 | LT4 ≈ 940 (corrigé : 900), 500 (semaine 7), 560 (semaine 12), 210 (8 ans), moins de 50 après 10 ans ; charge : pic entre 10⁶ et 10⁷, palier entre 10³ et 10⁴, plus de 10⁷ à la fin ; barres 4,6 et 5,4 contre 25 et 52,6 (×10⁴) |
| 2018 N, exercice 3 (3 pts) | questions 1 et 2 : 24, 25 ; question 3 : leçon 2, déjà vue | [transcription](../../sujets/_incoming/svt-2018-n-immunologie.md) |
| 2018 R, exercice 4 (3 pts) | **question 1 : `bac-redige` (38)** ; questions 2 à 4 : leçon 2 | [transcription](../../sujets/_incoming/svt-2018-r-immunologie.md) |
| Partie I | 2017 N : I. 2 (27), III. d (7), IV. 1 (17), IV. 2 (15) ; 2026 N : II. 4 (7), III. 4 (10) ; 2024 N : I. a (9) ; [2023 N et 2025 R](../../sujets/_incoming/svt-2023-n-2025-r-partie1.md) : 30 et gabarit 8 | |

**Ce qui vient du cadre seul** : aucun sujet lu ne demande la structure ou le cycle du VIH, le tracé de 5.3.3, la greffe de moelle osseuse, ni un document sur l'allergie. Étapes 5, 6, 8, 11 à 13, 21, 28, 29, 31 à 34, 37.

## 7. Exercices générés (`exercices/immunite-aides.js`)

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `all-mecanisme` | R, 1 | un produit bloque un maillon tiré (IgE, grains, histamine) : ce qui manque en premier, ce qui se fait encore | 5.3.1 | ALL1, IGM |
| 2 | `all-transfert` | E, 2 | table de peau tirée : sérum du donneur, allergène, réaction ; prévoir une ligne, choisir la comparaison | 5.3.1 | SER, mauvais allergène |
| 3 | `vih-cycle` | R, 1 | une étape du cycle bloquée : ce qui s'arrête, ce qui se fait encore | 5.3.2 | +3, CIB |
| 4 | `vih-courbes` | E, 2 | deux courbes tirées : axe, valeur lue, phase, ce que la courbe dit de la suite | 5.3.2, 5.3.3 | LAT, axes échangés |
| 5 | `vih-vaccin` | E, 3 | deux lots, valeurs tirées : rapport, phrase de comparaison, déduction mesurée | 5.3.2, 5.4.2 | +6, « guérit » |
| 6 | `aid-courbe` | E, 2 | anticorps au cours du temps, deux courbes : laquelle est un sérum, un vaccin ; protégé au jour J ? | 5.4.1, 5.4.2 | PASS, VACS |
| 7 | `aid-choix` | R, 2 | un cas tiré : sérum, vaccin, les deux, moelle ; et pourquoi | 5.4.1, 5.4.2 | VACS, MEP, VACU |
| 8 | `aid-partie-un` | R, 1 | trois items officiels de Partie I | 5.3.1, 5.3.2, 5.4.1 | ceux des sujets |
| 9 | `dys-schema` | R, 2 | un maillon manquant dans une chaîne de dérèglement ; conséquence ; aide adaptée | 5.3.4 | CONF, DEF |

## 8. Faits, simplifications, incertitudes

| Point | Source, et ce que fait la leçon |
|---|---|
| Richet et Portier : 1901 à bord, essais refaits en 1902 au laboratoire, seconde dose trois semaines après, choc mortel | [V] <https://en.wikipedia.org/wiki/Charles_Richet> (« on re-exposure, three weeks later with the same dose, they always developed fatal shock »). La leçon écrit « en 1902 ». La mort du chien n'est pas dite avant le choix. Le mécanisme (IgE) est celui de l'allergie d'aujourd'hui : écrire « on l'explique aujourd'hui » |
| Allergie : allergène, IgE, mastocytes, histamine ; la peau est une voie de contact | [V] <https://en.wikipedia.org/wiki/Allergy>, <https://en.wikipedia.org/wiki/Peanut_allergy>. L'enfant de l'étape 4 est « construit » |
| Transfert par le sérum, 1921, allergie au poisson, réaction locale | [V] <https://en.wikipedia.org/wiki/Prausnitz%E2%80%93K%C3%BCstner_test>. Les témoins de la table (sérum non allergique, œuf) sont construits, et dits tels |
| VIH : gp120, CD4, transcriptase inverse, intégration, bourgeonnement ; dix ans ou plus sans traitement, parfois moins ; 200 LT4 par µL | [V] <https://hivinfo.nih.gov/understanding-hiv/fact-sheets/hiv-life-cycle>, <https://hivinfo.nih.gov/understanding-hiv/fact-sheets/stages-hiv-infection> |
| Séropositif = infecté | attendu du corrigé de 2017. Un nouveau-né peut porter les anticorps de sa mère : une phrase |
| Jenner : 14 mai et 1ᵉʳ juillet 1796 | [V] <https://en.wikipedia.org/wiki/Edward_Jenner>. La leçon n'écrit pas « le premier » |
| Behring et Kitasato, 1890, sérum contre la diphtérie et le tétanos | [V] <https://www.nobelprize.org/prizes/medicine/1901/behring/biographical/> |
| Sérum : protection immédiate, de quelques semaines à trois ou quatre mois, sans mémoire | [V] <https://en.wikipedia.org/wiki/Passive_immunity>. La demi-vie n'est pas citée ; le gabarit de calcul est abandonné |
| Tétanos : anticorps et vaccin en même temps | [S] CDC non joignable d'ici (403) ; protocole de l'OMS lu par extrait au moment du plan. La leçon n'est pas un conseil médical |
| Mémoire et protection par vaccin | des anticorps durent aussi longtemps après certains vaccins : « surtout » à l'étape 26 |
| Greffe de moelle : bassin, veine, plusieurs semaines, greffon contre hôte | [V] <https://en.wikipedia.org/wiki/Hematopoietic_stem_cell_transplantation>. La destruction préalable n'est pas toujours faite chez un bébé sans lymphocytes : l'étape 33 parle d'une leucémie |
| Charge à 24 semaines : 52,6/5,4 = 9,7 ; à 8 semaines : 25/4,6 = 5,4 | recalculé ; le corrigé dit « presque 5 fois » |
| 2018 N : ≈ 4000 et ≈ 6 sur le tracé, 8000 et 8 dans le corrigé ; 2018 R : VIH ≈ 10⁶ à la semaine 6 sur le tracé, 10⁷ dans le corrigé | la leçon dit les deux |

**Points ouverts** : conceptions « + ». Les trois transcriptions de `_incoming/` ont été relues sur le scan par un second lecteur neuf (26 décembre) ; 2017 N, 2019 N et 2024 N aussi.
**Histoire (trois places)** : Richet (1), Jenner (23), Behring (27). L'essai de l'étape 5 reste sans nom.
**Ton.** Le VIH et la maladie se disent sans peur ni morale. Aucune étape ne montre une personne malade.
