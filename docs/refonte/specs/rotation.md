# Spec v3 : la rotation d'un solide autour d'un axe fixe (`pc/rotation`)

> Plan d'auteur pour `/pilote/rotation` (fichiers `rotation-*.js`), chapitre `rotation-axe-fixe`, filières **SM et PC**
> (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de `lois-de-newton` ; prépare [`pendules`](pendules.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M6
> (`docs/bible/02-physique.md` l. 1444-1503). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée,
> non portée : `content/pc/rotation-axe-fixe/`.
>
> **30 étapes** (27 en parcours PC), 1 manipulation, 7 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et mêmes libellés en PC (p. 11, `pc-pc.yaml` l. 304-310) et en SM (p. 12, `pc-sm.yaml` l. 319-325). **Absent en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.3.1` | « Repérer un point du solide en rotation autour d'un axe fixe par son abscisse angulaire. » | 3, 20 |
| `1.4.3.2` | « Connaître l'expression de l'accélération angulaire et son unité. » | 4, 23 |
| `1.4.3.3` | « Connaître et exploiter les expressions des deux composantes a_N et a_T en fonction des grandeurs angulaires. » | 5, 6, 24 |
| `1.4.3.4` | « Connaître et appliquer la relation fondamentale de la dynamique dans le cas de la rotation autour d'un axe fixe pour établir l'équation différentielle du mouvement et la résoudre. » | 7 à 12, 27, 28 |
| `1.4.3.5` | « Connaître l'unité du moment d'inertie. » | 10 |
| `1.4.3.6` | « Connaître et exploiter les caractéristiques du mouvement de rotation uniformément varié et ses équations horaires. » | 12 à 14, 21, 23, 26 |
| `1.4.3.7` | « Appliquer la deuxième loi de Newton et la relation fondamentale de la dynamique dans le cas de la rotation à un système mécanique composé de deux solides , l'un en mouvement de translation rectiligne et l'autre en rotation autour d'un axe fixe, pour établir les équations différentielles du mouvement et déterminer des grandeurs cinématiques et des grandeurs dynamiques. » | 2, 15 à 19, 22, 25, 29, 30 |

TP 4 : vérifier la relation fondamentale de la dynamique dans le cas de la rotation.

### 1.2 Hors cadre, et pourquoi
Moment cinétique et patineuse, calcul de J_Δ par intégrale, théorème de Huygens [DÉDUIT] : l'énoncé donne J_Δ ou son expression. Roulement sans
glissement au sol [DÉDUIT]. L'énergie cinétique de rotation ½·J_Δ·θ̇² est un acquis de 1ère Bac [SEC], reprise dans `energie-pendules`.
Une résistance de l'air sur un cylindre n'est pas nommée, mais le sujet SM 2022 R l'a posée : étapes 26 à 28, bandeau « Sujet SM (pour aller plus
loin) », bouton « Passer à la suite » vers l'étape 29.

### 1.3 Ce que l'élève sait déjà
`lois-de-newton` : ΣF⃗ = m·a⃗_G, la base de Freinet, a_T = dv/dt, a_N = v²/ρ, le mouvement rectiligne uniformément varié et ses équations.
Tronc commun et 1ère Bac [SEC] : moment d'une force (intensité × distance à l'axe), abscisse angulaire, v = R·ω. Retestés aux étapes 1 et 3.

## 2. L'énigme et la chaîne des idées

**L'énigme (`cylindres-pari`).** Deux cylindres de même masse (2,0 kg) et de même rayon (10 cm) : l'un plein, l'autre creux, toute la matière au
bord. Sur chacun, un fil enroulé porte la même charge de 1,0 kg. On lâche. **La même force, la même masse, le même rayon ; pourtant une charge
arrive en bas avant l'autre. Pourquoi ?** (Plein : a = 5,0 m·s⁻² ; creux : a = 3,3 m·s⁻², avec g = 10 m·s⁻².)

**Le fil : « pour faire tourner, ce qui compte, c'est où l'on pousse et où est la matière. »**

1. Un angle suffit à repérer tout le solide → 2. sa vitesse θ̇, son accélération θ̈ : les mêmes pour tous les points → 3. mais v = R·θ̇, a_T = R·θ̈,
a_N = R·θ̇² dépendent de la distance à l'axe → 4. ce qui fait tourner, c'est le moment → 5. ce qui résiste, c'est J_Δ : la matière loin de l'axe compte
davantage → 6. ΣM_Δ = J_Δ·θ̈ → 7. moments constants : θ̈ constante, θ̇(t) est une droite → **pause, rappel** → 8. une charge et une poulie : deux
solides, deux lois, un fil → 9. la tension n'est pas le poids → 10. a = g/(1 + J_Δ/(m·R²)) → 11. le creux a le plus grand J_Δ : il descend le moins
vite → 12. le bac.

## 3. La figure-clé : la poulie et sa charge

Scène `mobile` copiée de `lois-de-newton-scenes-a.js`, **un jeu nouveau `poulie`** : un disque vu de face avec un rayon repère, un fil, une charge sur un
axe vertical, les flèches P⃗, T⃗ (sur la charge) et T⃗′ (sur la poulie) ; décors `cylindres` (deux montages côte à côte), `point` (M, M′, a⃗_T, a⃗_N),
`treuil` (plan incliné du jeu `plan` et cylindre moteur, forme PC 2024 N). **À confirmer par le propriétaire.** **Version sans ce jeu** : le mouvement
circulaire du jeu `couloirs` (`particule-chargee`) pour les étapes 3 à 6, le jeu `piste` vertical pour la charge, et le montage en figure fixe
(`content/pc/rotation-axe-fixe/media/`). `courbe` ou `droite` pour θ̇(t). La scène 3D « manège » de la bible n'est pas dans le kit : non reprise.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `cylindres-pari` | les deux montages arrêtés ; `reveal` : les deux charges descendent, l'une devant |
| 2 | `deux-points` | un seul disque, deux points M et M′ ; `reveal` : ils balaient le même angle |
| 3 | `acceleration` | en M, `reveal` : a⃗_T et a⃗_N |
| 4 | `ou-pousser` | trois forces égales en trois endroits ; `reveal` : le disque part avec l'une |
| 5 | `inertie-pari` | la matière glisse du centre vers le bord ; `reveal` : le départ est plus lent |
| 6 | `deux-tensions` | la charge et la poulie séparées, le fil coupé en deux flèches |
| 7 | `retour` | les deux montages, avec J_Δ affiché |

**Ses paris** : `cylindres-pari`, `ou-pousser`, `inertie-pari`, `tension-pari`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-moment` V | Une force de 10 N, perpendiculaire à une clé, à 0,20 m de l'axe. « Son moment vaut… » | ✓ 2,0 N·m · ✗ 50 N·m (+1) · ✗ 10 N·m (BRAS) |
| | **1. L'énigme** | | |
| 2 | `cylindres-pari` P | Les deux cylindres, leurs masses et rayons, la même charge. « Arrive en bas la première… » | « la charge du cylindre plein » · ✗ « la charge du cylindre creux » (+2) · ✗ « aucune, elles arrivent ensemble » (MASSE). `apres` : on l'observe, on ne l'explique pas encore |
| | **2. Décrire la rotation** | | |
| 3 | `deux-points` Q | Un disque ; M au bord, M′ à mi-rayon. « En une seconde, M et M′ ont… » | ✓ « tourné du même angle » · ✗ « parcouru la même distance » (OMEGA) · ✗ « la même vitesse » (OMEGA). `apres` : l'abscisse angulaire θ, en radians, repère tout le solide ; s = R·θ, v = R·θ̇ |
| 4 | `theta-pp` Q | θ̇ passe de 2,0 à 8,0 rad·s⁻¹ en 3,0 s, régulièrement. « L'accélération angulaire θ̈ vaut… » | ✓ 2,0 rad·s⁻² · ✗ 2,0 rad·s⁻¹ (+3) · ✗ 2,7 rad·s⁻² (DERIV) |
| 5 | `acceleration` D, Q | De v = R·θ̇, a_T = dv/dt et a_N = v²/R. « a_N = ? » | ✓ R·θ̇² · ✗ R·θ̈ (+4) · ✗ θ̇²/R (+4). `apres` : a_T = R·θ̈ |
| 6 | `a-calc` Q | R = 0,10 m, θ̇ = 5,0 rad·s⁻¹ constante. « Pour M au bord : » | ✓ a_T = 0 ; a_N = 2,5 m·s⁻² · ✗ a_T = 0 ; a_N = 0 (+5) · ✗ a_T = 2,5 m·s⁻² ; a_N = 0 (+4) |
| | **3. Ce qui fait tourner** | | |
| 7 | `ou-pousser` P | Une porte vue de dessus, trois forces de même intensité : A près des gonds, B au bout et perpendiculaire, C au bout et dirigée vers les gonds. « La porte part le plus vite avec… » | ✗ « A » (BRAS) · « B » · ✗ « C » (DIR). `apres` : la force C passe par l'axe, son moment est nul |
| 8 | `axe-pari` Q | Une poulie sur son axe : poids P⃗ en son centre, réaction R⃗ de l'axe, un fil qui tire au bord. « Ont un moment par rapport à l'axe : » | ✓ « le fil seul » · ✗ « le fil et le poids » (DIR) · ✗ « les trois forces » (DIR) |
| | **4. Ce qui résiste** | | |
| 9 | `inertie-pari` P | Un plateau, quatre masses identiques. On les glisse du centre vers le bord ; même moment. « Le plateau démarre… » | « plus lentement » · ✗ « de la même façon » (MASSE) · ✗ « plus vite » (+2). `apres` : ce qui résiste s'appelle le moment d'inertie J_Δ ; plus la matière est loin de l'axe, plus il est grand |
| 10 | `rfd` D, Q | Comparer : F⃗ → moment, m → J_Δ, a → θ̈. « L'unité de J_Δ est… » | ✓ kg·m² · ✗ kg (MASSE) · ✗ kg·m (+6). `apres` : **ΣM_Δ = J_Δ·θ̈**, la relation fondamentale de la dynamique pour la rotation, avec un sens positif choisi |
| 11 | `rfd-calc` Q | J_Δ = 0,020 kg·m². Un fil tire au bord (R = 0,10 m) avec 4,0 N ; un frottement a un moment de −0,10 N·m. « θ̈ = ? » | ✓ 15 rad·s⁻² · ✗ 20 rad·s⁻² (+7) · ✗ 25 rad·s⁻² (+7, signe) |
| | **5. La rotation uniformément variée** | | |
| 12 | `sans-moment` Q | La poulie tourne ; le fil casse, plus aucun frottement. « Elle… » | ✓ « garde la même vitesse angulaire » · ✗ « ralentit et s'arrête » (RFD) · ✗ « garde la même accélération angulaire » (DERIV). `apres` : ΣM_Δ = 0 donne θ̈ = 0 |
| 13 | `mruv` D, Q | θ̈ constante, θ̇₀ et θ₀ à t = 0. « θ(t) = ? » | ✓ ½·θ̈·t² + θ̇₀·t + θ₀ · ✗ θ̈·t² + θ̇₀·t + θ₀ (+8) · ✗ ½·θ̈·t + θ̇₀ (DERIV). `apres` : les équations de la translation, avec des angles |
| 14 | `tours` Q | Départ sans vitesse, θ̈ = 2,0 rad·s⁻². « Nombre de tours en 10 s : » | ✓ 16 · ✗ 100 (+9) · ✗ 32 (+8) |
| 15 | `rappel` V, pause | Sans la leçon sous les yeux : un disque, J_Δ = 0,050 kg·m², moments : +0,60 N·m (moteur) et −0,20 N·m (frottement). « θ̈ = ? » | ✓ 8,0 rad·s⁻² · ✗ 12 rad·s⁻² (+7) · ✗ 0,020 rad·s⁻² (RFD, multiplié). **Position : 15/30, 50 %** |
| | **6. Une charge et une poulie** | | |
| 16 | `tension-pari` P | La charge accélère vers le bas, retenue par le fil. « La tension du fil est… » | ✗ « égale au poids » (POULIE) · « plus petite que le poids » · ✗ « plus grande que le poids » (+10). `apres` : si T = P, la charge n'accélérerait pas |
| 17 | `deux-lois` D, Q | Deux systèmes, un sens positif commun, celui de la descente. Charge : m·g − T = m·a. « Poulie : » | ✓ T·R = J_Δ·θ̈ · ✗ m·g·R = J_Δ·θ̈ (POULIE) · ✗ T = J_Δ·θ̈ (BRAS). `apres` : fil sans masse : la même tension à ses deux bouts |
| 18 | `lien` Q | Le fil est inextensible et ne glisse pas. « Donc… » | ✓ a = R·θ̈ · ✗ a = θ̈ (OMEGA) · ✗ a = θ̈/R (+4) |
| 19 | `acc` D, Q | T = J_Δ·a/R². On remplace : m·g − J_Δ·a/R² = m·a. « a = ? » | ✓ m·g/(m + J_Δ/R²) · ✗ m·g/(m − J_Δ/R²) (+7) · ✗ g (POULIE). `apres` : une poulie sans inertie donnerait g ; J_Δ freine |
| 20 | `deux-reglages` M | Curseurs J_Δ, m ; la charge descend. Défi : a = 5,0 m·s⁻² avec m = 1,0 kg, R = 0,10 m, g = 10 m·s⁻² | Réussi quand J_Δ est à 2 % près de 0,010 kg·m². `apres` : c'est le cylindre plein de l'énigme |
| | **7. Au bac** | | |
| 21 | `pc24-a` Q | PC 2024 N, énoncé ; θ(t) = 20t². « θ̈ = ? » | ✓ 40 rad·s⁻² · ✗ 20 rad·s⁻² (+8) · ✗ 40t rad·s⁻² (DERIV). `apres` : a_G = r·θ̈ = 4 m·s⁻² |
| 22 | `pc24-b` modèle rédigé, Q | Question 2 rédigée : charge le long de la pente, T − m·g·sin α = m·a_G ; cylindre, 𝓜 − T·r = J_Δ·θ̈. « 𝓜 = ? » | ✓ (a_G/r)·(J_Δ + m·r²) + m·g·r·sin α · ✗ (a_G/r)·J_Δ + m·g·r·sin α (+11) · ✗ (a_G/r)·(J_Δ + m·r²) − m·g·r·sin α (+7). `apres` : 1,1·10² N·m ; d = r·θ(2) = 8 m |
| 23 | `sm24-a` Q | SM 2024 N, figure 2 : θ̇ va de 10 rad·s⁻¹ à t = 0 à 20 rad·s⁻¹ à 0,25 s, en ligne droite. « θ̈ = ? » | ✓ 40 rad·s⁻² · ✗ 80 rad·s⁻² (+12) · ✗ 5 rad·s⁻² (+3). `apres` : rotation uniformément variée, accélérée |
| 24 | `sm24-b` Q | t₁ = 3 s, r = 5 cm. « a_n = ? » | ✓ 845 m·s⁻² · ✗ 720 m·s⁻² (+12) · ✗ 2 m·s⁻² (+4). `apres` : θ̇ = 130 rad·s⁻¹ ; a_t = 2 m·s⁻² |
| 25 | `sm24-c` D, Q | m = 100 g, g = 10 m·s⁻². Ligne 1 : T = m·(g − r·θ̈) = 0,80 N. « J_Δ = ? » | ✓ 1,0·10⁻³ kg·m² · ✗ 1,3·10⁻³ kg·m² (POULIE) · ✗ 2,0·10⁻² kg·m² (BRAS) |
| 26 | `sm22-a` Q | SM 2022 R, premier cas : θ̇ = 80 rad·s⁻¹ à 1 s, départ de zéro. « Nombre de tours en 10 s : » | ✓ 637 · ✗ 4000 (+9) · ✗ 1273 (+8) |
| 27 | `sm22-b` D, Q | Deuxième cas : la résistance de l'air a pour moment −k·θ̇. Lignes : les deux lois, T éliminée. « (J_Δ + m·R²)·θ̈ = ? » | ✓ m·g·R − k·θ̇ · ✗ m·g·R + k·θ̇ (+7) · ✗ −k·θ̇ (+11). `apres` : τ = (J_Δ + m·R²)/k, un temps |
| 28 | `sm22-c` Q | « Au bout d'un long moment, la vitesse angulaire est constante. Alors ω = ? » | ✓ m·g·R/k · ✗ m·g·R/(J_Δ + m·R²) (DERIV) · ✗ k/(m·g·R) (RFD). `apres` : la même forme que la charge d'un condensateur |
| 29 | `pc11` Q | PC 2011 R : z = 0,2·t² ; 𝓜 = 104,2 N·m ; r = 20 cm ; m₁ = 50 kg ; g = 10 m·s⁻². « La tension du fil vaut… » | ✓ 520 N · ✗ 500 N (POULIE) · ✗ 480 N (+7). `apres` : a = 0,4 m·s⁻² ; 𝓜 − T·r = 0,2 N·m = J_Δ·θ̈, J_Δ = 0,10 kg·m² |
| 30 | `retour` Q, puis `end` | Les deux cylindres, m·R² = 0,010 kg·m² pour la charge ; J_Δ = 0,010 (plein) et 0,020 kg·m² (creux). « Pour le creux, a = ? » | ✓ 3,3 m·s⁻² · ✗ 5,0 m·s⁻² (MASSE) · ✗ 10 m·s⁻² (POULIE). `apres` : la charge du plein arrive la première. Phrase forte : « Ce n'est pas la masse qui résiste, c'est sa place. » |

Étape modèle rédigé : 22, un retour par ligne ; 25 et 29 complétées par l'élève.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_rotation_axe_fixe.*` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| MASSE (`repartition-masse-mal-comprise`) | la masse totale résiste | **`inertie-pari`** (2, 10, 30) |
| BRAS (`moment-force-sans-bras-de-levier`) | seule l'intensité compte | **`ou-pousser`** (1, 17, 25) |
| DIR (`moment-force-direction-vs-axe`) | loin de l'axe, donc un moment | **`ou-pousser`** (8) |
| OMEGA (`omega-uniforme-vs-v-variable`) | ω et v confondues | **`deux-points`** (18) |
| DERIV (`cinematique-angulaire-derivees-confondues`) | θ, θ̇, θ̈ interchangeables | **`sans-moment`** (4, 13, 21, 28) |
| RFD (`relation-fondamentale-mal-appliquee`) | il faut un moment pour continuer ; relation inversée | **`sans-moment`** (15) |
| POULIE (bible M6) | la poulie n'est qu'un renvoi, T = P | **`tension-pari`** (17, 19, 25, 29, 30) |
| +1, +2 | F/d ; la matière au bord aide à tourner | `sav-moment` ; `cylindres-pari`, `inertie-pari` |
| +3 | rad·s⁻¹ et rad·s⁻² confondus, pente inversée | `theta-pp`, `sm24-a` |
| +4 | a_T, a_N, R au numérateur ou au dénominateur | `acceleration`, `a-calc`, `lien`, `sm24-b` |
| +5 | vitesse constante, accélération nulle | **`a-calc`** |
| +6 | unité de J_Δ | `rfd` |
| +7 | signe d'un moment ou d'une force | `rfd-calc`, `acc`, `pc24-b`, `pc11` |
| +8, +9 | ½ oublié ou dérivée mal prise ; radians comptés comme des tours | `mruv`, `tours`, `pc24-a`, `sm22-a` |
| +10, +11 | T > P à la descente ; l'inertie de la charge oubliée | `tension-pari` ; `pc24-b`, `sm22-b` |
| +12 | valeur à l'origine oubliée | `sm24-a`, `sm24-b` |

`moment-inertie-additivite-erronee` : gabarit 3 (J du cylindre et de deux masselottes). `energie-cinetique-rotation-formule-fausse` et
`pendule-pesant-…` : `energie-pendules` et `pendules`.

## 6. Au bac (B6)

La rotation seule est rare : deux sujets PC et deux sujets SM. Les quatre servent.

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2024 N](https://www.alloschool.com/element/145763), partie 2 (2,25 pts) | exemple commenté : 21, 22 | lu sur image |
| [SM 2024 N](https://www.alloschool.com/element/145748), partie 1, question 1 (1,5 pt) | complété : 23 à 25 | lu sur image |
| [SM 2022 R](https://www.alloschool.com/element/136617), partie I (2,75 pts) | complété, bandeau : 26 à 28 | lu sur image |
| [PC 2011 R](https://www.alloschool.com/element/94449), première situation (2,25 pts) | complété : 29 | lu sur image |

**PC 2024 N.** « 1-L'équation horaire du mouvement d'un point du cylindre s'écrit : θ(t) = 20t² avec θ en rad et t en s. » « 1-1- Vérifier que
l'accélération du mouvement de G est : a_G = 4 m.s⁻². (0,5 pt) » « 1-2- Déterminer la distance d parcourue par G pendant les deux premières secondes.
(0,75 pt) » « 2- En appliquant la deuxième loi de Newton et la relation fondamentale de la dynamique dans le cas de la rotation au système mécanique
{(C); (𝒞)}, montrer que 𝓜 = (a_G/r)(J_Δ + m.r²) + mgr sin α. Calculer la valeur de 𝓜. (1 pt) » Données : g = 10 m.s⁻² ; r = 10 cm ; m = 100 kg ;
α = 45° ; J_Δ = 2.10⁻² kg.m².

**SM 2024 N.** « 1-1- Déterminer, en justifiant votre réponse, la nature du mouvement de la poulie (P) et calculer son accélération angulaire θ̈.
(0,5 pt) » « 1-2- Calculer, à l'instant t₁ = 3s, la valeur de l'accélération tangentielle a_t et celle de l'accélération normale a_n du mouvement de
M. (0,5 pt) » « 1-3- Montrer par étude dynamique que J_Δ = 10⁻³ kg.m². (0,5 pt) »

**SM 2022 R.** « 1-3-Trouver le nombre de tours effectués par le cylindre pendant les dix premières secondes (10 s) . (0,5pt) » « 2-1-Montrer que
l'équation différentielle du mouvement du cylindre vérifiée par la vitesse angulaire θ̇ s'écrit : dθ̇/dt + (1/τ).θ̇ = A où τ est le temps
caractéristique du mouvement et A une constante exprimée en fonction des grandeurs nécessaires. (0,5pt) » « 2-3- […] Exprimer ω en fonction de m, g, R
et k. (0,25pt) »

**PC 2011 R.** « 1-1- En appliquant la deuxième loi de Newton et la R.F.D en cas de rotation sur le système (Poulie , S₁ , fil), montrer que
l'accélération a_G1 du mouvement de G₁ est : a_G1 = (𝓜.r − m₁.g.r²)/(m₁.r² + J_Δ). » (1,5) « 1-2- L'étude Expérimentale du mouvement de G₁, a permis
d'établir l'équation horaire z = 0,2.t², avec z en mètre et t en seconde. Déterminer le moment d'inertie J_Δ. » (0,75)

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, θ̇ > 300 rad·s⁻¹, a hors de [0,2 ; 0,95·g]. Poids R / E / P : PC
50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `rot-cinematique` | R, 1 | θ(t) ou θ̇(t) donnée : θ̈, nature, θ à t, nombre de tours | 1.4.3.1, 2, 6 | +8, +9, DERIV |
| 2 | `rot-acceleration` | R, 1 | R, θ̇, θ̈ : v, a_T, a_N d'un point ; comparer deux points | 1.4.3.3 | +4, +5, OMEGA |
| 3 | `rot-moments` | R, 2 | trois forces sur un solide : lesquelles ont un moment ? ΣM_Δ, puis θ̈ ; variante : J_Δ d'un disque et de deux masselottes ponctuelles | 1.4.3.4, 5 | DIR, BRAS, MASSE, additivité |
| 4 | `rot-frein` | E, 2 | solide lancé, couple de frottement constant : θ̈, durée et tours jusqu'à l'arrêt | 1.4.3.4, 6 | RFD, +7, +9 |
| 5 | `rot-charge` | P, 3 | charge suspendue et cylindre : démonstration à trous, a, T, J_Δ depuis une droite θ̇(t) | 1.4.3.6, 7 | POULIE, +11, +12 |
| 6 | `rot-treuil` | P, 3 | moteur qui monte une charge, verticale ou sur une pente : a, 𝓜 ou J_Δ (formes PC 2011 R, 2024 N) | 1.4.3.7 | +7, +11, POULIE |
| 7 | `rot-air` | P, 3 | forme SM 2022 R : équation en θ̇, τ, ω limite, dimension de τ | 1.4.3.4, 7 (`filieres: ["SM"]`) | DERIV, +7, +11 |

## 8. Contrôles, histoire, incertitudes

- **Énigme** : cylindre plein, J_Δ = ½·M·R² = 0,010 ; creux, J_Δ = M·R² = 0,020 kg·m² (expressions données à l'élève, jamais demandées). a = g/(1 + J_Δ/(m·R²)) = 5,0
  et 3,33 m·s⁻². Pour 1,5 m : 0,77 s et 0,95 s.
- **11** : (4,0·0,10 − 0,10)/0,020 = 15. **14** : ½·2·100 = 100 rad = 15,9 tours. **15** : 0,40/0,050 = 8,0.
- **PC 2024 N** : 40·(0,020 + 100·0,01) + 100·10·0,1·sin 45° = 40,8 + 70,7 = 111,5 N·m ; θ(2) = 80 rad, d = 8 m.
- **SM 2024 N** : pente relue sur la figure, 40 rad·s⁻² ; θ̇(3) = 10 + 120 = 130 ; a_n = 0,05·130² = 845 m·s⁻² ; J_Δ = 0,80·0,05/40 = 1,0·10⁻³ kg·m². Le leurre T = P donne 1,25·10⁻³.
- **SM 2022 R** : θ̈ = 80 ; J_Δ = 0,5·10·0,06/80 − 0,5·0,06² = 1,95·10⁻³ kg·m² ; ½·80·100 = 4000 rad = 637 tours.
- **PC 2011 R** : T = 50·(10 + 0,4) = 520 N ; 𝓜 − T·r = 104,2 − 104 = 0,2 N·m ; θ̈ = 0,4/0,2 = 2 ; J_Δ = 0,10 kg·m². La réponse tient à une petite différence de deux grands
  nombres : le dire, garder toutes les décimales.
- **Histoire** : aucune accroche vérifiée [NT]. Aucune n'est inventée.
- **Points ouverts** : le jeu `poulie` ; les conceptions « + » ; ½·M·R² et M·R² donnés sans démonstration.
- **Idée à part, scène d'un type nouveau** : le manège 3D de l'ancienne leçon, pour l'étape 9.
