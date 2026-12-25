# Spec v3 : les pendules, torsion, pesant et simple (`pc/pendules`)

> Plan d'auteur pour `/pilote/pendules` (fichiers `pendules-*.js`), deuxième leçon du chapitre `systemes-oscillants`, filières **SM et PC**
> (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de [`oscillateur-elastique`](oscillateur-elastique.md) et de [`rotation`](rotation.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M7
> (`docs/bible/02-physique.md` l. 1507-1598). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). L'énergie est dans
> [`energie-pendules`](energie-pendules.md).
>
> **37 étapes** (35 en parcours PC) et le bilan, 1 manipulation, 5 calculs à saisir, 1 réponse à rédiger, 8 gabarits. Plan repris le 25 décembre 2026 avant
> l'écriture : voir §9.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 12-13, `pc-pc.yaml` l. 327-345) et en SM (p. 12-13, `pc-sm.yaml` l. 342-360). **Rien en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.4.13` | « Connaître l'expression du couple de rappel exercé par un fil de torsion sur un corps solide oscillant. » | 3, 4, 34 |
| `1.4.4.14` | « Appliquer la relation fondamentale de la dynamique à un pendule de torsion pour établir l'équation différentielle du mouvement dans le cas des frottements négligeables. » | 5, 25, 31, 34 |
| `1.4.4.15` | « Déterminer la nature du mouvement du pendule de torsion, écrire et exploiter les équations du mouvement : θ(t), θ̇(t) = dθ/dt et θ̈(t). » | 6, 32 |
| `1.4.4.16` | « Connaître la signification des grandeurs physiques intervenant dans l'expression de l'équation horaire θ(t) du pendule de torsion et les déterminer à partir des conditions initiales. » | 8, 32 |
| `1.4.4.17`, `18` | « Etablir l'expression de la période propre du pendule de torsion. » « Connaître et exploiter l'expression de la période propre et la fréquence propre du pendule de torsion. » | 6, 7, 19, 33, 35 |
| `1.4.4.19` | « Exploiter les diagrammes θ(t), θ̇(t) et θ̈(t) pour déterminer les grandeurs qui caractérisent le mouvement du pendule de torsion. » | 8, 32, 35 |
| `1.4.4.20` | « Déterminer les deux types d'amortissement (solide et fluide) à partir des formes des diagrammes θ(t). » | 22 |
| `1.4.4.21` | « Appliquer la relation fondamentale de la dynamique, dans le cas de la rotation, à un pendule pesant pour établir l'équation différentielle du mouvement dans le cas des petites oscillations ; les frottements étant négligeables. » | 9 à 12, 25, 26, 36 |
| `1.4.4.22`, `23` | « Déterminer la nature du mouvement du pendule pesant, dans le cas de faibles oscillations, et écrire et exploiter les équations du mouvement : θ(t), θ̇(t) et θ̈(t). » « Connaître la signification des grandeurs physiques intervenant dans l'expression de l'équation horaire θ(t) du pendule pesant, et les déterminer à partir des conditions initiales. » | 12, 27, 29 |
| `1.4.4.24`, `25` | « Etablir l'expression de la période propre du pendule pesant. » « Connaître et exploiter l'expression de la période propre et la fréquence propre du pendule pesant dans le cas des petites oscillations. » | 13 à 15, 27, 36, 37 |
| `1.4.4.26` | « Exploiter les diagrammes θ(t), θ̇(t) et θ̈(t) pour déterminer les grandeurs qui caractérisent le mouvement du pendule pesant dans le cas de faibles oscillations. » | 29 (le pendule simple, « cas particulier du pendule pesant » dans l'énoncé), gabarit 4 |
| `1.4.4.27` | « Définir le pendule simple synchrone au pendule pesant. » | 1, 18, 28, 37 |
| `1.4.4.28` | « Connaître l'expression de la période propre d'un pendule simple. » | 16, 17, 20, 21, 30 |
| `1.4.4.31` | « Appliquer la deuxième loi de Newton et la relation fondamentale de la dynamique dans le cas de la rotation à un système mécanique oscillant composé et constitué d'un corps en mouvement de translation rectiligne et d'un autre en rotation autour d'un axe fixe et dans différentes situations, pour établir les équations différentielles du mouvement et déterminer des grandeurs cinématiques et des grandeurs dynamiques. » | 23, 24 |

TP 6 (pendule de torsion), TP 7 (pendule pesant) : PC p. 27, SM p. 28 ; gabarit 3. `1.4.4.29` et `30` (résonance) sont dans `oscillateur-elastique`.

### 1.2 Hors de cette leçon
Grandes oscillations : T₀ y dépend de l'amplitude ; une question de sens à l'étape 14, jamais de calcul [DÉDUIT]. Énergies : `energie-pendules`. Pendule inversé avec ressort
spiral (PC 2016 R, SM 2011 R, SM 2019 N) : l'équation ici, étape 25 et gabarit 6 ; son énergie dans `energie-pendules`. Tension du fil par Freinet
(PC 2009 R, SM 2012 N) : `energie-pendules`, elle demande la vitesse.

### 1.3 Ce que l'élève sait déjà
`oscillateur-elastique` : ẍ + (K/m)·x = 0, T₀ = 2π√(m/K), X_m, T₀ et φ sur une courbe, types d'amortissement. `rotation` : ΣM_Δ = J_Δ·θ̈, moment d'une force, J_Δ, charge et
poulie. **La leçon ne refait pas la dérivation du cosinus** : elle change x en θ, m en J_Δ, K en C ou en m·g·d.

## 2. L'énigme et la chaîne des idées

**L'énigme (`barre-pari`).** Une barre homogène de 60 cm, suspendue par un bout, se balance. À côté, une petite bille au bout d'un fil. **Quelle longueur donner au fil pour
que les deux battent ensemble ?** 60 cm, comme la barre ? 30 cm, comme son centre ? Ni l'un ni l'autre : 40 cm.

**Le fil : « toujours la même équation ; seul change ce qui ramène et ce qui résiste. »**

1. Un fil tordu veut se détordre : M = −C·θ → 2. RFD : θ̈ + (C/J_Δ)·θ = 0 → 3. T₀ = 2π√(J_Δ/C) → 4. lire θ_m, T₀ → 5. le poids aussi ramène, mais par son moment : le bras de
levier est d·sin θ → 6. ce n'est pas proportionnel à θ… sauf pour les petits angles → 7. θ̈ + (m·g·d/J_Δ)·θ = 0 → 8. T₀ = 2π√(J_Δ/(m·g·d)) → 9. toute la masse au bout du fil :
J_Δ = m·L², T₀ = 2π√(L/g), sans la masse → 10. le pendule simple synchrone : L = J_Δ/(m·d) → **pause, rappel** → 11. vérifier par les dimensions → 12. deux corps liés, un seul
mouvement ; deux rappels opposés → 13. le bac.

**Valeurs** : torsion J_Δ = 2,0·10⁻³ kg·m², C = 2,0·10⁻² N·m·rad⁻¹, T₀ = 2,0 s. Barre ℓ = 60 cm, g = 9,8 m·s⁻², T₀ = 1,27 s, L = 40 cm.

## 3. La figure-clé : trois oscillateurs, une équation

Scène `mobile` copiée, **un jeu nouveau `pendule`** : décors `torsion` (barre vue de dessus, fil au centre, arc θ), `pesant` (barre ou solide, axe, G, verticale, arc θ, P⃗, bras de
levier), `simple` (bille et fil), `compose` (ressort, poulie, charge). La courbe θ(t) de `couple` dessous, même instant. **Jeu accepté le 24 décembre 2026 (voir `docs/ETAT.md`).** `rlc-libre.md` §3.4 avait
noté : pas de scène « pendule ». **Version sans ce jeu** : les figures à étapes existantes de `content/pc/systemes-oscillants/media/` (`bilan-pendule-simple`,
`pendule-pesant-bras-levier`) en images fixes, et la courbe θ(t) dans `courbe`.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `barre-pari` | la barre et trois fils de 30, 40, 60 cm, arrêtés ; `reveal` : ils partent ensemble, un seul reste en phase |
| 2 | `couple` | la barre de torsion tournée de θ ; `reveal` : la flèche courbe de rappel |
| 3 | `bras` | la barre pesante écartée ; `reveal` : le bras de levier d·sin θ |
| 4 | `petit-angle` | l'arc et la hauteur à 1 rad ; `reveal` : l'angle se referme jusqu'à 0,20 rad |
| 5 | `masse-pari` | deux billes de masses 1 et 4 au bout du même fil ; `reveal` : elles battent ensemble |
| 6 | `compose-pari` | la poulie prend une inertie ; `reveal` : l'oscillation ralentit |

**Ses paris** : `barre-pari` (résolu en 18), `petit-angle`, `masse-pari`, `compose-pari`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `barre-pari` P | La barre de 60 cm ; trois fils. « Le fil qui bat avec la barre mesure… » | ✗ 30 cm (SYNC) · 40 cm · ✗ 60 cm (+1) : trois nombres seuls, sans raison à côté. `apres` : on l'observe ; l'étape 18 l'explique |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-equation` V | Pourquoi on s'arrête : il faut savoir tirer une période d'une équation. ẍ + 100·x = 0, en unités SI. « T₀ = ? » | ✓ 0,63 s · ✗ 0,063 s (FORM, racine oubliée) · ✗ 63 s (FORM, inversée) |
| | **2. Le fil qui se tord** | | |
| 3 | `couple` Q | Une barre pendue par son centre à un fil d'acier, tournée de θ > 0. « Le fil la fait tourner… » | ✓ « dans le sens négatif » · ✗ « dans le sens positif » (+2) · ✗ « dans aucun sens » (+2). `apres` : deux fois plus tordu, il ramène deux fois plus fort : couple de rappel, moment M = −C·θ ; C est la constante de torsion |
| 4 | `unite-c` Q | M en N·m, θ en rad. « C s'exprime en… » | ✓ N·m·rad⁻¹ · ✗ N·m·rad (+3) · ✗ N·m⁻¹ (+3) |
| 5 | `ed-torsion` D, Q | Moments du poids et de l'axe : nuls. « ΣM_Δ = J_Δ·θ̈ donne : » | ✓ θ̈ + (C/J_Δ)·θ = 0 · ✗ θ̈ + (J_Δ/C)·θ = 0 (FORM) · ✗ θ̈ − (C/J_Δ)·θ = 0 (EQD) |
| 6 | `t0-torsion` D, Q | On essaie θ = θ_m·cos(2πt/T₀ + φ), qui donne θ̈ = −(2π/T₀)²·θ. On compare avec θ̈ = −(C/J_Δ)·θ. « Donc T₀ = ? » | ✓ 2π√(J_Δ/C) · ✗ 2π√(C/J_Δ) (FORM) · ✗ 2π√(m/C) (+4). `apres` : on vient d'**établir** la période propre ; fréquence propre f₀ = 1/T₀. Rotation sinusoïdale, **pour toute amplitude** où le fil reste élastique |
| 7 | `inertie` Q | On ajoute deux masselottes aux bouts de la barre : J_Δ est multiplié par 4. « T₀ devient… » | ✓ « deux fois plus grande » · ✗ « quatre fois plus grande » (+5) · ✗ « deux fois plus petite » (RAID) |
| 8 | `lire-theta` Q | La courbe θ(t), θ(0) = 0 et θ croît, crête 0,40 rad, période 2,0 s. « φ = ? » | ✓ −π/2 · ✗ +π/2 (PHASE) · ✗ 0 (+9) |
| | **3. La barre qui pèse** | | |
| 9 | `bras` Q | Barre écartée de θ ; G à la distance d de l'axe. « La distance de l'axe à la droite d'action du poids vaut… » | ✓ d·sin θ · ✗ d (BRAS) · ✗ d·cos θ (BRAS). `apres` : M(P⃗) = −m·g·d·sin θ, il ramène vers la verticale |
| 10 | `ed-pesant` D, Q | La réaction de l'axe a un moment nul. « On obtient : » | ✓ J_Δ·θ̈ = −m·g·d·sin θ · ✗ m·θ̈ = −m·g·sin θ (+4) · ✗ J_Δ·θ̈ = m·g·d·sin θ (EQD). `apres` : avec sin θ, ce n'est plus notre équation ; quand peut-on le remplacer par θ ? |
| 11 | `petit-angle` P | L'arc θ et la hauteur sin θ, dessinés à **1 rad**, où l'écart est de 19 % ; la figure à 0,20 rad ne vient qu'après la réponse (elle donnait la réponse à l'œil). « À 0,20 rad, l'écart entre θ et sin θ est… » | « de moins de 1 % » · ✗ « d'environ 10 % » (+6) · ✗ « de plus de 30 % » (+6). `apres` : sin 0,20 = 0,199 |
| 12 | `ed-petit` D, Q | sin θ ≈ θ. « L'équation devient : » | ✓ θ̈ + (m·g·d/J_Δ)·θ = 0 · ✗ θ̈ + (g/d)·θ = 0 (SYNC) · ✗ θ̈ + (J_Δ/(m·g·d))·θ = 0 (FORM). `apres` : sinusoïdal, mais seulement pour les petits angles |
| 13 | `t0-pesant` Q | « T₀ = ? » | ✓ 2π√(J_Δ/(m·g·d)) · ✗ 2π√(d/g) (SYNC) · ✗ 2π√(m·g·d/J_Δ) (FORM). `apres` : f₀ = 1/T₀ |
| 14 | `grand-angle` Q | Lâché de 1 rad, le rappel suit sin θ, plus petit que θ. « Comparée à notre T₀, la vraie période est… » | ✓ « plus longue » · ✗ « la même » (+6) · ✗ « plus courte » (RAID). `apres` : notre formule vaut pour les petites oscillations ; on ne calcule jamais les autres au bac |
| 15 | `barre-t0` D, Q | Barre : J_Δ = m·ℓ²/3 (donné), d = ℓ/2. « T₀ = ? » | ✓ 2π√(2ℓ/(3g)) · ✗ 2π√(ℓ/g) (+1) · ✗ 2π√(ℓ/(2g)) (SYNC). |
| | **4. Toute la masse au bout du fil** | | |
| 16 | `masse-pari` P | Deux billes, 100 g et 400 g, même fil, même écart. « La plus lourde bat… » | ✗ « plus vite » (ISO) · ✗ « plus lentement » (ISO) · « au même rythme ». `apres` : le poids la tire quatre fois plus, elle résiste quatre fois plus |
| 17 | `simple` D, Q | Bille ponctuelle, fil sans masse : J_Δ = m·L², d = L. « T₀ = ? » | ✓ 2π√(L/g) · ✗ 2π√(g/L) (FORM) · ✗ √(L/g) (FORM, 2π oublié). `apres` : m se simplifie : le pari de l'étape 16 est expliqué |
| 18 | `synchrone` D, Q | Le pendule simple qui a la même période qu'un pendule pesant est son **pendule simple synchrone**. 2π√(L/g) = 2π√(J_Δ/(m·g·d)). « L = ? » | ✓ J_Δ/(m·d) · ✗ m·d/J_Δ (+3) · ✗ J_Δ/(m·g·d) (+3) : trois fractions ; « d » seul se voyait. `apres` : pour la barre, L = 2ℓ/3 = 40 cm : l'énigme est résolue |
| 19 | `rappel` V, pause | Sans la leçon sous les yeux : pendule de torsion, J_Δ = 1,0·10⁻³ kg·m², C = 0,040 N·m·rad⁻¹. « T₀ = ? » | ✓ 0,99 s · ✗ 40 s (FORM) · ✗ 0,16 s (FORM, 2π oublié). **Position : 19/37, 51 %** |
| | **5. Régler, vérifier, reconnaître** | | |
| 20 | `trois-reglages` M | Curseurs L, m, θ_m (petit), choix de g (Terre 9,8 ; Lune 1,6). Défi : T₀ = 2,0 s sur la Lune | Réussi quand L est à 2 % près de 0,16 m. `apres` : m et θ_m n'y font rien |
| 21 | `homogene` D, Q | [g/L] = (m·s⁻²)/m. « √(g/L) s'exprime en… » | ✓ s⁻¹ · ✗ s (FORM) · ✗ m·s⁻¹ (+3). `apres` : la question 2 de PC 2014 R, citée ; une équation aux dimensions écarte une formule fausse ; elle ne donne pas le 2π |
| 22 | `types` Q | Deux enregistrements θ(t) amortis ; crêtes 0,50 ; 0,40 ; 0,30 ; 0,20 rad et 0,50 ; 0,40 ; 0,32 ; 0,26 rad (les deux premières crêtes sont les mêmes : il faut lire la suite). « Frottement solide : » | ✓ « le premier » · ✗ « le second » (AMO-4) · ✗ « les deux » (AMO-4). `apres` : différence constante, puis rapport constant (0,80) |
| | **6. Deux corps, deux rappels** | | |
| 23 | `compose-pari` P | Un ressort, un fil passé sur une poulie, une charge. On remplace la poulie légère par une lourde. « La charge oscille… » | « plus lentement » · ✗ « au même rythme » (COMP) · ✗ « plus vite » (RAID) |
| 24 | `compose` D, Q | À l'équilibre, le ressort est déjà tendu : K·Δℓ₀ = m·g. Charge descendue de z : le ressort tire T₁ = m·g + K·z, le fil retient la charge avec T₂. Charge : m·g − T₂ = m·z̈. « Poulie : » | ✓ (T₂ − T₁)·R = J_Δ·z̈/R · ✗ (T₁ − T₂)·R = J_Δ·z̈/R (EQD) · ✗ (T₂ − T₁)·R = m·z̈ (+4) ; « T₂ = T₁ » était la seule de sa forme, le pari 23 porte COMP. `apres` : z̈ + (K/(m + J_Δ/R²))·z = 0 : la poulie s'ajoute à la masse |
| 25 | `spirale` D, Q | Une tige porte une masse m **au-dessus** de l'axe, à la distance L ; un ressort spiral la redresse. Petits angles : le poids l'écarte, +m·g·L·θ ; le ressort la ramène, −C·θ. « Elle oscille… » | ✓ « si C > m·g·L » · ✗ « si C < m·g·L » (EQD) · ✗ « si C > 0 » (+10) : trois conditions de même forme. `apres` : θ̈ + ((C − m·g·L)/J_Δ)·θ = 0, J_Δ = m·L². C'est le montage de PC 2016 R (lu sur le scan) |
| | **7. Au bac** | | |
| 26 | `pc13-a` modèle rédigé, Q | PC 2013 R, question 1-1, énoncé et figure. « Premier geste : écrire… » | ✓ « les moments du poids et de l'axe » · ✗ « la formule T₀ = 2π√(ℓ/g) » (+1) · ✗ « la deuxième loi, ΣF⃗ = m·a⃗ » (+4). `apres` : la copie rédigée, un retour par ligne, jusqu'à θ̈ + (3g/(2ℓ))·θ = 0 |
| 27 | `pc13-b` Q | Question 1-2 ; lâché sans vitesse de θ_m > 0. « θ(t) = ? » | ✓ θ_m·cos(2πt/T₀) · ✗ θ_m·sin(2πt/T₀) (+9) · ✗ θ_m·cos(2πt/T₀ + π) (+9). `apres` : 1-3 s'établit comme à l'étape 6, sur la copie |
| 28 | `pc13-c` **calcul saisi** | 1-4 (« Calculer ») ; ℓ = 1,5 m. L = … m | 1,0 à 3 % près. Erreurs nommées : 1,5 (+1) · 0,75 (SYNC) · 2,25 (rapport inversé) |
| 29 | `pc14-a` Q | PC 2014 R, un pendule simple ; figure 3, la courbe θ(t) seule. « T₀ = ? » | ✓ 2 s · ✗ 1 s (+11) · ✗ 4 s (+11). `apres` : de crête à crête ; θ_m = π/15 ≈ 0,21 rad ; θ(0) = θ_m, donc φ = 0 |
| 30 | `pc14-b` **calcul saisi** | Question 3 (« Calculer ») ; g = 10 m·s⁻², on prend π² = 10. ℓ = … m | 1,0 à 3 % près. Erreurs nommées : 3,2 (carrés oubliés) · 0,50 (T₀ pas au carré) · 40 (4π² oublié) |
| 31 | `pc25-a` Q | PC 2025 R, partie II, question 1. « La ligne qui manque : » | ✓ −C·θ = J_Δ·θ̈ · ✗ C·θ = J_Δ·θ̈ (EQD) · ✗ −C·θ = m·θ̈ (+4) |
| 32 | `pc25-b` Q | Figure 3 : la courbe de θ̇(t), sans autre indication. « θ_m = ? » | ✓ 0,16 rad · ✗ 0,25 rad (+7) · ✗ 0,39 rad (+12). `apres` : T₀ = 4,0 s, θ̇_max = 0,25 rad·s⁻¹, θ_m = θ̇_max·T₀/(2π) |
| 33 | `pc25-c` **calcul saisi** | 2-3 (« Calculer ») : J_Δ = 6,67·10⁻³ kg·m², π² = 10. C = … N·m·rad⁻¹ | 1,7·10⁻² à 3 % près. Erreurs nommées : 6,7·10⁻² (T₀ pas au carré) · 1,0·10⁻² (2π pas au carré) · 4,2·10⁻⁴ (4π² oublié) · 4,3 (multiplié par T₀²) |
| 34 | `sm12-a` Q | [SM] SM 2012 R : la barre tenue par deux fils, au-dessus et au-dessous, C₁ et C₂. « Le moment total des fils est… » | ✓ −(C₁ + C₂)·θ · ✗ −(C₁ − C₂)·θ (+8) · ✗ −C₁·θ (+8). `apres` : l'énoncé donne C = k/L, donc C₁ = C₀·ℓ/z, C₂ = C₀·ℓ/(ℓ − z), d'où l'équation du sujet |
| 35 | `sm12-b` **calcul saisi** | [SM] 3.1 (« Déterminer la valeur de T₀ »). Figure 2 : θ̈ en fonction de θ, une droite de (−π/4 ; 32) à (π/4 ; −32) en rad et rad·s⁻². T₀ = … s | 0,98 à 3 % près. Erreurs nommées : 0,15 (racine oubliée) · 40 (inversée) · 1,4 et 0,70 (une seule des deux échelles bien lue). `apres` : −θ̈/θ = (2π/T₀)² = 41 s⁻² |
| 36 | `bac-redige` réponse écrite | SM 2012 N, deuxième partie, questions 1.1 (0,25) et 1.2 (0,5), au programme de PC comme de SM : pendule pesant, J_Δ = 9,8·10⁻² kg·m², m₁ + m₂ = 200 g, d = 50 cm, g₀ = 9,8 m·s⁻², π² = 10. Sur papier, puis « comparer » | Quatre lignes : moments et relation fondamentale (0,125) · équation avec sin θ ≈ θ (0,125) · T₀ littérale (0,25) · T₀ = 2,0 s (0,25). Question jamais posée ailleurs dans la leçon ni dans les gabarits avec ces nombres |
| | **8. Retour et bilan** | | |
| 37 | `retour` D, Q, puis `end` | Au bout de la barre de 60 cm, on colle une bille de même masse m : J_Δ = (4/3)·m·ℓ², masse totale 2m, d = (3/4)·ℓ. « Le fil synchrone mesure… » | ✓ 53 cm · ✗ 40 cm (+13) · ✗ 60 cm (+1). `apres` : 8ℓ/9. Phrase forte : « Torsion, pesanteur ou ressort : toujours la même équation. » |

Étape modèle rédigé : 26. Parcours PC : 34 et 35 se passent (bandeau « Sujet SM (pour aller plus loin) ») ; il reste 35 étapes, rappel à 54 %. La partie 6 vaut pour les deux filières.

## 5. Conceptions → étapes (B5)

Identifiants des `items.yaml` de `systemes-oscillants` et de `rotation-axe-fixe` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ISO (`M-OSC-ISO-1`) | la période dépend de la masse ou de l'amplitude | **`masse-pari`** (20) |
| FORM (`M-OSC-FORM-1`) | formule inversée, sans 2π ou sans racine | **`homogene`** (1, 5, 6, 12, 13, 17, 19, 33, 35) |
| RAID (`M-OSC-RAID-1`) | sens de variation inversé | `inertie`, `grand-angle`, `compose-pari` |
| EQD (`M-OSC-EQD-1`) | équation mal posée, signe | **`ed-torsion`** (10, 24, 25, 31) |
| PHASE (`M-OSC-PHASE-1`) | φ sans le sens du lancer | **`lire-theta`** |
| AMO-4 (`M-OSC-AMO-4`) | un seul type de frottement | **`types`** |
| COMP (`M-OSC-COMP-1`) | la poulie simple renvoi | **`compose-pari`** (24) |
| BRAS, SYNC (`…pendule-pesant-bras-de-levier-et-periode-errones`) | bras de levier d ; période du pendule simple avec d | **`bras`** ; **`synchrone`** (2, 12, 13, 15, 28) |
| +1 | la barre vaut un fil de même longueur | **`barre-pari`**, `barre-t0`, `pc13-a`, `pc13-c`, `retour` |
| +2, +3 | le fil tordu ne ramène pas ; unités de C et de T₀ | `couple` ; `unite-c`, `synchrone`, `homogene` |
| +4 | m gardé à la place de J_Δ | `t0-torsion`, `ed-pesant`, `pc13-a`, `pc25-a` |
| +5 | racine ou carré oubliés | `inertie`, `pc14-b`, `pc25-c` |
| +6 | sin θ ≈ θ jugé grossier, ou valable partout | **`petit-angle`**, **`grand-angle`** |
| +7 | θ̇_max pris pour θ_m | `pc25-b` |
| +8 | deux fils qui se compensent | `sm12-a` |
| +9 | φ confondu avec θ(0) | `lire-theta`, `pc13-b` |
| +10 | un ressort ramène toujours, quelle que soit la pesanteur | `spirale` |
| +11, +12 | demi-période prise pour T₀, ou l'inverse ; relation θ̇_max–θ_m inversée | `pc14-a` ; `pc25-b` |
| +13 | la masse ajoutée ne change rien, puisque m se simplifie dans le pendule simple | **`retour`** |

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2013 R](https://www.alloschool.com/element/94461), mécanique, question 1 (3,75 pts) | exemple commenté, puis complété : 26 à 28 | lu sur image |
| [PC 2025 R](https://www.alloschool.com/element/145799), partie II, questions 1 et 2 (2,25 pts) | complété : 31 à 33 | lu sur image |
| [PC 2014 R](https://www.alloschool.com/element/94469), deuxième partie, questions 1 et 3 (0,75 pt sur 2,5) | complété : 29, 30 | lu sur image |
| [SM 2012 R](https://www.alloschool.com/element/57630), deuxième partie, questions 1 et 3.1 (1,5 pt sur 3) | complété, bandeau : 34, 35 | lu sur image, figure agrandie |

**PC 2013 R.** « L'homme a utilisé les hologes depuis longtemps, il a inventé plusieurs types tel que : l'horloge solaire, l'horloge hydraulique, l'horloge à sable… jusqu'à ce que
le savant Huygens inventa l'horloge murale en 1657. » « 1-1- Par application de la relation fondamentale de la dynamique de rotation, établir l'équation différentielle du
mouvement du pendule. » (1) « 1-2- Préciser la nature du mouvement du pendule pesant, et écrire son équation horaire θ(t) en fonction de t, θ_m et la periode propre T₀. » (1)
« 1-3- Montrer que l'expression de la période propre T₀ est : T₀ = 2π√(2ℓ/3g) . » (1) « 1-4- Calculer la valeur de la longueur L du pendule simple synchrone au pendule pesant
étudié. » (0,75) Données : m = 0,203 kg, ℓ = 1,5 m, J_Δ = (1/3)mℓ². (Les fautes sont dans l'original.)

**PC 2025 R.** « 1- En appliquant la relation fondamentale de la dynamique dans le cas de la rotation au pendule de torsion étudié, établir l'équation différentielle du mouvement
vérifiée par θ(t). (0,5pt) » « 2-1- Etablir que : T₀ = 2π√(J_Δ/C) . (0,5pt) » « 2-2- La courbe de la figure 3 représente l'évolution temporelle de la vitesse angulaire θ̇(t).
Déterminer T₀ et θ_m. (0,75pt) » « 2-3- Calculer C (on prend π² = 10 ). (0,5pt) » J_Δ = 6,67.10⁻³ kg.m².

**PC 2014 R.** « Pour étudier quelques lois physiques régissant le mouvement d'un pendule simple, considéré comme cas particulier du pendule pesant […] » « 1- Déterminer graphiquement, la valeur de
l'angle maximal θ_m et celle la période T₀ de l'oscillateur. » (0,5) « 2- Choisir, par analyse dimensionnelle, l'expression juste, parmi les deux expressions suivantes : T₀ = 2π√(g/ℓ) et
T₀ = 2π√(ℓ/g) . » (0,5 ; citée à l'étape 21) « 3- Calculer la longueur ℓ du pendule simple étudié. » (0,25) g = 10 m.s⁻². La question 4 (énergie) va dans `energie-pendules`.

**SM 2012 R.** « 1- En appliquant la relation fondamentale de la dynamique relative à la rotation , montrer que l'équation différentielle du mouvement de ce pendule s'écrit :
θ̈ + (C₀.ℓ²/(J_Δ.z.(ℓ−z))).θ = 0 . » (0,75) « 3- La courbe de la figure 2 représente la variation de l'accélération angulaire de la tige en fonction de l'abscisse angulaire θ dans le
cas où z = ℓ/2. » « 3.1- Déterminer la valeur de T₀ dans ce cas . » (0,75)

**SM 2012 N** (`bac-redige`, [element/57624](https://www.alloschool.com/element/57624), lu sur le scan). « 1.1- En appliquant la relation fondamentale de la dynamique relative à la rotation du
pendule pesant , déterminer l'équation différentielle que vérifie l'angle θ dans le cas de faibles oscillations . » (0,25) « 1.2- Trouver, en fonction de J_Δ, d, m₁, m₂ et g₀ l'expression
de la période propre T₀ du pendule pour que la solution de l'équation différentielle soit θ = θ₀cos((2π/T₀)t) . Calculer T₀. » (0,5) La question 1.3 (Freinet) reste à `energie-pendules`.

**À ne pas prendre en exemple** : SM 2024 R, dont les données ne peuvent pas décrire un solide réel (relevé, §4). Le système composé vient du sujet SM 2026 R cité par la bible [OFF-sujet],
que je n'ai pas relu : les étapes 23 et 24 sont écrites sans le citer.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, T₀ hors de [0,3 ; 6] s, θ_m > 0,30 rad pour un pendule pesant ou simple ; J_Δ toujours supérieur à
m·d². Poids R / E / P : PC 50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `pen-torsion` | R, 1 | J_Δ, C : T₀, f₀ ; ou T₀ et J_Δ : C ; effet de J_Δ × k | 1.4.4.13, 17, 18 | FORM, +4, +5 |
| 2 | `pen-simple` | R, 1 | L, g (Terre, Lune, Mars) : T₀ ; ou n oscillations : g ; effet de m, L, θ_m | 1.4.4.28 | ISO, FORM |
| 3 | `pen-mesures` | E, 2 | un tableau de mesures (TP 6, TP 7), dispersion comprise : T₀² en fonction de J_Δ, d'où C ; T₀ pour plusieurs amplitudes, d'où ce qu'on conclut | 1.4.4.18, 25 | ISO, +5, +6 |
| 4 | `pen-lire` | P, 3 | θ(t), θ̇(t), θ̈(t) ou θ̈(θ), torsion ou pesant : T₀, θ_m, φ, puis C, J_Δ ou g ; amorti une fois sur cinq : quel type ? | 1.4.4.15, 16, 19, 20, 22, 23, 26 | +7, PHASE, +5 |
| 5 | `pen-synchrone` | R, 2 | barre, disque, tige avec masse (J_Δ donné) : T₀, f₀, puis L | 1.4.4.25, 27 | SYNC, +1 |
| 6 | `pen-spiral` | P, 3 | tige et masse au-dessus de l'axe, ressort spiral : θ̈ + (C/(m·L²) − g/L)·θ = 0, C minimale, dimension (forme PC 2016 R) | 1.4.4.14, 21 | EQD, BRAS, +3 |
| 7 | `pen-compose` | P, 3 | ressort, poulie, charge : équation, T₀, effet de J_Δ | 1.4.4.31 | COMP, EQD |
| 8 | `pen-pesant-ed` | P, 2 | démonstration à trous : bilan, bras de levier, petit angle, équation, T₀ ; J_Δ donné sous forme littérale | 1.4.4.21, 24 | BRAS, EQD, +4 |

## 8. Contrôles, histoire, incertitudes

- **Recalculé** : 2π/√100 = 0,628 s ; torsion 2π√0,1 = 1,99 s ; barre 2π√(0,40/9,8) = 1,27 s ; sin 0,20 = 0,1987 (écart 0,7 %), sin 1 = 0,841 (θ est 19 % plus grand) ;
  `rappel` : 2π√0,025 = 0,993 s ; `retour` : (4/3)/(2·3/4) = 8/9, 53,3 cm ; Lune : 1,6·4/(4π²) = 0,162 m.
- **PC 2014 R** : T₀ = 2 s (crêtes à 0 et 2 s) ; ℓ = 10·4/40 = 1,0 m.
- **PC 2013 R** : T₀ = 2,0 s avec g = 9,8 (l'énoncé ne donne pas g), L = 2ℓ/3 = 1,0 m.
- **PC 2025 R** : θ_m = 0,25·4/(2π) = 0,159 rad ; C = 40·6,67·10⁻³/16 = 1,67·10⁻² ; sans carré, 6,7·10⁻² ; les 0,25 rad·s⁻¹ sont lus sur un document scanné, à 0,01 près.
- **SM 2012 R** : le repère du médaillon vaut deux divisions pour 16 rad·s⁻² et deux pour π/8 ; la droite va de −4 à +4 divisions, donc ±π/4 et ∓32 rad·s⁻². (2π/T₀)² = 128/π = 40,7 s⁻² ;
  T₀ = 0,984 s. Somme des constantes : C₀ℓ/z + C₀ℓ/(ℓ − z) = C₀ℓ²/(z(ℓ − z)) ; en z = ℓ/2, 4C₀.
- **`compose`** : à l'équilibre T₁ = T₂ = m·g. −K·z = (m + J_Δ/R²)·z̈, égal à la forme z̈ + K·R²/(J_Δ + m·R²)·z = 0 de la bible.
- **Histoire** (bible M7, [V]) : Galilée et le lustre de Pise, 1581 (récit de Viviani) : sur l'amplitude : fiche à l'étape 20. Huygens, 1657 ; Richer à Cayenne, 1671-1673, qui doit raccourcir son pendule :
  à l'étape 21, en question ouverte : son horloge retardait, g y est plus petit.
- **Points ouverts** : le jeu `pendule` ; les conceptions « + ».
- **Idée à part** : un pendule réel filmé, à chronométrer.

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Capacités mal servies** : le diagramme d'un pendule pesant ou simple (`1.4.4.26`) n'avait pas d'étape : PC 2014 R l'apporte. La fréquence propre est dite. Le pendule simple synchrone est défini
  (`synchrone`) avant de servir au bac.
- **Réponses qui se lisaient** : `petit-angle` (les courbes se confondaient), `masse-pari` (placé après la formule), `pc25-b` (la lecture était donnée), `retour` (l'énigme était déjà résolue : cas neuf).
- **Idées ajoutées** : pourquoi on approche sin θ, ce qui se passe aux grands angles, le ressort spiral qui n'avait qu'un gabarit.
- **T₀ établie** : `t0-torsion` fait la démonstration que le cadre demande.
- **Ordre** : les deux corps liés forment une partie avant le bac.
- **Gabarits** : le niveau E porte sur des mesures ; la démonstration passe en P.
- **Non suivi** : remplacer SM 2012 R par un sujet SM de pendule pesant. PC 2013 R et `energie-pendules` couvrent ce geste ; SM 2012 R apporte la lecture de θ̈(θ).

### Reprise avant l'écriture (25 décembre 2026)

- **Ordre (règle B11)** : l'énigme ouvre, « Ce qu'il faut savoir » suit et dit pourquoi on s'arrête.
- **Seconde lecture des sujets**, mot pour mot, sur les PDF d'AlloSchool (texte extrait et page affichée) : PC 2013 R, PC 2014 R, PC 2025 R, SM 2012 R, et SM 2012 N, PC 2016 R en plus.
  Les citations du §6 sont conformes ; les figures 3 (PC 2014 R, PC 2025 R) et 2 (SM 2012 R) relues : T₀ = 2 s, T₀ = 4 s et θ̇_max ≈ 0,25 rad·s⁻¹, (−π/4 ; 32) à (π/4 ; −32).
- **Calculs saisis** : les questions « Calculer » du bac (28, 30, 33) et 35 se répondent par un nombre tapé.
- **Réponse écrite** : `bac-redige`, SM 2012 N. T₀ = 2π√(0,098/(0,2·9,8·0,5)) = 2π√0,1 = 2,0 s ; J_Δ (0,098) dépasse bien m·d² (0,050).
- **Réponses qui se lisaient** : `petit-angle` (figure à 0,20 rad visible avant), `barre-pari`, `unite-c`, `synchrone`, `compose`, `spirale` (option reconnaissable à sa forme).
- **`types`** : les deux premières crêtes sont communes ; la 0,225 affichée « 0,23 » donnait un rapport faux.
- **Laissé de côté** : SM 2026 R (toujours pas lu, donc pas cité) ; l'histoire de Richer (pas de place sans allonger une étape).
- **À valider par un enseignant** : les conceptions « + » du §5.
