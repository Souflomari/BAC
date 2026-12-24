# Spec v3 : la chute verticale, sans et avec frottement (`pc/chute-verticale`)

> Plan d'auteur pour `/pilote/chute-verticale` (fichiers `chute-verticale-*.js`), chapitre `chute-mouvements-plans`, pour **toutes les
> filières** (la SVT s'arrête à l'étape 12). Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> [`09`](../09-regles-du-mouvement.md). Fiche : bible M2 (`docs/bible/02-physique.md` l. 1122-1211). Sujets :
> `docs/sujets/pc/chute-mouvements-plans.md`. Leçon minée, non portée : `content/pc/chute-mouvements-plans/`. Même chapitre :
> [`mouvement-plan`](mouvement-plan.md), [`particule-chargee`](particule-chargee.md), [`satellites`](satellites.md).
>
> **40 étapes**, 1 manipulation, 8 gabarits. SVT : 12 étapes et la fin ; le reste sous bandeau « pour aller plus loin ».

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 10, SM p. 11 | SVT p. 9 | Libellé (PC) | Étapes |
|---|---|---|---|
| `1.4.2.1` | absent | « Connaître et exploiter les deux modèles de frottement fluide : F⃗ = −k.v.i⃗ et F⃗ = −k.v².i⃗ . » | 13, 14, 26 |
| `1.4.2.2` | absent | « Exploiter la courbe v_G = f(t) pour déterminer : * la vitesse limite v_l * le temps caractéristique τ. * le régime initial et le régime permanent. » | 15, 20 à 23, 33 |
| `1.4.2.3` | absent | « Appliquer la deuxième loi de Newton pour établir l'équation différentielle du mouvement du centre d'inertie d'un solide en chute verticale avec frottement. » | 16, 17, 24, 25, 32 |
| `1.4.2.4` | absent | « Connaître et appliquer la méthode d'Euler pour la résolution approchée d'une équation différentielle. » | 28 à 31, 36 à 38 |
| `1.4.2.5` | `1.4.2.1` | « Définir la chute libre verticale. » | 3, 4, 11 |
| `1.4.2.6` | `1.4.2.2` | « Appliquer la deuxième loi de Newton pour établir l'équation différentielle du mouvement du centre d'inertie d'un solide en chute libre verticale et la résoudre. » | 5, 6 |
| `1.4.2.7` | `1.4.2.3` | « Connaître et exploiter les caractéristiques du mouvement rectiligne uniformément varié et ses équations horaires. » | 1, 6 à 9, 12 |
| `1.4.2.8` | `1.4.2.4` | « Exploiter le diagramme de la vitesse v_G = f(t). » | 10, 11 |

- **Les identifiants ne se correspondent pas** : `1.4.2.1` désigne les frottements en PC et SM, la chute libre en SVT. Chaque gabarit porte un objet
  `capacites` par filière.
- `1.4.2.9` (SVT `1.4.2.5`), « Choisir le référentiel convenable à l'étude du mouvement. », va dans `satellites` ; en SVT, il reste à
  `lois-de-newton` (étape `referentiel`).
- TP PC p. 27, SM p. 28 : « 2- Chute verticale avec frottement. », objectif « Mettre en évidence l'influence des frottements sur la chute verticale d'un
  solide dans des fluides. » Le gabarit 3 le reprend. SVT : pas d'annexe de TP.

### 1.2 Hors de cette leçon
- Projectile : `mouvement-plan`. Travail et énergie d'un corps qui tombe : autre partie du programme.
- Solution v(t) = v_ℓ·(1 − e^(−t/τ)) [DÉDUIT] : aucun libellé ne demande de la trouver ; un sujet l'a fait **vérifier** (2012 N, 0,75 pt). L'`apres` de l'étape 20
  la montre, sans l'exiger ; le calcul est celui de `dipole-rc` (`verif`).
- Viscosité, formule de Stokes k = 6πηr [DÉDUIT] : donnée par le sujet quand elle sert (2012 N). Jamais à retenir.
- Archimède : rappelée à l'étape 24 (« l'intensité de la poussée d'Archimède vaut le poids du liquide déplacé », mots du sujet 2018 N). Niveau scolaire où
  elle est enseignée : [À VÉRIFIER].

### 1.3 Ce que l'élève sait déjà
- `lois-de-newton` : la méthode, ΣF⃗ = m·a⃗_G, la nature d'un mouvement, les équations horaires quand a est constante.
- `mouvement-plan`, s'il est fait : le mot « chute libre », a⃗_G = g⃗, la masse sans effet. **Appui, pas prérequis** : les étapes 3 à 5 se comprennent seules.
- `dipole-rc` : τ lu avec la tangente à l'origine, régimes, 5τ, équation y′ + y/τ = constante, et la courbe construite par petits pas (étape `pas`), sans le nom
  d'Euler. Le lien est dit **après** (étapes 17 et 28), jamais supposé.

## 2. L'énigme et la chaîne des idées

