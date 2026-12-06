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
> Partie I) et deux entrées vérifiées du sas `docs/sujets/_incoming/` (2022 R et 2024 R, §7).
>
> **Format allégé** : 35 étapes, 31 questions (8 paris de prédiction, 20 questions à bonne réponse,
> 3 « Vérifie »), 1 manipulation, 7 gabarits.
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
incliné. » (PC p. 22, l. 517), mais le référentiel du dépôt la rattache à `lois-de-newton` (`notions_app`) et la
bible aussi (M3, « `lois-de-newton` R7 »). Les trois sujets transcrits la posent dans un exercice « lois de Newton ».

| Id PC et SM (SVT) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.4.1.1` (idem) | Connaître et exploiter les expressions du vecteur vitesse instantanée et du vecteur accélération. | `vitesse`, `delta`, `accel` |
| `1.4.1.2` (idem) | Connaître l'unité de l'accélération. | `accel`, `dimension` |
| `1.4.1.3` (idem) | Connaître les coordonnées du vecteur accélération dans un repère cartésien et dans la base de Freinet. | `accel` (cartésien), `virage-pari`, `an-calc` (Freinet) |
| `1.4.1.4` (idem) | Exploiter le produit a⃗.v⃗ pour déterminer la nature du mouvement (accéléré - retardé). | `frein` (`apres`), `nature` |
| `1.4.1.5` (idem) | Connaître le référentiel galiléen. | `referentiel`, `q1` |
| `1.4.1.6` (idem) | Connaître la deuxième loi de Newton ΣF⃗ext = m.ΔV⃗G/Δt et ΣF⃗ext = m.a⃗G ; et son domaine de validité. | `delta` (forme ΔV⃗/Δt), `masse-pari` (`apres`), `banc`, `q1` (validité) |
| `1.4.1.7` (idem) | Reconnaître le rôle de la masse dans l'inertie d'un système. | `masse-pari`, `banc` |
| `1.4.1.8` (idem) | Appliquer la deuxième loi de Newton pour déterminer les grandeurs cinématiques v⃗G et a⃗G et les grandeurs dynamiques et les exploiter. | `rappel`, `horizontal`, `plan-ed`, `normale`, `bac-ed`, `bac2-ed` |
| `1.4.1.9` (idem) | Connaître et utiliser la troisième loi de Newton. | `cheval`, `livre` |
| `1.4.1.10` (idem) | Utiliser les équations aux dimensions. | `dimension` (`apres` : a_N = v²/ρ) |
| `1.4.2.10` (SVT `1.4.2.6`) | Appliquer la deuxième loi de Newton pour établir l'équation différentielle du mouvement du centre d'inertie d'un système sur un plan horizontal ou incliné et déterminer les grandeurs cinématiques et dynamiques caractéristiques du mouvement. | `horizontal`, `coupe-pari`, `composante` à `pente-t2`, `bac-*`, `bac2-*` |

**Écarts de libellé SVT** : 1.4.1.1 ajoute « dans un repère cartésien » ; 1.4.1.6 « , et » au lieu de « ; et ».
1.4.1.3 garde la base de Freinet en SVT : le virage est donc pour les trois filières. **L'identifiant du plan
incliné change** : `1.4.2.10` en PC et SM, `1.4.2.6` en SVT ; les gabarits déclarent les deux (§8).

### 1.3 Hors cadre de cette leçon, et pourquoi

- **La chute verticale** (libre et avec frottement fluide, vitesse limite, τ, Euler : PC 1.4.2.1 à 1.4.2.6) :
  chapitre suivant (`chute-mouvements-plans`, bible M2). L'ancienne leçon (R6) y faisait la chute libre et le
  pari « le plus lourd tombe plus vite » : ils partent avec M2. Les conceptions `masse-poids-confondus` et
  `chute-depend-masse` de `items.yaml` sont donc **laissées au chapitre suivant** (§6).
- **Le mouvement rectiligne uniformément varié comme sujet d'étude** (PC 1.4.2.7 « caractéristiques … et ses
  équations horaires », 1.4.2.8 « diagramme de la vitesse ») : rattaché à `chute-mouvements-plans`. La leçon
  **utilise** v(t) = a·t + v₀ et x(t) = ½·a·t² + v₀·t + x₀ comme outil du plan incliné (1.4.2.10 : « déterminer les
  grandeurs cinématiques »), obtenues par « la fonction dont la dérivée est a », sans en faire un chapitre. La
  relation v² − v₀² = 2·a·Δx n'est pas enseignée : aucun des trois sujets ne l'exige (2019 Q6 et 2022 R 2.2 se
  résolvent par le temps) ; décision §10 point 5.
- **Le projectile, la particule chargée, les satellites et Kepler, le choix du référentiel « convenable »
  (géocentrique, héliocentrique : PC 1.4.2.9, 1.4.2.15)** : chapitres suivants. La trajectoire courbe de
  `cote-pari` n'est pas étudiée (ni équation, ni parabole) : on n'y regarde que le sens de Δv⃗.
- **Les forces d'inertie dans un référentiel non galiléen** (hors cadre ; bible M1, « Pour aller plus loin ») :
  la leçon dit seulement « ce référentiel n'est pas galiléen, la loi ne s'y applique pas ».
- **Le frottement solide statique, le coefficient de frottement, l'angle de frottement** : absents du cadre.
  R⃗ = N⃗ + f⃗ et R = √(N² + f²) suffisent.
- **La rotation** (1.4.3) et le système poulie-charge (2011 R, 2024 N Partie 2) : `rotation-axe-fixe`.

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 35 étapes | toutes | toutes | toutes |
| Capacités | 1.4.1.1-10, 1.4.2.10 | 1.4.1.1-10, 1.4.2.10 | 1.4.1.1-10, 1.4.2.6 |
| TP de l'annexe | l. 545 | l. 559 | pas d'annexe |
| Au bac (sujets transcrits) | 2019 N, 2022 R, 2024 R | aucun | aucun |

Rien en moins pour la SVT. **Réserve SVT** (comme RLC) : le cadre transcrit porte « Filière : Sciences
agronomiques » [NC] (`pc-svt.yaml` l. 417). La bible cite un sujet SVT R 2026 (piste horizontale, a_G = (F − f)/m,
freinage) [OFF-sujet] **non transcrit** : il ne sert pas (§9.3 point 6).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`glisse-pari`** (scène `mobile`, jeu `table`, figure-clé) : sur une table à coussin d'air, vue de dessus, un
   lanceur pousse le palet puis le lâche. Une chronophotographie marque sa position toutes les 60 ms. Que font
   les écarts après le lâcher ? Ils restent égaux : plus rien ne pousse, et le palet continue.
2. **`galilee`** (scène `mobile`, jeu `rampes` ; histoire, B8, [S]) : une bille descend un plan et remonte sur un
   plan opposé presque à la même hauteur, quelle que soit sa pente. Si le second plan est horizontal ? Elle ne
   s'arrête plus (frottements négligés).

**La question qui reste ouverte : si rien n'est nécessaire pour avancer, à quoi sert une force ?**

**Le retour (`retour`, partie 9).** Le palet de la partie 1 revient, sans force : ses écarts égaux, et la lecture
« a⃗ = 0⃗ ». Une force ne fait pas avancer : elle ajoute à la vitesse, à chaque instant, un Δv⃗ dans son sens à
elle. Sans force, rien ne change, et le palet continue. La phrase forte : « Une force ne fait pas avancer : elle
change la vitesse. »

---

## 3. La chaîne des idées

1. Énigme : sans force, le palet continue à vitesse constante (inertie) → 2. Galilée : sans frottement, un
mouvement horizontal se conserve → 3. un mouvement se décrit dans un référentiel ; dans un bus qui freine, la loi
d'inertie ne tient pas : ce référentiel n'est pas galiléen → 4. le vecteur vitesse se construit sur la
chronophotographie (v⃗ᵢ ≈ Mᵢ₋₁Mᵢ₊₁ / 2τ, tangent) → 5. une force constante dans le sens du mouvement : les écarts
croissent régulièrement → 6. **une force de côté : Δv⃗ a le sens de la force, pas celui de la vitesse** → 7. on
mesure ΔV⃗/Δt → 8. une force opposée : Δv⃗ opposé à v⃗, le palet ralentit → 9. a⃗ = dv⃗/dt, en m·s⁻², a_x = d²x/dt²
→ 10. dans un virage à vitesse constante, a⃗ ≠ 0⃗, vers le centre : a_N = v²/ρ → 11. la nature du mouvement se lit
sur le signe de a⃗·v⃗ → 12. à force égale, masse double, accélération moitié : ΣF⃗ = m·a⃗_G → (pause et rappel) →
13. troisième loi : deux forces égales et opposées, sur deux corps différents → 14. l'équation aux dimensions
→ 15. la méthode (système, référentiel, bilan, loi, projection) sur un plan horizontal → 16. la force motrice
coupée, le frottement freine → 17. le plan incliné : mg·sin α le long, mg·cos α perpendiculaire → 18. l'équation
différentielle, N, x(t) → 19. lire a sur x = f(t²) (pente = a/2) → 20. retour → 21. le bac.

### 3.1 La figure-clé : la chronophotographie du palet (scène `mobile`, jeu `table`)

Valeurs de la leçon (§9.1) : **τ = 60 ms**, palet lancé à **v₀ = 0,50 m·s⁻¹** (écart 3,0 cm sans force),
force constante donnant **a = 1,5 m·s⁻²** (écarts qui croissent de a·τ² = 0,54 cm). Vue de dessus, grille de 1 cm
(`gr:1`). Échelle des vecteurs vitesse affichée (« 1 cm ↔ 0,1 m·s⁻¹ ») dès que des vecteurs paraissent. La masse
et la valeur de la force **ne s'affichent pas** en partie 3 : la force est une flèche, sans nombre (la loi vient
en partie 5).

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `glisse-pari` | le lanceur pousse puis lâche ; au `reveal`, les points M₃ à M₉ paraissent un à un, équidistants ; cote « 3,0 cm » à la fin |
| 2 | `vitesse` | la cote « M₃M₅ = 6,0 cm » paraît (`cote:1`) ; au `reveal`, v⃗₄ tangent, et sa lecture « 0,50 m·s⁻¹ » |
| 3 | `pousse-pari` | relance : deux points à 3,0 cm, puis la flèche F⃗ dans le sens du mouvement (`F:1`) ; au `reveal`, les points suivants, écarts croissants, lecture « + 0,54 cm à chaque intervalle » |
| 4 | `cote-pari` | la flèche F⃗ tourne de 90° (lancer selon x, force selon y) ; au `reveal`, la trajectoire se courbe, puis les v⃗ aux points impairs, puis les Δv⃗ |
| 5 | `delta` | seuls v⃗₃, v⃗₅ et Δv⃗ = v⃗₅ − v⃗₃ restent, avec la lecture « ‖Δv⃗‖ = 0,18 m·s⁻¹ » ; au `reveal`, la flèche a⃗ et « 1,5 m·s⁻² » |
| 6 | `frein` | relance selon +x, F⃗ selon −x ; au `reveal`, les points se resserrent (cinq intervalles), a⃗ vers −x |
| 7 | `accel` | le repère (O, i⃗) posé le long du mouvement freiné (`rep:1`) ; au `reveal`, la lecture « a_x = −1,5 m·s⁻² » |
| 8 | `retour` | le palet de `glisse-pari` sans force (F:0), points équidistants, lecture « a⃗ = 0⃗ » |

**Ses trois paris** : `glisse-pari` (sans force, le palet ralentit-il ?), `pousse-pari` (une force constante
fixe-t-elle une vitesse ?), `cote-pari` (le changement de vitesse a-t-il le sens de la vitesse ou celui de la
force ?). Ce dernier est le pari central : il sépare les deux sens, que `pousse-pari` confondait.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Le cadre | Cadre | 2 |
| 3 | Ce que fait une force | Force | 5 |
| 4 | Le virage | Virage | 3 |
| 5 | La deuxième loi | 2ᵉ loi | 3 |
| 6 | La troisième loi | 3ᵉ loi | 2 |
| 7 | La méthode | Méthode | 3 |
| 8 | Le plan incliné | Plan incliné | 5 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Au bac | Au bac | 6 |
| 11 | Bilan | Bilan | 2 |

**35 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une
`ok`, indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 16ᵉ étape
sur 35 (46 %)**, précédé de la pause (texte « mi-parcours »). A7 : les seules étapes sans action sont `retour`,
`bac-ed` et `fin`, jamais deux de suite ; aucune suite de plus de cinq étapes sans pari ni « Vérifie ».

### 3.3 Conventions et notations (tenues partout)

Relevé des sujets : 2019 N, axe (A, i⃗) **dans le sens de la descente**, a_G, V_G ; 2024 R, repère
R₁(A, i⃗₁, j⃗₁), i⃗₁ **vers B, le bas de la pente**, a_x1, V_x ; 2022 R, axe (O, i⃗) **vers le haut de la pente**
(montée), d²x/dt², a_1x ; 2025 N, « base de Freinet (u⃗ ; n⃗) », n⃗ vers le centre (`chute-mouvements-plans.md`).
Tous les sujets : g = 10 m·s⁻², « référentiel terrestre supposé galiléen ».

**Les conventions de la leçon** :
- g = 10 m·s⁻² partout (comme les sujets).
- Forces : P⃗ (poids), R⃗ (action du plan) = N⃗ (composante normale) + f⃗ (frottement), F⃗ (force motrice). La
  notation N⃗ est celle des entrées de banque 2010 N et 2017 N (`bank.yaml` l. 1026, 1158) ; à confronter aux scans
  (§9.3 point 9).
- Axe Ox **le long du plan, dans le sens du mouvement étudié** (descente dans la leçon, montée en 2022 R) ; Oy
  perpendiculaire, vers l'extérieur du plan. Coordonnées : P_x = m·g·sin α (descente) ou −m·g·sin α (montée),
  P_y = −m·g·cos α.
- Base de Freinet (u⃗ ; n⃗) : u⃗ tangent dans le sens du mouvement, n⃗ vers le centre de courbure ;
  a⃗ = a_T·u⃗ + a_N·n⃗, a_T = dv/dt, a_N = v²/ρ (ρ : rayon de courbure ; ρ = R sur un arc de cercle).
- **Graphie** : « base de Freinet » à l'écran (cadre et sujets), et une seule fiche de mot qui dit que le
  mathématicien s'appelle Frenet (décision §10 point 6).
- **Formules détachées à 390 px** : jamais plus d'un signe « = » et d'une fraction par rangée ; la base de Freinet
  s'écrit sur deux rangées (`a_T = dv/dt` ; `a_N = v²/ρ`) ; l'équation différentielle du plan incliné aussi
  (`d²x/dt² =` ; `g·sin α − f/m`).

### 3.4 Les scènes : réutilisées, adaptées, nouvelle

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `mobile` | aucune dans le moteur des pilotes ; géométrie de la piste reprise de `web/src/lib/scene2d/tremplin-modele.ts` (β = 10°, sortie à 18°) | **nouvelle (décision §10 point 1)** | décrite ci-dessous |
| `droite` | `dipole-rc-scenes-c.js` (droites des sujets, quadrillage de la figure imprimée, points lus, triangle de pente) | **adaptée** | jeux `banc` (v(t) d'un mobile tiré par F, curseurs F et m, `ctl:'Fm'` propre à la leçon ; une droite fantôme garde la précédente ; lecture de la pente), `xt2` (x en fonction de t², droite par (0 ; 0) et (4,0 s² ; 3,0 m), quadrillage 1 s² × 0,5 m), `bac24` (figure 2 du sujet 2024 R : traits tous les 0,1 s et 0,1 m·s⁻¹, chiffrés « 0,1 » et « 0,2 » seulement, cadre jusqu'à 0,6 s et 0,5 m·s⁻¹, droite de (0 ; 0,10) à pente 0,64), `bac22` (figure 2 du sujet 2022 R : six intervalles de 2/3 d'unité par axe, traits alternés « noir / bleu » rendus `k-ink` / `k-dim`, chiffrés 2 et 4, droite de (0 ; 0) au coin (4 ; 4)) |
| `quiz`, `end` | `rlc-libre-scenes-c.js` | **telles quelles** | contenus seulement |
| `circuit`, `couple`, `courbe` | électricité | non utilisées | |

**La scène nouvelle `mobile`.** Un seul type, cinq jeux. Repère de dessin 1000 × 650 ; positions calculées depuis
les lois de mouvement de `lois-de-newton-outils.js`, jamais posées à l'œil ; classes de couleur seulement ;
l'accent (`k-a`, `s-a`) est réservé à ce que l'étape cherche (Δv⃗, a⃗, ΣF⃗). Paramètres communs : `jeu`, `tit`,
`sub`. Une étiquette ne paraît qu'après ce qu'elle nomme ; les flèches ont une longueur proportionnelle à leur
grandeur, l'échelle est écrite en coin dès qu'une flèche est chiffrée.

| Jeu | Ce qu'il dessine | Paramètres (animables sauf mention) | États utilisés |
|---|---|---|---|
| `table` | table vue de dessus, grille de 1 cm (`gr`) ; le palet (disque, G marqué) ; les points de chronophotographie Mᵢ (t = i·τ) d'un mouvement à accélération constante | `v0x, v0y` (m·s⁻¹), `ax, ay` (m·s⁻²), `tau` (s, fixe), `n` (nombre de points montrés : 0 → N, un à la fois, c'est la révélation), `lanc` (le lanceur pousse puis lâche ; ses points sont espacés croissants), `F` (flèche de la force, sans nombre, direction de (ax, ay)), `vv` (v⃗ aux points impairs, par différence centrée), `dv` (constructions Δv⃗ = v⃗ᵢ₊₂ − v⃗ᵢ : v⃗ᵢ₊₂ reporté au point i, différence en accent), `sel` (ne garder que v⃗₃, v⃗₅, Δv⃗), `ac` (flèche a⃗), `cote` (cote M₃M₅), `rep` (repère (O, i⃗)), `lect` (lectures) | §3.1 |
| `piste` | la piste du sujet 2019 vue de côté : droite descendante à 10°, arc de rayon R jusqu'à la sortie à 18° ; la moto réduite à un point G et un compteur « v = … » | `R` (m, fixe), `v` (m·s⁻¹, compteur), `aT` (m·s⁻², régime : 0 tenue, −4,0 freinage), `s` (abscisse le long de la piste, animable), `base` (u⃗, n⃗ à l'encre), `acc` (a⃗ en accent, et ses composantes a_T, a_N si `comp`), `cen` (le centre de l'arc, ou « centre : à 25 m » au bord), `sf` (flèche ΣF⃗), `lect` | `virage-pari`, `an-calc`, `nature`, `rappel` |
| `plan` | un plan d'angle `al` (0 : horizontal), un solide (bloc, G marqué) | `al` (degrés, animable pour les cas limites 0° et 90°), `x` (position du solide), `P`, `N`, `f`, `F` (flèches 0/1, longueurs à l'échelle des valeurs de l'étape), `comp` (composantes de P⃗ sur les axes, étiquettes « m·g·sin α », « m·g·cos α »), `rep` (repère (O, i⃗, j⃗) incliné ; `sens` : `desc` ou `mont`), `chrono` (points le long du plan, τ en sous-titre), `wagon` (variante « bus » : un wagon, une bille au plancher ; `fr` : freinage ; `vue` : `bus` ou `sol`), `dist` (repère « 6,0 m »), `lect`, `sujet` (disposition imprimée d'un sujet : `24r` A en haut à droite, B en bas à gauche, i⃗₁ vers B ; `22r` montée, F⃗ vers le haut) | `sav-test`, `referentiel`, `dimension`, `horizontal`, `coupe-pari`, `composante` à `horaire`, `bac`, `bac-ed`, `bac2-ed`, `bac2-b` |
| `rampes` | deux plans face à face, une bille | `b2` (pente du second plan, degrés : 30, 15, puis 0), `s` (position de la bille), `hh` (pointillé de la hauteur de départ), `fin` (flèche « … » vers la droite quand b2 = 0) | `galilee` |
| `paire` | deux corps et leurs forces réciproques | `dispo` (`h` : deux blocs et une corde, étiquettes « cheval », « pierre » ; `v` : un livre sur une table), `fab`, `fba` (flèches réciproques), `p`, `r` (poids et réaction du livre), `lect` | `cheval`, `livre` |

**Si la scène nouvelle est refusée** : `table` et `piste` n'ont pas de remplaçant (ce sont la figure-clé et le
virage) ; `rampes` et `paire` pourraient être des dessins fixes dans une scène `schema` (copie de
`meiose-scenes-c.js`), au prix de révélations moins parlantes.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre, valeurs
affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ; les trois
options (✓ juste ; ✗ leurre → conception du §6). Les trois options d'une question ont toujours la même forme ;
une justification va dans `fb`, l'indice ou `apres`, jamais dans une seule option (si elles en portent, toutes en
portent). Les capacités sont entre parenthèses.

### Partie 0 · Ce qu'il faut savoir (scène `mobile`, jeu `plan`, `al:0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis maths) | « Ce qu'il faut savoir » ; « Un chariot sur un rail » / sans valeur ; le chariot, un axe Ox, aucune flèche. Texte : la position est x(t) = 2t² + 3t (x en m, t en s) ; la vitesse est la dérivée de la position. | `apres` : « v(t) = 4t + 3 : la vitesse est la dérivée de la position. » | « v(t) = ? » ✓ 4t + 3 · ✗ 2t + 3 (+15) · ✗ 4t (+15) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `glisse-pari` · P (1.4.1.6 en germe) · `mobile` `table` | « L'énigme » ; « Le palet lâché » / « table à coussin d'air · τ = 60 ms » ; grille ; les points du lancer (écarts croissants), le lanceur s'arrête en M₂ ; **aucun point après M₂** (`n:2`). Avant : rien (début). | les points M₃ à M₉, équidistants ; cote « 3,0 cm » | « Après le lâcher, les écarts entre deux points… » « diminuent : l'élan reçu s'épuise » (I-2) · « restent égaux » · « tombent à zéro : sans poussée, il s'arrête » (I-1) |
| 3 `galilee` · P · histoire [S] · `mobile` `rampes` | « Deux plans face à face » / sans valeur ; `b2:30` puis `b2:15` déjà joués à l'entrée (`seq`) : la bille remonte au pointillé de départ, plus loin sur le plan le moins pentu. Texte : « Galilée raisonne sur une bille qui roule sans frottement : sur le second plan, elle remonte presque à sa hauteur de départ, quelle que soit la pente. » Avant : les points équidistants de `glisse-pari`. | `b2` → 0 : la bille roule vers la droite et sort du cadre ; `fin:1` ; `apres` : « Sans frottement, un mouvement horizontal se conserve : c'est le [[inertie\|principe d'inertie]]. » | « Si le second plan est horizontal, la bille… » « s'arrête quand l'élan de la descente est épuisé » (I-2) · « roule sans jamais s'arrêter » · « s'arrête en bas : plus rien ne la pousse » (I-1) |

### Partie 2 · Le cadre

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `referentiel` · Q (1.4.1.5) · `mobile` `plan` `wagon:1` | « Le cadre » ; « Dans un bus qui freine » / « vu de l'intérieur du bus » ; `fr:1` : le bus freine, la bille roule vers l'avant du plancher ; aucune flèche de force. Texte : « Aucune force horizontale n'agit sur la bille. » Le mot « galiléen » n'a pas encore paru. | `vue:'sol'` : vue du sol, la bille garde sa vitesse, le bus ralentit autour d'elle ; `apres` : définition du [[galileen\|référentiel galiléen]] ; « Le référentiel terrestre l'est en bonne approximation, pour les mouvements de ce chapitre. » | « Dans le bus, la bille accélère sans force. On en conclut… » ✓ « que le référentiel du bus n'est pas galiléen » · ✗ « qu'une force pousse la bille vers l'avant » (I-14) · ✗ « que la bille ne bouge pas : seul le sol compte » (I-13) |
| 5 `vitesse` · Q (1.4.1.1) · `table` | « Le vecteur vitesse » / « τ = 60 ms » ; les points équidistants de `glisse-pari`, grille, **cote « M₃M₅ = 6,0 cm »** ; aucun vecteur. Texte : « v⃗₄ se construit avec les deux points qui encadrent M₄. » | v⃗₄ tangent, à l'échelle ; lecture « v₄ = 0,50 m·s⁻¹ » ; `apres` : v⃗ = dOG⃗/dt, tangent à la trajectoire, [[centreinertie\|centre d'inertie]] | « v₄ = ? » ✓ 0,50 m·s⁻¹ · ✗ 1,0 m·s⁻¹ (+2) · ✗ 50 m·s⁻¹ (+3) |

