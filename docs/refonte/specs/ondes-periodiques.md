# Spec v3 : les ondes mécaniques progressives périodiques (`pc/ondes-mecaniques-periodiques`)

> Plan d'auteur pour la leçon pilote `/pilote/ondes-periodiques` (dossier de contenu
> `content/pc/ondes-mecaniques-periodiques/`, fichiers `ondes-periodiques-*.js`). Suite de
> [`ondes-progressives.md`](ondes-progressives.md), dont le §1.5 donne le squelette. Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md). Fiche : bible O2
> (`docs/bible/02-physique.md`, l. 304-375). Leçon minée, non portée : `content/pc/ondes-mecaniques-periodiques/`
> (`lesson.md` R0 à R7, `items.yaml` : quinze `misconceptions`, `spec-extension.md`, `spec-scene-cuve.md`,
> `media/cuve-a-ondes.json`). Sujets : `docs/sujets/pc/ondes-mecaniques-periodiques.md` (2019 N, 2020 N, vérifiés),
> `docs/sujets/pc/ondes-mecaniques-progressives.md` (2024 N, Q1, vérifié) et le sas `docs/sujets/_incoming/`
> (2017 N, 2022 R, 2024 R ; §7, §9.3). Scènes de la leçon précédente lues dans la copie de travail
> `/home/user/BAC-int` (`ondes-progressives-scenes-a.js`, `-outils.js`), et non par `git show lecon/ondes-progressives`
> (§9.3 point 15).
>
> **Aucune scène d'un type nouveau.** La scène `corde` (type tranché le 2026-12-10, `ondes-progressives.md` §10
> point 1) est **étendue** : trois gestes périodiques et sept paramètres dans le jeu `corde`, et deux jeux nouveaux,
> `cuve` (la cuve à ondes vue de dessus, la paroi percée) et `ultrasons` (le banc du TP). `courbe`, `quiz` et `end`
> se copient (§3.4).
>
> **Format** : 33 étapes en SVT, 31 en PC, SM-A et SM-B (deux étapes réservées à la SVT, §1.4), 8 gabarits dont un
> réservé à la SVT. **Une étape d'enrichissement** hors de toute capacité (`strobo-pari`), étiquetée « Pour aller plus
> loin » à l'écran, à trancher (§10 point 1).
>
> **Tout nombre est à recalculer par le code** (`ondes-periodiques-outils.js`) ; les valeurs écrites ici sont des
> contrôles faits à la main (§9.1).
>
> **Révisé le 2026-12-10** d'après deux critiques (pédagogie, fidélité au cadre) : §12.

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

De la leçon précédente, **repris sans être réenseigné** : une onde transporte un geste et de l'énergie, pas de
matière ; la célérité v ne dépend que du milieu ; τ = d/v ; y_M(t) = y_S(t − τ) ; la photo (y selon x) et le film
(y selon t) ; la corde de 4,0 m à v = 4,0 m·s⁻¹, ses rubans, son ralenti ×5 et son exagération ×20. Le `sav-test`
teste τ = d/v (bible O2, prérequis : « M est à 30 cm de S, v = 0,6 m/s : son retard ? ») sur **une autre corde**
(§3.1). La période et la fréquence d'un phénomène répété sont données par la bible comme vues au collège
[À VÉRIFIER, bible] : la leçon les définit quand même (1.1.2.2 le demande).

**Le fil : « la main qui se répète imprime deux rythmes, et la corde les lie ».** La main bat sans arrêt : chaque
point bat au même rythme T (`heritage-pari`) ; la photo de la corde montre un motif qui se répète tous les λ
(`photo-periodique`) ; pendant une période, chaque point reprend son état, donc chaque crête a pris la place de la
suivante : λ = v·T (`crete-pari`). La paroi percée trie ensuite les ondes par leur λ, sans la changer
(`meme-fente-pari`, `diffractee-pari`), et un milieu dont v dépend de N est dispersif (`dispersif`).

### 1.2 Le nom et les capacités officielles

Chapitre « 2- Ondes mécaniques progressives périodiques » (cadres 2025 : PC p. 5, `pc-pc.yaml` l. 98-109 ; SM p. 5,
`pc-sm.yaml` l. 99-110, filières « A » et « B » ; SVT p. 5, `pc-svt.yaml` l. 101-112). Annexe des contenus, mot pour
mot (PC p. 20, `pc-pc.yaml` l. 508 ; SM p. 21, `pc-sm.yaml` l. 522) : « 2.1. Notion d'onde mécanique progressive
périodique : périodicité temporelle, périodicité spatiale. », « 2.2. Onde progressive sinusoïdale : période, fréquence
et longueur d'onde. », « 2.3. Mise en évidence expérimentale du phénomène de diffraction dans le cas d'une onde
mécanique progressive sinusoïdale. » TP (PC p. 26, l. 538 ; SM p. 27, l. 551) : « 2- Diffraction d'une onde sonore ou
ultrasonore. », objectifs « Visualiser la diffraction d'une onde sonore ou ultrasonore. » et « Mettre en évidence les
valeurs maximales et minimales de l'amplitude des ondes. » SVT : pas d'annexe (`pc-svt.yaml` l. 418).

