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
> **Format** : 34 étapes, 1 pari de prédiction, 28 questions à bonne réponse (dont 6 « Vérifie »),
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
(`moitie`, `transformation`), et leur différence est l'autre diagonale (`difference`). Composer deux transformations, c'est multiplier leurs coefficients : les angles
s'ajoutent, et deux rotations d'angles opposés ne tournent plus du tout (`composee-rot`). Enfin, l'argument
mesure un angle vu d'un point : l'angle droit donne un cercle, deux angles égaux donnent quatre points sur un
cercle. Au retour, la question du bac SM 2023 (3)a)) : au bout de combien de pas de π/12 revient-on sur la
droite de départ ?

### 1.2 Les capacités officielles (mot pour mot)

Cadre 2025 SM, « Deuxième sous-domaine : Les nombres complexes » (`maths-sm.yaml` l. 107-118 ; capacités
l. 109-118), pages 4 et 5 (champ `page`).

| Id | p. | Libellé (cadre 2025) | Étapes ; gabarits |
|---|---|---|---|
| `sm 2.2.1` (**partiel** : l'angle moitié, le calcul en forme exponentielle) | 4 | « Maitriser le calcul algébrique sur les nombres complexes (dans chacune de leurs écritures : algébrique, trigonométrique et exponentielle). » | `sav-test`, `racines-j`, `moitie`, `moitie-signe`, `difference`, `retour`, `bac-2`, `bac-2-b`, `q4` ; G1, G2 |
| `sm 2.2.2` (**partiel** : mesure d'angles, alignement, barycentre, cocyclicité ; la distance est à `complexes-3`) | 4 | « Traduire, en utilisant l'outil complexe, les concepts géométriques suivants : distance de deux points, mesure d'angles, barycentre, alignement de points, colinéarité et orthogonalité de vecteurs et cocyclicité de quatre points... » | `retour` (alignement), `angle-droit`, `cocyclique`, `barycentre`, `bac`, `bac-a`, `bac-a-2`, `bac-2-c`, `q1`, `q3` ; G4, G5 |
| `sm 2.2.3` | 4 | « Interpréter géométriquement des expressions complexes. » | `polygone-curseur`, `racines-a`, `moitie`, `transformation`, `difference`, `angle-droit` ; G1, G4 |
| `sm 2.2.4` (**partiel** : formules de transformations et développement ; la linéarisation est à `complexes-3`) | 4 | « Utiliser les nombres complexes dans le calcul trigonométrique (formules de transformations, linéarisation et développement). » | `developper`, `moitie`, `transformation`, `difference` ; G2 |
| `sm 2.2.7` | 4 | « Résoudre des équations du type z^n = a et reconnaitre l'interprétation géométrique de l'ensemble de ses solutions. » | `polygone-pari`, `polygone-curseur`, `racines-unite`, `racines-j`, `racines-a`, `rappel` ; G1 |
| `sm 2.2.8` | 5 | « Déterminer les expressions complexes des transformations usuelles et de leurs composées (composée de deux rotations, composée d'une rotation et d'une translation, composée d'une homothétie et d'une translation et composée d'une rotation et d'une homothétie). » | `composee-regle`, `composee-rot`, `composee-trans`, `composee-homo`, `q2` ; G3 |
| `sm 2.2.9` | 5 | « Utiliser les expressions complexes des transformations usuelles pour l'étude de situations géométriques. » | `centre-deux-points`, `bac`, `bac-a`, `bac-2`, `bac-2-b` ; G3 |
| `sm 2.2.10` | 5 | « Utiliser les nombres complexes dans la résolution de problèmes géométriques. » | `retour`, `angle-droit`, `cocyclique`, `bac-a-2`, `bac-2-c`, `q1` ; G4 |

**`retour` n'est pas étiqueté `sm 2.2.7`** : SM 2023, 3)a) ne résout aucune équation zⁿ = a ; on y lit l'argument de uⁿ
(Moivre, `2.2.1`) et un alignement (`2.2.2`), dans un problème géométrique (`2.2.10`). **`bac-2` et `bac-2-b` portent
`2.2.9`** (le centre et l'écriture d'une rotation) ; l'alignement et le cercle de diamètre (`2.2.2`, `2.2.10`) se jouent à `bac-2-c`.

**Les quatre composées du cadre** sont toutes montrées : deux rotations (`composee-rot`), une rotation et une
translation (`composee-trans`), une homothétie et une translation (l'`apres` de `composee-trans`, avec un
exemple calculé, et G3), une rotation et une homothétie (`composee-homo`). La règle commune (le coefficient de la
composée est le produit des coefficients) est enseignée avant, à `composee-regle`. Les composées de centres
différents se ramènent à z″ = az + b (l'`apres` de `composee-homo`, un exemple calculé).

**Les formules de transformation du cadre** (« formules de transformations », sans restriction) : les sommes
(`transformation`) et les différences (`difference`, avec 1 − e^{iθ}). **Le développement** : le cadre ne borne
pas le degré ; la leçon enseigne le degré 3 (`developper`) et montre cos 4x dans son `apres`, par choix de place,
pas par une borne du cadre (écart noté au §9.3, point 15).

**Au cadre de tous, ici par choix de place [DÉDUIT]** (fixé par l'ADR 0052, point 3) : l'angle moitié
(`moitie`, `moitie-signe` ; technique de `sm 2.2.1` et de `sexp 2.4.1`, même contenu, libellés voisins : SM
« dans chacune de leurs écritures : algébrique, trigonométrique et exponentielle », `maths-sm.yaml` l. 109 ; SExp
« dans ses différentes écritures : algébrique, trigonométrique et exponentielle », `maths-sexp.yaml` l. 111, p. 4)
et les ensembles définis par un argument (`angle-droit` ; `sexp 2.4.4` nomme « mesure des angles » et
« orthogonalité de vecteurs »). Côté PC et SVT, les fiches `angle-moitie` et `ensemble-argument` de `complexes-3`
les montrent ; l'étiquette « pour aller plus loin » de ces fiches est une question ouverte au propriétaire (§9.3,
point 16). **Propres au cadre SM** : zⁿ = a, les composées, le barycentre, la cocyclicité, les formules de
transformation et le développement (`sexp 2.4.3` ne nomme que la linéarisation).

**Prérequis non testés seuls** : le binôme (`developper`, dit en raison de ligne), l'angle inscrit (`cocyclique`,
dit dans le texte), le barycentre vectoriel (`barycentre`, dit dans le texte).

### 1.3 Hors de cette leçon

- **Déjà fait** : la linéarisation, les formules d'Euler, la médiatrice et le cercle par un module
  (`complexes-3`) ; les transformations seules, l'angle par un quotient, l'alignement, la nature d'un triangle
  (`complexes-2`) ; le second degré, y compris à coefficients complexes (`sm 2.2.5`, `2.2.6`, `complexes`).
- **Dans une autre notion** : (ℂ*, ×) et ses sous-groupes, les morphismes (sous-domaine 2.4, « Structures
  algébriques », `maths-sm.yaml` l. 129-139), même quand un sujet les pose sur ℂ (SM 2023 rattrapage, exercice 3 ;
  SM 2024 rattrapage, exercice 4).
- **Montré sans question** : le développement de cos 4x (l'`apres` de `developper`) ; G2 ne le tire qu'au niveau 3
  (décision 7).
- **Mot évité** : « similitude ». Le cadre dit « composée d'une rotation et d'une homothétie » (`sm 2.2.8`) ; la
  leçon dit de même. Le mot de `lesson.md` (R5, « une similitude directe ») n'est pas repris.
- **Enrichissement** : la constructibilité du polygone à 17 côtés (Gauss), dans une fiche seulement, non affichée
  tant que la source n'est pas lue (§9.2).

### 1.4 Filières

| | PC, SVT | SM-A, SM-B |
|---|---|---|
| `complexes-4` | **jamais affichée** (route SM) | les 34 étapes |
| Capacités | aucune | `sm 2.2.1` (partiel), `2.2.2` (partiel), `2.2.3`, `2.2.4` (partiel), `2.2.7` à `2.2.10` |
| Étapes réservées | sans objet | aucune : toute la leçon est SM |
| Bac affiché | sans objet | SM 2021 (§7.1) ; SM 2017 (§7.2) ; SM 2023, 3)a), au retour |
| Gabarits | aucun | les cinq, `filieres: ['SM']` |

**Ce que voit un élève de PC ou de SVT** : rien de cette leçon, si la liste du tableau de bord ne la propose qu'en
SM ; la route seule ne la cache pas à qui a le lien (§9.3 point 9). Les fiches « pour aller plus loin » de
`complexes-3` restent sa seule vue de l'angle moitié et des ensembles par un argument.

---

## 2. L'énigme et son retour

**L'énigme (partie 1, scène `plan`).** Le cercle de rayon 1, le point 1. « Dans ℝ, x³ = 1 n'a qu'une solution.
Dans ℂ ? »

1. **`polygone-pari`** (pari de prédiction, quatre options de même forme : une seule, deux, trois, une infinité) :
   la révélation place e^{i2π/3}, puis e^{i4π/3}, puis les trois arcs de 2π/3 qui ramènent à 1, puis le
   triangle (un changement à la fois). Rédigée au §5.1.
2. **`polygone-curseur`** (manipulation) : n ∈ {2, 3, 4, 6, 8, 12} ; les n solutions de zⁿ = 1 et le polygone.
   Aucun angle n'est écrit.

**Les questions laissées ouvertes** : pourquoi exactement n solutions, et à quels angles ? Elles se ferment à
`racines-unite` (e^{i2kπ/n}, k de 0 à n − 1, un polygone régulier). Le fil « tourner n fois pour revenir » reste
ouvert.

**Le retour (`retour`, partie 4, juste après le rappel ; `sm 2.2.1`, `2.2.2`, `2.2.10`).** La question 3)a) du sujet SM 2023 : u = (√6 − √2)e^{iπ/12}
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
transformation) → 9 bis. e^{ix} − e^{iy} = 2i sin((x − y)/2)e^{i(x + y)/2}, l'autre diagonale (le facteur i) ;
cos x − cos y, sin x − sin y, 1 − e^{iθ} → (pause et rappel) → 10. retour : uⁿ aligné avec 1 quand nπ/12 ≡ 0 [π] → 11. composer :
z″ = (a′a)z + (a′b + b′), les angles s'ajoutent, les rapports se multiplient → 12. deux rotations d'angles
opposés : une translation → 13. une rotation, puis une translation : une rotation de même angle ; une homothétie,
puis une translation : une homothétie de même rapport → 14. une rotation et une homothétie de même centre :
z′ − ω = ke^{iθ}(z − ω) ; de centres différents : z″ = az + b, centre b/(1 − a) → 15. le centre d'une rotation qui envoie B sur A → 16. (z − a)/(z − b) imaginaire
pur : le cercle de diamètre [AB] → 17. quatre points cocycliques : un quotient de deux quotients réel → 18. le
barycentre : g = (αa + βb)/(α + β) → 19. au bac : deux centres de rotation et un cercle (SM 2021), une rotation,
un point fixe, une rotation et un alignement qui donne un cercle (SM 2017).

**Une lettre par objet** : z = ρe^{iα} l'inconnue de zⁿ = a, et a = Re^{iΦ} son second membre (comme `lesson.md`
R4) ; θ l'angle de 1 + e^{iθ} ; x et y les angles des formules de transformation (pas p et q, qui sont des affixes
au bac 2021) ; k l'indice des racines (parties 1, 2, 4), et le rapport d'une homothétie dans la partie 5 et au bac
2024, comme dans `complexes-2` et dans le sujet : les deux usages ne se croisent dans aucune étape.

### 3.1 La figure-clé : le cercle de rayon 1 et ce qu'on y fait tourner (scène `plan`)

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `polygone-pari` | le cercle, le point 1 ; au `reveal`, e^{i2π/3}, puis e^{i4π/3}, puis les trois arcs de 2π/3 qui reviennent à 1, puis le triangle |
| 2 | `polygone-curseur` | le curseur n ; les n points et le polygone suivent, sans étiquette d'angle |
| 3 | `racines-unite` | le point 1 seul ; au `reveal`, les six points z₀ à z₅ (n = 6), puis z₆ qui retombe sur z₀ |
| 4 | `racines-j` | le triangle 1, j, j², étiqueté ; au `reveal`, la somme j + j² (le parallélogramme) au point −1, puis O marqué |
| 5 | `racines-a` | le cercle de rayon 1 seul ; au `reveal`, le cercle de rayon 2, les trois solutions de z³ = 8i, le triangle |
| 6 | `moitie` | 1 et e^{i2π/3} ; au `reveal`, le losange, sa diagonale jusqu'à e^{iπ/3}, l'arc θ/2 |
| 7 | `moitie-signe` | 1 et e^{i4π/3} ; au `reveal`, le losange, la diagonale jusqu'à e^{−iπ/3}, e^{i2π/3} en pointillés de l'autre côté |
| 8 | `transformation` | e^{iπ/2} et e^{iπ/6} ; au `reveal`, le losange et sa diagonale jusqu'à √3e^{iπ/3} |
| 9 | `difference` | i et e^{iπ/3} ; au `reveal`, la corde de e^{iπ/3} à i, puis sa copie depuis O jusqu'à i − e^{iπ/3}, l'équerre avec la direction e^{i5π/12} |
| 10 | `rappel` | le cercle vide ; au `reveal`, l'octogone |
| 11 | `retour` | O et A₀ ; au `reveal`, la spirale A₁ à A₁₂, la droite (OA₀) en pointillés |

**Ses paris** : `polygone-pari` (pari de prédiction : combien de solutions ?), `moitie` (question : module et
argument d'une somme, posée sur la figure avant toute formule), `retour` (question de sujet : quand revient-on sur
la droite ?). Le pari de l'énigme revient deux fois : à `racines-unite` (le compte des solutions distinctes, k de
0 à n − 1) et à `rappel` (les seules réelles).

**Hors figure** : `developper` sur `onde` ; les parties 5 et 6 sur `plan`, d'autres configurations ; le bac sur
`plan`, vues `b21` et `b17`.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Résoudre zⁿ = a | zⁿ = a | 3 |
| 3 | Le calcul trigonométrique | Trigo | 5 |
| 4 | Retour à l'énigme | Retour | 2 (dont le rappel) |
| 5 | Composer des transformations | Composées | 5 |
| 6 | Angles et barycentre | Géométrie | 3 |
| 7 | Au bac | Au bac | 7 |
| 8 | Bilan | Bilan | 5 |

**34 étapes.** Notation : P pari de prédiction ; Q question (une `ok`, indice, second essai) ; V `verifie` ;
D `deriv` ; M manipulation. **Le rappel est la 13ᵉ étape sur 34 (38 %)**, précédé de la pause, en tête de la
partie 4. A7 : aucune suite de plus d'une étape sans pari ni « Vérifie » (`bac-a` puis la question `bac-a-2` ;
`bac-copie` seule). **Titres** :
aucun ne donne une réponse. Pas « Les racines n-ièmes » (le nom arrive à `racines-unite`), pas « L'angle moitié »
(`moitie` le nomme), pas « Un angle, un cercle » (`angle-droit` demande le cercle). Les sous-titres de scène disent
l'objet, jamais le résultat (« z³ = 1 », « Deux rotations », pas « une translation »).

**Règle des options**, reprise de `complexes-2` et `complexes-3` : quand la réponse a deux composantes (module et
argument, nombre et écart, membre de gauche et membre de droite), un vote entre options (la valeur la plus
fréquente de chaque composante) ne désigne pas la bonne. Contrôle noté au §4 (« vote : »). **Conséquence**, avec
trois options : une composante de la bonne réponse y est seule, et c'est elle qui décide. Elle doit être **ce que
l'étape enseigne** ; la table ci-dessous le vérifie question par question.

