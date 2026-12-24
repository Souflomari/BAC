# Spec v3 : l'énergie de l'oscillateur solide-ressort (`pc/energie-ressort`)

> Plan d'auteur pour `/pilote/energie-ressort` (fichiers `energie-ressort-*.js`), première leçon du chapitre `aspects-energetiques`,
> pour **toutes les filières**, suite de [`oscillateur-elastique`](oscillateur-elastique.md). Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiche : bible M8 (`docs/bible/02-physique.md` l. 1602-1662). Relevé :
> [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée, non portée : `content/pc/aspects-energetiques/`.
>
> **32 étapes** (28 en parcours SVT), 1 manipulation, 7 gabarits.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 13, SM p. 13-14 | SVT p. 10 | Libellé (identique) | Étapes |
|---|---|---|---|
| `1.4.5.1` | `1.4.4.1` | « Déterminer le travail d'une force extérieure exercée par un ressort. » | 3 à 6, 25, 28 |
| `1.4.5.2` | `1.4.4.2` | « Connaître et exploiter l'expression de l'énergie potentielle élastique. » | 7, 8, 14, 23, 31 |
| `1.4.5.3` | `1.4.4.3` | « Connaître et exploiter la relation entre le travail d'une force appliquée par un ressort et la variation de l'énergie potentielle élastique. » | 6, 7, 17, 25, 28 |
| `1.4.5.4` | `1.4.4.4` | « Connaître et exploiter l'expression de l'énergie mécanique d'un système solide-ressort. » | 9, 10, 24, 30 |
| `1.4.5.5` | `1.4.4.5` | « Exploiter la conservation et la non-conservation de l'énergie mécanique d'un système solide-ressort. » | 2, 9 à 12, 17, 20, 21, 24, 26, 29 |
| `1.4.5.6` | `1.4.4.6` | « Exploiter les diagrammes d'énergie. » | 11, 13 à 16, 22, 23, 30, 31 |

- **L'équation différentielle par l'énergie** n'est nommée par aucun de ces libellés. Elle est tombée huit fois en SM, une fois en PC
  (2023 N, sur un pendule), jamais en SVT. Étapes 18 et 19, avec le bandeau « Tombé au bac en SM et en PC, jamais en SVT », bouton « Passer à
  la suite » vers l'étape 20. Le sujet SM 2023 N (30, 31) porte le bandeau « Sujet SM (pour aller plus loin) ».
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

**Valeurs de la leçon** : m = 250 g, K = 25 N·m⁻¹, X_m = 4,0 cm. E_m = 20 mJ, v_max = 0,40 m·s⁻¹, T₀ = 0,63 s. En X_m/2 : E_pe = 5 mJ, E_c = 15 mJ,
v = 0,35 m·s⁻¹.

## 3. La figure-clé : la cuvette d'énergie

Scène `courbe` copiée de `rlc-libre-scenes-b.js`, avec **un jeu nouveau `cuvette`** : l'axe des x, la parabole E_pe(x), la ligne E_m, un point qui suit
le solide, et le segment vertical entre la parabole et la ligne (c'est E_c). Dessous, le ressort horizontal (jeu `ressort` de `mobile`, défini dans
`oscillateur-elastique`), lié par la même abscisse x. À droite, les barres E_c, E_pe, E_m de `couple` (`rlc-libre-scenes-d.js`).
**À confirmer par le propriétaire**, comme pour la leçon précédente. **Version sans ce jeu** : la parabole et la ligne se tracent dans `courbe` avec
ses fonctions de courbe existantes ; le segment devient une lecture chiffrée.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `aire-pari` | la droite F = K·x, de O à X_m ; `reveal` : l'aire sous la droite, un triangle |
| 2 | `epe` | la parabole E_pe(x) se trace pendant que le solide s'écarte |
| 3 | `em-constante` | la ligne horizontale E_m se pose au niveau du lâcher |
| 4 | `deux-bouts` | le solide va de X_m à O ; `reveal` : le segment E_c grandit |
| 5 | `mi-chemin` | arrêt en X_m/2 ; `reveal` : les parts 5 et 15 mJ |
| 6 | `double-ecart` | la ligne E_m du lâcher de 8 cm ; `reveal` : quatre fois plus haute |
| 7 | `frottement-pari` | le solide frotte ; `reveal` : la ligne descend, les bords se rapprochent |

**Ses paris** : `aire-pari`, `mi-chemin-pari` (posé en 2, résolu en 12), `double-ecart`, `frottement-pari`.

**Autres scènes** : `courbe` jeu `energies` (E_c, E_pe, E_m en fonction de t), `droite` (`lois-de-newton-scenes-c.js`) pour E_pe en fonction de x²,
`calcul`, `quiz`, `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-ec` V | m = 250 g, v = 0,40 m·s⁻¹. « E_c = ? » | ✓ 20 mJ · ✗ 40 mJ (DEMI) · ✗ 50 mJ (V2) |
| | **1. L'énigme** | | |
| 2 | `mi-chemin-pari` P | Le solide oscille entre −4 et 4 cm ; 0,40 m·s⁻¹ en O, 0 en X_m. « En x = 2 cm, sa vitesse est… » | ✗ « la moitié du maximum » (+1) · « plus de la moitié » · ✗ « moins de la moitié » (+1). `apres` : la mesure donne 0,35 m·s⁻¹ ; la raison vient plus loin |
| | **2. Le travail du ressort** | | |
| 3 | `aire-pari` P | On écarte le solide de O à X_m, à la main ; la droite K·x en fonction de x. « Le travail à fournir est l'aire… » | ✗ « d'un rectangle » (RECT) · « d'un triangle » · ✗ « de la droite elle-même, sa longueur » (+2). `apres` : la force part de zéro et grandit |
| 4 | `aire-calc` D, Q | Base X_m, hauteur K·X_m. « Le travail à fournir vaut… » | ✓ ½·K·X_m² · ✗ K·X_m² (RECT) · ✗ ½·K·X_m (V2). `apres` : 20 mJ |
| 5 | `signe-retour` Q | Le solide lâché revient de X_m vers O. « Le travail de la force du ressort est… » | ✓ « positif » · ✗ « négatif » (SIGNE) · ✗ « nul » (+3). `apres` : force et déplacement dans le même sens. En s'éloignant de O, le travail est négatif |
| 6 | `travail` D, Q | D'une abscisse x₁ à une abscisse x₂. Lignes : de x₁ à O, +½·K·x₁² ; de O à x₂, −½·K·x₂². « W(F⃗) = ? » | ✓ ½·K·(x₁² − x₂²) · ✗ ½·K·(x₂² − x₁²) (SIGNE) · ✗ ½·K·(x₁ − x₂)² (+4). `apres` : seuls le départ et l'arrivée comptent |
| | **3. L'énergie rangée dans le ressort** | | |
| 7 | `epe` D, Q | On pose E_pe = ½·K·x², nulle quand le ressort n'est pas déformé. « Alors W(F⃗) = ? » | ✓ −ΔE_pe · ✗ ΔE_pe (SIGNE) · ✗ −ΔE_c (+5). `apres` : ce que le ressort donne, il le perd |
| 8 | `double-ecart` P | Le ressort écarté de 4 cm garde 20 mJ. « Écarté de 8 cm, il garde… » | ✗ 40 mJ (+6) · 80 mJ · ✗ 20 mJ (EPE-M). `apres` : x², donc quatre fois plus |
| | **4. La somme** | | |
| 9 | `em-constante` D, Q | Sans frottement, seule F⃗ travaille. Ligne 1 : ΔE_c = W(F⃗). Ligne 2 : W(F⃗) = −ΔE_pe. « Donc… » | ✓ E_c + E_pe est constante · ✗ E_c et E_pe sont constantes (+7) · ✗ E_c = E_pe (EGAL). `apres` : E_m = E_c + E_pe (E_pp reste nulle : le plan est horizontal et sert de référence) |
| 10 | `deux-bouts` Q | La cuvette, la ligne E_m, le solide en X_m. « En X_m, l'énergie mécanique est… » | ✓ « tout entière en E_pe » · ✗ « nulle, le solide est arrêté » (EC-EM) · ✗ « tout entière en E_c » (+8). `apres` : E_m = ½·K·X_m² = ½·m·v_max² |
| 11 | `ec-lue` Q | La cuvette, le solide en x = −2 cm ; quatre segments marqués. « E_c est… » | ✓ « du bas du segment, sur la parabole, à la ligne E_m » · ✗ « de l'axe à la parabole » (+8) · ✗ « de l'axe à la ligne » (EC-EM). `apres` : la ligne coupe la parabole en ±X_m : au-delà, E_c serait négative |
| 12 | `mi-chemin` D, Q | x = X_m/2. Ligne 1 : E_pe = ½·K·X_m²/4 = E_m/4. « E_c = ? » | ✓ ¾·E_m · ✗ ½·E_m (+1) · ✗ ¼·E_m (EGAL). `apres` : v = v_max·√(3/4) = 0,87·v_max. L'énigme est résolue. Phrase forte : « À mi-chemin, le ressort n'a gardé qu'un quart. » |
| 13 | `trois-reglages` M | Curseurs K, X_m, position x ; la cuvette et les barres. Défi : E_m = 45 mJ avec K = 25 N·m⁻¹ | Réussi quand X_m est à 2 % près de 6,0 cm |
| | **5. Lire un diagramme** | | |
| 14 | `droite-x2` D, Q | E_pe en fonction de x² : une droite par l'origine, de pente 12,5 J·m⁻². « K = ? » | ✓ 25 N·m⁻¹ · ✗ 12,5 N·m⁻¹ (DEMI) · ✗ 6,3 N·m⁻¹ (DEMI, dans l'autre sens) |
| 15 | `qui-est-qui` Q | Lâché à t = 0 sans vitesse ; deux courbes en fonction de t, l'une part du maximum, l'autre de zéro. « E_c est celle qui part… » | ✓ « de zéro » · ✗ « du maximum » (+8) · ✗ « de l'une ou l'autre, on ne peut pas savoir » (+8) |
| 16 | `deux-fois` Q | E_pe(t) : une crête à 0, à 0,31 s et à 0,63 s. « La période T₀ du mouvement est… » | ✓ 0,63 s · ✗ 0,31 s (+9) · ✗ 1,26 s (+9). `apres` : x² est le même en X_m et en −X_m : deux crêtes par oscillation |
| 17 | `rappel` V, pause | Sans la leçon sous les yeux : K = 50 N·m⁻¹, de x₁ = 2,0 cm à x₂ = 4,0 cm. « W(F⃗) = ? » | ✓ −30 mJ · ✗ 30 mJ (SIGNE) · ✗ −10 mJ (+4). **Position : 17/32, 53 %** |
| | **6. L'équation par l'énergie [bandeau]** | | |
| 18 | `ed-energie` D, Q | E_m = ½·m·ẋ² + ½·K·x² est constante. « En dérivant par rapport au temps : » | ✓ m·ẋ·ẍ + K·x·ẋ = 0 · ✗ m·ẍ + K·x·ẋ = 0 (+10) · ✗ m·ẋ + K·x = 0 (+10) |
| 19 | `ed-fin` Q | On met ẋ en facteur ; ẋ n'est pas toujours nul. « Il reste… » | ✓ ẍ + (K/m)·x = 0 · ✗ ẋ + (K/m)·x = 0 (+10) · ✗ ẍ + (m/K)·x = 0 (+10). `apres` : la même équation que par la deuxième loi |
| | **7. Le frottement** | | |
| 20 | `frottement-pari` P | Le solide frotte. « Après une oscillation, l'énergie mécanique… » | ✗ « est la même, elle change seulement de forme » (EM-CONS) · « a baissé » · ✗ « a baissé, puis remonte au retour » (FROT). `apres` : elle est passée en chaleur. La ligne descend, X_m aussi |
| 21 | `delta-em` D, Q | X_m passe de 4,0 à 3,0 cm. Aux deux instants, v = 0. « ΔE_m = ? » | ✓ −8,8 mJ · ✗ −1,3 mJ (+4) · ✗ 8,8 mJ (SIGNE). `apres` : ΔE_m = W(f⃗), le travail du frottement, négatif |
| | **8. Au bac** | | |
| 22 | `svt25-a` modèle rédigé, Q | SVT 2025 N, figure 4. Question 3.1 rédigée ; piège montré : lire au bord, sur les hachures. « E_pe,max = ? » | ✓ 40 mJ · ✗ 10 mJ (GRAD, la seule valeur imprimée) · ✗ 50 mJ (GRAD, le haut du cadre) |
| 23 | `svt25-b` Q | 3.2, X_m = 0,04 m. « K = ? » | ✓ 50 N·m⁻¹ · ✗ 25 N·m⁻¹ (DEMI) · ✗ 13 N·m⁻¹ (LARG, 8 cm pris pour X_m) |
| 24 | `svt25-c` Q | 3.3, en x_G = 0,02 m. « E_c = ? » | ✓ 30 mJ · ✗ 20 mJ (+1) · ✗ 10 mJ (EGAL, E_pe donnée à la place) |
| 25 | `pc17-w` Q | PC 2017 R, question 4 : de x_A = 0 à x_B = X_m/2, X_m = 6 cm, K = 20 N·m⁻¹. « W_AB(F⃗) = ? » | ✓ −9,0 mJ · ✗ 9,0 mJ (SIGNE) · ✗ −18 mJ (RECT) |
| 26 | `pc17-ec` Q | Question 3 : à t₁ = 0,3 s ; T₀ = 0,4 s ; φ = 0. « E_C1 = ? » | ✓ 36 mJ · ✗ 0 mJ (EC-EM) · ✗ 27 mJ (+1). `apres` : t₁ = ¾·T₀ : le solide passe en O, tout est en E_c |
| 27 | `pc15-a` Q | PC 2015 N, figure 3 : crêtes 2,5 cm à 0 et 1,0 cm à 1,2 s. « Le régime est… » | ✓ « pseudo-périodique » · ✗ « périodique » (EM-CONS) · ✗ « apériodique » (+11) |
| 28 | `pc15-b` D, Q | Question 2, k = 20 N·m⁻¹. Ligne : ΔE_pe = ½·k·(x₁² − x₀²). « W(F⃗) = ? » | ✓ 5,3 mJ · ✗ −5,3 mJ (SIGNE) · ✗ 2,3 mJ (+4). `apres` : 5,25 mJ |
| 29 | `pc15-c` Q | Question 3. « ΔE_m = ? » | ✓ −5,3 mJ · ✗ 0 mJ (EM-CONS) · ✗ 5,3 mJ (FROT). `apres` : v = 0 aux deux crêtes, donc ΔE_m = ΔE_pe : les frottements |
| 30 | `sm23-a` Q | SM 2023 N : cube d'arête a, plan (P) pour référence de E_pp. « E_P(t) est la somme de… » | ✓ ½·K·x² et m·g·a/2 · ✗ ½·K·x² et 0 (+12) · ✗ ½·K·x² et m·g·a (+12). `apres` : une constante soulève la cuvette, elle ne change rien au mouvement |
| 31 | `sm23-b` Q | Figure 2 : E_P varie de 2 à 8 mJ ; a = 2 cm, g = 10 m·s⁻². « m = ? » | ✓ 20 g · ✗ 10 g (+12) · ✗ 80 g (+12, lu sur 8 mJ). `apres` : K = 3,2 N·m⁻¹ ; φ = +π/4 (x > 0 et E_P décroît) ; v = 0,55 m·s⁻¹ à 0,25 s |
| 32 | `retour` Q, puis `end` | « Où le solide a-t-il exactement la moitié de sa vitesse maximale ? » | ✓ « à 87 % de X_m » · ✗ « à 50 % de X_m » (+1) · ✗ « à 75 % de X_m » (V2, x²/X_m² pris pour x/X_m). `apres` : v = v_max/2 : E_c = E_m/4, E_pe = ¾·E_m, x = X_m·√(3/4). Phrase forte : « Ce que le ressort perd, le solide le gagne. » |

