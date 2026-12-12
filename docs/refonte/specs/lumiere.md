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
> **Format** : 33 étapes dans les trois filières (9 paris de prédiction, 15 questions, 5 « Vérifie », 1 manipulation,
> 3 étapes sans action dont la fin), 7 gabarits. Rien n'est masqué par filière (ADR 0052 point 4).
>
> **Tout nombre est à recalculer par le code** (`lumiere-outils.js`) ; les valeurs écrites ici sont des contrôles
> faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

Des deux leçons précédentes, **repris sans être réenseigné** (rappel d'une ligne au plus, à l'étape indiquée) :
une onde mécanique a besoin d'un milieu matériel, le réveil sous cloche (`ondes-progressives`, `vide-pari` ;
rappelé à `vide-pari`) ; la célérité v dépend du milieu ; λ = v·T = v/N, « le rythme vient de la source, la célérité
vient du milieu » (`ondes-periodiques`, `lambda-vt`, `retour` ; rappelé à `lambda-nu` et `nu-pari`) ; la diffraction
derrière une ouverture étroite, l'onde diffractée garde λ, N et v (`glisse-a`, `diffractee-pari` ; rappelé à `onde`) ;
milieu dispersif : v dépend de N (`dispersif` ; rappelé à `dispersion`). **Ne sont pas réenseignés** : la condition de
la cuve, le montage à ultrasons, la définition de λ et de la période.

Prérequis hors de ces leçons (bible O3, prérequis) : l'angle en radians et tan θ ≈ θ pour les petits angles (testé en
tête, `sav-test`, parce que L = 2λD/a en dépend) ; la lumière blanche contient des couleurs (collège) ; la réfraction
[À VÉRIFIER, bible : niveau exact] : **non utilisée** comme loi, seulement nommée (§1.3).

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
de la lumière blanche. », objectif « Déterminer l'indice de réfraction d'un milieu transparent. » SVT : pas d'annexe.

| Id (les trois filières) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.1.3.1` | Savoir que la lumière a un aspect ondulatoire, en se basant sur le phénomène de diffraction. | `fente-pari`, `onde`, `vide-pari`, `bac2-L` (2025 R 2-1, ligne donnée) |
| `1.1.3.2` | Connaître l'influence de la dimension de l'ouverture ou de l'obstacle sur le phénomène de diffraction. | `fente-pari`, `theta`, `glisse-a`, `arago-pari`, `cheveu-pari`, `retour` |
| `1.1.3.3` | Exploiter un document ou une figure de diffraction dans le cas des ondes lumineuses. | `droite`, `bac`, `bac-ed`, `bac2-L` ; gabarits 4, 5 |
| `1.1.3.4` | Connaître et exploiter la relation λ = c / ν. | `lambda-nu`, `lambda-milieu`, `indice-nu`, `bac-ed` (2-1) |
| `1.1.3.5` | Définir une lumière monochromatique et une lumière polychromatique. | `lambda-nu` (`apres` : monochromatique), `newton-pari` (`apres` : polychromatique), `bac-ed` (1), `fin` |
| `1.1.3.6` | Connaître les limites des longueurs d'onde dans le vide du spectre visible et les couleurs correspondantes. | `spectre` |
| `1.1.3.7` | Savoir que la fréquence d'une radiation monochromatique ne change pas lorsqu'elle passe d'un milieu transparent à un autre. | `nu-pari`, `lambda-milieu`, `q2` |
| `1.1.3.8` | Savoir que les milieux transparents sont plus ou moins dispersifs. | `dispersion`, `prisme-pari`, `bac-ed` (2-3), `q1` |
| `1.1.3.9` | Connaître et exploiter la relation n = c / v . | `indice`, `bac2-v` |
| `1.1.3.10` | Déterminer l'indice de réfraction d'un milieu transparent pour une fréquence donnée. | `indice-nu`, `bac2-n` ; gabarit 7 |
| `1.1.3.11` | Proposer le schéma d'un montage expérimental permettant de mettre en évidence le phénomène de diffraction dans le cas des ondes lumineuses. | `montage` ; gabarit 6 |
| `1.1.3.12` | Connaître et exploiter la relation θ = λ/a et connaitre l'unité et la signification de θ et λ. | `sav-test` (prérequis), `theta`, `bleu-pari`, `ecran-pari`, `L-formule`, `rappel`, `q3` |
| `1.1.3.13` | Exploiter des mesures expérimentales pour vérifier la relation θ = λ/a . | `droite` ; gabarit 5 |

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
  ne la nomme ; aucun sujet relevé ne la demande (§9.3). Le jeu `prisme` calcule les rayons pour les dessiner, ne
  l'affiche jamais (comme `ondes-periodiques` pour θ). « Le violet est le plus dévié » est un constat de l'image.
- **Une relation n(λ)** (2010 R, Q2 : n = 1,484 + 5,6·10⁻¹⁵/λ²) [DÉDUIT] : 1.1.3.8 dit « Savoir », pas « exploiter
  une loi de dispersion ». Aucun gabarit ne la tire.
- **Interférences, réseaux, polarisation, profil d'intensité** [DÉDUIT] : aucun tiret. Le banc ne montre jamais deux
  fentes ; les taches secondaires sont dessinées, jamais mesurées ni nommées (spec de scène §2.5, reprise).
- **Le critère λ/a > 10⁻³** : écrit par le corrigé arabe de 2012 R (`_incoming/pc-2012-r.md` l. 1386), ni par le
  cadre ni par la leçon ancienne. Non enseigné (§10 point 3).
- **L'énergie du photon** (2015 N, Q3) : hors de ce chapitre ; gabarit 7 ne la tire pas.
- **Le retard dans une fibre** (2010 R, 2015 N) : la mesure de τ est la capacité `1.1.1.5` d'`ondes-progressives` ;
  elle entre seulement dans un énoncé du gabarit 7, rappelée en une ligne (§8).

### 1.4 Filières

| | PC | SM-A, SM-B | SVT |
|---|---|---|---|
| Étapes | les 33 | les 33 | les 33 |
| Capacités | 1.1.3.1 à 1.1.3.13 | idem | idem (λ = c/υ imprimé) |
| TP de l'annexe | l. 539-540 | l. 552-553 | pas d'annexe |
| Au bac (sujets transcrits) | 2021 N ; sas : 2025 R, 2023 R, 2012 R, 2015 N, 2010 R | aucun | aucun transcrit (SVT 2026 R résumé par la bible, §9.3) |
| Niveaux R / E / P | 50 / 15 / 35 (`pc-pc.yaml` l. 72) | 45 / 15 / 40 (`pc-sm.yaml` l. 73) | 60 / 15 / 25 (`pc-svt.yaml` l. 75) |

**Rien de réservé.** Le seul point propre à des filières est la fiche « électromagnétique » (§1.3), montrée à tous
avec l'étiquette de l'ADR 0052 point 4 ; aucun bouton « Passer à la suite » n'est nécessaire, aucune étape n'en
dépend. Le sous-domaine pèse 11 % (PC, SM) et 14 % (SVT) (`pc-pc.yaml` l. 63 ; `pc-sm.yaml` l. 64 ;
`pc-svt.yaml` l. 66).

---

## 2. L'énigme et son retour

**L'énigme (`fente-pari`, partie 1).** Un laser (λ = 600 nm), une fente de 1,0 mm, un écran à 2,00 m : sur l'écran,
une tache de 0,24 cm. On referme la fente à 0,10 mm, dix fois moins. La tache sera-t-elle dix fois plus étroite, de
même largeur, ou dix fois plus large ? Elle mesure 2,4 cm : dix fois plus large.

**La question qui reste ouverte : la lumière, qu'on dessine en rayons droits, s'étale derrière une fente fine ;
pourquoi, et de combien exactement ?**

**Le retour (`retour`, partie 9).** Les deux réglages reviennent côte à côte, l'éventail dessiné, l'arc de θ coté :
6,0·10⁻⁴ rad, puis 6,0·10⁻³ rad. La phrase forte : « La lumière est une onde : derrière une fente de largeur a, elle
s'ouvre d'un angle θ = λ/a. Dix fois plus fine, la fente donne un angle dix fois plus grand. »

---

## 3. La chaîne des idées

1. Énigme : la fente se referme, la tache grandit → 2. c'est de la diffraction, comme dans la cuve : la lumière a un
aspect ondulatoire, même pour a de l'ordre de cent λ → 3. mais pas une onde mécanique : elle traverse le vide, à c →
4. λ = c/ν (la fréquence se note ν pour la lumière) ; un laser émet une seule radiation : lumière monochromatique →
5. le visible, de 400 à 800 nm dans le vide → 6. **θ = λ/a** : un angle, en radians, de l'axe au bord de la tache
centrale → 7. même fente, λ plus courte : éventail plus fermé → 8. **reculer l'écran n'ouvre pas l'éventail** : θ fixe,
L proportionnelle à D → 9. L = 2λD/a → 10. glisser a : a·L constant → 11. un obstacle diffracte aussi (Arago) →
12. un fil comme une fente de même largeur → 13. le montage → 14. vérifier θ = λ/a : une droite θ = f(1/a) →
(pause et rappel) → 15. dans un milieu transparent, la lumière ralentit : n = c/v ≥ 1 → 16. **le rythme ne change pas
en changeant de milieu** → 17. donc λ = λ₀/n diminue → 18. v dépend de ν : le verre est dispersif, le vide non →
19. le prisme sépare la lumière blanche → 20. il ne crée pas de couleur (Newton) : polychromatique →
21. déterminer n pour une fréquence donnée → 22. retour → 23. le bac.

### 3.1 La figure-clé : le banc de diffraction (scène `corde`, jeu `banc`)

Valeurs (§9.1), reprises de la table vérifiée de `spec-scene-diffraction.md` §5.2 : λ ∈ {450 ; 600} nm, a ∈ {0,060 ;
0,080 ; 0,100 ; 0,150 ; 0,200 ; 0,300 ; 1,000} mm, D de 0,40 à 2,00 m (pas 0,10 m), fil d = 0,080 mm. Modèle :
θ = λ/a, L = 2Dθ (petits angles ; le plus grand θ de la leçon, 1,0·10⁻² rad, rend tan θ et θ égaux à 0,004 % près).
**Deux échelles déclarées sur l'image** : le long du banc, les distances ; en travers, les largeurs, dix fois plus
grandes ; écrit « largeurs ×10 : tout angle est dessiné dix fois trop ouvert » ; la fente n'est à aucune échelle
(symbole, légende). La tache centrale et deux voisines sont dessinées en vue de face sous l'écran ; leur profil est un
choix de rendu, jamais nommé ni mesuré. L'accent est réservé à ce que l'étape cherche (l'éventail, l'arc de θ, le
crochet de L). **Aucune valeur de L, de θ ni de formule n'est affichée avant sa révélation** ; `θ = λ/a` n'apparaît
pas avant `theta`, `2λD/a` pas avant `L-formule`.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sav-test` | mode `tri` : un axe, un rayon incliné, l'arc « 0,010 rad », la cote « D = 2,0 m » ; au `reveal`, le segment de demi-largeur et sa valeur |
| 2 | `fente-pari` | λ = 600 nm, a = 1,000 mm, D = 2,00 m, tache coté « 0,24 cm » ; au `reveal`, a → 0,100 mm, l'éventail s'ouvre, crochet « L = 2,4 cm » |
| 3 | `onde` | même image ; au `reveal`, à côté, la vignette figée de la cuve d'`ondes-periodiques` (a = λ) |
| 4 | `theta` | l'éventail de 0,100 mm ; au `reveal`, l'arc de θ entre l'axe et le bord, « θ = 6,0·10⁻³ rad » |
| 5 | `bleu-pari` | même fente, l'éventail du laser de 600 nm en fantôme ; au `reveal`, laser 450 nm, éventail plus fermé, « L = 1,8 cm » |
| 6 | `ecran-pari` | λ = 600 nm, a = 0,100 mm, D = 1,00 m, « L = 1,2 cm » ; au `reveal`, l'écran glisse jusqu'à 2,00 m dans l'éventail immobile |
| 7 | `L-formule` | l'image de fin d'`ecran-pari`, le triangle axe-bord surligné (demi-largeur L/2) |
| 8 | `glisse-a` | curseur a ∈ {1,000 ; 0,300 ; 0,200 ; 0,100 ; 0,060} mm, D = 2,00 m ; lecture « a·L = 0,240 mm·cm » |
| 9 | `arago-pari` | vue de face seule : l'ombre d'un disque opaque ; au `reveal`, le point brillant au centre |
| 10 | `cheveu-pari` | la fente remplacée par un fil, d = 0,080 mm ; au `reveal`, la figure : tache centrale « L = 3,0 cm » |
| 11 | `montage` | les éléments posés à côté du banc ; au `reveal`, ils se placent, la fente verticale, les taches horizontales |
| 12 | `rappel` | a = 0,060 mm, D = 1,50 m, écran vide |
| 13 | `retour` | les deux réglages de l'énigme côte à côte, arcs de θ cotés |

