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
catalyseur ne change pas l'état final » (`catalyseur`). Ici, `chaud-pari` les prépare : chauffer ne
change pas x_f. La leçon suivante introduit x_f < x_max ; celle-ci **définit t½ avec x_f** et dit qu'ici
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
| `2.1.2.4` | `2.1.2.4` | Dresser le tableau d'avancement d'une réaction et l'exploiter. | `tableau`, `bac-2a` |
| `2.1.2.5` | `2.1.2.5` | Connaître l'expression de la vitesse volumique de réaction. | `v-def`, `bac-v` |
| — | `2.1.2.6` | [SVT seulement] Connaître les facteurs cinétiques : concentration des réactifs et température. | `facteurs` |
| `2.1.2.6` | `2.1.2.7` | Connaître l'influence de la concentration des réactifs et de la température sur la vitesse volumique de réaction. | `facteurs`, `exces-pari`, `chaud-pari` |
| `2.1.2.7` | `2.1.2.8` | Interpréter qualitativement la variation de la vitesse de réaction à l'aide d'une des courbes d'évolution tracées. [SVT : « … ou des résultats expérimentaux. »] | `points`, `ralentit` |
| `2.1.2.8` | `2.1.2.9` | Déterminer graphiquement la valeur de la vitesse volumique de réaction. | `tangente-0`, `tangente-t1`, `bac-v` |
| `2.1.2.9` | `2.1.2.10` | Définir le temps de demi-réaction t_1/2 . | `demi`, `bac-2b` |
| `2.1.2.10` | `2.1.2.11` | Déterminer le temps de demi-réaction graphiquement ou en exploitant des résultats expérimentaux. | `demi`, `demi-n`, `bac-demi` ; `sigma`, `bac-2c` (PC, SM) |
| `2.1.2.11` | — | [PC, SM seulement] Interpréter l'influence de la concentration de l'un des réactifs et/ou de la température sur le nombre de chocs efficaces par unité de temps. | `chocs`, `chocs-chaud` |
| — | `2.1.2.12` | [SVT seulement] Connaître l'influence de la concentration des réactifs et de la température sur le temps de demi-réaction. | `chaud-demi` (température) ; concentration : §9.3 point 4 |

Écart de graphie sans effet : SVT écrit « Écrire » (2.1.1.1). Le cadre SVT ne contient pas les chocs
efficaces ni la conductivité, la pression et le volume parmi les courbes de suivi (`pc-svt.yaml` l. 421).

### 1.3 Hors cadre, qu'on n'enseigne pas

- **La catalyse.** L'annexe du chapitre 1 ne nomme que deux facteurs (« température et concentration des
  réactifs », PC p. 23) ; SVT 2.1.2.6 aussi. Le catalyseur est rangé au sous-domaine 4 : `pc-pc 2.4.1.6`
  (« Savoir que le catalyseur est une espèce qui augmente la vitesse d'une réaction chimique sans
  modifier l'état d'équilibre du système. », p. 16) et `2.4.2.8` (« Connaitre les rôles accélérateur et
  sélectif du catalyseur. », p. 17) ; SM `2.4.1.6`, `2.4.2.8` ; SVT `2.4.8.7`, `2.4.9.8`. Les sujets 2023 N
  §3 et 2025 N Partie 2 (courbe de l'expérience catalysée) sont donc au chapitre suivant.
- **La spectrophotométrie** (sept occurrences dans l'ancienne leçon) : absente de `2.1.2.3` (bible C2,
  « À trancher »). Retirée.
- **La loi de vitesse, l'ordre, l'énergie d'activation, Arrhenius** : aucun tiret. [DÉDUIT : silence du
  cadre.] La courbe exponentielle de la leçon est un modèle du code ; l'élève n'en voit jamais la formule.
- **La surface de contact (état divisé), la lumière, le solvant** comme facteurs : le cadre n'en nomme
  que deux. [DÉDUIT : silence du cadre ; le sujet 2011 N parle de « poudre de Zinc » sans le demander.]
- **La vitesse de disparition d'un réactif** : le cadre ne définit que la vitesse volumique de réaction.
  [DÉDUIT.]
- **Le pH comme grandeur de suivi** : absent de la liste de `2.1.2.3`. [DÉDUIT.]
- **« Choix d'une méthode de suivi selon la valeur de (t1/2) »** : contenu de l'annexe sans tiret ; non
  enseigné, faute de source sur le critère attendu (§9.3 point 11).
- **Le piège « t½ lu à x_max/2 quand la courbe finit à x_f »** : il suppose une transformation limitée
  (chapitre suivant ; estérification, C10). Ici toutes les transformations sont totales ; la définition
  par x_f/2 le désamorce d'avance. Le piège jumeau de cette leçon est σ₀/2 (`sigma`, `bac-2c`).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Parties 0-3, 5-8, 10, 12 | toutes | toutes | toutes |
| Partie 4 (chocs efficaces, 2 étapes) | `2.1.2.11` | idem | **retirée** (bouton « Passer à la suite », forme `deux-voies` de `noyaux-moteur.js`, comme la partie 8 de la leçon dosage) |
| Partie 9 (conductance, 2 étapes) | `2.1.2.3` | idem | **retirée** (même bouton) |
| Au bac | 2024 N (toutes les étapes) ; 2021 N (`bac-2a`, `bac-2b`, `bac-2c`) | idem | 2024 N ; 2021 N : `bac-2a`, `bac-2b` (`bac-2c` retirée) |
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
plus vite, même pour un réactif en excès → 5. (PC, SM) les chocs efficaces : chauffer donne plus de chocs
et une plus grande part de chocs assez énergétiques → 6. suivre : prélever, tremper, doser le diiode ;
x = n(I₂) ; l'équivalence donne n(I₂) → 7. les points x(t) : la courbe s'infléchit vers x_max → (pause et
rappel) → 8. v = (1/V)·dx/dt, la même quel que soit le volume → 9. v est la pente de la tangente divisée
par V ; maximale au début → 10. elle baisse parce que le réactif limitant s'épuise → 11. t½, lu à x_f/2,
bien avant la moitié de la durée ; le même sur n'importe quelle espèce → 12. à 40 °C : même palier, t½
plus court → 13. (PC, SM) suivre sans prélever : une grandeur affine en x, t½ à mi-chemin entre la valeur
initiale et la valeur finale → 14. retour → 15. le bac.

### 3.1 La figure-clé : x(t) du mélange de la leçon (scène `courbe`, jeu `xt`)

**Le mélange de la leçon** (valeurs choisies, §10 point 3) : V = 200 mL ; n₀(H₂O₂) = 2,0 mmol (limitant) ;
n₀(I⁻) = 40 mmol (excès) ; H₃O⁺ en excès ; 20 °C. D'où x_max = 2,0 mmol. **Modèle du code** :
x(t) = x_max·(1 − e^(−t/τ)) avec τ = 10 min (pseudo-ordre 1 en H₂O₂, ce que Harcourt et Esson ont mesuré,
§9.2) ; t½ = 6,9 min ; à 40 °C, τ′ = τ/3 (choix du modèle, **non sourcé** : seul le sens est un fait). Le
modèle néglige la baisse de n(I⁻) (de 40 à 36 mmol). La scène dit « courbe de la leçon (modèle) » en
note ; aucun texte ne dit « on a mesuré ».

