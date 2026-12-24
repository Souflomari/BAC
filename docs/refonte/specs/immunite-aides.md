# Spec v3 : quand la défense se trompe, quand on l'aide (`immunite-aides`, SVT, filière SVT)

> **Statut : plan à relire avant d'écrire.** Leçon 3 sur 3 du domaine 5 (découpage et raisons : [`immunite-soi`](immunite-soi.md), §0). Avant : [`immunite-reponse`](immunite-reponse.md), **prérequis strict**. Fiches : bible I4 et I5. Leçon minée, non portée :
> `content/svt/dysfonctionnements-immunitaires/`. Étiquettes et légende des tableaux : celles d'`immunite-soi`.
>
> **37 étapes**, le rappel en 20ᵉ (54 %), 9 gabarits. **Aucune scène d'un type nouveau** (§3).

## 1. Portée

### 1.1 Le cadre, mot pour mot

| Capacité | Libellé | Étapes | Gabarits |
|---|---|---|---|
| 5.3.1 | « Déterminer les éléments et montrer les mécanismes de l'allergie due à l'hypersensibilité immédiate à partir de l'exploitation de données de l'observation et de l'expérimentation; » | 2 à 8 | 1, 2 |
| 5.3.2 | « Exploiter des données (acquis et documents) pour expliquer l'effet du VIH sur le système immunitaire ; » | 9, 13 à 19 | 4, 5 |
| 5.3.3 | « Exprimer graphiquement l'effet du VIH sur le système immunitaire ; » | 12, 14, 35 | 3, 4 |
| 5.3.4 | « Réaliser un schéma de synthèse concernant les dysfonctionnements du système immunitaire. » | 35 | 9 |
| 5.4.1 | « Utiliser les données et les acquis pour expliquer les principes de la vaccination, de la sérothérapie et de la greffe de la moelle osseuse comme moyens d'aide au système immunitaire ; » | 21 à 31 | 6, 7, 8 |
| 5.4.2 | « Montrer / Mettre en évidence l'importance de la vaccination, la sérothérapie et la greffe de la moelle osseuse comme moyens d'aide au système immunitaire. » | 21, 24, 26, 28, 32 à 34 | 5, 6, 8 |

Connaissances : « Les éléments et les mécanismes de l'allergie due à l'hypersensibilité immédiate » ; « Structure du VIH et son cycle de multiplication; » « Action du VIH sur les lymphocytes T4 ; » « Evolution de l'infection par le VIH. » ; « La vaccination ; » « La sérothérapie ; » « La greffe de la moelle osseuse. »

### 1.2 Hors de cette leçon
- **Maladies auto-immunes** : absentes du cadre 2025. L'ancienne leçon leur donne un palier : rien n'en est repris. Une ligne à la fin le dit.
- Médicaments contre le VIH, immunité de groupe, types de vaccins (ARN, vecteur), réactions allergiques retardées : hors cadre. Une fiche « vivre avec le VIH » : **enrichissement**, une phrase vraie et sobre (un traitement existe, il ne guérit pas, il protège).
- Les modes de transmission du VIH : absents du libellé. Une fiche, sans étape.

### 1.3 Ce que l'élève sait déjà
Leçon 2 : LB, plasmocyte, anticorps, LT4 et interleukines, LTc et perforines, mémoire. Leçon 1 : inflammation, histamine, CMH, une chance sur quatre dans une fratrie. `expression-genetique` : ADN → ARN → protéine.

## 2. L'énigme et la chaîne des idées

**L'énigme (`chien-pari`).** Richet et Portier veulent protéger un chien contre un poison d'anémone de mer. Une première dose, bien supportée. Trois semaines plus tard, une seconde. La leçon 2 fait attendre un chien protégé. Il meurt (jamais écrit avant le choix). Pourquoi la mémoire tue-t-elle ici, alors qu'elle
sauve ailleurs ? Réponse à l'étape 5 ; reprise à l'étape 36.

**Le fil : « la même machine. Elle réagit à une cible inoffensive, elle perd son chef, ou on l'aide : à chaque fois, demande quel maillon a changé. »**

