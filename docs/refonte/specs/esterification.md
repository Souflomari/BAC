# Spec v3 : estérification et hydrolyse (`pc/esterification-hydrolyse`)

> Plan d'auteur pour `/pilote/esterification` (fichiers `esterification-*.js`), pour **PC, SM et SVT**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible C10 (`docs/bible/03-chimie.md` l. 804-870). Leçon minée, non portée :
> `content/pc/esterification-hydrolyse/`. Avant : [`transformations-non-totales`](transformations-non-totales.md), [`acides-bases`](acides-bases.md),
> [`evolution-spontanee`](evolution-spontanee.md), [`cinetique`](cinetique.md). Après : [`controle-evolution`](controle-evolution.md).
>
> **35 étapes**, 9 gabarits. **Aucune scène d'un type nouveau** (§3).

## 0. Mise à jour avant l'écriture (25 décembre 2026)

Le plan date d'avant le format vitrine ([ADR 0054](../../decisions/0054-la-lecon-vitrine-et-le-lecteur-refait.md)). Le périmètre, la chaîne des idées, les conceptions et les
gabarits ne changent pas. En cas de désaccord avec un paragraphe plus bas, ce § 0 vaut. Modèles à imiter : `radioactivite`, `derivation` et `muscle` (moteurs, scènes, gestes, fins).

1. **L'énigme d'abord** (règle B11). Partie 0 : `quatre-leviers`. Partie 1, « Ce qu'il faut savoir » : `sav-acide`, `sav-critere`. L'énigme se comprend sans la partie 1 : « ester » et « catalyseur » y
   sont dits en mots simples ou cliquables. Les clés du § 4 restent ; seuls les numéros bougent, et le rappel reste vers le milieu.
2. **Un grand geste, avec `gestes.js`** : l'élève tient le bouton, le temps passe et l'ester se forme (`lente-limitee`). Il trace ensuite au doigt la courbe qu'il prévoit pour le mélange
   catalysé, avant de voir la vraie (`catalyseur-pari`). Chaque geste a son autre porte (clavier, appui bref, formes prêtes). Aucune scène d'un type nouveau.
3. **Trois moments de pensée scientifique** : prédire avant de voir (`depart-ester`, `exces-pari`) ; choisir l'expérience qui tranche (par exemple : quel ballon préparer pour savoir si la réaction s'est
   arrêtée par manque de temps ou parce qu'elle est limitée) ; trouver la ligne fausse d'une copie (par exemple : K calculée sans l'eau). L'étape d'avant ne donne pas la correction.
4. **Un calcul que le bac demande se tape** (`CALC` et `ctl:'calc'` de `radioactivite-moteur.js`) : au moins `calcul-xeq`, `rendement` et `bac23-compo`. Les leurres du § 4 deviennent les erreurs nommées.
5. **Rien ne donne la réponse suivante.** À reprendre : l'`apres` de `calcul-xeq` (« encore deux tiers ») répond au `rappel` ; la figure et l'`apres` de `lente-limitee`, l'énoncé de `composition` et la
   valeur 0,67 mol se relisent avec les questions qui les suivent.
6. **Une étape `bac-redige`**, à la fin de la partie « Au bac », selon [`reponse-ecrite.md`](reponse-ecrite.md), sur un sujet que la leçon ne commente pas. Premier choix : PC 2015 R, 2-3 b) et c)
   (`bk-2015-r-x1b`, 1 + 0,5 point). Autre choix : une question de PC 2012 R (`bk-2012-r-x1b`, sens hydrolyse). Le partage du barème est le nôtre, et l'écran le dit. Le corrigé
   n'emploie pas une valeur récitée (deux tiers) à la place du calcul.
7. **Une carte sur un métier**, au Maroc si possible, seulement avec une source ouverte et lue. Sans source sûre, pas de carte : le dire dans le rapport.
8. **Les citations viennent de la banque**, champs `intro` et `stem`, mot pour mot, coquilles comprises. L'en-tête de `content/pc/esterification-hydrolyse/bank.yaml` est périmé : il parle de deux ou trois
   entrées, il y en a sept (2018 N, 2023 N, 2025 R, 2015 N, 2017 N, 2015 R, 2013 R). Comparées le 25 décembre aux transcriptions de `docs/sujets/pc/` et `docs/sujets/_incoming/`, ainsi que
   `bk-2012-n-x1` et `bk-2012-r-x1b` : même texte, aux accents et à l'écriture des formules près. Les scans n'ont pas été rouverts ce jour-là. PC 2017 N, § 2 (acide, puis anhydride) reste à la leçon suivante.
