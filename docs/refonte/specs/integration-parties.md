# Spec v3 : intégration par parties et applications (`maths/calcul-integral`, seconde leçon du chapitre)

> Plan d'auteur pour la leçon pilote `/pilote/integration-parties` (« Intégration par parties et
> applications », dossier de contenu `content/maths/calcul-integral/`, fichiers `integration-parties-*.js`,
> exercices `components/pilote/exercices/integration-parties.js`). Seconde des trois leçons du chapitre ; la
> première, `/pilote/primitives`, a son plan (pas encore fusionné, copie lue :
> `scratchpad/primitives-plan.md`), dont le §1 et le §1.5 (« Leçon B ») fixent la frontière suivie ici. Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md`. Modèle de forme : [`tvi.md`](tvi.md). Fiches : bible A9 et A10
> (`docs/bible/01-maths.md`, l. 501-591). Leçon minée, non portée : `content/maths/calcul-integral/lesson.md`
> (R5, l. 427-461 ; R7, l. 499-559 ; R9, l. 623-781), `items.yaml` (les `misconceptions`, l. 13-193),
> `spec-extension.md` (§1-§4, relu contre le cadre actuel : §1.3). Sujets : `docs/sujets/maths/calcul-integral.md`,
> `fonction-logarithme.md`, `fonction-exponentielle.md`, et cinq sujets de `docs/sujets/_incoming/` (statut
> « vérifié »), dont les gabarits ne reprennent que la forme.
>
> **Format** : 34 étapes (32 en PC et SVT, qui sautent la partie « Programme SM »), 30 questions (6 paris de
> prédiction, 18 questions à bonne réponse dont 3 dérivations à ligne choisie, 6 « Vérifie »),
> 1 manipulation, 3 étapes sans action, 8 gabarits. **Aucune scène d'un type nouveau** : `miroir` est une
> copie adaptée de la scène du même nom du pilote `exponentielle` ; `aire` est la scène de la leçon
> `primitives` (elle-même une copie de `der` du pilote `derivation`, avec la région hachurée de `hyper` du pilote
> `logarithme`), adaptée ; `savoir`, `quiz`, `end` se copient (§3.4). Le volume se dessine **en coupe** (un
> disque vu de biais et le même disque de face), sans 3D. **Tout nombre est à recalculer par le code**
> (`integration-parties-outils.js`) ; les valeurs écrites ici sont des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que la leçon suivante attend

**De `/pilote/primitives`** (acquis, rappelé, jamais réenseigné) : ∫ₐᵇ f(x) dx = F(b) − F(a) et « n'importe
quelle primitive » ; la linéarité, et « pas de règle du produit » (`produit`) ; Chasles ; la positivité et
l'ordre, avec a ≤ b ; l'aire en unités d'aire ; la table et les formules de primitives (u′e^u, u′/u, u′uⁿ…).
La valeur moyenne n'y était qu'en « pour aller plus loin » : elle ne sert pas ici, l'inégalité de la moyenne
se tire de l'ordre (`encadrer-pari`). **De `/pilote/derivation`** : (uv)′ = u′v + uv′. **De
`/pilote/exponentielle`** : les courbes de ln et de exp sont symétriques par rapport à la droite y = x
(scène `miroir`, `exponentielle-scenes-a.js` l. 94, et l'`apres` de `exponentielle-moteur.js` l. 131 ; fiche
`reciproque`, l. 422). **De `/pilote/logarithme`** : ln 1 = 0, ln e = 1, ln′(x) = 1/x. `sav-test` redonne tout
cela en sept lignes.

**Ce que la leçon suivante attend de celle-ci.** Leçon C (`/pilote/integrale-sm`, SM) : l'intégration par
parties sur des bornes variables (SM 2017 N, partie 2, 2-a ; SM 2022 N, D-2a ; SM 2023 R, III 1-b, §7.3) ; la
double intégration par parties (partie 9 ici) ; le volume, dont elle ajoute l'axe des ordonnées.

**Le fil : « intégrer un produit, c'est défaire la dérivée d'un produit : le tout, moins l'autre morceau ».**
L'aire sous ln de 1 à e se trouve sans primitive, en retranchant d'un rectangle la région de l'autre côté de
la courbe (`ln-pari`) ; l'aire sous (x eˣ)′ se coupe en deux étages, dont l'un se calcule (`empiler`) ; le
nom, et le choix de ce qu'on dérive (`ipp-nom`, `choix-pari`) ; le rectangle de l'énigme était le crochet
(`retour-rectangle`). Puis deux usages : encadrer sans primitive (`encadrer-pari`), faire tourner une région
(`coupe-pari`, `haytham`).

### 1.2 Les capacités officielles (mot pour mot)

Sous-domaines : « 1.3. Troisième sous-domaine : Calcul intégral » (SExp, `maths-sexp.yaml` l. 70 ; le titre
imprimé porte « Calcul i intégral [sic] », l. 71) ; « Quatrième sous - domaine: Calcul intégral » (SM,
`maths-sm.yaml` l. 76). Pages : SExp p. 3 du PDF (imprimée 2, `maths-sexp.yaml` l. 14) ; SM p. 3 (pagination
du document = celle du PDF, `maths-sm.yaml` l. 13).

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.3.1` (**reste** : la primitive est à `primitives`) | 3 (impr. 2) | « Utiliser une fonction primitive ou la technique de l'intégration par parties pour calculer l'intégrale d'une fonction. » | `dessus`, `empiler`, `dessous`, `ipp-nom`, `choix-pari`, `choix-ln`, `chaine`, `chaine-fin`, `retour-ln`, `rappel`, `volume-ln`, `bac` à `bac-2-fin`, `q1` ; gabarits 1, 2, 3, 8 |
| `sexp 1.3.2` (**reste** : linéarité, Chasles, positivité, ordre sont à `primitives`) | 3 (impr. 2) | « Utiliser les propriétés de l'intégrale. » : ici l'encadrement par l'ordre et l'inégalité de la moyenne, qui en est l'ordre appliqué à deux constantes [DÉDUIT : le cadre ne nomme ni l'une ni l'autre] | `encadrer-pari`, `moyenne-ineg`, `chaine-fin` (contrôle par l'ordre, `apres`), `q3` ; gabarits 5, 6 |
| `sexp 1.3.4` | 3 (impr. 2) | « Calculer le volume d'un solide de révolution engendré par la rotation de la courbe d'une fonction autour de l'axe des abscisses. » | `coupe-pari`, `tranche`, `volume-nom`, `haytham`, `volume-calc`, `cm3`, `volume-ln`, `q2` ; gabarits 7, 8 |
| `sm 1.4.1` (**reste** : la primitive, la linéarité, Chasles, la positivité, l'ordre sont à `primitives` ; le changement de variable à la leçon C) | 3 | « Utiliser les techniques du calcul intégral pour calculer l'intégrale d'une fonction continue sur un segment. » : l'intégration par parties, simple, enchaînée, double | comme `sexp 1.3.1`, et `sm-double` ; gabarits 1 à 4, 8 |
| `sm 1.4.3` (**partiel**) | 3 | « Maitriser le calcul du volume d'un solide de révolution engendré par la rotation de la courbe d'une fonction continue autour de l'un des deux axes du repère. » : **l'axe des abscisses** ; l'axe des ordonnées va à la leçon C | comme `sexp 1.3.4` ; gabarits 7, 8 |
| `sm 1.4.4` (**partiel**) | 3 | « Appliquer le calcul intégral pour prouver certaines inégalités, calculer certaines limites et donner des approximations... » : **prouver des inégalités et donner des approximations** ; « calculer certaines limites » (suites d'intégrales) va à la leçon C | `encadrer-pari`, `moyenne-ineg`, `sm-inegalite`, `q3` ; gabarits 5, 6 |

**Réutilisées sans être déclarées** : `sexp 1.2.14`, `1.2.15` et `sm 1.3.8` (les primitives, dans chaque
calcul) ; `sexp 1.3.3` et `sm 1.4.2` (l'aire, dans l'énigme et ses lectures). Elles sont à `primitives`.

**Communes ou SM seulement.** Le cadre SExp n'exclut **pas** la double intégration par parties : sa note de
lecture des exclusions (`maths-sexp.yaml` l. 133 : « Ni dichotomie, ni Rolle / accroissements finis, ni sommes
de Riemann, ni fonctions définies par une intégrale, ni volume autour de l'axe des ordonnées, ni puissances
réelles, […] : ces capacités sont propres au cadre SM. ») n'en dit rien. Mais les trois sujets SExp transcrits
qui enchaînent deux intégrations donnent la seconde intégrale dans une question précédente (2019 N, 6-a puis
6-b ; 2022 N, 1-a puis 1-b ; 2023 N, 6-a puis 6-b, §7.3), alors que le seul sujet qui écrit « double
intégration par parties » est SM (2023 R, III 1-b). D'où le partage : **l'intégration enchaînée** (la seconde
intégrale déjà connue) est commune (partie 4, gabarit 3) ; **la double intégration faite d'un bout à l'autre**
est dans la partie « Programme SM », montrée à tous (§10 point 1). **`sm 1.4.4`** n'a pas d'équivalent nommé
dans le cadre SExp ; ses deux usages gardés ici (encadrer, prouver une inégalité par la positivité) relèvent en
SExp de `sexp 1.3.2` [DÉDUIT] : ils sont communs, sauf l'exemple tiré d'un sujet SM (`sm-inegalite`), placé dans
la partie SM parce que son énoncé est SM (§10 point 3).

### 1.3 Hors de cette leçon

- **Acquis à `primitives`** (rappelé par `sav-test`, jamais réenseigné) : tout ce que nomme le §1.1.
- **Leçon C (SM)** : les intégrales à borne variable x ↦ ∫ₐ^{u(x)} f(t) dt, même quand on les calcule par
  parties (SM 2017 N, 2022 N, 2023 R) ; **les suites d'intégrales** u_n = ∫ … (`sm 1.4.7`, et « calculer
  certaines limites » de `sm 1.4.4`) ; les sommes de Riemann (`sm 1.4.6`) ; le volume autour de l'axe des
  ordonnées (`sm 1.4.3`, reste) ; le changement de variable. La commande parlait de « suites d'intégrales » :
  le §1.5 de `primitives` les met en leçon C ; aucun sujet SExp transcrit n'en pose (recherche de `\int` dans
  `suites-numeriques.md` et dans les problèmes SExp de `fonction-logarithme.md`, `fonction-exponentielle.md`,
  `_incoming/maths-sexp-2018-n.md` : les suites y sont toutes de la forme u_{n+1} = f(u_n)) ; §10 point 2.
- **Hors cadre** [DÉDUIT, comme `spec-extension.md` §1.4 B6-B9] : le volume entre deux courbes (« la courbe
  d'une fonction » : une seule fonction) ; la méthode des tubes ; le théorème de Pappus-Guldin (jamais nommé :
  il porte la forme de `volume-circonference-vs-disque`) ; l'aire d'une surface de révolution. L'intégration
  par parties **sans bornes** (primitives) n'est pas posée : tous les sujets transcrits l'écrivent avec des
  bornes.
- **Ce qui sert sans être une capacité testée** : le partage du rectangle de l'énigme (`ln-pari`,
  `ln-curseur`, `retour-rectangle`). C'est l'image de l'intégration par parties, pas un savoir-faire du bac ;
  aucun exercice ne la demande. L'accumulation des tranches du volume est **admise** (`volume-nom`), sans
  somme, sans Σ, sans limite (la ligne de `spec-extension.md` §3.2, qui reste juste avec le cadre actuel, l. 133).
- **Gardé, enrichissement marqué** : aucun.

**L'ancien contenu, repris ou signalé** (`content/maths/calcul-integral/`) :
- *Repris* : la dérivation de la formule par (uv)′ (R7, l. 501-521) → `ipp-nom` ; les exemples ∫₀¹ x eˣ dx et
  ∫₁^e ln x dx (R7, l. 523-555) → `dessous`, `retour-ln` ; « on dérive le facteur qui se simplifie » (R7,
  l. 527) → `choix-pari` ; la preuve de l'inégalité de la moyenne par l'ordre (R5, l. 435-441) →
  `encadrer-pari` ; les quatre formules fausses du volume (`spec-extension.md` §3.3) → `tranche`,
  `volume-calc`, `q2`, gabarit 7 ; √x sur [0 ; 4], 8π, et k = 2 cm, 64π cm³ (§4.1, §4.4) → `volume-calc`,
  `cm3` ; √(ln x) sur [1 ; e], π (§4.3) → `volume-ln` ; les ids des conceptions (§6).
- *Signalé, non repris* : R7 dit que les deux exemples « tombent sur 1 […] pas par miracle, juste parce que les
  nombres ont été choisis pour rester lisibles » (l. 557) : c'est inexact, le changement de variable t = eˣ
  envoie l'un sur l'autre (∫₀¹ x eˣ dx = ∫₁^e ln t dt) ; la leçon ne le dit pas (leçon C). L'exemple de R5
  (∫₀¹ eˣ dx encadrée, l. 447-459) a une primitive : il ne montre pas à quoi sert un encadrement.
  `spec-extension.md` tire ses frontières de lignes du cadre « supprimé le 2026-10-22 » (l. 5-6, 78-89) :
  sa limite « IPP une fois en SExp » (B3) n'a plus de source ; sa limite « f ≥ 0 » (B11) est contredite par
  SM 2023 R, où la courbe qui tourne, f₁(x) = √x ln x, est négative sur ]0 ; 1] (§10 point 7).

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 32 (parties 0 à 8, 10) | 32 | 34 |
| Partie 9 (Programme SM) | montrée, titrée « Programme SM », avec « Passer à la suite → » (`data-aller="q1"`), comme la partie 6 des équations différentielles (ADR 0052, point 4). Première ligne : « Programme SM. Utile pour tous : en PC et SVT, la seconde intégrale est en général donnée par une question précédente. » | idem | faite |
| Capacités | `sexp 1.3.1` (reste), `1.3.2` (reste), `1.3.4` | idem | `sm 1.4.1` (reste), `1.4.3` partiel, `1.4.4` partiel |
| Calcul | calculatrice non programmable ; valeurs exactes à l'écran (e, e − 1, 8π), une valeur approchée seulement dans les lectures et les `apres` | idem | sans calculatrice : tout est exact |
| Bac (sujets affichés) | SExp 2021 N (§7.1), 2022 N (§7.2) ; SM 2019 N en partie 9 | idem | idem ; les sujets de `_incoming/` ne donnent que la forme (§9.3 point 4) |

