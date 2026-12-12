# Spec v3 : la propagation d'une onde lumineuse (`pc/propagation-onde-lumineuse`)

> Plan d'auteur pour la leçon pilote `/pilote/lumiere` (dossier de contenu `content/pc/propagation-onde-lumineuse/`,
> fichiers `lumiere-*.js`). Troisième leçon du sous-domaine « Ondes », après
> [`ondes-progressives.md`](ondes-progressives.md) et [`ondes-periodiques.md`](ondes-periodiques.md), toutes deux en
> ligne. Règles : [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md).
> Fiche : bible O3 (`docs/bible/02-physique.md`, l. 376-454 ; tableau l. 176). Leçon minée, non portée :
> `content/pc/propagation-onde-lumineuse/` (`lesson.md` R0 à R6, `items.yaml` : huit `misconceptions` l. 4-35,
> `spec-scene-diffraction.md` : la scène « banc de diffraction » de l'autre moteur). Sujets : `docs/sujets/pc/
> propagation-onde-lumineuse.md` (2021 N, vérifié) et le sas `docs/sujets/_incoming/` (2025 R, 2023 R, 2012 R, 2015 N,
> 2010 R ; §7, §9.3).
>
> **Aucune scène d'un type nouveau.** Le fichier de scènes copie la scène `corde` d'`ondes-periodiques` (comme
> `ondes-periodiques` a copié celle d'`ondes-progressives`) et lui ajoute deux **jeux** : `banc` (adapté du jeu
> `ultrasons` : émetteur, plaque à fente, récepteur devenus laser, fente ou fil, écran) et `prisme`. Le jeu `cloche`
> revient d'`ondes-progressives`, le jeu `corde` gagne un second milieu. `droite`, `quiz`, `end` se copient (§3.4).
> Les deux jeux nouveaux sont à confirmer (§10 point 1), avec leur variante.
>
> **Format** : 33 étapes dans les trois filières (7 paris de prédiction, 16 questions, 6 « Vérifie », 1 manipulation,
> 3 étapes sans action dont la fin), 7 gabarits. Rien n'est masqué par filière (ADR 0052 point 4). Révisé le
> 2026-12-12 d'après deux critiques (§12).
>
> **Tout nombre est à recalculer par le code** (`lumiere-outils.js`) ; les valeurs écrites ici sont des contrôles
> faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

Des deux leçons précédentes, **repris sans être réenseigné** (rappel d'une ligne au plus, à l'étape indiquée) :
une onde mécanique a besoin d'un milieu matériel, le réveil sous cloche : on ne l'entend plus, on voit encore le
marteau frapper (`ondes-progressives`, `vide-pari` ; point de départ de `vide`) ; la célérité v dépend du milieu ;
λ = v·T = v/N, « le rythme vient de la source, la célérité vient du milieu » (`ondes-periodiques`, `lambda-vt`,
`retour` ; rappelé à `lambda-nu` et `nu-pari`) ; la diffraction derrière une ouverture étroite, nette quand a est de
l'ordre de λ ou plus petite (capacité `1.1.2.4`), la même ouverture diffracte davantage une onde plus longue, l'onde
diffractée garde λ, N et v (`glisse-a`, `meme-fente-pari`, `diffractee-pari` ; rappelé à `onde` et `bleu-pari`) ;
milieu dispersif : v dépend de N (`dispersif` ; rappelé dans l'`apres` de `dispersion`). **Ne sont pas réenseignés** :
la condition de la cuve, le montage à ultrasons, la définition de λ et de la période.

Prérequis hors de ces leçons (bible O3, prérequis) : l'angle en radians et tan θ ≈ θ pour les petits angles (testé en
tête, `sav-test`, parce que L = 2λD/a en dépend) ; la lumière blanche contient des couleurs, et leur ordre dans
l'arc-en-ciel (collège) ; la réfraction [À VÉRIFIER, bible : niveau exact] : **non utilisée** comme loi, seulement
nommée (§1.3).

**Le fil : « la lumière est une onde de très petite longueur d'onde, et son rythme ne change jamais ».** En fermant
une fente, la tache s'élargit (énigme) : la lumière se diffracte, c'est une onde, mais elle traverse le vide. Sa
longueur d'onde est si petite qu'il faut un écran lointain pour voir l'éventail, d'angle θ = λ/a, que reculer l'écran
n'ouvre pas (`ecran-pari`). Dans un milieu transparent, elle ralentit (n = c/v) sans changer de rythme (`nu-pari`),
donc λ diminue ; comme v dépend de la fréquence, le prisme sépare les radiations de la lumière blanche.

### 1.2 Le nom et les capacités officielles

Chapitre « 3- Propagation d'une onde lumineuse » (cadres 2025 : PC p. 5-6, `pc-pc.yaml` l. 111-126 ; SM p. 5-6,
`pc-sm.yaml` l. 112-127 ; SVT p. 6, `pc-svt.yaml` l. 113-129). Annexe des contenus, mot pour mot (PC p. 20,
`pc-pc.yaml` l. 509 ; SM p. 21, `pc-sm.yaml` l. 523) : « 3.1. Mise en évidence expérimentale de la diffraction de la
lumière. », « 3.2. Propagation de la lumière dans le vide : modèle ondulatoire de la lumière. », « 3.3. Propagation de
la lumière dans les milieux transparents : indice du milieu - mise en évidence du phénomène de dispersion de la lumière
par un prisme. » TP (PC p. 26, l. 539-540 ; SM p. 27, l. 552-553) : « 3- Diffraction des ondes lumineuses. »,
objectifs « Mettre en évidence expérimentalement le phénomène. » et « Vérifier la relation θ = λ/a . » ; « 4- Dispersion
de la lumière blanche. », objectif « Déterminer l'indice de réfraction d'un milieu transparent. » SVT : pas d'annexe
(`pc-svt.yaml` l. 418).

| Id (les trois filières) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.1.3.1` | Savoir que la lumière a un aspect ondulatoire, en se basant sur le phénomène de diffraction. | `fente-pari`, `onde`, `bac2-L` (2025 R 2-1, ligne donnée) |
| `1.1.3.2` | Connaître l'influence de la dimension de l'ouverture ou de l'obstacle sur le phénomène de diffraction. | `fente-pari`, `theta`, `glisse-a`, `produit`, `cheveu-pari`, `retour` |
| `1.1.3.3` | Exploiter un document ou une figure de diffraction dans le cas des ondes lumineuses. | `cheveu-pari`, `droite`, `bac`, `bac-ed`, `bac2-L` ; gabarits 4, 5 |
| `1.1.3.4` | Connaître et exploiter la relation λ = c / ν. | `lambda-nu`, `lambda-milieu`, `indice-nu`, `bac-ed` (2-1) |
| `1.1.3.5` | Définir une lumière monochromatique et une lumière polychromatique. | `lambda-nu` (`apres` : monochromatique), `newton-pari` (`apres` : polychromatique), `bac-ed` (1), `fin` |
| `1.1.3.6` | Connaître les limites des longueurs d'onde dans le vide du spectre visible et les couleurs correspondantes. | `spectre` (bornes, ordre des couleurs) ; gabarit 1 |
| `1.1.3.7` | Savoir que la fréquence d'une radiation monochromatique ne change pas lorsqu'elle passe d'un milieu transparent à un autre. | `nu-pari`, `lambda-milieu`, `bac2-n`, `q2` |
| `1.1.3.8` | Savoir que les milieux transparents sont plus ou moins dispersifs. | `dispersion`, `prisme-pari`, `bac-ed` (2-3) |
| `1.1.3.9` | Connaître et exploiter la relation n = c / v . | `indice`, `dispersion`, `bac2-v` |
| `1.1.3.10` | Déterminer l'indice de réfraction d'un milieu transparent pour une fréquence donnée. | `indice-nu`, `bac2-n` ; gabarit 7 (dont 2010 R Q2) |
| `1.1.3.11` | Proposer le schéma d'un montage expérimental permettant de mettre en évidence le phénomène de diffraction dans le cas des ondes lumineuses. | `montage` ; gabarit 6 |
| `1.1.3.12` | Connaître et exploiter la relation θ = λ/a et connaitre l'unité et la signification de θ et λ. | `sav-test` (prérequis), `bleu-pari`, `theta`, `ecran-pari`, `L-formule`, `rappel`, `q1`, `q3` |
| `1.1.3.13` | Exploiter des mesures expérimentales pour vérifier la relation θ = λ/a . | `droite` ; gabarit 5 |
| annexe 3.2 (PC, SM ; aucun tiret) | « Propagation de la lumière dans le vide : modèle ondulatoire de la lumière. » | `vide` ; 2025 R Q1-A ; gabarit 1 |

**Écarts de libellé** (relevés sur les trois cadres) : SVT 1.1.3.4 imprime « λ = c/υ » (upsilon, coquille notée
`pc-svt.yaml` l. 120 et l. 425) ; SM 1.1.3.6 « dans le vide, du spectre visible » (virgule) ; « connaitre » sans accent
dans 1.1.3.12 (les trois). Même sens partout. **Les treize capacités sont les mêmes dans les trois filières.**

### 1.3 Hors de cette leçon, et pourquoi

**[DÉDUIT]** marque ce qui vient d'un silence du cadre.

- **La nature électromagnétique de la lumière et son mécanisme** (ancienne leçon R1, champs qui s'entretiennent) :
  « la lumière fait partie des ondes électromagnétiques » est la capacité `pc-pc 1.3.4.3` (chapitre
  `ondes-em-modulation`, PC et SM seulement ; le cadre SVT exclut ce chapitre, `pc-svt.yaml` l. 421). Ici, la leçon
  dit seulement que la lumière n'est pas une onde mécanique et se propage dans le vide (annexe 3.2). Le mot
  « électromagnétique » n'a qu'une fiche, étiquetée « Programme PC et SM (utile pour tous) » (§10 point 6).
- **La loi de Descartes et tout calcul de déviation** (ancienne leçon R5) [DÉDUIT] : aucune capacité de ce chapitre
  ne la nomme ; aucun sujet relevé ne la demande (ni « Descartes », ni « sin i », ni « déviation » dans
  `docs/sujets/`). Le jeu `prisme` calcule les rayons pour les dessiner, ne l'affiche jamais. « Le violet est le plus
  dévié » est un **constat** de l'image (annexe 3.3, « mise en évidence … par un prisme »), jamais une conséquence
  démontrée de n. **Réserve** : l'objectif du TP « 4- Dispersion de la lumière blanche » est « Déterminer l'indice de
  réfraction d'un milieu transparent » (`pc-pc.yaml` l. 540 ; `pc-sm.yaml` l. 553), ce qui se fait d'ordinaire au
  prisme, par la déviation. Le défaut tient tant qu'aucun sujet ne donne les formules du prisme ; il se rouvre au
  premier sujet du sas qui les donne.
- **Une relation n(λ)** n'est jamais **apprise** ; elle est **fournie** quand un sujet la donne. 2010 R, Ex. 1, Q2
  (`_incoming/pc-2010-r.md` l. 833-841, 1 pt) donne n = 1,484 + 5,6·10⁻¹⁵/λ² ; l'élève calcule n pour λ'₀ = 400 nm,
  puis v et τ'. C'est la capacité `1.1.3.10` (« pour une fréquence donnée »), jointe à 1.1.3.8 et à `1.1.1.5`. Le
  gabarit 7 la tire, relation donnée dans l'énoncé (§8).
- **Interférences, réseaux, polarisation, profil d'intensité** [DÉDUIT] : aucun tiret. Le banc ne montre jamais deux
  fentes ; les taches secondaires sont dessinées, jamais mesurées ni nommées (spec de scène §2.5, reprise).
- **La diffraction près de l'objet (Fresnel), dont le point d'Arago** [DÉDUIT] : aucun tiret, aucun sujet du corpus ;
  pour un obstacle, le bac ne demande que le fil ou le cheveu (2021 N 3.3, 2012 R Q4). Arago n'a qu'une fiche
  « Pour aller plus loin », sans pari (§9.2, §10 point 4).
- **Le critère λ/a > 10⁻³** : écrit par le corrigé arabe de 2012 R (`_incoming/pc-2012-r.md` l. 1386), ni par le
  cadre ni par la leçon ancienne. Non enseigné ; la leçon répond à 2012 R Q1 comme le corrigé, « a petite, de l'ordre
  de λ », et ses fentes respectent ce critère (λ/a ≥ 2·10⁻³) (§10 point 3).
- **L'énergie du photon** (2015 N, Q3) : capacité `1.4.6.4` « Connaître et exploiter la relation ΔE = h.ν »
  (`pc-pc.yaml` l. 371, p. 13 ; `pc-sm.yaml` l. 386, p. 14), chapitre `atome-mecanique-newton`, absent du cadre SVT
  (`pc-svt.yaml` l. 421). Aucun gabarit de cette leçon ne la tire.
- **Le retard dans une fibre** (2010 R, 2015 N) : la mesure de τ est la capacité `1.1.1.5` d'`ondes-progressives` ;
  elle entre seulement dans un énoncé du gabarit 7, rappelée en une ligne (§8).

### 1.4 Filières

| | PC | SM-A, SM-B | SVT |
|---|---|---|---|
| Étapes | les 33 | les 33 | les 33 |
| Capacités | 1.1.3.1 à 1.1.3.13 ; annexe 3.2 | idem | 1.1.3.1 à 1.1.3.13 (λ = c/υ imprimé) ; pas d'annexe |
| TP de l'annexe | l. 539-540 | l. 552-553 | pas d'annexe |
| Au bac (sujets transcrits) | 2021 N ; sas : 2025 R, 2023 R, 2012 R, 2015 N, 2010 R | aucun | aucun transcrit (SVT 2026 R résumé par la bible, §9.3) |
| Niveaux R / E / P | 50 / 15 / 35 (`pc-pc.yaml` l. 72) | 45 / 15 / 40 (`pc-sm.yaml` l. 73) | 60 / 15 / 25 (`pc-svt.yaml` l. 75) |

**Rien de réservé.** Deux points propres à des filières : la fiche « électromagnétique » (§1.3), montrée à tous avec
l'étiquette de l'ADR 0052 point 4 ; et l'étape `vide`, dont la base est l'annexe 3.2 en PC et SM. **Pour SVT, `vide`
n'a ni tiret ni annexe** : sa seule base est le modèle ondulatoire de la lumière (1.1.3.1), et la célérité c qu'emploie
λ = c/ν (1.1.3.4). L'étape reste montrée à tous ; aucun bouton « Passer à la suite » n'est nécessaire. Le
sous-domaine pèse 11 % (PC, SM) et 14 % (SVT) (`pc-pc.yaml` l. 63 ; `pc-sm.yaml` l. 64 ; `pc-svt.yaml` l. 66).

---

## 2. L'énigme et son retour

**L'énigme (`fente-pari`, partie 1).** Un laser, une fente de 0,30 mm, un écran à 2,00 m : sur l'écran, une tache de
0,80 cm. On referme la fente à 0,10 mm, trois fois moins. La tache sera-t-elle trois fois plus étroite, de même
largeur, ou trois fois plus large ? Elle mesure 2,4 cm : trois fois plus large. Ni la longueur d'onde ni la couleur du
laser ne sont dites : λ n'arrive qu'à l'`apres` d'`onde`.

**La question qui reste ouverte : la lumière, qu'on dessine en rayons droits, s'étale derrière une fente fine ;
pourquoi, et de combien exactement ?**

**Le retour (`retour`, partie 9).** Les deux réglages reviennent côte à côte, l'éventail dessiné, l'arc de θ coté :
2,0·10⁻³ rad, puis 6,0·10⁻³ rad. La phrase forte : « La lumière est une onde : derrière une fente de largeur a, elle
s'ouvre d'un angle θ = λ/a. Trois fois plus fine, la fente donne un angle trois fois plus grand. »

---

## 3. La chaîne des idées

1. Énigme : la fente se referme, la tache grandit → 2. c'est de la diffraction, comme dans la cuve : la lumière a un
aspect ondulatoire ; sa longueur d'onde (600 nm) est petite devant la fente, et l'écran lointain rend l'étalement
visible → 3. même fente, λ plus courte : éventail plus fermé, comme dans la cuve → 4. mais pas une onde mécanique :
elle traverse le vide, à c → 5. λ = c/ν (la fréquence se note ν pour la lumière) ; un laser émet une seule radiation :
lumière monochromatique → 6. le visible, de 400 à 800 nm dans le vide, du violet au rouge → 7. **θ = λ/a** : un angle,
en radians, de l'axe au bord de la tache centrale, qui nomme d'un coup les deux effets vus (a, λ) → 8. **reculer
l'écran n'ouvre pas l'éventail** : θ fixe, L proportionnelle à D → 9. tan θ = (L/2)/D, d'où L = 2λD/a → 10. glisser
a : a·L constant → 11. un fil diffracte comme une fente de même largeur → 12. le montage : la figure s'étale
perpendiculairement à la fente → 13. vérifier θ = λ/a : la droite L = f(1/a) → (pause et rappel) → 14. dans un milieu
transparent, la lumière ralentit : n = c/v ≥ 1 → 15. **le rythme ne change pas en changeant de milieu** → 16. donc
λ = λ₀/n diminue → 17. v dépend de ν : dans le verre, le violet va moins vite que le rouge ; le verre est dispersif, le
vide non → 18. le prisme : le violet est le plus dévié → 19. il ne crée pas de couleur (Newton) : polychromatique →
20. déterminer n pour une fréquence donnée → 21. retour → 22. le bac.

### 3.1 La figure-clé : le banc de diffraction (scène `corde`, jeu `banc`)

Valeurs (§9.1), reprises de la table vérifiée de `spec-scene-diffraction.md` §5.2 : λ ∈ {450 ; 600} nm, a ∈ {0,060 ;
0,080 ; 0,100 ; 0,150 ; 0,200 ; 0,300} mm (la fente de 1,000 mm de la table n'est plus employée, §9.3 point 6),
D de 0,40 à 2,00 m (pas 0,10 m), fil d = 0,080 mm. Modèle : θ = λ/a, L = 2Dθ (petits angles ; le plus grand θ de la
leçon, 1,0·10⁻² rad, rend tan θ et θ égaux à 0,004 % près). **Deux échelles déclarées sur l'image** : le long du
banc, les distances ; en travers, les largeurs, dix fois plus grandes. **Avant toute révélation qui ouvre un
éventail, la mention se limite à « largeurs ×10 »** ; « tout angle est dessiné dix fois trop ouvert » ne s'ajoute
qu'à la révélation de `fente-pari`. La fente n'est à aucune échelle (symbole, légende). **L'éventail s'arrête à
l'écran** : rien n'est dessiné au-delà. La tache centrale et deux voisines sont dessinées en vue de face sous
l'écran ; leur profil est un choix de rendu, jamais nommé ni mesuré ; **l'orientation de la fente n'est jamais
dessinée avant `montage`**. L'accent est réservé à ce que l'étape cherche (l'éventail, l'arc de θ, le crochet de L).
**Aucune valeur de L, de θ ni de formule n'est affichée avant sa révélation** ; `θ = λ/a` n'apparaît pas avant
`theta`, `L/2` pas avant la révélation de `L-formule`, `2λD/a` pas avant son `apres`.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sav-test` | mode `tri` : un axe, un rayon incliné, l'arc « 0,010 rad », la cote « D = 2,0 m » ; au `reveal`, le segment de demi-largeur et sa valeur |
| 2 | `fente-pari` | a = 0,300 mm, D = 2,00 m, tache cotée « 0,80 cm » ; au `reveal`, a → 0,100 mm, l'éventail s'ouvre, crochet « L = 2,4 cm » |
| 3 | `onde` | même image ; au `reveal`, à côté, la vignette figée de la cuve d'`ondes-periodiques` (a = λ) |
| 4 | `bleu-pari` | même fente, l'éventail du laser de 600 nm en fantôme ; au `reveal`, laser 450 nm, éventail plus fermé, « L = 1,8 cm » |
| 5 | `theta` | l'éventail de 0,100 mm à 600 nm ; au `reveal`, l'arc de θ entre l'axe et le bord, « θ = 6,0·10⁻³ rad » |
| 6 | `ecran-pari` | D = 1,00 m, éventail coupé à l'écran, « L = 1,2 cm », aucun arc ; au `reveal`, l'écran glisse jusqu'à 2,00 m, l'éventail se prolonge avec lui, puis l'arc paraît, inchangé |
| 7 | `L-formule` | l'image de fin d'`ecran-pari`, crochet de L entier, triangle axe-bord surligné sans cote ; au `reveal`, « L/2 » sur son côté |
| 8 | `glisse-a` | curseur a ∈ {0,300 ; 0,200 ; 0,150 ; 0,100 ; 0,060} mm, D = 2,00 m ; lecture « L = … » seule |
| 9 | `produit` | le tableau des cinq lectures (a, L), sans colonne calculée |
| 10 | `cheveu-pari` | la fente de 0,080 mm et sa tache en fantôme ; le fil à sa place, écran vide ; au `reveal`, la figure du fil, « L = 3,0 cm » |
| 11 | `montage` | les éléments en place, fente horizontale dessinée, vue de face de l'écran vide ; au `reveal`, les taches alignées verticalement |
| 12 | `rappel` | a = 0,060 mm, D = 1,50 m, écran vide |
| 13 | `retour` | les deux réglages de l'énigme côte à côte, arcs de θ cotés |

**Ses trois paris** : `fente-pari` (la tache quand la fente se referme), `bleu-pari` (la tache quand λ raccourcit),
`ecran-pari` (θ quand l'écran recule). Ce dernier est le **pari central** : les deux premiers se gagnent avec la cuve
de la leçon précédente ; `ecran-pari` sépare l'angle, propriété de la fente et de la lumière, de la largeur L, qui
dépend en plus de l'endroit où l'on intercepte l'éventail. C'est le piège que trois items de l'ancienne leçon portent
(POL-14 D, POL-21 D, `cp-r3-diffraction` D, cités par la spec de scène §2.2). `cheveu-pari` réemploie le banc pour un
pari chiffré d'application.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Une onde, mais laquelle | Onde | 3 |
| 3 | La longueur d'onde de la lumière | λ | 2 |
| 4 | L'éventail derrière la fente | Éventail | 5 |
| 5 | Un obstacle | Obstacle | 1 |
| 6 | Mesurer | Mesure | 3 |
| 7 | Dans un milieu transparent | Milieu | 4 |
| 8 | Le prisme | Prisme | 3 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Au bac | Au bac | 5 |
| 11 | Bilan | Bilan | 4 |

Aucun nom de partie ne dit une réponse ni n'emploie un mot avant sa définition (« L'éventail derrière la fente », pas
« θ = λ/a » ; « Le prisme », pas « La dispersion » ; « Dans un milieu transparent », qui couvre l'eau et le verre).
**Le rappel est l'étape 16 sur 33 (48 %)**, dernière de la partie 6, précédée de la pause. A7 : les étapes sans pari
ni « Vérifie » sont `glisse-a` (manipulation), `retour`, `bac-ed`, `fin` ; jamais deux de suite.

### 3.3 Conventions et notations

**Relevé des sujets** (lignes relues le 2026-12-12) :

| Sujet | Dispositif | Notations | Forme des questions |
|---|---|---|---|
| 2021 N, Ex. II (`pc/propagation-onde-lumineuse.md` l. 8-74, vérifié) | prisme, lumière blanche ; puis deux radiations ; laser, fente horizontale a = 0,06 mm, courbe L = f(D) ; cheveu | ν_r, ν_j, λ_r, λ_0j, λ_j, v_j, v_r, c, a, D, L, θ, d | QCM « la lumière blanche : … est polychromatique » ; « Calculer la fréquence ν_j » ; « Quelle propriété du prisme est mise en évidence » ; « Établir l'expression de L » ; « montrer que λ = 600 nm » ; « Déterminer le diamètre d du cheveu » |
| 2025 R, Ex. 2 (`_incoming/pc-spc-2025-r.md` l. 214-283, sas) | laser, fente a, écran à D, L = 2,4 cm ; puis le montage dans un liquide, L' = 1,8 cm | λ_a, n_a, n_L, v_L, θ, L, L' | QCM de quatre propositions (onde mécanique, fibre plus rapide que le vide, visible « 0,4 nm et 0,8 nm », fréquence indépendante du milieu) ; « Nommer le phénomène observé. Quel est alors l'aspect de la lumière mis en évidence ? » ; « Montrer que L = 2.λ_a.D/a » ; « Vérifier que n_L ≃ 1,33 » ; « Déduire v_L » |
| 2023 R, Ex. 2 (`_incoming/pc-spc-2023-r.md` l. 198-286, sas) | radiation jaune λ_0j = 580 nm, fente horizontale, D = 1,4 m, L_j = 2,7 cm ; puis rouge ; puis milieu n₁ = 1,5 | λ_0j, λ_0R, L_j, L_R, V_1j, λ_1j | QCM (A : λ indépendante du milieu ; B : dispersif sans variation ; C : « Une onde lumineuse monochromatique est caractérisée par sa fréquence » ; D : visible « 400 µm et 800 µm ») ; a ; λ_0R = L_R·λ_0j/L_j (730 nm, l. 282 : calcul de la transcription) ; V_1j, λ_1j |
| 2012 R, « Les ondes » (`_incoming/pc-2012-r.md` l. 1300-1406, sas) | laser, fente a = 0,06 mm, D = 1,5 m, « frange centrale » L₁ = 3,5 cm ; fil L₂ = 2,8 cm | λ, a, D, L₁, L₂, d | Q1 « Quelle est la condition que doit satisfaire la largeur a … ? » (0,5 pt ; corrigé : « a de l'ordre de λ », λ/a > 10⁻³, l. 1384-1387) ; Q2 « Quelle est la nature de la lumière mise en évidence » ; « Exprimer λ en fonction de L₁, D et a » ; « Calculer d » |
| 2015 N, Ex. 2 Ondes (`_incoming/pc-2015-n.md` l. 1583-1659, sas) | fibre optique, R₁, R₂, oscilloscope | τ, v, n, λ | QCM : τ ; n (propositions 0,63 ; 1,5 ; 1,6 ; 1,7) ; Q3 : énergie du photon, capacité `1.4.6.4` (autre chapitre) |
| 2010 R, Ex. 1 (`_incoming/pc-2010-r.md` l. 780-841, sas) | fibre de 200 m, R₁, R₂, λₒ = 600 nm | τ, n, λ, λ'₀ | « retard temporel » ; « célérité … au cœur de la fibre » ; « indice de réfraction n » ; « longueur de l'onde lumineuse λ au cœur de la fibre » ; Q2 (1 pt) : n(λ) donnée par l'énoncé, n pour λ'₀ = 400 nm, puis τ' (1.1.3.10) |

**Les conventions de la leçon** :
- **ν** pour la fréquence de la lumière (cadre PC, SM ; 2021 N), avec la ligne de `lambda-nu` : « la fréquence, notée
  *N* pour les ondes mécaniques, se note *ν* (nu) pour la lumière » ; **c** dans le vide, **v** dans un milieu (cadre,
  sujets) ; **λ₀** dans le vide, **λ** dans un milieu (2021 N : λ_0j, λ_j ; 2010 R : λₒ) ; **n**, **θ**, **a**, **D**,
  **L**, **d** (fil). λ = v·T, « m·s⁻¹ », le mot « célérité » : ceux des leçons précédentes. Avant `vide`, la leçon
  écrit « λ = 600 nm » sans indice (l'air se comporte presque comme le vide) ; λ₀ arrive à `spectre`.
- **c = 3,00·10⁸ m·s⁻¹** dans le vide ; les sujets écrivent « c = 3·10⁸ m.s⁻¹ » « dans le vide ou dans l'air » (2025 R,
  2023 R) : la leçon dit que l'air se comporte presque comme le vide, n ≈ 1 (2025 R : « n_a = 1 »).
- **θ est le demi-angle**, de l'axe au bord de la tache centrale, comme sur les figures de 2021 N, 2012 R, 2023 R,
  2025 R (« l'angle entre les deux est marqué θ »).
- **Chaque mot a sa fiche à son premier emploi** (B10) : diffraction (`onde`, reprise de la fiche d'`ondes-periodiques`),
  longueur d'onde de la lumière (`onde`, `apres`), célérité de la lumière c (`vide`), monochromatique (`lambda-nu`),
  spectre visible (`spectre`), écart angulaire (`theta`), indice de réfraction (`indice`), milieu dispersif
  (`dispersion`, `apres`, reprise), polychromatique (`newton-pari`), électromagnétique (fiche seule, §1.3), point
  d'Arago (fiche « Pour aller plus loin », `cheveu-pari`), laser et sécurité (fiche, `montage`).
- **La tournure du sujet là où le sujet est cité** : « l'aspect de la lumière mis en évidence » (2025 R) dans `bac2` ;
  « la nature de la lumière mise en évidence » et « la condition que doit satisfaire la largeur a » (2012 R) dans le
  gabarit 1 ; « tache centrale » (la leçon), « frange centrale » (2012 R, cité tel quel).
- Unités : « m.s⁻¹ » dans les citations, « m·s⁻¹ » ailleurs (décision commune, `ondes-progressives.md` §10 point 8) ;
  nm, mm, cm écrits, toujours convertis en m dans les lignes de calcul.
- Formules à 390 px : θ = λ/a, n = c/v, λ = c/ν, λ = λ₀/n sur une rangée ; L = 2λD/a en fraction.

### 3.4 Les scènes : copiées, étendues

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `corde`, jeu `corde` | `ondes-periodiques-scenes-a.js` (copié dans `lumiere-scenes-a.js`) | **étendu** | `x0` (abscisse de l'interface air/eau ou air/verre), `v2` (rapport des célérités, 1/n), `films` (deux films, point A dans l'air, B dans le second milieu, doubles flèches « T » de `tfl`), `lam2` (cote λ dans le second milieu), `masque` (`'eau'` : cache le côté du second milieu jusqu'à la révélation, `lambda-milieu`) ; légende « longueur d'onde agrandie, temps ralenti : ni l'une ni l'autre à l'échelle » ; l'élongation est « l'onde lumineuse » du modèle, sans dire ce qui vibre |
| `corde`, jeu `cloche` | `ondes-progressives-scenes-a.js` (jeu `cloche`) | **étendu** | `oeil` (0/1 : un œil dehors, des rayons du cadran vers l'œil) ; `vu` (le cadran reste à l'encre pleine quand `air` → 0) |
| `corde`, jeu `banc` (**nouveau jeu**) | adapté du jeu `ultrasons` (`ondes-periodiques-scenes-b.js` : émetteur, plaque à fente, récepteur, banc) ; géométrie, constantes et deux échelles reprises de `web/src/lib/scene2d/diffraction-modele.ts` et de `spec-scene-diffraction.md` §5 (autre moteur : la géométrie se reprend, pas le code) | **à confirmer (§10 point 1)** | laser, fente ou fil (`obj`), écran et règle graduée au demi-centimètre ; `lam`, `a`, `D`, `ray` (0 → 1 l'éventail, toujours coupé à l'écran), `fant` (éventail ou tache précédents en fantôme), `th` (arc de θ et valeur), `Lc` (crochet de L et valeur), `tri` (mode triangle : `sav-test` ; triangle axe-bord sans cote : `L-formule`), `face` (vue de face de l'écran), `ori` (`'h'` : fente dessinée horizontale en vue de face, `montage` seulement), `ctl` (`'a'`), `tab` (tableau des lectures de `glisse-a`), `place` (les éléments du montage en perspective), `vign` (vignette figée de la cuve) ; variantes `bac21n` (figure 2 de 2021 N redessinée) et `bac25r` (figure de 2025 R, sans perspective) |
| `corde`, jeu `prisme` (**nouveau jeu**) | aucune scène pilote ; la figure fixe `media/dispersion-prisme.svg` de l'ancienne leçon donne la disposition | **à confirmer (§10 point 1)** | un prisme, un faisceau incident, un écran ; `src` (`'blanc'`, `'rouge'`), `ray` (0 → 1 les rayons émergents), `p2` (une planche percée et un second prisme, Newton), `ecr` (le spectre sur l'écran, rouge et violet nommés), `axe` (seul : une bande de 300 à 900 nm graduée tous les 100 nm ; au `reveal` de `spectre`, l'ordre des couleurs et les repères sourcés, §4 étape 7) ; variante `bac21n` (figure 1 de 2021 N). Les angles suivent n(λ) en interne, jamais affichés ; aucune couleur peinte (§10 point 7) |
| `droite` | `dipole-rc-scenes-c.js` (copiée) | **adaptée** | jeux `verif` (L en fonction de 1/a, cinq points, la droite, le triangle de la pente) et `bac21n` (figure 3 de 2021 N : L en cm, D en cm ; graduations à relire sur le scan, §9.3 point 4) |
| `quiz`, `end` | `ondes-periodiques-scenes-c.js` | **telles quelles** | contenus seulement |

**Si les jeux nouveaux sont refusés** : `banc` devient le jeu `ultrasons` à peine renommé (laser à la place de
l'émetteur, écran à la place de l'arc), sans vue de face ni règle : `ecran-pari` garde son éventail coupé à l'écran,
mais `cheveu-pari` et `montage` perdent leur image (la figure de diffraction vue de face) et passent en questions sur
une figure fixe ; `prisme` devient une figure fixe à calques révélés (copie de la coquille de `schema`,
`meiose-scenes-c.js`), au prix d'une révélation sans mouvement pour `prisme-pari` et `newton-pari`.

---

## 4. Les étapes (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** ; ce qui n'apparaît qu'**après** ; les options (✓ juste ;
✗ leurre → conception du §6). **Options nues**, même forme et longueur voisine (A5) ; la raison va dans `fb`,
l'indice ou `apres`. Toutes les étapes : PC, SM-A, SM-B, SVT.

**L'ordre des options des paris** (le moteur ne mélange pas un pari, `noyau.js` l. 163-164) :

| Pari | `fente` | `bleu` | `ecran` | `cheveu` | `nu` | `prisme` | `newton` |
|---|---|---|---|---|---|---|---|
| place de ✓ | 3 | 1 | 3 | 1 | 2 | 3 | 2 |

Rang 1 deux fois, rang 2 deux fois, rang 3 trois fois ; jamais trois fois de suite. Options rangées par grandeur
(`fente`, `bleu`, `cheveu`) : la juste à une extrémité.

### Partie 0 · Ce qu'il faut savoir (scène `corde`, jeu `banc`, `tri:1`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis : radians, petits angles) | « Ce qu'il faut savoir » ; « Un petit angle » / « θ = 0,010 rad · D = 2,0 m » ; un axe, un rayon incliné de θ, l'écran. Texte : « Pour un petit angle en radians, tan θ ≈ θ. Le rayon touche l'écran à une distance de l'axe égale à D·tan θ. » | le segment, « 2,0 cm » ; `apres` : « D·θ = 2,0 × 0,010 = 0,020 m. Calculatrice en radians. » | « Distance à l'axe = ? » ✓ 2,0 cm · ✗ 0,035 cm (bible : θ en degrés, calculatrice en mode degrés) · ✗ 200 m (+1, D/θ). Indice : « Multiplie D par θ ; vérifie le mode de la calculatrice. » |

### Partie 1 · L'énigme (scène `corde`, jeu `banc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `fente-pari` · P (1.1.3.2, 1.1.3.1 en germe) | « L'énigme » ; « Une fente qu'on referme » / « laser · écran à 2,00 m » ; fente a = 0,30 mm, tache cotée « 0,80 cm » ; mention « largeurs ×10 ». Texte : « On referme la fente à 0,10 mm, trois fois moins. » | a → 0,100 mm ; l'éventail s'ouvre ; « L = 2,4 cm » ; la mention s'allonge : « tout angle est dessiné dix fois trop ouvert » ; `apres` : « La fente est trois fois plus fine, la tache trois fois plus large. Pourquoi, et pourquoi exactement trois ? C'est la question de la leçon. » | « La tache sera… » ✗ « trois fois plus étroite » (`figure-ombre-geometrique` A ; `diffraction-condition-taille`) · ✗ « aussi large » (+2 : la fente ne ferait que couper le faisceau) · ✓ « trois fois plus large ». fb ✗1 : « Tu prends la tache pour l'ombre de la fente. Regarde l'éventail : la lumière s'ouvre derrière la fente. » |

### Partie 2 · Une onde, mais laquelle

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `onde` · Q (1.1.3.1) · `banc` | « Une onde ? » / « a = 0,10 mm » ; l'image de fin de l'énigme. Pas de texte au-delà du titre. | la vignette de la cuve à côté ; `apres` : « La lumière se [[diffraction\|diffracte]] : elle a un aspect ondulatoire. Le laser de l'énigme émet une lumière de [[lambda-lum\|longueur d'onde]] λ = 600 nm ; la fente de 0,10 mm en vaut environ 170. La diffraction est d'autant plus marquée que a s'approche de λ ; ici, l'écran lointain la rend déjà visible. » | « Ce qu'on voit sur l'écran, c'est… » ✓ « de la diffraction, comme dans la cuve » · ✗ « l'ombre floue de la fente » (`figure-ombre-geometrique` B) · ✗ « un faisceau trop large pour diffracter » (+3). Indice ✗2 : « Une ombre rétrécirait avec la fente. Or la tache a grandi. » fb ✗3 : « Tu appliques la condition de la cuve : diffraction nette quand a est de l'ordre de λ ou plus petite. Elle reste vraie : plus a s'approche de λ, plus l'étalement est fort. Mais la lumière a une longueur d'onde de quelques centaines de nanomètres ; une fente de quelques centaines de λ l'étale déjà, et un écran à deux mètres rend visible un angle de quelques millièmes de radian. » |
| 4 `bleu-pari` · P (1.1.3.12, 1.1.3.2) · `banc` | « Une autre lumière » / « a = 0,10 mm · D = 2,00 m » ; l'éventail du laser de 600 nm en fantôme, « L = 2,4 cm ». Texte : « Même fente, même écran. On prend un laser bleu, λ = 450 nm. » | l'éventail plus fermé, « L = 1,8 cm » ; `apres` : « Une lumière de plus courte longueur d'onde s'étale moins derrière la même fente, comme l'onde plus courte dans la cuve. » | « La tache sera… » ✓ « plus étroite » · ✗ « aussi large » (`diffraction-formule-theta`, θ ne dépendrait que de a) · ✗ « plus large » (`diffraction-formule-theta`, « une λ courte passe mieux », POL-14 B). fb ✗2 : « Tu penses que seule la fente compte. Dans la cuve, la même ouverture étalait davantage l'onde la plus longue. » |
| 5 `vide` · Q (annexe 3.2, PC, SM ; 2025 R Q1-A) · `cloche` `air:0` `oeil:1` | « Une onde, mais laquelle » ; « Le réveil sous cloche » / sans valeur ; la cloche vidée, aucun arc de son, le cadran net, un œil dehors. Texte : « Tu as vu le marteau frapper dans le vide. » | `apres` : « La lumière se propage dans le vide : ce n'est pas une onde mécanique. Dans le vide, sa [[c\|célérité]] est c = 3,00·10⁸ m·s⁻¹, quelle que soit la radiation ; dans l'air, presque la même. » | « La lumière est donc… » ✓ « une onde qui n'a pas besoin de milieu » · ✗ « une onde mécanique, comme le son » (`son-lumiere-memes-proprietes` ; `lumiere-onde-em-niee`, forme « onde mécanique ») · ✗ « pas une onde du tout » (+13). fb ✗2 : « Une onde mécanique a besoin d'un milieu : le son s'est tu dans le vide, la lumière a continué de passer. » fb ✗3 : « La tache de l'énigme est de la diffraction : c'est bien une onde. Elle n'a simplement pas besoin de matière pour avancer. » |

### Partie 3 · La longueur d'onde de la lumière

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `lambda-nu` · D puis Q (1.1.3.4, 1.1.3.5) · `banc` | « λ = c/ν » / « λ = 600 nm » ; le laser seul. Lignes : (1) λ = v·T = v/N (r : leçon précédente) ; (2) pour la lumière, la fréquence se note ν, et dans le vide v = c, d'où λ = c/ν (r : `vide`). | `apres.tex` : ν = c/λ ; « 3,00·10⁸ / 6,00·10⁻⁷ = 5,0·10¹⁴ Hz. Un laser émet une seule radiation, de fréquence ν bien définie : sa lumière est [[mono\|monochromatique]]. » | « ν = ? » ✓ 5,0·10¹⁴ Hz · ✗ 1,8·10² Hz (`OND-CALC-1` de la leçon précédente, c·λ) · ✗ 5,0·10⁵ Hz (+4, nm non convertis). Indice ✗ : « Convertis λ en mètres, puis divise c par λ. » |
| 7 `spectre` · D puis Q (1.1.3.6) · `prisme` `axe:1` · **s'écrit après la décision du §10 point 2** | « Le spectre visible » / sans valeur ; une bande graduée de 300 à 900 nm, sans couleur. Lignes : (1) chaque radiation a sa longueur d'onde dans le vide λ₀ ; le [[spectre\|visible]] va d'environ 400 nm (violet) à 800 nm (rouge) (r : cadre, 1.1.3.6 ; bornes, §10 point 2) ; (2) en deçà de 400 nm, l'ultraviolet ; au-delà de 800 nm, l'infrarouge. | sur la bande, les bornes, puis l'ordre des couleurs sans frontières chiffrées : violet, bleu, vert, jaune, orange, rouge ; repères sourcés seulement : jaune 589 nm (2021 N), jaune 580 nm (2023 R) ; `apres` : « 900 nm est au-delà de 800 nm : infrarouge, invisible. La couleur d'une radiation se repère par λ₀, dans le vide. » | « Une radiation de λ₀ = 900 nm est… » ✓ « infrarouge » · ✗ « ultraviolet » (+15, « ultra » lu comme « au-delà en λ ») · ✗ « visible » (+15, bornes non retenues). Indice ✗ : « Compare 900 nm à la borne du rouge. » Les formes de 2023 R D (« 400 µm et 800 µm ») et 2025 R C (« 0,4 nm et 0,8 nm ») passent au gabarit 1. |

### Partie 4 · L'éventail derrière la fente (scène `corde`, jeu `banc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `theta` · D puis Q (1.1.3.12, 1.1.3.2) | « L'écart angulaire » / « a = 0,10 mm · λ = 600 nm » ; l'éventail de l'énigme, sans arc. Lignes : (1) l'[[theta\|écart angulaire]] θ est l'angle entre l'axe et le bord de la tache centrale (r : la figure) ; (2) θ = λ/a, θ en radians, λ et a dans la même unité (r : cadre). | l'arc, « θ = 6,0·10⁻³ rad » ; `apres` : « 6,00·10⁻⁷ / 1,0·10⁻⁴ = 6,0·10⁻³ rad. a au dénominateur : la fente plus fine de l'énigme donne un angle plus grand. λ au numérateur : la lumière bleue donne un angle plus petit. » | « θ = ? » ✓ 6,0·10⁻³ rad · ✗ 6,0·10³ rad (`diffraction-formule-theta`, nm et mm non convertis ; +4) · ✗ 1,0·10⁻⁴ rad (bible : θ en degrés, 6,0·10⁻³ pris pour des degrés et converti). Indice ✗ : « Écris λ et a en mètres : θ sort directement en radians, sans conversion. » |
| 9 `ecran-pari` · P (1.1.3.12) | entièrement rédigée au §5.1 | | |
| 10 `L-formule` · D puis Q (1.1.3.12, 1.1.3.3) | entièrement rédigée au §5.3 | | |
| 11 `glisse-a` · M (1.1.3.2) · `ctl:'a'` | curseur a ∈ {0,300 ; 0,200 ; 0,150 ; 0,100 ; 0,060} mm, λ = 600 nm, D = 2,00 m ; lecture « L = … » seule ; `need` : trois positions. Texte : « Change la fente et lis la tache. » | rien : les lectures passent au tableau de `produit` | (manipulation) |
| 12 `produit` · V (1.1.3.2) · `tab:1` | « Ce qui ne change pas » / « λ = 600 nm · D = 2,00 m » ; le tableau des cinq lectures : a (mm) et L (cm), sans autre colonne. | la colonne a·L, « 0,240 mm·cm » à chaque ligne ; `apres` : « L est inversement proportionnelle à a, comme θ = λ/a le disait. » | « Quand a change, reste constant… » ✓ « le produit a·L » · ✗ « le rapport L/a » (`figure-ombre-geometrique` A : la tache suivrait la fente) · ✗ « la différence L − a » (+7). Indice ✗ : « Compare les lignes 0,300 mm et 0,150 mm : a est divisée par deux ; que devient L ? » |

### Partie 5 · Un obstacle (scène `corde`, jeu `banc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 13 `cheveu-pari` · P (1.1.3.2, 1.1.3.3) · `face:1` | « Un cheveu » / « d = 0,080 mm · λ = 600 nm · D = 2,00 m » ; en fantôme, la fente de 0,080 mm et sa tache, « L = 3,0 cm » ; le fil à la place de la fente ; l'écran vide. Texte : « Une fente de 0,080 mm donne L = 3,0 cm. On met à sa place un cheveu de 0,080 mm. » | la figure du fil ; « L = 3,0 cm » ; `apres` : « Un fil de diamètre d donne la même figure qu'une fente de largeur a = d : θ = λ/d. C'est ainsi qu'on mesure un cheveu à la règle (2021 N 3.3, 2012 R Q4). » Fiche « Pour aller plus loin : le point d'Arago » (§9.2). | « Le cheveu donne une tache centrale de… » ✓ « 3,0 cm » · ✗ « 1,5 cm » (+5) · ✗ « presque rien : son ombre » (`figure-ombre-geometrique` C). fb ✗2 : « Tu penses qu'un obstacle diffracte moins qu'une ouverture. La figure est la même : θ = λ/d. » fb ✗3 : « Tu penses qu'un obstacle ne fait qu'une ombre. La lumière contourne aussi le cheveu. » |

### Partie 6 · Mesurer (scènes `corde` jeu `banc`, `droite` jeu `verif`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `montage` · Q (1.1.3.11) · `banc` `place:1` `ori:'h'` | « Le montage » ; « Au laboratoire » / « fente horizontale » ; laser, fente sur support, écran à 2 m perpendiculaire à l'axe, en perspective ; la fente dessinée horizontale ; la vue de face de l'écran, vide. Texte : « On regarde l'écran de face. » | les taches, alignées verticalement ; `apres` : « La lumière s'étale dans la direction où la fente est étroite : perpendiculairement à la fente. Fente horizontale, taches alignées verticalement (2021 N). » Fiche « laser » (sécurité : ne jamais diriger le faisceau vers un œil). | « Les taches s'alignent… » ✓ « verticalement » · ✗ « horizontalement, comme la fente » (`figure-ombre-geometrique` A ; les figures vues jusque-là poussent aussi vers lui) · ✗ « en anneaux autour de l'axe » (+6). Indice ✗ : « Dans quelle direction la fente est-elle étroite ? C'est dans cette direction que la lumière s'étale. » |
| 15 `droite` · Q (1.1.3.13, 1.1.3.3) · `droite` `verif` | « Les mesures du TP » / « D = 2,00 m » ; un tableau de cinq fentes et des cinq L mesurées ; les points L en fonction de 1/a, alignés, la droite par l'origine tracée, le triangle de la pente coté « pente = 2,4·10⁻⁶ m² ». Aucune ligne donnée. | `apres` : « L = 2λD/a = (2λD)·(1/a) : la pente vaut 2λD, d'où λ = 2,4·10⁻⁶ / (2 × 2,00) = 6,0·10⁻⁷ m. Les points sont alignés sur une droite par l'origine : L, donc θ = L/(2D), est proportionnel à 1/a ; θ = λ/a est vérifiée. » | « Avec cette pente, λ = ? » ✓ 6,0·10⁻⁷ m · ✗ 1,2·10⁻⁶ m (bible, piège de copie : la pente prise pour λD, tache entière au lieu de la demi-largeur) · ✗ 2,4·10⁻⁶ m (+14). Indice ✗ : « Écris L en fonction de 1/a ; la pente est ce qui multiplie 1/a. » |
| 16 `rappel` · V (pause, A8) · `banc` | texte : « Mi-parcours : une pause, puis un rappel. » « Rappel » / « a = 0,060 mm · λ = 600 nm · D = 1,50 m » ; écran vide. L'étape joint θ = λ/a (partie 4) et la demi-largeur (partie 4). | la tache, « L = 3,0 cm » | « L = ? » ✓ 3,0 cm · ✗ 1,5 cm (bible, piège de copie : demi-largeur) · ✗ 3,0·10² m (`diffraction-formule-theta`, a/λ) |

### Partie 7 · Dans un milieu transparent (scène `corde`, jeu `corde`, `x0`, `v2`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `indice` · Q (1.1.3.9) | « Dans l'eau » / « v = 2,25·10⁸ m·s⁻¹ » ; un faisceau qui entre dans une cuve d'eau. Texte : « Dans un milieu transparent, la lumière va moins vite que dans le vide. L'[[indice\|indice de réfraction]] du milieu est n = c/v. » | `apres` : « 3,00·10⁸ / 2,25·10⁸ = 1,33. Comme v < c, n > 1 dans tout milieu matériel ; n = 1 dans le vide. Au bac, « la vitesse de la lumière est plus grande dans les fibres optiques en verre que dans le vide » est fausse (2025 R, Q1, B). » | « n = ? » ✓ 1,33 · ✗ 0,75 (`indice-vitesse-erronee`, v/c, n < 1) · ✗ 7,5·10⁷ (+7, c − v). Indice ✗ : « Un indice est un rapport, sans unité, et il est plus grand que 1. » |
| 18 `nu-pari` · P (1.1.3.7) | entièrement rédigée au §5.2 | | |
| 19 `lambda-milieu` · D puis Q (1.1.3.7, 1.1.3.4) · `masque:'eau'` | « La longueur d'onde dans l'eau » / « λ₀ = 650 nm · n = 1,33 » ; la photo du train d'onde **côté air seulement**, cote λ₀ ; le côté eau caché par un cache uni. Lignes : (1) λ = v/ν (r : leçon précédente) ; (2) v = c/n et ν inchangée (r : `indice`, `nu-pari`). | le cache se lève ; la cote dans l'eau, « 489 nm » ; `apres.tex` : λ = λ₀/n ; « 650/1,33 = 489 nm. La radiation reste la même : elle est caractérisée par sa fréquence (2023 R, Q1, C). Sa couleur se repère par λ₀, dans le vide. » | « Dans l'eau, λ = ? » ✓ 489 nm · ✗ 865 nm (`lambda-nu-changement-milieu`, n·λ₀) · ✗ 650 nm (`lambda-nu-changement-milieu`, λ inchangée). Indice ✗ : « ν ne change pas, v diminue : λ = v/ν augmente-t-elle ou diminue-t-elle ? » |
| 20 `dispersion` · Q (1.1.3.8, 1.1.3.9) · `corde` (deux trains, l'un sous l'autre) | « Deux radiations, un verre » / « rouge : n = 1,51 · violet : n = 1,53 » ; deux trains d'onde, rouge et violet nommés, entrant dans le même verre. Texte : « Le même verre, deux radiations. » | `apres` : « v_violet = 1,96·10⁸ < v_rouge = 1,99·10⁸ m·s⁻¹ : la célérité dépend de la fréquence, le verre est [[dispersif\|dispersif]]. Les milieux transparents le sont plus ou moins ; le vide ne l'est pas, toutes les radiations y vont à c. » | « Dans ce verre, va le moins vite… » ✓ « le violet » · ✗ « le rouge » (`indice-vitesse-erronee`, plus grand n, plus rapide) · ✗ « aucune : les deux vont à c/1,52 » (`dispersion-prisme`, n indépendant de la couleur). Indice ✗ : « Calcule v = c/n pour chaque radiation. » |

### Partie 8 · Le prisme (scène `corde`, jeu `prisme`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `prisme-pari` · P (1.1.3.8) | « Le prisme » ; « La lumière du Soleil » / sans valeur ; un prisme de ce verre, un faisceau de lumière blanche, l'écran vide. Texte : « On envoie un faisceau de lumière blanche. » | les rayons s'écartent ; sur l'écran, un spectre, violet le plus dévié ; `apres` : « On le constate : le violet, qui va le moins vite dans ce verre, est le plus dévié ; le rouge l'est le moins. Le prisme met en évidence la dispersion de la lumière. » | « La radiation la plus déviée sera… » ✗ « le rouge » (bible : « le rouge est le plus dévié », grande λ, grande déviation) · ✗ « aucune : toutes autant » (`dispersion-prisme`, n indépendant de la couleur) · ✓ « le violet ». fb ✗1 : « Tu associes grande longueur d'onde et grande déviation. Regarde : c'est le violet, le plus lent dans ce verre, qui est le plus dévié. » fb ✗2 : « Le verre n'a pas le même indice pour toutes les radiations : elles ne sortent pas dans la même direction. » |
| 22 `newton-pari` · P (1.1.3.5) · histoire [V] · `p2:1` | « Un second prisme » ; « Newton, lettre de 1672 » / sans valeur ; le spectre, une planche percée qui ne laisse passer que le rouge, un second prisme. Texte : « Newton laisse passer une seule couleur du spectre, ici le rouge, par le trou d'une planche, et l'envoie sur un second prisme. » | le rouge est dévié, reste rouge, ne s'étale pas ; `apres` : « Newton : la lumière ainsi séparée « a ensuite gardé obstinément sa couleur » (lettre de 1672, traduite). Le prisme ne crée pas les couleurs : il sépare celles que contient la lumière blanche. Une lumière faite de plusieurs radiations est [[poly\|polychromatique]] ; une seule, monochromatique. » | « Du second prisme sort… » ✗ « un nouveau spectre » (`dispersion-prisme`, le prisme créerait les couleurs) · ✓ « du rouge seul, dévié » · ✗ « de la lumière blanche » (+8) |
| 23 `indice-nu` · Q (1.1.3.10, 1.1.3.4) | « Une fréquence donnée » / « ν = 5,0·10¹⁴ Hz · dans le verre : λ = 400 nm » ; le train dans le verre. Texte : « Détermine l'indice du verre pour cette radiation. » | `apres.tex` : v = λ·ν, n = c/v ; « 4,00·10⁻⁷ × 5,0·10¹⁴ = 2,0·10⁸ m·s⁻¹ ; n = 1,5 pour cette fréquence. Pour une autre, n serait un peu différent. » | « n = ? » ✓ 1,5 · ✗ 0,67 (`indice-vitesse-erronee`, v/c) · ✗ 2,0·10⁸ (+9, v donnée pour n). Indice ✗ : « Calcule d'abord v dans le verre : v = λ·ν. » |

### Partie 9 · Retour à l'énigme

24 `retour` · `banc` (les deux réglages de l'énigme côte à côte, arcs de θ cotés 2,0·10⁻³ et 6,0·10⁻³ rad) · texte
du §2, sans action.

### Partie 10 · Au bac (voir §7 ; scènes `droite` jeu `bac21n`, `banc` jeux `bac21n` et `bac25r`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `bac` · Q (1.1.3.3, 1.1.3.12) · `droite` `bac21n` · **s'écrit après la relecture du scan (§9.3 point 4)** | « Au bac » ; « Sujet 2021 N, Ex. II » / « a = 0,06 mm » ; la figure 3 redessinée ; énoncé de 3) et questions 3.1 et 3.2 cités. | `apres` : « L = (2λ/a)·D : la droite passe par l'origine, sa pente vaut 2λ/a. » | « Pour 3.2, premier geste ? » ✓ « égaler la pente à 2λ/a » · ✗ « égaler la pente à λ/a » (bible, piège de copie : demi-largeur) · ✗ « égaler la pente à 2a/λ » (`diffraction-formule-theta`, a/λ) |
| 26 `bac-ed` · D commenté (1.1.3.5, 1.1.3.4, 1.1.3.8, 1.1.3.12, 1.1.3.2) | lignes du §7.1 ; barème cité | | (sans action) |
| 27 `bac2-L` · D puis Q (1.1.3.12) · `banc` `bac25r` · retour espacé du geste de `L-formule` | « Sujet 2025 R, Ex. 2 » / « L = 2,4 cm » ; la figure redessinée ; Q1 et 2-1 avec leurs réponses en lignes données (D ; diffraction, aspect ondulatoire) ; 2-2 citée. | `apres.tex` : tan θ = (L/2)/D ≈ θ = λ_a/a, d'où L = 2λ_aD/a | « Première ligne de 2-2 : tan θ = … » ✓ « L/(2D) » · ✗ « L/D » (bible, piège de copie) · ✗ « D/L » (+1). |
| 28 `bac2-n` · Q (1.1.3.7, 1.1.3.10) | 3 et 3-1 cités ; L = 2,4 cm, L' = 1,8 cm affichés. Aucune ligne donnée. | `apres` : « λ_L = λ_a/n_L, donc L' = 2λ_aD/(n_L·a) et L/L' = n_L = 2,4/1,8 = 1,33. » | « Dans le liquide, la longueur d'onde devient… » ✓ « λ_a/n_L » · ✗ « n_L·λ_a » (`lambda-nu-changement-milieu`, forme n·λ₀) · ✗ « λ_a, inchangée » (`lambda-nu-changement-milieu`, λ fixe) |
| 29 `bac2-v` · Q (1.1.3.9) | 3-2 citée ; n_L = 1,33. | `apres` : « v_L = c/n_L = 3·10⁸/1,33 = 2,25·10⁸ m.s⁻¹. » | « v_L = ? » ✓ 2,25·10⁸ m·s⁻¹ · ✗ 4,0·10⁸ m·s⁻¹ (`indice-vitesse-erronee`, n·c) · ✗ 3,0·10⁸ m·s⁻¹ (`indice-vitesse-erronee`, v identique partout) |

### Partie 11 · Bilan (scènes `quiz`, `end`) : trois copies, dont une juste

| Clé | Avant | Options |
|---|---|---|
| 30 `q1` · V (1.1.3.12) | « Copie : “θ = λ/a = 600/0,10 = 6,0·10³ rad.” Cette copie a-t-elle une erreur ? » | ✓ « oui : en mètres, θ = 6,0·10⁻³ rad » · ✗ « aucune » (+4, nm et mm laissés) · ✗ « oui : θ = a/λ = 1,7·10² rad » (`diffraction-formule-theta`, a/λ) |
| 31 `q2` · V (1.1.3.7) · 2025 R, Q1-D | « Sujet 2025 R, Ex. 2 : « La fréquence d'une lumière monochromatique ne dépend pas du milieu de propagation. » Copie : “Vraie : ν reste celle de la source ; λ change avec v.” Cette copie a-t-elle une erreur ? » | ✓ « aucune : ν ne change pas » · ✗ « oui : ν diminue avec v » (`lambda-nu-changement-milieu`) · ✗ « oui : λ ne change pas non plus » (`lambda-nu-changement-milieu`) |
| 32 `q3` · V (1.1.3.12) | « Copie : “tan θ = L/D ≈ θ = λ/a, donc λ = aL/D.” Cette copie a-t-elle une erreur ? » | ✓ « oui : tan θ = L/(2D), λ = aL/(2D) » · ✗ « aucune » (bible, piège de copie) · ✗ « oui : θ = a/λ, donc λ = aD/L » (`diffraction-formule-theta`, a/λ) |
| 33 `fin` · `end` | six lignes : diffraction, aspect ondulatoire, θ = λ/a (rad, demi-angle) et L = 2λD/a, un fil comme une fente ; la lumière se propage dans le vide à c, λ = c/ν ; monochromatique, polychromatique, visible 400-800 nm, du violet au rouge ; n = c/v ≥ 1 ; ν inchangée, λ = λ₀/n ; milieux plus ou moins dispersifs, le prisme (violet le plus dévié). Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles)

### 5.1 `ecran-pari` · pari central de la figure-clé (étape 9)

- **Scène** `corde`, jeu `banc`, `set: { lam: 600, a: 0.100, D: 1.00, ray: 1, th: 0, Lc: 1, fant: 0, face: 1, obj: 'fente' }`.
  Titre « L'écran recule » ; sous-titre « a = 0,10 mm · λ = 600 nm ». L'éventail à l'accent, **coupé à l'écran**
  (rien au-delà de 1,00 m), **aucun arc ni valeur de θ**, l'écran à 1,00 m, crochet « L = 1,2 cm » ; une graduation
  du banc tous les 0,10 m de 0 à 2,00 m ; la position 2,00 m marquée d'un trait discret, **sans valeur de L**.
- **Ce que l'élève a sous les yeux** : rien de la relation à l'écran. En mémoire : l'`apres` de `theta` (θ = λ/a, de
  l'axe au bord) et le `sav-test` (la distance à l'axe vaut D·tan θ). Rien n'a dit ce que fait D.
