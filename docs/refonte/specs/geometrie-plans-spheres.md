# Plans et sphères : plan v3 (`plans-spheres`, maths, PC et SVT)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 1 sur 2 de la géométrie dans l'espace ; le découpage, les fréquences et les scènes sont dans
> [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§3, §5, §6). Les textes d'écran sont des propositions à polir ; les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : `docs/sujets/maths/geometrie-espace.md` (vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md` (second lecteur à passer).
> Leçon minée, non portée : `content/maths/geometrie_espace/` (R1, R2, R5, R6).

**37 étapes**, « Vérifie » en 18ᵉ (49 %). Sept gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.1.1` (p. 3) « Exprimer et démontrer l'orthogonalité de deux vecteurs en utilisant le produit scalaire. » | `scalaire`, `droit`, `bac-mediatrice` | G1 |
| `sexp 2.1.2` (p. 3) « Exprimer vectoriellement l'orthogonalité et ses propriétés. » | `mat`, `dedans`, `deux-plans` | G1 |
| `sexp 2.1.3` (p. 3) « Exprimer analytiquement l'orthogonalité et ses propriétés. » | `scalaire`, `dedans`, `deux-plans` | G1 |
| `sexp 2.2.1` (p. 3) « Déterminer une équation d'un plan défini par un point et un vecteur normal. » | `equation`, `lire-normal`, `constante` | G2 |
| `sexp 2.2.2` (p. 3) « Déterminer une représentation paramétrique d'une droite passant par un point et orthogonale à un plan. » | `droite`, `un-seul-t`, `pied`, `bac-droite` | G3 |
| `sexp 2.2.3` (p. 3) « Etudier l'ensemble des points M(x, y, z) tels que : x² + y² + z² + ax + by + cz + d = 0 » | `developpee`, `rayon`, `vide` | G4 |
| `sexp 2.2.4` (p. 3) « Déterminer une équation cartésienne d'une sphère définie par son centre et son rayon. » | `sphere` | G4 |
| `sexp 2.2.5` (p. 3) « Reconnaitre l'ensemble des points M de l'espace vérifiant la relation MA·MB = 0 (vecteurs) » | `angle-droit` | G4 |
| `sexp 2.2.6` (p. 3) « Utiliser la distance d'un point à un plan pour résoudre des problèmes géométriques (positions relatives d'un plan et d'une sphère et d'une droite et d'une sphère …). » | `plus-court` à `signe`, `tranche` à `perce`, tout le bac | G5 à G7 |

### 1.2 Hors de cette leçon
- Le produit vectoriel, le plan par trois points, la distance d'un point à une droite : leçon 2. Ici, le vecteur normal est toujours donné ou lu.
- L'intersection de deux plans comme droite, le produit mixte, les volumes : absents du cadre et des 16 sessions lues. L'ancienne leçon y consacre R4 : non repris.

### 1.3 Ce que l'élève sait déjà
Des coordonnées dans l'espace, une distance, Pythagore. `savoir` teste la distance. Le produit scalaire dans l'espace est repris à zéro (`scalaire`).

## 2. La chaîne des idées

1. **Énigme.** Une orange de 5 cm de rayon, coupée à 3 cm du centre : quelle tranche ?
2. **L'angle droit se calcule.** Le produit scalaire est nul.
3. **Un mât et le sol.** Un plan, ce sont tous les points vus à angle droit depuis le mât. Son équation le dit.
4. **Descendre le long du mât.** La droite perpendiculaire perce le plan en H : le point le plus proche. D'où la distance.
5. **À la même distance.** La sphère, et son équation dans les deux sens.
6. **Couper.** Trois longueurs, un triangle rectangle : R, d, r.
7. **La copie.** 2024 normale commentée ; 2018 rattrapage, que l'élève mène ; deux questions à réfléchir.

## 3. La figure-clé : la sphère que l'on tranche

Scène `tranche` : copie adaptée de `aire`, mode solide de révolution (`integration-parties-scenes-a.js`). La courbe y = √(25 − x²) sur [−5 ; 5] tourne autour de l'axe et donne la sphère de rayon 5 ; la « tranche » en x = d est le disque de rayon √(25 − d²), dessiné en ellipse (`K_ELL`). Aucun code de perspective nouveau.

| Paramètre | Ce qu'il fait |
|---|---|
| `d` | 0 à 6,5 : la distance du plan au centre ; c'est `xt` de la scène d'origine, prolongé au-delà du bord |
| `vol` | 0 à 1 : la sphère se forme |
| `tri` | 0 à 1 : le triangle ΩHM, son angle droit en H |
| `lab` | la liste des longueurs écrites : R, d, r |
| `axe` | 0 ou 1 : la droite (Δ), perpendiculaire au plan, par Ω |

**Le geste** : l'élève glisse d. Le disque rétrécit, devient un point à d = 5, disparaît au-delà.
**Garde (M9)** : à `orange`, d est fixé à 3 et r n'est pas écrit ; le curseur ne se libère qu'après la réponse de `tranche` ; `tri` 0 avant `coupe`.
**Mouvement réduit** : trois états côte à côte (d = 3, 5, 6). **À 390 px** : la sphère occupe la largeur ; les longueurs s'écrivent sous la figure, avec leur lettre.

| Scène | Copiée de | Étapes |
|---|---|---|
| `tranche` | `aire`, solide de révolution (`integration-parties-scenes-a.js`) | `orange`, `tranche` à `centre`, `bac-geste`, `bac-h`, `seul-tangent` |
| `mat` | `mobile`, décor `biais` (`particule-chargee-scenes-a.js`) : plan horizontal en perspective, vecteur dressé, équerres | `mat`, `dedans`, `droite`, `plus-court`, `deux-plans` |
| `coupe` | `plan` (`complexes-3-scenes-b.js`) : cercle, droite, segments, points | `angle-droit`, `perce`, `bac-mediatrice`, `seul-centre` |
| `table` | `table` (`respiration-fermentation-scenes-a.js`) | les calculs, les copies |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`plans-spheres-outils.js`) : `sca`, `norme`, `planPar(A,n)`, `distPlan(M,P)`, `pied(M,P)`, `spherede(a,b,c,d)`, `coupe(P,S)`, `droiteSphere(A,u,S)`, en fractions et radicaux exacts. Chaque valeur affichée sort de là.
**Notation** : comme les sujets, $(P)$, $(S)$, $\Omega$, $d(\Omega,(P))$ ; coordonnées écrites (2 ; −1 ; 3).

## 4. Les 37 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation. ✓ la bonne ; C1 à C11 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `table` : A(1 ; 2 ; 3) et B(3 ; 3 ; 5) ; les écarts : 2, 1, 2.
- Texte : « Deux points dans l'espace, dans un repère orthonormé. » « Leurs coordonnées diffèrent de 2, 1 et 2. » « Quelle est la distance AB ? »
- ✓ « 3 » : « Oui : √(2² + 1² + 2²) = √9. »
- ✗ « 5 » : « Tu as ajouté les écarts. Ce serait le trajet en suivant les axes, plus long que la ligne droite. » Indice : « Élève chaque écart au carré. »
- ✗ « 9 » (C1) : « C'est AB². Il reste la racine. » Indice : « Quelle est la dernière opération ? »

### Partie 1. L'orange

**2. `orange`, P (`sansMarque`)** · figure-clé
- Scène : `tranche` : la sphère de rayon 5 ; le plan à d = 3 ; le disque dessiné sans longueur.
- Texte : « Une orange ronde a 5 cm de rayon. » « Tu la coupes à 3 cm de son centre. » « Quel est le rayon de la tranche ? »
- « 2 cm » : « Tu as fait 5 − 3. Garde ton idée : on la vérifiera avec un triangle. »
- « 4 cm » : « Garde ce nombre. Il faudra dire d'où il vient. »
- « 5 cm » : « Comme l'orange entière. Garde ton idée : on la vérifiera. »
- Après : « Au bac, l'orange est une sphère, le couteau un plan. Il faut d'abord savoir écrire un plan. »

### Partie 2. Le produit scalaire et le plan

**3. `scalaire`, Q**
- Scène : `table` : $\vec u$(1 ; 2 ; 2) et $\vec v$(2 ; 1 ; −2), une colonne par coordonnée.
- Texte : « Le produit scalaire : on multiplie colonne par colonne, puis on ajoute. » « Que vaut $\vec u \cdot \vec v$ ? »
- ✓ « 0 » : « Oui : 1×2 + 2×1 + 2×(−2) = 2 + 2 − 4. »
- ✗ « (2 ; 2 ; −4) » (C2) : « Il manque l'addition. Un produit scalaire est un nombre, pas un vecteur. » Indice : « Ajoute les trois produits. »
- ✗ « 8 » (C1) : « Le dernier produit est négatif : 2 × (−2). » Indice : « Vérifie le signe du troisième produit. »

**4. `droit`, P**
- Scène : `coupe` : $\vec u$ fixe ; $\vec v$ à 40° ; sous la figure, $\vec u \cdot \vec v$ > 0.
- Texte : « Quand l'angle est aigu, le produit scalaire est positif. » « Quand il est obtus, il est négatif. » « Que se passe-t-il quand il est nul, pour deux vecteurs non nuls ? »
- « Ils ont la même direction » (C3) : « Alors le produit est le plus grand possible en valeur absolue. »
- « Ils sont à angle droit » (`vrai`) : « Oui : entre positif et négatif, il y a l'angle droit. »
- « Ils ont la même longueur » : « La longueur change la taille du produit, pas son signe. »
- Après : $\vec v$ tourne, le nombre passe par 0 à 90°. « $\vec u \cdot \vec v = 0$ : vecteurs **orthogonaux**. »

**5. `mat`, P** · scène `mat`
- Scène : le sol en perspective, un mât planté droit en A ; une droite du sol passe par A.
- Texte : « Un mât est planté droit dans le sol, au point A. » « On trace des droites sur le sol, toutes par A. » « Avec lesquelles le mât fait-il un angle droit ? »
- « Avec une seule » : « Un mât penché en a encore une. S'il est droit, il en a davantage. »
- « Avec deux, comme les axes » : « Deux suffisent pour savoir qu'il est droit. Mais toutes les autres conviennent aussi. »
- « Avec toutes » (`vrai`) : « Oui : quelle que soit la direction dans le sol. »
- Après : la droite tourne dans le sol, l'équerre reste. « Le mât porte un **vecteur normal** au plan, noté $\vec n$. »

**6. `dedans`, Q**
- Scène : `mat` : A(1 ; 0 ; 2), $\vec n$(2 ; 1 ; −2) ; un point M(2 ; 2 ; 4), sa position non dessinée.
- Texte : « Le plan passe par A et a pour vecteur normal $\vec n$. » « On donne M : $\overrightarrow{AM}$(1 ; 2 ; 2). » « M est-il dans ce plan ? »
- ✓ « Oui, car $\overrightarrow{AM} \cdot \vec n = 0$ » : « Oui : 2 + 2 − 4 = 0. $\overrightarrow{AM}$ est couché dans le plan. »
- ✗ « Non, car $\overrightarrow{AM} \cdot \vec n = 8$ » (C1) : « Reprends le signe du dernier produit. » Indice : « 2 × (−2) fait combien ? »
- ✗ « Non, car $\overrightarrow{AM}$ n'est pas colinéaire à $\vec n$ » (C3) : « S'il l'était, M serait sur le mât, pas au sol. » Indice : « Un vecteur du sol fait quel angle avec le mât ? »
- Après : « M est dans le plan quand $\overrightarrow{AM} \cdot \vec n = 0$. »

**7. `equation`, D, l'élève choisit la ligne**
- Scène : `table` : A(1 ; 0 ; 2), $\vec n$(2 ; 1 ; −2), M(x ; y ; z) ; $\overrightarrow{AM}$(x−1 ; y ; z−2).
- Texte : « Même règle, avec un point quelconque. » « On écrit que $\overrightarrow{AM} \cdot \vec n$ est nul. » « Quelle ligne ? »
- ✓ « 2(x − 1) + y − 2(z − 2) = 0 » : « Oui. On développe : 2x + y − 2z + 2 = 0. »
- ✗ « (x − 2) + 2(z + 2) = 0 » (C3) : « Tu as échangé le point et le vecteur. » Indice : « Quelles sont les coordonnées de $\overrightarrow{AM}$ ? »
- ✗ « 2(x + 1) + y − 2(z + 2) = 0 » (C1) : « $\overrightarrow{AM}$, c'est M moins A. » Indice : « Remplace x, y, z par ceux de A : trouves-tu 0 ? »
- Après : « Contrôle : A dans l'équation donne 2 + 0 − 4 + 2 = 0. »

**8. `lire-normal`, Q**
- Scène : l'équation seule.
- Texte : « Dans l'équation d'un plan, les nombres devant x, y, z sont les coordonnées d'un vecteur normal. » « Le plan : 3x − z + 4 = 0. » « Quel vecteur lui est normal ? »
- ✓ « (3 ; 0 ; −1) » : « Oui : il n'y a pas de y, donc 0 au milieu. »
- ✗ « (3 ; −1 ; 4) » : « 4 n'est devant aucune lettre. » Indice : « Quel nombre est devant y ? »
- ✗ « (3 ; −1 ; 0) » : « −1 est devant z, pas devant y. » Indice : « Écris 3x + …y + …z. »

**9. `constante`, Q**
- Scène : « 2x + y − 2z + d = 0 » ; B(0 ; 1 ; 3).
- Texte : « Un autre plan a le même vecteur normal (2 ; 1 ; −2). » « Il passe par B(0 ; 1 ; 3). » « Que vaut d ? »
- ✓ « 5 » : « Oui : 0 + 1 − 6 + d = 0. »
- ✗ « −5 » (C1) : « −5 est la valeur de 2x + y − 2z en B. Il faut que le total fasse 0. » Indice : « −5 + d = 0. »
- ✗ « 2 » : « C'était le plan par A. Même normale, autre point : un plan parallèle. » Indice : « Remplace x, y, z par ceux de B. »

**10. `deux-plans`, Q**
- Scène : `mat` : un sol et son mât ; un mur et sa flèche normale, équations dessous : x + 2y + z = 0 et x − z + 3 = 0.
- Texte : « Un sol et un mur : leurs vecteurs normaux sont à angle droit. » « Voici deux plans. » « Sont-ils perpendiculaires ? »
- ✓ « Oui : (1 ; 2 ; 1) · (1 ; 0 ; −1) = 0 » : « Oui : 1 + 0 − 1 = 0. »
- ✗ « Non : (1 ; 2 ; 1) · (1 ; −1 ; 3) = 2 » : « Le second vecteur normal est mal lu : pas de y, et 3 n'est devant rien. » Indice : « Relis les nombres devant x, y, z. »
- ✗ « Non : les deux vecteurs ne sont pas colinéaires » (C3) : « Des normales colinéaires, ce sont des plans parallèles. » Indice : « Deux murs face à face : leurs normales ? »

### Partie 3. Descendre le long du mât

**11. `droite`, Q**
- Scène : `mat` : le plan 2x + y − 2z + 2 = 0 ; un point C(4 ; 1 ; 1) au-dessus.
- Texte : « Depuis C, on descend tout droit vers le plan. » « On avance donc le long de $\vec n$(2 ; 1 ; −2). » « Quelle représentation décrit cette droite ? »
- ✓ « x = 4 + 2t ; y = 1 + t ; z = 1 − 2t » : « Oui : on part de C, on ajoute t fois $\vec n$. »
- ✗ « x = 2 + 4t ; y = 1 + t ; z = −2 + t » (C4) : « Le point et la direction sont échangés. » Indice : « Où es-tu quand t = 0 ? »
- ✗ « x = 4 + 2t ; y = 1 + t ; z = 1 + 2t » (C1) : « La troisième coordonnée de $\vec n$ est −2. » Indice : « Relis $\vec n$. »
- Après : « La normale du **plan** est la direction de la **droite** qui lui est perpendiculaire. »

**12. `un-seul-t`, Q**
- Scène : `table` : la représentation ; le point E(6 ; 2 ; 3).
- Texte : « E(6 ; 2 ; 3) est-il sur cette droite ? » « x = 6 donne t = 1. »
- ✓ « Non : avec t = 1, z vaut −1 » : « Oui, il n'y est pas : un seul t doit donner les trois coordonnées. »
- ✗ « Oui : x et y donnent t = 1 » (C5) : « Deux sur trois ne suffisent pas. » Indice : « Calcule z pour t = 1. »
- ✗ « Oui : z donne t = −1, une solution » (C5) : « Ce t ne redonne pas x = 6. » Indice : « Le même t doit servir trois fois. »

**13. `pied`, D, l'élève choisit la ligne**
- Scène : la droite et le plan 2x + y − 2z + 2 = 0.
- Texte : « La droite perce le plan en un point H. » « En H, les coordonnées vérifient les deux à la fois. » « Quelle ligne écris-tu ? »
- ✓ « 2(4 + 2t) + (1 + t) − 2(1 − 2t) + 2 = 0 » : « Oui : 9 + 9t = 0, donc t = −1 et H(2 ; 0 ; 3). »
- ✗ « 2(4 + 2t) + (1 + t) − 2(1 − 2t) = 0 » : « Le + 2 de l'équation a disparu. » Indice : « Recopie toute l'équation du plan. »
- ✗ « (4 + 2t) + (1 + t) + (1 − 2t) = 0 » : « Tu as ajouté les coordonnées. Il faut l'équation du plan. » Indice : « Quels nombres sont devant x, y, z ? »
- Après : « Contrôle : H dans le plan, 4 + 0 − 6 + 2 = 0. »

**14. `plus-court`, P**
- Scène : `mat` : C au-dessus du plan ; H sous C ; un autre point du plan, A.
- Texte : « On veut la distance de C au plan : le plus court chemin. » « H est au pied de la perpendiculaire, A est un autre point du plan. » « Où faut-il viser ? »
- « Le point A, qui sert à définir le plan » (C6) : « CA est l'hypoténuse d'un triangle rectangle en H : plus longue que CH. »
- « Le point H » (`vrai`) : « Oui : tout autre point donne une hypoténuse, plus longue que CH. »
- « N'importe quel point du plan » : « Plus on s'éloigne de H, plus la distance grandit. »
- Après : « CH = ‖t × $\vec n$‖ = 1 × 3 = 3. C'est $d(C,(P))$. »

**15. `distance`, D, l'élève choisit la ligne**
- Scène : `table` : (P) : 2x + y − 2z + 2 = 0 ; C(4 ; 1 ; 1) ; ‖$\vec n$‖ = 3.
- Texte : « Un raccourci, sans chercher H. » « On met C dans l'équation : 8 + 1 − 2 + 2 = 9. » « Puis on tient compte de la longueur de $\vec n$. Quelle ligne ? »
- ✓ « 9 / √(2² + 1² + 2²) » : « Oui : 9/3 = 3, comme CH. »
- ✗ « 9 / (2 + 1 + 2) » (C7) : « On divise par la longueur de $\vec n$, pas par la somme de ses coordonnées. » Indice : « Calcule ‖$\vec n$‖. »
- ✗ « 9 / (2² + 1² + 2²) » (C7) : « Il manque la racine : tu trouves 1 au lieu de 3. » Indice : « Calcule ‖$\vec n$‖. »
- Après : « $d(M,(P)) = \dfrac{|ax_M + by_M + cz_M + d|}{\sqrt{a^2+b^2+c^2}}$ »

**16. `signe`, Q**
- Scène : le même plan ; E(0 ; 0 ; 4), de l'autre côté.
- Texte : « E(0 ; 0 ; 4) : l'équation donne −8 + 2 = −6. » « Quelle est la distance de E au plan ? »
- ✓ « 2 » : « Oui : |−6|/3. Le signe dit seulement de quel côté est E. »
- ✗ « −2 » (C7) : « Une distance n'est jamais négative : d'où la valeur absolue. » Indice : « Que fait |−6| ? »
- ✗ « 6 » (C7) : « Il reste à diviser par ‖$\vec n$‖ = 3. » Indice : « Quelle est la longueur de $\vec n$ ? »

### Partie 4. La sphère

**17. `sphere`, Q**
- Scène : `table` : Ω(1 ; −2 ; 0), R = 3 ; « ΩM = 3 ».
- Texte : « Tous les points à la même distance d'un centre : une **sphère**. » « ΩM = 3, donc ΩM² = 9. » « Quelle équation pour Ω(1 ; −2 ; 0) ? »
- ✓ « (x − 1)² + (y + 2)² + z² = 9 » : « Oui : les coordonnées de M moins celles de Ω, et R². »
- ✗ « (x − 1)² + (y + 2)² + z² = 3 » (C8) : « À gauche, c'est ΩM². À droite, il faut R². » Indice : « 3 au carré ? »
- ✗ « (x + 1)² + (y − 2)² + z² = 9 » (C8) : « Son centre serait (−1 ; 2 ; 0). » Indice : « Remplace par Ω : trouves-tu 0 à gauche ? »

**18. `rappel`, Q, « Vérifie »**
- Scène : `table` : (P) : x + 2y + 2z − 1 = 0 ; Ω(3 ; 2 ; 0).
- Texte : « Pause. Sans regarder en arrière. » « (P) : x + 2y + 2z − 1 = 0, et Ω(3 ; 2 ; 0). » « Quelle est la distance de Ω à (P) ? »
- ✓ « 2 » : « Oui : |3 + 4 + 0 − 1| = 6, et √(1 + 4 + 4) = 3. »
- ✗ « 6 » (C7) : « Il reste à diviser par ‖$\vec n$‖. » Indice : « Quelle est la longueur de (1 ; 2 ; 2) ? »
- ✗ « 6/5 » (C7) : « Tu as divisé par 1 + 2 + 2. » Indice : « Quelle est la longueur de (1 ; 2 ; 2) ? »

**19. `developpee`, Q**
- Scène : « x² + y² + z² − 4x + 2y − 6z + 5 = 0 ».
- Texte : « Le sujet donne souvent la sphère développée. » « x² − 4x est le début de (x − 2)². » « Quel est le centre ? »
- ✓ « (2 ; −1 ; 3) » : « Oui : la moitié de chaque nombre, avec le signe opposé. »
- ✗ « (−4 ; 2 ; −6) » (C8) : « Ce sont les nombres devant x, y, z. Prends-en la moitié, signe opposé. » Indice : « (x − 2)² = x² − 4x + 4. »
- ✗ « (−2 ; 1 ; −3) » (C8) : « La moitié, oui. Le signe s'inverse : x² − 4x vient de (x − 2)². » Indice : « Pour quel x le carré (x − 2)² est-il nul ? »

**20. `rayon`, D, l'élève choisit la ligne**
- Scène : (x − 2)² − 4 + (y + 1)² − 1 + (z − 3)² − 9 + 5 = 0.
- Texte : « Chaque carré complété ajoute un nombre : on le retire aussitôt. » « Il reste à tout passer à droite. » « Quelle ligne donne R² ? »
- ✓ « R² = 4 + 1 + 9 − 5 » : « Oui : R² = 9, donc R = 3. »
- ✗ « R² = 4 + 1 + 9 + 5 » (C8) : « Le 5 est à gauche : il change de signe en passant à droite. » Indice : « … + 5 = 0 devient … = −5. »
- ✗ « R² = 5 » (C8) : « Le nombre seul n'est pas R² : les trois carrés complétés comptent. » Indice : « Que faire de −4, −1 et −9 ? »

**21. `vide`, Q**
- Scène : « x² + y² + z² − 2x + 4 = 0 », puis « (x − 1)² + y² + z² = −3 ».
- Texte : « Une autre équation, même travail. » « On arrive à (x − 1)² + y² + z² = −3. » « Quels points conviennent ? »
- ✓ « Aucun point » : « Oui : une somme de carrés n'est jamais négative. »
- ✗ « Une sphère de rayon √3 » (C8) : « R² = −3 est impossible : le signe compte. » Indice : « Une somme de carrés peut-elle valoir −3 ? »
- ✗ « Un seul point, (1 ; 0 ; 0) » : « En ce point, la somme vaut 0, pas −3. » Indice : « Remplace x par 1. »
- Après : « Avec 0 à droite : un seul point. Avec un nombre positif : une sphère. »

**22. `angle-droit`, P**
- Scène : `coupe` : un segment [AB] ; un point M d'où l'on voit [AB] à angle droit.
- Texte : « A et B sont fixes. On cherche les points M tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$. » « Dans un plan, tu connais la réponse : un cercle. » « Et dans l'espace ? »
- « Le plan perpendiculaire à [AB] en son milieu » (C9) : « C'est l'ensemble MA = MB : égales distances, pas angle droit. »
- « La sphère de diamètre [AB] » (`vrai`) : « Oui : on fait tourner le cercle autour de (AB). »
- « La sphère de centre A qui passe par B » (C9) : « Pour ces points, c'est MA = AB. L'angle en M n'est pas droit. »
- Après : le cercle, puis « centre : le milieu de [AB] ; rayon : AB/2 ».

### Partie 5. Un plan, une sphère

**23. `tranche`, P** · figure-clé, geste de l'élève après la réponse
- Scène : la sphère de rayon 5 ; le plan passe par le centre ; d = 0.
- Texte : « Le plan passe par le centre : le cercle a le même rayon que la sphère. » « On éloigne le plan. » « Que fait le cercle ? »
- « Il garde le même rayon » (C10) : « Près du bord, la tranche d'une orange est petite. »
- « Il rétrécit » (`vrai`) : « Oui, jusqu'à devenir un point, puis plus rien. »
- « Il grandit » : « Le plus grand cercle est au centre : on ne peut que le réduire. »
- Après : le curseur se libère ; l'élève glisse d de 0 à 6,5.

**24. `coupe`, D, l'élève choisit la ligne** · figure-clé, retour à l'énigme
- Scène : d = 3 ; le triangle ΩHM apparaît, angle droit en H ; R = 5, d = 3 ; r sans nombre.
- Texte : « Du centre Ω, on descend au pied H, puis on rejoint le bord M. » « Le triangle ΩHM est rectangle en H. » « Quelle ligne donne r ? »
- ✓ « r² = 5² − 3² » : « Oui : ΩM = R est l'hypoténuse. r² = 16, r = 4 cm. »
- ✗ « r = 5 − 3 » (C10) : « 2, c'est ce qui dépasse du plan, le long de l'axe. » Indice : « Quel côté est l'hypoténuse ? »
- ✗ « r² = 5² + 3² » (C10) : « r serait plus grand que R. » Indice : « Quel côté est l'hypoténuse ? »
- Après : « $r = \sqrt{R^2 - d^2}$ »

**25. `trois-cas`, Q**
- Scène : `table` : « d < R », « d = R », « d > R », sans suite.
- Texte : « Une sphère de rayon 3. Un plan est à la distance 3 de son centre. » « Combien de points communs ? »
- ✓ « Un seul » : « Oui : r = 0. Le plan est **tangent** à la sphère, au point H. »
- ✗ « Aucun » (C10) : « Il faudrait d > 3. Ici, H est à 3 du centre : il est sur la sphère. » Indice : « H est-il sur la sphère ? »
- ✗ « Un cercle de rayon 3 » (C10) : « Ce serait d = 0. » Indice : « Calcule R² − d². »
- Après : le tableau se remplit : cercle, un point, rien.

**26. `centre`, Q**
- Scène : `tranche`, d = 3 ; trois points marqués : Ω, H, et A sur le bord du disque.
- Texte : « Le plan coupe la sphère suivant un cercle. » « Où est le **centre de ce cercle** ? »
- ✓ « En H, le pied de la perpendiculaire » : « Oui : tous les points du cercle sont à la même distance de H. »
- ✗ « En Ω, le centre de la sphère » (C11) : « Ω n'est pas dans le plan, sauf si d = 0. » Indice : « Le centre d'un cercle est dans son plan. »
- ✗ « En A, le point donné du plan » (C11) : « A sert à écrire l'équation. Rien ne le place au milieu. » Indice : « Quel point du plan est le plus proche de Ω ? »

**27. `perce`, Q**
- Scène : `coupe` : la sphère x² + y² + z² = 9, vue en coupe ; la droite x = t, y = 1, z = 2.
- Texte : « Pour une droite, on remplace x, y, z dans l'équation de la sphère. » « Ici : t² + 1 + 4 = 9. » « Combien de points communs ? »
- ✓ « Deux » : « Oui : t² = 4, donc t = 2 ou t = −2. »
- ✗ « Un seul » (C5) : « t = 2 convient. t = −2 aussi. » Indice : « Quels nombres ont pour carré 4 ? »
- ✗ « Aucun » : « t² = 4 a des solutions. » Indice : « Isole t². »
- Après : « (2 ; 1 ; 2) et (−2 ; 1 ; 2). Une solution double : la droite est tangente. Aucune : elle passe à côté. »

### Partie 6. Au bac : à toi

**28. `bac-geste`, Q** · tag « Sciences expérimentales, 2024 normale »
- Scène : l'énoncé, mot pour mot : « on considère les deux points $A(-1,0,-1)$ et $B(1,2,-1)$, le plan $(P)$ passant par $A$ et de vecteur normal $\vec{n}(2,-2,1)$ et la sphère $(S)$ de centre $\Omega(2,-1,0)$ et de rayon $5$ »
- Texte : « Trois points au bac 2024. » « Question 3 : montrer que (P) coupe (S) suivant un cercle, et trouver son rayon. » « Quel est le premier geste ? »
- ✓ « Calculer la distance de Ω à (P) » : « Oui : tout se décide en comparant d à R. »
- ✗ « Remplacer z dans l'équation de (S) » : « On obtient une équation en x et y, où l'on ne voit pas de cercle. » Indice : « Quelles longueurs faut-il comparer ? »
- ✗ « Calculer la distance de Ω à A » (C6) : « A est un point du plan, pas le plus proche. » Indice : « Quelles longueurs faut-il comparer ? »

**29. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · questions 1, 2, 3 (1,5)
- Scène : la copie s'écrit ; à droite, la raison.
- Texte : « Suis la copie. » « Avant chaque ligne, dis-toi d'où elle vient. »
- Lignes : « 2(x + 1) − 2y + (z + 1) = 0, soit 2x − 2y + z + 3 = 0 » ; « (x − 2)² + (y + 1)² + z² = 25 » ; « d(Ω,(P)) = |4 + 2 + 0 + 3| / √(4 + 4 + 1) = 9/3 = 3 » ; « 3 < 5, donc (P) coupe (S) suivant un cercle (Γ) » (la comparaison se dit) ; « r = √(25 − 9) = 4 ».

**30. `bac-droite`, Q** · question 4 a) (0,5)
- Scène : Ω(2 ; −1 ; 0), $\vec n$(2 ; −2 ; 1), A(−1 ; 0 ; −1).
- Texte : « « Déterminer une représentation paramétrique de la droite $(\Delta)$ passant par $\Omega$ et perpendiculaire au plan $(P)$ » » « Laquelle convient ? »
- ✓ « x = 2 + 2t ; y = −1 − 2t ; z = t » : « Oui : départ Ω, direction $\vec n$. »
- ✗ « x = −1 + 2t ; y = −2t ; z = −1 + t » (C4) : « La direction est bonne, mais elle part de A. » Indice : « Par quel point passe (Δ) ? »
- ✗ « x = 2 + 2t ; y = −2 − t ; z = 1 » (C4) : « Point et direction sont échangés. » Indice : « Où es-tu quand t = 0 ? »

**31. `bac-h`, Q** · question 4 b) (0,5)
- Scène : `tranche` : (Δ) en axe ; H non dessiné.
- Texte : « « Montrer que le point $H(0,1,-1)$ est le centre du cercle $(\Gamma)$ » » « Que faut-il vérifier ? »
- ✓ « H est sur (Δ) et dans (P) » : « Oui : t = −1 donne H, et 0 − 2 − 1 + 3 = 0. »
- ✗ « H est dans (P) et sur (S) » (C11) : « Ce serait un point du cercle, pas son centre. » Indice : « Comment atteint-on le centre du cercle depuis Ω ? »
- ✗ « H est à la distance 5 de Ω » (C11) : « ΩH vaut 3 : la distance au plan. » Indice : « Comment atteint-on le centre du cercle depuis Ω ? »

**32. `bac-mediatrice`, Q** · question 4 c) (0,5)
- Scène : `coupe` : le plan (P) vu de face ; A et B, sans H.
- Texte : « « Montrer que la droite $(\Delta)$ est une médiatrice du segment $[AB]$ » » « A(−1 ; 0 ; −1), B(1 ; 2 ; −1). » « Que faut-il montrer ? »
- ✓ « (Δ) coupe [AB] en son milieu, à angle droit » : « Oui : le milieu est H(0 ; 1 ; −1), et $\overrightarrow{AB} \cdot \vec n$ = 4 − 4 + 0 = 0. »
- ✗ « (Δ) est orthogonale à (AB), et cela suffit » : « Beaucoup de droites sont orthogonales à (AB) sans passer par le milieu. » Indice : « Que fait une médiatrice, en plus de l'angle droit ? »
- ✗ « (Δ) passe par le milieu, et cela suffit » : « Il manque l'angle droit. » Indice : « Que fait une médiatrice, en plus de passer au milieu ? »

**33. `seul-h`, Q** · tag « Sciences expérimentales, 2018 rattrapage » · question 3 b) (0,5)
- Scène : l'énoncé, mot pour mot : « on considère la sphère $(S)$ de centre $\Omega(2,1,2)$ et de rayon $3$ et le plan $(P)$ passant par le point $A(-1,0,3)$ et dont $\vec u(4,0,-3)$ est un vecteur normal . » ; (P) : 4x − 3z + 13 = 0 ; (Δ) : x = 2 + 4t ; y = 1 ; z = 2 − 3t.
- Texte : « À toi, maintenant. » « « Déterminer les coordonnées de $H$ point d'intersection de la droite $(\Delta)$ et du plan $(P)$ » » « Que trouves-tu ? »
- ✓ « (−2/5 ; 1 ; 19/5) » : « Oui : 15 + 25t = 0, donc t = −3/5. »
- ✗ « (22/5 ; 1 ; 1/5) » (C1) : « C'est t = 3/5. » Indice : « 15 + 25t = 0 : quel est le signe de t ? »
- ✗ « (−2/5 ; 0 ; 19/5) » : « y ne dépend pas de t : il vaut 1. » Indice : « Relis la ligne de y. »

**34. `seul-tangent`, Q** · question 4 (0,25 + 0,75)
- Scène : la même ; H(−2/5 ; 1 ; 19/5).
- Texte : « « Montrer que le plan $(P)$ est tangent à la sphère $(S)$ en un point que l' on déterminera . » » « Calcule d(Ω,(P)). Que conclus-tu ? »
- ✓ « d = 3 = R : tangent en H » : « Oui : |8 − 6 + 13|/5 = 3. Le point de contact est le pied H. »
- ✗ « d = 3 = R : tangent en A » (C11) : « A est dans (P), mais ΩA = √11, plus que 3. » Indice : « Quel point du plan est à la distance 3 de Ω ? »
- ✗ « d = 15 > R : aucun point commun » (C7) : « Il reste à diviser par √(16 + 9). » Indice : « Quelle est la longueur de (4 ; 0 ; −3) ? »

**35. `seul-deux`, Q** · tag « Sciences expérimentales, 2022 rattrapage » · question 3 c) (0,5)
- Scène : « $d(\Omega,(P_a))=|3a-6|$ » ; R = 3.
- Texte : « « Déterminer les deux valeurs de $a$ pour lesquelles le plan $(P_a)$ est tangent à la sphère $(S)$. » » « Que trouves-tu ? »
- ✓ « a = 1 et a = 3 » : « Oui : 3a − 6 = 3 ou 3a − 6 = −3. Un plan de chaque côté. »
- ✗ « a = 2 et a = 3 » (C7) : « a = 2 donne d = 0 : le plan passe par le centre. » Indice : « |3a − 6| doit valoir R. »
- ✗ « a = −3 et a = 3 » (C7) : « Pour a = −3, d vaut 15. » Indice : « Quels nombres ont pour valeur absolue 3 ? »

**36. `seul-centre`, Q** · tag « Sciences expérimentales, 2024 rattrapage » · question 3 c) (0,25)
- Scène : Ω(−1 ; 1 ; −2), A(1 ; 1 ; 0) ; « $(Q_m)$ un plan d'équation $x+y+mz-2=0$ » ; A est dans tous les (Q_m).
- Texte : « « Existe-t-il un plan $(Q_m)$ qui coupe la sphère $(S)$ suivant un cercle de centre $A$ ? Justifier. » » « $\overrightarrow{\Omega A}$(2 ; 0 ; 2). » « Que réponds-tu ? »
- ✓ « Non : aucune normale n'est colinéaire à $\overrightarrow{\Omega A}$ » : « Oui : si A est le centre, (ΩA) est perpendiculaire au plan. Or (1 ; 1 ; m) et (2 ; 0 ; 2) ne sont jamais colinéaires : y vaut 1, puis 0. »
- ✗ « Oui, tous : A est dans chaque plan $(Q_m)$ » (C11) : « Être dans le plan ne suffit pas pour être le centre. » Indice : « Quelle droite relie Ω au centre du cercle ? »
- ✗ « Oui, un seul : celui où m = −1 » (C3) : « Pour m = −1, (1 ; 1 ; m) est orthogonal à $\overrightarrow{\Omega A}$. Il faut colinéaire. » Indice : « La normale du plan et (ΩA) : quelle position ? »

### Partie 7. Bilan

**37. `fin`**
- Retour à l'orange : 5, 3, 4.
- Quatre lignes : « Le plan : un point et une normale. » · « La distance : l'équation, puis la longueur de la normale. » · « La sphère : centre, puis R². » · « Couper : d contre R, r² = R² − d², centre en H. »
- Puis « piège → exercice » (§5) et la suite : « Et si on ne te donne que trois points ? » (leçon 2).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Signe perdu, racine oubliée (`signe-arithmetique`, `oubli-racine`) | `scalaire` | `savoir`, `dedans`, `equation`, `constante`, `seul-h` | G1, G2 |
| C2 | Le produit scalaire est un vecteur (`scalaire-vectoriel-confondus`) | `scalaire` | | G1 |
| C3 | Normal et directeur confondus ; colinéaire pour orthogonal (`normal-vs-directeur`) | `dedans` | `droit`, `equation`, `deux-plans`, `seul-centre` | G2 |
| C4 | Point et direction échangés (`directeur-vs-point`) | `droite` | `bac-droite` | G3 |
| C5 | Un t par coordonnée ; une solution perdue (`appartenance-t-non-simultane`) | `un-seul-t` | `perce` | G3, G6 |
| C6 | La distance au plan est la distance au point donné | `plus-court` | `bac-geste` | G5 |
| C7 | Formule de la distance mal formée (`distance-oubli-division`, `distance-denominateur-somme`, `oubli-valeur-absolue`) | `distance` | `signe`, `rappel`, `seul-tangent`, `seul-deux` | G5 |
| C8 | Centre et rayon mal lus (`sphere-centre-rayon-mal-lu`, `sphere-rayon-constante-oubliee`) | `developpee` | `sphere`, `rayon`, `vide` | G4 |
| C9 | Angle droit en M et égales distances confondus | `angle-droit` | | G4 |
| C10 | Le cercle a le rayon de la sphère, ou R − d (`rayon-cercle-confondu-R`, `intersection-sphere-plan-erreur`) | `coupe` | `tranche`, `trois-cas` | G5 |
| C11 | Le centre du cercle est Ω, ou le point donné (`centre-cercle-confondu-omega`) | `centre` | `bac-h`, `seul-tangent`, `seul-centre` | G5, G7 |

## 6. Au bac

- **Commenté** : 2024 N, exercice 2, entier (3 points) : cercle. Il n'a pas de produit vectoriel.
- **Mené par l'élève** : 2018 R, exercice 1, questions 3 b) et 4 (1,5 point) : tangence. Les questions 1, 2 et 3 a), qui donnent leur résultat, reviennent dans G2 à G4.
- **Deux questions seules** : 2022 R, 3 c) et 2024 R, 3 c).
- Ces quatre sessions couvrent les deux fins possibles : un cercle (2016 N, 2017 R, 2018 N, 2019 N, 2019 R, 2024 N, 2024 R, 2025 N) ou un point de contact (2016 R, 2017 N, 2018 R, 2022 N, 2022 R, 2023 N, 2023 R).
- **Rédaction** : dire la comparaison (« d < R, donc »), puis le résultat. Aucun barème détaillé lu ne chiffre cette phrase **[À VÉRIFIER]**.

## 7. Exercices générés (`exercices/plans-spheres.js`, tous `filieres: ['PC','SVT']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `orthogonaux` | 1 | 2.1.1 à 2.1.3 | Deux vecteurs entiers : produit scalaire, orthogonaux ? une coordonnée inconnue à trouver | C1, C2 |
| G2 `plan` | 1 | 2.2.1 | Point et normale : équation ; un point donné est-il dedans ? normale d'une équation à terme manquant | C1, C3 |
| G3 `droite-et-plan` | 2 | 2.2.2 | Représentation paramétrique, puis H (t entier ou demi-entier) | C4, C5 |
| G4 `sphere` | 2 | 2.2.3 à 2.2.5 | Équation développée : centre et rayon, un point ou vide ; sphère de diamètre [AB] | C8, C9 |
| G5 `plan-et-sphere` | 2 | 2.2.6 | d, position, r, centre du cercle ou point de contact | C6, C7, C10, C11 |
| G6 `droite-et-sphere` | 2 | 2.2.6 | Substitution : deux points, un, aucun | C5 |
| G7 `type-bac` | 3 | toutes | Forme de 2024 N ou de 2018 R, avec sa figure en coupe | tous |