**Le kit n'a pas de variable de filière** : ce qui est propre à SM se marque « Programme SM » et ne se masque
pas (ADR 0052).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Sur la scène `miroir` : la courbe de ln, la région sous elle de 1 à e, hachurée.
Texte : « Tu sais calculer une aire quand tu as une primitive. Ta table n'en donne aucune pour ln. »

1. **`ln-pari`** (pari, §5.1) : « Son aire est celle… » du triangle sous la corde, (e − 1)/2 ≈ 0,86 ; du
   carré unité, 1 ; du rectangle de hauteur 1, e − 1 ≈ 1,72. La révélation hachure la région **de l'autre côté
   de la courbe** (entre la courbe et l'axe des ordonnées, pour y de 0 à 1), la plie par la symétrie d'axe
   y = x sur la région sous exp de 0 à 1 (aire e − 1, primitive connue), la déplie, puis trace le rectangle
   [0 ; e] × [0 ; 1] (aire e) : la région sous ln vaut e − (e − 1) = 1.
2. **`ln-curseur`** (manipulation) : la borne b prend quatre valeurs (2 ; e ; 3 ; 4) ; à chaque cran, trois
   lectures (rectangle, région miroir, région sous ln), toujours « rectangle moins miroir ». `fort` : « Sous
   ln : le rectangle moins la région miroir, quelle que soit la borne. »

**Les questions laissées ouvertes : pourquoi ce partage marche-t-il ? et quand on ne sait pas retourner la
courbe (x eˣ, x ln x), que retrancher ?**

**Le retour (partie 5, placé dès que l'outil est complet : §10 point 5).** `retour-ln` : l'élève choisit u et
v′ pour ∫₁^e ln x dx (u = ln x, v′ = 1), puis les lignes : [x ln x]₁^e − ∫₁^e x · (1/x) dx = e − (e − 1) = 1.
`retour-rectangle` : sur la figure de l'énigme, que mesure ∫₁^e x · (1/x) dx = e − 1 ? La région miroir. Le
crochet était le rectangle, l'intégrale qui reste la région miroir. Phrase forte : « Intégrer par parties : le
rectangle, moins l'autre région. » La seconde question ouverte se ferme dans le texte : « La formule n'a pas
besoin du miroir : elle a calculé ∫₀¹ x eˣ dx, dont tu ne sais pas retourner la courbe. »

---

## 3. La chaîne des idées

1. Dériver un produit ; intégrer une dérivée (rappel) → 2. énigme : l'aire sous ln de 1 à e, sans primitive,
vaut le rectangle moins la région miroir → 3. l'aire sous (x eˣ)′ vaut [x eˣ]₀¹ ; elle s'empile en deux
étages : la bande, de hauteur eˣ, et la région sous x eˣ → 4. la bande a l'aire sous eˣ ; donc ∫₀¹ x eˣ dx =
le tout moins la bande → 5. le nom : ∫ₐᵇ u v′ = [uv]ₐᵇ − ∫ₐᵇ u′v → 6. le choix : la formule est juste avec
tout choix, un seul la simplifie ; on dérive ce que la dérivée simplifie (le polynôme, ln), on primitive ce
qui reste simple (l'exponentielle) → 7. enchaîner : la seconde intégrale est souvent déjà connue → 8. retour :
∫₁^e ln x dx, et le rectangle était le crochet → 9. sans primitive : encadrer entre deux rectangles,
l'inégalité de la moyenne → (pause et rappel) → 10. faire tourner une région : la coupe est un disque, d'aire
π f(x)² ; on accumule : V = π ∫ₐᵇ f(x)² dx en unités de volume ; Ibn al-Haytham et le carré ; 1 u.v. = k³ cm³
→ 11. le bac → 12. (SM) la double intégration ; une inégalité par la positivité.

**Une lettre par objet** : u, v, les deux fonctions de la formule (u(x), v′(x) dans les options) ; f, la
fonction qu'on intègre ou qu'on fait tourner ; b, la borne du curseur de l'énigme ; K, l'intégrale encadrée ;
m et M, ses bornes ; V, le volume ; k, l'unité du repère en cm ; dans la partie 8, h, I, J sont les lettres du
sujet 2022, et f celle du sujet 2021 (`bac` le dit une fois) ; α, celle du sujet SM 2019.

### 3.1 La figure-clé : deux étages sous une dérivée (scène `aire`, jeux `xex`, `xex2`, `x2ex`, `enc`)

Un repère, la courbe de x eˣ sur [0 ; 1] et, au-dessus, celle de sa dérivée. La même figure porte l'empilement,
la bande qui descend, le mauvais choix, l'enchaînement, puis les deux rectangles de l'encadrement.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `dessus` | la région sous y = (x + 1)eˣ sur [0 ; 1] hachurée, y = x eˣ en pointillés dedans ; au `reveal`, « e » |
| 2 | `empiler` | la bande entre les deux courbes prend sa propre classe ; au `reveal`, elle descend sur la région sous eˣ, « e − 1 » |
| 3 | `dessous` | l'étage du dessous seul en avant ; au `reveal`, « 1 » |
| 4 | `ipp-nom` | les trois nombres deviennent [uv]₀¹, ∫₀¹ u′v, ∫₀¹ uv′ |
| 5 | `choix-pari` | la courbe du dessus et la bande s'effacent ; au `reveal`, la courbe de ((x²/2)eˣ)′ et la bande (x²/2)eˣ |
| 6 | `chaine` | l'étage du dessous devient la région sous x² eˣ, le dessus (x² eˣ)′ ; au `reveal`, la bande 2x eˣ hachurée |
| 7 | `chaine-fin` | au `reveal`, la bande se coupe en deux copies de l'étage du dessous de `dessous`, « 1 » chacune |
| 8 | `encadrer-pari` | une autre courbe : y = 1/(1 + x²) sur [0 ; 2], sa région ; au `reveal`, les deux rectangles de hauteurs 1/5 et 1 |
| 9 | `moyenne-ineg` | les cotes « 1/5 », « 1 », « 2 » ; au `reveal`, les deux aires |

**Hors figure** : `choix-ln` (jeu `x2ln`) s'intercale entre `choix-pari` et `chaine` ; la partie 5 (scène
`miroir`) entre `chaine-fin` et `encadrer-pari`. La figure reprend chaque fois de son dernier état.

**Ses paris** : `empiler` (l'aire de la bande), `choix-pari` (l'autre choix), `encadrer-pari` (sans
primitive). Les trois autres paris sont sur la figure de l'énigme (`ln-pari`) et sur celle du volume
(`coupe-pari`, `haytham`).

**La figure du volume** (scène `aire`, jeux `racine`, `arche`), quatre pas : `coupe-pari` (la région de √x
sur [0 ; 4], le contour du solide en coupe, le segment vertical en x = 2,25 ; au `reveal`, le disque) ;
`tranche` (le disque de face, rayon f(x)) ; `volume-nom` (la tranche glisse de 0 à 4) ; `haytham` (l'arche
y = 1 − x² et son contour ; au `reveal`, le cylindre en coupe).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Défaire un produit | Produit | 3 |
| 3 | La formule | Formule | 3 |
| 4 | Enchaîner | Enchaîner | 2 |
| 5 | Retour à l'énigme | Retour | 2 |
| 6 | Encadrer | Encadrer | 3 (dont le rappel) |
| 7 | Faire tourner | Tourner | 7 |
| 8 | Au bac | Au bac | 5 |
| 9 | Programme SM | SM | 2 |
| 10 | Bilan | Bilan | 4 |

**34 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D `deriv` ;
M manipulation. **Le rappel est la 16ᵉ étape sur 34 (47 %)**, précédé de la pause ; en PC et SVT, 16ᵉ sur 32
(50 %). A7 : les étapes sans action (`ipp-nom`, `volume-nom`, `fin`) ne sont jamais deux de suite, et aucune
suite de plus de deux étapes n'est sans pari ni « Vérifie ». **Titres** : aucun titre de partie ni de scène ne
dit « 1 », « rectangle », « disque », « carré », « 8/15 », « plus difficile » avant `ln-pari`, `coupe-pari`,
`haytham` et `choix-pari` ; le titre de page est « Intégration par parties et applications ».

### 3.3 Conventions et notations

- Intervalles avec **point-virgule** dans la leçon ([0 ; 1], [1 ; e]), comme `primitives` ; la partie 8 cite
  les sujets tels quels (2021 et 2022 n'écrivent que des bornes d'intégrales) ; si une option y écrit un
  intervalle, c'est celui du sujet, à la virgule, avec la phrase de `tvi` à `bac` : « [a ; b] et [a, b]
  désignent le même intervalle ; le sujet écrit la virgule. »
- La formule : ∫ₐᵇ u(x)v′(x) dx = [u(x)v(x)]ₐᵇ − ∫ₐᵇ u′(x)v(x) dx, avec « u et v dérivables sur [a ; b], u′ et
  v′ continues sur [a ; b] ». Les options écrivent « u(x) = …, v′(x) = … », comme les corrigés.
- « Unité de volume » posée à `volume-nom`, avec « u.v. », qui ne sert qu'après ; « en cm³ » quand l'énoncé
  donne l'unité. **Repère orthonormé** dit à `volume-nom` : la coupe n'est un disque que si les deux unités sont
  égales.
- Le volume se dit « le solide engendré par la rotation d'un tour complet autour de l'axe des abscisses » (les
  mots du sujet SM 2023 R, III 2-c, et du cadre `sexp 1.3.4`) ; « la région tourne » dans le texte de la leçon.
- Virgule décimale ; valeurs exactes à l'écran (e − 2, 16π/15), une valeur approchée dans les lectures
  (« ≈ 1,30 »).
- Couleurs : aucun texte n'en nomme une. Les deux étages se distinguent par leur hachure **et** leur étiquette.
- **390 px** : la formule tient sur deux rangées `tex` (le crochet ; puis « − ∫ … ») ; les lignes du bac en
  `\begin{aligned}` coupé à un signe ; le calcul de `haytham` en trois rangées.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `derivation-scenes-a.js` (`savoir`, l. 22) | **copiée** | la question « (x eˣ)′ = ? » ; sept lignes de rappel (§4, `sav-test`) |
| `miroir` | `exponentielle-scenes-a.js` (`miroir`, l. 94) | **adaptée** (§10 point 4) | Gardés : la courbe de ln, celle de exp, la droite y = x en tirets, le pliage `refl` (le chemin `pathAt`, l. 97-102 : (eᵘ ; u) pour r = 0, (u ; eᵘ) pour r = 1), les points (1 ; 0), (e ; 1) et leurs reflets. Ajoutés, sans type nouveau : la région sous ln sur [1 ; b] (hachurée) ; la région miroir {0 ≤ y ≤ ln b, 0 ≤ x ≤ eʸ}, un polygone que le même pliage transforme point par point ; le rectangle [0 ; b] × [0 ; ln b] en trait ; le curseur `b` à quatre crans ; trois lectures et trois étiquettes. Mis à 0 : tangentes, zones sans point, asymptote, `k` |
| `aire` | la scène `aire` de `primitives` (plan l. 302 de sa copie) si elle est fusionnée avant ; sinon, la même construction : `der` (`derivation-scenes-a.js` l. 234) et `hyper` (`logarithme-moteur.js` l. 302) | **adaptée** (§10 point 12) | Liste fermée `f` (§9.1 : `xex`, `xex2`, `x2ex`, `x2ln`, `enc`, `racine`, `arche`, `lnr`, `bac21`, `bac22`), chacune avec sa fenêtre calculée. Gardés : axes gradués, courbes, région hachurée sous une courbe ou entre deux courbes, étiquettes d'aire placées dedans, la copie déplacée de `hyper` (`mv`). Adaptés : `mv` fait descendre la bande colonne par colonne (le point (x ; y) va en (x ; y − x eˣ)), jusqu'à poser la bande sur l'axe ; les rectangles m et M (une zone entre deux courbes dont l'une est constante, comme le rectangle de la valeur moyenne de `primitives`). Ajoutés pour le volume, en 2D seulement : la courbe y = −f(x) en tirets (le contour du solide vu de côté), le segment vertical en `xt`, une ellipse (le disque vu de biais) qui se remplit du centre au bord (`ell` 0 → 1), un médaillon : le même disque de face, cote « rayon f(x) » ; le cylindre en coupe (un rectangle) pour `haytham` ; les traces des tranches quand `xt` glisse (`seq`, aucun compte, aucune somme) |
| `quiz` | `derivation-scenes-c.js` | **copiée** | les trois copies du bilan |
| `end` | `derivation-scenes-c.js` | **copiée** | six lignes (§4, `fin`) |
| `table` | `suites-scenes-b.js` | repli seulement | si les lignes du bac ne tiennent pas à 390 px |

**La formule et les lignes de calcul ne sont pas des scènes** : du `tex` dans le panneau.

---

## 4. Les étapes, question par question (avant / après)

Même lecture que `tvi.md` : **avant** (partie, scène : titre / sous-titre, ce que la figure dessine, ce que
l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du §6). **Trois options de
même forme**, une raison pour toutes ou pour aucune ; **aucune bonne réponse affichée avant sa question** ;
**aucun leurre contredit par l'écran avant la question**. Leurre qui reprend une donnée affichée, parce que
c'est l'erreur affrontée : `empiler` (« e », la valeur du tout) ; leurre dont la conclusion est vraie mais la
démarche fausse : `moyenne-ineg` (0 ≤ K ≤ 4, §10 point 10).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis : `derivation`, `primitives`) | « Ce qu'il faut savoir » / « dériver un produit, intégrer une dérivée » ; au centre « (x eˣ)′ = ? » ; sept lignes cachées. | lignes : (uv)′ = u′v + uv′ ; ∫ₐᵇ F′(x) dx = F(b) − F(a) ; ∫(αf + βg) = α∫f + β∫g, et pas de règle du produit ; a ≤ b et f ≤ g sur [a ; b] ⇒ ∫ₐᵇ f ≤ ∫ₐᵇ g ; eˣ → eˣ, e^{kx} → e^{kx}/k, xⁿ → xⁿ⁺¹/(n + 1) ; ln 1 = 0, ln e = 1, ln′(x) = 1/x ; les courbes de ln et de exp sont symétriques par rapport à y = x. | ✓ (x + 1)eˣ · ✗ eˣ (+2 : (uv)′ = u′v′) · ✗ x eˣ (+8 : x traité comme une constante). Indices : « La règle multiplie-t-elle les deux dérivées, ou ajoute-t-elle deux termes ? » ; « x n'est pas une constante : où est sa dérivée ? » |

