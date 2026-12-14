# Spec v3 : génétique des populations, l'équilibre de Hardy-Weinberg (`svt/genetique-populations`)

> **Plan d'auteur, format allégé** (33 étapes, 5 gabarits) pour la leçon pilote `/pilote/genetique-populations`,
> suite de `/pilote/transmission` et `/pilote/genetique-humaine`. Filières **SVT et SM-A** (pas PC). Second
> semestre (carte [`10-premier-semestre.md`](../10-premier-semestre.md) l. 238 et 254). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), `.claude/skills/lecon-pilote/SKILL.md` §2.
> Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md). Fiches : bible **P1** (et P2 pour la suite).
> Sujets : **aucun transcrit** dans `docs/sujets/` ; les deux questions réelles connues le sont par le résumé de
> `docs/bible/sources/verification-svt.md` §6 (voir §6 et §9.3).
> L'auteur suit ce plan ; il rédige les textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Toute
> fréquence, tout effectif, tout arrondi est **calculé** par `genetique-populations-outils.js` (§3.4).
> **Coupe** : cette leçon porte Hardy-Weinberg (`4.1` / `2.2.1-2.2.3`) ; les facteurs de variation et l'espèce
> vont dans une seconde leçon (§1.5, décision 1 du §10).

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

| Filière | Id | Page | Libellé | Où |
|---|---|---|---|---|
| SVT | `svt-svt 4.1.1` | 14 | Déduire les caractéristiques d'une population ; | parties 2 et 3 (population, pool génique, fréquences) |
| SM-A | `svt-sma 2.2.1` | 6 | Déduire les caractéristiques d'une population ; | idem |
| SVT | `svt-svt 4.1.2` | 14 | Appliquer la loi de Hardy-Weinberg dans le cas de la transmission d'un couple d'allèles ; | parties 4 à 8, bac |
| SM-A | `svt-sma 2.2.2` | 6 | Appliquer la loi de Hardy-Weinberg dans le cas de la transmission d'un couple d'allèles | idem (sans point-virgule final dans le cadre) |
| SVT | `svt-svt 4.1.3` | 14 | Calculer les fréquences des génotypes et des phénotypes à travers les générations au sein d'une population. | parties 4 et 5 (`phenotypes`, `yule`, `une-generation`) |
| SM-A | `svt-sma 2.2.3` | 6 | (même libellé) | idem |

Connaissances du cadre (`svt-svt 4.1` p. 14 ; `svt-sma 2.2` p. 6, mêmes mots, puces « ○ » au lieu de « - ») :
« Les critères d'équilibre de la population à partir : - De la notion de population ; - Du pool génique (pool
de gènes) d'une population ; - De la loi de Hardy-Weinberg et son application dans quelques cas de
transmission d'un couple d'allèles. »

**Laissées à la suite (§1.5)** : `svt-svt 4.2.1` (p. 14), « Montrer / mettre en évidence les modes d'action des
facteurs de variation génétique de la population sur sa structure génétique à partir de l'exploitation de
données; », et `svt-sma 2.2.4` (p. 6), « Montrer/mettre en évidence les modes d'action des facteurs de variation
génétique de la population sur sa structure génétique à partir de l'exploitation de données ; » (espaces
différents dans les deux cadres) ; `svt-svt 4.2.2` (p. 14) et `svt-sma 2.2.5` (p. 6), même libellé, « Déduire
l'effet des facteurs de variation génétique de la population sur la structure génétique de la population à
partir de l'exploitation de données. » ; `svt-svt 4.3.1` (p. 14) et `svt-sma 2.2.6` (p. 6), « Déterminer les
critères distinctifs de l'espèce et donner sa définition. » ; connaissances « Les facteurs de variation d'une population : - Les mutations ; - La sélection
naturelle ; - La dérive génétique ; - La migration. », « Les critères caractérisant l'espèce. », « Définition
de l'espèce. ».

### 1.2 Ce que la leçon reprend des leçons voisines

- `transmission` : notation `B//b`, gamètes `½ B/`, phénotype `[B]`, l'échiquier et le produit des
  probabilités ; la scène `rencontre` (l'échiquier F1 × F1), copiée ici (§3.2). L'étape `v-savoir` le vérifie.
- `genetique-humaine` : allèle autosomique récessif, porteur sain hétérozygote, « une maladie rare
  récessive » ; les sujets SVT enchaînent arbre puis Hardy-Weinberg sur la même maladie (2026 N, §6).
- `expression-genetique` (SVT seulement ; rappel de 1ère Bac pour SM-A) : la drépanocytose, HbA et HbS. Le
  sujet SM-A 2026 la reprend : la leçon ne refait pas la cause moléculaire.

### 1.3 Hors périmètre

- **Le test du χ²** : absent des deux cadres (recherche de « χ », « khi », « chi-deux », « ajustement » dans
  `svt-svt.yaml` et `svt-sma.yaml` : aucun résultat ; aucun objectif « test statistique » aux pages 14 et 6).
  Comparer observés et théoriques se fait **classe par classe**, sans seuil ; les gabarits ne tirent que des
  cas nets (§7, décision 12).
- Plus de deux allèles (groupes ABO) : le cadre dit « un couple d'allèles ».
- Les modes d'action de la mutation, de la sélection, de la dérive, de la migration : nommés ici **comme
  conditions** de l'équilibre (connaissance 4.1), traités dans la suite.
- La consanguinité et ses effets sur les fréquences (vue en `genetique-humaine`, étape `garrod`).
- Toute fréquence réelle d'une maladie dans une population : aucune n'est sourcée ici ; l'énigme utilise une
  population d'étude inventée et dite telle (décision 2).

**Non traité en v1, possiblement exigible** (ni « hors périmètre », ni enseigné ici) : Hardy-Weinberg pour un
gène lié au sexe. La connaissance dit « application dans quelques cas de transmission d'un couple d'allèles »
(`svt-svt 4.1` p. 14, `svt-sma 2.2` p. 6), et les mêmes cadres définissent « la transmission d'un couple
d'allèles » par « (cas d'un gène lié au sexe et cas d'un gène non lié au sexe) » (`svt-svt 3.2.1` p. 12,
`svt-sma 1.2.1` p. 5). Aucun sujet connu ne le pose ; décision 6.

### 1.4 Filières

| | SVT | SM-A |
|---|---|---|
| Capacités | `4.1.1-4.1.3` (p. 14) | `2.2.1-2.2.3` (p. 6), même texte |
| Poids à l'examen | tableau de spécification p. 22 : les domaines 2, 3 et 4 (génétique) **ensemble**, « 45% si ces 3 domaines principaux ne figurent pas dans la partie I ; 25% si l'un de ces 3 domaines principaux figure dans la partie I » (total « 45% à 50% », « 9 à 10 pts ») ; le domaine 4 n'a pas de poids propre. (11 % = recouvrement du tableau des contenus, p. 14, pas un poids d'examen.) | tableau de spécification p. 8 : domaine 2 (biométrie + populations), « 50 % si ce domaine ne figure pas dans la partie I ; 25 % si ce domaine figure dans la partie I » (10 pts) |
| Partie I (restitution, 25 %, 5 pts) | « l'un des 6 principaux domaines » (p. 22) : peut porter sur le domaine 4 | « un sous-domaine des deux principaux domaines » (p. 8) : peut porter sur le domaine 2 |
| Forme connue | Partie II : la fin d'un exercice « expression → arbre → Hardy-Weinberg » (2026 N, II-2) | Partie II : exercice drépanocytose et paludisme, test d'équilibre puis facteurs (2026 N, II-3) |
| Prérequis | `transmission`, `genetique-humaine` | idem ; la drépanocytose comme donnée |

Une seule leçon pour les deux filières. **Dans les deux filières**, la Partie I peut porter sur la génétique des
populations (QCM, vrai / faux, « définir ») : les fiches de mots `population`, `pool-genique`, `panmixie` et le
gabarit 5 servent les deux ; aucun item de Partie I réel n'est connu (§9.3).

**Filières exclues, et pourquoi.** PC : `svt-pc.yaml` l. 346, « Absents du document : […] Hardy-Weinberg […] ».
SM-B : aucun cadre SVT n'est listé pour SM-B dans `docs/referentiel/README.md` (seulement `maths-sm.yaml` et
`pc-sm.yaml`).

### 1.5 La coupe, et le squelette de la suite

Le chapitre entier (Hardy-Weinberg, quatre facteurs, espèce) ne tient pas en 35 étapes : Hardy-Weinberg en
prend 33 ici, avec ses deux exemples de bac. La coupe suit les cadres (`4.1` contre `4.2` et `4.3`) et le sujet
SM-A 2026, qui fait d'abord le test d'équilibre (ici), puis l'explication par la mutation et la sélection (la
suite).

**La suite : `/pilote/facteurs-variation`, « Les facteurs de variation et l'espèce »** (nom à confirmer,
décision 11). Filières SVT et SM-A.
- **Capacités** : `svt-svt 4.2.1`, `4.2.2`, `4.3.1` ; `svt-sma 2.2.4`, `2.2.5`, `2.2.6`.
- **Chaîne des parties** : Savoir (un écart à l'équilibre dit qu'une condition manque) → Énigme (Pingelap,
  typhon de 1775, ≈ 20 survivants, 2,7 % puis ≈ 10 % d'achromates [V] bible P2, 02 §5.3 : pari sur la
  fréquence quatre générations plus tard) → la mutation crée un allèle, lentement → la sélection pousse dans un
  sens (la phalène, Tutt 1896, Kettlewell 1953-1956 [V]) → quelle condition manque, d'après des données (les
  b//b qui meurent jeunes, des migrants : `4.2.2` / `2.2.5`, retiré de cette leçon) → la dérive marche au hasard, d'autant plus que N est
  petit (retour à Pingelap : effet fondateur) → la migration mélange deux pools → drépanocytose et paludisme :
  avantage de l'hétérozygote (1954 [V]), d'où l'excès d'hétérozygotes du sujet SM-A 2026 → l'espèce :
  ressemblance, interfécondité, descendance fertile ; le mulet ; Mayr 1942 [V] → Au bac (SM-A 2026 N, II-3,
  questions sur la mutation et la sélection, une fois transcrites) → Bilan.
