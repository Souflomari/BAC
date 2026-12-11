# Spec v3 : nombres complexes, compléments SM (`maths/nombres-complexes-2`, troisième séance)

> Plan d'auteur pour la leçon pilote `/pilote/complexes-4` (titre « Nombres complexes : compléments SM »,
> `filieres="SM-A · SM-B"`, fichiers `complexes-4-*.js`), **suite de `/pilote/complexes-3`** (plan
> [`complexes-3.md`](complexes-3.md), dont le §11 donne l'esquisse que ce plan détaille). La coupe est
> retenue (ADR [`0052`](../../decisions/0052-decisions-du-11-decembre.md), point 3) : la partie SM est une
> leçon à part, réservée à SM ; l'angle moitié et les ensembles définis par un argument y vont par choix de
> place, avec les fiches « pour aller plus loin » de `complexes-3` pour PC et SVT. Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md). Modèle de
> forme : [`complexes-3.md`](complexes-3.md). Fiche : bible B2 (`docs/bible/01-maths.md`, l. 650-698). Leçon
> minée, non portée : `content/maths/nombres-complexes-2/lesson.md` (R2 « Une factorisation utile »,
> R4 « Racines n-ièmes », R5 « Centrer la transformation ailleurs qu'en O », R6 « trois lieux » et « En une ligne,
> la cocyclicité ») et `items.yaml` (les six conceptions que `complexes-3` laissait ici, §6). Sujets :
> `docs/sujets/maths/nombres-complexes-2.md` (les neuf sujets SM) et le sas `docs/sujets/_incoming/maths-sm-*.md`
> (lu pour ce plan ; statut au §9.3, point 1).
>
> **Format** : 32 étapes, 1 pari de prédiction, 26 questions à bonne réponse (dont 6 « Vérifie »),
> 1 manipulation, 4 étapes sans action, 5 gabarits, tous `filieres: ['SM']`. **Scènes** : aucun type nouveau.
> `savoir`, `quiz`, `end` copiées de `/pilote/complexes-3` ; `plan`, copie adaptée de `complexes-3-scenes-b.js`
> à laquelle s'ajoutent trois morceaux de `complexes-2-scenes-b.js` (le geste `rot`, les arcs, la spirale des
> puissances) ; `onde`, copie de `complexes-3-scenes-a.js`, pour une seule étape (§3.4, décisions 1 et 2).
> **Tout nombre est à recalculer par le code** (`complexes-4-outils.js`) ; les valeurs écrites ici sont des
> contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et ce que la suite attend

**De `/pilote/complexes`** : le plan complexe, l'affixe, |z − a| = AM, le conjugué, le second degré.
**De `/pilote/complexes-2`** : l'argument, z = re^{iθ}, la règle du produit, Moivre ((re^{iθ})ⁿ = rⁿe^{inθ}, étape
`moivre`), arg(−z) ≡ arg z + π [2π] (le demi-tour), les transformations z′ − ω = e^{iθ}(z − ω), z′ − ω = k(z − ω),
z′ = z + b et la forme z′ = az + b, le centre ω = b/(1 − a) et « si a = 1 et b ≠ 0, une translation » (étape
`centre`), l'angle (AB⃗, AC⃗) ≡ arg((c − a)/(b − a)) [2π] (`angle`), le quotient réel (alignement) ou imaginaire pur
(orthogonalité) (`aligne`). **De `/pilote/complexes-3`** : les formules d'Euler, e^{ia} + e^{−ia} = 2cos a,
la linéarisation, |z − a| = |z − b| (médiatrice), la fiche `angle-moitie` (montrée, pas enseignée).
**Du collège et de la 1ère Bac** : le binôme (a + b)³ ; le cercle de diamètre l'hypoténuse d'un triangle
rectangle ; l'angle inscrit ; le barycentre de points pondérés [À VÉRIFIER : classe où chacun est enseigné,
§9.3 point 6] ; la composée de deux applications.

**Le fil : « tourner n fois pour revenir ».** Dans ℝ, x³ = 1 n'a qu'une solution ; dans ℂ, un point du cercle
qui tourne trois fois de 2π/3 revient à 1 (`polygone-pari`). Les n solutions de zⁿ = 1 sont les sommets d'un
polygone régulier (`racines-unite`), puis celles de zⁿ = a (`racines-a`). Moivre, lu dans l'autre sens, donne cos 3x
(`developper`) ; une somme de deux points du cercle est la diagonale d'un losange, qui partage l'angle en deux
(`moitie`, `transformation`). Composer deux transformations, c'est multiplier leurs coefficients : les angles
s'ajoutent, et deux rotations d'angles opposés ne tournent plus du tout (`composee-rot`). Enfin, l'argument
mesure un angle vu d'un point : l'angle droit donne un cercle, deux angles égaux donnent quatre points sur un
cercle. Au retour, la question du bac SM 2023 (3)a)) : au bout de combien de pas de π/12 revient-on sur la
droite de départ ?

### 1.2 Les capacités officielles (mot pour mot)

Cadre 2025 SM, « Deuxième sous-domaine : Les nombres complexes » (`maths-sm.yaml` l. 107-118 ; capacités
l. 109-118), pages 4 et 5 (champ `page`).

| Id | p. | Libellé (cadre 2025) | Étapes ; gabarits |
|---|---|---|---|
| `sm 2.2.1` (**partiel** : l'angle moitié, le calcul en forme exponentielle) | 4 | « Maitriser le calcul algébrique sur les nombres complexes (dans chacune de leurs écritures : algébrique, trigonométrique et exponentielle). » | `sav-test`, `racines-j`, `moitie`, `moitie-signe`, `bac-2`, `q4` ; G1, G2 |
| `sm 2.2.2` (**partiel** : mesure d'angles, barycentre, cocyclicité ; la distance est à `complexes-3`) | 4 | « Traduire, en utilisant l'outil complexe, les concepts géométriques suivants : distance de deux points, mesure d'angles, barycentre, alignement de points, colinéarité et orthogonalité de vecteurs et cocyclicité de quatre points... » | `angle-droit`, `cocyclique`, `barycentre`, `bac`, `bac-a`, `bac-2-c`, `q3` ; G4, G5 |
| `sm 2.2.3` | 4 | « Interpréter géométriquement des expressions complexes. » | `polygone-curseur`, `racines-a`, `moitie`, `transformation`, `angle-droit` ; G1, G4 |
| `sm 2.2.4` (**partiel** : formules de transformations et développement ; la linéarisation est à `complexes-3`) | 4 | « Utiliser les nombres complexes dans le calcul trigonométrique (formules de transformations, linéarisation et développement). » | `developper`, `moitie`, `transformation` ; G2 |
| `sm 2.2.7` | 4 | « Résoudre des équations du type z^n = a et reconnaitre l'interprétation géométrique de l'ensemble de ses solutions. » | `polygone-pari`, `polygone-curseur`, `racines-unite`, `racines-j`, `racines-a`, `rappel`, `retour`, `q1` ; G1 |
| `sm 2.2.8` | 5 | « Déterminer les expressions complexes des transformations usuelles et de leurs composées (composée de deux rotations, composée d'une rotation et d'une translation, composée d'une homothétie et d'une translation et composée d'une rotation et d'une homothétie). » | `composee-regle`, `composee-rot`, `composee-trans`, `composee-homo`, `q2` ; G3 |
| `sm 2.2.9` | 5 | « Utiliser les expressions complexes des transformations usuelles pour l'étude de situations géométriques. » | `centre-deux-points`, `bac`, `bac-a`, `bac-2` ; G3 |
| `sm 2.2.10` | 5 | « Utiliser les nombres complexes dans la résolution de problèmes géométriques. » | `retour`, `angle-droit`, `cocyclique`, `bac-a`, `bac-2-c` ; G4 |

**Les quatre composées du cadre** sont toutes montrées : deux rotations (`composee-rot`), une rotation et une
translation (`composee-trans`), une homothétie et une translation (l'`apres` de `composee-trans`, avec un
exemple calculé, et G3), une rotation et une homothétie (`composee-homo`). La règle commune (le coefficient de la
composée est le produit des coefficients) est enseignée avant, à `composee-regle`.

**Au cadre de tous, ici par choix de place [DÉDUIT]** (fixé par l'ADR 0052, point 3) : l'angle moitié
(`moitie`, `moitie-signe` ; technique de `sm 2.2.1` et de `sexp 2.4.1`, même libellé) et les ensembles définis
par un argument (`angle-droit` ; `sexp 2.4.4` nomme « mesure des angles » et « orthogonalité de vecteurs »).
Côté PC et SVT, les fiches `angle-moitie` et `ensemble-argument` de `complexes-3` les montrent. **Propres au
cadre SM** : zⁿ = a, les composées, le barycentre, la cocyclicité, les formules de transformation et le
développement (`sexp 2.4.3` ne nomme que la linéarisation).

**Prérequis non testés seuls** : le binôme (`developper`, dit en raison de ligne), l'angle inscrit (`cocyclique`,
dit dans le texte), le barycentre vectoriel (`barycentre`, dit dans le texte).

### 1.3 Hors de cette leçon

- **Déjà fait** : la linéarisation, les formules d'Euler, la médiatrice et le cercle par un module
  (`complexes-3`) ; les transformations seules, l'angle par un quotient, l'alignement, la nature d'un triangle
  (`complexes-2`) ; le second degré, y compris à coefficients complexes (`sm 2.2.5`, `2.2.6`, `complexes`).
- **Dans une autre notion** : (ℂ*, ×) et ses sous-groupes, les morphismes (sous-domaine 2.4, « Structures
  algébriques », `maths-sm.yaml` l. 129-139), même quand un sujet les pose sur ℂ (SM 2023 rattrapage, exercice 3 ;
  SM 2024 rattrapage, exercice 4).
- **Non enseigné, faute de place, et retiré des gabarits** : les formules de transformation des différences
  (cos x − cos y, sin x − sin y : la factorisation donne 2i sin, que `complexes-3` n'a montré que pour e^{ix} − e^{−ix}) ;
  le développement de cos 4x (binôme de degré 4) ; 1 − e^{iθ} (décision 7).
- **Mot évité** : « similitude ». Le cadre dit « composée d'une rotation et d'une homothétie » (`sm 2.2.8`) ; la
  leçon dit de même. Le mot de `lesson.md` (R5, « une similitude directe ») n'est pas repris.
- **Enrichissement** : la constructibilité du polygone à 17 côtés (Gauss), dans une fiche seulement, non affichée
  tant que la source n'est pas lue (§9.2).

### 1.4 Filières

| | PC, SVT | SM-A, SM-B |
|---|---|---|
| `complexes-4` | **jamais affichée** (route SM) | les 32 étapes |
| Capacités | aucune | `sm 2.2.1` (partiel), `2.2.2` (partiel), `2.2.3`, `2.2.4` (partiel), `2.2.7` à `2.2.10` |
| Étapes réservées | sans objet | aucune : toute la leçon est SM |
| Bac affiché | sans objet | SM 2021 (§7.1) ; SM 2024 rattrapage (§7.2) ; SM 2023, 3)a), au retour |
| Gabarits | aucun | les cinq, `filieres: ['SM']` |

**Ce que voit un élève de PC ou de SVT** : rien de cette leçon, si la liste du tableau de bord ne la propose qu'en
SM ; la route seule ne la cache pas à qui a le lien (§9.3 point 9). Les fiches « pour aller plus loin » de
`complexes-3` restent sa seule vue de l'angle moitié et des ensembles par un argument.

---

## 2. L'énigme et son retour

**L'énigme (partie 1, scène `plan`).** Le cercle de rayon 1, le point 1. « Dans ℝ, x³ = 1 n'a qu'une solution.
Dans ℂ ? »

1. **`polygone-pari`** (pari de prédiction, quatre options de même forme : une seule, deux, trois, une infinité) :
   la révélation place e^{i2π/3}, montre les trois arcs de 2π/3 qui le ramènent à 1, puis e^{i4π/3} et le
   triangle. Rédigée au §5.1.
2. **`polygone-curseur`** (manipulation) : n ∈ {2, 3, 4, 6, 8, 12} ; les n solutions de zⁿ = 1 et le polygone.
   Aucun angle n'est écrit.

**Les questions laissées ouvertes** : pourquoi exactement n solutions, et à quels angles ? Elles se ferment à
`racines-unite` (e^{i2kπ/n}, k de 0 à n − 1, un polygone régulier). Le fil « tourner n fois pour revenir » reste
ouvert.

**Le retour (`retour`, partie 4, juste après le rappel).** La question 3)a) du sujet SM 2023 : u = (√6 − √2)e^{iπ/12}
tourne de π/12 à chaque puissance ; pour quels n les points O, A₀ et A_n sont-ils alignés ? La révélation
déroule la spirale des puissances de u (la « spirale de Moivre » de la fiche B2) jusqu'à A₁₂, de l'autre côté de
O sur la droite de départ. `fort` : « Tourner n fois de π/12 ramène sur la droite (OA₀) quand nπ/12 ≡ 0 [π]. »
Rédigée au §5.3.

---

## 3. La chaîne des idées

1. (rappel) Moivre ; e^{ia} + e^{−ia} = 2cos a ; −e^{iα} = e^{i(α + π)} → 2. énigme : z³ = 1 a-t-il une seule
solution dans ℂ ? → 3. zⁿ = 1 : ρ = 1, nα ≡ 0 [2π], donc n solutions e^{i2kπ/n}, sommets d'un polygone régulier
→ 4. j = e^{i2π/3} : 1 + j + j² = 0 → 5. zⁿ = a : le module |a|^{1/n}, les arguments (Φ + 2kπ)/n → 6. Moivre à
l'envers : cos 3x = 4cos³x − 3cos x (développer) → 7. 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2}, le losange (l'angle moitié)
→ 8. le signe de 2cos(θ/2) → 9. e^{ix} + e^{iy} : cos x + cos y = 2cos((x + y)/2)cos((x − y)/2) (formules de
transformation) → (pause et rappel) → 10. retour : uⁿ aligné avec 1 quand nπ/12 ≡ 0 [π] → 11. composer :
z″ = (a′a)z + (a′b + b′), les angles s'ajoutent, les rapports se multiplient → 12. deux rotations d'angles
opposés : une translation → 13. une rotation, puis une translation : une rotation de même angle ; une homothétie,
puis une translation : une homothétie de même rapport → 14. une rotation et une homothétie de même centre :
z′ − ω = ke^{iθ}(z − ω) → 15. le centre d'une rotation qui envoie B sur A → 16. (z − a)/(z − b) imaginaire
pur : le cercle de diamètre [AB] → 17. quatre points cocycliques : un quotient de deux quotients réel → 18. le
barycentre : g = (αa + βb)/(α + β) → 19. au bac : deux centres de rotation et un cercle (SM 2021), une rotation,
une homothétie et quatre points cocycliques (SM 2024 rattrapage).