Étape modèle rédigé : 22, puis 28 complétée par l'élève. Parcours SVT : 18, 19, 30 et 31 se passent.

## 5. Conceptions → étapes (B5)

Identifiants `mc.physics.pc_energie.*` de `content/pc/aspects-energetiques/items.yaml` ; « + » : ajoutées, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| RECT (`epe-force-rappel-traitee-constante`) | W = force × distance, sans ½ | **`aire-pari`** (4, 25) |
| EPE-M (`epe-depend-masse-ou-vitesse`) | E_pe dépend de m ou de v | **`double-ecart`** ; gabarit 1 |
| SIGNE (`rappel-travail-signe-operateur`) | W de la force du ressort pris du signe du travail fourni | **`signe-retour`** (6, 7, 17, 21, 25, 28) |
| DEMI (`energie-oublie-facteur-demi`) | ½ oublié | **`sav-ec`**, `droite-x2`, `svt25-b` |
| V2 (`confusion-v-et-v-carre`) | carré oublié | `sav-ec`, `aire-calc`, `retour` |
| EGAL (`pendule-em-maximale-en-bas`, seconde moitié) | E_c et E_pe toujours égales | **`em-constante`** (12, 24) |
| EC-EM (`confond-ec-et-em`) | E_c prise pour E_m | **`deux-bouts`** (11, 26) |
| EM-CONS (`em-conservee-malgre-frottement`) | E_m conservée malgré le frottement | **`frottement-pari`** (27, 29) |
| FROT (`frottement-restitue-energie`) | le frottement rend de l'énergie | **`frottement-pari`** (29) |
| GRAD (`diagramme-graduation-imprimee-confondue-maille`) | la valeur imprimée prise pour la valeur lue | **`svt25-a`** |
| LARG (`diagramme-largeur-totale-confondue-amplitude`) | la largeur totale prise pour X_m | **`svt25-b`** |
| +1 | à mi-chemin, tout vaut la moitié | **`mi-chemin`** (2, 24, 32) |
| +2, +3 | aire et longueur confondues ; travail nul au retour | `aire-pari` ; `signe-retour` |
| +4 | (x₁ − x₂)² pris pour x₁² − x₂² | `travail`, `rappel`, `delta-em` |
| +5, +7 | W = −ΔE_c ; chaque énergie constante | `epe` ; `em-constante` |
| +6 | écart double, énergie double | **`double-ecart`** |
| +8 | E_c et E_pe échangées | `deux-bouts`, `ec-lue`, `qui-est-qui` |
| +9 | période de l'énergie prise pour celle du mouvement | **`deux-fois`** |
| +10 | dérivée d'un carré : ẋ oublié | `ed-energie` |
| +11 | régimes confondus | `pc15-a` |
| +12 | E_pp oubliée, ou comptée depuis le haut du cube | `sm23-a`, `sm23-b` |

