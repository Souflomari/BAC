# Plans et sphères : plan v3 (`plans-spheres`, maths, PC et SVT)

> **Statut : plan relu et corrigé une seconde fois le 24 décembre 2026 (§9), puis construit : `/pilote/plans-spheres`.** Leçon 1 sur 2 de la géométrie dans l'espace ; le découpage, les fréquences et les scènes sont dans
> [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§3, §5, §6). Les textes d'écran sont des propositions à polir ; les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : `docs/sujets/maths/geometrie-espace.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md` (les quatre exercices cités relus sur leur scan le 24 décembre 2026).
> Leçon minée, non portée : `content/maths/geometrie_espace/` (R1, R2, R5, R6).

**40 étapes**, « Vérifie » en 18ᵉ (45 %). Sept gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.1.1` (p. 3) « Exprimer et démontrer l'orthogonalité de deux vecteurs en utilisant le produit scalaire. » | `scalaire`, `droit`, `bac-mediatrice` | G1 |
| `sexp 2.1.2` (p. 3) « Exprimer vectoriellement l'orthogonalité et ses propriétés. » | `mat`, `dedans`, `deux-plans` | G1 |
| `sexp 2.1.3` (p. 3) « Exprimer analytiquement l'orthogonalité et ses propriétés. » | `scalaire`, `dedans`, `deux-plans` | G1 |
| `sexp 2.2.1` (p. 3) « Déterminer une équation d'un plan défini par un point et un vecteur normal. » | `equation`, `lire-normal`, `bac-copie` | G2 |
| `sexp 2.2.2` (p. 3) « Déterminer une représentation paramétrique d'une droite passant par un point et orthogonale à un plan. » | `avancer`, `droite`, `un-seul-t`, `pied`, `bac-droite`, `seul-h` | G3 |
| `sexp 2.2.3` (p. 3) « Etudier l'ensemble des points M(x, y, z) tels que : x² + y² + z² + ax + by + cz + d = 0 » | `carre`, `developpee`, `rayon`, `vide` | G4 |
| `sexp 2.2.4` (p. 3) « Déterminer une équation cartésienne d'une sphère définie par son centre et son rayon. » | `sphere` | G4 |
| `sexp 2.2.5` (p. 3) « Reconnaitre l'ensemble des points M de l'espace vérifiant la relation MA·MB = 0 (vecteurs) » | `angle-droit` | G4 |
| `sexp 2.2.6` (p. 3) « Utiliser la distance d'un point à un plan pour résoudre des problèmes géométriques (positions relatives d'un plan et d'une sphère et d'une droite et d'une sphère …). » | `plus-court` à `signe`, `tranche` à `perce`, tout le bac | G5 à G7 |

### 1.2 Hors de cette leçon
- Le produit vectoriel, le plan par trois points, la distance d'un point à une droite : leçon 2. Ici, le vecteur normal est toujours donné ou lu.
- Le produit mixte, le volume d'un tétraèdre, la représentation paramétrique de la droite commune à deux plans : absents du cadre et des 16 sessions lues. L'ancienne leçon y consacre R4 : non repris.
- **Gardé** : montrer que deux plans se coupent suivant une droite **donnée** (2023 R, 3 b), 0,5 point) : `seul-deux-plans`.

### 1.3 Ce que l'élève sait déjà
Des coordonnées dans l'espace, une distance, un milieu, Pythagore ; l'année où ils s'enseignent n'est pas sourcée **[À VÉRIFIER]**, donc aucune étape ne l'affiche. `savoir` teste la distance. Le produit scalaire dans l'espace est repris à zéro (`scalaire`).

## 2. La chaîne des idées

1. **Énigme.** Une orange de 5 cm de rayon, coupée à 3 cm du centre : quelle tranche ?
2. **L'angle droit se calcule.** Le produit scalaire est nul.
3. **Un mât et le sol.** Un plan, ce sont tous les points vus à angle droit depuis le mât. Son équation le dit.
4. **Le long du mât.** On avance de t fois $\vec n$, et on perce le plan en H : le point le plus proche. La formule de la distance en sort.
5. **À la même distance.** La sphère, et son équation dans les deux sens.
6. **Couper.** Trois longueurs, un triangle rectangle : R, ΩH, r.
7. **La copie.** 2024 normale commentée ; 2018 rattrapage, que l'élève mène ; trois questions seules.

## 3. La figure-clé : la sphère que l'on tranche

Scène `tranche` : copie adaptée de `aire`, mode solide de révolution (`integration-parties-scenes-a.js`). La courbe y = √(25 − x²) sur [−5 ; 5] tourne autour de l'axe et donne la sphère de rayon 5 ; la « tranche » en x = d est le disque de rayon √(25 − d²), dessiné en ellipse (`K_ELL`). La source ne dessine que l'ellipse : à ajouter, un parallélogramme pour le plan, à l'abscisse d, et un rayon borné à 0 (au-delà de 5, la racine n'existe pas). Pas de type de scène nouveau.

| Paramètre | Ce qu'il fait |
|---|---|
| `d` | 0 à 6,5 : la distance du plan au centre ; c'est `xt` de la scène d'origine, prolongé au-delà du bord |
| `vol` | 0 à 1 : la sphère se forme |
| `disq` | 0 ou 1 : le disque de coupe |
| `tri` | 0 à 1 : le triangle ΩHM, son angle droit en H |
| `lab` | la liste des longueurs écrites : R, ΩH, r |
| `axe` | 0 ou 1 : la droite (Δ), perpendiculaire au plan, par Ω |

**Le geste** : l'élève glisse d. Le disque rétrécit, devient un point à d = 5, disparaît au-delà.
**Garde (M9)** : à `orange` et à `centre`, `disq` 0, ni axe ni H ; r n'est jamais écrit avant la réponse ; le curseur ne se libère qu'après la réponse de `tranche` ; `tri` 0 avant `coupe`.
**Mouvement réduit** : trois états côte à côte (d = 3, 5, 6). **À 390 px** : la sphère occupe la largeur ; les longueurs s'écrivent sous la figure, avec leur lettre.

| Scène | Copiée de | Étapes |
|---|---|---|
| `tranche` | `aire`, solide de révolution (`integration-parties-scenes-a.js`) | `orange`, `vide`, `tranche` à `centre`, `bac-geste`, `bac-h`, `seul-tangent`, `seul-contact` ; `vol` pour `sphere` |
| `mat` | `mobile`, décor `biais` (`particule-chargee-scenes-a.js`) : plan horizontal en perspective, vecteur dressé, équerres ; **à ajouter** : une droite du sol qui tourne (la source est figée), un point C hors du plan et son pied, un second plan dressé | `mat`, `dedans`, `deux-plans`, `avancer`, `droite`, `plus-court` |
| `coupe` | `plan` (`complexes-3-scenes-b.js`) : cercle, droite, segments, points ; **à ajouter** : un vecteur qui tourne sous le doigt | `droit`, `angle-droit`, `perce`, `bac-mediatrice`, `seul-centre` |
| `table` | `table` (`respiration-fermentation-scenes-a.js`) | les calculs, les copies |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`plans-spheres-outils.js`) : `sca`, `norme`, `planPar(A,n)`, `distPlan(M,P)`, `pied(M,P)`, `spherede(a,b,c,d)`, `coupe(P,S)`, `droiteSphere(A,u,S)`, en fractions et radicaux exacts. Chaque valeur affichée sort de là.
**Notation** : comme les sujets, $(P)$, $(S)$, $\Omega$, $d(\Omega,(P))$ ; coordonnées écrites (2 ; −1 ; 3). Les citations gardent la virgule des sujets, (2,−1,3) : on le dit une fois, à `bac-geste`. À l'écran, la longueur s'appelle ΩH ou $d(\Omega,(P))$, jamais « d » seul : d est aussi la constante du plan.

## 4. Les 40 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation. ✓ la bonne ; C1 à C11 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `table` : A(1 ; 2 ; 3) et B(3 ; 3 ; 5) ; les écarts : 2, 1, 2.
- Texte : « Deux points dans l'espace, dans un repère orthonormé. » « Leurs coordonnées diffèrent de 2, 1 et 2. » « Quelle est la distance AB ? »
- ✓ « 3 » : « Oui : √(2² + 1² + 2²) = √9. »
- ✗ « 5 » : « Tu as ajouté les écarts. Ce serait le trajet en suivant les axes, plus long que la ligne droite. » Indice : « Élève chaque écart au carré. »
- ✗ « 9 » (C1) : « C'est AB². Il reste la racine. » Indice : « Quelle est la dernière opération ? »

### Partie 1. L'orange

**2. `orange`, P (`vrai` sur « 4 cm », révélé à `coupe` : `tranche: 'coupe'`)** · figure-clé
- Scène : `tranche` : la sphère de rayon 5, un trait de couteau à 3 cm du centre ; ni disque, ni axe, ni triangle.
- Texte : « Une orange ronde a 5 cm de rayon. » « Tu la coupes à 3 cm de son centre. » « Quel est le rayon de la tranche ? »
- « 2 cm » : « Garde ton idée : un triangle la vérifiera. »
- « 4 cm » : « Garde ton idée : un triangle la vérifiera. »
- « 5 cm » : « Garde ton idée : un triangle la vérifiera. »
- Après : « Au bac, l'orange est une sphère, le couteau un plan. Il faut d'abord savoir écrire un plan. »

### Partie 2. Le produit scalaire et le plan

**3. `scalaire`, Q**
- Scène : `table` : $\vec u$(2 ; −1 ; 2) et $\vec v$(1 ; 4 ; 1), une colonne par coordonnée.
- Texte : « Voici un calcul sur deux vecteurs : le **produit scalaire**. » « On multiplie colonne par colonne, puis on ajoute. » (rien ne dit encore à quoi il sert : `droit` le fait découvrir) « Que vaut $\vec u \cdot \vec v$ ? »
- ✓ « 0 » : « Oui : 2×1 + (−1)×4 + 2×1 = 2 − 4 + 2. »
- ✗ « (2 ; −4 ; 2) » (C2) : « Il manque l'addition. Un produit scalaire est un nombre, pas un vecteur. » Indice : « Ajoute les trois produits. »
- ✗ « 8 » (C1) : « Le deuxième produit est négatif : (−1) × 4. » Indice : « Vérifie le signe du deuxième produit. »

**4. `droit`, P, geste de l'élève après la réponse**
- Scène : `coupe` : $\vec u$ fixe ; $\vec v$ à 40° ; sous la figure, le nombre $\vec u \cdot \vec v$, positif.
- Texte : « Ici, l'angle est de 40° et le produit scalaire est positif. » « On ouvre l'angle : le nombre diminue. » « À quel angle vaut-il 0 ? »
- « À 0° » (C3) : « Là, les vecteurs ont la même direction : le nombre est le plus grand possible. »
- « À 90° » (`vrai`) : « Oui : positif avant l'angle droit, négatif après. »
- « À 180° » (C3) : « Là, le nombre est le plus négatif possible. »
- Après : l'élève tourne $\vec v$ et cherche le zéro. « $\vec u \cdot \vec v = 0$ : vecteurs **orthogonaux**. »

**5. `mat`, P** · scène `mat`
- Scène : le sol en perspective, un mât planté droit en A ; une droite du sol passe par A.
- Texte : « Un mât est planté droit dans le sol, au point A. » « On trace des droites sur le sol, toutes par A. » « Avec lesquelles le mât fait-il un angle droit ? »
- « Avec une seule » : « Un mât penché en a encore une. S'il est droit, il en a davantage. »
- « Avec deux, comme les axes » : « Deux suffisent pour savoir qu'il est droit. Mais toutes les autres conviennent aussi. »
- « Avec toutes » (`vrai`) : « Oui : quelle que soit la direction dans le sol. »
- Après : la droite tourne dans le sol, l'équerre reste. « Le mât porte un **vecteur normal** au plan, noté $\vec n$. »

**6. `dedans`, Q**
- Scène : `mat` : A(1 ; 0 ; 2), $\vec n$(1 ; −2 ; 2) ; M(3 ; 2 ; 3), sa position non dessinée. Le sol est penché dans le repère : la figure est vue le long du sol.
- Texte : « Le plan passe par A et a pour vecteur normal $\vec n$. » « On donne M : $\overrightarrow{AM}$(2 ; 2 ; 1). » « Que vaut $\overrightarrow{AM} \cdot \vec n$, et où est M ? »
- ✓ « 0 : M est dans le plan » : « Oui : 2 − 4 + 2 = 0. $\overrightarrow{AM}$ est couché dans le plan. »
- ✗ « 8 : M est hors du plan » (C1) : « Reprends le signe du deuxième produit. » Indice : « 2 × (−2) fait combien ? »
- ✗ « 0 : M est sur le mât » (C3) : « Sur le mât, $\overrightarrow{AM}$ serait colinéaire à $\vec n$. Un produit nul dit l'angle droit. » Indice : « Quel angle le mât fait-il avec le sol ? »
- Après : « M est dans le plan quand $\overrightarrow{AM} \cdot \vec n = 0$. »

**7. `equation`, D, l'élève choisit la ligne**
- Scène : `table` : A(1 ; 0 ; 2), $\vec n$(1 ; −2 ; 2), M(x ; y ; z).
- Texte : « Même règle, avec un point quelconque M. » « On écrit que $\overrightarrow{AM} \cdot \vec n$ est nul. » « Quelle ligne ? »
- ✓ « (x − 1) − 2y + 2(z − 2) = 0 » : « Oui. On développe : x − 2y + 2z − 5 = 0. »
- ✗ « (x − 1) + 2(z − 2) = 0 » (C3) : « Tu as échangé le point et le vecteur normal. » Indice : « Quels nombres multiplient les coordonnées de $\overrightarrow{AM}$ ? »
- ✗ « (x + 1) − 2y + 2(z + 2) = 0 » (C1) : « $\overrightarrow{AM}$, c'est M moins A. » Indice : « Remplace x, y, z par ceux de A : trouves-tu 0 ? »
- Après : « C'est une **équation cartésienne** du plan. Contrôle avec A : 1 − 0 + 4 − 5 = 0. »

**8. `lire-normal`, Q**
- Scène : l'équation seule.
- Texte : « Dans l'équation d'un plan, les nombres devant x, y, z sont les coordonnées d'un vecteur normal. » « Le plan : 3x − z + 4 = 0. » « Quel vecteur lui est normal ? »
- ✓ « (3 ; 0 ; −1) » : « Oui : il n'y a pas de y, donc 0 au milieu. »
- ✗ « (3 ; −1 ; 4) » : « 4 n'est devant aucune lettre. » Indice : « Quel nombre est devant y ? »
- ✗ « (3 ; −1 ; 0) » : « −1 est devant z, pas devant y. » Indice : « Écris 3x + …y + …z. »

**9. `deux-plans`, Q**
- Scène : `mat` : un sol et son mât ; un mur et sa flèche normale, équations dessous : x + 2y + z = 0 et x − z + 3 = 0.
- Texte : « Un sol et un mur sont deux plans perpendiculaires. » « Voici les équations de deux autres plans. » « Quel calcul dit s'ils sont perpendiculaires ? »
- ✓ « (1 ; 2 ; 1) · (1 ; 0 ; −1) » : « Oui : 1 + 0 − 1 = 0. Les deux normales sont à angle droit, les plans aussi. »
- ✗ « (1 ; 2 ; 1) · (1 ; −1 ; 3) » (C3) : « Le second vecteur normal est mal lu : pas de y, et 3 n'est devant rien. » Indice : « Relis les nombres devant x, y, z. »
- ✗ « (1 ; 2 ; 1) = k × (1 ; 0 ; −1) » (C3) : « Des normales colinéaires, ce sont des plans parallèles. » Indice : « Deux murs face à face : leurs normales ? »
- Après : « Deux plans sont perpendiculaires quand leurs normales sont orthogonales. »

**10. `avancer`, Q**
- Scène : `mat` : le plan x − 2y + 2z − 5 = 0 et $\vec n$(1 ; −2 ; 2) ; un point C(5 ; −3 ; 6) hors du plan ; la flèche $\vec n$ posée en C.
- Texte : « Depuis C(5 ; −3 ; 6), on se déplace le long de $\vec n$. » « Avec t = 1, on ajoute une fois $\vec n$ : on arrive en (6 ; −5 ; 8). » « Où est-on avec t = −1 ? »
- ✓ « (4 ; −1 ; 4) » : « Oui : on retire une fois $\vec n$. On part dans l'autre sens. »
- ✗ « (−5 ; 3 ; −6) » (C4) : « Tu as multiplié C par −1. C'est $\vec n$ que l'on multiplie par t. » Indice : « On part toujours de C. »
- ✗ « (4 ; −5 ; 4) » (C1) : « −3 moins (−2) fait −1. » Indice : « Refais la deuxième coordonnée. »
- Après : l'élève glisse t : le point court sur une droite.

### Partie 3. Du point au plan

**11. `droite`, Q**
- Scène : `mat` : le plan, C, $\vec n$(1 ; −2 ; 2), et $\overrightarrow{AM}$(2 ; 2 ; 1) couché dans le plan.
- Texte : « On veut la droite qui passe par C(5 ; −3 ; 6), perpendiculaire au plan. » « Quelle représentation la décrit ? »
- ✓ « x = 5 + t ; y = −3 − 2t ; z = 6 + 2t » : « Oui : on part de C, on ajoute t fois $\vec n$. »
- ✗ « x = 1 + 5t ; y = −2 − 3t ; z = 2 + 6t » (C4) : « Le point et la direction sont échangés. » Indice : « Où es-tu quand t = 0 ? »
- ✗ « x = 5 + 2t ; y = −3 + 2t ; z = 6 + t » (C3) : « Cette direction est couchée dans le plan : la droite lui serait parallèle. » Indice : « Quel vecteur est perpendiculaire au plan ? »
- Après : les trois lignes sous une accolade, avec « (t ∈ ℝ) », comme dans les sujets. « La normale du **plan** est la direction de la **droite** qui lui est perpendiculaire. »

**12. `un-seul-t`, Q**
- Scène : `table` : la représentation ; le point E(6 ; −5 ; 10).
- Texte : « E(6 ; −5 ; 10) est-il sur cette droite ? » « x = 6 donne t = 1. »
- ✓ « Non : t = 1 donne z = 8 » : « Oui, il n'y est pas : un seul t doit donner les trois coordonnées. »
- ✗ « Oui : x et y donnent t = 1 » (C5) : « Deux sur trois ne suffisent pas. » Indice : « Calcule z pour t = 1. »
- ✗ « Non : y donne t = −1 » (C1) : « −3 − 2t = −5 donne t = 1 : y est d'accord avec x. » Indice : « Résous −3 − 2t = −5. »

**13. `pied`, D, l'élève choisit la ligne**
- Scène : la droite et le plan x − 2y + 2z − 5 = 0.
- Texte : « La droite perce le plan en un point H. » « En H, les coordonnées vérifient les deux à la fois. » « Quelle ligne écris-tu ? »
- ✓ « (5 + t) − 2(−3 − 2t) + 2(6 + 2t) − 5 = 0 » : « Oui : 18 + 9t = 0, donc t = −2 et H(3 ; 1 ; 2). »
- ✗ « (5 + t) − 2(−3 − 2t) + 2(6 + 2t) = 0 » : « Le − 5 de l'équation a disparu. » Indice : « Recopie toute l'équation du plan. »
- ✗ « (5 + t) + (−3 − 2t) + (6 + 2t) = 0 » : « Tu as ajouté les coordonnées. Il faut l'équation du plan. » Indice : « Quels nombres sont devant x, y, z ? »
- Après : « t est négatif : de C au plan, on va dans le sens contraire de $\vec n$. Contrôle : 3 − 2 + 4 − 5 = 0. »

**14. `plus-court`, P**
- Scène : `mat` : C, le plan, A dans le plan ; H, dessiné à `pied`, est de nouveau caché.
- Texte : « A est un point du plan. C n'y est pas. » « On mesure CA. » « Que dire de la distance de C au plan ? »
- « Elle vaut CA, puisque A est dans le plan » (C6) : « A est un point parmi une infinité. Un autre est plus proche de C. »
- « Elle est plus petite que CA » (`vrai`) : « Oui : on garde le chemin le plus court. Il va en H, le pied de la perpendiculaire. »
- « Elle change selon le point A choisi » (C6) : « CA change avec A. La distance au plan, elle, est celle du point le plus proche : il n'y en a qu'un. »
- Après : H et le triangle rectangle CHA. « De C à H : deux fois $\vec n$, de longueur ‖$\vec n$‖ = √(1 + 4 + 4) = 3. Donc CH = 6. » (‖$\vec n$‖ : « la longueur de $\vec n$, sa **norme** »)

**15. `distance`, D, l'élève choisit la ligne**
- Scène : `table` : « 18 + 9t = 0 » ; « 18 : l'équation du plan où l'on a mis C » ; « 9 = 1² + (−2)² + 2² = ‖$\vec n$‖² ».
- Texte : « On veut un raccourci, sans chercher H. » « De 18 + 9t = 0, on tire |t| = 18/‖$\vec n$‖². » « Et CH, c'est |t| fois ‖$\vec n$‖. Quelle ligne donne CH ? »
- ✓ « 18 / ‖$\vec n$‖ » : « Oui : une norme se simplifie. 18/3 = 6, comme CH. »
- ✗ « 18 / ‖$\vec n$‖² » (C7) : « C'est |t|, le nombre de pas : 2. Un pas mesure ‖$\vec n$‖. » Indice : « Multiplie |t| par ‖$\vec n$‖. »
- ✗ « 18 × ‖$\vec n$‖ » (C7) : « Cela donne 54, et CH vaut 6. » Indice : « Multiplie |t| par ‖$\vec n$‖. »
- Après : « $d(M,(P)) = \dfrac{|ax_M + by_M + cz_M + d|}{\sqrt{a^2+b^2+c^2}}$ : M dans l'équation, puis la norme de $\vec n$. »

**16. `signe`, Q**
- Scène : le plan x − 2y + 2z − 5 = 0 ; E(1 ; 0 ; −1), de l'autre côté.
- Texte : « E(1 ; 0 ; −1) : l'équation donne 1 − 0 − 2 − 5 = −6. » « Quelle est la distance de E au plan ? »
- ✓ « 2 » : « Oui : |−6|/3. Le signe dit seulement de quel côté est E. »
- ✗ « −2 » (C7) : « Une distance n'est jamais négative : d'où la valeur absolue. » Indice : « Que vaut |−6| ? »
- ✗ « 6 » (C7) : « Il reste à diviser par ‖$\vec n$‖ = 3. » Indice : « Quelle est la norme de $\vec n$ ? »

### Partie 4. La sphère

**17. `sphere`, Q**
- Scène : un rayon de longueur 3 tourne autour de Ω et balaie la sphère (`vol`) ; Ω(1 ; −2 ; 0), « ΩM = 3 ».
- Texte : « Tous les points à la même distance d'un centre : une **sphère**. » « Ici, le centre est Ω(1 ; −2 ; 0) et ΩM = 3. » « Quelle est son équation ? »
- ✓ « (x − 1)² + (y + 2)² + z² = 9 » : « Oui : les coordonnées de M moins celles de Ω, et R². »
- ✗ « (x − 1)² + (y + 2)² + z² = 3 » (C8) : « À gauche, c'est ΩM². À droite, il faut R². » Indice : « 3 au carré ? »
- ✗ « (x + 1)² + (y − 2)² + z² = 9 » (C8) : « Son centre serait (−1 ; 2 ; 0). » Indice : « Remplace par Ω : trouves-tu 0 à gauche ? »

**18. `rappel`, Q, « Vérifie »**
- Scène : `table` : (P) : x + 2y + 2z − 1 = 0 ; Ω(3 ; 2 ; 0).
- Texte : « Pause. Sans regarder en arrière. » « (P) : x + 2y + 2z − 1 = 0, et Ω(3 ; 2 ; 0). » « Quelle est la distance de Ω à (P) ? »
- ✓ « 2 » : « Oui : |3 + 4 + 0 − 1| = 6, et √(1 + 4 + 4) = 3. »
- ✗ « 6 » (C7) : « Il reste à diviser par ‖$\vec n$‖. » Indice : « Quelle est la longueur de (1 ; 2 ; 2) ? »
- ✗ « 6/5 » (C7) : « Tu as divisé par 1 + 2 + 2. » Indice : « Quelle est la longueur de (1 ; 2 ; 2) ? »

**19. `carre`, Q**
- Scène : « x² + y² + z² − 4x + 2y − 6z + 5 = 0 » ; « x² − 4x » entouré.
- Texte : « Le sujet donne souvent la sphère développée. » « On regroupe les x : x² − 4x. » « C'est le début de quel carré ? »
- ✓ « (x − 2)² » : « Oui : (x − 2)² = x² − 4x + 4. On prend la moitié de 4. »
- ✗ « (x − 4)² » (C8) : « Il donne x² − 8x + 16. » Indice : « Développe : quel nombre trouves-tu devant x ? »
- ✗ « (x + 2)² » (C8) : « Il donne x² + 4x + 4. » Indice : « Développe : quel nombre trouves-tu devant x ? »

**20. `developpee`, Q**
- Scène : la même équation ; « x² − 4x = (x − 2)² − 4 » écrit dessous.
- Texte : « Fais de même avec y² + 2y et z² − 6z. » « Quel est le centre de la sphère ? »
- ✓ « (2 ; −1 ; 3) » : « Oui : (x − 2)², (y + 1)², (z − 3)². »
- ✗ « (−4 ; 2 ; −6) » (C8) : « Ce sont les nombres devant x, y, z. Prends-en la moitié, signe opposé. » Indice : « Pour quel x le carré (x − 2)² est-il nul ? »
- ✗ « (−2 ; 1 ; −3) » (C8) : « La moitié, oui. Mais (x − 2)² est nul pour x = 2. » Indice : « Pour quel x le carré (x − 2)² est-il nul ? »

**21. `rayon`, D, l'élève choisit la ligne**
- Scène : (x − 2)² − 4 + (y + 1)² − 1 + (z − 3)² − 9 + 5 = 0.
- Texte : « Chaque carré complété ajoute un nombre : on le retire aussitôt. » « Il reste à tout passer à droite. » « Quelle ligne donne R² ? »
- ✓ « R² = 4 + 1 + 9 − 5 » : « Oui : R² = 9, donc R = 3. »
- ✗ « R² = 4 + 1 + 9 + 5 » (C8) : « Le 5 est à gauche : il change de signe en passant à droite. » Indice : « … + 5 = 0 devient … = −5. »
- ✗ « R² = 5 » (C8) : « Le nombre seul n'est pas R² : les trois carrés complétés comptent. » Indice : « Que faire de −4, −1 et −9 ? »

**22. `vide`, Q**
- Scène : « x² + y² + z² − 2x + 4 = 0 », puis « (x − 1)² + y² + z² = −3 ».
- Texte : « Une autre équation, même travail. » « On arrive à (x − 1)² + y² + z² = −3. » « Quels points conviennent ? »
- ✓ « Aucun point » : « Oui : une somme de carrés n'est jamais négative. »
- ✗ « Une sphère de rayon √3 » (C8) : « R² = −3 est impossible : le signe compte. » Indice : « Une somme de carrés peut-elle valoir −3 ? »
- ✗ « Un seul point, (1 ; 0 ; 0) » : « En ce point, la somme vaut 0, pas −3. » Indice : « Remplace x par 1. »
- Après : la sphère de carré de rayon 4, puis 1, puis 0, rétrécit jusqu'à un point et disparaît. « Avec 0 à droite : un seul point. Avec un nombre positif : une sphère. »

**23. `angle-droit`, P**
- Scène : `coupe` : un segment [AB] ; un point M d'où l'on voit [AB] à angle droit.
- Texte : « A et B sont fixes. » « On cherche les points M de l'espace tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$. » « Que forment-ils ? »
- « Le plan perpendiculaire à [AB] en son milieu » (C9) : « C'est l'ensemble MA = MB : égales distances, pas angle droit. »
- « La sphère de diamètre [AB] » (`vrai`) : « Oui : dans un plan, un cercle ; on le fait tourner autour de (AB). »
- « La sphère de centre A qui passe par B » (C9) : « Pour ces points, MA = AB. L'angle en M n'est pas droit. »
- Après : le cercle, puis la sphère. « Centre : le milieu de [AB]. Rayon : AB/2. »

### Partie 5. Un plan, une sphère

**24. `tranche`, P** · figure-clé, geste de l'élève après la réponse
- Scène : la sphère de rayon 5 ; le plan passe par le centre ; ΩH = 0.
- Texte : « Au centre, le rayon de la tranche est 5. Au bord, il est nul. » « On s'arrête à mi-chemin : 2,5 cm du centre. » « Quel est le rayon de la tranche ? »
- « 2,5 cm, la moitié » (C10) : « Le rayon ne baisse pas régulièrement. Glisse le plan et regarde. »
- « Plus de 2,5 cm » (`vrai`) : « Oui, environ 4,3 cm : il baisse peu près du centre, et vite près du bord. »
- « Moins de 2,5 cm » (C10) : « Près du centre, la tranche est encore presque aussi large que l'orange. »
- Après : le curseur se libère ; l'élève glisse le plan de 0 à 6,5. « Le mât est couché : c'est l'axe. »

**25. `coupe`, D, l'élève choisit la ligne** · figure-clé, retour à l'énigme
- Scène : ΩH = 3 ; le triangle ΩHM ; ΩM = 5 ; r sans nombre ; le choix fait à `orange` est rappelé.
- Texte : « Retour à l'orange. Ω est le centre, H le point du plan le plus proche, M un point du bord. » « (ΩH) est perpendiculaire au plan, donc à (HM). » « Quelle ligne donne r = HM ? »
- ✓ « r² = 5² − 3² » : « Oui : ΩM = 5 est l'hypoténuse. r² = 16, r = 4 cm. »
- ✗ « r = 5 − 3 » (C10) : « 2, c'est ce qui dépasse du plan, le long de l'axe. » Indice : « Pythagore relie-t-il les longueurs, ou leurs carrés ? »
- ✗ « r² = 5² + 3² » (C10) : « r serait plus grand que le rayon de l'orange. » Indice : « Quel côté est l'hypoténuse ? »
- Après : « $r = \sqrt{R^2 - \Omega H^2}$ »

**26. `trois-cas`, Q**
- Scène : `table` : « ΩH < R », « ΩH = R », « ΩH > R », sans suite.
- Texte : « Une sphère de rayon 3. Un plan est à la distance 3 de son centre. » « Combien de points communs ? »
- ✓ « Un seul » : « Oui : r = 0. Le plan est **tangent** à la sphère, au point H. »
- ✗ « Aucun » (C10) : « H est à 3 du centre : il est sur la sphère. » Indice : « H est-il sur la sphère ? »
- ✗ « Une infinité » (C10) : « Il faudrait un cercle. Son rayon serait √(9 − 9). » Indice : « Calcule R² − ΩH². »
- Après : le tableau se remplit : cercle, un point, rien.

**27. `centre`, Q**
- Scène : `tranche`, sans disque ni triangle : la sphère, le plan, Ω et A, un point du plan donné par l'énoncé.
- Texte : « Le plan coupe la sphère suivant un cercle. » « Où est le **centre de ce cercle** ? »
- ✓ « Au pied de la perpendiculaire issue de Ω » : « Oui, en H : tous les points du cercle sont à la même distance de H. »
- ✗ « En Ω, le centre de la sphère » (C11) : « Ω n'est pas dans le plan, sauf si le plan passe par lui. » Indice : « Le centre d'un cercle est dans son plan. »
- ✗ « En A, le point du plan que l'on connaît » (C11) : « A sert à écrire l'équation. Rien ne le place au milieu. » Indice : « Quel point du plan est le plus proche de Ω ? »

**28. `perce`, Q**
- Scène : deux équations seules : (S) : x² + y² + z² = 9 ; la droite : x = t, y = 1, z = 2.
- Texte : « Une droite et une sphère. » « On remplace x, y, z dans l'équation de la sphère. » « Combien de points communs ? »
- ✓ « Deux » : « Oui : t² + 1 + 4 = 9, donc t = 2 ou t = −2. »
- ✗ « Un seul » (C5) : « t = 2 convient. t = −2 aussi. » Indice : « Quels nombres ont le carré que tu trouves ? »
- ✗ « Aucun » : « t² + 1 + 4 = 9 a des solutions. » Indice : « Écris l'équation en t, puis isole t². »
- Après : la figure en coupe : (2 ; 1 ; 2) et (−2 ; 1 ; 2). « Avec x = t, y = 3, z = 0 : t² = 0, un seul point, la droite est **tangente**. Aucune solution : elle passe à côté. »

### Partie 6. Au bac : à toi

**29. `bac-geste`, Q** · tag « Sciences expérimentales, 2024 normale »
- Scène : l'énoncé, mot pour mot : « on considère les deux points $A(-1,0,-1)$ et $B(1,2,-1)$, le plan $(P)$ passant par $A$ et de vecteur normal $\vec{n}(2,-2,1)$ et la sphère $(S)$ de centre $\Omega(2,-1,0)$ et de rayon $5$ »
- Texte : « Cet exercice vaut 3 points. Le sujet écrit les coordonnées avec des virgules. » « Il demande de montrer « que le plan $(P)$ coupe la sphère $(S)$ suivant un cercle $(\Gamma)$ de rayon à déterminer ». » « Quel calcul mène au rayon ? »
- ✓ « La distance de Ω à (P) » : « Oui : on la compare à 5, puis Pythagore donne le rayon. Le sujet guide : c'est sa question 3 a). »
- ✗ « La distance de Ω à A » (C6) : « A est un point du plan, pas le plus proche. » Indice : « Dans le triangle rectangle, quelles longueurs faut-il ? »
- ✗ « La distance de A à B » : « AB ne dit rien de la position du plan. » Indice : « Dans le triangle rectangle, quelles longueurs faut-il ? »

**30. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · questions 1, 2, 3 (1,5)
- Scène : la copie s'écrit ; à droite, la raison ; la ligne de la distance est vide. Les lignes qui la suivent (« 3 < 5 », « √(25 − 9) ») donneraient la réponse : elles ne s'écrivent qu'après.
- Texte : « Suis la copie. » « Avant chaque ligne, dis-toi d'où elle vient. » « Quelle ligne donne d(Ω,(P)) ? »
- Lignes : « 2(x + 1) − 2y + (z + 1) = 0, soit 2x − 2y + z + 3 = 0 » ; « (x − 2)² + (y + 1)² + z² = 25 » ; **la ligne à choisir** ; « 3 < 5, donc (P) coupe (S) suivant un cercle (Γ) » (la comparaison se dit) ; « r = √(25 − 9) = 4 ».
- ✓ « |4 + 2 + 0 + 3| / √(4 + 4 + 1) » : « Oui : 9/3 = 3. »
- ✗ « |4 − 2 + 0 + 3| / √(4 + 4 + 1) » (C1) : « −2 × (−1) fait +2. » Indice : « Remplace y par −1, avec sa parenthèse. »
- ✗ « |4 + 2 + 0| / √(4 + 4 + 1) » (C7) : « Le + 3 de l'équation a disparu. » Indice : « Recopie toute l'équation du plan. »

**31. `bac-droite`, Q** · question 4 a) (0,5)
- Scène : Ω(2 ; −1 ; 0), $\vec n$(2 ; −2 ; 1), A(−1 ; 0 ; −1).
- Texte : « « Déterminer une représentation paramétrique de la droite $(\Delta)$ passant par $\Omega$ et perpendiculaire au plan $(P)$ » » « Laquelle convient ? »
- ✓ « x = 2 + 2t ; y = −1 − 2t ; z = t » : « Oui : départ Ω, direction $\vec n$. »
- ✗ « x = −1 + 2t ; y = −2t ; z = −1 + t » (C4) : « La direction est bonne, mais elle part de A. » Indice : « Par quel point passe (Δ) ? »
- ✗ « x = 2 + 2t ; y = −2 − t ; z = 1 » (C4) : « Point et direction sont échangés. » Indice : « Où es-tu quand t = 0 ? »

**32. `bac-h`, Q** · question 4 b) (0,5)
- Scène : `tranche` : (Δ) en axe ; H non dessiné ; x = 2 + 2t ; y = −1 − 2t ; z = t.
- Texte : « « Montrer que le point $H(0,1,-1)$ est le centre du cercle $(\Gamma)$ » » « Le centre est le point commun à (Δ) et à (P). » « Pour quel t la droite (Δ) passe-t-elle par H ? »
- ✓ « t = −1 » : « Oui : x = 0, y = 1, z = −1. Et 0 − 2 − 1 + 3 = 0 : H est aussi dans (P). »
- ✗ « t = 1 » (C1) : « Avec t = 1, on trouve (4 ; −3 ; 1). » Indice : « Sers-toi de z = t. »
- ✗ « Aucun t ne convient » (C5) : « Un même t donne bien les trois coordonnées. » Indice : « Sers-toi de z = t, puis vérifie x et y. »

**33. `bac-mediatrice`, Q** · question 4 c) (0,5)
- Scène : `coupe` : la vue dans le plan qui contient (AB) et (Δ) ; A et B seuls.
- Texte : « « Montrer que la droite $(\Delta)$ est une médiatrice du segment $[AB]$ » » « A(−1 ; 0 ; −1), B(1 ; 2 ; −1). » « Quelles sont les deux choses à montrer ? »
- ✓ « (Δ) est orthogonale à (AB) et passe par son milieu » : « Oui : $\overrightarrow{AB} \cdot \vec n$ = 4 − 4 + 0 = 0, et le milieu est H(0 ; 1 ; −1). »
- ✗ « (Δ) est orthogonale à (AB) et passe par Ω » : « Rien ne dit alors qu'elle coupe [AB] en son milieu. » Indice : « Où une médiatrice coupe-t-elle le segment ? »
- ✗ « (Δ) passe par Ω et par le milieu de [AB] » : « Il manque l'angle droit. » Indice : « Quel angle une médiatrice fait-elle avec le segment ? »

**34. `seul-h`, Q** · tag « Sciences expérimentales, 2018 rattrapage » · question 3 b) (0,5)
- Scène : l'énoncé, mot pour mot : « on considère la sphère $(S)$ de centre $\Omega(2,1,2)$ et de rayon $3$ et le plan $(P)$ passant par le point $A(-1,0,3)$ et dont $\vec u(4,0,-3)$ est un vecteur normal . » ; (P) : 4x − 3z + 13 = 0 ; (Δ) : x = 2 + 4t ; y = 1 ; z = 2 − 3t.
- Texte : « À toi, maintenant. » « « Déterminer les coordonnées de $H$ point d'intersection de la droite $(\Delta)$ et du plan $(P)$ » » « Que trouves-tu ? »
- ✓ « (−2/5 ; 1 ; 19/5) » : « Oui : 15 + 25t = 0, donc t = −3/5. »
- ✗ « (22/5 ; 1 ; 1/5) » (C1) : « C'est t = 3/5. » Indice : « Remplace x et z dans l'équation du plan, puis surveille le signe de t. »
- ✗ « (−2/5 ; 0 ; 19/5) » : « y ne dépend pas de t : il vaut 1. » Indice : « Relis la ligne de y. »

**35. `seul-tangent`, Q** · question 4 a) (0,25)
- Scène : `table` : Ω(2 ; 1 ; 2) ; (P) : 4x − 3z + 13 = 0.
- Texte : « « Calculer $d(\Omega,(P))$ » » « Que trouves-tu ? »
- ✓ « 3 » : « Oui : |8 − 6 + 13|/√(16 + 9) = 15/5. »
- ✗ « 15 » (C7) : « Il reste à diviser par la norme de (4 ; 0 ; −3). » Indice : « Quelle est la norme de (4 ; 0 ; −3) ? »
- ✗ « 15/7 » (C7) : « Tu as divisé par 4 + 3. » Indice : « Quelle est la norme de (4 ; 0 ; −3) ? »

**36. `seul-contact`, Q** · question 4 b) (0,75)
- Scène : `tranche`, sans plan : la sphère de rayon 3 ; d(Ω,(P)) = 3 ; H(−2/5 ; 1 ; 19/5) ; A(−1 ; 0 ; 3).
- Texte : « « Montrer que le plan $(P)$ est tangent à la sphère $(S)$ en un point que l' on déterminera . » » « 3 = R : le plan est tangent. En quel point ? »
- ✓ « En H » : « Oui : le point de contact est le pied de la perpendiculaire issue de Ω. »
- ✗ « En A » (C11) : « A est dans (P), mais ΩA = √11, plus que 3. » Indice : « Quel point du plan est à la distance 3 de Ω ? »
- ✗ « En Ω » (C11) : « Ω est le centre : il n'est ni sur la sphère, ni dans le plan. » Indice : « Quel point du plan est à la distance 3 de Ω ? »

**37. `seul-deux`, Q** · tag « Sciences expérimentales, 2022 rattrapage » · question 3 c) (0,5)
- Scène : « $d(\Omega,(P_a))=|3a-6|$ » ; R = 3.
- Texte : « « Déterminer les deux valeurs de $a$ pour lesquelles le plan $(P_a)$ est tangent à la sphère $(S)$. » » « Que trouves-tu ? »
- ✓ « a = 1 et a = 3 » : « Oui : 3a − 6 = 3 ou 3a − 6 = −3. Un plan de chaque côté. »
- ✗ « a = 2 et a = 3 » (C7) : « a = 2 donne d = 0 : le plan passe par le centre. » Indice : « |3a − 6| doit valoir R. »
- ✗ « a = −3 et a = 3 » (C7) : « Pour a = −3, d vaut 15. » Indice : « Quels nombres ont pour valeur absolue 3 ? »

**38. `seul-centre`, Q** · tag « Sciences expérimentales, 2024 rattrapage » · question 3 c) (0,25)
- Scène : Ω(−1 ; 1 ; −2), A(1 ; 1 ; 0) ; « Soit $(Q_m)$ un plan d'équation $x+y+mz-2=0$, où $m$ est un nombre réel. » ; A est dans tous les (Q_m).
- Texte : « « Existe-t-il un plan $(Q_m)$ qui coupe la sphère $(S)$ suivant un cercle de centre $A$ ? Justifier. » » « $\overrightarrow{\Omega A}$(2 ; 0 ; 2). » « Que réponds-tu ? »
- ✓ « Non : aucune normale n'est colinéaire à $\overrightarrow{\Omega A}$ » : « Oui : si A est le centre, (ΩA) est perpendiculaire au plan. Or (1 ; 1 ; m) et (2 ; 0 ; 2) ne sont jamais colinéaires : y vaut 1, puis 0. » (m = −1 les rend orthogonaux, pas colinéaires)
- ✗ « Oui, tous, puisque A est dans chaque plan $(Q_m)$ » (C11) : « Être dans le plan ne suffit pas pour être le centre. » Indice : « Quelle droite relie Ω au centre du cercle ? »
- ✗ « Non : A n'est pas un point de la sphère » (C11) : « C'est vrai, ΩA = 2√2 < 3, mais le centre d'un cercle n'est jamais sur la sphère. » Indice : « La normale du plan et (ΩA) : quelle position ? »

**39. `seul-deux-plans`, Q** · tag « Sciences expérimentales, 2023 rattrapage » · question 3 b) (0,5)
- Scène : `table` : (ABC) : x + 2y + 2z − 8 = 0 ; (Q) : 2x + 2y − z + 9 = 0 ; B(−2 ; 0 ; 5) ; C(4 ; −5 ; 7).
- Texte : « « Montrer que les plans $(Q)$ et $(ABC)$ se coupent suivant la droite $(BC)$ » » « Les deux normales ne sont pas colinéaires : les plans se coupent suivant une droite. » « Que faut-il encore vérifier ? »
- ✓ « B et C sont dans (Q) » : « Oui : −4 + 0 − 5 + 9 = 0, et 8 − 10 − 7 + 9 = 0. Deux points communs, donc toute la droite (BC). »
- ✗ « B est dans (Q) » : « Un point commun ne fixe pas la droite. » Indice : « Combien de points faut-il pour fixer une droite ? »
- ✗ « (Q) et (ABC) sont perpendiculaires » (C3) : « Ils ne le sont pas : 2 + 4 − 2 = 4. Et cela ne donnerait pas (BC). » Indice : « Combien de points faut-il pour fixer une droite ? »

### Partie 7. Bilan

**40. `fin`**
- Retour à l'orange : 5, 3, 4.
- Quatre lignes : « Le plan : un point et une normale. » · « La distance : l'équation, puis la longueur de la normale. » · « La sphère : centre, puis R². » · « Couper : ΩH contre R, r² = R² − ΩH², centre en H. »
- Puis « piège → exercice » (§5) et la suite : « Et si on ne te donne que trois points ? » (leçon 2).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Signe perdu, racine oubliée (`signe-arithmetique`, `oubli-racine`) | `scalaire` | `savoir`, `dedans`, `equation`, `avancer`, `bac-copie`, `bac-h`, `seul-h` | G1, G2 |
| C2 | Le produit scalaire est un vecteur (`scalaire-vectoriel-confondus`) | `scalaire` | | G1 |
| C3 | Normal et directeur confondus ; colinéaire pour orthogonal (`normal-vs-directeur`) | `dedans` | `droit`, `equation`, `deux-plans`, `droite`, `seul-centre`, `seul-deux-plans` | G2 |
| C4 | Point et direction échangés (`directeur-vs-point`) | `droite` | `avancer`, `bac-droite` | G3 |
| C5 | Un t par coordonnée ; une solution perdue (`appartenance-t-non-simultane`) | `un-seul-t` | `perce`, `bac-h` | G3, G6 |
| C6 | La distance au plan est la distance au point donné | `plus-court` | `bac-geste` | G5 |
| C7 | Formule de la distance mal formée (`distance-oubli-division`, `distance-denominateur-somme`, `oubli-valeur-absolue`) | `distance` | `signe`, `rappel`, `bac-copie`, `seul-tangent`, `seul-deux` | G5 |
| C8 | Centre et rayon mal lus (`sphere-centre-rayon-mal-lu`, `sphere-rayon-constante-oubliee`) | `developpee` | `sphere`, `carre`, `rayon`, `vide` | G4 |
| C9 | Angle droit en M et égales distances confondus | `angle-droit` | | G4 |
| C10 | Le cercle a le rayon de la sphère, ou R − d (`rayon-cercle-confondu-R`, `intersection-sphere-plan-erreur`) | `coupe` | `tranche`, `trois-cas` | G5 |
| C11 | Le centre du cercle est Ω, ou le point donné (`centre-cercle-confondu-omega`) | `centre` | `seul-contact`, `seul-centre` | G5, G7 |

## 6. Au bac

- **Commenté** : 2024 N, exercice 2, entier (3 points) : cercle. Il n'a pas de produit vectoriel.
- **Mené par l'élève** : 2018 R, exercice 1, questions 3 b) et 4 (1,5 point) : tangence. Les questions 1, 2 et 3 a), qui donnent leur résultat, reviennent dans G2 à G4.
- **Trois questions seules** : 2022 R (exercice 2), 3 c) ; 2024 R (exercice 1), 3 c) ; 2023 R (exercice 2), 3 b).
- Deux fins possibles : un cercle (2016 N, 2017 R, 2018 N, 2019 N, 2019 R, 2023 N, 2024 N, 2024 R, 2025 N) ou un point de contact (2016 R, 2017 N, 2018 R, 2022 N, 2022 R, 2023 N, 2023 R). 2023 N demande les deux. 2025 R, dont l'énoncé retapé n'est pas confirmé sur un scan, n'est pas classée.
- **Rédaction** : dire la comparaison (« d < R, donc »), puis le résultat. Aucun barème détaillé lu ne chiffre cette phrase : la leçon n'annonce donc aucun point pour elle.

## 7. Exercices générés (`exercices/plans-spheres.js`, tous `filieres: ['PC','SVT']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `orthogonaux` | 1 | 2.1.1 à 2.1.3 | Deux vecteurs entiers : produit scalaire, orthogonaux ? une coordonnée inconnue à trouver | C1, C2 |
| G2 `plan` | 1 | 2.2.1 | Point et normale : équation ; un point donné est-il dedans ? normale d'une équation à terme manquant | C1, C3 |
| G3 `droite-et-plan` | 2 | 2.2.2 | Représentation paramétrique, puis H (t entier ou demi-entier) | C4, C5 |
| G4 `sphere` | 2 | 2.2.3 à 2.2.5 | Équation développée : centre et rayon, un point ou vide ; sphère de diamètre [AB] | C8, C9 |
| G5 `plan-et-sphere` | 2 | 2.2.6 | d, position, r, centre du cercle ou point de contact | C6, C7, C10, C11 |
| G6 `droite-et-sphere` | 2 | 2.2.6 | Substitution : deux points, un, aucun | C5 |
| G7 `type-bac` | 3 | toutes | Forme de 2024 N ou de 2018 R, avec sa figure en coupe ; une fois sur quatre, la droite commune à deux plans, par deux points donnés (2023 R) | tous |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre (SExp 50/35/15) ; la séance tire selon ces poids.
Tirage : normales de longueur entière, à l'ordre et aux signes près : (1 ; 2 ; 2), (2 ; 3 ; 6), (4 ; 0 ; 3), (1 ; 4 ; 8) ; ou (1 ; 1 ; 0), (1 ; 1 ; 1) pour un radical. (R, d, r) parmi (5 ; 3 ; 4), (5 ; 4 ; 3), et une fois sur deux un r en radical.
Rejets : H égal au point donné A, sauf quand la question porte sur lui ; d = 0 sauf cas demandé ; deux leurres égaux ; une normale dont la somme des coordonnées égale la longueur (elle cacherait C7).

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** : AB = 3 ; x − 2y + 2z − 5 = 0, H(3 ; 1 ; 2), CH = 6, CA = √41 ; E à 2 ; √18,75 ≈ 4,33 ; `rappel` 2 ; R = 3 ; 2024 N : 3, 4, H(0 ; 1 ; −1), milieu de [AB] ; 2018 R : H(−2/5 ; 1 ; 19/5), 3, ΩA = √11 ; 2022 R : 1 et 3 ; 2023 R : D(−1 ; −3 ; 1), $\overrightarrow{\Omega D}$(−2 ; −2 ; 1), (Q) : 2x + 2y − z + 9 = 0, B et C dedans ; 2024 R : $\overrightarrow{\Omega A}$(2 ; 0 ; 2), m = −1 pour l'orthogonalité.