**Une lettre par objet** : z = ρe^{iα} l'inconnue de zⁿ = a, et a = Re^{iΦ} son second membre (comme `lesson.md`
R4) ; θ l'angle de 1 + e^{iθ} ; x et y les angles des formules de transformation (pas p et q, qui sont des affixes
au bac 2021) ; k l'indice des racines (parties 1, 2, 4), et le rapport d'une homothétie dans la partie 5 et au bac
2024, comme dans `complexes-2` et dans le sujet : les deux usages ne se croisent dans aucune étape.

### 3.1 La figure-clé : le cercle de rayon 1 et ce qu'on y fait tourner (scène `plan`)

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `polygone-pari` | le cercle, le point 1 ; au `reveal`, e^{i2π/3}, les trois arcs de 2π/3 qui reviennent à 1, e^{i4π/3}, le triangle |
| 2 | `polygone-curseur` | le curseur n ; les n points et le polygone suivent, sans étiquette d'angle |
| 3 | `racines-unite` | le point 1 seul ; au `reveal`, les six points z₀ à z₅ (n = 6), puis z₆ qui retombe sur z₀ |
| 4 | `racines-j` | le triangle 1, j, j², étiqueté ; au `reveal`, la somme j + j² (le parallélogramme) au point −1, puis O marqué |
| 5 | `racines-a` | le cercle de rayon 1 seul ; au `reveal`, le cercle de rayon 2, les trois solutions de z³ = 8i, le triangle |
| 6 | `moitie` | 1 et e^{i2π/3} ; au `reveal`, le losange, sa diagonale jusqu'à e^{iπ/3}, l'arc θ/2 |
| 7 | `moitie-signe` | 1 et e^{i4π/3} ; au `reveal`, le losange, la diagonale jusqu'à e^{−iπ/3}, e^{i2π/3} en pointillés de l'autre côté |
| 8 | `transformation` | e^{iπ/2} et e^{iπ/6} ; au `reveal`, le losange et sa diagonale jusqu'à √3e^{iπ/3} |
| 9 | `rappel` | le cercle vide ; au `reveal`, l'hexagone |
| 10 | `retour` | O et A₀ ; au `reveal`, la spirale A₁ à A₁₂, la droite (OA₀) en pointillés |

**Ses paris** : `polygone-pari` (pari de prédiction : combien de solutions ?), `moitie` (question : module et
argument d'une somme), `retour` (question de sujet : quand revient-on sur la droite ?). Le pari de l'énigme revient
deux fois : à `racines-unite` (le leurre « une infinité ») et à `rappel` (les seules réelles).

**Hors figure** : `developper` sur `onde` ; les parties 5 et 6 sur `plan`, d'autres configurations ; le bac sur
`plan`, vues `b21` et `b24`.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Résoudre zⁿ = a | zⁿ = a | 3 |
| 3 | Le calcul trigonométrique | Trigo | 4 |
| 4 | Retour à l'énigme | Retour | 2 (dont le rappel) |
| 5 | Composer des transformations | Composées | 5 |
| 6 | Angles et barycentre | Géométrie | 3 |
| 7 | Au bac | Au bac | 6 |
| 8 | Bilan | Bilan | 5 |

**32 étapes.** Notation : P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ;
D `deriv` ; M manipulation. **Le rappel est la 12ᵉ étape sur 32 (37,5 %)**, précédé de la pause, en tête de la
partie 4. A7 : la plus longue suite sans pari ni « Vérifie » est de deux étapes (`bac-a`, `bac-copie`). **Titres** :
aucun ne donne une réponse. Pas « Les racines n-ièmes » (le nom arrive à `racines-unite`), pas « L'angle moitié »
(`moitie` le nomme), pas « Un angle, un cercle » (`angle-droit` demande le cercle). Les sous-titres de scène disent
l'objet, jamais le résultat (« z³ = 1 », « Deux rotations », pas « une translation »).

**Règle des options**, reprise de `complexes-2` et `complexes-3` : quand la réponse a deux composantes (module et
argument, nombre et écart, numérateur et dénominateur), un leurre au moins se trompe sur les deux, pour qu'un vote
entre options ne donne pas la bonne. Contrôle noté au §4 (« vote : »).

### 3.3 Conventions et notations

- Notations des sujets : « repère orthonormé direct » ; e^{iθ} ; j = e^{i2π/3} (SM 2022) ; « 1 + √3 i », jamais
  « 1 + √3i » (KaTeX `1 + \sqrt{3}\,i`, espace fine U+2009 dans le SVG, comme `complexes-3` §3.3).
- Toute égalité d'arguments affichée porte son module : « ≡ π/2 [π] », « ≡ 0 [2π] ». Les options n'en portent
  jamais (aucune ne doit être « la seule avec [2π] ») : elles disent « argument π/3 ».
- Les angles en radians. Un argument se donne par sa mesure principale dans ]−π ; π] dans les options (−π/3, pas
  5π/3) ; l'`apres` dit l'équivalence quand elle sert (« e^{−iπ/3} = e^{i5π/3} »).
- Le module de a est écrit R^{1/n} dans la formule, ∛8 = 2 dans l'exemple (puissances réelles : `sm 1.3.15`).
- Un angle négatif : `\dfrac{-\pi}{3}` dans KaTeX, `e^{-i\frac{\pi}{3}}` en exposant, U+2212 dans le SVG.
- Vecteurs : AB⃗ en html, `\overrightarrow{AB}` en KaTeX. L'angle vu de M s'écrit (MB⃗, MA⃗), dans l'ordre du quotient
  (z − a)/(z − b).
- 390 px : les dérivations longues (`bac-a`, 8 lignes) en lignes courtes ; les énoncés en `html` ; les options de
  `composee-trans` et des copies tiennent en deux lignes.
- Aucun texte ne nomme une couleur.

### 3.4 Les scènes : réutilisées, adaptées

| Scène | Fichier d'origine | Statut | Ce qui change |
|---|---|---|---|
| `savoir` | `complexes-3-scenes-a.js` (`savoir`) | **copiée** | le test ((e^{iπ/6})⁴) ; les trois lignes de rappel (§4, étape 2) |
| `onde` | `complexes-3-scenes-a.js` (`onde`, elle-même copie de `lim`) | **copiée, liste changée** | la liste `FN` : `c3x` = cos 3x, `dev3` = 4cos³x − 3cos x ; une seule étape (`developper`) ; décision 2 |
| `plan` | `complexes-3-scenes-b.js` (`plan`), **plus** trois morceaux de `complexes-2-scenes-b.js` | **copie adaptée** (décision 1) | voir ci-dessous |
| `quiz`, `end` | `complexes-3-scenes-c.js` | **copiées** | contenus seulement (quatre copies, six lignes de fin) |

**`plan`, ce qui se garde de `complexes-3`** : le repère, les vues par clé (`VUES`), les points, segments, droites
et cercles de listes fermées, chacun avec son groupe `g` (il paraît quand `pv ≥ g`, en fondu entre g − 1 et g), le
halo des étiquettes, le masquage d'une graduation sous un point posé sur l'axe. **Ce qui s'ajoute, copié de
`complexes-2-scenes-b.js`** : (1) le geste `rot` (paramètres `rc`, `rth`, `rk`, `u`, `mlab`, `seg`, `eq` : un point
tourne autour d'un centre, d'un angle et d'un rapport donnés, avec sa trace en pointillés et l'équerre pour ±π/2),
pour `centre-deux-points`, `composee-homo`, `composee-trans` et `bac-2` ; (2) les arcs d'angle (`arcs`, `ar`, avec leur
étiquette), pour l'énigme, `moitie`, `transformation`, `cocyclique` ; (3) la spirale des puissances (`spir`, de −1 à
12), dont la liste `SPIR` devient u^k, k de 0 à 12, pour `retour`. **Ce qui change de taille** : 13 emplacements de
points au lieu de 6 (le polygone à 12 côtés et son point 1 ; les sept points du bac 2021), 12 segments au lieu
de 8 (ses côtés). **Vues** : `u` (cercle de rayon 1), `r2` (rayon 2, `racines-a`), `sp` (spirale, rayon 1,6),
`tr` (composées), `med` (`angle-droit`, `cocyclique`), `bar`, `b21`, `b24` (§9.1).

**Le curseur de `polygone-curseur`** : le contrôle `n` de `complexes-3-moteur.js` (l. 335-353), copié ; ses crans
deviennent la liste {2, 3, 4, 6, 8, 12} et il règle `pts` et `segs` de la scène `plan` (clés `r2` à `r12`), au lieu
du paramètre `n` de `onde`. `noyau.js` ne change pas.

**Garde (M9)** : `polygone-pari` n'a que le point 1 avant son `reveal` ; `polygone-curseur` n'écrit aucun angle ni
aucune affixe ; `racines-unite` n'a pas l'hexagone avant ; `racines-j` ne marque ni −1 ni O ; `racines-a` ne trace
ni le cercle de rayon 2 ni les solutions ; `moitie`, `moitie-signe`, `transformation` n'ont ni losange, ni diagonale,
ni arc ; `rappel` vide le cercle ; `retour` n'a ni spirale ni droite ; `composee-rot` ne place pas les images ;
`composee-trans` ne marque pas le centre ; `centre-deux-points` ne place pas P ; `angle-droit` n'a ni M ni cercle ;
`cocyclique` n'a ni arc ni cercle ; `barycentre` ne place pas G ; `bac-2` ne place pas M₃ ; `bac-2-c` ne place pas
M₄ et ne trace pas le cercle. Règles 08 §3 : positions calculées, 11 px au moins à 390 px, un seul accent.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève voit **avant** de répondre ; ce qui n'apparaît qu'**après** ; les options (✓ juste ;
✗ leurre → conception du §6). Options de même forme ; une justification va dans `fb`, l'indice ou `apres`.
**Aucune bonne réponse n'est affichée avant sa question**, aucune règle avant la question qui la fait trouver.
Capacités entre parenthèses (toutes `sm`).

### Partie 0 · Ce qu'il faut savoir (scène `savoir`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V · `ctl:'saut'` (`complexes-2`, `moivre` ; 2.2.1) | « Ce qu'il faut savoir » / « Moivre » ; au centre « (e^{iπ/6})⁴ = ? » | `apres.tex` : (re^{iθ})ⁿ = rⁿe^{inθ} | ✓ e^{i2π/3} · ✗ 4e^{iπ/6} (I-moiv : la puissance prise pour un produit par 4, l'argument inchangé : faux sur les deux) · ✗ e^{iπ/24} (I-moiv, face argument divisé). Vote : aucun argument deux fois. Indices : (4e^{iπ/6}) « (e^{iπ/6})⁴ = e^{iπ/6} × e^{iπ/6} × e^{iπ/6} × e^{iπ/6} : que deviennent les exposants ? » ; (e^{iπ/24}) « Moivre : l'argument est-il multiplié ou divisé par 4 ? » |
| 2 `sav-rappel` · sans action | trois lignes : (re^{iθ})ⁿ = rⁿe^{inθ} (Moivre) ; e^{ia} + e^{−ia} = 2cos a (Euler, leçon précédente) ; −e^{iα} = e^{i(α + π)} (le demi-tour autour de O) | | |

### Partie 1 · L'énigme (scène `plan`, vue `u`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `polygone-pari` · P (2.2.7) | entièrement rédigée au §5.1 | | |
| 4 `polygone-curseur` · M · `ctl:'n'` (2.2.7, 2.2.3) | la scène du `reveal` précédent ; curseur « n » à six crans (2, 3, 4, 6, 8, 12) ; texte « Fais glisser n : les points sont les solutions de zⁿ = 1. » ; `need` : trois crans vus, ou « Montre-moi » après deux essais ou 20 s | à chaque cran, les n points sur le cercle, le polygone, et une lecture « n = 6 : 6 points » ; `apres` : « Toujours n points sur le cercle de rayon 1, les sommets d'un polygone à n côtés. Pourquoi n, et à quels angles ? » (ni « régulier », ni 2π/n : ce serait la réponse de `racines-unite`) | (manipulation) |

### Partie 2 · Résoudre zⁿ = a (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 5 `racines-unite` · D puis Q (2.2.7) | vue `u` ; le cercle, le point 1 ; sous-titre « zⁿ = 1 ». Texte : « Cherche les solutions sous la forme z = ρe^{iα}, avec ρ > 0. » `deriv` : 1. zⁿ = ρⁿe^{inα} · r : Moivre ; 2. zⁿ = 1 ⇔ ρ = 1 et nα ≡ 0 [2π] · r : deux complexes non nuls égaux ont même module et même argument, à 2π près ; ρⁿ = 1 avec ρ > 0 donne ρ = 1 | `reveal` : n = 6, les points z₀ à z₅ posés un à un, puis z₆ qui retombe sur z₀ ; `apres.tex` : z_k = e^{i2kπ/n}, k ∈ {0, 1, …, n − 1} ; `html` : « Chaque pas de k ajoute 2π/n ; k = n fait un tour complet et revient à 1. Ce sont les [[racine-n\|racines n-ièmes de l'unité]] : les sommets d'un polygone régulier à n côtés, inscrit dans le cercle de centre O et de rayon 1. » ; `fort` : « zⁿ = 1 a exactement n solutions. » | « Les solutions distinctes ? » ✓ « e^{i2kπ/n}, k ∈ {0, …, n − 1} : n solutions » · ✗ « e^{ikπ/n}, k ∈ ℤ : une infinité » (I-pas : nα ≡ 0 lu à π près, et le compte faux) · ✗ « e^{i2kπ/n}, k ∈ ℤ : une infinité » (I-nb, face « on duplique » : chaque k compté comme une solution). Vote : 2kπ/n deux fois, ℤ deux fois : le vote donne le dernier leurre. Indices : (kπ/n) « Pour n = 3 et k = 1 : (e^{iπ/3})³ = ? Vaut-il 1 ? » ; (2kπ/n, ℤ) « Pour n = 3, compare k = 0 et k = 3 : est-ce le même point ? » |
| 6 `racines-j` · Q (2.2.7, 2.2.1) | vue `u` ; le triangle 1, j, j², étiqueté « j = e^{i2π/3} », « j² ». Texte : « Pour n = 3, on note j = e^{i2π/3} : les solutions de z³ = 1 sont 1, j et j². Et j² = e^{i4π/3} = e^{−i2π/3}, le conjugué de j. » | `reveal` : j + j² construit en parallélogramme, au point −1, puis O marqué ; `apres` : « j + j² = j + j̄ = 2cos(2π/3) = −1, donc 1 + j + j² = 0. C'est la question 1 du sujet SM 2022 : « Vérifier que : j³ = 1 et 1 + j + j² = 0 » (0,5). » | « 1 + j + j² = ? » ✓ 0 · ✗ 3 (I-cr : j³ = 1 lu comme j = 1, le réflexe des réels) · ✗ 1 + √3 i (+e1 : j + j̄ pris pour la différence, 2i sin(2π/3)). Indices : (3) « j est-il égal à 1 ? Où est le point j sur la figure ? » ; (1 + √3 i) « Un nombre et son conjugué : leur somme est réelle. Que vaut j + j̄ ? » |
| 7 `racines-a` · D puis Q (2.2.7, 2.2.3) | vue `r2` ; le cercle de rayon 1 seul ; sous-titre « z³ = 8i ». Texte : « Même méthode, avec un second membre qui n'est pas 1. » `deriv` : 1. 8i = 8e^{iπ/2} · r : \|8i\| = 8, et 8i est sur la demi-droite des imaginaires positifs ; 2. z³ = 8i ⇔ ρ³ = 8 et 3α ≡ π/2 [2π] · r : même module, même argument | `reveal` : le cercle de rayon 2, puis 2e^{iπ/6}, 2e^{i5π/6}, −2i et le triangle ; `apres.tex` : z_k = R^{1/n}e^{i(Φ + 2kπ)/n} pour a = Re^{iΦ} ; `html` : « Vérifie : (−2i)³ = −8i³ = 8i. Les solutions de zⁿ = a, a ≠ 0, sont les sommets d'un polygone régulier à n côtés, inscrit dans le cercle de centre O et de rayon \|a\|^{1/n}. » | « Les solutions ? » ✓ « 2e^{i(π/6 + 2kπ/3)}, k ∈ {0, 1, 2} » · ✗ « 8e^{i(π/6 + 2kπ/3)}, k ∈ {0, 1, 2} » (I-mod : le module gardé à 8) · ✗ « 8e^{i(π/2 + 2kπ/3)}, k ∈ {0, 1, 2} » (I-mod et +r1 : Φ non divisé par 3). Vote : 8 deux fois, π/6 deux fois : le vote donne le premier leurre. Indices : (8, π/6) « ρ³ = 8 : que vaut ρ ? » ; (8, π/2) « 3α = π/2 + 2kπ : que vaut α ? Et ρ ? » |

