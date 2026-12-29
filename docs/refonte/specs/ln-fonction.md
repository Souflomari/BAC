# Spec v3 : la fonction logarithme népérien, étude et limites (`maths/fonction-logarithme`, séance 2)

> Plan d'auteur pour la leçon pilote `/pilote/ln-fonction` (« La fonction logarithme népérien : étude et
> limites », fichiers `ln-fonction-*.js`, exercices `exercices/ln-fonction.js`). Seconde séance du
> logarithme ; la première, `/pilote/logarithme` (« Pourquoi ln »), est en ligne et annonce celle-ci à sa
> fin (`logarithme-moteur.js` l. 1067-1070). Règles : [`07-regles-du-format.md`](../07-regles-du-format.md),
> [`08-kit-de-lecon.md`](../08-kit-de-lecon.md). Modèle de forme : [`tvi.md`](tvi.md). Fiche : bible A6
> (`docs/bible/01-maths.md` l. 348-396). Leçon minée, non portée : `content/maths/fonction-logarithme/`
> (`items.yaml` l. 11-66 pour les conceptions) et les gabarits « séance 2 » déjà écrits
> (`exercices/logarithme.js` l. 527-890). Sujets : `docs/sujets/maths/fonction-logarithme.md`,
> `limites-continuite.md`, `derivabilite-etude-fonctions.md` ; **aucun énoncé SM n'est affiché** (les
> sujets SM en ln sont dans `docs/sujets/_incoming/`, §9.3).
>
> **Format** : 46 étapes (toutes filières ; en SM, la partie 9 « logarithme décimal » est proposée et
> peut être passée : 43), 4 paris de prédiction, 33 questions à bonne réponse dont 7 « Vérifie » ;
> 8 questions font choisir une ligne d'une dérivation ; 1 manipulation, 8 étapes sans action,
> 8 gabarits. **Aucune scène d'un type nouveau** (§3.4). **Tout nombre est recalculé par le code**
> (`ln-fonction-outils.js`) ; les valeurs écrites ici sont des contrôles faits à la main (§9.1).
> Révisé d'après deux critiques (pédagogie, fidélité au cadre) : §11.

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

