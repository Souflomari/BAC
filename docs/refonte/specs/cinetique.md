# Spec v3 : la cinétique (`pc/transformations-lentes-rapides` et `pc/suivi-temporel-vitesse`)

> Plan d'auteur pour la leçon pilote `/pilote/cinetique` (fichiers `cinetique-*.js`), qui couvre les
> **deux premiers chapitres de chimie de l'année**, « 1- Transformations lentes et transformations
> rapides » et « 2- Suivi temporel d'une transformation - vitesse de réaction » (sous-domaine 1 de la
> chimie). Contenus minés, non portés : `content/pc/transformations-lentes-rapides/` et
> `content/pc/suivi-temporel-vitesse/` (`lesson.md`, `items.yaml` : 18 et 6 `misconceptions`). Place :
> carte [`10-premier-semestre.md`](../10-premier-semestre.md) (tableau, lignes 4 et 5 ; chapitres déjà
> passés en classe, à réviser) ; file Antigravity, ligne 9 « cinétique ». Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md` §2 et §5. Modèles de forme : [`rlc-libre.md`](rlc-libre.md),
> [`dosage-acido-basique.md`](dosage-acido-basique.md). Fiches : bible C1 et C2
> (`docs/bible/03-chimie.md`, l. 187-328). Sujets : `docs/sujets/pc/suivi-temporel-vitesse.md` (2021 N,
> 2024 N, vérifiés), `transformations-lentes-rapides.md` (2010 N, vérifié), `controle-catalyse.md`
> (2025 N : ce qui appartient à un autre chapitre).
>
> **Les deux chapitres tiennent en 35 étapes, sans marge** (§3.2) : 35 étapes, 33 questions (5 paris de
> prédiction, 28 questions à bonne réponse), une manipulation (le curseur de `ralentit`), 7 gabarits. Si
> le propriétaire préfère deux leçons, la coupe naturelle est après la partie 4 (§10, point 1).
>
> **Aucune scène d'un type nouveau** : `courbe` (de `dipole-rc-scenes-b.js`), `solution` (de
> `transformations-non-totales-scenes-a.js` et `-b.js`), `dosage` et `table` (de `dosage-scenes-a.js` et
> `-c.js`), `bac`, `quiz`, `end` se copient et s'adaptent (§3.5). **Une adaptation lourde est à
> trancher** : le jeu `chocs` de `solution` (deux loupes, compteurs de chocs), §10 point 6.
>
> **Tout nombre est à recalculer par le code** (`cinetique-outils.js`) ; les valeurs écrites ici sont des
> contrôles faits à la main, avec leur calcul au §9.1. La courbe de la leçon est un **modèle** (§3.1),
> jamais présentée comme une mesure.

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

De 1ère Bac (bible C1 et C2, tableaux de prérequis, [SEC]) : couple oxydant/réducteur et demi-équation ;
tableau d'avancement et réactif limitant ; dosage direct et équivalence ; conductance G = k·σ ; la
dérivée comme pente de la tangente (maths). Rien des leçons de chimie déjà en ligne : elles viennent
après dans le programme. Cette leçon prend leurs **notations** (tableau « état initial / en cours / état
final », x, x_max, x_f, concentrations entre crochets) et leurs **types de scènes**.

**Ce que la suite attend d'elle** (`transformations-non-totales.md`, §1.1 et §3) : le tableau
d'avancement, x_max par le réactif limitant, et deux idées qu'il ne faut pas contredire : « vitesse et
avancement final sont deux questions séparées » (étape `vitesse-avancement` de cette leçon-là) et « le
catalyseur ne change pas l'état final » (`catalyseur`). Ici, `chaud-pari` les prépare, **borné à une
transformation totale** : chauffer ne change pas x_max, fixé par le réactif limitant. La phrase n'est
jamais dite en général : la constante d'équilibre dépend de la température (sous-domaines 2 et 3), et
« chauffer ne change pas l'état final » serait à désapprendre. La leçon suivante introduit x_f < x_max ; celle-ci **définit t_{1/2} avec x_f** et dit qu'ici
x_f = x_max parce que la transformation est totale. Ainsi rien ne sera à désapprendre.

**Le fil : « la même goutte prend de plus en plus de temps ».** Dans l'horloge de Harcourt et Esson,
chaque goutte de thiosulfate correspond à la même quantité de diiode formée, donc au même Δx. Le temps
entre deux bleus s'allonge : la vitesse baisse. Pourquoi ? Parce que l'eau oxygénée s'épuise. Ce fil
revient dans `points`, `ralentit`, `demi` et `retour-horloge`.

### 1.2 Le nom et les capacités officielles

Sous-domaine 1 « Transformations rapides et transformations lentes d'un système chimique », poids
6 % en PC (`pc-pc.yaml` l. 67), 6 % en SM (`pc-sm.yaml` l. 68), 7 % en SVT (`pc-svt.yaml` l. 70).
Annexe des contenus, mot pour mot (PC p. 23, `pc-pc.yaml` l. 523-524 ; SM `pc-sm.yaml` l. 537-538) :
chapitre 1 : « - Rappels sur les couples Ox/Red et écriture des équations de réactions d'oxydo-réduction
en utilisant le symbole ⇄ dans l'écriture de la demi-équation caractéristique d'un couple Ox/Red. »,
« - Mise en évidence expérimentale des transformations lentes et des transformations rapides. »,
« - Mise en évidence expérimentale des facteurs cinétiques : température et concentration des réactifs » ;
chapitre 2 : « - Tracé des courbes d'évolution de la quantité de matière ou de la concentration d'une
espèce chimique ou de l'avancement d'une réaction au cours du temps : Utilisation du tableau descriptif
d'évolution d'un système chimique et exploitation d'expériences. », « - Vitesse de réaction : Définition
de la vitesse volumique de réaction exprimée en unité de quantité de matière par unité de temps et de
volume : v = (1/V).dx/dt avec x avancement de la réaction et V volume de la solution. », « - Evolution de
la vitesse de réaction au cours du temps. », « - temps de demi-réaction noté (t1/2) : sa définition et
méthodes de sa détermination - choix d'une méthode de suivi d'une transformation selon la valeur de
(t1/2). », « - interprétation au niveau microscopique : o interprétation de la réaction chimique en
termes de chocs efficaces. o interprétation de l'influence de la concentration des entités réactives et
de la température sur le nombre de chocs efficaces par unité de temps. » TP (PC p. 28, l. 553-554 ; SM
p. 29, l. 567-568) : « 1- Mise en évidence des facteurs cinétiques » et « 2- Suivi temporel d'une réaction
chimique par mesure de la conductance. » (« … déterminer le temps de demi-réaction (t1/2). »). **Le cadre
SVT n'a pas d'annexe** (`pc-svt.yaml` l. 418).

**Les identifiants diffèrent entre PC/SM et SVT à partir de 2.1.2.6** : un même numéro ne désigne pas la
même capacité. Les gabarits portent donc deux jeux d'identifiants (§8). Libellés (PC, mot pour mot ;
`pc-pc.yaml` l. 385-386 et 391-401 ; SM identiques l. 400-401 et 406-416 ; SVT l. 305-306 et 311-322) :

| PC, SM | SVT | Libellé (PC ; écart SVT entre crochets) | Étapes |
|---|---|---|---|
| `2.1.1.1` | `2.1.1.1` | Ecrire l'équation de la réaction modélisant une transformation d'oxydoréduction et identifier les deux couples intervenants. | `sav-test`, `demi-h2o2`, `bilan` |
| `2.1.1.2` | `2.1.1.2` | Déterminer, à partir des résultats expérimentaux, l'influence des facteurs cinétiques sur la vitesse de réaction. | `deux-vitesses`, `facteurs`, `exces-pari`, `chaud-pari`, `bac-vf` |
| `2.1.2.1` | `2.1.2.1` | Justifier les différentes opérations réalisées lors du suivi de l'évolution temporelle d'un système et exploiter les résultats expérimentaux. | `trempe`, `equivalence` |
| `2.1.2.2` | `2.1.2.2` | Repérer l'équivalence lors d'un titrage et l'exploiter. | `equivalence`, `rappel` |
| `2.1.2.3` | `2.1.2.3` | Exploiter les différentes courbes d'évolution de la quantité de matière d'une espèce chimique, sa concentration, l'avancement de réaction, sa conductivité électrique, sa conductance, la pression ou le volume d'un réactif ou d'un produit. [SVT : « … ou de sa concentration, ou de l'avancement de la réaction. » seulement] | `points`, `demi-n` (toutes) ; `methode`, `sigma`, `bac-2c` (PC, SM) |
| `2.1.2.4` | `2.1.2.4` | Dresser le tableau d'avancement d'une réaction et l'exploiter. | `tableau`, `chaud-pari` (x_max fixé par le limitant), `bac-2a` |
| `2.1.2.5` | `2.1.2.5` | Connaître l'expression de la vitesse volumique de réaction. | `v-def`, `bac-v` |
| — | `2.1.2.6` | [SVT seulement] Connaître les facteurs cinétiques : concentration des réactifs et température. | `facteurs` |
| `2.1.2.6` | `2.1.2.7` | Connaître l'influence de la concentration des réactifs et de la température sur la vitesse volumique de réaction. | `facteurs`, `exces-pari`, `chaud-pari`, `chaud-demi` (en application, avec 2.1.2.10) |
| `2.1.2.7` | `2.1.2.8` | Interpréter qualitativement la variation de la vitesse de réaction à l'aide d'une des courbes d'évolution tracées. [SVT : « … ou des résultats expérimentaux. »] | `points`, `ralentit` |
| `2.1.2.8` | `2.1.2.9` | Déterminer graphiquement la valeur de la vitesse volumique de réaction. | `tangente-0`, `tangente-t1`, `bac-v` |
| `2.1.2.9` | `2.1.2.10` | Définir le temps de demi-réaction t_1/2 . | `demi`, `bac-2b` |
| `2.1.2.10` | `2.1.2.11` | Déterminer le temps de demi-réaction graphiquement ou en exploitant des résultats expérimentaux. | `demi`, `demi-n`, `chaud-demi`, `bac-demi` ; `sigma`, `bac-2c` (PC, SM) |
| `2.1.2.11` | — | [PC, SM seulement] Interpréter l'influence de la concentration de l'un des réactifs et/ou de la température sur le nombre de chocs efficaces par unité de temps. | `chocs`, `chocs-chaud` |
| — | `2.1.2.12` | [SVT seulement] Connaître l'influence de la concentration des réactifs et de la température sur le temps de demi-réaction. | `chaud-demi` (température) ; concentration : §9.3 point 4 |

En PC et SM, l'effet de la température sur t_{1/2} n'est pas une capacité à part : `chaud-demi` y est une
application de 2.1.2.6 (le sens) et de 2.1.2.10 (la lecture), et les gabarits le déclarent ainsi.

Écart de graphie sans effet : SVT écrit « Écrire » (2.1.1.1). Le cadre SVT ne contient pas les chocs
efficaces ni la conductivité, la pression et le volume parmi les courbes de suivi (`pc-svt.yaml` l. 421).

### 1.3 Hors cadre, qu'on n'enseigne pas

- **La catalyse.** L'annexe du chapitre 1 ne nomme que deux facteurs (« température et concentration des
  réactifs », PC p. 23) ; SVT 2.1.2.6 aussi. Le catalyseur est rangé au sous-domaine 4 : `pc-pc 2.4.1.6`
  (« Savoir que le catalyseur est une espèce qui augmente la vitesse d'une réaction chimique sans
  modifier l'état d'équilibre du système. », p. 16) et `2.4.2.8` (« Connaitre les rôles accélérateur et
  sélectif du catalyseur. », p. 17) ; SM `2.4.1.6`, `2.4.2.8` ; SVT `2.4.8.7`, `2.4.9.8`. Les sujets 2023 N
  §3 et 2025 N Partie 2 (courbe de l'expérience catalysée) relèvent donc du sous-domaine 4, en fin
  d'année, et non du chapitre suivant (qui est le sous-domaine 2, transformations non totales).
- **La spectrophotométrie** (sept occurrences dans l'ancienne leçon) : absente de `2.1.2.3` (bible C2,
  « À trancher »). Retirée.
- **La loi de vitesse, l'ordre, l'énergie d'activation, Arrhenius** : aucun tiret. [DÉDUIT : silence du
  cadre.] La courbe exponentielle de la leçon est un modèle du code ; l'élève n'en voit jamais la formule.
- **La surface de contact (état divisé), la lumière, le solvant** comme facteurs : le cadre n'en nomme
  que deux. [DÉDUIT : silence du cadre ; le sujet 2011 N parle de « poudre de Zinc » sans le demander.]
- **La vitesse de disparition d'un réactif** : le cadre ne définit que la vitesse volumique de réaction.
  [DÉDUIT.]
- **Le pH comme grandeur de suivi** : absent de la liste de `2.1.2.3`. [DÉDUIT.]
- **« Choix d'une méthode de suivi selon la valeur de (t1/2) »** : contenu d'un tiret de l'annexe (PC
  p. 23, `pc-pc.yaml` l. 524 ; SM l. 538), **sans capacité correspondante** ; non enseigné, faute de
  source sur le critère attendu (§9.3 point 11 ; une ligne « pour aller plus loin » reste possible, §10
  point 11).
- **Le piège « t_{1/2} lu à x_max/2 quand la courbe finit à x_f »** : il suppose une transformation limitée
  (chapitre suivant, sous-domaine 2 ; puis l'estérification, sous-domaine 4, C10). Ici toutes les transformations sont totales ; la définition
  par x_f/2 le désamorce d'avance. Le piège jumeau de cette leçon est σ₀/2 (`sigma`, `bac-2c`).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Parties 0-3, 5-8, 10, 12 | toutes | toutes | toutes |
| Partie 4 (chocs efficaces, 2 étapes) | `2.1.2.11` | idem | **retirée** (bouton « Passer à la suite », forme `deux-voies` de `noyaux-moteur.js`, comme la partie 8 de la leçon dosage) |
| Partie 9 (conductance, 2 étapes) | `2.1.2.3` | idem | **retirée** (même bouton) |
| Au bac | 2024 N (toutes les étapes) ; 2021 N (`bac-2a`, `bac-2b`, `bac-2c`) | idem | 2024 N ; 2021 N : `bac-2a`, `bac-2b` (`bac-2c` retirée). Ce sont des sujets PC (NS 28F) ; les sujets SVT sont des NS 27F (`pc-svt.yaml` l. 417). La partie s'intitule donc en SVT « Sujet de la filière Sciences physiques, 2024 N » (et 2021 N), jamais « Au bac » sans précision, tant qu'aucun sujet SVT de cinétique n'est transcrit |
| Étapes vues | 35 | 35 | 30 (rappel 12ᵉ sur 30 : 40 %) |

Retours de rétroaction sans « chocs » en SVT (`ralentit` : « sa concentration diminue » suffit). Réserve
SVT : le cadre transcrit porte « Filière : Sciences agronomiques » [NC] (`pc-svt.yaml` l. 417) ; aucun
sujet SVT de cinétique n'est transcrit.

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `horloge`, histoire à prédire, B8).** Dans les années 1860, à Oxford, Harcourt et
Esson mélangent de l'eau oxygénée, des ions iodure, un acide et de l'empois d'amidon. Le diiode qui se
forme bleuit l'empois. Ils ajoutent une goutte de thiosulfate de sodium : elle détruit aussitôt une
quantité fixe de diiode, et le bleu disparaît. Puis il revient ; une autre goutte, toujours la même, et
ainsi de suite. **L'élève parie** : la durée avant le bleu suivant sera-t-elle la même, plus longue,
plus courte ? Révélation : les durées s'allongent sans cesse, et à la fin le bleu ne revient plus
(source [V], §9.2). **La question qui reste ouverte : pourquoi la même goutte prend-elle de plus en plus
de temps ?**

**Le retour (`retour-horloge`, partie 10).** Une goutte détruit toujours la même quantité de diiode :
chaque bleu marque le même Δx. Si le même Δx demande plus de temps, la vitesse baisse. Elle baisse parce
que l'eau oxygénée, le réactif limitant, s'épuise (PC, SM : moins de chocs efficaces par seconde). Quand
il n'en reste plus assez pour une goutte entière, le bleu ne revient plus : x a atteint x_max. La phrase
forte : « La même goutte prend plus de temps parce qu'il reste moins d'eau oxygénée. »

---

## 3. La chaîne des idées

1. Énigme : la même goutte, des durées qui s'allongent → 2. la réaction : deux couples, une équation
(H₂O₂ + 2I⁻ + 2H₃O⁺ → I₂ + 4H₂O) → 3. deux réactions dans le même bécher, l'une lente, l'autre rapide :
la famille ne fixe pas la vitesse → 4. les résultats de quatre béchers : plus chaud ou plus concentré,
plus vite, même pour un réactif en excès → 5. (PC, SM) les chocs efficaces : chauffer donne un peu plus
de chocs et surtout une plus grande part de chocs assez énergétiques ; concentrer donne plus de chocs,
la même part efficace → 6. suivre : prélever, tremper, doser le diiode ;
x = n(I₂) ; l'équivalence donne n(I₂) → 7. les points x(t) : la courbe s'infléchit vers x_max → (pause et
rappel) → 8. v = (1/V)·dx/dt, la même quel que soit le volume → 9. v est la pente de la tangente divisée
par V ; maximale au début → 10. elle baisse parce que le réactif limitant s'épuise → 11. t_{1/2}, lu à x_f/2,
bien avant la moitié de la durée ; le même sur n'importe quelle espèce → 12. à 40 °C (transformation
totale) : même x_max, t_{1/2} plus court → 13. (PC, SM) suivre sans prélever : une grandeur affine en x, t_{1/2} à mi-chemin entre la valeur
initiale et la valeur finale → 14. retour → 15. le bac.

### 3.1 La figure-clé : x(t) du mélange de la leçon (scène `courbe`, jeu `xt`)

**Le mélange de la leçon** (valeurs choisies, §10 point 3) : V = 200 mL ; n₀(H₂O₂) = 2,0 mmol (limitant) ;
n₀(I⁻) = 40 mmol (excès) ; H₃O⁺ en excès ; 20 °C. D'où x_max = 2,0 mmol. **Modèle du code** :
x(t) = x_max·(1 − e^(−t/τ)) avec τ = 10 min (pseudo-ordre 1 en H₂O₂, ce que Harcourt et Esson ont mesuré,
§9.2) ; t_{1/2} = 6,9 min ; à 40 °C, τ′ = τ/3 (choix du modèle, **non sourcé** : seul le sens est un fait). Le
modèle néglige la baisse de n(I⁻) (de 40 à 36 mmol). La scène dit « courbe de la leçon (modèle) » en
note ; aucun texte ne dit « on a mesuré ».

**Repère** : t de 0 à 40 min, traits principaux tous les 10 min, secondaires tous les 2 min ; x de 0 à
3,0 mmol, principaux tous les 0,5 mmol, secondaires tous les 0,1 mmol (le haut de l'axe à 3,0 et non 2,4 :
sa moitié, 1,5 mmol, tombe loin de x_f/2 et donne le leurre de `demi`, §9.1). **Quadrillage** principal et
secondaire (nouveau paramètre `grille`, §3.5) : `tangente-t1`, `demi`, `demi-n` demandent une lecture.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `points` | points à 0 et 4 min, leur prolongement en pointillés et un repère vertical à 8 min ; au `reveal`, les points 6, 8, 10, 14, 20, 30, 40 min paraissent un à un (tous sous le prolongement : aucun point avant 4 min, celui de 2 min serait au-dessus, §9.1), puis la droite x = x_max |
| 2 | `rappel` | la courbe lisse passe par les points (`curve:1`) |
| 3 | `v-def` | l'étiquette v = (1/V)·dx/dt (`vdef:1`) |
| 4 | `tangente-0` | au `reveal`, la tangente en t = 0 (`tg0:1`) |
| 5 | `tangente-t1` | `tg0:0` ; la tangente en t₁ = 10 min et son point (`tg1:1`) |
| 6 | `ralentit` | curseur t libre (la tangente suit, sa pente s'affiche, jamais x) ; au `reveal`, n(H₂O₂)(t) en pointillés (`nh:1`) |
| 7 | `demi` | `tg1:0`, `nh:0`, `xmax:1` (aucune tangente) ; au `reveal`, la droite x = x_f/2, puis la verticale et « t_{1/2} » (`demi:1`) |
| 8 | `demi-n` | rien ne change avant la réponse (question sur le texte seul) ; au `reveal`, l'encart n(I⁻)(t), de 35 à 40 mmol (`ni:1`), la droite n(I⁻) = 38 mmol et la même verticale |
| 9 | `chaud-pari` | `ni:0` ; au `reveal`, la courbe à 40 °C se trace (`gh:1`) |
| 10 | `chaud-demi` | au `reveal`, la verticale t_{1/2} de la courbe à 40 °C (`demi2:1`) |

**Ses deux paris** : `points` (le point à 8 min, sur le prolongement, dessous, au-dessus ? Le prolongement
y vaut 1,32 mmol, sous x_max : seul le ralentissement de l'horloge permet de trancher) et `chaud-pari` (le
palier à 40 °C, plus haut, le même, plus bas ?).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | La réaction | Réaction | 2 |
| 3 | Lente ou rapide | Lente, rapide | 3 |
| 4 | Les chocs efficaces (PC, SM) | Chocs | 2 |
| 5 | Suivre la transformation | Suivre | 4 |
| 6 | La vitesse | Vitesse | 5 |
| 7 | Le temps de demi-réaction | t_{1/2} | 2 |
| 8 | Plus chaud | Plus chaud | 2 |
| 9 | Suivre sans prélever (PC, SM) | Conductance | 2 |
| 10 | Retour à l'énigme | Retour | 1 |
| 11 | Au bac | Au bac | 7 |
| 12 | Bilan | Bilan | 3 |

**35 étapes** (30 en SVT). Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une `ok`,
indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 14ᵉ étape
sur 35 (40 %)**, précédé de la pause. A7 : les seules étapes sans action sont `retour-horloge` et `fin`.

### 3.3 Notations et écritures (tenues partout)

Relevé des sujets : x, x_f, x_max (2021, 2024) ; « $t_{1/2}$ le temps de demi-réaction » (2021, 2024, 2025) ;
« la vitesse volumique de la réaction » (2021, 2024) ; V (2024), V₀ (2021) pour le volume du mélange ;
unités imposées « mmol.L⁻¹.h⁻¹ » (2024), « mol.m⁻³.min⁻¹ » (2021) ; σ en S.m⁻¹ (2021), G en S (2010) ;
H₃O⁺ dans l'équation de 2011 N (`_incoming/pc-2011-n.md`, bloc 1, vérifié) ; **H⁺** dans 2022 N, Exercice 1,
Partie 1, questions 2.1 et 2.2 (« 2H₂O(ℓ) ⇄ O₂(g) + 4H⁺(aq) + 4e⁻ », `docs/sujets/pc/electrolyse.md` l. 241 et
251, relu) et dans le corrigé 2010 (« O₂ + 4H⁺ + 4e⁻ », `_incoming/pc-2010-n.md` l. 630, d'après la critique,
non relu) ; équation bilan d'une transformation totale écrite avec → (2010 N, 2021 N) mais avec ⇄ en
2011 N (`_incoming/pc-2011-n.md` l. 658, d'après la critique). **La leçon écrit** : x, x_max, x_f,
**t_{1/2} partout où l'élève lit** (comme les sujets et le cadre, pc-pc 2.1.2.9 : c'est ce qu'il écrira) ;
v ; V ; [H₂O₂] ; les demi-équations du couple avec ⇄ (annexe) ; les demi-équations **orientées** de
`bilan` (ce qui se passe dans le bécher) et l'équation bilan avec → ; **H₃O⁺** dans la leçon (§10 point 4),
en disant une fois, dans l'`apres` de `demi-h2o2`, que les sujets écrivent aussi H⁺ ; **H⁺ n'est jamais
compté faux**, ni ⇄ dans une équation bilan (gabarit 1) ; les états (aq), (ℓ) dans les formules
détachées ; les unités avec le point médian (mmol·L⁻¹·min⁻¹) dans le texte, **la graphie des sujets**
(« mmol.L⁻¹.h⁻¹ », « S.m⁻¹ ») dans les citations et les lignes de copie (`bac-v`, `bac-2c`).

**Formules détachées, à 390 px** : l'équation bilan se coupe à la flèche (deux rangées de `tex` :
« H₂O₂ + 2I⁻ + 2H₃O⁺ » puis « → I₂ + 4H₂O ») ; la demi-équation de H₂O₂ se coupe à ⇄ si le contrôle la
refuse ; v = (1/V)·dx/dt, x = n(I₂), G = −0,72·x + 2,5 × 10⁻³ tiennent sur une ligne.

### 3.4 Les définitions de la leçon

- **Lente / rapide** : une transformation est rapide si elle paraît achevée dès le mélange ; lente si on
  peut suivre son évolution avec nos moyens usuels (bible C1, idée-clé [PROPRE] ; libellé à vérifier,
  §9.3 point 6). Le cadre ne donne pas de définition.
- **t_{1/2}** : la durée au bout de laquelle x atteint la moitié de sa valeur finale, x(t_{1/2}) = x_f/2 ; ici
  x_f = x_max (bible C2 ; définition officielle non trouvée, §9.3 point 5).
- **v** = (1/V)·dx/dt (annexe, mot pour mot ci-dessus).

### 3.5 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `courbe` | `dipole-rc-scenes-b.js` (`courbe` : tangente, lecture, fantôme) | **adaptée** | jeu `xt` (§3.1) : `grille` (quadrillage principal et secondaire, **nouveau** : aucune scène de leçon n'en a ; les exercices en ont un, `Grille.tsx`), `pts` (points de prélèvement, un par un), `prol` (prolongement), `xmax`, `tg0`, `tg1` (tangente en un instant quelconque : généralise la tangente à l'origine), `ctl:'t'` (curseur : tangente et pente), `nh`, `ni` (encart), `demi`, `gh` (40 °C), `demi2`, `vdef` ; jeu `g10` (sujet 2010 : axe G en mS et t en min, droites G₀, G_f, G(t_{1/2}) ; **pas de courbe**, la figure n'est pas mesurée, §9.3 point 9) ; jeu `s24` (figure 1 du sujet 2024 redessinée : 6 × 5,5 divisions, 1 div = 40 h et 0,1 mmol, sous-quadrillage de 10 carreaux, la croix à 60 h, la droite (T), le palier sans pointillé ; courbe du modèle calé, §9.1) |
| `solution` | `transformations-non-totales-scenes-a.js` (jeu `becher`) et `-b.js` (`duo`) | **adaptée** | jeu `horloge` (un bécher, teinte `s-a` quand le diiode est là, `f-b` sinon ; compteur de gouttes ; rangée de barres, une par intervalle entre deux bleus, **sans graduation ni nombre** ; `bl` nombre de bleus, `fin` « le bleu ne revient plus ») ; jeu `quatre` (béchers A, B, C, D : température, concentration, durée avant le premier bleu ; `d` masque la durée de D) ; jeu `chocs` (PC, SM : deux loupes « 20 °C » et « 40 °C », glyphes H₂O₂ et I⁻ en même nombre, tics à graine fixe, éclairs aux chocs, compteurs « chocs » et « chocs efficaces » : 30 et 3 à 20 °C, 31 et 12 à 40 °C, pour que la part énergétique domine comme dans la réalité ; **adaptation lourde**, §10 point 6) |
| `dosage` | `dosage-scenes-a.js` (jeu `chaine`) | **adaptée** | jeu `suivi` : le mélange et son chronomètre, la pipette de 10,0 mL, le bécher d'eau glacée, la burette de thiosulfate, le bécher de dosage avec empois (bleu puis incolore à l'équivalence) ; `ch` met en valeur un maillon |
| `table` | `dosage-scenes-c.js` | **adaptée** | jeu `cin` : colonnes H₂O₂, I⁻, H₃O⁺, I₂, H₂O ; lignes état initial, en cours, état final ; `cache` masque la colonne I₂ jusqu'au `reveal` de `tableau` |
| `bac` | `transformations-non-totales-scenes-d.js` | **adaptée** | jeu `redox` (les deux couples, les demi-équations ligne à ligne : `demi-h2o2`, `bilan`, dont la deuxième ligne reste cachée jusqu'au `reveal`) ; jeu `s21` (énoncé et données de 2021 N, la copie ligne à ligne) |
| `quiz`, `end` | `dosage-scenes-c.js` | **telles quelles** | contenus seulement |

**Aucune scène nouvelle.** Outils : `outilsScene`, `fr`, `sciF` importés comme dans la leçon dosage.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre ; ce qui n'apparaît qu'**après** ; les
trois options (✓ juste ; ✗ leurre → conception du §6). Les trois options ont toujours la même forme :
**toutes nues, ou toutes les trois justifiées** ; une raison va dans `fb`, l'indice ou `apres`, jamais dans
une ou deux options seulement. Un vrai/faux garde deux options d'une valeur et une de l'autre, jamais
l'isolée pour la bonne réponse. Capacités : ids PC/SM.

### Partie 0 · Ce qu'il faut savoir (scène `bac`, jeu `redox`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis 1ère Bac) · `ctl:'saut'` | « Ce qu'il faut savoir » ; « Le couple I₂/I⁻ » ; texte : un oxydant capte des électrons. Rien d'autre. | la demi-équation écrite ; « on conserve les éléments, puis les charges » | « La demi-équation du couple I₂/I⁻ ? » ✓ I₂ + 2e⁻ ⇄ 2I⁻ · ✗ I₂ + e⁻ ⇄ 2I⁻ (tlr.redox-conservation) · ✗ I₂ ⇄ 2I⁻ + 2e⁻ (+e-cote) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `horloge` · P · histoire · tag « années 1860 » · `solution` jeu `horloge` | entièrement rédigée au §5.1 | | |

### Partie 2 · La réaction (scène `bac`, jeu `redox`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `demi-h2o2` · Q (2.1.1.1) | « La réaction » ; « Le couple H₂O₂/H₂O » / « en milieu acide » ; texte : on dispose de H₃O⁺ et de H₂O pour équilibrer. Avant : l'horloge (aucune équation). | la demi-équation, la vérification des éléments (O : 4 = 4 ; H : 8 = 8) et des charges (0 = 0) ; « Les sujets écrivent aussi H⁺ : H₂O₂ + 2H⁺ + 2e⁻ ⇄ 2H₂O est juste aussi (bac 2022 N écrit 4H⁺ pour le couple O₂/H₂O). » | « La demi-équation du couple H₂O₂/H₂O ? » ✓ H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 4H₂O · ✗ H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 2H₂O (tlr.redox-conservation : on passe de H⁺ à H₃O⁺ sans ajouter l'eau) · ✗ H₂O₂ + 2H₃O⁺ ⇄ 4H₂O + 2e⁻ (+e-cote) |
| 4 `bilan` · D puis Q (2.1.1.1) | ligne : H₂O₂ + 2H₃O⁺ + 2e⁻ → 4H₂O (r : dans le bécher, H₂O₂ capte les électrons : l'oxydant ; → parce que la ligne dit ce qui se passe, le couple garde ⇄). **La deuxième ligne est cachée.** Avant : l'horloge (le diiode se forme). | la deuxième ligne paraît ; `apres.tex` : la somme, en deux rangées coupées à la flèche, H₂O₂ + 2I⁻ + 2H₃O⁺ → I₂ + 4H₂O ; « les électrons s'annulent : ils n'apparaissent pas dans l'équation » | « La deuxième ligne, côté iodure : » ✓ 2I⁻ → I₂ + 2e⁻ · ✗ I₂ + 2e⁻ → 2I⁻ (tlr.redox-combinaison : rôles inversés, la demi-équation de `sav-test` recopiée dans son sens d'écriture) · ✗ 2I⁻ + 2e⁻ → I₂ (+e-cote). Les électrons non annulés vont au gabarit 1 |

### Partie 3 · Lente ou rapide (scène `solution`, jeux `horloge` puis `quatre`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `deux-vitesses` · Q (annexe : mise en évidence ; 2.1.1.2) | « Lente ou rapide » ; l'horloge, bécher bleu ; texte : deux oxydoréductions dans le même bécher, (1) la formation du diiode (`bilan`), (2) sa destruction, I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻ ; « on dit que la destruction du diiode est rapide ». Aucune phrase ne décrit la durée de l'une ou de l'autre ; les mots « lente » et « rapide » ne sont pas encore définis. | `apres` : « La goutte efface le bleu dès qu'elle tombe ; le bleu met des minutes à revenir : la formation est lente. » ; les définitions du §3.4 ; [[lente\|transformation lente]], [[rapide\|rapide]] | « La destruction du diiode est dite rapide parce que… » ✓ « elle paraît achevée dès le mélange » · ✗ « on peut suivre son évolution pendant des minutes » (tlr.critere-temps-inverse) · ✗ « ce n'est pas une oxydoréduction » (tlr.famille-fixe-vitesse) |
| 6 `facteurs` · Q (2.1.1.2 ; SVT 2.1.2.6) · jeu `quatre`, `d:0` | « Les facteurs cinétiques » / « durée avant le premier bleu (modèle de la leçon) » ; trois béchers, même goutte : A « 20 °C · [H₂O₂]₀ = C · 84 s », B « 20 °C · 2C · 40 s », C « 40 °C · 2C · 13 s » ; D caché. | `apres` : A → B, plus concentré, 84 → 40 s ; B → C, plus chaud, 40 → 13 s ; `fort` : « Plus chaud ou plus concentré : la transformation va plus vite. » ; [[facteur\|facteur cinétique]] | « Pour voir l'effet de la température seule, compare… » ✓ « B et C » · ✗ « A et C » (tlr.variable-non-isolee) · ✗ « A et B » (+facteur-confondu : c'est la concentration qui change) |
| 7 `exces-pari` · P (2.1.1.2, 2.1.2.6) · `d:1` puis `reveal` | même scène ; le bécher D paraît : « 20 °C · C · deux fois plus d'ions I⁻ », durée masquée ; texte : « I⁻ est déjà en large excès dans A. » Avant : le `fort` de `facteurs`. | durée de D : 42 s ; `apres` : « Tout réactif compte, même en excès. » ; **conditionnel** (§9.3 point 2) : « Harcourt et Esson l'avaient mesuré : plus d'iodure, plus vite », affiché seulement après relecture du scan ; **repli** sans attribution : « Plus d'iodure, plus vite : la durée passe de 84 à 42 s. » | « Le premier bleu paraît dans D… » « au même instant que dans A » (+exces) · « plus tôt que dans A » · « plus tard que dans A » (tlr.facteur-mauvais-sens) |

### Partie 4 · Les chocs efficaces (PC, SM ; scène `solution`, jeu `chocs`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `chocs` · P (2.1.2.11) | « Les chocs efficaces » / « mêmes nombres d'entités · 20 °C à gauche · 40 °C à droite » ; deux loupes au repos, compteurs masqués ; texte : une réaction se fait par chocs entre entités ; un choc ne fait réagir que s'il a assez d'énergie : c'est un [[chocefficace\|choc efficace]] (l'annexe dit « chocs efficaces » sans détailler la condition ; l'orientation n'est ni dans 2.1.2.11 ni dans l'annexe p. 23 : **non dite**). | les tics défilent (10 tics) ; compteurs (modèle) : à gauche « chocs 30 · efficaces 3 », à droite « chocs 31 · efficaces 12 » (la plupart des chocs ne font pas réagir : la révélation réfute tlr.tout-choc-suffit) ; `apres` : « À 40 °C, un peu plus de chocs, et surtout une plus grande part assez énergétique. » ; note « une image, pas une mesure » | « En 10 tics, à 40 °C, les chocs efficaces sont… » « aussi nombreux » (tlr.temperature-concentration : seul le nombre d'entités compterait) · « plus nombreux » · « moins nombreux » (+trop-vite). Les raisons vont dans `fb` |
| 9 `chocs-chaud` · Q (2.1.2.11) | les compteurs du `reveal` précédent restent ; texte : « Revenons à 20 °C, avec deux fois plus d'entités par litre. » La concentration n'est pas à l'écran (les deux loupes ont les mêmes nombres). | `apres` : « Plus d'entités par litre : elles se rencontrent plus souvent, mais chaque choc n'a pas plus d'énergie. Température et concentration agissent par deux chemins différents. » | « À 20 °C, deux fois plus d'entités par litre : … » ✓ « plus de chocs, la même part efficace » · ✗ « autant de chocs, une plus grande part efficace » (tlr.froid-baisse-concentration : les mécanismes de T et de C échangés) · ✗ « plus de chocs, une plus grande part efficace » (tlr.temperature-concentration-confusion : le mécanisme de T prêté à C) |

### Partie 5 · Suivre la transformation (scènes `dosage` jeu `suivi`, `table` jeu `cin`, `courbe` jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `trempe` · Q (2.1.2.1) · `ch:'trempe'` | « Suivre la transformation » ; « Le mélange de la leçon » / « V = 200 mL · 20 °C » ; à t = 4 min, la pipette prélève 10,0 mL et les verse dans l'eau glacée ; texte : « On dosera ensuite le diiode du prélèvement. » Avant : les facteurs (partie 3). | `apres` : « Froid et dilution : les deux facteurs baissent ensemble ; la réaction devient assez lente (elle ne s'arrête pas) pour que n(I₂) ne bouge pas pendant le dosage. C'est la [[trempe\|trempe]]. » | « Pourquoi verser le prélèvement dans l'eau glacée ? » ✓ « pour ralentir assez la réaction pendant le dosage » · ✗ « pour détruire l'eau oxygénée qui reste » (tlr.froid-detruit) · ✗ « pour arrêter définitivement la réaction » (tlr.rapide-lente-absolu : « lente » prise pour « arrêtée ») |
| 11 `tableau` · D puis Q (2.1.2.4) · `table` jeu `cin`, `cache` sur la colonne I₂ | « Le tableau d'avancement » / l'équation coupée à la flèche ; ligne initiale : 2,0 mmol ; 40 mmol ; excès ; 0 ; excès. Lignes (deriv) : n(H₂O₂) = 2,0 − x (r : un H₂O₂ par x) ; n(I⁻) = 40 − 2x (r : coefficient 2). | colonne I₂ : x ; `apres` : x_max = 2,0 mmol (H₂O₂ limitant ; I⁻ ne s'annulerait qu'à 20 mmol) | « On saura mesurer n(I₂) dans le mélange. Alors… » ✓ « x = n(I₂) » · ✗ « x = n(I₂)/2 » (+coef) · ✗ « x = 2·n(I₂) » (+coef) |
| 12 `equivalence` · D puis Q (2.1.2.1, 2.1.2.2) · `dosage` jeu `suivi`, `ch:'burette'` | sous-titre « thiosulfate : 5,0 × 10⁻³ mol·L⁻¹ » ; texte : le bleu disparaît pour V_E = 13,2 mL. Lignes : I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻ (r : la réaction du dosage, rapide) ; à l'équivalence, n(S₂O₃²⁻) versé = 2·n(I₂) (r : les proportions de l'équation). | `apres` : « Le prélèvement est le vingtième du mélange : x(4 min) = 20 × 3,3 × 10⁻⁵ = 6,6 × 10⁻⁴ mol. » ; [[equivalence\|équivalence]] | « n(I₂) dans le prélèvement ? » ✓ 3,3 × 10⁻⁵ mol · ✗ 6,6 × 10⁻⁵ mol (+demi-oublie) · ✗ 1,3 × 10⁻⁴ mol (+demi-oublie, à l'envers) |
| 13 `points` · P (2.1.2.3, 2.1.2.7) · `courbe` jeu `xt` | entièrement rédigée au §5.2 | | |

### Partie 6 · La vitesse (scène `courbe`, jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `rappel` · V (pause, A8) | texte : « mi-parcours : une pause, puis un rappel » ; les points et la courbe lisse (`curve:1`) ; la question porte sur la partie 5, pas sur la figure. | `apres` : « Une réaction de dosage doit être rapide : chaque goutte réagit aussitôt, l'équivalence se lit à la goutte près. » | « Pour doser le diiode, la réaction avec le thiosulfate doit être… » ✓ « plus rapide que la réaction suivie » · ✗ « aussi lente que la réaction suivie » (tlr.famille-fixe-vitesse) · ✗ « plus lente que la réaction suivie » (tlr.suivi-consequence-inversee) |
| 15 `v-def` · D puis Q (2.1.2.5) | « La vitesse » / « V = 200 mL » ; lignes : v = (1/V)·dx/dt (r : la [[vitesse\|vitesse volumique]], définition du programme) ; unité : mmol·L⁻¹·min⁻¹ (r : x en mmol, comme l'axe, V en L, t en min ; la forme de 2024 N). Texte : un second bécher de 400 mL, mêmes concentrations : à chaque instant, x y est double. | `vdef:1` ; `apres` : « dx/dt double, V double : v ne dépend que des concentrations et de la température. » | « La vitesse volumique du bécher de 400 mL… » ✓ « est la même » · ✗ « est deux fois plus grande » (stv.vitesse-pente : 1/V oublié) · ✗ « est deux fois plus petite » (stv.vitesse-pente : on divise par le V doublé en oubliant que dx/dt double aussi) |
| 16 `tangente-0` · Q (2.1.2.8) | courbe lisse, quadrillage, **aucune tangente**. | `tg0:1` ; `apres` : « pente de la tangente : 0,20 mmol·min⁻¹ ; v(0) = 1,0 mmol·L⁻¹·min⁻¹ » (l'instant où la tangente rejoint le palier n'est pas écrit) | « La vitesse volumique à t = 0 se calcule avec… » ✓ « la pente de la tangente en t = 0, divisée par V » · ✗ « l'ordonnée x en t = 0, divisée par V » (tlr.vitesse-pente) · ✗ « la pente de la droite de 0 à 40 min, divisée par V » (stv.vitesse-pente : corde) |
| 17 `tangente-t1` · Q (2.1.2.8) | entièrement rédigée au §5.3 | | |
| 18 `ralentit` · M puis Q (2.1.2.7) · `ctl:'t'`, `need` : curseur porté au-delà de 20 min | curseur t de 0 à 40 min : la tangente suit, sa pente s'affiche (en mmol·min⁻¹), **jamais x(t)** ; texte : « Promène l'instant : regarde la pente. » La question paraît quand le curseur a servi. | `nh:1` : n(H₂O₂)(t) = 2,0 − x en pointillés ; PC, SM : « moins de H₂O₂ par litre : moins de chocs efficaces par seconde » | « La pente diminue, parce que… » ✓ « l'eau oxygénée s'épuise » (la concentration qui baisse va dans `fb`) · ✗ « le diiode formé gêne la réaction » (stv.vitesse-baisse-cause) · ✗ « le mélange se refroidit en réagissant » (stv.vitesse-baisse-cause) |

### Partie 7 · Le temps de demi-réaction (scène `courbe`, jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `demi` · Q (2.1.2.9, 2.1.2.10) | entièrement rédigée au §5.4 | | |
| 20 `demi-n` · Q (2.1.2.10) · `ni:0` | la figure de `demi` (t_{1/2} marqué sur x(t)) ; **aucun encart**. Texte seul : « On suit maintenant les ions iodure. n(I⁻) part de 40 mmol. » | `ni:1` : l'encart « n(I⁻) (mmol) », axe de 35 à 40, la courbe de 40 vers 36, la droite n(I⁻) = 38 mmol qui coupe l'encart au même t_{1/2} ; `apres` : « n(I⁻) = 40 − 2x ; à t_{1/2}, x = 1,0 mmol. t_{1/2} ne dépend pas de l'espèce suivie : c'est un instant de la transformation. » | « À t_{1/2}, n(I⁻) vaut… » ✓ « 38 mmol » · ✗ « 20 mmol » (+n0-sur-2 : réactif en excès) · ✗ « 39 mmol » (+coef) |

### Partie 8 · Plus chaud (scène `courbe`, jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `chaud-pari` · P (2.1.2.6, 2.1.1.2, 2.1.2.4) | « Plus chaud » / « mêmes quantités · 40 °C » ; la courbe à 20 °C entière, palier x_max = 2,0 mmol marqué (depuis `points`) ; `gh:0`. Avant : `demi-n`. | `gh:1` : la courbe à 40 °C monte plus vite et rejoint **le même palier** ; `apres` (`fort`) : « Pour une transformation totale, chauffer change la vitesse, pas x_max : il est fixé par le réactif limitant. » ; « Une question voisine au bac : 2025 N, 2-3, en fin d'année (sous-domaine 4). » (sans reprendre la justification par x_max : la transformation y est limitée) | « À 40 °C, le palier est… » « plus haut » (+etat-final) · « à la même hauteur » · « plus bas » (tlr.changer-condition-change-nature). Toutes nues ; les raisons (« chauffer forme plus de diiode », « la réaction n'est plus la même ») vont dans `fb` |
| 22 `chaud-demi` · Q (SVT 2.1.2.12, 2.1.2.11 ; PC, SM : application de 2.1.2.6 et 2.1.2.10) | les deux courbes et la droite x_f/2 = 1,0 mmol ; aucune verticale pour 40 °C. Texte : « Lis t_{1/2} sur la courbe à 40 °C. » | `demi2:1` (verticale à 2,3 min) ; `apres` : « Plus chaud : t_{1/2} trois fois plus court ici. Plus d'ions iodure : t_{1/2} plus court aussi (bécher D). » (concentration du réactif en excès seulement, §9.3 point 4) | « À 40 °C, t_{1/2} vaut… » ✓ « environ 2 min » · ✗ « environ 7 min » (stv.facteurs-mal-appliques : palier inchangé, donc t_{1/2} inchangé) · ✗ « environ 21 min » (tlr.facteur-mauvais-sens : t_{1/2} × 3) |

### Partie 9 · Suivre sans prélever (PC, SM)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 23 `methode` · Q (2.1.2.3) · `dosage` jeu `suivi`, `ch:'melange'` | « Suivre sans prélever » ; l'équation bilan ; texte : « On veut suivre la réaction en continu, sans prélèvement. » | `apres` : « I⁻ et H₃O⁺ disparaissent, aucun ion ne se forme : la conductance baisse avec x. Ici aucun gaz ne se forme ; si un gaz se formait, la pression ou le volume conviendraient (bac 2011 N : la pression). » | « On peut mesurer en continu… » ✓ « la conductance du mélange » · ✗ « le volume de gaz dégagé » (stv.methode-suivi) · ✗ « la pression dans le récipient » (stv.methode-suivi) |
| 24 `sigma` · D puis Q (2.1.2.3, 2.1.2.10) · `courbe` jeu `g10` | « Bac PC 2010, session normale » / « hydrolyse basique (saponification) d'un ester, suivie par conductance » ; droite G₀ = 2,5 mS, axes ; lignes : G = −0,72·x + 2,5 × 10⁻³ (r : question 3 du sujet) ; **donnée ajoutée, séparée des citations et marquée comme telle** : « On admet que la transformation est totale » (le sujet ne l'imprime pas ; c'est un fait du sous-domaine 4, pc-pc 2.4.2.4) ; x_f = n_B = C_B·V = 2,0 × 10⁻³ mol (r : n_E = n_B et la donnée admise). | droites G_f = 1,06 mS et G(t_{1/2}) = 1,78 mS ; `apres` : « t_{1/2} se lit à mi-chemin entre G₀ et G_f, pas à G₀/2 : G ne tombe pas à zéro. » | « À t_{1/2}, G vaut… » ✓ 1,78 mS · ✗ 1,25 mS (+g0-sur-2) · ✗ 1,06 mS (+xf-non-divise : x_f mis à la place de x_f/2). Le leurre « variation seule » (0,72 mS) est écarté ici : il reprendrait le coefficient 0,72 affiché dans la ligne précédente |

### Partie 10 · Retour à l'énigme

25 `retour-horloge` · `solution` jeu `horloge`, toutes les barres et « le bleu ne revient plus » ; à
droite, la courbe x(t) en vignette, sept repères Δx égaux sur l'axe x et les durées correspondantes sur
l'axe t · texte et `fort` du §2 ; sans action.

### Partie 11 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `bac` · Q · `courbe` jeu `s24` | « Au bac » ; « Sujet 2024 N, Exercice 1, Partie 1 » ; la figure 1 redessinée (axes chiffrés 40, 80 et 0,1, 0,2 comme l'original) ; questions 2 et 3 citées. En SVT, le titre est « Sujet de la filière Sciences physiques, 2024 N » (§1.4). | `apres` : « x_f ≈ 0,50 mmol, lu sur le palier (1 div = 0,1 mmol) » ; l'échelle des temps n'est pas écrite (elle sert le leurre de `bac-demi`) | « Pour la question 2, premier geste ? » ✓ « lire x_f sur le palier » · ✗ « lire x au point marqué de (T) » (+point-tangence) · ✗ « relever le milieu de l'axe des temps » (+moitie-fenetre) |
| 27 `bac-vf` · Q (2.1.1.2, 2.1.2.9) | question 1 citée entière (a, b, c) ; la question porte sur b. Figure sans aucune lecture. | `apres` : a vrai (la concentration est un facteur cinétique) ; c vrai (PC, SM ; SVT : « pas à ton programme ») ; rédaction « b : faux » | « b- est… » ✓ « faux : à 2 t_{1/2}, x n'a pas encore atteint x_f » · ✗ « faux : x atteint x_f à 2 t_{1/2}, mais pas toujours » (B-2demi : « toujours » rejeté, l'idée gardée) · ✗ « vrai : la seconde moitié dure t_{1/2}, comme la première » (B-2demi) |
| 28 `bac-demi` · Q (2.1.2.10) | question 2 citée ; axes chiffrés comme l'original (40, 80 h ; 0,1, 0,2 mmol), x_f ≈ 0,50 mmol (de `bac`) ; ce que vaut un carreau de temps n'est pas écrit. | droite x = 0,25 mmol, verticale, « t_{1/2} ≈ 24 h » ; la rédaction en trois lignes | « t_{1/2} = ? » ✓ 24 h · ✗ 6 h (+echelle-carreau : six carreaux lus 1 h chacun au lieu de 4 h) · ✗ 120 h (+moitie-fenetre). Le leurre « 60 h » (le point de (T) pris pour t_{1/2}) est écarté : 60 h est imprimé dans l'énoncé cité |
| 29 `bac-v` · D puis Q (2.1.2.5, 2.1.2.8) | question 3 citée ; « V = 200 mL » ; lignes : v = (1/V)·dx/dt (r : définition) ; dx/dt(t₁) = pente de (T) (r : (T) est la tangente en t₁) ; lecture de deux points de (T) : (0 ; 0,26 mmol) et (60 h ; 0,41 mmol). | ligne de copie : pente = (0,41 − 0,26)/60 = 2,5 × 10⁻³ mmol.h⁻¹ ; v = 2,5 × 10⁻³ / 0,200 = 1,25 × 10⁻² mmol.L⁻¹.h⁻¹ ; « l'expression littérale avant le nombre » | « v(t₁) = ? » ✓ 1,25 × 10⁻² mmol.L⁻¹.h⁻¹ · ✗ 2,5 × 10⁻³ mmol.L⁻¹.h⁻¹ (stv.vitesse-pente : 1/V oublié) · ✗ 3,4 × 10⁻² mmol.L⁻¹.h⁻¹ (stv.vitesse-pente : x(t₁)/t₁/V = 0,41/60/0,200). Les trois options sont calculées sur les deux points affichés |
| 30 `bac-2a` · Q (2.1.2.4) · `bac` jeu `s21` | « Sujet 2021 N, Exercice I, Partie 1 » ; données et question 1 citées ; copie vide. | ligne de copie : tableau en trois lignes, HO⁻ limitant, x_f = 1,0 × 10⁻³ mol | « x_f = ? » ✓ 1,0 × 10⁻³ mol · ✗ 1,0 × 10⁻² mol (+concentration-quantite : n₀/V₀) · ✗ 2,0 × 10⁻³ mol (+coefficient-oublie : Na⁺ et HO⁻ comptés tous deux ; remplace n₀·V₀, finitions du 8 décembre) |
| 31 `bac-2b` · Q (2.1.2.9) | question 2.1 citée ; la ligne de `bac-2a` reste. | ligne de copie : la définition | « La définition à écrire : » ✓ « la durée au bout de laquelle x atteint x_f/2 » · ✗ « la moitié de la durée de la transformation » (tlr.t-demi-def) · ✗ « la durée où chaque réactif a perdu la moitié de sa quantité » (+demi-vie) |
| 32 `bac-2c` · Q (2.1.2.3, 2.1.2.10) · PC, SM | question 2.2 citée ; « σ = 0,25 − 160 x » ; x_f (de `bac-2a`). Figure 1 **non redessinée**. | ligne de copie : σ(t_{1/2}) = 0,25 − 160 × 5,0 × 10⁻⁴ = 0,17 S.m⁻¹ ; « puis lire t_{1/2} sur la courbe à σ = 0,17 S.m⁻¹ » | « σ(t_{1/2}) = ? » ✓ 0,17 S.m⁻¹ · ✗ 0,125 S.m⁻¹ (+g0-sur-2) · ✗ 0,08 S.m⁻¹ (+variation-seule) |

### Partie 12 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 33 `q1` · V · copie fautive | « Une copie : “La réaction dure 40 min, donc t_{1/2} = 20 min.” Son erreur ? » Rien d'autre à l'écran. | | ✓ « t_{1/2} se lit à x_f/2, pas à la moitié de la durée » · ✗ « aucune : t_{1/2} est la moitié de la durée » (tlr.t-demi-def) · ✗ « t_{1/2} se lit quand chaque réactif a perdu la moitié de sa quantité » (B-demivie) |
| 34 `q2` · V · copie fautive | « Une copie : “v(20 min) = pente de la tangente en 20 min = 2,7 × 10⁻² mmol·min⁻¹, V = 200 mL.” Son erreur ? » (un autre instant que `tangente-t1` : on teste le geste, pas la reconnaissance) | `apres` : v = 0,14 mmol·L⁻¹·min⁻¹ | ✓ « il manque la division par V » · ✗ « il fallait prendre x(20 min), pas la pente » (tlr.vitesse-pente) · ✗ « aucune : v est la pente de x(t) » (stv.vitesse-pente) |
| 35 `fin` · `end` | six lignes : lente/rapide se juge à nos moyens d'observation ; plus chaud, plus concentré, plus vite, même l'excès ; (PC, SM) plus de chocs et plus de chocs efficaces ; suivre : prélever, tremper, doser, x = n(I₂) ; v = (1/V)·dx/dt, pente de la tangente, baisse quand le limitant s'épuise ; t_{1/2} à x_f/2 ; pour une transformation totale, x_max inchangé par la température. Renvois piège par piège (§8). | | |

---

## 5. Quatre étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `horloge` · pari de prédiction, histoire (étape 2)

- **Partie** : L'énigme. **Scène** `solution`, `set: { jeu: 'horloge', bl: 1, fin: 0, barres: 1 }`. Titre
  « Une horloge à diiode » ; sous-titre « eau oxygénée · ions iodure · acide · empois d'amidon ». Le
  bécher est bleu ; une barre (la durée avant le premier bleu), sans graduation ni nombre ; le compteur
  « goutte 1 ». Tag « années 1860 · Harcourt et Esson ».
- **Texte** : « Harcourt et Esson mélangent de l'eau oxygénée, des ions iodure et un acide. Le diiode qui
  se forme bleuit l'empois. Une goutte de thiosulfate détruit aussitôt une quantité fixe de diiode : le
  bleu disparaît, puis revient. Ils ajoutent chaque fois la même goutte. »
- **Question** (`BET`) : « La durée avant le bleu suivant, comparée à la première : »
  1. « la même » · fb : « Si la réaction gardait son rythme, oui. Elle ne le garde pas : chaque goutte
     attend plus longtemps que la précédente. »
  2. « plus longue » · fb : « C'est ce qu'ils ont noté : la durée entre deux bleus s'allonge sans cesse. »
  3. « plus courte » · fb : « La réaction n'accélère pas : chaque goutte attend plus longtemps que la
     précédente. »
- **Révélation** : `seq` bl 1 → 7 (une barre par 500 ms, chacune plus longue), puis `fin:1` : l'étiquette
  « le bleu ne revient plus » paraît après la dernière barre, jamais avant. Les longueurs viennent du
  modèle (§9.1) ; aucun nombre n'est écrit.
- **Après** (`fort`) : « La même goutte prend de plus en plus de temps. Pourquoi ? »
- Conceptions : (1) stv.allure-vitesse-fausse (vitesse constante) ; (3) stv.allure-vitesse-fausse (la
  réaction accélère). Le pari revient dans `points` (13) et `retour-horloge` (25).

### 5.2 `points` · pari de prédiction, figure-clé (étape 13)

- **Partie** : Suivre la transformation. **Scène** `courbe`, jeu `xt`,
  `set: { grille: 1, pts: [0, 4], prol: 1, xmax: 0, curve: 0 }`. Titre « x(t) du mélange » ; sous-titre
  « un point par prélèvement ». Deux points : (0 ; 0) et (4 min ; 0,66 mmol), celui de `equivalence` ; le
  prolongement en pointillés, qui sort du cadre vers 18 min ; un trait vertical fin à t = 8 min, sans
  valeur de x ; aucune droite x_max.
- **Texte** : « Chaque prélèvement, trempé puis dosé, donne un point. Le point à 4 min vient de ton
  dosage. » (x_max n'est pas rappelé : à 8 min, le prolongement vaut 1,32 mmol, sous x_max = 2,0 mmol ;
  le pari ne se tranche pas par un calcul, seulement par l'horloge.)
- **Question** (`BET`) : « Le point à 8 min sera… »
  1. « sur le prolongement » · fb : « Ce serait vrai si la réaction gardait son rythme. L'horloge a
     montré le contraire : la même goutte prenait de plus en plus de temps. »
  2. « sous le prolongement » · fb : « Oui : la réaction ralentit, comme les gouttes de l'horloge. »
  3. « au-dessus du prolongement » · fb : « Il faudrait que la réaction accélère. L'horloge a montré
     l'inverse : chaque goutte attendait plus longtemps. »
- **Révélation** : `seq` pts : les points 6, 8, 10, 14, 20, 30, 40 min, un par 300 ms, tous sous le
  prolongement (le point de 8 min à 1,10 mmol) ; puis `xmax:1` (la droite x = 2,0 mmol et son
  étiquette, après le dernier point). **Aucun point avant 4 min** : x(2 min) = 0,363 mmol serait
  au-dessus du prolongement (0,330), ce qui contredirait la phrase « tous dessous » (§9.1).
- **Après** : « Au-delà de 4 min, chaque point tombe sous le prolongement : la courbe s'infléchit et
  s'approche de x_max. »
- Conceptions : (1) stv.allure-vitesse-fausse (vitesse constante, leurre principal) ; (3)
  stv.allure-vitesse-fausse (accélère). Capacités 2.1.2.3, 2.1.2.7.

### 5.3 `tangente-t1` · question chiffrée, lecture sur la figure (étape 17)

- **Partie** : La vitesse. **Scène** `courbe`, jeu `xt`, `set: { grille: 1, curve: 1, tg0: 0, tg1: 1 }` :
  la tangente en t₁ = 10 min, tracée de t = 0 à t = 20 min, et son point de contact marqué d'une croix ;
  aucune lecture écrite sur la figure. Sous-titre « V = 200 mL ». Avant : le `apres` de `tangente-0`
  (« v(0) = 1,0 mmol·L⁻¹·min⁻¹ ») ; aucune valeur de l'étape suivante n'est à l'écran.
- **Texte** : « Calcule la vitesse volumique à t₁ = 10 min. Lis deux points de la tangente. »
- **Question** (Q) : « v(10 min) = ? » (en mmol·L⁻¹·min⁻¹, l'unité de l'axe : aucune conversion que nul
  leurre ne viserait ; la question reste centrée sur 1/V)
  1. ✓ « 0,37 mmol·L⁻¹·min⁻¹ » · fb : « Oui : la tangente passe par (0 ; 0,53 mmol) et (20 min ;
     2,0 mmol), pente 7,4 × 10⁻² mmol·min⁻¹, divisée par 0,200 L. »
  2. ✗ « 7,4 × 10⁻² mmol·L⁻¹·min⁻¹ » · fb : « C'est la pente dx/dt : il manque la division par V. » ·
     indice : « v = (1/V)·dx/dt : que vaut V en litres ? »
  3. ✗ « 0,63 mmol·L⁻¹·min⁻¹ » · fb : « Tu as divisé x(10 min) par 10 min : c'est la vitesse moyenne
     depuis le début, pas la pente en t₁. » · indice : « La vitesse à un instant est la pente de la
     tangente en cet instant, pas de la droite qui part de l'origine. »
- **Tolérance** : lecture au téléphone ; un élève qui lit 0,5 au lieu de 0,53 trouve 0,375, plus
  proche de l'option juste que des leurres (0,63 et 0,074 en sont à plus de 40 %).
- **Après** : `tex` v(t₁) = (1/V)·(dx/dt)₍t₁₎ ; « Plus tard, la pente est plus faible : v(10 min) est
  près de trois fois plus petite que v(0). »
- Conceptions : (2), (3) stv.vitesse-mal-reliee-a-la-pente. Capacité 2.1.2.8.

### 5.4 `demi` · question, le piège de la moitié (étape 19)

- **Partie** : Le temps de demi-réaction. **Scène** `courbe`, jeu `xt`,
  `set: { grille: 1, curve: 1, xmax: 1, tg0: 0, tg1: 0, nh: 0, demi: 0 }` : la courbe de 0 à 40 min, le
  palier x_max = 2,0 mmol, l'axe x jusqu'à 3,0 mmol, **aucune tangente, aucune droite x_f/2**. Titre
  « À mi-chemin ». Le nom « temps de demi-réaction » n'est pas encore dit (le problème, puis le nom).
- **Texte** : « La transformation paraît finie vers 40 min. Elle est totale : sa valeur finale x_f est
  x_max. »
- **Question** (Q) : « x atteint la moitié de sa valeur finale vers… »
  1. ✓ « 7 min » · fb : « Oui : x_f/2 = 1,0 mmol est atteint vers 7 min. »
  2. ✗ « 14 min » · fb : « À 14 min, x vaut 1,5 mmol : la moitié de l'axe, pas la moitié de x_f. » ·
     indice : « Que vaut x_f ? Prends-en la moitié, puis cherche le point de la courbe à cette hauteur. »
  3. ✗ « 20 min » · fb : « C'est la moitié de la durée. Mais la première moitié de x se forme vite, la
     seconde lentement. » · indice : « Trace la droite x = 1,0 mmol : où coupe-t-elle la courbe ? »
- **Révélation** : `demi` 0 → 1 : la droite x = 1,0 mmol (600 ms), puis la verticale qui descend à
  6,9 min et l'étiquette « t_{1/2} » à la fin.
- **Après** : « Cette durée a un nom : le [[demireaction|temps de demi-réaction]] t_{1/2}, la durée au
  bout de laquelle x atteint la moitié de sa valeur finale, x(t_{1/2}) = x_f/2. Bien avant la moitié des
  40 min : c'est le retour de l'horloge. »
- **Pourquoi pas la tangente à l'origine en appât** : la source de +tangente-palier serait l'habitude de
  τ en RC, or le dipôle RC vient en décembre, la cinétique en octobre-novembre (`10-premier-semestre.md`,
  l. 191 et 211). Le leurre est retiré de la leçon ; il ne reste qu'au gabarit 5 (§8).
- Conceptions : (2) +moitie-axe ; (3) tlr.t-demi-mauvaise-def, stv.demi-reaction-mal-definie.
  Capacités 2.1.2.9, 2.1.2.10.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/transformations-lentes-rapides/items.yaml` (tlr., préfixe
`mc.physics.pc_transformations_lentes_rapides.`) ; `content/pc/suivi-temporel-vitesse/items.yaml` (stv.,
préfixe `mc.physics.pc_suivi_temporel_vitesse.`) ; bible C1, C2 (B-) ; ajoutées (+), avec leur raison.
**Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| tlr.famille-fixe-vitesse | la famille chimique fixe la vitesse | items | `deux-vitesses` (« ce n'est pas une oxydoréduction »), `rappel` |
| tlr.rapide-lente-absolu | lente / rapide est une propriété figée ; « lente » pris pour « arrêtée » | items ; bible C1 | `trempe` (« arrêter définitivement ») |
| tlr.critere-temps-inverse | critère lente / rapide inversé | items | `deux-vitesses` (« on peut suivre son évolution pendant des minutes ») |
| tlr.suivi-consequence-inversee | une réaction de dosage pourrait être lente | items | `rappel` |
| tlr.changer-condition-change-nature | changer une condition change la réaction | items | `chaud-pari` |
| tlr.facteur-mauvais-sens | facteur actionné dans le mauvais sens | items | `exces-pari`, `chaud-demi` |
| tlr.facteur-sans-effet | un facteur n'a pas d'effet | items | `exces-pari` (avec +exces), `chaud-demi` |
| tlr.froid-detruit-especes | le froid détruit les réactifs | items ; bible C1 | `trempe` |
| tlr.froid-baisse-concentration | température et concentration confondues | items ; bible C1 | `chocs-chaud` (PC, SM : mécanismes échangés) ; SVT : gabarit 2 |
| tlr.temperature-concentration-confusion | mécanismes de T et C confondus | items | `chocs` (leurre principal), `chocs-chaud` (PC, SM) ; SVT : gabarit 2 |
| tlr.tout-choc-suffit | toute rencontre fait réagir | items ; bible C1 | **pas de leurre** : la révélation de `chocs` (31 chocs, 12 efficaces) le réfute à l'écran ; gabarit 2 (PC, SM) |
| tlr.choc-une-seule-condition | une seule condition au choc efficace | items | **non employée** : la seconde condition des manuels (l'orientation) n'est ni dans 2.1.2.11 ni dans l'annexe ; la leçon ne la dit pas, le gabarit 2 ne l'emploie pas (§9.3 point 14) |
| tlr.variable-non-isolee | conclure sans isoler le facteur | items ; bible C1 | `facteurs` |
| tlr.redox-conservation-incorrecte | demi-équation mal équilibrée | items ; bible C1 | `sav-test`, `demi-h2o2` (eau non ajoutée en passant à H₃O⁺) |
| tlr.redox-combinaison-incorrecte | électrons non annulés, rôles inversés | items ; bible C1 | `bilan` (rôles inversés) ; électrons non annulés : gabarit 1 |
| tlr.conductance-nombre-d-ions | G varie avec le nombre d'ions seulement | items | **pas de leurre** : gabarit 6 (forme 2010, question 4) |
| tlr.t-demi-mauvaise-def | t_{1/2} = moitié de la durée | items ; bible C2 | `demi`, `bac-2b`, `q1` || tlr.vitesse-pente-mauvaise | vitesse lue comme l'ordonnée | items ; bible C2 | `tangente-0`, `q2` |
| stv.methode-suivi-inadaptee | méthode de suivi mal choisie | items ; bible C2 | `methode` (PC, SM) ; SVT : gabarit 3 (trempe) |
| stv.vitesse-mal-reliee-a-la-pente | 1/V oublié, corde, x/t | items ; bible C2 | `v-def`, `tangente-0`, `tangente-t1`, `bac-v`, `q2` |
| stv.allure-vitesse-fausse | vitesse constante ; réaction qui accélère | items ; bible C2 | `horloge`, `points` |
| stv.demi-reaction-mal-definie | t_{1/2} mal défini | items | `demi`, `bac-demi` |
| stv.facteurs-cinetiques-mal-appliques | facteur sans effet sur t_{1/2} | items | `chaud-demi` |
| stv.vitesse-baisse-mauvaise-cause | le ralentissement vient des produits ou d'un refroidissement | items ; bible C2 | `ralentit` |
| B-2demi | « terminée au bout de 2 t_{1/2} » | bac 2024 N, 1-b | `bac-vf` (deux leurres : « faux, mais pas toujours », « vrai ») et le pari `horloge` |
| B-demivie | t_{1/2} confondu avec la demi-vie (chaque réactif divisé par deux) | bible C2 | `bac-2b`, `q1` |
| +exces | un réactif en excès n'influence pas la vitesse | commande ; Harcourt et Esson [V], réserve §9.3 point 2 | `exces-pari` |
| +etat-final | chauffer change x_max d'une transformation totale | commande | `chaud-pari` |
| +tangente-palier | t_{1/2} lu où la tangente à l'origine rejoint le palier | ajoutée (habitude de τ en RC) | **retirée de la leçon** : RC vient après la cinétique sur la carte (§5.4) ; gabarit 5 seulement, pour un élève dont la carte montre RC vu |
| +moitie-axe | x_f/2 lu à la moitié de l'axe des x | ajoutée (variante de +moitie-fenetre, sur l'autre axe) | `demi` |
| +moitie-fenetre | t_{1/2} = moitié de l'axe des temps | ajoutée (variante de tlr.t-demi) | `bac`, `bac-demi` |
| +point-tangence | le point marqué de (T) pris pour un repère de t_{1/2} ou de x_f | ajoutée (seul point marqué de la figure 2024) | `bac` (« lire x au point marqué de (T) ») ; pas comme valeur dans `bac-demi` (60 h est imprimé dans l'énoncé) ; gabarits 5 et 7 |
| +echelle-carreau | un carreau du sous-quadrillage lu comme une unité | ajoutée (le premier geste de `bac`) | `bac-demi` |
| +xf-non-divise | x_f mis à la place de x_f/2 | ajoutée | `sigma` |
| +n0-sur-2 | t_{1/2} lu à n₀/2 pour un réactif en excès | ajoutée | `demi-n` ; gabarit 5 |
| +coef | coefficient stœchiométrique oublié ou mal placé | ajoutée | `tableau`, `demi-n` |
| +demi-oublie | le ½ de l'équivalence du thiosulfate oublié ou inversé | ajoutée | `equivalence` ; gabarit 3 |
| +g0-sur-2 | t_{1/2} lu à G₀/2 ou σ₀/2 | ancienne leçon (R4) | `sigma`, `bac-2c` |
| +variation-seule | la variation −160·x prise pour σ | ajoutée | `bac-2c` ; gabarit 6 |
| +e-cote | électrons du mauvais côté | ajoutée | `sav-test`, `demi-h2o2`, `bilan` |
| +facteur-confondu | la paire choisie fait varier l'autre facteur | ajoutée | `facteurs` |
| +trop-vite | trop rapides, les entités ne réagiraient plus | ajoutée, sans source | `chocs` |
| +concentration-quantite | n₀/V₀ ou n₀·V₀ pris pour x_f | ajoutée | `bac-2a` |
| B-copie | « la vitesse augmente » sans comparer deux expériences précises | bible C1 (piège de copie) | **pas de leurre** : `apres` de `facteurs` ; gabarit 2 |
| B-temps | « le ralentissement vient du temps qui passe » | bible C2 | **pas de leurre** (place prise par les deux leurres d'`items`) ; retour de `ralentit` ; gabarit 4 |

**Un leurre principal par pari** : `horloge` stv.allure, `exces-pari` +exces, `chocs`
tlr.temperature-concentration, `points` stv.allure, `chaud-pari` +etat-final.

---

## 7. Au bac (B6)

**L'exemple commenté** : bac PC 2024, session normale (NS 28F), Exercice 1, Partie 1 « Suivi temporel de
la dégradation de la vitamine C dans un jus d'orange » (`docs/sujets/pc/suivi-temporel-vitesse.md`,
vérifié en deux passes, figure 1 re-mesurée). Barème imprimé : 1 (0,75), 2 (0,5), 3 (1) ; total 2,25 pt.
Citations, mot pour mot :
- « 1. Répondre par vrai ou faux (sans justification) aux affirmations suivantes : (0,75 pt) » ; « b-
  L'évolution d'un système chimique est toujours considérée comme terminée au bout d'une durée égale à
  deux fois le temps de demi-réaction. » (a et c cités aussi, entiers) ;
- « 2. (0,5) Déterminer graphiquement $t_{1/2}$ le temps de demi-réaction. » ;
- « 3. (1) Déterminer, en unité $\text{mmol.L}^{-1}.\text{h}^{-1}$, la vitesse volumique de la réaction à
  l'instant $t_1$. »

`bac` (premier geste de la question 2 : lire x_f sur le palier), `bac-vf`, `bac-demi`, `bac-v` (§4). En
SVT, la partie s'intitule « Sujet de la filière Sciences physiques » (§1.4). La rédaction de chaque
question est dans l'`apres` : « b : faux » (sans justification, comme le demande l'énoncé) ; « x_f ≈ 0,50
mmol, x_f/2 = 0,25 mmol, atteint à t_{1/2} ≈ 24 h » ; « v = (1/V)·(dx/dt)₍t₁₎ ; pente de (T) :
(0,41 − 0,26)/60 = 2,5 × 10⁻³ mmol.h⁻¹ ; v = 1,25 × 10⁻² mmol.L⁻¹.h⁻¹ » (graphie du sujet). Les réponses de a, b, c ne viennent pas d'un corrigé lu (§9.3 point 1).

**Le second exemple, que l'élève complète** : bac PC 2021, session normale (NS28F), Exercice I, Partie 1
« Étude cinétique d'une réaction chimique » (même fichier, vérifié). Données citées : « $n_0(\text{HO}^-)
= 10^{-3}\ \text{mol}$ », « $V_0 = 100\ \text{mL}$ », l'équation, « $\sigma = 0{,}25 - 160\,x$ ». Questions
citées : « 1. (0,75) Dresser le tableau d'avancement de cette réaction et déterminer la valeur de
l'avancement final $x_f$ sachant que cette réaction est totale. » ; « 1. (0,25) Définir le temps de
demi-réaction $t_{1/2}$. » (numérotée 2.1 dans le sujet) ; « 2. (0,5) À l'aide de l'expression
$\sigma = f(x)$ et de la courbe de la figure 1, déterminer la valeur de $t_{1/2}$. » (2.2). L'élève
choisit trois lignes de la copie (`bac-2a`, `bac-2b`, `bac-2c`) ; en SVT, deux (`bac-2a`, `bac-2b`). **La
lecture de t_{1/2} sur la figure 1 et les questions 2.3 et 2.4 ne sont pas jouées** : la figure n'est pas
mesurée (« lecture d'échelle à confirmer ») ; la question 2.3 (« Montrer que … ») va au gabarit 6.

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Autres sujets gardés pour les gabarits :
2010 N (G = −0,72 x + 2,5·10⁻³, questions 1 à 5), 2011 N bloc 1 (`_incoming/pc-2011-n.md`, vérifié :
x(t) = x_max·ΔP/ΔP_max ; **aucune valeur absolue de ΔP depuis la figure**, garde S1 ; cité dans l'`apres`
de `methode`), 2025 N 2-3 (renvoi « question voisine, sous-domaine 4 » dans `chaud-pari`, sans exercice :
catalyse et transformation limitée).

---

## 8. Les exercices générés (`components/pilote/exercices/cinetique.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Capacités : deux jeux d'ids** (PC/SM ; SVT), table du §1.2 ; un gabarit
déclare les deux. **Tolérances** : calcul exact 2 % ; toute valeur lue sur une figure, et tout ce qui se
calcule à partir d'elle, **12 %** ; jamais de tolérance absolue supérieure à la moitié de la réponse.
**Rejet du tirage** : un leurre à moins de deux tolérances de la réponse, ou deux leurres entre eux.
**Figures** : quadrillage principal et secondaire, une tangente toujours tracée en entier. **Courbes** :
x(t) = x_f·(1 − e^(−t/τ)), la seule forme du code (aucune formule montrée) ; la fenêtre fait 6τ à 8τ, si
bien que sa moitié est loin de t_{1/2}.

Niveaux d'habileté et poids, d'après le cadre (`pc-pc.yaml` l. 44-72, p. 18-19 ; `pc-sm.yaml` l. 73 ;
`pc-svt.yaml` l. 75) : **R** « Utilisation des ressources (connaissances et savoir-faire) », **E**
« Application d'une solution expérimentale », **P** « Résolution de problème » ; PC 50 / 15 / 35,
SM 45 / 15 / 40, SVT 60 / 15 / 25 (en SVT, le poids P va au seul gabarit 7).

| # | id | Niveau | Tirage, réponse | Capacités PC, SM · SVT | Pièges (calcul) |
|---|---|---|---|---|---|
| 1 | `cin-redox` | R | deux couples parmi H₂O₂/H₂O, I₂/I⁻, S₂O₈²⁻/SO₄²⁻, S₄O₆²⁻/S₂O₃²⁻, MnO₄⁻/Mn²⁺, H₃O⁺/H₂ avec Zn²⁺/Zn (2011 N), Mg²⁺/Mg ; le sens est donné par l'énoncé (« X réagit avec Y ») ; demi-équations, puis équation parmi quatre | 2.1.1.1 · 2.1.1.1 | électrons non égalisés (MnO₄⁻ : 5 contre 2) ; non annulés ; H₃O⁺ oublié ; eau non ajoutée en passant de H⁺ à H₃O⁺ ; rôles inversés ; électrons du mauvais côté. **Jamais faux** : H⁺ à la place de H₃O⁺ (2022 N l'imprime), ni ⇄ dans l'équation bilan (2011 N l'imprime) |
| 2 | `cin-facteurs` | E | trois ou quatre expériences : T ∈ {20, 30, 40, 50 °C}, une concentration ×1 ou ×2 ; durées ou courbes du modèle (sens seul garanti) ; paire à comparer, conclusion, vrai/faux forme 2024 1-a ; PC, SM : l'interprétation par les chocs | 2.1.1.2, 2.1.2.6, 2.1.2.11 · 2.1.1.2, 2.1.2.6, 2.1.2.7, 2.1.2.12 | variable non isolée ; facteur confondu ; mauvais sens ; excès sans effet ; T et C confondus ; tout choc fait réagir ; x_max d'une transformation totale changé par la température ; conclure sans comparer (B-copie). SVT 2.1.2.12 (concentration et t_{1/2}) : aucune question où « t_{1/2} inchangé » serait la bonne réponse tant qu'un sujet NS 27F n'a pas tranché (§9.3 point 4) |
| 3 | `cin-suivi` | E | V ∈ {100, 200, 250, 500 mL} ; V_p ∈ {5,0 ; 10,0 ; 20,0 mL} ; C₂ ∈ {1,0 ; 2,0 ; 5,0} × 10⁻² mol·L⁻¹ ; V_E tiré du modèle, gardé entre 5 et 20 mL ; rôle de la trempe ; n(I₂) = C₂·V_E/2 ; x = n(I₂)·V/V_p | 2.1.2.1, 2.1.2.2, 2.1.2.4 · idem | ½ oublié (×2) ; ½ inversé (×4) ; V/V_p oublié ; V_p/V à la place ; mL non convertis (×1000) ; trempe qui « détruit » |
| 4 | `cin-vitesse` | R | x_f ∈ {0,5 … 5 mmol}, τ ∈ {5, 8, 10, 15, 20 min} ou {20 … 60 h}, V ∈ {50, 200, 250, 500 mL} (**jamais 1 L**, ni 100 mL : un 1/V oublié ne doit pas garder les chiffres), t₁ ∈ {0,5τ ; τ ; 1,5τ} (tangente passant par (t₁ + τ ; x_f), point de quadrillage) ; v = x_f·e^(−t₁/τ)/(τ·V) ; unité tirée : mol·L⁻¹·min⁻¹, mmol·L⁻¹·h⁻¹ ; où v est maximale ; pourquoi elle baisse | 2.1.2.5, 2.1.2.7, 2.1.2.8 · 2.1.2.5, 2.1.2.8, 2.1.2.9 | 1/V oublié ; ×V ; x(t₁)/t₁/V (pour t₁ = 0,5τ, rapport 1,30 : au bord, rejeté si < 2 tolérances) ; v(0) rendue pour v(t₁) ; min ↔ h (×60) ; ralentissement « par le temps » (B-temps), par les produits |
| 5 | `cin-demi` | R | courbe x(t), n(limitant)(t), n(réactif en excès)(t) (coefficient 1 ou 2) ou [ ](t) ; t_{1/2} lu ; vrai/faux 2024 1-b | 2.1.2.9, 2.1.2.10 · 2.1.2.10, 2.1.2.11 | moitié de la fenêtre ; moitié de l'axe des x ; τ (tangente et palier : 1,44·t_{1/2} ; seulement si la carte montre RC vu, §5.4) ; n₀/2 pour l'excès (jamais atteint, ou au mauvais endroit) ; coefficient oublié ; « fini à 2 t_{1/2} » |
| 6 | `cin-grandeur` | P | **PC, SM seulement** (`filieres`). Formes 2010 (G = a·x + b), 2021 (σ = 0,25 − 160x), 2011 (x = x_max·ΔP/ΔP_max) ; a, b tirés cohérents ; x_f ; grandeur à t_{1/2} = (g₀ + g_f)/2 ; « Montrer que v = −(1/(160·V₀))·dσ/dt » (ligne à choisir) ; v₁ par une tangente à g(t) en mol·m⁻³·min⁻¹ (V en m³) ; sens de variation (forme 2010, 4) | 2.1.2.3, 2.1.2.5, 2.1.2.8, 2.1.2.10 | g₀/2 ; variation seule ; V₀ oublié ; signe perdu ; dérivée d'une constante gardée ; L ↔ m³ (×1000) ; G par le nombre d'ions (tlr.conductance) |
| 7 | `cin-probleme` | P | **forme 2024 N, Partie 1** : vrai/faux (a, b, c ; en SVT, c remplacé par « La température est un facteur cinétique. ») → t_{1/2} lu → v(t₁) en mmol·L⁻¹·h⁻¹ ; x_f, τ (h), V, t₁ tirés ; une fois sur trois, les valeurs du sujet (x_f = 0,50 mmol, t_{1/2} = 24 h, V = 200 mL, t₁ = 60 h) | 2.1.1.2, 2.1.2.5, 2.1.2.8, 2.1.2.10, 2.1.2.11 · 2.1.1.2, 2.1.2.5, 2.1.2.6, 2.1.2.9, 2.1.2.11 | B-2demi ; +point-tangence ; +moitie-fenetre ; 1/V oublié ; x/t |