| Étape | Composante seule dans ✓ | Ce que l'étape enseigne | Accord |
|---|---|---|---|
| `racines-unite` | l'exposant 2kπ/n | nα ≡ 0 [2π], donc α = 2kπ/n | oui |
| `racines-a` | l'argument π/6 + 2kπ/3 | (Φ + 2kπ)/n | oui |
| `moitie` | l'argument π/3 | l'angle moitié | oui |
| `moitie-signe` | l'argument −π/3 (module 1 deux fois) | le demi-tour quand 2cos(θ/2) < 0 | oui |
| `difference` | le facteur 2i | e^{ia} − e^{−ia} = 2i sin a | oui |
| `rappel` | l'écart π/4 (8 deux fois) | le pas 2π/n | oui |
| `composee-regle` | « les rapports se multiplient » | la règle des modules | oui (l'angle est le leurre des rôles) |
| `centre-deux-points` | le membre de gauche a − p | qui est l'image (z′), et le centre des deux côtés | oui |
| `bac-a-2` | « réel » | le critère de cocyclicité | oui |
| `q4` | l'argument −π/4 | le signe de 2cos(θ/2) | oui |

Les autres questions ont des options à une seule composante (`composee-rot`, `composee-trans` : la nature est
partagée, seul l'élément caractéristique décide).

### 3.3 Conventions et notations

- Notations des sujets : « repère orthonormé direct » ; e^{iθ} ; j = e^{i2π/3} (SM 2022) ; « 1 + √3 i », jamais
  « 1 + √3i » (KaTeX `1 + \sqrt{3}\,i`, espace fine U+2009 dans le SVG, comme `complexes-3` §3.3).
- Toute égalité d'arguments affichée porte son module : « ≡ π/2 [π] », « ≡ 0 [2π] ». Les options n'en portent
  jamais (aucune ne doit être « la seule avec [2π] ») : elles disent « argument π/3 ».
- Les angles en radians. Un argument se donne par sa mesure principale dans ]−π ; π] dans les options (−π/3, pas
  5π/3) ; l'`apres` dit l'équivalence quand elle sert (« e^{−iπ/3} = e^{i5π/3} »).
- Le module de a est écrit R^{1/n} dans la formule, ∛8 = 2 dans l'exemple (puissances réelles : `sm 1.3.15`).
- Un angle négatif : `-\dfrac{\pi}{3}` dans KaTeX, et entre parenthèses après « d'angle » :
  « d'angle $\left(-\dfrac{\pi}{3}\right)$ », comme les sujets (SM 2021 l. 249 ; SM 2018 l. 320, source retypée, écrit
  « d'angle $-\dfrac{\pi}{2}$ » sans parenthèses) ;
  `e^{-i\frac{\pi}{3}}` en exposant, U+2212 dans le SVG. Concerne `composee-rot`, `composee-homo` (`apres`),
  et G3 (SM 2017 n'en contient pas).
- Vecteurs : AB⃗ en html, `\overrightarrow{AB}` en KaTeX. L'angle vu de M s'écrit (MB⃗, MA⃗), dans l'ordre du quotient
  (z − a)/(z − b).
- 390 px : les dérivations longues (`bac-a`, 5 lignes ; `bac-a-2`, une ligne et la question) en lignes courtes ; les énoncés en `html` ; les options de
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
pour `centre-deux-points`, `composee-homo`, `composee-trans` et `bac-2-b` ; (2) les arcs d'angle (`arcs`, `ar`, avec leur
étiquette), pour l'énigme, `moitie`, `transformation`, `difference` (l'équerre), `cocyclique` ; (3) la spirale des puissances (`spir`, de −1 à
12), dont la liste `SPIR` devient u^k, k de 0 à 12, pour `retour`. **Ce qui change de taille** : 13 emplacements de
points au lieu de 6 (le polygone à 12 côtés et son point 1 ; les sept points du bac 2021), 12 segments au lieu
de 8 (ses côtés). **Vues** : `u` (cercle de rayon 1), `r2` (rayon 2, `racines-a`), `sp` (spirale, rayon 1,6),
`tr` (composées), `med` (`angle-droit`, `cocyclique`), `bar`, `b21`, `b17` (§9.1 : x de −0,8 à 1,8, y de −0,5 à 1,5).

**Le curseur de `polygone-curseur`** : le contrôle `n` de `complexes-3-moteur.js` (l. 335-353), copié ; ses crans
deviennent la liste {2, 3, 4, 6, 8, 12} et il règle `pts` et `segs` de la scène `plan` (clés `r2` à `r12`), au lieu
du paramètre `n` de `onde`. `noyau.js` ne change pas.

**Garde (M9)** : `polygone-pari` n'a que le point 1 avant son `reveal` ; `polygone-curseur` n'écrit aucun angle ni
aucune affixe ; `racines-unite` n'a pas l'hexagone avant ; `racines-j` ne marque ni −1 ni O ; `racines-a` ne trace
ni le cercle de rayon 2 ni les solutions ; `moitie`, `moitie-signe`, `transformation` n'ont ni losange, ni diagonale,
ni arc ; `difference` n'a ni corde ni équerre ; `polygone-curseur` affiche le nombre de points, jamais un angle ni
une formule ; `rappel` vide le cercle ; `retour` n'a ni spirale ni droite ; `composee-rot` ne place pas les images ;
`composee-trans` ne marque pas le centre ; `centre-deux-points` ne place pas P ; `angle-droit` n'a ni M ni cercle ;
`cocyclique` n'a ni arc ni cercle ; `barycentre` ne place pas G ; `bac-2` ne trace aucun rayon ; `bac-2-b` ne fait pas
tourner M₂ ; `bac-2-c` ne trace ni le cercle ni l'angle droit. Règles 08 §3 : positions calculées, 11 px au moins à 390 px, un seul accent.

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
| 5 `racines-unite` · D puis Q (2.2.7) | vue `u` ; le cercle, le point 1 ; sous-titre « zⁿ = 1 ». Texte : « Cherche les solutions sous la forme z = ρe^{iα}, avec ρ > 0. » `deriv` : 1. zⁿ = ρⁿe^{inα} · r : Moivre ; 2. zⁿ = 1 ⇔ ρ = 1 et nα ≡ 0 [2π] · r : deux complexes non nuls égaux ont même module et même argument, à 2π près ; ρⁿ = 1 avec ρ > 0 donne ρ = 1 | `reveal` : n = 6, les points z₀ à z₅ posés un à un, puis z₆ qui retombe sur z₀ ; `apres.tex` : z_k = e^{i2kπ/n}, k ∈ {0, 1, …, n − 1} ; `html` : « Chaque pas de k ajoute 2π/n ; k = n fait un tour complet et revient à 1. Ce sont les [[racine-n\|racines n-ièmes de l'unité]] : les sommets d'un polygone régulier à n côtés, inscrit dans le cercle de centre O et de rayon 1. » ; `fort` : « zⁿ = 1 a exactement n solutions. » | « Les solutions ? » Trois listes finies de même forme. ✓ « e^{i2kπ/n}, k ∈ {0, …, n − 1} » · ✗ « e^{ikπ/n}, k ∈ {0, …, n − 1} » (I-pas, principal : nα ≡ 0 lu à π près, un demi-tour ; n valeurs, comme ✓) · ✗ « e^{ikπ/n}, k ∈ {0, …, n} » (I-pas et I-nb : le demi-tour, et z_n compté en plus). Vote : kπ/n deux fois, {0, …, n − 1} deux fois : le vote donne le premier leurre. Le compte (n points, lu à `polygone-curseur`) ne départage pas ✓ et le leurre principal : il faut lire l'exposant. Indices : (kπ/n, n − 1) « Pour n = 3 et k = 1 : (e^{iπ/3})³ = ? Vaut-il 1 ? » ; (kπ/n, n) « Teste n = 3, k = 1 : (e^{iπ/3})³ vaut-il 1 ? Puis compte les valeurs de k dans {0, …, n}. » |
| 6 `racines-j` · Q (2.2.7, 2.2.1) | vue `u` ; le triangle 1, j, j², étiqueté « j = e^{i2π/3} », « j² ». Texte : « Pour n = 3, on note j = e^{i2π/3} : les solutions de z³ = 1 sont 1, j et j². Et j² = e^{i4π/3} = e^{−i2π/3}, le conjugué de j. » | `reveal` : j + j² construit en parallélogramme, au point −1, puis O marqué ; `apres` : « j + j² = j + j̄ = 2cos(2π/3) = −1, donc 1 + j + j² = 0. C'est la question 1 du sujet SM 2022 : « Vérifier que : j³ = 1 et 1 + j + j² = 0 » (0,5). » | « 1 + j + j² = ? » ✓ 0 · ✗ 2 (+t1, principal : cos(2π/3) pris pour +½, d'où j + j̄ = 1) · ✗ 1 + √3 i (+e1 : j + j̄ pris pour la différence, 2i sin(2π/3)). Indices : (2) « cos(2π/3) : le point j est-il à droite ou à gauche de l'axe des imaginaires ? » ; (1 + √3 i) « Un nombre et son conjugué : leur somme est réelle. Que vaut j + j̄ ? » |
| 7 `racines-a` · D puis Q (2.2.7, 2.2.3) | vue `r2` ; le cercle de rayon 1 seul ; sous-titre « z³ = 8i ». Texte : « Même méthode, avec un second membre qui n'est pas 1. » `deriv` : 1. 8i = 8e^{iπ/2} · r : \|8i\| = 8, et 8i est sur la demi-droite des imaginaires positifs ; 2. z³ = 8i ⇔ ρ³ = 8 et 3α ≡ π/2 [2π] · r : même module, même argument | `reveal` : le cercle de rayon 2, puis 2e^{iπ/6}, 2e^{i5π/6}, −2i et le triangle ; `apres.tex` : z_k = R^{1/n}e^{i(Φ + 2kπ)/n} pour a = Re^{iΦ} ; `html` : « Vérifie : (−2i)³ = −8i³ = 8i. Les solutions de zⁿ = a, a ≠ 0, sont les sommets d'un polygone régulier à n côtés, inscrit dans le cercle de centre O et de rayon \|a\|^{1/n}. » | « Les solutions ? » ✓ « 2e^{i(π/6 + 2kπ/3)}, k ∈ {0, 1, 2} » · ✗ « 2e^{i(π/2 + 2kπ/3)}, k ∈ {0, 1, 2} » (+r1, principal : Φ non divisé par 3) · ✗ « 8e^{i(π/2 + 2kπ/3)}, k ∈ {0, 1, 2} » (I-mod et +r1 : le module gardé à 8, Φ non divisé). Vote : 2 deux fois, π/2 deux fois : le vote donne le premier leurre ; c'est l'argument, l'idée nouvelle de l'étape, qui tranche. Indices : (2, π/2) « 3α = π/2 + 2kπ : que vaut α ? » ; (8, π/2) « ρ³ = 8 : que vaut ρ ? Et α, si 3α = π/2 + 2kπ ? » |

### Partie 3 · Le calcul trigonométrique (scènes `onde`, puis `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 8 `developper` · D puis Q (2.2.4) · scène `onde` | la courbe de cos 3x ; sous-titre « la courbe de cos 3x ». Texte : « Moivre se lit aussi dans l'autre sens : cos 3x + i sin 3x = (cos x + i sin x)³. Développe, puis garde la partie réelle. » `deriv` : 1. (cos x + i sin x)³ = cos³x + 3i cos²x sin x + 3i² cos x sin²x + i³ sin³x · r : (a + b)³ = a³ + 3a²b + 3ab² + b³ | `reveal` : `sup` 0 → 1, la courbe de 4cos³x − 3cos x se pose sur celle de cos 3x ; `apres.tex` : cos 3x = cos³x − 3cos x(1 − cos²x) = 4cos³x − 3cos x ; sin 3x = 3cos²x sin x − sin³x = 3sin x − 4sin³x ; `html` : « [[developper\|Développer]] : écrire cos(nx) ou sin(nx) avec des puissances de cos x et de sin x, le chemin inverse de la linéarisation. Au degré 4, le même geste donne cos 4x = 8cos⁴x − 8cos²x + 1. » ; `fort` : « cos 3x = 4cos³x − 3cos x. » | « La partie réelle, donc cos 3x = ? » ✓ cos³x − 3cos x sin²x · ✗ cos³x + 3cos x sin²x (+d1 : i² = −1 oublié) · ✗ cos³x (I-pc, face développement : la partie réelle d'un cube prise pour le cube de la partie réelle). En x = π/3 : −1, 5/4, 1/8 ; les leurres concluent faux (B3). **La courbe ne tranche pas en 0 ni en π/2** (les trois options y valent cos 3x) : les indices testent en π/3. Indices : (+d1) « i² = ? Que devient 3i² cos x sin²x ? » ; (I-pc) « Teste en x = π/3 : cos π = −1. Et cos³(π/3) ? » |
| 9 `moitie` · Q, puis le pourquoi dans `apres` (2.2.1, 2.2.4, 2.2.3) | entièrement rédigée au §5.2 | | |
| 10 `moitie-signe` · Q (2.2.1) | vue `u` ; les points 1 et e^{i4π/3} ; sous-titre « 1 + e^{i4π/3} ». Texte : « Même geste pour θ = 4π/3 : 1 + e^{i4π/3} = 2cos(2π/3)e^{i2π/3}. » | `reveal` : le losange, la diagonale jusqu'à e^{−iπ/3}, sous l'axe ; e^{i2π/3} en pointillés, de l'autre côté de O ; `apres` : « 2cos(2π/3) = −1 : 1 + e^{i4π/3} = −e^{i2π/3} = e^{i(2π/3 + π)} = e^{−iπ/3}. Avant de lire module et argument, regarde le signe de 2cos(θ/2). » ; `fort` : « 2cos(θ/2) < 0 : module −2cos(θ/2), argument θ/2 + π. » | « Module et argument de 1 + e^{i4π/3} ? » ✓ « module 1, argument −π/3 » · ✗ « module −1, argument 2π/3 » (I-sgn, principal : aucune correction) · ✗ « module 1, argument −2π/3 » (+m1 : −z pris pour z̄, arg(−z) lu comme −arg z). Deux options (✓ et +m1) sont sous l'axe : la figure ne tranche pas seule. Vote : module 1 deux fois, aucun argument deux fois : le vote ne désigne rien ; l'argument décide. Indices : (−1) « Un module peut-il être négatif ? Que vaut 2cos(2π/3) ? » ; (1, −2π/3) « e^{−i2π/3} = e^{i4π/3} : la somme serait égale à l'un de ses termes. Le demi-tour ajoute π à l'argument : 2π/3 + π = ? » |
| 11 `transformation` · D puis Q (2.2.4, 2.2.3) | vue `u` ; les points e^{iπ/2} et e^{iπ/6} ; sous-titre « e^{ix} + e^{iy} ». Texte : « Deux points du cercle, cette fois : e^{ix} + e^{iy}. Mets en facteur l'angle moyen. » `deriv` : 1. e^{ix} + e^{iy} = e^{i(x + y)/2}(e^{i(x − y)/2} + e^{−i(x − y)/2}) · r : e^{i(x + y)/2} × e^{i(x − y)/2} = e^{ix} ; 2. = 2cos((x − y)/2) e^{i(x + y)/2} · r : Euler, à l'angle (x − y)/2 | `reveal` : le losange, la diagonale jusqu'à √3e^{iπ/3}, l'arc ; `apres.tex` : cos x + cos y = 2cos((x + y)/2)cos((x − y)/2) ; sin x + sin y = 2sin((x + y)/2)cos((x − y)/2) ; `html` : « Une somme devient un produit : ce sont des [[formules-transformation\|formules de transformation]]. Ici, cos(π/2) + cos(π/6) = 2cos(π/3)cos(π/6) = √3/2. » | « Les parties réelles : cos x + cos y = ? » Trois options de forme « 2 · trig · cos ». ✓ 2cos((x + y)/2)cos((x − y)/2) · ✗ 2cos(x + y)cos(x − y) (I-mp, principal : l'angle moitié perdu) · ✗ 2sin((x + y)/2)cos((x − y)/2) (I-d : la partie imaginaire prise). Pour x = π/2, y = π/6 : √3/2, −½, 3/2. Indices : (I-mp) « Teste x = π/2, y = π/6 : cos x + cos y = √3/2. Et 2cos(2π/3)cos(π/3) ? » ; (sin) « La partie réelle de e^{i(x + y)/2} : cos ou sin de (x + y)/2 ? » |
| 12 `difference` · D puis Q (2.2.4, 2.2.1, 2.2.3) | vue `u` ; les points i = e^{iπ/2} et e^{iπ/3} ; sous-titre « e^{ix} − e^{iy} ». Texte : « Une différence, maintenant. Même geste : l'angle moyen en facteur. » `deriv` : 1. e^{ix} − e^{iy} = e^{i(x + y)/2}(e^{i(x − y)/2} − e^{−i(x − y)/2}) · r : le même facteur qu'à l'étape précédente | `reveal` : la corde de e^{iπ/3} à i, puis sa copie depuis O jusqu'au point i − e^{iπ/3}, puis l'équerre avec la direction e^{i5π/12} de la diagonale de la somme ; `apres.tex` : e^{ix} − e^{iy} = 2i sin((x − y)/2) e^{i(x + y)/2} ; cos x − cos y = −2sin((x + y)/2)sin((x − y)/2) ; sin x − sin y = 2cos((x + y)/2)sin((x − y)/2) ; 1 − e^{iθ} = −2i sin(θ/2)e^{iθ/2} ; `html` : « La différence est l'autre diagonale du losange, perpendiculaire à la première : c'est le facteur i. C'est la question 1)b) du sujet SM 2021 : i − e^{iπ/3} = 2i sin(π/12)e^{i5π/12} = 2sin(π/12)e^{i11π/12}. » ; `fort` : « e^{ix} − e^{iy} = 2i sin((x − y)/2) e^{i(x + y)/2}. » | « Ligne 2 : e^{ix} − e^{iy} = ? » ✓ 2i sin((x − y)/2) e^{i(x + y)/2} · ✗ 2sin((x − y)/2) e^{i(x + y)/2} (+e2, principal : e^{ia} − e^{−ia} pris pour 2sin a, le i oublié) · ✗ 2cos((x − y)/2) e^{i(x + y)/2} (+e1 : la différence traitée comme la somme). Vote : sin deux fois, « 2 » sans i deux fois : le vote donne le premier leurre ; le facteur i décide. Pour x = π/2, y = π/3 : ✓ i − e^{iπ/3} = −½ + (1 − √3/2)i ; +e2 donne un point de la direction e^{i5π/12}, pas de celle de la corde. Indices : (+e2) « Euler : e^{ia} − e^{−ia} = ? Teste a = π/2 : e^{iπ/2} − e^{−iπ/2} = 2i. » ; (+e1) « e^{ia} + e^{−ia} = 2cos a. Ici, le signe entre les deux termes a changé. » |