**Ses trois paris** : `fente-pari` (la tache quand la fente se referme), `bleu-pari` (la tache quand λ raccourcit),
`ecran-pari` (θ quand l'écran recule). Ce dernier est le **pari central** : les deux premiers se gagnent avec la cuve
de la leçon précédente ; `ecran-pari` sépare l'angle, propriété de la fente et de la lumière, de la largeur L, qui
dépend en plus de l'endroit où l'on intercepte l'éventail. C'est le piège que trois items de l'ancienne leçon portent
(POL-14 D, POL-21 D, `cp-r3-diffraction` D, cités par la spec de scène §2.2).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Une onde, mais laquelle | Onde | 2 |
| 3 | La longueur d'onde de la lumière | λ | 2 |
| 4 | L'éventail derrière la fente | Éventail | 5 |
| 5 | Un obstacle | Obstacle | 2 |
| 6 | Mesurer | Mesure | 3 |
| 7 | Dans le verre | Milieu | 4 |
| 8 | Le prisme | Prisme | 3 |
| 9 | Retour à l'énigme | Retour | 1 |
| 10 | Au bac | Au bac | 5 |
| 11 | Bilan | Bilan | 4 |

Aucun nom de partie ne dit une réponse ni n'emploie un mot avant sa définition (« L'éventail derrière la fente », pas
« θ = λ/a » ; « Le prisme », pas « La dispersion »). **Le rappel est l'étape 16 sur 33 (48 %)**, dernière de la
partie 6, précédée de la pause. A7 : les étapes sans pari ni « Vérifie » sont `glisse-a` (manipulation), `retour`,
`bac-ed`, `fin` ; jamais deux de suite.

### 3.3 Conventions et notations

**Relevé des sujets** (lignes relues le 2026-12-12) :

| Sujet | Dispositif | Notations | Forme des questions |
|---|---|---|---|
| 2021 N, Ex. II (`pc/propagation-onde-lumineuse.md` l. 8-74, vérifié) | prisme, lumière blanche ; puis deux radiations ; laser, fente horizontale a = 0,06 mm, courbe L = f(D) ; cheveu | ν_r, ν_j, λ_r, λ_0j, λ_j, v_j, v_r, c, a, D, L, θ, d | QCM « la lumière blanche : … est polychromatique » ; « Calculer la fréquence ν_j » ; « Quelle propriété du prisme est mise en évidence » ; « Établir l'expression de L » ; « montrer que λ = 600 nm » ; « Déterminer le diamètre d du cheveu » |
| 2025 R, Ex. 2 (`_incoming/pc-spc-2025-r.md` l. 214-283, sas) | laser, fente a, écran à D, L = 2,4 cm ; puis le montage dans un liquide, L' = 1,8 cm | λ_a, n_a, n_L, v_L, θ, L, L' | QCM de quatre propositions (onde mécanique, fibre plus rapide que le vide, visible « 0,4 nm et 0,8 nm », fréquence indépendante du milieu) ; « Nommer le phénomène observé. Quel est alors l'aspect de la lumière mis en évidence ? » ; « Montrer que L = 2.λ_a.D/a » ; « Vérifier que n_L ≃ 1,33 » ; « Déduire v_L » |
| 2023 R, Ex. 2 (`_incoming/pc-spc-2023-r.md` l. 198-286, sas) | radiation jaune λ_0j = 580 nm, fente horizontale, D = 1,4 m, L_j = 2,7 cm ; puis rouge ; puis milieu n₁ = 1,5 | λ_0j, λ_0R, L_j, L_R, V_1j, λ_1j | QCM (A : λ indépendante du milieu ; B : dispersif sans variation ; C : « Une onde lumineuse monochromatique est caractérisée par sa fréquence » ; D : visible « 400 µm et 800 µm ») ; a ; λ_0R = L_R·λ_0j/L_j ; V_1j, λ_1j |
| 2012 R, « Les ondes » (`_incoming/pc-2012-r.md` l. 1300-1406, sas) | laser, fente a = 0,06 mm, D = 1,5 m, « frange centrale » L₁ = 3,5 cm ; fil L₂ = 2,8 cm | λ, a, D, L₁, L₂, d | « Quelle est la condition que doit satisfaire la largeur a » ; « Quelle est la nature de la lumière mise en évidence » ; « Exprimer λ en fonction de L₁, D et a » ; « Calculer d » |
| 2015 N, Ex. 2 Ondes (`_incoming/pc-2015-n.md` l. 1583-1659, sas) | fibre optique, R₁, R₂, oscilloscope | τ, v, n, λ | QCM : τ ; n (propositions 0,63 ; 1,5 ; 1,6 ; 1,7) ; Q3 hors chapitre |
| 2010 R, Ex. 1 (`_incoming/pc-2010-r.md` l. 780-841, sas) | fibre de 200 m, R₁, R₂, λₒ = 600 nm | τ, n, λ, λ'₀ | « retard temporel » ; « célérité … au cœur de la fibre » ; « indice de réfraction n » ; « longueur de l'onde lumineuse λ au cœur de la fibre » ; Q2 hors cadre (loi n(λ)) |

**Les conventions de la leçon** :
- **ν** pour la fréquence de la lumière (cadre PC, SM ; 2021 N), avec la ligne de `lambda-nu` : « la fréquence, notée
  *N* pour les ondes mécaniques, se note *ν* (nu) pour la lumière » ; **c** dans le vide, **v** dans un milieu (cadre,
  sujets) ; **λ₀** dans le vide, **λ** dans un milieu (2021 N : λ_0j, λ_j ; 2010 R : λₒ) ; **n**, **θ**, **a**, **D**,
  **L**, **d** (fil). λ = v·T, « m·s⁻¹ », le mot « célérité » : ceux des leçons précédentes.
- **c = 3,00·10⁸ m·s⁻¹** dans le vide ; les sujets écrivent « c = 3·10⁸ m.s⁻¹ » « dans le vide ou dans l'air » (2025 R,
  2023 R) : la leçon dit que l'air se comporte presque comme le vide, n ≈ 1 (2025 R : « n_a = 1 »).
