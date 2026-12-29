# Spec v3 : satellites et planètes (`pc/satellites`)

> Plan d'auteur pour `/pilote/satellites` (fichiers `satellites-*.js`), chapitre `chute-mouvements-plans`, pour **SM et PC** (`filieres: ["sm-a", "sm-b", "pc"]`,
> comme `particule-chargee`) : le cadre SVT n'en parle pas. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md),
> [`09`](../09-regles-du-mouvement.md). Fiche : bible M5 (`docs/bible/02-physique.md` l. 1365-1440). Sujets : `docs/sujets/pc/chute-mouvements-plans.md`,
> `docs/sujets/_incoming/pc-2012-r.md`, `pc-2010-r.md`. Leçon minée, non portée : `content/pc/chute-mouvements-plans/`. Avant : `lois-de-newton`,
> [`chute-verticale`](chute-verticale.md). Après : [`atome`](atome.md), qui s'en sert (§8).
>
> **38 étapes**, 8 gabarits.
>
> **Relu avant l'écriture (25 décembre 2026).** Ce qui a changé : l'énigme ouvre la leçon et « Ce qu'il faut savoir » la suit (B11) ; sept calculs se tapent au lieu
> de se choisir (`seconde`, `inverse-carre`, `periode`, `droite`, `bac25-masse`, `bac12-v`, `bac12-mj`) ; une étape `bac-redige` (PC 2022 N, question 2) remplace la question
> à options sur h₂ ; `masse-pari` passe avant la formule qui en donnait la réponse ; les options dont la bonne était « celle qui ressemble aux deux autres », ou la seule de sa forme,
> sont refaites ; deux copies fautives entrent au bilan. `chute-verticale` n'est pas liée : la leçon rappelle elle-même ½·g·t².

## 1. Portée

### 1.1 Le cadre, mot pour mot

| PC p. 10-11 | SM p. 11-12 | Libellé (PC) | Étapes |
|---|---|---|---|
| `1.4.2.9` | `1.4.2.9` | « Choisir le référentiel convenable à l'étude du mouvement. » | `referentiel`, `immobile-pari`, `bac25-geste` |
| `1.4.2.15` | `1.4.2.17` | « Connaître les référentiels héliocentrique et géocentrique. » | `referentiel`, `ellipse` |
| `1.4.2.16` | `1.4.2.18` | « Connaître les trois lois de Kepler. » | `kepler3` à `aires-pari` |
| `1.4.2.17` | `1.4.2.19` | « Appliquer les trois lois de Kepler dans le cas d'une trajectoire circulaire. » | `constante`, `comparer`, `droite`, `unites`, `altitude-unique`, `bac25-masse`, `bac12-mj`, `bac-redige` |
| `1.4.2.18` | `1.4.2.20` | « Connaître la loi de gravitation universelle sous sa forme vectorielle. » | `gravitation`, `rayon`, `inverse-carre`, `bac25-force` |
| `1.4.2.19` | `1.4.2.21` | « Etablir la troisième loi de Kepler dans le cas où la trajectoire est circulaire. » (SM : « Retrouver la troisième loi… ») | `kepler3`, `bac25-copie`, `bac12-r` |
| `1.4.2.20` | `1.4.2.22` | « Connaître que la force gravitationnelle appliquée au centre d'inertie d'un satellite ou d'une planète est centripète. » | `centripete`, `moteur-pari`, `bac25-force` |
| `1.4.2.21` | `1.4.2.23` | « Appliquer la deuxième loi de Newton au centre d'inertie d'un satellite ou d'une planète pour déterminer la nature du mouvement ou l'un des paramètres caractérisant le mouvement. » | `uniforme` à `periode`, `bac25-geste`, `bac12-v` |

- **Les identifiants se croisent** : `1.4.2.15` et `1.4.2.16` désignent les référentiels et Kepler en PC, la particule chargée en SM. Chaque gabarit porte un objet
  `capacites` par filière.
- Annexe PC p. 22 : « lois de Kepler (trajectoire circulaire et trajectoire elliptique) » ; « application de la deuxième loi de Newton au centre d'inertie d'un satellite artificiel ou d'une
  planète : force centripète, accélération radiale, modélisation du mouvement du centre d'inertie d'un satellite artificiel ou d'une planète par un mouvement circulaire uniforme. »
  L'ellipse se **connaît** ; les calculs restent sur le cercle.
- Aucun TP au programme. Le niveau expérimental passe par des tableaux de mesures (gabarit 6).

### 1.2 Hors de cette leçon
- Énergie d'un satellite, vitesse de libération, changement d'orbite, marées [DÉDUIT] : aucun libellé, aucun sujet lu.
- Le mot « géostationnaire » n'est pas dans le cadre [DÉDUIT]. PC 2022 N demande l'altitude d'une orbite de 24 h sans dire le mot : deux étapes courtes (`immobile-pari`, `altitude-unique`), pas davantage.
- Jour sidéral (86 164 s) contre 24 h : une fiche facultative, **enrichissement**. Au bac, on prend la valeur du sujet.

