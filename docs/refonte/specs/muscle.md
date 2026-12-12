# Spec v3 : le muscle strié squelettique, contraction et régénération de l'ATP (`svt/muscle`)

> **Plan d'auteur, format allégé** (43 étapes, 7 gabarits) pour la leçon pilote `/pilote/muscle`, filières
> **SVT et PC**. Suite de `/pilote/respiration-fermentation` (écrite en même temps par une autre séance) : cette
> leçon commence où l'autre s'arrête. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md` §2. Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md).
> Fiche : bible E2 (`docs/bible/04-svt.md` l. 283-373), prérequis E1. Sujets : **aucun transcrit** dans
> `docs/sujets/svt/` ; ceux qu'utilise ce plan ont été lus sur des copies relayées (§9.3), à transcrire avant
> la partie 10 (question 1 du §10).
> L'auteur suit ce plan ; il rédige les textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Toute
> longueur de bande, toute échelle, tout pourcentage, toute courbe est **calculé** par `muscle-outils.js` (§3.4).
> Écrit le 2026-12-12. Aucune critique encore traitée.

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

| Filière | Id | Page | Libellé | Où |
|---|---|---|---|---|
| SVT | `svt-svt 1.2.1` | 9 | Analyser et interpréter les myogrammes ; | partie 2 ; gabarit 1 |
| PC | `svt-pc 1.2.1` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.2` | 9 | Comparer l'état d'une fibre musculaire au repos et au cours d'une contraction ; | partie 4, `rappel` ; `bac-q1` ; gabarit 2 |
| PC | `svt-pc 1.2.2` | 9 | (même libellé) | idem |
| SVT | `svt-svt 1.2.3` | 9 | Appliquer le raisonnement scientifique (formuler un problème, proposer et éprouver / vérifier une hypothèse, proposer un protocole expérimental…) sur des données liées à la contraction musculaire ; | `sans-hydrolyse`, `lundsgaard`, partie 10 ; gabarit 3 |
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
| SVT | `svt-svt 1.2.9` | 9 | Réaliser des schémas du mécanisme de la contraction musculaire. | `legendes`, `cycle-ordre` (M : l'élève complète) ; gabarit 4 |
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
(PC). SM-A : **absent** (`svt-sma.yaml` l. 4 : « ni énergie »).

### 1.2 La frontière avec `respiration-fermentation`

Ce qui est **là-bas** et n'est pas refait ici : glycolyse, cycle de Krebs, chaîne respiratoire, fermentations,
bilans d'ATP, rendement (`1.1.1` à `1.1.10`). Ce que cette leçon en reprend : **une étape de rappel**
(`rappel-e1`, 2 ATP par glucose en fermentation lactique, 38 en respiration, forme des sujets : « 2 + 2 + 34 »,
2024 R PC Doc. 5) et le mot « voie aérobie / anaérobie ». Les nombres de ce rappel sont recopiés dans
`muscle-outils.js` avec un commentaire « aligné sur respiration-fermentation » (les leçons ne partagent pas de
fichier) ; **si l'autre leçon tranche autrement** (bible E1 « À trancher : 38 ou 36 à 38 »), on aligne ici.

### 1.3 Hors périmètre

Le message nerveux et la plaque motrice (1ère Bac ; une phrase « l'excitation libère le Ca²⁺ » suffit, forme du
NB de 2025 R) ; le recrutement des unités motrices ; le rendement mécanique du muscle (prérequis PC de la bible,
**aucune** capacité du cadre ne le demande : enrichissement, non fait) ; les myopathies (dystrophine, dysferline :
leçons de génétique) ; les sous-types IIa / IIx ; toute valeur physiologique absolue (longueur de bande en µm,
fréquence de fusion en Hz, durée en secondes d'une voie) qui n'est pas sourcée (§9.3).

### 1.4 Filières

| | SVT | PC |
|---|---|---|
| Capacités | `1.2.1` à `1.2.9`, `1.3.1` (partie muscle) | mêmes ids, libellés au §1.1 |
| Poids | domaine 1 : 17 % de recouvrement (p. 8) ; examen : 15 % ou 25 %, 3 ou 5 pts (p. 22) ; énergie-muscle dans 9 sujets sur 10 (`01-programme` §3.6) | domaine 1 : 25 % (p. 8) ; examen : un exercice de 5 pts ou la Partie I (p. 19-20) |
| Forme vue | Partie II, exercice de 3 pts : 2019 N (phosphocréatine, sprint), 2025 R (sarcomère, Ca²⁺, ATP), 2026 N (fibres I / II, AICAR) | 2024 R : Partie I, appariement (troponine, ATP, phosphocréatine) ; Exercice 1, 5 pts (endurance, fibres I / II, enzymes) |

Une seule leçon, déclarée pour **SVT et PC**, sans parcours par filière : le contenu est le même.

### 1.5 Avant / après

| L'élève, avant | L'élève, après |
|---|---|
| croit qu'un muscle qui raccourcit a des filaments qui raccourcissent, comme des ressorts | mesure sur deux électronographies que la bande A garde sa longueur, que I et H raccourcissent d'autant que le sarcomère, et l'écrit « glissement des filaments d'actine par rapport aux filaments de myosine » |
| croit que l'ATP sert à se contracter, et qu'un muscle sans énergie devient mou | explique la rigidité cadavérique : la fixation d'un ATP décroche la tête, son hydrolyse la réarme |
| croit que le Ca²⁺ apporte l'énergie | dit que le Ca²⁺, fixé sur la troponine, découvre les sites de l'actine |
| sait (E1) que la respiration rapporte plus que la fermentation | relie trois voies (phosphocréatine, fermentation lactique, respiration) à la durée d'un effort, et sait que la réserve d'ATP ne dure que quelques secondes |
| lit une courbe | nomme secousse, tétanos imparfait, tétanos parfait sur un myogramme et explique la fusion |
| voit des « + » et des « +++ » dans un tableau | compare fibres I et II, en déduit la voie dominante de chacune, puis l'adaptation d'un muscle à un effort, dans la forme des corrigés 2024 R et 2026 N |

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `rigidite`, pari).** « Après la mort, les cellules ne régénèrent plus leur ATP. Les muscles
deviennent-ils mous, raides, ou restent-ils comme avant ? » La révélation : ils deviennent raides, puis se
relâchent plus tard [V] (rigidité cadavérique, §9.1). Trois questions restent ouvertes, en `fort` dans l'`apres` :
**qu'est-ce qui raccourcit dans un muscle ? pourquoi un muscle sans ATP se bloque-t-il au lieu de se relâcher ?
comment un muscle vivant ne manque-t-il jamais d'ATP ?**

**Le retour.** Les questions 1 et 2 à la partie 6 (`retour-rigidite`, après le cycle de la tête de myosine) ; la
question 3 à la partie 8 (`stock-atp`, `phosphocreatine`), rappelée dans `fin`.

Fil rouge : « **les filaments glissent, ils ne raccourcissent pas** », puis « **l'ATP décroche, son hydrolyse
réarme** », puis « **trois robinets d'ATP, trois durées d'effort** ».

---

## 3. La chaîne des idées

1. Ce qu'on sait (E1) : l'hydrolyse de l'ATP en ADP + Pi libère l'énergie que la cellule utilise → 2. un muscle
sans ATP se raidit (énigme) → 3. le myogramme : une stimulation, une secousse (latence, contraction,
relâchement) → 4. deux stimulations rapprochées : les secousses s'additionnent ; plus la fréquence monte, plus
elles fusionnent : tétanos imparfait, puis parfait → 5. le muscle est fait de fibres, chacune une cellule à
plusieurs noyaux, pleine de myofibrilles striées → 6. la myofibrille est une suite de sarcomères : strie Z, bande
claire I (actine seule), bande sombre A (myosine, et actine là où elle chevauche), zone H (myosine seule) → 7. au
cours de la contraction, A garde sa longueur, I et H raccourcissent d'autant que le sarcomère : les filaments
glissent → 8. le moteur : le Ca²⁺ se fixe sur la troponine, les sites de l'actine se découvrent ; la tête de
myosine s'accroche, pivote, tire l'actine vers le centre → 9. la fixation d'un ATP décroche la tête ; son
hydrolyse la réarme ; sans hydrolyse, les têtes décrochées ne tirent plus → 10. retour à l'énigme : sans ATP, les
têtes restent accrochées ; le relâchement vient du retour du Ca²⁺ dans le réticulum → 11. un muscle au travail
dégage de la chaleur et consomme plus de O₂ et de glucose → 12. l'ATP du muscle reste presque constant pendant un
effort bref : la phosphocréatine le régénère, quelques secondes ; la fermentation lactique, puis la respiration
prennent le relais, sans s'arrêter l'une l'autre → 13. la durée de l'effort décide de la voie qui domine ; après
l'effort, la respiration reconstitue les réserves → 14. deux types de fibres, I (lentes, rouges, aérobies,
endurantes) et II (rapides, pâles, anaérobies, vite fatiguées) ; la proportion des deux dit à quel effort un
muscle est adapté → 15. le schéma bilan, partie muscle → 16. le bac.