Tirage : normales de longueur entière, à l'ordre et aux signes près : (1 ; 2 ; 2), (2 ; 3 ; 6), (4 ; 0 ; 3), (1 ; 4 ; 8) ; ou (1 ; 1 ; 0), (1 ; 1 ; 1) pour un radical. (R, d, r) parmi (5 ; 3 ; 4), (5 ; 4 ; 3), et une fois sur deux un r en radical.
Rejets : H égal au point donné A, sauf quand la question porte sur lui ; d = 0 sauf cas demandé ; deux leurres égaux ; une normale dont la somme des coordonnées égale la longueur (elle cacherait C7).

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** : AB = 3 ; 2x + y − 2z + 2 = 0, H(2 ; 0 ; 3), CH = 3 ; E à 2 ; `rappel` 2 ; R = 3 ; 2024 N : 3, 4, H(0 ; 1 ; −1), milieu de [AB] ; 2018 R : H(−2/5 ; 1 ; 19/5), 3, ΩA = √11 ; 2022 R : 1 et 3 ; 2024 R : $\overrightarrow{\Omega A}$(2 ; 0 ; 2), m = −1 pour l'orthogonalité.

**Histoire** : aucune place dans les étapes. La géométrie par coordonnées (Descartes, 1637) est en fiche, `coordonnees` [V dans la bible, B5]. La mouche au plafond n'est pas sourcée : ne pas l'écrire.

**Points ouverts.**
- La scène `tranche` montre une sphère dont l'axe est horizontal : (Δ) l'est donc aussi. Le mât de `mat` est vertical. Une phrase le dit à `tranche` : « Le mât est couché : c'est l'axe. »
- Une vue que l'élève ferait tourner serait un type nouveau : décision du propriétaire (inventaire, §6). Le plan tient sans elle.
- « Orthogonal » pour une droite et un plan : le cadre et les sujets l'écrivent (« orthogonale au plan ») autant que « perpendiculaire ». On emploie les deux, une fiche les relie.

**Décidé par défaut.** Le vecteur normal vient d'un mât, avant toute équation. La distance se montre par H avant la formule.

**Fiches** : `produit-scalaire`, `vecteur-normal`, `representation-parametrique`, `distance-point-plan`, `sphere`, `plan-tangent`, `orthogonal-perpendiculaire`, `coordonnees`.