### Partie 3 · Ce que fait une force (scène `mobile`, jeu `table`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `pousse-pari` · P (1.4.1.1) | « Ce que fait une force » ; « Une force dans le sens du mouvement » / « τ = 60 ms » ; relance à 0,50 m·s⁻¹ : M₀, M₁, M₂ à 3,0 cm ; à partir de M₂, la flèche F⃗ (sans nombre) dans le sens du mouvement ; points suivants cachés. Texte : « À partir de M₂, une force constante agit, toujours la même. » Avant : `vitesse`. | les points M₃ à M₈ ; lecture « chaque écart dépasse le précédent de 0,54 cm » | « Après M₂, les écarts… » « restent égaux, mais plus grands : la force fixe une vitesse » (I-4) · « augmentent de la même quantité à chaque intervalle » · « augmentent, puis redeviennent égaux » (I-4) |
| 7 `cote-pari` · P (1.4.1.1) | entièrement rédigée au §5.1 | | |
| 8 `delta` · Q (1.4.1.6, 1.4.1.1) | « Mesurer le changement » / « τ = 60 ms » ; la figure de `cote-pari` réduite à v⃗₃, v⃗₅ et Δv⃗ = v⃗₅ − v⃗₃ (`sel:1`) ; lecture « ‖Δv⃗‖ = 0,18 m·s⁻¹ » ; aucune accélération écrite. Texte : « L'accélération moyenne vaut Δv⃗/Δt. » | flèche a⃗ (accent) au point M₄, lecture « a = 1,5 m·s⁻² » ; `apres.tex` : a⃗ ≈ Δv⃗/Δt | « a = ? » ✓ 1,5 m·s⁻² · ✗ 0,18 m·s⁻² (+1) · ✗ 3,0 m·s⁻² (+2) |
| 9 `frein` · Q (1.4.1.1, 1.4.1.4) | « Une force opposée » / « τ = 60 ms » ; relance selon +x à 0,50 m·s⁻¹ (M₀, M₁), F⃗ selon −x ; points suivants cachés ; aucune flèche a⃗. Avant : la lecture a = 1,5 m·s⁻² de `delta`. | les points se resserrent (cinq intervalles) ; a⃗ vers −x ; `apres` : « a⃗·v⃗ < 0 : le mouvement est retardé. » | « a⃗ est dirigé… » ✓ « vers −x, à l'opposé du mouvement » · ✗ « vers +x, dans le sens du mouvement » (I-4) · ✗ « nulle part : a⃗ = 0⃗ tant qu'il avance » (I-21) |
| 10 `accel` · D puis Q (1.4.1.1, 1.4.1.2, 1.4.1.3) | « Les coordonnées de a⃗ » / sans valeur ; la figure freinée de `frein`, repère (O, i⃗) posé (`rep:1`) ; aucune lecture de a_x. Lignes : a⃗ = dv⃗/dt (r : Δt de plus en plus petit) ; v_x = dx/dt, a_x = dv_x/dt = d²x/dt² (r : coordonnées dans un repère fixe) ; unité m·s⁻² (r : des m·s⁻¹ par seconde). Puis : « Ici, x(t) = −0,75t² + 0,50t (SI). » | lecture « a_x = −1,5 m·s⁻² » sur la figure | « a_x = ? » ✓ −1,5 m·s⁻² · ✗ −0,75 m·s⁻² (I-9) · ✗ 0,50 m·s⁻² (+11) |