**Repère** : t de 0 à 40 min, traits principaux tous les 10 min, secondaires tous les 2 min ; x de 0 à
2,4 mmol, principaux tous les 0,5 mmol, secondaires tous les 0,1 mmol. **Quadrillage** principal et
secondaire (nouveau paramètre `grille`, §3.5) : `tangente-t1`, `demi`, `demi-n` demandent une lecture.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `points` | points à 0 et 4 min et leur prolongement en pointillés ; au `reveal`, les points 2, 6, 8, 10, 14, 20, 30, 40 min paraissent un à un, sous le prolongement, et la droite x = x_max |
| 2 | `rappel` | la courbe lisse passe par les points (`curve:1`) |
| 3 | `v-def` | l'étiquette v = (1/V)·dx/dt (`vdef:1`) |
| 4 | `tangente-0` | au `reveal`, la tangente en t = 0 (`tg0:1`) |
| 5 | `tangente-t1` | `tg0:0` ; la tangente en t₁ = 10 min et son point (`tg1:1`) |
| 6 | `ralentit` | curseur t libre (la tangente suit, sa pente s'affiche, jamais x) ; au `reveal`, n(H₂O₂)(t) en pointillés (`nh:1`) |
| 7 | `demi` | `tg1:0`, `nh:0`, `tg0:1` ; au `reveal`, la droite x = x_f/2, puis la verticale et « t½ » (`demi:1`) |
| 8 | `demi-n` | l'encart n(I⁻)(t), de 35 à 40 mmol (`ni:1`) ; au `reveal`, la droite n(I⁻) = 38 mmol et la même verticale |
| 9 | `chaud-pari` | `ni:0` ; au `reveal`, la courbe à 40 °C se trace (`gh:1`) |
| 10 | `chaud-demi` | au `reveal`, la verticale t½ de la courbe à 40 °C (`demi2:1`) |

**Ses deux paris** : `points` (le point à 20 min, sur le prolongement ou dessous ?) et `chaud-pari` (le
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
| 7 | Le temps de demi-réaction | t½ | 2 |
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
H₃O⁺ dans l'équation de 2011 N (`_incoming/pc-2011-n.md`, bloc 1, vérifié). **La leçon écrit** : x, x_max,
x_f, t½ dans le texte et t_{1/2} dans les formules ; v ; V ; [H₂O₂] ; les demi-équations avec ⇄ (annexe),
l'équation bilan avec → ; **H₃O⁺** et non H⁺ (§10 point 4) ; les états (aq), (ℓ) dans les formules
détachées ; les unités avec le point médian (mmol·L⁻¹·min⁻¹), et la forme du sujet dans les citations.

**Formules détachées, à 390 px** : l'équation bilan se coupe à la flèche (deux rangées de `tex` :
« H₂O₂ + 2I⁻ + 2H₃O⁺ » puis « → I₂ + 4H₂O ») ; la demi-équation de H₂O₂ se coupe à ⇄ si le contrôle la
refuse ; v = (1/V)·dx/dt, x = n(I₂), G = −0,72·x + 2,5 × 10⁻³ tiennent sur une ligne.

### 3.4 Les définitions de la leçon

- **Lente / rapide** : une transformation est rapide si elle paraît achevée dès le mélange ; lente si on
  peut suivre son évolution avec nos moyens usuels (bible C1, idée-clé [PROPRE] ; libellé à vérifier,
  §9.3 point 6). Le cadre ne donne pas de définition.
- **t½** : la durée au bout de laquelle x atteint la moitié de sa valeur finale, x(t½) = x_f/2 ; ici
  x_f = x_max (bible C2 ; définition officielle non trouvée, §9.3 point 5).
- **v** = (1/V)·dx/dt (annexe, mot pour mot ci-dessus).

### 3.5 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `courbe` | `dipole-rc-scenes-b.js` (`courbe` : tangente, lecture, fantôme) | **adaptée** | jeu `xt` (§3.1) : `grille` (quadrillage principal et secondaire, **nouveau** : aucune scène de leçon n'en a ; les exercices en ont un, `Grille.tsx`), `pts` (points de prélèvement, un par un), `prol` (prolongement), `xmax`, `tg0`, `tg1` (tangente en un instant quelconque : généralise la tangente à l'origine), `ctl:'t'` (curseur : tangente et pente), `nh`, `ni` (encart), `demi`, `gh` (40 °C), `demi2`, `vdef` ; jeu `g10` (sujet 2010 : axe G en mS et t en min, droites G₀, G_f, G(t½) ; **pas de courbe**, la figure n'est pas mesurée, §9.3 point 9) ; jeu `s24` (figure 1 du sujet 2024 redessinée : 6 × 5,5 divisions, 1 div = 40 h et 0,1 mmol, sous-quadrillage de 10 carreaux, la croix à 60 h, la droite (T), le palier sans pointillé ; courbe du modèle calé, §9.1) |
| `solution` | `transformations-non-totales-scenes-a.js` (jeu `becher`) et `-b.js` (`duo`) | **adaptée** | jeu `horloge` (un bécher, teinte `s-a` quand le diiode est là, `f-b` sinon ; compteur de gouttes ; rangée de barres, une par intervalle entre deux bleus, **sans graduation ni nombre** ; `bl` nombre de bleus, `fin` « le bleu ne revient plus ») ; jeu `quatre` (béchers A, B, C, D : température, concentration, durée avant le premier bleu ; `d` masque la durée de D) ; jeu `chocs` (PC, SM : deux loupes « 20 °C » et « 40 °C », glyphes H₂O₂ et I⁻ en même nombre, tics à graine fixe, éclairs aux chocs, compteurs « chocs » et « chocs efficaces » ; **adaptation lourde**, §10 point 6) |
| `dosage` | `dosage-scenes-a.js` (jeu `chaine`) | **adaptée** | jeu `suivi` : le mélange et son chronomètre, la pipette de 10,0 mL, le bécher d'eau glacée, la burette de thiosulfate, le bécher de dosage avec empois (bleu puis incolore à l'équivalence) ; `ch` met en valeur un maillon |
| `table` | `dosage-scenes-c.js` | **adaptée** | jeu `cin` : colonnes H₂O₂, I⁻, H₃O⁺, I₂, H₂O ; lignes état initial, en cours, état final ; `cache` masque la colonne I₂ jusqu'au `reveal` de `tableau` |
| `bac` | `transformations-non-totales-scenes-d.js` | **adaptée** | jeu `redox` (les deux couples, les demi-équations ligne à ligne : `demi-h2o2`, `bilan`) ; jeu `s21` (énoncé et données de 2021 N, la copie ligne à ligne) |
| `quiz`, `end` | `dosage-scenes-c.js` | **telles quelles** | contenus seulement |

**Aucune scène nouvelle.** Outils : `outilsScene`, `fr`, `sciF` importés comme dans la leçon dosage.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre ; ce qui n'apparaît qu'**après** ; les
trois options (✓ juste ; ✗ leurre → conception du §6). Les trois options ont toujours la même forme ; une
justification va dans `fb`, l'indice ou `apres`, jamais dans une seule option. Capacités : ids PC/SM.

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
| 3 `demi-h2o2` · Q (2.1.1.1) | « La réaction » ; « Le couple H₂O₂/H₂O » / « en milieu acide » ; texte : on dispose de H₃O⁺ et de H₂O pour équilibrer. Avant : l'horloge (aucune équation). | la demi-équation, la vérification des charges (0 = 0) | « La demi-équation du couple H₂O₂/H₂O ? » ✓ H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 4H₂O · ✗ H₂O₂ + 2e⁻ ⇄ 2H₂O (tlr.redox-conservation) · ✗ H₂O₂ + 2H₃O⁺ ⇄ 4H₂O + 2e⁻ (+e-cote) |
| 4 `bilan` · D puis Q (2.1.1.1) | lignes : H₂O₂ + 2H₃O⁺ + 2e⁻ → 4H₂O (r : H₂O₂ capte les électrons : l'oxydant) ; 2I⁻ → I₂ + 2e⁻ (r : I⁻ les cède : le réducteur). Question cachée jusqu'à la 2ᵉ ligne. | `apres.tex` en deux rangées coupées à la flèche ; « les électrons s'annulent : ils n'apparaissent pas dans l'équation » | « L'équation de la réaction ? » ✓ H₂O₂ + 2I⁻ + 2H₃O⁺ → I₂ + 4H₂O · ✗ H₂O₂ + 2I⁻ + 2H₃O⁺ + 2e⁻ → I₂ + 4H₂O (tlr.redox-combinaison) · ✗ I₂ + 4H₂O → H₂O₂ + 2I⁻ + 2H₃O⁺ (tlr.redox-combinaison : rôles inversés) |

### Partie 3 · Lente ou rapide (scène `solution`, jeux `horloge` puis `quatre`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `deux-vitesses` · Q (annexe : mise en évidence ; 2.1.1.2) | « Lente ou rapide » ; l'horloge, bécher bleu ; texte : deux oxydoréductions dans le même bécher, (1) la formation du diiode (`bilan`), (2) sa destruction, I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻ ; « une goutte efface le bleu dès qu'elle tombe ; le bleu met des minutes à revenir ». Les mots « lente » et « rapide » ne sont pas encore définis. | `apres` : les définitions du §3.4 ; [[lente\|transformation lente]], [[rapide\|rapide]] | « Donc : » ✓ « la formation du diiode est lente, sa destruction rapide » · ✗ « la formation du diiode est rapide, sa destruction lente » (tlr.critere-temps-inverse) · ✗ « la formation et la destruction ont la même vitesse » (tlr.famille-fixe-vitesse) |
| 6 `facteurs` · Q (2.1.1.2 ; SVT 2.1.2.6) · jeu `quatre`, `d:0` | « Les facteurs cinétiques » / « durée avant le premier bleu (modèle de la leçon) » ; trois béchers, même goutte : A « 20 °C · [H₂O₂]₀ = C · 84 s », B « 20 °C · 2C · 40 s », C « 40 °C · 2C · 13 s » ; D caché. | `apres` : A → B, plus concentré, 84 → 40 s ; B → C, plus chaud, 40 → 13 s ; `fort` : « Plus chaud ou plus concentré : la transformation va plus vite. » ; [[facteur\|facteur cinétique]] | « Pour voir l'effet de la température seule, compare… » ✓ « B et C » · ✗ « A et C » (tlr.variable-non-isolee) · ✗ « A et B » (+facteur-confondu : c'est la concentration qui change) |
| 7 `exces-pari` · P (2.1.1.2, 2.1.2.6) · `d:1` puis `reveal` | même scène ; le bécher D paraît : « 20 °C · C · deux fois plus d'ions I⁻ », durée masquée ; texte : « I⁻ est déjà en large excès dans A. » Avant : le `fort` de `facteurs`. | durée de D : 42 s ; `apres` : « Harcourt et Esson l'avaient mesuré : plus d'iodure, plus vite » ([V]) ; « Tout réactif compte, même en excès. » | « Le premier bleu paraît dans D… » « au même instant que dans A » (+exces) · « plus tôt que dans A » · « plus tard que dans A » (tlr.facteur-mauvais-sens) |