### Partie 4 · Retour à l'énigme (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 13 `rappel` · V (pause, A8 ; rappel espacé de `polygone-curseur` et `racines-unite`, étapes 4 et 5) | vue `u`, le cercle vide. Texte : « Mi-parcours : une pause, puis un rappel. » « z⁸ = 1 : combien de solutions, et quel écart entre deux voisines ? » (n = 8, pas n = 6 : le `reveal` de `racines-unite` montrait l'hexagone, on rappelle la règle et non l'image ; `polygone-curseur` a montré l'octogone sans aucun angle.) | `reveal` : l'octogone ; `apres` : « e^{ikπ/4}, k de 0 à 7 : un octogone régulier. Huit pas de π/4 font 2π. Les réelles, 1 et −1, n'en sont que deux. » | ✓ « 8 solutions, écart π/4 » · ✗ « 8 solutions, écart π/8 » (I-pas, principal) · ✗ « 2 solutions, écart π » (I-cr : seules 1 et −1). Vote : 8 deux fois, aucun écart deux fois ; le dernier leurre est faux sur les deux. Indices : (π/8) « Huit pas égaux font un tour : 8 × π/8 = ? » ; (2) « (e^{iπ/4})⁸ = ? » |
| 14 `retour` · Q (2.2.1, 2.2.2, 2.2.10) | entièrement rédigée au §5.3 | | |

### Partie 5 · Composer des transformations (scène `plan`, vue `tr`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 15 `composee-regle` · D puis Q (2.2.8) | le point M(2) ; sous-titre « Deux transformations à la suite ». Texte : « f : z′ = az + b, puis g : z″ = a′z′ + b′. La [[composee\|composée]] g ∘ f envoie M sur M″. » `deriv` : 1. z″ = a′(az + b) + b′ · r : on remplace z′ ; 2. = (a′a)z + (a′b + b′) · r : on développe | `reveal` : f, rotation de centre O d'angle π/2 : M′(2i) ; g, homothétie de centre O de rapport 2 : M″(4i) ; l'arc π/2 et la longueur 4 ; `apres.tex` : z″ = (a′a)z + (a′b + b′) ; `html` : « Ici z′ = iz puis z″ = 2z′ : z″ = 2iz, d'angle π/2 et de rapport 2. » (Rien sur des angles qui s'annulent : c'est `composee-rot`.) | « Le coefficient est a′a. Pour la composée, les angles et les rapports… » ✓ « les angles s'ajoutent, les rapports se multiplient » · ✗ « les angles se multiplient, les rapports s'ajoutent » (I-roles : les rôles intervertis, B-3) · ✗ « les angles s'ajoutent, les rapports s'ajoutent » (I-e : les modules additionnés). Vote : « angles s'ajoutent » deux fois, « rapports s'ajoutent » deux fois : le vote donne le dernier leurre. Indices : (I-roles) « \|a′a\| = \|a′\| × \|a\| ou \|a′\| + \|a\| ? Et arg(a′a) ? » ; (I-e) « La règle du produit : que font les modules ? » |
| 16 `composee-rot` · D puis Q (2.2.8) | O et A(2) ; sous-titre « Deux rotations ». Texte : « r₁ : rotation de centre O, d'angle π/3. r₂ : rotation de centre A, d'angle (−π/3). » (KaTeX `\left(-\dfrac{\pi}{3}\right)`, §3.3) `deriv` : 1. r₁ : z′ = e^{iπ/3}z ; r₂ : z″ − 2 = e^{−iπ/3}(z′ − 2) · r : l'écriture d'une rotation ; 2. z″ = e^{−iπ/3}e^{iπ/3}z + 2 − 2e^{−iπ/3} · r : on remplace z′ | `reveal` : O → O → 1 + √3 i ; A → 1 + √3 i → 3 + √3 i ; les deux déplacements, égaux, en flèches ; `apres` : « e^{−iπ/3}e^{iπ/3} = 1 : il reste z″ = z + 2 − 2e^{−iπ/3} = z + 1 + √3 i. Deux rotations d'angles θ et θ′ : une rotation d'angle θ + θ′ si θ + θ′ ≢ 0 [2π], une translation sinon. » ; `fort` : « Les angles s'annulent : une translation. » | « r₂ ∘ r₁ est… » ✓ « la translation de vecteur d'affixe 1 + √3 i » · ✗ « la translation de vecteur d'affixe 1 − √3 i » (I-sens : e^{−iπ/3} calculé comme e^{iπ/3}) · ✗ « la translation de vecteur d'affixe 0 » (I-centre : les deux centres pris en O, z″ = z, l'identité écrite comme une translation). Trois options de même forme, sans justification ; « l'identité » seul (10 caractères contre 40) aurait enfreint A5. Vote : la nature est commune, aucun vecteur deux fois : le vecteur décide. Indices : (1 − √3 i) « e^{−iπ/3} = cos(π/3) − i sin(π/3) = ? Calcule 2 − 2e^{−iπ/3}. » ; (0) « Le coefficient vaut 1, mais le terme 2 − 2e^{−iπ/3} est-il nul ? » |
| 17 `composee-trans` · Q (2.2.8) | O ; sous-titre « Une rotation, puis une translation ». Texte : « r : rotation de centre O, d'angle π/2. t : translation de vecteur d'affixe 2. t ∘ r : z″ = iz + 2. » | `reveal` : le centre 1 + i ; O tourne autour de lui jusqu'à 2 (geste `rot`, équerre) ; `apres` : « Le point fixe : ω = iω + 2, donc ω = 2/(1 − i) = 1 + i. Une rotation suivie d'une translation est une rotation de même angle. De même, une homothétie suivie d'une translation est une homothétie de même rapport : z″ = 2z + 3 a pour centre −3. » | « t ∘ r est… » ✓ « la rotation d'angle π/2 et de centre le point d'affixe 1 + i » · ✗ « la rotation d'angle π/2 et de centre O » (I-centre) · ✗ « la translation de vecteur d'affixe 2 » (+c1 : la nature de la dernière transformation). Vote : rotation d'angle π/2 deux fois, aucun centre deux fois ; la translation est fausse sur les deux. Indices : (O) « O est-il fixe ? i × 0 + 2 = ? » ; (translation) « Le coefficient de z est i, pas 1 : la composée a-t-elle un point fixe ? » |
| 18 `composee-homo` · D puis Q (2.2.8) | Ω(1), M(2) ; sous-titre « Une homothétie, puis une rotation ». Texte : « h : homothétie de centre Ω(1), de rapport −2. r : rotation de même centre, d'angle π/2. » `deriv` : 1. h : z′ − 1 = −2(z − 1) ; r : z″ − 1 = i(z′ − 1) · r : l'écriture des deux transformations | `reveal` : le geste `rot` de centre Ω, d'angle −π/2 et de rapport 2 (la spirale) envoie M sur M″(1 − 2i) ; `apres.tex` : z″ = −2iz + 1 + 2i ; `html` : « −2i = 2e^{−iπ/2} : r ∘ h est aussi la composée de la rotation de centre Ω d'angle (−π/2) et de l'homothétie de centre Ω de rapport 2. Centres différents : on se ramène à z″ = az + b. Homothétie de centre O de rapport 2, puis rotation de centre 1 d'angle π/2 : z″ = 2iz + 1 − i, de centre ω = b/(1 − a) = (3 + i)/5, d'angle arg a = π/2, de rapport \|a\| = 2. » ; `fort` : « Même centre Ω : z″ − ω = ke^{iθ}(z − ω). » | « r ∘ h : z″ − 1 = a(z − 1), avec a = ? » ✓ −2i · ✗ 2i (+c2 : le signe du rapport perdu) · ✗ −2 + i (+c3 : composer pris pour additionner les coefficients). Indices : (2i) « i × (−2) = ? » ; (−2 + i) « Composer, c'est remplacer z′ − 1 dans r : on multiplie ou on additionne ? » |
| 19 `centre-deux-points` · Q (2.2.9) | A(1 + 3i), B(3 + i) ; sous-titre « Le centre d'une rotation ». Texte : « P(p) est le centre de la rotation d'angle π/2 qui transforme B en A. Rappel : z′ − ω = e^{iθ}(z − ω). » (Aucune ligne de `deriv` avant la question : l'égalité est ce qu'on demande.) | `reveal` : P(1 + i) ; B tourne autour de P jusqu'à A (équerre) ; PA = PB = 2 ; `apres.tex` : a − p = i(b − p) ⇔ a − ib = p(1 − i) ⇔ p = (a − ib)/(1 − i) ; `html` : « A est l'image : il est à gauche, comme z′. Ici p = 2/(1 − i) = 1 + i. Le sujet SM 2021 écrit ce résultat « 2p = b + a + (a − b)i ». » | « L'égalité qui traduit la rotation ? » ✓ a − p = i(b − p) · ✗ b − p = i(a − p) (+g1, principal : image et antécédent échangés) · ✗ a = i(b − p) (I-const : le centre oublié d'un côté). Le leurre I-sens proposé, a − p = −i(b − p), est **écarté** : il équivaut à b − p = i(a − p) (multiplier par i), deux options seraient la même relation (§9.1). Vote : membre de droite i(b − p) deux fois, aucun membre de gauche deux fois : le vote ne désigne rien ; le membre de gauche a − p décide. Indices : (+g1) « La rotation transforme B en A : lequel joue le rôle de z′, l'image ? » ; (a = …) « z′ − ω = e^{iθ}(z − ω) : où est le centre, à gauche ? » |

### Partie 6 · Angles et barycentre (scène `plan`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `angle-droit` · D puis Q (2.2.2, 2.2.3, 2.2.10) | vue `med` ; A(−1), B(3), **rien d'autre** ; sous-titre « (z + 1)/(z − 3) imaginaire pur ». Texte : « L'argument d'un quotient mesure un angle. On cherche les points M tels que (z + 1)/(z − 3) soit un imaginaire pur non nul. » `deriv` : 1. arg((z + 1)/(z − 3)) ≡ (MB⃗, MA⃗) [2π] · r : z + 1 et z − 3 sont les affixes de AM⃗ et BM⃗ ; le quotient se lit au sommet M ; 2. imaginaire pur non nul ⇔ (MB⃗, MA⃗) ≡ π/2 [π] · r : l'argument d'un imaginaire pur non nul | `reveal` : trois points M (1 + √2 + √2 i, 1 − √2 + √2 i, 1 + √3 − i) avec leur angle droit, puis le cercle de centre 1 et de rayon 2 ; `apres` : « Le triangle AMB est rectangle en M : M est sur le cercle de diamètre [AB]. En A le quotient vaut 0, en B il n'existe pas : on les retire. Le module égal à 1 donnait la médiatrice ; un réel non nul donne la droite (AB) privée de A et de B. » | « Les points M forment… » ✓ « le cercle de diamètre [AB], privé de A et de B » · ✗ « la médiatrice de [AB] » (I-lieu, face module) · ✗ « la droite (AB), privée de A et de B » (I-lieu, face réel). Indices : (médiatrice) « Au milieu de [AB], le quotient vaut −1 : est-ce un imaginaire pur ? » ; (droite) « Sur (AB), l'angle en M vaut 0 ou π : est-ce un angle droit ? » |
| 21 `cocyclique` · D puis Q (2.2.2, 2.2.10) | vue `med` ; A(−1), B(1 + 2i), C(3), D(1 − 2i), **ni arc ni cercle** ; sous-titre « Quatre points ». Texte : « Rappel de géométrie : quatre points A, B, C, D, avec A, B, C non alignés, sont [[cocycliques\|cocycliques]] si et seulement si C et D voient [AB] sous des angles égaux, à π près. » `deriv` : 1. (CB⃗, CA⃗) ≡ arg((a − c)/(b − c)) et (DB⃗, DA⃗) ≡ arg((a − d)/(b − d)) [2π] · r : le quotient lu au sommet ; 2. (DB⃗, DA⃗) − (CB⃗, CA⃗) ≡ arg[((a − d)/(b − d)) ÷ ((a − c)/(b − c))] [2π] · r : la règle du quotient | `reveal` : les arcs en C et en D, π/4 tous deux, puis le cercle de centre 1 et de rayon 2 ; `apres` : « Ici (a − c)/(b − c) = 1 + i et (a − d)/(b − d) = (1 + i)/2 : le quotient vaut ½, réel. Un réel non nul : cocycliques, ou alignés ; A, B, C ne l'étant pas, les quatre points sont sur un cercle. » ; `fort` : « Cocycliques ⇔ ((a − d)/(b − d)) ÷ ((a − c)/(b − c)) réel, A, B, C non alignés. » | « A, B, C, D cocycliques ⇔ ce nombre est… » ✓ « un réel non nul » · ✗ « un imaginaire pur non nul » (+k1 : angle nul et angle droit confondus) · ✗ « de module 1 » (I-mlect : le module lu à la place de l'argument). Indices : (imaginaire pur) « Deux angles égaux à π près : leur différence vaut 0 ou π. Quel nombre a pour argument 0 ou π ? » ; (module 1) « Le module d'un quotient compare des longueurs. Ici, on compare des angles : qui les porte ? » |
| 22 `barycentre` · D puis Q (2.2.2) | vue `bar` ; A(2i), B(4) ; sous-titre « Des points pondérés ». Texte : « G est le [[barycentre\|barycentre]] des points pondérés (A, 1) et (B, 3) : GA⃗ + 3GB⃗ = 0⃗. » `deriv` : 1. (a − g) + 3(b − g) = 0 · r : l'affixe d'un vecteur, l'extrémité moins l'origine | `reveal` : G sur [AB], aux trois quarts depuis A ; `apres.tex` : g = (αa + βb)/(α + β), α + β ≠ 0 ; `html` : « Pour trois points de même poids, g = (a + b + c)/3 : le centre du triangle des racines cubiques de l'unité est (1 + j + j²)/3 = 0, le point O. » | « g = ? » ✓ 3 + ½i · ✗ 1 + (3/2)i (+b1 : les poids échangés) · ✗ 6 + i (+b2 : divisé par 2, comme pour un milieu). Indices : (1 + (3/2)i) « Le poids 3 est celui de B : quelle affixe est multipliée par 3 ? » ; (6 + i) « 4g = a + 3b : par quoi divise-t-on ? » |