| Id (PC, SM-A, SM-B, SVT) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.1.2.1` | Reconnaître une onde progressive périodique et sa période. | `motif`, `sinus`, `heritage-pari`, `bac2-n` |
| `1.1.2.2` | Définir une onde progressive sinusoïdale, la période, la fréquence et la longueur d'onde. | `motif` (période), `sinus`, `frequence`, `photo-periodique` (λ), `lambda-vt`, `cuve`, `fin` |
| `1.1.2.3` | Connaître et exploiter la relation λ = v.T . | `crete-pari`, `lambda-vt`, `glisse-N`, `retard-T`, `rappel`, `bac`, `bac-ed`, `bac2-l` |
| `1.1.2.4` | Connaître la condition d'obtention du phénomène de diffraction : dimension de l'ouverture inférieure ou égale à la longueur d'onde. | `fente-large-pari`, `glisse-a` (`apres` : la condition, mot pour mot), `meme-fente-pari`, `montage-us` |
| `1.1.2.5` | Connaître les caractéristiques de l'onde diffractée. | `diffractee-pari`, `bac-ed` (2020 N I-4), `q2`, `fin` |
| `1.1.2.6` | Définir un milieu dispersif. | `dispersif`, `q3` |
| `1.1.2.7` | Exploiter des documents expérimentaux pour reconnaître le phénomène de diffraction et mettre en évidence les caractéristiques de l'onde diffractée. | `doc-diffraction` ; gabarit 5 (photo de cuve : λ mesurée avant et après la paroi) |
| `1.1.2.8` | Proposer le schéma d'un montage expérimental permettant de mettre en évidence le phénomène de diffraction dans le cas des ondes mécaniques sonores et ultrasonores. | `montage-us` ; gabarit 5 (choix et ordre des éléments, variante sonore) |

**Venues du tiret 6 du chapitre précédent** (`ondes-progressives.md` §1.2, §1.5) : **la longueur d'onde** lue sur
un document (SM 1.1.1.6 : « *une distance, la longueur d'onde. », `pc-sm.yaml` l. 97 ; SVT 1.1.1.6 : « une distance,
une amplitude ou une longueur d'onde », `pc-svt.yaml` l. 99 ; en PC, 1.1.2.2 pour la définition de λ et pc-pc
1.1.1.6 « une distance », `pc-pc.yaml` l. 96) : `cuve`, `bac`, `bac2-l`, gabarit 3 ; **l'état de vibration d'un
point par rapport à un autre point** (SVT 1.1.1.6 seulement) : `phase-pari`, `phase-q`, gabarit 7.

**Écarts de libellé** : 1.1.2.4 écrit « inférieure » (PC), « inferieur » (SM, [sic], `pc-sm.yaml` l. 106),
« inferieure » (SVT, [sic], l. 108) ; même sens. La leçon écrit « inférieure ou égale ».

### 1.3 Hors de cette leçon, et pourquoi

**[DÉDUIT]** marque ce qui vient d'un silence du cadre.

- **θ = λ/a** : capacité du chapitre de la lumière (`pc-pc.yaml` l. 114-124, `propagation-onde-lumineuse`). La scène
  s'en sert pour dessiner l'éventail et les profils, ne l'affiche jamais (§3.4). Même chose pour la diffraction de la
  lumière.
- **Le déphasage Δφ = 2πd/λ et l'équation y(x, t)** (ancienne leçon, R3) [DÉDUIT] : aucun tiret ne les demande. La
  SVT compare deux points par d = kλ ou d = (2k + 1)λ/2, sans angle.
- **Les interférences, les ondes stationnaires, l'effet Doppler** [DÉDUIT] : aucun tiret. La cuve ne montre jamais
  deux sources, ni deux champs superposés (`spec-scene-cuve.md` §6).
- **La stroboscopie** [DÉDUIT] : aucun tiret ne la nomme (bible O2 l. 355 : « la stroboscopie n'est pas écrite au
  cadre »). Une étape, **étiquetée « Pour aller plus loin » à l'écran**, aucun gabarit (§10 point 1). Aucun sujet
  transcrit ne parle de stroboscope : la leçon ne lui attribue aucune image de sujet.
- **Une relation de dispersion, la vitesse de groupe** : 1.1.2.6 dit « Définir ». Une seule étape, la définition
  et sa reconnaissance sur deux couples (N, λ).
- **Le son comme onde périodique (ancienne leçon, R4)** : n'entre que par le montage (1.1.2.8), ultrasons dans la
  leçon, ultrasons ou son dans le gabarit 5.
- **La nature de l'onde et le transport** (`OND-NAT-1`, pc-pc 1.1.1.1 et 1.1.1.2, l. 91-92) : chapitre précédent ;
  aucun gabarit de cette leçon ne les tire.

### 1.4 Filières

| | PC | SM-A, SM-B | SVT |
|---|---|---|---|
| Étapes | 31 (toutes sauf `phase-pari`, `phase-q`) | 31 (idem) | 33 |
| Capacités | 1.1.2.1 à 1.1.2.8 | idem (`pc-sm.yaml`, un seul cadre pour A et B) | idem, plus 1.1.1.6 « l'état de vibration d'un point par rapport à un autre point » |
| Gabarits | 1 à 6, 8 | 1 à 6, 8 | 1 à 8 |
| TP de l'annexe | l. 538 | l. 551 | pas d'annexe |
| Au bac (sujets transcrits) | 2019 N, 2020 N, 2024 N Q1 ; sas : 2017 N, 2022 R, 2024 R | aucun | aucun |

**Ce qui est réservé à la SVT** : `phase-pari`, `phase-q` et le gabarit 7 (`filieres: ['SVT']`). **[DÉDUIT]** du
silence de pc-pc 1.1.1.6 (« une distance, un retard temporel, une célérité », l. 96) et de pc-sm 1.1.1.6 (l. 97), que
seul pc-svt 1.1.1.6 (l. 99) complète par « l'état de vibration d'un point par rapport à un autre point » ; aucun
sujet transcrit ne contient « en phase » ni « opposition de phase ». La bible O2 l. 318 range cette comparaison parmi
les formes du bac pour toutes les filières : à corriger dans la bible (§10 point 7), pas ici. Rattachement du cadre
SVT : [NC] (`pc-svt.yaml` l. 417).

Ces étapes ne sont **ni affichées ni proposées** en PC et en SM : pas de bouton « passer », pas de mention « pour
aller plus loin » (le plan précédent l'envisageait, §1.5 ; la consigne de ce plan l'interdit). Le moteur n'a pas
encore ce filtre : `acides-bases` a un bouton qui saute ses étapes réservées (`acides-bases.md` l. 50), ce qui les
affiche quand même (§10 point 2). Les deux étapes sont placées à la suite (12-13) : les retirer ne coupe pas la
chaîne, et `strobo-pari` ne s'appuie pas sur elles. Le rappel tient dans les deux versions (§3.2). Le sous-domaine
pèse 11 % (PC, SM) et 14 % (SVT).

---

## 2. L'énigme et son retour

**L'énigme (`serre-pari`, partie 1).** La corde de la leçon précédente. La main ne secoue plus une fois : elle bat
sans arrêt, deux fois par seconde. Photo de la corde : des crêtes, deux crêtes voisines à 2,0 m. La main bat
maintenant quatre fois par seconde ; même corde. Où seront deux crêtes voisines ? À 1,0 m : elles se resserrent.

**La question qui reste ouverte : pourquoi l'écart entre les crêtes suit-il le rythme de la main, alors que la main
ne touche qu'un bout de la corde ?**

**Le retour (`retour`, partie 9, avant `dispersif`).** Les deux courses reviennent côte à côte, une crête peinte à
chaque fois : en une période de la main, elle avance jusqu'à la place de la suivante, 2,0 m en 0,50 s, puis 1,0 m en
0,25 s. La phrase forte : « Pendant une période, l'onde avance d'une longueur d'onde : λ = v·T. Le rythme vient de la
source, la célérité vient du milieu. » `dispersif` vient juste après et précise la seconde moitié : dans certains
milieux, la célérité dépend aussi de la fréquence.

---

## 3. La chaîne des idées

1. Énigme : la main bat plus vite, les crêtes se resserrent → 2. une source qui répète le même geste à intervalles
égaux : la période T est la durée du motif, pas du geste → 3. périodique ne veut pas dire sinusoïdale ; une source
sinusoïdale donne une onde sinusoïdale → 4. la fréquence N = 1/T → 5. **chaque point bat au rythme de la source**
(périodicité temporelle) → 6. la photo montre un motif répété : λ, la longueur d'onde (périodicité spatiale) →
7. **pendant T, chaque point reprend son état : une crête prend la place de la suivante** → 8. λ = v·T = v/N →
9. glisser N : λ suit → 10. le retard compté en périodes : τ/T = d/λ → (SVT : 11. deux points à λ/2 bougent en sens
contraires ; 12. en phase si d = kλ, en opposition si d = (2k + 1)λ/2) → 13. figer l'onde par des éclairs (pour aller
plus loin) → (pause et rappel) → 14. la cuve vue de dessus : mesurer λ sur plusieurs intervalles, puis l'échelle →
15. une large ouverture laisse passer l'onde presque tout droit → 16. en la rétrécissant jusqu'à λ, l'onde s'étale :
la diffraction, a ≤ λ → 17. **la même ouverture diffracte une onde plus longue** → 18. derrière, ni λ, ni N, ni v ne
changent ; les crêtes deviennent des arcs → 19. le montage à ultrasons et le profil d'amplitude → 20. lire un
document : la fente la plus étroite donne le profil le plus large ; les plus larges montrent des minimums →
21. retour à l'énigme → 22. un milieu où v dépend de N est dispersif → 23. le bac.

### 3.1 La figure-clé : la main qui bat, la photo et le film (scène `corde`, jeu `corde`, gestes périodiques)

Valeurs (§9.1) : corde de **4,0 m**, **v = 4,0 m·s⁻¹** (celle de la leçon précédente), bout amorti ; geste `sinus`
d'amplitude 3,0 cm, de période **T = 0,50 s (N = 2,0 Hz)**, d'où **λ = 2,0 m**, ou **T = 0,25 s (N = 4,0 Hz)**,
d'où λ = 1,0 m ; ralenti ×5, exagération ×20 écrits sur l'image. La corde est calculée : y(x, t) = y_S(t − x/v) pour
t ≥ x/v, 0 sinon, avec y_S périodique.

**La célérité n'est pas écrite à l'écran dans les étapes 2 à 8**, et le `sav-test` se fait sur **une autre corde**
(v = 2,0 m·s⁻¹) pour ne pas l'afficher juste avant. **Le second chemin est assumé** : l'élève qui se souvient des
4,0 m·s⁻¹ de la leçon précédente peut trouver 2,0 m à `crete-pari` par 4,0 × 0,50. Ce chemin donne la même réponse,
`lambda-vt` le nomme aussitôt, et le retour ✓ de `crete-pari` ramène au raisonnement par la photo, que le pari
cherche à installer.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `serre-pari` | photo à t = 1,0 s, N = 2,0 Hz, crêtes marquées (1,5 et 3,5 m), cote « 2,0 m » entre deux voisines ; au `reveal`, la course à 4,0 Hz se fige à 1,0 s, seconde photo dessous, cote « 1,0 m » |
| 2 | `heritage-pari` | un ruban M à 1,20 m, le film de la main (sinus, T = 0,50 s) à l'encre ; au `reveal`, le film de M (accent) : plat jusqu'à 0,30 s, puis la même sinusoïde ; deux doubles flèches « T » sous chaque courbe |
| 3 | `photo-periodique` | photo à t = 0,75 s : la sinusoïde de 0 à 3,0 m, plate au-delà, règle graduée tous les 0,50 m ; au `reveal`, crêtes marquées et cote « λ = 2,0 m » |
| 4 | `crete-pari` | même photo, une crête peinte (accent) ; au `reveal`, la course reprend 0,50 s, la crête peinte avance, se fige à la place de la suivante ; flèche « 2,0 m en 0,50 s » |
| 5 | `lambda-vt` | même image ; au `reveal`, l'étiquette « λ = v·T » |
| 6 | `glisse-N` | curseur N ∈ {2,0 ; 4,0 ; 8,0} Hz ; à chaque position, la course puis la photo à 1,0 s, lecture « λ = … » |
| 7 | `retard-T` | photo à 1,0 s, N = 2,0 Hz, ruban M à 3,0 m, cote « λ = 2,0 m » ; au `reveal`, les films de S et de M, double flèche « τ = 1,5 T » |
| 8 | `phase-pari` (SVT) | deux rubans A (1,0 m) et B (2,0 m) ; course figée à **t = 0,875 s** (A en haut, B atteint depuis 0,50 s) ; au `reveal`, B en bas, puis 0,25 s de course (t = 1,125 s) : A en bas, B en haut |
| 9 | `strobo-pari` | la course en continu (flou), un bouton d'éclairs ; au `reveal`, éclairs à 2,0 Hz : la corde paraît immobile |
| 10 | `retour` | les deux courses de l'énigme côte à côte, une crête peinte dans chacune |

**Ses trois paris** : `serre-pari` (les crêtes à 4,0 Hz), `heritage-pari` (le rythme de M), `crete-pari` (de combien
une crête avance en une période). Ce dernier est le pari central : l'élève vient de lire λ sur une photo, et le seul
raisonnement qui tranche est « après une période, chaque point a repris son état, donc chaque crête est à la place de
la suivante ».

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes (SVT ; PC/SM) |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | La main qui se répète | Rythme | 4 |
| 3 | La photo et le film | Photo | 4 |
| 4 | Deux points de la corde | Points | 3 ; 1 |
| 5 | Figer l'onde (pour aller plus loin) | Figer | 2 |
| 6 | Vue de dessus | Cuve | 1 |
| 7 | Une paroi percée | Paroi | 4 |
| 8 | Le montage | Montage | 2 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Deux rythmes, une eau | Milieu | 1 |
| 11 | Au bac | Au bac | 5 |
| 12 | Bilan | Bilan | 4 |

Aucun nom de partie ne dit une réponse ni n'emploie un mot avant sa définition (« Une paroi percée », pas « La
diffraction » ; « Deux rythmes, une eau », pas « Milieu dispersif »). **Le rappel est l'étape 15 sur 33 en SVT
(45 %), 13 sur 31 en PC et SM (42 %)**, précédé de la pause. A7 : les étapes sans pari ni « Vérifie » sont
`glisse-N`, `glisse-a` (manipulations), `retour`, `bac-ed`, `fin` ; jamais deux de suite (`retour` est entre
`doc-diffraction` et `dispersif`).

### 3.3 Conventions et notations

**Relevé des sujets** (lignes relues le 2026-12-10) :

| Sujet | Dispositif | Notations | Forme des questions |
|---|---|---|---|
| 2020 N, Ex. II (`pc/ondes-mecaniques-periodiques.md` l. 156-229) | QCM de 5 ; cuve, quatre crêtes circulaires, cote « 1cm » sur deux intervalles | N, v, λ, τ, d | QCM (I-4 : diffraction) ; « déterminer la longueur d'onde » ; « Trouver la fréquence N » ; « Calculer le retard temporel τ » |
| 2019 N, Ex. II partie 1 (même fichier, l. 12-54) | « une coupe, dans un plan vertical, d'une partie de la surface de l'eau à l'instant de date t₁ » ; N = 20 Hz ; cote 1,5 cm | N, λ, V, T, τ, d | transversale ou longitudinale ; λ ; V ; τ « en fonction de la période T » |
| 2017 N, Ex. II (`_incoming/pc-2017-n.md` l. 551-589) | « une coupe verticale de la surface de l'eau à un instant t » ; N = 50 Hz ; règle graduée | λ, v, t, y_M, y_S | QCM : λ, v, t, y_M(t) |
| 2022 R, Ex. 2 partie 1 (`_incoming/pc-spc-2022-r.md` l. 218-271) | film y_M(t) d'un point M à L = 2,5 cm de S | N, τ, v, λ | QCM : N, τ, v, λ |
| 2024 N, Ex. 2, Q1 (`pc/ondes-mecaniques-progressives.md` l. 133-140) | QCM de définitions | T | « Un milieu est dispersif si la célérité de l'onde dépend de sa période T. » (B) |
| 2024 R, Ex. 2, Q2-b (`_incoming/pc-spc-2024-r.md` l. 262-265) | vrai ou faux | — | « b- Dans un même milieu, la diffraction modifie la longueur d'onde. » |

**Les conventions de la leçon** :
- **N** pour la fréquence (tous les sujets relevés ; l'ancienne leçon écrit f), **v** pour la célérité (cadre :
  « λ = v.T » ; l'ancienne leçon écrit c), **T**, **λ**, **τ**. 2019 N écrit V : la citation le garde.
- **Chaque mot a sa fiche à son premier emploi** (B10) : crête (`serre-pari`, texte), période (`motif`, `apres`), onde
  périodique (`motif`, `apres`), onde sinusoïdale (`sinus`, `apres`), fréquence (`frequence`), longueur d'onde
  (`photo-periodique`), stroboscope (`strobo-pari`), en phase, en opposition de phase (`phase-pari`, SVT), diffraction
  (`glisse-a`), milieu dispersif (`dispersif`).
- **Les définitions** (à confronter au manuel, §9.3 point 1) : période, « la plus petite durée au bout de laquelle le
  mouvement de la source se répète identique à lui-même » ; onde progressive périodique, « une onde progressive dont
  la source répète le même mouvement à intervalles de temps égaux » ; onde progressive sinusoïdale, « une onde
  périodique dont la source a une élongation fonction sinusoïdale du temps » ; longueur d'onde, « la distance
  parcourue par l'onde pendant une période », dite aussi « la plus petite distance entre deux points qui vibrent de
  la même façon à chaque instant ». La première forme vient à `lambda-vt`, la seconde à `photo-periodique`.
- **La tournure du sujet est montrée là où le sujet est cité**, jamais en surplus d'une étape de définition (B4) :
  « l'aspect de la surface de l'eau à un instant t₁ » dans l'énoncé de `bac` (2020 N) ; « une coupe verticale de la
  surface de l'eau à un instant t » dans l'énoncé du gabarit 3, forme 2017 N ; « les variations en fonction du temps
  de l'élongation y_M » dans l'énoncé de `bac2-n` (2022 R).
- Unités : « m.s⁻¹ » dans les citations, « m·s⁻¹ » ailleurs (décision commune, `ondes-progressives.md` §10 point 8).
- Formules à 390 px : λ = v·T, λ = v/N, τ = (d/λ)·T tiennent sur une rangée.

### 3.4 Les scènes : réutilisées, étendues

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `corde`, jeu `corde` | `ondes-progressives-scenes-a.js` | **étendue** | gestes `sinus`, `train` (la bosse de 0,20 s répétée toutes les 0,50 s), `irreg` (trois bosses à 0 ; 0,35 ; 1,05 s) ; paramètres `T` (période, fixe), `cretes` (0/1 marqueurs de crête), `lam` (0 → 1 la cote λ), `suivi` (0 → 1 une crête peinte suivie pendant T), `tfl` (doubles flèches « T » sous un film), `ne` (fréquence des éclairs ; 0 : pas d'éclairs), `regle` (pas des graduations de la règle, en m ; 0 : pas de règle) ; `rub` accepte deux rubans liés (`phase-pari`). Les gestes de la leçon précédente restent |
| `corde`, jeu `cuve` (**nouveau**) | géométrie et constantes reprises de `web/src/lib/scene2d/cuve.ts` et de `spec-scene-cuve.md` §5 (autre moteur : la géométrie se reprend, pas le code) | **nouveau jeu** | vue de dessus 24 × 16 cm, cadrage réglable sur la zone de l'ouverture (§9.3 point 17) ; source ponctuelle (`src:'pt'`, crêtes en cercles) ou règle vibrante (`src:'regle'`, crêtes droites) ; règle graduée et cote sur n intervalles (`cote`) ; `echelle` (texte d'échelle écrit sur la figure, `cuve`) ; paroi percée (`a`, en cm) ; `lam` (en cm, donné par l'étape : la scène n'affiche jamais de fréquence ici, §9.3 point 4) ; `ref` et `avant` (λ de l'ancien réglage, et 0/1 son image figée à côté, `meme-fente-pari`) ; `t` (la course) ; crochet de a et règle de λ **à la même échelle, à l'encre** (l'énoncé) ; variante `bac20n` (les quatre crêtes de 2020 N, rayons 1 : 2 : 3 : 4, pointillés de la crête 2 et de la crête 4, cote « 1cm ») |
| `corde`, jeu `ultrasons` (**nouveau**) | `media/montage-diffraction-ultrasons.svg` (dessin fixe de l'ancienne leçon) | **nouveau jeu** | émetteur E, plaque à fente réglable, récepteur R sur un arc gradué en degrés, oscilloscope ; `place` (0 → 1 : R se pose), `bal` (0 → 1 : R balaie l'arc, le profil d'amplitude se trace point par point) |
| `courbe` | `ondes-progressives-scenes-b.js` | **adaptée** | jeux `bac22r` (le film y_M(t) de 2022 R : cadre 0-50 ms, traits tous les 5 ms, chiffres 10, 25, 35, 45 ; y de −6 à +6 mm ; nul jusqu'à 10 ms), `profil` (trois profils d'amplitude selon l'angle, pour les fentes de 5, 10 et 20 mm à λ = 8,5 mm, dans un ordre mêlé, pour `doc-diffraction`), `trois` (trois films y_S(t), pour `sinus`) |
| `quiz`, `end` | `rlc-libre-scenes-c.js` | **telles quelles** | contenus seulement |

**Le dessin de la cuve n'est pas une simulation.** Avant la paroi, des crêtes droites espacées de λ. Derrière, des
arcs centrés sur l'ouverture, dont l'ouverture angulaire et l'intensité de trait suivent l'enveloppe d'une fente
(sinc² de π·a·sin θ/λ), calculée par `ondes-periodiques-outils.js` et **jamais affichée** (θ = λ/a est une capacité
du chapitre de la lumière). Les profils du jeu `profil` suivent la même enveloppe (amplitude |sinc|) : sans zéro si
a < λ, avec des minimums si a > λ. Les bords absorbent, dit une fois en légende. Aucun champ n'est superposé à un
autre.

---

## 4. Les étapes (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre ; ce qui n'apparaît qu'**après** ; les options
(✓ juste ; ✗ leurre → conception du §6). **Options nues**, de même forme et de longueur voisine (A5) ; la raison va
dans `fb`, l'indice ou `apres`. **Filières** : PC, SM-A, SM-B, SVT pour toutes, sauf mention « SVT ».

**L'ordre des options des paris** (le moteur ne mélange pas un pari, `noyau.js` l. 163-164) :

| Pari | `serre` | `heritage` | `crete` | `phase` (SVT) | `strobo` | `fente-large` | `meme-fente` | `diffractee` |
|---|---|---|---|---|---|---|---|---|
| place de ✓ | 2 | 1 | 3 | 2 | 1 | 3 | 2 | 1 |

### Partie 0 · Ce qu'il faut savoir (scène `corde`, jeu `corde`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis O1) | « Ce qu'il faut savoir » ; « Une autre corde » / « v = 2,0 m·s⁻¹ » ; la corde au repos, un ruban à 0,60 m. Texte : « La main donne une secousse à t = 0. » | la course, le ruban démarre à 0,30 s | « Le ruban démarre à… » ✓ 0,30 s · ✗ 3,3 s (`retard-relation-fausse`, v/d) · ✗ 1,2 s (`retard-relation-fausse`, d·v). Indice : « τ = d/v, la distance sur la célérité. » |

### Partie 1 · L'énigme (scène `corde`, jeu `corde`, geste `sinus`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `serre-pari` · P (1.1.2.1 en germe) | « L'énigme » ; « Une main qui bat » / « 2 battements par seconde » ; la photo de la corde à t = 1,0 s, crêtes marquées, cote « 2,0 m » entre deux voisines ; mentions de ralenti et d'exagération. Texte : « La main bat sans arrêt, toujours du même geste. Une [[crete\|crête]] est un sommet de la corde. La main bat maintenant 4 fois par seconde, même corde. » | la course à 4 battements par seconde, figée à 1,0 s ; seconde photo, cote « 1,0 m » ; `apres` : « La main bat deux fois plus vite, les crêtes sont deux fois plus serrées. Le rythme dans le temps commande l'écart dans l'espace. Pourquoi ? C'est la question de la leçon. » | « Deux crêtes voisines seront à… » ✗ « 2,0 m » (`OND-DP-1`) · ✓ « 1,0 m » · ✗ « 4,0 m » (`celerite-depend-source`, « plus vite, donc plus loin »). fb ✗1 : « Tu penses que l'écart des crêtes ne dépend pas de la main. Regarde la seconde photo : il a changé avec son rythme. » |

### Partie 2 · La main qui se répète

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `motif` · Q (1.1.2.1, 1.1.2.2) · `corde` geste `train` | « La main qui se répète » ; « Un geste répété » / sans valeur ; le film y_S(t) de 0 à 1,5 s : une bosse de 0,20 s qui revient toutes les 0,50 s, axe gradué tous les 0,10 s. Texte : « La main refait la même bosse, à intervalles égaux. » | doubles flèches de début à début, « 0,50 s » ; `apres` : « Cette durée est la [[periode\|période]] T : la plus petite durée au bout de laquelle le mouvement de la source se répète identique à lui-même. Une onde dont la source se comporte ainsi est une [[ondeper\|onde progressive périodique]]. » | « Au bout de combien de temps la main recommence-t-elle la même bosse ? » ✓ 0,50 s · ✗ 0,20 s (+1, durée du geste) · ✗ 0,30 s (+1, le repos entre deux gestes). Indice ✗ : « Compare deux instants où la main commence la même bosse. » |
| 4 `sinus` · Q (1.1.2.1, 1.1.2.2) · `courbe` jeu `trois` | « Trois mains » / sans valeur ; trois films y_S(t) : (a) la bosse répétée de `motif`, (b) une sinusoïde de période 0,50 s, (c) trois bosses à intervalles inégaux. Texte : « Trois mains, trois gestes. » | (a) et (b) cerclées ; `apres` : « (a) et (b) se répètent à intervalles égaux : leurs ondes sont périodiques. (c) n'a aucune durée qui la répète. Seule (b) a une élongation fonction sinusoïdale du temps : elle donne une onde progressive [[sinus\|sinusoïdale]]. » | « Quelles mains donnent une onde progressive périodique ? » ✓ « (a) et (b) » · ✗ « (b) seulement » (+3, périodique pris pour sinusoïdal) · ✗ « (a), (b) et (c) » (+10, toute répétition prise pour périodique). Indice ✗ : « Cherche, pour chaque main, une durée au bout de laquelle tout recommence à l'identique. » |
| 5 `frequence` · Q (1.1.2.2) · `corde` | « La fréquence » / « T = 500 ms » ; le film de la main (b). Texte : « La [[frequence\|fréquence]] N est le nombre de périodes par seconde : N = 1/T, en hertz (Hz). » | `apres.tex` : N = 1/T ; « 1/0,500 = 2,0 Hz. Au bac, la fréquence s'écrit N (2020 N, 2022 R). » | « N = ? » ✓ 2,0 Hz · ✗ 0,0020 Hz (+4, ms non converties) · ✗ 0,50 Hz (`OND-CALC-1`, la période en secondes recopiée comme fréquence). Indice ✗ : « Convertis d'abord T en secondes, puis prends l'inverse. » |
| 6 `heritage-pari` · P (1.1.2.1) | « Le rythme d'un point » / « M à 1,20 m · T = 0,50 s » ; la corde au repos, ruban M ; le film de la main à l'encre, axe de 0 à 1,5 s ; le film de M absent. Texte : « La main bat sans arrêt. L'onde finit par atteindre M. » | la course ; le film de M : plat jusqu'à 0,30 s, puis la sinusoïde ; doubles flèches « T » sous les deux films ; `apres` (`fort`) : « Chaque point bat au rythme de la source : même période T, même fréquence N. Le retard décale le film, il ne l'étire pas. » | « Une fois atteint, M battra avec une période… » ✓ « égale à celle de la main » · ✗ « plus longue » (`OND-PH-3`, « l'onde s'essouffle ») · ✗ « plus courte » (`OND-PH-3`, la période qui change avec la distance). fb ✗2 : « Tu penses que l'éloignement ralentit le rythme. M refait le geste de la main, décalé de τ : même durée de cycle. » |

### Partie 3 · La photo et le film (scène `corde`, jeu `corde`, geste `sinus`, T = 0,50 s)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `photo-periodique` · Q (1.1.2.2) | « La photo » / « photo à t = 0,75 s » ; la corde figée : sinusoïde de 0 à 3,0 m, plate au-delà ; règle graduée tous les 0,50 m (les crêtes, à 0,50 et 2,50 m, tombent sur des graduations) ; crêtes non marquées. Texte : « Sur la photo, la forme de la corde se répète. » | crêtes marquées, cote « 2,0 m » ; `apres` : « La [[lambda\|longueur d'onde]] λ est la plus petite distance entre deux points qui vibrent de la même façon à chaque instant : ici, d'une crête à la suivante. C'est la périodicité spatiale, à côté de T, la périodicité temporelle. » | « Le motif se répète tous les… » ✓ 2,0 m · ✗ 3,0 m (`OND-DP-2`, distance déjà parcourue) · ✗ 1,0 m (+2, d'une crête à un creux) |
| 8 `crete-pari` · P (1.1.2.3) | entièrement rédigée au §5.1 | | |
| 9 `lambda-vt` · D puis Q (1.1.2.3, 1.1.2.2) | entièrement rédigée au §5.3 | | |
| 10 `glisse-N` · M (1.1.2.3) · `ctl:'N'` | curseur N ∈ {2,0 ; 4,0 ; 8,0} Hz ; à chaque position, la course puis la photo à 1,0 s ; lecture « λ = … » ; `need` : trois positions. Texte : « Change le rythme de la main et relance. » | `fort` : « N double, λ est divisé par deux : λ = v/N, et v ne bouge pas. » | (manipulation) |

### Partie 4 · Deux points de la corde

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `retard-T` · Q (1.1.2.3, 1.1.1.5) · `corde` | « Le retard compté en périodes » / « λ = 2,0 m · M à 3,0 m » ; la photo à 1,0 s, ruban M. Texte : « Au bac : « Exprimer le retard temporel τ du mouvement de M par rapport au mouvement de S, en fonction de la période T de l'onde. » (2019 N, Q4) » | les films de S et de M, double flèche « 1,5 T » ; `apres.tex` : τ = d/v = (d/λ)·T ; « 3,0/2,0 = 1,5 : τ = 1,5 T = 0,75 s. » | « τ = ? » ✓ 1,5 T · ✗ 0,75 T (`OND-PH-3`, τ en secondes pris pour un nombre de périodes) · ✗ 6 T (`OND-CALC-1`, d/T au lieu de d/λ). Indice : « Combien de longueurs d'onde entre S et M ? » |
| 12 `phase-pari` · P · **SVT** (svt 1.1.1.6) | « Deux rubans » / « λ = 2,0 m · A à 1,0 m · B à 2,0 m » ; course figée à t = 0,875 s, A en haut ; B, déjà atteint, masqué par un cache. Texte : « A et B sont à une demi-longueur d'onde l'un de l'autre. L'onde les a atteints tous les deux. » | le cache s'ouvre : B en bas ; 0,25 s de course (t = 1,125 s) : A en bas, B en haut ; `apres` : « À λ/2 l'un de l'autre, deux points bougent toujours en sens contraires : ils vibrent [[opposition\|en opposition de phase]]. À λ, ils vibrent [[enphase\|en phase]]. » | « Quand A est en haut, B est… » ✗ « en haut aussi » (`OND-PH-2`) · ✓ « en bas » · ✗ « au repos » (`OND-PH-2`, λ/4 pris pour l'opposition) |
| 13 `phase-q` · Q · **SVT** (svt 1.1.1.6) | « L'état de vibration » / « λ = 2,0 m · d = 3,0 m » ; deux rubans à 3,0 m l'un de l'autre, course arrêtée. | la course ; `apres.tex` : d = (2k + 1)·λ/2, k = 1 ; « en phase si d = kλ ; en opposition de phase si d = (2k + 1)λ/2. » | « Les deux points vibrent… » ✓ « en opposition de phase » · ✗ « en phase » (`OND-PH-2`, entier plus demi pris pour la concordance) · ✗ « sans relation simple » (`OND-PH-2`, aucun cas particulier). Indice : « d/λ = 1,5 : un nombre entier de λ, plus une moitié. » |

### Partie 5 · Figer l'onde (pour aller plus loin)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `strobo-pari` · P · **enrichissement** (aucune capacité) | titre « Pour aller plus loin · Figer l'onde », sans sous-titre ; la course en continu, la corde floue, « main : 2,0 Hz » écrit sur la figure seulement. Texte : « Un [[stroboscope\|stroboscope]] éclaire la corde par des éclairs très brefs. On le règle sur 2,0 éclairs par seconde. » | éclairs : la corde paraît immobile ; `apres` : « Entre deux éclairs, chaque point a fait exactement une période : on le revoit au même endroit. C'est une méthode pour obtenir une image figée de l'onde, et y mesurer λ. » | « Sous les éclairs, la corde paraîtra… » ✓ « immobile » · ✗ « avancer au ralenti » (+5) · ✗ « avancer comme sans éclairs » (+5) |
| 15 `rappel` · V (pause, A8) | texte : « Mi-parcours : une pause, puis un rappel. » « Rappel » / « N = 2,0 Hz · une autre corde, v = 8,0 m·s⁻¹ » ; la corde au repos. L'étape joint deux faits : N vient de la source (partie 2), λ = v/N (partie 3). | la course, la photo, cote « 4,0 m » | « Deux crêtes voisines sont à… » ✓ 4,0 m · ✗ 2,0 m (bible « λ dépend de la source seule » ; `OND-FR-1`, N doublée avec v) · ✗ 16 m (`OND-CALC-1`, v·N) |

### Partie 6 · Vue de dessus (scène `corde`, jeu `cuve`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `cuve` · Q (1.1.2.2 ; PC 1.1.1.6 « une distance » ; SM, SVT 1.1.1.6) | « Vue de dessus » / sans valeur ; une cuve à ondes, source ponctuelle, six crêtes circulaires ; une cote « 3,0 cm » de la première à la sixième crête, le long d'un rayon ; écrit sur la figure : « échelle 1/2 : 1 cm sur la figure représente 2 cm ». Texte : « Les cercles sont les crêtes. » | cinq intervalles comptés, accent ; `apres` : « Sur la figure, 3,0/5 = 0,60 cm ; en vrai, deux fois plus : λ = 1,2 cm. Mesure plusieurs λ d'un coup, compte les intervalles, puis applique l'échelle. » | « λ = ? » ✓ 1,2 cm · ✗ 0,60 cm (bible, piège de copie : l'échelle oubliée) · ✗ 1,0 cm (`OND-CALC-1`, divisé par le nombre de crêtes). Indice ✗ : « Combien d'intervalles entre la première et la sixième crête ? Et que vaut 1 cm de la figure ? » |

### Partie 7 · Une paroi percée (scène `corde`, jeu `cuve`, `src:'regle'`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `fente-large-pari` · P (1.1.2.4) | « Une paroi percée » ; « Une large ouverture » / « a = 4,0 cm · λ = 0,50 cm » ; règle vibrante, crêtes droites au repos (champ plat), paroi, crochet de a et règle de λ à la même échelle. Texte : « Des crêtes droites arrivent sur une paroi percée d'une ouverture de largeur a. » | la course : derrière, un couloir à peine ouvert, large comme l'ouverture ; `apres` : « Huit longueurs d'onde tiennent dans l'ouverture : l'onde la traverse presque tout droit. » | « Derrière l'ouverture, l'onde… » ✗ « s'étale largement » (`OND-DIF-1`) · ✗ « se resserre en un mince faisceau » (`OND-DIF-3`) · ✓ « continue presque tout droit » |
| 18 `glisse-a` · M (1.1.2.4) · `ctl:'a'` | curseur a ∈ {4,0 ; 2,0 ; 1,0 ; 0,50} cm, λ = 0,50 cm fixe ; à chaque position, la course ; lecture « a = … λ » ; `need` : trois positions. Texte : « Rétrécis l'ouverture et relance. » | `apres` (`fort`) : « Quand l'ouverture se rétrécit jusqu'à λ, l'onde s'étale derrière elle et contourne les bords : c'est la [[diffraction\|diffraction]]. Condition, au cadre : dimension de l'ouverture inférieure ou égale à la longueur d'onde. » | (manipulation) |
| 19 `meme-fente-pari` · P (1.1.2.4) | entièrement rédigée au §5.2 | | |
| 20 `diffractee-pari` · P (1.1.2.5) | « Derrière la paroi » / « a = 0,50 cm · λ = 2,0 cm » ; la cuve au repos ; deux règles posées de part et d'autre de la paroi, sans lecture. Texte : « L'onde va s'étaler. Avant la paroi, deux crêtes voisines sont à 2,0 cm. » | la course ; derrière, des arcs centrés sur l'ouverture ; les deux règles se lisent « 2,0 cm » ; `apres` : « L'onde diffractée a la même fréquence, la même longueur d'onde et la même célérité que l'onde incidente. Derrière une ouverture étroite, elle est circulaire : ses crêtes sont des arcs centrés sur l'ouverture. La paroi ne bat pas : le rythme vient toujours de la source. » | « Derrière la paroi, deux crêtes voisines seront… » ✓ « à 2,0 cm » · ✗ « à moins de 2,0 cm » (`OND-DIF-2`, λ comprimée) · ✗ « à plus de 2,0 cm » (`OND-DIF-2`, forme « goulot »). fb ✗3 : « Tu penses que l'eau accélère dans l'ouverture. La célérité vient de l'eau, la même des deux côtés, et le rythme du vibreur : λ = v/N ne change pas. » |

### Partie 8 · Le montage (scène `corde`, jeu `ultrasons` ; puis `courbe`, jeu `profil`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `montage-us` · Q (1.1.2.8, 1.1.2.4) | « Le montage » ; « Des ultrasons » / « N = 40 kHz · v = 340 m·s⁻¹ » ; l'émetteur E, une plaque à fente de 5 mm, un récepteur R **pas encore placé**, un oscilloscope. Texte : « λ = v/N = 8,5 mm. On veut montrer comment l'onde s'étale derrière la fente. » | `place` : R se pose sur un arc centré sur la fente ; `bal` : R balaie l'arc, le profil se trace ; `apres` : « R parcourt un arc derrière la fente : l'amplitude reçue décroît quand R s'écarte de l'axe, sans s'annuler. L'onde s'étale de tous côtés. » | « On place le récepteur… » ✓ « sur un arc derrière la fente » · ✗ « sur l'axe derrière la fente » (+6, une seule direction ne montre pas l'étalement) · ✗ « sur un arc devant la fente » (+6, mesurer l'onde avant l'ouverture). Indice ✗ : « L'étalement se voit derrière l'ouverture, en comparant plusieurs directions. » |
| 22 `doc-diffraction` · Q (1.1.2.7) · `courbe` `profil` | « Lire un document » / « λ = 8,5 mm · fentes de 5, 10 et 20 mm » ; trois profils d'amplitude selon l'angle, (A), (B), (C), dans un ordre mêlé, sans nom de fente. | les fentes s'écrivent sous les profils ; `apres` : « La fente de 5 mm, plus étroite que λ, donne le profil le plus large, sans minimum. Plus la fente s'élargit, moins l'onde s'étale ; les fentes de 10 et 20 mm montrent un maximum sur l'axe et des minimums de part et d'autre : les valeurs que le TP du cadre met en évidence. » | « Le profil le plus large vient de la fente de… » ✓ « 5 mm » · ✗ « 20 mm » (`OND-DIF-3`, « petite fente, faisceau fin ») · ✗ « 10 mm » (+11, l'étalement culminerait quand a est le plus proche de λ). Indice ✗ : « Pour une même onde, compare chaque fente à λ = 8,5 mm : laquelle est la plus petite devant λ ? » |

### Partie 9 · Retour à l'énigme

23 `retour` · `corde` `corde` (les deux courses de l'énigme côte à côte, une crête peinte dans chacune, flèches
« 2,0 m en 0,50 s » et « 1,0 m en 0,25 s ») · texte du §2, sans action.

### Partie 10 · Deux rythmes, une eau (scène `corde`, jeu `cuve`, `src:'regle'`, sans paroi)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `dispersif` · Q (1.1.2.6) | « Deux rythmes, une eau » / « 10 Hz : λ = 2,0 cm · 20 Hz : λ = 1,2 cm » ; deux bandes de cuve, l'une sous l'autre, aux deux réglages. Texte : « Même eau. Si la célérité était la même, à 20 Hz on aurait λ = 1,0 cm. » | `apres.tex` : v = λ·N ; « 0,20 m·s⁻¹ à 10 Hz, 0,24 m·s⁻¹ à 20 Hz. Un milieu où la célérité dépend de la fréquence est [[dispersif\|dispersif]]. Au bac : « Un milieu est dispersif si la célérité de l'onde dépend de sa période T. » (2024 N, Q1, B) » | « On en conclut que… » ✓ « v dépend de la fréquence » · ✗ « la mesure est fausse » (`OND-DISP-1`) · ✗ « l'eau atténue l'onde » (`OND-DISP-2`). fb ✗2 : « Tu penses que v ne dépend que du milieu. C'est vrai pour une fréquence donnée ; ici, deux fréquences, deux célérités. » |

### Partie 11 · Au bac (voir §7 ; scènes `corde` jeu `cuve` variante `bac20n`, `courbe` jeu `bac22r`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `bac` · Q (1.1.2.3 ; PC 1.1.1.6) · `bac20n` | « Au bac » ; « Sujet 2020 N, Ex. II » / « v = 0,25 m·s⁻¹ » ; la figure redessinée ; énoncé de II (dont « l'aspect de la surface de l'eau à un instant t₁ ») et questions II-1 à II-3 cités. | `apres` : « La cote de 1 cm part de la crête 2 et finit à la crête 4 : elle couvre deux intervalles. » | « Pour II-1, premier geste ? » ✓ « compter les intervalles sous la cote » · ✗ « prendre la cote pour λ » (`OND-CALC-1`, cote non divisée ; bible, piège de copie) · ✗ « écrire λ = v/N » (+8, N est demandé en II-2) |
| 26 `bac-ed` · D commenté (1.1.2.5, 1.1.2.3, 1.1.1.5) | lignes du §7.1 ; barème cité | | (sans action) |
| 27 `bac2-n` · Q (1.1.2.1, 1.1.2.2) · `bac22r` | « Sujet 2022 R, Ex. 2 » / « L = 2,5 cm » ; le film y_M(t) redessiné ; énoncé et Q1 cités. | doubles flèches d'un maximum au suivant (15 → 35 ms) ; « T = 20 ms » | « N = ? » ✓ 50 Hz · ✗ 100 Hz (+7, d'un maximum au minimum) · ✗ 25 Hz (`OND-CALC-1`, deux périodes prises pour une) |
| 28 `bac2-v` · D puis Q (1.1.1.5, 1.1.2.3) | Q2 et Q3 citées ; `deriv` : τ = 10 ms (r : M est immobile jusqu'à 10 ms) ; v = L/τ (r : leçon précédente). | `apres` : « v = 0,025/0,010 = 2,5 m·s⁻¹ (Q3, A). » | « v = ? » ✓ 2,5 m·s⁻¹ · ✗ 0,25 m·s⁻¹ (+4, 2,5 cm écrits 0,0025 m) · ✗ 0,4 m·s⁻¹ (`OND-CALC-1`, τ/L) |
| 29 `bac2-l` · Q (1.1.2.3) | Q4 citée ; v = 2,5 m·s⁻¹ et T = 20 ms affichés. | `apres.tex` : λ = v·T = 2,5 × 0,020 = 0,050 m ; « λ = 5 cm (Q4, A). » | « λ = ? » ✓ 5 cm · ✗ 2,5 cm (`OND-DP-2`, la distance SM prise pour λ) · ✗ 0,5 m (+4, 20 ms écrites 0,2 s) |

### Partie 12 · Bilan (scènes `quiz`, `end`) : trois copies, dont une juste

| Clé | Avant | Options |
|---|---|---|
| 30 `q1` · V (1.1.2.2, 1.1.2.3) | « Copie : “Sur la photo, de la première à la cinquième crête, 2,0 cm, donc λ = 2,0/5 = 0,40 cm.” Cette copie a-t-elle une erreur ? » | ✓ « oui, quatre intervalles : λ = 0,50 cm » · ✗ « oui, il faut λ = 2,0 cm » (bible, piège de copie : la cote prise pour λ) · ✗ « aucune : on divise par le nombre de crêtes » (`OND-CALC-1`) |
| 31 `q2` · V (1.1.2.5) · 2024 R, Q2-b | « Sujet 2024 R, Ex. 2 : « b- Dans un même milieu, la diffraction modifie la longueur d'onde. » Copie : “Vrai : l'onde ressort plus serrée de la fente.” Cette copie a-t-elle une erreur ? » | ✓ « oui, c'est faux : λ ne change pas » · ✗ « aucune : la fente comprime l'onde » (`OND-DIF-2`) · ✗ « oui, c'est vrai, mais parce que v augmente » (`OND-DIF-2`, forme « goulot ») |
| 32 `q3` · V (1.1.2.6) | « Copie : “Un milieu est dispersif si la célérité d'une onde y dépend de sa fréquence.” Cette copie a-t-elle une erreur ? » | ✓ « aucune : v dépend de N » · ✗ « oui, dispersif veut dire qui atténue » (`OND-DISP-2`) · ✗ « oui, c'est N qui change en chemin » (`OND-DISP-3`) |
| 33 `fin` · `end` | six lignes : T, N = 1/T, onde périodique, onde sinusoïdale ; λ, double périodicité ; λ = v·T = v/N, pendant T l'onde avance de λ ; diffraction si a ≤ λ : l'onde diffractée garde λ, N, v, et derrière une ouverture étroite elle est circulaire (crêtes en arcs centrés sur l'ouverture) ; dispersif : v dépend de N ; (SVT) en phase si d = kλ, en opposition si d = (2k + 1)λ/2. Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles)

Deux paris de prédiction (§5.1, §5.2) et une question « D puis Q » (§5.3), la forme la plus fréquente de la leçon
(`lambda-vt`, `bac2-v`, et le patron des questions du bac).

### 5.1 `crete-pari` · pari central de la figure-clé (étape 8)

- **Scène** `corde`, jeu `corde`, `set: { geste: 'sinus', T: 0.5, t: 0.75, photo: [0.75], cretes: 1, lam: 1, suivi: 0, regle: 0.5, rub: [], film: 0 }`.
  Titre « Une période plus tard » ; sous-titre « T = 0,50 s ». La photo de `photo-periodique`, règle graduée tous les
  0,50 m, cote « λ = 2,0 m » **sur la figure seulement** ; la crête la plus proche de S (à 0,50 m) peinte (accent :
  c'est ce que l'étape cherche). **Aucune célérité écrite.**
- **Ce que l'élève a sous les yeux** : la figure ; l'`apres` de `heritage-pari` (« chaque point bat au rythme de la
  source ») et celui de `photo-periodique` (λ). Rien n'a dit de combien l'onde avance en T.
- **Texte** : « On laisse la corde courir pendant une période, 0,50 s. Chaque point refait alors exactement son
  mouvement. » (Ce texte nourrit le leurre 1 : il est vrai, et c'est sa lecture fausse que le pari confronte.)
- **Question** (`BET`, ✓ en 3) : « Pendant ces 0,50 s, la crête peinte avance de… »
  1. « 0 m » · fb : « Tu confonds le point et la crête. Chaque point reste à sa place et refait son va-et-vient ; la
     crête passe d'un point à l'autre : elle avance. »
  2. « 1,0 m » · fb : « Après une période, chaque point a repris son état : là où il y avait une crête, il y en a de
     nouveau une. Une demi-longueur d'onde mènerait la crête peinte sur un creux. »
  3. « 2,0 m » · fb : « Oui : après une période, la photo est la même, et la crête peinte est à la place de la
     suivante. »
- **Révélation** : `seq` t : 0,75 → 1,25 (2 500 ms à l'écran, ralenti ×5) avec `suivi` 0 → 1 ; la crête peinte se
  fige à 2,50 m, sur l'ancienne place de la crête suivante ; un point de la corde, marqué d'un trait, ne quitte pas
  sa verticale ; flèche « 2,0 m en 0,50 s ».
- **Après** (`fort`) : « Pendant une période, l'onde avance d'une longueur d'onde. »
- Conceptions : (1) +9, leurre principal ; (2) +2. Revient dans `lambda-vt` (9), `glisse-N` (10), `retour` (23) et
  `bac-ed` (26).

### 5.2 `meme-fente-pari` · pari central de la diffraction (étape 19)

- **Scène** `corde`, jeu `cuve`, `src:'regle'`, `set: { a: 2.0, lam: 2.0, ref: 0.5, avant: 1, t: 0 }`. Titre « La même
  ouverture » ; sous-titre « a = 2,0 cm · λ : 0,50 cm, puis 2,0 cm ». **Avant** : à gauche, l'image figée de l'ancien
  réglage (λ = 0,50 cm, a = 4λ : derrière l'ouverture, un couloir peu étalé, celui de `glisse-a` à a = 2,0 cm) ; à
  droite, la cuve du nouveau réglage, champ plat. Crochet de a et deux règles de λ (0,50 et 2,0 cm) à l'encre, à la
  même échelle. **Aucune fréquence écrite** (§9.3 point 4).
- **Ce que l'élève a sous les yeux** : l'`apres` de `glisse-a` (la condition, que l'élève n'a vue qu'à λ fixe) et
  l'image « avant », qui fixe la référence de la comparaison.
- **Texte** : « L'ouverture reste à 2,0 cm. On change seulement le vibreur : les crêtes passent de 0,50 cm à 2,0 cm
  d'écart. À gauche, l'ancien réglage. »
- **Question** (`BET`, ✓ en 2) : « Avec les crêtes de 2,0 cm, derrière l'ouverture, l'onde sera… »
  1. « aussi étalée » · fb : « Tu fais décider l'ouverture seule. Elle n'a pas bougé, mais elle valait quatre λ, elle
     n'en vaut plus qu'un. »
  2. « plus étalée » · fb : « Oui : la même ouverture, large pour la première onde, est étroite pour la seconde. »
  3. « moins étalée » · fb : « Tu penses qu'une onde longue passe mal. Elle passe, et s'ouvre en éventail jusque
     derrière les bords. »
- **Révélation** : `seq` : 2,5 s de course à λ = 2,0 cm à droite (éventail), l'image de gauche restant figée ; puis
  les lectures « a = 4λ » sous l'image de gauche et « a = λ » sous celle de droite.
- **Après** : « La condition compare deux longueurs : a et λ. On la fait basculer en ne touchant qu'à l'une. »
- Conceptions : (1) `OND-DIF-4`, leurre principal (le seul pari où ce modèle se trompe : à λ fixe, il répond juste,
  `items.yaml` l. 32-34) ; (3) `OND-DIF-3`. Revient dans le gabarit 5 (même a, deux λ).

### 5.3 `lambda-vt` · la relation, en une ligne donnée et une ligne choisie (étape 9)

- **Scène** `corde`, jeu `corde`, `set: { geste: 'sinus', T: 0.5, t: 1.25, photo: [1.25], cretes: 1, lam: 1, suivi: 1, regle: 0.5, rub: [], film: 0 }`
  (l'image de fin de `crete-pari`, crête peinte à 2,50 m, flèche « 2,0 m en 0,50 s »). Titre « La relation » ;
  sous-titre « T = 0,50 s ». **Aucune célérité écrite** avant la réponse.
- **Ce que l'élève a sous les yeux** : l'`apres` de `crete-pari` (« Pendant une période, l'onde avance d'une longueur
  d'onde ») et, de la leçon précédente, τ = d/v.
- **`deriv`** (une seule ligne donnée) : « (1) En une période T, la crête arrive à la place de la suivante : elle
  parcourt λ. » (r : `crete-pari`). La ligne qui manque, la distance parcourue à la célérité v, est celle que l'élève
  choisit.
- **Question** (`Q`, ✓ en 2) : « Pendant une durée T, à la célérité v, la crête parcourt… »
  1. « v/T » · fb : « Tu as divisé la célérité par la durée. Une distance parcourue, c'est une célérité multipliée par
     une durée. » · indice : « Retourne τ = d/v de la leçon précédente : d = v·τ. »
  2. « v·T » · fb : « Oui : la crête parcourt v·T, et ce chemin vaut λ. Donc λ = v·T. »
  3. « T/v » · fb : « Tu as inversé la relation de la leçon précédente : T/v n'est pas une distance. Une distance,
     c'est une célérité multipliée par une durée. » · indice : « Vérifie les unités : (m·s⁻¹) × s donne des mètres. »
- **Révélation** : l'étiquette « λ = v·T » se pose sur la flèche « 2,0 m en 0,50 s ».
- **Après** (`fort`) : `apres.tex` : λ = v·T = v/N ; `apres.html` : « λ est aussi la distance parcourue par l'onde
  pendant une période. Cette corde a la célérité de la leçon précédente : 4,0 × 0,50 = 2,0 m, la longueur d'onde lue
  sur la photo. »
- Conceptions : (1) et (3) `OND-CALC-1` (« λ = c/T », `items.yaml` l. 85-86). Revient dans `glisse-N` (10), `rappel`
  (15), `bac-ed` II-2 (26), `bac2-l` (29), gabarit 2.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/ondes-mecaniques-periodiques/items.yaml` (l. 3-104) ; bible O2 ; ajoutées (+). **Cette table est
