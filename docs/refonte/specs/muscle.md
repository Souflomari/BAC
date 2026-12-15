# Spec v3 : le muscle strié squelettique, contraction et régénération de l'ATP (`svt/muscle`)

> **Plan d'auteur, format allégé** (45 étapes, 7 gabarits) pour la leçon pilote `/pilote/muscle`, filières
> **SVT et PC**. Suite de `/pilote/respiration-fermentation` (écrite en même temps par une autre séance) : cette
> leçon commence où l'autre s'arrête. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md` §2. Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md).
> Fiche : bible E2 (`docs/bible/04-svt.md` l. 283-373), prérequis E1. Sujets : **aucun transcrit** dans
> `docs/sujets/svt/` ; ceux qu'utilise ce plan ont été lus sur des copies relayées (§9.3).
> **Verrou des sujets (§10 q. 1).** Toute citation d'un sujet ou d'un corrigé, **où qu'elle soit** dans ce plan
> (notation du §3.3, `MILIEUX`, `DOC26`, `TAB24R`, détail `2 + 2 + 34`, `apres` des parties 5 à 9, §6, barèmes
> des gabarits 3 et 7), est **[À VÉRIFIER]** tant que le fichier `energie-muscle.md` (à créer sous `docs/sujets/svt/`) n'est pas transcrit et
> relu par un second lecteur. D'ici là, l'auteur n'écrit à l'écran aucune de ces formulations ni aucun de ces
> nombres ; il écrit la forme neutre donnée à côté, ou rien.
> L'auteur suit ce plan ; il rédige les textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Toute
> longueur de bande, toute échelle, tout pourcentage, toute courbe est **calculé** par `muscle-outils.js` (§3.4).
> Écrit le 2026-12-12 ; révisé le même jour d'après deux critiques (pédagogie, fidélité), voir §11.

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

| Filière | Id | Page | Libellé | Où |
|---|---|---|---|---|
| SVT | `svt-svt 1.2.1` | 9 | Analyser et interpréter les myogrammes ; | partie 2 ; gabarit 1 |
| PC | `svt-pc 1.2.1` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.2` | 9 | Comparer l'état d'une fibre musculaire au repos et au cours d'une contraction ; | partie 4, `rappel` ; `bac-q1` ; gabarit 2 |
| PC | `svt-pc 1.2.2` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.3` | 9 | Appliquer le raisonnement scientifique (formuler un problème, proposer et éprouver / vérifier une hypothèse, proposer un protocole expérimental…) sur des données liées à la contraction musculaire ; | `protocole` (choisir l'expérience qui éprouve une hypothèse, puis le témoin dans l'`apres`), `sans-hydrolyse`, `lundsgaard`, partie 10 ; gabarits 3 et 5 (hypothèse, témoin) |
| PC | `svt-pc 1.2.3` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.4` | 9 | Expliquer les mécanismes de la contraction musculaire en exploitant la structure et l'ultrastructure de la cellule musculaire striée squelettique ; | parties 3 à 6 ; gabarits 3, 4 |
| PC | `svt-pc 1.2.4` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.5` | 9 | Déterminer les phénomènes thermiques et chimiques accompagnant la contraction musculaire ; | partie 7 ; gabarit 6 |
| PC | `svt-pc 1.2.5` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.6` | 9 | Montrer / mettre en évidence la relation entre les phénomènes thermiques et chimiques et la contraction musculaire ; | partie 7, `recuperation` ; gabarit 6 |
| PC | `svt-pc 1.2.6` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.7` | 9 | Déduire les voies métaboliques de régénération d'ATP nécessaire à la contraction musculaire ; | partie 8 ; gabarit 5 |
| PC | `svt-pc 1.2.7` | 9 | Déduire les voies métaboliques de régénération de l'ATP nécessaire à la contraction musculaire ; | idem |
| SVT | `svt-svt 1.2.8` | 9 | Montrer / mettre en évidence la relation entre les voies de régénération d'ATP et le type d'effort physique ; | `trente-secondes`, `type-effort`, partie 9, `bac2-*` ; gabarits 5, 7 |
| PC | `svt-pc 1.2.8` | 9 | Montrer / mettre en évidence la relation entre les voies de régénération de l'ATP et le type d'effort physique ; | idem |
| SVT | `svt-svt 1.2.9` | 9 | Réaliser des schémas du mécanisme de la contraction musculaire. | `legendes`, `myofilaments`, `cycle-ordre` (M : l'élève complète) ; gabarit 4 |
| PC | `svt-pc 1.2.9` | 9 | Réaliser des schémas du mécanisme de la contraction musculaire. (corriger dans les autres options) | idem (la parenthèse est une note de rédaction restée dans le document, `svt-pc.yaml` l. 141) |
| SVT | `svt-svt 1.3.1` | 9 | Réaliser un schéma de synthèse de la consommation de la matière organique et du flux d'énergie dans la cellule. | **la partie muscle seulement** (`schema-bilan`) ; le reste est à `respiration-fermentation` |
| PC | `svt-pc 1.3.1` | 9 | (même libellé) | idem |

Connaissances du cadre (`svt-svt 1.2` p. 9) : « Le myogramme : la secousse musculaire, le tétanos parfait et le
tétanos imparfait ; », « Les phénomènes thermiques et chimiques (consommation de O2 et du glucose…) accompagnant
la contraction musculaire ; », « Structure et ultrastructure du muscle squelettique ; », « La structure moléculaire
des myofilaments ; », « L'origine de l'énergie nécessaire à la contraction musculaire ; », « Le mécanisme de la
contraction musculaire ; », « les voies métaboliques de la régénération de l'ATP. ». `svt-pc 1.2` (p. 9) : les
mêmes, sauf « (consommation du O2 et du glucose…) » et « Structure et ultra-structure du muscle ; ». Intitulés :
« Rôle du muscle strié squelettique dans la conversion de l'énergie. » (SVT) ; « … dans le transfert d'énergie. »
(PC). SM-A : **absent** : le cadre SM-A n'a que deux domaines, la génétique et la génétique des populations
(`svt-sma.yaml` l. 88-157) ; son `1.2` y est « Lois statistiques de transmission », d'où, **partout dans ce
plan**, des ids préfixés (`svt-svt 1.2.x`, `svt-pc 1.2.x`), jamais nus. (La l. 4 de `svt-sma.yaml`, « ni
énergie », est un commentaire du transcripteur, pas le texte du cadre.)

**Connaissance qui demande une étape à elle** : « La structure moléculaire des myofilaments » (`svt-svt.yaml`
l. 140, `svt-pc.yaml` l. 128) : filament fin (actine, tropomyosine, troponine), filament épais (molécules de
myosine, leurs têtes). Elle est enseignée dans `calcium` et `rearmer`, et **vérifiée** par la manipulation
`myofilaments` et le gabarit 4 (c).

### 1.2 La frontière avec `respiration-fermentation`

Ce qui est **là-bas** et n'est pas refait ici : glycolyse, cycle de Krebs, chaîne respiratoire, fermentations,
bilans d'ATP, rendement (`svt-svt 1.1.1` à `1.1.10`, `svt-pc 1.1.x`). Ce que cette leçon en reprend : **une
étape de rappel** (`rappel-e1`, 2 ATP par glucose en fermentation lactique, 38 en respiration) et les mots « voie
aérobie / anaérobie ». Le détail « 2 + 2 + 34 » vient de PC 2024 R Doc. 5, non transcrit : **sous verrou**, non
affiché. Les nombres de ce rappel sont recopiés dans `muscle-outils.js` avec un commentaire « aligné sur
respiration-fermentation » (les leçons ne partagent pas de fichier) et un **test qui compare les deux fichiers
d'outils** (§10 q. 10) ; **si l'autre leçon tranche autrement** (bible E1 « À trancher : 38 ou 36 à 38 »), on
aligne ici.

### 1.3 Hors périmètre

Le message nerveux et la plaque motrice (1ère Bac ; une phrase « l'excitation libère le Ca²⁺ » suffit, forme du
NB de 2025 R) ; le recrutement des unités motrices (conforme au cadre, qui ne nomme que « la secousse musculaire,
le tétanos parfait et le tétanos imparfait », p. 9 ; frontière **provisoire** : §10 q. 8) ; le rendement mécanique
du muscle (prérequis PC de la bible, **aucune** capacité du cadre ne le demande : enrichissement, non fait) ; les
myopathies (dystrophine, dysferline : leçons de génétique) ; les sous-types IIa / IIx ; toute valeur physiologique
absolue (longueur de bande en µm, fréquence de fusion en Hz) qui n'est pas sourcée (§9.3). **Les durées en
secondes des voies** (15 s, 75 s) sont sourcées mais **absentes du cadre** (`svt-svt 1.2.7`, `svt-svt 1.2.8`, `svt-pc 1.2.7`, `svt-pc 1.2.8`, p. 9) :
repères « pour aller plus loin », jamais évalués. Rigidité cadavérique, Lundsgaard, myoglobine, muscles rouges et
pâles : accroches et histoire, jamais un item évalué.

### 1.4 Filières

| | SVT | PC |
|---|---|---|
| Capacités | `svt-svt 1.2.1` à `svt-svt 1.2.9`, `svt-svt 1.3.1` (partie muscle) | `svt-pc 1.2.1` à `svt-pc 1.2.9`, `svt-pc 1.3.1` ; libellés au §1.1 |
| Poids | domaine 1 : 17 % de recouvrement (p. 8) ; examen : 15 % ou 25 %, 3 ou 5 pts (p. 22) ; **domaine 1** dans 9 sujets sur 10 (`01-programme` l. 462-463, qui compte le domaine entier) ; **muscle (1.2)** dans 2019 N, 2025 N (en partie), 2025 R, 2026 N (lus, §9.3) | domaine 1 : 25 % (p. 8) ; examen : un exercice de 5 pts ou la Partie I (p. 19-20) ; muscle dans PC 2024 R |
| Partie I (restitution) | QCM, vrai ou faux, appariement, sériation, réponses courtes « définir ; légender » (`svt-svt.yaml` l. 60) ; le domaine 1 peut y tomber (2022 N) | mêmes formes (`svt-pc.yaml` l. 53) ; 2024 R : appariement |
| Forme vue | Partie II, exercice de 3 pts : 2019 N (phosphocréatine, sprint), 2025 R (sarcomère, Ca²⁺, ATP), 2026 N (fibres I / II, AICAR) | 2024 R : Partie I, appariement (troponine, ATP, phosphocréatine) ; Exercice 1, 5 pts (endurance, fibres I / II, enzymes) |

Une seule leçon, déclarée pour **SVT et PC**, sans parcours par filière : le contenu est le même.

### 1.5 Avant / après

| L'élève, avant | L'élève, après |
|---|---|
| croit qu'un muscle qui raccourcit a des filaments qui raccourcissent, comme des ressorts | mesure sur deux électronographies que la bande A garde sa longueur, que I et H raccourcissent d'autant que le sarcomère, et l'écrit « glissement des filaments d'actine par rapport aux filaments de myosine » |
| croit que l'ATP sert à se contracter, et qu'un muscle sans énergie devient mou | explique la rigidité cadavérique : la fixation d'un ATP décroche la tête, son hydrolyse la réarme |
| croit que le Ca²⁺ apporte l'énergie | dit que le Ca²⁺, fixé sur la troponine, découvre les sites de l'actine |
| sait (E1) que la respiration rapporte plus que la fermentation | relie trois voies (phosphocréatine, fermentation lactique, respiration), qui travaillent ensemble, au type d'effort (bref et intense, ou modéré et prolongé), et sait que la réserve d'ATP ne suffit qu'à quelques secondes |
| lit une courbe | nomme secousse, tétanos imparfait, tétanos parfait sur un myogramme et explique la fusion |
| croit que le muscle est fait de « fils » | légende un filament fin (actine, tropomyosine, troponine) et un filament épais (myosine, têtes) |
| lit un résultat d'expérience | choisit l'expérience qui éprouve une hypothèse, et son témoin |
| voit des « + » et des « +++ » dans un tableau | compare fibres I et II, en déduit la voie dominante de chacune, puis l'adaptation d'un muscle à un effort, dans la forme des corrigés d'examen (sous verrou) |

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `rigidite`, pari).** « Après la mort, les cellules ne régénèrent plus leur ATP. Les muscles
deviennent-ils mous, raides, ou restent-ils comme avant ? » La révélation : ils deviennent raides [V] (rigidité
cadavérique, §9.1). Rien n'y dit « plus tard » : le relâchement tardif (les têtes se dégradent, l'ATP ne revient
pas) est dit dans l'`apres` de `retour-rigidite`. Trois questions restent ouvertes, en `fort` dans l'`apres` :
**qu'est-ce qui raccourcit dans un muscle ? pourquoi un muscle sans ATP se bloque-t-il au lieu de se relâcher ?
comment un muscle vivant ne manque-t-il jamais d'ATP ?**

**Le retour.** Les questions 1 et 2 à la partie 6 (`retour-rigidite`, après le cycle de la tête de myosine) ; la
question 3 à la partie 8 (`stock-atp`, `lundsgaard`, `phosphocreatine`), rappelée dans `fin`. Aucune étape
avant `retour-rigidite` n'écrit ce qui arrive à une tête « sans ATP » : l'élève le **déduit** de `atp-decroche`.

Fil rouge : « **les filaments glissent, ils ne raccourcissent pas** », puis « **l'ATP décroche, son hydrolyse
réarme** », puis « **trois robinets d'ATP, ouverts ensemble ; le type d'effort choisit celui qui domine** ».

---

## 3. La chaîne des idées

1. Ce qu'on sait (E1) : l'hydrolyse de l'ATP en ADP + Pi libère l'énergie que la cellule utilise → 2. un muscle
sans ATP se raidit (énigme) → 3. le myogramme : une stimulation, une secousse (latence, contraction,
relâchement) → 4. deux stimulations rapprochées : les secousses s'additionnent ; plus la fréquence monte, plus
elles fusionnent : tétanos imparfait, puis parfait → 5. le muscle est fait de fibres, chacune une cellule à
plusieurs noyaux, pleine de myofibrilles striées → 6. la myofibrille est une suite de sarcomères : strie Z, bande
claire I (actine seule), bande sombre A (myosine, et actine là où elle chevauche), zone H (myosine seule) → 7. au
cours de la contraction, A garde sa longueur, I et H raccourcissent d'autant que le sarcomère : les filaments
glissent → 8. les myofilaments de près : filament fin (actine, tropomyosine, troponine), filament épais (molécules
de myosine, leurs têtes) ; le Ca²⁺ se fixe sur la troponine, les sites de l'actine se découvrent ; la tête de
myosine s'accroche, pivote, tire l'actine vers le centre → 9. la fixation d'un ATP décroche la tête ; son
hydrolyse la réarme et charge l'énergie du pivot suivant ; sans hydrolyse, les têtes décrochées ne tirent plus
→ 10. retour à l'énigme : sans ATP, les têtes restent accrochées ; le relâchement vient du retour du Ca²⁺ dans le
réticulum → 11. un muscle au travail dégage de la chaleur et consomme plus de O₂ et de glucose → 12. la réserve
d'ATP ne suffit qu'à quelques secondes, et pourtant l'ATP reste presque constant : il est refait ; une hypothèse
s'éprouve par une expérience et son témoin (Lundsgaard) ; la phosphocréatine le refait la première ; la
fermentation lactique et la respiration travaillent avec elle dès le début, leurs parts changent → 13. le type
d'effort (bref et intense, ou modéré et prolongé) décide de la voie qui domine ; après l'effort, la respiration
reconstitue les réserves ; le schéma bilan, partie muscle → 14. deux types de fibres, I (lentes, rouges,
aérobies, endurantes) et II (rapides, pâles, anaérobies, vite fatiguées) ; la proportion des deux dit à quel
effort un muscle est adapté → 15. le bac.

**Figure-clé : « le sarcomère qui glisse »** (étapes 8 à 20, 13 étapes, scènes `sarcomere` puis `cycle` ; un
changement par étape) : `bande-sombre` (le sarcomère dessiné, ses deux filaments nommés ; l'élève lit pourquoi
la bande sombre est sombre) ·
`legendes` (l'élève pose six légendes) · `bande-constante` (le sarcomère contracté apparaît sous le relâché ;
**pari 1**) · `glisser` (même figure, les filaments surlignés un par un) · `mesure-h` (la règle et une seule
mesure, ΔL) · `degre` (le curseur : l'élève contracte lui-même) · `calcium` (loupe sur un filament d'actine et
une tête ; troponine, tropomyosine) · `myofilaments` (l'élève légende le filament fin et le filament épais) ·
`pivot` (la tête accrochée pivote) · `atp-decroche` (un ATP arrive ; **pari 2**) · `rearmer` (l'hydrolyse) ·
`cycle-ordre` (l'élève ordonne quatre temps) · `sans-hydrolyse` (un poison, la tension tombe).
Le pari de l'énigme revient à `retour-rigidite`, celui de `bande-constante` au `rappel` (07 §4.4).

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Le myogramme | Myogramme | 4 |
| 3 | Dans la fibre | Fibre | 3 |
| 4 | Le sarcomère se raccourcit | Sarcomère | 4 |
| 5 | Le moteur moléculaire | Moteur | 7 |
| 6 | Retour à l'énigme | Retour | 3 (dont `rappel`) |
| 7 | Chaleur et consommation | Chaleur | 2 |
| 8 | Régénérer l'ATP | ATP | 9 (dont `schema-bilan`) |
| 9 | Deux types de fibres | Fibres | 3 |
| 10 | Au bac | Bac | 7 |
| 11 | Bilan | Bilan | 1 |

Les titres ne donnent aucune réponse : « Le sarcomère se raccourcit » (constat de l'énoncé de tous les sujets),
pas « Les filaments glissent » ; « Régénérer l'ATP », pas « La phosphocréatine d'abord ».

**45 étapes**, dans cet ordre : 1 `v-savoir` · 2 `rigidite` · 3 `secousse` · 4 `deux-chocs` · 5 `frequence` ·
6 `tetanos` · 7 `fibre` · 8 `bande-sombre` · 9 `legendes` · 10 `bande-constante` · 11 `glisser` · 12 `mesure-h` ·
13 `degre` · 14 `calcium` · 15 `myofilaments` · 16 `pivot` · 17 `atp-decroche` · 18 `rearmer` · 19 `cycle-ordre` ·
20 `sans-hydrolyse` · 21 `retour-rigidite` · 22 `relachement` · 23 `rappel` · 24 `chaleur` · 25 `consommation` ·
26 `stock-atp` · 27 `protocole` · 28 `lundsgaard` · 29 `phosphocreatine` · 30 `rappel-e1` · 31 `trente-secondes` ·
32 `type-effort` · 33 `recuperation` · 34 `schema-bilan` · 35 `rouge-pale` · 36 `fibres-tableau` · 37 `type-ii` ·
38 `bac-doc` · 39 `bac-q1` · 40 `bac-q2` · 41 `bac-q4` · 42 `bac2-q1` · 43 `bac2-q2` · 44 `bac-p1` · 45 `fin`.

Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ; M manipulation ;
– rien. Suite des actions : 1 V · 2 P · 3 Q · 4 P · 5 M · 6 Q · 7 Q · 8 Q · 9 M · 10 P · 11 Q · 12 Q · 13 M ·
14 Q · 15 M · 16 Q · 17 P · 18 Q · 19 M · 20 Q · 21 Q · 22 Q · 23 V · 24 Q · 25 Q · 26 P · 27 Q · 28 P · 29 Q ·
30 Q · 31 P · 32 Q · 33 Q · 34 M · 35 P · 36 Q · 37 Q · 38 Q · 39 D+Q · 40 Q · 41 Q · 42 Q · 43 Q · 44 Q · 45 –.
A7 : la plus longue suite sans question, pari ni « Vérifie » est de 1. A6 : aucune option « je ne sais pas ».
**A8 : `rappel` est l'étape 23 sur 45 (51 %)**, fin de la partie 6, entre les deux moitiés (mécanisme, énergie) ;
texte de pause, puis le pari de `bande-constante` reposé (rappel espacé de 13 étapes).
**38 étapes à question** : 8 paris de prédiction (`rigidite`, `deux-chocs`, `bande-constante`, `atp-decroche`,
`stock-atp`, `lundsgaard`, `trente-secondes`, `rouge-pale`), 2 « Vérifie » (`v-savoir`, `rappel`), 28 questions
à bonne réponse (dont `bac-q1`, D+Q) ; 6 manipulations (`frequence`, `legendes`, `degre`, `myofilaments`,
`cycle-ordre`, `schema-bilan`) ; 1 étape sans action (`fin`).

### 3.2 Les scènes : aucune d'un type nouveau

Chaque scène est une **copie adaptée** d'une scène existante (précédent : `transmission-scenes-e.js`,
`genetique-humaine-scenes-b.js`) ; les leçons ne partagent pas de fichier de scène.

| Scène | Copie adaptée de | Ce qui change | Étapes |
|---|---|---|---|
| `myo` (myogramme) | `courbe` de `ondes-periodiques-scenes-c.js` (jeu `bac22r` : cadre d'oscillogramme quadrillé, double flèche de mesure), avec le curseur `live` de `courbe` de `dipole-rc-scenes-b.js` | la trace y(t) devient la tension (ou le raccourcissement) du muscle, calculée par `trace()` (§3.4) ; une seconde ligne, sous le cadre, porte les traits de stimulation ; jeux `secousse`, `deux`, `freq`, `fatigue`, `tension25r` (les deux panneaux de 2025 R Doc. 2, sous verrou) | 3, 4, 5, 6, 35, 40 |
| `fibre` (du muscle au sarcomère) | `zoom` de `meiose-scenes-b.js` (trois cadres, chacun une échelle) | cinq cadres : muscle, faisceau, fibre (noyaux nombreux, en périphérie), myofibrille, sarcomère ; mode `coupes` : deux coupes transversales (fibres I sombres, II claires), positions d'une graine fixe, comptes calculés | 7, 43 |
| `sarcomere` (**figure-clé**) | `carte` de `transmission-scenes-c.js` (chromosome gradué, curseur, valeurs calculées ; elle-même copie de la règle graduée `rule`) avec le glisser de `rule` (`logarithme-moteur.js`, `drag`) | le chromosome devient un sarcomère : deux stries Z, filaments d'actine ancrés aux Z, filaments de myosine centrés, tous **de longueur fixe** ; un seul paramètre continu `c` (0 relâché → 1 contraction maximale) déplace les Z et l'actine ; la règle mesure A, I, H, L ; mode `cmp` (relâché en haut, contracté en bas, forme de 2025 R Doc. 1 fig. b) ; repères à légender copiés de `schema` (`expression-genetique-scenes-c.js`) | 8 à 13, 23, 38, 39 |
| `cycle` (la tête de myosine) | `transl` de `expression-genetique-scenes-b.js` (le ribosome avance d'un cran le long de l'ARNm, les ARNt arrivent et partent ; paramètre de pas `k`) | l'ARNm devient un filament d'actine (molécules d'actine, sites de fixation, tropomyosine, troponine) ; le ribosome devient une tête de myosine sur son filament ; l'ARNt qui arrive devient l'ATP, celui qui part devient ADP + Pi ; `k` : 0 armée et détachée, 1 accrochée, 2 pivot (ADP + Pi partent, l'actine avance d'un cran), 3 ATP fixé, tête décrochée, 4 hydrolyse, tête réarmée ; `ca` (sites couverts / découverts), `atp` (ATP disponible : état du moteur, **rien n'est dessiné**), `arr` (l'ATP dessiné qui arrive vers la tête), `hyd` (hydrolyse possible), `run` (le cycle tourne seul jusqu'à son arrêt), `rep` (repères numérotés du filament fin et du filament épais, pour `myofilaments`), `ord` (repères 1-4 pour la manipulation) | 1, 2, 14 à 22, 41 |
| `reserves` (ATP, phosphocréatine) | `courbe` de `dipole-rc-scenes-b.js` (courbes calculées qui se tracent, lecture graphique) | courbes en « % de la valeur de repos », temps en secondes ; jeux `sprint` (ATP, puis PCr), `iodo` (fermentation bloquée : une ligne de traits de contraction sous l'axe, qui s'arrête ; **aucune courbe de lactate**, §9.1), `recup` (axes seuls, puis PCr après l'effort, avec et sans O₂) ; aucune unité absolue | 26 à 29, 33 |
| `voies` (durée de l'effort) | `echelle` de `evolution-spontanee-scenes-a.js` (axe en puissances de 10, marque, curseur) | l'axe des quotients devient l'axe des durées d'effort (1 s à 3 h, logarithmique) ; trois zones qualitatives nommées (le « type d'effort physique » de `svt-svt 1.2.8`, sans seuil chiffré) : « effort bref et intense », « effort intense de durée moyenne », « effort modéré et prolongé » ; deux marques sourcées, **étiquetées « pour aller plus loin »** et jamais évaluées : « réserve de phosphocréatine : environ 15 s » et « effort maximal où aérobie et anaérobie fournissent autant au total : environ 75 s » ; **pas** de barres de parts (non sourcées, §9.3) ; icônes d'efforts posées par `type-effort` | 31, 32 |
| `table` (tableaux qualitatifs) | `table` de `dosage-scenes-c.js` (cases qui apparaissent dans l'ordre de lecture) | cases à « + / +++ » ; modes `chaleur`, `consommation`, `fibres` (lignes « vitesse » et « fatigue » **masquables**, `vf`), `bac26` (Doc. 1 de 2026 N, sous verrou), `app` (les deux ensembles de 2024 R PC IV, sous verrou) | 24, 25, 36, 37, 42, 44 |
| `bilan` (schéma de synthèse) | `schema` de `expression-genetique-scenes-c.js` (repères numérotés à légender, `ctl:'schema'`) | glucose → fermentation / respiration → ATP ; PCr ↔ ATP ; ATP → contraction (tête de myosine) ; O₂ ; chaleur ; six repères | 30, 34 |
| `end` | `end` de `genetique-humaine-scenes-c.js` | le contenu seulement | 45 |

**`sarcomere`, en détail (la figure-clé).** **Ce qu'elle montre** : un sarcomère horizontal, centré ; stries Z en
traits épais ; actine en traits fins ancrés aux Z ; myosine en traits épais, avec ses têtes ; sous lui, une règle
graduée (copiée de `carte`). **Paramètres** : `c` (0 → 1) ; `lab` (noms A, I, H, Z, au-dessus) ; `labf` (noms
« filament d'actine », « filament de myosine », au bout de chaque filament) ; `rep` (repères
numérotés pour `legendes`, `pl` le nombre placé) ; `cmp` (le second sarcomère, contracté, en dessous, sa propre
règle) ; `mes` (les longueurs lues sur la règle, en graduations, écrites au bout de chaque accolade) ; `hl` (une
bande ou un filament en `k-a`) ; `dl` (l'accolade ΔL, raccourcissement du sarcomère) ; `drag` (le curseur `c`,
manipulation) ; `src` (légende de sujet : « Strie Z », « Bande claire », « Bande sombre », « Zone H »,
« Sarcomère relâché / contracté », d'après 2025 R Doc. 1, **sous verrou** : d'ici la transcription, les seuls
noms « strie Z », « bande claire », « bande sombre », « zone H » de la bible) ; `tit`, `sub`. **Ce qu'elle cache
jusqu'à la réponse** : `cmp`, `mes`, `hl`, `dl`. **Exactitude** : aucun filament ne change de longueur à aucune
image (`outils` l'affirme par un test) ; quand `c` augmente, H atteint 0 avant que l'actine ne touche la myosine
du côté opposé ; `c` s'arrête là (**limite du modèle**, jamais présentée comme un fait physiologique). **Retiré de la copie** : le pourcentage de recombinés et les noms de gènes de
`carte`. **Unités** : graduations de la règle tant que la question 3 du §10 n'est pas tranchée.

**`cycle`, en détail.** **Exactitude** : la tête ne se décroche qu'à `k:3` (ATP fixé), jamais à l'hydrolyse ;
ADP + Pi partent au pivot (`k:2`) ; sans `ca`, la tête reste en `k:0` (sites couverts) ; sans `atp`, le cycle
s'arrête en `k:2`, tête accrochée (la rigidité) ; sans `hyd`, il s'arrête en `k:3`, tête décrochée. **Ces arrêts
ne se montrent qu'en révélation** (`run:1` dans `reveal`, jamais dans `set`) : la scène, avant une réponse,
montre un état fixe. Un ATP n'est dessiné que si `arr:1`. Une seule
tête dessinée, et la mention « une tête parmi des centaines, qui ne travaillent pas en même temps »
[À VÉRIFIER : la source de l'asynchronie ; d'ici là, la mention est retirée]. Lenteur : 1,5 à 2 s par changement
(02 §3.2).

**`myo`, en détail.** Cadre quadrillé ; axe des temps en graduations (pas de ms affichées, §1.3) ; sous le
cadre, la ligne des stimulations. `ph` colore les trois phases de la secousse (latence, contraction,
relâchement) ; `noms` écrit « secousses isolées », « tétanos imparfait », « tétanos parfait » sous chaque tracé
du jeu `freq`. **Caché jusqu'à la réponse** : `ph`, `noms`, la seconde secousse de `deux`.

### 3.3 La notation

**Toute la colonne « Source » qui cite un sujet ou un corrigé est sous verrou** (en-tête ; §10 q. 1). D'ici la
transcription relue, l'auteur emploie les mots de la bible E2 et du cadre (`svt-svt 1.2`, p. 9 : « myofilaments »,
« régénération de l'ATP », « type d'effort physique ») ; les formes propres aux sujets (« complexe
actomyosine », « +++ élevé, + faible », noms d'enzymes) attendent. « Voie aérobie », « voie anaérobie » sont
déjà les mots de `respiration-fermentation` : la leçon les emploie dès la partie 8.

| Objet | Écriture | Source |
|---|---|---|
| bandes | « bande claire » (I), « bande sombre » (A), « zone H », « strie Z », « sarcomère relâché / contracté » | 2025 R Doc. 1 et corrigé RR 32F ; les lettres A et I : bible E2, **aucun sujet lu ne les écrit** : la leçon dit les deux (« bande sombre, ou bande A ») |
| filaments | « filaments d'actine », « filaments de myosine », « myofilaments », « complexe actomyosine » | 2025 R Doc. 3, Doc. 4, corrigé ; 2024 R PC IV |
| hydrolyse | ATP → ADP + Pi | 2025 R Doc. 3 (« ADP et de Pi ») |
| phosphocréatine | « phosphocréatine (PCr) », Cr | 2019 N Doc. 1 à 4 |
| fibres | « fibres de type I », « fibres de type II » ; « +++ élevé, + faible » | 2026 N Doc. 1 ; 2024 R PC Doc. 3 |
| enzymes | SDH, MDH (« enzymes du cycle de Krebs »), LDH (« transformation du pyruvate en lactate ») | 2026 N Doc. 1 (astérisques) |
| voies | « voie aérobie (respiration cellulaire) », « voie anaérobie (fermentation lactique) » | corrigés 2026 N Q1, 2024 R PC Q2 |
| coenzymes | **non tranché** : RH₂ (2024 R PC Doc. 5) ou NADH,H⁺ (2026 N Doc. 5) ; la leçon n'en écrit aucun | E1 décide |
| ions | Ca²⁺, « réticulum sarcoplasmique », « troponine » | 2025 R NB ; 2024 R PC IV |

### 3.4 `muscle-outils.js` : ce qu'il calcule

Aucun nombre écrit à la main ailleurs. Chaque constante porte sa source ou le mot « modèle ».

- **`MODELE`** (modèle de sarcomère, en graduations de la règle) : longueur d'un filament de myosine `M`, d'un
  filament d'actine `a` (d'un côté), longueur au repos `L0`. Valeurs de modèle, dites telles, choisies pour que
  H > 0 au repos et que les trois bandes soient lisibles à 390 px. **`sarcomere(c)`** rend `L`, `A = M`,
  `I = L − M`, `H = max(0, L − 2a)` ; **`invariants()`** est un test : A constante, ΔI = ΔH = ΔL tant que H > 0,
  aucun filament ne change de longueur. Si la question 3 du §10 donne des µm sourcés, `MODELE` passe en µm.
- **`echelle(mesureCm, barreCm, barreValeur)`** : la conversion de la mesure sur image à la grandeur réelle
  (gabarit 2), avec le leurre calculé « multiplier au lieu de diviser ».
- **`secousse(t)`** : modèle d'une secousse, latence puis montée et descente lisses (forme α), amplitude 1 ;
  **`trace(f, n, duree)`** : la somme des secousses déclenchées à la fréquence `f`, bornée par une saturation
  douce (le plateau du tétanos parfait est plus haut que la secousse, [V] §9.2) ; **`regime(f)`** : « isolées »
  (la trace revient à 0 entre deux stimulations), « imparfait » (elle redescend sans revenir à 0), « parfait »
  (ondulation inférieure à un seuil de lisibilité, 2 % du plateau) ; les fréquences du curseur sont celles du
  **modèle**, affichées sans unité. **`fatigue(type, k)`** : amplitude de la k-ième secousse pour une fibre I et
  une fibre II (décroissance de modèle, II plus rapide : [V] §9.2).
- **`reserves(t, jeu)`** : ATP et PCr en % du repos ; ATP maintenu tant que PCr > 0 ; PCr épuisée vers
  `T_PCR = 15` s ([V] Wikipedia *Skeletal muscle*, « for about 15 seconds » ; repère « pour aller plus loin »,
  non évalué) ; jeu `iodo` : une suite de contractions (modèle, sans nombre) qui s'arrête quand PCr atteint 0,
  **aucune valeur de lactate** (§9.1) ; jeu `recup` : PCr qui remonte seulement avec O₂. Allures, jamais de mmol.
- **`T_EGAL = 75`** s (durée d'un effort maximal dont l'énergie **totale** vient à parts égales des voies aérobie
  et anaérobie : [V] Gastin 2001, §9.2 ; **pour aller plus loin**, hors cadre, jamais évalué ni tiré par un
  gabarit) ; **`axeDurees`** : graduations logarithmiques de 1 s à 3 h ; **`TYPES_EFFORT`** : les trois catégories
  qualitatives de `voies` et du gabarit 5, chacune avec sa voie dominante (bref et intense → phosphocréatine ;
  intense de durée moyenne → fermentation lactique ; modéré et prolongé → respiration).
- **`ATP_GLUCOSE = { fermentation: 2, respiration: 38 }`** : aligné sur `respiration-fermentation` (§1.2) ; un
  test compare ces nombres à ceux de l'outil de l'autre leçon et échoue s'ils divergent. Le `detail: [2, 2, 34]`
  (PC 2024 R Doc. 5) n'entre qu'après le verrou.
- **`coupe(graine, pI)`** : une coupe transversale de fibres (polygones sans chevauchement), le type de chaque
  fibre, les comptes et **`pct()`** (arrondi à l'unité, le même partout).
- **Sous verrou** (écrits dans `outils` avec le commentaire `// À VÉRIFIER : sujet non transcrit`, exportés
  seulement vers la partie 10, jamais vers les parties 0 à 9 ni vers un gabarit avant relecture) : **`DOC26`**
  (55 / 45 et 65 / 35, 2026 N Doc. 4), `PLUS26` (Doc. 1), `TAB24R` (2024 R PC Doc. 1 : 14 / 2,5 / 16 et
  20,5 / 5,5 / 4), **`MILIEUX`** (gabarit 3 : la table des règles de 2025 R, corrigé RR 32F Q2-Q3 : ATP seul ou
  Ca²⁺ seul : tension nulle ; ATP + Ca²⁺ : tension ; hydrolyse bloquée : tension qui tombe ; Ca²⁺ chélaté :
  tension qui tombe ; myosine seule : faible hydrolyse ; actine seule : aucune ; actine + myosine : complexe
  actomyosine, forte hydrolyse). D'ici là, le gabarit 3 tire seulement les règles que les parties 5 et 6 établissent
  par la scène `cycle` (ATP sans Ca²⁺ : rien ; Ca²⁺ sans ATP : têtes accrochées ; hydrolyse bloquée : tension qui
  tombe) ; les lignes « myosine seule / actine seule » attendent.