9. **Les points « [À VÉRIFIER] » et « [S] » du § 8 ne s'affichent pas** comme des faits, sauf si une source ouverte les confirme.
10. **Déclarer la leçon** comme l'a fait `rotation` (`git show 7ad6a68f --stat`) : chaque liste partagée, le cadrage, « explique-moi autrement », le catalogue, l'index de recherche.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 16, SM p. 17-18 | SVT p. 12 | Libellé (PC) | Étapes |
|---|---|---|---|
| `2.4.1.1` | `2.4.8.1` | « Reconnaître dans la formule d'une espèce chimique organique les groupes caractéristiques : –OH (hydroxyle) ; –CO2H (carboxyle) ; –CO2R (ester) ; –CO–O–CO– (anhydride). » | 1, 4 |
| `2.4.1.2` | `2.4.8.2` | « Écrire les équations des réactions d'estérification et d'hydrolyse. » | 5, 8, 27 |
| `2.4.1.3` | `2.4.8.3` | « Retrouver, à partir de la formule semi-développée de l'ester, les formules de l'acide carboxylique et de l'alcool correspondants. » | 7, 8 |
| `2.4.1.4` | `2.4.8.4` | « Nommer les esters comportant cinq atomes de carbone au maximum. » | 6 |
| `2.4.1.5` | `2.4.8.5` | « Connaitre les caractéristiques des réactions d'estérification et d'hydrolyse (lentes et limitées). » | 9, 11, 12 |
| (aucun) | **`2.4.8.6`** | « Écrire et exploiter l'expression de la constante d'équilibre K correspondant aux équations des réactions d'estérification et d'hydrolyse. » | 13 à 17, 22, 30, 31 |
| `2.4.1.6` | `2.4.8.7` | « Savoir que le catalyseur est une espèce qui augmente la vitesse d'une réaction chimique sans modifier l'état d'équilibre du système. » | 18, 26, 27 |
| `2.4.1.7` | `2.4.8.8` | « Savoir que la présence de l'un des réactifs en excès ou l'élimination de l'un des produits déplace l'état d'équilibre du système dans le sens direct. » | 20, 21, 24, 25, 33 |
| `2.4.1.8` | `2.4.8.9` | « Déterminer la composition du mélange réactionnel à un instant donné. » | 10, 16, 22, 28, 29 |

- **Les identifiants se décalent à partir du sixième en SVT.** Chaque gabarit porte un objet `capacites` par filière.
- En PC et en SM, K de l'estérification n'a pas de libellé ici : elle relève de Q_r et Q_r,éq (`2.2.2.3`, `2.2.2.4`). Les sujets la demandent (PC 2023 N, PC 2013 R). Les étapes 13 à 17 valent donc
  pour les trois filières.
- Le rendement est capacité du chapitre suivant (`2.4.2.6` ; SVT `2.4.9.6`), mais l'annexe PC (p. 25) place « Définition du rendement d'une transformation. » dans celui-ci : l'étape 23 le définit.
- Poids du sous-domaine entier (ce chapitre et le suivant) : 7 % en PC et en SM, 8 % en SVT.
- TP 8 de l'annexe (PC p. 28, SM p. 29) : « Etudier l'évolution temporelle d'une réaction d'estérification. », « Déterminer le rendement d'une estérification et le rendement d'une hydrolyse à
  l'équilibre. » Le cadre SVT n'a pas d'annexe.

### 1.2 Hors de cette leçon
- L'anhydride d'acide (sa réaction), l'hydrolyse basique, le savon, les montages, la sélectivité : [`controle-evolution`](controle-evolution.md). Ici, l'anhydride est seulement **reconnu** (étape 4).
- Mécanisme, Dean-Stark comme montage à connaître : aucun libellé. On dit « on enlève l'eau à mesure ».
- Rendement selon la classe de l'alcool (67 %, 60 %, 5 %) : aucun libellé, mais un sujet SM R 2026 s'en sert d'après la bible (sujet non transcrit). Une fiche facultative, **enrichissement**.

### 1.3 Ce que l'élève sait déjà
- `transformations-non-totales` : tableau d'avancement, τ = x_f/x_max, équilibre dynamique, « un catalyseur ne change pas τ » (étape `catalyseur`, qui annonce cette leçon).
- `acides-bases` : Q_r, Q_r,éq = K, et K ne dépend que de la réaction et de la température. **Attention** : on y a appris que l'eau, solvant, ne figure pas dans Q_r. Ici elle y figure (étape 13).
- `evolution-spontanee` : Q_r,i < K, sens direct ; l'ajout d'un réactif (étape `ajout`).
- `cinetique` : température, concentration, trempe, t½. La catalyse y est laissée à ces deux chapitres.
- **Première Bac, à rappeler** [SEC] : groupes –OH et –CO₂H, noms des acides et des alcools linéaires. L'étape 1 teste, son `apres` redonne la liste : méthan-, éthan-, propan-, butan- ; le carbone du
  groupe –CO₂H compte.

## 2. L'énigme et la chaîne des idées

**L'énigme (`quatre-leviers`).** Un parfumeur mélange 1,00 mol d'acide et 1,00 mol d'alcool. Après des mois, il a 0,67 mol d'ester, et plus rien ne bouge. Il a quatre gestes possibles : chauffer, ajouter un
catalyseur, doubler l'alcool, enlever l'eau. **Lesquels lui donnent plus d'ester ?** Réponses aux étapes 18 à 25, verdict à l'étape 26.

**Le fil : « deux gestes font arriver plus tôt, deux autres font aller plus loin. »**

1. Un acide et un alcool donnent un ester et de l'eau → 2. l'eau peut recouper l'ester au même endroit → 3. lente et limitée → 4. en partant de l'ester et de l'eau, on arrive au même mélange →
5. K compte l'eau, parce qu'elle n'est pas le solvant → 6. K = 4 donne deux tiers → **pause, rappel** → 7. catalyseur et chaleur : même palier, plus tôt → 8. excès d'un réactif : Q_r passe sous K, le palier
monte → 9. enlever l'eau : même effet → 10. le rendement se compte sur le réactif limitant → 11. le bac → 12. choisir les deux gestes.

