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
> **Format** : 45 étapes (42 en SM, qui saute la partie 9 « logarithme décimal »), 4 paris de prédiction,
> 32 questions à bonne réponse dont 7 « Vérifie » (5 avec une ligne de calcul choisie), 1 manipulation,
> 8 étapes sans action, 8 gabarits. **Aucune scène d'un type
> nouveau** (§3.4). **Tout nombre est recalculé par le code** (`ln-fonction-outils.js`) ; les valeurs
> écrites ici sont des contrôles faits à la main (§9.1).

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
dérivée d'une composée, équation de la tangente, tableau de variations, branches infinies (Ox)/(Oy) et
asymptote oblique (`/pilote/derivation`, étapes `tangente-eq`, `branche-axes`, `oblique-calc`) ; image
d'un intervalle et unicité (`/pilote/tvi`).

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
| branche parabolique de direction (Ox) | **rappel appliqué** : la définition est dans `/pilote/derivation` (`branche-axes`, sur √x) ; ici, ln |
| (ln u)′ = u′/u ; ln u a les variations de u | **nouveau** ; la dérivée d'une composée est un rappel de `/pilote/derivation` |
| étude complète (domaine, limites, f′, tableau, signe, courbe) | **nouveau** sur une fonction avec ln ; le geste est un rappel de `/pilote/derivation` |
| nombre de solutions de f(x) = k par le tableau | **rappel appliqué** de `/pilote/tvi` (`image-ouvert`, `image-sol`) |
| logarithme décimal (PC, SVT) | **nouveau** (séance 1 l'a annoncé pour la séance 2) |

### 1.3 Les capacités officielles (mot pour mot)

Sous-domaines : « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » (SExp,
`maths-sexp.yaml` l. 43) ; « Troisième sous-domaine : Dérivation et étude de fonctions » (SM,
`maths-sm.yaml` l. 53). Pages : SExp p. 2-3 du PDF ; SM p. 2-3.

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.2.19` | 3 | « Maitriser les limites logarithmiques de base et les appliquer. » | `sans-fin`, `zero-plus`, `taux-1`, `habille`, `course-pari` à `x-ln-x`, `rappel`, `etude-0`, `etude-inf`, `bac` à `bac-2-fin`, `q1` ; gabarits 1, 2, 7 |
| `sm 1.3.11` | 3 | « Utiliser les limites logarithmiques de base. » | idem |
| `sexp 1.2.22` (**partiel**) | 3 | « Etudier des fonctions ou des composées de fonctions figurant au programme et les représenter graphiquement (ensemble de définition, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion…). » : **monotonie, branches infinies, tangentes** ; ni concavité, ni symétrie, ni périodicité | `tableau-ln`, `tangente1`, `position-pari`, `branche`, `etude-*`, `bac-branche`, `bac-2-fin`, `q3` ; gabarits 4, 6, 7 |
| `sm 1.3.16` (**partiel**) | 3 | « Etudier des fonctions ou des fonctions composées parmi les fonctions figurant au programme et les représenter graphiquement (ensemble de définition, continuité, éléments de symétrie, périodicité, monotonie, branches infinies, tangentes, concavité, points d'inflexion...). » : idem, plus la continuité (`bac`) | idem |
| `sexp 1.2.6` | 2 | « Déterminer la fonction dérivée d'une fonction numérique. » | `ln-u`, `ln-u-nom`, `ln-3x`, `etude-derivee`, `q2` ; gabarit 3 |
| `sm 1.3.2` | 2 | « Etudier la dérivabilité d'une fonction numérique sur un intervalle en utilisant […] la composée de deux fonctions dérivables. » | idem |
| `sexp 1.2.7` / `sm 1.3.3` | 2 | « Déterminer la monotonie d'une fonction. » | `ln-u-signe`, `etude-signe` ; gabarits 3, 7 |
| `sexp 1.2.13` / `sm 1.3.6` | 2 | « Utiliser la dérivée première et la dérivée seconde pour l'étude d'une fonction numérique et pour prouver certaines inégalités... » (SExp) ; « Utiliser la dérivée première et la dérivée seconde pour étudier une fonction numérique et pour prouver certaines inégalités.... » (SM) : **la dérivée première, pour une inégalité** | `preuve-tangente` ; gabarit 5 |
| `sexp 1.2.18` (**PC, SVT**) | 3 | « Reconnaitre et appliquer le logarithme décimal (en particulier pour résoudre des équations du type 10^x = a et des inéquations du type 10^x ≤ a ou 10^x ≥ a). » | `log-nom`, `log-calc`, `log-equation` ; gabarit 8 |
| réutilisées, non déclarées | | `sexp 1.2.16`/`sm 1.3.9` (calcul, séance 1) ; `sexp 1.2.4`/`sm 1.2.4` (TVI, `etude-solutions`) ; `sexp 1.2.1`/`sm 1.2.1` (continuité en un point, `bac`) | |

**Écart SM / SExp.** Le logarithme décimal n'a pas de capacité SM (`maths-sm.yaml` l. 63-65 :
`1.3.9`-`1.3.11` seulement) : partie 9 marquée « Filière PC et SVT », sautée en SM (§1.5). La continuité
n'est nommée qu'au libellé SM de l'étude (`sm 1.3.16`) ; en SExp elle relève de `sexp 1.2.1`.

**ln(1 + x)/x → 1.** Le cadre ne liste pas les « limites logarithmiques de base » ; la bible les nomme
(« (ln x)/x → 0, x ln x → 0, ln(1 + x)/x → 1 », A6 l. 355) [DÉDUIT : rangée sous `1.2.19`/`1.3.11`].
Aucun sujet SExp transcrit ne la demande ; deux sujets SM du sas la portent (2022 N, 2023 N, §9.3). Elle
est faite pour toutes les filières (§10 point 3).

### 1.4 Hors de cette leçon

- **Calcul intégral** : primitives de u′/u et ln|u| (`sexp 1.2.15`, `sm 1.3.8`), intégration par
  parties (2019 N Q6, 2021 N Q5, 2023 N Q6). Le gabarit `ln-primitive` reste rangé dans
  `logarithme.js` (§10 point 4). Vérifier qu'une fonction donnée est une primitive se fait en dérivant :
  le gabarit 3 le propose (forme 2019 N 6-a, 2023 N 6-a).
- **Systèmes logarithmiques** (`sexp 1.2.17`, `sm 1.3.10`) : ni la séance 1 ni celle-ci (§10 point 5).
- **Concavité, point d'inflexion** de fonctions avec ln (2019 N Q4, 2023 N Q3) : enseignés dans
  `/pilote/derivation` ; aucun ici (d'où « partiel »).
- **Réciproque** (2021 N Q7, 2024 N II 5) : `/pilote/reciproque` ; renvoi dans `bac-copie`.
- **Hors cadre** : la série de Mercator (montrée comme histoire, premier terme seulement, marquée « hors
  programme » à l'écran, §5.2) ; ln|x| ; les logarithmes de base a quelconque.

### 1.5 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 45 | 45 | 42 (partie 9 sautée : « Filière PC et SVT. Le cadre SM ne le demande pas. », bouton « Passer à la suite → », `data-aller="q1"`, précédent `tvi-moteur.js` partie 9) |
| Calcul | valeurs approchées affichées par la scène | idem | sans calculatrice : ln 2, ln 3 donnés quand il faut un nombre |
| Sujets affichés | SExp 2021 N (§7.1), 2023 N (§7.2) | idem | idem |

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Sur une feuille, unité 1 cm, la courbe de ln passe par (1 ; 0), par (e ; 1),
et à x = 10 cm elle n'est qu'à 2,3 cm au-dessus de l'axe. On prolonge l'axe des abscisses vers la droite,
autant qu'il faut. **La courbe montera-t-elle un jour à 25 cm au-dessus de l'axe ?**

1. **`feuille-pari`** (pari, §5.1). Leurre principal : « ralentir, c'est plafonner » (+1).
2. **`feuille-curseur`** (manipulation) : l'élève choisit la hauteur visée, 5, 10, 15, 20, 25 cm ; la
   scène dit jusqu'où il faut aller : 1,5 m ; 220 m ; 33 km ; 4 852 km ; 720 049 km, presque deux fois la
   distance de la Terre à la Lune (384 400 km, §9.2).

**Les questions laissées ouvertes : monte-t-elle sans fin ? et pourquoi si lentement, plus lentement que
quoi ?**

**Le retour (partie 5).** `retour-carre` : ln(x²) = 2 ln x, donc pour doubler la hauteur il faut élever
la distance au carré (de 720 049 km à 5,2 × 10¹⁶ km pour 50 cm). `retour-direction` : la courbe dépasse
toute hauteur (lim = +∞) et passe sous toute droite y = mx, m > 0 (ln x / x → 0) : c'est la branche
parabolique de direction (Ox). Phrase forte : « Elle monte sans fin, plus lentement que n'importe quelle
droite. »

---

## 3. La chaîne des idées

1. Rappel : ln′ = 1/x, ln 1 = 0, ln(2ⁿ) = n ln 2 → 2. énigme : la courbe atteindra-t-elle 25 cm ? →
3. ln(2ⁿ) = n ln 2 dépasse tout nombre : lim_{+∞} ln x = +∞ → 4. ln x = −ln(1/x) : lim_{0⁺} ln x = −∞,
asymptote x = 0 → 5. le tableau complet : de −∞ à +∞ → 6. près de 1, la tangente y = x − 1 → 7. la
courbe est sous sa tangente : ln x ≤ x − 1 (par le minimum de x − 1 − ln x) → 8. près de 0,
ln(1 + x) ≈ x (Mercator) ; ln(1 + x)/x → 1, taux de ln en 1 → (pause et rappel, en fin de partie 4) →
9. loin : ln x / x → 0, par ln x < 2√x, conséquence de 7 → 10. x ln x → 0 en 0⁺ (X = 1/x) → 11. donc
branche parabolique de direction (Ox) → 12. retour → 13. (ln u)′ = u′/u ; ln u varie comme u →
14. une étude complète : (ln x)/x → 15. le bac → 16. (PC, SVT) log x = ln x / ln 10.

**Le fil : « de près, ln est sa tangente ; de loin, elle est écrasée par toute droite ».** L'inégalité
ln x ≤ x − 1 (idée 7) sert trois fois : position de la courbe, preuve de ln x / x → 0 (idée 9), retour.

**Une lettre par objet** : g = x − 1 − ln x (`preuve-tangente`) ; X (changements de variable,
`course-preuve`, `x-ln-x`) ; u (composée) ; f, la fonction étudiée (partie 7, et chaque sujet du bac,
posée par son énoncé) ; t = √x (sujet 2023, posé par lui) ; H, la hauteur visée (énigme).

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
| 7 | `mercator` | au `reveal`, le point (1 + h ; ln(1 + h)) pour h = 0,1 et la lecture « ln 1,1 ≈ 0,095 » |
| 8 | `branche` | fenêtre x ∈ [0 ; 60] ; au `reveal`, la flèche de direction horizontale et l'étiquette « direction (Ox) » |
| 9 | `retour-direction` | les droites y = 0,5x et y = 0,1x ; le croisement de y = 0,1x avec la courbe (x ≈ 35,8) |

**Ses paris** : `position-pari` (au-dessus, au-dessous, traverse ?) et `mercator` (le premier terme).
**Hors figure** : `taux-1`, `habille` (jeu `taux1`, la sécante qui pivote), `course-*` (scène `course`),
`x-ln-x` (jeu `xlnx`), le `rappel` (sans lecture) s'intercalent entre 7 et 8 ; `branche` repart du jeu `ln`.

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
| 8 | Au bac | Au bac | 7 |
| 9 | PC, SVT : le logarithme décimal | log | 3 |
| 10 | Bilan | Bilan | 4 |

**45 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D
`deriv` ; M manipulation. **Le rappel est la 19ᵉ étape sur 45 (42 %)**, précédé de la pause ; en SM, 19ᵉ
sur 42 (45 %). A7 : les étapes sans action (`sav-rappel`, `tableau-ln`, `croissances-nom`,
`retour-direction`, `ln-u-nom`, `bac-copie`, `log-nom`) ne sont jamais deux de suite. **Titres** : aucun
titre ne dit « au-dessous », « 0 » ou « (Ox) » avant la question qui le demande ; « Très loin » et non
« ln écrasée ».

### 3.3 Conventions

- Intervalles avec une **virgule**, comme la séance 1 (`I0 = ]0,+∞[`) et les sujets : ]0,+∞[, ]0, e[.
- « tend vers » et lim_{x→0⁺} : fiche de mot reprise de la séance 1 (`tendvers`) ; fiches nouvelles :
  `croissances-comparees`, `branche-parabolique` (copiée de la leçon dérivation), `log-decimal`.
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
options de même forme**, la bonne jamais seule nuancée ou justifiée. **Aucune bonne réponse affichée
avant sa question**, aucun leurre réfuté par l'écran avant la question.

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `savoir` · V (séance 1) · `ctl:'saut'` | « Ce qu'il faut savoir » / « la courbe de ln » ; au centre « pente de ln en x = 0,5 ? » ; trois lignes cachées | lignes : « ln′(x) = 1/x : la pente en x vaut 1/x » ; « ln 1 = 0, ln e = 1 ; ln est strictement croissante sur ]0,+∞[ » ; « ln(aⁿ) = n ln a ; ln(1/a) = −ln a » | ✓ 2 · ✗ 0,5 : c'est l'abscisse, pas la pente (+15) · ✗ −0,69 : c'est ln 0,5, la hauteur (+15). Indices : (0,5) « La pente en x vaut 1/x. Que vaut 1/0,5 ? » ; (−0,69) « −0,69 est la hauteur de la courbe. Que dit ln′ ? » |
| 2 `sav-rappel` · sans action | les trois lignes, une par une | `tex` : ln′(x) = 1/x ; ln(2ⁿ) = n ln 2 | |

### Partie 1 · L'énigme (scène `course`, mode `feuille`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `feuille-pari` · P | entièrement rédigée au §5.1 | | |
| 4 `feuille-curseur` · M · `ctl:'h'` | même scène ; curseur « hauteur visée » à cinq crans (5, 10, 15, 20, 25 cm), **verrouillé tant que le pari n'est pas posé** (mécanisme de `e`, séance 1, l. 1112-1113) ; `need` : le cran 25 atteint, ou « Montre-moi » après deux essais ou 20 s | à chaque cran, la fenêtre se dézoome, la droite y = H, le point de la courbe à cette hauteur, la lecture « H = 20 cm : x ≈ 4 852 km » (§9.1) ; au cran 25 : « ≈ 720 049 km : presque deux fois la distance Terre-Lune (384 400 km) ». Texte selon le pari ; `fort` : « Elle y arrive, mais très loin. » Les deux questions du §2 | (manipulation) |

### Partie 2 · Aux deux bouts (scène `etude`, jeu `ln`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `sans-fin` · Q (`sexp 1.2.19`, `sm 1.3.11`) | « Aux deux bouts » ; « Vers +∞ » / « ln est strictement croissante » ; la courbe sur [0,6 ; 9]. Texte : ln(2ⁿ) = n ln 2 ≈ 0,69 n. | points (2 ; 0,69), (4 ; 1,39), (8 ; 2,08) ; `apres.tex` : 1443 × ln 2 ≈ 1000,2 ; puis lim_{x→+∞} ln x = +∞ ; `apres` : « Pour x > 2¹⁴⁴³, ln x > 1000 : ln est croissante. Aucune hauteur ne l'arrête. » | « Existe-t-il x tel que ln x > 1000 ? » ✓ oui : x = 2ⁿ, avec n assez grand · ✗ non : sa pente tend vers 0, elle plafonne (+1) · ✗ oui : x = 1001 suffit (+4). Indices : (+1) « Que vaut ln(2ⁿ) quand n grandit ? » ; (+4) « ln 1001 ≈ 6,9. Est-ce plus que 1000 ? » |
| 6 `zero-plus` · Q | « Vers 0 » / « ln x = −ln(1/x) » ; même courbe, **rien sous y = −0,5**. Texte : quand x tend vers 0⁺, 1/x tend vers +∞ ; séance 1 : « ln x descend sans fin ». | `cbDom` : la courbe descend jusqu'à x = 0,03 ; droite x = 0 en pointillés ; `apres.tex` : lim_{x→0⁺} ln x = −∞ ; « la droite x = 0 est asymptote verticale à la courbe » | « lim_{x→0⁺} ln x = ? » ✓ −∞ · ✗ 0, car ln 1 = 0 (LL-d) · ✗ +∞, car 1/x tend vers +∞ (+5). Indices : (LL-d) « x tend vers 0, pas vers 1. Que vaut ln 0,001 ? » ; (+5) « ln x = −ln(1/x). Le signe moins compte-t-il ? » |
| 7 `tableau-ln` · sans action | la courbe et l'asymptote | étiquettes −∞, +∞ ; `tex` : le tableau (x : 0, 1, e, +∞ ; ln′(x) = 1/x : + ; ln x : −∞ ↗ 0 ↗ 1 ↗ +∞). Texte : « Continue et strictement croissante de −∞ à +∞ : ln prend chaque valeur réelle une seule fois. » `fort` : « ln va de −∞ à +∞. » | |

### Partie 3 · Près de 1 (scène `etude`, jeux `ln`, `taux1`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `tangente1` · Q (`sexp 1.2.22`) | « Près de 1 » ; « La tangente en 1 » / « y = f′(a)(x − a) + f(a) » ; **la courbe s'efface**, reste le point (1 ; 0) | la droite y = x − 1 ; `apres.tex` : ln′(1) = 1, ln 1 = 0 : y = 1 × (x − 1) + 0 | ✓ y = x − 1 · ✗ y = x : le point (1 ; 0) oublié (+16) · ✗ y = 0 : pente prise égale à ln 1 (+17). Indices : (+16) « La droite y = x passe-t-elle par (1 ; 0) ? » ; (+17) « La pente est ln′(1), pas ln 1. Que vaut 1/1 ? » |
| 9 `position-pari` · P · figure-clé | entièrement rédigée au §5.2 | | |
| 10 `preuve-tangente` · D puis Q (`sexp 1.2.13`, `sm 1.3.6`) | les écarts verticaux paraissent. Texte : « Pour le prouver, mesure l'écart. » `deriv` : (1) g(x) = (x − 1) − ln x, x > 0 · r : l'écart entre la tangente et la courbe ; (2) g′(x) = 1 − 1/x = (x − 1)/x · r : ln′ = 1/x | `apres.tex` : g(1) = 0 minimum, donc g(x) ≥ 0 : **ln x ≤ x − 1** pour tout x > 0, égalité en x = 1 seulement. `fort` : « La courbe de ln est sous sa tangente en 1. » | « Le signe de g′ et ce qu'il donne ? » ✓ g′ < 0 sur ]0, 1[, g′ > 0 sur ]1,+∞[ : g(1) = 0 est le minimum · ✗ g′ > 0 sur ]0,+∞[, car x > 0 : g(1) = 0 est le minimum (+18) · ✗ g′ < 0 sur ]0, 1[, g′ > 0 sur ]1,+∞[ : g(1) = 0 est le maximum (VS). Les deux leurres concluent faux ou partent d'un signe faux (B3). Indices : (+18) « x > 0 donne le signe du dénominateur. Et x − 1 ? » ; (VS) « g descend, puis monte : est-ce un creux ou un sommet ? » |
| 11 `mercator` · P · histoire · tag `1668` | entièrement rédigée au §5.2 bis (ci-dessous, §5) | | |
| 12 `taux-1` · Q | jeu `taux1` : la courbe, le point (1 ; 0), la sécante vers (1 + h ; ln(1 + h)), h = 1. Texte : ln(1 + x)/x est le taux d'accroissement de ln entre 1 et 1 + x ; forme 0/0 quand x → 0 | `seq` : h de 1 à 0,05, la sécante pivote vers la tangente ; lectures 0,693 ; 0,811 ; 0,953 ; 0,995 ; `apres.tex` : lim_{x→0} ln(1 + x)/x = 1 ; lim_{x→1} ln x/(x − 1) = 1 | « lim_{x→0} ln(1 + x)/x = ? » ✓ 1 · ✗ 0 : le numérateur tend vers 0 (Z) · ✗ elle n'existe pas : 0/0 (LL-e). Indices : (Z) « Le dénominateur tend aussi vers 0. Que devient le taux d'accroissement d'une fonction dérivable ? » ; (LL-e) « Une forme 0/0 demande un calcul. Quelle est la pente de ln en 1 ? » |
| 13 `habille` · Q | même scène, h = 0,05. Texte : « ln(1 + 3x)/x : même forme, avec un 3. » | `apres.tex` : ln(1 + 3x)/x = 3 × ln(1 + 3x)/(3x) → 3 × 1 | ✓ 3 · ✗ 1 (FM) · ✗ 1/3 (FM, face miroir). Indices : (1) « Le 3 est dans le ln, pas au dénominateur. Fais-le apparaître en bas. » ; (1/3) « On multiplie et divise par 3 : ln(1 + 3x)/x = 3 × … » |

### Partie 4 · Très loin (scènes `course`, `etude`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `course-pari` · P | scène `course`, mode `course`, x = 3 : y = x et y = ln x dans la même fenêtre ; colonne vide. Texte : « ln x et x tendent tous deux vers +∞. Quand x tend vers +∞, ln x / x… » | `reveal` : x de 3 à 10⁶ en 7 s, la fenêtre suit, ln x se colle à l'axe ; colonne : x = 10 : 0,23 ; 100 : 0,046 ; 1 000 : 0,0069 ; 10⁶ : 0,000014. `apres` : « Le calcul va le prouver. » | « tend vers 0 » · « tend vers 1 : les deux tendent vers +∞ » (LL-a) · « tend vers +∞ » (B-env). Retours identiques : « Pari noté. Regarde la course. » Leurre principal LL-a |
| 15 `course-preuve` · D puis Q | entièrement rédigée au §5.3 | | |
| 16 `croissances-nom` · sans action | la course à x = 10⁶ | `tex` : lim_{x→+∞} ln x / x = 0 ; lim_{x→+∞} ln x / xⁿ = 0 (n entier ≥ 1). Texte : « Ce sont des [[croissances-comparees\|croissances comparées]] : toute puissance de x l'emporte sur ln x. » `fort` : « En +∞, x l'emporte sur ln x. » | |
| 17 `x-ln-x` · Q | scène `etude`, jeu `xlnx`, **courbe cachée** ; repère x ∈ [0 ; 1,5]. Texte : en 0⁺, x → 0 et ln x → −∞ : forme 0 × ∞. Pose X = 1/x : x ln x = −(ln X)/X, avec X → +∞. | la courbe de x ln x, qui part de l'origine ; `apres.tex` : lim_{x→0⁺} x ln x = 0 ; et xⁿ ln x → 0 | ✓ 0 · ✗ −∞ : ln x l'emporte (B-env) · ✗ elle n'existe pas : 0 × ∞ (LL-b). Indices : (B-env) « −(ln X)/X, quand X → +∞ : que dit l'étape précédente ? » ; (LL-b) « Avec X = 1/x, la forme devient une limite connue. Laquelle ? » |
| 18 `branche` · Q (`sexp 1.2.22`) | scène `etude`, jeu `ln`, fenêtre x ∈ [0 ; 60], **sans flèche**. Texte : lim_{+∞} ln x = +∞ et lim_{+∞} ln x / x = 0 ; rappel de la leçon dérivation : la limite de f(x)/x donne la direction. | la flèche horizontale, « direction (Ox) » ; `apres` : « Comme √x dans la leçon dérivation. » | « Au voisinage de +∞, la courbe de ln admet… » ✓ une branche parabolique de direction (Ox) · ✗ une asymptote horizontale, car ln x / x tend vers 0 (I-fxs) · ✗ une branche parabolique de direction (Oy) (I-br). Indices : (I-fxs) « Une asymptote horizontale demande lim ln x finie. Est-ce le cas ? » ; (I-br) « ln x / x → 0 : la courbe monte moins vite que toute droite. Vers quel axe se couche-t-elle ? » |
| 19 `rappel` · V (pause, A8) | texte : « Mi-parcours : c'est le bon moment pour une pause. Avant de repartir, un rappel. » Scène `etude`, jeu `ln`, sans lecture. La question porte sur la partie 2 | `apres` : « 1/x → 0⁺, et ln X → −∞ quand X → 0⁺. » | « lim_{x→+∞} ln(1/x) = ? » ✓ −∞ · ✗ 0 : 1/x tend vers 0 (LL-d) · ✗ +∞ : x tend vers +∞ (+19) |

### Partie 5 · Retour à l'énigme (scènes `course`, mode `feuille`, puis `etude`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `retour-carre` · Q | `feuille`, cran 25 ; texte (selon le pari `feuille-pari`) : « Elle monte sans fin : lim = +∞. Et pour 50 cm ? » | `apres.tex` : ln(x²) = 2 ln x ; lecture « 50 cm : x ≈ 5,2 × 10¹⁶ km » | « Pour doubler la hauteur, il faut… » ✓ élever la distance au carré · ✗ doubler la distance (+6) · ✗ multiplier la distance par e (+20). Indices : (+6) « ln(2x) = ln 2 + ln x : combien de cm gagne-t-on ? » ; (+20) « ln(ex) = 1 + ln x : un cm de plus. Quelle règle double un ln ? » |
| 21 `retour-direction` · sans action | `etude`, jeu `ln`, x ∈ [0 ; 60] | les droites y = 0,5x et y = 0,1x ; le croisement avec y = 0,1x (x ≈ 35,8, calculé). Texte : « Toute droite y = mx, m > 0, finit au-dessus : c'est ln x / x → 0. » `fort` : « Elle monte sans fin, plus lentement que n'importe quelle droite. » | |

### Partie 6 · ln d'une fonction (scène `etude`, jeu `lnu`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `ln-u` · Q (`sexp 1.2.6`, `sm 1.3.2`) | « ln d'une fonction » ; « f(x) = ln(x² + 1) » ; courbe cachée. Texte : rappel de la leçon dérivation, (f ∘ u)′ = u′ × f′ ∘ u ; x² + 1 > 0 sur ℝ | `apres.tex` : (ln u)′ = u′ × 1/u = u′/u | « f′(x) = ? » ✓ 2x/(x² + 1) · ✗ 1/(x² + 1) (DU, u′ oublié) · ✗ 2x (DU, division par u oubliée). Indices : (1/u) « Où est la dérivée de x² + 1 ? » ; (2x) « ln′ s'applique à u : 1/u. L'as-tu écrit ? » |
| 23 `ln-u-nom` · sans action | même scène | `tex` : (ln u)′ = u′/u, là où u > 0 ; Texte : « u > 0 : 1/u > 0, donc (ln u)′ a le signe de u′. » `fort` : « ln u varie comme u. » | |
| 24 `ln-u-signe` · Q (`sexp 1.2.7`, `sm 1.3.3`) | « f(x) = ln(x² − 4x + 5) » ; courbe cachée. Texte : x² − 4x + 5 = (x − 2)² + 1 > 0 | la courbe, son minimum (2 ; 0) ; `apres.tex` : f′(x) = (2x − 4)/((x − 2)² + 1) | « f est décroissante sur… » ✓ ]−∞, 2] · ✗ [2,+∞[ (VS) · ✗ aucun intervalle : ln est croissante (+3). Indices : (VS) « Pour x < 2, 2x − 4 est-il positif ? » ; (+3) « ln u varie comme u. u est-elle croissante partout ? » |
| 25 `ln-3x` · V | même scène, courbe cachée | `apres` : « Ou bien : ln(3x) = ln 3 + ln x. » | « (ln(3x))′ = ? » ✓ 1/x · ✗ 3/x (+21) · ✗ 1/(3x) (DU). |

### Partie 7 · Une étude complète : f(x) = (ln x)/x (scène `etude`, jeu `lnsx`, **courbe cachée jusqu'à `etude-solutions`**)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `etude-0` · Q | « Une étude complète » ; « f(x) = (ln x)/x sur ]0,+∞[ » ; repère vide | droite x = 0 ; `apres` : « Pas de forme indéterminée : −∞ × (+∞). Asymptote verticale x = 0. » | « lim_{x→0⁺} f(x) = ? » ✓ −∞ · ✗ 0 : croissance comparée (+22) · ✗ +∞ : 1/x tend vers +∞ (+5). Indices : (+22) « ln x → −∞ et 1/x → +∞ : est-ce une forme indéterminée ? » ; (+5) « f(x) = ln x × 1/x. Quel est le signe de ln x près de 0 ? » |
| 27 `etude-inf` · Q | droite x = 0 | droite y = 0 ; `apres` : « f tend vers un nombre : asymptote. ln tendait vers +∞ : branche. » | « Au voisinage de +∞, la courbe de f admet… » ✓ l'asymptote horizontale y = 0 · ✗ une branche parabolique de direction (Ox) (+23) · ✗ l'asymptote verticale x = 0 (I-asy). Indices : (+23) « Ici, lim f est-elle finie ou infinie ? » ; (I-asy) « x tend vers +∞, pas vers 0. Quelle droite la courbe longe-t-elle ? » |
| 28 `etude-derivee` · D puis Q | `deriv` : (1) (u/v)′ = (u′v − uv′)/v² · r : leçon dérivation ; (2) f′(x) = ((1/x) × x − ln x × 1)/x² · r : u = ln x, v = x | `apres.tex` : f′(x) = (1 − ln x)/x² | « La ligne suivante ? » ✓ (1 − ln x)/x² · ✗ (ln x − 1)/x² (+8) · ✗ 1/x (+7). Indices : (+8) « (1/x) × x vient en premier : u′v. » ; (+7) « La dérivée d'un quotient n'est pas le quotient des dérivées. Reprends la ligne 1. » |
| 29 `etude-signe` · Q | `apres` de l'étape précédente | `apres.tex` : tableau à trois rangées (x : 0, e, +∞ ; f′ : + 0 − ; f : −∞ ↗ 1/e ↘ 0), f(1) = 0 marqué | « 1 − ln x > 0 équivaut à… » ✓ 0 < x < e · ✗ 0 < x < 1 (+9) · ✗ x > e (+24). Indices : (+9) « ln x < 1 = ln e : à quoi compare-t-on x ? » ; (+24) « ln garde l'ordre : ln x < ln e donne x … e. » |
| 30 `etude-signe-f` · V | le tableau au panneau ; courbe cachée | `apres` : « Sur ]0, 1[, ln x < 0 et x > 0 : f(x) < 0. Croissante n'est pas positive. » | « Sur ]0, 1[, f(x) est… » ✓ négatif · ✗ positif : f est croissante sur ]0, e] (B-sgn) · ✗ de signe inconnu sans la courbe (I-int) |
| 31 `etude-solutions` · Q (rappel `sexp 1.2.4`) | le tableau ; courbe cachée. Texte : 1/e ≈ 0,37 | la courbe de f, la droite y = 1/4, deux points (x ≈ 1,43 et x ≈ 8,61, calculés), la tangente y = x − 1 en (1 ; 0) ; `apres` : « Sur ]0, e], f va de −∞ à 1/e ; sur [e,+∞[, de 1/e à 0, sans l'atteindre : une solution sur chacun. » ; `fort` : « Chaque flèche du tableau compte ses solutions. » | « f(x) = 1/4 a, sur ]0,+∞[… » ✓ deux solutions, une de chaque côté de e · ✗ une solution : 1/4 est entre −∞ et 1/e (B-2) · ✗ aucune : 1/4 n'est pas dans le tableau (I-int). Indices : (B-2) « f est-elle monotone sur ]0,+∞[ ? Compte flèche par flèche. » ; (I-int) « 1/4 est-il entre 0 et 1/e ? » |

### Partie 8 · Au bac (§7 ; scène `etude`, jeux `bac21`, `bac23` ; l'énoncé au panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 32 `bac` · Q (`sexp 1.2.1`, `sm 1.2.1` réutilisées) | « Au bac » ; titre de scène « Bac 2021, session normale », sous-titre « Problème, question 1 » ; repère vide ; panneau : la définition de f et la question 1 citées (§7.1) | `apres` : « Continue à droite en 0 : lim_{x→0⁺} f(x) = f(0). » | « Premier geste ? » ✓ calculer lim_{x→0⁺} f(x) et la comparer à f(0) · ✗ calculer f(0) avec la formule 2x ln x − 2x (D) · ✗ calculer f′(x), puis f′(0) (+10). Indices : (D) « ln 0 existe-t-il ? Que vaut f(0) d'après l'énoncé ? » ; (+10) « La question parle de continuité, pas de dérivabilité. » |
| 33 `bac-calc` · D commenté, une ligne choisie | `deriv` : (1) lim_{x→0⁺} x ln x = 0 · r : croissance comparée ; (2) lim_{x→0⁺} f(x) = 0 = f(0) · r : donc continue à droite en 0 ; (3) pour la question 2-a : f(x) = 2x(ln x − 1) · r : on factorise | ligne 4 révélée, barème « 1 : 0,5 ; 2-a : 0,5 (barème imprimé du sujet) » | « La ligne 4 ? » ✓ ln x − 1 → +∞ et 2x → +∞ : lim_{x→+∞} f(x) = +∞ · ✗ +∞ − ∞ : lim_{x→+∞} f(x) = 0 (+11) · ✗ −2x l'emporte : lim_{x→+∞} f(x) = −∞ (B-env). Les deux leurres concluent faux (B3) |
| 34 `bac-branche` · Q | question 2-b citée ; courbe cachée | la courbe sur [0 ; 5], la flèche verticale ; barème 0,5 | « f(x)/x = 2 ln x − 2 → +∞. Donc… » ✓ branche parabolique de direction (Oy) · ✗ branche parabolique de direction (Ox) (I-br) · ✗ asymptote oblique y = 2x (I-ob). Indices : (I-br) « f(x)/x → +∞ : la courbe monte plus vite que toute droite. » ; (I-ob) « Une asymptote oblique demande lim f(x)/x finie. » |
| 35 `bac-copie` · sans action | | `html` : la rédaction de 1, 2-a, 2-b en six lignes ; puis 3-b, f′(x) = 2 ln x + 2x × (1/x) − 2 = 2 ln x (une ligne), et le renvoi : « 7-a (la réciproque) : leçon réciproque. » | |
| 36 `bac-2` · Q, ligne choisie 1 sur 3 | « Bac 2023, session normale » / « Problème, question 1-b » ; panneau : la définition, 1-a et 1-b cités (§7.2) ; 1-a supposée traitée ; `deriv` : (1) t = √x, x = t², ln x = 2 ln t · r : l'indication du sujet | `apres.tex` : 4(t ln t)² → 0 quand t → 0⁺ | « x(ln x)², avec t = √x ? » ✓ 4(t ln t)² · ✗ 2(t ln t)² (+25) · ✗ 4 t ln t (+26). Indices : (+25) « (2 ln t)² = 4(ln t)². » ; (+26) « x = t² et (ln x)² = 4(ln t)² : multiplie. » |
| 37 `bac-2-inf` · Q, ligne 2 sur 3 | ligne de `bac-2` écrite | `apres.tex` : (ln x)²/x = 4(ln t / t)² → 0 ; barème 1-b 0,5 | « lim_{x→+∞} (ln x)²/x ? » ✓ 0, car (ln x)²/x = 4(ln t / t)² · ✗ +∞, car (ln x)² → +∞ (B-env) · ✗ 0, car (ln x)²/x = (ln x / x)² (+27). Indices : (B-env) « Qui l'emporte, t ou ln t ? » ; (+27) « (ln x / x)² = (ln x)²/x². Est-ce l'expression ? » |
| 38 `bac-2-fin` · Q, ligne 3 sur 3 | 1-c et 1-d cités ; f(x)/x = (1 − ln x)²/x + 2/x − 2/x² (donnée) | la courbe de f, la flèche horizontale ; barème 1-c 0,5 ; 1-d 0,75 | « lim f = +∞ et lim f(x)/x = ? Donc… » ✓ 0 : branche parabolique de direction l'axe des abscisses · ✗ 0 : asymptote horizontale y = 0 (I-fxs) · ✗ +∞ : branche parabolique de direction l'axe des ordonnées (B-env). Indices : (I-fxs) « lim f est infinie : peut-il y avoir une asymptote horizontale ? » ; (B-env) « (1 − ln x)²/x : comme (ln x)²/x, que vaut sa limite ? » |

### Partie 9 · PC, SVT : le logarithme décimal (scène `etude`, jeu `log`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 39 `log-nom` · sans action | texte : « Filière PC et SVT. Le cadre SM ne le demande pas. » ; bouton « Passer à la suite → ». Les courbes de ln et de log | `tex` : log x = ln x / ln 10 ; log 10 = 1 ; log(10ⁿ) = n ; mêmes règles que ln ; strictement croissante. Texte : « 10ˣ est le nombre dont le log vaut x : 10ˣ = a ⇔ x = log a (a > 0). » Fiche `log-decimal` (pH en chimie) | |
| 40 `log-calc` · Q (`sexp 1.2.18`) | les deux courbes | `apres.tex` : log(2 × 10⁵) = log 2 + 5 ≈ 5,30 | « log(2 × 10⁵) = ? » ✓ 5 + log 2 ≈ 5,30 · ✗ 5 (+28) · ✗ ln(2 × 10⁵) ≈ 12,21 (+29) |
| 41 `log-equation` · Q (`sexp 1.2.18`) | la courbe de log seule, fenêtre x ∈ [0 ; 400] ; aucun point marqué | le point (300 ; log 300) de la courbe de log, et sa hauteur lue « ≈ 2,48 » ; `apres.tex` : 10ˣ = 300 ⇔ x = log 300 = 2 + log 3 ≈ 2,48 ; 10ˣ ≤ 300 ⇔ x ≤ log 300 | « 10ˣ = 300 ⇔ ? » ✓ x = log 300 ≈ 2,48 · ✗ x = 30 (+30) · ✗ x = ln 300 ≈ 5,70 (+29) |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 42 `q1` · V · copie fautive | « Une copie : “ln x et x tendent vers +∞, donc lim_{x→+∞} ln x / x = 1.” Son erreur ? » | | ✓ ∞/∞ est une forme indéterminée : la limite vaut 0 (croissance comparée) · ✗ aucune : deux infinis se simplifient (LL-a) · ✗ la limite vaut +∞, car ln x l'emporte (B-env) |
| 43 `q2` · V · copie fautive | « Une copie : “(ln(2x + 1))′ = 1/(2x + 1).” Son erreur ? » | | ✓ il manque u′ = 2 : 2/(2x + 1) · ✗ aucune : la dérivée de ln est 1/x (DU) · ✗ il fallait ln′(2) = 1/2 (+31) |
| 44 `q3` · V · copie fautive | « Une copie : “lim_{+∞} f = +∞ et lim_{+∞} f(x)/x = 0, donc la courbe admet l'asymptote horizontale y = 0.” Son erreur ? » | | ✓ c'est une branche parabolique de direction (Ox) · ✗ aucune : f(x)/x → 0 donne y = 0 (I-fxs) · ✗ c'est une branche de direction (Oy) (I-br) |
| 45 `fin` · `end` | six lignes : lim_{0⁺} ln x = −∞, lim_{+∞} ln x = +∞ ; ln x ≤ x − 1 (tangente en 1) ; ln(1 + x)/x → 1 en 0 ; ln x / xⁿ → 0 en +∞, xⁿ ln x → 0 en 0⁺ ; branche parabolique de direction (Ox) ; (ln u)′ = u′/u. Paris rappelés (`feuille-pari`, `position-pari`, `mercator`, `course-pari`). Renvois piège par piège (§8) | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `feuille-pari` · pari de l'énigme (étape 3)

- **Partie** : L'énigme. **Scène** `course`, `set: { mode: 'feuille', h: 0, x: 12, lin: 0 }` : titre « Une
  feuille » ; sous-titre « unité : 1 cm ». Repère x de 0 à 12 cm, y de 0 à 30 cm ; la courbe de ln sur
  [0,6 ; 12] ; les points (1 ; 0), (e ; 1), (10 ; 2,3) étiquetés ; la droite y = 25 en pointillés,
  étiquetée « 25 cm ». Avant : `sav-rappel` (ln′ = 1/x, ln(2ⁿ) = n ln 2 au panneau).
- **Texte** : « Trace la courbe de ln sur une feuille, 1 cm par unité. À x = 10 cm, elle n'est qu'à
  2,3 cm de l'axe, et sa pente 1/x ne cesse de diminuer. » « Tu prolonges l'axe vers la droite, autant
  qu'il faut. »
- **Question** (`BET`) : « La courbe, vers la droite… » Trois options de même forme (oui ou non, puis
  pourquoi) :
  1. « monte jusqu'à 25 cm, assez loin » · fb : « Pari noté. Choisis la hauteur, la scène dit jusqu'où
     aller. »
  2. « reste sous 25 cm : elle ralentit, donc plafonne » · fb : idem
  3. « monte jusqu'à 25 cm, à quelques mètres » · fb : idem
  Longueurs 34 / 47 / 40. Leurre principal : (2), +1. (3) affronte l'ordre de grandeur (+4 : la distance
  lue comme la hauteur).
- **Révélation** : aucune (la manipulation suivante tranche ; le curseur est déverrouillé par le choix).
- **Après** : rien ; `feuille-curseur` dit, selon le pari, « Tu avais parié… » au cran 25.
- **Retour au pari** : `retour-carre` (texte dépendant du pari, forme de `egales`, séance 1 l. 789).

### 5.2 `position-pari` · pari de prédiction, figure-clé (étape 9)

- **Partie** : Près de 1. **Scène** `etude`, `set: { f: 'ln', cb: 0, tan: 1, pt: 1, zm: 1 }` : titre
  « La courbe et sa tangente » ; sous-titre « en (1 ; 0) ». Fenêtre serrée x ∈ [0,5 ; 1,5],
  y ∈ [−0,6 ; 0,6] (`zm` 1) ; la droite y = x − 1 et le point (1 ; 0) ; **la courbe cachée** (elle l'est
  depuis `tangente1`). Avant : `tangente1`, son `apres` (ln′(1) = 1, ln 1 = 0).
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

### 5.2 bis `mercator` · pari historique (étape 11)

- **Scène** `etude`, jeu `ln`, fenêtre `zm` 1 ; la courbe et la tangente. Tag `1668`. Titre « 1668 :
  Mercator ».
- **Texte** : « En 1668, Nicolaus Mercator écrit ln(1 + x) comme une somme sans fin de termes de plus en
  plus petits quand x est près de 0. » « Le premier, celui qui compte le plus, est… »
- **Question** (`BET`) : 1. « x » · 2. « ln x » (PS : ln(1 + x) = ln 1 + ln x) · 3. « 1 + x » (+13 : ln
  « ne change rien »). Retours : « Pari noté. Regarde ce qu'il a écrit. »
- **Révélation** : `rv` 0 → 1 sous le titre : « ln(1 + x) = x − x²/2 + x³/3 − … » avec la mention « (la
  suite est hors programme) » ; puis le point (1,1 ; ln 1,1) et la lecture « ln 1,1 ≈ 0,095, et
  x = 0,1 ». **Après** : « Près de 0, ln(1 + x) ≈ x : c'est la tangente y = x − 1, décalée de 1. »
- Conceptions : (2) PS, leurre principal ; (3) +13. Source §9.2.

### 5.3 `course-preuve` · dérivation avec une ligne choisie (étape 15)

- **Partie** : Très loin. **Scène** `course`, mode `course`, x = 10⁶ (fin de la course). Avant : le pari
  `course-pari` et sa course.
- **Texte** (dépend de `course-pari`) : (0) « Tu avais parié sur 0 : voici la preuve. » ; (1) « Tu avais
  parié sur 1 : la colonne dit autre chose. Voici pourquoi. » ; (2) « Tu avais parié sur +∞ : c'est x
  qui l'emporte. Voici pourquoi. » ; sinon « Voici la preuve. »
- **`deriv`** :
  1. pour tout X > 0, ln X ≤ X − 1 < X · r : « la tangente en 1 (`preuve-tangente`) »
  2. on prend X = √x, pour x > 0 · r : « l'inégalité vaut pour tout X > 0, donc pour √x »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « La ligne suivante ? »
  1. ✓ « ½ ln x < √x » · fb : « Oui : ln √x = ½ ln x (séance 1, la racine). »
  2. ✗ « 2 ln x < √x » · fb : « ln √x = ½ ln x, pas 2 ln x : la racine divise le ln par 2. Cette ligne est
     d'ailleurs fausse en x = 20. » · indice : « √x = x^(1/2). Où descend l'exposant ? » (QP)
  3. ✗ « ln x < ½ √x » · fb : « Tu as fait passer le ½ du mauvais côté : de ½ ln x < √x on tire
     ln x < 2√x. En x = 20, ln 20 ≈ 3,0 dépasse ½ √20 ≈ 2,2. » · indice : « Multiplie les deux membres
     de ½ ln x < √x par 2. » (+14)
  Longueurs 11 / 11 / 12. Les deux leurres sont des inégalités fausses (contre-exemple x = 20), B3 (§10
  point 11).
- **Après** : `apres.tex` : ln x < 2√x ; pour x > 1, 0 < ln x / x < 2/√x ; 2/√x → 0, donc
  lim_{x→+∞} ln x / x = 0 (encadrement, leçon limites). `html` : « Le bac 2020 (sciences
  expérimentales, exercice 3, 1-c) fait montrer “$0 \le \ln x \le 2\sqrt{x}$”. »
- Conceptions : (2) QP ; (3) +14. Le pari `course-pari` revient par le texte.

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
| QP | règle de la puissance mal appliquée (ln √x = 2 ln x) | items `regles-quotient-puissance` | `course-preuve` ; gabarit 2 |
| DU | (ln u)′ = 1/u ou = u′ | items `derivee-de-ln-u` | `ln-u`, `ln-3x`, `q2` ; gabarit 3 |
| LL-a | ∞/∞ = 1 | items `limites-de-ln` | `course-pari` (pari, principal), `q1` ; gabarit 2 |
| LL-b | 0 × ∞ sans limite | idem | `x-ln-x` ; gabarit 2 |
| LL-c | ln x croît comme x | idem | `course-pari` (+∞), `retour-carre` |
| LL-d | lim_{0⁺} ln x = ln 1 = 0 | idem | `zero-plus`, `rappel` ; gabarit 1 |
| LL-e | 0/0 : pas de limite | idem | `taux-1` ; gabarit 2 |
| VS | signe de f′ et variations lus à l'envers | items `lecture-variations-signe` | `preuve-tangente`, `ln-u-signe` ; gabarits 5, 7 |
| UB, B-2 | unicité sans monotonie | items `unicite-bijection-tvi` ; `tvi.md` | `etude-solutions` ; gabarit 7 |
| Z | 0/0 évalué 0 | items `forme-0-sur-0-non-reconnue` | `taux-1` ; gabarit 2 |
| FM | facteur oublié (ln(1 + 3x)/x → 1), ou ajouté | items `facteur-multiplicatif-oublie` | `habille` (deux faces) ; gabarit 2 |
| B-sgn | ln x < 0 sur ]0, 1[ oublié dans un tableau de signes | bible A6 | `etude-signe-f` ; gabarit 7 |
| B-env | croissances comparées à l'envers | bible A6 | `course-pari`, `x-ln-x`, `bac-calc`, `bac-2-inf`, `bac-2-fin`, `q1` ; gabarit 2 |
| I-br | (Ox) et (Oy) inversés | `derivation.md` | `branche`, `bac-branche`, `q3` ; gabarit 6 |
| I-fxs | lim f(x)/x prise pour lim f (asymptote y = 0) | `derivation.md` | `branche`, `bac-2-fin`, `q3` ; gabarit 6 |
| I-ob | asymptote oblique sans limite finie | `derivation.md` | `bac-branche` ; gabarit 6 |
| I-asy | asymptotes verticale et horizontale confondues | `exercices/logarithme.js` l. 742 | `etude-inf` ; gabarits 6, 7 |
| I-int | une valeur doit être écrite dans le tableau | `tvi.md` | `etude-signe-f`, `etude-solutions` ; gabarit 7 |
| +1 | ralentir, c'est plafonner | ajoutée (items exp `bijection`, `fonction-exponentielle.md` §5) | `feuille-pari` (pari, principal), `sans-fin` |
| +2 | une courbe croissante est au-dessus de sa tangente | ajoutée | `position-pari` (pari, principal) ; gabarit 4 |
| +3 | ln u est croissante comme ln | ajoutée | `ln-u-signe` ; gabarit 3 |
| +4 | x et ln x confondus (hauteur et distance) | ajoutée | `sans-fin`, `feuille-pari` |
| +5 | 1/x → +∞ lu comme la limite, signe de ln x oublié | ajoutée | `zero-plus`, `etude-0` ; gabarit 1 |
| +6 | ln(2x) = 2 ln x | ajoutée (voisine de QP) | `retour-carre` |
| +7 | dérivée d'un quotient = quotient des dérivées | ajoutée | `etude-derivee` ; gabarit 7 |
| +8 | u′v − uv′ inversé | ajoutée | `etude-derivee` |
| +9 | ln x < 1 ⇔ x < 1 | ajoutée | `etude-signe` ; gabarit 7 |
| +10 | continuité vérifiée par la dérivée | ajoutée | `bac` |
| +11 | ∞ − ∞ = 0 | ajoutée ; `logarithme.js` l. 748 | `bac-calc` ; gabarit 2 |
| +12 | la tangente coupe la courbe | ajoutée | `position-pari` (3) |
| +13 | ln(1 + x) ≈ 1 + x | ajoutée | `mercator` (3) |
| +14 | le ½ passé du mauvais côté | ajoutée | `course-preuve` |
| +15 | pente et abscisse, pente et hauteur confondues | séance 1, `pente` | `savoir` |
| +16 | tangente sans le point de contact | `logarithme.js` l. 697 (« oublier l'ordonnée ») | `tangente1` ; gabarit 4 |
| +17 | ln a pris pour pente | `logarithme.js` l. 695 | `tangente1` ; gabarit 4 |
| +18 | x > 0 étendu à x − 1 | ajoutée (forme exp `preuve-tangente`) | `preuve-tangente` ; gabarit 5 |
| +19 | lim de ln(1/x) lue sur x seul | ajoutée | `rappel` |
| +20 | multiplier par e double le ln | ajoutée | `retour-carre` |
| +21 | (ln 3x)′ = 3/x | ajoutée (face de FM) | `ln-3x` ; gabarit 3 |
| +22 | croissance comparée là où il n'y a pas de forme indéterminée | ajoutée | `etude-0` ; gabarit 2 |
| +23 | branche parabolique pour une limite finie | ajoutée | `etude-inf` ; gabarit 6 |
| +24 | l'ordre renversé par ln | séance 1, `croissance-2` | `etude-signe` |
| +25, +26 | carré mal développé ; facteur t oublié | ajoutées | `bac-2` |
| +27 | (ln x)²/x lu (ln x / x)² | ajoutée | `bac-2-inf` ; gabarit 2 |
| +28 | log(m × 10ᵏ) = k | `logarithme.js` l. 537 | `log-calc` ; gabarit 8 |
| +29 | log et ln confondus | `logarithme.js` l. 537 | `log-calc`, `log-equation` ; gabarit 8 |
| +30 | 10ˣ lu 10x | ajoutée | `log-equation` ; gabarit 8 |
| +31 | ln′(u′) au lieu de u′/u | ajoutée | `q2` |

**Un leurre principal par pari** (B5) : `feuille-pari` +1 ; `position-pari` +2 ; `mercator` PS ;
`course-pari` LL-a. **Toutes les conceptions d'A6 ont leur étape** sauf ln(ab) = ln a × ln b et les
conditions d'existence d'une équation, affrontées en séance 1 (`r-quotient`, `retour`, `bac-rejet`).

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
« admis » : tout est de cette leçon. Lignes : `bac` (premier geste) ; `bac-calc` (lignes 1-3 données, 4
choisie) ; `bac-branche` (2-b choisie) ; `bac-copie`. Barème : 0,5 par question, cité.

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
`bac-2-fin` avant la question.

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
| SExp 2020 N, ex. 3, 1-c, 1-d | « en déduire que pour tout $x$ de $[1,+\infty[$, $0 \le \ln x \le 2\sqrt{x}$ » ; « Montrer que pour tout $x$ de $[1,+\infty[$, $0 \le \dfrac{(\ln x)^3}{x^2} \le \dfrac{8}{\sqrt{x}}$ et en déduire $\displaystyle\lim_{x \to +\infty} \dfrac{(\ln x)^3}{x^2}$ » | `limites-continuite.md` l. 72-73 | `course-preuve` (`html`) ; gabarit 2 |
| SExp 2024 N, II 3-a (0,5) | « Montrer que pour tout $x \in \mathbb{R}$ : $f'(x) = \dfrac{1 - x}{e^x - x}$ » ($f(x) = x + 1 - \ln(e^x - x)$) | `fonction-logarithme.md` l. 183 | renvoi seulement (exp non supposée) ; gabarit 3 (forme ln u, u sans exp) |

**Ce qu'on ne trouve pas** : aucune question SExp transcrite sur ln(1 + x)/x ; aucune sur le logarithme
décimal (recherche « log » dans `docs/sujets/maths/` : les gabarits 8 reprennent la forme du cadre) ;
aucune sur un système logarithmique. Aucune phrase sur ce que « le correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/ln-fonction.js`), huit gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6),
chaque question `sujet`. **Cinq gabarits existent déjà** dans `logarithme.js` (`seance: 2`) : ils
**déménagent** ici, enrichis (§10 point 6). Niveaux H1/H2/H3 des cadres, poids SExp 50/35/15, SM
40/40/20 [DÉDUIT, à relire].

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `lnf-limites-base` | H1 | ln(ax + b) ou ln(1/x), a·ln x + c, aux bornes du domaine (a ∈ {−3…3}∖{0}) ; « Calculer lim … » ; interprétation (asymptote verticale) | `sexp 1.2.19`, `sm 1.3.11` | LL-d, +5, I-asy. **Rejet** : borne où la limite est finie quand le leurre +5 retombe juste |
| 2 | `lnf-croissances` (reprend `ln-limites`) | H2 | ln x / xⁿ, xⁿ ln x, (ln x)ᵏ/x (k ∈ {2, 3}, t = √x), x(ln x)², ln x − ax, ln(1 + ax)/x, ln x/(x − 1) en 1 | `sexp 1.2.19`, `sm 1.3.11` | LL-a, LL-b, LL-e, Z, FM, B-env, QP, +11, +22, +27 |
| 3 | `lnf-derivee-u` (reprend `ln-derivee`) | H1 (a), H2 (b, c) | (a) (ln u)′, u polynôme de degré 1 ou 2 positif sur l'intervalle, ou u = (αx + β)/(γx + δ) ; (b) les variations de ln u par celles de u ; (c) « Vérifier que F est une primitive de f » avec F = x ln x − x ou ax − x ln x (forme 2019 N 6-a, 2023 N 6-a) | `sexp 1.2.6`, `1.2.7` ; `sm 1.3.2`, `1.3.3` | DU, +3, +21, +7. **Rejet** : u qui s'annule dans l'intervalle |
| 4 | `lnf-tangente` (reprend `ln-tangente`) | H1 | tangente à ln en a ∈ {1, 2, 3, e, 1/2} ou à ln u ; position par rapport à y = x − 1 | `sexp 1.2.22`, `sm 1.3.16` | +16, +17, +2 |
| 5 | `lnf-inegalite` | H2 | g(x) = x − 1 − ln x, ln x − (x − 1)/x, ou (x − 1) + ln x par morceaux (forme 2019 N 3-a, 2021 N 6-b) : g′, signe, minimum, inégalité | `sexp 1.2.13`, `sm 1.3.6` | +18, VS |
| 6 | `lnf-branches` | H2 | limites données (lim f, lim f/x, lim f − ax) ou f ∈ {x − ln x, x + ln x, x ln x, (ln x)², x + 1/2 + ½(ln x)² …} : la branche ou l'asymptote (formes 2019 N 1, 2-d ; 2021 N 2-b ; 2023 N 1-d) | `sexp 1.2.22`, `sm 1.3.16` | I-br, I-fxs, I-ob, I-asy, +23 |
| 7 | `lnf-etude` (reprend `ln-etude`) | H3 | familles ax − ln x, (ln x)/x, a x ln x − bx, (ln x)², x − 1 − ln x : limites, f′, tableau, signe, nombre de solutions de f(x) = k (k tiré dans l'image, d'un côté ou des deux) | `sexp 1.2.19`, `1.2.22`, `1.2.7`, `1.2.4` ; `sm 1.3.11`, `1.3.16`, `1.3.3`, `1.2.4` | D, VS, B-sgn, B-2, I-int, +7, +9. **Rejet** : k égal à un extremum |
| 8 | `log-decimal` (déménagé tel quel, `filieres: ['PC', 'SVT']`) | H1 | 10ˣ = m·10ᵏ, 10ˣ ≤ a, 10ˣ ≥ a | `sexp 1.2.18` | +28, +29, sens inversé |