- **Figure-clé** : les trajectoires de p au fil des générations dans plusieurs populations (copie de
  `generations` de cette leçon, avec des séries tirées d'une graine fixe dans les outils) : serrées quand N est
  grand, éparpillées et fixées quand N est petit ; pari « avec N = 20, combien de populations ont perdu
  l'allèle ? ». Si plusieurs séries tirées comptent comme un type nouveau, décision du propriétaire.
- **Reprend de celle-ci** : les scènes `rencontre`, `effectifs`, `generations` (copiées, pas importées) ; le
  calcul de p, des effectifs théoriques et la comparaison ; les cinq conditions de l'étape `conditions` ; les
  données SM-A 2026 de `outils` (p = 0,81 ; excès d'hétérozygotes) ; l'étape `cachette` (l'allèle récessif
  caché chez les porteurs), point de départ de la sélection contre les a//a.

### 1.6 Ce que l'ancien contenu donne (`content/svt/genetique-populations/`)

**Juste, repris** : le comptage des allèles sur 2N ; p = f(B//B) + ½ f(B//b) ; la preuve p' = p(p + q) = p ;
la remontée q = √f(a//a) **sous l'hypothèse d'équilibre, dite comme telle** (R4) ; l'idée que la quasi-totalité
des allèles a est chez les hétérozygotes ; les leurres des items GP-1, GP-2 et des checkpoints `cp-r1`, `cp-r2`,
`cp-r4` (repris à `compter-alleles`, `racine`, `panmixie`, `rappel`, `cachette`).

**Faux ou non sourcé, non repris** :
- R3 annonce « quatre conditions » et en liste cinq.
- R3 : « Ni une mutation, ni une migration, ni une sélection ne produisent typiquement ce motif » (excès des
  deux homozygotes) : affirmation trop forte (une sélection contre les hétérozygotes ou le mélange de
  sous-populations le produisent aussi). La leçon ne dit pas quelle condition manque à partir du seul motif.
- R5 : la sélection serait « le seul des quatre facteurs qui n'est pas un pur hasard » : la migration ne l'est
  pas non plus.
- R0 : « 1 personne sur 10 000 naît avec un albinisme », « environ 1 personne sur 50 est porteuse », « la
  réponse mesurée » ; R6 : mucoviscidose « 1 sur 2 500 » : aucun de ces chiffres n'a de source.
- Les renvois « chapitre 2 … chapitre 6 » ne correspondent pas aux sections R1 à R5.
- Les escargots 550 / 300 / 150 donnent q = 0,30 = f(B//b) : le leurre « hétérozygotes » retombe sur la bonne
  valeur (B3). La leçon prend 580 / 240 / 180 (§3.4).
- Les médias `comptage-alleles.svg`, `echiquier-gametes.svg` ne sont pas repris (les scènes les remplacent).

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `enigme`).** Dans une population d'étude (inventée, dite telle), une maladie récessive
touche une naissance sur 10 000. Les porteurs sains, A//a, ne se distinguent pas des A//A (dit dans le texte de
l'énigme ; la ligne du tableau qui le montre n'apparaît qu'au dévoilement). Pari : « pour un malade, combien de
porteurs sains ? » (à peu près 1 · à peu près 2 · environ 200). La scène ne tranche pas ;
elle montre ce qu'on ne peut pas compter. **Question ouverte : comment compter ce qu'on ne voit pas ?**

**Le retour (partie 8, `retour`).** Sous l'hypothèse d'équilibre, q = √0,0001 = 0,01 ; 2pq = 0,0198 ; 198
porteurs pour un malade (calculés). La fin rappelle le pari choisi (`ctx.rep("enigme")`, comme `finHTML` de
`genetique-humaine-moteur.js`). `cachette` en tire la raison : 198 allèles a sur 200 sont chez des porteurs.

Fil rouge : « **on compte des allèles, pas des individus** », puis « **l'échiquier de la population : p et q à
la place de ½** », puis « **l'équilibre se teste : observés contre théoriques** ».

---

## 3. La chaîne des idées

1. Ce qu'on sait : B//b × B//b donne ¼ de b//b, parce que chaque gamète vaut ½ → 2. une population : même
espèce, même lieu, interféconde ; son pool génique → 3. fréquence d'un génotype : on compte des individus →
4. fréquence d'un allèle : on compte des exemplaires, sur 2N ; p + q = 1 ; p = f(B//B) + ½ f(B//b) → 5. le pool
fait des gamètes B et b en proportions p et q → 6. l'échiquier de la population : p et q en en-tête à la place de
½ ; q², 2pq, p² ; la somme vaut (p + q)² = 1 → 7. à la génération suivante, p ne bouge pas (Hardy, 1908,
contre l'idée qu'un dominant envahit) ; les phénotypes : [B] = p² + 2pq → 8. une seule génération d'unions au
hasard suffit : les fréquences génotypiques se figent → 9. cela suppose des unions au hasard (panmixie), un
grand effectif, ni mutation, ni migration, ni sélection → 10. tester l'équilibre : p depuis les observés, puis
les théoriques, puis comparer ; l'identité p² + 2pq + q² = 1 ne teste rien ; l'équilibre n'est pas p = q → 11.
quand les porteurs ne se voient pas, on ne peut pas tester : on suppose l'équilibre, on l'écrit, alors
f(a//a) = q² et q = √f(a//a) → 12. 2pq : 198 porteurs pour un malade ; 198 allèles a sur 200 chez les porteurs
→ 13. le bac : la précision demandée par l'énoncé (ici, cinq chiffres après la virgule, SVT 2026 N) ;
effectifs théoriques contre observés.

**Figure-clé : « l'échiquier de la population »** (étapes 7 à 14, 8 étapes, scènes `rencontre` puis
`generations`, une seule population, les escargots d'étude, p = 0,7 ; un changement par dévoilement) :
`gametes-pool` (titre « L'échiquier de la population », sous-titre « génération 0 → génération 1 », posés à
l'ouverture de l'étape ; au dévoilement, les en-têtes ½ de `v-savoir` deviennent 0,7 B/ et 0,3 b/) · `q-carre`
(la case b//b naît ; **pari 1**, §8.1) · `deux-pq` (les deux cases B//b naissent) · `somme` (l'élève touche la
dernière case : B//B naît ; au second temps, la barre se remplit : 0,49 | 0,42 | 0,09) · `yule` (on passe à la
génération suivante : la barre de la génération 1 reste, l'échiquier se vide sous des en-têtes « ? » ; **pari
2**, §8.2 ; le dévoilement écrit 0,7 et 0,3) · `p-prime` (la preuve de ce 0,7 : p' = p) · `phenotypes` (la
barre de la génération 1 passe en deux classes, [B] 0,91, [b] 0,09) · `une-generation` (la scène passe au
graphe des générations ; **pari 3**). **C'est `yule` qui dévoile 0,7 ; `p-prime` en donne la preuve.**

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Une population | Population | 2 |
| 3 | Compter les allèles | Allèles | 2 |
| 4 | L'échiquier de la population | Échiquier | 4 |
| 5 | La génération suivante | Générations | 4 |
| 6 | Les conditions | Conditions | 3 (dont `rappel`) |
| 7 | Tester l'équilibre | Test | 4 |
| 8 | Des malades aux porteurs | Porteurs | 5 |
| 9 | Au bac | Bac | 6 |
| 10 | Bilan | Bilan | 1 |

**33 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Ordre : 1 `v-savoir` V · 2 `enigme` P · 3 `population` Q · 4 `freq-genotypes` Q ·
5 `compter-alleles` Q · 6 `p-par-genotypes` D+Q · 7 `gametes-pool` Q · 8 `q-carre` Q · 9 `deux-pq` Q · 10
`somme` M · 11 `yule` P · 12 `p-prime` D+Q · 13 `phenotypes` Q · 14 `une-generation` P · 15 `panmixie` Q · 16
`conditions` Q · 17 `rappel` V · 18 `tester-geste` Q · 19 `theoriques` D+Q · 20 `comparer` Q · 21
`equilibre-def` Q · 22 `on-ne-voit-pas` Q · 23 `racine` Q · 24 `porteurs` Q · 25 `retour` Q · 26 `cachette` Q ·
27 `bac-geste` Q · 28 `bac-q` D+Q · 29 `bac-2pq` Q · 30 `bac2-p` Q · 31 `bac2-theo` Q · 32 `bac2-conclure` Q ·
33 `fin` –. **A7** : la plus longue suite sans question, pari ni « Vérifie » est 1 (`somme`, M). **A8** :
`rappel` est l'étape 17 sur 33 (52 %), fin de la partie 6, avec le texte de pause. Paris
de prédiction : `enigme`, `yule`, `une-generation` ; `q-carre` est le pari de la figure-clé sous forme de
question. Une seule manipulation (`somme`).

### 3.2 Les scènes (aucun type nouveau)

| Scène | Origine (fichier, nom) | Ce qui change dans la copie | Étapes |
|---|---|---|---|
| `rencontre` | copie de `transmission-scenes-d.js`, scène `rencontre` | les données viennent de `outils` (`ECH.mendel` : ½, ½ ; `ECH.pop` : 0,7, 0,3 ; `ECH.gen1` : en-têtes « ? » puis p' calculé), au lieu de `CAS.f2` ; `wl` écrit le poids des **seules cases remplies** (`fill`) : ¼, ou p², pq, q² ; une case vide n'a ni génotype ni poids ; la barre du bilan est **pondérée** par le poids des cases (et non plus « n cases sur 4 ») et porte trois classes (B//B, B//b, b//b) ou deux ([B], [b]) ; quand les cases sont vides (`yule`, `p-prime`, `phenotypes`), la barre lit ses parts dans `ECH[cas].barre` (la génération précédente) ; `hd` 0 écrit « ? » à la place des en-têtes ; `tag` = le sous-titre (« génération 0 → génération 1 », « génération 1 → génération 2 ») | 1, 7-13, 15 |
| `effectifs` | copie de `meiose-scenes-b.js`, scène `table` | lignes = génotypes (3, plus le total) ou classes (`enigme` : 2, puis 3 au dévoilement) ; colonnes nommées par `cols` (effectif, exemplaires de B, exemplaires de b, fréquence, observé, théorique ; populations A, B, C à `equilibre-def`) ; `vis` dévoile colonne par colonne, `rows` ligne par ligne ; `hot` encadre une ligne (le `hot` de `table`) ; `src` : une ligne de source (« population d'étude, inventée » ou la référence d'un sujet) ; tout nombre lu dans `TAB[...]` de `outils` | 2-6, 16-32 |
| `generations` | copie de `meiose-scenes-b.js`, scène `adn` | abscisse : générations 0 à 10 ; ordonnée : fréquence de 0 à 1, lignes de repère calculées ; paliers dévoilés de gauche à droite (`seg`, comme `adn`) ; deux séries possibles (f(b//b), p) ; `val` 0 cache la valeur écrite sur le palier (comme `lab2` de `adn`) ; `hl` surligne la marche entre la génération 0 et la 1 (comme `hlG`) | 14 |
| `end` | copie de `genetique-humaine-scenes-c.js`, scène `end` | les cinq lignes de `FIN` | 33 |

**Représentations de la bible non retenues comme type nouveau** (décisions 4 et 5) : le carré p², 2pq, q² à
curseur (une option `prop` de `rencontre`, cases proportionnelles à p et q, est possible mais non retenue en
v1) ; la simulation d'urne stochastique (remplacée par `generations`, calculé, sans hasard) ; les
trajectoires de dérive (suite, §1.5).

**`rencontre`, ce qu'elle cache jusqu'à la réponse** : les génotypes et le poids d'une case non remplie
(`fill` ; `wl` 1 n'écrit rien dans une case vide : au dévoilement de `q-carre`, seul 0,09 s'écrit, et 0,21 reste
caché jusqu'à `deux-pq`), les poids (`wl` 0), la barre (`phe` 0), les en-têtes de la génération suivante (`hd`
0). **Titres** : à `v-savoir`, « Échiquier de croisement », « B//b × B//b » ; dès l'ouverture de `gametes-pool`
(avant la question, puisque son texte dit « toute la population »), « L'échiquier de la population »,
« génération 0 → génération 1 » ; à `yule`, « génération 1 → génération 2 » ; à `panmixie`, de nouveau
« génération 0 → génération 1 ». Aucun sous-titre ne décrit la manière dont les gamètes s'unissent (ce serait
la réponse de `panmixie`). **`effectifs`** : toute colonne hors `vis`, toute ligne hors `rows`, tout « écart ». **`generations`** :
les paliers après `seg`, les valeurs (`val`). À vérifier sur capture à 390 px : 4 colonnes de `effectifs` avec
des nombres à cinq décimales (bac) ; au-delà, deux colonnes seulement par étape.

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| génotypes, phénotypes | `B//B`, `B//b`, `b//b` ; `[B]`, `[b]` | corrigés 2022 N, 2024 N (spec `genetique-humaine` §3.3) |
| fréquences alléliques | f(B) = p, f(b) = q | bible P1 ; **à vérifier** sur un corrigé (« f(A) = p » ou « p » seul) |
| fréquences génotypiques | f(B//B), f(B//b), f(b//b) ; à l'équilibre p², 2pq, q² | bible P1 ; écriture des corrigés **à vérifier** |
| effectifs | « effectifs observés », « effectifs théoriques » | résumé SM-A 2026 (`verification-svt.md` §6) ; **à vérifier** sur le sujet |
| allèles de la drépanocytose | HbA, HbS ; génotypes HbA//HbS, etc. | résumé SM-A 2026 ; **à vérifier** (`A//S` ? `HbA/HbS` ?) |

Lettres : escargots **B/b** (brune dominante, claire récessive), énigme **A/a** ; sujets : celles de leurs énoncés.

### 3.4 Les nombres (`genetique-populations-outils.js`)

Données, toutes inventées et dites « population d'étude » sauf les sujets :
- `ESC` : 580 B//B, 240 B//b, 180 b//b ; N = 1 000 → p = 1 400 / 2 000 = 0,7 ; q = 0,3 ; f(B//b) = 0,24 ; f(b//b) =
  0,18 ; théoriques 490 / 420 / 90. Leurres calculés : 0,18 (génotype), 0,6 (÷ N), 0,42 (hétérozygote entier) ;
  aucun ne vaut 0,3. Leurres de `freq-genotypes` : 0,33 (un tiers), 240 (l'effectif). Écart net : 240
  hétérozygotes contre 420.
- `ECH.gen1` : en-têtes « ? » (puis 0,7 ; 0,3 au dévoilement de `yule`), cases vides, `barre` = 0,49 / 0,42 / 0,09.
- `RAP` (rappel) : 36 / 48 / 16 (N = 100), p = 0,6 ; population à l'équilibre (0,36 ; 0,48 ; 0,16).
- `UNE` : 80 % B//B, 20 % b//b, aucun B//b ; p = 0,8, q = 0,2 → génération 1 : 0,64 / 0,32 / 0,04, puis constante.
  Aucun de ces nombres n'a servi aux escargots (0,09 n'y apparaît pas).
- `EQ` (`equilibre-def`) : A 0,81 / 0,18 / 0,01 (p = 0,9, à l'équilibre) ; B 0,40 / 0,20 / 0,40 (p = 0,5, p² = 0,25 ≠
  0,40) ; C 0,33 / 0,34 / 0,33 (p = 0,5, p² = 0,25 ≠ 0,33).
- `ENIG` : f(a//a) = 1 / 10 000 ; q = 0,01 ; p = 0,99 ; 2pq = 0,0198 ; porteurs par malade 2pq / q² = 198 ; sur
  10 000 naissances, 2 allèles a chez le malade, 198 chez les porteurs : 198 sur 200 (= p = 0,99).
- `SV26` (SVT 2026 N, II-2) : f = 1 / 20 000 = 0,00005 ; q = √0,00005 = 0,0070710… → **0,00707** ; p = **0,99293** ;
  2pq = 0,0140400… (depuis les valeurs arrondies) ou 0,0140421… (valeurs entières) → **0,01404** dans les deux
  cas. Leurres : 1 − q² = 0,99995 ; 0,9929 (quatre chiffres) ; pq = 0,00702 ; 2q = 0,01414.
- `SM26` (SM-A 2026 N, II-3) : observés 3 200 / 1 700 / 100 (N = 5 000) → p = (6 400 + 1 700) / 10 000 = **0,81**
  (vérifié), q = 0,19 ; théoriques bruts 3 280,5 / 1 539 / 180,5 ; affichés **3 280 / 1 539 / 181** (somme 5 000).
  Seul 1 539 est exact sans règle d'arrondi : c'est lui que demande `bac2-theo`. Leurres : 0,64 (3 200 / 5 000) ;
  0,98 (hétérozygotes comptés entiers) ; 950 (q × N) ; 1 700 (l'observé recopié).

**Règle d'arrondi.**
- Fréquences d'un sujet : **la précision que demande l'énoncé**, zéros compris (« 0,00707 », jamais « 7,07 ×
  10⁻³ ») ; ici, cinq chiffres après la virgule, consigne du seul sujet SVT 2026 N, II-2 (`verification-svt.md`
  l. 204) ; le sujet SM-A 2026 N, II-3 donne p = 0,81 sans cette consigne. Ce n'est pas une règle générale du bac.
  `arr(x, k) = Math.round(x × 10^k) / 10^k`, affiché par `fr(x, k)`. Chaque valeur est arrondie **une fois**, à
  l'affichage ; le calcul suivant part de la valeur affichée (c'est ce que fait une copie). Un tirage d'exercice
  n'est gardé que si les deux chemins (valeur affichée, valeur entière) donnent le même résultat à k chiffres :
  la correction n'a jamais à choisir.
- Fréquences de la leçon (populations d'étude) : valeurs exactes à quatre décimales au plus, écrites sans zéro
  final.
- Effectifs théoriques : à l'unité, au plus proche ; si la somme diffère de N, l'écart va à la classe la plus
  nombreuse. Cette règle reproduit 3 280 / 1 539 / 181 ; **elle n'est pas lue sur le corrigé RA 36F** (§9.3). Les
  gabarits ne tirent aucun effectif théorique en ,5.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché** = ce que la scène garde ; **Après** = la révélation. ✓ juste ;
✗ leurre → conception (nommée au §5).

### Parties 0 à 3 : savoir, énigme, population, allèles

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ ¼ · ✗ ½ (raisonner sur un seul parent) · ✗ ¾ (la part des [B] prise pour celle des b//b) | `rencontre`, `ECH.mendel`, en-têtes ½ B/, ½ b/, cases vides ; « Deux parents B//b : quelle fraction de leurs enfants est b//b ? » | `fill` 4, `wl` : ¼ par case ; `apres` : « chaque gamète vaut ½ : ½ × ½ = ¼ » |
| `enigme` P | « à peu près 1 : porteurs et malades sont aussi rares » · « à peu près 2 : chaque malade a deux parents porteurs » · « environ 200 : un porteur, c'est fréquent ; un malade, c'est rare » | partie « L'énigme » ; texte : « les porteurs sains A//a ne se distinguent pas des A//A » ; `effectifs`, `TAB.enig`, **deux lignes** : « malades (a//a) : 1 sur 10 000 », « sains : 9 999 » ; `src` « population d'étude, inventée » | ligne ajoutée : « sains : A//A ou A//a ? on ne les distingue pas » ; retour commun : « Garde ce pari : la partie "Des malades aux porteurs" le tranche. » ; `apres` en `fort` : la question ouverte du §2. **La ligne ajoutée disparaît à l'étape suivante** (`TAB.enig` revient à deux lignes partout où il reparaît avant un dévoilement) |
| `population` Q | ✓ « Les escargots d'une espèce, dans une vallée, qui s'y croisent librement » · ✗ « Les escargots d'une espèce, dans une vallée coupée par un fleuve infranchissable » (même espèce, même lieu, mais qui ne se rencontrent pas : interfécondité oubliée) · ✗ « Les escargots de deux espèces voisines, mêlés dans une même vallée » (même lieu, rencontre, mais deux espèces) | `effectifs`, cadre vide, titre « Une population ? » ; « Laquelle de ces trois est une population ? » | fiches [[population]], [[pool-genique]] ; définitions **à caler** sur un corrigé (§9.3). Chaque option a deux critères justes sur trois : la plus complète ne se repère pas à sa forme |
| `freq-genotypes` Q | ✓ 0,24 · ✗ 0,33 (« trois génotypes, un tiers chacun ») · ✗ 240 (l'effectif pris pour une fréquence) | `TAB.esc`, colonne « effectif » (580, 240, 180, total 1 000) ; « on a déterminé le génotype de chacun par des croisements-tests » ; « f(B//b) ? » | colonne « fréquence » : 0,58 ; 0,24 ; 0,18 |
| `compter-alleles` Q | ✓ 0,3 · ✗ 0,18 (la fréquence de b//b prise pour celle de b) · ✗ 0,6 (600 exemplaires divisés par N et non 2N) ; trois nombres seuls | même tableau, fréquences visibles ; « Chaque escargot porte deux exemplaires du gène. Fréquence de l'allèle b ? » | colonnes « exemplaires de b » (360, 240, 0 ; 600 sur 2 000) ; `apres` : la lettre **q** est nommée ici : q = 0,3 ; p = 0,7 ; p + q = 1 ; fiches [[frequence-allelique]], [[frequence-genotypique]] |
| `p-par-genotypes` D+Q | **D** : (1) p = (2 × 580 + 240) / 2 000 = 0,7. **Q** « Avec les fréquences seulement, quelle formule donne p ? » ✓ f(B//B) + ½ f(B//b) · ✗ f(B//B) + f(B//b) (hétérozygote compté entier) · ✗ f(B//B) (homozygotes seuls) ; trois formules sans résultat | la ligne D ; colonne « fréquence » | `apres.tex` : p = f(B//B) + ½ f(B//b) = 0,58 + 0,12 = 0,7. Un élève qui évalue les trois formules (0,7 ; 0,82 ; 0,58) et retrouve 0,7 a fait le calcul : c'est permis |

### Partie 4 : l'échiquier de la population (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `gametes-pool` Q | ✓ 0,3 : chaque escargot donne ses deux exemplaires à parts égales · ✗ 0,18 : seuls les b//b font des gamètes b · ✗ 0,5 : un gamète sur deux, comme chez un B//b | `rencontre`, `ECH.mendel` laissé par `v-savoir`, mais titre et sous-titre déjà passés à « L'échiquier de la population », « génération 0 → génération 1 » (§3.2) ; « Toute la population produit des gamètes. Quelle part porte b ? » | en-têtes ½ → 0,7 B/ et 0,3 b/ (le seul changement du dévoilement) ; `apres` : « le pool génique fait des gamètes en proportions p et q » |
| `q-carre` Q (pari 1) | **rédigée au §8.1** | en-têtes p, q ; cases vides, sans génotype ni poids | case b//b et son poids 0,09 (`wl` 1 n'écrit que les cases remplies) |
| `deux-pq` Q | ✓ 0,42 : deux cases, 0,7 × 0,3 chacune · ✗ 0,21 (une seule case pq) · ✗ 0,5 (la moitié, comme B//b × B//b) | la case b//b remplie, seule pesée ; « Fraction de B//b ? » | les deux cases B//b, poids 0,21 chacune ; `apres.tex` : 2pq |
| `somme` M | `man` 1, `need` 1 : l'élève touche la dernière case | trois cases remplies, B//B vide ; « Touche la case qui manque. » | temps 1 : B//B, 0,49 ; temps 2 : `phe` 1, barre 0,49 / 0,42 / 0,09 ; `apres.tex` : p² + 2pq + q² = (p + q)² = 1 ; fiche [[loi-hardy-weinberg]] |

### Partie 5 : la génération suivante

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `yule` P (pari 2) | **rédigée au §8.2** | `ECH.gen1` : la barre de la génération 1 (0,49 / 0,42 / 0,09) reste ; l'échiquier, vide, attend les gamètes de la génération 1 sous des en-têtes « ? » (`hd` 0) ; sous-titre « génération 1 → génération 2 » | `hd` 1 : 0,7 ; 0,3 (c'est `yule` qui dévoile 0,7) ; Punnett, Hardy, Weinberg en `apres` |
| `p-prime` D+Q | **D** : (1) p' = f(B//B) + ½ f(B//b). **Q** « Ligne 2 ? » ✓ p' = p² + ½ × 2pq · ✗ p' = p² + 2pq (hétérozygote entier) · ✗ p' = p² (seuls les B//B donnent B) | la ligne 1 ; en-têtes 0,7 ; 0,3 ; la barre | `apres.tex` : p' = p² + pq = p(p + q) = p, car p + q = 1 : la preuve du 0,7 dévoilé à `yule` |
| `phenotypes` Q | ✓ 0,91 : B//B et B//b · ✗ 0,7 (la fréquence de l'allèle B prise pour celle de [B]) · ✗ 0,49 (les hétérozygotes oubliés) | la barre de la génération 1 en trois classes ; « B est dominant. Parmi les descendants de la génération 1, quelle fraction est [B] ? » | la barre passe en deux classes : [B] 0,91, [b] 0,09 (le seul changement) |
| `une-generation` P (pari 3) | « 0,2, puis 0,2 : sans hétérozygotes, rien ne change » · « 0,04 dès la génération 1, puis 0,04 : q × q dès les premières unions » · « elle baisse un peu à chaque génération : b, récessif, s'efface » | `generations`, `UNE` : génération 0 seulement (palier f(b//b) = 0,2) ; « Une autre population d'étude : 80 % B//B, 20 % b//b, unions au hasard. f(b//b) à la génération 1 ? à la génération 10 ? » | `seg` 0 → 10, `hl` la marche 0,2 → 0,04, `val` 1 ; `apres` : « une génération d'unions au hasard suffit : les fréquences génotypiques ne bougent plus ; c'est l'équilibre » |

### Partie 6 : les conditions (pause)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `panmixie` Q | ✓ « que les couples se forment sans choix » · ✗ « que l'allèle B soit dominant sur b » (une condition inventée : la dominance) · ✗ « que p et q aient la même valeur » (équilibre = p = q) | `rencontre`, `ECH.pop`, quatre cases remplies, case b//b `cls` ; sous-titre « génération 0 → génération 1 » (aucun « au hasard » à l'écran) ; « Écrire f(b//b) = q × q suppose… » | fiche [[panmixie]] : « les unions se font au hasard, dans tout le pool » |
| `conditions` Q | ✓ « chaque génotype laisse autant de descendants » · ✗ « les unions se font au hasard, sans choix » (sélection confondue avec la panmixie) · ✗ « aucun nouvel allèle n'apparaît » (sélection confondue avec l'absence de mutation) | `effectifs` vide ; le texte **donne** les cinq conditions : « Hardy-Weinberg suppose : une très grande population ; des unions au hasard ; ni mutation, ni migration, ni sélection. » ; « Que veut dire « ni sélection » ? » | `apres` : le sens de chaque condition en une ligne ; « ce qui arrive quand l'une manque : la leçon suivante ». Restitution des « critères d'équilibre » (connaissance `4.1` / `2.2`) : aucun cas à diagnostiquer, qui relèverait de `4.2.2` / `2.2.5` |
| `rappel` V | ✓ 0,6 · ✗ 0,36 (génotype pris pour allèle) · ✗ 0,84 (hétérozygote compté entier) | texte de pause : « mi-parcours, le bon moment pour une pause » ; `TAB.rap` : 36, 48, 16 ; « p ? » | `apres` : (72 + 48) / 200 |

### Partie 7 : tester l'équilibre

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `tester-geste` Q | ✓ calculer p et q à partir des effectifs observés · ✗ vérifier que p + q = 1 · ✗ supposer f(b//b) = q² et en tirer q (supposer ce qu'on teste) | `TAB.esc`, colonne « observé » ; « Les escargots sont-ils à l'équilibre ? Premier geste ? » | `apres` : les trois temps (p ; théoriques ; comparer) |
| `theoriques` D+Q | **D** : (1) p = 0,7, q = 0,3 ; (2) B//B : 1 000 × 0,49 = 490. **Q** « B//b ? » ✓ 420 · ✗ 210 (une case pq) · ✗ 240 (l'observé recopié) | les deux lignes | colonne « théorique » : 490, 420, 90 |
| `comparer` Q | **rédigée au §8.3** | observés et théoriques côte à côte, sans écart | `hot` sur les trois lignes |
| `equilibre-def` Q | « Laquelle de ces trois populations est à l'équilibre ? » ✓ « A : 0,81 ; 0,18 ; 0,01 » · ✗ « B : 0,40 ; 0,20 ; 0,40 » (p = q = 0,5 pris pour l'équilibre) · ✗ « C : 0,33 ; 0,34 ; 0,33 » (« équilibre = trois génotypes à parts égales » ; p = 0,5) ; trois triplets de même forme. Indice : « Calcule p, puis p², pour chacune. » | `effectifs`, `TAB.eq` : trois populations en colonnes (fréquences de B//B, B//b, b//b), sans p | ligne p (0,9 ; 0,5 ; 0,5), puis ligne p² attendu (0,81 ; 0,25 ; 0,25) ; fiche [[equilibre]]. Placée après le test, qu'elle applique |

### Partie 8 : des malades aux porteurs

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `on-ne-voit-pas` Q | « Escargots : on a pu tester. Malades : que faire pour trouver q ? » ✓ « Supposer l'équilibre, et l'écrire » · ✗ « Tester l'équilibre, comme pour les escargots » (tester sans les porteurs : impossible) · ✗ « Prendre q = 1/10 000, la part des malades » (malades pris pour l'allèle) | `TAB.enig` **à ses deux lignes d'origine** (malades, sains) ; texte : « Chez les escargots, chaque génotype était connu : on a calculé p, puis testé. Ici, on ne connaît que les malades. » | ligne « sains : A//A ou A//a ? on ne les distingue pas » ; `apres` en `fort` : « Pour tester, il faudrait compter les porteurs. On suppose donc l'équilibre, on l'écrit, et f(a//a) = q². Chez les escargots, le supposer aurait été supposer ce qu'on voulait tester (`tester-geste`). » |
| `racine` Q | ✓ q = 0,01 · ✗ q = 0,0001 (la fréquence des malades prise pour q) · ✗ q = 0,00005 (divisée par deux, comme pour un hétérozygote) | ligne « f(a//a) = 0,0001 » | ligne q ; `apres.tex` : q = √f(a//a) |
| `porteurs` Q | ✓ 0,0198 · ✗ 0,0001 (q² pris pour les porteurs) · ✗ 0,0099 (une seule case pq) | lignes q = 0,01, p = 0,99 | ligne f(A//a) = 2pq |
| `retour` Q | ✓ 198 · ✗ 2 (deux parents porteurs par malade) · ✗ 99 (pq divisé par q²) | les trois lignes ; « Pour un malade, combien de porteurs ? » ; « Rappelle-toi ton pari de l'énigme. » | `apres` : 0,0198 / 0,0001 = 198 |
| `cachette` Q | ✓ « 198 sur 200 : chez les porteurs » · ✗ « 2 sur 3 : chez les malades » (« un malade a deux a, un porteur un seul » : les effectifs oubliés) · ✗ « 1 sur 2 : chez les malades » (moitié-moitié) ; trois options chiffrées | « Sur 10 000 naissances : 1 malade, 198 porteurs. Où sont surtout les allèles a, et quelle part en ont-ils ? » | `apres` : 2 chez le malade, 198 chez les porteurs : 198 sur 200 ; « un allèle récessif rare se cache chez les porteurs ; la sélection agit-elle ? la leçon suivante » |

### Partie 9 : au bac (B6). Voir §6.

### Partie 10 : `fin`

Scène `end` : cinq lignes (un allèle se compte sur 2N ; l'échiquier de la population : p et q en en-tête ;
une génération suffit, p ne bouge pas ; tester : observés contre théoriques ; malades → q → porteurs, sous
l'hypothèse d'équilibre). Les paris `enigme`, `yule`, `une-generation` rappelés (`ctx.rep`). Renvoi piège par
piège (B7) : génotype pris pour allèle → gabarit 1 ; identité prise pour un test → gabarit 2 ; q² pris pour
les porteurs, précision non tenue → gabarit 3 ; dominant qui envahit, équilibre lent → gabarit 4 ; conditions
confondues → gabarit 5.

---

## 5. Conceptions erronées → étape et leurre (B5)

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Fréquence d'un allèle = fréquence d'un génotype » | bible P1 ; items `frequence-allelique-vs-genotypique` | `compter-alleles` (✗ 0,18), `q-carre` (✗ 0,3), `racine` (✗ 0,0001), `on-ne-voit-pas` (✗ 3), `rappel` (✗ 0,36), `bac2-p` (✗ 0,64), `bac-geste` (✗ 2) |
| Un hétérozygote compté pour un exemplaire entier | items (GP-1, `cp-r1`) | `p-par-genotypes` (✗ f(B//B) + f(B//b)), `p-prime` (✗ p² + 2pq), `rappel` (✗ 0,84), `bac2-p` (✗ 0,98) |
| Diviser par N au lieu de 2N | items GP-1 | `compter-alleles` (✗ 0,6) |
| Un effectif pris pour une fréquence | ajoutée | `freq-genotypes` (✗ 240) |
| L'échiquier de Mendel (½, ¼) appliqué à une population | ajoutée | `gametes-pool` (✗ 0,5), `q-carre` (✗ 0,25), `deux-pq` (✗ 0,5) |
| Une seule case pq pour les hétérozygotes | ajoutée | `deux-pq` (✗ 0,21), `theoriques` (✗ 210), `porteurs` (✗ 0,0099), `bac-2pq` (✗ 0,00702) |
| « Un allèle dominant devient forcément plus fréquent » | bible P1 ; Yule 1902 | `yule` (pari, option 1) |
| « Équilibre veut dire p = q = 0,5 » | bible P1 | `yule` (pari, option 3), `panmixie` (✗ 3), `comparer` (✗ 3), `equilibre-def` (✗ B), `bac2-conclure` (✗ 3) |
| « Trois génotypes, donc un tiers chacun » ; « équilibre = trois génotypes à parts égales » | ajoutée | `freq-genotypes` (✗ 0,33), `equilibre-def` (✗ C) |
| « Un allèle récessif rare disparaît vite » ; « l'équilibre s'installe lentement » | bible P1 ; items `allele-recessif-condamne` | `une-generation` (pari, option 3) |
| « Rien ne change tant que les génotypes ne se mélangent pas » (la génération suivante garde les fréquences génotypiques) | ajoutée | `une-generation` (pari, option 1) |
| La fréquence de [B] prise pour p, ou pour p² seul | bible P1 (piège de copie) | `phenotypes` (✗ 0,7, ✗ 0,49) |
| « q² est la fréquence des porteurs » | bible P1 | `porteurs` (✗ 0,0001) |
| « p² + 2pq + q² = 1 (ou p + q = 1) prouve l'équilibre » ; « la formule s'applique toujours » | items `conditions-hw-mal-maniees` | `tester-geste` (✗ 2), `comparer` (✗ 2), `bac2-conclure` (✗ 2) |
| Supposer l'équilibre pour le tester | ajoutée | `tester-geste` (✗ 3) |
| Vouloir tester quand les porteurs ne se voient pas (l'hypothèse d'équilibre oubliée) | ajoutée | `on-ne-voit-pas` (✗ 2), `bac-geste` (✗ 3) |
| L'effectif observé recopié comme théorique | ajoutée | `theoriques` (✗ 240), `bac2-theo` (✗ 1 700) |
| La panmixie ignorée ; une condition inventée (la dominance) | items `cp-r2-hw` | `panmixie` (✗ 2) |
| Les conditions confondues entre elles (sélection, panmixie, mutation) | ajoutée | `conditions` (✗ 2, ✗ 3) |
| q = f(a//a) / 2 (le réflexe « un demi » mal placé) | items GP-2 | `racine` (✗ 0,00005) |
| Les allèles d'une maladie récessive sont surtout chez les malades | items `cp-r0-predict` | `cachette` (✗ 2, ✗ 3), `enigme` (pari) |
| p = 1 − q² au lieu de 1 − q | ajoutée | `bac-q` (✗ 0,99995) |
| Arrondir trop tôt ou à moins de décimales que demandé | bible P1 (piège de copie) | `bac-q` (✗ 0,9929), gabarit 3 |
| 2pq ≈ 2q (p pris pour 1) | ajoutée | `bac-2pq` (✗ 0,01414) |
| q × N pris pour un effectif de génotype | ajoutée | `bac2-theo` (✗ 950) |
| Une population = des individus d'un même lieu (l'espèce ou l'interfécondité oubliée) | ajoutée | `population` (✗ 2, ✗ 3) |

Retirées de cette leçon : « un allèle arrivé avec des migrants pris pour une mutation » (diagnostiquer la
condition manquante à partir de données relève de `4.2.2` / `2.2.5`) va à `facteurs-variation` ; « on peut
compter les porteurs à l'œil » n'est plus un leurre (la ligne « on ne les distingue pas » est dite à l'énigme
et dévoilée à `on-ne-voit-pas`). Conceptions de la bible P1 laissées à la suite : aucune. Celles de P2 (« l'individu s'adapte », « les
mutations arrivent quand on en a besoin », dérive et sélection confondues, « la sélection n'agit jamais sur les
allèles », « se ressembler = même espèce ») sont pour `facteurs-variation`.

---

## 6. Au bac (B6)

> **Mise à jour du 2026-12-11 (décision 3 exécutée).** Les deux exercices et leurs corrigés sont transcrits dans
> [`docs/sujets/svt/genetique-populations.md`](../../sujets/svt/genetique-populations.md) (premier lecteur, lu sur
> l'image de scans sans couche texte ; `Statut: transcrit, à vérifier par un second lecteur`). La partie 9 s'écrit
> **depuis ce fichier** : l'énoncé y est cité sans reformulation, les points imprimés au corrigé repris. Ce qu'il
> établit : SVT 2026 N, Donnée 5 « Les épidermolyses bulleuses touchent environ une personne parmi 20000 dans le
> monde. Sachant que cette population obéit à la loi de Hardy-Weinberg (population équilibrée) : NB : Utiliser
> cinq (5) chiffres après la virgule. » ; 7.a « Calculez la fréquence de l'allèle anormal (muté) et celle de
> l'allèle normal (sauvage). (1 pt) » ; 7.b « Calculez la fréquence des individus sains porteurs de l'allèle
> responsable de la maladie dans la population. (0.5 pt) » ; corrigé q = 0.00707, p = 0.99293, 2pq = 0,01404.
> L'équilibre est **donné** par l'énoncé (le geste `bac-geste` cite donc « Sachant que… », il ne le fait pas
> supposer). SM-A 2026 N, Q3 (1.75 pt) : l'élève **calcule** les effectifs théoriques ; aucune règle d'arrondi ;
> critère imprimé : « La population est considérée en équilibre lorsque les différences entre les effectifs
> théoriques et les effectifs observés ne sont pas significatives (très faibles). » ; corrigé p = 0.81, q = 0.19,
> 3280 / 1539 / 181, pas d'équilibre (les deux demi-unités 3280,5 et 180,5 ne sont pas arrondies dans le même
> sens : d'où `bac2-theo` sur 1 539 seulement, et la décision 7 inchangée). Les paragraphes ci-dessous qui disent
> « après transcription » se lisent « depuis ce fichier ».

**Aucun des deux sujets n'est transcrit.** Ce qui suit vient du résumé de `verification-svt.md` §6 et de la
bible P1 ; seule citation connue mot pour mot : « cinq chiffres après la virgule ». Les étapes de la partie 9
**ne s'écrivent qu'après transcription** des sujets NS 32F 2026 et NS 36F 2026 et de leurs corrigés (RB 32F,
RA 36F) dans `docs/sujets/svt/` (décision 3) ; l'énoncé y sera cité sans reformulation, les points imprimés au
corrigé repris, sinon « indicatif ». Ici : la structure, les calculs (vérifiés) et les leurres.

### 6.1 Avant / après, question par question

| Question réelle | Ce qu'on en sait | L'élève, avant | L'élève, après | Étapes, gabarit |
|---|---|---|---|---|
| **SVT 2026 N, II-2** (6 pts pour tout l'exercice ; partie Hardy-Weinberg 1,5 pt [OFF-sujet, bible]) : épidermolyse bulleuse, autosomique récessive (l'arbre précède), « 1/20 000 », « cinq chiffres après la virgule » ; corrigé : q = 0,00707, p = 0,99293, 2pq = 0,01404 | résumé ; la forme exacte des questions (ce qu'on demande : q seul ? la fréquence des hétérozygotes ? le risque d'un couple ?) **inconnue** | prend 1/20 000 pour q ; ne sait pas que f(malades) = q² suppose l'équilibre ; calcule 1 − q² ; arrondit à 2 ou 4 décimales ; écrit q² pour les porteurs | énonce l'hypothèse d'équilibre, calcule q = √f, p = 1 − q, 2pq, chacun à cinq chiffres, sans arrondir deux fois | `on-ne-voit-pas`, `racine`, `porteurs`, `bac-geste`, `bac-q`, `bac-2pq` ; gabarit 3 |
| **SM-A 2026 N, II-3**, partie test d'équilibre (1,75 pt [OFF-sujet, bible]) : drépanocytose, fréquences HbS (OMS), effectifs observés 3 200 / 1 700 / 100 ; théoriques 3 280 / 1 539 / 181 ; « pas d'équilibre » | résumé ; on ne sait pas si l'énoncé donne les théoriques ou les fait calculer, ni l'ordre des génotypes | calcule p sur les individus (0,64) ou compte l'hétérozygote entier ; ne sait pas faire les théoriques ; conclut sur p + q = 1 ou sur p ≠ q | calcule p = 0,81 sur 2N ; les théoriques N p², 2pqN, q²N ; compare classe par classe ; écrit la conclusion | `compter-alleles`, `theoriques`, `comparer`, `bac2-p`, `bac2-theo`, `bac2-conclure` ; gabarits 1, 2 |
| **SM-A 2026 N, II-3**, partie mutation et sélection (1,5 pt [OFF-sujet, bible P2]) | résumé | — | — | **suite** (§1.5) ; ici, l'`apres` de `bac2-conclure` y renvoie |

### 6.2 L'exemple commenté : SVT 2026 N, II-2 (partie Hardy-Weinberg)

Scène `effectifs`, `src` « SVT 2026, session normale, exercice II-2 » (après transcription), titre neutre.
- **`bac-geste`** Q · texte : l'énoncé cité (à transcrire), puis « Quel est le premier geste ? ». ✓ « Supposer
  l'équilibre : malades = q² » (35 caractères) · ✗ « Prendre q = 1/20 000 » (malades pris pour l'allèle) · ✗
  « Compter les allèles des sains et des malades » (porteurs invisibles). Indices : « Un malade porte combien
  d'allèles a ? » ; « Peux-tu distinguer un A//a d'un A//A ? ». **Après** : la ligne de copie **ne s'écrit
  qu'après transcription du corrigé RB 32F** (décision 3) ; sens attendu : l'hypothèse d'équilibre posée, puis
  f(malades) = q² = 1/20 000.
- **`bac-q`** D+Q · **D** : (1) q² = 1/20 000 = 0,00005 ; (2) q = √0,00005 = 0,00707 (« cinq chiffres après la
  virgule »). **Q** « p ? » ✓ 0,99293 · ✗ 0,99995 (1 − q²) · ✗ 0,9929 (quatre chiffres). **Avant** : les deux
  lignes ; **après** : la ligne p = 1 − q.
- **`bac-2pq`** Q · « Fréquence des hétérozygotes ? » ✓ 0,01404 · ✗ 0,00702 (une case) · ✗ 0,01414 (2q, p pris
  pour 1). **Après** : la ligne 2pq = 2 × 0,99293 × 0,00707 = 0,01404 ; points : ceux du corrigé une fois
  transcrit, sinon « indicatif ». Si l'énoncé ne demande pas 2pq (inconnu), l'étape suit sa vraie question et
  garde ses leurres.

### 6.3 Le second, que l'élève complète : SM-A 2026 N, II-3 (test d'équilibre)

L'élève choisit **trois** lignes de la copie (p ; un effectif théorique ; la conclusion). `TAB.sm26`.
- **`bac2-p`** Q · « Fréquence de HbA ? » ✓ 0,81 · ✗ 0,64 · ✗ 0,98. **Après** : (2 × 3 200 + 1 700) / 10 000.
- **`bac2-theo`** Q · « Effectif théorique des hétérozygotes ? » ✓ 1 539 (= 2 × 0,81 × 0,19 × 5 000, exact, sans
  règle d'arrondi) · ✗ 1 700 (l'observé recopié) · ✗ 950 (q × N). **Après** : colonne « théorique » 3 280,
  1 539, 181 (règle §3.4, à remplacer par celle du corrigé). À confirmer après transcription : si l'énoncé
  donne les théoriques, l'étape suit la vraie question.
- **`bac2-conclure`** Q · ✓ « Pas d'équilibre : 1 700 HbA//HbS pour 1 539 attendus » (≈ 52 caractères ; écart de 10 au plus long leurre, A5) · ✗
  « Équilibre : p + q = 0,81 + 0,19 = 1 » (≈ 35) · ✗ « Pas d'équilibre : p et q ne sont pas égaux » (≈ 42).
  Notation HbA//HbS à vérifier (§3.3). **Après** : « Pourquoi plus d'hétérozygotes qu'attendu dans une région de
  paludisme ? La leçon suivante. »

---

## 7. Les exercices générés (`components/pilote/exercices/genetique-populations.js`)

Format de `transmission.js` et `genetique-humaine.js` : réponse calculée par `outils` ; chaque leurre porte `fb`
et `erreur` (nom du §5) ; tout tirage où deux options ont la même valeur, ou où un leurre retombe sur la
réponse, est rejeté. Populations « d'étude » ; aucune fréquence réelle de maladie ; drépanocytose et
épidermolyse bulleuse seulement avec les nombres de leur sujet. Barèmes : « indicatif » tant que les corrigés
ne sont pas transcrits.

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `frequences-alleliques` | 1-2 | `svt-svt 4.1.1`, `svt-sma 2.2.1` | N ∈ {100, 200, 500, 1 000, 5 000} ; effectifs des trois génotypes (chacun ≥ 5 % de N), p à deux décimales au plus ; demander q, p, une fréquence génotypique ; une fois sur deux, à partir des fréquences seulement | génotype pris pour allèle (f(b//b)) ; hétérozygote entier (f(b//b) + f(B//b)) ; ÷ N ; homozygotes seuls ; effectif pris pour une fréquence ; un tiers par génotype |
| 2 | `test-equilibre` | 2 | `svt-svt 4.1.2`, `svt-sma 2.2.2` | N ∈ [1 000 ; 10 000] ; p ∈ [0,2 ; 0,9] ; **une fois sur deux** observés = théoriques (à l'unité), sinon écart d'au moins 20 % sur au moins une classe (excès ou déficit d'hétérozygotes) ; aucun théorique en ,5 ; l'élève choisit la ligne p, un théorique, la conclusion | identité prise pour un test ; p + q = 1 pris pour un test ; équilibre = p = q ; observé recopié ; q × N ; supposer l'équilibre pour le tester |
| 3 | `malades-porteurs` | 2 | `svt-svt 4.1.2`, `svt-sma 2.2.2` | f(malades) = 1/n, n ∈ {2 500, 4 900, 10 000, 20 000, 40 000, 50 000, 90 000} ; demander q, p, 2pq, puis « porteurs pour un malade » ou « porteurs attendus sur M naissances » (M tiré, résultat entier) ; **précision tirée** k ∈ {3, 4, 5} chiffres après la virgule, **écrite dans l'énoncé** (« donner les résultats à k chiffres après la virgule ») ; tirage rejeté si les deux chemins d'arrondi divergent à k chiffres, ou si q arrondi vaut 0 (règle §3.4) | q = f ; q = f/2 ; 1 − q² ; q² pour les porteurs ; pq ; 2q ; un chiffre de moins que demandé |
| 4 | `generations` | 2-3 | `svt-svt 4.1.3`, `svt-sma 2.2.3` | population de départ hors équilibre (effectifs tirés), conditions de Hardy-Weinberg posées ; demander, à la génération 1 puis n (n ∈ {2, 5, 10}) : p, une fréquence génotypique, la fréquence d'un phénotype ; une fois sur trois, dominance ou génotypes distincts (phénotype = génotype) | « la génération suivante garde les fréquences génotypiques » ; le dominant qui monte ; ¼ de Mendel ; [B] = p ; [B] = p² ; équilibre atteint lentement |
| 5 | `conditions` | 1 | connaissance `svt-svt 4.1` (p. 14) et `svt-sma 2.2` (p. 6), « Les critères d'équilibre de la population à partir : de la notion de population ; du pool génique […] » ; capacités `svt-svt 4.1.1`, `svt-sma 2.2.1` | forme de Partie I, **restitution seulement** : QCM, vrai / faux ou « définir » sur la population, le pool génique, la panmixie, les cinq conditions et le sens de chacune. **Aucun cas à diagnostiquer** (« des migrants s'installent : quelle condition manque ? ») : c'est `4.2.2` / `2.2.5`, « Déduire l'effet des facteurs de variation […] à partir de l'exploitation de données », gabarit de la suite | condition inventée (dominance) ; conditions confondues (sélection / panmixie / mutation) ; équilibre = p = q ; formule toujours vraie ; population = un lieu |

Aucun gabarit sur les facteurs de variation ni sur l'espèce (B7 : la leçon ne les enseigne pas).

---

## 8. Trois étapes rédigées en exemple

### 8.1 `q-carre` (pari de la figure-clé)

```js
{ cle: "q-carre", beat: 4, scene: "rencontre", sujet: "la fréquence des homozygotes récessifs, q²",
  set: { cas: "pop", hd: 1, fill: 0, man: 0, phe: 0, wl: 0, cls: "" },
  text: ["Une union revient à tirer deux gamètes au hasard dans le pool, un de chaque parent.",
    "Chacun porte <i>b</i> avec la fréquence <i>q</i> = 0,3.",
    { t: "Quelle fraction des descendants sera b//b ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { c3: 1 }, d: 1100 }, { p: { wl: 1 }, d: 500 }],
    ...VF([
    ["0,09 : il faut b deux fois, 0,3 × 0,3", true,
     "Juste. Deux tirages indépendants : on multiplie, q × q = q²."],
    ["0,3 : c’est la fréquence de l’allèle b", false,
     "Tu as pris la fréquence d’un allèle pour celle d’un génotype. Un b//b reçoit b deux fois : 0,3 × 0,3.",
     "Combien de gamètes b faut-il pour faire un b//b ?"],
    ["0,25 : un quart, comme dans l’échiquier", false,
     "Tu as repris l’échiquier B//b × B//b, où chaque gamète vaut ½. Ici, la colonne b vaut 0,3.",
     "Que vaut l’en-tête de la colonne b, ici ?"]]),
    apres: { tex: [["f(b//b)=q^2=0{,}3^2=0{,}09", "f(b//b) = q² = 0,3² = 0,09"]] } } }
```
Avant : les en-têtes 0,7 B/ et 0,3 b/ laissés par `gametes-pool` ; cases vides ; ni poids, ni barre. Le ¼ de
`v-savoir` n'est plus à l'écran, mais l'élève l'a vu : c'est le leurre 3, voulu. Options de 36 à 40 caractères
(A5). L'index de la case b//b (`c3`) est lu dans `ECH.pop` de `outils`, pas écrit à la main. Un changement : la
case b//b naît. Le second temps (`wl: 1`) n'écrit que le poids des cases remplies : seul 0,09 apparaît, et le
0,21 de `deux-pq` reste caché. Le texte dit « au hasard » pour justifier le produit ; `panmixie`, sept étapes plus
loin, demande de nommer cette hypothèse avec d'autres mots (« sans choix »), et rien ne la rappelle à l'écran.

### 8.2 `yule` (l'histoire comme expérience à prédire)

```js
{ cle: "yule", beat: 5, scene: "rencontre", sujet: "la fréquence d’un allèle d’une génération à l’autre",
  set: { cas: "gen1", hd: 0, fill: 0, phe: 1, wl: 0, cls: "", tag: "génération 1 → génération 2" },
  text: ["En 1902, le statisticien Udny Yule objecte aux mendéliens qu’un allèle dominant devrait devenir de plus en plus fréquent.",
    "Ici, B est dominant ; sa fréquence vaut 0,7. Les descendants de la barre s’unissent à leur tour, au hasard.",
    { t: "Dans leurs gamètes, que devient la fréquence de B ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { hd: 1 }, d: 900 }],
    ...BET([
    ["Elle dépasse 0,7 : B, dominant, gagne du terrain",
     "C’était l’objection de Yule. La dominance règle le phénotype d’un hétérozygote, pas le nombre d’allèles B qu’il transmet."],
    ["Elle reste 0,7 : aucun allèle ne se perd en route",
     "C’est la réponse de Hardy : chaque B//b transmet B une fois sur deux, et les B//B toujours."],
    ["Elle se rapproche de 0,5 : les deux allèles s’équilibrent",
     "Rien ne pousse les fréquences vers 0,5 : l’équilibre de Hardy-Weinberg n’est pas l’égalité de p et q."]]),
    apres: { html: "Punnett soumet l’objection au mathématicien G. H. Hardy. Sa réponse paraît en 1908 : la fréquence ne change pas. Wilhelm Weinberg, médecin allemand, l’établit seul la même année." } } }
```
Avant : la barre de la génération 1 (0,49 / 0,42 / 0,09), laissée par `somme` ; l'échiquier vide sous des
en-têtes « ? » : aucune case pleine sous un en-tête inconnu. Ce qui change en ouvrant l'étape tient en une idée,
« on passe à la génération suivante » (cases vidées, en-têtes « ? », sous-titre) ; le dévoilement, lui, ne change
qu'une chose : les « ? » deviennent 0,7 et 0,3. **`yule` dévoile 0,7 ; `p-prime` en donne la preuve.** Un élève
qui calcule 0,49 + ½ × 0,42 sur la barre trouve 0,7 avant de parier : c'est le geste de `p-par-genotypes`, et le
pari reste ouvert pour qui ne le fait pas. Trois options de même forme (affirmation : raison), 46 à 57
caractères. Les faits affichés sont tous [V] (§9.1) ; le cricket est retiré de l'écran (B4, B8 : décor sans
pari ; il peut aller dans une fiche de glossaire), le « ¾ » parfois prêté à Yule n'est pas affiché (non lu sur la
source). L'`apres` a 3 phrases et une trentaine de mots (A1).

### 8.3 `comparer` (tester l'équilibre)

```js
{ cle: "comparer", beat: 7, scene: "effectifs", sujet: "comparer effectifs observés et théoriques",
  set: { tab: "esc", cols: ["obs", "theo"], vis: 2, hot: null },
  text: ["Recensés : 580 B//B, 240 B//b, 180 b//b. À l’équilibre, avec <i>p</i> = 0,7, on attendrait 490, 420 et 90.",
    { t: "Cette population est-elle à l’équilibre de Hardy-Weinberg ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hot: [0, 1, 2] }, d: 700 }],
    ...VF([
    ["Non : 240 hétérozygotes, 420 attendus", true,
     "Juste. 240 hétérozygotes au lieu de 420 : les effectifs observés ne suivent pas p², 2pq, q²."],
    ["Oui : p + q = 0,7 + 0,3 = 1", false,
     "p + q vaut 1 dans toute population à deux allèles, à l’équilibre ou non. Le test compare observés et théoriques.",
     "Existe-t-il une population où p + q ne vaudrait pas 1 ?"],
    ["Non : p et q ne sont pas égaux", false,
     "« Non » est juste, la raison est fausse : une population à l’équilibre peut avoir p = 0,7. L’équilibre n’est pas p = q ; le test compare observés et théoriques.",
     "Une population où p = 0,7 peut-elle être à l’équilibre ?"]]),
    apres: { html: "Conclusion : « Les effectifs observés (580, 240, 180) diffèrent des effectifs théoriques (490, 420, 90) : la population n’est pas en équilibre. » (formulation de la leçon ; celle du corrigé RA 36F reste à lire) Une condition manquait : laquelle, et comment elle agit, c’est la leçon suivante." } } }
```
Avant : deux colonnes (observé, théorique), aucune colonne « écart », aucune ligne encadrée. Options de 37, 27
et 30 caractères : la juste fait 1,3 × la médiane des leurres (28,5), au plus, et 10 de plus que le plus court
(A5) ; deux « Non » contre un « Oui » : la conclusion seule ne désigne pas la bonne. Le leurre 2 est une égalité
vraie qui ne teste rien ; le leurre 3 a la bonne conclusion pour une raison fausse (équilibre = p = q). Le retour
juste ouvre par « Juste. » et ne nomme pas la condition manquante (§1.6, l'ancienne leçon l'affirmait à tort).
La phrase de conclusion n'est pas présentée comme la ligne de copie du bac tant que RA 36F n'est pas transcrit.

---

## 9. Histoire, sources, à vérifier

### 9.1 Histoire (une place, un pari)

**Yule, Punnett, Hardy, Weinberg** (`yule`). [V] « Udny Yule (1902) argued against Mendelism because he
thought that dominant alleles would increase in the population » ; « Punnett, unable to counter Yule's point,
introduced the problem to G. H. Hardy, a British mathematician, with whom he played cricket » ; Hardy, « Mendelian
Proportions in a Mixed Population », *Science*, juillet 1908 ; Weinberg, médecin allemand, « independently in
1908 » ([Hardy–Weinberg principle](https://en.wikipedia.org/wiki/Hardy%E2%80%93Weinberg_principle), lu le
2026-12-11). Yule « a British statistician » [V] ([Udny Yule](https://en.wikipedia.org/wiki/Udny_Yule)). Équilibre
atteint après « a single generation of random mating » [V] (même page). Bible P1 et 02 §5.3 [V] pour le cricket.
**Non affichés** : le cricket (vérifié, mais décor : retiré de l'`apres`) ; l'exemple de la brachydactylie et le rapport 3 : 1 attribués à Yule (absents de ces deux pages)
[À VÉRIFIER] ; « fier de l'inutilité de ses travaux » (bible ; sans pari, B4).

### 9.2 Données affichées et leur statut

Toutes les populations de la leçon (escargots, énigme, rappel, `UNE`, les trois populations de `equilibre-def`) sont
**inventées** et dites « population d'étude » ; leurs nombres sont choisis pour que chaque leurre donne une valeur
fausse et distincte (§3.4). Les nombres des sujets ne sont affichés qu'en partie 9, après transcription.

### 9.3 Ce qui n'est pas vérifié (rien de ceci ne s'affiche avant vérification)

- **Les deux énoncés sont transcrits (2026-12-11, premier lecteur, sur scans), pas relus par un second lecteur**
  (`docs/sujets/svt/genetique-populations.md` : corrigé SM-A en basse résolution, Doc. 5 et Doc. 6 b de SVT
  marqués incertains). Ce qui suit date d'avant la transcription : Ils ne sont connus que par le
  résumé de `verification-svt.md` §6 (une ligne par exercice) et par la bible P1, P2. En particulier :
  - SVT 2026 N, II-2 : la formulation des questions de Hardy-Weinberg, ce qui est demandé (q, p, 2pq, un
    risque ?), la place de « cinq chiffres après la virgule » (consigne générale ou d'une question), le barème
    détaillé des 1,5 pt (bible) ; la notation du corrigé RB 32F ; l'énoncé de l'hypothèse d'équilibre dans le
    corrigé.
  - SM-A 2026 N, II-3 : si l'énoncé donne les effectifs théoriques ou les fait calculer ; l'ordre et la notation
    des génotypes (HbA//HbA ?) ; la règle d'arrondi qui donne 3 280 et 181 (les valeurs exactes sont 3 280,5 et
    180,5 : l'arrondi « au plus proche » donnerait 3 281 + 1 539 + 181 = 5 001) ; la formulation de la
    conclusion ; le barème des 1,75 pt (bible) ; les fréquences OMS de HbS et la région du document.
  - Les points « 6 pts », « 1,5 pt », « 1,75 pt » sont [OFF-sujet] selon la bible, non relus ici.
- **Vérifié ici** (calcul refait) : p = 0,81 depuis 3 200 / 1 700 / 100 ; théoriques bruts 3 280,5 / 1 539 /
  180,5 ; q = 0,00707, p = 0,99293, 2pq = 0,01404 par les deux chemins d'arrondi ; 280,8 porteurs pour un malade
  avec 1/20 000 (la bible écrit « à peu près 280 » : cohérent, non affiché).
- La définition de « population » et de « pool génique » attendue au bac marocain (formulations à caler sur un
  corrigé ou le manuel) ; le nombre et l'ordre des conditions de l'équilibre dans les corrigés (la leçon en
  donne cinq).
- La notation des fréquences dans les corrigés (« f(A) = p », « f(A//a) », « p² ») ; « effectifs théoriques »
  contre « effectifs attendus ».
- Si « quelques cas de transmission d'un couple d'allèles » couvre au Maroc le gène lié à X et la codominance
  (programme 2007, unité 4, non relu pour ce point). Les cadres 2025 définissent « la transmission d'un couple
  d'allèles » avec les deux cas, lié et non lié au sexe (§1.3) : le gène lié au sexe est donc **possiblement
  exigible**.
- La consigne de précision : « cinq chiffres après la virgule » est celle d'un seul sujet (SVT 2026 N) ; on ne
  sait pas si d'autres sujets la donnent, ni laquelle.
- Les « lignes de copie » (`comparer`, `bac-geste`, `bac2-conclure`) : aucune n'est présentée comme celle du
  corrigé avant transcription.
- Aucun item réel de Partie I sur les populations (SM-A) n'est connu.
- L'objection de Yule par la brachydactylie et le rapport 3 : 1 (§9.1).

---

## 10. Décisions ouvertes (chacune avec son choix par défaut)

1. **Couper le chapitre en deux leçons.** *Par défaut : oui*, Hardy-Weinberg ici (33 étapes), facteurs et
   espèce dans `facteurs-variation` (§1.5). Raison : le plafond de 35 ; la coupe suit les cadres (`4.1` / `4.2`,
   `4.3`) et l'ordre du sujet SM-A 2026 ; l'espèce n'a aujourd'hui aucune leçon.
2. **L'énigme sur une population inventée** (1/10 000) plutôt que sur un chiffre réel. *Par défaut : inventée,
   dite « population d'étude »*. Raison : aucun chiffre réel n'est sourcé (B9) ; le vrai 1/20 000 est réservé au
   bac (précédent : décision 8 de `genetique-humaine`).
3. **La partie 9 attend la transcription.** *Par défaut : transcrire NS 32F 2026 (II-2) et NS 36F 2026 (II-3), et
   leurs corrigés, dans `docs/sujets/svt/` avant d'écrire les six étapes du bac* ; les parties 0 à 8 s'écrivent
   dès maintenant. Raison : une citation ne se reformule pas ; un barème cite son sujet (B6). **Exécuté le
   2026-12-11** (premier lecteur, `docs/sujets/svt/genetique-populations.md`, voir l'encadré du §6) : la partie 9
   s'écrit avec la leçon ; le second lecteur reste à passer avant de montrer la leçon aux élèves (§9.3).
4. **Le carré p², 2pq, q² aux aires proportionnelles** (option `prop` de `rencontre`). *Par défaut : non en v1.*
   Raison : un changement par étape ; avec un allèle rare la colonne q devient invisible ; l'identité est
   montrée en formule à `somme`.
5. **La simulation d'urne de la bible.** *Par défaut : remplacée par `generations` (valeurs calculées).*
   Raison : pas de type nouveau ; le hasard d'échantillonnage est la dérive, objet de la suite.
6. **Hardy-Weinberg pour un gène lié au sexe.** *Par défaut : non traité en v1, noté « possiblement
   exigible »* (pas « hors périmètre ») ; à ajouter (une étape « pour aller plus loin » ou un tirage du gabarit
   4) dès qu'un sujet ou le manuel en montre la forme. Raison : la connaissance porte sur « quelques cas de
   transmission d'un couple d'allèles » (`svt-svt 4.1` p. 14, `svt-sma 2.2` p. 6), et les mêmes cadres
   définissent cette transmission par « (cas d'un gène lié au sexe et cas d'un gène non lié au sexe) »
   (`svt-svt 3.2.1` p. 12, `svt-sma 1.2.1` p. 5) ; mais aucun sujet connu ne le pose, et la leçon tient déjà 33
   étapes.
7. **Règle d'arrondi des effectifs théoriques.** *Par défaut : au plus proche, l'écart de somme sur la classe la
   plus nombreuse* (reproduit 3 280 / 1 539 / 181) ; gabarits sans ,5. Raison : seule règle simple qui redonne les
   valeurs du résumé ; elle est fabriquée pour cela et n'enseigne rien comme norme du bac ; à remplacer par celle
   du corrigé dès transcription. `bac2-theo` demande 1 539, qui n'en dépend pas.
8. **Notation des fréquences** (p, q, f(B//b), p², 2pq, q²). *Par défaut : celle du §3.3, marquée « à vérifier »*,
   la leçon n'affirmant jamais « le corrigé exige ». Raison : précédent de la décision 3 de `genetique-humaine`.
9. **Escargots aux génotypes déterminés** plutôt qu'une population à allèles codominants. *Par défaut :
   escargots.* Raison : même population de bout en bout ; le contraste avec la maladie (porteurs invisibles,
   `on-ne-voit-pas`) est l'idée de la partie 8.
10. **Le référentiel** : `notions_app` de `4.2.1`, `4.2.2`, `2.2.4`, `2.2.5` pointe vers `genetique-populations`.
    *Par défaut : le corriger quand la suite sera planifiée*, pas dans ce plan. Raison : ce plan n'écrit qu'un
    fichier.
11. **Titres.** *Par défaut : « Génétique des populations » pour celle-ci (sous-titre « l'équilibre de
    Hardy-Weinberg »), « Les facteurs de variation et l'espèce » pour la suite (`/pilote/facteurs-variation`).*
    Raison : le titre demandé est gardé ; la suite porte les noms du cadre.
12. **Juger un écart sans χ².** *Par défaut : comparaison classe par classe, conclusion « pas d'équilibre »
    seulement sur un écart net ; les gabarits ne tirent que des cas nets (égalité à l'unité, ou au moins 20 %
    sur une classe).* Raison : le χ² n'est dans aucun des deux cadres (§1.3) ; un cas limite n'aurait pas de
    réponse sûre.

---

## 11. Critiques traitées (révision du 2026-12-11)

Deux critiques indépendantes, pédagogie et fidélité. Les conflits sont tranchés par le cadre, puis par la règle
« rien à l'écran ne donne la réponse avant la question ».

**Ce qui a changé.**
- **Réponses à l'écran.** `panmixie` : sous-titre neutre (« génération 0 → génération 1 »), aucun « au hasard »
  à l'écran ; option juste en d'autres mots (« sans choix ») ; leurres tirés d'erreurs réelles (la dominance,
  p = q). `on-ne-voit-pas` : `TAB.enig` à deux lignes, la ligne « on ne les distingue pas » au seul dévoilement.
  `p-par-genotypes` : trois formules sans résultat. `yule` : plus d'échiquier plein sous des en-têtes « ? » ; la
  barre de la génération 1 et un échiquier vide ; la fausse phrase « la barre ne donne pas p' » est retirée ;
  `yule` dévoile 0,7, `p-prime` le prouve. `q-carre` / `deux-pq` : `wl` n'écrit que les cases remplies (§3.2).
- **Forme des options (A5).** `comparer` (37 / 27 / 30 caractères, deux « Non », retour « Juste. ») ; `bac-geste`
  et `bac2-conclure` raccourcies ; `population` (deux critères justes sur trois dans chaque option) ;
  `compter-alleles` (trois nombres seuls, q nommé dans l'`apres`) ; `equilibre-def` (trois triplets, question
  écrite) ; `cachette` (trois options chiffrées, 198 sur 200) ; `yule` (une raison pour chaque option) ; `p-prime`
  (l'élève choisit la ligne 2, où se joue l'erreur ; la factorisation passe dans l'`apres`).
- **Leurres réels.** `freq-genotypes` : 0,33 et 240 ; `une-generation` : population `UNE` nouvelle (80 / 20,
  q² = 0,04), qui ne recycle pas le 0,09 des escargots, et une raison par option.
- **Ordre.** `equilibre-def` passe après `comparer` (partie 7) : elle applique le test au lieu de le précéder.
  `phenotypes` passe après `p-prime` et travaille sur la barre seule, pour que le dévoilement de `yule` reste
  un seul changement. 33 étapes ; `rappel` à l'étape 17 (52 %).
- **Contradiction `tester-geste` / `on-ne-voit-pas`.** La question de `on-ne-voit-pas` est ce contraste
  (« Escargots : on a pu tester. Malades : que faire ? ») ; l'`apres` dit pourquoi supposer l'équilibre est
  permis ici et ne l'était pas là.
- **`somme`** : la barre arrive au second temps du dévoilement. **`gametes-pool`** : titre et sous-titre changent
  à l'ouverture de l'étape (§3.2).
- **`conditions` et gabarit 5 (conflit tranché par le cadre).** La critique pédagogique proposait un cas à
  diagnostiquer (« des b//b meurent jeunes → sélection ») ; la critique de fidélité classe ce geste en `4.2.2` /
  `2.2.5` (« Déduire l'effet des facteurs […] à partir de l'exploitation de données »), laissé à la suite.
  Le cadre l'emporte : l'étape **donne** les cinq conditions dans le texte (point pédagogique suivi) et demande
  le sens de « ni sélection », sans cas ; le gabarit 5 est réduit à la restitution des critères d'équilibre. Les
  « oiseaux » disparaissent avec le cas.
- **Fidélité.** Gène lié au sexe : sorti de « hors périmètre », noté « possiblement exigible », décision 6
  réécrite avec les citations. Précision : « cinq chiffres » rendu à son seul sujet (SVT 2026 N) ; le gabarit 3
  tire la précision et l'écrit dans l'énoncé. Poids : tableaux de spécification (SVT p. 22, 45 % à 50 % pour les
  domaines 2-4 ensemble ; SM-A p. 8), 11 % requalifié « recouvrement ». Partie I : possible dans les deux
  filières. Exclusion de PC et de SM-B sourcée. Libellés de `4.2.1` et `2.2.4` cités chacun mot pour mot.
- **Points « à discuter » suivis** : cricket retiré de l'`apres` de `yule` ; `bac2-theo` demande 1 539 (exact)
  avec 1 700 et 950 pour leurres ; raison plus neutre pour « environ 200 » dans `enigme` ; lignes de copie de
  `comparer` et `bac-geste` non présentées comme celles du corrigé avant transcription.

**Ce qui n'a pas été suivi, et pourquoi.**
- **`yule`, « seul le « ? » nouveau »** : suivi pour le dévoilement (il ne change que les en-têtes), pas pour
  l'ouverture de l'étape, où les cases se vident en même temps que les en-têtes deviennent « ? ». Raison : les
  garder pleines, c'est l'échiquier impossible que la critique signale ; aucune étape intermédiaire ne peut les
  vider sans dépasser 33 étapes ni casser la suite de la figure-clé.
- **`somme`, une manipulation qui porte l'idée** (choisir la valeur de B//B, ou faire glisser p) : non suivi
  en v1. Faire glisser p relève de la décision 4 (option `prop`, non retenue) ; faire choisir la valeur ferait
  de la seule manipulation une question de plus. À trancher avec la décision 4.
- **`p-par-genotypes`, retirer « p = 0,7 » de `compter-alleles`** : non suivi (la critique offrait l'un ou
  l'autre) ; les formules sans résultat suffisent, et un élève qui les évalue pour retrouver 0,7 fait le geste
  attendu.
- **Une question sur la définition du pool génique** : non ajoutée ; la définition reste à caler sur un corrigé
  (§9.3). Le gabarit 5 la couvre une fois calée.
- **La codominance dans une étape ou au gabarit 2** : non suivi en v1 ; elle reste « une fois sur trois » au
  gabarit 4. La leçon `transmission` ne l'enseigne pas (note du référentiel en `3.2.1` / `1.2.1`) : l'ajouter
  ici demande d'abord de décider où elle s'enseigne.
- **Bloquer toute la notation (§3.3)** : déjà « à vérifier », partie 9 déjà bloquée (décision 3) ; rien de plus.
