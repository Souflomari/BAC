# Spec v3 : les piles (`pc/piles`)

> Plan d'auteur pour `/pilote/piles` (fichiers `piles-*.js`), pour **toutes les filières** : SM, PC, SVT. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> [`09`](../09-regles-du-mouvement.md). Fiche : bible C8 (`docs/bible/03-chimie.md` l. 670-731). Sujets : `docs/sujets/pc/piles.md`, `docs/sujets/pc/evolution-spontanee.md` (2012 N),
> `docs/sujets/_incoming/`, banque `content/pc/piles/bank.yaml`. Leçon minée, non portée : `content/pc/piles/`. Avant : [`evolution-spontanee`](evolution-spontanee.md).
> Après : [`electrolyse`](electrolyse.md) (SM et PC).
>
> **38 étapes**, 8 gabarits. Plan relu et corrigé le 2026-12-25, avant l'écriture ; ce qui a changé, et pourquoi : §9.

## 1. Portée

### 1.1 Le cadre, mot pour mot

« 2- Transformations spontanées dans les piles et récupération de l'énergie », sous-domaine 2.3 « Sens d'évolution d'un système chimique » : 10 % en PC et en SM, 7 % en SVT.

| PC p. 15-16, SM p. 17 | SVT p. 12 | Libellé (PC) | Étapes |
|---|---|---|---|
| `2.3.2.1` | `2.3.7.1` | « Schématiser une pile (schéma conventionnel, schéma) » | 5, 17, 20 |
| `2.3.2.2` | `2.3.7.2` | « Déterminer le sens de déplacement des porteurs de charges dans une pile en utilisant le critère d'évolution spontanée. » | 6, 7, 9 à 11 |
| `2.3.2.3` | `2.3.7.3` | « Interpréter le fonctionnement d'une pile en disposant d'une information parmi les suivantes : le sens de du courant électrique, la f.é.m , les réactions aux électrodes, la polarité des électrodes ou le mouvement des porteurs de charges. » (« de du » : [sic]) | 12 à 16, 20, 21, 26, 29 |
| `2.3.2.4` | `2.3.7.4` | « Ecrire les équations des réactions aux électrodes (avec double flèche) et l'équation bilan lors du fonctionnement de la pile (avec une seule flèche). » | 18, 19, 32 |
| `2.3.2.5` | `2.3.7.5` | « Etablir la relation entre les quantités de matière des espèces formées ou consommées, l'intensité du courant et la durée de fonctionnement de la pile. Utiliser cette relation pour déterminer d'autres grandeurs (quantité d'électricité, l'avancement de la réaction, variation de masse…). » (SVT : « Exploiter cette relation ») | 22 à 25, 27, 28, 30, 31, 33 à 36 |

- **Un même numéro ne désigne pas la même chose** : `2.3.2.x` (PC, SM) et `2.3.7.x` (SVT). Chaque gabarit porte un objet `capacites` par filière.
- Annexe PC p. 24, SM p. 26 : « Transfert spontané d'électrons entre des espèces chimiques (mélangées ou séparées) de deux couples Ox/Red de type ion métallique/métal, Mⁿ⁺/M(s). » ; « Constitution
  et fonctionnement d'une pile : Observation du sens de circulation du courant électrique, mesure de la force électromotrice E (f.é.m), mouvement des porteurs de charges, rôle du pont salin (jonction
  électrolytique), réactions aux électrodes. » ; « La pile un système hors équilibre au cours de son fonctionnement en générateur. […] » ; « La pile à l'équilibre "pile usée" : quantité d'électricité
  maximale débitée dans un circuit. » Le cadre SVT n'a pas d'annexe : ses cinq libellés, identiques, portent la même leçon.
- TP (PC p. 28, SM p. 29) : « 6- Constituants et fonctionnement d'une pile. » Le niveau expérimental passe par l'ampèremètre et le voltmètre (15, 16) et par le gabarit 3.

### 1.2 Hors de cette leçon
- Potentiels standard, loi de Nernst, calcul de E à partir de K : aucun libellé [DÉDUIT]. La f.é.m. se **mesure** et donne la polarité ; elle ne se calcule pas.
- Chute de la tension en charge (E − r·I), piles commerciales, accumulateurs : la recharge est dans `electrolyse`.
- Pile à combustible : ses couples ne sont pas de type Mⁿ⁺/M, le seul que cite l'annexe du cadre. PC 2010 N en pose une : le sujet reste dans la banque, il n'entre ni dans la leçon ni dans les gabarits.

### 1.3 Ce que l'élève sait déjà
- `evolution-spontanee` : Q_r sans les solides, exposants, Q_r,i face à K, le seuil est K et non 1 ; une lame de zinc et des ions Ni²⁺ dans **un seul** bécher (`redox-qr`, `redox-sens`, `redox-qui`) ; oxydé, réduit.
  Elle annonce : « Dans une pile, c'est ce critère qui donne le sens du courant : chapitre suivant. » Les étapes 3 et 4 retestent, sur Zn + Ni²⁺ (l'énigme montre déjà le cuivre qui se dépose).