la liste « conception → étape » à rendre avec la leçon.**

| Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|
| `OND-DP-1` T et λ indépendantes | items | **`serre-pari`** ; gabarit 2 |
| `OND-DP-2` T et λ confondues, λ prise pour la distance parcourue | items | `photo-periodique`, `bac2-l` ; gabarits 2, 4 |
| `OND-FR-1` la fréquence dépend du milieu | items | `rappel` ; gabarit 2 |
| `OND-NAT-1` nature ou transport erronés | items | aucune ici : affrontée dans la leçon précédente (`ondes-progressives`), capacités 1.1.1.1 et 1.1.1.2 |
| `OND-CALC-1` relations inversées, intervalles mal comptés, cote non divisée | items | `frequence`, `lambda-vt`, `retard-T`, `rappel`, `cuve`, `bac`, `bac2-n`, `bac2-v`, `q1` |
| `OND-PH-2` concordance et opposition mal classées | items ; bible (« deux points distants de λ/2 en phase ») | **`phase-pari`**, `phase-q` (SVT) ; gabarit 7 |
| `OND-PH-3` période qui change avec la distance, rapport τ/T | items | **`heritage-pari`**, `retard-T` |
| `OND-DIF-1` condition de diffraction inversée | items ; bible | **`fente-large-pari`** ; gabarits 5, 8 |
| `OND-DIF-2` la diffraction change λ, N ou v | items ; bible ; 2024 R Q2-b, 2020 N I-4 | **`diffractee-pari`**, `q2`, `bac-ed` |
| `OND-DIF-3` « jet d'eau » : petite ouverture, faisceau fin | items | `fente-large-pari`, `meme-fente-pari`, `doc-diffraction` |
| `OND-DIF-4` l'ouverture décide seule, sans λ | items | **`meme-fente-pari`** ; gabarit 5 |
| `OND-DISP-1` v constante du milieu, quelle que soit N | items | `dispersif` |
| `OND-DISP-2` dispersif = qui atténue | items ; bible | `dispersif`, `q3` |
| `OND-DISP-3` la fréquence change dans un milieu dispersif | items | `q3` ; gabarit 6 |
| λ dépend de la source seule | bible | `rappel` |
| une seule λ mesurée (cote prise pour λ) | bible (piège de copie) | `bac`, `q1` ; gabarit 3 |
| échelle de la photo oubliée | bible (piège de copie) | `cuve` ; gabarit 3 |
| `retard-relation-fausse`, `celerite-depend-source` | leçon précédente | `sav-test`, `serre-pari` |
| +1 la période prise pour la durée du geste ou du repos | ajoutée | `motif` |
| +2 une demi-longueur d'onde prise pour λ (crête à creux) | ajoutée | `photo-periodique`, `crete-pari` |
| +3 toute onde périodique serait sinusoïdale | ajoutée | `sinus` |
| +4 ms, cm non convertis | ajoutée (bible O1, prérequis) | `frequence`, `bac2-v`, `bac2-l` |
| +5 sous des éclairs, on voit l'onde avancer | ajoutée | `strobo-pari` (enrichissement) |
| +6 un récepteur sur l'axe, ou avant l'ouverture, montre la diffraction | ajoutée (1.1.2.8) | `montage-us` ; gabarit 5 |
| +7 une demi-période prise pour T (maximum à minimum) | ajoutée | `bac2-n` ; gabarit 4 |
| +8 se servir d'une valeur que l'exercice fait trouver plus loin | leçon précédente | `bac` |
| +9 l'onde confondue avec le va-et-vient des points : la photo redevenue la même, la crête n'aurait pas bougé | ajoutée (lecture fausse du texte de `crete-pari`) | **`crete-pari`** |
| +10 toute répétition, même irrégulière, prise pour périodique | ajoutée | `sinus` |
| +11 l'étalement culminerait quand a est le plus proche de λ (lecture « égale » de la condition) | ajoutée | `doc-diffraction` |