**De la séance 1** (`/pilote/logarithme`, lue étape par étape) : ln est la primitive de 1/x sur ]0,+∞[
qui s'annule en 1 (`definition`) ; ln′(x) = 1/x, la pente de la courbe en x est 1/x (`pente`) ; e ≈ 2,718,
ln e = 1 (`e`, `e-nom`) ; ln 0,5 = −ln 2 et ln(1/a) = −ln a (`gauche`, `demi`) ; ensemble de définition
]0,+∞[ et, **sans le mot limite**, « ln x descend sans fin » vers 0 (`domaine`) ; signe et stricte
croissance, ln a < ln b ⇔ a < b (`croissance`, `croissance-2`) ; règles du produit, du quotient, de la
puissance et de √ (`r-prod` à `r-racine`) ; équations avec conditions d'existence (`bac` à `bac-erreur`).
**Ce qu'elle n'a pas fait** : aucune limite écrite, aucune tangente à ln, (ln u)′, aucune croissance
comparée, aucune étude, ni le logarithme décimal (promis à sa fin, l. 1067), ni les systèmes.

**D'autres leçons** : limites, asymptotes horizontales et verticales, encadrement (`/pilote/limites`) ;
dérivée d'une composée, équation de la tangente, tableau de variations, branches paraboliques de
direction les axes et asymptote oblique (`/pilote/derivation`, étapes `tangente-eq`, `branche-axes`,
`oblique-calc`) ; image d'un intervalle et unicité (`/pilote/tvi`).

**Rien de l'exponentielle n'est supposé.** e^x n'apparaît dans aucune étape ni aucun sujet affiché ; les
distances de l'énigme sont calculées par le code et dites en kilomètres (§10 point 1).

### 1.2 Point par point : nouveau, ou rappel

| Point du plan | Statut |
|---|---|
| ln′(x) = 1/x, ln 1 = 0, ln e = 1, croissance, règles | **rappel** (séance 1) : `savoir`, `sav-rappel` |
| lim_{+∞} ln x = +∞ | **nouveau** (séance 1 n'écrit aucune limite ; l'exponentielle, `cent`, montre que ln dépasse 100 : si elle a été faite avant, écho) |
| lim_{0⁺} ln x = −∞, asymptote x = 0 | **repris et nommé** : séance 1 l'a montré en image (`domaine`, « ln x descend sans fin ») ; la limite et l'asymptote sont nouvelles ici ; le mot « asymptote verticale » est un rappel de `/pilote/limites` |
| tableau de variations complet de ln | **nouveau** (les bornes −∞, +∞) ; la flèche est un rappel de `/pilote/derivation` |
| tangente en 1, y = x − 1 | **nouveau** pour ln ; la formule de la tangente est un rappel de `/pilote/derivation` |
| ln x ≤ x − 1 (position) | **nouveau** |
| ln(1 + x)/x → 1, ln x/(x − 1) → 1 | **nouveau** (le taux d'accroissement est un rappel de séance 1, `taux`) |
| ln x / x → 0, ln x / xⁿ → 0 | **nouveau** |
| x ln x → 0 en 0⁺ | **nouveau** |
| branche parabolique de direction l'axe des abscisses | **rappel appliqué** : la définition est dans `/pilote/derivation` (`branche-axes`, sur √x) ; ici, ln |
| (ln u)′ = u′/u ; ln u a les variations de u | **nouveau** ; la dérivée d'une composée est un rappel de `/pilote/derivation` |
| étude complète (domaine, limites, f′, tableau, signe, courbe) | **nouveau** sur une fonction avec ln ; le geste est un rappel de `/pilote/derivation` |
| nombre de solutions de f(x) = k par le tableau | **rappel appliqué** de `/pilote/tvi` (`image-ouvert`, `image-sol`) |
| logarithme décimal (PC, SVT ; proposé en SM pour la chimie) | **nouveau** (séance 1 l'a annoncé pour la séance 2) |

### 1.3 Les capacités officielles (mot pour mot)

Sous-domaines : « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (SExp,
`maths-sexp.yaml` l. 43) ; « Troisième sous-domaine : Dérivation et étude de fonctions » (SM,
`maths-sm.yaml` l. 53). Pages : SExp p. 2-3 du PDF ; SM p. 2-3.

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.2.19` | 3 | « Maitriser les limites logarithmiques de base et les appliquer. » | `sans-fin`, `zero-plus`, `taux-1`, `habille`, `course-pari` à `x-ln-x`, `rappel`, `etude-0`, `etude-inf`, `bac` à `bac-2-fin`, `q1`, `q3` ; gabarits 1, 2, 7 |
| `sm 1.3.11` | 3 | « Utiliser les limites logarithmiques de base. » | idem |
| `sexp 1.2.22` (**partiel**) | 3 | « Etudier des fonctions ou des composées de fonctions figurant au programme et les représenter graphiquement (ensemble de définition, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion…). » : **monotonie, branches infinies, tangentes** ; ni concavité, ni symétrie, ni périodicité | `tableau-ln`, `tangente1`, `position-pari`, `branche`, `etude-*`, `bac-branche`, `bac-2-fin` ; gabarits 4, 6, 7 |
| `sm 1.3.16` (**partiel**) | 3 | « Etudier des fonctions ou des fonctions composées parmi les fonctions figurant au programme et les représenter graphiquement (ensemble de définition, continuité, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion...). » : idem, plus la continuité (`bac`, `bac-calc`) | idem |
| `sexp 1.2.6` | 2 | « Déterminer la fonction dérivée d'une fonction numérique. » | `ln-u`, `ln-u-nom`, `ln-3x`, `etude-derivee`, `q2` ; gabarit 3 |
| `sm 1.3.2` | 2 | « Etudier la dérivabilité d'une fonction numérique sur un intervalle en utilisant […] la composée de deux fonctions dérivables. » | idem |
| `sexp 1.2.7` / `sm 1.3.3` | 2 | « Déterminer la monotonie d'une fonction. » | `ln-u-signe`, `etude-signe` ; gabarits 3, 7 |
| `sexp 1.2.13` / `sm 1.3.6` | 2 | « Utiliser la dérivée première et la dérivée seconde pour l'étude d'une fonction numérique et pour prouver certaines inégalités... » (SExp) ; « Utiliser la dérivée première et la dérivée seconde pour étudier une fonction numérique et pour prouver certaines inégalités.... » (SM) : **la dérivée première, pour une inégalité** | `preuve-tangente` ; gabarit 5 |
| `sexp 1.2.18` (**PC, SVT**) | 3 | « Reconnaitre et appliquer le logarithme décimal (en particulier pour résoudre des équations du type 10^x = a et des inéquations du type 10^x ≤ a ou 10^x ≥ a). » | `log-nom`, `log-calc`, `log-equation` ; gabarit 8 |
| réutilisées, non déclarées | 2 | `sexp 1.2.16`/`sm 1.3.9` (calcul, séance 1) ; `sexp 1.2.1`/`sm 1.2.1` (continuité en un point, `bac`, `bac-calc`) ; **image d'un intervalle** : `sexp 1.2.2` « Déterminer l'image d'un segment ou d'un intervalle par une fonction continue ou par une fonction continue et strictement monotone. », `sm 1.2.3` « Déterminer l'image d'un intervalle ou d'un segment par une fonction continue. » (`etude-solutions`, gabarit 7) ; **TVI** : `sexp 1.2.4` (unicité, « dans le cas d'une fonction continue et strictement monotone »), `sm 1.2.4` (**existence seulement** : « Appliquer le théorème des valeurs intermédiaires pour prouver l'existence de solutions… ») ; **signe par le tableau** : `sexp 1.2.8` / `sm 1.3.4` « Déterminer le signe d'une fonction à partir de son tableau de variations. » (gabarit 7) | |

**Écart SM / SExp.** Le logarithme décimal n'a pas de capacité dans le cadre de **maths** SM
(`maths-sm.yaml` l. 63-65 : `1.3.9`-`1.3.11` seulement). Mais l'élève SM s'en sert à l'examen de
**physique-chimie** : `pc-sm.yaml` 2.2.3.2 « Connaitre la relation pKe = − log Ke » (p. 16), 2.2.3.6
« Connaître la relation pKA = − log KA . » (p. 16), 2.2.1.3 « Déterminer le pH d'une solution aqueuse. »
(p. 15), 2.2.3.4 (pH à partir de [H₃O⁺], p. 16). La partie 9 est donc **proposée en SM**, marquée
enrichissement pour les maths, et peut être passée (§1.5). La continuité n'est nommée qu'au libellé SM de
l'étude (`sm 1.3.16`) ; en SExp elle relève de `sexp 1.2.1`. **Unicité en SM** : le libellé `sm 1.2.4`
ne dit que l'existence ; en SM, `etude-solutions` et le gabarit 7 comptent les solutions par l'image
de chaque intervalle de stricte monotonie (`sm 1.2.3`) et la stricte monotonie (`sm 1.3.3`), sans
invoquer une « unicité par le TVI » que le libellé SM n'écrit pas.

**ln(1 + x)/x → 1.** Le cadre ne liste pas les « limites logarithmiques de base » ; la bible les nomme
(« (ln x)/x → 0, x ln x → 0, ln(1 + x)/x → 1 », A6 l. 355), sans citer de source [DÉDUIT : rangée sous
`1.2.19`/`1.3.11`]. Aucun sujet SExp transcrit ne la demande ; deux sujets SM du sas la portent (2022 N,
2023 N, §9.3). Elle est faite pour toutes les filières, **présentée comme « limite usuelle, à savoir
redémontrer par le taux d'accroissement »**, jamais comme une limite à citer sans preuve (§10 point 3),
tant que le programme officiel (orientations pédagogiques) n'est pas relu (§9.3 point 9).

### 1.4 Hors de cette leçon

- **Calcul intégral** : primitives de u′/u et ln|u| (`sexp 1.2.14`, `1.2.15`, `sm 1.3.8`), intégration
  par parties (2019 N Q6, 2021 N Q5, 2023 N Q6), et **« Vérifier que F est une primitive de f »**
  (2019 N 6-a, 2023 N 6-a) : renvoyés à la leçon calcul intégral. Le gabarit `ln-primitive` reste rangé
  dans `logarithme.js` (§10 point 4).
- **Systèmes logarithmiques** (`sexp 1.2.17`, `sm 1.3.10`) : ni la séance 1 ni celle-ci (§10 point 5).
- **Concavité, point d'inflexion** de fonctions avec ln (2019 N Q4, 2023 N Q3) : enseignés dans
  `/pilote/derivation`, mais sur des fonctions sans ln (§9.3 point 11) ; aucun ici (d'où « partiel »).
- **Réciproque** (2021 N Q7, 2024 N II 5) : `/pilote/reciproque` ; renvoi dans `bac-copie`.
- **Hors cadre** : la série de Mercator (montrée comme histoire, premier terme seulement, marquée « hors
  programme » à l'écran, §5.4) ; ln|x| ; les logarithmes de base a quelconque.

### 1.5 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 46 | 46 | 46, dont la partie 9 proposée : texte « Le cadre de maths SM ne le demande pas ; la chimie SM s'en sert (pH, pKA = −log KA). », bouton « Passer à la suite → » (`data-aller="q1"`, précédent `tvi-moteur.js` partie 9) ; 43 si l'élève la passe |
| Calcul | valeurs approchées affichées par la scène | idem | sans calculatrice : ln 2, ln 3 donnés quand il faut un nombre [DÉDUIT : le cadre SM n'en dit rien, `maths-sm.yaml` l. 143 ; règle tirée de `bible/00-reussir-le-bac.md` l. 161] |
| Sujets affichés | SExp 2021 N (§7.1), 2023 N (§7.2) | idem | idem |

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Sur une feuille, unité 1 cm, la courbe de ln passe par (1 ; 0), par (e ; 1),
et à x = 10 cm elle n'est qu'à 2,3 cm au-dessus de l'axe. On prolonge l'axe des abscisses vers la droite,
autant qu'il faut. **Jusqu'où faut-il aller pour que la courbe monte à 25 cm au-dessus de l'axe ?**

1. **`feuille-pari`** (pari, §5.1) : trois ordres de grandeur. Leurre principal : « ralentir, c'est
   plafonner » (+1).
2. **`feuille-curseur`** (manipulation) : l'élève choisit la hauteur visée, 5, 10, 15, 20, 25 cm ; la
   scène dit jusqu'où il faut aller : 1,5 m ; 220 m ; 33 km ; 4 852 km ; 720 049 km, presque deux fois la
   distance de la Terre à la Lune (384 400 km, §9.2).

**Les questions laissées ouvertes : monte-t-elle sans fin ? et pourquoi si lentement, plus lentement que
quoi ?** `feuille-curseur` ne tranche que les 25 cm ; il ne dit rien de « sans fin » ni de « que quoi ».

**Le retour (partie 5).** `retour-carre` : ln(x²) = 2 ln x, donc pour doubler la hauteur il faut élever
la distance au carré (de 720 049 km à 5,2 × 10¹⁶ km pour 50 cm). `retour-direction` : la courbe passe
sous toute droite y = mx, m > 0 (ln x / x → 0) : c'est la branche parabolique de direction l'axe des
abscisses. Phrase forte : « Elle monte sans fin, plus lentement que n'importe quelle droite. »

---

## 3. La chaîne des idées

1. Rappel : ln′ = 1/x, ln 1 = 0, ln(2ⁿ) = n ln 2 → 2. énigme : jusqu'où pour 25 cm ? →
3. ln(2ⁿ) = n ln 2 dépasse tout nombre : lim_{+∞} ln x = +∞ → 4. ln x = −ln(1/x) : lim_{0⁺} ln x = −∞,
asymptote x = 0 → 5. le tableau complet : de −∞ à +∞ → 6. près de 1, la tangente y = x − 1 → 7. la
courbe est sous sa tangente : ln x ≤ x − 1 (par le signe de la dérivée de x − 1 − ln x) → 8. près de 1 :
ln(1 + x)/x → 1, taux de ln en 1 ; ce que Mercator en a écrit, ln(1 + x) ≈ x → (pause et rappel, en fin
de partie 4) → 9. loin : ln x / x → 0, en choisissant X = √x dans 7 → 10. x ln x → 0 en 0⁺ (X = 1/x) →
11. donc branche parabolique de direction l'axe des abscisses → 12. retour → 13. (ln u)′ = u′/u ; ln u
varie comme u → 14. une étude complète : (ln x)/x → 15. le bac → 16. log x = ln x / ln 10 (PC, SVT ;
proposé en SM).

**Le fil : « de près, ln est sa tangente ; de loin, elle est écrasée par toute droite ».** L'inégalité
ln x ≤ x − 1 (idée 7) sert trois fois : position de la courbe, preuve de ln x / x → 0 (idée 9), retour.

**Une lettre par objet** : g = x − 1 − ln x (`preuve-tangente`) ; X (changements de variable,
`course-preuve`, `x-ln-x`) ; u (composée) ; f, la fonction étudiée (partie 7, et chaque sujet du bac,
posée par son énoncé) ; t = √x (sujet 2023, posé par lui) ; H, la hauteur visée (énigme). Mercator écrit
en x : à `mercator`, l'abscisse du point est « 1 + x, avec x = 0,1 ».

### 3.1 La figure-clé : la courbe de ln, de près et de loin (scène `etude`, jeu `ln`)

Un repère orthonormé x ∈ [−0,5 ; 9], y ∈ [−3,5 ; 3], la courbe de ln d'abord tracée sur [0,6 ; 9]
seulement (rien sous y = −0,5 : la limite en 0⁺ n'est pas montrée avant `zero-plus`).

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `sans-fin` | au `reveal`, les points (2ⁿ ; n ln 2), n = 1 à 3, puis la flèche « +∞ » au bout de la courbe |
| 2 | `zero-plus` | au `reveal`, la courbe se prolonge jusqu'à x = 0,03 et la droite x = 0 en pointillés |
| 3 | `tableau-ln` | les étiquettes « −∞ » en bas, « +∞ » à droite (le tableau est un `tex` du panneau) |
| 4 | `tangente1` | la courbe s'efface ; reste le point (1 ; 0) ; au `reveal`, la droite y = x − 1 |
| 5 | `position-pari` | au `reveal`, la courbe revient, fenêtre serrée autour de (1 ; 0) (`zm` 1), puis la fenêtre s'élargit (`zm` 1 → 0) |
| 6 | `preuve-tangente` | les écarts verticaux g(x) = (x − 1) − ln x en x = 0,4 ; 2,5 ; 6 |
| 7 | `mercator` | au `reveal`, le point (1 + x ; ln(1 + x)) pour x = 0,1 et la lecture « x = 0,1 : ln 1,1 ≈ 0,095 » |
| 8 | `branche` | fenêtre x ∈ [0 ; 60] ; au `reveal`, la flèche de direction horizontale et l'étiquette « direction : l'axe des abscisses » |
| 9 | `retour-direction` | les droites y = 0,5x et y = 0,1x ; le croisement de y = 0,1x avec la courbe (x ≈ 35,8) |

**Ses paris** : `position-pari` (au-dessus, au-dessous, traverse ?) et `mercator` (le premier terme).
**Hors figure** : `taux-1`, `habille` (jeu `taux1`, la sécante qui pivote) s'intercalent entre 6 et 7 ;
`course-*` (scène `course`) et `x-ln-x` (jeu `xlnx`) entre 7 et 8 ; le `rappel` (jeu `ln`, sans lecture)
suit 8.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Aux deux bouts | Bornes | 3 |
| 3 | Près de 1 | Près | 6 |
| 4 | Très loin | Loin | 6 (dont le rappel) |
| 5 | Retour à l'énigme | Retour | 2 |
| 6 | ln d'une fonction | ln u | 4 |
| 7 | Une étude complète | Étude | 6 |
| 8 | Au bac | Au bac | 8 |
| 9 | Le logarithme décimal | log | 3 |
| 10 | Bilan | Bilan | 4 |

**46 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D
`deriv` ; M manipulation. **Le rappel est la 19ᵉ étape sur 46 (41 %)**, précédé de la pause ; en SM qui
passe la partie 9, 19ᵉ sur 43 (44 %). A7 : les étapes sans action (`sav-rappel`, `tableau-ln`,
`croissances-nom`, `retour-direction`, `ln-u-nom`, `bac-copie`, `log-nom`) ne sont jamais deux de suite.
**Titres** : aucun titre ne dit « +∞ », « au-dessous », « 0 » ou « l'axe des abscisses » avant la
question qui le demande ; « Très loin » et non « ln écrasée ».

### 3.3 Conventions

- Intervalles avec une **virgule**, comme la séance 1 (`I0 = ]0,+∞[`) et les sujets : ]0,+∞[, ]0, e[.
- « tend vers » et lim_{x→0⁺} : fiche de mot reprise de la séance 1 (`tendvers`) ; fiches nouvelles :
  `croissances-comparees`, `branche-parabolique` (copiée de la leçon dérivation), `log-decimal` (porte
  le pH et pKA = −log KA).
- **Branches** : la formule des sujets, « branche parabolique de direction l'axe des abscisses » (ou
  « des ordonnées ») ; la notation (Ox) n'est dite qu'une fois, à la révélation de `branche`
  (« l'axe des abscisses, noté (Ox) »), et jamais seule.
- Distances de l'énigme en cm, m, km ; virgule décimale ; espaces fines dans les grands nombres.
- 390 px : le tableau de variations en `\begin{array}` (trois rangées à `etude-signe`) ; à regarder sur
  les captures (§9.3 point 7).

### 3.4 Les scènes : copiées, adaptées (aucun type nouveau)

| Scène | Source copiée | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `exponentielle-scenes-a.js` (`savoir`, elle-même copie du pilote logarithme) | copiée | la question du test, trois lignes de rappel |
| `course` | `exponentielle-scenes-d.js` (`course`) | adaptée | la courbe de ln au lieu de eˣ ; deux modes : `feuille` (y fixe en cm de 0 à 30, droite y = H en pointillés, x dézoomé en m puis km, colonne « hauteur H : distance ») et `course` (y = x et y = ln x dans la même fenêtre pilotée par `x`, colonne ln x / x). Gardés : fenêtre pilotée par une seule grandeur, graduations en fondu, colonne de valeurs |
| `etude` | `derivation-scenes-a.js` (`der`) | adaptée | liste fermée `f` : `ln`, `taux1`, `xlnx`, `lnu`, `lnsx`, `bac21`, `bac23`, `log`. Gardés : deux courbes, `tans`, `pts`, `asys` (v, h), `ecarts`, `sec` + `h` (la sécante qui pivote), lectures, `note`. Ajouté par copie : `zm`, fenêtre interpolée entre deux cadres (mécanisme `dz` de `lim`, `limites-scenes-a.js`) ; `cbDom`, le domaine tracé de la courbe animé (mécanisme `lnL` du `courbe` du pilote logarithme) |
| `quiz`, `end` | `tvi-scenes-c.js` | copiées | les trois copies du bilan ; six lignes |

**Le tableau de variations n'est pas une scène** : un `tex` du panneau (décision de `tvi.md` §10 point 2).
**Pas de scène `taux` séparée** : la sécante de `der` (`sec`, `h`) fait le travail (§10 point 10).

---

## 4. Les étapes, question par question (avant / après)

Même lecture que `tvi.md` : **avant** (partie, scène : titre / sous-titre, ce que la figure dessine, ce
que l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du §6). **Trois
options de même forme : toutes nues, ou toutes avec une raison courte** ; la bonne n'est jamais la seule
nue ni la seule justifiée. **Pas de vote à la majorité** : là où chaque leurre ne changerait qu'un trait
de la bonne, un leurre au moins en change deux (`preuve-tangente`, `course-preuve`, `branche`,
`bac-lim`). **Aucune bonne réponse affichée avant sa question**, aucun leurre réfuté par l'écran avant
la question ; ce qui reste au panneau est un outil (un résultat à appliquer), jamais la réponse
(contrôle étape par étape, §9.1).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `savoir` · V (séance 1) · `ctl:'saut'` | « Ce qu'il faut savoir » / « la courbe de ln » ; au centre « pente de ln en x = 0,5 ? » ; trois lignes cachées | lignes : « ln′(x) = 1/x : la pente en x vaut 1/x » ; « ln 1 = 0, ln e = 1 ; ln est strictement croissante sur ]0,+∞[ » ; « ln(aⁿ) = n ln a ; ln(1/a) = −ln a » | ✓ 2 · ✗ 0,5 (+15, l'abscisse) · ✗ −0,69 (+15, la hauteur ln 0,5). Indices : (0,5) « La pente en x vaut 1/x. Que vaut 1/0,5 ? » ; (−0,69) « −0,69 est la hauteur de la courbe. Que dit ln′ ? » |
| 2 `sav-rappel` · sans action | les trois lignes, une par une | `tex` : ln′(x) = 1/x ; ln(2ⁿ) = n ln 2 | |

### Partie 1 · L'énigme (scène `course`, mode `feuille`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `feuille-pari` · P | entièrement rédigée au §5.1 | | |
| 4 `feuille-curseur` · M · `ctl:'h'` | même scène ; curseur « hauteur visée » à cinq crans (5, 10, 15, 20, 25 cm), **verrouillé tant que le pari n'est pas posé** (mécanisme de `e`, séance 1, l. 1112-1113) ; `need` : le cran 25 atteint, ou « Montre-moi » après deux essais ou 20 s | à chaque cran, la fenêtre se dézoome, la droite y = H, le point de la courbe à cette hauteur, la lecture « H = 20 cm : x ≈ 4 852 km » (§9.1) ; au cran 25 : « ≈ 720 049 km : presque deux fois la distance Terre-Lune (384 400 km) ». Texte selon le pari (« Tu avais parié… ») ; `fort` : « Elle y arrive, mais très loin. » Puis les deux questions ouvertes du §2, sans réponse | (manipulation) |

### Partie 2 · Aux deux bouts (scène `etude`, jeu `ln`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `sans-fin` · Q (`sexp 1.2.19`, `sm 1.3.11`) | « Aux deux bouts » ; titre de scène « Plus haut que 1000 ? » / sous-titre « ln est strictement croissante » ; la courbe sur [0,6 ; 9]. Texte : « Sur la feuille, 25 cm a fini par être atteint. Et une hauteur de 1000 ? » (ln(2ⁿ) = n ln 2 est au panneau depuis `sav-rappel`, sans 2ⁿ dans le texte) | points (2 ; 0,69), (4 ; 1,39), (8 ; 2,08) ; `apres.tex` : 1500 × ln 2 ≈ 1039,7 ; puis lim_{x→+∞} ln x = +∞ ; `apres` : « ln(2¹⁵⁰⁰) > 1000, et ln est croissante : au-delà, plus haut encore. Aucune hauteur ne l'arrête. » | « Existe-t-il x tel que ln x > 1000 ? » ✓ oui : x = 2¹⁵⁰⁰ · ✗ oui : x = 1001 (+4) · ✗ non : la pente tend vers 0 (+1). Indices : (+1) « Que vaut ln(2ⁿ) quand n grandit ? » ; (+4) « ln 1001 ≈ 6,9. Est-ce plus que 1000 ? » |
| 6 `zero-plus` · Q | titre « Quand x tend vers 0⁺ » / sous-titre « ln x = −ln(1/x) » ; même courbe, **rien sous y = −0,5**. Texte : « Quand x tend vers 0⁺, 1/x tend vers +∞. » (la phrase de séance 1 « ln x descend sans fin » est retirée du texte : elle est dans l'indice LL-d) | `cbDom` : la courbe descend jusqu'à x = 0,03 ; droite x = 0 en pointillés ; `apres.tex` : lim_{x→0⁺} ln x = −∞ ; « la droite x = 0 est asymptote verticale à la courbe » | « lim_{x→0⁺} ln x = ? » ✓ −∞ · ✗ 0 (LL-d) · ✗ +∞ (+5). Indices : (LL-d) « x tend vers 0, pas vers 1. En séance 1, près de 0, la courbe descendait sans fin. » ; (+5) « ln x = −ln(1/x). Le signe moins compte-t-il ? » |
| 7 `tableau-ln` · sans action | la courbe et l'asymptote | étiquettes −∞, +∞ ; `tex` : le tableau (x : 0, 1, e, +∞ ; ln′(x) = 1/x : + ; ln x : −∞ ↗ 0 ↗ 1 ↗ +∞). Texte : « Continue et strictement croissante de −∞ à +∞ : ln prend chaque valeur réelle une seule fois. » `fort` : « ln va de −∞ à +∞. » | |

### Partie 3 · Près de 1 (scène `etude`, jeux `ln`, `taux1`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `tangente1` · Q (`sexp 1.2.22`) | « Près de 1 » ; « La tangente en 1 » / « y = f′(a)(x − a) + f(a) » ; **la courbe s'efface**, reste le point (1 ; 0) | la droite y = x − 1 ; `apres.tex` : ln′(1) = 1, ln 1 = 0 : y = 1 × (x − 1) + 0 | ✓ y = x − 1 · ✗ y = x (+16) · ✗ y = 0 (+17). Indices : (+16) « La droite y = x passe-t-elle par (1 ; 0) ? » ; (+17) « La pente est ln′(1), pas ln 1. Que vaut 1/1 ? » |
| 9 `position-pari` · P · figure-clé | entièrement rédigée au §5.2 | | |
| 10 `preuve-tangente` · D puis Q (`sexp 1.2.13`, `sm 1.3.6`) | les écarts verticaux paraissent. Texte : « Pour le prouver, mesure l'écart. » `deriv` : (1) g(x) = (x − 1) − ln x, x > 0 · r : l'écart entre la tangente et la courbe ; (2) g′(x) = 1 − 1/x = (x − 1)/x · r : ln′ = 1/x | `apres.tex` : g′ < 0 sur ]0, 1[, g′ > 0 sur ]1,+∞[ ; g décroît puis croît : g(1) = 0 est son minimum, donc g(x) ≥ 0 : **ln x ≤ x − 1** pour tout x > 0, égalité en x = 1 seulement. `fort` : « La courbe de ln est sous sa tangente en 1. » | « Sur ]0, 1[, g′(x) est… » ✓ négatif : x − 1 < 0 · ✗ positif : x > 0 (+18) · ✗ nul : g(1) = 0 (+33). Longueurs 19 / 16 / 15. Indices : (+18) « x > 0 donne le signe du dénominateur. Et le numérateur x − 1 ? » ; (+33) « g(1) = 0 est une valeur de g, pas de g′. Que vaut (x − 1)/x en x = 0,5 ? » |
| 11 `taux-1` · Q | jeu `taux1` : la courbe, le point (1 ; 0), la sécante vers (1 + h ; ln(1 + h)), h = 1. Texte : « 1 + x est près de 1 quand x est près de 0. ln(1 + x)/x est le taux d'accroissement de ln entre 1 et 1 + x : forme 0/0 quand x → 0. » | `seq` : h de 1 à 0,05, la sécante pivote vers la tangente ; lectures 0,693 ; 0,811 ; 0,953 ; 0,995 ; `apres.tex` : lim_{x→0} ln(1 + x)/x = ln′(1) = 1 ; lim_{x→1} ln x/(x − 1) = 1 ; `apres` : « Limite usuelle : à savoir redémontrer, c'est le taux de ln en 1. » | « lim_{x→0} ln(1 + x)/x = ? » ✓ 1 · ✗ 0 (Z) · ✗ elle n'existe pas (LL-e). Indices : (Z) « Le dénominateur tend aussi vers 0. Que devient le taux d'accroissement d'une fonction dérivable ? » ; (LL-e) « Une forme 0/0 demande un calcul. Quelle est la pente de ln en 1 ? » |
| 12 `habille` · Q | même scène, h = 0,05. Texte : « ln(1 + 3x)/x : même forme, avec un 3. » | `apres.tex` : ln(1 + 3x)/x = 3 × ln(1 + 3x)/(3x) → 3 × 1 | ✓ 3 · ✗ 1 (FM) · ✗ 1/3 (FM, face miroir). Indices : (1) « Le 3 est dans le ln, pas au dénominateur. Fais-le apparaître en bas. » ; (1/3) « Fais apparaître 3x au dénominateur. Que faut-il compenser ? » |
| 13 `mercator` · P · histoire · tag `1668` | entièrement rédigée au §5.4 | | |

### Partie 4 · Très loin (scènes `course`, `etude`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `course-pari` · P | scène `course`, mode `course`, x = 3 : y = x et y = ln x dans la même fenêtre ; colonne vide. Texte : « ln x et x tendent tous deux vers +∞. Quand x tend vers +∞, ln x / x… » | `reveal` : x de 3 à 10⁶ en 7 s, la fenêtre suit, ln x se colle à l'axe ; colonne : x = 10 : 0,23 ; 100 : 0,046 ; 1 000 : 0,0069 ; 10⁶ : 0,000014. `apres` : « Le calcul va le prouver. » | « tend vers 0 » · « tend vers 1 » (LL-a) · « tend vers +∞ » (B-env). Retours identiques : « Pari noté. Regarde la course. » Leurre principal LL-a |
| 15 `course-preuve` · D puis Q | entièrement rédigée au §5.3 | | |
| 16 `croissances-nom` · sans action | la course à x = 10⁶ | `tex` : lim_{x→+∞} ln x / x = 0 ; lim_{x→+∞} ln x / xⁿ = 0 (n entier ≥ 1). Texte : « Ce sont des [[croissances-comparees\|croissances comparées]] : toute puissance de x l'emporte sur ln x. » `fort` : « En +∞, x l'emporte sur ln x. » | |
| 17 `x-ln-x` · Q | scène `etude`, jeu `xlnx`, **courbe cachée** ; repère x ∈ [0 ; 1,5]. Texte : « En 0⁺, x → 0 et ln x → −∞ : forme 0 × ∞. Pose X = 1/x : X → +∞ quand x → 0⁺. » | `apres.tex` : x ln x = (1/X) × ln(1/X) = −(ln X)/X ; −(ln X)/X → 0 quand X → +∞ ; donc lim_{x→0⁺} x ln x = 0, et xⁿ ln x → 0 ; la courbe de x ln x, qui part de l'origine | « Avec X = 1/x, x ln x = ? » ✓ −(ln X)/X · ✗ (ln X)/X (+34) · ✗ X ln X (+35). Indices : (+34) « ln(1/X) = −ln X (séance 1). Où est passé le signe ? » ; (+35) « x = 1/X, pas X. Remplace x par 1/X dans les deux facteurs. » |
| 18 `branche` · Q (`sexp 1.2.22`) | scène `etude`, jeu `ln`, fenêtre x ∈ [0 ; 60], **sans flèche**. Texte : lim_{+∞} ln x = +∞ et lim_{+∞} ln x / x = 0 ; rappel de la leçon dérivation : quand f tend vers l'infini, la limite de f(x)/x donne la direction. | la flèche horizontale, « direction : l'axe des abscisses, noté (Ox) » ; `apres` : « Comme √x dans la leçon dérivation. » | « Au voisinage de +∞, la courbe de ln admet… » ✓ une branche parabolique de direction l'axe des abscisses · ✗ une asymptote horizontale, d'équation y = 0 (I-fxs) · ✗ une asymptote verticale, l'axe des ordonnées (I-asy). Longueurs 54 / 44 / 44. Indices : (I-fxs) « Une asymptote horizontale demande lim ln x finie. Est-ce le cas ? » ; (I-asy) « x tend vers +∞ : une asymptote verticale est une droite x = a, pour x tendant vers a. » |
| 19 `rappel` · V (pause, A8) | texte : « Mi-parcours : c'est le bon moment pour une pause. Avant de repartir, un rappel. » Scène `etude`, jeu `ln`, sans lecture. La question porte sur la partie 2 | `apres` : « 1/x → 0⁺, et ln X → −∞ quand X → 0⁺. » | « lim_{x→+∞} ln(1/x) = ? » ✓ −∞ · ✗ 0 (LL-d) · ✗ +∞ (+19) |

### Partie 5 · Retour à l'énigme (scènes `course`, mode `feuille`, puis `etude`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `retour-carre` · Q | `feuille`, cran 25 ; texte (selon le pari `feuille-pari`) : « Retour à la feuille : 25 cm, à 720 049 km. Et pour 50 cm ? » | `apres.tex` : ln(x²) = 2 ln x ; lecture « 50 cm : x ≈ 5,2 × 10¹⁶ km » | « Pour doubler la hauteur, il faut… » ✓ élever la distance au carré · ✗ doubler la distance (LL-c, sous sa forme calculée +6) · ✗ multiplier la distance par e (+20). Indices : (LL-c) « ln(2x) = ln 2 + ln x : combien de cm gagne-t-on ? » ; (+20) « ln(ex) = 1 + ln x : un cm de plus. Quelle règle double un ln ? » |
| 21 `retour-direction` · sans action | `etude`, jeu `ln`, x ∈ [0 ; 60] | les droites y = 0,5x et y = 0,1x ; le croisement avec y = 0,1x (x ≈ 35,8, calculé). Texte : « Elle monte sans fin (lim = +∞), et toute droite y = mx, m > 0, finit au-dessus : c'est ln x / x → 0. » `fort` : « Elle monte sans fin, plus lentement que n'importe quelle droite. » | |

### Partie 6 · ln d'une fonction (scène `etude`, jeu `lnu`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `ln-u` · Q (`sexp 1.2.6`, `sm 1.3.2`) | « ln d'une fonction » ; « f(x) = ln(x² + 1) » ; courbe cachée. Texte : rappel de la leçon dérivation, (f ∘ u)′ = u′ × f′ ∘ u ; x² + 1 > 0 sur ℝ | `apres.tex` : (ln u)′ = u′ × 1/u = u′/u | « f′(x) = ? » ✓ 2x/(x² + 1) · ✗ 1/(x² + 1) (DU, u′ oublié) · ✗ 2x (DU, division par u oubliée). Indices : (1/u) « Où est la dérivée de x² + 1 ? » ; (2x) « ln′ s'applique à u : 1/u. L'as-tu écrit ? » |
| 23 `ln-u-signe` · Q (`sexp 1.2.7`, `sm 1.3.3`) | « f(x) = ln(x² − 4x + 5) » ; courbe cachée. Texte : x² − 4x + 5 = (x − 2)² + 1 > 0. Au panneau : (ln u)′ = u′/u (après de `ln-u`), **sans** la phrase « ln u varie comme u » | la courbe, son minimum (2 ; 0) ; `apres.tex` : f′(x) = (2x − 4)/((x − 2)² + 1) | « f est décroissante sur… » ✓ ]−∞, 2] · ✗ [2,+∞[ (VS) · ✗ aucun intervalle (+3). Indices : (VS) « Pour x < 2, 2x − 4 est-il positif ? » ; (+3) « ln est croissante, mais u = x² − 4x + 5 l'est-elle partout ? » |
| 24 `ln-u-nom` · sans action | même scène, la courbe de `ln-u-signe` | `tex` : (ln u)′ = u′/u, là où u > 0 ; Texte : « u > 0 : 1/u > 0, donc (ln u)′ a le signe de u′. » `fort` : « ln u varie comme u. » | |
| 25 `ln-3x` · V | même scène, courbe cachée | `apres` : « Ou bien : ln(3x) = ln 3 + ln x. » | « (ln(3x))′ = ? » ✓ 1/x · ✗ 3/x (+21) · ✗ 1/(3x) (DU). |

### Partie 7 · Une étude complète : f(x) = (ln x)/x (scène `etude`, jeu `lnsx`, **courbe cachée jusqu'à `etude-solutions`**)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `etude-0` · Q | « Une étude complète » ; « f(x) = (ln x)/x sur ]0,+∞[ » ; repère vide | droite x = 0 ; `apres` : « Pas de forme indéterminée : −∞ × (+∞). Asymptote verticale x = 0. » | « lim_{x→0⁺} f(x) = ? » ✓ −∞ · ✗ 0 (+22) · ✗ +∞ (+5). Indices : (+22) « ln x → −∞ et 1/x → +∞ : est-ce une forme indéterminée ? » ; (+5) « f(x) = ln x × 1/x. Quel est le signe de ln x près de 0 ? » |
| 27 `etude-inf` · Q | droite x = 0 | droite y = 0 ; `apres` : « f tend vers un nombre : asymptote. ln tendait vers +∞ : branche. » | « Au voisinage de +∞, la courbe de f admet… » ✓ l'asymptote horizontale y = 0 · ✗ une branche parabolique de direction l'axe des abscisses (+23) · ✗ l'asymptote verticale x = 0 (I-asy). Indices : (+23) « Ici, lim f est-elle finie ou infinie ? » ; (I-asy) « x tend vers +∞, pas vers 0. Quelle droite la courbe longe-t-elle ? » |
| 28 `etude-derivee` · D puis Q | `deriv` : (1) (u/v)′ = (u′v − uv′)/v² · r : leçon dérivation ; (2) f′(x) = ((1/x) × x − ln x × 1)/x² · r : u = ln x, v = x | `apres.tex` : f′(x) = (1 − ln x)/x² | « La ligne suivante ? » ✓ (1 − ln x)/x² · ✗ (ln x − 1)/x² (+8) · ✗ (1 − ln x)/x (+32). Indices : (+8) « (1/x) × x vient en premier : u′v. » ; (+32) « Le dénominateur de la ligne 2 est v² = x². Est-il resté ? » |
| 29 `etude-signe` · Q | `apres` de l'étape précédente | `apres.tex` : tableau à trois rangées (x : 0, e, +∞ ; f′ : + 0 − ; f : −∞ ↗ 1/e ↘ 0). **f(1) = 0 n'est pas marqué** | « 1 − ln x > 0 équivaut à… » ✓ 0 < x < e · ✗ 0 < x < 1 (+9) · ✗ x > e (+24). Indices : (+9) « ln x < 1 = ln e : à quoi compare-t-on x ? » ; (+24) « ln garde l'ordre : ln x < ln e donne x … e. » |
| 30 `etude-signe-f` · V | le tableau au panneau, sans f(1) ; courbe cachée | `apres` : « f(1) = 0 : on l'ajoute au tableau. Sur ]0, 1[, ln x < 0 et x > 0 : f(x) < 0. Croissante n'est pas positive. » | « Sur ]0, 1[, f(x) est… » ✓ négatif : ln x < 0 et x > 0 · ✗ positif : f est croissante sur ]0, e] (B-sgn) · ✗ inconnu : le tableau ne le dit pas (I-int) |
| 31 `etude-solutions` · Q (réutilise `sexp 1.2.2`, `1.2.4` ; `sm 1.2.3`, `1.2.4`) | le tableau ; courbe cachée. Texte : 1/e ≈ 0,37 | la courbe de f, la droite y = 1/4, deux points (x ≈ 1,43 et x ≈ 8,61, calculés) ; `apres` : « Sur ]0, e], f est continue et strictement croissante : son image est ]−∞, 1/e], chaque valeur une fois. Sur [e,+∞[, strictement décroissante, de 1/e vers 0 sans l'atteindre : image ]0, 1/e]. 1/4 est dans les deux : une solution sur chacun. » ; `fort` : « Chaque flèche du tableau compte ses solutions. » | « f(x) = 1/4 a, sur ]0,+∞[… » ✓ deux solutions, une de chaque côté de e · ✗ une solution : 1/4 est entre −∞ et 1/e (B-2) · ✗ aucune : 1/4 n'est pas dans le tableau (I-int). Indices : (B-2) « f est-elle monotone sur ]0,+∞[ ? Compte flèche par flèche. » ; (I-int) « 1/4 est-il entre 0 et 1/e ? » |

### Partie 8 · Au bac (§7 ; scène `etude`, jeux `bac21`, `bac23` ; l'énoncé au panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 32 `bac` · Q (`sexp 1.2.1`, `sm 1.2.1` réutilisées) | « Au bac » ; titre de scène « Bac 2021, session normale », sous-titre « Problème, question 1 » ; repère vide ; panneau : la définition de f et la question 1 citées (§7.1) | `apres` : « Continue à droite en 0 : lim_{x→0⁺} f(x) = f(0). » | « Premier geste ? » ✓ calculer lim_{x→0⁺} f(x) et la comparer à f(0) · ✗ calculer f(0) avec la formule 2x ln x − 2x (D) · ✗ calculer f′(x), puis f′(0) (+10). Indices : (D) « ln 0 existe-t-il ? Que vaut f(0) d'après l'énoncé ? » ; (+10) « La question parle de continuité, pas de dérivabilité. » |
| 33 `bac-calc` · D commenté, ligne 2 choisie (question 1) | `deriv` : (1) pour x > 0, f(x) = 2x ln x − 2x · r : l'énoncé ; f(0) = 0 | ligne 3 révélée : lim_{x→0⁺} f(x) = 0 − 0 = 0 = f(0) · r : donc continue à droite en 0 ; barème « 1 : 0,5 (barème imprimé du sujet) » | « Ligne 2 : lim_{x→0⁺} 2x ln x = ? » ✓ 0 · ✗ −∞ (B-env) · ✗ elle n'existe pas (LL-b). Indices : (B-env) « Qui l'emporte en 0⁺, x ou ln x ? Revois `x-ln-x`. » ; (LL-b) « 0 × ∞ est une forme indéterminée, pas une absence de limite. Que vaut lim x ln x ? » |
| 34 `bac-lim` · D commenté, ligne 2 choisie (question 2-a) | question 2-a citée ; `deriv` : (1) lim_{x→+∞} 2x ln x = +∞ et lim_{x→+∞} (−2x) = −∞ · r : forme « +∞ − ∞ » | ligne 3 révélée : 2x → +∞ et ln x − 1 → +∞, donc lim_{x→+∞} f(x) = +∞ ; barème « 2-a : 0,5 » | « Ligne 2 : devant +∞ − ∞, le geste ? » ✓ factoriser : f(x) = 2x(ln x − 1) · ✗ conclure : +∞ − ∞ = 0 (+11) · ✗ conclure : −2x l'emporte, −∞ (B-env). Longueurs 32 / 22 / 29. Les deux leurres concluent faux (B3) ; « conclure » est la majorité, et c'est faux. Indices : (+11) « +∞ − ∞ est une forme indéterminée. Comment la lever ? » ; (B-env) « 2x ln x et 2x : lequel grandit le plus vite ? Mets 2x en facteur. » |
| 35 `bac-branche` · Q | question 2-b citée ; courbe cachée | la courbe sur [0 ; 5], la flèche verticale ; barème 0,5 | « f(x)/x = 2 ln x − 2 → +∞. Donc… » ✓ une branche parabolique de direction l'axe des ordonnées · ✗ une branche parabolique de direction l'axe des abscisses (I-br) · ✗ une asymptote oblique y = 2x (I-ob). Indices : (I-br) « f(x)/x → +∞ : la courbe monte plus vite que toute droite. » ; (I-ob) « Une asymptote oblique demande lim f(x)/x finie. » |
| 36 `bac-copie` · sans action | | `html` : la rédaction de 1, 2-a, 2-b en six lignes ; puis 3-b, f′(x) = 2 ln x + 2x × (1/x) − 2 = 2 ln x (une ligne), et le renvoi : « 7-a (la réciproque) : leçon réciproque. » | |
| 37 `bac-2` · Q, ligne choisie 1 sur 3 | « Bac 2023, session normale » / « Problème, question 1-b » ; panneau : la définition, 1-a et 1-b cités (§7.2) ; 1-a supposée traitée ; `deriv` : (1) t = √x, x = t², ln x = 2 ln t · r : l'indication du sujet | `apres.tex` : x(ln x)² = 4(t ln t)² → 0 quand t → 0⁺ | « x(ln x)², avec t = √x ? » ✓ 4(t ln t)² · ✗ 2(t ln t)² (+25) · ✗ 4 t ln t (+26). Indices : (+25) « (2 ln t)² = 4(ln t)². » ; (+26) « Où est passé x = t² ? » |
| 38 `bac-2-inf` · Q, ligne 2 sur 3 | ligne de `bac-2` écrite | `apres.tex` : (ln x)²/x = 4(ln t / t)² → 0 ; barème 1-b 0,5 | « lim_{x→+∞} (ln x)²/x = ? » ✓ 0 · ✗ +∞ (B-env) · ✗ 1 (LL-a). Indices : (B-env) « Avec t = √x, écris (ln x)²/x en fonction de ln t / t. Qui l'emporte, t ou ln t ? » ; (LL-a) « ∞/∞ est une forme indéterminée, pas 1. Pose t = √x. » |
| 39 `bac-2-fin` · Q, ligne 3 sur 3 | 1-c **seul** cité ; la ligne 1-c donnée (numérateur de 1-a → −2 en 0⁺, donc f → −∞, asymptote x = 0) ; pour la suite, une ligne donnée : f(x)/x = (1 − ln x)²/x + 2/x − 2/x². **1-d n'est pas cité, lim f n'est pas écrite** | `apres.tex` : (1 − ln x)²/x = 1/x − 2(ln x)/x + (ln x)²/x → 0, donc lim f(x)/x = 0 ; lim f = +∞ ((1 − ln x)² → +∞) ; puis 1-d cité (« … une branche parabolique de direction l'axe des abscisses… ») ; la courbe de f, la flèche horizontale ; barème 1-c 0,5 ; 1-d 0,75 | « lim_{x→+∞} (1 − ln x)²/x = ? » ✓ 0 · ✗ +∞ (B-env) · ✗ 1 (LL-a). Indices : (B-env) « Développe : 1/x − 2(ln x)/x + (ln x)²/x. Que vaut chaque terme ? » ; (LL-a) « ∞/∞ n'est pas 1. Développe le carré, puis utilise la ligne 2. » |

### Partie 9 · Le logarithme décimal (scène `etude`, jeu `log`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 40 `log-nom` · sans action | PC, SVT : « Au programme de maths PC et SVT. » ; SM : « Le cadre de maths SM ne le demande pas ; la chimie SM s'en sert (pH, pKA = −log KA). » et le bouton « Passer à la suite → ». Les courbes de ln et de log | `tex` : log x = ln x / ln 10 ; log 10 = 1 ; log(10ⁿ) = n. Texte : « log compte les puissances de 10. » Fiche `log-decimal` (pH, pKA) | |
| 41 `log-calc` · Q (`sexp 1.2.18`) | les deux courbes. Texte : « log a les mêmes règles que ln : log(ab) = log a + log b. » | `apres.tex` : log(2 × 10⁵) = log 2 + 5 ≈ 5,30 | « log(2 × 10⁵) = ? » ✓ 5 + log 2 ≈ 5,30 · ✗ 5 (+28) · ✗ ln(2 × 10⁵) ≈ 12,21 (+29) |
| 42 `log-equation` · Q (`sexp 1.2.18`) | la courbe de log seule, fenêtre x ∈ [0 ; 400] ; aucun point marqué. Texte : « Pour x réel, 10ˣ est le nombre positif dont le log vaut x : log(10ˣ) = x (admis). log est strictement croissante. » | le point (300 ; log 300) de la courbe de log, et sa hauteur lue « ≈ 2,48 » ; `apres.tex` : 10ˣ = 300 ⇔ x = log 300 = 2 + log 3 ≈ 2,48 ; 10ˣ ≤ 300 ⇔ x ≤ log 300 | « 10ˣ = 300 ⇔ ? » ✓ x = log 300 ≈ 2,48 · ✗ x = 30 (+30) · ✗ x = ln 300 ≈ 5,70 (+29) |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 43 `q1` · V · copie fautive | « Une copie : “ln x et x tendent vers +∞, donc lim_{x→+∞} ln x / x = 1.” Son erreur ? » | | ✓ ∞/∞ est une forme indéterminée : la limite vaut 0 (croissance comparée) · ✗ aucune : deux infinis se simplifient (LL-a) · ✗ la limite vaut +∞, car ln x l'emporte (B-env) |
| 44 `q2` · V · copie fautive | « Une copie : “(ln(2x + 1))′ = 1/(2x + 1).” Son erreur ? » | | ✓ il manque u′ = 2 : 2/(2x + 1) · ✗ aucune : la dérivée de ln est 1/x (DU) · ✗ il fallait −2/(2x + 1)² (+31) |
| 45 `q3` · V · copie fautive | « Une copie : “lim_{x→0⁺} (ln x)/x = 0, par croissance comparée.” Son erreur ? » | | ✓ pas de forme indéterminée : la limite vaut −∞ · ✗ aucune : ln x / x → 0 est une limite du cours (+22) · ✗ la limite vaut +∞, car 1/x → +∞ (B-sgn : le signe de ln x près de 0 oublié) |
| 46 `fin` · `end` | six lignes : lim_{0⁺} ln x = −∞, lim_{+∞} ln x = +∞ ; ln x ≤ x − 1 (tangente en 1) ; ln(1 + x)/x → 1 en 0 ; ln x / xⁿ → 0 en +∞, xⁿ ln x → 0 en 0⁺ ; branche parabolique de direction l'axe des abscisses ; (ln u)′ = u′/u. Paris rappelés (`feuille-pari`, `position-pari`, `mercator`, `course-pari`). Renvois piège par piège (§8) | | |

---

## 5. Les étapes modèles, entièrement rédigées

### 5.1 `feuille-pari` · pari de l'énigme (étape 3)

- **Partie** : L'énigme. **Scène** `course`, `set: { mode: 'feuille', h: 0, x: 12, lin: 0 }` : titre « Une
  feuille » ; sous-titre « unité : 1 cm ». Repère x de 0 à 12 cm, y de 0 à 30 cm ; la courbe de ln sur
  [0,6 ; 12] ; les points (1 ; 0), (e ; 1), (10 ; 2,3) étiquetés ; la droite y = 25 en pointillés,
  étiquetée « 25 cm ». Avant : `sav-rappel` (ln′ = 1/x, ln(2ⁿ) = n ln 2 au panneau).
- **Texte** : « Trace la courbe de ln sur une feuille, 1 cm par unité. À x = 10 cm, elle n'est qu'à
  2,3 cm de l'axe, et sa pente 1/x ne cesse de diminuer. » « Tu prolonges l'axe vers la droite, autant
  qu'il faut. »
- **Question** (`BET`) : « La hauteur de 25 cm, la courbe… » Trois ordres de grandeur, même forme
  (aucune raison écrite) :
  1. « l'atteint, à quelques mètres » · fb : « Pari noté. Choisis la hauteur, la scène dit jusqu'où
     aller. »
  2. « l'atteint, plus loin que la Lune » · fb : idem
  3. « ne l'atteint jamais, elle plafonne » · fb : idem
  Longueurs 28 / 33 / 34. Leurre principal : (3), +1. (1) affronte l'ordre de grandeur (+4 : la distance
  lue à l'échelle de la hauteur). Deux options se défendent (B1), et l'élève a de quoi raisonner : avec
  ln(2ⁿ) = n ln 2 ≈ 0,69 n au panneau, 25 cm demande n ≈ 36, soit 2³⁶ cm, près de 690 000 km.
- **Révélation** : aucune (la manipulation suivante tranche ; le curseur est déverrouillé par le choix).
- **Après** : rien ; `feuille-curseur` dit, selon le pari, « Tu avais parié… » au cran 25.
- **Retour au pari** : `retour-carre` (texte dépendant du pari, forme de `egales`, séance 1 l. 789).

### 5.2 `position-pari` · pari de prédiction, figure-clé (étape 9)

- **Partie** : Près de 1. **Scène** `etude`, `set: { f: 'ln', cb: 0, tan: 1, pt: 1, zm: 1 }` : titre
  « La courbe et sa tangente » ; sous-titre « en (1 ; 0) ». Fenêtre serrée x ∈ [0,5 ; 1,5],
  **y ∈ [−0,8 ; 0,6]** (`zm` 1 ; ln 0,5 ≈ −0,69 reste dans le cadre) ; la droite y = x − 1 et le point
  (1 ; 0) ; **la courbe cachée** (elle l'est depuis `tangente1`). Avant : `tangente1`, son `apres`
  (ln′(1) = 1, ln 1 = 0).
- **Texte** : « Tu connais la pente de ln en chaque point : 1/x. Elle vaut 1 en x = 1, plus de 1 avant,
  moins de 1 après. » (fait de séance 1, pas la réponse : il faut en tirer la position.)
- **Question** (`BET`) : « Près de (1 ; 0), puis loin, la courbe de ln est… »
  1. « au-dessous de sa tangente » · fb : « Pari noté. Regarde. »
  2. « au-dessus de sa tangente » · fb : idem
  3. « de part et d'autre, elle la traverse en 1 » · fb : idem
  Longueurs 26 / 26 / 42. Leurre principal : (2), +2 (« une courbe qui monte est au-dessus de sa
  tangente ») ; (3) affronte +12 (la tangente prise pour une sécante qui coupe la courbe).
- **Révélation** : `cb` 0 → 1 (1 200 ms), la courbe dans la fenêtre serrée, collée à la droite, sous
  elle des deux côtés ; puis `zm` 1 → 0 (2 400 ms) : la fenêtre s'élargit à x ∈ [−0,5 ; 9], l'écart
  grandit ; l'étiquette « au-dessous, sauf en (1 ; 0) » paraît en dernier.
- **Après** (`html`) : « Avant 1, la pente de ln dépasse 1 : en reculant vers la gauche, la courbe
  descend plus vite que la droite. Après 1, elle monte moins vite. Des deux côtés, elle reste dessous. »
- **Retour au pari** : `preuve-tangente` le prouve ; `retour-direction` le prolonge (sous toute droite,
  loin).

### 5.3 `course-preuve` · dérivation dont l'élève choisit le coup (étape 15)

- **Partie** : Très loin. **Scène** `course`, mode `course`, x = 10⁶ (fin de la course). Avant : le pari
  `course-pari` et sa course.
- **Texte** (dépend de `course-pari`) : (0) « Tu avais parié sur 0 : voici la preuve. » ; (1) « Tu avais
  parié sur 1 : la colonne dit autre chose. Voici pourquoi. » ; (2) « Tu avais parié sur +∞ : c'est x
  qui l'emporte. Voici pourquoi. » ; sinon « Voici la preuve. »
- **`deriv`** :
  1. pour tout X > 0, ln X ≤ X − 1 < X · r : « la tangente en 1 (`preuve-tangente`) »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 1ʳᵉ ligne) : « Dans la ligne 1, quel X choisir pour
  prouver ln x / x → 0 ? » Options nues :
  1. ✓ « X = √x » · fb : « Oui : ln √x = ½ ln x < √x, donc ln x < 2√x, et ln x / x < 2/√x, qui tend
     vers 0. »
  2. ✗ « X = x » · fb : « Tu obtiens ln x < x, donc ln x / x < 1 : une borne qui ne tend pas vers 0. Il
     faut un X qui grandit moins vite que x. » · indice : « Avec X = x, que vaut la borne de ln x / x ?
     Tend-elle vers 0 ? »
  3. ✗ « X = x² » · fb : « Tu obtiens 2 ln x < x², donc ln x / x < x/2 : une borne qui tend vers +∞.
     Elle ne prouve rien. » · indice : « Avec X = x², ln x / x < x/2. Que fait x/2 en +∞ ? »
  Longueurs 6 / 5 / 6. Chaque leurre mène à un échec réel de la preuve, pas à la bonne limite (B3).
  Le seul geste qui demande une idée, le choix de X, est celui que l'élève fait.
- **Après** : `apres.tex` : ln √x = ½ ln x (séance 1, la racine) ; ½ ln x < √x, donc ln x < 2√x ; pour
  x > 1, 0 < ln x / x < 2/√x ; 2/√x → 0, donc lim_{x→+∞} ln x / x = 0 (encadrement, leçon limites).
  `html` : « Le bac 2020 (sciences expérimentales, exercice 3, 1-c) fait montrer “$0 \le \ln x \le
  2\sqrt{x}$”. »
- Conceptions : aucune du §6 ne porte ces deux leurres (ce sont des choix stériles, pas des erreurs de
  calcul) ; QP (ln √x = 2 ln x) et +14 (le ½ passé du mauvais côté) vont au gabarit 2. Le pari
  `course-pari` revient par le texte.

### 5.4 `mercator` · pari historique (étape 13)

- **Place** : après `taux-1` et `habille`, pour que rien de ce qu'il montre ne donne une réponse à venir.
  **Scène** `etude`, jeu `ln`, fenêtre `zm` 1 ; la courbe et la tangente y = x − 1. Tag `1668`. Titre
  « 1668 : Mercator ».
- **Texte** : « En 1668, Nicolaus Mercator écrit ln(1 + x) comme une somme sans fin de termes. » « Son
  premier terme est… »
- **Question** (`BET`) : 1. « x » · 2. « ln x » (PS : ln(1 + x) = ln 1 + ln x) · 3. « 1 + x » (+13 : ln
  « ne change rien »). Retours : « Pari noté. Regarde ce qu'il a écrit. » B1 : l'élève a de quoi
  raisonner (`taux-1` : ln(1 + x)/x → 1) ; les deux leurres restent défendables pour qui ne fait pas le
  lien.
- **Révélation** : `rv` 0 → 1 sous le titre : « ln(1 + x) = x − x²/2 + x³/3 − … » avec la mention « (la
  suite est hors programme) » ; puis le point (1 + x ; ln(1 + x)) pour x = 0,1 et la lecture
  « x = 0,1 : ln 1,1 ≈ 0,095 ».
- **Après** : « La tangente y = t − 1, lue en t = 1 + x, donne x : le premier terme de Mercator. C'est la
  limite de `taux-1`, écrite autrement. »
- Conceptions : (2) PS, leurre principal ; (3) +13. Source §9.2.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/fonction-logarithme/items.yaml` (préfixe `mc.math.maths_fonction_logarithme.`,
abrégé ci-dessous) ; bible A6 (B-) ; `derivation.md` §6 (I-br, I-fxs, I-ob, I-asy) ; `tvi.md` §6 (B-2,
I-int) ; ajoutées ici (+). **L'id `limites-de-ln` porte cinq faces** (sa description, l. 33-35) : LL-a
∞/∞ lu 1, LL-b 0 × ∞ lu directement, LL-c ln x croît comme x, LL-d la limite en 0⁺ confondue avec
ln 1 = 0, LL-e forme indéterminée prise pour une absence de limite. **Cette table est la liste
« conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étapes (leurre) |
|---|---|---|---|
| D | conditions d'existence oubliées (ln 0 calculé) | items `domaine-neglige` ; bible | `bac` ; gabarit 7 |
| PS | ln(a + b) = ln a + ln b | items `produit-somme-confondus` ; bible | `mercator` (pari, principal) |
| QP | règle de la puissance mal appliquée (ln √x = 2 ln x) | items `regles-quotient-puissance` | gabarit 2 (leurre `2 ln x < √x`) ; `course-preuve` l'écrit juste dans son après |
| DU | (ln u)′ = 1/u ou = u′ | items `derivee-de-ln-u` | `ln-u`, `ln-3x`, `q2` ; gabarit 3 |
| LL-a | ∞/∞ = 1 | items `limites-de-ln` | `course-pari` (pari, principal), `bac-2-inf`, `bac-2-fin`, `q1` ; gabarit 2 |
| LL-b | 0 × ∞ sans limite | idem | `bac-calc` ; gabarit 2 |
| LL-c | ln x croît comme x | idem | `retour-carre` (« doubler la distance ») |
| LL-d | lim_{0⁺} ln x = ln 1 = 0 | idem | `zero-plus`, `rappel` ; gabarit 1 |
| LL-e | 0/0 : pas de limite | idem | `taux-1` ; gabarit 2 |
| VS | signe de f′ et variations lus à l'envers | items `lecture-variations-signe` | `ln-u-signe` ; gabarits 5, 7 |
| UB, B-2 | unicité sans monotonie | items `unicite-bijection-tvi` ; `tvi.md` | `etude-solutions` ; gabarit 7 |
| Z | 0/0 évalué 0 | items `forme-0-sur-0-non-reconnue` | `taux-1` ; gabarit 2 |
| FM | facteur oublié (ln(1 + 3x)/x → 1), ou ajouté | items `facteur-multiplicatif-oublie` | `habille` (deux faces) ; gabarit 2 |
| B-sgn | ln x < 0 sur ]0, 1[ oublié dans un tableau de signes | bible A6 | `etude-signe-f`, `q3` ; gabarit 7 |
| B-env | croissances comparées à l'envers | bible A6 | `course-pari` (+∞), `bac-calc`, `bac-lim`, `bac-2-inf`, `bac-2-fin`, `q1` ; gabarit 2 |
| I-br | axe des abscisses et axe des ordonnées inversés | `derivation.md` | `bac-branche` ; gabarit 6 |
| I-fxs | lim f(x)/x prise pour lim f (asymptote y = 0) | `derivation.md` | `branche` ; gabarit 6 |
| I-ob | asymptote oblique sans limite finie | `derivation.md` | `bac-branche` ; gabarit 6 |
| I-asy | asymptotes verticale et horizontale confondues | `exercices/logarithme.js` l. 742 | `branche`, `etude-inf` ; gabarits 6, 7 |
| I-int | une valeur doit être écrite dans le tableau | `tvi.md` | `etude-signe-f`, `etude-solutions` ; gabarit 7 |
| +1 | ralentir, c'est plafonner | ajoutée (items exp `bijection`, `fonction-exponentielle.md` §5) | `feuille-pari` (pari, principal), `sans-fin` |
| +2 | une courbe croissante est au-dessus de sa tangente | ajoutée | `position-pari` (pari, principal) ; gabarit 4 |
| +3 | ln u est croissante comme ln | ajoutée | `ln-u-signe` ; gabarit 3 |
| +4 | x et ln x confondus (hauteur et distance) | ajoutée | `feuille-pari`, `sans-fin` |
| +5 | 1/x → +∞ lu comme la limite, signe de ln x oublié | ajoutée | `zero-plus`, `etude-0` ; gabarit 1 |
| +6 | ln(2x) = 2 ln x | ajoutée (voisine de QP ; forme calculée de LL-c) | `retour-carre` |
| +7 | dérivée d'un quotient = quotient des dérivées | ajoutée | gabarits 3, 7 |
| +8 | u′v − uv′ inversé | ajoutée | `etude-derivee` |
| +9 | ln x < 1 ⇔ x < 1 | ajoutée | `etude-signe` ; gabarit 7 |
| +10 | continuité vérifiée par la dérivée | ajoutée | `bac` |
| +11 | ∞ − ∞ = 0 | ajoutée ; `logarithme.js` l. 748 | `bac-lim` ; gabarit 2 |
| +12 | la tangente coupe la courbe | ajoutée | `position-pari` (3) |
| +13 | ln(1 + x) ≈ 1 + x | ajoutée | `mercator` (3) |
| +14 | le ½ passé du mauvais côté | ajoutée | gabarit 2 |
| +15 | pente et abscisse, pente et hauteur confondues | séance 1, `pente` | `savoir` |
| +16 | tangente sans le point de contact | `logarithme.js` l. 697 (« oublier l'ordonnée ») | `tangente1` ; gabarit 4 |
| +17 | ln a pris pour pente | `logarithme.js` l. 695 | `tangente1` ; gabarit 4 |
| +18 | x > 0 étendu à x − 1 | ajoutée (forme exp `preuve-tangente`) | `preuve-tangente` ; gabarit 5 |
| +19 | lim de ln(1/x) lue sur x seul | ajoutée | `rappel` |
| +20 | multiplier par e double le ln | ajoutée | `retour-carre` |
| +21 | (ln 3x)′ = 3/x | ajoutée (face de FM) | `ln-3x` ; gabarit 3 |
| +22 | croissance comparée là où il n'y a pas de forme indéterminée | ajoutée | `etude-0`, `q3` ; gabarit 2 |
| +23 | branche parabolique pour une limite finie | ajoutée | `etude-inf` ; gabarit 6 |
| +24 | l'ordre renversé par ln | séance 1, `croissance-2` | `etude-signe` |
| +25, +26 | carré mal développé ; x = t² oublié | ajoutées | `bac-2` ; gabarit 2 |
| +27 | (ln x)²/x lu (ln x / x)² | ajoutée | gabarit 2 (avec un retour : l'égalité est fausse même si la limite tombe juste) |
| +28 | log(m × 10ᵏ) = k | `logarithme.js` l. 537 | `log-calc` ; gabarit 8 |
| +29 | log et ln confondus | `logarithme.js` l. 537 | `log-calc`, `log-equation` ; gabarit 8 |
| +30 | 10ˣ lu 10x | ajoutée | `log-equation` ; gabarit 8 |
| +31 | (ln u)′ confondue avec (1/u)′ | ajoutée | `q2` |
| +32 | v² perdu dans (u/v)′ | ajoutée | `etude-derivee` |
| +33 | la valeur de g prise pour le signe de g′ | ajoutée | `preuve-tangente` |
| +34 | ln(1/X) écrit ln X (signe perdu) | ajoutée (séance 1 a fait ln(1/a) = −ln a) | `x-ln-x` ; gabarit 2 |
| +35 | x remplacé par X au lieu de 1/X | ajoutée | `x-ln-x` |

**Un leurre principal par pari** (B5) : `feuille-pari` +1 ; `position-pari` +2 ; `mercator` PS ;
`course-pari` LL-a. **Toutes les conceptions d'A6 ont leur étape** (PS, B-sgn, B-env ici) sauf
ln(ab) = ln a × ln b et les conditions d'existence d'une équation, affrontées en séance 1 (`r-quotient`,
`retour`, `bac-rejet`). QP n'est pas une conception d'A6 : elle passe au gabarit 2.

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot des fichiers cités. Sujets SExp, « Statut : vérifié » (le bandeau du
fichier dit « non vérifiées » : §9.3 point 2).

### 7.1 L'exemple commenté : SExp 2021, session normale, problème, questions 1, 2-a, 2-b

`fonction-logarithme.md` l. 84-89 : « Soit la fonction $f$ définie sur $[0, +\infty[$ par : $f(0) = 0$
et $f(x) = 2x\ln x - 2x$ si $x > 0$ » ; « 1. (0,5) Montrer que $f$ est continue à droite au point $0$. » ;
« 2. a) (0,5) Calculer $\displaystyle\lim_{x \to +\infty} f(x)$ » ; « b) (0,5) Calculer
$\displaystyle\lim_{x \to +\infty} \dfrac{f(x)}{x}$ puis interpréter géométriquement le résultat ».
Pour `bac-copie`, l. 91 : « b) (0,5) Calculer $f'(x)$ pour tout $x$ de $]0, +\infty[$ ». Aucun encadré
« admis » : tout est de cette leçon. Lignes : `bac` (premier geste) ; `bac-calc` (question 1, ligne 2
choisie) ; `bac-lim` (question 2-a, le geste devant +∞ − ∞) ; `bac-branche` (2-b choisie) ;
`bac-copie`. Une question du sujet par étape (B4). Barème : 0,5 par question, cité.

### 7.2 Le second exemple, que l'élève complète : SExp 2023, session normale, problème, 1-b, 1-c, 1-d

`fonction-logarithme.md` l. 121, 124-127 : « On considère la fonction numérique $f$ définie sur
$]0,+\infty[$ par $f(x) = 2 - \dfrac{2}{x} + (1 - \ln x)^2$ » ; « a) (0,25) Vérifier que pour tout
$x \in ]0,+\infty[$ : $f(x) = \dfrac{3x - 2 - 2x\ln x + x(\ln x)^2}{x}$ » ; « b) (0,5) Montrer que
$\displaystyle\lim_{x \to 0^+} x(\ln x)^2 = 0$ et que $\displaystyle\lim_{x \to +\infty}
\dfrac{(\ln x)^2}{x} = 0$ *(On peut poser : $t = \sqrt{x}$)* » ; « c) (0,5) Déduire que
$\displaystyle\lim_{x \to 0^+} f(x) = -\infty$, puis donner une interprétation géométrique du
résultat. » ; « d) (0,75) Calculer $\displaystyle\lim_{x \to +\infty} f(x)$, puis montrer que la courbe
$(C_f)$ admet une branche parabolique de direction l'axe des abscisses au voisinage de $+\infty$ ».
L'élève choisit trois lignes (`bac-2`, `bac-2-inf`, `bac-2-fin`). B3 : chaque leurre conclut faux ou
part d'une égalité fausse. La ligne 1-c (numérateur → −2, donc f → −∞, asymptote x = 0) est donnée dans
`bac-2-fin` avant la question. **La question 1-d n'est citée qu'à l'après de `bac-2-fin`** : son texte
dit « branche parabolique de direction l'axe des abscisses », et la question porte sur le calcul qui y
mène, lim (1 − ln x)²/x.