**Poids de tirage** [DÉDUIT] : PC, SVT : 1 (25), 4 (15), 8 (10) | 2 (15), 3 (10), 5 (5), 6 (5) | 7 (15).
SM : 1 (20), 4 (20) | 2 (15), 3 (10), 5 (5), 6 (10) | 7 (20). **Renvois de `fin`** : limites aux bornes
→ 1 ; croissances comparées et ln(1 + x)/x → 2 ; (ln u)′ → 3 ; tangente → 4 ; inégalité → 5 ; branches →
6 ; étude → 7 ; log (PC, SVT) → 8. Toutes les capacités déclarées sont enseignées (B7).

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Énigme** : ln 10 ≈ 2,3026 ; distances x = e^H cm : H = 5 : 148,4 cm ; 10 : 22 026 cm ≈ 220 m ; 15 :
3,27 × 10⁶ cm ≈ 32,7 km ; 20 : 4,85 × 10⁸ cm ≈ 4 852 km ; 25 : 7,20 × 10¹⁰ cm ≈ 720 049 km
(720 049 / 384 400 ≈ 1,87) ; 50 : (7,20 × 10¹⁰)² cm ≈ 5,18 × 10²¹ cm ≈ 5,2 × 10¹⁶ km. Le code calcule
avec `Math.exp` ; l'écran ne dit jamais « e²⁵ ».
**Bornes** : 1443 × 0,693147 ≈ 1000,21 ; ln 1001 ≈ 6,909. **Taux** : ln(1 + h)/h = 0,6931 (h = 1),
0,8109 (0,5), 0,9531 (0,1), 0,9950 (0,01) ; ln 1,1 ≈ 0,09531. **Course** : ln x / x = 0,2303 (10),
0,04605 (100), 0,006908 (1 000), 1,38 × 10⁻⁵ (10⁶). **Leurres de `course-preuve`** : en x = 20,
2 ln 20 ≈ 5,99 > √20 ≈ 4,47 et ln 20 ≈ 3,00 > ½√20 ≈ 2,24 (les deux lignes sont fausses) ; la bonne,
½ ln x < √x, vaut ln x < 2√x, vraie (maximum de ln x − 2√x en x = 1 : −2). **Retour** : ln x = 0,1x en
x ≈ 1,118 et x ≈ 35,77. **ln u** : (x − 2)² + 1 ≥ 1, f(2) = 0. **Étude** : f(e) = 1/e ≈ 0,3679 ;
f(x) = 1/4 en x ≈ 1,4296 et x ≈ 8,6132 ; f′(1) = 1 (même tangente que ln en 1). **Bac 2021** :
f′(x) = 2 ln x ; f(1) = −2 ; f(e) = 0 ; f(x)/x = 2 ln x − 2. **Bac 2023** : x(ln x)² = 4(t ln t)² ;
(ln x)²/x = 4(ln t / t)² ; numérateur de 1-a → −2 en 0⁺ ; f(x)/x → 0. **Log** : log 2 ≈ 0,30103 ;
ln(2 × 10⁵) ≈ 12,206 ; log 300 ≈ 2,4771 ; ln 300 ≈ 5,7038.
**Contrôle des leurres** : aucun leurre n'égale la bonne réponse ; aucune bonne réponse n'est à l'écran
avant sa question (courbes cachées à `tangente1`, `position-pari`, `x-ln-x`, `ln-u*`, `etude-*` jusqu'à
`etude-solutions`, `bac-branche`).