**Un leurre principal par pari** (la liste « conception → étape » de B5) : `serre-pari` → `OND-DP-1` ;
`heritage-pari` → `OND-PH-3` ; `crete-pari` → +9 ; `phase-pari` → `OND-PH-2` (SVT) ; `strobo-pari` → +5 ;
`fente-large-pari` → `OND-DIF-1` ; `meme-fente-pari` → `OND-DIF-4` ; `diffractee-pari` → `OND-DIF-2`. Les
quatorze conceptions d'`items.yaml` propres à ce chapitre ont un leurre dans la leçon ; `OND-NAT-1` relève de la
leçon précédente. **En PC et en SM, `OND-PH-2` n'est pas affrontée** : sa capacité n'est pas à leur cadre.

---

## 7. Au bac (B6)

| Sujet | Lignes | Rôle ici |
|---|---|---|
| 2020 N, Ex. II (vérifié) | `pc/ondes-mecaniques-periodiques.md` l. 156-229 | **exemple commenté** (I-4, II-1 à II-3) |
| 2022 R, Ex. 2 partie 1 (sas, vérifié) | `_incoming/pc-spc-2022-r.md` l. 218-271 | **exemple complété** (Q1, Q3, Q4 ; Q2 en ligne donnée) |
| 2019 N, Ex. II partie 1 (vérifié ; figure « à confirmer sur le scan », l. 52) | même fichier, l. 12-54 | `retard-T` (Q4 citée) ; gabarit 3 (forme) |
| 2017 N, Ex. II (sas, vérifié) | `_incoming/pc-2017-n.md` l. 551-589, figure l. 856-902 | gabarit 3 (forme et tournure) |
| 2024 N, Ex. 2, Q1 (vérifié) | `pc/ondes-mecaniques-progressives.md` l. 133-140 | `dispersif` (`apres`) ; gabarit 1 |
| 2024 R, Ex. 2, Q2-b (sas, vérifié) | `_incoming/pc-spc-2024-r.md` l. 262-265 | `q2` |