- **Texte** : « On recule l'écran de 1,00 m à 2,00 m. »
- **Question** (`BET`, ✓ en 3) : « Quand l'écran est à 2,00 m, l'angle θ… »
  1. « double » · fb : « Tu regardes la tache, qui double en effet. L'angle, lui, est fixé à la fente : θ = λ/a, et
     ni λ ni a n'ont bougé. »
  2. « est divisé par deux » · fb : « Tu penses que la tache garde sa largeur : vue deux fois plus loin, elle serait
     sous un angle deux fois plus petit. Mais la tache n'est pas un objet posé à la fente : c'est l'éventail coupé par
     l'écran. Plus loin, il est plus large. »
  3. « ne change pas » · fb : « Oui : l'éventail est le même, l'écran l'intercepte plus loin. »
- **Révélation** : `seq` D : 1,00 → 2,00 (2 500 ms), l'écran glisse et l'éventail se prolonge avec lui, ses bords dans
  le prolongement exact ; puis le crochet passe à « L = 2,4 cm » ; puis l'arc de θ paraît, « θ = 6,0·10⁻³ rad », le
  même qu'à `theta`.
- **Après** (`fort`) : « θ ne dépend que de λ et de a. Reculer l'écran agrandit la tache, pas l'angle : L est
  proportionnelle à D. »