### Partie 3 · Le calcul trigonométrique (scènes `onde`, puis `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `developper` · D puis Q (2.2.4) · scène `onde` | la courbe de cos 3x ; sous-titre « la courbe de cos 3x ». Texte : « Moivre se lit aussi dans l'autre sens : cos 3x + i sin 3x = (cos x + i sin x)³. Développe, puis garde la partie réelle. » `deriv` : 1. (cos x + i sin x)³ = cos³x + 3i cos²x sin x + 3i² cos x sin²x + i³ sin³x · r : (a + b)³ = a³ + 3a²b + 3ab² + b³ | `reveal` : `sup` 0 → 1, la courbe de 4cos³x − 3cos x se pose sur celle de cos 3x ; `apres.tex` : cos 3x = cos³x − 3cos x(1 − cos²x) = 4cos³x − 3cos x ; sin 3x = 3cos²x sin x − sin³x = 3sin x − 4sin³x ; `html` : « [[developper\|Développer]] : écrire cos(nx) ou sin(nx) avec des puissances de cos x et de sin x, le chemin inverse de la linéarisation. » ; `fort` : « cos 3x = 4cos³x − 3cos x. » | « La partie réelle, donc cos 3x = ? » ✓ cos³x − 3cos x sin²x · ✗ cos³x + 3cos x sin²x (+d1 : i² = −1 oublié) · ✗ cos³x (I-pc, face développement : la partie réelle d'un cube prise pour le cube de la partie réelle). En x = π/3 : −1, 5/4, 1/8 ; les leurres concluent faux (B3). **La courbe ne tranche pas en 0 ni en π/2** (les trois options y valent cos 3x) : les indices testent en π/3. Indices : (+d1) « i² = ? Que devient 3i² cos x sin²x ? » ; (I-pc) « Teste en x = π/3 : cos π = −1. Et cos³(π/3) ? » |
| 9 `moitie` · D puis Q (2.2.1, 2.2.4, 2.2.3) | entièrement rédigée au §5.2 | | |
| 10 `moitie-signe` · Q (2.2.1) | vue `u` ; les points 1 et e^{i4π/3} ; sous-titre « 1 + e^{i4π/3} ». Texte : « Même geste pour θ = 4π/3 : 1 + e^{i4π/3} = 2cos(2π/3)e^{i2π/3}. » | `reveal` : le losange, la diagonale jusqu'à e^{−iπ/3}, sous l'axe ; e^{i2π/3} en pointillés, de l'autre côté de O ; `apres` : « 2cos(2π/3) = −1 : 1 + e^{i4π/3} = −e^{i2π/3} = e^{i(2π/3 + π)} = e^{−iπ/3}. Avant de lire module et argument, regarde le signe de 2cos(θ/2). » ; `fort` : « 2cos(θ/2) < 0 : module −2cos(θ/2), argument θ/2 + π. » | « Module et argument de 1 + e^{i4π/3} ? » ✓ « module 1, argument −π/3 » · ✗ « module −1, argument 2π/3 » (I-sgn : aucune correction) · ✗ « module 1, argument 2π/3 » (I-sgn : le module corrigé, pas l'argument). Vote : module 1 deux fois, 2π/3 deux fois : le vote donne le second leurre. Indices : (−1) « Un module peut-il être négatif ? Que vaut 2cos(2π/3) ? » ; (1, 2π/3) « 2cos(2π/3)e^{i2π/3} = −e^{i2π/3}. Le point est-il au-dessus ou au-dessous de l'axe des réels ? » |
| 11 `transformation` · D puis Q (2.2.4, 2.2.3) | vue `u` ; les points e^{iπ/2} et e^{iπ/6} ; sous-titre « e^{ix} + e^{iy} ». Texte : « Deux points du cercle, cette fois : e^{ix} + e^{iy}. Mets en facteur l'angle moyen. » `deriv` : 1. e^{ix} + e^{iy} = e^{i(x + y)/2}(e^{i(x − y)/2} + e^{−i(x − y)/2}) · r : e^{i(x + y)/2} × e^{i(x − y)/2} = e^{ix} ; 2. = 2cos((x − y)/2) e^{i(x + y)/2} · r : Euler, à l'angle (x − y)/2 | `reveal` : le losange, la diagonale jusqu'à √3e^{iπ/3}, l'arc ; `apres.tex` : cos x + cos y = 2cos((x + y)/2)cos((x − y)/2) ; sin x + sin y = 2sin((x + y)/2)cos((x − y)/2) ; `html` : « Une somme devient un produit : ce sont des [[formules-transformation\|formules de transformation]]. Ici, cos(π/2) + cos(π/6) = 2cos(π/3)cos(π/6) = √3/2. » | « Les parties réelles : cos x + cos y = ? » ✓ 2cos((x + y)/2)cos((x − y)/2) · ✗ 2sin((x + y)/2)cos((x − y)/2) (I-d : la partie imaginaire prise) · ✗ cos(x + y) (B-1 : la somme passée à l'intérieur, comme arg(z + z′) = arg z + arg z′). Pour x = π/2, y = π/6 : √3/2, 3/2, −½. Indices : (sin) « La partie réelle de e^{i(x + y)/2} : cos ou sin de (x + y)/2 ? » ; (cos(x + y)) « Teste x = π/2, y = π/6 : cos x + cos y = √3/2. Et cos(2π/3) ? » |

### Partie 4 · Retour à l'énigme (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `rappel` · V (pause, A8 ; rappel espacé de `polygone-curseur` et `racines-unite`, étapes 4 et 5) | vue `u`, le cercle vide. Texte : « Mi-parcours : une pause, puis un rappel. » « z⁶ = 1 : combien de solutions, et quel écart entre deux voisines ? » | `reveal` : l'hexagone ; `apres` : « e^{ikπ/3}, k de 0 à 5 : un hexagone régulier. Six pas de π/3 font 2π. Les réelles, 1 et −1, n'en sont que deux. » | ✓ « 6 solutions, écart π/3 » · ✗ « 6 solutions, écart π/6 » (I-pas) · ✗ « 2 solutions, écart π » (I-cr : seules 1 et −1). Vote : 6 deux fois, aucun écart deux fois ; le dernier leurre est faux sur les deux. Indices : (π/6) « Six pas égaux font un tour : 6 × π/6 = ? » ; (2) « (e^{iπ/3})⁶ = ? » |
| 13 `retour` · Q (2.2.7, 2.2.10) | entièrement rédigée au §5.3 | | |

### Partie 5 · Composer des transformations (scène `plan`, vue `tr`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `composee-regle` · D puis Q (2.2.8) | le point M(2) ; sous-titre « Deux transformations à la suite ». Texte : « f : z′ = az + b, puis g : z″ = a′z′ + b′. La [[composee\|composée]] g ∘ f envoie M sur M″. » `deriv` : 1. z″ = a′(az + b) + b′ · r : on remplace z′ ; 2. = (a′a)z + (a′b + b′) · r : on développe | `reveal` : f, rotation de centre O d'angle π/2 : M′(2i) ; g, homothétie de centre O de rapport 2 : M″(4i) ; l'arc π/2 et la longueur 4 ; `apres.tex` : z″ = (a′a)z + (a′b + b′) ; `html` : « Ici z′ = iz puis z″ = 2z′ : z″ = 2iz, d'angle π/2 et de rapport 2. » (Rien sur des angles qui s'annulent : c'est `composee-rot`.) | « Le coefficient est a′a. Pour la composée, les angles et les rapports… » ✓ « les angles s'ajoutent, les rapports se multiplient » · ✗ « les angles se multiplient, les rapports s'ajoutent » (I-roles : les rôles intervertis, B-3) · ✗ « les angles s'ajoutent, les rapports s'ajoutent » (I-e : les modules additionnés). Vote : « angles s'ajoutent » deux fois, « rapports s'ajoutent » deux fois : le vote donne le dernier leurre. Indices : (I-roles) « \|a′a\| = \|a′\| × \|a\| ou \|a′\| + \|a\| ? Et arg(a′a) ? » ; (I-e) « La règle du produit : que font les modules ? » |
| 15 `composee-rot` · D puis Q (2.2.8) | O et A(2) ; sous-titre « Deux rotations ». Texte : « r₁ : rotation de centre O, d'angle π/3. r₂ : rotation de centre A, d'angle −π/3. » `deriv` : 1. r₁ : z′ = e^{iπ/3}z ; r₂ : z″ − 2 = e^{−iπ/3}(z′ − 2) · r : l'écriture d'une rotation ; 2. z″ = e^{−iπ/3}e^{iπ/3}z + 2 − 2e^{−iπ/3} · r : on remplace z′ | `reveal` : O → O → 1 + √3 i ; A → 1 + √3 i → 3 + √3 i ; les deux déplacements, égaux, en flèches ; `apres` : « e^{−iπ/3}e^{iπ/3} = 1 : il reste z″ = z + 2 − 2e^{−iπ/3} = z + 1 + √3 i. Deux rotations d'angles θ et θ′ : une rotation d'angle θ + θ′ si θ + θ′ ≢ 0 [2π], une translation sinon. » ; `fort` : « Les angles s'annulent : une translation. » | « r₂ ∘ r₁ est… » ✓ « la translation de vecteur d'affixe 1 + √3 i » · ✗ « la translation de vecteur d'affixe 1 − √3 i » (I-sens : e^{−iπ/3} calculé comme e^{iπ/3}) · ✗ « l'identité : les deux angles s'annulent » (I-centre : les deux centres pris en O). Vote : translation deux fois, aucun vecteur deux fois ; « l'identité » est fausse sur les deux. Indices : (1 − √3 i) « e^{−iπ/3} = cos(π/3) − i sin(π/3) = ? Calcule 2 − 2e^{−iπ/3}. » ; (identité) « Le coefficient vaut 1, mais le terme 2 − 2e^{−iπ/3} est-il nul ? » |
| 16 `composee-trans` · Q (2.2.8) | O ; sous-titre « Une rotation, puis une translation ». Texte : « r : rotation de centre O, d'angle π/2. t : translation de vecteur d'affixe 2. t ∘ r : z″ = iz + 2. » | `reveal` : le centre 1 + i ; O tourne autour de lui jusqu'à 2 (geste `rot`, équerre) ; `apres` : « Le point fixe : ω = iω + 2, donc ω = 2/(1 − i) = 1 + i. Une rotation suivie d'une translation est une rotation de même angle. De même, une homothétie suivie d'une translation est une homothétie de même rapport : z″ = 2z + 3 a pour centre −3. » | « t ∘ r est… » ✓ « la rotation d'angle π/2 et de centre le point d'affixe 1 + i » · ✗ « la rotation d'angle π/2 et de centre O » (I-centre) · ✗ « la translation de vecteur d'affixe 2 » (+c1 : la nature de la dernière transformation). Vote : rotation d'angle π/2 deux fois, aucun centre deux fois ; la translation est fausse sur les deux. Indices : (O) « O est-il fixe ? i × 0 + 2 = ? » ; (translation) « Le coefficient de z est i, pas 1 : la composée a-t-elle un point fixe ? » |
| 17 `composee-homo` · D puis Q (2.2.8) | Ω(1), M(2) ; sous-titre « Une homothétie, puis une rotation ». Texte : « h : homothétie de centre Ω(1), de rapport −2. r : rotation de même centre, d'angle π/2. » `deriv` : 1. h : z′ − 1 = −2(z − 1) ; r : z″ − 1 = i(z′ − 1) · r : l'écriture des deux transformations | `reveal` : le geste `rot` de centre Ω, d'angle −π/2 et de rapport 2 (la spirale) envoie M sur M″(1 − 2i) ; `apres` : « a = −2i = 2e^{−iπ/2} : r ∘ h est aussi la composée de la rotation de centre Ω d'angle −π/2 et de l'homothétie de centre Ω de rapport 2. Son écriture : z″ = −2iz + 1 + 2i. » ; `fort` : « Même centre Ω : z″ − ω = ke^{iθ}(z − ω). » | « r ∘ h : z″ − 1 = a(z − 1), avec a = ? » ✓ −2i · ✗ 2i (+c2 : le signe du rapport perdu) · ✗ −2 + i (+c3 : composer pris pour additionner les coefficients). Indices : (2i) « i × (−2) = ? » ; (−2 + i) « Composer, c'est remplacer z′ − 1 dans r : on multiplie ou on additionne ? » |
| 18 `centre-deux-points` · D puis Q (2.2.9) | A(1 + 3i), B(3 + i) ; sous-titre « Le centre d'une rotation ». Texte : « P(p) est le centre de la rotation d'angle π/2 qui transforme B en A. » `deriv` : 1. a − p = i(b − p) · r : A est l'image de B : z′ − ω = e^{iπ/2}(z − ω) | `reveal` : P(1 + i) ; B tourne autour de P jusqu'à A (équerre) ; PA = PB = 2 ; `apres` : « a − ib = p(1 − i), donc p = (a − ib)/(1 − i). Ici p = 2/(1 − i) = 1 + i. Le sujet SM 2021 écrit ce résultat « 2p = b + a + (a − b)i ». » | « p = ? » ✓ (a − ib)/(1 − i) · ✗ (b − ia)/(1 − i) (+g1 : image et antécédent échangés) · ✗ (b − ia)/(1 + i) (+g1, et le signe perdu en regroupant). Vote : numérateur b − ia deux fois, dénominateur 1 − i deux fois : le vote donne le premier leurre. Indices : (b − ia) « Dans a − p = i(b − p), lequel est l'image de l'autre ? » ; (1 + i) « a − p = ib − ip : regroupe les termes en p. Quel facteur obtiens-tu ? » |

### Partie 6 · Angles et barycentre (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `angle-droit` · D puis Q (2.2.2, 2.2.3, 2.2.10) | vue `med` ; A(−1), B(3), **rien d'autre** ; sous-titre « (z + 1)/(z − 3) imaginaire pur ». Texte : « Le module donnait la médiatrice. L'argument, lui, mesure un angle. On cherche les points M tels que (z + 1)/(z − 3) soit un imaginaire pur non nul. » `deriv` : 1. arg((z + 1)/(z − 3)) ≡ (MB⃗, MA⃗) [2π] · r : z + 1 et z − 3 sont les affixes de AM⃗ et BM⃗ ; le quotient se lit au sommet M ; 2. imaginaire pur non nul ⇔ (MB⃗, MA⃗) ≡ π/2 [π] · r : l'argument d'un imaginaire pur non nul | `reveal` : trois points M (1 + √2 + √2 i, 1 − √2 + √2 i, 1 + √3 − i) avec leur angle droit, puis le cercle de centre 1 et de rayon 2 ; `apres` : « Le triangle AMB est rectangle en M : M est sur le cercle de diamètre [AB]. En A le quotient vaut 0, en B il n'existe pas : on les retire. Un réel non nul, lui, donne la droite (AB) privée de A et de B. » | « Les points M forment… » ✓ « le cercle de diamètre [AB], privé de A et de B » · ✗ « la médiatrice de [AB] » (I-lieu, face module) · ✗ « la droite (AB), privée de A et de B » (I-lieu, face réel). Indices : (médiatrice) « Au milieu de [AB], le quotient vaut −1 : est-ce un imaginaire pur ? » ; (droite) « Sur (AB), l'angle en M vaut 0 ou π : est-ce un angle droit ? » |
| 20 `cocyclique` · D puis Q (2.2.2, 2.2.10) | vue `med` ; A(−1), B(1 + 2i), C(3), D(1 − 2i), **ni arc ni cercle** ; sous-titre « Quatre points ». Texte : « Rappel de géométrie : quatre points A, B, C, D, avec A, B, C non alignés, sont [[cocycliques\|cocycliques]] si et seulement si C et D voient [AB] sous des angles égaux, à π près. » `deriv` : 1. (CB⃗, CA⃗) ≡ arg((a − c)/(b − c)) et (DB⃗, DA⃗) ≡ arg((a − d)/(b − d)) [2π] · r : le quotient lu au sommet ; 2. (DB⃗, DA⃗) − (CB⃗, CA⃗) ≡ arg[((a − d)/(b − d)) ÷ ((a − c)/(b − c))] [2π] · r : la règle du quotient | `reveal` : les arcs en C et en D, π/4 tous deux, puis le cercle de centre 1 et de rayon 2 ; `apres` : « Ici (a − c)/(b − c) = 1 + i et (a − d)/(b − d) = (1 + i)/2 : le quotient vaut ½, réel. Un réel non nul : cocycliques, ou alignés ; A, B, C ne l'étant pas, les quatre points sont sur un cercle. » ; `fort` : « Cocycliques ⇔ ((a − d)/(b − d)) ÷ ((a − c)/(b − c)) réel, A, B, C non alignés. » | « A, B, C, D cocycliques ⇔ ce nombre est… » ✓ « un réel non nul » · ✗ « un imaginaire pur non nul » (+k1 : angle nul et angle droit confondus) · ✗ « de module 1 » (I-mlect : le module lu à la place de l'argument). Indices : (imaginaire pur) « Deux angles égaux à π près : leur différence vaut 0 ou π. Quel nombre a pour argument 0 ou π ? » ; (module 1) « Le module d'un quotient compare des longueurs. Ici, on compare des angles : qui les porte ? » |
| 21 `barycentre` · D puis Q (2.2.2) | vue `bar` ; A(2i), B(4) ; sous-titre « Des points pondérés ». Texte : « G est le [[barycentre\|barycentre]] des points pondérés (A, 1) et (B, 3) : GA⃗ + 3GB⃗ = 0⃗. » `deriv` : 1. (a − g) + 3(b − g) = 0 · r : l'affixe d'un vecteur, l'extrémité moins l'origine | `reveal` : G sur [AB], aux trois quarts depuis A ; `apres.tex` : g = (αa + βb)/(α + β), α + β ≠ 0 ; `html` : « Pour trois points de même poids, g = (a + b + c)/3 : le centre du triangle des racines cubiques de l'unité est (1 + j + j²)/3 = 0, le point O. » | « g = ? » ✓ 3 + ½i · ✗ 1 + (3/2)i (+b1 : les poids échangés) · ✗ 6 + i (+b2 : divisé par 2, comme pour un milieu). Indices : (1 + (3/2)i) « Le poids 3 est celui de B : quelle affixe est multipliée par 3 ? » ; (6 + i) « 4g = a + 3b : par quoi divise-t-on ? » |