**Histoire** : aucune place dans les étapes. La géométrie par coordonnées (Descartes, 1637) est en fiche, `coordonnees` [V dans la bible, B5]. La mouche au plafond n'est pas sourcée : ne pas l'écrire.

**Points ouverts.**
- **Longueur** : 40 étapes, autant que les plus longs plans récents. Une coupure en deux leçons est possible après `signe` (le plan et la distance ; la sphère et la coupe). Décidé le 24 décembre 2026 : la leçon reste entière.
- 2018 R, 2022 R, 2023 R et 2024 R viennent du sas : second lecteur passé le 24 décembre 2026, scan contre texte, conformes (statut noté dans le sas).
- La scène `tranche` montre une sphère dont l'axe est horizontal : (Δ) l'est donc aussi. Le mât de `mat` est vertical. Une phrase de `tranche` le dit : « Le mât est couché : c'est l'axe. »
- Le sol de `mat` est penché dans le repère de l'énoncé ($\vec n$ n'est pas vertical). Aucun axe n'est dessiné sur cette scène, pour ne pas dire le contraire.
- Une vue que l'élève ferait tourner serait un type nouveau : décision du propriétaire (inventaire, §6). Le plan tient sans elle.
- « Orthogonal » pour une droite et un plan : le cadre et les sujets l'écrivent (« orthogonale au plan ») autant que « perpendiculaire ». On emploie les deux, une fiche les relie.