- **θ est le demi-angle**, de l'axe au bord de la tache centrale, comme sur les figures de 2021 N, 2012 R, 2023 R,
  2025 R (« l'angle entre les deux est marqué θ »).
- **Chaque mot a sa fiche à son premier emploi** (B10) : diffraction (`onde`, reprise de la fiche d'`ondes-periodiques`),
  célérité de la lumière c (`vide-pari`), monochromatique (`lambda-nu`), spectre visible (`spectre`), écart angulaire
  (`theta`), indice de réfraction (`indice`), milieu dispersif (`dispersion`, reprise), polychromatique (`newton-pari`),
  électromagnétique (fiche seule, §1.3).
- **La tournure du sujet là où le sujet est cité** : « l'aspect de la lumière mis en évidence » (2025 R) dans `bac2` ;
  « la nature de la lumière mise en évidence » (2012 R) dans le gabarit 1 ; « tache centrale » (la leçon), « frange
  centrale » (2012 R, cité tel quel).
- Unités : « m.s⁻¹ » dans les citations, « m·s⁻¹ » ailleurs (décision commune, `ondes-progressives.md` §10 point 8) ;
  nm, mm, cm écrits, toujours convertis en m dans les lignes de calcul.
- Formules à 390 px : θ = λ/a, n = c/v, λ = c/ν, λ = λ₀/n sur une rangée ; L = 2λD/a en fraction.

### 3.4 Les scènes : copiées, étendues

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `corde`, jeu `corde` | `ondes-periodiques-scenes-a.js` (copié dans `lumiere-scenes-a.js`) | **étendu** | `x0` (abscisse de l'interface air/verre), `v2` (rapport des célérités, 1/n), `films` (deux films, point A dans l'air, B dans le verre, doubles flèches « T » de `tfl`), `lam2` (cote λ dans le verre) ; légende « longueur d'onde agrandie, temps ralenti : ni l'une ni l'autre à l'échelle » ; l'élongation est « l'onde lumineuse » du modèle, sans dire ce qui vibre |
| `corde`, jeu `cloche` | `ondes-progressives-scenes-a.js` (jeu `cloche`) | **étendu** | `oeil` (0/1 : un œil dehors, des rayons du cadran vers l'œil) ; `vu` (le cadran reste à l'encre pleine quand `air` → 0) |
| `corde`, jeu `banc` (**nouveau jeu**) | adapté du jeu `ultrasons` (`ondes-periodiques-scenes-b.js` : émetteur, plaque à fente, récepteur, banc) ; géométrie, constantes et deux échelles reprises de `web/src/lib/scene2d/diffraction-modele.ts` et de `spec-scene-diffraction.md` §5 (autre moteur : la géométrie se reprend, pas le code) | **à confirmer (§10 point 1)** | laser, fente ou fil ou disque (`obj`), écran et règle graduée au demi-centimètre ; `lam`, `a`, `D`, `ray` (0 → 1 l'éventail), `fant` (éventail précédent en fantôme), `th` (arc de θ et valeur), `Lc` (crochet de L et valeur), `face` (vue de face de l'écran), `ctl` (`'a'`), `tri` (mode triangle du `sav-test`), `place` (0 → 1 : les éléments du montage se posent), `vign` (vignette figée de la cuve) ; variantes `bac21n` (figure 2 de 2021 N redessinée) et `bac25r` (figure de 2025 R, sans perspective) |
| `corde`, jeu `prisme` (**nouveau jeu**) | aucune scène pilote ; la figure fixe `media/dispersion-prisme.svg` de l'ancienne leçon donne la disposition | **à confirmer (§10 point 1)** | un prisme, un faisceau incident, un écran ; `src` (`'blanc'`, `'rouge'`), `ray` (0 → 1 les rayons émergents), `p2` (un écran percé et un second prisme, Newton), `ecr` (le spectre sur l'écran, rouge et violet nommés), `axe` (seul : une bande de 300 à 900 nm graduée tous les 100 nm, `spectre`) ; variante `bac21n` (figure 1 de 2021 N). Les angles suivent n(λ) en interne, jamais affichés ; aucune couleur peinte (§10 point 7) |
| `droite` | `dipole-rc-scenes-c.js` (copiée) | **adaptée** | jeux `verif` (θ en fonction de 1/a, cinq points, la droite, le triangle de la pente) et `bac21n` (figure 3 de 2021 N : L en cm de 0 à 2,4, D en cm, graduations 50, 100, 150 ; §9.3 point 4) |
| `quiz`, `end` | `ondes-periodiques-scenes-c.js` | **telles quelles** | contenus seulement |

**Si les jeux nouveaux sont refusés** : `banc` devient le jeu `ultrasons` à peine renommé (laser à la place de
l'émetteur, écran à la place de l'arc), sans vue de face ni règle : `ecran-pari` garde son éventail immobile, mais
`cheveu-pari` et `arago-pari` perdent leur image (la figure de diffraction vue de face) et passent en questions sur
une figure fixe ; `prisme` devient une figure fixe à calques révélés (copie de la coquille de `schema`,
`meiose-scenes-c.js`), au prix d'une révélation sans mouvement pour `prisme-pari` et `newton-pari`.

---

## 4. Les étapes (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** ; ce qui n'apparaît qu'**après** ; les options (✓ juste ;
✗ leurre → conception du §6). **Options nues**, même forme et longueur voisine (A5) ; la raison va dans `fb`,
l'indice ou `apres`. Toutes les étapes : PC, SM-A, SM-B, SVT.

**L'ordre des options des paris** (le moteur ne mélange pas un pari, `noyau.js` l. 163-164) :

| Pari | `fente` | `vide` | `bleu` | `ecran` | `arago` | `cheveu` | `nu` | `prisme` | `newton` |
|---|---|---|---|---|---|---|---|---|---|
| place de ✓ | 3 | 2 | 1 | 3 | 2 | 1 | 2 | 3 | 1 |

Trois fois chaque rang, jamais trois fois de suite. Options rangées par grandeur (`fente`, `bleu`) : la juste à une
extrémité.

### Partie 0 · Ce qu'il faut savoir (scène `corde`, jeu `banc`, `tri:1`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis : radians, petits angles) | « Ce qu'il faut savoir » ; « Un petit angle » / « θ = 0,010 rad · D = 2,0 m » ; un axe, un rayon incliné de θ, l'écran. Texte : « Pour un petit angle en radians, tan θ ≈ θ. Le rayon touche l'écran à une distance de l'axe égale à D·tan θ. » | le segment, « 2,0 cm » ; `apres` : « D·θ = 2,0 × 0,010 = 0,020 m. Calculatrice en radians. » | « Distance à l'axe = ? » ✓ 2,0 cm · ✗ 0,035 cm (bible : θ en degrés, calculatrice en mode degrés) · ✗ 200 m (+1, D/θ). Indice : « Multiplie D par θ ; vérifie le mode de la calculatrice. » |

### Partie 1 · L'énigme (scène `corde`, jeu `banc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `fente-pari` · P (1.1.3.2, 1.1.3.1 en germe) | « L'énigme » ; « Une fente qu'on referme » / « laser : λ = 600 nm · écran à 2,00 m » ; fente a = 1,0 mm, tache coté « 0,24 cm » ; mentions des deux échelles. Texte : « On referme la fente à 0,10 mm, dix fois moins. » | a → 0,100 mm ; l'éventail s'ouvre ; « L = 2,4 cm » ; `apres` : « La fente est dix fois plus fine, la tache dix fois plus large. Pourquoi, et pourquoi exactement dix ? C'est la question de la leçon. » | « La tache sera… » ✗ « dix fois plus étroite » (`figure-ombre-geometrique` A ; `diffraction-condition-taille`) · ✗ « aussi large » (+2 : la fente ne ferait que couper le faisceau) · ✓ « dix fois plus large ». fb ✗1 : « Tu prends la tache pour l'ombre de la fente. Regarde l'éventail : la lumière s'ouvre derrière la fente. » |

