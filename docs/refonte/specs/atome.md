# Spec v3 : l'atome et la mécanique de Newton (`pc/atome`)

> Plan d'auteur pour `/pilote/atome` (fichiers `atome-*.js`), chapitre `atome-mecanique-newton`, filières **SM et PC** (`filieres: ["sm-a", "sm-b", "pc"]`), dernière
> leçon de la mécanique. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md),
> [`reponse-ecrite`](reponse-ecrite.md). Fiche : bible M9 (`docs/bible/02-physique.md`). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md).
> Leçon minée, non portée : `content/pc/atome-mecanique-newton/`.
>
> **Leçon courte : 30 écrans** (29 étapes et la fin), 6 gabarits, le même parcours en SM et en PC. Révisé avant l'écriture : voir le § 9.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 13, `pc-pc.yaml`) et en SM (p. 14, `pc-sm.yaml`). **Rien en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.6.1` | « Connaître les expressions de la force d'interaction gravitationnelle et de la force d'interaction électrostatique. » | `sav-gravite`, `coulomb`, `rapport-forces`, `rapport-r` |
| `1.4.6.2` | « Connaître que l'énergie de l'atome est quantifiée. » | `raies-energies`, `escalier`, `fondamental`, `montee`, `sm13-a`, `sm13-d` |
| `1.4.6.3` | « Savoir que la mécanique de Newton ne permet pas d'expliquer la quantification de l'énergie de l'atome. » | `satellite`, `rampe`, `couleur`, `contradiction` |
| `1.4.6.4` | « Connaître et exploiter la relation ΔE = h.ν . » | `descente` à `rappel`, `pc15`, `sm13-b`, `sm13-c`, `bac-redige` |
| `1.4.6.5` | « Expliquer le spectre de raies. » | `raies-pari`, `raies-energies`, `absorption`, `lampadaire`, `sm13-e`, `retour` |

**Au bac.** Cinq sujets au moins, et non deux :

| Sujet | Où | Ce qui est demandé | Vu |
|---|---|---|---|
| SM 2013 R (RS31) | exercice 3, deuxième partie, 2,25 pts | absorption, λ d'une transition, transition d'une λ | image |
| SM 2017 N (NS30F) | dans l'optique, 1 pt | énergie d'un photon en eV, les deux niveaux du néon | image |
| SM 2015 R (RS31) | dans l'optique, 0,5 pt | ΔE entre deux niveaux du néon, en MeV | image |
| PC 2013 N | dans les ondes, 0,5 pt | énergie d'un photon en eV | image |
| PC 2015 N | QCM des ondes, 0,5 pt | énergie d'un photon en J | image |

La formule E = h·ν sert aussi dans le nucléaire (PC 2016 N et R, vus dans le texte du PDF seulement) : hors de cette leçon.
Recherche faite sur le texte de 62 PDF ; treize scans sans couche de texte (dont PC 2021 N et 2022 N) n'ont pas été cherchés : « au moins ».

### 1.2 Hors cadre, et pourquoi
E_n = −13,6/n² n'est pas exigée : l'énoncé la donne (SM 2013 R). Le calcul de l'orbite de l'électron, le rayonnement d'une charge accélérée et la chute de l'électron [DÉDUIT] : le cadre
demande seulement de **savoir** que Newton n'explique pas la quantification. Une phrase, rien de noté. Modèle de Bohr, orbitales : non. Sodium et mercure : leurs niveaux ne sont pas sourcés, ils
n'apparaissent pas (le sodium n'est cité que pour sa couleur). L'année de la loi de Coulomb n'est pas donnée.

### 1.3 Ce que l'élève sait déjà
`lumiere` : c = λ·ν, le spectre visible, le prisme. `noyaux` : l'électronvolt, un diagramme d'énergie à lire. `rotation`, `lois-de-newton` : la deuxième loi. Le satellite est dans `satellites`, qui
n'est pas encore en ligne : l'étape `satellite` rappelle elle-même v = √(G·M/r), sans lien. (La première version disait que `lois-de-newton` l'enseigne : c'est faux.) La loi de Coulomb est
construite à l'étape `coulomb`, par analogie : on ne suppose pas qu'elle est connue.

## 2. L'énigme et la chaîne des idées

