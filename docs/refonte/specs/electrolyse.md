# Spec v3 : l'électrolyse, une transformation forcée (`pc/electrolyse`)

> Plan d'auteur pour `/pilote/electrolyse` (fichiers `electrolyse-*.js`), pour **SM et PC** (`filieres: ["sm-a", "sm-b", "pc"]`) : le cadre SVT n'en parle pas. Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible C9 (`docs/bible/03-chimie.md` l. 735-796). Sujets : `docs/sujets/pc/electrolyse.md`, `docs/sujets/_incoming/`,
> banque `content/pc/electrolyse/bank.yaml`. Leçon minée, non portée : `content/pc/electrolyse/`. Avant : [`piles`](piles.md).
>
> **36 étapes**, 10 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot

« 3- Exemples de transformations forcées », sous-domaine 2.3, 10 % en PC et en SM. Absent du cadre SVT.

| PC p. 16 | SM p. 17 | Libellé (PC) | Étapes |
|---|---|---|---|
| `2.3.3.1` | absent | « Savoir qu'une électrolyse est une transformation forcée. » | 3 à 5, 26, 35 |
| `2.3.3.2` | `2.3.3.1` | « Reconnaitre l'électrode à laquelle se produit la réaction d'oxydation (anode) ou l'électrode à laquelle se produit la réaction de réduction (cathode), connaissant le sens du courant imposé par le générateur. » | 6 à 9, 16, 27, 30 |
| `2.3.3.3` | `2.3.3.2` | « Schématiser le montage expérimental de l'électrolyse. » | 10, 30 |
| `2.3.3.4` | `2.3.3.3` | « Ecrire les équations des réactions aux électrodes (avec double flèche) et l'équation bilan (simple flèche) lors d'une électrolyse. » | 11 à 15, 31 |
| `2.3.3.5` | `2.3.3.4` | « Etablir la relation entre les quantités de matière des espèces formées ou consommées, l'intensité du courant et la durée de l'électrolyse. Utiliser cette relation pour déterminer d'autres grandeurs (l'avancement de réaction, variation de masse, volume d'un gaz…). » | 17 à 25, 28, 29, 32 à 34 |

- **Les identifiants se décalent d'un rang** : `2.3.3.2` est « reconnaître l'anode » en PC et « schématiser » en SM. Chaque gabarit porte un objet `capacites` par filière. Le tiret PC `.1` n'existe pas en SM, mais
  l'annexe SM (p. 26) nomme la « transformation forcée » : les étapes 3 à 5 servent aux deux filières.
- Annexe PC p. 24, SM p. 26 : « mise en évidence expérimentale de la possibilité de changer, dans certains cas, le sens d'évolution d'un système en imposant un courant de sens inverse à celui observé lorsque le système
  évolue spontanément (transformation forcée). » ; « réactions aux niveaux des électrodes : anode et cathode. » ; « application à l'électrolyse : principe et exemples d'applications courantes et industrielles. »
- TP (PC p. 28, SM p. 29) : « 7- Electrolyse en solution aqueuse. », avec l'objectif « Déterminer la constante de Faraday. » : étape 24, gabarit 8.

### 1.2 Hors de cette leçon
- La tension minimale à dépasser (celle de la pile) : aucun libellé [DÉDUIT]. Une fiche facultative, **enrichissement**, liée à l'étape 3. La conception `seuil-tension-continu` de l'ancienne leçon n'est donc pas testée.
- Prévoir seul quelle espèce réagit quand plusieurs le peuvent : hors cadre. Le sujet donne toujours les couples ou les observations, et la leçon le dit.
- Rendement, surtension, coût de l'énergie : hors cadre.

### 1.3 Ce que l'élève sait déjà
- `piles` : électrons dans les fils, ions dans les solutions ; courant à l'inverse des électrons ; anode = oxydation ; dans une pile, anode = borne − ; double flèche et simple flèche ; Q = I·Δt = n(e⁻)·F ; signe de Δm. Retesté aux étapes 1 et 2.
- `evolution-spontanee` : Q_r va vers K.
- V = n·V_m : tronc commun. Retravaillé à l'étape 22, car deux sujets le demandent.

## 2. L'énigme et la chaîne des idées

**L'énigme (`retourner-pari`).** Une pile zinc-cuivre a déjà servi : sa lame de zinc a maigri. On enlève la résistance, on met un générateur à sa place, qui pousse le courant **dans l'autre sens**. **Que devient la lame de
zinc ?** Elle s'épaissit : la réaction a changé de sens. Le générateur s'en va à l'étape 35, et l'élève prévoit la suite.

