# Spec v3 : l'oscillateur solide-ressort horizontal (`pc/oscillateur-elastique`)

> Plan d'auteur pour `/pilote/oscillateur-elastique` (fichiers `oscillateur-elastique-*.js`), première leçon du chapitre
> `systemes-oscillants`, pour **toutes les filières**. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> [`09`](../09-regles-du-mouvement.md). Fiche : bible M7 (`docs/bible/02-physique.md` l. 1507-1598). Relevé des sujets et raison du
> découpage : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée, non portée :
> `content/pc/systemes-oscillants/`. L'énergie est dans la leçon suivante, [`energie-ressort`](energie-ressort.md).
>
> **34 étapes**, 1 manipulation, 7 gabarits. Aucune étape hors programme pour la SVT.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 11-13, SM p. 12-13 | SVT p. 9-10 | Libellé (PC) | Étapes |
|---|---|---|---|
| `1.4.4.1` | `1.4.3.1` | « Connaître le mouvement oscillatoire. » | 2, 4 |
| `1.4.4.2` | `1.4.3.2` | « Reconnaître les oscillations libres. » | 25, 33 |
| `1.4.4.3` | `1.4.3.3` | « Reconnaître l'amortissement des oscillations, ses différents types et ses régimes. » | 23 à 26, 33 |
| `1.4.4.4` | `1.4.3.4` | « Connaître que dans le cas d'un amortissement faible (régime pseudopériodique), la pseudo-période est voisine de la période propre » | 24 |
| `1.4.4.5` | `1.4.3.5` | « Connaître les caractéristiques de la force de rappel exercée par un ressort sur un solide en mouvement. » | 1, 3, 4 |
| `1.4.4.6` | `1.4.3.6` | « Exploiter les courbes : x_G(t), v_G(t) et a_G(t). » | 14, 15, 19 à 21, 30, 32 |
| `1.4.4.7` | `1.4.3.7` | « Appliquer la deuxième loi de Newton à un système oscillant (corps solide-ressort) pour établir l'équation différentielle du mouvement et vérifier sa solution dans les cas où le système oscillant est en position horizontale ou inclinée ou verticale. » | 5 à 8, 29, 31 |
| `1.4.4.8` | `1.4.3.8` | « Déterminer la nature du mouvement du système oscillant (corps solide-ressort) et écrire les équations x_G(t), v_G(t) = dx/dt et ẍ_G(t) et les exploiter. » | 8, 18 à 21, 29 |
| `1.4.4.9` | `1.4.3.9` | « Connaître la signification des grandeurs physiques intervenant dans l'expression de l'équation horaire x_G(t) du système oscillant (corps solide-ressort) et les déterminer à partir des conditions initiales. » | 14 à 16, 32 |
| `1.4.4.10` | `1.4.3.10` | « Etablir l'expression de la période propre du système oscillant (corps solide-ressort). » | 9 |
| `1.4.4.11` | `1.4.3.11` | « Connaître et exploiter l'expression de la période propre et la fréquence propre du système oscillant (corps solide-ressort). » | 10 à 13, 22, 30, 32, 34 |
| `1.4.4.12` | `1.4.3.12` | « Déterminer les deux types d'amortissement (solide et fluide) à partir des formes des diagrammes d'espace x_G(t). » | 26, 33 |
| `1.4.4.29` | `1.4.3.13` | « Reconnaître l'excitateur, le résonateur et le phénomène de résonance mécanique ainsi que les conditions de sa production. » | 27 |
| `1.4.4.30` | `1.4.3.14` | « Reconnaître l'influence de l'amortissement sur les régimes de résonance. » (SVT : « sur les types de résonance ») | 28 |

