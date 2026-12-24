# Spec v3 : l'atome et la mécanique de Newton (`pc/atome`)

> Plan d'auteur pour `/pilote/atome` (fichiers `atome-*.js`), chapitre `atome-mecanique-newton`, filières **SM et PC** (`filieres: ["sm-a", "sm-b", "pc"]`), dernière
> leçon de la mécanique. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M9
> (`docs/bible/02-physique.md` l. 1666-1730). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée, non portée :
> `content/pc/atome-mecanique-newton/`.
>
> **Leçon courte : 25 étapes** (23 en parcours PC), 6 gabarits. Pas de manipulation : aucun réglage n'apprend plus que les flèches de l'échelle.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 13, `pc-pc.yaml` l. 368-372) et en SM (p. 14, `pc-sm.yaml` l. 383-387). **Rien en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.6.1` | « Connaître les expressions de la force d'interaction gravitationnelle et de la force d'interaction électrostatique. » | 1, 3 à 5 |
| `1.4.6.2` | « Connaître que l'énergie de l'atome est quantifiée. » | 9 à 11, 16, 19, 20, 25 |
| `1.4.6.3` | « Savoir que la mécanique de Newton ne permet pas d'expliquer la quantification de l'énergie de l'atome. » | 6 à 8 |
| `1.4.6.4` | « Connaître et exploiter la relation ΔE = h.ν . » | 12 à 15, 18, 21 à 24 |
| `1.4.6.5` | « Expliquer le spectre de raies. » | 2, 9, 17, 22, 24, 25 |

**Au bac** : jamais tombé en PC (36 sujets lus) ; deux fois en SM (2013 R, 2,25 points ; 2017 N, 1 point, dans l'optique). L'annexe 1 (PC p. 22, SM p. 24) nomme aussi les niveaux d'énergie « d'une molécule et d'un noyau » : une phrase dans l'`apres` de 11, le noyau étant déjà vu dans `noyaux`. Les documents du dépôt qui disent « jamais » sont à corriger pour
la SM.

### 1.2 Hors cadre, et pourquoi
La formule E_n = −13,6/n² n'est pas exigée : l'énoncé la donne (SM 2013 R, vu sur image). Le calcul de l'orbite, le rayonnement d'une charge accélérée et la chute de l'électron [DÉDUIT] : l'ancienne leçon y
passait la moitié de son temps ; le cadre demande seulement de **savoir** que Newton n'explique pas la quantification. Une phrase et une fiche, pas de calcul noté. Le modèle de Bohr, les
orbitales : non.

### 1.3 Ce que l'élève sait déjà
`lumiere` : c = λ·ν, le spectre visible, le prisme. `noyaux` : l'électronvolt, 1 eV = 1,602·10⁻¹⁹ J, un diagramme d'énergie à lire. [`satellites`](satellites.md) (à écrire avant celle-ci) : la force centrale d'un satellite, v = √(G·M/r), toute
altitude possible. Loi de Coulomb : tronc commun ou 1ère Bac selon la filière [À VÉRIFIER], donc construite à l'étape 3.

## 2. L'énigme et la chaîne des idées

**L'énigme (`raies-pari`).** Une lampe à filament, regardée à travers un prisme, donne un arc-en-ciel sans trou. Une lampe remplie d'hydrogène ne donne que quatre raies visibles, toujours aux mêmes
places. **Pourquoi l'atome choisit-il ses couleurs ?** Un satellite, lui, peut tourner à n'importe quelle altitude.

**Le fil : « un escalier, pas une rampe. »**

1. Deux forces de même forme, en 1/r² → 2. entre l'électron et le proton, l'électrique est 10³⁹ fois plus grande → 3. un atome serait donc un petit système planétaire : tout rayon permis, toute
énergie permise → 4. l'énergie perdue part en lumière et fixe la couleur : il devrait les émettre toutes ; il n'émet que des raies → 5. son énergie ne prend que certaines valeurs : elle est quantifiée → 6. descendre d'une marche, c'est émettre
un photon : ΔE = h·ν → 7. grande marche, grande fréquence, petite longueur d'onde → 8. monter demande exactement la bonne énergie → **pause, rappel** → 9. les raies sombres et les raies brillantes sont aux
mêmes places → 10. le bac.

## 3. La figure-clé : l'échelle des niveaux

Scène `niveaux` copiée de `noyaux-scenes-a.js` (niveaux horizontaux à la hauteur des énergies, flèches cotées), reliée à une bande de spectre copiée de `prisme` (`lumiere-scenes-b.js`). Aucune scène d'un type nouveau, mais **des
jeux à ajouter, à confirmer par le propriétaire** : cinq niveaux dans `niveaux` (son code en prévoit deux ou trois par jeu), et une bande de raies, brillantes ou sombres, pour `prisme`, qui ne trace
aujourd'hui qu'une bande graduée. **Version sans ces jeux** : l'échelle et les bandes en images fixes, une par étape. Hauteurs calculées ; les niveaux serrés près de zéro sont dilatés, et la scène le dit.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `raies-pari` | la bande continue ; `reveal` : la bande de l'hydrogène, quatre raies |
| 2 | `rampe` | un satellite et un atome ; `reveal` : une pente continue d'énergies |
| 3 | `raies-energies` | la bande de raies ; `reveal` : la pente devient cinq niveaux |
| 4 | `descente` | une flèche de 3 vers 2 ; `reveal` : sa raie rouge |
| 5 | `grande-marche` | une flèche de 4 vers 2 ; `reveal` : sa raie bleue |
| 6 | `montee` | trois photons arrivent ; `reveal` : un seul est absorbé |
| 7 | `absorption` | la bande brillante ; `reveal` : la bande sombre, alignée dessous |

**Ses paris** : `raies-pari`, `rapport-forces`, `grande-marche`, `montee`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-gravite` V | Deux corps de masses m et m′, à la distance r. « La force de gravitation vaut… » | ✓ G·m·m′/r² · ✗ G·m·m′/r (+1) · ✗ G·(m + m′)/r² (+14). `apres` : on double r, elle est quatre fois plus petite |
| | **1. L'énigme** | | |
| 2 | `raies-pari` P | Une lampe à filament et sa bande de couleurs. On la remplace par une lampe à hydrogène. « Le prisme montre… » | ✗ « la même bande, moins vive » (CONT) · ✗ « une seule couleur » (+2) · « quelques raies fines, séparées ». `apres` : quatre raies visibles : un spectre de raies |
| | **2. L'atome comme un petit système solaire** | | |
| 3 | `coulomb` Q | Entre deux charges, même forme : les charges remplacent les masses, k remplace G. « Entre deux électrons, la force vaut… » | ✓ k·e²/r², répulsive · ✗ k·e²/r², attractive (ATTR) · ✗ k·e²/r, répulsive (+1). `apres` : la gravitation attire toujours ; entre le proton et l'électron, les deux forces attirent |
| 4 | `rapport-forces` P | Un proton, un électron, les deux forces. « La force électrostatique est plus grande environ… » | ✗ « 10 fois » (GRAV) · ✗ « 10⁶ fois » (GRAV) · « 10³⁹ fois ». `apres` : dans l'hydrogène, 8,2·10⁻⁸ N contre 3,6·10⁻⁴⁷ N. On néglige la gravitation dans l'atome |
| 5 | `rapport-r` Q | On double la distance entre l'électron et le proton. « Le rapport des deux forces est… » | ✓ « le même » · ✗ « quatre fois plus petit » (GRAV) · ✗ « deux fois plus petit » (GRAV). `apres` : les deux forces sont divisées par quatre ; r se simplifie |
| 6 | `rampe` Q | Un satellite autour de la Terre, un électron autour du proton : même forme de force. « Selon Newton, l'électron peut tourner… » | ✓ « à toute distance du noyau » · ✗ « à quelques distances précises » (+4) · ✗ « à une seule distance » (+4). `apres` : autre rayon, autre énergie : toutes les énergies seraient donc permises |
| 7 | `couleur` Q | Quand l'atome perd de l'énergie, elle part en lumière, et la quantité perdue fixe la couleur. Selon Newton, toute perte est possible. « La lampe à hydrogène devrait montrer… » | ✓ « une bande continue » · ✗ « quelques raies fines » (+4) · ✗ « une seule raie » (+2) |
| 8 | `contradiction` Q | La bande prévue, la bande observée. « Ce qui est en défaut, c'est… » | ✓ « la mécanique de Newton, dans l'atome » · ✗ « la mécanique de Newton, partout » (FAUX) · ✗ « l'expérience, mal réglée » (FAUX). `apres` : elle reste juste pour un satellite. Fiche : un second défaut, l'électron qui tourne devrait rayonner et tomber sur le noyau ; rien à calculer |
| | **3. Ce que disent les raies** | | |
| 9 | `raies-energies` Q | Chaque raie est une perte d'énergie. Les raies sont séparées, toujours aux mêmes places. « Les énergies possibles de l'atome sont… » | ✓ « séparées les unes des autres » · ✗ « continues, sans trou » (CONT) · ✗ « toutes égales » (+2). `apres` : l'énergie de l'atome est **quantifiée**. L'échelle se dessine : 0 eV, l'électron est libre ; en dessous, il est lié, il faut lui fournir de l'énergie pour l'arracher : d'où le signe négatif |
| 10 | `escalier` Q | Cinq niveaux de l'hydrogène : −13,6 ; −3,40 ; −1,51 ; −0,85 ; −0,54 eV. « L'énergie de l'atome peut-elle valoir −2,0 eV ? » | ✓ Non · ✗ « Oui, entre deux niveaux » (CONT) · ✗ « Oui, pendant une descente » (CONT). `apres` : il passe d'un niveau à l'autre, sans s'arrêter entre les deux |
| 11 | `fondamental` Q | Même échelle. « L'état fondamental est le niveau… » | ✓ −13,6 eV · ✗ −0,54 eV (+5) · ✗ 0 eV (+5). `apres` : le plus bas. Au-dessus, des états excités ; à 0 eV, l'électron est arraché |
| 12 | `descente` D, Q | L'atome descend de E₃ à E₂. Il émet un photon d'énergie E₃ − E₂. « \|ΔE\| = ? » | ✓ 1,89 eV · ✗ 4,91 eV (+15) · ✗ 1,51 eV (+6). `apres` : un atome, une descente, un photon |
| 13 | `grande-marche` P | La descente 3 → 2 donne une raie rouge ; la descente 4 → 2 part de plus haut. « Sa raie sera… » | ✗ « plus sombre, mais rouge » (+13) · « plus vers le bleu » · ✗ « plus vers l'infrarouge » (PLANCK). `apres` : l'énergie du photon est proportionnelle à sa fréquence : ΔE = h·ν ; h = 6,63·10⁻³⁴ J·s, constante de Planck |
| 14 | `planck` D, Q | ΔE = h·ν et ν = c/λ. « λ = ? » | ✓ h·c/ΔE · ✗ ΔE/(h·c) (PLANCK) · ✗ h·ΔE/c (PLANCK). `apres` : en joules, 1 eV = 1,602·10⁻¹⁹ J. 6,63·10⁻³⁴ × 3,00·10⁸/1,602·10⁻¹⁹ = 1,24·10⁻⁶ : **h·c = 1240 eV·nm**. 3 → 2 : 656 nm ; 4 → 2 : 486 nm |
| 15 | `rappel` V, pause | Sans la leçon sous les yeux : un photon de 2,0 eV ; h·c = 1240 eV·nm. « λ = ? » | ✓ 620 nm · ✗ 2480 nm (PLANCK) · ✗ 1,6·10⁻³ nm (PLANCK). **Position : 15/25, 60 %** |
| 16 | `montee` P | Un atome à −13,6 eV ; trois photons : 5,0 ; 10,2 ; 11,0 eV. « Il absorbe… » | « celui de 10,2 eV seulement » · ✗ « ceux de 10,2 et 11,0 eV » (+8) · ✗ « les trois » (CONT). `apres` : il faut tomber juste sur un niveau |
| 17 | `absorption` Q | De la lumière blanche traverse de l'hydrogène chaud, dont des atomes sont déjà en n = 2 ; des raies sombres apparaissent. « Elles sont… » | ✓ « aux mêmes places que des raies brillantes de la lampe » · ✗ « entre les raies brillantes » (+9) · ✗ « réparties au hasard » (CONT). `apres` : les deux bandes se posent l'une sous l'autre ; mêmes niveaux, donc mêmes écarts. C'est ainsi qu'on reconnaît un gaz de loin |
| 18 | `lampadaire` Q | Une lampe au sodium est orange. « Pour émettre une lumière plus violette, il faut une transition… » | ✓ « plus grande en énergie » · ✗ « plus petite en énergie » (PLANCK) · ✗ « de même énergie, mais plus de photons » (+13). `apres` : plus de photons : plus de lumière, même couleur |
| | **4. Au bac [bandeau]** | | |
| 19 | `sm13-a` modèle rédigé, Q | SM 2013 R, question 1 : atomes à −13,6 eV, photons de 1,51 eV et 12,09 eV, le diagramme. « Premier geste : calculer… » | ✓ « −13,6 eV plus l'énergie du photon » · ✗ « la longueur d'onde du photon » (+16) · ✗ « l'écart entre l'énergie du photon et 0 eV » (+15). `apres` : 12,09 eV rédigé : −1,51 eV, c'est n = 3, photon absorbé |
| 20 | `sm13-d` Q | La suite, à l'élève. « Le photon de 1,51 eV est… » | ✓ « transmis, l'atome reste à n = 1 » · ✗ « absorbé, l'atome passe à n = 3 » (+10) · ✗ « absorbé, l'atome reste à n = 1 » (+8). `apres` : −13,6 + 1,51 = −12,09 eV : aucun niveau |
| 21 | `sm13-b` D, Q | Question 2 : de n = 2 à n = 1, sur le diagramme du sujet (−3,39 et −13,6 eV). « λ = ? » | ✓ 122 nm · ✗ 91 nm (+6, 13,6 eV) · ✗ 73 nm (+15, somme des deux). `apres` : ΔE = 10,21 eV ; dans l'ultraviolet |
| 22 | `sm13-c` D, Q | Question 3 : λ = 489 nm. « La transition est… » | ✓ 4 → 2 · ✗ 3 → 2 (+7) · ✗ 4 → 1 (+17). `apres` : ΔE = 1240/489 = 2,54 eV = 3,39 − 0,85 |
| 23 | `sm17-a` Q | SM 2017 N : laser hélium-néon, λ = 633 nm. « L'énergie du photon, en électronvolts : » | ✓ 1,96 eV · ✗ 0,51 eV (PLANCK) · ✗ 3,14·10⁻¹⁹ eV (+18) |
| 24 | `sm17` Q | La suite : niveaux du néon 20,66 ; 20,29 ; 19,45 ; 18,70 ; 18,37 eV. « La transition va de… » | ✓ 20,66 à 18,70 eV · ✗ 20,29 à 18,37 eV (+11) · ✗ 18,70 à 20,66 eV (+12). `apres` : 1,96 et non 1,92 ; une émission descend |
| 25 | `retour` Q, puis `end` | « L'hydrogène n'émet que certaines couleurs parce que… » | ✓ « seuls certains écarts d'énergie existent » · ✗ « le prisme arrête les autres » (+2) · ✗ « l'électron tourne à une seule vitesse » (+4). `apres` : phrase forte : « L'énergie de l'atome est un escalier, pas une rampe. » |