**Le fil : « le générateur choisit le sens ; la charge choisit la quantité. »**

1. On retourne la pile : la réaction recule → 2. Q_r s'éloigne de K : la transformation est **forcée** → 3. l'énergie vient du générateur → 4. l'oxydation a toujours lieu à l'anode, mais l'anode est maintenant la borne + →
5. le générateur tire les électrons de l'anode et les pousse vers la cathode ; les ions ferment le circuit → 6. un dépôt ou un gaz suffit pour nommer les électrodes → 7. le montage se dessine → 8. les demi-équations
viennent des couples donnés → 9. dans l'eau, l'eau peut réagir → 10. autant d'électrons cédés que captés → **pause, rappel** → 11. I·Δt = n(e⁻)·F, puis la masse → 12. la tension ne compte pas la matière → 13. la charge de l'ion,
si → 14. durée, intensité, volume de gaz → 15. encore faut-il assez d'ions → 16. F est la même partout → 17. purifier, recharger → 18. le bac → 19. le générateur s'en va.

**Valeurs de la leçon** : chlorure d'étain Sn²⁺ + 2 Cl⁻, électrodes en graphite, I = 0,50 A, 40 min, M(Sn) = 118,7 g·mol⁻¹, V_m = 24,0 L·mol⁻¹ (dite « donnée »), F = 9,65·10⁴ C·mol⁻¹. L'étain n'est dans aucun
sujet lu ; aucun résultat de la leçon n'est la réponse d'un sujet cité.

## 3. La figure-clé : la pile retournée

Scène `circuit` (type existant), **avec le jeu `pile` de la leçon précédente** : le générateur prend la place de la résistance (le symbole existe déjà dans `dipole-rc-scenes-a.js`), puis **un jeu nouveau `cuve`** : une seule cuve,
deux électrodes, une solution. Un seul paramètre `u` fait avancer électrons, ions, dépôt et compteur de charge. Les électrons restent dans les fils et les électrodes ; les ions restent dans la solution.

**Repli, si les jeux nouveaux ne tiennent pas au téléphone** : la figure fixe dans la scène `bac`, une flèche ou une étiquette par étape (0 → 1), sans porteur en mouvement ; le dépôt est un trait plus épais. Aucune question ne
dépend d'une animation. L'ancien banc (`content/pc/electrolyse/media/banc-electrolyse.json`) est hors du kit : à miner, pas à reprendre.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `retourner-pari` | le générateur remplace la résistance ; `reveal` : la lame de zinc s'épaissit |
| 2 | `force` | l'axe de Q_r paraît ; `reveal` : le curseur s'éloigne de K |
| 3 | `anode-pari` | `reveal` : « oxydation, anode » à la borne + |
| 4 | `electrons-sens` | une seule cuve ; `reveal` : les électrons dans les fils |
| 5 | `ions-sens` | `reveal` : Sn²⁺ et Cl⁻ se croisent dans la solution |
| 6 | `observation` | les signes du générateur sont masqués, un dépôt paraît ; `reveal` : les signes |
| 7 | `montage` | la figure se vide ; trois schémas à comparer |
| 8 | `eau-pari` | l'étain disparaît : du sulfate de sodium ; `reveal` : des bulles |
| 9 | `masse` | le compteur de charge Q tourne ; `reveal` : la masse déposée |
| 10 | `tension-pari` | le générateur passe de 6 à 12 V, même I ; `reveal` : la même masse |
| 11 | `trois-cuves-pari` | trois cuves à la suite ; `reveal` : trois dépôts différents |
| 12 | `purifier-pari` | deux électrodes en cuivre ; `reveal` : l'une maigrit, l'autre s'épaissit |
| 13 | `retour` | le générateur s'en va, la résistance revient ; `reveal` : la lame de zinc maigrit |