- Conceptions : (1) `diffraction-formule-theta` (forme « θ dépend de D », POL-14 D, POL-21 D), leurre principal ;
  (2) +10. Revient dans `L-formule` (10), `bac` (25 : la droite L = f(D)) et le gabarit 5.

### 5.2 `nu-pari` · pari central de la partie « Dans un milieu transparent » (étape 18)

- **Scène** `corde`, jeu `corde`, `set: { geste: 'sinus', T: 0.5, x0: 2.0, v2: 0.75, t: 1.5, photo: [1.5], films: ['A', 'B'], tfl: 0, ym: 0, regle: 0, lam: 0 }`
  (le train d'onde de la leçon précédente, x0 = 2,0 m, célérité multipliée par 1/n = 0,75 au-delà ; A à 1,0 m dans
  l'air, B à 3,0 m dans l'eau). Titre « Le rythme dans l'eau » ; sous-titre « n = 1,33 ». La photo figée, l'interface
  en trait discret, « air » et « eau » nommés ; le film de A (accent), le film de B **absent** ; la légende « longueur
  d'onde agrandie, temps ralenti : ni l'une ni l'autre à l'échelle ». **Aucune longueur d'onde cotée.** Les crêtes
  sont plus serrées dans l'eau : c'est voulu, c'est ce qui nourrit le leurre 3.