### Partie 7 · Au bac (§7 ; scène `plan`, vues `b21` puis `b17` ; l'énoncé dans le panneau)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 23 `bac` · Q (2.2.9, 2.2.10) | « Au bac » ; « Sujet SM 2021, session normale, exercice 2, questions 2 et 3 (4 points pour l'exercice) » ; énoncé cité (§7.1) ; « 2)a) et 3)a) sont supposées faites. » ; scène : A, B, C, « figure tracée pour a = 1 + 3i, b = −2, c = 2 ; le sujet n'en donne pas » | `apres` : « 2)a) donne 2p et 2q ; D est le milieu de [BC], donc 2d = b + c. On écrit les deux différences, puis on les compare : c'est le geste. » | « Pour 2)b), premier geste ? » ✓ « 2(p − d) et 2(q − d) par 2)a), avec 2d = b + c » · ✗ « module et argument de p − d, puis de q − d » (+e11 : attaquer de front) · ✗ « a, b, c remplacés par les valeurs de 1)b) » (+e15 : un cas particulier pris pour une preuve). Indices : (+e11) « p − d s'écrit avec a, b, c quelconques : peut-on lire son argument ? » ; (+e15) « La question 2 porte sur trois points non alignés quelconques : un exemple suffit-il ? » |
| 24 `bac-a` · D commenté (2.2.2, 2.2.9) | les lignes 1 à 5 du §7.1 (2)b) et 2)c)) ; D, P, Q paraissent avec elles | | (sans action) |
| 25 `bac-a-2` · D puis Q (2.2.2, 2.2.10) | 3)b) citée ; la ligne 6 du §7.1 (2(q − k) = i × 2(p − k)) ; K paraît. Texte : « Pour 3)b), quatre points : K et D, vus depuis [PQ]. » | `reveal` : le cercle de diamètre [PQ] ; `apres` : les lignes 7 et 8 du §7.1 | « Ligne 7 : quel nombre, et que doit-il être ? » ✓ « ((p − k)/(q − k)) ÷ ((p − d)/(q − d)), réel » · ✗ « ((p − k)/(q − k)) ÷ ((p − d)/(q − d)), imaginaire pur » (+k1, principal) · ✗ « (p − k)/(q − k) − (p − d)/(q − d), nul » (+q1 : deux angles égaux traduits par deux quotients égaux ; ici −2i ≠ 0, la copie conclurait à tort). Vote : le quotient de quotients deux fois, aucune propriété deux fois : « réel » décide. Indices : (+k1) « Deux angles égaux à π près : leur différence a pour mesure 0 ou π. Quel nombre a cet argument ? » ; (+q1) « Deux quotients égaux ont même argument et même module : ici, compare-t-on aussi des longueurs ? » |
| 26 `bac-copie` · `html` | la rédaction de 2)b), 2)c), 3)b) ; « Barème du sujet : 2)b) 0,5 ; 2)c) 0,5 ; 3)b) 0,5. » | | (sans action) |
| 27 `bac-2` · Q (2.2.9) | « Sujet SM 2017, session normale, exercice 2, partie 2 : 1)a) et 1)b) (0,25 + 0,5) » ; énoncé cité (§7.2) ; scène vue `b17`, Ω, M₁ et M₂, « figure tracée pour m = −0,2 + 0,6 i ». Texte : « 1)a) est supposée faite. Pour 1)b), on commence par ω. » | `reveal` : les segments ΩM₂ et ΩM₁ (aucun angle) ; `apres` : « ω = iω + 1 ⇔ ω(1 − i) = 1, donc ω = 1/(1 − i) = (1 + i)/2 : c'est le ω du sujet, le point fixe de z ↦ iz + 1. » | « Que vérifie ω ? » ✓ ω(1 − i) = 1 · ✗ ω(1 + i) = 1 (I-sens, principal : l'angle pris dans l'autre sens, point fixe de z ↦ −iz + 1 ; pour ω = (1 + i)/2, ω(1 + i) = i) · ✗ ω(1 − i) = −1 (signe du terme constant inversé, `cx4.composee-terme-constant` : ω = iω − 1). Les trois options sont des égalités chiffrées de même forme, aucune ne copie « z₁ = iz₂ + 1 » de l'énoncé : le point fixe s'obtient en résolvant. Indices : (sens) « Le coefficient de z₂ dans 1)a) est i : quel coefficient multiplie ω dans l'égalité du point fixe ? » ; (signe) « ω = iω + 1 : quel signe prend le terme constant en passant iω de l'autre côté ? » |
| 28 `bac-2-b` · Q (2.2.9) | mêmes questions citées ; scène : les segments déjà posés, le geste prêt (u = 0). Texte : « On a ω = iω + 1. Pour 1)b) : M₁ est l'image de M₂ par la rotation de centre Ω. » | `reveal` : M₂ tourne autour de Ω jusqu'à M₁, l'équerre en Ω ; `apres.tex` : z₁ − ω = (iz₂ + 1) − (iω + 1) = i(z₂ − ω) ; « Le coefficient est i = e^{iπ/2} : M₁ est l'image de M₂ par la rotation de centre Ω et d'angle π/2. Barème du sujet : 0,5. » | « L'égalité qui traduit 1)b) ? » ✓ z₁ − ω = i(z₂ − ω) · ✗ z₂ − ω = i(z₁ − ω) (+g1, `cx4.rotation-image-antecedent` : image et antécédent échangés) · ✗ z₁ − ω = −i(z₂ − ω) (I-sens, `cx4.composee-sens`). Le texte ne donne ni le rôle de z′ ni le coefficient. Indices : (+g1) « M₁ est l'image de M₂ : lequel joue le rôle de z′, l'image ? » ; (sens) « e^{iπ/2} = cos(π/2) + i sin(π/2) = ? » |
| 29 `bac-2-c` · Q (2.2.2, 2.2.10) | 2) citée (2.a et 2.b) ; scène : A, B, M, M₁, M₂ et le segment [MM₂] (qui passe par M₁), « figure tracée pour m = −0,2 + 0,6 i », note de l'énoncé « pour lequel M, M₁ et M₂ sont alignés ». Texte : « 2)a) est supposée faite. Pour 2)b), on traduit d'abord l'alignement de M, M₁ et M₂ sur le quotient de 2)a). » Ni le cercle, ni l'angle droit, ni les segments MA et MB. | `reveal` : MA, MB, l'équerre en M, puis le cercle (Γ) ; `apres` : « i(m − 1)/(m − i) réel, donc (m − 1)/(m − i) imaginaire pur, non nul car m ≠ 1. Or (m − 1)/(m − i) = (m − a)/(m − b) avec a = 1 et b = i : l'angle en M est droit, et M est sur le cercle de diamètre [AB]. Ici (m − 1)/(m − i) = −3i, et le quotient de 2)a) vaut 3. Barème du sujet : 0,5. » | « L'alignement de M, M₁ et M₂ se traduit par : » ✓ i(m − 1)/(m − i) réel · ✗ i(m − 1)/(m − i) imaginaire pur (+k1, principal : alignés et perpendiculaires confondus ; la conclusion du sujet, un cercle de diamètre, l'appelle : c'est le piège voulu) · ✗ i(m − 1)/(m − i) de module 1 (I-mlect). Indices : (+k1) « Alignés : l'angle en M entre MM₁ et MM₂ vaut 0 ou π. Quel nombre a cet argument ? » ; (I-mlect) « Le module compare des longueurs. Ici, on compare des directions : qui les porte ? » |

### Partie 8 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 30 `q1` · V · copie fautive (2.2.2, 2.2.10) | « Une copie : “((a − d)/(b − d)) ÷ ((a − c)/(b − c)) = 2, réel : A, B, C, D sont cocycliques.” Son erreur ? » | `apres` : « Un quotient de quotients réel : les quatre points sont cocycliques ou alignés. On vérifie d'abord que A, B, C ne sont pas alignés, comme à `bac-2-c` ((z₃ − z₁)/(z₂ − z₁) = 2 + i). » | ✓ « il manque : A, B, C non alignés » (+k4, principal : l'alignement non exclu) · ✗ « il fallait un imaginaire pur » (+k1 : correction fausse) · ✗ « il fallait un nombre de module 1 » (I-mlect : correction fausse). Indices : (+k1) « Deux angles égaux à π près : leur différence a pour mesure 0 ou π. Quel nombre a cet argument ? » ; (I-mlect) « Le module compare des longueurs ; ici, on compare des angles. » |
| 31 `q2` · V · copie fautive (2.2.8) | « Une copie : “z′ − i = 3i(z − i) : c'est l'homothétie de centre Ω(i) et de rapport 3i.” Son erreur ? » | `apres` : « Le rapport d'une homothétie est réel. 3i = 3e^{iπ/2} : la rotation de centre Ω d'angle π/2, composée avec l'homothétie de centre Ω de rapport 3. » | ✓ « 3i n'est pas réel : rotation d'angle π/2 et homothétie de rapport 3 » · ✗ « le centre est O : z′ = 3iz » (I-centre : correction fausse) · ✗ « le rapport est −3i : seul le signe est faux » (I-homc : correction fausse qui garde un rapport complexe). L'erreur de la copie est I-homc (principal). Indices : (O) « z = i donne z′ = ? » ; (−3i) « Un rapport d'homothétie peut-il être un imaginaire pur ? » |
| 32 `q3` · V · copie fautive (2.2.2) | « Une copie : “(z − a)/(z − b) est imaginaire pur, donc M est sur la médiatrice de [AB].” Son erreur ? » | `apres` : « Imaginaire pur : un angle droit en M. Le module égal à 1, lui, donnerait la médiatrice. » | ✓ « c'est le cercle de diamètre [AB], privé de A et de B » · ✗ « c'est la droite (AB), privée de A et de B » (I-lieu, face réel) · ✗ « c'est le cercle de centre A et de rayon AB » (I-lieu, face cercle centré). Indices : (droite) « Sur (AB), l'angle en M est-il droit ? » ; (centre A) « Un angle droit en M : quel théorème place M sur un cercle ? » |
| 33 `q4` · V · copie fautive (2.2.1) | « Une copie : “1 + e^{i3π/2} = 2cos(3π/4)e^{i3π/4}, de module 2cos(3π/4) et d'argument 3π/4.” La bonne réponse ? » (θ = 3π/2, un nombre que la leçon n'a pas montré : on teste le transfert, pas la reconnaissance de `moitie-signe`.) | `apres` : « 2cos(3π/4) = −√2 < 0 : 1 + e^{i3π/2} = −√2e^{i3π/4} = √2e^{i(3π/4 + π)} = √2e^{−iπ/4}. Contrôle : 1 + e^{i3π/2} = 1 − i. » | Trois options de forme « module …, argument … », mesure principale (§3.3). ✓ « module √2, argument −π/4 » · ✗ « module √2, argument 3π/4 » (I-sgn, principal : le module corrigé, pas l'argument) · ✗ « module 2, argument 3π/4 » (I-e et I-sgn : \|1\| + \|e^{i3π/2}\|, l'argument gardé). Vote : √2 deux fois, 3π/4 deux fois : le vote donne le premier leurre ; l'argument décide. Indices : (√2, 3π/4) « −√2e^{i3π/4} : le demi-tour ajoute π à l'argument. Le point 1 − i est-il au-dessus de l'axe ? » ; (2, 3π/4) « Le module d'une somme est-il la somme des modules ? Calcule \|2cos(3π/4)\|. » |
| 34 `fin` · `end` | six lignes : zⁿ = a, a ≠ 0, a n solutions, sommets d'un polygone régulier de rayon \|a\|^{1/n} ; cos 3x = 4cos³x − 3cos x ; 1 + e^{iθ} = 2cos(θ/2)e^{iθ/2}, signe compris, et e^{ix} − e^{iy} porte le facteur 2i ; composer : les angles s'ajoutent, les rapports se multiplient ; (z − a)/(z − b) imaginaire pur : un cercle de diamètre [AB] ; cocycliques : un quotient de quotients réel, et A, B, C non alignés. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `polygone-pari` · pari de prédiction, figure-clé (étape 3)