### 9.2 L'histoire et les données (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `mercator` (pari, tag `1668`) | Mercator publie en 1668, dans *Logarithmotechnia*, la série ln(1 + x) = x − ½x² + ⅓x³ − ¼x⁴ + … | MacTutor, [Nicolaus Mercator](https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Nicolaus/) (lu le 2026-12-12) : « He published this in *Logarithmotechnia* 1668 » | [V] titre, année, série. **Non affichés** : le lieu, Mengoli (cité par la même page) |
| 2. l'énigme (donnée, pas d'histoire) | distance Terre-Lune : demi-grand axe 384 400 km | NASA, [Moon Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html), « Semimajor axis (10⁶ km) 0.3844 » (lu le 2026-12-12) | [V] ; l'écran dit « distance Terre-Lune » |
| 3. aucune | Non utilisés : Euler ; Saint-Vincent et Sarasa (déjà en séance 1) | | |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Mercator** : la série est lue sur MacTutor, pas sur l'imprimé de 1668. Le lieu de publication
   (Londres ?) n'est pas vérifié : non affiché.
2. **Les transcriptions** : `fonction-logarithme.md` dit en tête « Transcriptions non vérifiées », et
   chaque entrée citée porte « Statut : vérifié ». Je me suis fié au statut ; je n'ai pas relu les scans.