- **Ce que l'élève a sous les yeux** : l'`apres` d'`indice` (v < c dans l'eau) et le souvenir de la leçon précédente
  (« le rythme vient de la source, la célérité vient du milieu », retour d'`ondes-periodiques`), que l'étape ne
  rappelle pas.
- **Texte** : « Dans l'eau, la lumière va moins vite que dans l'air. On filme l'onde en un point A dans l'air et en un
  point B dans l'eau. »
- **Question** (`BET`, ✓ en 2) : « Comparée à l'onde en A, l'onde en B oscille… »
  1. « plus lentement » · fb : « Tu penses que le rythme ralentit avec la célérité. Le rythme vient de la source :
     l'onde en B oscille à la cadence de l'onde qui arrive. »
  2. « au même rythme » · fb : « Oui : en passant dans l'eau, l'onde ralentit, mais sa fréquence ne change pas. »
  3. « plus vite » · fb : « Tu vois les crêtes plus serrées dans l'eau et tu en déduis que B oscille plus vite. Elles
     sont serrées parce que l'onde avance moins vite ; en B, l'onde oscille au rythme de la source. »
- **Révélation** : `seq` : le film de B se trace (2 000 ms), puis les doubles flèches « T » sous les deux films,
  égales. Aucune cote de λ : elles reviennent à `lambda-milieu`.
- **Après** (`fort`) : « La fréquence d'une radiation ne change pas quand elle passe d'un milieu transparent à un
  autre. »
- Conceptions : (1) `lambda-nu-changement-milieu` (forme « ν change »), leurre principal ; (3) +11. Revient dans
  `lambda-milieu` (19), `bac2-n` (28), `q2` (31) et le gabarit 7.

### 5.3 `L-formule` · la relation, une ligne donnée et une choisie (étape 10)

- **Scène** `corde`, jeu `banc`, l'image de fin d'`ecran-pari` (D = 2,00 m, crochet de L **entier** « L = 2,4 cm »,
  arc « θ = 6,0·10⁻³ rad »), `tri: 2` : le triangle rectangle axe-bord surligné (sommet à la fente, angle droit sur
  l'axe à l'écran, troisième sommet au bord de la tache), **aucun de ses côtés coté**. Titre « La largeur de la
  tache » ; sous-titre « a = 0,10 mm · λ = 600 nm · D = 2,00 m ». **Aucune formule de L écrite, aucun « L/2 ».**
- **Ce que l'élève a sous les yeux** : l'`apres` d'`ecran-pari` (L proportionnelle à D, θ fixe) et le `sav-test`
  (tan θ ≈ θ ; distance à l'axe = D·tan θ).
- **`deriv`** : une seule ligne donnée, « (2) Pour un petit angle en radians, tan θ ≈ θ = λ/a. » (r : `sav-test`,
  `theta`). La ligne (1), celle où se commet l'erreur du bac (2025 R 2-2, bible), est à choisir.
- **Question** (`Q`, ✓ en 1) : « Ligne (1), dans le triangle : tan θ = … »
  1. « (L/2)/D » · fb : « Oui : θ va de l'axe au bord ; le côté opposé est la demi-largeur L/2, le côté adjacent D. »
  2. « L/D » · fb : « Tu as pris la tache entière. θ s'arrête au bord, sur l'axe d'un côté : le côté opposé ne mesure
     que la moitié de L. » · indice : « Où commence et où finit le côté opposé à θ ? »
  3. « D/(L/2) » · fb : « Tu as inversé : la tangente est le côté opposé divisé par le côté adjacent, et le côté
     adjacent est D. » · indice : « Lequel des deux côtés touche l'angle θ ? »
- **Révélation** : « L/2 » se pose sur le côté opposé ; la ligne (1) s'écrit au-dessus de la (2).
- **Après** : `apres.tex` : L = 2λD/a ; `apres.html` : « (L/2)/D = λ/a, d'où L = 2λD/a. 2 × 6,00·10⁻⁷ × 2,00 /
  1,0·10⁻⁴ = 2,4·10⁻² m = 2,4 cm, la tache de l'énigme. Au bac, cette expression s'établit : 2021 N 3.1, 2025 R 2-2. »
- Conceptions : (2) bible, piège de copie (L et L/2), leurre principal ; (3) +1 (relation inversée). Revient dans
  `droite` (15), `rappel` (16), `bac` (25), `bac2-L` (27, le même geste, sur la figure du sujet), `q3` (32),
  gabarit 4.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/propagation-onde-lumineuse/items.yaml` (l. 4-35, huit conceptions) ; bible O3 l. 409-418 ;
ajoutées (+). **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|
| `lumiere-onde-em-niee` (support invisible, instantanée, onde mécanique) | items ; 2025 R Q1-A | `vide` ; gabarit 1 |
| `son-lumiere-memes-proprietes` | items | `vide` ; gabarit 1 |
| `indice-vitesse-erronee` (v ≥ c, n < 1, v = n·c, v identique partout, plus grand n plus rapide) | items ; bible ; 2025 R Q1-B ; 2015 N (n = 0,63 proposé) | `indice`, `dispersion`, `indice-nu`, `bac2-v` ; gabarits 2, 7 |
| `diffraction-condition-taille` (« plus grand, plus visible ») | items ; bible | `fente-pari` (leurre 1, forme commune avec l'ombre) ; gabarit 3 |
| `diffraction-formule-theta` (a/λ, unités, θ indépendant de λ, θ dépendant de D) | items ; bible (θ = a/λ) | **`bleu-pari`**, `theta`, **`ecran-pari`**, `rappel`, `bac`, `q1`, `q3` ; gabarits 3, 4 |
| `lambda-nu-changement-milieu` (ν change, λ fixe, la couleur suit λ) | items ; bible | **`nu-pari`**, `lambda-milieu`, `bac2-n`, `q2` ; gabarits 1, 7 |
| `dispersion-prisme` (prisme sur lumière monochromatique, n indépendant de la couleur, le prisme créerait les couleurs) | items ; bible | `dispersion`, `prisme-pari` (leurre 2), **`newton-pari`** ; gabarits 1, 7 |
| `figure-ombre-geometrique` (A : tache image de la fente ; B : largeur de l'objet plus un étalement ; C : un obstacle ne fait qu'une ombre) | items ; bible (« la tache est l'ombre de la fente ») | **`fente-pari`** (A), `onde` (B), `produit` (A), **`cheveu-pari`** (C), `montage` (A) ; gabarits 4, 5 |
| θ en degrés dans la formule | bible | `sav-test`, `theta` ; gabarit 3 |
| L et sa demi-largeur confondues dans tan θ = (L/2)/D | bible (piège de copie) | **`L-formule`** (ligne choisie), `droite`, `rappel`, `bac`, `bac2-L`, `q3` ; gabarit 4 |
| « le rouge est le plus dévié » | bible | **`prisme-pari`** ; gabarit 1 |
| `OND-CALC-1` | leçon précédente | `lambda-nu` |
| +1 relation inversée (D/θ, D/(L/2), D/L) | ajoutée | `sav-test`, `L-formule`, `bac2-L` |
| +2 la fente ne ferait que couper le faisceau | ajoutée | `fente-pari` |
| +3 la condition de la cuve (a de l'ordre de λ ou plus petite, `1.1.2.4`) lue comme un seuil de visibilité : rien de visible dès que a dépasse λ | ajoutée ; 2012 R Q1 | `onde` (le `fb` garde la condition et lève la contradiction) ; gabarit 1 |
| +4 unités non converties (nm, µm, mm) | ajoutée (bible O1, prérequis ; items POL-4 C) | `lambda-nu`, `theta`, `q1` ; gabarit 1 (formes de 2023 R D, 2025 R C) |
| +5 un obstacle diffracterait moins qu'une ouverture de même largeur | ajoutée | `cheveu-pari` |
| +6 une fente donnerait des anneaux, comme un trou | ajoutée (1.1.3.11) | `montage` ; gabarit 6 |
| +7 différence au lieu d'un produit ou d'un rapport (c − v, L − a, L − L') | ajoutée | `indice`, `produit` ; gabarit 7 |
| +8 le prisme rendrait du blanc | ajoutée | `newton-pari` |
| +9 la célérité prise pour l'indice | ajoutée | `indice-nu` |
| +10 la tache garderait sa largeur quand l'écran recule, vue sous un angle plus petit | ajoutée (voisine de `figure-ombre-geometrique` A ; raisonnement permis par le `sav-test`) | `ecran-pari` |
| +11 les crêtes plus serrées lues comme une oscillation plus rapide | ajoutée (la photo de `nu-pari`) | `nu-pari` |
| +12 l'écran contre la fente | ajoutée (1.1.3.11) | gabarit 6 |
| +13 se propager dans le vide empêcherait d'être une onde | ajoutée | `vide` |
| +14 la pente prise pour λ | ajoutée (gabarit 5, déjà) | `droite` ; gabarit 5 |
| +15 l'ordre du spectre ou ses bornes mal placés (« ultra » lu comme « au-delà en λ » ; toute λ de quelques centaines de nm visible) | ajoutée | `spectre` ; gabarit 1 |

**Un leurre principal par pari** (la liste B5) : `fente-pari` → `figure-ombre-geometrique` A ; `bleu-pari` →
`diffraction-formule-theta` (θ indépendant de λ) ; `ecran-pari` → `diffraction-formule-theta` (θ dépendant de D) ;
`cheveu-pari` → `figure-ombre-geometrique` C ; `nu-pari` → `lambda-nu-changement-milieu` ; `prisme-pari` →
« le rouge est le plus dévié » (bible) ; `newton-pari` → `dispersion-prisme` (le prisme créerait les couleurs). Les
huit conceptions d'`items.yaml` et les cinq pièges de la bible ont tous un leurre dans la leçon.

---

## 7. Au bac (B6)

| Sujet | Lignes | Rôle ici |
|---|---|---|
| 2021 N, Ex. II (vérifié) | `pc/propagation-onde-lumineuse.md` l. 8-74 | **exemple commenté** (`bac`, `bac-ed`) ; `montage` (fente horizontale) ; gabarits 4, 5, 7 (forme) |
| 2025 R, Ex. 2 (sas) | `_incoming/pc-spc-2025-r.md` l. 214-283 | **exemple complété** (`bac2-L`, `bac2-n`, `bac2-v`) ; `vide` (Q1-A) ; `q2` ; gabarit 1 (Q1-C) |
| 2023 R, Ex. 2 (sas) | `_incoming/pc-spc-2023-r.md` l. 198-286 | `lambda-milieu` (Q1-C) ; `spectre` (repère jaune 580 nm) ; gabarits 1 (Q1-D), 4 (λ_0R = L_R·λ_0j/L_j) |
| 2012 R, « Les ondes » (sas) | `_incoming/pc-2012-r.md` l. 1300-1406 | `cheveu-pari` (`apres`) ; gabarits 1 (Q1, condition sur a ; Q2), 4 |
| 2015 N, Ex. 2 Ondes (sas) | `_incoming/pc-2015-n.md` l. 1583-1659 | gabarit 7 (forme fibre, QCM de n) |
| 2010 R, Ex. 1 (sas) | `_incoming/pc-2010-r.md` l. 780-841 | gabarit 7 (forme fibre, Q1 ; Q2, n(λ) donnée) |

### 7.1 L'exemple commenté : 2021 N, Exercice II (3 points, barème imprimé)

Bac PC 2021, session normale (NS28F). Citations mot pour mot (l. 19-62) : « Un faisceau cylindrique de lumière
blanche, émis par une source S, arrive perpendiculairement à la face d'un prisme (P) en verre » ; « (0,25) … L'expérience
précédente montre que la lumière blanche : » A « est monochromatique », B « n'est formée que de deux radiations
différentes », C « est polychromatique » ; données (c, λ_r = 474 nm dans le prisme, ν_r = 3,91·10¹⁴ Hz, λ_0j = 589 nm,
λ_j = 355 nm) ; « 1. (0,5) Calculer la fréquence ν_j de la radiation jaune. » ; « 2. (0,5) Calculer les célérités v_j et
v_r des radiations jaune et rouge dans le prisme. » ; « 3. (0,25) Quelle propriété du prisme est mise en évidence par
les résultats de la question 2.2 ? » ; « 1. (0,5) Établir l'expression de L en fonction de λ, a et D (θ étant petit, on
prend tan θ ≈ θ). » ; « 2. (0,5) En exploitant la courbe L = f(D), montrer que λ = 600 nm. » ; « 3. (0,5) … on remplace
la fente par un cheveu fin de diamètre d … L_i = 3 cm. Déterminer le diamètre d du cheveu. »

Déroulé de `bac-ed`, chaque ligne avec son renvoi : 1) C (r : `newton-pari`) ; 2.1) ν_j = c/λ_0j (littéral d'abord)
= 3·10⁸/589·10⁻⁹ = 5,09·10¹⁴ Hz (r : `lambda-nu`) ; 2.2) dans le prisme, v = λ·ν : v_j = 355·10⁻⁹ × 5,09·10¹⁴ =
1,81·10⁸ m.s⁻¹, v_r = 474·10⁻⁹ × 3,91·10¹⁴ = 1,85·10⁸ m.s⁻¹ (r : `indice-nu`) ; 2.3) v dépend de la fréquence : le
prisme est un milieu dispersif (r : `dispersion`) ; 3.1) L = 2λD/a (r : `L-formule`) ; 3.2) pente p = 2λ/a, λ = p·a/2
(r : `bac`, `droite`) ; 3.3) le cheveu diffracte comme une fente de largeur d : d = 2λD_i/L_i = 2 × 6·10⁻⁷ × 2/(3·10⁻²)
= 8·10⁻⁵ m (r : `cheveu-pari`). Barème 0,25 + 0,5 + 0,5 + 0,25 + 0,5 + 0,5 + 0,5 = 3 cité. **La figure 3 est à relire
sur le scan (§9.3 point 4) avant d'écrire `bac` et la ligne 3.2**, pas seulement avant de dessiner `bac21n` : une figure
redessinée d'après une transcription douteuse s'afficherait à l'élève.

### 7.2 Le second exemple, que l'élève complète : 2025 R, Exercice 2 (2,5 points, barème imprimé)

Bac PC 2025, rattrapage (RS28F), **sas** (à promouvoir, §9.3). Citations (l. 226-265) : « Cet exercice vise à
déterminer l'indice de réfraction d'un liquide pour une lumière monochromatique. » ; Q1 (0,5), les quatre propositions
(§3.3) ; « 2-1. (0,5) Nommer le phénomène observé. Quel est alors l'aspect de la lumière mis en évidence ? » ;
« 2-2. (0,5) Montrer que l'expression de la largeur L est : L = 2.λ_a.D/a » ; « 3- On réalise l'expérience précédente dans
un liquide d'indice n_L en gardant la même distance D. On remarque que la largeur de la tâche centrale prend la valeur
L' = 1,8 cm. » [sic, « tâche »] ; « 3-1. (0,5) Vérifier que n_L ≃ 1,33. » ; « 3-2. (0,5) Déduire v_L la vitesse de
propagation de la lumière du laser dans ce liquide. »

**Lignes données** : Q1 → D ; 2-1 → diffraction, aspect ondulatoire ; dans l'`apres` de `bac2-n`, le rapport
n_L = L/L'. **Lignes choisies par l'élève** (B6, trois) : tan θ = L/(2D) (`bac2-L`), λ_L = λ_a/n_L (`bac2-n`),
v_L = 2,25·10⁸ m·s⁻¹ (`bac2-v`).

---

## 8. Les exercices générés (`components/pilote/exercices/lumiere.js`), sept gabarits

Format de `exercices/modele.js` ; `tol.rel` 0,02 sur un calcul, lecture de pente à 5 %. **Niveaux du cadre** : R
(utilisation des ressources), E (application d'une solution expérimentale), P (résolution de problème) ; poids PC
50 / 15 / 35, SM 45 / 15 / 40, SVT 60 / 15 / 25 (`pc-pc.yaml` l. 44-72 ; `pc-sm.yaml` l. 73 ; `pc-svt.yaml` l. 75 ;
`examen.yaml` ne porte pas ces poids). Le gabarit 5 est classé E : 1.1.3.13 est mot pour mot la composante
« Exploiter les données expérimentales » (`pc-pc.yaml` l. 52).

| # | id | Filières | Niveau | Tirage et réponse | Capacités | Pièges |
|---|---|---|---|---|---|---|
| 1 | `lum-definitions` | PC, SM, SVT | R, 1 | QCM et vrai ou faux tirés, formes 2021 N 1), 2023 R Q1, 2025 R Q1, 2012 R Q1 et Q2, 2025 R 2-1 : aspect ondulatoire ; onde non mécanique ; monochromatique, polychromatique ; limites du visible (« 400 nm et 800 nm » et « 0,4 µm et 0,8 µm » acceptés ; leurres aux formes de 2023 R D et 2025 R C) ; « quelle couleur pour λ₀ = … ? » (λ₀ hors des bornes → UV ou IR ; dans les bornes, seulement aux repères sourcés, §9.3 point 1) ; ν invariante ; n ≥ 1 ; milieux dispersifs ; « le plus dévié » par le prisme, **sans causalité** (constat ; la phrase « car son indice est plus grand » n'est jamais exigée, et seulement donnée dans l'énoncé si elle y figure) ; condition sur a (forme 2012 R Q1, réponse du corrigé « a petite, de l'ordre de λ ») | 1.1.3.1, 1.1.3.5, 1.1.3.6, 1.1.3.7, 1.1.3.8 ; annexe 3.2 (PC, SM) | `lumiere-onde-em-niee`, `son-lumiere-memes-proprietes`, `lambda-nu-changement-milieu`, `dispersion-prisme`, `indice-vitesse-erronee`, « le rouge est le plus dévié », +3, +4, +15 |
| 2 | `lum-relations` | PC, SM, SVT | R, 1 | λ₀ ∈ [400 ; 800] nm ou ν tirée ; n ∈ {1,33 ; 1,47 ; 1,50 ; 1,60 ; 2,42} : ν, λ₀, v = c/n, λ = λ₀/n, n = c/v | 1.1.3.4, 1.1.3.9, 1.1.3.7 | c·λ (`OND-CALC-1`) ; v/c (`indice-vitesse-erronee`) ; n·λ₀, λ inchangée (`lambda-nu-changement-milieu`) ; +4 |
| 3 | `lum-theta` | PC, SM, SVT | R, 2 | λ ∈ {450 ; 532 ; 600 ; 633 ; 650} nm, a ∈ {0,040 … 0,300} mm : θ ; comparer deux lasers ou deux fentes (plus grand, plus petit, égal) ; unité de θ | 1.1.3.12, 1.1.3.2 | a/λ, unités, degrés, θ indépendant de λ (`diffraction-formule-theta`) ; `diffraction-condition-taille` |
| 4 | `lum-tache` | PC, SM, SVT | **P, 3** | établir L = 2λD/a (ligne (1) à choisir), puis une inconnue parmi λ, a, D, d (fil, forme 2021 N 3.3, 2012 R Q4), ou λ₂ par rapport de deux taches (forme 2023 R Q3) ; une fois sur trois, « fente horizontale » ou « verticale » : direction des taches | 1.1.3.12, 1.1.3.3, 1.1.3.2 | L/2 et L (bible) ; a/λ ; `figure-ombre-geometrique` (A, C) ; +5 |
| 5 | `lum-droite` | PC, SM, SVT | **E, 2** | **document** : L = f(D) (forme 2021 N), L = f(1/a) ou θ = f(1/a), points tirés avec un bruit de lecture ; la relation est-elle vérifiée ? ; λ par la pente | 1.1.3.13, 1.1.3.3 | demi-largeur (pente prise pour λD ou λ/a) ; droite qui ne passerait pas par l'origine (`figure-ombre-geometrique` B) ; +1, +14 |
| 6 | `lum-montage` | PC, SM, SVT | **E, 2** | choisir les éléments (laser, fente ou fil, écran, règle ; un intrus : lentille, prisme, récepteur à ultrasons) et leur ordre ; où placer l'écran ; direction des taches selon la fente ; la consigne de sécurité | 1.1.3.11 | +6, +12 ; L et θ confondus (`diffraction-formule-theta`) ; `figure-ombre-geometrique` A |
| 7 | `lum-milieu` | PC, SM, SVT | **P, 3** | quatre formes : prisme et deux radiations (forme 2021 N 2) : ν, v, propriété du prisme ; diffraction dans un liquide (forme 2025 R 3) : λ dans le liquide, n = L/L', v ; fibre (formes 2010 R Q1, 2015 N) : τ lu (rappel en une ligne : la mesure du retard, leçon `ondes-progressives`), v = ℓ/τ, n, λ dans la fibre ; fibre dispersive (forme 2010 R Q2) : n(λ₀) **donnée par l'énoncé**, n pour λ'₀, puis v et τ' | 1.1.3.4, 1.1.3.7, 1.1.3.8, 1.1.3.9, 1.1.3.10 | v/c, n·c (`indice-vitesse-erronee`) ; `lambda-nu-changement-milieu` ; L'/L ; +7 ; λ'₀ dans le vide confondu avec λ dans la fibre (piège relevé par la transcription de 2010 R, l. 913-914) |

**Poids de tirage** (R = 1, 2, 3 ; E = 5, 6 ; P = 4, 7) :

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | R / E / P |
|---|---|---|---|---|---|---|---|---|
| PC | 15 | 20 | 15 | 18 | 8 | 7 | 17 | 50 / 15 / 35 |
| SM-A, SM-B | 13 | 17 | 15 | 20 | 8 | 7 | 20 | 45 / 15 / 40 |
| SVT | 18 | 22 | 20 | 13 | 8 | 7 | 12 | 60 / 15 / 25 |

**Couverture (B7)** : 1.1.3.1 (1), 1.1.3.2 (3, 4), 1.1.3.3 (4, 5), 1.1.3.4 (2, 7), 1.1.3.5 (1), 1.1.3.6 (1), 1.1.3.7
(1, 2, 7), 1.1.3.8 (1, 7), 1.1.3.9 (2, 7), 1.1.3.10 (7), 1.1.3.11 (6), 1.1.3.12 (3, 4), 1.1.3.13 (5). Aucun gabarit ne
tire Descartes, le photon, les interférences ; une relation n(λ) n'apparaît que fournie par l'énoncé (gabarit 7). Pour
SVT, le gabarit 1 ne tire pas l'item « onde non mécanique » au titre de l'annexe 3.2, absente de son cadre ; il le tire
au titre de 1.1.3.1. Le gabarit 7, forme fibre, emploie 1.1.1.5 (`ondes-progressives`, en ligne) : exception assumée,
comme `per-film` d'`ondes-periodiques`. **Renvois de `fin`** : définitions → 1 ; λ = c/ν, n = c/v, λ = λ₀/n → 2 ;
θ → 3 ; tache, fil → 4 ; droite → 5 ; montage → 6 ; milieu, prisme → 7.

---

## 9. Données, histoire, sujets et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

`sav-test` : 2,0 × 0,010 = 0,020 m ; mode degrés : 2,0 × tan(0,010°) = 2,0 × 1,745·10⁻⁴ = 3,5·10⁻⁴ m = 0,035 cm ;
2,0/0,010 = 200 m. `fente-pari` (λ = 600 nm, D = 2,00 m) : 2 × 6,00·10⁻⁷ × 2,00 = 2,40·10⁻⁶ ; /3,0·10⁻⁴ = 8,0·10⁻³ m
= 0,80 cm ; /1,0·10⁻⁴ = 2,4·10⁻² m ; rapport 3. `onde` : 1,0·10⁻⁴/6,00·10⁻⁷ = 166,7 (« environ 170 »). `bleu-pari` :
2 × 4,50·10⁻⁷ × 2,00/1,0·10⁻⁴ = 1,8·10⁻² m. `lambda-nu` : 3,00·10⁸/6,00·10⁻⁷ = 5,0·10¹⁴ ; leurres 3,00·10⁸ × 6,00·10⁻⁷
= 180 ; 3,00·10⁸/600 = 5,0·10⁵. `theta` : 6,0·10⁻³ ; leurres 600/0,10 = 6 000 ; 6,0·10⁻³ × π/180 = 1,047·10⁻⁴ → 1,0·10⁻⁴.
`ecran-pari` : D = 1,00 m, L = 1,2 cm ; 2,00 m, 2,4 cm ; θ = 6,0·10⁻³ aux deux ; leurre « divisé par deux » : 3,0·10⁻³.
`L-formule` : ligne (1) (L/2)/D = 1,2·10⁻²/2,00 = 6,0·10⁻³ = θ ; leurres L/D = 1,2·10⁻² ; D/(L/2) = 167.
`glisse-a`, `produit` : a = 0,300 ; 0,200 ; 0,150 ; 0,100 ; 0,060 mm → L = 0,80 ; 1,2 ; 1,6 ; 2,4 ; 4,0 cm, a·L = 0,240
mm·cm aux cinq. `cheveu-pari` : 2,40·10⁻⁶/8,0·10⁻⁵ = 3,0·10⁻² m ; leurre 1,5 cm. `droite` (D = 2,00 m) : a = 0,060 ;
0,080 ; 0,100 ; 0,150 ; 0,200 mm → 1/a = 16 667 ; 12 500 ; 10 000 ; 6 667 ; 5 000 m⁻¹, L = 4,0 ; 3,0 ; 2,4 ; 1,6 ;
1,2 cm ; pente 2λD = 2 × 6,0·10⁻⁷ × 2,00 = 2,4·10⁻⁶ m² (4,0·10⁻² × 6,0·10⁻⁵ = 2,4·10⁻⁶) ; λ = 2,4·10⁻⁶/4,00 =
6,0·10⁻⁷ ; leurres 2,4·10⁻⁶/2,00 = 1,2·10⁻⁶ et 2,4·10⁻⁶. `rappel` : 2 × 6,00·10⁻⁷ × 1,50/6,0·10⁻⁵ = 3,0·10⁻² m ;
1,5 cm ; 2 × 6,0·10⁻⁵ × 1,50/6,00·10⁻⁷ = 300 m. `indice` : 3,00/2,25 = 1,33 ; 0,75 ; 7,5·10⁷. `nu-pari` (modèle) :
1/n = 0,75. `lambda-milieu` : 650/1,33 = 488,7 → 489 ; 650 × 1,33 = 864,5 → 865. `dispersion` : 3,00/1,51 = 1,987 →
1,99 ; 3,00/1,53 = 1,961 → 1,96 ; c/1,52 = 1,97·10⁸. `indice-nu` : 4,00·10⁻⁷ × 5,0·10¹⁴ = 2,0·10⁸ ; 3,00/2,0 = 1,5 ;
leurre 0,67. `retour` : 6,00·10⁻⁷/3,0·10⁻⁴ = 2,0·10⁻³ ; 6,0·10⁻³. `q1` : 600/0,10 = 6,0·10³ ; a/λ =
1,0·10⁻⁴/6,0·10⁻⁷ = 1,7·10² (leurre 3 : « oui : θ = a/λ = 1,7·10² rad »). Bac 2021 N : 3·10⁸/589·10⁻⁹ = 5,093·10¹⁴ ;
355·10⁻⁹ × 5,093·10¹⁴ = 1,808·10⁸ ; 474·10⁻⁹ × 3,91·10¹⁴ = 1,853·10⁸ ; d = 2,4·10⁻⁶/3·10⁻² = 8,0·10⁻⁵ m ; pente attendue
2 × 6·10⁻⁷/6·10⁻⁵ = 2,0·10⁻². 2025 R : 2,4/1,8 = 1,333 ; 3·10⁸/1,333 = 2,25·10⁸ ; leurres 3·10⁸ × 1,333 = 4,0·10⁸.
2010 R Q2 (transcription, l. 906-910) : n(600 nm) = 1,4996 ≈ 1,5 ; n(400 nm) = 1,484 + 0,035 = 1,519. **Aucun leurre ne
coïncide avec la réponse de son étape.** 2,4 cm revient (énigme, `bleu-pari` en fantôme, `ecran-pari`, `L-formule`) :
c'est voulu, la même tache.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. fiche « Pour aller plus loin : le point d'Arago » (`cheveu-pari`, sans pari) | Concours de l'Académie des sciences lancé en 1818 ; Poisson, au jury, tire de la théorie ondulatoire de Fresnel une prédiction pour le centre de l'ombre d'un disque : un point brillant, qu'il croit absurde ; Arago fait l'expérience (disque métallique de 2 mm collé à la cire sur une plaque de verre) et voit le point, en 1819. Texte de la fiche : « Poisson tire de la théorie de Fresnel une prédiction pour le centre de l'ombre d'un disque. Arago fait l'expérience : un point brillant. Poisson voulait réfuter Fresnel ; il lui a donné sa meilleure preuve. » Étiquette : diffraction près de l'objet, hors du programme (§1.3) | [Wikipédia, *Arago spot*](https://en.wikipedia.org/wiki/Arago_spot) (lu le 2026-12-12) ; bible O3 l. 436-439 le marque [V] | [S] : les mémoires de Fresnel et d'Arago non lus |
| 2. `newton-pari` (pari) | Newton place une planche percée juste derrière le prisme, une seconde planche percée à environ 12 pieds, puis un second prisme ; il tourne le premier prisme pour faire passer une à une les parties du spectre. Une sorte de rayons bien séparée « hath afterwards obstinately retained its colour » ; lettre datée de Cambridge, 6 février 1671/72, publiée dans les *Philosophical Transactions* le 19 février 1671/72 | [Newton Project, NATP00006](https://newtonproject.ox.ac.uk/view/texts/normalized/NATP00006) (texte de la lettre, lu par extraits le 2026-12-12 : « I took two boards, and placed one of them close behind the Prisme at the window » ; « turned it to and fro slowly about its Axis » ; la phrase sur la couleur) ; [Wikipédia, *Opticks*](https://en.wikipedia.org/wiki/Opticks) | [V] pour les trois phrases citées ; la lettre n'a pas été lue en entier. « Le rouge » est un choix de la leçon (Newton fait passer chaque partie tour à tour) ; la date de l'expérience elle-même n'est pas établie : le sous-titre dit « lettre de 1672 » |
| 3. fiche `c` (sans pari) | Fizeau mesure la vitesse de la lumière dans l'air avec une roue dentée, en 1848-1849, sur environ 8,6 km jusqu'à Montmartre ; il trouve environ 313 000 km/s, à peu près 4,5 % trop | [Wikipédia, *Fizeau's measurement of the speed of light in air*](https://en.wikipedia.org/wiki/Fizeau%27s_measurement_of_the_speed_of_light_in_air) (lu le 2026-12-12) | [S] |

[L] : aucune. La fiche `diffraction` reprend celle d'`ondes-periodiques` (Grimaldi, 1665) sans la compter ici. Ibn
al-Haytham (bible [V]) n'a pas de place : son apport (la vision, la chambre noire) ne porte sur aucune capacité de ce
chapitre.

### 9.3 Sujets réels cités, et « à vérifier » (B9), à ne pas afficher tant que ce n'est pas fait

**Les sujets.** 2021 N est le seul sujet de ce chapitre hors du sas (`docs/sujets/pc/`, statut « vérifié »). **Tous les
autres viennent de `docs/sujets/_incoming/` : non promus, donc à traiter comme non vérifiés**, même si leur ligne
« Statut » dit « vérifié » (passe adversariale) : 2025 R (l. 216), 2023 R (l. 200), 2012 R (l. 1408), 2015 N (l. 1586),
2010 R (l. 916). À promouvoir avant la mise en ligne ; 2025 R porte l'exemple complété. **Fichiers de la consigne lus
sans exercice de ce chapitre** : `pc-2011-n.md`, `pc-2011-r.md`, `pc-2012-n.md` (le mot n'y paraît que dans une liste
de dossiers, l. 1422, l. 1938, l. 941), `pc-2013-r.md`, `pc-2015-r.md`, `pc-spc-2021-r.md` (aucune occurrence de
diffraction, laser, prisme, fente ni lumineuse). Trouvés en plus : `pc-2012-r.md` et `pc-spc-2023-r.md`. **SVT 2026 R**
(laser, a = 5·10⁻² mm, D = 2 m, L = 4,2 cm ; d'après la bible, demande aussi le schéma du montage) : seulement résumé
(`docs/bible/sources/verification-pc.md` l. 274-278 ; `docs/bible/02-physique.md` l. 381), non transcrit ; non cité
dans la leçon, valeurs possibles pour le gabarit 4 (λ = aL/(2D) = 525 nm, calcul à moi).

**À vérifier.**
1. **Les limites du visible et les couleurs** : 400 et 800 nm (défaut, §10 point 2). Les deux sujets du sas le
   soutiennent : leurs leurres ne sont faux que par l'unité (2023 R D « 400 µm et 800 µm », l. 232 ; 2025 R C
   « 0,4 nm et 0,8 nm », l. 241). L'ancienne leçon écrit 400-750 nm ; bible « À trancher » ; aucun manuel marocain
   dans le dépôt. **`spectre` ne s'écrit qu'une fois le §10 point 2 tranché.** Les frontières entre couleurs ne sont
   pas sourcées : la bande ne montre que leur ordre et les repères des sujets (jaune 589 nm, 2021 N ; jaune 580 nm,
   2023 R) ; « bleu » pour 450 nm (`bleu-pari`) et « rouge » pour 650 nm (`lambda-milieu`) sont des noms de la leçon, à
   confirmer ; le laser de 600 nm n'est jamais nommé par sa couleur.
2. **La condition de diffraction pour la lumière** (2012 R Q1) : le cadre la donne pour les ondes mécaniques
   (1.1.2.4, a ≤ λ) ; le corrigé arabe de 2012 R répond « a de l'ordre de λ » et ajoute λ/a > 10⁻³. La leçon garde
   la condition (plus a s'approche de λ, plus la diffraction est marquée) sans seuil chiffré ; la réponse du gabarit 1
   est celle du corrigé, à confronter à un corrigé officiel (§10 point 3).
3. **Les valeurs d'indice** : eau 1,33 (2025 R le vérifie, 2023 R ne la donne pas) ; verre 1,51 (rouge) et 1,53
   (violet), reprises de l'ancienne leçon, **non sourcées** : plausibles pour un verre courant, à remplacer par des
   valeurs d'un manuel ou à garder comme « valeurs de la leçon ».
4. **La figure 3 de 2021 N** : ordonnées 0,8 ; 1,6 ; 2,4 cm et abscisses 50, 100, 150 cm (`pc/propagation-onde-
   lumineuse.md` l. 72-74) ; avec λ = 600 nm et a = 0,06 mm la pente est 2,0·10⁻², ce qui place 2,4 cm à D = 120 cm,
   hors des graduations transcrites. À relire sur le scan **avant d'écrire `bac` et la ligne 3.2 de `bac-ed`**.
5. **Newton** : disposition établie par la lettre de 1672 (§9.2 point 2), lue par extraits ; la lire en entier avant
   la mise en ligne.
6. **Le modèle du banc** : Fraunhofer, faisceau large et uniforme. L'énigme part de a = 0,30 mm, plus fine qu'un
   faisceau laser courant (de l'ordre du millimètre, ordre de grandeur non sourcé) : la fente est entièrement
   éclairée, et λ/a = 2·10⁻³ respecte le critère du corrigé de 2012 R. La fente de 1,0 mm n'est plus employée.
7. **Le point d'Arago** : fiche hors parcours, diffraction de Fresnel, non enseignée par le cadre ; le dessin de la
   fiche est qualitatif, sans valeur.
8. **« La radiation est caractérisée par sa fréquence » et la couleur** : la leçon dit que la couleur se repère par
   λ₀ (1.1.3.6) et ne dit pas ce que l'œil perçoit dans un milieu (l'ancienne leçon l'affirmait sans source).
9. **La réfraction en prérequis** (bible [À VÉRIFIER]) : la leçon ne s'en sert pas ; si elle est vue en 1ère Bac, une
   phrase pourrait la rappeler à `prisme-pari`. La déviation du violet y reste un constat (§1.3).
10. **La fiche « laser »** (`montage`) : appuyée sur la composante « Prévoir les dangers possibles en situation
    expérimentale » (`pc-pc.yaml` l. 52) ; formulation à relire (bible [À VÉRIFIER]).
11. **Lecture des leçons précédentes** : faite sur `web/src/components/pilote/ondes-*-moteur.js` et `-scenes-*.js` de
    cette copie de travail ; les noms de paramètres repris (`tfl`, `regle`, `cretes`, `lam`) sont à confirmer à la
    copie des fichiers. Le marteau vu frapper sous la cloche vidée (`ondes-progressives`, `vide-pari`) : d'après la
    spec d'`ondes-progressives` (l. 344, relevé par la critique), à confirmer dans le fichier de scènes.
12. **Poids de tirage** (§8) : décision de ce plan, sur le modèle de l'ADR 0052 point 2.
13. **Histoire** : Arago et Fizeau par des sources secondaires ; Newton par sa lettre, lue par extraits.
14. **SVT 2026 R** : à transcrire, pour vérifier la forme exacte de la question sur le montage (schéma, ordre des
    éléments) et, le cas échéant, enrichir `montage` ou le gabarit 6.

---

## 10. Décisions à trancher (propriétaire ou relecteur), chacune avec son choix par défaut

1. **Deux jeux nouveaux, `banc` et `prisme`, dans la scène `corde` copiée** (pas de type nouveau ; `banc` adapté du
   jeu `ultrasons`). **Défaut : oui.** Alternative : §3.4, dernier paragraphe (`ultrasons` renommé, prisme en figure
   fixe à calques).
2. **Les limites du visible.** **Défaut : 400 nm et 800 nm**, que les deux sujets du sas supposent (§9.3 point 1) ;
   sinon 400-750 nm de l'ancienne leçon. « 0,4 µm et 0,8 µm » accepté au gabarit 1. `spectre` attend cette décision.
3. **La condition de diffraction pour la lumière.** **Défaut : la condition du cadre, sans seuil.** La leçon ne
   contredit pas 1.1.2.4 : la diffraction est d'autant plus marquée que a s'approche de λ ; avec la lumière, on la
   voit déjà pour a de quelques centaines de λ parce que l'écran est loin. Elle répond à 2012 R Q1 par « a petite, de
   l'ordre de λ » (corrigé) ; le critère λ/a > 10⁻³ n'est pas enseigné, mais toutes les fentes de la leçon le
   respectent.
4. **Le point d'Arago.** **Défaut : une fiche « Pour aller plus loin »**, sans pari ni étape ; le lien obstacle → fil
   est porté par `cheveu-pari`, chiffré. Alternative : la fiche supprimée, Arago perd sa place d'histoire.
5. **Notation ν** (cadre, sujets) pour la fréquence de la lumière, N restant celle des ondes mécaniques. **Défaut : ν**,
   avec une ligne de passage à `lambda-nu`.
6. **Le mot « électromagnétique »** (capacité `1.3.4.3`, PC et SM). **Défaut : une fiche seule**, étiquetée
   « Programme PC et SM (utile pour tous) », aucune étape (ADR 0052 point 4).
7. **Les couleurs des rayons et du spectre** (jetons seulement, `scripts/token-gate.mjs`). **Défaut : aucune couleur
   peinte**, rayons et bandes nommés (« rouge, 650 nm ») ; si des jetons `--figure-*` spectraux existent, une décision
   à part.
8. **Les exemples du bac.** **Défaut : 2021 N commenté (vérifié, figure 3 à relire), 2025 R complété (sas, à
   promouvoir avant la mise en ligne).**
9. **Le gabarit 5 classé E** (et non P comme `per-photo` d'`ondes-periodiques`) et les poids de tirage du §8. **Défaut :
   E**, 1.1.3.13 étant mot pour mot une composante de l'application expérimentale.
10. **Les indices du verre 1,51 et 1,53** (non sourcés). **Défaut : gardés comme valeurs de la leçon**, sans attribution
    à un verre réel, jusqu'à une source.
11. **L'énigme à 0,30 → 0,10 mm** (« trois fois ») au lieu de 1,0 → 0,10 mm (« dix fois »). **Défaut : trois fois**,
    pour que la fente de départ soit plus fine que le faisceau et respecte le critère de 2012 R.

---

## 11. Ce que ce plan reprend des défauts relevés dans les plans précédents

- **La réponse avant la question** : aucune formule de θ avant `theta`, de L/2 avant la révélation de `L-formule`, de
  L avant son `apres` (spec de scène §2.3, « formule graduée ») ; `ecran-pari` ne montre ni l'arc, ni la valeur de θ,
  ni l'éventail au-delà de l'écran, ni la valeur de L à 2,00 m ; `nu-pari` ne cote aucune λ, et `lambda-milieu` cache
  le côté eau ; `prisme-pari` ne dit ni que la lumière blanche contient les radiations, ni laquelle est la plus
  déviée ; `produit` n'affiche pas a·L ; `droite` ne donne ni λ ni la relation à vérifier ; λ n'est pas donnée à
  l'énigme ; « monochromatique », « polychromatique » et « dispersif » viennent dans un `apres`.
- **Ne rien enseigner deux fois** : la cuve, le montage à ultrasons, λ = v·T, la définition de « dispersif » et le
  réveil sous cloche sont rappelés en une ligne, jamais réexpliqués.
- **Le mouvement** : rien ne bouge hors d'une révélation ou de `glisse-a` ; à `ecran-pari`, seul l'écran glisse,
  l'éventail se prolonge dans la même direction.
- **Les filières** : treize capacités communes ; rien de masqué, rien de réservé.

---

## 12. Critiques traitées (2026-12-12)

Deux critiques : pédagogie (4 bloquants, 20 à corriger, 4 à discuter) et fidélité au cadre (6 à corriger, 5 à
discuter). Tous les bloquants et tous les « à corriger » sont traités.

**Ce qui a changé.**
- `ecran-pari` (§5.1) : `th: 0`, arc et valeur à la révélation seulement ; éventail coupé à l'écran ; texte réduit à
  une phrase ; leurre 2 réécrit sur la tache de largeur fixe (+10 redéfinie).
- `L-formule` (§5.3) : ligne (2) donnée, ligne (1) choisie (✓ (L/2)/D · ✗ L/D · ✗ D/(L/2)) ; aucune cote L/2 avant la
  révélation ; `bac2-L` devient le retour espacé de ce geste.
- `nu-pari` (§5.2) : rien ne prête un mouvement à l'eau (« l'onde en B oscille… ») ; leurre 3 tiré des crêtes serrées
  (+11 redéfinie) ; la révélation ne cote plus λ.
- `vide-pari` devient `vide`, question de raisonnement à partir du réveil vu dans le vide ; étiquetée annexe 3.2 (PC,
  SM) et 2025 R Q1-A, retirée de 1.1.3.1 ; §1.4 dit sa base en SVT. Il reste 7 paris (au lieu de 9).
- Énigme sans λ ni couleur ; λ = 600 nm arrive à l'`apres` d'`onde`. `onde` : texte vidé, options de même forme,
  indice juste, `fb` du leurre « a > λ » qui garde `1.1.2.4` ; +3 redéfinie ; gabarit 1 reçoit 2012 R Q1.
- `bleu-pari` déplacé avant `theta`, juste après `onde` ; `theta` nomme les deux effets.
- `spectre` : bornes en ligne D, question sur 900 nm ; ordre des couleurs et repères sourcés à la révélation ; étape
  suspendue à la décision du §10 point 2 ; formes de 2023 R et 2025 R au gabarit 1.
- `theta` : leurre a/λ remplacé par θ pris pour des degrés.
- `arago-pari` supprimé du parcours : fiche « Pour aller plus loin » à `cheveu-pari`, texte sans indice, retirée de
  1.1.3.2 ; `cheveu-pari` devient un pari chiffré à options de même forme.
- `montage` : question sur la direction des taches ; sécurité dans une fiche.
- `droite` : L = f(1/a), λ retirée du sous-titre, titre neutre, leurre de demi-largeur rendu possible.
- `dispersion` : question sur la radiation la plus lente, « dispersif » dans l'`apres` ; `prisme-pari` : texte réduit,
  pari sur la radiation la plus déviée (le piège « rouge » y gagne un pari) ; déviation donnée comme constat, sans
  causalité, au gabarit 1 aussi.
- `lambda-milieu` : côté eau caché jusqu'à la révélation. `bac2-n` : la ligne λ_L = λ_a/n_L est choisie, le rapport
  passe à l'`apres`. `bac` : leurre 3 « 2a/λ ». `q2` : copie exacte à la lettre.
- `fente-pari` : « largeurs ×10 » seul avant la révélation. `glisse-a` : lecture de L seule, porte retirée, suivie
  d'un « Vérifie » `produit` (33 étapes, rappel 16/33 maintenu).
- Partie 7 renommée « Dans un milieu transparent ».
- n(λ) n'est plus « hors cadre » : fournie par l'énoncé, gabarit 7 forme 2010 R Q2. Photon : capacité `1.4.6.4` citée.
  `spectre` : couleurs ajoutées (1.1.3.6) et item « quelle couleur » au gabarit 1.
- Adoptés parmi les points à discuter : Newton sourcé par sa lettre de 1672 (Newton Project), ce qui lève le B9 ;
  `bac` attend la relecture du scan ; `q1` remplacé par une copie à λ en nm (la demi-largeur revenait six fois) ;
  réserve sur Descartes et le TP 4 écrite au §1.3 ; énigme à a = 0,30 mm (§10 point 11) ; « 0,4 µm et 0,8 µm » accepté.

**Ce que je n'ai pas suivi, ou autrement.**
- **`montage` : fente horizontale, et non verticale.** Les vues de face antérieures montrent des taches horizontales ;
  avec une fente verticale, l'élève répondrait juste par mémoire de l'image. Avec une fente horizontale (celle de
  2021 N), l'image pousse vers le leurre et seul le raisonnement donne la réponse.
- **« laser rouge » à l'énigme** : remplacé par « laser » seul. 600 nm n'est pas nettement rouge, et aucune source
  du dépôt ne fixe les frontières des couleurs.
- **Bornes du visible** (les deux critiques divergent) : le cadre ne chiffre pas les bornes ; les sujets soutiennent
  400-800 nm. Le défaut suit les sujets, mais l'étape attend la décision du propriétaire, selon la règle B9.
- **`droite`** : la pente est cotée sur la figure (pas de lecture de triangle à faire en plus), pour garder une seule
  difficulté, la demi-largeur.
- **`lambda-milieu`** : le cache ne peut pas effacer le souvenir de la photo de `nu-pari`, qui doit montrer les crêtes
  serrées pour son propre leurre ; j'ai retiré les cotes de λ de `nu-pari` et caché le côté eau, sans plus.
- **`montage`, schéma ordonné par l'élève** (fidélité, à discuter) : non repris dans l'étape (une seule question par
  étape) ; le gabarit 6 le travaille ; SVT 2026 R est à transcrire (§9.3 point 14).
- **Descartes** : défaut gardé (« pas de loi ») ; la réserve du TP 4 est seulement écrite.
- **`glisse-a`** : le « Vérifie » demandé est une étape à part (`produit`), parce qu'une manipulation n'a pas de
  question.
- **Non vérifié par moi** : la spec d'`ondes-progressives` (l. 344) sur le marteau vu dans le vide, citée par la
  critique ; les lignes 1384-1387 et 2336 du corrigé de 2012 R ; la lettre de Newton n'a été lue que par extraits.
