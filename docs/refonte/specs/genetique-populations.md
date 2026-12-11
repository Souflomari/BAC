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

**Laissées à la suite (§1.5)** : `svt-svt 4.2.1`, `4.2.2` (p. 14) et `svt-sma 2.2.4`, `2.2.5` (p. 6), « Montrer /
mettre en évidence les modes d'action des facteurs de variation génétique de la population sur sa structure
génétique à partir de l'exploitation de données; » et « Déduire l'effet des facteurs de variation génétique de
la population sur la structure génétique de la population à partir de l'exploitation de données. » ; `svt-svt
4.3.1` (p. 14) et `svt-sma 2.2.6` (p. 6), « Déterminer les critères distinctifs de l'espèce et donner sa
définition. » ; connaissances « Les facteurs de variation d'une population : - Les mutations ; - La sélection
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
- Hardy-Weinberg pour un gène lié à X : « quelques cas de transmission » n'est pas détaillé par le cadre et
  aucun sujet connu ne le pose ; décision 6.
- Les modes d'action de la mutation, de la sélection, de la dérive, de la migration : nommés ici **comme
  conditions** de l'équilibre (connaissance 4.1), traités dans la suite.
- La consanguinité et ses effets sur les fréquences (vue en `genetique-humaine`, étape `garrod`).
- Toute fréquence réelle d'une maladie dans une population : aucune n'est sourcée ici ; l'énigme utilise une
  population d'étude inventée et dite telle (décision 2).

### 1.4 Filières

| | SVT | SM-A |
|---|---|---|
| Capacités | `4.1.1-4.1.3` (p. 14) | `2.2.1-2.2.3` (p. 6), même texte |
| Poids | domaine 4 : 11 % (`poids_page` 14), le plus petit | domaine 2 (biométrie + populations) : 50 % (`poids_page` 6) ; Partie I possible sur ce domaine (p. 9) |
| Forme connue | Partie II : la fin d'un exercice « expression → arbre → Hardy-Weinberg » (2026 N, II-2) | Partie II : exercice drépanocytose et paludisme, test d'équilibre puis facteurs (2026 N, II-3) |
| Prérequis | `transmission`, `genetique-humaine` | idem ; la drépanocytose comme donnée |

Une seule leçon pour les deux filières. Pour SM-A, la Partie I peut porter sur le domaine 2 : les fiches de
mots `population`, `pool-genique`, `panmixie` servent les définitions ; aucun item de Partie I réel n'est
connu (§9.3).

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
  sens (la phalène, Tutt 1896, Kettlewell 1953-1956 [V]) → la dérive marche au hasard, d'autant plus que N est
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
touche une naissance sur 10 000. Les porteurs sains, A//a, ne se distinguent pas des A//A. Pari : « pour un
malade, combien de porteurs sains ? » (à peu près 1 · à peu près 2 · environ 200). La scène ne tranche pas ;
elle montre ce qu'on ne peut pas compter. **Question ouverte : comment compter ce qu'on ne voit pas ?**

**Le retour (partie 8, `retour`).** Sous l'hypothèse d'équilibre, q = √0,0001 = 0,01 ; 2pq = 0,0198 ; 198
porteurs pour un malade (calculés). La fin rappelle le pari choisi (`ctx.rep("enigme")`, comme `finHTML` de
`genetique-humaine-moteur.js`). `cachette` en tire la raison : 99 allèles a sur 100 sont chez des porteurs.

Fil rouge : « **on compte des allèles, pas des individus** », puis « **l'échiquier de la population : p et q à
la place de ½** », puis « **l'équilibre se teste : observés contre théoriques** ».

---

## 3. La chaîne des idées

1. Ce qu'on sait : B//b × B//b donne ¼ de b//b, parce que chaque gamète vaut ½ → 2. une population : même
espèce, même lieu, interféconde ; son pool génique → 3. fréquence d'un génotype : on compte des individus →
4. fréquence d'un allèle : on compte des exemplaires, sur 2N ; p + q = 1 ; p = f(B//B) + ½ f(B//b) → 5. le pool
fait des gamètes B et b en proportions p et q → 6. l'échiquier de la population : p et q en en-tête à la place de
½ ; q², 2pq, p² ; la somme vaut (p + q)² = 1 ; les phénotypes : [B] = p² + 2pq → 7. à la génération suivante, p
ne bouge pas (Hardy, 1908, contre l'idée qu'un dominant envahit) → 8. une seule génération d'unions au hasard
suffit : les fréquences génotypiques se figent ; l'équilibre n'est pas p = q → 9. cela suppose des unions au
hasard (panmixie), un grand effectif, ni mutation, ni migration, ni sélection → 10. tester l'équilibre : p
depuis les observés, puis les théoriques, puis comparer ; l'identité p² + 2pq + q² = 1 ne teste rien → 11.
quand les porteurs ne se voient pas : supposer l'équilibre, alors f(a//a) = q² et q = √f(a//a) → 12. 2pq : 198
porteurs pour un malade ; l'allèle rare se cache chez les porteurs → 13. le bac : arrondir à cinq chiffres
après la virgule ; effectifs théoriques contre observés.

**Figure-clé : « l'échiquier de la population »** (étapes 7 à 14, 8 étapes, scènes `rencontre` puis
`generations`, une seule population, les escargots d'étude, p = 0,7 ; un changement par étape) :
`gametes-pool` (les en-têtes ½ de `v-savoir` deviennent 0,7 B/ et 0,3 b/) · `q-carre` (la case b//b naît ;
**pari 1**, §8.1) · `deux-pq` (les deux cases B//b naissent) · `somme` (l'élève touche la dernière case ; la
barre du bilan se remplit : 0,49 | 0,42 | 0,09) · `phenotypes` (les cases [B] s'allument) · `yule` (les
en-têtes de la génération suivante s'écrivent « ? » ; **pari 2**, §8.2) · `p-prime` (« ? » devient 0,7 par le
calcul) · `une-generation` (la scène passe au graphe des générations ; **pari 3**).

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Une population | Population | 2 |
| 3 | Compter les allèles | Allèles | 2 |
| 4 | L'échiquier de la population | Échiquier | 5 |
| 5 | La génération suivante | Générations | 4 |
| 6 | Les conditions | Conditions | 3 (dont `rappel`) |
| 7 | Tester l'équilibre | Test | 3 |
| 8 | Des malades aux porteurs | Porteurs | 5 |
| 9 | Au bac | Bac | 6 |
| 10 | Bilan | Bilan | 1 |

**33 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite : 1 V · 2 P · 3 Q · 4 Q · 5 Q · 6 D+Q · 7 Q · 8 Q · 9 Q · 10 M · 11 Q · 12 P ·
13 D+Q · 14 P · 15 Q · 16 Q · 17 Q · 18 V · 19 Q · 20 D+Q · 21 Q · 22 Q · 23 Q · 24 Q · 25 Q · 26 Q · 27 Q ·
28 D+Q · 29 Q · 30 Q · 31 Q · 32 Q · 33 –. **A7** : la plus longue suite sans question, pari ni « Vérifie » est 1
(`somme`, M). **A8** : `rappel` est l'étape 18 sur 33 (55 %), fin de la partie 6, avec le texte de pause. Paris
de prédiction : `enigme`, `yule`, `une-generation` ; `q-carre` est le pari de la figure-clé sous forme de
question. Une seule manipulation (`somme`).

### 3.2 Les scènes (aucun type nouveau)

| Scène | Origine (fichier, nom) | Ce qui change dans la copie | Étapes |
|---|---|---|---|
| `rencontre` | copie de `transmission-scenes-d.js`, scène `rencontre` | les données viennent de `outils` (`ECH.mendel` : ½, ½ ; `ECH.pop` : 0,7, 0,3 ; `ECH.gen1` : en-têtes « ? » puis p' calculé), au lieu de `CAS.f2` ; `wl` écrit le poids de chaque case (¼, ou p², pq, q²) ; la barre du bilan est **pondérée** par le poids des cases (et non plus « n cases sur 4 ») et porte trois classes (B//B, B//b, b//b) ou deux ([B], [b]) ; `hd` 0 écrit « ? » à la place des en-têtes ; `tag` (« génération 0 », « génération 1 ») | 1, 7-13, 16 |
| `effectifs` | copie de `meiose-scenes-b.js`, scène `table` | lignes = génotypes (3, plus le total) ou classes (`enigme` : 2) ; colonnes nommées par `cols` (effectif, exemplaires de B, exemplaires de b, fréquence, observé, théorique) ; `vis` dévoile colonne par colonne ; `hot` encadre une ligne (le `hot` de `table`) ; `src` : une ligne de source (« population d'étude, inventée » ou la référence d'un sujet) ; tout nombre lu dans `TAB[...]` de `outils` | 2-6, 15, 17-32 |
| `generations` | copie de `meiose-scenes-b.js`, scène `adn` | abscisse : générations 0 à 10 ; ordonnée : fréquence de 0 à 1, lignes de repère calculées ; paliers dévoilés de gauche à droite (`seg`, comme `adn`) ; deux séries possibles (f(b//b), p) ; `val` 0 cache la valeur écrite sur le palier (comme `lab2` de `adn`) ; `hl` surligne la marche entre la génération 0 et la 1 (comme `hlG`) | 14 |
| `end` | copie de `genetique-humaine-scenes-c.js`, scène `end` | les cinq lignes de `FIN` | 33 |

**Représentations de la bible non retenues comme type nouveau** (décisions 4 et 5) : le carré p², 2pq, q² à
curseur (une option `prop` de `rencontre`, cases proportionnelles à p et q, est possible mais non retenue en
v1) ; la simulation d'urne stochastique (remplacée par `generations`, calculé, sans hasard) ; les
trajectoires de dérive (suite, §1.5).

**`rencontre`, ce qu'elle cache jusqu'à la réponse** : les génotypes d'une case non remplie (`fill`), les poids
(`wl` 0), la barre (`phe` 0), les en-têtes de la génération suivante (`hd` 0). Titre « L'échiquier de la
population », sous-titre « gamètes tirés au hasard dans tout le pool » (à `v-savoir` : « Échiquier de
croisement », « B//b × B//b »). **`effectifs`** : toute colonne hors `vis`, tout « écart ». **`generations`** :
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
  0,18 ; théoriques 490 / 420 / 90. Leurres calculés : 0,18 (génotype), 0,60 (÷ N), 0,42 (hétérozygote entier) ;
  aucun ne vaut 0,3. Écart net : 240 hétérozygotes contre 420.
- `RAP` (rappel) : 36 / 48 / 16 (N = 100), p = 0,6 ; population à l'équilibre (0,36 ; 0,48 ; 0,16).
- `UNE` : 70 % B//B, 30 % b//b, aucun B//b ; p = 0,7 → génération 1 : 0,49 / 0,42 / 0,09, puis constante.
- `ENIG` : f(a//a) = 1 / 10 000 ; q = 0,01 ; p = 0,99 ; 2pq = 0,0198 ; porteurs par malade 2pq / q² = 198 ; part
  des allèles a chez les porteurs = p = 0,99.
- `SV26` (SVT 2026 N, II-2) : f = 1 / 20 000 = 0,00005 ; q = √0,00005 = 0,0070710… → **0,00707** ; p = **0,99293** ;
  2pq = 0,0140400… (depuis les valeurs arrondies) ou 0,0140421… (valeurs entières) → **0,01404** dans les deux
  cas. Leurres : 1 − q² = 0,99995 ; 0,9929 (quatre chiffres) ; pq = 0,00702 ; 2q = 0,01414.
- `SM26` (SM-A 2026 N, II-3) : observés 3 200 / 1 700 / 100 (N = 5 000) → p = (6 400 + 1 700) / 10 000 = **0,81**
  (vérifié), q = 0,19 ; théoriques bruts 3 280,5 / 1 539 / 180,5 ; affichés **3 280 / 1 539 / 181** (somme 5 000).
  Leurres : 0,64 (3 200 / 5 000) ; 0,98 (hétérozygotes comptés entiers) ; 950 (q × N) ; 361 (q² × 2N).

**Règle d'arrondi.**
- Fréquences du bac : **cinq chiffres après la virgule**, zéros compris (« 0,00707 », jamais « 7,07 × 10⁻³ ») :
  `arr5(x) = Math.round(x × 10⁵) / 10⁵`, affiché par `fr(x, 5)`. Chaque valeur est arrondie **une fois**, à
  l'affichage ; le calcul suivant part de la valeur affichée (c'est ce que fait une copie). Un tirage d'exercice
  n'est gardé que si les deux chemins (valeur affichée, valeur entière) donnent le même résultat à cinq
  chiffres : la correction n'a jamais à choisir.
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
| `enigme` P | « à peu près 1 : porteurs et malades sont aussi rares » · « à peu près 2 : chaque malade a deux parents porteurs » · « environ 200 : la plupart des porteurs n'ont pas d'enfant malade » | partie « L'énigme » ; `effectifs`, `TAB.enig` : « malades (a//a) : 1 sur 10 000 », « sains : 9 999 » ; `src` « population d'étude, inventée » | ligne ajoutée : « sains : A//A ou A//a ? on ne les distingue pas » ; retour commun : « Garde ce pari : la partie "Des malades aux porteurs" le tranche. » ; `apres` en `fort` : la question ouverte du §2 |
| `population` Q | ✓ les escargots d'une même espèce dans une vallée, qui se reproduisent entre eux · ✗ tous les escargots d'un jardin, toutes espèces confondues (le même lieu suffirait) · ✗ les escargots d'une même espèce, sur deux continents (la même espèce suffirait) | `effectifs`, cadre vide, titre « Une population ? » | fiches [[population]], [[pool-genique]] ; définitions **à caler** sur un corrigé (§9.3) |
| `freq-genotypes` Q | ✓ 0,24 · ✗ 0,12 (divisé par 2N : allèles au lieu d'individus) · ✗ 0,29 (divisé par les seuls porteurs de B, 820) | `TAB.esc`, colonne « effectif » (580, 240, 180, total 1 000) ; « on a déterminé le génotype de chacun par des croisements-tests » ; « f(B//b) ? » | colonne « fréquence » : 0,58 ; 0,24 ; 0,18 |
| `compter-alleles` Q | ✓ q = 0,3 · ✗ 0,18 (la fréquence de b//b prise pour celle de b) · ✗ 0,6 (600 exemplaires divisés par N et non 2N) | même tableau, fréquences visibles ; « Chaque escargot porte deux exemplaires du gène. Fréquence de l'allèle b ? » | colonnes « exemplaires de b » (360, 240, 0 ; 600 sur 2 000) ; `apres` : p = 0,7, p + q = 1 ; fiches [[frequence-allelique]], [[frequence-genotypique]] |
| `p-par-genotypes` D+Q | **D** : (1) p = (2 × 580 + 240) / 2 000. **Q** « Avec les fréquences seulement ? » ✓ p = 0,58 + ½ × 0,24 = 0,7 · ✗ 0,58 + 0,24 = 0,82 (hétérozygote compté entier) · ✗ p = 0,58 (homozygotes seuls) | la ligne D ; colonne « fréquence » | `apres.tex` : p = f(B//B) + ½ f(B//b) |

### Partie 4 : l'échiquier de la population (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `gametes-pool` Q | ✓ 0,3 : chaque escargot donne ses deux exemplaires à parts égales · ✗ 0,18 : seuls les b//b font des gamètes b · ✗ 0,5 : un gamète sur deux, comme chez un B//b | `rencontre`, `ECH.mendel` laissé par `v-savoir` ; « Toute la population produit des gamètes. Quelle part porte b ? » | en-têtes ½ → 0,7 B/ et 0,3 b/ (le seul changement) ; `apres` : « le pool génique fait des gamètes en proportions p et q » |
| `q-carre` Q (pari 1) | **rédigée au §8.1** | en-têtes p, q ; cases vides | case b//b, poids 0,09 |
| `deux-pq` Q | ✓ 0,42 : deux cases, 0,7 × 0,3 chacune · ✗ 0,21 (une seule case pq) · ✗ 0,5 (la moitié, comme B//b × B//b) | la case b//b remplie ; « Fraction de B//b ? » | les deux cases B//b, poids 0,21 chacune ; `apres.tex` : 2pq |
| `somme` M | `man` 1, `need` 1 : l'élève touche la dernière case | trois cases remplies, B//B vide ; « Touche la case qui manque. » | B//B, 0,49 ; `phe` 1 : barre 0,49 / 0,42 / 0,09 ; `apres.tex` : p² + 2pq + q² = (p + q)² = 1 ; fiche [[loi-hardy-weinberg]] |
| `phenotypes` Q | ✓ 0,91 : B//B et B//b · ✗ 0,7 (la fréquence de l'allèle B prise pour celle de [B]) · ✗ 0,49 (les hétérozygotes oubliés) | barre visible ; « Fraction de descendants [B] ? » | `cls` [B] : trois cases allumées ; barre en deux classes [B] 0,91, [b] 0,09 |

### Partie 5 : la génération suivante

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `yule` P (pari 2) | **rédigée au §8.2** | même échiquier, `tag` « génération 1 », en-têtes « ? » (`hd` 0) | `hd` 1 : 0,7 ; 0,3 ; Hardy, Punnett, Weinberg en `apres` |
| `p-prime` D+Q | **D** : (1) p' = f(B//B) + ½ f(B//b) ; (2) p' = p² + ½ × 2pq. **Q** « Ligne 3 ? » ✓ p' = p² + pq = p(p + q) = p · ✗ p' = p² + 2pq (hétérozygote entier) · ✗ p' = p² (seuls les B//B donnent B) | les deux lignes | `apres.tex` : p + q = 1, donc p' = p |
| `une-generation` P (pari 3) | « 0,3, puis 0,3 : rien ne change sans hétérozygotes » · « 0,09 dès la génération 1, puis 0,09 » · « elle baisse un peu à chaque génération : b, récessif, s'efface » | `generations`, `UNE` : génération 0 seulement (palier f(b//b) = 0,3) ; « 70 % B//B, 30 % b//b, unions au hasard. f(b//b) à la génération 1 ? à la génération 10 ? » | `seg` 0 → 10, `hl` la marche 0,3 → 0,09, `val` 1 ; `apres` : « une génération d'unions au hasard suffit » |
| `equilibre-def` Q | ✓ 0,81 ; 0,18 ; 0,01 · ✗ 0,40 ; 0,20 ; 0,40 (p = q pris pour l'équilibre) · ✗ un tiers chacun (« équilibre = trois génotypes égaux ») | `effectifs`, trois populations en colonnes, sans p | ligne p (0,9 ; 0,5 ; 0,5) puis ligne p² attendu ; fiche [[equilibre]] |

### Partie 6 : les conditions (pause)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `panmixie` Q | ✓ que les gamètes s'unissent au hasard, dans tout le pool · ✗ que B soit plus fréquent que b · ✗ que la population soit déjà à l'équilibre | `rencontre`, case b//b `cls` ; « Écrire f(b//b) = q × q suppose… » | fiche [[panmixie]] |
| `conditions` Q | ✓ l'absence de migration · ✗ la panmixie · ✗ l'absence de mutation (un allèle venu d'ailleurs pris pour une mutation) | `effectifs` vide ; « Chaque année, des oiseaux d'une autre population, où b est rare, s'installent. Quelle condition manque ? » | `apres` : les cinq conditions : grand effectif, panmixie, ni mutation, ni migration, ni sélection ; « leurs effets : la leçon suivante » |
| `rappel` V | ✓ 0,6 · ✗ 0,36 (génotype pris pour allèle) · ✗ 0,84 (hétérozygote compté entier) | texte de pause : « mi-parcours, le bon moment pour une pause » ; `TAB.rap` : 36, 48, 16 ; « p ? » | `apres` : (72 + 48) / 200 |

### Partie 7 : tester l'équilibre

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `tester-geste` Q | ✓ calculer p et q à partir des effectifs observés · ✗ vérifier que p + q = 1 · ✗ supposer f(b//b) = q² et en tirer q (supposer ce qu'on teste) | `TAB.esc`, colonne « observé » ; « Les escargots sont-ils à l'équilibre ? Premier geste ? » | `apres` : les trois temps (p ; théoriques ; comparer) |
| `theoriques` D+Q | **D** : (1) p = 0,7, q = 0,3 ; (2) B//B : 1 000 × 0,49 = 490. **Q** « B//b ? » ✓ 420 · ✗ 210 (une case pq) · ✗ 240 (l'observé recopié) | les deux lignes | colonne « théorique » : 490, 420, 90 |
| `comparer` Q | **rédigée au §8.3** | observés et théoriques côte à côte, sans écart | `hot` sur les trois lignes |

### Partie 8 : des malades aux porteurs

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `on-ne-voit-pas` Q | ✓ un porteur A//a est sain, comme un A//A · ✗ la population est trop grande pour être comptée · ✗ l'allèle a est trop rare pour être compté | `TAB.enig` de l'énigme ; « Pourquoi ne pas compter les allèles comme pour les escargots ? » | `apres` en `fort` : « on suppose la population à l'équilibre : f(a//a) = q² » |
| `racine` Q | ✓ q = 0,01 · ✗ q = 0,0001 (la fréquence des malades prise pour q) · ✗ q = 0,00005 (divisée par deux, comme pour un hétérozygote) | ligne « f(a//a) = 0,0001 » | ligne q ; `apres.tex` : q = √f(a//a) |
| `porteurs` Q | ✓ 0,0198 · ✗ 0,0001 (q² pris pour les porteurs) · ✗ 0,0099 (une seule case pq) | lignes q = 0,01, p = 0,99 | ligne f(A//a) = 2pq |
| `retour` Q | ✓ 198 · ✗ 2 (deux parents porteurs par malade) · ✗ 99 (pq divisé par q²) | les trois lignes ; « Pour un malade, combien de porteurs ? » ; « Rappelle-toi ton pari de l'énigme. » | `apres` : 0,0198 / 0,0001 = 198 |
| `cachette` Q | ✓ 99 sur 100 chez des porteurs sains · ✗ surtout chez les malades · ✗ moitié chez les malades, moitié chez les porteurs | « Sur 10 000 naissances : 1 malade, 198 porteurs. Où sont les allèles a ? » | `apres` : 2 chez le malade, 198 chez les porteurs ; « un allèle récessif rare se cache ; la sélection agit-elle ? la leçon suivante » |

### Partie 9 : au bac (B6). Voir §6.

### Partie 10 : `fin`

Scène `end` : cinq lignes (un allèle se compte sur 2N ; l'échiquier de la population : p et q en en-tête ;
une génération suffit, p ne bouge pas ; tester : observés contre théoriques ; malades → q → porteurs, sous
l'hypothèse d'équilibre). Les paris `enigme`, `yule`, `une-generation` rappelés (`ctx.rep`). Renvoi piège par
piège (B7) : génotype pris pour allèle → gabarit 1 ; identité prise pour un test → gabarit 2 ; q² pris pour
les porteurs, arrondi → gabarit 3 ; dominant qui envahit, équilibre lent → gabarit 4 ; condition mal nommée →
gabarit 5.

---

## 5. Conceptions erronées → étape et leurre (B5)

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Fréquence d'un allèle = fréquence d'un génotype » | bible P1 ; items `frequence-allelique-vs-genotypique` | `compter-alleles` (✗ 0,18), `q-carre` (✗ 0,3), `racine` (✗ 0,0001), `rappel` (✗ 0,36), `bac2-p` (✗ 0,64), `phenotypes` (✗ 0,7) |
| Un hétérozygote compté pour un exemplaire entier | items (GP-1, `cp-r1`) | `p-par-genotypes` (✗ 0,82), `p-prime` (✗ p² + 2pq), `rappel` (✗ 0,84), `bac2-p` (✗ 0,98) |
| Diviser par N au lieu de 2N (et l'inverse) | items GP-1 | `compter-alleles` (✗ 0,6), `freq-genotypes` (✗ 0,12), `bac2-theo` (✗ 361) |
| L'échiquier de Mendel (½, ¼) appliqué à une population | ajoutée | `gametes-pool` (✗ 0,5), `q-carre` (✗ 0,25), `deux-pq` (✗ 0,5) |
| Une seule case pq pour les hétérozygotes | ajoutée | `deux-pq` (✗ 0,21), `theoriques` (✗ 210), `porteurs` (✗ 0,0099), `bac-2pq` (✗ 0,00702) |
| « Un allèle dominant devient forcément plus fréquent » | bible P1 ; Yule 1902 | `yule` (pari, option 1) |
| « Équilibre veut dire p = q = 0,5 » | bible P1 | `yule` (pari, option 3), `equilibre-def` (✗ 2), `bac2-conclure` (✗ 3) |
| « Équilibre = trois génotypes à parts égales » | ajoutée | `equilibre-def` (✗ 3) |
| « Un allèle récessif rare disparaît vite » ; « l'équilibre s'installe lentement » | bible P1 ; items `allele-recessif-condamne` | `une-generation` (pari, option 3), `cachette` (✗ 2) |
| La fréquence de [B] prise pour p, ou pour p² seul | bible P1 (piège de copie) | `phenotypes` (✗ 0,7, ✗ 0,49) |
| « q² est la fréquence des porteurs » | bible P1 | `porteurs` (✗ 0,0001) |
| « p² + 2pq + q² = 1 (ou p + q = 1) prouve l'équilibre » ; « la formule s'applique toujours » | items `conditions-hw-mal-maniees` | `tester-geste` (✗ 2), `comparer` (✗ 2, ✗ 3), `bac2-conclure` (✗ 2) |
| Supposer l'équilibre pour le tester | ajoutée | `tester-geste` (✗ 3) |
| L'effectif observé recopié comme théorique | ajoutée | `theoriques` (✗ 240) |
| La panmixie ignorée ; une condition inventée | items `cp-r2-hw` | `panmixie` (✗ 2, ✗ 3) |
| Un allèle arrivé avec des migrants pris pour une mutation | ajoutée | `conditions` (✗ 3) |
| « On peut compter les porteurs à l'œil » | ajoutée | `on-ne-voit-pas` (✗ 2, ✗ 3) |
| q = f(a//a) / 2 (le réflexe « un demi » mal placé) | items GP-2 | `racine` (✗ 0,00005) |
| Les allèles d'une maladie récessive sont surtout chez les malades | items `cp-r0-predict` | `cachette` (✗ 2, ✗ 3), `enigme` (pari) |
| p = 1 − q² au lieu de 1 − q | ajoutée | `bac-q` (✗ 0,99995) |
| Arrondir trop tôt ou à moins de décimales que demandé | bible P1 (piège de copie) | `bac-q` (✗ 0,9929), gabarit 3 |
| 2pq ≈ 2q (p pris pour 1) | ajoutée | `bac-2pq` (✗ 0,01414) |
| q × N pris pour un effectif de génotype | ajoutée | `bac2-theo` (✗ 950) |
| Une population = un lieu, ou = une espèce | ajoutée | `population` (✗ 2, ✗ 3) |

Conceptions de la bible P1 laissées à la suite : aucune. Celles de P2 (« l'individu s'adapte », « les
mutations arrivent quand on en a besoin », dérive et sélection confondues, « la sélection n'agit jamais sur les
allèles », « se ressembler = même espèce ») sont pour `facteurs-variation`.

---

## 6. Au bac (B6)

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
- **`bac-geste`** Q · texte : l'énoncé cité (à transcrire), puis « Premier geste ? ». ✓ « Supposer la
  population en équilibre : la fréquence des malades est q² » · ✗ « Prendre q = 1/20 000 » (malades pris pour
  l'allèle) · ✗ « Compter les allèles des sains et des malades » (porteurs invisibles). Indices : « Un malade
  porte combien d'allèles a ? » ; « Peux-tu distinguer un A//a d'un A//A ? ». **Après** : ligne de copie
  (indicative) « La population est supposée en équilibre de Hardy-Weinberg : f(a//a) = q² = 1/20 000. »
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
- **`bac2-theo`** Q · « Effectif théorique des HbS//HbS ? » ✓ 181 · ✗ 950 · ✗ 361. **Après** : colonne
  « théorique » 3 280, 1 539, 181 (règle §3.4).
- **`bac2-conclure`** Q · ✓ « Pas d'équilibre : 1 700 hétérozygotes observés pour 1 539 attendus, 100 HbS//HbS
  pour 181 » · ✗ « Équilibre : p + q = 0,81 + 0,19 = 1 » · ✗ « Pas d'équilibre : p et q ne sont pas égaux ».
  **Après** : « Pourquoi plus d'hétérozygotes qu'attendu dans une région de paludisme ? La leçon suivante. »

---

## 7. Les exercices générés (`components/pilote/exercices/genetique-populations.js`)

Format de `transmission.js` et `genetique-humaine.js` : réponse calculée par `outils` ; chaque leurre porte `fb`
et `erreur` (nom du §5) ; tout tirage où deux options ont la même valeur, ou où un leurre retombe sur la
réponse, est rejeté. Populations « d'étude » ; aucune fréquence réelle de maladie ; drépanocytose et
épidermolyse bulleuse seulement avec les nombres de leur sujet. Barèmes : « indicatif » tant que les corrigés
ne sont pas transcrits.

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `frequences-alleliques` | 1-2 | `svt-svt 4.1.1`, `svt-sma 2.2.1` | N ∈ {100, 200, 500, 1 000, 5 000} ; effectifs des trois génotypes (chacun ≥ 5 % de N), p à deux décimales au plus ; demander q, p, une fréquence génotypique ; une fois sur deux, à partir des fréquences seulement | génotype pris pour allèle (f(b//b)) ; hétérozygote entier (f(b//b) + f(B//b)) ; ÷ N ; homozygotes seuls |
| 2 | `test-equilibre` | 2 | `svt-svt 4.1.2`, `svt-sma 2.2.2` | N ∈ [1 000 ; 10 000] ; p ∈ [0,2 ; 0,9] ; **une fois sur deux** observés = théoriques (à l'unité), sinon écart d'au moins 20 % sur au moins une classe (excès ou déficit d'hétérozygotes) ; aucun théorique en ,5 ; l'élève choisit la ligne p, un théorique, la conclusion | identité prise pour un test ; p + q = 1 pris pour un test ; équilibre = p = q ; observé recopié ; q × N ; supposer l'équilibre pour le tester |
| 3 | `malades-porteurs` | 2 | `svt-svt 4.1.2`, `svt-sma 2.2.2` | f(malades) = 1/n, n ∈ {2 500, 4 900, 10 000, 20 000, 40 000, 50 000, 90 000} ; demander q, p, 2pq, puis « porteurs pour un malade » ou « porteurs attendus sur M naissances » (M tiré, résultat entier) ; **à cinq chiffres après la virgule** (règle §3.4 ; tirage rejeté si les deux chemins d'arrondi divergent) | q = f ; q = f/2 ; 1 − q² ; q² pour les porteurs ; pq ; 2q ; quatre décimales |
| 4 | `generations` | 2-3 | `svt-svt 4.1.3`, `svt-sma 2.2.3` | population de départ hors équilibre (effectifs tirés), conditions de Hardy-Weinberg posées ; demander, à la génération 1 puis n (n ∈ {2, 5, 10}) : p, une fréquence génotypique, la fréquence d'un phénotype ; une fois sur trois, dominance ou génotypes distincts (phénotype = génotype) | « la génération suivante garde les fréquences génotypiques » ; le dominant qui monte ; ¼ de Mendel ; [B] = p ; [B] = p² ; équilibre atteint lentement |
| 5 | `conditions` | 1 | `svt-svt 4.1.1`, `4.1.2` ; `svt-sma 2.2.1`, `2.2.2` | forme de Partie I : QCM ou vrai / faux sur la population, le pool génique, la panmixie, les cinq conditions ; un cas tiré (migrants, autofécondation, petit effectif, mortalité d'un génotype, mutation) → « quelle condition manque ? » ; jamais « comment agit-elle » (suite) | condition inventée (dominance) ; migrants pris pour mutation ; équilibre = p = q ; formule toujours vraie |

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
     "Oui. Deux tirages indépendants : on multiplie, q × q = q²."],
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
case b//b naît.

### 8.2 `yule` (l'histoire comme expérience à prédire)

```js
{ cle: "yule", beat: 5, scene: "rencontre", sujet: "la fréquence d’un allèle d’une génération à l’autre",
  set: { cas: "gen1", hd: 0, fill: 4, phe: 1, wl: 1, cls: "", tag: "génération 1" },
  text: ["En 1902, le statisticien Udny Yule objecte aux mendéliens qu’un allèle dominant devrait devenir de plus en plus fréquent.",
    "Ici, B est dominant et vaut 0,7. Les descendants s’unissent à leur tour, au hasard.",
    { t: "Dans leurs gamètes, que devient la fréquence de B ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { hd: 1 }, d: 900 }],
    ...BET([
    ["Elle dépasse 0,7 : B, dominant, gagne du terrain",
     "C’était l’objection de Yule. La dominance règle le phénotype d’un hétérozygote, pas le nombre d’allèles B qu’il transmet."],
    ["Elle reste 0,7",
     "C’est la réponse de Hardy : chaque B//b transmet B une fois sur deux, et les B//B toujours."],
    ["Elle se rapproche de 0,5 : les deux allèles s’équilibrent",
     "Rien ne pousse les fréquences vers 0,5 : l’équilibre de Hardy-Weinberg n’est pas l’égalité de p et q."]]),
    apres: { html: "Punnett, qui ne sait que répondre, pose la question à son partenaire de cricket, le mathématicien G. H. Hardy. Sa réponse paraît en 1908 : la fréquence ne change pas. Wilhelm Weinberg, médecin allemand, l’a établi seul la même année." } } }
```
Avant : l'échiquier complet de la génération 1 (poids et barre 0,49 / 0,42 / 0,09), en-têtes de la génération
suivante « ? ». La barre ne donne pas p' : il faut le calcul (`p-prime`). Les faits affichés sont tous [V] (§9.1) ;
le « ¾ » parfois prêté à Yule n'est pas affiché (non lu sur la source). L'`apres` a 3 phrases et une quarantaine de mots (A1).

### 8.3 `comparer` (tester l'équilibre)

```js
{ cle: "comparer", beat: 7, scene: "effectifs", sujet: "comparer effectifs observés et théoriques",
  set: { tab: "esc", cols: ["obs", "theo"], vis: 2, hot: null },
  text: ["Recensés : 580 B//B, 240 B//b, 180 b//b. À l’équilibre, avec <i>p</i> = 0,7, on attendrait 490, 420 et 90.",
    { t: "Cette population est-elle à l’équilibre de Hardy-Weinberg ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hot: [0, 1, 2] }, d: 700 }],
    ...VF([
    ["Non : observés et théoriques diffèrent nettement", true,
     "Oui. 240 hétérozygotes au lieu de 420 : les effectifs observés ne suivent pas p², 2pq, q²."],
    ["Oui : p + q = 0,7 + 0,3 = 1", false,
     "p + q vaut 1 dans toute population à deux allèles, à l’équilibre ou non. Le test compare observés et théoriques.",
     "Existe-t-il une population où p + q ne vaudrait pas 1 ?"],
    ["Oui : 0,49 + 0,42 + 0,09 = 1", false,
     "Cette somme vaut 1 pour tout p : c’est (p + q)². Elle ne dit rien des escargots ; leurs effectifs observés, si.",
     "Ces trois nombres viennent-ils du recensement ou du calcul ?"]]),
    apres: { html: "Ligne de copie : « Les effectifs observés (580, 240, 180) diffèrent des effectifs théoriques (490, 420, 90) : la population n’est pas en équilibre. » (forme indicative) Une condition manquait : laquelle, et comment elle agit, c’est la leçon suivante." } } }
```
Avant : deux colonnes (observé, théorique), aucune colonne « écart », aucune ligne encadrée. Les deux leurres sont
des égalités vraies qui ne testent rien : l'écran ne les contredit pas. Le retour juste ne nomme pas la
condition manquante (§1.6, l'ancienne leçon l'affirmait à tort).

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
**Non affichés** : l'exemple de la brachydactylie et le rapport 3 : 1 attribués à Yule (absents de ces deux pages)
[À VÉRIFIER] ; « fier de l'inutilité de ses travaux » (bible ; sans pari, B4).

### 9.2 Données affichées et leur statut

Toutes les populations de la leçon (escargots, énigme, rappel, `UNE`, oiseaux de `conditions`) sont
**inventées** et dites « population d'étude » ; leurs nombres sont choisis pour que chaque leurre donne une valeur
fausse et distincte (§3.4). Les nombres des sujets ne sont affichés qu'en partie 9, après transcription.

### 9.3 Ce qui n'est pas vérifié (rien de ceci ne s'affiche avant vérification)

- **Les deux énoncés ne sont ni transcrits ni relus par un second lecteur.** Ils ne sont connus que par le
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
  (programme 2007, unité 4, non relu pour ce point).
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
   dès maintenant. Raison : une citation ne se reformule pas ; un barème cite son sujet (B6).
4. **Le carré p², 2pq, q² aux aires proportionnelles** (option `prop` de `rencontre`). *Par défaut : non en v1.*
   Raison : un changement par étape ; avec un allèle rare la colonne q devient invisible ; l'identité est
   montrée en formule à `somme`.
5. **La simulation d'urne de la bible.** *Par défaut : remplacée par `generations` (valeurs calculées).*
   Raison : pas de type nouveau ; le hasard d'échantillonnage est la dérive, objet de la suite.
6. **Hardy-Weinberg pour un gène lié à X.** *Par défaut : hors leçon* tant qu'un sujet ou le programme ne le
   montre pas. Raison : le cadre ne détaille pas « quelques cas » ; aucun sujet connu.
7. **Règle d'arrondi des effectifs théoriques.** *Par défaut : au plus proche, l'écart de somme sur la classe la
   plus nombreuse* (reproduit 3 280 / 1 539 / 181) ; gabarits sans ,5. Raison : seule règle simple qui redonne les
   valeurs du résumé ; à remplacer par celle du corrigé dès transcription.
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