### Partie 1 · L'énigme (scène `miroir`, jeu `ln`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `ln-pari` · P | entièrement rédigée au §5.1 | | |
| 3 `ln-curseur` · M · `ctl:'b'` | même scène, à l'état final de la révélation (b = e) ; curseur « borne b » à quatre crans : 2, e, 3, 4 ; `need` : les quatre crans vus, ou « Montre-moi » après deux essais ou 20 s. Texte : « Change la borne. » | à chaque cran : la région sous ln sur [1 ; b], la région miroir pour y de 0 à ln b, le rectangle [0 ; b] × [0 ; ln b] ; trois lectures (§9.1) : « rectangle ≈ 1,39 ; miroir = 1 ; sous ln ≈ 0,39 » (b = 2) ; « e ; e − 1 ; 1 » ; « ≈ 3,30 ; 2 ; ≈ 1,30 » ; « ≈ 5,55 ; 3 ; ≈ 2,55 ». `fort` : « Sous ln : le rectangle moins la région miroir, quelle que soit la borne. » Texte : les deux questions ouvertes du §2. | (manipulation) |

### Partie 2 · Défaire un produit (scène `aire`, jeu `xex`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `dessus` · Q (`sexp 1.3.1`, `sm 1.4.1`) · figure-clé | « Défaire un produit » ; « Sous la courbe de (x eˣ)′ » / « sur [0 ; 1] » ; la courbe y = (x + 1)eˣ, la région sous elle hachurée sans valeur, la courbe y = x eˣ en pointillés dedans. Texte : « Pour x eˣ non plus, ta table ne donne pas de primitive. Pars de ce que tu sais : (x eˣ)′ = (x + 1)eˣ. » | étiquette « e » ; `apres.tex` : [x eˣ]₀¹ = 1 × e¹ − 0 × e⁰ = e | « L'aire sous la courbe de (x eˣ)′, de 0 à 1 ? » ✓ e : x eˣ en est une primitive · ✗ 2e : sa hauteur en 1, sur une largeur 1 (I-naif, face « rectangle à la hauteur maximale ») · ✗ −e : 0 × e⁰ − 1 × e¹ (I-cb, face « F(a) − F(b) »). Indices : « La courbe monte de 1 à 2e. Un rectangle de hauteur 2e déborde-t-il de la région ? » ; « F(b) − F(a) : quelle borne vient en premier ? » |
| 5 `empiler` · P · figure-clé | entièrement rédigée au §5.2 | | |
| 6 `dessous` · Q (`sexp 1.3.1`, `sm 1.4.1`) · figure-clé | la figure de `empiler`, revenue en place : le tout « e », la bande « e − 1 », l'étage du dessous hachuré **sans valeur**. Texte : « En chaque x, la hauteur de x eˣ est celle du dessus moins celle de la bande. » | « 1 » dans l'étage du dessous ; `apres.tex` : ∫₀¹ x eˣ dx = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1. `fort` : « L'étage du dessous : le tout, moins la bande. » | « ∫₀¹ x eˣ dx = ? » ✓ 1 = e − (e − 1) · ✗ 2e − 1 = e + (e − 1) (I-ipp, face « signe ») · ✗ e/2 = [(x²/2)eˣ]₀¹ (I-lin, face « produit »). Indices : « Le dessous, c'est le tout moins la bande, ou le tout plus la bande ? » ; « Dérive (x²/2)eˣ : retrouves-tu x eˣ ? » |

### Partie 3 · La formule (scène `aire`, jeux `xex`, `xex2`, `x2ln`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 7 `ipp-nom` · sans action · figure-clé | la figure de `dessous`. Texte : u et v dérivables sur [a ; b], u′ et v′ continues : (uv)′ = u′v + uv′ ; on intègre de a à b : [uv]ₐᵇ = ∫ₐᵇ u′v + ∫ₐᵇ uv′. Ici u(x) = x, v(x) = eˣ. | `seq` : les étiquettes « e », « e − 1 », « 1 » deviennent [uv]₀¹, ∫₀¹ u′(x)v(x) dx, ∫₀¹ u(x)v′(x) dx. `tex` (deux rangées) : ∫ₐᵇ u(x)v′(x) dx = [u(x)v(x)]ₐᵇ − ∫ₐᵇ u′(x)v(x) dx. C'est l'[[integration-parties\|intégration par parties]]. `fort` : « On échange ∫uv′ contre un crochet et ∫u′v. » | |
| 8 `choix-pari` · P · figure-clé · jeu `xex2` | « L'autre choix » / « u(x) = eˣ, v′(x) = x » ; l'étage du dessous (x eˣ) seul, le dessus et la bande effacés. Texte : « Pour ∫₀¹ x eˣ dx, on a pris u(x) = x et v′(x) = eˣ. Prends l'autre choix : u(x) = eˣ, v′(x) = x, donc v(x) = x²/2. » | `reveal` : la courbe de ((x²/2)eˣ)′, la bande (x²/2)eˣ hachurée sans valeur, le tout « e/2 » ; `apres.tex` : ∫₀¹ x eˣ dx = [(x²/2)eˣ]₀¹ − ∫₀¹ (x²/2)eˣ dx ; `apres` : « La formule reste juste avec les deux choix. Mais il reste x² eˣ à intégrer, plus difficile que x eˣ. On dérive le facteur que la dérivée simplifie (x devient 1) ; on primitive celui qui reste simple (eˣ reste eˣ). » | « Avec ce choix, la formule… » « donne 1, aussi vite » · « donne 1, par une intégrale plus difficile » · « donne un autre nombre que 1 ». Retours : « Pari noté. Regarde ce qui reste à intégrer. » (les trois) ; après le `reveal`, selon le pari : (aussi vite) « Le degré est monté : x est devenu x²/2. » ; (autre nombre) « La formule est une égalité : elle donne 1 avec tout choix ; c'est le chemin qui change. » Leurre principal : « aussi vite » (B-ipp) ; « autre nombre » (+3) |
| 9 `choix-ln` · Q (`sexp 1.3.1`, `sm 1.4.1`) · jeu `x2ln` | « Avec ln » / « ∫₁^e x² ln x dx » ; la courbe y = x² ln x sur [1 ; e], sa région, sans valeur. Texte : « Une primitive de x² : x³/3. » (rien sur ln) | `apres.tex` : = [(x³/3) ln x]₁^e − ∫₁^e (x³/3)(1/x) dx = e³/3 − (e³ − 1)/9 = (2e³ + 1)/9. `fort` : « ln se dérive bien, il se primitive mal : u = ln x. » | « Le choix ? » ✓ u(x) = ln x et v′(x) = x² · ✗ u(x) = x² et v′(x) = ln x (B-ipp, face « intégrer ln ») · ✗ u(x) = x² ln x et v′(x) = 1 (I-ipp, face « le produit entier comme u »). Indices : « v′ = ln x demande une primitive de ln x. Ta table en a-t-elle une ? Et que devient ln x quand on le dérive ? » ; « Avec v′ = 1, il reste à intégrer x × (x² ln x)′. Est-ce plus simple ? » |

### Partie 4 · Enchaîner (scène `aire`, jeu `x2ex`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `chaine` · Q (`sexp 1.3.1`, `sm 1.4.1`) · figure-clé | « Enchaîner » ; « ∫₀¹ x² eˣ dx » / « u(x) = x², v′(x) = eˣ » ; l'étage du dessous (x² eˣ) hachuré, la courbe de (x² eˣ)′ au-dessus, la bande non hachurée, aucune valeur. | la bande hachurée, « ∫₀¹ 2x eˣ dx » ; `apres.tex` : [x² eˣ]₀¹ = e | « La première ligne ? » ✓ [x² eˣ]₀¹ − ∫₀¹ 2x eˣ dx · ✗ [x² eˣ]₀¹ + ∫₀¹ 2x eˣ dx (I-ipp, face « signe ») · ✗ [2x eˣ]₀¹ − ∫₀¹ 2eˣ dx (+4). Les deux leurres concluent faux (e + 2 et 2, §9.1). Indices : « La formule : le crochet moins, ou plus, l'intégrale qui reste ? » ; « Dans le crochet : u × v, ou u′ × v ? » |
| 11 `chaine-fin` · Q · figure-clé | les lignes : = e − ∫₀¹ 2x eˣ dx. Texte : « Cette intégrale-là, tu l'as presque. » | `seq` : la bande se coupe en deux copies de l'étage du dessous de `dessous`, « 1 » chacune ; `apres.tex` : = e − 2 × 1 = e − 2 ≈ 0,72 ; `apres` : « Contrôle par l'ordre : sur [0 ; 1], x² ≤ x, donc x² eˣ ≤ x eˣ, et e − 2 ≤ 1. » `fort` : « Deux intégrations de suite : la seconde est souvent déjà faite. » | « ∫₀¹ x² eˣ dx = ? » ✓ e − 2 · ✗ e − 1 (I-lin, face « coefficient ») · ✗ 2 − e (+5). Indices : « ∫₀¹ 2x eˣ dx = 2 × ∫₀¹ x eˣ dx. As-tu gardé le 2 ? » ; « x² eˣ ≥ 0 sur [0 ; 1] : son intégrale peut-elle être négative ? » |

### Partie 5 · Retour à l'énigme (scène `miroir`, jeu `ln`, b = e)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `retour-ln` · D, ligne 1 choisie (`sexp 1.3.1`, `sm 1.4.1`) | « Retour à l'énigme » ; « ∫₁^e ln x dx » / « par parties » ; la région sous ln seule, sans valeur, ni miroir ni rectangle. Texte (selon `ln-pari`) : « Deux questions restaient : pourquoi ce partage ? et sans miroir ? » puis (triangle) « Tu avais parié sur le triangle sous la corde : la courbe passe au-dessus. Voici le calcul. » ; (carré) « Tu avais parié sur 1 : voici pourquoi. » ; (rectangle) « Tu avais parié sur le rectangle de hauteur 1 : la courbe reste dessous. Voici le calcul. » ; puis « ln x tout seul : qui sera u, qui sera v′ ? » | `deriv` : (1) ∫₁^e ln x dx = [x ln x]₁^e − ∫₁^e x · (1/x) dx · r « u′(x) = 1/x, v(x) = x » ; (2) = (e ln e − 1 × ln 1) − ∫₁^e 1 dx · r « ln e = 1, ln 1 = 0 » ; (3) = e − (e − 1) = 1 | (posée avant les lignes) « Le choix ? » ✓ u(x) = ln x et v′(x) = 1 · ✗ u(x) = 1 et v′(x) = ln x (+6) · ✗ u(x) = x et v′(x) = (ln x)/x (B-ipp : v = (ln x)²/2, il reste (ln x)²). Indices : « v′ = ln x demande une primitive de ln x : c'est ce que tu cherches. » ; « Avec v(x) = (ln x)²/2, l'intégrale qui reste contient (ln x)². Est-ce plus simple ? » |
| 13 `retour-rectangle` · Q | la figure de l'énigme revient sans étiquette : le rectangle [0 ; e] × [0 ; 1] en trait, la région sous ln, la région miroir. Texte : « Le crochet vaut e ; l'intégrale qui reste vaut e − 1. » | les étiquettes « [x ln x]₁^e = e » sur le rectangle, « ∫₁^e x · (1/x) dx = e − 1 » sur le miroir, « 1 » sous ln ; `apres` : « La formule n'a pas besoin du miroir : elle a calculé ∫₀¹ x eˣ dx, dont tu ne sais pas retourner la courbe. » `fort` : « Intégrer par parties : le rectangle, moins l'autre région. » | « Sur la figure, ∫₁^e x · (1/x) dx mesure… » ✓ la région entre la courbe et l'axe des ordonnées · ✗ la région entre la courbe et l'axe des abscisses (+7, face « ∫u′v pris pour ∫uv′ ») · ✗ le rectangle de côtés e et 1 (+7, face « ∫u′v pris pour le crochet »). Indices : « La région sous ln, c'est ce qu'on cherche, l'aire 1. Laquelle vaut e − 1 ? » ; « Le rectangle vaut e, le crochet. Qu'en retranche-t-on ? » |