**L'énigme (`raies-pari`).** Une lampe à filament, à travers un prisme, donne une bande sans trou. Une lampe à hydrogène, que donne-t-elle ? **Pourquoi l'atome choisit-il ses couleurs ?**

**Le fil : « un escalier, pas une rampe. »** 1. Deux forces de même forme, en 1/r². 2. Entre le proton et l'électron, l'électrique est 10³⁹ fois plus grande. 3. Un satellite tourne à toute distance ;
l'électron, selon Newton, aussi. 4. Toute énergie serait permise, donc toute couleur ; on n'en voit que quatre. 5. L'énergie de l'atome est donc quantifiée. 6. Descendre, c'est émettre un photon : ΔE = h·ν.
7. Grande marche, grande fréquence, petite longueur d'onde. **Pause, rappel.** 8. Monter demande exactement la bonne énergie. 9. Raies sombres et raies brillantes, mêmes places. 10. Le bac.

## 3. Les scènes (types existants, jeux ajoutés)

- `mobile` : `paire` (deux corps, leurs forces), `orbite` (un corps autour d'un centre).
- `prisme` : le montage (lampe, prisme) et une ou deux bandes. **Plein : de la lumière ; vide : pas de lumière** ; aucune couleur peinte, « violet » et « rouge » nomment les bouts.
- `niveaux` : `hydro` (six niveaux, 0 eV, la bande dessous), `continu`, `photons`, `sm13`, `neon`. Hauteurs non à l'échelle pour l'hydrogène, et la scène le dit ; à l'échelle pour le néon.
- `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **N** nombre à saisir ; **D** dérivation. ✓ juste.

| # | Clé, forme | Question | Options (✓) ou valeur ; erreurs reconnues |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `raies-pari` P | La lampe à hydrogène, à travers le prisme | la même bande, mais moins vive · une seule couleur, assez large · ✓ quelques traits fins, espacés |
| | **1. Ce qu'il faut savoir** (se passe) | | |
| 2 | `sav-gravite` V | Force de gravitation entre m et m′ | ✓ G·m·m′/r² · G·m·m′/r · G·(m + m′)/r² |
| 3 | `sav-lumiere` V | La lumière bleue, comparée à la rouge | ✓ λ plus petite, ν plus grande · λ plus grande, ν plus petite · λ plus petite, ν plus petite |
| | **2. L'atome comme un système solaire** | | |
| 4 | `coulomb` Q | Entre deux électrons | ✓ k·e²/r², ils se repoussent · k·e²/r², ils s'attirent · k·e²/r, ils se repoussent |
| 5 | `rapport-forces` P | La force électrique est plus grande… | 10⁹ fois · 10¹⁹ fois · ✓ 10³⁹ fois |
| 6 | `rapport-r` Q | On double r ; le rapport des deux forces est… | divisé par quatre · ✓ inchangé · divisé par deux |
| 7 | `satellite` D, Q | Plus haut, un satellite tourne… | ✓ moins vite · plus vite · à la même vitesse |
| 8 | `rampe` Q | L'électron, selon Newton, peut tourner… | ✓ à n'importe quelle distance · à certaines distances seulement · à une seule distance, fixée |
| 9 | `couleur` Q | La lampe devrait donc donner… | ✓ toutes les couleurs, sans trou · quelques couleurs, espacées · une seule couleur, très fine |
| 10 | `contradiction` Q | Ce qui est en défaut | la mécanique de Newton, dans tous les cas · ✓ la mécanique de Newton, dans l'atome · la mesure des raies de l'hydrogène |
| | **3. Ce que disent les raies** | | |
| 11 | `raies-energies` Q | L'énergie de l'atome… | prend toutes les valeurs possibles · ✓ ne prend que certaines valeurs · garde toujours la même valeur |
| 12 | `escalier` Q | De −1,51 à −3,40 eV, l'atome… | ✓ passe d'un coup d'un niveau à l'autre · descend peu à peu, en continu · s'arrête un instant à mi-chemin |
| 13 | `fondamental` Q | L'état fondamental, sur le diagramme | ✓ le niveau le plus loin de 0 eV · le niveau le plus proche de 0 eV · sur la ligne 0 eV |
| 14 | `descente` N | Énergie du photon, 3 → 2 | 1,89 eV ; 4,91 (somme) ; 1,51 et 3,40 (un niveau) ; −1,89 (signe) ; joules ; arrondi trop court |
| 15 | `grande-marche` P | La raie de 4 → 2, à côté de celle de 3 → 2 | à la même place, mais plus vive · ✓ plus près du violet · encore plus loin du violet |
| 16 | `planck` D, Q | λ = ? | ✓ h·c/ΔE · ΔE/(h·c) · h·ΔE/c |
| 17 | `lambda-calc` N | λ de 3 → 2 | 657 nm ; eV non convertis ; mètres ; fraction retournée ; eV divisés au lieu de multipliés |
| 18 | `rappel` V, pause | Photon deux fois plus énergique : λ… | ✓ deux fois plus petite · deux fois plus grande · la même |
| 19 | `montee` P | Photons de 5,0 ; 10,2 ; 11,0 eV | ✓ le photon de 10,2 eV seulement · ceux de 10,2 et de 11,0 eV · les trois photons, l'un ou l'autre |
| 20 | `absorption` Q | Les traits qui manquent sont… | ✓ aux places des raies de la lampe · entre les raies de la lampe · à des places au hasard |
| 21 | `lampadaire` Q | Pour une lumière plus violette | ✓ une transition de plus grande énergie · une transition de plus petite énergie · un plus grand nombre d'atomes de gaz |
| | **4. Au bac** | | |
| 22 | `pc15` Q | PC 2015 N, question 3 : les quatre choix du sujet, dans son ordre | 1,17.10⁻⁴⁸ · ✓ 3,75.10⁻¹⁹ · 35,7.10⁻¹⁹ · 3,75.10⁻²⁸ |
| 23 | `sm13-a` Q, puis rédigé | SM 2013 R, question 1 : le premier geste | ✓ l'énergie qu'aurait l'atome après · la longueur d'onde du photon · la fréquence du photon |
| 24 | `sm13-d` Q | Le photon de 1,51 eV | ✓ non absorbé, l'atome reste à n = 1 · absorbé, l'atome passe à n = 3 · absorbé, l'atome reste à n = 1 |
| 25 | `sm13-b` N | Question 2, λ de 2 → 1 | 122 nm ; 91 (13,6 seul) ; 73 (somme) ; 366 (3,39 seul) ; mètres |
| 26 | `sm13-c` N | Question 3 : ΔE pour 489 nm | 2,54 eV ; joules |
| 27 | `sm13-e` Q | m et n | ✓ 4 et 2 · 3 et 2 · 4 et 1 · 2 et 4 |
| 28 | `bac-redige` | SM 2017 N, 2-1 et 2-2, sur 1 point | 4 lignes de 0,25 |
| | **5. Retour et bilan** | | |
| 29 | `retour` Q | L'hydrogène n'émet que certaines couleurs parce que… | ✓ ses écarts d'énergie sont fixés · le prisme arrête les autres couleurs · son électron n'a qu'une vitesse |
| 30 | `fin` | | phrase forte : « L'énergie de l'atome est un escalier, pas une rampe. » (dite en 29) |

`rappel` : 18/30, 60 %. Bandeaux : « Sujet PC » (22), « Tombé en SM » (23 à 28).

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_atome_mecanique_newton.*` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étapes |
|---|---|---|
| GRAV (`gravitation-consideree-significative`, `rapport-forces-dependrait-de-r`) | la gravitation compte dans l'atome ; le rapport dépend de r | **`rapport-forces`**, **`rapport-r`** |
| ATTR (`coulomb-toujours-attractive-comme-gravitation`) | la force électrostatique attire toujours | **`coulomb`** |
| CONT (`energie-atome-continue-non-quantifiee`) | l'énergie varie sans saut | **`raies-energies`**, **`escalier`**, `montee` |
| FAUX (`calcul-incomplet-confondu-avec-calcul-faux`) | la mécanique de Newton serait fausse partout | **`contradiction`** |
| PLANCK (`relation-planck-mal-manipulee`) | relation inversée ou mal isolée | **`planck`**, `grande-marche`, `rappel` |
| + | 1/r pris pour 1/r² ; masses ajoutées | `sav-gravite`, `coulomb` |
| + | le prisme choisit les couleurs ; un gaz, une couleur | `raies-pari`, `couleur`, `retour` |
| + | Newton prévoit déjà des niveaux | `rampe`, `couleur` |
| + | le niveau fondamental est le plus proche de zéro | `fondamental` |
| + | l'énergie d'un niveau prise pour un écart ; énergies ajoutées | `descente`, `sm13-b` |
| + | la transition jugée à un seul de ses niveaux ; émission qui monte | `sm13-e` |
| + | un photon trop riche absorbé, le reste gardé ; valeur du photon prise pour celle d'un niveau | `montee`, `sm13-d` |
| + | raies sombres et brillantes sans rapport | `absorption` |
| + | électronvolts non convertis | `lambda-calc`, `sm13-b`, `sm13-c` |
| + | la couleur dépend du nombre de photons | `lampadaire`, `grande-marche` |

Laissées de côté : les conceptions sur le calcul de l'orbite, l'accélération circulaire et la chute de l'électron, hors cadre ici.

## 6. Les sujets, mot pour mot (B6)

**[SM 2013 R](https://www.alloschool.com/element/57639)** (p. 8). « On expose les atomes d'hydrogène dans leurs états fondamentales à des photons d'énergie successives
1,51 eV et 12,09 eV . » « 1- Décrire à partir de ce diagramme ce qui se produit ? » (1) « 2- Calculer la longueur d'onde λ du rayonnement émis lors de la transition de l'électron du niveau d'énergie n = 2 au
niveau d'énergie n = 1 » (0,5) « 3- La longueur d'onde λ du rayonnement émis lors de la transition du niveau énergétique m au niveau énergétique n est λ = 489 nm . Déterminer m et n » (0,75) (Fautes, « Série
Palmer » et « Série Pachen » : dans l'original.) Données : h = 6,63.10⁻³⁴ J.s ; c = 3,00.10⁸ m.s⁻¹ ; 1 eV = 1,602.10⁻¹⁹ J. Le diagramme porte −3,39 eV ; −13,6/4 donne −3,40 : la leçon garde −3,40, le sujet garde sa valeur.

**[SM 2017 N](https://www.alloschool.com/element/57672)** (p. 4). « 2-1- Calculer, en électron-volt ( eV), l'énergie du photon associée à la lumière rouge émise. » (0,5) « 2-2- La figure 2 représente un diagramme simplifié des niveaux d'énergie de
l'atome de néon. La radiation de longueur d'onde λ = 633nm émise par le laser He-Ne est due au passage de l'atome du néon Ne du niveau d'énergie E_n au niveau d'énergie E_p . Déterminer E_n et E_p . » (0,5) Données : h = 6,63.10⁻³⁴ ; c = 3.10⁸ ; 1 eV = 1,6022.10⁻¹⁹ J.

**PC 2015 N** (element/94472, p. 4). « 3- Sachant que la longueur d'onde de l'onde lumineuse issue du laser est λ = 530 nm, l'énergie d'un photon dans cette radiation (en J) est : » (0,5) E ≈ 1,17.10⁻⁴⁸ ; 3,75.10⁻¹⁹ ; 35,7.10⁻¹⁹ ; 3,75.10⁻²⁸.

**PC 2013 N** (element/94458, p. 4). « b- Calculer, en eV, l'énergie E du photon correspondant à cette onde lumineuse. » (0,5) **SM 2015 R** (element/57657, p. 4). « Calculer en MeV la variation d'énergie ΔE = E₂ − E₁. » (0,5) Cités ici, formes des gabarits 2 et 5.

## 7. Exercices générés

Tolérance 2 % pour un calcul, 5 nm pour une lecture sur le spectre. Un piège trop proche de la réponse est retiré. Données toujours fournies.

| # | id | Niveau | Tirage et réponse | Capacités |
|---|---|---|---|---|
| 1 | `at-cours` | R, 1 | forces : expression, sens, effet d'une distance multipliée ; ce que Newton prévoit et ce qu'on observe | 1.4.6.1, 3 |
| 2 | `at-planck` | R, 1 | λ donnée : ν, E en joules, E en électronvolts | 1.4.6.4 |
| 3 | `at-transition` | R, 2 | diagramme de l'hydrogène, montée ou descente : émission ou absorption, ΔE, λ, domaine | 1.4.6.4, 5 |
| 4 | `at-photon` | P, 2 | un photon, un atome dans l'état fondamental : énergie atteinte, absorbé ou non, vers quel niveau | 1.4.6.2 |
| 5 | `at-identifier` | P, 3 | λ mesurée, hydrogène ou néon : ΔE en eV, puis les deux niveaux | 1.4.6.4, 5 |
| 6 | `at-spectre` | E, 2 | un spectre gradué, brillant ou sombre : lire λ, calculer ΔE, dire si le gaz peut être de l'hydrogène | 1.4.6.4, 5 |

## 8. Contrôles, histoire, incertitudes

- **Forces** : k·e²/(G·m_e·m_p) = 2,3·10³⁹ ; à 5,3·10⁻¹¹ m, 8,2·10⁻⁸ N et 3,6·10⁻⁴⁷ N.
- **Transitions** : 3 → 2, 1,89 eV, 657 nm ; 4 → 2, 2,55 eV, 487 nm ; 2 → 1 (sujet), 10,21 eV, 122 nm ; 489 nm, 2,54 eV = 3,39 − 0,85 ; 633 nm, 1,96 eV = 20,66 − 18,70 (voisin : 20,29 − 18,37 = 1,92).
- **`montee`** : −13,6 + 5,0 = −8,6 ; + 10,2 = −3,4 (n = 2) ; + 11,0 = −2,6. **`sm13-d`** : −13,6 + 1,51 = −12,09 eV : aucun niveau. 1,51 est aussi, en valeur absolue, l'énergie du niveau 3 : le piège du sujet.
- **`absorption`** : les raies sombres visibles demandent des atomes déjà en n = 2 : l'étape le dit.
- **Histoire** (bible M9, [V]) : Balmer, 1885 ; Bohr, 1913. Fiche de mot.
- **Points ouverts** : conceptions « + » ; treize scans sans couche de texte.

## 9. Changements avant l'écriture (décembre 2026)

- **Ordre (B11)** : l'énigme ouvre, « Ce qu'il faut savoir » suit et se passe.
- **Faits corrigés** : la capacité est tombée en PC (2013 N, 2015 N) et une troisième fois en SM (2015 R) ; un sujet PC entre dans la leçon (`pc15`).
- **Fuites ôtées** : l'énigme disait qu'un satellite tourne « à n'importe quelle altitude » (réponse de `rampe`) ; les raies étaient dites « séparées » avant `raies-energies` ; oui/non de `escalier` remplacé.
- **Ajouté** : `satellite` (rappel propre), `sav-lumiere`, `lambda-calc`, `bac-redige`.
- **« Calculer » se tape** : `descente`, `lambda-calc`, `sm13-b`, `sm13-c`.
- **Ôté** : h·c = 1240 eV·nm (ni programme, ni sujets) ; « ce qui se passe en PC » (la capacité est la même) ; niveaux du sodium et du mercure.

## 10. Changements après les relectures

- **Science** : « l'énergie exacte » vaut pour passer d'un niveau à un autre (au-dessus de 0 eV, l'électron est arraché) ; le prisme dévie vers sa base ; « une partie des atomes »
  est au niveau 2, pas « beaucoup » ; la distance de 5,3·10⁻¹¹ m est écrite ; *r* et *v* du satellite sont définis ; la bande va de 400 à 800 nm, comme dans `lumiere`.
- **Nombres tapés** : une unité fausse n'est plus acceptée ; une bonne valeur en joules et un arrondi trop court sont reconnus.
- **Exercices** : la question de sens ne se devine plus (deux paires d'options opposées) ; montées et descentes ; « aucune des deux raies » peut être juste ; les raies d'un autre gaz ne tombent plus sur les graduations.
- **Écran** : « Rejouer l'étape » ne recouvre plus la bande ni le bilan à l'ordinateur.
- **Navigateur** : une réponse juste en mètres est acceptée ; une bonne valeur dans une autre unité n'est plus comptée comme une erreur ; le bilan compte aussi les quatre calculs ; « 2r » ne s'écrit qu'à l'arrivée de l'électron.
- **`fondamental`** : ses options étaient des nombres écrits sur la figure ; elles disent maintenant où se trouve le niveau par rapport à 0 eV.