`epe-confondue-avec-epp` est affrontée à l'étape 9 (dite) et au gabarit 1. Les conceptions de torsion et de pendule vont dans `energie-pendules`.

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [SVT 2025 N](https://www.alloschool.com/element/145868), partie 2, question 3 (1,75 pt) | exemple commenté : 22 à 24 | lu sur image |
| [PC 2017 R](https://www.alloschool.com/element/57717), questions 3 et 4 (1,5 pt) | complété : 25, 26 | lu sur image |
| [PC 2015 N](https://www.alloschool.com/element/94472), deuxième partie (2,5 pts) | complété : 27 à 29 | lu sur image |
| [SM 2023 N](https://www.alloschool.com/element/142464), partie 2 (2,5 pts) | complété : 30, 31 | lu sur image |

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
(E_C = (K/2)·(X_m² − x²)).

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : leurre à moins de 2 %, vitesse au-dessus de 2 m·s⁻¹. Poids R / E / P : PC 50/15/35, SM
45/15/40, SVT 60/15/25. Les valeurs lues tombent sur des nœuds du quadrillage.

| # | id | Niveau | Tirage et réponse | PC, SM ; SVT | Leurres |
|---|---|---|---|---|---|
| 1 | `er-epe` | R, 1 | K, x : E_pe ; effet de x × 2, m × 2 ; E_pe donnée, trouver x | 1.4.5.2 ; 1.4.4.2 | DEMI, V2, EPE-M, +6 |
| 2 | `er-travail` | R, 2 | x₁ et x₂ de signes tirés : W(F⃗), son signe, ΔE_pe | 1.4.5.1, 3 ; 1.4.4.1, 3 | SIGNE, RECT, +4 |
| 3 | `er-vitesse` | R, 2 | K, m, X_m : v en O, v en une abscisse, abscisse où E_c = E_pe | 1.4.5.4, 5 ; 1.4.4.4, 5 | +1, DEMI, EC-EM |
| 4 | `er-diagramme-x` | P, 3 | E_pe(x) ou E_c(x) : E_m, X_m, K, vitesse maximale (forme SVT 2018 N, 2025 R) | 1.4.5.2, 6 ; 1.4.4.2, 6 | GRAD, LARG, +8 |
| 5 | `er-diagramme-x2` | P, 3 | E_pe(x²) : K, E_m, X_m, puis T₀ = 2πX_m/v (forme SVT 2016 N) | 1.4.5.2, 6 ; 1.4.4.2, 6 | DEMI, V2 |
| 6 | `er-diagramme-t` | P, 3 | E_c(t) et E_pe(t) : laquelle est E_c ? E_m, T₀, X_m, W entre deux instants (forme PC 2014 N) | 1.4.5.3, 6 ; 1.4.4.3, 6 | +8, +9, SIGNE |
| 7 | `er-amorti` | E, 3 | x(t) amorti : régime, ΔE_pe, W(F⃗), ΔE_m, l'expliquer (forme PC 2015 N) | 1.4.5.3, 5 ; 1.4.4.3, 5 | EM-CONS, FROT, SIGNE, +4 |

## 8. Contrôles, histoire, incertitudes

- **Recalculé** : ½·25·0,04² = 20 mJ ; √(2·0,020/0,25) = 0,40 m·s⁻¹ ; en 2 cm, 5 et 15 mJ, v = √(2·0,015/0,25) = 0,346 m·s⁻¹ ; T₀ = 2π√0,01 = 0,628 s ;
  13 : √(2·0,045/25) = 6,0 cm ; 17 : ½·50·(4 − 16)·10⁻⁴ = −30 mJ ; 21 : ½·25·(9 − 16)·10⁻⁴ = −8,75 mJ.
- **SVT 2025 N** : quatre divisions de 10 mJ aux hachures ; K = 2·0,040/0,04² = 50 N·m⁻¹ ; E_c = 40 − 10 = 30 mJ. Contrôle : T₀ = 0,4 s et m = 200 g donnent
  49,3 N·m⁻¹, soit 50 avec π² = 10.
- **PC 2017 R** : E_m = ½·20·0,06² = 36 mJ ; x(0,3) = 6·cos(3π/2) = 0 ; W = −½·20·0,03² = −9,0 mJ.
- **PC 2015 N** : ½·20·(1,0² − 2,5²)·10⁻⁴ = −5,25 mJ ; W(F⃗) = +5,25 mJ ; ΔE_m = −5,25 mJ.
- **SM 2023 N** : m·g·a/2 = 2 mJ, m = 0,020 kg ; ½·K·x_m² = 6 mJ ; cos²(4πt + φ) donne 2π/T₀ = 4π, T₀ = 0,5 s, K = 0,02·16π² = 3,2 N·m⁻¹ ; x_m = 6,1 cm. À t = 0,
  E_P = 5 mJ et décroît : cos²φ = ½, x > 0 et v < 0, φ = +π/4. À 0,25 s, cos² = ½ : E_c = 3 mJ, v = √(0,006/0,02) = 0,55 m·s⁻¹.
- **Histoire** : pas d'accroche vérifiée dans la bible (M8, [NT]). Aucune n'est inventée.
- **Points ouverts** : le jeu `cuvette` de `courbe` ; les conceptions « + » ; l'emploi du cadre SVT [NC].
- **Idée à part** : une bille qui roule dans la cuvette. Écartée : elle ferait croire que le solide monte et descend.
