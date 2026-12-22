# Relecture pédagogique — `integration-parties` (« Intégration par parties et applications »)

- **Cible** : `lecon/integration-parties` (`2cc52421`)
- **Route** : `/pilote/integration-parties` (35 étapes, 11 parties) et `/pilote/integration-parties/exercices` (8 gabarits)
- **Contrôles lancés** :
  - `pilotes-fuites-ecran.mjs --pilote integration-parties --detail` : **0 signalement** (plafond 0), 25 questions lues sur 35 étapes (78 s).
  - `pilotes-captures.mjs --pilote integration-parties --ecran 1280x800 --mauvaise` : 35/35 étapes, 176 images, 0 erreur de page.
  - `pilotes-captures.mjs --pilote integration-parties --ecran 390x844 --sans-bandes` : 35/35 étapes, 98 images, 0 erreur de page.
  - `pilotes-exercices-captures.mjs --pilote integration-parties --ecran 390x844 --tirages 2 --porte` : 16 tirages / 8 exercices, 0 défaut mesuré.
  - Audit indépendant des exercices (200 tirages par gabarit), vérification des 35 assertions `verifie()` (quadrature de Simpson) présentes dans `integration-parties-outils.js`, inspection des bandes animées (`02-ln-pari`, `05-empiler`, `18-coupe-pari`, `20-volume-nom`), et vérification verbatim des trois citations du bac dans `docs/sujets/maths/fonction-logarithme.md` (2021 N Problème 5-a), `docs/sujets/maths/calcul-integral.md` (2022 N Ex 4 1-a/b) et `docs/sujets/maths/fonction-exponentielle.md` (SM 2019 N Ex 4 I 5-a/b).
- **Relecture à l’aveugle** : aucun rapport antérieur, étalon, branche de correction ni autre fichier `neon-*.md` ouvert.

## Bloquant

Aucun.

## À corriger

1. **`page` / `encadrer-pari`** — les espaces insécables de `NNB` et de `insec()` sont remplacées par des espaces ASCII ordinaires (`0x20`), rendant la fonction inopérante sur cinq règles. Preuve : dans `web/src/components/pilote/integration-parties-moteur.js:24`, `NNB` vaut `[32]` (`" "`), et les lignes 625–629 contiennent `nbsp=0` (seul le word joiner `\u2060` de la ligne 630 est préservé) ; à l’écran, `1280/15-encadrer-pari-avant.png` coupe la ligne entre `f(0) =` et `5 à f(2) = 1`. Correction : rétablir `\u202F` dans `NNB` et `\u00A0` / `\u202F` dans les remplacements des lignes 625–629.
2. **`bac-2`, `sm-double` et `sm-inegalite`** — options masquées ou coupées sous la ligne de flottaison à 1280×800. Preuve : `1280/27-bac-2-avant.png` ne montre que l’option 1 (options 2 et 3 hors écran) ; `1280/30-sm-double-avant.png` masque l’option 3 ; `1280/31-sm-inegalite-avant.png` coupe l’option 2 à mi-ligne (`α² − 3 ≤ 0`) et masque l’option 3. Correction : resserrer l’espacement vertical du bloc `ENONCE` / `deriv` ou replier la consigne introductive pour laisser les trois options visibles sans défilement à 1280×800.
3. **`page`** — barre secondaire coupée horizontalement sur mobile 390 px. Preuve : sur les captures initiales `390/02-ln-pari-avant.png`, `390/11-chaine-fin-avant.png` et `390/31-sm-inegalite-avant.png`, les liens `Exercices`, `Où j’en suis`, `Voix`, `Mode d’emploi` sont tranchés sous la barre `bac.`. Correction : corriger la hauteur ou le décalage vertical de la barre secondaire sur petit écran dans le gabarit partagé.
4. **`dessus`** — asymétrie de format et redondance dans le troisième choix. Preuve : `1280/04-dessus-avant.png` (`integration-parties-moteur.js:155`) affiche `(1 + 2e)/2 ≈ 3,22 = (1 + 2e)/2 × 1`, seule option à donner une approximation décimale et répétant `(1 + 2e)/2` deux fois face à `e = 1 × e¹ − 0 × e⁰` et `−e = 0 × e⁰ − 1 × e¹`. Correction : réécrire ce leurre sous la même forme exacte `(1 + 2e)/2 = (1 + 2e)/2 × 1` ou `(1 + 2e)/2 = (f(0) + f(1))/2 × 1`.
5. **`exercice 5` (`encadrer-moyenne`)** — encadrement unilatéral proposé quand la question demande un encadrement double. Preuve : `exo390/ex05-t1-enonce.png` et `web/src/components/pilote/exercices/integration-parties.js:502` : pour `f(x) = √x` croissante sur `[1 ; 4]` avec `seuleHaut = false`, la question demande `m(b − a) ≤ ∫₁⁴ f(x) dx ≤ M(b − a)` mais le leurre « m et M intervertis » affiche `∫₁⁴ f(x) dx ≤ 3` (une seule borne). Correction : émettre un encadrement double faux (ou restreindre la borne simple au seul cas `seuleHaut = true`).
6. **`exercice 5` (`encadrer-moyenne`)** — leurre méta contredit par la question elle-même. Preuve : `exo390/ex05-t1-enonce.png` et `exercices/integration-parties.js:506` : l’option `"on ne peut rien dire sans calculer une primitive de f"` apparaît juste sous « Montrer que : `m(b − a) ≤ ∫₁⁴ f(x) dx ≤ M(b − a)` ». Correction : remplacer ce leurre par un encadrement chiffré issu d’une erreur de calcul fréquente (par exemple `m` et `M` additionnés au lieu de multipliés par `b − a`).
7. **`exercice 1` (`ipp-choix`, branche `lnseul`)** — biais de format et de longueur sur un leurre auto-invalidant. Preuve : `exo390/ex01-t1-enonce.png` et `exercices/integration-parties.js:160` : `"aucune intégration par parties n’est possible : ln x n’est pas un produit"` (long, textuel) contraste fortement avec `u(x) = ln x et v'(x) = 1` et `u(x) = 1 et v'(x) = ln x`, alors même que l’exercice demande « Quel choix de `u` et de `v'` simplifie le calcul ? ». Correction : remplacer ce leurre par un troisième choix de même forme, par exemple `u(x) = x et v'(x) = (ln x)/x` ou `u(x) = ln x et v'(x) = x`.
8. **`exercice 3` (`ipp-enchainee`)** — registre `erreurs` désynchronisé. Preuve : audit 200 tirages sur `exercices/integration-parties.js:278,361-362` : `"valeur de G(1) mal évaluée"` et `"valeur de G(e) mal évaluée"` sont émises mais absentes du tableau `erreurs` du gabarit. Correction : ajouter ces deux libellés dans `erreurs`.