**Décidé par défaut.** Le vecteur normal vient d'un mât, avant toute équation. La distance se montre par H avant la formule.

**Fiches** : `produit-scalaire`, `vecteur-normal`, `representation-parametrique`, `distance-point-plan`, `sphere`, `plan-tangent`, `orthogonal-perpendiculaire`, `coordonnees`.

## 9. Critiques traitées (24 décembre 2026)

Deux critiques indépendantes, pédagogie et fidélité au bac ; chaque constat vérifié avant d'être suivi.
- **Suivi, bloquants** : `orange`, `perce` et `centre` montraient la réponse ; `carre` précède `developpee`, qui la donnait ; nouvelles valeurs pour les étapes 3 à 16, où l'erreur de signe et le bon calcul se distinguent ; le travail réel sur `tranche` est écrit au §3 ; « l'intersection de deux plans » n'est plus exclue (2023 R, 3 b) la demande) : `seul-deux-plans`.
- **Suivi** : la formule de la distance sort du calcul de H ; `avancer` montre t avant la représentation ; `tranche` parie sur « à mi-chemin » ; l'élève choisit une ligne de `bac-copie` et trouve t à `bac-h` ; tangence en deux pas ; « d » ne désigne plus que la constante du plan ; mots du bac (équation cartésienne, t ∈ ℝ).
- **Suivi en partie** : `constante` est retirée des étapes et reste dans G2, pour tenir la longueur.