### 7.3 Les questions de limites et d'étude avec ln, telles qu'elles tombent

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2019 N, problème, 1 (0,5) | « Calculer $\displaystyle\lim_{\substack{x \to 0 \\ x > 0}} f(x)$ puis interpréter le résultat géométriquement » | `fonction-logarithme.md` l. 30 | gabarits 1, 6 |
| SExp 2019 N, 2-c (0,5) | « Montrer que pour tout $x$ de $]0,+\infty[$, $\dfrac{(\ln x)^2}{x} = 4\left(\dfrac{\ln\sqrt{x}}{\sqrt{x}}\right)^2$ puis en déduire que $\displaystyle\lim_{x \to +\infty} \dfrac{(\ln x)^2}{x} = 0$ » | l. 33 | gabarit 2 |
| SExp 2019 N, 2-d (0,75) | « Montrer que $(C)$ admet au voisinage de $+\infty$ une branche parabolique de direction asymptotique la droite $(\Delta)$ d'équation $y = x$ » | l. 34 | gabarit 6 |
| SExp 2019 N, 3-a (0,5) | « Montrer que pour tout $x$ de $]0,1]$ : $(x-1) + \ln x \le 0$ et que pour tout $x$ de $[1,+\infty[$ : $(x-1) + \ln x \ge 0$ » | l. 35 | gabarit 5 |
| SExp 2021 N, 3-a (0,75) | « Calculer $\displaystyle\lim_{x \to 0^+} \dfrac{f(x)}{x}$ et interpréter géométriquement le résultat » | l. 90 | gabarit 6 (renvoi demi-tangente : leçon dérivation) |
| SExp 2021 N, 6-a, 6-b | « Déterminer le minimum de $f$ sur $]0, +\infty[$ » ; « En déduire que pour tout $x$ de $]0, +\infty[$, $\ln x \ge \dfrac{x - 1}{x}$ » | l. 97-98 | gabarit 5 |
| SExp 2023 N, 2 (0,5) | « Montrer que pour tout $x \in ]0,+\infty[$ : $f'(x) = \dfrac{2(1 - x + x\ln x)}{x^2}$ » | l. 128 | gabarit 7 |
| SExp 2020 N, ex. 3, 1-c, 1-d | « en déduire que pour tout $x$ de $[1,+\infty[$, $0 \le \ln x \le 2\sqrt{x}$ » ; « Montrer que pour tout $x$ de $[1,+\infty[$, $0 \le \dfrac{(\ln x)^3}{x^2} \le \dfrac{8}{\sqrt{x}}$ et en déduire $\displaystyle\lim_{x \to +\infty} \dfrac{(\ln x)^3}{x^2}$ » | `limites-continuite.md` l. 72-73 | `course-preuve` (`html`) ; gabarit 2 (b, H3) |
| SExp 2024 N, II 3-a (0,5) | « Montrer que pour tout $x \in \mathbb{R}$ : $f'(x) = \dfrac{1 - x}{e^x - x}$ » ($f(x) = x + 1 - \ln(e^x - x)$) | `fonction-logarithme.md` l. 183 | renvoi seulement (exp non supposée) ; gabarit 3 (forme ln u, u sans exp) |

**Ce qu'on ne trouve pas** : aucune question SExp transcrite sur ln(1 + x)/x ; aucune sur le logarithme
décimal (recherche « log » dans `docs/sujets/maths/` : les gabarits 8 reprennent la forme du cadre) ;
aucune sur un système logarithmique. Aucune phrase sur ce que « le correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/ln-fonction.js`), huit gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Cinq gabarits existent déjà** dans `logarithme.js` (`seance: 2`) : ils
**déménagent** ici, enrichis (§10 point 6). Niveaux d'habileté des cadres : SExp 50/35/15
(`maths-sexp.yaml`, `epreuve.habiletes`, p. 5), SM 40/40/20 (`maths-sm.yaml`, p. 6) ; H1 « Application
directe des connaissances », H2 « Evoquer et appliquer des connaissances non explicites […] dans une
situation habituelle », H3 « Traiter des situations inhabituelles par synthèse de connaissances et de
résultats ». **Seul le classement de chaque gabarit en H1, H2 ou H3 est une lecture de l'auteur**
[DÉDUIT].

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `lnf-limites-base` | H1 | ln(ax + b) ou ln(1/x), a·ln x + c, aux bornes du domaine (a ∈ {−3…3}∖{0}) ; « Calculer lim … » ; interprétation (asymptote verticale) | `sexp 1.2.19`, `sm 1.3.11` | LL-d, +5, I-asy. **Rejet** : borne où la limite est finie quand le leurre +5 retombe juste |
| 2 | `lnf-croissances` (reprend `ln-limites`) | (a) H2, (b) H3 | (a) ln x / xⁿ, xⁿ ln x, x(ln x)², ln x − ax, ln(1 + ax)/x, ln x/(x − 1) en 1, ∞ − ∞ à factoriser ; (b) questions inhabituelles par synthèse : (ln x)ᵏ/x avec t = √x (forme 2023 N 1-b, 2019 N 2-c), (ln x)³/x² par encadrement (forme 2020 N ex. 3, 1-d) | `sexp 1.2.19`, `sm 1.3.11` | LL-a, LL-b, LL-e, Z, FM, B-env, QP, +11, +14, +22, +25, +26, +27, +34. **Rejet** : tout tirage où un leurre de calcul retombe sur la bonne limite ; +27 n'est proposé qu'avec un retour qui dit l'égalité fausse |
| 3 | `lnf-derivee-u` (reprend `ln-derivee`) | (a) H1, (b) H2 | (a) (ln u)′, u polynôme de degré 1 ou 2 positif sur l'intervalle, ou u = (αx + β)/(γx + δ) ; (b) les variations de ln u par celles de u. (« Vérifier que F est une primitive de f » : retiré, leçon calcul intégral, §1.4) | `sexp 1.2.6`, `1.2.7` ; `sm 1.3.2`, `1.3.3` | DU, +3, +21, +7, +31. **Rejet** : u qui s'annule dans l'intervalle |
| 4 | `lnf-tangente` (reprend `ln-tangente`) | H1 | tangente à ln en a ∈ {1, 2, 3, e, 1/2} ou à ln u ; position par rapport à y = x − 1 | `sexp 1.2.22`, `sm 1.3.16` | +16, +17, +2 |
| 5 | `lnf-inegalite` | H2 | g(x) = x − 1 − ln x, ln x − (x − 1)/x, ou (x − 1) + ln x par morceaux (forme 2019 N 3-a, 2021 N 6-b) : g′, signe, minimum, inégalité | `sexp 1.2.13`, `sm 1.3.6` | +18, +33, VS |
| 6 | `lnf-branches` | H2 | limites données (lim f, lim f/x, lim f − ax) ou f ∈ {x − ln x, x + ln x, x ln x, (ln x)², x + 1/2 + ½(ln x)² …} : la branche ou l'asymptote, dite comme au bac (« de direction l'axe des abscisses », « des ordonnées », « la droite d'équation y = x » ; formes 2019 N 1, 2-d ; 2021 N 2-b ; 2023 N 1-d) | `sexp 1.2.22`, `sm 1.3.16` | I-br, I-fxs, I-ob, I-asy, +23 |
| 7 | `lnf-etude` (reprend `ln-etude`) | H2 | familles ax − ln x, (ln x)/x, a x ln x − bx, (ln x)², x − 1 − ln x : limites, f′, tableau, signe, nombre de solutions de f(x) = k (k tiré dans l'image, d'un côté ou des deux). Ces études sont la situation habituelle du problème (2019 N, 2021 N, 2023 N) | `sexp 1.2.19`, `1.2.22`, `1.2.7` ; `sm 1.3.11`, `1.3.16`, `1.3.3` ; réutilisées : `sexp 1.2.2`, `1.2.4`, `1.2.8` ; `sm 1.2.3`, `1.2.4`, `1.3.4` (en SM, le compte des solutions passe par l'image de chaque intervalle, §1.3) | D, VS, B-sgn, B-2, I-int, +7, +9. **Rejet** : k égal à un extremum |
| 8 | `log-decimal` (déménagé tel quel, `filieres: ['PC', 'SVT']`) | H1 | 10ˣ = m·10ᵏ, 10ˣ ≤ a, 10ˣ ≥ a | `sexp 1.2.18` | +28, +29, +30, sens inversé |

**Poids de tirage** (respectent les habiletés des cadres) : PC, SVT : H1 = 1 (20), 3a (10), 4 (10),
8 (10) = 50 | H2 = 2a (10), 3b (5), 5 (5), 6 (5), 7 (10) = 35 | H3 = 2b (15) = 15. SM : H1 = 1 (15),
3a (10), 4 (15) = 40 | H2 = 2a (10), 3b (5), 5 (5), 6 (10), 7 (10) = 40 | H3 = 2b (20) = 20. Le
gabarit 8 n'est pas tiré en SM (aucune capacité de maths SM ; la partie 9 y est un enrichissement).
**Renvois de `fin`** : limites aux bornes → 1 ; croissances comparées et ln(1 + x)/x → 2 ; (ln u)′ → 3 ;
tangente → 4 ; inégalité → 5 ; branches → 6 ; étude → 7 ; log (PC, SVT) → 8. Toutes les capacités
déclarées sont enseignées (B7).

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Énigme** : ln 10 ≈ 2,3026 ; distances x = e^H cm : H = 5 : 148,4 cm ; 10 : 22 026 cm ≈ 220 m ; 15 :
3,27 × 10⁶ cm ≈ 32,7 km ; 20 : 4,85 × 10⁸ cm ≈ 4 852 km ; 25 : 7,20 × 10¹⁰ cm ≈ 720 049 km
(720 049 / 384 400 ≈ 1,87) ; 50 : (7,20 × 10¹⁰)² cm ≈ 5,18 × 10²¹ cm ≈ 5,2 × 10¹⁶ km. Le code calcule
avec `Math.exp` ; l'écran ne dit jamais « e²⁵ ». Raisonnement de `feuille-pari` : 25 / ln 2 ≈ 36,07 ;
2³⁶ cm ≈ 6,87 × 10¹⁰ cm ≈ 687 000 km.
**Bornes** : 1500 × 0,693147 ≈ 1039,7 ; ln 1001 ≈ 6,909. **Taux** : ln(1 + h)/h = 0,6931 (h = 1),
0,8109 (0,5), 0,9531 (0,1), 0,9950 (0,01) ; ln 1,1 ≈ 0,09531. **Course** : ln x / x = 0,2303 (10),
0,04605 (100), 0,006908 (1 000), 1,38 × 10⁻⁵ (10⁶). **Choix de X à `course-preuve`** : X = x donne
ln x / x < 1 ; X = x² donne 2 ln x < x², ln x / x < x/2 → +∞ ; X = √x donne ln x < 2√x, ln x / x <
2/√x → 0 (maximum de ln x − 2√x en x = 1 : −2). **x ln x** : (1/X) ln(1/X) = −(ln X)/X.
**Retour** : ln x = 0,1x en x ≈ 1,118 et x ≈ 35,77. **ln u** : (x − 2)² + 1 ≥ 1, f(2) = 0. **Étude** :
f(e) = 1/e ≈ 0,3679 ; f(x) = 1/4 en x ≈ 1,4296 et x ≈ 8,6132. **Bac 2021** : f′(x) = 2 ln x ;
f(1) = −2 ; f(e) = 0 ; f(x)/x = 2 ln x − 2. **Bac 2023** : x(ln x)² = 4(t ln t)² ;
(ln x)²/x = 4(ln t / t)² ; numérateur de 1-a → −2 en 0⁺ ; f(x)/x = (1 − ln x)²/x + 2/x − 2/x² → 0.
**Log** : log 2 ≈ 0,30103 ; ln(2 × 10⁵) ≈ 12,206 ; log 300 ≈ 2,4771 ; ln 300 ≈ 5,7038.
**Contrôle des leurres, étape par étape (refait à la révision)** : aucun leurre n'égale la bonne
réponse ; aucun leurre ne retombe sur la bonne limite (B3 : `bac-2-inf` et `course-preuve` corrigés) ;
courbes cachées à `tangente1`, `position-pari`, `x-ln-x`, `ln-u*`, `etude-*` jusqu'à `etude-solutions`,
`bac-branche` ; `taux-1` passe avant `mercator` ; `ln-u-nom` après `ln-u-signe` ; f(1) = 0 posé à
l'après de `etude-signe-f` ; 1-d cité après `bac-2-fin`. **Ce qui reste au panneau, assumé** : à
`bac-2-fin`, l'après de `bac-2-inf` ((ln x)²/x → 0) est un outil, il faut encore développer le carré ;
à `branche`, lim ln x = +∞ est une donnée nécessaire à la question, et I-fxs est précisément l'erreur
de qui ne la lit pas.

### 9.2 L'histoire et les données (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `mercator` (pari, tag `1668`, étape 13) | Mercator publie en 1668, dans *Logarithmotechnia*, la série ln(1 + x) = x − ½x² + ⅓x³ − ¼x⁴ + … | MacTutor, [Nicolaus Mercator](https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Nicolaus/) (lu le 2026-12-12) : « He published this in *Logarithmotechnia* 1668 » | [V] titre, année, série. **Non affichés** : le lieu, Mengoli (cité par la même page) |
| 2. l'énigme (donnée, pas d'histoire) | distance Terre-Lune : demi-grand axe 384 400 km | NASA, [Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html), « Semimajor axis (10⁶ km) 0.3844 » (lu le 2026-12-12) | [V] ; l'écran dit « distance Terre-Lune » |
| 3. aucune | Non utilisés : Euler ; Saint-Vincent et Sarasa (déjà en séance 1) | | |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Mercator** : la série est lue sur MacTutor, pas sur l'imprimé de 1668. Le lieu de publication
   (Londres ?) n'est pas vérifié : non affiché.
2. **Les transcriptions** : `fonction-logarithme.md` dit en tête « Transcriptions non vérifiées », et
   chaque entrée citée porte « Statut : vérifié ». Je me suis fié au statut ; je n'ai pas relu les scans.
3. **ln(1 + x)/x en SM** : lu dans `_incoming/maths-sm-2022-n.md`, `-2023-n.md` (sas) ; aucun énoncé
   affiché.
4. **Partie 9 en SM** : la phrase « Le cadre de maths SM ne le demande pas ; la chimie SM s'en sert
   (pH, pKA = −log KA) » s'appuie sur `maths-sm.yaml` l. 63-65 et `pc-sm.yaml` 2.2.3.2, 2.2.3.6
   (p. 16), 2.2.1.3 (p. 15), 2.2.3.4 (p. 16), relus. Elle n'affirme rien du programme d'enseignement SM.
5. **10ˣ pour x réel en PC/SVT** : le cadre SExp exclut les puissances réelles (`maths-sexp.yaml` l. 133)
   mais nomme 10^x dans `1.2.18` ; la leçon définit 10ˣ par log (admis). À confirmer contre le programme.
6. **Conceptions ajoutées** (+1 à +35) : sans mesure de fréquence.
7. **390 px** : tableaux de `tableau-ln` et `etude-signe` ; colonne de `course` ; la série sous le titre de
   `mercator`, **mention « hors programme » comprise** (elle doit rester visible).
8. **Niveaux** des gabarits : classement H1/H2/H3 de l'auteur ; les poids eux-mêmes sont ceux des cadres.
9. **ln(1 + x)/x → 1 en SExp** : aucun appui dans le cadre ni dans un sujet SExp ; la bible (A6 l. 355)
   ne cite pas de source. À confirmer contre les orientations pédagogiques ; d'ici là, présentée comme
   « à savoir redémontrer » (§1.3).
10. **« Sans calculatrice » en SM** : règle de `bible/00-reussir-le-bac.md` l. 161, pas du cadre
    (`maths-sm.yaml` l. 143 : « pas de mention de la calculatrice »). Marquée [DÉDUIT].
11. **Concavité avec ln** : relu dans `derivation-moteur.js` : `concavite` (x³ − 3x), `inflexion-piege`
    (x⁴) et `bac-2-inflexion` (SExp 2020, une fonction en e^{x−2}) ; **aucun exemple avec ln**. La
    déclaration « partielle » de `1.2.22`/`1.3.16` laisse donc concavité et inflexion des fonctions avec
    ln (2019 N Q4, 2023 N Q3-b/c) sans étape nulle part. À décider (§10 point 7).
12. **Lacunes à inscrire hors de ce plan** : systèmes (`sexp 1.2.17`/`sm 1.3.10`, §10 point 5) et
    concavité avec ln (point 11) doivent aller dans `docs/ETAT.md` ou la file d'Antigravity ; cette
    révision ne modifie aucun autre fichier, c'est à la séance principale de le faire.

---

## 10. Décisions (chaque question porte son choix par défaut, appliqué tel quel)

1. **Place dans le parcours** : **défaut**, juste après `/pilote/logarithme`, sans rien supposer de
   l'exponentielle (aucun eˣ affiché, distances en km). Si l'élève a fait l'exponentielle, `sans-fin`
   fait écho à `cent` ; rien ne casse.
2. **Logarithme décimal** : **défaut**, ici, partie 9, trois étapes ; au programme en PC et SVT ;
   **proposé en SM** (enrichissement pour les maths, outil de la chimie SM), avec le bouton « Passer à la
   suite → ». Gabarit 8 en PC, SVT seulement.
3. **ln(1 + x)/x → 1** : **défaut**, toutes filières (`taux-1`, `habille`), rangée sous `1.2.19`/`1.3.11`
   [DÉDUIT], présentée comme limite usuelle à savoir redémontrer par le taux d'accroissement.
4. **Primitives de u′/u, ln|u|, et « vérifier que F est une primitive »** : **défaut**, hors de cette
   leçon (calcul intégral) ; `ln-primitive` reste dans `logarithme.js`, `seance: 2`, masqué de la page de
   cette leçon.
5. **Systèmes logarithmiques** : **défaut**, hors de cette leçon ; `ln-systeme` reste dans `logarithme.js`
   (`seance: 2`). Signalé : `sexp 1.2.17`/`sm 1.3.10` « systèmes » n'est enseigné par aucune des deux
   séances ; une étape à ajouter à la séance 1 (hors de ce plan ; à inscrire, §9.3 point 12).
6. **Exercices** : **défaut**, nouveau fichier `exercices/ln-fonction.js` ; `ln-limites`, `ln-derivee`,
   `ln-tangente`, `ln-etude`, `log-decimal` y déménagent (retirés de `logarithme.js`) ; la fin de la
   séance 1 pointe vers `/pilote/ln-fonction` (fichier d'une autre leçon : à la séance principale).
7. **Concavité, inflexion** des fonctions avec ln : **défaut**, non traitées ici ; `sexp 1.2.22`/
   `sm 1.3.16` déclarées partielles. La leçon dérivation n'en a aucun exemple avec ln (§9.3 point 11) :
   soit une étape y est ajoutée, soit ce plan reçoit une partie de plus ; à trancher par le propriétaire.
8. **Le retour avant ln u et l'étude** (partie 5) : **défaut**, gardé là : l'énigme ne porte que sur ln, et
   ses outils sont prêts à la fin de la partie 4.
9. **Mercator** : **défaut**, gardé, **après `taux-1` et `habille`** ; la série affichée sous le titre,
   marquée « la suite est hors programme » ; seul le premier terme sert. Si la relecture de la leçon
   écrite le trouve redondant avec `taux-1`, il est coupé et la partie 3 passe à 5 étapes.
10. **Pas de scène `taux`** : **défaut**, la sécante de `der` (dans `etude`, jeu `taux1`) ; si elle ne
    tient pas, copier `taux` de `exponentielle-scenes-b.js` avec f = ln, x₀ = 1.
11. **B3 à `course-preuve`** : **réglé** : l'élève choisit X (§5.3), chaque leurre fait échouer la preuve ;
    plus de dérogation à écrire.
12. **Le tableau de variations** : **défaut**, `tex` au panneau, pas de scène.
13. **La bijection de ln** (`tableau-ln`) : **défaut**, une phrase pour tous (« chaque valeur réelle une
    seule fois »), sans le mot « bijection » ni capacité déclarée.
14. **La partie « bac »** : **défaut**, SExp 2021 N commenté (une question par étape), SExp 2023 N à
    compléter ; aucun sujet SM.
15. **Énigme** : **défaut**, la feuille et la Lune ; si la relecture trouve la Lune décorative, la
    lecture du cran 25 dit seulement « ≈ 720 000 km » et l'option (2) de `feuille-pari` devient « l'atteint,
    à des centaines de milliers de km ».
16. **Route et fichiers** : `/pilote/ln-fonction`, `LnFonctionPilote.tsx`, `ln-fonction-moteur.js`,
    `-outils.js`, `-scenes-a.js` (`savoir`, `course`), `-scenes-b.js` (`etude`), `-scenes-c.js`
    (`quiz`, `end`), contenu dans `content/maths/fonction-logarithme/`. Titre de page : « La fonction
    logarithme népérien : étude et limites ».
17. **`ln(1 + x)/x`, une limite en 0 rangée « Près de 1 »** : **défaut**, gardée, avec la phrase d'entrée
    de `taux-1` (« 1 + x est près de 1 quand x est près de 0 ») ; à regarder sur la leçon écrite.

---

## 11. Critiques traitées

**Changé (pédagogie).** `bac-2-fin` : la question porte sur lim (1 − ln x)²/x ; 1-d n'est cité qu'à
l'après. `taux-1` passe avant `mercator` ; `mercator` ne dit plus « termes de plus en plus petits » ni
de superlatif ; son après dit « la tangente y = t − 1, lue en t = 1 + x » ; le point est « 1 + x, avec
x = 0,1 ». `etude-signe` ne marque plus f(1) = 0. `sans-fin` : titre neutre, 2ⁿ retiré du texte, options
2¹⁵⁰⁰ / 1001 / « non ». `zero-plus` : la phrase de séance 1 passe dans l'indice LL-d. B3 :
`etude-derivee` (leurre « carré perdu », +32), `bac-calc` coupée en `bac-calc` (question 1) et `bac-lim`
(question 2-a, choix du geste « factoriser »), `ln-u-nom` après `ln-u-signe`, `bac-2-inf` en options
nues (+27 au gabarit 2), `course-preuve` fait choisir X. Vote à la majorité cassé à `preuve-tangente`
(seul le signe sur ]0, 1[), `course-preuve`, `branche` (leurres I-fxs et I-asy). Options de même forme
à `zero-plus`, `taux-1`, `x-ln-x`, `etude-0`, `ln-u-signe`, et aussi `savoir`, `tangente1`, `rappel`,
`etude-signe-f`. `feuille-pari` : trois ordres de grandeur. `x-ln-x` fait faire la transformation
(+34, +35). B4 : `etude-solutions` sans la tangente ; `log-nom` réduit à log x = ln x / ln 10,
log 10 = 1, log(10ⁿ) = n, et l'équivalence 10ˣ = a ⇔ x = log a se trouve à `log-equation`. Indices de
`habille` et `bac-2` réécrits. `q2` : leurre (1/u)′ (+31). `q3` : copie « lim_{0⁺} (ln x)/x = 0 par
croissance comparée » (+22, B-sgn). Table §6 : LL-c à `retour-carre` seulement ; le contrôle du §9.1 est
refait. Fenêtre de `position-pari` : y ∈ [−0,8 ; 0,6]. En plus des points demandés, `retour-carre` ne
redit plus « lim = +∞ » et `feuille-curseur` laisse ouvertes les deux questions (critique « à
discuter » sur l'énigme tranchée trois fois).

**Changé (fidélité).** Partie 9 proposée en SM, avec le texte demandé et les capacités de `pc-sm.yaml`
citées (§1.3, §1.5, §9.3 point 4). Poids d'habileté cités des cadres (p. 5, p. 6), seul le classement
reste [DÉDUIT]. Gabarit 3 (c) retiré et renvoyé au calcul intégral, §1.4 aligné. Formule du bac
« de direction l'axe des abscisses / des ordonnées » partout ; (Ox) dit une fois, à `branche`.
Capacités réutilisées : `sexp 1.2.2`, `sm 1.2.3`, `sexp 1.2.8`, `sm 1.3.4` ajoutées ; en SM, plus
d'unicité « par le TVI ». Points « à discuter » adoptés : gabarit 7 en H2 et un vrai H3 (gabarit 2 b),
poids recalculés ; ln(1 + x)/x présentée « à savoir redémontrer » ; source de « sans calculatrice »
citée et marquée [DÉDUIT] ; concavité avec ln vérifiée absente de la leçon dérivation (§9.3 point 11).

**Non suivi, ou suivi autrement.**
- *Mercator, couper ou pari numérique (à discuter)* : gardé avec son pari sur le premier terme, placé
  après `taux-1`. Ainsi le pari est un raisonnement (B1, B8) et ne donne plus rien d'avance. La coupe
  reste la solution de repli (§10 point 9).
- *Mercator, « celui qui reste quand x est près de 0 »* : remplacé par « Son premier terme est… ». La
  formule proposée oriente encore vers le terme petit.
- *Après de `mercator`* : la critique demandait de retirer « ln(1 + x) ≈ x ». Une fois `mercator` placé
  après `taux-1` et `habille`, la phrase ne donne plus rien d'avance ; je l'ai gardée sous la forme
  corrigée (tangente lue en t = 1 + x).
- *`preuve-tangente`, option « nul » sans raison* : une raison courte est donnée aux trois options
  (« nul : g(1) = 0 », conception +33). Les trois sont ainsi de même forme et passent A5 (19 / 16 / 15).
- *`course-preuve`, options avec leur conséquence (« → 0 », « ne tend pas vers 0 »)* : options nues
  « X = √x », « X = x », « X = x² ». Écrites avec leur conséquence, elles montraient laquelle réussit.
- *`branche`* : le leurre I-br (axe des ordonnées) est remplacé par I-asy, pour que les leurres
  diffèrent de la bonne sur deux traits ; I-br reste affronté à `bac-branche` et au gabarit 6.
- *Vote à la majorité ailleurs* (`etude-derivee`, `bac-2`, `bac-branche`) : non traité. La critique ne
  les nomme pas, et y changer deux traits demanderait des leurres qui cumulent deux erreurs (contraire à
  B3 : « les erreurs classiques »).
- *Le texte de `branche` donne lim ln x = +∞* : gardé. C'est une donnée nécessaire, contrairement à 1-d
  à `bac-2-fin` (§9.1).
- *Inscrire les lacunes dans `docs/ETAT.md`* : non fait. La consigne interdit de modifier un autre
  fichier ; c'est à la séance principale (§9.3 point 12).
- *`sexp 1.2.8` / `sm 1.3.4` déclarées* : rangées en « réutilisées » (gabarit 7), non déclarées pour
  `etude-signe-f`. Cette étape tire le signe de ln x et de x, pas du tableau.