### 7.1 L'exemple commenté : 2020 N, Exercice II (2,0 points sur 3, barème imprimé)

Bac PC 2020, session normale (NS 28F). Citations mot pour mot (l. 182-213) :
- « 4. (0,25) Lors de la diffraction d'une onde : » ; A « il y a modification de la fréquence » ; B « il y a
  modification de la longueur d'onde » ; C « il y a modification de la célérité » ; D « la fréquence, la longueur
  d'onde et la célérité ne sont pas modifiées ».
- « II - La pointe S d'un vibreur crée une onde progressive sinusoïdale de fréquence N à la surface libre de l'eau
  d'une cuve à ondes. » ; « L'onde, ainsi créée, se propage sans amortissement ni réflexion avec une célérité
  $v = 0{,}25\ \text{m.s}^{-1}$. » ; « La figure ci-contre reproduit l'aspect de la surface de l'eau à un instant
  $t_1$. Les lignes circulaires représentent les crêtes. »
- « 1. (0,5) En exploitant la figure ci-contre, déterminer la longueur d'onde $\lambda$. » ; « 2. (0,5) Trouver la
  fréquence N de l'onde. » ; « 3. (0,75) On considère un point M de la surface de l'eau situé à une distance
  $d = 5\ \text{cm}$ de la source S. Calculer le retard temporel $\tau$ du mouvement de M par rapport à celui de la
  source S. »