### Partie 2 · Une onde, mais laquelle

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `onde` · Q (1.1.3.1) · `banc` | « Une onde ? » / « a = 0,10 mm · λ = 600 nm » ; l'image de fin de l'énigme. Texte : « La fente vaut environ 167 λ. Dans la cuve, l'eau s'étalait derrière une ouverture étroite : c'était la [[diffraction\|diffraction]]. » | la vignette de la cuve à côté ; `apres` : « La lumière se diffracte : elle a un aspect ondulatoire. L'étalement grandit à mesure que a se rapproche de λ ; pour la lumière, un écran lointain rend visibles des angles de quelques millièmes de radian. » | « Ce qu'on voit sur l'écran est… » ✓ « de la diffraction » · ✗ « impossible ici, car a > λ » (+3, la condition de la cuve lue comme un seuil) · ✗ « l'ombre floue de la fente » (`figure-ombre-geometrique` B). Indice ✗ : « L'énigme a montré une tache dix fois plus large que la fente : une ombre peut-elle être plus large que l'objet de dix fois ? » |
| 4 `vide-pari` · P (1.1.3.1 ; annexe 3.2) · `cloche` `oeil:1` | « Une onde, mais laquelle » ; « Le réveil sous cloche » / sans valeur ; le réveil sonne sous la cloche, un œil dehors. Texte : « Rappel : quand on pompe l'air, on n'entend plus le réveil. On le regarde pendant le pompage. » | `air` 1 → 0 : les arcs de son disparaissent, le cadran reste net ; `apres` : « La lumière traverse le vide : ce n'est pas une onde mécanique. Dans le vide, sa [[c\|célérité]] est c = 3,00·10⁸ m·s⁻¹, quelle que soit la radiation ; dans l'air, presque la même. » | « Le réveil, on le voit… » ✗ « de moins en moins bien » (`son-lumiere-memes-proprietes`) · ✓ « toujours aussi bien » · ✗ « plus du tout, une fois le vide fait » (`lumiere-onde-em-niee`, la lumière a besoin d'un support). fb ✗1 : « Tu appliques à la lumière ce qui vaut pour le son. Le son a besoin de l'air ; la lumière des étoiles nous arrive à travers le vide. » |

### Partie 3 · La longueur d'onde de la lumière

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `lambda-nu` · D puis Q (1.1.3.4, 1.1.3.5) · `banc` | « λ = c/ν » / « λ = 600 nm » ; le laser seul. Lignes : (1) λ = v·T = v/N (r : leçon précédente) ; (2) pour la lumière, la fréquence se note ν, et dans le vide v = c, d'où λ = c/ν (r : `vide-pari`). | `apres.tex` : ν = c/λ ; « 3,00·10⁸ / 6,00·10⁻⁷ = 5,0·10¹⁴ Hz. Un laser émet une seule radiation, de fréquence ν bien définie : sa lumière est [[mono\|monochromatique]]. » | « ν = ? » ✓ 5,0·10¹⁴ Hz · ✗ 1,8·10² Hz (`OND-CALC-1` de la leçon précédente, c·λ) · ✗ 5,0·10⁵ Hz (+4, nm non convertis). Indice ✗ : « Convertis λ en mètres, puis divise c par λ. » |
| 6 `spectre` · Q (1.1.3.6) · `prisme` `axe:1` | « Le spectre visible » / sans valeur ; une bande graduée de 300 à 900 nm, sans couleur ni borne. Texte : « Chaque radiation visible a sa longueur d'onde dans le vide λ₀, du violet au rouge. » | les bornes posées, « violet », « rouge » nommés ; `apres` : « Le visible va d'environ 400 nm (violet) à 800 nm (rouge), dans le vide. En deçà, l'ultraviolet ; au-delà, l'infrarouge. » | « Les limites du visible, dans le vide : » ✓ « 400 nm et 800 nm » · ✗ « 400 µm et 800 µm » (+4, la forme de 2023 R, D) · ✗ « 0,4 nm et 0,8 nm » (+4, la forme de 2025 R, C). Indice : « 600 nm est visible : il est entre les deux bornes. » |

### Partie 4 · L'éventail derrière la fente (scène `corde`, jeu `banc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `theta` · D puis Q (1.1.3.12) | « L'écart angulaire » / « a = 0,10 mm · λ = 600 nm » ; l'éventail de l'énigme, sans arc. Lignes : (1) l'[[theta\|écart angulaire]] θ est l'angle entre l'axe et le bord de la tache centrale (r : la figure) ; (2) θ = λ/a, θ en radians, λ et a dans la même unité (r : cadre). | l'arc, « θ = 6,0·10⁻³ rad » ; `apres` : « 6,00·10⁻⁷ / 1,0·10⁻⁴ = 6,0·10⁻³ rad. a au dénominateur : fente dix fois plus fine, angle dix fois plus grand. » | « θ = ? » ✓ 6,0·10⁻³ rad · ✗ 1,7·10² rad (`diffraction-formule-theta`, a/λ) · ✗ 6,0·10³ rad (`diffraction-formule-theta`, nm et mm non convertis). Indice ✗ : « Écris λ et a en mètres avant de diviser. » |
| 8 `bleu-pari` · P (1.1.3.12, 1.1.3.2) | « Une autre lumière » / « a = 0,10 mm · D = 2,00 m » ; l'éventail du laser de 600 nm en fantôme, « L = 2,4 cm ». Texte : « Même fente, même écran. On prend un laser bleu, λ = 450 nm. » | l'éventail plus fermé, « L = 1,8 cm » ; `apres` : « λ au numérateur : une lumière de plus petite longueur d'onde s'ouvre moins. » | « La tache sera… » ✓ « plus étroite » · ✗ « aussi large » (`diffraction-formule-theta`, θ ne dépendrait que de a) · ✗ « plus large » (`diffraction-formule-theta`, « une λ courte passe mieux », POL-14 B) |
| 9 `ecran-pari` · P (1.1.3.12) | entièrement rédigée au §5.1 | | |
| 10 `L-formule` · D puis Q (1.1.3.12, 1.1.3.3) | entièrement rédigée au §5.3 | | |
| 11 `glisse-a` · M (1.1.3.2) · `ctl:'a'` | curseur a ∈ {1,000 ; 0,300 ; 0,200 ; 0,100 ; 0,060} mm, λ = 600 nm, D = 2,00 m ; lecture « L = … · a·L = … » ; `need` : trois positions. Texte : « Change la fente et lis la tache. » | `fort` : « a·L reste à 0,240 mm·cm : L est inversement proportionnelle à a. Une porte de 80 cm donnerait une tache de 3 µm, invisible. » | (manipulation) |

### Partie 5 · Un obstacle (scène `corde`, jeu `banc`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `arago-pari` · P (1.1.3.2) · histoire [S] · `face:1` | « Un disque opaque » ; « Paris, 1818-1819 » / sans valeur ; vue de face : l'ombre d'un petit disque, centre caché. Texte : « Poisson calcule que la théorie ondulatoire de Fresnel prédit quelque chose d'étrange au centre de l'ombre d'un disque. Il croit la réfuter. Arago fait l'expérience. » | le point brillant au centre ; `apres` : « Au centre de l'ombre, Arago voit un point brillant : la lumière contourne aussi un obstacle. Fresnel gagne le concours de l'Académie. » | « Au centre de l'ombre, Arago voit… » ✗ « du noir, comme ailleurs » (`figure-ombre-geometrique` C) · ✓ « un point brillant » · ✗ « une ombre plus noire » (+5, « le bord concentre l'ombre ») |
| 13 `cheveu-pari` · P (1.1.3.2, 1.1.3.3) | « Un cheveu » / « d = 0,080 mm · λ = 600 nm · D = 2,00 m » ; la fente retirée, un fil vertical à sa place ; l'écran vide. Texte : « On remplace la fente par un cheveu de même ordre de largeur. » | la figure ; « L = 3,0 cm » ; `apres` : « Un fil de diamètre d donne la même figure qu'une fente de largeur a = d : θ = λ/d. C'est ainsi qu'on mesure un cheveu à la règle (2021 N, 2012 R). » | « Sur l'écran, on verra… » ✓ « une tache centrale large, et d'autres » · ✗ « l'ombre fine du cheveu » (`figure-ombre-geometrique` C) · ✗ « un écran éclairé partout pareil » (+5, l'obstacle trop fin serait ignoré) |

### Partie 6 · Mesurer (scènes `corde` jeu `banc`, `droite` jeu `verif`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `montage` · Q (1.1.3.11) · `banc` `place` | « Le montage » ; « Au laboratoire » / sans valeur ; un laser, une fente sur support, un écran, une règle, à côté du banc. Texte : « On veut mettre la diffraction en évidence et mesurer L. Ne dirige jamais le faisceau vers un œil. » | `place` : laser, fente, écran à 2 m, perpendiculaire à l'axe ; fente verticale, taches alignées horizontalement ; `apres` : « Laser, fente, écran loin derrière. La figure s'étale perpendiculairement à la fente (2021 N : fente horizontale, taches verticales). » | « Pour lire L à la règle, l'écran se place… » ✓ « à 1 ou 2 m derrière la fente » · ✗ « contre la fente » (+6 : D ≈ 0, tache de la taille de la fente) · ✗ « n'importe où : L ne dépend pas de D » (`diffraction-formule-theta`, L et θ confondues). Indice ✗ : « L = 2Dθ : que vaut L quand D est presque nulle ? » |
| 15 `droite` · Q (1.1.3.13, 1.1.3.3) · `droite` `verif` | « Vérifier θ = λ/a » / « λ = 600 nm · D = 2,00 m » ; un tableau de cinq fentes et cinq L mesurées ; les points θ = L/(2D) en fonction de 1/a, alignés, la droite par l'origine tracée. | le triangle de la pente ; `apres` : « Les points sont alignés sur une droite qui passe par l'origine : θ est proportionnel à 1/a, la relation θ = λ/a est vérifiée ; la pente est λ. » | « La pente vaut… » ✓ 6,0·10⁻⁷ m · ✗ 1,2·10⁻⁶ m (bible, piège de copie : θ = L/D, la tache entière) · ✗ 1,7·10⁶ m⁻¹ (+1, pente inversée). Indice ✗ : « θ va de l'axe au bord : la demi-largeur L/2. » |
| 16 `rappel` · V (pause, A8) · `banc` | texte : « Mi-parcours : une pause, puis un rappel. » « Rappel » / « a = 0,060 mm · λ = 600 nm · D = 1,50 m » ; écran vide. L'étape joint θ = λ/a (partie 4) et la demi-largeur (partie 4). | la tache, « L = 3,0 cm » | « L = ? » ✓ 3,0 cm · ✗ 1,5 cm (bible, piège de copie : demi-largeur) · ✗ 3,0·10² m (`diffraction-formule-theta`, a/λ) |

### Partie 7 · Dans le verre (scène `corde`, jeu `corde`, `x0`, `v2`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `indice` · Q (1.1.3.9) | « Dans l'eau » / « v = 2,25·10⁸ m·s⁻¹ » ; un faisceau qui entre dans une cuve d'eau. Texte : « Dans un milieu transparent, la lumière va moins vite que dans le vide. L'[[indice\|indice de réfraction]] du milieu est n = c/v. » | `apres` : « 3,00·10⁸ / 2,25·10⁸ = 1,33. Comme v < c, n > 1 dans tout milieu matériel ; n = 1 dans le vide. Au bac, « la vitesse de la lumière est plus grande dans les fibres optiques en verre que dans le vide » est fausse (2025 R, Q1, B). » | « n = ? » ✓ 1,33 · ✗ 0,75 (`indice-vitesse-erronee`, v/c, n < 1) · ✗ 7,5·10⁷ (+7, c − v). Indice ✗ : « Un indice est un rapport, sans unité, et il est plus grand que 1. » |
| 18 `nu-pari` · P (1.1.3.7) | entièrement rédigée au §5.2 | | |
| 19 `lambda-milieu` · D puis Q (1.1.3.7, 1.1.3.4) | « La longueur d'onde dans l'eau » / « λ₀ = 650 nm · n = 1,33 » ; la photo du train d'onde de part et d'autre de l'interface, cote λ₀ seule. Lignes : (1) λ = v/ν (r : leçon précédente) ; (2) v = c/n et ν inchangée (r : `indice`, `nu-pari`). | la cote dans l'eau, « 489 nm » ; `apres.tex` : λ = λ₀/n ; « 650/1,33 = 489 nm. La radiation reste la même : elle est caractérisée par sa fréquence (2023 R, Q1, C). Sa couleur se repère par λ₀, dans le vide. » | « Dans l'eau, λ = ? » ✓ 489 nm · ✗ 865 nm (`lambda-nu-changement-milieu`, n·λ₀) · ✗ 650 nm (`lambda-nu-changement-milieu`, λ inchangée). Indice ✗ : « ν ne change pas, v diminue : λ = v/ν augmente-t-elle ou diminue-t-elle ? » |
| 20 `dispersion` · Q (1.1.3.8) · `corde` (deux trains, l'un sous l'autre) | « Deux radiations, un verre » / « rouge : n = 1,51 · violet : n = 1,53 » ; deux trains d'onde, rouge et violet nommés, entrant dans le même verre. Texte : « Rappel : un milieu est [[dispersif\|dispersif]] si la célérité de l'onde y dépend de sa fréquence. » | `apres` : « v_rouge = 1,99·10⁸, v_violet = 1,96·10⁸ m·s⁻¹ : le verre est dispersif. Les milieux transparents le sont plus ou moins ; le vide ne l'est pas, toutes les radiations y vont à c. » | « On en conclut que… » ✓ « le verre est dispersif » · ✗ « le verre atténue le violet » (`OND-DISP-2` de la leçon précédente) · ✗ « v est la même pour les deux » (`dispersion-prisme`, n indépendant de la couleur). Indice ✗ : « Calcule v = c/n pour chaque radiation. » |