### Partie 6 · Encadrer (scène `aire`, jeu `enc` ; le rappel sur `xex`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `encadrer-pari` · P · figure-clé (`sexp 1.3.2`, `sm 1.4.4`) | « Encadrer » ; « f(x) = 1/(1 + x²) » / « sur [0 ; 2] » ; la courbe, sa région hachurée sans valeur. Texte : « En PC et SVT, aucune formule ne donne de primitive de f. Sur [0 ; 2], f décroît de f(0) = 1 à f(2) = 1/5. » | `reveal` : le rectangle de hauteur 1/5 sur [0 ; 2], sous la courbe ; celui de hauteur 1, qui la contient ; aucune aire écrite. `apres.tex` : m ≤ f(x) ≤ M sur [a ; b], a ≤ b ⇒ m(b − a) ≤ ∫ₐᵇ f(x) dx ≤ M(b − a) ; `apres` : « C'est l'ordre appliqué aux constantes m et M : ∫ₐᵇ m dx = m(b − a). On l'appelle l'[[inegalite-moyenne\|inégalité de la moyenne]]. En SM, arctan donne une primitive : K = arctan 2. » | « Sans primitive, K = ∫₀² f(x) dx… » « ne s'encadre pas non plus » · « vaut 6/5, le trapèze sous la corde » · « se coince entre deux rectangles ». Retours : « Pari noté. Regarde. » (les trois) ; après le `reveal`, selon le pari : (ne s'encadre pas) « Pas de valeur exacte ici, mais deux rectangles qui la coincent. » ; (6/5) « Ce serait l'aire sous la corde ; en 1, la courbe passe dessous : 1/2 contre 3/5. » Leurre principal : « ne s'encadre pas » (+1) ; « 6/5 » (I-naif, face « trapèze ») |
| 15 `moyenne-ineg` · Q (`sexp 1.3.2`, `sm 1.4.4`) · figure-clé | les deux rectangles, cotes « 1/5 », « 1 », « 2 », aucune aire. | les aires « 2/5 » et « 2 » ; `apres` : « K ≈ 1,107 (calcul de la leçon) : entre 2/5 et 2. » | « L'inégalité de la moyenne donne… » ✓ 2/5 ≤ K ≤ 2 : f est entre 1/5 et 1, sur une longueur 2 · ✗ 1/5 ≤ K ≤ 1 : f est entre 1/5 et 1 (I-moyL, face « sans longueur ») · ✗ 0 ≤ K ≤ 4 : x est entre 0 et 2, sur une longueur 2 (I-moyL, face « bornes de x au lieu des valeurs de f »). Longueurs ≈ 52 / 39 / 50. Indices : « ∫₀² 1 dx vaut-il 1 ? » ; « m et M encadrent f(x), ou x ? » |
| 16 `rappel` · V (pause, A8) · jeu `xex` | texte : « Mi-parcours : c'est le bon moment pour une pause, puis un rappel. » La figure de la partie 2, sans étiquette. La question porte sur la partie 3. | `apres` : « Le crochet moins l'intégrale qui reste ; et v est une primitive de v′ : (−e^{−x})′ = e^{−x}. » (aucune valeur finale : §10 point 14) | « Avec u(x) = x et v′(x) = e^{−x}, ∫₀¹ x e^{−x} dx = … » ✓ [−x e^{−x}]₀¹ − ∫₀¹ (−e^{−x}) dx · ✗ [−x e^{−x}]₀¹ + ∫₀¹ (−e^{−x}) dx (I-ipp, face « signe ») · ✗ [x e^{−x}]₀¹ − ∫₀¹ e^{−x} dx (I-fac : la primitive de e^{−x} prise égale à e^{−x}) |

### Partie 7 · Faire tourner (scène `aire`, jeux `racine`, `arche`, `lnr`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `coupe-pari` · P (`sexp 1.3.4`, `sm 1.4.3`) | « Faire tourner » ; « La région tourne » / « f(x) = √x sur [0 ; 4] » ; la courbe, sa région hachurée ; la courbe y = −√x en tirets, légende « le contour du solide, vu de côté » ; le segment vertical de (2,25 ; 0) à (2,25 ; 1,5). Texte : « La région tourne d'un tour complet autour de l'axe des abscisses : elle engendre un solide. Coupe-le en x, perpendiculairement à l'axe. » | `reveal` : le segment tourne ; ses points décrivent des cercles ; l'ellipse se remplit du centre au bord (`ell` 0 → 1) ; le médaillon : le disque de face, cote « rayon f(x) » | « La coupe est… » « un disque plein, de rayon f(x) » · « un cercle de rayon f(x), sans intérieur » · « un segment, de longueur f(x) ». Retours : « Pari noté. Regarde le segment tourner. » (les trois) ; après le `reveal` : (cercle) « Seul le bout du segment décrit le cercle de rayon f(x) ; ses autres points décrivent des cercles plus petits, qui remplissent le disque. » ; (segment) « Le segment tourne avec la région : il balaie une surface. » Leurre principal : cercle (V-circ) ; segment (+9) |
| 18 `tranche` · Q (`sexp 1.3.4`, `sm 1.4.3`) | le disque de biais et de face, « rayon f(x) ». | `apres` : « Doubler f quadruple la tranche. » | « L'aire de la tranche ? » ✓ π f(x)² · ✗ 2π f(x) (V-circ) · ✗ π f(x) (V-carre). Indices : « 2πr est la longueur du cercle. L'aire du disque ? » ; « L'aire d'un disque de rayon r : πr ou πr² ? » |
| 19 `volume-nom` · sans action | la figure de `tranche`. Texte : on accumule les tranches de a à b (admis) : le [[solide-revolution\|solide de révolution]] a pour volume V = π ∫ₐᵇ f(x)² dx, en [[unite-volume\|unités de volume]] (u.v.) : le cube construit sur l'unité. Dans un repère orthonormé, f continue sur [a ; b]. | `seq` : la tranche glisse de x = 0 à x = 4, en laissant des traces pâles (aucun nombre, aucune somme). `tex` : V = π ∫ₐᵇ f(x)² dx. `fort` : « Le volume : π fois l'intégrale de f². » | |
| 20 `haytham` · P · histoire · tag `vers 1000` · jeu `arche` | entièrement rédigée au §5.3 | | |
| 21 `volume-calc` · Q (`sexp 1.3.4`, `sm 1.4.3`) · jeu `racine` | « Un calcul » / « f(x) = √x sur [0 ; 4] » ; la région et son contour. | `apres.tex` : V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = π [x²/2]₀⁴ = 8π u.v. ; `apres` : « Le carré fait disparaître la racine. » | « V = ? » ✓ 8π u.v. · ✗ 16π/3 u.v. (V-carre) · ✗ 8 u.v. (V-pi). Indices : « (√x)² = ? » ; « La tranche a pour aire π f(x)² : où est passé π ? » |
| 22 `cm3` · Q (`sexp 1.3.4`, `sm 1.4.3`) | « En cm³ » / « repère orthonormé, unité 2 cm » ; un carré coté 2 cm × 2 cm (la face du cube), aucune valeur de volume. | `apres` : « 1 u.v. = 2 × 2 × 2 = 8 cm³. Avec « unité : 1 cm », 1 u.v. = 1 cm³. On convertit à la fin. » | « 8π u.v. vaut… » ✓ 64π cm³ · ✗ 32π cm³ (V-unit, face « k² ») · ✗ 16π cm³ (V-unit, face « k »). Indices : « Une u.a. vaut 2 × 2 cm². Une u.v. est un cube : combien de cm³ ? » (les deux) |
| 23 `volume-ln` · V · jeu `lnr` | « Avec ln » / « f(x) = √(ln x) sur [1 ; e] ». | `apres` : « f(x)² = ln x : la région de l'énigme. V = π × 1 = π u.v. » | ✓ π u.v. · ✗ πe u.v. (+10) · ✗ π/2 u.v. (+11) |

### Partie 8 · Au bac (§7 ; scène `aire`, jeux `bac21`, `bac22` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `bac` · Q (`sexp 1.3.1`, `sm 1.4.1`) | « Au bac » ; scène : titre « Bac 2021, session normale », sous-titre « Problème, question 5-a », la région sous y = x ln x sur [1 ; e] ; panneau : la question citée (§7.1). | `apres` : « On dérive ln, on primitive x. » | « Premier geste ? » ✓ poser u(x) = ln x et v′(x) = x · ✗ poser u(x) = x et v′(x) = ln x (B-ipp) · ✗ primitiver x, puis ln x, et multiplier (I-lin, face « produit »). Indices : « v′ = ln x : as-tu une primitive de ln x dans ta table ? » ; « La dérivée d'un produit est-elle le produit des dérivées ? Et sa primitive ? » |
| 25 `bac-calc` · D commenté, ligne 3 choisie | les lignes 1 et 2 du §7.1, chacune avec sa « pensée d'expert » ; barème 0,5 cité | lignes 4 et 5 ; « ≈ 2,10 » dans la région ; `apres` (renvoi, 5-b) : « En déduire ∫₁^e f(x) dx, avec f(x) = 2x ln x − 2x : 2 × (1 + e²)/4 − 2 ∫₁^e x dx = (3 − e²)/2, par linéarité. » | « La ligne 3 ? » ✓ = e²/2 − [x²/4]₁^e · ✗ = e²/2 − 1/2 − [x²/4]₁^e (S-calc : ln 1 lu 1) · ✗ = e²/2 + [x²/4]₁^e (I-ipp, face « signe »). Indices : « Que vaut ln 1 ? » ; « La formule : le crochet moins l'intégrale qui reste. » |
| 26 `bac-2` · Q (`sexp 1.3.1`, `sm 1.4.1`) | titre « Bac 2022, session normale », sous-titre « Exercice 4, question 1-b » ; panneau : h, 1-a et 1-b cités, l'encadré (§7.2) ; la ligne 1 écrite ; la région sous (x + 1)² eˣ sur [−1 ; 0], sans valeur. | `apres` : « u′(x) = 2(x + 1) : le 2 suit dans l'intégrale. » | « La ligne 2 ? » ✓ J = [(x + 1)² eˣ]_{−1}^0 − ∫_{−1}^0 2(x + 1)eˣ dx · ✗ J = [(x + 1)² eˣ]_{−1}^0 − ∫_{−1}^0 (x + 1)eˣ dx (I-lin, face « coefficient ») · ✗ J = [(x + 1)² eˣ]_{−1}^0 + ∫_{−1}^0 2(x + 1)eˣ dx (I-ipp, face « signe »). Les deux leurres concluent faux (B3, §9.1). Indices : « Dérive (x + 1)² : que devient le 2 ? » ; « Le crochet moins, ou plus, l'intégrale qui reste ? » |
| 27 `bac-2-calc` · Q | les lignes 1 et 2 écrites. | `apres` : la ligne 3 | « La ligne 3 ? » ✓ [(x + 1)² eˣ]_{−1}^0 = 1 × e⁰ − 0 × e^{−1} = 1 · ✗ … = 1 × e⁰ − 1 × e^{−1} = 1 − e^{−1} (S-calc : (−1 + 1)² lu 1) · ✗ … = 0 × e^{−1} − 1 × e⁰ = −1 (I-cb, face « F(a) − F(b) »). Indices : « (−1 + 1)² = ? » ; « Quelle borne vient en premier ? » |
| 28 `bac-2-fin` · Q | les lignes 1 à 3 ; l'encadré rappelle I = 1/e (1-a). | la ligne 5, J = 1 − 2/e ≈ 0,26 ; la région, « ≈ 0,26 » ; barème « 1-b : 0,75 » cité | « La ligne 4 ? » ✓ ∫_{−1}^0 2(x + 1)eˣ dx = 2I = 2/e · ✗ ∫_{−1}^0 2(x + 1)eˣ dx = I = 1/e (I-lin, face « coefficient ») · ✗ ∫_{−1}^0 2(x + 1)eˣ dx = 2[(x + 1)eˣ]_{−1}^0 = 2 (I-pd : h évaluée au lieu de sa primitive). Indices : « 2(x + 1)eˣ = 2h(x). Que vaut ∫ 2h ? » ; « Le crochet porte-t-il sur h, ou sur une primitive de h ? Relis 1-a. » |

### Partie 9 · Programme SM (scène `aire`, jeu `x2ln` puis aucun dessin)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 29 `sm-double` · D, ligne 2 choisie (`sm 1.4.1`) | « Programme SM » ; « Deux fois par parties » / « ∫₁^e x (ln x)² dx ». Texte : « Programme SM. Utile pour tous : en PC et SVT, la seconde intégrale est en général donnée par une question précédente. » ; bouton « Passer à la suite → » ; « u(x) = (ln x)², v′(x) = x. » La ligne 1 écrite : u′(x) = 2(ln x)/x, v(x) = x²/2. | lignes 3 et 4 : = e²/2 − (1 + e²)/4 (la seconde intégration est celle du bac 2021) = (e² − 1)/4 | « La ligne 2 ? » ✓ = [(x²/2)(ln x)²]₁^e − ∫₁^e x ln x dx · ✗ = [(x²/2)(ln x)²]₁^e − ∫₁^e 2x ln x dx (+14) · ✗ = [(x²/2)(ln x)²]₁^e + ∫₁^e x ln x dx (I-ipp, face « signe »). Les leurres concluent −1/2 et (3e² + 1)/4 (§9.1). Indices : « (2 ln x / x) × (x²/2) : simplifie. » ; « Le crochet moins, ou plus ? » |
| 30 `sm-inegalite` · Q (`sm 1.4.4` ; la positivité, `sexp 1.3.2` [DÉDUIT]) | « Une inégalité » / « Bac 2019, sciences mathématiques, exercice 4, I 5 » ; panneau : la définition de f, 5-a et 5-b cités (§7.3), l'encadré : « 5-a et l'égalité de 5-b sont supposées traitées ; 2-c a donné 3/2 < α < 2. » | `apres` : « Une intégrale d'une fonction négative, bornes dans l'ordre, est négative : c'est la positivité. » | « La ligne qui donne α ≤ √3 ? » ✓ f ≤ 0 sur [0, α] et 0 < α, donc ∫₀^α f(x) dx ≤ 0 : α² − 3 ≤ 0 · ✗ ∫₀^α f(x) dx est une aire, donc positive : α² − 3 ≥ 0 (I-sig) · ✗ f(α) = 0, donc ∫₀^α f(x) dx = 0 : α² − 3 = 0 (+13). Indices : « f ≤ 0 sur [0, α] : quel est le signe de son intégrale ? » ; « f(α) = 0 dit la valeur de f en un point. L'intégrale porte sur tout [0, α]. » |