Déroulé de `bac-ed` : I-4 : D (r : `diffractee-pari`) ; II-1 : la cote couvre deux intervalles, 2λ = 1 cm,
λ = 0,5 cm (r : `cuve`, `bac`) ; II-2 : λ = v/N, d'où N = v/λ (littéral d'abord) = 0,25/(0,5 × 10⁻²) = 50 Hz
(r : `lambda-vt`) ; II-3 : τ = d/v = 0,05/0,25 = 0,2 s, soit 10 T (r : `retard-T`). Barème 0,25 + 0,5 + 0,5 + 0,75
cité.

### 7.2 Le second exemple, que l'élève complète : 2022 R, Exercice 2, partie 1 (2 points, barème imprimé)

Bac PC 2022, rattrapage (RS 28F), **sas** (à promouvoir, §9.3 point 6). Citations (l. 220-247) : « On crée, à un
instant choisi comme origine des dates $t = 0$, en un point $S$ de la surface de l'eau une onde mécanique progressive
sinusoïdale de fréquence $N$. La courbe de la figure ci-contre représente les variations en fonction du temps de
l'élongation $y_M$ d'un point $M$ du milieu de propagation situé à la distance $L = 2{,}5\ \text{cm}$ du point $S$. » ;
« 1. (0,5) La fréquence de l'onde est : » ; « 2. (0,5) Le point $M$ reprend le même mouvement de $S$ avec un retard
temporel $\tau$ de valeur : » ; « 3. (0,5) La célérité de l'onde à la surface de l'eau est : » ; « 4. (0,5) La
longueur d'onde $\lambda$ est : ». Les leurres de la leçon sont pris parmi les propositions imprimées (N : 25, 100 Hz ;
v : 0,25, 0,4 m.s⁻¹ ; λ : 2,5 cm, 0,5 m).

**Lignes choisies par l'élève** (B6, trois) : N = 50 Hz (`bac2-n`), v = 2,5 m·s⁻¹ (`bac2-v`), λ = 5 cm (`bac2-l`).

---

## 8. Les exercices générés (`components/pilote/exercices/ondes-periodiques.js`), huit gabarits

Format de `exercices/modele.js` ; tolérances, rejets et arrondis comme `ondes-progressives.md` §8 (lecture d'une
cote sur des crêtes posées sur des graduations ; `tol.rel` 0,02 sur un calcul). **Niveaux du cadre** : R
(restitution), E (application), P (résolution de problème) ; poids PC 50 / 15 / 35, SM 45 / 15 / 40, SVT 60 / 15 / 25
(`pc-pc.yaml` l. 43-56, `pc-svt.yaml` l. 48-60). Un gabarit qui enchaîne plusieurs grandeurs sur un document (λ puis
v puis τ en périodes ; T, τ, v, λ) est classé P.