1. Un premier contact peut armer contre nous : IgE sur les mastocytes → 2. au second contact, tout part en quelques minutes : **allergie** → 3. le VIH vise la cellule qui porte CD4 → 4. il s'écrit dans son ADN et s'y fait copier → 5. pendant des années, rien ne se voit, les LT4 baissent → 6. sans LT4, plus d'aide pour
les LB ni les LT8 : **SIDA** → **bac commenté, pause, rappel** → 7. **vaccin** : une mémoire sans la maladie, lente et durable → 8. **sérum** : des anticorps tout faits, immédiats et passagers → 9. **greffe de moelle osseuse** : refaire la source → 10. le bac.

## 3. Les scènes

**Figure-clé : la chaîne de la défense.** Scène `schema` (copie de `dechets-scenes-b.js`, blocs et flèches), **jeu nouveau `machine`** : le schéma de synthèse de la leçon 2, six blocs, « moelle osseuse », « LT4 », « LB → plasmocytes », « LT8 → LTc », « anticorps », « mémoire ». Chaque partie de la leçon touche un seul maillon.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sav-memoire` | la machine de la leçon 2, complète |
| 2 | `ige-ordre` | « anticorps » devient « IgE, sur les mastocytes », une fois l'ordre trouvé |
| 3 | `sans-chef` | le bloc « LT4 » s'efface ; après la réponse, ses flèches aussi |
| 4 | `garder` | un antigène rendu inoffensif entre ; seul le bloc « mémoire » reste allumé, après la réponse |
| 5 | `behring-pari` | des anticorps entrent de l'extérieur ; `reveal` : aucun autre bloc ne s'allume |
| 6 | `six-mois-pari` | le bloc « anticorps » pâlit ; `reveal` : il s'éteint |
| 7 | `moelle-pari` | la machine sans son premier bloc ; `reveal` : la moelle rallume tout |
| 8 | `synthese` | l'élève pose lui-même les trois pannes et les trois aides |

**Paris dans la figure** : 5, 6 et 7.

| Autre scène | Copiée de | Sert à |
|---|---|---|
| `cellule`, jeux `mastocyte` et `vih` | `genie-genetique-scenes-a.js` (virus, ADN qui s'intègre, ribosomes, protéine : déjà là) | 5, 9, 11 à 13 |
| `schema`, six repères | `genie-genetique-scenes-c.js` | 10 : le VIH à légender |
| `courbe`, jeu `vih19`, deux axes, l'un en puissances de 10, abscisse coupée | `eaux-scenes-c.js` | 14, 17 à 19 |
| `decroit` | `climat-scenes-a.js` | 25 |
| `courbe`, `barres`, `table`, `bac`, `end` | `eaux-scenes-c.js`, `-a.js` | 2, 7, 21, 23, 27, 32 à 34, 37 |

**Repli.** Le virus de l'étape 10 : trois cercles emboîtés et six numéros, dans `schema`. Une particule en volume serait un type nouveau : écartée. Si `courbe` ne sait pas couper l'abscisse : deux cadres côte à côte, « semaines » et « années », et on le dit.

## 4. Les étapes

`BEATS` : 0 « Le chien de Richet » (1, 2) · 1 « Une réaction en quelques minutes » (3 à 8) · 2 « Le VIH » (9 à 16) · 3 « Lire deux courbes » (17 à 20) · 4 « Trois coups de main » (21 à 31) · 5 « Au bac : à toi » (32 à 35) · 6 « Bilan » (36, 37).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| 1 | `sav-memoire` V | La machine de la leçon 2. « Après un premier contact, ce qui reste longtemps : » | ✓ des lymphocytes propres à l'antigène · ✗ des macrophages propres à l'antigène (+1) · ✗ des morceaux de l'antigène, gardés (+1) |
| 2 | `chien-pari` P, histoire | L'énigme du §2, arrêtée avant la fin. « À la seconde dose, le chien… » | ✗ « est protégé : sa mémoire est prête » (MEMB) · « est bien plus malade que la première fois » · ✗ « réagit comme la première fois » (MEMB). `apres` : tous les chiens, à coup sûr ; ils meurent en état de choc ; c'est l'inverse de ce que Richet voulait |
| 3 | `avant` Q | Un enfant mange des cacahuètes : tout va bien. Un mois après, il en mange deux et ses lèvres gonflent. « Entre les deux… » | ✓ le premier contact l'avait préparé à réagir · ✗ sa défense s'était affaiblie avec le temps (DEF) · ✗ le premier contact n'avait servi à rien (ALL1). `apres` : **allergène**, une substance souvent inoffensive ; **sensibilisation** |
| 4 | `ige-ordre` M | La sensibilisation à ranger : allergène présenté → LB aidés par des LT4 → plasmocytes → sécrétion d'**IgE** → IgE fixées sur les **mastocytes**. Intrus : « les mastocytes sécrètent des IgE » ; « l'histamine est libérée » | 2026 N, II. 4 : « Les plasmocytes secrètent les immunoglobulines de type E (IgE). » (0,5 pt) ; 2017 N, III. d : vrai (0,25 pt) (IGM) |
| 5 | `minutes` Q | Second contact : les signes arrivent en quelques minutes. Une réponse secondaire demande des jours. « Si vite, parce que… » | ✓ les mastocytes portent déjà leurs IgE · ✗ les plasmocytes sécrètent plus vite leurs IgE (IGM) · ✗ les LTc percent aussitôt les cellules (+2). `apres` : l'allergène relie deux IgE, le mastocyte vide ses grains ; **histamine** ; verdict du pari 2 |
| 6 | `effets` M | Trois effets, trois signes à relier : vaisseaux élargis et perméables → rougeur, gonflement ; muscles des bronches contractés → gêne pour respirer ; glandes stimulées → nez qui coule | comme l'inflammation de la leçon 1, sans microbe ; **choc** quand tous les vaisseaux s'ouvrent : urgence |
| 7 | `peau-pari` P | Donnée d'expérience. On injecte sous la peau d'une personne non allergique un peu de sérum d'une personne allergique au poisson. Le lendemain, on injecte au même endroit un extrait de poisson. « La peau… » | ✗ « ne change pas : cette personne n'est pas allergique » (SER) · « gonfle à cet endroit : le sérum porte la cause » · ✗ « gonfle sur tout le corps : l'allergie est passée » (SER). `apres` : déterminer un élément = le transférer seul ; ce test n'est plus fait, il est dangereux |
| 8 | `definir` F | 2024 N, Partie I : « La réponse allergique. » (0,5 pt) | corrigé : « réaction immunitaire spécifique dirigée contre certaines substances souvent inoffensives pour le corps (les allergènes) » ; grille : spécifique, inoffensive, allergène (DEF : ce n'est pas un manque) |
| 9 | `cible-pari` P | À la surface du VIH, une protéine, gp120, s'emboîte dans un récepteur nommé CD4. « Le virus entre surtout dans… » | ✗ « tous les globules blancs qu'il rencontre » (CIB) · « les LT4, qui portent ce récepteur » · ✗ « les LTc, qui viennent le détruire » (CIB). `apres` : 2026 N, III. 4 (« et le récepteur CD₈ ») : faux ; aussi quelques macrophages, moins de CD4 |
| 10 | `vih-legendes` M | Six repères : gp120, gp41, enveloppe, capside, ARN (deux copies), transcriptase inverse | la leçon garde ces six noms, pas plus |
| 11 | `vih-adn` Q | Le VIH a un ARN. La cellule, elle, garde ses gènes sous forme d'ADN. « Pour s'installer dans ces gènes, le virus fait d'abord… » | ✓ une copie en ADN de son ARN · ✗ une copie en ARN de l'ADN cellulaire (+3) · ✗ une protéine à partir de son ADN (+3). `apres` : **transcriptase inverse** |
| 12 | `vih-cycle` M | Le cycle à ranger : fixation ; entrée ; ARN → ADN ; intégration dans l'ADN de la cellule ; transcription et traduction ; assemblage ; bourgeonnement | une fois dans l'ADN, il est copié avec lui à chaque division (LAT) |
| 13 | `deux-morts` F | 2017 N, IV. 2 : « Citez deux mécanismes différents de destruction des lymphocytes T4 suite à une infection par le VIH. » (0.5 pt) | les cinq du corrigé ; l'élève coche les siens ; dont un surprenant : **ses propres LTc** les tuent |
| 14 | `silence-pari` P | Quelques semaines après l'infection, le virus est devenu mille fois plus rare dans le sang. Sans traitement, la personne se sent bien pendant des années. « Pendant ce temps, ses LT4… » | ✗ « remontent à leur nombre de départ » (LAT) · « diminuent peu à peu, sans signe » · ✗ « ne bougent plus : le virus dort » (LAT). `apres` : la figure de 2019 N ; phase « de latence » : le virus se copie toujours |
| 15 | `seropositif` Q | Un test trouve dans un sérum des anticorps contre le VIH. « Cette personne… » | ✓ a été infectée par le virus · ✗ est au stade du SIDA (SEROP) · ✗ est protégée du virus (SEROP). `apres` : corrigé 2017 N, IV. 1 (0,5 pt) ; **séropositif** |
| 16 | `sans-chef` Q | Un malade a très peu de LT4. Ses LB et ses LT8 ne sont pas infectés. « Pourtant, ils répondent mal, car… » | ✓ les interleukines manquent · ✗ le VIH les détruit aussi (CIB) · ✗ les macrophages manquent (CIB). `apres` : les deux voies tombent ; **maladies opportunistes** ; sous 200 LT4 par µL, stade SIDA |
| 17 | `bac19-geste` modèle, Q | 2019 N, exercice 4, document 1, question 1 (1,25 pt). « Premier geste : » | ✓ rattacher chaque courbe à son axe · ✗ chercher où les deux courbes se croisent (+4) · ✗ dire pourquoi les LT4 diminuent (+4). `apres` : deux axes, deux unités ; l'un va de dix en dix ; l'abscisse passe des semaines aux années |
| 18 | `bac19-copie` M, modèle | Les deux descriptions, ligne à ligne ; pour chaque phase, l'élève choisit la bonne valeur dans la figure (560 ou 940 ; 10³ ou 10⁶) | corrigé : 0,5 + 0,5 ; la remontée des LT4 vers la 12ᵉ semaine est sur la figure, pas dans le corrigé |
| 19 | `bac19-deduire` M, modèle | La déduction à construire. Intrus : « ↓ macrophages » ; « le virus produit des toxines » | corrigé : « infection par VIH → ↓ LT4 → ↓ défenses immunitaires de l'organisme → organisme exposé aux maladies opportunistes. » (0,25 pt) |
| 20 | `rappel` V, pause | Sans revenir en arrière. « Le maillon en cause : » | ✓ allergie : les IgE ; SIDA : les LT4 · ✗ allergie : les LT4 ; SIDA : les IgE (CONF) · ✗ allergie : les LTc ; SIDA : les LB (CONF). **20/37, 54 %** |
| 21 | `phipps-pari` P, histoire | 1796. Jenner inocule à un enfant, James Phipps, la vaccine, une maladie bénigne des vaches. Six semaines après, il le met en contact avec la variole, maladie mortelle. « L'enfant… » | ✗ « tombe malade : ce sont deux virus différents » (VACI) · « reste sain : les deux virus se ressemblent » · ✗ « reste sain : la vaccine tue la variole » (VACI). `apres` : ce n'est pas la vaccine qui agit, ce sont ses lymphocytes ; : deux virus proches, des antigènes en commun ; un tel essai serait interdit aujourd'hui |
| 22 | `garder` Q | Un vaccin contient un antigène du microbe, rendu inoffensif. « Des années après, ce qui protège surtout : » | ✓ des lymphocytes mémoire · ✗ le produit du vaccin (VACS) · ✗ l'inflammation du bras (+1). `apres` : **immunité active** : le corps a travaillé |
| 23 | `autre` Q | Un enfant vacciné contre le tétanos rencontre, pour la première fois, la bactérie de la diphtérie. « Il réagit… » | ✓ comme à un premier contact · ✗ comme à un second contact (VACU) · ✗ sans aucun lymphocyte adapté (VACU). `apres` : la spécificité ; plusieurs antigènes dans un même vaccin, et des **rappels** (la courbe à deux injections) |
| 24 | `behring-pari` P, histoire | 1890. Behring et Kitasato prennent le sérum d'un animal résistant à une toxine. Ils l'injectent à un animal jamais immunisé, puis lui donnent la toxine. « Cet animal… » | ✗ « meurt : il n'a pas appris à se défendre » (PASS) · « survit : les anticorps reçus suffisent » · ✗ « survit : le sérum lui fait produire des anticorps » (PASS). `apres` : trop vite pour les siens ; : **sérothérapie**, protection immédiate (2017 N, I. 2) |
| 25 | `six-mois-pari` P | Le même animal, six mois plus tard, la même toxine. Aucune autre injection entre-temps. « Il est… » | ✗ « encore protégé : il garde ces anticorps » (PASS) · « sans protection : ils ont disparu » · ✗ « mieux protégé : il les a multipliés » (PASS). `apres` : modèle, moitié en moins toutes les trois semaines environ ; ses LB n'ont pas été mis au travail : **immunité passive** |
| 26 | `blessure` Q | Une plaie sale, un adulte jamais vacciné contre le tétanos. Le médecin lui donne le sérum et, le même jour, le vaccin, à un autre endroit. « Le vaccin en plus, parce que… » | ✓ les anticorps du sérum vont disparaître · ✗ les anticorps du sérum ont besoin d'aide (VACS) · ✗ le vaccin agit plus vite que le sérum (VACS). `apres` : l'un pour ce soir, l'autre pour les années qui viennent |
| 27 | `cartes` M | Dix cartes à ranger, sérum ou vaccin : reçoit des anticorps ; reçoit un antigène ; en quelques heures ; en quelques semaines ; dure des semaines ; dure des années ; mémoire ; pas de mémoire ; pour prévenir ; en urgence | le tableau se remplit : c'est la réponse type (VACS) |
| 28 | `moelle-pari` P | Un bébé naît sans lymphocytes qui marchent. On veut un seul traitement, qui dure toute la vie. « On lui donne… » | ✗ « une grande dose d'anticorps d'adulte » (PASS) · « des cellules de moelle osseuse » · ✗ « des lymphocytes d'un adulte en bonne santé » (+5). `apres` : anticorps et lymphocytes s'usent ; la moelle contient des **cellules souches** qui en refont toujours |
| 29 | `moelle-lieu` Q | « On prélève cette moelle… » | ✓ dans un os large, souvent le bassin · ✗ dans la colonne, autour de la moelle épinière (MEP) · ✗ dans le cerveau, au contact des nerfs (MEP). `apres` : on la passe ensuite par une veine ; **moelle osseuse**, **moelle épinière**, deux organes |
| 30 | `moelle-ordre` M | L'ordre : chercher un donneur au CMH compatible ; détruire la moelle malade ; injecter les cellules dans une veine ; elles s'installent dans les os ; de nouvelles cellules du sang apparaissent en quelques semaines | la fratrie d'abord : une chance sur quatre par frère ou sœur (leçon 1) |
| 31 | `moelle-cmh` P | La moelle du malade a été détruite : il ne peut presque plus rien rejeter. Le CMH du donneur est mal choisi. « Le danger principal : » | ✗ « aucun : plus personne pour rejeter » (GVH) · « le greffon attaque le malade » · ✗ « le malade attaque le greffon » (GVH). `apres` : la défense vient maintenant du donneur, et pour elle, c'est le malade l'étranger |
| 32 | `seul19-memoire` F | 2019 N, question 2 (0,75 pt) : LT8 des macaques vaccinés et non vaccinés, trois premières semaines | corrigé : plus rapide, plus intense, **mémoire immunitaire** ; grille : les deux lots dans la même phrase, deux valeurs |
| 33 | `seul19-charge` Q, puis F | Question 3, document 3. À 8 semaines : environ 4,6·10⁴ chez les vaccinés, 25·10⁴ chez les autres. « On écrit… » | quatre options croisées : ✓ environ 5 fois plus chez les non vaccinés · ✗ environ 20 fois plus chez les non vaccinés (+6, différence prise pour rapport) · ✗ environ 5 fois plus chez les vaccinés (+6) · ✗ environ 20 fois plus chez les vaccinés (+6). `apres` : à 24 semaines, environ 10 fois ; la déduction, 0,25 pt |
| 34 | `seul19-vaccin` M | Question 4 (1 pt) : la chaîne à construire, avec les perforines, les granzymes, les signaux de mort. Intrus : « les LT4 tuent le virus » ; « des anticorps percent les cellules » | corrigé : 0,25 + 0,5 + 0,25 ; dire « freine », pas « guérit » : la charge n'est pas nulle |
| 35 | `synthese` M | 5.3.4 : la machine, à compléter : trois pannes ou aides par côté. IgE et mastocytes ; VIH et LT4 ; bébé sans lymphocytes ; vaccin → mémoire ; sérum → anticorps ; moelle → source | pas de sujet transcrit : schéma de la leçon, marqué tel |
| 36 | `retour` Q | Deux seconds contacts. L'enfant vacciné est sauvé, le chien de Richet meurt. « Ce qu'ils ont en commun : » | ✓ le premier contact a laissé une trace précise · ✗ le premier contact a laissé un poison actif (MEMB) · ✗ le premier contact a affaibli les lymphocytes (DEF). `apres` : même mémoire, autre arme ; la phrase forte du fil |
| 37 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège | une ligne : « Les maladies auto-immunes ne sont pas dans le cadre de l'examen. » |

Modèle commenté : 17 à 19 (2019 N, question 1). Complété par l'élève : 32 à 34 (le reste du même exercice).
**Faille connue du B6** : l'exemple et la suite viennent du même sujet. C'est le seul exercice de Partie II transcrit sur 5.3 et 5.4 ; en changer dès qu'un autre l'est (§8).

## 5. Conceptions → étapes (B5)

`dys.` = `mc.svt.svt_dysfonctionnements_immunitaires.` ; « + » : ajoutées ici, à valider par un enseignant.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ALL1 (bible I4) | l'allergie frappe au premier contact, sans préparation | **`avant`** |
| MEMB (+) | un second contact protège toujours | **`chien-pari`** (36) |
| DEF (`dys.critere-de-distinction-non-pertinent`) | l'allergie est un manque de défense | **`definir`** (3, 36) |
| IGM (+) | les mastocytes fabriquent les IgE | **`ige-ordre`** (5) |
| SER (+) | l'allergie n'est pas dans le sérum, ou passe tout entière avec lui | **`peau-pari`** |
| CIB (`dys.cible-du-vih-mal-identifiee`) | le VIH détruit tous les globules blancs, bloque la phagocytose | **`cible-pari`** (16) |
| LAT (bible I4) | pendant la phase sans signe, le virus a disparu ou dort | **`silence-pari`** (12) |
| SEROP (bible I4) | séropositif = malade du SIDA | **`seropositif`** |
| CONF (`dys.dysfonctionnements-confondus`) | allergie et déficit, même chose | **`rappel`** |
| VACI (+) | un vaccin doit être le microbe lui-même, ou combat le microbe à notre place | **`phipps-pari`** |
| VACS (`dys.vaccination-serotherapie-confondues`) | vaccin et sérum interchangeables | **`blessure`** (22, 27) |
| VACU (`dys.vaccin-protection-universelle`) | un vaccin protège de tout, pour toujours | **`autre`** |
| PASS (`dys.immunite-passive-mal-comprise`) | des anticorps reçus restent, ou se multiplient | **`six-mois-pari`** (24, 28) |
| MEP (bible I5) | moelle osseuse = moelle épinière | **`moelle-lieu`** |
| GVH (+) | seul le receveur peut attaquer | **`moelle-cmh`** |
| +1 à +6 | ce qui reste après un contact ; vitesse mal expliquée ; sens ARN, ADN ; expliquer au lieu de lire l'axe ; cellules adultes prises pour des souches ; rapport et différence | 1, 22 ; 5 ; 11 ; **`bac19-geste`** ; 28 ; **`seul19-charge`** |

Non affrontée : allergie et auto-immunité confondues (bible I4) ; l'auto-immunité est hors cadre.

## 6. Au bac (B6)

| Sujet | Rôle | Valeurs |
|---|---|---|
| 2019 N, exercice 4, question 1 (1,25 pt) | exemple commenté : 17 à 19 | LT4 ≈ 940, 500 (semaine 7), 560 (semaine 12), 210 (8 ans), moins de 50 après 10 ans ; charge : pic entre 10⁶ et 10⁷, palier entre 10³ et 10⁴, plus de 10⁷ à la fin |
| 2019 N, questions 2 à 4 (2,5 pts) | complété : 32 à 34 | LT8 à la semaine 2 : 6,65 contre 0,1 ; charge : 4,6 et 5,4 contre 25 et 52,6 (×10⁴) |
| 2017 N, Partie I : I. 2, III. d, IV. 1, IV. 2 | 24, 4, 15, 13 | 0,5 ; 0,25 ; 0,5 ; 0,5 pt |
| 2026 N, Partie I : II. 4, III. 4 | 4, 9 | 0,5 ; 0,25 pt |
| 2024 N, Partie I : « La réponse allergique. » | 8 | 0,5 pt (transcrit dans `docs/sujets/svt/energie.md`) |

**2019 N, question 1** : « En vous basant sur le document 1, **décrivez** l'évolution du nombre des lymphocytes T4 et de la charge virale, puis **déduisez** l'effet de l'infection par le VIH sur la réponse immunitaire. (1.25pts) »

**Ce qui vient du cadre seul** : aucun sujet transcrit ne demande la structure ou le cycle du VIH, la greffe de moelle osseuse, une courbe de rappel de vaccin, ni un document sur l'allergie. Étapes 6, 7, 10 à 12, 21 à 23, 25 à 31, 35.

## 7. Exercices générés (`exercices/immunite-aides.js`)

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `all-mecanisme` | R, 1 | étapes mélangées des deux contacts, un intrus ; ou un maillon tiré est bloqué (IgE, mastocyte, histamine) : ce qui disparaît | 5.3.1 | ALL1, IGM |
| 2 | `all-transfert` | E, 2 | sérum, lymphocytes ou eau, d'un donneur allergique à X ou non ; allergène X ou Y : réaction ou non, et la raison | 5.3.1 | SER, mauvais allergène |
| 3 | `vih-cycle` | R, 1 | repère à nommer ; étape manquante ; étape bloquée par un produit : ce qui s'arrête ensuite | 5.3.3 | +3, CIB |
| 4 | `vih-courbes` | E, 2 | deux courbes tirées autour des valeurs de 2019 N : axe, phases, valeur lue (15 %), année où les LT4 passent sous 200 | 5.3.2, 5.3.3 | LAT, +4, axes échangés |
| 5 | `vih-vaccin` | E, 3 | deux lots, barres tirées : rapport (2 %), phrase de comparaison, déduction mesurée | 5.3.2, 5.4.2 | +6, « guérit » |
| 6 | `aid-courbe` | E, 2 | taux d'anticorps au cours du temps, deux courbes : laquelle est un sérum, un vaccin, un rappel ; protégé au jour J ? | 5.4.1, 5.4.2 | PASS, VACS |
| 7 | `aid-serum-calcul` | P, 2 | moitié en moins toutes les 3 semaines, dose de départ et seuil de protection tirés : dernière semaine protégée (facteurs de 2) | 5.4.1 | baisse régulière au lieu de moitié ; multiplication |
| 8 | `aid-choix` | R, 2 | un cas tiré (morsure, voyage dans six mois, nouveau-né sans lymphocytes, plaie sale) : sérum, vaccin, les deux, moelle ; et pourquoi | 5.4.1, 5.4.2 | VACS, MEP, VACU |
| 9 | `dys-schema` | R, 2 | la machine avec un maillon tiré en panne : conséquences en chaîne ; items officiels du §6 | 5.3.4 | CONF, DEF, flèche retournée |

Le gabarit 7 est un **modèle** : le dire dans l'énoncé.

## 8. Faits, simplifications, incertitudes

| Point | Source, et ce que fait la leçon |
|---|---|
| Richet et Portier : chien, 1901 à bord, essais refaits en 1902, seconde dose trois semaines après, choc mortel | [V] <https://en.wikipedia.org/wiki/Charles_Richet>. L'énigme fusionne les deux années : écrire « en 1902 ». La mort du chien n'est pas dite avant le choix |
| IgE, mastocytes et basophiles, second contact, histamine | [V] <https://en.wikipedia.org/wiki/Allergy>. « Un enfant, un mois après » : « Construit ». Le premier contact passe parfois inaperçu (peau, air) : une phrase le dit, sinon ALL1 revient |
| Transfert par le sérum, 1921 | [V] <https://en.wikipedia.org/wiki/Prausnitz%E2%80%93K%C3%BCstner_test> : réaction locale, délai de 24 à 48 h. « Au poisson » : allergie de Küstner, récit usuel [À VÉRIFIER] |
| VIH : gp120, CD4, deux ARN, transcriptase inverse, intégration, bourgeonnement | [S] <https://hivinfo.nih.gov/understanding-hiv/fact-sheets/hiv-life-cycle>. Le corécepteur (CCR5) et la protéase : fiche, pas dans le fil |
| « Mille fois plus rare » (14) | lu sur 2019 N : de 10⁶-10⁷ à 10³-10⁴ |
| Seuil de 200 LT4 par µL ; dix ans ou plus sans traitement, parfois moins | [V] <https://hivinfo.nih.gov/understanding-hiv/fact-sheets/stages-hiv-infection>. L'ancienne leçon donnait 200 sans source |
| Séropositif = infecté (15) | attendu du corrigé. Exceptions : nouveau-né de mère séropositive, essai de vaccin. En fiche |
| Jenner : 14 mai et 1ᵉʳ juillet 1796 | [V] <https://en.wikipedia.org/wiki/Edward_Jenner>. D'autres l'ont essayé avant lui : la leçon n'écrit pas « le premier » |
| Behring et Kitasato, 1890 | [V] <https://en.wikipedia.org/wiki/Emil_von_Behring> |
| Moitié en moins en trois semaines | [S] ordre de grandeur pour des IgG humaines chez l'humain (<https://www.merckmanuals.com/professional/infectious-diseases/immunization/passive-immunization>). Un sérum d'une autre espèce part plus vite : « environ », et « au plus » |
| Tétanos : immunoglobulines et vaccin le même jour, deux endroits | [S] protocole de l'OMS (<https://www.who.int/docs/default-source/documents/publications/prevention-and-management-of-wound-infection.pdf>, lu par extrait) ; [V] CDC pour l'indication. La leçon n'est pas un conseil médical : écrire « le médecin donne » |
| Mémoire et protection par vaccin | des anticorps durent aussi longtemps après certains vaccins : « surtout » à l'étape 22 |
| Greffe de moelle : bassin, veine, plusieurs semaines, greffon contre hôte même entre CMH identiques | [V] <https://en.wikipedia.org/wiki/Hematopoietic_stem_cell_transplantation>. Chez un bébé sans lymphocytes, la destruction préalable n'est pas toujours faite [À VÉRIFIER] : l'étape 30 parle d'une moelle « malade » |
| Charge à 24 semaines : 52,6/5,4 = 9,7 ; à 8 semaines : 25/4,6 = 5,4 | recalculé ; le corrigé dit « presque 5 fois » |
| 2019 N, corrigé, question 2 : pics « 7 » et « 2 » ; la figure donne 6,65 et, à trois semaines, 1,6 | garder la lecture, montrer la phrase du corrigé à part |

**Points ouverts** : conceptions « + » ; sujets non transcrits à chercher en priorité, parce qu'ils pourraient porter sur 5.3 ou 5.4 et donner un vrai second exercice : 2023 N et 2025 R (Partie I d'immunologie d'après `01-programme-bac-maroc.md`), 2016 R, 2018 N et R, 2019 R, 2021 R.
**Histoire (trois places)** : Richet (2), Jenner (21), Behring (24). L'expérience de l'étape 7 reste sans nom ni date.
**Ton.** Le VIH et la maladie d'un enfant se disent sans peur ni morale. Aucune étape ne montre une personne malade.
