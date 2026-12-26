# Spec v3 : la particule chargée dans un champ uniforme (`pc/particule-chargee`)

> Plan d'auteur pour `/pilote/particule-chargee` (fichiers `particule-chargee-*.js`, exercices
> `exercices/particule-chargee.js`), suite de `/pilote/mouvement-plan` (son plan, §1.5, en donnait le squelette). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md) ; briques : [`08-kit-de-lecon.md`](../08-kit-de-lecon.md). Fiche :
> bible M4 (`docs/bible/02-physique.md` l. 1290-1361). Leçon minée, non portée : `content/pc/chute-mouvements-plans/`
> (`lesson.md` R6, `items.yaml` l. 52, 430-470, 1095-1167, `media/champ-magnetique.json`).
>
> **39 étapes** (26 en parcours PC), 1 manipulation, 7 gabarits. Troisième version, 2026-12-24 : la révision du 22 décembre a été
> relue avant l'écriture. Ce que la relecture a changé est au §9.
>
> **Les trois points ouverts sont fermés** (§6, §8) : 2016 N est transcrit et contrôlé sur le PDF ; deux sujets SM réels portent
> sur le champ électrique (2016 R et 2021 N) ; la déflexion magnétique est une distance sur l'écran.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| SM (`pc-sm.yaml`, p. 11) | PC (`pc-pc.yaml`, p. 11) | Libellé | Étapes |
|---|---|---|---|
| `1.4.2.13` (l. 304) | absent | « Connaitre et exploiter les relations F⃗ = qE⃗ et E = U / d . » | 4, 5, 32, 34, 35 |
| `1.4.2.14` (l. 305) | absent | « Appliquer la deuxième loi de Newton dans le cas d'une particule chargée pour : * établir les équations différentielles du mouvement. * établir les équations horaires du mouvement et les exploiter. * trouver l'équation de la trajectoire et l'exploiter pour calculer la déflexion électrostatique. » | 6 à 11, 32, 34, 35, 38 |
| `1.4.2.15` (l. 306) | `1.4.2.13` (l. 291) | « Connaître les caractéristiques de la force de Lorentz et la règle pour déterminer son sens. » | 12 à 15, 21, 23, 28, 29, 33, 36 |
| `1.4.2.16` (l. 307) | `1.4.2.14` (l. 292) | « Appliquer la deuxième loi de Newton dans le cas d'une particule chargée se trouvant dans un champ magnétique uniforme, avec B⃗ perpendiculaire à v⃗0 pour : * déterminer la nature du mouvement. * calculer la déflexion magnétique. » | 16 à 20, 22, 24 à 26, 30, 31, 37 |

Annexe SM p. 23 (l. 531) : « mouvement d'une particule chargée dans un champ électrique uniforme. - mouvement d'une
particule chargée dans un champ magnétique uniforme. »

**Outil** : `1.4.1.4` (p. 10, `pc-pc.yaml` l. 268, `pc-sm.yaml` l. 281), « Exploiter le produit a⃗.v⃗ pour déterminer la nature
du mouvement (accéléré - retardé). » C'est l'argument du cadre pour « uniforme » : a⃗·v⃗ = 0 dans B⃗, a⃗·v⃗ > 0 dans E⃗.

- **Le champ magnétique est commun à PC et SM ; le champ électrique est SM seulement** (`pc-sm.yaml` l. 596,
  `pc-pc.yaml` l. 584). La leçon n'est donc pas « SM » en entier.
- **SVT : cette leçon n'existe pas**, gabarits compris. `pc-svt.yaml` l. 421 range la force de Lorentz et la particule chargée
  dans ce que ce cadre n'a pas ; ce document est celui des « Sciences agronomiques », son emploi pour la SVT est [NC] (l. 417).
- **Les identifiants se croisent** : `1.4.2.13` est F⃗ = qE⃗ en SM et la force de Lorentz en PC. Chaque gabarit porte un objet
  `capacites` par filière, jamais une liste commune.
- **Bandeau**, formule entière de `mouvement-plan.md` §1.5 : « Programme SM seulement, hors examen PC (pour aller plus
  loin) », bouton « Passer à la suite ». Il couvre les étapes 4 à 11 (vers l'étape 12), les étapes 32 à 35 (vers l'étape 36)
  et l'étape 38. Les étapes 2 et 27 montrent un couloir électrique aux PC : une ligne « Le couloir électrique est hors examen
  PC. » Rien n'est masqué (ADR 0052, point 4). Parcours PC : 26 étapes.

### 1.2 Hors cadre de cette leçon, et pourquoi
Chaque frontière cite le cadre, ou porte **[DÉDUIT]** quand elle vient d'un silence.
- B⃗ non perpendiculaire à v⃗₀ (hélice) : exclu par le libellé, « avec B⃗ perpendiculaire à v⃗0 ».
- E⃗ et B⃗ superposés : le cadre ne les nomme pas, mais **le sujet SM 2016 R les a posés** (questions 2-1 et 2-2 : les deux forces se
  compensent). La leçon les montre une fois, dans ce sujet (étape 33), sans en faire une partie.
- Cyclotron, spectromètre de masse [DÉDUIT] : possibles comme habillage d'un sujet, jamais comme savoir exigé.
- Énergie potentielle électrostatique [DÉDUIT] ; acquis de 1ère Bac SM [SEC] (bible l. 1317).
- Vitesses relativistes [DÉDUIT]. `1.4.1.6` demande le « domaine de validité » de la deuxième loi : l'énigme dit une fois « v₀ est
  très inférieure à la vitesse de la lumière », les gabarits plafonnent v₀ à 3·10⁷ m·s⁻¹.
- Le travail nul de la force de Lorentz n'est pas nommé par ces capacités [DÉDUIT] : la leçon passe par a⃗·v⃗ = 0 et dv/dt = 0 ;
  « ne travaille pas » reste dans une fiche.

**Une restriction que le cadre ne fait pas** : `1.4.2.14` ne dit rien de la direction de v⃗₀. La leçon développe v⃗₀ parallèle aux
plaques ; le cas v⃗₀ le long de E⃗, ou départ sans vitesse, tient en une ligne à l'étape 7 et une variante du gabarit 2. Le cas v⃗₀
oblique est tombé au bac SM (2021 N) : c'est l'étape 35, et une autre variante du gabarit 2.