### Partie 7 · Au bac (§7 ; scène `plan`, vues `b21` puis `b24` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `bac` · Q (2.2.9, 2.2.10) | « Au bac » ; « Sujet SM 2021, session normale, exercice 2, questions 2 et 3 (4 points pour l'exercice) » ; énoncé cité (§7.1) ; « 2)a) et 3)a) sont supposées faites. » ; scène : A, B, C, « figure tracée pour a = 1 + 3i, b = −2, c = 2 ; le sujet n'en donne pas » | `apres` : « 2)a) donne 2p et 2q ; D est le milieu de [BC], donc 2d = b + c. On écrit les deux différences, puis on les compare : c'est le geste. » | « Pour 2)b), premier geste ? » ✓ « 2(p − d) et 2(q − d) par 2)a), avec 2d = b + c » · ✗ « module et argument de p − d, puis de q − d » (+e11 : attaquer de front) · ✗ « a, b, c remplacés par les valeurs de 1)b) » (+e15 : un cas particulier pris pour une preuve). Indices : (+e11) « p − d s'écrit avec a, b, c quelconques : peut-on lire son argument ? » ; (+e15) « La question 2 porte sur trois points non alignés quelconques : un exemple suffit-il ? » |
| 23 `bac-a` · D commenté (2.2.2, 2.2.9, 2.2.10) | les lignes du §7.1 ; D, P, Q paraissent avec les lignes 1 à 5, K et le cercle de diamètre [PQ] avec les lignes 6 à 8 | | (sans action) |
| 24 `bac-copie` · `html` | la rédaction de 2)b), 2)c), 3)b) ; « Barème du sujet : 2)b) 0,5 ; 2)c) 0,5 ; 3)b) 0,5. » | | (sans action) |
| 25 `bac-2` · Q (2.2.9) | « Sujet SM 2024, session de rattrapage, exercice 3, partie II » ; énoncé cité (§7.2) ; scène vue `b24`, M₁ et M₂, « figure tracée pour m = 1 » ; texte « 1), premier nombre. » | `reveal` : M₃(2i) et l'équerre en M₂ ; `apres` : « z₃ − z₂ = −i(0 − z₂) = iz₂, donc z₃ = (1 + i)z₂ = (1 + i)²m = 2im. Et z₄ = km. » | « z₃ = ? » ✓ 2im · ✗ 2m (I-sens : l'angle −π/2 pris dans l'autre sens) · ✗ (1 − i)m (I-const : z₂ oublié en isolant z₃). Indices : (2m) « e^{−iπ/2} = cos(π/2) − i sin(π/2) = ? » ; ((1 − i)m) « La rotation donne z₃ − z₂ : que vaut z₃ ? » |
| 26 `bac-2-b` · Q (2.2.2) | 2) citée ; la ligne écrite : (z₄ − z₂)/(z₄ − z₁) = (km − m − im)/(km − m) = (k − 1 − i)/(k − 1). Texte : « Le second facteur : (z₃ − z₁)/(z₃ − z₂) = (2i − 1)/(i − 1). » | `apres.tex` : produit = (k − 1 − i)(3 − i)/(2(k − 1)) = ((3k − 4) − i(k + 2))/(2(k − 1)) ; « Barème du sujet : 0,75. » | « (2i − 1)/(i − 1) = ? » ✓ (3 − i)/2 · ✗ 3 − i (+n2 : multiplié par le conjugué sans diviser par \|i − 1\|² = 2) · ✗ (3 + i)/5 (+f : la fraction renversée). Indices : (3 − i) « Après avoir multiplié par le conjugué, par quoi divise-t-on ? » ; ((3 + i)/5) « Quel nombre est au dénominateur : i − 1 ou 2i − 1 ? » |
| 27 `bac-2-c` · Q (2.2.2, 2.2.10) | 3) citée ; la ligne R = ((3k − 4) − i(k + 2))/(2(k − 1)). Texte : « M₁, M₂, M₃ ne sont pas alignés : (z₃ − z₁)/(z₂ − z₁) = 2 + i n'est pas réel. » | `reveal` : pour k = −2, M₄(−2), puis le cercle par les quatre points ; `apres` : « R réel ⇔ k + 2 = 0 ⇔ k = −2 ; alors R = 5/3. Barème du sujet : 0,75. » | « Cocycliques si et seulement si… » ✓ k = −2 · ✗ k = 4/3 (+k1 : la partie réelle annulée, R imaginaire pur) · ✗ k = 2 (+s : le signe perdu en résolvant). Indices : (4/3) « Cocycliques : R doit être réel. Quelle partie doit s'annuler ? » ; (2) « −(k + 2) = 0 : que vaut k ? » |

### Partie 8 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `q1` · V · copie fautive (2.2.7) | « Une copie : “z⁴ = 16, donc z = 2 ou z = −2.” Son erreur ? » | `apres` : « 16 = 16e^{i0} : quatre solutions 2e^{ikπ/2}, soit 2, 2i, −2, −2i. » | ✓ « il manque 2i et −2i : quatre solutions » · ✗ « il fallait 4 et −4, car √16 = 4 » (I-mod, face « racine carrée au lieu de racine quatrième » : correction fausse) · ✗ « il manque 2e^{iπ/4} et ses voisines, à π/4 » (I-pas : correction fausse). Indices : (4) « 4⁴ = ? » ; (π/4) « (2e^{iπ/4})⁴ = 16e^{iπ} = ? » |
| 29 `q2` · V · copie fautive (2.2.8) | « Une copie : “z′ − 1 = −2i(z − 1) : c'est l'homothétie de centre Ω(1) et de rapport −2i.” Son erreur ? » | `apres` : « Le rapport d'une homothétie est réel. −2i = 2e^{−iπ/2}. » | ✓ « −2i n'est pas réel : rotation d'angle −π/2 et homothétie de rapport 2 » · ✗ « le centre est O : z′ = −2iz » (I-centre : correction fausse) · ✗ « le rapport est 2i : seul le signe est faux » (I-homc : correction fausse qui garde un rapport complexe). Indices : (O) « z = 1 donne z′ = ? » ; (2i) « Un rapport d'homothétie peut-il être un imaginaire pur ? » |
| 30 `q3` · V · copie fautive (2.2.2) | « Une copie : “(z − a)/(z − b) est imaginaire pur, donc M est sur la médiatrice de [AB].” Son erreur ? » | `apres` : « Imaginaire pur : un angle droit en M. Le module égal à 1, lui, donnerait la médiatrice. » | ✓ « c'est le cercle de diamètre [AB], privé de A et de B » · ✗ « c'est la droite (AB), privée de A et de B » (I-lieu, face réel) · ✗ « c'est le cercle de centre A et de rayon AB » (I-lieu, face cercle centré). Indices : (droite) « Sur (AB), l'angle en M est-il droit ? » ; (centre A) « Un angle droit en M : quel théorème place M sur un cercle ? » |
| 31 `q4` · V · copie fautive (2.2.1) | « Une copie : “1 + e^{i4π/3} = 2cos(2π/3)e^{i2π/3}, de module 2cos(2π/3) et d'argument 2π/3.” Son erreur ? » | `apres` : « 2cos(2π/3) = −1 : 1 + e^{i4π/3} = e^{i(2π/3 + π)} = e^{−iπ/3}. » | ✓ « 2cos(2π/3) < 0 : module 1, argument 2π/3 + π » · ✗ « l'argument est 4π/3, l'angle entier » (I-mp : correction fausse) · ✗ « le module est 2 : \|1\| + \|e^{i4π/3}\| » (I-e : correction fausse). Indices : (4π/3) « Dans 2cos(θ/2)e^{iθ/2}, quel angle porte l'exponentielle ? » ; (2) « Le module d'une somme est-il la somme des modules ? » |
| 32 `fin` · `end` | six lignes : zⁿ = a, a ≠ 0, a n solutions, sommets d'un polygone régulier de rayon \|a\|^{1/n} ; cos 3x = 4cos³x − 3cos x ; 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2}, signe compris ; composer : les angles s'ajoutent, les rapports se multiplient ; (z − a)/(z − b) imaginaire pur : un cercle de diamètre [AB] ; cocycliques : un quotient de quotients réel. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `polygone-pari` · pari de prédiction, figure-clé (étape 3)

