# Spec v3 : les limites (`maths/limites-continuite`, première des deux leçons)

> Plan d'auteur pour la leçon pilote `/pilote/limites` (dossier de contenu
> `content/maths/limites-continuite/`, fichiers `limites-*.js`). Chapitre déjà vu en classe au premier
> semestre (« limites et continuité », premier chapitre de SExp et de SM selon la carte
> [`10-premier-semestre.md`](../10-premier-semestre.md) l. 57-58), à réviser dès le lancement ; file
> Antigravity, ligne 8 « `limites` ». Règles : [`07-regles-du-format.md`](../07-regles-du-format.md),
> [`08-kit-de-lecon.md`](../08-kit-de-lecon.md), `.claude/skills/lecon-pilote/SKILL.md` §2 et §5.
> Modèles de forme : [`rlc-libre.md`](rlc-libre.md), [`suites-numeriques.md`](suites-numeriques.md).
> Fiche : bible A2 (`docs/bible/01-maths.md`, l. 137-192). Leçon minée, non portée :
> `content/maths/limites-continuite/` (`lesson.md`, `items.yaml` : seize `misconceptions`). Sujets :
> `docs/sujets/maths/limites-continuite.md` (trois entrées SExp vérifiées), et les problèmes cités de
> `fonction-logarithme.md`, `fonction-exponentielle.md`.
>
> **Le chapitre ne tient pas en 35 étapes : il est coupé en deux leçons** (§1.5).
> **Leçon A, ce plan, `/pilote/limites`** : ce que « tendre vers » veut dire, les règles, les quatre
> formes indéterminées et leur levée, l'encadrement, la composée, la continuité **en un point**
> (`sexp 1.2.1` = `sm 1.2.1`). **Leçon B, à planifier ensuite, route proposée `/pilote/tvi`** : la
> continuité sur un intervalle, l'image d'un intervalle, le théorème des valeurs intermédiaires,
> l'unicité, la dichotomie (SM). §1.5 en donne le squelette, pour que rien ne tombe entre les deux.
>
> **Format allégé** : 33 étapes, 28 questions (4 paris de prédiction, 24 questions à bonne réponse),
> 1 manipulation, 8 gabarits. Révisé le 2026-12-07 après deux critiques (§11). **Aucune scène d'un type nouveau** : `lim` est une copie adaptée de
> `expo` et de `course` (pilote exponentielle), à confirmer (§10 point 2) ; `savoir`, `quiz`, `end` se
> copient. **Tout nombre est à recalculer par le code** (`limites-outils.js`) ; les valeurs écrites
> ici sont des contrôles faits à la main, avec leur calcul (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que les leçons suivantes attendent

**De la 1ère Bac et du tronc commun** (bible A2, prérequis) : les limites de référence (1/x, xⁿ, √x),
la factorisation d'un trinôme par ses racines, a² − b² = (a − b)(a + b), la quantité conjuguée. Que
les opérations sur les limites et les formes indéterminées soient déjà vues en 1ère Bac n'est pas
vérifié (§9.3 point 3) : **la leçon les réenseigne**, sans les supposer : la règle « non nul sur 0 »
à `signe-zero`, le tableau des cas déterminés (sommes, produits, quotients avec ∞ et 0, règle des
signes) dans l'`apres` de `fi-nom`, avant `dominant` qui s'en sert.

**Rien des leçons ln, exp, suites, complexes** : elles viennent après dans le programme. Les deux
exemples du bac (§7) touchent à eˣ et à ln ; ce qu'il en faut est donné dans un encadré « admis ici »,
séparé de l'énoncé, qui ne se reformule pas.

**Ce que les leçons en ligne attendent de celle-ci.** Suites (`suites-numeriques.md` §3, partie 6) :
« si u_n → ℓ et f est continue en ℓ, alors f(u_n) → f(ℓ) », donc la continuité en un point
(`continu-def`). Exponentielle (`fonction-exponentielle.md` §1.1) : les limites de base, une
asymptote horizontale (y = 0), et le TVI `sexp 1.2.4` (leçon B). Les deux reprennent « ∞/∞ n'est pas
une règle » et « ralentir n'est pas plafonner » : la leçon A pose le premier (`quotient`, `rappel`),
l'énigme le second.

**Le fil : « une limite dit où va f(x) ; elle peut être une valeur prise, ou non ».** La concentration d'une cuve
s'approche de 30 g/L sans jamais y être (`cuve-pari`) ; f n'a pas de valeur en 2 et pourtant une
limite (`trou`) ; p a une valeur en 3, mais sa limite est autre (`continu-pari`). La continuité est le
cas où les deux coïncident.

### 1.2 Le nom et les capacités officielles

Sous-domaine « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (SExp,
`maths-sexp.yaml` l. 43, page PDF 2) ; « Deuxième sous-domaine : limite et continuité » (SM,
`maths-sm.yaml` l. 43, page 2). **Aucun des deux cadres n'a de capacité « calculer des limites »
seule** : le calcul des limites y est l'outil de `1.2.1`, et l'interprétation (asymptotes) relève des
« branches infinies » de l'étude de fonctions. Libellés mot pour mot :

| Id | Libellé (cadre 2025) | Étapes |
|---|---|---|
| `sexp 1.2.1` = `sm 1.2.1` | « Etudier la continuité d'une fonction numérique en un point en utilisant le calcul des limites. » | le calcul : `sav-test` à `composee`, `retour-cuve` ; la continuité : `continu-pari`, `continu-def`, `recoller`, `droite`, `bac-2` à `bac-2-fin`, `q2` |
| `sexp 1.2.22` (partiel) | « Etudier des fonctions ou des composées de fonctions figurant au programme et les représenter graphiquement (ensemble de définition, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion…). » : **seulement** les asymptotes horizontales et verticales | `nom-limite`, `signe-zero`, `quotient`, `q3` ; gabarits 1, 3, 7 |
| `sm 1.3.16` (partiel) | « Etudier des fonctions ou des fonctions composées parmi les fonctions figurant au programme et les représenter graphiquement (ensemble de définition, continuité, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion...). » : même partie | mêmes étapes |
| `sm 1.2.2` (effleurée) | « Etudier la continuité d'une fonction sur un intervalle en utilisant la continuité des fonctions usuelles, les propriétés des opérations sur les fonctions continues et la composée de deux fonctions continues. » | une phrase dans l'`apres` de `recoller` (« admis ») ; la composée appuie `composee` (§1.3) ; **traitée en leçon B** |

**Ce qui diffère entre les filières, dans ce sous-domaine** (relevé sur les deux cadres) :

| | SExp (PC, SVT) | SM |
|---|---|---|
| Continuité en un point | `1.2.1` | `1.2.1` (libellé identique) |
| Continuité sur un intervalle | pas de capacité propre, mais prérequis implicite de `1.2.2`, `1.2.3`, `1.2.4` (et `1.1.4`), qui supposent tous « une fonction continue sur un intervalle » ; le sujet 2021 N, Ex. 1, 2 ne se traite pas sans elle : **à enseigner aussi en SExp dans la leçon B** | `1.2.2` |
| Image d'un intervalle | `1.2.2` « …par une fonction continue ou par une fonction continue et strictement monotone » | `1.2.3` « …par une fonction continue » |
| TVI | `1.2.3` (équations, inéquations, signe) ; `1.2.4` (unicité, f strictement monotone) | `1.2.4` (existence, signe) ; **unicité exigée au bac** (SM 2019 N, Ex. 4, I 2-c : « Montrer qu'il existe un unique réel α dans l'intervalle ]3/2,2[ tel que f(α) = 0 »), portée par `sm 1.2.6`-`1.2.7` (fonction continue et strictement monotone) |
| Dichotomie | absente (note de lecture l. 133 : « Ni dichotomie […] : ces capacités sont propres au cadre SM. ») | `1.2.5` « Utiliser la méthode de la dichotomie. » |
| Réciproque | `1.2.11`, sous-domaine de la dérivation | `1.2.6`, `1.2.7`, **dans** « limite et continuité » |

Toutes ces différences tombent dans la leçon B ou ailleurs (§1.3) : **la leçon A est la même pour les
quatre filières**.

### 1.3 Hors de cette leçon, et pourquoi

- **Hors cadre** : la définition en ε (aucune capacité ne la demande ; le cadre dit « en utilisant le
  calcul des limites ») [DÉDUIT] ; les **limites trigonométriques** (sin x/x : aucun des deux cadres
  2025 ne les nomme ; aucune des entrées de sujets lues pour ce plan ne s'en sert) [DÉDUIT] : la partie
  R6 de `lesson.md` et les cinq conceptions `trig-*` d'`items.yaml` ne sont pas reprises.
- **Dans le cadre, mais dans une autre leçon** : branches paraboliques, asymptote oblique, f(x)/x
  (sujets 2021 N problème 2-b, 2022 N problème 2-3 : `sexp 1.2.22`, `sm 1.3.16`) → leçon de
  dérivation et d'étude de fonctions (file Antigravity ligne 7) ; les limites de ln et de exp
  (`sexp 1.2.19`, `1.2.21` ; `sm 1.3.11`, `1.3.14`) → leurs leçons ; la racine n-ième et les
  puissances réelles (`sm 1.3.15` ; SExp : « ni puissances réelles », note l. 133) → exponentielle,
  séance 2 ; la réciproque (`sm 1.2.6`-`1.2.7`, `sexp 1.2.11`, bible A3) → leçon de dérivation ; TVI,
  image, dichotomie → leçon B.
- **La composée, nommée par le cadre** : `sm 1.2.2` « …la composée de deux fonctions continues » ;
  `sexp 1.2.22` « Etudier des fonctions ou des composées de fonctions… » ; `sm 1.3.16` « …des fonctions
  composées… ». Ces trois libellés appuient l'étape `composee` ; le sujet 2021 N, Ex. 1, 1-c se traite
  en posant t = eˣ, et `sexp 1.1.3` s'en sert pour les suites. Le mot « limite d'une composée » n'est
  pas écrit tel quel dans les cadres.
- **Gardés bien que le cadre se taise** [DÉDUIT] : le **théorème d'encadrement** (le sujet 2020 N,
  Ex. 3, 1-d le demande : §9.3 point 4), la **continuité à droite** (2021 N, problème, 1).

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Les 33 étapes | toutes | toutes | toutes |
| Capacités | `sexp 1.2.1`, `1.2.22` (partiel) | idem | `sm 1.2.1`, `1.3.16` (partiel), `1.2.2` effleurée |
| Calcul | calculatrice non programmable | idem | sans calculatrice (bible §1) : **aucune étape n'en demande une** ; les valeurs décimales sont affichées par la scène |
| Au bac (sujets transcrits utilisés) | 2020 N, 2021 N (SExp, communs PC et SVT) | idem | aucun sujet SM transcrit sur ce chapitre seul ; SM 2019 N, Ex. 4, 1 (limites avec e^{−x}) et 2-c (TVI) servent ailleurs |

Aucune ligne « pas à ton programme » dans la leçon A.

### 1.5 Le découpage en deux leçons

Le chapitre de la bible (A2) porte une dizaine d'idées : limite, règles, quatre formes indéterminées
et trois façons de les lever, encadrement, composée, continuité en un point, continuité sur un
intervalle, image d'un intervalle, TVI, unicité, dichotomie. Les suites ont pris 53 étapes pour
moins. On coupe là où le cadre change de verbe : « étudier la continuité **en un point** » d'un côté,
« image d'un intervalle » et « théorème des valeurs intermédiaires » de l'autre.

**Leçon B, « Ne pas lever le crayon » (squelette pour son futur plan, non détaillé ici).** Route
proposée `/pilote/tvi`, même dossier de contenu. Capacités : `sexp 1.2.2`, `1.2.3`, `1.2.4`, avec
**la continuité sur un intervalle enseignée aussi en SExp** (prérequis implicite de ces trois
capacités et de `sexp 1.1.4`) ; `sm 1.2.2`, `1.2.3`, `1.2.4`, `1.2.5` (dichotomie, partie SM avec
bouton « Passer à la suite »), et **l'unicité en SM** (fonction continue et strictement monotone,
`sm 1.2.6`-`1.2.7`, exigée par SM 2019 N, Ex. 4, I 2-c ; le référentiel range ces deux capacités dans
la notion « dérivation » : la leçon B en enseigne au moins l'usage pour l'unicité, ou renvoie).
Figure-clé : celle de la bible A2 (f(a) < 0, f(b) > 0 ; pari « peut-on relier sans couper l'axe ? » ;
le trait levé ; la courbe non monotone à trois racines, `cubique-trois-racines.stages.json`). Paris :
« le TVI donne l'unicité » (bible), « la continuité est un détail » (bible), l'ordre des bornes de
f([a, b]) quand f décroît (`items.yaml`). Bac commenté : 2021 N, Ex. 1, 2 « Montrer que l'équation
e^{2x} + e^x + 4x = 0 admet une solution dans l'intervalle [−1, 0] » ; second : 2024 N, problème,
partie II, 3-c « Montrer que l'équation f(x) = 0 admet une solution unique dans l'intervalle ]−1, 0[ »
(`fonction-logarithme.md`). Histoire : Bolzano (1817) et le TVI « qui semblait évident » (bible, [V]
annoncé, non relu ici). Conceptions qui lui reviennent : bible « le TVI donne l'unicité », « oublier la
continuité » ; `items.yaml` `tvi-hypotheses-ou-conclusion-mal-cernees`,
`image-segment-ordre-des-bornes-recopie`, `image-segment-extremum-interieur-oublie`,
`dichotomie-moitie-sans-changement-de-signe`.

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Une cuve contient 100 L d'eau pure. Chaque minute, on y verse 10 L d'eau
salée à 30 g/L ; rien ne sort (modèle de leçon, la scène l'écrit « situation modèle »). Au bout de
t minutes, elle contient 300t grammes de sel dans 100 + 10t litres :

C(t) = 300t / (100 + 10t)   (en g/L)

1. **`cuve`** (question) : la concentration au bout de 40 minutes (24 g/L). Elle fait voir que le
   volume grandit aussi, ce qui prépare le pari.
2. **`cuve-pari`** (pari) : « Le sel s'accumule sans fin. L'eau aussi. Au bout de plusieurs jours, la
   concentration… » La révélation élargit la fenêtre de t = 45 à t = 10 000 min (près d'une semaine) : la
   courbe se couche sous une droite qu'elle n'atteint pas.
3. **`cuve-curseur`** (manipulation) : t de 10 à 100 000 min ; la scène écrit C(t) et ce qui manque
   pour 30.

**Les questions laissées ouvertes : pourquoi 30 ? pourquoi jamais 30 ? et comment le savoir sans
calculer C(100 000) ?** Le calcul direct donne « ∞/∞ », qui ne dit rien.

**Le retour (`retour-cuve`, partie 8).** Le terme qui l'emporte : 300t/(10t) = 30, la concentration de
ce qu'on verse (à la longue, la cuve ne contient presque que l'eau versée). Et
30 − C(t) = 3000/(10t + 100) est positif pour tout t : C(t) reste sous 30, et l'écart tend vers 0. La
phrase forte : « Une limite se démontre : sans tableau, sans calculatrice. »

---

## 3. La chaîne des idées

1. Les limites de référence (rappel) → 2. énigme : une quantité qui croît sans cesse et s'approche
d'une valeur qu'elle n'atteint pas → 3. le nom : limite, asymptote horizontale ; atteinte ou non,
peu importe → 4. un nombre non nul divisé par un nombre qui tend vers 0 : l'infini, avec un signe ;
asymptote verticale → 5. la même forme « +∞ − ∞ » donne trois limites : forme indéterminée, quatre
en tout, et partout ailleurs les règles → 6. à l'infini, le terme de plus haut degré l'emporte
(polynôme, puis quotient) → 7. Berkeley : le rapport de Newton, quand o s'approche de 0, s'approche
d'un nombre ; la limite répond → 8. en un point, f peut n'avoir pas de valeur et une limite ; avec
des polynômes, 0/0 cache un facteur (x − a) → (pause et rappel) → 9. le même geste ailleurs, puis
avec une racine (le conjugué) → 10. coincée entre deux fonctions qui ont la même limite ; une limite dans une limite →
11. une valeur en a et une limite en a peuvent différer : continuité = elles coïncident ; deux
formules qui se recollent ; à droite seulement → 12. retour → 13. le bac.

### 3.1 La figure-clé : la courbe et le point qui s'approche (scène `lim`)

Un repère, une courbe tirée d'une liste fermée, et ce qui se passe **près** d'un point ou **loin** :
deux points qui glissent vers a de part et d'autre, leurs lectures, un trou (cercle vide), un point
isolé, une asymptote en pointillés, une fenêtre qui s'élargit sans coupure.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `cuve` | au `reveal`, le point (40 ; 24), la formule de C(t) et la graduation de C (0 à 60 : rien avant) |
| 2 | `cuve-pari` | au `reveal`, la fenêtre s'élargit de t = 45 à t = 10 000 ; à la fin seulement, la droite y = 30 en pointillés |
| 3 | `cuve-curseur` | le curseur t à crans ; lectures C(t) et 30 − C(t) |
| 4 | `nom-limite` | l'étiquette « asymptote horizontale y = 30 » |
| 5 | `signe-zero` | au `reveal`, les deux branches de (x + 1)/(x − 2), deux points vers 2, la droite x = 2 |
| 6 | `trois-formes` | au `reveal`, la courbe de x² − x, fenêtre élargie |
| 7 | `trois` | les deux autres courbes de même forme (dont une dans un encart) |
| 8 | `trou` | au `reveal`, deux points vers 2, leurs lectures, puis le trou (cercle vide) en (2 ; 5) ; **pas de droite** |
| 9 | `factoriser` | à l'`apres`, la droite y = x + 3 interrompue au trou et l'étiquette « f(x) = x + 3 pour x ≠ 2 » |
| 10 | `continu-pari` | au `reveal`, la droite trouée en (3 ; 4) et le point isolé (3 ; 1) |
| 11 | `continu-def` | les deux étiquettes « limite » et « valeur » |
| 12 | `recoller` | au `reveal`, le morceau de droite monte de a = 0 à a = 6 et se recolle |
| 13 | `retour-cuve` | le segment vertical « 30 − C(t) » à t = 100, entre la courbe et l'asymptote |

**Ses trois paris** : `cuve-pari` (croît sans fin ? atteint puis s'arrête ?), `trois-formes`
(∞ − ∞ = 0 ?), `trou` (pas de valeur en 2, donc pas de limite ? 0/0 = 0 ?). Le quatrième pari,
`berkeley`, est sur la scène `quiz`. Les autres étapes sur `lim` (`dominant`, `quotient`,
`zero-zero`, `conjugue`, `gendarmes`, `composee`, `droite`, le bac) prennent d'autres fonctions de la
liste sans ajouter d'élément à la figure-clé.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 3 |
| 2 | Tendre vers | Limite | 2 |
| 3 | Deux infinis qui s'affrontent | ∞ − ∞ | 3 |
| 4 | À l'infini : le terme qui l'emporte | Infini | 2 |
| 5 | En un point : le facteur qui s'annule | 0/0 | 6 |
| 6 | Encadrer, composer | Encadrer | 2 |
| 7 | Continuité en un point | Continuité | 4 |
| 8 | Retour à l'énigme | Retour | 1 |
| 9 | Au bac | Au bac | 5 |
| 10 | Bilan | Bilan | 4 |

**33 étapes.** Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une `ok`, indice,
second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 15ᵉ étape sur
33 (45 %)**, précédé de la pause. A7 : les étapes sans action (`nom-limite`, `trois`, `continu-def`,
`fin`) ne sont jamais deux de suite. Le nom « forme indéterminée » n'apparaît qu'à `fi-nom` (9), ni
dans un titre ni dans une option avant.

### 3.3 Conventions et notations (tenues partout)

- Limites : lim_{x→a} f(x) ; à gauche et à droite **x → 2⁻, x → 2⁺** (sujets 2021, 2023 : « x → 0⁺ ») ;
  l'autre écriture du bac, « x → 0, x > 0 » (2019 N, problème, 1), est montrée une fois (`sav-test`,
  `apres`). Les formes indéterminées s'écrivent entre guillemets, « +∞ − ∞ », « 0/0 », jamais suivies
  de « = ».
- « f n'est pas définie en 2 », « f(2) n'existe pas » ; jamais « f(2) = 0/0 » sans ces mots.
- Intervalles : `]0,+∞[`, `[1,+∞[` (notation des leçons en ligne et des sujets). Avec −∞ :
  `\left]-\infty,0\right]` ou `]{-\infty},0]`, jamais `]-\infty`.
- Virgule décimale ; fractions exactes (−1/4, 3/2) dans les réponses, décimales dans les lectures de
  la scène. Unités de l'énigme : g/L, L, min.
- Couleurs : aucun texte n'en nomme une (« la courbe », « la droite en pointillés », « le trou »).
- **390 px** : chaque formule détachée tient sur une ligne courte ; les lignes longues du bac
  (`bac-calc`, lignes 2 et 4) et l'encadrement de `gendarmes` sont prévues sur deux rangées de `tex`.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `exponentielle-scenes-a.js` (`savoir` : un test en grand, trois lignes de rappel) | **copiée** | contenus : « lim_{x→0⁺} 1/x = ? », trois lignes de limites de référence |
| `lim` | `exponentielle-scenes-b.js` (`expo` : repère, liste fermée de fonctions `FCN` choisie par `fcn`, point avec ses pointillés `ptG`, droite horizontale `kL`, cercle vide `kIC`) + `exponentielle-scenes-d.js` (`course` : fenêtre pilotée par une seule grandeur, graduations en fondu) + le mécanisme `near` de `courbe` (`logarithme-moteur.js` : un point qui glisse vers 0 le long de la courbe, une étiquette qui paraît à la fin) | **adaptée** (§10 point 2) | paramètres : `f` (liste fermée, §9.1 : `cuve`, `inv2`, `fi1`, `fi2`, `fi3`, `dom`, `quot`, `trou`, `zz`, `conj`, `enc`, `comp`, `p3`, `s1`, `q0`, `bac21c`, `bac21h`, chacune avec sa fenêtre calculée) ; `cb` (tracé) ; `dz` (fenêtre élargie, comme `x` de `course`) ; `pts` et `xa` (deux points, à x = xa et à x = 2a − xa, chacun avec ses pointillés : `ptG` dédoublé) ; `lect` (lectures « f(1,99) = 4,99 », calculées, avec assez de décimales pour ne jamais afficher la limite : C(100 000) s'écrit 29,9970, pas 30,00) ; `trou` (cercle vide) ; `pt` (point plein isolé) ; `asy` (droite pointillée horizontale ou verticale et son étiquette, posée après le tracé) ; `band` (aplat entre deux bornes, comme `zone` de `toile`) ; `ecart` (segment vertical courbe-asymptote) ; `a` (paramètre du morceau droit de `s1`) ; `multi` (courbes `fi2`, `fi3` en plus de `fi1`, `fi3` dans un encart à droite gradué de 0 à 3) |
| `quiz` | `exponentielle-scenes-c.js` (`quiz` : une étiquette, une ligne en grand, une ligne dessous) | **copiée**, une entrée de plus | jeu `berkeley` : étiquette « 1734 : Berkeley lit Newton », en grand « ((3 + o)² − 9)/o » ; ligne dessous vide avant la réponse ; au `rv`, l'une après l'autre « o = 0,1 : 6,1 », « o = 0,01 : 6,01 », « o = 0,001 : 6,001 », puis « = 6 + o », puis « Cauchy, 1821 : o s'approche de 0 sans jamais valoir 0 » (trois lectures : si `quiz` ne les tient pas, `table` de `suites-scenes-b.js`, §10 point 2) ; puis les trois copies du bilan |
| `end` | `exponentielle-scenes-c.js` | **copiée** | six lignes (§4, `fin`) |
| `table` | `suites-scenes-b.js` | non utilisée, sauf repli | les lectures de `lim` suffisent ; repli possible pour les trois lectures de `berkeley` |

**Aucune scène d'un type nouveau.** La scène `lim` porte beaucoup de paramètres ; elle reste un repère
avec des courbes, des points et des droites, ce que `expo` fait déjà. L'auteur la construit d'abord,
seule, et regarde ses captures (ordinateur et 390 px), comme pour `toile`. Outils : `limites-outils.js`
calcule les fonctions, les fenêtres, les lectures et les réponses ; aucun nombre écrit à la main
ailleurs.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre /
sous-titre, valeurs affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui
n'apparaît qu'**après** ; les trois options (✓ juste ; ✗ leurre → conception du §6). Trois options de
même forme ; une justification va dans `fb`, l'indice ou `apres`, jamais dans une seule option.
**Aucune bonne réponse n'est affichée avant sa question.** Exceptions assumées, toutes des **leurres** :
un leurre reprend une donnée affichée quand cette reprise est l'erreur affrontée — `sav-test` (0 de
« 0⁺ »), `dominant` (−∞, la borne), `composee` (9), `continu-pari` (p(3) = 1), `droite` (3) ; §10
point 8.

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (1ère Bac) · `ctl:'saut'` | « Ce qu'il faut savoir » / « les limites de référence » ; au centre « lim_{x→0⁺} 1/x = ? » ; les trois lignes cachées. Avant : rien. | les trois lignes : lim_{±∞} 1/xⁿ = 0 ; lim_{+∞} xⁿ = +∞ et lim_{−∞} xⁿ = +∞ (n pair) ou −∞ (n impair) ; lim_{0⁺} 1/x = +∞, lim_{0⁻} 1/x = −∞, lim_{+∞} √x = +∞. `apres` : « x → 0⁺ : x tend vers 0 en restant positif. Au bac, on lit aussi “x → 0, x > 0”. » | ✓ +∞ · ✗ 0 (+1) · ✗ −∞ (+2) |

### Partie 1 · L'énigme (scène `lim`, jeu `cuve`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `cuve` · Q | « L'énigme » ; « La cuve » / « situation modèle » ; axes t (min) et C (g/L), **C sans graduation** (une échelle plafonnée éliminerait les leurres 120 et 85,7), **aucune courbe, aucun point**. Texte : 100 L d'eau pure ; chaque minute, 10 L d'eau à 30 g/L ; rien ne sort. Avant : `sav-test`. | C gradué de 0 à 60 (une échelle qui ne s'arrête pas juste au-dessus de 30, pour ne pas souffler le pari suivant) ; point (40 ; 24) ; `apres.tex` : C(t) = 300t/(100 + 10t) ; « le sel et l'eau s'accumulent tous les deux » | « Au bout de 40 minutes, la concentration vaut… » ✓ 24 g/L · ✗ 120 g/L (+3) · ✗ 85,7 g/L (+3) |
| 3 `cuve-pari` · P (1.2.1, outil) | même scène, point (40 ; 24), formule ; **fenêtre t de 0 à 45, C de 0 à 60** ; pas de droite y = 30. Texte : « Le sel s'accumule sans fin. L'eau aussi. » | `dz` 45 → 10 000 (fenêtre élargie sans coupure) ; lectures C(100) = 27,27, C(1 000) = 29,70, C(10 000) = 29,970 ; **à la fin**, la droite y = 30 en pointillés et « 30 g/L » | « Au bout de plusieurs jours, la concentration… » « grandit sans fin, jour après jour » (+4) · « approche une valeur sans l'atteindre » · « atteint une valeur, puis s'y arrête » (+5). Longueurs 33 / 36 / 35 (A5) |
| 4 `cuve-curseur` · M · `ctl:'t'` | même scène, droite y = 30 ; curseur t à crans {10 ; 100 ; 1 000 ; 10 000 ; 100 000} min, verrouillé avant le pari ; `need` : 100 000 atteint, ou « Montre-moi » après deux essais ou 20 s. | lectures « C(t) = … » et « il manque … » : 15 ; 2,73 ; 0,297 ; 0,0300 ; 0,00300. `fort` : « Aussi près de 30 qu'on veut : il suffit d'attendre assez. » Texte : les trois questions ouvertes du §2. | (manipulation) |

### Partie 2 · Tendre vers (scène `lim`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `nom-limite` · sans action | courbe de C et droite y = 30. Texte : on dit que C(t) [[limite\|tend vers]] 30 quand t tend vers +∞ ; C(t) est aussi proche de 30 qu'on veut dès que t est assez grand ; une limite peut être atteinte ou non (ici, elle ne l'est pas : on le prouvera). tex lim_{t→+∞} C(t) = 30. | étiquette « asymptote horizontale y = 30 » ([[asymptote]]) ; `fort` : « Une limite dit où va f(x) ; elle peut être une valeur prise, ou non. » | |
| 6 `signe-zero` · Q (1.2.1, 1.2.22) · jeu `inv2` | « Tendre vers » ; « Diviser par presque 0 » / « f(x) = (x + 1)/(x − 2) » ; repère x ∈ [−2 ; 6], **aucune courbe, aucune droite x = 2**. Texte : quand x tend vers 2, x + 1 tend vers 3 et x − 2 tend vers 0. Avant : y = 30 nommée. | les deux branches ; points x = 1,99 et x = 2,01 : lectures −299 et 301 ; droite x = 2 et « asymptote verticale x = 2 » ; `apres.tex` lim_{2⁻} f = −∞, lim_{2⁺} f = +∞ ; « un nombre non nul divisé par un nombre qui tend vers 0 : l'infini, avec le signe du quotient » | « lim_{x→2⁻} f(x) (x tend vers 2 en restant plus petit) : » ✓ elle vaut −∞ · ✗ elle vaut +∞ (+2) · ✗ elle n'existe pas (I-sg). Indices : (+∞) « x < 2 : quel est le signe de x − 2 ? » ; (n'existe pas) « 3 divisé par un nombre de plus en plus petit : que devient le quotient ? Regarde le signe de x − 2 pour x < 2. » |

### Partie 3 · Deux infinis qui s'affrontent (scène `lim`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `trois-formes` · P · jeu `fi1` | « Deux infinis qui s'affrontent » ; « Une différence d'infinis » / « f(x) = x² − x » ; repère x ∈ [0 ; 3], **aucune courbe**. Texte : quand x → +∞, x² → +∞ et x → +∞. Avant : `signe-zero`. | `dz` jusqu'à x = 1 000, la courbe monte ; lectures f(100) = 9 900, f(1 000) = 999 000 | « La différence x² − x, quand x → +∞… » « tend vers 0 » (B-1) · « tend vers +∞ » · « n'a pas de limite » (+6) |
| 8 `trois` · sans action · `multi:1` | la courbe de x² − x. | g(x) = x − x² (descend) et, en encart, k(x) = √(x² + 4x) − x (lectures k(100) = 1,98, k(1 000) = 1,998, droite y = 2) ; chacune étiquetée « +∞ − ∞ ». Texte : « Même forme, trois limites : +∞, −∞ et 2 (le 2 se démontre plus loin). La forme seule ne décide pas. » Le repli de `conjugue` renvoie ici. | |
| 9 `fi-nom` · V | les trois courbes. Texte : quand la forme seule ne décide pas, on parle de [[forme-indeterminee\|forme indéterminée]] ; « +∞ − ∞ » en est une ; il y en a trois autres (**non listées**). | `apres.tex` : « +∞ − ∞ », « 0 × ∞ », « ∞/∞ », « 0/0 » ; « partout ailleurs, les règles décident ; dans ces quatre cas, on transforme l'écriture avant de conclure » ; **tableau des cas déterminés** (deux rangées à 390 px, ou repli) : ℓ + (±∞) et (+∞) + (+∞) donnent un infini ; ℓ × (±∞) (ℓ ≠ 0) et (±∞) × (±∞) donnent un infini, signe par la règle des signes ; ℓ/(±∞) donne 0 ; ℓ/0 (ℓ ≠ 0) donne un infini, signe du quotient (`signe-zero`) | « Laquelle est aussi une forme indéterminée ? » ✓ « 0 × (+∞) » · ✗ « 3/0 » (I-sg, étape 6) · ✗ « (+∞) + (+∞) » (I-sg) |

### Partie 4 · À l'infini : le terme qui l'emporte (scène `lim`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `dominant` · Q, la dérivation dans `apres` · jeu `dom` | « Le terme qui l'emporte » / « f(x) = −2x³ − 4x² + 1, en −∞ » ; **aucune courbe**. Une seule ligne, la forme : en −∞, les termes en x³ et en x² tendent vers des infinis de signes contraires : « +∞ − ∞ » (r : forme indéterminée ; on ne dit pas lequel tend vers +∞, ce serait le signe de la réponse). Aucune méthode dans le texte : elle est dans les indices, puis dans `apres`. | `apres` (`deriv`, deux lignes) : f(x) = x³(−2 − 4/x + 1/x³) (r : le terme de plus haut degré en facteur) ; la parenthèse → −2 (r : 4/x → 0, 1/x³ → 0) ; puis « x³ → −∞ (degré impair), la parenthèse → −2 < 0 : le produit → +∞ (règle des signes). À l'infini, un polynôme a la limite de son terme de plus haut degré. » ; la courbe (fenêtre x ∈ [−4 ; 1]) | « lim_{x→−∞} f(x) = ? » ✓ +∞ · ✗ −∞ (I-pa) · ✗ 0 (B-1). Indices : (−∞) « x³ → −∞ en −∞, et le coefficient −2 est négatif : quel est le signe du produit ? » ; (0) « “+∞ − ∞” n'est pas 0 : mets x³ en facteur. » |
| 11 `quotient` · Q, la dérivation dans `apres` · jeu `quot` | « Un quotient d'infinis » / « f(x) = (12x² − x)/(4x² + 5), en +∞ » ; **aucune courbe, aucune droite**. Une seule ligne, la forme : haut et bas → +∞, « ∞/∞ » (r : forme indéterminée). | `apres` (`deriv`) : f(x) = x²(12 − 1/x) / (x²(4 + 5/x²)) (r : le terme dominant, en haut et en bas) ; f(x) = (12 − 1/x)/(4 + 5/x²) (r : x ≠ 0, on simplifie) ; lim = 12/4 = 3 ; « à l'infini, un quotient de polynômes a la limite du quotient de leurs termes de plus haut degré » ; la courbe et « asymptote horizontale y = 3 » | « lim_{x→+∞} f(x) = ? » ✓ 3 · ✗ 1 (I-fv) · ✗ 0 (+7). Indices : (1) « “∞/∞” n'est pas 1 : mets x² en facteur en haut et en bas. » ; (0) « 0/5 est le quotient des termes constants : quand x est grand, lesquels l'emportent ? » |

### Partie 5 · En un point : le facteur qui s'annule

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `berkeley` · P (expérience à prédire, B8) · histoire · tag `1734` · scène `quiz` jeu `berkeley` | « En un point : le facteur qui s'annule » ; étiquette « 1734 : Berkeley lit Newton » ; en grand « ((3 + o)² − 9)/o » ; **ni la simplification 6 + o ni aucune valeur**. Texte : Newton étudie le rapport des accroissements de x² et de x, avec un accroissement o qu'il laisse ensuite s'évanouir ; George Berkeley objecte : quand o devient nul, ce rapport s'écrit 0/0. Prends x = 3 et o = 0,1 ; 0,01 ; 0,001 (le choix des valeurs est celui de la leçon, pas un calcul de Newton). Avant : `quotient`. | `rv:1` : les trois lectures 6,1 ; 6,01 ; 6,001, puis « = 6 + o », puis « Cauchy, 1821 : o s'approche de 0 sans jamais valoir 0 » ; `apres` : « La limite répond à Berkeley : on ne divise jamais par 0 ; on regarde où va le rapport quand o s'approche de 0. Ici, vers 6. » | « Quand o s'approche de 0, ce rapport… » « s'approche d'un nombre » · « s'approche de 0 » (I-fv : 0/0 lu 0) · « grandit sans fin » (+20 : 0/0 lu comme non nul sur 0). Longueurs proches |
| 13 `trou` · P (1.2.1) · jeu `trou` | entièrement rédigée au §5.1 | | |
| 14 `factoriser` · D puis Q | la figure du `reveal` de `trou` : deux points, lectures 4,99 et 5,01, le trou en (2 ; 5), **pas de droite**. Ligne : en 2, 4 + 2 − 6 = 0 (r : 2 est racine du numérateur). | `apres.tex` : pour x ≠ 2, f(x) = (x − 2)(x + 3)/(x − 2) = x + 3 ; lim_{x→2} f(x) = 5 ; la droite y = x + 3 tracée, interrompue au trou ; étiquette « f(x) = x + 3 pour x ≠ 2 » ; « x ≠ 2 : on ne divise jamais par 0, c'est la réponse à Berkeley » ; `fort` : « Quand le haut et le bas sont des polynômes, une forme 0/0 en a cache un facteur (x − a). » | « Donc x² + x − 6 = ? » ✓ (x − 2)(x + 3) · ✗ (x − 2)(x − 3) (+9 : produit des racines, −6, lu sans son signe) · ✗ (x − 2)(x + 1) (+9 : somme des racines, −1, lue sans son signe). Les trois options contiennent (x − 2) : le choix porte sur l'autre facteur |
| 15 `rappel` · V (pause, A8) · jeu `cuve` | texte : « mi-parcours : c'est le bon moment pour une pause, puis un rappel ». La courbe de l'énigme, sans lecture. La question porte sur la partie 4, pas sur l'écran. | `apres` : 10x/(2x²) = 5/x → 0 ; « le bas a le plus haut degré : il l'emporte » | « lim_{x→+∞} (10x + 7)/(2x² − 3) = ? » ✓ 0 · ✗ 5 (+21) · ✗ −7/3 (+7). Seule bonne réponse 0 de la leçon (QCM, §8) |
| 16 `zero-zero` · Q · jeu `zz` | « Un autre 0/0 » / « g(x) = (x² − 5x + 6)/(x² − 4) » ; **aucune courbe**. Texte : en 2, 4 − 10 + 6 = 0 et 4 − 4 = 0. | `apres.tex` : g(x) = (x − 2)(x − 3)/((x − 2)(x + 2)) = (x − 3)/(x + 2) → −1/4 ; courbe trouée en (2 ; −0,25) | « lim_{x→2} g(x) = ? » ✓ −1/4 · ✗ −3/2 (+7) · ✗ 1 (+8). Indices : (−3/2) « 6/(−4) est le quotient des termes constants : il ne dit rien en 2. 2 annule le haut et le bas ; mets x − 2 en facteur des deux. » ; (1) « Le terme dominant sert quand x tend vers ±∞. Ici x tend vers 2 : cherche le facteur qui s'annule. » |
| 17 `conjugue` · Q, la dérivation dans `apres` · jeu `conj` | « Une racine carrée » / « k(x) = (√x − 2)/(x − 4) » ; **aucune courbe**. Une seule ligne, la forme : en 4, √4 − 2 = 0 et 4 − 4 = 0 (r : forme 0/0). Texte, l'outil seul : √x + 2 est la [[conjugue\|quantité conjuguée]] de √x − 2 ; leur produit vaut x − 4 ((a − b)(a + b) = a² − b²). | `apres.tex` (deux rangées) : k(x) = (√x − 2)(√x + 2)/((x − 4)(√x + 2)) = (x − 4)/((x − 4)(√x + 2)) = 1/(√x + 2) → 1/4 ; « on multiplie en haut et en bas : sinon le nombre change » ; courbe trouée en (4 ; 0,25). `html` repliable, *pour aller plus loin* : « Le 2 de l'encart de l'étape “Même forme, trois limites”, démontré : √(x² + 4x) − x = 4/(√(1 + 4/x) + 1) → 2 pour x > 0. » | « lim_{x→4} k(x) = ? » ✓ 1/4 · ✗ 1 (+10) · ✗ 1/2 (+19 : le +2 du conjugué perdu, 1/√4). Indices : (1) « (x − 4)/(x − 4) = 1 : tu as multiplié le haut seulement. Multiplie aussi le bas par √x + 2. » ; (1/2) « Le dénominateur est √x + 2, pas √x : que vaut √4 + 2 ? » |

### Partie 6 · Encadrer, composer (scène `lim`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 18 `gendarmes` · Q · jeu `enc` | « Encadrer, composer » ; « Coincée » / sous-titre sans formule ; axes seuls, **ni bornes ni f tracées**. Texte et tex (deux rangées) : on ne connaît pas f ; pour x ≥ 1, (12x − 1)/(4x) ≤ f(x) ≤ (15x² + 2)/(5x²). | les deux bornes, l'aplat entre elles, f dedans ; `apres.tex` : le théorème d'[[encadrement]] (deux rangées) et « si f(x) ≥ g(x) et lim g = +∞, alors lim f = +∞ » ; `html` : la question 1-d du sujet 2020 N, Ex. 3, citée (§7.3) | « lim_{x→+∞} f(x) : » ✓ f tend vers 3 · ✗ f est bornée, sans limite (+11) · ✗ rien sans la formule de f (+11) |
| 19 `composee` · Q · jeu `comp` | « Une limite dans une limite » / « f(x) = √((9x + 1)/(x + 2)), en +∞ » ; **aucune courbe**. Texte : pose t = (9x + 1)/(x + 2) ; cherche où va t, puis où va √t. | `apres` : t → 9 (terme dominant), √t → √9 = 3 : limite d'une composée ; courbe et droite y = 3 | « lim_{x→+∞} f(x) = ? » ✓ 3 · ✗ 9 (+12) · ✗ +∞ (+13) |

### Partie 7 · Continuité en un point (scène `lim`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `continu-pari` · Q (1.2.1) · jeu `p3` | entièrement rédigée au §5.3 | | |
| 21 `continu-def` · sans action | la figure du `reveal` : trou (3 ; 4), point (3 ; 1). Texte : f est [[continuite\|continue en a]] quand elle est définie en a et que sa limite en a vaut f(a) ; p ne l'est pas en 3 ; avec p(3) = 4, elle le serait. tex lim_{x→a} f(x) = f(a). Une seule idée : la définition (la continuité admise des fonctions usuelles passe à `recoller`). | étiquettes « limite : 4 », « valeur : 1 » ; `fort` : « Continue en a : la limite en a existe et vaut f(a). » | |
| 22 `recoller` · Q (1.2.1) · jeu `s1` | « Deux formules, un point » / « s(x) = 2x + 5 si x < 1 ; s(x) = x² + a si x ≥ 1 » (deux rangées) ; le morceau gauche tracé jusqu'au cercle vide (1 ; 7), **le morceau droit caché**. | `seq` : `a` 0 → 6, le morceau droit monte et se recolle en (1 ; 7) ; `apres.tex` : s(1) = 1 + a ; lim_{1⁻} s = 7 ; lim_{1⁺} s = 1 + a ; 1 + a = 7 ; `apres.html` : « Les polynômes, les quotients de polynômes et √ sont continus là où ils sont définis (admis) : c'est pourquoi on obtient lim_{1⁻} s en remplaçant x par 1. » | « s est continue au point 1 pour… » ✓ a = 6 · ✗ a = 7 (+14) · ✗ a = 8 (S-1). Indices : (7) « s(1) se calcule avec x² + a : que vaut 1² + a ? » ; (8) « 1 + a = 7 : retranche 1 des deux côtés. » |
| 23 `droite` · Q (1.2.1) · jeu `q0` | « Continue à droite » / « q(x) = (x² + 3x)/(2x) si x > 0 » ; **aucune courbe**. Texte : q n'est définie que pour x > 0 ; on cherche q(0) pour que lim_{x→0⁺} q(x) = q(0) : q est alors continue à droite au point 0. **Forme d'exercice, pas question type du bac** (le sujet donne f(0) et demande de montrer la continuité) : la donner, ce serait afficher la réponse 3/2 avant la question. | `apres` : q(x) = x(x + 3)/(2x) = (x + 3)/2 → 3/2 ; la courbe et le point plein (0 ; 1,5) ; `html` : « Au bac, la valeur est donnée et l'on montre la continuité. Bac 2021 (problème, 1) : f(0) = 0 et f(x) = 2x ln x − 2x si x > 0 ; “Montrer que f est continue à droite au point 0.” » | « Quelle valeur donner à q(0) ? » ✓ 3/2 · ✗ 0 (I-fv) · ✗ 3 (+19) |

### Partie 8 · Retour à l'énigme

24 `retour-cuve` · D puis Q · entièrement rédigée au §5.2. Texte dépendant du pari `cuve-pari`
(« Tu avais parié que… »).

### Partie 9 · Au bac (voir §7 ; scène `lim`, jeux `bac21c`, `bac21h` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 25 `bac` · Q | « Au bac » ; scène : titre « Bac 2021, session normale », sous-titre « Exercice 1, question 1-c », axes sans courbe ; panneau : 1-c citée (§7.1) et l'encadré « admis ici ». | `apres` : « 1 − 4 + 3 = 0 et 1 − 1 = 0 : forme 0/0. » | « Premier geste ? » ✓ remplacer x par 0 pour lire la forme · ✗ conclure que la limite vaut 0 (I-fv) · ✗ mettre e^{2x} en facteur en haut et en bas (+8). Indices : (I-fv) « Le numérateur tend vers 0, mais le dénominateur aussi : lis la forme. » ; (+8) « x tend vers 0, pas vers l'infini : quel facteur s'annule ? » |
| 26 `bac-calc` · D commenté, une ligne choisie | la ligne 1 du §7.1 ; barème 0,5 cité | lignes 3 à 5 commentées ; à la fin, la courbe trouée en (0 ; −1) | « La ligne suivante ? » (ligne 2, la réutilisation de 1-a) ✓ e^{2x} − 4eˣ + 3 = (eˣ − 1)(eˣ − 3) · ✗ … = (eˣ + 1)(eˣ − 3) (+9) · ✗ … = (eˣ − 1)(eˣ + 3) (+9). Indice : « Pose t = eˣ, comme en 1-a : quelles sont les racines de t² − 4t + 3 ? » |
| 27 `bac-2` · Q | titre « Bac 2021, session normale », sous-titre « Problème, question 8-a » ; panneau : 8 et 8-a cités, la question 1 citée, l'encadré (§7.2) ; **h non tracée**. | `apres` : lim_{x→0⁻} h(x) = 0³ + 3 × 0 = 0 (polynôme) | « La première ligne de la copie ? » ✓ h(0) = 0³ + 3 × 0 = 0 · ✗ h(0) = 2 × 0 × ln 0 − 0 (+16) · ✗ h(0) n'est pas défini (I-dc) |
| 28 `bac-2-droite` · Q | même écran ; la ligne de `bac-2` et la limite à gauche écrites. | `apres` : « Pour x > 0, h(x) = f(x) : la question 1 donne la limite. » | « La ligne de la limite à droite ? » Trois chaînes de même forme et de longueur proche : ✓ lim_{0⁺} h = lim_{0⁺} f = f(0) = 0, par la question 1 · ✗ lim_{0⁺} h = lim 2x ln x − lim 2x = 0 × (−∞) : n'existe pas (+6) · ✗ lim_{0⁺} h = lim_{0⁺} f = −∞, car ln x → −∞ (+17). Les deux leurres concluent faux (B3). Indices : (+6) « 0 × (−∞) est une forme indéterminée : elle ne dit pas que la limite manque. Pour x > 0, h(x) = f(x) : que dit la question 1 ? » ; (+17) « ln x → −∞, mais 2x → 0 : la question 1 a déjà tranché. » |
| 29 `bac-2-fin` · Q | les trois lignes écrites. | h tracée (les deux morceaux se rejoignent en (0 ; 0)) ; barème 0,5 cité | « La conclusion ? » ✓ h(0) = lim_{0⁻} h = lim_{0⁺} h : h est continue au point 0 · ✗ h change de formule en 0 : h n'est pas continue au point 0 (I-dc) · ✗ h n'est continue qu'à gauche : la formule x³ + 3x s'arrête en 0 (I-lat). Les deux leurres concluent faux (B3) |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 30 `q1` · V · copie fautive | « Une copie : lim_{x→+∞} (x³ − 4x²) = “∞ − ∞” = 0. Son erreur ? » | `apres` : x³(1 − 4/x) → +∞ | ✓ « ∞ − ∞ » n'est pas 0 : x³ l'emporte, la limite est +∞ · ✗ aucune : deux infinis qui se soustraient s'annulent (B-1) · ✗ la limite est −∞ : le coefficient 4 l'emporte sur 1 (+18) |
| 31 `q2` · V · copie fautive | « f(x) = (x² + 2x − 3)/(x − 1) si x ≠ 1, et f(1) = 0. Une copie : “lim_{x→1} f(x) = f(1) = 0, donc f est continue au point 1.” Son erreur ? » | `apres` : (x − 1)(x + 3)/(x − 1) = x + 3 → 4 | ✓ la limite vaut 4, pas f(1) : f n'est pas continue au point 1 · ✗ aucune : la limite en 1 est toujours f(1) (I-pv) · ✗ la limite n'existe pas : en 1, c'est 0/0 (I-fv) |
| 32 `q3` · V · copie fautive | « Une copie : “lim_{x→2⁺} f(x) = +∞, donc la droite d'équation y = 2 est asymptote à la courbe (C).” Son erreur ? » (forme des sujets : « la droite (Δ) d'équation … est asymptote à la courbe (C) », 2022 N, problème, 3-a) | | ✓ l'asymptote est verticale : c'est la droite d'équation x = 2 · ✗ aucune : une limite infinie en 2 donne y = 2 (I-av) · ✗ il faut aussi la limite en +∞ pour conclure (I-av) |
| 33 `fin` · `end` | six lignes : une limite dit où va f(x), valeur prise ou non ; quatre formes indéterminées, partout ailleurs les règles ; à l'infini, le terme de plus haut degré ; en a, avec des polynômes, 0/0 cache (x − a) ; avec une racine, le conjugué le fait paraître ; non nul sur 0 : l'infini, avec un signe, asymptote x = a ; continue en a : lim_{x→a} f(x) = f(a), des deux côtés. Renvois piège par piège (§8). Leçon B annoncée. | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `trou` · pari de prédiction, figure-clé (étape 13)

- **Partie** : En un point : le facteur qui s'annule. **Scène** `lim`,
  `set: { f: 'trou', cb: 0, pts: 0, xa: 1, lect: 0, trou: 0, asy: 0 }`. Titre « f(2) n'existe pas » ;
  sous-titre « f(x) = (x² + x − 6)/(x − 2) ». Repère x ∈ [−1 ; 5], y ∈ [0 ; 8], gradué, aucune
  courbe. Avant : le `reveal` de `berkeley` (le rapport 6,1 ; 6,01 ; 6,001 et la ligne de Cauchy).
- **Angle** : `berkeley` a fait prédire où va un rapport 0/0 ; `trou` pose une autre question : une
  fonction **sans valeur** en 2 peut-elle avoir une limite en 2 ?
- **Texte** : « En 2, le numérateur vaut 4 + 2 − 6 = 0 et le dénominateur 2 − 2 = 0. f(2) n'existe
  pas. Mais tout près de 2, f(x) existe. »
- **Question** (`BET`) : « Quand x s'approche de 2, f(x)… » (aucune valeur précise dans les options :
  5 ne se calcule pas avant la révélation)
  1. « s'approche d'un nombre non nul » · fb : « C'est ce que montrent les valeurs : 4,99 à gauche,
     5,01 à droite. L'étape suivante dit pourquoi. »
  2. « s'approche de zéro » · fb : « 0/0 n'est pas un nombre : c'est la forme qu'on lit en remplaçant
     x par 2. Près de 2, le haut et le bas sont petits tous les deux, et leur quotient reste près de 5. »
  3. « n'a pas de limite en 2 » · fb : « La limite regarde les x proches de 2, jamais 2 lui-même :
     f(1,99) et f(2,01) existent, et elles se resserrent autour de 5. »
- **Indice** : sans objet (pari sans `ok`).
- **Révélation** : `pts` 0 → 1 ; `xa` 1 → 1,99 en 1 600 ms (le point de gauche part de x = 1, celui de
  droite de x = 3, symétriques par rapport à 2) ; `lect` 0 → 1 : « f(1,99) = 4,99 », « f(2,01) =
  5,01 » ; `trou` 0 → 1 : cercle vide en (2 ; 5) ; l'étiquette « f(2) n'existe pas : un trou » paraît
  en dernier. **`cb` reste à 0** : la droite y = x + 3 ne se trace qu'à l'`apres` de `factoriser`,
  sinon elle donnerait le facteur (x + 3) à lire.
- **Après** (`fort`) : « En 2, f n'a pas de valeur. Près de 2, elle a une limite. »
- Conceptions : (2) I-fv ; (3) I-pv (leurre principal). Le trou revient dans `continu-pari` (20), où il
  est bouché par une valeur fausse.

### 5.2 `retour-cuve` · dérivation avec une ligne choisie (étape 24)

- **Partie** : Retour à l'énigme. **Scène** `lim`, `set: { f: 'cuve', cb: 1, dz: 1000, asy: 1, ecart: 1 }` :
  la courbe, la droite y = 30, un segment vertical entre elles à t = 100 étiqueté « 30 − C(t) »,
  **sans valeur** (à t = 100 l'écart vaut 2,73 g/L, visible à 390 px ; à t = 1 000, 0,3 g/L ne se
  verrait pas). Avant : `droite`.
- **Texte** : « Trois questions restaient : pourquoi 30 ? pourquoi jamais 30 ? comment le savoir sans
  calculer C(100 000) ? Tu avais parié que la concentration… » (fin dépendant du pari `cuve-pari`).
- **`deriv`** :
  1. C(t) = 300t/(10t + 100) · r : « l'énigme, termes rangés par degré : une forme ∞/∞ »
  2. lim_{t→+∞} C(t) = 300/10 = 30 · r : « le quotient des termes de plus haut degré »
  3. 30 − C(t) = (30(10t + 100) − 300t)/(10t + 100) · r : « pour savoir de quel côté de 30 est C(t),
     on étudie le signe de l'écart 30 − C(t) »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 3ᵉ ligne) : « La ligne suivante ? »
  1. ✓ « 30 − C(t) = 3000/(10t + 100) » · fb : « Oui : 30 × 100 = 3 000, et 300t − 300t = 0. Ce
     nombre est positif pour tout t : C(t) reste sous 30. »
  2. ✗ « 30 − C(t) = −3000/(10t + 100) » · fb : « Le signe s'est perdu en développant : 30 × 100 =
     +3 000. » · indice : « À t = 0, C(0) = 0 : que vaut 30 − C(0) ? »
  3. ✗ « 30 − C(t) = 100/(10t + 100) » · fb : « Tu as multiplié 10t par 30, mais pas 100. » · indice :
     « Développe 30 × (10t + 100) terme à terme. »
- **Après** : `tex` 30 − C(t) = 3000/(10t + 100) > 0 ; `html` : « L'écart tend vers 0 : C(t) s'approche
  de 30 sans jamais l'atteindre. Et 30 vient de 300t/10t : à la longue, la cuve ne contient presque que
  l'eau versée, à 30 g/L. » ; le segment reçoit sa formule. `fort` : « Une limite se démontre : sans
  tableau, sans calculatrice. »
- Conceptions : (2) S-1 ; (3) +15. Retour au pari `cuve-pari` (+4, +5).

### 5.3 `continu-pari` · question, le piège « la limite est la valeur » (étape 20)

- **Partie** : Continuité en un point. **Scène** `lim`, `set: { f: 'p3', cb: 0, pt: 1, trou: 0 }`.
  Titre « Une fonction définie en 3 » ; sous-titre sur deux rangées « p(x) = (x² − 2x − 3)/(x − 3) si
  x ≠ 3 » / « p(3) = 1 ». Repère x ∈ [−1 ; 6], y ∈ [−1 ; 7] ; seul le point plein (3 ; 1). Avant :
  `composee`.
- **Texte** : « Cette fois, p a une valeur en 3 : p(3) = 1. » Rien de plus : la question tranche
  (une phrase sur « l'autre formule » écarterait d'avance le leurre « elle vaut 1 », B1).
- **Question** (Q) : « lim_{x→3} p(x) : »
  1. ✓ « elle vaut 4 » · fb : « Oui : x² − 2x − 3 = (x − 3)(x + 1), donc p(x) = x + 1 pour x ≠ 3, qui
     s'approche de 4. »
  2. ✗ « elle vaut 1 » · fb : « 1 est la valeur en 3. La limite regarde les x proches de 3, jamais 3
     lui-même. » · indice : « Pour x proche de 3 mais x ≠ 3, quelle formule donne p(x) ? »
  3. ✗ « elle n'existe pas » · fb : « Changer de formule en 3 n'empêche pas la limite d'exister : seuls
     comptent les x proches de 3. » · indice : « Pour x ≠ 3, factorise x² − 2x − 3 : 3 en est une
     racine. » (sans calcul décimal : en SM, pas de calculatrice)
- **Révélation** : `cb` 0 → 1 (la droite y = x + 1, interrompue en 3) ; `trou` 0 → 1 (cercle vide en
  (3 ; 4)).
- **Après** : « La limite et la valeur diffèrent : la courbe saute du trou au point isolé. » (le `fort`
  est réservé à `continu-def`).
- Conceptions : (2) I-pv ; (3) I-dc. Capacité `1.2.1`.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/limites-continuite/items.yaml` (I-, préfixe
`mc.math.maths_limites_continuite.`) ; bible A2 (B-) ; ajoutées ici (+), avec leur raison ; S-1 (signe,
comme en `rlc-libre.md`). **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| I-pv | confond ce qui se passe au point et près du point | items `confond-point-et-voisinage` | `trou` (pari), `continu-pari`, `q2` ; gabarit 5 |
| I-lat | conclut sans comparer les deux limites latérales | items `limite-laterale-non-verifiee` | `bac-2-fin` ; gabarits 4, 7, 8 |
| I-sg | déclare indéterminée (ou sans limite) une forme déterminée | items `sur-generalise-forme-indeterminee` | `signe-zero` (« elle n'existe pas »), `fi-nom` (deux leurres) ; gabarits 1, 3 |
| I-fv | traite une forme indéterminée comme une valeur (0/0 = 0, 0/0 = 1, ∞/∞ = 1) | items `forme-indeterminee-traitee-comme-valeur-litterale` | `berkeley` (pari), `trou`, `quotient`, `droite`, `bac`, `q2` |
| I-dc | applique mal la définition de la continuité (changer de formule ⇒ discontinu, ou non défini) | items `definition-continuite-mal-appliquee` | `continu-pari`, `bac-2`, `bac-2-fin` ; gabarit 4 |
| I-av | asymptote verticale écrite y = a, ou croit qu'il faut la limite à l'infini | items `asymptote-verticale-mal-identifiee` | `q3` (deux leurres) ; gabarit 3 |
| I-pa | parité de l'exposant ou signe du coefficient dominant mal gérés | items `parite-signe-terme-dominant-mal-geree` | `dominant` ; gabarit 1 |
| B-1 | « ∞ − ∞ = 0 », « 0 × ∞ = 0 » | bible A2 | `trois-formes`, `dominant`, `q1` |
| B-4 | définie en a, donc continue en a | bible A2 (« le saut, le trou ») | `continu-pari` (le point isolé), `q2` |
| +1 | limite en 0 confondue avec la limite en +∞ (1/x → 0) | ajoutée : question-test de la bible | `sav-test` |
| +2 | le signe du côté ignoré (0⁺ lu 0⁻ ; « non nul sur 0 » sans signe) | ajoutée | `sav-test`, `signe-zero` ; gabarit 3 |
| +3 | seul le sel s'accumule : le volume oublié ou mal compté | ajoutée : prépare `cuve-pari` | `cuve` |
| +4 | croissante, donc tend vers +∞ | bible A1, transposée | `cuve-pari` |
| +5 | une limite est une valeur atteinte, puis gardée | ajoutée | `cuve-pari` ; contredite par `retour-cuve` |
| +6 | une forme indéterminée n'a pas de limite | ajoutée | `trois-formes`, `bac-2-droite` |
| +7 | le quotient des termes constants pris pour la limite (à l'infini, ou en un point où il ne dit rien) | ajoutée | `quotient`, `rappel`, `zero-zero` ; gabarits 1, 2 |
| +8 | le terme dominant appliqué en un point fini | ajoutée | `zero-zero`, `bac` ; gabarit 2 |
| +9 | factorisation aux signes des racines faux (somme ou produit des racines lus sans signe) | ajoutée | `factoriser` (deux leurres), `bac-calc` (deux leurres) |
| +10 | le conjugué multiplié en haut seulement | ajoutée | `conjugue` ; gabarit 2 |
| +11 | encadrer, c'est seulement borner ; sans la formule, rien | ajoutée | `gendarmes` ; gabarits 6, 8 |
| +12 | la fonction extérieure oubliée (la racine) | ajoutée | `composee` |
| +13 | le dénominateur ignoré (« 9x + 1 → +∞, donc +∞ ») | ajoutée | `composee` |
| +14 | le paramètre égalé à la limite d'un seul morceau | ajoutée | `recoller` ; gabarits 4, 8 |
| +15 | la distribution incomplète | ajoutée | `retour-cuve` |
| +16 | la mauvaise formule au point de jonction | ajoutée | `bac-2` ; gabarit 7 |
| +17 | une question précédente non réutilisée (la limite refaite, et ratée, au lieu de citer la question 1) | ajoutée, proche de la bible §1 point 5 | `bac-2-droite` ; gabarit 7 |
| +18 | le plus grand coefficient l'emporte, au lieu du plus haut degré | ajoutée | `q1` |
| +19 | un terme ou un facteur perdu en simplifiant (le 2 de (x + 3)/2 ; le +2 du conjugué) | ajoutée | `droite`, `conjugue` ; gabarits 2, 5 |
| +20 | 0/0 lu comme un nombre non nul divisé par 0 : l'infini | ajoutée : distingue « 0/0 » de « 3/0 » (`signe-zero`) | `berkeley` |
| +21 | les degrés ignorés : le quotient des coefficients de tête pris pour la limite quand les degrés diffèrent | ajoutée | `rappel` ; gabarit 1 |
| S-1 | un signe perdu (terme déplacé, signe perdu en développant) | `rlc-libre.md` | `recoller`, `retour-cuve` ; gabarits 4, 8 |

**Un leurre principal par pari** (B5 : une conception par pari) : `cuve-pari` +4 (et +5) ;
`trois-formes` B-1 ; `berkeley` I-fv ; `trou` I-pv.

**Conceptions de la fiche et d'`items.yaml` laissées à la leçon B** (B5 s'y appliquera) : bible « le
TVI donne l'unicité », « oublier la continuité dans la justification du TVI » ; items
`tvi-hypotheses-ou-conclusion-mal-cernees`, `image-segment-ordre-des-bornes-recopie`,
`image-segment-extremum-interieur-oublie`, `dichotomie-moitie-sans-changement-de-signe`. **Hors cadre**
(§1.3) : les cinq `trig-*`. Toutes les autres conceptions de la fiche A2 et d'`items.yaml` ont un
leurre ici.

---

## 7. Au bac (B6)

Deux extraits d'un même sujet : **bac SExp 2021, session normale (NS 22F, 3 h, coefficient 7, commun à
PC et SVT)**. Statut « vérifié » dans les deux fichiers (`limites-continuite.md` l. 79-116 ;
`fonction-logarithme.md` l. 57-105). Les énoncés se copient mot pour mot depuis ces fichiers ; rien
ici ne les reformule.

### 7.1 L'exemple commenté : Exercice 1, question 1-c (0,5 point, barème imprimé)

Texte affiché, copié de `limites-continuite.md` l. 113 et 115 : « 1. a) (0,5) Résoudre dans ℝ
l'équation : e^{2x} − 4e^x + 3 = 0 » ; « c) (0,5) Calculer lim_{x→0} (e^{2x} − 4e^x + 3)/(e^{2x} − 1) ».

**Encadré « admis ici »** (hors de l'énoncé, ainsi titré) : « Tu verras la fonction exponentielle plus
tard. Ici, il suffit de : e⁰ = 1 ; eˣ tend vers 1 quand x tend vers 0 ; eˣ ≠ 1 si x ≠ 0 ;
e^{2x} = (eˣ)². La question 1-a se traite en posant t = eˣ. » (Seules les propriétés de eˣ : la
factorisation de t² − 4t + 3 est la ligne que l'élève choisit.)

- `bac` : le premier geste (Q, §4).
- `bac-calc` (D commenté, une ligne choisie, B3) :
  1. en 0 : 1 − 4 + 3 = 0 et 1 − 1 = 0 : forme 0/0 · r : e⁰ = 1
  2. **choisie** (§4) : e^{2x} − 4eˣ + 3 = (eˣ − 1)(eˣ − 3) · r : question 1-a, avec t = eˣ (deux rangées)
  3. e^{2x} − 1 = (eˣ − 1)(eˣ + 1) · r : a² − b²
  4. pour x ≠ 0, le quotient vaut (eˣ − 3)/(eˣ + 1) · r : eˣ − 1 ≠ 0, on simplifie (deux rangées)
  5. lim_{x→0} = (1 − 3)/(1 + 1) = −1 · r : t = eˣ → 1, limite d'une composée (`composee`)
  Barème : « 1-c : 0,5 point (barème imprimé du sujet) ». La réponse −1 n'est proposée dans aucune
  option (la question `bac` porte sur le geste).

### 7.2 Le second exemple, que l'élève complète : Problème, question 8-a (0,5 point, barème imprimé)

Texte affiché, copié de `fonction-logarithme.md` l. 84, 87, 102 et 103 : « Soit la fonction f définie
sur [0, +∞[ par : f(0) = 0 et f(x) = 2x ln x − 2x si x > 0 » ; « 1. (0,5) Montrer que f est continue à
droite au point 0. » ; « 8. On considère la fonction h définie sur ℝ par h(x) = x³ + 3x ; x ≤ 0 /
h(x) = 2x ln x − 2x ; x > 0 » (accolade du sujet) ; « a) (0,5) Etudier la continuité de h au point 0 »
(« Etudier » sans accent, comme le scan).

**Encadré « admis ici »** : « ln x tend vers −∞ quand x tend vers 0⁺ (leçon logarithme). La question 1
est supposée traitée. »

L'élève choisit trois lignes : `bac-2` (h(0)), `bac-2-droite` (la limite à droite par la question 1),
`bac-2-fin` (la conclusion des deux côtés). Chaque leurre y conclut faux (B3). Le geste du sujet est celui de la bible (§1 point 5) : la
question 1 donne le résultat de 8-a à droite, et l'élève qui ne connaît pas encore ln peut conclure.

### 7.3 Les autres sujets transcrits sur la notion (pour les gabarits et la leçon B)

- SExp 2020 N, Ex. 3, 1-d (1 point) : « Montrer que pour tout x de [1,+∞[, 0 ≤ (ln x)³/x² ≤ 8/√x et
  en déduire lim_{x→+∞} (ln x)³/x² » (`limites-continuite.md` l. 73) → `gendarmes` (`html`), gabarit 6.
- SExp 2019 N, problème, 1 (0,5) : « Calculer lim_{x→0, x>0} f(x) puis interpréter le résultat
  géométriquement » (`fonction-logarithme.md` l. 30) → forme de question du gabarit 3.
- SExp 2021 N, Ex. 1, 2 ; 2024 N, problème, II 3-c ; 2020 N, problème, 6 ; SM 2019 N, Ex. 4, I 2-c
  → leçon B.
- SExp 2022 N, problème, 1 à 3-b (limites, f(x)/x, asymptote oblique) → leçon de dérivation et
  d'étude ; la question 1 sert de forme au gabarit 7 pour les limites aux bornes.

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Aucune phrase sur ce que « le
correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/limites.js`), huit gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Formulations** : celles des sujets, « Etudier la continuité de f au point
a », « Montrer que f est continue à droite au point 0 », « la droite d'équation x = a est asymptote à
la courbe (C) » ; « continue en a » reste permis dans les `fb` et les explications. **Capacités** : `sexp` et `sm` déclarés ensemble, les libellés de `1.2.1`
étant identiques ; aucun gabarit filtré par filière. **Rejet** : tirage rejeté si un leurre égale la
réponse ou un autre leurre (à 10⁻⁹ près). **Saisie** : fraction exacte ou décimal, tolérance absolue
0,005, toujours inférieure à |réponse| ; **une réponse 0 ou infinie se demande en QCM**. Aucune
question ne redonne la valeur qu'une question précédente fait trouver.