### 1.3 Ce que l'élève sait déjà
De `lois-de-newton` : ΣF⃗ = m·a⃗_G et la méthode ; la **base de Freinet** (orthographe du cadre), a_T = dv/dt, a_N = v²/ρ,
a⃗ vers le centre du virage à vitesse constante (`virage-pari`, `an-calc`). De `mouvement-plan` : une force constante ne
change la vitesse que dans sa direction ; équations différentielles puis horaires ; éliminer t ; y = −g·x²/(2·v₀²·cos²α) +
x·tan α. Notations reprises : v⃗₀, (O, i⃗, j⃗), v_x, v_y, « m·s⁻¹ » hors citations. En PC, champ électrostatique et E = U/d ne
sont pas des acquis (bible M4 : 1ère Bac SM seulement, [SEC]) : l'énigme n'emploie ni E, ni qE⃗. Le produit vectoriel est
rappelé dans une fiche `[[produit-vectoriel]]` ouverte depuis l'étape 13.

## 2. L'énigme et la chaîne des idées

**L'énigme (`couloirs-pari`).** Le même électron (v₀ = 1,0·10⁷ m·s⁻¹) traverse deux couloirs de 8,0 cm. Dans le premier, électrique,
la force est constante, comme le poids d'un projectile. Dans le second, magnétique (0,50 mT), on ne dit encore rien. À l'entrée,
**la force a la même valeur dans les deux, 8,0·10⁻¹⁶ N**. Les traces se ressemblent : 2,8 et 3,3 cm d'écart, 35° et 45° de
déviation. Pourtant l'électron sort du premier à 1,22·10⁷ (22 % de plus) et du second à 1,00·10⁷ exactement. **Question
ouverte : une force agit tout le long du second couloir ; pourquoi la vitesse n'y gagne-t-elle rien ?**

À l'écran, avant le pari : **les plaques sont sans signe, et les traces s'arrêtent au bord des couloirs**, sinon l'énigme donne
les réponses des étapes 4, 9 et 24. (Couloir électrique : U = 400 V, d = 8,0 cm, non affichés ; l'électron entre au milieu et
sort, 2,8 < 4,0 cm.) Les parties 3 et 4 prennent d'autres plaques, plus serrées (d = 4,0 cm), et v₀ = 2,0·10⁷ m·s⁻¹ : le dire.

**Le fil : « ce que fait une force dépend de son angle avec la vitesse. »**

1. L'énigme → 2. le poids est négligeable → 3. [SM] F⃗ = qE⃗ : le signe de q choisit le côté → 4. E = U/d → 5. force constante :
c'est un projectile, |q|E/m à la place de g → 6. une parabole → 7. sort-il des plaques ? → 8. après : plus de force, une
droite → 9. la déflexion sur l'écran, en 1/v₀² → 10. la force magnétique n'existe que si la charge bouge → 11. elle est
perpendiculaire à v⃗ et à B⃗ : F⃗ = q·v⃗ ∧ B⃗ → 12. son sens pour q > 0 → 13. le signe de q le retourne → 14. la trace tourne, F⃗
tourne avec elle → 15. aucune composante tangentielle : dv/dt = 0 → 16. B doublé, rayon moitié → 17. a_N = v₀²/ρ : ρ constant,
un cercle, R = m·v₀/(|q|·B) → **pause, rappel** → 18. deux ions : c'est m/|q| qui compte → 19. à l'envers : de la trace au signe
de q → 20. hors du champ, une droite → 21. sin θ = ℓ/R → 22. la déflexion → 23. retour → 24. le bac.

**Le retour.** Dans E⃗, la force garde sa direction : dès que l'électron est dévié, elle a une composante le long de v⃗, a⃗·v⃗ > 0, la
vitesse grandit. Dans B⃗, la force tourne avec v⃗ et lui reste perpendiculaire : a⃗·v⃗ = 0. Phrase forte : « La force magnétique
fait tourner la vitesse ; elle n'en change pas la valeur. » Une phrase dit pourquoi Thomson a mesuré les deux déviations : à
elles deux, elles donnent v₀ et m/|q|.

## 3. La figure-clé : les deux couloirs

Scène `mobile` copiée de `mouvement-plan-scenes-a.js`, **un jeu nouveau `couloirs`** (dessin plan ; ⊗ et ⊙ pour B⃗ ; un encart
fixe « vu de biais » à `lorentz`). Décors : `double`, `plaques` (plaques, signes, E⃗, écran), `cercle`, `couloir-b`, `trace`, `16n`.
`quiz` et `end` tels quels. La scène 3D existante (`champ-magnetique.json`) n'est pas dans le kit des pilotes : non reprise
(§8). v⃗ et F⃗ ont chacun leur échelle, graduée en coin. Un paramètre `vit` affiche la valeur de la vitesse.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `couloirs-pari` | deux couloirs sans signe, un électron à chaque entrée ; `reveal` : les traces jusqu'au bord, puis les deux vitesses de sortie |
| 2 | `thomson-pari` | seul le couloir électrique reste, avec ses signes ; `reveal` : le faisceau s'incurve vers la plaque + |
| 3 | `analogie` | F⃗ dessinée en quatre points : quatre flèches identiques |
| 4 | `trajectoire-e` | la parabole continue, tracée sur les points |
| 5 | `apres-plaques` | `reveal` : le segment droit jusqu'à l'écran |
| 6 | `deflexion` | la droite prolongée en arrière (pointillé) jusqu'au milieu des plaques ; cote D |
| 7 | `immobile-pari` | seul le champ magnétique (⊗), une charge au repos ; `reveal` : rien ne bouge |
| 8 | `sens-main` | une charge positive arrive ; `reveal` : F⃗ |
| 9 | `sens-electron` | l'électron à la même place ; `reveal` : l'ancienne F⃗ en pointillé, la nouvelle opposée |
| 10 | `tourne-pari` | un quart de tour ; `reveal` : F⃗ en quatre points, quatre flèches qui ont tourné avec v⃗ |
| 11 | `tangente` | la trace se referme en cercle |
| 12 | `champ-double` | l'ancien cercle en pointillé ; `reveal` : le nouveau, deux fois plus petit |
| 13 | `rayon` | le centre et un rayon |
| 14 | `lire-trace` | une trace seule, sans particule nommée ; `reveal` : F⃗ puis v⃗ ∧ B⃗ |
| 15 | `sortie-b` | le champ limité à un couloir ; `reveal` : la droite de sortie |
| 16 | `retour` | les deux couloirs allongés et élargis (aucune plaque heurtée) ; `reveal` : la parabole s'éloigne, le demi-cercle revient |