- **Partie** : L'énigme. **Scène** `plan`, `set: { vue: 'u', circ: 'u1', pts: 'z3', pv: 1, segs: '', arcs: 'z3', ar: 0,
  sub: 'z³ = 1' }` : le cercle de centre O et de rayon 1 ; le point 1, étiqueté « 1 » ; les deux autres points de la
  liste `z3` ont le groupe 2, les arcs le groupe 1 de `ar`. Avant : `sav-rappel`.
- **Texte** : « Dans ℝ, l'équation x³ = 1 n'a qu'une solution : 1. » « Dans ℂ, cherche les nombres z tels que
  z³ = 1. » `fort` : « Combien de solutions ? »
- **Question** (`BET`, quatre options de même forme, un nombre de solutions et rien d'autre) :
  1. « une seule » · fb : « C'est vrai dans ℝ. Dans ℂ, un point du cercle peut tourner trois fois et revenir à 1.
     Regarde. »
  2. « deux » · fb : « Tu as pensé à x² = 1, qui en a deux. Ici (−1)³ = −1 : −1 n'est pas solution. Regarde. »
  3. « trois » · fb : « Avec z = e^{iα}, z³ = e^{3iα} : il faut 3α ≡ 0 [2π]. Reste à voir lesquels, et pourquoi
     trois. Regarde. »
  4. « une infinité » · fb : « Chaque α tel que 3α ≡ 0 [2π] convient, mais beaucoup donnent le même point.
     Regarde. »
  Quatre mots de même nature, aucun plus long que 12 caractères. Aucune option n'est marquée juste à l'écran : la
  révélation tranche (B1). **Ce qui permet de raisonner** : Moivre, rappelé à `sav-rappel` ; « une seule » (le
  réflexe des réels) et « une infinité » (un α par k) se défendent toutes deux, comme « trois ».
- **Révélation** (1 400 ms puis 900 ms) : `pv` 1 → 2, le point e^{i2π/3} ; `ar` 0 → 1, trois arcs de 2π/3 qui le
  ramènent à 1, étiquetés « × e^{i2π/3} » ; puis e^{i4π/3} et le triangle (groupe 3).
- **Après** (`html`) : « Trois solutions : 1 et deux points du cercle. Multiplier trois fois par l'un d'eux ramène
  à 1. Combien pour zⁿ = 1, et à quels angles ? » (Les étiquettes e^{i2π/3} et e^{i4π/3} sont à l'écran :
  l'exemple n = 3 prépare la généralisation de `racines-unite`, qui porte sur le compte et le pas, pas sur
  l'angle seul. C'est voulu.)
- **Conceptions** : (1) **I-cr** (`equation-complexe-cherche-reels`), leurre principal ; (2) +p1 (le nombre de
  solutions de z² = 1 reporté sur z³ = 1) ; (4) **I-nb** (`racines-nombre-incomplet`, face « on duplique »). Le pari
  revient à `racines-unite` (le leurre « une infinité ») et à `rappel` (« 2 solutions »).

### 5.2 `moitie` · question avec dérivation, figure-clé (étape 9)

- **Partie** : Le calcul trigonométrique. **Scène** `plan`, `set: { vue: 'u', circ: 'u1', pts: 'mo1', pv: 1, segs:
  'mo1', arcs: 'mo1', ar: 0, sub: '1 + e^{i2π/3}' }` : le cercle ; les points 1 et e^{i2π/3}, étiquetés ; les segments
  [O1] et [Oe^{i2π/3}]. Ni losange, ni diagonale, ni arc. Avant : `developper` (sur `onde`).
- **Au cadre de tous** (`sexp 2.4.1`, même libellé que `sm 2.2.1`) : ici par choix de place [DÉDUIT] ; la fiche
  `angle-moitie` de `complexes-3` le montre à PC et SVT.
- **Texte** : « Une somme, cette fois : 1 + e^{iθ}. » `fort` : « Mets e^{iθ/2} en facteur. » (Le texte ne dit pas
  « la règle du produit ne s'applique pas » : ce serait désarmer le leurre principal.)
- **`deriv`** :
  1. 1 + e^{iθ} = e^{iθ/2}(e^{−iθ/2} + e^{iθ/2}) · r : « e^{iθ/2} × e^{−iθ/2} = 1 et e^{iθ/2} × e^{iθ/2} = e^{iθ} »
  2. = 2cos(θ/2) e^{iθ/2} · r : « Euler, à l'angle θ/2 : e^{ia} + e^{−ia} = 2cos a »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « Pour θ = 2π/3 : module et argument de
  1 + e^{i2π/3} ? »
  1. ✗ « module 2, argument 2π/3 » · fb : « Tu as additionné les modules et les arguments, comme pour un
     produit. Pour une somme, la ligne 2 donne 2cos(π/3) = 1 et l'angle π/3. » · indice : « Le point 1 + e^{i2π/3}
     est-il à distance 2 de O ? Calcule 2cos(π/3). »
  2. ✓ « module 1, argument π/3 » · fb : « Oui : 2cos(π/3) = 1, positif, et l'argument est l'angle moitié,
     π/3. »
  3. ✗ « module 1, argument 2π/3 » · fb : « Le module, oui. L'argument est celui de e^{iθ/2} : l'angle moitié,
     π/3, pas θ. » · indice : « Dans 2cos(θ/2)e^{iθ/2}, quel angle porte l'exponentielle ? »
  Longueurs 24 / 24 / 25. **Vote** : module 1 deux fois, argument 2π/3 deux fois : le vote donne l'option 3, un
  leurre. Valeurs : 2e^{i2π/3} = −1 + √3 i, e^{iπ/3} = ½ + (√3/2)i, e^{i2π/3} = −½ + (√3/2)i, distinctes.
- **Révélation** (1 400 ms) : `pv` 1 → 2 (le point e^{iπ/3} et les deux côtés qui ferment le losange), puis `ar`
  0 → 1 (l'arc de 0 à π/3, étiqueté « θ/2 », et l'arc de π/3 à 2π/3, de même mesure).
- **Après** : `tex` 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2} ; `html` : « C'est [[angle-moitie|l'angle moitié]]. Un losange : ses
  côtés mesurent 1, sa diagonale partage l'angle θ en deux. Ici 1 + j = e^{iπ/3} : c'est le coefficient de la transformation
  z′ = (1 + j)z du sujet SM 2022, une rotation de centre O et d'angle π/3. » `fort` : « 1 + e^{iθ} =
  2cos(θ/2)e^{iθ/2}. » (Rien sur le signe de 2cos(θ/2) : c'est `moitie-signe`.)
- **Conceptions** : (1) **B-1** (fiche B2, l. 676 : « arg(z + z′) = arg z + arg z′ »), avec I-e, leurre principal ;
  (3) **I-mp** (`angle-moitie-perdu`). La forme revient à `transformation` (même geste, deux angles quelconques)
  et à `q4`.

### 5.3 `retour` · question de sujet, retour à l'énigme (étape 13)

- **Partie** : Retour à l'énigme. **Scène** `plan`, `set: { vue: 'sp', pts: 'a0', pv: 1, spir: -1, lines: 'oa0',
  sub: 'A_n, d'affixe uⁿ' }` : O et le point A₀ d'affixe 1, étiqueté ; la droite (OA₀) a le groupe 2 (cachée).
  Avant : `rappel`.
- **Texte** : « Dans l'énigme, tourner trois fois de 2π/3 ramenait à 1. » « Sujet SM 2023, exercice 3 : on a
  montré en 1)d) que u = (√6 − √2)e^{iπ/12}, et A_n est le point d'affixe uⁿ. » `fort` (la question citée) :
  « Déterminer les entiers n pour lesquels les points O, A₀ et A_n sont alignés. »
- **Question** (`VF`) :
  1. ✗ « les multiples de 24 » · fb : « Tu as cherché uⁿ réel positif : le retour sur la demi-droite [OA₀).
     Aligné permet aussi l'autre côté de O : l'argument vaut 0 ou π. » · indice : « 12 × π/12 = π : où est
     A₁₂ ? Sur la droite (OA₀) ? »
  2. ✓ « les multiples de 12 » · fb : « Oui : uⁿ a pour argument nπ/12 ; O, A₀, A_n alignés ⇔ uⁿ réel ⇔
     nπ/12 ≡ 0 [π]. »
  3. ✗ « les multiples de 6 » · fb : « Pour n = 6, u⁶ est un imaginaire pur : (OA₆) est perpendiculaire à (OA₀).
     Aligné demande uⁿ réel. » · indice : « 6 × π/12 = π/2 : A₆ est-il sur l'axe des réels ? »
  Longueurs 20 / 20 / 19. Les trois ensembles sont distincts : celui des multiples de 24 est contenu dans la bonne
  réponse, il lui en manque la moitié (12, 36…) ; celui des multiples de 6 la contient et y ajoute 6, 18…
- **Révélation** : `spir` −1 → 12 (2 200 ms) : A₁ à A₁₂, un pas de π/12 à chaque fois, un peu plus loin de O
  (\|u\| ≈ 1,035) ; A₆ et A₁₂ étiquetés ; puis `pv` 1 → 2, la droite (OA₀) en pointillés, qui passe par A₁₂.
- **Après** (`html`) : « uⁿ = (√6 − √2)ⁿ e^{inπ/12} : le module ne joue pas, l'argument tourne de π/12 à chaque
  pas. Aligné avec O et A₀ : argument 0 ou π, donc n multiple de 12. Barème du sujet : 0,5. » `fort` : « Tourner n
  fois de π/12 ramène sur la droite (OA₀) quand nπ/12 ≡ 0 [π]. »
- **Conceptions** : (1) **B-2** (fiche B2, l. 677 : l'argument « oublié modulo 2π », ici le modulo : 2π au lieu de
  π), leurre principal ; (3) +k1 (réel et imaginaire pur confondus). Le fil de l'énigme est fermé.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/maths/nombres-complexes-2/items.yaml` (préfixe `mc.math.maths_complexes_trigo.`) ; bible B2
(B-) ; les plans de `complexes-2` et `complexes-3` (I-d, I-e, +e1, +e11, sous les mêmes noms) ; ajoutées ici, avec
leur raison. **Identifiants du code** : `cx4.` suivi du nom court de la colonne 1 (`cx4.cr`, `cx4.nb`…), chacun
renvoyant à l'id d'`items.yaml` quand il existe. **Cette table est la liste « conception → étape » à rendre avec
la leçon.**

| # | Conception | Source | Étape(s) (leurre) ; gabarits |
|---|---|---|---|
| I-cr | on ne cherche que les solutions réelles de zⁿ = a | items `equation-complexe-cherche-reels` | `polygone-pari` (1, principal), `racines-j` (3), `rappel` (2 solutions) ; G1 |
| I-nb | le nombre de racines faux : on s'arrête trop tôt, on duplique | items `racines-nombre-incomplet` | `polygone-pari` (4), `racines-unite` (k ∈ ℤ, principal), `q1` (l'erreur de la copie) ; G1 |
| I-pas | l'écart entre racines voisines n'est pas 2π/n | items `racines-pas-2pi-sur-n` | `racines-unite` (kπ/n), `rappel` (π/6, principal), `q1` (π/4) ; G1 |
| I-mod | le module des racines gardé à R, ou sa racine carrée | items `racines-module-non-racine` | `racines-a` (8, principal), `q1` (4 et −4) ; G1 |
| I-sgn | le signe de 2cos(θ/2) non vérifié | items `demi-angle-coefficient-negatif-mal-corrige` | `moitie-signe` (deux faces, principal), `q4` (l'erreur de la copie) ; G2 |
| I-mp | l'angle moitié perdu : l'argument redevient θ | items `angle-moitie-perdu` | `moitie` (3), `q4` (4π/3) ; G2 |
| I-pc | une puissance confondue avec un angle multiple (Re(z³) pris pour (Re z)³) | items `puissance-confondue-angle-multiple` | `developper` (cos³x) ; G2 |
| I-centre | la transformation écrite centrée en O | items `transformation-centre-oublie` | `composee-rot` (l'identité), `composee-trans` (centre O, principal), `q2` (centre O) ; G3 |
| I-sens | e^{−iθ} pris pour e^{iθ} | items `rotation-sens-inverse` | `composee-rot` (1 − √3 i, principal), `bac-2` (2m, principal) ; G3 |
| I-const | en isolant z′, le terme constant oublié | items `ecriture-complexe-oubli-constante` | `bac-2` ((1 − i)m) ; G3 |
| I-roles | rôles du module et de l'argument intervertis | items `similitude-module-argument-roles` ; bible B-3 | `composee-regle` (angles multipliés) ; G3 |
| I-homc | le complexe pris tel quel comme rapport d'homothétie | items `homothetie-rapport-complexe` ; bible B-3 | `q2` (l'erreur de la copie, principal) ; G3 |
| I-lieu | les lieux confondus : médiatrice, cercle, droite | items `ensemble-points-locus-confondu` | `angle-droit` (deux faces, principal), `q3` (deux faces, principal) ; G4 |
| I-mlect | le module lu à la place de l'argument | items `lecture-w-module-argument` | `cocyclique` (module 1) ; G4 |
| I-e | les modules additionnés | items `produit-modules-additionnes` | `composee-regle` (rapports additionnés, principal), `moitie` (module 2), `q4` (module 2) ; G2, G3 |
| I-d | cos et sin intervertis (partie réelle et partie imaginaire) | items, via `complexes-2` | `transformation` (2sin…cos) ; G2 |
| I-moiv | Moivre mal appliqué (module multiplié, argument divisé) | items `moivre-module-multiplie`, `moivre-argument-mal-transforme` | `sav-test` (deux faces) ; G1 |
| B-1 | arg(z + z′) = arg z + arg z′ : la règle du produit appliquée à une somme | bible B2, l. 676 | `moitie` (1, principal), `transformation` (cos(x + y), principal) ; G2 |
| B-2 | un argument « oublié modulo 2π » ; ici le modulo π et le modulo 2π confondus | bible B2, l. 677 | `retour` (multiples de 24, principal) ; G1 |
| B-3 | confondre le rapport et l'angle dans z′ − ω = a(z − ω) | bible B2, l. 678 | voir I-roles et I-homc |
| B-4 | « triangle rectangle » sans dire en quel sommet | bible B2, l. 679 | affrontée dans `complexes-2` (`nature`) ; ici, montrée dans la ligne 5 de `bac-a` (« rectangle et isocèle en D »), sans question |
| +p1 | le nombre de solutions de z² = 1 reporté sur z³ = 1 | ajoutée (forme de l'option « deux ») | `polygone-pari` (2) |
| +e1 | somme et différence d'un nombre et de son conjugué confondues | `complexes-3` | `racines-j` (1 + √3 i) |
| +r1 | dans zⁿ = Re^{iΦ}, Φ non divisé par n | ajoutée (lecture de 3α ≡ π/2 comme α ≡ π/2) | `racines-a` (π/2) ; G1 |
| +d1 | i² = −1 oublié en développant | ajoutée | `developper` (principal) ; G2 |
| +c1 | une composée prend la nature de la dernière transformation | ajoutée | `composee-trans` (translation) ; G3 |
| +c2 | le signe d'un rapport négatif perdu en composant | ajoutée | `composee-homo` (2i, principal) ; G3 |
| +c3 | composer pris pour additionner les coefficients | ajoutée ; voisine de I-e | `composee-homo` (−2 + i) ; G3 |
| +g1 | image et antécédent échangés dans l'écriture d'une rotation | ajoutée (forme SM 2021 2)a), SM 2020 II.2.a) | `centre-deux-points` (deux leurres, principal) ; G3 |
| +k1 | réel et imaginaire pur confondus (aligné et perpendiculaire, cocyclique et angle droit) | ajoutée | `retour` (6), `cocyclique` (principal), `bac-2-c` (4/3, principal) ; G4 |
| +k4 | cocycliques conclu sans exclure l'alignement | ajoutée | dit dans le texte de `bac-2-c` et la ligne 8 de `bac-a` ; G4 (une question) |
| +b1 | les poids échangés | ajoutée | `barycentre` (principal) ; G5 |
| +b2 | division par 2 (ou par le nombre de points) au lieu de la somme des poids | ajoutée | `barycentre` (6 + i) ; G5 |
| +e11 | attaquer de front ce que le sujet fait déduire | `complexes-3` | `bac` (principal) |
| +e15 | un cas particulier pris pour une preuve | ajoutée (les valeurs de 1)b) du même sujet tentent) | `bac` |
| +n2 | un quotient multiplié par le conjugué sans diviser par le module au carré | `complexes-2` (`nature`, leurre « faux2 ») | `bac-2-b` (principal) ; G4 |
| +f | la fraction renversée | `complexes-2` (`nature`, leurre « faux1 ») | `bac-2-b` |
| +s | un signe perdu en résolvant | ajoutée | `bac-2-c` |