3. **ln(1 + x)/x en SM** : lu dans `_incoming/maths-sm-2022-n.md`, `-2023-n.md` (sas) ; aucun énoncé
   affiché.
4. **« Le cadre SM ne le demande pas »** (partie 9) : vrai pour le cadre d'examen ; si le programme SM
   enseigne log, la phrase reste juste.
5. **10ˣ pour x réel en PC/SVT** : le cadre SExp exclut les puissances réelles (`maths-sexp.yaml` l. 133)
   mais nomme 10^x dans `1.2.18` ; la leçon définit 10ˣ par log (admis). À confirmer contre le programme.
6. **Conceptions ajoutées** (+1 à +31) : sans mesure de fréquence.
7. **390 px** : tableaux de `tableau-ln` et `etude-signe` ; colonne de `course` ; la série sous le titre de
   `mercator`.
8. **Niveaux et poids** des gabarits : lecture de l'auteur.

---

## 10. Décisions (chaque question porte son choix par défaut, appliqué tel quel)

1. **Place dans le parcours** : **défaut**, juste après `/pilote/logarithme`, sans rien supposer de
   l'exponentielle (aucun eˣ affiché, distances en km). Si l'élève a fait l'exponentielle, `sans-fin`
   fait écho à `cent` ; rien ne casse.