### Partie 4 · Les chocs efficaces (PC, SM ; scène `solution`, jeu `chocs`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `chocs` · P (2.1.2.11) | « Les chocs efficaces » / « mêmes nombres d'entités · 20 °C à gauche · 40 °C à droite » ; deux loupes au repos, compteurs masqués ; texte : une réaction se fait par chocs ; un choc ne fait réagir que s'il a assez d'énergie et une bonne orientation : c'est un [[chocefficace\|choc efficace]]. | les tics défilent (10 tics) ; compteurs (modèle) : à gauche « chocs 30 · efficaces 3 », à droite « chocs 36 · efficaces 12 » ; note « une image, pas une mesure » | « En 10 tics, à 40 °C, les chocs efficaces sont… » « aussi nombreux : il y a autant d'entités » (tlr.temperature-concentration) · « plus nombreux » · « moins nombreux : les entités passent trop vite » (+trop-vite) |
| 9 `chocs-chaud` · Q (2.1.2.11) | les compteurs du `reveal` précédent restent ; aucune phrase n'interprète l'écart. | `apres` : « Et la concentration : plus d'entités par litre, plus de chocs par seconde, la même part efficace. » | « À 40 °C, plus de chocs efficaces par seconde, parce que… » ✓ « plus de chocs, dont une plus grande part assez énergétique » · ✗ « plus de chocs, et tout choc fait réagir » (tlr.tout-choc-suffit) · ✗ « plus d'entités dans chaque litre de mélange » (tlr.froid-baisse-concentration, au sens inverse) |