### Seconde critique, à la construction (24 décembre 2026)

Tous les calculs refaits à la main : justes. Corrigé avant d'écrire :
- **Réponse donnée d'avance** : `scalaire` annonçait que le calcul détecte l'angle droit, puis donnait 0, soit la réponse de `droit` ; `plus-court` demandait « le plus court chemin » puis si CA l'était ; `deux-plans` donnait la règle dans son texte ; les lignes de `bac-copie` après le trou disaient 3.
- **Option seule de son camp** (oui contre deux non) : `dedans`, `deux-plans`, `un-seul-t`, `bac-h`, `seul-centre` ont des questions et des options nouvelles.
- **Forme** : `seul-deux-plans` (trois options de même longueur) ; la place de l'option vraie varie d'un pari à l'autre ; `orange` marque son option vraie et la tranche à `coupe`.
- **Dehors faute de source** : le niveau où s'enseignent les coordonnées de l'espace ; tout point de barème pour la phrase de comparaison.

### Écarts entre ce plan et la leçon écrite (24 décembre 2026)

Quand les deux diffèrent, la leçon fait foi. Les raisons viennent des contrôles et des captures :
- **Leurres** : `rayon`, 3ᵉ option « R² = 5 − 4 − 1 − 9 » ; `pied`, 3ᵉ « (5 + t) + (−3 − 2t) + (6 + 2t) − 5 = 0 » ;
  `seul-deux-plans`, 3ᵉ « (Q) ⊥ (ABC) » ; `plus-court`, « Elle est égale à CA », sans justification.