| # | id | Filières | Niveau | Tirage et réponse | Capacités | Pièges |
|---|---|---|---|---|---|---|
| 1 | `per-definitions` | PC, SM, SVT | R, 1 | QCM et vrai ou faux tirés, formes 2020 N I-4, 2024 N Q1, 2024 R Q2-b : périodique, sinusoïdale, T, N, λ, diffraction (condition, onde diffractée : même N, même λ, crêtes circulaires derrière une ouverture étroite), dispersif | 1.1.2.1, 1.1.2.2, 1.1.2.4, 1.1.2.5, 1.1.2.6 | `OND-DIF-1`, `OND-DIF-2`, `OND-DISP-2`, `OND-DISP-3`, +3, +10 |
| 2 | `per-lambda` | PC, SM, SVT | R, 1 | v ∈ {0,20 ; 0,25 ; 2,0 ; 4,0 ; 340 ; 1 500} m·s⁻¹, N ou T tirés (Hz, kHz, ms) : λ, v, N ou T par λ = v·T = v/N ; une fois sur trois, même source dans deux milieux | 1.1.2.3, 1.1.2.2 | v/T, v·N (`OND-CALC-1`) ; λ inchangée d'un milieu à l'autre (`OND-FR-1`, bible) ; T et λ confondues (`OND-DP-2`, `OND-DP-1`) ; +4 |
| 3 | `per-photo` | PC, SM, SVT | **P, 3** | **document** : coupe verticale (formes 2017 N, avec sa tournure « une coupe verticale de la surface de l'eau à un instant t », et 2019 N) ou aspect de la cuve (forme 2020 N), n crêtes, cote sur k intervalles (k ∈ {2…6}), une fois sur deux une échelle écrite (1/2, 2/1) ; λ ; puis v (N donnée) ou N (v donnée) ; puis τ, en s et en périodes (forme 2019 N Q4), ou l'instant de la photo (forme 2017 N Q3) | 1.1.2.2, 1.1.2.3 ; PC 1.1.1.6 « une distance » ; SM, SVT 1.1.1.6 | crêtes comptées au lieu des intervalles, cote non divisée (`OND-CALC-1`, bible) ; échelle oubliée (bible) ; τ/T pris pour τ (`OND-PH-3`) ; d/T (`OND-CALC-1`) |
| 4 | `per-film` | PC, SM, SVT | **P, 3** | **document** : film y_M(t) d'un point à L de S (forme 2022 R) : T, N, τ (début du mouvement), v = L/τ, λ = v·T | 1.1.2.1, 1.1.2.3, 1.1.1.5 | demi-période (+7) ; deux périodes pour une (`OND-CALC-1`) ; τ lu au premier maximum ; L prise pour λ (`OND-DP-2`) ; +4 |
| 5 | `per-diffraction` | PC, SM, SVT | E, 2 | a et λ (ou N et v) tirés : diffraction notable ? ; même a, deux λ ; profils d'amplitude à apparier aux fentes ; **document** : photo de cuve avec ouverture, cote avant et après la paroi, λ à mesurer des deux côtés (1.1.2.7) ; une fois sur trois, le **montage** : choisir les éléments (émetteur, fente, récepteur, oscilloscope ; un intrus) et leur ordre, où placer le récepteur, quelle fente pour 40 kHz ; variante **sonore** (haut-parleur, microphone, son de quelques kHz) une fois sur deux | 1.1.2.4, 1.1.2.5, 1.1.2.7, 1.1.2.8 | `OND-DIF-1`, `OND-DIF-3`, `OND-DIF-4`, `OND-DIF-2`, +6, +11 |
| 6 | `per-dispersif` | PC, SM, SVT | R, 1 | deux couples (N, λ) ou (N, v), tirés dispersifs une fois sur deux : dispersif ou non ? ; la définition | 1.1.2.6 | `OND-DISP-1`, `OND-DISP-2`, `OND-DISP-3` |
| 7 | `per-phase` | **SVT** | R, 2 | λ et d tirés (d = kλ, (2k + 1)λ/2, ou autre) : en phase, en opposition, ni l'un ni l'autre ; une fois sur deux, d donnée par τ et v | svt 1.1.1.6 | `OND-PH-2` (trois formes) |
| 8 | `per-probleme` | PC, SM, SVT | P, 3 | ultrasons ou cuve : à partir de v et de a, la fréquence la plus haute qui donne une diffraction (a ≤ v/N, d'où N ≤ v/a) ; puis le retard d'un point en périodes | 1.1.2.3, 1.1.2.4 | inégalité retournée (`OND-DIF-1`) ; v·a (`OND-CALC-1`) ; +4 |

**Poids de tirage** (pour tenir les niveaux du cadre ; R = 1, 2, 6 (+ 7 en SVT) ; E = 5 ; P = 3, 4, 8) :

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | R / E / P |
|---|---|---|---|---|---|---|---|---|---|
| PC | 15 | 20 | 13 | 12 | 15 | 15 | — | 10 | 50 / 15 / 35 |
| SM-A, SM-B | 13 | 20 | 15 | 13 | 15 | 12 | — | 12 | 45 / 15 / 40 |
| SVT | 15 | 18 | 10 | 8 | 15 | 12 | 15 | 7 | 60 / 15 / 25 |

**Couverture (B7)** : 1.1.2.1 (1, 4), 1.1.2.2 (1, 2, 3), 1.1.2.3 (2, 3, 4, 8), 1.1.2.4 (1, 5, 8), 1.1.2.5 (1, 5),
1.1.2.6 (1, 6), 1.1.2.7 (5), 1.1.2.8 (5), svt 1.1.1.6 (7). Aucun gabarit ne tire la stroboscopie, Δφ, θ = λ/a, ni la
nature de l'onde (`OND-NAT-1`, chapitre précédent). En PC et en SM, le gabarit 7 n'est ni tiré ni listé. **Renvois de
`fin`** : définitions → 1 ; λ = v·T → 2 ; photo, cote, échelle → 3 ; film → 4 ; diffraction, montage → 5 ;
dispersif → 6 ; (SVT) état de vibration → 7 ; problème → 8.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

`sav-test` (autre corde, v = 2,0 m·s⁻¹) : 0,60/2,0 = 0,30 s ; leurres 2,0/0,60 = 3,3 s, 0,60 × 2,0 = 1,2 s. Corde de
la figure-clé (v = 4,0 m·s⁻¹, y_S = 3 sin(2πt/T), crête en x quand t − x/v = T/4 [mod T]). `serre-pari` :
λ = 4,0 × 0,50 = 2,0 m, puis 4,0 × 0,25 = 1,0 m ; à 1,0 s le front est à 4,0 m ; crêtes à 1,5 et 3,5 m (2,0 Hz), à
0,75 ; 1,75 ; 2,75 ; 3,75 m (4,0 Hz). `motif` : 0,50 ; 0,20 ; 0,30 s. `frequence` : 1/0,500 = 2,0 Hz ; leurres
1/500 = 0,0020 Hz et 0,50 (T en s recopiée). `heritage-pari` : τ = 1,20/4,0 = 0,30 s. `photo-periodique`
(t = 0,75 s) : front à 3,0 m = 1,5 λ ; crêtes à 0,50 m et 2,50 m, sur les graduations de 0,50 m ; leurres 3,0 et
1,0 m. `crete-pari` : la crête de 0,50 m est à 2,50 m à t = 1,25 s ; leurres 0 et 1,0 m. `lambda-vt` : 4,0 × 0,50
= 2,0 m ; leurres littéraux v/T, T/v. `glisse-N` (photo à 1,0 s) : N = 2,0 Hz, λ = 2,0 m, crêtes à 1,5 et 3,5 m ;
N = 4,0 Hz, λ = 1,0 m, quatre crêtes ; N = 8,0 Hz, λ = 0,50 m, huit crêtes : à chaque position au moins deux crêtes,
donc une cote de crête à crête. `retard-T` : 3,0/4,0 = 0,75 s = 1,5 × 0,50 ; leurres 0,75 T et 3,0/0,50 = 6 T.
`phase-pari` : 2,0 − 1,0 = 1,0 m = λ/2 ; A atteint à 0,25 s, B à 0,50 s ; à t = 0,875 s, A a vibré 0,625 s = 1,25 T
(en haut), B 0,375 s = 0,75 T (en bas) ; à t = 1,125 s, A 1,75 T (en bas), B 1,25 T (en haut) ; le front est à 3,5 m
à 0,875 s. `phase-q` : 3,0/2,0 = 1,5. `rappel` : 8,0/2,0 = 4,0 m ; leurres 2,0 et 16 m. Cuve : `cuve` 3,0/5 = 0,60 cm
sur la figure, × 2 = 1,2 cm ; leurres 0,60 cm (échelle oubliée) et 6,0/6 = 1,0 cm (crêtes comptées). `fente-large-pari`
: 4,0/0,50 = 8. `meme-fente-pari` : 2,0/0,50 = 4, 2,0/2,0 = 1. `diffractee-pari` : 0,50/2,0 = 0,25. `montage-us` :
340/40 000 = 8,5 × 10⁻³ m ; fente de 5 mm, a/λ = 0,59 : sin θ = λ/a > 1, aucun zéro de l'enveloppe ; amplitude
relative à 90° ≈ |sin(1,85)/1,85| ≈ 0,52. `doc-diffraction` : 10/8,5 = 1,18, premier minimum à sin θ = 0,85
(θ ≈ 58°) ; 20/8,5 = 2,35, minimums à sin θ = 0,425 et 0,85 (θ ≈ 25° et 58°) ; ces angles servent au dessin, ne
s'affichent pas. `dispersif` : 0,020 × 10 = 0,20 et 0,012 × 20 = 0,24 m·s⁻¹ ; non dispersif : 0,20/20 = 1,0 cm. Bac :
2020 N, 2λ = 1 cm, λ = 0,5 cm, N = 0,25/0,005 = 50 Hz, τ = 0,05/0,25 = 0,2 s = 10 × 0,02 ; 2022 R, T = 35 − 15 = 20 ms,
N = 50 Hz, leurres 1/0,010 = 100 et 1/0,040 = 25 Hz ; v = 0,025/0,010 = 2,5, leurres 0,0025/0,010 = 0,25 et
0,010/0,025 = 0,4 ; λ = 2,5 × 0,020 = 0,050 m, leurres 2,5 cm et 2,5 × 0,2 = 0,5 m. Bilan : `q1` 2,0/4 = 0,50 ; 2,0 ;
2,0/5 = 0,40. **Aucun leurre ne coïncide avec la réponse de son étape.** 2,0 m revient souvent (λ de la figure-clé) :
réponse de `photo-periodique` et `crete-pari`, leurre de `serre-pari` et `rappel`, jamais réponse de deux étapes
voisines sans changement de question.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. fiche `diffraction` (sans pari) | Grimaldi observe la diffraction de la lumière et forge le mot, dans un livre publié en 1665 | [Wikipédia, *Francesco Maria Grimaldi*](https://en.wikipedia.org/wiki/Francesco_Maria_Grimaldi) (lu le 2026-12-10 : « coined the word 'diffraction' » ; « Physico-Mathesis de Lumine, Coloribus et Iride (1665) ») | [S] : le livre non lu |
| 2. fiche `stroboscope` (sans pari) | Plateau (Belgique) et Stampfer (Autriche) inventent le stroboscope, presque en même temps, en 1833 ; le mot vient du grec « tourbillon » et « regarder » | [Wikipédia, *Stroboscope*](https://en.wikipedia.org/wiki/Stroboscope) (lu le 2026-12-10 : « generally credited with the introduction of the stroboscope in 1833 » ; « almost simultaneous and independent invention ») | [S] |

[L] : aucune. Aucune place n'est un pari (B8) : la bible ne donne pas d'accroche vérifiée pour ce chapitre (« [NT] »,
l. 363). Une expérience historique à prédire reste à trouver (§10 point 6).

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Les définitions** (période, onde périodique, onde sinusoïdale, λ sous ses deux formes) : écrites d'après
   l'ancienne leçon (`lesson.md` l. 29-31, l. 123) ; **aucun manuel marocain dans le dépôt**. À confronter avant la mise
   en ligne ; « en phase », « en opposition de phase » aussi.
2. **La stroboscopie** : hors du cadre (bible O2, l. 355). Étape gardée en enrichissement, étiquetée à l'écran, à
   trancher (§10 point 1).
3. **Les valeurs de `dispersif`** (10 Hz : 2,0 cm ; 20 Hz : 1,2 cm) : calculées par moi avec la relation de dispersion
   des ondes de surface (gravité et tension superficielle, profondeur 4 mm, σ = 0,072 N·m⁻¹), qui donne environ 10,7 Hz
   pour 2,0 cm et 19,5 Hz pour 1,2 cm. Ordre de grandeur plausible, **non sourcé** : à relire, ou à remplacer par des
   valeurs d'un manuel. Que la surface de l'eau soit dispersive est dit par l'ancienne leçon (`spec-extension.md` l.
   184), sans source.
4. **La cuve et la fréquence** : `spec-scene-cuve.md` prend v = 0,20 m·s⁻¹ à toutes les fréquences (40 Hz → 0,50 cm),
   ce qui contredit `dispersif`. Le plan **n'affiche aucune fréquence** dans les étapes de diffraction (17 à 20) : la
   cuve y est réglée par λ. Le relecteur dit si c'est assez.
5. **La condition « a ≤ λ »** : le cadre l'écrit ainsi ; la cuve montre un étalement qui croît de façon continue, déjà
   visible à a = 2λ. Aucun texte ne dit « sans diffraction » d'une image à a = 2λ ; `meme-fente-pari` part de a = 4λ
   (« peu étalée »), `fente-large-pari` de a = 8λ (« presque tout droit »). Le relecteur vérifie qu'aucune image ne
   paraît contredire `doc-diffraction`, où la fente de 20 mm (≈ 2,4 λ) étale encore l'onde.
6. **Les entrées du sas** (2022 R, 2017 N, 2024 R) : à promouvoir avant la mise en ligne ; 2022 R porte l'exemple
   complété.
7. **2019 N** : la cote de 1,5 cm « à confirmer sur le scan » (l. 51-52) ; seule la tournure de Q4 est citée.
8. **Ultrasons** : 40 kHz (bible O2, l. 358) et 340 m·s⁻¹ donnent 8,5 mm ; valeurs de la leçon, données dans l'énoncé.
9. **SVT** : cadre « Sciences agronomiques » [NC] (`pc-svt.yaml` l. 417) ; tant que le rattachement tient, l'état de
   vibration est SVT seulement. Aucun sujet SVT ni SM de ce chapitre n'est transcrit.
10. **Le filtre par filière** : le moteur ne l'a pas (§1.4). À écrire avant les deux étapes SVT.
11. **Le dessin de la diffraction et les profils** utilisent une enveloppe de fente (Fraunhofer, champ lointain) en
    interne : à garder hors de l'écran et du lecteur d'écran. Un banc réel de TP est en champ proche (récepteur à
    quelques dizaines de cm) : la forme exacte des profils, et la position des minimums, sont **à vérifier** contre un
    relevé de TP ou un manuel ; seul le sens (plus étroite, plus large ; minimums seulement si a > λ) est affirmé.
12. **Notation** : N et v ici, f et c dans `items.yaml` et `lesson.md` ; les items repris doivent être réécrits.
13. **Histoire** : deux sources secondaires seulement.
14. **Prérequis** : la période et la fréquence au collège (bible [À VÉRIFIER]).
15. **Lecture de la leçon précédente** : faite dans `/home/user/BAC-int` (fichiers `ondes-progressives-*.js`), et
    non par `git show lecon/ondes-progressives:…` (pas de terminal dans cette séance) ; les deux peuvent différer.
    Les noms de paramètres du jeu `corde` (§3.4) sont à confirmer sur la branche.
16. **Poids de tirage des gabarits** (§8) : le cadre donne la répartition R / E / P de l'**examen** ; l'appliquer au
    tirage des exercices est une décision de ce plan, à confirmer par le propriétaire.
17. **Lisibilité de la cuve à 390 px** : λ = 0,50 cm sur une cuve de 24 cm de large ferait environ 8 px par
    intervalle. Le jeu `cuve` cadre sur la zone de l'ouverture (environ 8 cm de large) dans les étapes 17 à 20 ; à
    contrôler sur capture.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **`strobo-pari`** : garder l'étape d'enrichissement (elle explique comment on fige une image de l'onde et prépare la
   mesure de λ) ou la couper. Sans elle : 30 étapes en PC et SM, rappel à 12/30 (40 %).
2. **Le filtre par filière** dans `noyau.js` (étapes `filieres: ['SVT']` absentes en PC et SM), ou, à défaut, une leçon
   SVT séparée ; un bouton « passer » ne suffit pas.
3. **Deux jeux nouveaux dans `corde`** (`cuve`, `ultrasons`) : pas de type nouveau ; reprise de géométrie de `cuve.ts`.
4. **Notation N** (sujets) plutôt que f (ancienne leçon).
5. **Les exemples du bac** : 2020 N commenté (vérifié) ; 2022 R complété (sas, à promouvoir).
6. **Une expérience historique à prédire** : aucune sourcée ; les deux fiches suffisent-elles ?
7. **La bible O2 l. 318** range la comparaison de deux points (d = kλ, (2k + 1)λ/2) parmi les formes du bac de toutes
   les filières ; le cadre ne l'écrit qu'en SVT (§1.4). À corriger dans la bible, par une autre séance (ce plan ne
   touche pas d'autre fichier).
8. **Les poids de tirage** des gabarits (§8, §9.3 point 16).

---

## 11. Défauts des plans précédents : comment ce plan les tient

- **La réponse avant la question** : v n'est pas écrite avant `lambda-vt` (et le `sav-test` prend une autre corde) ;
  `crete-pari` ne montre ni v ni la course, et son sous-titre ne porte que T ; `lambda-vt` ne donne qu'une ligne sur
  deux ; `motif` demande une durée avant de nommer la période ; `sinus` ne définit pas « sinusoïdale » avant la
  question ; `heritage-pari` ne dit pas que M refait le geste de la main ; `photo-periodique` ne marque pas les
  crêtes ; `diffractee-pari` a un titre neutre (« Derrière la paroi ») et pose les règles sans lecture ; aucune
  fréquence dans les étapes de diffraction ; `phase-pari` cache B ; `dispersif` donne la valeur attendue sans
  dispersion (1,0 cm), pas la conclusion ; le nom « diffraction » paraît après `glisse-a`, « dispersif » après
  `dispersif`.
- **Les options** : nues, même patron (trois comparatifs, trois nombres, trois positions) ; seules les copies du bilan
  portent une raison ; « aucune » juste une fois.
- **Le mouvement** : rien ne bouge hors d'une révélation ou d'une manipulation ; l'image « avant » de
  `meme-fente-pari` est figée ; la cuve n'empile jamais deux champs.
- **Les filières** : chaque étape et chaque gabarit porte les siennes (§4, §8) ; rien de réservé n'est montré ailleurs.

---

## 12. Critiques traitées (révision du 2026-12-10)

**Changé, critique pédagogique (bloquants)** : fb de l'option 2 de `crete-pari` (point et crête distingués) ; leurre
« 0,50 m » remplacé par « 0 m » (+9, nouvelle conception, leurre principal du pari) ; `diffractee-pari` titré
« Derrière la paroi », options « à 2,0 cm / à moins de / à plus de » ; `heritage-pari` sans la phrase qui donnait la
réponse, options « égale / plus longue / plus courte » ; `sinus` demande quelles mains donnent une onde périodique
(+3 et +10 vraiment confrontées ; l'ancien tag +4 de (c) était faux), la définition passe dans `apres` ; `motif`
demande une durée, le mot « période » vient après ; montage et profils corrigés (5 mm : décroissance sans minimum ;
minimums réservés aux fentes de 10 et 20 mm, « moins étalées ») ; `phase-pari` figée à t = 0,875 s, écrite au plan ;
`glisse-N` à {2,0 ; 4,0 ; 8,0} Hz ; troisième modèle rédigé, `lambda-vt` (§5.3).

**Changé, critique pédagogique (à corriger)** : `lambda-vt` ne donne qu'une ligne, l'élève choisit v·T ;
`meme-fente-pari` montre l'ancien réglage en image figée et propose « aussi / plus / moins étalée », à partir de
a = 4λ (a = 2,0 cm, λ 0,50 puis 2,0 cm) au lieu du « couloir presque droit » à 2λ ; `retour` passé avant
`dispersif` (parties 9 et 10 inversées) ; leurres de `montage-us` de même forme ; `doc-diffraction` à trois fentes,
« quelle fente donne le profil le plus large ? » ; `frequence` : leurre 0,50 Hz ; sous-titre de `crete-pari` réduit
à T, règle déclarée dans le `set` ; règle de `photo-periodique` tous les 0,50 m, citation 2017 N retirée (portée par
le gabarit 3) ; `q2` réécrite ; `q1` sans ambiguïté, leurre « λ = 2,0 cm » ; échelle écrite sur la figure de `cuve` ;
`sav-test` sur une autre corde, et le second chemin de `crete-pari` assumé (§3.1).

**Changé, critique de fidélité** : la stroboscopie étiquetée « Pour aller plus loin » à l'écran, sans attribution au
sujet 2020 N ; gabarits 3 et 4 classés P et poids de tirage par filière (§8) ; onde diffractée circulaire dans
`diffractee-pari` et `fin` ; `fente-large-pari` rattachée à 1.1.2.4, 1.1.2.7 tenue par `doc-diffraction` et par un
document de cuve dans le gabarit 5 ; exclusion PC et SM de l'état de vibration marquée [DÉDUIT], correction de la
bible renvoyée au §10 point 7 ; `cuve` rattachée à 1.1.2.2 et pc-pc 1.1.1.6 en PC ; variante sonore et choix des
éléments du montage dans le gabarit 5 ; `OND-NAT-1` retirée du gabarit 1 (chapitre précédent) ; contrôle des images
à 2λ ajouté au §9.3 point 5.

**Non suivi, avec la raison** :
- *Balayage du TP avec la fente de 20 mm dans `montage-us`* (fidélité) : l'étape rattachée à 1.1.2.4 montrerait
  d'abord une fente plus large que λ, juste après la condition du cadre « a ≤ λ ». Le cadre (condition) l'emporte sur
  l'objectif de TP pour cette étape ; les minimums du TP sont montrés dans `doc-diffraction` (fentes de 10 et 20 mm),
  ce que la critique pédagogique demande aussi.
- *Un document de cuve où l'élève mesure λ avant et après la paroi, dans la leçon* (fidélité) : ajouté au gabarit 5,
  pas en étape. Une étape de plus déplacerait le rappel et doublerait `diffractee-pari`, qui fait déjà lire λ des deux
  côtés de la paroi ; `doc-diffraction` porte une seule idée (B4).
- *`meme-fente-pari` en question « Q »* (pédagogie, à discuter) : gardé en pari. La condition n'a été vue qu'à λ fixe,
  où `OND-DIF-4` répond juste (`items.yaml` l. 32-34) ; c'est le seul moment où ce modèle peut se tromper, et la
  prédiction avant la course est ce qui le révèle.
- *Remplacer `q3` par une copie de calcul* (pédagogie, à discuter) : `q3` est la seule copie juste du bilan et le seul
  leurre de la leçon pour `OND-DISP-3`. λ = v·T avec conversion et τ en périodes sont travaillés par `bac2-l`,
  `retard-T`, `bac-ed` II-3 et les gabarits 2, 3, 4.
- *Faire choisir tous les éléments du montage dans `montage-us`* (pédagogie, à discuter) : porté par le gabarit 5 ;
  l'étape garde une seule question, la place du récepteur, pour tenir A1.
- *Rendre `strobo-pari` moins « correspondance de nombres »* (pédagogie, à discuter) : partiellement. N n'est plus
  dans le sous-titre, seulement sur la figure ; une option à 4,0 éclairs par seconde n'est pas ajoutée, car l'image
  vue (deux formes superposées) demanderait une explication hors cadre pour une étape déjà hors cadre.
- *Citer 1.1.1.1 et 1.1.1.2 dans le gabarit 1* (fidélité, à discuter) : le tirage `OND-NAT-1` est retiré plutôt
  qu'étendu au chapitre précédent (B7 : la leçon ne les enseigne pas).
- *Corriger la bible O2 l. 318* : signalé (§10 point 7), non fait, la consigne interdit de toucher un autre fichier.