**Un leurre principal par question** : `sav-test` I-moiv, `racines-unite` I-nb, `racines-j` I-cr, `racines-a` I-mod,
`developper` +d1, `moitie` B-1, `moitie-signe` I-sgn, `transformation` B-1, `rappel` I-pas, `retour` B-2,
`composee-regle` I-e, `composee-rot` I-sens, `composee-trans` I-centre, `composee-homo` +c2, `centre-deux-points` +g1,
`angle-droit` I-lieu, `cocyclique` +k1, `barycentre` +b1, `bac` +e11, `bac-2` I-sens, `bac-2-b` +n2, `bac-2-c` +k1,
`q1` I-nb, `q2` I-homc, `q3` I-lieu, `q4` I-sgn. Le pari de prédiction `polygone-pari` : I-cr.

**Les six conceptions qu'`items.yaml` et `complexes-3` (§6) laissaient ici** ont toutes leur étape :
`equation-complexe-cherche-reels`, `racines-nombre-incomplet`, `racines-pas-2pi-sur-n`, `racines-module-non-racine`,
`demi-angle-coefficient-negatif-mal-corrige`, `angle-moitie-perdu`. **Les quatre conceptions de la fiche B2** :
B-1, B-2, B-3 sont des leurres ici ; B-4 l'est dans `complexes-2` (B5 tenue par la suite des leçons, comme
`complexes-3` l'a fait pour trois d'entre elles).

---

## 7. Au bac (B6)

Les énoncés se copient mot pour mot depuis les fichiers cités ; rien ici ne les reformule. **Ce qu'on ne trouve
pas** dans les neuf sujets SM de `nombres-complexes-2.md` ni dans le sas : aucune équation zⁿ = a à résoudre
(seulement « Vérifier que : j³ = 1 et 1 + j + j² = 0 », SM 2022, I.1, et les puissances uⁿ de SM 2023) ; aucune
composée de transformations nommée comme telle ; aucun barycentre ; aucun développement de cos(nx) ni aucune
formule de transformation demandés. **Ce qu'on trouve** : des centres de rotation (SM 2020 II, SM 2021 2)a)), des
rotations et une homothétie appliquées à des points (SM 2024 rattrapage II), la cocyclicité (SM 2017 2.c, SM 2018
II.2.b, SM 2021 3)b), SM 2024 rattrapage II.3, SM 2025 II.2.c), l'angle moitié (SM 2020 I.2.b ; SM 2019 I.2.a,
§9.3 point 7). Le bac de cette leçon porte donc sur ce que les sujets demandent : **des rotations par leur écriture
complexe, et quatre points cocycliques**. zⁿ = a, les composées et le barycentre restent exigibles (`sm 2.2.7`,
`2.2.8`, `2.2.2`) : ils gardent leurs étapes et leurs gabarits.

### 7.1 L'exemple commenté : SM 2021, session normale, exercice 2, questions 2)b), 2)c) et 3)b) (0,5 + 0,5 + 0,5)

`docs/sujets/maths/nombres-complexes-2.md` l. 228-255, statut « vérifié » (2026-08-06). Texte affiché, copié de
l. 241 et l. 247-255 :

> Soient $a$, $b$ et $c$ trois nombres complexes non nuls tel que : $a+b \neq c$
>
> 2. Le plan complexe est rapporté à un repère orthonormé direct $(O, \vec{u}, \vec{v})$.
>    On considère les trois points $A(a)$, $B(b)$ et $C(c)$ qu'on suppose non alignés.
>    Soient $P(p)$ le centre de la rotation d'angle $\dfrac{\pi}{2}$ qui transforme $B$ en $A$ et $Q(q)$ le centre de la rotation d'angle $\left(-\dfrac{\pi}{2}\right)$ qui transforme $C$ en $A$ et $D(d)$ le milieu du segment $[BC]$
>    a) (1) Montrer que : $2p = b + a + (a-b)i$ et $2q = c + a + (c-a)i$
>    b) (0,5) Calculer : $\dfrac{p-d}{q-d}$
>    c) (0,5) En déduire la nature du triangle $PDQ$
> 3. Soient $E$ le symétrique de $B$ par rapport à $P$ et $F$ le symétrique de $C$ par rapport à $Q$ et $K$ le milieu du segment $[EF]$
>    a) (0,5) Montrer que l'affixe de $K$ est $k = a + \dfrac{i}{2}(c-b)$
>    b) (0,5) Montrer que les points $K$, $P$, $Q$ et $D$ sont cocycliques.

- `bac` : le premier geste de 2)b) (Q, §4). 2)a) et 3)a) sont supposées faites, et l'écran le dit ; 2)a) est le
  geste de `centre-deux-points`.
- `bac-a` (D commenté) :
  1. 2(p − d) = (a − c) + i(a − b) · r : 2p − (b + c), avec 2p de 2)a)
  2. 2(q − d) = (a − b) − i(a − c) · r : 2q − (b + c), avec 2q de 2)a)
  3. i × 2(q − d) = i(a − b) + (a − c) = 2(p − d) · r : i × (−i) = 1
  4. (p − d)/(q − d) = i · r : réponse de 2)b)
  5. \|i\| = 1 et arg i ≡ π/2 [2π] : DP = DQ et (DQ⃗, DP⃗) ≡ π/2 [2π] ; PDQ est rectangle et isocèle en D · r : 2)c) ;
     on nomme le sommet
  6. 2(p − k) = (b − a) + i(a − c) et 2(q − k) = (c − a) + i(b − a) = i × 2(p − k) · r : 2k = 2a + i(c − b), de 3)a)
  7. ((p − k)/(q − k)) ÷ ((p − d)/(q − d)) = (−i)/i = −1, réel · r : le critère de `cocyclique`, au segment [PQ]
  8. P, D, Q ne sont pas alignés (triangle rectangle) : K, P, Q, D sont cocycliques · r : K et D voient [PQ] sous un
     angle droit : le cercle de diamètre [PQ], comme à `angle-droit`
- `bac-copie` (`html`) : la rédaction de 2)b), 2)c), 3)b) ; « Barème du sujet : 2)b) 0,5 ; 2)c) 0,5 ; 3)b) 0,5. »
  Aucune phrase sur ce que fait « le correcteur ».
- **La figure** n'est pas dans le sujet : tracée pour a = 1 + 3i, b = −2, c = 2 (trois complexes non nuls, a + b ≠ c,
  A, B, C non alignés), et l'écran le dit (décision 4).

### 7.2 Le second exemple, que l'élève complète : SM 2024, session de rattrapage, exercice 3, partie II (0,75 + 0,75 + 0,75)

`docs/sujets/_incoming/maths-sm-2024-r.md` l. 145-173, « Statut: vérifié — re-fetch indépendant + re-dérivation
(vérificateur adversarial, 2026-08-23) », converti dans la banque (`bk-2024-r-x3`) ; statut exact et réserve au
§9.3, point 1 (décision 3). Texte affiché, copié de l. 156 et l. 166-173 :

> Soit $m \in \mathbb{C}^*$
>
> **Partie II :** Le plan complexe est rapporté à un repère orthonormé direct $(O, \vec{e_1}, \vec{e_2})$
>
> On pose $z_1 = m$ et $z_2 = m(1+i)$
> Soit $M_1$ le point d'affixe $z_1$, $M_2$ le point d'affixe $z_2$ et $M_3(z_3)$ l'image du point $O$ par la rotation de centre $M_2$ et d'angle $\left(-\dfrac{\pi}{2}\right)$ et $M_4(z_4)$ l'image du point $M_1$ par l'homothétie de centre $O$ et de rapport $k$ $\left(k \in \mathbb{R}^* - \{1\}\right)$
>
> 1. (0,75) Calculer $z_3$ en fonction de $m$ et $z_4$ en fonction de $m$ et $k$
> 2. (0,75) Donner la forme algébrique de $\dfrac{z_4 - z_2}{z_4 - z_1} \times \dfrac{z_3 - z_1}{z_3 - z_2}$
> 3. (0,75) En déduire que les points $M_1, M_2, M_3$ et $M_4$ sont cocycliques si et seulement si $k = -2$

(La ligne « Soit m ∈ ℂ* » est citée parce qu'elle ouvre l'exercice ; la partie I, une équation du second degré,
relève de `complexes`.) L'élève choisit trois lignes : z₃ (`bac-2`, la rotation, là où se jouent le sens et le terme
constant), le second facteur du produit (`bac-2-b`, le quotient), la valeur de k (`bac-2-c`). Le produit du sujet est
exactement le quotient de `cocyclique` (A = M₂, B = M₁, C = M₃, D = M₄ : §9.1). **La figure** est tracée pour m = 1,
et l'écran le dit ; M₄ et le cercle n'apparaissent qu'au `reveal` de `bac-2-c`, pour k = −2.

**Repli** (si le propriétaire refuse un sujet du sas, décision 3) : SM 2017, partie 2, 1)a)-b) (« Vérifier que :
z₁ = iz₂ + 1 » ; « Montrer que M₁ est l'image de M₂ par la rotation de centre le point Ω d'affixe ω = (1 + i)/2 et
d'angle de mesure π/2 », 0,25 + 0,5), fichier vérifié, l. 286-287 ; l'élève choisit la ligne du point fixe et celle
de l'angle. Il ne porte pas de cocyclicité : `bac-2-c` deviendrait le 2.b) du même sujet (le cercle de diamètre
[AB]).

### 7.3 Les sujets lus, gardés pour la leçon et les gabarits

| Sujet | Ce qui sert | Où |
|---|---|---|
| SM 2022, I.1 (`nombres-complexes-2.md` l. 103) | « Vérifier que : j³ = 1 et 1 + j + j² = 0 » | `racines-j` (cité) ; G1 (niveau 2, forme) |
| SM 2022, II.1 (l. 110-112) | z′ = (1 + j)z : nature et éléments caractéristiques | `moitie` (`apres`) ; G3 (niveau 2, forme) |
| SM 2023, 1)d) et 3)a) (l. 217, l. 222-223) | u = (√6 − √2)e^{iπ/12} ; O, A₀, A_n alignés | `retour` (cité) |
| SM 2019, I.2.a (l. 30-31) | z₁ + z₂ = (1 + i)(1 + e^{iθ}), 0 < θ < π : module et argument | G2 (niveau 2, forme) |
| SM 2020, I.2.b ; II.2.a (l. 70, l. 78-81) | m = 1 + e^{iπ/3} ; centres de rotations d'angle π/2 | G2, G3 (forme) |
| SM 2021, 2)a) (l. 249-250) | 2p = b + a + (a − b)i | `centre-deux-points` (`apres`) ; §7.1 |
| SM 2017, partie 2 (l. 280-290) | rotation par z₁ = iz₂ + 1 ; cercle de diamètre ; cocyclicité | repli du §7.2 ; G4 (forme) |
| SM 2025, II.2.c (l. 194) | « Montrer que les points K, I, H et J sont cocycliques » | G4 (forme) |
| SM 2018, II.2 (l. 323-325) | alignement ⇔ cocyclicité ; lieu = un cercle | **non affiché** : « source retypée », conversion soumise à l'arbitrage du propriétaire (l. 296) |
| SM 2023 rattrapage, exercice 2, partie II (sas, l. 204-211) | cercle unité, p = bc/a, cordes parallèles et perpendiculaires | non utilisé : rien de zⁿ = a, des composées, du barycentre ni de la cocyclicité |
| Sas, sessions normales 2017, 2021, 2022, 2023, 2024, 2025 | **aucun exercice de complexes** : chaque fichier ne transcrit que le problème d'analyse (« Portée volontairement partielle », en tête de chacun) | rien |

---

