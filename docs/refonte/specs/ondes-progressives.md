# Spec v3 : les ondes mécaniques progressives (`pc/ondes-mecaniques-progressives`)

> Plan d'auteur pour la leçon pilote `/pilote/ondes-progressives` (dossier de contenu
> `content/pc/ondes-mecaniques-progressives/`, fichiers `ondes-progressives-*.js`). Ligne 10 du lot 6 de
> [`FILE-ANTIGRAVITY.md`](../../revue-externe/FILE-ANTIGRAVITY.md). Premier chapitre de l'année en physique
> (« sept.-oct. (devoir 1) », [`10-premier-semestre.md`](../10-premier-semestre.md) l. 186 [SEC]) : chapitre déjà
> passé en classe, la leçon sert à la révision. Règles : [`07-regles-du-format.md`](../07-regles-du-format.md),
> [`08-kit-de-lecon.md`](../08-kit-de-lecon.md), `.claude/skills/lecon-pilote/SKILL.md` §2 et §5. Modèles de forme :
> [`lois-de-newton.md`](lois-de-newton.md), [`limites-continuite.md`](limites-continuite.md). Fiche : bible O1
> (`docs/bible/02-physique.md`, l. 208-300). Leçon minée, non portée : `content/pc/ondes-mecaniques-progressives/`
> (`lesson.md`, `items.yaml` : treize `misconceptions`, `bank.yaml`, `spec-scene-corde.md`). Sujets :
> `docs/sujets/pc/ondes-mecaniques-progressives.md` (2018 N, 2024 N, 2022 N, vérifiés), les questions 2 et 5 du QCM de
> 2020 N (`ondes-mecaniques-periodiques.md` l. 168-197), et le sas `docs/sujets/_incoming/` (2024 R, 2022 R, 2021 R,
> 2017 N, 2015 R, 2011 R ; §7, §9.3).
>
> **Le chapitre est coupé** : cette leçon fait les ondes progressives (une perturbation unique) ; les ondes
> périodiques, la longueur d'onde, la diffraction et la dispersion sont la leçon suivante, dont le §1.5 donne le
> squelette.
>
> **Format allégé** : 32 étapes, 29 actions (10 paris de prédiction, 13 questions à bonne réponse, 5 « Vérifie »,
> 1 manipulation ; 3 étapes sans action), 6 gabarits.
>
> **DÉCISION À PRENDRE : une scène d'un type nouveau, `corde`** (§3.4, §10 point 1). Aucune leçon en ligne ne
> dessine une corde, un ressort ou une perturbation qui avance. La scène `corde-photo-film` de l'ancienne leçon
> existe (`web/src/lib/scene2d/corde.ts`, `corde-rendu.ts`), mais dans l'autre moteur : sa géométrie et ses gestes se
> reprennent, pas son code. Les autres scènes se copient : `courbe` (de `rlc-libre-scenes-b.js`, adaptée en écran
> d'oscilloscope), `quiz` et `end` (de `rlc-libre-scenes-c.js`). Variante sans scène nouvelle au §3.4.
>
> **Tout nombre est à recalculer par le code** (`ondes-progressives-outils.js`). Les valeurs écrites ici sont des
> contrôles faits à la main, avec leur calcul (§9.1).
>
> **Révisé le 2026-12-10** d'après deux critiques (pédagogie, fidélité au cadre) : ce qui a changé et ce qui n'a
> pas été suivi est au §12.

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

Du collège et du tronc commun (bible O1, prérequis) : la vitesse moyenne d = v·t et les conversions (cm, km, ms,
µs) ; l'écriture scientifique ; la lecture d'un oscillogramme en divisions [À VÉRIFIER : niveau exact, bible] ; le son
a besoin d'un milieu [À VÉRIFIER, bible]. De maths : le graphe de t ↦ f(t − 2) est celui de f décalé vers la droite
[À VÉRIFIER : la classe où la translation est vue, bible]. La leçon teste ce dernier point en tête (`sav-test`), parce
que y_M(t) = y_S(t − τ) en dépend.

**Le fil : « ce qui voyage, c'est le geste, pas la corde ».** Un ruban noué sur la corde monte et redescend sur
place quand la bosse passe (énigme). Ce qui avance est une perturbation, à une vitesse que seul le milieu fixe
(`ou-pari`, `ample-pari`, `colladon-pari`). Un point plus loin refait le même geste, plus tard de τ = d/v
(`premier-pari`) : son film est celui de la source décalé vers la droite (`film-pari`), et la photo de la corde est
le geste retourné (`photo-pari`). Tout le reste (oscillogrammes, écho, bac) en découle.

### 1.2 Le nom et les capacités officielles

Chapitre « 1- Ondes mécaniques progressives » (cadres 2025 : PC p. 5, `pc-pc.yaml` l. 88-97 ; SM p. 5, `pc-sm.yaml`
l. 89-98 ; SVT p. 5, `pc-svt.yaml` l. 91-100). Annexe des contenus, mot pour mot (PC p. 20, `pc-pc.yaml` l. 507 ; SM
p. 21, `pc-sm.yaml` l. 521) : « 1.1. Définition d'une onde mécanique, célérité. », « 1.2. Ondes longitudinales,
transversales, et leurs caractéristiques. », « 1.3. Onde progressive à une dimension - Notion de retard temporel. »
TP (PC p. 26, l. 537 ; SM p. 27, l. 550) : « 1- Mesure de la célérité d'une onde mécanique. », objectifs
« Déterminer la vitesse de propagation : * d'une onde mécanique le long d'une corde, ou à la surface de l'eau. *
d'une onde sonore. » et « Mettre en évidence que la vitesse de propagation est indépendante de la forme de
l'onde. » SVT : pas d'annexe (`pc-svt.yaml` l. 418).

| Id (les trois filières) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.1.1.1` | Définir une onde mécanique et sa célérité. | `ce-qui-voyage`, `vide-pari` (`apres` : la définition), `ou-pari`, `celerite`, `deux-vitesses`, `colladon-pari` |
| `1.1.1.2` | Définir une onde transversale et une onde longitudinale. | `ruban-pari` (`apres`), `ressort-pari`, `son`, `bac-ed`, `q2` (2024 R, Q1) |
| `1.1.1.3` | Définir une onde progressive. | `premier-pari` (`apres` : la définition, une seule), `fin` (la même, mot pour mot) |
| `1.1.1.4` | Connaître la relation entre l'élongation d'un point du milieu de propagation et l'élongation de la source : y_M(t) = y_S(t − τ). | `film-pari`, `relation`, `glisse-M`, `sens`, `q3` |
| `1.1.1.5` | Exploiter la relation entre le retard temporel, la distance et la célérité. | `premier-pari`, `tau`, `glisse-M`, `rappel`, `echo-pari`, `bac2-l`, `bac2-num`, `q1` |
| `1.1.1.6` | Exploiter des documents expérimentaux et des données pour déterminer : * une distance * un retard temporel. * une célérité. | `celerite` (deux photos), `photo-pari`, `sens`, `oscillo`, `bac`, `bac-ed`, `bac2-tau` |
| `1.1.1.7` | Proposer le schéma d'un montage expérimental permettant la mesure du retard temporel ou de déterminer la célérité lors de la propagation d'une onde. | `montage` (choisir où placer les deux récepteurs, branchement sur les voies A et B) ; gabarit 5 |

**Écarts de libellé** (relevés sur les trois cadres) : seul `1.1.1.6` change. SM : « *une distance, la longueur
d'onde. » (`pc-sm.yaml` l. 97) ; SVT : « * une distance, une amplitude ou une longueur d'onde ; * un retard temporel ;
* une célérité ; * l'état de vibration d'un point par rapport à un autre point. » (`pc-svt.yaml` l. 99). La longueur
d'onde et l'état de vibration d'un point par rapport à un autre (en phase, en opposition) supposent une onde
périodique : ils vont à la leçon suivante (§1.5). L'amplitude d'une perturbation unique se lit dans l'`apres` de
`photo-pari` et se détermine dans le gabarit 4 (une fois sur deux) ; aucune question de la leçon ne la fait chercher.

### 1.3 Hors de cette leçon, et pourquoi

**[DÉDUIT]** marque ce qui vient d'un silence du cadre.

- **Tout ce qui est périodique** : période, fréquence, longueur d'onde, λ = v·T, diffraction, milieu dispersif
  (`1.1.2.1` à `1.1.2.8`, `notions_app: [ondes-mecaniques-periodiques]`, `pc-pc.yaml` l. 102-109). La source de la
  leçon ne fait **qu'un geste** par course. Le leurre « une fois atteint, M oscille sans arrêt » (`film-pari`) garde
  la frontière. Les questions de sujet qui mêlent les deux chapitres (2024 R, Q2-b sur la diffraction ; 2024 N, Q1 ;
  2017 N, Q1 à Q3 ; 2022 R, Q1 et Q4) ne sont pas citées dans la leçon.
- **Le front d'onde** n'est **pas** hors cadre : le TP vise la célérité « le long d'une corde, ou à la surface de
  l'eau » (`pc-pc.yaml` l. 537 ; `pc-sm.yaml` l. 550) et 2024 N, Q2, écrit « les valeurs des rayons du front d'onde »
  (`pc/ondes-mecaniques-progressives.md` l. 142-144). La leçon définit le front à son premier emploi (`ou-pari`,
  fiche `front`) dans ses deux sens : sur une corde, le point le plus avancé ; à la surface de l'eau, l'ensemble des
  points atteints au même instant, un cercle centré sur la source. Les figures restent à une dimension (l'annexe dit
  « Onde progressive à une dimension », `pc-pc.yaml` l. 507) ; le cercle est lu par ses rayons dans le gabarit 2, qui
  porte le leurre de `front-onde-dimension` (§6).
- **La formule de la célérité en fonction du milieu** (v = √(F/μ), v = √(g·h)) [DÉDUIT] : aucune capacité ne la
  demande. 2024 N, 3-1, la donne et fait vérifier son homogénéité : c'est le geste de `lois-de-newton` (équations aux
  dimensions, 1.4.1.10), pas de ce chapitre ; non repris.
- **La réflexion au bout de la corde** [DÉDUIT] : aucune capacité. La corde de la leçon a un bout amorti, dit une
  fois en légende. L'écho (`echo-pari`) n'étudie pas la réflexion : il compte deux trajets. C'est une **application**
  de 1.1.1.5, pas une forme que le cadre nomme : aucun tiret ne parle d'écho, et le seul sujet transcrit qui le pose
  (2011 R) précède l'option internationale (§10 point 6).
- **Les ondes lumineuses** (fibre optique de 2010 R et 2015 N, qui mesurent pourtant un retard entre deux
  récepteurs) : chapitre `propagation-onde-lumineuse`.

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 32 étapes | toutes | toutes | toutes |
| Capacités | 1.1.1.1 à 1.1.1.7 | idem (1.1.1.6 avec λ : leçon suivante) | idem (1.1.1.6 avec amplitude, ici ; état de vibration : leçon suivante) |
| TP de l'annexe | l. 537 | l. 550 | pas d'annexe |
| Au bac (sujets transcrits) | 2018 N, 2022 N, 2024 N ; sas : 2024 R, 2022 R, 2021 R, 2017 N, 2015 R, 2011 R (§7) | aucun relevé (la bible cite SM 2026 N, non transcrit) | aucun relevé (la bible cite SVT 2026 R, non transcrit) |

**Rien en moins pour la SVT ni pour la SM, sous réserve** : les sept capacités sont les mêmes, au tiret 6 près (les
écarts du §1.2 sont relevés mot pour mot). La réserve tient tant que deux points restent ouverts : le cadre SVT est
intitulé « Sciences agronomiques », rattachement [NC] (`pc-svt.yaml` l. 1-10 et l. 417) ; aucun sujet SM ni SVT de ce
chapitre n'est transcrit (§9.3 point 8). Le sous-domaine pèse 11 % (PC, SM) et 14 % (SVT) (`pc-pc.yaml` l. 63 ;
`pc-svt.yaml` l. 66).

### 1.5 Le découpage en deux leçons

Le chapitre de la bible (O1 puis O2) porte deux familles d'idées : la propagation d'une perturbation (milieu,
célérité, retard, y_M(t) = y_S(t − τ)) et ce que devient une onde quand la source se répète (double périodicité,
λ = v·T, diffraction, dispersion). Le cadre les sépare en deux chapitres de 7 et 8 tirets. Une seule leçon dépasserait
55 étapes. On coupe là où le cadre coupe.

**Leçon suivante, « La source qui se répète » (squelette pour son futur plan, non détaillé ici).** Route proposée
`/pilote/ondes-periodiques`, dossier `content/pc/ondes-mecaniques-periodiques/`. Capacités `1.1.2.1` à `1.1.2.8`
(identiques dans les trois filières, « inferieur(e) » [sic]) ; plus, venues du tiret 6 de ce chapitre : **la longueur
d'onde** lue sur un document (SM 1.1.1.6, toutes filières puisque 1.1.2 la nomme) et **l'état de vibration d'un point
par rapport à un autre** (SVT 1.1.1.6 seulement : en phase si d = kλ, en opposition si d = (2k + 1)λ/2). Ce dernier
est absent de `pc-pc.yaml` et de `pc-sm.yaml`, et aucun sujet transcrit ne le pose (recherche « en phase »,
« opposition de phase », « vibrent » dans `docs/sujets/` : rien) : il est enseigné en SVT et marqué « pour aller plus
loin » en PC et en SM. Elle **reprend sans le réenseigner** : τ = d/v et y_M(t) = y_S(t − τ) (cette leçon) ; elle
**ajoute** le retard exprimé en périodes (2019 N, Q4 : « Exprimer le retard temporel τ du mouvement de M par rapport
au mouvement de S, en fonction de la période T de l'onde » ; 2020 N II-3 ; 2017 N Q3-Q4). Figure-clé : la double
périodicité de la bible O2 (une photo pour λ, un film pour T ; pari « pendant une période, de combien la crête
a-t-elle avancé ? ») ; manipulable : la cuve (`media/cuve-a-ondes.json`, autre moteur, géométrie à reprendre). Paris :
la largeur d'ouverture et la diffraction, « la diffraction change λ », « λ dépend de la source seule », « dispersif =
qui atténue » (`items.yaml` : `OND-DIF-1`, `OND-DIF-2`, `OND-DISP-1`, `OND-DP-1`, `OND-DP-2`, `OND-PH-2`). Bac : 2019 N
Ex II partie 1 et 2020 N Ex II (`docs/sujets/pc/ondes-mecaniques-periodiques.md`), 2017 N Ex II et 2022 R Ex 2 Q1, Q4
(sas). Conception qui lui revient d'ici : `periodicite-hors-cadre` (le leurre de `film-pari` la nomme, la leçon
suivante l'explique). Rien de ce chapitre-ci ne reste sans leçon.

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Une corde tendue de 4,0 m, au repos. Un ruban est noué à 1,20 m de la main S. La main donne
**une seule** secousse : elle monte puis redescend. La bosse part le long de la corde et arrive au ruban. Après son
passage, où est le ruban ? (`ruban-pari`). Il a monté puis redescendu, et il est à sa place.

**La question qui reste ouverte : si le ruban ne voyage pas, qu'est-ce qui voyage, et à quelle vitesse ?**

**Le retour (`retour`, partie 9).** La même course revient. Sous la corde, le film du ruban : la courbe de la main,
décalée de 0,30 s vers la droite, et une trace verticale qui ne s'est jamais écartée de 1,20 m. Ce qui a voyagé,
c'est le geste de la main, à 4,0 m·s⁻¹, la vitesse que la corde impose. La phrase forte : « Une onde transporte un
geste et de l'énergie, pas de matière : chaque point refait le geste de la source, plus tard de τ = d/v. »

---

## 3. La chaîne des idées

1. Énigme : le ruban monte, redescend, reste à sa place → 2. ce qui voyage est une perturbation, avec de l'énergie,
sans matière → 3. sans milieu matériel, pas d'onde mécanique (le réveil sous cloche) : la définition d'une onde
mécanique → 4. la direction de la perturbation se compare à la direction de propagation : perpendiculaire (corde),
parallèle (ressort) → 5. le son, longitudinal → 6. **la perturbation avance à vitesse constante** : où sera le front
deux fois plus tard ? → 7. célérité v = d/Δt → 8. elle ne dépend pas de la source (geste deux fois plus ample) → 9. ce
n'est pas la vitesse d'un point → 10. elle dépend du milieu (l'eau du lac) → 11. **un point plus loin commence plus
tard, en proportion** : τ = d/v ; la perturbation passe de proche en proche, l'onde est progressive (la définition)
→ 12. **le film de M est celui de S décalé vers la droite** : y_M(t) = y_S(t − τ) → 13. glisser M : le décalage suit
la distance → (pause et rappel) → 14. la photo de la corde est le geste retourné → 15. le sens du mouvement d'un
point se lit avec le retard, pas avec la pente de la photo → 16. mesurer : placer deux récepteurs du même côté de
l'émetteur (le schéma), lire deux débuts de salve → 17. l'écho compte deux trajets → 18. retour → 19. le bac.

### 3.1 La figure-clé : la corde, ses rubans, sa photo et ses films (scène `corde`, jeu `corde`)

Valeurs de la leçon (§9.1), reprises de `corde.ts` : corde de **4,0 m**, célérité **v = 4,0 m·s⁻¹**, bout amorti ;
geste `bosse` (0 → 3,0 cm en 0,10 s, puis 3,0 → 0 cm en 0,10 s) ; geste `rampe` (0 → 3,0 cm en 0,10 s, puis
maintenu) ; ralenti **×5** et exagération verticale **×20**, écrits sur l'image (« échelle verticale dilatée 20 fois »,
« temps ralenti 5 fois »). Un seul geste par course. La main secoue à t = 0, sauf dans les trois étapes du film
(`film-pari`, `relation`, `glisse-M`), où elle secoue à **t₀ = 0,40 s**, dit dans le texte : ainsi les deux réponses
« décalée à gauche » et « décalée à droite » tombent toutes deux sur l'axe, et t₀ ne coïncide pas avec τ = 0,30 s.
La corde est calculée, jamais posée à l'œil : y(x, t) = y_S(t − x/v) pour t ≥ t₀ + x/v, 0 sinon. Sous la corde, selon
l'étape, une **photo** (y en fonction de x, à un instant figé) ou un **film** (y en fonction de t, en un point ; axe
de 0 à 1,4 s). La célérité n'est **pas écrite** avant `celerite`.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `ruban-pari` | corde au repos, ruban à 1,20 m ; au `reveal`, la course : la bosse passe, le ruban monte et redescend, sa trace (verticale, à l'encre discrète) reste à 1,20 m |
| 2 | `ou-pari` | course figée à t = 0,20 s : photo, front coté « 0,80 m » ; au `reveal`, la course reprend et se fige à 0,40 s, seconde photo sous la première, front à 1,60 m |
| 3 | `celerite` | les deux photos restent ; au `reveal`, la cote « 0,80 m » entre les deux fronts, puis « v = 4,0 m·s⁻¹ » |
| 4 | `ample-pari` | geste deux fois plus haut (6,0 cm) ; la photo de référence à 0,20 s reste en fantôme ; au `reveal`, la grande bosse à 0,20 s, front au même endroit |
| 5 | `deux-vitesses` | le ruban seul, sa montée marquée ; au `reveal`, deux flèches nommées « ruban : 0,30 m·s⁻¹ » (verticale), « bosse : 4,0 m·s⁻¹ » (le long de la corde) |
| 6 | `premier-pari` | deux rubans A (0,40 m) et B (1,20 m), geste `bosse` ; au `reveal`, la course, et deux chronomètres « A : 0,10 s », « B : 0,30 s » à l'instant où chacun démarre |
| 7 | `tau` | un ruban C coté « 200 cm », **la règle masquée** ; au `reveal`, C démarre à 0,50 s |
| 8 | `film-pari` | sous la corde, les axes d'un film (t de 0 à 1,4 s) ; la courbe y_S(t) d'une main qui secoue à 0,40 s, à l'encre ; au `reveal`, y_M(t) (accent), de 0,70 à 0,90 s, puis la double flèche « τ = 0,30 s » entre les deux débuts |
| 9 | `relation` | même film ; au `reveal`, l'étiquette « y_M(t) = y_S(t − τ) » |
| 10 | `glisse-M` | le ruban M devient un curseur (0,40 à 2,80 m, pas 0,40 m) ; à chaque position, la course et le film |
| 11 | `rappel` | le film retiré ; un ruban à 2,40 m, geste deux fois plus ample, rien ne bouge ; au `reveal`, la course, le ruban démarre à 0,60 s |
| 12 | `photo-pari` | geste `rampe`, son graphe y_S(t) en petit, à l'encre ; la corde plate ; au `reveal`, la course se fige à 0,25 s, photo, front à 1,00 m, la pente de 0,60 à 1,00 m |
| 13 | `sens` | geste `bosse`, photo à 0,35 s, flèche « sens de propagation », ruban M à 1,20 m ; au `reveal`, un petit film de M avec le point de t = 0,35 s sur la montée |
| 14 | `retour` | la course de l'énigme, et le film du ruban sous la corde |

**Ses trois paris** : `ou-pari` (où sera la perturbation deux fois plus tard ?), `premier-pari` (B, trois fois plus
loin que A, démarre quand ?), `film-pari` (dans quel sens le film de M est-il décalé ?). Ce dernier est le pari
central : `premier-pari` vient de montrer que B démarre 0,30 s après la main ; `film-pari` demande ce que cela fait
à la courbe, et sépare « plus tard » de « décalé vers la gauche, parce qu'on ajoute τ ».

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Ce qui voyage | Onde | 2 |
| 3 | Corde et ressort | Ressort | 2 |
| 4 | La bosse avance | Avance | 5 |
| 5 | Le retard | Retard | 2 |
| 6 | Le film d'un point | Film | 4 |
| 7 | La photo de la corde | Photo | 2 |
| 8 | Mesurer | Mesure | 3 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Au bac | Au bac | 5 |
| 11 | Bilan | Bilan | 4 |

Les noms de partie ne disent aucune réponse et n'emploient aucun mot avant sa définition : la partie 3 ne s'appelle
plus « Deux directions » (qui annonçait la réponse de `ressort-pari`), la partie 4 plus « La célérité » (mot défini à
l'étape 8).

**32 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une `ok`,
indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 17ᵉ étape sur 32
(53 %)**, précédé de la pause (texte « mi-parcours »). A7 : les seules étapes sans action sont `retour`, `bac-ed` et
`fin`, jamais deux de suite.

### 3.3 Conventions et notations (tenues partout)

**Relevé des sujets** (lignes relues le 2026-12-10) :

| Sujet | Dispositif | Notations | Forme des questions |
|---|---|---|---|
| 2022 N, Ex. 2, partie 1 (`pc/ondes-mecaniques-progressives.md` l. 177-277) | émetteur E et récepteur R à L = 85 cm ; signal (a) émis, (b) reçu ; système d'acquisition, 0,5 ms par division | Δt, v, L | vrai ou faux ; « Déterminer la durée Δt » ; « Calculer la célérité v » |
| 2024 R, Ex. 2 (`_incoming/pc-spc-2024-r.md` l. 234-319) | deux micros M1, M2 à d = 2,85 m, l'émetteur **entre** les deux, à ℓ de M1 ; oscilloscope, 0,5 ms par division | τ, ℓ, d, v | « Définir une onde mécanique longitudinale » (Q1, l. 261) ; vrai ou faux ; « Déterminer le retard temporel τ » ; « Déterminer la valeur de ℓ » |
| 2022 R, Ex. 2, partie 1 (`_incoming/pc-spc-2022-r.md` l. 218-243) | point M de la surface de l'eau à L = 2,5 cm de S ; graphe y_M(t) donné, M immobile jusqu'à 10 ms (onde sinusoïdale) | y_M, τ, v, L | QCM : « Le point M reprend le même mouvement de S avec un retard temporel τ de valeur : » (τ lu au début du mouvement de M), puis la célérité ; Q1 et Q4 (fréquence, λ) : leçon suivante |
| 2018 N, Ex. II (`pc/…progressives.md` l. 17-66) | E₁, E₂ → R₁ (air), R₂ (pétrole), même distance L = 1,84 m ; « sensibilité horizontale » 2 ms/div (l. 46) | τ, V_air, V_p | « longitudinales ou transversales ? Justifier » ; τ sur la figure 2 ; « Montrer que … τ = L(1/V_air − 1/V_p) » ; V_p |
| 2024 N, Ex. 2 (`pc/…progressives.md` l. 70-173) | caillou en O, onde circulaire ; « l'aspect de la surface de l'eau à deux instants » ; tableau t / r « des rayons du front d'onde » (l. 142-144) | v, t₁, t₂, r₁, r₂ | QCM ; « Déterminer la valeur de la célérité v » ; « En déduire la valeur de l'instant t₂ » |
| 2020 N, Ex. II, I-2 et I-5 (`pc/ondes-mecaniques-periodiques.md` l. 168-197) | point M de la surface de l'eau | y_M(t), y_s | QCM : « Une onde est dite transversale si : » (C : « la perturbation se fait perpendiculairement à la direction de la propagation ») ; « Ce point M reprend le même mouvement que celui de la source S avec un retard temporel τ » : y_s(t ± τ), y_s(t ± 2τ) |
| 2017 N, Ex. II, Q4 (`_incoming/pc-2017-n.md` l. 561-589) | « une coupe verticale de la surface de l'eau à un instant t » ; SM = 6 cm | y_M(t), y_S | QCM : y_S(t ∓ 0,3), y_S(t ∓ 0,03) |
| 2021 R, Ex. 2 (`_incoming/pc-spc-2021-r.md` l. 221-294) | barre, deux capteurs C₁, C₂ à d variable ; Δt = f(d) | Δt, d, v | vrai ou faux ; « Déterminer la célérité v » par la pente ; nature du métal |
| 2015 R, Ex. 2, Ondes (`_incoming/pc-2015-r.md` l. 1095-1138) | corde filmée à 25 images par seconde, photos N°8 et N°12, règle de 1 m | Δt, d, v | QCM sur Δt, d, v |
| 2011 R, Les ondes (`_incoming/pc-2011-r.md` l. 1104-1148) | E, R₁, R₂ à d = 0,5 m ; puis sonde et nappe de pétrole (écho) | τ, v_air, y_B, y_A, L | « le retard horaire τ » ; v_air ; « l'expression de l'élongation y_B(t) du point B … en fonction de l'élongation du point A » ; épaisseur L |

**Les conventions de la leçon** :
- **y_S** pour la source (cadre, 2017 N) ; 2020 N imprime y_s : la citation garde y_s, la leçon écrit y_S.
- **v** pour la célérité ; les sujets écrivent aussi V_air, V_p : les citations les gardent.
- **τ** pour le retard temporel ; Δt pour une durée de parcours quand le sujet l'appelle ainsi (2022 N).
- **Chaque mot a sa fiche à son premier emploi** (B10) : perturbation (`ce-qui-voyage`, texte), onde mécanique
  (`vide-pari`), transversale et longitudinale (`ressort-pari`), front (`ou-pari`, texte), célérité (`celerite`,
  texte), amplitude (`ample-pari`), progressive (`premier-pari`), retard temporel (`tau`), élongation (`film-pari`,
  texte), salve (`montage`, texte).
- **front** : sur une corde, le point le plus avancé atteint par la perturbation ; à la surface de l'eau, l'ensemble
  des points atteints au même instant (un cercle centré sur la source). **élongation** : la hauteur d'un point
  au-dessus de sa position de repos. **salve** : un son très bref.
- **La tournure du sujet à côté du mot de la leçon**, dans l'`apres` où le mot sert : photo → « l'aspect de la corde
  (de la surface de l'eau) à l'instant t » (2024 N) ou « une coupe verticale » (2017 N) ; film de M → « M reprend le
  même mouvement que celui de la source S avec un retard temporel τ » (2020 N I-5, 2017 N Q4, 2022 R Q2) ; échelle de
  l'écran → « sensibilité horizontale » (2018 N, 2024 R) ; transversale → « la perturbation se fait
  perpendiculairement à la direction de la propagation » (2020 N I-2).
- Unités : « m.s⁻¹ » dans les citations (mot pour mot), « m·s⁻¹ » ailleurs (§10 point 8) ; durées en ms à
  l'oscilloscope.
- **Formules détachées à 390 px** : un seul signe « = » par rangée ; τ = L(1/V_air − 1/V_p) sur deux rangées si elle
  dépasse.

### 3.4 Les scènes : réutilisées, adaptées, nouvelle

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `corde` | aucune dans le moteur des pilotes ; gestes, grille et constantes repris de `web/src/lib/scene2d/corde.ts` (copiés dans `ondes-progressives-outils.js`, jamais importés) | **nouvelle (décision §10 point 1)** | décrite ci-dessous |
| `courbe` | `rlc-libre-scenes-b.js` (jeu `bac23` : écran à divisions, coin d'étalonnage, double flèche, lecture) | **adaptée** | jeux `transl` (une bosse f(t) et sa translatée, pour `sav-test`), `oscillo` (un banc : émetteur E posé au milieu, deux micros M1, M2 à placer, un oscilloscope à deux voies A et B au-dessus d'un écran 10 × 8 ; `place` 0 → 1 : les micros se posent du même côté de E ; salves de 1 division ; `sal` 0 → 1 : les salves paraissent ; `rep` : la double flèche entre deux débuts ; `cote` : la distance d entre les micros), `bac22n` (figure 2 de 2022 N : 10 × 8, (a) au 2ᵉ trait vertical, (b) cinq colonnes plus loin et une ligne plus bas, double flèche « 0,5 ms » d'une division), `bac24r` (figure 1 de 2024 R redessinée, M1, émetteur, M2, cotes ℓ et d ; figure 2 : 10 × 8, salve (A) collée au bord gauche, (B) 4 divisions plus loin, flèche « div ») |
| `quiz`, `end` | `rlc-libre-scenes-c.js` | **telles quelles** | contenus seulement |

**La scène nouvelle `corde`.** Un seul type, cinq jeux. Repère de dessin 1000 × 650 ; classes de couleur seulement ;
l'accent (`k-a`, `s-a`) est réservé à ce que l'étape cherche (le film de M, le front et sa cote, la pente de la
photo, le décalage τ). La corde, la main, les rubans, les axes et le graphe du geste sont à l'encre : ce sont
l'énoncé. Une étiquette ne paraît qu'après ce qu'elle nomme. Paramètres communs : `jeu`, `tit`, `sub`.

| Jeu | Ce qu'il dessine | Paramètres (animables sauf mention) | Étapes |
|---|---|---|---|
| `corde` | la corde de 4,0 m vue de côté, la main S, une règle graduée tous les 0,40 m ; sous la corde, au choix, une photo (axe x en m) ou un film (axe t en s, de 0 à 1,4 s) | `t` (temps de corde, la course ; jamais animé hors d'une révélation), `t0` (instant où la main secoue, fixe : 0 par défaut, 0,40 s pour le film), `geste` (`bosse`, `rampe`, `bosse2` : bosse de 6,0 cm, fixe), `rub` (liste des rubans : abscisses et lettres), `trace` (la trace verticale d'un ruban), `perle` (0/1 : une perle posée au bout de la corde, soulevée quand la bosse arrive, `ce-qui-voyage`), `regle` (0/1, fixe : la règle masquée, `tau`), `photo` (instants figés, 0, 1 ou 2 photos), `front` (cote du front), `film` (point filmé), `ys` (le graphe y_S(t) à l'encre, en grand sous la corde ou en petit en coin), `ym` (y_M(t), accent), `dec` (double flèche τ, entre le début de y_S et celui de y_M), `chrono` (l'instant où chaque ruban démarre), `fant` (photo de référence en fantôme), `fl` (flèches de vitesse nommées, `deux-vitesses`), `ctl` (`'d'` : curseur de M, pour `glisse-M`), `lect` | §3.1, `ce-qui-voyage` |
| `ressort` | un ressort horizontal (spires dessinées par segments), une spire peinte ; variante `air` : un haut-parleur et des couches d'air en rangées de points | `pousse` (0 → 1 : une compression part de l'extrémité), `t`, `marq` (la spire peinte), `dir` (deux flèches : direction de la perturbation, direction de propagation ; à la révélation seulement), `air` (0/1) | `ressort-pari`, `son` |
| `cloche` | un réveil sous une cloche de verre, une pompe, des arcs de son à l'extérieur | `air` (1 → 0 : l'air est retiré), `son` (l'épaisseur des arcs suit `air`), `marteau` (le marteau du réveil frappe toujours) | `vide-pari` |
| `lac` | deux barques sur un lac ; sous la première, une cloche dans l'eau ; sur elle, un éclair de poudre ; sur la seconde, un observateur et un cornet plongé dans l'eau | `eclair`, `onde` (0 → 1 : le front du son dans l'eau, et un second front nommé « son dans l'air (pour comparer) », qui ne fait pas partie de l'expérience ; aux vitesses relatives de la leçon), `lect` | `colladon-pari` |
| `sonde` | une coque, une sonde, l'eau, le fond | `t` (la salve descend, se réfléchit, remonte), `aller`, `retour` (flèches nommées à la révélation), `lect` | `echo-pari` |

**Si la scène nouvelle est refusée** : la variante est une `courbe` adaptée qui dessine la photo (y en fonction de x,
animée par t) et le film (y en fonction de t) comme des courbes sur des axes, les rubans devenant des points de la
courbe photographiée. Elle garde les trois paris de la figure-clé et la relation y_M(t) = y_S(t − τ), mais perd la
corde vue comme une corde (la photo **est** la corde : l'élève ne le voit plus) et le ruban qui ne quitte pas son
abscisse. `ressort`, `cloche`, `lac` et `sonde` deviendraient des dessins fixes à calques révélés (copie de la
coquille d'une scène `schema`, contenu entièrement neuf), au prix de révélations sans mouvement : `ressort-pari` y
perd le plus, puisque son pari porte sur un mouvement.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre, valeurs
affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ; les trois
options (✓ juste ; ✗ leurre → conception du §6). **Les options ne portent aucune justification** : toutes nues, de
même forme et de longueur voisine (A5) ; aucune option ne reprend mot pour mot le texte ou le titre de l'étape ; la
raison va dans `fb`, l'indice ou `apres`. Seules les copies du bilan portent une raison, et alors dans les trois
options. Capacités entre parenthèses.

**L'ordre des options.** Le moteur mélange les options d'une question, pas celles d'un pari (`noyau.js` l. 163-164 :
« mélangé pour une question, celui de l'auteur pour un pari »). Dans les dix paris, l'ordre écrit ci-dessous est
donc l'ordre affiché, et la bonne option est placée ainsi :

| Pari | `ruban` | `vide` | `ressort` | `ou` | `ample` | `colladon` | `premier` | `film` | `photo` | `echo` |
|---|---|---|---|---|---|---|---|---|---|---|
| place de ✓ | 1 | 3 | 2 | 3 | 1 | 2 | 1 | 3 | 1 | 2 |

Quatre fois en 1, trois fois en 2, trois fois en 3, jamais trois fois de suite au même rang. Quand les options sont
rangées par grandeur (`ou`, `premier`), la juste est à une extrémité.

### Partie 0 · Ce qu'il faut savoir (scène `courbe`, jeu `transl`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis maths) | « Ce qu'il faut savoir » ; « Une courbe et sa translatée » / sans valeur ; une bosse f(t) entre t = 1 et t = 3, axes gradués ; la translatée cachée. Texte : « On trace g(t) = f(t − 2). » | la translatée paraît, flèche « + 2 » ; `apres` : « g(5) = f(3) : g fait en 5 ce que f faisait en 3. Le graphe est décalé de 2 vers la droite. » | « Le graphe de g est celui de f décalé de 2… » ✓ « vers la droite » · ✗ « vers la gauche » (+5, signe) · ✗ « vers le bas » (+5, f(t − 2) lu comme f(t) − 2 : la confusion que reprennent les leurres y_S(t) − τ de `relation` et de `q3`) |

### Partie 1 · L'énigme (scène `corde`, jeu `corde`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `ruban-pari` · P (1.1.1.2 en germe) | « L'énigme » ; « Une secousse » / « corde de 4,0 m · ruban à 1,20 m » ; corde au repos, main S, ruban noué ; mentions « échelle verticale dilatée 20 fois », « temps ralenti 5 fois ». Texte : « La main donne une seule secousse : elle monte, puis redescend. La bosse part le long de la corde. » Avant : rien. | la course ; le ruban monte, redescend ; sa trace verticale reste à 1,20 m ; `apres` : « Le ruban a bougé de haut en bas, puis il est revenu à sa place. Il n'a pas suivi la bosse. » | « Après le passage de la bosse, le ruban… » ✓ « est revenu à sa place de départ » · ✗ « est parti vers le bout de la corde » (`onde-transporte-matiere`) · ✗ « a avancé un peu avec la bosse » (`onde-transporte-matiere`, forme « dérive »). fb ✗2 : « Tu penses que la bosse pousse la corde devant elle. Regarde la trace du ruban : elle est verticale. » |

### Partie 2 · Ce qui voyage

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `ce-qui-voyage` · Q (1.1.1.1) · `corde` `perle:1` | « Ce qui voyage » ; « De la main au bout de la corde » / sans valeur ; la corde après la course, le ruban à sa place ; une perle posée au bout de la corde. Texte : « La bosse est une [[perturbation\|perturbation]] : une déformation passagère de la corde. Au bout de la corde, la perle se soulève quand la bosse arrive. » | la perle se soulève et retombe ; `apres` : « Ce qui voyage est la perturbation, et l'énergie qu'il faut pour soulever la perle. La matière de la corde, elle, reste sur place. » | « De la main au bout, il a voyagé… » ✓ « une perturbation, et de l'énergie » · ✗ « de la matière, et de l'énergie » (`onde-transporte-matiere`) · ✗ « une perturbation, sans énergie » (`onde-sans-energie`) |
| 4 `vide-pari` · P (1.1.1.1) · `cloche` | « Ce qui voyage » ; « Un réveil sous cloche » / sans valeur ; le réveil sonne, les arcs de son, la pompe à l'arrêt. Texte : « On pompe l'air de la cloche. Le marteau du réveil frappe toujours. » | `air` 1 → 0 : les arcs s'amincissent, le marteau frappe encore ; `apres` : « Le son a besoin d'un milieu matériel pour passer. Une [[ondemeca\|onde mécanique]] est la propagation d'une perturbation dans un milieu matériel : elle ne se propage pas dans le vide. » | « Pendant le pompage, on l'entend… » ✗ « aussi fort » (`onde-sans-milieu`) · ✗ « de plus en plus fort » (`onde-sans-milieu`, « rien ne le freine ») · ✓ « de moins en moins fort » |

### Partie 3 · Corde et ressort (scène `corde`, jeu `ressort`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `ressort-pari` · P (1.1.1.2) | « Corde et ressort » ; « Un ressort qu'on pousse » / sans valeur ; ressort horizontal au repos, une spire peinte ; aucune flèche. Texte : « On pousse brièvement l'extrémité vers l'avant. » Avant : le ruban de la corde, qui montait et descendait. | `pousse` : la compression avance, la spire avance puis recule ; `dir` : les deux flèches, parallèles ; `apres` : « Sur la corde, la perturbation se fait perpendiculairement à la direction de propagation : l'onde est [[transversale\|transversale]]. Dans le ressort, la perturbation se fait dans la même direction que la propagation : l'onde est [[longitudinale\|longitudinale]]. » (la tournure de 2020 N I-2) | « La spire peinte va bouger… » ✗ « de haut en bas » (`confusion-transversale-longitudinale`) · ✓ « d'avant en arrière » · ✗ « vers le bout, sans revenir » (`onde-transporte-matiere`) |
| 6 `son` · Q (1.1.1.2) · `ressort` `air:1` | « Corde et ressort » ; « Devant un haut-parleur » / sans valeur ; les couches d'air en rangées de points, la membrane au repos ; au début de l'étape, une impulsion joue (`seq`) : les rangées se serrent puis s'écartent, sans flèche. | `dir` : les deux flèches ; `apres` : « Le son est une onde mécanique longitudinale : l'air se comprime et se dilate, la perturbation se fait dans la direction de la propagation. » | « Le son est une onde mécanique… » ✓ « longitudinale » · ✗ « transversale » (`son-nature`) · ✗ « longitudinale dans l'eau, transversale dans l'air » (`son-nature`, forme « la nature dépend du milieu »). fb ✗ « transversale » : « Tu penses à la courbe de l'oscilloscope : elle montre l'élongation au fil du temps, pas la direction du mouvement de l'air. » fb ✗3 : « Dans l'air comme dans l'eau, le fluide se comprime dans la direction de propagation. » |

### Partie 4 · La bosse avance (scène `corde`, jeu `corde`, geste `bosse`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `ou-pari` · P (1.1.1.1) | entièrement rédigée au §5.1 | | |
| 8 `celerite` · Q (1.1.1.1, 1.1.1.6) | « Mesurer la célérité » / « deux photos : t = 0,20 s et t = 0,40 s » ; les deux photos de `ou-pari`, fronts cotés « 0,80 m » et « 1,60 m » depuis S. Texte : « La [[celerite\|célérité]] v est la distance parcourue par la perturbation, divisée par la durée du parcours. » | cote « 0,80 m » entre les deux fronts ; « v = 4,0 m·s⁻¹ » ; `apres.tex` : v = d/Δt ; `apres.html` : « À la surface de l'eau, le front est un cercle autour de la source : la distance parcourue est l'accroissement de son rayon. » | « v = ? » ✓ 4,0 m·s⁻¹ · ✗ 8,0 m·s⁻¹ (+9 : 1,60 m divisé par 0,20 s) · ✗ 0,25 m·s⁻¹ (`retard-relation-fausse`, rapport inversé). Indice ✗1 : « 1,60 m, c'est depuis t = 0 ; 0,20 s, c'est entre les photos. Prends les mêmes bornes. » |
| 9 `ample-pari` · P (1.1.1.1 ; TP « indépendante de la forme de l'onde ») | « Un geste plus ample » / « même corde » ; la photo à 0,20 s de la petite bosse en fantôme, front à 0,80 m ; la main prête, geste annoncé deux fois plus haut. Texte : « Même corde. La main fait le même geste, deux fois plus haut. » | la grande bosse photographiée à 0,20 s, front au même endroit ; `apres` (`fort`) : « La célérité ne dépend pas de la source : ni de l'[[amplitude\|amplitude]] du geste, ni de sa forme. » | « À t = 0,20 s, le front de la grande bosse sera… » ✓ « à 0,80 m » · ✗ « plus loin que 0,80 m » (`celerite-depend-source`, « plus fort donc plus vite ») · ✗ « moins loin que 0,80 m » (`celerite-depend-source`, « plus lourd donc plus lent ») |
| 10 `deux-vitesses` · Q (1.1.1.1) | « Deux vitesses » / « v = 4,0 m·s⁻¹ » ; le ruban à 1,20 m, sa montée marquée ; aucune flèche. Texte : « Le ruban monte de 3,0 cm en 0,10 s. Sa vitesse en montant : » | les deux flèches nommées : ruban 0,30 m·s⁻¹ (verticale), bosse 4,0 m·s⁻¹ (le long de la corde) ; `apres` : « La célérité est la vitesse de la perturbation le long du milieu. Un point du milieu va et vient sur place, à une autre vitesse. » | ✓ 0,30 m·s⁻¹ · ✗ 4,0 m·s⁻¹ (`celerite-est-vitesse-point`) · ✗ 30 m·s⁻¹ (+4, 30 cm·s⁻¹ non convertis). fb ✗ 4,0 : « 4,0 m·s⁻¹ est la vitesse de la bosse le long de la corde. Le ruban, lui, ne fait que 3,0 cm en 0,10 s. » |
| 11 `colladon-pari` · P (1.1.1.1) · histoire [S] · `lac` | « Un autre milieu » ; « Colladon et Sturm, lac Léman » / « dans l'air : 340 m·s⁻¹ » ; deux barques, la cloche sous l'eau, l'éclair. Texte : « Sur le lac Léman, Colladon et Sturm frappent une cloche sous l'eau et allument de la poudre au même instant. Sur une barque éloignée, on mesure l'écart entre l'éclair et le son reçu dans l'eau. Dans l'eau, les molécules sont serrées les unes contre les autres. » | les deux fronts partent (celui de l'air nommé « son dans l'air (pour comparer) »), celui de l'eau prend l'avance ; `apres` : « Ils trouvent environ 1 435 m·s⁻¹ dans l'eau, plus de quatre fois la célérité dans l'air. La célérité dépend du milieu : de sa nature et de son état. » ; fiche [[celerite\|célérité]] (histoire, §9.2) | « Comparé à l'air, dans l'eau du lac, le son va… » ✗ « moins vite » (+2) · ✓ « plus vite » · ✗ « aussi vite » (+1) |

### Partie 5 · Le retard (scène `corde`, jeu `corde`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `premier-pari` · P (1.1.1.5, 1.1.1.3) | « Le retard » ; « Deux rubans » / « A à 0,40 m · B à 1,20 m » ; corde au repos, geste `bosse` annoncé ; aucun chronomètre. Texte : « La main secoue à t = 0. » Avant : v = 4,0 m·s⁻¹ (partie 4). | la course ; « A : 0,10 s » puis « B : 0,30 s » ; `apres` : « Chaque point démarre quand la perturbation l'atteint : plus loin, plus tard, en proportion. La perturbation passe de proche en proche. Une [[progressive\|onde mécanique progressive]] est la propagation de proche en proche d'une perturbation dans un milieu matériel, sans transport de matière, avec transport d'énergie. » | « A démarre à 0,10 s ; B démarre à… » ✓ « 0,30 s » · ✗ « 0,20 s » (+3, retard compté depuis A) · ✗ « 0,10 s » (`retard-relation-fausse`, « instantané ») |
| 13 `tau` · D puis Q (1.1.1.5) | « Calculer un retard » / « v = 4,0 m·s⁻¹ » ; un ruban C posé, cote « 200 cm », **la règle masquée** ; aucun chronomètre. Lignes : d = v·τ (r : la perturbation avance à vitesse constante) ; τ = d/v (r : on isole τ). | la règle reparaît, la course, C démarre à 0,50 s ; fiche [[retard\|retard temporel]] | « τ pour C = ? » ✓ 0,50 s · ✗ 2,0 s (`retard-relation-fausse`, v/d) · ✗ 50 s (+4, cm non convertis). fb ✗ 50 s : « 200 cm, c'est 2,00 m. Et 50 s pour 2 m, quand la bosse a traversé 4 m en une seconde ? Vérifie l'ordre de grandeur. » |

### Partie 6 · Le film d'un point (scène `corde`, jeu `corde`, `t0: 0.40`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `film-pari` · P (1.1.1.4) | entièrement rédigée au §5.2 | | |
| 15 `relation` · Q (1.1.1.4) | « La relation » / « M à 1,20 m · τ = 0,30 s » ; le film de `film-pari` (y_S de 0,40 à 0,60 s, y_M de 0,70 à 0,90 s) ; l'étiquette de la relation cachée. Texte : « À l'instant t, M fait ce que S faisait à un autre instant. » | l'étiquette « y_M(t) = y_S(t − τ) » ; `apres` : « À t = 0,80 s, M est en haut : la main y était à 0,50 s, soit 0,80 − 0,30 s. Au bac : « le point M reprend le même mouvement que celui de la source S avec un retard temporel τ » (2020 N, I-5). » | « y_M(t) = ? » ✓ y_S(t − τ) · ✗ y_S(t + τ) (`retard-relation-fausse`, signe) · ✗ y_S(t) − τ (`retard-relation-fausse`, τ retranché à l'élongation) |
| 16 `glisse-M` · M (1.1.1.4, 1.1.1.5) · `ctl:'d'` | curseur d de 0,40 à 2,80 m (pas 0,40 m) ; à chaque position, la course et le film (la main secoue toujours à 0,40 s) ; lecture « τ = … » ; `need` : trois positions essayées. Texte : « Déplace M et relance. » | `fort` : « Plus loin, le film glisse plus à droite ; sa forme ne change pas. » | (manipulation) |
| 17 `rappel` · V (pause, A8) | texte : « Mi-parcours : une pause, puis un rappel. » « Rappel » / « ruban à 2,40 m · geste deux fois plus ample » (**aucune vitesse écrite** : l'élève doit se souvenir de 4,0 m·s⁻¹ ; aucun autre élément de l'écran ne cite 4,0). Le film retiré, corde au repos, la main prête ; aucun chronomètre. L'étape joint deux faits : la célérité ne dépend que du milieu (partie 4), τ = d/v (partie 5). | la course ; « démarre à 0,60 s » | « Ce ruban commence à bouger à… » ✓ 0,60 s · ✗ 0,30 s (`celerite-depend-source` : geste plus ample, onde plus rapide) · ✗ 9,6 s (`retard-relation-fausse`, d·v) |

### Partie 7 · La photo de la corde (scène `corde`, jeu `corde`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 18 `photo-pari` · P (1.1.1.6, 1.1.1.4) | « La photo de la corde » ; « Un autre geste » / « v = 4,0 m·s⁻¹ · photo à t = 0,25 s » ; en coin, le graphe y_S(t) du geste `rampe` (monte en 0,10 s, puis reste à 3,0 cm), à l'encre ; la corde plate ; l'axe x gradué de 0 à 4,0 m. Texte : « La main fait ce geste à partir de t = 0. On photographie la corde entière à t = 0,25 s. Sur une photo, l'axe horizontal est une distance. » | course figée à 0,25 s : la corde à 3,0 cm de 0 à 0,60 m, une pente qui descend jusqu'à 0 à 1,00 m (accent), plate au-delà ; cote du front « 1,00 m » ; `apres` : « Le front vient d'être atteint : il refait le début du geste. Près de S, on voit la fin du geste. En allant de S vers le front, on remonte le temps du geste : la photo est le geste retourné. L'amplitude, 3,0 cm, se lit sur la photo comme sur le film. Au bac, la photo s'appelle « l'aspect » de la corde à l'instant t (2024 N : « l'aspect de la surface de l'eau »). » | « La corde sera… » ✓ « haute près de S, puis descendante jusqu'au front » · ✗ « montante près de S, puis haute jusqu'au front » (`photo-film-confondus`, le graphe du geste recopié) · ✗ « haute de S jusqu'au front, sans pente » (`retard-relation-fausse`, forme « la montée arrive partout à la fois » : la montée dure 0,10 s, elle occupe 0,40 m de corde) |
| 19 `sens` · Q (1.1.1.4, 1.1.1.6) | entièrement rédigée au §5.3 | | |

### Partie 8 · Mesurer (scène `courbe`, jeu `oscillo` ; puis `corde`, jeu `sonde`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `montage` · Q (1.1.1.7) | « Mesurer » ; « Au laboratoire » / sans valeur ; un banc, l'émetteur E posé au milieu, deux micros M1 et M2 **pas encore placés** (à côté du banc), un oscilloscope à deux voies A et B, l'écran **vide** (`sal:0`). Texte : « On veut la célérité du son dans l'air par v = d/τ : d, la distance entre les deux micros ; τ, le décalage entre les deux [[salve\|salves]] reçues. Une salve est un son très bref. M1 est relié à la voie A, M2 à la voie B. » | `place` : M1 puis M2 se posent, alignés avec E, du même côté ; `apres` : « Les deux micros sont alignés avec l'émetteur, du même côté : le son passe par M1 avant M2, et le trajet en plus est d. On mesure d au mètre, et τ entre les débuts des deux salves. C'est ce schéma qu'un sujet demande de proposer. » | « Pour que v = d/τ soit juste, on place les micros… » ✓ « alignés avec l'émetteur, du même côté » · ✗ « alignés avec l'émetteur, un de chaque côté » (`deux-trajets-un-seul` : chaque micro a son propre trajet ; c'est le banc de 2024 R, revu à `bac2-l`) · ✗ « côte à côte, à la même distance de l'émetteur » (+10). fb ✗3 : « À la même distance, le son les atteint en même temps : τ = 0. » |
| 21 `oscillo` · Q (1.1.1.6, 1.1.1.5) | « Lire un oscillogramme » / « 0,5 ms par division » (**d n'est pas affichée** : avec 340 m·s⁻¹ vu à `colladon-pari`, elle donnerait τ par le calcul) ; le banc de `montage` ; `sal:1` : salve (A) au 1ᵉʳ trait, salve (B) au 7ᵉ, chacune large d'une division ; aucune flèche. | `rep` : la double flèche entre les deux débuts, « 6 divisions » ; `cote` : « d = 1,02 m » ; `apres` : « τ = 6 × 0,5 = 3,0 ms. Les micros sont à d = 1,02 m : v = d/τ = 1,02/(3,0 × 10⁻³) = 340 m·s⁻¹. On compare deux débuts, jamais un début et une fin. Au bac, l'échelle s'appelle la « sensibilité horizontale » : ici 0,5 ms par division. » | « τ = ? » ✓ 3,0 ms · ✗ 3,5 ms (`oscillogramme-mauvais-reperes`, début de A à fin de B) · ✗ 0,5 ms (`oscillogramme-mauvais-reperes`, largeur d'une salve) |
| 22 `echo-pari` · P (1.1.1.5, application) · `corde` `sonde` | « Un écho » ; « Un sondeur » / « Δt = 80 ms · v = 1 500 m·s⁻¹ » ; la coque, la sonde, le fond ; aucune salve. Texte : « La sonde émet une salve vers le fond. Elle reçoit l'écho 80 ms plus tard. » | la salve descend, se réfléchit, remonte ; flèches « aller », « retour » ; `apres` : « 2L = v·Δt, d'où L = v·Δt/2 = 1 500 × 0,080 / 2 = 60 m. » | « Pendant ces 80 ms, la salve parcourt… » ✗ « une fois la profondeur » (`deux-trajets-un-seul`) · ✓ « deux fois la profondeur » · ✗ « la moitié de la profondeur » (`deux-trajets-un-seul`, facteur 2 inversé) |

### Partie 9 · Retour à l'énigme

23 `retour` · `corde` `corde` (la course de l'énigme, main à t = 0 ; le film du ruban sous la corde, décalé de
0,30 s ; sa trace verticale) · texte du §2 (retour), sans action ; `fort` cité au §2.

### Partie 10 · Au bac (voir §7 ; scène `courbe`, jeux `bac22n`, `bac24r`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `bac` · Q (1.1.1.6) · `bac22n` | « Au bac » ; « Sujet 2022 N, Ex. 2, partie 1 » / « L = 85 cm » ; la figure 2 redessinée (aucune flèche entre (a) et (b) ; la double flèche « 0,5 ms » du sujet) ; texte de l'énoncé et des questions 1 à 3 cités. | `apres` : « La double flèche couvre une division : c'est un étalonnage, pas une durée à lire. » | « Pour la question 2, premier geste ? » ✓ « lire l'étalonnage de l'axe du temps » · ✗ « lire Δt sur la double flèche » (`oscillogramme-mauvais-reperes`, l'étalonnage pris pour la durée) · ✗ « écrire Δt = L/v avec 340 m·s⁻¹ » (+8). Indices : ✗2 « La double flèche couvre une seule division : elle donne l'échelle, pas le trajet. » ; ✗3 « v est demandée à la question 3 : elle n'est pas donnée. » |
| 25 `bac-ed` · D commenté (1.1.1.2, 1.1.1.1, 1.1.1.6, 1.1.1.5) | lignes du §7.1 ; barème cité | | (sans action) |
| 26 `bac2-tau` · Q (1.1.1.6) · `bac24r` | « Sujet 2024 R, Ex. 2 » / « d = 2,85 m · 0,5 ms par division » ; figures 1 et 2 redessinées ; énoncé et question 3 cités ; **la question 4 n'est pas encore affichée**. | double flèche entre les deux débuts, « 4 divisions » | « τ = ? » ✓ 2,0 ms · ✗ 2,5 ms (`oscillogramme-mauvais-reperes`, début de A à fin de B) · ✗ 0,5 ms (`oscillogramme-mauvais-reperes`, largeur) |
| 27 `bac2-l` · D puis Q (1.1.1.5) | entièrement rédigée au §5.4 | | |
| 28 `bac2-num` · Q (1.1.1.5) · `bac24r` | la question 4 citée ; l'`apres` de `bac2-l` : τ = (d − 2ℓ)/v ; aucune valeur de ℓ. | `apres.tex` (deux rangées) : 2ℓ = d − v·τ ; ℓ = (2,85 − 0,68)/2 ≈ 1,1 m ; `apres.html` : « τ n'a que deux chiffres significatifs : ℓ ≈ 1,1 m. Contrôle : 0 < ℓ < d/2, et M1, plus proche, reçoit le son en premier. L'expression littérale avant le nombre. » | « ℓ = ? » ✓ 1,1 m · ✗ 1,8 m (+6, signe en isolant ℓ) · ✗ 2,2 m (+6, ÷ 2 oublié). Arrondi explicite à deux chiffres dans `ondes-progressives-outils.js` (jamais `toFixed` sur 1,085) |

### Partie 11 · Bilan (scènes `quiz`, `end`) : trois copies, dont une juste

Les erreurs qui coûtent des points dans les sujets relevés (2011 R, 2018 N, 2022 N, 2024 R). Valeurs neuves ; rien
d'autre à l'écran que la copie. Ici les trois options portent chacune une raison. **Une copie sur trois est juste**
(`q2`) : l'option « aucune » est la bonne une fois, fausse deux fois, et l'élève ne peut pas l'écarter sans lire. La
question est la même pour les trois : « Cette copie a-t-elle une erreur ? »

| Clé | Avant | Options |
|---|---|---|
| 29 `q1` · V (1.1.1.5) | « Copie : “Échographie : l'écho revient 0,40 ms après l'émission, v = 1 500 m·s⁻¹, donc L = v·Δt = 0,60 m.” Cette copie a-t-elle une erreur ? » | ✓ « oui, deux trajets : L = v·Δt/2 = 0,30 m » · ✗ « oui, facteur 2 : L = 2·v·Δt = 1,2 m » (`deux-trajets-un-seul`, inversé) · ✗ « aucune : L = v·Δt pour un écho » (`deux-trajets-un-seul`) |
| 30 `q2` · V (1.1.1.2) · 2024 R, Q1 | « Sujet 2024 R, Ex. 2 : « 1. (0,25 pt) Définir une onde mécanique longitudinale. » Copie : “Une onde mécanique est longitudinale si la perturbation se fait dans la même direction que celle de la propagation, comme le son dans l'air.” Cette copie a-t-elle une erreur ? » | ✓ « aucune : perturbation et propagation ont la même direction » · ✗ « oui, les directions : elles sont perpendiculaires » (`confusion-transversale-longitudinale`) · ✗ « oui, l'exemple : le son dans l'air est transversal » (`son-nature`) |
| 31 `q3` · V (1.1.1.4) | « Copie : “B reçoit le signal τ après A, donc y_B(t) = y_A(t + τ).” Cette copie a-t-elle une erreur ? » | ✓ « oui, le signe : y_B(t) = y_A(t − τ) » · ✗ « oui, la place de τ : y_B(t) = y_A(t) − τ » (`retard-relation-fausse`) · ✗ « aucune : B est en retard, on ajoute τ » (`retard-relation-fausse`) |
| 32 `fin` · `end` | six lignes, la première étant la définition de `premier-pari` **mot pour mot** : « Une onde mécanique progressive est la propagation de proche en proche d'une perturbation dans un milieu matériel, sans transport de matière, avec transport d'énergie. » ; transversale : la perturbation se fait perpendiculairement à la direction de propagation, longitudinale : dans la même direction ; la célérité dépend du milieu, pas de la source, et ce n'est pas la vitesse d'un point ; τ = d/v ; y_M(t) = y_S(t − τ), film décalé vers la droite, photo retournée ; oscillogramme : deux débuts, écho : deux trajets. Renvois piège par piège (§8). | |

---

## 5. Quatre étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `ou-pari` · pari de prédiction, premier pari de la figure-clé (étape 7)

- **Partie** : La bosse avance. **Scène** `corde`, jeu `corde`,
  `set: { geste: 'bosse', t0: 0, t: 0.20, photo: [0.20], front: 1, rub: [], film: 0, ys: 0, lect: 0 }`. Titre « Où
  sera la bosse ? » ; sous-titre « photo à t = 0,20 s ». La corde figée : la bosse occupe 0 à 0,80 m, la main revenue
  au repos ; sous elle, la photo (axe x de 0 à 4,0 m, gradué tous les 0,40 m) avec la cote du front « 0,80 m ».
  **Aucune vitesse écrite.**
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'étape précédente (`son` : le son est longitudinal).
  Rien n'a encore dit que la perturbation avance à vitesse constante.
- **Texte** : « La main a secoué à t = 0. Voici la corde à t = 0,20 s : la main vient de finir son geste. Le
  [[front|front]] est le point le plus avancé atteint par la perturbation. On photographiera de nouveau la corde à
  t = 0,40 s. »
- **Question** (`BET`, ordre de l'auteur, ✓ en 3) : « À t = 0,40 s, le front sera… »
  1. « à 0,80 m » · fb : « Tu penses que la bosse s'arrête quand la main s'arrête. La main a fini à 0,20 s, mais la
     perturbation continue : chaque point la passe au suivant. »
  2. « à 1,20 m » · fb : « Tu penses que la bosse ralentit en s'éloignant. Regarde la seconde photo : en 0,20 s de
     plus, elle a encore fait 0,80 m. »
  3. « à 1,60 m » · fb : « Oui : en 0,20 s de plus, elle a parcouru encore 0,80 m. »
- **Révélation** : `seq` t : 0,20 → 0,40 (1 000 ms à l'écran, ralenti ×5), la bosse avance sans se déformer ; puis
  `photo: [0.20, 0.40]`, la seconde photo sous la première, front coté « 1,60 m » (l'étiquette après le trait).
- **Après** : « En deux fois plus de temps, deux fois plus loin : la perturbation avance à vitesse constante. Ici, la
  corde ne déforme pas la bosse. » Le mot « progressive » n'est **pas** dit ici : sa seule définition est à
  `premier-pari` (« sans se déformer » n'en fait pas partie : une onde qui s'amortit ou se déforme dans un milieu
  dispersif reste progressive, 1.1.2.6).
- Conceptions : (2) `celerite-depend-source` (forme « la distance la ralentit »), leurre principal ; (1) même
  conception, forme « la source arrêtée, l'onde s'arrête ». Capacité 1.1.1.1. Le fait sert à `celerite` (8) et
  revient dans `premier-pari` (12).

### 5.2 `film-pari` · pari central de la figure-clé (étape 14)

- **Partie** : Le film d'un point. **Scène** `corde`, jeu `corde`,
  `set: { geste: 'bosse', t0: 0.40, t: 0, rub: [{ x: 1.2, l: 'M' }], film: 'M', ys: 'grand', ym: 0, dec: 0, lect: 0 }`.
  Titre « Le film de M » ; sous-titre « M à 1,20 m · τ = 0,30 s ». Sous la corde, les axes d'un film : t de 0 à
  1,4 s (gradué tous les 0,10 s, chiffré tous les 0,20 s), y de 0 à 3,0 cm ; **la courbe y_S(t) de la main est
  tracée à l'encre** (une bosse de 0,40 à 0,60 s) : c'est la donnée. La courbe de M est absente. Les deux réponses
  « gauche » (bosse de 0,10 à 0,30 s) et « droite » (de 0,70 à 0,90 s) tombent sur l'axe : la figure n'élimine aucun
  leurre.
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'étape précédente (`tau` : C démarre à 0,50 s) et
  `premier-pari` (B, à 1,20 m, démarre 0,30 s après la secousse). **Rien ne dit dans quel sens un retard déplace une
  courbe** ; le `sav-test` (« f(t − 2) est décalé vers la droite ») est loin, et le lien reste à faire. t₀ = 0,40 s
  diffère de τ = 0,30 s : aucun nombre de l'écran ne se lit comme la réponse.
- **Texte** : « En bas, le film de la main : son [[elongation|élongation]], sa hauteur au-dessus du repos, au fil du
  temps. Cette fois, la main secoue à t = 0,40 s. On va filmer M de la même façon. »
- **Question** (`BET`, ordre de l'auteur, ✓ en 3) : « Sur ces axes, la courbe de M sera… »
  1. « la même bosse, décalée de 0,30 s vers la gauche » · fb : « Tu as mis M en avance sur la main : ta courbe fait
     bouger M dès 0,10 s, alors que la main ne secoue qu'à 0,40 s. M ne peut pas bouger avant elle. »
  2. « la même bosse décalée de 0,30 s, puis répétée sans fin » · fb : « Tu penses qu'une fois atteint, M continue
     d'osciller. La main n'a donné qu'une secousse : M n'en refait qu'une. »
  3. « la même bosse, décalée de 0,30 s vers la droite » · fb : « Oui : M refait le geste de la main, plus tard de
     0,30 s. Plus tard, c'est plus à droite. »
- **Révélation** : `seq` t : 0 → 1,0 (5 000 ms à l'écran), la corde et le film se tracent ensemble ; la courbe de M
  (accent) reste plate jusqu'à 0,70 s, puis la bosse ; puis `dec` 0 → 1 (700 ms) : la double flèche de 0,40 à 0,70 s
  sur l'axe du temps, du début de y_S au début de y_M, étiquette « τ = 0,30 s » à la fin.
- **Après** (`fort`) : « Le film de M est celui de la main, décalé de τ vers la droite. »
- Conceptions : (1) `retard-relation-fausse` (forme y_S(t + τ)), leurre principal ; (2) `periodicite-hors-cadre`.
  Capacité 1.1.1.4. Le fait revient dans `relation` (15, avec la tournure du sujet), `glisse-M` (16), `sens` (19),
  `q3` (31) et `retour` (23).

### 5.3 `sens` · question, le piège de la photo (étape 19)

- **Partie** : La photo de la corde. **Scène** `corde`, jeu `corde`,
  `set: { geste: 'bosse', t0: 0, t: 0.35, photo: [0.35], rub: [{ x: 1.2, l: 'M' }], ys: 'coin', film: 0, lect: 0 }`.
  Titre « Le mouvement de M » ; sous-titre « photo à t = 0,35 s · v = 4,0 m·s⁻¹ ». La corde figée : bosse de 0,60 à
  1,40 m, sommet à 1,00 m ; M à 1,20 m, à 1,5 cm ; une flèche « sens de propagation » vers la droite ; en coin, le
  graphe y_S(t) de la bosse.
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'`apres` de `photo-pari` (« en allant de S vers le
  front, on remonte le temps du geste »). Ce dernier est la méthode, pas la réponse : il faut encore situer M par
  rapport au sommet et le relier au geste. Aucune phrase ne situe M sur la bosse ; le titre ne contient aucun verbe
  de mouvement. La photo ne montre aucun mouvement.
- **Texte** : « La main a fait sa secousse à partir de t = 0. Voici la corde photographiée à t = 0,35 s. »
- **Question** (Q, options mélangées) : « À cet instant, M… »
  1. ✓ « monte » · fb : « Oui : τ = 1,20/4,0 = 0,30 s, donc y_M(0,35) = y_S(0,05). À 0,05 s, la main montait. »
  2. ✗ « descend » · fb : « Tu as lu la pente de la photo comme un mouvement. L'axe de la photo est une distance : M
     refait le geste de la main avec 0,30 s de retard. » · indice : « τ = 0,30 s pour M. Que faisait la main à
     0,35 − 0,30 s ? »
  3. ✗ « est immobile » · fb : « Tu lis la photo comme un état figé. Elle arrête l'image, pas la corde : à cet
     instant, M est en plein geste. » · indice : « Cherche ce que faisait la main 0,30 s plus tôt. »
- **Révélation** : en coin, un petit film de M (y_M(t) de 0,30 à 0,50 s) ; le point de t = 0,35 s se marque sur la
  montée (accent), avec « 1,5 cm ».
- **Après** : « Le côté avant de la bosse monte, le côté arrière descend : le front refait le début du geste. Au
  bac, la photo est « l'aspect » de la corde ou « une coupe verticale » de la surface de l'eau à un instant t
  (2017 N). »
- Conceptions : (2) `photo-film-confondus` (pente lue comme mouvement), leurre principal ; (3) même conception,
  forme « la photo est un état figé ». Capacités 1.1.1.4, 1.1.1.6. Le geste sert au gabarit 3 (sens du mouvement d'un
  point) et au gabarit 4 (aspect de la corde).

### 5.4 `bac2-l` · dérivation avec une ligne choisie (étape 27)

- **Partie** : Au bac. **Scène** `courbe`, jeu `bac24r`, `set: { fig1: 1, fig2: 1, rep: 1 }`. Titre « Sujet 2024 R,
  Ex. 2 » ; sous-titre « d = 2,85 m · v = 340 m·s⁻¹ · τ = 2,0 ms ». La figure 1 redessinée (M1 à gauche, l'émetteur
  entre les deux, M2 à droite ; cotes ℓ et d ; « schéma non à l'échelle ») ; la figure 2 avec la double flèche de
  `bac2-tau`.
- **Ce que l'élève a sous les yeux** : la figure ; la question 4 citée (« Déterminer la valeur de ℓ. ») ; τ = 2,0 ms,
  trouvé à l'étape précédente. Aucune expression de τ en fonction de ℓ n'est écrite.
- **`deriv`** (deux lignes, puis la troisième se choisit) :
  1. le son atteint M1 au bout de t₁ = ℓ/v · r : « trajet émetteur → M1 »
  2. il atteint M2 au bout de t₂ = (d − ℓ)/v · r : « trajet émetteur → M2 »
- **Question** (`pari` avec `ok`, donc options mélangées, cachée jusqu'à la 2ᵉ ligne) : « τ, retard de M2 sur M1 : »
  1. ✓ « τ = (d − 2ℓ)/v » · fb : « Oui : τ = t₂ − t₁, la différence de deux trajets. »
  2. ✗ « τ = (2ℓ − d)/v » · fb : « Tu as pris le retard de M1 sur M2. (A) est à gauche de (B) : M1 reçoit le son en
     premier. » · indice : « τ est positif ici : lequel des deux trajets est le plus long ? »
  3. ✗ « τ = d/v » · fb : « C'est le montage où les deux micros sont du même côté. Ici l'émetteur est entre eux :
     compare les deux trajets. » · indice : « τ compare deux arrivées : t₂ − t₁. »
- **Après** : `tex` τ = (d − 2ℓ)/v ; `html` : « ℓ se tire de cette relation à la question suivante. »
- Conceptions : (2) +7, leurre principal ; (3) `deux-trajets-un-seul` (forme « le banc de `montage` appliqué à un
  autre montage » ; d/v = 8,4 ms ≠ 2,0 ms, B3 tenu). Capacité 1.1.1.5. Une ligne choisie de plus à `bac2-tau` et à
  `bac2-num` : l'élève choisit trois lignes de la copie (B6).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/ondes-mecaniques-progressives/items.yaml` (préfixe `mc.physics.pc_omp.`) ; bible O1 ; ajoutées
ici (+), avec leur raison. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| Conception (slug) | Source | Étape qui la confronte (leurre) |
|---|---|---|
| l'onde transporte la matière (`onde-transporte-matiere`) | items ; bible | `ruban-pari`, `ce-qui-voyage`, `ressort-pari` |
| l'onde ne transporte pas d'énergie (`onde-sans-energie`) | items | `ce-qui-voyage` |
| une onde mécanique dans le vide (`onde-sans-milieu`) | items ; bible | `vide-pari` ; `bac-ed` (1.2, commentée) |
| transversale et longitudinale mal classées (`confusion-transversale-longitudinale`) | items | `ressort-pari`, `q2` |
| la célérité dépend de la source, de la distance ou du temps (`celerite-depend-source`) | items ; bible | `ou-pari` (deux formes), `ample-pari`, `rappel` |
| la célérité est la vitesse d'un point (`celerite-est-vitesse-point`) | items ; bible | `deux-vitesses` |
| relation du retard fausse : v/d, d·v, instantané, t + τ, y_S(t) − τ, montée sans longueur (`retard-relation-fausse`) | items ; bible | `celerite`, `premier-pari`, `tau`, `film-pari`, `relation`, `rappel`, `photo-pari`, `q3` |
| front d'onde à 1, 2, 3 dimensions (`front-onde-dimension`) | items | gabarit 2 (le diamètre du cercle pris pour la distance parcourue) ; fiche `front` |
| le son transversal, ou de nature changeant avec le milieu (`son-nature`) | items | `son` (deux leurres), `q2` |
| la périodicité appliquée à une secousse (`periodicite-hors-cadre`) | items | `film-pari` |
| photo et film confondus (`photo-film-confondus`) | items ; bible | `photo-pari`, `sens` (deux leurres) |
| deux trajets traités comme un seul (`deux-trajets-un-seul`) | items ; bible (écho) | `montage`, `echo-pari`, `bac2-l`, `q1` |
| mauvais repères sur un oscillogramme (`oscillogramme-mauvais-reperes`) | items ; bible (piège de copie) | `oscillo`, `bac`, `bac2-tau` |
| +1 la célérité est propre à l'onde : « le son va à 340 m·s⁻¹ » partout | ajoutée (bible : « dans le vide avec la célérité v = 340 m/s », SM 2026) | `colladon-pari` |
| +2 un milieu plus dense freine l'onde | ajoutée | `colladon-pari` |
| +3 le retard compté depuis un autre point que la source | ajoutée | `premier-pari` |
| +4 centimètres non convertis | ajoutée (bible, prérequis) | `tau`, `deux-vitesses` |
| +5 translation : f(t − 2) décalée à gauche, ou lue comme f(t) − 2 (vers le bas) | ajoutée (bible, prérequis) | `sav-test` |
| +6 isoler une inconnue : signe ou facteur oublié | ajoutée | `bac2-num` |
| +7 le retard pris dans le mauvais sens (de M2 vers M1) | ajoutée | `bac2-l` |
| +8 au bac, se servir d'une valeur que l'exercice fait trouver plus loin | ajoutée (bible : « piège de copie ») | `bac` |
| +9 bornes mêlées : une distance depuis t = 0 divisée par une durée entre deux photos | ajoutée (`spec-scene-corde.md` S3) | `celerite` |
| +10 le retard se mesure entre deux capteurs quelconques : leur place par rapport à la source ne compte pas | ajoutée (1.1.1.7 : le schéma est à proposer) | `montage` |

**Un leurre principal par pari** (B5) : `ruban-pari` `onde-transporte-matiere`, `vide-pari` `onde-sans-milieu`,
`ressort-pari` `confusion-transversale-longitudinale`, `ou-pari` `celerite-depend-source` (distance),
`ample-pari` `celerite-depend-source` (amplitude), `colladon-pari` +1, `premier-pari` `retard-relation-fausse`
(instantané), `film-pari` `retard-relation-fausse` (t + τ), `photo-pari` `photo-film-confondus`, `echo-pari`
`deux-trajets-un-seul`. Toutes les conceptions de la fiche bible (matière, célérité-source, célérité-point, photo et
film, τ = v/d, y_S(t + τ), écho, vide, largeur de salve, début et fin) ont un leurre. D'`items.yaml` : douze sur
treize dans la leçon, la treizième (`front-onde-dimension`) dans le gabarit 2.

---

## 7. Au bac (B6)

**Les sujets disponibles.** `docs/sujets/pc/ondes-mecaniques-progressives.md` a trois entrées vérifiées (2018 N,
2024 N, 2022 N). 2018 N ne sert pas d'exemple : le nombre de divisions de sa figure 2 n'est pas lu (« à lire sur le
scan », l. 66 ; §9.3 point 5). Le sas en ajoute six :

| Sujet | Lignes | Ce qu'il apporte | Rôle ici |
|---|---|---|---|
| 2022 N, Ex. 2, partie 1 | `pc/…progressives.md` l. 177-277 | vrai ou faux, Δt sur un écran à divisions (5 div mesurées au pixel), v | **exemple commenté** |
| 2024 R (RS 28F), Ex. 2 | `_incoming/pc-spc-2024-r.md` l. 234-319 | définition, vrai ou faux, τ (4 div mesurées au pixel), ℓ par deux trajets | **exemple complété** (Q3, Q4) ; Q1 à `q2` |
| 2022 R (RS 28F), Ex. 2, partie 1 | `_incoming/pc-spc-2022-r.md` l. 218-243 | τ lu sur le film de M (début de son mouvement), puis v = L/τ | gabarit 3 (forme « film de M donné ») |
| 2024 N, Ex. 2 | `pc/…progressives.md` l. 124-173 | v par deux rayons du front, t₂ | gabarit 2 |
| 2020 N, Ex. II, I-2 et I-5 ; 2017 N, Ex. II, Q4 | `pc/ondes-mecaniques-periodiques.md` l. 168-197 ; `_incoming/pc-2017-n.md` l. 561-589 | définition de « transversale » ; y_M(t) = y_s(t − τ) en QCM, avec τ chiffré en 2017 N | tournures (§3.3) ; `relation` ; gabarits 1 et 3 |
| 2021 R, Ex. 2 | `_incoming/pc-spc-2021-r.md` l. 230-294 | Δt = f(d), pente, nature du métal | gabarit 5 |
| 2015 R, Ex. 2, Ondes | `_incoming/pc-2015-r.md` l. 1095-1138 | deux photos d'une corde filmée, Δt, d, v | `celerite` ; gabarit 4 |
| 2011 R, Les ondes | `_incoming/pc-2011-r.md` l. 1104-1148 | y_B(t) en fonction de y_A ; écho dans une nappe | `q3` ; gabarits 3 et 6 |
| 2018 N, Ex. II | `pc/…progressives.md` l. 17-66 | τ entre deux milieux, V_p | gabarit 6 (valeurs tirées) |

2011 R précède la filière internationale ; 2015 R porte le code « RS 28 » sans « F » (l. 1) : ils comptent pour le
contenu, pas comme modèles de forme (§9.3 point 7).

### 7.1 L'exemple commenté : 2022 N, Exercice 2, partie 1 (1,25 point, barème imprimé)

Bac PC 2022, session normale (NS 28F). Barème imprimé 0,25 + 0,25 + 0,25 + 0,5. Données : L = 85 cm ; figure 2 :
grille de 10 colonnes sur 8 lignes, (a) au 2ᵉ trait vertical, (b) au 7ᵉ, double flèche « 0,5 ms » couvrant exactement
une division. Citations mot pour mot (l. 237-251) :
- énoncé : « Pour déterminer la célérité des ondes sonores dans l'air, on réalise le montage expérimental représenté
  sur le schéma de la figure 1. Ce montage est constitué d'un émetteur $E$ et d'un récepteur $R$ d'ondes sonores
  distants de $L = 85\ \text{cm}$. Une onde sonore émise par $E$, se propageant dans l'air, est reçue par $R$. »
  ; « On visualise à l'aide d'un système d'acquisition informatisé, à la fois, le signal (a) émis et le signal (b)
  reçu (figure 2). »
- « 1. Recopier le numéro de la question et répondre par vrai ou faux. » ; « 1.1. (0,25) L'onde sonore est une onde
  transversale. » ; « 1.2. (0,25) L'onde sonore ne se propage pas dans le vide. »
- « 2. (0,25) Déterminer la durée $\Delta t$ mise par le signal pour arriver au récepteur $R$. »
- « 3. (0,5) Calculer la célérité $v$ des ondes sonores dans l'air. »

Déroulé :
- `bac` : le premier geste de la question 2 (§4, trois options d'une seule action).
- `bac-ed` (D commenté) : 1.1 faux : le son est une onde longitudinale, la perturbation (compression, dilatation de
  l'air) se fait dans la direction de la propagation (r : `son`) ; 1.2 vrai : onde mécanique, il lui faut un milieu
  matériel (r : `vide-pari`) ; 2 : 1 division = 0,5 ms (la double flèche est un étalonnage) ; entre le début de (a) et
  celui de (b), 5 divisions ; Δt = 5 × 0,5 = 2,5 ms (r : deux débuts) ; 3 : v = L/Δt (expression littérale d'abord) ;
  v = 0,85/(2,5 × 10⁻³) = 340 m.s⁻¹. Barème 0,25 × 3 + 0,5 cité. Le décalage vertical de (b) n'a pas de sens
  physique : on ne le lit pas.

### 7.2 Le second exemple, que l'élève complète : 2024 R, Exercice 2 (1,25 point sur 2,5, barème imprimé)

Bac PC 2024, session de rattrapage (RS 28F). Barème imprimé 0,25 + 1 + 0,5 + 0,75 ; la leçon traite les questions 3
(0,5) et 4 (0,75) ici, et la question 1 (0,25) au bilan (`q2`). Données : d = 2,85 m, 0,5 ms par division,
v = 340 m.s⁻¹ ; figure 2 : décalage début-à-début et fin-à-fin de 4,00 divisions, mesuré au pixel. Citations mot pour
mot (l. 249-270) :
- énoncé : « On réalise l'expérience suivante avec deux microphones M1 et M2 distants de $d = 2{,}85\ \text{m}$ et
  reliés aux voies A et B d'un oscilloscope à mémoire. Entre ces deux microphones, un émetteur produit des salves de
  son. L'émetteur est à la distance $\ell$ du microphone M1. L'émetteur, M1 et M2 sont alignés. (Figure 1). » ; « Les
  oscillogrammes obtenus sur les deux voies A et B de l'oscilloscope sont représentés sur la figure 2. La sensibilité
  horizontale de l'oscilloscope est réglée à $0{,}5\ \text{ms}$ par division. » ; « **Donnée :** La célérité du son
  dans l'air est $v = 340\ \text{m.s}^{-1}$. »
- « 1. (0,25 pt) Définir une onde mécanique longitudinale. » (à `q2`)
- « 3. (0,5 pt) Déterminer le retard temporel $\tau$ avec lequel le son arrive en M2 par rapport à M1. »
- « 4. (0,75 pt) Déterminer la valeur de $\ell$. »

**Les lignes que l'élève choisit** (B6, trois) : la lecture τ = 2,0 ms (`bac2-tau`), l'expression τ = (d − 2ℓ)/v
(`bac2-l`), la valeur ℓ ≈ 1,1 m (`bac2-num`). La question 2 du sujet n'est pas citée : 2-b porte sur la diffraction
(leçon suivante). La figure 1 du sujet n'est pas à l'échelle (l. 285-287) : la leçon garde sa disposition et écrit
« schéma non à l'échelle » (§9.3 point 9).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Aucun point de barème n'est inventé : ceux-ci sont
imprimés dans les sujets ; aucune phrase sur ce que fait « le correcteur ».

---

## 8. Les exercices générés (`components/pilote/exercices/ondes-progressives.js`), six gabarits

Format de `exercices/modele.js` : réponse calculée, chaque piège porte `fb` et `erreur` (slug du §6), chaque question
`sujet`. **Capacités** : mêmes ids pour `pc-pc`, `pc-sm`, `pc-svt` (1.1.1.1 à 1.1.1.7). **Tolérances** : calcul depuis
des valeurs imprimées, `tol.rel` 0,02 ; lecture d'un écran à divisions, les débuts de salve tombent **sur des traits**
(lecture exacte, tolérance d'une demi-division au plus si le gabarit le dit) ; lecture d'une photo, les fronts tombent
sur des graduations de la règle, `tol.rel` 0,12, et toute question calculée depuis cette lecture hérite de la même
tolérance. **Rejet** : un piège à moins de 2 % de la réponse, une coïncidence de chiffres. **Jamais** une question ne
redonne une valeur qu'une question précédente fait trouver (pas de « Vérifier que v = … » après une lecture).
**Arrondi** : chaque valeur affichée est arrondie explicitement au nombre de chiffres significatifs des données, et
un tirage dont la réponse ou un piège tombe sur une demi-unité du dernier chiffre est rejeté.

**Niveaux d'habileté du cadre** (PC p. 18, `pc-pc.yaml` l. 43-56 ; SM `pc-sm.yaml` l. 46-55 ; SVT `pc-svt.yaml`
l. 49-58) : **R** « Utilisation des ressources (connaissances et savoir-faire) », **E** « Application d'une solution
expérimentale », **P** « Résolution de problème ». Poids de tirage : PC R 50 / E 15 / P 35 ; SM 45 / 15 / 40 ; SVT
60 / 15 / 25, répartis également entre les gabarits d'un niveau.

| # | id | Niveau | Tirage et réponse | Capacités | Pièges |
|---|---|---|---|---|---|
| 1 | `ondes-nature` | R, niveau 1 | QCM et vrai ou faux tirés (formes 2020 N I-1 à I-3, 2021 R 1, 2022 N 1, 2024 R 1 et 2 a, c, d) : transport d'énergie ou de matière ; milieu matériel ; classer une onde, situations prises dans les sujets seulement (corde secouée, ressort comprimé, son, ultrasons, barre frappée de 2021 R) ; la célérité dépend du milieu, pas de l'amplitude ; « définir une onde longitudinale » ou « transversale » (choisir la définition, tournure de 2020 N I-2) | 1.1.1.1, 1.1.1.2, 1.1.1.3 | `onde-transporte-matiere` ; `onde-sans-energie` ; `onde-sans-milieu` ; `confusion-transversale-longitudinale` ; `son-nature` ; `celerite-depend-source` ; `celerite-est-vitesse-point` |
| 2 | `ondes-retard` | R, niveau 1 | d ∈ [0,2 ; 50] m ou cm, v ∈ {1,5 ; 4,0 ; 340 ; 1 450 ; 5 000} m·s⁻¹, τ en s, ms ou µs : calculer τ, d ou v. **Forme 2024 N** : deux rayons r₁, r₂ (cm) du front d'onde circulaire et l'écart t₂ − t₁ : v, puis t₁ ou t₂ | 1.1.1.5, 1.1.1.6 | v/d et d·v (`retard-relation-fausse`) ; cm, ms, µs non convertis (+4) ; r₂/(t₂ − t₁) (+9) ; diamètre pris pour la distance parcourue, v doublée (`front-onde-dimension`) |
| 3 | `ondes-relation` | R, niveau 2 | un geste de source tiré (bosse, rampe, crête puis creux), son graphe y_S(t) quadrillé ; d, v : instant où M démarre et s'arrête ; y_M(t) en fonction de y_S avec τ chiffré (**forme 2017 N**, QCM y_S(t ∓ …)) ; élongation de M à un instant ; M monte, descend ou est au repos ; **forme 2011 R** : y_B(t) en fonction de y_A ; **forme 2022 R** : le film de M est donné (perturbation unique, pas la sinusoïde du sujet), M à L de S : lire τ au début du mouvement de M, puis v = L/τ | 1.1.1.4, 1.1.1.5, 1.1.1.6 | t + τ, y_S(t) − τ (`retard-relation-fausse`) ; τ en puissance de dix fausse (+4) ; retard oublié (`retard-relation-fausse`) ; pente de la photo lue comme mouvement (`photo-film-confondus`) ; y_S(t) = y_M(t − τ), retard pris de M vers la source (+7) ; M oscille sans fin (`periodicite-hors-cadre`) ; τ lu à la fin du mouvement de M, ou v = τ/L (`retard-relation-fausse`) |
| 4 | `ondes-photos` | E, niveau 2 | **document** : deux photos d'une corde (**forme 2015 R**) : N images par seconde ∈ {20, 25, 50}, photos n° i et j, règle de 1 m ; Δt, distance parcourue, v. **Une fois sur deux**, une photo (« l'aspect de la corde à l'instant t₁ ») et le geste de la source : position du front (v·t₁), aspect de la corde parmi trois dessins (retourné, recopié, sans pente), amplitude | 1.1.1.6, 1.1.1.3, 1.1.1.5 | (j − i + 1)/N, photos comptées au lieu des intervalles (+9) ; distance depuis S au lieu du déplacement (+9) ; photo recopiée (`photo-film-confondus`) ; montée sans longueur, t₁/v (`retard-relation-fausse`) |
| 5 | `ondes-oscillo` | E, niveau 2 | **document** : deux salves sur un écran 10 × 8, « sensibilité horizontale » ∈ {0,1 ; 0,2 ; 0,5 ; 1 ; 2} ms/div, salves larges de 1 ou 2 divisions, débuts sur des traits ; d tirée : τ, v. **Une fois sur trois, forme 2021 R** : droite Δt = f(d) par l'origine, deux nœuds lisibles : v = inverse de la pente, puis le matériau dans une table. **Une fois sur quatre, montage** (QCM : choisir le schéma, où placer les deux récepteurs par rapport à l'émetteur, quoi mesurer) | 1.1.1.7, 1.1.1.6, 1.1.1.5 | largeur de salve, début et fin, étalonnage pris pour une durée (`oscillogramme-mauvais-reperes`) ; pente prise pour v (`retard-relation-fausse`) ; ms et cm non convertis (+4) ; capteurs de part et d'autre de l'émetteur (`deux-trajets-un-seul`) ; capteurs à la même distance de la source (+10) |
| 6 | `ondes-deux-trajets` | P, niveau 3 | trois formes tirées : **2024 R** (émetteur entre deux micros : τ lu, puis ℓ = (d − v·τ)/2) ; **2018 N** (même distance L dans deux milieux : τ = L(1/V₁ − 1/V₂) à établir par une ligne choisie, puis V₂) ; **écho**, application de 1.1.1.5 et non forme nommée par le cadre (sondeur, échographie, **forme 2011 R** : deux instants t₁, t₂ de deux réflexions, épaisseur L = v(t₂ − t₁)/2) | 1.1.1.5, 1.1.1.6 | un seul trajet, facteur 2 oublié ou inversé (`deux-trajets-un-seul`) ; retard pris dans le mauvais sens (+7) ; durées additionnées au lieu d'être soustraites (`deux-trajets-un-seul`) ; isolation fausse (+6) |

**Couverture (B7)** : 1.1.1.1 (1), 1.1.1.2 (1), 1.1.1.3 (1, 4), 1.1.1.4 (3), 1.1.1.5 (2, 3, 4, 5, 6), 1.1.1.6 (2, 3, 4,
5, 6), 1.1.1.7 (5). La leçon enseigne chacune (§1.2). Aucune n'exige λ ni une source périodique : 2017 N ne sert qu'en
sa question 4, avec un τ chiffré par le gabarit ; 2022 R qu'en ses questions 2 et 3, sur une perturbation unique.
**Renvois de `fin`** : matière, énergie, milieu, transversale et longitudinale → 1 ; τ = d/v, conversions, front →
2 ; y_M(t) = y_S(t − τ), sens du mouvement, film de M → 3 ; photos d'une corde → 4 ; oscillogramme, montage → 5 ;
écho, deux micros, deux milieux → 6.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

Corde (v = 4,0 m·s⁻¹, `bosse` 0,20 s, `rampe` 0,10 s puis maintien). `ruban-pari` : ruban à 1,20 m, il bouge de
0,30 à 0,50 s ; course de 1,0 s de corde, 5,0 s à l'écran. `ou-pari` : front à 4,0 × 0,20 = 0,80 m, puis
4,0 × 0,40 = 1,60 m ; à 0,20 s la bosse occupe 0 à 0,80 m (longueur 4,0 × 0,20) ; leurres 0,80 m (arrêt) et
4,0 × 0,20 + 0,40 = 1,20 m (ralenti de moitié). `celerite` : (1,60 − 0,80)/(0,40 − 0,20) = 4,0 ; leurres
1,60/0,20 = 8,0 et 0,20/0,80 = 0,25. `ample-pari` : front à 0,80 m, la bosse monte à 6,0 cm. `deux-vitesses` :
0,030/0,10 = 0,30 m·s⁻¹ ; leurres 4,0 (la célérité) et 3,0/0,10 = 30 (cm·s⁻¹ lus en m·s⁻¹). `premier-pari` :
0,40/4,0 = 0,10 s, 1,20/4,0 = 0,30 s ; leurres (1,20 − 0,40)/4,0 = 0,20 s (depuis A) et 0,10 s (instantané). `tau` :
2,00/4,0 = 0,50 s ; leurres 4,0/2,00 = 2,0 s, 200/4,0 = 50 s ; aucun ne vaut 0,50. `film-pari` (t₀ = 0,40 s) : y_S
bosse de 0,40 à 0,60 s, sommet à 0,50 s ; y_M plate jusqu'à 0,40 + 0,30 = 0,70 s, bosse de 0,70 à 0,90 s, sommet à
0,80 s ; leurre « gauche » : bosse de 0,10 à 0,30 s, entière sur l'axe ; t₀ ≠ τ. `relation` : 0,80 − 0,30 = 0,50 s,
la main au sommet. `glisse-M` : τ = 0,10 ; 0,20 ; … ; 0,70 s pour d = 0,40 ; 0,80 ; … ; 2,80 m (tous exacts au
centième, `corde.ts` §5.2) ; le film de M finit au plus à 0,40 + 0,70 + 0,20 = 1,30 s < 1,4 s. `rappel` :
2,40/4,0 = 0,60 s ; leurres 2,40/8,0 = 0,30 s et 2,40 × 4,0 = 9,6 s. `photo-pari` (`rampe`, t₁ = 0,25 s) : front à
1,00 m ; pente sur 4,0 × 0,10 = 0,40 m, de 0,60 à 1,00 m ; plateau 3,0 cm de 0 à 0,60 m ; leurre « sans pente » :
3,0 cm de 0 à 1,00 m. `sens` (`bosse`, t = 0,35 s) : bosse de 4,0 × (0,35 − 0,20) = 0,60 m à 1,40 m, sommet à
4,0 × (0,35 − 0,10) = 1,00 m ; y_M = y_S(0,05) = 1,5 cm, en montée.

Mesure. `oscillo` : 6 × 0,5 = 3,0 ms ; leurres 7 × 0,5 = 3,5 ms (début de A, fin de B), 1 × 0,5 = 0,5 ms ;
v = 1,02/0,0030 = 340 m·s⁻¹ (dans l'`apres` seulement). `echo-pari` : 1 500 × 0,080 = 120 m = 2L, L = 60 m (valeurs de
la leçon, v = 1 500 m·s⁻¹ dans l'eau de mer, donnée de l'énoncé).

Bac. 2022 N : 5 × 0,5 = 2,5 ms ; 0,85/0,0025 = 340 m.s⁻¹. 2024 R : 4 × 0,5 = 2,0 ms ; leurres 5 × 0,5 = 2,5 ms,
1 × 0,5 = 0,5 ms (salves d'environ une division, l. 293-304) ; `bac2-l` leurre d/v = 2,85/340 = 8,4 ms ≠ 2,0 ms ;
v·τ = 340 × 0,0020 = 0,68 m ; ℓ = (2,85 − 0,68)/2 = 1,085 → **1,1 m** (deux chiffres, ceux de τ ; 1,085 n'est jamais
affiché, son arrondi au centième dépendrait du flottant) ; leurres (2,85 + 0,68)/2 = 1,765 → 1,8 m et
2,85 − 0,68 = 2,17 → 2,2 m. Contrôle : 0 < 1,085 < d/2 = 1,425, cohérent avec (A) avant (B) (l. 318-319).

Bilan. `q1` : 1 500 × 0,40 × 10⁻³ = 0,60 m ; /2 = 0,30 m ; ×2 = 1,2 m. `q2` : sans nombre. **Aucun leurre ne coïncide
avec une réponse.**

**Les nombres qui reviennent** : 0,30 s est donnée (sous-titre) à `film-pari` et `relation` après avoir été la
réponse de `premier-pari`, et un leurre à `rappel` (dont la réponse est 0,60) ; 0,30 m·s⁻¹ (`deux-vitesses`) a une
autre unité ; 340 m·s⁻¹ est une donnée (`colladon-pari`, 2024 R) et un résultat seulement dans des `apres`
(`oscillo`) et l'exemple commenté, où l'élève ne la choisit pas. Les distances des micros diffèrent d'un exemple à
l'autre (1,02 m, 0,85 m, 2,85 m), comme les retards (3,0 ; 2,5 ; 2,0 ms).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `colladon-pari` (pari, B8) | **Affiché** : sur le lac Léman, Colladon et Sturm frappent une cloche sous l'eau en allumant de la poudre au même instant ; sur une barque éloignée, on mesure l'écart entre l'éclair et le son ; ils trouvent environ 1 435 m·s⁻¹ dans l'eau. **Non affichés** : l'année, la distance | [DOSITS, « The First Studies of Underwater Acoustics: The 1800s »](https://dosits.org/people-and-sound/history-of-underwater-acoustics/the-first-studies-of-underwater-acoustics-the-1800s) (lu le 2026-12-10 : « the underwater bell was struck simultaneously with ignition of gunpowder on the first boat » ; « observed 10 miles away on the second boat » ; « 1435 meters per second ») ; [Wikipédia, *Speed of sound*](https://en.wikipedia.org/wiki/Speed_of_sound) (« The first measurement of speed of sound in water was done by Jean-Daniel Colladon and Charles Sturm at Lake Geneva in 1826. ») ; réserve sur la date : A. Wirgin, [arXiv:1710.03777](https://arxiv.org/abs/1710.03777) (expériences datées de 1827) | [S] : mémoire de Colladon et Sturm non lu |
| 2. fiche `celerite` (sans pari) | En 1738, l'Académie des sciences mesure la célérité du son avec des tirs de canon : 332 m·s⁻¹ à 0 °C, sans vent | [Wikipédia, *Speed of sound*](https://en.wikipedia.org/wiki/Speed_of_sound) (lu le 2026-12-10 : « in 1738 used cannon as the source sound, and found that when there is no wind, the speed of sound at 0 °C was 332 m/s ») | [S] : rapport de l'Académie non lu |

[L] (légende) : aucune. Le séisme d'Al Haouz (bible O1, ③, [V]) n'est pas utilisé : aucun pari ne le demande, et la
bible demande de le raconter avec retenue. Les ondes sismiques (Mohorovičić, Lehmann) restent à la bible. La phrase
« dans l'eau, les molécules sont serrées » (`colladon-pari`) est une prise pour raisonner, pas un fait historique.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Colladon et Sturm** : l'année (1826 selon DOSITS et Wikipédia, 1827 selon Wirgin, premiers essais en 1825
   selon le Musée d'histoire des sciences de Genève, non lu : PDF illisible), la distance (« 10 miles » selon DOSITS ;
   d'autres récits diffèrent) et la valeur (1 435 m·s⁻¹ ; une source secondaire écrit 1 437,8). Le pari n'affiche ni
   année ni distance ; « environ 1 435 m·s⁻¹ » est [S].
2. **Académie 1738** : une seule source secondaire ; la fiche peut attendre.
3. **« L'aspect de la corde » au bac** : l'ancienne spec (`spec-scene-corde.md` §2.1) dit que c'est « la question
   de bac la plus répétée du chapitre ». **Aucun sujet transcrit ne demande de la dessiner** (recherche « aspect de la
   corde » dans `docs/sujets/` : rien) ; les photos de 2015 R et l'« aspect de la surface de l'eau » de 2024 N et 2019 N
   demandent une distance ou λ, pas un dessin. `photo-pari` et `sens` sont gardés pour 1.1.1.6 (documents) et pour
   la conception `photo-film-confondus` de la bible, pas pour une fréquence au bac (§10 point 5).
4. **La surface de l'eau « transversale »** : 2019 N Q1 attend une réponse (corrigé officiel non lu) ; les particules
   d'eau décrivent en réalité des orbites, pas un segment vertical. La leçon ne prend pas la surface de l'eau comme
   exemple de classement ; le gabarit 1 ne la tire pas tant que ce n'est pas tranché.
5. **2018 N, figure 2** : le nombre de divisions du décalage n'est pas lu sur le scan (transcription l. 65-66) ;
   `bank.yaml` (l. 48-53) utilise « 2 divisions » sans confirmation. Non utilisé dans la leçon ; le gabarit 6 tire
   ses propres valeurs.
6. **2011 R** : « Lecture graphique — à confirmer » pour τ = 1,5 ms (l. 1464) ; l'axe de la figure 4 imprime « t(s) »,
   d'où 780 m de nappe, peu vraisemblable (l. 1495-1502). Le sujet ne sert que de forme (gabarits 3 et 6, valeurs
   tirées) ; `q3` reprend la forme y_B(t) en fonction de y_A, sans ses nombres.
7. **Les entrées du sas** (2024 R, 2022 R, 2021 R, 2017 N, 2015 R, 2011 R) sont dans `_incoming/`. 2024 R porte
   l'exemple complété et `q2` : le promouvoir dans `docs/sujets/pc/ondes-mecaniques-progressives.md` avant la mise en
   ligne. 2015 R porte le code « RS 28 » (sans « F ») : filière et option à confirmer avant de le citer comme sujet
   BIOF.
8. **SM et SVT** : la bible cite SM 2026 N (huile d'olive, 1,75 pt) et SVT 2026 R (nappe de pétrole) [OFF-sujet],
   **non transcrits** ; cadre SVT [NC]. Les transcrire fonderait aussi l'écho comme forme d'examen (§1.3, §10 point 6).
9. **2024 R, figure 1** : non à l'échelle dans le sujet (ℓ/d ≈ 0,30 dessiné, 0,38 calculé). Redessiner à l'échelle
   de la valeur calculée donnerait la réponse de la question 4 à l'œil : la leçon garde la disposition du sujet et
   écrit « schéma non à l'échelle ». À confirmer par le relecteur.
10. **Prérequis** : la classe où la translation t ↦ f(t − a) est vue (bible O1 [À VÉRIFIER]) ; la lecture d'un
    oscillogramme avant la 2ᵉ Bac.
11. **Le réveil sous la cloche** (`vide-pari`) : physique standard ; avec une pompe réelle, le son ne disparaît pas
    tout à fait (le support vibre). L'option juste dit « de moins en moins fort », jamais « plus du tout ». Aucun nom
    ni date n'est affiché.
12. **v = 1 500 m·s⁻¹ dans l'eau de mer** (`echo-pari`) : valeur de la leçon, donnée de l'énoncé, présentée comme
    telle ; ordre de grandeur à confirmer.
13. **La définition d'une onde progressive** (`premier-pari`, `fin`) : reprise de la leçon minée
    (`content/pc/ondes-mecaniques-progressives/lesson.md` l. 27 et l. 291). **Non vérifiée sur un manuel marocain**
    (aucun n'est dans le dépôt) ; aucun sujet transcrit ne la demande mot pour mot. À confronter au manuel avant la
    mise en ligne ; si le manuel diffère, c'est sa formulation qui passe dans les deux étapes, à l'identique.
14. **La vitesse du ruban** (`deux-vitesses`, 0,30 m·s⁻¹) suppose une montée à vitesse constante (geste `bosse`
    triangulaire) : à vérifier dans `corde.ts` ; si la montée y est arrondie, le texte dit « en moyenne ».

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La scène nouvelle `corde`** (cinq jeux : `corde`, `ressort`, `cloche`, `lac`, `sonde`). Sans elle, la
   figure-clé se fait sur une `courbe` adaptée (photo et film comme courbes), et les quatre autres jeux deviennent
   des dessins fixes (§3.4). Un seul type à cinq jeux, ou `corde` seule nouvelle et le reste en dessins fixes ? La
   géométrie existe déjà dans l'autre moteur (`corde.ts`), ce qui réduit le coût.
   **Tranchée le 2026-12-10 (le propriétaire a délégué la décision à la séance principale) : un seul type `corde` à
   cinq jeux**, parce que les ondes périodiques et la propagation de la lumière le reprendront, comme `mobile`
   pour la mécanique. Les autres points de ce §10 gardent le choix par défaut du plan.
2. **Le découpage** : cette leçon, puis `/pilote/ondes-periodiques` (squelette au §1.5), qui prend aussi λ (SM) et
   l'état de vibration (SVT seulement ; « pour aller plus loin » en PC et SM). Une ligne à ajouter à la file.
3. **Valeurs** : celles de `corde.ts` (v = 4,0 m·s⁻¹, bosse et rampe de 3,0 cm en 0,10 s, ralenti ×5, exagération
   ×20 déclarés) ; rubans à 0,40, 1,20, 2,00, 2,40 m ; main décalée à t₀ = 0,40 s dans les trois étapes du film ;
   banc à 1,02 m et 6 divisions ; sondeur 80 ms et 1 500 m·s⁻¹.
4. **Les exemples du bac** : 2022 N commenté (fichier de la notion, vérifié) ; 2024 R complété et sa Q1 au bilan
   (sas, vérifié, à promouvoir). 2018 N écarté tant que sa figure n'est pas lue.
5. **La photo de la corde** (`photo-pari`, `sens`) : deux étapes gardées, bien que la fréquence au bac ne soit pas
   établie (§9.3 point 3) ; `sens` est la seule question qui affronte `photo-film-confondus` sur une lecture et non
   sur un dessin, et ses indices ont été retirés (§12).
6. **L'écho dans la leçon** (`echo-pari`, `q1`, gabarit 6) : présenté comme une **application** de 1.1.1.5, pas
   comme une forme que le cadre nomme. Le garder ainsi, ou transcrire d'abord SVT 2026 R et SM 2026 N pour le fonder ?
7. **Route et fichiers** : `/pilote/ondes-progressives`, fichiers `ondes-progressives-*.js`, gabarits
   `exercices/ondes-progressives.js`.
8. **Unités** : « m·s⁻¹ » hors citations, « m.s⁻¹ » dans les citations (comme `lois-de-newton`, décision 10). Tous les
   sujets BIOF relevés impriment « m.s⁻¹ » ; écrire comme eux partout est une décision pour l'ensemble des leçons.
9. **Notation** : y_S (cadre) partout, y_s gardé dans la citation de 2020 N.
10. **Colladon** : afficher « 1826 » ? Le plan ne l'affiche pas tant que la date n'est pas tranchée (§9.3 point 1).

---

## 11. Défauts des plans précédents : comment ce plan les tient

D'après `rlc-libre.md` §12, `lois-de-newton.md` §11 et `.claude/skills/lecon-pilote/SKILL.md` §2. À relire étape par
étape pendant l'écriture.

- **La réponse lisible avant la question** : chaque ligne du §4 liste ce qui est à l'écran. Points sensibles
  traités : aucune vitesse écrite avant `celerite` ; aucun nom de partie ne donne une réponse (« Corde et ressort »,
  « La bosse avance ») ; `ou-pari` ne montre que la première photo ; `premier-pari` n'a aucun chronomètre ni rapport
  de distances dans le texte ; `tau` masque la règle ; `film-pari` dessine y_S (la donnée) mais pas y_M, et ses deux
  réponses « gauche » et « droite » tiennent sur l'axe ; `relation` cache l'étiquette ; `rappel` n'écrit pas v ;
  `photo-pari` garde la corde plate ; `sens` ne montre aucun film, ne situe pas M sur la bosse et n'a pas de verbe
  dans son titre ; `oscillo` n'a ni flèche entre les salves ni d ; `bac2-tau` n'affiche pas la question 4 ; `bac2-num`
  n'a pas ℓ ; la figure 1 de 2024 R garde la disposition du sujet (§9.3 point 9) ; « longitudinale » ne paraît
  qu'après `ressort-pari` ; « énergie » qu'après `ce-qui-voyage` ; « progressive » qu'après `premier-pari` ; « dans un
  milieu matériel » qu'après `vide-pari`.
- **Le vocabulaire (B10)** : chaque mot a sa fiche à son premier emploi (§3.3) ; perturbation, front, élongation et
  salve sont définis dans le texte de l'étape qui les emploie la première.
- **Le pari dont la figure tranche** : dans les trois paris de la figure-clé, la course n'est lancée qu'à la
  révélation ; aucune trace d'une course précédente ne reste (sauf le fantôme de `ample-pari`, qui est la
  référence et pas la réponse) ; aucun leurre n'est rendu impossible par les axes.
- **Les options** : nues dans toutes les questions de la leçon ; même patron dans les trois (une valeur précise
  contre des valeurs précises, deux parties contre deux parties) ; aucune n'est la seule à porter un nombre, une
  justification ou une queue ; aucune ne reprend les mots du texte ; seules les copies du bilan portent une raison,
  dans les trois options ; longueurs voisines (A5) ; aucun oui / non ; `bac` : trois actions.
- **L'ordre des options** : fixé pour les dix paris (§4, tableau), mélangé par le moteur pour les questions ; au
  bilan, « aucune » est juste une fois sur trois.
- **Les étiquettes B5** : chaque leurre du §4 porte un slug du §6 ou un « + » du §6, et le §6 renvoie à l'étape.
- **Les nombres** : tous recalculés par `ondes-progressives-outils.js`, arrondis explicitement ; un même nombre n'est
  pas la réponse de deux étapes voisines (§9.1) ; t₀ ≠ τ ; les débuts de salve tombent sur des traits.
- **Le mouvement** : un seul geste par course ; la corde ne bouge jamais hors d'une révélation ; le bout amorti est
  dit une fois ; la photo ne s'anime pas (c'est un instant figé) ; une étiquette (« τ = 0,30 s », « 1,60 m ») après le
  trait qu'elle nomme ; ralenti et exagération écrits sur l'image.
- **Le bac** : citations copiées depuis `docs/sujets/`, jamais reformulées ; barèmes imprimés seulement ; 2024 R
  signalé comme venant du sas ; la tournure du sujet posée à côté du mot de la leçon (§3.3).
- **Les formules à 390 px** : τ = (d − 2ℓ)/v et y_M(t) = y_S(t − τ) tiennent sur une rangée ; 2ℓ = d − v·τ et la
  valeur de ℓ sur deux ; l'auteur passe `pilotes-parcours --ecran 390x844` et regarde `relation`, `bac2-l`,
  `bac2-num`.

---

## 12. Critiques traitées (révision du 2026-12-10)

**Ce qui a changé.**
- **Définition d'une onde progressive (1.1.1.3)** : une seule, celle de la leçon minée, à `premier-pari`, reprise mot
  pour mot dans `fin` ; « sans se déformer » sort de `ou-pari` (« ici, la corde ne déforme pas la bosse ») ; la
  définition d'une onde mécanique passe de `ce-qui-voyage` à `vide-pari` ; §11 corrigé.
- **`film-pari`** : la main secoue à t₀ = 0,40 s (et non 0,30 s comme proposé, pour que t₀ ≠ τ) ; les réponses
  « gauche » et « droite » tombent sur l'axe ; fb ✗1 en termes physiques ; `relation`, `glisse-M` (0,40 à 2,80 m) et
  §9.1 recalculés ; élongation définie ici.
- **Position de la bonne option** fixée pour les dix paris (§4) ; `ou-pari` « à 0,80 m · à 1,20 m · à 1,60 m » ;
  `premier-pari` chiffré « 0,30 · 0,20 · 0,10 s », sans rapport dans le texte.
- **Indices retirés** : `ressort-pari` (partie « Corde et ressort », options nues), `sens` (titre, phrase « côté
  avant », leurre « est immobile »), `vide-pari` (définition déplacée, scène « Un réveil sous cloche »), `oscillo`
  (d après la réponse), `rappel` (sans v), `tau` (règle masquée).
- **Options refaites au même patron** : `ce-qui-voyage` (« perturbation », mot du cadre, défini dans le texte ; perle
  ajoutée au jeu), `son`, `photo-pari`, `ample-pari`, `colladon-pari` (avec une prise dans le texte), `bac`
  (l'étalonnage pris pour Δt), `sav-test` (« vers le bas »), `bac2-l` (τ = d/v).
- **`deux-vitesses`** : un calcul (0,30 · 4,0 · 30 m·s⁻¹), deux flèches au §3.1 comme au §4.
- **`bac2-num`** : ℓ ≈ 1,1 m, leurres 1,8 et 2,2 m, arrondi explicite ; règle d'arrondi ajoutée au §8.
- **`montage` et 1.1.1.7** : l'étape fait choisir le schéma (place des récepteurs, voies A et B) ; 1.1.1.7 retirée de
  `bac` et `oscillo` ; conception +10 ajoutée ; salve définie ici.
- **Bilan** : `q2` devient une copie juste de 2024 R Q1 (« Définir une onde mécanique longitudinale ») ; « aucune »
  est la bonne réponse une fois.
- **Fidélité** : `apres` de `ressort-pari` et `son` dans la tournure de 2020 N I-2 ; tournures des sujets dans les
  `apres` (aspect, coupe verticale, « reprend le même mouvement », sensibilité horizontale) ; front défini dans ses
  deux sens, avec le leurre de `front-onde-dimension` dans le gabarit 2 ; état de vibration réservé à la SVT ; 2022 R
  ajouté (§3.3, §7, gabarit 3) ; niveaux d'habileté nommés et cités d'après le cadre, p. 18 ; réserve SVT et SM
  explicite ; amplitude dans l'`apres` de `photo-pari` ; écho présenté comme application ; « ola » retirée du
  gabarit 1 ; front de l'air nommé « pour comparer » dans `lac`.

**Ce qui n'a pas été suivi, et pourquoi.**
- **`montage`, leurre « le décalage entre l'émetteur et le micro 2 »** (pédagogie) : les deux critiques divergent ;
  le cadre tranche (1.1.1.7 : « Proposer le schéma d'un montage »). L'étape porte sur le schéma, et « quoi mesurer »
  passe dans le texte et l'`apres`.
- **`ce-qui-voyage`, « une déformation »** (pédagogie) : le cadre dit « perturbation » (annexe 1.1) ; le mot est
  gardé et défini dans le texte avant la question, pour tenir B10.
- **`glisse-M` transformé en pari** (pédagogie, à discuter) : `rappel`, une étape plus loin, pose la même question
  (où démarre un ruban à 2,40 m) ; un pari dans la manipulation la doublerait, et la leçon perdrait sa seule
  manipulation libre.
- **`tau`, piège des unités déplacé vers v en cm·s⁻¹** : la règle est masquée à la place ; v = 4,0 m·s⁻¹ est connue
  depuis la partie 4, et la réécrire en cm·s⁻¹ ajouterait un second changement. Le leurre 50 s reste grossier ; son fb
  renvoie à l'ordre de grandeur.
- **« Vérifiée sur le manuel marocain »** (pédagogie) : aucun manuel n'est dans le dépôt ; la définition vient de la
  leçon minée (source donnée par la critique de fidélité) et reste à confronter (§9.3 point 13).
- **Unités « m.s⁻¹ » partout** (fidélité, à discuter) : laissé au propriétaire, pour toutes les leçons (§10 point 8).
- **Transcrire SVT 2026 R et SM 2026 N** pour fonder l'écho : hors de ce plan (aucun autre fichier modifié) ; noté au
  §9.3 point 8 et au §10 point 6.
