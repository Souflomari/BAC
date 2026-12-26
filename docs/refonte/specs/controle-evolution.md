# Spec v3 : contrôler l'évolution d'un système (`pc/controle-catalyse`)

> Plan d'auteur pour `/pilote/controle-evolution` (fichiers `controle-evolution-*.js`), pour **PC, SM et SVT**. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible C11 (`docs/bible/03-chimie.md` l. 874-946). Leçon minée, non portée :
> `content/pc/controle-catalyse/`. Avant : [`esterification`](esterification.md), **prérequis strict**. Après : rien, c'est le dernier chapitre de chimie.
>
> **36 étapes**, 8 gabarits. **Aucune scène d'un type nouveau** (§3).
>
> **Révisé le 26 décembre** après deux critiques (pédagogie, fidélité au bac) et relecture des cinq scans. Ce qui a changé :
> - l'énigme ouvre la leçon, « Ce qu'il faut savoir » la suit (B11) ; l'énigme ne souffle plus « sans eau » ; les questions dont la réponse se lisait à l'étape d'avant sont refaites ;
> - quatre calculs se tapent (`rendement`, `savon-masse`, `bac17-tau`, `bac10-r2`) et t½ se lit et se tape ; un curseur (`soude-curseur`) ;
> - une réponse écrite, `bac-redige`, sur PC 2015 N 2-3 et 2-4 ; l'ancienne étape `bac15-reactif`, qui la donnait, est retirée ;
> - fondues ou retirées : `anhydride-fleche`, `reflux-role`, `cat-bilan`, `trois-gestes`, `bac10-limitant` ;
> - à l'écriture (26 décembre) : `bac10-choix` (PC 2010 R, 1-3) reprend sa place après `bac10-r2`, sinon le retour du calcul donnait la réponse d'une
>   question que l'élève n'avait pas pu essayer ; 2.1 de PC 2017 N passe après `reflux-eau`, là où on vient d'apprendre le reflux ; la leçon a donc 36 étapes ;
> - les montages demandent la fonction d'une partie, un choix entre deux montages et la raison d'une étape.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 16-17, SM p. 18 | SVT p. 12-13 | Libellé (PC) | Étapes |
|---|---|---|---|
| `2.4.2.1` | `2.4.9.1` | « Justifier le choix du matériel expérimental à utiliser : chauffage à reflux, distillation fractionnée, cristallisation, et filtration sous vide. » | `reflux-pari`, `reflux-eau`, `montage-choix`, `cristalliser`, `filtrer`, `bac17-demi` |
| `2.4.2.2` | `2.4.9.2` | « Reconnaitre les règles de sécurité. » (SM : « Reconnaitre les consignes de sécurité. ») | `securite` |
| `2.4.2.3` | `2.4.9.3` | « Proposer un protocole expérimental, et justifier ses étapes. » | `protocole` |
| `2.4.2.4` | `2.4.9.4` | « Écrire l'équation de la réaction d'un anhydride d'acide avec un alcool et celle de l'hydrolyse basique d'un ester. » | `anhydride-nom`, `anhydride-eq`, `sapo-eq`, `soude-curseur`, `triglyceride`, `savon-masse`, `bac17-eq`, `bac-redige` |
| `2.4.2.5` | `2.4.9.5` | « Connaitre les caractéristiques de la réaction d'un anhydride d'acide avec un alcool (rapide et totale). » | `reactif-pari`, `anhydride-pari`, `anhydride-totale`, `bac17-tau` |
| `2.4.2.6` | `2.4.9.6` | « Calculer le rendement d'une transformation chimique. » | `rendement`, `bac10-r2`, `bac-redige` |
| `2.4.2.7` | `2.4.9.7` | « Reconnaitre la partie hydrophile et la partie hydrophobe d'un ion carboxylate à chaîne longue. » | `tete-queue`, `micelle-pari` |
| `2.4.2.8` | `2.4.9.8` | « Connaitre les rôles accélérateur et sélectif du catalyseur. » | `briquet-pari`, `cat-double`, `selectif-pari`, `bac25-vf` |