### Partie 10 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 31 `q1` · V · copie fautive | « Une copie : “∫₀¹ x eˣ dx = [x eˣ]₀¹ + ∫₀¹ eˣ dx = e + e − 1 = 2e − 1.” Son erreur ? » | | ✓ la formule retranche l'intégrale qui reste : e − (e − 1) = 1 · ✗ aucune : on ajoute les deux morceaux (I-ipp, face « signe ») · ✗ il fallait u(x) = eˣ et v′(x) = x (B-ipp) |
| 32 `q2` · V · copie fautive | « Une copie : “f(x) = x + 1 sur [0 ; 1]. V = π (∫₀¹ (x + 1) dx)² = π × (3/2)² = 9π/4 u.v.” Son erreur ? » | `apres` : « V = π ∫₀¹ (x + 1)² dx = π [(x + 1)³/3]₀¹ = 7π/3 u.v. » | ✓ le carré porte sur f(x), avant d'intégrer : V = 7π/3 u.v. · ✗ aucune : on intègre, puis on élève au carré (V-place) · ✗ il manque un facteur 2 : un tour complet vaut 2π (V-circ) |
| 33 `q3` · V · copie fautive (`sexp 1.3.2`, `sm 1.4.4`) | « Une copie : “Sur [1 ; 3], 1/3 ≤ 1/x ≤ 1, donc 1/3 ≤ ∫₁³ (1/x) dx ≤ 1.” Son erreur ? » | `apres` : « ∫₁³ (1/x) dx = ln 3 ≈ 1,10 : plus que 1. » | ✓ il faut multiplier par la longueur 2 : 2/3 ≤ ∫₁³ (1/x) dx ≤ 2 · ✗ aucune : l'intégrale est entre le minimum et le maximum de f (I-moyL) · ✗ il fallait 1 ≤ ∫₁³ (1/x) dx ≤ 3, les bornes de l'intervalle (I-moyL, face « bornes de x ») |
| 34 `fin` · `end` | six lignes : intégrer par parties, c'est le crochet [uv] moins ∫u′v ; on dérive ce que la dérivée simplifie (polynôme, ln), on primitive l'exponentielle ; la seconde intégrale est souvent déjà connue ; sans primitive, on encadre : m(b − a) ≤ ∫ ≤ M(b − a) ; la tranche est un disque : V = π ∫ f², en u.v., puis k³ cm³ ; (SM) deux intégrations de suite. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `ln-pari` · pari de prédiction, énigme (étape 2)

- **Partie** : L'énigme. **Scène** `miroir`, `set: { lnc: 1, expc: 0, diag: 0, b: E, reg: 1, mir: 0, refl: 0,
  rect: 0, lect: 0 }`. Titre « Sous la courbe de ln » ; sous-titre « de 1 à e ». Repère x ∈ [−0,3 ; 3,2],
  y ∈ [−0,6 ; 3,0] (la région pliée monte jusqu'à y = e), gradué ; les points (1 ; 0) et (e ; 1) ; la région
  sous ln sur [1 ; e] hachurée ; **aucune valeur, ni exp, ni droite y = x**. Avant : `sav-test` (dont la
  dernière ligne rappelle la symétrie de ln et exp).
- **Texte** : « Tu sais calculer une aire quand tu as une primitive. Ta table n'en donne aucune pour ln. »
- **Question** (`BET`) : « Son aire est celle… » Trois options de même forme (une figure simple, son aire) :
  1. « du triangle sous la corde : (e − 1)/2 ≈ 0,86 »
  2. « du carré unité : 1 × 1 = 1 »
  3. « du rectangle de hauteur 1 : e − 1 ≈ 1,72 »
  Retours : « Pari noté. Regarde de l'autre côté de la courbe. » (les trois). Longueurs 41 / 28 / 40 : la
  bonne n'est pas la plus longue. B1 : la courbe de ln passe au-dessus de sa corde et sous la hauteur 1 ;
  l'aire est donc entre 0,86 et 1,72, et deux options au moins se défendent.
- **Révélation** : `mir` 0 → 1 : la région entre l'axe des ordonnées et la courbe, pour y de 0 à 1, hachurée
  dans une seconde classe ; `diag` 0 → 1 : la droite y = x ; `refl` 0 → 1 en 1 600 ms : la courbe et la région
  miroir se plient sur la courbe de exp et la région sous exp de 0 à 1, étiquette « [eˣ]₀¹ = e − 1 » ;
  `refl` 1 → 0 : elles reviennent, l'étiquette « e − 1 » reste sur le miroir ; `rect` 0 → 1 : le rectangle
  [0 ; e] × [0 ; 1], « e × 1 = e » ; `lect` : dans la région sous ln, « e − (e − 1) = 1 ».
- **Après** (`html`) : « Le rectangle vaut e. La région miroir vaut e − 1 : c'est l'aire sous exp de 0 à 1,
  pliée. La région sous ln est le reste : 1. »
- **Conceptions** : (1) **I-naif**, face « corde », leurre principal (la courbe lue comme sa corde) ;
  (3) I-naif, face « rectangle à la hauteur maximale ». Le pari revient à `retour-ln` (texte) et à
  `retour-rectangle`.

### 5.2 `empiler` · pari de prédiction, figure-clé (étape 5)

- **Partie** : Défaire un produit. **Scène** `aire`, `set: { f: 'xex', top: 1, reg: 1, band: 1, mv: 0,
  lab: 1, ex: 0 }`. Titre « Deux étages » ; sous-titre « y = x eˣ et y = (x eˣ)′ ». Repère x ∈ [−0,2 ; 1,4],
  y ∈ [−0,4 ; 5,8], gradué ; l'étage du dessous (sous x eˣ) dans une classe, la bande (entre x eˣ et
  (x + 1)eˣ) dans une autre, l'étiquette « e » sur le tout (laissée par `dessus`) ; **la courbe de eˣ n'est
  pas tracée**.
- **Texte** : « (x eˣ)′ = eˣ + x eˣ. » « En chaque x, la bande entre les deux courbes a pour hauteur eˣ. »
- **Question** (`BET`) : « L'aire de la bande… » Trois options de même forme (une valeur, sa raison) :
  1. « vaut 1 : un rectangle de hauteur e⁰ »
  2. « vaut e : un rectangle de hauteur e¹ »
  3. « vaut e − 1 : l'aire sous eˣ »
  Retours : « Pari noté. Regarde la bande descendre. » (les trois). Longueurs 34 / 34 / 29.
- **Révélation** : `mv` 0 → 1 en 1 800 ms : chaque colonne de la bande descend de la hauteur de x eˣ en ce x ;
  la bande se pose sur l'axe, et la courbe de eˣ se trace sous elle au moment où elle arrive ; étiquette
  « ∫₀¹ eˣ dx = e − 1 » ; `mv` 1 → 0 : la bande remonte et garde « e − 1 ».
- **Après** (`html`) : « Même hauteur en chaque x, même aire : la bande vaut l'aire sous eˣ, e − 1. Le tout
  vaut e. Il reste l'étage du dessous. » Selon le pari : (1 ou e) « La bande n'a pas une hauteur fixe : elle
  monte de 1 à e, comme eˣ. »
- **Conceptions** : (1) **I-naif**, face « rectangle », leurre principal ; (2) I-naif, et « e » est la valeur
  du tout, affichée : un élève qui la choisit prend la bande pour la région entière (leurre qui reprend une
  donnée affichée, parce que c'est l'erreur affrontée). Le pari revient à `dessous` et à `ipp-nom`.

### 5.3 `haytham` · pari de prédiction, histoire (étape 20)

- **Partie** : Faire tourner. **Scène** `aire`, `set: { f: 'arche', reg: 1, mirror: 1, rect: 1, cyl: 0,
  lect: 0 }`. Titre « Vers l'an 1000 : Ibn al-Haytham » ; sous-titre « l'arche y = 1 − x² tourne ». Repère
  x ∈ [−1,4 ; 1,4], y ∈ [−1,3 ; 1,3] ; l'arche, son contour symétrique en tirets, le rectangle [−1 ; 1] × [0 ; 1]
  en pointillés autour de l'arche ; aucune valeur. Avant : `volume-nom` (la formule).
- **Angle** : `tranche` a fait trouver π f(x)² ; `haytham` fait prédire ce qu'un mathématicien a mesuré, sur
  un solide où l'oubli du carré donnerait un autre nombre (B8).
- **Texte** : « Vers l'an 1000, Ibn al-Haytham fait tourner une arche de parabole autour de sa base. » « L'arche
  occupe les 2/3 de son rectangle : ∫₋₁¹ (1 − x²) dx = 4/3, et le rectangle vaut 2. »
- **Question** (`BET`) : « Le solide, comparé au cylindre qui l'enveloppe, en occupe… » Trois options de même
  forme :
  1. « les 2/3, comme l'arche dans son rectangle »
  2. « plus des 2/3 du cylindre »
  3. « moins des 2/3 du cylindre »
  Retours : « Pari noté. Calcule avec lui. » (les trois). Longueurs 40 / 28 / 29. B1 : depuis `tranche`, une
  tranche deux fois plus étroite est quatre fois plus petite ; les bouts de l'arche, bas, comptent donc moins
  dans le solide que dans l'arche.
- **Révélation** : `cyl` 0 → 1 : le cylindre en coupe, rectangle [−1 ; 1] × [−1 ; 1], « π × 1² × 2 = 2π » ;
  `lect` : `tex` en trois rangées : V = π ∫₋₁¹ (1 − x²)² dx = π (2 − 4/3 + 2/5) = 16π/15 ; 16π/15 ÷ 2π = 8/15 ;
  8/15 < 10/15 = 2/3.
- **Après** (`html`) : « Ibn al-Haytham trouve 8/15 du cylindre. Près des bouts, les tranches sont petites, et
  le carré les rend plus petites encore. Sans le carré, on retrouverait 2/3. » `fort` : « Le rayon compte au
  carré : un volume ne suit pas l'aire. »
- **Conceptions** : (1) **V-carre**, leurre principal (π ∫ f ÷ 2π = 2/3, exactement le rapport des aires) ;
  (2) +12. Le pari revient à `volume-calc` (16π/3) et à `q2`.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/calcul-integral/items.yaml` (I-, V-, préfixe `mc.math.maths_calcul_integral.`) ; bible