## 8. Les exercices générés (`components/pilote/exercices/complexes-4.js`), cinq gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6), chaque
question `sujet`, chaque gabarit `filieres: ['SM']` et `capacites: ['maths-sm 2.2.x', …]`. **Réponses exactes** :
angles multiples de π/12, affixes entiers de Gauss, modules entiers ou √2, √3, √5 ; une expression trigonométrique
se compare par sa valeur en trois points tirés (0, π/5, 2π/7, comme `complexes-3`). **Rejet** : un tirage est
refusé si un leurre égale la réponse ou un autre leurre. **Niveaux**, classés par le libellé des habiletés du cadre
SM (`maths-sm.yaml` l. 21-23, p. 6), comme `complexes-3` §8 : 1 « Application directe de connaissances » (la
question nomme la technique) ; 2 « Evoquer et appliquer des connaissances non explicites dans une question […]
dans une situation habituelle » (la forme d'un sujet, la technique non nommée) ; 3 « Traiter des situations
inhabituelles par synthèse de connaissances et de résultats » (aucune route). **Poids appliqués : ceux du cadre
SM, 40 / 40 / 20** : tous les gabarits sont SM (décision 6).

| # | id | Niveau | Tirage, réponse | Pièges (id) et rejets | Capacités |
|---|---|---|---|---|---|
| G1 | `racines-n` | 1 (« résoudre zⁿ = a ») ; 2 (forme SM 2022 I.1 : « vérifier que j³ = 1 et 1 + j + j² = 0 » ; ou une solution donnée, « en déduire les autres ») ; 3 ((z − w)ⁿ = a, le changement d'inconnue non nommé) | n ∈ {2, 3, 4, 6} ; a = Re^{iΦ} avec R^{1/n} entier (n = 2 : 1, 16, 64, 81 ; n = 3 : 1, 8, 27, 64 ; n = 4 : 1, 16, 81 ; n = 6 : 1, 64) et Φ multiple de nπ/12, pour que chaque argument (Φ + 2kπ)/n soit multiple de π/12 ; questions : le module, la liste, le nombre, l'interprétation (polygone régulier, cercle de rayon R^{1/n}) | R au lieu de R^{1/n} (I-mod) ; écart π/n (I-pas) ; Φ non divisé (+r1) ; les réelles seules (I-cr) ; k de 0 à n (I-nb) ; Moivre mal appliqué (I-moiv) ; modulo π (B-2). **Rejet** : R = 1 pour le leurre I-mod ; Φ = 0 pour +r1 ; aucune solution réelle pour le leurre I-cr | `maths-sm 2.2.7`, `2.2.1`, `2.2.3` |
| G2 | `developper-transformer` | 1 (« développer cos 3x par la formule de Moivre » ; « écrire 1 + e^{iθ} sous forme exponentielle ») ; 2 (forme SM 2019 I.2.a : (1 + i)(1 + e^{iθ}), 0 < θ < π ; forme SM 2020 I.2.b : 1 + e^{iπ/3}) ; 3 (« calculer cos(5π/12) + cos(π/12) », sans route) | (a) cos 2x, cos 3x, sin 3x (degrés 2 et 3 : ce que `developper` montre) ; (b) θ multiple de π/6, θ ≢ π [2π], les deux signes de cos(θ/2) ; (c) cos x + cos y ou sin x + sin y, x et y multiples de π/12 | i² oublié (+d1) ; Re(z³) = (Re z)³ (I-pc) ; angle moitié perdu (I-mp) ; signe non corrigé, trois faces (I-sgn) ; arg et module de la somme pris comme pour un produit (B-1, I-e) ; cos et sin intervertis (I-d). **Rejet** : θ ≡ π [2π] (1 + e^{iπ} = 0) ; cos(θ/2) = 0 ; un leurre égal à la réponse aux trois points | `maths-sm 2.2.4`, `2.2.1`, `2.2.3` |
| G3 | `composees` | 1 (« déterminer l'écriture complexe de g ∘ f », même centre pour rotation et homothétie) ; 2 (forme SM 2022 II.1 : « nature et éléments caractéristiques » ; forme SM 2021 2)a) et SM 2020 II.2.a : centre d'une rotation d'angle ±π/2 qui transforme B en A) ; 3 (deux composées à la suite, centres différents, sans route) | f, g parmi : rotation (centre entier de Gauss, \|·\| ≤ 3, angle multiple de π/6), homothétie (rapport ∈ {−3, −2, −½, ½, 2, 3}), translation (vecteur entier de Gauss) ; les quatre paires du cadre ; un tirage sur quatre où les angles s'annulent (translation) | centre en O (I-centre) ; sens inverse (I-sens) ; nature de la dernière (+c1) ; signe du rapport perdu (+c2) ; coefficients additionnés (+c3, I-e) ; rôles intervertis (I-roles) ; rapport complexe (I-homc) ; image et antécédent échangés (+g1) ; terme constant oublié (I-const). **Rejet** : un centre leurre égal au centre ; un centre hors de \|·\| ≤ 6 (lisibilité) | `maths-sm 2.2.8`, `2.2.9` |
| G4 | `cercle-cocyclicite` | 1 (« déterminer l'ensemble des M tels que (z − a)/(z − b) soit imaginaire pur », ou réel) ; 2 (forme SM 2024 rattrapage II.2-3 : un produit de deux quotients, un paramètre réel k ; forme SM 2021 3)b), SM 2025 II.2.c) ; 3 (quatre points donnés : cocycliques ou non, sans route) | a, b entiers de Gauss ; quatre points entiers sur un cercle de centre entier et de rayon √5 ou 5, ou un point déplacé hors du cercle (un tirage sur trois : réponse « non ») | médiatrice, droite, cercle centré (I-lieu) ; réel et imaginaire pur confondus (+k1) ; module lu pour l'argument (I-mlect) ; alignement non exclu (+k4) ; conjugué oublié dans un quotient (+n2). **Rejet** : trois des points alignés ; deux points confondus | `maths-sm 2.2.2`, `2.2.3`, `2.2.10` |
| G5 | `barycentre` | 1 (« calculer l'affixe de G ») ; 2 (« G est-il sur la droite (AB) ? », « le centre de gravité du triangle des solutions de z³ = a ») | 2 ou 3 points entiers de Gauss, poids entiers non nuls, somme non nulle, un poids négatif un tirage sur trois | poids échangés (+b1) ; division par 2 ou par le nombre de points (+b2) ; signe d'un poids négatif perdu (+b1, autre face). **Rejet** : somme des poids nulle ; un leurre égal à la réponse | `maths-sm 2.2.2` |

**Chaque capacité de gabarit est enseignée dans la leçon (B7)** : zⁿ = a de `racines-unite` à `racines-a` ; le
développement à `developper` (sin 3x dans son `apres`) ; l'angle moitié à `moitie`, `moitie-signe` ; les sommes à
`transformation` ; les quatre composées de `composee-regle` à `composee-homo` (l'homothétie suivie d'une translation
par l'exemple de l'`apres` de `composee-trans`) ; le centre à `centre-deux-points` ; le cercle à `angle-droit` ;
la cocyclicité à `cocyclique` ; le barycentre à `barycentre`. **Retirés** (décision 7) : les différences
cos x − cos y et sin x − sin y, 1 − e^{iθ}, cos 4x. **G5 n'a pas de niveau 3** ; les 20 % du niveau 3 se tirent de
G1 à G4. **Renvois de `fin`** : zⁿ = a, le nombre et l'écart des solutions → G1 ; cos 3x, l'angle moitié et son
signe, cos x + cos y → G2 ; composer, le centre d'une rotation → G3 ; l'angle droit, la cocyclicité → G4 ; le
barycentre → G5.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

- **`sav-test`** : (e^{iπ/6})⁴ = e^{i2π/3} = −½ + (√3/2)i ; 4e^{iπ/6} = 2√3 + 2i ; e^{iπ/24}. Trois valeurs distinctes.
- **`polygone-pari`** : z³ = 1 : 1, e^{i2π/3} = −½ + (√3/2)i, e^{i4π/3} = −½ − (√3/2)i ; (−1)³ = −1 ≠ 1 ; k = 3, 4, 5
  redonnent k = 0, 1, 2.
- **`polygone-curseur`** : 2π/n pour n ∈ {2, 3, 4, 6, 8, 12} : π, 2π/3, π/2, π/3, π/4, π/6, tous multiples de π/12.
- **`racines-unite`** : leurre e^{ikπ/n}, n = 3, k = 1 : (e^{iπ/3})³ = e^{iπ} = −1 ≠ 1. Révélation n = 6 : e^{ikπ/3},
  k = 0 à 5 ; k = 6 donne e^{i2π} = 1.
- **`racines-j`** : j² = e^{i4π/3} = e^{−i2π/3} = j̄ ; j + j̄ = 2cos(2π/3) = −1 ; 1 + j + j² = 0 ; j − j̄ = 2i sin(2π/3) = √3 i
  (leurre 1 + √3 i) ; j³ = e^{i2π} = 1.
- **`racines-a`** : 8i = 8e^{iπ/2} ; ρ = 2 ; α = π/6 + 2kπ/3 : π/6, 5π/6, 3π/2 ; points √3 + i, −√3 + i, −2i.
  (√3 + i)² = 2 + 2√3 i ; (2 + 2√3 i)(√3 + i) = 2√3 + 2i + 6i − 2√3 = 8i ✓ ; (−2i)³ = −8i³ = 8i ✓. Leurres :
  (8e^{iπ/6})³ = 512i ; (8e^{iπ/2})³ = (8i)³ = −512i. Vue `r2` : x et y de −2,6 à 2,6.
- **`developper`** : en x = π/3 : cos 3x = cos π = −1 ; ✓ 1/8 − 3 × ½ × ¾ = 1/8 − 9/8 = −1 ; +d1 1/8 + 9/8 = 5/4 ;
  I-pc 1/8. En x = π/4 : ✓ √2/4 − 3√2/4 = −√2/2 = cos(3π/4) ; +d1 √2 ; I-pc √2/4. En x = 0 et π/2, les trois
  options valent cos 3x (1 et 0) : d'où l'indice en π/3. 4cos³(π/3) − 3cos(π/3) = ½ − 3/2 = −1 ✓ ;
  sin 3x = 3sin x − 4sin³x en π/6 : 3/2 − ½ = 1 = sin(π/2) ✓.
- **`moitie`** : 1 + e^{i2π/3} = ½ + (√3/2)i = e^{iπ/3} ; 2cos(π/3) = 1 ✓. Leurres : 2e^{i2π/3} = −1 + √3 i ;
  e^{i2π/3} = −½ + (√3/2)i. Valeurs distinctes. 1 + j = e^{iπ/3} = −j² (j² = e^{−i2π/3}, −j² = e^{i(π − 2π/3)}) ✓.
- **`moitie-signe`** : 1 + e^{i4π/3} = 1 − ½ − (√3/2)i = ½ − (√3/2)i = e^{−iπ/3} ; 2cos(2π/3) = −1 ;
  −e^{i2π/3} = ½ − (√3/2)i ✓. Leurres : « module −1, argument 2π/3 » (−e^{i2π/3}, écriture refusée : module
  négatif) ; e^{i2π/3} = −½ + (√3/2)i ≠.
- **`transformation`** : x = π/2, y = π/6 : e^{iπ/2} + e^{iπ/6} = √3/2 + (3/2)i ; 2cos(π/6)e^{iπ/3} = √3(½ + (√3/2)i) =
  √3/2 + (3/2)i ✓. cos x + cos y = 0 + √3/2 = √3/2 ; ✓ 2cos(π/3)cos(π/6) = √3/2 ; 2sin(π/3)cos(π/6) = 3/2
  (c'est sin x + sin y = 1 + ½ ✓) ; cos(2π/3) = −½. Trois valeurs distinctes.
- **`rappel`** : z⁶ = 1 : e^{ikπ/3}, k = 0 à 5 ; écart π/3. Leurres : π/6 (12 pas pour un tour) ; 2 solutions, écart π.
- **`retour`** : \|u\|² = 1 + (2 − √3)² = 8 − 4√3 = (√6 − √2)² ✓ ; tan arg u = 2 − √3 = tan(π/12) ✓ (SM 2023, 1)c)).
  \|u\| = √6 − √2 ≈ 1,0353. uⁿ réel ⇔ nπ/12 ≡ 0 [π] ⇔ 12 \| n. u⁶ = (8 − 4√3)³ e^{iπ/2}, imaginaire pur ;
  \|u\|¹² = (8 − 4√3)⁶ ≈ 1,0718⁶ ≈ 1,516, u¹² ≈ −1,516. Vue `sp` : x et y de −1,8 à 1,8 (A₁₂ à −1,52).
- **`composee-regle`** : z′ = iz, z″ = 2z′ : z″ = 2iz ; M(2) → M′(2i) → M″(4i).
- **`composee-rot`** : z″ = e^{−iπ/3}(e^{iπ/3}z − 2) + 2 = z + 2 − 2e^{−iπ/3} ; 2e^{−iπ/3} = 1 − √3 i ; vecteur
  1 + √3 i ✓. Leurre I-sens : 2 − 2e^{iπ/3} = 1 − √3 i. O → O → 1 + √3 i ; A(2) → 2e^{iπ/3} = 1 + √3 i →
  e^{−iπ/3}(−1 + √3 i) + 2 = e^{−iπ/3} × 2e^{i2π/3} + 2 = 1 + √3 i + 2 = 3 + √3 i ✓ (même vecteur).
- **`composee-trans`** : ω = 2/(1 − i) = 1 + i ; i(1 + i) + 2 = 1 + i ✓. La rotation de centre 1 + i, d'angle π/2,
  envoie O sur i(0 − 1 − i) + 1 + i = 2 ✓. Exemple de l'`apres` : z″ = 2z + 3, ω = 3/(1 − 2) = −3, 2 × (−3) + 3 = −3 ✓.
- **`composee-homo`** : i × (−2) = −2i = 2e^{−iπ/2} ; z″ = −2i(z − 1) + 1 = −2iz + 1 + 2i ; M(2) → 1 − 2i.
- **`centre-deux-points`** : a = 1 + 3i, b = 3 + i : a − ib = 1 + 3i − 3i + 1 = 2 ; p = 2/(1 − i) = 1 + i ✓ ; vérification
  i(b − p) = i × 2 = 2i = a − p ✓ ; PA = PB = 2. Leurres : b − ia = 3 + i − i + 3 = 6 ; 6/(1 − i) = 3 + 3i ;
  6/(1 + i) = 3 − 3i. 2p = a + b + i(a − b) = 4 + 4i + i(−2 + 2i) = 2 + 2i ✓ (forme SM 2021).
- **`angle-droit`** : A(−1), B(3) ; cercle de centre 1, de rayon 2. M = 1 + 2e^{iπ/4} = 1 + √2 + √2 i, 1 + 2e^{i3π/4},
  1 + 2e^{−iπ/6} = 1 + √3 − i : aucun sur x = 1 (la médiatrice), aucun sur l'axe des réels (la droite). Contrôle
  pour 1 + 2i : (2 + 2i)/(−2 + 2i) = −i ✓. Au milieu 1 : 2/(−2) = −1, réel (indice du leurre médiatrice).
- **`cocyclique`** : A(−1), B(1 + 2i), C(3), D(1 − 2i), tous à distance 2 de 1. (a − c)/(b − c) = −4/(−2 + 2i) =
  (8 + 8i)/8 = 1 + i ; (a − d)/(b − d) = (−2 + 2i)/(4i) = (2 + 2i)/4 = (1 + i)/2 ; quotient ½ ✓. Angles en C et en D :
  π/4 (l'angle au centre de [AB] vaut π/2). Point hors du cercle, E(2 + 2i) : (a − e)/(b − e) = (1 − 8i)/5, quotient
  par 1 + i non réel ((1 − 8i)/(5(1 + i)) = (−7 − 9i)/10).
- **`barycentre`** : g = (2i + 3 × 4)/4 = 3 + ½i ; AG⃗ = 3 − (3/2)i = ¾ AB⃗ ✓. Leurres : (3 × 2i + 4)/4 = 1 + (3/2)i ;
  (2i + 12)/2 = 6 + i.
- **Bac 2021** (a = 1 + 3i, b = −2, c = 2) : 2p = −4 + 6i, p = −2 + 3i ; 2q = c + a + i(c − a) = 3 + 3i + i(1 − 3i) =
  6 + 4i, q = 3 + 2i ; d = 0 ; (p − d)/(q − d) = (−2 + 3i)(3 − 2i)/13 = 13i/13 = i ✓ ; k = a + (i/2)(c − b) = 1 + 5i ;
  E = 2p − b = −2 + 6i, F = 2q − c = 4 + 4i, milieu 1 + 5i ✓ ; (p − k)/(q − k) = (−3 − 2i)/(2 − 3i) =
  (−3 − 2i)(2 + 3i)/13 = −13i/13 = −i ✓ ; quotient −i/i = −1 ✓. Cercle de diamètre [PQ] : centre ½ + (5/2)i,
  rayon √26/2 ≈ 2,55 ; \|0 − centre\| = \|1 + 5i − centre\| = √(¼ + 25/4) = √26/2 ✓. Cas général : i × 2(q − d) =
  i(a − b) + (a − c) = 2(p − d) ✓ et i × 2(p − k) = i(b − a) − (a − c) = 2(q − k) ✓. Vue `b21` : x de −3 à 4,5,
  y de −1 à 6,5.
- **Bac 2024 rattrapage** : z₃ − z₂ = e^{−iπ/2}(0 − z₂) = iz₂ ; z₃ = (1 + i)z₂ = (1 + i)²m = 2im ✓. Leurres : sens
  inverse, z₃ − z₂ = i(0 − z₂), z₃ = (1 − i)(1 + i)m = 2m ; z₂ oublié, z₃ = −iz₂ = (1 − i)m. z₄ = km.
  (z₄ − z₂)/(z₄ − z₁) = (k − 1 − i)/(k − 1). (2i − 1)/(i − 1) = (2i − 1)(−1 − i)/2 = (3 − i)/2 ✓ ((3 − i)(i − 1)/2 =
  (4i − 2)/2 = 2i − 1 ✓). Leurres : 3 − i ; (i − 1)/(2i − 1) = (i − 1)(−2i − 1)/5 = (3 + i)/5. Produit
  R = (k − 1 − i)(3 − i)/(2(k − 1)) = ((3k − 4) − i(k + 2))/(2(k − 1)) ✓ (même valeur que la re-dérivation de
  `bk-2024-r-x3`) ; Im R = 0 ⇔ k = −2 ; R(−2) = −10/(−6) = 5/3. Leurres k = 4/3 (Re R = 0) et k = 2. Non-alignement :
  (z₃ − z₁)/(z₂ − z₁) = (2i − 1)/i = 2 + i ✓. Correspondance avec `cocyclique` : A = M₂, B = M₁, C = M₃, D = M₄ donnent
  ((z₂ − z₄)/(z₁ − z₄)) ÷ ((z₂ − z₃)/(z₁ − z₃)) = ((z₄ − z₂)/(z₄ − z₁)) × ((z₃ − z₁)/(z₃ − z₂)) ✓. Figure m = 1, k = −2 :
  1, 1 + i, 2i, −2 sur le cercle de centre −½ + ½i et de rayon √10/2 ≈ 1,58 (x² + y² + x − y − 2 = 0 : 1 + 1 − 2 = 0,
  1 + 1 + 1 − 1 − 2 = 0, 4 − 2 − 2 = 0, 4 − 2 − 2 = 0 ✓). Vue `b24` : x de −2,6 à 1,8, y de −1,4 à 2,6.
- **`q1`** : z⁴ = 16 : 2e^{ikπ/2}. 4⁴ = 256 ≠ 16 ; (2e^{iπ/4})⁴ = 16e^{iπ} = −16 ≠ 16. **`q2`** : −2i = 2e^{−iπ/2}.
  **`q4`** : voir `moitie-signe` ; e^{i4π/3} ≠ e^{−iπ/3}.
- **Aucune option fausse ne coïncide avec une bonne réponse** ; deux coïncidences en un point trouvées et
  écartées par le choix du point de test (`developper` en 0 et π/2 ; `angle-droit` : les points 1 ± 2i, sur la
  médiatrice aussi, ne sont pas posés à la révélation).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. fiche de mot `racine-n`, **enrichissement, non affichée tant que le point 2 du §9.3 n'est pas fait** | Le 30 mars 1796, Gauss note dans son journal la division du cercle en dix-sept parties : le polygone régulier à 17 côtés se construit à la règle et au compas. Il le publie dans les *Disquisitiones Arithmeticae* (1801), article 365. Le lien avec la leçon : les sommets sont les solutions de z¹⁷ = 1. | [Wikipédia, *Gauss's diary*](https://en.wikipedia.org/wiki/Gauss%27s_diary) (entrée 1) ; [Anderson, Chahal, Top, *The last chapter of the Disquisitiones of Gauss*, arXiv 2110.01355](https://ar5iv.labs.arxiv.org/html/2110.01355) | [S] ; le journal et l'article 365 non lus |
| 2. aucune | Pas d'histoire dans le fil : aucun fait sourcé ne se prête à un pari sur zⁿ = a, les composées ou la cocyclicité sans sortir du cadre (B8). Non utilisés : Cotes et de Moivre (la factorisation de xⁿ − 1 et le polygone), Wessel et Argand (déjà dans la fiche B2). | | |
| 3. aucune | | | |

L'âge de Gauss (18 ans le 30 mars 1796, né le 30 avril 1777) n'est pas affiché : les sources secondaires
divergent (18 ou 19).

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Le statut du sas.** La commande le dit « non vérifié » ; les fichiers disent autre chose, et je le rapporte tel
   quel. `docs/sujets/_incoming/README.md` pose la règle (« Ce dossier n'est PAS une source » tant que la
   vérification adversariale n'a pas laissé sa trace dans le `Statut:`) puis son état au 2026-08-27 : les sept
   sujets de rattrapage, dont `maths-sm-2023-r.md` et `maths-sm-2024-r.md`, sont « vérifiés ET convertis ».
   `JOURNAL-VERIFICATION.md` (l. 17-18) les dit « vérifié », 4/4 et 5/5. Chaque exercice de SM 2024 r porte
   « Statut: vérifié — re-fetch indépendant + re-dérivation (vérificateur adversarial, 2026-08-23) », sa passe n'a
   trouvé « aucun défaut », et l'exercice 3 est dans la banque (`bk-2024-r-x3`, re-dérivé une seconde fois à la
   conversion). **Réserves** : (a) cette passe est antérieure à la règle du 2026-08-27 (« la lecture visuelle seule
   ne suffit pas ») ; elle contient une re-dérivation mathématique, qui est un contrôle non visuel au sens de cette
   règle (point 2), et un contrôle du titre de la page, mais ni MD5 ni double téléchargement (points 3 et 4) ;
   (b) le fichier n'a pas été déplacé vers `docs/sujets/maths/` (point 4 de la règle : le déplacement vient après).
   **Les six sujets de session normale du sas** (2017, 2021, 2022, 2023, 2024, 2025) ne transcrivent que leur
   problème d'analyse : leurs exercices de complexes sont ceux de `nombres-complexes-2.md`, déjà lus. Rien de
   zⁿ = a, des composées, du barycentre ou de la cocyclicité n'y est. Le relecteur de fidélité tranche la décision 3.
2. **Gauss, 1796** : journal et *Disquisitiones* (article 365) non lus ; seulement deux sources secondaires. La
   fiche ne s'affiche pas avant.
3. **SM 2023, 3)a)**, citée à `retour` : la note de lecture du fichier (l. 201, l. 208) signale ℕ « (glyphe à
   confirmer) » aux questions 2 et 3 ; le texte cité, tel que transcrit (l. 222-223), dit « Pour tout entier naturel
   n » en toutes lettres et ne porte pas le symbole. À confirmer sur le scan.
4. **SM 2022, II.1** : le nom de la transformation (φ) est « (glyphe à confirmer) » (l. 110). L'`apres` de `moitie`
   ne le nomme pas : il écrit « la transformation z′ = (1 + j)z du sujet SM 2022 ».
5. **Les figures des deux exemples du bac** sont tracées pour des valeurs choisies (a = 1 + 3i, b = −2, c = 2 ;
   m = 1, k = −2) : ce ne sont pas des figures du sujet, et l'écran le dit.
6. **Les prérequis de géométrie** : le cercle de diamètre l'hypoténuse (collège), l'angle inscrit et sa réciproque
   (« cocyclicité » ; `lesson.md` R6 le nomme « dans tes cours de géométrie »), le barycentre de points pondérés
   (1ère Bac SM) : classes non vérifiées dans les programmes. `cocyclique` et `barycentre` redonnent chacun la
   définition qu'ils emploient.
7. **L'angle moitié dans les sujets** : `complexes-3` (§1.3) écrit qu'« un seul sujet lu emploie » l'angle moitié
   (SM 2020, I.2.b). SM 2019, I.2.a l'emploie aussi : z₁ + z₂ = (1 + i)(1 + m) (somme des racines de (E)) avec
   m = e^{iθ}, 0 < θ < π, donne 2√2cos(θ/2)e^{i(π/4 + θ/2)} [DÉDUIT par le calcul, aucun corrigé lu]. Correction du
   plan de `complexes-3` à faire par une autre séance.
8. **SM 2017, partie 2, 2.c** (cocyclicité de Ω, M, M₁, M₂) **n'est pas pris** pour l'exemple commenté, alors que
   l'esquisse de `complexes-3` (§11) le proposait : l'ensemble cherché est la droite (AB) privée de points dont la
   liste dépend de cas dégénérés (M = Ω, milieu de [AB], est sur cette droite) ; je n'ai pas de corrigé pour savoir
   ce que le barème attend. SM 2021 n'a pas ce cas.
9. **La visibilité de `complexes-4`** : la route seule (`filieres="SM-A · SM-B"`) ne la cache pas ; que le tableau de
   bord ne la propose qu'en SM (`useFiliere`, `curriculum.ts`) n'est pas vérifié (`complexes-3` §9.3 point 9, inchangé).
10. **La fin de `complexes-2`** (`complexes-2-moteur.js` l. 404) annonce toujours à toutes les filières « en SM :
    les racines n-ièmes, les composées de transformations, la cocyclicité » : à changer (autre leçon, séance
    principale ; `complexes-3` §9.3 point 8).
11. **Les conceptions ajoutées** (+p1, +r1, +d1, +c1 à +c3, +g1, +k1, +k4, +b1, +b2, +e15, +s) : aucune mesure de
    fréquence.
12. **Le contrôle `n` sur `plan`** : copié de `complexes-3-moteur.js`, il règle des clés de listes (`pts`, `segs`) et
    non un paramètre numérique ; à vérifier que la reprise après rechargement (`noyau.js`) restitue le cran.
13. **390 px** : la dérivation de `bac-a` (8 lignes), les options de `composee-trans`, `q2`, `q4`, l'énoncé de 2021
    (deux questions et leurs sous-questions), le polygone à 12 côtés (aucune étiquette, à garder ainsi).
14. **Niveaux des gabarits** : le classement de chaque gabarit dans une habileté est une lecture de l'auteur ; les
    poids sont ceux du cadre SM (`maths-sm.yaml` l. 21-23, p. 6).

---

## 10. Décisions (le propriétaire a délégué : le choix par défaut est celui qui s'applique)

1. **La scène `plan`.** **Par défaut** : copie adaptée de `complexes-3-scenes-b.js`, augmentée du geste `rot`, des
   arcs et de la spirale de `complexes-2-scenes-b.js`, 13 points et 12 segments ; ce n'est pas un type nouveau (les
   trois morceaux existent déjà dans une scène `plan`). Alternative : deux scènes `plan` distinctes (une par
   origine), au prix d'un changement de scène à chaque partie.
2. **La scène `onde` pour la seule étape `developper`.** **Par défaut** : oui, copie de `complexes-3-scenes-a.js`, liste
   `FN` changée ; la courbe posée sur cos 3x montre que l'identité vaut pour tout x. Alternative : rester sur `plan`
   et contrôler en x = π/3 dans l'`apres`.
3. **L'exemple que l'élève complète vient du sas (SM 2024 rattrapage, partie II).** **Par défaut** : oui, cité depuis
   `_incoming/maths-sm-2024-r.md` avec la réserve du §9.3 point 1 portée dans la remise ; c'est le seul sujet lu qui
   réunit une rotation, une homothétie et la cocyclicité. Alternative : le repli du §7.2 (SM 2017, partie 2,
   1)a)-b)), fichier vérifié, sans cocyclicité.