Toutes les capacités du §1.2 ont un gabarit (B7), et la leçon enseigne chacune. Renvois de `fin` :
équation → 1 ; facteurs, excès, chocs → 2 ; trempe, équivalence, x = n(I₂) → 3 ; v, tangente, 1/V → 4 ;
t_{1/2}, moitié de la durée, excès → 5 ; σ, G, ΔP → 6 (PC, SM) ; sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Modèle de la leçon** (τ = 10 min, x_max = 2,0 mmol, V = 0,200 L) : x(t) = 2,0·(1 − e^(−t/10)).
x(2) = 0,363 ; x(4) = 0,659 ; x(6) = 0,902 ; x(8) = 1,101 ; x(10) = 1,264 ; x(14) = 1,507 ; x(20) = 1,729 ;
x(30) = 1,900 ; x(40) = 1,963 mmol. t_{1/2} = 10·ln 2 = 6,93 min. Prolongement de `points` : pente 0,659/4 =
0,165 mmol·min⁻¹ ; **à 8 min, 1,318 mmol (sous x_max = 2,0 : le pari ne se tranche pas par x_max) ;
réel 1,101, soit 0,22 mmol (deux carreaux secondaires) sous le prolongement** ; il sort du cadre (3,0 mmol)
vers 18 min. Points du `reveal` contre le prolongement : 6 min 0,902 < 0,989 ; 10 min 1,264 < 1,648 ;
au-delà, tous dessous. **Avant 4 min, le point est au-dessus** (2 min : 0,363 > 0,330 ; la courbe est
concave et le prolongement est une corde) : d'où aucun point à 2 min. `demi` : leurre « moitié de l'axe » :
x = 1,5 mmol à t = 10·ln 4 = 13,9 min → « 14 min » (à 2,0 fois la réponse) ; « 20 min » (moitié des
40 min). Tangente à l'origine : pente 0,200 mmol·min⁻¹, rejoint 2,0 mmol à 10 min (jamais écrit) ;
v(0) = 0,200/0,200 = 1,00 mmol·L⁻¹·min⁻¹. Tangente en 10 min : pente 0,2·e⁻¹ = 0,0736 mmol·min⁻¹ ;
ordonnée à l'origine 1,264 − 0,736 = 0,528 ; à 20 min, 2,000 ; v(10) = 0,368 → 0,37 mmol·L⁻¹·min⁻¹.
Leurres : sans 1/V, 7,4 × 10⁻² ; x/t, 1,264/10/0,2 = 0,632 → 0,63 (à 72 % de la réponse). Lecture 0,5 au
lieu de 0,528 : pente 0,075, v = 0,375 (+2 %). `q2` (t = 20 min) : pente 0,2·e⁻² = 0,0271 mmol·min⁻¹,
écrite 2,7 × 10⁻² ; v = 0,135 → 0,14 mmol·L⁻¹·min⁻¹. À 40 °C (τ′ = 10/3 min) : t_{1/2}′ = 2,31 min, même
palier ; `chaud-demi` : « environ 2 min » (QCM : 7 et 21 min en sont à plus de trois fois l'écart) ;
leurres 6,93 → « 7 min » (inchangé) et 3 × 6,93 = 20,8 → « 21 min » (sens inversé).

**Horloge** (même modèle, n(I⁻) constant car le thiosulfate le régénère ; une goutte = Δx = 0,26 mmol =
0,13·x_max) : bleu n° k à t_k = −10·ln(1 − 0,13k) : 1,39 ; 3,01 ; 4,94 ; 7,34 ; 10,50 ; 15,14 ;
24,08 min ; k = 8 impossible (1 − 1,04 < 0) : le bleu ne revient plus. Intervalles : 1,39 ; 1,62 ; 1,93 ;
2,40 ; 3,16 ; 4,64 ; 8,94 min (croissants). **Aucun de ces nombres n'est affiché.**

**Béchers** (premier bleu, Δx = 0,26 mmol) : A (2,0 mmol, τ = 10) : −10·ln 0,87 = 1,393 min = 84 s ;
B (4,0 mmol) : −10·ln(1 − 0,065) = 0,672 min = 40 s ; C (4,0 mmol, τ = 10/3) : 0,224 min = 13 s ;
D (2,0 mmol, deux fois plus d'iodure, τ = 5) : 0,697 min = 42 s.

**Dosage** : prélèvement de 10,0 mL à 4 min : n(I₂) = 0,659 × 10/200 = 0,0330 mmol ; avec
C₂ = 5,0 × 10⁻³ mol·L⁻¹, V_E = 2 × 0,0330 / 0,0050 = 13,18 mL, affiché 13,2 mL ; avec 13,2 mL :
n(I₂) = 5,0 × 10⁻³ × 13,2 × 10⁻³ / 2 = 3,30 × 10⁻⁵ mol ; x(4) = 20 × 3,3 × 10⁻⁵ = 6,6 × 10⁻⁴ mol (le point
de `points` : 0,66 mmol, cohérent avec 0,659). Leurres : C₂·V_E = 6,6 × 10⁻⁵ ; 2·C₂·V_E = 1,32 × 10⁻⁴ →
1,3 × 10⁻⁴. (Avec C₂ = 1,0 × 10⁻² mol·L⁻¹, V_E = 6,6 mL : le leurre C₂·V_E aurait repris les chiffres
affichés ; avec 2,0 × 10⁻², V_E = 3,3 mL : la réponse les aurait repris. D'où 5,0 × 10⁻³.) `demi-n` : 40 − 2 × 1,0 = 38 mmol ; leurres 20 (n₀/2), 39
(coefficient oublié) ; palier 36 mmol.

**2010 N** : x_f = C_B·V = 10 × 2·10⁻⁴ = 2,0·10⁻³ mol ; G₀ = 2,5 mS ; G_f = 2,5·10⁻³ − 0,72 × 2,0·10⁻³ =
1,06 mS (palier « voisin de 1 mS » de la transcription) ; G(t_{1/2}) = 2,5·10⁻³ − 0,72 × 1,0·10⁻³ = 1,78 mS ;
leurres G₀/2 = 1,25 mS et x_f non divisé : 2,5·10⁻³ − 0,72 × 2,0·10⁻³ = 1,06 mS (G_f, montré seulement
au `reveal`).

**2024 N** : modèle calé sur la figure re-mesurée, x = 0,50·(1 − e^(−t/τ)) avec τ = 24/ln 2 = 34,6 h :
x(60) = 0,50 × (1 − e^(−1,733)) = 0,50 × 0,823 = 0,412 mmol (mesuré : 0,411) ; pente en 60 h =
(0,50/34,6) × 0,177 = 2,55 × 10⁻³ mmol·h⁻¹ (mesuré : 2,56 × 10⁻³) ; ordonnée à l'origine de (T) =
0,412 − 60 × 2,55 × 10⁻³ = 0,259 (mesuré : 0,2585). La redessinée est donc fidèle. v(t₁) = 2,55 × 10⁻³ /
0,200 = 1,28 × 10⁻² mmol·L⁻¹·h⁻¹. **Mais l'élève calcule sur les deux points affichés** (0 ; 0,26) et
(60 h ; 0,41) : pente 0,15/60 = 2,5 × 10⁻³ mmol·h⁻¹, v = 1,25 × 10⁻² ; les options de `bac-v` en dérivent :
✓ 1,25 × 10⁻² ; sans 1/V, 2,5 × 10⁻³ ; x(t₁)/t₁/V = 0,41/60/0,200 = 3,4 × 10⁻² (1,28 et 1,25 sont à 2 %
l'un de l'autre, dans la tolérance de lecture : le gabarit 7 accepte l'un et l'autre) ;
t_{1/2} = 24 h = 6 carreaux de 4 h ; leurres 6 h (carreau lu 1 h), 120 h (moitié des 240 h du cadre). À 2 t_{1/2} = 48 h, x < x(60) = 0,411 < 0,50 : `bac-vf` « faux » tient sur
la figure seule.

**2021 N** : x_f = n₀(HO⁻) = 1,0 × 10⁻³ mol ; leurres n₀/V₀ = 1,0 × 10⁻² ; n₀·V₀ = 1,0 × 10⁻⁴.
σ(t_{1/2}) = 0,25 − 160 × 5,0 × 10⁻⁴ = 0,17 S.m⁻¹ ; σ_f = 0,25 − 0,16 = 0,09 S.m⁻¹ (palier « voisin de 0,09 »
de la transcription) ; leurres σ₀/2 = 0,125, 160 × 5,0 × 10⁻⁴ = 0,08. **Aucun leurre ne coïncide avec une
réponse, et aucune valeur affichée plus haut ne revient comme option**, à une exception près, assumée :
dans `bac-2a`, x_f = n₀(HO⁻) = 10⁻³ mol est une donnée imprimée (réactif limitant, réaction totale) ;
les trois options en dérivent toutes (n₀, n₀/V₀, n₀·V₀) et la reconnaissance ne désigne donc pas la
bonne. Écartés pour cette raison : « 0,72 mS » dans `sigma`, « 60 h » dans `bac-demi`, V_E = 6,6 mL
dans `equivalence`.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `horloge`, `retour-horloge` | **Affiché** : dans les années 1860, Harcourt et Esson mélangent eau oxygénée, iodure, acide et empois ; des mesures égales de thiosulfate ; « The time that elapses between two successive appearances of the blue colour becomes continually greater as the amount of peroxide in the solution diminishes », jusqu'à ce que « the blue colour never returns ». **Non affiché** : la loi exponentielle, la plage de 0 à 50 °C | Harcourt et Esson, « On the Laws of Connexion between the Conditions of a Chemical Change and Its Amount », *Philosophical Transactions* 157 (1867), lu dans l'OCR de [jimclifford.ca, jstor-108971](https://jimclifford.ca/philosophical-transactions-ocr-1665-1869/articles/jstor-108971/) (lu le 2026-12-06) ; [Wikipédia, A. G. Vernon Harcourt](https://en.wikipedia.org/wiki/Augustus_George_Vernon_Harcourt) | [V] (texte primaire, par OCR et un résumé automatique : à relire au scan, §9.3 point 2) |
| 2. `exces-pari` (`apres`) | « plus d'iodure, plus vite » : « the amount of chemical change occurring in the solutions at any moment varies directly with the amount of iodide » | même article (OCR) | [V], même réserve ; **phrase conditionnelle** : affichée seulement après relecture du scan, sinon le repli sans attribution (§4, `exces-pari`) |
| 3. fiche de mot `vitesse` (sans pari) | Wilhelmy, 1850 : il suit au polarimètre la transformation du sucre en milieu acide ; la vitesse dépend du sucre restant | [Wikipédia, Ludwig Wilhelmy](https://en.wikipedia.org/wiki/Ludwig_Wilhelmy) (réf. *Annalen der Physik und Chemie* 81, 1850, p. 413-433) ; bible C1 | [S] : texte de 1850 non lu |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Les réponses de 2024 N, question 1** (a vrai, b faux, c vrai) et la rédaction attendue : déduites du
   cadre et de la figure ; aucun corrigé lu. Idem pour 2021 N.
2. **Harcourt et Esson** : l'année (l'OCR dit vol. 157, 1867 ; une page de recherche donne une lecture
   le 22 novembre 1866) ; affiché « années 1860 ». Les citations viennent d'un OCR, lu par un résumé
   automatique : les relire au scan avant d'en afficher une phrase. L'iodure était-il en excès sur
   l'eau oxygénée ? L'OCR ne le dit pas : la leçon ne l'affirme pas pour leur expérience.
3. **H₂O₂ + I⁻ en milieu acide est totale** et d'ordre 1 en H₂O₂ et en I⁻ : le second point est [V] (§9.2) ;
   le caractère total est un fait de manuel, non sourcé dans le dépôt.
4. **Concentration et t_{1/2}** (SVT 2.1.2.12) : dans le modèle (ordre 1 en H₂O₂), doubler n₀(H₂O₂) avance le
   premier bleu mais **ne change pas t_{1/2}** ; doubler l'iodure le divise par deux. La leçon ne dit donc
   « plus concentré, t_{1/2} plus court » que pour l'iodure (`chaud-demi`), et le gabarit 2 ne compare des t_{1/2}
   à concentrations différentes que sur des courbes données. Ce que les sujets SVT attendent (« plus de
   réactif, t_{1/2} plus court » en général ?) : à vérifier dans un sujet SVT.
5. **La définition de t_{1/2}** : x_f/2 (bible C2) ou x_max/2 (ancienne leçon, `items.yaml`) ? Aucun texte
   officiel lu ; elles coïncident ici.
6. **Définitions de « lente » et « rapide »** : idée-clé de la bible [PROPRE] ; le cadre n'en donne pas.
7. **Le couple S₄O₆²⁻/S₂O₃²⁻ et le dosage du diiode à l'empois** : aucun sujet transcrit ne les contient.
8. **H₃O⁺ ou H⁺** dans les demi-équations du bac : les sujets écrivent l'un et l'autre (2011 N : H₃O⁺ ;
   2022 N, Exercice 1, Partie 1, 2.1 et 2.2 : H⁺, relu dans `electrolyse.md` l. 241 et 251 ; corrigé 2010
   l. 630 : H⁺, non relu). La leçon garde H₃O⁺, le dit une fois (`demi-h2o2`), et ne compte jamais H⁺ comme
   faux. Ce que les grilles de correction disent exactement n'est pas lu.
9. **Les figures 2010 et 2021** : décrites « lectures d'échelle à confirmer » ; non redessinées. La
   vérification de `_incoming` trouve t_{1/2} ≈ 13 min en 2010 (la banque disait 20) : non utilisé.
10. **Le modèle des chocs** (`chocs`) : nombres d'illustration, pas une mesure ; la note de la scène le dit.
11. **« Choix d'une méthode de suivi selon la valeur de (t1/2) »** (annexe) : critère attendu inconnu ;
    non enseigné.
12. **τ′ = τ/3 à 40 °C** : choix du modèle ; seul le sens (plus chaud, plus vite) est sourcé (cadre ;
    Harcourt et Esson : « If it rose at all the rate of change was of course increased », OCR).
13. **Réserve SVT** du §1.4 ; aucun sujet SVT de cinétique transcrit.
14. **La condition du choc efficace** : le cadre dit « chocs efficaces » sans la détailler (annexe p. 23 ;
    pc-pc 2.1.2.11). La leçon ne dit que l'énergie ; l'orientation, présente dans les manuels, n'est ni dite
    ni notée. Ce qu'un correcteur attend pour « choc efficace » n'est pas vérifié.
15. **Le caractère total de la saponification** (donnée admise de `sigma`) : fait du sous-domaine 4
    (pc-pc 2.4.2.4), affiché comme donnée ajoutée et jamais comme citation du sujet 2010.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **Une leçon ou deux.** Une leçon de 35 étapes, sans marge. Coupe proposée si l'on préfère deux leçons :
   A « Lentes, rapides, facteurs » = parties 0 à 4, plus `trempe` et un exemple de bac 2024 1-a/c
   (≈ 16 étapes) ; B « Suivi temporel et vitesse » = parties 5 à 12 (≈ 26 étapes), qui garde l'horloge en
   énigme. Le fil de l'horloge relie les deux chapitres ; c'est l'argument pour une seule leçon.
2. **Le fil rouge H₂O₂ + I⁻** (Harcourt et Esson, [V]) plutôt que S₂O₈²⁻ + I⁻ de l'ancienne leçon.
3. **La courbe de la leçon est un modèle** (τ = 10 min, V = 200 mL, n₀ = 2,0 mmol), dit comme tel, avec
   τ′ = τ/3 à 40 °C non sourcé. Alternative : n'utiliser que les figures des sujets (perd la figure-clé).
4. **H₃O⁺** dans les demi-équations (comme 2011 N et la leçon suivante) plutôt que H⁺, que 2022 N
   imprime : les deux écritures sont justes, la leçon le dit une fois et n'en compte aucune fausse.
5. **t_{1/2} défini par x_f/2**, avec « ici x_f = x_max ».
6. **Le jeu `chocs`** : copie adaptée de la loupe `duo` (glyphes immobiles, chocs comptés entre voisins,
   éclairs), ou repli bon marché : la scène `barres` (deux barres « chocs » et « chocs efficaces » par
   condition). Un vrai mouvement de particules serait un type nouveau : non proposé.
7. **`ralentit` = curseur puis question** dans la même étape (forme du `rappel` de dosage, curseur ouvert).
   Si le moteur ne le permet pas, le curseur passe dans `rappel`.
8. **SVT** : parties 4 et 9 et `bac-2c` retirées par bouton « Passer à la suite » (30 étapes).
9. **La catalyse hors de la leçon** (§1.3), même si les sujets 2023 et 2025 la mêlent aux facteurs.
10. **`sigma` sur la relation de 2010 sans sa figure** (non mesurée) : d'accord, ou faire mesurer la
    figure 1 de 2010 (et celle de 2021) avant d'écrire la leçon ?
11. **« Choix d'une méthode de suivi selon t_{1/2} »** (tiret de l'annexe sans capacité) : rien, ou une
    ligne « pour aller plus loin », marquée enrichissement, dans l'`apres` de `methode` (une mesure doit
    durer peu devant t_{1/2} ; t_{1/2} court : suivi continu par conductimétrie) ? Critère non sourcé.

**Tranché par la séance principale le 2026-12-07** (décisions déléguées par le propriétaire, qui peut les
reprendre avant l'écriture ; l'auteur de la leçon les suit telles quelles) :
1 : **une seule leçon de 35 étapes** : l'horloge relie les deux chapitres. 2 : le fil rouge H₂O₂ + I⁻.
3 : la courbe est un modèle, dit comme tel à l'écran, y compris pour l'effet de la température (aucune valeur
présentée comme mesurée). 4 : H₃O⁺, sans jamais compter H⁺ comme faux. 5 : comme proposé. 6 : `chocs` est une
copie adaptée de `duo`, sans mouvement de particules. 7 : curseur puis question dans `ralentit`, avec le
repli écrit. 8 : la version SVT comme proposée ; si le lecteur commun ne sait pas retirer des parties par
filière, l'auteur le signale au lieu de l'inventer. 9 : la catalyse reste dehors. 10 : `sigma` sans la figure
de 2010. 11 : rien (critère sans source, donc pas à l'écran).

## 11. Ce que ce plan a repris des critiques faites aux plans voisins

- **Rien n'est lisible avant la question** : axes non chiffrés et barres sans nombre dans l'horloge ;
  colonne I₂ masquée dans `tableau` ; tangente absente avant `tangente-0`, la tangente en t₁ absente avant
  `tangente-t1` ; l'instant où la tangente à l'origine rejoint le palier jamais écrit ; aucune droite
  x_f/2 avant `demi`, et le nom t_{1/2} après la question ; l'encart n(I⁻) seulement au `reveal` de
  `demi-n` ; la deuxième ligne de `bilan` cachée ; le curseur de `ralentit` n'affiche jamais x ; les
  nombres de l'horloge ne sont jamais affichés (le 4ᵉ bleu tomberait près de t_{1/2}).
- **Options de même forme**, sans justification isolée ; pas de oui/non (le vrai/faux de 2024 devient
  trois options justifiées toutes les trois).
- **Calculs faux courants vérifiés** : V = 200 mL (un 1/V oublié change les chiffres) ; t_{1/2} loin de la
  moitié de la fenêtre et de τ ; σ₀/2 et la variation seule écartés de σ(t_{1/2}) ; aucune valeur affichée
  reprise comme option.
- **Lectures au téléphone** : quadrillage sur toute figure lue ; tolérance 12 % héritée par les calculs ;
  aucune valeur trouvée par une question n'est redonnée par la suivante.
- **Périmètre** : la catalyse, la spectrophotométrie et le piège x_max/2 sont dehors, avec les lignes du
  cadre ; les silences sont marqués [DÉDUIT] ; les ids SVT décalés sont relevés à part.

## 12. Critiques traitées (relecture du 2026-12-07 : pédagogie, fidélité)

**Changé (bloquants).** `points` : le pari porte sur le point à 8 min (prolongement 1,32 mmol, sous
x_max), x_max n'est plus rappelé, le point à 2 min (au-dessus du prolongement) est retiré du `reveal`
(§3.1, §5.2, §9.1). `bac-v` : options et ligne de copie calculées sur les deux points affichés
(1,25 × 10⁻² ; 2,5 × 10⁻³ ; 3,4 × 10⁻²), §7 et §9.1 alignés. `chaud-pari` : phrase forte bornée à une
transformation totale (x_max), §1.1, chaîne, `fin`. `demi-n` : question sur le texte seul, encart et droite
au `reveal`. `chocs-chaud` : la question porte sur la concentration, absente de l'écran.

**Changé (à corriger).** Options toutes nues ou toutes justifiées (`chocs`, `chaud-pari`, `ralentit`,
`trempe`, règle du §4). `deux-vitesses` demande le critère. `chaud-demi` demande la valeur (2, 7, 21 min).
`demi-h2o2` : leurre « 2H₃O⁺ … ⇄ 2H₂O ». `bilan` : deuxième ligne cachée, à orienter ; → justifié (demi-équation
orientée) et non ⇄, qui rendrait la question vide. `trempe` : dosage annoncé, leurre « arrêter
définitivement ». `bac-vf` : deux « faux ». `demi` : le nom après la question, tangente retirée (RC vient en
décembre), nouveau leurre +moitie-axe (axe x porté à 3,0 mmol). `v-def` réétiqueté. `sigma` : « hydrolyse
basique (saponification) » et « totale » en donnée ajoutée. `exces-pari` : attribution conditionnelle avec
repli. `tableau` : « On saura mesurer ». H⁺ relevé en 2022 N (relu), dit dans `demi-h2o2`, jamais faux
(§3.3, §9.3 point 8, §10 point 4, gabarit 1). 2025 N 2-3 : « question voisine, sous-domaine 4 », sans la
justification par x_max ; catalyse « sous-domaine 4 » et non « chapitre suivant » (§1.3). SVT : « Sujet de
la filière Sciences physiques » (§1.4, §7). `methode` : pression et volume valables si un gaz se forme.
`chocs` : orientation retirée (§9.3 point 14). Gabarit 7 : + 2.1.2.5. t_{1/2} partout. Niveaux cités du
cadre (§8).

**Suivi parmi les points à discuter.** Compteurs 30 → 31 chocs ; `bac` : premier geste « lire x_f » (le
leurre +tangente-palier y disparaît) ; `q2` à 20 min ; `tangente-t1` et `tangente-0` en mmol ; « sans
capacité correspondante » (§1.3) et la ligne « pour aller plus loin » laissée à décider (§10 point 11) ;
`chaud-demi` déclaré en application de 2.1.2.6 et 2.1.2.10 ; 2.1.2.4 ajoutée à `chaud-pari` ; SVT 2.1.2.12
gelée dans le gabarit 2 ; ⇄ admis dans l'équation bilan (gabarit 1) ; graphie « mmol.L⁻¹.h⁻¹ » et « S.m⁻¹ »
dans les lignes de copie.

**Non suivi, avec la raison.** `bac-2a` (faire choisir la ligne d'état final) : la donnée n₀(HO⁻) et la
mention « totale » sont imprimées ; la question reste un rappel du sujet tel qu'il est, et l'équation de
2021 N n'est pas reprise ici pour bâtir des lignes de tableau sûres. `equivalence` (leurre mL non convertis,
3,3 × 10⁻² mol) : il partagerait les chiffres de la réponse et se reconnaîtrait ; il reste au gabarit 3.
**Contradiction entre critiques** : aucune de fond ; sur `bac-v`, les deux critiques convergent vers
2,5 × 10⁻³, retenu. **Non vérifié par moi** : le corrigé 2010 l. 630 et 2011 N l. 658 (repris des critiques) ;
2025 N l. 53-55. L'absence de « totale » dans le sujet 2010 est vérifiée (`transformations-lentes-rapides.md`).