**Figure-clé : « le sarcomère qui glisse »** (étapes 8 à 19, 12 étapes, scènes `sarcomere` puis `cycle` ; un
changement par étape) : `bande-claire` (le sarcomère dessiné, ses filaments, bandes sans nom) · `legendes`
(l'élève pose six légendes) · `bande-constante` (le sarcomère contracté apparaît sous le relâché ; **pari 1**) ·
`glisser` (même figure, les filaments surlignés un par un) · `mesure-h` (la règle et une seule mesure, ΔL) ·
`degre` (le curseur : l'élève contracte lui-même) · `calcium` (loupe sur un filament d'actine et une tête ;
troponine, tropomyosine) · `pivot` (la tête accrochée pivote) · `atp-decroche` (l'ATP arrive) · `rearmer`
(l'hydrolyse) · `cycle-ordre` (l'élève ordonne quatre temps) · `sans-hydrolyse` (un poison, la tension tombe).
Le pari de l'énigme revient à `retour-rigidite`, celui de `bande-constante` au `rappel` (07 §4.4).

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Le myogramme | Myogramme | 4 |
| 3 | Dans la fibre | Fibre | 3 |
| 4 | Le sarcomère se raccourcit | Sarcomère | 4 |
| 5 | Le moteur moléculaire | Moteur | 6 |
| 6 | Retour à l'énigme | Retour | 3 (dont `rappel`) |
| 7 | Chaleur et consommation | Chaleur | 2 |
| 8 | Régénérer l'ATP | ATP | 7 |
| 9 | Deux types de fibres | Fibres | 4 |
| 10 | Au bac | Bac | 7 |
| 11 | Bilan | Bilan | 1 |

Les titres ne donnent aucune réponse : « Le sarcomère se raccourcit » (constat de l'énoncé de tous les sujets),
pas « Les filaments glissent » ; « Régénérer l'ATP », pas « La phosphocréatine d'abord ».

**43 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite des actions : 1 V · 2 P · 3 Q · 4 P · 5 M · 6 Q · 7 Q · 8 Q · 9 M · 10 P · 11 Q ·
12 Q · 13 M · 14 Q · 15 Q · 16 Q · 17 Q · 18 M · 19 Q · 20 Q · 21 Q · 22 V · 23 Q · 24 Q · 25 P · 26 Q · 27 P ·
28 Q · 29 P · 30 Q · 31 Q · 32 P · 33 Q · 34 Q · 35 M · 36 Q · 37 D+Q · 38 Q · 39 Q · 40 Q · 41 Q · 42 Q · 43 –.
A7 : la plus longue suite sans question, pari ni « Vérifie » est de 1. A6 : aucune option « je ne sais pas ».
**A8 : `rappel` est l'étape 22 sur 43 (51 %)**, fin de la partie 6, entre les deux moitiés (mécanisme, énergie).
**37 étapes à question** : 7 paris de prédiction (`rigidite`, `deux-chocs`, `bande-constante`, `stock-atp`,
`lundsgaard`, `trente-secondes`, `rouge-pale`), 2 « Vérifie » (`v-savoir`, `rappel`), 28 questions à bonne
réponse (dont `bac-q1`, D+Q) ; 5 manipulations (`frequence`, `legendes`, `degre`, `cycle-ordre`,
`schema-bilan`) ; 1 étape sans action (`fin`).

### 3.2 Les scènes : aucune d'un type nouveau

Chaque scène est une **copie adaptée** d'une scène existante (précédent : `transmission-scenes-e.js`,
`genetique-humaine-scenes-b.js`) ; les leçons ne partagent pas de fichier de scène.

| Scène | Copie adaptée de | Ce qui change | Étapes |
|---|---|---|---|
| `myo` (myogramme) | `courbe` de `ondes-periodiques-scenes-c.js` (jeu `bac22r` : cadre d'oscillogramme quadrillé, double flèche de mesure), avec le curseur `live` de `courbe` de `dipole-rc-scenes-b.js` | la trace y(t) devient la tension (ou le raccourcissement) du muscle, calculée par `trace()` (§3.4) ; une seconde ligne, sous le cadre, porte les traits de stimulation ; jeux `secousse`, `deux`, `freq`, `fatigue`, `tension25r` (les deux panneaux de 2025 R Doc. 2) | 3, 4, 5, 6, 32, 38 |
| `fibre` (du muscle au sarcomère) | `zoom` de `meiose-scenes-b.js` (trois cadres, chacun une échelle) | cinq cadres : muscle, faisceau, fibre (noyaux en périphérie), myofibrille, sarcomère ; mode `coupes` : deux coupes transversales (fibres I sombres, II claires), positions d'une graine fixe, comptes calculés | 7, 41 |
| `sarcomere` (**figure-clé**) | `carte` de `transmission-scenes-c.js` (chromosome gradué, curseur, valeurs calculées ; elle-même copie de la règle graduée `rule`) avec le glisser de `rule` (`logarithme-moteur.js`, `drag`) | le chromosome devient un sarcomère : deux stries Z, filaments d'actine ancrés aux Z, filaments de myosine centrés, tous **de longueur fixe** ; un seul paramètre continu `c` (0 relâché → 1 contraction maximale) déplace les Z et l'actine ; la règle mesure A, I, H, L ; mode `cmp` (relâché en haut, contracté en bas, forme de 2025 R Doc. 1 fig. b) ; repères à légender copiés de `schema` (`expression-genetique-scenes-c.js`) | 8 à 13, 22, 36, 37 |
| `cycle` (la tête de myosine) | `transl` de `expression-genetique-scenes-b.js` (le ribosome avance d'un cran le long de l'ARNm, les ARNt arrivent et partent ; paramètre de pas `k`) | l'ARNm devient un filament d'actine (sites de fixation, tropomyosine, troponine) ; le ribosome devient une tête de myosine sur son filament ; l'ARNt qui arrive devient l'ATP, celui qui part devient ADP + Pi ; `k` : 0 armée et détachée, 1 accrochée, 2 pivot (ADP + Pi partent, l'actine avance d'un cran), 3 ATP fixé, tête décrochée, 4 hydrolyse, tête réarmée ; `ca` (sites couverts / découverts), `atp` (ATP disponible), `hyd` (hydrolyse possible), `ord` (repères 1-4 pour la manipulation) | 1, 2, 14 à 21, 39 |
| `reserves` (ATP, phosphocréatine, lactate) | `courbe` de `dipole-rc-scenes-b.js` (courbes calculées qui se tracent, lecture graphique) | trois courbes en « % de la valeur de repos », temps en secondes ; jeux `sprint` (ATP, PCr, lactate), `iodo` (fermentation bloquée), `recup` (PCr après l'effort, avec et sans O₂) ; aucune unité absolue | 25, 26, 27, 31 |
| `voies` (durée de l'effort) | `echelle` de `evolution-spontanee-scenes-a.js` (axe en puissances de 10, marque, curseur) | l'axe des quotients devient l'axe des durées d'effort (1 s à 3 h, logarithmique) ; deux marques sourcées seulement : « réserve de phosphocréatine : environ 15 s » et « voies aérobie et anaérobie à égalité : environ 75 s » ; **pas** de barres de parts (non sourcées, §9.3) ; icônes d'efforts posées par `type-effort` | 29, 30 |
| `table` (tableaux qualitatifs) | `table` de `dosage-scenes-c.js` (cases qui apparaissent dans l'ordre de lecture) | cases à « + / +++ » ; modes `chaleur`, `consommation`, `fibres`, `bac26` (Doc. 1 de 2026 N), `app` (les deux ensembles de 2024 R PC IV) | 23, 24, 33, 34, 40, 42 |
| `bilan` (schéma de synthèse) | `schema` de `expression-genetique-scenes-c.js` (repères numérotés à légender, `ctl:'schema'`) | glucose → fermentation / respiration → ATP ; PCr ↔ ATP ; ATP → contraction (tête de myosine) ; O₂ ; chaleur ; six repères | 28, 35 |
| `end` | `end` de `genetique-humaine-scenes-c.js` | le contenu seulement | 43 |

**`sarcomere`, en détail (la figure-clé).** **Ce qu'elle montre** : un sarcomère horizontal, centré ; stries Z en
traits épais ; actine en traits fins ancrés aux Z ; myosine en traits épais, avec ses têtes ; sous lui, une règle
graduée (copiée de `carte`). **Paramètres** : `c` (0 → 1) ; `lab` (noms A, I, H, Z, au-dessus) ; `rep` (repères
numérotés pour `legendes`, `pl` le nombre placé) ; `cmp` (le second sarcomère, contracté, en dessous, sa propre
règle) ; `mes` (les longueurs lues sur la règle, en graduations, écrites au bout de chaque accolade) ; `hl` (une
bande ou un filament en `k-a`) ; `dl` (l'accolade ΔL, raccourcissement du sarcomère) ; `drag` (le curseur `c`,
manipulation) ; `src` (légende de sujet : « Strie Z », « Bande claire », « Bande sombre », « Zone H »,
« Sarcomère relâché / contracté », mot pour mot de 2025 R Doc. 1) ; `tit`, `sub`. **Ce qu'elle cache jusqu'à la
réponse** : `cmp`, `mes`, `hl`, `dl`. **Exactitude** : aucun filament ne change de longueur à aucune image
(`outils` l'affirme par un test) ; quand `c` augmente, H atteint 0 avant que l'actine ne touche la myosine du
côté opposé ; `c` s'arrête là. **Retiré de la copie** : le pourcentage de recombinés et les noms de gènes de
`carte`. **Unités** : graduations de la règle tant que la question 3 du §10 n'est pas tranchée.

**`cycle`, en détail.** **Exactitude** : la tête ne se décroche qu'à `k:3` (ATP fixé), jamais à l'hydrolyse ;
ADP + Pi partent au pivot (`k:2`) ; sans `ca`, la tête reste en `k:0` (sites couverts) ; sans `atp`, le cycle
s'arrête en `k:2`, tête accrochée (la rigidité) ; sans `hyd`, il s'arrête en `k:3`, tête décrochée. Une seule
tête dessinée, et la mention « une tête parmi des centaines, qui ne travaillent pas en même temps »
[À VÉRIFIER : la source de l'asynchronie ; d'ici là, la mention est retirée]. Lenteur : 1,5 à 2 s par changement
(02 §3.2).

**`myo`, en détail.** Cadre quadrillé ; axe des temps en graduations (pas de ms affichées, §1.3) ; sous le
cadre, la ligne des stimulations. `ph` colore les trois phases de la secousse (latence, contraction,
relâchement) ; `noms` écrit « secousses isolées », « tétanos imparfait », « tétanos parfait » sous chaque tracé
du jeu `freq`. **Caché jusqu'à la réponse** : `ph`, `noms`, la seconde secousse de `deux`.

### 3.3 La notation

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
- **`reserves(t, jeu)`** : ATP, PCr, lactate en % du repos ; ATP maintenu tant que PCr > 0 ; PCr épuisée vers
  `T_PCR = 15` s ([V] Wikipedia *Skeletal muscle*, « for about 15 seconds ») ; lactate qui monte ; jeu `iodo` :
  lactate nul, contractions jusqu'à épuisement de PCr ; jeu `recup` : PCr qui remonte seulement avec O₂.
  Allures, jamais de mmol.
- **`T_EGAL = 75`** s (durée d'un effort maximal où aérobie et anaérobie fournissent autant : [V] Gastin 2001,
  §9.2) ; **`axeDurees`** : graduations logarithmiques de 1 s à 3 h.
- **`ATP_GLUCOSE = { fermentation: 2, respiration: 38, detail: [2, 2, 34] }`** : aligné sur
  `respiration-fermentation` (§1.2).
- **`coupe(graine, pI)`** : une coupe transversale de fibres (polygones sans chevauchement), le type de chaque
  fibre, les comptes et **`pct()`** (arrondi à l'unité, le même partout) ; **`DOC26`** : 55 / 45 et 65 / 35
  (2026 N Doc. 4), `PLUS26` (Doc. 1, « +++ / + »), `TAB24R` (2024 R PC Doc. 1 : 14 / 2,5 / 16 et 20,5 / 5,5 / 4).
- **`MILIEUX`** (gabarit 3) : la table des règles de 2025 R, corrigé RR 32F Q2-Q3 (ATP seul ou Ca²⁺ seul :
  tension nulle ; ATP + Ca²⁺ : tension ; hydrolyse bloquée : tension qui tombe ; Ca²⁺ chélaté : tension qui tombe ;
  myosine seule : faible hydrolyse ; actine seule : aucune ; actine + myosine : complexe actomyosine, forte
  hydrolyse).

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché** = ce que la scène garde ; **Après** = la révélation. Trois
options de même forme ; chaque leurre porte sa conception (nommée au §5). ✓ juste ; ✗ leurre → conception.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ l'hydrolyse de l'ATP en ADP + Pi · ✗ la fixation du dioxygène sur le glucose (respiration prise pour la source directe) · ✗ la synthèse de l'ATP à partir d'ADP + Pi (sens inversé) | `cycle`, `k:0`, sans légende ; texte : « Quelle réaction libère l'énergie qu'une cellule utilise directement ? » | légende « ATP → ADP + Pi + énergie » ; réussi du premier coup : bouton « Passer à l'énigme » ; échec : renvoi à `respiration-fermentation` |
| `rigidite` P | « ils deviennent mous » · « ils deviennent raides » · « ils restent comme avant » | partie « L'énigme » ; scène `cycle` vide (`atp:0`, tête non dessinée), aucun mot « rigidité » ; texte : « Après la mort, les cellules ne régénèrent plus leur ATP. » | « Raides, puis relâchés plus tard » [V] ; fiche [[rigidite|rigidité cadavérique]] ; `apres` : les trois questions du §2 en `fort` |

### Partie 2 : le myogramme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `secousse` Q | ✓ du trait de stimulation au début de la montée · ✗ du trait de stimulation au sommet de la courbe (latence confondue avec contraction) · ✗ du début de la montée au retour à zéro (la secousse entière) | `myo`, jeu `secousse`, une trace, la ligne de stimulation, aucune phase colorée ; texte : [[myogramme]], « Où se lit le temps de latence ? » | `ph:1` : latence, contraction, relâchement colorés et nommés |
| `deux-chocs` P | « la même secousse, une seconde fois » · « une secousse qui part de plus haut, et monte plus haut » · « une secousse plus petite : le muscle est fatigué » | jeu `deux`, la première secousse, un second trait de stimulation pendant le relâchement ; la seconde trace cachée | la seconde trace : elle part du relâchement en cours, le sommet dépasse le premier ; `apres` : « Les secousses s'additionnent. » [V] |
| `frequence` M | curseur de fréquence, `need` : passer par les trois régimes de `regime()` | jeu `freq`, curseur à la plus basse fréquence ; texte : « Augmente la fréquence. Que devient le tracé ? » | les trois régimes défilent ; à l'arrêt sur chacun, rien n'est nommé (les noms sont la réponse de `tetanos`) |
| `tetanos` Q | ✓ (b) tétanos imparfait ; (c) tétanos parfait · ✗ (b) tétanos parfait ; (c) tétanos imparfait (l'ondulation prise pour la marque du parfait) · ✗ (b) secousses isolées ; (c) tétanos imparfait (toute ondulation prise pour des secousses isolées) | trois tracés (a) isolées, (b), (c), `noms:0` ; texte : « (a) montre des secousses isolées. Nomme (b) et (c). » | `noms:1` ; `apres` : « Imparfait : le muscle commence à se relâcher entre deux stimulations ; parfait : il n'en a plus le temps, le plateau est lisse. » [V] |

### Partie 3 : dans la fibre

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `fibre` Q | ✓ une cellule, longue, à plusieurs noyaux · ✗ un faisceau de cellules entouré d'une gaine (fibre et faisceau confondus) · ✗ un filament de protéine, comme l'actine (fibre et myofilament confondus) | `fibre`, cadres 1 et 2 (muscle, faisceau) ; cadres 3 à 5 cachés ; texte : « Une fibre musculaire est… » | cadres 3 à 5 ; fiches [[myofibrille]], [[sarcomere\|sarcomère]] |
| `bande-claire` Q | ✓ de l'actine seule · ✗ de la myosine seule (bande claire et zone H confondues) · ✗ de l'actine et de la myosine (I confondue avec A) | `sarcomere`, `c:0`, filaments dessinés, bandes **non nommées**, accolade sur la bande claire ; texte : « La bande claire contient… » | `lab` sur I ; `hl` actine |
| `legendes` M | `ctl:'schema'`, `need` : 6 repères (strie Z, bande claire, bande sombre, zone H, filament d'actine, filament de myosine) | repères numérotés, légendes à placer ; un indice par repère qui ne donne pas la légende | chaque légende placée s'écrit ; `apres` : « Tu viens de faire le schéma demandé au bac. » |

### Partie 4 : le sarcomère se raccourcit (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `bande-constante` P | **rédigée au §8.1** | `sarcomere`, `c:0`, `lab:1`, règle visible, aucune mesure | `cmp:1`, `mes:1`, `hl:'A'` |
| `glisser` Q | ✓ les filaments gardent leur longueur et glissent les uns sur les autres · ✗ les filaments raccourcissent, chacun un peu (« ressorts ») · ✗ la myosine raccourcit, l'actine non (une seule sorte de filament crue active) | `cmp:1, mes:1`, les deux sarcomères mesurés ; texte : « A ne change pas, I et H raccourcissent. Qu'en déduis-tu sur les filaments ? » | `hl` actine puis myosine, chacun avec sa longueur, identique en haut et en bas ; fiche [[glissement]] |
| `mesure-h` Q | ✓ de ΔL, comme la bande claire · ✗ de ΔL / 2 : chaque côté en prend la moitié (raccourcissement partagé entre les deux demi-sarcomères compté deux fois) · ✗ de 0 : H est dans A, qui ne change pas (H crue partie fixe de A) | `cmp:1`, `dl:1` (ΔL mesuré, nombre calculé), H et I sans mesure ; texte : « Le sarcomère a raccourci de ΔL. De combien la zone H a-t-elle raccourci ? » | `mes` sur H et I ; `apres` : « I = L − A et H = L − 2 × (longueur d'actine) : tant que A et l'actine gardent leur longueur, I et H perdent ΔL. » Leurres calculés par `outils`, distincts (B3) |
| `degre` M | curseur `c` (`drag:1`), `need` : atteindre H = 0 puis revenir au repos | `cmp:0`, `mes:1` en direct ; texte : « Contracte toi-même. Regarde la règle. » | `apres` : « A ne bouge jamais. Quand H vaut 0, l'actine des deux côtés se rejoint : la contraction ne peut aller plus loin. » |

### Partie 5 : le moteur moléculaire

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `calcium` Q | ✓ il se fixe sur la troponine et découvre les sites de l'actine · ✗ il fournit l'énergie de la contraction (Ca²⁺ crû source d'énergie) · ✗ il relie la tête de myosine à l'actine, comme un pont (Ca²⁺ crû lien mécanique) | `cycle`, `ca:0`, `k:0`, tropomyosine sur les sites ; texte : « L'excitation libère le Ca²⁺ du [[reticulum\|réticulum sarcoplasmique]]. À quoi sert-il ? » | `ca:1` : la tropomyosine glisse, les sites apparaissent [V] |
| `pivot` Q | ✓ vers le centre du sarcomère · ✗ vers la strie Z (sens inversé) · ✗ dans un sens ou l'autre, au hasard (orientation des têtes ignorée) | `k:1`, tête accrochée ; la strie Z et le centre nommés de part et d'autre ; texte : « La tête pivote. Où va l'actine ? » | `k:2` : pivot, ADP + Pi partent, l'actine avance d'un cran vers le centre |
| `atp-decroche` Q | **rédigée au §8.2** | `k:2`, tête accrochée, pivotée ; aucun ATP dessiné | `k:3` |
| `rearmer` Q | ✓ à redresser la tête, qui pourra s'accrocher plus loin · ✗ à décrocher la tête de l'actine (fixation et hydrolyse confondues) · ✗ à libérer le Ca²⁺ dans la fibre (ATP et Ca²⁺ confondus) | `k:3`, tête décrochée, ATP fixé ; texte : « La tête hydrolyse son ATP. À quoi sert cette hydrolyse ? » | `k:4` : tête réarmée, ADP + Pi encore fixés ; `apres` : un cycle, un cran |
| `cycle-ordre` M | `ctl:'ordre'` (copie de `schema` : quatre repères à numéroter), `need` : 4 | quatre vignettes du cycle dans le désordre ; texte : « Range les quatre temps du cycle. » | `ord:1` : le cycle rejoué dans l'ordre (`k` 0 → 4) ; `apres` : « Ce cycle est le schéma du mécanisme demandé au bac. » |
| `sans-hydrolyse` Q | ✓ les têtes se décrochent mais ne se réarment plus : la tension tombe · ✗ les têtes restent accrochées : le muscle se raidit (fixation et hydrolyse confondues) · ✗ rien ne change : l'ATP fixé suffit à tirer (hydrolyse crue inutile) | `cycle`, `atp:1, hyd:0` posé dans le texte : « Un poison bloque l'hydrolyse de l'ATP ; l'ATP reste présent. » Aucun nom de molécule (le Salyrgan n'apparaît qu'au bac) | le cycle tourne et s'arrête en `k:3` ; `apres` : « Sans ATP : têtes accrochées, raideur. Sans hydrolyse : têtes décrochées, plus de tension. » (conforme au corrigé 2025 R Q2, « la tension … diminue puis s'annule ») |

### Partie 6 : retour à l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `retour-rigidite` Q | ✓ les têtes restent accrochées : seul un ATP fixé les décroche · ✗ l'ATP sert à se contracter ; sans lui, les têtes se figent en position (ATP crû utile à la contraction seule) · ✗ le Ca²⁺, libéré en masse, contracte le muscle (Ca²⁺ crû source d'énergie) | `cycle`, `atp:0` ; le cycle tourne jusqu'à `k:2` et s'arrête ; texte : « Revenons à l'énigme : pourquoi un muscle sans ATP est-il raide ? » | `fort` : « Les questions 1 et 2 sont résolues. » ; `apres` : la phrase de Wikipedia, traduite (§9.1) |
| `relachement` Q | ✓ le Ca²⁺ retourne dans le réticulum : les sites se recouvrent · ✗ l'ATP vient à manquer : les têtes lâchent (relâchement crû passif par manque d'ATP) · ✗ les filaments d'actine reprennent leur longueur (« ressorts ») | `cycle`, `ca:1` ; texte : « Les stimulations cessent ; le muscle se relâche. Pourquoi ? » | `ca:0` : la tropomyosine recouvre les sites ; `apres` : forme du 2024 R PC IV (c) « Retour des ions Ca²⁺ vers le réticulum sarcoplasmique » |
| `rappel` V (pause) | ✓ la bande sombre garde sa longueur ; la bande claire et la zone H raccourcissent · ✗ les trois raccourcissent d'autant que le sarcomère (« ressorts ») · ✗ la bande sombre raccourcit ; la bande claire garde sa longueur (bandes inversées) | texte de pause : « Mi-parcours, le bon moment pour une pause. » ; scène `sarcomere`, `c:0`, **sans** `cmp`, sans mesure ; « Un sarcomère passe de l'état relâché à l'état contracté. Que deviennent ses bandes ? » | `cmp:1, mes:1` ; `apres` : « C'est le pari du début de la partie 4. » |

### Partie 7 : chaleur et consommation

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `chaleur` Q | ✓ des réactions chimiques qui fournissent l'énergie : une part seulement devient travail · ✗ du frottement des filaments qui glissent (chaleur crue mécanique) · ✗ du sang chaud qui arrive dans le muscle (chaleur crue apportée) | `table`, mode `chaleur` : repos / contraction, « chaleur dégagée : + / +++ », cases de droite vides ; texte : « Un muscle qui travaille s'échauffe. D'où vient la chaleur ? » | cases remplies ; `apres` : « La chaleur accompagne la contraction, qui consomme de l'énergie chimique. » [V] |
| `consommation` Q | ✓ l'énergie de la contraction vient de l'oxydation du glucose · ✗ le muscle stocke O₂ et glucose pour plus tard (consommation prise pour stockage) · ✗ le glucose sert à construire les filaments (matière prise pour énergie) | mode `consommation` : repos / contraction, « O₂ consommé », « glucose consommé », « + / +++ » ; texte : la connaissance du cadre « (consommation de O2 et du glucose…) » | `apres` : « D'où la question : comment ce glucose devient-il de l'ATP assez vite ? » |

### Partie 8 : régénérer l'ATP

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `stock-atp` P | « elle s'effondre en quelques secondes » · « elle reste presque constante » · « elle augmente » (la concentration d'ATP du muscle, pendant un sprint de 10 s) | `reserves`, jeu `sprint`, axes nommés, **aucune courbe** ; texte : « Le muscle consomme l'ATP en quelques secondes. » [V] | courbe d'ATP presque plate ; puis courbe de PCr qui chute ; `apres` : « Quelque chose régénère l'ATP aussi vite qu'il est consommé. » La question 3 de l'énigme reçoit sa réponse en `phosphocreatine` |
| `phosphocreatine` Q | ✓ elle donne son phosphate à l'ADP : un ATP refait sans O₂ · ✗ elle est hydrolysée et sert elle-même à la contraction (PCr crue carburant direct) · ✗ elle stocke le dioxygène dans le muscle (PCr confondue avec la myoglobine) | les deux courbes de `stock-atp` ; tex : PCr + ADP → Cr + ATP ; texte : « Que fait la [[phosphocreatine\|phosphocréatine]] ? » | `apres` : « Elle régénère l'ATP en quelques secondes ; sa réserve s'épuise vers 15 s. » [V] ; `fort` : « La question 3 de l'énigme est résolue. » |
| `lundsgaard` P | « non, aucune » · « oui, sans produire d'acide lactique » · « oui, en produisant de l'acide lactique » (un muscle dont la fermentation est bloquée peut-il encore se contracter ?) | `reserves`, jeu `iodo`, aucune courbe ; tag « 1930 · Lundsgaard » ; texte : il bloque la glycolyse par un poison, le mono-iodoacétate [V] | courbes : PCr qui baisse, lactate nul ; `apres` : « L'énergie venait des liaisons phosphate : la phosphocréatine. » [V] (« des contractions » sans nombre : §9.1) |
| `rappel-e1` Q | ✓ 2 ATP en fermentation lactique, 38 en respiration · ✗ 38 dans les deux cas : seule la vitesse change (rendement confondu avec vitesse) · ✗ 2 ATP en respiration, 38 en fermentation (voies inversées) | `bilan`, repères 1-2 (glucose → fermentation / respiration) ; texte : renvoi « vu dans [respiration-fermentation](/pilote/respiration-fermentation) » | les deux nombres s'écrivent (de `ATP_GLUCOSE`) ; `apres` : « La respiration rapporte plus, mais démarre plus lentement. » [À VÉRIFIER : « démarre plus lentement », source à lire, sinon la phrase part] |
| `trente-secondes` P | **rédigée au §8.3** | `voies`, curseur caché, aucune marque | marque 30 s, puis 75 s, puis 15 s |
| `type-effort` Q | ✓ la phosphocréatine : l'effort dure moins de quelques secondes · ✗ la fermentation lactique : un effort intense fabrique de l'acide lactique (intensité confondue avec durée) · ✗ la respiration : le lanceur respire pendant l'effort (respiration externe et cellulaire confondues) | `voies` avec ses deux marques ; texte : « Un lancer de poids dure environ 2 s. Quelle voie régénère surtout l'ATP ? » [À VÉRIFIER : la durée du lancer ; à défaut, « un saut, qui dure un instant »] | icône posée sur l'axe ; `apres` : « La durée de l'effort, plus que son intensité, choisit la voie. » |
| `recuperation` Q | ✓ à reconstituer la phosphocréatine par la respiration · ✗ à éliminer l'acide lactique, et c'est tout (une seule réserve crue) · ✗ à rien : le muscle ne consomme plus après l'effort (consommation crue liée au mouvement seul) | `reserves`, jeu `recup` : PCr basse à la fin de l'effort ; deux branches cachées (avec O₂, sans O₂) ; texte : « Après un sprint, on respire fort encore une minute. À quoi sert ce O₂ ? » | les deux branches : PCr remonte avec O₂ seulement ; `apres` : « Cette récupération dégage encore de la chaleur. » [S] (§9.2) |

### Partie 9 : deux types de fibres

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `rouge-pale` P | « le muscle rouge » · « le muscle pâle » · « les deux en même temps » (lequel se fatigue le premier ?) | `myo`, jeu `fatigue`, deux cadres vides, « muscle rouge », « muscle pâle » ; texte : des muscles rouges et d'autres plus pâles [V] ; stimulations répétées | traces de `fatigue()` : la pâle décroît vite ; `apres` : « Rouges : fibres de type I ; pâles : type II. » [V] fiche [[myoglobine]] |
| `fibres-tableau` Q | ✓ type I : respiration ; type II : fermentation lactique · ✗ type I : fermentation ; type II : respiration (LDH lue comme marque de la respiration) · ✗ les deux : respiration ; le type II plus lentement (« + » lu comme « moins vite », pas comme « peu ») | `table`, mode `fibres` : mitochondries, myoglobine, capillaires, enzymes du cycle de Krebs, LDH, vitesse, fatigue ; « +++ / + » ; texte : « Quelle voie domine dans chaque type ? » | `apres` : « Comparer, puis déduire : la forme des corrigés. » |
| `type-ii` Q | ✓ rapides, mais vite fatiguées : faites pour les efforts brefs · ✗ faibles et lentes : un muscle à type II est peu utile (« type II = faible ») · ✗ lentes mais endurantes (types I et II inversés) | la table de `fibres-tableau` ; texte : « Un sprinteur a surtout des fibres de type II. Que sont-elles ? » [À VÉRIFIER : la phrase « un sprinteur a surtout… » ; à défaut, « un muscle riche en fibres II »] | `hl` sur la ligne « vitesse de contraction » |
| `schema-bilan` M | `ctl:'schema'`, `need` : 6 repères | `bilan` complet, repères vides | `apres` : « La partie muscle du schéma de synthèse. » (`1.3.1`) |

### Partie 10 : au bac (B6). Voir §6.

### Partie 11 : `fin`

Scène `end` : cinq lignes (les filaments glissent, A constante ; le Ca²⁺ découvre, l'ATP décroche, l'hydrolyse
réarme ; secousse, imparfait, parfait ; trois voies, trois durées ; type I aérobie, type II anaérobie) ; les paris
`rigidite`, `bande-constante`, `stock-atp` rappelés ; renvoi piège par piège (B7) : ressorts → gabarit 2 ;
fixation et hydrolyse confondues → gabarit 3 ; Ca²⁺ énergie → gabarit 4 ; imparfait et parfait → gabarit 1 ;
intensité et durée → gabarit 5 ; type II faible, voies inversées → gabarit 7.

---

## 5. Conceptions erronées → étape et leurre (B5)

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Les filaments se contractent comme des ressorts » | bible E2 | `bande-constante` (pari : « aucune »), `glisser` (✗ 1), `relachement` (✗ 3), `rappel` (✗ 1) |
| « L'ATP sert à contracter ; pour se relâcher, il n'en faut pas » | bible E2 | `rigidite` (pari : « mous »), `retour-rigidite` (✗ 2), `relachement` (✗ 2) |
| « Le calcium fournit l'énergie » | bible E2 | `calcium` (✗ 2), `retour-rigidite` (✗ 3) |
| « Le muscle stocke beaucoup d'ATP » | bible E2 | `stock-atp` (pari : « reste constante » est juste ; « s'effondre » porte la conception inverse : voir §10 q. 6) |
| « Fibres de type II = muscle faible » | bible E2 | `type-ii` (✗ 2) |
| Secousse, tétanos imparfait et parfait confondus | bible E2 (piège de copie) | `tetanos` (✗ 1, ✗ 2) |
| Latence confondue avec la phase de contraction | ajoutée | `secousse` (✗ 1) |
| « Une seconde stimulation donne la même secousse » | ajoutée | `deux-chocs` (pari) |
| Une seule sorte de filament crue active | ajoutée | `glisser` (✗ 2) |
| Raccourcissement partagé compté deux fois (ΔL / 2) ; H crue partie fixe de A | ajoutée | `mesure-h` (✗ 1, ✗ 2) |
| Fibre, faisceau, myofilament confondus | ajoutée | `fibre` (✗ 1, ✗ 2) |
| Bande claire, bande sombre, zone H confondues | ajoutée | `bande-claire` (✗ 1, ✗ 2), `rappel` (✗ 2) |
| Ca²⁺ crû lien mécanique entre têtes et actine | ajoutée | `calcium` (✗ 3) |
| Sens du pivot inversé ou au hasard | ajoutée | `pivot` (✗ 1, ✗ 2) |
| **Fixation et hydrolyse de l'ATP confondues** | ajoutée (piège des documents 2025 R) | `atp-decroche` (✗ 1), `rearmer` (✗ 1), `sans-hydrolyse` (✗ 1) |
| Hydrolyse crue inutile | ajoutée | `sans-hydrolyse` (✗ 2) |
| Chaleur crue mécanique (frottement) ou apportée | ajoutée | `chaleur` (✗ 1, ✗ 2) |
| Consommation prise pour stockage ; matière prise pour énergie | ajoutée | `consommation` (✗ 1, ✗ 2) |
| PCr crue carburant direct ; PCr confondue avec la myoglobine | ajoutée | `phosphocreatine` (✗ 1, ✗ 2) |
| « Sans fermentation, pas de contraction » (acide lactique cru source) | ajoutée (l'obstacle levé par Lundsgaard) | `lundsgaard` (pari) |
| Rendement confondu avec vitesse ; voies inversées | ajoutée | `rappel-e1` (✗ 1, ✗ 2) |
| **Les voies se relaient strictement** (la respiration n'entre qu'après les autres) | ajoutée (Gastin 2001, §9.2) | `trente-secondes` (pari : « autant », retour) |
| Intensité confondue avec durée (« effort intense = acide lactique ») | ajoutée | `type-effort` (✗ 1) |
| Respiration externe et respiration cellulaire confondues | ajoutée | `type-effort` (✗ 2) |
| La consommation de O₂ cesse avec le mouvement | ajoutée | `recuperation` (✗ 2) |
| Muscle rouge et muscle pâle aussi endurants | ajoutée | `rouge-pale` (pari) |
| LDH lue comme marque de la respiration ; « + » lu comme vitesse | ajoutée | `fibres-tableau` (✗ 1, ✗ 2), `bac2-q1` |
| Types I et II inversés | ajoutée | `type-ii` (✗ 3), `bac2-q2` (✗ 2) |
| Comparer sans déduire ; décrire sans conclure | ajoutée (barèmes 2025 R, 2026 N) | `bac-doc` (✗), `bac-q4` |

---

## 6. Au bac (B6)

**Statut** : les trois sujets ci-dessous ont été **lus par moi sur des copies relayées** (en-têtes CNEE),
**non transcrits** dans `docs/sujets/svt/`, sans second lecteur (§9.3). Citations recopiées des images ; points
**imprimés au corrigé**. La partie 10 ne s'écrit qu'après leur transcription (question 1 du §10).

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
  nécessaires à la contraction musculaire. (0,75 pt) ») ; « La ligne de déduction ? » ✓ « Présence de l'ATP et
  son hydrolyse ; présence des ions Ca²⁺ libres » ✗ « Présence de l'ATP seulement : le Ca²⁺ ne fait que déclencher »
  (une condition oubliée) ✗ « Présence du Ca²⁺, qui fournit l'énergie de la tension » (Ca²⁺ énergie).
  **Avant** : les deux panneaux, sans description ; **après** : `apres.html` : la description du corrigé
  (0,5 pt, quatre tirets) puis la déduction (0,25 pt), citées.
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
deux options ont la même valeur est rejeté. Barèmes : ceux des corrigés cités, sinon « indicatif ». Toute valeur
physiologique absolue est absente ou marquée « valeurs d'exercice ».

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `myogramme` | 1-2 | `1.2.1` | fréquences du modèle (§3.4) dans les trois régimes ; un, deux ou trois tracés ; question tirée : nommer le régime, situer la latence, comparer deux amplitudes, expliquer la fusion ; lectures avec quadrillage, tolérance 10-15 % (skill §5). **Forme non vue dans un sujet lu** (§9.3) : marquée « entraînement » | imparfait et parfait confondus ; latence et contraction confondues ; seconde secousse identique ; amplitude crue fixe |
| 2 | `sarcomere-mesure` | 1-2 | `1.2.2`, `1.2.4` | électronographie schématisée, deux états ; barre d'échelle tirée (mesure en cm, valeur en µm, « valeurs d'exercice ») ; `MODELE` mis à l'échelle ; questions : la longueur réelle d'une bande, la bande qui ne change pas, le raccourcissement de H et de I connaissant ΔL ; formulation finale au choix, forme 2025 R Q1 | ressorts ; ΔL / 2 ; H fixe ; multiplier au lieu de diviser par l'échelle ; bandes inversées |
| 3 | `conditions-contraction` | 2 | `1.2.3`, `1.2.4` | milieux tirés dans `MILIEUX` (§3.4) : ATP, Ca²⁺, poison de l'hydrolyse, chélateur du Ca²⁺, actine, myosine ; question : décrire (choisir la ligne), puis déduire la condition ; une fois sur deux, proposer l'hypothèse ou le témoin manquant (`1.2.3`) | fixation et hydrolyse confondues ; Ca²⁺ énergie ; hydrolyse sans actine forte ; une condition oubliée |
| 4 | `cycle-mecanisme` | 1-2 | `1.2.4`, `1.2.9` | (a) ordonner 4 à 6 événements (excitation, Ca²⁺, sites, accrochage, pivot, fixation d'ATP, hydrolyse) ; (b) appariement action / effet, forme 2024 R PC IV, 4 actions tirées parmi 6 ; (c) légender un schéma du cycle (repères) | Ca²⁺ énergie ; fixation et hydrolyse confondues ; ATP crû déclencheur ; PCr crue carburant direct |
| 5 | `voies-atp` | 2 | `1.2.5`, `1.2.7`, `1.2.8`, `1.3.1` | données d'allure (`reserves`) tirées : sprint, fermentation bloquée, récupération avec ou sans O₂ ; ou durée d'effort tirée sur l'axe `voies` (seulement de part et d'autre des marques 15 s et 75 s, avec marge) ; une fois sur quatre, compléter le schéma bilan (repères) | ATP stocké ; intensité et durée confondues ; relais strict ; PCr carburant direct ; consommation de O₂ liée au mouvement seul |
| 6 | `phenomenes` | 1 | `1.2.5`, `1.2.6` | tableau repos / activité tiré parmi des lignes « + / +++ » (O₂, glucose, chaleur, glycogène, lactate selon la voie) ; question : déterminer le phénomène, le relier à la contraction | chaleur mécanique ; consommation prise pour stockage ; matière prise pour énergie |
| 7 | `fibres-types` | 2 | `1.2.8` | tableau I / II (lignes tirées parmi mitochondries, myoglobine, capillaires, SDH, MDH, CS, LDH, vitesse, fatigue) ; coupe générée par `coupe()` (proportion de I tirée entre 30 et 70 %, comptes affichés, pourcentage demandé) ; une seconde coupe « après » (entraînement ou molécule, sans nom, effet tiré : plus de I ou plus de II) ; questions : voie dominante, adaptation à un effort, effet du traitement, **« d'après ces données »** (§9.3, conversion) ; barème des formes 2026 N et 2024 R PC | types inversés ; type II faible ; LDH lue comme respiration ; pourcentage de I lu pour II ; conclusion sans « d'après » |

Aucun gabarit pour l'histoire. Le gabarit 7 ne nomme **aucune** molécule réelle (pas l'AICAR) : les effets réels
d'une molécule ne se tirent pas au sort.

---

## 8. Trois étapes rédigées en exemple

### 8.1 `bande-constante` (le pari de la figure-clé)

```js
{ cle: "bande-constante", beat: 4, scene: "sarcomere", tag: "1954 · deux équipes", sujet: "la bande sombre garde sa longueur",
  set: SA({ c: 0, lab: 1, cmp: 0, mes: 0, hl: null, dl: 0, tit: "Un sarcomère au repos", sub: "bande claire (I) · bande sombre (A) · zone H" }),
  text: ["Voici un sarcomère au repos, ses bandes nommées, une règle dessous.",
    "On le photographie de nouveau, une fois le muscle contracté.",
    { t: "Quelle bande garde sa longueur ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cmp: 1 }, d: 1600 }, { p: { mes: 1 }, d: 900 }, { p: { hl: "A" }, d: 600 }],
    apres: { html: "La bande sombre garde sa longueur ; la bande claire et la zone H raccourcissent. En 1954, deux équipes font cette observation et proposent le [[glissement]] des filaments." },
    ...BET([
    ["la bande sombre, A", `Tu avais vu juste : A mesure ${G.A} graduations dans les deux états. La bande claire et la zone H, elles, raccourcissent.`],
    ["la bande claire, I", `La bande claire passe de ${G.I0} à ${G.I1} graduations : elle raccourcit. C’est la bande sombre qui garde sa longueur.`],
    ["aucune : toutes raccourcissent", `Tu as supposé que tout raccourcit, comme un ressort. La bande sombre garde ${G.A} graduations ; seules la bande claire et la zone H raccourcissent.`]]) } }
```
`G` vient de `sarcomere(0)` et `sarcomere(cContracte)` (`outils`). Avant : le sarcomère relâché, ses noms, la règle
**sans** mesure ; rien ne dit ce que contient chaque bande au-delà de `bande-claire` (actine seule) et des légendes
de `legendes` : l'élève peut raisonner (A est la longueur d'un filament de myosine) ou parier sur des ressorts ; deux
options au moins se défendent (B1). Trois options courtes, de même forme. Le tag dit « 1954 » sans nom ; les noms
(A. Huxley et Niedergerke, H. Huxley et Hanson) vont dans la fiche [[glissement]] (B4). Un seul changement à la
fois dans la révélation : le second sarcomère, puis les mesures, puis le surlignage.

### 8.2 `atp-decroche` (ce que fait l'ATP)

```js
{ cle: "atp-decroche", beat: 5, scene: "cycle", sujet: "la fixation de l’ATP décroche la tête de myosine",
  set: CY({ ca: 1, k: 2, atp: 1, hyd: 1, lab: 1 }),
  text: ["La tête a pivoté : l’actine a avancé d’un cran. Elle reste accrochée.",
    { t: "Que faut-il pour qu’elle lâche l’actine ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { k: 3 }, d: 1800 }],
    ...VF([
    ["qu’un ATP se fixe sur la tête", true,
     "Oui. La fixation d’un ATP décroche la tête ; c’est l’hydrolyse, juste après, qui la redressera."],
    ["que l’ATP fixé soit hydrolysé", false,
     "Tu as confondu la fixation de l’ATP et son hydrolyse. La tête lâche dès que l’ATP se fixe ; l’hydrolyse vient après.",
     "Regarde l’ordre : la tête lâche-t-elle avant ou après que l’ATP soit coupé en ADP + Pi ?"],
    ["que le Ca²⁺ quitte la troponine", false,
     "Le départ du Ca²⁺ recouvre les sites, mais une tête déjà accrochée ne lâche pas pour autant. Il faut un ATP.",
     "Sans ATP, même sans Ca²⁺, que devient une tête accrochée ? Pense à l’énigme."]]),
    apres: { html: "Sans ATP, la tête resterait accrochée : garde cette image pour l’énigme." } } }
```
Avant : `k:2`, la tête pivotée et accrochée, ADP + Pi déjà partis ; **aucun ATP dessiné** près de la tête (il
n'arrive qu'à la révélation) ; la légende ne dit ni « décrochage » ni « fixation ». Les trois options ont 29 à 31
caractères (A5). Le leurre 2 porte la conception que les documents 2025 R rendent coûteuse au bac (§5). L'`apres`
ne résout pas l'énigme : c'est la réponse de `retour-rigidite`.

### 8.3 `trente-secondes` (le relais des voies)

```js
{ cle: "trente-secondes", beat: 8, scene: "voies", sujet: "la durée de l’effort et la voie qui domine",
  set: VO({ cur: 0, m15: 0, m75: 0, ic: null }),
  text: ["Un effort maximal de 30 s : un 200 m couru à fond, par exemple.",
    { t: "D’où vient surtout l’ATP régénéré ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cur: 1 }, d: 900 }, { p: { m75: 1 }, d: 900 }, { p: { m15: 1 }, d: 700 }],
    apres: { html: "Les trois voies travaillent ensemble dès le début. Jusque vers 75 s d’effort maximal, les voies sans dioxygène fournissent la plus grande part ; au-delà, la respiration." },
    ...BET([
    ["surtout des voies sans dioxygène", "Tu avais vu juste : à 30 s, la phosphocréatine et la fermentation lactique fournissent encore l’essentiel. La respiration ne les égale que vers 75 s."],
    ["surtout de la respiration", "La respiration travaille déjà, mais à 30 s elle ne fournit pas encore la moitié : elle n’égale les voies sans dioxygène que vers 75 s d’effort maximal."],
    ["autant de l’une que des autres", "Pas encore : cette égalité n’arrive que vers 75 s d’effort maximal. À 30 s, les voies sans dioxygène fournissent l’essentiel."]]) } }
```
`T_EGAL` (75 s) vient de `outils` ([V] Gastin 2001, §9.2). Avant : l'axe des durées, gradué, **sans** marque ni
curseur. Le « 200 m » est [À VÉRIFIER] (durée d'un 200 m couru à fond, environ 20 à 30 s) : à défaut, le texte dit
seulement « un effort maximal de 30 s ». Le retour n'affirme **pas** laquelle des deux voies anaérobies domine à
30 s (non sourcé, §9.3). Le relais strict (conception du §5) est contredit par l'`apres` : « ensemble dès le
début » ([V] même source : « energy is derived from each of the energy-producing pathways during almost all
exercise activities »).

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
   source lue en entier** avant mise en ligne ; d'ici là, la révélation dit « il se contracte encore ; l'énergie
   vient des liaisons phosphate » et la courbe de lactate n'est pas tracée.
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
  normal muscles is associated with recovery »).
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
  La liste « 2019 N, 2024 N, 2025 N, 2025 R » de la bible E2 et de `01` §7.3 est à corriger (2024 N relève de E1).
- **SVT 2025 N** : lu **seulement dans sa version adaptée** (« SH-NS-32F », candidats en situation de handicap,
  questions transformées en QCM) : <https://tawjih.pro/api/documents/file/bac-2025-svt-option-francais-svt-adapte-normale-sujet-tawjih-pro.pdf>.
  Son Ex. 1 (sarcopénie, apéline) porte surtout sur la mitochondrie (citrate synthase, complexes II et V, O₂,
  ATP), puis la quantité de myosine et la force (35 → 90 UA ; 0,8 → 1 UA). Version normale et corrigé
  (<https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2025-normal-SVT-BIOF.pdf>) **non lus**.
- **Aucun myogramme** dans les six sujets lus (2019 N, 2024 N, 2024 R PC, 2025 N adapté, 2025 R, 2026 N). Le
  myogramme est au cadre (connaissance et `1.2.1`) ; sa forme d'examen n'est pas connue.

**Faits non sourcés.**
- La longueur de la bande A : 1,6 µm (manuels, non lu) ou 1,85 µm (*Sarcomere*, « 1.85 micrometer in mammalian
  skeletal muscle ») : écart non résolu ; la leçon travaille en graduations (§10 q. 3).
- **La conversion de fibres II en fibres I** par l'entraînement ou une molécule : affirmée par les corrigés (2024 R
  PC Q2 « augmentation de la proportion des fibres de type I » ; 2026 N Q3 « conversion des fibres musculaires de
  type II en fibres de type I »). La littérature parle surtout de changements à l'intérieur du type II
  [À VÉRIFIER, source non lue] : la leçon n'enseigne que « d'après ces données » et n'affirme jamais la conversion
  en général (§10 q. 5).
- La part de la phosphocréatine et de la fermentation à 30 s ; toute part chiffrée des trois voies.
- « La respiration démarre plus lentement » (`rappel-e1`) ; « puissantes » pour les fibres II ; le 200 m en 20 à
  30 s ; le lancer de poids en 2 s ; « un sprinteur a surtout des fibres II » ; l'asynchronie des têtes.
- Les mots « chaleur initiale » et « chaleur retardée » des manuels marocains : non lus ; la leçon dit « chaleur
  pendant la contraction » et « chaleur de récupération ».
- Les noms et dates de Ranvier ; la notation « ~ » de Lipmann (bible) : non utilisée ici.
- Le poids exact du sous-domaine 1.2 dans le domaine 1 (le cadre ne le sépare pas de 1.1).

---

## 10. Questions ouvertes (chacune a un défaut : la chaîne le prend)

1. **Transcrire les sujets avant la partie 10 ?** Les trois sujets du §6 ne sont pas dans `docs/sujets/svt/`.
   **Défaut : oui.** Un fichier `docs/sujets/svt/energie-muscle.md` (2025 R Ex. 1, 2026 N Ex. 1, 2024 R PC
   Partie I IV et Ex. 1, 2019 N Ex. 1) avec second lecteur ; les parties 0 à 9 s'écrivent avant, la partie 10
   après.
2. **La rigidité cadavérique comme énigme ?** Une réalité de la mort, factuelle. **Défaut : oui**, ton factuel,
   aucune image de corps, la scène `cycle` seule ; à défaut d'accord, l'énigme devient « un muscle de
   laboratoire privé d'ATP » (même pari, même retour).
3. **Unités du sarcomère.** **Défaut : graduations de la règle**, jusqu'à ce qu'une source tranche entre 1,6 et
   1,85 µm pour la bande A ; le gabarit 2 garde des µm « valeurs d'exercice ».
4. **Le poison sans nom (`sans-hydrolyse`) avant le Salyrgan du bac.** L'étape donne au bac sa réponse de Q2.
   **Défaut : garder l'étape**, sans nommer de molécule : l'exemple commenté sert à montrer la copie, pas à
   découvrir le résultat (même choix que les familles inventées de `genetique-humaine`).
5. **La conversion II → I.** **Défaut : la leçon dit « d'après ces données »** et ne l'affirme jamais en général ;
   le gabarit 7 tire l'effet (plus de I ou plus de II) et demande de lire, pas de savoir.
6. **`stock-atp` : quelle conception le pari affronte-t-il ?** La bible dit « le muscle stocke beaucoup d'ATP » ;
   or l'option juste (« reste presque constante ») peut sembler la confirmer. **Défaut : garder le pari**, et
   poser la conception dans le texte d'avant (« le muscle consomme l'ATP en quelques secondes », [V]) : la surprise
   est que l'ATP ne baisse pas ; le retour de l'option « reste constante » dit « parce qu'il est régénéré, pas parce
   qu'il y en a beaucoup ». Un leurre est ajouté à `phosphocreatine` si la relecture le demande.
7. **Une voie dominante à 30 s entre PCr et fermentation ?** Non sourcé. **Défaut : le pari oppose aérobie et
   anaérobie seulement** (§8.3).
8. **Le myogramme sans forme d'examen connue.** **Défaut : la partie 2 reste** (au cadre, connaissance et
   `1.2.1`) ; le gabarit 1 est marqué « entraînement » jusqu'à ce qu'un sujet à myogramme soit trouvé (sujets
   2015-2018, AlloSchool, à parcourir).
9. **Les lettres A et I.** Aucun sujet lu ne les écrit. **Défaut : la leçon dit « bande sombre (A) » et
   « bande claire (I) »**, les lignes de copie emploient « bande sombre », « bande claire ».
10. **Coenzymes et bilan (38 ou 36).** **Défaut : la leçon n'écrit aucun coenzyme et reprend le nombre de
    `respiration-fermentation`** (38 tant que l'autre leçon n'a pas tranché autrement).
11. **Le Doc. 2 de 2026 N (coupes) redessiné.** Les comptes du document ne sont pas lisibles avec certitude.
    **Défaut : redessin qui garde la seule dominance** (plus de fibres claires chez le jeune athlète), légendé
    « redessiné d'après le document 2 », sans compte affiché.