- **Les identifiants ne se correspondent pas** : `1.4.4.x` désigne l'énergie en SVT. Chaque gabarit porte un objet `capacites` par filière.
- La SVT remplace partout « position horizontale ou inclinée ou verticale » par « position horizontale » (`1.4.3.7`).
- TP 5 (« solide-ressort ») et TP 8 (« 8- Résonance mécanique », objectifs : « Etudier l'influence de la période de l'excitateur sur
  l'amplitude du résonateur. », « Etudier l'influence de l'amortissement sur la résonance. », `pc-sm.yaml` p. 28).

### 1.2 Hors de cette leçon
- Ressort incliné ou vertical : `ressort-incline` (SM, PC). Pendules, système composé : `pendules` (SM, PC).
- Énergies, travail, diagrammes : `energie-ressort`. L'étape 23 dit que le frottement ralentit, sans bilan d'énergie.
- Solution de l'équation amortie, pulsation de résonance exacte [DÉDUIT] : jamais demandées. On dit « voisine de T₀ ».

### 1.3 Ce que l'élève sait déjà
`lois-de-newton` : ΣF⃗ = m·a⃗_G et la méthode. `rlc-libre` : l'équation q̈ + q/(LC) = 0, sa solution en cosinus, les trois régimes, la
pseudo-période voisine de la période propre. Tension d'un ressort T = K·Δℓ : tronc commun, retestée à l'étape 1. **Le RLC est un appui,
pas un prérequis** : chaque étape se comprend seule, et la comparaison vient après (étape 9), puisque l'électricité peut avoir été oubliée.
Le régime forcé électrique est SM seulement : la résonance est donc présentée à neuf.

## 2. L'énigme et la chaîne des idées

**L'énigme (`station-pari`).** Dans la station spatiale, une balance affiche zéro. Pour connaître sa masse, un astronaute s'attache à un
siège relié à un ressort et se laisse osciller. On chronomètre. **Comment une durée peut-elle donner une masse, alors que personne ne
règle l'ampleur du mouvement ?** Réponse à l'étape 34. L'appareil existe [À VÉRIFIER : « Body Mass Measurement Device », sourcer avant
l'écriture] ; les valeurs de la leçon sont inventées et le disent.

**Le fil : « la force ramène vers le milieu, l'élan emporte au-delà. »**

1. La force pointe toujours vers l'équilibre → 2. au milieu, force nulle et vitesse maximale : il dépasse → 3. seule la tension agit le
long de l'axe → 4. ẍ + (K/m)·x = 0 → 5. un cosinus convient → 6. à une condition : T₀ = 2π√(m/K) → 7. plus lourd, plus lent ; plus raide,
plus rapide → 8. l'amplitude n'y est pour rien → 9. lire X_m et T₀ → 10. φ demande la position **et** le sens → **pause, rappel** →
11. v est la pente de x, a est à l'opposé de x → 12. trouver K → 13. le frottement réduit l'amplitude, pas la période → 14. solide : en
ligne droite ; fluide : de moins en moins vite → 15. pousser au bon rythme : la résonance → 16. le bac → 17. la masse de l'astronaute.

**Valeurs de la leçon** : m = 250 g, K = 10 N·m⁻¹, X_m = 4,0 cm. T₀ = 0,99 s ; v_max = 0,25 m·s⁻¹ ; a_max = 1,6 m·s⁻².

## 3. La figure-clé : le ressort et sa courbe

Scène `mobile` copiée de `lois-de-newton-scenes-a.js` (jeu `piste` : solide sur rail horizontal), avec **un jeu nouveau `ressort`** : support,
ressort (dessin du jeu `ressort` de `corde`, `ondes-progressives-scenes-a.js`), solide, axe gradué en cm, vecteurs F⃗ et v⃗. Dessous, les courbes
de `couple` (`rlc-libre-scenes-d.js`), liées par le même `t` (M : deux vues, un paramètre). Précédent : le jeu `tir`, puis `couloirs`, ajoutés à
la même scène. **À confirmer par le propriétaire** : un jeu nouveau n'est pas une scène d'un type nouveau.
**Version sans ce jeu** : `piste` telle quelle, le solide sur son rail et la flèche de la force ; le ressort est dit dans le texte et dessiné une
fois, en figure fixe, à l'étape 1.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sens-rappel` | solide écarté à droite, sans flèche ; `reveal` : F⃗ vers O |
| 2 | `milieu-pari` | on lâche ; image arrêtée au premier passage en O ; `reveal` : la suite, jusqu'à −X_m |
| 3 | `amplitude-pari` | deux oscillateurs identiques, lâchés de 4 et de 8 cm ; `reveal` : ils repassent ensemble |
| 4 | `masse` | la masse du second passe à 4m ; `reveal` : un aller-retour pendant deux |
| 5 | `raideur-pari` | même masse, ressort plus raide ; `reveal` : le plus raide revient d'abord |
| 6 | `lire-courbe` | la courbe x(t) se trace sous le solide |
| 7 | `vitesse-courbe` | `reveal` : la courbe v(t), dessous, même instant |
| 8 | `accel-courbe` | `reveal` : la courbe a(t) |
| 9 | `amorti-pari` | le solide frotte ; `reveal` : l'enveloppe se referme |

**Ses quatre paris** : `milieu-pari` (2), `amplitude-pari` (3, l'idée centrale), `raideur-pari` (5), `amorti-pari` (9).

**Autres scènes** : `courbe` (`rlc-libre-scenes-b.js`) pour les régimes et les figures de sujets, avec un jeu `frottements` (x(t) et ses deux
enveloppes) ; `courbe` jeu `resonance` (`rlc-force-scenes-b.js`) avec l'amplitude en fonction de la période de l'excitateur ; `calcul`, `quiz`, `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-ressort` V | Un ressort de raideur 10 N·m⁻¹ est allongé de 4,0 cm. « Sa tension vaut… » | ✓ 0,40 N · ✗ 40 N (+1) · ✗ 2,5 N (+2) |
| | **1. L'énigme** | | |
| 2 | `station-pari` P, histoire | L'astronaute, le siège, le ressort, un chronomètre. Deux essais du même astronaute : petit écart, puis grand écart. « La durée d'un aller-retour du second essai est… » | ✗ « plus grande » (ISO) · « la même » · ✗ « plus petite » (+3). `apres` : la mesure donne la même durée ; on ne dit pas pourquoi. Un aller-retour s'appelle une oscillation |
| | **2. Pourquoi ça oscille** | | |
| 3 | `sens-rappel` Q | Le solide à droite de O, ressort allongé. « La force du ressort sur le solide est dirigée… » | ✓ « vers O » · ✗ « vers la droite » (+4) · ✗ « vers la droite puis vers O » (+4). `apres` : à gauche, le ressort comprimé pousse vers O. Toujours vers O : une force de rappel |
| 4 | `milieu-pari` P | Lâché de 4 cm, il arrive en O. La force y est nulle. « Le solide… » | ✗ « s'arrête en O » (LIBRE) · « dépasse O » · ✗ « repart vers la droite » (+5). `apres` : la force est nulle, la vitesse est maximale. Phrase forte : « La force ramène vers le milieu, l'élan emporte au-delà. » |
| | **3. L'équation** | | |
| 5 | `bilan` Q | Système {solide}, référentiel terrestre supposé galiléen, axe horizontal, frottements négligeables ; P⃗, R⃗, F⃗ dessinés. « Le long de l'axe, il reste… » | ✓ « F⃗ seule » · ✗ « F⃗ et R⃗ » (+6) · ✗ « F⃗ et P⃗ » (+6) |
| 6 | `signe` Q | x compté depuis O, où le ressort n'est pas déformé. « La projection de F⃗ sur l'axe est… » | ✓ F_x = −K·x · ✗ F_x = K·x (EQD) · ✗ F_x = −K·X_m (+7). `apres` : x > 0 donne F_x < 0 ; x < 0 donne F_x > 0. Le signe moins dit « vers O » |
| 7 | `ed` D, Q | −K·x = m·a_x et a_x = ẍ. « On obtient : » | ✓ ẍ + (K/m)·x = 0 · ✗ ẍ − (K/m)·x = 0 (EQD) · ✗ ẍ + (m/K)·x = 0 (FORM). `apres` : le leurre au signe moins donnerait un solide qui s'éloigne sans revenir |
| 8 | `verif` D, Q | On essaie x = X_m·cos(2πt/T₀ + φ). On dérive deux fois. « ẍ = ? » | ✓ −(2π/T₀)²·x · ✗ (2π/T₀)²·x (+8) · ✗ −(2π/T₀)·x (+8). `apres` : le mouvement est rectiligne sinusoïdal |
| 9 | `t0` D, Q | On remplace dans l'équation : (2π/T₀)² = K/m. « T₀ = ? » | ✓ 2π√(m/K) · ✗ 2π√(K/m) (FORM) · ✗ √(m/K)/(2π) (FORM). `apres` : f₀ = 1/T₀. Dans le circuit LC, L et 1/C jouaient les rôles de m et K : même équation |
| | **4. Ce qui change la période** | | |
| 10 | `masse` Q | m devient 4m, même ressort. « La période devient… » | ✓ « deux fois plus grande » · ✗ « quatre fois plus grande » (+9) · ✗ « la même » (ISO) |
| 11 | `raideur-pari` P | Même solide, ressort plus raide. « Il oscille… » | ✗ « plus lentement » (RAID) · « plus vite » · ✗ « au même rythme » (RAID) |
| 12 | `amplitude-pari` P | T₀ = 2π√(m/K) à l'écran. Deux lâchers, 4 et 8 cm. « Le solide lâché de 8 cm repasse par O… » | ✗ « après l'autre » (ISO) · « en même temps » · ✗ « avant l'autre » (+3). `apres` : deux fois plus de chemin, mais deux fois plus de vitesse. X_m n'est pas dans la formule |
| 13 | `trois-reglages` M | Curseurs m, K, X_m ; T₀ affiché. Défi : obtenir T₀ = 2,0 s sans toucher à K | Réussi quand m est à 2 % près de 1,01 kg. `apres` : X_m n'y a rien changé |
| | **5. Lire la courbe** | | |
| 14 | `lire-courbe` Q | x(t) avec une crête à +4,0 cm et un creux à −4,0 cm. « L'amplitude X_m vaut… » | ✓ 4,0 cm · ✗ 8,0 cm (+10) · ✗ 0 cm (+10, la moyenne) |
| 15 | `lire-periode` Q | Même courbe ; elle passe par zéro à 0,25 s, 0,75 s et 1,25 s. « T₀ vaut… » | ✓ 1,0 s · ✗ 0,50 s (+11) · ✗ 0,25 s (+11). `apres` : deux passages **dans le même sens** |
| 16 | `phase` D, Q | Autre lancer : à t = 0, x = X_m/2 et le solide va vers la droite. Ligne 1 : cos φ = 1/2, donc φ = +π/3 ou −π/3. Ligne 2 : v(0) = −(2π/T₀)·X_m·sin φ. « φ = ? » | ✓ −π/3 · ✗ +π/3 (PHASE) · ✗ π/6 (+12). `apres` : v(0) > 0, donc sin φ < 0 |
| 17 | `rappel` V, pause | Sans la leçon sous les yeux : « Un solide de 0,40 kg, un ressort de 10 N·m⁻¹. T₀ = ? » | ✓ 1,3 s · ✗ 31 s (FORM) · ✗ 0,20 s (FORM, 2π oublié). **Position : 17/34, 50 %** |
| | **6. La vitesse et l'accélération** | | |
| 18 | `v-t` D, Q | x = X_m·cos(2πt/T₀). « v = dx/dt = ? » | ✓ −(2π/T₀)·X_m·sin(2πt/T₀) · ✗ (2π/T₀)·X_m·sin(2πt/T₀) (+8) · ✗ −X_m·sin(2πt/T₀) (+8). `apres` : V_max = 2πX_m/T₀ |
| 19 | `vitesse-courbe` Q | La courbe x(t), trois instants marqués A (crête), B (passage par zéro en descendant), C (creux). « La vitesse est la plus grande, en valeur, à l'instant… » | ✓ B · ✗ A (+13) · ✗ C (+13). `apres` : v est la pente de x |
| 20 | `accel-courbe` Q | Même courbe. « À l'instant A, l'accélération a_x est… » | ✓ « négative » · ✗ « nulle » (+13) · ✗ « positive » (+14). `apres` : ẍ = −(K/m)·x, toujours du signe opposé à x |
| 21 | `lire-v` Q | Une courbe v_x(t) d'amplitude 0,25 m·s⁻¹ et de période 1,0 s. « X_m = ? » | ✓ 4,0 cm · ✗ 25 cm (+15) · ✗ 1,6 m (+15). `apres` : X_m = V_max·T₀/(2π) |
| 22 | `raideur` D, Q | m = 200 g, 20 oscillations en 10 s. Ligne 1 : T₀ = 0,50 s. Ligne 2 : T₀² = 4π²·m/K. « K = ? » | ✓ 32 N·m⁻¹ · ✗ 2,5 N·m⁻¹ (+16, carrés oubliés) · ✗ 3,2·10⁴ N·m⁻¹ (+1, grammes) |
| | **7. Le frottement** | | |
| 23 | `amorti-pari` P | Le solide traîne une plaque dans l'eau. « D'une oscillation à la suivante… » | « l'amplitude diminue, la durée presque pas » · ✗ « l'amplitude et la durée diminuent » (AMO-1) · ✗ « la durée augmente beaucoup, pas l'amplitude » (AMO-1). `apres` : la pseudo-période T est voisine de T₀ quand l'amortissement est faible |
| 24 | `regimes` Q | Trois courbes sans nom : oscille en décroissant ; revient sans dépasser zéro ; oscille sans décroître. « La courbe du plus fort frottement est celle qui… » | ✓ « revient sans osciller » · ✗ « oscille en décroissant » (AMO-2) · ✗ « garde son amplitude » (AMO-3). `apres` : apériodique, pseudo-périodique, périodique |
| 25 | `libre` Q | Un solide écarté puis abandonné, avec frottement. « Ses oscillations sont… » | ✓ « libres et amorties » · ✗ « forcées » (+17) · ✗ « libres et non amorties » (AMO-3). `apres` : libres : aucun appareil ne les entretient |
| 26 | `types` Q | Deux courbes et leurs enveloppes : l'une droite (4,0 ; 3,2 ; 2,4 ; 1,6 cm), l'autre courbe (4,0 ; 2,8 ; 2,0 ; 1,4 cm). « Le solide qui frotte sur une table sèche est celui dont l'amplitude… » | ✓ « perd la même longueur à chaque oscillation » · ✗ « est multipliée par le même nombre à chaque oscillation » (AMO-4) · ✗ « baisse le plus vite au début » (AMO-4). `apres` : frottement solide, enveloppe droite ; frottement fluide, enveloppe courbe |
| | **8. Pousser au bon rythme** | | |
| 27 | `resonance-pari` P | Un moteur tire sur l'autre bout du ressort, à un rythme réglable. T₀ = 1,0 s ; amortissement faible. « L'amplitude du solide est la plus grande quand le moteur fait un tour en… » | ✗ « 0,2 s, le plus vite possible » (RES-1) · « 1,0 s » · ✗ « 5 s, le plus lentement possible » (RES-1). `apres` : le moteur est l'**excitateur**, il impose sa période ; le solide avec son ressort est le **résonateur**. Résonance : la période de l'excitateur est voisine de T₀ |
| 28 | `resonance-amorti` Q | La courbe amplitude en fonction de la période de l'excitateur, amortissement faible. « Avec un fort amortissement, la bosse est… » | ✓ « plus basse et plus large » · ✗ « plus haute et plus étroite » (RES-2) · ✗ « de même hauteur, décalée loin de T₀ » (RES-2). `apres` : résonance aiguë, résonance floue |
| | **9. Au bac** | | |
| 29 | `svt19-a` modèle rédigé, Q | SVT 2019 R, énoncé et 1.1 rédigée en quatre lignes ; l'élève choisit la dernière. Puis 1.2.1 : « ẍ(t) = ? » | ✓ −(4π²/T₀²)·X_m·cos(2πt/T₀) · ✗ −(2π/T₀)·X_m·sin(2πt/T₀) (+8, c'est v) · ✗ (4π²/T₀²)·X_m·cos(2πt/T₀) (+14) |
| 30 | `svt19-b` Q | Figure 3 : ẍ(0) = −0,4 m·s⁻², période 2 s ; π² = 10. « X_m = ? » | ✓ 4 cm · ✗ 40 cm (+15) · ✗ 13 cm (+15, un seul facteur 2π/T₀). `apres` : K = 2,4 N·m⁻¹ |
| 31 | `svt19-c` Q | Question 2 : « les instants où la vitesse de G est maximale », sur [0 ; 3 s]. « Ce sont les instants où… » | ✓ « ẍ = 0 » · ✗ « ẍ est la plus grande » (+13) · ✗ « ẍ est la plus petite » (+13). `apres` : 0,5 s, 1,5 s, 2,5 s ; V = 2πX_m/T₀ ≈ 0,13 m·s⁻¹. En comptant le signe de v_x, seul 1,5 s convient : le dire |
| 32 | `pc23` Q | PC 2023 R, figure 3 : x(0) = 1 cm, X_m = 2 cm, T₀ = 0,4 s, lancé « dans le sens négatif ». « φ = ? » | ✓ +π/3 · ✗ −π/3 (PHASE) · ✗ 0 (PHASE). `apres` : K = 4π²·m/T₀² = 50 N·m⁻¹, avec π² = 10 |
| 33 | `sm22` Q | SM 2022 R, figure 5, et les quatre affirmations de 2-3 citées. « Le nombre d'affirmations justes est… » | ✓ 1 · ✗ 2 (+17 ou +11) · ✗ 3 (+17). `apres` : seule c est juste ; la pseudo-période se lit 0,4 s. Le sujet demande aussi de vérifier que l'amortissement est fluide : comparer les rapports de deux crêtes successives |
| 34 | `retour` D, Q, puis `end` | Siège et astronaute : K = 600 N·m⁻¹ ; 10 oscillations en 23 s. Ligne 1 : T₀ = 2,3 s. « Masse totale ? » | ✓ 80 kg · ✗ 220 kg (FORM : m = K·T₀/(2π)) · ✗ 8,0·10³ kg (+11, T₀ = 23 s). `apres` : le siège fait 10 kg, l'astronaute 70 kg. L'ampleur n'a jamais servi. Phrase forte : « Le ressort mesure la masse par le temps. » |

Étape modèle rédigé : 29, avec un retour à chaque ligne. Aucune suite de plus de cinq étapes sans action : toutes en portent une.

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/systemes-oscillants/items.yaml` ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ISO (`M-OSC-ISO-1`) | la période dépend de l'amplitude, ou pas de la masse | **`amplitude-pari`** (2, 10, 13) |
| FORM (`M-OSC-FORM-1`) | formule inversée, sans 2π ou sans racine | **`t0`** (7, 17, 34) |
| RAID (`M-OSC-RAID-1`) | « plus raide, donc plus lent » | **`raideur-pari`** |
| EQD (`M-OSC-EQD-1`) | équation différentielle mal posée | **`ed`** (6) |
| LIBRE (`M-OSC-LIBRE-1`) | sans frottement, il finirait par s'arrêter | **`milieu-pari`** |
| PHASE (`M-OSC-PHASE-1`) | φ lue sans le sens du lancer | **`phase`** (32) |
| AMO-1 | l'amortissement ferait dériver la période | **`amorti-pari`** |
| AMO-2 | ordre des régimes inversé | **`regimes`** |
| AMO-3 | le frottement entretient | **`libre`** (24) |
| AMO-4 | un seul type de frottement, ou jugé à la rapidité | **`types`** |
| RES-1 | condition de résonance mal comprise | **`resonance-pari`** |
| RES-2 | rôle de l'amortissement inversé | **`resonance-amorti`** |
| RES-3 | excitateur et résonateur confondus | gabarit 7, question 1 |
| +1, +2 | cm ou g non convertis ; T = Δℓ/K en apparence | `sav-ressort`, `raideur` |
| +3 | plus d'écart, plus de force, donc plus court | **`amplitude-pari`** |
| +4, +5 | la force suit le mouvement ; la force s'inverse avant O | `sens-rappel` ; `milieu-pari` |
| +6, +7 | P⃗ et R⃗ gardés sur l'axe ; x confondu avec X_m | `bilan` ; `signe` |
| +8 | dérivée du cosinus : signe, facteur ou carré oubliés | `verif`, `v-t`, `svt19-a` |
| +9 | racine oubliée dans l'effet de m | `masse` |
| +10, +11 | crête à crête prise pour X_m ; demi-période prise pour T₀ | `lire-courbe` ; `lire-periode` |
| +12 | cos φ = 1/2 donne π/6 | `phase` |
| +13, +14 | vitesse maximale à la crête ; a du signe de x | `vitesse-courbe` ; `accel-courbe` |
| +15 | V_max ou a_max pris pour X_m | `lire-v`, `svt19-b` |
| +16 | K mal isolé | `raideur` |
| +17 | libre et forcé confondus | `libre`, `sm22` |

Les conceptions `M-OSC-ENER-1` et `M-OSC-COMP-1` vont dans `energie-ressort` et `pendules`.

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [SVT 2019 R](https://www.alloschool.com/element/106239), exercice 3, partie 2 (3 pts) | exemple commenté : 29 à 31 | lu sur image |
| [PC 2023 R](https://www.alloschool.com/element/142484), partie II, questions 1 à 3 (1,75 pt sur 2,25) | complété par l'élève : 32 | lu sur image |
| [SM 2022 R](https://www.alloschool.com/element/136617), partie II, situation 2 (1 pt) | complété par l'élève : 33 | lu sur image |

**SVT 2019 R.** « La bille (S) précédente est attachée à l'extrémité d'un ressort à spires non jointives, d'axe horizontal, de masse négligeable
et de raideur K. » Données : « m = 0,24 kg ; π² = 10 ; Les frottements sont négligeables. » « 1.1. En appliquant la deuxième loi de Newton,
établir l'équation différentielle vérifiée par l'abscisse x. » (0,5) « 1.2.1. Trouver en fonction des paramètres utiles, l'expression de
l'accélération ẍ(t). » (0,5) « 1.2.2. En exploitant la courbe de la figure (3), déterminer les valeurs de T₀ et X_m. » (0,75) « 1.2.3. Déduire la
valeur de la raideur K. » (0,5) « 2. Déterminer dans l'intervalle [0;3s] les instants où la vitesse de G est maximale. Calculer la valeur de cette
vitesse. » (0,75)

**PC 2023 R.** « On écarte (S) de sa position d'équilibre dans le sens positif et on l'envoie à l'instant t₀ = 0 avec une vitesse initiale dans le
sens négatif. » « 1- En appliquant la deuxième loi de Newton, établir l'équation différentielle vérifiée par l'abscisse x(t). (0,5pt) » « En vous
aidant du graphe de la figure3, déterminer les valeurs de : X_m , T₀ et φ . (0,75pt) » « 3- Vérifier que la constante de raideur k a pour valeur
k = 50 N.m⁻¹ (on prend π² = 10 ). (0,5pt) » m = 200 g. La question 4 (énergie) est dans `energie-ressort`.

**SM 2022 R.** « 2-3-Donner le nombre d'affirmations justes parmi les affirmations suivantes :(0,5 pt) a-La pseudo-période des oscillations est
T = 0,5s . b- Les oscillations observées sont des oscillations forcées. c- Les oscillations observées sont des oscillations libres. d-Les
oscillations observées sont des oscillations apériodiques. »

**La résonance mécanique n'a jamais été posée** dans les 87 sujets lus : deux étapes et un gabarit, pas davantage.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse, T₀ hors de [0,2 ; 4] s, X_m hors de
[1 ; 10] cm. Poids R / E / P : PC 50/15/35, SM 45/15/40, SVT 60/15/25.

| # | id | Niveau | Tirage et réponse | PC, SM ; SVT | Leurres |
|---|---|---|---|---|---|
| 1 | `oe-periode` | R, 1 | m ∈ [50 ; 800] g, K ∈ [5 ; 60] N·m⁻¹ : T₀, f₀ ; ou n oscillations en Δt et m donnés : K | 1.4.4.11 ; 1.4.3.11 | FORM, +1, +11, +16 |
| 2 | `oe-facteur` | R, 1 | m, K ou X_m multipliés par 2, 4, 9 : que devient T₀ ? | 1.4.4.11 ; 1.4.3.11 | ISO, RAID, +9 |
| 3 | `oe-lire-x` | R, 2 | courbe x(t) sur quadrillage : X_m, T₀, φ parmi 0, π, ±π/2, ±π/3, puis x(t) | 1.4.4.6, 9 ; 1.4.3.6, 9 | PHASE, +10, +11, +12 |
| 4 | `oe-ed` | E, 2 | démonstration à trous, sens de l'axe tiré : bilan, projection, équation, T₀ | 1.4.4.7, 10 ; 1.4.3.7, 10 | EQD, +6, +8 |
| 5 | `oe-lire-va` | P, 3 | v(t) ou ẍ(t) donnée : T₀, X_m, φ, puis K ; force de rappel à un instant (forme SVT 2019 N, 2024 N) | 1.4.4.5, 6, 8, 11 ; 1.4.3.5, 6, 8, 11 | +13, +14, +15 |
| 6 | `oe-amorti` | R, 2 | trois ou quatre crêtes données : régime, pseudo-période, type d'amortissement par la différence ou le rapport | 1.4.4.3, 4, 12 ; 1.4.3.3, 4, 12 | AMO-1, AMO-2, AMO-4 |
| 7 | `oe-resonance` | R, 2 | situation décrite : qui est l'excitateur ? à quelle période la résonance ? quelle courbe pour le fort amortissement ? | 1.4.4.29, 30 ; 1.4.3.13, 14 | RES-1, RES-2, RES-3 |

Gabarit 6 : tirer un vrai écart entre les deux types (la droite et la géométrique diffèrent de plus de 10 % à la troisième crête).

## 8. Contrôles, histoire, incertitudes

- **Recalculé** : T₀ = 2π√(0,25/10) = 0,993 s ; 2π·0,04/0,993 = 0,253 m·s⁻¹ ; K·X_m/m = 1,6 m·s⁻² ; étape 13 : m = 10·2²/(4π²) = 1,013 kg ; 17 :
  2π√0,04 = 1,257 s ; 22 : 4π²·0,2/0,25 = 31,6 N·m⁻¹ ; 34 : 600·2,3²/(4π²) = 80,4 kg.
- **SVT 2019 R** : X_m = 0,4·T₀²/(4π²) = 0,4·4/40 = 4 cm ; K = 40·0,24/4 = 2,4 N·m⁻¹ ; V = 2π·0,04/2 = 0,126 m·s⁻¹.
- **PC 2023 R** : cos φ = 1/2, v(0) < 0 donc sin φ > 0, φ = +π/3 ; K = 40·0,2/0,16 = 50 N·m⁻¹.
- **Frottement solide** : l'amplitude perd 4f/K par oscillation. Pour 0,8 cm, f = 0,020 N. Le solide finit arrêté près de O, pas toujours en O.
- **Fluide** : 4,0 ; 2,8 ; 2,0 ; 1,4 a un rapport de 0,70 constant.
- **Histoire** : l'appareil de la station spatiale est [À VÉRIFIER]. Hooke (loi en anagramme, 1676, dévoilée en 1678) est [V] dans la bible M7 et
  peut servir de fiche à l'étape 1. Résonance : la passerelle du Millénaire (Londres, 2000) est [V] ; **jamais le pont de Tacoma**.
- **Points ouverts** : le jeu `ressort` de `mobile` ; les conceptions « + » ; l'emploi du cadre SVT [NC].
- **Idée à part, scène d'un type nouveau** : un montage de résonance animé (moteur, ressort, solide). La courbe de l'étape 27 suffit sans lui.