A9 (B-) ; ajoutées ici (+) ; erreurs de calcul (S-). **Cette table est la liste « conception → étape » à rendre
avec la leçon.** Les ids à plusieurs faces portent une « face » nommée.

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| B-ipp | intégration par parties mal choisie : dériver l'exponentielle et intégrer le polynôme ; intégrer ln | bible A9 (« IPP mal choisie ») ; items `ipp-mauvais-choix-ou-signe` (l. 67, « dérive le facteur qui ne se simplifie pas ») | `choix-pari` (pari, principal), `choix-ln`, `retour-ln`, `bac`, `q1` ; gabarits 1, 2 |
| I-ipp | même id : faces « signe » (un + à la place du −), « le produit entier comme u », « l'IPP ne s'applique pas à un seul terme » | items `ipp-mauvais-choix-ou-signe` | signe : `dessous`, `chaine`, `rappel`, `bac-calc`, `bac-2`, `sm-double`, `q1` ; produit entier : `choix-ln` ; un seul terme : gabarit 1 seulement (ln x seul ; `retour-ln` pose le choix sans proposer « impossible », qui n'aurait pas la forme des deux autres options) ; gabarits 1 à 4 |
| I-moyL | inégalité de la moyenne : longueur oubliée ; bornes de l'intervalle au lieu des valeurs de f | items `inegalite-moyenne-sans-longueur` (l. 87) | `moyenne-ineg` (les deux faces), `q3` ; gabarit 5 |
| V-carre | le rayon n'est pas élevé au carré | items `volume-oubli-du-carre` (l. 134) | `haytham` (pari, principal), `tranche`, `volume-calc` ; gabarits 7, 8 |
| V-circ | la circonférence prise pour le disque ; « un tour complet = × 2π » | items `volume-circonference-vs-disque` (l. 146) | `coupe-pari` (pari, principal), `tranche`, `q2` ; gabarit 7 |
| V-pi | l'intégrale rendue sans π | items `volume-integrale-sans-pi` (l. 159) | `volume-calc` ; gabarit 7 |
| V-place | le carré posé sur l'intégrale | items `volume-carre-mal-place` (l. 171) | `q2` ; gabarit 7 |
| V-unit | u.v. → cm³ avec k² ou k au lieu de k³ | items `conversion-unites-volume` (l. 182) | `cm3` (les deux faces) ; gabarit 7(b) |
| I-lin | linéarité mal appliquée : faces « produit » (primitiver chaque facteur) et « coefficient » (le 2 perdu) | items `linearite-abusive` (l. 35) | produit : `dessous`, `bac` ; coefficient : `chaine-fin`, `bac-2`, `bac-2-fin` ; gabarits 2, 3 |
| I-naif | l'aire sous une courbe estimée par une figure simple | items `aire-naive-geometrique` (l. 111) | corde : `ln-pari` (pari, principal) ; rectangle : `ln-pari`, `dessus`, `empiler` (pari, principal) ; trapèze : `encadrer-pari` |
| I-pd | primitive et dérivée confondues (la fonction évaluée au lieu de sa primitive) | items `primitive-vs-derivee` (l. 13) | `bac-2-fin` ; gabarit 3 |
| I-cb | évaluation aux bornes : F(a) − F(b) | items `constante-et-bornes` (l. 24) | `dessus`, `bac-2-calc` ; gabarit 2 |
| I-sig | « une intégrale est une aire, donc positive » | bible A9 ; items `integrale-signee-vs-aire` (l. 56) | `sm-inegalite` ; gabarit 6 |
| I-fac | facteur constant non ajusté (primitive de e^{kx} prise égale à e^{kx}) | items `facteur-constant-non-ajuste` (l. 266) | `rappel` ; gabarit 2 |
| I-hyp | positivité appliquée sans a ≤ b | items `hypothese-non-verifiee` (l. 100) | gabarit 6 seulement (α tiré négatif une fois sur quatre) ; `sm-inegalite` écrit « 0 < α » dans la bonne option |
| +1 | sans primitive, ni valeur ni encadrement | ajoutée | `encadrer-pari` (pari, principal) ; gabarit 5 |
| +2 | (uv)′ = u′v′ | ajoutée (relève de `derivation`) | `sav-test` |
| +3 | le résultat de la formule dépend du choix de u et v′ | ajoutée | `choix-pari` |
| +4 | u′ mis dans le crochet à la place de u | ajoutée | `chaine` |
| +5 | le mauvais morceau réutilisé (la bande e − 1 prise pour ∫₀¹ x eˣ dx) | ajoutée | `chaine-fin` |
| +6 | v′ = ce qu'on cherche à intégrer | ajoutée | `retour-ln` |
| +7 | crochet, intégrale cherchée et intégrale qui reste confondus sur la figure | ajoutée | `retour-rectangle` (deux faces) |
| +8 | x traité comme une constante en dérivant x eˣ | ajoutée (relève de `derivation`) | `sav-test` |
| +9 | la coupe d'un solide de révolution est un segment | ajoutée | `coupe-pari` |
| +10 | le crochet seul : l'intégrale qui reste oubliée | ajoutée | `volume-ln` ; gabarit 2 |
| +11 | (ln x)²/2 pris pour une primitive de ln x (la forme u′u lue sans u′) | ajoutée, voisine de items `u-puissance-n-facteur-non-ajuste` | `volume-ln` |
| +12 | tourner « grossit tout pareil » ou davantage | ajoutée | `haytham` |
| +13 | f(α) = 0, donc ∫₀^α f = 0 | ajoutée | `sm-inegalite` ; gabarit 6 |
| +14 | u′v mal simplifié (le facteur 1/2 perdu) | ajoutée | `sm-double` ; gabarit 4 |
| S-calc | ln 1 lu 1 ; (−1 + 1)² lu 1 | ajoutée | `bac-calc`, `bac-2-calc` ; gabarit 2 |

**Un leurre principal par pari** (B5) : `ln-pari` I-naif (corde) ; `empiler` I-naif (rectangle) ;
`choix-pari` B-ipp ; `encadrer-pari` +1 ; `coupe-pari` V-circ ; `haytham` V-carre.

**Toutes les conceptions que le §1.5 de `primitives` laissait à celle-ci ont leur étape** :
`ipp-mauvais-choix-ou-signe`, `inegalite-moyenne-sans-longueur`, les quatre `volume-*` et
`conversion-unites-volume`, bible A9 « IPP mal choisie ». Les quatre autres conceptions de la fiche A9
(« l'intégrale est une aire », la constante, l'aire entre deux courbes, l'unité d'aire) sont affrontées à
`primitives` ; I-sig revient ici à `sm-inegalite`.

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot depuis les fichiers cités ; rien ici ne les reformule.

### 7.1 L'exemple commenté : SExp 2021, session normale, Problème, question 5-a (0,5 point)

Statut « vérifié » (`fonction-logarithme.md` l. 59, 2026-08-06 ; l'IPP y est refaite). Texte affiché, copié de
l. 95 : « 5. a) (0,5) En utilisant une intégration par parties, montrer que $\displaystyle\int_1^e x\ln x\, dx = \dfrac{1 + e^2}{4}$ »

Seule la question 5-a est affichée, puis 5-b en renvoi (l. 96 : « b) (0,5) En déduire : $\displaystyle\int_1^e f(x)\, dx$ »,
avec f de l. 84 : « $f(0) = 0$ et $f(x) = 2x\ln x - 2x$ si $x > 0$ »). `bac` dit une fois : « ici, f est la
fonction du sujet ». Aucun encadré « admis ici » : ln 1 = 0 et ln e = 1 sont à `sav-test`.

- `bac` : le premier geste (Q, §4).
- `bac-calc` (D commenté, une ligne choisie, B3), la **pensée d'expert** avant chaque ligne :
  1. *« Un produit x × ln x, pas de primitive dans la table : par parties. Lequel dériver ? ln x, qui devient
     1/x et mangera le x. x se primitive en x²/2. »* u(x) = ln x, u′(x) = 1/x ; v′(x) = x, v(x) = x²/2 ;
     u et v dérivables sur [1, e], u′ et v′ continues · r : les hypothèses de la formule
  2. *« J'écris la formule sans rien calculer. »* ∫₁^e x ln x dx = [(x²/2) ln x]₁^e − ∫₁^e (x²/2)(1/x) dx
  3. **choisie** : *« Le crochet d'abord, borne du haut moins borne du bas. »* = e²/2 − [x²/4]₁^e · r :
     ln e = 1, ln 1 = 0 ; (x²/2)(1/x) = x/2, de primitive x²/4
  4. = e²/2 − (e²/4 − 1/4) · r : le crochet
  5. = (1 + e²)/4 · r : *« Je retrouve l'énoncé : c'est le contrôle. »*
  Barème : « question 5-a : 0,5 point (barème imprimé du sujet) ». Les leurres de la ligne 3 concluent
  (e² − 1)/4 et (3e² − 1)/4, jamais (1 + e²)/4 (B3, §9.1).

### 7.2 Le second exemple, que l'élève complète : SExp 2022, session normale, Exercice 4, question 1-b (0,75 point)

Statut « vérifié » (`calcul-integral.md` l. 13, 2026-07-12). Texte affiché, copié de l. 23, 25 et 26 :
« On considère la fonction $h$ définie sur $\mathbb{R}$ par $h(x) = (x+1)e^x$ » ;
« 1. a) (0,75) Vérifier que $x \mapsto xe^x$ est une primitive de la fonction $h$ sur $\mathbb{R}$ ; puis calculer $I = \displaystyle\int_{-1}^0 h(x)\,dx$ » ;
« b) (0,75) À l'aide d'une intégration par parties calculer $J = \displaystyle\int_{-1}^0 (x+1)^2 e^x\, dx$ ».

**Encadré « admis ici »** (hors de l'énoncé, ainsi titré) : « La question 1-a est supposée traitée : x ↦ x eˣ
est une primitive de h, et I = [x eˣ]_{−1}^0 = 0 − (−e^{−1}) = 1/e. »

Lignes : 1. u(x) = (x + 1)², u′(x) = 2(x + 1) ; v′(x) = eˣ, v(x) = eˣ (donnée) ; 2. **choisie** (`bac-2`) la
formule ; 3. **choisie** (`bac-2-calc`) le crochet, = 1 ; 4. **choisie** (`bac-2-fin`) ∫_{−1}^0 2(x + 1)eˣ dx = 2I
= 2/e ; 5. J = 1 − 2/e (donnée). L'élève choisit trois lignes. **B3, ligne par ligne** : chaque leurre conclut
faux (J = 1 − 1/e, 1 + 2/e, 1 − 3/e, −1 − 2/e, −1 ; §9.1). C'est l'**enchaînement** de la partie 4 : la seconde
intégrale est la question précédente. Barème : « 1-b : 0,75 point (barème imprimé du sujet) ».

### 7.3 Les questions telles qu'elles tombent (sujets transcrits, statut « vérifié »)

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2021 N, problème, 5-a (0,5), 5-b (0,5) | « En utilisant une intégration par parties, montrer que $\displaystyle\int_1^e x\ln x\, dx = \dfrac{1 + e^2}{4}$ » ; « En déduire : $\displaystyle\int_1^e f(x)\, dx$ » | `fonction-logarithme.md` l. 95-96 | §7.1 ; `sm-double` (sa seconde intégrale) ; gabarit 2(b) |
| SExp 2022 N, Ex. 4, 1-a (0,75), 1-b (0,75) | cités au §7.2 | `calcul-integral.md` l. 25-26 | §7.2 ; gabarit 3(a) |
| SExp 2019 N, problème, 6-a (0,5), 6-b (0,75), 6-c (0,5) | « Montrer que la fonction $H : x \mapsto x\ln x - x$ est une primitive de la fonction $h : x \mapsto \ln x$ sur $]0,+\infty[$ » ; « À l'aide d'une intégration par parties, montrer que $\displaystyle\int_1^e (\ln x)^2\, dx = e - 2$ » ; « Calculer en $cm^2$ l'aire du domaine plan limité par $(C)$ et $(\Delta)$ et les droites d'équations $x = 1$ et $x = e$ » | `fonction-logarithme.md` l. 42-44 | gabarit 3(b) (forme) ; 6-a sert déjà à `primitives` (`verifier`) |
| SExp 2023 N, problème, 6-a (0,5), 6-b (1), 6-c (0,75) | « Vérifier que la fonction $x \mapsto 2x - x\ln x$ est une primitive de la fonction $x \mapsto 1 - \ln x$ sur $[\alpha,1]$ » ; « En utilisant une intégration par parties, montrer que $\displaystyle\int_\alpha^1 (1 - \ln x)^2\, dx = 5(1 - \alpha) + \alpha(4 - \ln\alpha)\ln\alpha$ » ; 6-c, l'aire en fonction de α | `fonction-logarithme.md` l. 143-145 | gabarit 3(b) (forme, borne α) |
| SM 2019 N, Ex. 4, I 5-a (0,25), 5-b (0,75) | « Vérifier que : $(\forall x \in ]-\infty,\alpha])\ ;\ f(x) \le 0$ » ; « Montrer que : $\displaystyle\int_0^\alpha f(x)\,dx = \dfrac{2}{3}\alpha\left(\alpha^2 - 3\right)$, en déduire que : $\dfrac{3}{2} < \alpha \le \sqrt{3}$ », avec l. 23 : « $f(x) = 4x\left(e^{-x} + \dfrac{1}{2}x - 1\right)$ » | `fonction-exponentielle.md` l. 23, 36-37 | `sm-inegalite` ; gabarit 6 (forme) |
| SExp 2018 N, problème, II 6-a (0,5), 6-b (0,75), 6-c (0,75) | « A l'aide d'une intégration par parties montrer que $\displaystyle\int_{0}^{1} x e^{-x}\,dx = \dfrac{e - 2}{e}$ » (6-b) | `_incoming/maths-sexp-2018-n.md` l. 449-453 | `rappel` (forme, non cité) ; gabarit 2(a) |
| SM 2023 R, Ex. 1, III 1-b (1), 2-c (0,5) | « En utilisant une double intégration par parties, montrer que : […] » ; « Calculer, en $\text{cm}^3$, le volume du solide engendré par la rotation d'un tour complet autour de l'axe des abscisses de la portion de la courbe $(C_1)$ relative à l'intervalle $[0,1]$. (On prendra $\left\|\vec{i}\right\| = 1\ \text{cm}$) » | `_incoming/maths-sm-2023-r.md` l. 118-122 | `sm-double` (forme : x (ln x)², sans la borne variable) ; gabarits 4, 7, 8 (forme de l'énoncé de volume) |
| SM 2024 R, Ex. 2, 2 (0,25) | « Montrer que : $\displaystyle\int_0^1 \frac{1}{\left(1+x^2\right)^2}\, dx \leq 1$ » | `_incoming/maths-sm-2024-r.md` l. 132 | gabarit 5 (forme : M(b − a) avec M = 1) |
| SM 2017 N, Ex. 4, partie 2, 2-a ; SM 2022 N, Ex. 1, D-2a | intégrations par parties sur ∫ₓ¹ | `_incoming/maths-sm-2017-n.md` l. 210-212 ; `_incoming/maths-sm-2022-n.md` l. 198-200 | leçon C (borne variable) |