### Partie 4 · Le virage (scène `mobile`, jeu `piste`, R = 25 m)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `virage-pari` · P (1.4.1.3) | « Le virage » ; « À vitesse constante dans le virage » / « R = 25 m · v = 20 m·s⁻¹ » ; la piste, la moto avant l'arc, compteur fixe « v = 20 m·s⁻¹ » ; ni base, ni flèche a⃗. Texte : « La valeur de la vitesse ne change pas. » | la moto parcourt l'arc ; `base:1` (u⃗, n⃗ à l'encre) ; a⃗ vers le centre (accent), puis « a_N = 16 m·s⁻² » ; `apres.tex` (deux rangées) : a_T = dv/dt ; a_N = v²/ρ ; fiche [[freinet\|base de Freinet]] | « Dans le virage, a⃗… » « est nulle : la vitesse ne change pas » (I-21) · « est dirigée vers le centre du virage » · « est dirigée vers l'extérieur du virage » (I-21) |
| 12 `an-calc` · Q (1.4.1.3) | « a_N et la vitesse » / « R = 25 m » ; compteur « v = 10 m·s⁻¹ » ; a⃗ cachée ; texte : « À 20 m·s⁻¹, a_N valait 16 m·s⁻². » La formule a_N = v²/ρ est dans l'`apres` de l'étape précédente. | a⃗ redessinée, lecture « a_N = 4,0 m·s⁻² » | « À 10 m·s⁻¹, a_N = ? » ✓ 4,0 m·s⁻² · ✗ 8,0 m·s⁻² (I-21) · ✗ 16 m·s⁻² (I-21) |
| 13 `nature` · Q (1.4.1.4) | « Freiner dans le virage » / « v = 20 m·s⁻¹ · dv/dt = −4,0 m·s⁻² » ; base u⃗, n⃗ ; a⃗ cachée. Texte : « Le mouvement est accéléré si a⃗·v⃗ > 0, retardé si a⃗·v⃗ < 0. » | a⃗ et ses composantes ; lectures « ‖a⃗‖ = 16,5 m·s⁻² », « a⃗·v⃗ = −80 m²·s⁻³ » ; `apres` : « n⃗ est perpendiculaire à v⃗ : seule a_T compte dans a⃗·v⃗. » | « a⃗·v⃗ est… » ✓ « négatif : retardé » · ✗ « positif : a_N l'emporte » (I-21) · ✗ « nul : a⃗ est perpendiculaire à v⃗ » (I-21) |

