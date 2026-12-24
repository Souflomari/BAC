# Spec v3 : contrôler l'évolution d'un système (`pc/controle-catalyse`)

> Plan d'auteur pour `/pilote/controle-evolution` (fichiers `controle-evolution-*.js`), pour **PC, SM et SVT**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible C11 (`docs/bible/03-chimie.md` l. 874-946). Leçon minée, non portée :
> `content/pc/controle-catalyse/`. Avant : [`esterification`](esterification.md), **prérequis strict**. Après : rien, c'est le dernier chapitre de chimie.
>
> **38 étapes**, 8 gabarits. **Aucune scène d'un type nouveau** (§3).

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 16-17, SM p. 18 | SVT p. 12-13 | Libellé (PC) | Étapes |
|---|---|---|---|
| `2.4.2.1` | `2.4.9.1` | « Justifier le choix du matériel expérimental à utiliser : chauffage à reflux, distillation fractionnée, cristallisation, et filtration sous vide. » | 22 à 26, 29 |
| `2.4.2.2` | `2.4.9.2` | « Reconnaitre les règles de sécurité. » (SM : « Reconnaitre les consignes de sécurité. ») | 28 |
| `2.4.2.3` | `2.4.9.3` | « Proposer un protocole expérimental, et justifier ses étapes. » | 27 |
| `2.4.2.4` | `2.4.9.4` | « Écrire l'équation de la réaction d'un anhydride d'acide avec un alcool et celle de l'hydrolyse basique d'un ester. » | 4, 5, 7, 10, 12, 31, 35 |
| `2.4.2.5` | `2.4.9.5` | « Connaitre les caractéristiques de la réaction d'un anhydride d'acide avec un alcool (rapide et totale). » | 3, 6, 7, 30, 34 |
| `2.4.2.6` | `2.4.9.6` | « Calculer le rendement d'une transformation chimique. » | 8, 13, 33 |
| `2.4.2.7` | `2.4.9.7` | « Reconnaitre la partie hydrophile et la partie hydrophobe d'un ion carboxylate à chaîne longue. » | 14, 15 |
| `2.4.2.8` | `2.4.9.8` | « Connaitre les rôles accélérateur et sélectif du catalyseur. » | 17 à 21, 36 |

- Mêmes rangs dans les trois filières ; seul le préfixe change en SVT (`2.4.9`). Chaque gabarit porte un objet `capacites`.
- Annexe PC p. 25 : « Synthèse d'un ester à partir d'un anhydride d'acide et d'un alcool. » ; « Hydrolyse basique des esters : applications à la saponification des corps gras (Préparation du savon,
  reconnaissance de ses propriétés, relations structure-propriétés). » TP 9 (PC p. 28, SM p. 29), « Préparation et propriétés des savons. » : « Préparer un savon par réaction entre la soude et l'huile. »,
  « Mettre en évidence quelques propriétés du savon. »

### 1.2 Hors de cette leçon
- **Catalyse homogène, hétérogène, enzymatique** : le cadre 2025 ne les nomme pas. L'ancienne leçon y consacre un palier et ses items une conception (`catalyse-classee-hors-phase`) : rien n'en est repris.
  Une fiche facultative, **enrichissement**. En SVT, une phrase relie les enzymes aux catalyseurs sélectifs.
- **Les montages, à l'inverse, sont dans le cadre et absents de l'ancienne leçon** : partie 5, écrite à neuf.
- Détergents, dureté de l'eau, mécanisme de la saponification : aucun libellé.

### 1.3 Ce que l'élève sait déjà
- `esterification` : groupes, noms, équation, 2/3 pour K = 4, « deux gestes pour arriver plus tôt, deux pour aller plus loin », rendement sur le limitant, rôle accélérateur.
- `cinetique` : t½ et sa lecture ; suivi de deux saponifications (PC 2010 N, PC 2021 N), données comme totales sans dire pourquoi : l'étape 11 le dit enfin.
- `acides-bases` : un acide carboxylique réagit avec HO⁻.
- Première Bac [SEC] : solubilité, espèces polaires et apolaires [À VÉRIFIER : niveau]. Rappelées en une phrase à l'étape 14.

## 2. L'énigme et la chaîne des idées

**L'énigme (`reactif-pari`).** Au chapitre d'avant, 1,00 mol d'acide et 1,00 mol d'éthanol donnaient 0,67 mol d'ester, jamais plus. On garde l'éthanol et on remplace l'acide par un autre réactif, un
anhydride. Le même ester se forme, mais sans eau. **Où s'arrête-t-on ?** La réponse vient à l'étape 6 ; la même idée, retournée, explique le savon (étape 11).

**Le fil : « ce qui limitait, c'est la réaction inverse. Ôte-la, et la réaction va au bout. »**

