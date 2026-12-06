# Spec v3 : les lois de Newton (`pc/lois-de-newton`)

> Plan d'auteur pour la leçon pilote `/pilote/lois-de-newton` (dossier de contenu `content/pc/lois-de-newton/`,
> fichiers `lois-de-newton-*.js`), premier chapitre du sous-domaine « Mécanique ». Ligne 7 de la carte
> [`10-premier-semestre.md`](../10-premier-semestre.md) §4 b2 (en classe fin janvier-février [DÉDUIT], filières
> PC, SM, SVT ; mécanique 27 % de l'épreuve en PC et SM, 26 % en SVT). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md` §2 et §5. Modèle de forme : [`rlc-libre.md`](rlc-libre.md). Fiche :
> bible M1 (`docs/bible/02-physique.md`, l. 1044-1118) ; frontière avec M2 et M3 (l. 1122, l. 1215). Leçon minée,
> non portée : `content/pc/lois-de-newton/` (`lesson.md`, `items.yaml` : vingt et une `misconceptions`,
> `bank.yaml`, `spec-scene-tremplin.md`). Sujets : `docs/sujets/pc/lois-de-newton.md` (une entrée, 2019 N,
> Partie I) et les exercices du sas `docs/sujets/_incoming/` rangés en `lois-de-newton` (2024 R, 2022 R, 2017 N,
> 2011 N, 2010 N, 2015 R ; §1.4 et §7).
>
> **Format allégé** : 40 étapes, 36 questions (10 paris de prédiction, 20 questions à bonne réponse,
> 6 « Vérifie »), 1 manipulation, 7 gabarits. Révisé le 2026-12-06 d'après deux critiques (§12).
>
> **DÉCISION À PRENDRE EN TÊTE : une scène d'un type nouveau, `mobile`** (§3.4). Aucune leçon en ligne ne
> dessine un solide, ses forces et ses vecteurs vitesse et accélération. La scène `tremplin` de l'ancienne
> leçon existe (`web/src/lib/scene2d/tremplin-*.ts`), mais dans l'autre moteur : sa géométrie se reprend, pas son
> code. Les autres scènes se copient : `droite` (de `dipole-rc-scenes-c.js`), `quiz` et `end` (de
> `rlc-libre-scenes-c.js`).
>
> **Tout nombre est à recalculer par le code** (`lois-de-newton-outils.js`). Les valeurs écrites ici sont
> des contrôles faits à la main, avec leur calcul (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

Du tronc commun : forces, représentation vectorielle, poids P = m·g, principe d'inertie énoncé, équilibre sous
deux ou trois forces, projection d'un vecteur (bible M1, prérequis). De 1ère Bac : travail, énergie cinétique. De
maths : la dérivée (vitesse = dérivée de la position). Il ne sait pas encore que **l'accélération est un vecteur**
qui peut ne pas avoir le sens de la vitesse, ni pourquoi un mouvement continue sans force.

**Le fil : « une force ne fait pas avancer, elle change la vitesse ».** Le palet qui glisse seul (énigme) dit que
le mouvement n'a pas besoin de cause. La chronophotographie montre ce que fait une force : à chaque intervalle,
elle ajoute au vecteur vitesse le même Δv⃗, **dans son sens à elle**, quel que soit le sens du mouvement
(`pousse-pari`, `cote-pari`, `frein`). La deuxième loi met un nombre sur ce Δv⃗ : m·Δv⃗/Δt = ΣF⃗. Tout le reste
(virage, plan incliné, bac) en découle.

### 1.2 Le nom et les capacités officielles

Chapitre « 1- Lois de Newton » (cadres 2025 : PC p. 10, `pc-pc.yaml` l. 261-274 ; SM p. 10, `pc-sm.yaml` l. 274-287 ;
SVT p. 9, `pc-svt.yaml` l. 237-250). Annexe des contenus, mot pour mot (PC p. 21, `pc-pc.yaml` l. 516 ; SM p. 23,
`pc-sm.yaml` l. 530) : « 1.1. Vecteur vitesse- vecteur accélération- vecteur accélération dans le repère de
Freinet. », « 1.2. Deuxième loi de Newton : rôle de la masse - importance du choix du référentiel dans l'étude du
mouvement du centre d'inertie d'un solide - référentiels galiléens. », « 1.3. Troisième loi de Newton : Principe
des actions réciproques ». TP (PC p. 27, l. 545 ; SM p. 28, l. 559) : « 1- Lois de Newton », objectif « Vérifier
expérimentalement la deuxième loi de Newton. » SVT : pas d'annexe (`pc-svt.yaml` l. 418).

La leçon prend aussi **une capacité du chapitre « 2- Applications »** : le solide sur un plan horizontal ou incliné.
L'annexe la range en « 2.2. Mouvements plans : - mouvement d'un solide sur un plan horizontal et sur un plan
incliné. » (PC p. 22, l. 517), mais le référentiel du dépôt la rattache à `lois-de-newton` (`notions_app`,
`pc-pc.yaml` l. 288, `pc-sm.yaml` l. 301, `pc-svt.yaml` l. 260) et la bible aussi (M3, « `lois-de-newton` R7 »). Les
sujets transcrits la posent dans un exercice « lois de Newton » (sept exercices, §7).

Elle **utilise comme outils**, sans en faire le sujet d'étude, deux capacités que le référentiel rattache à
`chute-mouvements-plans` : le mouvement rectiligne uniformément varié et le diagramme v_G = f(t). Elles sont
déclarées sur les étapes et les gabarits qui les font travailler (ci-dessous), parce que les sujets les posent dans
l'exercice du plan incliné (2019 N Q2 « En exploitant cette courbe », Q4 « Écrire l'expression numérique de
l'équation horaire x = f(t) » ; 2024 R 1-2-1 ; 2022 R 1.2.1).

| Id PC et SM (SVT) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.4.1.1` (idem) | Connaître et exploiter les expressions du vecteur vitesse instantanée et du vecteur accélération. | `vitesse`, `pousse-pari`, `delta`, `accel` |
| `1.4.1.2` (idem) | Connaître l'unité de l'accélération. | `accel`, `dimension` |
| `1.4.1.3` (idem) | Connaître les coordonnées du vecteur accélération dans un repère cartésien et dans la base de Freinet. | `accel` (cartésien), `virage-pari`, `an-calc` (Freinet) |
| `1.4.1.4` (idem) | Exploiter le produit a⃗.v⃗ pour déterminer la nature du mouvement (accéléré - retardé). | `nature` |
| `1.4.1.5` (idem) | Connaître le référentiel galiléen. | `referentiel` |
| `1.4.1.6` (idem) | Connaître la deuxième loi de Newton ΣF⃗ext = m.ΔV⃗G/Δt et ΣF⃗ext = m.a⃗G ; et son domaine de validité. | `delta` (forme ΔV⃗/Δt), `masse-pari` (`apres`), `banc` (validité) |
| `1.4.1.7` (idem) | Reconnaître le rôle de la masse dans l'inertie d'un système. | `masse-pari`, `banc` |
| `1.4.1.8` (idem) | Appliquer la deuxième loi de Newton pour déterminer les grandeurs cinématiques v⃗G et a⃗G et les grandeurs dynamiques et les exploiter. | `rappel`, `horizontal`, `plan-ed`, `normale`, `reaction`, `bac-ed`, `bac2-ed` |
| `1.4.1.9` (idem) | Connaître et utiliser la troisième loi de Newton. | `cheval`, `livre` |
| `1.4.1.10` (idem) | Utiliser les équations aux dimensions. | `dimension` (`apres` : a_N = v²/ρ) |
| `1.4.2.7` (SVT `1.4.2.3`), outil | Connaître et exploiter les caractéristiques du mouvement rectiligne uniformément varié et ses équations horaires. | `horaire-x`, `horaire`, `pente-t2`, `bac2-a`, `bac2-b` (`apres` : éliminer t) |
| `1.4.2.8` (SVT `1.4.2.4`), outil | Exploiter le diagramme de la vitesse v_G = f(t). | `masse-pari`, `banc`, `bac-a` |
| `1.4.2.10` (SVT `1.4.2.6`) | Appliquer la deuxième loi de Newton pour établir l'équation différentielle du mouvement du centre d'inertie d'un système sur un plan horizontal ou incliné et déterminer les grandeurs cinématiques et dynamiques caractéristiques du mouvement. | `horizontal`, `coupe-pari`, `composante` à `pente-t2`, `bac-*`, `bac2-*` |

Sources des deux lignes « outil » : PC `pc-pc.yaml` l. 285-286 (p. 10) ; SM `pc-sm.yaml` l. 298-299 (p. 11) ; SVT
`pc-svt.yaml` l. 257-258 (p. 9).

**Écarts de libellé SVT** : 1.4.1.1 ajoute « dans un repère cartésien » ; 1.4.1.6 « , et » au lieu de « ; et ».
1.4.1.3 garde la base de Freinet en SVT : le virage est donc pour les trois filières. **Les identifiants du chapitre
« Applications » changent en SVT** : `1.4.2.10` → `1.4.2.6`, `1.4.2.7` → `1.4.2.3`, `1.4.2.8` → `1.4.2.4` ; étapes et
gabarits déclarent les identifiants de chaque filière (§8).

### 1.3 Hors cadre de cette leçon, et pourquoi

Chaque frontière cite la ligne du cadre. **[DÉDUIT]** marque ce qui vient d'un silence du cadre et non d'une
exclusion écrite.

- **La chute verticale** (libre et avec frottement fluide, vitesse limite, τ, Euler) : PC 1.4.2.1 à 1.4.2.6,
  `notions_app: [chute-mouvements-plans]` (`pc-pc.yaml` l. 279-284 ; SVT 1.4.2.1-1.4.2.2, `pc-svt.yaml` l. 255-256).
  Chapitre suivant (bible M2). L'ancienne leçon (R6) y faisait la chute libre et le pari « le plus lourd tombe plus
  vite » : ils partent avec M2. Les conceptions `masse-poids-confondus` et `chute-depend-masse` de `items.yaml` sont
  donc **laissées au chapitre suivant** (§6).
- **Le mouvement rectiligne uniformément varié comme sujet d'étude** (PC 1.4.2.7, 1.4.2.8, `pc-pc.yaml` l. 285-286,
  `notions_app: [chute-mouvements-plans]` ; SVT 1.4.2.3, 1.4.2.4, l. 257-258). La leçon **l'utilise comme outil** du
  plan incliné (1.4.2.10 : « déterminer les grandeurs cinématiques ») et déclare ces identifiants là où elle le fait
  (§1.2) : v(t) = a·t + v₀ et x(t) = ½·a·t² + v₀·t + x₀, obtenues par « la fonction dont la dérivée est a ». **Le
  chapitre `chute-mouvements-plans` doit les reprendre comme sujet d'étude** (à porter dans sa spec).
- **La relation v² − v₀² = 2·a·Δx** : relève de 1.4.2.7 (SVT 1.4.2.3), donc du chapitre suivant. Mais des sujets la
  demandent dans l'exercice du plan : 2011 N, 2-2 (1 pt, `pc-2011-n.md` l. 1007-1012), « Trouver l'expression de
  l'intensité f de la force de frottement en fonction de m, L, v_B et v_C », sans aucune durée. La leçon la **montre
  une fois**, dans l'`apres` de `bac2-b`, comme le geste « éliminer t entre v(t) et x(t) », et le gabarit 4 la fait
  travailler une fois sur quatre ; elle ne lui donne pas d'étape propre (décision §10 point 5).
- **Le projectile, la particule chargée, les satellites et Kepler, le choix du référentiel « convenable »**
  (géocentrique, héliocentrique : PC 1.4.2.9, `pc-pc.yaml` l. 287, et 1.4.2.11 et suivantes, tous
  `chute-mouvements-plans`) : chapitres suivants. La trajectoire courbe de `cote-pari` n'est pas étudiée (ni
  équation, ni parabole) : on n'y regarde que le sens de Δv⃗. L'annexe range pourtant dans ce chapitre-ci
  « importance du choix du référentiel » (`pc-pc.yaml` l. 516) : `referentiel` en porte le cœur (le bus, puis « pour
  un mouvement sur Terre, on choisit le référentiel terrestre »).
- **Les forces d'inertie dans un référentiel non galiléen** [DÉDUIT] : aucune capacité ne les cite (`pc-pc.yaml`
  l. 265-288) ; bible M1, « Pour aller plus loin ». La leçon dit seulement « ce référentiel n'est pas galiléen, la loi
  ne s'y applique pas ».
- **Le frottement solide statique, le coefficient de frottement, l'angle de frottement** [DÉDUIT] : aucune des
  capacités 1.4.1.x et 1.4.2.10 ne les cite (`pc-pc.yaml` l. 265-288 ; `pc-svt.yaml` l. 241-260). R⃗ = R⃗_N + f⃗ et
  R = √(R_N² + f²) suffisent ; c'est ce que demandent 2010 N 1-3 et 2017 N 1.4.
- **La rotation** (chapitre 1.4.3 du cadre) et le système poulie-charge (2011 R, 2024 N Partie 2) : `rotation-axe-fixe`.

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 40 étapes | toutes | toutes | toutes |
| Capacités | 1.4.1.1-10, 1.4.2.10 ; outils 1.4.2.7, 1.4.2.8 | 1.4.1.1-10, 1.4.2.10 ; outils 1.4.2.7, 1.4.2.8 | 1.4.1.1-10, 1.4.2.6 ; outils 1.4.2.3, 1.4.2.4 |
| TP de l'annexe | l. 545 | l. 559 | pas d'annexe |
| Au bac (sujets transcrits) | 2019 N ; sas : 2024 R, 2022 R, 2017 N, 2011 N, 2010 N, 2015 R (§7) | aucun relevé | aucun relevé |

**Rien en moins pour la SVT** : les dix capacités 1.4.1.x y sont les mêmes, aux deux écarts de libellé près
(`pc-svt.yaml` l. 241-250), et 1.4.2.6 a mot pour mot le libellé de 1.4.2.10 (l. 260). **Réserve SVT** (comme RLC) :
le cadre transcrit porte « Filière : Sciences agronomiques » [NC] (`pc-svt.yaml` l. 417). La bible cite un sujet SVT
R 2026 (piste horizontale, a_G = (F − f)/m, freinage) [OFF-sujet] **non transcrit** : il ne sert pas (§9.3 point 6).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`glisse-pari`** (scène `mobile`, jeu `table`, figure-clé) : sur une table à coussin d'air, vue de dessus, un
   lanceur pousse le palet puis le lâche ; les frottements sont négligeables. À partir du lâcher, une
   chronophotographie marque sa position toutes les 60 ms. Que font les écarts ? Ils restent égaux : plus rien ne
   pousse, et le palet continue.
2. **`galilee`** (scène `mobile`, jeu `rampes` ; histoire, B8, [S]) : dans le cas idéal sans frottement, une bille
   descend un plan et remonte sur un plan opposé à sa hauteur de départ, quelle que soit sa pente. Si le second plan
   est horizontal ? Elle ne s'arrête plus.

**La question qui reste ouverte : si rien n'est nécessaire pour avancer, à quoi sert une force ?**

**Le retour (`retour`, partie 9).** Le palet de la partie 1 revient, sans force : ses écarts égaux, et la lecture
« a⃗ = 0⃗ ». Une force ne fait pas avancer : elle ajoute à la vitesse, à chaque instant, un Δv⃗ dans son sens à
elle. Sans force, rien ne change, et le palet continue. La phrase forte : « Une force ne fait pas avancer : elle
change la vitesse. »

---

## 3. La chaîne des idées

1. Énigme : sans force, le palet continue à vitesse constante (inertie) → 2. Galilée : sans frottement, un
mouvement horizontal se conserve → 3. un mouvement se décrit dans un référentiel ; vue du sol, la bille du bus garde
sa vitesse, vue du bus elle accélère sans force : ce référentiel n'est pas galiléen → 4. le vecteur vitesse se
construit sur la chronophotographie (v⃗ᵢ ≈ Mᵢ₋₁Mᵢ₊₁ / 2τ, tangent) → 5. une force constante dans le sens du
mouvement : les écarts croissent régulièrement, et Δv⃗ = v⃗₅ − v⃗₃ se construit → 6. **une force de côté : Δv⃗ a le
sens de la force, pas celui de la vitesse** → 7. on mesure ΔV⃗/Δt → 8. une force opposée : les écarts diminuent
régulièrement → 9. a⃗ = dv⃗/dt, en m·s⁻², a_x = d²x/dt² → 10. dans un virage à vitesse constante, a⃗ ≠ 0⃗, vers le
centre : a_N = v²/ρ → 11. la nature du mouvement se lit sur le signe de a⃗·v⃗ → 12. à force égale, masse double,
accélération moitié : ΣF⃗ = m·a⃗_G → 13. l'équation aux dimensions → (pause et rappel) → 14. troisième loi : deux
forces égales et opposées, sur deux corps différents → 15. la méthode (système, référentiel, bilan, loi,
projection) sur un plan horizontal → 16. la force motrice coupée, le frottement freine → 17. le plan incliné :
m·g·sin α le long, m·g·cos α perpendiculaire → 18. l'équation différentielle, R_N, R, x(t) → 19. lire a sur
x = f(t²) (pente = a/2) → 20. retour → 21. le bac.

### 3.1 La figure-clé : la chronophotographie du palet (scène `mobile`, jeu `table`)

Valeurs de la leçon (§9.1) : **τ = 60 ms**, palet lancé à **v₀ = 0,50 m·s⁻¹** (écart 3,0 cm sans force) ; force
« de côté » ou « dans le sens du mouvement » donnant **a = 1,5 m·s⁻²** (écarts qui croissent de a·τ² = 0,54 cm) ;
force de freinage, différente, donnant **a = 0,80 m·s⁻²** (écarts qui diminuent de 0,29 cm). Vue de dessus, grille
de 1 cm (`gr:1`). Échelle des vecteurs vitesse affichée (« 1 cm ↔ 0,1 m·s⁻¹ ») dès que des vecteurs paraissent. La
masse et la valeur des forces **ne s'affichent pas** en partie 3 : une force est une flèche, sans nombre (la loi
vient en partie 5).

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `glisse-pari` | le lanceur pousse puis lâche, **sans point marqué pendant la poussée** ; M₀ marqué au lâcher ; au `reveal`, M₁ à M₉ paraissent un à un, équidistants ; cote « 3,0 cm » à la fin |
| 2 | `vitesse` | la cote « M₃M₅ = 6,0 cm » paraît (`cote:1`) ; au `reveal`, v⃗₄ tangent, et sa lecture « 0,50 m·s⁻¹ » |
| 3 | `pousse-pari` | relance : M₀ à M₂ à 3,0 cm, puis la flèche F⃗ dans le sens du mouvement (`F:1`) ; au `reveal`, les points suivants, écarts croissants, lecture « + 0,54 cm à chaque intervalle », puis v⃗₃, v⃗₅ et **Δv⃗ = v⃗₅ − v⃗₃** (accent, dans le sens du mouvement), l'étiquette « Δv⃗ » à la fin du tracé |
| 4 | `cote-pari` | la flèche F⃗ tourne de 90° par rapport au lancer ; au `reveal`, la trajectoire se courbe, puis les v⃗ aux points impairs, puis les Δv⃗ |
| 5 | `delta` | seuls v⃗₃, v⃗₅ et Δv⃗ = v⃗₅ − v⃗₃ restent, avec la lecture « ‖Δv⃗‖ = 0,18 m·s⁻¹ » ; au `reveal`, la flèche a⃗ et « 1,5 m·s⁻² » |
| 6 | `frein` | relance selon le lancer, F⃗ opposée ; au `reveal`, les points se resserrent (dix intervalles), Δv⃗ opposé à v⃗, puis a⃗ (accent) opposé au mouvement |
| 7 | `accel` | le repère (O, i⃗) posé le long du mouvement freiné (`rep:1`) ; au `reveal`, la lecture « a_x = −0,80 m·s⁻² » |
| 8 | `retour` | le palet de `glisse-pari` sans force (F:0), points équidistants, lecture « a⃗ = 0⃗ » |

**Ses trois paris** : `glisse-pari` (sans force, le palet ralentit-il ?), `pousse-pari` (une force constante
fixe-t-elle une vitesse ?), `cote-pari` (le changement de vitesse a-t-il le sens de la vitesse ou celui de la
force ?). Ce dernier est le pari central : `pousse-pari` vient de construire un Δv⃗ dans un cas où force et vitesse
ont le même sens ; `cote-pari` ne change que la direction de la force, et sépare les deux sens. (`frein` est aussi
un pari sur cette figure, mais ce n'est pas un pari de la figure-clé au sens du §3.1 : il réapplique le fait.)

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Le cadre | Cadre | 1 |
| 3 | Ce que fait une force | Force | 6 |
| 4 | Le virage | Virage | 3 |
| 5 | La deuxième loi | 2ᵉ loi | 4 |
| 6 | La troisième loi | 3ᵉ loi | 2 |
| 7 | La méthode | Méthode | 2 |
| 8 | Le plan incliné | Plan incliné | 7 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Au bac | Au bac | 6 |
| 11 | Bilan | Bilan | 5 |

**40 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une
`ok`, indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 17ᵉ étape
sur 40 (42,5 %)**, précédé de la pause (texte « mi-parcours »). A7 : les seules étapes sans action sont `retour`,
`bac-ed` et `fin`, jamais deux de suite ; aucune suite de plus de cinq étapes sans pari ni « Vérifie ».

### 3.3 Conventions et notations (tenues partout)

**Relevé des sujets** (sept exercices ; lignes relues le 2026-12-06 sauf 2015 R) :

| Sujet | Repère et sens | Notations | Forme des questions |
|---|---|---|---|
| 2019 N, Ex. IV, Partie I (`pc/lois-de-newton.md` l. 39-60) | (A, i⃗) **dans le sens de la descente** | a_G, V_G ; « la réaction du plan incliné » (l. 45-46), sans lettre | « montrer que l'expression de l'accélération a_G … est : » ; « En exploitant cette courbe » ; « Écrire l'expression numérique de l'équation horaire x = f(t) » |
| 2024 R, Ex. 5, 1 (`_incoming/pc-spc-2024-r.md` l. 630-762) | R₁(A, i⃗₁, j⃗₁), i⃗₁ **vers B, le bas de la pente** | a_x1, V_x ; la réaction n'est pas nommée | « montrer que l'expression … s'écrit » ; « Déterminer graphiquement » ; « Déduire l'intensité f » ; « Vérifier que » |
| 2022 R, Ex. 4, Partie 1 (`_incoming/pc-spc-2022-r.md` l. 558-668) | (O, i⃗) **vers le haut de la pente** (montée) | d²x/dt², a_1x ; la réaction n'est pas nommée | « Montrer que l'équation différentielle du mouvement s'écrit » ; « En exploitant la courbe » ; « trouver la distance AB » |
| 2017 N, Ex. IV, Partie I (`_incoming/pc-2017-n.md` l. 693-738) | (A, i⃗', j⃗') « lié à un référentiel terrestre considéré galiléen », descente | v_G, dv_G/dt ; « l'intensité R de la force exercée par le plan incliné » (1.4) | « équation différentielle vérifiée par la vitesse v_G … dv_G/dt = g.sinα − f/m » ; « v_G(t) = b.t + c. Déterminer les valeurs de b et de c » ; 2.1 : f' sachant a_x = −3 m.s⁻² |
| 2011 N, parties 1 et 2 (`_incoming/pc-2011-n.md` l. 971-1012) | (A.ı⃗), descente sans frottement ; puis plan horizontal | a_G, v_B, v_C, L | « établir l'expression de l'accélération a_G … en fonction de g et α » ; « Déterminer … la nature du mouvement » ; « A l'aide des équations horaires … trouver v_B » ; « f … en fonction de m, L, v_B et v_C » (sans durée) |
| 2010 N, Mécanique, 1 (`_incoming/pc-2010-n.md` l. 1577-1592) | R₁(A, i⃗₁, j⃗₁) « supposé galiléen », descente sans frottement | a_G, V_B ; « L'intensité R de la force associée à l'action du plan AB » (1-3) | « Les composantes du vecteur accélération » ; « V_B la vitesse de G au point B » (AB seul donné) |
| 2015 R, bloc 7, skieur (`_incoming/pc-2015-r.md` l. 1612) | énoncé **non relu** : seul son classement en `lois-de-newton` (3,00 pts) est lu | | |

Tous : « référentiel terrestre » supposé ou considéré galiléen. g = 10 m.s⁻², sauf 2010 N (9,8 m.s⁻²). 2025 N,
« base de Freinet (u⃗ ; n⃗) », n⃗ vers le centre, pour les satellites seulement (`chute-mouvements-plans.md` l. 652,
726-727).

**Les conventions de la leçon** :
- g = 10 m·s⁻² partout (comme les sujets récents).
- Forces : P⃗ (poids) ; **R⃗, l'action du plan** (c'est la grandeur que nomment les sujets : « la réaction du plan »,
  « l'intensité R ») ; R⃗ = R⃗_N + f⃗, avec **R⃗_N** sa composante normale et f⃗ le frottement ; F⃗ (force motrice).
  R⃗_N est la notation de la banque pour 2024 R (`bank.yaml` l. 797) ; la banque note aussi N⃗ pour 2010 N et 2017 N
  et le reconnaît (l. 1062 : « l'énoncé la note R ») : la leçon ne garde que R⃗_N. Le paramètre de scène s'appelle
  `RN`.
- Axe Ox **le long du plan, dans le sens du mouvement étudié** (descente dans la leçon, montée en 2022 R) ; Oy
  perpendiculaire, vers l'extérieur du plan. Coordonnées : P_x = m·g·sin α (descente) ou −m·g·sin α (montée),
  P_y = −m·g·cos α.
- Base de Freinet (u⃗ ; n⃗) : u⃗ tangent dans le sens du mouvement, n⃗ vers le centre de courbure ;
  a⃗ = a_T·u⃗ + a_N·n⃗, a_T = dv/dt, a_N = v²/ρ (ρ : rayon de courbure ; ρ = R sur un arc de cercle).
- **Graphie** : « base de Freinet » à l'écran (cadre et sujets), et une seule fiche de mot qui dit que le
  mathématicien s'appelle Frenet (décision §10 point 6). Unités : les citations de sujets gardent « m.s⁻² » (mot pour
  mot) ; ailleurs « m·s⁻² » (décision §10 point 10).
- **Formules détachées à 390 px** : jamais plus d'un signe « = » et d'une fraction par rangée ; la base de Freinet
  s'écrit sur deux rangées (`a_T = dv/dt` ; `a_N = v²/ρ`) ; l'équation différentielle du plan incliné aussi
  (`d²x/dt² =` ; `g·sin α − f/m`).

### 3.4 Les scènes : réutilisées, adaptées, nouvelle

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `mobile` | aucune dans le moteur des pilotes ; géométrie de la piste reprise de `web/src/lib/scene2d/tremplin-modele.ts` (β = 10°, sortie à 18°) | **nouvelle (décision §10 point 1)** | décrite ci-dessous |
| `droite` | `dipole-rc-scenes-c.js` (droites des sujets, quadrillage de la figure imprimée, points lus, triangle de pente) | **adaptée** | jeux `banc` (v(t) d'un mobile tiré par F, curseurs F et m, `ctl:'Fm'` propre à la leçon ; une droite fantôme garde la précédente ; lecture de la pente), `xt2` (x en fonction de t², droite par (0 ; 0) et (4,0 s² ; 2,0 m), quadrillage 1 s² × 0,5 m), `bac24` (figure 2 du sujet 2024 R : traits tous les 0,1 s et 0,1 m·s⁻¹, chiffrés « 0,1 » et « 0,2 » seulement, cadre jusqu'à 0,6 s et 0,5 m·s⁻¹, droite de (0 ; 0,10) à pente 0,64), `bac22` (figure 2 du sujet 2022 R : six intervalles de 2/3 d'unité par axe, traits alternés « noir / bleu » rendus `k-ink` / `k-dim`, chiffrés 2 et 4, droite de (0 ; 0) au coin (4 ; 4)) |
| `quiz`, `end` | `rlc-libre-scenes-c.js` | **telles quelles** | contenus seulement |
| `circuit`, `couple`, `courbe` | électricité | non utilisées | |

**La scène nouvelle `mobile`.** Un seul type, cinq jeux. Repère de dessin 1000 × 650 ; positions calculées depuis
les lois de mouvement de `lois-de-newton-outils.js`, jamais posées à l'œil ; classes de couleur seulement ;
l'accent (`k-a`, `s-a`) est réservé à ce que l'étape cherche (Δv⃗, a⃗, ΣF⃗). Paramètres communs : `jeu`, `tit`,
`sub`. Une étiquette ne paraît qu'après ce qu'elle nomme ; les flèches ont une longueur proportionnelle à leur
grandeur, l'échelle est écrite en coin dès qu'une flèche est chiffrée.

| Jeu | Ce qu'il dessine | Paramètres (animables sauf mention) | États utilisés |
|---|---|---|---|
| `table` | table vue de dessus, grille de 1 cm (`gr`) ; le palet (disque, G marqué) ; les points de chronophotographie Mᵢ (t = i·τ) d'un mouvement à accélération constante. Le calcul se fait dans un repère (x le long du lancer, y dans le sens de la force quand elle est de côté) qui **n'est dessiné que si `rep:1`** | `v0x, v0y` (m·s⁻¹), `ax, ay` (m·s⁻²), `tau` (s, fixe), `n` (nombre de points montrés : 0 → N, un à la fois, c'est la révélation), `lanc` (le lanceur pousse puis lâche ; **aucun point marqué pendant la poussée**), `F` (flèche de la force, sans nombre, direction de (ax, ay)), `vv` (v⃗ aux points impairs, par différence centrée), `dv` (constructions Δv⃗ = v⃗ᵢ₊₂ − v⃗ᵢ : v⃗ᵢ₊₂ reporté au point i, différence en accent ; `dv:'35'` : la seule construction v⃗₅ − v⃗₃), `sel` (ne garder que v⃗₃, v⃗₅, Δv⃗), `ac` (flèche a⃗), `cote` (cote M₃M₅), `rep` (repère (O, i⃗)), `lect` (lectures) | §3.1 |
| `piste` | une piste vue de côté (géométrie de la piste de 2019 N, **jamais attribuée au sujet** : ni titre ni sous-titre ne citent 2019) : droite descendante à 10°, arc de rayon R jusqu'à la sortie à 18° ; la moto réduite à un point G et un compteur « v = … » | `R` (m, fixe), `v` (m·s⁻¹, compteur), `aT` (m·s⁻², régime : 0 tenue, −4,0 freinage), `s` (abscisse le long de la piste, animable), `base` (u⃗, n⃗ à l'encre), `acc` (a⃗ en accent, et ses composantes a_T, a_N si `comp`), `cen` (le centre de l'arc, ou « centre : à 25 m » au bord), `sf` (flèche ΣF⃗), `lect` | `virage-pari`, `an-calc`, `nature`, `rappel` |
| `plan` | un plan d'angle `al` (0 : horizontal), un solide (bloc, G marqué) | `al` (degrés, animable pour les cas limites 0° et 90°), `x` (position du solide), `P`, `RN`, `f`, `F`, `R` (flèches 0/1, longueurs à l'échelle des valeurs de l'étape ; `R` : la résultante R⃗ = R⃗_N + f⃗ et son parallélogramme), `comp` (composantes de P⃗ sur les axes, étiquettes « m·g·sin α », « m·g·cos α »), `rep` (repère (O, i⃗, j⃗) incliné ; `sens` : `desc` ou `mont`), `chrono` (points le long du plan, τ en sous-titre), `wagon` (variante « bus » : un wagon, une bille au plancher ; `fr` : freinage ; `vue` : `bus` ou `sol`), `dist` (repère de distance sur la pente), `lect`, `sujet` (disposition imprimée d'un sujet : `24r` A en haut à droite, B en bas à gauche, i⃗₁ vers B ; `22r` montée, F⃗ vers le haut) | `sav-test`, `referentiel`, `horizontal`, `coupe-pari`, `composante` à `horaire`, `bac`, `bac-ed`, `bac2-ed`, `bac2-b` |
| `rampes` | deux plans face à face, une bille | `b2` (pente du second plan, degrés : 30, 15, puis 0), `s` (position de la bille), `hh` (pointillé de la hauteur de départ), `fin` (flèche « … » vers la droite quand b2 = 0) | `galilee` |
| `paire` | deux corps et leurs forces réciproques | `dispo` (`h` : deux blocs et une corde, étiquettes « cheval », « pierre », et le sol ; `v` : un livre sur une table), `fab`, `fba` (flèches réciproques), `sol` (la force du sol sur le cheval, vers l'avant), `p`, `r` (poids et réaction du livre), `lect` | `cheval`, `livre` |

**Si la scène nouvelle est refusée** : `table` et `piste` n'ont pas de remplaçant (ce sont la figure-clé et le
virage) ; `rampes` et `paire` pourraient être des dessins fixes dans une scène `schema` (copie de
`meiose-scenes-c.js`), au prix de révélations moins parlantes.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre, valeurs
affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ; les trois
options (✓ juste ; ✗ leurre → conception du §6). **Les options ne portent aucune justification** : toutes sont
nues, de même forme et de longueur voisine (A5) ; la raison va dans `fb`, l'indice ou `apres`. Seules les copies
fautives du bilan (§4, partie 11) portent une raison, et alors dans les trois options. Les capacités sont entre
parenthèses.

### Partie 0 · Ce qu'il faut savoir (scène `mobile`, jeu `plan`, `al:0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis maths) | « Ce qu'il faut savoir » ; « Un chariot sur un rail » / sans valeur ; le chariot, un axe Ox, aucune flèche. Texte : la position est x(t) = 2t² + 3t (x en m, t en s) ; la vitesse est la dérivée de la position. | `apres` : « v(t) = 4t + 3 : la vitesse est la dérivée de la position. » | « v(t) = ? » ✓ 4t + 3 · ✗ 2t + 3 (+15) · ✗ 4t (+15) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `glisse-pari` · P (1.4.1.6 en germe) · `mobile` `table` | « L'énigme » ; « Le palet lâché » / « table à coussin d'air · τ = 60 ms » ; grille ; le lanceur pousse le palet **sans qu'aucun point soit marqué** (`lanc:1`), puis le lâche ; M₀ marqué au lâcher (`n:0`). Texte : « Les frottements sont négligeables. Après le lâcher, on marque la position du palet toutes les 60 ms. » Avant : rien (début). | les points M₁ à M₉, équidistants ; cote « 3,0 cm » | « Après le lâcher, les écarts entre deux points… » ✗ « diminuent peu à peu » (I-2) · ✓ « restent égaux » · ✗ « tombent aussitôt à zéro » (I-1). fb du leurre I-2 : « Tu penses que l'élan reçu s'épuise. Regarde : sans frottement, rien ne le consomme. » ; fb du leurre I-1 : « Tu penses qu'il faut une poussée pour avancer. Le lanceur est parti, le palet continue. » |
| 3 `galilee` · P · histoire [S] · `mobile` `rampes` | « Deux plans face à face » / sans valeur ; `b2:30` puis `b2:15` déjà joués à l'entrée (`seq`) : la bille remonte au pointillé de départ, plus loin sur le plan le moins pentu. Texte : « Galilée raisonne sur une bille qui roule sans frottement. Dans ce cas idéal, elle remonte à sa hauteur de départ, quelle que soit la pente du second plan. » Avant : les points équidistants de `glisse-pari`. | `b2` → 0 : la bille roule vers la droite et sort du cadre ; `fin:1` ; `apres` : « Avec une vraie bille, elle remonte presque à cette hauteur : le frottement en prend un peu. Sans frottement, un mouvement horizontal se conserve : c'est le [[inertie\|principe d'inertie]]. » | « Si le second plan est horizontal, la bille… » ✗ « finit par s'arrêter » (I-2) · ✓ « roule sans jamais s'arrêter » · ✗ « s'arrête au bas du plan » (I-1) |

### Partie 2 · Le cadre

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `referentiel` · P (1.4.1.5) · `mobile` `plan` `wagon:1` | « Le cadre » ; « Dans un bus qui freine » / « vu de l'intérieur du bus » ; `fr:1` : le bus freine, la bille roule vers l'avant du plancher ; aucune flèche de force. Texte : « Le plancher est lisse : la bille roule librement. Dans le bus, on la voit partir vers l'avant. On regarde la même scène depuis le trottoir. » Le mot « galiléen » n'a pas encore paru. | `vue:'sol'` : vue du sol, la bille garde sa vitesse, le bus ralentit autour d'elle ; `apres` : « Aucune force horizontale n'agit : vue du sol, la bille continue, comme le palet. Dans le bus, elle accélère sans force : la loi d'inertie n'y tient pas. Un référentiel où elle tient est [[galileen\|galiléen]]. Pour un mouvement sur Terre, on choisit le référentiel terrestre, galiléen en bonne approximation. » | « Vue du sol, la bille… » ✓ « garde sa vitesse » · ✗ « est poussée vers l'avant » (I-14) · ✗ « s'arrête avec le bus » (I-1) |

### Partie 3 · Ce que fait une force (scène `mobile`, jeu `table`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `vitesse` · Q (1.4.1.1) | « Ce que fait une force » ; « Le vecteur vitesse » / « τ = 60 ms » ; les points équidistants de `glisse-pari`, grille, **cote « M₃M₅ = 6,0 cm »** ; aucun vecteur. Texte : « v⃗₄ se construit avec les deux points qui encadrent M₄. » | v⃗₄ tangent, à l'échelle ; lecture « v₄ = 0,50 m·s⁻¹ » ; `apres` : v⃗ = dOG⃗/dt, tangent à la trajectoire, [[centreinertie\|centre d'inertie]] | « v₄ = ? » ✓ 0,50 m·s⁻¹ · ✗ 1,0 m·s⁻¹ (+2) · ✗ 50 m·s⁻¹ (+3) |
| 6 `pousse-pari` · P (1.4.1.1) | « Une force dans le sens du mouvement » / « τ = 60 ms » ; relance à 0,50 m·s⁻¹ : M₀, M₁, M₂ à 3,0 cm ; à partir de M₂, la flèche F⃗ (sans nombre) dans le sens du mouvement ; points suivants cachés. Texte : « À partir de M₂, une force constante agit, toujours la même. » Avant : `vitesse`. | les points M₃ à M₈ ; lecture « chaque écart dépasse le précédent de 0,54 cm » ; puis v⃗₃ et v⃗₅ (`vv`), puis Δv⃗ = v⃗₅ − v⃗₃ (`dv:'35'`, accent, dans le sens du mouvement), étiquette « Δv⃗ » à la fin ; `apres` : « Entre M₃ et M₅, la vitesse a changé de Δv⃗ = v⃗₅ − v⃗₃. » | « Après M₂, les écarts… » ✗ « restent égaux, mais plus grands » (I-4) · ✓ « augmentent régulièrement » · ✗ « augmentent, puis redeviennent égaux » (I-4) |
| 7 `cote-pari` · P (1.4.1.1) | entièrement rédigée au §5.1 | | |
| 8 `delta` · Q (1.4.1.6, 1.4.1.1) | « Mesurer le changement » / « τ = 60 ms » ; la figure de `cote-pari` réduite à v⃗₃, v⃗₅ et Δv⃗ = v⃗₅ − v⃗₃ (`sel:1`) ; lecture « ‖Δv⃗‖ = 0,18 m·s⁻¹ » ; aucune accélération écrite. Texte : « L'accélération moyenne vaut Δv⃗/Δt. » | flèche a⃗ (accent) au point M₄, lecture « a = 1,5 m·s⁻² » ; `apres.tex` : a⃗ ≈ Δv⃗/Δt | « a = ? » ✓ 1,5 m·s⁻² · ✗ 0,18 m·s⁻² (+1) · ✗ 3,0 m·s⁻² (+2) |
| 9 `frein` · P (1.4.1.1) | « Une force opposée » / « τ = 60 ms » ; un autre lancer à 0,50 m·s⁻¹ : le palet en M₀, v⃗₀ à l'échelle ; F⃗ (sans nombre) opposée au mouvement ; aucun autre point, aucune flèche a⃗. Texte : « Une autre force constante agit dès M₀, opposée au mouvement. » | les points M₁ à M₁₀ se resserrent (dix intervalles, arrêt avant le demi-tour), lecture « chaque écart est plus court de 0,29 cm » ; puis Δv⃗ opposé à v⃗ ; puis a⃗ (accent) opposé au mouvement ; `apres` : « Force opposée au mouvement : Δv⃗ opposé à v⃗, la vitesse baisse de la même quantité à chaque intervalle. » | « Après M₀, les écarts… » ✓ « diminuent régulièrement » · ✗ « restent égaux, puis tombent à zéro » (I-1) · ✗ « restent égaux un moment, puis diminuent » (I-2) |
| 10 `accel` · D puis Q (1.4.1.1, 1.4.1.2, 1.4.1.3) | « Les coordonnées de a⃗ » / sans valeur ; la figure freinée de `frein`, repère (O, i⃗) posé (`rep:1`) ; aucune lecture de a_x. Lignes : a⃗ = dv⃗/dt (r : Δt de plus en plus petit) ; v_x = dx/dt, a_x = dv_x/dt = d²x/dt² (r : coordonnées dans un repère fixe) ; unité m·s⁻² (r : des m·s⁻¹ par seconde). Puis : « Ici, x(t) = −0,40t² + 0,50t (SI). » | lecture « a_x = −0,80 m·s⁻² » sur la figure | « a_x = ? » ✓ −0,80 m·s⁻² · ✗ −0,40 m·s⁻² (I-9) · ✗ 0,50 m·s⁻² (+11) |

### Partie 4 · Le virage (scène `mobile`, jeu `piste`, R = 25 m, valeur de la leçon)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `virage-pari` · P (1.4.1.3) | « Le virage » ; « À vitesse constante dans le virage » / « R = 25 m · v = 20 m·s⁻¹ » ; la piste, la moto avant l'arc, compteur fixe « v = 20 m·s⁻¹ » ; ni base, ni flèche a⃗. Texte : « La valeur de la vitesse ne change pas. » | la moto parcourt l'arc ; `base:1` (u⃗, n⃗ à l'encre) ; a⃗ vers le centre (accent), puis « a_N = 16 m·s⁻² » ; `apres.tex` (deux rangées) : a_T = dv/dt ; a_N = v²/ρ ; fiche [[freinet\|base de Freinet]] | « Dans le virage, a⃗… » ✗ « est nulle » (I-21 A) · ✓ « est dirigée vers le centre » · ✗ « est dirigée vers l'extérieur » (I-21 B) |
| 12 `an-calc` · Q (1.4.1.3) | « a_N et la vitesse » / « R = 25 m » ; compteur « v = 10 m·s⁻¹ » ; a⃗ cachée ; texte : « À 20 m·s⁻¹, a_N valait 16 m·s⁻². » La formule a_N = v²/ρ est dans l'`apres` de l'étape précédente. | a⃗ redessinée, lecture « a_N = 4,0 m·s⁻² » ; `apres` : « Les sujets de ce chapitre n'ont pas posé de virage ; la base de Freinet revient au bac avec les satellites, au chapitre suivant. » | « À 10 m·s⁻¹, a_N = ? » ✓ 4,0 m·s⁻² · ✗ 8,0 m·s⁻² (I-21 C) · ✗ 16 m·s⁻² (I-21 C) |
| 13 `nature` · Q (1.4.1.4) | « Le signe de a⃗·v⃗ » / « v = 20 m·s⁻¹ · a_T = −4,0 m·s⁻² · a_N = 16 m·s⁻² » ; la moto freine dans l'arc ; base u⃗, n⃗ ; les deux nombres a_T et a_N écrits côte à côte près de G ; a⃗ cachée. Texte : « Le mouvement est accéléré si a⃗·v⃗ > 0, retardé si a⃗·v⃗ < 0. » | a⃗ et ses composantes ; lectures « ‖a⃗‖ = 16,5 m·s⁻² », « a⃗·v⃗ = −80 m²·s⁻³ » ; `apres` : « n⃗ est perpendiculaire à v⃗ : seule a_T compte dans a⃗·v⃗. Le mouvement est retardé. » | « a⃗·v⃗ est… » ✓ « négatif » · ✗ « positif » (I-21 D, a_N l'emporte) · ✗ « nul » (I-21 D, a⃗ pris perpendiculaire à v⃗) |

### Partie 5 · La deuxième loi

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `masse-pari` · P (1.4.1.7, 1.4.2.8) · `droite` `banc` | « La deuxième loi » ; « Un mobile sur un banc sans frottement » / « F = 0,60 N · m = 0,50 kg » ; v(t) tracée de 0 à 2 s, quadrillage 0,5 s × 0,4 m·s⁻¹, lecture « pente : 1,2 m·s⁻² ». Texte : « On double la masse ; la force ne change pas. » | droite m = 1,0 kg (pente 0,60), l'ancienne en fantôme ; `apres.tex` : ΣF⃗ext = m·a⃗_G = m·ΔV⃗_G/Δt ; « m mesure l'inertie : la résistance à changer de vitesse. » | « La nouvelle pente… » ✗ « est multipliée par deux » (I-5) · ✓ « est divisée par deux » · ✗ « reste la même » (I-5) |
| 15 `banc` · M (1.4.1.6, 1.4.1.7, 1.4.2.8) · `ctl:'Fm'` | curseurs F ∈ {0,30 ; 0,60 ; 0,90 ; 1,2} N, m ∈ {0,25 ; 0,50 ; 1,0} kg ; la pente lue s'affiche ; `need` : chaque curseur bougé. Texte : « La loi vaut pour le centre d'inertie, dans un référentiel galiléen. » | `fort` : « À force double, accélération double ; à masse double, accélération moitié. » | (manipulation) |
| 16 `dimension` · D puis Q (1.4.1.10, 1.4.1.2) · `mobile` `plan` `al:0` | « Les équations aux dimensions » / sans valeur ; le mobile du banc, sans flèche. Lignes : [L] longueur, [T] temps, [M] masse (r : les trois grandeurs de base) ; [a] = L·T⁻² (r : des m·s⁻¹ divisés par des s) ; ΣF = m·a (r : la deuxième loi, que tu viens de vérifier). | `apres` : « [v²/ρ] = (L·T⁻¹)²/L = L·T⁻² : a_N est bien une accélération. » ; fiche [[dimension\|équation aux dimensions]] | « [F] = ? » ✓ M·L·T⁻² · ✗ M·L·T⁻¹ (I-4) · ✗ L·T⁻² (+6) |
| 17 `rappel` · V (pause, A8) · `mobile` `piste` | texte : « Mi-parcours : une pause, puis un rappel. » La moto dans l'arc, compteur fixe « v = 20 m·s⁻¹ » ; **a⃗ et ΣF⃗ cachées**. L'étape demande de joindre deux faits (partie 4 : a⃗ vers le centre ; partie 5 : ΣF⃗ = m·a⃗). | `sf:1` : ΣF⃗ vers le centre, colinéaire à a⃗ | « Dans le virage à vitesse constante, ΣF⃗ est… » ✓ « dirigée vers le centre » · ✗ « dirigée vers l'extérieur » (I-21 B) · ✗ « dirigée dans le sens du mouvement » (I-1) |

### Partie 6 · La troisième loi (scène `mobile`, jeu `paire`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 18 `cheval` · P (1.4.1.9) · histoire [V] | « La troisième loi » ; « Newton, 1687 » / sans valeur ; `dispo:'h'` : un bloc « cheval », un bloc « pierre », une corde, le sol ; flèche F⃗ (cheval → pierre) seule. Texte : « Dans ses Principia, Newton prend un exemple : un cheval tire une pierre attachée à une corde. » | `fba:1` : la flèche réciproque, même longueur ; citation (traduction de la leçon, §9.2) : « le cheval sera également tiré en arrière vers la pierre » ; puis `sol:1` : la force du sol sur le cheval, vers l'avant ; `apres` : F⃗_{B→A} = −F⃗_{A→B} ; « Les deux forces agissent sur deux corps différents : elles ne s'annulent pas. Le cheval avance parce que le sol le pousse vers l'avant. » ; fiche [[reciproques\|actions réciproques]] | « La pierre tire le cheval… » ✗ « pas du tout » (I-12) · ✓ « aussi fort » · ✗ « moins fort » (I-12). fb du dernier : « Tu penses que sinon rien n'avancerait. Ces deux forces agissent sur deux corps différents : ce qui fait avancer le cheval est ailleurs. » |
| 19 `livre` · Q (1.4.1.9) | « Une paire, ou un équilibre ? » / sans valeur ; `dispo:'v'` : livre sur la table ; flèches P⃗ et R⃗ sur le livre, étiquettes « P⃗ », « R⃗ » seulement. Texte : « R⃗ : l'action de la table. Le livre est immobile : P⃗ + R⃗ = 0⃗. » | `fab:1` : l'action du livre sur la table, dessinée **sur la table** | « La force réciproque de R⃗ est… » ✓ « l'action du livre sur la table » · ✗ « le poids P⃗, action de la Terre sur le livre » (I-11) · ✗ « l'action du livre sur la Terre » (+7) |

### Partie 7 · La méthode

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `horizontal` · D puis Q (1.4.1.8, 1.4.2.10) · `mobile` `plan` `al:0` | « La méthode » ; « Sur un plan horizontal » / « m = 2,0 kg · F = 8,0 N · f = 3,0 N » ; la caisse, flèches P⃗, R⃗_N, f⃗, F⃗, repère Ox (sens du mouvement), Oy vers le haut. Lignes : système {caisse}, référentiel terrestre supposé galiléen (r : « la loi ne vaut que là ») ; P⃗ + R⃗_N + f⃗ + F⃗ = m·a⃗_G (r : bilan) ; sur Oy : R_N − m·g = 0 (r : a_y = 0, la caisse reste sur le plan). **La projection sur Ox n'est pas écrite.** | `apres.tex` : F − f = m·a_x ; d²x/dt² = (F − f)/m (deux rangées) ; « C'est l'équation différentielle du mouvement. » ; R_N = 20 N | « a_x = ? » ✓ 2,5 m·s⁻² · ✗ 5,5 m·s⁻² (I-19) · ✗ 0,25 m·s⁻² (I-6) |
| 21 `coupe-pari` · P (1.4.2.10) · `plan` `al:0` `chrono:1` | « La force coupée » / « m = 2,0 kg · f = 3,0 N · τ = 0,20 s » ; la caisse lancée à 3,0 m·s⁻¹ ; F⃗ disparaît à t = 0 ; f⃗ reste dessinée ; points suivants cachés. Avant : a_x = 2,5 m·s⁻² avec F. | les points se resserrent régulièrement, arrêt après 2,0 s et 3,0 m ; lecture « a_x = −1,5 m·s⁻² » | « Sans F⃗, la caisse… » ✗ « s'arrête aussitôt » (I-1) · ✓ « ralentit régulièrement » · ✗ « garde sa vitesse un moment » (I-2) |

### Partie 8 · Le plan incliné (scène `mobile`, jeu `plan`, α = 30°, sens `desc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `composante` · Q (1.4.2.10) | « Le plan incliné » ; « Le poids sur un plan incliné » / « α = 30° » ; le solide, **P⃗ seul**, repère Ox le long de la pente (vers le bas), Oy perpendiculaire ; l'angle α marqué à la base ; aucune composante dessinée. | `al` 30° → 0° → 90° → 30° (cas limites : à 0°, rien le long du plan ; à 90°, tout) ; `comp:1` ; `apres` : P_x = m·g·sin α ; P_y = −m·g·cos α | « La coordonnée de P⃗ sur Ox vaut… » ✓ m·g·sin α · ✗ m·g·cos α (I-18) · ✗ m·g (I-18) |
| 23 `plan-ed` · D puis Q (1.4.2.10, 1.4.1.8) | entièrement rédigée au §5.2 | | |
| 24 `normale` · Q (1.4.1.8) | « La réaction du plan » / « m = 0,50 kg · α = 30° · f = 1,0 N » ; flèches P⃗, R⃗_N, f⃗, **composantes cachées** (`comp:0`), aucune valeur de R_N. Texte : « Sur Oy, a_y = 0 : le solide reste sur le plan. » | `apres` : R_N = m·g·cos α = 4,3 N | « R_N = ? » ✓ 4,3 N · ✗ 5,0 N (I-17) · ✗ 2,5 N (I-18) |
| 25 `reaction` · Q (1.4.1.8) | « L'action du plan » / « R_N = 4,3 N · f = 1,0 N » ; R⃗_N et f⃗ dessinées au point de contact, perpendiculaires ; R⃗ cachée. Texte : « R⃗, l'action du plan, est la somme R⃗ = R⃗_N + f⃗. Les sujets demandent son intensité R. » | `R:1` : R⃗ et le parallélogramme ; `apres` : « R = √(R_N² + f²) = 4,4 N : on additionne des vecteurs, pas des nombres. » | « R = ? » ✓ 4,4 N · ✗ 5,3 N (I-6) · ✗ 5,0 N (I-17) |
| 26 `horaire-x` · D puis Q (1.4.2.10, 1.4.2.7) | « Où et quand » / « a_x = 3,0 m·s⁻² » ; le solide en O, au repos. Texte : « Il part du repos en O à t = 0. » Ligne : v_G(t) = b·t + c, avec b = a_x = 3,0 m·s⁻² et c = v₀ = 0 (r : la fonction dont la dérivée vaut a_x ; c'est la forme du sujet 2017 N, 1.2). Puis : « x est la fonction dont la dérivée vaut v_G, et x(0) = 0. » | `apres.tex` : x = 1,5·t² | « x(t) = ? » ✓ 1,5·t² · ✗ 3,0·t² (I-9) · ✗ 1,5·t (+15) |
| 27 `horaire` · Q (1.4.2.10, 1.4.2.7) | « Quand ? » / « x = 1,5·t² » ; le solide en O, repère « 13,5 m » sur la pente (`dist:1`). Texte : « Combien de temps pour parcourir 13,5 m ? » | `apres` : « 1,5·t² = 13,5, t² = 9,0 s², t = 3,0 s ; v = 3,0 × 3,0 = 9,0 m·s⁻¹. » | « Durée ? » ✓ 3,0 s · ✗ 9,0 s (+12) · ✗ 2,1 s (I-9) |
| 28 `pente-t2` · Q (1.4.2.10, 1.4.2.7) · `droite` `xt2` | entièrement rédigée au §5.3 | | |

### Partie 9 · Retour à l'énigme

29 `retour` · `mobile` `table` (le palet de `glisse-pari`, `F:0`, lecture « a⃗ = 0⃗ ») · texte du §2 (retour), sans action ;
`fort` cité au §2.

### Partie 10 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 30 `bac` · Q · `mobile` `plan` `sujet:'24r'` | « Au bac » ; « Sujet 2024 R, Ex. 5, partie 1 » / « α = 20° · m = 100 g » ; la figure 1 redessinée (A en haut à droite, B en bas à gauche, i⃗₁ vers B) ; texte de 1-1 cité. Aucune force dessinée. | flèches P⃗, R⃗_N, f⃗ posées | « Premier geste ? » ✓ « définir le système et le référentiel » · ✗ « lire la pente de la figure 2 » (+5) · ✗ « écrire a_x1 = g·sin α − f/m » (+5). Indices : « 1-1 demande de montrer l'expression : la figure sert à 1-2-1. » ; « Le résultat est donné : il faut l'établir, pas s'en servir. » |
| 31 `bac-ed` · D commenté (1.4.1.8, 1.4.2.10) | lignes du §7 ; barème 0,5 cité | | (sans action) |
| 32 `bac-a` · Q (1.4.2.10, 1.4.2.8) · `droite` `bac24` | 1-2-1 cité ; la figure 2 (chiffres « 0,1 » et « 0,2 » seulement, comme le sujet) ; **aucun point lu, 1-2-2 et 1-3 non affichées** (1-3 donne V_B ≈ 0,8 m·s⁻¹ et t_AB = 1,1 s, d'où a). | points (0 ; 0,10) et (0,5 ; ≈ 0,42), ce dernier marqué « entre deux traits » ; triangle de pente ; `apres` : 1-2-2 et 1-3 rédigées (§7), avec a_x1 ≈ 0,64 m·s⁻² | « a_x1 ≈ ? » ✓ ≈ 0,6 m·s⁻² · ✗ ≈ 0,8 m·s⁻² (I-10) · ✗ ≈ 0,3 m·s⁻² (+1). fb ✓ : « Une lecture entre 0,40 et 0,45 m·s⁻¹ à 0,5 s donne 0,60 à 0,70 m·s⁻² : c'est juste. » |
| 33 `bac2-ed` · D puis Q (1.4.2.10) · `plan` `sujet:'22r'` | « Sujet 2022 R, Ex. 4, partie 1 » / « α = 17,5° · m = 2 kg · f = 2 N » ; figure 1 redessinée (montée, axe (O, i⃗) vers le haut, F⃗ vers le haut) ; 1.1 cité (l'équation cible est donc à l'écran). Lignes : système {S}, référentiel terrestre supposé galiléen ; P⃗ + R⃗_N + f⃗ + F⃗ = m·a⃗_G. | `apres` : la ligne de projection, « sur (O, i⃗) : F − f − m·g·sin α + 0 = m·d²x/dt² », puis 1.1 en deux rangées ; « P⃗ descend, l'axe monte : P_x est négative. » | « Dans l'équation de 1.1, R⃗_N n'apparaît pas, car… » ✓ « R⃗_N est perpendiculaire à (O, i⃗) » · ✗ « R⃗_N compense le poids P⃗ » (I-17) · ✗ « R⃗_N compense la force F⃗ » (I-16) |
| 34 `bac2-a` · Q (1.4.2.10, 1.4.2.7) · `droite` `bac22` | 1.2.1 cité ; la figure 2 (six intervalles de 2/3, chiffrés 2 et 4) ; **1.2.2 et 1.2.3 non affichées** (« F ≈ 12 N » redonne a). | point (2 ; 2) et coin (4 ; 4) ; `apres` : F ≈ 12 N et V_A = 4 m·s⁻¹ par le temps (§7) | « a_1x = ? » ✓ 2 m·s⁻² · ✗ 1 m·s⁻² (I-10) · ✗ 0,5 m·s⁻² (+13) |
| 35 `bac2-b` · Q (1.4.2.10, 1.4.2.7) · `plan` `sujet:'22r'` `F:0` | 2.1 cité ; F⃗ retirée de la figure ; f = 2 N, m = 2 kg, α = 17,5° au sous-titre. | `apres` : a_2x = −(f/m + g·sin α) = −4,0 m·s⁻² ; 2.2 rédigée par le temps (AB = 2,0 m), puis « sans la durée » : on élimine t, v² − V_A² = 2·a_2x·x, d'où AB = 2,0 m ; renvoi au chapitre suivant (§7) | « a_2x = ? » ✓ −4,0 m·s⁻² · ✗ −3,0 m·s⁻² (I-19) · ✗ 0 m·s⁻² (+9). Indices : « f⃗ agit toujours sur AB. » ; « F⃗ partie, P⃗ et f⃗ restent : refais le bilan. » |

### Partie 11 · Bilan (scènes `quiz`, `end`) : quatre copies fautives

Les erreurs qui coûtent des points dans les sujets du plan incliné (2019 N, 2022 R, 2024 R, 2017 N). Chaque copie
porte des valeurs neuves ; rien d'autre à l'écran que la copie. Ici les trois options portent chacune une raison.

| Clé | Avant | Options |
|---|---|---|
| 36 `q1` · V (1.4.2.10) | « Copie : “Axe (O, i⃗) vers le haut de la pente. P_x = m·g·sin α.” Son erreur ? » | ✓ « le signe : P_x = −m·g·sin α » · ✗ « la fonction : P_x = m·g·cos α » (I-18, sin et cos) · ✗ « aucune : P_x vaut toujours m·g·sin α » (I-18, signe) |
| 37 `q2` · V (1.4.2.7) | « Copie : “x = f(t²) est une droite de pente 0,80 m·s⁻², donc a = 0,80 m·s⁻².” Son erreur ? » | ✓ « la pente vaut a/2 : a = 1,6 m·s⁻² » · ✗ « la pente vaut 2a : a = 0,40 m·s⁻² » (+13) · ✗ « aucune : la pente est l'accélération » (I-10) |
| 38 `q3` · V (1.4.1.8) | « Copie : “Sur le plan incliné, R_N = m·g.” Son erreur ? » | ✓ « il faut R_N = m·g·cos α » · ✗ « il faut R_N = m·g·sin α » (I-18) · ✗ « aucune : R_N compense le poids » (I-17) |
| 39 `q4` · V (1.4.2.7) | « Copie : “Parti du repos, a = 2,0 m·s⁻². x = a·t², donc x(3,0 s) = 18 m.” Son erreur ? » | ✓ « il faut x = ½·a·t² : 9,0 m » · ✗ « il faut x = a·t : 6,0 m » (I-9) · ✗ « aucune : x = a·t² depuis le repos » (I-9) |
| 40 `fin` · `end` | six lignes : une force change la vitesse, elle ne fait pas avancer ; a⃗ = dv⃗/dt, m·s⁻², a_x = d²x/dt², a_T = dv/dt et a_N = v²/ρ ; signe de a⃗·v⃗ ; ΣF⃗ext = m·a⃗_G, galiléen, centre d'inertie, m = inertie ; F⃗_{A→B} = −F⃗_{B→A}, deux corps ; méthode, m·g·sin α le long du plan, R⃗ = R⃗_N + f⃗. Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `cote-pari` · pari de prédiction, figure-clé (étape 7)

- **Partie** : Ce que fait une force. **Scène** `mobile`, jeu `table`,
  `set: { v0x: 0.5, v0y: 0, ax: 0, ay: 1.5, n: 1, F: 1, vv: 0, dv: 0, rep: 0, gr: 1, lect: 0 }`. Titre « Une force
  de côté » ; sous-titre « τ = 60 ms ». Le palet en M₀, M₁ marqué ; v⃗₀ vers la droite, à l'échelle
  (« 1 cm ↔ 0,1 m·s⁻¹ ») ; la flèche F⃗ vers le bas de la figure, perpendiculaire au lancer, sans nombre. **Aucun
  axe dessiné** (le repère de calcul a y dans le sens de F⃗, d'où ay > 0). Rien d'autre.
- **Ce que l'élève a sous les yeux** : la figure ci-dessus ; le texte de l'étape ; l'étape précédente
  (`pousse-pari` : force et vitesse de même sens, écarts croissants, et un Δv⃗ = v⃗₅ − v⃗₃ construit, dans le sens
  commun aux deux). **Rien ne dit lequel des deux sens Δv⃗ suivait.** Seule la direction de F⃗ a changé.
- **Texte** : « On lance le palet vers la droite. La force constante agit maintenant de côté. Entre deux instants,
  la vitesse change de Δv⃗. »
- **Question** (`BET`) : « Δv⃗ est dirigé… »
  1. « dans le sens du lancer » · fb : « C'était vrai quand la force poussait dans le sens du mouvement. Ici elle
     agit de côté : regarde où pointent les Δv⃗. »
  2. « dans le sens de la force » · fb : « Oui : la vitesse dans le sens du lancer ne change pas, seule la partie
     dans le sens de la force grandit. »
  3. « en biais, entre les deux » · fb : « Dans le sens du lancer, la vitesse reste 0,50 m·s⁻¹ : rien ne l'augmente.
     Tout le changement suit la force. »
- **Indice** : sans objet (pari sans `ok`).
- **Révélation** : `seq` n : 1 → 8 (1 600 ms), la trajectoire se courbe point par point ; puis `vv` 0 → 1
  (800 ms) : v⃗₁, v⃗₃, v⃗₅, v⃗₇ ; puis `dv` 0 → 1 (900 ms) : à chaque point impair, v⃗ᵢ₊₂ est reporté et Δv⃗ (accent)
  se dessine, tous parallèles à F⃗ et de même longueur. L'étiquette « Δv⃗ » ne paraît qu'à la fin du tracé.
- **Après** (`fort`) : « Le changement de vitesse a le sens de la force, pas celui du mouvement. »
- Conceptions : (1) I-4, leurre principal (l'accélération dans le sens de la vitesse) ; (3) I-4 (composée « à
  moitié »). Le fait revient dans `frein` (9), `rappel` (17) et `retour` (29). La trajectoire n'est pas étudiée (§1.3).

### 5.2 `plan-ed` · dérivation avec une ligne choisie (étape 23)

- **Partie** : Le plan incliné. **Scène** `mobile`, jeu `plan`,
  `set: { al: 30, P: 1, RN: 1, f: 1, F: 0, comp: 0, rep: 1, sens: 'desc' }`. Titre « L'équation du mouvement » ;
  sous-titre « m = 0,50 kg · α = 30° · f = 1,0 N ». Les flèches P⃗, R⃗_N, f⃗ et le repère (Ox vers le bas de la
  pente) ; **les composantes de P⃗ et leurs étiquettes sont cachées** (`comp:0`, comme à `normale`). La figure ne
  donne aucune valeur de a.
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'`apres` de `composante` (P_x = m·g·sin α) n'est plus
  affiché. Aucune ligne de projection n'est écrite.
- **Texte** : « Le solide descend, freiné par un frottement constant. Écris la deuxième loi, puis projette-la sur
  Ox. »
- **`deriv`** (deux lignes, puis la troisième se choisit) :
  1. système {solide} ; référentiel terrestre supposé galiléen · r : « la loi ne vaut que dans un référentiel
     galiléen »
  2. P⃗ + R⃗_N + f⃗ = m·a⃗_G · r : « le bilan des forces »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « Sur Ox : »
  1. ✓ « m·g·sin α − f = m·a_x » · fb : « Oui : R⃗_N est perpendiculaire à Ox, f⃗ remonte la pente. »
  2. ✗ « m·g·sin α + f = m·a_x » · fb : « Tu as compté le frottement dans le sens de la descente. Il s'oppose au
     mouvement : sa coordonnée est −f. » · indice : « Sur Ox orienté vers le bas, f⃗ remonte : quel signe ? »
  3. ✗ « m·g·cos α − f = m·a_x » · fb : « m·g·cos α est la composante perpendiculaire au plan. Le long du plan,
     c'est m·g·sin α. » · indice : « À α = 0, le poids ne tire pas le long du plan : quelle fonction s'annule en 0 ? »
- **Après** : `tex` (deux rangées) d²x/dt² = ; g·sin α − f/m ; `html` : « Même équation pour la vitesse :
  dv_G/dt = g·sin α − f/m. Ici a_x = 5,0 − 2,0 = 3,0 m·s⁻², constante : le mouvement est rectiligne uniformément
  varié. »
- Conceptions : (2) I-19, leurre principal ; (3) I-18. Capacités 1.4.2.10, 1.4.1.8.

### 5.3 `pente-t2` · question, le piège a/2 (étape 28)

- **Partie** : Le plan incliné. **Scène** `droite`, jeu `xt2`, `set: { line: 1, pt: 0, tri: 0 }` : axes t² (s²) de 0
  à 4,0 gradué tous les 1 s², x (m) de 0 à 2,0 gradué tous les 0,5 m, quadrillage de la figure ; la droite de
  (0 ; 0) à (4,0 ; 2,0) ; **aucun point lu, aucune pente écrite**. Titre « Un autre solide » ; sous-titre
  « x en fonction de t² ».
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'`apres` de `horaire-x` et de `horaire`
  (« x = 1,5·t² », a_x = 3,0 m·s⁻²). **Aucun de ces nombres n'est la réponse** : 1,5 et 3,0 ne figurent pas parmi les
  options, et un élève qui prend le coefficient de t² pour a (I-9) tombe sur le leurre 0,50.
- **Texte** : « Un autre solide part du repos en O. On a tracé x en fonction de t². »
- **Question** (Q) : « a_x = ? »
  1. ✓ « 1,0 m·s⁻² » · fb : « Oui : x = ½·a_x·t², la pente vaut a_x/2 = 0,50 m·s⁻². »
  2. ✗ « 0,50 m·s⁻² » · fb : « C'est la pente. Mais x = ½·a_x·t² : la pente vaut a_x/2. » · indice : « Plus haut,
     x = 1,5·t² pour a_x = 3,0 : quel lien entre le coefficient de t² et a_x ? »
  3. ✗ « 0,25 m·s⁻² » · fb : « Tu as divisé la pente par 2 ; il fallait la doubler. » · indice : « Pente = a_x/2,
     donc a_x = 2 × pente. »
- **Révélation** : `pt` 0 → 1 (les points (2,0 ; 1,0) et (4,0 ; 2,0), sur des nœuds), puis `tri` 0 → 1 (Δx = 1,0 m
  pour Δ(t²) = 2,0 s²), étiquette « pente = 0,50 m·s⁻² » à la fin.
- **Après** (`fort`) : « Sur x = f(t²), la pente vaut a/2 : double-la. »
- Conceptions : (2) I-10, leurre principal ; (3) +13. Le geste sert à `bac2-a` (34) et revient dans `q2` (37).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/lois-de-newton/items.yaml` (I-, préfixe `mc.physics.pc_lois_newton.`) ; bible M1 ; ajoutées
ici (+), avec leur raison. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception (slug) | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| I-1 | le mouvement a besoin d'une force qui l'entretient (`force-entretient-mouvement`) | items ; bible | `glisse-pari`, `galilee`, `referentiel`, `frein`, `coupe-pari`, `rappel` |
| I-2 | l'élan reçu s'épuise (`impetus-elan-stocke`) | items ; bible | `glisse-pari`, `galilee`, `frein`, `coupe-pari` |
| I-3 | une force verticale a un effet horizontal (`force-verticale-composante-horizontale`) | items | **pas de leurre dans la leçon** : `horizontal` le contredit par la projection (R_N n'entre pas sur Ox) ; gabarit 4 |
| I-4 | la force (ou a⃗) liée à la vitesse, a⃗ dans le sens de v⃗ (`force-liee-a-vitesse`) | items ; bible | `pousse-pari`, `cote-pari`, `dimension` |
| I-5 | rôle de la masse mal compris (`masse-inertie-mal-comprise`) | items | `masse-pari` |
| I-6 | résultante mal composée, division par m·g (`resultante-mal-composee`) | items | `horizontal`, `reaction` |
| I-7 | masse et poids confondus (`masse-poids-confondus`) | items | **hors leçon** : liée à la chute libre (M2, §1.3) |
| I-8 | la chute libre dépend de la masse (`chute-depend-masse`) | items | **hors leçon** (M2, §1.3) |
| I-9 | relations du mouvement uniformément varié fausses, ½ oublié (`erreur-cinematique-uniforme`) | items | `accel`, `horaire-x`, `horaire`, `q4` |
| I-10 | pente d'un graphe mal lue : droite affine traitée par l'origine, axe t² lu comme t (`pente-de-graphe-mal-lue`) | items | `pente-t2`, `bac-a`, `bac2-a`, `q2` |
| I-11 | paire action-réaction confondue avec un équilibre (`action-reaction-meme-corps`) | items ; bible | `livre` |
| I-12 | forces réciproques inégales ou conditionnelles (`action-reaction-inegale-ou-conditionnelle`) | items | `cheval` |
| I-13 | le mouvement « dans l'absolu » (`mouvement-absolu`) | items | **pas de leurre dans la leçon** : `referentiel` montre la même bille vue de deux référentiels ; gabarit 3 |
| I-14 | référentiel accéléré traité comme galiléen (`referentiel-toujours-galileen`) | items | `referentiel` |
| I-15 | le vecteur vitesse réduit à un nombre (`vitesse-scalaire`) | items | **pas de leurre propre** : `vitesse` le montre tangent ; gabarit 1 (direction de v⃗ sur une trajectoire courbe) |
| I-16 | bilan incomplet ou force fictive (`bilan-forces-incorrect`) | items | `bac2-ed` (« R⃗_N compense F⃗ »), `bac2-b` (via +9) |
| I-17 | réaction normale toujours égale au poids (`role-normale-mal-compris`) | items ; bible | `normale`, `reaction`, `bac2-ed`, `q3` |
| I-18 | projection du poids : sin et cos inversés, signe sur un axe montant (`projection-plan-incline`) | items ; bible | `composante`, `plan-ed`, `normale`, `q1`, `q3` |
| I-19 | frottement oublié ou de signe faux (`frottement-mal-traite`) | items ; bible | `horizontal`, `plan-ed`, `bac2-b` |
| I-20 | sans frottement, l'objet accélérerait (`frottement-absent-accelere`) | items | **pas de leurre propre** ; gabarit 3 |
| I-21 | l'accélération traitée comme un nombre (formes A à E) (`acceleration-traitee-comme-un-nombre`) | items ; bible | `virage-pari` (A, B), `an-calc` (C), `nature` (D), `rappel` (B) ; forme E : gabarit 2 |
| +1 | Δv pris pour a (pas de division par Δt) | ajoutée : geste de lecture | `delta`, `bac-a` |
| +2 | Δt = τ au lieu de 2τ entre deux points qui encadrent | ajoutée : chronophotographie | `vitesse`, `delta` |
| +3 | centimètres non convertis | ajoutée | `vitesse` |
| +5 | au bac, commencer par la figure ou par le résultat à montrer | ajoutée (bible : « piège de copie ») | `bac` |
| +6 | masse oubliée dans l'équation aux dimensions (force et accélération confondues) | ajoutée | `dimension` |
| +7 | la réciproque cherchée dans une autre interaction | ajoutée | `livre` |
| +9 | sans force motrice, plus d'accélération (les autres forces oubliées) | ajoutée (forme de I-16) | `bac2-b` |
| +11 | v₀ prise pour a | ajoutée | `accel` |
| +12 | t² pris pour t | ajoutée | `horaire` |
| +13 | la pente de x = f(t²) divisée par 2 au lieu d'être doublée | ajoutée | `pente-t2`, `bac2-a`, `q2` |
| +15 | dérivée ou primitive de t² ou d'un terme en t mal faite (prérequis) | ajoutée | `sav-test`, `horaire-x` |

**Un leurre principal par pari** (B5) : `glisse-pari` I-1, `galilee` I-2, `referentiel` I-14, `pousse-pari` I-4,
`cote-pari` I-4, `frein` I-2, `virage-pari` I-21 (A), `masse-pari` I-5, `cheval` I-12, `coupe-pari` I-1. Toutes les
conceptions de la fiche bible (Aristote I-1, élan I-2, force liée à la vitesse I-4, accélération-nombre I-21,
action-réaction I-11, projection I-18, frottement I-19, « réaction normale = poids » I-17, pièges de copie +5) ont un
leurre. De `items.yaml` : quinze sur vingt et une ont un leurre ; I-3, I-13, I-15, I-20 vont aux gabarits ; I-7,
I-8 au chapitre suivant.

---

## 7. Au bac (B6)

**Les sujets disponibles.** `docs/sujets/pc/lois-de-newton.md` n'a qu'une entrée : 2019 N, Exercice IV, Partie I
(statut vérifié), dont la figure 2 porte une lecture « à confirmer » (§9.3 point 3). Le sas `docs/sujets/_incoming/`
contient six autres exercices rangés en `lois-de-newton` :

| Sujet | Lignes | Ce qu'il apporte | Rôle ici |
|---|---|---|---|
| 2024 R (RS 28F), Ex. 5, partie 1 | `pc-spc-2024-r.md` l. 630-762 | v(t) avec v₀ ≠ 0, f déduite ; figure mesurée au pixel ; vérifié, converti en banque | **exemple commenté** |
| 2022 R (RS 28F), Ex. 4, partie 1 | `pc-spc-2022-r.md` l. 558-668 | montée avec F⃗, x = f(t²), force coupée ; figure mesurée au pixel ; vérifié, converti en banque | **exemple complété** |
| 2017 N (NS 28F), Ex. IV, Partie I | `pc-2017-n.md` l. 693-738 | dv_G/dt, v_G = b·t + c, intensité R ; plan horizontal avec a_x donné | `plan-ed` (`apres`), `horaire-x`, `reaction` ; gabarits 4, 5 |
| 2011 N, parties 1 et 2 | `pc-2011-n.md` l. 971-1012 | a_G en fonction de g et α, nature, v_B par les équations horaires, f sans durée | `bac2-b` (`apres` : éliminer t) ; gabarit 4 |
| 2010 N, Mécanique, partie 1 | `pc-2010-n.md` l. 1577-1592 | composantes de a⃗, V_B, intensité R de l'action du plan | `reaction` ; gabarit 5 |
| 2015 R, bloc 7, skieur (3,00 pts) | `pc-2015-r.md` l. 1612 | **énoncé non relu** (seul le classement est lu) | aucun, à relire (§9.3 point 11) |

2010 N et 2011 N précèdent la filière internationale (2010 N prend g = 9,8 m.s⁻²) : ils comptent pour le contenu
(relation en v², intensité R), pas comme modèles de forme. Le statut de vérification de chaque fichier du sas n'a
pas été contrôlé ici ; les lignes citées ont été relues le 2026-12-06. 2024 R et 2022 R portent les deux exemples ;
2019 N sert au gabarit 7.

**L'exemple commenté** : bac PC 2024, session de rattrapage (RS 28F), Exercice 5, « 1- Mouvement de (S) le long du
parcours AB », barème imprimé 0,5 + 0,5 + 0,5 + 0,75 = 2,25 pts. Données : g = 10 m.s⁻², α = 20°, m = 100 g ;
figure 2 : droite de V_x = 0,10 m·s⁻¹ à t = 0, pente mesurée 0,639 m·s⁻², traits tous les 0,1 s et 0,1 m·s⁻¹.
Citations mot pour mot :
- 1-1 (0,5) : « En appliquant la deuxième loi de Newton, montrer que l'expression de l'accélération $a_{x1}$ du
  mouvement de $G$ s'écrit : $a_{x1} = g.\sin\alpha - \dfrac{f}{m}$. »
- 1-2-1 (0,5) : « Déterminer graphiquement la valeur de l'accélération $a_{x1}$ de $G$. »
- 1-2-2 (0,5) : « Déduire l'intensité $f$. »
- 1-3 (0,75) : « Vérifier que la vitesse de $G$ à son arrivé au point B est $V_B \approx 0{,}8\ \text{m.s}^{-1}$
  sachant que la durée mise par le solide $(S)$ pour parcourir le trajet AB est $t_{AB} = 1{,}1\ \text{s}$. »

Déroulé :
- `bac` : le premier geste (question à bonne réponse, trois options d'une seule action chacune, §4).
- `bac-ed` (D commenté) : système {(S)} ; référentiel terrestre supposé galiléen ; forces P⃗, R⃗_N, f⃗ (« une force de
  même direction, de sens opposé au mouvement et d'intensité constante f ») ; P⃗ + R⃗_N + f⃗ = m·a⃗_G ; sur (A, i⃗₁),
  orienté vers B : m·g·sin α + 0 − f = m·a_x1 ; a_x1 = g·sin α − f/m. Barème 0,5 cité.
- `bac-a` : lecture (0 ; 0,10) et (0,5 ; ≈ 0,42) ; le second point tombe entre deux traits : la réponse attendue est
  « ≈ 0,6 m·s⁻² » (lectures 0,40 à 0,45 acceptées). `apres` : a_x1 ≈ (0,42 − 0,10)/(0,5 − 0) = 0,64 m·s⁻² ; 1-2-2,
  f = m·(g·sin α − a_x1) = 0,100 × (3,42 − 0,64) = 0,28 N ; 1-3, V_B = V_A + a_x1·t_AB = 0,10 + 0,64 × 1,1 =
  0,80 m·s⁻¹, « l'expression littérale avant le nombre ».

**Le second exemple, que l'élève complète** : bac PC 2022, session de rattrapage (RS 28F), Exercice 4, « Partie 1 :
Étude du mouvement d'un solide sur un plan incliné », barème imprimé de 3,25 pts (0,5 × 5 + 0,75). Données :
g = 10 m.s⁻², α = 17,5°, OA = 4 m, m = 2 kg, f = 2 N ; figure 2 : x en fonction de t², droite de l'origine au
coin (4 s² ; 4 m). Citations mot pour mot :
- 1.1 (0,5) : « Montrer que l'équation différentielle du mouvement s'écrit ainsi :
  $\dfrac{d^2x}{dt^2} = \dfrac{F-f}{m} - g\sin\alpha$. »
- 1.2.1 (0,5) : « En exploitant la courbe de la figure 2, déterminer l'accélération $a_{1x}$ du centre d'inertie
  $G$. »
- 1.2.2 (0,5) : « Montrer que l'intensité de la force $\vec{F}$ est : $F \approx 12\ \text{N}$. »
- 1.2.3 (0,5) : « Vérifier que la vitesse de $G$ lors de son passage par le point $A$ est :
  $V_A = 4\ \text{m.s}^{-1}$. »
- 2.1 (0,5) : « Déterminer l'accélération $a_{2x}$ de $G$ sur la portion $AB$. »
- 2.2 (0,75) : « Sachant que la vitesse de $G$ s'annule au point $B$, trouver la distance $AB$. »

**Les lignes que l'élève choisit** (B6, au moins deux) : à `bac2-ed`, la ligne qui justifie l'absence de R⃗_N
dans 1.1. La citation affiche l'équation cible, qu'on ne reformule pas ; on ne fait donc pas choisir la projection,
que la citation donne en multipliant par m, mais ce qu'elle ne montre pas. À `bac2-b`, la ligne a_2x après le
nouveau bilan. Entre les deux, une lecture (`bac2-a`). Le signe de P_x sur l'axe montant (I-18), que 1.1 rend
lisible, est confronté dans `q1` sur une copie neuve. Les `apres` rédigent 1.2.2 (F = m·(a_1x + g·sin α) + f =
2 × (2 + 3,007) + 2 = 12,0 N), 1.2.3 (t_A² = 2·OA/a_1x = 4 s², t_A = 2 s, V_A = a_1x·t_A = 4 m·s⁻¹) et 2.2 par le temps
(t_B = V_A/4,007 = 1,0 s ; AB = ½·V_A·t_B = 2,0 m), puis **le même résultat sans la durée**, comme l'exige 2011 N
2-2 : on élimine t entre v = a_2x·t + V_A et x = ½·a_2x·t² + V_A·t, d'où v² − V_A² = 2·a_2x·x ; en B, v = 0 :
AB = V_A²/(2 × 4,007) = 2,0 m. « Cette relation est étudiée au chapitre suivant. »

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Aucun point de barème n'est inventé : ceux-ci
sont imprimés dans les sujets.

---

## 8. Les exercices générés (`components/pilote/exercices/lois-de-newton.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque piège porte `fb` et `erreur` (id du §6), chaque
question `sujet`. **Capacités** : mêmes ids pour `pc-pc`, `pc-sm`, `pc-svt` pour 1.4.1.x ; pour le chapitre
« Applications », chaque gabarit déclare les ids de chaque filière : `1.4.2.10` / SVT `1.4.2.6` (plan),
`1.4.2.7` / SVT `1.4.2.3` (MRUV, outil), `1.4.2.8` / SVT `1.4.2.4` (diagramme v(t), outil). **Tolérances** : calcul
depuis des valeurs imprimées, `tol.rel` 0,02 ; valeur lue sur une figure, **la figure porte un quadrillage, les
points utiles tombent sur des nœuds, `tol.rel` 0,12**, et toute question calculée depuis cette lecture hérite d'une
tolérance propagée (ci-dessous). **Rejet** : un piège à moins de 2 % de la réponse (ou dans sa tolérance), une
coïncidence de chiffres. **Jamais** une question ne redonne une valeur qu'une question précédente fait trouver :
pas de « Montrer que F ≈ … » ni de « Vérifier que V_B ≈ … » après une lecture de a (les deux sujets le font ; les
gabarits demandent « Calculer »).

**Niveaux du cadre** (`docs/bible/00-reussir-le-bac.md` l. 130-138) : **R** ressources, **E** démarche
expérimentale, **P** problème. Poids de tirage : PC R 50 / E 15 / P 35 ; SM 45 / 15 / 40 ; SVT 60 / 15 / 25 (réparti
également entre les gabarits d'un niveau). `niveau` du modèle : 1 application, 2 entraînement, 3 niveau bac.

| # | id | Niveau | Tirage et réponse | Capacités | Pièges (calcul) |
|---|---|---|---|---|---|
| 1 | `newton-cinematique` | R, niveau 1 | **(a)** chronophotographie à cotes imprimées : τ ∈ {20, 40, 60, 80} ms, v₀ ∈ [0,20 ; 1,0] m·s⁻¹, a ∈ ±[0,5 ; 3,0] m·s⁻² ; vᵢ = Mᵢ₋₁Mᵢ₊₁/(2τ), a = (vᵢ₊₂ − vᵢ)/(2τ) ; direction de v⃗ (tangente) parmi trois flèches, sur une trajectoire courbe. **(b)** x(t) = ½·a·t² + v₀·t + x₀ (a, v₀ entiers ou demis) : v(t), a_x, unité ; nature par le signe de a·v à un instant tiré | 1.4.1.1, 1.4.1.2, 1.4.1.3, 1.4.1.4, 1.4.1.6 ; (b) aussi 1.4.2.7 (SVT 1.4.2.3) | Mᵢ₋₁Mᵢ₊₁/τ (+2) ; cm non convertis (+3) ; Δv sans ÷Δt (+1) ; coefficient de t² pris pour a (I-9) ; v₀ pris pour a (+11) ; nature lue sur le signe de a seul, quel que soit v (I-21 D) ; v⃗ selon la corde ou vers le centre (I-15) |
| 2 | `newton-freinet` | R, niveau 2 | v ∈ [5 ; 30] m·s⁻¹, ρ ∈ {10, 15, 20, 25, 30, 50} m, a_T ∈ {−4 ; 0 ; +4} m·s⁻² : a_N = v²/ρ, ‖a‖ = √(a_T² + a_N²), nature ; sens de a⃗ parmi trois dessins ; vérifier [v²/ρ] | 1.4.1.3, 1.4.1.4, 1.4.1.10 | v/ρ (I-21 C) ; v²·ρ (I-21 C) ; a_T + a_N (I-21 E) ; a⃗ vers l'extérieur (I-21 B) ; a = 0 à vitesse constante (I-21 A) |
| 3 | `newton-lois` | R, niveau 1 | QCM tirés : inertie (palet, frottement supprimé), référentiel galiléen ou non (bus, manège, ascenseur à vitesse constante ; une même bille vue de deux référentiels), paire réciproque (livre, cheval, aimants), a = F/m (F, m tirés, un rapport), [F] et homogénéité d'une expression de bac (a = F/m + g·sin β) | 1.4.1.5, 1.4.1.6, 1.4.1.7, 1.4.1.9, 1.4.1.10 | I-1 ; I-2 ; I-20 (« sans frottement, il accélère ») ; I-13 ; I-14 ; I-11 ; I-12 ; +7 ; I-5 (a = F·m, a indépendant de m) ; I-4 et +6 (dimensions) |
| 4 | `newton-horizontal` | R, niveau 2 | m ∈ [0,5 ; 5] kg, F > f, f ∈ [0,5 ; 4] N : a = (F − f)/m, R_N = m·g, R = √(R_N² + f²) ; puis F coupée : a = −f/m, durée et distance d'arrêt par le temps (v₀ tiré) ; **une fois sur quatre, forme 2011 N 2-2** : f à partir de m, L, v_B et v_C, sans durée (v_C² − v_B² = 2·a·L) | 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6), 1.4.2.7 (SVT 1.4.2.3) | (F + f)/m (I-19) ; (F − f)/(m·g) (I-6) ; R = R_N (I-19) ; R = R_N + f (somme de normes, I-6) ; R_N influençant a_x (I-3) ; a = 0 après la coupure (+9) ; v_C − v_B au lieu des carrés (I-9) |
| 5 | `newton-incline` | P, niveau 2 | α ∈ {10°, 15°, 17,5°, 20°, 30°}, montée ou descente, F (montée seulement) et f tirés, m : la ligne de projection à choisir, a (ou dv_G/dt, forme 2017 N), R_N et R (forme 2010 N et 2017 N), v_G = b·t + c (b et c à identifier), x(t) depuis le repos ou v₀, durée pour une distance, vitesse atteinte | 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6), 1.4.2.7 (SVT 1.4.2.3) | cos au lieu de sin (I-18) ; signe de P_x sur un axe montant (I-18) ; f ajouté (I-19) ; R_N = m·g (I-17) ; R = R_N + f (I-6) ; ½ oublié (I-9) ; t² pris pour t (+12) |
| 6 | `newton-graphe` | E, niveau 3 | **document** : v(t) (v₀ ≠ 0 une fois sur deux, forme 2024 R) ou x = f(t²) (forme 2022 R), quadrillage, deux nœuds lisibles éloignés ; a lu, puis f ou F déduite. **Une fois sur quatre, protocole** (TP de l'annexe, « Vérifier expérimentalement la deuxième loi de Newton ») : QCM sur la grandeur à garder fixe et la mesure à faire pour tester a ∝ 1/m ou a ∝ F | 1.4.1.6, 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6), 1.4.2.7 (SVT 1.4.2.3), 1.4.2.8 (SVT 1.4.2.4) | v₂/t₂ par l'origine (I-10) ; Δv sans ÷Δt (+1) ; pente de x(t²) prise pour a (I-10) ; pente divisée par 2 (+13) ; signe de f (I-19) ; protocole : F et m changés ensemble (I-5) |
| 7 | `newton-probleme` | P, niveau 3 | **forme 2019 N, partie I** (descente, force motrice, sans frottement ; β, m, F tirés) : établir a_G = F/m + g·sin β (ligne à choisir), a lu sur v(t) par l'origine, F déduite, x(t) numérique, t_B pour AB tiré, V_B | 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6), 1.4.1.10, 1.4.2.7 (SVT 1.4.2.3), 1.4.2.8 (SVT 1.4.2.4) | g·cos β (I-18) ; F/m − g·sin β (I-18) ; F = m·a (composante du poids oubliée, I-16) ; x = a·t² (I-9) ; t_B = 2·AB/a (racine oubliée, +12) |

**Tolérance propagée (gabarits 6 et 7).** a lu à ±12 % ; une force déduite d'une différence, f = m·(g·sin α − a)
ou F = m·(a − g·sin β), reçoit `tol.abs` = max(0,12 × |réponse| ; m × 0,12 × a) ; le tirage rejette les cas où la
différence est plus petite que m·a (l'erreur relative y serait plus que doublée). x(t), t_B, V_B calculés depuis a
lu reçoivent 0,12 (t_B : 0,06, la racine divise l'erreur par deux ; on garde 0,12 par prudence).

**Couverture (B7)** : 1.4.1.1 (1), 1.4.1.2 (1), 1.4.1.3 (1, 2), 1.4.1.4 (1, 2), 1.4.1.5 (3), 1.4.1.6 (1, 3, 6),
1.4.1.7 (3), 1.4.1.8 (4-7), 1.4.1.9 (3), 1.4.1.10 (2, 3, 7), 1.4.2.10 / 1.4.2.6 (4-7), 1.4.2.7 / 1.4.2.3 (1b, 4-7),
1.4.2.8 / 1.4.2.4 (6, 7). La leçon enseigne chacune ; les deux dernières comme outils (§1.2), la relation en v² par
l'`apres` de `bac2-b`.
**Renvois de `fin`** : sans force, la vitesse se conserve, galiléen, troisième loi → 3 ; v⃗ et a⃗ sur une
chronophotographie → 1 ; virage → 2 ; plan horizontal, force coupée, distance sans durée → 4 ; plan incliné, R → 5 ;
lire une pente, protocole → 6 ; sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

Table (τ = 0,060 s, v₀ = 0,50 m·s⁻¹) : écart sans force v₀·τ = 0,030 m = 3,0 cm. `vitesse` : M₃M₅ = 6,0 cm,
v₄ = 0,060/0,12 = 0,50 m·s⁻¹ ; leurres 0,060/0,060 = 1,0 ; 6,0/0,12 = 50 (cm non convertis). `pousse-pari`
(a = 1,5 m·s⁻²) : a·τ² = 1,5 × 0,0036 = 0,0054 m = 0,54 cm ; écarts dₙ = 3,0 + 0,54·(n − ½) : 3,27 ; 3,81 ; 4,35 ; 4,89 ;
5,43 ; 5,97 cm ; Δv⃗ = v⃗₅ − v⃗₃ = a·2τ = 0,18 m·s⁻¹, dessiné sans nombre (1,8 cm à l'échelle). `cote-pari` : x = 0,50·t,
y = 0,75·t² ; à 8τ = 0,48 s, x = 24 cm, y = 17,3 cm. `delta` : Δv = a·2τ = 1,5 × 0,12 = 0,18 m·s⁻¹ (exact par
différences centrées, le mouvement étant du second degré) ; a = 0,18/0,12 = 1,5 ; leurres 0,18 (Δv) et
0,18/0,060 = 3,0. `frein` (a = 0,80 m·s⁻²) : a·τ² = 0,80 × 0,0036 = 0,00288 m = 0,288 cm, affiché 0,29 cm ;
dₙ = 3,0 − 0,288·(n − ½) : 2,86 ; 2,57 ; 2,28 ; 1,99 ; 1,70 ; 1,42 ; 1,13 ; 0,84 ; 0,55 ; 0,26 cm ; arrêt à
t = 0,50/0,80 = 0,625 s = 10,4 τ (on montre dix intervalles, jusqu'à 0,60 s, avant le demi-tour). `accel` :
x = −0,40·t² + 0,50·t, v = −0,80·t + 0,50, a_x = −0,80 ; leurres −0,40 (coefficient) et 0,50 (v₀) ; aucun ne vaut
−0,80, et 1,5 (lu à `delta`) n'est pas parmi les options.

Virage (R = 25 m) : a_N = 20²/25 = 16 m·s⁻² ; à 10 m·s⁻¹ : 100/25 = 4,0 ; leurres 8,0 (∝ v), 16 (inchangée).
`nature` : ‖a‖ = √(16² + 4,0²) = √272 = 16,49 → 16,5 m·s⁻² ; a⃗·v⃗ = −4,0 × 20 = −80 m²·s⁻³.

Banc : a = 0,60/0,50 = 1,2 ; masse doublée : 0,60/1,0 = 0,60 ; à t = 2 s, v = 2,4 et 1,2 m·s⁻¹, sur des nœuds du
quadrillage 0,4 m·s⁻¹. Curseurs : a de 0,30/1,0 = 0,30 à 1,2/0,25 = 4,8 m·s⁻² ; à t = 2 s, v ≤ 9,6 m·s⁻¹ (axe v
adapté).

`horizontal` : (8,0 − 3,0)/2,0 = 2,5 ; leurres (8,0 + 3,0)/2,0 = 5,5 ; 5,0/20 = 0,25 ; R_N = 2,0 × 10 = 20 N.
`coupe-pari` : a = −3,0/2,0 = −1,5 (lecture après le pari, pas une réponse à choisir) ; arrêt en 3,0/1,5 = 2,0 s,
distance ½ × 3,0 × 2,0 = 3,0 m ; τ = 0,20 s : premier écart 3,0 × 0,20 − ½ × 1,5 × 0,04 = 0,57 m, chaque écart diminue
de 1,5 × 0,04 = 0,06 m.

Plan (α = 30°, m = 0,50 kg, f = 1,0 N) : g·sin α = 5,0 ; f/m = 2,0 ; a = 3,0 (dans l'`apres` de `plan-ed`, qui ne
pose plus de question chiffrée). R_N = 0,50 × 10 × 0,8660 = 4,33 → 4,3 N ; leurres m·g = 5,0, m·g·sin α = 2,5.
`reaction` : R = √(4,33² + 1,0²) = √19,75 = 4,44 → 4,4 N ; leurres R_N + f = 5,33 → 5,3 N, m·g = 5,0 N (tous deux à plus
de 12 % de 4,4). `horaire-x` : v_G = 3,0·t, x = 1,5·t² ; leurres 3,0·t² (½ oublié), 1,5·t. `horaire` : 1,5·t² = 13,5 →
t² = 9,0 → t = 3,0 s ; leurres 9,0 s (t² pris pour t) et √(13,5/3,0) = √4,5 = 2,12 → 2,1 s (x = a·t²) ; contrôle B3 :
le calcul faux t = d/a donne 13,5/3,0 = 4,5 s, pas 3,0 (avec 6,0 m, il retombait sur la bonne réponse : c'est la
raison du changement de distance) ; v = 3,0 × 3,0 = 9,0 m·s⁻¹. `pente-t2` : 2,0/4,0 = 0,50 ; a = 1,0 ; leurres 0,50
et 0,25 ; ni 1,5 ni 3,0 (affichés plus haut) ne sont parmi les options.

2024 R : sin 20° = 0,3420, g·sin α = 3,420 ; a = (0,42 − 0,10)/0,5 = 0,64 ; lectures 0,40 à 0,45 → 0,60 à 0,70 ;
leurres 0,42/0,5 = 0,84 (0,80 à 0,90) et 0,42 − 0,10 = 0,32 (0,30 à 0,35) : les trois plages ne se recouvrent pas ;
f = 0,100 × (3,420 − 0,64) = 0,278 → 0,28 N ; V_B = 0,10 + 0,64 × 1,1 = 0,804 → 0,80 m·s⁻¹.
2022 R : sin 17,5° = 0,3007, g·sin α = 3,007 ; pente 4/4 = 1, a_1x = 2 ; leurres 1 et 0,5 ; F = 2 × 5,007 + 2 =
12,01 N ; t_A = √(2 × 4/2) = 2 s, V_A = 4 m·s⁻¹ ; a_2x = −(2/2 + 3,007) = −4,007 → −4,0 ; leurres −3,0
(−g·sin α) et 0 ; t_B = 4/4,007 = 0,998 s ; AB = ½ × 4 × 0,998 = 2,0 m ; sans durée : AB = 16/(2 × 4,007) = 1,997 →
2,0 m.

Copies du bilan : `q2` pente 0,80 → a = 1,6 (leurre 0,40) ; `q4` a = 2,0, t = 3,0 s : ½ × 2,0 × 9,0 = 9,0 m (copie
18 m ; leurre a·t = 6,0 m). **Aucun leurre ne coïncide avec une réponse.**

**Les nombres qui reviennent** : 1,5 m·s⁻² n'est plus qu'à `delta` (réponse) et `coupe-pari` (lecture après le
pari). Les autres réponses chiffrées : 0,50 (`vitesse`), −0,80 (`accel`), 4,0 (`an-calc`), 2,5 (`horizontal`),
4,3 et 4,4 N, 3,0 s, 1,0 (`pente-t2`).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `galilee` (pari, B8) | **Affiché** : Galilée raisonne sur une bille qui roule sans frottement d'un plan incliné à un autre ; dans ce cas idéal, elle remonte à sa hauteur de départ, quelle que soit la pente ; sur un plan horizontal, elle ne s'arrêterait plus. **Non affiché** : le titre de l'œuvre, l'année, la gouttière de 12 coudées | [Wikipédia, *Two New Sciences*](https://en.wikipedia.org/wiki/Two_New_Sciences) (1638 ; la bille et la gouttière) ; [Wolfram Demonstrations, « Galileo's Thought Experiment on Inertia »](https://www.wolframcloud.com/objects/demonstrations/GalileosThoughtExperimentOnInertia-source.nb) ; réserve savante : P. Palmieri, [« Spuntar lo scoglio »](https://sites.pitt.edu/~pap7/Spuntar%20lo%20scoglio.pdf) (la reconstruction courante serait « une caricature ») | [S] : texte de Galilée non lu |
| 2. `cheval` (pari, B8) | **Affiché** : « Newton, 1687 » ; dans ses *Principia*, un cheval tire une pierre attachée à une corde : « le cheval sera également tiré en arrière vers la pierre » (traduction française de la leçon) | Newton, *Principia*, Lois du mouvement, loi III et son explication, traduction anglaise d'A. Motte, éd. 1846, [Wikisource](https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion) (lu le 2026-12-06 : « If a horse draws a stone tied to a rope, the horse (if I may so say) will be equally drawn back towards the stone ») ; année 1687 : [Wikipédia, *Inertia*](https://en.wikipedia.org/wiki/Inertia) | [V] pour la phrase (traduction lue ; latin non lu) ; [S] pour l'année |
| 3. fiche `inertie` (sans pari) | Loi I : « Every body perseveres in its state of rest, or of uniform motion in a right line, unless it is compelled to change that state by forces impressed thereon » ; à afficher en français, traduction de la leçon | même page Wikisource | [V] (traduction) |

[L] (légende) : aucune. Halley et l'origine des *Principia* (bible M1, ①, [V]) : non utilisés, faute de pari ; la
phrase de la bible sur « deux mille ans » d'Aristote (②, « à vérifier ») : non affichée. L'explication « le sol
pousse le cheval vers l'avant » (`cheval`, `apres`) est de la physique de la leçon, pas une citation de Newton.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Galilée** : l'œuvre exacte (*Dialogue*, 1632, ou *Discours*, 1638) et le passage des deux plans ; aucun texte de
   Galilée lu. Le pari ne cite ni titre ni année.
2. **Newton** : la traduction française est la nôtre, faite depuis l'anglais de Motte ; le latin de 1687 n'a pas
   été lu. Une traduction française publiée (Émilie du Châtelet) serait préférable si elle est trouvée.
3. **2019 N, figure 2** : la transcription lit « V_G ≈ 9,5 m.s⁻¹ vers t ≈ 2 s (lecture d'échelle à confirmer) » ;
   `bank.yaml` (l. 198-213) retient 9 m·s⁻¹ (a_G = 4,5, d'où t_B = 4,0 s exactement). Non tranché sur le scan : la
   figure de 2019 n'est pas redessinée dans la leçon ; le gabarit 7 tire ses propres valeurs.
4. **Les entrées du sas sont dans `_incoming/`**, pas dans `docs/sujets/pc/lois-de-newton.md`. Les promouvoir avant
   la mise en ligne, ou citer le sas tel quel ? Le statut de vérification de 2017 N, 2011 N, 2010 N n'a pas été
   contrôlé ici.
5. **Placement au calendrier** : fin janvier-février [DÉDUIT] (`10-premier-semestre.md` §4 b2).
6. **SVT** : cadre [NC] « Sciences agronomiques » ; le sujet SVT R 2026 cité par la bible n'est pas transcrit.
7. **Primitives** : la leçon obtient v(t) et x(t) comme « fonctions dont la dérivée est … ». En SM, les primitives
   seraient au second semestre ([SEC] ALLO, `10-premier-semestre.md` §2.1) ; la formulation ne demande que la
   dérivée, à confirmer par un enseignant.
8. **v² − v₀² = 2·a·Δx** : le cadre la range au chapitre suivant (1.4.2.7) ; 2011 N 2-2 l'exige dans l'exercice du
   plan. Montrée ici dans un `apres` ; à confirmer par un enseignant que ce dosage suffit.
9. **Figures 2022 R et 2024 R** : sens des flèches et disposition à relire sur les scans avant de dessiner
   `sujet:'22r'` et `sujet:'24r'`. La notation R⃗_N est un choix de la leçon : aucun des deux énoncés ne nomme la
   réaction.
10. **Le rayon du virage** : aucun sujet ne le donne ; R = 25 m est une valeur de la leçon. La scène ne cite jamais
    2019 N.
11. **2015 R, bloc 7 (skieur)** : énoncé non relu ; à lire avant de dire qu'il n'apporte rien de neuf.
12. **2024 R, figure 2** : le point (0,5 ; 0,42) tombe entre deux traits. Choisir sur le scan le point le mieux
    lisible ; s'il en existe un sur un nœud, le prendre et le dire, et revenir à une réponse à deux chiffres.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La scène nouvelle `mobile`** (cinq jeux : `table`, `piste`, `plan`, `rampes`, `paire`). Sans elle, ni la
   figure-clé ni le virage. Un seul type, ou deux (`table` seule nouvelle, le reste en dessins fixes) ?
2. **La figure-clé en chronophotographie** (table à coussin d'air, forme du TP de l'annexe) plutôt que le tremplin
   de l'ancienne leçon (bible M1, « figure-clé : la scène tremplin ») : le pari central (`cote-pari`) sépare le sens
   de la force et celui de la vitesse, ce que le tremplin ne fait pas ; la piste reste, en partie 4.
3. **Valeurs** : τ = 60 ms, v₀ = 0,50 m·s⁻¹, a = 1,5 m·s⁻² (force de côté) et 0,80 m·s⁻² (freinage) ; banc
   F = 0,60 N, m = 0,50 kg ; R = 25 m, v = 20 m·s⁻¹ (virage, nombres ronds) ; α = 30°, m = 0,50 kg, f = 1,0 N (plan) ;
   13,5 m pour `horaire`.
4. **Les exemples du bac pris dans le sas** (2024 R commenté, 2022 R complété) plutôt que 2019 N, seule entrée du
   fichier de la notion, dont la lecture de figure n'est pas tranchée.
5. **v² − v₀² = 2·a·Δx** : montrée une fois (`bac2-b`, `apres`) et travaillée par le gabarit 4, sans étape propre ;
   le chapitre suivant l'étudie (1.4.2.7). Ou bien une étape dédiée ici ?
6. **Graphie** « base de Freinet » à l'écran, « Frenet » dans la fiche seulement (comme `spec-scene-tremplin.md`).
7. **Le plan horizontal et incliné** (`1.4.2.10`, chapitre « Applications » du cadre) dans cette leçon, comme le
   veulent `notions_app` et la bible. Le chapitre suivant ne le refait pas, mais reprend le MRUV (1.4.2.7, 1.4.2.8)
   comme sujet d'étude.
8. **I-3, I-13, I-15, I-20 sans leurre dans la leçon** (gabarits 4, 3, 1, 3) ; I-7 et I-8 laissés au chapitre de la
   chute.
9. **Route et fichiers** : `/pilote/lois-de-newton`, fichiers `lois-de-newton-*.js`.
10. **Unités** : « m.s⁻² » comme les sujets (au moins dans « Au bac » et les énoncés de gabarits de forme bac), ou
    « m·s⁻² » partout hors citations ? Le plan suit la seconde en attendant.
11. **La longueur** : la révision a porté le plan de 35 à 40 étapes, au-dessus du format allégé (30 à 35 ; au-delà,
    la file demande de couper en deux leçons). Deux voies : garder une leçon de 40 étapes avec sa pause au
    milieu (la génétique humaine en a 41), ou couper après la partie 6 (les trois lois, puis « la méthode, le plan
    incliné, au bac »). Noté par la séance principale le 2026-12-06 ; à trancher avant l'écriture.

**Tranché par la séance principale le 2026-12-06** (décisions déléguées par le propriétaire, qui peut les
reprendre avant l'écriture ; l'auteur de la leçon les suit telles quelles) :
1 : **la scène `mobile` est acceptée, un seul type à cinq jeux** : sans elle il n'y a pas de leçon de mécanique,
et les chapitres suivants (chute, mouvements plans) la reprendront. C'est la décision la plus coûteuse de ce
plan : le propriétaire la confirme ou la refuse avant l'écriture. 2 : la chronophotographie est la figure-clé.
3 : valeurs comme proposées. 4 : les exemples 2024 R et 2022 R ; leur report dans `docs/sujets/pc/` est à faire
avant la mise en ligne. 5 : pas d'étape propre pour v² − v₀² = 2·a·Δx. 6 : « base de Freinet » à l'écran.
7 : le plan horizontal et incliné reste dans cette leçon. 8 : comme proposé. 9 : route et fichiers comme
proposés. 10 : « m·s⁻² » hors citations. 11 : **une seule leçon de 40 étapes**, avec sa pause au milieu.

---

## 11. Défauts des plans précédents : comment ce plan les tient

D'après `rlc-libre.md` §12 et `.claude/skills/lecon-pilote/SKILL.md` §2. À relire étape par étape pendant
l'écriture, pas seulement ici.

- **La réponse lisible avant la question** : chaque ligne du §4 liste ce qui est à l'écran. Points sensibles
  traités : `plan-ed` s'arrête au bilan et cache les composantes étiquetées ; `normale` aussi ; `pente-t2` a une
  réponse (1,0) qui n'est aucun des nombres affichés plus haut ; `accel` porte une autre force que `delta` ;
  `bac-a` n'affiche ni 1-2-2 ni 1-3 (1-3 redonne a) ; `bac2-a` n'affiche pas 1.2.2 (« F ≈ 12 N » redonne a) ;
  `bac2-ed` ne fait pas choisir ce que la citation 1.1 montre ; `delta` n'écrit aucune accélération ; `an-calc`
  cache la flèche a⃗ ; `nature` a un titre neutre et l'`apres` de `frein` ne dit plus « retardé » ; la force n'a
  pas de valeur en partie 3 ; le mot « galiléen » ne paraît qu'après le pari de `referentiel` ; `glisse-pari` ne
  marque aucun point pendant la poussée.
- **Le pari dont la figure tranche** : `cote-pari` montre la force et la vitesse initiale, pas les Δv⃗, et aucun
  axe ; `virage-pari` ne montre ni base ni a⃗ ; `masse-pari` ne trace pas la seconde droite ; `frein` ne montre
  aucun point après M₀.
- **Les options** : nues dans toutes les questions de la leçon (justifications dans `fb`) ; seules les copies du
  bilan portent une raison, dans les trois options ; longueurs contrôlées (A5) ; aucune option ne dit son erreur ;
  aucun oui / non ; `bac` : trois options d'une seule action.
- **Les étiquettes B5** : chaque leurre du §4 porte un id du §6, et le §6 renvoie à l'étape. Les ids sont ceux
  d'`items.yaml` (slugs donnés), pas des noms inventés.
- **Les nombres** : tous recalculés par `lois-de-newton-outils.js` ; texte, figure et corrigé affichent le même
  arrondi (0,288 s'affiche 0,29 partout) ; un même nombre ne sert pas de réponse dans deux scènes voisines (§9.1).
- **Le mouvement** : les points de chronophotographie paraissent dans l'ordre du temps ; une étiquette (« Δv⃗ »,
  « a_N = 16 m·s⁻² ») après ce qu'elle nomme ; au freinage, la scène s'arrête avant le demi-tour.
- **Le bac** : citations copiées depuis `docs/sujets/`, barèmes imprimés seulement, aucune phrase sur « le
  correcteur » ; la piste du virage n'est jamais présentée comme « du sujet 2019 ».
- **Les formules à 390 px** : §3.3 ; l'auteur passe `pilotes-parcours --ecran 390x844` et regarde les captures des
  étapes à formule (`virage-pari`, `plan-ed`, `horizontal`, `bac2-ed`).

---

## 12. Critiques traitées (révision du 2026-12-06)

Deux critiques indépendantes, « pédagogie » et « fidélité ». Quand elles se contredisaient, le cadre
(`docs/referentiel/`) a tranché, puis la règle « rien à l'écran ne donne la réponse avant la question ».

**Ce qui a changé (bloquants et points à corriger).**
- `plan-ed` (§5.2) : le `deriv` s'arrête au bilan ; l'élève choisit la ligne de projection parmi trois de même forme
  (I-19, I-18) ; composantes cachées (`comp:0`) ; a_x = 3,0 et dv_G/dt = g·sin α − f/m passent dans l'`apres`.
- `pente-t2` (§5.3) : droite de (0 ; 0) à (4,0 ; 2,0), a = 1,0 m·s⁻², leurres 0,50 et 0,25 ; §3.4 et §9.1 mis à jour.
- `pousse-pari` : la révélation construit v⃗₃, v⃗₅ et Δv⃗ ; `cote-pari` ne change plus que la direction de F⃗.
- `cote-pari` : aucun axe ; options « dans le sens du lancer / de la force / en biais, entre les deux ».
- Options des paris : toutes les justifications retirées des options et placées dans les `fb` (§4, en-tête).
- `referentiel` devient un pari sur la vue du sol ; « galiléen » est nommé dans l'`apres`. I-13 perd son leurre
  (gabarit 3).
- `frein` et `accel` : une autre force (a = 0,80 m·s⁻², x = −0,40·t² + 0,50·t) ; `frein` devient un pari sur les
  écarts, la flèche a⃗ passe dans la révélation, « a⃗·v⃗ < 0 » quitte son `apres`.
- `nature` : titre « Le signe de a⃗·v⃗ », a_T et a_N affichés côte à côte, options nues.
- `bac2-ed` : la citation 1.1 reste ; le choix porte sur la ligne qui justifie l'absence de R⃗_N (I-17, I-16).
- Bilan : la copie du bus est remplacée par quatre copies fautives (I-18 signe, I-10, I-17, I-9).
- `glisse-pari` : aucun point pendant la poussée, « frottements négligeables » au texte. `galilee` : « dans ce cas
  idéal », le « presque » passe dans l'`apres`.
- `livre` : « R⃗ : l'action de la table », trois options de même structure. `cheval` : l'`apres` dit « deux corps
  différents » et montre la force du sol.
- `horaire` coupé en deux (`horaire-x`, puis la durée) ; distance portée à 13,5 m, parce qu'avec 6,0 m le calcul faux
  t = d/a retombait sur 2,0 s (B3).
- `dimension` déplacée en fin de partie 5 ; `vitesse` en tête de partie 3 ; parties renumérotées, rappel 17ᵉ sur 40.
- `bac` : trois options d'une seule action ; le r « on commence toujours ainsi » retiré de `plan-ed`.
- `bac-a` : « a_x1 ≈ ? », options à un chiffre, lectures 0,40 à 0,45 acceptées ; point à choisir sur le scan (§9.3).
- `rappel` : le leurre « nulle » remplacé par « vers l'extérieur » (I-21 B).
- Fidélité : la relation en v² n'est plus dite « exigée par aucun sujet » (2011 N 2-2 l'exige) ; elle est montrée dans
  l'`apres` de `bac2-b` et travaillée par le gabarit 4, le cadre la rangeant en 1.4.2.7. Relevé des sujets refait sur
  sept exercices (§3.3, §7). R⃗ (action du plan) = R⃗_N + f⃗ partout, et une étape `reaction` (« R = ? », forme 2010 N
  et 2017 N). 1.4.2.7 et 1.4.2.8 (SVT 1.4.2.3, 1.4.2.4) déclarés comme outils sur les étapes et les gabarits, et à
  reprendre par `chute-mouvements-plans`. `horizontal` écrit d²x/dt² = (F − f)/m. `horaire-x` identifie b et c dans
  v_G = b·t + c. Frontières du §1.3 appuyées sur les lignes du cadre, silences marqués [DÉDUIT] ; « rien en moins pour
  la SVT » sourcé.
- Points « à discuter » suivis : valeurs variées (1,5 ne reste qu'à `delta` et en lecture à `coupe-pari`) ; la piste
  du virage n'est plus attribuée à 2019 N et l'`apres` d'`an-calc` le dit ; une ligne sur le choix du référentiel
  terrestre dans `referentiel` ; une variante « protocole » au gabarit 6 (niveau E, TP de l'annexe) ; 2010 N et
  2011 N signalés comme antérieurs à la filière internationale ; graphie des unités posée en décision (§10 point 10).

**Ce qui n'a pas été suivi, et pourquoi.**
- **Galilée avant le palet, ou un pari sur b2 = 15°** (à discuter) : non suivi. L'énigme doit rester la figure-clé.
  Le pari à 15° porterait sur la conservation de la hauteur, donc sur l'énergie, hors du fil du chapitre. Le pari à
  0° transporte l'inertie dans une situation nouvelle (une bille, une pente, la pesanteur), et l'élève peut encore
  hésiter (I-2). L'incertitude est plus faible qu'au premier pari : c'est accepté.
- **Une question sur la direction de v⃗₄ à `vitesse`** (à discuter) : non suivi. Sur la trajectoire rectiligne du
  palet, la tangente, la corde M₃M₅ et la direction du point suivant sont confondues : le leurre ne pourrait pas
  être faux. I-15 reste au gabarit 1, sur une trajectoire courbe.
- **Le signe de P_x demandé avant de citer 1.1** (une des deux voies proposées pour `bac2-ed`) : non retenu. Montrer
  la question du sujet après sa réponse inverse l'ordre de l'exercice. Le signe sur l'axe montant est confronté dans
  `q1`.
- **Une étape dédiée à v² − v₀² = 2·a·Δx** : non retenu en attendant la décision §10 point 5. Le cadre range la
  relation au chapitre suivant, et un `apres` suffit pour le geste « éliminer t ».
- **`frein` et `coupe-pari` se ressemblent** (leurres I-1 et I-2 dans les deux) : gardé. L'un est sur la table sans
  frottement, l'autre sur une caisse freinée par f⃗, avec la méthode. Le second vérifie que le fait passe d'une
  situation à l'autre.
- **Ce qui n'a pas pu être vérifié** : l'énoncé de 2015 R (seul son classement est lu) ; le statut de vérification
  des fichiers 2017 N, 2011 N et 2010 N du sas ; le point le plus lisible de la figure 2 de 2024 R (scan non vu).
