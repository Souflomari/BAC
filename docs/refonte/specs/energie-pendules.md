# Spec v3 : l'énergie des pendules (`pc/energie-pendules`)

> Plan d'auteur pour `/pilote/energie-pendules` (fichiers `energie-pendules-*.js`), deuxième leçon du chapitre `aspects-energetiques`, filières
> **SM et PC** (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de [`energie-ressort`](energie-ressort.md) et de [`pendules`](pendules.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M8
> (`docs/bible/02-physique.md` l. 1602-1662). Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md).
>
> **39 étapes** et la fin (36 en parcours PC), 1 manipulation, 8 gabarits. Reprise du 25 décembre 2026 : §9.

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 13, `pc-pc.yaml` l. 356-363) et en SM (p. 14, `pc-sm.yaml` l. 371-378). **Rien en SVT.**

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.5.7` | « Déterminer le travail du couple de torsion. » | 3, 4, 19, 31 |
| `1.4.5.8` | « Connaître et exploiter l'expression de l'énergie potentielle de torsion. » | 4, 5, 20, 21 |
| `1.4.5.9` | « Connaître et exploiter la relation entre le travail du couple de torsion et la variation de l'énergie potentielle de torsion. » | 4, 19, 31 |
| `1.4.5.10` | « Connaître et exploiter l'expression de l'énergie mécanique du pendule de torsion. » | 5, 6, 22, 30 |
| `1.4.5.11` | « Exploiter la conservation et la non-conservation de l'énergie mécanique du pendule de torsion. » | 6 à 8, 22, 23, 30, 31 |
| `1.4.5.12` | « Exploiter les diagrammes d'énergie. » | 7, 16, 17, 20, 23, 25, 26, 28, 32 à 34, 36 |
| `1.4.5.13` | « Exploiter l'expression de l'énergie potentielle de pesanteur et l'expression de l'énergie cinétique pour déterminer l'énergie mécanique du pendule pesant dans le cas de faibles oscillations. » | 9 à 11, 15, 24, 26 |
| `1.4.5.14` | « Exploiter la conservation de l'énergie mécanique du pendule pesant dans le cas de faibles oscillations. » | 12 à 15, 26 à 29, 36 |

- **« dans le cas de faibles oscillations »** : le cadre s'arrête là. Le pendule qui fait le tour est pourtant tombé en SM (2010 R, avec le diagramme donné), et PC 2009 R
  demande un angle de 60°. L'énigme et les étapes 16 à 18 en parlent, par le diagramme seulement ; le sujet SM 2010 R porte le bandeau « Sujet SM (pour aller plus loin) » en PC, « Tombé en SM, 2010 R » en SM.
- **L'équation différentielle par l'énergie** n'est nommée par aucun libellé ; tombée huit fois en SM, une en PC (2023 N, 0,75 pt) : étape 15.
- **Non-conservation pour le pendule pesant** : pas nommée par `1.4.5.14`, tombée en SM (2015 R). Même geste que pour le ressort ; gabarit 7.
- **La tension du fil par Freinet** : tombée en PC (2009 R, 1,5 pt) et en SM (2012 N) ; elle relève de `1.4.1` (deuxième loi, base de Freinet). Une étape (14), parce qu'elle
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
d·(1 − cos θ), pas de d ni d'un arc → 6. pour les petits angles, 1 − cos θ ≈ θ²/2 : la cuvette revient → 7. vitesse en bas, tension du fil, équation → 8. pour les grands angles, la vallée a un sommet → 9. la
ligne E_m au-dessus ou au-dessous du sommet → **pause, rappel** → 10. le bac → 11. deux rappels opposés : le gravimètre.

**Valeurs** : torsion J_Δ = 2,0·10⁻³ kg·m², C = 2,0·10⁻² N·m·rad⁻¹, θ_m = 0,50 rad, E_m = 2,5 mJ. Barre m = 0,50 kg, ℓ = 80 cm, J_Δ = m·ℓ²/3 = 0,107 kg·m², d = 40 cm, g = 9,8 m·s⁻² :
m·g·d = 1,96 J, sommet à 3,92 J.

## 3. La figure-clé : la vallée et la ligne

Scène `courbe` avec le jeu `cuvette` de `energie-ressort`, étendu aux angles : **décors `torsion`, `petit` (½·m·g·d·θ²), `vallee` (m·g·d·(1 − cos θ), de −3π/2 à 3π/2)**. À gauche, le pendule (jeu
`pendule` de `pendules`), lié par le même θ. Barres E_c, E_p, E_m de `couple`. **Jeu accepté le 24 décembre 2026 (voir `docs/ETAT.md`)**, avec les deux jeux dont elle dépend. **Version sans ces jeux** : la courbe et la
ligne dans `courbe`, l'angle donné en lecture.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `tour-pari` | la barre lancée à 5 rad·s⁻¹, arrêtée à 71° ; `reveal` : l'essai à 10 rad·s⁻¹, un tour complet |
| 2 | `lire-cuvette` | la parabole ½·C·θ² |
| 3 | `hauteur` | la barre écartée ; `reveal` : la hauteur gagnée par G |
| 4 | `vallee` | la parabole s'ouvre et devient la vraie courbe, avec ses sommets en ±π |
| 5 | `deux-lignes` | la ligne de 5,33 J au-dessus de celle de 1,33 J ; `reveal` : le segment E_c au sommet |
| 6 | `sm19-a` | la parabole soulevée de m·g·ℓ |

**Ses paris** : `tour-pari` (résolu en 17), `hauteur`, `ralentit`, `tension`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `tour-pari` P | La barre lancée d'en bas à 5 rad·s⁻¹ monte à 71° et revient. « Lancée à 10 rad·s⁻¹, elle… » | ✗ « monte à 142° et revient » (+1) · « fait un tour complet » · ✗ « monte à 71°, mais plus vite » (+2). `reveal` : l'essai ; le pourquoi en 17 |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-ec` V | « Avant d'expliquer ce tour… » J_Δ = 0,020 kg·m², θ̇ = 10 rad·s⁻¹. « E_c = ? » | ✓ 1,0 J · ✗ 2,0 J (DEMI) · ✗ 0,10 J (V2) |
| | **2. Le fil qui garde l'énergie** | | |
| 3 | `aire-torsion` Q | Le moment à exercer, C·θ, en fonction de θ. « Pour tordre le fil de 0 à θ_m, il faut un travail de… » | ✓ ½·C·θ_m² · ✗ C·θ_m² (RECT) · ✗ ½·C·θ_m (V2). `apres` : le même triangle que pour le ressort |
| 4 | `w-couple` D, Q | E_pt = ½·C·θ², nulle quand le fil n'est pas tordu. De θ₁ à θ₂ : « W_C = ? » | ✓ ½·C·(θ₁² − θ₂²) · ✗ ½·C·(θ₂² − θ₁²) (SIGNE) · ✗ ½·C·(θ₁ − θ₂)² (+3). `apres` : W_C = −ΔE_pt |
| 5 | `em-torsion` Q | Plan horizontal du mouvement : E_pp constante, prise nulle. « E_m = ? » | ✓ ½·J_Δ·θ̇² + ½·C·θ² · ✗ ½·m·θ̇² + ½·C·θ² (TRANS) · ✗ ½·J_Δ·θ̇² + ½·J_Δ·θ² (EPT-J) |
| 6 | `vitesse-torsion` D, **C** | C = 2,0·10⁻² N·m·rad⁻¹, θ_m = 0,50 rad, J_Δ = 2,0·10⁻³ kg·m². Ligne : ½·C·θ_m² = ½·J_Δ·θ̇_max². « θ̇_max = ? » | saisi : 1,6 rad·s⁻¹ ; erreurs nommées : 2,5 rad·s⁻¹ (V2, racine oubliée) · ✗ 5,0 rad·s⁻¹ (+4) |
| 7 | `lire-cuvette` Q | La parabole ½·C·θ², la ligne E_m = 2,5 mJ, le pendule en 0,25 rad. « E_c = ? » | ✓ 1,9 mJ · ✗ 1,3 mJ (+1) · ✗ 0,63 mJ (+5). `apres` : trois quarts, comme pour le ressort à mi-chemin |
| 8 | `amorti-torsion` D, Q | L'air freine le pendule : d'une crête à la suivante, θ passe de 0,50 à 0,40 rad ; θ̇ = 0 aux deux crêtes. « ΔE_m = ? » | ✓ −0,90 mJ · ✗ 0 mJ (EM-CONS) · ✗ 0,90 mJ (SIGNE). `apres` : ΔE_m = ½·C·(0,40² − 0,50²) ; la ligne descend, l'énergie part en chaleur |
| | **3. La barre qui monte** | | |
| 9 | `hauteur` Q | La barre écartée de θ ; G à la distance d de l'axe ; aucune cote. « G s'est élevé de… » | ✓ d·(1 − cos θ) · ✗ d·cos θ (+6) · ✗ d·(1 − sin θ) (+6). `apres` : d moins d·cos θ, la distance verticale de l'axe à G |
| 10 | `epp` D, Q | Référence : la position la plus basse de G. « E_pp = ? » | ✓ m·g·d·(1 − cos θ) · ✗ −m·g·d·cos θ (+13, juste si la référence est sur l'axe) · ✗ m·g·ℓ·(1 − cos θ) (HAUT : le bout, pas G) |
| 11 | `petit` D, Q | Pour θ petit, cos θ ≈ 1 − θ²/2 (donné, comme au bac). « E_pp ≈ ? » | ✓ ½·m·g·d·θ² · ✗ m·g·d·θ² (DEMI) · ✗ −½·m·g·d·θ² (+14). `apres` : encore une cuvette ; m·g·d joue le rôle de C |
| 12 | `ralentit` P | Le pendule monte, sans frottement, et ralentit. « Pendant la montée, son énergie mécanique… » | ✗ « diminue » (RALENTIR) · « reste la même » · ✗ « augmente » (+5). `apres` : les barres : E_c baisse, E_pp gagne exactement autant. E_m n'est pas plus grande en bas qu'en haut (EM-BAS) : seul le poids travaille, l'axe ne travaille pas |
| 13 | `bas` Q | Un pendule simple, L = 1,0 m, lâché de 0,20 rad sans vitesse, g = 9,8 m·s⁻². « Sa vitesse en bas est… » | ✓ 0,63 m·s⁻¹ · ✗ 0,39 m·s⁻¹ (V2, racine oubliée) · ✗ 2,0 m·s⁻¹ (HAUT, hauteur prise égale à L·θ). `apres` : v = θ_m·√(g·L) |
| 14 | `tension` P, D | La bille au bout de son fil passe en bas ; seule la flèche du poids est tracée. « La tension du fil est… » | ✗ « égale au poids » (+10) · « plus grande que le poids » · ✗ « plus petite que le poids » (+10). `apres` : Freinet, axe vers le centre : T − m·g = m·v²/L ; en un angle θ, T = m·g·cos θ + m·v²/L |
| 15 | `ed-energie` D, Q | E_m = ½·J_Δ·θ̇² + ½·m·g·d·θ² est constante. On dérive et on simplifie par θ̇. « Il reste… » | ✓ J_Δ·θ̈ + m·g·d·θ = 0 · ✗ J_Δ·θ̇ + m·g·d·θ = 0 (+7) · ✗ J_Δ·θ̈ + ½·m·g·d·θ² = 0 (+7). `apres` : la même équation que par la relation de la dynamique |
| | **4. Osciller ou tourner [bandeau]** | | |
| 16 | `vallee` Q | La courbe m·g·d·(1 − cos θ), sans approximation. « Son sommet, à θ = π, vaut… » | ✓ 2·m·g·d · ✗ m·g·d (+12) · ✗ m·g·d·π²/2 (+8). `apres` : 3,92 J ; l'approximation des petits angles ne vaut plus |
| 17 | `deux-lignes` D, Q | L'énigme, sur la vallée : à 5 rad·s⁻¹, la ligne est à 1,33 J et coupe la courbe en ±71°. À 10 rad·s⁻¹, elle est à 5,33 J. « Au sommet, il reste E_c = ? » | ✓ 1,41 J · ✗ 0 J (+9) · ✗ 5,33 J (EC-EM). `apres` : elle passe le sommet sans s'arrêter : elle tourne. L'énigme est résolue |
| 18 | `trois-reglages` M | Curseur : vitesse de départ. Défi : la plus petite vitesse, à 0,1 rad·s⁻¹ près, pour laquelle la barre fait le tour | Réussi à 8,6 rad·s⁻¹ ; après trois lancers, « Montre-moi » lance à 8,5 puis à 8,6. `apres` : ½·J_Δ·θ̇₀² = 2·m·g·d |
| 19 | `rappel` V, pause | Sans la leçon sous les yeux : C = 0,10 N·m·rad⁻¹, de θ₁ = 0,40 rad à θ₂ = 0,20 rad. « W_C = ? » | ✓ 6,0 mJ · ✗ −6,0 mJ (SIGNE) · ✗ 2,0 mJ (+3). **Position : 19/39, 49 %** |
| | **5. Au bac** | | |
| 20 | `pc19-a` Q | PC 2019 R, partie 2 ; figure 4, E_pt(t) ; question 1. « Premier geste : lire… » | ✓ « la valeur la plus haute de la courbe » · ✗ « la valeur de la courbe à t₁ = 0,3 s » (+15) · ✗ « la valeur imprimée sur l'axe » (GRAD). `apres` : la copie rédigée : E_pt,max = 0,05 J, quand θ = ±θ_m |
| 21 | `pc19-k` **C** | La suite de la question 1 : θ_m = 0,5 rad. « C = ? » | ✓ 0,40 N·m·rad⁻¹ · ✗ 0,20 N·m·rad⁻¹ (DEMI) · ✗ 0,32 N·m·rad⁻¹ (GRAD, 0,04 J lu) |
| 22 | `pc19-m` Q | Question 2, « montrer que E_m = 0,05 J ». « La raison : quand E_pt est maximale, E_c est… » | ✓ « nulle » · ✗ « maximale » (+5) · ✗ « égale à E_pt » (+16). `apres` : le pendule fait demi-tour, θ̇ = 0 ; c'est la phrase qui vaut 0,5 pt |
| 23 | `pc19-b` **C** | Question 3 : t₁ = 0,3 s. « E_c1 = ? » | saisi : 0,025 J. 50 − 25 = 25 mJ ; ici les deux énergies sont égales, d'où l'importance d'écrire la ligne E_c = E_m − E_pt |
| 24 | `pc16-a` Q | PC 2016 N, question 1. « E_m = ? » | ✓ ½·m·L²·θ̇² + ½·m·g·L·θ² · ✗ ½·m·θ̇² + ½·m·g·L·θ² (TRANS) · ✗ ½·m·L²·θ̇² + m·g·L·θ² (DEMI). `apres` : J_Δ = m·L² |
| 25 | `pc16-l` Q | Figure 3 : E_c(θ), une arche. « θ_max = ? » | ✓ 0,2 rad · ✗ 0,4 rad (LARG) · ✗ 0,1 rad (GRAD). `apres` : là où E_c s'annule |
| 26 | `pc16-b` **C** | La même figure, le sommet de l'arche quatre petites divisions au-dessus de « 30 ». « E_m = ? » | ✓ 40 mJ · ✗ 30 mJ (GRAD) · ✗ 0 mJ (+5, lu au bord). `apres` : au sommet, θ = 0 et E_p = 0 |
| 27 | `pc16-c` D, **C** | 2.3 : m = 350 g. « v_max = ? » | ✓ 0,48 m·s⁻¹ · ✗ 0,34 m·s⁻¹ (DEMI) · ✗ 0,23 m·s⁻¹ (V2) |
| 28 | `pc16-d` D, **C** | Question 3 : E_p = E_c, donc E_p = E_m/2. « θ₁ et θ₂ valent… » | ✓ ± 0,14 rad · ✗ ± 0,10 rad (+1) · ✗ ± 0,02 rad (V2, racine oubliée). `apres` : θ_max/√2 |
| 29 | `pc23` D, **C** | PC 2023 N, balançoire lâchée de 9°, ℓ = 2,4 m, g = 10 m·s⁻². Ligne : ½·m·ℓ²·θ̇_max² = ½·m·g·ℓ·θ₀². « θ̇_max = ? » | ✓ 0,32 rad·s⁻¹ · ✗ 18 rad·s⁻¹ (DEG) · ✗ 0,10 rad·s⁻¹ (V2, racine oubliée). `apres` : θ₀ = 9·π/180 = 0,157 rad. La question 2-2 est l'étape 15 |
| 29 bis | `pc25-a` Q | PC 2025 R, question 3-1 et la figure 3. « On veut E_m = ½·J_Δ·θ̇². À quel instant est-ce vrai ? » | ✓ quand θ̇ est la plus grande · ✗ quand θ̇ est nulle · ✗ à n'importe quel instant (EC-EM) |
| 30 | `pc25-em` D, **C** | PC 2025 R, pendule de torsion, J_Δ = 6,67·10⁻³ kg·m² ; figure 3, θ̇(t), sommet 0,25 rad·s⁻¹. Question 3-1. « E_m = ? » | ✓ 0,21 mJ · ✗ 0,42 mJ (DEMI) · ✗ 0,83 mJ (V2). `apres` : au sommet de θ̇, le fil n'est pas tordu : E_m = ½·J_Δ·θ̇_max² |
| 31 | `pc25-w` D, **C** | Question 3-2 : θ̇ = 0 à t₁ = 0 ; 0,20 rad·s⁻¹ à t₂ = 3,4 s. « W_C = ? » | ✓ 0,13 mJ · ✗ −0,13 mJ (SIGNE) · ✗ 0,08 mJ (+5). `apres` : W_C = −ΔE_pt = ΔE_c : le fil rend de l'énergie à la barre |
| 32 | `sm10-a` Q | SM 2010 R, figure 3 : E_m1 = 0,5 J, E_m2 = 2,5 J, sommets de E_p à 2 J. « Dans l'expérience (2), la tige… » | ✓ « tourne toujours dans le même sens » · ✗ « oscille entre −π et π » (+9) · ✗ « monte et s'arrête en haut » (+9) |
| 33 | `sm10-b` **C** | Expérience (1) : l'axe est gradué en π, trois divisions par π. « m = ? » | saisi : 0,34 kg, avec θ_max = π/3 et m = E_m1/(g·(ℓ/2)·(1 − cos θ_max)) ; erreurs nommées : 2π/3 lu (LARG), π lu (GRAD), petits angles (+8), ℓ pour ℓ/2 (HAUT) |
| 34 | `sm10-c` Q | 2.3, expérience (2). « E_c varie entre… » | ✓ 0,5 J et 2,5 J · ✗ 0 J et 2,5 J (EC-EM) · ✗ 0 J et 2 J (+5) |
| 35 | `sm19-a` D, Q | SM 2019 N : la tige est au-dessus de l'axe, un ressort spiral la redresse. Référence en O : E_pp = m·g·ℓ·cos θ. « E_p = ? » | ✓ ½·(C − m·g·ℓ)·θ² + m·g·ℓ · ✗ ½·(C + m·g·ℓ)·θ² + m·g·ℓ (+11) · ✗ ½·C·θ² + m·g·ℓ (+11) |
| 36 | `pc16r` D, **C** | PC 2016 R, le même montage : m = 5.10⁻² kg, L = 7.10⁻¹ m, J_Δ = m·L² ; figure 3, E_C(θ), sommet à 10,8 mJ ; questions 2.1 et 2.3. « \|θ̇\| en θ = 0 : ? » | saisi : 0,94 rad·s⁻¹ ; erreurs nommées : DEMI, V2, « 4 » lu (GRAD) |
| 37 | `bac-redige` | PC 2015 R, questions 3 et 4 (0,75 + 0,75), figure 2 redessinée ; C donnée (« on a trouvé ») | copie, puis comparaison : E_c = 1,2 mJ, \|θ̇\| = 1,0 rad·s⁻¹ ; W_C = −4,0·10⁻⁴ J |
| | **6. Retour et bilan** | | |
| 38 | `retour` D, Q, puis `end` | La barre de l'énigme, m·g·d = 1,96 J. « Lancée avec E_c = 3,5 J, elle… » | ✓ « revient sur ses pas » · ✗ « fait le tour » (+12) · ✗ « s'arrête à l'horizontale » (+12). `apres` : 3,5 J < 3,92 J ; elle monte à 142°. Phrase forte : « L'énergie ne se voit pas ; sur un dessin, si. » |

**C** : l'élève tape la valeur (l'unité écrite après le nombre est lue, multiples compris). Parcours PC : 32 à 34 se passent ; il reste 36 étapes, rappel à 53 % (49 % en SM). 35 et 36 restent en PC : 36 est
un sujet PC sur le même montage.
La partie 4 porte le bandeau « Pour aller plus loin : les grandes amplitudes » ; en SM, il ajoute « Tombé en SM, 2010 R ». La dernière phrase vaut pour les deux filières.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_energie.*` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| RECT (`torsion-moment-traite-constant`) | W = moment × angle | **`aire-torsion`** |
| EPT-J (`torsion-ep-depend-inertie-j`) | E_pt dépend de J_Δ | **`em-torsion`** ; gabarit 1 |
| TRANS (`torsion-ec-formule-translation`) | E_c = ½mv² avec θ̇ à la place de v | **`em-torsion`** (24) |
| RALENTIR (`pendule-ralentir-egale-perdre-energie`) | il ralentit, donc il perd de l'énergie | **`ralentit`** |
| HAUT (`pendule-hauteur-egale-longueur-fil`) | hauteur = L ou arc L·θ | **`bas`** ; gabarit 3 |
| EM-BAS (`pendule-em-maximale-en-bas`) | E_m maximale en bas | **`ralentit`** (dite) |
| SIGNE (`rappel-travail-signe-operateur`) | signe du travail de rappel | **`w-couple`** (8, 19, 31) |
| DEG (`torsion-lecture-angle-non-converti`) | degrés dans une formule en radians | **`pc23`** ; gabarits 1 et 3 |
| GRAD, LARG (`diagramme-…`) | graduation imprimée ; largeur totale | **`pc19-a`**, `pc19-k`, `pc16-l`, `pc16-b` ; **`pc16-l`**, `sm10-b` |
| DEMI, V2, EC-EM | ½ oublié ; carré oublié ; E_c prise pour E_m | `sav-ec`, `petit`, `pc19-k`, `pc25-em` ; `vitesse-torsion`, `bas`, `pc23` ; `deux-lignes`, `pc19-b`, `sm10-c` |
| +1, +2 | proportion : vitesse double, angle double ; moitié de l'angle, moitié de l'énergie ; l'angle ne dépend pas de la vitesse | **`tour-pari`** (17) ; +1 aussi `lire-cuvette`, `pc16-d` |
| +3, +4 | (θ₁ − θ₂)² ; C·θ_m/J_Δ pris pour θ̇ | `w-couple` ; `vitesse-torsion` |
| +5 | E_p donnée à la place de E_c, ou part mal prise | `lire-cuvette`, `ralentit`, `pc19-m`, `pc19-b`, `pc16-b`, `pc25-w`, `sm10-c` |
| +6, +7 | hauteur en cos ou sin ; dérivée d'un carré | `hauteur`, `epp` ; `ed-energie` |
| +8 | approximation des petits angles employée partout | **`vallee`** |
| +9 | la ligne au-dessus du sommet mal interprétée | **`deux-lignes`**, `sm10-a` |
| +10 | T = P au passage en bas | **`tension`** |
| +13, +14 | référence de E_pp oubliée ; signe perdu dans 1 − (1 − θ²/2) | `epp` ; `petit` |
| +15, +16 | autre instant que celui demandé ; E_c = E_p à tout instant | `pc19-a` ; `pc19-m` |
| EM-CONS (`em-conservee-malgre-frottement`) | E_m conservée malgré le frottement | **`amorti-torsion`** ; gabarit 7 |
| +11, +12 | pesanteur oubliée ou comptée à l'envers ; sommet confondu avec l'horizontale | `sm19-a` ; `vallee`, `retour` |

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2019 R](https://www.alloschool.com/element/94419), partie 2 (2 pts) | exemple commenté : 20, 23 | lu sur image |
| [PC 2016 N](https://www.alloschool.com/element/57699) (2,5 pts) | complété : 24, 26 à 28 | lu sur image |
| [PC 2023 N](https://www.alloschool.com/element/142476), partie II, question 2-1 (0,5 pt) | complété : 29 | lu sur image |
| [PC 2025 R](https://www.alloschool.com/element/145799), partie II, question 3 (1,25 pt) | complété : 30, 31 | lu sur image |
| [SM 2010 R](https://www.alloschool.com/element/57606), 2ème partie, question 2 (1,75 pt) | complété, bandeau : 32 à 34 | lu sur image |
| [SM 2019 N](https://www.alloschool.com/element/68288), partie II, question 2-1 (0,75 pt) | complété, bandeau : 35 | lu sur image |
| [PC 2016 R](https://www.alloschool.com/element/57705), questions 2.1 et 2.3 (1,25 pt) | complété : 36 | lu sur image |
| [PC 2015 R](https://www.alloschool.com/element/94476), questions 3 et 4 (1,5 pt) | réponse écrite : 37 | lu sur image |

**PC 2019 R.** « 1. Déterminer l'énergie potentielle de torsion maximale E_ptmax et déduire la constante de torsion C. » (0,75) « 2. sachant que l'énergie mécanique E_m du pendule étudié se
conserve, montrer que E_m = 0,05 J . » (0,5) « 3. Trouver la valeur de l'énergie cinétique E_c1 du pendule à l'instant t₁ = 0,3 s . » (0,75)

**PC 2016 N.** « 1. Ecrire, dans le cas de faibles oscillations, l'expression de l'énergie mécanique E_m du pendule en fonction de m , g , L , θ et la vitesse angulaire θ̇ . » (0,75)
« 2.1. L'abscisse angulaire maximale θ_max . » (0,25) « 2.2. L'énergie mécanique E_m du pendule. » (0,25) « 2.3. La vitesse linéaire maximale v_max du pendule. » (0,5) « 3. Calculer les deux
abscisses angulaires θ₁ et θ₂ pour lesquelles l'énergie potentielle est égale à l'énergie cinétique. » (0,75) Données : m = 350 g, L = 58 cm, g = 9,81 m·s⁻².

**PC 2023 N.** « 2-1- Déterminer la vitesse angulaire maximale θ̇_max du centre d'inertie G. » (0,5) « 2-2- Etablir l'équation différentielle du mouvement vérifiée par l'abscisse angulaire θ(t). » (0,75) θ₀ = 9°,
J_Δ = m.ℓ², ℓ = 2,4 m, g = 10 m.s⁻².

**PC 2025 R.** « En s'aidant du graphique de la figure 3 et en exploitant la conservation de l'énergie mécanique: » « 3-1- Calculer E_m l'énergie mécanique du système étudié. » (0,5) « 3-2- Déterminer W_C le
travail du couple de torsion entre les instants t₁ = 0 s et t₂ = 3,4 s. » (0,75)

**SM 2010 R.** « 2.1- Déterminer à l'aide du graphe, de la figure (3), la nature du mouvement de la tige dans chaque expérience . » (0,5) « 2.2- Préciser à partir du graphe la valeur maximale de
l'abscisse angulaire θ du pendule dans l'expérience (1) . En déduire la masse m de la tige . » (0,75) « 2.3-Au cours de l'expérience (2) , l'énergie cinétique de la tige varie entre une valeur
minimale E_c(min) et une valeur maximale E_c(max) . Trouver la valeur deE_c(min) et celle de E_c(max) . » (0,5) ℓ = 60,0 cm, g = 9,80 m·s⁻².

**SM 2019 N.** « 2-1- Montrer que l'expression de l'énergie potentielle totale de l'oscillateur E_p = E_pp + E_pt à un instant t est : E_p = ½(C − mgℓ)θ² + mgℓ . (0,75 pt) »

**PC 2016 R.** « En exploitant la courbe de la figure3, déterminer : » « 2.1. la valeur de l'énergie mécanique E_m du système étudié. » (0,5) « 2.3. la valeur absolue de la vitesse angulaire θ̇ du système à
l'instant de son passage par la position θ=0 . » (0,75)

**PC 2015 R.** « 3- Trouver la valeur absolue de la vitesse angulaire à l'instant de passage de l'oscillateur par une position d'abscisse angulaire θ₁= 0,2 rad. » (0,75) « 4- Calculer le travail du couple de
torsion W_C lorsque l'oscillateur passe de la position d'équilibre repérée par l'abscisse angulaire θ = 0, à la position repérée par l'abscisse angulaire θ₁. » (0,75)

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, petits angles au-dessus de 0,30 rad quand on emploie θ²/2. Poids R / E / P : PC 50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | Capacités | Leurres |
|---|---|---|---|---|---|
| 1 | `ep-torsion` | R, 1 | C, θ (parfois en degrés) : E_pt, W_C entre deux angles ; effet de J_Δ × 2 | 1.4.5.7 à 9 | RECT, SIGNE, EPT-J, DEG |
| 2 | `ep-torsion-v` | R, 2 | J_Δ, C, θ_m : E_m, θ̇_max, θ̇ en un angle | 1.4.5.10, 11 | TRANS, V2, +1 |
| 3 | `ep-pesant` | R, 2 | m, d, θ : hauteur, E_pp exacte et approchée, vitesse en bas | 1.4.5.13, 14 | HAUT, +6, DEMI, DEG |
| 4 | `ep-diagramme-t` | P, 3 | E_pt(t) ou E_pp(t) : E_m, T₀ (double de la période lue), C et J_Δ, ou m, E_c, W (formes PC 2013 N, 2019 R, 2014 R question 4) | 1.4.5.9 à 12 | GRAD, SIGNE, période de l'énergie |
| 5 | `ep-diagramme-theta` | P, 3 | E_c(θ) ou E_p(θ) : θ_m, E_m, v_max, C et J_Δ, angles où E_c = E_p (formes PC 2016 N, 2017 N, 2013 R) | 1.4.5.12 à 14 | GRAD, LARG, +1 |
| 6 | `ep-tour` | P, 3 | vallée et ligne : oscille ou tourne, θ_max, E_c minimale et maximale ; bandeau « pour aller plus loin » en PC | 1.4.5.12 (hors faibles oscillations) | +8, +9, LARG |
| 7 | `ep-cretes` | E, 3 | relevé des crêtes d'un pendule réel, dispersion comprise : E_m à chaque crête, ΔE_m par oscillation, l'expliquer | 1.4.5.11, 14 | EM-CONS, SIGNE, +3 |
| 8 | `ep-demontre` | P, 3 | démonstration à trous : E_pp approchée, E_m, sa dérivée, l'équation (formes PC 2018 R, 2023 N) | 1.4.5.13, 14 | +7, +14, DEMI |

## 8. Contrôles, histoire, incertitudes

- **Énigme** : ½·0,1067·25 = 1,33 J, cos θ = 1 − 1,33/1,96 = 0,32, θ = 71° ; à 10 rad·s⁻¹, 5,33 J, il reste 1,41 J au sommet. Monter à 142° demande 3,50 J, soit 8,1 rad·s⁻¹ : à dire dans l'`apres` de 37. Vitesse limite √(2·3,92/0,1067) = 8,57 rad·s⁻¹.
- **`vitesse-torsion`** : √(C/J_Δ)·θ_m = 3,16·0,50 = 1,58 rad·s⁻¹ ; sans racine 2,5 ; C·θ_m/J_Δ = 5,0. **`lire-cuvette`** : ½·0,02·0,25² = 0,63 mJ ; E_c = 1,88 mJ. **`amorti-torsion`** : 0,01·(0,16 − 0,25) = −0,90 mJ. **`rappel`** : 0,05·(0,16 − 0,04) = 6,0 mJ. **`bas`** : 0,20·√9,8 = 0,626 m·s⁻¹ ; √(2·9,8·0,20) = 1,98.
- **PC 2019 R** : C = 2·0,05/0,25 = 0,40 ; à 0,3 s, la courbe de E_pt (période 0,4 s) vaut 25 mJ.
- **PC 2016 N** : √(2·0,040/0,35) = 0,478 ; ½·m·g·L·θ_max² = 39,8 mJ, cohérent avec la lecture ; 0,20/√2 = 0,141 rad.
- **PC 2023 N** : 0,1571·√(10/2,4) = 0,321 rad·s⁻¹ ; en degrés, 18,4 ; sans racine, 0,103.
- **PC 2025 R** : ½·6,67·10⁻³·0,25² = 0,208 mJ ; à 3,4 s, ½·6,67·10⁻³·0,20² = 0,133 mJ, lecture à 0,01 près ; reste 0,075 mJ en E_pt.
- **SM 2010 R** : m·g·ℓ = 2 J donne aussi m = 0,34 kg.
- **PC 2016 R** : ½·(C − m·g·L)·θ_max² = ½·(1,31 − 0,343)·0,0225 = 10,9 mJ, lu 10,8 ; θ̇ = √(2·0,0108/0,0245) = 0,94 rad·s⁻¹.
- **PC 2015 R** : ½·0,02·0,4² = 1,6 mJ ; E_c = 1,6 − 0,4 = 1,2 mJ ; √(2·1,2·10⁻³/2,4·10⁻³) = 1,0 rad·s⁻¹ ; W_C = −½·0,02·0,2² = −4,0·10⁻⁴ J.
- **Histoire** : aucune accroche propre [NT].
- **Points ouverts** : les jeux `cuvette` et `pendule` ; les conceptions « + ».

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Tâches manquantes** : la non-conservation du pendule de torsion (`1.4.5.11`) et le travail du couple au bac (PC 2025 R, 0,75 pt) ont leurs étapes ; l'angle en degrés aussi (PC 2023 N).
- **Réponses qui se lisaient ou se gagnaient par hasard** : `tension` affichait sa relation ; `pc19-b` donnait 25 mJ par une ligne fausse (on choisit la ligne) ; `pc16-b`, `sm10-b` disaient leur lecture.
- **Ordre** : `ralentit` devient un pari au moment où l'idée sert ; tension et équation avant la vallée.
- **Faibles oscillations** : la partie 4 dépasse le cadre et le dit ; elle garde l'énigme, parce qu'elle seule fait lire une ligne au-dessus d'un sommet.
- **Gabarits** : le niveau E porte sur un relevé de crêtes ; la démonstration passe en P.

### Reprise avant l'écriture (25 décembre 2026)

- **Ordre (règle B11)** : l'énigme ouvre, « Ce qu'il faut savoir » suit et dit pourquoi on s'arrête.
- **Seconde lecture des sujets**, mot pour mot, sur les PDF d'AlloSchool (pages affichées) : les six cités, et PC 2015 R, PC 2016 R en plus. Écarts corrigés : « Etablir » (PC 2023 N), « deE_c(min) » (SM 2010 R),
  la figure de PC 2016 N (quatre petites divisions au-dessus de « 30 », pas une).
- **SM 2019 N, question 2-4-2, retirée** : J_Δ = 2,5.10⁻² kg.m² est plus petit que m·OG² = 0,1 × 0,584² = 3,4.10⁻² kg.m². Aucun solide réel n'a ces données (même défaut que SM 2024 R). La question 2-1, littérale,
  reste. PC 2016 R, dont les données sont possibles, prend la place du calcul : c'est aussi un sujet PC.
- **Calculs saisis** : dix valeurs du bac se tapent au lieu de se choisir, et `vitesse-torsion` aussi.
- **Réponse écrite** : `bac-redige`, PC 2015 R, questions 3 et 4.
- **Options reconnaissables à leur forme** : `hauteur` (une seule parenthèse), `epp`. `hauteur` devient une question notée : on peut la raisonner sur la figure.
- **Après les contrôles et les captures** : une question de plus, `pc25-a` (six étapes de suite sans question) ; le barème de SM 2010 R 2.3 retiré de
  `sm10-c` (« 0,5 pt » donnait la réponse, 0,5 J) ; dans `retour`, la scène affiche l'énergie de départ et non la vitesse.
- **Relecture de la science (26 décembre)** : « sans frottement » dit dans l'énigme et les grands angles ; la règle « osciller ou tourner » ne vaut plus au cas limite ; SM 2019 N dessiné
  avec sa tige et G ; pièges confondus réunis (`sm10-b`, `pc16r`) ; `tension` a sa bonne option en premier.
- **Relecture dans le navigateur (26 décembre)** : `vallee` ne montre plus ses sommets avant la question ; dans `deux-lignes` et `trois-reglages`, la barre suit le vrai mouvement et ne
  s'arrête plus en route ; dans `deux-lignes`, le rouge est pour *E*_{c} seulement ; un calcul déjà réussi montre sa propre figure quand on y revient ; textes qui se touchaient au téléphone (bilan, sous-titres, *θ*) ; bouton de `bac-redige` visible sans défiler, avec une coupe « […] » dans la citation.
- **À valider par un enseignant** : les conceptions « + » du §5.