**Valeurs de la leçon** : acide éthanoïque et éthanol, K = 4,0 ; 1,00 mol et 1,00 mol. Les valeurs des sujets (0,9 mol ; 100 et 150 mmol ; 38,5 g) n'apparaissent pas avant l'étape 27.

## 3. La figure-clé : les deux leviers

Scène `courbe` (copie de `cinetique-scenes-b.js`), **jeu nouveau `est`** : n(ester) en fonction de t, un palier, une courbe fantôme pour comparer. La courbe est un **modèle, et la figure le dit**, comme
dans `cinetique`. Elle suit la loi v = k·[(a − x)(b − x) − x²/K], qui s'intègre exactement : r₁ < r₂ étant les racines de (1 − 1/K)·x² − (a + b)·x + a·b = 0, x(t) = r₁·r₂·(1 − e)/(r₂ − r₁·e), avec
e = exp(−k·(1 − 1/K)·(r₂ − r₁)·t). Palier et courbe viennent ainsi du même calcul. Départ ester + eau (1 mol chacun) : x = (1 − e)/(3 + e), e = exp(−k·t).

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `lente-limitee` | la courbe de 1,00 mol + 1,00 mol, avec son palier à 0,67 |
| 2 | `depart-ester` | un second ballon part de 1,00 mol d'ester ; `reveal` : sa courbe descend au même palier |
| 3 | `dynamique` | les deux flèches de vitesse au palier ; `reveal` : égales |
| 4 | `catalyseur-pari` | la courbe devient fantôme ; `reveal` : la courbe catalysée, plus raide, même palier |
| 5 | `chauffer` | l'étiquette « 20 °C » puis « 60 °C » ; `reveal` : même palier |
| 6 | `exces-pari` | 2,00 mol d'alcool au départ ; `reveal` : le palier monte |
| 7 | `exces-qr` | on passe sur `echelle` : Q_r a reculé, K n'a pas bougé |
| 8 | `curseur` | l'alcool de 1 à 10 mol : le palier suit |
| 9 | `eau-pari` | l'eau sort du ballon ; `reveal` : la courbe continue de monter |
| 10 | `plus-vite-plus-loin` | les quatre gestes, rangés sur les deux axes de la même figure |

**Paris portés par la figure** : 2, 4, 6 et 9. L'énigme (étape 3 de la leçon) est tranchée au n° 10.

