# Spec v3 : l'oscillateur solide-ressort horizontal (`pc/oscillateur-elastique`)

> Plan d'auteur pour `/pilote/oscillateur-elastique` (fichiers `oscillateur-elastique-*.js`), première leçon du chapitre
> `systemes-oscillants`, pour **toutes les filières**. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> [`09`](../09-regles-du-mouvement.md). Fiche : bible M7 (`docs/bible/02-physique.md` l. 1507-1598). Relevé des sujets et raison du
> découpage : [`fin-mecanique-releve.md`](../../sujets/pc/fin-mecanique-releve.md). Leçon minée, non portée :
> `content/pc/systemes-oscillants/`. L'énergie est dans la leçon suivante, [`energie-ressort`](energie-ressort.md).
>
> **36 étapes**, 1 manipulation, 7 gabarits. Aucune étape hors programme pour la SVT.

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 11-13, SM p. 12-13 | SVT p. 9-10 | Libellé (PC) | Étapes |
|---|---|---|---|
| `1.4.4.1` | `1.4.3.1` | « Connaître le mouvement oscillatoire. » | 2, 4 |
| `1.4.4.2` | `1.4.3.2` | « Reconnaître les oscillations libres. » | 26, 34 |
| `1.4.4.3` | `1.4.3.3` | « Reconnaître l'amortissement des oscillations, ses différents types et ses régimes. » | 23 à 25, 34 |
| `1.4.4.4` | `1.4.3.4` | « Connaître que dans le cas d'un amortissement faible (régime pseudopériodique), la pseudo-période est voisine de la période propre » | 24 |
| `1.4.4.5` | `1.4.3.5` | « Connaître les caractéristiques de la force de rappel exercée par un ressort sur un solide en mouvement. » | 1, 3, 4, 20 |
| `1.4.4.6` | `1.4.3.6` | « Exploiter les courbes : x_G(t), v_G(t) et a_G(t). » | 6, 7, 19 à 21, 31 à 33 |
| `1.4.4.7` | `1.4.3.7` | « Appliquer la deuxième loi de Newton à un système oscillant (corps solide-ressort) pour établir l'équation différentielle du mouvement et vérifier sa solution dans les cas où le système oscillant est en position horizontale ou inclinée ou verticale. » | 9 à 12, 29 (**partiel en SM et PC** : incliné et vertical dans `ressort-incline`) |
| `1.4.4.8` | `1.4.3.8` | « Déterminer la nature du mouvement du système oscillant (corps solide-ressort) et écrire les équations x_G(t), v_G(t) = dx/dt et ẍ_G(t) et les exploiter. » | 12, 17, 19 à 21, 30, 32 |
| `1.4.4.9` | `1.4.3.9` | « Connaître la signification des grandeurs physiques intervenant dans l'expression de l'équation horaire x_G(t) du système oscillant (corps solide-ressort) et les déterminer à partir des conditions initiales. » | 6, 7, 18, 33 |
| `1.4.4.10` | `1.4.3.10` | « Etablir l'expression de la période propre du système oscillant (corps solide-ressort). » | 13 |
| `1.4.4.11` | `1.4.3.11` | « Connaître et exploiter l'expression de la période propre et la fréquence propre du système oscillant (corps solide-ressort). » | 5, 8, 14 à 16, 22, 31, 33, 35 |
| `1.4.4.12` | `1.4.3.12` | « Déterminer les deux types d'amortissement (solide et fluide) à partir des formes des diagrammes d'espace x_G(t). » | 25, 34 |
| `1.4.4.29` | `1.4.3.13` | « Reconnaître l'excitateur, le résonateur et le phénomène de résonance mécanique ainsi que les conditions de sa production. » | 26, 27 |
| `1.4.4.30` | `1.4.3.14` | « Reconnaître l'influence de l'amortissement sur les régimes de résonance. » (SVT : « sur les types de résonance ») | 28 |

