# Spec v3 : l'énergie des pendules (`pc/energie-pendules`)

> Plan d'auteur pour `/pilote/energie-pendules` (fichiers `energie-pendules-*.js`), deuxième leçon du chapitre `aspects-energetiques`, filières
> **SM et PC** (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de [`energie-ressort`](energie-ressort.md) et de [`pendules`](pendules.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M8
> (`docs/bible/02-physique.md` l. 1602-1662). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md).
>
> **30 étapes** (25 en parcours PC), 1 manipulation, 7 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 13, `pc-pc.yaml` l. 356-363) et en SM (p. 14, `pc-sm.yaml` l. 371-378). **Rien en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.5.7` | « Déterminer le travail du couple de torsion. » | 3, 4, 17 |
| `1.4.5.8` | « Connaître et exploiter l'expression de l'énergie potentielle de torsion. » | 4, 5, 18 |
| `1.4.5.9` | « Connaître et exploiter la relation entre le travail du couple de torsion et la variation de l'énergie potentielle de torsion. » | 4, 17 |
| `1.4.5.10` | « Connaître et exploiter l'expression de l'énergie mécanique du pendule de torsion. » | 5, 6, 19 |
| `1.4.5.11` | « Exploiter la conservation et la non-conservation de l'énergie mécanique du pendule de torsion. » | 6, 7, 19 |
| `1.4.5.12` | « Exploiter les diagrammes d'énergie. » | 7, 13, 14, 18 à 28 |
| `1.4.5.13` | « Exploiter l'expression de l'énergie potentielle de pesanteur et l'expression de l'énergie cinétique pour déterminer l'énergie mécanique du pendule pesant dans le cas de faibles oscillations. » | 8 à 12, 20, 21 |
| `1.4.5.14` | « Exploiter la conservation de l'énergie mécanique du pendule pesant dans le cas de faibles oscillations. » | 11, 12, 16, 22, 28 |

- **« dans le cas de faibles oscillations »** : le cadre s'arrête là. Le pendule qui fait le tour est pourtant tombé en SM (2010 R, avec le diagramme donné), et PC 2009 R
  demande un angle de 60°. L'énigme et les étapes 13 et 14 en parlent, par le diagramme seulement ; le sujet SM 2010 R porte le bandeau « Sujet SM (pour aller plus loin) ».
- **Non-conservation pour le pendule pesant** : pas nommée par `1.4.5.14`, tombée en SM (2015 R). Même geste que pour le ressort ; gabarit 7.
- **La tension du fil par Freinet** : tombée en PC (2009 R, 1,5 pt) et en SM (2012 N) ; elle relève de `1.4.1` (deuxième loi, base de Freinet). Une étape (16), parce qu'elle
  demande la vitesse par conservation.

### 1.2 Hors de cette leçon
Équations différentielles par la dynamique, T₀ : `pendules`. Ressort et pesanteur : `ressort-incline`.

### 1.3 Ce que l'élève sait déjà
`energie-ressort` : l'aire du triangle, W = −ΔE_p, la cuvette, E_c lue entre la parabole et la ligne, la période d'une énergie qui est la moitié de T₀. `pendules` : C, J_Δ, d, petits
angles. `rotation` : v = R·θ̇. Acquis de 1ère Bac [SEC], retesté à l'étape 1 : E_c = ½·J_Δ·θ̇².

## 2. L'énigme et la chaîne des idées

**L'énigme (`tour-pari`).** Une barre de 80 cm pend à un axe. On la lance d'en bas à 5 rad·s⁻¹ : elle monte à 71° et revient. **On double la vitesse de départ. Jusqu'où monte-t-elle ?**
Pas à 142° : elle fait le tour, et recommence. On doit pouvoir le dire avant de la lancer, sur un dessin.

**Le fil : « une vallée et une ligne : tant que la ligne touche les bords, il oscille ; au-dessus, il tourne. »**

1. Un fil tordu range de l'énergie comme un ressort : E_pt = ½·C·θ² → 2. W_C = −ΔE_pt → 3. E_m = ½·J_Δ·θ̇² + ½·C·θ² → 4. la même cuvette → 5. la barre qui monte : son centre s'élève de
d·(1 − cos θ), pas de d ni d'un arc → 6. pour les petits angles, 1 − cos θ ≈ θ²/2 : la cuvette revient → 7. vitesse en bas → 8. pour les grands angles, la vallée a un sommet → 9. la
ligne E_m au-dessus ou au-dessous du sommet → **pause, rappel** → 10. la tension du fil → 11. le bac → 12. deux rappels opposés : le gravimètre.

**Valeurs** : torsion J_Δ = 2,0·10⁻³ kg·m², C = 2,0·10⁻² N·m·rad⁻¹, θ_m = 0,50 rad, E_m = 2,5 mJ. Barre m = 0,50 kg, ℓ = 80 cm, J_Δ = m·ℓ²/3 = 0,107 kg·m², d = 40 cm, g = 9,8 m·s⁻² :
m·g·d = 1,96 J, sommet à 3,92 J.

## 3. La figure-clé : la vallée et la ligne

Scène `courbe` avec le jeu `cuvette` de `energie-ressort`, étendu aux angles : **décors `torsion`, `petit` (½·m·g·d·θ²), `vallee` (m·g·d·(1 − cos θ), de −3π/2 à 3π/2)**. À gauche, le pendule (jeu
`pendule` de `pendules`), lié par le même θ. Barres E_c, E_p, E_m de `couple`. **À confirmer par le propriétaire**, avec les deux jeux dont elle dépend. **Version sans ces jeux** : la courbe et la
ligne dans `courbe`, l'angle donné en lecture.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `tour-pari` | la barre lancée à 5 rad·s⁻¹, arrêtée à 71° ; `reveal` : l'essai à 10 rad·s⁻¹, un tour complet |
| 2 | `cuvette-torsion` | la parabole ½·C·θ² |
| 3 | `hauteur` | la barre écartée ; `reveal` : la hauteur gagnée par G |
| 4 | `vallee` | la parabole s'ouvre et devient la vraie courbe, avec ses sommets en ±π |
| 5 | `deux-lignes` | deux lignes E_m, 1,33 et 5,33 J ; `reveal` : laquelle coupe la vallée |
| 6 | `gravimetre` | la parabole soulevée de m·g·ℓ |

**Ses paris** : `tour-pari` (résolu en 14), `hauteur`, `deux-lignes`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-ec` V | J_Δ = 0,020 kg·m², θ̇ = 10 rad·s⁻¹. « E_c = ? » | ✓ 1,0 J · ✗ 2,0 J (DEMI) · ✗ 0,10 J (V2) |
| | **1. L'énigme** | | |
| 2 | `tour-pari` P | La barre lancée d'en bas à 5 rad·s⁻¹ monte à 71°. « Lancée à 10 rad·s⁻¹, elle… » | ✗ « monte à 142° » (+1) · « fait le tour » · ✗ « monte à 71°, plus vite » (+2) |
| | **2. Le fil qui garde l'énergie** | | |
| 3 | `aire-torsion` Q | Le moment à exercer, C·θ, en fonction de θ. « Pour tordre le fil de 0 à θ_m, il faut un travail de… » | ✓ ½·C·θ_m² · ✗ C·θ_m² (RECT) · ✗ ½·C·θ_m (V2). `apres` : le même triangle que pour le ressort |
| 4 | `w-couple` D, Q | E_pt = ½·C·θ², nulle quand le fil n'est pas tordu. De θ₁ à θ₂ : « W_C = ? » | ✓ ½·C·(θ₁² − θ₂²) · ✗ ½·C·(θ₂² − θ₁²) (SIGNE) · ✗ ½·C·(θ₁ − θ₂)² (+3). `apres` : W_C = −ΔE_pt |
| 5 | `em-torsion` Q | Plan horizontal du mouvement : E_pp constante, prise nulle. « E_m = ? » | ✓ ½·J_Δ·θ̇² + ½·C·θ² · ✗ ½·m·θ̇² + ½·C·θ² (TRANS) · ✗ ½·J_Δ·θ̇² + ½·J_Δ·θ² (EPT-J) |
| 6 | `vitesse-torsion` D, Q | C = 2,0·10⁻² N·m·rad⁻¹, θ_m = 0,50 rad, J_Δ = 2,0·10⁻³ kg·m². Ligne : ½·C·θ_m² = ½·J_Δ·θ̇_max². « θ̇_max = ? » | ✓ 1,6 rad·s⁻¹ · ✗ 2,5 rad·s⁻¹ (V2, racine oubliée) · ✗ 5,0 rad·s⁻¹ (+4) |
| 7 | `lire-cuvette` Q | La parabole ½·C·θ², la ligne E_m = 2,5 mJ, le pendule en 0,25 rad. « E_c = ? » | ✓ 1,9 mJ · ✗ 1,3 mJ (+1) · ✗ 0,63 mJ (+5). `apres` : trois quarts, comme pour le ressort à mi-chemin |
| | **3. La barre qui monte** | | |
| 8 | `hauteur` P | La barre écartée de θ ; G à la distance d de l'axe. « G s'est élevé de… » | ✗ d (HAUT) · ✗ d·θ (HAUT) · « d·(1 − cos θ) ». `apres` : d moins d·cos θ, la distance verticale de l'axe à G |
| 9 | `epp` D, Q | Référence : la position la plus basse de G. « E_pp = ? » | ✓ m·g·d·(1 − cos θ) · ✗ m·g·d·cos θ (+6) · ✗ m·g·d·sin θ (+6) |
| 10 | `petit` D, Q | Pour θ petit, cos θ ≈ 1 − θ²/2 (donné, comme au bac). « E_pp ≈ ? » | ✓ ½·m·g·d·θ² · ✗ m·g·d·θ² (DEMI) · ✗ −½·m·g·d·θ² (SIGNE). `apres` : encore une cuvette ; m·g·d joue le rôle de C |
| 11 | `ed-energie` D, Q | E_m = ½·J_Δ·θ̇² + ½·m·g·d·θ² est constante. On dérive et on simplifie par θ̇. « Il reste… » | ✓ J_Δ·θ̈ + m·g·d·θ = 0 · ✗ J_Δ·θ̇ + m·g·d·θ = 0 (+7) · ✗ J_Δ·θ̈ + ½·m·g·d·θ² = 0 (+7). `apres` : la même équation que par la relation de la dynamique |
| 12 | `bas` Q | Un pendule simple, L = 1,0 m, lâché de 0,20 rad sans vitesse, g = 9,8 m·s⁻². « Sa vitesse en bas est… » | ✓ 0,63 m·s⁻¹ · ✗ 0,39 m·s⁻¹ (V2) · ✗ 2,0 m·s⁻¹ (HAUT, hauteur prise égale à L·θ). `apres` : v = θ_m·√(g·L) |
| | **4. Osciller ou tourner** | | |
| 13 | `vallee` Q | La courbe m·g·d·(1 − cos θ), sans approximation. « Son sommet, à θ = π, vaut… » | ✓ 2·m·g·d · ✗ m·g·d (HAUT) · ✗ ½·m·g·d·π² (+8). `apres` : 3,92 J ; l'approximation des petits angles ne vaut plus |
| 14 | `deux-lignes` P | Les deux lignes, 1,33 J et 5,33 J. « La barre oscille… » | « seulement pour la ligne de 1,33 J » · ✗ « pour les deux » (+9) · ✗ « seulement pour la ligne de 5,33 J » (+9). `apres` : la ligne basse coupe la vallée à ±71° ; la haute ne la touche jamais, E_c ne s'annule pas. L'énigme est résolue |
| 15 | `trois-reglages` M | Curseur : vitesse de départ. Défi : la plus petite vitesse, à 0,1 rad·s⁻¹ près, pour laquelle la barre fait le tour | Réussi à 8,6 rad·s⁻¹. `apres` : ½·J_Δ·θ̇₀² = 2·m·g·d |
| 16 | `tension` D, Q | Pendule simple au passage en bas. Freinet, axe vers le centre : T − m·g = m·v²/L. « En bas, la tension est… » | ✓ « plus grande que le poids » · ✗ « égale au poids » (+10) · ✗ « plus petite que le poids » (+10). `apres` : en un angle θ, T = m·g·cos θ + m·v²/L |
| 17 | `rappel` V, pause | Sans la leçon sous les yeux : C = 0,10 N·m·rad⁻¹, de θ₁ = 0,40 rad à θ₂ = 0. « W_C = ? » | ✓ 8,0 mJ · ✗ −8,0 mJ (SIGNE) · ✗ 16 mJ (RECT). **Position : 17/30, 57 %** |
| | **5. Au bac** | | |
| 18 | `pc19-a` modèle rédigé, Q | PC 2019 R, partie 2 ; figure 4, E_pt(t). Question 1 rédigée jusqu'à E_pt,max = 0,05 J. θ_m = 0,5 rad. « C = ? » | ✓ 0,40 N·m·rad⁻¹ · ✗ 0,20 N·m·rad⁻¹ (RECT) · ✗ 0,32 N·m·rad⁻¹ (GRAD, 0,04 J lu) |
| 19 | `pc19-b` Q | Question 3 : t₁ = 0,3 s ; E_pt y vaut 0,025 J. « E_c1 = ? » | ✓ 25 mJ · ✗ 50 mJ (EC-EM) · ✗ 0 mJ (+5) |
| 20 | `pc16-a` Q | PC 2016 N, question 1. « E_m = ? » | ✓ ½·m·L²·θ̇² + ½·m·g·L·θ² · ✗ ½·m·θ̇² + ½·m·g·L·θ² (TRANS) · ✗ ½·m·L²·θ̇² + m·g·L·θ² (DEMI). `apres` : J_Δ = m·L² |
| 21 | `pc16-b` Q | Figure 3 : E_c(θ), sommet 40 mJ. « E_m = ? » | ✓ 40 mJ · ✗ 30 mJ (GRAD) · ✗ 20 mJ (+5). `apres` : au sommet, θ = 0 et E_p = 0 ; θ_max = 0,2 rad |
| 22 | `pc16-c` D, Q | 2.3 : m = 350 g. « v_max = ? » | ✓ 0,48 m·s⁻¹ · ✗ 0,34 m·s⁻¹ (DEMI) · ✗ 0,23 m·s⁻¹ (V2) |
| 23 | `pc16-d` D, Q | Question 3 : E_p = E_c, donc E_p = E_m/2. « θ₁ et θ₂ valent… » | ✓ ± 0,14 rad · ✗ ± 0,10 rad (+1) · ✗ ± 0,05 rad (V2). `apres` : θ_max/√2 |
| 24 | `sm10-a` Q | SM 2010 R, figure 3 : E_m1 = 0,5 J, E_m2 = 2,5 J, sommets de E_p à 2 J. « Dans l'expérience (2), la tige… » | ✓ « tourne toujours dans le même sens » · ✗ « oscille entre −π et π » (+9) · ✗ « monte et s'arrête en haut » (+9) |
| 25 | `sm10-b` Q | Expérience (1) : la ligne coupe la courbe à une division de l'axe, trois divisions valent π. « θ_max = ? » | ✓ π/3 · ✗ 2π/3 (LARG) · ✗ π (GRAD). `apres` : m = E_m1/(g·(ℓ/2)·(1 − cos θ_max)) = 0,34 kg |
| 26 | `sm10-c` Q | 2.3, expérience (2). « E_c varie entre… » | ✓ 0,5 J et 2,5 J · ✗ 0 J et 2,5 J (EC-EM) · ✗ 0 J et 2 J (+5) |
| 27 | `sm19-a` D, Q | SM 2019 N : la tige est au-dessus de l'axe, un ressort spiral la redresse. Référence en O : E_pp = m·g·ℓ·cos θ. « E_p = ? » | ✓ ½·(C − m·g·ℓ)·θ² + m·g·ℓ · ✗ ½·(C + m·g·ℓ)·θ² + m·g·ℓ (SIGNE) · ✗ ½·C·θ² + m·g·ℓ (+11) |
| 28 | `sm19-b` Q | Figure 4 : E_p vaut 590 mJ aux bords, 580 mJ en 0,125 rad ; J_Δ = 2,5·10⁻² kg·m². « \|θ̇\| en 0,125 rad = ? » | ✓ 0,89 rad·s⁻¹ · ✗ 0,63 rad·s⁻¹ (DEMI) · ✗ 0,80 rad·s⁻¹ (V2, racine oubliée) |
| 29 | `ralentit` Q | Un pendule sans frottement ralentit en montant. « Son énergie mécanique… » | ✓ « reste la même » · ✗ « diminue en montant » (RALENTIR) · ✗ « est maximale en bas » (EM-BAS). `apres` : E_c diminue, E_pp augmente d'autant |
| 30 | `retour` D, Q, puis `end` | La barre de l'énigme, m·g·d = 1,96 J. « Lancée avec E_c = 3,5 J, elle… » | ✓ « revient sur ses pas » · ✗ « fait le tour » (+12) · ✗ « s'arrête à l'horizontale » (+12). `apres` : 3,5 J < 3,92 J ; elle dépasse l'horizontale (1,96 J). Phrase forte : « Sous le sommet, il oscille ; au-dessus, il tourne. » |