- Mêmes rangs dans les trois filières ; seul le préfixe change en SVT (`2.4.9`), qui écrit aussi « Reconnaître » et « Connaître » avec l'accent. Chaque gabarit porte un objet `capacites`.
- Annexe PC p. 25 : « Synthèse d'un ester à partir d'un anhydride d'acide et d'un alcool. » ; « Hydrolyse basique des esters : applications à la saponification des corps gras (Préparation du savon,
  reconnaissance de ses propriétés, relations structure-propriétés). » TP 9 (PC p. 28, SM p. 29), « Préparation et propriétés des savons. » : « Préparer un savon par réaction entre la soude et l'huile. »,
  « Mettre en évidence quelques propriétés du savon. »

- **Le corps gras n'est pas dans le cadre SVT** (pas d'annexe) : `triglyceride`, `savon-masse` et `ctl-savon` y sont un contexte. L'écran le dit en une ligne, et `ctl-savon` ne porte pas de capacité SVT.
- Habileté commune aux trois cadres : « Distinguer les différentes parties d'un montage expérimental et déterminer la fonction de chaque partie » (`reflux-eau`, `montage-choix`).

### 1.2 Hors de cette leçon
- **Catalyse homogène, hétérogène, enzymatique** : le cadre 2025 ne les nomme pas. L'ancienne leçon y consacre un palier et ses items une conception (`catalyse-classee-hors-phase`) : rien n'en est repris.
  Une fiche facultative, **enrichissement**. En SVT, une phrase relie les enzymes aux catalyseurs sélectifs.
- **Les montages, à l'inverse, sont dans le cadre et absents de l'ancienne leçon** : partie 5, écrite à neuf.
- Détergents, dureté de l'eau, mécanisme de la saponification : aucun libellé.

### 1.3 Ce que l'élève sait déjà
- `esterification` : groupes, noms, équation, 2/3 pour K = 4, « deux gestes pour arriver plus tôt, deux pour aller plus loin », rendement sur le limitant, rôle accélérateur.
- `cinetique` : t½ et sa lecture ; suivi de deux saponifications (PC 2010 N, PC 2021 N), données comme totales sans dire pourquoi : `sapo-totale` le dit enfin.
- `acides-bases` : un acide carboxylique réagit avec HO⁻.
- Solubilité, espèces polaires et apolaires : le niveau où on les voit n'est pas sourcé ; la leçon les redonne en une phrase (`tete-queue`) sans dire « tu l'as vu en… ».

## 2. L'énigme et la chaîne des idées

**L'énigme (`reactif-pari`).** Au chapitre d'avant, 1,00 mol d'acide et 1,00 mol d'éthanol donnaient 0,67 mol d'ester, jamais plus. Le parfumeur veut maintenant transformer **tout** son éthanol, sans rien
mettre en excès et sans retirer l'eau. Il change une seule chose. **Laquelle ?** La réponse vient à `anhydride-totale` ; la même idée, retournée, explique le savon (`sapo-totale`), et `retour` la fait resservir.
La leçon `esterification` a déjà dit que l'anhydride rend la réaction totale (suite de `bac12-methodes`) : l'énigme ne demande donc pas « où s'arrête-t-on ? », et la question neuve est « pourquoi ? ».

**Le fil : « ce qui limitait, c'est la réaction inverse. Ôte-la, et la réaction va au bout. »**

1. L'eau recoupait l'ester → 2. avec un anhydride, il ne se forme pas d'eau : totale, et rapide → 3. dans l'autre sens, HO⁻ transforme l'acide en ion carboxylate, qui ne réagit pas avec l'alcool : totale
aussi, et HO⁻ est consommé → 4. un corps gras est un triple ester → 5. tête qui aime l'eau, chaîne qui la fuit : le savon → **pause, rappel** → 6. un catalyseur accélère, se retrouve intact, choisit quelle
réaction accélérer, mais ne déplace pas la fin → 7. au laboratoire : chauffer sans perdre, séparer, purifier, se protéger → 8. le bac → 9. choisir le bon réactif.