**Autres scènes, toutes existantes** : `echelle` (`evolution-spontanee-scenes-a.js`, axe de Q_r et barres des quatre quantités ; axe recadré autour de K = 4) ; `avancement` (quatre colonnes) ; `bac`
(carte d'équation, copies) ; `courbe` pour les figures redessinées des sujets 2023 N et 2013 R (elles existent en SVG dans `content/pc/esterification-hydrolyse/media/`) ; `quiz`, `end`.

**Les formules semi-développées : le repli, qui est le plan.** Une formule s'écrit sur une ligne, en texte : CH₃–CO–O–CH₂–CH₃. Dans la carte de `bac`, elle est coupée en trois morceaux pour mettre le groupe
en couleur et montrer la coupure « –CO │ O– ». Aucun dessin de liaison double n'est demandé à l'élève. **Une scène `formule` (molécule dessinée, que l'élève coupe) serait un type nouveau : décision du
propriétaire.** La leçon n'en dépend pas.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5). Dans un pari, l'option juste n'est pas marquée avant le choix (`vrai: true`).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-acide` V | CH₃–CH₂–CO–OH. « Cette molécule est… » | ✓ l'acide propanoïque · ✗ l'acide éthanoïque (+1) · ✗ le propan-1-ol (+2). `apres` : les quatre premiers noms |
| 2 | `sav-critere` V | K = 4,0 et Q_r = 1,0. « Le système évolue… » | ✓ dans le sens direct · ✗ dans le sens inverse (KQ) · ✗ dans aucun sens (KQ) |
| | **1. L'énigme** | | |
| 3 | `quatre-leviers` P | Le parfumeur du §2, ses quatre gestes. « Pour avoir plus d'ester à la fin, il peut… » | ✗ « chauffer, ou ajouter un catalyseur » (CINTH) · « doubler l'alcool, ou enlever l'eau » · ✗ « faire l'un des quatre, au choix » (CINTH). `tranche` : `plus-vite-plus-loin` |
| | **2. La réaction** | | |
| 4 | `groupes` Q | Trois formules. « L'ester est… » | ✓ CH₃–CO–O–CH₂–CH₃ · ✗ CH₃–CH₂–CO–OH (IDEN) · ✗ CH₃–CO–O–CO–CH₃ (IDEN). `apres` : la troisième est un anhydride, avec deux groupes CO : prochain chapitre |
| 5 | `equation` D, Q | CH₃–CO–OH + HO–CH₂–CH₃ : l'acide perd OH, l'alcool perd H. « Il se forme… » | ✓ CH₃–CO–O–CH₂–CH₃ + H₂O · ✗ CH₃–CO–O–CH₂–CH₃ + H₂ (+3) · ✗ CH₃–CH₂–CO–O–CH₃ + H₂O (IDEN). `apres` : l'équation entière, avec ⇄ |
| 6 | `nommer` Q | La partie qui porte CO donne « -oate », l'autre « -yle ». CH₃–CH₂–CO–O–CH₃. « C'est le… » | ✓ propanoate de méthyle · ✗ méthanoate de propyle (NOM) · ✗ éthanoate de méthyle (+1) |
| 7 | `remonter` Q | H–CO–O–CH₂–CH₃. « Cet ester vient de… » | ✓ l'acide méthanoïque et l'éthanol · ✗ l'acide éthanoïque et le méthanol (NOM) · ✗ l'acide propanoïque et le méthanol (IDEN). `apres` : on coupe entre CO et O |
| 8 | `hydrolyse` Q | Un ester réagit avec l'eau : c'est l'hydrolyse. CH₃–CH₂–CO–O–CH₃ + H₂O ⇄ … « Il se forme… » | ✓ CH₃–CH₂–CO–OH + CH₃–OH · ✗ CH₃–CO–OH + CH₃–CH₂–OH (NOM) · ✗ CH₃–CH₂–OH + H–CO–OH (IDEN). `apres` : phrase forte : « L'hydrolyse est l'estérification lue à l'envers. » |
| | **3. Lente et limitée** | | |
| 9 | `lente-limitee` Q | La courbe : 0,05 mol d'ester après un jour, 0,67 mol après des mois, puis un palier. « Cette réaction est… » | ✓ lente et limitée · ✗ lente et totale (TOT) · ✗ rapide et limitée (CINTH). `apres` : palier et durée sont deux informations séparées |
| 10 | `composition` D, Q | Tableau : 1,00 − x ; 1,00 − x ; x ; x, avec x = 0,67 mol. « Il reste… » | ✓ 0,33 mol d'acide · ✗ 0,67 mol d'acide (XMAX, produit lu pour réactif) · ✗ 0 mol d'acide (TOT). `apres` : la ligne complète |
| 11 | `depart-ester` P | Un second ballon : 1,00 mol d'ester et 1,00 mol d'eau, ni acide ni alcool. On attend longtemps. « À la fin, on trouve… » | ✗ « presque plus d'ester : l'eau le coupe » (TOT) · « les mêmes quantités que dans l'autre ballon » · ✗ « toujours 1 mol d'ester, ou presque » (+5). `apres`, histoire : Berthelot et Péan de Saint-Gilles, 1862 (§8) |
| 12 | `dynamique` Q | Au palier, les quantités ne changent plus. « Dans le ballon… » | ✓ les deux réactions se compensent · ✗ les deux réactions sont arrêtées (ARRET) · ✗ les molécules ne se rencontrent plus (OBST) |
| | **4. La constante K** | | |
| 13 | `eau-compte` Q | Le mélange contient quatre espèces, dont un peu d'eau **formée** : l'eau n'est pas le solvant. V se simplifie. « K = ? » | ✓ n(ester)·n(eau)/[n(acide)·n(alcool)] · ✗ n(ester)/[n(acide)·n(alcool)] (+3) · ✗ n(acide)·n(alcool)/[n(ester)·n(eau)] (+4) |
| 14 | `k-quatre` D, Q | K = (0,67 × 0,67)/(0,33 × 0,33), soit (2/3)²/(1/3)². « K = ? » | ✓ 4 · ✗ 2 (ALG) · ✗ 0,25 (+4) |
| 15 | `k-hydrolyse` Q | L'hydrolyse du même ester, à la même température. « Sa constante vaut… » | ✓ 0,25 · ✗ 4 (+4) · ✗ −4 (ALG) |
| 16 | `calcul-xeq` D, Q | 0,30 mol d'acide et 0,30 mol d'alcool, K = 4,0. [x/(0,30 − x)]² = 4,0. « x_éq = ? » | ✓ 0,20 mol · ✗ 0,24 mol (ALG, racine oubliée) · ✗ 0,30 mol (XMAX). `apres` : x/(0,30 − x) = 2 ; encore deux tiers |
| 17 | `rappel` V, pause | Sans la leçon sous les yeux : 2,0 mol d'acide, 2,0 mol d'alcool, K = 4,0. « Quel pourcentage de l'acide a réagi à l'équilibre ? » | ✓ 67 % · ✗ 80 % (ALG) · ✗ 33 % (N0). `apres` : la proportion ne dépend pas de la quantité mise. **Position : 17/35, 49 %** |
| | **5. Plus vite, ou plus loin** | | |
| 18 | `catalyseur-pari` P | Le même mélange, avec quelques gouttes d'acide sulfurique concentré. « La nouvelle courbe… » | ✗ « monte plus vite, et finit plus haut » (CATA) · « monte plus vite, et finit au même niveau » · ✗ « monte aussi vite, et finit plus haut » (CATA). `apres` : il accélère autant les deux sens ; il n'est pas consommé |
| 19 | `chauffer` Q | À 20 °C puis à 60 °C. Pour cette réaction, K ne varie presque pas avec la température. « À 60 °C… » | ✓ on arrive plus tôt au même palier · ✗ on arrive plus tôt, et plus haut (CHAUF) · ✗ on arrive en même temps, plus haut (CHAUF). `apres` : pour d'autres réactions, K change avec la température |
| 20 | `exces-pari` P | 1,00 mol d'acide, mais 2,00 mol d'alcool. « À la fin, il y a… » | ✗ « toujours 0,67 mol d'ester » (+6) · « entre 0,67 et 1,00 mol d'ester » · ✗ « 1,33 mol d'ester, le double » (+6) |
| 21 | `exces-qr` Q | Au palier : 0,33 ; 0,33 ; 0,67 ; 0,67 mol. On ajoute 1,00 mol d'alcool. « Juste après, Q_r vaut… » | ✓ 1,0 · ✗ 4,0 (KQ) · ✗ 1,3 (+7). `apres` : 1,0 < 4,0 : sens direct ; K n'a pas changé, Q_r si |
| 22 | `exces-calcul` D, Q | x²/[(1,00 − x)(2,00 − x)] = 4,0, puis 3x² − 12x + 8 = 0. Racines : 0,85 et 3,15. « On garde… » | ✓ 0,85, car x ≤ 1,00 mol · ✗ 3,15, la plus grande (+8) · ✗ les deux valeurs (+8). `apres` : même état que l'étape 21 |
| 23 | `rendement` Q | Rendement : quantité d'ester obtenue, divisée par celle d'une réaction totale. 1,00 mol d'acide, 2,00 mol d'alcool, 0,85 mol d'ester. « r = ? » | ✓ 85 % · ✗ 42 % (+9, réactif en excès) · ✗ 28 % (+9, total des réactifs) |
| 24 | `curseur` M | n(alcool) de 1,0 à 10 mol, pour 1,00 mol d'acide : palier et rendement suivent. Consigne : dépasser 90 %, puis essayer d'atteindre 100 % | 3,0 mol donne 90 % ; 10 mol donne 97 %. `apres` : le rendement s'approche de 100 %, sans l'atteindre |
| 25 | `eau-pari` P | Retour à 1,00 mol et 1,00 mol. L'eau est retirée du ballon à mesure qu'elle se forme. « La quantité d'ester… » | ✗ « s'arrête encore à 0,67 mol » (+10) · « dépasse 0,67 mol et monte vers 1 mol » · ✗ « baisse, puisqu'on retire un produit » (+10). `apres` : Q_r reste sous K |
| 26 | `plus-vite-plus-loin` Q | Le parfumeur a assez d'ester à 0,67 mol. Il le veut seulement plus tôt. « Il va… » | ✓ chauffer et ajouter de l'acide sulfurique · ✗ doubler la quantité d'alcool de départ (CINTH) · ✗ retirer l'eau à mesure qu'elle se forme (CINTH). `apres` : verdict du pari de l'étape 3, les quatre gestes rangés |
| | **6. Au bac** | | |
| 27 | `bac23-geste` modèle rédigé, Q | PC 2023 N, §3 : énoncé, courbes C₁ et C₂, 3-1 rédigée. « Pour 3-2, premier geste : » | ✓ voir quelle courbe atteint son palier d'abord · ✗ voir quelle courbe a le palier le plus bas (CATA) · ✗ comparer les deux quantités de départ (+11). `apres` : C₁, avec la phrase de justification |
| 28 | `bac23-compo` Q | 3-3 : palier lu, 0,30 mol d'acide ; départ 0,90. « À l'équilibre, l'ester : » | ✓ 0,60 mol · ✗ 0,30 mol (XMAX) · ✗ 0,90 mol (TOT). `apres` : la ligne entière ; 3-4 et 3-5 rédigées |
| 29 | `bac23-ajout` D, Q | 3-6 : 0,1 mol d'acide de plus ; Q_r = 3 < 4 ; 3y² − 4y + 0,12 = 0 ; y = 0,031 mol. « Nouveau rendement : » | ✓ 70 % · ✗ 67 % (KQ, K constante donc r constant) · ✗ 63 % (+9, réactif en excès) |
| 30 | `bac13-k` Q | PC 2013 R : énoncé, figure ; l'élève lit x_éq = 67 mmol. 2-5 : « K = ? » | ✓ 4,1 · ✗ 2,0 (ALG) · ✗ 0,24 (+4) |
| 31 | `bac13-exces` Q | 2-6 : 150 mmol d'acide, 100 mmol d'éthanol, x′_éq = 78,5 mmol. « La ligne qui le prouve : » | ✓ 78,5²/(71,5 × 21,5) ≈ 4,0 · ✗ 78,5²/(21,5 × 21,5) ≈ 13 (+7) · ✗ 78,5/(71,5 × 21,5) ≈ 0,05 (+3). `apres` : même K, avec d'autres quantités |
| 32 | `bac12-rendement` Q | PC 2012 N, 2-3-a : 38,5 g d'alcool ROH, 2 g d'ester, mélange équimolaire. « r = ? » | ✓ 4,1 % · ✗ 5,2 % (+12, rapport des masses) · ✗ 67 % (N0, valeur récitée). `apres` : les deux tiers valent pour un alcool primaire ; celui-ci est très encombré |
| 33 | `bac12-methodes` Q | 2-3-b : deux méthodes pour augmenter ce rendement. | ✓ un réactif en excès ; l'eau éliminée · ✗ un catalyseur ; un chauffage plus fort (CATA, CHAUF) · ✗ un catalyseur ; un réactif en excès (CATA) |
| 34 | `retour` Q | 1,00 mol d'un acide cher. On veut plus de 0,90 mol d'ester, sans attendre des mois. « On prend… » | ✓ 4 mol d'éthanol et de l'acide sulfurique · ✗ 1 mol d'éthanol et de l'acide sulfurique (CATA) · ✗ 4 mol d'éthanol à froid, sans catalyseur (CINTH). `apres` : 0,93 mol ; un geste de chaque sorte |
| 35 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège | |

Toutes les étapes sauf la dernière portent une action. Étape modèle rédigé : 27 (avec 28 et 29), une raison par ligne.

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/esterification-hydrolyse/items.yaml` (préfixe `mc.physics.pc_esterification_hydrolyse.`) ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| CATA (`catalyseur-augmente-rendement`) | le catalyseur donne plus d'ester | **`catalyseur-pari`** (27, 33, 34) |
| CHAUF (`chauffage-augmente-rendement`) | chauffer donne plus d'ester | **`chauffer`** (33) |
| TOT (`esterification-totale`) | avec du temps, tout réagit | **`depart-ester`** (9, 10, 28) |
| XMAX (`avancement-final-egale-maximal`) | x_f pris égal à x_max ; colonnes confondues | **`calcul-xeq`** (10, 28) |
| IDEN (`mauvaise-identification-ester`) | acide, anhydride et ester confondus | **`groupes`** (5, 7, 8) |
| NOM (`nomenclature-radicaux-inverses`) | les deux parties du nom échangées | **`nommer`** (7, 8) |
| KQ (`confond-k-et-qr`) | Q_r toujours égal à K, ou K qui bouge | **`exces-qr`** (2, 29) |
| ARRET (`equilibre-percu-comme-arret`) | à l'équilibre, plus rien ne réagit | **`dynamique`** |
| OBST (`obstacle-physique-invente`) | l'ester ou l'eau empêche les rencontres | `dynamique` |
| ALG (`erreur-algebre-k-tau`) | racine ou carré oubliés | **`k-quatre`** (15, 16, 17, 30) |
| N0 (`tau-depend-de-n0`) | plus de matière change la proportion ; ou 2/3 récité partout | **`rappel`** (32) |
| CINTH (`cinetique-thermodynamique-confondues`) | plus vite veut dire plus loin | **`plus-vite-plus-loin`**, pari en 3 (9, 34) |
| +1 | le carbone de CO oublié dans le nom | `sav-acide` (6) |
| +2 | acide et alcool confondus | `sav-acide` |
| +3 | l'eau absente de l'équation ou du quotient | **`eau-compte`** (5, 31) |
| +4 | quotient renversé, ou même K pour les deux sens | **`k-hydrolyse`** (13, 14, 30) |
| +5 | sans catalyseur, un ester et de l'eau ne réagissent pas | `depart-ester` |
| +6 | l'excès ne change rien, ou l'ester double avec l'alcool | **`exces-pari`** |
| +7 | on oublie ce qui restait, ou l'excès | `exces-qr` (31) |
| +8 | une racine impossible est gardée | **`exces-calcul`** |
| +9 | rendement compté sur le réactif en excès, ou sur le total | **`rendement`** (29) |
| +10 | retirer un produit ne change rien, ou fait baisser la quantité d'ester | **`eau-pari`** |
| +11 | on cherche le catalyseur dans les quantités de départ | `bac23-geste` |
| +12 | rapport des masses pris pour un rapport de quantités | `bac12-rendement` |

+9 : la bible C10 la signale parmi les pièges, sans identifiant dans `items.yaml`.

## 6. Au bac (B6)

Tous les sujets ci-dessous sont PC (filière SPC). Les deux sujets SM transcrits (2021 N, 2016 R) n'ont pas d'estérification ; la bible cite des sujets 2026 PC N, SM R et SVT N, **non transcrits** : rien n'en est
repris ici.

| Sujet | Rôle | Valeurs, recalculées ici |
|---|---|---|
| [PC 2023 N](https://www.alloschool.com/element/142476), ex. 1, §3 (3,25 pts) `bk-2023-n-x1` | exemple commenté : 27 à 29 | C₁ catalysée ; 0,30 / 0,30 / 0,60 / 0,60 mol ; t½ ≈ 3,5 h ; r = 66,7 %, puis 70,1 % |
| [PC 2013 R](https://www.alloschool.com/element/94461), chimie, partie 2, §2 (2,75 pts) `bk-2013-r-x1c` | complété par l'élève : 30, 31 | x_éq = 67 mmol ; t½ = 6,8 min ; K = 4,1 ; 4,01 avec x′_éq = 78,5 |
| [PC 2012 N](https://www.alloschool.com/element/94452), chimie, partie 1, §2 (2,5 pts) `bk-2012-n-x1` (banque `transformations-deux-sens`) | 32 et 33 | n(ROH) = 0,250 mol ; n(E) = 0,0102 mol ; r = 4,1 % |
| [PC 2018 N](https://www.alloschool.com/element/57726), ex. I, partie 2 (2,25 pts) `bk-2018-n-x1` | gabarits 2, 3, 7 | r = 60 % |
| [PC 2025 R](https://www.alloschool.com/element/145799), ex. 1, §2 (2 pts) `bk-2025-r-x1b` | gabarit 8 | n_r = 3,30·10⁻² mol ; x = 6,70·10⁻² mol ; r = 67,0 % |
| [PC 2015 N](https://www.alloschool.com/element/94472), ex. 1, partie 2, §2 (2,5 pts) `bk-2015-n-x1c` | gabarit 7 ; 2-4 : leçon suivante | acide limitant, 2,00·10⁻² mol ; r = 75 % |
| [PC 2015 R](https://www.alloschool.com/element/94476), ex. 1, partie 2 (3 pts) `bk-2015-r-x1b` | gabarits 4 et 7 | 0,166 / 0,166 / 0,334 / 0,334 mol ; r = 66,8 % |
| [PC 2012 R](https://www.alloschool.com/element/94455), chimie, partie 2 (4 pts) `bk-2012-r-x1b` (banque `suivi-temporel-vitesse`) | gabarits 3 et 4, sens hydrolyse | 0,100 mol d'ester, 1,94 mol d'eau ; x_f = 0,085 ; K = 0,26 |

**PC 2023 N.** « On réalise deux mélanges équimolaires de l'acide éthanoïque avec du méthanol CH₃OH : n₀(CH₃COOH) = n₀(CH₃OH) = 0,9 mol. » « Le suivi temporel de la quantité de matière n_a de l'acide
éthanoïque dans chaque mélange, à une même température θ, a permis d'obtenir les courbes C₁ et C₂ de la figure ci-contre. L'une des deux courbes est obtenue en utilisant un catalyseur pour l'un des deux
mélanges. » « 3-2 Indiquer, en justifiant la réponse, la courbe correspondant à la réaction utilisant le catalyseur. » (0,5) « 3-3 Déterminer la composition du mélange réactionnel à l'équilibre. » (0,5)
« 3-4 Trouver la valeur de t_{1/2}, le temps de demi-réaction dans le cas de la transformation chimique correspondant à la courbe C₂. » (0,5) « 3-5 Calculer le rendement de la transformation chimique
étudiée. » (0,75) « 3-6 Quand l'état d'équilibre est atteint, on ajoute à l'un des deux mélanges réactionnels la quantité de matière n = 0,1 mol d'acide éthanoïque. Sachant que la constante d'équilibre de la
transformation chimique étudiée est K = 4, trouver la nouvelle valeur du rendement de cette transformation. » (0,5) 3-1 (0,5) demande l'équation.
**Rédaction de 3-3 à 3-6** : n_a passe de 0,90 à 0,30 mol, donc x_éq = 0,60 mol. À t½, x = 0,30 et n_a = 0,60 mol : C₂ le donne vers 3,5 h. r = 0,60/0,90 = 66,7 %. Après l'ajout, l'acide vaut 0,40 mol et
Q_r = 0,60²/(0,40 × 0,30) = 3 < 4 : sens direct. (0,60 + y)² = 4(0,40 − y)(0,30 − y) donne 3y² − 4y + 0,12 = 0 ; y = 0,031 mol, l'autre racine dépassant 0,30. x = 0,631 mol. Le limitant est maintenant
le méthanol, 0,90 mol : r = 70,1 %.

**PC 2013 R.** « On pose un ballon, contenant une quantité de matière n₀ = 100 mmol d'acide méthanoïque, dans un bain marie de température constante, puis on lui ajoute une quantité de matière n = n₀ = 100
mmol d'éthanol et quelques gouttes d'acide sulfurique concentré, on obtient ainsi un mélange de volume constant V = 25 mL. » « 2-5 Déterminer la constante d'équilibre K associée à cette réaction. » (0,5)
« 2-6 On mélange dans les mêmes conditions expérimentales précédentes, la quantité de matière n₁ = 150 mmol d'acide méthanoïque avec la quantité de matière n₂ = 100 mmol d'éthanol. S'assurer que la nouvelle
valeur de l'avancement de la réaction à l'équilibre est x'_eq = 78,5 mmol. » (0,75) La question 2-4 (vitesse à t = 20 min) appartient à `cinetique` : l'annoncer, ne pas la refaire.

**PC 2012 N.** « Pour synthétiser l'ester E (acétate de linalyle), on chauffe à reflux un mélange équimolaire constitué d'acide éthanoïque et de l'alcool ROH, en présence d'un catalyseur convenable. »
« Partant d'une masse m_A = 38,5 g d'alcool ROH, on obtient à la fin de la réaction une masse m_E = 2 g d'ester E. » « Calculer le rendement r de cette réaction. » (1) « Proposer deux méthodes différentes
permettant l'augmentation du rendement de cette réaction. » (0,5) M(ROH) = 154, M(E) = 196 g·mol⁻¹. Remplacer l'acide par son anhydride est aussi une bonne réponse : `apres` l'annonce.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse. Poids R / E / P : PC 50/15/35, SM 45/15/40, SVT 60/15/25.

| # | id | Niveau | Tirage et réponse | PC, SM ; SVT | Leurres |
|---|---|---|---|---|---|
| 1 | `est-groupes` | R, 1 | formule tirée parmi acide, alcool, ester, anhydride (2 à 5 C) : nommer le groupe, ou choisir la formule | 2.4.1.1 ; 2.4.8.1 | IDEN, +2 |
| 2 | `est-nommer` | R, 1 | acide à i carbones (1 à 4), alcool linéaire à j carbones, i + j ≤ 5 : nom de l'ester, ou formule depuis le nom ; i ≠ j | 2.4.1.4 ; 2.4.8.4 | NOM, +1 |
| 3 | `est-equation` | R, 2 | mêmes tirages : compléter l'estérification ou l'hydrolyse ; retrouver acide et alcool | 2.4.1.2, 3 ; 2.4.8.2, 3 | NOM, IDEN, +3 |
| 4 | `est-k` | R, 2 | mélange équimolaire n₀ ∈ [0,05 ; 1,0] mol, x_f ∈ [0,60 ; 0,72]·n₀ : K ; ou K donnée : composition. Variante hydrolyse, avec excès d'eau (forme 2012 R) | 2.2.2.4, 2.4.1.8 ; 2.4.8.6, 9 | ALG, XMAX, +3, +4 |
| 5 | `est-exces` | P, 3 | a ∈ [0,10 ; 1,0] mol, b/a ∈ {1,5 ; 2 ; 3 ; 4}, K = 4,0 : vérifier un x_éq donné (forme 2013 R), ou le calculer | 2.4.1.7, 8 ; 2.4.8.6, 8, 9 | +6, +7, +8, KQ |
| 6 | `est-ajout` | P, 3 | palier équimolaire, puis ajout de 10 à 100 % d'un réactif : Q_r, sens, nouveau rendement (forme 2023 N, 3-6) | 2.4.1.7, 8 ; 2.4.8.6, 8, 9 | KQ, +7, +9 |
| 7 | `est-rendement` | P, 2 | masse d'acide, volume et ρ d'alcool, masse d'ester : limitant, puis r ∈ [4 ; 95] % (formes 2015 N, 2015 R, 2012 N) | 2.4.2.6 ; 2.4.9.6 | +9, +12 |
| 8 | `est-dosage` | E, 2 | acide restant dosé par la soude : C_B ∈ [0,5 ; 2,0] mol·L⁻¹, V_E ∈ [8 ; 24] mL : n restant, x_f, r (forme 2025 R) | 2.4.1.8 ; 2.4.8.9 | XMAX (n restant pris pour x), mL laissés |
| 9 | `est-leviers` | E, 1 | quatre courbes, ou un geste tiré (catalyseur, chauffage, excès, eau retirée, départ de l'ester) : effet sur la durée, effet sur le palier ; lecture de t½ | 2.4.1.5, 6, 7 ; 2.4.8.5, 7, 8 | CATA, CHAUF, CINTH, ARRET |

Poids forts : `est-k`, `est-rendement`, `est-ajout`. Faibles : `est-groupes`, `est-leviers`. Au dosage (gabarit 8), l'acide sulfurique du catalyseur consommerait aussi de la soude : l'énoncé tiré dit « sans
catalyseur » ou « le catalyseur est négligé ».

## 8. Contrôles, histoire, incertitudes

- **Recalculé, leçon** : K = 4 : (2/3)²/(1/3)² = 4 ; n₀ = 0,30 : x = 0,20, sans la racine 0,24 ; n₀ = 2,0 : 1,33 mol, soit 67 %, sans la racine 80 %. Excès : 3x² − 12x + 8 = 0, Δ = 48, x = 0,845 et 3,15 ;
  1 + 3 mol : 0,903 ; 1 + 4 mol : 0,930 ; 1 + 10 mol : 0,974. Ajout : (4/9)/[(1/3)(4/3)] = 1,0 ; en oubliant l'alcool déjà là : 1,33. Total de 1,00 et 2,00 mol : le même 0,845 par les deux chemins.
- **Recalculé, sujets** : tableau du §6 ; 2013 R : 78,5² = 6162, 71,5 × 21,5 = 1537, rapport 4,01 ; 2012 N : 2/196 = 0,0102 et 38,5/154 = 0,250 ; rapport des masses 5,2 %.
- **Coquille d'un sujet** : PC 2015 N imprime « ρ = 0;78g.L⁻¹ » ; lire 0,78 g·mL⁻¹, et le dire sous la citation.
- **Histoire (une seule place, étape 11)** : Berthelot et Péan de Saint-Gilles, « Recherches sur les affinités », 1862-1863. L'estérification « was never complete but reached a state of equilibrium » [V]
  (<https://encyclopedia.com/science/dictionaries-thesauruses-pictures-and-press-releases/pean-de-saint-gilles-l>) ; équilibre dépendant des quantités [V]
  (<https://en.wikipedia.org/wiki/L%C3%A9on_P%C3%A9an_de_Saint-Gilles>). **Leur départ depuis l'ester et l'eau, et le chiffre des deux tiers, ne sont pas établis par ces pages** : [À VÉRIFIER]. L'étape présente
  donc l'expérience comme celle de la leçon, dont le résultat se calcule avec K, et cite les deux chimistes pour l'équilibre seulement.
- **Température** : « La réaction étant presque athermique, une variation de la température n'a aucune influence sur l'état d'équilibre » [S] (<https://fr.wikipedia.org/wiki/Est%C3%A9rification>). Même page : 67 %, 60 %
  et 5 % selon la classe de l'alcool, pour la fiche facultative ; elle ne donne pas K. Un rendement d'« about 65% » à température ambiante pour l'éthanoate d'éthyle [S] (<https://en.wikipedia.org/wiki/Ethyl_acetate>).
- **K = 4,0** est une valeur de cours, pour un alcool primaire ; les sujets donnent 4 (2023 N) et 4,1 (2013 R, calculé). « 0,05 mol après un jour » (étape 9) est une valeur du modèle, pas une mesure.
- **« Encombré »** (étape 32) : le linalol est un alcool tertiaire (3,7-diméthylocta-1,6-dién-3-ol : le carbone 3 porte OH, un méthyle et deux chaînes) ; la leçon n'en dit pas plus.
- **Points ouverts** : les conceptions « + » ; la date où les noms de première sont vus en BIOF ; transcrire les sujets 2026 (PC N, SM R, SVT N), qui donneraient enfin un sujet SVT.