- **Partie** : L'énigme. **Scène** `plan`, `set: { vue: 'u', circ: 'u1', pts: 'z3', pv: 1, segs: '', arcs: 'z3', ar: 0,
  sub: 'z³ = 1' }` : le cercle de centre O et de rayon 1 ; le point 1, étiqueté « 1 » ; dans la liste `z3`,
  e^{i2π/3} a le groupe 2, e^{i4π/3} le groupe 3, les côtés du triangle le groupe 4 ; les arcs, le groupe 1 de `ar`.
  Avant : `sav-rappel`.
- **Texte** : « Dans ℝ, l'équation x³ = 1 n'a qu'une solution : 1. » « Dans ℂ, cherche les nombres z tels que
  z³ = 1. » `fort` : « Combien de solutions ? »
- **Question** (`BET`, quatre options de même forme, un nombre de solutions et rien d'autre) :
  1. « une seule » · fb : « C'est vrai dans ℝ. Dans ℂ, un point du cercle peut tourner trois fois et revenir à 1.
     Regarde. »
  2. « deux » · fb : « Tu as pensé à x² = 1, qui en a deux. Ici (−1)³ = −1 : −1 n'est pas solution. Regarde. »
  3. « trois » · fb : « Avec z = ρe^{iα} : ρ³ = 1 et 3α ≡ 0 [2π], donc ρ = 1. Reste à voir quels α, et
     pourquoi trois : regarde. » (Le module se justifie avant d'écrire z sur le cercle : l'auteur ne recopie pas
     le raccourci z = e^{iα}.)
  4. « une infinité » · fb : « Chaque α tel que 3α ≡ 0 [2π] convient, mais beaucoup donnent le même point.
     Regarde. »
  Quatre mots de même nature, aucun plus long que 12 caractères. Aucune option n'est marquée juste à l'écran : la
  révélation tranche (B1). **Ce qui permet de raisonner** : Moivre, rappelé à `sav-rappel` ; « une seule » (le
  réflexe des réels) et « une infinité » (un α par k) se défendent toutes deux, comme « trois ».
- **Révélation** (un changement à la fois, 900 ms chacun) : `pv` 1 → 2, le point e^{i2π/3} ; `pv` 2 → 3, le point
  e^{i4π/3} ; `ar` 0 → 1, les trois arcs de 2π/3, de 1 à e^{i2π/3}, à e^{i4π/3}, puis à 1, étiquetés « × e^{i2π/3} » ;
  `pv` 3 → 4, le triangle. Aucun arc ne passe par un point qui n'est pas encore posé (le code ordonne les groupes :
  points 2 et 3, arcs, segments 4).
- **Après** (`html`) : « Trois solutions : 1 et deux points du cercle. Multiplier trois fois par l'un d'eux ramène
  à 1. Combien pour zⁿ = 1, et à quels angles ? » (Les étiquettes e^{i2π/3} et e^{i4π/3} sont à l'écran :
  l'exemple n = 3 prépare la généralisation de `racines-unite`, qui porte sur le compte et le pas, pas sur
  l'angle seul. C'est voulu.)
- **Conceptions** : (1) **I-cr** (`equation-complexe-cherche-reels`), leurre principal ; (2) +p1 (le nombre de
  solutions de z² = 1 reporté sur z³ = 1) ; (4) **I-nb** (`racines-nombre-incomplet`, face « on duplique »). Le pari
  revient à `racines-unite` (k de 0 à n − 1, pas jusqu'à n) et à `rappel` (« 2 solutions »).

### 5.2 `moitie` · question sur la figure, puis le pourquoi, figure-clé (étape 9)

- **Partie** : Le calcul trigonométrique. **Scène** `plan`, `set: { vue: 'u', circ: 'u1', pts: 'mo1', pv: 1, segs:
  'mo1', arcs: 'mo1', ar: 0, sub: '1 + e^{i2π/3}' }` : le cercle ; les points 1 et e^{i2π/3}, étiquetés ; les segments
  [O1] et [Oe^{i2π/3}]. Ni losange, ni diagonale, ni arc. Avant : `developper` (sur `onde`).
- **Au cadre de tous** (`sexp 2.4.1`, même contenu que `sm 2.2.1`, libellés voisins, §1.2) : ici par choix de place
  [DÉDUIT] ; la fiche `angle-moitie` de `complexes-3` le montre à PC et SVT.
- **Ordre** : la question vient **avant** toute formule. Si la ligne 2 (2cos(θ/2)e^{iθ/2}) était à l'écran, il
  suffirait de remplacer θ, et le leurre principal (B-1) ne tenterait plus personne : la technique passerait avant
  le problème. La dérivation devient le pourquoi, dans `apres`.
- **Texte** : « Une somme, cette fois : 1 + e^{i2π/3}. Les deux points sont sur le cercle de rayon 1. » Pas de
  `fort` dans le texte (A2 : il est dans `apres`). Le texte ne dit pas « la règle du produit ne s'applique pas » :
  ce serait désarmer le leurre principal. **Ce qui permet de raisonner** : la somme comme diagonale du
  parallélogramme de côtés [O1] et [Oe^{i2π/3}] (`/pilote/complexes`), à imaginer.
- **Question** (`pari` avec `ok`, sans `deriv`) : « Module et argument de 1 + e^{i2π/3} ? »
  1. ✗ « module 2, argument 2π/3 » · fb : « Tu as additionné les modules et les arguments (0 + 2π/3), comme si
     une somme suivait la règle du produit. Construis le parallélogramme : c'est un losange de côtés 1. » ·
     indice : « Le point 1 + e^{i2π/3} est-il à distance 2 de O ? Construis le parallélogramme de côtés [O1] et
     [Oe^{i2π/3}]. »
  2. ✓ « module 1, argument π/3 » · fb : « Oui : le losange a deux côtés de 1 et un angle de 2π/3 ; sa diagonale
     partage cet angle en deux. »
  3. ✗ « module 1, argument 2π/3 » · fb : « Le module, oui. La diagonale d'un losange partage l'angle en deux :
     π/3, pas 2π/3. » · indice : « Dans un losange, quel angle la diagonale fait-elle avec le côté [O1] ? »
  Longueurs 24 / 24 / 25. **Vote** : module 1 deux fois, argument 2π/3 deux fois : le vote donne l'option 3, un
  leurre ; l'argument π/3 décide. Valeurs : 2e^{i2π/3} = −1 + √3 i, e^{iπ/3} = ½ + (√3/2)i, e^{i2π/3} = −½ + (√3/2)i,
  distinctes.
- **Révélation** (1 400 ms) : `pv` 1 → 2 (le point e^{iπ/3} et les deux côtés qui ferment le losange), puis `ar`
  0 → 1 (l'arc de 0 à π/3, étiqueté « θ/2 », et l'arc de π/3 à 2π/3, de même mesure).
- **Après** (le pourquoi, puis le nom) : `tex`, deux lignes : 1 + e^{iθ} = e^{iθ/2}(e^{−iθ/2} + e^{iθ/2}) =
  2cos(θ/2)e^{iθ/2} ; `html` : « [[angle-moitie|L'angle moitié]] : e^{iθ/2} en facteur, puis Euler à l'angle θ/2, et
  le losange devient un calcul valable pour tout θ. Ici 1 + j = e^{iπ/3}, le coefficient de z′ = (1 + j)z du sujet
  SM 2022 : une rotation de centre O et d'angle π/3. » `fort` (le seul de l'étape) : « 1 + e^{iθ} =
  2cos(θ/2)e^{iθ/2}. » (Rien sur le signe de 2cos(θ/2) : c'est `moitie-signe`.)
- **Conceptions** : (1) **B-1** (fiche B2, l. 676 : « arg(z + z′) = arg z + arg z′ »), avec I-e, leurre principal ;
  (3) **I-mp** (`angle-moitie-perdu`). La forme revient à `moitie-signe` (le même geste, écrit), à `transformation`
  (deux angles quelconques) et à `q4`.

### 5.3 `retour` · question de sujet, retour à l'énigme (étape 14)

- **Partie** : Retour à l'énigme. **Scène** `plan`, `set: { vue: 'sp', pts: 'a0', pv: 1, spir: -1, lines: 'oa0',
  sub: 'A_n, d'affixe uⁿ' }` : O et le point A₀ d'affixe 1, étiqueté ; la droite (OA₀) a le groupe 2 (cachée).
  Avant : `rappel`.
- **Texte** : « Dans l'énigme, tourner trois fois de 2π/3 ramenait à 1. » « Sujet SM 2023, exercice 3 : on a
  montré en 1)d) que u = (√6 − √2)e^{iπ/12}, et A_n est le point d'affixe uⁿ. » La question citée, en `html`
  (citation, sans `fort` : A2, le seul `fort` est dans `apres`) : « Déterminer les entiers n pour lesquels les
  points O, A₀ et A_n sont alignés. »
- **Capacités** : `sm 2.2.1` (l'argument de uⁿ, Moivre), `2.2.2` (l'alignement), `2.2.10` ; pas `2.2.7` (aucune
  équation zⁿ = a n'est résolue).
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
| I-cr | on ne cherche que les solutions réelles de zⁿ = a | items `equation-complexe-cherche-reels` | `polygone-pari` (1, principal), `rappel` (2 solutions) ; G1 |
| I-nb | le nombre de racines faux : on s'arrête trop tôt, on duplique | items `racines-nombre-incomplet` | `polygone-pari` (4), `racines-unite` (k jusqu'à n, avec I-pas) ; G1 |
| I-pas | l'écart entre racines voisines n'est pas 2π/n | items `racines-pas-2pi-sur-n` | `racines-unite` (kπ/n, deux leurres, principal), `rappel` (π/8, principal) ; G1 |
| I-mod | le module des racines gardé à R, ou sa racine carrée | items `racines-module-non-racine` | `racines-a` (8, avec +r1) ; G1 |
| I-sgn | le signe de 2cos(θ/2) non vérifié | items `demi-angle-coefficient-negatif-mal-corrige` | `moitie-signe` (module −1, principal), `q4` (argument 3π/4, principal) ; G2 |
| I-mp | l'angle moitié perdu : l'argument redevient θ | items `angle-moitie-perdu` | `moitie` (3), `transformation` (2cos(x + y)cos(x − y), principal) ; G2 |
| I-pc | une puissance confondue avec un angle multiple (Re(z³) pris pour (Re z)³) | items `puissance-confondue-angle-multiple` | `developper` (cos³x) ; G2 |
| I-centre | la transformation écrite centrée en O | items `transformation-centre-oublie` | `composee-rot` (vecteur d'affixe 0), `composee-trans` (centre O, principal), `q2` (centre O) ; G3 |
| I-sens | e^{−iθ} pris pour e^{iθ} | items `rotation-sens-inverse` | `composee-rot` (1 − √3 i, principal), `bac-2` (ω(1 + i) = 1, principal), `bac-2-b` (−i) ; G3 |
| I-const | en isolant z′, le terme constant oublié | items `ecriture-complexe-oubli-constante` | `centre-deux-points` (a = i(b − p)), `bac-2` (ω(1 − i) = −1 : signe du terme constant inversé) ; G3 |
| I-roles | rôles du module et de l'argument intervertis | items `similitude-module-argument-roles` ; bible B-3 | `composee-regle` (angles multipliés) ; G3 |
| I-homc | le complexe pris tel quel comme rapport d'homothétie | items `homothetie-rapport-complexe` ; bible B-3 | `q2` (l'erreur de la copie, principal) ; G3 |
| I-lieu | les lieux confondus : médiatrice, cercle, droite | items `ensemble-points-locus-confondu` | `angle-droit` (deux faces, principal), `q3` (deux faces, principal) ; G4 |
| I-mlect | le module lu à la place de l'argument | items `lecture-w-module-argument` | `cocyclique` (module 1), `bac-2-c` (module 1), `q1` (module 1) ; G4 |
| I-e | les modules additionnés | items `produit-modules-additionnes` | `composee-regle` (rapports additionnés, principal), `moitie` (module 2), `q4` (module 2) ; G2, G3 |
| I-d | cos et sin intervertis (partie réelle et partie imaginaire) | items, via `complexes-2` | `transformation` (2sin…cos) ; G2 |
| I-moiv | Moivre mal appliqué (module multiplié, argument divisé) | items `moivre-module-multiplie`, `moivre-argument-mal-transforme` | `sav-test` (deux faces) ; G1 |
| B-1 | arg(z + z′) = arg z + arg z′ : la règle du produit appliquée à une somme | bible B2, l. 676 | `moitie` (1, principal) ; G2 |
| B-2 | un argument « oublié modulo 2π » ; ici le modulo π et le modulo 2π confondus | bible B2, l. 677 | `retour` (multiples de 24, principal) ; G1 |
| B-3 | confondre le rapport et l'angle dans z′ − ω = a(z − ω) | bible B2, l. 678 | voir I-roles et I-homc |
| B-4 | « triangle rectangle » sans dire en quel sommet | bible B2, l. 679 | affrontée dans `complexes-2` (`nature`) ; ici, montrée dans la ligne 5 de `bac-a` (« rectangle et isocèle en D »), sans question |
| +p1 | le nombre de solutions de z² = 1 reporté sur z³ = 1 | ajoutée (forme de l'option « deux ») | `polygone-pari` (2) |
| +e1 | somme et différence d'un nombre et de son conjugué confondues | `complexes-3` | `racines-j` (1 + √3 i), `difference` (2cos) ; G2 |
| +e2 | e^{ia} − e^{−ia} pris pour 2sin a : le i oublié | ajoutée (la formule d'Euler de sin a lue sans son 2i) | `difference` (principal) ; G2 |
| +t1 | cos(2π/3) pris pour +½ : le signe d'un cosinus au deuxième quadrant | ajoutée (forme numérique du leurre de `racines-j`) | `racines-j` (2, principal) |
| +m1 | −z pris pour z̄ : arg(−z) lu comme −arg z | ajoutée (proposée par la relecture pédagogique) | `moitie-signe` (argument −2π/3) ; G2 |
| +r1 | dans zⁿ = Re^{iΦ}, Φ non divisé par n | ajoutée (lecture de 3α ≡ π/2 comme α ≡ π/2) | `racines-a` (deux leurres, principal) ; G1 |
| +d1 | i² = −1 oublié en développant | ajoutée | `developper` (principal) ; G2 |
| +c1 | une composée prend la nature de la dernière transformation | ajoutée | `composee-trans` (translation) ; G3 |
| +c2 | le signe d'un rapport négatif perdu en composant | ajoutée | `composee-homo` (2i, principal) ; G3 |
| +c3 | composer pris pour additionner les coefficients | ajoutée ; voisine de I-e | `composee-homo` (−2 + i) ; G3 |
| +g1 | image et antécédent échangés dans l'écriture d'une rotation | ajoutée (forme SM 2021 2)a), SM 2020 II.2.a) | `centre-deux-points` (principal) ; G3 |
| +k1 | réel et imaginaire pur confondus (aligné et perpendiculaire, cocyclique et angle droit) | ajoutée | `retour` (6), `cocyclique` (principal), `bac-a-2` (principal), `bac-2-c` (i(m − 1)/(m − i) imaginaire pur, principal), `q1` ; G4 |
| +k4 | cocycliques conclu sans exclure l'alignement | ajoutée | `q1` (l'erreur de la copie, principal) ; dit aussi dans le texte de `bac-2-c` et la ligne 8 de `bac-a-2` ; G4 |
| +q1 | deux angles égaux traduits par deux quotients égaux (le module oublié) | ajoutée | `bac-a-2` |
| +b1 | les poids échangés | ajoutée | `barycentre` (principal) ; G5 |
| +b2 | division par 2 (ou par le nombre de points) au lieu de la somme des poids | ajoutée | `barycentre` (6 + i) ; G5 |
| +e11 | attaquer de front ce que le sujet fait déduire | `complexes-3` | `bac` (principal) |
| +e15 | un cas particulier pris pour une preuve | ajoutée (les valeurs de 1)b) du même sujet tentent) | `bac` |
| +n2 | un quotient multiplié par le conjugué sans diviser par le module au carré | `complexes-2` (`nature`, leurre « faux2 ») | `bac-2-b` (retiré avec l'exemple SM 2024 r, §7.2 bis) ; G4 |
| +f | la fraction renversée | `complexes-2` (`nature`, leurre « faux1 ») | `bac-2-b` (retiré, §7.2 bis) |

**Un leurre principal par question** : `sav-test` I-moiv, `racines-unite` I-pas, `racines-j` +t1, `racines-a` +r1,
`developper` +d1, `moitie` B-1, `moitie-signe` I-sgn, `transformation` I-mp, `difference` +e2, `rappel` I-pas,
`retour` B-2, `composee-regle` I-e, `composee-rot` I-sens, `composee-trans` I-centre, `composee-homo` +c2,
`centre-deux-points` +g1, `angle-droit` I-lieu, `cocyclique` +k1, `barycentre` +b1, `bac` +e11, `bac-a-2` +k1,
`bac-2` I-sens, `bac-2-b` I-sens (+g1 en second), `bac-2-c` +k1, `q1` +k4, `q2` I-homc, `q3` I-lieu, `q4` I-sgn. Le pari de prédiction
`polygone-pari` : I-cr. (+k1 est principal quatre fois : c'est la confusion que la cocyclicité, cinq sessions sur
neuf, rend coûteuse.)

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
composée de transformations nommée comme telle ; aucun barycentre ; aucun développement de cos(nx). Aucune formule
de transformation n'est demandée **comme formule**, mais le geste l'est : SM 2021, 1)b) (l. 245-246, 0,5) demande la
forme exponentielle des solutions c = i − e^{iπ/3} et a + b = i + e^{iπ/3}, soit 2sin(π/12)e^{i11π/12} (la
différence, avec le facteur 2i) et 2cos(π/12)e^{i5π/12} (la somme) [DÉDUIT par le calcul, §9.1] ; SM 2020, II.2.b
(l. 82, 0,5) fait montrer q = m√2 sin(7π/12), du même geste [DÉDUIT]. **Ce qu'on trouve** : des centres de rotation
(SM 2020 II, SM 2021 2)a)), des rotations et une homothétie appliquées à des points (SM 2017 partie 2, SM 2024 rattrapage II), la
cocyclicité (SM 2017 2.c, SM 2018 II.2.b, SM 2021 3)b), SM 2024 rattrapage II.3, SM 2025 II.2.c), l'angle moitié et
sa différence (SM 2020 I.2.b ; SM 2019 I.2.a, §9.3 point 7 ; SM 2021 1)b), fichier vérifié ; SM 2018 I.2, l. 314,
m = i√2, **source retypée**, dont le corrigé cité au statut l. 296 donne 2√2cos(3π/8)e^{i3π/8}). Le bac de cette
leçon porte donc sur ce que les sujets demandent : **des rotations par leur écriture complexe, quatre points
cocycliques, et la somme ou la différence de deux exponentielles**. zⁿ = a, les composées et le barycentre restent
exigibles (`sm 2.2.7`, `2.2.8`, `2.2.2`) : ils gardent leurs étapes et leurs gabarits.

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
  geste de `centre-deux-points` ; 1)b) est celui de `difference` (non affichée ici : la citation commence à 2)).