**L'énigme (`pluie-pari`).** Une goutte de pluie tombe d'un nuage, à 1500 m. Si seul le poids agissait, elle toucherait le sol à √(2·10·1500) ≈ 173 m·s⁻¹, plus de
600 km·h⁻¹. Une goutte de 3 mm tombe à environ 8 m·s⁻¹, soit 30 km·h⁻¹ [S] (<https://en.wikipedia.org/wiki/Drop_(liquid)>, qui cite un modèle numérique ; source
primaire à chercher, voir §8). **Où est passée l'accélération ?** Verdict à l'étape 15, transfert à l'étape 39.

**Le fil : « le frottement grandit avec la vitesse, jusqu'à égaler le poids. »**

1. Sans air, tout tombe pareil → 2. chute libre : seul le poids agit, même en montant → 3. a = −g ou +g selon l'axe, jamais zéro, même au sommet → 4. v(t) est
une droite de pente ±g → 5. dans un fluide, f⃗ s'oppose à la vitesse et grandit avec elle : l'accélération diminue → 6. quand f = P, l'accélération est nulle et
la vitesse ne change plus → 7. l'équation donne v_ℓ = m·g/k : ici, la masse compte → **pause, rappel** → 8. τ se lit avec la tangente, v_ℓ sur le palier →
9. Archimède change le départ et le palier, pas τ → 10. avec v², une racine → 11. l'équation donne a si l'on connaît v : on avance pas à pas (Euler) →
12. le bac → 13. la goutte.

**Valeurs de la leçon** (inventées, et dites telles) : g = 10 m·s⁻² ; balle lancée à 8,0 m·s⁻¹ ; bille m = 50 g, k = 0,25 kg·s⁻¹, Archimède négligée comme dans
le sujet 2020 N, donc v_ℓ = 2,0 m·s⁻¹, τ = 0,20 s, dv/dt = 10 − 5·v. Aucune ne donne la réponse d'un sujet utilisé au §6.

## 3. La figure-clé : la bille, ses flèches, sa courbe

Scène `mobile` (`lois-de-newton-scenes-a.js`) avec **un jeu nouveau `chute`** : une colonne verticale graduée, une bille, un axe, les flèches P⃗, f⃗ (puis F⃗_A) et
v⃗ d'échelles séparées. À côté, la courbe v(t) de `couple` (`dipole-rc-scenes-d.js`), liée par le **même `t`** (deux vues, un paramètre). Les longueurs
de flèches se calculent par l'état exact v(t), jamais par l'animation. Le lecteur commun accélère et freine : le jeu défait cet adoucissement (fonction `lin` de
`particule-chargee-scenes-a.js`), sinon la vitesse constante serait fausse.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `apollo-pari` | marteau et plume tenus à la même hauteur ; `reveal` : ils touchent le sol ensemble |
| 2 | `sommet-pari` | une balle lancée vers le haut, arrêtée au sommet ; `reveal` : la flèche a⃗, vers le bas |
| 3 | `diagramme` | la droite v_z(t) se trace à côté de la balle |
| 4 | `fleches-pari` | la bille est dans le fluide, P⃗ et f⃗ au départ ; `reveal` : f⃗ grandit, la courbe s'aplatit |
| 5 | `vlim-pari` | la bille tombe à vitesse constante, f⃗ cachée ; `reveal` : f⃗ aussi longue que P⃗ |
| 6 | `masse-pari` | une seconde bille, même taille, masse double ; `reveal` : son palier, deux fois plus haut |
| 7 | `tau` | la tangente à l'origine et la ligne du palier |
| 8 | `archimede` | la flèche F⃗_A ; `reveal` : palier et pente au départ plus bas, même τ |
| 9 | `trop-vite` | la bille entre dans le fluide à 4,0 m·s⁻¹ ; `reveal` : f⃗ plus longue que P⃗, la courbe descend vers le palier |
| 10 | `euler-v` | les premiers pas d'Euler sur la courbe |
| 11 | `pas-pari` | pas deux fois plus petit ; `reveal` : les points se rapprochent de la courbe |