4. **L'exemple commenté : SM 2021, 2)b), 2)c), 3)b)**, au lieu de SM 2017 proposé par l'esquisse (§9.3 point 8),
   avec une figure tracée pour a = 1 + 3i, b = −2, c = 2. **Par défaut** : oui, la figure annoncée « tracée pour… ;
   le sujet n'en donne pas ». Alternative : pas de figure (l'énoncé seul).
5. **Le retour est une question de sujet (SM 2023, 3)a)) placée hors de la partie « Au bac ».** **Par défaut** :
   oui ; elle ferme le fil « tourner n fois » et affronte B-2. Alternative : l'hexagone de l'esquisse (z⁶ = 64, le
   côté), sans sujet.
6. **Le mélange des niveaux.** **Par défaut** : 40 / 40 / 20, les poids du cadre SM, puisque tous les gabarits sont
   SM. (L'ADR 0052, point 3, a fixé 50 / 35 / 15 pour `complexes-3`, leçon des trois filières ; la raison ne vaut pas
   ici.)
7. **Les formules de transformation et le développement en gabarit.** **Par défaut** : les sommes seulement
   (cos x + cos y, sin x + sin y), le développement aux degrés 2 et 3, 1 + e^{iθ} seul ; les différences, cos 4x et
   1 − e^{iθ} retirés faute d'étape (B7). Alternative : une étape `difference` (e^{ix} − e^{iy}, le facteur 2i) après
   `transformation` (33 étapes).
8. **Les composées** : deux rotations par le cas des angles opposés (la translation, le piège) ; l'homothétie suivie
   d'une translation par l'exemple de l'`apres` de `composee-trans`. **Par défaut** : ainsi (le cas général de deux
   rotations et l'homothétie suivie d'une translation en G3). Alternative : une étape de plus pour l'homothétie et
   la translation (33 étapes).
9. **L'histoire.** **Par défaut** : aucune place affichée ; la fiche Gauss écrite et masquée jusqu'à la lecture de la
   source (§9.3 point 2). Alternative : aucune fiche.
10. **Le barycentre** : une étape, sans sujet (aucun sujet lu n'en pose). **Par défaut** : ainsi, reliée au fil par le
    centre du triangle des racines (`apres`). Alternative : le retirer de la leçon et le laisser au gabarit seul (B7
    l'interdit : à ne pas prendre).
11. **Le rappel à 37,5 %** (12ᵉ sur 32), sur les racines (étapes 4 et 5), juste avant le retour. **Par défaut** : ainsi.
12. **Route, fichiers et préfixe.** **Par défaut** : `/pilote/complexes-4`, titre « Nombres complexes : compléments
    SM », `filieres="SM-A · SM-B"` ; `app/pilote/complexes-4/page.tsx`, `complexes-4.css` si besoin,
    `exercices/page.tsx` ; `components/pilote/Complexes4Pilote.tsx`, `complexes-4-moteur.js`, `-outils.js`
    (et `-corps.js` si le corps exact de `complexes-2-corps.js` et `complexes-3-corps.js` ne suffit pas pour √26 et
    √10), `-scenes-a.js` (`savoir`, `onde`), `-scenes-b.js` (`plan`), `-scenes-c.js` (`quiz`, `end`) ;
    `exercices/complexes-4.js` ; déclarations dans `exercices/catalogue.js`, `pilotes-parcours.mjs`,
    `pilotes-regles.mjs`, `app/sitemap.ts` ; conceptions `cx4.*` ; contenu `content/maths/nombres-complexes-2/`.
13. **L'annonce de la leçon.** **Par défaut** : aucune annonce dans `complexes-3` (le kit ne sait pas la réserver à SM) ;
    l'élève de SM la trouve dans sa liste. Alternative : rien d'autre tant que `noyau.js` n'a pas de variable de
    filière (ADR 0052, conséquences).

---

## 11. Écarts avec l'esquisse (`complexes-3.md` §11)

- **32 étapes au lieu de 31.** Ajoutées : `composee-regle` (la règle commune, enseignée avant d'être demandée),
  `q4` (le signe de l'angle moitié en bilan), `bac-2-c`. Retirées : `racines-nombre` (devenue le leurre I-nb de
  `racines-unite`, comme l'esquisse le prévoyait), le `retour` à l'hexagone (remplacé par SM 2023, 3)a), décision 5).
- **Ordre** : l'angle moitié vient avant les formules de transformation, qui en sont la généralisation (même
  losange) ; le rappel suit la partie trigonométrique, sur les racines, pour rester entre 30 et 70 %.
- **Le bac** : SM 2021 devient l'exemple commenté (au lieu de SM 2017, §9.3 point 8) ; SM 2024 rattrapage, lu dans le
  sas, devient l'exemple complété (décision 3).
- **Leurres de l'esquisse changés** : `composee-rot` n'oppose plus « centre O » à un cas général, il porte sur des
  angles opposés (la translation) ; `composee-homo` porte sur le signe du rapport et l'addition des coefficients ;
  B-3 passe en `composee-regle` et `q2`.
- **Le constat « aucun sujet ne pose zⁿ = a, une composée nommée, un barycentre »** de l'esquisse tient après la
  lecture du sas (§7.3) ; l'angle moitié a un second sujet (SM 2019, §9.3 point 7).