- **`mesureH(dL)`** : rend `{ juste: dL, leurres: [2 * dL, dL / 2] }` ; un test affirme que les trois valeurs sont
  distinctes (B3) et que les graduations restent entières.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché** = ce que la scène garde ; **Après** = la révélation. Trois
options de même forme ; chaque leurre porte sa conception (nommée au §5). ✓ juste ; ✗ leurre → conception.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ l'hydrolyse de l'ATP en ADP + Pi · ✗ l'oxydation du glucose par la respiration (respiration prise pour la source directe) · ✗ la synthèse de l'ATP à partir d'ADP + Pi (sens inversé) | `cycle`, `k:0`, sans légende ; texte : « Quelle réaction libère l'énergie qu'une cellule utilise directement ? » | légende « ATP → ADP + Pi + énergie » ; réussi du premier coup : bouton « Passer à l'énigme » ; échec : renvoi à `respiration-fermentation` |
| `rigidite` P | « ils deviennent mous » · « ils deviennent raides » · « ils restent comme avant » | partie « L'énigme » ; scène `cycle` vide (`atp:0`, tête non dessinée), aucun mot « rigidité » ; texte : « Après la mort, les cellules ne régénèrent plus leur ATP. » | « Raides » [V] (rien sur le relâchement tardif, dit à `retour-rigidite`) ; fiche [[rigidite|rigidité cadavérique]] ; `apres` : les trois questions du §2 en `fort` |