- **Les identifiants ne se correspondent pas** : `1.4.4.x` désigne l'énergie en SVT. Chaque gabarit porte un objet `capacites` par filière.
- En SVT, `1.4.3.7` ne garde que la « position horizontale », et `1.4.3.8` à `1.4.3.11` ajoutent un mot : « (corps solide-ressort horizontal) ».
- TP 5 (« 5- Système oscillant : (solide – ressort) ») et TP 8 (« 8- Résonance mécanique », objectifs : « Etudier l'influence de la période de l'excitateur sur
  l'amplitude du résonateur. », « Etudier l'influence de l'amortissement sur la résonance. », PC p. 27, SM p. 28). SVT : pas d'annexe de TP.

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
siège relié à un ressort et se laisse osciller. On chronomètre. **Comment une durée peut-elle donner une masse, si l'on ne sait pas de
combien le siège a été écarté ?** Réponse à l'étape 35. L'appareil existe [V] : la station américaine Skylab (1973) portait une chaise oscillante ;
on chronométrait environ trois allers-retours (NASA Goddard, « Mass Measurements Aboard Space Station Skylab »,
<https://pwg.gsfc.nasa.gov/stargaze/Sskylab.htm>, lu en entier). Les deux essais comparés et toutes les valeurs de la leçon sont inventés et le disent.
On ne parle pas de la station actuelle : ses appareils ont d'autres principes, et les sources se contredisent sur l'un d'eux.

**Le fil : « la force ramène vers le milieu, l'élan emporte au-delà. »**

1. La force pointe toujours vers l'équilibre → 2. au milieu, force nulle et vitesse maximale : il dépasse → 3. ramené plus fort, il va plus vite (ressort raide) → 4. sa courbe donne X_m et T₀ → 5. l'amplitude ne change pas T₀ → 6. seule la tension agit le long de l'axe → 7. ẍ + (K/m)·x = 0 → 8. un cosinus
convient → 9. à une condition : T₀ = 2π√(m/K) → 10. plus lourd, plus lent → **pause, rappel** → 11. v est la pente de x, a est à l'opposé de x ; φ demande la position **et** le sens → 12. trouver K → 13. le frottement réduit l'amplitude, pas la période → 14. solide : en
ligne droite ; fluide : de moins en moins vite → 15. pousser au bon rythme : la résonance → 16. le bac → 17. la masse de l'astronaute.

**Valeurs de la leçon** : m = 250 g, K = 10 N·m⁻¹ ; T₀ = 0,99 s. Le solide est lâché de 3,0 cm (étapes 4, 5), de 3,0 et 6,0 cm (étape 8). La courbe à lire
(étapes 6, 7, 19, 20) est un autre essai, d'amplitude non dite : 5,0 cm. Aucune amplitude ne vaut 4 cm : c'est la réponse du sujet SVT 2019.

## 3. La figure-clé : le ressort et sa courbe

Scène `mobile` copiée de `lois-de-newton-scenes-a.js` (jeu `piste` : solide sur rail horizontal), avec **un jeu nouveau `ressort`** : support,
ressort (dessin du jeu `ressort` de `corde`, `ondes-progressives-scenes-a.js`), solide, axe gradué en cm, vecteurs F⃗ et v⃗. Dessous, les courbes
de `couple` (`rlc-libre-scenes-d.js`), liées par le même `t` (M : deux vues, un paramètre). Précédent : le jeu `tir`, puis `couloirs`, ajoutés à
la même scène. **Décidé** : ce jeu est accepté, ce n'est pas un type de scène nouveau. Il s'écrit d'un bloc (`jeuRessort`), pour que `energie-ressort` le copie.
Le lecteur commun accélère et freine toute animation : le jeu défait cet adoucissement, sinon l'oscillation montrée serait fausse.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sens-rappel` | solide écarté à droite, sans flèche ; `reveal` : F⃗ vers O |
| 2 | `milieu-pari` | on lâche ; image arrêtée au premier passage en O ; `reveal` : la suite, jusqu'à −X_m |
| 3 | `raideur-pari` | un second montage, ressort plus raide ; `reveal` : le plus raide revient d'abord |
| 4 | `lire-courbe` | la courbe x(t) se trace sous le solide |
| 5 | `amplitude-pari` | le second ressort redevient identique, lâcher de 6 cm ; `reveal` : ils repassent ensemble |
| 6 | `masse` | la masse du second passe à 4m ; `reveal` : un aller-retour pendant deux |
| 7 | `vitesse-courbe` | `reveal` : la courbe v(t), dessous, même instant |
| 8 | `accel-courbe` | `reveal` : la courbe a(t) |
| 9 | `amorti-pari` | le solide frotte ; `reveal` : l'enveloppe se referme |

**Ses quatre paris** : `milieu-pari` (2), `raideur-pari` (3), `amplitude-pari` (5, l'idée centrale), `amorti-pari` (9).

**Autres scènes** : `courbe` (`rlc-libre-scenes-b.js`) pour les régimes et les figures de sujets, avec un jeu `frottements` (x(t) et ses deux
enveloppes) ; `courbe` jeu `resonance` (`rlc-force-scenes-b.js`) avec l'amplitude en fonction de la période de l'excitateur ; `calcul`, `quiz`, `end`.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **M** manipulation. ✓ juste ; ✗ leurre (→ conception du §5).

| # | Clé, forme | À l'écran avant ; question | Options ; ce qui suit |
|---|---|---|---|
| | **0. Ce qu'il faut savoir** | | |
| 1 | `sav-ressort` V | Un ressort de raideur 20 N·m⁻¹ est allongé de 5,0 cm. « Sa tension vaut… » | ✓ 1,0 N · ✗ 100 N (+1) · ✗ 4,0 N (+2) |
| | **1. L'énigme** | | |
| 2 | `station-pari` P, histoire | L'astronaute, le siège, le ressort, un chronomètre. Deux essais du même astronaute : petit écart, puis grand écart. « La durée d'un aller-retour du second essai est… » | ✗ « plus grande » (ISO) · « la même » · ✗ « plus petite » (+3). `apres` : ton pari est noté, sans verdict ; l'étape 8 le tranche. Un aller-retour s'appelle une oscillation |
| | **2. Lâcher le solide** | | |
| 3 | `sens-rappel` Q | Le solide, tenu immobile à droite de O, ressort allongé. « La force du ressort sur le solide est… » | ✓ « dirigée vers O » · ✗ « dirigée vers la droite » (+4) · ✗ « nulle » (+4). `apres` : à gauche, le ressort comprimé pousse vers O. Toujours vers O : une force de rappel |
| 4 | `milieu-pari` P | Lâché de 3,0 cm, il arrive en O. La force y est nulle. « Le solide… » | ✗ « s'arrête en O » (LIBRE) · « dépasse O » · ✗ « repart vers la droite » (+5). `apres` : plus de force, mais encore de la vitesse. Phrase forte : « La force ramène vers le milieu, l'élan emporte au-delà. » |
| 5 | `raideur-pari` P | Deux solides identiques, l'un au bout d'un ressort plus raide ; même écart. « Celui du ressort raide oscille… » | ✗ « plus lentement » (RAID) · « plus vite » · ✗ « au même rythme » (RAID). `apres` : il est ramené plus fort |
| 6 | `lire-courbe` Q | Un autre essai : le solide trace sa courbe x(t), sur un quadrillage gradué. Le texte ne dit ni l'écart de départ ni la hauteur des crêtes. L'amplitude X_m est l'écart le plus grand depuis O. « X_m = ? » | ✓ 5,0 cm · ✗ 10,0 cm (+10) · ✗ 2,5 cm (+10, moitié) |
| 7 | `lire-periode` Q | La période T₀ est la durée d'une oscillation. Même courbe, à lire. « T₀ = ? » | ✓ 1,0 s · ✗ 0,50 s (+11) · ✗ 0,25 s (+11). `apres` : deux passages **dans le même sens** |
| 8 | `amplitude-pari` P | Deux solides et deux ressorts identiques, lâchés de 3 et de 6 cm. « Le solide lâché de 6 cm repasse par O… » | ✗ « après l'autre » (ISO) · « en même temps » · ✗ « avant l'autre » (+3). `apres` : deux fois plus de chemin, mais deux fois plus de vitesse. L'équation le confirmera |
| | **3. L'équation** | | |
| 9 | `bilan` Q | Système {solide}, référentiel terrestre supposé galiléen, axe horizontal, frottements négligeables ; P⃗, R⃗, F⃗ dessinés. « Le long de l'axe, il reste… » | ✓ « F⃗ seule » · ✗ « F⃗ et R⃗ » (+6) · ✗ « F⃗ et P⃗ » (+6) |
| 10 | `signe` Q | x compté depuis O, où le ressort n'est pas déformé. « La projection de F⃗ sur l'axe est… » | ✓ F_x = −K·x · ✗ F_x = K·x (EQD) · ✗ F_x = K·X_m (+7). `apres` : x > 0 donne F_x < 0 ; x < 0 donne F_x > 0. Le signe moins dit « vers O » |
| 11 | `ed` D, Q | −K·x = m·a_x et a_x = ẍ. « On obtient : » | ✓ ẍ + (K/m)·x = 0 · ✗ ẍ − (K/m)·x = 0 (EQD) · ✗ ẍ + (m/K)·x = 0 (FORM). `apres` : le leurre au signe moins donnerait un solide qui s'éloigne sans revenir |
| 12 | `verif` D, Q | La courbe tracée ressemble à un cosinus d'amplitude X_m et de période T₀. On essaie x = X_m·cos(2πt/T₀ + φ) ; φ règle le départ, on y revient. On dérive deux fois. « ẍ = ? » | ✓ −(2π/T₀)²·x · ✗ (2π/T₀)²·x (+8) · ✗ −(2π/T₀)·x (+8). `apres` : le mouvement est rectiligne sinusoïdal |
| 13 | `t0` D, Q | On compare avec l'équation : (2π/T₀)² = K/m. « T₀ = ? » | ✓ 2π√(m/K) · ✗ 2π√(K/m) (FORM) · ✗ √(K/m)/(2π) (c'est f₀). `apres` : X_m n'y est pas : le pari de l'étape 8 est expliqué. Fréquence propre f₀ = 1/T₀. Dans le circuit LC, L et 1/C jouaient les rôles de m et K |
| | **4. Des réglages** | | |
| 14 | `masse` Q | m devient 4m, même ressort. « La période devient… » | ✓ « deux fois plus grande » · ✗ « quatre fois plus grande » (+9) · ✗ « la même » (+22) |
| 15 | `trois-reglages` M | Curseurs m, K, X_m ; T₀ et f₀ affichés ; K = 10 N·m⁻¹ au départ. Défi : obtenir T₀ = 2,0 s sans toucher à K | Réussi quand T₀ affichée vaut 2,0 s avec K = 10 (m = 1,00 ou 1,05 kg, pas de 0,05). Si K a changé, le message le dit. `apres` : X_m n'y a rien changé |
| 16 | `rappel` V, pause | Sans la leçon sous les yeux : « Un solide de 0,40 kg, un ressort de 10 N·m⁻¹. T₀ = ? » | ✓ 1,3 s · ✗ 31 s (FORM) · ✗ 0,20 s (FORM, 2π oublié). **Position : 16/36, 44 %** |
| | **5. La vitesse et l'accélération** | | |
| 17 | `v-t` D, Q | x = X_m·cos(2πt/T₀ + φ). « v_x = dx/dt = ? » | ✓ −(2π/T₀)·X_m·sin(2πt/T₀ + φ) · ✗ (2π/T₀)·X_m·sin(2πt/T₀ + φ) (+8) · ✗ −X_m·sin(2πt/T₀ + φ) (+8). `apres` : V_max = 2πX_m/T₀ |
| 18 | `phase` D, Q | Autre lancer : à t = 0, x = X_m/2 et le solide va vers la droite. Lignes : cos φ = 1/2 ; v(0) = −(2π/T₀)·X_m·sin φ. « φ = ? » | ✓ −π/3 · ✗ +π/3 (PHASE) · ✗ +π/6 (+12). `apres` : cos φ laisse deux angles ; v(0) > 0 demande sin φ < 0 |
| 19 | `vitesse-courbe` Q | La courbe x(t) ; A est une crête, B le passage par zéro en descendant. « En B, v_x est… » | ✓ « négative » · ✗ « nulle » (+13) · ✗ « positive » (+13). `apres` : v_x est la pente de x ; en B elle est la plus raide |
| 20 | `accel-courbe` Q | Même courbe. « En A, l'accélération a_x est… » | ✓ « négative » · ✗ « nulle » (+18) · ✗ « positive » (+14). `apres` : ẍ = −(K/m)·x, toujours du signe opposé à x ; la force y vaut F_x = −K·X_m = −0,50 N |
| 21 | `lire-v` Q | Une courbe v_x(t) à lire : amplitude 0,20 m·s⁻¹, période 2,0 s. « X_m = ? » | ✓ 6,4 cm · ✗ 20 cm (+15) · ✗ 63 cm (+16). `apres` : X_m = V_max·T₀/(2π) |
| 22 | `raideur` D, Q | m = 200 g, 20 oscillations en 10 s. Ligne 1 : T₀ = 0,50 s. Ligne 2 : T₀² = 4π²·m/K. « K = ? » | ✓ 32 N·m⁻¹ · ✗ 2,5 N·m⁻¹ (+16, carrés oubliés) · ✗ 32 000 N·m⁻¹ (+1, grammes) |
| | **6. Le frottement** | | |
| 23 | `amorti-pari` P | Le solide traîne une plaque dans l'eau. « D'une oscillation à la suivante… » | « l'amplitude diminue, la durée reste la même » · ✗ « l'amplitude et la durée diminuent » (AMO-1) · ✗ « la durée diminue, l'amplitude reste la même » (AMO-1). `apres` : la pseudo-période T est voisine de T₀ quand l'amortissement est faible |
| 24 | `regimes` Q | Trois courbes sans nom : oscille en décroissant ; revient sans dépasser zéro ; oscille sans décroître. « La courbe du plus fort frottement est celle qui… » | ✓ « revient sans osciller » · ✗ « oscille en décroissant » (AMO-2) · ✗ « garde son amplitude » (AMO-3). `apres` : apériodique, pseudo-périodique, périodique |
| 25 | `types` Q | Sur une table sèche, le frottement garde la même valeur ; dans l'eau, il grandit avec la vitesse. Deux suites de crêtes : I (4,0 ; 3,2 ; 2,4 ; 1,6 cm), II (4,0 ; 2,8 ; 2,0 ; 1,4 cm). « La table sèche a donné… » | ✓ « la suite I » · ✗ « la suite II » (AMO-4) · ✗ « l'une ou l'autre » (AMO-4). `apres` : frottement solide, enveloppe droite ; frottement fluide, enveloppe courbe. Au bac, on reconnaît la **forme** de l'enveloppe ; comparer différences et rapports est une aide [DÉDUIT] |
| | **7. Un moteur au bout du ressort** | | |
| 26 | `excitateur` Q | Laissé à lui-même, le solide fait une oscillation en 1,0 s. Un moteur tire maintenant l'autre bout du ressort, un tour en 2,0 s. La scène montre deux courbes, pas un moteur animé. « Une fois le mouvement installé, une oscillation dure… » | ✓ 2,0 s · ✗ 1,0 s (RES-3) · ✗ 3,0 s (RES-3). `apres` : le moteur est l'**excitateur**, il impose sa période ; le solide et son ressort sont le **résonateur**. Oscillations forcées ici ; libres quand rien ne les entretient |
| 27 | `resonance-pari` P | Même montage, amortissement faible ; on change la durée d'un tour du moteur. « L'amplitude est la plus grande pour un tour en… » | ✗ 0,2 s (RES-1) · 1,0 s · ✗ 5,0 s (RES-1). `apres` : **résonance** : la période de l'excitateur est voisine de T₀ |
| 28 | `resonance-amorti` Q | La courbe de l'amplitude en fonction de la période de l'excitateur, amortissement faible. « Avec un fort amortissement, la bosse est… » | ✓ « plus basse et plus large » · ✗ « plus haute et plus étroite » (RES-2) · ✗ « aussi haute et plus large » (RES-2). `apres` : résonance aiguë, résonance floue |
| | **8. Au bac** | | |
| 29 | `svt19-geste` modèle rédigé, Q | SVT 2019 R, énoncé et question 1.1. « Premier geste : » | ✓ « choisir le système et faire le bilan des forces » · ✗ « écrire x(t) sous forme de cosinus » (+20) · ✗ « lire T₀ et X_m sur la figure » (+20). `apres` : 1.1 rédigée en quatre lignes, chacune avec sa raison |
| 30 | `svt19-a` Q | Question 1.2.1. « ẍ(t) = ? » | ✓ −(4π²/T₀²)·X_m·cos(2πt/T₀) · ✗ −(2π/T₀)·X_m·sin(2πt/T₀) (+8, c'est v) · ✗ (4π²/T₀²)·X_m·cos(2πt/T₀) (+14) |
| 31 | `svt19-b` Q | Figure 3, à lire : ẍ(0) et T₀ ne sont pas donnés avant la réponse ; π² = 10. « X_m = ? » | ✓ 4 cm · ✗ 40 cm (+15) · ✗ 13 cm (+15, un seul facteur 2π/T₀). `apres` : K = 2,4 N·m⁻¹ |
| 32 | `svt19-c` Q | Question 2 : « les instants où la vitesse de G est maximale », sur [0 ; 3 s]. « Ce sont les instants où… » | ✓ « ẍ = 0 » · ✗ « ẍ est la plus grande » (+13) · ✗ « ẍ est la plus petite » (+13). `apres` : 0,5 s, 1,5 s, 2,5 s ; V = 2πX_m/T₀ ≈ 0,13 m·s⁻¹. En comptant le signe de v_x, seul 1,5 s convient : le dire |
| 33 | `pc23` Q | PC 2023 R, figure 3 : x(0) = 1 cm, X_m = 2 cm, T₀ = 0,4 s, lancé « dans le sens négatif ». « φ = ? » | ✓ +π/3 · ✗ −π/3 (PHASE) · ✗ +π/6 (+12). `apres` : question 3, à faire sur la copie : K = 4π²·m/T₀² |
| 34 | `sm22` Q | SM 2022 R, figure 5, et les affirmations de 2-3 citées ; la première oscillation finit à 0,4 s. « Est juste : » | ✓ « c : elles sont libres » · ✗ « b : elles sont forcées » (+17) · ✗ « d : elles sont apériodiques » (AMO-2). `apres` : a est fausse aussi, donc une seule est juste : 1. Le sujet demande encore de vérifier que l'amortissement est fluide |
| 35 | `retour` D, Q | Siège et astronaute : on connaît K, on chronomètre T₀. « La masse est… » | ✓ K·T₀²/(4π²) · ✗ 4π²·T₀²/K (FORM) · ✗ 4π²·K/T₀² (FORM). `apres` : K = 600 N·m⁻¹, 10 oscillations en 23 s : 80 kg, dont 10 kg de siège. L'ampleur n'a jamais servi. Phrase forte : « Le ressort mesure la masse par le temps. » |
| 36 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; le bilan et les renvois piège par piège | |

Étape modèle rédigé : 29, avec un retour à chaque ligne. Sujets PC et SM en parcours SVT (33, 34) : la scène dit « Sujet PC », « Sujet SM », « notion à ton programme ».
À la fin, chaque piège renvoie à son gabarit. Aucune suite de plus de cinq étapes sans action : toutes en portent une.

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/systemes-oscillants/items.yaml` ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| ISO (`M-OSC-ISO-1`) | la période dépend de l'amplitude | **`amplitude-pari`** (2, 15) |
| FORM (`M-OSC-FORM-1`) | formule inversée, sans 2π ou sans racine | **`t0`** (11, 16, 35) |
| RAID (`M-OSC-RAID-1`) | « plus raide, donc plus lent » | **`raideur-pari`** |
| EQD (`M-OSC-EQD-1`) | équation différentielle mal posée | **`ed`** (10) |
| LIBRE (`M-OSC-LIBRE-1`) | sans frottement, il finirait par s'arrêter | **`milieu-pari`** |
| PHASE (`M-OSC-PHASE-1`) | φ lue sans le sens du lancer | **`phase`** (33) |
| AMO-1 | l'amortissement ferait dériver la période | **`amorti-pari`** |
| AMO-2 | ordre des régimes inversé | **`regimes`** (34) |
| AMO-3 | le frottement entretient | **`regimes`** |
| AMO-4 | un seul type de frottement, ou jugé à la rapidité | **`types`** |
| RES-1 | condition de résonance mal comprise | **`resonance-pari`** |
| RES-2 | rôle de l'amortissement inversé | **`resonance-amorti`** |
| RES-3 | excitateur et résonateur confondus | **`excitateur`** ; gabarit 8 |
| +1, +2 | cm ou g non convertis ; raideur divisée par l'allongement | `sav-ressort`, `raideur` |
| +3 | plus d'écart, plus de force, donc plus court | **`amplitude-pari`** |
| +4, +5 | la force dépend du mouvement : dans son sens, ou nulle à l'arrêt ; la force s'inverse avant O | `sens-rappel` ; `milieu-pari` |
| +6, +7 | P⃗ et R⃗ gardés sur l'axe ; x confondu avec X_m | `bilan` ; `signe` |
| +8 | dérivée du cosinus : signe, facteur ou carré oubliés | `verif`, `v-t`, `svt19-a` |
| +9 | racine oubliée dans l'effet de m | `masse` |
| +10, +11 | crête à crête prise pour X_m ; demi-période prise pour T₀ | `lire-courbe` ; `lire-periode` |
| +12 | cos φ = 1/2 donne π/6 | `phase`, `pc23` |
| +13, +14 | vitesse mal lue sur la pente de x ; a du signe de x | `vitesse-courbe` ; `accel-courbe` |
| +15 | V_max ou a_max pris pour X_m | `lire-v`, `svt19-b` |
| +16 | formule mal isolée, facteur du mauvais côté | `raideur`, `lire-v` |
| +17 | libre et forcé confondus | `sm22` |
| +18 | vitesse nulle, donc accélération nulle | **`accel-courbe`** |
| +20 | on écrit ou on lit la solution avant d'avoir une équation | `svt19-geste` |
| +22 | la masse ne compte pas (vrai du pendule simple) | **`masse`** |

Les conceptions `M-OSC-ENER-1` et `M-OSC-COMP-1` vont dans `energie-ressort` et `pendules`.

## 6. Au bac (B6)

| Sujet | Rôle | Vérifié |
|---|---|---|
| [SVT 2019 R](https://www.alloschool.com/element/106239), exercice 3, partie 2 (3 pts) | exemple commenté : 30 à 32 | lu deux fois sur image, comparé au texte du PDF |
| [PC 2023 R](https://www.alloschool.com/element/142484), partie II, questions 1 à 3 (1,75 pt sur 2,25) | complété par l'élève : 33 | lu deux fois sur image, comparé au texte du PDF |
| [SM 2022 R](https://www.alloschool.com/element/136617), partie II, situation 2 (1 pt) | complété par l'élève : 34 | lu deux fois sur image, comparé au texte du PDF |

**SVT 2019 R.** « La bille (S) précédente est attachée à l'extrémité d'un ressort à spires non jointives, d'axe horizontal, de masse négligeable
et de raideur K. » Données : « m = 0,24 kg ; π² = 10 ; Les frottements sont négligeables. » « 1.1. En appliquant la deuxième loi de Newton,
établir l'équation différentielle vérifiée par l'abscisse x. » (0,5) « 1.2.1. Trouver en fonction des paramètres utiles, l'expression de
l'accélération ẍ(t). » (0,5) « 1.2.2. En exploitant la courbe de la figure (3), déterminer les valeurs de T₀ et de X_m. » (0,75) « 1.2.3. Déduire la
valeur de la raideur K. » (0,5) « 2. Déterminer dans l'intervalle [0;3s] les instants où la vitesse de G est maximale. Calculer la valeur de cette
vitesse. » (0,75)

**PC 2023 R.** « On écarte (S) de sa position d'équilibre dans le sens positif et on l'envoie à l'instant t₀ = 0 avec une vitesse initiale dans le
sens négatif. » « 1- En appliquant la deuxième loi de Newton, établir l'équation différentielle vérifiée par l'abscisse x(t). (0,5pt) » « En vous
aidant du graphe de la figure3, déterminer les valeurs de : X_m , T₀ et φ . (0,75pt) » « 3- Vérifier que la constante de raideur k a pour valeur
k = 50 N.m⁻¹ (on prend π² = 10 ). (0,5pt) » m = 200 g. La question 4 (énergie) est dans `energie-ressort`.

**SM 2022 R.** « 2-3-Donner le nombre d'affirmations justes parmi les affirmations suivantes :(0,5 pt) a-La pseudo-période des oscillations est
T = 0,5s . b- Les oscillations observées sont des oscillations forcées. c- Les oscillations observées sont des oscillations libres. d-Les
oscillations observées sont des oscillations apériodiques. »

**PC 2025 N** (ressort horizontal, courbe v_x(t), 1,75 pt ; `docs/sujets/pc/systemes-oscillants.md` l. 180-252) est la forme la plus récente : le gabarit 5 la reprend, φ compris (T₀ = 2 s, X_m = 4 cm,
φ = 0, K = 2,5 N·m⁻¹).

**La résonance mécanique n'a jamais été posée** dans les 87 sujets lus : trois étapes courtes et un gabarit de poids faible, pas davantage.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse, T₀ hors de [0,2 ; 4] s, X_m hors de
[1 ; 10] cm. Poids R / E / P : PC 50/15/35, SM 45/15/40, SVT 60/15/25.

| # | id | Niveau | Tirage et réponse | PC, SM ; SVT | Leurres |
|---|---|---|---|---|---|
| 1 | `oe-periode` | R, 1 | m ∈ [50 ; 800] g, K ∈ [5 ; 60] N·m⁻¹ : T₀, f₀ ; ou n oscillations en Δt et m donnés : K | 1.4.4.11 ; 1.4.3.11 | FORM, +1, +11, +16 |
| 2 | `oe-facteur` | R, 1 | m, K ou X_m multipliés par 2, 4, 9 : que devient T₀ ? | 1.4.4.11 ; 1.4.3.11 | ISO, RAID, +9 |
| 3 | `oe-lire-x` | R, 2 | courbe x(t) sur quadrillage : X_m, T₀, φ parmi 0, π, ±π/2, ±π/3, puis x(t) | 1.4.4.6, 9 ; 1.4.3.6, 9 | PHASE, +10, +11, +12 |
| 4 | `oe-ed` | P, 2 | démonstration à trous, sens de l'axe tiré : bilan, projection, équation, T₀ | 1.4.4.5, 7, 10 ; 1.4.3.5, 7, 10 | EQD, +6, +8 |
| 5 | `oe-lire-va` | P, 3 | v(t) ou ẍ(t) donnée : T₀, X_m, φ, puis K ; force de rappel à un instant (forme SVT 2019 N, 2024 N) | 1.4.4.5, 6, 8, 11 ; 1.4.3.5, 6, 8, 11 | +13, +14, +15 |
| 6 | `oe-mesures` | E, 2 | chronométrages pour plusieurs masses, dispersion comprise : T₀, K, puis une prévision (TP 5) | 1.4.4.11 ; 1.4.3.11 | +1, +9 |
| 7 | `oe-amorti` | E, 2 | un enregistrement amorti : le régime, la pseudo-période, le type d'amortissement | 1.4.4.3, 4, 12 ; 1.4.3.3, 4, 12 | AMO-1, AMO-2, AMO-4 |
| 8 | `oe-resonance` | R, 2 | situation décrite : qui est l'excitateur ? à quelle période la résonance ? quelle courbe pour le fort amortissement ? | 1.4.4.29, 30 ; 1.4.3.13, 14 | RES-1, RES-2, RES-3 |

**Poids par gabarit** : forts pour `oe-periode`, `oe-lire-x` et `oe-lire-va` (les tâches les plus payées du relevé), faibles pour `oe-facteur` et `oe-resonance`.
Gabarit 7 : tirer un vrai écart entre les deux types (la droite et la géométrique diffèrent de plus de 10 % à la troisième crête).

## 8. Contrôles, histoire, incertitudes

- **Recalculé** : T₀ = 2π√(0,25/10) = 0,993 s ; `lire-v` : 0,20·2,0/(2π) = 6,37 cm ; `trois-reglages` : m = 10·2²/(4π²) = 1,013 kg ; `rappel` :
  2π√0,04 = 1,257 s ; `raideur` : 4π²·0,2/0,25 = 31,6 N·m⁻¹ ; `retour` : 600·2,3²/(4π²) = 80,4 kg.
- **SVT 2019 R** : X_m = 0,4·T₀²/(4π²) = 0,4·4/40 = 4 cm ; K = 40·0,24/4 = 2,4 N·m⁻¹ ; V = 2π·0,04/2 = 0,126 m·s⁻¹.
- **PC 2023 R** : cos φ = 1/2, v(0) < 0 donc sin φ > 0, φ = +π/3 ; K = 40·0,2/0,16 = 50 N·m⁻¹.
- **Frottement solide** : l'amplitude perd 4f/K par oscillation. Pour 0,8 cm, f = 0,020 N. Le solide finit arrêté près de O, pas toujours en O.
- **Fluide** : 4,0 ; 2,8 ; 2,0 ; 1,4 a un rapport de 0,70 constant.
- **Histoire** : la chaise de Skylab est [V] (source au §2). Hooke (loi en anagramme, 1676, dévoilée en 1678) est [V] dans la bible M7 et
  peut servir de fiche à l'étape 1. Résonance : la passerelle du Millénaire (Londres, 2000) est [V] ; **jamais le pont de Tacoma**.
- **Points ouverts** : les conceptions « + » ; l'emploi du cadre SVT [NC].
- **Idée à part, scène d'un type nouveau** : un montage de résonance animé (moteur, ressort, solide). La courbe de l'étape 28 suffit sans lui.

## 9. Changements après relecture

Deux relectures indépendantes (pédagogie, fidélité au bac) ; chaque constat a été revérifié avant d'être suivi.

- **Ordre** : la courbe, X_m et T₀ viennent avant l'équation ; les paris sur la raideur et l'amplitude aussi. L'idée centrale (T₀ ne dépend pas de X_m) n'est plus donnée trois fois avant son pari.
  v(t) passe avant φ, qui s'en sert.
- **Questions refaites** : `sav-ressort` (un faux calcul tombait juste), `vitesse-courbe`, `types` (la cause d'abord), `sm22` (l'erreur visée menait à la bonne réponse), `retour`, et `excitateur`, ajoutée pour RES-3.
  L'étape `libre` disparaît.
- **Au bac** : un premier geste ouvre l'exemple commenté.
- **Gabarits** : le niveau E du cadre est l'expérimental ; `oe-ed` passe en P, `oe-mesures` porte le E. La résonance pèse moins.
- **Cadre** : libellés SVT, TP et capacité `1.4.4.7` partielle en SM et PC corrigés.
- **Non suivi** : ouvrir sur le lustre de Galilée plutôt que sur la station. Galilée va au pendule simple (`pendules`) ; l'appareil de la station reste à sourcer avant l'écriture.

## 10. Changements avant l'écriture (troisième lecture)

- **Sujets relus mot pour mot** sur les trois PDF : un mot manquait en 1.2.2 (« et **de** X_m »). Le reste est conforme.
- **Réponses données d'avance, retirées** : les crêtes de `lire-courbe` et les passages par zéro de `lire-periode` étaient dans le texte ; les lâchers de 4 cm donnaient la
  réponse du sujet SVT 2019 ; `svt19-b` donnait la lecture de la figure ; `amplitude-pari` rappelait le pari de l'étape 2 juste avant de poser la même question.
- **Options de même forme** : `lire-v` (une seule unité), `lire-courbe` (0 cm se voyait faux d'un coup d'œil), `raideur` (écriture ordinaire des trois valeurs).
- **`trois-reglages`** : la réussite suit la valeur affichée ; avec un pas de 0,05 kg, « à 2 % près de 1,01 kg » refusait 1,05 kg qui affiche pourtant 2,0 s.
- **`excitateur`** : deux courbes au lieu d'un moteur animé, qui serait une scène d'un type nouveau.
- **Énigme** : Skylab, avec sa source ; la phrase « personne ne règle l'ampleur » est retirée, la source dit que l'astronaute libère lui-même le siège.
- **`fin`** ajoutée, comme dans les autres leçons.
- **Pendant l'écriture** : le gabarit 6 est coupé en deux (`oe-mesures`, `oe-amorti`) : ses deux formes exerçaient deux capacités, et l'écran n'en annonce qu'une.
  `lire-periode` propose 1,0, 0,5 et 2,0 s ; le troisième choix de `v-t` retourne le facteur ; les choix d'`excitateur` sont en mots, car l'énoncé donne les deux durées.
  `trois-reglages` a un bouton « Ajoute 50 g », pour régler sans viser le curseur au doigt.
