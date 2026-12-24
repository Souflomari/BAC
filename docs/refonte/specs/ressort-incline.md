# Spec v3 : le ressort vertical ou incliné (`pc/ressort-incline`)

> Plan d'auteur pour `/pilote/ressort-incline` (fichiers `ressort-incline-*.js`), troisième leçon du chapitre `aspects-energetiques`, filières **SM et PC**
> (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de [`oscillateur-elastique`](oscillateur-elastique.md) et de [`energie-ressort`](energie-ressort.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible M7 et M8 (`docs/bible/02-physique.md` l. 1507-1662).
> Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md).
>
> **35 étapes**, 1 manipulation, 7 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 12-13) et en SM (p. 12-14). **La SVT s'arrête au ressort horizontal** (`pc-svt.yaml`, `1.4.3.7`).

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.4.7` | « Appliquer la deuxième loi de Newton à un système oscillant (corps solide-ressort) pour établir l'équation différentielle du mouvement et vérifier sa solution dans les cas où le système oscillant est en position horizontale ou inclinée ou verticale. » | 2, 3, 5, 6, 8, 10 à 12, 22, 23 |
| `1.4.4.5`, `6` | « Connaître les caractéristiques de la force de rappel exercée par un ressort sur un solide en mouvement. » « Exploiter les courbes : x_G(t), v_G(t) et a_G(t). » | 4, 5, 12, 27 ; 24, 26, 29 |
| `1.4.4.8`, `9` | « Déterminer la nature du mouvement du système oscillant (corps solide-ressort) et écrire les équations x_G(t), v_G(t) = dx/dt et ẍ_G(t) et les exploiter. » « Connaître la signification des grandeurs physiques intervenant dans l'expression de l'équation horaire x_G(t) du système oscillant (corps solide-ressort) et les déterminer à partir des conditions initiales. » | 21, 24, 26, 29 |
| `1.4.4.10`, `11` | « Etablir l'expression de la période propre du système oscillant (corps solide-ressort). » « Connaître et exploiter l'expression de la période propre et la fréquence propre du système oscillant (corps solide-ressort). » | 7, 9, 13, 25, 35 |
| `1.4.5.2` | « Connaître et exploiter l'expression de l'énergie potentielle élastique. » | 14, 15, 19, 30 |
| `1.4.5.4` | « Connaître et exploiter l'expression de l'énergie mécanique d'un système solide-ressort. » | 17, 19, 28, 30 |
| `1.4.5.5` | « Exploiter la conservation et la non-conservation de l'énergie mécanique d'un système solide-ressort. » | 18, 20, 28, 31 à 34 |
| `1.4.5.6` | « Exploiter les diagrammes d'énergie. » | 14 ; gabarit 5 |

La non-conservation de `1.4.5.5` est enseignée dans `energie-ressort` ; ici, une variante du gabarit 5.

**Statut** : neuf sujets SM sur les vingt-trois qui portent sur un oscillateur, **aucun sujet PC** sur vingt. La leçon reste au programme PC (`1.4.4.7` le dit). Pas de bandeau « hors
examen » : une ligne à l'étape 1, « Au cadre en PC et en SM ; dans les sujets lus, tombé seulement en SM. »

### 1.2 Hors de cette leçon
Ressort horizontal, amortissement, résonance : leçons 1 et 2. Poulie et ressort : `pendules`. Frottement solide sur le plan incliné : aucun sujet lu ne le demande avec un ressort ; l'écarter est un choix d'auteur, pas une limite du cadre.

### 1.3 Ce que l'élève sait déjà
`lois-de-newton` : le plan incliné, P_x = m·g·sin α selon l'axe choisi. `oscillateur-elastique` : ẍ + (K/m)·x = 0, X_m, T₀, φ. `energie-ressort` : E_pe = ½·K·(allongement)², la cuvette.

## 2. L'énigme et la chaîne des idées

**L'énigme (`trois-pari`).** Le même solide et le même ressort, montés de trois façons : à plat, sur une pente, à la verticale. Le poids tire sur le ressort dans deux cas sur trois.
**Lequel oscille le plus vite ?** Aucun : les trois battent ensemble. Où est passé le poids ?

**Le fil : « le poids déplace l'équilibre ; il ne change pas l'oscillation. »**

1. Au repos, le ressort s'allonge de Δℓ₀ : K·Δℓ₀ = m·g → 2. on compte z depuis **cette** position → 3. l'allongement est Δℓ₀ + z → 4. la partie K·Δℓ₀ annule le poids → 5. il reste −K·z :
la même équation, le même T₀ → 6. sur une pente, m·g·sin α remplace m·g → 7. ressort en bas : il est comprimé, Δℓ₀ est négatif, l'allongement devient Δℓ₀ − x → 8. deux énergies potentielles : les termes en z
s'annulent → 9. E_p = ½·K·(z² + Δℓ₀²), la même cuvette, soulevée → 10. la dériver redonne l'équation → 11. changer d'origine change l'expression, pas le mouvement → **pause, rappel** → 12. le bac, jusqu'au saut à
l'élastique.

**Valeurs** : m = 200 g, K = 20 N·m⁻¹, g = 10 m·s⁻². Δℓ₀ = 10 cm à la verticale, 5,0 cm à 30°. T₀ = 0,63 s dans les trois cas. Oscillations de 3,0 cm.

## 3. La figure-clé : trois ressorts qui battent ensemble

Scène `mobile`, jeu `ressort` de `oscillateur-elastique`, avec un paramètre d'angle (0°, 30°, 90°) et un repère « longueur à vide » en pointillé ; le plan vient du jeu `plan`
(`lois-de-newton-scenes-b.js`). La courbe de `couple` dessous. Le jeu `cuvette` pour l'énergie. **Jeu accepté le 24 décembre 2026 (voir `docs/ETAT.md`)**, avec les deux premières leçons. **Version sans ces
jeux** : le jeu `plan` tel quel, le ressort remplacé par la flèche de sa force ; les trois courbes dans `courbe`.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `trois-pari` | trois montages arrêtés ; `reveal` : ils partent ensemble et restent en phase |
| 2 | `equilibre` | le solide accroché descend ; `reveal` : la cote Δℓ₀ |
| 3 | `ecarte` | écarté de z sous l'équilibre ; `reveal` : P⃗ et T⃗, inégales |
| 4 | `pente` | le montage s'incline à 30° ; Δℓ₀ diminue |
| 5 | `ressort-en-bas` | le ressort passe sous le solide, caché ; `reveal` : il est comprimé |
| 6 | `cuvette-haute` | les axes seuls ; `reveal` : les deux énergies et leur somme, une cuvette centrée sur l'équilibre |

**Ses paris** : `trois-pari` (résolu en 8), `ecarte`, `cuvette-haute`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-pente` V | Un solide de 200 g sur une pente de 30°, g = 10 m·s⁻². « Le long de la pente, son poids tire avec… » | ✓ 1,0 N · ✗ 1,7 N (+1) · ✗ 2,0 N (+1) |
| | **1. L'énigme** | | |
| 2 | `trois-pari` P | Les trois montages, même solide, même ressort. « Oscille le plus vite… » | ✗ « le vertical » (+2) · ✗ « l'horizontal » (+2) · « aucun des trois ». `apres` : on l'observe ; l'étape 8 l'explique |
| | **2. L'équilibre se déplace** | | |
| 3 | `equilibre` D, Q | Le solide au repos au bout du ressort vertical. « Δℓ₀ = ? » | ✓ m·g/K · ✗ K/(m·g) (+3) · ✗ m·g·K (+3). `apres` : 10 cm |
| 4 | `ecarte` P | On le tire 3 cm sous l'équilibre et on le lâche. « À cet instant, la tension est… » | « plus grande que le poids » · ✗ « égale au poids » (+4) · ✗ « plus petite que le poids » (SIGN). `apres` : il repart vers l'équilibre |
| 5 | `allongement` Q | Axe z vers le bas, **origine à l'équilibre**. « L'allongement du ressort est… » | ✓ Δℓ₀ + z · ✗ z (ORIG) · ✗ Δℓ₀ − z (SIGN) |
| 6 | `ed` D, Q | Ligne 1 : m·g − K·(Δℓ₀ + z) = m·z̈. Ligne 2 : m·g = K·Δℓ₀. « Il reste… » | ✓ z̈ + (K/m)·z = 0 · ✗ z̈ + (K/m)·z = g (+10) · ✗ z̈ + (K/m)·(z + Δℓ₀) = 0 (EPP) |
| 7 | `t0` Q | On compare à ẍ + (K/m)·x = 0. « À la verticale, T₀ = ? » | ✓ 2π√(m/K) · ✗ 2π√(m/(K + m·g)) (+2) · ✗ 2π√(K/m) (+3). `apres` : la même qu'à l'horizontale |
| 8 | `pourquoi` Q | L'équation ne contient plus g. « Le poids n'y est plus parce qu'il est… » | ✓ « compensé par K·Δℓ₀ » · ✗ « négligeable devant K·z » (+2) · ✗ « perpendiculaire au mouvement » (+2). `apres` : l'énigme est résolue. On ne néglige jamais le poids : il fixe l'équilibre |
| 9 | `mesure-k` Q | Un solide suspendu à un ressort vertical l'allonge de 8,0 cm. m = 200 g, g = 10 m·s⁻². « Il oscillera avec T₀ = … » | ✓ 0,56 s · ✗ 0,63 s (+5) · ✗ 0,05 s (+3, racine oubliée). `apres` : K = 25 N·m⁻¹. Comme m/K = Δℓ₀/g, on a aussi T₀ = 2π√(Δℓ₀/g) : une règle suffit |
| 10 | `pente` D, Q | Le ressort en haut de la pente, x vers le bas de la pente. « À l'équilibre, Δℓ₀ = ? » | ✓ m·g·sin α/K · ✗ m·g·cos α/K (+1) · ✗ m·g/K (+1). `apres` : même équation en x |
| 11 | `ressort-en-bas` Q | Ressort fixé en bas de la pente, solide accroché au-dessus ; le ressort est caché par un volet. « À l'équilibre, le ressort est… » | ✓ « comprimé » · ✗ « allongé » (+12) · ✗ « à sa longueur à vide » (+12). `apres` : le volet s'ouvre ; l'allongement Δℓ₀ = −m·g·sin α/K est négatif |
| 12 | `allongement-bas` D, Q | Même montage, x vers le bas de la pente, origine à l'équilibre. « L'allongement est… » | ✓ Δℓ₀ − x · ✗ Δℓ₀ + x (SIGN) · ✗ −x (ORIG). `apres` : descendre comprime davantage ; la force sur le solide vaut +K·(Δℓ₀ − x), et l'équation finale est la même |
| 13 | `trois-reglages` M | Curseurs α, m, K ; Δℓ₀ et T₀ affichés. Défi : changer Δℓ₀ sans changer T₀ | Réussi quand Δℓ₀ a varié d'au moins 2 cm et T₀ est intact. `apres` : seul α le permet |
| | **3. Deux énergies potentielles** | | |
| 14 | `cuvette-haute` P | Au vertical, E_pe grandit quand on descend, E_pp diminue. Aucune courbe. « Leur somme est la plus basse… » | « à l'équilibre » · ✗ « là où le ressort est à vide » (ORIG) · ✗ « au point le plus bas du mouvement » (+6). `apres` : les deux courbes et leur somme, une cuvette ; le calcul le montre |
| 15 | `epe-z` Q | E_pe nulle quand le ressort est à vide. « E_pe = ? » | ✓ ½·K·(Δℓ₀ + z)² · ✗ ½·K·z² (ORIG) · ✗ ½·K·(Δℓ₀² + z²) (CARRE) |
| 16 | `epp-signe` Q | Axe z vers le bas, E_pp nulle à l'équilibre. « E_pp = ? » | ✓ −m·g·z · ✗ m·g·z (SIGN) · ✗ −m·g·(Δℓ₀ + z) (ORIG) |
| 17 | `somme` D, Q | On développe : ½·K·Δℓ₀² + K·Δℓ₀·z + ½·K·z² − m·g·z. « E_p = ? » | ✓ ½·K·(z² + Δℓ₀²) · ✗ ½·K·(z² + Δℓ₀²) + 2·m·g·z (SIGN) · ✗ ½·K·(z + Δℓ₀)² (EPP). `apres` : K·Δℓ₀ = m·g annule les deux termes en z : la cuvette, soulevée de ½·K·Δℓ₀² |
| 18 | `ed-energie` D, Q | E_m = ½·m·ż² + ½·K·(z² + Δℓ₀²) est constante. On dérive, on simplifie par ż. « Il reste… » | ✓ m·z̈ + K·z = 0 · ✗ m·z̈ + K·(z + Δℓ₀) = 0 (+13) · ✗ m·ż + K·z = 0 (+13). `apres` : la constante disparaît, la même équation revient. Tombé en SM (2015 N, 2019 R) |
| 19 | `origine` D, Q | Comptons autrement : e est l'allongement, E_pp nulle là où le ressort est à vide. « E_p = ? » | ✓ ½·K·e² − m·g·e · ✗ ½·K·e² + m·g·e (SIGN) · ✗ ½·K·(e² + Δℓ₀²) (ORIG) |
| 20 | `meme-vitesse` Q | Deux élèves calculent la vitesse au même point, l'un avec z, l'autre avec e. « La vitesse trouvée est… » | ✓ « la même » · ✗ « plus grande avec z » (+8) · ✗ « plus grande avec e » (+8). `apres` : les deux E_p diffèrent d'une constante, −½·K·Δℓ₀² contre +½·K·Δℓ₀² ; E_c n'en dépend pas |
| 21 | `rappel` V, pause | Sans la leçon sous les yeux : K = 20 N·m⁻¹, m = 200 g, amplitude 3,0 cm, à la verticale. « La vitesse maximale est… » | ✓ 0,30 m·s⁻¹ · ✗ 1,3 m·s⁻¹ (+7, Δℓ₀ compté) · ✗ 0,09 m·s⁻¹ (+3, racine oubliée). **Position : 21/35, 60 %** |
| | **4. Au bac [bandeau en PC]** | | |
| 22 | `sm24-a` modèle rédigé, Q | SM 2024 N, partie 2, question 1, « montrer que Δl₀ = − m.g.sin α/K ». « Premier geste : écrire… » | ✓ « l'équilibre des forces selon la pente » · ✗ « Δl₀ = m·g/K, comme à la verticale » (+1) · ✗ « la conservation de l'énergie mécanique » (+14). `apres` : la copie rédigée, un retour par ligne |
| 23 | `sm24-b` Q | 2-1, avant la dernière ligne : m·g·sin α + K·(Δℓ₀ − x) = m·ẍ. « Donc… » | ✓ ẍ + (K/m)·x = 0 · ✗ ẍ + (K/m)·x = g·sin α (+10) · ✗ ẍ − (K/m)·x = 0 (SIGN) |
| 24 | `sm24-c` D, Q | Figure 5 : v_max = 0,316 m·s⁻¹, T₀ = 0,4 s ; π² = 10. « X_m = ? » | ✓ 2,0 cm · ✗ 13 cm (+3) · ✗ 5,0 cm (+3, T₀ oublié) |
| 25 | `sm24-k` Q | m = 100 g, T₀ = 0,4 s, π² = 10. « K = ? » | ✓ 25 N·m⁻¹ · ✗ 10 N·m⁻¹ (+3, T₀ pas au carré) · ✗ 250 N·m⁻¹ (+3, m oubliée). `apres` : Δl₀ = −2,0 cm |
| 26 | `sm24-d` Q | v_x(0) = +0,158 m·s⁻¹ et v_x décroît. Ligne : −sin φ = 1/2. « φ = ? » | ✓ −π/6 · ✗ +π/6 (PHASE) · ✗ −5π/6 (PHASE). `apres` : v_x décroît, donc a_x < 0, donc x > 0, cos φ > 0 |
| 27 | `sm24-f` Q | Question 2-3 : la résultante des forces sur (S). « ΣF⃗ = ? » | ✓ −K·x·i⃗ · ✗ K·(Δl₀ − x)·i⃗ (EPP, le ressort seul) · ✗ K·x·i⃗ (SIGN). `apres` : −0,50·cos(5πt − π/6)·i⃗, en newtons |
| 28 | `sm24-e` Q | 2-4-1 se démontre comme en 17, sur la copie. 2-4-2, au bout de la course : X_m = 2,0 cm, Δl₀ = −2,0 cm. « E_m = ? » | ✓ 10 mJ · ✗ 5 mJ (+7) · ✗ 20 mJ (DEMI) |
| 29 | `sm16-a` Q | SM 2016 R, figure 3 : z(0) = 2 cm et z décroît, z_m = 4 cm, T₀ = 0,4 s. « V₀z = ? » | ✓ −0,54 m·s⁻¹ · ✗ +0,54 m·s⁻¹ (PHASE) · ✗ −0,31 m·s⁻¹ (+11). `apres` : φ = +π/3, K = 50 N·m⁻¹ |
| 30 | `sm25-a` Q | SM 2025 N : O′ est au bout de la corde à vide ; G est alors à la cote L/2, axe vers le bas. « À la cote z, l'allongement est… » | ✓ z − L/2 · ✗ z (ORIG) · ✗ z + L/2 (SIGN). `apres` : avec e = z − L/2, l'expression de 19 devient celle de l'énoncé |
| 31 | `sm25-b` D, Q | v₀ = 20 m·s⁻¹ quand la corde se tend ; au plus bas, allongement d, vitesse nulle. « La conservation s'écrit… » | ✓ ½·m·v₀² = ½·K·d² − m·g·d · ✗ ½·m·v₀² = ½·K·d² (EPP) · ✗ ½·m·v₀² = ½·K·d² + m·g·d (SIGN) |
| 32 | `sm25-e` D, Q | Question 2-2-2 : K·d² − 2·m·g·d − m·v₀² = 0. « d = ? » | ✓ m·g/K + √((m·g/K)² + m·v₀²/K) · ✗ m·g/K − √((m·g/K)² + m·v₀²/K) (+15) · ✗ √(m·v₀²/K) (EPP). `apres` : l'autre racine est négative : la corde serait comprimée |
| 33 | `sm25-c` Q | K = 50 N·m⁻¹ : d = 41 m. ℓ₀ = 60 m, L = 1,70 m, h = 102 m. « Le sportif… » | ✓ « touche le sol » · ✗ « s'arrête 1 m au-dessus » (+9) · ✗ « s'arrête 42 m au-dessus » (+9, ℓ₀ seule comptée). `apres` : 60 + 1,70 + 41,1 = 102,8 m |
| 34 | `sm25-d` D, Q | Question 2-3 : d ne doit pas dépasser 102 − 61,7 = 40,3 m. « K minimale = ? » | ✓ 51,3 N·m⁻¹ · ✗ 17,2 N·m⁻¹ (EPP) · ✗ 34,0 N·m⁻¹ (+16, l'élan oublié). `apres` : c'est une limite : on arrondit par excès, 52 N·m⁻¹ ; en dessous, il touche le sol |
| 35 | `retour` Q, puis `end` | Le ressort vertical de la leçon, emporté sur la Lune (g six fois plus petite). « Changent… » | ✓ « Δℓ₀, mais pas T₀ » · ✗ « T₀, mais pas Δℓ₀ » (+2) · ✗ « les deux » (+2). `apres` : phrase forte : « Le poids déplace l'équilibre, pas le rythme. » |

Étape modèle rédigé : 22 et 23 ; 29, 31 et 34 complétées par l'élève. Bandeau de la partie 4 : en PC, « Sujets SM ; la même capacité est au cadre PC » ; en SM,
« Tombé en SM », avec l'année. Rien ne se passe en PC.

## 5. Conceptions → étapes (B5)

`M-OSC-EQD-1` (`systemes-oscillants`, item SO-45, et `cp-r1-poids-vertical`) couvre déjà le poids mal traité à la verticale ; ORIG, SIGN et +2 la détaillent. **Celles sans identifiant sont ajoutées ici et
à valider par un enseignant.**

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ORIG (`M-OSC-EQD-1`) | x ou z pris pour l'allongement ; origine oubliée | **`allongement`** (12, 14 à 16, 19, 30) |
| EPP | la pesanteur oubliée, ou cachée dans E_pe | **`somme`** (6, 27, 31, 32, 34) |
| SIGN (`M-OSC-EQD-1`) | signe du poids, de la tension ou de Δℓ₀ | **`allongement-bas`** (4, 5, 16, 17, 19, 23, 27, 30, 31) |
| PHASE (`M-OSC-PHASE-1`) | φ sans le sens du lancer | **`sm24-d`**, `sm16-a` |
| CARRE | (a + b)² = a² + b² | **`epe-z`** |
| DEMI (`…energie-oublie-facteur-demi`) | ½ oublié | `sm24-e` |
| +1 | sin α, cos α, ou α oublié | `sav-pente`, `pente`, `sm24-a` |
| +2 (`M-OSC-EQD-1`) | le poids change l'oscillation, ou se néglige | **`trois-pari`**, **`pourquoi`** (7, 35) |
| +3 | formule mal isolée, facteur ou racine oubliés | `equilibre`, `t0`, `mesure-k`, `rappel`, `sm24-c`, `sm24-k` |
| +4 | tension toujours égale au poids | **`ecarte`** |
| +5 | T₀ de l'exemple repris sans recalculer K | `mesure-k` |
| +6, +8 | minimum de E_p placé au bout de la course ; l'origine change la physique | `cuvette-haute` ; `meme-vitesse` |
| +7, +9 | Δℓ₀ compté dans l'amplitude, ou oublié dans l'énergie ; longueurs oubliées dans la hauteur | `rappel`, `sm24-e` ; `sm25-c` |
| +10, +11 | condition d'équilibre non utilisée ; cos pris pour sin | `ed`, `sm24-b` ; `sm16-a` |
| +12, +13 | sens de la déformation ignoré ; dérivée d'une constante ou d'un carré | **`ressort-en-bas`** ; `ed-energie` |
| +14 à +16 | énergie là où il faut l'équilibre ; racine négative gardée ; énergie cinétique de départ oubliée | `sm24-a` ; `sm25-e` ; `sm25-d` |

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [SM 2024 N](https://www.alloschool.com/element/145748), partie 2 (2,5 pts) | exemple commenté, puis complété : 22 à 24, 26, 28 | lu sur image |
| [SM 2016 R](https://www.alloschool.com/element/57666), partie II, question 1-3 (1 pt) | complété : 29 | lu sur image |
| [SM 2025 N](https://www.alloschool.com/element/145793), exercice 5, question 2 (2,75 pts) | complété : 30, 31, 33, 34 | lu sur image |

**SM 2024 N.** « 1- Montrer que l'expression de l'allongement Δl₀ du ressort à l'équilibre s'écrit : Δl₀ = − m.g.sin α/K . (0,25pt) » « 2- On écarte (S) de sa position d'équilibre, et on
l'envoie à un instant de date t = 0 avec une vitesse V⃗₀ = V₀.i⃗. » « 2-1- Etablir, en appliquant la deuxième loi de Newton, l'équation différentielle du mouvement vérifiée par l'abscisse x
de G. (0,5pt) » « Trouver la valeur de X_m , de φ et celle de K . (0,75pt) » « 2-3- Déduire, en fonction du temps, l'expression vectorielle de la résultante des forces appliquées sur (S).
(0,25pt) » « 2-4-1- Montrer que l'expression de l'énergie mécanique du système oscillant s'écrit: E_m = ½m(dx/dt)² + ½K(x² + Δl₀²) . (0,5pt) » « 2-4-2- Calculer la valeur de E_m . (0,25pt) »

**SM 2016 R.** « 1-1-Déterminer, à l'équilibre, l'allongement Δℓ₀ du ressort en fonction de m , K et de l'intensité de la pesanteur g . » (0,25) « Déterminer la valeur de K et celle de V₀z . »
(1) m = 200 g ; π² = 10.

**SM 2025 N.** « On repère la position de G à un instant t par sa cote z dans le repère R′(O′;k⃗), tel que la cote de G est z = L/2 lorsque ℓ = ℓ₀ . » « 2-1- Montrer que l'expression de l'énergie
potentielle s'écrit : E_p = ½K(z − L/2)² − m.g(z − L/2) . (0,5pt) » « 2-2-1- En exploitant la conservation de l'énergie mécanique, vérifier que : m.v₀² = K.d² − 2m.g.d . (0,5pt) » « 2-2-2- Déduire que l'expression de d s'écrit : d = m.g/K + √(m².g²/K² + m.v₀²/K) . (0,75pt) » « 2-2-3- Montrer que, pour une corde de constante de raideur
K = 50 N.m⁻¹, le sportif atteint le sol lors de sa chute. (0,5pt) » « 2-3- Déterminer la valeur minimale de la raideur K qui permet un saut sécurisé. (0,5pt) » m = 70 kg, g = 9,8 m·s⁻².

Autres sujets, pour les gabarits : SM 2013 R (« Quant l'abscisse y⟩0 , on a : a) F⟩mg ; b) F = mg ; c) F⟨mg »), 2014 R, 2015 N, 2017 R, 2018 N, 2019 R.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, amplitude supérieure à Δℓ₀ pour un ressort qui ne peut que tirer. **Le sens de l'axe et la place du ressort (en haut,
en bas) sont tirés au sort et dits dans l'énoncé.** Poids R / E / P : PC 50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `ri-equilibre` | R, 1 | m, K, α : Δℓ₀, sa valeur algébrique, allongé ou comprimé ; ou K depuis Δℓ₀ | 1.4.4.7 | +1, +3, SIGN |
| 2 | `ri-ed` | P, 2 | démonstration à trous : projection, équilibre, équation, T₀ ; par la dynamique ou par l'énergie | 1.4.4.7, 10 | ORIG, SIGN |
| 3 | `ri-tension` | R, 2 | position au-dessus ou au-dessous de l'équilibre : T comparée à P, valeur de T (forme SM 2013 R) | 1.4.4.5, 7 | +4, ORIG |
| 4 | `ri-courbe` | P, 3 | z(t), v(t) ou a(t) : amplitude, T₀, φ, K, vitesse initiale | 1.4.4.6, 8, 9 | PHASE, +3 |
| 5 | `ri-energie` | P, 3 | démonstration à trous de E_p, puis E_m et v en un point ; variante avec frottement : ΔE_m entre deux crêtes | 1.4.5.2, 4, 5, 6 | ORIG, CARRE, EPP, DEMI |
| 6 | `ri-saut` | P, 3 | forme SM 2025 N, valeurs neuves : allongement maximal, hauteur suffisante ?, K minimale | 1.4.5.4, 5 | EPP, SIGN, +9 |
| 7 | `ri-mesures` | E, 2 | relevé de masses accrochées et d'allongements, dispersion comprise : la droite, K ; puis K par T₀² en fonction de m ; comparer | 1.4.4.7, 11 | +3, +5, DEMI |

## 8. Contrôles, histoire, incertitudes

- **Recalculé** : T₀ = 2π√(0,2/20) = 0,628 s ; `mesure-k` : K = 2,0/0,08 = 25, T₀ = 2π√0,008 = 0,562 s, sans racine 0,050 ; `rappel` : 0,030·10 = 0,30 m·s⁻¹, avec Δℓ₀ 0,13·10 = 1,3 ;
  `meme-vitesse` : ½·K·e² − m·g·e = ½·K·z² − ½·K·Δℓ₀², avec e = Δℓ₀ + z.
- **SM 2024 N** : K = 40·0,1/0,16 = 25 N·m⁻¹ ; Δl₀ = −0,1·10·0,5/25 = −2,0 cm ; X_m = 0,316·0,4/(2π) = 2,0 cm ; E_m = ½·25·(4 + 4)·10⁻⁴ = 10 mJ ; résultante F⃗ = −K·x·i⃗ = −0,50·cos(5πt − π/6)·i⃗ (en N).
- **SM 2016 R** : K = 40·0,2/0,16 = 50 N·m⁻¹ ; V₀z = −z_m·(2π/T₀)·sin(π/3) = −0,04·15,7·0,866 = −0,54 m·s⁻¹.
- **SM 2025 N** : d = 13,72 + √(13,72² + 70·400/50) = 41,1 m ; K = (28 000 + 2·70·9,8·40,3)/40,3² = 51,3 N·m⁻¹ ; sans pesanteur 17,2 ; sans m·v₀² 34,0.
- La question 2-3 de SM 2025 N ne demande pas de marge de sécurité : 51,3 N·m⁻¹ est la limite où le sportif effleure le sol. Le dire.
- **Points ouverts** : les jeux `ressort` et `cuvette` ; toutes les conceptions sans identifiant.

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Une marche manquait** : l'allongement Δℓ₀ − x quand le ressort est en bas, dont SM 2024 N a besoin (`allongement-bas`).
- **Le poids** : une étape demande où il est passé (`pourquoi`) ; « on le néglige » est la réponse la plus tentante.
- **Ordre** : la pente et le ressort en bas viennent avant les énergies ; le pari `cuvette-haute` avant le calcul.
- **Bac** : K, la résultante et le premier geste de SM 2024 N ; la question 2-2-2 de SM 2025 N ; l'origine lue sur l'image. La raideur minimale se dit 51,3 N·m⁻¹, arrondie par excès à 52.
- **L'équation par l'énergie** a une étape : tombée ainsi en SM (2015 N, 2019 R).
- **Cadre** : six capacités ajoutées au tableau. L'exclusion du frottement solide est dite comme un choix d'auteur.
- **Gabarits** : le niveau E porte sur des mesures ; les démonstrations passent en P.
