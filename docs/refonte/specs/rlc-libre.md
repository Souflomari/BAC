# Spec v3 : circuit RLC série, oscillations libres (`pc/rlc-serie`)

> Plan d'auteur pour la leçon pilote `/pilote/rlc-libre` (dossier de contenu `content/pc/rlc-serie/`,
> fichiers `rlc-libre-*.js`), troisième chapitre du sous-domaine « Electricité », **suite directe de
> `/pilote/dipole-rc` et `/pilote/dipole-rl`**. Priorité n° 1 de la carte
> [`10-premier-semestre.md`](../10-premier-semestre.md) §4 b1 (en classe en décembre-janvier, au
> devoir 3). Règles : [`07-regles-du-format.md`](../07-regles-du-format.md),
> [`08-kit-de-lecon.md`](../08-kit-de-lecon.md), `.claude/skills/lecon-pilote/SKILL.md` §2. Modèle de
> forme : [`dipole-rl.md`](dipole-rl.md). Fiche : bible E3 (`docs/bible/02-physique.md`, l. 800-881),
> raccords E1 (l. 641) et E2 (l. 729). Leçon minée, non portée : `content/pc/rlc-serie/` (`lesson.md`,
> `items.yaml` : onze `misconceptions`). Sujets : `docs/sujets/pc/rlc-serie.md` (huit entrées
> vérifiées, 2018 à 2025 N, PC seulement).
>
> **Format allégé** : 35 étapes, 31 questions (8 paris de prédiction, 23 questions à bonne réponse),
> 1 manipulation, 7 gabarits. **Aucune scène d'un type nouveau** : `circuit`, `couple`, `courbe`,
> `quiz`, `end` se copient des leçons RL et RC et s'adaptent (§3.4). **Tout nombre est à recalculer
> par le code** (`rlc-libre-outils.js`) ; les valeurs écrites ici sont des contrôles à la main (§9.1).
> Révisé le 2026-12-03 d'après trois relectures (§12).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

De RC : i = dq/dt, q = C·u_C, u_C est **continue**, E_e = ½·C·u_C², la décharge exponentielle, la
convention récepteur, l'équation aux dimensions. De RL : u_L = r·i + L·di/dt, **i est continu** dans
une bobine, u_L est nulle quand i est extrémal (si r est négligeable), E_m = ½·L·i², la bobine
« rend » le courant à la rupture. Le sujet 2023 §1 (bobine (b), L = 1 H) a été son exemple de bac en RL.

**Le fil : « chacun garde ce qu'il a ».** Le condensateur garde sa tension, la bobine garde son
courant. Quand le condensateur est vide, la bobine fait encore passer le courant qu'il lui a donné :
elle le recharge à l'envers. C'est le **pourquoi** de l'oscillation, et il tient en deux faits que
l'élève possède déjà. La leçon les met ensemble (`quart`), les compte en énergie (`energie-quart`),
en tire la recharge à l'envers (`demi`), puis les écrit (`ed-maille`).

### 1.2 Le nom et les capacités officielles

Chapitre « 3- Circuit RLC série » (cadres 2025, PC p. 8-9, SM p. 8-9, SVT p. 8). Annexe des contenus
(PC p. 21, `pc-pc.yaml` l. 514 ; SM p. 22, `pc-sm.yaml` l. 528), mot pour mot : « 3. Oscillations
libres dans un circuit RLC série. - décharge d'un condensateur dans une bobine. - influence de
l'amortissement- pseudo-période. - interprétation énergétique : transfert d'énergie entre le
condensateur et la bobine, effet Joule. - étude analytique dans le cas d'un amortissement faible
(résistance négligeable) - Période propre. - entretien des oscillations : * Etude expérimentale. *
Etude théorique. » TP (PC p. 26, l. 543 ; SM p. 27, l. 556) : « 3- Oscillations libres dans un circuit
RLC série », objectifs « Visualiser l'évolution de l'intensité du courant. », « Visualiser les
différents régimes d'oscillations. », « Visualiser l'influence de la résistance du circuit sur les
régimes des oscillations. » SVT : pas d'annexe (`pc-svt.yaml` l. 418) ; note l. 423 : « LE CIRCUIT
RLC SÉRIE EST AU PROGRAMME (oscillations libres et entretenues, 14 tirets, p. 8) ».

**Les identifiants sont les mêmes dans les trois filières** (`pc-pc.yaml` l. 219-232, `pc-sm.yaml`
l. 220-233, `pc-svt.yaml` l. 218-231). Libellés (PC, mot pour mot) et place dans la leçon :

| Id (PC, SM, SVT) | Libellé (PC) | Étapes |
|---|---|---|
| `1.3.3.1` | Définir et reconnaitre les régimes périodique, pseudo-périodique et apériodique. | `amorti-pari`, `regimes` |
| `1.3.3.2` | Reconnaître et représenter les courbes de variation de la tension aux bornes du condensateur en fonction du temps pour les trois régimes et les exploiter. | `decharge-pari`, `regimes`, `joule-calc` (« représenter » : limite assumée, §12) |
| `1.3.3.3` | Etablir l'équation différentielle pour la tension aux bornes du condensateur ou pour sa charge q(t) dans le cas d'un amortissement négligeable et vérifier sa solution. | `ed-maille`, `verif`, `bac-ed` |
| `1.3.3.4` | Connaître et exploiter l'expression de la charge q(t) et en déduire l'expression de l'intensité i(t) passant dans le circuit et l'exploiter. | `phase`, `i-t` |
| `1.3.3.5` | Connaître et exploiter l'expression de la période propre. | `isochrone`, `verif`, `t0-calc`, `bac-C`, `q1` |
| `1.3.3.6` | Expliquer, du point de vue énergétique, les trois régimes. | `energie-quart` (périodique), `escalier-pari`, `dEdt` (pseudo-périodique ; `apres` : apériodique), `retour-savary` ; forme de bac : 2024 N, Ex. 4, 1-1 « Expliquer de point de vue énergétique l'amortissement observé » |
| `1.3.3.7` | Connaître et exploiter les diagrammes d'énergie. | `energie-quart`, `rappel`, `periode-energie`, `escalier-pari` |
| `1.3.3.8` | Connaître et exploiter l'expression de l'énergie totale du circuit. | `energie-quart`, `dEdt`, `joule-calc`, `bac-Em`, `bac-2c`, `q2` |
| `1.3.3.9` | Etablir l'équation différentielle vérifiée par la tension aux bornes du condensateur ou par sa charge dans le cas d'amortissement. | `ed-amortie`, `bac-2b` |
| `1.3.3.10` | Connaître le rôle du dispositif d'entretien d'oscillations, qui consiste à compenser l'énergie dissipée par effet Joule dans le circuit. | `entretien-pari` |
| `1.3.3.11` | Etablir l'équation différentielle … dans le cas d'un circuit RLC entretenu par … u_G(t) = k.i(t). | `entretien-ed` |
| `1.3.3.12` | Exploiter des documents expérimentaux pour : reconnaître les tensions observées, reconnaître les régimes d'amortissement, mettre en évidence l'influence de R, de L et de C, déterminer la pseudo-période et la période propre. | `pseudo-pari`, `regimes`, `bac-C`, `bac-2a` |
| `1.3.3.13` | Proposer le schéma d'un montage expérimental permettant l'étude des oscillations libres dans un circuit RLC série. | `oscillo` (`apres` : le montage nommé), gabarit 2 (choix du schéma parmi trois) |
| `1.3.3.14` | Connaître comment brancher un oscilloscope et un système d'acquisition informatisé pour visualiser les différentes tensions. | `oscillo` |

**Écarts de libellé SVT** (sans effet sur la leçon) : 1.3.3.1 « Connaître les trois régimes
d'oscillations » (au lieu de « Définir et reconnaitre ») ; 1.3.3.4 ajoute « de la tension u_C(t) » et
« dans le cas d'un amortissement négligeable » ; 1.3.3.12 « régimes d'oscillations » (au lieu
« d'amortissement »). SM a en plus `1.3.3.15` à `1.3.3.26` (régime forcé, bible E4) : **hors de cette
leçon**.

Prérequis non testés seuls : RC, RL ; dérivée de cos(at + b) (maths). L'équation y'' + ω²y = 0 est en
maths SExp « en fin d'année » selon la bible E3 [À VÉRIFIER] : la leçon **vérifie** une solution
donnée (ce que demande 1.3.3.3), elle ne résout pas.

### 1.3 Hors cadre, qu'on n'enseigne pas

Le régime **critique** (le cadre nomme trois régimes : périodique, pseudo-périodique, apériodique ;
le mot « critique » n'y est pas) ; la valeur seuil 2√(L/C) ; la formule de la pseudo-période et le
coefficient d'amortissement (l'annexe limite l'étude analytique au « cas d'un amortissement faible
(résistance négligeable) », PC p. 21, `pc-pc.yaml` l. 514 ; SM p. 22, `pc-sm.yaml` l. 528 ; le cadre
PC 1.4.4.4, p. 11, dit « la pseudo-période est voisine de la période propre ») ; le décrément
logarithmique ; le portrait de phase ; l'analogie mécanique comme contenu (les oscillateurs mécaniques
viennent au second semestre ; §11 point 5 : rien) ; le régime forcé, la résonance (SM, E4) ; k > R + r
(oscillations qui croissent).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 35 étapes | toutes | toutes | toutes |
| Capacités | 1.3.3.1-14 | 1.3.3.1-14 (+15-26 ailleurs) | 1.3.3.1-14 |
| TP de l'annexe | l. 543 | l. 556 | pas d'annexe ; 1.3.3.13-14 sont au cadre |
| Au bac (sujets transcrits) | 2018 à 2025 N (huit) | aucun transcrit | aucun transcrit |

