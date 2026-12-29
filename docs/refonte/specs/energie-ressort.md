# Spec v3 : l'énergie de l'oscillateur solide-ressort (`pc/energie-ressort`)

> Plan d'auteur pour `/pilote/energie-ressort` (fichiers `energie-ressort-*.js`), première leçon du chapitre `aspects-energetiques`,
> pour **toutes les filières**, suite de [`oscillateur-elastique`](oscillateur-elastique.md). Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M8 (`docs/bible/02-physique.md` l. 1602-1662). Relevé :
> [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée, non portée : `content/pc/aspects-energetiques/`.
>
> **37 étapes** (32 en parcours SVT), 1 manipulation, 7 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 13, SM p. 13-14 | SVT p. 10 | Libellé (identique) | Étapes |
|---|---|---|---|
| `1.4.5.1` | `1.4.4.1` | « Déterminer le travail d'une force extérieure exercée par un ressort. » | 3 à 6, 29, 31 |
| `1.4.5.2` | `1.4.4.2` | « Connaître et exploiter l'expression de l'énergie potentielle élastique. » | 7 à 9, 13, 16, 26, 34 |
| `1.4.5.3` | `1.4.4.3` | « Connaître et exploiter la relation entre le travail d'une force appliquée par un ressort et la variation de l'énergie potentielle élastique. » | 6, 7, 19, 29, 31 |
| `1.4.5.4` | `1.4.4.4` | « Connaître et exploiter l'expression de l'énergie mécanique d'un système solide-ressort. » | 10, 11, 14, 27, 33, 36 |
| `1.4.5.5` | `1.4.4.5` | « Exploiter la conservation et la non-conservation de l'énergie mécanique d'un système solide-ressort. » | 2, 10 à 14, 19, 22 à 24, 27, 28, 32, 35, 36 |
| `1.4.5.6` | `1.4.4.6` | « Exploiter les diagrammes d'énergie. » | 12, 15 à 18, 25 à 27, 33 à 35 |

- **L'équation différentielle par l'énergie** n'est nommée par aucun de ces libellés. Elle est tombée huit fois en SM, une fois en PC
  (2023 N, sur un pendule), jamais en SVT, **et jamais sur un ressort horizontal**. Étapes 20, 21, avec le bandeau « Tombé en SM (pendules, ressort
  incliné) et une fois en PC (pendule) », bouton « Passer à la suite » vers l'étape 22. Le sujet SM 2023 N (33 à 35) porte le bandeau « Sujet SM (pour aller
  plus loin) » en PC et en SVT ; en SM, « Sujet de ta filière ».
- **Identifiants** : `1.4.4.x` est l'énergie en SVT et les oscillateurs en PC et SM. Un objet `capacites` par filière.

### 1.2 Hors de cette leçon
Deux énergies potentielles qui varient ensemble (ressort incliné ou vertical) : `ressort-incline`. Torsion et pendules : `energie-pendules`.
La puissance n'est pas au cadre. La chaleur est nommée, jamais calculée autrement que par ΔE_m.

### 1.3 Ce que l'élève sait déjà
De `oscillateur-elastique` : F_x = −K·x, x(t), v(t), T₀ = 2π√(m/K), V_max = 2πX_m/T₀, le frottement qui réduit l'amplitude. De 1ère Bac [SEC] :
W = F·d·cos α, le théorème de l'énergie cinétique, E_c = ½·m·v², E_pp = m·g·z. De `rlc-libre` : l'énergie passe du condensateur à la bobine, et
la somme se conserve sans résistance.

## 2. L'énigme et la chaîne des idées

**L'énigme (`mi-chemin-pari`).** Un solide oscille entre −X_m et X_m. En O, il va à la vitesse maximale ; en X_m, il est arrêté. **À mi-chemin,
en X_m/2, a-t-il la moitié de sa vitesse maximale ?** Non : 87 %. Pour le comprendre, il faut compter l'énergie, pas les distances.

**Le fil : « la somme ne bouge pas ; chacune des deux prend ce que l'autre perd. »**

1. La force du ressort change en route : on ne peut pas écrire F × d → 2. le travail est l'aire d'un triangle, ½·K·x² → 3. vers O le ressort
donne, en s'éloignant de O il reprend → 4. ce qu'il peut donner est rangé dans le ressort : E_pe = ½·K·x² → 5. W = −ΔE_pe → 6. ce que perd
E_pe, E_c le gagne : E_m constante → 7. aux extrémités tout est en E_pe, en O tout est en E_c → 8. la cuvette : E_c est ce qui manque pour
atteindre la ligne E_m → 9. à mi-chemin, un quart en E_pe, trois quarts en E_c → 10. lire un diagramme en x², en x, en t → **pause, rappel** →
11. dériver E_m redonne l'équation → 12. le frottement fait descendre la ligne → 13. le bac.