2. **Logarithme décimal** : **défaut**, ici, partie 9, trois étapes PC et SVT, sautables en SM (la séance 1
   l'a promis pour la séance 2).
3. **ln(1 + x)/x → 1** : **défaut**, toutes filières (`taux-1`, `habille`), rangée sous `1.2.19`/`1.3.11`
   [DÉDUIT].
4. **Primitives de u′/u, ln|u|** : **défaut**, hors de cette leçon (calcul intégral) ; `ln-primitive` reste
   dans `logarithme.js`, `seance: 2`, masqué de la page de cette leçon.
5. **Systèmes logarithmiques** : **défaut**, hors de cette leçon ; `ln-systeme` reste dans `logarithme.js`
   (`seance: 2`). Signalé : `sexp 1.2.17`/`sm 1.3.10` « systèmes » n'est enseigné par aucune des deux
   séances ; une étape à ajouter à la séance 1 (hors de ce plan).
6. **Exercices** : **défaut**, nouveau fichier `exercices/ln-fonction.js` ; `ln-limites`, `ln-derivee`,
   `ln-tangente`, `ln-etude`, `log-decimal` y déménagent (retirés de `logarithme.js`) ; la fin de la
   séance 1 pointe vers `/pilote/ln-fonction` (fichier d'une autre leçon : à la séance principale).
7. **Concavité, inflexion** des fonctions avec ln : **défaut**, non traitées ici (leçon dérivation) ;
   `sexp 1.2.22`/`sm 1.3.16` déclarées partielles.
8. **Le retour avant ln u et l'étude** (partie 5) : **défaut**, gardé là : l'énigme ne porte que sur ln, et
   ses outils sont prêts à la fin de la partie 4.
9. **Mercator** : **défaut**, la série affichée sous le titre, marquée « la suite est hors programme » ;
   seul le premier terme sert.
10. **Pas de scène `taux`** : **défaut**, la sécante de `der` (dans `etude`, jeu `taux1`) ; si elle ne
    tient pas, copier `taux` de `exponentielle-scenes-b.js` avec f = ln, x₀ = 1.
11. **B3 à `course-preuve`** : les deux leurres sont des inégalités fausses (contre-exemple x = 20), mais
    poursuivies, elles mèneraient encore à la limite 0. **Défaut** : gardés (c'est le geste réel de la
    copie, et la ligne elle-même est fausse), comme `tvi.md` §10 point 15.
12. **Le tableau de variations** : **défaut**, `tex` au panneau, pas de scène.
13. **La bijection de ln** (`tableau-ln`) : **défaut**, une phrase pour tous (« chaque valeur réelle une
    seule fois »), sans le mot « bijection » ni capacité déclarée.
14. **La partie « bac »** : **défaut**, SExp 2021 N commenté, SExp 2023 N à compléter ; aucun sujet SM.
15. **Énigme** : **défaut**, la feuille et la Lune ; si la relecture trouve la Lune décorative, la
    lecture du cran 25 dit seulement « ≈ 720 000 km ».
16. **Route et fichiers** : `/pilote/ln-fonction`, `LnFonctionPilote.tsx`, `ln-fonction-moteur.js`,
    `-outils.js`, `-scenes-a.js` (`savoir`, `course`), `-scenes-b.js` (`etude`), `-scenes-c.js`
    (`quiz`, `end`), contenu dans `content/maths/fonction-logarithme/`. Titre de page : « La fonction
    logarithme népérien : étude et limites ».