**Ses quatre paris** : `couloirs-pari` (1), `tourne-pari` (10, l'idée centrale), `champ-double` (12), `retour` (16). Le changement 10
répond au 3 : même dessin, flèches fixes contre flèches qui tournent.

## 4. Les étapes

**P** pari de prédiction ; **Q** question (une bonne réponse, indice, second essai) ; **V** « Vérifie » ; **D** dérivation ;
**M** manipulation. ✓ juste ; ✗ leurre → conception du §5. Options nues, sans justification (A5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-test` V | Un mobile, v = 6,0 m·s⁻¹ constante, virage de rayon 4,0 m. « a_N = ? » | ✓ 9,0 m·s⁻² · ✗ 1,5 m·s⁻² (+6) · ✗ 0 m·s⁻² (+7) |
| | **1. L'énigme** | | |
| 2 | `couloirs-pari` P | Les deux couloirs, v₀, la valeur commune de F à l'entrée, « dans le premier, la force est constante, comme un poids » ; sorties cachées. « L'électron sort plus vite… » | ✗ « des deux couloirs » (L-a) · « d'un seul couloir » · ✗ « d'aucun des deux » (+19, il ne ferait que tourner). `apres` : les deux valeurs et lequel, sans la raison |
| | **2. Le poids** | | |
| 3 | `poids` Q | m = 9,11·10⁻³¹ kg, F = 8,0·10⁻¹⁶ N, g = 10 m·s⁻². « Le poids, comparé à F, est… » | ✓ « environ 10¹⁴ fois plus petit » · ✗ « environ 10¹⁴ fois plus grand » (+4) · ✗ « du même ordre » (+4). `apres` : on le néglige, et on l'écrit dans la copie |
| | **3. Entre les plaques [SM]** | | |
| 4 | `thomson-pari` P, histoire | 1897. Des rayons passent entre deux plaques chargées ; Thomson les pense formés de charges négatives. « La force est dirigée… » | « vers la plaque + » · ✗ « vers la plaque − » (+1) · ✗ « vers la sortie, dans le sens de v⃗ » (+2). `apres` : F⃗ = qE⃗ ; E⃗ va de + vers − ; q < 0 : F⃗ opposée à E⃗ |
| 5 | `e-u-d` Q | U = 200 V, d = 4,0 cm. « E = ? » | ✓ 5,0·10³ V·m⁻¹ · ✗ 8,0 V·m⁻¹ (E-1, U·d) · ✗ 50 V·m⁻¹ (+3) |
| 6 | `analogie` D, Q | Système {électron}, référentiel terrestre supposé galiléen, une seule force ; j⃗ choisi dans le sens de F⃗. « Les équations différentielles : » | ✓ dv_x/dt = 0 ; dv_y/dt = \|q\|·E/m · ✗ dv_x/dt = \|q\|·E/m ; dv_y/dt = 0 (+5) · ✗ dv_x/dt = 0 ; dv_y/dt = \|q\|·E (E-2). `apres` : contrairement à g, \|q\|·E/m dépend de la particule |
| 7 | `trajectoire-e` D, Q | v⃗₀ parallèle aux plaques, départ en O. Lignes 1 à 3 : x = v₀·t ; y = ½·(\|q\|E/m)·t² ; t = x/v₀. « On remplace : » | ✓ y = \|q\|E·x²/(2·m·v₀²) · ✗ \|q\|E·x²/(2·m·v₀) (carré perdu) · ✗ \|q\|E·x²/(m·v₀²) (½ oublié). `apres` : une parabole. Si v⃗₀ est nulle ou le long de E⃗, les mêmes équations donnent une droite |
| 8 | `sortie` Q | ℓ = 8,0 cm, d = 4,0 cm ; y(ℓ) = 7,0 mm affiché ; entrée au milieu. « L'électron sort des plaques si… » | ✓ y(ℓ) < d/2 · ✗ y(ℓ) < d (+8) · ✗ y(ℓ) < ℓ (+8). `apres` : 7,0 mm < 20 mm, il sort |
| | **4. Jusqu'à l'écran [SM]** | | |
| 9 | `apres-plaques` P | L'électron au bord des plaques. « Ensuite, il… » | « va tout droit, dans la direction de sortie » · ✗ « continue sur la parabole » (L-d) · ✗ « reprend la direction de v⃗₀ » (+9) |
| 10 | `deflexion` D, Q | Lignes : tan θ = v_y/v₀ = \|q\|Eℓ/(m·v₀²) ; la droite de sortie passe par le milieu des plaques (admis après calcul de y(ℓ)/tan θ = ℓ/2) ; écran à L du milieu. « D = ? » | ✓ L·tan θ · ✗ ℓ·tan θ (+10) · ✗ L/tan θ (+10). `apres` : D = \|q\|·U·ℓ·L/(m·d·v₀²) = 5,3 cm pour L = 30 cm |
| 11 | `double-vitesse` Q | U ramenée à 50 V : D = 1,3 cm pour v₀ = 2,0·10⁷. « On divise v₀ par deux. La déflexion est… » | ✗ « deux fois plus grande » (+11) · ✓ « quatre fois plus grande » · ✗ « quatre fois plus petite » (+11). `apres` : D = 5,3 cm, l'électron passe encore entre les plaques ; U doublée, D doublée |
| | **5. La force magnétique [PC, SM]** | Une phrase : « Reste la question : dans le second couloir, pourquoi la vitesse ne gagne-t-elle rien ? » | |
| 12 | `immobile-pari` P | « Un aimant pousse un fil parcouru par un courant. Un courant, ce sont des charges en mouvement. » B⃗ uniforme (⊗), un électron posé sans vitesse. « Il… » | « reste immobile » · ✗ « part en ligne droite » (+12) · ✗ « se met à tourner » (+12) |
| 13 | `lorentz` P | Vue de biais : v⃗ et B⃗ seuls (F⃗ paraît à la révélation : dessinée avant, elle donnait la réponse). « F⃗ est… » | « perpendiculaire à v⃗ et à B⃗ » · ✗ « dans la direction de B⃗ » (+13) · ✗ « dans la direction de v⃗ » (L-a). `apres` : on la note F⃗ = q·v⃗ ∧ B⃗, la force de Lorentz ; fiche `[[produit-vectoriel]]` |
| 14 | `sens-main` Q | B⃗ ⊗, une charge **positive** vers la droite ; la règle de la main pour v⃗ ∧ B⃗. « F⃗ est… » | ✓ « vers le haut » · ✗ « vers le bas » (+20, main retournée) · ✗ « vers l'arrière de la figure » (+13). `apres` : l'intensité, quand v⃗ ⊥ B⃗, est F = \|q\|·v·B |
| 15 | `sens-electron` Q | Même figure, un électron. « F⃗ est… » | ✓ « vers le bas » · ✗ « vers le haut » (L-b) · ✗ « vers la gauche » (L-a, la charge négative serait freinée). `apres` : v⃗ ∧ B⃗ n'a pas changé, q < 0 retourne F⃗ |
| | **6. Le cercle** | | |
| 16 | `tourne-pari` P | L'électron a tourné d'un quart de tour, v⃗ dessinée, F⃗ d'entrée en pointillé. « Ici, F⃗… » | « a tourné aussi » · ✗ « a gardé sa direction » (L-e, le projectile) · ✗ « s'est annulée » (+7) |
| 17 | `tangente` D, Q | Lignes : ΣF⃗ = F⃗ = m·a⃗ ; F⃗ ⊥ v⃗. « Sur la tangente : » | ✓ m·dv/dt = 0 · ✗ m·dv/dt = \|q\|·v·B (L-a) · ✗ m·v²/ρ = 0 (+7). `apres` : a⃗·v⃗ = 0, v = v₀, mouvement uniforme ; la raison de l'énigme. La trace se referme |
| 18 | `champ-double` P | B = 2,0 mT, R = 5,7 cm, en pointillé. « À 4,0 mT, la force est deux fois plus grande. Le cercle est… » | ✗ « deux fois plus grand » (L-c) · « deux fois plus petit » · ✗ « de même rayon » (L-c) |
| 19 | `rayon` D, Q | Lignes : F⃗ ⊥ B⃗ et v⃗₀ ⊥ B⃗, la particule reste dans le plan perpendiculaire à B⃗ ; m·v₀²/ρ = \|q\|·v₀·B. « ρ = ? » | ✓ m·v₀/(\|q\|·B) · ✗ \|q\|·B/(m·v₀) (L-c) · ✗ m·v₀²/(\|q\|·B) (+15). `apres` : m, v₀, \|q\|, B constants, donc ρ = R constant : circulaire uniforme |
| 20 | `cercle` M | curseurs B, v₀, signe de q. « Fais passer l'ion par la cible, puis par la cible de l'autre côté. » `need` : les deux cibles | `fort` : « Le signe de q choisit le côté ; m·v₀/(\|q\|·B) choisit la taille. » |
| 21 | `rappel` V, **pause** | « Mi-parcours : une pause, puis un rappel. » B⃗ ⊗. Un proton remplace l'électron et entre deux fois plus vite. « À l'entrée, F⃗ est… » | ✓ « vers le haut, deux fois plus grande » · ✗ « vers le bas, deux fois plus grande » (L-b) · ✗ « vers le haut, de même valeur » (+14 : v oublié) |
| 22 | `deux-ions` Q | Deux ions, même v⃗₀, même B⃗ : (m ; e) et (2m ; 2e). « Le rayon du second est… » | ✓ « le même » · ✗ « deux fois plus grand » (+16) · ✗ « quatre fois plus grand » (+16) |
| 23 | `lire-trace` Q | Une trace entre vers la droite et se courbe vers le haut ; B⃗ ⊙. « La charge est… » | ✓ « négative » · ✗ « positive » (L-b) · ✗ « nulle » (+21). `apres`, trois lignes : F⃗ du côté du virage, vers le haut ; v⃗ ∧ B⃗ vers le bas ; sens opposés, q < 0. Même méthode pour trouver B⃗ quand q est connue |
| | **7. La déflexion magnétique** | | |
| 24 | `sortie-b` P | Couloir de champ de largeur ℓ ; en SM, « comme après les plaques ? ». « À la sortie, l'électron… » | ✗ « continue sur le cercle » (L-d) · « va tout droit, dévié » · ✗ « reprend la direction de v⃗₀ » (+9) |
| 25 | `deflexion-b` D, Q | Le centre C, les rayons d'entrée et de sortie. Ligne : v⃗ est perpendiculaire au rayon à l'entrée et à la sortie, donc l'angle en C est l'angle θ dont v⃗ a tourné. « Dans le triangle : » | ✓ sin θ = ℓ/R · ✗ cos θ = ℓ/R (+10) · ✗ sin θ = R/ℓ (+10). `apres` : le couloir de l'énigme, ℓ = 8,0 cm, R = 11,4 cm, θ = 45° |
| 26 | `ecran-b` D, Q | Écran à L = 30 cm du milieu du couloir ; pour un petit angle, la droite de sortie passe presque par ce milieu (dessiné ici, sans renvoi à l'étape 10). « La distance D sur l'écran : » | ✓ L·tan θ · ✗ ℓ·tan θ (+10) · ✗ L/tan θ (+10). `apres` : θ petit, tan θ ≈ sin θ, D ≈ L·ℓ/R = \|q\|·B·ℓ·L/(m·v₀) = 5,3 cm. C'est la **déflexion magnétique** (§8 point 3). Jamais L·sin θ en leurre : c'est l'approximation même que la suite retient |
| | **8. Retour** | | |
| 27 | `retour` P | Les deux couloirs de l'énigme. « On les allonge. Lequel ramène l'électron vers l'entrée ? » | « le magnétique » · ✗ « l'électrique » (E-3) · ✗ « les deux » (E-3). `apres` : le retour du §2 |
| | **9. Au bac** (§6) | | |
| 28 | `bac` Q | 2016 N, question 1 seule. « Pour trouver le sens de F⃗ en O, on part… » | ✓ « du côté où la trajectoire se courbe » · ✗ « du sens de B⃗ » (+17, il n'est pas encore connu) · ✗ « du sens de V⃗ » (L-a) |
| 29 | `bac-ed` D | questions 1 et 2 commentées | sans action |
| 30 | `bac-a` Q | question 3 ; système, référentiel, force, a_T = 0 déjà écrits. « Ligne suivante ? » | ✓ m_Li·V²/ρ = e·V·B · ✗ m_Li·V/ρ = e·V·B (+6) · ✗ m_Li·V²/ρ = e·B (+14) |
| 31 | `bac-b` Q | questions 4 et 5, tableau des ions caché. « R_X/R_Li = ? » | ✓ m_X/(2·m_Li) · ✗ m_X/m_Li (+16, charge 2e oubliée) · ✗ 2·m_X/m_Li (+16, 2e placé à l'envers). `apres` : la figure donne 2, donc m_X = 4·m_Li = 24,06 u ; le tableau apparaît, c'est ²⁴Mg²⁺ |
| 32 | `sm16-a` Q [SM] | **2016 R (SM)**, Mécanique, partie I, questions 1-1 et 1-2 ; attention aux lettres : dans ce sujet d est la longueur des plaques et ℓ leur écart. Lignes de la 1-1, puis tan θ = e·U·d/(ℓ·m·V₀²). « Ligne suivante pour O'M : » | ✓ O'M = D·tan θ · ✗ O'M = d·tan θ (+10) · ✗ O'M = y_S (+9, il ne monterait plus) |
| 33 | `sm16-b` Q [SM] | question 2-1 : avec B⃗ en plus, le faisceau arrive en O' : tout droit, donc les deux forces se compensent. « B⃗ est dirigé… » | ✓ « vers l'arrière de la figure » · ✗ « vers l'avant de la figure » (L-b) · ✗ « vers le bas de la figure » (+13). `apres` : question 2-2, e·E = e·V₀·B, V₀ = E/B |
| 34 | `sm16-c` Q [SM] | question 3. « e/m = ? » | ✓ U·O'M/(D·d·ℓ·B²) · ✗ U·O'M/(D·d·ℓ·B) (+11, carré perdu) · ✗ U·ℓ³·O'M/(D·d·B²) (E-1). `apres` : 1,76·10¹¹ C·kg⁻¹, ce que Thomson cherchait |
| 35 | `sm21` Q [SM] | **2021 N (SM)**, exercice 5, partie II : V⃗₀ oblique. Lignes : le faisceau revient en S, donc F⃗ vers le bas ; x(t), y(t). Question 3 : « U₀ = ? » | ✓ m·d·V₀²·sin 2α/(e·L) · ✗ m·d·V₀²·sin 2α/(2·e·L) (½ oublié) · ✗ 2·m·d·V₀²·sin α/(e·L) (V₀ non projetée). `apres` : 641 V ; question 4 : 0,61 cm |
| | **10. Bilan** (copies fautives, une raison par option) | | |
| 36 | `q1` V | « Électron, B⃗ ⊗ : F⃗ a le sens de v⃗ ∧ B⃗. » | ✓ q < 0, sens opposé · ✗ F⃗ a le sens de B⃗ (+13) · ✗ aucune erreur (L-b) |
| 37 | `q2` V | « R = m·V/(e·B), donc le mouvement est circulaire uniforme. » | ✓ il manque dv/dt = 0 : v constante n'est pas démontrée · ✗ il manque la valeur de R (+17) · ✗ aucune erreur (L-a) |
| 38 | `q3` V [SM] | « Entrée au milieu, y(ℓ) = 1,5 cm < d = 2,0 cm, donc il sort. » | ✓ il faut comparer à d/2 : il heurte la plaque · ✗ il faut comparer à ℓ (+8) · ✗ aucune erreur (+8) |
| 39 | `fin` | deux blocs. **PC et SM** : q·v⃗ ∧ B⃗ ⊥ v⃗ ; circulaire uniforme, R ; hors du champ, une droite ; déflexion. **SM seulement, hors examen PC** : qE⃗ constante, parabole ; E = U/d ; D en 1/v₀². Renvois aux gabarits, piège par piège | |

Le rappel est la 21ᵉ étape sur 39 (54 %, A8) ; en parcours PC, la 13ᵉ sur 26 (50 %). A7 : seules 29 et 39 sont sans action. Dans les
paris P, la réponse sans croix est celle que la figure montre. Le mot du sujet est « **intensité** » (2016 N, question 1) :
introduit à l'étape 14, employé ensuite.

**Modèle rédigé, `tangente` (17).** Texte : « Le poids est négligé : la force de Lorentz agit seule. On projette dans la base de
Freinet. » Question : « Sur la tangente : ». Leurre L-a, retour : « Tu as mis toute la force sur la tangente. Elle est
perpendiculaire à v⃗ : sa projection sur la tangente est nulle. » ; indice : « Quel angle F⃗ fait-elle avec v⃗ ? ». Leurre +7,
retour : « Tu as annulé l'accélération normale. C'est elle qui porte la force ; l'accélération tangentielle est
dv/dt. » ; indice : « Laquelle des deux composantes contient dv/dt ? ».

## 5. Conceptions → étapes (B5)

L- : formes de `mc.physics.pc_chute_plans.force-de-lorentz-mal-comprise` (`items.yaml` l. 52) et de la bible M4 ;
E- : bible M4, partie électrique ; + : ajoutées ici, sans source, à valider par un enseignant.

| Id | Conception | Étape où la révélation la réfute (autres) |
|---|---|---|
| L-a | la force de Lorentz accélère la particule | **`couloirs-pari`** (13, 15, 17, 28, 37) |
| L-b | le signe de la charge ne compte pas | **`sens-electron`** (21, 23, 33, 36) |
| L-c | champ plus grand, cercle plus grand | **`champ-double`** (19) |
| L-d | hors du champ, elle continue de tourner | **`sortie-b`** (9) |
| L-e | dans B⃗, une parabole, comme un projectile (`items.yaml` l. 55) : F⃗ garde sa direction | **`tourne-pari`** (gabarits 4 et 7) |
| E-1 | E = U·d | **`e-u-d`** (34) |
| E-2 | a = \|q\|·E, masse oubliée | **`analogie`** |
| E-3 | dans E⃗, un cercle aussi | **`retour`** (gabarit 7) |
| +1 | une charge négative va vers la plaque − | **`thomson-pari`** |
| +2 | la force électrique est le long de la vitesse | `thomson-pari` |
| +3, +4 | cm non convertis ; poids jugé important | `e-u-d` ; `poids` |
| +5 | axes permutés | `analogie` |
| +6, +7 | a_N = v/ρ ; v constante, donc a⃗ ou F⃗ nulle | `sav-test`, `bac-a` ; `tourne-pari`, `tangente` |
| +8 | condition de sortie : d au lieu de d/2 | `sortie`, `q3` |
| +9 | la force cesse, la vitesse reprend sa direction | **`apres-plaques`**, `sortie-b`, `sm16-a` |
| +10 | géométrie de la déflexion (ℓ et L, sin et cos) | `deflexion`, `deflexion-b`, `ecran-b`, `sm16-a` |
| +11 | déflexion en 1/v₀, ou sens de variation inversé | **`double-vitesse`**, `sm16-c` |
| +12 | un champ magnétique met en mouvement une charge au repos | **`immobile-pari`** |
| +13 | F⃗ le long de B⃗ | `lorentz`, `sens-main`, `sm16-b`, `q1` |
| +14, +15 | v oublié dans F ; v₀ non simplifié dans R | `rappel`, `bac-a` ; `rayon` |
| +16 | m seule compte dans R, la charge de l'ion oubliée | `deux-ions`, `bac-b` |
| +17 | partir d'une grandeur non connue, ou d'un calcul que la question ne demande pas | `bac`, `q2` |
| +19 | une force déviatrice ne change jamais la valeur de la vitesse | `couloirs-pari` |
| +20 | main retournée dans la règle du sens | `sens-main` |
| +21 | une charge nulle peut être déviée par B⃗ | `lire-trace` |

Un leurre principal par pari : 2 L-a, 4 +1, 9 +9, 12 +12, 16 L-e, 18 L-c, 24 L-d, 27 E-3. L'erreur « ½ oublié » (`trajectoire-e`,
`sm21`) et « carré perdu » (`trajectoire-e`) reprennent C-2 et N-I-9 de `mouvement-plan`.

## 6. Au bac (B6)

**État du corpus** (24 décembre). Trois énoncés, transcrits et relus deux fois, contrôlés une fois de plus sur les pages des PDF
(mêmes empreintes MD5) :

| Sujet | Fichier | Ce qu'il apporte |
|---|---|---|
| PC 2016 N, Exercice IV, partie I (3 pts) | `docs/sujets/_incoming/pc-2016-n.md` | le champ magnétique : étapes 28 à 31 |
| SM 2016 R, Mécanique, partie I (2,5 pts) | `docs/sujets/_incoming/pc-sm-2016-r.md` | l'expérience de Thomson, E⃗ puis E⃗ et B⃗ : étapes 32 à 34 |
| SM 2021 N, Exercice 5, partie II (1,75 pt) | `docs/sujets/_incoming/pc-sm-2021-n.md` | E⃗ avec V⃗₀ oblique : étape 35 |

La masse « 39,952 » du calcium est bien celle imprimée (la valeur physique est voisine de 39,96 u ; la réponse n'en dépend pas).
Rappel de l'énoncé de 2016 N :

- Titre : « Etude du mouvement d'une particule chargée dans un champ magnétique uniforme ».
- « Deux particules chargées Li⁺ et X²⁺ sont introduites en un point O, avec la même vitesse initiale V⃗, dans un espace où
  règne un champ magnétique uniforme B⃗, perpendiculaire au vecteur V⃗. q_X et m_X sont respectivement la charge électrique
  et la masse de la particule X²⁺. On considère que Li⁺ et X²⁺ sont soumises seulement à la force de Lorentz. »
- Données : V = 10⁵ m.s⁻¹ ; B = 0,5 T ; e = 1,6.10⁻¹⁹ C ; m_Li = 6,015 u ; 1u = 1,66.10⁻²⁷ kg ; « on rappelle l'expression de
  la force de Lorentz : F⃗ = qV⃗ ∧ B⃗ ».
- Figure 1 : V⃗ vers le haut en O ; deux demi-cercles vers la droite, de O à 3 (Li⁺, tirets) et de O à 6 (X²⁺, trait plein) ; axe
  gradué de 0 à 7 **sans unité** ; un rond vide à côté de B⃗.
- 1 (0,75) : « Déterminer la direction, le sens et l'intensité du vecteur force de Lorentz exercée sur la particule Li⁺ au
  point O. »
- 2 (0,25) : « Préciser le sens du vecteur B⃗ en le représentant par ⊙ s'il est vers l'avant ou par ⊗ s'il est vers
  l'arrière. »
- 3 (1) : « En appliquant la deuxième loi de Newton dans un référentiel galiléen, montrer que le mouvement de l'ion Li⁺ est
  uniforme et de trajectoire circulaire de rayon R_Li = m_Li.V/(e.B). »
- 4 (0,25) : « En exploitant les données de la figure 1, déterminer le rapport R_X/R_Li ; avec R_X le rayon de la trajectoire
  de la particule X²⁺. »
- 5 (0,75) : « Sachant que la particule X²⁺ se trouve parmi les trois ions proposés avec leurs masses dans le tableau
  ci-dessous, identifier X²⁺ en justifiant la réponse. » Tableau : ²⁴₁₂Mg²⁺ 23,985 ; ²⁶₁₂Mg²⁺ 25,983 ; ⁴⁰₂₀Ca²⁺ 39,952 (u).

**Déroulé.** Commenté : questions 1 et 2 (F⃗ perpendiculaire à V⃗, du côté où la trajectoire se courbe : vers la droite, vers le
centre, la méthode de `lire-trace` ; F = e·V·B = 8,0·10⁻¹⁵ N ;
q > 0, donc V⃗ ∧ B⃗ vers la droite : B⃗ est ⊙). L'élève complète : une ligne de la 3, le rapport des rayons à la 4-5. **Piège à ne pas créer** :
l'axe n'a pas d'unité ; le calcul donne R_Li = 1,25 cm, la figure 1,5 graduation. Ne jamais écrire « 3 cm ».

**B6.** En PC, un seul sujet réel sert aux deux rôles (questions 1 et 2 commentées, 3 à 5 complétées). En SM, 2016 R est complété par
l'élève à trois endroits et 2021 N à un.

## 7. Exercices générés

Poids des niveaux, R / E / P : **SM 45 / 15 / 40** (`pc-sm.yaml` l. 45-57) ; **PC 50 / 15 / 35** (p. 18, `pc-pc.yaml` l. 44-56). Deux
jeux de poids, puisque l'ADR 0052 lie le tirage à la répartition de l'examen ; en PC, R = gabarits 3 et 4, P = 6, E = 7.
Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : piège à moins de 2 % de la réponse (deux tolérances quand la réponse
hérite d'une lecture) ; particule qui heurte une plaque quand on demande D ; ℓ ≥ R quand on demande θ ; v > 3·10⁷ m·s⁻¹.
Niveau 3 : V₀ en capitale, comme les sujets ; le gabarit 6 garde **V**, comme 2016 N. Littéral d'abord, valeur ensuite. Chaque
question nomme la grandeur : « l'angle θ » ou « la distance D sur l'écran », avec L défini dans l'énoncé.

| # | id | Niveau | Tirage et réponse | SM ; PC | Leurres |
|---|---|---|---|---|---|
| 1 | `pc-champ-e` | R, 1 | U ∈ [50 ; 1000] V, d ∈ [1 ; 10] cm, électron, proton ou α : E, F, sens de F⃗, F comparée au poids | 1.4.2.13 ; — | E-1, +3, +1, +4 |
| 2 | `pc-horaires-e` | R, 2 | j⃗ tiré vers + ou vers − : équations différentielles, x(t), y(t), y(x) ; **variantes** : départ sans vitesse, vitesse après une distance donnée ; v⃗₀ oblique (forme 2021 N) | 1.4.2.14 ; — | E-2, +5, ½ oublié, signe |
| 3 | `pc-lorentz` | R, 1 | v⃗ parmi 4 directions, B⃗ ⊗ ou ⊙, signe de q : sens et intensité de F⃗ ; ou sens de F⃗ donné, B⃗ ou signe de q à trouver ; charge au repos une fois sur huit | 1.4.2.15 ; 1.4.2.13 | L-b, +13, +12, +14, +20 |
| 4 | `pc-rayon` | R, 2 | B tiré selon la particule, R rejeté hors de [1 cm ; 1 m] : nature du mouvement, R ; effet de B ou v₀ × k | 1.4.2.16 ; 1.4.2.14 | L-e (nature : parabolique), L-a, L-c, +15, +16 |
| 5 | `pc-ecran` | P, 3 | plaques puis écran : sort-il ? mouvement après les plaques ; D ; U ou v₀ × k ; v₀ minimale | 1.4.2.14 ; — | +8, +9, +10, +11 |
| 6 | `pc-ions` | P, 3 | forme 2016 N, valeurs neuves : rapport des rayons lu **sur des nœuds du quadrillage**, ion à identifier parmi des masses écartées de plus de 25 % ; ou couloir : direction après la sortie, θ, D | 1.4.2.16 ; 1.4.2.14 | +16, L-c, L-d, +9, diamètre pris pour rayon |
| 7 | `pc-trace` | E, 3 | document : une trace dans une région de champ sur quadrillage, v₀ et B donnés ; E⃗ ou B⃗ ? signe de q ? R lu, m/\|q\| déduit (12 %, hérités de la lecture) | les quatre ; 1.4.2.13-14 (traces B⃗ seulement) | E-3, L-e, L-b, L-a, diamètre pour rayon |

En PC, les gabarits 1, 2 et 5 sont hors examen : ils portent `filieres: ["SM"]`, que la page affiche (« filières SM seulement »). Aucun gabarit pour la SVT.

## 8. Contrôles, histoire, incertitudes

**Contrôles.** m_e = 9,11·10⁻³¹ kg, m_p = 1,67·10⁻²⁷ kg, e = 1,6·10⁻¹⁹ C. Les valeurs de l'énigme, de `champ-double` et de
`double-vitesse` sont recalculées par script ; les autres viennent de la première version, confirmées à la critique. Le code de la leçon les refera toutes.
- **Énigme et `retour`** : E = 400/0,080 = 5,0·10³ ; F_E = 8,0·10⁻¹⁶ ; F_B = 1,6·10⁻¹⁹ × 1,0·10⁷ × 5,0·10⁻⁴ = 8,0·10⁻¹⁶ N.
  Couloir électrique : y = 2,81 cm (< 4,0), θ = 35,1°, v = 1,222·10⁷. Couloir magnétique : R = 11,4 cm, y = 3,28 cm, θ = 44,6°.
- **Parties 3 et 4** (d = 4,0 cm, U = 200 V, v₀ = 2,0·10⁷) : a = 8,78·10¹⁴ ; t = 4,0·10⁻⁹ s ; y(ℓ) = 7,02 mm ; v_y = 3,51·10⁶ ;
  tan θ = 0,176 ; D = 5,27 cm. **`double-vitesse`** change U (50 V) : à 200 V, l'électron deux fois plus
  lent heurterait une plaque (y(ℓ) = 2,81 cm > 2,0). À 50 V, y(ℓ) passe de 1,76 à 7,03 mm et D de 1,32 à 5,27 cm.
- **Partie 7** : B = 0,25 mT, v₀ = 2,0·10⁷ : R = 45,6 cm ; sin θ = 0,1756, θ = 10,1° ; D = 5,35 cm exact, 5,27 cm approché.
- **`champ-double`** (v₀ = 2,0·10⁷) : 5,69 puis 2,85 cm. **`poids`** : F/P = 8,8·10¹³.
- **2016 R** : V₀ = U/(ℓ·B) = 5,94·10⁷ m·s⁻¹ ; e/m = 1,76·10¹¹ C·kg⁻¹. **2021 N** : U₀ = 641 V ; y_max = 2,89 cm ; 3,5 − 2,89 = 0,61 cm.
- **2016 N** : R_Li = 9,985·10⁻²²/8,0·10⁻²⁰ = 1,25 cm ; m_X = 4 × 6,015 = 24,06 u.
- **Sens** : ⊗, charge vers la droite : v⃗ ∧ B⃗ vers le haut (14, 21), électron vers le bas (15) ; ⊙ : v⃗ ∧ B⃗ vers le bas (23).

**Histoire (2 places).**
1. `thomson-pari` : en 1897, Thomson dévie les rayons cathodiques avec un champ électrique ; Hertz n'y était pas parvenu, ce
   que Thomson attribue au gaz resté dans les tubes. Le sujet 2016 R raconte la même expérience. [V] encyclopédie :
   [J. J. Thomson](https://en.wikipedia.org/wiki/J._J._Thomson), consultée le 2026-12-22 ; article de 1897 non lu.
2. Fiche `electron` : par les deux déflexions, il trouve un rapport masse/charge plus de mille fois plus petit que celui de
   l'ion H⁺ ; Nobel 1906. [V] même source. Aston (bible M4 ②) reste hors du fil : une date sans pari (B8).

**Tranché le 24 décembre.**
1. **2016 N** : transcrit et vérifié (§6).
2. **Sujets SM sur le champ électrique** : 2016 R et 2021 N (§6). La section AlloSchool 3331 (sujets en arabe, 2008 à 2024) n'a
   pas été dépouillée : elle peut en contenir d'autres.
3. **La déflexion magnétique** est la distance, sur l'écran, entre le point atteint sans champ et le point atteint avec le champ. Le
   cadre ne la définit pas ; deux cours marocains de 2ᵉ Bac le font : AlloSchool, SM, `element/124307` (« On appelle déviation magnétique la
   distance D_m = O'P », puis D_m = D·ℓ·|q|·B/(m·v₀) pour un petit angle) ; N. Naceiri Mrabti, livre 2ᵉ Bac BIOF, p. 52 (« la déflexion
   magnétique c'est grandeur D_m = AA' »). Le premier compte la distance à l'écran depuis le croisement de la tangente et de l'axe, comme le
   sujet 2016 R pour la « déviation électrique O'M » ; le second depuis l'entrée, avec L ≫ ℓ. La leçon garde le premier choix et le dit.
4. **La règle du sens** : la main droite, doigts dans le sens de v⃗, paume tournée vers où va B⃗, le pouce donne v⃗ ∧ B⃗ (même livre, p. 50,
   qui l'écrit avec q·v⃗). Pour q < 0, la leçon retourne ensuite F⃗.

**Reste ouvert.**
5. Les conceptions « + » viennent du raisonnement de l'auteur, pas d'une enquête auprès d'élèves.
6. La bible (M4) écrit encore que les sujets SM 2019-2025 n'ont pas été dépouillés : 2021 N l'est maintenant, les autres non.

**Décisions prises par défaut.** E⃗ avant B⃗ : la partie électrique prolonge le projectile, la magnétique rompt avec lui ; une
phrase rouvre l'énigme à l'étape 12. Une seule leçon pour les deux : l'énigme a besoin des deux couloirs, et un élève de PC la
comprend sans calcul électrique. Dessin plan plutôt que 3D : la scène 3D reste dans l'ancienne leçon ; la porter dans un pilote
serait un type nouveau, donc une décision du propriétaire (07 §3 point 3).

## 9. Ce que la relecture du 24 décembre a changé

- **Leurre juste (26, et 10 par cohérence)** : L·sin θ est l'approximation que la correction retient (sin θ = ℓ/R, D ≈ L·ℓ/R). Remplacé par L/tan θ.
- **Réponse soufflée (12)** : « Un fil sans courant près d'un aimant ne bouge pas » donnait « reste immobile ». Remplacé par le lien
  entre courant et charges en mouvement, qui laisse raisonner.
- **Leurre vide (15)** : « nulle » ne correspondait à aucune erreur ; remplacé par « vers la gauche ».
- **Frontière fausse (§1.2)** : « E⃗ et B⃗ superposés » était déduit hors cadre ; un sujet SM l'a posé.
- **Énoncé inventé remplacé** : `ex2-a` et `ex2-b` laissent la place à deux sujets réels (`sm16-a`, `sm16-b`, `sm16-c`, `sm21`).
- **Parties regroupées** : « Le poids » rejoint « L'énigme » ; la leçon a dix parties, numérotées de 0 à 9 dans le code.
- **Sens dans l'énigme** : pour que les deux traces montent, B⃗ y est ⊙ et la plaque du haut est la plaque + ; ni l'un ni l'autre n'est dessiné
  avant `retour`.
- **Figure qui répondait (13)** : F⃗ était dessinée avant la question. L'étape devient un pari, F⃗ paraît après.
- **Deux jeux de nombres (25)** : la figure et le calcul reprennent le couloir de l'énigme (45°) ; le petit angle n'arrive qu'à l'étape 26.
- **Unité de E (5)** : le texte donne l'unité (V·m⁻¹), pas la relation : l'élève la retrouve.

### Après l'écriture : ce que les relectures ont changé

- **Vitesse constante à l'écran** : le lecteur amortit ses transitions, donc l'électron « uniforme » semblait accélérer. Les décors
  défont cet amorti sur l'avancée ; `noyau.js` n'a pas changé.
- **Gabarit 5** : « on multiplie U, et l'électron sort encore » était faux pour un tirage sur trois. La question divise U.
- **Gabarits 2 (oblique), 5 et 6 (couloir)** : un schéma coté, sans trajectoire, accompagne l'énoncé.
- **Gabarit 6 (couloir)** : la question sur la direction après la sortie se lisait dans les suivantes ; elle porte maintenant sur la valeur
  de la vitesse.
- **Écart au §7** : le gabarit 7 ne demande pas « E⃗ ou B⃗ ? », et le niveau 3 demande la valeur sans exiger d'abord l'expression littérale.