**Valeurs de la leçon** : m = 250 g, K = 25 N·m⁻¹, X_m = 4,0 cm. E_m = 20 mJ, V_max = 0,40 m·s⁻¹, T₀ = 0,63 s. En X_m/2 : E_pe = 5 mJ, E_c = 15 mJ,
v = 0,35 m·s⁻¹.

## 3. La figure-clé : la cuvette d'énergie

Scène `courbe` copiée de `rlc-libre-scenes-b.js`, avec **un jeu nouveau `cuvette`** : l'axe des x, la parabole E_pe(x), la ligne E_m, un point qui suit
le solide, et le segment vertical entre la parabole et la ligne (c'est E_c). Dessous, le ressort horizontal (jeu `ressort` de `mobile`, défini dans
`oscillateur-elastique`), lié par la même abscisse x. À droite, les barres E_c, E_pe, E_m de `couple` (`rlc-libre-scenes-d.js`).
**Jeu accepté le 24 décembre 2026 (voir `docs/ETAT.md`)**, comme pour la leçon précédente. **Version sans ce jeu** : la parabole et la ligne se tracent dans `courbe` avec
ses fonctions de courbe existantes ; le segment devient une lecture chiffrée.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `aire-pari` | la droite F = K·x, de O à X_m ; `reveal` : l'aire sous la droite, un triangle |
| 2 | `epe` | la parabole E_pe(x) se trace pendant que le solide s'écarte |
| 3 | `double-ecart` | la parabole, coupée à 4 cm ; `reveal` : sa suite jusqu'à 8 cm |
| 4 | `em-constante` | `reveal` : la ligne horizontale E_m, au niveau du lâcher |
| 5 | `ec-lue` | le solide en −3 cm ; `reveal` : le segment qui est E_c |
| 6 | `mi-chemin` | arrêt en X_m/2 ; `reveal` : les parts 5 et 15 mJ |
| 7 | `frottement-pari` | l'eau freine le solide ; `reveal` : la ligne descend, les bords se rapprochent |

**Ses paris** : `aire-pari`, `mi-chemin-pari` (posé en 2, résolu en 13), `double-ecart`, `frottement-pari`.