- Elle a déjà traité la question 1 des sujets 2012 N et 2011 R, et les questions 1 et 2 de 2017 N : on ne les refait pas.
- Courant électrique, sens conventionnel, masse molaire : tronc commun. La demi-équation d'un couple se rappelle à l'étape 4 ; l'année où elle s'apprend n'a pas été vérifiée, la leçon n'en dit rien.

## 2. L'énigme et la chaîne des idées

**L'énigme (`melange`, puis `separer-pari`).** Une lame de zinc dans une solution bleue de sulfate de cuivre : du cuivre se dépose, le bleu pâlit. La réaction libère de l'énergie, et elle ne donne que de la chaleur. **Et si on
séparait les deux réactifs, chacun dans son bécher ?** L'énigme ne parle ni d'électrons ni de K : c'est le contrôle des acquis qui suit (B11). Réponse aux étapes 6 et 7 ; retour à l'étape 37.

**Le fil : « la même réaction, mais les électrons n'ont plus qu'un chemin : le fil. »**

1. Mélangés, les réactifs échangent leurs électrons sur place : de la chaleur → 2. on les sépare, chaque métal avec ses ions → 3. le fil seul ne suffit pas : des charges s'accumuleraient → 4. le pont salin laisse
passer des **ions**, le fil des **électrons** → 5. Q_r,i < K donne le sens de la réaction, donc le sens des électrons → 6. le courant va à l'inverse, il sort par la borne + → 7. oxydation = anode, et c'est ici la
borne − → 8. la polarité vient de la réaction, pas du métal → 9. une seule mesure suffit pour tout retrouver → 10. le schéma conventionnel range tout → 11. deux demi-équations, autant d'électrons cédés que
captés → **pause, rappel** → 12. compter le courant, c'est compter les électrons : Q = I·Δt = n(e⁻)·F → 13. des électrons à la matière, puis à la masse, avec un signe → 14. Q_r monte vers K : la pile
s'use → 15. le premier réactif épuisé fixe Q_max → 16. le bac → 17. retour au bécher.

**Valeurs de la leçon** : pile zinc-cuivre, 50 mL de chaque solution à 0,10 mol·L⁻¹, K = 5·10³⁶ (donnée du sujet PC 2012 N), I = 50 mA, F = 9,65·10⁴ C·mol⁻¹, M(Zn) = 65,4 g·mol⁻¹. Aucun résultat de la
leçon n'est la réponse d'un sujet cité.

## 3. La figure-clé : deux béchers, un fil, un pont

Scène `circuit` (type existant, `dipole-rc-scenes-a.js`), avec **un jeu nouveau `pile`** : la boucle garde ses rails et ses flèches (`fleche`, `charge`) ; le bas de la boucle devient deux béchers (la fonction
`becher` de `cinetique-scenes-a.js`), deux lames, un pont salin. Un seul paramètre `u` fait avancer électrons, ions et usure des lames (règles M). **Les électrons ne sortent jamais des métaux ; les ions ne sortent
jamais des solutions et du pont.** Un porteur dessiné en représente un très grand nombre, et la figure le dit.

**Repli, si le jeu nouveau ne tient pas au téléphone** : la même figure, fixe, dans la scène `bac` ; à chaque étape une flèche ou une étiquette paraît (paramètre 0 → 1), sans porteur en mouvement. Aucune question ne dépend
d'une animation : chaque `reveal` a sa version « la flèche paraît » ou « le nombre s'affiche ».

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `melange` | un bécher, la lame de zinc, le dépôt rouge ; `reveal` : le thermomètre monte |
| 2 | `demi-pile` | deux béchers : chaque lame dans une solution de ses ions |
| 3 | `fil-pari` | un fil et un ampèremètre relient les lames ; `reveal` : 0 |
| 4 | `pont` | le pont salin se pose ; l'ampèremètre dévie ; `reveal` : des ions dans le pont |
| 5 | `pont-sens` | la loupe sur le pont ; `reveal` : NO₃⁻ vers le zinc, K⁺ vers le cuivre |
| 6 | `sens` | les électrons dans le fil, du zinc vers le cuivre |
| 7 | `courant-pari` | `reveal` : la flèche I, à l'inverse |
| 8 | `pole` | `reveal` : les signes + et − |
| 9 | `anode-pari` | `reveal` : « oxydation, anode » et « réduction, cathode » |
| 10 | `renverser-pari` | l'argent remplace le zinc ; `reveal` : toutes les flèches se retournent |
| 11 | `conventionnel` | le montage se range en une ligne |
| 12 | `masse` | la durée avance ; `reveal` : une lame maigrit, l'autre s'épaissit |
| 13 | `usee-pari` | l'axe de Q_r paraît ; `reveal` : le curseur monte vers K |
| 14 | `limitant-pari` | `reveal` : plus d'ions Cu²⁺, I = 0, la lame de zinc est encore là |

