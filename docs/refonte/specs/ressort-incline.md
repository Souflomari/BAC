# Spec v3 : le ressort vertical ou incliné (`pc/ressort-incline`)

> Plan d'auteur pour `/pilote/ressort-incline` (fichiers `ressort-incline-*.js`), troisième leçon du chapitre `aspects-energetiques`, filières **SM et PC**
> (`filieres: ["sm-a", "sm-b", "pc"]`). Suite de [`oscillateur-elastique`](oscillateur-elastique.md) et de [`energie-ressort`](energie-ressort.md). Règles :
> [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md), [`09`](../09-regles-du-mouvement.md). Fiches : bible M7 et M8 (`docs/bible/02-physique.md` l. 1507-1662).
> Relevé : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md).
>
> **31 étapes et le bilan**, 1 manipulation, 7 gabarits. Révisé le 26 décembre 2026 après deux critiques (§9).

## 1. Portée

### 1.1 Le cadre, mot pour mot
Mêmes identifiants et libellés en PC (p. 12-13) et en SM (p. 12-14). **La SVT s'arrête au ressort horizontal** (`pc-svt.yaml`, `1.4.3.7`).

| Id | Libellé | Étapes |
|---|---|---|
| `1.4.4.7` | « Appliquer la deuxième loi de Newton à un système oscillant (corps solide-ressort) pour établir l'équation différentielle du mouvement et vérifier sa solution dans les cas où le système oscillant est en position horizontale ou inclinée ou verticale. » | `equilibre` à `force-bas`, `sm24-a`, `sm24-b`, `bac-redige` |
| `1.4.4.5`, `6` | « Connaître les caractéristiques de la force de rappel exercée par un ressort sur un solide en mouvement. » « Exploiter les courbes : x_G(t), v_G(t) et a_G(t). » | `somme-forces`, `allongement`, `force-bas` ; `sm24-c`, `sm24-d` |
| `1.4.4.8`, `9` | « Déterminer la nature du mouvement du système oscillant (corps solide-ressort) et écrire les équations x_G(t), v_G(t) = dx/dt et ẍ_G(t) et les exploiter. » « Connaître la signification des grandeurs physiques intervenant dans l'expression de l'équation horaire x_G(t) du système oscillant (corps solide-ressort) et les déterminer à partir des conditions initiales. » | `pourquoi`, `sm24-c`, `sm24-d` ; gabarit 4 |
| `1.4.4.10`, `11` | « Etablir l'expression de la période propre du système oscillant (corps solide-ressort). » « Connaître et exploiter l'expression de la période propre et la fréquence propre du système oscillant (corps solide-ressort). » | `pourquoi`, `mesure-k`, `retour` |
| `1.4.5.2` | « Connaître et exploiter l'expression de l'énergie potentielle élastique. » | `epe-z`, `reference` |
| `1.4.5.4` | « Connaître et exploiter l'expression de l'énergie mécanique d'un système solide-ressort. » | `somme`, `sm24-e` |
| `1.4.5.5` | « Exploiter la conservation et la non-conservation de l'énergie mécanique d'un système solide-ressort. » | `sm25-b` à `sm25-d` ; gabarits 5 et 6 |
| `1.4.5.6` | « Exploiter les diagrammes d'énergie. » | `cuvette-haute`, `sm17` ; gabarit 5 |

La non-conservation de `1.4.5.5` est enseignée dans `energie-ressort` ; ici, la variante amortie du gabarit 5 (tombée en SM 2014 R et 2016 R, 1 point chaque fois).
« Vérifier sa solution » (`1.4.4.7`) est fait dans `oscillateur-elastique` ; ici, une phrase dans `pourquoi`. Le travail du ressort (`1.4.5.1`, `1.4.5.3`) est dans `energie-ressort`.
L'équation par l'énergie n'est nommée par aucun libellé : une phrase dans `somme`, et le gabarit 2.

**Statut** : neuf sujets SM sur les vingt-trois qui portent sur un oscillateur, **aucun sujet PC** sur vingt. La leçon reste au programme PC (`1.4.4.7` le dit). Pas de bandeau « hors
examen » : l'étiquette de la partie « Au bac » le dit (« Tombé en SM »), et un bouton permet à l'élève de PC de passer SM 2025.

### 1.2 Hors de cette leçon
Ressort horizontal, amortissement, résonance : leçons 1 et 2. Poulie et ressort : `pendules`. Frottement solide sur le plan incliné : aucun sujet lu ne le demande avec un ressort ; l'écarter est un choix d'auteur, pas une limite du cadre.