**Ses six paris** : 1, 2, 4, 5 (l'idée centrale), 6 et 11 ; `trop-vite` (9) est un transfert.

**Autres scènes, toutes existantes** : `courbe` (`dipole-rc-scenes-b.js` : paramètres `curve`, `Eline`, `tan`, `trans`, `pas`, `exact`), avec v(t) à la place de u_C(t) et
deux jeux de figures de sujets (`24n`, `18n`) ; `droite` (`lois-de-newton-scenes-c.js`) pour les étapes 10 et 11 ; `table` ou `calcul` pour les tableaux d'Euler ; `quiz`, `end`.
Aucun type de scène nouveau.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-mruv` V | Un chariot roule à 3,0 m·s⁻¹. Il prend une accélération constante de 2,0 m·s⁻², dans le sens du mouvement. « Au bout de 4,0 s, v = ? » | ✓ 11 m·s⁻¹ · ✗ 8,0 m·s⁻¹ (+1) · ✗ 14 m·s⁻¹ (+1, rôles échangés) |
| | **1. L'énigme** | | |
| 2 | `pluie-pari` P | Une goutte de pluie, un nuage à 1500 m. Elle tombe depuis longtemps. « Entre 500 m d'altitude et le sol, sa vitesse… » | ✗ « augmente encore » (AIND) · « ne change presque plus » · ✗ « diminue » (+2). `apres` : pari noté, sans verdict ; l'étape 15 le tranche. Les deux nombres de l'énigme, l'un calculé, l'autre observé |
| | **2. Sans l'air** | | |
| 3 | `apollo-pari` P, histoire | Sur la Lune, sans air, un astronaute lâche un marteau et une plume, de la même hauteur. « Le premier au sol est… » | ✗ « le marteau » (MASSE) · ✗ « la plume » (+3) · « aucun : ils arrivent ensemble ». `apres` : filmé pendant la mission Apollo 15 |
| 4 | `definition` Q | Un corps est en chute libre quand seul son poids agit. Une balle quitte la main vers le haut ; on néglige l'air. « Elle est en chute libre… » | ✓ « en montant et en descendant » · ✗ « seulement en descendant » (+4) · ✗ « seulement à partir du sommet » (+4) |
| 5 | `ed-libre` D, Q | Système {balle}, référentiel terrestre supposé galiléen, axe (Oz) vers le haut. P⃗ = m·a⃗_G. « En projection sur (Oz)… » | ✓ dv_z/dt = −g · ✗ dv_z/dt = g (SIGNE) · ✗ dv_z/dt = −m·g (POIDS). `apres` : m s'est simplifiée ; c'est le marteau et la plume |
| 6 | `horaires` D, Q | v_z = −g·t + v₀. On cherche la fonction dont la dérivée est v_z. « z(t) = ? » | ✓ −½·g·t² + v₀·t + z₀ · ✗ −g·t² + v₀·t + z₀ (+5) · ✗ −½·g·t² + v₀ + z₀ (+5). `apres` : mouvement rectiligne uniformément varié |
| 7 | `sommet-pari` P | La balle, lancée à 8,0 m·s⁻¹, arrêtée à l'image au sommet : v_z = 0. « Au sommet, son accélération est… » | ✗ « nulle » (SOMMET) · ✗ « dirigée vers le haut » (+4) · « dirigée vers le bas ». `apres` : le poids n'a pas disparu ; sinon elle resterait en l'air |
| 8 | `hauteur` V | Sans regarder les étapes d'avant : lancée à 8,0 m·s⁻¹ depuis z₀ = 0. « Hauteur du sommet : » | ✓ 3,2 m · ✗ 6,4 m (+5, ½ oublié) · ✗ 0,80 m (+6, la date prise pour la hauteur). `apres` : v_z = 0 donne t = 0,80 s, puis z. **Pause du parcours SVT : 8/13, 62 %** |
| 9 | `axe-bas` Q | Même lancer, mais l'axe est orienté vers le bas. « v_z(t) = ? » | ✓ g·t − v₀ · ✗ −g·t + v₀ (SIGNE) · ✗ g·t + v₀ (SIGNE). `apres` : l'axe choisi, chaque signe suit ; la balle, elle, fait la même chose |
| 10 | `diagramme` Q | Axe vers le haut : la droite v_z(t), de 8 à −8 m·s⁻¹ entre 0 et 1,6 s. « À t = 1,2 s, la balle… » | ✓ « descend » · ✗ « monte » (+7) · ✗ « est au sommet » (+7). `apres` : la pente de la droite est l'accélération, −10 m·s⁻², avant comme après le sommet ; montée et descente durent 0,80 s chacune |
| 11 | `pente-libre` Q, sujet PC 2021 N | Figure 2 du sujet, phase 1, et la question 1.2 citée. « La bonne justification est… » | ✓ « oui : la pente de la droite vaut g » · ✗ « oui : la droite passe par l'origine » (+8) · ✗ « non : la vitesse ne cesse d'augmenter » (+8) |
| 12 | `bac23-libre` Q, sujet PC 2023 N | Énoncé, 1-1 rédigée : v_z = −10·t + 12, z = −5·t² + 12·t ; 1-2-1 rédigée : h = 7,2 m. « 1-2-2 : v_OZ = ? » | ✓ −12 m·s⁻¹ · ✗ +12 m·s⁻¹ (SIGNE) · ✗ 0 m·s⁻¹ (SOMMET). `apres` : z = 0 pour t = 2,4 s. En SVT : « Sujet PC, notion à ton programme » |
| | **3. Dans un fluide** (SVT : bandeau « Programme PC et SM seulement, hors examen SVT (pour aller plus loin) », bouton « Passer à la fin ») | | |
| 13 | `fleches-pari` P | Une bille lâchée dans un fluide. f⃗ est opposée à v⃗ et grandit avec elle. « Pendant qu'elle prend de la vitesse, son accélération… » | ✗ « augmente aussi » (AIND) · ✗ « reste égale à g » (+9) · « diminue » |
| 14 | `modeles` Q | Deux modèles : f = k·v (faible vitesse), f = k·v² (vitesse plus grande). « La vitesse double. Avec f = k·v², f devient… » | ✓ « quatre fois plus grande » · ✗ « deux fois plus grande » (+10) · ✗ « huit fois plus grande » (+10). `apres` : k n'a pas la même unité dans les deux modèles ; au bac, le modèle est donné |
| 15 | `vlim-pari` P | La bille tombe maintenant à vitesse constante. « Alors f est… » | ✗ « plus petite que P » (+11) · « égale à P » · ✗ « nulle » (FDISP). `apres` : somme nulle, vitesse constante. Phrase forte : « Le frottement grandit jusqu'à égaler le poids. » Verdict de la goutte |
| 16 | `ed` D, Q | Axe vers le bas, f = k·v, Archimède négligée. m·g − k·v = m·dv/dt. « On obtient : » | ✓ dv/dt + (k/m)·v = g · ✗ dv/dt − (k/m)·v = g (SIGNE) · ✗ dv/dt + (k/m)·v = m·g (POIDS) |
| 17 | `vlim` D, Q | Vitesse constante, donc dv/dt = 0. « v_ℓ = ? » | ✓ m·g/k · ✗ m/k (+12) · ✗ k/(m·g) (+12). `apres` : 0,050 × 10/0,25 = 2,0 m·s⁻¹. Le condensateur obéissait à la même équation |
| 18 | `masse-pari` P | Deux billes de même taille, même fluide, même k ; l'une a une masse double. « Sa vitesse limite est… » | ✗ « la même » (MASSE-J) · « deux fois plus grande » · ✗ « deux fois plus petite » (+13). `apres` : sans air la masse ne compte pas ; avec frottement, elle compte. C'est l'air qui sépare la plume du marteau |
| 19 | `rappel` V, pause | Sans la leçon sous les yeux : m = 20 g, k = 0,10 kg·s⁻¹. « v_ℓ = ? » | ✓ 2,0 m·s⁻¹ · ✗ 0,20 m·s⁻¹ (+12) · ✗ 2000 m·s⁻¹ (+14, grammes). **Position : 19/40, 48 %** |
| | **4. Lire la courbe** | | |
| 20 | `tau` Q | La courbe v(t), le palier, la tangente à l'origine, sur quadrillage. τ : l'instant où la tangente coupe le palier. « τ = ? » | ✓ 0,20 s · ✗ 1,0 s (+15, palier atteint) · ✗ 0,14 s (+15, moitié du palier). `apres` : à τ, v vaut 63 % de v_ℓ (départ sans vitesse) |
| 21 | `regimes` Q | La même courbe, coupée en deux par un trait à 5τ. « Pendant le régime permanent… » | ✓ « v est constante et a est nulle » · ✗ « v est nulle et a est constante » (FDISP) · ✗ « v augmente et a est constante » (AIND). `apres` : avant, régime initial |
| 22 | `tau-g` D, Q | τ = m/k et v_ℓ = m·g/k. Une autre bille, Archimède négligée : v_ℓ = 3,0 m·s⁻¹. « τ = ? » | ✓ 0,30 s · ✗ 0,20 s (+16) · ✗ 30 s (+16). `apres` : v_ℓ = g·τ ; la tangente à l'origine a pour pente g |
| 23 | `reglages` M | Curseurs m et k ; v_ℓ, τ et la courbe. Défi : v_ℓ = 4,0 m·s⁻¹ sans toucher à m (50 g) | Réussi quand v_ℓ affichée vaut 4,0 avec m = 50 g (k = 0,125 kg·s⁻¹, pas de 0,025). Si m a changé, le message le dit. `apres` : τ a doublé aussi |
| 24 | `archimede` Q | Dans un liquide, F⃗_A pousse vers le haut ; elle ne dépend pas de v. « On ne la néglige plus. Elle change… » | ✓ « le palier et la pente au départ » · ✗ « seulement le temps caractéristique » (ARCH) · ✗ « seulement la pente au départ » (ARCH) |
| 25 | `volume` D, Q | F_A = ρ_l·V·g et m = ρ_s·V. m·g − F_A − k·v = m·dv/dt. « Sans vitesse, dv/dt vaut… » | ✓ g·(1 − ρ_l/ρ_s) · ✗ g·ρ_l/ρ_s (ARCH) · ✗ g·(1 − ρ_s/ρ_l) (ARCH). `apres` : dv/dt + v/τ = g·(1 − ρ_l/ρ_s), τ = m/k |
| 26 | `quadratique` D, Q | f = k·v², Archimède négligée. m·g = k·v_ℓ². « v_ℓ = ? » | ✓ √(m·g/k) · ✗ m·g/k (+10) · ✗ (m·g/k)² (+10) |
| 27 | `trop-vite` P | La bille de 50 g entre dans le fluide à 4,0 m·s⁻¹ ; sa vitesse limite est 2,0 m·s⁻¹. « Son accélération est dirigée… » | ✗ « vers le bas » (+17) · « vers le haut » · ✗ « nulle part : elle est nulle » (+17). `apres` : elle descend toujours, en ralentissant, vers 2,0 m·s⁻¹. C'est le parachute qui s'ouvre |
| | **5. Avancer pas à pas** | | |
| 28 | `euler-idee` Q, histoire | On connaît v à un instant ; l'équation donne a. Pendant un temps court Δt, on fait comme si a ne changeait pas. « v à la fin du pas : » | ✓ v + a·Δt · ✗ v + a (EUL-D) · ✗ a·Δt (+18). `apres` : Euler, XVIIIᵉ siècle ; dans la leçon sur le condensateur, tu avançais déjà ainsi |
| 29 | `euler-a` Q | dv/dt = 10 − 5·v, Δt = 0,05 s. Ligne 0 : v = 0, a = 10. Ligne 1 : v = 0,50 m·s⁻¹. « a₁ = ? » | ✓ 7,5 m·s⁻² · ✗ 10 m·s⁻² (EUL-P) · ✗ 2,5 m·s⁻² (+18, terme constant oublié) |
| 30 | `euler-v` Q | Le tableau, complété jusqu'à a₁. « v₂ = ? » | ✓ 0,88 m·s⁻¹ · ✗ 1,00 m·s⁻¹ (EUL-P, a₀ repris) · ✗ 8,0 m·s⁻¹ (EUL-D). `apres` : lignes 3 et 4 : 1,16 puis 1,37 |
| 31 | `pas-pari` P | À t = 0,20 s, Euler donne 1,37 ; la valeur exacte est 1,26. On prend un pas deux fois plus petit. « L'écart… » | ✗ « ne change pas » (+19) · « diminue de moitié environ » · ✗ « disparaît » (EUL-V). `apres` : pas de 0,10 ; 0,05 ; 0,02 s, écarts de 0,24 ; 0,10 ; 0,04. Une valeur **approchée**, toujours |
| | **6. Au bac** | | |
| 32 | `bac24-geste` modèle rédigé, Q | PC 2024 N, énoncé et question 1. « Premier geste : » | ✓ « choisir le système et faire le bilan des trois forces » · ✗ « écrire v(t) sous forme d'exponentielle » (+20) · ✗ « lire v_ℓ et τ sur la courbe de la figure » (+20). `apres` : question 1 rédigée ligne à ligne, avec τ = m_B/μ |
| 33 | `bac24-lire` Q | Figure 2 redessinée ; v_ℓ et τ non écrits. « 2-3 : a₀ = ? » | ✓ 7,0 m·s⁻² · ✗ 10 m·s⁻² (ARCH, a₀ = g) · ✗ 0,070 m·s⁻² (+15, produit). `apres` : v_ℓ = 0,70 m·s⁻¹, τ = 0,10 s, pente de (T) |
| 34 | `bac24-mu` Q | Question 3, première moitié. « μ = ? » | ✓ 5,0·10⁻² kg·s⁻¹ · ✗ 50 kg·s⁻¹ (+14) · ✗ 5,0·10⁻⁴ kg·s⁻¹ (+16, m·τ) |
| 35 | `bac24-rho` Q | Question 3, seconde moitié : a₀ = g·(1 − ρ_L/ρ_B). « ρ_L = ? » | ✓ 1,66·10³ kg·m⁻³ · ✗ 3,87·10³ kg·m⁻³ (ARCH, « 1 − » oublié) · ✗ 7,89·10³ kg·m⁻³ (ARCH, rapport inversé) |
| 36 | `bac18-a` Q | PC 2018 N, question 4 et son tableau : l'élève complète. « a₃ = ? » | ✓ 6,93 m·s⁻² · ✗ 9,26 m·s⁻² (EUL-P) · ✗ 2,33 m·s⁻² (+18) |
| 37 | `bac18-v` Q | Même tableau. « v₄ = ? » | ✓ 0,161 m·s⁻¹ · ✗ 7,06 m·s⁻¹ (EUL-D) · ✗ 0,035 m·s⁻¹ (+18). `apres` : le pas se lit dans le tableau, 0,005 s ; la ligne suivante (0,192) confirme |
| 38 | `bac23-euler` D, Q | PC 2023 N, 2-1 rédigée, 2-3 : « l'accélération du mouvement à l'instant t_{i−1} est a_{i−1} = 5 m.s⁻² ». Axe vers le haut. « v_z(t_{i−1}) = ? » | ✓ −10 m·s⁻¹ · ✗ −3,3 m·s⁻¹ (+18, g oublié) · ✗ +10 m·s⁻¹ (SIGNE). `apres` : v_z(t_i) = −10 + 5 × 0,066 = −9,67 m·s⁻¹ ; vitesse limite 6,7 m·s⁻¹ : elle ralentit, comme à l'étape 27 |
| 39 | `retour` Q | La même goutte part de 3000 m au lieu de 1500 m. « Au sol, sa vitesse est… » | ✓ « presque la même » · ✗ « deux fois plus grande » (AIND) · ✗ « 1,4 fois plus grande » (+9, formule de la chute libre). `apres` : phrase forte : « La pluie ne gagne plus de vitesse : son poids est déjà payé par l'air. » |
| 40 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; bilan et renvois piège par piège (SVT : trois lignes, étapes 3 à 12) | |

Étape modèle rédigé : 32, avec un retour à chaque ligne. Aucune suite de plus de cinq étapes sans action. Deux « Vérifie » servent de pause : 19 pour SM et PC, 8 pour la SVT.

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/chute-mouvements-plans/items.yaml` (préfixe `mc.physics.pc_chute_plans.`) et de `content/pc/lois-de-newton/items.yaml` ; « + » : ajoutées ici, sans
source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| MASSE (`masse-influe-en-chute-libre` ; `chute-depend-masse`, I-8) | plus lourd, donc plus vite, même sans air | **`apollo-pari`** (5) |
| POIDS (`masse-poids-confondus`, I-7) | m et m·g confondus, m non simplifiée | **`ed-libre`** (16) |
| SOMMET (`vitesse-nulle-au-sommet`, forme verticale) | vitesse nulle, donc accélération nulle | **`sommet-pari`** (12) |
| SIGNE (`signe-et-projection-mal-poses`) | signes qui ne suivent pas l'axe | **`axe-bas`** (5, 12, 16, 38) |
| `descente-plus-courte-que-montee` | la descente dure moins | `diagramme`, dans l'`apres` ; gabarit 1 |
| AIND (`acceleration-indefinie-avec-frottement`) | la vitesse augmente toujours | **`fleches-pari`** (2, 21, 39) |
| FDISP (`frottement-disparait-a-vlim`) | à vitesse constante, plus de frottement | **`vlim-pari`** (21) |
| MASSE-J (`masse-jamais-determinante-en-chute`) | la masse ne compte jamais | **`masse-pari`** |
| ARCH (`archimede-mal-situee-dans-le-modele`) | Archimède dans τ ou k ; « 1 − » oublié ; a₀ = g | **`archimede`** (25, 33, 35) |
| EUL-V (`euler-donne-valeur-exacte`) | Euler donne la valeur exacte | **`pas-pari`** |
| EUL-D (`euler-oubli-dt`) | v + a, sans Δt | **`euler-idee`** (30, 37) |
| EUL-P (`euler-pente-non-recalculee`) | a gardée d'une ligne à l'autre | **`euler-a`** (30, 36) |
| +1 | v₀ oubliée, ou v₀ et a échangées | `sav-mruv` |
| +2, +3 | l'air freine sans fin ; le léger tombe mieux sans air | `pluie-pari` ; `apollo-pari` |
| +4 | « chute » veut dire descendre ; la force du lancer dure | **`definition`** (7) |
| +5, +6 | primitive mal prise ; date prise pour une hauteur | `horaires` ; `hauteur` |
| +7 | v_z(t) lue comme une trajectoire | **`diagramme`** |
| +8 | toute droite, ou toute chute, est une chute libre ; ou l'inverse | **`pente-libre`** |
| +9 | a = g quel que soit le frottement | `fleches-pari` (39) |
| +10 | v² traité comme v ; racine oubliée | `modeles`, `quadratique` |
| +11 | pour descendre, il faut plus de force vers le bas | **`vlim-pari`** |
| +12, +13 | v_ℓ et τ confondus ; effet de m inversé | `vlim` (19) ; `masse-pari` |
| +14 | grammes laissés dans la formule | `rappel`, `bac24-mu` |
| +15, +16 | τ mal lu ; relation entre τ, m, k et g mal isolée | **`tau`** (33) ; `tau-g` (34) |
| +17 | la vitesse limite est un maximum infranchissable, ou f⃗ ferait remonter | **`trop-vite`** |
| +18 | terme oublié dans un pas d'Euler | `euler-a` (28, 36 à 38) |
| +19 | le pas ne joue pas | `pas-pari` |
| +20 | on lit ou on écrit la solution avant d'avoir une équation | `bac24-geste` |

## 6. Au bac (B6)

Tous les sujets en banque sur la chute sont des sujets **PC** (filière SPC). Aucun sujet SM ou SVT n'est transcrit sur cette notion.

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2024 N](https://www.alloschool.com/element/145763), exercice 5, partie 1 (2,75 pts) `bk-2024-n-x5` | exemple commenté : 32 à 35 | transcription vérifiée (deux passes) ; valeurs recalculées ici |
| [PC 2018 N](https://www.alloschool.com/element/57726), exercice IV, partie I, question 4 (1 pt sur 3,5) `bk-2018-n-x4` | complété par l'élève : 36, 37 | idem |
| [PC 2023 N](https://www.alloschool.com/element/142476), exercice 4, partie I (3,25 pts) `bk-2023-n-x4` | 12 (chute libre) et 38 (Euler à l'envers) | idem |
| [PC 2021 N](https://www.alloschool.com/element/127287), exercice V, questions 1.1 et 1.2 (1 pt sur 2,75) `bk-2021-n-x5` | 11 | idem |

**PC 2024 N.** « On étudie le mouvement, dans un liquide (L), d'une bille (S) de centre d'inertie G, homogène, de masse m_B, de volume V_B et de masse volumique ρ_B. »
« 1. En appliquant la deuxième loi de Newton, montrer que la vitesse v_z(t) de G obéit à l'équation différentielle : dv_z/dt + (1/τ)v_z = g(1 − ρ_L/ρ_B) avec τ le temps
caractéristique du mouvement de (S). » (0,75) « Par exploitation de la courbe de la figure 2, déterminer la valeur de : » « 2-1. la vitesse limite v_ℓ du mouvement de G. » (0,25)
« 2-2. τ le temps caractéristique du mouvement de G. » (0,25) « 2-3. l'accélération a₀ du mouvement de G à l'instant t₀ = 0. » (0,5) « 3. Déduire la valeur de μ et celle de
ρ_L. » (1) Données : g = 10 m.s⁻² ; m_B = 5,0 g ; ρ_B = 5,526·10³ kg.m⁻³. Axe vers le bas ; le sujet note k⃗ le vecteur unitaire et μ le coefficient.

**PC 2018 N, question 4.** « L'équation différentielle du mouvement de G s'écrit sous la forme numérique : dv_G/dt = 9,26 − 18,52.v_G. » « En utilisant la méthode d'Euler et les
données du tableau suivant, calculer la valeur approchée de a₃ et celle de v₄. » Tableau : t = 0,015 s, 0,126, a₃ ; 0,020 s, v₄, 6,28 ; 0,025 s, 0,192, 5,70.

**PC 2023 N.** « Dans le champ de pesanteur, on lance verticalement vers le haut à l'instant t = 0, à partir d'un point O, une balle (S) de masse m et de centre d'inertie G, avec
une vitesse initiale de valeur V₀ = 12 m.s⁻¹ (figure 1). » « 1-2-2. la valeur algébrique v_OZ de la vitesse de G lors de son passage vers le bas par le point O. » (0,5)
« 2-3. Déterminer, en utilisant la méthode d'Euler, la valeur algébrique v_z(t_i) de la vitesse à l'instant t_i sachant que l'accélération du mouvement à l'instant t_{i−1} est
a_{i−1} = 5 m.s⁻² et on prend le pas de calcul Δt = 66 ms. » (0,75) λ = 0,12 S.I., m = 80 g.

**PC 2021 N.** « 1.2. Peut-on considérer que le mouvement du parachutiste, durant cette phase, est une chute libre ? Justifier votre réponse. » (0,5) Droite par (1 ; 10), (2 ; 20), (3 ; 30).

**Les autres questions de la banque**, couvertes par la leçon et reprises par un gabarit : `bk-2020-n-x5` (gabarits 4 et 6), `bk-2022-n-x4` (3 et 5), `bk-2012-n-x5` (3, 5, 6),
`bk-2010-n-x4c` (4, 6 et 7, modèle v², axe vers le haut, Archimède). La question 2-2 de `bk-2015-r-x4` (skieur, rangée dans `lois-de-newton`) demande Euler : elle ne se résout qu'après cette leçon.

**Ne pas prendre en exemple : PC 2021 N, question 3.** Le modèle du sujet ne donne pas sa figure 3. Avec α = 40 kg·m⁻¹ et m = 100 kg, la vitesse tombe de 40 à 5 m·s⁻¹ en
quelques secondes, pas en 30 s, et l'accélération à l'ouverture vaudrait 63 fois g. La réponse attendue (d = 400 m) vient de la figure, pas du modèle.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse. Poids R / E / P : PC 50/15/35, SM 45/15/40, SVT 60/15/25.
SVT : gabarits 1, 2, 4 (forme « libre ») et 8 (idées des étapes 3 à 11).

| # | id | Niveau | Tirage et réponse | PC, SM ; SVT | Leurres |
|---|---|---|---|---|---|
| 1 | `cv-libre` | R, 1 | sens de l'axe tiré, v₀ ∈ [4 ; 20] m·s⁻¹ ou lâcher de h ∈ [2 ; 50] m : date et hauteur du sommet, vitesse au retour en O ou au sol | 1.4.2.6, 7 ; 1.4.2.2, 3 | SIGNE, SOMMET, +5, +6, descente plus courte |
| 2 | `cv-diagramme` | E, 2 | droite v_z(t) sur quadrillage, pente g ou autre : accélération, sens du mouvement à une date, chute libre ou non | 1.4.2.5, 7, 8 ; 1.4.2.1, 3, 4 | +7, +8 |
| 3 | `cv-lire-tau` | E, 2 | courbe v(t) et tangente : v_ℓ, τ, a₀, régime à une date, puis k (m donnée) ; forme PC 2022 N | 1.4.2.2 ; hors SVT | +12, +14, +15 |
| 4 | `cv-ed` | P, 2 | démonstration à trous : axe tiré, libre, avec f = k·v, ou avec Archimède | 1.4.2.3, 6 ; 1.4.2.2 | SIGNE, POIDS, ARCH |
| 5 | `cv-archimede` | P, 3 | m, ρ_s, v_ℓ, τ donnés ou lus : a₀, k, puis ρ_l (formes PC 2022 N, 2024 N) ; tirer v_ℓ < g·τ | 1.4.2.2, 3 ; hors SVT | ARCH, +14, +16 |
| 6 | `cv-euler` | R, 2 | dv/dt = A − B·v ou A − B·v², A ∈ [2 ; 10], B·Δt ∈ [0,05 ; 0,25] : deux cases d'un tableau, ou v_{i−1} retrouvée depuis a_{i−1} (forme PC 2023 N) | 1.4.2.4 ; hors SVT | EUL-D, EUL-P, +18, SIGNE |
| 7 | `cv-v2` | P, 2 | f = k·v² : v_ℓ, k depuis v_ℓ, ou effet de m multipliée par 4 | 1.4.2.1, 3 ; hors SVT | +10, MASSE-J, +12 |
| 8 | `cv-idees` | R, 1 | qualitatif : accélération au sommet, forces à v_ℓ, masse sans et avec frottement, entrée à v > v_ℓ, pas d'Euler | 1.4.2.1, 2, 4, 5 ; 1.4.2.1 | MASSE, MASSE-J, FDISP, AIND, EUL-V, +4, +17 |

Admissibles : m ∈ [5 ; 100] g, τ ∈ [0,05 ; 0,50] s, v_ℓ ∈ [0,30 ; 5,0] m·s⁻¹, ρ_s/ρ_l ∈ [1,5 ; 9]. Poids forts : `cv-ed` (demandé par les huit sujets de la banque),
`cv-lire-tau` et `cv-euler` (cinq sujets : 2010 N, 2012 N, 2018 N, 2020 N, 2023 N) ; en SVT, `cv-libre`. `cv-idees` : poids faible.

## 8. Contrôles, histoire, incertitudes

- **Recalculé, leçon** : 0,050·10/0,25 = 2,0 ; τ = 0,050/0,25 = 0,20 s ; 2,0·ln 2·0,1 = 0,14 s ; v(τ) = 2·(1 − e⁻¹) = 1,264 ; Euler, Δt = 0,05 : 0,50 ; 0,875 ; 1,156 ; 1,367 (écart 0,103) ;
  Δt = 0,1 : 1,0 puis 1,5 (écart 0,236) ; Δt = 0,02, dix pas : 2·(1 − 0,9¹⁰) = 1,303 (écart 0,039) ; `trop-vite` : 10 − 5·4 = −10 m·s⁻² ; sommet : 8²/20 = 3,2 m.
- **PC 2024 N** : a₀ = 0,70/0,10 = 7,0 ; μ = 5,0·10⁻³/0,10 = 5,0·10⁻² ; ρ_L = 5526·0,30 = 1658. Leurres : 5526·0,70 = 3868 ; 5526/0,70 = 7894.
- **PC 2018 N** : a₃ = 9,26 − 18,52·0,126 = 6,93 ; v₄ = 0,126 + 6,93·0,005 = 0,161 ; ligne suivante retrouvée (0,192 ; 5,70). Aussi : k = 0,02/0,054 = 0,37 kg·s⁻¹, A = 9,26.
- **PC 2023 N** : h = 144/20 = 7,2 m ; τ = 0,080/0,12 = 0,667 s ; v_{i−1} = −(5 + 10)·0,667 = −10 ; v_i = −9,67.
- **Autres** : 2020 N, a₁ = 9,0, v₃ = 0,41 ; 2022 N, k = 0,10, ρ_r = 936 ; 2012 N, k = 2,05·10⁻², a₁ = 6,32, v₂ = 0,46 (7,57/5 = 1,51 contre 1,50 lu : arrondi du sujet) ;
  2010 N, V_ℓ = −0,59, a = 5,78 ; 2021 N, α = 40.
- **Histoire** (trois places au plus) : étape 3, David Scott, Apollo 15 [V], hauteur d'environ 1,6 m, marteau de 1,32 kg, chute simultanée
  (<https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html>). **Ne pas afficher la masse de la plume** : la même page dit en note que la valeur de 0,03 kg, reprise dans la
  bible M2, est trop grande. Le jour (2 août 1971, bible) n'est pas sur cette page : [À VÉRIFIER]. Étape 18, en fiche : Stevin et de Groot, Delft, 1586 [V] dans la bible M2.
  Étape 28 : Euler, *Institutionum calculi integralis*, 1768-1770 [V] dans la bible M2. La tour de Pise est [L] : ne pas la raconter comme un fait.
- **Points ouverts** : la vitesse d'une goutte (mesures de référence : Gunn et Kinzer, 1949, non lues) ; les conceptions « + » ; un parcours SVT de 13 étapes, à confirmer ; pour la SVT, un
  sujet de 2026 N (boule et plume en chambre à vide) est cité dans la bible mais n'est pas transcrit : le prendre à la place de PC 2023 N s'il l'est un jour.
- **À confirmer par le propriétaire** : le jeu `chute` de `mobile`. Précédents acceptés : `tir`, `couloirs`, `ressort`. Ce n'est pas un type de scène nouveau.
- **Modèles** : f = k·v pour une bille de quelques centimètres est un choix de calcul, comme dans les sujets ; la leçon le dit à l'étape 14 (« le modèle est donné »).