### 1.3 Ce que l'élève sait déjà
- `lois-de-newton` : la méthode, le référentiel galiléen, la base de Freinet et a_N = v²/ρ (`virage-pari`, `an-calc` ; l'étape annonce les satellites). Retesté à `sav-freinet`.
- `mouvement-plan` : une vitesse horizontale ne change pas la chute. Le canon de Newton (`canon-pari`) prolonge ce tir.
- `particule-chargee`, si elle est faite : une force perpendiculaire à v⃗ courbe sans accélérer. **Appui, pas prérequis**.
- Loi de gravitation en valeur, F = G·m·m′/d² : vue au tronc commun, d'après l'usage ; **non vérifié, donc la leçon ne l'affirme pas** : elle redonne la loi en valeur, puis sa forme vectorielle.

## 2. L'énigme et la chaîne des idées

**L'énigme (`station-pari`).** Dans la station spatiale, à environ 400 km d'altitude, tout flotte. **La Terre a-t-elle cessé d'attirer ?** Non : à cette hauteur, elle attire encore à près de 90 %
de sa force au sol. Alors pourquoi flotte-t-on, et pourquoi la station ne tombe-t-elle pas ? Réponses à `inverse-carre`, `flotte-pari` et `retour`. Altitude « about 400 km », période 92,9 min [S]
(<https://en.wikipedia.org/wiki/International_Space_Station>) : la leçon calcule 93 min.

**Le fil : « un satellite tombe sans cesse vers la Terre, mais il va si vite de côté qu'il la manque. »**

1. Tiré assez vite, le boulet ne touche plus le sol → 2. en une seconde, il tombe autant que le sol se dérobe → 3. on regarde depuis le centre de la Terre → 4. une seule force, vers le
centre, en 1/r² → 5. r se compte depuis le centre : r = R + h → 6. on flotte parce qu'on tombe ensemble → 7. la force est perpendiculaire à la vitesse : v garde sa valeur, sans
moteur → 8. deux satellites sur la même orbite vont à la même vitesse, quelle que soit leur masse : v = √(G·M/r) ; plus haut, plus lent → **pause, rappel** → 9. T²/r³ = 4π²/(G·M) : la même pour tout ce qui tourne autour du même astre →
10. Kepler l'avait trouvée, avec l'ellipse et les aires → 11. T et r donnent la masse de l'astre central → 12. une période imposée impose l'altitude → 13. l'outil lâché (retour à l'énigme) → 14. le bac.

**Valeurs de la leçon** : G = 6,67·10⁻¹¹ (SI), M_T = 5,97·10²⁴ kg, R_T = 6380 km (données de PC 2022 N), G·M_T = 3,98·10¹⁴ (SI) ; station à h = 400 km. Les altitudes et durées des sujets
(1000 km, 1336 km, 1 h 52 min) n'apparaissent pas avant la partie « Au bac » ; l'altitude de l'orbite de 24 h, pas avant la correction de `bac-redige`.

## 3. La figure-clé : du canon à l'orbite

Scène `mobile`, avec **un jeu nouveau `orbite`** : l'astre au centre, la trajectoire, le satellite, les flèches F⃗ et v⃗, la base (u⃗ ; n⃗). Point de départ : le décor `cercle` du jeu `couloirs`
(`particule-chargee-scenes-a.js`), qui dessine déjà le cercle, son centre, le rayon et la force en quatre points. Positions calculées par une fonction pure de l'angle ; pour l'ellipse, par
l'équation de Kepler, pour que la loi des aires soit vraie à l'écran. Pour un mouvement uniforme, la fonction `lin` défait l'adoucissement du lecteur. **Les échelles sont fausses et la figure le dit**
(« échelle non respectée », comme le sujet 2025 N) ; à l'échelle, la station serait collée à la Terre.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `canon-pari` | une montagne, un tir lent qui retombe ; `reveal` : deux tirs plus rapides, puis le cercle |
| 2 | `seconde` | un arc agrandi : la ligne droite ; une fois le calcul fait : la chute, et le sol qui s'est abaissé d'autant |
| 3 | `gravitation` | le vecteur unitaire, de la Terre vers le satellite ; `reveal` : F⃗, à l'opposé |
| 4 | `rayon` | R_T et h marqués ; `reveal` : r, depuis le centre |
| 5 | `centripete` | la base (u⃗ ; n⃗) au satellite |
| 6 | `moteur-pari` | le moteur s'éteint ; `reveal` : le même cercle, à la même vitesse |
| 7 | `masse-pari` | un second satellite, dix fois plus lourd ; `reveal` : ils restent côte à côte |
| 8 | `altitude-pari` | le second passe sur une orbite plus haute ; `reveal` : il prend du retard |
| 9 | `ellipse` | le cercle devient une ellipse (planète et Soleil) ; `reveal` : le foyer |
| 10 | `aires-pari` | deux secteurs de même durée ; `reveal` : aires égales, arcs différents |
| 11 | `immobile-pari` | la Terre tourne, une antenne à sa surface ; `reveal` : le satellite tourne avec elle |

**Ses six paris** : 1 (l'idée centrale), 6, 7, 8, 10 et 11.

**Autres scènes, toutes existantes** : `droite` (`lois-de-newton-scenes-c.js`) pour T² en fonction de r³ ; `calcul`, `quiz`, `end`. Les scènes 3D de l'ancienne leçon (`media/orbites-gravite.json`) sont hors
du kit : à miner, pas à reprendre.

## 4. Les étapes

**P** pari ; **Q** question ; **V** « Vérifie » ; **D** dérivation ; **C** calcul que l'élève tape (`ctl: 'calc'`, patron de `radioactivite`) ; **R** réponse écrite. ✓ juste ; ✗ leurre
(→ conception du §5). Pour un pari, l'ordre écrit est celui de l'écran.

| # | Clé, forme | À l'écran avant ; question | Options ou valeur ; ce qui suit |
|---|---|---|---|
| | **0. L'énigme** | | |
| 1 | `station-pari` P | La station, à 400 km ; un stylo flotte. « Là-haut, la Terre attire le stylo… » | ✗ « plus du tout » (SANS-G) · ✗ « dix fois moins qu'au sol » (SANS-G) · « presque autant qu'au sol ». Pari noté, sans verdict : `tranche: 'inverse-carre'` |
| 2 | `canon-pari` P, histoire | Newton imagine un canon au sommet d'une montagne très haute. Il tire à l'horizontale, de plus en plus vite. On néglige l'air. « Un boulet assez rapide… » | ✗ « finit toujours par toucher le sol » (+2) · « revient derrière le canon » · ✗ « s'éloigne tout droit de la Terre » (+2) |
| | **1. Ce qu'il faut savoir** | | |
| 3 | `sav-freinet` V | « Avant d'expliquer ce tour complet, un rappel. » Une voiture prend un virage de rayon 50 m à 10 m·s⁻¹. « Son accélération normale vaut… » | ✓ 2,0 m·s⁻² · ✗ 0,20 m·s⁻² (+1, carré oublié) · ✗ 5,0 m·s⁻² (+1, rapport inversé). `apres` : dirigée vers le centre ; bouton « Je le sais » vers `seconde` |
| | **2. La force** | | |
| 4 | `seconde` C | Un boulet part à l'horizontale à 7,9 km·s⁻¹, au ras d'une Terre sans air ; g = 9,8. « Pendant la première seconde, de combien tombe-t-il ? » | 4,9 m. Erreurs nommées : 9,8 (½ oublié), 0 (la vitesse horizontale n'empêche pas de tomber), 7900. Une fois trouvé : 7,9 km plus loin, le sol s'est abaissé de 4,9 m aussi. Phrase forte : « Un satellite tombe sans cesse, et manque la Terre. » |
| 5 | `referentiel` Q | Trois référentiels : lié au sol ; lié au centre de la Terre, axes vers trois étoiles lointaines ; lié au centre du Soleil, mêmes axes. « Pour la station, on choisit… » | ✓ « le référentiel géocentrique » · ✗ « le référentiel terrestre » (IMMO) · ✗ « le référentiel héliocentrique » (+3). `apres` : l'héliocentrique pour les planètes ; chacun supposé galiléen |
| 6 | `gravitation` Q | F = G·M_T·m/r², en valeur. Le vecteur unitaire e⃗ va de la Terre vers le satellite. « La force de la Terre sur le satellite s'écrit F⃗ = … » | ✓ −G·(M_T·m/r²)·e⃗ · ✗ +G·(M_T·m/r²)·e⃗ (+4) · ✗ G·M_T·m/r², sans vecteur (+4) |
| 7 | `rayon` Q | La station est à 400 km du sol ; R_T = 6380 km. « Dans la formule, r vaut… » | ✓ 6780 km · ✗ 400 km (RAYON) · ✗ 5980 km (RAYON) |
| 8 | `inverse-carre` D, C | m·g = G·M_T·m/r², donc g = G·M_T/r². « Calcule g à 400 km d'altitude. » | 8,66 m·s⁻². Erreurs nommées : h pour r (RAYON), 1/r (+5), r = R_T. Ensuite : 9,8 au sol, 8,7 là-haut, soit 89 % : verdict du pari |
| 9 | `flotte-pari` P | La Terre attire donc le stylo. « Il flotte dans la cabine, parce que… » | ✗ « une force vers l'extérieur l'équilibre » (+6) · « la cabine tombe en même temps que lui » · ✗ « il est trop léger pour tomber » (+16) |
| | **3. Le mouvement** | | |
| 10 | `centripete` Q | Base de Freinet : u⃗ tangent, dans le sens du mouvement ; n⃗ vers le centre. F est l'intensité. « F⃗ s'écrit… » | quatre options : ✓ F·n⃗ · ✗ −F·n⃗ (+4) · ✗ F·u⃗ (TANG) · ✗ −F·u⃗ (TANG) |
| 11 | `moteur-pari` P | Un satellite sur un cercle. On éteint son moteur. « Ensuite, le satellite… » | ✗ « ralentit, puis tombe » (TANG) · ✗ « quitte le cercle, tout droit » (+7) · « garde la même vitesse » |
| 12 | `uniforme` D, Q | Le long de u⃗ : 0 = m·dv/dt. « Donc… » | ✓ « la valeur v est constante » · ✗ « le vecteur v⃗ est constant » (+8) · ✗ « l'accélération est nulle » (+8). `apres` : mouvement circulaire uniforme |
| 13 | `masse-pari` P | Deux satellites, 100 kg et 1000 kg, sur la même orbite. La Terre attire le second dix fois plus. « Le plus lourd va… » | ✗ « plus vite » (MASSE) · « à la même vitesse » · ✗ « plus lentement » (MASSE) |
| 14 | `vitesse` D, Q | Le long de n⃗ : G·M_T·m/r² = m·v²/r. « v = ? » | ✓ √(G·M_T/r) · ✗ G·M_T/r (+9, racine oubliée) · ✗ G·M_T/r² (c'est l'accélération) |
| 15 | `altitude-pari` P | Deux satellites sur deux cercles. « Celui qui est le plus haut va… » | « plus lentement » · ✗ « à la même vitesse » (+10) · ✗ « plus vite » (+10). `apres` : chemin plus long, vitesse plus petite : deux raisons d'une période plus longue |
| 16 | `periode` C | v = 7,66·10³ m·s⁻¹, r = 6780 km. « Combien de minutes dure un tour ? » | 92,7 min. Erreurs nommées : h pour r (RAYON), 2π oublié (+9), π au lieu de 2π, secondes. Ensuite : 92,9 min observées |
| 17 | `rappel` V, pause | Sans la leçon sous les yeux : un satellite de masse m tourne autour de **Mars**, sur un cercle de rayon r. « v = ? » (un cas neuf : l'ordre de grandeur de `periode` ne donne plus la réponse) | ✓ √(G·M_Mars/r) · ✗ √(G·M_T/r) (+11) · ✗ √(G·m/r) (MASSE). **Position : 17/38, 45 %** |
| | **4. Kepler** | | |
| 18 | `kepler3` D, Q, histoire | v = 2π·r/T et v² = G·M/r. Ligne : 4π²·r²/T² = G·M/r. « T²/r³ = ? » | ✓ 4π²/(G·M) · ✗ G·M/(4π²) (K3) · ✗ G·M/(2π) (+9). `apres` : Kepler l'a tirée des observations en 1619, avant Newton : c'est sa troisième loi |
| 19 | `constante` Q | La station et la Lune tournent autour de la Terre ; Mars, autour du Soleil. « T²/r³ a la même valeur pour… » | ✓ « la Lune et la station, pas Mars » · ✗ « la Lune, la station et Mars » (+11) · ✗ « aucun : chacun a la sienne » (+11). `apres` : M est la masse de l'astre **central** |
| 20 | `ellipse` Q | Les planètes ne décrivent pas exactement des cercles mais des ellipses. « Le Soleil est… » | ✓ « à l'un des foyers » · ✗ « au centre de l'ellipse » (+12) · ✗ « sur l'ellipse » (+12). `apres` : première loi ; pour un cercle, les foyers et le centre se confondent |
| 21 | `aires-pari` P | Une ellipse, deux secteurs balayés pendant la même durée, l'un près du Soleil. « Près du Soleil, la planète va… » | « plus vite » · ✗ « à la même vitesse » (+13) · ✗ « plus lentement » (+13). `apres` : deuxième loi : des aires égales pendant des durées égales ; sur un cercle, donc, vitesse constante |
| 22 | `comparer` Q | Deux satellites du même astre : r₂ = 4·r₁. « T₂ vaut… » | ✓ 8·T₁ · ✗ 4·T₁ (K3) · ✗ 2,5·T₁ (K3, exposants échangés) |
| 23 | `droite` C | T² en fonction de r³, pour cinq satellites de la Terre : une droite de pente 9,9·10⁻¹⁴ (SI). « Calcule M_T. » | 6,0·10²⁴ kg. Erreurs nommées : 4π² oublié, π non élevé au carré, rapport inversé (+9). `apres` : on pèse un astre en chronométrant ce qui tourne autour |
| 24 | `unites` Q | h = 800 km, T = 1 h 41 min. « Dans T²/r³, on met… » | ✓ 6060 s et 7,18·10⁶ m · ✗ 6060 s et 8,00·10⁵ m (RAYON) · ✗ 101 min et 800 km (K3-U) |
| | **5. Immobile dans le ciel** | | |
| 25 | `immobile-pari` P | Une antenne fixe, sur un toit, vise toujours le même satellite. « Dans le référentiel géocentrique, ce satellite… » | ✗ « est immobile » (IMMO) · « fait un tour par jour » · ✗ « fait plusieurs tours par jour » (+14). `apres` : immobile **vu du sol**, on dit géostationnaire ; son orbite est dans le plan de l'équateur |
| 26 | `altitude-unique` Q | Deux satellites géostationnaires, de 500 kg et 5000 kg. « Ils sont… » | ✓ « à la même altitude, tous les deux » · ✗ « à deux altitudes choisies librement » (GEO) · ✗ « l'un plus bas, car plus lourd » (GEO). `apres` : T fixe r. La valeur : `bac-redige` |
| | **6. Retour à l'énigme** | | |
| 27 | `retour` Q | Hors de la station, un astronaute lâche un outil, sans élan. « L'outil… » | ✓ « reste près de la station » · ✗ « tombe droit vers la Terre » (TANG) · ✗ « s'éloigne vers l'espace » (SANS-G). `apres` : même r, même v ; sa masse n'y change rien |
| | **7. Au bac** | | |
| 28 | `bac25-geste` Q | PC 2025 N, énoncé, questions 1 et 2. « Premier geste : » | ✓ « nommer le système, le référentiel, la force » · ✗ « écrire que T²/r³ est une constante » (+15) · ✗ « calculer la vitesse avec T et l'altitude » (+15) |
| 29 | `bac25-force` Q | Question 1, figure 1 : n⃗ vers O. « F⃗ = ? » | quatre options, deux signes et deux distances : ✓ G·m_T·m_S/(R_T + h)²·n⃗ · ✗ le signe − (+4) · ✗ h² (RAYON) · ✗ les deux |
| 30 | `bac25-copie` D, Q | 2-1 et 2-2 rédigées, une raison par ligne ; puis T = 2π·(R_T + h)/v_S. « On remplace v_S : T² = ? » (2-3) | ✓ 4π²·(R_T + h)³/(G·m_T) · ✗ 4π²·(R_T + h)²/(G·m_T) (K3) · ✗ 2π·(R_T + h)²/(G·m_T) (+9) |
| 31 | `bac25-masse` C | Question 3 : « Calculer alors la valeur de la masse m_T. » | 6,02·10²⁴ kg. Erreurs nommées : h seul (RAYON), 2π non élevé au carré (+9), minutes (K3-U), 4π² oublié (+9) |
| 32 | `bac12-r` Q | PC 2012 R, énoncé ; 1-3. « r = ? » | ✓ ∛(G·M_S·T_J²/(4π²)) · ✗ √(G·M_S·T_J²/(4π²)) (K3) · ✗ √(4π²/(G·M_S·T_J²)) (K3). `apres` : 7,8·10¹¹ m |
| 33 | `bac12-v` C | 1-4 | 1,31·10⁴ m·s⁻¹. Erreurs nommées : 2π oublié, π (+9), √ oubliée. √(G·M_S/r) donne la même valeur |
| 34 | `bac12-mj` C | 2, avec Io | 1,9·10²⁷ kg. Erreurs nommées : jours (K3-U), 4π² oublié (+9), la distance Jupiter-Soleil prise pour r'. `apres` : l'astre central est maintenant Jupiter |
| 35 | `bac-redige` R | PC 2022 N, question 2 (0,75 pt) ; rappelés : r₁ = 7380 km et « T₁ ≈ 1,75 h » (question 1.3) | trois lignes à 0,25 : la loi de Kepler écrite pour les deux orbites, avec r = R_T + h ; l'expression de r₂ (ou de h₂) ; h₂ ≈ 3,6·10⁴ km. Autre chemin accepté : T₂² = 4π²·r₂³/(G·M_T) |
| | **8. Bilan** | | |
| 36 | `q1` V | Une copie : « F⃗ est centripète, le mouvement est circulaire, donc il est uniforme. » | ✓ la projection sur u⃗ manque · ✗ la valeur de v manque · ✗ rien ne manque (+8) |
| 37 | `q2` V | Une copie : « T₁²/h₁³ = T₂²/h₂³ » | ✓ h au lieu de r (RAYON) · ✗ les exposants (K3) · ✗ aucune erreur |
| 38 | `fin`, scène `end` | Ce que tu as compris, en sept lignes ; bilan et renvois piège par piège | |

Étape modèle rédigé : 30, avec une raison à chaque ligne. Aucune suite de plus de cinq étapes sans action.

## 5. Conceptions → étapes (B5)

Identifiants de `content/pc/chute-mouvements-plans/items.yaml` (préfixe `mc.physics.pc_chute_plans.`) ; « + » : ajoutées ici, sans source, **à valider par un enseignant**.

| Id | Conception | Étape qui la réfute (autres) |
|---|---|---|
| SANS-G (`orbite-sans-gravite`) | en orbite, plus de pesanteur | **`inverse-carre`** (`station-pari`, `retour`) |
| TANG (`orbite-necessite-force-tangentielle`) | il faut un moteur, une force le long du mouvement | **`moteur-pari`** (`centripete`, `retour`) |
| MASSE (`vitesse-orbitale-depend-masse-satellite`) | la vitesse dépend de la masse du satellite | **`masse-pari`** |
| K3 (`kepler3-exposants-inverses`) | T³/r², rapport retourné, proportionnalité simple | **`comparer`** (`kepler3`, `bac25-copie`, `bac12-r`) |
| K3-U (`kepler3-donnees-non-preparees`) | heures, jours, kilomètres laissés tels quels | **`unites`** (`bac25-masse`, `bac12-mj`) |
| RAYON (`kepler3-donnees-non-preparees`, partie altitude) | h prise pour r | **`rayon`** (`inverse-carre`, `periode`, `unites`, `bac25-force`, `bac25-masse`, `q2`) |
| IMMO (`geostationnaire-immobile-absolu`) | le géostationnaire est arrêté | **`immobile-pari`** (`referentiel`) |
| GEO (`geostationnaire-toute-altitude`) | toute altitude convient | **`altitude-unique`** |
| +1 | a_N = v/r, ou rapport inversé | `sav-freinet` |
| +2 | un projectile retombe toujours, ou s'échappe | **`canon-pari`** (`seconde`) |
| +3 | l'héliocentrique pour tout | `referentiel` |
| +4 | force dessinée ou écrite vers l'extérieur | `gravitation`, `centripete`, `bac25-force` |
| +5 | 1/r au lieu de 1/r² | **`inverse-carre`** |
| +6 | une force centrifuge équilibre l'attraction | **`flotte-pari`** |
| +7 | sans moteur, il part tout droit | `moteur-pari` |
| +8 | uniforme veut dire vecteur vitesse constant | **`uniforme`** (`q1`) |
| +9 | racine, carré ou 2π oubliés | `vitesse` (`periode`, `droite`, `bac25-masse`, `bac12-v`, `bac12-mj`) |
| +10 | plus haut, donc plus vite | **`altitude-pari`** |
| +11 | la constante est universelle, ou propre à chaque satellite | **`constante`** |
| +12, +13 | Soleil au centre de l'ellipse ; vitesse constante sur l'ellipse | **`ellipse`** ; **`aires-pari`** |
| +14 | géostationnaire : plus rapide que la Terre | `immobile-pari` |
| +15 | formule avant le bilan | `bac25-geste` |
| +16 | un objet léger ne tombe pas | **`flotte-pari`** |

## 6. Au bac (B6)

Aucun sujet SM n'est transcrit sur les satellites. Les quatre sujets ci-dessous sont PC (filière SPC).

| Sujet | Rôle | Vérifié |
|---|---|---|
| [PC 2025 N](https://www.alloschool.com/element/145796), exercice 4, partie 1 (3 pts) `bk-2025-n-x4` | exemple commenté : `bac25-geste` à `bac25-masse` | transcription vérifiée (trois lectures) ; valeurs recalculées ici |
| [PC 2012 R](https://www.alloschool.com/element/94455), Mécanique (5,5 pts) `bk-2012-r-x4` | complété par l'élève : `bac12-r` à `bac12-mj` | transcription vérifiée (deux passes) ; valeurs recalculées ici |
| [PC 2022 N](https://www.alloschool.com/element/136621), exercice 4, partie 2 (2,25 pts) `bk-2022-n-x4b` | question 2 : `bac-redige` ; la 1.1, gabarit 1 ; la 1.2, gabarit 5 | transcription vérifiée ; valeurs recalculées ici |
| [PC 2010 R](https://www.alloschool.com/element/57723), exercice 3, Mars et Phobos (5,5 pts) | **hors banque** ; modèle des gabarits 1 et 4 | transcription vérifiée (`_incoming/pc-2010-r.md`) ; valeurs recalculées ici |

**PC 2025 N.** « Dans le référentiel géocentrique considéré galiléen, (S) décrit une orbite circulaire autour de la Terre avec une période de révolution T. (S) se trouve à une altitude h de la
surface de la Terre (figure 1). (On note que dans la figure 1 l'échelle n'est pas respectée). » « 1. Ecrire l'expression vectorielle de la force d'attraction gravitationnelle F⃗ exercée par la Terre
sur (S) dans la base de Freinet (u⃗ ; n⃗) (figure 1). » (0,5) « 2. En appliquant la deuxième loi de Newton : » « 2-1. Montrer que le mouvement circulaire du centre d'inertie G_S autour de la Terre est
uniforme. » (0,5) « 2-2. Déterminer v_S la norme de la vitesse de G_S en fonction de G, m_T, R_T et h. » (0,75) « 2-3. Déduire la relation : T²/(R_T + h)³ = k (k étant une constante), traduisant la
troisième loi de Kepler relative au mouvement du centre d'inertie G_S autour de la Terre. » (0,75) « 3. Calculer alors la valeur de la masse m_T. » (0,5) Données : G = 6,67·10⁻¹¹
kg⁻¹.m³.s⁻² ; R_T = 6380 km ; T = 1h 52min ; h = 1336 km.

**PC 2012 R**, coquilles comprises. « On considères que le soleil et Mars sont à répartitions sphériques de masses, et on note la masse de Jupiter M_J. » (l'original arabe écrit Jupiter, pas Mars : le dire sous
la citation, comme la `note_maison` de la banque). « 1-3- S'assurer que r ≈ 7,8.10¹¹ m. » (0,75) « 1-4- Déterminer la valeur de la vitesse V de révolution de Jupiter autour du soleil. » (1) « On considère que
la lune « Io » l'un des satellites découvert par Galilée, est en mouvement circulaire uniforme à une distance r' = 4,2.10⁸ m du centre de Jupiter. La période de ce mouvement est T_I = 1,77 jours. »
« En étudiant le mouvement de Io dans un repère d'origine confondu avec le centre de Jupiter et supposé galiléen, déterminer la masse M_J de Jupiter. » (1) M_S = 2.10³⁰ kg ; T_J = 3,74.10⁸ s.

**PC 2022 N, question 2.** « Le satellite S est placé sur une autre orbite circulaire située à une altitude h₂ de la surface de la Terre. Il a alors un mouvement circulaire uniforme de période de révolution
T₂ = 24 h. En utilisant la troisième loi de Kepler, déterminer l'altitude h₂. » (0,75)

**PC 2010 R** : le document français est une **traduction de professeurs**, pas l'édition du ministère ; citer avec cette réserve. Sa relation « T_M²/R³ » porte un R majuscule ; l'original imprime r.
C'est le seul sujet qui demande g à la surface d'un astre (2-2, 1,5 pt) : `inverse-carre` et les gabarits 1 et 4 y préparent.

## 7. Exercices générés

Tolérance 2 % sur un calcul, 12 % sur une lecture. Rejet : un leurre à moins de 2 % de la réponse, r < 1,03 rayon de l'astre. Aucun tirage ne reprend les nombres de `bac-redige` (la Terre, 1000 km, 24 h). Poids R / E / P : PC 50/15/35, SM 45/15/40.

| # | id | Niveau | Tirage et réponse | PC ; SM | Leurres |
|---|---|---|---|---|---|
| 1 | `sat-force` | R, 1 | astre (M, R), h ∈ [200 ; 36 000] km : r, F ou g à l'altitude h ou au sol ; ou choix de l'expression (forme PC 2022 N, 1.1) | 1.4.2.18 ; 1.4.2.20 | RAYON, +4, +5 |
| 2 | `sat-vitesse` | R, 2 | mêmes tirages : v, puis T en h et min | 1.4.2.21 ; 1.4.2.23 | RAYON, +9, K3-U |
| 3 | `sat-comparer` | R, 2 | deux orbites du même astre, r₂/r₁ parmi 4, 9, 1/4 ou réel : T₂ ; ou T₂ donnée : r₂, puis h₂ | 1.4.2.17 ; 1.4.2.19 | K3, RAYON |
| 4 | `sat-masse` | P, 3 | une lune de T ∈ [0,3 ; 20] jours et r cohérent avec l'astre tiré : masse de l'astre, puis g à sa surface (formes PC 2012 R, 2010 R) | 1.4.2.17, 21 ; 1.4.2.19, 23 | K3-U, +9, RAYON |
| 5 | `sat-demo` | P, 2 | démonstration à trous : force, projections sur u⃗ et n⃗, uniforme, v, T²/r³ | 1.4.2.19, 20, 21 ; 1.4.2.21, 22, 23 | TANG, +4, +8, K3 |
| 6 | `sat-droite` | E, 2 | graphe T²(r³) sur quadrillage, cinq lunes d'une même planète : ce que dit la droite, lire la pente (puissances de dix des deux axes), en tirer M ; une lune plus lourde, ou une planète plus lourde | 1.4.2.16, 17 ; 1.4.2.18, 19 | K3, +9, +11 |
| 7 | `sat-jour` | P, 3 | une planète de durée de rotation T, de masse M et de rayon R donnés : altitude du satellite qui paraît immobile | 1.4.2.17 ; 1.4.2.19 | GEO, RAYON, K3, K3-U |
| 8 | `sat-idees` | R, 1 | qualitatif : référentiel, force, moteur, masse, altitude, foyer, aires, immobile vu d'où | 1.4.2.9, 15, 16, 20 ; 1.4.2.9, 17, 18, 22 | SANS-G, TANG, MASSE, IMMO, +10, +12, +13 |

**Tirages** : M et R d'un astre réel (Terre, Mars, Jupiter) ou d'un astre dit « imaginaire » ; T toujours **calculée** depuis M et r, puis arrondie à trois chiffres, jamais tirée à part.
Poids forts : `sat-masse`, `sat-demo`, `sat-comparer`. Faibles : `sat-jour`, `sat-idees`.

## 8. Contrôles, histoire, incertitudes

- **Recalculé, leçon** : (6380/6780)² = 0,886 ; 6380/6780 = 0,941 ; 400/6380 = 0,063 ; g(400 km) = 3,982·10¹⁴/(6,78·10⁶)² = 8,66 ; v = 7,66·10³ m·s⁻¹ ; T = 5558 s = 92,6 min ;
  au ras du sol, g = 9,78, v = 7,90·10³ m·s⁻¹, chute en 1 s = 4,89 m = v²/(2R) ; `comparer` : 4^(3/2) = 8, 4^(2/3) = 2,52 ; `droite` :
  4π²/(6,67·10⁻¹¹·9,9·10⁻¹⁴) = 5,98·10²⁴ ; `unites` : r = 7180 km donne T = 6058 s, soit 1 h 41 min.
- **PC 2025 N** : r³ = 4,594·10²⁰, T² = 4,516·10⁷, m_T = 6,02·10²⁴ kg ; v_S = 7,2·10³ m·s⁻¹. Leurre avec h : 3,1·10²² kg.
- **PC 2012 R** : r = 7,79·10¹¹ m ; V = 1,31·10⁴ m·s⁻¹ ; T_Io = 152 928 s ; M_J = 1,875·10²⁷ kg. En jours : 1,4·10³⁷. Sans 4π² : 4,75·10²⁵, à afficher 4,7 ou 4,8 selon l'arrondi calculé.
- **PC 2022 N** : réponse B en 1.1 ; v = 7,35·10³ m·s⁻¹ ; T₁ = 6313 s = 1,754 h ; r₂ = 4,22·10⁴ km avec T₁ = 1,754 h, 4,23·10⁴ km avec le « 1,75 h » du sujet ; h₂ = 3,6·10⁴ km dans les deux cas.
- **PC 2010 R** : r = 2,28·10¹¹ m ; V = 2,42·10⁴ m·s⁻¹ ; M_M = 6,45·10²³ kg ; g à la surface = 3,72 N·kg⁻¹.
- **Histoire** (trois places au plus) : `canon-pari`, le canon de Newton, *De mundi systemate*, publié en 1728, après sa mort [V] (<https://en.wikipedia.org/wiki/Newton%27s_cannonball>) ; la page ne
  donne aucune vitesse : le 7,9 km·s⁻¹ est notre calcul. `kepler3` : Kepler, *Astronomia nova* (1609) pour l'ellipse, *Harmonice Mundi* (1619) pour la troisième loi [V]
  (<https://en.wikipedia.org/wiki/Kepler%27s_laws_of_planetary_motion>) ; la deuxième loi sous sa forme « aires » est de 1621 selon cette page, donc **ne pas dater les trois lois de 1609**. Mohammed VI-A
  (8 novembre 2017, environ 645 km, [V] dans la bible M5) : non relu ici, donc **laissé hors de la leçon**.
- **Géostationnaire, valeurs de table** : 35 786 km, 3,07 km·s⁻¹, jour sidéral 86 164 s [S] (<https://en.wikipedia.org/wiki/Geostationary_orbit>). Avec 24 h, notre calcul donne environ 35 800 km : l'écart ne se voit pas à deux chiffres.
- **Points ouverts** : les conceptions « + » ; le niveau où la loi en valeur est vue ; PC 2010 R, exercice 3 : sujet relu sur le scan le 25 décembre, conforme au sas, **toujours absent de la banque** ; sa source
  est une traduction de professeurs, et son statut attend le propriétaire.
- **Relu sur les scans le 25 décembre** (seconde lecture) : PC 2025 N, 2022 N, 2012 R : conformes. Seul écart : le scan 2025 N imprime « Ecrire », sans accent ; la leçon cite le scan.
- **Décidé à la relecture du plan** : écrire avec le cercle déjà dessiné par `couloirs` ; l'ellipse et les aires (`ellipse`, `aires-pari`) sont des figures à étapes, sans planète animée ; à `immobile-pari`,
  l'antenne et le satellite sont deux points du même cercle qui tournent au même angle. Aucun type de scène nouveau n'est donc demandé. Une ellipse animée reste possible plus tard, si le
  propriétaire la veut.