**Contrairement à RC et RL, la SVT n'a rien en moins ici** : entretien et équation amortie compris.
Aucune ligne « pas à ton programme » n'est prévue. **Réserve SVT** : le cadre transcrit porte
« Filière : Sciences agronomiques » [NC] (`pc-svt.yaml` l. 1 et 417) ; son emploi pour la SVT BIOF
repose sur un relais secondaire, tant qu'aucun sujet SVT RLC n'est transcrit (§9.3 point 8).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`decharge-pari`** (scène `couple`) : un condensateur chargé sous 6,0 V se décharge dans une
   bobine de résistance négligeable. L'élève sort de RC, où u_C descendait vers 0 et s'y arrêtait.
   Il parie, devant un axe u_C gradué **de 0 à 6 V seulement**. La révélation ouvre la partie négative
   de l'axe et trace u_C jusqu'à t = 0,3·T₀ : u_C passe par 0 et devient négative (≈ −1,9 V, sans
   graduation de temps). La suite est laissée à la partie 2.
2. **`savary`** (histoire, B8 ; enrichissement, non noté au bac ; tag « années 1820 », §11 point 6) :
   Félix Savary décharge une bouteille de Leyde (le condensateur de la leçon RC) dans un fil, près
   duquel il a posé de petites aiguilles d'acier. Il les retrouve **aimantées en sens opposés** les unes
   des autres. Qu'en déduit-il ? Réponse (source [S], §9.2) : le courant de la décharge a **changé de
   sens** ; la décharge oscille. Ni la distance des aiguilles ni le nombre d'inversions ne s'affichent
   (§9.3 points 1-2).

**La question qui reste ouverte : pourquoi un condensateur qui se vide se recharge-t-il à l'envers ?**

**Le retour (`retour-savary`, partie 9).** Quand le condensateur est vide, le courant est au plus
fort ; la bobine ne le laisse pas tomber d'un coup, et ce courant, qui garde son sens, charge le
condensateur à l'envers. Puis tout recommence en sens inverse : **le courant de la décharge change de
sens**, c'est ce que les aiguilles de Savary ont gardé. La résistance du fil amortit. La phrase forte :
« La bobine ne laisse pas le courant s'arrêter quand le condensateur est vide : elle le recharge à
l'envers. »

---

## 3. La chaîne des idées

1. Énigme : u_C passe sous zéro → 2. au départ i = 0, et il ne peut pas sauter (bobine) → 3. quand
u_C = 0, |i| est maximal → 4. en énergie : E_e passe tout entière en E_m ; E_t constante → 5. i garde
son sens : E_m revient en E_e, C se charge à l'envers, jusqu'à −U₀ → 6. la durée ne dépend pas de la
charge de départ → 7. la maille donne d²u_C/dt² + u_C/(LC) = 0 → 8. U₀·cos(2πt/T₀ + φ) la vérifie si
T₀ = 2π√(LC) (ce qui confirme 6) → 9. q(t), puis i(t) = dq/dt → (pause et rappel) → 10. E_e a pour
période T₀/2 → 11. une résistance freine : pseudo-périodique ; la pseudo-période est voisine de T₀ ;
grande, apériodique → 12. l'équation amortie → 13. E_t baisse en escalier : dE_t/dt = −(R + r)·i² ;
l'apériodique en énergie → 14. l'énergie dissipée se lit entre deux maxima de u_C → 15. l'entretien :
u_G = k·i, k = R + r, on retrouve l'équation du LC → 16. la mesure et le montage → 17. retour → 18. le bac.

### 3.1 La figure-clé : le circuit, u_C(t) et i(t) au même instant (scène `couple`)

