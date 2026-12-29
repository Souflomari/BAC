# Spec v3 : la rotation d'un solide autour d'un axe fixe (`pc/rotation`)

> Plan d'auteur pour `/pilote/rotation` (fichiers `rotation-*.js`), chapitre `rotation-axe-fixe`, filières **SM et PC**
> (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de `lois-de-newton` ; prépare [`pendules`](pendules.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M6
> (`docs/bible/02-physique.md` l. 1444-1503). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée,
> non portée : `content/pc/rotation-axe-fixe/`.
>
> **32 étapes** (30 en parcours PC), 1 manipulation, 7 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et mêmes libellés en PC (p. 11, `pc-pc.yaml` l. 304-310) et en SM (p. 12, `pc-sm.yaml` l. 319-325). **Absent en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.3.1` | « Repérer un point du solide en rotation autour d'un axe fixe par son abscisse angulaire. » | 3, 14, 21 |
| `1.4.3.2` | « Connaître l'expression de l'accélération angulaire et son unité. » | 4, 21, 24, gabarit 1 |
| `1.4.3.3` | « Connaître et exploiter les expressions des deux composantes a_N et a_T en fonction des grandeurs angulaires. » | 5, 6, 25 |
| `1.4.3.4` | « Connaître et appliquer la relation fondamentale de la dynamique dans le cas de la rotation autour d'un axe fixe pour établir l'équation différentielle du mouvement et la résoudre. » | 7 à 12, 15, 28, 29 |
| `1.4.3.5` | « Connaître l'unité du moment d'inertie. » | 10 (après la réponse), gabarit 3 |
| `1.4.3.6` | « Connaître et exploiter les caractéristiques du mouvement de rotation uniformément varié et ses équations horaires. » | 12 à 14, 21, 24, 27 |
| `1.4.3.7` | « Appliquer la deuxième loi de Newton et la relation fondamentale de la dynamique dans le cas de la rotation à un système mécanique composé de deux solides , l'un en mouvement de translation rectiligne et l'autre en rotation autour d'un axe fixe, pour établir les équations différentielles du mouvement et déterminer des grandeurs cinématiques et des grandeurs dynamiques. » | 2, 16 à 20, 22, 23, 26, 28, 30 à 32 |

TP 4 (PC p. 27, SM p. 28) : « Vérifier expérimentalement la relation fondamentale de la dynamique dans le cas de la rotation autour d'un axe fixe. » Étapes 24 à 26, gabarit 4.
`1.4.4.31` (système oscillant composé d'une translation et d'une rotation), que le référentiel rattache aussi à ce chapitre, est traitée dans [`pendules`](pendules.md).

### 1.2 Hors cadre, et pourquoi
Moment cinétique et patineuse, calcul de J_Δ par intégrale, théorème de Huygens [DÉDUIT] : l'énoncé donne J_Δ ou son expression. Roulement sans
glissement au sol [DÉDUIT]. L'énergie cinétique de rotation ½·J_Δ·θ̇² est un acquis de 1ère Bac [SEC], reprise dans `energie-pendules`.
Une résistance de l'air sur un cylindre n'est pas nommée, mais le sujet SM 2022 R l'a posée : étapes 28 et 29, bandeau « Sujet SM (pour aller plus
loin) », bouton « Passer à la suite » vers l'étape 30. En SM, la scène dit « Tombé en SM, 2022 R » : ce n'est pas un supplément. Le premier cas
(étape 27) est du `1.4.3.6` pur : il vaut pour les deux filières.

### 1.3 Ce que l'élève sait déjà
`lois-de-newton` : ΣF⃗ = m·a⃗_G, la base de Freinet, a_T = dv/dt, a_N = v²/ρ, le mouvement rectiligne uniformément varié et ses équations.
Tronc commun et 1ère Bac [SEC] : moment d'une force (intensité × distance à l'axe), abscisse angulaire, v = R·ω. Retestés aux étapes 1 et 3.

## 2. L'énigme et la chaîne des idées

**L'énigme (`cylindres-pari`).** Deux cylindres de même masse (2,0 kg) et de même rayon (10 cm) : l'un plein, l'autre creux, toute la matière au
bord. Sur chacun, un fil enroulé porte la même charge de 1,0 kg. On lâche. **La même charge, la même masse, le même rayon : que font les deux
charges ?** L'écart n'est dit qu'après le pari. Ne jamais écrire « la même force » : les deux fils ne tirent pas pareil (5,0 N et 6,7 N). (Plein : a = 5,0 m·s⁻² ; creux : a = 3,3 m·s⁻², avec g = 10 m·s⁻².)

**Le fil : « pour faire tourner, ce qui compte, c'est où l'on pousse et où est la matière. »**

1. Un angle suffit à repérer tout le solide → 2. sa vitesse θ̇, son accélération θ̈ : les mêmes pour tous les points → 3. mais v = R·θ̇, a_T = R·θ̈,
a_N = R·θ̇² dépendent de la distance à l'axe → 4. ce qui fait tourner, c'est le moment → 5. ce qui résiste, c'est J_Δ : chaque masse y compte pour m·r² → 6. ΣM_Δ = J_Δ·θ̈ → 7. moments constants : θ̈ constante, θ̇(t) est une droite → **pause, rappel** → 8. une charge et une poulie : deux
solides, deux lois, un fil → 9. la tension n'est pas le poids → 10. a = g/(1 + J_Δ/(m·R²)) → 11. le creux a le plus grand J_Δ : il descend le moins
vite → 12. le bac.

## 3. La figure-clé : la poulie et sa charge

Scène `mobile` copiée de `lois-de-newton-scenes-a.js`, **un jeu nouveau `poulie`** : un disque vu de face avec un rayon repère, un fil, une charge sur un
axe vertical, les flèches P⃗, T⃗ (sur la charge) et T⃗′ (sur la poulie) ; décors `cylindres` (deux montages côte à côte), `point` (M, M′, a⃗_T, a⃗_N),
`treuil` (plan incliné du jeu `plan` et cylindre moteur, forme PC 2024 N). **Jeu accepté le 24 décembre 2026 (voir `docs/ETAT.md`).** **Version sans ce jeu (non retenue)** : le mouvement
circulaire du jeu `couloirs` (`particule-chargee`) pour les étapes 3 à 6, le jeu `piste` vertical pour la charge, et le montage en figure fixe
(`content/pc/rotation-axe-fixe/media/`). `courbe` ou `droite` pour θ̇(t). La scène 3D « manège » de la bible n'est pas dans le kit : non reprise.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `cylindres-pari` | les deux montages arrêtés ; `reveal` : les deux charges descendent, l'une devant |
| 2 | `deux-points` | un seul disque, deux points M et M′ ; `reveal` : ils balaient le même angle |
| 3 | `acceleration` | en M, `reveal` : a⃗_T et a⃗_N |
| 4 | `ou-pousser` | deux forces égales, à mi-rayon et au bord ; `reveal` : les deux départs, l'un après l'autre |
| 5 | `inertie-pari` | quatre masses sur un plateau ; `reveal` : le départ avec des masses doubles, puis avec des distances doubles |
| 6 | `deux-lois` | la charge et la poulie séparées, le fil coupé en deux flèches |
| 7 | `retour` | les deux montages, avec J_Δ affiché |

**Ses paris** : `cylindres-pari`, `ou-pousser`, `inertie-pari`, `tension-pari`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-moment` V | Une force de 10 N, perpendiculaire à une clé, à 0,20 m de l'axe. « Son moment vaut… » | ✓ 2 N·m · ✗ 50 N·m (+1) · ✗ 10 N·m (BRAS) |
| | **1. L'énigme** | | |
| 2 | `cylindres-pari` P | Les deux cylindres, leurs masses et rayons, la même charge. « Arrive en bas la première… » | « la charge du cylindre plein » · ✗ « la charge du cylindre creux » (+2) · ✗ « aucune, elles arrivent ensemble » (MASSE). `apres` : on l'observe, on ne l'explique pas encore. Rien à l'écran ne dit avant le choix qu'une charge devance l'autre |
| | **2. Décrire la rotation** | | |
| 3 | `deux-points` Q | Un disque ; M au bord, M′ à mi-rayon. « En une seconde, M et M′ ont en commun… » | ✓ « l'angle balayé » · ✗ « la distance parcourue » (OMEGA) · ✗ « la vitesse en m·s⁻¹ » (OMEGA). `apres` : l'abscisse angulaire θ, en radians, repère tout le solide ; s = R·θ, v = R·θ̇ |
| 4 | `theta-pp` Q | L'accélération angulaire θ̈ dit de combien θ̇ change chaque seconde. Ici θ̇ passe de 4,0 à 10,0 rad·s⁻¹ en 3,0 s, régulièrement. « θ̈ = ? » | ✓ 2,0 rad·s⁻² · ✗ 3,3 rad·s⁻² (+12) · ✗ 0,50 rad·s⁻² (+3). `apres` : l'unité, des rad·s⁻¹ gagnés par seconde |
| 5 | `acceleration` D, Q | De v = R·θ̇ et a_N = v²/R. « a_N = ? » | ✓ R·θ̇² · ✗ θ̇²/R (+4, v remplacée par θ̇) · ✗ R²·θ̇² (+4, division oubliée). `apres` : a_T = dv/dt = R·θ̈ |
| 6 | `a-calc` Q | R = 0,10 m, θ̇ = 5,0 rad·s⁻¹ constante. « L'accélération de M, au bord, vaut… » | ✓ 2,5 m·s⁻² · ✗ 0 m·s⁻² (+5) · ✗ 0,50 m·s⁻² (+4 : c'est v). `apres` : a_T = 0, toute l'accélération est dirigée vers l'axe |
| | **3. Ce qui fait tourner** | | |
| 7 | `ou-pousser` P | Un disque, deux forces de même intensité, tangentes : A à mi-rayon, B au bord, appliquées l'une après l'autre. « Le disque démarre le plus vite… » | ✗ « avec A » (BRAS) · « avec B » · ✗ « avec A ou B, autant » (BRAS). `apres` : ce qui fait tourner, c'est le moment, F × distance |
| 8 | `axe-pari` Q | Une poulie sur son axe : poids P⃗ en son centre, réaction R⃗ de l'axe, un fil qui tire au bord. « Ont un moment par rapport à l'axe : » | ✓ « le fil seul » · ✗ « le fil et le poids » (DIR) · ✗ « les trois forces » (DIR). `apres` : une force dont la droite passe par l'axe ne fait pas tourner |
| | **4. Ce qui résiste** | | |
| 9 | `inertie-pari` P | Un plateau, quatre masses identiques à la distance r. Même moment à chaque essai. « Ralentit le plus le démarrage… » | ✗ « doubler les masses » (MASSE) · « doubler les distances à l'axe » · ✗ « l'un ou l'autre, autant » (+13). `apres` : ce qui résiste s'appelle le moment d'inertie J_Δ ; une petite masse m à la distance r y compte pour m·r², et les contributions s'ajoutent (donné, jamais exigé) |
| 10 | `rfd` D, Q | En translation : ΣF⃗ = m·a⃗. On remplace chaque grandeur par celle de la rotation. « On obtient… » | ✓ ΣM_Δ = J_Δ·θ̈ · ✗ ΣF = J_Δ·θ̈ (BRAS) · ✗ ΣM_Δ = m·θ̈ (MASSE) · ✗ ΣF = m·θ̈ (BRAS). Quatre options : les deux choix (F ou M, m ou J) croisés, sinon la bonne est celle qui partage un trait avec chaque leurre. `apres` : la relation fondamentale de la dynamique pour la rotation, un sens positif choisi ; J_Δ en kg·m² |
| 11 | `rfd-calc` Q | J_Δ = 0,020 kg·m². Un fil tire au bord (R = 0,10 m) avec 4,0 N ; un frottement a un moment de −0,10 N·m. « θ̈ = ? » | ✓ 15 rad·s⁻² · ✗ 20 rad·s⁻² (+14) · ✗ 25 rad·s⁻² (+7) |
| | **5. La rotation uniformément variée** | | |
| 12 | `sans-moment` Q | Un fil fait tourner la poulie de plus en plus vite ; il casse, aucun frottement. « Elle… » | ✓ « garde la même vitesse angulaire » · ✗ « ralentit et s'arrête » (RFD) · ✗ « garde la même accélération angulaire » (DERIV). `apres` : ΣM_Δ = 0 donne θ̈ = 0 |
| 13 | `mruv` D, Q | θ̈ constante, θ̇₀ et θ₀ à t = 0. « θ(t) = ? » | ✓ ½·θ̈·t² + θ̇₀·t + θ₀ · ✗ θ̈·t² + θ̇₀·t + θ₀ (+8) · ✗ θ̈·t + θ̇₀ (DERIV : c'est θ̇). `apres` : les équations de la translation, avec des angles |
| 14 | `tours` Q | Départ sans vitesse, θ̈ = 2,0 rad·s⁻². « Nombre de tours en 10 s : » | ✓ 16 · ✗ 100 (+9) · ✗ 32 (+8) |
| 15 | `rappel` V, pause | Sans la leçon sous les yeux : un disque, J_Δ = 0,050 kg·m², moments : +0,60 N·m (moteur) et −0,20 N·m (frottement). « θ̈ = ? » | ✓ 8,0 rad·s⁻² · ✗ 12 rad·s⁻² (+14) · ✗ 0,13 rad·s⁻² (RFD, relation inversée). **Position : 15/32, 47 %** |
| | **6. Une charge et une poulie** | | |
| 16 | `tension-pari` P | La charge accélère vers le bas, retenue par le fil. « La tension du fil est… » | ✗ « égale au poids » (POULIE) · « plus petite que le poids » · ✗ « plus grande que le poids » (+10). `apres` : si T = P, la charge n'accélérerait pas |
| 17 | `deux-lois` D, Q | Deux systèmes, un sens positif commun, celui de la descente. Fil sans masse : la même tension T à ses deux bouts. Charge : m·g − T = m·a. « Poulie : » | ✓ T·R = J_Δ·θ̈ · ✗ m·g·R = J_Δ·θ̈ (POULIE) · ✗ (m·g − T)·R = J_Δ·θ̈ (POULIE : la force de la charge portée sur la poulie) |
| 18 | `lien` Q | Le fil est inextensible et ne glisse pas. « Donc… » | ✓ a = R·θ̈ · ✗ a = θ̈ (OMEGA) · ✗ a = θ̈/R (+4) |
| 19 | `acc` D, Q | T = J_Δ·a/R². On remplace : m·g − J_Δ·a/R² = m·a. « a = ? » | ✓ m·g/(m + J_Δ/R²) · ✗ m·g/(m − J_Δ/R²) (+7) · ✗ (m·g − J_Δ/R²)/m (le facteur a perdu en route). `apres` : une poulie sans inertie donnerait g ; J_Δ freine |
| 20 | `deux-reglages` M | Curseurs J_Δ et m ; la charge descend. Défi : trouver un réglage qui donne a = 5,0 m·s⁻² (R = 0,10 m, g = 10 m·s⁻²). J_Δ/R² s'affiche en kilogrammes, à côté de m | Quatre réglages réussissent. `apres` : a vaut la moitié de g dès que J_Δ/R² = m, la poulie compte alors autant que la charge. Ne pas nommer le cylindre plein : l'énigme se règle à l'étape 32 |
| | **7. Au bac** | | |
| 21 | `pc24-a` Q | PC 2024 N, énoncé et données ; θ(t) = 20t². La question 1-1, qui donne le résultat, n'est montrée qu'après. « θ̈ = ? » | ✓ 40 rad·s⁻² · ✗ 20 rad·s⁻² (+8) · ✗ 40·t rad·s⁻² (DERIV) · ✗ 20·t rad·s⁻² (+8 et DERIV). Quatre options croisées. `apres` : a_G = r·θ̈ = 4 m·s⁻² |
| 22 | `pc24-geste` Q | On cherche le moment 𝓜 du moteur. « La loi du cylindre donne 𝓜, à condition de connaître d'abord… » | ✓ « la tension du câble » · ✗ « la masse du cylindre » (MASSE) · ✗ « le poids de la charge » (POULIE). `apres` : cette tension se trouve avec l'autre solide ; premier geste, écrire la loi de la charge |
| 23 | `pc24-b` modèle rédigé, Q | Question 2. La charge monte la pente ; axe vers le haut de la pente. « Sa loi s'écrit… » | ✓ T − m·g·sin α = m·a_G · ✗ T + m·g·sin α = m·a_G (+7) · ✗ T = m·a_G (+14). `apres` : cylindre, 𝓜 − T·r = J_Δ·θ̈ ; on remplace T et θ̈ = a_G/r, on trouve l'expression demandée ; 𝓜 = 1,1·10² N·m ; d = r·θ(2) = 8 m |
| 24 | `sm24-a` Q | SM 2024 N, figure 2 : θ̇ va de 10 rad·s⁻¹ à t = 0 à 20 rad·s⁻¹ à 0,25 s, en ligne droite. « θ̇ à t₁ = 3 s ? » (θ̈ vaut 40, comme à l'étape 21 : la demander ferait reconnaître le nombre) | ✓ 130 rad·s⁻¹ · ✗ 120 rad·s⁻¹ (+12) · ✗ 250 rad·s⁻¹ (+12, pente prise depuis zéro). `apres` : θ̈ = 40 rad·s⁻² ; rotation uniformément variée, accélérée |
| 25 | `sm24-b` Q | θ̇ = 130 rad·s⁻¹ à t₁ = 3 s, r = 5 cm. « a_n = ? » | ✓ 845 m·s⁻² · ✗ 6,5 m·s⁻² (+4 : carré oublié) · ✗ 2,0 m·s⁻² (+4 : c'est a_t). `apres` : a_t = r·θ̈ = 2,0 m·s⁻² |
| 26 | `sm24-c` D, Q | m = 100 g, g = 10 m·s⁻², r·θ̈ = 2 m·s⁻², la charge descend. « T = ? » | ✓ 0,80 N · ✗ 1,0 N (POULIE) · ✗ 1,2 N (+7). `apres` : la question 1-3 : J_Δ = T·r/θ̈ = 1,0·10⁻³ kg·m² |
| 27 | `sm22-a` Q | SM 2022 R, premier cas : θ̇ = 80 rad·s⁻¹ à 1 s, départ de zéro. « Nombre de tours en 10 s : » | ✓ 637 · ✗ 4000 (+9) · ✗ 1273 (+8) |
| 28 | `sm22-b` D, Q | Deuxième cas : la résistance de l'air a pour moment −k·θ̇. Les deux lois écrites, on remplace T. L'énoncé de 2-1 n'est montré qu'après. « m·g·R − k·θ̇ = ? » | ✓ (J_Δ + m·R²)·θ̈ · ✗ J_Δ·θ̈ (+11) · ✗ (J_Δ − m·R²)·θ̈ (+7). `apres` : τ = (J_Δ + m·R²)/k, un temps |
| 29 | `sm22-c` Q | « Au bout d'un long moment, la vitesse angulaire est constante. Alors ω = ? » | ✓ m·g·R/k · ✗ m·g·R/(J_Δ + m·R²) (DERIV : c'est θ̈ au départ) · ✗ k/(J_Δ + m·R²) (DERIV : c'est 1/τ). `apres` : la même forme que la charge d'un condensateur |
| 30 | `pc11-a` D, Q | PC 2011 R, question 1-1 : S₁ monte. T = m₁·(g + a), et 𝓜 − T·r = J_Δ·θ̈. « 𝓜 − m₁·(g + a)·r = ? » | ✓ J_Δ·a/r · ✗ J_Δ·a (OMEGA) · ✗ J_Δ·a·r (+4). `apres` : on multiplie par r et on isole a : l'expression demandée |
| 31 | `pc11-b` D, Q | Question 1-2 : z = 0,2·t² ; 𝓜 = 104,2 N·m ; r = 20 cm ; m₁ = 50 kg ; g = 10 m·s⁻². « J_Δ = ? » | ✓ 0,10 kg·m² · ✗ 2,2 kg·m² (+8) · ✗ 0,50 kg·m² (OMEGA). `apres` : a = 0,4 m·s⁻² ; T = 520 N, plus que le poids : ici la charge accélère vers le haut |
| 32 | `retour` Q, puis `end` | Les deux cylindres, m·R² = 0,010 kg·m² pour la charge ; J_Δ = 0,010 (plein) et 0,020 kg·m² (creux). « Pour le creux, a = ? » | ✓ 3,3 m·s⁻² · ✗ 5,0 m·s⁻² (MASSE) · ✗ 10 m·s⁻² (POULIE). `apres` : la charge du plein arrive la première. Phrase forte : « À masse égale, c'est la place de la matière qui décide. » |

Étape modèle rédigé : 23, un retour par ligne, ouverte par le premier geste (22) ; 26, 30 et 31 complétées par l'élève. Pour chaque « montrer que », le résultat donné par
l'énoncé n'apparaît qu'après la réponse.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_rotation_axe_fixe.*` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| MASSE (`repartition-masse-mal-comprise`) | la masse totale résiste | **`inertie-pari`** (2, 10, 22, 32) |
| BRAS (`moment-force-sans-bras-de-levier`) | seule l'intensité compte | **`ou-pousser`** (1, 10) |
| DIR (`moment-force-direction-vs-axe`) | toute force a un moment, où qu'elle passe | **`axe-pari`** |
| OMEGA (`omega-uniforme-vs-v-variable`) | ω et v confondues | **`deux-points`** (18, 30, 31) |
| DERIV (`cinematique-angulaire-derivees-confondues`) | θ, θ̇, θ̈ interchangeables | **`pc24-a`** (12, 13, 29) |
| RFD (`relation-fondamentale-mal-appliquee`) | il faut un moment pour continuer ; relation inversée | **`sans-moment`** (15) |
| POULIE (bible M6) | la poulie n'est qu'un renvoi, T = P | **`tension-pari`** (17, 22, 26, 32) |
| +1, +2 | F/d ; la matière au bord aide à tourner | `sav-moment` ; `cylindres-pari` |
| +3 | rad·s⁻¹ et rad·s⁻² confondus, pente inversée | `theta-pp`, gabarit 4 |
| +4 | a_T, a_N, R au numérateur ou au dénominateur | `acceleration`, `a-calc`, `lien`, `sm24-b`, `pc11-a` |
| +5 | vitesse constante, accélération nulle | **`a-calc`** |
| +6 | unité de J_Δ (kg, kg·m) | gabarit 3 |
| +7 | signe d'un moment ou d'une force | `rfd-calc`, `acc`, `pc24-b`, `sm24-c`, `sm22-b` |
| +8, +9 | ½ oublié ou dérivée mal prise ; radians comptés comme des tours | `mruv`, `tours`, `pc24-a`, `sm22-a`, `pc11-b` |
| +10, +11 | T > P à la descente ; l'inertie de la charge oubliée | `tension-pari` ; `sm22-b` |
| +12 | valeur initiale oubliée | `theta-pp`, `sm24-a` |
| +13, +14 | la distance compterait comme la masse, sans carré ; une force ou un moment résistant oublié | **`inertie-pari`** ; `rfd-calc`, `rappel`, `pc24-b` |

`moment-inertie-additivite-erronee` : gabarit 3 (J du cylindre et de deux masselottes). `energie-cinetique-rotation-formule-fausse` et
`pendule-pesant-…` : `energie-pendules` et `pendules`.

## 6. Au bac (B6)

La rotation seule est rare : deux sujets PC et deux sujets SM. Les quatre servent.

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2024 N](https://www.alloschool.com/element/145763), partie 2 (2,25 pts) | exemple commenté : 21 à 23 | lu sur image |
| [SM 2024 N](https://www.alloschool.com/element/145748), partie 1, question 1 (1,5 pt) | complété : 24 à 26 | lu sur image |
| [SM 2022 R](https://www.alloschool.com/element/136617), partie I (2,75 pts) | complété : 27 ; bandeau : 28, 29 | lu sur image |
| [PC 2011 R](https://www.alloschool.com/element/94449), première situation (2,25 pts) | complété : 30, 31 | lu sur image |

**PC 2024 N.** « 1-L'équation horaire du mouvement d'un point du cylindre s'écrit : θ(t) = 20t² avec θ en rad et t en s. » « 1-1- Vérifier que
l'accélération du mouvement de G est : a_G = 4 m.s⁻². (0,5 pt) » « 1-2- Déterminer la distance d parcourue par G pendant les deux premières secondes.
(0,75 pt) » « 2- En appliquant la deuxième loi de Newton et la relation fondamentale de la dynamique dans le cas de la rotation au système mécanique
{(C); (𝒞)}, montrer que 𝓜 = (a_G/r)(J_Δ + m.r²) + mgr sin α. Calculer la valeur de 𝓜. (1 pt) » (La lettre du cylindre se lit mal sur le scan ;
la transcription du dépôt écrit (𝒮), le second lecteur lit plutôt (𝒞). La leçon dit « le cylindre » et met […] à la place de la lettre.) Données : g = 10 m.s⁻² ; r = 10 cm ; m = 100 kg ;
α = 45° ; J_Δ = 2.10⁻² kg.m².

**SM 2024 N.** « 1-1- Déterminer, en justifiant votre réponse, la nature du mouvement de la poulie (P) et calculer son accélération angulaire θ̈.
(0,5 pt) » « 1-2- Calculer, à l'instant t₁ = 3s, la valeur de l'accélération tangentielle a_t et celle de l'accélération normale a_n du mouvement de
M. (0,5 pt) » « 1-3- Montrer par étude dynamique que J_Δ = 10⁻³ kg.m². (0,5 pt) »

**SM 2022 R.** « 1-3-Trouver le nombre de tours effectués par le cylindre pendant les dix premières secondes (10 s) . (0,5pt) » « 2-1-Montrer que
l'équation différentielle du mouvement du cylindre vérifiée par la vitesse angulaire θ̇ s'écrit : dθ̇/dt + (1/τ).θ̇ = A où τ est le temps
caractéristique du mouvement et A une constante exprimée en fonction des grandeurs nécessaires. (0,5pt) » « 2-3- […] Exprimer ω en fonction de m, g, R
et k. (0,25pt) »

**PC 2011 R.** « 1-1- En appliquant la deuxième loi de Newton et la R.F.D en cas de rotation sur le système (Poulie , S₁ , fil), montrer que
l'accélération a_G1 du mouvement de G₁ est : a_G1 = (M.r − m₁.g.r²)/(m₁.r² + J_Δ) . » (1,5 ; la formule imprime un « M » droit, le texte un 𝓜) « 1-2- L'étude Expérimentale du mouvement de G₁, a permis
d'établir l'équation horaire z = 0,2.t², avec z en mètre et t en seconde. Déterminer le moment d'inertie J_Δ. » (0,75)

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. 15 ou 20 % sur ce qui se calcule depuis une lecture. Rejet : une erreur classique à moins de 1,15 fois la tolérance ; θ̇ > 200 rad·s⁻¹ (exercice 7) ; a hors de [1,5 ; 8,5] ou, avec la figure, de [1,8 ; 6,5], et a proche de 5 (exercice 5). Poids R / E / P : PC
50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `rot-cinematique` | R, 1 | θ(t) ou θ̇(t) donnée : θ̈, nature, θ à t, nombre de tours | 1.4.3.1, 2, 6 | +8, +9, DERIV |
| 2 | `rot-acceleration` | R, 1 | R, θ̇, θ̈ : v, a_T, a_N d'un point ; comparer deux points | 1.4.3.3 | +4, +5, OMEGA |
| 3 | `rot-moments` | R, 2 | deux forces et un frottement sur un solide : lesquels ont un moment ? ΣM_Δ, puis θ̈ ; d'où viennent les kg·m² ; variante : disque et deux masselottes, l'expression de J_Δ donnée dans l'énoncé | 1.4.3.4, 5 | DIR, BRAS, MASSE, +6, +14, additivité |
| 4 | `rot-frein` | E, 2 | enregistrement de θ̇(t), points avec dispersion, d'une poulie sous un moment connu, puis libre : θ̈ par la pente, J_Δ, couple de frottement, tours jusqu'à l'arrêt ; dire quoi mesurer pour vérifier la relation (TP 4) | 1.4.3.4, 6 | RFD, +3, +9, +12 |
| 5 | `rot-charge` | P, 3 | charge suspendue et cylindre : la loi du cylindre, a, T, J_Δ depuis une droite θ̇(t) | 1.4.3.6, 7 | POULIE, +11, +12 |
| 6 | `rot-treuil` | P, 3 | moteur qui monte une charge, verticale ou sur une pente : a, T, 𝓜 (formes PC 2011 R, 2024 N) | 1.4.3.7 | +7, +11, POULIE |
| 7 | `rot-air` | P, 3 | forme SM 2022 R : équation en θ̇, τ, ω limite, tension au départ et à la fin | 1.4.3.4, 7 (`filieres: ["SM"]`) | DERIV, +7, +11 |

## 8. Contrôles, histoire, incertitudes

- **Énigme** : tensions m·(g − a) = 5,0 et 6,7 N ; cylindre plein, J_Δ = ½·M·R² = 0,010 ; creux, J_Δ = M·R² = 0,020 kg·m² (expressions données à l'élève, jamais demandées). a = g/(1 + J_Δ/(m·R²)) = 5,0
  et 3,33 m·s⁻². Pour 1,5 m : 0,77 s et 0,95 s.
- **11** : (4,0·0,10 − 0,10)/0,020 = 15. **14** : ½·2·100 = 100 rad = 15,9 tours. **15** : 0,40/0,050 = 8,0.
- **PC 2024 N** : 40·(0,020 + 100·0,01) + 100·10·0,1·sin 45° = 40,8 + 70,7 = 111,5 N·m ; θ(2) = 80 rad, d = 8 m.
- **SM 2024 N** : pente relue sur la figure, 40 rad·s⁻² ; θ̇(3) = 10 + 120 = 130 ; a_n = 0,05·130² = 845 m·s⁻² ; J_Δ = 0,80·0,05/40 = 1,0·10⁻³ kg·m². 
- **SM 2022 R** : θ̈ = 80 ; J_Δ = 0,5·10·0,06/80 − 0,5·0,06² = 1,95·10⁻³ kg·m² ; ½·80·100 = 4000 rad = 637 tours.
- **PC 2011 R** : T = 50·(10 + 0,4) = 520 N ; 𝓜 − T·r = 104,2 − 104 = 0,2 N·m ; θ̈ = 0,4/0,2 = 2 ; J_Δ = 0,10 kg·m². La réponse tient à une petite différence de deux grands
  nombres : le dire, garder toutes les décimales. Leurres de 31 : a = 0,2 donne T = 510 N, (104,2 − 102)/1 = 2,2 ; θ̈ pris égal à a donne 0,2/0,4 = 0,50.
- **Histoire** : aucune accroche vérifiée [NT]. Aucune n'est inventée.
- **Points ouverts** : le jeu `poulie` ; les conceptions « + » ; ½·M·R² et M·R² donnés sans démonstration.
- **Idée à part, scène d'un type nouveau** : le manège 3D de l'ancienne leçon, pour l'étape 9.

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Énigme** : « la même force » était faux (5,0 et 6,7 N) et l'écart était annoncé avant le pari. Les deux sont corrigés.
- **Paris** : `inertie-pari` répétait l'énigme ; il oppose maintenant masse et distance. `ou-pousser` offre enfin l'option « autant », celle de l'élève qui ne regarde que l'intensité.
- **Moment d'inertie** : m·r² et l'addition des contributions sont donnés à l'étape 9, puisque la leçon s'en sert ; ils restent hors de ce qui est exigé.
- **Au bac** : plus aucune question ne demande un résultat que l'énoncé affiche. Un « premier geste » ouvre l'exemple commenté ; la question à 1,5 point de PC 2011 R a son étape. Le premier cas de
  SM 2022 R sort du bandeau.
- **Étiquettes et renvois** : étapes 4, 8, 11, 15, 24 et 28 ; tableau 1.1 refait ; gabarit 4 devenu expérimental.
- **Transcriptions** : SM 2022 R (partie I) et SM 2024 N (partie 1) sont déposées dans [`rotation-axe-fixe.md`](../../sujets/pc/rotation-axe-fixe.md).

### 9.1 Corrections avant l'écriture (relecture critique du plan, scans rouverts)

- **Options reconnaissables à leur forme.** Dans dix étapes, la bonne réponse était celle qui partageait un trait avec chaque leurre (`theta-pp`, `acceleration`, `a-calc`, `rfd`, `mruv`, `deux-lois`, `acc`,
  `pc24-a`, `sm22-c`) ou la réunion des deux autres (`pc24-geste`). Leurres refaits ; `rfd` et `pc24-a` passent à quatre options croisées.
- **`pc24-geste`** : commencer par le cylindre n'est pas faux, l'ordre des deux lois est libre. La question demande maintenant la grandeur qui manque.
- **`deux-reglages`** disait « c'est le cylindre plein de l'énigme » : la réponse de l'étape 32 était donnée douze étapes avant. Il dit pourquoi a vaut la moitié de g.
- **`sm24-a`** : θ̈ vaut 40 rad·s⁻² comme dans PC 2024 N, trois étapes plus tôt. On demande θ̇ à 3 s, qui passe par θ̈ ; `sm24-b` en part.
- **`rappel`** : le leurre 0,020 (relation multipliée) devient 0,13 (relation inversée), l'erreur que nomme la conception RFD.
- **Citation PC 2011 R** : la formule imprimée porte un « M » droit.
- **Points réglés** : a = m·g/(m + J_Δ/R²) est démontrée à l'étape 19. **Laissés hors de la leçon** : la patineuse et le tabouret (moment cinétique, hors cadre), toute accroche historique (aucune source vérifiée).

### 9.2 Changements pendant l'écriture

- **Unités dans les exercices** : le champ d'une réponse affiche son unité. Demander « l'unité de θ̈ », « l'unité de J_Δ » ou « la dimension de τ »
  aurait été une question dont la réponse est à l'écran. On demande ce que dit θ̈ constante, d'où viennent les kg·m², et la tension en régime permanent.
- **`theta-pp`** : θ̇ part de 4,0 (et non 2,0) ; la réponse était écrite dans le texte.
- **`sans-moment`** : le disque accélère tant que le fil tire. À vitesse constante, la scène aurait montré l'idée fausse que l'étape réfute.
- **Citation PC 2011 R, 1-2** : le scan écrit « L'étude Expérimentale », une virgule et « 0,2.t² » ; la copie du dépôt, qui l'avait lissée, est corrigée.
- **Exercices** : un tirage où une erreur classique tombe dans la tolérance est refait (dans l'exercice 5, « T = P » ou « T = m·a » était parfois noté juste).
- **`pc24-geste`** : « le poids du cylindre » devient « le poids de la charge » : deux options sur trois finissaient par « du cylindre », la bonne non.

### 9.3 Laissé, avec la raison

- ½·M·R² et M·R² sont donnés sans démonstration : le cadre les fournit dans l'énoncé.
- Les conceptions du §5 marquées « + » viennent de la logique des calculs, pas d'une étude : à valider par un enseignant.
- La patineuse et l'histoire restent hors de la leçon (§9.1). Le pendule de torsion et le pendule pesant attendent leurs leçons.