### Partie 5 · La deuxième loi

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `masse-pari` · P (1.4.1.7) · `droite` `banc` | « La deuxième loi » ; « Un mobile sur un banc sans frottement » / « F = 0,75 N · m = 0,50 kg » ; v(t) tracée de 0 à 2 s, quadrillage 0,5 s × 0,5 m·s⁻¹, lecture « pente : 1,5 m·s⁻² ». Texte : « On double la masse ; la force ne change pas. » | droite m = 1,0 kg (pente 0,75), l'ancienne en fantôme ; `apres.tex` : ΣF⃗ext = m·a⃗_G = m·ΔV⃗_G/Δt ; « m mesure l'inertie : la résistance à changer de vitesse. » | « La nouvelle pente… » « double : plus lourd, il pousse plus » (I-5) · « est deux fois plus petite » · « ne change pas : la force est la même » (I-5) |
| 15 `banc` · M (1.4.1.6, 1.4.1.7) · `ctl:'Fm'` | curseurs F ∈ {0,25 ; 0,50 ; 0,75 ; 1,0} N, m ∈ {0,25 ; 0,50 ; 1,0} kg ; la pente lue s'affiche ; `need` : chaque curseur bougé. Texte : « La loi vaut pour le centre d'inertie, dans un référentiel galiléen. » | `fort` : « À force double, accélération double ; à masse double, accélération moitié. » | (manipulation) |
| 16 `rappel` · V (pause, A8) · `mobile` `piste` | texte : « Mi-parcours : une pause, puis un rappel. » La moto dans l'arc, compteur fixe « v = 20 m·s⁻¹ » ; **a⃗ et ΣF⃗ cachées**. L'étape demande de joindre deux faits (partie 4 : a⃗ vers le centre ; partie 5 : ΣF⃗ = m·a⃗). | `sf:1` : ΣF⃗ vers le centre, colinéaire à a⃗ | « Dans le virage à vitesse constante, ΣF⃗ est… » ✓ « dirigée vers le centre » · ✗ « nulle » (I-21) · ✗ « dirigée dans le sens du mouvement » (I-1) |

### Partie 6 · La troisième loi (scène `mobile`, jeu `paire`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `cheval` · P (1.4.1.9) · histoire [V] | « La troisième loi » ; « Newton, 1687 » / sans valeur ; `dispo:'h'` : un bloc « cheval », un bloc « pierre », une corde ; flèche F⃗ (cheval → pierre) seule. Texte : « Dans ses Principia, Newton prend un exemple : un cheval tire une pierre attachée à une corde. » | `fba:1` : la flèche réciproque, même longueur ; citation (traduction de la leçon, §9.2) : « le cheval sera également tiré en arrière vers la pierre » ; `apres` : F⃗_{B→A} = −F⃗_{A→B} ; fiche [[reciproques\|actions réciproques]] | « La pierre tire le cheval… » « pas du tout : c'est le cheval qui tire » (I-12) · « aussi fort que le cheval la tire » · « moins fort, sinon ils n'avanceraient pas » (I-12) |
| 18 `livre` · Q (1.4.1.9) | « Une paire, ou un équilibre ? » / sans valeur ; `dispo:'v'` : livre sur la table ; flèches P⃗ et R⃗ sur le livre, étiquettes « P⃗ », « R⃗ » seulement. Texte : « R⃗ est la force exercée par la table sur le livre. Le livre est immobile : P⃗ + R⃗ = 0⃗. » | `fab:1` : la force du livre sur la table, dessinée **sur la table** | « La force réciproque de R⃗ est… » ✓ « la force du livre sur la table » · ✗ « le poids P⃗ du livre » (I-11) · ✗ « la force du livre sur la Terre » (+7) |

### Partie 7 · La méthode

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `dimension` · D puis Q (1.4.1.10, 1.4.1.2) · `mobile` `plan` `al:0` | « La méthode » ; « Les équations aux dimensions » / sans valeur ; la caisse de l'étape suivante, sans flèche. Lignes : [L] longueur, [T] temps, [M] masse (r : les trois grandeurs de base) ; [a] = L·T⁻² (r : des m·s⁻¹ divisés par des s) ; ΣF = m·a (r : la deuxième loi). | `apres` : « [v²/ρ] = (L·T⁻¹)²/L = L·T⁻² : a_N est bien une accélération. » ; fiche [[dimension\|équation aux dimensions]] | « [F] = ? » ✓ M·L·T⁻² · ✗ M·L·T⁻¹ (I-4) · ✗ L·T⁻² (+6) |
| 20 `horizontal` · D puis Q (1.4.1.8, 1.4.2.10) · `mobile` `plan` `al:0` | « Sur un plan horizontal » / « m = 2,0 kg · F = 8,0 N · f = 3,0 N » ; la caisse, flèches P⃗, N⃗, f⃗, F⃗, repère Ox (sens du mouvement), Oy vers le haut. Lignes : système {caisse}, référentiel terrestre galiléen ; P⃗ + N⃗ + f⃗ + F⃗ = m·a⃗_G (r : bilan) ; sur Oy : N − m·g = 0 (r : a_y = 0, la caisse reste sur le plan). **La projection sur Ox n'est pas écrite.** | `apres.tex` : F − f = m·a_x, a_x = (F − f)/m ; N = 20 N | « a_x = ? » ✓ 2,5 m·s⁻² · ✗ 5,5 m·s⁻² (I-19) · ✗ 0,25 m·s⁻² (I-6) |
| 21 `coupe-pari` · P (1.4.2.10) · `plan` `al:0` `chrono:1` | « La force coupée » / « m = 2,0 kg · f = 3,0 N · τ = 0,20 s » ; la caisse lancée à 3,0 m·s⁻¹ ; F⃗ disparaît à t = 0 ; f⃗ reste dessinée ; points suivants cachés. Avant : a_x = 2,5 m·s⁻² avec F. | les points se resserrent régulièrement, arrêt après 2,0 s et 3,0 m ; lecture « a_x = −1,5 m·s⁻² » | « Sans F⃗, la caisse… » « s'arrête aussitôt : plus rien ne la pousse » (I-1) · « ralentit régulièrement, puis s'arrête » · « garde sa vitesse un moment, puis ralentit » (I-2) |

### Partie 8 · Le plan incliné (scène `mobile`, jeu `plan`, α = 30°, sens `desc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `composante` · Q (1.4.2.10) | « Le plan incliné » ; « Le poids sur un plan incliné » / « α = 30° » ; le solide, **P⃗ seul**, repère Ox le long de la pente (vers le bas), Oy perpendiculaire ; l'angle α marqué à la base ; aucune composante dessinée. | `al` 30° → 0° → 90° → 30° (cas limites : à 0°, rien le long du plan ; à 90°, tout) ; `comp:1` ; `apres` : P_x = m·g·sin α ; P_y = −m·g·cos α | « La coordonnée de P⃗ sur Ox vaut… » ✓ m·g·sin α · ✗ m·g·cos α (I-18) · ✗ m·g (I-18) |
| 23 `plan-ed` · D puis Q (1.4.2.10, 1.4.1.8) | entièrement rédigée au §5.2 | | |
| 24 `normale` · Q (1.4.1.8) | « La réaction du plan » / « m = 0,50 kg · α = 30° · f = 1,0 N » ; flèches P⃗, N⃗, f⃗, **composantes cachées** (`comp:0`), aucune valeur de N. Texte : « Sur Oy, a_y = 0 : le solide reste sur le plan. » | `apres` : N = m·g·cos α = 4,3 N ; « R = √(N² + f²) = 4,4 N : N⃗ et f⃗ sont les deux composantes de R⃗. » | « N = ? » ✓ 4,3 N · ✗ 5,0 N (I-17) · ✗ 2,5 N (I-18) |
| 25 `horaire` · Q (1.4.2.10) | « Où et quand » / « a_x = 3,0 m·s⁻² » ; le solide en O, repère « 6,0 m » sur la pente (`dist:1`). Texte : « Il part du repos en O à t = 0. v_x est la fonction dont la dérivée vaut a_x ; x est celle dont la dérivée vaut v_x. » | `apres.tex` : v = 3,0·t ; x = 1,5·t² ; « en t = 2,0 s, v = 6,0 m·s⁻¹ » | « Durée pour parcourir 6,0 m ? » ✓ 2,0 s · ✗ 1,4 s (I-9) · ✗ 4,0 s (+12) |
| 26 `pente-t2` · Q (1.4.2.10) · `droite` `xt2` | entièrement rédigée au §5.3 | | |

### Partie 9 · Retour à l'énigme

27 `retour` · `mobile` `table` (le palet de `glisse-pari`, `F:0`, lecture « a⃗ = 0⃗ ») · texte du §2 (retour), sans action ;
`fort` cité au §2.

