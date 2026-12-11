# Spec v3 : primitives et calcul intégral (`maths/calcul-integral`, première leçon du chapitre)

> Plan d'auteur pour la leçon pilote `/pilote/primitives` (« Primitives et calcul intégral », dossier de
> contenu `content/maths/calcul-integral/`, fichiers `primitives-*.js`, exercices
> `components/pilote/exercices/primitives.js`). Première des trois leçons du chapitre ; les deux suivantes
> sont esquissées au §1.5. Aucune ligne de la file d'Antigravity ne porte encore ce chapitre. Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md`. Modèle de forme : [`tvi.md`](tvi.md). Fiches : bible A9 et A10
> (`docs/bible/01-maths.md`, l. 501-591). Leçon minée, non portée : `content/maths/calcul-integral/lesson.md`
> (R0 à R8), `items.yaml` (les `misconceptions`, l. 13-434), `spec-extension.md`. Sujets :
> `docs/sujets/maths/calcul-integral.md`, `fonction-logarithme.md`, `fonction-exponentielle.md`,
> `limites-continuite.md`, et neuf sujets de `docs/sujets/_incoming/` (statut « vérifié », §9.3 point 8),
> dont les gabarits ne reprennent que la forme.
>
> **Format** : 44 étapes (42 en PC et SVT, qui sautent la partie « Programme SM »), 37 questions (5 paris
> de prédiction, 32 questions à bonne réponse dont 6 « Vérifie » et 3 dérivations à ligne choisie),
> 1 manipulation, 6 étapes sans action, 9 gabarits. **Aucune scène d'un type nouveau** : `aire` est une copie adaptée de `der` (pilote
> `derivation`), qui reçoit la région hachurée, la bande fine et la « pente = hauteur » de la scène `hyper`
> du pilote `logarithme` ; `savoir`, `quiz`, `end` se copient (§3.4). **Tout nombre est à recalculer par le
> code** (`primitives-outils.js`) ; les valeurs écrites ici sont des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que les leçons suivantes attendent

**De `/pilote/derivation`** : les dérivées usuelles et les règles (somme, produit, quotient, (uⁿ)′,
(√u)′). **De `/pilote/logarithme`** : ln′(x) = 1/x, (ln u)′ = u′/u, et surtout l'étape `bande` de ce pilote,
où l'aire sous 1/x gagne une bande fine et où l'on écrit A′(x) = 1/x (`logarithme-moteur.js` l. 827-841) :
**cette leçon généralise ce geste**, elle ne le découvre pas. **De `/pilote/exponentielle`** :
(e^u)′ = u′e^u. **De `/pilote/limites` et `/pilote/tvi`** : la continuité sur un intervalle.
**Rien n'est réenseigné** : `sav-test` vérifie la dérivée d'une composée et redonne la table. La phrase
« une fonction dont la dérivée est nulle sur un intervalle y est constante » n'est enseignée dans aucun
pilote (recherche dans `derivation-moteur.js` : aucune occurrence) : `sav-test` la redonne, `famille-nom`
s'en sert (§9.3 point 5).

**Ce que les leçons suivantes attendent de celle-ci.**
- Leçon B du chapitre (§1.5, intégration par parties, encadrements, volume) : ∫ₐᵇ f = F(b) − F(a), la
  linéarité, Chasles, la positivité et l'ordre, l'aire en unités d'aire.
- Leçon C (§1.5, SM) : la primitive qui s'annule en a, la positivité, Chasles.
- Équations différentielles (`equations-differentielles.md` §6, `I-prim` « traite l'ED comme une simple
  primitive ») : la famille F + C.
- Physique (`lois-de-newton.md` §10 point 7) : v et x obtenues « à une constante près ».

**Le fil : « intégrer, c'est défaire une dérivée ; l'aire grandit à la vitesse de la hauteur ».**
Archimède remplit un segment de parabole de triangles sans jamais finir (`archimede-curseur`) ; l'aire
sous une courbe a pour dérivée la hauteur (`bande`) ; une primitive est donc l'outil qui calcule l'aire
(`integrale-nom`) ; et le nombre d'Archimède tombe en deux lignes (`retour-segment`).

### 1.2 Les capacités officielles (mot pour mot)

Sous-domaines : « 1.2. Deuxième sous-domaine : Continuité, dérivation et étude de fonctions » et « 1.3.
Troisième sous-domaine : Calcul intégral » (SExp, `maths-sexp.yaml` l. 43, 70 ; le titre imprimé porte
« Calcul i intégral [sic] », l. 71) ; « Troisième sous-domaine : Dérivation et étude de fonctions » et
« Quatrième sous - domaine: Calcul intégral » (SM, `maths-sm.yaml` l. 53, 76). Pages : SExp `1.2.14`-`1.2.15`
p. 2 du PDF (imprimée 1), `1.3.x` p. 3 (imprimée 2) (`maths-sexp.yaml` l. 14) ; SM p. 3 (pagination du
document = celle du PDF, `maths-sm.yaml` l. 13).

| Id | Page | Libellé (cadre 2025) | Étapes |
|---|---|---|---|
| `sexp 1.2.14` | 2 (impr. 1) | « Déterminer les fonctions primitives des fonctions usuelles. » | `primitive-nom`, `constante`, `famille-nom`, `usuelles`, `inverse-carre`, `table-nom`, `rappel`, `q3` ; gabarits 1, 4 |
| `sexp 1.2.15` | 2 (impr. 1) | « Utiliser les formules de dérivation pour déterminer les fonctions primitives d'une fonction sur un intervalle. » | `verifier`, `condition`, `uprime-un`, `formules-nom`, `uprime-u`, `uprime-eu`, `bac-2` ; gabarits 2, 3, 4 |
| `sexp 1.3.1` (**partiel**) | 3 (impr. 2) | « Utiliser une fonction primitive ou la technique de l'intégration par parties pour calculer l'intégrale d'une fonction. » : **la primitive seulement** ; l'intégration par parties va à la leçon B | `integrale-nom`, `constante-bornes`, `calcul`, `signe-integrale`, `bac-calc`, `bac-2-calc`, `bac-2-fin` ; gabarit 5 |
| `sexp 1.3.2` (**partiel**) | 3 (impr. 2) | « Utiliser les propriétés de l'intégrale. » : linéarité, Chasles, positivité, ordre ; la valeur moyenne [DÉDUIT] (§10 point 6) ; les encadrements vont à la leçon B | `linearite`, `produit`, `chasles`, `positivite`, `ordre`, `moyenne`, `q2` ; gabarits 6, 8 |
| `sexp 1.3.3` | 3 (impr. 2) | « Calculer l'aire d'un domaine du plan limité par deux courbes. » | `aire-ua`, `aire-signe`, `entre-courbes`, `retour-segment`, `retour-large`, `bac`, `bac-calc`, `q1` ; gabarit 7 |
| `sm 1.3.8` | 3 | « Utiliser les formules de dérivation pour la détermination des fonctions primitives d'une fonction continue sur un intervalle. » | toutes les étapes de `sexp 1.2.14` et `1.2.15`, et `sm-puissance`, `sm-arctan` ; gabarits 1 à 4, 9. Le cadre SM n'a pas de libellé « fonctions usuelles » : les primitives usuelles y relèvent de `1.3.8` [DÉDUIT] |
| `sm 1.3.15` (**réutilisée**) | 3 | « Maitriser le calcul sur les puissances réelles. » : enseignée par l'exponentielle, séance 2 (`fonction-exponentielle.md` §1.1) ; ici seulement la primitive de x^r | `sm-puissance` ; gabarit 9 |
| `sm 1.4.1` (**partiel**) | 3 | « Utiliser les techniques du calcul intégral pour calculer l'intégrale d'une fonction continue sur un segment. » : la primitive, la linéarité, Chasles [DÉDUIT : le cadre SM n'a pas de libellé « propriétés »] ; l'intégration par parties et le changement de variable vont aux leçons B et C | comme `sexp 1.3.1` et `1.3.2` ; `sm-arctan` ; gabarits 5, 6, 8 |
| `sm 1.4.2` | 3 | « Maitriser le calcul de l'aire d'un domaine du plan limité par deux courbes. » | comme `sexp 1.3.3` ; gabarit 7 |
| `sm 1.4.4` (**partiel**) | 3 | « Appliquer le calcul intégral pour prouver certaines inégalités, calculer certaines limites et donner des approximations... » : **seulement** la positivité et l'ordre (`positivite`, `ordre`) ; les encadrements et les limites vont aux leçons B et C | `positivite`, `ordre` ; gabarit 6 |

**Communes ou SM seulement.** Tout ce qui précède est commun, sauf deux choses. (1) **Les puissances
réelles** : le cadre SExp les exclut (`maths-sexp.yaml` l. 133 : « ni puissances réelles […] : ces capacités
sont propres au cadre SM ») ; la primitive de x^r (r réel, r ≠ −1) est donc dans la partie « Programme SM »
(`sm-puissance`). La racine carrée reste commune : 1/√x et u′/√u sont des formules de dérivation lues à
l'envers (`sexp 1.2.15`). (2) **arctan** : aucun cadre ne le nomme ; deux sujets SM le demandent
(SM 2024 R, Ex. 2, 1-a ; SM 2025 N, Ex. 1, I 5-b ; §7.3). Il est placé en partie SM [DÉDUIT] (§10 point 4).
**Le cadre ne nomme ni la valeur moyenne, ni les primitives de cos et sin** : la première a une étape,
étiquetée [DÉDUIT] (§10 point 6) ; les secondes n'en ont pas (§10 point 5).

### 1.3 Hors de cette leçon

- **Leçon B (§1.5)** : l'intégration par parties (`sexp 1.3.1`, reste ; `sm 1.4.1`, reste) ; les
  encadrements d'intégrales et l'inégalité de la moyenne (`sexp 1.3.2`, reste ; `sm 1.4.4`) ; le volume
  d'un solide de révolution autour de l'axe des abscisses (`sexp 1.3.4` ; `sm 1.4.3`, partiel).
- **Leçon C (§1.5, SM seulement)** : les fonctions définies par une intégrale x ↦ ∫ₐ^{u(x)} f(t) dt
  (`sm 1.4.5`, `1.4.7`), les suites d'intégrales (`sm 1.4.7`), les sommes de Riemann (`sm 1.4.6`), le volume
  autour de l'axe des ordonnées (`sm 1.4.3`, reste), le changement de variable donné par l'énoncé (SM 2025 N,
  I 5-a ; aucun cadre ne le nomme [DÉDUIT]).
- **Ce qui sert ici sans être une capacité testée** : l'aire A(x) « de 0 à x » de la figure-clé. Elle est
  le *pourquoi* de F(b) − F(a), comme dans le pilote `logarithme` ; elle n'est **jamais** écrite
  ∫₀ˣ f(t) dt dans la partie commune, et aucun exercice ne la demande, parce que le cadre SExp exclut « les
  fonctions définies par une intégrale » (`maths-sexp.yaml` l. 133 ; §10 point 7).
- **Hors cadre** [DÉDUIT] : l'existence d'une primitive pour toute fonction continue sur un intervalle est
  **admise** (`famille-nom`), comme l'interprétation en aire (`integrale-nom`).
- **Gardé, enrichissement marqué** : aucun. L'histoire d'Archimède sert l'énigme (§9.2).

**L'ancien contenu, repris ou signalé** (`content/maths/calcul-integral/`) :
- *Repris* : la définition par F(b) − F(a) et la preuve que la constante s'annule (R1, l. 27-47) →
  `integrale-nom`, `constante-bornes` ; l'exemple de Chasles 12, 5 → 7 (R3, l. 311-319) → `chasles` ;
  ∫₀¹ x² ≤ ∫₀¹ x (R4) → `ordre` (adapté) ; la valeur moyenne de x² sur [0 ; 3] = 3 (R6, l. 483-491) →
  `moyenne` ; l'aire entre y = x et y = x², 1/6 (R8, l. 597-607) → `retour-segment` ; le leurre « C dans f
  ou dans F » et la règle « choisir x₀ tel que f(x₀) ≠ F(x₀) » (note 11, l. 947-953) → gabarit 4 ; les
  ids de conceptions (§6).
- *Signalé, non repris* : R1 renvoie à un « chapitre "Primitives" » qui n'existe pas (l. 55 ; la note
  l. 820-833 le reconnaît) ; R1 enseigne F(x) = ∫ₐˣ f à toutes les filières (l. 77-121) et R4 les sommes de
  Riemann (l. 373-425), alors que le cadre SExp les exclut (l. 133) ; R1 enseigne les primitives de cos et
  sin (l. 195-213) sans source dans le cadre ni dans un sujet transcrit ; `spec-extension.md` tire ses
  frontières de lignes du cadre « supprimé le 2026-10-22 » (l. 5-6, 25-30) : elles ne valent plus ;
  l'accroche R0 (la voiture, v = t²) demande une estimation « à vue d'œil » (l. 13), ce qui n'est pas un
  pari raisonné (B1).

### 1.4 Filières

| | PC | SVT | SM-A, SM-B |
|---|---|---|---|
| Étapes | 42 (parties 0 à 9, 11) | 42 | 44 |
| Partie 10 (Programme SM) | montrée, titrée « Programme SM », avec « Passer à la suite → » (`data-aller="q1"`), comme la partie 6 des équations différentielles (ADR 0052, point 4). Source de la frontière : `maths-sexp.yaml` l. 133 (« ni puissances réelles ») ; arctan [DÉDUIT] | idem | faite |
| Capacités | `sexp 1.2.14`, `1.2.15`, `1.3.1` partiel, `1.3.2` partiel, `1.3.3` | idem | `sm 1.3.8`, `1.4.1` partiel, `1.4.2`, `1.4.4` partiel ; `1.3.15` réutilisée |
| Calcul | calculatrice non programmable ; les valeurs sont exactes à l'écran (fractions, e, ln 4), une valeur approchée seulement en `apres` | idem | sans calculatrice : tout est exact |
| Bac (sujets affichés) | SExp 2019 N (`verifier`), 2020 N (§7.2), 2024 N (§7.1) ; SM 2019 N en renvoi (`aire-signe`, §10 point 8) | idem | idem ; les sujets SM de `_incoming/` ne donnent que la forme des gabarits |

**Le kit n'a pas de variable de filière** : ce qui est propre à SM se marque « Programme SM » dans le texte
et ne se masque pas (ADR 0052).

### 1.5 Le squelette de la suite du chapitre

Le chapitre (fiches A9 et A10, `sexp 1.2.14`-`1.3.4`, `sm 1.3.8`, `1.4.1`-`1.4.7`) ne tient pas dans
45 étapes. On coupe en trois leçons ; la file d'Antigravity reçoit B et C (hors de ce fichier).