### Partie 2 : le myogramme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `secousse` Q | ✓ du trait de stimulation au début de la montée · ✗ du trait de stimulation au sommet de la courbe (latence confondue avec contraction) · ✗ du début de la montée au retour à zéro (la secousse entière) | `myo`, jeu `secousse`, une trace, la ligne de stimulation, aucune phase colorée ; texte : [[myogramme]], « Où se lit le temps de latence ? » | `ph:1` : latence, contraction, relâchement colorés et nommés |
| `deux-chocs` P | « la même secousse, une seconde fois » · « une secousse qui part de plus haut, et monte plus haut » · « une secousse plus petite : le muscle est fatigué » | jeu `deux`, la première secousse, un second trait de stimulation pendant le relâchement ; la seconde trace cachée | la seconde trace : elle part du relâchement en cours, le sommet dépasse le premier ; `apres` : « Les secousses s'additionnent. » [V] |
| `frequence` M | curseur de fréquence, `need` : passer par les trois régimes de `regime()` | jeu `freq`, curseur à la plus basse fréquence ; texte : « Augmente la fréquence. Que devient le tracé ? » | les trois régimes défilent ; à l'arrêt sur chacun, rien n'est nommé (les noms sont la réponse de `tetanos`) |
| `tetanos` Q | ✓ le muscle commence à se relâcher entre deux stimulations · ✗ le muscle se fatigue à chaque stimulation (fusion incomplète prise pour de la fatigue) · ✗ les stimulations de (b) sont plus faibles que celles de (c) (fréquence confondue avec intensité) | trois tracés (a), (b), (c), `noms:0`, les traits de stimulation tous de même hauteur ; aucun nom de régime dit avant ; texte : « (a) montre des secousses séparées ; (b) ondule ; (c) est lisse. Pourquoi (b) ondule-t-il ? » | `noms:1` ; `apres` : « (b) est un **tétanos imparfait** : le muscle commence à se relâcher entre deux stimulations. (c) est un **tétanos parfait** : il n'en a plus le temps, le plateau est lisse. (a) : des **secousses isolées**. » [V] |