### Partie 10 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `bac` · Q · `mobile` `plan` `sujet:'24r'` | « Au bac » ; « Sujet 2024 R, Ex. 5, partie 1 » / « α = 20° · m = 100 g » ; la figure 1 redessinée (A en haut à droite, B en bas à gauche, i⃗₁ vers B) ; texte de 1-1 cité. Aucune force dessinée. | flèches P⃗, N⃗, f⃗ posées | « Premier geste ? » ✓ « définir le système et le référentiel, puis le bilan » · ✗ « lire la pente de la figure 2 » (+5) · ✗ « remplacer dans a_x1 = g·sin α − f/m » (+5). Indices : « 1-1 demande de montrer l'expression : la figure sert à 1-2-1. » ; « Le résultat est donné : il faut l'établir, pas s'en servir. » |
| 29 `bac-ed` · D commenté (1.4.1.8, 1.4.2.10) | lignes du §7 ; barème 0,5 cité | | (sans action) |
| 30 `bac-a` · Q (1.4.2.10) · `droite` `bac24` | 1-2-1 cité ; la figure 2 (chiffres « 0,1 » et « 0,2 » seulement, comme le sujet) ; **aucun point lu, 1-2-2 et 1-3 non affichées** (1-3 donne V_B ≈ 0,8 m·s⁻¹ et t_AB = 1,1 s, d'où a). | points (0 ; 0,10) et (0,5 ; 0,42), triangle de pente ; `apres` : 1-2-2 et 1-3 rédigées (§7) | « a_x1 = ? » ✓ 0,64 m·s⁻² · ✗ 0,84 m·s⁻² (I-10) · ✗ 0,32 m·s⁻² (+1) |
| 31 `bac2-ed` · D puis Q (1.4.2.10) · `plan` `sujet:'22r'` | « Sujet 2022 R, Ex. 4, partie 1 » / « α = 17,5° · m = 2 kg · f = 2 N » ; figure 1 redessinée (montée, axe (O, i⃗) vers le haut, F⃗ vers le haut) ; 1.1 cité. Lignes : système {S}, référentiel terrestre galiléen ; P⃗ + N⃗ + f⃗ + F⃗ = m·a⃗_G. | `apres.tex` : d²x/dt² = (F − f)/m − g·sin α | « Sur (O, i⃗) : » ✓ F − f − m·g·sin α = m·d²x/dt² · ✗ F − f + m·g·sin α = m·d²x/dt² (I-18) · ✗ F − m·g·sin α = m·d²x/dt² (I-19) |
| 32 `bac2-a` · Q (1.4.2.10) · `droite` `bac22` | 1.2.1 cité ; la figure 2 (six intervalles de 2/3, chiffrés 2 et 4) ; **1.2.2 et 1.2.3 non affichées** (« F ≈ 12 N » redonne a). | point (2 ; 2) et coin (4 ; 4) ; `apres` : F ≈ 12 N et V_A = 4 m·s⁻¹ par le temps (§7) | « a_1x = ? » ✓ 2 m·s⁻² · ✗ 1 m·s⁻² (I-10) · ✗ 0,5 m·s⁻² (+13) |
| 33 `bac2-b` · Q (1.4.2.10) · `plan` `sujet:'22r'` `F:0` | 2.1 cité ; F⃗ retirée de la figure ; f = 2 N, m = 2 kg, α = 17,5° au sous-titre. | `apres` : a_2x = −(f/m + g·sin α) = −4,0 m·s⁻² ; 2.2 rédigée (AB = 2,0 m, par le temps) | « a_2x = ? » ✓ −4,0 m·s⁻² · ✗ −3,0 m·s⁻² (I-19) · ✗ 0 m·s⁻² (+9). Indices : « f⃗ agit toujours sur AB. » ; « F⃗ partie, P⃗ et f⃗ restent : refais le bilan. » |

### Partie 11 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 34 `q1` · V · copie fautive | « Une copie : “Dans le bus qui freine, la bille roule vers l'avant ; donc une force F = m·a la pousse.” Son erreur ? » Rien à l'écran que la copie. | | ✓ « le référentiel du bus n'est pas galiléen » · ✗ « aucune : a ≠ 0, donc une force existe » (I-14) · ✗ « il fallait écrire F = m·v » (I-4) |
| 35 `fin` · `end` | six lignes : une force change la vitesse, elle ne fait pas avancer ; a⃗ = dv⃗/dt, m·s⁻², a_x = d²x/dt², a_T = dv/dt et a_N = v²/ρ ; signe de a⃗·v⃗ ; ΣF⃗ext = m·a⃗_G, galiléen, centre d'inertie, m = inertie ; F⃗_{A→B} = −F⃗_{B→A}, deux corps ; méthode, m·g·sin α le long du plan. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `cote-pari` · pari de prédiction, figure-clé (étape 7)

- **Partie** : Ce que fait une force. **Scène** `mobile`, jeu `table`,
  `set: { v0x: 0.5, v0y: 0, ax: 0, ay: 1.5, n: 1, F: 1, vv: 0, dv: 0, gr: 1, lect: 0 }`. Titre « Une force de
  côté » ; sous-titre « τ = 60 ms ». Le palet en M₀, M₁ marqué ; v⃗₀ selon x, à l'échelle (« 1 cm ↔ 0,1 m·s⁻¹ ») ;
  la flèche F⃗ selon y (vers le bas de la figure), sans nombre. Rien d'autre.
- **Ce que l'élève a sous les yeux** : la figure ci-dessus ; le texte de l'étape ; l'étape précédente
  (`pousse-pari` : force et vitesse de même sens, écarts croissants). **Rien ne dit dans quel sens va Δv⃗.**
- **Texte** : « On lance le palet selon x. La force constante agit maintenant de côté, selon y. Entre deux
  instants, la vitesse change de Δv⃗. »
- **Question** (`BET`) : « Δv⃗ est dirigé… »
  1. « selon x, comme la vitesse » · fb : « C'est vrai quand la force pousse dans le sens du mouvement. Ici elle
     agit de côté : regarde où pointent les Δv⃗. »
  2. « selon y, comme la force » · fb : « Oui : la vitesse selon x ne change pas, seule la partie selon y grandit.
     Le changement de vitesse suit la force. »
  3. « entre les deux, en biais » · fb : « La composante selon x de la vitesse reste 0,50 m·s⁻¹ : rien ne
     l'augmente. Tout le changement est selon y. »
- **Indice** : sans objet (pari sans `ok`).
- **Révélation** : `seq` n : 1 → 8 (1 600 ms), la trajectoire se courbe point par point ; puis `vv` 0 → 1
  (800 ms) : v⃗₁, v⃗₃, v⃗₅, v⃗₇ ; puis `dv` 0 → 1 (900 ms) : à chaque point impair, v⃗ᵢ₊₂ est reporté et Δv⃗ (accent)
  se dessine, tous parallèles à F⃗ et de même longueur. L'étiquette « Δv⃗ » ne paraît qu'à la fin du tracé.
- **Après** (`fort`) : « Le changement de vitesse a le sens de la force, pas celui du mouvement. »
- Conceptions : (1) I-4 (l'accélération dans le sens de la vitesse) ; (3) I-4 (composée « à moitié »). Le fait
  revient dans `frein` (9), `rappel` (16) et `retour` (27). La trajectoire n'est pas étudiée (§1.3).

### 5.2 `plan-ed` · dérivation avec une ligne choisie (étape 23)

- **Partie** : Le plan incliné. **Scène** `mobile`, jeu `plan`,
  `set: { al: 30, P: 1, N: 1, f: 1, F: 0, comp: 1, rep: 1, sens: 'desc' }`. Titre « L'équation du mouvement » ;
  sous-titre « m = 0,50 kg · α = 30° · f = 1,0 N ». Les composantes de P⃗ sont dessinées, **avec** leurs étiquettes
  (acquises à `composante`). La figure ne donne aucune valeur de a.
- **Texte** : « Le solide descend, freiné par un frottement constant. Écris la deuxième loi, puis projette-la. »
- **`deriv`** :
  1. système {solide} ; référentiel terrestre supposé galiléen · r : « on commence toujours ainsi »
  2. P⃗ + N⃗ + f⃗ = m·a⃗_G · r : « le bilan des forces »
  3. sur Ox : m·g·sin α + 0 − f = m·a_x · r : « N⃗ est perpendiculaire à Ox ; f⃗ remonte la pente »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 3ᵉ ligne) : « a_x = ? »
  1. ✓ « 3,0 m·s⁻² » · fb : « Oui : a_x = g·sin α − f/m = 5,0 − 2,0. »
  2. ✗ « 6,7 m·s⁻² » · fb : « Tu as pris g·cos α : c'est la composante perpendiculaire au plan. » · indice :
     « À α = 0, le poids ne tire pas le long du plan : quelle fonction s'annule en 0 ? »
  3. ✗ « 7,0 m·s⁻² » · fb : « Tu as ajouté le frottement : il s'oppose à la descente, il se retranche. » ·
     indice : « Sur Ox orienté vers le bas, f⃗ remonte : sa coordonnée est −f. »
- **Après** : `tex` (deux rangées) d²x/dt² = ; g·sin α − f/m ; `html` : « C'est l'équation différentielle du
  mouvement : a_x est constante, le mouvement est rectiligne uniformément varié. »
- Conceptions : (2) I-18 ; (3) I-19. Capacités 1.4.2.10, 1.4.1.8.

### 5.3 `pente-t2` · question, le piège a/2 (étape 26)

- **Partie** : Le plan incliné. **Scène** `droite`, jeu `xt2`, `set: { line: 1, pt: 0, tri: 0 }` : axes t² (s²) de 0
  à 4,0 gradué tous les 1 s², x (m) de 0 à 3,0 gradué tous les 0,5 m, quadrillage de la figure ; la droite de
  (0 ; 0) à (4,0 ; 3,0) ; **aucun point lu, aucune pente écrite**. Titre « Un autre solide » ; sous-titre
  « x en fonction de t² ».
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'`apres` de `horaire` (« x = 1,5·t² » pour a_x = 3,0) :
  il donne le lien sans donner ce nombre-ci (autre solide).
- **Texte** : « Un autre solide part du repos en O. On a tracé x en fonction de t². »
- **Question** (Q) : « a_x = ? »
  1. ✓ « 1,5 m·s⁻² » · fb : « Oui : x = ½·a_x·t², la pente vaut a_x/2 = 0,75 m·s⁻². »
  2. ✗ « 0,75 m·s⁻² » · fb : « C'est la pente. Mais x = ½·a_x·t² : la pente vaut a_x/2. » · indice : « Dans
     `horaire`, x = 1,5·t² pour a_x = 3,0 : quel lien entre le coefficient et a_x ? »
  3. ✗ « 0,38 m·s⁻² » · fb : « Tu as divisé la pente par 2 ; il fallait la doubler. » · indice : « Pente = a_x/2,
     donc a_x = 2 × pente. »
- **Révélation** : `pt` 0 → 1 (les points (2,0 ; 1,5) et (4,0 ; 3,0)), puis `tri` 0 → 1 (Δx = 1,5 m pour
  Δ(t²) = 2,0 s²), étiquette « pente = 0,75 m·s⁻² » à la fin.
- **Après** (`fort`) : « Sur x = f(t²), la pente vaut a/2 : double-la. »
- Conceptions : (2) I-10 ; (3) +13. Le geste sert à `bac2-a` (32).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/lois-de-newton/items.yaml` (I-, préfixe `mc.physics.pc_lois_newton.`) ; bible M1 ; ajoutées
ici (+), avec leur raison. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception (slug) | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| I-1 | le mouvement a besoin d'une force qui l'entretient (`force-entretient-mouvement`) | items ; bible | `glisse-pari`, `galilee`, `coupe-pari`, `rappel` |
| I-2 | l'élan reçu s'épuise (`impetus-elan-stocke`) | items ; bible | `glisse-pari`, `galilee`, `coupe-pari` |
| I-3 | une force verticale a un effet horizontal (`force-verticale-composante-horizontale`) | items | **pas de leurre dans la leçon** : `horizontal` le contredit par la projection (N n'entre pas sur Ox) ; gabarit 4 |
| I-4 | la force (ou a⃗) liée à la vitesse, a⃗ dans le sens de v⃗ (`force-liee-a-vitesse`) | items ; bible | `pousse-pari`, `cote-pari`, `frein`, `dimension`, `q1` |
| I-5 | rôle de la masse mal compris (`masse-inertie-mal-comprise`) | items | `masse-pari` |
| I-6 | résultante mal composée, division par m·g (`resultante-mal-composee`) | items | `horizontal` |
| I-7 | masse et poids confondus (`masse-poids-confondus`) | items | **hors leçon** : liée à la chute libre (M2, §1.3) |
| I-8 | la chute libre dépend de la masse (`chute-depend-masse`) | items | **hors leçon** (M2, §1.3) |
| I-9 | relations du mouvement uniformément varié fausses, ½ oublié (`erreur-cinematique-uniforme`) | items | `accel`, `horaire` |
| I-10 | pente d'un graphe mal lue : droite affine traitée par l'origine, axe t² lu comme t (`pente-de-graphe-mal-lue`) | items | `pente-t2`, `bac-a`, `bac2-a` |
| I-11 | paire action-réaction confondue avec un équilibre (`action-reaction-meme-corps`) | items ; bible | `livre` |
| I-12 | forces réciproques inégales ou conditionnelles (`action-reaction-inegale-ou-conditionnelle`) | items | `cheval` |
| I-13 | le mouvement « dans l'absolu » (`mouvement-absolu`) | items | `referentiel` |
| I-14 | référentiel accéléré traité comme galiléen (`referentiel-toujours-galileen`) | items | `referentiel`, `q1` |
| I-15 | le vecteur vitesse réduit à un nombre (`vitesse-scalaire`) | items | **pas de leurre propre** : `vitesse` le montre tangent ; gabarit 1 (direction de v⃗) |
| I-16 | bilan incomplet ou force fictive (`bilan-forces-incorrect`) | items | `referentiel` (« une force pousse »), `bac2-b` (via +9) |
| I-17 | réaction normale toujours égale au poids (`role-normale-mal-compris`) | items ; bible | `normale` |
| I-18 | projection du poids : sin et cos inversés, signe sur un axe montant (`projection-plan-incline`) | items ; bible | `composante`, `plan-ed`, `normale`, `bac2-ed` |
| I-19 | frottement oublié ou de signe faux (`frottement-mal-traite`) | items ; bible | `horizontal`, `plan-ed`, `bac2-ed`, `bac2-b` |
| I-20 | sans frottement, l'objet accélérerait (`frottement-absent-accelere`) | items | **pas de leurre propre** ; gabarit 3 |
| I-21 | l'accélération traitée comme un nombre (formes A à E) (`acceleration-traitee-comme-un-nombre`) | items ; bible | `virage-pari` (A, B), `an-calc` (C), `nature` (D), `frein`, `rappel` ; forme E : gabarit 2 |
| +1 | Δv pris pour a (pas de division par Δt) | ajoutée : geste de lecture | `delta`, `bac-a` |
| +2 | Δt = τ au lieu de 2τ entre deux points qui encadrent | ajoutée : chronophotographie | `vitesse`, `delta` |
| +3 | centimètres non convertis | ajoutée | `vitesse` |
| +5 | au bac, commencer par la figure ou par le résultat à montrer | ajoutée (bible : « piège de copie ») | `bac` |
| +6 | masse oubliée dans l'équation aux dimensions (force et accélération confondues) | ajoutée | `dimension` |
| +7 | la réciproque cherchée dans une autre interaction | ajoutée | `livre` |
| +9 | sans force motrice, plus d'accélération (les autres forces oubliées) | ajoutée (forme de I-16) | `bac2-b` |
| +11 | v₀ prise pour a | ajoutée | `accel` |
| +12 | t² pris pour t | ajoutée | `horaire` |
| +13 | la pente de x = f(t²) divisée par 2 au lieu d'être doublée | ajoutée | `pente-t2`, `bac2-a` |
| +15 | dérivée de t² ou d'un terme en t mal faite (prérequis) | ajoutée | `sav-test` |

**Un leurre principal par pari** : `glisse-pari` I-1, `galilee` I-2, `pousse-pari` I-4, `cote-pari` I-4,
`virage-pari` I-21, `masse-pari` I-5, `cheval` I-12, `coupe-pari` I-1. Toutes les conceptions de la fiche bible
(Aristote I-1, élan I-2, force liée à la vitesse I-4, accélération-nombre I-21, action-réaction I-11, projection
I-18, frottement I-19, « réaction normale = poids » I-17, pièges de copie +5) ont un leurre. De `items.yaml` :
quinze sur vingt et une ont un leurre ; I-3, I-15, I-20 vont aux gabarits ; I-7, I-8 au chapitre suivant.

---

## 7. Au bac (B6)

**Les sujets disponibles.** `docs/sujets/pc/lois-de-newton.md` n'a qu'une entrée : 2019 N, Exercice IV, Partie I
(statut vérifié), dont la figure 2 porte une lecture « à confirmer » (§9.3 point 3). Deux entrées plus riches sont
vérifiées et converties en banque, mais restent dans le sas `docs/sujets/_incoming/` : 2024 R (`pc-spc-2024-r.md`
l. 630-762) et 2022 R (`pc-spc-2022-r.md` l. 558-668). Leurs figures ont été mesurées au pixel. **Elles portent
les deux exemples** ; 2019 N sert au gabarit 7.

**L'exemple commenté** : bac PC 2024, session de rattrapage (RS 28F), Exercice 5, « 1- Mouvement de (S) le long du
parcours AB », barème imprimé 0,5 + 0,5 + 0,5 + 0,75 = 2,25 pts. Données : g = 10 m·s⁻², α = 20°, m = 100 g ;
figure 2 : droite de V_x = 0,10 m·s⁻¹ à t = 0, pente mesurée 0,639 m·s⁻², traits tous les 0,1 s et 0,1 m·s⁻¹.
Citations mot pour mot :
- 1-1 (0,5) : « En appliquant la deuxième loi de Newton, montrer que l'expression de l'accélération $a_{x1}$ du
  mouvement de $G$ s'écrit : $a_{x1} = g.\sin\alpha - \dfrac{f}{m}$. »
- 1-2-1 (0,5) : « Déterminer graphiquement la valeur de l'accélération $a_{x1}$ de $G$. »
- 1-2-2 (0,5) : « Déduire l'intensité $f$. »
- 1-3 (0,75) : « Vérifier que la vitesse de $G$ à son arrivé au point B est $V_B \approx 0{,}8\ \text{m.s}^{-1}$
  sachant que la durée mise par le solide $(S)$ pour parcourir le trajet AB est $t_{AB} = 1{,}1\ \text{s}$. »

Déroulé :
- `bac` : le premier geste (question à bonne réponse, §4).
- `bac-ed` (D commenté) : système {(S)} ; référentiel terrestre supposé galiléen ; forces P⃗, N⃗, f⃗ (« une force de
  même direction, de sens opposé au mouvement et d'intensité constante f ») ; P⃗ + N⃗ + f⃗ = m·a⃗_G ; sur (A, i⃗₁),
  orienté vers B : m·g·sin α + 0 − f = m·a_x1 ; a_x1 = g·sin α − f/m. Barème 0,5 cité.
- `bac-a` : lecture (0 ; 0,10) et (0,5 ; 0,42) ; a_x1 = (0,42 − 0,10)/(0,5 − 0) = 0,64 m·s⁻². `apres` : 1-2-2,
  f = m·(g·sin α − a_x1) = 0,100 × (3,42 − 0,64) = 0,28 N ; 1-3, V_B = V_A + a_x1·t_AB = 0,10 + 0,64 × 1,1 =
  0,80 m·s⁻¹, « l'expression littérale avant le nombre ».

**Le second exemple, que l'élève complète** : bac PC 2022, session de rattrapage (RS 28F), Exercice 4, « Partie 1 :
Étude du mouvement d'un solide sur un plan incliné », barème imprimé de 3,25 pts (0,5 × 5 + 0,75). Données :
g = 10 m·s⁻², α = 17,5°, OA = 4 m, m = 2 kg, f = 2 N ; figure 2 : x en fonction de t², droite de l'origine au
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

L'élève choisit une ligne (`bac2-ed`), fait une lecture (`bac2-a`) et un bilan nouveau (`bac2-b`). Les `apres`
rédigent 1.2.2 (F = m·(a_1x + g·sin α) + f = 2 × (2 + 3,007) + 2 = 12,0 N), 1.2.3 (t_A² = 2·OA/a_1x = 4 s², t_A = 2 s,
V_A = a_1x·t_A = 4 m·s⁻¹) et 2.2 (t_B = V_A/4,007 = 1,0 s ; AB = ½·V_A·t_B = 2,0 m), **sans** v² − v₀² = 2·a·Δx
(§1.3).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Aucun point de barème n'est inventé : ceux-ci
sont imprimés dans les sujets.

---

## 8. Les exercices générés (`components/pilote/exercices/lois-de-newton.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque piège porte `fb` et `erreur` (id du §6), chaque
question `sujet`. **Capacités** : mêmes ids pour `pc-pc`, `pc-sm`, `pc-svt`, sauf le plan : `1.4.2.10` (PC, SM) et
`1.4.2.6` (SVT), déclarés ensemble. **Tolérances** : calcul depuis des valeurs imprimées, `tol.rel` 0,02 ; valeur
lue sur une figure, **la figure porte un quadrillage, les points utiles tombent sur des nœuds, `tol.rel` 0,12**, et
toute question calculée depuis cette lecture hérite d'une tolérance propagée (ci-dessous). **Rejet** : un piège à
moins de 2 % de la réponse (ou dans sa tolérance), une coïncidence de chiffres. **Jamais** une question ne redonne
une valeur qu'une question précédente fait trouver : pas de « Montrer que F ≈ … » ni de « Vérifier que V_B ≈ … »
après une lecture de a (les deux sujets le font ; les gabarits demandent « Calculer »).

**Niveaux du cadre** (`docs/bible/00-reussir-le-bac.md` l. 130-138) : **R** ressources, **E** démarche
expérimentale, **P** problème. Poids de tirage : PC R 50 / E 15 / P 35 ; SM 45 / 15 / 40 ; SVT 60 / 15 / 25 (réparti
également entre les gabarits d'un niveau). `niveau` du modèle : 1 application, 2 entraînement, 3 niveau bac.

| # | id | Niveau | Tirage et réponse | Capacités | Pièges (calcul) |
|---|---|---|---|---|---|
| 1 | `newton-cinematique` | R, niveau 1 | **(a)** chronophotographie à cotes imprimées : τ ∈ {20, 40, 60, 80} ms, v₀ ∈ [0,20 ; 1,0] m·s⁻¹, a ∈ ±[0,5 ; 3,0] m·s⁻² ; vᵢ = Mᵢ₋₁Mᵢ₊₁/(2τ), a = (vᵢ₊₂ − vᵢ)/(2τ) ; direction de v⃗ (tangente) parmi trois flèches. **(b)** x(t) = ½·a·t² + v₀·t + x₀ (a, v₀ entiers ou demis) : v(t), a_x, unité ; nature par le signe de a·v à un instant tiré | 1.4.1.1, 1.4.1.2, 1.4.1.3, 1.4.1.4, 1.4.1.6 | Mᵢ₋₁Mᵢ₊₁/τ (+2) ; cm non convertis (+3) ; Δv sans ÷Δt (+1) ; coefficient de t² pris pour a (I-9) ; v₀ pris pour a (+11) ; nature lue sur le signe de a seul, quel que soit v (I-21 D) ; v⃗ selon la corde ou vers le centre (I-15) |
| 2 | `newton-freinet` | R, niveau 2 | v ∈ [5 ; 30] m·s⁻¹, ρ ∈ {10, 15, 20, 25, 30, 50} m, a_T ∈ {−4 ; 0 ; +4} m·s⁻² : a_N = v²/ρ, ‖a‖ = √(a_T² + a_N²), nature ; sens de a⃗ parmi trois dessins ; vérifier [v²/ρ] | 1.4.1.3, 1.4.1.4, 1.4.1.10 | v/ρ (I-21 C) ; v²·ρ (I-21 C) ; a_T + a_N (I-21 E) ; a⃗ vers l'extérieur (I-21 B) ; a = 0 à vitesse constante (I-21 A) |
| 3 | `newton-lois` | R, niveau 1 | QCM tirés : inertie (palet, frottement supprimé), référentiel galiléen ou non (bus, manège, ascenseur à vitesse constante), paire réciproque (livre, cheval, aimants), a = F/m (F, m tirés, un rapport), [F] et homogénéité d'une expression de bac (a = F/m + g·sin β) | 1.4.1.5, 1.4.1.6, 1.4.1.7, 1.4.1.9, 1.4.1.10 | I-1 ; I-2 ; I-20 (« sans frottement, il accélère ») ; I-13 ; I-14 ; I-11 ; I-12 ; +7 ; I-5 (a = F·m, a indépendant de m) ; I-4 et +6 (dimensions) |
| 4 | `newton-horizontal` | R, niveau 2 | m ∈ [0,5 ; 5] kg, F > f, f ∈ [0,5 ; 4] N : a = (F − f)/m, N = m·g, R = √(N² + f²) ; puis F coupée : a = −f/m, durée et distance d'arrêt par le temps (v₀ tiré) | 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6) | (F + f)/m (I-19) ; (F − f)/(m·g) (I-6) ; R = N (I-19) ; R = N + f (somme de normes, I-6) ; N influençant a_x (I-3) ; a = 0 après la coupure (+9) |
| 5 | `newton-incline` | P, niveau 2 | α ∈ {10°, 15°, 17,5°, 20°, 30°}, montée ou descente, F (montée seulement) et f tirés, m : la ligne de projection à choisir, a, N, x(t) depuis le repos ou v₀, durée pour une distance, vitesse atteinte | 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6) | cos au lieu de sin (I-18) ; signe de P_x sur un axe montant (I-18) ; f ajouté (I-19) ; N = m·g (I-17) ; ½ oublié (I-9) ; t² pris pour t (+12) |
| 6 | `newton-graphe` | E, niveau 3 | **document** : v(t) (v₀ ≠ 0 une fois sur deux, forme 2024 R) ou x = f(t²) (forme 2022 R), quadrillage, deux nœuds lisibles éloignés ; a lu, puis f ou F déduite | 1.4.1.6, 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6) | v₂/t₂ par l'origine (I-10) ; Δv sans ÷Δt (+1) ; pente de x(t²) prise pour a (I-10) ; pente divisée par 2 (+13) ; signe de f (I-19) |
| 7 | `newton-probleme` | P, niveau 3 | **forme 2019 N, partie I** (descente, force motrice, sans frottement ; β, m, F tirés) : établir a_G = F/m + g·sin β (ligne à choisir), a lu sur v(t) par l'origine, F déduite, x(t) numérique, t_B pour AB tiré, V_B | 1.4.1.8, 1.4.2.10 (SVT 1.4.2.6), 1.4.1.10 | g·cos β (I-18) ; F/m − g·sin β (I-18) ; F = m·a (composante du poids oubliée, I-16) ; x = a·t² (I-9) ; t_B = 2·AB/a (racine oubliée, +12) |