**Valeurs de la leçon** : 1,00 mol ; 0,10 et 0,15 mol ; 80,6 g. Celles des sujets n'apparaissent pas avant la partie « Au bac ».

## 3. La figure-clé : le palier qui disparaît

Scène `courbe` (celle d'`esterification`), **jeu nouveau `controle`** : quantité d'ester en fonction du temps, courbe fantôme de la leçon précédente. Les courbes sont un **modèle, et la figure le dit**.

| Étape | Le changement (un seul) |
|---|---|
| `reactif-pari`, `sav-limite` | la courbe connue, palier à 0,67 mol |
| `anhydride-pari` | elle devient fantôme, l'acide est remplacé ; `reveal` : la nouvelle courbe monte à 1,00 mol, plus vite |
| `anhydride-totale` | la même figure ; `reveal` : le palier fantôme est barré par « pas d'eau : pas de retour » |
| `base-pari` | départ de 1,00 mol d'ester ; fantôme avec l'eau, palier à 0,67 ; `reveal` : avec HO⁻, la courbe descend à 0 |
| `soude-curseur` | l'élève règle n(HO⁻) de 0 à 1,5 mol : le palier descend d'autant, puis reste à 0 |
| `cat-double` | retour à l'acide, deux doses de catalyseur ; `reveal` : même palier |
| `bac17-demi`, `bac17-tau` | la figure du sujet 2017 N ; `reveal` : paliers, puis t½ |
| `bac25-vf` | la figure du sujet 2025 N, trois courbes |

**Autres scènes, toutes existantes** : `mol` (formules en texte), `carte`, `end`, et `schema` (blocs et liaisons, copie de `dechets-scenes-b.js`) avec quatre jeux :
- `savon` : un ion, un rond (la tête) et une ligne brisée (la chaîne) ; `goutte` : une goutte d'huile dans l'eau, et huit ions autour à la révélation ;
- `reflux` : **le repli, qui est le plan** : trois blocs empilés, « chauffe-ballon », « ballon », « réfrigérant : eau froide », la vapeur qui monte et le liquide qui redescend ;
- `montages` : deux dessins de blocs côte à côte, A (les vapeurs retombent) et B (les vapeurs passent dans une colonne puis dans un autre récipient) ;
- `cristaux` : quatre opérations en ligne.

**Un vrai dessin de verrerie** et une scène `formule` (molécule dessinée) seraient des types nouveaux : **écartés** (24 décembre ; à rouvrir par le propriétaire s'il le souhaite). La leçon n'en dépend pas.

## 4. Les étapes

**P** pari ; **Q** question ; **C** calcul tapé ; **G** geste. ✓ juste ; ✗ leurre (→ conception du §5). Dans un pari, l'option juste n'est pas marquée avant le choix (`vrai: true`).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `reactif-pari` P | L'énigme du §2. « Il change… » | ✗ le catalyseur, pour un plus actif (CAT) · l'acide, pour un autre réactif · ✗ la température, pour une plus haute (CAT). `tranche` : `anhydride-totale` |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-limite` Q | « Avant de répondre, un rappel… » 0,67 mol, et plus rien ne change. « L'ester s'arrête là parce que… » | ✓ l'eau formée recoupe l'ester · ✗ l'alcool est entièrement utilisé (LIM) · ✗ l'ester s'évapore à mesure (LIM) |
| 3 | `sav-base` Q | CH₃–CO–OH + HO⁻ → … | ✓ CH₃–CO–O⁻ + H₂O · ✗ CH₃–CO–O⁻ + H₃O⁺ (+1) · ✗ CH₃–CO–OH₂⁺ + O²⁻ (+1). `apres` : l'ion éthanoate, un ion carboxylate |
| | **2. L'anhydride d'acide** | | |
| 4 | `anhydride-nom` Q | Deux molécules d'acide moins une molécule d'eau ; il garde le nom de l'acide. CH₃–CH₂–CO–O–CO–CH₂–CH₃ | ✓ l'anhydride propanoïque · ✗ l'anhydride éthanoïque (+2) · ✗ l'anhydride hexanoïque (+2) |
| 5 | `anhydride-eq` Q | Anhydride éthanoïque + éthanol. L'alcool perd toujours son H. « Il se forme… » | ✓ ester + CH₃–CO–OH · ✗ ester + H₂O (EQ) · ✗ 2 esters + H₂O (EQ). `apres` : compter les atomes |
| 6 | `anhydride-pari` P | 1,00 mol de chaque ; en tirets, la courbe avec l'acide. « La nouvelle courbe… » | ✗ « s'arrête aussi à 0,67 mol » (ANH) · « monte jusqu'à 1,00 mol » · ✗ « dépasse 1,00 mol » (LIM) |
| 7 | `anhydride-totale` Q | « Elle va au bout parce que… » | ✓ il ne se forme pas d'eau · ✗ l'anhydride sert de catalyseur (ANH) · ✗ la réaction est rapide (VIT). `apres` : verdict de l'énigme, « rapide et totale », flèche simple |
| 8 | `rendement` C | 0,10 mol d'alcool, 0,15 mol d'anhydride, 0,092 mol d'ester après purification | 92 % ; pièges 61 % (excès), 37 % (total), 0,92. Le manque vient de la purification |
| | **3. Avec une base : le savon** | | |
| 9 | `base-pari` P | 1,00 mol d'ester et 1,00 mol d'eau : un tiers réagit. On remplace l'eau par une solution de soude avec assez de HO⁻. « L'ester… » | ✗ « perd encore un tiers, pas plus » (SAP) · « disparaît entièrement » · ✗ « ne réagit plus du tout » (+5). La suite ne dit pas pourquoi |
| 10 | `sapo-eq` Q | PC 2025 R, 3-1, mot pour mot | ✓ CH₃–CO–O⁻ + CH₃–CH₂–OH · ✗ CH₃–CO–OH + CH₃–CH₂–OH (SAP) · ✗ CH₃–CO–OH + CH₃–CH₂–O⁻ (SAP) |
| 11 | `sapo-totale` Q | « Pour reformer l'ester, il manque… » | ✓ l'acide éthanoïque · ✗ l'éthanol · ✗ l'ion éthanoate (SAP). `apres` : l'ion ne réagit pas avec l'alcool ; HO⁻ est un réactif |
| 12 | `soude-curseur` G | Régler n(HO⁻) ; trouver la plus petite quantité qui fait disparaître tout l'ester | 1,00 mol : HO⁻ est consommé (BIL) |
| 13 | `triglyceride` Q | La formule d'un corps gras. « Pour saponifier 1 mol, il faut… » | ✓ 3 mol de HO⁻ · ✗ 1 mol (TRI) · ✗ 6 mol (TRI) |
| 14 | `savon-masse` C | 80,6 g d'un corps gras (806 g·mol⁻¹), savon 278 g·mol⁻¹ : masse maximale | 83 g ; pièges 28 g (un pour un), 9,3 g (divisé par trois), 80,6 g |
| 15 | `tete-queue` Q | CH₃–(CH₂)₁₄–CO–O⁻. L'eau attire les ions, pas les longues chaînes de carbone. « La partie hydrophile est… » | ✓ le groupe –CO–O⁻ · ✗ la chaîne CH₃–(CH₂)₁₄– (HYD) · ✗ l'ion tout entier (HYD). La suite ne parle pas des graisses |
| 16 | `micelle-pari` P | La chaîne se mêle aux graisses ? Goutte d'huile dans l'eau savonneuse. « Chaque ion se place… » | ✗ « la tête dans l'huile, la chaîne dans l'eau » (HYD) · « la chaîne dans l'huile, la tête dans l'eau » · ✗ « tout entier dans l'eau, loin de l'huile » (HYD) |
| 17 | `rappel` Q, pause | Sans la leçon : 0,20 mol d'ester, 0,15 mol de HO⁻. « Il reste… » | ✗ 0,10 mol (SAP) · ✓ 0,05 mol · ✗ 0 mol (LIM). **Position : 17/35, 49 %** |
| | **4. Le catalyseur** | | |
| 18 | `briquet-pari` P, histoire | Döbereiner, 1823. « Après des centaines d'allumages, la masse de platine… » | ✗ « a diminué » (BIL) · « est la même » · ✗ « a augmenté » (BIL). `apres` : on l'écrit au-dessus de la flèche |
| 19 | `cat-double` Q | Même mélange ; on double la dose d'acide sulfurique. « Ce qui change, c'est… » | ✓ la durée seulement · ✗ le palier seulement (CAT) · ✗ la durée et le palier (CAT) |
| 20 | `selectif-pari` P | Deux réactions possibles pour l'éthanol chaud, écrites. Alumine : surtout l'éthène. Avec du cuivre… | ✗ « encore l'éthène, plus vite » (SEL) · « surtout l'éthanal » · ✗ « autant de l'un que de l'autre » (SEL). `apres` : rôle **sélectif** ; en SVT, comme les enzymes |
| | **5. Au laboratoire** | | |
| 21 | `reflux-pari` P | Une heure d'ébullition, ballon ouvert : il se vide. « On va… » | ✗ « boucher le ballon » (+6) · « refroidir les vapeurs » · ✗ « chauffer plus fort » (REF). `apres` : bouché, la pression monte ; phrase de copie ; pierre ponce |
| 22 | `reflux-eau` Q | Les trois blocs. On oublie d'ouvrir l'eau du réfrigérant. | ✓ les vapeurs s'échappent par le haut · ✗ la pression monte dans le ballon (+6) · ✗ le mélange cesse de bouillir (REF) |
| 23 | `montage-choix` Q | Deux montages, A et B. Séparer deux liquides, 77 °C et 118 °C. | ✓ le montage B, on recueille d'abord celui de 77 °C · ✗ B, d'abord 118 °C (+7) · ✗ A, … (REF) |
| 24 | `cristalliser` Q | Un solide impur, très soluble à chaud, peu à froid. | ✓ dissoudre à chaud, puis refroidir · ✗ dissoudre à froid, puis chauffer (+7) · ✗ chauffer à sec, puis refroidir (+7) |
| 25 | `filtrer` Q | Des cristaux dans un liquide froid : on aspire sous le filtre. « On gagne… » | ✓ du temps, et des cristaux plus secs · ✗ des cristaux plus gros (+7) · ✗ un liquide sans impuretés (+7) |
| 26 | `protocole` Q | Un élève : reflux, filtration, glace. Presque pas de cristaux sur le filtre. | ✓ il a filtré avant de refroidir · ✗ il a chauffé avant de filtrer (+8) · ✗ il a refroidi après avoir chauffé (+8) |
| 27 | `securite` Q | La soude concentrée chauffe fort au contact de l'eau. « Pour la diluer… » | ✓ la soude dans beaucoup d'eau · ✗ un peu d'eau sur la soude (+9) · ✗ les deux ensemble, d'un coup (+9) |
| | **6. Au bac** | | |
| 28 | `bac17-demi` C | PC 2017 N, énoncé et figure, 2.1 rédigée. 2.2 : lire t½ de la première expérience | 8 min ; pièges 35 (moitié du cadre), 16 (lu à 0,15 mol). La suite : 2 min pour la seconde, la plus rapide |
| 29 | `bac17-tau` C | 2.3 : le taux de la première expérience | 0,67 ; pièges 0,20 (avancement), 1. La suite : 1 pour la seconde, totale |
| 30 | `bac17-eq` Q | 2.4, R = CH₃–CH₂–CH₂ | ✓ R–CO–O–CH₂–CH₃ + R–CO–OH, → · ✗ les mêmes, ⇄ (DBL) · ✗ ester + H₂O, → (EQ) |
| 31 | `bac10-r2` C | PC 2010 R, 1-2, données | 85 % ; pièges 42 % (excès), 111 % (masses). La suite rédige le limitant |
| 32 | `bac10-choix` Q | PC 2010 R, 1-3 : la réaction qui convient le mieux | ✓ la deuxième, au meilleur rendement |
| 33 | `bac25-vf` Q | PC 2025 N, 2-3, les trois courbes | ✓ vrai : ni θ ni le catalyseur ne déplacent x_f · ✗ faux : trois hauteurs à droite (+13) · ✗ faux : l'expérience (3) a un catalyseur (CAT) |
| 34 | `bac-redige` | PC 2015 N, 2-3 et 2-4, 1,5 point | cinq lignes de barème |
| | **7. Bilan** | | |
| 35 | `retour` Q | 1,00 mol d'un ester ; on veut récupérer tout l'alcool. | ✓ une solution avec 1,00 mol de HO⁻ · ✗ de l'eau avec de l'acide sulfurique (CAT) · ✗ de l'eau, chauffée à reflux (SAP) |
| 36 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; renvois piège par piège | |

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/controle-catalyse/items.yaml` (préfixe `mc.physics.pc_controle_catalyse.`) ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| EQ (`equation-de-lanhydride-erronee`) | l'anhydride donne de l'eau, ou deux esters | **`anhydride-eq`** (`bac17-eq`) |
| ANH (`anhydride-mal-compris`) | changer de réactif fait seulement gagner du temps | **`anhydride-pari`** (`anhydride-totale`) |
| LIM (`reactif-limitant-ou-pertes-invoques`) | le palier vient d'un manque ou d'une perte | **`sav-limite`** (`rappel`) |
| DBL (`double-fleche-mal-comprise`) | toute estérification s'écrit ⇄ | **`bac17-eq`** |
| VIT (`vitesse-avancement-confondus`) | rapide donc totale | **`anhydride-totale`** |
| SAP (`saponification-confondue-avec-lesterification`) | la saponification s'arrête, ou donne un acide | **`base-pari`** (`sapo-eq`, `sapo-totale`, `rappel`, `retour`) |
| TRI (`stoechiometrie-du-triglyceride-ignoree`) | un seul ester par corps gras, ou deux HO⁻ par ester | **`triglyceride`** (`savon-masse`) |
| HYD (`hydrophile-hydrophobe-inverses`) | tête et chaîne échangées | **`micelle-pari`** (`tete-queue`) |
| BIL (`catalyseur-dans-bilan`) | le catalyseur est consommé ; ou HO⁻ n'est pas consommé | **`briquet-pari`** (`soude-curseur`) |
| CAT (`catalyseur-deplace-etat-final`) | plus de catalyseur, plus de produit | **`cat-double`** (`bac25-vf`, `retour`) |
| SEL (`selectivite-du-catalyseur-ignoree`) | un catalyseur accélère tout | **`selectif-pari`** |
| (`catalyse-classee-hors-phase`) | classement par la nature du catalyseur | non affrontée : **hors cadre 2025** (§1.2) |
| REF (bible C11, sans source, pas d'identifiant) | le reflux fait bouillir plus fort | **`reflux-pari`** (`reflux-eau`, `montage-choix`) |
| +1 | produits d'une réaction acide-base inventés | `sav-base` |
| +2 | mauvais nombre de carbones | `anhydride-nom` |
| +4 | rendement compté sur l'excès, sur le total ou sur les masses | **`rendement`** (`bac10-r2`) |
| +5 | une base bloque l'hydrolyse | `base-pari` |
| +6 | fermer au lieu de condenser | **`reflux-pari`** (`reflux-eau`) |
| +7 | une technique de séparation mal comprise | `montage-choix`, `cristalliser`, `filtrer` |
| +8 | étapes d'un protocole sans raison | `protocole` |
| +9 | l'eau sur la soude | **`securite`** |
| +10 | t½ : moitié de la durée, ou même valeur pour deux paliers différents | `bac17-demi` |
| +11 | avancement final pris pour taux | `bac17-tau` |
| +12 | mL pris pour des g | `bac10-r2`, `bac-redige` |
| +13 | une courbe coupée par le cadre est prise pour un palier | `bac25-vf` |

## 6. Au bac (B6)

Tous PC (filière SPC), relus sur les scans le 26 décembre. **Aucun des sujets PC transcrits** ne demande un montage autre que le reflux, ni la tête et la chaîne du savon, ni la sécurité : ces étapes viennent du
cadre. Aucun sujet SVT ni aucune chimie organique SM n'est transcrit : on ne peut rien conclure pour ces filières. La bible cite, sans transcription, des sujets 2026 (SVT N, SM R, PC N) : cherchés en ligne le
26 décembre sans succès, ils restent **hors de la leçon**, à transcrire en priorité.

| Sujet | Rôle | Valeurs, recalculées ici |
|---|---|---|
| [PC 2017 N](https://www.alloschool.com/element/57711), ex. I, partie II, §2 (2,75 pts) `bk-2017-n-x1c` (banque `esterification-hydrolyse`) | exemple commenté : `bac17-*` | t½ ≈ 8 et 2 min ; τ = 0,67 et 1 |
| [PC 2010 R](https://www.alloschool.com/element/57723), chimie, §1 (3,75 pts), **hors banque** | complété par l'élève : `bac10-r2` | 0,100 et 0,201 mol ; r₂ = 85 % ; r₁ = 7,7 % |
| [PC 2025 N](https://www.alloschool.com/element/145796), ex. 1, partie 2 (3,25 pts) `bk-2025-n-x1b` | 2-3 : `bac25-vf` ; la forme : gabarit 7 | éthanoate de propyle ; (a) ; 90 min ; 66,5 % |
| [PC 2015 N](https://www.alloschool.com/element/94472), ex. 1, partie 2, §2 `bk-2015-n-x1c` | 2-3 et 2-4 : **`bac-redige`** (1 + 0,5) | 2,00·10⁻² mol ; 3,00 g ; 75 % ; anhydride benzoïque |
| [PC 2025 R](https://www.alloschool.com/element/145799), ex. 1, §3 (2,25 pts) `bk-2025-r-x1c` (banque `suivi-temporel-vitesse`) | 3-1 : `sapo-eq` ; 3-2 à 3-4 : posées nulle part, dans la banque | ester limitant, 0,8 mmol |

**PC 2017 N**, mot pour mot (le scan numérote « 2.1- ») : « Quel est l'intérêt d'un chauffage à reflux ? » (0,5) « Déterminer pour chaque expérience, la valeur du temps de demi-réaction t_{1/2} . En déduire la
réaction la plus rapide. » (0,75) « Déterminer pour chaque expérience, le taux d'avancement final de la réaction. En déduire laquelle des deux réactions chimiques est totale. » (0,75) « En utilisant les formules
semi-développées, écrire l'équation de la réaction chimique qui se produit lors de la deuxième expérience. » (0,75) La banque avait perdu les deux virgules après « expérience » : corrigée.
**Rédaction** : 2.1, le chauffage accélère la réaction ; les vapeurs se condensent et retombent, on ne perd ni réactif ni produit. 2.2, x_f/2 = 0,10 mol puis 0,15 mol : la seconde est la plus rapide.
2.3, τ = 0,20/0,30 = 0,67 et 0,30/0,30 = 1. 2.4 : CH₃–CH₂–CH₂–CO–O–CO–CH₂–CH₂–CH₃ + CH₃–CH₂–OH → CH₃–CH₂–CH₂–CO–O–CH₂–CH₃ + CH₃–CH₂–CH₂–CO–OH.

**PC 2010 R** : le document français est une **traduction de professeurs**, pas l'édition du ministère ; citer avec cette réserve. « Trouver le rendement r₂ de cette transformation en se basant sur le tableau
descriptif. » (0,75) « Déterminer l'expérience la plus adéquate à la synthèse commerciale de l'aspirine, justifier votre réponse. » (0,5) M : anhydride 102, acide salicylique 138, aspirine 180 g·mol⁻¹ ;
ρ(anhydride) = 1,08 g·mL⁻¹. L'aspirine y est formée sur un cycle : montrer ROH et AH, sans demander la formule. Les 15 % manquants sont des pertes, pas une réaction qui s'arrête.

**PC 2025 N**, 2-3 : « Répondre, en justifiant, par vrai ou faux à l'affirmation suivante: "La valeur de l'avancement final x_f de la réaction sera la même pour les trois conditions expérimentales". » (0,75)

**PC 2015 N**, coquille comprise : « On obtient à la fin de la réaction une quantité de masse m_e = 2,25 g de benzoate d'éthyle. Calculer le rendement de cette réaction. » (1) « Pour améliorer le rendement de
synthèse de benzoate d'éthyle, on remplace l'acide benzoïque par un autre réactif. Donner le nom de ce réactif et écrire da formule semi-développée. » (0,5) Le sujet imprime ρ = 0;78 g.L⁻¹ ; il faut lire
0,78 g·mL⁻¹, sinon le rendement dépasse 100 % : la carte le dit.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse. Poids R / E / P : PC 50/15/35, SM 45/15/40, SVT 60/15/25. Identifiants SVT : même rang, préfixe `2.4.9`.

| # | id | Niveau | Tirage et réponse | PC, SM | Leurres |
|---|---|---|---|---|---|
| 1 | `ctl-anhydride` | R, 2 | anhydride à 2 × i carbones (i de 2 à 4), alcool linéaire (1 à 3) : produits, nom de l'anhydride ou de l'ester, flèche | 2.4.2.4, 5 | EQ, DBL, +2, +3 |
| 2 | `ctl-saponification` | R, 2 | ester (5 C au plus) + HO⁻ : produits ; ou n(ester) et n(HO⁻) dans [0,02 ; 0,50] mol : ce qui reste | 2.4.2.4 | SAP, LIM, BIL |
| 3 | `ctl-savon` (contexte en SVT) | P, 3 | corps gras saturé, 3 chaînes identiques de 12, 14, 16 ou 18 carbones, masse ∈ [20 ; 200] g : HO⁻ nécessaire, masse maximale de savon, rendement | 2.4.2.4, 6 | TRI, +4 |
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
  mêmes, et ne sont pas sourcées : l'étape dit « chaude », jamais « à la même température ».
- **Histoire (une place, `briquet-pari`)** : briquet de Döbereiner, 1823, mousse de platine, « catalyzes a reaction with atmospheric oxygen » [V] (<https://en.wikipedia.org/wiki/D%C3%B6bereiner%27s_lamp>). La page
  ne dit pas en toutes lettres que le platine reste intact : « est la même » vient de la définition du catalyseur, et « des centaines d'allumages » est notre mise en scène. Fiche facultative : Chevreul,
  recherches sur les corps gras, 1823 [V] (<https://en.wikipedia.org/wiki/Michel_Eug%C3%A8ne_Chevreul>) ; la page **ne parle pas du glycérol**.
- **Non repris, faute de source** : le savon noir marocain, les sujets 2026, le niveau où l'on voit la solubilité.
- **Points ouverts** : les conceptions « + » et REF ; convertir PC 2010 R en banque (sujet vérifié, aucune entrée) ; le dessin de verrerie et la scène `formule` (propriétaire).