### Partie 5 · Suivre la transformation (scènes `dosage` jeu `suivi`, `table` jeu `cin`, `courbe` jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `trempe` · Q (2.1.2.1) · `ch:'trempe'` | « Suivre la transformation » ; « Le mélange de la leçon » / « V = 200 mL · 20 °C » ; à t = 4 min, la pipette prélève 10,0 mL et les verse dans l'eau glacée. Avant : les facteurs (partie 3). | `apres` : « Froid et dilution : les deux facteurs baissent ensemble ; la réaction devient assez lente pour que n(I₂) ne bouge plus pendant le dosage. C'est la [[trempe\|trempe]]. » | « Pourquoi verser le prélèvement dans l'eau glacée ? » ✓ « pour ralentir assez la réaction pendant le dosage » · ✗ « pour détruire l'eau oxygénée qui reste » (tlr.froid-detruit) · ✗ « pour rien : la réaction est lente et ne bouge pas » (tlr.rapide-lente-absolu) |
| 11 `tableau` · D puis Q (2.1.2.4) · `table` jeu `cin`, `cache` sur la colonne I₂ | « Le tableau d'avancement » / l'équation coupée à la flèche ; ligne initiale : 2,0 mmol ; 40 mmol ; excès ; 0 ; excès. Lignes (deriv) : n(H₂O₂) = 2,0 − x (r : un H₂O₂ par x) ; n(I⁻) = 40 − 2x (r : coefficient 2). | colonne I₂ : x ; `apres` : x_max = 2,0 mmol (H₂O₂ limitant ; I⁻ ne s'annulerait qu'à 20 mmol) | « Le dosage mesure n(I₂) dans le mélange. Alors… » ✓ « x = n(I₂) » · ✗ « x = n(I₂)/2 » (+coef) · ✗ « x = 2·n(I₂) » (+coef) |
| 12 `equivalence` · D puis Q (2.1.2.1, 2.1.2.2) · `dosage` jeu `suivi`, `ch:'burette'` | sous-titre « thiosulfate : 5,0 × 10⁻³ mol·L⁻¹ » ; texte : le bleu disparaît pour V_E = 13,2 mL. Lignes : I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻ (r : la réaction du dosage, rapide) ; à l'équivalence, n(S₂O₃²⁻) versé = 2·n(I₂) (r : les proportions de l'équation). | `apres` : « Le prélèvement est le vingtième du mélange : x(4 min) = 20 × 3,3 × 10⁻⁵ = 6,6 × 10⁻⁴ mol. » ; [[equivalence\|équivalence]] | « n(I₂) dans le prélèvement ? » ✓ 3,3 × 10⁻⁵ mol · ✗ 6,6 × 10⁻⁵ mol (+demi-oublie) · ✗ 1,3 × 10⁻⁴ mol (+demi-oublie, à l'envers) |
| 13 `points` · P (2.1.2.3, 2.1.2.7) · `courbe` jeu `xt` | entièrement rédigée au §5.2 | | |

### Partie 6 · La vitesse (scène `courbe`, jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `rappel` · V (pause, A8) | texte : « mi-parcours : une pause, puis un rappel » ; les points et la courbe lisse (`curve:1`) ; la question porte sur la partie 5, pas sur la figure. | `apres` : « Une réaction de dosage doit être rapide : chaque goutte réagit aussitôt, l'équivalence se lit à la goutte près. » | « Pour doser le diiode, la réaction avec le thiosulfate doit être… » ✓ « plus rapide que la réaction suivie » · ✗ « aussi lente que la réaction suivie » (tlr.famille-fixe-vitesse) · ✗ « plus lente que la réaction suivie » (tlr.suivi-consequence-inversee) |
| 15 `v-def` · D puis Q (2.1.2.5) | « La vitesse » / « V = 200 mL » ; lignes : v = (1/V)·dx/dt (r : la [[vitesse\|vitesse volumique]], définition du programme) ; unité : mol·L⁻¹·min⁻¹ (r : x en mol, V en L, t en min). Texte : un second bécher de 400 mL, mêmes concentrations : à chaque instant, x y est double. | `vdef:1` ; `apres` : « dx/dt double, V double : v ne dépend que des concentrations et de la température. » | « La vitesse volumique du bécher de 400 mL… » ✓ « est la même » · ✗ « est deux fois plus grande » (stv.vitesse-pente : 1/V oublié) · ✗ « est deux fois plus petite » (stv.vitesse-pente : V au numérateur) |
| 16 `tangente-0` · Q (2.1.2.8) | courbe lisse, quadrillage, **aucune tangente**. | `tg0:1` ; `apres` : « pente de la tangente : 2,0 × 10⁻⁴ mol·min⁻¹ ; v(0) = 1,0 × 10⁻³ mol·L⁻¹·min⁻¹ » (l'instant où la tangente rejoint le palier n'est pas écrit) | « La vitesse volumique à t = 0 se calcule avec… » ✓ « la pente de la tangente en t = 0, divisée par V » · ✗ « l'ordonnée x en t = 0, divisée par V » (tlr.vitesse-pente) · ✗ « la pente de la droite de 0 à 40 min, divisée par V » (stv.vitesse-pente : corde) |
| 17 `tangente-t1` · Q (2.1.2.8) | entièrement rédigée au §5.3 | | |
| 18 `ralentit` · M puis Q (2.1.2.7) · `ctl:'t'`, `need` : curseur porté au-delà de 20 min | curseur t de 0 à 40 min : la tangente suit, sa pente s'affiche (en mmol·min⁻¹), **jamais x(t)** ; texte : « Promène l'instant : regarde la pente. » La question paraît quand le curseur a servi. | `nh:1` : n(H₂O₂)(t) = 2,0 − x en pointillés ; PC, SM : « moins de H₂O₂ par litre : moins de chocs efficaces par seconde » | « La pente diminue, parce que… » ✓ « l'eau oxygénée s'épuise : sa concentration baisse » · ✗ « le diiode formé gêne la réaction » (stv.vitesse-baisse-cause) · ✗ « le mélange se refroidit en réagissant » (stv.vitesse-baisse-cause) |

### Partie 7 · Le temps de demi-réaction (scène `courbe`, jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `demi` · Q (2.1.2.9, 2.1.2.10) | entièrement rédigée au §5.4 | | |
| 20 `demi-n` · Q (2.1.2.10) · `ni:1` | encart « n(I⁻) (mmol) », axe de 35 à 40, la courbe de 40 vers 36 ; t½ de x(t) reste marqué ; **aucune droite** dans l'encart. Texte : « On suit maintenant les ions iodure. » | droite n(I⁻) = 38 mmol, qui coupe l'encart au même t½ ; `apres` : « t½ ne dépend pas de l'espèce suivie : c'est un instant de la transformation. » | « Sur n(I⁻)(t), t½ se lit où n(I⁻) vaut… » ✓ « 38 mmol » · ✗ « 20 mmol » (+n0-sur-2 : réactif en excès) · ✗ « 39 mmol » (+coef) |

### Partie 8 · Plus chaud (scène `courbe`, jeu `xt`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `chaud-pari` · P (2.1.2.6, 2.1.1.2) | « Plus chaud » / « mêmes quantités · 40 °C » ; la courbe à 20 °C entière, palier x_max = 2,0 mmol marqué (depuis `points`) ; `gh:0`. Avant : `demi-n`. | `gh:1` : la courbe à 40 °C monte plus vite et rejoint **le même palier** ; `apres` (`fort`) : « Chauffer change la vitesse, pas l'état final : x_max est fixé par le réactif limitant. » ; « Au bac, la même question en 2025 N, 2-3 (estérification, chapitre suivant). » | « À 40 °C, le palier est… » « plus haut : chauffer forme plus de diiode » (+etat-final) · « à la même hauteur » · « plus bas : à 40 °C, la réaction n'est plus la même » (tlr.changer-condition-change-nature) |
| 22 `chaud-demi` · Q (SVT 2.1.2.12 ; PC, SM 2.1.2.6) | les deux courbes et la droite x_f/2 ; aucune verticale pour 40 °C. | `demi2:1` ; `apres` : « Plus d'ions iodure : t½ plus court aussi (bécher D). » (concentration du réactif en excès seulement, §9.3 point 4) | « À 40 °C, t½ est… » ✓ « plus court » · ✗ « le même : le palier n'a pas changé » (stv.facteurs-mal-appliques) · ✗ « plus long » (tlr.facteur-mauvais-sens) |

### Partie 9 · Suivre sans prélever (PC, SM)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 23 `methode` · Q (2.1.2.3) · `dosage` jeu `suivi`, `ch:'melange'` | « Suivre sans prélever » ; l'équation bilan ; texte : « On veut suivre la réaction en continu, sans prélèvement. » | `apres` : « I⁻ et H₃O⁺ disparaissent, aucun ion ne se forme : la conductance baisse avec x. » | « On peut mesurer en continu… » ✓ « la conductance du mélange » · ✗ « le volume de gaz dégagé » (stv.methode-suivi) · ✗ « la pression dans le récipient » (stv.methode-suivi) |
| 24 `sigma` · D puis Q (2.1.2.3, 2.1.2.10) · `courbe` jeu `g10` | « Bac PC 2010, session normale » / « hydrolyse d'un ester, suivie par conductance » ; droite G₀ = 2,5 mS, axes ; lignes : G = −0,72·x + 2,5 × 10⁻³ (r : question 3 du sujet) ; x_f = n_B = C_B·V = 2,0 × 10⁻³ mol (r : n_E = n_B, transformation totale). | droites G_f = 1,06 mS et G(t½) = 1,78 mS ; `apres` : « t½ se lit à mi-chemin entre G₀ et G_f, pas à G₀/2 : G ne tombe pas à zéro. » | « À t½, G vaut… » ✓ 1,78 mS · ✗ 1,25 mS (+g0-sur-2) · ✗ 1,06 mS (+xf-non-divise : x_f mis à la place de x_f/2). Le leurre « variation seule » (0,72 mS) est écarté ici : il reprendrait le coefficient 0,72 affiché dans la ligne précédente |

### Partie 10 · Retour à l'énigme

25 `retour-horloge` · `solution` jeu `horloge`, toutes les barres et « le bleu ne revient plus » ; à
droite, la courbe x(t) en vignette, sept repères Δx égaux sur l'axe x et les durées correspondantes sur
l'axe t · texte et `fort` du §2 ; sans action.

### Partie 11 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `bac` · Q · `courbe` jeu `s24` | « Au bac » ; « Sujet 2024 N, Exercice 1, Partie 1 » ; la figure 1 redessinée (axes chiffrés 40, 80 et 0,1, 0,2 comme l'original) ; questions 2 et 3 citées. | les étiquettes « 1 div = 40 h », « 1 div = 0,1 mmol » | « Premier geste, avant 2 et 3 ? » ✓ « relever ce que vaut une division sur chaque axe » · ✗ « relever le point où (T) coupe le palier » (+tangente-palier) · ✗ « relever le milieu de l'axe des temps » (+moitie-fenetre) |
| 27 `bac-vf` · Q (2.1.1.2, 2.1.2.9) | question 1 citée entière (a, b, c) ; la question porte sur b. Figure sans aucune lecture. | `apres` : a vrai (la concentration est un facteur cinétique) ; c vrai (PC, SM ; SVT : « pas à ton programme ») ; rédaction « b : faux » | « b- est… » ✓ « faux : à 2 t½, x n'a pas encore atteint x_f » · ✗ « vrai : la seconde moitié dure t½, comme la première » (B-2demi) · ✗ « vrai : x(2 t½) = 2 × x_f/2 = x_f » (B-2demi) |
| 28 `bac-demi` · Q (2.1.2.10) | question 2 citée ; échelles posées ; palier lisible sur le trait 0,5. | droite x = 0,25 mmol, verticale, « t½ ≈ 24 h » ; la rédaction en trois lignes | « t½ = ? » ✓ 24 h · ✗ 6 h (+echelle-carreau : six carreaux lus 1 h chacun au lieu de 4 h) · ✗ 120 h (+moitie-fenetre). Le leurre « 60 h » (le point de (T) pris pour t½) est écarté : 60 h est imprimé dans l'énoncé cité |
| 29 `bac-v` · D puis Q (2.1.2.5, 2.1.2.8) | question 3 citée ; « V = 200 mL » ; lignes : v = (1/V)·dx/dt (r : définition) ; dx/dt(t₁) = pente de (T) (r : (T) est la tangente en t₁) ; lecture de deux points de (T) : (0 ; 0,26 mmol) et (60 h ; 0,41 mmol). | `apres` : pente 2,6 × 10⁻³ mmol·h⁻¹ ; v = 1,3 × 10⁻² mmol·L⁻¹·h⁻¹ ; « l'expression littérale avant le nombre » | « v(t₁) = ? » ✓ 1,3 × 10⁻² mmol·L⁻¹·h⁻¹ · ✗ 2,6 × 10⁻³ mmol·L⁻¹·h⁻¹ (stv.vitesse-pente : 1/V oublié) · ✗ 3,4 × 10⁻² mmol·L⁻¹·h⁻¹ (stv.vitesse-pente : x(t₁)/t₁) |
| 30 `bac-2a` · Q (2.1.2.4) · `bac` jeu `s21` | « Sujet 2021 N, Exercice I, Partie 1 » ; données et question 1 citées ; copie vide. | ligne de copie : tableau en trois lignes, HO⁻ limitant, x_f = 1,0 × 10⁻³ mol | « x_f = ? » ✓ 1,0 × 10⁻³ mol · ✗ 1,0 × 10⁻² mol (+concentration-quantite : n₀/V₀) · ✗ 1,0 × 10⁻⁴ mol (+concentration-quantite : n₀·V₀) |
| 31 `bac-2b` · Q (2.1.2.9) | question 2.1 citée ; la ligne de `bac-2a` reste. | ligne de copie : la définition | « La définition à écrire : » ✓ « la durée au bout de laquelle x atteint x_f/2 » · ✗ « la moitié de la durée de la transformation » (tlr.t-demi-def) · ✗ « la durée où chaque réactif a perdu la moitié de sa quantité » (+demi-vie) |
| 32 `bac-2c` · Q (2.1.2.3, 2.1.2.10) · PC, SM | question 2.2 citée ; « σ = 0,25 − 160 x » ; x_f (de `bac-2a`). Figure 1 **non redessinée**. | ligne de copie : σ(t½) = 0,25 − 160 × 5,0 × 10⁻⁴ = 0,17 S·m⁻¹ ; « puis lire t½ sur la courbe à σ = 0,17 S·m⁻¹ » | « σ(t½) = ? » ✓ 0,17 S·m⁻¹ · ✗ 0,125 S·m⁻¹ (+g0-sur-2) · ✗ 0,08 S·m⁻¹ (+variation-seule) |

### Partie 12 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 33 `q1` · V · copie fautive | « Une copie : “La réaction dure 40 min, donc t½ = 20 min.” Son erreur ? » Rien d'autre à l'écran. | | ✓ « t½ se lit à x_f/2, pas à la moitié de la durée » · ✗ « aucune : t½ est la moitié de la durée » (tlr.t-demi-def) · ✗ « t½ se lit où la tangente à l'origine rejoint le palier » (+tangente-palier) |
| 34 `q2` · V · copie fautive | « Une copie : “v(t₁) = pente de la tangente = 7,4 × 10⁻² mmol·min⁻¹, V = 200 mL.” Son erreur ? » | `apres` : v = 0,37 mmol·L⁻¹·min⁻¹ | ✓ « il manque la division par V » · ✗ « il fallait prendre x(t₁), pas la pente » (tlr.vitesse-pente) · ✗ « aucune : v est la pente de x(t) » (stv.vitesse-pente) |
| 35 `fin` · `end` | six lignes : lente/rapide se juge à nos moyens d'observation ; plus chaud, plus concentré, plus vite, même l'excès ; (PC, SM) plus de chocs et plus de chocs efficaces ; suivre : prélever, tremper, doser, x = n(I₂) ; v = (1/V)·dx/dt, pente de la tangente, baisse quand le limitant s'épuise ; t½ à x_f/2, état final inchangé par la température. Renvois piège par piège (§8). | | |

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
  prolongement en pointillés, qui sort du cadre vers 15 min ; aucune droite x_max.
- **Texte** : « Chaque prélèvement, trempé puis dosé, donne un point. Le point à 4 min vient de ton
  dosage. Tu sais aussi que x_max = 2,0 mmol. »
- **Question** (`BET`) : « Le point à 20 min sera… »
  1. « sur le prolongement » · fb : « Sur la droite, x vaudrait 3,3 mmol à 20 min : plus que x_max. La
     réaction ne garde pas son rythme. »
  2. « sous le prolongement » · fb : « Oui : la réaction ralentit, et x ne peut pas dépasser x_max. »
  3. « au-dessus du prolongement » · fb : « Au-dessus, x dépasserait encore plus x_max. Et l'horloge l'a
     montré : la réaction ralentit. »
- **Révélation** : `seq` pts : les points 2, 6, 8, 10, 14, 20, 30, 40 min, un par 300 ms ; puis `xmax:1`
  (la droite x = 2,0 mmol et son étiquette, après le dernier point).
- **Après** : « La courbe s'infléchit et s'approche de x_max. »
- Conceptions : (1) stv.allure-vitesse-fausse ; (3) stv.allure-vitesse-fausse (accélère). Capacités
  2.1.2.3, 2.1.2.7.

### 5.3 `tangente-t1` · question chiffrée, lecture sur la figure (étape 17)

- **Partie** : La vitesse. **Scène** `courbe`, jeu `xt`, `set: { grille: 1, curve: 1, tg0: 0, tg1: 1 }` :
  la tangente en t₁ = 10 min, tracée de t = 0 à t = 20 min, et son point de contact marqué d'une croix ;
  aucune lecture écrite sur la figure. Sous-titre « V = 200 mL ». Avant : le `apres` de `tangente-0`
  (« v(0) = 1,0 × 10⁻³ mol·L⁻¹·min⁻¹ ») ; aucune valeur de l'étape suivante n'est à l'écran.
- **Texte** : « Calcule la vitesse volumique à t₁ = 10 min. Lis deux points de la tangente. »
- **Question** (Q) : « v(10 min) = ? »
  1. ✓ « 3,7 × 10⁻⁴ mol·L⁻¹·min⁻¹ » · fb : « Oui : la tangente passe par (0 ; 0,53 mmol) et (20 min ;
     2,0 mmol), pente 7,4 × 10⁻⁵ mol·min⁻¹, divisée par 0,200 L. »
  2. ✗ « 7,4 × 10⁻⁵ mol·L⁻¹·min⁻¹ » · fb : « C'est la pente dx/dt : il manque la division par V. » ·
     indice : « v = (1/V)·dx/dt : que vaut V en litres ? »
  3. ✗ « 6,3 × 10⁻⁴ mol·L⁻¹·min⁻¹ » · fb : « Tu as divisé x(10 min) par 10 min : c'est la vitesse moyenne
     depuis le début, pas la pente en t₁. » · indice : « La vitesse à un instant est la pente de la
     tangente en cet instant, pas de la droite qui part de l'origine. »
- **Tolérance** : lecture au téléphone ; un élève qui lit 0,5 au lieu de 0,53 trouve 3,8 × 10⁻⁴, plus
  proche de l'option juste que des leurres (6,3 et 0,74 en sont à plus de 40 %).
- **Après** : `tex` v(t₁) = (1/V)·(dx/dt)₍t₁₎ ; « Plus tard, la pente est plus faible : v(10 min) est
  près de trois fois plus petite que v(0). »
- Conceptions : (2), (3) stv.vitesse-mal-reliee-a-la-pente. Capacité 2.1.2.8.

### 5.4 `demi` · question, le piège de la moitié (étape 19)

- **Partie** : Le temps de demi-réaction. **Scène** `courbe`, jeu `xt`,
  `set: { grille: 1, curve: 1, xmax: 1, tg0: 1, tg1: 0, nh: 0, demi: 0 }` : la courbe de 0 à 40 min, le
  palier x_max = 2,0 mmol, la tangente à l'origine (rappelée de `tangente-0`), **aucune droite x_f/2**.
  Titre « Le temps de demi-réaction ».
- **Texte** : « La transformation paraît finie vers 40 min. Le [[demireaction|temps de demi-réaction]]
  t½ est la durée au bout de laquelle x atteint la moitié de sa valeur finale x_f. Ici, la transformation
  est totale : x_f = x_max. »
- **Question** (Q) : « t½ = ? »
  1. ✓ « environ 7 min » · fb : « Oui : x_f/2 = 1,0 mmol est atteint vers 7 min. »
  2. ✗ « environ 10 min » · fb : « C'est l'instant où la tangente à l'origine rejoint le palier : t½ se
     lit sur la courbe. » · indice : « Trace la droite x = 1,0 mmol : où coupe-t-elle la courbe ? »
  3. ✗ « environ 20 min » · fb : « C'est la moitié de la durée. Mais la première moitié de x se forme
     vite, la seconde lentement. » · indice : « Que vaut x_f/2 ? Cherche le point de la courbe à cette
     hauteur. »
- **Révélation** : `demi` 0 → 1 : la droite x = 1,0 mmol (600 ms), puis la verticale qui descend à
  6,9 min et l'étiquette « t½ » à la fin.
- **Après** : « Bien avant la moitié des 40 min : c'est le retour de l'horloge. »
- Conceptions : (2) +tangente-palier ; (3) tlr.t-demi-mauvaise-def, stv.demi-reaction-mal-definie.
  Capacités 2.1.2.9, 2.1.2.10.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/transformations-lentes-rapides/items.yaml` (tlr., préfixe
`mc.physics.pc_transformations_lentes_rapides.`) ; `content/pc/suivi-temporel-vitesse/items.yaml` (stv.,
préfixe `mc.physics.pc_suivi_temporel_vitesse.`) ; bible C1, C2 (B-) ; ajoutées (+), avec leur raison.
**Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| tlr.famille-fixe-vitesse | la famille chimique fixe la vitesse | items | `deux-vitesses`, `rappel` |
| tlr.rapide-lente-absolu | lente / rapide est une propriété figée | items ; bible C1 | `trempe` |
| tlr.critere-temps-inverse | critère lente / rapide inversé | items | `deux-vitesses` |
| tlr.suivi-consequence-inversee | une réaction de dosage pourrait être lente | items | `rappel` |
| tlr.changer-condition-change-nature | changer une condition change la réaction | items | `chaud-pari` |
| tlr.facteur-mauvais-sens | facteur actionné dans le mauvais sens | items | `exces-pari`, `chaud-demi` |
| tlr.facteur-sans-effet | un facteur n'a pas d'effet | items | `exces-pari` (avec +exces), `chaud-demi` |
| tlr.froid-detruit-especes | le froid détruit les réactifs | items ; bible C1 | `trempe` |
| tlr.froid-baisse-concentration | température et concentration confondues | items ; bible C1 | `chocs-chaud` (PC, SM) ; SVT : gabarit 2 |
| tlr.temperature-concentration-confusion | mécanismes de T et C confondus | items | `chocs` (PC, SM) ; SVT : gabarit 2 |
| tlr.tout-choc-suffit | toute rencontre fait réagir | items ; bible C1 | `chocs-chaud` |
| tlr.choc-une-seule-condition | une seule condition au choc efficace | items | **pas de leurre** : gabarit 2 (PC, SM) |
| tlr.variable-non-isolee | conclure sans isoler le facteur | items ; bible C1 | `facteurs` |
| tlr.redox-conservation-incorrecte | demi-équation mal équilibrée | items ; bible C1 | `sav-test`, `demi-h2o2` |
| tlr.redox-combinaison-incorrecte | électrons non annulés, rôles inversés | items ; bible C1 | `bilan` |
| tlr.conductance-nombre-d-ions | G varie avec le nombre d'ions seulement | items | **pas de leurre** : gabarit 6 (forme 2010, question 4) |
| tlr.t-demi-mauvaise-def | t½ = moitié de la durée | items ; bible C2 | `demi`, `bac-2b`, `q1` |
| tlr.vitesse-pente-mauvaise | vitesse lue comme l'ordonnée | items ; bible C2 | `tangente-0`, `q2` |
| stv.methode-suivi-inadaptee | méthode de suivi mal choisie | items ; bible C2 | `methode` (PC, SM) ; SVT : gabarit 3 (trempe) |
| stv.vitesse-mal-reliee-a-la-pente | 1/V oublié, corde, x/t | items ; bible C2 | `v-def`, `tangente-0`, `tangente-t1`, `bac-v`, `q2` |
| stv.allure-vitesse-fausse | vitesse constante ; réaction qui accélère | items ; bible C2 | `horloge`, `points` |
| stv.demi-reaction-mal-definie | t½ mal défini | items | `demi`, `bac-demi` |
| stv.facteurs-cinetiques-mal-appliques | facteur sans effet sur t½ | items | `chaud-demi` |
| stv.vitesse-baisse-mauvaise-cause | le ralentissement vient des produits ou d'un refroidissement | items ; bible C2 | `ralentit` |
| B-2demi | « terminée au bout de 2 t½ » | bac 2024 N, 1-b | `bac-vf` (et le pari `horloge`) |
| B-demivie | t½ confondu avec la demi-vie (chaque réactif divisé par deux) | bible C2 | `bac-2b` |
| +exces | un réactif en excès n'influence pas la vitesse | commande ; Harcourt et Esson [V] | `exces-pari` |
| +etat-final | chauffer change l'état final | commande ; bac 2025 N 2-3 | `chaud-pari` |
| +tangente-palier | t½ lu où la tangente à l'origine rejoint le palier | ajoutée (habitude de τ en RC) | `demi`, `bac`, `q1` |
| +moitie-fenetre | t½ = moitié de l'axe des temps | ajoutée (variante de tlr.t-demi) | `bac`, `bac-demi` |
| +point-tangence | le point marqué (t₁) pris pour t½ | ajoutée (seul point marqué de la figure 2024) | **pas de leurre dans la leçon** (60 h est imprimé dans l'énoncé) : gabarits 5 et 7, où t₁ n'est pas dans l'énoncé de la question t½ |
| +echelle-carreau | un carreau du sous-quadrillage lu comme une unité | ajoutée (le premier geste de `bac`) | `bac-demi` |
| +xf-non-divise | x_f mis à la place de x_f/2 | ajoutée | `sigma` |
| +n0-sur-2 | t½ lu à n₀/2 pour un réactif en excès | ajoutée | `demi-n` ; gabarit 5 |
| +coef | coefficient stœchiométrique oublié ou mal placé | ajoutée | `tableau`, `demi-n` |
| +demi-oublie | le ½ de l'équivalence du thiosulfate oublié ou inversé | ajoutée | `equivalence` ; gabarit 3 |
| +g0-sur-2 | t½ lu à G₀/2 ou σ₀/2 | ancienne leçon (R4) | `sigma`, `bac-2c` |
| +variation-seule | la variation −160·x prise pour σ | ajoutée | `bac-2c` ; gabarit 6 |
| +e-cote | électrons du mauvais côté | ajoutée | `sav-test`, `demi-h2o2` |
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

`bac` (premier geste : les échelles), `bac-vf`, `bac-demi`, `bac-v` (§4). La rédaction de chaque question
est dans l'`apres` : « b : faux » (sans justification, comme le demande l'énoncé) ; « x_f ≈ 0,50 mmol,
x_f/2 = 0,25 mmol, atteint à t½ ≈ 24 h » ; « v = (1/V)·(dx/dt)₍t₁₎ ; pente de (T) : (0,41 − 0,26)/60 ;
v ≈ 1,3 × 10⁻² mmol·L⁻¹·h⁻¹ ». Les réponses de a, b, c ne viennent pas d'un corrigé lu (§9.3 point 1).

**Le second exemple, que l'élève complète** : bac PC 2021, session normale (NS28F), Exercice I, Partie 1
« Étude cinétique d'une réaction chimique » (même fichier, vérifié). Données citées : « $n_0(\text{HO}^-)
= 10^{-3}\ \text{mol}$ », « $V_0 = 100\ \text{mL}$ », l'équation, « $\sigma = 0{,}25 - 160\,x$ ». Questions
citées : « 1. (0,75) Dresser le tableau d'avancement de cette réaction et déterminer la valeur de
l'avancement final $x_f$ sachant que cette réaction est totale. » ; « 1. (0,25) Définir le temps de
demi-réaction $t_{1/2}$. » (numérotée 2.1 dans le sujet) ; « 2. (0,5) À l'aide de l'expression
$\sigma = f(x)$ et de la courbe de la figure 1, déterminer la valeur de $t_{1/2}$. » (2.2). L'élève
choisit trois lignes de la copie (`bac-2a`, `bac-2b`, `bac-2c`) ; en SVT, deux (`bac-2a`, `bac-2b`). **La
lecture de t½ sur la figure 1 et les questions 2.3 et 2.4 ne sont pas jouées** : la figure n'est pas
mesurée (« lecture d'échelle à confirmer ») ; la question 2.3 (« Montrer que … ») va au gabarit 6.

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Autres sujets gardés pour les gabarits :
2010 N (G = −0,72 x + 2,5·10⁻³, questions 1 à 5), 2011 N bloc 1 (`_incoming/pc-2011-n.md`, vérifié :
x(t) = x_max·ΔP/ΔP_max ; **aucune valeur absolue de ΔP depuis la figure**, garde S1), 2025 N 2-3 (cité
dans `chaud-pari`, sans exercice : catalyse).

---

## 8. Les exercices générés (`components/pilote/exercices/cinetique.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Capacités : deux jeux d'ids** (PC/SM ; SVT), table du §1.2 ; un gabarit
déclare les deux. **Tolérances** : calcul exact 2 % ; toute valeur lue sur une figure, et tout ce qui se
calcule à partir d'elle, **12 %** ; jamais de tolérance absolue supérieure à la moitié de la réponse.
**Rejet du tirage** : un leurre à moins de deux tolérances de la réponse, ou deux leurres entre eux.
**Figures** : quadrillage principal et secondaire, une tangente toujours tracée en entier. **Courbes** :
x(t) = x_f·(1 − e^(−t/τ)), la seule forme du code (aucune formule montrée) ; la fenêtre fait 6τ à 8τ, si
bien que sa moitié est loin de t½.

Niveaux et poids (bible `00-reussir-le-bac.md` §4, l. 136-138) : **R** ressources, **E** démarche
expérimentale, **P** problème ; PC 50 / 15 / 35, SM 45 / 15 / 40, SVT 60 / 15 / 25 (en SVT, le poids P
va au seul gabarit 7).

| # | id | Niveau | Tirage, réponse | Capacités PC, SM · SVT | Pièges (calcul) |
|---|---|---|---|---|---|
| 1 | `cin-redox` | R | deux couples parmi H₂O₂/H₂O, I₂/I⁻, S₂O₈²⁻/SO₄²⁻, S₄O₆²⁻/S₂O₃²⁻, MnO₄⁻/Mn²⁺, H₃O⁺/H₂ avec Zn²⁺/Zn (2011 N), Mg²⁺/Mg ; le sens est donné par l'énoncé (« X réagit avec Y ») ; demi-équations, puis équation parmi quatre | 2.1.1.1 · 2.1.1.1 | électrons non égalisés (MnO₄⁻ : 5 contre 2) ; non annulés ; H₃O⁺ oublié ; rôles inversés ; électrons du mauvais côté |
| 2 | `cin-facteurs` | E | trois ou quatre expériences : T ∈ {20, 30, 40, 50 °C}, une concentration ×1 ou ×2 ; durées ou courbes du modèle (sens seul garanti) ; paire à comparer, conclusion, vrai/faux forme 2024 1-a ; PC, SM : l'interprétation par les chocs | 2.1.1.2, 2.1.2.6, 2.1.2.11 · 2.1.1.2, 2.1.2.6, 2.1.2.7, 2.1.2.12 | variable non isolée ; facteur confondu ; mauvais sens ; excès sans effet ; T et C confondus ; une seule condition au choc ; état final changé ; conclure sans comparer (B-copie) |
| 3 | `cin-suivi` | E | V ∈ {100, 200, 250, 500 mL} ; V_p ∈ {5,0 ; 10,0 ; 20,0 mL} ; C₂ ∈ {1,0 ; 2,0 ; 5,0} × 10⁻² mol·L⁻¹ ; V_E tiré du modèle, gardé entre 5 et 20 mL ; rôle de la trempe ; n(I₂) = C₂·V_E/2 ; x = n(I₂)·V/V_p | 2.1.2.1, 2.1.2.2, 2.1.2.4 · idem | ½ oublié (×2) ; ½ inversé (×4) ; V/V_p oublié ; V_p/V à la place ; mL non convertis (×1000) ; trempe qui « détruit » |
| 4 | `cin-vitesse` | R | x_f ∈ {0,5 … 5 mmol}, τ ∈ {5, 8, 10, 15, 20 min} ou {20 … 60 h}, V ∈ {50, 200, 250, 500 mL} (**jamais 1 L**, ni 100 mL : un 1/V oublié ne doit pas garder les chiffres), t₁ ∈ {0,5τ ; τ ; 1,5τ} (tangente passant par (t₁ + τ ; x_f), point de quadrillage) ; v = x_f·e^(−t₁/τ)/(τ·V) ; unité tirée : mol·L⁻¹·min⁻¹, mmol·L⁻¹·h⁻¹ ; où v est maximale ; pourquoi elle baisse | 2.1.2.5, 2.1.2.7, 2.1.2.8 · 2.1.2.5, 2.1.2.8, 2.1.2.9 | 1/V oublié ; ×V ; x(t₁)/t₁/V (pour t₁ = 0,5τ, rapport 1,30 : au bord, rejeté si < 2 tolérances) ; v(0) rendue pour v(t₁) ; min ↔ h (×60) ; ralentissement « par le temps » (B-temps), par les produits |
| 5 | `cin-demi` | R | courbe x(t), n(limitant)(t), n(réactif en excès)(t) (coefficient 1 ou 2) ou [ ](t) ; t½ lu ; vrai/faux 2024 1-b | 2.1.2.9, 2.1.2.10 · 2.1.2.10, 2.1.2.11 | moitié de la fenêtre ; τ (tangente et palier : 1,44·t½) ; n₀/2 pour l'excès (jamais atteint, ou au mauvais endroit) ; coefficient oublié ; « fini à 2 t½ » |
| 6 | `cin-grandeur` | P | **PC, SM seulement** (`filieres`). Formes 2010 (G = a·x + b), 2021 (σ = 0,25 − 160x), 2011 (x = x_max·ΔP/ΔP_max) ; a, b tirés cohérents ; x_f ; grandeur à t½ = (g₀ + g_f)/2 ; « Montrer que v = −(1/(160·V₀))·dσ/dt » (ligne à choisir) ; v₁ par une tangente à g(t) en mol·m⁻³·min⁻¹ (V en m³) ; sens de variation (forme 2010, 4) | 2.1.2.3, 2.1.2.5, 2.1.2.8, 2.1.2.10 | g₀/2 ; variation seule ; V₀ oublié ; signe perdu ; dérivée d'une constante gardée ; L ↔ m³ (×1000) ; G par le nombre d'ions (tlr.conductance) |
| 7 | `cin-probleme` | P | **forme 2024 N, Partie 1** : vrai/faux (a, b, c ; en SVT, c remplacé par « La température est un facteur cinétique. ») → t½ lu → v(t₁) en mmol·L⁻¹·h⁻¹ ; x_f, τ (h), V, t₁ tirés ; une fois sur trois, les valeurs du sujet (x_f = 0,50 mmol, t½ = 24 h, V = 200 mL, t₁ = 60 h) | 2.1.1.2, 2.1.2.8, 2.1.2.10, 2.1.2.11 · 2.1.1.2, 2.1.2.6, 2.1.2.9, 2.1.2.11 | B-2demi ; +point-tangence ; +moitie-fenetre ; 1/V oublié ; x/t |

Toutes les capacités du §1.2 ont un gabarit (B7), et la leçon enseigne chacune. Renvois de `fin` :
équation → 1 ; facteurs, excès, chocs → 2 ; trempe, équivalence, x = n(I₂) → 3 ; v, tangente, 1/V → 4 ;
t½, moitié de la durée, excès → 5 ; σ, G, ΔP → 6 (PC, SM) ; sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Modèle de la leçon** (τ = 10 min, x_max = 2,0 mmol, V = 0,200 L) : x(t) = 2,0·(1 − e^(−t/10)).
x(2) = 0,363 ; x(4) = 0,659 ; x(6) = 0,902 ; x(8) = 1,101 ; x(10) = 1,264 ; x(14) = 1,507 ; x(20) = 1,729 ;
x(30) = 1,900 ; x(40) = 1,963 mmol. t½ = 10·ln 2 = 6,93 min. Prolongement de `points` : pente 0,659/4 =
0,165 mmol·min⁻¹, 3,30 mmol à 20 min. Tangente à l'origine : pente 0,200 mmol·min⁻¹, rejoint 2,0 mmol à
10 min (jamais écrit) ; v(0) = 0,200/0,200 = 1,00 mmol·L⁻¹·min⁻¹. Tangente en 10 min : pente
0,2·e⁻¹ = 0,0736 mmol·min⁻¹ ; ordonnée à l'origine 1,264 − 0,736 = 0,528 ; à 20 min, 2,000 ;
v(10) = 0,368 mmol·L⁻¹·min⁻¹ = 3,7 × 10⁻⁴ mol·L⁻¹·min⁻¹. Leurres : sans 1/V, 7,4 × 10⁻⁵ ; x/t,
1,264/10/0,2 = 0,632 → 6,3 × 10⁻⁴ (à 72 % de la réponse). Lecture 0,5 au lieu de 0,528 : pente
0,075, v = 3,75 × 10⁻⁴ (+2 %). `q2` : 0,0736/0,2 = 0,37 mmol·L⁻¹·min⁻¹. À 40 °C (τ′ = 10/3 min) :
t½′ = 2,31 min, même palier.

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
1,06 mS (palier « voisin de 1 mS » de la transcription) ; G(t½) = 2,5·10⁻³ − 0,72 × 1,0·10⁻³ = 1,78 mS ;
leurres G₀/2 = 1,25 mS et x_f non divisé : 2,5·10⁻³ − 0,72 × 2,0·10⁻³ = 1,06 mS (G_f, montré seulement
au `reveal`).

**2024 N** : modèle calé sur la figure re-mesurée, x = 0,50·(1 − e^(−t/τ)) avec τ = 24/ln 2 = 34,6 h :
x(60) = 0,50 × (1 − e^(−1,733)) = 0,50 × 0,823 = 0,412 mmol (mesuré : 0,411) ; pente en 60 h =
(0,50/34,6) × 0,177 = 2,55 × 10⁻³ mmol·h⁻¹ (mesuré : 2,56 × 10⁻³) ; ordonnée à l'origine de (T) =
0,412 − 60 × 2,55 × 10⁻³ = 0,259 (mesuré : 0,2585). La redessinée est donc fidèle. v(t₁) = 2,55 × 10⁻³ /
0,200 = 1,28 × 10⁻² → 1,3 × 10⁻² mmol·L⁻¹·h⁻¹ ; leurres 2,6 × 10⁻³ (sans 1/V), 0,412/60/0,2 = 3,4 × 10⁻² ;
t½ = 24 h = 6 carreaux de 4 h ; leurres 6 h (carreau lu 1 h), 120 h (moitié des 240 h du cadre). À 2 t½ = 48 h, x < x(60) = 0,411 < 0,50 : `bac-vf` « faux » tient sur
la figure seule.

**2021 N** : x_f = n₀(HO⁻) = 1,0 × 10⁻³ mol ; leurres n₀/V₀ = 1,0 × 10⁻² ; n₀·V₀ = 1,0 × 10⁻⁴.
σ(t½) = 0,25 − 160 × 5,0 × 10⁻⁴ = 0,17 S·m⁻¹ ; σ_f = 0,25 − 0,16 = 0,09 S·m⁻¹ (palier « voisin de 0,09 »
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
| 2. `exces-pari` (`apres`) | « plus d'iodure, plus vite » : « the amount of chemical change occurring in the solutions at any moment varies directly with the amount of iodide » | même article (OCR) | [V], même réserve |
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
4. **Concentration et t½** (SVT 2.1.2.12) : dans le modèle (ordre 1 en H₂O₂), doubler n₀(H₂O₂) avance le
   premier bleu mais **ne change pas t½** ; doubler l'iodure le divise par deux. La leçon ne dit donc
   « plus concentré, t½ plus court » que pour l'iodure (`chaud-demi`), et le gabarit 2 ne compare des t½
   à concentrations différentes que sur des courbes données. Ce que les sujets SVT attendent (« plus de
   réactif, t½ plus court » en général ?) : à vérifier dans un sujet SVT.
5. **La définition de t½** : x_f/2 (bible C2) ou x_max/2 (ancienne leçon, `items.yaml`) ? Aucun texte
   officiel lu ; elles coïncident ici.
6. **Définitions de « lente » et « rapide »** : idée-clé de la bible [PROPRE] ; le cadre n'en donne pas.
7. **Le couple S₄O₆²⁻/S₂O₃²⁻ et le dosage du diiode à l'empois** : aucun sujet transcrit ne les contient.
8. **H₃O⁺ ou H⁺** dans les demi-équations du bac : un seul sujet relevé (2011 N, H₃O⁺) ; ce que les
   correcteurs acceptent n'est pas connu.
9. **Les figures 2010 et 2021** : décrites « lectures d'échelle à confirmer » ; non redessinées. La
   vérification de `_incoming` trouve t½ ≈ 13 min en 2010 (la banque disait 20) : non utilisé.
10. **Le modèle des chocs** (`chocs`) : nombres d'illustration, pas une mesure ; la note de la scène le dit.
11. **« Choix d'une méthode de suivi selon la valeur de (t1/2) »** (annexe) : critère attendu inconnu ;
    non enseigné.
12. **τ′ = τ/3 à 40 °C** : choix du modèle ; seul le sens (plus chaud, plus vite) est sourcé (cadre ;
    Harcourt et Esson : « If it rose at all the rate of change was of course increased », OCR).
13. **Réserve SVT** du §1.4 ; aucun sujet SVT de cinétique transcrit.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **Une leçon ou deux.** Une leçon de 35 étapes, sans marge. Coupe proposée si l'on préfère deux leçons :
   A « Lentes, rapides, facteurs » = parties 0 à 4, plus `trempe` et un exemple de bac 2024 1-a/c
   (≈ 16 étapes) ; B « Suivi temporel et vitesse » = parties 5 à 12 (≈ 26 étapes), qui garde l'horloge en
   énigme. Le fil de l'horloge relie les deux chapitres ; c'est l'argument pour une seule leçon.
2. **Le fil rouge H₂O₂ + I⁻** (Harcourt et Esson, [V]) plutôt que S₂O₈²⁻ + I⁻ de l'ancienne leçon.
3. **La courbe de la leçon est un modèle** (τ = 10 min, V = 200 mL, n₀ = 2,0 mmol), dit comme tel, avec
   τ′ = τ/3 à 40 °C non sourcé. Alternative : n'utiliser que les figures des sujets (perd la figure-clé).
4. **H₃O⁺** dans les demi-équations (comme 2011 N et la leçon suivante) plutôt que H⁺.
5. **t½ défini par x_f/2**, avec « ici x_f = x_max ».
6. **Le jeu `chocs`** : copie adaptée de la loupe `duo` (glyphes immobiles, chocs comptés entre voisins,
   éclairs), ou repli bon marché : la scène `barres` (deux barres « chocs » et « chocs efficaces » par
   condition). Un vrai mouvement de particules serait un type nouveau : non proposé.
7. **`ralentit` = curseur puis question** dans la même étape (forme du `rappel` de dosage, curseur ouvert).
   Si le moteur ne le permet pas, le curseur passe dans `rappel`.
8. **SVT** : parties 4 et 9 et `bac-2c` retirées par bouton « Passer à la suite » (30 étapes).
9. **La catalyse hors de la leçon** (§1.3), même si les sujets 2023 et 2025 la mêlent aux facteurs.
10. **`sigma` sur la relation de 2010 sans sa figure** (non mesurée) : d'accord, ou faire mesurer la
    figure 1 de 2010 (et celle de 2021) avant d'écrire la leçon ?

## 11. Ce que ce plan a repris des critiques faites aux plans voisins

- **Rien n'est lisible avant la question** : axes non chiffrés et barres sans nombre dans l'horloge ;
  colonne I₂ masquée dans `tableau` ; tangente absente avant `tangente-0`, la tangente en t₁ absente avant
  `tangente-t1` ; l'instant où la tangente à l'origine rejoint le palier jamais écrit (il est un leurre de
  `demi`) ; aucune droite x_f/2 avant `demi` ; le curseur de `ralentit` n'affiche jamais x ; les nombres
  de l'horloge ne sont jamais affichés (le 4ᵉ bleu tomberait près de t½).
- **Options de même forme**, sans justification isolée ; pas de oui/non (le vrai/faux de 2024 devient
  trois options justifiées toutes les trois).
- **Calculs faux courants vérifiés** : V = 200 mL (un 1/V oublié change les chiffres) ; t½ loin de la
  moitié de la fenêtre et de τ ; σ₀/2 et la variation seule écartés de σ(t½) ; aucune valeur affichée
  reprise comme option.
- **Lectures au téléphone** : quadrillage sur toute figure lue ; tolérance 12 % héritée par les calculs ;
  aucune valeur trouvée par une question n'est redonnée par la suivante.
- **Périmètre** : la catalyse, la spectrophotométrie et le piège x_max/2 sont dehors, avec les lignes du
  cadre ; les silences sont marqués [DÉDUIT] ; les ids SVT décalés sont relevés à part.