**Aucun énoncé de `_incoming/` n'est affiché dans les étapes** (règle du sas, comme `tvi`) : ils ne donnent que
la forme. **Ce qu'on ne trouve pas** : aucun sujet SExp transcrit ne demande un volume (recherche « volume du
solide », « rotation d'un tour » dans `docs/sujets/` : SM 2023 R seulement) ; aucun sujet SExp transcrit ne
demande d'encadrer une intégrale ; aucun sujet transcrit n'écrit « inégalité de la moyenne ». La bible (A9,
l. 504 : « Dans presque chaque problème : une aire, une intégration par parties, un encadrement ») n'est vérifiée
ici que pour l'intégration par parties (SExp 2019, 2021, 2022, 2023, 2018). Aucune phrase sur ce que « le
correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/integration-parties.js`), huit gabarits

Format de `exercices/modele.js` : réponse calculée (forme exacte p + q e^r, p + q ln r, p π, calculée et
comparée par le code), chaque leurre porte `fb` et `erreur` (id du §6), chaque question `sujet`.
**Formulations** : celles des sujets (« À l'aide d'une intégration par parties calculer … », « En utilisant une
intégration par parties, montrer que … » ; pour le volume, celle de SM 2023 R III 2-c, qui reprend les mots du
cadre `sexp 1.3.4`). **Rejet commun** : tirage rejeté si un leurre égale la réponse ou un autre leurre (10⁻⁹
près). **Saisie** : QCM partout ; les lignes à choisir comme au bac. **Niveaux** : H1, H2, H3 des cadres
(`maths-sexp.yaml` l. 23-25, `maths-sm.yaml` l. 21-23), tenus par les poids de tirage ; classement [DÉDUIT], à
relire.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `ipp-choix` | H1 | f = P(x) g(x), P ∈ {x, x + c, 2x − c}, c ∈ {1, 2, 3}, g ∈ {e^{kx} (k ∈ {−2, −1, 1, 2}), cos x, sin x, ln x} ; ou ln x seul. « Pour calculer ∫ₐᵇ f(x) dx par parties, quel choix ? » Réponse : u = P (ou ln x), v′ = g (ou P) | `sexp 1.3.1` ; `sm 1.4.1` | u = g, v′ = P (B-ipp) ; u = f, v′ = 1 (I-ipp, produit entier) ; v′ = ln x (B-ipp) ; ln x seul : « pas d'intégration par parties possible » (I-ipp, un seul terme) |
| 2 | `ipp-calcul` | H1 (a), H2 (b) | (a) ∫ₐᵇ (αx + β) e^{kx} dx, α ∈ {1, 2}, β ∈ {−2…2}, k ∈ {−1, 1, 2}, [a ; b] ∈ {[0 ; 1], [−1 ; 0], [0 ; 2]} (forme 2018 N 6-b) ; ou ∫₀^π x cos x dx, ∫₀^π x sin x dx ; (b) ∫₁^e xⁿ ln x dx, n ∈ {0, 1, 2, 3}, réponse (n e^{n+1} + 1)/(n + 1)² (forme 2021 N 5-a). Une ligne à choisir, puis la valeur | `sexp 1.3.1` ; `sm 1.4.1` | signe (I-ipp) ; e^{kx} primitivé en e^{kx} (I-fac) ; ln 1 lu 1, e⁰ lu 0 (S-calc) ; crochet seul (+10) ; F(a) − F(b) (I-cb) ; chaque facteur primitivé (I-lin). **Rejet** : \|k\| = 1 pour le leurre I-fac (il retombe juste) |
| 3 | `ipp-enchainee` | H2 | (a) h(x) = (x + c)eˣ, c ∈ {0, 1, 2}, sa primitive (x + c − 1)eˣ donnée, I = ∫ₐᵇ h ; puis J = ∫ₐᵇ (x + c)² eˣ dx = [(x + c)² eˣ]ₐᵇ − 2I (forme 2022 N 1) ; (b) H(x) = x ln x − x donnée, ∫₁^e (ln x)² dx = e − 2 ; ou ∫₁^e (1 − ln x)² dx = 2e − 5 avec x ↦ 2x − x ln x donnée (formes 2019 N 6, 2023 N 6). L'élève choisit deux lignes | `sexp 1.3.1` ; `sm 1.4.1` | 2 perdu (I-lin) ; signe (I-ipp) ; h évaluée au lieu de sa primitive (I-pd) ; crochet (S-calc) |
| 4 | `ipp-double` (`filieres: ['SM']`) | H3 | ∫₀¹ x² e^{kx} dx, k ∈ {−1, 1, 2} ; ∫₁^e x (ln x)² dx = (e² − 1)/4 (forme SM 2023 R III 1-b, bornes fixes) | `sm 1.4.1` | signe à la seconde intégration (I-ipp) ; 1/2 perdu (+14) ; arrêt après la première (+10) |
| 5 | `encadrer-moyenne` | H2 | f strictement monotone sur [a ; b], b − a ∈ {2, 3} : 1/(1 + x²), √(1 + x²), 1/x, e^{−x²}, ln(1 + x) ; « Encadrer ∫ₐᵇ f(x) dx à l'aide de l'inégalité de la moyenne » ; une fois sur quatre, la forme SM 2024 R (« Montrer que ∫ₐᵇ f(x) dx ≤ … ») | `sexp 1.3.2` [DÉDUIT] ; `sm 1.4.4` | sans longueur (I-moyL) ; bornes de x (I-moyL) ; m et M lus f(a), f(b) pour f décroissante (I-moyL, face « m, M intervertis ») ; « sans primitive, rien » (+1). **Rejet** : a = 0 pour le leurre « × b au lieu de × (b − a) » |
| 6 | `positivite-inegalite` | H2 | (a) « f ≤ 0 (ou ≥ 0) sur [0, α], ∫₀^α f(x) dx = c α (α² − p) avec c > 0, p ∈ {2, 3, 5} : en déduire une inégalité sur α » (forme SM 2019 N 5-b) ; (b) l'ordre : 0 ≤ x ≤ 1 ⇒ x² e^{kx} ≤ x e^{kx}, ∫₀¹ x e^{kx} dx donné : majorer ∫₀¹ x² e^{kx} dx | `sexp 1.3.2` [DÉDUIT] ; `sm 1.4.4` | « une aire, donc positive » (I-sig) ; f(α) = 0 ⇒ ∫ = 0 (+13) ; bornes inversées, α < 0 une fois sur quatre (I-hyp) |
| 7 | `volume` | H1 (a), H2 (b) | (a) f ∈ {√(ax + b), kx, eˣ, 1/x, √(r² − x²)} sur [a ; b] (le cône et la boule se vérifient par πr²h/3 et 4πr³/3 dans la correction) ; V en u.v. ; (b) repère orthonormé d'unité k ∈ {2, 3} cm : V en cm³ | `sexp 1.3.4` ; `sm 1.4.3` partiel | oubli du carré (V-carre) ; 2π ou circonférence (V-circ) ; sans π (V-pi) ; carré sur l'intégrale (V-place) ; k² ou k (V-unit). **Rejet** : f constante ; k = 1 en (b) |
| 8 | `volume-ipp` | H3 | f² demande une intégration par parties : √(x eˣ) sur [0 ; 1] (π), √(x e^{−x}) sur [0 ; 1] (π(1 − 2/e)), √(ln x) sur [1 ; e] (π), √(x ln x) sur [1 ; e] (π(1 + e²)/4) ; **variante SM** (`filieres: ['SM']` sur ce tirage) : √x · ln x sur [1 ; e], f² = x (ln x)², double intégration, π(e² − 1)/4 ; unité 1 ou 2 cm | `sexp 1.3.4`, `1.3.1` ; `sm 1.4.3` partiel, `1.4.1` | ceux du gabarit 7, et signe (I-ipp), crochet seul (+10) |

**Poids de tirage par filière** ([DÉDUIT], à relire) :

| Gabarit (niveau) | PC, SVT | SM |
|---|---|---|
| 1 (H1) | 20 | 15 |
| 2(a) (H1) | 20 | 15 |
| 7(a) (H1) | 10 | 10 |
| 2(b) (H2) | 10 | 10 |
| 3 (H2) | 10 | 10 |
| 5 (H2) | 5 | 10 |
| 6 (H2) | 5 | 5 |
| 7(b) (H2) | 5 | 5 |
| 4 (H3) | — | 10 |
| 8 (H3) | 15, sans la variante SM | 10, dont la variante SM une fois sur trois |
| **Total** | H1 50, H2 35, H3 15 | H1 40, H2 40, H3 20 |

Toutes les capacités déclarées sont enseignées (B7). **Renvois de `fin`** : le choix → 1 ; le calcul, le signe,
le crochet → 2 ; l'enchaînement → 3 ; (SM) la double intégration → 4 ; encadrer → 5 ; une inégalité par la
positivité → 6 ; le volume et les cm³ → 7 ; volume et intégration par parties → 8.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Constantes** : e ≈ 2,718282 ; e² ≈ 7,389056 ; e³ ≈ 20,085537 ; 1/e ≈ 0,367879 ; π ≈ 3,141593.

**Énigme** (`ln`) : triangle sous la corde de (1 ; 0) à (e ; 1) : (e − 1)/2 ≈ 0,8591 ; rectangle [1 ; e] × [0 ; 1] :
e − 1 ≈ 1,7183 ; région miroir {0 ≤ y ≤ 1, 0 ≤ x ≤ eʸ} : ∫₀¹ eʸ dy = e − 1 ; rectangle [0 ; e] × [0 ; 1] : e ;
sous ln : e − (e − 1) = 1 (et [x ln x − x]₁^e = 0 − (−1) = 1). ln est concave : au-dessus de sa corde, sous y = 1
sur [1 ; e[ ; l'aire est bien entre 0,859 et 1,718. **Curseur** : rectangle b ln b, miroir ∫₀^{ln b} eʸ dy = b − 1,
sous ln b ln b − b + 1. b = 2 : 1,3863 ; 1 ; 0,3863 (lu 1,39 ; 1 ; 0,39). b = e : e ; e − 1 ; 1. b = 3 : 3,2958 ; 2 ;
1,2958 (3,30 ; 2 ; 1,30). b = 4 : 5,5452 ; 3 ; 2,5452 (5,55 ; 3 ; 2,55). Les lectures arrondies restent
cohérentes (5,55 − 3 = 2,55).

**Figure-clé** (`xex`) : (x eˣ)′ = (x + 1)eˣ ; ∫₀¹ (x + 1)eˣ dx = [x eˣ]₀¹ = e ; leurres 2e ≈ 5,437 (hauteur en 1 :
(1 + 1)e¹) et −e. Bande : ∫₀¹ eˣ dx = e − 1 ; leurres 1 et e. Dessous : e − (e − 1) = 1 ; leurres 2e − 1 ≈ 4,437
et [(x²/2)eˣ]₀¹ = e/2 ≈ 1,359. Fenêtre : (x + 1)eˣ ≤ 2e ≈ 5,44 sur [0 ; 1] (y jusqu'à 5,8).
**`xex2`** : ((x²/2)eˣ)′ = x eˣ + (x²/2)eˣ ; [(x²/2)eˣ]₀¹ = e/2 ; ∫₀¹ (x²/2)eˣ dx = (e − 2)/2 ≈ 0,3591 ;
e/2 − (e − 2)/2 = 1.
**`x2ln`** : ∫₁^e x² ln x dx = e³/3 − (e³ − 1)/9 = (2e³ + 1)/9 ≈ 4,5746.
**`x2ex`** : (x² eˣ)′ = (x² + 2x)eˣ ; [x² eˣ]₀¹ = e ; ∫₀¹ x² eˣ dx = e − 2 × 1 = e − 2 ≈ 0,7183 ≤ 1. Leurres de
`chaine` : signe, e + 2 ≈ 4,718 ; « u′ dans le crochet », [2x eˣ]₀¹ − ∫₀¹ 2eˣ dx = 2e − 2(e − 1) = 2. Leurres de
`chaine-fin` : e − 1 ≈ 1,718 ; e − 2(e − 1) = 2 − e ≈ −0,718 < 0.
**`enc`** : f(x) = 1/(1 + x²), f′(x) = −2x/(1 + x²)² ≤ 0 sur [0 ; 2] ; f(0) = 1, f(2) = 1/5 ; rectangles 2/5 et 2 ;
K = arctan 2 ≈ 1,1071 ; trapèze (1 + 1/5)/2 × 2 = 6/5 = 1,2 ≠ K ; en 1 : f(1) = 1/2, la corde 1 − 0,8/2 = 3/5.
Leurre « 1/5 ≤ K ≤ 1 » faux (K > 1) ; leurre « 0 ≤ K ≤ 4 » vrai en conclusion, faux en démarche (§10 point 10).

**Rappel** : ∫₀¹ x e^{−x} dx, u = x, v = −e^{−x} : [−x e^{−x}]₀¹ + ∫₀¹ e^{−x} dx = −1/e + (1 − 1/e) = 1 − 2/e ≈ 0,2642
(= (e − 2)/e, SExp 2018 N 6-b). Leurres : signe, −1/e − (1 − 1/e) = −1 ; v = e^{−x}, 1/e − (1 − 1/e) = 2/e − 1 ≈
−0,264. Tous deux négatifs pour une fonction positive.

**Volume** : `racine` √x sur [0 ; 4], coupe en x = 2,25, rayon 1,5 ; V = π ∫₀⁴ x dx = 8π ≈ 25,13 ; leurres
π ∫₀⁴ √x dx = π × (2/3) × 8 = 16π/3 ≈ 16,76 ; 8 ; (gabarit) π (16/3)² = 256π/9 ≈ 89,36 ; 2π × 16/3 = 32π/3.
`cm3` : k = 2, 1 u.v. = 8 cm³ : 64π ; leurres 32π, 16π. `arche` : ∫₋₁¹ (1 − x²) dx = 2 − 2/3 = 4/3, rectangle 2,
rapport 2/3 ; (1 − x²)² = 1 − 2x² + x⁴, ∫₋₁¹ = 2 − 4/3 + 2/5 = 16/15, V = 16π/15 ≈ 3,351 ; cylindre π × 1² × 2 = 2π ;
rapport 8/15 ≈ 0,533 < 2/3 ; sans le carré : (4π/3) ÷ 2π = 2/3 (le leurre). `lnr` : π ∫₁^e ln x dx = π ; leurres
πe (crochet [x ln x]₁^e = e seul) ; π/2 ([(ln x)²/2]₁^e = 1/2).

**Bac 2021** (`bac21`) : (1 + e²)/4 ≈ 2,0973. Leurres de la ligne 3 : (e²/2 − 1/2) − (e² − 1)/4 = (e² − 1)/4 ≈ 1,5973 ;
e²/2 + (e² − 1)/4 = (3e² − 1)/4 ≈ 5,2918. 5-b : 2(1 + e²)/4 − (e² − 1) = (3 − e²)/2 ≈ −2,1945 (la vérification du
sujet, l. 59, donne aussi (3 − e²)/2).
**Bac 2022** (`bac22`) : I = [x eˣ]_{−1}^0 = 0 − (−e^{−1}) = 1/e ; [(x + 1)² eˣ]_{−1}^0 = 1 ; J = 1 − 2/e ≈ 0,2642 > 0.
Leurres : `bac-2` 1 − 1/e ≈ 0,632 et 1 + 2/e ≈ 1,736 ; `bac-2-calc` (1 − e^{−1}) − 2/e = 1 − 3/e ≈ −0,104 et
−1 − 2/e ≈ −1,736 ; `bac-2-fin` 1 − 1/e et 1 − 2 = −1 (2[(x + 1)eˣ]_{−1}^0 = 2(1 − 0) = 2). Aucun ne vaut 1 − 2/e.
**SM** : `sm-double` [(x²/2)(ln x)²]₁^e = e²/2 ≈ 3,6945 ; − (1 + e²)/4 → (e² − 1)/4 ≈ 1,5973 (égal à
G(e) − G(1) avec la primitive G de la vérification de SM 2023 R, l. 140-145 : e²/4 − 1/4) ; leurres
e²/2 − (1 + e²)/2 = −1/2 et (3e² + 1)/4 ≈ 5,7918. `sm-inegalite` : e^{−α} = 1 − α/2 (2-d) ; α ≈ 1,594
(e^{−1,59} ≈ 0,2039 contre 0,205 ; e^{−1,6} ≈ 0,2019 contre 0,2) ; √3 ≈ 1,732 ; leurres α ≥ √3 et α = √3 faux ;
l'égalité de 5-b se refait : ∫₀^α 4x e^{−x} dx = 4(1 − (α + 1)e^{−α}) = 2α² − 2α, plus ∫₀^α (2x² − 4x) dx =
2α³/3 − 2α², total (2/3)α(α² − 3).
**Bilan** : `q1` 2e − 1 contre 1. `q2` ∫₀¹ (x + 1)² dx = (8 − 1)/3 = 7/3 ; la copie (3/2)² π = 9π/4. `q3` ln 3 ≈
1,0986 > 1 ; 2/3 ≤ ln 3 ≤ 2.

**Coïncidences de valeurs, vérifiées** : 1 − 2/e est à la fois l'intégrale du rappel et J (2022) ; (e² − 1)/4 est à
la fois un leurre de `bac-calc` et le résultat de `sm-double` ; e − 1 est la bande, la région miroir et le
rectangle [1 ; e] × [0 ; 1]. Aucune bonne réponse d'une question n'est affichée par une autre étape avant elle
(§10 point 14).

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse ; aucune bonne réponse n'est écrite
avant sa question (les graduations exceptées) ; les leurres des lignes choisies concluent faux (B3 : `bac-calc`,
`bac-2`, `bac-2-calc`, `bac-2-fin`, `sm-double`, `retour-ln` où les deux mauvais choix ne mènent pas à 1 en une
ligne) ; `chaine` et `chaine-fin`, sans être des dérivations, tiennent la même règle.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `haytham` (pari, tag `vers 1000`) | **Affiché** : vers l'an 1000, Ibn al-Haytham fait tourner une parabole autour d'une droite perpendiculaire à son axe et trouve que le solide vaut 8/15 du cylindre. **Lu, non affiché** : « he applied his result to determine the volume of the solid formed by rotating the parabola x = ky² around the line x = kb², perpendicular to the axis of the parabola, and showed that this volume is 8/15 of the volume of the cylinder of radius kb² and height b » ; sa méthode revient à couper en n disques ; ses dates (965-1039) | V. J. Katz, « Ideas of Calculus in Islam and India », *Mathematics Magazine* 68 (3), 1995, p. 163-174 : p. 168 (le volume, 8/15), p. 165 (dates), p. 163 (« around the year A.D. 1000 », pour la formule des sommes) ; scan JSTOR hébergé par l'UNAM ([pdf](https://www.matem.unam.mx/~ilan/calculus_in_islam_and_india.pdf)), lu le 2026-12-12 | [V] ; notre arche y = 1 − x² autour de l'axe des abscisses est la même figure (k = b = 1, axes échangés) : 8/15 recalculé au §9.1 |
| 2. aucune (glossaire, §10 point 6) | La formule des puissances quatrièmes d'Ibn al-Haytham réapparaît chez Ibn Haydur (mort en 1413), « who lived in what is now Morocco », et chez Ibn Ghazi (1437-1514), « who also lived in Morocco » | Katz 1995, p. 168 (qui renvoie à sa référence [3]) | [V] sur Katz ; la source citée par Katz n'est pas lue |
| 3. aucune | Non utilisés : l'invention de la formule d'intégration par parties (Taylor, 1715, ou Leibniz) ; la « Méthode » d'Archimède ; Kepler et les tonneaux (bible A9, l. 548, « [À VÉRIFIER] ») | non recherchés ou non vérifiés | [L] au mieux ; rien d'affiché |

La bible (A9, l. 542-543) donne Ibn al-Haytham « [V] » avec « la somme des puissances quatrièmes » ; Katz le
confirme (p. 166-168). « En Égypte » n'est pas affiché : Katz place en Égypte son *Optique* et la formule des
sommes (p. 163, 166), pas explicitement le calcul du paraboloïde.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Ibn al-Haytham** : lu dans Katz (une source secondaire de référence), pas dans l'édition de Rashed
   (*Ibn al-Haytham and Analytical Mathematics*, Routledge) ni dans le manuscrit. L'écran n'affiche que « vers
   l'an 1000 », le geste et 8/15.
2. **Les transcriptions** : je me suis fié aux statuts « vérifié » des entrées. L'en-tête de
   `calcul-integral.md` et de `fonction-logarithme.md` dit encore « Transcriptions **non vérifiées** » (l. 3) :
   contradiction de fichier, à lever par la séance qui tient `docs/sujets/`.
3. **Les barèmes cités** (0,5 ; 0,75) sont ceux des transcriptions ; scans non relus.
4. **Les sujets de `_incoming/`** (SExp 2018 N, SM 2017 N, 2022 N, 2023 R, 2024 R) : statut « vérifié », mais pas
   sortis du sas ; aucun n'est cité à l'écran. La phrase de volume de SM 2023 R attend sa sortie (§10 point 8).
5. **Aucun sujet SExp transcrit** ne pose de volume ni d'encadrement d'intégrale : ces deux parties reposent sur
   le cadre (`sexp 1.3.4` ; `sexp 1.3.2` [DÉDUIT]) et sur des formes SM. La phrase de la bible « un
   encadrement » dans presque chaque problème (A9, l. 504) n'est pas vérifiée.
6. **« En PC et SVT, aucune formule ne donne de primitive de 1/(1 + x²) »** (`encadrer-pari`) : vrai pour la
   table et les formules de `primitives`, et arctan n'est dans aucun libellé SExp [DÉDUIT].
7. **Le §1.5 de `primitives`** annonce « les cinq `volume-*` et `conversion-unites-volume` » : `items.yaml` en a
   quatre, plus `conversion-unites-volume` (cinq en tout). Corriger le §1.5 à sa fusion.
8. **Les fiches de glossaire** `integration-parties`, `inegalite-moyenne`, `solide-revolution`, `unite-volume`
   sont à écrire ; celle d'`inegalite-moyenne` dit qu'elle se tire de l'ordre.
9. **La scène `aire`** n'existe pas encore (plan `primitives` non fusionné) ; son nom de fichier et ses
   paramètres (`mv`, zones) sont ceux de ce plan, à confirmer.
10. **390 px** : la formule en deux rangées ; les options de `retour-ln`, `bac-2` à `bac-2-fin` (intégrales avec
    bornes −1 et 0) ; le `tex` de `haytham` ; le médaillon du disque à côté du profil.
11. **Les conceptions ajoutées** (+1 à +14) : sans mesure de fréquence ; +2 et +8 relèvent de `derivation`.
12. **Les niveaux H1/H2/H3** et les poids : lecture de l'auteur.
13. **La valeur « K ≈ 1,107 »** est calculée par la leçon (pas une donnée de sujet) ; elle s'affiche après
    `moyenne-ineg`, jamais avant.
14. **Le pliage de `miroir` appliqué à une région** : `pathAt` plie une courbe ; plier un polygone par la même
    formule est une adaptation, pas un type nouveau. À regarder en six captures (la région ne doit pas se
    croiser en route).

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **La double intégration par parties.** Le cadre SExp ne l'exclut pas (l. 133) ; les sujets SExp donnent la
   seconde intégrale dans une question précédente ; seul SM 2023 R écrit « double ». **Choix par défaut** :
   l'enchaînement commun (partie 4, `bac-2`, gabarit 3) ; la double intégration d'un bout à l'autre dans la
   partie « Programme SM » (`sm-double`), montrée à tous avec « Utile pour tous », gabarit 4 en SM seulement.
   L'autre voie : `sm-double` dans la partie 4, commune, et le gabarit 4 ouvert à toutes les filières.
2. **Les suites d'intégrales** (citées dans la commande) : **choix par défaut, le §1.5 de `primitives`** :
   leçon C. Aucun sujet SExp transcrit n'en pose (§1.3). Si la relecture en trouve un, elles reviennent ici en
   partie commune.
3. **`sm-inegalite`** (SM 2019 N, la positivité pour prouver α ≤ √3) : **choix par défaut**, dans la partie SM,
   parce que l'énoncé est SM ; le geste est commun (`sexp 1.3.2` [DÉDUIT]) et le gabarit 6 le donne à toutes les
   filières. L'autre voie : l'afficher dans la partie 6, commune, marqué « Bac 2019, sciences mathématiques »
   (ADR 0052 point 3 a déjà montré un sujet SM à toutes les filières).
4. **L'énigme** : l'aire sous ln par le rectangle et le miroir, sur la scène `miroir` adaptée du pilote
   `exponentielle`. **Choix par défaut** : la garder ; elle donne l'image de la formule et son retour. L'autre
   voie : ouvrir par Ibn al-Haytham, ce qui laisserait l'intégration par parties, les deux tiers de la leçon,
   sans énigme.
5. **Le retour placé en partie 5**, dès que l'outil est complet, et non avant le bac comme dans `tvi` et
   `primitives`. **Choix par défaut** : partie 5 ; repousser le retour après le volume l'éloignerait de dix
   étapes de l'outil qu'il éclaire.
6. **Ibn Haydur et Ibn Ghazi, au Maroc** (Katz, p. 168) : **choix par défaut**, hors du fil (B4 : ils ne servent
   pas le pari), dans la fiche de glossaire d'Ibn al-Haytham, une fois la référence [3] de Katz lue. Le
   propriétaire peut préférer une ligne dans l'`apres` de `haytham`.
7. **Les hypothèses du volume** : f continue sur [a ; b], repère orthonormé, tranche de rayon |f(x)| et d'aire
   π f(x)². **Choix par défaut** : ne pas écrire « f ≥ 0 » (`spec-extension.md` B11), puisque SM 2023 R fait
   tourner une courbe négative.
8. **La phrase de volume du bac** (SM 2023 R, III 2-c) : **choix par défaut**, non affichée tant que le sujet
   n'est pas sorti du sas ; la leçon parle avec les mots du cadre ; le gabarit 7 reprend la forme.
9. **L'inégalité de la moyenne sous `sexp 1.3.2`** [DÉDUIT] : aucun libellé ni aucun sujet SExp ne la nomme.
   **Choix par défaut** : la garder (deux étapes), comme l'ordre appliqué à deux constantes, parce que `sm 1.4.4`
   la demande et que la bible la liste. L'autre voie : la réserver à la partie SM.
10. **Le leurre « 0 ≤ K ≤ 4 »** de `moyenne-ineg` a une conclusion vraie et une démarche fausse (m et M lus sur
    x). La question porte sur ce que *donne* l'inégalité. **Choix par défaut** : le garder (c'est la face nommée
    par `items.yaml` l. 91-93) ; sinon, le remplacer par « 1 ≤ K ≤ 1/5 × 2 » (m et M intervertis), moins
    plausible.
11. **Le gabarit 4** : `filieres: ['SM']`, poids 0 en PC et SVT (comme le gabarit 6 de `tvi`). À rouvrir avec le
    point 1.
12. **La scène `aire`** : copie de celle de `primitives` si sa leçon est fusionnée avant ; sinon, la même
    construction depuis `der` et `hyper`, à fusionner ensuite en une seule source. **Choix par défaut** :
    attendre la fusion de `primitives`.
13. **Le titre de la partie 9** : « Programme SM » (la commande), avec en première ligne « Utile pour tous »
    (la formule de l'ADR 0052, point 4).
14. **Les coïncidences de valeurs** (§9.1) : l'`apres` du rappel n'affiche pas 1 − 2/e, pour que `bac-2-fin` ne
    se devine pas ; les autres sont gardées. D'accord ?
15. **Le volume entre deux courbes** et l'axe des ordonnées : hors de cette leçon (le premier hors cadre
    [DÉDUIT], le second à la leçon C).
16. **Route et fichiers** : `/pilote/integration-parties`, `integration-parties-*.js`,
    `exercices/integration-parties.js`, contenu dans `content/maths/calcul-integral/`.

---

## 11. Critiques traitées

Aucune relecture extérieure encore : ce plan attend les deux critiques (pédagogie, fidélité) et la relecture
de Neon (ADR 0052, point 5). Ce que l'auteur a corrigé en se relisant, avant remise :

- *Réponses visibles avant la question* : `encadrer-pari` n'affiche plus « K ≈ 1,107 » à la révélation (il
  aurait contredit le leurre de `moyenne-ineg`) ; le rappel n'affiche plus sa valeur finale (1 − 2/e, celle de
  J) ; `dessus` ne prend plus 2e − 1 comme leurre (c'est le leurre « signe » de `dessous`).
- *B3* : le leurre « u = eˣ, v′ = x² » de `chaine` était une identité vraie (un mauvais choix, pas une ligne
  fausse) : remplacé par « u′ dans le crochet » (+4).
- *Faits* : « vers l'an 1000 » sans « en Égypte » (§9.2) ; la phrase de l'ancienne leçon sur les deux résultats
  égaux à 1 signalée (§1.3) ; les limites de `spec-extension.md` relues contre le cadre actuel (§1.3, §10
  point 7).