Valeurs de la leçon : **U₀ = 6,0 V, C = 10 µF, L = 0,10 H** ; bobine de résistance négligeable, puis
r = 10 Ω et R = 10 Ω (R + r = 20 Ω). D'où √(LC) = 1,0 ms, **T₀ = 2π ms ≈ 6,3 ms**, I_m = 60 mA,
E_t = 180 µJ (§11 point 1). En parties 1 et 2, l'**axe des temps n'est pas gradué** (on regarde
l'ordre des événements ; il serait sinon la réponse de `isochrone` et de `t0-calc`) ; il est gradué en
ms à partir de `phase`.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `decharge-pari` | K bascule en (2) ; au `reveal`, l'axe u_C s'ouvre sous 0 et u_C se trace jusqu'à 0,3·T₀ |
| 2 | `quart` | le curseur va de 0 à T₀/4 ; au `reveal`, i(t) se trace (`ic:1`), les lignes de champ montent |
| 3 | `energie-quart` | curseur ramené à 0, barres E_e et E_m (`bar:1`, E_t cachée) ; au `reveal`, le curseur va à T₀/4, les barres s'échangent, E_t paraît, constante |
| 4 | `demi` | au `reveal`, le curseur va de T₀/4 à T₀/2, le point u_C = −6,0 V et sa lecture |
| 5 | `isochrone` | l'axe u_C s'étend à ±12 V ; au `reveal`, la courbe fantôme 12 V (`gh:1`), mêmes passages par 0 |
| 6 | `phase` | l'axe des temps se gradue (ms) ; au `reveal`, la forme 6,0·cos(2πt/T₀) en légende |
| 7 | `i-t` | `ic:0` (i caché) ; au `reveal`, i(t) entière et I_m = 60 mA |
| 8 | `rappel` | repère vertical à T₀/2, `ic:0`, `bar:0` ; au `reveal`, `bar:1` et `ic:1` |

**Ses trois paris** : `decharge-pari` (u_C s'arrête-t-elle à 0 ?), `quart` (le courant est-il nul
quand le condensateur est vide ?), `isochrone` (le condensateur chargé plus fort se vide-t-il plus
lentement ?).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | L'échange | Échange | 4 |
| 3 | L'équation et T₀ | Équation | 3 |
| 4 | La solution | Solution | 4 |
| 5 | Une bobine réelle | Bobine réelle | 4 |
| 6 | L'énergie perdue | Énergie | 3 |
| 7 | L'entretien | Entretien | 2 |
| 8 | Mesurer | Mesurer | 1 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Au bac | Au bac | 7 |
| 11 | Bilan | Bilan | 3 |

**35 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q**
question (une `ok`, indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation.
**Le rappel est la 13ᵉ étape sur 35 (37 %)**, précédé de la pause (texte « mi-parcours »). A7 : les
seules étapes sans action sont `retour-savary`, `bac-ed` et `fin`, jamais deux de suite.

### 3.3 Conventions et signes (tenues partout)

Relevé des sujets : 2021 N fig. 3, flèche i en haut vers la droite, flèche u_C vers le haut ; 2024 N
fig. 1, flèche u_C vers le haut, bobine « (L,r) » ; 2020 N fig. 3 et 5, flèche i, ni K ni u_L, G dans la
branche basse ; 2023 N fig. 3, flèche i, **flèche u_C non décrite** (§9.3 point 4).

**La convention de la leçon** : celle de RC. Armature du haut A, q = q_A, i entre par A, **u_C fléchée
à l'opposé de i**, d'où **i = dq/dt = C·du_C/dt**. Toutes les tensions en convention récepteur le long
de i : à la décharge (K en 2), u_C + u_R + u_L = 0. Juste après la bascule, q décroît : **i est
négatif** (la flèche de convention ne change pas ; le sens réel est dessiné à part, comme dans `couple`
de RC). Les textes disent « le courant le plus fort » ou « |i| maximal » pour ne pas mêler signe et
intensité. Entretien : G en série, **u_G fléchée dans le sens de i** (générateur), u_G = k·i, d'où
u_C + (R + r)·i + L·di/dt = k·i.

Notations des sujets, tenues dans la leçon : u_C (aussi u_c) ; **U₀ pour l'amplitude de u_C** (2022 N,
2.1.3 « U₀ la valeur maximale » ; 2025 N), Q_m et I_m pour q et i (2021 N, 2020 N III-2) ; E_e, E_m,
**E_t** (2019, 2020, 2022, 2024 ; E_T en 2025) ; l'énergie dissipée s'écrit ΔE (2022 N, 2.2.2),
E_j = |ΔE_t| (2024 N, 1-4) ou |E_th| (2025 N, 2-4), et les trois écritures paraissent (`joule-calc`,
`bac-2c`, gabarit 5) ; « pseudo-période » (cadre ; les sujets écrivent « pseudopériode »).

### 3.4 Les scènes : réutilisées, adaptées, nouvelles

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `circuit` | `dipole-rl-scenes-a.js` (boucle, K à deux positions, bobine, lignes de champ) + le condensateur et ses charges de `dipole-rc-scenes-a.js` | **adaptée** | jeux `rlc` (E, K, C, R, bobine ; `rn` : bobine (L) seule), `entretien` (G en série, flèche u_G), `oscillo` (Y₁ aux bornes de C ; Y₂ posée au `reveal`), **`savary`** (copie du jeu `leyde` de RC : la bouteille, le fil, des aiguilles **sans distance cotée** ; `rv:1` marque des pôles N/S de sens opposés d'une aiguille à l'autre, sans nombre d'inversions affirmé ; dessin illustratif) |
| `couple` | `dipole-rl-scenes-d.js` (le circuit en haut, deux courbes dessous, un seul instant `t`) | **adaptée** (§11 point 2) | courbe du haut u_C(t), du bas i(t) (le rouge reste à i) ; lois sinusoïde ou amortie (`amo` : R + r) ; **charges des armatures ∝ q** (de RC) **et lignes de champ ∝ \|i\|** (de RL) dans le même circuit ; `suit` : les courbes ne se tracent que jusqu'au curseur ; `tg` : axe des temps gradué ou non ; `umin` : borne basse de l'axe u_C (0 avant `decharge-pari`, puis −6, puis −12 à `isochrone`) ; `gh` : courbe fantôme U₀ × 2 ; **`bar`** : barres E_e, E_m et, à part, **E_t (`bt`)**, dans la zone des lectures (dessin repris de `barres`, `transformations-non-totales-scenes-c.js`) |
| `courbe` | `dipole-rl-scenes-b.js` | **adaptée** | jeux `regimes` (u_C(t) ; curseurs R, L, C, `ctl:'rlc'` ; **crans de R + r recalculés à partir de √(L/C)** à chaque mouvement de L ou C, garde-fou dans `rlc-libre-outils.js` (§3.5) ; nom du régime affiché ; fantôme LC `gh` ; `ent` : oscillations entretenues ; `et` : trace E_t(t) en encart ; `lect` : lectures posées), `energies` (E_e(t), E_m(t), E_t(t), paramètres `ee`, `em`, `et`, `amo`), `bac23` (figure 4 du sujet 2023 : coin d'étalonnage « 5V / 0,5 ms »), `bac25` (figure 3 du sujet 2025 : double flèche « 7·10⁻⁵ s », pointillé 7 V, t_A, t_B) |
| `quiz`, `end` | `dipole-rl-scenes-c.js` | **telles quelles** | contenus seulement |
| `droite` | RL | non utilisée | |

**Aucune scène nouvelle.** Pas de scène « pendule » (§11 point 5). L'échange d'énergie entre
condensateur et bobine se montre par les barres de `couple` et par le jeu `energies` de `courbe`.
Outils : copier ceux de RL dans `rlc-libre-outils.js` (comme RL l'a fait).

### 3.5 Le garde-fou des régimes (`regimes`, gabarits)

Avec Z = √(L/C), le curseur R ne propose que : **R + r ∈ {0,1·Z ; 0,2·Z}** (pseudo-périodique,
amortissement faible : T et T₀ à moins de 0,5 %, « T ≈ T₀ » reste vrai à l'écran) et **R + r ∈
{4·Z ; 5·Z}** (apériodique). Jamais entre 0,2·Z et 4·Z : ni régime critique (hors cadre), ni
pseudo-périodique fort où T s'éloignerait visiblement de T₀. Quand L ou C bouge, les crans se
recalculent et la valeur en Ω s'affiche. Avec les valeurs de la leçon (Z = 100 Ω, r = 10 Ω) :
R ∈ {0 ; 10 ; 390 ; 490} Ω.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre,
valeurs affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît
qu'**après** ; les trois options (✓ juste ; ✗ leurre → conception du §6). Les trois options d'une
question ont toujours la même forme ; une justification va dans `fb`, l'indice ou `apres`, jamais dans
une seule option. Les capacités sont entre parenthèses.

### Partie 0 · Ce qu'il faut savoir (scène `circuit`, jeu `rlc`, K ouvert)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis RL) · `ctl:'saut'` | « Ce qu'il faut savoir » ; « Le montage de la leçon » / sous-titre sans valeur ; K ouvert, aucune flèche. Texte : bobine de résistance négligeable, i varie. | flèche u_L et la relation u_L = L·di/dt ; « au sommet de i(t), di/dt = 0 » | « À l'instant où i est maximal, u_L vaut… » ✓ 0 · ✗ L·I_max (rl.+1) · ✗ −L·I_max (rl.+1) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `decharge-pari` · P (1.3.3.2) · `couple` | « L'énigme » ; « Le condensateur se vide dans la bobine » / « C = 10 µF · L = 0,10 H · résistance négligeable » ; u_C(0) = 6,0 V affiché ; **axe u_C gradué de 0 à 6 V** (`umin:0`), **axe t non gradué**, aucune courbe (`uc:0`), i caché (`ic:0`). Avant : rien (début). | K bascule ; l'axe s'ouvre jusqu'à −6 V ; u_C se trace jusqu'à 0,3·T₀ (≈ −1,9 V), « la suite plus loin » | « u_C descend vers 0 et s'y arrête, comme en RC » (I-9) · « u_C passe par 0 et devient négative » · « u_C reste à 6 V : la bobine bloque le courant » (rl.B-2) |
| 3 `savary` · P · enrichissement · tag « années 1820 » · `circuit` jeu `savary` | « Une bouteille, un fil, des aiguilles » ; bouteille de Leyde, fil, aiguilles sans pôle marqué (`rv:0`). Texte : Savary retrouve ces aiguilles aimantées en sens opposés. Avant : la courbe tronquée de `decharge-pari`. | `rv:1` : pôles opposés d'une aiguille à l'autre ; texte : Savary conclut que le courant de la décharge a changé de sens : la décharge oscille | « Il en déduit… » « deux décharges distinctes, une dans chaque sens » (I-9) · « le courant de la décharge a changé de sens » · « les aiguilles étaient aimantées avant l'expérience » (+21) |

### Partie 2 · L'échange (scène `couple`, axe t non gradué, i sans graduation)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `quart` · P (1.3.3.6) | entièrement rédigée au §5.1 | | |
| 5 `energie-quart` · Q (1.3.3.7, 1.3.3.8) | « L'échange » ; même titre ; **curseur ramené à t = 0**, `bar:1` : barre E_e pleine « 180 µJ », barre E_m vide ; **barre E_t cachée** (`bt:0`). Texte : E_e = ½·C·u_C², E_m = ½·L·i², résistance négligeable. Avant : le `reveal` de `quart` (u_C = 0, \|i\| maximal). | curseur 0 → T₀/4 : E_e se vide, E_m se remplit ; `bt:1` : E_t reste à 180 µJ ; lecture « E_m = 180 µJ » | « À l'instant où u_C = 0, E_m vaut… » ✓ 180 µJ · ✗ 90 µJ (+4) · ✗ 0 µJ (I-2) |
| 6 `demi` · Q (1.3.3.2) | même scène ; curseur à T₀/4 ; u_C et i tracés **jusqu'au curseur** (`suit:1`) : u_C = 0, \|i\| maximal ; barres : E_m pleine ; aucune lecture au-delà du curseur. Avant : le `reveal` de `energie-quart`. | le curseur va à T₀/2 ; u_C atteint −6,0 V, i revient à 0, E_m repasse en E_e ; lecture « −6,0 V » ; `apres` : « E_m est revenue en E_e, et le courant a gardé son sens : C est chargé à l'envers. » | « À l'instant où le courant s'annule de nouveau, u_C vaut… » ✓ −6,0 V · ✗ +6,0 V (+7) · ✗ 0,0 V (+3) |
| 7 `isochrone` · P (1.3.3.5) | « Et si on charge plus ? » / « C = 10 µF · L = 0,10 H » ; axe u_C étendu à ±12 V, **axe t toujours non gradué**, u_C(t) tracée sur deux allers-retours ; fantôme caché (`gh:0`) ; aucune formule de durée n'a encore paru. Texte : le condensateur, chargé sous 6,0 V, met une certaine durée à se vider (u_C = 0). | `gh:1` : la courbe 12 V passe par 0 aux mêmes instants ; repères communs ; « la formule le confirmera » | « Chargé sous 12 V, il se vide… » « plus lentement : il y a deux fois plus à vider » (+2) · « au même instant » · « plus vite : la tension pousse plus fort » (+2) |

### Partie 3 · L'équation et T₀ (scène `circuit` jeu `rlc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `ed-maille` · D puis Q (1.3.3.3) · K en (2), flèches i, u_C, u_L | « L'équation et T₀ » ; « La décharge dans la bobine » / sans valeur. Lignes : u_C + u_L = 0 (r : la maille, pas de générateur) ; u_L = L·di/dt (r : résistance négligeable) ; i = C·du_C/dt (r : convention, leçon RC). La question reste cachée tant que les lignes ne sont pas toutes montrées. Avant : le fantôme de `isochrone`. | `apres.tex` : la forme en q, d²q/dt² + q/(LC) = 0 | « L'équation vérifiée par u_C ? » ✓ d²u_C/dt² + (1/(LC))·u_C = 0 · ✗ d²u_C/dt² − (1/(LC))·u_C = 0 (S-1) · ✗ du_C/dt + (1/(LC))·u_C = 0 (I-9) |
| 9 `verif` · D puis Q (1.3.3.3, 1.3.3.5) | même scène. Lignes : on essaie u_C = U₀·cos(2πt/T₀ + φ), **U₀ et φ inconnus** ; du_C/dt = −(2π/T₀)·U₀·sin(2πt/T₀ + φ) (r : (cos u)′ = −u′·sin u). **Aucun T₀ chiffré, aucune courbe à l'écran.** | `apres.tex` : −(2π/T₀)²·u_C + u_C/(LC) = 0 à tout instant, donc (2π/T₀)² = 1/(LC) : T₀ = 2π√(LC) ([[periodepropre\|période propre]]) ; « ni U₀ ni φ : comme la courbe 12 V » | « d²u_C/dt² = ? » ✓ −(2π/T₀)²·u_C · ✗ +(2π/T₀)²·u_C (S-1) · ✗ −(2π/T₀)·u_C (+10) |
| 10 `t0-calc` · Q (1.3.3.5) | même scène, sous-titre « C = 10 µF · L = 0,10 H ». Avant : la formule T₀ = 2π√(LC) (`apres` de `verif`). Aucun axe des temps n'a été gradué : aucune durée lue. | `apres` : « 2π·√(0,10 × 10 × 10⁻⁶) = 2π·√(10⁻⁶) = 2π ms » | « T₀ = ? » ✓ 6,3 × 10⁻³ s · ✗ 6,3 × 10² s (+1) · ✗ 6,3 s (rl.+9) |

### Partie 4 · La solution (scène `couple`, axe t gradué ; puis `courbe`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `phase` · Q (1.3.3.4) | « La solution » ; « u_C(t) » / « T₀ = 6,3 ms » ; **axe t gradué** (ms, première fois) ; u_C tracée, maximum à t = 0, lecture u_C(0) = 6,0 V ; texte : u_C = U₀·cos(2πt/T₀ + φ), U₀ et φ à trouver (de `verif`). | la forme 6,0·cos(2πt/T₀) en légende | « U₀ et φ ? » ✓ U₀ = 6,0 V et φ = 0 · ✗ U₀ = 6,0 V et φ = π/2 (I-10) · ✗ U₀ = 12 V et φ = 0 (+8) |
| 12 `i-t` · D puis Q (1.3.3.4) | même scène, **i caché** (`ic:0`). Lignes : q = C·u_C = C·U₀·cos(2πt/T₀) ; i = dq/dt (r : définition). | `ic:1` : i(t) se trace ; `apres` : I_m = (2π/T₀)·C·U₀ = 60 mA (**pas de phrase de quadrature** : elle va dans `fin`) | « i(t) = ? » ✓ −(2π/T₀)·C·U₀·sin(2πt/T₀) · ✗ +(2π/T₀)·C·U₀·sin(2πt/T₀) (S-1) · ✗ −C·U₀·sin(2πt/T₀) (+9) |
| 13 `rappel` · V (pause, A8) | texte : « mi-parcours : une pause, puis un rappel ». u_C tracée, repère vertical à T₀/2, lecture u_C = −6,0 V, **i caché** (`ic:0`), **barres cachées** (`bar:0`). Avant : i(t) au `reveal` de `i-t`, recaché ; l'étape demande un fait des parties 2 (`energie-quart`, `demi`), pas une lecture. | `bar:1` (E_e pleine, E_m vide), `ic:1` | « À cet instant, E_m vaut… » ✓ 0 µJ · ✗ 180 µJ (I-7) · ✗ 90 µJ (+4) |
| 14 `periode-energie` · Q (1.3.3.7) · `courbe` jeu `energies` | entièrement rédigée au §5.3 | | |

### Partie 5 · Une bobine réelle (scène `courbe`, jeu `regimes`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 15 `amorti-pari` · P (1.3.3.1, 1.3.3.2) | partie « Une bobine réelle » ; titre « Avec une résistance » / « r = 10 Ω · R = 10 Ω · C = 10 µF · L = 0,10 H » ; axes, **aucune courbe** (`curve:0`) ; la sinusoïde idéale non plus ; le mot « amortissement » n'est pas écrit. Avant : `periode-energie`. | `curve:1` : oscillations d'amplitude décroissante ; noms « amortissement », « pseudo-périodique » | « u_C(t) : » « la même sinusoïde : sans générateur, R ne reçoit rien » (I-6) · « des oscillations dont l'amplitude diminue » · « des oscillations plus amples : R nourrit le va-et-vient » (I-1) |
| 16 `pseudo-pari` · P (1.3.3.12) | « Pseudo-période et période propre » / « R + r = 20 Ω » ; u_C(t) amortie de `amorti-pari`, axe en ms ; **ni la pseudo-période mesurée ni le fantôme LC** (`gh:0`, `lect:0`). Avant : T₀ = 6,3 ms (connue depuis `t0-calc`). Aucun curseur n'a encore été bougé. | `gh:1` : la sinusoïde LC en pointillés, les maxima presque confondus ; lecture « T ≈ 6,3 ms ≈ T₀ » ; `apres` (`fort`) : « Pour un amortissement faible, R ne change presque pas le rythme : elle freine. » ; « Au bac : “la pseudopériode est égale à la période propre” (2020 N, Ex. IV, II-3). » ; note *pour aller plus loin* : « mesuré : T = 6,31 ms, T₀ = 6,28 ms » (calculé par les outils) | « La pseudo-période T, comparée à T₀ : » « voisine de T₀ : au bac on prend T ≈ T₀ » · « nettement plus longue : R freine, donc ralentit » (I-5) · « plus courte : plus R est grande, plus ça oscille vite » (I-3) |
| 17 `regimes` · M (1.3.3.1, 1.3.3.12) · `ctl:'rlc'` | curseurs R (crans du §3.5 : R ∈ {0 ; 10 ; 390 ; 490} Ω aux valeurs de la leçon), L, C ; nom du régime affiché ; `need` : chaque curseur bougé. Avant : `pseudo-pari`. | `fort` : « R freine : un peu, les oscillations s'éteignent ; beaucoup, il n'y en a plus. » | (manipulation) |
| 18 `ed-amortie` · D puis Q (1.3.3.9) · scène `circuit` jeu `rlc`, R posé | « L'équation amortie ». Lignes : u_C + u_R + u_L = 0 ; u_R = R·i ; u_L = r·i + L·di/dt ; i = C·du_C/dt. | `apres` : la forme en q, d²q/dt² + ((R + r)/L)·dq/dt + q/(LC) = 0 ; « on l'établit, on ne la résout pas » | « L'équation en u_C ? » ✓ d²u_C/dt² + ((R + r)/L)·du_C/dt + u_C/(LC) = 0 · ✗ d²u_C/dt² + (R/L)·du_C/dt + u_C/(LC) = 0 (+11) · ✗ d²u_C/dt² + (R + r)·C·du_C/dt + u_C/(LC) = 0 (+22) |

### Partie 6 · L'énergie perdue (scène `courbe`, jeu `energies`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `escalier-pari` · P (1.3.3.6, 1.3.3.7) | « L'énergie perdue » ; « E_e et E_m » / « R + r = 20 Ω » ; E_e(t) et E_m(t) tracées (`ee:1, em:1`), **E_t cachée** (`et:0`). Avant : l'équation amortie. | `et:1` : E_t en escalier, plate où i = 0, raide où \|i\| est maximal ; la chaleur cumulée en barre | « E_t baisse le plus vite quand… » « u_C est extrémale » (+12) · « \|i\| est maximal » · « tout le temps au même rythme » (+12) |
| 20 `dEdt` · D puis Q (1.3.3.6, 1.3.3.8) | entièrement rédigée au §5.2 | | |
| 21 `joule-calc` · Q (1.3.3.8, 1.3.3.2) · jeu `regimes` | « L'énergie dissipée » / « C = 10 µF · R + r = 20 Ω » ; u_C(t) amortie ; deux lectures posées : u_C(0) = 6,0 V, u_C(T) = 3,2 V (maximum suivant). Texte : à un maximum de u_C, i = C·du_C/dt = 0. Avant : `dEdt`. | `apres` : E_t(0) = 180 µJ, E_t(T) = 51 µJ ; « Les sujets la notent ΔE, E_j = \|ΔE_t\| ou \|E_th\|. » | « Énergie dissipée entre 0 et T ? » ✓ 1,3 × 10⁻⁴ J · ✗ 3,9 × 10⁻⁵ J (+13) · ✗ 2,6 × 10⁻⁴ J (+14) |

### Partie 7 · L'entretien

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `entretien-pari` · P (1.3.3.10) · `courbe` jeu `regimes` | « L'entretien » / « R + r = 20 Ω · un générateur G en série » ; la courbe amortie de la leçon. Texte : on veut des oscillations qui durent. Avant : `joule-calc`. | `ent:1` : la courbe repart avec une amplitude constante de 6,0 V ; `gh:1` : la sinusoïde LC en pointillés et le repère T₀ commun (**G ne fixe pas le rythme**) ; `et:1` : la trace E_t ne baisse plus (**G rend l'énergie dissipée**) | « G doit… » « imposer au circuit sa propre fréquence » (I-8) · « rendre à chaque instant l'énergie dissipée » · « charger le condensateur plus fort au départ » (+15) |
| 23 `entretien-ed` · D puis Q (1.3.3.11) · `circuit` jeu `entretien` | « u_G = k·i » ; flèches i, u_C, u_R, u_L, u_G. Lignes : u_C + (R + r)·i + L·di/dt = k·i ; i = C·du_C/dt. **La troisième ligne est cachée.** | `apres.tex` : d²u_C/dt² + ((R + r − k)/L)·du_C/dt + u_C/(LC) = 0 ; avec k = R + r, d²u_C/dt² + u_C/(LC) = 0 : période T₀ ; « k = 20 Ω » (forme 2020 III-1 : k₀ en SI) | « Le coefficient de du_C/dt ? » ✓ (R + r − k)/L · ✗ (R + r + k)/L (S-1) · ✗ (R + r)/L (+16) |

### Partie 8 · Mesurer

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `oscillo` · Q (1.3.3.13, 1.3.3.14) · `circuit` jeu `oscillo` | « Mesurer » / « voie Y₁ aux bornes de C » ; le montage complet dessiné, Y₂ non branchée (`osc:1`). | Y₂ aux bornes de R ; `apres` : « i = u_R/R. Le montage : un générateur charge C (K en 1) ; K en 2 relie C à la bobine (L, r) et à R en série. » | « Pour voir l'allure de i, Y₂ va aux bornes… » ✓ du conducteur ohmique · ✗ de la bobine (rl.B-7) · ✗ du condensateur (+17) |

### Partie 9 · Retour à l'énigme

25 `retour-savary` · `circuit` jeu `savary`, `rv:1` · texte du §2 (retour), sans action ; `fort` cité au §2 ;
aucun mécanisme de distance.

### Partie 10 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `bac` · Q · `courbe` jeu `bac23` | « Au bac » ; « Sujet 2023 N, Ex. 3, §2 » ; la figure 4 (coin d'étalonnage, sans période marquée) ; texte de 2-1 cité. | vignette `circuit` (`rn:1`), flèches posées | « Premier geste ? » ✓ écrire la maille avec les flèches du schéma · ✗ écrire u_C = U₀·cos(2πt/T₀) et la dériver (rl.+10) · ✗ lire T₀ sur la figure 4 (+18). Indices : (rl.+10) « Établir, c'est partir des lois du circuit ; la solution se vérifie après. » ; (+18) « T₀ sert à 2-2-1 ; 2-1 demande l'équation. » |
| 27 `bac-ed` · D commenté | lignes du §7 ; barème 0,25 cité | | (sans action) |
| 28 `bac-C` · Q (1.3.3.5, 1.3.3.12) · `bac23` | 2-2-1 cité ; figure 4, coin « 5V / 0,5 ms » ; L = 1 H (§1) ; « On prend π² = 10 ». **Aucune double flèche de période.** | flèche sur 4 divisions « T₀ = 2,0 ms » ; `apres` : la rédaction | « C = ? » ✓ 1,0 × 10⁻⁷ F · ✗ 2,5 × 10⁻⁸ F (+15b) · ✗ 6,3 × 10⁻⁹ F (+14b) |
| 29 `bac-Em` · Q (1.3.3.8) · `bac23` | 2-2-2 cité ; trait vertical à t = 1,8 ms ; lecture u_C = 8,1 V posée ; C = 0,1 µF (`bac-C`). | E_t, E_e, E_m chiffrées | « E_m à t = 1,8 ms ? » ✓ 1,7 × 10⁻⁶ J · ✗ 3,3 × 10⁻⁶ J (+23) · ✗ 5,0 × 10⁻⁶ J (+19) |
| 30 `bac-2a` · Q (1.3.3.12) · `bac25` | « Sujet 2025 N, Ex. 3, Partie 2 » ; 2-2-1 cité ; figure 3 imprimée (double flèche « 7·10⁻⁵ s » sur **une** division). | flèche « T » sur 4 divisions | « Pseudo-période ? » ✓ 2,8 × 10⁻⁴ s · ✗ 7,0 × 10⁻⁵ s (+14b) · ✗ 1,4 × 10⁻⁴ s (+15b) |
| 31 `bac-2b` · D puis Q (1.3.3.9, 1.3.3.8) · `bac25` | 2-3 cité. Lignes : E_T = ½·C₀·u_C² + ½·L·i² ; dE_T/dt = i·(u_C + L·di/dt). | `apres` : dE_T/dt = −r·i² | « La ligne suivante ? » ✓ u_C + L·di/dt = −r·i · ✗ u_C + L·di/dt = 0 (+11) · ✗ u_C + L·di/dt = r·i (S-1) |
| 32 `bac-2c` · Q (1.3.3.8) · `bac25` | 2-4 cité (« \|E_th\| ») ; lectures U₀ = 10 V (t = 0) et 7 V (t_A), C₀ = 1 µF (Partie 1). | `apres` : « i = 0 aux deux instants, donc E_T = ½·C₀·u_C² ; \|E_th\| = 2,6 × 10⁻⁵ J. Ailleurs : ΔE (2022), E_j = \|ΔE_t\| (2024). » | « \|E_th\| = ? » ✓ ½·C₀·U₀² − ½·C₀·u_A² · ✗ ½·C₀·(U₀ − u_A)² (+13) · ✗ ½·C₀·U₀² − ½·C₀·u_A² − ½·L·I_m² (+20). Indices : (+13) « L'énergie suit le carré : fais l'écart des énergies, pas des tensions. » ; (+20) « Aux maxima de u_C, i = 0 : que vaut ½·L·i² ? » |

### Partie 11 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 33 `q1` · V · copie fautive | « Une copie : T₀ = 2π√((R + r)·C). Son erreur ? » Rien à l'écran que la copie. | | ✓ R n'est pas dans T₀ : T₀ = 2π√(LC) · ✗ il fallait 2π√(L/C) (+1) · ✗ aucune : R freine, donc elle entre dans T₀ (I-4) |
| 34 `q2` · V · copie fautive | « Une copie : “Entre deux maxima successifs de u_C, 8,0 V puis 5,0 V, avec C = 10 µF : énergie dissipée = ½·C·(8,0 − 5,0)² = 45 µJ.” Son erreur ? » | `apres` : ½·C·(8,0² − 5,0²) = 1,95 × 10⁻⁴ J | ✓ il faut l'écart des énergies, ½·C·(8,0² − 5,0²) · ✗ aucune : l'énergie suit l'écart des tensions (+13) · ✗ il manque ½·L·i² aux deux maxima (+20) |
| 35 `fin` · `end` | six lignes : chacun garde ce qu'il a (u_C, i) ; i = 0 quand u_C est extrémale (quadrature) ; T₀ = 2π√(LC), ni U₀ ni R ; E_t = ½·C·u_C² + ½·L·i², constante sans résistance, E_e de période T₀/2 ; dE_t/dt = −(R + r)·i², trois régimes ; entretien k = R + r. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `quart` · pari de prédiction, figure-clé (étape 4)

- **Partie** : L'échange. **Scène** `couple`, `set: { K: 2, t: 0, uc: 1, suit: 1, ic: 0, ch: 1, lig: 0, tg: 0, umin: -6, bar: 0 }`.
  Titre « Le condensateur se vide dans la bobine » ; sous-titre « C = 10 µF · L = 0,10 H · résistance
  négligeable ». Charges pleines sur les armatures, aucune ligne de champ, u_C tracée jusqu'au curseur
  (un point à 6,0 V), **i entièrement caché** (flèche réelle, courbe, axe). Axe des temps sans graduation.
- **Texte** : « À t = 0, le condensateur porte toute sa charge et le courant est nul. Le courant ne peut
  pas sauter : c'est la bobine, tu l'as vu avec le dipôle RL. »
- **Question** (`BET`) : « À l'instant où u_C atteint 0, le condensateur est vide. Le courant, à cet
  instant… »
  1. « est nul : plus rien ne pousse les charges » · fb : « C'est ce qui se passait en RC, sans bobine.
     Ici la bobine maintient le courant : il est au plus fort quand le condensateur est vide. »
  2. « est le plus fort depuis le départ » · fb : « Dans la boucle, u_L = −u_C. À u_C = 0, u_L = 0, donc
     di/dt = 0 comme dans « Ce qu'il faut savoir » : le courant cesse de grandir, c'est son maximum. »
  3. « change de sens, en même temps que u_C » · fb : « u_C change de signe, mais le courant est continu.
     Il garde son sens : c'est lui qui va charger le condensateur à l'envers. »
- **Indice** : sans objet (pari sans `ok`).
- **Révélation** : `seq` t : 0 → T₀/4 (1 600 ms) ; les charges fondent, les lignes de champ montent à
  quatre ; `ic` 0 → 1 : la flèche du sens réel (opposée à la flèche de convention, i < 0) et la courbe
  i(t) se tracent jusqu'au curseur ; un repère « u_C = 0 », l'étiquette « \|i\| maximal » et la ligne
  « u_L = −u_C = 0 : di/dt = 0 » paraissent à la fin du mouvement, jamais avant (une étiquette ne
  précède pas ce qu'elle nomme).
- **Après** (`fort`) : « Condensateur vide, courant au plus fort : la bobine a pris le relais. »
- Conceptions : (1) +3 ; (3) +7. Le prérequis `sav-test` sert ici (fb 2 et révélation) ; le fait revient
  dans `demi` (6) et `retour-savary` (25).

### 5.2 `dEdt` · dérivation avec une ligne choisie (étape 20)

- **Partie** : L'énergie perdue. **Scène** `courbe`, jeu `energies`, `set: { amo: 20, ee: 1, em: 1, et: 1 }` :
  l'escalier de E_t est déjà là (révélé par `escalier-pari`). Il dit que la dérivée est négative ; les
  trois options le sont aussi, la figure ne tranche donc pas. Sous-titre « R + r = 20 Ω ».
- **Texte** : « L'escalier dit que E_t baisse quand le courant passe. Calcule de combien, à chaque
  instant. »
- **`deriv`** :
  1. E_t = ½·C·u_C² + ½·L·i² · r : « l'énergie totale »
  2. dE_t/dt = C·u_C·du_C/dt + L·i·di/dt · r : « la dérivée de u², c'est 2u·u′ »
  3. dE_t/dt = i·(u_C + L·di/dt) · r : « C·du_C/dt = i »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 3ᵉ ligne ; **la maille n'est pas rappelée**) :
  « Avec l'équation de la maille du circuit amorti, dE_t/dt = … »
  1. ✓ « −(R + r)·i² » · fb : « Oui : la maille donne u_C + L·di/dt = −(R + r)·i. La dérivée est
     négative dès que i ≠ 0 : c'est la puissance perdue par effet Joule. »
  2. ✗ « −R·i² » · fb : « Tu as écrit la maille sans la résistance de la bobine. r est dans la maille
     comme R. » · indice : « Reprends la maille de `ed-amortie` : u_R = R·i, mais u_L = r·i + L·di/dt. »
  3. ✗ « −(R + r)·i » · fb : « Tu as remplacé la parenthèse, mais oublié le i qui la multiplie. » ·
     indice : « La ligne 3 est i·( … ) : multiplie −(R + r)·i par i. »
- **Après** : `tex` dE_t/dt = −(R + r)·i² ≤ 0 ; `html` : « Les marches plates : i = 0. Si R + r est
  grande, l'effet Joule dissipe l'énergie avant que la bobine ait pu recharger le condensateur à
  l'envers : c'est le régime apériodique, sans oscillation. »
- Conceptions : (2) +11 ; (3) +25. Capacités 1.3.3.6 (pseudo-périodique et apériodique), 1.3.3.8.

### 5.3 `periode-energie` · question, le piège T₀/2 (étape 14)

- **Partie** : La solution (circuit idéal, avant toute résistance). **Scène** `courbe`, jeu `energies`,
  `set: { amo: 0, ee: 0, em: 0, et: 0 }` : axes seuls, t de 0 à 10 ms gradué tous les 1 ms, E de 0 à
  200 µJ ; **aucune courbe, aucun repère T₀**. Titre « E_e au cours du temps » ; sous-titre
  « C = 10 µF · L = 0,10 H · résistance négligeable ». Avant : les barres du `reveal` de `rappel` ;
  aucune courbe d'énergie n'a encore paru dans la leçon.
- **Texte** : « Le circuit n'a pas de résistance : T₀ = 6,3 ms. L'énergie électrique vaut
  E_e = ½·C·u_C². »
- **Question** (Q) : « Deux maxima successifs de E_e sont séparés de… »
  1. ✓ « T₀/2, soit 3,1 ms » · fb : « Oui. u_C = 6 V et u_C = −6 V donnent la même énergie, car u_C est au
     carré : E_e est maximale deux fois par période. »
  2. ✗ « T₀, soit 6,3 ms » · fb : « T₀ sépare deux maxima de u_C. Mais à T₀/2, u_C = −6 V, et ½·C·(−6)²
     vaut ½·C·6². » · indice : « Calcule E_e à t = 0, puis à t = T₀/2, où u_C = −6,0 V. »
  3. ✗ « T₀/4, soit 1,6 ms » · fb : « T₀/4 sépare un maximum de E_e d'un maximum de E_m : le condensateur
     est vide à cet instant. » · indice : « À t = T₀/4, u_C = 0 : que vaut E_e ? »
- **Révélation** : `ee` 0 → 1 (900 ms), puis `em` 0 → 1 (900 ms) ; une double flèche entre les maxima
  de E_e à 0 et 3,1 ms, étiquetée « T₀/2 » à la fin.
- **Après** (`fort`) : « Une période lue sur un graphe d'énergie se double avant d'écrire T₀. »
- Conceptions : (2) B-T2 (piège de la fiche bible) ; (3) +24. Capacité 1.3.3.7.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/rlc-serie/items.yaml` (I-, préfixe `mc.physics.rlc_serie.`) ; bible E3 (B-) ;
registre RL (`rl.`, `spec-dipole-rl.mjs`) ; signes (S-) ; ajoutées ici (+), avec leur raison.
**Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| I-1 | la résistance crée ou entretient les oscillations | items ; bible | `amorti-pari` |
| I-2 | l'énergie est consommée, elle ne s'échange pas | items ; bible | `energie-quart` |
| I-3 | plus R est grande, plus ça oscille vite | items ; bible | `pseudo-pari` |
| I-4 | T₀ dépend de R (2π√(RC)) | items ; bible | `q1` |
| I-5 | **reformulée** (§9.3 point 10) : R change nettement le rythme, la pseudo-période s'éloigne de T₀ (absorbe l'ancienne +5) | items ; bible ; cadre PC 1.4.4.4 « voisine » | `pseudo-pari` |
| I-6 | le cas amorti a la même solution sinusoïdale | items | `amorti-pari` |
| I-7 | condensateur et bobine stockent ensemble (maxima simultanés) | items | `rappel` |
| I-8 | l'entretien impose une fréquence (régime forcé) | items ; bible | `entretien-pari` |
| I-9 | le circuit se décharge comme un RC (une seule descente, premier ordre) | items ; bible | `decharge-pari`, `savary`, `ed-maille` |
| I-10 | la phase initiale mal déterminée | items | `phase` |
| I-11 | « sans solution, rien de calculable » | items | **pas de leurre** : `joule-calc` le contredit par l'exemple ; gabarit 5 (§11 point 9) |
| B-T2 | T₀ lue entre deux maxima d'un graphe d'énergie | bible (piège de copie) | `periode-energie` |
| rl.B-2 | la bobine bloque le courant | RL | `decharge-pari` |
| rl.+1 | u_L proportionnelle à i | RL | `sav-test` |
| rl.+9 | préfixes non convertis (µF lu comme F) | RL | `t0-calc` ; gabarits 1 et 5 |
| rl.+10 | « établir l'équation » en dérivant la solution | RL | `bac` |
| rl.B-7 | u_L prise pour l'image de i | RL | `oscillo` |
| S-1 | un signe perdu (maille, dérivée, u_G) | §3.3 | `ed-maille`, `verif`, `i-t`, `entretien-ed`, `bac-2b` |
| +1 | T₀ = 2π√(L/C) | leurre naturel de 1.3.3.5 | `t0-calc`, `q1` |
| +2 | la durée dépend de la charge initiale (« plus à vider » ou « pousse plus fort ») | transfert intuitif | `isochrone` |
| +3 | condensateur vide ⇒ courant nul | transfert de RC | `quart`, `demi` |
| +4 | une partie de l'énergie se perd dans l'échange (cas idéal) | ajoutée | `energie-quart`, `rappel` |
| +6 | T₀ formée comme τ = RC (T₀ = LC) | ajoutée | gabarit 1 seulement |
| +7 | le courant change de sens quand u_C change de signe | ajoutée : u_C et i confondus | `quart`, `demi` |
| +8 | l'amplitude lue de crête à crête | lecture | `phase` |
| +9 | dérivée de cos(at) : facteur a oublié | maths | `i-t` |
| +10 | le carré oublié : facteur 2π/T₀ au lieu de (2π/T₀)² | calcul | `verif` |
| +11 | r ou R oubliée dans la maille (héritage RL B-4) | RL | `ed-amortie`, `dEdt`, `bac-2b` |
| +12 | l'énergie se perd au rythme régulier, ou quand le condensateur est chargé | ajoutée | `escalier-pari` |
| +13 | l'énergie dissipée calculée sur l'écart des tensions, ½·C·(ΔU)² | bac 2022, 2024, 2025 | `joule-calc`, `bac-2c`, `q2` |
| +14 | le ½ oublié ; +14b l'étalon de l'axe lu comme une période | bac 2023, 2025 (`rlc-serie.md`) | `joule-calc` ; `bac-C`, `bac-2a` |
| +15 | entretenir = plus d'énergie au départ ; +15b la demi-période lue pour la période | ajoutée ; lecture | `entretien-pari` ; `bac-C`, `bac-2a` |
| +16 | **reformulée** : u_G (donc k) oubliée en passant à l'équation en u_C | ajoutée (l'ancien « k = 1/(R + r) » n'avait pas de source) | `entretien-ed` |
| +17 | u_C image de i | ajoutée | `oscillo` |
| +18 | au bac, commencer par la figure | ajoutée | `bac` |
| +19 | E_t pris pour E_m à un instant quelconque | ajoutée | `bac-Em` |
| +20 | E_m comptée à un instant où i = 0 | ajoutée | `bac-2c`, `q2` |
| +21 | l'effet des aiguilles est un artefact (aimantées d'avance) | pari d'histoire | `savary` |
| +22 | (R + r)·C au lieu de (R + r)/L (groupement de RC) | ajoutée | `ed-amortie` |
| +23 | E_e prise pour E_m | ajoutée (réétiquetage de l'ancien I-7 de `bac-Em`) | `bac-Em` |
| +24 | un maximum de E_m pris pour un maximum de E_e | ajoutée (réétiquetage) | `periode-energie` |
| +25 | dE_t/dt : le facteur i oublié | ajoutée | `dEdt` |

**Un leurre principal par pari** : `decharge-pari` I-9, `savary` I-9, `quart` +3, `isochrone` +2,
`amorti-pari` I-6, `pseudo-pari` I-5, `escalier-pari` +12, `entretien-pari` I-8. Toutes les
conceptions de la fiche bible (I-1, I-2, I-3, I-4, I-5 reformulée, I-8, I-9, B-T2) et dix des onze de
`items.yaml` ont un leurre ; I-11 n'en a pas. L'ancienne +5 est absorbée dans I-5.

---

## 7. Au bac (B6)

**L'exemple commenté** : bac PC 2023, session normale (NS 28F), Exercice 3, §2 « Circuit oscillant LC »,
questions 2-1 (0,25), 2-2-1 (0,5), 2-2-2 (0,75), barème imprimé, total 1,5 pt (`docs/sujets/pc/rlc-serie.md`,
statut vérifié, figure 4 mesurée au pixel). La bobine (b) est celle du §1, que l'élève a traité en RL
(L = 1 H, résistance négligeable) ; E₀ non chiffré ; figure 4 : 1 div = 5 V et 0,5 ms, u_C(0) = +10 V,
T₀ = 4 div = 2,0 ms.

- `bac` : le premier geste (question à bonne réponse, §4).
- `bac-ed` (D commenté) : u_C + u_L = 0 (la maille, pas de générateur) ; u_L = L·di/dt (bobine (b) :
  résistance négligeable) ; i = C·du_C/dt ; L·C·d²u_C/dt² + u_C = 0 ; d²u_C/dt² + (1/(LC))·u_C = 0.
- `bac-C` : T₀ = 4 × 0,5 ms = 2,0 ms ; C = T₀²/(4π²L) = (2 × 10⁻³)²/(40 × 1) = 1,0 × 10⁻⁷ F. `apres` : la
  formule littérale avant le nombre (consigne des sujets, reprise par RC et RL).
- `bac-Em` : u_C(1,8 ms) = 10·cos(1,8π) = 8,1 V ; E_t = ½·C·U₀² = 5,0 × 10⁻⁶ J ; E_e = 3,3 × 10⁻⁶ J ;
  E_m = E_t − E_e = 1,7 × 10⁻⁶ J.

**Le second exemple, que l'élève complète** : bac PC 2025, session normale (NS28F), Exercice 3,
Partie 2 « Décharge d'un condensateur dans un dipôle RL », questions 2-2-1, 2-3, 2-4 (0,5 pt chacune,
barème imprimé ; même fichier, statut vérifié, 3ᵉ passe). Données : U₀ = 10 V, C₀ = 1 µF (« Vérifier
que C₀ = 1 µF », Partie 1, `rc-charge.md`), maximum en t_A au pointillé 7 V, 1 div = 7·10⁻⁵ s. L'élève
choisit deux lignes de la copie (`bac-2b`, `bac-2c`) et fait une lecture (`bac-2a`). `dEdt` n'annonce
plus ce sujet : `bac-2b` reste un transfert (r seule, notation E_T).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Autres sujets vérifiés gardés pour les
gabarits : 2018 N (k = 5 SI → r), 2019 N (choix de courbe, T₀, L, E_t, E_m1), 2020 N II-III (régime, C,
« la pseudopériode est égale à la période propre » II-3, k₀ = 100, I_m, T₀, φ = π/2, E_t, E_e1), 2021 N
(T₀ = 21 ms, L ≈ 0,92 H), 2022 N (choix (C₁), ΔE), 2024 N (1-1 explication énergétique, E_j = |ΔE_t| ;
u_C(t₂) hors trait, **non utilisé** en valeur). Les sujets SM et SVT 2026 cités par la bible ne sont pas
transcrits : ils ne servent pas.

---

## 8. Les exercices générés (`components/pilote/exercices/rlc-libre.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Capacités : mêmes ids pour `pc-pc`, `pc-sm`, `pc-svt`** ; aucun gabarit
filtré par filière. **Tirage** : L ∈ {10 mH … 1 H}, C ∈ {0,1 µF … 50 µF} (valeurs des sujets : 0,1 ;
1 ; 2,5 ; 12 ; 50 µF), U₀ ∈ {4 … 12 V} ; régimes selon le garde-fou du §3.5 (pseudo-périodique
**seulement si (R + r) ≤ 0,2·√(L/C)**, apériodique seulement si (R + r) ≥ 4·√(L/C), jamais entre les
deux). Une fois sur deux, « On prend π² = 10 », comme les sujets 2019 à 2023. **Rejet** : un leurre à
2 % de la réponse, coïncidences de chiffres comprises.

**Niveaux du cadre** (`docs/bible/00-reussir-le-bac.md` §4, l. 136-138) : **R** ressources (restituer,
appliquer une relation), **E** démarche expérimentale (choisir un montage, un branchement, exploiter un
document), **P** problème (enchaîner plusieurs parties). **Poids de tirage par filière**, pour suivre
le mélange du cadre : PC R 50 / E 15 / P 35 ; SM 45 / 15 / 40 ; SVT 60 / 15 / 25 (le poids d'un niveau se
répartit également entre ses gabarits).

| # | id | Niveau | Tirage | Capacités | Erreurs attendues |
|---|---|---|---|---|---|
| 1 | `rlc-periode` | R | L, C → T₀ ; ou T₀ lue (étalon tiré) et L → C | 1.3.3.5, 1.3.3.12 | √(L/C) (+1) ; LC (+6) ; carré oublié (+10) ; étalon pris pour T (+14b) ; préfixes (rl.+9) |
| 2 | `rlc-montage` | E | **le schéma du montage parmi trois** (générateur de charge, K à deux positions, C, bobine (L, r), R ; leurres : K à une position, R absent, C en parallèle de la bobine pendant la charge) ; trois courbes (R tirées) à attribuer ; la courbe d'une bobine de r négligeable parmi trois (forme 2019 et 2022) ; branchement de Y₂ | 1.3.3.1, 1.3.3.2, 1.3.3.12, 1.3.3.13, 1.3.3.14 | I-9 ; I-3 ; I-6 ; U₀ faux ; u_L ou u_C image de i (rl.B-7, +17) |
| 3 | `rlc-equation` | R | LC, RLC ou entretenu ; inconnue u_C ou q ; ligne à choisir | 1.3.3.3, 1.3.3.9, 1.3.3.11 | S-1 ; +11 ; I-9 (premier ordre) ; +22 ; +16 |
| 4 | `rlc-solution` | R | u_C ou q = A·cos(2πt/T₀ + φ), φ ∈ {0 ; π ; ±π/2} (2020 : φ = π/2 pour i) ; U₀, φ, I_m, i(t) | 1.3.3.3, 1.3.3.4, 1.3.3.5 | I-10 ; +8 ; +9 ; S-1 |
| 5 | `rlc-energie` | P | **enchaîné** : T₀ lue sur un graphe d'énergie → L ou C → E_t → énergie dissipée entre deux extrema de u_C (i = 0), notée ΔE, E_j ou \|E_th\| au tirage ; ou l'explication énergétique d'un régime (forme 2024 1-1, apériodique compris) | 1.3.3.6, 1.3.3.7, 1.3.3.8 | I-7 ; I-2 ; I-11 ; +13 ; +14 ; B-T2 ; +19 ; +20 ; +23 |
| 6 | `rlc-entretien` | P | forme 2018 (k → r) ou 2020 (R, r → k₀) ; équation ; période des oscillations entretenues | 1.3.3.10, 1.3.3.11 | +11 (k = R) ; +16 ; S-1 (signe de u_G) ; I-8 (période imposée) ; I-5 |
| 7 | `rlc-probleme` | P | **forme 2020 N, II puis III** : régime reconnu sur un document → T ≈ T₀ (« on considère la pseudo-période égale à la période propre ») → C → E_t → k₀ pour l'entretien | 1.3.3.1, 1.3.3.5, 1.3.3.8, 1.3.3.11, 1.3.3.12 | +14b ; +15b ; +1 ; +13 ; +11 ; I-5 |

Toutes les capacités 1.3.3.1 à 1.3.3.14 ont au moins un gabarit (B7), et la leçon enseigne chacune
(1.3.3.13 dans l'`apres` de `oscillo`). Renvois de `fin` : décharge comme RC, montage → 2 ; T₀ → 1 ;
signes et r oubliée → 3, 6 ; phase et i(t) → 4 ; énergie et T₀/2 → 5 ; entretien → 6 ; sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

√(LC) = √(10⁻⁶) = 1,000 ms ; T₀ = 6,283 ms ; T₀/2 = 3,14 ms ; T₀/4 = 1,57 ms. I_m = U₀·√(C/L) = 6 × 0,01 =
60 mA = (2π/T₀)·C·U₀. E_t = ½ × 10⁻⁵ × 36 = 180 µJ = ½ × 0,1 × 0,06². u_C(0,3·T₀) = 6·cos(0,6π) = −1,85 V.
Leurres de `t0-calc` : 2π√(L/C) = 628 (6,3 × 10² s) ; µF lu comme F, 2π√(0,10 × 10) = 6,28 s (6,3 s) ;
`energie-quart` 90 µJ, 0 µJ ; `rappel` 180 µJ, 90 µJ (réponse 0). Amorti (R + r = 20 Ω = 0,2·Z) :
λ = (R + r)/(2L) = 100 s⁻¹ ; ω = √(10⁶ − 10⁴) = 995,0 rad·s⁻¹ ; T = 6,315 ms (+0,50 %), affiché « 6,3 ms » ;
cran R + r = 10 Ω : T = 6,291 ms (+0,13 %) ; u_C(T) = 6·e^{−0,6315} = 3,19 V (extrema exactement en
ωt = nπ quand i(0) = 0) ; E_t(T) = 50,9 µJ ; dissipée 129 µJ → 1,3 × 10⁻⁴ J (avec 3,2 V lu : 128,8 µJ,
même arrondi) ; leurres ½·C·(6 − 3,2)² = 3,9 × 10⁻⁵ J, 2,6 × 10⁻⁴ J. Seuil (hors cadre, jamais
affiché) : R + r = 2√(L/C) = 200 Ω ; apériodiques de la leçon : R + r = 400 et 500 Ω. Entretien :
k = 20 Ω. `q2` : ½ × 10⁻⁵ × (64 − 25) = 1,95 × 10⁻⁴ J, la copie 4,5 × 10⁻⁵ J. 2023 : C = 4 × 10⁻⁶/40 =
1,0 × 10⁻⁷ F ; leurres (1,0 ms) 2,5 × 10⁻⁸ F, (0,5 ms) 6,25 × 10⁻⁹ F ; u_C(1,8 ms) = 10·cos(0,2π) =
8,09 V ; E_e = 3,27 × 10⁻⁶ J ; E_m = 1,73 × 10⁻⁶ J. 2025 : T = 2,8 × 10⁻⁴ s ; |E_th| = ½ × 10⁻⁶ ×
(100 − 49) = 2,55 × 10⁻⁵ J (affiché 2,6 × 10⁻⁵ J) ; leurres 4,5 × 10⁻⁶ J, 5,1 × 10⁻⁵ J. Aucun leurre ne
coïncide avec une réponse.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `savary`, `retour-savary` (enrichissement) | **Affiché** : Savary, dans les années 1820, décharge une bouteille de Leyde dans un fil près duquel sont posées de petites aiguilles d'acier ; il les trouve aimantées en sens opposés et en déduit que la décharge oscille. **Non affiché** (§11 point 6) : la boucle d'environ 2 m, les distances, « jusqu'à trois » inversions, l'année 1827 | [Princeton, Joseph Henry Project, page sur Savary](https://commons.princeton.edu/josephhenry/wp-json/wp/v2/pages/3212) (lu le 2026-12-03) ; [Wikipédia, LC circuit, History](https://en.wikipedia.org/wiki/LC_circuit) (réf. Savary, *Annales de chimie et de physique* 34, 1827, p. 5-37 ; Blanchard, *Bell System Technical Journal* 20, 1941) | [S] : source primaire non lue |
| 2. fiche de mot `periodepropre` (sans pari) | Thomson (Kelvin), 1853, « On Transient Electric Currents » : la décharge d'une bouteille de Leyde dans une bobine doit osciller, et il en donne la fréquence | [Encyclopædia Britannica 1911, « Electricity »](https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Electricity) ; Wikipédia, LC circuit | [S] |
| 3. aucune dans le fil | Feddersen photographie l'étincelle dans un miroir tournant et voit les oscillations | Wikipédia (LC circuit : 1857 ; biographie : 1859) ; Rood, *American Journal of Science* (premier mémoire 1858) | [S], **année à vérifier** : non affiché |

[V] (source primaire lue) : aucun. Henry (1842) refait l'expérience de Savary [S, Wikipédia] : non
utilisé (Henry a déjà sa place en RL).

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Savary** : la date (expérience 1826 selon Blanchard, publication 1827) : affiché « années 1820 » ;
   le texte de 1827 n'a pas été lu ; les valeurs (2 m, trois inversions) sont celles de Princeton,
   non affichées.
2. **Pourquoi l'aimantation dépend de la distance** (saturation des aiguilles, demi-oscillations
   successives) : aucune source lue ne l'explique. Ni le pari ni le retour ne s'en servent ; ils disent
   seulement « le courant a changé de sens ».
3. **Feddersen** : 1857, 1858 ou 1859 selon les sources ; hors du fil.
4. **Le sens de la flèche u_C** dans la figure 3 de 2023 et le **sens de u_G** dans les figures 2018 et
   2020 : non décrits dans les transcriptions ; relire les scans avant de les dessiner.
5. **L'axe des figures `bac23` et `bac25`** : la lecture de l'étalon exige les traits principaux
   (divisions) ; §11 point 3.
6. **y'' + ω²y = 0 en maths** : placement en fin d'année (bible E3) non confirmé ; la leçon n'en a pas
   besoin.
7. **Le pendule** comme analogie : non utilisé (§11 point 5).
8. **Les sujets 2026** (SM N : u_g = 60·i ; SVT N et R : E_e, E_m, E_t) cités par la bible : non
   transcrits ; ils confirmeraient que l'entretien et les graphes d'énergie tombent aussi en SM et SVT,
   et lèveraient la réserve SVT du §1.4.
9. **Oscilloscope : masse commune et signe** (Y₂ peut afficher −u_R selon le point de masse) : le cadre
   1.3.3.14 ne le précise pas et aucun sujet transcrit n'en parle (recherche dans `rlc-serie.md` :
   rien). Non affiché ; à vérifier dans les scans.
10. **I-5** : la bible écrit « la pseudo-période vaut exactement T₀ », mais ajoute que les sujets
    prennent l'égalité ; le cadre dit « voisine » (PC 1.4.4.4, p. 11) et 2020 N II-3 impose « égale ».
    La leçon ne rejette donc pas l'égalité : elle confronte le contraire (« R change nettement le
    rythme »). La fiche bible range d'ailleurs « exactement T₀ » parmi les conceptions erronées avec
    cette même nuance (`docs/bible/02-physique.md`, E3) : rien à y reformuler.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **Valeurs** : L = 0,10 H, C = 10 µF, U₀ = 6,0 V (T₀ = 2π ms, I_m = 60 mA, E_t = 180 µJ), une bobine
   **autre** que celle de RL (0,30 H, 10 Ω), parce que T₀ = 2π ms montre le 2π et que 180 µJ se lit
   sur les deux barres. Alternative : garder la bobine de RL (T₀ ≈ 11,9 ms avec 12 µF, nombres moins
   ronds).
2. **`couple` adaptée** : charges et lignes de champ ensemble, barres d'énergie dans la zone des
   lectures, courbes qui suivent le curseur, axe des temps non gradué en partie 2. Copie adaptée ou
   type nouveau ?
3. **Figures de bac** : traits principaux seulement (sans sous-quadrillage), pour que l'étalon se lise.
4. **Le régime critique** : non nommé, curseur à crans qui l'évite. D'accord ?
5. **Le pendule** : une phrase dans `energie-quart` (« comme un pendule passe de la hauteur à la
   vitesse »), marquée enrichissement, ou rien ?
6. **L'énigme historique** : Savary ([S], secondaire savante) plutôt que Feddersen (année incertaine).
7. **Notation** : E_t (quatre sujets) plutôt que E_T (2025) ; « pseudo-période » (cadre).
8. **Route et fichiers** : `/pilote/rlc-libre`, fichiers `rlc-libre-*.js`, contenu `content/pc/rlc-serie/`
   (le RLC forcé SM, E4, prendra `/pilote/rlc-force`).
9. **I-11** (« sans solution, rien de calculable ») sans leurre propre dans la leçon : le laisser aux
   gabarits 5, ou ajouter une 36ᵉ étape ?
10. **La pseudo-période mesurée (6,31 ms)** affichée au `reveal` de `pseudo-pari` comme une mesure, sans
    formule : d'accord, ou n'afficher que « T ≈ T₀ » ?

## 11. Décisions prises le 2026-12-03 (par délégation du propriétaire)

1. Valeurs : L = 0,10 H, C = 10 µF, U₀ = 6,0 V. Oui.
2. `couple` : copie adaptée, pas un type nouveau.
3. Figures de bac : les traits principaux seulement, parce que la lecture en a besoin ; nulle part ailleurs.
4. Régime critique : non nommé, le cadre ne l'a pas.
5. Pendule : rien.
6. Savary : oui, sans année précise (« dans les années 1820 ») et sans le détail non expliqué de la distance ; Feddersen et Kelvin restent hors du fil.
7. Notation E_t ; « pseudo-période ».
8. Route `/pilote/rlc-libre`.
9. I-11 : laissée au gabarit 5, pas de 36ᵉ étape.
10. La pseudo-période mesurée s'affiche à la révélation comme une mesure, calculée dans les outils, à côté de T₀.

---

## 12. Critiques traitées (2026-12-03)

Trois relectures : pédagogie, fidélité au cadre, Gemini (sans sortie : le script `gemini-plan.mjs`
n'existe pas sur le chemin demandé, rien à traiter).

**Ce qui a changé.**
- **Ordre** : `energie-quart` passe avant `demi` ; `isochrone` passe en partie 2, avant `ed-maille`,
  axe non gradué, posé sur la durée de vidange (la formule confirme ensuite) ; `periode-energie` passe
  en partie 4, dans le circuit idéal, avant toute courbe d'énergie ; `pseudo-pari` passe **avant**
  `regimes`. Le rappel reste 13ᵉ sur 35.
- **Pseudo-période** (pédagogie bloquant + fidélité) : la bonne option devient « voisine de T₀ : au bac
  on prend T ≈ T₀ » ; I-5 est reformulée en « R change nettement le rythme » (absorbe +5) ; I-3
  devient le second leurre ; la mesure 6,31 / 6,28 ms passe en note « pour aller plus loin » (l'écran
  affiche « T ≈ 6,3 ms », ce qui tient aussi §11 point 10). Crans de R limités par le garde-fou du
  §3.5 (R + r ≤ 0,2·Z ou ≥ 4·Z, recalculés quand L ou C bougent).
- **Paris qui donnaient leur réponse** : axe u_C de 0 à 6 V avant `decharge-pari` ; barre E_t cachée et
  « à l'instant où u_C = 0 » dans `energie-quart` ; partie 5 renommée « Une bobine réelle », « s'amortit »
  retiré de `savary` ; `verif` essaie U₀·cos(2πt/T₀ + φ) et fait choisir la dérivée seconde ; `i-t` sans
  phrase de quadrature (passée dans `fin`) ; `rappel` porte sur E_m à T₀/2 (fait des parties 2) ;
  `entretien-ed` cache la troisième ligne et fait choisir le coefficient ; `dEdt` ne cite plus la maille
  et a trois options négatives.
- **Savary** : « années 1820 », pari sur ce que Savary déduit d'aiguilles aimantées en sens opposés,
  aucune distance ni nombre d'inversions, retour réduit à « le courant a changé de sens », marqué
  enrichissement.
- **Formes d'options** : `sav-test`, `bac-2c` nues (justifications en `fb`, indice, `apres`) ; `bac`
  devient une Q ; `t0-calc` remplace LC par 6,3 s (rl.+9) ; `demi` −6 / +6 / 0 V.
- **B5** : étiquettes corrigées (+4 pour 90 µJ, +10 pour le facteur oublié, +23 pour E_e prise pour E_m,
  +24, +25 ; I-7 confrontée par `rappel` ; I-1 par `amorti-pari` ; I-3 par `pseudo-pari`) ; `q2`
  devient une copie fautive sur l'énergie dissipée (+13, +20).
- **Entretien** : la révélation montre le repère T₀ commun et la trace E_t plate.
- **Cadre** : apériodique expliqué en énergie (`apres` de `dEdt`, 2024 N 1-1 cité) ; 1.3.3.13 enseigné
  (`apres` de `oscillo`) et testé (gabarit 2, choix du schéma) ; gabarits étiquetés R / E / P avec les
  poids de chaque filière et un gabarit « problème » (n° 7, forme 2020 N II-III) ; frontière du §1.3
  justifiée par l'annexe ; « huit entrées » ; réserve SVT [NC] au §1.4 ; notations U₀, ΔE / E_j / |E_th|.
- **Discussions suivies** : `quart` ne dit plus « il grandit pendant que u_C baisse » et cite `sav-test`
  dans le retour ; le leurre sans source « k = 1/(R + r) » est remplacé par un leurre de signe.

**Ce que je n'ai pas suivi, et pourquoi.**
- **Troisième option proposée pour `savary`** (« le + et le − se sont inversés dans la bouteille ») :
  elle est vraie (la bouteille se recharge à l'envers), donc ne peut pas servir de leurre ; remplacée
  par « les aiguilles étaient aimantées avant » (+21).
- **`fort` de `regimes`** : les deux relectures proposent « pour un amortissement faible, R ne change
  presque pas le rythme ». Placé dans `regimes`, il précéderait et donnerait la réponse de
  `pseudo-pari` ; il est donc l'`apres` de `pseudo-pari`, et `regimes` reçoit un `fort` sur le freinage.
- **Faire de l'allongement de T l'objet du pari** (pédagogie, variante) : non, le cadre dit « voisine »
  et le bac pose l'égalité ; on ne fait pas apprendre un écart que l'examen ignore.
- **Masse commune et signe de Y₂** : aucun sujet transcrit ne le demande ; mis en §9.3 point 9, non
  affiché.
- **Second choix de ligne B6 sur 2-2-1 ou 2-4** : 2-2-1 est une lecture (déjà `bac-2a`) et 2-4 est déjà
  `bac-2c` ; `bac-2b` reste, et `dEdt` n'annonce plus le sujet, pour que ce soit un transfert.
- **« Représenter » les courbes (1.3.3.2)** : le format n'a pas de tracé libre ; limite assumée, couverte
  par le choix d'allure (gabarit 2).
- **§10 et §11** : non modifiés (registre des décisions). La note « pour aller plus loin » de
  `pseudo-pari` affiche toujours la mesure à côté de T₀, ce qui reste conforme à §11 point 10.