- **Questions sans oui ni non** : `un-seul-t` demande ce que donne t = 1 pour les autres lignes ; `seul-centre` demande quel
  argument répond ; `vide` propose trois ensembles de points.
- **Après la réponse** : `deux-plans` ajoute la règle des plans parallèles (normales colinéaires), utile aux exercices.
- **Exercices** : dans un tirage tangent de G7, le rayon est demandé et n'est pas donné ; les rayons de G6 varient ; un leurre du
  centre part dans le mauvais sens le long de la normale quand H est fractionnaire.
- **Relecture des exercices** : la normale (2 ; 3 ; 6) est retirée (centres en septièmes) ; une droite qui passe par l'origine est
  refusée (point et direction échangés y donnent la même droite) ; G4 demande l'ensemble « MA⃗ · MB⃗ = 0 » (2.2.5) ; (Δ) est
  définie dans l'énoncé de G7, dont la figure la nomme.
- **Relecture de la science** : le point de `un-seul-t` s'appelle F (E sert à `signe`) ; le nom (Δ) n'apparaît sur la sphère qu'à
  partir de `bac-h` ; fiche `colineaires` ajoutée ; les traits pleins du cercle suivent sa vraie partie visible.
- **Relecture au navigateur** : le curseur arrive à l'écran avec la réponse ; AM⃗ s'efface quand la droite de `droite` perce le plan
  (elle semblait passer par M) ; à `tranche`, « à 2,5 cm du centre », car H n'est nommé qu'à `centre`.