### 1.3 Ce que l'élève sait déjà
`lois-de-newton` : le plan incliné, P_x = m·g·sin α selon l'axe choisi. `oscillateur-elastique` : ẍ + (K/m)·x = 0, X_m, T₀, φ. `energie-ressort` : E_pe = ½·K·(allongement)², la cuvette.

## 2. L'énigme et la chaîne des idées

**L'énigme (`trois-pari`).** Le même solide et le même ressort, montés à plat, sur une pente, à la verticale. **Comparée au montage à plat, l'oscillation verticale est… plus rapide, au même
rythme, plus lente ?** Rien ne bouge avant `pourquoi`, qui tranche.

**Le fil : « le poids déplace l'équilibre ; il ne change pas le rythme. »**

1. Au repos, K·Δℓ₀ = m·g → 2. écarté de z, la somme des forces change de sens avec z → 3. l'allongement n'est plus l'écart : c'est Δℓ₀ + z → 4. on projette, K·Δℓ₀ = m·g, il reste −K·z : la **somme** des
forces, pas la force du ressort → 5. même équation, même T₀ → 6. sur une pente, m·g·sin α → 7. ressort en bas : comprimé, allongement Δℓ₀ − x, force +K·(Δℓ₀ − x) → 8. deux énergies potentielles, une
cuvette centrée sur l'équilibre, soulevée → 9. l'énoncé choisit les références : il faut les lire → **pause** → 10. le bac, jusqu'au saut à l'élastique.

**Valeurs** : m = 200 g, K = 20 N·m⁻¹, g = 10 m·s⁻². Δℓ₀ = 10 cm à la verticale, 5,0 cm à 30°. T₀ = 0,63 s dans les trois cas. Oscillations de 3,0 cm.

## 3. Les scènes