### Partie 3 : dans la fibre

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `fibre` Q | ✓ une seule cellule, longue, à plusieurs noyaux · ✗ plusieurs cellules collées bout à bout (noyaux multiples crus cellules multiples) · ✗ un long filament de protéine, comme l'actine (fibre et myofilament confondus) | `fibre`, cadres 1 à 3 (muscle, faisceau, une fibre dessinée avec ses nombreux noyaux, **sans** limites de cellules entre eux) ; le cadre 3 sans nom ; cadres 4 et 5 cachés ; texte : « Cette fibre porte de nombreux noyaux. Qu'est-elle ? » | cadres 4 et 5 ; fiches [[myofibrille]], [[sarcomere\|sarcomère]] |
| `bande-sombre` Q | ✓ elle contient les filaments de myosine, chevauchés en partie par l'actine · ✗ elle ne contient que de l'actine (bande claire et bande sombre inversées) · ✗ elle ne contient que de la myosine (zone H prise pour toute la bande sombre) | `sarcomere`, `c:0`, `labf:1` (« filament d'actine », « filament de myosine » écrits sur la figure), bandes **non nommées** sauf la bande sombre, accolade sur elle ; texte : « Pourquoi la bande sombre est-elle sombre ? » | `hl` myosine puis actine ; `lab:1` ; `apres` : « La bande claire, elle, ne contient que de l'actine ; la zone H, que de la myosine. » [V] (*Sarcomere*) |
| `legendes` M | `ctl:'schema'`, `need` : 6 repères (strie Z, bande claire, bande sombre, zone H, filament d'actine, filament de myosine) | `lab:0, labf:0` : aucun nom à l'écran ; repères numérotés, légendes à placer ; un indice par repère qui ne donne pas la légende | chaque légende placée s'écrit ; `apres` : « Tu viens de faire le schéma demandé au bac. » |

### Partie 4 : le sarcomère se raccourcit (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `bande-constante` P | **rédigée au §8.1** | `sarcomere`, `c:0`, `lab:1`, règle visible, aucune mesure | `cmp:1`, `mes:1`, `hl:'A'` |
| `glisser` Q | ✓ les filaments gardent leur longueur et glissent les uns sur les autres · ✗ les filaments raccourcissent, chacun un peu (« ressorts ») · ✗ la myosine raccourcit, l'actine non (une seule sorte de filament crue active) | `cmp:1, mes:1`, les deux sarcomères mesurés ; texte : « A ne change pas, I et H raccourcissent. Qu'en déduis-tu sur les filaments ? » (le mot « glissement » n'a encore été écrit nulle part) | `hl` actine puis myosine, chacun avec sa longueur, identique en haut et en bas ; `apres` : « C'est ce qu'en tirent, en 1954, les deux équipes qui ont fait cette mesure : le [[glissement]] des filaments. » [V] |
| `mesure-h` Q | ✓ de ΔL, comme la bande claire · ✗ de 2 ΔL : l'actine avance de ΔL de chaque côté (le raccourcissement du sarcomère pris pour le déplacement de chaque côté) · ✗ de ΔL / 2 : seul un côté compte (le déplacement d'un seul côté pris pour celui de H) | `cmp:1`, `dl:1` (ΔL mesuré, nombre calculé), H et I sans mesure ; texte : « Le sarcomère a raccourci de ΔL. De combien la zone H a-t-elle raccourci ? » | `mes` sur H et I ; `apres` : « I = L − A et H = L − 2 × (longueur d'actine) : tant que A et l'actine gardent leur longueur, I et H perdent ΔL. » Valeurs par `mesureH()`, distinctes (B3) |
| `degre` M | curseur `c` (`drag:1`), `need` : atteindre H = 0 puis revenir au repos | `cmp:0`, `mes:1` en direct ; texte : « Contracte toi-même. Regarde la règle. » | `apres` : « A ne bouge jamais. Dans ce modèle, on s'arrête quand H vaut 0. » |

### Partie 5 : le moteur moléculaire

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `calcium` Q | ✓ il se fixe sur la troponine, qui déplace la tropomyosine et découvre les sites de l'actine · ✗ il se fixe sur la tête de myosine et lui fournit l'énergie (Ca²⁺ crû source d'énergie) · ✗ il se fixe entre la tête de myosine et l'actine et les relie (Ca²⁺ crû lien mécanique) | `cycle`, `ca:0`, `k:0`, `lab:1` (troponine, tropomyosine, sites de l'actine, tête de myosine **tous nommés**, pour que chaque option emploie des mots de la figure) ; tropomyosine sur les sites ; texte : « L'excitation libère le Ca²⁺ du [[reticulum\|réticulum sarcoplasmique]]. À quoi sert-il ? » | `ca:1` : la tropomyosine glisse, les sites apparaissent [V] |
| `myofilaments` M | `ctl:'schema'`, `need` : 5 repères (molécules d'actine, tropomyosine, troponine ; molécule de myosine, tête de myosine) | `cycle`, `ca:1`, `k:0`, `lab:0`, `rep:1` : le filament fin et le filament épais en loupe, repères numérotés ; texte : « Légende les deux myofilaments. » ; un indice par repère qui ne donne pas la légende | chaque légende placée s'écrit ; `apres` : « Le filament fin : actine, tropomyosine, troponine. Le filament épais : des molécules de myosine, dont les têtes dépassent. » [V] (*Sarcomere*) ; connaissance « structure moléculaire des myofilaments » (p. 9) |
| `pivot` Q | ✓ vers le centre du sarcomère · ✗ vers la strie Z (sens inversé) · ✗ nulle part : c'est la tête qui avance le long de l'actine fixe (la myosine crue mobile, l'actine fixe) | `k:1`, tête accrochée ; la strie Z et le centre nommés de part et d'autre ; texte : « La tête pivote. Où va l'actine ? » | `k:2` : pivot, ADP + Pi partent, l'actine avance d'un cran vers le centre |
| `atp-decroche` P | **rédigée au §8.2** (pari de prédiction) | `k:2`, tête accrochée, pivotée ; `atp:1, arr:0` : **aucun ATP dessiné** | `arr:1` (l'ATP arrive et se fixe), puis `k:3` (la tête lâche) |
| `rearmer` Q | ✓ à redresser la tête et à y charger l'énergie du pivot suivant · ✗ à fournir l'énergie qui fait lâcher l'actine (fixation et hydrolyse confondues) · ✗ à libérer le Ca²⁺ dans la fibre (ATP et Ca²⁺ confondus) | `k:3`, tête décrochée, ATP fixé ; texte : « La tête hydrolyse son ATP. À quoi sert cette hydrolyse ? » | `k:4` : tête réarmée, ADP + Pi encore fixés ; `apres` : « L'énergie de l'hydrolyse, gardée dans la tête redressée, sert au pivot suivant. Un cycle, un cran. » [À VÉRIFIER : la phrase est à relire sur *Sarcomere* ou *Myosin* avant mise en ligne ; c'est elle qui rend juste la chaîne « hydrolyse d'ATP → glissement » de `bac-q4`] |
| `cycle-ordre` M | `ctl:'ordre'` (copie de `schema` : quatre repères à numéroter), `need` : 4 | quatre vignettes du cycle dans le désordre ; texte : « Range les quatre temps du cycle. » | `ord:1` : le cycle rejoué dans l'ordre (`k` 0 → 4) ; `apres` : « Ce cycle est le schéma du mécanisme demandé au bac. » |
| `sans-hydrolyse` Q | ✓ les têtes se décrochent mais ne se réarment plus : la tension tombe · ✗ les têtes restent accrochées : le muscle se raidit (fixation et hydrolyse confondues) · ✗ rien ne change : l'ATP fixé suffit à tirer (hydrolyse crue inutile) | `cycle`, `atp:1, hyd:0` posé dans le texte : « Un poison bloque l'hydrolyse de l'ATP ; l'ATP reste présent. » Aucun nom de molécule (le Salyrgan n'apparaît qu'au bac) | `run:1` : le cycle tourne et s'arrête en `k:3` ; `apres` : « Sans hydrolyse : têtes décrochées, plus de tension. » (rien sur l'absence d'ATP : c'est la question de `retour-rigidite`). Le retour du leurre 1 dit « les têtes se décrochent, puis ne se réarment plus » sans parler du muscle privé d'ATP. La conformité au corrigé 2025 R Q2 est **sous verrou** |

### Partie 6 : retour à l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `retour-rigidite` Q | ✓ sans ATP, les têtes restent accrochées : rien ne les décroche · ✗ sans ATP, les têtes se décrochent : la raideur vient des filaments (l'ATP crû nécessaire à l'accrochage, pas au décrochage) · ✗ sans ATP, les filaments d'actine raccourcissent et durcissent (« ressorts ») | `cycle`, `ca:1`, `atp:0`, `k:1` (tête accrochée), **à l'arrêt** : aucun cycle ne tourne avant la réponse ; aucune phrase « sans ATP… » n'a été écrite avant (`atp-decroche`, `sans-hydrolyse`) ; texte : « Revenons à l'énigme : pourquoi un muscle sans ATP est-il raide ? » | `run:1` : le cycle avance jusqu'à `k:2` et s'arrête, tête accrochée ; `fort` : « Les questions 1 et 2 sont résolues. » ; `apres` : la phrase de *Rigor mortis*, traduite, puis « Plus tard, les têtes de myosine elles-mêmes se dégradent et le muscle se relâche : l'ATP ne revient pas. » [V] (§9.1) |
| `relachement` Q | ✓ le Ca²⁺ retourne dans le réticulum : les sites se recouvrent · ✗ l'ATP vient à manquer : les têtes lâchent (relâchement crû passif par manque d'ATP) · ✗ les filaments d'actine reprennent leur longueur (« ressorts ») | `cycle`, `ca:1` ; texte : « Les stimulations cessent ; le muscle se relâche. Pourquoi ? » | `ca:0` : la tropomyosine recouvre les sites ; `apres` : « Les ions Ca²⁺ retournent dans le réticulum sarcoplasmique. » [V] (forme du 2024 R PC IV (c) : sous verrou, non citée) |
| `rappel` V (pause) | ✓ la sombre garde sa longueur ; la claire et H raccourcissent · ✗ la sombre raccourcit ; la claire et H raccourcissent (« ressorts ») · ✗ la sombre raccourcit ; la claire et H gardent leur longueur (bandes inversées) | texte de pause : « Mi-parcours, le bon moment pour une pause. » ; scène `sarcomere`, `c:0`, **sans** `cmp`, sans mesure ; « Un sarcomère passe de l'état relâché à l'état contracté. Que deviennent ses bandes ? » | `cmp:1, mes:1` ; `apres` : « C'est le pari du début de la partie 4. » |

### Partie 7 : chaleur et consommation

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `chaleur` Q | ✓ des réactions chimiques qui fournissent l'énergie : une part seulement devient travail · ✗ du frottement des filaments qui glissent (chaleur crue mécanique) · ✗ du sang chaud qui arrive dans le muscle (chaleur crue apportée) | `table`, mode `chaleur` : repos / contraction, « chaleur dégagée : + / +++ », cases de droite vides ; texte : « Un muscle qui travaille s'échauffe. D'où vient la chaleur ? » | cases remplies ; `apres` : « La chaleur accompagne la contraction, qui consomme de l'énergie chimique. » [V] |
| `consommation` Q | ✓ il oxyde le glucose pour refaire l'ATP qu'il consomme · ✗ il stocke le O₂ et le glucose pour plus tard (consommation prise pour stockage) · ✗ il se sert du glucose pour construire ses filaments (matière prise pour énergie) | mode `consommation` : repos / contraction, « O₂ consommé », « glucose consommé », « + / +++ » ; texte : « Au travail, le muscle consomme bien plus de dioxygène et de glucose qu'au repos. Pourquoi ? » | `apres` : « Mais un sprint démarre en un instant : l'ATP peut-il être refait assez vite ? » (la question que pose `stock-atp` ; elle ne dit pas si l'ATP baisse) |

### Partie 8 : régénérer l'ATP

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `stock-atp` P | « elle s'effondre en quelques secondes » · « elle reste presque constante » · « elle augmente » (la concentration d'ATP du muscle, pendant un sprint de 10 s) | `reserves`, jeu `sprint`, axes nommés, **aucune courbe** ; texte : « Sa réserve d'ATP ne suffit qu'à quelques secondes de sprint. » [V] | courbe d'ATP presque plate (seule ; la PCr n'est pas tracée ici) ; retour de « reste presque constante » : « parce qu'il est refait à mesure, pas parce qu'il y en a beaucoup » ; `apres` : « Quelque chose refait l'ATP aussi vite qu'il est consommé. » |
| `protocole` Q | ✓ bloquer la fermentation, puis stimuler le muscle · ✗ stimuler le muscle, puis doser l'acide lactique produit (observer un résultat attendu au lieu d'éprouver l'hypothèse) · ✗ bloquer la fermentation, puis laisser le muscle au repos (éprouver sans mesurer ce que l'hypothèse prédit) | `reserves`, jeu `iodo`, axes seuls ; texte : « Une hypothèse : l'énergie de la contraction vient de la fermentation lactique. Quelle expérience peut l'éprouver ? » (`svt-svt 1.2.3`) | `apres` : « Il faut aussi un **témoin** : un muscle identique, non empoisonné, stimulé de la même façon. C'est l'expérience de Lundsgaard, en 1930. » [V] (date, poison) |
| `lundsgaard` P | « non : sans fermentation, pas d'énergie » · « oui, quelques contractions, puis l'arrêt » · « oui, aussi longtemps qu'avant » (un muscle dont la fermentation est bloquée peut-il encore se contracter ?) | `reserves`, jeu `iodo`, aucune courbe ; tag « 1930 · Lundsgaard » ; texte : il bloque la glycolyse par un poison, le mono-iodoacétate [V] ; **rien sur le lactate** | la ligne de contractions (modèle, sans nombre) qui s'arrête ; `apres` : « L'énergie venait de liaisons phosphate. » [V] ; `fort` : « Quelle molécule ? » **Condition** : « puis l'arrêt » est [S] (§9.1) ; tant que la source n'est pas relue, les options deviennent « non : sans fermentation, pas d'énergie » · « oui : une autre source d'énergie prend le relais » · « oui, mais seulement si on lui donne plus de glucose », et la révélation dit seulement « il se contracte encore » |
| `phosphocreatine` Q | ✓ elle donne son phosphate à l'ADP : un ATP refait sans O₂ · ✗ elle est hydrolysée et sert elle-même à la contraction (PCr crue carburant direct) · ✗ elle stocke le dioxygène dans le muscle (PCr confondue avec la myoglobine) | `reserves`, jeu `sprint` : la courbe d'ATP de `stock-atp` et, nouvelle, la courbe de PCr qui chute ; **aucune équation** ; texte : « Pendant ce sprint, la [[phosphocreatine\|phosphocréatine]] disparaît. Que fait-elle ? » | `apres` : l'équation PCr + ADP → Cr + ATP, puis « Elle refait l'ATP en quelques secondes ; sa réserve s'épuise vite (vers 15 s : pour aller plus loin). » [V] ; `fort` : « La question 3 de l'énigme est résolue. » |
| `rappel-e1` Q | ✓ 2 ATP en fermentation lactique, 38 en respiration · ✗ 38 dans les deux cas : seule la vitesse change (rendement confondu avec vitesse) · ✗ 2 ATP en respiration, 38 en fermentation (voies inversées) | `bilan`, repères 1-2 (glucose → fermentation / respiration) ; texte : renvoi « vu dans [respiration-fermentation](/pilote/respiration-fermentation) » | les deux nombres s'écrivent (de `ATP_GLUCOSE`) ; `apres` : « La respiration rapporte plus, mais démarre plus lentement. » [À VÉRIFIER : « démarre plus lentement », source à lire, sinon la phrase part] |
| `trente-secondes` P | **rédigée au §8.3** | `voies`, curseur caché, aucune marque, aucune zone | curseur à 30 s, puis la zone « effort intense de durée moyenne », puis la marque 75 s étiquetée « pour aller plus loin » |
| `type-effort` Q | ✓ la phosphocréatine : l'effort est bref et intense · ✗ la fermentation lactique : tout effort intense passe d'abord par elle (la phosphocréatine oubliée) · ✗ la respiration : le lanceur respire pendant l'effort (respiration externe et cellulaire confondues) | `voies` avec ses trois zones, **sans** leur voie ; texte : « Un lancer de poids dure environ 2 s. Quelle voie régénère surtout l'ATP ? » [À VÉRIFIER : la durée du lancer ; à défaut, « un saut, qui dure un instant »] | icône posée sur la zone « bref et intense » ; la voie dominante de chaque zone s'écrit ; `apres` : « Le type d'effort (bref et intense, ou modéré et prolongé) choisit la voie qui domine. » |
| `recuperation` Q | ✓ à reconstituer les réserves du muscle, dont la phosphocréatine · ✗ à refroidir le muscle échauffé (respiration crue moyen de refroidir) · ✗ à rien : le muscle ne consomme plus après l'effort (consommation crue liée au mouvement seul) | `reserves`, jeu `recup` : **axes seuls**, aucune courbe nommée ; texte : « Après un sprint, on respire fort encore une minute. À quoi sert ce O₂ ? » | courbe de PCr qui remonte, en deux branches (avec O₂, sans O₂) : elle ne remonte qu'avec O₂ ; `apres` : « Après l'effort, la respiration reconstitue les réserves. » [V] (*Archibald Hill*) ; **aucune phrase sur la chaleur de récupération** ([S], §9.3) |
| `schema-bilan` M | `ctl:'schema'`, `need` : 6 repères | `bilan` complet, repères vides | `apres` : « La partie muscle du schéma de synthèse. » (`svt-svt 1.3.1`, `svt-pc 1.3.1`) |

### Partie 9 : deux types de fibres

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `rouge-pale` P | « le muscle rouge » · « le muscle pâle » · « les deux en même temps » (lequel se fatigue le premier ?) | `myo`, jeu `fatigue`, deux cadres vides, « muscle rouge », « muscle pâle » ; texte : des muscles rouges et d'autres plus pâles [V] ; stimulations répétées | traces de `fatigue()` : la pâle décroît vite ; `apres` : « Rouges : fibres de type I ; pâles : type II. » [V] fiche [[myoglobine]] |
| `fibres-tableau` Q | ✓ type I : respiration ; type II : fermentation lactique · ✗ type I : fermentation ; type II : respiration (LDH lue comme marque de la respiration) · ✗ les deux : respiration ; le type II plus lentement (« + » lu comme « moins vite », pas comme « peu ») | `table`, mode `fibres`, `vf:0` : mitochondries, myoglobine, capillaires, enzymes du cycle de Krebs, LDH ; lignes « vitesse » et « fatigue » **masquées** ; « +++ / + » ; texte : « Quelle voie domine dans chaque type ? » | `apres` : « Comparer, puis déduire. » (la référence aux corrigés attend le verrou) |
| `type-ii` Q | ✓ non : la fermentation y domine, ses fibres s'épuisent vite · ✗ non : les fibres de type II sont trop faibles (« type II = faible ») · ✗ oui : la respiration domine dans les fibres de type II (types I et II inversés) | la table de `fibres-tableau`, `vf:0` (vitesse et fatigue toujours masquées) ; texte : « Un muscle riche en fibres de type II convient-il au marathon ? » | `vf:1` : les lignes « vitesse de contraction » et « fatigue » apparaissent ; `apres` : « Rapides, mais vite fatiguées : faites pour les efforts brefs et intenses. » [V] (*Skeletal muscle*) |

### Partie 10 : au bac (B6). Voir §6.

### Partie 11 : `fin`

Scène `end` : cinq lignes (les filaments glissent, A constante ; le Ca²⁺ découvre, l'ATP décroche, l'hydrolyse
réarme ; secousse, imparfait, parfait ; trois voies ensemble, le type d'effort choisit celle qui domine ; type I
aérobie, type II anaérobie) ; les paris `rigidite`, `bande-constante`, `atp-decroche`, `stock-atp` rappelés ;
renvoi piège par piège (B7) : ressorts → gabarit 2 ; fixation et hydrolyse confondues → gabarit 3 ; Ca²⁺ énergie
→ gabarit 4 ; fusion prise pour fatigue, imparfait et parfait confondus → gabarit 1 ; relais strict,
phosphocréatine oubliée → gabarit 5 ; type II faible, voies inversées → gabarit 7.

---

## 5. Conceptions erronées → étape et leurre (B5)

**La liste « conception → pari » (B5).** Une conception par pari ; la révélation la réfute à l'écran.

| Pari | Conception affrontée | Option qui la porte | Ce qui la réfute à la révélation |
|---|---|---|---|
| `rigidite` | « L'ATP sert à contracter ; sans énergie, un muscle devient mou » | « ils deviennent mous » | « Raides » |
| `deux-chocs` | « Une seconde stimulation donne la même secousse » | « la même secousse, une seconde fois » | la seconde trace part de plus haut et dépasse la première |
| `bande-constante` | « Les filaments se contractent comme des ressorts » | « toutes deux raccourcissent » | la bande sombre mesure le même nombre de graduations dans les deux états |
| `atp-decroche` | **Fixation et hydrolyse de l'ATP confondues** | « elle reste accrochée jusqu'à ce que l'ATP soit coupé » | la tête lâche dès que l'ATP se fixe, avant toute hydrolyse |
| `stock-atp` | « L'ATP consommé n'est pas refait pendant l'effort » (la conception de la bible, « le muscle stocke beaucoup d'ATP », est écartée par le texte d'avant et nommée dans le retour de « reste constante » : §10 q. 6) | « elle s'effondre en quelques secondes » | la courbe d'ATP reste plate |
| `lundsgaard` | « Sans fermentation, pas de contraction » (l'acide lactique cru source d'énergie) | « non : sans fermentation, pas d'énergie » | le muscle empoisonné se contracte encore |
| `trente-secondes` | **Les voies se relaient strictement** (la respiration n'entre qu'après les autres) | « seulement des voies anaérobies ; la respiration n'a pas commencé » | les trois voies sont actives dès le début ; leurs parts seules changent |
| `rouge-pale` | Muscle rouge et muscle pâle aussi endurants | « les deux en même temps » | la trace du muscle pâle décroît vite |

**Toutes les conceptions, et où elles reviennent.**

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Les filaments se contractent comme des ressorts » | bible E2 | `bande-constante` (pari), `glisser` (✗ 1), `retour-rigidite` (✗ 3), `relachement` (✗ 3), `rappel` (✗ 1) |
| « L'ATP sert à contracter ; pour se relâcher, il n'en faut pas » | bible E2 | `rigidite` (pari), `retour-rigidite` (✗ 2 : l'ATP crû nécessaire à l'accrochage), `relachement` (✗ 2) |
| « Le calcium fournit l'énergie » | bible E2 | `calcium` (✗ 2), `bac-p1` (✗ 1), gabarit 4 |
| « Le muscle stocke beaucoup d'ATP » | bible E2 | `stock-atp` (texte d'avant, retour de « reste constante ») |
| « Fibres de type II = muscle faible » | bible E2 | `type-ii` (✗ 1), `bac2-q2` (✗ 3) |
| Secousse, tétanos imparfait et parfait confondus | bible E2 (piège de copie) | `tetanos` (`apres` qui les nomme), gabarit 1 |
| Fusion incomplète prise pour de la fatigue ; fréquence confondue avec intensité de stimulation | ajoutée | `tetanos` (✗ 1, ✗ 2) |
| Latence confondue avec la phase de contraction | ajoutée | `secousse` (✗ 1) |
| Une seule sorte de filament crue active | ajoutée | `glisser` (✗ 2) |
| Raccourcissement du sarcomère pris pour le déplacement de chaque côté (2 ΔL) ; déplacement d'un seul côté pris pour celui de H (ΔL / 2) | ajoutée | `mesure-h` (✗ 1, ✗ 2) |
| Noyaux multiples crus cellules multiples ; fibre et myofilament confondus | ajoutée | `fibre` (✗ 1, ✗ 2) |
| Bande claire et bande sombre inversées ; zone H prise pour toute la bande sombre | ajoutée | `bande-sombre` (✗ 1, ✗ 2), `rappel` (✗ 2) |
| Ca²⁺ crû lien mécanique entre têtes et actine | ajoutée | `calcium` (✗ 3) |
| Sens du pivot inversé ; la myosine crue mobile, l'actine fixe | ajoutée | `pivot` (✗ 1, ✗ 2) |
| **Fixation et hydrolyse de l'ATP confondues** | ajoutée (piège des documents 2025 R) | `atp-decroche` (pari), `rearmer` (✗ 1), `sans-hydrolyse` (✗ 1), `bac-p1` (✗ 2) |
| ATP crû utile au seul pivot (« l'ATP tire ») | ajoutée | `atp-decroche` (option 3) |
| Hydrolyse crue inutile | ajoutée | `sans-hydrolyse` (✗ 2) |
| Chaleur crue mécanique (frottement) ou apportée | ajoutée | `chaleur` (✗ 1, ✗ 2) |
| Consommation prise pour stockage ; matière prise pour énergie | ajoutée | `consommation` (✗ 1, ✗ 2) |
| Observer un résultat attendu au lieu d'éprouver ; éprouver sans mesurer | ajoutée (`svt-svt 1.2.3`) | `protocole` (✗ 1, ✗ 2), gabarit 3 |
| PCr crue carburant direct ; PCr confondue avec la myoglobine | ajoutée | `phosphocreatine` (✗ 1, ✗ 2) |
| Rendement confondu avec vitesse ; voies inversées | ajoutée | `rappel-e1` (✗ 1, ✗ 2) |
| La respiration crue dominante dès le début (rendement pris pour débit) | ajoutée | `trente-secondes` (option 3) |
| La phosphocréatine oubliée : tout effort intense crû lactique | ajoutée | `type-effort` (✗ 1) |
| Respiration externe et respiration cellulaire confondues | ajoutée | `type-effort` (✗ 2) |
| Respiration d'après l'effort crue moyen de refroidir ; consommation de O₂ crue liée au mouvement seul | ajoutée | `recuperation` (✗ 1, ✗ 2) |
| LDH lue comme marque de la respiration ; « + » lu comme vitesse | ajoutée | `fibres-tableau` (✗ 1, ✗ 2), `bac2-q1` |
| Types I et II inversés | ajoutée | `type-ii` (✗ 2), `bac2-q2` (✗ 2) |
| Comparer sans déduire ; expliquer au lieu de décrire | ajoutée (barèmes 2025 R, 2026 N, sous verrou) | `bac-doc` (✗), `bac-q2`, `bac-q4` |

---

## 6. Au bac (B6)

**Statut** : les trois sujets ci-dessous ont été **lus par moi sur des copies relayées** (en-têtes CNEE),
**non transcrits** dans `docs/sujets/svt/`, sans second lecteur (§9.3). Citations recopiées des images ; points
**imprimés au corrigé**. **Tout ce §6 est [À VÉRIFIER]** (verrou de l'en-tête) : la partie 10 ne s'écrit qu'après
leur transcription relue (question 1 du §10) ; les citations ci-dessous servent à l'auteur de plan, pas à l'écran.

**L'exemple commenté : SVT, 2025, session de rattrapage, Exercice 1 (RS 32F, 3 pts) ; corrigé RR 32F p. 1-2.**
Donnée 1 : « Hugh Huxley et ses collaborateurs en 1954, proposaient l'hypothèse suivante : *La contraction
musculaire est le résultat du glissement des filaments d'actine par rapport aux filaments de myosine*. » Doc. 1 :
sarcomère relâché et contracté (`sarcomere`, mode `cmp`, `src`) ; Doc. 2 : tension de myofibrilles, Salyrgan
(« substance qui bloque l'hydrolyse de l'ATP »), EDTA (« chélateur qui fixe les ions Ca²⁺ ») (`myo`, jeu
`tension25r`) ; Doc. 3 : trois milieux (`table`) ; Doc. 4 : modèle en deux étapes.
- **`bac-doc`** Q · texte : l'énoncé de Q1 cité : « 1. En vous basant sur le document 1, dégagez deux
  modifications structurales qu'a subi le sarcomère lors du passage de l'état relâché à l'état contracté.
  (0,5 pt) » ; « Premier geste ? » ✓ « Comparer, bande par bande, le sarcomère relâché et le contracté » ✗
  « Expliquer le glissement des filaments » (expliquer avant de décrire : la question dit « dégagez ») ✗ « Mesurer
  la bande sombre, puisqu'elle ne change pas » (chercher ce qui ne change pas quand on demande ce qui change).
  **Après** : `hl` successifs sur strie Z, zone H, bande claire.
- **`bac-q1`** D+Q · **D** : (1) « Raccourcissement du sarcomère (rapprochement des stries Z) » · 0,25 ;
  (2) « Raccourcissement de la zone H » · 0,25 (le corrigé : « deux modifications structurales parmi » trois,
  « (2x.0,25)pt »). **Q** « Une troisième, acceptée elle aussi ? » ✓ « Raccourcissement de la bande claire » ✗
  « Raccourcissement de la bande sombre » (ressorts) ✗ « Raccourcissement des filaments d'actine » (glissement
  et raccourcissement confondus). **Après** : la ligne du corrigé, citée.
- **`bac-q2`** Q · texte : l'énoncé de Q2 cité (« décrivez les résultats obtenus, puis déduisez les conditions
  nécessaires à la contraction musculaire. (0,75 pt) ») ; « La ligne de **description** ? » (c'est la part à
  0,5 pt ; le résultat, l'élève le connaît depuis `sans-hydrolyse` : ce qui est testé est la copie, §10 q. 4).
  ✓ la description du corrigé (quatre tirets, une tension par milieu et par temps, sans « parce que ») ✗ la même,
  mais où chaque tiret est suivi de son explication (« les têtes ne se réarment plus… ») (expliquer au lieu de
  décrire) ✗ une description qui ne parle que du panneau Salyrgan (un document à moitié lu). Options écrites
  **après** transcription, depuis le corrigé. **Avant** : les deux panneaux ; **après** : `apres.html` : la
  description (0,5 pt), puis la déduction (0,25 pt) « présence de l'ATP et son hydrolyse ; présence des ions Ca²⁺
  libres », citées.
- **`bac-q4`** Q · texte : l'énoncé de Q4 cité ; Q3 résumée en une ligne dans `apres` de `bac-q2` (« Q3, 1 pt :
  la formation du complexe actomyosine est la condition de l'hydrolyse de l'ATP », d'après le corrigé, citée).
  « L'enchaînement ? » ✓ « Excitation efficace → libération des ions Ca²⁺ → formation de complexes actomyosines →
  hydrolyse d'ATP → glissement des filaments d'actine par rapport aux filaments de myosine → contraction » ✗ la
  même chaîne avec « hydrolyse d'ATP → libération des ions Ca²⁺ » en tête (ordre inversé : l'ATP crû déclencheur)
  ✗ la même avec « raccourcissement des filaments d'actine » à la place du glissement (ressorts). **Après** : la
  chaîne du corrigé (0,5) et « L'hypothèse proposée est vraie (vérifiée). » (0,25).

**Le second, que l'élève complète : SVT, 2026, session normale, Exercice 1 (NS 32F, 3 pts) ; corrigé RB 32F
p. 1-2.** Doc. 1 : tableau des fibres I et II (MDH SDH*, LDH*, mitochondries, vitesse, fatigue, production
d'énergie ; « +++ élevé + faible ») (`table`, mode `bac26`). L'élève choisit **deux** lignes de copie.
- **`bac2-q1`** Q · énoncé de Q1 cité (« comparez les caractéristiques des deux types de fibres, et déduisez la
  voie métabolique dominante pour chaque type de fibre », 1 pt). « La ligne de déduction ? » ✓ « Fibres de type
  I : la respiration cellulaire (aérobie). Fibres de type II : la fermentation lactique (anaérobie). » ✗ les deux
  voies inversées (LDH lue comme respiration) ✗ « Fibres de type I : la respiration ; fibres de type II : la
  respiration, plus lente » (« + » lu comme vitesse). **Après** : la comparaison (0,5) et la déduction (0,5) du
  corrigé, citées.
- **`bac2-q2`** Q · Doc. 2 (`fibre`, mode `coupes`, redessiné, §9.3) ; énoncé de Q2 cité (0,5 pt). « La ligne
  qui montre l'inadaptation ? » ✓ « Chez le jeune athlète → prédominance des fibres de type II → la voie
  métabolique dominante est la fermentation (anaérobie) → non adaptée à la pratique des sports prolongés de
  longue durée. » ✗ « … prédominance des fibres de type I → … » (types inversés à la lecture de la légende) ✗
  « … prédominance des fibres de type II, plus faibles → … » (type II = faible). **Après** : les deux lignes du
  corrigé (0,25 + 0,25). Q3 à Q5 (AICAR) : nommées dans `apres`, non travaillées (gabarit 7).

**La Partie I : un item réel.** **`bac-p1`** Q · PC 2024 R, Partie I, IV (RS 34F ; corrigé RR 34F p. 1, 0,25 × 4),
cité avec ses deux ensembles (`table`, mode `app`). « Tes couples ? » ✓ « (1, d) ; (2, a) ; (3, e) ; (4, b) » ✗
« (1, a) ; (2, d) ; (3, e) ; (4, b) » (Ca²⁺ énergie) ✗ « (1, d) ; (2, e) ; (3, a) ; (4, b) » (fixation et
hydrolyse confondues). Les options sont des listes de couples, de même forme.

---

## 7. Les exercices générés (`components/pilote/exercices/muscle.js`)

Format de `transmission.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; un tirage où
deux options ont la même valeur est rejeté. Barèmes : ceux des corrigés cités **une fois le verrou levé** ; d'ici
là, tous « indicatif » (gabarits 3 et 7 compris). Toute valeur physiologique absolue est absente ou marquée
« valeurs d'exercice ». Dans la colonne Capacités, `S` = `svt-svt`, `P` = `svt-pc` : `S/P 1.2.1` se lit
`svt-svt 1.2.1` et `svt-pc 1.2.1` (jamais un id nu, §1.1).

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `myogramme` | 1-2 | `S/P 1.2.1` | fréquences du modèle (§3.4) dans les trois régimes ; un, deux ou trois tracés ; question tirée : nommer le régime, situer la latence, comparer deux amplitudes, expliquer la fusion ; lectures avec quadrillage, tolérance 10-15 % (skill §5). **Forme non vue dans un sujet lu** (§9.3) : marquée « entraînement » | imparfait et parfait confondus ; fusion incomplète prise pour de la fatigue ; fréquence confondue avec intensité ; latence et contraction confondues ; seconde secousse identique |
| 2 | `sarcomere-mesure` | 1-2 | `S/P 1.2.2`, `S/P 1.2.4` | électronographie schématisée, deux états ; barre d'échelle tirée (mesure en cm, valeur en µm, « valeurs d'exercice ») ; `MODELE` mis à l'échelle ; questions : la longueur réelle d'une bande, la bande qui ne change pas, le raccourcissement de H et de I connaissant ΔL ; formulation finale au choix | ressorts ; 2 ΔL ; ΔL / 2 ; multiplier au lieu de diviser par l'échelle ; bandes inversées |
| 3 | `conditions-contraction` | 2 | `S/P 1.2.3`, `S/P 1.2.4` | avant le verrou : les seules règles établies par `cycle` (ATP sans Ca²⁺ ; Ca²⁺ sans ATP ; hydrolyse bloquée ; les deux présents) ; après : milieux tirés dans `MILIEUX` (§3.4) ; question : décrire (choisir la ligne), puis déduire la condition ; une fois sur deux, choisir l'hypothèse, le protocole ou le témoin manquant (forme de `protocole`) ; barème indicatif | fixation et hydrolyse confondues ; Ca²⁺ énergie ; une condition oubliée ; observer au lieu d'éprouver ; témoin qui change deux facteurs ; (après le verrou) hydrolyse sans actine forte |
| 4 | `cycle-mecanisme` | 1-2 | `S/P 1.2.4`, `S/P 1.2.9` | (a) ordonner 4 à 6 événements (excitation, Ca²⁺, sites, accrochage, pivot, fixation d'ATP, hydrolyse) ; (b) appariement action / effet, 4 actions tirées parmi 6 ; (c) légender un schéma du cycle **ou** des deux myofilaments (filament fin : actine, tropomyosine, troponine ; filament épais : molécules de myosine, têtes) ; (d) **définir** : choisir la définition juste de sarcomère, myofibrille, secousse musculaire, tétanos parfait ou imparfait (connaissances p. 9) ; (e) **vrai ou faux** sur une phrase tirée des connaissances p. 9 (forme de la Partie I, `svt-svt.yaml` l. 60) | Ca²⁺ énergie ; fixation et hydrolyse confondues ; ATP crû déclencheur ; troponine et tropomyosine inversées ; définition de la secousse prise pour celle du tétanos ; fibre et myofibrille confondues |
| 5 | `voies-atp` | 2 | `S/P 1.2.5`, `S/P 1.2.7`, `S/P 1.2.8`, `S/P 1.3.1` | données d'allure (`reserves`) tirées : sprint, fermentation bloquée, récupération avec ou sans O₂ ; ou un effort tiré dans **une des trois catégories qualitatives** de `TYPES_EFFORT` (bref et intense ; intense de durée moyenne ; modéré et prolongé), décrit par un exemple, **jamais par une durée en secondes à comparer à 15 s ou 75 s** ; une fois sur quatre, compléter le schéma bilan (repères) ; une fois sur quatre, choisir l'hypothèse ou le témoin (forme 2019 N Q2-Q4, sous verrou pour la citation) | ATP non refait pendant l'effort ; phosphocréatine oubliée ; relais strict ; PCr carburant direct ; consommation de O₂ liée au mouvement seul |
| 6 | `phenomenes` | 1 | `S/P 1.2.5`, `S/P 1.2.6` | tableau repos / activité tiré parmi des lignes « + / +++ » (O₂, glucose, chaleur, glycogène, lactate selon la voie) ; question : déterminer le phénomène, le relier à la contraction | chaleur mécanique ; consommation prise pour stockage ; matière prise pour énergie |
| 7 | `fibres-types` | 2 | `S/P 1.2.8` | tableau I / II (lignes tirées parmi mitochondries, myoglobine, capillaires, SDH, MDH, CS, LDH, vitesse, fatigue) ; coupe générée par `coupe()` (proportion de I tirée entre 30 et 70 %, comptes affichés, pourcentage demandé) ; une seconde coupe « après » (entraînement ou molécule, sans nom, effet tiré : plus de I ou plus de II) ; questions : voie dominante, adaptation à un effort, effet du traitement, **« d'après ces données »** (§9.3, conversion) ; barème indicatif (formes 2026 N et 2024 R PC après le verrou) | types inversés ; type II faible ; LDH lue comme respiration ; pourcentage de I lu pour II ; conclusion sans « d'après » |

Aucun gabarit pour l'histoire ni pour les accroches : **rigidité cadavérique, Lundsgaard, myoglobine, muscles
rouges et pâles, les marques 15 s et 75 s** ne sont jamais la réponse d'un item ; leurs fiches portent « pour aller
plus loin ». (La myoglobine peut figurer comme **ligne de tableau** du gabarit 7, lue et non sue.) Le gabarit 7
ne nomme **aucune** molécule réelle (pas l'AICAR) : les effets réels d'une molécule ne se tirent pas au sort.

---

## 8. Trois étapes rédigées en exemple

### 8.1 `bande-constante` (le pari de la figure-clé)

```js
{ cle: "bande-constante", beat: 4, scene: "sarcomere", tag: "1954 · deux équipes", sujet: "ce que deviennent les bandes à la contraction",
  set: SA({ c: 0, lab: 1, labf: 0, cmp: 0, mes: 0, hl: null, dl: 0, tit: "Un sarcomère au repos", sub: "bande claire (I) · bande sombre (A) · zone H" }),
  text: ["Voici un sarcomère au repos, ses bandes nommées, une règle dessous.",
    "On le photographie de nouveau, une fois le muscle contracté.",
    { t: "Que deviennent la bande sombre et la bande claire ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cmp: 1 }, d: 1600 }, { p: { mes: 1 }, d: 900 }, { p: { hl: "A" }, d: 600 }],
    apres: { html: "La bande sombre garde sa longueur ; la bande claire et la zone H raccourcissent. En 1954, deux équipes font cette même mesure." },
    ...BET([
    ["la sombre garde sa longueur, la claire raccourcit", `Tu avais vu juste : la bande sombre mesure ${G.A} graduations dans les deux états ; la claire passe de ${G.I0} à ${G.I1}. La zone H, elle aussi, raccourcit.`],
    ["la claire garde sa longueur, la sombre raccourcit", `Tu as pensé que la bande où il n’y a que de l’actine restait fixe. Elle passe de ${G.I0} à ${G.I1} graduations ; c’est la bande sombre qui garde ses ${G.A} graduations.`],
    ["toutes deux raccourcissent", `Tu as supposé que tout raccourcit, comme un ressort. La bande sombre garde ${G.A} graduations ; seules la bande claire et la zone H raccourcissent.`]]) } }
```
`G` vient de `sarcomere(0)` et `sarcomere(cContracte)` (`outils`). Avant : le sarcomère relâché, ses noms, la règle
**sans** mesure. La question ne présuppose pas qu'une bande garde sa longueur : l'option « toutes deux
raccourcissent », qui porte la conception des ressorts (§5), reste ouverte. Les trois options ont la même forme
(deux bandes, un verbe chacune). Ce que l'élève sait déjà (`bande-sombre` : la bande sombre est la longueur des
filaments de myosine ; la claire, l'actine seule) lui permet de raisonner, sans que la réponse soit écrite : deux
options au moins se défendent (B1). L'`apres` s'arrête à l'**observation** : le mot « glissement » n'apparaît
qu'à l'`apres` de `glisser`, après la question qui le fait déduire (B1, B4). Le tag dit « 1954 » sans nom ; les
noms (A. Huxley et Niedergerke, H. Huxley et Hanson) vont dans la fiche [[glissement]] (B4). Un seul changement à
la fois dans la révélation : le second sarcomère, puis les mesures, puis le surlignage.

### 8.2 `atp-decroche` (ce que fait l'ATP)

```js
{ cle: "atp-decroche", beat: 5, scene: "cycle", sujet: "ce que fait la fixation d’un ATP sur une tête accrochée",
  set: CY({ ca: 1, k: 2, atp: 1, arr: 0, hyd: 1, lab: 1 }),
  text: ["La tête a pivoté ; l’actine a avancé d’un cran. La tête reste accrochée.",
    "Un ATP arrive et se fixe sur la tête.",
    { t: "Que fait alors la tête ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { arr: 1 }, d: 1400 }, { p: { k: 3 }, d: 1800 }],
    apres: { html: "La fixation d’un ATP décroche la tête de myosine." },
    ...BET([
    ["elle lâche l’actine aussitôt", "Tu avais vu juste : la fixation de l’ATP suffit, la tête lâche l’actine."],
    ["elle attend que l’ATP soit coupé", "Tu as confondu la fixation de l’ATP et son hydrolyse. Regarde : la tête lâche dès que l’ATP se fixe, avant qu’il soit coupé."],
    ["elle tire l’actine d’un cran", "Tu as pensé que l’ATP sert à tirer. Regarde : la tête ne tire pas, elle lâche l’actine dès que l’ATP se fixe."]]) } }
```
**Un pari de prédiction, pas une question à bonne réponse** : rien de ce qui précède ne permet de déduire que la
fixation, et non l’hydrolyse, décroche la tête (`v-savoir` a même appris que l’énergie vient de l’hydrolyse) ; on
parie, puis on voit. Avant : `k:2`, la tête pivotée et accrochée, ADP + Pi déjà partis ; `atp:1` n'est qu'un état du
moteur, **`arr:0` : aucun ATP dessiné** (un test de scène l'affirme) ; la légende ne dit ni « décrochage » ni
« fixation ». Le texte dit « la tête reste accrochée » (pas « elle », qui pouvait désigner l'actine). Les trois
options ont 28 à 32 caractères (A5) et la même forme (« elle » + un verbe). Révélation en deux changements : l'ATP
arrive et se fixe, puis la tête lâche. Conception affrontée (B5) : fixation et hydrolyse confondues (option 2) ;
l'option 3 porte « l'ATP sert à tirer ». **Ni le retour juste ni l'`apres` ne disent ce que fait l'hydrolyse**
(réponse de `rearmer`), **ni ce que devient une tête sans ATP** (réponse de `retour-rigidite`, que l'élève doit
déduire de cette étape-ci).

### 8.3 `trente-secondes` (le relais des voies)

```js
{ cle: "trente-secondes", beat: 8, scene: "voies", sujet: "les voies de régénération de l’ATP pendant un effort maximal de 30 s",
  set: VO({ cur: null, zone: null, m15: 0, m75: 0, ic: null }),
  text: ["Un effort maximal de 30 s : on donne tout, du début à la fin.",
    { t: "Sur l’ensemble de cet effort, d’où vient l’ATP refait ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cur: 30 }, d: 900 }, { p: { zone: "moyen" }, d: 900 }, { p: { m75: 1 }, d: 900 }],
    apres: { html: "Les trois voies travaillent ensemble dès le début de l’effort ; leurs parts changent avec le type d’effort. Sur l’ensemble d’un effort maximal de 30 s, les voies anaérobies fournissent la plus grande part de l’ATP. <em>Pour aller plus loin : les deux parts ne s’égalisent que pour un effort maximal d’environ 75 s.</em>" },
    ...BET([
    ["surtout des voies anaérobies ; la respiration y participe déjà", "Tu avais vu juste : sur l’ensemble de cet effort, la phosphocréatine et la fermentation lactique fournissent la plus grande part, et la respiration travaille déjà."],
    ["seulement des voies anaérobies ; la respiration n’a pas commencé", "Tu as pensé que les voies se relaient : l’une s’arrête, l’autre commence. Or la respiration travaille dès le début ; sur cet effort, elle fournit seulement la plus petite part."],
    ["surtout de la voie aérobie ; elle domine dès le début", "Tu as pensé que la voie qui rapporte le plus d’ATP par glucose en fournit aussi le plus vite. Sur l’ensemble de cet effort, les voies anaérobies en fournissent la plus grande part."]]) } }
```
Le texte et les retours parlent **toujours** de « l'ensemble d'un effort maximal de 30 s », **jamais** de « à 30 s » :
la donnée de Gastin (§9.2) porte sur l'énergie **totale** d'un effort, pas sur un instant ; elle ne contredit pas
l'`apres` de `phosphocreatine` (« sa réserve s'épuise vite »). Le « 200 m » a été retiré (non vérifié, et l'auteur
l'aurait imité). Mots du bac : « voie anaérobie », « voie aérobie » (B10), pas « sans dioxygène ». Conception
affrontée (B5) : le **relais strict**, portée par une option explicite (la 2), réfutée par la révélation (les trois
voies dès le début) ; l'option 3 porte « rendement pris pour débit ». Avant : l'axe des durées, gradué, **sans**
zone, marque ni curseur. La marque 75 s (`T_EGAL`, [V] Gastin 2001) apparaît en dernier, **étiquetée « pour aller
plus loin »** : hors cadre (`svt-svt 1.2.7`, `svt-svt 1.2.8` et leurs jumeaux `svt-pc` ne donnent aucune durée), jamais évaluée, jamais tirée par le
gabarit 5. Le retour n'affirme **pas** laquelle des deux voies anaérobies domine sur 30 s (non sourcé, §9.3). « Dès
le début » : [V] même source, « energy is derived from each of the energy-producing pathways during almost all
exercise activities ».

---

## 9. Histoire, sources, à vérifier

### 9.1 Histoire (3 places, chacune un pari)

1. **Le glissement des filaments, 1954** (`bande-constante`). [V] Deux articles consécutifs, *Nature*, 22 mai
   1954 : A. F. Huxley et R. Niedergerke ; H. E. Huxley et J. Hanson (« during stretching, only the I bands and
   H zone increase in length, while A bands remain the same ») ([Sliding filament theory](https://en.wikipedia.org/wiki/Sliding_filament_theory),
   relu le 2026-12-12). Le sujet 2025 R l'attribue à « Hugh Huxley et ses collaborateurs en 1954 » [S]. La
   leçon ne dit pas « on croyait que les filaments se replient » : la page cite « protein folding » parmi les
   théories concurrentes, sans plus [S] ; la phrase de la bible « on croyait que la contraction était un
   raccourcissement des molécules » **n'est pas affichée**.
2. **Lundsgaard, 1930** (`lundsgaard`). [V] « His major finding was on muscle contraction when glycolysis was
   blocked by mono-iodoacetate. He found that energy was drawn from the phosphate bond energy and he published
   the findings in 1930. » ([Einar Lundsgaard](https://en.wikipedia.org/wiki/Einar_Lundsgaard)). « Sans produire
   d'acide lactique » : [S] (sources secondaires des années 1930, citées par les résultats de recherche :
   « a number of apparently normal contractions without the liberation of any lactic acid ») ; **à relire sur une
   source lue en entier** avant mise en ligne. « Puis l'arrêt » (l'option juste du pari) : [S] seulement, d'après
   le résumé d'une recherche du 2026-12-12 qui renvoie à un commentaire de *Nature* (1932,
   <https://www.nature.com/articles/129165a0>, **non lu en entier**) : le muscle empoisonné cesse de répondre
   quand sa réserve de phosphagène est épuisée, et reste contracté. D'ici la relecture, le pari prend ses options
   de repli (§4, `lundsgaard`) et la révélation dit seulement « il se contracte encore ; l'énergie vient de
   liaisons phosphate ». **Aucune courbe ni mention du lactate** dans la révélation, quelle que soit l'issue.
3. **Muscles rouges et pâles** (`rouge-pale`). [V] « Type I fibers appear red due to the high levels of
   myoglobin » ; « Less oxidative Type II fibers are white » ; « The FG fibers fatigue more quickly than the
   others » ([Skeletal muscle](https://en.wikipedia.org/wiki/Skeletal_muscle)). L'observation « chez le lapin, à
   la fin du XIXème siècle » vient de l'énoncé 2026 N [S] ; le nom de Ranvier [L], non affiché. Ce pari n'a pas de
   date affichée tant que la source n'est pas lue.

**L'énigme (pas une place d'histoire).** [V] « ATP is required to cause separation of the actin-myosin
cross-bridges during relaxation of muscle » ; plus tard, la dégradation des têtes de myosine permet le relâchement
([Rigor mortis](https://en.wikipedia.org/wiki/Rigor_mortis)). La phrase « les cellules ne régénèrent plus leur
ATP » est à recopier de la page au moment de l'écriture (non citée ici mot pour mot) ; aucune durée en heures
n'est affichée.

### 9.2 Faits affichés, et leur source

- Bandes : « the I-bands and the H-zone shorten » ; ATP : « This binding of ATP to myosin releases the actin by
  cross-bridge dissociation » ; Ca²⁺ : « Calcium ions bind with troponin C molecules », la tropomyosine découvre
  les sites [V] ([Sarcomere](https://en.wikipedia.org/wiki/Sarcomere)). « The A band stays the same width » [V]
  (*Skeletal muscle*).
- Tétanos : « An unfused tetanus is when the muscle fibers do not completely relax before the next stimulus » ;
  « Fused tetanus is when there is no relaxation … between stimuli » ; sommation ; le tétanos parfait, force
  maximale [V] ([Tetanic contraction](https://en.wikipedia.org/wiki/Tetanic_contraction)). **Aucune fréquence en
  Hz** n'est sourcée : le modèle n'en affiche pas.
- ATP et phosphocréatine : « As contraction starts, it is used up in seconds. More ATP is generated from creatine
  phosphate for about 15 seconds. » [V] (*Skeletal muscle*, légende de figure).
- Les voies ensemble, égalité vers 75 s d'effort maximal [V] (Gastin, *Sports Med* 2001, 31(10) : 725-741,
  résumé : [PubMed 11547894](https://pubmed.ncbi.nlm.nih.gov/11547894/)). Une revue de 2026 (Gastin et Suppiah)
  donnerait 78,6 s : **lue sur un hébergeur tiers seulement**, non affichée.
- Chaleur : « heat is produced during contraction, which requires investment of chemical energy » ; le sprint
  « relies on energy stores which afterwards are replenished by increased oxygen consumption » [V]
  ([Archibald Hill](https://en.wikipedia.org/wiki/Archibald_Hill)). La « chaleur de récupération » en présence de
  O₂ : [S] (article de 1931 cité par une recherche, « a delayed heat production occurs, similar to that which in
  normal muscles is associated with recovery ») : **non affichée** (retirée de `recuperation`).
- Myofilaments : filament fin (actine, tropomyosine, troponine), filament épais (myosine, têtes) : [V] (*Sarcomere*,
  à relire au moment d'écrire `myofilaments`). « L'énergie de l'hydrolyse, gardée dans la tête redressée, sert au
  pivot suivant » (`rearmer`) : **[À VÉRIFIER]**, à relire sur *Sarcomere* ou *Myosin* ; si la source ne le dit
  pas en ces termes, l'`apres` dit seulement « l'hydrolyse redresse la tête, prête pour le pivot suivant ».
- Rigidité, relâchement tardif : [V] *Rigor mortis* (§9.1), affiché dans l'`apres` de `retour-rigidite`.
- Fibres I et II : *Skeletal muscle* [V] ; les tableaux « +++ / + » : sujets 2026 N et 2024 R PC [S, §9.3].

### 9.3 Sujets et faits non vérifiés (rien de ceci n'est affiché tant qu'il n'est pas relu)

**Sujets lus par moi, non transcrits, sans second lecteur** (copies relayées ; en-têtes CNEE) :
- **SVT 2025 R** (RS 32F), Ex. 1, 3 pts : sarcomère, Salyrgan / EDTA, trois milieux, modèle de Huxley. Sujet :
  <https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2025-rattrapage-sujet.pdf> ;
  corrigé RR 32F : <https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2025-rattrapage-corrige.pdf>.
- **SVT 2026 N** (NS 32F), Ex. 1, 3 pts : fibres I / II, coupes du quadriceps (barre 100 µm), AICAR (durée et
  distance, Doc. 3 ; 55 / 45 → 65 / 35, Doc. 4 ; SDH, MDH, LDH, Doc. 5) ; questions 1 pt, 0,5 × 4. Sujet et
  corrigé RB 32F : liens Drive de `docs/bible/sources/verification-svt.md` §9 (N26-SVT). Confirme la bible.
- **PC 2024 R** (RS 34F) : Partie I, IV (appariement, corrigé (1,d) (2,a) (3,e) (4,b)) ; Ex. 1, 5 pts
  (endurance : VMA 14 / 20,5 km/h, O₂ 2,5 / 5,5 L/min, lactate 16 / 4 mmol/L ; fibres I / II ; CS, SDH, MDH ;
  « 2ATP », « 34 ATP », « RH₂ »). Sujet : <https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-sujet.pdf> ;
  corrigé RR 34F : <https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-corrige.pdf>.
- **SVT 2019 N** (NS32F), Ex. 1, 3,25 pts : sprint de 10 s, ATP, phosphocréatine, acide lactique (Doc. 1, deux
  axes) ; PCr au repos, après 45 s, après 60 s de récupération (Doc. 2) ; tableau Pi / ATP / PCr (Doc. 3) ; schéma
  ATP-PCr-mitochondrie (Doc. 4) ; Q1 1 pt « Décrivez … proposez une explication concernant l'origine d'ATP », Q2
  0,25 « proposez une hypothèse », Q3 0,75 « Quelles sont les informations à dégager », Q4 1,25 « établissez la
  relation … vérifiez l'hypothèse ». Sujet : <https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2019-normale-sujet.pdf> ;
  **corrigé non lu**. Sert de forme au gabarit 5 ; aucun chiffre lu sur ses courbes n'est repris.

**Corrections à la bible et à `01-programme`.**
- **SVT 2024 N n'a pas d'exercice sur le muscle** : son Ex. 1 (3 pts) porte sur la glycolyse, le 2-désoxy-glucose
  et l'hexokinase (cellules cancéreuses), lu sur <https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2024-normale-sujet.pdf>.
  La liste « 2019 N, 2024 N, 2025 N, 2025 R » de la bible E2 (`docs/bible/04-svt.md` l. 140 et l. 288) et de `01`
  §7.3 (l. 680) est à corriger (2024 N relève de E1) ; le « 9 sujets sur 10 » de `01` l. 462-463 compte le domaine 1
  entier, pas le muscle. **Correction non faite ici** (ce plan ne modifie que lui-même) : à porter par la séance qui
  tient la bible.
- **SVT 2025 N** : lu **seulement dans sa version adaptée** (« SH-NS-32F », candidats en situation de handicap,
  questions transformées en QCM) : <https://tawjih.pro/api/documents/file/bac-2025-svt-option-francais-svt-adapte-normale-sujet-tawjih-pro.pdf>.
  Son Ex. 1 (sarcopénie, apéline) porte surtout sur la mitochondrie (citrate synthase, complexes II et V, O₂,
  ATP), puis la quantité de myosine et la force (35 → 90 UA ; 0,8 → 1 UA). Version normale et corrigé
  (<https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2025-normal-SVT-BIOF.pdf>) **non lus**.
- **Aucun myogramme** dans les six sujets lus (2019 N, 2024 N, 2024 R PC, 2025 N adapté, 2025 R, 2026 N). Le
  myogramme est au cadre (connaissance et `svt-svt 1.2.1`, `svt-pc 1.2.1`) ; sa forme d'examen n'est pas connue.

**Faits non sourcés.**
- La longueur de la bande A : 1,6 µm (manuels, non lu) ou 1,85 µm (*Sarcomere*, « 1.85 micrometer in mammalian
  skeletal muscle ») : écart non résolu ; la leçon travaille en graduations (§10 q. 3).
- **La conversion de fibres II en fibres I** par l'entraînement ou une molécule : affirmée par les corrigés (2024 R
  PC Q2 « augmentation de la proportion des fibres de type I » ; 2026 N Q3 « conversion des fibres musculaires de
  type II en fibres de type I »). La littérature parle surtout de changements à l'intérieur du type II
  [À VÉRIFIER, source non lue] : la leçon n'enseigne que « d'après ces données » et n'affirme jamais la conversion
  en général (§10 q. 5).
- La part de la phosphocréatine et de la fermentation sur un effort de 30 s ; toute part chiffrée des trois voies ;
  la voie dominante de la catégorie « effort intense de durée moyenne » (`TYPES_EFFORT`) : à relire dans Gastin
  2001 en entier (seul le résumé est lu) avant que le gabarit 5 la tire.
- Le relâchement d'un muscle empoisonné au mono-iodoacétate une fois sa réserve épuisée (« puis l'arrêt », §9.1).
- La remontée de la phosphocréatine **seulement** avec O₂ (branche « sans O₂ » de `recup`) : Hill dit
  « replenished by increased oxygen consumption » [V] pour les réserves en général ; la phosphocréatine nommée
  vient de 2019 N Doc. 2, sous verrou.
- « La respiration démarre plus lentement » (`rappel-e1`) ; « puissantes » pour les fibres II ; le lancer de poids
  en 2 s ; l'asynchronie des têtes. (Le 200 m et « un sprinteur a surtout des fibres II » ont été retirés du plan.)
- Les mots « chaleur initiale » et « chaleur retardée » des manuels marocains : non lus ; la leçon dit « chaleur
  pendant la contraction » et « chaleur de récupération ».
- Les noms et dates de Ranvier ; la notation « ~ » de Lipmann (bible) : non utilisée ici.
- Le poids exact du sous-domaine 1.2 dans le domaine 1 (le cadre ne le sépare pas de 1.1).

---

## 10. Questions ouvertes (chacune a un défaut : la chaîne le prend)

1. **Transcrire les sujets, et que faire en attendant ?** Les sujets du §6 ne sont pas dans `docs/sujets/svt/`.
   **Défaut : un fichier `energie-muscle.md` à créer sous `docs/sujets/svt/`** (2025 R Ex. 1, 2026 N Ex. 1, 2024 R PC Partie I IV
   et Ex. 1, 2019 N Ex. 1), relu par un second lecteur. **Le verrou couvre toute citation de sujet ou de corrigé,
   où qu'elle soit** (en-tête) : notation du §3.3, `MILIEUX`, `DOC26`, `PLUS26`, `TAB24R`, le détail
   `2 + 2 + 34`, les mentions de corrigés dans les `apres` des parties 5 à 9 (`sans-hydrolyse`, `relachement`,
   `fibres-tableau`), tout le §6, les barèmes des gabarits 3 et 7. Les parties 0 à 9 s'écrivent avant, **avec
   les formes neutres** données à chaque case ; la partie 10, et chaque case verrouillée, après la relecture. Si
   la transcription contredit une citation de ce plan, c'est la transcription qui gagne et le plan se corrige.
   Pendant la transcription, trancher aussi : « chaleur initiale / retardée » (q. 12) et l'existence de
   myogrammes à intensité croissante (q. 8).
2. **La rigidité cadavérique comme énigme ?** Une réalité de la mort, factuelle. **Défaut : oui**, ton factuel,
   aucune image de corps, la scène `cycle` seule ; à défaut d'accord, l'énigme devient « un muscle de
   laboratoire privé d'ATP » (même pari, même retour).
3. **Unités du sarcomère.** **Défaut : graduations de la règle**, jusqu'à ce qu'une source tranche entre 1,6 et
   1,85 µm pour la bande A ; le gabarit 2 garde des µm « valeurs d'exercice ».
4. **Le poison sans nom (`sans-hydrolyse`) avant le Salyrgan du bac.** L'étape donne au bac sa réponse de Q2.
   **Défaut : garder l'étape**, sans nommer de molécule : l'exemple commenté sert à montrer la copie, pas à
   découvrir le résultat (même choix que les familles inventées de `genetique-humaine`). En conséquence, `bac-q2`
   teste la **description** du corrigé (0,5 pt), pas seulement la déduction (§6).
5. **La conversion II → I.** **Défaut : la leçon dit « d'après ces données »** et ne l'affirme jamais en général ;
   le gabarit 7 tire l'effet (plus de I ou plus de II) et demande de lire, pas de savoir.
6. **`stock-atp` : quelle conception le pari affronte-t-il ?** La bible dit « le muscle stocke beaucoup d'ATP » ;
   or l'option juste (« reste presque constante ») peut sembler la confirmer. **Défaut : le texte d'avant écarte
   cette conception** (« Sa réserve d'ATP ne suffit qu'à quelques secondes de sprint », [V] : ce n'est pas un
   débit, c'est une réserve), de sorte que « reste constante » ne se défend que par la régénération ; le pari
   affronte alors « l'ATP consommé n'est pas refait pendant l'effort » (option « s'effondre », §5) ; le retour de
   « reste constante » dit « parce qu'il est refait à mesure, pas parce qu'il y en a beaucoup ».
7. **Une voie dominante sur 30 s entre PCr et fermentation ?** Non sourcé. **Défaut : le pari oppose voies
   anaérobies et voie aérobie seulement** (§8.3), et parle de l'ensemble de l'effort, jamais d'un instant.
8. **Le myogramme sans forme d'examen connue.** **Défaut : la partie 2 reste** (au cadre, connaissance et
   `svt-svt 1.2.1`) ; le gabarit 1 est marqué « entraînement » jusqu'à ce qu'un sujet à myogramme soit trouvé
   (sujets 2015-2018, AlloSchool, à parcourir). Le même parcours dit si les myogrammes d'examen portent aussi sur
   l'**intensité** de stimulation (recrutement) : **défaut d'ici là, hors périmètre** (§1.3, conforme au texte du
   cadre) ; si un sujet en contient, le recrutement entre comme gabarit 1 (f), sans étape nouvelle.
9. **Les lettres A et I.** Aucun sujet lu ne les écrit. **Défaut : la leçon dit « bande sombre (A) » et
   « bande claire (I) »**, les lignes de copie emploient « bande sombre », « bande claire ».
10. **Coenzymes et bilan (38 ou 36).** **Défaut : la leçon n'écrit aucun coenzyme et reprend le nombre de
    `respiration-fermentation`** (38 tant que l'autre leçon n'a pas tranché autrement) ; un test de `outils`
    compare `ATP_GLUCOSE` aux nombres de l'outil de l'autre leçon et échoue s'ils divergent ; le détail
    `2 + 2 + 34` reste sous verrou.
11. **Le Doc. 2 de 2026 N (coupes) redessiné.** Les comptes du document ne sont pas lisibles avec certitude.
    **Défaut : redessin qui garde la seule dominance** (plus de fibres claires chez le jeune athlète), légendé
    « redessiné d'après le document 2 », sans compte affiché.
12. **« Chaleur initiale » et « chaleur retardée ».** Les manuels marocains distinguent ces mots ; non lus.
    **Défaut : la leçon dit « chaleur pendant la contraction »** ; si la transcription de `energie-muscle.md`
    montre ces termes dans un sujet ou un corrigé, `chaleur` les donne en équivalence (« chaleur pendant la
    contraction, ou chaleur initiale ») et le gabarit 6 les accepte.
13. **La correspondance du référentiel après écriture.** `notions_app` est vide pour `svt-svt 1.2.1-1.2.9` et
    `svt-pc 1.2.1-1.2.9`, et la note de `svt-svt 1.3.1` (« partiel : sans la partie muscle ») est à lever. **Défaut : la
    séance qui fusionne la leçon met à jour NOTRE correspondance** (pas le texte du cadre) ; ce plan ne la touche
    pas.

---

## 11. Critiques traitées (2026-12-12)

Deux critiques indépendantes, pédagogie et fidélité. Arbitrage : le cadre officiel d'abord, puis « rien à l'écran
ne donne la réponse avant la question ». Les deux critiques ne se sont contredites sur aucun point ; la seule
tension (la marque 75 s : la pédagogie veut la corriger, la fidélité la déclasser) se résout en faisant les deux.

**Ce qui a changé.**
- *Réponse à l'écran avant la question (B1).* `bande-constante` : l'`apres` s'arrête à l'observation, le
  glissement passe à l'`apres` de `glisser` ; la question devient « Que deviennent la bande sombre et la bande
  claire ? », trois options de même forme, « toutes deux raccourcissent » restant ouverte ; le retour du leurre
  nomme la confusion (§8.1). `retour-rigidite` : plus aucune phrase « sans ATP… » dans `atp-decroche` ni
  `sans-hydrolyse` ; le cycle ne tourne jusqu'à l'arrêt qu'à la révélation (`run`) ; leurres remplacés par deux
  erreurs franches ; la remarque fausse du §8.2 (« l'`apres` ne résout pas l'énigme ») est retirée.
  `phosphocreatine` : équation dans l'`apres`. `lundsgaard` déplacé avant `phosphocreatine`, options refaites,
  aucun lactate affiché. `bande-claire` devient `bande-sombre` (filaments nommés sur la figure, question de lecture).
  `atp-decroche` devient un pari de prédiction (§8.2, `arr` pour ne dessiner l'ATP qu'à la révélation).
  `tetanos` demande le mécanisme et nomme les régimes après ; `fibre` montre les noyaux ; `calcium` donne aux
  leurres le vocabulaire de la figure ; `type-ii` cache vitesse et fatigue et pose une déduction (marathon) ;
  `recuperation` : figure muette, leurre franchement faux, phrase [S] retirée ; `rappel` : options de même forme.
- *Exactitude (B9).* `trente-secondes` : « sur l'ensemble d'un effort maximal de 30 s », jamais « à 30 s » ; le
  relais strict devient un leurre explicite (B5) ; « voie anaérobie » (B10) ; le 200 m est retiré. `degre` :
  « dans ce modèle ». `rearmer` : l'`apres` relie l'hydrolyse au pivot suivant (cohérence avec `bac-q4`),
  phrase marquée [À VÉRIFIER]. `mesure-h` : leurres 2 ΔL et ΔL / 2, calculés par `mesureH()`. `v-savoir`,
  `consommation`, `stock-atp` : leurre, question et texte d'avant réécrits. `schema-bilan` passe en fin de
  partie 8. `rigidite` ne dit plus « plus tard » ; l'`apres` de `retour-rigidite` explique le relâchement tardif.
  `pivot` : leurre « la myosine avance, l'actine est fixe ».
- *Fidélité au cadre.* Verrou étendu à **toute** citation de sujet ou de corrigé (en-tête, §3.3, §3.4, §6, §7,
  §10 q. 1). Ajouts : `myofilaments` (structure moléculaire des myofilaments, p. 9) et `protocole`
  (`svt-svt 1.2.3` : éprouver une hypothèse, témoin) ; d'où 45 étapes, `rappel` en 23/45. Gabarit 4 : formes
  « définir » et « vrai ou faux » de la Partie I ; légende des deux myofilaments. Gabarit 5 : catégories
  qualitatives, plus aucun seuil en secondes ; 15 s et 75 s « pour aller plus loin ». `type-effort` : « le type
  d'effort choisit la voie », leurre reformulé. Poids : domaine 1 et muscle (1.2) distingués. SM-A : absence citée
  d'après `svt-sma.yaml` l. 88-157 ; ids préfixés partout. Accroches (rigidité, Lundsgaard, myoglobine, 15 s,
  75 s) jamais évaluées (§7). Points « à discuter » retenus : q. 8 (intensité), q. 10 (test `ATP_GLUCOSE`),
  q. 12 (chaleur initiale / retardée), q. 13 (`notions_app`), `bac-q2` sur la description.

**Ce qui n'a pas été suivi, et pourquoi.**
- *Propager la correction de 2024 N et du « 9 sur 10 » dans `docs/bible/04-svt.md` et `01-programme`* : la
  consigne de cette révision interdit de toucher un autre fichier. La correction est notée au §9.3 pour la séance
  qui tient la bible.
- *Mettre à jour `notions_app`* : ne se fait qu'après l'écriture de la leçon (§10 q. 13), et hors de ce fichier.
- *Le leurre « les stimulations sont plus faibles » de `tetanos`* : gardé, comme le proposait la critique, mais il
  reste réfutable par un élève attentif (les traits de stimulation sont de même hauteur). On l'accepte : c'est une
  confusion réelle (intensité et fréquence) que la figure apprend justement à lire.
- *Le pari `lundsgaard` avec « puis l'arrêt »* : adopté, mais **conditionnel**. La seule trace trouvée est [S]
  (§9.1), et les options de repli sont prêtes. On n'affirme pas un fait non relu pour suivre la critique.
- *`consommation` annonce que le glucose « refait l'ATP »* : la critique demandait cette option juste. Elle laisse
  entrevoir `stock-atp`, mais pas sa réponse : savoir que l'ATP est refait ne dit pas s'il est refait assez vite
  pendant un sprint. L'`apres` de `consommation` pose cette question sans y répondre.

**Ce qui reste non vérifié** (rien n'en est affiché) : les quatre sujets et leurs corrigés (verrou) ; « puis
l'arrêt » chez Lundsgaard ; l'énergie gardée dans la tête redressée (`rearmer`) ; la voie dominante d'un effort
intense de durée moyenne ; la remontée de la PCr seulement avec O₂ ; la durée d'un lancer de poids ; « démarre
plus lentement » (`rappel-e1`).