Étape modèle rédigé : 18. Parcours PC : 24 à 28 se passent.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_energie.*` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| RECT (`torsion-moment-traite-constant`) | W = moment × angle | **`aire-torsion`** (17, 18) |
| EPT-J (`torsion-ep-depend-inertie-j`) | E_pt dépend de J_Δ | **`em-torsion`** ; gabarit 1 |
| TRANS (`torsion-ec-formule-translation`) | E_c = ½mv² avec θ̇ à la place de v | **`em-torsion`** (20) |
| RALENTIR (`pendule-ralentir-egale-perdre-energie`) | il ralentit, donc il perd de l'énergie | **`ralentit`** |
| HAUT (`pendule-hauteur-egale-longueur-fil`) | hauteur = L ou arc L·θ | **`hauteur`** (12, 13) |
| EM-BAS (`pendule-em-maximale-en-bas`) | E_m maximale en bas | **`ralentit`** |
| SIGNE (`rappel-travail-signe-operateur`) | signe du travail de rappel | **`w-couple`** (10, 17, 27) |
| DEG (`torsion-lecture-angle-non-converti`) | degrés dans une formule en radians | gabarits 1 et 3 |
| GRAD, LARG (`diagramme-…`) | graduation imprimée ; largeur totale | **`pc19-a`**, `pc16-b` ; **`sm10-b`** |
| DEMI, V2, EC-EM | ½ oublié ; carré oublié ; E_c prise pour E_m | `sav-ec`, `petit` ; `vitesse-torsion`, `bas` ; `pc19-b`, `sm10-c` |
| +1, +2 | deux fois plus vite, deux fois plus haut ; l'angle ne dépend pas de la vitesse | **`tour-pari`** |
| +3, +4 | (θ₁ − θ₂)² ; C·θ_m/J_Δ pris pour θ̇ | `w-couple` ; `vitesse-torsion` |
| +5 | E_p donnée à la place de E_c, ou part mal prise | `lire-cuvette`, `pc19-b`, `sm10-c` |
| +6, +7 | hauteur en cos ou sin ; dérivée d'un carré | `epp` ; `ed-energie` |
| +8 | approximation des petits angles employée partout | **`vallee`** |
| +9 | la ligne au-dessus du sommet mal interprétée | **`deux-lignes`**, `sm10-a` |
| +10 | T = P au passage en bas | **`tension`** |
| +11, +12 | pesanteur oubliée ; sommet confondu avec l'horizontale | `sm19-a` ; `retour` |

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2019 R](https://www.alloschool.com/element/94419), partie 2 (2 pts) | exemple commenté : 18, 19 | lu sur image |
| [PC 2016 N](https://www.alloschool.com/element/57699) (2,5 pts) | complété : 20 à 23 | lu sur image |
| [SM 2010 R](https://www.alloschool.com/element/57606), 2ème partie, question 2 (1,75 pt) | complété, bandeau : 24 à 26 | lu sur image |
| [SM 2019 N](https://www.alloschool.com/element/68288), partie II, questions 2-1 et 2-4 (1,5 pt) | complété, bandeau : 27, 28 | lu sur image |

**PC 2019 R.** « 1. Déterminer l'énergie potentielle de torsion maximale E_pt max et déduire la constante de torsion C. » (0,75) « 2. sachant que l'énergie mécanique E_m du pendule étudié se
conserve, montrer que E_m = 0,05 J . » (0,5) « 3. Trouver la valeur de l'énergie cinétique E_c1 du pendule à l'instant t₁ = 0,3 s . » (0,75)

**PC 2016 N.** « 1. Ecrire, dans le cas de faibles oscillations, l'expression de l'énergie mécanique E_m du pendule en fonction de m , g , L , θ et la vitesse angulaire θ̇ . » (0,75)
« 2.1. L'abscisse angulaire maximale θ_max . » (0,25) « 2.2. L'énergie mécanique E_m du pendule. » (0,25) « 2.3. La vitesse linéaire maximale v_max du pendule. » (0,5) « 3. Calculer les deux
abscisses angulaires θ₁ et θ₂ pour lesquelles l'énergie potentielle est égale à l'énergie cinétique. » (0,75) Données : m = 350 g, L = 58 cm, g = 9,81 m·s⁻².

**SM 2010 R.** « 2.1- Déterminer à l'aide du graphe, de la figure (3), la nature du mouvement de la tige dans chaque expérience . » (0,5) « 2.2- Préciser à partir du graphe la valeur maximale de
l'abscisse angulaire θ du pendule dans l'expérience (1) . En déduire la masse m de la tige . » (0,75) « 2.3-Au cours de l'expérience (2) , l'énergie cinétique de la tige varie entre une valeur
minimale E_c(min) et une valeur maximale E_c(max) . Trouver la valeur de E_c(min) et celle de E_c(max) . » (0,5) ℓ = 60,0 cm, g = 9,80 m·s⁻².

**SM 2019 N.** « 2-1- Montrer que l'expression de l'énergie potentielle totale de l'oscillateur E_p = E_pp + E_pt à un instant t est : E_p = ½(C − mgℓ)θ² + mgℓ . (0,75 pt) » « 2-4-1- Déterminer
graphiquement la valeur de l'énergie mécanique. (0,25 pt) » « 2-4-2- Trouver la valeur absolue de la vitesse angulaire θ̇ pour θ = 0,125 rad . (0,5 pt) »

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, petits angles au-dessus de 0,30 rad quand on emploie θ²/2. Poids R / E / P : PC 50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `ep-torsion` | R, 1 | C, θ (parfois en degrés) : E_pt, W_C entre deux angles ; effet de J_Δ × 2 | 1.4.5.7 à 9 | RECT, SIGNE, EPT-J, DEG |
| 2 | `ep-torsion-v` | R, 2 | J_Δ, C, θ_m : E_m, θ̇_max, θ̇ en un angle | 1.4.5.10, 11 | TRANS, V2, +1 |
| 3 | `ep-pesant` | R, 2 | m, d, θ : hauteur, E_pp exacte et approchée, vitesse en bas | 1.4.5.13, 14 | HAUT, +6, DEMI, DEG |
| 4 | `ep-diagramme-t` | P, 3 | E_pt(t) ou E_pp(t) : E_m, T₀ (double de la période lue), C ou m, E_c, W (formes PC 2013 N, 2019 R) | 1.4.5.9 à 12 | GRAD, SIGNE, période de l'énergie |
| 5 | `ep-diagramme-theta` | P, 3 | E_c(θ) ou E_p(θ) : θ_m, E_m, v_max, angles où E_c = E_p | 1.4.5.12 à 14 | GRAD, LARG, +1 |
| 6 | `ep-tour` | P, 3 | vallée et ligne : oscille ou tourne, θ_max, E_c minimale et maximale | 1.4.5.12 (`filieres: ["SM"]`) | +8, +9, LARG |
| 7 | `ep-demontre` | E, 3 | démonstration à trous : E_m, sa dérivée, l'équation ; ou ΔE_m entre deux crêtes amorties | 1.4.5.11, 13, 14 | +7, DEMI, SIGNE |

## 8. Contrôles, histoire, incertitudes

- **Énigme** : ½·0,1067·25 = 1,33 J, cos θ = 1 − 1,33/1,96 = 0,32, θ = 71° ; à 10 rad·s⁻¹, 5,33 J, il reste 1,41 J au sommet. Vitesse limite √(2·3,92/0,1067) = 8,57 rad·s⁻¹.
- **6** : √(C/J_Δ)·θ_m = 3,16·0,50 = 1,58 rad·s⁻¹ ; sans racine 2,5 ; C·θ_m/J_Δ = 5,0. **7** : ½·0,02·0,25² = 0,63 mJ ; E_c = 1,88 mJ. **12** : 0,20·√9,8 = 0,626 m·s⁻¹ ; √(2·9,8·0,20) = 1,98.
- **PC 2019 R** : C = 2·0,05/0,25 = 0,40 ; à 0,3 s, la courbe de E_pt (période 0,4 s) vaut 25 mJ.
- **PC 2016 N** : √(2·0,040/0,35) = 0,478 ; ½·m·g·L·θ_max² = 39,8 mJ, cohérent avec la lecture ; 0,20/√2 = 0,141 rad.
- **SM 2010 R** : m·g·ℓ = 2 J donne aussi m = 0,34 kg.
- **SM 2019 N** : m·g·ℓ = 573,6 mJ avec g = 9,82 (question 2-3-2) ; E_p(0,2) = 590,1 ; E_p(0,125) = 580,0 ; θ̇ = √(2·0,010/0,025) = 0,89 rad·s⁻¹.
- **Histoire** : aucune accroche propre [NT].
- **Points ouverts** : les jeux `cuvette` et `pendule` ; les conceptions « + ».