**Autres scènes** : `courbe` jeu `energies` (E_c, E_pe, E_m en fonction de t), `droite` (`lois-de-newton-scenes-c.js`) pour E_pe en fonction de x²,
`calcul`, `quiz`, `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-ec` V | m = 500 g, v = 0,60 m·s⁻¹ (d'autres valeurs que celles de la leçon). « E_c = ? » | ✓ 90 mJ · ✗ 180 mJ (DEMI) · ✗ 150 mJ (V2, le carré oublié) |
| | **1. L'énigme** | | |
| 2 | `mi-chemin-pari` P | Le solide va de X_m à −X_m ; le plus vite en O, arrêté en X_m. Figure immobile : un mouvement montrerait la vitesse. « En X_m/2, sa vitesse est… » | ✗ « la moitié du maximum » (+1) · « plus de la moitié » · ✗ « moins de la moitié » (+13). `apres` : ton pari est noté, sans verdict ; `mi-chemin` le tranche |
| | **2. Le travail du ressort** | | |
| 3 | `aire-pari` P | Une force constante F sur une distance d fournit F·d. Ici la main tire lentement de O à X_m ; sa force part de zéro et finit à K·X_m. À l'écran, la droite seule. « Comparé à (K·X_m) × X_m, le travail de la main est… » | ✗ « égal » (RECT) · « la moitié » · ✗ « le double » (+2). `reveal` : le triangle, et le rectangle en pointillé. `apres` : ½·K·X_m² |
| 4 | `aire-calc` Q | K = 25 N·m⁻¹, X_m = 4,0 cm. « Le travail fourni vaut… » | ✓ 0,020 J · ✗ 0,040 J (RECT) · ✗ 0,50 J (V2, carré de X_m oublié). `apres` : 0,020 J = 20 mJ |
| 5 | `signe-retour` Q | On lâche le solide en X_m ; il revient vers O. F⃗ n'est pas dessinée. « Le travail de la force du ressort est… » | ✓ « positif » · ✗ « négatif » (SIGNE) · ✗ « nul » (+3). `reveal` : F⃗, puis le retour. `apres` : force et déplacement dans le même sens. En s'éloignant de O, le travail est négatif |
| 6 | `travail` D, Q | Lignes données, pour la **main** : de O à x₁, ½·K·x₁² ; de O à x₂, ½·K·x₂² ; donc de x₁ à x₂, la différence. Le solide va lentement : le ressort fait l'opposé de la main. « W(F⃗) = ? » | ✓ ½·K·(x₁² − x₂²) · ✗ ½·K·(x₂² − x₁²) (SIGNE) · ✗ ½·K·(x₁ − x₂)² (+4). `apres` : vrai aussi quand on traverse O ; seuls le départ et l'arrivée comptent |
| | **3. L'énergie rangée dans le ressort** | | |
| 7 | `epe` D, Q | La main a fourni 20 mJ ; au retour, le ressort les rend. Entre les deux, ils étaient rangés en lui : E_pe = ½·K·x², nulle quand il n'est pas déformé. Rappel donné : ΔE_pe = arrivée − départ. « Alors W(F⃗) = ? » | ✓ −ΔE_pe · ✗ ΔE_pe (SIGNE) · ✗ −ΔE_c (+5). `apres` : ce que le ressort donne, il le perd |
| 8 | `double-ecart` P | La parabole, coupée à 4 cm. Le ressort écarté de 4 cm garde 20 mJ. « Écarté de 8 cm, il garde… » | ✗ 40 mJ (+6) · 80 mJ · ✗ 160 mJ (+6). `apres` : x², donc quatre fois plus |
| 9 | `epe-masse` Q | Même ressort, même écart, un solide deux fois plus lourd. « E_pe est… » | ✓ « la même » · ✗ « deux fois plus grande » (EPE-M) · ✗ « deux fois plus petite » (EPE-M). `apres` : ni la masse ni la vitesse n'entrent dans ½·K·x² ; ce n'est pas m·g·h |
| | **4. Le solide et le ressort** | | |
| 10 | `em-constante` D, Q | Sans frottement, seule F⃗ travaille. La ligne E_m n'est pas encore tracée. Ligne 1 : ΔE_c = W(F⃗). Ligne 2 : W(F⃗) = −ΔE_pe. « Donc… » | ✓ E_c + E_pe est constante · ✗ E_c et E_pe sont constantes (+7) · ✗ E_c = E_pe (EGAL). `apres` : E_m = E_c + E_pe (E_pp reste nulle : le plan est horizontal et sert de référence) |
| 11 | `deux-bouts` Q | La cuvette, la ligne E_m, le solide en X_m ; aucun segment. « En X_m, l'énergie mécanique est… » | ✓ « tout entière en E_pe » · ✗ « tout entière en E_c » (+8) · ✗ « nulle à cet instant » (EC-EM). `apres` : E_m = ½·K·X_m² = ½·m·V_max² |
| 12 | `ec-lue` Q | La cuvette, le solide en x = −3 cm. « E_c est la hauteur… » | ✓ « entre la parabole et la ligne E_m » · ✗ « entre l'axe et la parabole » (+8) · ✗ « entre l'axe et la ligne E_m » (EC-EM). `apres` : la ligne coupe la parabole en ±X_m : au-delà, E_c serait négative |
| 13 | `mi-chemin` D, Q | Cuvette sans nombres ni quadrillage, le solide encore en X_m. x = X_m/2. « E_pe = ? » | ✓ ¼·E_m · ✗ ½·E_m (+1) · ✗ ¾·E_m (+8). `reveal` : il va en X_m/2, les deux parts se dessinent. `apres` : il reste ¾·E_m pour E_c, donc v = V_max·√(3/4) = 0,87·V_max. L'énigme est résolue. Phrase forte : « À mi-chemin, le ressort n'a gardé qu'un quart. » |
| 14 | `vitesse-point` D, Q | m = 250 g ; en x = 3,2 cm, E_pe = 12,8 mJ ; E_m = 20 mJ. « v = ? » | ✓ 0,24 m·s⁻¹ · ✗ 0,32 m·s⁻¹ (+8) · ✗ 0,40 m·s⁻¹ (EC-EM). `apres` : E_c = E_m − E_pe, puis v = √(2·E_c/m) : c'est la question la plus fréquente |
| 15 | `trois-reglages` M | Curseurs K, X_m, position x ; la cuvette et les barres. Défi : E_m = 45 mJ avec K = 25 N·m⁻¹ | Réussi quand la valeur affichée est 45 mJ avec K = 25 N·m⁻¹ (X_m = 6,0 cm). Phrase forte : « La position change le partage, jamais la somme. » |
| | **5. Lire un diagramme** | | |
| 16 | `droite-x2` D, Q | Un autre ressort. E_pe en fonction de x² : une droite par l'origine ; elle passe par 16 cm² et 32 mJ, pente 20 J·m⁻². « K = ? » | ✓ 40 N·m⁻¹ · ✗ 20 N·m⁻¹ (DEMI) · ✗ 10 N·m⁻¹ (DEMI, dans l'autre sens) |
| 17 | `qui-est-qui` Q | Lâché à t = 0 sans vitesse ; deux courbes en fonction de t, l'une part de 20 mJ, l'autre de zéro. « À t = 0, E_c vaut… » | ✓ 0 mJ · ✗ 10 mJ (EGAL) · ✗ 20 mJ (EC-EM). `apres` : E_c est donc la courbe qui part de zéro |
| 18 | `deux-fois` Q | E_pe(t) : une crête à 0, à 0,31 s et à 0,63 s. « La période T₀ du mouvement est… » | ✓ 0,63 s · ✗ 0,31 s (+9) · ✗ 1,26 s (+9). `reveal` : x(t) sous la courbe d'énergie. `apres` : x² est le même en X_m et en −X_m : deux crêtes par oscillation |
| 19 | `rappel` V, pause | Sans la leçon sous les yeux : K = 50 N·m⁻¹, de x₁ = 2,0 cm à x₂ = 4,0 cm. « W(F⃗) = ? » | ✓ −30 mJ · ✗ 30 mJ (SIGNE) · ✗ −10 mJ (+4, le carré de la différence). **Position : 19/37, 51 %** |
| | **6. L'équation par l'énergie [bandeau]** | | |
| 20 | `ed-energie` D, Q | E_m = ½·m·ẋ² + ½·K·x² est constante. « En dérivant par rapport au temps : » | ✓ m·ẋ·ẍ + K·x·ẋ = 0 · ✗ m·ẍ + K·x·ẋ = 0 (+10) · ✗ m·ẋ + K·x = 0 (+10) |
| 21 | `ed-fin` Q | On met ẋ en facteur ; ẋ n'est pas toujours nul. « Il reste… » | ✓ ẍ + (K/m)·x = 0 · ✗ ẋ + (K/m)·x = 0 (+10) · ✗ ẍ + (m/K)·x = 0 (+15). `apres` : la même équation que par la deuxième loi |
| | **7. Le frottement** | | |
| 22 | `frottement-pari` P | Une petite plaque, sous le solide, traîne dans l'eau. « Après une oscillation, l'énergie mécanique est… » | ✗ « la même » (EM-CONS) · « plus petite » · ✗ « plus grande » (FROT). `apres` : la ligne descend, X_m aussi ; l'énergie perdue est passée en chaleur, elle ne revient pas |
| 23 | `bilan-f` D, Q | Deux forces travaillent : ΔE_c = W(F⃗) + W(f⃗), et W(F⃗) = −ΔE_pe. « W(f⃗) = ? » | ✓ ΔE_m · ✗ ΔE_c (+5) · ✗ ΔE_pe (+5). `apres` : le travail du frottement est négatif |
| 24 | `delta-em` D, Q | X_m passe de 4,0 à 2,0 cm. Aux deux instants, v = 0. « ΔE_m = ? » | ✓ −15 mJ · ✗ −10 mJ (+1, amplitude moitié, énergie moitié) · ✗ 15 mJ (SIGNE). `apres` : c'est ce que le frottement a pris |
| | **8. Au bac** | | |
| 25 | `svt25-a` modèle rédigé, Q | SVT 2025 N, figure 4, E_pe en fonction de x_G. On cherche E_pe,max. « Où la lis-tu ? » | ✓ « au bord, en x_G = ±0,04 m » · ✗ « au centre, en x_G = 0 » (+8) · ✗ « en face du nombre imprimé, 10 » (GRAD). `apres` : 3.1 rédigée ; 10 mJ est l'échelle, le bord est à quatre divisions : 40 mJ |
| 26 | `svt25-b` Q | 3.2, X_m = 0,04 m. « K = ? » | ✓ 50 N·m⁻¹ · ✗ 25 N·m⁻¹ (DEMI) · ✗ 12,5 N·m⁻¹ (LARG, 8 cm pris pour X_m) |
| 27 | `svt25-c` Q | 3.3, en x_G = 0,02 m. « E_c = ? » | ✓ 30 mJ · ✗ 20 mJ (EGAL) · ✗ 10 mJ (+8, E_pe donnée à la place) |
| 28 | `pc17-ec` Q | PC 2017 R, question 3 : X_m = 6 cm, K = 20 N·m⁻¹, à t₁ = 0,3 s ; T₀ = 0,4 s ; φ = 0. « E_C1 = ? » | ✓ 36 mJ · ✗ 0 mJ (+8) · ✗ 27 mJ (+16). `apres` : t₁ = ¾·T₀ : le solide passe en O, tout est en E_c |
| 29 | `pc17-w` Q | Question 4 : de x_A = 0 à x_B = X_m/2. « W_AB(F⃗) = ? » | ✓ −9,0 mJ · ✗ 9,0 mJ (SIGNE) · ✗ −18 mJ (RECT) |
| 30 | `pc15-a` Q | PC 2015 N, figure 3 : crêtes 2,5 cm à 0 et 1,0 cm à 1,2 s. « Le régime est… » | ✓ « pseudo-périodique » · ✗ « périodique » (EM-CONS) · ✗ « apériodique » (+11) |
| 31 | `pc15-b` D, Q | Question 2, k = 20 N·m⁻¹. Ligne : ΔE_pe = ½·k·(x₁² − x₀²). « W(F⃗) = ? » | ✓ 5,25 mJ · ✗ −5,25 mJ (SIGNE) · ✗ 2,25 mJ (+4). `apres` : le ressort a rendu cette énergie |
| 32 | `pc15-c` Q | Question 3. « ΔE_m = ? » | ✓ −5,25 mJ · ✗ 0 mJ (EM-CONS) · ✗ 5,25 mJ (FROT). `apres` : v = 0 aux deux crêtes, donc ΔE_m = ΔE_pe. L'explication vaut des points : l'élève l'écrit, puis compare avec « les frottements ont dissipé cette énergie » |
| 33 | `sm23-a` Q | SM 2023 N : cube d'arête a, plan (P) pour référence de E_pp. « En plus de ½·K·x², E_P contient… » | ✓ ½·m·g·a · ✗ m·g·a (+12) · ✗ m·g·x (+12, une position prise pour une hauteur). `apres` : une constante soulève la cuvette, elle ne change rien au mouvement |
| 34 | `sm23-b` Q | Figure 2 : E_P varie de 2 à 8 mJ ; a = 2 cm, g = 10 m·s⁻². « m = ? » | ✓ 20 g · ✗ 10 g (+12) · ✗ 80 g (+12, lu sur 8 mJ). `apres` : la suite, K = 3,2 N·m⁻¹ et φ = +π/4, se fait comme dans `oscillateur-elastique` |
| 35 | `sm23-v` D, Q | Question 4 : à 0,25 s, la courbe donne E_P = 5 mJ ; son maximum est 8 mJ. « v = ? » | ✓ 0,55 m·s⁻¹ · ✗ 0,89 m·s⁻¹ (EC-EM) · ✗ 0,71 m·s⁻¹ (+8). `apres` : au maximum de E_P, le solide est arrêté : E_m = 8 mJ |
| 36 | `retour` Q | « Où E_c et E_pe sont-elles égales ? » (87 % s'est déjà affiché en 13 : l'ancienne question se lisait.) | ✓ « à 71 % de X_m » · ✗ « à 50 % de X_m » (+1) · ✗ « à 87 % de X_m » (la valeur de la vitesse prise pour une position). `apres` : E_pe = ½·E_m, donc x² = ½·X_m². Phrase forte : « Ce que le ressort perd, le solide le gagne. » |
| 37 | `fin`, scène `end` | Le bilan | |