**Niveaux** : les trois habiletés des cadres, **H1** « Application directe des connaissances »,
**H2** « Evoquer et appliquer des connaissances non explicites […] dans une situation habituelle »,
**H3** « Traiter des situations inhabituelles par synthèse » (`maths-sexp.yaml` l. 23-25,
`maths-sm.yaml` l. 21-23). **Poids de tirage** : SExp (PC, SVT) H1 50 / H2 35 / H3 15 ; SM 40 / 40 / 20
(le poids d'un niveau se répartit également entre ses gabarits). H1 : 1, 2 (a) ; H2 : 2 (b), 3, 4, 5,
6, 7 ; H3 : 8 seul. Le classement en niveau est une lecture de l'auteur [DÉDUIT], à relire.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (calcul, id) |
|---|---|---|---|---|---|
| 1 | `lim-infini` | H1 | P de degré m ∈ {2, 3}, ou P/Q de degrés m, n ∈ {1, 2, 3} ; coefficients dominants a, d ∈ {−6…6}∖{0}, autres ∈ {−9…9} ; borne ±∞ ; une fois sur deux, l'interprétation (y = a/d si m = n). Réponse : m > n, l'infini de signe sign(a/d) × sign(borne)^{m−n} ; m = n, a/d ; m < n, 0 (QCM) | `sexp 1.2.1`, `1.2.22` ; `sm 1.2.1`, `1.3.16` | 1 (I-fv) ; c/e, quotient des termes constants (+7) ; a/d quand m ≠ n (+21) ; l'infini opposé (I-pa) ; « forme indéterminée » (I-sg) ; 0 pour un polynôme (B-1). **Rejet** : a = d (réponse 1 = leurre I-fv), c/e = a/d |
| 2 | `lim-zero-zero` | H1 (a), H2 (b) | (a) N = (x − r)(x − s), D = (x − r)(x − u), r ∈ {−3…4}, s, u ∈ {−5…5} distincts de r et entre eux, présentés développés ; réponse (r − s)/(r − u) ; (b) (√(x + k) − c)/(x − r), c ∈ {1, 2, 3, 4}, k = c² − r ; réponse 1/(2c). **(b) est un entraînement, pas une forme du bac** : aucun sujet transcrit n'utilise la quantité conjuguée (recherche « conjugu » dans `docs/sujets/maths` : seuls les complexes répondent) ; `sujet` le dit | `sexp 1.2.1` ; `sm 1.2.1` | 0 (I-fv) ; 1, quotient des coefficients dominants (+8) ; s/u, quotient N(0)/D(0) (+7) ; (b) 1, conjugué en haut seulement (+10) ; 1/c, le 2 oublié (+19). **Rejet** : s/u = (r − s)/(r − u) |
| 3 | `lim-signe-asymptote` | H2 | f(x) = (αx + β)/(x − a), a ∈ {−4…4}, α ∈ {−3…3}∖{0}, β ∈ {−9…9}, αa + β ≠ 0 ; lim en a⁻, a⁺, ±∞ ; « Calculer … puis interpréter le résultat géométriquement » (forme 2019 N, problème, 1) ; QCM | `sexp 1.2.1`, `1.2.22` ; `sm 1.2.1`, `1.3.16` | signe opposé (+2) ; « forme indéterminée » (I-sg) ; « la droite d'équation y = a est asymptote à la courbe (C) » (I-av) ; « … d'équation x = α … » ; « pas d'asymptote : les deux côtés diffèrent » (I-av). **Rejet** : a = α |
| 4 | `continuite-morceaux` | H2 | s(x) = kx + b si x < a, p₂(x) + m si x ≥ a ; k ∈ {−4…4}∖{0}, b ∈ {−6…6}, p₂ ∈ {x², −x², 2x, x² − x}, a ∈ {−2…3} ; (a) « Déterminer m pour que s soit continue au point a », m = ka + b − p₂(a) ; (b) m tiré, « Etudier la continuité de s au point a » : choisir la ligne qui conclut | `sexp 1.2.1` ; `sm 1.2.1` | m = ka + b (+14) ; m = ka + b + p₂(a) (S-1) ; « tout m » (I-dc) ; « jamais : deux formules » (I-dc) ; une seule limite latérale (I-lat). **Rejet** : p₂(a) = 0. Réponse 0 : QCM |
| 5 | `continuite-droite` | H2 | f(x) = N(x)/D(x) pour x > a (famille (a) du gabarit 2, ou x(px + q)/(rx) en a = 0), f(a) = c donné ou à trouver ; forme 2021 N, problème, 1 (« Montrer que f est continue à droite au point 0 ») avec des fonctions polynômes ou rationnelles | `sexp 1.2.1` ; `sm 1.2.1` | 0 (I-fv) ; c donné pris pour la limite (I-pv) ; simplification incomplète (+19). **Rejet** : c = la limite quand la réponse attendue est « non continue » |
| 6 | `encadrement` | H2 | (a) bornes (qℓx − p)/(qx) et (sℓx² + r)/(sx²), ℓ ∈ {−3…5}, p, r ∈ {1…5}, q, s ∈ {2…5}, réponse ℓ ; (b) f(x) ≥ g(x), g polynôme → +∞ ; (c) 0 ≤ f(x) ≤ k/x ou k/x² (forme 2020 N, Ex. 3, 1-d), réponse 0 en QCM ; une fois sur cinq, bornes de limites différentes : la bonne réponse est « on ne peut pas conclure » | `sexp 1.2.1` ; `sm 1.2.1` [DÉDUIT] | « bornée, sans limite » (+11) ; « rien sans la formule » (+11) ; la limite d'une seule borne (+11) |
| 7 | `probleme-limites` | H2 (situation habituelle : forme d'un sujet) | forme 2021 N, problème (1 et 8-a), pièces polynômes et rationnelles : h(x) = P(x) si x ≤ a, R(x) si x > a, R de forme 0/0 en a ; enchaîné : limites en ±∞ et interprétation (forme 2022 N, problème, 1) → lim_{a⁺} h → « Etudier la continuité de h au point a » ; une fois sur deux, un paramètre m | `sexp 1.2.1`, `1.2.22` ; `sm 1.2.1`, `1.3.16` | toutes celles des gabarits 1 à 5, dont +16, +17, I-lat |
| 8 | `continuite-encadrement` | H3 (synthèse : encadrement + continuité + paramètre, sans découpage en sous-questions) | f(x) = P(x) + m si x ≤ 0, P ∈ {x² + kx + b, kx + b}, k ∈ {−4…4}, b ∈ {−6…6}∖{0} ; pour x > 0, f n'est connue que par ℓ − px ≤ f(x) ≤ ℓ + qx² sur ]0, 1], ℓ ∈ {−3…5}, p, q ∈ {1…5}. Une seule question : « Déterminer m pour que f soit continue au point 0. » Réponse m = ℓ − b (P(0) = b) ; QCM si la réponse est 0 | `sexp 1.2.1` ; `sm 1.2.1` | ℓ, P(0) oublié (+14) ; ℓ + b (S-1) ; « impossible sans la formule de f » (+11) ; « tout m : la limite à gauche suffit » (I-lat). **Rejet** : b = 0 ; ℓ − b égal à un leurre |

Toutes les capacités déclarées sont enseignées (B7) : `1.2.1` partout ; `1.2.22`/`1.3.16` pour les
seules asymptotes horizontales et verticales (`nom-limite`, `signe-zero`, `quotient`, `q3`). La
composée est enseignée (`composee`) mais testée seulement au bac commenté. **Renvois de `fin`** :
« ∞ − ∞ », ∞/∞, terme dominant → 1 ; 0/0, conjugué → 2 ; non nul sur 0, asymptotes → 3 ; deux formules
→ 4 ; continuité à droite → 5 ; encadrement → 6 ; un début de problème → 7 ; encadrement et
continuité ensemble → 8.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Énigme** : C(t) = 300t/(100 + 10t). C(40) = 12 000/500 = 24 ; leurres 12 000/100 = 120 (volume de
départ seul) et 12 000/140 = 85,71 (volume 100 + t). C(100) = 30 000/1 100 = 27,273 ; C(1 000) =
300 000/10 100 = 29,703 ; C(10 000) = 3 000 000/100 100 = 29,9700 ; C(100 000) = 3·10⁷/1 000 100 =
29,99700. Écart 30 − C(t) = 300/(t + 10) : 15 ; 2,727 ; 0,2970 ; 0,02997 ; 0,0029997 (affichés 15 ;
2,73 ; 0,297 ; 0,0300 ; 0,00300). **Retour** : 30(10t + 100) − 300t = 3 000, d'où 3000/(10t + 100) ;
leurres −3000/(10t + 100) (signe perdu en développant), 100/(10t + 100) (300t + 100 − 300t). Indice : à
t = 0, 3000/100 = 30 = 30 − C(0) ✓, −30 ✗, 1 ✗. Segment de `retour-cuve` à t = 100 : 300/110 = 2,727,
fenêtre t ∈ [0 ; 1 000].

**Berkeley** : ((3 + o)² − 9)/o = (6o + o²)/o = 6 + o (o ≠ 0) : 6,1 ; 6,01 ; 6,001. Leurres « 0 »
et « grandit sans fin » : aucune lecture ne les soutient après la révélation.

**Liste `f` de la scène `lim`, et réponses** :
- `inv2` (x + 1)/(x − 2) : f(1,99) = 2,99/(−0,01) = −299 ; f(2,01) = 3,01/0,01 = 301.
- `fi1` x² − x : 9 900 (x = 100), 999 000 (x = 1 000). `fi2` x − x² : −9 900, −999 000. `fi3`
  √(x² + 4x) − x : √10 400 − 100 = 1,9804 ; √1 004 000 − 1 000 = 1,9980 ; limite 2 (= 4/(√(1 + 4/x) + 1)).
- `dom` −2x³ − 4x² + 1 : f(−10) = 2 000 − 400 + 1 = 1 601 ; f(−100) = 1 960 001 ; limite +∞ ; leurres
  −∞, 0.
- `quot` (12x² − x)/(4x² + 5) : f(10) = 1 190/405 = 2,938 ; f(100) = 119 900/40 005 = 2,9971 ; limite
  3 ; leurres 1, 0 (= 0/5). Quotient des coefficients en x : −1/0, sans valeur ; aucun calcul faux
  courant ne donne 3.
- `rappel` (10x + 7)/(2x² − 3) : 10x/(2x²) = 5/x → 0 ; leurres 10/2 = 5 (degrés ignorés), 7/(−3) = −7/3.
- `trou` (x² + x − 6)/(x − 2) = x + 3 (x ≠ 2) : 4,99 et 5,01 ; limite 5. Leurres de factorisation :
  (x − 2)(x − 3) = x² − 5x + 6 (autre racine 6/2 = 3, signe du produit −6 perdu) ; (x − 2)(x + 1) =
  x² − x − 2 (autre racine prise par la somme 2 + r = 1 au lieu de −1). **Pourquoi pas x² − 4** : (x² − a²)/(x − a)
  « simplifié terme à terme » donne x + a, la bonne réponse par un calcul faux ; écarté.
- `zz` (x² − 5x + 6)/(x² − 4) = (x − 3)/(x + 2) → −1/4 ; leurres 1 (coefficients dominants, et aussi
  « barrer les x² » : (−10 + 6)/(−4) = 1) ; quotient des termes constants 6/(−4) = −3/2.
- `conj` (√x − 2)/(x − 4) = 1/(√x + 2) → 1/4 ; leurres 1 ((x − 4)/(x − 4)), 1/√4 = 1/2 (le +2 perdu).
- `bac-calc`, ligne 2 : (eˣ + 1)(eˣ − 3) = e^{2x} − 2eˣ − 3 ; (eˣ − 1)(eˣ + 3) = e^{2x} + 2eˣ − 3 ; aucun
  ne vaut e^{2x} − 4eˣ + 3, et aucun ne se simplifie avec e^{2x} − 1 = (eˣ − 1)(eˣ + 1) vers −1.
- `bac-2-droite` : « 0 × (−∞) : n'existe pas » et « −∞ » sont faux, la limite vaut 0.
- `enc` bornes (12x − 1)/(4x) = 3 − 1/(4x) et (15x² + 2)/(5x²) = 3 + 2/(5x²) ; f tracée :
  3 − (sin x)²/(4x), comprise entre les deux pour x ≥ 1 (non affichée).
- `comp` √((9x + 1)/(x + 2)) : x = 100, √(901/102) = 2,972 ; limite 3 ; leurres 9, +∞.
- `p3` (x² − 2x − 3)/(x − 3) = x + 1 (x ≠ 3), p(3) = 1 : limite 4 ; p(2,9) = 3,9, p(3,1) = 4,1.
- `s1` 2x + 5 (x < 1), x² + a (x ≥ 1) : lim_{1⁻} = 7, s(1) = 1 + a, a = 6 ; leurres 7, 8 (1 + a = 7 lu
  a = 7 + 1). **Pourquoi pas 2x + 1** : avec kx + 1, la réponse a = k est un coefficient affiché.
- `q0` (x² + 3x)/(2x) = (x + 3)/2 → 3/2 ; leurres 0, 3.
- `bac21c` (e^{2x} − 4eˣ + 3)/(e^{2x} − 1) = (eˣ − 3)/(eˣ + 1) → −1 ; trou en (0 ; −1). Calculs faux
  testés : « 0/0 = 1 » → 1 ; terme dominant e^{2x}/e^{2x} → 1 ; termes constants 3/(−1) → −3 ; aucun ne
  donne −1.
- `bac21h` : x³ + 3x (x ≤ 0), 2x ln x − 2x (x > 0) ; h(0) = 0 ; à x = 0,01 : 0,02 × (−4,605) − 0,02 =
  −0,112.
- `q2` (x² + 2x − 3)/(x − 1) = x + 3 → 4. `q1` x³ − 4x² → +∞.

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse de sa question, ni n'y mène
par une ligne fausse (B3, `bac-2-droite` et `bac-2-fin` compris) ; aucune bonne réponse n'est un
nombre affiché avant elle (`cuve` : axe C non gradué ; `trou` : options sans valeur précise). L'option « 3 » de `quotient` a été
obtenue en changeant les coefficients : (6x² − x)/(3x² + 2) montrait sa réponse dans l'énoncé.
`rappel` a pour réponse 0, seule bonne réponse 0 de la leçon ; les bonnes réponses entières (3, 5 en
`factoriser`, 6 en `recoller`) cassent la règle devinable « jamais 0, jamais 1, prends la fraction ».

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `berkeley` (pari, tag `1734`) | **Affiché** : dans *The Analyst* (1734), George Berkeley reprend le calcul de Newton : un accroissement o, une division par o, puis o qu'on laisse s'évanouir ; il objecte qu'on suppose d'abord o non nul, puis nul, et qu'on garde le résultat de la première supposition. La leçon montre le cas n = 2 de son exemple xⁿ, en discours rapporté (pas de guillemets), et l'objection résumée en « quand o devient nul, ce rapport s'écrit 0/0 ». **Construction de la leçon, non attribuée** : x = 3 et les trois valeurs de o du pari (le texte le dit). **Non affiché** : « Ghosts of departed Quantities » (§XXXV), le titre d'évêque | [*The Analyst*, Wikisource](https://en.wikisource.org/wiki/The_Analyst:_a_Discourse_addressed_to_an_Infidel_Mathematician) (lu le 2026-12-06 : §XIII-XIV, §XXXV, page de titre « 1734 ») | [V] pour le contenu ; le §XIV n'a été lu qu'en résumé (§9.3 point 1) |
| 2. `berkeley` (`reveal`) et fiche de mot `limite` | Cauchy, *Cours d'analyse* (1821), définit la limite : des valeurs qui s'approchent indéfiniment d'une valeur fixe, jusqu'à en différer aussi peu qu'on veut. Affiché en paraphrase : « Cauchy, 1821 : o s'approche de 0 sans jamais valoir 0 » | [« A cognitive analysis of Cauchy's conceptions of function, continuity, limit, and infinitesimal… », arXiv 1401.1468](https://arxiv.org/pdf/1401.1468) (citation du texte français ; auteurs non relevés) ; [Wikipédia, *Cours d'analyse*](https://en.wikipedia.org/wiki/Cours_d%27analyse) | [S] : texte de 1821 non lu |
| 3. aucune | Zénon, Bolzano, Hermite (bible A2) : Bolzano revient à la leçon B ; Zénon et Hermite ne servent aucun pari ici (B8) | bible A2 | non utilisés |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Berkeley** : le texte intégral du §XIV n'a pas été cité (outil limité aux résumés) ; la
   paraphrase affichée doit être relue contre le texte de Wikisource avant mise en ligne. « Évêque »
   n'est pas affiché (non vérifié ici).
2. **Cauchy 1821** : la définition est connue par une source secondaire ; seule une paraphrase s'affiche.
3. **Le programme de 1ère Bac** (opérations sur les limites, formes indéterminées, limites
   trigonométriques) : non vérifié ; la leçon réenseigne tout ce qu'elle utilise.
4. **Encadrement, continuité à droite, prolongement** : le cadre 2025 ne les nomme pas
   ([DÉDUIT] de `1.2.1` et des sujets 2020 N, Ex. 3, 1-d et 2021 N, problème, 1) ; à confirmer dans le
   programme officiel (pas le cadre d'examen). La composée n'est plus dans cette liste : `sm 1.2.2`,
   `sexp 1.2.22` et `sm 1.3.16` la nomment (§1.3). Le prolongement (`droite`) est donné comme exercice,
   pas comme question type du bac.
5. **L'encadré « admis ici »** des deux exemples du bac : il n'est pas dans le sujet ; il doit être
   visiblement séparé de l'énoncé.
6. **Les transcriptions** : je me suis fié à leur statut « vérifié » ; je n'ai pas relu les scans.
7. **Sujets SM** : aucun sujet SM transcrit n'isole limites et continuité ; les formes SM (sans
   calculatrice, rédaction plus exigeante) ne sont pas confirmées par un sujet.
8. **Leurres repris d'une donnée affichée** (§4, en tête) : interprétation de la règle à confirmer
   (§10 point 8).
9. **La limite d'une scène de 390 px** pour l'encart de `trois`, le sous-titre de `continu-pari`, le
   tableau des cas déterminés de `fi-nom` et les trois lectures de `berkeley` : à regarder sur les
   captures.
10. **Les limites trigonométriques** : exclues sur une lecture des cadres [DÉDUIT], et aucun sujet
    transcrit ne contient de lim avec sin, cos ou tan. Mais `sexp 1.2.22` et `sm 1.3.16` citent la
    « périodicité », ce qui suppose des fonctions trigonométriques au programme : à confirmer dans le
    programme officiel (surtout en SM) avant de supprimer pour de bon les cinq conceptions `trig-*`.
11. **Les niveaux H1/H2/H3 des gabarits** (§8) et la nature « inhabituelle » du gabarit 8 : lecture de
    l'auteur, à relire.
12. **Les conceptions +20 et +21** sont ajoutées par ce plan, sans source dans la fiche ni dans
    `items.yaml` ; leur fréquence réelle n'est pas mesurée.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **Le découpage** : leçon A `/pilote/limites` (ce plan, 33 étapes), leçon B `/pilote/tvi`
   (continuité sur un intervalle, aussi en SExp ; image, TVI, unicité ; dichotomie SM), même dossier
   de contenu. La file Antigravity n'a qu'une ligne (« `limites` ») : sans une ligne pour la leçon B,
   `sexp 1.2.2`-`1.2.4` et `sm 1.2.2`-`1.2.5` restent sans leçon. **À trancher avant de livrer la
   leçon A.**
2. **`lim`** : copie adaptée de `expo` et `course` (points, trou, asymptotes, fenêtre élargie, bande,
   morceau à paramètre), ou type nouveau ? Je la tiens pour une copie adaptée lourde.
3. **L'énigme n'est pas historique** (la cuve, situation modèle sans source à citer) ; l'histoire est
   Berkeley, en partie 5. D'accord ?
4. **Les exemples du bac touchent eˣ et ln**, qui viennent après. Encadré « admis ici » (choisi), ou un
   « exercice type » sans eˣ, qui ne serait pas un sujet réel ?
5. **Encadrement, continuité à droite** gardés malgré le silence du cadre (§1.3) : d'accord ? (La
   composée est nommée par le cadre.)
6. **Le conjugué** : une étape (`conjugue`) et le gabarit 2 (b), marqué « entraînement ». Aucun sujet
   transcrit ne s'en sert ; le retirer libérerait une étape.
7. **Les asymptotes** horizontales et verticales ici (partie de `1.2.22`, `1.3.16`), l'oblique et les
   branches paraboliques dans la leçon de dérivation : d'accord ?
8. **La règle « aucune valeur affichée parmi les options »** : je la tiens pour stricte sur la bonne
   réponse, et j'admets cinq leurres qui reprennent une donnée quand c'est l'erreur affrontée (§4).
   Sinon il faut retirer ces leurres, et avec eux les conceptions I-pv (`continu-pari`) et I-pa
   (`dominant`) n'ont plus de confrontation.
9. **Les limites trigonométriques** (R6 de l'ancienne leçon, cinq conceptions `trig-*`) : hors des
   cadres 2025, donc retirées, sous réserve du §9.3 point 10 (la « périodicité » des cadres). D'accord ?
10. **`bac-2-droite` et `bac-2-fin`** : *réglé*. Les leurres qui arrivaient au bon résultat par une
    ligne fausse sont remplacés par des leurres qui concluent faux (B3).
11. **Notation latérale** : x → 2⁻ / 2⁺ dans toute la leçon, « x → 0, x > 0 » montrée une fois.
12. **Route et fichiers** : `/pilote/limites`, `limites-*.js`, `exercices/limites.js`.
13. **La rédaction « pour x ≠ a »** avant de simplifier n'a pas de question de bilan (aucun barème
    transcrit ne dit qu'elle coûte des points) : ajouter une copie fautive marquée « indicatif » ?

**Tranché par la séance principale le 2026-12-07** (décisions déléguées par le propriétaire, qui peut les
reprendre avant l'écriture ; l'auteur de la leçon les suit telles quelles) :
1 : **le découpage en deux leçons est retenu** ; la leçon B (`/pilote/tvi`) reçoit sa ligne dans la file, son
plan reste à écrire. 2 : `lim` est une copie adaptée, pas un type nouveau. 3 : la cuve en énigme, Berkeley en
histoire. 4 : les deux exemples réels du bac, avec l'encadré « admis ici ». 5 : encadrement et continuité à
droite gardés. 6 : le conjugué reste, marqué entraînement. 7 : asymptotes horizontales et verticales ici.
8 : la règle se lit strictement sur la bonne réponse. 9 : les limites trigonométriques restent dehors tant que
le programme n'est pas vérifié. 11 et 12 : comme proposés. 13 : pas de copie fautive sans barème.

---

## 11. Critiques traitées (2026-12-07)

Deux relectures indépendantes, pédagogie et fidélité au cadre. Arbitre en cas de conflit : le cadre
(`docs/referentiel/`), puis « rien à l'écran ne donne la réponse avant la question ».

**Ce qui a changé.**
- *Réponse donnée par le texte (B1).* `continu-pari` : la phrase « Près de 3, c'est l'autre formule
  qui compte » est retirée ; l'indice décimal (p(2,9), p(3,1)) devient la factorisation (§5.3).
- *Phrases fortes fausses (B9).* `nom-limite` et le fil : « elle peut être une valeur prise, ou non ».
  `factoriser` et `fin` : « quand le haut et le bas sont des polynômes ».
- *Calcul lu au lieu de fait (B3, B5).* `dominant`, `quotient`, `conjugue` : la question vient juste
  après la ligne qui écrit la forme ; la dérivation passe dans `apres`. `conjugue` donne l'outil
  (le produit des conjugués), pas la transformation.
- *`berkeley` (B8).* Une expérience à prédire (le rapport pour o = 0,1 ; 0,01 ; 0,001), au lieu
  d'une question à réponse évidente ; leurre principal I-fv, nouveau leurre +20.
- *`trou`.* Change d'angle (une fonction sans valeur a-t-elle une limite ?) ; options sans valeur
  précise ; leurre principal I-pv ; retour de l'option 0 conforme au §3.3 ; la droite n'est plus
  tracée au `reveal` (elle soufflait le facteur x + 3), elle paraît à l'`apres` de `factoriser`, dont
  les trois options contiennent désormais (x − 2).
- *`cuve`.* Axe C sans graduation avant la réponse, puis gradué de 0 à 60 ; fenêtre du pari
  harmonisée à t = 45 (§2, §3.1, §4).
- *B3, leurres qui concluent juste.* `bac-2-droite` et `bac-2-fin` : leurres qui concluent faux,
  chaînes de même forme et de longueur proche ; §10 point 10 réglé.
- *Motif « jamais 0, jamais 1 ».* `zero-zero` : 0 devient −3/2 (+7) ; `conjugue` : 0 devient 1/2
  (+19) ; `rappel` a pour bonne réponse 0 (leurre 5, nouvelle conception +21).
- *`signe-zero`.* Leurre « elle n'existe pas » (le mot « indéterminée » n'est pas encore défini) ;
  indices du second essai ; les règles annoncées sont enseignées par un tableau dans l'`apres` de
  `fi-nom`, avant `dominant`.
- *`retour-cuve` (§5.2).* Raison de la ligne 3 : pourquoi l'écart, pas comment ; retour du leurre
  −3 000 réécrit ; segment à t = 100, fenêtre jusqu'à 1 000.
- *`trois`* annonce que le 2 se démontre plus loin ; le repli de `conjugue` y renvoie.
  *`continu-def`* ne porte plus que la définition ; la continuité admise passe dans `recoller`.
- *Titre de la partie 3* : « Deux infinis qui s'affrontent » ; le nom n'arrive qu'à `fi-nom`.
- *`bac-calc`* : l'élève choisit la ligne 2 (réutilisation de 1-a) ; l'encadré ne donne plus la
  factorisation.
- *Fidélité.* Unicité SM au bac (SM 2019 N, Ex. 4, I 2-c ; `sm 1.2.6`-`1.2.7`) et continuité sur un
  intervalle en SExp (prérequis de `sexp 1.2.2`-`1.2.4`, `1.1.4`) : écrites au §1.2 et dans le
  squelette de la leçon B. La composée sort de la liste [DÉDUIT] (§1.3, §9.3). « Au point » dans les
  énoncés de questions et de gabarits ; `q3` et le gabarit 3 à la forme « la droite d'équation … est
  asymptote à la courbe (C) ». Gabarit 7 reclassé H2 ; gabarit 8 (H3) créé.
- *Points « à discuter » suivis.* Gabarit 2 (b) marqué entraînement ; `droite` annoncée comme
  exercice ; la « périodicité » des cadres notée contre l'exclusion des limites trigonométriques
  (§9.3 point 10) ; la ligne Antigravity de la leçon B à trancher avant livraison (§10 point 1).

**Ce que je n'ai pas suivi, et pourquoi.**
- *`droite` sur le modèle de 2021 N* (« q(0) = 3/2 ; montrer que q est continue à droite ») : la
  valeur donnée afficherait la réponse avant la question. La règle de l'écran l'emporte ; la forme du
  sujet est citée dans l'`apres`.
- *`trou` avec l'option « devient infini »* (critique pédagogique, point `trou`) : avec un `berkeley`
  devenu prédiction de l'infini contre un nombre, `trou` aurait répété le même pari, ce que la même
  critique demandait d'éviter. L'option « n'a pas de limite en 2 » change l'angle ; « devient infini »
  reste affronté par `berkeley` (+20).
- *Leurre « 85,7 » remplacé par 30* : non, l'axe sans graduation suffit, et 30 aurait amorcé le pari.
- *Une copie de bilan sur « pour x ≠ a »* : aucun barème transcrit ne le confirme ; reporté en
  décision (§10 point 13) plutôt qu'ajouté sans source.
- *Supprimer les conceptions `trig-*`* : ni supprimées ni reprises ; à confirmer dans le programme
  officiel (§9.3 point 10).