Étape modèle rédigé : 19, complétée par l'élève en 20. Bandeau : en PC, « Sujet tombé en SM ; même capacité au cadre PC » ; en SM, « Tombé en SM », avec l'année. Parcours PC : 23 et 24
se passent (optique et néon) ; il reste 23 étapes, rappel à 65 %.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_atome_mecanique_newton.*` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| GRAV (`gravitation-consideree-significative`, `rapport-forces-dependrait-de-r`) | la gravitation compte dans l'atome ; le rapport dépend de r | **`rapport-forces`**, **`rapport-r`** |
| ATTR (`coulomb-toujours-attractive-comme-gravitation`) | la force électrostatique attire toujours | **`coulomb`** |
| CONT (`energie-atome-continue-non-quantifiee`) | l'énergie varie sans saut | **`raies-energies`**, **`escalier`** (2, 16, 17) |
| FAUX (`calcul-incomplet-confondu-avec-calcul-faux`) | la mécanique de Newton serait fausse | **`contradiction`** |
| PLANCK (`relation-planck-mal-manipulee`) | relation inversée ou mal isolée | **`planck`**, **`grande-marche`** (15, 18, 23) |
| +1, +3 | 1/r pris pour 1/r² ; pas de force entre charges de même signe | `sav-gravite`, `coulomb` ; gabarit 1 |
| +2 | le prisme choisit les couleurs ; un gaz, une couleur | **`raies-pari`** (7, 9, 25) |
| +4 | Newton prévoit déjà des niveaux | **`rampe`** (7, 25) |
| +5 | le niveau fondamental est le plus proche de zéro | `fondamental` |
| +6 | l'énergie d'un niveau prise pour un écart | **`descente`**, `sm13-b` |
| +7 | la transition jugée à son seul niveau d'arrivée | `sm13-c` |
| +8, +10 | un photon trop riche absorbé, le reste gardé ; valeur du photon prise pour celle d'un niveau | **`montee`**, `sm13-d` ; **`sm13-d`** |
| +9 | raies sombres et brillantes sans rapport | `absorption` |
| +11, +12 | écart voisin jugé suffisant ; une émission qui monte | `sm17` |
| +14, +15 | masses ou charges ajoutées ; énergies ajoutées au lieu d'être soustraites | `sav-gravite` ; `descente`, `sm13-a`, `sm13-b` |
| +16 à +18 | λ calculée avant de regarder les niveaux ; bon départ, mauvaise arrivée ; joules écrits en eV | `sm13-a` ; `sm13-c` ; `sm17-a` |
| +13 | la couleur dépend du nombre de photons | **`lampadaire`** (13) |

Conceptions laissées de côté, avec la raison : celles qui portent sur le calcul de l'orbite, l'accélération du mouvement circulaire et la chute de l'électron (`mcu-implique-…`, `vitesse-orbitale-…`,
`mecanisme-arret-…`, `trajectoire-elliptique-…`, `formule-orbite-…`). Le cadre ne demande pas ce calcul ; le mouvement circulaire est dans `lois-de-newton`.

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [SM 2013 R](https://www.alloschool.com/element/57639), exercice 3, deuxième partie (2,25 pts) | exemple commenté, puis complété : 19, 21, 22 | lu sur image |
| [SM 2017 N](https://www.alloschool.com/element/57672), dans l'exercice d'optique (1 pt) | complété : 24 | lu dans le texte du PDF et sur image |

**SM 2013 R.** « Le savant Planck a supposé que les échanges énergétiques entre la matière et un rayonnement monochromatique de fréquence ν ne peux se faire qu'en quantité déterminé . » « En 1905
Einstein à introduit la notion de photon en tant que particule de masse nulle et d'énergie E = hν . » « On expose les atomes d'hydrogène dans leurs états fondamentales à des photons d'énergie successives
1,51 eV et 12,09 eV . » « 1- Décrire à partir de ce diagramme ce qui se produit ? » (1) « 2- Calculer la longueur d'onde λ du rayonnement émis lors de la transition de l'électron du niveau d'énergie n = 2 au
niveau d'énergie n = 1 » (0,5) « 3- La longueur d'onde λ du rayonnement émis lors de la transition du niveau énergétique m au niveau énergétique n est λ = 489 nm . Déterminer m et n » (0,75) (Les fautes, et
« Série Palmer », « Série Pachen », sont dans l'original : Balmer, Paschen.)

**SM 2017 N.** « 2-1- Calculer, en électron-volt ( eV), l'énergie du photon associée à la lumière rouge émise. » (0,5) « 2-2- La figure 2 représente un diagramme simplifié des niveaux d'énergie de
l'atome de néon. La radiation de longueur d'onde λ = 633nm émise par le laser He-Ne est due au passage de l'atome du néon Ne du niveau d'énergie E_n au niveau d'énergie E_p . Déterminer E_n et E_p . » (0,5)

Le diagramme du sujet porte −3,39 eV ; −13,6/4 donne −3,40. La leçon écrit −3,40 et le sujet garde sa valeur : le dire à l'étape 21.

En PC, aucun sujet : SM 2013 R et les gabarits tiennent ce rôle.

## 7. Exercices générés

Tolérance 2 %. Rejet : leurre à moins de 2 %. Poids R / E / P : PC 50/15/35, SM 45/15/40. h, c, e et les niveaux toujours donnés.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `at-cours` | R, 1 | vrai ou faux, par affirmation : forces, quantification, limite de la mécanique de Newton ; une réponse courte à compléter : « pourquoi des raies ? » | 1.4.6.1, 2, 3, 5 | GRAV, ATTR, CONT, FAUX |
| 2 | `at-planck` | R, 1 | ΔE, ν ou λ donnée, les deux autres ; eV et J | 1.4.6.4 | PLANCK, eV non convertis |
| 3 | `at-transition` | R, 2 | diagramme (hydrogène, sodium, mercure simplifiés, valeurs données) : λ d'une transition ; visible ou non ? | 1.4.6.4, 5 | +6, +7 |
| 4 | `at-photon` | P, 2 | un photon, un atome dans son état fondamental : absorbé ? vers quel niveau ? justifier | 1.4.6.2, 4 | +8, +10, CONT |
| 5 | `at-identifier` | P, 3 | λ mesurée : trouver les deux niveaux parmi cinq (formes SM 2013 R, 2017 N) ; écarts voisins séparés de plus de 2 % | 1.4.6.4, 5 | +7, +11, +12 |
| 6 | `at-spectre` | E, 2 | un spectre gradué, brillant ou sombre : lire trois λ, calculer les ΔE, dire si le gaz est de l'hydrogène ; valeurs calculées, présentées comme telles | 1.4.6.4, 5 | PLANCK, +9, +11 |

Les niveaux du sodium et du mercure sont à sourcer avant l'écriture [À VÉRIFIER].

## 8. Contrôles, histoire, incertitudes

- **Rapport des forces** : k·e²/(G·m_e·m_p) = 2,3·10³⁹ ; à 5,3·10⁻¹¹ m, 8,2·10⁻⁸ N et 3,6·10⁻⁴⁷ N.
- **Transitions** (h·c = 1241,6 eV·nm avec les constantes du sujet, 1240 à trois chiffres) : 3 → 2, 1,89 eV, 656 nm ; 4 → 2, 2,55 eV, 486 à 487 nm ; 2 → 1, 10,21 eV, 121,6 à 121,7 nm avec les constantes du sujet ; 489 nm, 2,54 eV, 4 → 2 (3,39 − 0,85) ;
  633 nm, 1,96 eV, 20,66 − 18,70 = 1,96 ; 20,29 − 18,37 = 1,92.
- **`montee`** : −13,6 + 10,2 = −3,4 (n = 2) ; −13,6 + 11,0 = −2,6, aucun niveau ; 5,0 eV : −8,6, aucun niveau.
- **`sm13-d`** : −13,6 + 1,51 = −12,09 eV : aucun niveau. Le nombre 1,51 est aussi, en valeur absolue, l'énergie du niveau 3 : c'est le piège du sujet.
- **`absorption`** : à température ordinaire, l'hydrogène atomique froid absorbe surtout depuis n = 1, donc dans l'ultraviolet. Les raies sombres visibles (Balmer) demandent des atomes déjà en n = 2, comme à la surface
  du Soleil. L'énoncé de l'étape le dit.
- **Histoire** (bible M9, [V]) : Balmer, 1885, trouve une formule pour les raies de l'hydrogène sans savoir pourquoi elle marche ; Bohr, 1913, l'explique par des niveaux. Fiche à l'étape 14.
- **Points ouverts** : valeurs du sodium et du mercure ; conceptions « + ».

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Un maillon manquait** : pourquoi une énergie donne une couleur (`couleur`), puis ce que des raies séparées disent des énergies (`raies-energies`). Les niveaux n'apparaissent qu'après.
- **Forces** : l'élève donne les expressions, que le cadre demande de connaître.
- **Réponses qui se lisaient** : `rampe`, `grande-marche` (pari avant la formule), `sm13-b`, `sm13-c`, `sm17` (ΔE se calcule).
- **PC** : SM 2013 R reste dans le parcours, la capacité est la même ; seul SM 2017 N se passe.
- **Scènes** : la première version disait « aucun jeu nouveau » ; c'était faux, deux jeux sont à ajouter.
- **Gabarits** : le niveau E porte sur la lecture d'un spectre.