**Ses paris de prédiction** : `melange`, `separer-pari`, `fil-pari` (l'idée centrale), `volta-pari`, `courant-pari`, `renverser-pari`, `usee-pari`, `limitant-pari`.

**Autres scènes, toutes existantes** : `echelle` en mode oxydoréduction (`evolution-spontanee-scenes-a.js`) pour Q_r et K ; `bac` pour les équations et les sujets ; `quiz` ; `end`. L'ancien banc de piles
(`content/pc/piles/media/`) est à miner, pas à reprendre.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation. ✓ juste ; ✗ leurre (→ conception du §5). Un pari de prédiction n'affiche aucun verdict avant la figure.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `melange` P | La lame de zinc dans la solution bleue : dépôt rouge, bleu plus pâle. « L'énergie libérée devient ici… » | « de la chaleur » · ✗ « un courant électrique » (+1) · ✗ « une réserve dans le cuivre » (NATURE). `reveal` : le thermomètre monte. Aucune température écrite (non sourcée) |
| 2 | `separer-pari` P | Le zinc dans un bécher, la solution bleue dans un autre. « Pour que du cuivre se dépose encore, il faut… » | ✗ « remettre le zinc dans la solution bleue » (NATURE) · « relier les deux béchers » · ✗ « seulement attendre plus longtemps » (NATURE). L'étape 7 tranche |
| | **1. Ce qu'il faut savoir** | | |
| 3 | `sav-critere` V | « Avant de répondre, un rappel… » Zn + Ni²⁺ ⇄ Zn²⁺ + Ni, K = 10¹⁸ (sujet 2011 R) ; les deux ions à la même concentration, donc Q_r,i = 1. « Le système évolue… » | ✓ « dans le sens direct (1) » · ✗ « dans aucun des deux sens » (QR) · ✗ « dans le sens inverse (2) » (QR). Bouton « Je le sais » vers l'étape 5 |
| 4 | `sav-demi` V | « L'ion Ni²⁺ devient un atome de nickel. C'est… » | ✓ « une réduction : il capte 2 e⁻ » · ✗ « une oxydation : il capte 2 e⁻ » (POL) · ✗ « une oxydation : il cède 2 e⁻ » (POL) |
| | **2. Construire la pile** | | |
| 5 | `demi-pile` Q | Chaque lame plonge dans une solution de ses propres ions : c'est une demi-pile. « Avec une lame d'argent, on prend une solution… » | ✓ d'ions Ag⁺ · ✗ d'ions Cu²⁺ (CONST) · ✗ d'ions Zn²⁺ (CONST). Fiche : pile Daniell |
| 6 | `fil-pari` P | Un fil et un ampèremètre relient les deux lames ; les solutions ne sont pas reliées. « L'ampèremètre indique… » | ✗ « un courant qui dure » (CONST) · « un courant nul » · ✗ « un courant qui grandit » (CONST) |
| 7 | `pont` Q | On pose un pont salin : un tube rempli d'une solution de nitrate de potassium. L'ampèremètre dévie. « Dans le pont circulent… » | ✓ des ions · ✗ des électrons (CONST) · ✗ des atomes (CONST). `apres` : verdict du pari 2 ; phrase forte : « Électrons dans le fil, ions dans les solutions et le pont. » |
| 8 | `volta-pari` P, histoire | 1800 : Volta empile des disques de zinc et de cuivre, séparés par du carton. « Pour obtenir un courant qui dure, le carton doit être… » | ✗ « bien sec » (CONST) · « trempé dans l'eau salée » · ✗ « trempé dans l'huile » (CONST) |
| 9 | `pont-sens` Q | Au zinc, des ions Zn²⁺ passent dans la solution. « Pour qu'elle reste neutre, le pont y envoie… » | ✓ des ions NO₃⁻ · ✗ des ions K⁺ (CONST) · ✗ des électrons (CONST) |
| | **3. Le sens** | | |
| 10 | `sens` Q | Q_r,i = 1 < K : sens direct. « Les électrons vont… » | ✓ « du zinc au cuivre, par le fil » · ✗ « du cuivre au zinc, par le fil » (POL) · ✗ « du zinc au cuivre, par le pont » (CONST) |
| 11 | `courant-pari` P | Les électrons vont du zinc au cuivre. « Dans le fil, le courant I va… » | ✗ « du zinc au cuivre » (COUR) · « du cuivre au zinc » · ✗ « dans les deux sens » (COUR) |
| 12 | `pole` Q | Dans le fil, le courant va de la borne + à la borne −. « La borne + est… » | ✓ « la lame de cuivre » · ✗ « la lame de zinc » (POL) · ✗ « chacune à son tour » (POL) |
| 13 | `anode-pari` Q | L'**anode** est l'électrode où a lieu l'oxydation. « Dans cette pile, l'anode est… » | ✓ « la lame de zinc » · ✗ « la lame de cuivre » (POL) · ✗ « les deux lames » (POL) |
| 14 | `renverser-pari` P | On remplace le zinc par de l'argent (couple Ag⁺/Ag). De l'argent se dépose. « La lame de cuivre devient… » | ✗ « la borne +, comme avant » (POL) · « la borne −, cette fois » · ✗ « tantôt +, tantôt − » (POL) |
| | **4. Une mesure, et tout se retrouve** | | |
| 15 | `ampere` Q | Un ampèremètre affiche un nombre positif quand le courant y entre par A et en sort par COM. Pile zinc-cuivre, 50 mA ; COM est relié **à la lame de cuivre**. « Il affiche… » | ✓ −50 mA · ✗ +50 mA (+2) · ✗ 0 mA (+2) |
| 16 | `fem` Q | Une pile de deux métaux X et Y ne débite pas. Voltmètre : V sur X, COM sur Y ; affichage **négatif**. « La borne + est… » | ✓ la lame Y · ✗ la lame X (FEM) · ✗ « impossible à savoir ainsi » (FEM) |
| 17 | `conventionnel` Q | On écrit la borne − à gauche, la borne + à droite, les métaux aux extrémités, le pont au milieu. Pile cuivre-argent de l'étape 14. « Son schéma conventionnel : » | ✓ ⊖ Cu / Cu²⁺ // Ag⁺ / Ag ⊕ · ✗ ⊖ Ag / Ag⁺ // Cu²⁺ / Cu ⊕ (POL) · ✗ ⊖ Cu²⁺ / Cu // Ag / Ag⁺ ⊕ (+3) |
| | **5. Les équations** | | |
| 18 | `demi-eq` Q | Pile zinc-cuivre. « À la borne −, on écrit… » | ✓ Zn ⇄ Zn²⁺ + 2 e⁻ · ✗ Zn²⁺ + 2 e⁻ ⇄ Zn (POL) · ✗ Cu²⁺ + 2 e⁻ ⇄ Cu (POL). `apres` : double flèche aux électrodes, une seule flèche pour le bilan : le programme le demande |
| 19 | `bilan-electrons` D, Q | Pile cuivre-argent : Cu ⇄ Cu²⁺ + 2 e⁻ ; Ag⁺ + e⁻ ⇄ Ag. « Le bilan : » | ✓ Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag · ✗ Cu + Ag⁺ → Cu²⁺ + Ag (NB-E) · ✗ 2 Cu + Ag⁺ → 2 Cu²⁺ + Ag (NB-E) |
| 20 | `lire-schema` Q | ⊖ Fe / Fe²⁺ // Cu²⁺ / Cu ⊕. « Quand la pile débite, la lame qui maigrit est… » | ✓ « celle de fer » · ✗ « celle de cuivre » (POL) · ✗ « l'une et l'autre » (+4) |
| 21 | `rappel` V, pause | Dans une pile nickel-cuivre, la lame de nickel perd de la masse. « La borne + est… » | ✓ la lame de cuivre · ✗ la lame de nickel (POL) · ✗ « impossible à dire sans K » (+5). **Position : 21/38, 55 %** |
| | **6. Compter les électrons** | | |
| 22 | `charge` D, **nombre** | Une mole d'électrons porte F = 9,65·10⁴ C, donc Q = I·Δt = n(e⁻)·F. La pile débite 50 mA pendant 1 h. | n(e⁻) = 1,865·10⁻³ mol. Erreurs nommées : minutes, heures, mA, F oublié |
| 23 | `matiere` Q | Zn ⇄ Zn²⁺ + 2 e⁻. « n(Zn) consommé = ? » | ✓ n(e⁻)/2 · ✗ n(e⁻) (NB-E) · ✗ 2·n(e⁻) (NB-E) |
| 24 | `masse` **nombre** | M(Zn) = 65,4 g·mol⁻¹. « Δm de la lame de zinc, en mg, avec son signe » | −61 mg. Erreurs nommées : signe (+4), facteur 2 (NB-E), grammes |
| 25 | `avancement` Q | 2 Cr + 3 Cu²⁺ → 2 Cr³⁺ + 3 Cu. « Pour un avancement x, la pile a débité… » | ✓ Q = 6·x·F · ✗ Q = 3·x·F (NB-E) · ✗ Q = 2·x·F (NB-E) |
| | **7. La pile s'use** | | |
| 26 | `usee-pari` P | La pile débite. « Pendant ce temps, Q_r… » | ✗ « diminue » (USE) · ✗ « reste constant » (ILL) · « augmente » |
| 27 | `limitant-pari` P | Lame de zinc : 1,31 g, soit 2,0·10⁻² mol. Solution : 50 mL d'ions Cu²⁺ à 0,10 mol·L⁻¹. « S'épuise d'abord… » | ✗ « la lame de zinc » (LIM) · « les ions Cu²⁺ » · ✗ « les deux en même temps » (LIM) |
| 28 | `duree-max` D, **nombre** | Q_max = 2·n(Cu²⁺)·F ; I = 50 mA, supposée constante. « Δt_max, en heures » | 5,4 h. Erreurs nommées : calcul sur la lame (LIM), un électron (NB-E), secondes |
| | **8. Au bac** | | |
| 29 | `bac24-geste` modèle rédigé, Q | PC 2024 R, énoncé. « Premier geste : » | ✓ « lire la borne COM et le signe » · ✗ « comparer Q_r,i à K » (+5) · ✗ « écrire l'équation bilan » (+5). `apres` : questions 1 et 2 rédigées |
| 30 | `bac24-ligne` Q | Question 3 : le sujet donne la relation. « Dans Δm = I.Δt.M(Fe)/(2.F), le 2 vient de… » | ✓ « chaque ion Fe²⁺ capte 2 électrons » · ✗ « la pile a deux électrodes » (NB-E) · ✗ « le bilan contient deux métaux » (NB-E). `apres` : la démonstration, ligne par ligne |
| 31 | `bac24-num` **nombre** | « Calculer sa valeur » | +8,7·10⁻² g. Erreurs nommées : signe, minutes, facteur 2, mA |
| 32 | `bac21-bilan` Q | PC 2021 R, énoncé ; question 1 rédigée. « Question 2, le bilan : » | ✓ Ni + 2 Ag⁺ → Ni²⁺ + 2 Ag · ✗ Ni²⁺ + 2 Ag → Ni + 2 Ag⁺ (POL) · ✗ Ni + Ag⁺ → Ni²⁺ + Ag (NB-E) |
| 33 | `bac21-duree` **nombre** | Question 3, « Déterminer, en heures » | 8,9 h. Erreurs nommées : un électron, secondes, minutes |
| 34 | `bac21-conc` **nombre** | Question 4, « Calculer » | 0,217 mol·L⁻¹. Erreurs nommées : ions du départ oubliés (+6), soustraction (+4), quantité à la place d'une concentration |
| 35 | `bac17-charge` **nombre** | PC 2017 N, question 4, « Trouver la quantité d'électricité » | 6,1·10³ C. Erreurs nommées : 3 e⁻ ou 1 e⁻ par ion Cu²⁺ (NB-E), concentration restante prise pour la variation, mL |
| 36 | `bac-redige` réponse écrite | PC 2012 N, question 3 (1 pt) : l'expression de Δt_max, puis sa valeur | 4 lignes de barème (partage : le nôtre) ; Δt_max = 2·[Cu²⁺]ᵢ·V·F/I ≈ 5,1·10³ s |
| | **9. Retour** | | |
| 37 | `retour` Q | Le bécher de l'énigme et la pile, côte à côte. « Du bécher à la pile, ce qui a changé, c'est… » | ✓ « le chemin des électrons » · ✗ « la réaction chimique » (NATURE) · ✗ « l'énergie de départ » (NATURE) |
| 38 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; bilan et renvois piège par piège | |

Toutes les étapes sauf la dernière portent une action (A7).

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/piles/items.yaml` (préfixe `mc.physics.pc_piles.`) ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| POL (`anode-cathode-polarite`) | réduction = négatif ; le signe est attaché au métal ou au côté | **`anode-pari`**, **`renverser-pari`** (4, 10, 12, 17, 18, 20, 21, 32) |
| COUR (`courant-sens-electrons`) | le courant va comme les électrons | **`courant-pari`** |
| ILL (`pile-source-illimitee`) | une pile branchée ne s'use pas | **`usee-pari`** |
| USE (`qr-evolution-equilibre`) | Q_r diminue, ou ne dit rien de l'usure | **`usee-pari`** |
| QR (`expression-quotient-reaction`) | quotient mal construit ou jugé sans K | `sav-critere` ; traitée dans `evolution-spontanee` |
| CONST (`role-constituants`) | pont et fil interchangeables ; mauvaise solution | **`pont`**, **`fil-pari`** (5, 8, 9, 10) |
| FEM (`fem-mal-comprise`) | signe, à vide ou en charge, 1,1 V pour toute pile | **`fem`** ; gabarits 3 et 8 |
| NATURE (`pile-nature-mal-comprise`) | séparer bloque la réaction, la change, ou crée de l'énergie | **`separer-pari`** (1, 37) |
| CALC (`calcul-quantite-electricite`) | mA, minutes, heures non convertis | **`charge`** (28, 31, 33) |
| NB-E (même identifiant, partie stœchiométrie) | nombre d'électrons par ion oublié ou inversé | **`matiere`** (19, 24, 25, 28, 30, 32, 33, 35) |
| LIM (`reactif-limitant-mal-identifie`) | s'épuise d'abord ce qu'on voit | **`limitant-pari`** (28) |
| +1 | tout transfert d'électrons donne un courant dans un circuit | `melange` |
| +2 | l'affichage d'un ampèremètre ne dépend pas du branchement | **`ampere`** |
| +3 | métal et ion échangés dans le schéma conventionnel | `conventionnel` |
| +4 | les deux lames évoluent pareil ; signe de Δm oublié | **`masse`** (20, 31, 34) |
| +5 | sans K, on ne peut rien dire ; formule avant lecture | **`rappel`**, `bac24-geste` |
| +6 | la quantité formée prise pour la quantité totale | `bac21-conc` |

Aucune question ne porte sur « remplacer le pont par un fil de cuivre » : ce montage n'indique pas forcément zéro (des réactions sont possibles aux deux bouts du fil). La confusion se traite par les porteurs (7, 9, 10).

## 6. Au bac (B6)

Les sept sujets sont PC (filière SPC). SM et SVT n'en ont aucun de transcrit ; la bible cite SVT R 2026 (argent-plomb), non transcrit : rien n'en est tiré ici.

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2024 R](https://www.alloschool.com/element/145769), ex. 1, partie 1, fer-zinc (2,25 pts) `bk-2024-r-x1` | exemple commenté : 29 à 31 | valeurs recalculées ici |
| [PC 2021 R](https://www.alloschool.com/element/127290), ex. 1, partie 2, nickel-argent (2 pts) `bk-2021-r-x1b` | complété par l'élève : 32 à 34 | valeurs recalculées ici |
| [PC 2017 N](https://www.alloschool.com/element/57711), ex. I, partie I, aluminium-cuivre (2,25 pts) `bk-2017-n-x1` | question 4 : 35 ; question 3 : méthode 17, gabarit 2 | valeurs recalculées ici |
| [PC 2010 N](https://www.alloschool.com/element/94443), chimie, deuxième partie, méthanol (2,75 pts) `bk-2010-n-x1b` | hors de la leçon (couples hors Mⁿ⁺/M) ; reste dans la banque | lu sur le scan |
| [PC 2020 N](https://www.alloschool.com/element/109742), ex. I, partie 2, argent-chrome (2,25 pts) `bk-2020-n-x1` | méthode 13, 17 à 19, 24 ; gabarits 2, 4, 5 | valeurs recalculées ici |
| [PC 2012 N](https://www.alloschool.com/element/94452), chimie, deuxième partie, cuivre-zinc (2 pts) `bk-2012-n-x2` (banque d'`evolution-spontanee`) | question 3 : `bac-redige` (36), jamais tirée dans les gabarits ; question 2 : méthode 17 | valeurs recalculées ici |
| [PC 2011 R](https://www.alloschool.com/element/94449), chimie, partie II, nickel-zinc (2 pts) `bk-2011-r-x1b` | questions 2 et 3 : méthode 17, 27, 28 ; gabarits 2 et 6 | valeurs recalculées ici |

Textes relus sur les scans le 2026-12-25 : les sujets écrivent un point pour « multiplié par » (« 9,65.10⁴ C.mol⁻¹ », « 5.10³⁶ »), et des capitales sans accent (« Ecrire », « A un instant »). La leçon les garde.

**PC 2024 R.** « L'ampèremètre est branché de façon que sa borne COM (pôle négatif) soit reliée à l'électrode de zinc. A un instant de date t₀ = 0 on ferme le circuit et l'ampèremètre affiche la valeur constante positive
I = 500 mA de l'intensité du courant électrique durant Δt = t₁ − t₀ = 10 min . » « 1- Indiquer, en justifiant, l'électrode positive de la pile. » (0,5) « 2- Ecrire l'équation de la réaction au niveau de chaque électrode, et
déduire l'équation bilan lors du fonctionnement de la pile. » (0,75) « 3- La pile fonctionne pendant la durée Δt = 10 min . Montrer que la variation de la masse de la plaque de fer a pour expression Δm = I.Δt.M(Fe)/(2.F) .
Calculer sa valeur. » (1) M(Fe) = 56 g.mol⁻¹ ; 1F = 9,65.10⁴ C.mol⁻¹.

**PC 2021 R.** Schéma conventionnel : ⊖ Ni/Ni²⁺//Ag⁺/Ag ⊕. « La masse de l'électrode du nickel immergée dans la solution est m = 0,587 g . » « 1) Préciser parmi les deux électrodes de nickel et d'argent, celle au niveau de
laquelle se produit la réaction d'oxydation. Justifier votre réponse. » « 2) Ecrire l'équation bilan de la réaction lors du fonctionnement de la pile. » « 3) Déterminer, en heures, la durée nécessaire pour que la partie immergée
de l'électrode de nickel disparaisse totalement. » « 4) Calculer, à la fin de la réaction, la concentration effective des ions Ni²⁺ . » (0,5 chacune) V = 600 mL ; [Ni²⁺]₀ = 0,2 mol.L⁻¹ ; « intensité considérée constante
I = 60 mA » ; M(Ni) = 58,7 g.mol⁻¹ ; 1F = 96500 C.mol⁻¹.

**PC 2017 N.** « 4-Trouver la quantité d'électricité q, débitée lorsque la concentration des ions cuivriques devient [Cu²⁺(aq)] = 1,6.10⁻¹ mol.L⁻¹ . » (0,75) V = 65 mL ; [Cu²⁺]ᵢ = 6,5.10⁻¹ mol.L⁻¹.

**PC 2012 N.** « 3- Au cours du fonctionnement de la pile, le circuit est traversé par un courant d'intensité constante I = 75 mA. Trouver l'expression de la durée maximale de fonctionnement de la pile Δt_max, en fonction de :
[Cu²⁺(aq)]ᵢ, V, ℱ et I, puis calculer Δt_max. » (1) V = 200 mL ; les deux ions à 10⁻² mol.L⁻¹ ; ℱ = 9,65.10⁴ C.mol⁻¹.

**Défauts imprimés, à dire sous la citation.** PC 2010 N : le titre est celui de la première partie (« Étude de l'hydrolyse d'un ester en milieu basique »), et la figure n'écrit pas les lettres A et B. PC 2011 R :
« 1ℱ = 9,65.10⁴ mol⁻¹ », le coulomb manque ; et la question 3 demande Δt_max en fonction de [Zn²⁺]ᵢ alors que s'épuisent les ions Ni²⁺ : le nombre reste juste, car les deux concentrations sont égales.
PC 2020 N : sur la figure l'argent est à gauche ; la position ne dit pas la borne. PC 2012 N : le chapeau porte des fautes de frappe que la transcription du dépôt a corrigées en silence ; la leçon ne cite pas le chapeau.

## 7. Exercices générés

Tolérance 3 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 10 % de la réponse ; une durée sous 1 min ou au-dessus de 100 h. Capacités : `.n` vaut `2.3.2.n` en PC et SM, `2.3.7.n` en SVT.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `pil-sens` | R, 1 | deux couples, K donnée, concentrations de 10⁻³ à 1 mol·L⁻¹ : sens, puis métal qui cède des électrons, puis sens du courant | .2 | QR, POL, COUR |
| 2 | `pil-schema` | R, 1 | borne − ou réaction donnée : choisir ou compléter le schéma conventionnel | .1 | POL, +3 |
| 3 | `pil-information` | E, 2 | **une** information tirée (signe d'un ampèremètre, d'un voltmètre, dépôt, masse perdue, ions du pont) : borne +, anode, sens des électrons | .3 | +2, FEM, POL, COUR |
| 4 | `pil-equations` | R, 1 | deux métaux de charges 1, 2 ou 3 : demi-équations, bilan | .4 | NB-E, POL |
| 5 | `pil-masse` | R, 2 | I ∈ [20 ; 500] mA et Δt, ou Q : Δm d'une des deux lames, avec son signe (formes 2020 N, 2024 R) | .5 | NB-E, CALC, +4 |
| 6 | `pil-duree-max` | P, 3 | masse d'une lame et n des ions : réactif limitant, Q_max, Δt_max (formes 2012 N, 2011 R, 2021 R) | .5 | LIM, NB-E, CALC |
| 7 | `pil-concentration` | P, 2 | concentration finale à partir de Q, ou l'inverse (formes 2017 N, 2021 R) | .5 | NB-E, +4, +6 |
| 8 | `pil-idees` | R, 1 | qualitatif : pont, fil, usure, f.é.m. à vide, autre couple, énergie | .2, .3 | CONST, ILL, USE, FEM, NATURE |

**Tirages** : en `pil-sens`, K vient d'un sujet cité (5·10³⁶ zinc-cuivre, 10¹⁸ zinc-nickel, 10²⁰⁰ aluminium-cuivre). Écrite à l'envers, la réaction prend 1/K, et l'énoncé dit « calculée à partir d'un sujet ». Ailleurs, la réaction est donnée par une observation : aucun autre K n'est inventé. Paires permises : l'oxydé
avant le réduit dans l'ordre Al, Zn, Cr, Fe, Ni, Cu, Ag (potentiels standard usuels : −1,66 ; −0,76 ; −0,74 ; −0,44 ; −0,26 ; 0,34 ; 0,80 V), sauf la paire zinc-chrome, trop proche. Poids forts : `pil-masse`, `pil-information`, `pil-duree-max`.

## 8. Contrôles, histoire, incertitudes

- **Recalculé, leçon** : 0,050·3600 = 180 C ; n(e⁻) = 1,865·10⁻³ mol (minutes : 3,1·10⁻⁵ ; mA : 1,87) ; n(Zn) = 9,33·10⁻⁴ mol ; 61,0 mg ; cuivre 59,2 mg ; n(Cu²⁺) = 5,0·10⁻³ mol ; Q_max = 965 C ; 19 300 s = 5,36 h ; leurres :
  1,31/65,4 = 2,00·10⁻² mol, 3860 C, 77 200 s = 21,4 h ; un électron, 2,7 h.
- **PC 2024 R** : 300 C ; n(e⁻) = 3,109·10⁻³ ; Δm = 8,71·10⁻² g ; en minutes 1,45·10⁻³ g. **PC 2021 R** : 1,00·10⁻² mol ; 1930 C ; 32 167 s = 8,94 h ; [Ni²⁺] = 0,2 + 0,0167 = 0,217.
- **PC 2017 N** : Δ[Cu²⁺] = 0,49 ; 3,185·10⁻² mol ; 6147 C.
- **PC 2020 N** : n(e⁻) = 6,0·10⁻⁵ ; n(Cr) = 2,0·10⁻⁵ ; Δm = −1,0·10⁻³ g. **PC 2012 N** : Δt_max = 386/0,075 = 5,1·10³ s. **PC 2011 R** : 289,5/0,1 = 2895 s, soit 48 min.
- **Histoire** (deux places) : étape 8, Volta, lettre à la Royal Society du 20 mars 1800, disques de cuivre (ou d'argent) et de zinc séparés par du tissu ou du carton trempé dans la saumure [V]
  (<https://en.wikipedia.org/wiki/Voltaic_pile>) ; « sec, pas de courant utilisable » est notre raisonnement (pas d'ions mobiles), pas une phrase de la source [L]. Ne pas dire que la pile de Volta fait la réaction
  Zn + Cu²⁺ : il n'y a pas d'ions cuivre dans la saumure. Fiche de l'étape 5 : pile Daniell, 1836, 1,10 V [V] (<https://en.wikipedia.org/wiki/Daniell_cell>). Galvani et Goodenough (bible C8) sont laissés de côté.
- **Exactitude à garder à l'écran** : I « supposée constante » (en vrai elle baisse) ; à Q_r = K, il reste une trace d'ions Cu²⁺ : écrire « pratiquement épuisés ». Les sujets écrivent « / » et « // », l'ancienne leçon « | » et « ‖ » : la leçon écrit comme les sujets.
- **À ne pas reprendre** : K = 1,8·10³⁷ (`content/pc/piles/lesson.md` et `items.yaml`) n'a pas de source ; garder 5·10³⁶ (PC 2012 N). Les équations d'électrode de la banque ont une seule flèche : le cadre en demande deux.
- **Points ouverts** : les conceptions « + » ; l'année où s'apprend la demi-équation (hors de la leçon).
- **Tranché** : le jeu nouveau `pile` dans la scène `circuit` est permis (décidé le 24 décembre : un jeu ajouté à une scène existante n'est pas un type nouveau).

## 9. Ce que la relecture du 25 décembre a changé

- **Ordre** : l'énigme passe en partie 0, « Ce qu'il faut savoir » en partie 1 (B11). Le contrôle des acquis porte sur Zn + Ni²⁺ : sur le cuivre, l'énigme aurait montré la réponse.
- **Nombres à saisir** : sept étapes où le sujet dit « calculer » (ou la leçon l'imite) demandent un nombre, avec les erreurs connues nommées, au lieu de trois options.
- **Réponse écrite** : `bac-redige` prend la question 3 de PC 2012 N. Elle remplace `bac10-coeff` : la pile à méthanol sort du cadre (« couples Ox/Red de type ion métallique/métal »). Le gabarit `pil-combustible` sort pour la même raison.
- **Réponses visibles d'avance** : `pont` nommait déjà les ions K⁺ et NO₃⁻ ; `anode-pari` donnait le signe avec le nom ; `bac24-ligne` demandait la relation imprimée dans l'énoncé.
- **Options reconnaissables** : `separer-pari` (une seule réponse à condition), `volta-pari` (« l'un ou l'autre »), `sav-demi` (la bonne réponse partageait un morceau avec chaque leurre), `pole` (« la lame de droite » était vraie sur la figure).
- **Sans source, retiré** : la température de l'énigme, « rien : elle est perdue » (aucune réponse juste possible sans mot sur la dissipation).