**Tolérance propagée (gabarits 6 et 7).** a lu à ±12 % ; une force déduite d'une différence, f = m·(g·sin α − a)
ou F = m·(a − g·sin β), reçoit `tol.abs` = max(0,12 × |réponse| ; m × 0,12 × a) ; le tirage rejette les cas où la
différence est plus petite que m·a (l'erreur relative y serait plus que doublée). x(t), t_B, V_B calculés depuis a
lu reçoivent 0,12 (t_B : 0,06, la racine divise l'erreur par deux ; on garde 0,12 par prudence).

**Couverture (B7)** : 1.4.1.1 (1), 1.4.1.2 (1), 1.4.1.3 (1, 2), 1.4.1.4 (1, 2), 1.4.1.5 (3), 1.4.1.6 (1, 3, 6),
1.4.1.7 (3), 1.4.1.8 (4-7), 1.4.1.9 (3), 1.4.1.10 (2, 3, 7), 1.4.2.10 / 1.4.2.6 (4-7). La leçon enseigne chacune.
**Renvois de `fin`** : sans force, la vitesse se conserve, galiléen, troisième loi → 3 ; v⃗ et a⃗ sur une
chronophotographie → 1 ; virage → 2 ; plan horizontal, force coupée → 4 ; plan incliné → 5 ; lire une pente → 6 ;
sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

Table (τ = 0,060 s, v₀ = 0,50 m·s⁻¹, a = 1,5 m·s⁻²) : écart sans force v₀·τ = 0,030 m = 3,0 cm. `vitesse` :
M₃M₅ = 6,0 cm, v₄ = 0,060/0,12 = 0,50 m·s⁻¹ ; leurres 0,060/0,060 = 1,0 ; 6,0/0,12 = 50 (cm non convertis).
`pousse-pari` : a·τ² = 1,5 × 0,0036 = 0,0054 m = 0,54 cm ; écarts dₙ = 3,0 + 0,54·(n − ½) : 3,27 ; 3,81 ; 4,35 ;
4,89 ; 5,43 ; 5,97 cm. `cote-pari` : x = 0,50·t, y = 0,75·t² ; à 8τ = 0,48 s, x = 24 cm, y = 17,3 cm. `delta` :
Δv = a·2τ = 1,5 × 0,12 = 0,18 m·s⁻¹ (exact par différences centrées, le mouvement étant du second degré) ;
a = 0,18/0,12 = 1,5 ; leurres 0,18 (Δv) et 0,18/0,060 = 3,0. `frein` : dₙ = 3,0 − 0,54·(n − ½) : 2,73 ; 2,19 ; 1,65 ;
1,11 ; 0,57 cm ; arrêt à t = 0,50/1,5 = 0,333 s = 5,6 τ (on montre cinq intervalles). `accel` : x = −0,75·t² +
0,50·t, v = −1,5·t + 0,50, a_x = −1,5 ; leurres −0,75 (coefficient) et 0,50 (v₀).

Virage (R = 25 m) : a_N = 20²/25 = 16 m·s⁻² ; à 10 m·s⁻¹ : 100/25 = 4,0 ; leurres 8,0 (∝ v), 16 (inchangée).
`nature` : ‖a‖ = √(16² + 4,0²) = √272 = 16,49 → 16,5 m·s⁻² ; a⃗·v⃗ = −4,0 × 20 = −80 m²·s⁻³.

Banc : a = 0,75/0,50 = 1,5 ; masse doublée : 0,75/1,0 = 0,75 ; leurres 3,0 et 1,5. Curseurs : a de 0,25/1,0 = 0,25
à 1,0/0,25 = 4,0 m·s⁻² ; à t = 2 s, v ≤ 8,0 m·s⁻¹ (axe v de 0 à 8, ou adapté).

`horizontal` : (8,0 − 3,0)/2,0 = 2,5 ; leurres (8,0 + 3,0)/2,0 = 5,5 ; 5,0/20 = 0,25 ; N = 2,0 × 10 = 20 N.
`coupe-pari` : a = −3,0/2,0 = −1,5 ; arrêt en 3,0/1,5 = 2,0 s, distance ½ × 3,0 × 2,0 = 3,0 m ; τ = 0,20 s : premier
écart 3,0 × 0,20 − ½ × 1,5 × 0,04 = 0,57 m, chaque écart diminue de 1,5 × 0,04 = 0,06 m.

Plan (α = 30°, m = 0,50 kg, f = 1,0 N) : g·sin α = 5,0 ; f/m = 2,0 ; a = 3,0 ; leurres g·cos α − f/m = 8,660 − 2,0 =
6,66 → 6,7 ; g·sin α + f/m = 7,0. N = 0,50 × 10 × 0,8660 = 4,33 → 4,3 N ; leurres m·g = 5,0, m·g·sin α = 2,5 ;
R = √(4,33² + 1,0²) = √19,75 = 4,44 → 4,4 N. `horaire` : 1,5·t² = 6,0 → t = 2,0 s ; leurres 3,0·t² = 6,0 → t = √2 =
1,41 → 1,4 s ; t² = 4,0 lu comme t ; v = 3,0 × 2,0 = 6,0 m·s⁻¹. `pente-t2` : 3,0/4,0 = 0,75 ; a = 1,5 ; leurres 0,75
et 0,375 (affiché 0,38).

2024 R : sin 20° = 0,3420, g·sin α = 3,420 ; a = (0,42 − 0,10)/0,5 = 0,64 ; leurres 0,42/0,5 = 0,84 et
0,42 − 0,10 = 0,32 ; f = 0,100 × (3,420 − 0,64) = 0,278 → 0,28 N ; V_B = 0,10 + 0,64 × 1,1 = 0,804 → 0,80 m·s⁻¹.
2022 R : sin 17,5° = 0,3007, g·sin α = 3,007 ; pente 4/4 = 1, a_1x = 2 ; leurres 1 et 0,5 ; F = 2 × 5,007 + 2 =
12,01 N ; t_A = √(2 × 4/2) = 2 s, V_A = 4 m·s⁻¹ ; a_2x = −(2/2 + 3,007) = −4,007 → −4,0 ; leurres −3,0
(−g·sin α) et 0 ; t_B = 4/4,007 = 0,998 s ; AB = ½ × 4 × 0,998 = 2,0 m. **Aucun leurre ne coïncide avec une
réponse** (6,7 et 7,0 sont à 4 % l'un de l'autre, tous deux loin de 3,0).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `galilee` (pari, B8) | **Affiché** : Galilée raisonne sur une bille qui roule sans frottement d'un plan incliné à un autre ; elle remonte presque à sa hauteur de départ, quelle que soit la pente ; sur un plan horizontal, elle ne s'arrêterait plus. **Non affiché** : le titre de l'œuvre, l'année, la gouttière de 12 coudées | [Wikipédia, *Two New Sciences*](https://en.wikipedia.org/wiki/Two_New_Sciences) (1638 ; la bille et la gouttière) ; [Wolfram Demonstrations, « Galileo's Thought Experiment on Inertia »](https://www.wolframcloud.com/objects/demonstrations/GalileosThoughtExperimentOnInertia-source.nb) ; réserve savante : P. Palmieri, [« Spuntar lo scoglio »](https://sites.pitt.edu/~pap7/Spuntar%20lo%20scoglio.pdf) (la reconstruction courante serait « une caricature ») | [S] : texte de Galilée non lu |
| 2. `cheval` (pari, B8) | **Affiché** : « Newton, 1687 » ; dans ses *Principia*, un cheval tire une pierre attachée à une corde : « le cheval sera également tiré en arrière vers la pierre » (traduction française de la leçon) | Newton, *Principia*, Lois du mouvement, loi III et son explication, traduction anglaise d'A. Motte, éd. 1846, [Wikisource](https://en.wikisource.org/wiki/The_Mathematical_Principles_of_Natural_Philosophy_(1846)/Axioms,_or_Laws_of_Motion) (lu le 2026-12-06 : « If a horse draws a stone tied to a rope, the horse (if I may so say) will be equally drawn back towards the stone ») ; année 1687 : [Wikipédia, *Inertia*](https://en.wikipedia.org/wiki/Inertia) | [V] pour la phrase (traduction lue ; latin non lu) ; [S] pour l'année |
| 3. fiche `inertie` (sans pari) | Loi I : « Every body perseveres in its state of rest, or of uniform motion in a right line, unless it is compelled to change that state by forces impressed thereon » ; à afficher en français, traduction de la leçon | même page Wikisource | [V] (traduction) |

[L] (légende) : aucune. Halley et l'origine des *Principia* (bible M1, ①, [V]) : non utilisés, faute de pari ; la
phrase de la bible sur « deux mille ans » d'Aristote (②, « à vérifier ») : non affichée.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Galilée** : l'œuvre exacte (*Dialogue*, 1632, ou *Discours*, 1638) et le passage des deux plans ; aucun texte de
   Galilée lu. Le pari ne cite ni titre ni année.
2. **Newton** : la traduction française est la nôtre, faite depuis l'anglais de Motte ; le latin de 1687 n'a pas
   été lu. Une traduction française publiée (Émilie du Châtelet) serait préférable si elle est trouvée.
3. **2019 N, figure 2** : la transcription lit « V_G ≈ 9,5 m.s⁻¹ vers t ≈ 2 s (lecture d'échelle à confirmer) » ;
   `bank.yaml` (l. 198-213) retient 9 m·s⁻¹ (a_G = 4,5, d'où t_B = 4,0 s exactement). Non tranché sur le scan : la
   figure de 2019 n'est pas redessinée dans la leçon ; le gabarit 7 tire ses propres valeurs.
4. **Les entrées 2022 R et 2024 R sont dans `_incoming/`** (vérifiées, converties en banque), pas dans
   `docs/sujets/pc/lois-de-newton.md`. Les promouvoir avant la mise en ligne, ou citer le sas tel quel ?
5. **Placement au calendrier** : fin janvier-février [DÉDUIT] (`10-premier-semestre.md` §4 b2).
6. **SVT** : cadre [NC] « Sciences agronomiques » ; le sujet SVT R 2026 cité par la bible n'est pas transcrit.
7. **Primitives** : la leçon obtient v(t) et x(t) comme « fonctions dont la dérivée est … ». En SM, les primitives
   seraient au second semestre ([SEC] ALLO, `10-premier-semestre.md` §2.1) ; la formulation ne demande que la
   dérivée, à confirmer par un enseignant.
8. **v² − v₀² = 2·a·Δx** : enseignée dans ce chapitre par les professeurs, ou au chapitre de la chute ? Non sourcé.
9. **Notation N⃗ ou R⃗_N** pour la composante normale, et sens des flèches dans les figures 2022 R et 2024 R : à
   relire sur les scans avant de dessiner `sujet:'22r'` et `sujet:'24r'`.
10. **Le rayon du tremplin** : le sujet 2019 ne le donne pas ; R = 25 m est une valeur de la leçon. La scène ne doit
    jamais l'attribuer au sujet.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La scène nouvelle `mobile`** (cinq jeux : `table`, `piste`, `plan`, `rampes`, `paire`). Sans elle, ni la
   figure-clé ni le virage. Un seul type, ou deux (`table` seule nouvelle, le reste en dessins fixes) ?
2. **La figure-clé en chronophotographie** (table à coussin d'air, forme du TP de l'annexe) plutôt que le tremplin
   de l'ancienne leçon (bible M1, « figure-clé : la scène tremplin ») : le pari central (`cote-pari`) sépare le sens
   de la force et celui de la vitesse, ce que le tremplin ne fait pas ; le tremplin reste, en partie 4.
3. **Valeurs** : τ = 60 ms, v₀ = 0,50 m·s⁻¹, a = 1,5 m·s⁻² (table) ; R = 25 m, v = 20 m·s⁻¹ (virage, nombres ronds,
   et non R = 20 m, v = 18 m·s⁻¹ de l'ancienne scène : 4,05 m·s⁻² au lieu de 4,0) ; α = 30°, m = 0,50 kg,
   f = 1,0 N (plan).
4. **Les exemples du bac pris dans le sas** (2024 R commenté, 2022 R complété) plutôt que 2019 N, seule entrée du
   fichier de la notion, dont la lecture de figure n'est pas tranchée.
5. **v² − v₀² = 2·a·Δx hors leçon** (§1.3), et le MRUV seulement comme outil. D'accord ?
6. **Graphie** « base de Freinet » à l'écran, « Frenet » dans la fiche seulement (comme `spec-scene-tremplin.md`).
7. **Le plan horizontal et incliné** (`1.4.2.10`, chapitre « Applications » du cadre) dans cette leçon, comme le
   veulent `notions_app` et la bible. Le chapitre suivant ne le refait pas.
8. **I-3, I-15, I-20 sans leurre dans la leçon** (gabarits 3, 1, 4) ; I-7 et I-8 laissés au chapitre de la chute.
9. **Route et fichiers** : `/pilote/lois-de-newton`, fichiers `lois-de-newton-*.js`.

---

## 11. Défauts des plans précédents : comment ce plan les tient

D'après `rlc-libre.md` §12 et `.claude/skills/lecon-pilote/SKILL.md` §2. À relire étape par étape pendant
l'écriture, pas seulement ici.

- **La réponse lisible avant la question** : chaque ligne du §4 liste ce qui est à l'écran. Points sensibles déjà
  traités : `normale` cache les composantes étiquetées de `composante` ; `bac-a` n'affiche ni 1-2-2 ni 1-3 (1-3
  redonne a) ; `bac2-a` n'affiche pas 1.2.2 (« F ≈ 12 N » redonne a) ; `pente-t2` porte sur un autre solide que
  `horaire` ; `delta` n'écrit aucune accélération ; `an-calc` cache la flèche a⃗ ; la force n'a pas de valeur en
  partie 3 ; le mot « galiléen » ne paraît qu'après `referentiel`.
- **Le pari dont la figure tranche** : `cote-pari` montre la force et la vitesse initiale, pas les Δv⃗ ;
  `virage-pari` ne montre ni base ni a⃗ ; `masse-pari` ne trace pas la seconde droite.
- **Les options** : même forme partout (toutes chiffrées, ou toutes des phrases de même longueur ; si une porte une
  justification, toutes en portent) ; aucune option ne dit son erreur ; aucun oui / non.
- **Les étiquettes B5** : chaque leurre du §4 porte un id du §6, et le §6 renvoie à l'étape. Les ids sont ceux
  d'`items.yaml` (slugs donnés), pas des noms inventés.
- **Les nombres** : tous recalculés par `lois-de-newton-outils.js` ; texte, figure et corrigé affichent le même
  arrondi (0,375 s'affiche 0,38 partout).
- **Le mouvement** : les points de chronophotographie paraissent dans l'ordre du temps ; une étiquette (« Δv⃗ »,
  « a_N = 16 m·s⁻² ») après ce qu'elle nomme ; au freinage, la scène s'arrête avant le demi-tour.
- **Le bac** : citations copiées depuis `docs/sujets/`, barèmes imprimés seulement, aucune phrase sur « le
  correcteur ».
- **Les formules à 390 px** : §3.3 ; l'auteur passe `pilotes-parcours --ecran 390x844` et regarde les captures des
  étapes à formule (`virage-pari`, `plan-ed`, `bac2-ed`).