- `bac-a` (D commenté, lignes 1 à 5 : 2)b) et 2)c)), puis `bac-a-2` (3)b) : la ligne 6 donnée, la ligne 7 choisie
  par l'élève, la ligne 8 dans `apres`). La coupe tient B3 (une ligne choisie) et B4 (une idée par étape) :
  le triangle PDQ d'un côté, la cocyclicité de l'autre.
  1. 2(p − d) = (a − c) + i(a − b) · r : 2p − (b + c), avec 2p de 2)a)
  2. 2(q − d) = (a − b) − i(a − c) · r : 2q − (b + c), avec 2q de 2)a)
  3. i × 2(q − d) = i(a − b) + (a − c) = 2(p − d) · r : i × (−i) = 1
  4. (p − d)/(q − d) = i · r : réponse de 2)b)
  5. \|i\| = 1 et arg i ≡ π/2 [2π] : DP = DQ et (DQ⃗, DP⃗) ≡ π/2 [2π] ; PDQ est rectangle et isocèle en D · r : 2)c) ;
     on nomme le sommet
  6. 2(p − k) = (b − a) + i(a − c) et 2(q − k) = (c − a) + i(b − a) = i × 2(p − k) · r : 2k = 2a + i(c − b), de 3)a)
  7. ((p − k)/(q − k)) ÷ ((p − d)/(q − d)) = (−i)/i = −1, réel · r : le critère de `cocyclique`, au segment [PQ]
     (**la ligne que l'élève choisit**, `bac-a-2`, §4)
  8. P, D, Q ne sont pas alignés (triangle rectangle) : K, P, Q, D sont cocycliques · r : K et D voient [PQ] sous un
     angle droit : le cercle de diamètre [PQ], comme à `angle-droit`
- `bac-copie` (`html`) : la rédaction de 2)b), 2)c), 3)b) ; « Barème du sujet : 2)b) 0,5 ; 2)c) 0,5 ; 3)b) 0,5. »
  Aucune phrase sur ce que fait « le correcteur ».
- **La figure** n'est pas dans le sujet : tracée pour a = 1 + 3i, b = −2, c = 2 (trois complexes non nuls, a + b ≠ c,
  A, B, C non alignés), et l'écran le dit (décision 4).

### 7.2 Le second exemple, que l'élève complète : SM 2017, session normale, exercice 2, partie 2 (0,25 + 0,5 + 0,5 + 0,5)

`docs/sujets/maths/nombres-complexes-2.md` l. 259-290, fichier **vérifié** (« Statut: vérifié — agent-vérificateur-adversarial,
2026-08-06 », glyphes adjugés au zoom : Ω, π, Γ, ℂ ; formules re-dérivées). C'est le repli que ce paragraphe prévoyait :
la branche de la leçon est publiée sur l'aperçu, et un sujet du sas (SM 2024 rattrapage) ne doit pas l'être avant la passe
du 27 août (§9.3, point 1 ; décision 3). Texte affiché, copié de l. 272-290 (partie 1 omise : une équation du second degré,
qui relève de `complexes`) ; chaque étape n'en montre que les questions qu'elle porte :

> Soit $m$ un nombre complexe **non nul**.
>
> **Partie 2 :** Le plan complexe est rapporté à un repère orthonormé direct $(O,\vec{e_1},\vec{e_2})$
>
> On suppose que : $m \in \mathbb{C} \setminus \{0,1,i\}$ et on pose : $z_1 = \dfrac{1+i}{2}(m+1)$ et $z_2 = \dfrac{1-i}{2}(m+i)$
>
> On considère les points $A$, $B$, $M$, $M_1$ et $M_2$ d'affixes respectifs $1$, $i$, $m$, $z_1$ et $z_2$
>
> 1. a) (0,25) Vérifier que : $z_1 = iz_2 + 1$
>    b) (0,5) Montrer que $M_1$ est l'image de $M_2$ par la rotation de centre le point $\Omega$ d'affixe $\omega = \dfrac{1+i}{2}$ et d'angle de mesure $\dfrac{\pi}{2}$
> 2. a) (0,5) Vérifier que : $\dfrac{z_2-m}{z_1-m} = i\,\dfrac{m-1}{m-i}$
>    b) (0,5) Montrer que si les points $M$, $M_1$ et $M_2$ sont alignés alors $M$ appartient au cercle $(\Gamma)$ de diamètre $[AB]$
>
> (2.c, 0,75, cocyclicité avec Ω : non citée ; le fichier la porte.)

**Les trois lignes que l'élève choisit** (a) et 2.a) sont « supposées faites ») : (`bac-2`) la ligne du point fixe, 1)b) :
Ω est fixe, ω = iω + 1, donc ω(1 − i) = 1 ; (`bac-2-b`) la ligne de l'angle, 1)b) : z₁ − ω = i(z₂ − ω), dont le
coefficient i = e^{iπ/2} porte l'angle ; (`bac-2-c`) 2)b) : ce que traduit l'alignement de M, M₁, M₂ sur le quotient de
2)a), c'est-à-dire i(m − 1)/(m − i) réel, d'où (m − 1)/(m − i) imaginaire pur, un angle droit en M, le cercle de
diamètre [AB]. Le sujet donne ω et le résultat de chaque question (« Montrer que… ») : aucune question ne demande une
valeur que l'écran affiche ; chacune demande la ligne qui mène au résultat, et les leurres sont les erreurs de cette
ligne. **La figure** (scène `plan`, vue `b17`, aucun type nouveau) est tracée pour **m = −0,2 + 0,6 i** (hors de
{0, 1, i} ; M, M₁, M₂ non confondus) : z₁ = 0,1 + 0,7 i, z₂ = 0,7 + 0,9 i, ω = ½ + ½ i. Pour ce m, M, M₁, M₂ sont
alignés et M est sur le cercle de diamètre [AB] (§9.1) : l'écran dit « Figure tracée pour m = −0,2 + 0,6 i » dans la
figure, et la note de l'énoncé ajoute, à `bac-2-c`, « pour lequel M, M₁ et M₂ sont alignés ; le sujet n'en donne pas ».
M, A, B ne paraissent qu'à `bac-2-c` ; le cercle (Γ) et l'angle droit en M n'y paraissent qu'au `reveal`.

### 7.2 bis. Pour après la passe du 27 août : SM 2024 rattrapage, partie II (note gardée, non affichée)

Version écrite au premier jet, à reprendre si la passe de la règle du 2026-08-27 est faite et le fichier déplacé vers
`docs/sujets/maths/` (décision 3). Telle qu'elle était au §7.2 :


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
constant), le second facteur du produit (`bac-2-b`, le quotient), ce que doit vérifier R (`bac-2-c` : la valeur
k = −2 est dans l'énoncé, la question porte sur le geste). Le produit du sujet est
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
| SM 2021, 1)b) (l. 245-246) | a = i, b = e^{iπ/3}, c = a − b : « Écrire les deux solutions de l'équation (E) sous forme exponentielle » (0,5), soit i − e^{iπ/3} et i + e^{iπ/3} | `difference` (`apres`, cité) ; G2 (niveau 2, forme) |
| SM 2021, 2)a) (l. 249-250) | 2p = b + a + (a − b)i | `centre-deux-points` (`apres`) ; §7.1 |
| SM 2020, II.2.b (l. 82) | q = m√2 sin(7π/12) | G2 (niveau 3, forme : une différence d'exponentielles à reconnaître) |
| SM 2018, I.2 (l. 314) | m = i√2 : les racines sous forme exponentielle, dont 2√2cos(3π/8)e^{i3π/8} (corrigé cité au statut, l. 296) | **non affiché** : source retypée ; noté comme quatrième sujet de l'angle moitié |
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
| G2 | `developper-transformer` | 1 (« développer cos 3x par la formule de Moivre » ; « écrire 1 + e^{iθ} sous forme exponentielle », ou 1 − e^{iθ}) ; 2 (forme SM 2019 I.2.a : (1 + i)(1 + e^{iθ}), 0 < θ < π ; forme SM 2020 I.2.b : 1 + e^{iπ/3} ; forme SM 2021 1)b) : e^{ix} ± e^{iy} « sous forme exponentielle ») ; 3 (« calculer cos(5π/12) + cos(π/12) » ou une différence, sans route ; forme SM 2020 II.2.b : une différence d'exponentielles à écrire avec un sinus ; développer cos 4x, montré dans l'`apres` de `developper`) | (a) cos 2x, cos 3x, sin 3x aux niveaux 1 et 2 ; cos 4x au niveau 3 seulement ; (b) θ multiple de π/6, θ ≢ π [2π] pour 1 + e^{iθ}, θ ≢ 0 [2π] pour 1 − e^{iθ}, les deux signes de cos(θ/2) et de sin(θ/2) ; (c) cos x ± cos y, sin x ± sin y, e^{ix} ± e^{iy}, x et y multiples de π/12 | i² oublié (+d1) ; Re(z³) = (Re z)³ (I-pc) ; angle moitié perdu (I-mp) ; signe non corrigé, trois faces (I-sgn) ; arg(−z) pris pour −arg z (+m1) ; arg et module de la somme pris comme pour un produit (B-1, I-e) ; cos et sin intervertis (I-d) ; le i oublié dans une différence (+e2) ; différence traitée comme une somme (+e1). **Rejet** : θ ≡ π [2π] pour la somme, θ ≡ 0 [2π] pour la différence (résultat nul) ; cos(θ/2) = 0 ou sin(θ/2) = 0 ; un leurre égal à la réponse aux trois points | `maths-sm 2.2.4`, `2.2.1`, `2.2.3` |
| G3 | `composees` | 1 (« déterminer l'écriture complexe de g ∘ f », même centre pour rotation et homothétie) ; 2 (forme SM 2022 II.1 : « nature et éléments caractéristiques » ; forme SM 2021 2)a) et SM 2020 II.2.a : centre d'une rotation d'angle π/2 ou (−π/2) qui transforme B en A) ; 3 (deux composées à la suite, centres différents, sans route : le cas à centres différents est enseigné dans l'`apres` de `composee-homo`, z″ = az + b, centre b/(1 − a)) | angles négatifs écrits « d'angle $\left(-\dfrac{\pi}{6}\right)$ » (§3.3) ; f, g parmi : rotation (centre entier de Gauss, \|·\| ≤ 3, angle multiple de π/6), homothétie (rapport ∈ {−3, −2, −½, ½, 2, 3}), translation (vecteur entier de Gauss) ; les quatre paires du cadre ; un tirage sur quatre où les angles s'annulent (translation) | centre en O (I-centre) ; sens inverse (I-sens) ; nature de la dernière (+c1) ; signe du rapport perdu (+c2) ; coefficients additionnés (+c3, I-e) ; rôles intervertis (I-roles) ; rapport complexe (I-homc) ; image et antécédent échangés (+g1) ; terme constant oublié (I-const). **Rejet** : un centre leurre égal au centre ; un centre hors de \|·\| ≤ 6 (lisibilité) | `maths-sm 2.2.8`, `2.2.9` |
| G4 | `cercle-cocyclicite` | 1 (« déterminer l'ensemble des M tels que (z − a)/(z − b) soit imaginaire pur », ou réel) ; 2 (forme SM 2024 rattrapage II.2-3 : un produit de deux quotients, un paramètre réel k ; forme SM 2021 3)b), SM 2025 II.2.c) ; 3 (quatre points donnés : cocycliques ou non, sans route) | a, b entiers de Gauss ; quatre points entiers sur un cercle de centre entier et de rayon √5 ou 5, ou un point déplacé hors du cercle (un tirage sur trois : réponse « non ») | médiatrice, droite, cercle centré (I-lieu) ; réel et imaginaire pur confondus (+k1) ; module lu pour l'argument (I-mlect) ; alignement non exclu (+k4) ; conjugué oublié dans un quotient (+n2). **Rejet** : trois des points alignés ; deux points confondus | `maths-sm 2.2.2`, `2.2.3`, `2.2.10` |
| G5 | `barycentre` | 1 (« calculer l'affixe de G ») ; 2 (« G est-il sur la droite (AB) ? », « le centre de gravité du triangle des solutions de z³ = a ») | 2 ou 3 points entiers de Gauss, poids entiers non nuls, somme non nulle, un poids négatif un tirage sur trois | poids échangés (+b1) ; division par 2 ou par le nombre de points (+b2) ; signe d'un poids négatif perdu (+b1, autre face). **Rejet** : somme des poids nulle ; un leurre égal à la réponse | `maths-sm 2.2.2` |

**Chaque capacité de gabarit est enseignée dans la leçon (B7)** : zⁿ = a de `racines-unite` à `racines-a` ; le
développement à `developper` (sin 3x et cos 4x dans son `apres` ; cos 4x au niveau 3 seulement, puisqu'il n'y est
que montré) ; l'angle moitié à `moitie`, `moitie-signe` ; les sommes à `transformation` ; les différences et
1 − e^{iθ} à `difference` ; les quatre composées de `composee-regle` à `composee-homo` (l'homothétie suivie d'une
translation par l'exemple de l'`apres` de `composee-trans`, les centres différents par celui de `composee-homo`) ;
le centre à `centre-deux-points` ; le cercle à `angle-droit` ; la cocyclicité à `cocyclique`, et l'alignement à
exclure à `q1` ; le barycentre à `barycentre`. **G5 n'a pas de niveau 3** ; les 20 % du niveau 3 se tirent de G1 à
G4. **Renvois de `fin`** : zⁿ = a, le nombre et l'écart des solutions → G1 ; cos 3x, l'angle moitié et son
signe, cos x ± cos y → G2 ; composer, le centre d'une rotation → G3 ; l'angle droit, la cocyclicité → G4 ; le
barycentre → G5.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

- **`sav-test`** : (e^{iπ/6})⁴ = e^{i2π/3} = −½ + (√3/2)i ; 4e^{iπ/6} = 2√3 + 2i ; e^{iπ/24}. Trois valeurs distinctes.
- **`polygone-pari`** : z³ = 1 : 1, e^{i2π/3} = −½ + (√3/2)i, e^{i4π/3} = −½ − (√3/2)i ; (−1)³ = −1 ≠ 1 ; k = 3, 4, 5
  redonnent k = 0, 1, 2.
- **`polygone-curseur`** : 2π/n pour n ∈ {2, 3, 4, 6, 8, 12} : π, 2π/3, π/2, π/3, π/4, π/6, tous multiples de π/12.
- **`racines-unite`** : leurre e^{ikπ/n}, n = 3, k = 1 : (e^{iπ/3})³ = e^{iπ} = −1 ≠ 1 ; pour k ∈ {0, …, n − 1}, ces
  points sont sur le demi-cercle supérieur, et seul k = 0 est solution. Second leurre, k ∈ {0, …, n} : n + 1
  valeurs, dont k = n donne e^{iπ} = −1 (solution seulement si n est pair). Révélation n = 6 : e^{ikπ/3}, k = 0 à 5 ;
  k = 6 donne e^{i2π} = 1.
- **`racines-j`** : j² = e^{i4π/3} = e^{−i2π/3} = j̄ ; j + j̄ = 2cos(2π/3) = −1 ; 1 + j + j² = 0 ; j − j̄ = 2i sin(2π/3) = √3 i
  (leurre 1 + √3 i) ; leurre +t1 : cos(2π/3) pris pour ½, j + j̄ = 1, total 2 ; j³ = e^{i2π} = 1.
- **`racines-a`** : 8i = 8e^{iπ/2} ; ρ = 2 ; α = π/6 + 2kπ/3 : π/6, 5π/6, 3π/2 ; points √3 + i, −√3 + i, −2i.
  (√3 + i)² = 2 + 2√3 i ; (2 + 2√3 i)(√3 + i) = 2√3 + 2i + 6i − 2√3 = 8i ✓ ; (−2i)³ = −8i³ = 8i ✓. Leurres :
  (2e^{iπ/2})³ = (2i)³ = −8i ≠ 8i ; (8e^{iπ/2})³ = (8i)³ = −512i. Vue `r2` : x et y de −2,6 à 2,6.
- **`developper`** : en x = π/3 : cos 3x = cos π = −1 ; ✓ 1/8 − 3 × ½ × ¾ = 1/8 − 9/8 = −1 ; +d1 1/8 + 9/8 = 5/4 ;
  I-pc 1/8. En x = π/4 : ✓ √2/4 − 3√2/4 = −√2/2 = cos(3π/4) ; +d1 √2 ; I-pc √2/4. En x = 0 et π/2, les trois
  options valent cos 3x (1 et 0) : d'où l'indice en π/3. 4cos³(π/3) − 3cos(π/3) = ½ − 3/2 = −1 ✓ ;
  sin 3x = 3sin x − 4sin³x en π/6 : 3/2 − ½ = 1 = sin(π/2) ✓.
- **`moitie`** : 1 + e^{i2π/3} = ½ + (√3/2)i = e^{iπ/3} ; 2cos(π/3) = 1 ✓. Leurres : 2e^{i2π/3} = −1 + √3 i ;
  e^{i2π/3} = −½ + (√3/2)i. Valeurs distinctes. 1 + j = e^{iπ/3} = −j² (j² = e^{−i2π/3}, −j² = e^{i(π − 2π/3)}) ✓.
- **`moitie-signe`** : 1 + e^{i4π/3} = 1 − ½ − (√3/2)i = ½ − (√3/2)i = e^{−iπ/3} ; 2cos(2π/3) = −1 ;
  −e^{i2π/3} = ½ − (√3/2)i ✓. Leurres : « module −1, argument 2π/3 » (−e^{i2π/3}, écriture refusée : module
  négatif) ; « module 1, argument −2π/3 » : e^{−i2π/3} = −½ − (√3/2)i = e^{i4π/3}, le second terme lui-même, ≠ ✓
  (sous l'axe lui aussi, à gauche de l'axe des imaginaires).
- **`transformation`** : x = π/2, y = π/6 : e^{iπ/2} + e^{iπ/6} = √3/2 + (3/2)i ; 2cos(π/6)e^{iπ/3} = √3(½ + (√3/2)i) =
  √3/2 + (3/2)i ✓. cos x + cos y = 0 + √3/2 = √3/2 ; ✓ 2cos(π/3)cos(π/6) = √3/2 ; 2sin(π/3)cos(π/6) = 3/2
  (c'est sin x + sin y = 1 + ½ ✓) ; I-mp 2cos(2π/3)cos(π/3) = 2 × (−½) × ½ = −½. Trois valeurs distinctes.
- **`difference`** : x = π/2, y = π/3 : (x + y)/2 = 5π/12, (x − y)/2 = π/12. i − e^{iπ/3} = −½ + (1 − √3/2)i ≈ −0,5 + 0,134i ;
  2i sin(π/12)e^{i5π/12} = 2sin(π/12)e^{i11π/12} ≈ 0,5176 × (−0,9659 + 0,2588i) ≈ −0,5 + 0,134i ✓. Leurres :
  +e2 2sin(π/12)e^{i5π/12} ≈ 0,134 + 0,5i (tourné d'un quart de tour) ; +e1 2cos(π/12)e^{i5π/12} = i + e^{iπ/3}
  ≈ 0,5 + 1,866i (la somme). Trois valeurs distinctes. Formules : Re(2i sin d e^{is}) = −2sin s sin d, d'où
  cos x − cos y = −2sin((x + y)/2)sin((x − y)/2) ; Im = 2cos s sin d, d'où sin x − sin y ✓. 1 − e^{iθ} (x = 0, y = θ) =
  2i sin(−θ/2)e^{iθ/2} = −2i sin(θ/2)e^{iθ/2} ✓. SM 2021 1)b) : i + e^{iπ/3} = 2cos(π/12)e^{i5π/12}, cos(π/12) > 0 ;
  i − e^{iπ/3} = 2sin(π/12)e^{i11π/12}, sin(π/12) > 0 [DÉDUIT, aucun corrigé lu]. Perpendicularité : arg(différence) −
  arg(somme) = 11π/12 − 5π/12 = π/2 ✓.
- **`rappel`** : z⁸ = 1 : e^{ikπ/4}, k = 0 à 7 ; écart π/4. Leurres : π/8 (16 pas pour un tour) ; 2 solutions, écart π.
- **`retour`** : \|u\|² = 1 + (2 − √3)² = 8 − 4√3 = (√6 − √2)² ✓ ; tan arg u = 2 − √3 = tan(π/12) ✓ (SM 2023, 1)c)).
  \|u\| = √6 − √2 ≈ 1,0353. uⁿ réel ⇔ nπ/12 ≡ 0 [π] ⇔ 12 \| n. u⁶ = (8 − 4√3)³ e^{iπ/2}, imaginaire pur ;
  \|u\|¹² = (8 − 4√3)⁶ ≈ 1,0718⁶ ≈ 1,516, u¹² ≈ −1,516. Vue `sp` : x et y de −1,8 à 1,8 (A₁₂ à −1,52).