### Partie 8 · Le prisme (scène `corde`, jeu `prisme`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `prisme-pari` · P (1.1.3.8) | « Le prisme » ; « La lumière du Soleil » / sans valeur ; un prisme de ce verre, un faisceau de lumière blanche, l'écran vide. Texte : « La lumière blanche contient toutes les radiations visibles. Dans le verre, chacune a son indice. » | les rayons s'écartent ; sur l'écran, un spectre, violet le plus dévié ; `apres` : « Chaque radiation est déviée selon son indice : le violet, d'indice le plus grand, l'est le plus. Le prisme met en évidence la dispersion de la lumière. » | « Sur l'écran, on verra… » ✗ « une tache blanche, déviée » (`dispersion-prisme`, n indépendant de la couleur) · ✗ « une tache blanche, non déviée » (+8, le prisme laisserait passer droit) · ✓ « des couleurs étalées » |
| 22 `newton-pari` · P (1.1.3.5) · histoire [S] · `p2:1` | « Un second prisme » ; « Newton, vers 1670 » / sans valeur ; le spectre, un écran percé qui ne laisse passer que le rouge, un second prisme. Texte : « Newton isole le rouge du spectre et l'envoie sur un second prisme. » | le rouge est dévié, reste rouge, ne s'étale pas ; `apres` : « Le prisme ne crée pas les couleurs : il sépare celles que contient la lumière blanche. Une lumière faite de plusieurs radiations est [[poly\|polychromatique]] ; une seule, monochromatique. » | « Du second prisme sort… » ✓ « du rouge seul, dévié » · ✗ « un nouveau spectre » (`dispersion-prisme`, le prisme créerait les couleurs) · ✗ « de la lumière blanche » (+8) |
| 23 `indice-nu` · Q (1.1.3.10, 1.1.3.4) | « Une fréquence donnée » / « ν = 5,0·10¹⁴ Hz · dans le verre : λ = 400 nm » ; le train dans le verre. Texte : « Détermine l'indice du verre pour cette radiation. » | `apres.tex` : v = λ·ν, n = c/v ; « 4,00·10⁻⁷ × 5,0·10¹⁴ = 2,0·10⁸ m·s⁻¹ ; n = 1,5 pour cette fréquence. Pour une autre, n serait un peu différent. » | « n = ? » ✓ 1,5 · ✗ 0,67 (`indice-vitesse-erronee`, v/c) · ✗ 2,0·10⁸ (+9, v donnée pour n). Indice ✗ : « Calcule d'abord v dans le verre : v = λ·ν. » |

### Partie 9 · Retour à l'énigme

24 `retour` · `banc` (les deux réglages de l'énigme côte à côte, arcs de θ cotés 6,0·10⁻⁴ et 6,0·10⁻³ rad) · texte
du §2, sans action.

### Partie 10 · Au bac (voir §7 ; scènes `droite` jeu `bac21n`, `banc` jeux `bac21n` et `bac25r`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `bac` · Q (1.1.3.3, 1.1.3.12) · `droite` `bac21n` | « Au bac » ; « Sujet 2021 N, Ex. II » / « a = 0,06 mm » ; la figure 3 redessinée ; énoncé de 3) et questions 3.1 et 3.2 cités. | `apres` : « L = (2λ/a)·D : la droite passe par l'origine, sa pente vaut 2λ/a. » | « Pour 3.2, premier geste ? » ✓ « égaler la pente à 2λ/a » · ✗ « égaler la pente à λ/a » (bible, piège de copie : demi-largeur) · ✗ « lire L pour un D et poser λ = L/D » (`figure-ombre-geometrique` B, la pente confondue avec un angle) |
| 26 `bac-ed` · D commenté (1.1.3.5, 1.1.3.4, 1.1.3.8, 1.1.3.12, 1.1.3.2) | lignes du §7.1 ; barème cité | | (sans action) |
| 27 `bac2-L` · D puis Q (1.1.3.12) · `banc` `bac25r` | « Sujet 2025 R, Ex. 2 » / « L = 2,4 cm » ; la figure redessinée ; Q1 et 2-1 avec leurs réponses en lignes données (D ; diffraction, aspect ondulatoire) ; 2-2 citée. | `apres.tex` : tan θ = (L/2)/D ≈ θ = λ_a/a, d'où L = 2λ_aD/a | « Première ligne de 2-2 : tan θ = … » ✓ « L/(2D) » · ✗ « L/D » (bible, piège de copie) · ✗ « D/L » (+1). |
| 28 `bac2-n` · Q (1.1.3.7, 1.1.3.10) | 3 et 3-1 cités ; L = 2,4 cm, L' = 1,8 cm affichés. Ligne donnée : dans le liquide, λ_L = λ_a/n_L, d'où L' = 2λ_aD/(n_L·a). | `apres` : « L/L' = n_L = 2,4/1,8 = 1,33. » | « n_L = ? » ✓ « L/L' » · ✗ « L'/L » (`indice-vitesse-erronee`, n < 1) · ✗ « L − L' » (+7) |
| 29 `bac2-v` · Q (1.1.3.9) | 3-2 citée ; n_L = 1,33. | `apres` : « v_L = c/n_L = 3·10⁸/1,33 = 2,25·10⁸ m.s⁻¹. » | « v_L = ? » ✓ 2,25·10⁸ m·s⁻¹ · ✗ 4,0·10⁸ m·s⁻¹ (`indice-vitesse-erronee`, n·c) · ✗ 3,0·10⁸ m·s⁻¹ (`indice-vitesse-erronee`, v identique partout) |

### Partie 11 · Bilan (scènes `quiz`, `end`) : trois copies, dont une juste

| Clé | Avant | Options |
|---|---|---|
| 30 `q1` · V (1.1.3.8) | « Copie : “Le rouge est le plus dévié par le prisme, car sa longueur d'onde est la plus grande.” Cette copie a-t-elle une erreur ? » | ✓ « oui : le violet, d'indice plus grand, est le plus dévié » · ✗ « aucune : grande λ, grande déviation » (bible : « le rouge est le plus dévié ») · ✗ « oui : toutes les radiations sont déviées pareil » (`dispersion-prisme`) |
| 31 `q2` · V (1.1.3.7) · 2025 R, Q1-D | « Sujet 2025 R, Ex. 2 : « La fréquence d'une lumière monochromatique ne dépend pas du milieu de propagation. » Copie : “Vraie : seule λ change d'un milieu à l'autre.” Cette copie a-t-elle une erreur ? » | ✓ « aucune : ν ne change pas » · ✗ « oui : ν diminue avec v » (`lambda-nu-changement-milieu`) · ✗ « oui : λ ne change pas non plus » (`lambda-nu-changement-milieu`) |
| 32 `q3` · V (1.1.3.12) | « Copie : “tan θ = L/D ≈ θ = λ/a, donc λ = aL/D.” Cette copie a-t-elle une erreur ? » | ✓ « oui : tan θ = L/(2D), λ = aL/(2D) » · ✗ « aucune » (bible, piège de copie) · ✗ « oui : θ = a/λ, donc λ = aD/L » (`diffraction-formule-theta`, a/λ) |
| 33 `fin` · `end` | six lignes : diffraction, aspect ondulatoire, θ = λ/a (rad, demi-angle) et L = 2λD/a, un fil comme une fente ; la lumière se propage dans le vide à c, λ = c/ν ; monochromatique, polychromatique, visible 400-800 nm ; n = c/v ≥ 1 ; ν inchangée, λ = λ₀/n ; milieux plus ou moins dispersifs, le prisme. Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles)

### 5.1 `ecran-pari` · pari central de la figure-clé (étape 9)

- **Scène** `corde`, jeu `banc`, `set: { lam: 600, a: 0.100, D: 1.00, ray: 1, th: 1, Lc: 1, fant: 0, face: 1, obj: 'fente' }`.
  Titre « L'écran recule » ; sous-titre « a = 0,10 mm · λ = 600 nm ». L'éventail à l'accent, l'arc de θ coté
  « θ = 6,0·10⁻³ rad » (vu à `theta`), l'écran à 1,00 m, crochet « L = 1,2 cm » ; une graduation du banc tous les
  0,10 m de 0 à 2,00 m ; la position 2,00 m marquée d'un trait discret, **sans valeur de L**.
- **Ce que l'élève a sous les yeux** : l'`apres` de `theta` (θ = λ/a, de l'axe au bord) et celui de `bleu-pari`
  (λ au numérateur). Rien n'a dit ce que fait D.
- **Texte** : « On recule l'écran de 1,00 m à 2,00 m. On ne touche ni au laser ni à la fente. » (La tache va
  grandir, et l'élève le sent : c'est ce qui nourrit le leurre « θ double ».)
- **Question** (`BET`, ✓ en 3) : « Quand l'écran est à 2,00 m, l'angle θ… »
  1. « double » · fb : « Tu regardes la tache, qui double en effet. L'angle, lui, est fixé à la fente : θ = λ/a, et
     ni λ ni a n'ont bougé. »
  2. « est divisé par deux » · fb : « Tu penses que l'éventail se referme quand l'écran s'éloigne. Les deux bords
     partent de la fente en ligne droite : leur angle ne dépend pas de l'endroit où on les arrête. »
  3. « ne change pas » · fb : « Oui : l'éventail est le même, l'écran l'intercepte plus loin. »
- **Révélation** : `seq` D : 1,00 → 2,00 (2 500 ms), l'éventail immobile, l'écran qui glisse dedans ; l'arc garde sa
  valeur ; puis le crochet passe à « L = 2,4 cm ».
- **Après** (`fort`) : « θ ne dépend que de λ et de a. Reculer l'écran agrandit la tache, pas l'angle : L est
  proportionnelle à D. »
- Conceptions : (1) `diffraction-formule-theta` (forme « θ dépend de D », POL-14 D, POL-21 D), leurre principal ;
  (2) +10. Revient dans `L-formule` (10), `montage` (14, leurre « L ne dépend pas de D », l'erreur inverse), `bac` (25 :
  la droite L = f(D)) et le gabarit 5.

### 5.2 `nu-pari` · pari central de la partie « Dans le verre » (étape 18)

- **Scène** `corde`, jeu `corde`, `set: { geste: 'sinus', T: 0.5, x0: 2.0, v2: 0.75, t: 1.5, photo: [1.5], films: ['A', 'B'], tfl: 0, ym: 0, regle: 0, lam: 0 }`
  (le train d'onde de la leçon précédente, x0 = 2,0 m, célérité multipliée par 1/n = 0,75 au-delà ; A à 1,0 m dans
  l'air, B à 3,0 m dans l'eau). Titre « Le rythme dans l'eau » ; sous-titre « n = 1,33 ». La photo figée, l'interface
  en trait discret, « air » et « eau » nommés ; le film de A (accent), le film de B **absent** ; la légende « longueur
  d'onde agrandie, temps ralenti : ni l'une ni l'autre à l'échelle ». **Aucune longueur d'onde cotée.**