## À discuter

1. **`sm-inegalite`** — sur `1280/31-sm-inegalite-avant.png` et `390/31-sm-inegalite-avant.png`, la scène `vide` ne montre qu’un titre sur fond blanc, et la citation verbatim du bac SM 2019 (`en déduire que : 3/2 < α ≤ √3`) indique le sens `≤` des options (`α² − 3 ≤ 0`). Ajouter une figure schématique de `f ≤ 0` sur `[0 ; α]` habillerait l’écran gauche sans modifier la citation officielle.
2. **`bac-calc`** — sur `1280/26-bac-calc-avant.png`, la première ligne de `text` est déjà défilée au-dessus du bord supérieur du panneau droit. Vérifier si le défilement initial est voulu pour exposer la question « La ligne 3 ? » sans scroll.
3. **`volume-calc`** — sur `390/22-volume-calc-avant.png`, la légende `--- le contour du solide, vu de côté` frôle la graduation `y = 2` et l’extrémité droite de la courbe à `(4 ; 2)`. Réduire légèrement la largeur ou remonter la légende de quelques unités.
4. **`retour-ln`** — l’option `"on ne peut pas : ln x n’est pas un produit"` (`integration-parties-moteur.js:273`) arrive après une étape ayant déjà calculé `∫ ln x dx = 1` et une phrase disant « Voici pourquoi ce partage marche », ce qui l’affaiblit avant même le choix.
5. **`exercices 2, 4 et 6`** — sur mobile (`exo390/ex02-t1-enonce.png`, `ex04-t1-enonce.png`), KaTeX coupe `[(x −` / `1)` dans `ipp-calcul` `a)`, et les deux options longues de `ipp-double` `a)` passent sur 2 lignes contre 1 pour le leurre plus court ; dans `positivite-inegalite` (`exo390/ex06-t1-enonce.png`), l’énoncé demande « une inégalité sur α » alors qu’un leurre conclut sur l’égalité `α² − 5 = 0`.

## Décompte

- **Bloquant** : 0
- **À corriger** : 8
- **À discuter** : 5
- **Total** : 13 constats

## Ce que je n’ai pas vérifié

- Contrôles non lancés sous Windows natif (gestion POSIX des groupes de processus ou import ESM `c:`): `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs`.
- Import Node direct de `integration-parties-outils.js` impossible sans résoudre `./derivation-outils` (les 35 `verifie()` internes ont tourné dans Chromium au chargement des pages sans lever d’exception).
- Thème sombre non capturé ; exercices non capturés à 1280×800 (seulement à 390×844 sur 2 tirages).
- Bandes animées inspectées : `02-ln-pari-revelation-bande.png`, `05-empiler-revelation-bande.png`, `18-coupe-pari-revelation-bande.png`, `20-volume-nom-entree-bande.png` (les autres bandes n’ont pas été ouvertes image par image).