- **`composee-regle`** : z′ = iz, z″ = 2z′ : z″ = 2iz ; M(2) → M′(2i) → M″(4i).
- **`composee-rot`** : z″ = e^{−iπ/3}(e^{iπ/3}z − 2) + 2 = z + 2 − 2e^{−iπ/3} ; 2e^{−iπ/3} = 1 − √3 i ; vecteur
  1 + √3 i ✓. Leurre I-sens : 2 − 2e^{iπ/3} = 1 − √3 i. Leurre I-centre : z″ = e^{−iπ/3}e^{iπ/3}z = z, vecteur 0. O → O → 1 + √3 i ; A(2) → 2e^{iπ/3} = 1 + √3 i →
  e^{−iπ/3}(−1 + √3 i) + 2 = e^{−iπ/3} × 2e^{i2π/3} + 2 = 1 + √3 i + 2 = 3 + √3 i ✓ (même vecteur).
- **`composee-trans`** : ω = 2/(1 − i) = 1 + i ; i(1 + i) + 2 = 1 + i ✓. La rotation de centre 1 + i, d'angle π/2,
  envoie O sur i(0 − 1 − i) + 1 + i = 2 ✓. Exemple de l'`apres` : z″ = 2z + 3, ω = 3/(1 − 2) = −3, 2 × (−3) + 3 = −3 ✓.
- **`composee-homo`** : i × (−2) = −2i = 2e^{−iπ/2} ; z″ = −2i(z − 1) + 1 = −2iz + 1 + 2i ; M(2) → 1 − 2i. Exemple à
  centres différents : z′ = 2z, z″ − 1 = i(z′ − 1) : z″ = 2iz + 1 − i ; ω = (1 − i)/(1 − 2i) = (1 − i)(1 + 2i)/5 =
  (3 + i)/5 ; contrôle 2i(3 + i)/5 + 1 − i = (−2 + 6i + 5 − 5i)/5 = (3 + i)/5 ✓.
- **`centre-deux-points`** : a = 1 + 3i, b = 3 + i : a − ib = 1 + 3i − 3i + 1 = 2 ; p = 2/(1 − i) = 1 + i ✓ ; vérification
  i(b − p) = i × 2 = 2i = a − p ✓ ; PA = PB = 2. Leurres : +g1 b − p = i(a − p) : p = (b − ia)/(1 − i) = 6/(1 − i) = 3 + 3i ;
  I-const a = i(b − p) : p = b + ia = 3 + i + i − 3 = 2i. Trois centres distincts. **Équivalence écartée** :
  a − p = −i(b − p) (I-sens proposé) donne p = (a + ib)/(1 + i) = 6i/(1 + i) = 3 + 3i, le centre de +g1 : les deux
  relations sont la même (b − p = i(a − p) multipliée par −i). 2p = a + b + i(a − b) = 4 + 4i + i(−2 + 2i) = 2 + 2i ✓
  (forme SM 2021).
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
  rayon √26/2 ≈ 2,55 ; \|0 − centre\| = \|1 + 5i − centre\| = √(¼ + 25/4) = √26/2 ✓. Leurre +q1 de `bac-a-2` :
  (p − k)/(q − k) − (p − d)/(q − d) = −i − i = −2i ≠ 0 (conclurait à tort « non cocycliques »). Cas général : i × 2(q − d) =
  i(a − b) + (a − c) = 2(p − d) ✓ et i × 2(p − k) = i(b − a) − (a − c) = 2(q − k) ✓. Vue `b21` : x de −3 à 4,5,
  y de −1 à 6,5.
- **Bac 2017, partie 2** (§7.2) : ω = iω + 1 ⇔ ω(1 − i) = 1 ⇔ ω = 1/(1 − i) = (1 + i)/2 ✓. Pour ω = (1 + i)/2 :
  ω(1 − i) = (1 + i)(1 − i)/2 = 1 ✓ ; ω(1 + i) = (1 + i)²/2 = i ≠ 1 (leurre du sens) ; ω(1 − i) = 1 ≠ −1 (leurre du
  signe). 1)a) : i(1 − i) = 1 + i, donc iz₂ + 1 = ((1 + i)m + (1 + i)i + 2)/2 = ((1 + i)m + 1 + i)/2 = (1 + i)(m + 1)/2 = z₁ ✓.
  Rotation :
  z₁ − ω = (iz₂ + 1) − (iω + 1) = i(z₂ − ω) ✓. Figure m = −0,2 + 0,6 i : z₁ = (1 + i)(0,8 + 0,6 i)/2 = (0,2 + 1,4 i)/2 =
  0,1 + 0,7 i ; z₂ = (1 − i)(−0,2 + 1,6 i)/2 = (1,4 + 1,8 i)/2 = 0,7 + 0,9 i ; z₁ − ω = −0,4 + 0,2 i = i(0,2 + 0,4 i) =
  i(z₂ − ω) ✓ ; leurres : i(z₁ − ω) = −0,2 − 0,4 i ≠ z₂ − ω ; −i(z₂ − ω) = 0,4 − 0,2 i ≠ z₁ − ω. 2)a) :
  (z₂ − m)/(z₁ − m) = (0,9 + 0,3 i)/(0,3 + 0,1 i) = 3 ; (m − 1)/(m − i) = (−1,2 + 0,6 i)/(−0,2 − 0,4 i) = −3i, et
  i × (−3i) = 3 ✓ : le quotient est réel (M, M₁, M₂ alignés : la pente de la droite vaut 1/3, −x + 3y = 2), et
  (m − 1)/(m − i) est imaginaire pur, de module 3 ≠ 1 (leurre du module). M est sur le cercle de diamètre [AB] : centre
  ½ + ½ i, rayon √2/2 ; |m − ω| = |−0,7 + 0,1 i| = √0,5 ✓ ; (A − M)·(B − M) = (1,2, −0,6)·(0,2, 0,4) = 0,24 − 0,24 = 0 ✓.
  Vue `b17` : x de −0,8 à 1,8, y de −0,5 à 1,5.
- **Bac 2024 rattrapage** (note du §7.2 bis, non affiché) : z₃ − z₂ = e^{−iπ/2}(0 − z₂) = iz₂ ; z₃ = (1 + i)z₂ = (1 + i)²m = 2im ✓. Leurres : sens
  inverse, z₃ − z₂ = i(0 − z₂), z₃ = (1 − i)(1 + i)m = 2m ; z₂ oublié (I-const seul), z₃ = iz₂ = i(1 + i)m =
  (−1 + i)m. (L'ancien leurre (1 − i)m = −iz₂ cumulait I-sens et I-const.) z₄ = km.
  (z₄ − z₂)/(z₄ − z₁) = (k − 1 − i)/(k − 1). (2i − 1)/(i − 1) = (2i − 1)(−1 − i)/2 = (3 − i)/2 ✓ ((3 − i)(i − 1)/2 =
  (4i − 2)/2 = 2i − 1 ✓). Leurres : 3 − i ; (i − 1)/(2i − 1) = (i − 1)(−2i − 1)/5 = (3 + i)/5. Produit
  R = (k − 1 − i)(3 − i)/(2(k − 1)) = ((3k − 4) − i(k + 2))/(2(k − 1)) ✓ (même valeur que la re-dérivation de
  `bk-2024-r-x3`) ; Im R = 0 ⇔ k = −2 ; R(−2) = −10/(−6) = 5/3. Leurres : R imaginaire pur ⇔ 3k − 4 = 0, k = 4/3 ;
  \|R\| = 1, qui en k = −2 donne 5/3 ≠ 1. Non-alignement :
  (z₃ − z₁)/(z₂ − z₁) = (2i − 1)/i = 2 + i ✓. Correspondance avec `cocyclique` : A = M₂, B = M₁, C = M₃, D = M₄ donnent
  ((z₂ − z₄)/(z₁ − z₄)) ÷ ((z₂ − z₃)/(z₁ − z₃)) = ((z₄ − z₂)/(z₄ − z₁)) × ((z₃ − z₁)/(z₃ − z₂)) ✓. Figure m = 1, k = −2 :
  1, 1 + i, 2i, −2 sur le cercle de centre −½ + ½i et de rayon √10/2 ≈ 1,58 (x² + y² + x − y − 2 = 0 : 1 + 1 − 2 = 0,
  1 + 1 + 1 − 1 − 2 = 0, 4 − 2 − 2 = 0, 4 − 2 − 2 = 0 ✓). Vue `b24` : x de −2,6 à 1,8, y de −1,4 à 2,6.
- **`q1`** : la copie n'est pas fausse dans son calcul (le nombre est réel) ; elle omet la condition. Exemple qui
  montre l'enjeu : A(0), B(1), C(2), D(3), alignés : ((a − d)/(b − d)) ÷ ((a − c)/(b − c)) = (3/2) ÷ 2 = ¾, réel, et
  aucun cercle. **`q2`** : 3i = 3e^{iπ/2} ; z = i donne z′ = i (Ω fixe) ; le leurre « centre O » donnerait z′ = 3iz,
  qui envoie i sur −3 ≠ i. **`q4`** : 1 + e^{i3π/2} = 1 − i = √2e^{−iπ/4} ; 2cos(3π/4) = −√2 ; −√2e^{i3π/4} =
  −√2(−√2/2 + (√2/2)i) = 1 − i ✓. Leurres : √2e^{i3π/4} = −1 + i ; 2e^{i3π/4} = −√2 + √2 i ; distincts de 1 − i.
- **Aucune option fausse ne coïncide avec une bonne réponse** ; deux coïncidences en un point trouvées et
  écartées par le choix du point de test (`developper` en 0 et π/2 ; `angle-droit` : les points 1 ± 2i, sur la
  médiatrice aussi, ne sont pas posés à la révélation). Une équivalence entre deux leurres proposés a été trouvée et
  écartée (`centre-deux-points`, ci-dessus).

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
   zⁿ = a, des composées, du barycentre ou de la cocyclicité n'y est. **Avis du relecteur de fidélité** : le texte
   cité (l. 156, 166-173) est conforme au fichier mot pour mot ; il recommande de garder le repli SM 2017 tant que
   la passe de la règle du 2026-08-27 n'est pas faite et le fichier pas déplacé vers `docs/sujets/maths/`. La
   décision 3 en tient compte. **Mise à jour (la branche est publiée sur l'aperçu)** : le sas n'est plus affiché ; la leçon
   cite SM 2017, partie 2 (§7.2), fichier vérifié. La version SM 2024 rattrapage est gardée en note (§7.2 bis).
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
   définition qu'ils emploient. **En particulier** : le « rappel de géométrie » de `cocyclique` énonce la
   cocyclicité par des **angles orientés égaux à π près** ; il faut vérifier que cet énoncé, et non seulement
   l'angle inscrit géométrique du collège, est acquis en 1ère Bac SM. Sinon, le prérequis n'est pas posé, et
   `cocyclique` doit l'introduire comme fait admis, marqué tel.
7. **L'angle moitié dans les sujets** : `complexes-3` (§1.3) écrit qu'« un seul sujet lu emploie » l'angle moitié
   (SM 2020, I.2.b). SM 2019, I.2.a l'emploie aussi : z₁ + z₂ = (1 + i)(1 + m) (somme des racines de (E)) avec
   m = e^{iθ}, 0 < θ < π, donne 2√2cos(θ/2)e^{i(π/4 + θ/2)} [DÉDUIT par le calcul, aucun corrigé lu]. **SM 2021, 1)b)**
   (fichier vérifié, l. 245-246) en est un troisième, avec la différence en plus (i − e^{iπ/3}) [DÉDUIT, aucun corrigé
   lu]. **SM 2018, I.2** (l. 314, m = i√2) en est un quatrième, **source retypée** : son corrigé, cité au statut
   (l. 296), donne 2√2cos(3π/8)e^{i3π/8} ; non affiché. Correction du plan de `complexes-3` à faire par une autre
   séance.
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
13. **390 px** : la dérivation de `bac-a` (5 lignes), les options de `bac-a-2` (quotients de quotients), de
    `composee-trans`, `q2`, `q4`, les `apres` de `difference` et de `composee-homo` (quatre lignes de formules), l'énoncé
    de 2021 (deux questions et leurs sous-questions), le polygone à 12 côtés (aucune étiquette, à garder ainsi).
    **A1** (4 phrases, 85 mots) à contrôler par le script sur `moitie`, `difference`, `composee-homo`, `angle-droit`,
    dont les `apres` ont grandi.