**Leçon B, toutes filières, route proposée `/pilote/integration-parties`** (~35 étapes).
- Capacités : `sexp 1.3.1` (l'intégration par parties), `sexp 1.3.2` (encadrements), `sexp 1.3.4` ;
  `sm 1.4.1` (l'intégration par parties), `sm 1.4.3` (autour de l'axe des abscisses), `sm 1.4.4` (inégalités,
  approximations).
- Contenu : (uv)′ = u′v + uv′ lu à l'envers ; le choix de u et v′ (dériver le polynôme, intégrer
  l'exponentielle ; ln dérivé) ; l'intégration par parties double (SM : SM 2023 R, III 1-b) ; encadrer une
  intégrale par la positivité et l'ordre ; l'inégalité de la moyenne ; le volume π∫ₐᵇ f(x)² dx en unités de
  volume, et la conversion en cm³ (`spec-extension.md` §3-§4, à réviser contre le cadre actuel).
- Bac (statut « vérifié ») : SExp 2019 N 6-b, 2021 N 5-a/5-b, 2022 N Ex. 4 1-b, 2023 N 6-b/6-c ; SExp 2018 N
  II-6b/6-c et SM 2023 R III 2-c (volume) dans `_incoming/`.
- Conceptions : `ipp-mauvais-choix-ou-signe`, `inegalite-moyenne-sans-longueur`, les cinq `volume-*` et
  `conversion-unites-volume` (`items.yaml` l. 67, 87, 134-183), bible A9 « IPP mal choisie ».

**Leçon C, SM seulement, route proposée `/pilote/integrale-sm`** (~30 étapes ; même solution que
`complexes-4`, ADR 0052 point 3).
- Capacités : `sm 1.4.3` (axe des ordonnées), `1.4.5`, `1.4.6`, `1.4.7` ; le changement de variable [DÉDUIT].
- Contenu : F(x) = ∫ₐˣ f(t) dt est la primitive de f qui s'annule en a ; F(x) = ∫ₐ^{u(x)} f(t) dt,
  F′(x) = u′(x) f(u(x)) ; continuité et dérivabilité de F sans la calculer ; suites u_n = ∫ … (monotonie,
  encadrement, limite) ; les deux sommes de Riemann de `sm 1.4.6` et leur limite ; le changement de variable
  donné par l'énoncé.
- Bac (`_incoming/`, statut « vérifié ») : SM 2017 N Ex. 4 partie 2 ; 2021 N Ex. 1 I-5 ; 2022 N Ex. 1 D et E ;
  2023 N Ex. 2 ; 2023 R Ex. 1 partie III ; 2024 N Ex. 1 5 et Ex. 2 ; 2024 R Ex. 2 ; 2025 N Ex. 1 I 4-5, III-1.
- Conceptions : `fonction-cumulee-confondue-avec-f` et les quatre `riemann-*` (`items.yaml` l. 280, 390-434),
  bible A10 (« vouloir calculer F explicitement », « oublier le facteur u′(x) », « mal identifier a, b, f »).

---

## 2. L'énigme et son retour

**L'énigme (partie 1 ; §9.2, [V]).** Au IIIᵉ siècle av. J.-C., Archimède compare un segment de parabole
(la région entre un arc de parabole et sa corde) au triangle inscrit de même base et de même hauteur.
Sur la scène : y = x² sur [0 ; 1], la corde y = x de O(0 ; 0) à B(1 ; 1), le triangle O, B, M(1/2 ; 1/4).

1. **`archimede-pari`** (pari) : « Le segment, comparé au triangle… » un tiers de plus, la moitié de plus,
   ou le double ? La révélation colore le triangle et les deux morceaux qui restent.
2. **`archimede-curseur`** (manipulation) : l'élève ajoute des étages de triangles dans les morceaux qui
   restent (cinq crans) ; chaque étage ajoute le quart du précédent ; la lecture « segment ≈ 1 ; 1,25 ;
   1,313 ; 1,328 ; 1,332 × triangle » s'approche de 4/3 sans l'atteindre. `fort` : « Archimède : le segment
   vaut 4/3 du triangle. Il lui faut une infinité de triangles. »

**Les questions laissées ouvertes : pourquoi exactement 4/3 ? et peut-on calculer l'aire sous une courbe
sans une infinité de morceaux ?**

**Le retour (partie 8).** `retour-segment` : le segment est l'aire entre la corde et la parabole,
∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 ; le triangle vaut 1/8 ; 1/6 ÷ 1/8 = 4/3. L'élève choisit la ligne du
calcul. `retour-large` (pari) : pour la corde de 0 à 2, le rapport change-t-il ? La révélation calcule
∫₀² (2x − x²) dx = 4/3 et un triangle d'aire 1 : encore 4/3. Phrase forte : « 4/3 pour tout segment : deux
primitives remplacent une infinité de triangles. »

---

## 3. La chaîne des idées

1. Dérivées usuelles et composées (rappel) → 2. énigme : Archimède s'approche de 4/3 par une infinité de
triangles → 3. l'aire sous la parabole, de 0 à x, ne grandit ni comme la largeur ni comme la hauteur →
4. la bande fine : la vitesse de l'aire est la hauteur, A′ = f → 5. le nom : une primitive F de f, F′ = f ;
vérifier une primitive, c'est la dériver → 6. une infinité de primitives : F + C ; la condition F(x₀) = y₀
en choisit une ; A(x) = x³/3, donc A(1) = 1/3 → 7. la table des primitives usuelles, puis les formules de
dérivation lues à l'envers (u′uⁿ, u′/u, u′/u², u′/√u, u′e^u) → (pause et rappel) → 8. le nom :
∫ₐᵇ f(x) dx = F(b) − F(a), l'aire quand f ≥ 0 ; la constante s'annule ; sous l'axe, l'intégrale est
négative → 9. les propriétés : linéarité (et pas de règle du produit), Chasles et les bornes inversées,
positivité et ordre → 10. l'aire : unité d'aire, découper où f change de signe, entre deux courbes ; la
valeur moyenne → 11. retour : 4/3 en deux lignes → 12. le bac → 13. (SM) x^r et arctan.

**Une lettre par objet** : f, la fonction générique ; F, G, des primitives (G est aussi celle du sujet
2020) ; A, l'aire de 0 à x ; C, la constante ; u, la fonction intérieure des formules ; μ, la valeur
moyenne ; T, le triangle d'Archimède ; H et h, celles du sujet 2019 (`verifier`) ; g, celle du sujet 2020.
**Le sujet 2024 nomme u(x) = eˣ et v(x) = x** : dans la partie 9 seulement, u et v sont les lettres du
sujet, et `bac` le dit une fois.

### 3.1 La figure-clé : de l'aire à la primitive (scène `aire`, jeu `para`)

Un repère, la parabole y = x² à partir de 0. La même figure porte l'aire qui grandit, la bande, la courbe
de la primitive, ses translatées, l'intégrale comme différence de hauteurs, puis la parabole descendue.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `aire-borne` | au `reveal`, la borne x glisse de 1 à 2 ; la région hachurée suit ; lectures A(1), A(2) ; la copie étirée ×2, ×4 |
| 2 | `bande` | la bande fine en x = 1,5, de largeur h, qui se resserre (h : 0,6 → 0,05) |
| 3 | `primitive-nom` | la bande s'efface ; la courbe y = x³/3 se trace ; un point glisse, « pente de x³/3 = hauteur de x² » |
| 4 | `constante` | au `reveal`, trois copies x³/3 + C (C = −1, 1, 2) et leurs tangentes parallèles en x = 1 |
| 5 | `famille-nom` | les copies s'effacent ; le point (1 ; 1/3), « A(1) = 1/3 » |
| 6 | `integrale-nom` | la région de 1 à 2 hachurée ; sur la courbe de F, les hauteurs F(1), F(2) et leur écart |
| 7 | `constante-bornes` | au `reveal`, la copie F + 2 et le même écart, de même longueur |
| 8 | `signe-integrale` | la parabole descend de 1 (y = x² − 1) ; au `reveal`, la région sous l'axe sur [0 ; 1], « − » |
| 9 | `aire-signe` | l'intervalle s'étend à [0 ; 2] ; au `reveal`, la région au-dessus de l'axe, « + » |

**Hors figure** : `verifier` s'intercale entre `primitive-nom` et `constante` ; `condition` et toute la
partie 4 entre `famille-nom` et `integrale-nom` ; `calcul` entre `constante-bornes` et `signe-integrale`.
Ce sont des exercices sur d'autres jeux, pas des pas de la figure ; la figure reprend chaque fois de son
dernier état, et `signe-integrale` repart de la parabole de `integrale-nom` (§10 point 12).

**Ses paris** : `aire-borne` (comment grandit l'aire ?), `constante` (combien de primitives ?),
`signe-integrale` (le signe d'une intégrale sous l'axe). Les deux autres paris sont sur la figure de
l'énigme (`archimede-pari`, `retour-large`).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | L'aire qui grandit | Aire | 4 |
| 3 | Combien de primitives ? | Combien | 3 |
| 4 | Les formules | Formules | 8 (dont le rappel) |
| 5 | L'intégrale | Intégrale | 4 |
| 6 | Les propriétés | Propriétés | 5 |
| 7 | Aires et moyenne | Aires | 4 |
| 8 | Retour à l'énigme | Retour | 2 |
| 9 | Au bac | Au bac | 5 |
| 10 | Programme SM | SM | 2 |
| 11 | Bilan | Bilan | 4 |

**44 étapes.** P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ; D `deriv` ;
M manipulation. **Le rappel est la 18ᵉ étape sur 44 (41 %)**, précédé de la pause ; en PC et SVT, 18ᵉ sur
42 (43 %). A7 : les étapes sans action (`primitive-nom`, `famille-nom`, `table-nom`, `formules-nom`,
`integrale-nom`, `fin`) ne sont jamais deux de suite, et aucune suite de plus de cinq étapes n'est sans
question. **Titres** : aucun titre de partie ni de scène ne dit « infinité », « constante », « négative »,
« 4/3 » avant `constante`, `signe-integrale` et `archimede-curseur` ; le titre de page est « Primitives et
calcul intégral ».

### 3.3 Conventions et notations

- Intervalles avec **point-virgule** dans la leçon ([0 ; 1], ]0 ; +∞[) ; **la partie 9 écrit la virgule**
  du sujet ([0, 1], [1, 4]), dans l'énoncé comme dans les options, et `bac` le dit une fois, avec la même
  phrase que `tvi` : « [a ; b] et [a, b] désignent le même intervalle ; le sujet écrit la virgule. »
- ∫ₐᵇ f(x) dx, [F(x)]ₐᵇ = F(b) − F(a). « Une primitive de f sur I » (jamais « la primitive » sans
  condition). L'aire en « u.a. » (unité d'aire), puis en cm² quand l'énoncé donne les unités (§9.3 point 11).
- Le mot « intégrale » n'apparaît pas avant `integrale-nom` ; le symbole ∫ non plus (l'énigme et la
  figure-clé disent « l'aire de 0 à x »).
- Virgule décimale ; fractions exactes à l'écran (1/3, 7/3), valeur approchée seulement en `apres` et
  dans les lectures de la scène (« A(1) ≈ 0,33 »).
- Couleurs : aucun texte n'en nomme une. Les régions au-dessus et au-dessous de l'axe se distinguent aussi
  par les signes « + » et « − ».
- **390 px** : les deux tables (`table-nom` : cinq lignes ; `formules-nom` : cinq lignes) sont des
  `\begin{array}` KaTeX à deux colonnes, l'intervalle en note sous la table ; repli `table` (§3.4).

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `derivation-scenes-a.js` (`savoir`, l. 22) | **copiée** | la question « dérivée de (x² + 1)³ ? » ; six lignes de rappel (§4, `sav-test`) |
| `aire` | `derivation-scenes-a.js` (`der`, l. 234) | **adaptée** (§10 point 3) | liste fermée `f` (§9.1 : `arch`, `arch2`, `para`, `para1`, `ln`, `cond`, `fam`, `x3`, `moy`, `bac24`, `bac20`), chacune avec sa fenêtre calculée. Gardés de `der` : axes gradués, courbes (passées de deux à quatre emplacements, pour les copies F + C), tangentes, points étiquetés, la zone entre deux courbes sur [a ; b] (`bande` de `der`, l. 310-315), qui devient la région hachurée sous une courbe (la seconde courbe vaut 0) ou entre deux courbes. Repris de `hyper` (`logarithme-moteur.js` l. 302-420) : la région découpée en morceaux de classes différentes (`setR`, l. 358), l'étiquette d'aire placée dedans ou au-dessus (`posLab`, l. 46), la copie étirée et écrasée (`mv`, l. 370-371), la bande fine et ses cotes « largeur h » et « hauteur » (l. 397-404), la hauteur d'une courbe devenue la pente de l'autre (`tanG`, l. 407-414). Ajoutés dans la même scène, sans type nouveau : les triangles d'Archimède (polygones, un étage par cran `n`) ; les signes « + » et « − » au centre de chaque morceau ; le rectangle de la valeur moyenne (une zone entre deux courbes dont la seconde est constante) ; la lecture « A(x) ≈ … » calculée par `primitives-outils.js` |
| `quiz` | `derivation-scenes-c.js` (l. 12) | **copiée** | les trois copies du bilan |
| `end` | `derivation-scenes-c.js` (l. 29) | **copiée** | sept lignes (§4, `fin`) |
| `table` | `suites-scenes-b.js` (l. 99) | repli seulement | si `table-nom` ou `formules-nom` ne tiennent pas à 390 px en `tex` : deux colonnes, f et F |

**Les tables de primitives et les lignes de calcul ne sont pas des scènes** : du `tex` dans le panneau.

---

## 4. Les étapes, question par question (avant / après)

Même lecture que `tvi.md` : **avant** (partie, scène : titre / sous-titre, ce que la figure dessine, ce que
l'étape précédente a laissé) ; **après** ; options (✓ juste ; ✗ leurre → conception du §6). **Trois options
de même forme**, une raison pour toutes ou pour aucune ; **aucune bonne réponse affichée avant sa
question**. Leurres qui reprennent une donnée affichée, parce que c'est l'erreur affrontée : `produit`
(1/4 = (1/2)²), `aire-signe` (2/3), `bac-2-fin` (20/3 − 4 ln 4) (§10 point 11).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis, `derivation`) | « Ce qu'il faut savoir » / « les dérivées, à l'endroit » ; au centre « ((x² + 1)³)′ = ? » ; six lignes cachées. | lignes : (xⁿ)′ = n xⁿ⁻¹ ; (1/x)′ = −1/x² ; (uⁿ)′ = n u′ uⁿ⁻¹ ; (√u)′ = u′/(2√u) ; (ln u)′ = u′/u et (e^u)′ = u′e^u ; « une fonction de dérivée nulle sur un intervalle y est constante ». | ✓ 6x(x² + 1)² · ✗ 3(x² + 1)² (S-u′ : u′ oublié) · ✗ 6x(x² + 1)³ (S-exp : l'exposant gardé). Indices : « Où est la dérivée de x² + 1 ? » ; « (uⁿ)′ fait baisser l'exposant de combien ? » |

### Partie 1 · L'énigme (scène `aire`, jeu `arch`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `archimede-pari` · P · histoire | « L'énigme » ; « Archimède » / « le segment et le triangle » ; y = x² sur [0 ; 1], la corde de O à B, le point M(1/2 ; 1/4), le triangle OBM au trait, rien de coloré. Texte : « Au IIIᵉ siècle av. J.-C., Archimède compare ce segment de parabole, entre l'arc et la corde, au triangle inscrit de même base et de même hauteur. » | le triangle coloré ; les deux morceaux restants hachurés. | « Le segment, comparé au triangle… » « un tiers de plus que le triangle » · « la moitié de plus que le triangle » · « le double du triangle ». Retours : « Pari noté. Remplis les morceaux qui restent. » (les trois). Leurre principal : le double (I-naif) |
| 3 `archimede-curseur` · M · `ctl:'n'` | même scène ; curseur « étages » à cinq crans ; `need` : n = 5, ou « Montre-moi » après deux essais ou 20 s. Texte : « Dans chaque morceau qui reste, Archimède inscrit un triangle de la même façon. Ajoute des étages. » | à chaque cran, 2ⁿ⁻¹ triangles neufs ; lecture « segment ≈ … × triangle » : 1 ; 1,25 ; 1,313 ; 1,328 ; 1,332 (§9.1). `fort` : « Archimède : le segment vaut 4/3 du triangle. Il lui faut une infinité de triangles. » Texte : les deux questions ouvertes du §2. | (manipulation) |

### Partie 2 · L'aire qui grandit (scène `aire`, jeu `para`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `aire-borne` · P · figure-clé | entièrement rédigée au §5.1 | | |
| 5 `bande` · D puis Q (`sexp 1.2.14`, `sm 1.3.8`) | la région de 0 à x = 1,5, la bande fine de x à x + h (h = 0,6), cotes « largeur h », « hauteur x² ». Texte : « Tu l'as fait pour 1/x dans la leçon sur ln. Avance x d'un petit pas h : l'aire gagne une bande, presque un rectangle. » `deriv` : (1) A(x + h) − A(x) ≈ h × x² · r : « largeur h, hauteur x² » ; (2) (A(x + h) − A(x))/h ≈ x² · r : « à gauche, le taux d'accroissement de A ». | `seq` : h 0,6 → 0,05 ; `apres.tex` : A′(x) = x² ; `apres` : « La vitesse de l'aire est la hauteur de la courbe. Pour n'importe quelle f continue et positive : A′ = f. » | « Quand h tend vers 0, la ligne suivante ? » ✓ A′(x) = x² · ✗ A′(x) = 2x (I-pd : la pente de la parabole prise pour la vitesse de l'aire) · ✗ A(x) = x² (+18). Indices : « 2x est la pente de la parabole. La bande a-t-elle pour hauteur sa pente ou sa hauteur ? » ; « À gauche, est-ce l'aire, ou sa variation divisée par h ? » |
| 6 `primitive-nom` · sans action | la figure de `bande`. Texte : F est une [[primitive\|primitive]] de f sur un intervalle I quand F est dérivable sur I et F′ = f. A est une primitive de x² sur [0 ; +∞[. Une autre se devine : (x³/3)′ = x². Et A(0) = 0, comme 0³/3. | `seq` : la bande s'efface ; la courbe y = x³/3 se trace ; un point glisse de 0 à 2, « hauteur de x² = pente de x³/3 ». `fort` : « Une primitive de f : une fonction dont la dérivée est f. » (sans dire si A = x³/3 : c'est `famille-nom`) | |
| 7 `verifier` · Q (`sexp 1.2.15`, `sm 1.3.8`) · jeu `ln` | « Vérifier une primitive » / « sur ]0 ; +∞[ » ; la courbe de h(x) = ln x, celle de H masquée. Texte, citation : Bac 2019, sciences expérimentales, problème, 6-a (0,5) : « Montrer que la fonction $H : x \mapsto x\ln x - x$ est une primitive de la fonction $h : x \mapsto \ln x$ sur $]0,+\infty[$ » (`fonction-logarithme.md` l. 42). | la courbe de H, une tangente qui glisse, « pente de H = hauteur de h » ; `apres.tex` : H′(x) = ln x + x · (1/x) − 1 = ln x. `apres` : « Vérifier une primitive, c'est dériver la primitive proposée. » | « Le geste ? » ✓ dériver H : H′(x) = ln x + 1 − 1 = ln x · ✗ dériver h : h′(x) = 1/x, puis comparer à H (I-pd) · ✗ comparer les valeurs en 1 : H(1) = −1 et h(1) = 0 (+5). Indices : « Une primitive de h a pour dérivée h. Laquelle des deux faut-il dériver ? » ; « Deux fonctions peuvent valoir la même chose en un point sans que l'une soit la dérivée de l'autre. Que dit la définition ? » |

### Partie 3 · Combien de primitives ? (scène `aire`, jeux `para`, `cond`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `constante` · P · figure-clé | « Combien de primitives ? » ; « y = x² et y = x³/3 » / « sur ℝ » ; la parabole et la courbe de x³/3, la tangente en x = 1 (pente 1). Texte : « x³/3 a pour dérivée x². » | trois copies x³/3 + C (C = −1, 1, 2) glissent verticalement ; en x = 1, quatre tangentes parallèles, « pente 1 ». `apres` : « Monter une courbe ne change aucune de ses pentes : x³/3 + C a pour dérivée x², pour tout réel C. » | « Combien de fonctions ont pour dérivée x² sur ℝ ? » « une seule » · « deux » · « une infinité ». Retours : (une) « C'est l'oubli classique de la constante. Regarde : monter la courbe garde ses pentes. » ; (deux) « Il n'y a pas de raison de s'arrêter à deux : regarde. » ; (infinité) « Oui : x³/3 + C, pour tout réel C. Regarde. » Leurre principal : une seule (B-cst) ; (deux) +7 |
| 9 `famille-nom` · sans action | les quatre courbes. Texte : si F et G sont deux primitives de f sur un intervalle I, (G − F)′ = 0 sur I, donc G − F est constante. Toute fonction continue sur un intervalle a des primitives (admis). | `seq` : les copies s'effacent sauf C = 0 ; A et x³/3 valent 0 en 0, donc A(x) = x³/3 ; le point (1 ; 1/3), « A(1) = 1/3 ». `apres.tex` : « les primitives de f sur I : F + C, C ∈ ℝ ». `fort` : « Deux primitives sur un intervalle diffèrent d'une constante. » | |
| 10 `condition` · Q (`sexp 1.2.14`, `1.2.15` ; `sm 1.3.8`) · jeu `cond` | « Une condition » / « f(x) = 2x + 1 sur ℝ » ; trois courbes x² + x + C en trait discret, le point (1 ; 5). Texte : « Les primitives de f : x² + x + C. On veut celle qui vaut 5 en 1. » | la courbe par (1 ; 5) en trait plein ; `apres.tex` : F(1) = 1 + 1 + C = 5, donc C = 3. | « F(x) = ? » ✓ x² + x + 3 · ✗ x² + x + 5 (I-cond) · ✗ x² + x + 2 (+4 : f(1) = 3 retiré à 5). Indices : « Que vaut x² + x en 1 ? » ; « La condition porte sur F ou sur f ? » |

### Partie 4 · Les formules (scène `aire`, jeu `fam` ; tables dans le panneau)

Sur chaque question de cette partie, la scène montre f seule ; l'`apres` trace la primitive trouvée et une
tangente qui glisse (« pente de F = hauteur de f »).

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `usuelles` · Q (`sexp 1.2.14`, `sm 1.3.8`) | « Les formules » ; « f(x) = x⁴ » / « sur ℝ ». Texte : « (x³/3)′ = x². Sur le même modèle : » | `apres.tex` : (x⁵/5)′ = x⁴ ; « xⁿ a pour primitive xⁿ⁺¹/(n + 1) ». | « Une primitive de x⁴ ? » ✓ x⁵/5 · ✗ 4x³ (I-pd) · ✗ x⁵ (I-un, face « exposant seul »). Indices : « 4x³ est la dérivée de x⁴. On cherche une fonction dont la dérivée est x⁴. » ; « Dérive x⁵ : trouves-tu x⁴ ? » |
| 12 `inverse-carre` · Q (`sexp 1.2.14`, `sm 1.3.8`) | « f(x) = 1/x² » / « sur ]0 ; +∞[ ». Texte : « Relis la table du début : une ligne y mène. » | `apres.tex` : (−1/x)′ = 1/x² ; `apres` : « ln x a pour dérivée 1/x, pas 1/x². » | « Une primitive de 1/x² ? » ✓ −1/x · ✗ ln(x²) (+2) · ✗ −2/x³ (I-pd). Indices : « Dérive ln(x²) : trouves-tu 1/x² ? » ; « −2/x³ est la dérivée de 1/x². » |
| 13 `table-nom` · sans action | `tex` (deux colonnes, f(x) → une primitive) : a → ax ; xⁿ (n entier, n ≠ −1) → xⁿ⁺¹/(n + 1) ; 1/x → ln x ; 1/√x → 2√x ; eˣ → eˣ. Note : intervalles ℝ, ou ]0 ; +∞[ pour 1/x, 1/√x et les n ≤ −2. | `fort` : « Une primitive se vérifie en la dérivant. » | |
| 14 `uprime-un` · Q (`sexp 1.2.15`, `sm 1.3.8`) | « f(x) = 2x(x² + 1)³ » / « sur ℝ ». Texte : « ((x² + 1)⁴)′ = 4 × 2x × (x² + 1)³ = 8x(x² + 1)³. » | `apres.tex` : ((x² + 1)⁴/4)′ = 2x(x² + 1)³ ; `apres` : « 2x est u′, avec u = x² + 1 : f = u′u³. » | « Une primitive de f ? » ✓ (x² + 1)⁴/4 · ✗ x²(x² + 1)⁴/4 (I-lin, face « produit ») · ✗ 6x(x² + 1)² (+1). Indices : « Primitiver facteur par facteur, puis multiplier : la dérivée d'un produit marche-t-elle ainsi ? » ; « 6x(x² + 1)² est la dérivée de (x² + 1)³. On cherche l'inverse. » |
| 15 `formules-nom` · sans action | `tex` (deux colonnes) : u′uⁿ (n ≠ −1) → uⁿ⁺¹/(n + 1) ; u′/u² → −1/u ; u′/u → ln\|u\| ; u′/√u → 2√u ; u′e^u → e^u. Note : sur un intervalle où u ne s'annule pas (u > 0 pour √u). Texte : « Chaque ligne est une dérivée de la table du début, lue à l'envers. » | `fort` : « Repère u, vérifie que u′ est là, ajuste la constante. » | |
| 16 `uprime-u` · Q (`sexp 1.2.15`, `sm 1.3.8`) | « f(x) = 1/(x − 3) » / « sur ]−∞ ; 3[ ». | `apres.tex` : (ln(3 − x))′ = −1/(3 − x) = 1/(x − 3) ; `apres` : « Sur ]−∞ ; 3[, x − 3 < 0 : ln\|x − 3\| = ln(3 − x). » | « Une primitive de f ? » ✓ ln(3 − x) · ✗ ln(x − 3) (I-abs) · ✗ −1/(x − 3) (I-u2). Indices : « ln(x − 3) existe-t-il pour x < 3 ? » ; « −1/u est une primitive de u′/u². Le dénominateur ici est-il au carré ? » |
| 17 `uprime-eu` · V (`sexp 1.2.15`, `sm 1.3.8`) | « f(x) = x e^{x²} » / « sur ℝ ». | `apres.tex` : (e^{x²}/2)′ = 2x e^{x²}/2 = x e^{x²}. | ✓ e^{x²}/2 · ✗ e^{x²} (I-fac) · ✗ (x²/2) e^{x²} (I-lin, face « produit »). Indices : « Dérive e^{x²} : quel facteur apparaît ? » ; « Primitiver x, puis garder e^{x²} : dérive le résultat pour voir. » |
| 18 `rappel` · V (pause, A8) · jeu `para` | texte : « Mi-parcours : c'est le bon moment pour une pause, puis un rappel. » La figure de `famille-nom`, sans lecture. La question porte sur la partie 3. | `apres` : « Deux primitives diffèrent d'une constante qu'on ajoute, pas d'un facteur. » | « F(x) = x³ − x est une primitive de f sur ℝ. Laquelle en est une aussi ? » ✓ x³ − x + 7 · ✗ 3x² − 1 (I-pd : c'est f) · ✗ 7x³ − 7x (+7, face « facteur »). Indices : « 3x² − 1, c'est F′. Est-ce une primitive de f ? » ; « Dérive 7x³ − 7x : trouves-tu f ou 7f ? » |

### Partie 5 · L'intégrale (scène `aire`, jeu `para` puis `para1`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `integrale-nom` · sans action · figure-clé | « L'intégrale » ; « Sous la parabole » / « de 1 à 2 » ; la parabole et la courbe F(x) = x³/3. Texte : F est une primitive de f sur un intervalle contenant a et b. L'[[integrale\|intégrale]] de f de a à b est ∫ₐᵇ f(x) dx = F(b) − F(a), notée [F(x)]ₐᵇ. Pour f positive sur [a ; b] (a ≤ b), c'est l'aire entre la courbe, l'axe des abscisses et les droites x = a, x = b, en unités d'aire (admis ; la partie 2 en donne la raison). | `seq` : la région de 1 à 2 hachurée ; sur la courbe de F, les hauteurs F(1) = 1/3 et F(2) = 8/3, et leur écart ; `apres.tex` : ∫₁² x² dx = 8/3 − 1/3 = 7/3. `fort` : « Une aire sous une courbe : la différence de deux hauteurs de sa primitive. » | |
| 20 `constante-bornes` · Q (`sexp 1.3.1`, `sm 1.4.1`) · figure-clé | la figure de `integrale-nom`. Texte : « Prends la primitive x³/3 + 2 au lieu de x³/3. » | la copie F + 2 et le même écart ; `apres.tex` : (8/3 + 2) − (1/3 + 2) = 7/3. `apres` : « N'importe quelle primitive convient : prends la plus simple. » | « ∫₁² x² dx devient… » ✓ 7/3, encore : le 2 s'annule dans la différence · ✗ 7/3 + 2 = 13/3 : la constante s'ajoute · ✗ 7/3 + 4 = 19/3 : la constante s'ajoute à chaque borne (I-cb, face « constante »). Indices : « Écris F(2) + 2, puis F(1) + 2, puis leur différence. » (les deux) |
| 21 `calcul` · Q (`sexp 1.3.1`, `sm 1.4.1`) · jeu `fam` | « Un calcul » / « f(x) = 2x + 1 sur [1 ; 2] » ; la droite y = 2x + 1, rien de hachuré. Texte : « Une primitive : x² + x. » | la région hachurée ; `apres.tex` : F(2) − F(1) = 6 − 2 = 4. | « ∫₁² (2x + 1) dx = ? » ✓ 4 · ✗ −4 (I-cb, face « F(a) − F(b) ») · ✗ 2 (+4 : f(2) − f(1)). Indices : « Quelle borne vient en premier dans F(b) − F(a) ? » ; « On évalue la primitive aux bornes, pas f. » |
| 22 `signe-integrale` · P · figure-clé | entièrement rédigée au §5.2 | | |

### Partie 6 · Les propriétés (scène `aire`, jeux `fam`, `para`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 23 `linearite` · Q (`sexp 1.3.2`, `sm 1.4.1`) | « Les propriétés » ; « Sans formule » / « f et g continues sur [0 ; 1] » ; aucune courbe. Texte : ∫(f + g) = ∫f + ∫g et ∫kf = k∫f, parce que F + G et kF sont des primitives de f + g et kf. Ici ∫₀¹ f = 2 et ∫₀¹ g = 3. | `apres.tex` : 2 × 2 − 3 = 1. | « ∫₀¹ (2f − g)(x) dx = ? » ✓ 1 · ✗ −1 (I-lin, face « coefficient ignoré ») · ✗ −2 (I-lin, face « coefficient sur tout »). Indices : « Le 2 multiplie quelle intégrale ? » (les deux) |
| 24 `produit` · Q (`sexp 1.3.2`, `sm 1.4.1`) · jeu `para` | « Et le produit ? » / « sur [0 ; 1] » ; la droite y = x et sa région, aire 1/2 affichée. Texte : « ∫₀¹ x dx = 1/2. » | la parabole et sa région ; `apres` : « x · x = x², et ∫₀¹ x² dx = 1/3 (partie 3) : l'intégrale d'un produit n'est pas le produit des intégrales. » | « ∫₀¹ x · x dx = ? » ✓ 1/3 · ✗ 1/4 = (1/2)² (I-lin, face « produit ») · ✗ 1 (I-pd : ∫₀¹ 2x dx). Indices : « x · x = x². Que vaut A(1) ? » ; « 2x est la dérivée de x², pas x². » |
| 25 `chasles` · Q (`sexp 1.3.2`, `sm 1.4.1`) | « Chasles » / « f continue sur [0 ; 5] » ; aucune courbe. Texte : F(b) − F(a) = (F(c) − F(a)) + (F(b) − F(c)) : ∫ₐᵇ = ∫ₐᶜ + ∫꜀ᵇ. Ici ∫₀⁵ f = 12 et ∫₀² f = 5. | `apres.tex` : 12 = 5 + ∫₂⁵ f ; et les deux conventions ∫ₐᵃ f = 0, ∫ᵦᵃ f = −∫ₐᵇ f. | « ∫₂⁵ f(x) dx = ? » ✓ 7 · ✗ 17 (I-ch, face « addition ») · ✗ −7 (I-ch, face « orientation »). Indices : « Écris ∫₀⁵ en deux morceaux, coupés en 2. » (les deux) |
| 26 `positivite` · Q (`sexp 1.3.2`, `sm 1.4.4` partiel) | « Le signe » / « f continue et positive sur [1 ; 3] » ; aucune courbe. Texte : si a ≤ b et f ≥ 0 sur [a ; b], ∫ₐᵇ f ≥ 0 : F croît, puisque F′ = f ≥ 0. | `apres.tex` : ∫₃¹ f = −∫₁³ f ≤ 0 ; et l'ordre : f ≤ g sur [a ; b], a ≤ b ⇒ ∫ₐᵇ f ≤ ∫ₐᵇ g (la positivité appliquée à g − f). | « Le signe de ∫₃¹ f(x) dx ? » ✓ négatif ou nul : ∫₃¹ f = −∫₁³ f · ✗ positif ou nul : f est positive (I-hyp) · ✗ nul : les bornes sont dans le désordre (I-ch, face « orientation »). Indices : « La propriété demande a ≤ b. Est-ce le cas ici ? » ; « ∫₃¹ et ∫₁³ : quel lien ? » |
| 27 `ordre` · Q (`sexp 1.3.2`, `sm 1.4.4` partiel) | « L'ordre » / « sur [0 ; 1] » ; les courbes de x² et x³, sans région. Texte : « Sur [0 ; 1], x³ ≤ x². Et ∫₀¹ x² dx = 1/3. » | les deux régions emboîtées ; `apres` : « ∫₀¹ x³ dx = 1/4 : sous 1/3, comme promis. » | « Donc… » ✓ ∫₀¹ x³ dx ≤ 1/3, car x³ ≤ x² sur [0 ; 1] · ✗ ∫₀¹ x³ dx ≥ 1/3, car x³ ≥ x² sur [0 ; 1] (+8) · ✗ ∫₀¹ x³ dx = 1/6, car x³ = x² × x (I-lin, face « produit »). Indices : « Pour x = 1/2, compare x³ et x². » ; « L'intégrale d'un produit est-elle le produit des intégrales ? » |

### Partie 7 · Aires et moyenne (scène `aire`, jeux `para1`, `x3`, `moy`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `aire-ua` · Q (`sexp 1.3.3`, `sm 1.4.2`) | « Aires et moyenne » ; « L'unité d'aire » / « ‖i‖ = 2 cm, ‖j‖ = 3 cm » ; un carré unité coté 2 cm × 3 cm. Texte : l'[[unite-aire\|unité d'aire]] (u.a.) est l'aire du rectangle construit sur les unités des deux axes. Une intégrale donne des u.a. | le rectangle unité coté « 6 cm² » ; `apres` : « On convertit à la toute fin. Avec « unité : 1 cm » sur les deux axes, 1 u.a. = 1 cm². » | « Une aire de 5 u.a. vaut… » ✓ 30 cm² · ✗ 10 cm² (I-ua) · ✗ 25 cm² (I-ua, face « somme des unités »). Indices : « Combien de cm² dans 1 u.a. ? » (les deux) |
| 29 `aire-signe` · Q (`sexp 1.3.3`, `sm 1.4.2`) · figure-clé | la parabole descendue, la région sous l'axe sur [0 ; 1] de `signe-integrale` ; l'intervalle s'étend à [0 ; 2], la partie au-dessus de l'axe **non hachurée**. Texte : « Une aire est positive. Découpe où f change de signe, prends l'opposé des morceaux négatifs. » Et f(x) = x² − 1, F(x) = x³/3 − x : F(0) = 0, F(1) = −2/3, F(2) = 2/3. | la région « + » ; `apres.tex` : 2/3 + (2/3 − (−2/3)) = 2/3 + 4/3 = 2 ; `html`, renvoi cité : Bac 2019, sciences mathématiques, exercice 4, I 5-c (0,5) : « Calculer en fonction de $\alpha$, en $cm^2$, l'aire du domaine plan limité par la courbe $(C)$ et les droites d'équations respectives : $y = 0$, $x = 0$ et $x = \alpha$ » (`fonction-exponentielle.md` l. 38), « f ≤ 0 sur [0, α] (question 5-a) : l'aire est −∫₀^α f. » | « L'aire entre la courbe, l'axe des abscisses et les droites x = 0, x = 2 ? » ✓ 2 u.a. · ✗ 2/3 u.a. (I-sig ; B-2c) · ✗ 4/3 u.a. (B-2c, face « morceau oublié »). Retour (2/3) : « 2/3, c'est ∫₀² f : le morceau sous l'axe a retranché son aire au lieu de l'ajouter. » Indices : « ∫₀² f compte-t-il le morceau sous l'axe en positif ? » ; « Il y a deux morceaux. Les as-tu comptés tous les deux ? » |
| 30 `entre-courbes` · Q (`sexp 1.3.3`, `sm 1.4.2`) · jeu `x3` | « Entre deux courbes » / « y = x et y = x³ sur [0 ; 1] » ; les deux courbes, rien de hachuré. Texte : si f ≥ g sur [a ; b], l'aire entre leurs courbes et les droites x = a, x = b vaut ∫ₐᵇ (f − g)(x) dx. Sur [0 ; 1], x − x³ = x(1 − x²) ≥ 0. | la région hachurée ; `apres.tex` : [x²/2 − x⁴/4]₀¹ = 1/2 − 1/4 = 1/4. | « L'aire ? » ✓ 1/4 u.a. · ✗ −1/4 u.a. (B-2c, face « ordre ») · ✗ 3/4 u.a. (+9). Indices : « Une aire peut-elle être négative ? Quelle courbe est au-dessus ? » ; « La région est-elle sous les deux courbes à la fois ? » |
| 31 `moyenne` · Q (`sexp 1.3.2` [DÉDUIT], `sm 1.4.1` [DÉDUIT]) · jeu `moy` | « La valeur moyenne » / « f(x) = x² sur [0 ; 3] » ; la région hachurée, « aire 9 u.a. ». Texte : la [[valeur-moyenne\|valeur moyenne]] de f sur [a ; b] (a < b) est μ = (1/(b − a)) ∫ₐᵇ f(x) dx : la hauteur du rectangle de base [a ; b] qui a la même aire. | le rectangle de hauteur 3 sur [0 ; 3] ; `apres` : « 3 est entre f(0) = 0 et f(3) = 9 : la moyenne n'est pas le milieu des valeurs aux bornes. » | « μ = ? » ✓ 3 · ✗ 9 (I-moy) · ✗ 9/2 (+10). Indices : « L'aire 9 est celle d'un rectangle de base 3. Sa hauteur ? » ; « 9/2 est la moyenne de f(0) et f(3). La courbe est-elle une droite ? » |

### Partie 8 · Retour à l'énigme (scène `aire`, jeux `arch`, `arch2`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 32 `retour-segment` · D puis Q | entièrement rédigée au §5.3 | | |
| 33 `retour-large` · P | « Plus large » / « la corde de 0 à 2 » ; y = x² sur [0 ; 2], la corde y = 2x, le triangle de sommet (1 ; 1), sans valeur. Texte : « Archimède l'affirme pour tout segment. » | `seq` : le triangle, « aire 1 » ; le segment, `apres.tex` : ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3 ; « 4/3 ÷ 1 = 4/3 ». `fort` : « 4/3 pour tout segment : deux primitives remplacent une infinité de triangles. » | « Ici, le segment vaut… » « 4/3 du triangle » · « 8/3 du triangle » · « 16/3 du triangle ». Retours : « Pari noté. Calcule. » (les trois) ; après le `seq`, selon le pari : (8/3, 16/3) « Le segment et le triangle grandissent tous deux par 8 : le rapport ne bouge pas. » Leurre principal : 8/3 (+17) |

### Partie 9 · Au bac (§7 ; scène `aire`, jeux `bac24`, `bac20` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 34 `bac` · Q (`sexp 1.3.3`, `sm 1.4.2`) | « Au bac » ; scène : titre « Bac 2024, session normale », sous-titre « Problème, partie I, question 3 », les deux courbes sans région ; panneau : la question citée (§7.1), l'encadré « admis ici », la phrase sur la virgule, et « ici, u et v sont les lettres du sujet ». | `apres` : « On écrit l'aire entre deux courbes : celle du dessus moins celle du dessous, sur [0, 1]. » | « Premier geste ? » ✓ écrire l'aire ∫₀¹ (eˣ − x) dx, car eˣ − x > 0 sur [0, 1] (question 2) · ✗ écrire l'aire ∫₀¹ (x − eˣ) dx, dans l'ordre de l'énoncé, u puis v (B-2c, face « ordre ») · ✗ écrire l'aire ∫₀¹ eˣ dx, l'aire sous la courbe (𝒞_u) (+16). Indices : « Laquelle des deux courbes est au-dessus ? La question 2 le dit. » ; « La région est-elle limitée par l'axe des abscisses, ou par (𝒞_v) ? » |
| 35 `bac-calc` · D commenté, une ligne choisie | les lignes 1 à 3 du §7.1 ; barème 0,5 cité | lignes 5 ; la région hachurée, « e − 3/2 u.a. ≈ 1,22 u.a. » | « La ligne suivante ? » (ligne 4) ✓ (e¹ − 1/2) − (e⁰ − 0) = e − 3/2 · ✗ (e¹ − 1/2) − (0 − 0) = e − 1/2 (+11) · ✗ (e⁰ − 0) − (e¹ − 1/2) = 3/2 − e (I-cb, face « F(a) − F(b) »). Indices : « Que vaut e⁰ ? » ; « Une aire peut-elle être négative ? Quelle borne vient en premier ? » |
| 36 `bac-2` · Q (`sexp 1.2.15`, `sm 1.3.8`) | titre « Bac 2020, session normale », sous-titre « Exercice 3, question 2 » ; panneau : g et les questions 2-a, 2-b citées, l'encadré (§7.2) ; la ligne 1 écrite ; g non tracée. | `apres` : la ligne 3, G′(x) = 2√x − 2 − ln x = g(x) | « La ligne de G′(x) ? » ✓ G′(x) = 1 × (−1 + (4/3)√x − ln x) + x × (2/(3√x) − 1/x) · ✗ G′(x) = 1 × (2/(3√x) − 1/x) (+12, face « (uv)′ = u′v′ ») · ✗ G′(x) = 1 × (−1 + (4/3)√x − ln x) (+12, face « (uv)′ = u′v »). Les deux leurres mènent à G′ ≠ g (B3). Indices : « (uv)′ = u′v + uv′. As-tu les deux termes ? » (les deux) |
| 37 `bac-2-calc` · Q (`sexp 1.3.1`, `sm 1.4.1`) | les trois lignes de 2-a ; « b) ∫₁⁴ g(x) dx = G(4) − G(1) » écrit. | `apres` : la ligne 5, G(1) = 1 × (−1 + 4/3 − 0) = 1/3 | « La ligne de G(4) ? » ✓ G(4) = 4(−1 + 8/3 − ln 4) = 20/3 − 4 ln 4 · ✗ G(4) = 4(−1 + 16/3 − ln 4) = 52/3 − 4 ln 4 (+13, face « √4 lu 4 ») · ✗ G(4) = −1 + 8/3 − ln 4 = 5/3 − ln 4 (+13, face « facteur x oublié »). Indices : « Que vaut √4 ? » ; « G(x) = x × (…). Que vaut le premier facteur en 4 ? » |
| 38 `bac-2-fin` · Q (`sexp 1.3.1`, `sm 1.4.1`) | les cinq lignes. | g tracée sur [1, 4], la région hachurée ; « ≈ 0,79 » ; barème « 2-a : 0,75 ; 2-b : 0,75 » cité | « La conclusion ? » ✓ ∫₁⁴ g(x) dx = 20/3 − 4 ln 4 − 1/3 = 19/3 − 4 ln 4 · ✗ ∫₁⁴ g(x) dx = G(1) − G(4) = 4 ln 4 − 19/3 (I-cb, face « F(a) − F(b) ») · ✗ ∫₁⁴ g(x) dx = G(4) = 20/3 − 4 ln 4 (I-cb, face « F(a) oublié »). Indices : « F(b) − F(a) : quelle borne en premier ? » ; « G(1) vaut-il 0 ? Relis la ligne 5. » |

### Partie 10 · Programme SM (scène `aire`, jeu `fam`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 39 `sm-puissance` · Q (`sm 1.3.8`, `1.3.15`) | « Programme SM » ; « f(x) = x^{1/3} » / « sur ]0 ; +∞[ » ; texte : « Programme SM. En PC et SVT, les puissances réelles ne sont pas à ton programme. » ; bouton « Passer à la suite → » ; « Pour r réel, r ≠ −1 : (x^{r+1})′ = (r + 1) x^r sur ]0 ; +∞[. » | `apres.tex` : ((3/4) x^{4/3})′ = x^{1/3} ; « une primitive de x^r : x^{r+1}/(r + 1) ; de u′u^r : u^{r+1}/(r + 1), u > 0 ». | ✓ (3/4) x^{4/3} · ✗ (1/3) x^{−2/3} (I-pd) · ✗ 3 x^{4/3} (+14). Indices : « (1/3)x^{−2/3} est la dérivée de x^{1/3}. » ; « On divise par r + 1 = 4/3, pas par r. » |
| 40 `sm-arctan` · Q (`sm 1.3.8`, `1.4.1`) | « f(x) = 1/(1 + x²) » / « sur [0 ; 1] » ; texte : « arctan′(x) = 1/(1 + x²) (leçon sur la fonction réciproque). » | la région hachurée ; `apres.tex` : arctan 1 − arctan 0 = π/4. Aucun sujet nommé ni cité à l'écran (la forme vient de SM 2024 R, 1-a, dans le sas : §9.3 point 8) | « ∫₀¹ dx/(1 + x²) = ? » ✓ π/4 · ✗ ln 2 (+15) · ✗ −1/2 (+4 : f(1) − f(0)). Indices : « Pour u′/u, il faudrait 2x au numérateur. Y est-il ? » ; « On évalue une primitive aux bornes, pas f. » |

### Partie 11 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 41 `q1` · V · copie fautive | « Une copie : “f(x) = x − 2. ∫₀² f(x) dx = −2, donc l'aire du domaine limité par la courbe, l'axe des abscisses et les droites x = 0 et x = 2 vaut −2 u.a.” Son erreur ? » | | ✓ f ≤ 0 sur [0 ; 2] : l'aire est l'opposé, 2 u.a. · ✗ aucune : l'aire est l'intégrale (I-sig) · ✗ l'intégrale vaut 2 : F(0) − F(2) (I-cb, face « F(a) − F(b) ») |
| 42 `q2` · V · copie fautive | « Une copie : “∫₀¹ 2x(x² + 1) dx = (∫₀¹ 2x dx) × (∫₀¹ (x² + 1) dx) = 1 × 4/3 = 4/3.” Son erreur ? » | `apres` : « 2x(x² + 1) = u′u : une primitive est (x² + 1)²/2, et l'intégrale vaut 2 − 1/2 = 3/2. » | ✓ l'intégrale d'un produit n'est pas le produit des intégrales · ✗ aucune : c'est la linéarité (I-lin, face « produit ») · ✗ ∫₀¹ (x² + 1) dx vaut 2, pas 4/3 (S-calc) |
| 43 `q3` · V · copie fautive | « Une copie : “La primitive de f(x) = 2x + 3 sur ℝ qui s'annule en 1 est F(x) = x² + 3x.” Son erreur ? » | | ✓ F(1) = 4 : il faut F(x) = x² + 3x − 4 · ✗ aucune : une primitive s'écrit sans constante (B-cst) · ✗ il faut F(x) = x² + 3x − 5 : on retire f(1) = 5 (+4) |
| 44 `fin` · `end` | sept lignes : une primitive de f a pour dérivée f, et se vérifie en la dérivant ; deux primitives diffèrent d'une constante, qu'une condition fixe ; les formules : une dérivée lue à l'envers, constante ajustée ; ∫ₐᵇ f = F(b) − F(a), n'importe quelle primitive ; sous l'axe, l'intégrale est négative, l'aire est positive ; linéarité, Chasles, positivité et ordre, jamais de règle du produit ; aire entre deux courbes : celle du dessus moins celle du dessous, en u.a., puis en cm². Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `aire-borne` · pari de prédiction, figure-clé (étape 4)

- **Partie** : L'aire qui grandit. **Scène** `aire`, `set: { f: 'para', cb: 1, chord: 0, tri: 0, reg: 1,
  xb: 1, lect: 0, mv: 0 }`. Titre « Sous la parabole » ; sous-titre « y = x², depuis 0 ». Repère
  x ∈ [−0,3 ; 2,4], y ∈ [−0,5 ; 4,5], gradué ; la parabole ; la région de 0 à 1 hachurée ; la borne
  marquée « x = 1 » ; **aucune valeur d'aire**. Avant : la fin de `archimede-curseur` (les deux questions
  ouvertes).
- **Texte** : « Note A(x) l'aire sous la parabole, de 0 à x. » « La borne passe de 1 à 2. »
- **Question** (`BET`) : « L'aire A… » Trois options de même forme (un facteur) :
  1. « double » · fb : « La largeur double, mais la courbe monte aussi : en 2, elle atteint 4. Regarde. »
  2. « est multipliée par 4 » · fb : « La hauteur au bout est multipliée par 4, mais la largeur double
     aussi. Regarde. »
  3. « est multipliée par 8 » · fb : « Oui : la région de 0 à 2 est celle de 0 à 1, étirée par 2 en
     largeur et par 4 en hauteur. Regarde. »
  Longueurs 6 / 22 / 22 (A5 ne vise que les questions à bonne réponse ; aucune option ne se distingue
  par sa forme).
- **Révélation** : `xb` 1 → 2 en 2 400 ms ; la région suit ; la lecture « A(x) ≈ … » défile ; arrêt :
  « A(1) ≈ 0,33 ; A(2) ≈ 2,67 » ; puis `mv` 0 → 1 : la copie de la région de 0 à 1, étirée ×2 en largeur
  et ×4 en hauteur, se pose exactement sur la région de 0 à 2, étiquette « aire × 8 » (mécanisme de `mv`
  dans `hyper`).
- **Après** (`html`) : « A(2) vaut huit fois A(1). L'aire ne suit ni la largeur seule, ni la hauteur
  seule : elle dépend de toute la courbe. D'où viennent 0,33 et 2,67 ? Regarde à quelle vitesse elle
  grandit. »
- Conceptions : (1) **I-naif**, leurre principal (l'aire lue comme celle d'un rectangle) ; (2) +3. Le pari
  revient à `famille-nom` (A(x) = x³/3 donne 1/3 et 8/3).

### 5.2 `signe-integrale` · pari de prédiction, figure-clé (étape 22)

- **Partie** : L'intégrale. **Scène** `aire`, `set: { f: 'para1', dy: 0, reg: 0, F: 0, sg: 0 }`. Titre
  « Descendre la parabole » ; sous-titre « f(x) = x² − 1 sur [0 ; 1] ». Repère x ∈ [−0,3 ; 2,4],
  y ∈ [−1,5 ; 3,5]. Avant : `calcul` (autre jeu) ; la scène repart de la parabole de `integrale-nom`, puis
  `seq` d'entrée : `dy` 0 → −1 (la parabole descend de 1) ; aucune région.
- **Texte** : « Descends la parabole de 1 : f(x) = x² − 1. Sur [0 ; 1], sa courbe est sous l'axe des
  abscisses. » « Une primitive : x³/3 − x. »
- **Question** (`BET`) : « ∫₀¹ (x² − 1) dx est… » Trois options de même forme (un signe) :
  1. « positive » · fb : « C'est le réflexe “une intégrale est une aire”. Le calcul dit autre chose :
     regarde. »
  2. « négative » · fb : « Oui : F(1) − F(0) = 1/3 − 1 = −2/3. F descend, puisque F′ = f < 0. »
  3. « nulle » · fb : « Il faudrait des morceaux au-dessus et au-dessous qui se compensent. Sur [0 ; 1],
     la courbe reste sous l'axe. Regarde. »
  Longueurs 8 / 8 / 5.
- **Révélation** : `reg` 0 → 1 : la région entre la courbe et l'axe sur [0 ; 1], classe des morceaux
  négatifs, signe « − » au centre ; puis `F` 0 → 1 : la courbe de F(x) = x³/3 − x, qui descend de (0 ; 0)
  à (1 ; −2/3), les deux points étiquetés ; la ligne « F(1) − F(0) = −2/3 ».
- **Après** (`tex`) : f ≤ 0 sur [a ; b], a ≤ b ⇒ ∫ₐᵇ f(x) dx ≤ 0 ; (`html`) « L'aire de cette région
  est l'opposé : 2/3 u.a. Une intégrale peut être négative ; une aire, jamais. » `fort` : « Sous l'axe,
  l'intégrale est négative ; l'aire est son opposé. »
- Conceptions : (1) **I-sig** (B-aire), leurre principal ; (3) B-2c, face « compensation » (des morceaux
  de signes contraires crus présents sans regarder la courbe). Le pari revient à `aire-signe` (même parabole, intervalle élargi) et à `q1`.

### 5.3 `retour-segment` · dérivation avec une ligne choisie (étape 32)

- **Partie** : Retour à l'énigme. **Scène** `aire`, `set: { f: 'arch', chord: 1, tri: 1, n: 1, seg: 0,
  lect: 0 }` : la parabole sur [0 ; 1], la corde, le triangle OBM au trait ; **aucune valeur, aucun
  étage**. Avant : `moyenne` (autre jeu).
- **Texte** (dépend du pari `archimede-pari`) : « Deux questions restaient : pourquoi 4/3 ? et sans une
  infinité de triangles ? » puis, selon le pari : (0) « Tu avais parié sur un tiers de plus : voici
  pourquoi, en deux lignes. » ; (1) « Tu avais parié sur la moitié de plus : les étages s'arrêtaient sous
  1,34. Voici pourquoi. » ; (2) « Tu avais parié sur le double : les étages s'arrêtaient sous 1,34. Voici
  pourquoi. » ; sinon « Voici pourquoi. »
- **`deriv`** :
  1. segment = ∫₀¹ (x − x²) dx · r : « sur [0 ; 1], la corde est au-dessus : x − x² = x(1 − x) ≥ 0 »
  2. = [x²/2 − x³/3]₀¹ · r : « une primitive de x − x² »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « La ligne suivante ? »
  1. ✓ « = 1/2 − 1/3 = 1/6 » · fb : « Oui : F(1) − F(0), et F(0) = 0. Le segment vaut 1/6 u.a. »
  2. ✗ « = 1/2 + 1/3 = 5/6 » · fb : « 5/6 dépasse l'aire sous la corde, qui vaut 1/2 : l'aire sous la
     parabole se retranche. » · indice : « Le segment, c'est l'aire sous la corde moins l'aire sous la
     parabole. Quel signe entre les deux ? »
  3. ✗ « = 1/3 − 1/2 = −1/6 » · fb : « C'est l'opposé : tu as retranché la corde à la parabole. La
     corde est au-dessus : x − x². » · indice : « Une aire peut-elle être négative ? Laquelle des deux
     courbes est au-dessus ? »
  Longueurs 13 / 13 / 14. Aucun leurre n'est réfuté par l'écran : aucune valeur d'aire n'est affichée.
- **Après** : `seq` : le segment hachuré, « 1/6 » ; le triangle coloré, « 1/8 » ; `html` : « Le triangle :
  le segment vertical en x = 1/2 mesure 1/2 − 1/4 = 1/4 ; il coupe le triangle en deux triangles de base
  1/4 et de hauteur 1/2 : 2 × (1/2 × 1/4 × 1/2) = 1/8. Et 1/6 ÷ 1/8 = 8/6 = 4/3. » `fort` : « 4/3 : le
  nombre d'Archimède, en deux lignes. »
- Conceptions : (2) +9 ; (3) B-2c (face « ordre »). Retour au pari `archimede-pari` par le texte ; la
  question « pour tout segment ? » passe à `retour-large`.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/calcul-integral/items.yaml` (I-, préfixe `mc.math.maths_calcul_integral.`) ; bible
A9 (B-) ; ajoutées ici (+) ; erreurs de calcul (S-). **Cette table est la liste « conception → étape » à
rendre avec la leçon.** Les ids à plusieurs faces portent une « face » nommée, pour que chacune ait son
étape.

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| B-cst | oublier la constante ; « la » primitive | bible A9 | `constante` (pari, principal), `q3` ; gabarit 4 |
| B-aire = I-sig | « l'intégrale est une aire » même quand f < 0 | bible A9 ; items `integrale-signee-vs-aire` (l. 56) | `signe-integrale` (pari, principal), `aire-signe`, `q1` ; gabarit 7 |
| B-2c | l'aire entre deux courbes sans découper, ou dans le mauvais ordre | bible A9 | faces « sans découper » : `aire-signe` (2/3, 4/3) ; « ordre » : `entre-courbes` (−1/4), `retour-segment` (−1/6), `bac` ; gabarit 7 |
| I-ua = B-ua | unité d'aire mal convertie | bible A9 ; items `conversion-unites-aire` (l. 121) | `aire-ua` (10 cm², 25 cm²) ; gabarit 7 |
| I-pd | primitive et dérivée confondues (dériver au lieu de primitiver ; la vitesse de l'aire prise pour la pente de f ; vérifier en dérivant f) | items `primitive-vs-derivee` (l. 13) | `bande` (2x), `verifier`, `usuelles`, `inverse-carre`, `rappel`, `produit` (1), `sm-puissance` ; gabarits 1, 3 |
| I-cb | évaluation aux bornes : F(a) − F(b) ; F(a) oublié ; la constante crue changer l'intégrale | items `constante-et-bornes` (l. 24) | `constante-bornes`, `calcul` (−4), `bac-calc`, `bac-2-fin`, `q1` ; gabarit 5 |
| I-lin | linéarité mal appliquée : faces « produit » (∫fg = ∫f · ∫g) et « coefficient » | items `linearite-abusive` (l. 35) ; consigne de la séance | `uprime-un`, `uprime-eu`, `linearite`, `produit` (1/4), `ordre`, `q2` ; gabarits 2, 6 |
| I-ch | Chasles mal appliquée : addition, orientation | items `chasles-mal-appliquee` (l. 46) | `chasles`, `positivite` (« nul ») ; gabarit 6 |
| I-hyp | positivité ou ordre appliqués sans a ≤ b | items `hypothese-non-verifiee` (l. 100) | `positivite` ; gabarit 6 |
| I-moy | valeur moyenne sans diviser par b − a | items `valeur-moyenne-mal-normalisee` (l. 77) | `moyenne` ; gabarit 8 |
| I-naif | l'aire sous une courbe estimée par un raccourci géométrique | items `aire-naive-geometrique` (l. 111) | `archimede-pari` (pari, principal), `aire-borne` (pari, principal) |
| I-abs | primitive de u′/u : valeur absolue ou intervalle oubliés | items `u-sur-u-absolue-ou-intervalle-oubliee` (l. 213) | `uprime-u` ; gabarit 2 |
| I-uder | primitive de u′/u : u′ primitivé à la place de u (ln(u′)) | items `u-sur-u-derivee-au-lieu-de-u` (l. 228) | gabarit 2 seulement (la forme ln(2x) d'un leurre d'étape serait non définie sur l'intervalle, ce qui la réfuterait à vue) |
| I-u2 | u′/u et u′/u² confondus | items `u-sur-u-vs-u-sur-u2` (l. 240) | `uprime-u` ; gabarit 2 |
| I-fac | facteur constant non ajusté | items `facteur-constant-non-ajuste` (l. 266) | `uprime-eu` ; gabarit 2 |
| I-un | primitive de u′uⁿ ou de xⁿ : exposant seul, facteur non ajusté | items `u-puissance-n-facteur-non-ajuste` (l. 322) | `usuelles` (x⁵) ; gabarits 1, 2 |
| I-cond | la constante non isolée : C = y₀ | items `condition-constante-non-isolee` (l. 358) | `condition` ; gabarit 4 |
| +1 | la dérivée de la puissance écrite à la place de la primitive ((uⁿ)′ confondu avec la primitive) | ajoutée (consigne) | `uprime-un` (6x(x² + 1)²) ; gabarit 2 |
| +2 | la primitive de 1/x² prise pour ln | ajoutée (consigne) | `inverse-carre` ; gabarit 1 |
| +3 | l'aire crue proportionnelle à la hauteur au bout | ajoutée | `aire-borne` (× 4) |
| +4 | f évaluée là où il faut F (condition, intégrale) | ajoutée | `condition`, `calcul`, `sm-arctan`, `q3` ; gabarits 4, 5 |
| +5 | une primitive vérifiée par des valeurs en un point | ajoutée | `verifier` ; gabarit 3 |
| +7 | les primitives en nombre fini, ou différentes d'un facteur | ajoutée | `constante` (deux), `rappel` (7x³ − 7x) |
| +8 | l'ordre des puissances sur [0 ; 1] lu à l'envers | ajoutée | `ordre` |
| +9 | l'aire entre deux courbes prise pour la somme des aires | ajoutée | `entre-courbes` (3/4), `retour-segment` (5/6) ; gabarit 7 |
| +10 | la valeur moyenne prise pour la moyenne des valeurs aux bornes | ajoutée | `moyenne` ; gabarit 8 |
| +11 | e⁰ lu 0 | ajoutée | `bac-calc` |
| +12 | (uv)′ = u′v′, ou (uv)′ = u′v | ajoutée (relève de la dérivation) | `bac-2` ; gabarit 3 |
| +13 | une valeur mal calculée en une borne (√4 lu 4 ; facteur x oublié) | ajoutée | `bac-2-calc` |
| +14 | primitive de x^r : division par r au lieu de r + 1 | ajoutée | `sm-puissance` ; gabarit 9 |
| +15 | u′/u forcé sans u′ au numérateur | ajoutée | `sm-arctan` ; gabarit 9 |
| +16 | l'aire entre deux courbes réduite à l'aire sous celle du dessus | ajoutée | `bac` ; gabarit 7 |
| +17 | le rapport d'Archimède cru dépendre de la largeur | ajoutée | `retour-large` (pari, principal) |
| +18 | le taux d'accroissement pris pour la fonction (A(x) = f(x)) | ajoutée, comme le pilote `logarithme` | `bande` |
| S-u′, S-exp, S-calc | erreurs de dérivation et de calcul de prérequis | ajoutées | `sav-test`, `q2` |

**Un leurre principal par pari** (B5) : `archimede-pari` I-naif ; `aire-borne` I-naif ; `constante`
B-cst ; `signe-integrale` B-aire ; `retour-large` +17. **Deux paris partagent I-naif** ; si la relecture
veut une conception par pari, `aire-borne` passe sur +3 (« × 4 ») comme leurre principal.

**Toutes les conceptions de la bible A9 qui relèvent de cette leçon ont leur étape** ; « IPP mal
choisie » va à la leçon B. **Les conceptions de la consigne** : oublier la constante (B-cst),
∫ = aire même quand f < 0 (B-aire), (uⁿ)′ confondu avec la primitive (+1), 1/x² ↔ ln (+2),
∫(fg) = ∫f · ∫g (I-lin, face « produit »), signe de F(b) − F(a) inversé (I-cb), unité d'aire (I-ua) :
chacune est le leurre d'au moins une question. **Laissées aux leçons B et C** : `ipp-mauvais-choix-ou-signe`,
`inegalite-moyenne-sans-longueur`, les `volume-*`, `fonction-cumulee-confondue-avec-f`, les `riemann-*`,
`trig-facteur-chaine-ou-signe-oublie` (§10 point 5).

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot depuis les fichiers cités ; rien ici ne les reformule.

### 7.1 L'exemple commenté : SExp 2024, session normale, problème, partie I, question 3 (0,5 point)

Statut « vérifié (corrigé sur re-lecture) » (`fonction-logarithme.md` l. 155). Texte affiché, copié de
l. 169 et 173 : « **Partie I :** On considère les deux fonctions $u$ et $v$ définies sur $\mathbb{R}$ par :
$u(x) = e^x$ et $v(x) = x$ » ; « 3. (0,5) Calculer l'aire de la partie du plan délimitée par la courbe
$(\mathcal{C}_u)$, la courbe $(\mathcal{C}_v)$ et les droites d'équations $x = 0$ et $x = 1$ ». Et, pour
situer, l. 172 : « 2. (0,25) Justifier graphiquement que $e^x - x > 0$ pour tout $x$ de $\mathbb{R}$ ».

**Encadré « admis ici »** : « La question 2 est supposée traitée : eˣ − x > 0 sur ℝ. Une primitive de eˣ
est eˣ ; e⁰ = 1. Le repère est orthonormé, sans unité donnée en cm (l. 171) : le résultat est en u.a. »

- `bac` : le premier geste (Q, §4).
- `bac-calc` (D commenté, une ligne choisie, B3) :
  1. sur [0, 1], eˣ − x > 0 · r : question 2 ; (𝒞_u) est au-dessus de (𝒞_v)
  2. A = ∫₀¹ (eˣ − x) dx u.a. · r : l'aire entre deux courbes, celle du dessus moins celle du dessous
  3. une primitive de x ↦ eˣ − x est x ↦ eˣ − x²/2 · r : linéarité ; table des primitives
  4. **choisie** : A = (e¹ − 1/2) − (e⁰ − 0) = e − 3/2 · r : F(1) − F(0), e⁰ = 1
  5. A = e − 3/2 u.a. (≈ 1,22 u.a.)
  Barème : « question 3 : 0,5 point (barème imprimé du sujet) ». Les deux leurres de la ligne 4 concluent
  e − 1/2 et 3/2 − e (négatif) : faux (B3).

### 7.2 Le second exemple, que l'élève complète : SExp 2020, session normale, exercice 3, question 2 (0,75 + 0,75 point)

Statut « vérifié » (`limites-continuite.md` l. 42). Texte affiché, copié de l. 68, 74 et 75 : « On
considère la fonction numérique $g$ définie sur $]0,+\infty[$ par $g(x) = 2\sqrt{x} - 2 - \ln x$ » ;
« 2. a) (0,75) Montrer que la fonction $G : x \mapsto x\left(-1 + \dfrac{4}{3}\sqrt{x} - \ln x\right)$ est
une primitive de $g$ sur $]0,+\infty[$ » ; « b) (0,75) Calculer l'intégrale $\displaystyle\int_1^4 g(x)\,dx$ ».

**Encadré « admis ici »** : « (√x)′ = 1/(2√x) ; (ln x)′ = 1/x ; (uv)′ = u′v + uv′ ; √4 = 2 ; ln 1 = 0. »

Lignes : 1. G = uv avec u(x) = x et v(x) = −1 + (4/3)√x − ln x (donnée) ; 2. **choisie** (`bac-2`) G′(x) ;
3. G′(x) = −1 + (4/3)√x − ln x + (2/3)√x − 1 = 2√x − 2 − ln x = g(x) (donnée) ; 4. **choisie**
(`bac-2-calc`) G(4) ; 5. G(1) = 1/3 (donnée) ; 6. **choisie** (`bac-2-fin`) la conclusion. L'élève choisit
trois lignes. **B3, ligne par ligne** : à `bac-2`, les deux leurres mènent à G′ ≠ g ; à `bac-2-calc` et
`bac-2-fin`, les leurres donnent des valeurs fausses (§9.1). Barème : « 2-a : 0,75 point ; 2-b : 0,75 point
(barème imprimé du sujet) ».

### 7.3 Les questions de primitive, d'intégrale, d'intégration par parties, d'aire et de valeur moyenne, telles qu'elles tombent

Statut : « vérifié » pour tous les fichiers cités (`docs/sujets/maths/` : sur chaque entrée ;
`_incoming/` : en tête de chaque exercice). Les sujets de `_incoming/` ne sont pas sortis du sas : **aucun
n'est affiché dans les étapes** ; ils ne donnent que la forme des gabarits (§9.3 point 8).

| Sujet | Question, mot pour mot | Fichier | Sert à |
|---|---|---|---|
| SExp 2018 N, problème, II 6-a (0,5) | « Montrer que la fonction $H : x \mapsto \left(x^{2} + 2x + 2\right)e^{-x}$ est une primitive de la fonction $h : x \mapsto -\,x^{2}\,e^{-x}$ sur $\mathbb{R}$ puis en déduire que $\displaystyle\int_{0}^{1} x^{2}e^{-x}\,dx = \dfrac{2e - 5}{e}$ » | `_incoming/maths-sexp-2018-n.md` l. 449 | gabarits 3, 5 (forme) |
| SExp 2018 N, problème, II 6-b (0,75) | « A l'aide d'une intégration par parties montrer que $\displaystyle\int_{0}^{1} x e^{-x}\,dx = \dfrac{e - 2}{e}$ » | idem, l. 451 | leçon B |
| SExp 2018 N, problème, II 6-c (0,75) | « Calculer en $cm^{2}$ l'aire du domaine plan limité par $(C)$ et $(D)$ et les droites d'équations $x = 0$ et $x = 1$ » | idem, l. 453 | gabarit 7(c) (forme) |
| SExp 2019 N, problème, 6-a (0,5) | « Montrer que la fonction $H : x \mapsto x\ln x - x$ est une primitive de la fonction $h : x \mapsto \ln x$ sur $]0,+\infty[$ » | `fonction-logarithme.md` l. 42 | `verifier` ; gabarit 3 |
| SExp 2019 N, problème, 6-b (0,75) | « À l'aide d'une intégration par parties, montrer que $\displaystyle\int_1^e (\ln x)^2\, dx = e - 2$ » | idem, l. 43 | leçon B |
| SExp 2019 N, problème, 6-c (0,5) | « Calculer en $cm^2$ l'aire du domaine plan limité par $(C)$ et $(\Delta)$ et les droites d'équations $x = 1$ et $x = e$ » | idem, l. 44 | gabarit 7(c) |
| SExp 2020 N, exercice 3, 2-a (0,75) | « Montrer que la fonction $G : x \mapsto x\left(-1 + \dfrac{4}{3}\sqrt{x} - \ln x\right)$ est une primitive de $g$ sur $]0,+\infty[$ » | `limites-continuite.md` l. 74 | §7.2 ; gabarit 3 |
| SExp 2020 N, exercice 3, 2-b (0,75) | « Calculer l'intégrale $\displaystyle\int_1^4 g(x)\,dx$ » | idem, l. 75 | §7.2 ; gabarit 5 |
| SExp 2021 N, problème, 5-a (0,5) | « En utilisant une intégration par parties, montrer que $\displaystyle\int_1^e x\ln x\, dx = \dfrac{1 + e^2}{4}$ » | `fonction-logarithme.md` l. 95 | leçon B |
| SExp 2021 N, problème, 5-b (0,5) | « En déduire : $\displaystyle\int_1^e f(x)\, dx$ » (f(x) = 2x ln x − 2x, l. 84) | idem, l. 96 | gabarit 6 (linéarité, forme) |
| SExp 2022 N, exercice 4, 1-a (0,75) | « Vérifier que $x \mapsto xe^x$ est une primitive de la fonction $h$ sur $\mathbb{R}$ ; puis calculer $I = \displaystyle\int_{-1}^0 h(x)\,dx$ » (h(x) = (x + 1)eˣ, l. 23) | `calcul-integral.md` l. 25 | gabarits 3, 5 |
| SExp 2022 N, exercice 4, 1-b (0,75) | « À l'aide d'une intégration par parties calculer $J = \displaystyle\int_{-1}^0 (x+1)^2 e^x\, dx$ » | idem, l. 26 | leçon B |
| SExp 2023 N, problème, 6-a (0,5) | « Vérifier que la fonction $x \mapsto 2x - x\ln x$ est une primitive de la fonction $x \mapsto 1 - \ln x$ sur $[\alpha,1]$ » | `fonction-logarithme.md` l. 143 | gabarit 3 |
| SExp 2023 N, problème, 6-b (1) | « En utilisant une intégration par parties, montrer que $\displaystyle\int_\alpha^1 (1 - \ln x)^2\, dx = 5(1 - \alpha) + \alpha(4 - \ln\alpha)\ln\alpha$ » | idem, l. 144 | leçon B |
| SExp 2023 N, problème, 6-c (0,75) | « Déduire en fonction de $\alpha$ l'aire de la partie du plan délimitée par la courbe $(C_f)$, l'axe des abscisses et les droites d'équations $x = \alpha$ et $x = 1$ » | idem, l. 145 | gabarit 7(c) |
| SExp 2024 N, problème, I-3 (0,5) | « Calculer l'aire de la partie du plan délimitée par la courbe $(\mathcal{C}_u)$, la courbe $(\mathcal{C}_v)$ et les droites d'équations $x = 0$ et $x = 1$ » | idem, l. 173 | §7.1 ; gabarit 7(b) |
| SM 2019 N, exercice 4, I 5-b (0,75) | « Montrer que : $\displaystyle\int_0^\alpha f(x)\,dx = \dfrac{2}{3}\alpha\left(\alpha^2 - 3\right)$, en déduire que : $\dfrac{3}{2} < \alpha \le \sqrt{3}$ » | `fonction-exponentielle.md` l. 37 | gabarit 5 (forme) |
| SM 2019 N, exercice 4, I 5-c (0,5) | « Calculer en fonction de $\alpha$, en $cm^2$, l'aire du domaine plan limité par la courbe $(C)$ et les droites d'équations respectives : $y = 0$, $x = 0$ et $x = \alpha$ » | idem, l. 38 | `aire-signe` (renvoi) ; gabarit 7(c) |
| SM 2017 N, exercice 4, partie 2, 3 (0,5) | « Calculer en $cm^2$, l'aire du domaine plan limité par la courbe $(C)$ et les droites d'équations : $x = 0$, $x = 2$ et $y = 0$. » | `_incoming/maths-sm-2017-n.md` l. 218 | gabarit 7 (forme) |
| SM 2021 N, exercice 1, I 5-a (0,5) | « Calculer $A(t)$ pour tout $t>0$ » (A(t) défini l. 374 : « l'aire du domaine plan limité par $(C_n)$ et les droites d'équations respectives : $y = nx - 2$, $x = 0$ et $x = t$ ») | `_incoming/maths-sm-2021-n.md` l. 376 | gabarit 7(b) (forme) |
| SM 2022 N, exercice 1, D 2-c (0,5) | « Calculer, en $cm^2$, l'aire du domaine plan limité par la courbe $(C)$, l'axe des abscisses, l'axe des ordonnées et la droite d'équation $x = 1$. » | `_incoming/maths-sm-2022-n.md` l. 204 | gabarit 7 (forme) |
| SM 2024 N, exercice 1, 5-b (0,5) | « Montrer que pour tout $x \in [1, +\infty[$, $\ I(x) = \ln(x) - \dfrac{x^2-1}{2x^2}$ et $J(x) = \dfrac{(x-1)^2}{x}$ » (I, J définies l. 158) | `_incoming/maths-sm-2024-n.md` l. 162 | gabarit 5 (forme, u′/u et xⁿ) |
| SM 2024 R, exercice 2, 1-a (0,25) | « Calculer l'intégrale : $\displaystyle\int_0^1 \frac{1}{1+x^2}\, dx$ » | `_incoming/maths-sm-2024-r.md` l. 129 | `sm-arctan` (forme) ; gabarit 9 |
| SM 2025 N, exercice 1, I 5-b (0,5), 5-c (0,25) | « Montrer que : $\displaystyle\int_0^{\frac{1}{2}} f(x)\,dx = \dfrac{1}{\sqrt{e}}\left(\arctan\left(\sqrt{e}\right) - \dfrac{\pi}{4}\right)$ » ; « En déduire l'aire, en $\text{cm}^2$, du domaine plan délimité par $(\Gamma)$, les droites d'équations respectives : $x = 0$, $x = 1$ et $y = 0$ » (repère ‖i‖ = 1 cm, ‖j‖ = 2 cm, l. 184) | `_incoming/maths-sm-2025-n.md` l. 194, 196 | gabarits 7 (conversion orthogonale), 9 (forme) |

**Ce qu'on ne trouve pas** : aucune question qui nomme la « valeur moyenne » dans les sujets transcrits
(recherche « moyenne » dans `docs/sujets/maths/` et dans les sujets de maths de `_incoming/` : aucune ; la
forme la plus proche, ℓ = (1/β)∫₀^β F⁻¹(t) dt, SM 2024 N, exercice 2, 2-a, `_incoming/maths-sm-2024-n.md`
l. 310, ne la nomme pas) ; aucune primitive de cos ou sin ; aucune question « déterminer la primitive qui
vaut y₀ en x₀ » (la forme du gabarit 4 vient de l'ancienne leçon, son champ `sujet` le dit). Le geste le
plus fréquent en SExp est **« montrer que F est une primitive de f », puis « calculer ∫ »** (2018, 2019,
2020, 2022, 2023). Aucune phrase sur ce que « le correcteur » fait.

---

## 8. Les exercices générés (`components/pilote/exercices/primitives.js`), neuf gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6), chaque
question `sujet`. **Formulations** : celles des sujets (« Montrer que la fonction F est une primitive de f
sur I » ; « Calculer l'intégrale » ; « Calculer l'aire du domaine plan limité par … ») et, pour les
primitives, celles des capacités (« Déterminer une primitive de f sur I »). **Rejet général** : tirage rejeté
si un leurre égale la réponse ou un autre leurre (10⁻⁹ près). **Saisie** : QCM partout (des expressions).
**Niveaux** : H1, H2, H3 des cadres (`maths-sexp.yaml` l. 23-25, `maths-sm.yaml` l. 21-23), tenus par les
poids de tirage ci-dessous ; classement [DÉDUIT], à relire.

| # | id | Niveau | Tirage, réponse | Capacités | Pièges (id) |
|---|---|---|---|---|---|
| 1 | `primitive-usuelle` | H1 | f = a xⁿ + b x^m (a, b ∈ {−5…5}∖{0}, n, m ∈ {0…5}), ou k/x², k/√x, k eˣ, k/x (k ∈ {1…6}) sur l'intervalle de la table. « Déterminer une primitive de f sur I. » | `sexp 1.2.14` ; `sm 1.3.8` | la dérivée de f (I-pd) ; xⁿ⁺¹ sans 1/(n + 1) (I-un) ; k ln x pour k/x² (+2) ; √x/2 pour 1/√x (I-fac). **Rejet** : n = 0 quand le leurre I-un retombe juste |
| 2 | `primitive-composee` | H2 | u ∈ {px + q (p ∈ {−3, −2, 2, 3}, q ∈ {−4…4}), x² + c (c ∈ {1, 2, 3})} ; formes u′uⁿ (n ∈ {2, 3, 4}), u′/u, u′/u², u′/√u, u′e^u, multipliées par k (k ∈ {1…6}, une fois sur deux k ≠ coefficient de u′) ; I un intervalle où u ≠ 0 (u > 0 pour √u), une fois sur trois où u < 0 pour u′/u. « Déterminer une primitive de f sur I. » | `sexp 1.2.15` ; `sm 1.3.8` | facteur non ajusté (I-fac, I-un) ; (uⁿ)′ écrite (+1) ; primitive facteur par facteur (I-lin) ; ln(u′) (I-uder) ; −1/u pour u′/u et ln\|u\| pour u′/u² (I-u2) ; ln u quand u < 0 sur I (I-abs). **Rejet** : I contient un zéro de u |
| 3 | `verifier-primitive` | H1 | F ∈ {P(x)e^{±x} (P de degré ≤ 2), x ln x − x, (ax + b) ln x, x(α + β√x − ln x)}, f = F′ calculée. « Montrer que la fonction F est une primitive de f sur I » (forme SExp 2018 II 6-a, 2019 6-a, 2020 2-a, 2022 1-a, 2023 6-a) : l'élève choisit la première ligne de F′, puis la conclusion | `sexp 1.2.15` ; `sm 1.3.8` | dériver f au lieu de F (I-pd) ; (uv)′ = u′v′ ou u′v (+12) ; comparer F(x₀) et f(x₀) (+5). **Rejet** : une ligne leurre égale f |
| 4 | `primitive-condition` | H1 | f polynôme de degré ≤ 2 ou k e^{px} ; x₀ ∈ {−1, 0, 1, 2}, y₀ ∈ {−5…5}. « Déterminer la primitive F de f sur ℝ telle que F(x₀) = y₀. » Champ `sujet` : « forme d'entraînement, aucun sujet transcrit » | `sexp 1.2.14`, `1.2.15` ; `sm 1.3.8` | C = y₀ (I-cond) ; C = y₀ − f(x₀) (+4) ; pas de constante (B-cst). **Rejet** : F₀(x₀) = 0 (C = y₀ retomberait juste) ; f(x₀) = F₀(x₀) (ancienne leçon, note 11) |
| 5 | `integrale-calcul` | H1 (a), H2 (b) | (a) ∫ₐᵇ f, f des gabarits 1 ou 4, a < b entiers ; (b) f des gabarits 2 ou 3, la primitive donnée ou à trouver ; résultat exact (fraction, ln, e). Forme SExp 2020 2-b, 2022 1-a, SM 2019 I 5-b | `sexp 1.3.1` (primitive) ; `sm 1.4.1` | F(a) − F(b) (I-cb) ; F(b) seul (I-cb) ; f(b) − f(a) (+4) ; une constante ajoutée (I-cb). **Rejet** : F(a) = 0 (le leurre « F(b) seul » retomberait juste) ; f(b) − f(a) égal à la réponse |
| 6 | `proprietes` | H2 | valeurs données (entiers de −9 à 9) : ∫ₐᶜ f et ∫ₐᵇ f → ∫ᵦᶜ f ; ∫ f et ∫ g → ∫ (αf + βg) ; f ≥ 0 ou f ≤ g sur [a ; b] → signe ou ordre de ∫, bornes une fois sur trois inversées ; « en déduire ∫ₐᵇ (f + g) » (forme SExp 2021 5-b) | `sexp 1.3.2` ; `sm 1.4.1`, `1.4.4` partiel | addition ou orientation (I-ch) ; coefficient ignoré, produit (I-lin) ; a ≤ b oublié (I-hyp) |
| 7 | `aire` | H2 (a, b), H3 (c) | (a) f = (x − r₁)(x − r₂) ou son opposé, une racine r ∈ ]a ; b[ entière ou demi-entière : l'aire sur [a ; b] ; (b) entre f et g (polynômes, ou eˣ et une droite, forme SExp 2024 I-3), f − g de signe constant ; (c) l'aire « en cm² » entre une courbe et une droite, avec ∫ données comme dans le sujet (forme SExp 2018 II 6-c, 2019 6-c, 2023 6-c ; SM 2019 I 5-c), unités ‖i‖, ‖j‖ ∈ {1, 2, 3} cm, orthonormé ou orthogonal (forme SM 2025 N) | `sexp 1.3.3` ; `sm 1.4.2` | l'intégrale signée (I-sig) ; la valeur absolue de l'intégrale globale (B-2c) ; l'ordre de f − g (B-2c) ; la somme des aires (+9) ; la courbe du dessous oubliée (+16) ; ×‖i‖ seul ou ×(‖i‖ + ‖j‖) (I-ua). **Rejet** : (a) l'intégrale globale égale l'aire en valeur absolue ; un leurre « morceau oublié » égal à un autre |
| 8 | `valeur-moyenne` | H1 | f polynôme de degré 2 ou 3 sur [a ; b], a < b entiers. « Calculer la valeur moyenne de f sur [a ; b]. » Champ `sujet` : « forme d'entraînement, aucun sujet transcrit » | `sexp 1.3.2` [DÉDUIT] ; `sm 1.4.1` [DÉDUIT] | sans division (I-moy) ; (f(a) + f(b))/2 (+10) ; division par b + a. **Rejet** : f affine (la moyenne aux bornes retomberait juste) ; f de degré 2 symétrique sur [a ; b] quand (f(a) + f(b))/2 = μ |
| 9 | `primitive-sm` (`filieres: ['SM']`) | H2 | (a) x^r, r ∈ {1/3, 2/3, −1/3, 3/2, 5/2}, ou u′u^r avec u = x² + 1 ou ax + b > 0 sur I ; (b) k/(1 + x²) sur [0 ; c], c ∈ {1/√3, 1, √3} (arctan c ∈ {π/6, π/4, π/3}) (forme SM 2024 R 1-a) | `sm 1.3.8`, `1.3.15` ; `sm 1.4.1` | la dérivée (I-pd) ; division par r (+14) ; ln(1 + x²) (+15) ; f(c) − f(0) (+4). **Rejet** : r = −1 |

**Poids de tirage par filière** (pour tenir les poids H1 / H2 / H3 des cadres ; [DÉDUIT], à relire) :

| Gabarit (niveau) | PC, SVT | SM |
|---|---|---|
| 1 (H1) | 15 | 10 |
| 3 (H1) | 15 | 10 |
| 4 (H1) | 10 | 10 |
| 5(a) (H1) | 5 | 5 |
| 8 (H1) | 5 | 5 |
| 2 (H2) | 15 | 10 |
| 5(b) (H2) | 5 | 5 |
| 6 (H2) | 10 | 10 |
| 7(a), 7(b) (H2) | 5 | 5 |
| 9 (H2) | — | 10 |
| 7(c) (H3) | 15 | 20 |
| **Total** | H1 50, H2 35, H3 15 | H1 40, H2 40, H3 20 |

Toutes les capacités déclarées sont enseignées (B7) : `sexp 1.3.1` et `sm 1.4.1` sont déclarées
**partielles** (la primitive seulement) ; `sm 1.4.4` **partielle** (positivité, ordre). **Renvois de
`fin`** : primitives usuelles → 1 ; formules → 2 ; vérifier une primitive → 3 ; condition → 4 ; calcul
d'intégrale → 5 ; propriétés → 6 ; aires → 7 ; valeur moyenne → 8 ; (SM) x^r et arctan → 9.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Énigme** (`arch`) : parabole y = x², corde y = x de O(0 ; 0) à B(1 ; 1) ; le sommet du triangle est le
point où la tangente est parallèle à la corde : 2x = 1, M(1/2 ; 1/4). Triangle OBM : en x = 1/2, la corde
est à 1/2 et la parabole à 1/4, segment vertical 1/4 ; deux triangles de base 1/4 et de hauteurs 1/2 et
1/2 : 2 × (1/2 × 1/4 × 1/2) = 1/8. Contrôle par la formule du déterminant :
1/2 |0(1 − 1/4) + 1(1/4 − 0) + 1/2(0 − 1)| = 1/2 |1/4 − 1/2| = 1/8 ✓. Sur une corde de largeur w, le
triangle inscrit vaut w³/8 (w = 1 : 1/8 ; w = 1/2 : 1/64, contrôlé sur O, (1/2 ; 1/4), (1/4 ; 1/16) :
1/2 |1/2 × 1/16 + 1/4 × (−1/4)| = 1/2 × 1/32 = 1/64 ✓). Étage n : 2ⁿ⁻¹ triangles de largeur 2^{−(n−1)},
total (1/8) × 4^{−(n−1)}. Cumul en unités de T : 1 ; 1,25 ; 1,3125 ; 1,328125 ; 1,33203 (n = 1 à 5) ; limite
4/3. Segment : ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6 ; 1/6 ÷ 1/8 = 4/3 ✓. Leurres de `retour-segment` :
1/2 + 1/3 = 5/6 ; 1/3 − 1/2 = −1/6 (faux tous deux, B3).

**`retour-large`** (`arch2`) : corde y = 2x de (0 ; 0) à (2 ; 4) ; tangente parallèle en 2x = 2, sommet
(1 ; 1) ; triangle : 1/2 |0 + 2(1 − 0) + 1(0 − 4)| = 1/2 × 2 = 1 = 2³/8 ✓ ; segment
∫₀² (2x − x²) dx = 4 − 8/3 = 4/3 = 2³/6 ✓ ; rapport 4/3. Les deux aires sont multipliées par 8 par rapport
à w = 1 (leurres 8/3 et 16/3 faux).

**Figure-clé** (`para`, `para1`) : A(x) = x³/3 ; A(1) = 0,333… ; A(2) = 2,666… ; rapport 8 ✓ ; la copie
étirée ×2, ×4 : (x, y) ↦ (2x, 4y) envoie y = x² sur y = x² (4y = (2x)² ✓), donc la région de 0 à 1 sur
celle de 0 à 2, aire × 8. `bande` en x = 1,5 : hauteur 2,25 ; h = 0,6 : A(2,1) − A(1,5) = (9,261 − 3,375)/3 =
1,962, contre h × x² = 1,35 (le « presque » visible) ; h = 0,05 : (3,723875 − 3,375)/3 = 0,1162917 contre
0,1125 (écart 3 %). `constante` : copies x³/3 + C, C ∈ {−1, 0, 1, 2}, pente 1 en x = 1 pour toutes ; fenêtre
y ∈ [−1,5 ; 5] (2,67 + 2 = 4,67). `integrale-nom` : F(2) − F(1) = 8/3 − 1/3 = 7/3 ✓. `constante-bornes` :
(8/3 + 2) − (1/3 + 2) = 7/3 ; leurres 13/3 et 19/3. `signe-integrale` : F(x) = x³/3 − x, F(0) = 0,
F(1) = −2/3 ; F′ = x² − 1 ≤ 0 sur [0 ; 1] ✓. `aire-signe` : F(2) = 8/3 − 2 = 2/3 ; morceaux −2/3 et
2/3 − (−2/3) = 4/3 ; aire 2/3 + 4/3 = 2 ; intégrale globale 2/3. **Le leurre 2/3 coïncide aussi avec l'aire
du seul morceau négatif** : deux modèles faux, un même nombre ; son retour nomme la compensation (§10
point 11).

**Étapes à question** : `sav-test` ((x² + 1)³)′ = 3 × 2x × (x² + 1)² = 6x(x² + 1)². `verifier`
H′(x) = ln x + x × 1/x − 1 = ln x ✓ ; H(1) = −1, h(1) = 0. `condition` F = x² + x + C, F(1) = 2 + C = 5,
C = 3 ; leurres C = 5 et C = 5 − f(1) = 2 (f(1) = 3), distincts. `usuelles` (x⁵/5)′ = x⁴ ; (x⁴)′ = 4x³.
`inverse-carre` (−1/x)′ = 1/x² ; (ln x²)′ = 2/x ; (1/x²)′ = −2/x³. `uprime-un` ((x² + 1)⁴/4)′ =
4 × 2x × (x² + 1)³/4 = 2x(x² + 1)³ ✓ ; (x²(x² + 1)⁴/4)′ = x(x² + 1)⁴/2 + 2x³(x² + 1)³ ≠ f ;
((x² + 1)³)′ = 6x(x² + 1)². `uprime-u` (ln(3 − x))′ = −1/(3 − x) = 1/(x − 3) ✓ sur ]−∞ ; 3[ ;
(−1/(x − 3))′ = 1/(x − 3)² ≠ f. `uprime-eu` (e^{x²}/2)′ = x e^{x²} ✓ ; (e^{x²})′ = 2x e^{x²}. `rappel`
(x³ − x + 7)′ = 3x² − 1 = f ; (7x³ − 7x)′ = 7f. `calcul` F = x² + x : F(2) = 6, F(1) = 2, 4 ; leurres −4 et
f(2) − f(1) = 5 − 3 = 2. `linearite` 2 × 2 − 3 = 1 ; 2 − 3 = −1 ; 2(2 − 3) = −2. `produit` ∫₀¹ x² = 1/3 ;
(1/2)² = 1/4 ; ∫₀¹ 2x = 1. `chasles` 12 − 5 = 7 ; 12 + 5 = 17 ; −7. `ordre` ∫₀¹ x³ = 1/4 ≤ 1/3 ; leurre
1/3 × 1/2 = 1/6 ≠ 1/4 ; x³ ≤ x² sur [0 ; 1] (x²(x − 1) ≤ 0). `aire-ua` 5 × 2 × 3 = 30 ; 5 × 2 = 10 ;
5 × (2 + 3) = 25. `entre-courbes` x − x³ = x(1 − x)(1 + x) ≥ 0 sur [0 ; 1] ; [x²/2 − x⁴/4]₀¹ = 1/4 ; leurres
−1/4 et 1/2 + 1/4 = 3/4. `moyenne` ∫₀³ x² = 9 ; μ = 9/3 = 3 ; (f(0) + f(3))/2 = 9/2 ; 0 ≤ 3 ≤ 9.

**Bac 2024** (`bac24`) : eˣ − x ∈ [1 ; e − 1] sur [0 ; 1], positif ; F(x) = eˣ − x²/2 ; F(1) = e − 1/2,
F(0) = 1 ; aire e − 3/2 ≈ 1,2183 (vérification du sujet, l. 155 : « $=e-\tfrac32$ » ✓) ; leurres e − 1/2 ≈
2,2183 et 3/2 − e ≈ −1,2183. **Bac 2020** (`bac20`) : G′ par la ligne choisie : −1 + (4/3)√x − ln x +
x(2/(3√x) − 1/x) = −1 + (4/3)√x − ln x + (2/3)√x − 1 = 2√x − 2 − ln x = g ✓ ; leurre (uv)′ = u′v′ :
2/(3√x) − 1/x ≠ g ; leurre u′v seul : −1 + (4/3)√x − ln x ≠ g. G(4) = 4(−1 + 8/3 − ln 4) = 20/3 − 4 ln 4 ≈
1,1215 ; leurres 52/3 − 4 ln 4 ≈ 11,788 et 5/3 − ln 4 ≈ 0,2804. G(1) = −1 + 4/3 = 1/3. ∫₁⁴ g = 19/3 − 4 ln 4
≈ 6,3333 − 5,5452 = 0,7882 (vérification du sujet, l. 42 : « $\int_1^4 g=\frac{19}{3}-4\ln 4>0$ » ✓) ;
leurres −0,7882 et 1,1215. g ≥ 0 sur [1 ; 4] (g(1) = 0, g′ = (√x − 1)/x ≥ 0) : la région tracée est au-dessus
de l'axe.

**Partie SM** : ((3/4)x^{4/3})′ = (3/4)(4/3)x^{1/3} ✓ ; ((1/3)x^{−2/3} est (x^{1/3})′) ; leurre 3x^{4/3}.
∫₀¹ dx/(1 + x²) = arctan 1 = π/4 ≈ 0,7854 ; leurres ln 2 ≈ 0,6931 et f(1) − f(0) = 1/2 − 1 = −1/2.

**Bilan** : `q1` F = x²/2 − 2x, F(2) − F(0) = −2 ; f ≤ 0 sur [0 ; 2] ; aire 2. `q2` ∫₀¹ 2x = 1 ;
∫₀¹ (x² + 1) = 4/3 (le leurre « 2 » est faux) ; vraie valeur [(x² + 1)²/2]₀¹ = 2 − 1/2 = 3/2 ≠ 4/3. `q3`
F(1) = 1 + 3 = 4, C = −4 ; f(1) = 5, leurre C = −5.

**Renvoi SM 2019** (`aire-signe`) : f ≤ 0 sur [0, α] (5-a), aire = −(2/3)α(α² − 3) = (2/3)α(3 − α²) cm²,
positive puisque α ≤ √3 (5-b).

**Contrôle des leurres** : aucun leurre ne coïncide avec la bonne réponse ; aucune bonne réponse n'est
écrite avant sa question (les graduations exceptées ; `aire-borne` n'affiche aucune aire avant le
`reveal`) ; les leurres de dérivation concluent faux (B3 : `bande`, `retour-segment`, `bac-calc`, `bac-2`,
`bac-2-calc`, `bac-2-fin`).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `archimede-pari`, `archimede-curseur`, `retour-large` (tag `Archimède`) | **Affiché** : « Au IIIᵉ siècle av. J.-C., Archimède » ; un segment de parabole « vaut 4/3 du triangle de même base et de même hauteur ». **Lu, non affiché** : la préface est adressée à Dosithée (« Archimedes to Dositheus greeting ») ; la phrase « is four-thirds of the triangle which has the same base and equal height with the segment » | MacTutor, *Archimedes: Quadrature of the parabola* ([mathshistory.st-andrews.ac.uk](https://mathshistory.st-andrews.ac.uk/Extras/Archimedes_parabola/), lu le 2026-12-11 ; la page ne crédite pas la traduction) | [V] le résultat et la phrase de la préface |
| 1 bis. `archimede-curseur` (non affiché tel quel) | La preuve géométrique ajoute des triangles dont l'aire totale est, à chaque étage, le quart de la précédente ; le traité compte 24 propositions et deux preuves (mécanique, géométrique) ; IIIᵉ siècle av. J.-C. | [Wikipédia, *Quadrature of the Parabola*](https://en.wikipedia.org/wiki/Quadrature_of_the_Parabola) ; [MAA Convergence, traduction de Torricelli](https://old.maa.org/press/periodicals/convergence/a-translation-of-evangelista-torricellis-quadratura-parabolae-archimedes-quadrature-of-the-parabola) | [S] ; l'écran ne dit que « IIIᵉ siècle av. J.-C. » et « 4/3 » ; le quart par étage est calculé par la scène (§9.1), pas attribué |
| 2. aucune | Non utilisés : Leibniz et le symbole ∫ (1675, publié en 1686) ; le palimpseste d'Archimède (1229, 1906) ; Ibn al-Haytham et le paraboloïde ; Riemann (1854) | `02-comprendre-en-profondeur.md` l. 453-456 (liens Wikipédia) | [S] ; aucun n'a de pari dans cette leçon (B8) |

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Archimède** : la phrase est lue en anglais sur MacTutor (traducteur non crédité sur la page), pas
   dans Heath ni dans le grec. « IIIᵉ siècle av. J.-C. » est [S]. L'écran n'affiche rien de plus.
2. **La valeur moyenne** : ni le cadre SExp ni le cadre SM ne la nomment ; aucun sujet transcrit ne la
   demande (§7.3). Étape et gabarit étiquetés [DÉDUIT] (§10 point 6).
3. **arctan** : aucun cadre ne le nomme ; deux sujets SM de `_incoming/` s'en servent. Sa dérivée est
   supposée vue dans la leçon de la fonction réciproque (`derivation.md` §1.5, leçon B, plan non écrit) :
   à confirmer, sinon `sm-arctan` redonne arctan′ dans son texte (c'est déjà le cas).
4. **Les primitives de cos et sin** : absentes du cadre et des sujets transcrits ; l'ancienne leçon les
   enseignait. Non enseignées ici (§10 point 5).
5. **« Dérivée nulle sur un intervalle ⇒ constante »** : enseignée dans aucun pilote ; `sav-test` la redonne,
   `famille-nom` s'en sert. À ajouter au plan de la leçon `reciproque` ou de `derivation` si la relecture
   le veut.
6. **Le placement dans l'année** : `10-premier-semestre.md` (l. 57, 66, [SEC]) place les primitives au
   premier semestre en SExp, avant le logarithme, et le calcul intégral au second. Cette leçon suppose ln
   et exp (`verifier`, `uprime-u`, `uprime-eu`, les deux sujets) (§10 point 9).
7. **La définition de l'intégrale par F(b) − F(a)** et l'aire **admise** : c'est la présentation de
   l'ancienne leçon (R1) et des sujets ; non vérifiée dans un manuel marocain.
8. **Les sujets SM de `_incoming/`** : statut « vérifié », mais pas sortis du sas : **aucun n'est affiché
   dans les étapes** (même règle que `tvi.md` §9.3 point 6). `sm-arctan` prend la forme de SM 2024 R 1-a
   sans la citer. Le sujet SM 2019 (`docs/sujets/maths/fonction-exponentielle.md`, hors sas) est cité en
   renvoi dans `aire-signe` (§10 point 8).
9. **Les transcriptions** : je me suis fié à leur statut « vérifié » ; je n'ai pas relu les scans.
10. **Les conceptions ajoutées** (+1 à +18) : sans mesure de fréquence ; +12 relève de la dérivation.
11. **« u.a. »** : l'abréviation n'apparaît dans aucun sujet transcrit (ils écrivent « l'aire » et « en
    cm² ») ; elle vient de l'ancienne leçon (R1, R8). À confirmer dans un manuel.
12. **Les niveaux H1/H2/H3** et les poids de tirage : lecture de l'auteur.
13. **390 px** : les deux tables `tex` à cinq lignes ; les options longues de `bac` et `bac-2` ; les
    lectures de `archimede-curseur`.
14. **Fiches de glossaire** à écrire : `primitive`, `integrale`, `unite-aire`, `valeur-moyenne`.
15. **`spec-extension.md`** cite des lignes du cadre supprimées le 2026-10-22 : ses frontières (pas de
    Riemann en SExp, pas de changement de variable) sont à reprendre contre le cadre actuel quand la
    leçon B s'écrira.

---

## 10. Décisions à trancher (propriétaire ou relecteur), chacune avec un choix par défaut

1. **Route et fichiers.** **Par défaut** : `/pilote/primitives`, `primitives-{outils,scenes-a,scenes-c,
   moteur}.js`, `exercices/primitives.js`, contenu dans `content/maths/calcul-integral/`, titre de page
   « Primitives et calcul intégral ».
2. **L'énigme.** **Par défaut** : Archimède (pari historique, B8, et retour par l'aire entre deux
   courbes). L'autre voie, la voiture v = t² de l'ancienne R0, n'offre qu'une estimation à vue (B1).
3. **La scène `aire`** : copie adaptée de `der`, avec des morceaux de `hyper` (région découpée, bande,
   pente = hauteur, copie étirée) et des polygones pour les triangles. **Par défaut** : pas un type nouveau.
   Si le relecteur la juge trop lourde, la voie sans scène nouvelle est de garder `der` pour les parties 4
   à 7 et de réserver les ajouts au jeu `para` et à l'énigme.
4. **La partie « Programme SM »** : x^r (exclu du cadre SExp, l. 133) et arctan (nommé par aucun cadre).
   **Par défaut** : deux étapes montrées à tous, avec « Passer à la suite → » (ADR 0052, point 4), et le
   gabarit 9 réservé à SM. Si la relecture refuse arctan sans libellé du cadre, `sm-arctan` part et le
   gabarit 9 garde seulement (a).
5. **Les primitives de cos et sin.** **Par défaut** : ni étape ni gabarit (aucun cadre, aucun sujet
   transcrit) ; l'id `trig-facteur-chaine-ou-signe-oublie` reste sans étape. Si le propriétaire confirme
   qu'elles sont au programme, une ligne de `table-nom` et un tirage du gabarit 2 suffisent.
6. **La valeur moyenne.** **Par défaut** : une étape (`moyenne`) et le gabarit 8 au poids 5, étiquetés
   [DÉDUIT] sous `sexp 1.3.2` et `sm 1.4.1`. L'autre voie : la renvoyer à la leçon B, avec l'inégalité de
   la moyenne.
7. **L'aire A(x) dans la partie commune** (le cadre SExp exclut « les fonctions définies par une
   intégrale »). **Par défaut** : gardée comme le *pourquoi*, au même titre que dans le pilote
   `logarithme` ; jamais écrite ∫₀ˣ f(t) dt ; aucun exercice ne la demande.
8. **Le renvoi SM 2019 (5-c) montré à toutes les filières** dans `aire-signe`. **Par défaut** : montré,
   étiqueté « Bac 2019, sciences mathématiques » ; il ne demande que `sexp 1.3.3` [DÉDUIT] (comme le sujet
   SM 2023 de `complexes-3`, ADR 0052 point 3).
9. **Le semestre** : primitives au S1 en SExp selon une source secondaire (§9.3 point 6). **Par défaut** :
   la leçon reste entière, au moment du calcul intégral, comme le demande la commande de ce plan ; un
   élève de SExp au S1 peut faire les parties 0 à 3 et la première moitié de la partie 4 sans ln ni exp.
10. **La coupe du chapitre** (§1.5). **Par défaut** : leçon B toutes filières (intégration par parties,
    encadrements, volume autour de l'axe des abscisses), leçon C SM seulement (fonctions et suites
    définies par une intégrale, Riemann, axe des ordonnées, changement de variable). L'autre voie, une
    partie SM dans la leçon B, la porterait au-delà de 50 étapes.
11. **Leurres qui reprennent une donnée affichée** : `produit` (1/4 = (1/2)², avec 1/2 à l'écran),
    `bac-2-fin` (G(4), écrit à la ligne 4). Et `aire-signe` : le leurre 2/3 est aussi l'aire du seul
    morceau négatif. **Par défaut** : gardés (c'est l'erreur affrontée) ; pour `aire-signe`, l'autre voie
    est l'intervalle [0 ; 3] (aire 22/3, leurres 6 et 20/3), au prix d'une fenêtre haute de 8 où le morceau
    négatif devient petit.
12. **Les étapes hors figure** (`verifier`, `condition`, la partie 4, `calcul`) rompent la suite « un
    changement par pas ». **Par défaut** : gardées là (chaque exercice suit sa définition) ; la figure
    reprend de son dernier état.
13. **Les intervalles** : point-virgule dans la leçon, virgule dans la partie 9 et dans les citations,
    avec la phrase de `bac` (même choix que `tvi`).
14. **`retour-large`** : un pari de plus après le retour. **Par défaut** : gardé (le pari d'Archimède
    revient, et l'élève voit que le rapport ne dépend pas du segment).
15. **Deux paris sur I-naif** (`archimede-pari`, `aire-borne`). **Par défaut** : gardés ; si la relecture
    tient à une conception par pari, le leurre principal de `aire-borne` devient « × 4 » (+3).

---

## 11. Critiques traitées

Aucune encore. Le plan attend une relecture d'exactitude (B9 : §1.2, §7, §9.1) et une relecture de
pédagogie (B1 à B8).