Étape modèle rédigé : 25, puis 27 et 31 complétées par l'élève. La question 2 de PC 2017 R (énergie mécanique, 0,75 pt) se lit dans l'`apres` de 28.
Parcours SVT : 20, 21, 33 à 35 se passent ; il reste 32 étapes, rappel à 59 %.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_energie.*` de `content/pc/aspects-energetiques/items.yaml` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| RECT (`epe-force-rappel-traitee-constante`) | W = force × distance, sans ½ | **`aire-pari`** (4, 29) |
| EPE-M (`epe-depend-masse-ou-vitesse`) | E_pe dépend de m ou de v | **`epe-masse`** ; gabarit 1 |
| SIGNE (`rappel-travail-signe-operateur`) | W de la force du ressort pris du signe du travail fourni | **`signe-retour`** (6, 7, 19, 24, 29, 31) |
| DEMI (`energie-oublie-facteur-demi`) | ½ oublié | **`sav-ec`**, `droite-x2`, `svt25-b` |
| V2 (`confusion-v-et-v-carre`) | carré oublié | `sav-ec`, `aire-calc` |
| EGAL (`pendule-em-maximale-en-bas`, seconde moitié) | E_c et E_pe toujours égales | **`em-constante`** (17, 27) |
| EC-EM (`confond-ec-et-em`) | E_c prise pour E_m | **`deux-bouts`** (12, 14, 17, 35) |
| EM-CONS (`em-conservee-malgre-frottement`) | E_m conservée malgré le frottement | **`frottement-pari`** (30, 32) |
| FROT (`frottement-restitue-energie`) | le frottement rend de l'énergie | **`frottement-pari`** (32) |
| GRAD (`diagramme-graduation-imprimee-confondue-maille`) | la valeur imprimée prise pour la valeur lue | **`svt25-a`** |
| LARG (`diagramme-largeur-totale-confondue-amplitude`) | la largeur totale prise pour X_m | **`svt25-b`** |
| +1 | à mi-chemin, tout vaut la moitié | **`mi-chemin`** (2, 36) |
| +2, +3 | la force grandit, donc plus que le rectangle ; travail nul au retour | `aire-pari` ; `signe-retour` |
| +4 | (x₁ − x₂)² pris pour x₁² − x₂² | `travail`, `rappel`, `delta-em` |
| +5, +7 | le travail relié à la mauvaise énergie ; chaque énergie constante | `epe`, `bilan-f` ; `em-constante` |
| +6 | écart double, énergie double | **`double-ecart`** |
| +8 | E_c et E_pe échangées | **`ec-lue`** (11, 13, 27, 28) |
| +9 | période de l'énergie prise pour celle du mouvement | **`deux-fois`** |
| +10 | dérivée d'un carré : ẋ oublié | `ed-energie` |
| +11 | régimes confondus | `pc15-a` |
| +13 | plus loin, donc presque arrêté | `mi-chemin-pari` |
| +15, +16 | rapport K/m inversé ; ¾ du temps pris pour ¾ de l'énergie | `ed-fin` ; `pc17-ec` |
| +12 | E_pp oubliée, ou comptée depuis le haut du cube | `sm23-a`, `sm23-b` |

`epe-confondue-avec-epp` : `apres` de `epe-masse`, et leurre m·g·x du gabarit 1. `M-OSC-ENER-1` (`systemes-oscillants`) est couverte par EC-EM et +8. Les conceptions de torsion et de pendule vont dans `energie-pendules`.

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [SVT 2025 N](https://www.alloschool.com/element/145868), partie 2, question 3 (1,75 pt) | exemple commenté : 25 à 27 | lu sur image |
| [PC 2017 R](https://www.alloschool.com/element/57717), questions 3 et 4 (1,5 pt) | complété : 28, 29 | lu sur image |
| [PC 2015 N](https://www.alloschool.com/element/94472), deuxième partie (2,5 pts) | complété : 30 à 32 | lu sur image |
| [SM 2023 N](https://www.alloschool.com/element/142464), partie 2 (2,5 pts) | complété : 33, 34 | lu sur image |

**SVT 2025 N.** « 3. On choisit l'état où le ressort n'est pas déformé comme état de référence de l'énergie potentielle élastique E_pe et le plan
horizontal contenant G comme état de référence de l'énergie potentielle de pesanteur E_pp. La courbe de la figure 4 donne le diagramme de l'énergie
potentielle élastique E_pe de l'oscillateur (solide – ressort). » « 3.1. Déterminer graphiquement la valeur maximale E_pe,max de l'énergie potentielle
élastique. » (0,5) « 3.2. Déduire la valeur de la raideur K du ressort. » (0,5) « 3.3. Déterminer la valeur de l'énergie cinétique du solide lorsque G
passe par la position d'élongation x_G = 0,02m. » (0,75) m = 200 g.

**PC 2017 R.** « 3- Trouver la valeur de l'énergie cinétique E_C1 de l'oscillateur mécanique à l'instant t₁ = 0,3s. » (0,75) « 4- Calculer le travail
W_AB(F⃗) de la force de rappel lorsque le centre d'inertie G se déplace de la position A d'abscisse x_A = 0 à la position B d'abscisse x_B = X_m/2. »
(0,75) K = 20 N·m⁻¹ ; figure 2 : X_m = 6 cm, T₀ = 0,4 s.

**PC 2015 N.** « 1- Quel régime des oscillations mis en évidence par la courbe de la figue 3 ? » (0,5) « 2- En calculant la variation de l'énergie
potentielle d'élasticité de l'oscillateur entre les instants t₀ = 0 et t₁ = 1,2 s, trouver le travail W(F⃗) de la force de rappel appliquée par le
ressort entre ces deux instants. » (1) « 3- Déterminer la variation de l'énergie mécanique ΔE_m du système entre les instants t₀ et t₁. Donner une
explication du résultat obtenu. » (1) (« figue » est dans l'original.)

**SM 2023 N.** « 1- Etablir l'expression de l'énergie potentielle E_P(t) du système en fonction de K , m , g , a et x(t) . (0,5pt) » « 3- Déterminer la
valeur de m , de K et celle de φ . (0,75pt) » « 4- En utilisant la courbe de la figure 2, calculer la norme v du vecteur vitesse de G à l'instant
t=0,25s . (0,5pt) »

Autres sujets, pour les gabarits : SVT 2016 N (E_pe en fonction de x²), SVT 2025 R (E_c en fonction de x), PC 2014 N (identifier E_C), PC 2011 R
(E_C = (K/2)·(X_m² − x²)), PC 2025 N (ΔE_pe entre deux dates), PC 2018 N (travail nul de X_m à −X_m), PC 2023 R, question 4.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, vitesse au-dessus de 2 m·s⁻¹. Poids R / E / P : PC 50/15/35, SM
45/15/40, SVT 60/15/25. Les valeurs lues tombent sur des nœuds du quadrillage.

| # | id | Niveau | Tirage et réponse | PC, SM ; SVT | Leurres |
|---|---|---|---|---|---|
| 1 | `er-epe` | R, 1 | K, x : E_pe ; effet de x × 2, m × 2 ; E_pe donnée, trouver x | 1.4.5.2 ; 1.4.4.2 | DEMI, V2, EPE-M, +6, m·g·x |
| 2 | `er-travail` | R, 2 | x₁ et x₂ de signes tirés, ou x(t) et deux dates : W(F⃗), son signe, ΔE_pe ; un tirage sur cinq de X_m à −X_m (travail nul, leurre −K·X_m²) | 1.4.5.1, 3 ; 1.4.4.1, 3 | SIGNE, RECT, +4 |
| 3 | `er-vitesse` | R, 2 | K, m, X_m : v en O, v en une abscisse, abscisse où E_c = E_pe ; ou l'expression E_c = ½·K·(X_m² − x²) à trous | 1.4.5.4, 5 ; 1.4.4.4, 5 | +1, DEMI, EC-EM |
| 4 | `er-diagramme-x` | P, 3 | E_pe(x) ou E_c(x) : E_m, X_m, K, vitesse maximale ; E_m se conserve-t-elle ? justifier (forme SVT 2018 N, 2025 R) | 1.4.5.2, 4, 5, 6 ; 1.4.4.2, 4, 5, 6 | GRAD, LARG, +8 |
| 5 | `er-diagramme-x2` | E, 2 | un relevé de mesures (x², E_pe), dispersion comprise : la droite, K, E_m, X_m, puis T₀ = 2πX_m/v (forme SVT 2016 N) | 1.4.5.2, 4, 6 et 1.4.4.11 ; 1.4.4.2, 4, 6 et 1.4.3.11 | DEMI, V2 |
| 6 | `er-diagramme-t` | P, 3 | E_c(t) et E_pe(t) : laquelle est E_c ? E_m, T₀, X_m, W entre deux instants (forme PC 2014 N) | 1.4.5.3, 6 ; 1.4.4.3, 6 | +8, +9, SIGNE |
| 7 | `er-amorti` | P, 3 | x(t) amorti : régime, ΔE_pe, W(F⃗), ΔE_m, l'expliquer (forme PC 2015 N) | 1.4.5.3, 5 et 1.4.4.3 ; 1.4.4.3, 5 et 1.4.3.3 | EM-CONS, FROT, SIGNE, +4 |

## 8. Contrôles, histoire, incertitudes

- **Recalculé** : ½·25·0,04² = 20 mJ ; √(2·0,020/0,25) = 0,40 m·s⁻¹ ; en 2 cm, 5 et 15 mJ, v = √(2·0,015/0,25) = 0,346 m·s⁻¹ ; T₀ = 2π√0,01 = 0,628 s ;
  `vitesse-point` : E_pe = ½·25·0,032² = 12,8 mJ, v = √(2·0,0072/0,25) = 0,24 m·s⁻¹, leurres √(2·0,0128/0,25) = 0,32 et √(2·0,020/0,25) = 0,40 ; `trois-reglages` : √(2·0,045/25) = 6,0 cm ; `rappel` : ½·50·(4 − 16)·10⁻⁴ = −30 mJ ; `delta-em` : ½·25·(4 − 16)·10⁻⁴ = −15 mJ ; `droite-x2` : 0,032/0,0016 = 20 J·m⁻², K = 40 N·m⁻¹.
- **SVT 2025 N** : quatre divisions de 10 mJ aux hachures ; K = 2·0,040/0,04² = 50 N·m⁻¹ ; E_c = 40 − 10 = 30 mJ. Contrôle : T₀ = 0,4 s et m = 200 g donnent
  49,3 N·m⁻¹, soit 50 avec π² = 10.
- **PC 2017 R** : E_m = ½·20·0,06² = 36 mJ ; x(0,3) = 6·cos(3π/2) = 0 ; W = −½·20·0,03² = −9,0 mJ.
- **PC 2015 N** : ½·20·(1,0² − 2,5²)·10⁻⁴ = −5,25 mJ ; W(F⃗) = +5,25 mJ ; ΔE_m = −5,25 mJ.
- **SM 2023 N** : m·g·a/2 = 2 mJ, m = 0,020 kg ; ½·K·x_m² = 6 mJ ; cos²(4πt + φ) donne 2π/T₀ = 4π, T₀ = 0,5 s, K = 0,02·16π² = 3,2 N·m⁻¹ ; x_m = 6,1 cm. À t = 0,
  E_P = 5 mJ et décroît : cos²φ = ½, x > 0 et v < 0, φ = +π/4. À 0,25 s, cos² = ½ : E_c = 3 mJ, v = √(0,006/0,02) = 0,55 m·s⁻¹.
- **Histoire** : pas d'accroche vérifiée dans la bible (M8, [NT]). Aucune n'est inventée.
- **Points ouverts** : le jeu `cuvette` de `courbe` ; les conceptions « + » ; l'emploi du cadre SVT [NC].
- **Idée à part** : une bille qui roule dans la cuvette. Écartée : elle ferait croire que le solide monte et descend.

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Une tâche manquait** : la vitesse en un point par la conservation, parmi les plus payées du relevé dans les trois filières. `vitesse-point` et `sm23-v` la font faire.
- **Réponses qui se lisaient** : figure de `deux-bouts` et de `em-constante`, `svt25-a`, `mi-chemin`, titre de la partie 4. Le verdict de l'énigme n'arrive qu'à `mi-chemin`.
- **Idée avant formule** : l'aire part du rectangle d'une force constante ; E_pe naît des 20 mJ rendus ; W(f⃗) = ΔE_m est déduit par l'élève (`bilan-f`).
- **Conceptions** : EPE-M a son étape (`epe-masse`). Neuf étiquettes corrigées ; `rappel` et `delta-em` ont des leurres au bon signe.
- **Bandeaux** : l'équation par l'énergie n'est jamais tombée sur un ressort horizontal ; le sujet SM n'est plus « pour aller plus loin » en SM.
- **Gabarits** : le niveau E passe à un relevé de mesures ; trois formes tombées ajoutées.

## 10. Changements avant l'écriture (24 décembre 2026)

Second passage critique, avant d'écrire. Les quatre sujets cités ont été relus sur les scans, mot pour mot : conformes, coquilles comprises.

- **Réponses données d'avance** : `sav-ec` donnait 20 mJ, la réponse de `aire-calc` ; `droite-x2` redemandait un K déjà connu ; `mi-chemin` montrait le solide
  en X_m/2 et des graduations ; `signe-retour` montrait F⃗ ; `aire-pari` montrait l'aire ; `deux-fois` montrait x(t) ; `retour` redemandait 87 %, affiché en 13.
- **Options reconnaissables à leur forme** : `mi-chemin-pari`, `deux-bouts`, `svt25-a`, `sm23-a` (une justification ou une longueur à part) ; `aire-calc` mêlait J et mJ.
- **Calculs à refaire** : `vitesse-point` donnait 0,26 ou 0,27 selon l'arrondi de E_pe (x = 3,2 cm tombe juste) ; `rappel` et `delta-em` avaient un leurre au
  mauvais signe, éliminé sans calcul.
- **`travail`** : les trois lignes parlent de la main ; l'élève fait seul le passage au ressort.
- **`fin`** ajoutée : 37 étapes, `rappel` en 19.
- **Laissés hors de la leçon** : les points [À VÉRIFIER] et [NT] de la fiche M8 (forces vives, expérience au capteur, accroche historique).

## 11. Changements après l'écriture (relectures de la science et des exercices)

- **Le frottement est celui de l'eau.** Le plan disait « le solide frotte » et la scène montre une enveloppe exponentielle : c'est un frottement fluide. Un support
  rugueux donnerait des crêtes en ligne droite (leçon `oscillateur-elastique`, étape `types`). Même précision dans `er-amorti` : « un liquide le freine ».
- **Conditions dites** : « sans frottement » dans les phrases à retenir ; la conservation de E_m est à vérifier avant de dériver ; V_max, comme dans la leçon 1.
- **Gabarits** : les nombres écrits d'une correction se soustraient et se convertissent exactement ; ≈ pour un résultat arrondi ; les axes ne portent plus la réponse
  (`er-diagramme-x`) ; dans `er-travail`, le cas symétrique se demande en mots ; chaque retour décrit l'erreur qu'il reconnaît ; tolérance de 3 %.
- **Vu en mouvement** : `frottement-pari` laissait voir la ligne descendre avant la question, le temps du changement d'étape ; le frottement ne s'allume plus qu'à la
  révélation. Dans `trois-reglages`, les trois valeurs affichées ont toujours une somme juste, et l'échelle change d'un coup.
- **Lisibilité** : le pointillé rouge ne traverse plus E_pe, les noms I et II sont posés sur leur courbe, les formules courtes ne se coupent plus en fin de ligne.