Scène `mobile`, jeu `pente` (ajouté à la scène existante) : le ressort et le solide d'`oscillateur-elastique`, avec un angle et un ressort en haut ou en bas ; trois montages côte à côte pour l'énigme.
Scène `courbe`, jeux `deux-cuvettes` (E_pe, E_pp, leur somme), `sm24`, `sm17` : graphes sur quadrillage, comme dans `energie-ressort`. Scène `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **C** calcul que l'élève tape ; **M** manipulation. ✗ leurre (→ conception du §5).

| # | Clé, forme | Question | Options ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `trois-pari` P | « Comparée au montage à plat, l'oscillation verticale est… » | plus rapide (+2) · au même rythme · plus lente (+2). Tranché en `pourquoi` |
| | **1. Ce qu'il faut savoir** | | |
| 2 | `sav-pente` V | Un solide de 200 g sur une pente de 30°. Le long de la pente, son poids tire avec… | ✓ 1,0 N · ✗ 1,7 N (+1) · ✗ 2,0 N (+1) |
| | **2. Le ressort vertical** | | |
| 3 | `equilibre` Q | Le solide au repos. Δℓ₀ = ? | ✓ m·g/K · ✗ K/(m·g) (+3) · ✗ m·g·K (+3) |
| 4 | `ecarte` P | Tiré 3 cm plus bas. La tension est… | plus grande que le poids · égale (+4) · plus petite (SIGN) |
| 5 | `somme-forces` M | Un curseur déplace le solide ; P, T et leur somme s'affichent. Trouver deux positions où la somme vaut 0,60 N : vers le haut, puis vers le bas | z = +3 cm et −3 cm : la somme ramène, et suit z |
| 6 | `allongement` Q | Axe vers le bas, origine à l'équilibre. L'allongement est… | ✓ Δℓ₀ + z · ✗ z (ORIG) · ✗ Δℓ₀ − z (SIGN). Dit : à plat, écart et allongement étaient le même nombre |
| 7 | `ed` Q | m·z̈ = ? | ✓ m·g − K·(Δℓ₀ + z) · ✗ m·g − K·z (ORIG) · ✗ −K·(Δℓ₀ + z) (EPP). Suite : K·Δℓ₀ = m·g, il reste −K·z, la somme des forces |
| 8 | `pourquoi` Q | L'équation ne contient plus g, parce que le poids est… | ✓ compensé par K·Δℓ₀ à tout instant · ✗ présent au repos seulement (+2) · ✗ très petit à côté de K·z (+2). Révélation : les trois montages en phase |
| 9 | `mesure-k` C | Allongement 8,0 cm à l'équilibre. T₀ = ? | 0,56 s. Erreurs : 0,050 (racine), 0,63 (+5) |
| | **3. Sur une pente** | | |
| 10 | `pente` Q | Ressort en haut de la pente. Δℓ₀ = ? | ✓ m·g·sin α/K · ✗ m·g·cos α/K (+1) · ✗ m·g/K (+1) |
| 11 | `ressort-en-bas` Q | Ressort fixé en bas, caché. À l'équilibre, il est… | ✓ comprimé · ✗ étiré (+12) · ✗ à vide (+12). Suite : l'allongement est négatif, sans formule |
| 12 | `allongement-bas` Q | x vers le bas de la pente. L'allongement est… | ✓ Δℓ₀ − x · ✗ Δℓ₀ + x (SIGN) · ✗ −x (ORIG) |
| 13 | `force-bas` Q | La force du ressort, projetée sur x… | ✓ K·(Δℓ₀ − x) · ✗ −K·(Δℓ₀ − x) (SIGN) · ✗ −K·x (EPP) |
| | **4. Deux énergies potentielles** | | |
| 14 | `cuvette-haute` P | Au vertical, la somme E_pe + E_pp est la plus basse… | à l'équilibre · là où le ressort est à vide (ORIG) · au point le plus bas (+6) |
| 15 | `epe-z` Q | E_pe = ? | ✓ ½·K·(Δℓ₀ + z)² · ✗ ½·K·z² (ORIG) · ✗ ½·K·(Δℓ₀² + z²) (CARRE) |
| 16 | `epp-signe` Q | Axe vers le bas, E_pp = ? | ✓ −m·g·z · ✗ m·g·z (SIGN) · ✗ −m·g·(Δℓ₀ + z) (ORIG) |
| 17 | `somme` Q | On développe et on ajoute. E_p = ? | ✓ ½·K·(z² + Δℓ₀²) · ✗ + 2·m·g·z (SIGN) · ✗ ½·K·(z + Δℓ₀)² (EPP) |
| 18 | `reference` Q | L'énoncé prend E_pe nulle à l'équilibre. E_p = ? | ✓ ½·K·z² · ✗ ½·K·(z² + Δℓ₀²) (+8) · ✗ ½·K·z² − m·g·z (+8). Suite : une constante d'écart, la même vitesse. SM 2015 N et 2018 N prennent cette référence |
| 19 | `rappel` V, pause | À 30°, m = 300 g, K = 50 N·m⁻¹. Δℓ₀ = ? | ✓ 3,0 cm · ✗ 5,2 cm (+1) · ✗ 6,0 cm (+1). **19/32, 59 %** |
| | **5. Au bac** | | |
| 20 | `sm24-a` Q, modèle rédigé | SM 2024 N, question 1. Premier geste : écrire… | ✓ l'équilibre des forces selon la pente · ✗ la deuxième loi pour x quelconque (+10) · ✗ la conservation de l'énergie mécanique (+14) |
| 21 | `sm24-b` Q | 2-1 : m·g·sin α + K·(Δl₀ − x) = m·ẍ. Donc… | ✓ ẍ + (K/m)·x = 0 · ✗ = g·sin α (+10) · ✗ ẍ − (K/m)·x = 0 (SIGN). Suite : la résultante de 2-3, −K·x·i⃗ |
| 22 | `sm24-c` C | 2-2, figure 5. X_m = ? | 2,0 cm. Suite : K = 25 N·m⁻¹ |
| 23 | `sm24-d` Q | φ = ? | ✓ −π/6 · ✗ π/6 (PHASE) · ✗ −5π/6 (PHASE) |
| 24 | `sm24-e` C | 2-4 : les lignes avec (Δl₀ − x)², puis E_m = ? | 10 mJ. Erreurs : 5 (Δl₀ oublié), 20 (½ oublié) |
| 25 | `sm17` C | SM 2017 R, figure 4. K = ? | 50 N·m⁻¹. Erreurs : 250 (bas de la cuvette non retiré), 25 (½ oublié) |
| 26 | `sm25-a` Q | La corde est à vide quand z = L/2. À la cote z, l'allongement est… | ✓ z − L/2 · ✗ z (ORIG) · ✗ z + L/2 (SIGN). La question 2-1, qui imprime la réponse, vient après |
| 27 | `sm25-b` Q | Au plus bas, allongement d. E_m = ? | ✓ ½·K·d² − m·g·d · ✗ ½·K·d² (EPP) · ✗ ½·K·d² + m·g·d (SIGN). La question 2-2-1 vient après |
| 28 | `sm25-c` C | 2-2-3 : d = ? avec K = 50 | 41 m. Suite : 60 + 1,70 + 41,1 = 102,8 m, plus que h |
| 29 | `sm25-d` C | 2-3 : K minimale = ? | 51,3 N·m⁻¹. Erreurs : 17,2 (EPP), 34,0 (+16) |
| 30 | `bac-redige` | SM 2018 N, questions 1 et 2-1 (0,25 + 0,5) : tige inclinée de α **par rapport à la verticale**, donc cos α | Trois lignes de 0,25 |
| | **6. Retour et bilan** | | |
| 31 | `retour` Q | Sur la Lune, g est six fois plus petite. Changent… | ✓ Δℓ₀ seulement · ✗ T₀ seulement (+2) · ✗ Δℓ₀ et T₀ (+2) |
| 32 | `fin` | | bilan |

## 5. Conceptions → étapes (B5)

`M-OSC-EQD-1` couvre déjà le poids mal traité à la verticale ; ORIG, SIGN et +2 la détaillent. **Celles sans identifiant sont à valider par un enseignant.**

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ORIG (`M-OSC-EQD-1`) | l'écart pris pour l'allongement ; origine oubliée | **`allongement`** (`ed`, `allongement-bas`, `cuvette-haute`, `epe-z`, `epp-signe`, `sm25-a`) |
| EPP | la pesanteur oubliée, ou la somme des forces prise pour la force du ressort | **`somme`** (`ed`, `force-bas`, `sm25-b`, `sm25-d`) |
| SIGN (`M-OSC-EQD-1`) | signe du poids, de la force ou de Δℓ₀ | **`force-bas`** (`ecarte`, `allongement`, `allongement-bas`, `epp-signe`, `somme`, `sm24-b`, `sm25-a`, `sm25-b`) |
| PHASE (`M-OSC-PHASE-1`) | φ sans le sens de variation | **`sm24-d`** |
| CARRE | (a + b)² = a² + b² | **`epe-z`** |
| DEMI | ½ oublié | `sm24-e`, `sm17` |
| +1 | sin α, cos α ou α oublié | **`pente`** (`sav-pente`, `rappel`) |
| +2 (`M-OSC-EQD-1`) | le poids change le rythme, ou se néglige | **`pourquoi`** (`trois-pari`, `retour`) |
| +3, +5 | fraction retournée, racine oubliée ; T₀ repris sans recalculer K | `equilibre`, `mesure-k` |
| +4 | tension toujours égale au poids | **`ecarte`** |
| +6, +8 | minimum de E_p au bout de la course ; référence d'énergie non lue | `cuvette-haute` ; **`reference`** |
| +10, +12 | condition d'équilibre non utilisée ; sens de la déformation ignoré | `sm24-a`, `sm24-b` ; **`ressort-en-bas`** |
| +14, +16 | énergie là où il faut l'équilibre ; énergie cinétique de départ oubliée | `sm24-a` ; `sm25-d` |

## 6. Au bac (B6)

Second lecteur le 26 décembre 2026 : les neuf PDF d'AlloSchool téléchargés, chaque page utile ouverte en image. Textes complets des questions employées :
[`systemes-oscillants.md`](../../sujets/pc/systemes-oscillants.md), « Seconde lecture des sujets de la leçon `ressort-incline` ».

| Sujet | Rôle |
|---|---|
| [SM 2024 N](https://www.alloschool.com/element/145748), partie 2 (2,5 pts) | exemple commenté, puis complété : `sm24-a` à `sm24-e` |
| [SM 2017 R](https://www.alloschool.com/element/57678), partie I, question 2-3-1 (0,5 pt) | `sm17` |
| [SM 2025 N](https://www.alloschool.com/element/145793), exercice 5, question 2 (2,75 pts) | `sm25-a` à `sm25-d` |
| [SM 2018 N](https://www.alloschool.com/element/57687), partie II, questions 1 et 2-1 (0,75 pt) | `bac-redige` |

Pour les gabarits, avec d'autres nombres : SM 2013 R, 2014 R, 2015 N, 2016 R, 2019 R.

## 7. Exercices générés

Tolérance 3 % sur un calcul, 12 % sur une lecture. **Le sens de l'axe et la place du ressort sont tirés au sort et dits dans l'énoncé.**

| # | id | Niveau | Tirage et réponse | Capacités |
|---|---|---|---|---|
| 1 | `ri-equilibre` | 1 | m, K, α : Δℓ₀ algébrique, étiré ou comprimé ; ou K depuis Δℓ₀ | 1.4.4.7 |
| 2 | `ri-ed` | 2 | démonstration à trous : allongement, force, équation, T₀ | 1.4.4.7, 10, 11 |
| 3 | `ri-tension` | 1 | au-dessus ou au-dessous de l'équilibre : T comparée à P, valeur de T (forme SM 2013 R) | 1.4.4.5 |
| 4 | `ri-courbe` | 3 | z(t) lu : amplitude, T₀, φ, K, vitesse initiale (forme SM 2016 R) | 1.4.4.6, 8, 9, 11 |
| 5 | `ri-energie` | 3 | E_p(z) lue : K, Δℓ₀, vitesse ; ou amorti : ΔE_m entre deux crêtes | 1.4.5.2, 4, 5, 6 |
| 6 | `ri-saut` | 3 | forme SM 2025 N, valeurs neuves : d, sol touché ?, K minimale | 1.4.5.4, 5 |
| 7 | `ri-mesures` | 2 | masses accrochées et allongements mesurés : la droite, K, puis T₀ | 1.4.4.7, 11 |

## 8. Contrôles et incertitudes

- **Recalculé** : T₀ = 2π√(0,2/20) = 0,628 s ; `mesure-k` : K = 25, T₀ = 2π√0,008 = 0,562 s ; `rappel` : 0,3·10·0,5/50 = 3,0 cm.
- **SM 2024 N** : K = 25 N·m⁻¹ ; Δl₀ = −2,0 cm ; X_m = 0,316·0,4/(2π) = 2,0 cm ; φ = −π/6 ; E_m = ½·25·(4 + 4)·10⁻⁴ = 10 mJ.
- **SM 2017 R** : 10 mJ = ½·K·(0,02)², K = 50 N·m⁻¹ ; ½·K·Δℓ₀² = 40 mJ, ressort sous le solide donc Δℓ₀ = −4,0 cm.
- **SM 2025 N** : d = 13,72 + √(13,72² + 560) = 41,1 m ; K = 70·(400 + 2·9,8·40,3)/40,3² = 51,3 N·m⁻¹.
- **SM 2018 N** : l'angle α de la figure 2 se compte depuis la verticale ; ℓ_e = ℓ₀ + m·g·cos α/K.
- **Points ouverts** : les conceptions sans identifiant, à valider par un enseignant. Les sujets 2026 ne sont pas lus.

## 9. Changements après relecture (26 décembre 2026)

Deux critiques neuves (pédagogie, fidélité au bac), chaque constat vérifié.

- **L'énigme** était résolue dès sa révélation, et une option se reconnaissait à sa forme : trois options de même forme, tranchées en `pourquoi`. Elle ouvre la leçon (B11).
- **La marche manquante** : les prérequis disent F = −K·x et E_pe = ½·K·x², où x est l'écart. La leçon dit maintenant que l'écart n'est plus l'allongement, et que −K·z est la somme des forces.
- **La manipulation** porte l'idée (la somme ramène) et vient avant l'équation. L'ancienne confirmait un résultat connu.
- **`force-bas`** : le signe de la force était donné, il est demandé.
- **Les questions qui impriment leur réponse** (SM 2025 N, 2-1, 2-2-1, 2-2-3) ne sont citées qu'après le geste, ou deviennent un calcul à taper.
- **Référence de E_pe** : SM 2015 N et 2018 N la prennent nulle à l'équilibre. Le premier plan ne le voyait pas ; `reference` l'enseigne, et remplace `origine` et `meme-vitesse`.
- **`sm17`** ajoute un diagramme d'énergie (`1.4.5.6`). `bac-redige` : SM 2018 N.
- **Calculs tapés** : `mesure-k`, `sm24-c`, `sm24-e`, `sm17`, `sm25-c`, `sm25-d`.
- **Retirés** : `t0`, `trois-reglages`, `ed-energie` (déjà dans `energie-ressort`), `sm24-k`, `sm24-f`, `sm16-a`, `sm25-e`. T₀ = 2π√(Δℓ₀/g) aussi : vraie, elle fait croire que T₀ dépend de g.
- **Constats écartés** : SM 2025 N 2-2-1 comme réponse écrite (l'énoncé imprime le résultat ; SM 2018 N fait écrire une dynamique entière) ; SM 2019 R 2-1 et 2-2 (la démonstration de `somme`) ; retirer `sm24-d` (φ lu sur une courbe de vitesse
  n'est demandé dans aucune leçon en ligne).