1. L'eau recoupait l'ester → 2. avec un anhydride, il ne se forme pas d'eau : totale, et rapide → 3. dans l'autre sens, HO⁻ transforme l'acide en ion carboxylate, qui ne réagit pas avec l'alcool : totale
aussi → 4. un corps gras est un triple ester : trois HO⁻, trois ions carboxylate → 5. tête qui aime l'eau, chaîne qui la fuit : le savon → **pause, rappel** → 6. un catalyseur accélère, se retrouve
intact, choisit quelle réaction accélérer, mais ne déplace pas la fin → 7. au laboratoire : chauffer sans perdre, séparer, purifier, se protéger → 8. le bac → 9. choisir le bon réactif.

**Valeurs de la leçon** : 1,00 mol ; 0,10 et 0,15 mol. Celles des sujets (0,3 mol ; 13,8 g et 19,0 mL ; 200 mmol) n'apparaissent pas avant l'étape 29.

## 3. La figure-clé : le palier qui disparaît

Scène `courbe` (copie de `cinetique-scenes-b.js`, comme dans `esterification`), **jeu nouveau `controle`** : quantité d'ester en fonction du temps, courbe fantôme de la leçon précédente. Les courbes sont un
**modèle, et la figure le dit**.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sav-limite` | la courbe connue, palier à 0,67 mol |
| 2 | `reactif-pari` | elle devient fantôme, l'acide est remplacé ; `reveal` : la nouvelle courbe monte à 1,00 mol, plus vite |
| 3 | `anhydride-totale` | les deux flèches de sens ; `reveal` : la flèche inverse s'efface |
| 4 | `base-pari` | départ de 1,00 mol d'ester ; fantôme avec l'eau, palier à 0,67 ; `reveal` : avec HO⁻, la courbe descend à 0 |
| 5 | `sapo-totale` | les deux flèches de sens ; `reveal` : la flèche inverse s'efface |
| 6 | `rappel` | 0,20 mol d'ester et 0,15 mol de HO⁻ ; `reveal` : le palier |
| 7 | `cat-double` | retour à l'acide, deux doses de catalyseur ; `reveal` : même palier |
| 8 | `trois-gestes` | les trois courbes ensemble : acide, acide catalysé, anhydride |
| 9 | `bac17-geste` | la figure du sujet 2017 N, deux paliers |
| 10 | `bac17-tau` | les repères n/2 et t½ sur chaque courbe |

**Paris portés par la figure** : 2 et 4. Les autres paris de la leçon : `micelle-pari`, `briquet-pari`, `selectif-pari`, `reflux-pari`.

**Autres scènes, toutes existantes** : `bac` (cartes d'équation, copies), `avancement`, `quiz`, `end`, et `schema` (blocs et liaisons, copie de `dechets-scenes-b.js`), avec deux jeux nouveaux :
- `savon` : un rond (la tête) et une ligne brisée (la chaîne) ; puis une goutte d'huile, un grand rond, et huit ions autour ;
- `reflux` : **le repli, qui est le plan** : trois blocs empilés, « chauffe-ballon », « ballon : réactifs, pierre ponce », « réfrigérant : eau froide », avec une flèche « vapeur » qui monte et une flèche
  « liquide » qui redescend. Distillation, cristallisation et filtration : la même grammaire de blocs, ou une carte de texte.

**Un vrai dessin de verrerie** (réfrigérant à boules, colonne de Vigreux, fiole et entonnoir de Büchner) et une scène `formule` (molécule dessinée) seraient des types nouveaux : **écartés, on prend le repli** (24 décembre ; à rouvrir par le propriétaire s'il le souhaite). La leçon n'en dépend pas. D'après la bible, un sujet 2026 fait choisir un montage : s'il est dessiné [À VÉRIFIER, sujet non transcrit], la verrerie serait le premier ajout utile.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation. ✓ juste ; ✗ leurre (→ conception du §5). Dans un pari, l'option juste n'est pas marquée avant le choix (`vrai: true`).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-limite` V | Acide + alcool ⇄ ester + eau, palier à 0,67 mol. « Le palier vient de ce que… » | ✓ l'eau et l'ester réagissent à leur tour · ✗ l'un des réactifs est épuisé (LIM) · ✗ une partie de l'ester s'est évaporée (LIM) |
| 2 | `sav-base` V | Un acide carboxylique et une base forte. CH₃–CO–OH + HO⁻ → … « Il se forme… » | ✓ CH₃–CO–O⁻ + H₂O · ✗ CH₃–CO–O⁻ + H₂ (+1) · ✗ CH₃–CH₂–OH + O₂ (+1). `apres` : l'ion éthanoate, un ion carboxylate |
| | **1. L'énigme** | | |
| 3 | `reactif-pari` P | L'énigme du §2. « La quantité d'ester… » | ✗ « s'arrête encore à 0,67 mol » (ANH) · « monte jusqu'à 1,00 mol » · ✗ « arrive plus vite à 0,67 mol, sans plus » (ANH) |
| | **2. L'anhydride d'acide** | | |
| 4 | `anhydride-nom` Q | Deux molécules d'acide moins une molécule d'eau : un anhydride, qui prend le nom de l'acide. CH₃–CH₂–CO–O–CO–CH₂–CH₃. « C'est… » | ✓ l'anhydride propanoïque · ✗ l'anhydride éthanoïque (+2) · ✗ le propanoate de propyle (+3) |
| 5 | `anhydride-eq` D, Q | CH₃–CO–O–CO–CH₃ + HO–CH₂–CH₃. L'alcool prend un seul des deux groupes CH₃–CO. « Il se forme… » | ✓ CH₃–CO–O–CH₂–CH₃ + CH₃–CO–OH · ✗ CH₃–CO–O–CH₂–CH₃ + H₂O (EQ) · ✗ 2 CH₃–CO–O–CH₂–CH₃ + H₂O (EQ). `apres` : compte les atomes de chaque côté |
| 6 | `anhydride-totale` Q | La réaction est rapide, et elle va au bout. « Elle va au bout parce que… » | ✓ aucune eau ne se forme pour recouper l'ester · ✗ l'anhydride joue le rôle de catalyseur (ANH) · ✗ une réaction rapide va toujours au bout (VIT). `apres` : verdict du pari ; phrase forte : « Pas d'eau formée, pas d'hydrolyse. » |
| 7 | `anhydride-fleche` Q | « Entre l'anhydride et l'alcool, on écrit… » | ✓ une flèche simple : la réaction est totale · ✗ une double flèche : c'est une estérification (EQ) · ✗ une double flèche : chauffer l'inverserait (DBL) |
| 8 | `rendement` Q | 0,10 mol d'alcool, 0,15 mol d'anhydride. Après purification, 0,092 mol d'ester. « r = ? » | ✓ 92 % · ✗ 61 % (+4, réactif en excès) · ✗ 37 % (+4, total). `apres` : réaction totale, mais des pertes à la purification |
| | **3. Avec une base : le savon** | | |
| 9 | `base-pari` P | 1,00 mol d'ester et 1,00 mol d'eau : on s'arrête quand un tiers a réagi. On remplace l'eau par une solution de soude, avec assez de HO⁻. « L'ester… » | ✗ « réagit encore pour un tiers seulement » (SAP) · « réagit jusqu'au dernier » · ✗ « ne réagit plus du tout » (+5). `apres` : HO⁻ capte l'acide |
| 10 | `sapo-eq` Q | PC 2025 R, 3-1 : hydrolyse basique de l'éthanoate d'éthyle. CH₃–CO–O–CH₂–CH₃ + HO⁻ → … | ✓ CH₃–CO–O⁻ + CH₃–CH₂–OH · ✗ CH₃–CO–OH + CH₃–CH₂–OH (SAP) · ✗ CH₃–CO–OH + CH₃–CH₂–O⁻ (SAP). `apres` : réponse du sujet (0,5 pt) |
| 11 | `sapo-totale` Q | « Cette hydrolyse va au bout parce que… » | ✓ l'ion carboxylate ne réagit pas avec l'alcool · ✗ HO⁻ est un catalyseur, il n'est pas consommé (BIL) · ✗ l'alcool s'évapore dès qu'il est formé (LIM). `apres` : HO⁻ est un réactif ; à froid elle reste lente, on chauffe |
| 12 | `triglyceride` Q | Un corps gras : une molécule de glycérol, estérifiée par trois acides gras. « Pour saponifier 1 mol de corps gras, il faut… » | ✓ 3 mol de HO⁻ · ✗ 1 mol de HO⁻ (TRI) · ✗ 6 mol de HO⁻ (TRI). `apres` : corps gras + 3 HO⁻ → 3 R–CO–O⁻ + glycérol ; ces ions, avec Na⁺, sont le savon |
| 13 | `savon-masse` D, Q | 80,6 g d'un corps gras (M = 806 g·mol⁻¹) : 0,100 mol. Savon : M = 278 g·mol⁻¹. « Masse maximale de savon : » | ✓ 83 g · ✗ 28 g (TRI, un pour un) · ✗ 9,3 g (TRI, divisé par trois) |
| 14 | `tete-queue` Q | CH₃–(CH₂)₁₄–CO–O⁻. L'eau attire les ions, pas les longues chaînes de carbone. « La partie hydrophile est… » | ✓ le groupe –CO–O⁻ · ✗ la chaîne CH₃–(CH₂)₁₄– (HYD) · ✗ l'ion tout entier (HYD). `apres` : la chaîne est hydrophobe ; elle se mêle aux graisses |
| 15 | `micelle-pari` P | Une goutte d'huile dans de l'eau savonneuse. « Les ions carboxylate se placent… » | ✗ « la tête dans l'huile, la chaîne dans l'eau » (HYD) · « la chaîne dans l'huile, la tête dans l'eau » · ✗ « entièrement dans l'eau, loin de l'huile » (HYD). `apres` : la goutte, entourée, part avec l'eau |
| 16 | `rappel` V, pause | Sans la leçon sous les yeux : 0,20 mol d'ester, 0,15 mol de HO⁻. « Quand plus rien ne change, il reste… » | ✓ 0,05 mol d'ester · ✗ 0,10 mol d'ester (SAP, arrêt aux deux tiers) · ✗ 0 mol d'ester (LIM). **Position : 16/38, 42 %** |
| | **4. Le catalyseur** | | |
| 17 | `briquet-pari` P, histoire | Döbereiner, 1823 : un jet d'hydrogène arrive sur de la mousse de platine, dans l'air. Il s'enflamme. « Après des centaines d'allumages, le platine… » | ✗ « a été consommé peu à peu » (BIL) · « est toujours là » · ✗ « est devenu de l'eau, avec l'hydrogène » (BIL). `apres` : catalyseur |
| 18 | `cat-bilan` Q | Estérification avec de l'acide sulfurique. « Dans l'équation, on l'écrit… » | ✓ au-dessus de la flèche · ✗ parmi les réactifs (BIL) · ✗ parmi les produits (BIL) |
| 19 | `cat-double` Q | Acide et éthanol, 1,00 mol chacun : 67 % avec quelques gouttes d'acide sulfurique. On en met deux fois plus. « Le rendement… » | ✓ reste à 67 % · ✗ double presque (CAT) · ✗ augmente un peu (CAT) |
| 20 | `selectif-pari` P | De la vapeur d'éthanol chaude, sur de l'alumine, donne surtout de l'éthylène et de l'eau. On remplace l'alumine par du cuivre. « L'éthanol donne… » | ✗ « le même produit, plus ou moins vite » (SEL) · « surtout un autre produit » · ✗ « plus rien : l'alumine était indispensable » (SEL). `apres` : de l'éthanal et du dihydrogène ; rôle **sélectif** ; en SVT : comme les enzymes |
| 21 | `trois-gestes` Q | Acide et éthanol, palier à 67 %. « Pour dépasser ce palier, on prend… » | ✓ l'anhydride à la place de l'acide · ✗ un catalyseur plus sélectif que le premier (SEL) · ✗ le même catalyseur, en grande quantité (CAT) |
| | **5. Au laboratoire** | | |
| 22 | `reflux-pari` P | Une estérification demande une heure d'ébullition. Le ballon est ouvert : il se vide en vapeurs. « On va… » | ✗ « boucher le ballon pour garder les vapeurs » (+6) · « refroidir les vapeurs au-dessus du ballon » · ✗ « chauffer dix minutes au lieu d'une heure » (+6). `apres` : bouché, la pression monte ; c'est dangereux |
| 23 | `reflux-role` Q | Les trois blocs du montage. « Le chauffage à reflux sert à… » | ✓ chauffer sans perdre de matière · ✗ faire bouillir plus fort (REF) · ✗ éliminer l'eau qui se forme (REF). `apres` : la phrase de copie, en deux temps : accélérer, ne rien perdre ; la pierre ponce régularise l'ébullition |
| 24 | `distiller` Q | Deux liquides mélangés : l'un bout à 77 °C, l'autre à 118 °C. « Pour les séparer : » | ✓ la distillation fractionnée · ✗ la filtration sous vide (+7) · ✗ le chauffage à reflux (REF). `apres` : le plus volatil, 77 °C, arrive d'abord en tête de colonne |
| 25 | `cristalliser` Q | Un solide impur, très soluble à chaud, peu soluble à froid. « Pour le purifier : » | ✓ dissoudre à chaud, puis refroidir · ✗ dissoudre à froid, puis chauffer (+7) · ✗ le distiller à reflux (REF). `apres` : les cristaux se forment, les impuretés restent dissoutes |
| 26 | `filtrer` Q | Les cristaux baignent dans le liquide froid. « La filtration sous vide sert à… » | ✓ les recueillir vite, et presque secs · ✗ les dissoudre dans le liquide (+7) · ✗ les faire réagir jusqu'au bout (+7) |
| 27 | `protocole` Q | On prépare un ester solide. « L'ordre des opérations : » | ✓ reflux, cristallisation, filtration · ✗ cristallisation, reflux, filtration (+8) · ✗ reflux, filtration, cristallisation (+8). `apres` : la raison de chaque étape, en une phrase |
| 28 | `securite` Q | Préparer un savon : de l'huile et de la soude concentrée. « Pour diluer la soude, avec gants et lunettes : » | ✓ on verse la soude dans l'eau · ✗ on verse l'eau sur la soude (+9) · ✗ on la chauffe d'abord à sec (+9). `apres` : corrosive, et sa dissolution chauffe fort |
| | **6. Au bac** | | |
| 29 | `bac17-geste` modèle rédigé, Q | PC 2017 N : énoncé, figure ; 2-1 rédigée. « Pour t½, premier geste : » | ✓ lire le palier de chaque courbe · ✗ diviser par deux la durée du palier (+10) · ✗ chercher 0,15 mol sur les deux courbes (+10). `apres` : 0,10 et 0,15 mol ; 8 min et 2 min |
| 30 | `bac17-tau` Q | 2-3 : paliers 0,20 et 0,30 mol, x_max = 0,30 mol. « Les taux d'avancement : » | ✓ 0,67 et 1 · ✗ 0,20 et 0,30 (+11) · ✗ 0,67 et 0,67 (ANH). `apres` : la seconde est totale |
| 31 | `bac17-eq` Q | 2-4 : anhydride butanoïque et éthanol. Avec R = CH₃–CH₂–CH₂ : « Il se forme… » | ✓ R–CO–O–CH₂–CH₃ + R–CO–OH · ✗ R–CO–O–CH₂–CH₃ + H₂O (EQ) · ✗ 2 R–CO–O–CH₂–CH₃ + H₂O (EQ). `apres` : la formule entière, comme l'exige le sujet |
| 32 | `bac10-limitant` Q | PC 2010 R, 1-2 : énoncé et données. « Le réactif limitant est… » | ✓ l'acide salicylique, 0,100 mol · ✗ l'anhydride, 0,201 mol (+12) · ✗ l'anhydride, 0,186 mol (+12, masse volumique oubliée) |
| 33 | `bac10-r2` Q | m(AH) = 15,3 g, M(AH) = 180 g·mol⁻¹. « r₂ = ? » | ✓ 85 % · ✗ 42 % (+4) · ✗ 111 % (+4, rapport des masses). `apres` : un rendement ne dépasse pas 100 % |
| 34 | `bac10-choix` Q | 1-3 : r₁ = 7,7 % avec l'acide éthanoïque. « Pour l'industrie, on choisit… » | ✓ la deuxième : rapide, et presque totale · ✗ la première : plus lente, donc plus complète (VIT) · ✗ les deux se valent : même catalyseur (CAT) |
| 35 | `bac15-reactif` Q | PC 2015 N, 2-4 : l'ester est le benzoate d'éthyle ; on remplace l'acide benzoïque. « On prend… » | ✓ l'anhydride benzoïque · ✗ l'anhydride éthanoïque (+2) · ✗ le benzoate de sodium (SAP). `apres` : C₆H₅–CO–O–CO–C₆H₅ |
| 36 | `bac25-vf` Q | PC 2025 N, 2-3 : trois expériences, x_f identique ? | ✓ vrai : ni température ni catalyseur ne le déplacent · ✗ faux : les courbes s'arrêtent à trois hauteurs (+13) · ✗ faux : l'expérience (3) a un catalyseur (CAT). `apres` : (b) et (c) montent encore ; estérification presque athermique |
| 37 | `retour` Q | On veut du propanoate d'éthyle, en transformant tout l'éthanol. « Avec l'éthanol, on met… » | ✓ l'anhydride propanoïque · ✗ l'acide propanoïque et un catalyseur (CAT) · ✗ l'anhydride éthanoïque (+2) |
| 38 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège | |

Toutes les étapes sauf la dernière portent une action. Modèle rédigé : 29 à 31. Complété par l'élève : 32 à 34.

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/controle-catalyse/items.yaml` (préfixe `mc.physics.pc_controle_catalyse.`) ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| EQ (`equation-de-lanhydride-erronee`) | l'anhydride donne de l'eau, ou deux esters | **`anhydride-eq`** (7, 31) |
| ANH (`anhydride-mal-compris`) | changer de réactif fait seulement gagner du temps | **`reactif-pari`** (6, 30) |
| LIM (`reactif-limitant-ou-pertes-invoques`) | le palier vient d'un manque ou d'une perte | **`sav-limite`** (11, 16) |
| DBL (`double-fleche-mal-comprise`) | ⇄ veut dire qu'on inverse en chauffant | **`anhydride-fleche`** |
| VIT (`vitesse-avancement-confondus`) | rapide donc totale, lente donc complète | **`anhydride-totale`** (34) |
| SAP (`saponification-confondue-avec-lesterification`) | la saponification s'arrête, ou donne un acide | **`base-pari`** (10, 16, 35) |
| TRI (`stoechiometrie-du-triglyceride-ignoree`) | un seul ester par corps gras, ou deux HO⁻ par ester | **`triglyceride`** (13) |
| HYD (`hydrophile-hydrophobe-inverses`) | tête et chaîne échangées | **`micelle-pari`** (14) |
| BIL (`catalyseur-dans-bilan`) | le catalyseur est consommé, il figure au bilan | **`briquet-pari`** (11, 18) |
| CAT (`catalyseur-deplace-etat-final`) | plus de catalyseur, plus de produit | **`cat-double`** (21, 34, 36, 37) |
| SEL (`selectivite-du-catalyseur-ignoree`) | un catalyseur accélère tout, ou change le rendement | **`selectif-pari`** (21) |
| (`catalyse-classee-hors-phase`) | classement par la nature du catalyseur | non affrontée : **hors cadre 2025** (§1.2) |
| REF (bible C11, [À VÉRIFIER], pas d'identifiant) | le reflux fait bouillir plus fort, ou retire l'eau | **`reflux-role`** (24, 25) |
| +1 | produits d'une réaction acide-base inventés | `sav-base` |
| +2, +3 | mauvais nombre de carbones ; anhydride pris pour un ester | `anhydride-nom` (35, 37) |
| +4 | rendement compté sur l'excès, sur le total ou sur les masses | **`rendement`** (33) |
| +5 | une base bloque l'hydrolyse | `base-pari` |
| +6 | fermer, ou abréger, au lieu de condenser | **`reflux-pari`** |
| +7 | une technique de séparation pour une autre | `distiller`, `cristalliser`, `filtrer` |
| +8 | étapes d'un protocole sans raison | `protocole` |
| +9 | l'eau sur la soude | **`securite`** |
| +10 | t½ : moitié de la durée, ou même valeur pour deux paliers différents | `bac17-geste` |
| +11 | avancement final pris pour taux | `bac17-tau` |
| +12 | limitant : la plus grande quantité ; mL pris pour des g | `bac10-limitant` |
| +13 | une courbe coupée par le cadre est prise pour un palier | `bac25-vf` |

## 6. Au bac (B6)

Tous PC (filière SPC). Aucun sujet transcrit ne demande un montage autre que le reflux, ni la tête et la chaîne du savon, ni la sécurité : les étapes 14, 15 et 24 à 28 viennent du **cadre seul**. La bible cite,
sans transcription, SVT N 2026 (choisir le montage à reflux, pierre ponce) et SM R 2026 (« Choisir le procédé qui permet d'améliorer… ») : à transcrire en priorité.

| Sujet | Rôle | Valeurs, recalculées ici |
|---|---|---|
| [PC 2017 N](https://www.alloschool.com/element/57711), ex. I, partie II, §2 (2,75 pts) `bk-2017-n-x1c` (banque `esterification-hydrolyse`) | exemple commenté : 29 à 31 | t½ ≈ 8 et 2 min ; τ = 0,67 et 1 |
| [PC 2010 R](https://www.alloschool.com/element/57723), chimie, §1 (3,75 pts), **hors banque** | complété par l'élève : 32 à 34 | r₁ = 7,7 % ; 0,100 et 0,201 mol ; r₂ = 85 % |
| [PC 2015 N](https://www.alloschool.com/element/94472), ex. 1, partie 2, §2, question 2-4 (0,5 pt) `bk-2015-n-x1c` | 35 | anhydride benzoïque |
| [PC 2025 N](https://www.alloschool.com/element/145796), ex. 1, partie 2 (3,25 pts) `bk-2025-n-x1b` | 2-3 : étape 36 ; le reste : gabarit 7 | éthanoate de propyle ; (a) ; 90 min ; 66,5 % |
| [PC 2025 R](https://www.alloschool.com/element/145799), ex. 1, §3 (2,25 pts) `bk-2025-r-x1c` (banque `suivi-temporel-vitesse`) | 3-1 : étape 10 ; le reste : `cinetique` | ester limitant, 0,8 mmol |

**PC 2017 N.** Première expérience : n₀ = 0,3 mol d'éthanol, autant d'acide butanoïque et « quelques gouttes d'acide sulfurique concentré ; puis on chauffe à reflux le mélange. Une réaction d'estérification se
produit. » Seconde expérience : n₀ = 0,3 mol d'anhydride butanoïque et autant d'éthanol, « puis on chauffe à reflux le mélange. Une réaction chimique se produit. » « 2-1 Quel est l'intérêt d'un chauffage à
reflux ? » (0,5) « 2-2 Déterminer pour chaque expérience la valeur du temps de demi-réaction t_{1/2}. En déduire la réaction la plus rapide. » (0,75) « 2-3 Déterminer pour chaque expérience le taux
d'avancement final de la réaction. En déduire laquelle des deux réactions chimiques est totale. » (0,75) « 2-4 En utilisant les formules semi-développées, écrire l'équation de la réaction chimique qui se
produit lors de la deuxième expérience. » (0,75) Figure : 1 maille = 10 min et 0,1 mol ; relevé 8,26 et 2,30 min. L'énoncé complet de la banque se recopie tel quel dans la leçon.
**Rédaction** : 2-1, le chauffage accélère la réaction ; les vapeurs se condensent et retombent, on ne perd ni réactif ni produit. 2-2, x_f/2 = 0,10 mol puis 0,15 mol : la seconde est la plus rapide.
2-3, τ = 0,20/0,30 = 0,67 et 0,30/0,30 = 1. 2-4 : CH₃–CH₂–CH₂–CO–O–CO–CH₂–CH₂–CH₃ + CH₃–CH₂–OH → CH₃–CH₂–CH₂–CO–O–CH₂–CH₃ + CH₃–CH₂–CH₂–CO–OH.

**PC 2010 R** : le document français est une **traduction de professeurs**, pas l'édition du ministère ; citer avec cette réserve. « Pour préparer une masse m(AH) = 15,3 g d'aspirine, le deuxième groupe a
réalisé un mélange constitué d'une masse m1=13,8 g d'acide salicylique et d'un volume V=19,0 ml d'anhydride éthanoïque avec l'ajout de quelques gouttes d'acide sulfurique concentré, il se produit une
réaction chimique qu'on modélise par l'équation chimique suivante : » « Trouver le rendement r₂ de cette transformation en se basant sur le tableau descriptif. » (0,75) « 1-3. Déterminer l'expérience la plus
adéquate à la synthèse commerciale de l'aspirine, justifier votre réponse. » (0,5) M : anhydride 102, acide salicylique 138, aspirine 180 g·mol⁻¹ ; ρ(anhydride) = 1,08 g·mL⁻¹ ; K = 7,0·10⁻³ pour la première
expérience. L'aspirine y est formée sur un cycle : montrer ROH et AH, sans demander la formule.

**PC 2025 N**, 2-3 : « Répondre, en justifiant, par vrai ou faux à l'affirmation suivante : « La valeur de l'avancement final x_f de la réaction sera la même pour les trois conditions expérimentales ». » (0,75)

**PC 2015 N**, 2-4, coquille comprise : « Pour améliorer le rendement de synthèse de benzoate d'éthyle, on remplace l'acide benzoïque par un autre réactif. Donner le nom de ce réactif et écrire da formule
semi-développée. » (0,5)

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse. Poids R / E / P : PC 50/15/35, SM 45/15/40, SVT 60/15/25. Identifiants SVT : même rang, préfixe `2.4.9`.

| # | id | Niveau | Tirage et réponse | PC, SM | Leurres |
|---|---|---|---|---|---|
| 1 | `ctl-anhydride` | R, 2 | anhydride à 2 × i carbones (i de 2 à 4), alcool linéaire (1 à 3) : produits, nom de l'anhydride ou de l'ester, flèche | 2.4.2.4, 5 | EQ, DBL, +2, +3 |
| 2 | `ctl-saponification` | R, 2 | ester (5 C au plus) + HO⁻ : produits ; ou n(ester) et n(HO⁻) dans [0,02 ; 0,50] mol : ce qui reste | 2.4.2.4 | SAP, LIM, BIL |
| 3 | `ctl-savon` | P, 3 | corps gras saturé, 3 chaînes identiques de 12, 14, 16 ou 18 carbones, masse ∈ [20 ; 200] g : HO⁻ nécessaire, masse maximale de savon, rendement | 2.4.2.4, 6 | TRI, +4 |
| 4 | `ctl-rendement` | P, 2 | masse d'alcool ou d'acide-alcool, volume et ρ d'anhydride, masse d'ester : limitant, puis r ∈ [60 ; 95] % (forme 2010 R) | 2.4.2.6 | +4, +12 |
| 5 | `ctl-tete-chaine` | R, 1 | ion carboxylate de 12 à 18 carbones : partie hydrophile, partie hydrophobe, place dans l'huile et dans l'eau | 2.4.2.7 | HYD |
| 6 | `ctl-catalyseur` | R, 1 | un geste tiré (catalyseur, dose doublée, autre catalyseur, anhydride) : effet sur la durée, sur le palier, sur le produit | 2.4.2.5, 8 | CAT, SEL, BIL, VIT, ANH |
| 7 | `ctl-deux-courbes` | E, 2 | deux ou trois courbes x(t), n₀ donné : attribuer, lire t½, calculer τ, dire laquelle est totale (formes 2017 N, 2025 N) | 2.4.2.5, 6, 8 | +10, +11, +13, VIT |
| 8 | `ctl-montage` | E, 1 | un besoin tiré (chauffer longtemps, séparer deux liquides, purifier un solide, recueillir des cristaux, manipuler la soude) : technique, raison ; ou protocole à remettre dans l'ordre | 2.4.2.1, 2, 3 | REF, +6, +7, +8, +9 |

Poids forts : `ctl-rendement`, `ctl-deux-courbes`, `ctl-anhydride`. **Gabarit 3** : un corps gras à trois chaînes saturées identiques de c carbones a pour formule C₃₊₃cH₂₊₆cO₆ ; vérifié pour c = 16 : C₅₁H₉₈O₆,
M = 806. Savon : NaC_cH₂c₋₁O₂.

## 8. Contrôles, histoire, incertitudes

- **Recalculé, leçon** : 0,092/0,10 = 92 % ; /0,15 = 61 % ; /0,25 = 37 %. Tripalmitine : 51 × 12 + 98 + 96 = 806 ; palmitate de sodium : 192 + 31 + 32 + 23 = 278 ; 0,100 mol → 0,300 mol → 83,4 g. Bilan des
  masses : 80,6 + 12,0 (NaOH) = 92,6 = 83,4 + 9,2 (glycérol). `rappel` : 0,20 − 0,15 = 0,05 ; si l'on s'arrêtait aux deux tiers de 0,15 : 0,10.
- **PC 2017 N** : 0,20/0,30 = 0,667. **PC 2010 R** : √0,0070 = 0,0837 ; x_éq = 0,2 × 0,0837/1,0837 = 1,54·10⁻² mol ; r₁ = 7,7 % ; 13,8/138 = 0,100 ; 1,08 × 19,0/102 = 0,201 ; 15,3/18,0 = 85 % ; sur l'excès :
  42 % ; masses : 111 %. **PC 2025 N** : 133/200 = 66,5 % ; 66,5 mmol sur (b) à 90 min.
- **Anhydride et éthanol**, équation et produits [S] (<https://en.wikipedia.org/wiki/Acetic_anhydride>). « Rapide et totale » est le mot du cadre ; la raison « pas d'eau, donc pas d'hydrolyse » est
  l'explication de cours, [DÉDUIT], à faire relire par un enseignant.
- **Hydrolyse basique complète**, parce que l'ion éthanoate ne réagit pas avec l'éthanol [S] (<https://en.wikipedia.org/wiki/Ethyl_acetate>). « Lente à froid » : [DÉDUIT] des sujets 2010 N
  (t½ ≈ 13 min à 25 °C) et 2025 R (t½ = 4 min, température non donnée), en solution diluée ; à confirmer par un enseignant.
- **Montages** : reflux, « dont le but est de chauffer jusqu'à l'ébullition sans perte de matière », et ballon fermé écarté pour la pression [S] (<https://fr.wikipedia.org/wiki/Chauffage_%C3%A0_reflux>) ;
  distillation [S] (<https://fr.wikipedia.org/wiki/Distillation_fractionn%C3%A9e>) ; cristallisation [S] (<https://fr.wikipedia.org/wiki/Recristallisation_(chimie)>) ; filtration, solide « beaucoup plus sec » [S]
  (<https://fr.wikipedia.org/wiki/Filtration_sous_vide>). 77 °C : éthanoate d'éthyle [S] ; 118 °C : acide éthanoïque (valeur usuelle, 117,9 °C).
- **Soude** : « verser le produit dans l'eau et jamais l'inverse », gants et lunettes, H314 [S] (<https://fr.wikipedia.org/wiki/Hydroxyde_de_sodium>). **La leçon ne donne aucune recette de savon à faire chez soi.**
- **Sélectivité** : cuivre, éthanal, 260-290 °C [S] (<https://en.wikipedia.org/wiki/Acetaldehyde>) ; alumine, éthylène [S] (<https://en.wikipedia.org/wiki/Ethanol>). Les deux températures ne sont pas forcément les
  mêmes [À VÉRIFIER] : l'étape dit « chaude », jamais « à la même température ».
- **Histoire (une place, étape 17)** : briquet de Döbereiner, 1823, mousse de platine, « catalyzes a reaction with atmospheric oxygen » [V] (<https://en.wikipedia.org/wiki/D%C3%B6bereiner%27s_lamp>). La page
  ne dit pas en toutes lettres que le platine reste intact : « est toujours là » vient de la définition du catalyseur, et « des centaines d'allumages » est notre mise en scène. Fiche facultative : Chevreul,
  recherches sur les corps gras, 1823 [V] (<https://en.wikipedia.org/wiki/Michel_Eug%C3%A8ne_Chevreul>) ; la page **ne parle pas du glycérol**.
- **Non repris, faute de source** : le savon noir marocain (bible C11, [À VÉRIFIER]).
- **Points ouverts** : les conceptions « + » et REF ; convertir PC 2010 R en banque (sujet vérifié, aucune entrée) ; le dessin de verrerie et la scène `formule` (propriétaire).