**Ses six paris** : 1 (l'idée centrale), 3, 8, 10, 11, 12.

**Autres scènes, toutes existantes** : `echelle` en mode oxydoréduction (`evolution-spontanee-scenes-a.js`) ; `bac` ; `quiz` ; `droite` pour le gabarit 8 ; `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation. ✓ juste ; ✗ leurre (→ conception du §5). Un pari de prédiction n'affiche aucun verdict avant la figure.

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-anode` V | Une pile zinc-cuivre débite ; le zinc s'oxyde. « Le zinc est… » | ✓ « l'anode, borne − » · ✗ « l'anode, borne + » (+1) · ✗ « la cathode, borne − » (+1) |
| 2 | `sav-faraday` V | Q = 386 C ; F = 9,65·10⁴ C·mol⁻¹. « n(e⁻) = ? » | ✓ 4,0·10⁻³ mol · ✗ 2,5·10² mol (CALC, rapport inversé) · ✗ 3,7·10⁷ mol (CALC, produit) |
| | **1. L'énigme** | | |
| 3 | `retourner-pari` P | La pile a servi. Un générateur remplace la résistance et pousse le courant dans l'autre sens. « La lame de zinc… » | ✗ « maigrit plus vite » (FORCE) · « s'épaissit » · ✗ « ne change plus » (FORCE). `apres` : Zn²⁺ + Cu → Zn + Cu²⁺ : la réaction a reculé |
| 4 | `force` Q | L'axe de Q_r = [Zn²⁺]/[Cu²⁺], avec K. « Pendant ce temps, Q_r… » | ✓ « s'éloigne de K » · ✗ « atteint K plus vite » (FORCE) · ✗ « reste égal à K » (FORCE). `apres` : une transformation **forcée** ; le système n'est pas à l'équilibre |
| 5 | `energie` Q | « L'énergie électrique est… » | ✓ « reçue par la cellule » · ✗ « fournie par la cellule » (SOURCE) · ✗ « absente : tout est chimique » (SOURCE). `apres` : une **électrolyse** : de l'énergie électrique devient chimique |
| | **2. Anode et cathode** | | |
| 6 | `anode-pari` P | Le générateur tire des électrons de l'électrode reliée à sa borne +. « Cette électrode est… » | ✗ « la cathode, comme dans la pile » (POL) · « l'anode : on y perd des e⁻ » · ✗ « l'une ou l'autre » (POL). `apres` : phrase forte : « L'anode, c'est l'oxydation. En électrolyse, elle est à la borne +. » |
| 7 | `electrons-sens` Q | Une cuve de chlorure d'étain, deux électrodes en graphite. Le courant sort du générateur par la borne +. « Dans les fils, les électrons vont… » | ✓ « de l'anode à la cathode » · ✗ « de la cathode à l'anode » (COUR) · ✗ « dans les deux sens » (COUR). `apres` : ils traversent le générateur, jamais la solution |
| 8 | `ions-sens` Q | « Dans la solution, les ions Sn²⁺ vont vers… » | ✓ la cathode · ✗ l'anode (+2) · ✗ « aucune : ils restent sur place » (+2). `apres` : les ions Cl⁻ vont vers l'anode |
| 9 | `observation` Q | Les signes du générateur sont effacés. De l'étain se dépose sur l'électrode E₁. « E₁ est reliée… » | ✓ « à la borne − » · ✗ « à la borne + » (POL) · ✗ « impossible à dire » (+3). `apres` : dépôt de métal, réduction, cathode, borne − |
| 10 | `montage` Q | Trois schémas du montage. « Lequel est juste ? » | ✓ le courant sort de + vers l'anode ; Cl₂ à l'anode, Sn à la cathode · ✗ le même, flèche I retournée (COUR) · ✗ le même, électrons dessinés dans la solution (+4). `apres` : un schéma complet : générateur, sens de I, anode, cathode, solution, produits |
| | **3. Les équations** | | |
| 11 | `chlorure` Q | Couples donnés : Sn²⁺/Sn et Cl₂/Cl⁻. « À l'anode : » | ✓ 2 Cl⁻ ⇄ Cl₂ + 2 e⁻ · ✗ Cl₂ + 2 e⁻ ⇄ 2 Cl⁻ (+1) · ✗ Sn²⁺ + 2 e⁻ ⇄ Sn (+1). `apres` : bilan, une seule flèche : Sn²⁺ + 2 Cl⁻ → Sn + Cl₂ ; les ions Cl⁻ sont consommés |
| 12 | `eau-pari` P | Une solution de sulfate de sodium : eau, Na⁺, SO₄²⁻. « À la cathode, il se forme… » | ✗ « du sodium » (+5) · « du dihydrogène » · ✗ « du dioxygène » (+1). `apres` : des bulles ; 2 H₂O + 2 e⁻ ⇄ H₂ + 2 HO⁻ ; la solution devient basique près de la cathode. Dans l'eau, l'eau peut réagir |
| 13 | `davy-pari` P, histoire | 1807 : Davy veut du sodium, avec le courant d'une pile. « Il fait passer le courant dans… » | ✗ « de l'eau salée » (+5) · « de la soude fondue » · ✗ « du sel bien sec » (+4). `apres` : sans eau, c'est Na⁺ qui capte les électrons ; dans un solide, les ions ne bougent pas |
| 14 | `couples` Q | Solution de sulfate de cuivre, couples Cu²⁺/Cu et O₂/H₂O. Le gaz formé à l'anode rallume une bûchette incandescente. « À l'anode : » | ✓ 2 H₂O ⇄ O₂ + 4 H⁺ + 4 e⁻ · ✗ O₂ + 4 H⁺ + 4 e⁻ ⇄ 2 H₂O (+1) · ✗ 2 H₂O + 2 e⁻ ⇄ H₂ + 2 HO⁻ (+1) |
| 15 | `bilan` D, Q | Cathode : Cu²⁺ + 2 e⁻ ⇄ Cu ; anode : 2 H₂O ⇄ O₂ + 4 H⁺ + 4 e⁻. « Le bilan : » | ✓ 2 Cu²⁺ + 2 H₂O → 2 Cu + O₂ + 4 H⁺ · ✗ Cu²⁺ + 2 H₂O → Cu + O₂ + 4 H⁺ (NB-E) · ✗ 4 Cu²⁺ + 2 H₂O → 4 Cu + O₂ + 4 H⁺ (NB-E). `apres` : vérifier la charge des deux côtés |
| 16 | `rappel` V, pause | Sans la leçon sous les yeux : on veut couvrir une clé de nickel, dans une solution d'ions Ni²⁺. « On relie la clé… » | ✓ « à la borne − : c'est la cathode » · ✗ « à la borne + : c'est l'anode » (+1) · ✗ « à la borne + : c'est la cathode » (POL). **Position : 16/36, 44 %** |
| | **4. Compter la matière** | | |
| 17 | `relation` D, Q | Sn²⁺ + 2 e⁻ ⇄ Sn ; n(e⁻) = I·Δt/F. « m(Sn) = ? » | ✓ I·Δt·M/(2F) · ✗ I·Δt·M/F (NB-E) · ✗ 2·I·Δt·M/F (NB-E). `apres` : avec z électrons par ion : m = I·Δt·M/(z·F) |
| 18 | `masse` Q | I = 0,50 A pendant 40 min. « m(Sn) = ? » | ✓ 0,74 g · ✗ 1,5 g (NB-E) · ✗ 1,2·10⁻² g (CALC, minutes) |
| 19 | `tension-pari` P | Même I, même durée, mais un générateur de 12 V au lieu de 6 V, avec une résistance en plus. « La masse d'étain… » | ✗ « double » (TENS) · « ne change pas » · ✗ « est divisée par deux » (TENS). `apres` : c'est I·Δt qui compte les électrons |
| 20 | `trois-cuves-pari` P | Trois cuves à la suite, le même courant : Ag⁺, Cu²⁺, Cr³⁺. « Le plus de moles de métal : » | ✗ « le chrome, ion le plus chargé » (NB-E) · « l'argent, ion le moins chargé » · ✗ « autant dans les trois » (NB-E). `apres` : pour 6 électrons : 6 Ag, 3 Cu, 2 Cr |
| 21 | `duree` D, Q | m = I·Δt·M/(z·F). « Δt = ? » | ✓ z·m·F/(M·I) · ✗ m·F/(z·M·I) (NB-E) · ✗ z·m·F·I/M (CALC). `apres` : même ligne pour I ; le résultat est en secondes |
| 22 | `volume-gaz` Q | À l'étape 18, Cl₂ se forme à l'anode : n(e⁻) = 1,24·10⁻² mol ; V_m = 24,0 L·mol⁻¹. « V(Cl₂) = ? » | ✓ 0,15 L · ✗ 0,30 L (NB-E) · ✗ 2,6·10⁻⁴ L (+6, n divisé par V_m). `apres` : V = n·V_m |
| 23 | `ions-suffisants` Q | Même cuve, mais 100 mL à 0,020 mol·L⁻¹ d'ions Sn²⁺ ; pour 0,74 g il en faut 6,2·10⁻³ mol. « Au bout de 40 min… » | ✓ « les ions Sn²⁺ ont manqué » · ✗ « 0,74 g d'étain est déposé » (+7) · ✗ « le générateur a fourni des ions » (+7). `apres` : n disponible = C·V = 2,0·10⁻³ mol : le dépôt s'arrête avant |
| 24 | `mesure-f` D, Q | TP : 0,50 A pendant 24 min, 0,237 g de cuivre déposé ; F = Q/(2·n) = 9,6·10⁴ C·mol⁻¹. On recommence avec de l'argent, sous 12 V. « On trouve pour F… » | ✓ « la même valeur » · ✗ « une valeur deux fois plus petite » (UNIV) · ✗ « une valeur deux fois plus grande » (UNIV). `apres` : F est la charge d'une mole d'électrons, quel que soit le métal |
| | **5. À quoi ça sert** | | |
| 25 | `purifier-pari` P | Deux électrodes en cuivre dans une solution d'ions Cu²⁺ ; l'anode est impure et s'oxyde. On néglige les impuretés. « [Cu²⁺]… » | ✗ « diminue » (BILAN) · « ne change pas » · ✗ « augmente » (BILAN). `apres` : l'anode rend ce que la cathode prend : on purifie ainsi le cuivre |
| 26 | `recharger` Q | Un accumulateur débite : une oxydation a lieu à sa borne −. On le recharge. « À cette même borne… » | ✓ « une réduction a lieu » · ✗ « l'oxydation va plus vite » (FORCE) · ✗ « l'oxydation continue » (FORCE). `apres` : recharger, c'est électrolyser |
| | **6. Au bac** | | |
| 27 | `bac22n-geste` modèle rédigé, Q | PC 2022 N, énoncé. « Premier geste : » | ✓ « lire ce qui se forme sur la plaque » · ✗ « dire anode, car la plaque est en métal » (POL) · ✗ « calculer la charge Q = I·Δt » (+8). `apres` : questions 1, 2.1 et 2.2 rédigées, une raison par ligne |
| 28 | `bac22n-ligne` D, Q | Question 3 : Cr³⁺ + 3 e⁻ ⇄ Cr. « n(Cr) = ? » | ✓ I·Δt/(3F) · ✗ I·Δt/F (NB-E) · ✗ 3·I·Δt/F (NB-E) |
| 29 | `bac22n-num` Q | « m(Cr) = ? » | ✓ 2,6 g · ✗ 7,8 g (NB-E) · ✗ 4,3·10⁻² g (CALC, minutes) |
| 30 | `bac22r-schema` Q | PC 2022 R, énoncé, sans figure. L'élève complète. Question 1. « On relie… » | ✓ « la plaque à −, le graphite à + » · ✗ « la plaque à +, le graphite à − » (POL) · ✗ « peu importe le branchement » (+3). `apres` : le schéma complet ; anode en graphite, I sort de + |
| 31 | `bac22r-bilan` Q | Question 2 ; les deux demi-équations sont écrites. « Le bilan : » | ✓ 2 Au³⁺ + 6 Cl⁻ → 2 Au + 3 Cl₂ · ✗ Au³⁺ + 2 Cl⁻ → Au + Cl₂ (NB-E) · ✗ Au³⁺ + 6 Cl⁻ → Au + 3 Cl₂ (NB-E) |
| 32 | `bac22r-duree` Q | Question 3. « Δt = ? » | ✓ 15 min · ✗ 5,1 min (NB-E, 1 e⁻) · ✗ 10 min (NB-E, 2 e⁻) |
| 33 | `bac11-solution` Q | PC 2011 N, question 3 ; n(Ag) nécessaire = 1,4·10⁻² mol, rappelé. « Convient… » | ✓ la solution (S₂) · ✗ la solution (S₁) (+7) · ✗ les deux solutions (+7) |
| 34 | `bac15-volume` Q | PC 2015 N, question 3 ; 2 Cl⁻ ⇄ Cl₂ + 2 e⁻. « V(Cl₂) = ? » | ✓ 0,58 L · ✗ 1,2 L (NB-E) · ✗ 9,7·10⁻³ L (CALC, minutes) |
| | **7. Retour** | | |
| 35 | `retour` Q | La cellule de l'énigme. On enlève le générateur, on remet la résistance. « La lame de zinc… » | ✓ « maigrit de nouveau » · ✗ « continue de s'épaissir » (FORCE) · ✗ « ne change plus » (FORCE). `apres` : Q_r repart vers K : la pile a été rechargée |
| 36 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; bilan et renvois piège par piège | |

Toutes les étapes sauf la dernière portent une action (A7).

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/electrolyse/items.yaml` (préfixe `mc.physics.pc_electrolyse.`) ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| FORCE (`sens-force-vs-spontane`) | forcer, c'est accélérer le sens spontané | **`retourner-pari`** (4, 26, 35) |
| POL (`polarite-comme-pile`) | l'anode est la borne −, comme dans une pile | **`anode-pari`** (9, 16, 27, 30) |
| SOURCE (`electrolyse-source-energie`) | la cellule fournit de l'énergie électrique | **`energie`** |
| COUR (`sens-courant-electrons`) | les électrons vont comme le courant | **`electrons-sens`** (10) |
| NB-E (`faraday-stoechiometrie-electronique`) | mauvais nombre d'électrons | **`trois-cuves-pari`** (15, 17, 18, 21, 22, 28, 29, 31, 32, 34) |
| CALC (`faraday-calcul-unites`) | minutes, rapport inversé | **`masse`** (2, 21, 29, 34) |
| TENS (`tension-decide-la-quantite`) | la masse se lit sur la tension | **`tension-pari`** |
| UNIV (`faraday-constante-universelle`) | F dépend du métal ou du réglage | **`mesure-f`** |
| BILAN (`bilan-matiere-electrodes`) | mauvais bilan entre les deux électrodes | **`purifier-pari`** |
| `seuil-tension-continu` | tout générateur inverse le sens | **non testée** : hors cadre ; fiche facultative de l'étape 3 |
| +1 | oxydation et réduction échangées, ou équation écrite à l'envers | `chlorure` (1, 12, 14, 16) |
| +2 | les ions ne bougent pas, ou vont vers la mauvaise électrode | `ions-sens` |
| +3 | sans les signes du générateur, on ne peut rien dire | **`observation`** (30) |
| +4 | des électrons traversent la solution ; un solide conduit comme une solution | `montage` (13) |
| +5 | c'est toujours l'ion métallique qui réagit | **`eau-pari`** (13) |
| +6 | V = n/V_m | `volume-gaz` |
| +7 | le générateur apporte la matière ; la formule vaut même sans ions | **`ions-suffisants`** (33) |
| +8 | calcul avant lecture des observations | `bac22n-geste` |

## 6. Au bac (B6)

Les neuf sujets sont PC (filière SPC). Aucun sujet SM n'est transcrit ; la bible cite PC R 2026 (nickelage) et SM N 2026 (dihydrogène), non transcrits : rien n'en est tiré ici.

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2022 N](https://www.alloschool.com/element/136621), ex. 1, partie 1, chromage (2,25 pts) `bk-2022-n-x1` | exemple commenté : 27 à 29 | valeurs recalculées ici |
| [PC 2022 R](https://www.alloschool.com/element/136624), ex. 1, partie 1, dorure (2,25 pts) `bk-2022-r-x1` | complété par l'élève : 30 à 32 | valeurs recalculées ici |
| [PC 2011 N](https://www.alloschool.com/element/94445), chimie, argenture (2,5 pts) `bk-2011-n-x1b` | question 3 : 33 ; 1 et 2 : méthode 14, 17, 18, gabarit 9 | valeurs recalculées ici |
| [PC 2015 N](https://www.alloschool.com/element/94472), ex. 1, première partie, NaCl (2,25 pts) `bk-2015-n-x1b` | question 3 : 34 ; 1 et 2 : méthode 6, 11, 12, gabarits 1 et 3 | valeurs recalculées ici |
| [PC 2018 N](https://www.alloschool.com/element/57726), ex. I, partie I, PbBr₂ (2 pts) `bk-2018-n-x1` | méthode 6, 11, 21, 22 ; gabarits 5 et 6 | valeurs recalculées ici |
| [PC 2019 N](https://www.alloschool.com/element/68300), ex. I, partie 1, ZnI₂ (2 pts) `bk-2019-n-x1` | méthode 6, 11, 21 ; gabarits 1 et 5 | valeurs recalculées ici |
| [PC 2023 R](https://www.alloschool.com/element/142484), ex. 1, partie I, ZnBr₂ (2,75 pts) `bk-2023-r-x1` | QCM : méthode 4, 6, 11, gabarit 10 ; relation : 17, gabarit 9 | valeurs recalculées ici |
| [PC 2013 R](https://www.alloschool.com/element/94461), chimie, première partie, NiCl₂ (2 pts) `bk-2013-r-x1` | méthode 9, 11, 18 ; gabarits 3 et 4 | valeurs recalculées ici |
| [PC 2012 R](https://www.alloschool.com/element/94455), chimie, première partie, CuBr₂ (3 pts) `bk-2012-r-x1` | méthode 9 à 11, 18 ; gabarits 2 et 4 | valeurs recalculées ici |

**PC 2022 N.** « On observe un dégagement de dioxygène O₂(g) au niveau de l'électrode en graphite et un dépôt uniforme de chrome sur la plaque d'acier. » « Identifier l'électrode qui joue le rôle de la cathode. Justifier
votre réponse. » (0,5) « Recopier le numéro de la question et choisir, parmi les réponses proposées, celle qui est juste. » « 2.1. » (0,5) « L'équation de la réaction au niveau de l'électrode de graphite s'écrit ainsi : » « 2.2. » (0,5)
« L'équation de la réaction au niveau de la plaque d'acier s'écrit ainsi : » « L'électrolyse a duré Δt = 2 h. Déterminer la masse m(Cr) de chrome déposé sur la plaque d'acier. » (0,75) I = 2 A ; 1F = 96500 C.mol⁻¹ ;
M(Cr) = 52 g.mol⁻¹.

**PC 2022 R.** « On plonge totalement une plaque de cuivre dans une solution aqueuse de chlorure d'or (III) Au³⁺(aq) + 3 Cl⁻(aq) et on la relie à l'un des pôles d'un générateur électrique G, puis on relie l'autre pôle de G à une
électrode de graphite immergée dans la même solution. » « Faire un schéma du dispositif expérimental utilisé pour cette électrolyse, en précisant l'anode et le sens du courant dans le circuit extérieur de l'électrolyseur. » « Écrire
l'équation de la réaction chimique ayant lieu au niveau de chaque électrode ainsi que l'équation bilan. » « Trouver, en minutes (min), la durée Δt nécessaire au dépôt d'une masse d'or m(Au) = 0,031 g. » (0,75 chacune)
I = 50 mA ; M(Au) = 197 g.mol⁻¹ ; 1F = 9,65·10⁴ C.mol⁻¹.

**PC 2011 N, question 3.** « On dispose de deux solutions (S₁) et (S₂) de nitrate d'argent, de concentrations respectives C₁ = 1,8×10⁻² mol.L⁻¹ et C₂ = 3×10⁻² mol.L⁻¹ et de même volume V = 0,5 L. Déterminer parmi ces deux solutions
celle qui permet d'obtenir la masse m(Ag). » (0,5)

**PC 2015 N, question 3.** « Le générateur alimente le circuit avec un courant électrique d'intensité constante I = 3 A. Calculer le volume du dichlore formé pendant la durée Δt = 25 min. » (1) V_m = 25,0 L.mol⁻¹.

**Défauts imprimés, à dire sous la citation.** PC 2013 R : « La masse molaire du cuivre : M(Ni) = 58,7 g.mol⁻¹ », il s'agit du nickel. PC 2012 R : « Électrolyse de la solution de cuivre II. », il s'agit de bromure de cuivre II.
PC 2011 N : deux parties portent le titre « Partie I » ; et le sujet nomme « galvanisation » le dépôt d'un métal quelconque, alors que le mot désigne d'ordinaire un dépôt de zinc [À VÉRIFIER]. PC 2015 N, 2019 N et
2023 R : l'électrode (B) est à gauche et (A) à droite ; on lit les signes, pas l'ordre des lettres.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse ; une masse sous 1 mg ; un dépôt que les ions disponibles ne permettent pas (sauf gabarit 7). Poids R / E / P : PC 50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | PC ; SM | Leurres |
|---|---|---|---|---|---|
| 1 | `ely-electrodes` | R, 1 | signes du générateur, ou sens de I, ou observation : anode, cathode, sens des électrons ; le côté est tiré au sort | 2.3.3.2 ; 2.3.3.1 | POL, COUR, +3 |
| 2 | `ely-schema` | E, 1 | un énoncé sans figure : placer générateur, I, anode, cathode, produits (formes 2022 R, 2012 R) | 2.3.3.3 ; 2.3.3.2 | POL, COUR, +4 |
| 3 | `ely-equations` | R, 2 | couples donnés (métal de charge 1 à 3 ; halogène, ou eau) : demi-équations, bilan | 2.3.3.4 ; 2.3.3.3 | NB-E, +1, +5 |
| 4 | `ely-masse` | R, 2 | I ∈ [0,05 ; 5] A, Δt ∈ [10 min ; 5 h] : masse déposée | 2.3.3.5 ; 2.3.3.4 | NB-E, CALC |
| 5 | `ely-duree-intensite` | R, 2 | masse donnée : Δt en min, ou I (formes 2019 N, 2022 R, 2018 N) | 2.3.3.5 ; 2.3.3.4 | NB-E, CALC |
| 6 | `ely-volume` | R, 2 | V_m donnée : volume de Cl₂, H₂ ou O₂ (4 e⁻) (formes 2015 N, 2018 N) | 2.3.3.5 ; 2.3.3.4 | NB-E, CALC, +6 |
| 7 | `ely-solution` | P, 3 | masse voulue et deux solutions : laquelle suffit, puis concentration finale (forme 2011 N) | 2.3.3.5 ; 2.3.3.4 | +7, NB-E |
| 8 | `ely-faraday` | E, 2 | tableau de cinq mesures (Q, m), dispersion de 1 % : pente, puis F | 2.3.3.5 ; 2.3.3.4 | UNIV, NB-E, CALC |
| 9 | `ely-demo` | P, 2 | démonstration à trous de m = I·Δt·M/(z·F), puis valeur (formes 2011 N, 2023 R) | 2.3.3.5 ; 2.3.3.4 | NB-E, CALC |
| 10 | `ely-idees` | R, 1 | qualitatif : forcé, équilibre, énergie, tension, ions consommés, recharge (forme QCM 2023 R) | 2.3.3.1, 2 ; 2.3.3.1 | FORCE, SOURCE, TENS, BILAN, POL |

**Tirages** : masses molaires réelles ; V_m toujours donnée ; les couples sont toujours donnés, avec les produits observés. Poids forts : `ely-masse`, `ely-duree-intensite`, `ely-equations`. Faibles : `ely-faraday`, `ely-idees`.

## 8. Contrôles, histoire, incertitudes

- **Recalculé, leçon** : 386/96 500 = 4,0·10⁻³ ; 0,50·2400 = 1200 C ; n(e⁻) = 1,244·10⁻² mol ; n(Sn) = 6,22·10⁻³ mol ; 0,738 g ; sans le 2, 1,48 g ; en minutes 1,23·10⁻² g ; V(Cl₂) = 0,149 L ; 0,100·0,020 = 2,0·10⁻³ mol ;
  TP : 0,50·1440 = 720 C ; 0,237/63,5 = 3,732·10⁻³ mol ; F = 9,646·10⁴, affiché 9,6·10⁴. Avec 30 min, la masse d'étain valait 0,55 g, la réponse de PC 2013 R : d'où les 40 min.
- **PC 2022 N** : 14 400 C ; n(e⁻) = 0,1492 ; 2,59 g ; sans le 3, 7,76 g ; en minutes 4,3·10⁻² g. **PC 2022 R** : 1,574·10⁻⁴ mol ; 45,6 C ; 911 s = 15,2 min ; leurres 5,1 et 10,1 min.
- **PC 2011 N** : n(Ag) = 1,40·10⁻² mol, 1,51 g ; S₁ : 9,0·10⁻³ mol ; S₂ : 1,5·10⁻² mol. **PC 2015 N** : 4500 C ; 2,33·10⁻² mol ; 0,583 L.
- **PC 2018 N** : 0,100 mol ; I = 5,4 A ; V = 7,05 L. **PC 2019 N** : 9443 s = 157 min. **PC 2023 R** : 295,2 C ; 0,100 g ; réponse B. **PC 2013 R** : 0,547 g. **PC 2012 R** : 1,18 g.
- **Histoire** (une place) : étape 13, Davy, 1807, sodium obtenu en faisant passer un courant dans la soude fondue ; potassium la même année, à partir de la potasse [V] (<https://en.wikipedia.org/wiki/Humphry_Davy>).
  Fiche facultative : l'aluminium, Hall et Héroult, 1886, chacun de son côté ; cellules sous moins de 5 V et 100 à 300 kA [V] (<https://en.wikipedia.org/wiki/Hall%E2%80%93H%C3%A9roult_process>) : une petite tension, un courant
  énorme, bon écho de l'étape 19. Les dates de naissance et de mort données par la bible C9 n'ont pas été retrouvées sur cette page. Faraday (1833 ou 1834 selon la référence) n'est pas daté dans la leçon.
- **Exactitude à garder à l'écran** : étape 3, le générateur impose un courant inverse, donc une tension supérieure à celle de la pile : le dire dans la fiche, pas dans la question ; étape 19, sans la résistance ajoutée, I
  changerait avec la tension ; étape 23, quand Sn²⁺ manque, une autre réaction prend le relais (l'eau) ; étape 24, les mesures du TP sont **construites**, à dire telles.
- **Sécurité** : le dichlore et le dibrome sont toxiques ; l'étape 11 le dit en une phrase, aucune expérience n'est proposée à la maison.
- **Points ouverts** : les conceptions « + » ; la longueur des options (A5) à passer au contrôle une fois les textes écrits.
- **Tranché** : les jeux nouveaux `pile` et `cuve` dans la scène `circuit` sont permis (décidé le 24 décembre : un jeu ajouté à une scène existante n'est pas un type nouveau). La tension minimale reste en enrichissement. La leçon est masquée au profil SVT, comme la bible le demande.