- **Ce que l'élève a sous les yeux** : l'`apres` d'`indice` (v < c dans l'eau) et le souvenir de la leçon précédente
  (« le rythme vient de la source, la célérité vient du milieu », retour d'`ondes-periodiques`), que l'étape ne
  rappelle pas.
- **Texte** : « Dans l'eau, la lumière va moins vite que dans l'air. On filme un point A dans l'air et un point B dans
  l'eau. »
- **Question** (`BET`, ✓ en 2) : « Comparé au point A, le point B bat… »
  1. « plus lentement » · fb : « Tu penses que le rythme ralentit avec la célérité. Le rythme vient de la source : chaque
     point de l'eau est mis en mouvement à la cadence de la lumière qui arrive. »
  2. « au même rythme » · fb : « Oui : en passant dans l'eau, l'onde ralentit, mais sa fréquence ne change pas. »
  3. « plus vite » · fb : « Tu penses que l'eau, plus dense, accélère le battement. Rien dans l'eau ne bat de lui-même :
     B refait ce que fait la source, au même rythme. »
- **Révélation** : `seq` : le film de B se trace (2 000 ms), puis les doubles flèches « T » sous les deux films,
  égales ; puis les cotes de λ de part et d'autre de l'interface, sans valeur.
- **Après** (`fort`) : « La fréquence d'une radiation ne change pas quand elle passe d'un milieu transparent à un
  autre. »
- Conceptions : (1) `lambda-nu-changement-milieu` (forme « ν change »), leurre principal ; (3) +11. Revient dans
  `lambda-milieu` (19), `bac2-n` (28), `q2` (31) et le gabarit 7.

### 5.3 `L-formule` · la relation, deux lignes données et une choisie (étape 10)

- **Scène** `corde`, jeu `banc`, l'image de fin d'`ecran-pari` (D = 2,00 m, « L = 2,4 cm »), le triangle rectangle
  axe-bord surligné, son côté vertical coté « L/2 ». Titre « La largeur de la tache » ; sous-titre « a = 0,10 mm ·
  λ = 600 nm · D = 2,00 m ». **Aucune formule de L écrite.**
- **Ce que l'élève a sous les yeux** : l'`apres` d'`ecran-pari` (L proportionnelle à D, θ fixe) et le `sav-test`
  (tan θ ≈ θ).
- **`deriv`** : « (1) Dans le triangle, tan θ = (L/2)/D. » (r : θ va de l'axe au bord, la demi-largeur) ; « (2) Pour
  un petit angle en radians, tan θ ≈ θ = λ/a. » (r : `sav-test`, `theta`).
- **Question** (`Q`, ✓ en 1) : « Des lignes (1) et (2), L = … »
  1. « 2λD/a » · fb : « Oui : L/(2D) = λ/a, d'où L = 2λD/a. »
  2. « λD/a » · fb : « Tu as oublié que la ligne (1) parle de la demi-largeur. L/2 = λD/a, donc L est le double. » ·
     indice : « Que mesure le côté du triangle : L ou L/2 ? »
  3. « 2aD/λ » · fb : « Tu as écrit θ = a/λ. L'angle grandit quand la fente rétrécit : a est au dénominateur. » ·
     indice : « Fente plus fine, tache plus large : où doit être a ? »
- **Révélation** : l'étiquette « L = 2λD/a » se pose sur le crochet.
- **Après** : `apres.tex` : L = 2λD/a ; `apres.html` : « 2 × 6,00·10⁻⁷ × 2,00 / 1,0·10⁻⁴ = 2,4·10⁻² m = 2,4 cm, la
  tache de l'énigme. Au bac, cette expression s'établit : 2021 N 3.1, 2025 R 2-2. »
- Conceptions : (2) bible, piège de copie (L et L/2) ; (3) `diffraction-formule-theta` (a/λ). Revient dans `rappel`
  (16), `bac` (25), `bac2-L` (27), `q3` (32), gabarit 4.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/propagation-onde-lumineuse/items.yaml` (l. 4-35, huit conceptions) ; bible O3 l. 409-418 ;
ajoutées (+). **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|
| `lumiere-onde-em-niee` (support invisible, instantanée, onde mécanique) | items ; 2025 R Q1-A | `vide-pari` ; gabarit 1 |
| `son-lumiere-memes-proprietes` | items | **`vide-pari`** ; gabarit 1 |
| `indice-vitesse-erronee` (v ≥ c, n < 1, v = n·c, v identique partout) | items ; bible ; 2025 R Q1-B ; 2015 N (n = 0,63 proposé) | `indice`, `indice-nu`, `bac2-n`, `bac2-v` ; gabarits 2, 7 |
| `diffraction-condition-taille` (« plus grand, plus visible ») | items ; bible | `fente-pari` (leurre 1, forme commune avec l'ombre) ; gabarit 3 |
| `diffraction-formule-theta` (a/λ, unités, θ indépendant de λ, θ dépendant de D) | items ; bible (θ = a/λ) | `theta`, **`bleu-pari`**, **`ecran-pari`**, `L-formule`, `montage`, `rappel` ; gabarits 3, 4 |
| `lambda-nu-changement-milieu` (ν change, λ fixe, la couleur suit λ) | items ; bible | **`nu-pari`**, `lambda-milieu`, `q2` ; gabarits 1, 7 |
| `dispersion-prisme` (prisme sur lumière monochromatique, n indépendant de la couleur, rouge plus dévié) | items ; bible | **`prisme-pari`**, **`newton-pari`**, `dispersion`, `q1` ; gabarits 1, 7 |
| `figure-ombre-geometrique` (A : tache image de la fente ; B : largeur de l'objet plus un étalement ; C : un obstacle ne fait qu'une ombre) | items ; bible (« la tache est l'ombre de la fente ») | **`fente-pari`** (A), `onde` (B), **`arago-pari`** (C), **`cheveu-pari`** (C), `bac` (B) ; gabarits 4, 5 |
| θ en degrés dans la formule | bible | `sav-test` ; gabarit 3 |
| L et sa demi-largeur confondues dans tan θ = (L/2)/D | bible (piège de copie) | `L-formule`, `droite`, `rappel`, `bac`, `bac2-L`, `q3` ; gabarit 4 |
| « le rouge est le plus dévié » | bible | `q1` ; gabarit 1 |
| `OND-CALC-1`, `OND-DISP-2` | leçon précédente | `lambda-nu`, `dispersion` |
| +1 relation inversée (D/θ, 1/pente, L/D pour D/L) | ajoutée | `sav-test`, `droite`, `bac2-L` |
| +2 la fente ne ferait que couper le faisceau | ajoutée | `fente-pari` |
| +3 la condition a ≤ λ de la cuve lue comme un seuil : pas de diffraction si a > λ | ajoutée (tension entre `1.1.2.4` et ce chapitre ; 2012 R Q1) | `onde` |
| +4 unités non converties (nm, µm, mm) | ajoutée (bible O1, prérequis ; items POL-4 C) | `lambda-nu`, `spectre` |
| +5 un obstacle concentrerait l'ombre, ou serait ignoré | ajoutée | `arago-pari`, `cheveu-pari` |
| +6 l'écran contre la fente | ajoutée (1.1.3.11) | `montage` ; gabarit 6 |
| +7 différence au lieu d'un rapport (c − v, L − L') | ajoutée | `indice`, `bac2-n` |
| +8 le prisme ne ferait que dévier, ou rendrait du blanc | ajoutée | `prisme-pari`, `newton-pari` |
| +9 la célérité prise pour l'indice | ajoutée | `indice-nu` |
| +10 l'éventail se refermerait quand l'écran recule | ajoutée | `ecran-pari` |
| +11 un milieu plus dense accélérerait le battement | ajoutée | `nu-pari` |

**Un leurre principal par pari** (la liste B5) : `fente-pari` → `figure-ombre-geometrique` A ; `vide-pari` →
`son-lumiere-memes-proprietes` ; `bleu-pari` → `diffraction-formule-theta` (θ indépendant de λ) ; `ecran-pari` →
`diffraction-formule-theta` (θ dépendant de D) ; `arago-pari` → `figure-ombre-geometrique` C ; `cheveu-pari` →
`figure-ombre-geometrique` C (fil fin) ; `nu-pari` → `lambda-nu-changement-milieu` ; `prisme-pari` →
`dispersion-prisme` (n indépendant de la couleur) ; `newton-pari` → `dispersion-prisme` (le prisme créerait les
couleurs). Les huit conceptions d'`items.yaml` et les cinq pièges de la bible ont tous un leurre dans la leçon.

---

## 7. Au bac (B6)

| Sujet | Lignes | Rôle ici |
|---|---|---|
| 2021 N, Ex. II (vérifié) | `pc/propagation-onde-lumineuse.md` l. 8-74 | **exemple commenté** (`bac`, `bac-ed`) ; gabarits 4, 5, 7 (forme) |
| 2025 R, Ex. 2 (sas) | `_incoming/pc-spc-2025-r.md` l. 214-283 | **exemple complété** (`bac2-L`, `bac2-n`, `bac2-v`) ; `q2` ; gabarit 1 |
| 2023 R, Ex. 2 (sas) | `_incoming/pc-spc-2023-r.md` l. 198-286 | `spectre` (forme du leurre D) ; `lambda-milieu` (Q1-C) ; gabarits 1, 4 (λ_0R = L_R·λ_0j/L_j) |
| 2012 R, « Les ondes » (sas) | `_incoming/pc-2012-r.md` l. 1300-1406 | `cheveu-pari` (`apres`) ; gabarits 1, 4 |
| 2015 N, Ex. 2 Ondes (sas) | `_incoming/pc-2015-n.md` l. 1583-1659 | gabarit 7 (forme fibre, QCM de n) |
| 2010 R, Ex. 1 (sas) | `_incoming/pc-2010-r.md` l. 780-841 | gabarit 7 (forme fibre, Q1 seulement) |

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
(r : `bac`) ; 3.3) d = 2λD_i/L_i = 2 × 6·10⁻⁷ × 2/(3·10⁻²) = 8·10⁻⁵ m (r : `cheveu-pari`). Barème 0,25 + 0,5 + 0,5 +
0,25 + 0,5 + 0,5 + 0,5 = 3 cité. La valeur de la pente lue sur la figure 3 est **à confirmer sur le scan** (§9.3
point 4) : la ligne 3.2 l'écrit seulement quand c'est fait.

### 7.2 Le second exemple, que l'élève complète : 2025 R, Exercice 2 (2,5 points, barème imprimé)

Bac PC 2025, rattrapage (RS28F), **sas** (à promouvoir, §9.3). Citations (l. 226-265) : « Cet exercice vise à
déterminer l'indice de réfraction d'un liquide pour une lumière monochromatique. » ; Q1 (0,5), les quatre propositions
(§3.3) ; « 2-1. (0,5) Nommer le phénomène observé. Quel est alors l'aspect de la lumière mis en évidence ? » ;
« 2-2. (0,5) Montrer que l'expression de la largeur L est : L = 2.λ_a.D/a » ; « 3- On réalise l'expérience précédente dans
un liquide d'indice n_L en gardant la même distance D. On remarque que la largeur de la tâche centrale prend la valeur
L' = 1,8 cm. » [sic, « tâche »] ; « 3-1. (0,5) Vérifier que n_L ≃ 1,33. » ; « 3-2. (0,5) Déduire v_L la vitesse de
propagation de la lumière du laser dans ce liquide. »

**Lignes données** : Q1 → D ; 2-1 → diffraction, aspect ondulatoire. **Lignes choisies par l'élève** (B6, trois) :
tan θ = L/(2D) (`bac2-L`), n_L = L/L' (`bac2-n`), v_L = 2,25·10⁸ m·s⁻¹ (`bac2-v`).

---

## 8. Les exercices générés (`components/pilote/exercices/lumiere.js`), sept gabarits

Format de `exercices/modele.js` ; `tol.rel` 0,02 sur un calcul, lecture de pente à 5 %. **Niveaux du cadre** : R
(utilisation des ressources), E (application d'une solution expérimentale), P (résolution de problème) ; poids PC
50 / 15 / 35, SM 45 / 15 / 40, SVT 60 / 15 / 25 (`pc-pc.yaml` l. 44-72 ; `pc-sm.yaml` l. 73 ; `pc-svt.yaml` l. 75 ;
`examen.yaml` ne porte pas ces poids). Le gabarit 5 est classé E : 1.1.3.13 est mot pour mot la composante
« Exploiter les données expérimentales » (`pc-pc.yaml` l. 52).

| # | id | Filières | Niveau | Tirage et réponse | Capacités | Pièges |
|---|---|---|---|---|---|---|
| 1 | `lum-definitions` | PC, SM, SVT | R, 1 | QCM et vrai ou faux tirés, formes 2021 N 1), 2023 R Q1, 2025 R Q1, 2012 R Q2, 2025 R 2-1 : aspect ondulatoire, onde non mécanique, monochromatique, polychromatique, limites du visible, ν invariante, n ≥ 1, milieux dispersifs, le plus dévié | 1.1.3.1, 1.1.3.5, 1.1.3.6, 1.1.3.7, 1.1.3.8 | `lumiere-onde-em-niee`, `son-lumiere-memes-proprietes`, `lambda-nu-changement-milieu`, `dispersion-prisme`, `indice-vitesse-erronee`, +4 |
| 2 | `lum-relations` | PC, SM, SVT | R, 1 | λ₀ ∈ [400 ; 800] nm ou ν tirée ; n ∈ {1,33 ; 1,47 ; 1,50 ; 1,60 ; 2,42} : ν, λ₀, v = c/n, λ = λ₀/n, n = c/v | 1.1.3.4, 1.1.3.9, 1.1.3.7 | c·λ (`OND-CALC-1`) ; v/c (`indice-vitesse-erronee`) ; n·λ₀, λ inchangée (`lambda-nu-changement-milieu`) ; +4 |
| 3 | `lum-theta` | PC, SM, SVT | R, 2 | λ ∈ {450 ; 532 ; 600 ; 633 ; 650} nm, a ∈ {0,040 … 0,300} mm : θ ; comparer deux lasers ou deux fentes (plus grand, plus petit, égal) ; unité de θ | 1.1.3.12, 1.1.3.2 | a/λ, unités, degrés, θ indépendant de λ (`diffraction-formule-theta`) ; `diffraction-condition-taille` |
| 4 | `lum-tache` | PC, SM, SVT | **P, 3** | établir L = 2λD/a (ligne à choisir), puis une inconnue parmi λ, a, D, d (fil, forme 2021 N 3.3, 2012 R Q4), ou λ₂ par rapport de deux taches (forme 2023 R Q3) ; une fois sur trois, « fente horizontale » ou « verticale » : direction des taches | 1.1.3.12, 1.1.3.3, 1.1.3.2 | L/2 et L (bible) ; a/λ ; `figure-ombre-geometrique` (B, C) |
| 5 | `lum-droite` | PC, SM, SVT | **E, 2** | **document** : L = f(D) (forme 2021 N), L = f(1/a) ou θ = f(1/a), points tirés avec un bruit de lecture ; la relation est-elle vérifiée ? ; λ par la pente | 1.1.3.13, 1.1.3.3 | pente prise pour λ ou λ/a (demi-largeur) ; droite qui ne passerait pas par l'origine (`figure-ombre-geometrique` B) ; +1 |
| 6 | `lum-montage` | PC, SM, SVT | **E, 2** | choisir les éléments (laser, fente ou fil, écran, règle ; un intrus : lentille, prisme, récepteur à ultrasons) et leur ordre ; où placer l'écran ; direction des taches selon la fente ; la consigne de sécurité | 1.1.3.11 | +6 ; L et θ confondus (`diffraction-formule-theta`) |
| 7 | `lum-milieu` | PC, SM, SVT | **P, 3** | trois formes : prisme et deux radiations (forme 2021 N 2) : ν, v, propriété du prisme ; diffraction dans un liquide (forme 2025 R 3) : n = L/L', v ; fibre (formes 2010 R Q1, 2015 N) : τ lu (rappel en une ligne : la mesure du retard, leçon `ondes-progressives`), v = ℓ/τ, n, λ dans la fibre | 1.1.3.4, 1.1.3.7, 1.1.3.8, 1.1.3.9, 1.1.3.10 | v/c, n·c (`indice-vitesse-erronee`) ; `lambda-nu-changement-milieu` ; L'/L ; +7 |

**Poids de tirage** (R = 1, 2, 3 ; E = 5, 6 ; P = 4, 7) :

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | R / E / P |
|---|---|---|---|---|---|---|---|---|
| PC | 15 | 20 | 15 | 18 | 8 | 7 | 17 | 50 / 15 / 35 |
| SM-A, SM-B | 13 | 17 | 15 | 20 | 8 | 7 | 20 | 45 / 15 / 40 |
| SVT | 18 | 22 | 20 | 13 | 8 | 7 | 12 | 60 / 15 / 25 |

**Couverture (B7)** : 1.1.3.1 (1), 1.1.3.2 (3, 4), 1.1.3.3 (4, 5), 1.1.3.4 (2, 7), 1.1.3.5 (1), 1.1.3.6 (1), 1.1.3.7
(1, 2, 7), 1.1.3.8 (1, 7), 1.1.3.9 (2, 7), 1.1.3.10 (7), 1.1.3.11 (6), 1.1.3.12 (3, 4), 1.1.3.13 (5). Aucun gabarit ne
tire Descartes, n(λ), le photon, les interférences. Le gabarit 7, forme fibre, emploie 1.1.1.5 (`ondes-progressives`,
en ligne) : exception assumée, comme `per-film` d'`ondes-periodiques`. **Renvois de `fin`** : définitions → 1 ;
λ = c/ν, n = c/v, λ = λ₀/n → 2 ; θ → 3 ; tache, fil → 4 ; droite → 5 ; montage → 6 ; milieu, prisme → 7.

---

## 9. Données, histoire, sujets et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

`sav-test` : 2,0 × 0,010 = 0,020 m ; mode degrés : 2,0 × tan(0,010°) = 2,0 × 1,745·10⁻⁴ = 3,5·10⁻⁴ m = 0,035 cm ;
2,0/0,010 = 200 m. `fente-pari` (λ = 600 nm, D = 2,00 m) : 2 × 6,00·10⁻⁷ × 2,00 = 2,40·10⁻⁶ ; /1,0·10⁻³ = 2,4·10⁻³ m ;
/1,0·10⁻⁴ = 2,4·10⁻² m. `onde` : 1,0·10⁻⁴/6,00·10⁻⁷ = 166,7. `lambda-nu` : 3,00·10⁸/6,00·10⁻⁷ = 5,0·10¹⁴ ; leurres
3,00·10⁸ × 6,00·10⁻⁷ = 180 ; 3,00·10⁸/600 = 5,0·10⁵. `theta` : 6,0·10⁻³ ; leurres 1/6,0·10⁻³ = 167 ; 600/0,10 = 6 000.
`bleu-pari` : 2 × 4,50·10⁻⁷ × 2,00/1,0·10⁻⁴ = 1,8·10⁻² m. `ecran-pari` : D = 1,00 m, L = 1,2 cm ; 2,00 m, 2,4 cm ;
θ = 6,0·10⁻³ aux deux. `L-formule` : leurres λD/a = 1,2 cm ; 2aD/λ = 2 × 1,0·10⁻⁴ × 2,00/6,00·10⁻⁷ = 667 m.
`glisse-a` : table de `spec-scene-diffraction.md` §5.2, a·L = 0,240 mm·cm aux sept fentes. `cheveu-pari` :
2,40·10⁻⁶/8,0·10⁻⁵ = 3,0·10⁻² m. `droite` (D = 2,00 m) : a = 0,060 ; 0,080 ; 0,100 ; 0,150 ; 0,200 mm → 1/a = 16 667 ;
12 500 ; 10 000 ; 6 667 ; 5 000 m⁻¹, θ = 1,0·10⁻² ; 7,5·10⁻³ ; 6,0·10⁻³ ; 4,0·10⁻³ ; 3,0·10⁻³ rad ; pente 6,0·10⁻⁷ m ;
leurres 1,2·10⁻⁶ (θ = L/D) et 1/6,0·10⁻⁷ = 1,7·10⁶. `rappel` : 2 × 6,00·10⁻⁷ × 1,50/6,0·10⁻⁵ = 3,0·10⁻² m ; 1,5 cm ;
2 × 6,0·10⁻⁵ × 1,50/6,00·10⁻⁷ = 300 m. `indice` : 3,00/2,25 = 1,33 ; 0,75 ; 7,5·10⁷. `nu-pari` (modèle) : 1/n = 0,75.
`lambda-milieu` : 650/1,33 = 488,7 → 489 ; 650 × 1,33 = 864,5 → 865. `dispersion` : 3,00/1,51 = 1,987 → 1,99 ;
3,00/1,53 = 1,961 → 1,96. `indice-nu` : 4,00·10⁻⁷ × 5,0·10¹⁴ = 2,0·10⁸ ; 3,00/2,0 = 1,5 ; leurre 0,67. Bac 2021 N :
3·10⁸/589·10⁻⁹ = 5,093·10¹⁴ ; 355·10⁻⁹ × 5,093·10¹⁴ = 1,808·10⁸ ; 474·10⁻⁹ × 3,91·10¹⁴ = 1,853·10⁸ ; d = 2,4·10⁻⁶/
3·10⁻² = 8,0·10⁻⁵ m ; pente attendue 2 × 6·10⁻⁷/6·10⁻⁵ = 2,0·10⁻². 2025 R : 2,4/1,8 = 1,333 ; 3·10⁸/1,333 = 2,25·10⁸ ;
leurres 1,8/2,4 = 0,75 ; 3·10⁸ × 1,333 = 4,0·10⁸. **Aucun leurre ne coïncide avec la réponse de son étape.** 2,4 cm
revient (énigme, `ecran-pari`, `L-formule`) : c'est voulu, la même tache.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `arago-pari` (pari) | Concours de l'Académie des sciences lancé en 1818 ; Poisson, au jury, tire de la théorie ondulatoire de Fresnel un point brillant au centre de l'ombre d'un disque, pour la réfuter ; Arago fait l'expérience (disque métallique de 2 mm collé à la cire sur une plaque de verre) et voit le point, en 1819 | [Wikipédia, *Arago spot*](https://en.wikipedia.org/wiki/Arago_spot) (lu le 2026-12-12) ; bible O3 l. 436-439 le marque [V] | [S] : les mémoires de Fresnel et d'Arago non lus |
| 2. `newton-pari` (pari) | Newton : la couleur d'un rayon correspond à son « degré de réfrangibilité », qu'une réfraction de plus ne change pas (*experimentum crucis*) ; expériences rapportées à la Royal Society en 1672, *Opticks* publié en 1704 | [Wikipédia, *Opticks*](https://en.wikipedia.org/wiki/Opticks) (lu le 2026-12-12 : « cannot be changed by additional reflection or refraction » ; « first reported to the Royal Society of London in 1672 ») | [S] : le texte de Newton non lu ; la disposition exacte (écran percé, second prisme) n'est pas décrite par cette page, **à vérifier** avant d'écrire « isole le rouge » ; « vers 1670 » au sous-titre, faute de date exacte de l'expérience |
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
(laser, a = 5·10⁻² mm, D = 2 m, L = 4,2 cm) : seulement résumé (`docs/bible/sources/verification-pc.md` l. 274-278),
non transcrit ; non cité dans la leçon, valeurs possibles pour le gabarit 4 (λ = aL/(2D) = 525 nm, calcul à moi).

**À vérifier.**
1. **Les limites du visible** : 400 et 800 nm (défaut, §10 point 2), déduites des leurres de 2023 R (« 400 µm et
   800 µm ») et 2025 R (« 0,4 nm et 0,8 nm »), qui ne sont que les bonnes valeurs aux mauvaises unités ; l'ancienne
   leçon écrit 400-750 nm ; bible « À trancher ». Aucun manuel marocain dans le dépôt.
2. **La condition de diffraction pour la lumière** (2012 R Q1) : le cadre ne la donne que pour les ondes mécaniques
   (1.1.2.4, a ≤ λ) ; le corrigé arabe de 2012 R écrit λ/a > 10⁻³. La phrase de `onde` (§4) est à confronter à un
   corrigé officiel (§10 point 3).
3. **Les valeurs d'indice** : eau 1,33 (2025 R le vérifie, 2023 R ne la donne pas) ; verre 1,51 (rouge) et 1,53
   (violet), reprises de l'ancienne leçon, **non sourcées** : plausibles pour un verre courant, à remplacer par des
   valeurs d'un manuel ou à garder comme « valeurs de la leçon ».
4. **La figure 3 de 2021 N** : ordonnées 0,8 ; 1,6 ; 2,4 cm et abscisses 50, 100, 150 cm (`pc/propagation-onde-
   lumineuse.md` l. 72-74) ; avec λ = 600 nm et a = 0,06 mm la pente est 2,0·10⁻², ce qui place 2,4 cm à D = 120 cm,
   hors des graduations transcrites. Le point de lecture et la valeur de L_max sont à relire sur le scan avant de
   redessiner `bac21n`.
5. **Newton** : la disposition de l'expérience à deux prismes (écran percé, second prisme) n'est pas dans la source
   lue (§9.2 point 2).
6. **Le modèle du banc** : Fraunhofer, faisceau large et uniforme ; à a = 1,0 mm un vrai faisceau laser (environ 1 mm
   de diamètre) donnerait une tache dominée par sa propre largeur. La tache de 0,24 cm de l'énigme est celle du
   modèle ; le texte ne dit pas que c'est ce qu'on verrait, il dit « tache » (à relire).
7. **Le point d'Arago** relève de la diffraction de Fresnel (près de l'objet), que le cadre n'enseigne pas ; le dessin
   est qualitatif, sans valeur.
8. **« La radiation est caractérisée par sa fréquence » et la couleur** : la leçon dit que la couleur se repère par
   λ₀ (1.1.3.6) et ne dit pas ce que l'œil perçoit dans un milieu (l'ancienne leçon l'affirmait sans source).
9. **La réfraction en prérequis** (bible [À VÉRIFIER]) : la leçon ne s'en sert pas ; si elle est vue en 1ère Bac, une
   phrase pourrait la rappeler à `prisme-pari`.
10. **La consigne de sécurité** (`montage`) : appuyée sur la composante « Prévoir les dangers possibles en situation
    expérimentale » (`pc-pc.yaml` l. 52) ; formulation à relire (bible [À VÉRIFIER]).
11. **Lecture des leçons précédentes** : faite sur `web/src/components/pilote/ondes-*-moteur.js` et `-scenes-*.js` de
    cette copie de travail ; les noms de paramètres repris (`tfl`, `regle`, `cretes`, `lam`) sont à confirmer à la
    copie des fichiers.
12. **Poids de tirage** (§8) : décision de ce plan, sur le modèle de l'ADR 0052 point 2.
13. **Histoire** : trois sources secondaires seulement.

---

## 10. Décisions à trancher (propriétaire ou relecteur), chacune avec son choix par défaut

1. **Deux jeux nouveaux, `banc` et `prisme`, dans la scène `corde` copiée** (pas de type nouveau ; `banc` adapté du
   jeu `ultrasons`). **Défaut : oui.** Alternative : §3.4, dernier paragraphe (`ultrasons` renommé, prisme en figure
   fixe à calques).
2. **Les limites du visible.** **Défaut : 400 nm et 800 nm**, comme les sujets les supposent (§9.3 point 1) ; sinon
   400-750 nm de l'ancienne leçon.
3. **La condition de diffraction pour la lumière.** **Défaut : pas de seuil.** La leçon dit que l'étalement grandit à
   mesure que a diminue vers λ, qu'on l'observe avec des fentes de quelques dixièmes de millimètre au plus, et répond à
   2012 R Q1 par « a petite, de l'ordre de λ » ; le critère λ/a > 10⁻³ n'est pas enseigné.
4. **`arago-pari`** (histoire, diffraction de Fresnel). **Défaut : gardé**, seul pari sur un obstacle avant le cheveu.
   Sans lui : 32 étapes, rappel à 15/32 (47 %).
5. **Notation ν** (cadre, sujets) pour la fréquence de la lumière, N restant celle des ondes mécaniques. **Défaut : ν**,
   avec une ligne de passage à `lambda-nu`.
6. **Le mot « électromagnétique »** (capacité `1.3.4.3`, PC et SM). **Défaut : une fiche seule**, étiquetée
   « Programme PC et SM (utile pour tous) », aucune étape (ADR 0052 point 4).
7. **Les couleurs des rayons et du spectre** (jetons seulement, `scripts/token-gate.mjs`). **Défaut : aucune couleur
   peinte**, rayons et bandes nommés (« rouge, 650 nm ») ; si des jetons `--figure-*` spectraux existent, une décision
   à part.
8. **Les exemples du bac.** **Défaut : 2021 N commenté (vérifié), 2025 R complété (sas, à promouvoir avant la mise en
   ligne).**
9. **Le gabarit 5 classé E** (et non P comme `per-photo` d'`ondes-periodiques`) et les poids de tirage du §8. **Défaut :
   E**, 1.1.3.13 étant mot pour mot une composante de l'application expérimentale.
10. **Les indices du verre 1,51 et 1,53** (non sourcés). **Défaut : gardés comme valeurs de la leçon**, sans attribution
    à un verre réel, jusqu'à une source.

---

## 11. Ce que ce plan reprend des défauts relevés dans les plans précédents

- **La réponse avant la question** : aucune formule de θ avant `theta`, de L avant `L-formule` (spec de scène §2.3,
  « formule graduée ») ; `ecran-pari` ne montre pas la valeur de L à 2,00 m ; `nu-pari` ne cote aucune λ ;
  `prisme-pari` ne dit pas quelle couleur est la plus déviée ; « monochromatique » et « polychromatique » viennent dans
  un `apres`.
- **Ne rien enseigner deux fois** : la cuve, le montage à ultrasons, λ = v·T, la définition de « dispersif » et le
  réveil sous cloche sont rappelés en une ligne, jamais réexpliqués.
- **Le mouvement** : rien ne bouge hors d'une révélation ou de `glisse-a` ; l'éventail d'`ecran-pari` est immobile,
  seul l'écran glisse.
- **Les filières** : treize capacités communes ; rien de masqué, rien de réservé.