14. **Niveaux des gabarits** : le classement de chaque gabarit dans une habileté est une lecture de l'auteur ; les
    poids sont ceux du cadre SM (`maths-sm.yaml` l. 21-23, p. 6).
15. **Le développement au-delà du degré 3** : le cadre (`sm 2.2.4`) ne borne pas le degré. cos 4x est montré dans
    l'`apres` de `developper`, sans question ; c'est un écart à couvrir si un sujet le demande (aucun des sujets lus
    ne le fait).
16. **PC et SVT, l'angle moitié et les ensembles par un argument** (question au propriétaire) : le §1.2 déduit qu'ils
    sont au cadre de tous (`sexp 2.4.1`, `2.4.4`, `2.4.7`, `maths-sexp.yaml` l. 111-117, p. 4), alors que l'élève de PC
    ou de SVT ne les voit que dans des fiches « pour aller plus loin » de `complexes-3` (ADR 0052, point 3). Deux
    voies : les enseigner dans `complexes-3`, ou ôter de ces fiches l'étiquette « pour aller plus loin ». Aucun
    sujet PC ou SVT de complexes n'est dans `docs/sujets/` pour trancher par l'examen. Ce plan ne change rien à
    `complexes-3`.
17. **Les conceptions ajoutées par la révision** (+t1, +m1, +e2, +q1) : aucune mesure de fréquence, comme au point 11.

---

## 10. Décisions (le propriétaire a délégué : le choix par défaut est celui qui s'applique)

1. **La scène `plan`.** **Par défaut** : copie adaptée de `complexes-3-scenes-b.js`, augmentée du geste `rot`, des
   arcs et de la spirale de `complexes-2-scenes-b.js`, 13 points et 12 segments ; ce n'est pas un type nouveau (les
   trois morceaux existent déjà dans une scène `plan`). Alternative : deux scènes `plan` distinctes (une par
   origine), au prix d'un changement de scène à chaque partie.
2. **La scène `onde` pour la seule étape `developper`.** **Par défaut** : oui, copie de `complexes-3-scenes-a.js`, liste
   `FN` changée ; la courbe posée sur cos 3x montre que l'identité vaut pour tout x. Alternative : rester sur `plan`
   et contrôler en x = π/3 dans l'`apres`.
3. **L'exemple que l'élève complète : le repli est appliqué, SM 2017, partie 2 (§7.2).** La première version venait du
   sas (SM 2024 rattrapage, partie II), le seul sujet lu qui réunisse une rotation, une homothétie et la cocyclicité,
   **à une condition** : la passe de la règle du 2026-08-27 (MD5, double téléchargement) faite et le fichier déplacé vers
   `docs/sujets/maths/`. Elle ne l'est pas, et la branche de la leçon est publiée sur l'aperçu : le repli s'applique, la
   leçon cite un fichier vérifié (SM 2017, 1)b) et 2)b), sans la cocyclicité de 2)c)). La version SM 2024 r est gardée
   en note (§7.2 bis) pour être reprise après la passe.
4. **L'exemple commenté : SM 2021, 2)b), 2)c), 3)b)**, au lieu de SM 2017 proposé par l'esquisse (§9.3 point 8),
   avec une figure tracée pour a = 1 + 3i, b = −2, c = 2. **Par défaut** : oui, la figure annoncée « tracée pour… ;
   le sujet n'en donne pas ». Alternative : pas de figure (l'énoncé seul).
5. **Le retour est une question de sujet (SM 2023, 3)a)) placée hors de la partie « Au bac ».** **Par défaut** :
   oui ; elle ferme le fil « tourner n fois » et affronte B-2. Alternative : l'hexagone de l'esquisse (z⁶ = 64, le
   côté), sans sujet.
6. **Le mélange des niveaux.** **Par défaut** : 40 / 40 / 20, les poids du cadre SM, puisque tous les gabarits sont
   SM. (L'ADR 0052, point 3, a fixé 50 / 35 / 15 pour `complexes-3`, leçon des trois filières ; la raison ne vaut pas
   ici.)
7. **Les formules de transformation et le développement.** **Tranché par le cadre** (`sm 2.2.4` dit « formules de
   transformations » sans restriction, et SM 2021 1)b), le sujet de l'exemple commenté, demande la différence) :
   une étape `difference` (e^{ix} − e^{iy}, le facteur 2i ; cos x − cos y, sin x − sin y, 1 − e^{iθ}) après
   `transformation` ; G2 couvre sommes et différences. Le développement : degré 3 enseigné, cos 4x montré dans
   l'`apres` de `developper` et tiré au niveau 3 seulement. (L'ancien défaut, les sommes seules, retirait une partie
   exigée du cadre : abandonné.)
8. **Les composées** : deux rotations par le cas des angles opposés (la translation, le piège) ; l'homothétie suivie
   d'une translation par l'exemple de l'`apres` de `composee-trans`. **Par défaut** : ainsi (le cas général de deux
   rotations et l'homothétie suivie d'une translation en G3 ; les centres différents par l'exemple de l'`apres` de
   `composee-homo`). Alternative : un « Vérifie » court pour l'homothétie et la translation (35 étapes).
9. **L'histoire.** **Par défaut** : aucune place affichée ; la fiche Gauss écrite et masquée jusqu'à la lecture de la
   source (§9.3 point 2). Alternative : aucune fiche.
10. **Le barycentre** : une étape, sans sujet (aucun sujet lu n'en pose). **Par défaut** : ainsi, reliée au fil par le
    centre du triangle des racines (`apres`). Alternative : le retirer de la leçon et le laisser au gabarit seul (B7
    l'interdit : à ne pas prendre).
11. **Le rappel à 38 %** (13ᵉ sur 34), sur les racines (étapes 4 et 5), avec z⁸ = 1, juste avant le retour. **Par
    défaut** : ainsi.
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

- **34 étapes au lieu de 31.** Ajoutées : `composee-regle` (la règle commune, enseignée avant d'être demandée),
  `q4` (le signe de l'angle moitié en bilan), `bac-2-c`, puis, à la révision, `difference` (les formules des
  différences, décision 7) et `bac-a-2` (la ligne de 3)b) que l'élève choisit). Retirées : `racines-nombre` (devenue
  le leurre I-nb de `racines-unite`, comme l'esquisse le prévoyait), le `retour` à l'hexagone (remplacé par SM 2023,
  3)a), décision 5).
- **Ordre** : l'angle moitié vient avant les formules de transformation, qui en sont la généralisation (même
  losange) ; le rappel suit la partie trigonométrique, sur les racines, pour rester entre 30 et 70 %.
- **Le bac** : SM 2021 devient l'exemple commenté (au lieu de SM 2017, §9.3 point 8) ; SM 2024 rattrapage, lu dans le
  sas, devenait l'exemple complété (décision 3) ; remplacé par SM 2017, partie 2, par le repli du §7.2, la branche étant
  publiée sur l'aperçu.
- **Leurres de l'esquisse changés** : `composee-rot` n'oppose plus « centre O » à un cas général, il porte sur des
  angles opposés (la translation) ; `composee-homo` porte sur le signe du rapport et l'addition des coefficients ;
  B-3 passe en `composee-regle` et `q2`.
- **Le constat « aucun sujet ne pose zⁿ = a, une composée nommée, un barycentre »** de l'esquisse tient après la
  lecture du sas (§7.3) ; l'angle moitié a d'autres sujets (SM 2019, SM 2021 1)b), SM 2018 I.2 retypé, §9.3 point 7).

---

## 12. Critiques traitées (révision du 2026-12-11)

Deux relectures indépendantes, l'une pédagogique, l'autre de fidélité. Quand elles se contredisent, le cadre
(`docs/referentiel/`) tranche, puis la règle « rien à l'écran ne donne la réponse avant la question ».

**Ce qui a changé**

- **Bloquants, pédagogie.** `bac-2-c` demande le geste (« Que doit vérifier R ? ») et non k, que l'énoncé cité
  donne ; k = −2 devient une vérification dans `apres`. `racines-unite` propose trois listes finies de même forme
  (« Les solutions ? ») : le compte ne départage plus ✓ et le leurre principal. `moitie-signe` remplace « argument
  2π/3 » par « argument −2π/3 » (+m1) : deux options sont sous l'axe. `moitie` pose sa question sur la figure
  seule, et la dérivation passe dans `apres` comme le pourquoi (§5.2). `centre-deux-points` porte la question sur
  l'égalité elle-même ; le calcul de p passe dans `apres`.
- **Bloquant, fidélité.** Une étape `difference` (e^{ix} − e^{iy} = 2i sin((x − y)/2)e^{i(x + y)/2}, cos x − cos y,
  sin x − sin y, 1 − e^{iθ}) suit `transformation` ; G2 couvre les différences ; SM 2021 1)b) est cité au §7, au
  §7.3 et dans `apres` ; la phrase du §7 « aucune formule de transformation demandée » est corrigée ; la décision 7
  est tranchée par le cadre.
- **À corriger, pédagogie.** `bac-2` : (−1 + i)m pour I-const. `racines-a` : 2 est commun à deux options, l'argument
  décide. `angle-droit` : la phrase sur la médiatrice passe dans `apres`. `racines-j` : « 2 » (+t1) remplace « 3 ».
  `transformation` : 2cos(x + y)cos(x − y) (I-mp) remplace cos(x + y). `composee-rot` : sans justification dans
  l'option. `q4` : θ = 3π/2, options « module …, argument … », mesure principale. `q2` : 3i et Ω(i). Le bilan :
  `q1` devient une copie de cocyclicité qui n'exclut pas l'alignement (+k4). `bac-a` coupé après la ligne 5 ; la
  ligne 7 devient la question `bac-a-2` (+k1). `rappel` : z⁸ = 1. §5.1 : le fb de « trois » justifie ρ = 1. §5.2 et
  §5.3 : un seul `fort` par étape.
- **À corriger, fidélité.** §1.2 et §5.2 : « même contenu, libellés voisins », les deux textes cités. `retour` :
  `sm 2.2.1`, `2.2.2`, `2.2.10`, sans `2.2.7`. `bac-2-b` : `sm 2.2.1`. `composee-homo` : un exemple à centres différents
  dans `apres` (z″ = 2iz + 1 − i, centre (3 + i)/5), qui couvre G3 niveau 3. §3.3 : « d'angle (−π/3) »,
  `-\dfrac{\pi}{3}` entre parenthèses. `developper` : cos 4x dans `apres`, et le §1.2 dit que le degré 3 est un choix
  de place ; écart au §9.3, point 15. §7, §7.3, §9.3 point 7 : SM 2021 1)b) (vérifié) et SM 2018 I.2 (retypé).
- **À discuter, suivis.** La règle du vote est réécrite (§3.2) avec la table « composante seule → ce que l'étape
  enseigne ». Le prérequis des angles orientés à π près est au §9.3, point 6. L'ordre de la révélation de
  `polygone-pari` est fixé, un changement à la fois (§5.1). Le statut du sas : la décision 3 pose une condition
  avant la mise en ligne. L'étiquette « pour aller plus loin » côté PC et SVT est posée au propriétaire (§9.3,
  point 16).

**Ce que je n'ai pas suivi, et pourquoi**

- **`racines-unite`, la liste d'options proposée** (✓ ; e^{ikπ/n}, k ∈ {0, …, n − 1} ; e^{i2kπ/n}, k ∈ {0, …, n}) :
  le vote y désigne la bonne réponse (2kπ/n deux fois, {0, …, n − 1} deux fois), contre la règle du §3.2. J'ai gardé
  l'idée (trois listes finies, même forme, « Les solutions ? ») et remplacé le troisième leurre par e^{ikπ/n},
  k ∈ {0, …, n} (I-pas et I-nb). Le vote donne alors le leurre principal, et l'exposant, ce que l'étape enseigne,
  décide. I-nb n'est plus le leurre principal de l'étape ; il reste affronté à `polygone-pari` et en G1.
- **`centre-deux-points`, le leurre a − p = −i(b − p) (I-sens)** : il équivaut à b − p = i(a − p), le leurre +g1
  (multiplier par i) ; les deux options auraient été la même relation, avec le même centre 3 + 3i (§9.1). Remplacé
  par a = i(b − p) (I-const).
- **`composee-rot`, « l'identité » seul** : 10 caractères contre 40 pour les deux autres options, la bonne réponse
  aurait enfreint A5 (écart de plus de 12 caractères, plus de 1,3 × la médiane). J'ai écrit « la translation de
  vecteur d'affixe 0 », de même forme et sans justification : le défaut signalé (une justification dans une seule
  option) est corrigé autrement.
- **Bilan, remplacer `q2`** : j'ai remplacé `q1` (zⁿ = a, dont les trois conceptions ont d'autres étapes) et gardé
  `q2`, seule étape de I-homc (une conception d'`items.yaml`) ; `q2` a reçu la correction demandée (3i, Ω(i)).
- **La copie +g1 proposée en alternative pour le bilan** : non ajoutée, +g1 est déjà le leurre principal de
  `centre-deux-points` ; ajouter une sixième copie porterait le bilan à 6 étapes.
- **`composee-trans`, un « Vérifie » pour l'homothétie suivie d'une translation** (à discuter) : non ajouté ; l'exemple
  calculé de l'`apres` et G3 niveau 1 restent, l'alternative est notée à la décision 8.
- **Le repli SM 2017 d'emblée** (à discuter, fidélité) : non pris par défaut, parce que SM 2024 rattrapage est le seul
  sujet lu qui porte la cocyclicité ; la condition de la décision 3 bloque sa mise en ligne tant que la passe du
  2026-08-27 n'est pas faite.
- **La visibilité en PC et SVT** (à discuter, fidélité) : rien à changer dans le plan ; le contrôle reste au §9.3,
  point 9, avant la mise en ligne.
- **SM 2018 l. 320** : la critique y voit l'angle entre parenthèses ; le fichier écrit « d'angle $-\dfrac{\pi}{2}$ »
  sans parenthèses. La convention du §3.3 suit SM 2021 et SM 2024 rattrapage, qui en ont.

**Non vérifié** : les formes exponentielles attendues à SM 2021 1)b) et la route de SM 2020 II.2.b sont déduites
par le calcul, sans corrigé lu ; la place des angles orientés en 1ère Bac SM (§9.3, point 6).
