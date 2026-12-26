# Le produit vectoriel : plan v3 (`produit-vectoriel`, maths, PC et SVT)

> **Statut : plan corrigé le 24 décembre 2026 (troisième critique, §9), leçon écrite.** Leçon 2 sur 2 de la géométrie dans l'espace ; le découpage est dans
> [`demande-probabilites-espace.md`](demande-probabilites-espace.md) (§3, §5). Les textes d'écran sont des propositions à polir ;
> les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture.
> Sujets : `docs/sujets/maths/geometrie-espace.md` (2022 N et 2023 N, vérifiés) et le sas `_incoming/maths-probabilites-espace-2010-2025.md` (2017 R).
> Les trois exercices ont été rouverts sur leur scan le 24 décembre et comparés mot pour mot : conformes.
> Leçon minée, non portée : `content/maths/geometrie_espace/` (R3).

**32 étapes**, « Vérifie » en 14ᵉ (44 %). Six gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| `sexp 2.3.1` (p. 4) « Calculer l'aire d'un triangle en utilisant le produit vectoriel » | `longueur`, `rectangle`, `moitie`, `seul-aire` | G3 |
| `sexp 2.3.2` (p. 4) « Déterminer une équation d'un plan défini par trois points non alignés. » | `tabouret`, `deux-conditions`, `alignes`, `trois-points`, `controle`, `bac-copie` | G2 |
| `sexp 2.3.3` (p. 4) « Utiliser la distance d'un point à une droite pour résoudre des problèmes géométriques. » | `hauteur`, `quel-point`, `distance-droite`, `bac-distance`, `seul-aire` | G4 |
| `sexp 2.3.4` (p. 4) « Appliquer le produit vectoriel pour résoudre des problèmes géométriques. » | `dresse` à `colineaires`, tout le bac | G1, G5, G6 |
| `sexp 2.2.6` (p. 3) « Utiliser la distance d'un point à un plan pour résoudre des problèmes géométriques (positions relatives d'un plan et d'une sphère et d'une droite et d'une sphère …). » | `droite-sphere`, `bac-tangent`, `bac-tangente`, `seul-pied`, `seul-contact` à `seul-paralleles` | G4, G6 |
| Réinvesties de la leçon 1 : `sexp 2.2.1`, `2.2.2`, `2.2.3`, `2.2.4` | `savoir`, `trois-points`, `bac-copie`, `bac-tangente`, `seul-rayon` | G2, G6 |

### 1.2 Hors de cette leçon
- Le produit mixte, le volume d'un tétraèdre, la représentation paramétrique de la droite commune à deux plans : absents du cadre et des 16 sessions lues. Montrer que deux plans se coupent suivant une droite donnée (2023 R, 3 b) est dans la leçon 1, `seul-deux-plans`.
- La définition par le sinus : une fiche. L'étape `longueur` donne l'aire, ce que le cadre demande.

### 1.3 Ce que l'élève sait déjà
Écrire un plan avec un point et une normale, une distance à un plan, comparer cette distance au rayon, lire une sphère développée (leçon 1) ; un milieu, l'aire d'un parallélogramme. `savoir` teste le premier. La leçon ne suppose pas les deux autres acquis : l'aire du parallélogramme est retrouvée sur un rectangle, puis « base × hauteur » est écrit dans l'indice de `hauteur` ; le milieu D est donné en coordonnées.

## 2. La chaîne des idées

1. **Énigme.** Un tabouret à trois pieds boite-t-il ?
2. **Il manque la normale.** Trois points donnent deux vecteurs du plan ; il en faut un perpendiculaire aux deux.
3. **Le fabriquer.** Le produit vectoriel, composante par composante. Le contrôle, deux produits scalaires nuls, trouve l'erreur de la ligne du milieu.
4. **S'il est nul**, les points sont alignés : pas de plan.
5. **Sa longueur** est une aire. Le triangle en est la moitié.
6. **Une aire donne une hauteur** : la distance d'un point à une droite.
7. **La copie.** 2022 normale commentée ; 2023 normale, que l'élève mène.

## 3. La figure-clé : le parallélogramme et le vecteur qui se dresse

Scène `dresse` : copie adaptée de `mobile`, décor `biais` (`particule-chargee-scenes-a.js`) : un plan horizontal en perspective, deux vecteurs dans ce plan, un troisième perpendiculaire, avec ses équerres. Même dessin que la force magnétique en PC : même geste, autre nom.

| Paramètre | Ce qu'il fait |
|---|---|
| `th` | 0 à 180° : l'angle entre $\vec u$ (fixe) et $\vec v$ ; l'élève fait tourner $\vec v$ |
| `par` | 0 à 1 : le parallélogramme se remplit |
| `w` | 0 à 1 : $\vec u \wedge \vec v$ se dresse ; sa longueur suit l'aire |
| `inv` | 0 ou 1 : l'ordre $\vec v \wedge \vec u$, vers le bas |
| `diago` | 0 à 1 : la diagonale coupe le parallélogramme en deux triangles |
| `haut` | 0 à 1 : la hauteur issue de B sur (AC) |

**À écrire** (la scène source est figée) : l'angle `th` piloté par l'élève, le remplissage, la bascule `inv`, la diagonale et la hauteur ; un décor `tabouret` (sol, trois pieds, quatre pieds). Pas de type de scène nouveau.

**Garde (M9)** : `w` 0 avant la réponse de `dresse` ; `inv` 0 avant `ordre` ; `th` bloqué à 60° avant `colineaires`.
**Exactitude** : l'aire dessinée en perspective n'est pas l'aire vraie ; une petite vue de dessus, en vraie grandeur, est liée à la scène dès `longueur` (M2).
**Mouvement réduit** : trois états (60°, 30°, 0°). **À 390 px** : la vue de dessus passe dessous.

| Scène | Copiée de | Étapes |
|---|---|---|
| `dresse` | `mat` de la leçon 1 (elle-même tirée de `mobile`, décor `biais`) ; décor `tabouret` | `savoir` à `ordre`, `colineaires`, `longueur` |
| `composantes` | `table` (`respiration-fermentation-scenes-a.js`) : trois lignes, deux colonnes ; la ligne calculée se masque | `premiere`, `milieu`, `alignes`, `rappel`, `trois-points`, `bac-copie`, `seul-milieu` |
| `coupe` | celle de la leçon 1 ; décors `aire` (vraie grandeur), `glisse`, `perce`, `carre` | `rectangle`, `moitie`, `hauteur`, `quel-point`, `droite-sphere`, `bac-tangent`, `bac-tangente`, `bac-distance` |
| `table` | celle de la leçon 1 | `controle`, `distance-droite`, `bac-geste`, `seul-aire`, `seul-pied`, `seul-rayon` |
| `tranche` | la scène de la leçon 1, avec un second plan parallèle | `seul-contact`, `seul-distance`, `seul-paralleles` |
| `end` | `complexes-3-scenes-c.js` | `fin` |

**Outils** (`produit-vectoriel-outils.js`) : `vect(u,v)`, `norme`, `planTrois(A,B,C)`, `aireTri(A,B,C)`, `distDroite(M,A,u)`, et ceux de la leçon 1. Chaque `vect` affiché est contrôlé par deux produits scalaires.

## 4. Les 32 étapes

P = pari ; Q = question, second essai après l'indice ; D = dérivation. ✓ la bonne ; C1 à C10 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `dresse` : un plan et son vecteur normal $\vec n$(1 ; 2 ; 1) ; le point A(3 ; 0 ; 1).
- Texte : « Un plan passe par A(3 ; 0 ; 1). » « Son vecteur normal est $\vec n$(1 ; 2 ; 1). » « Quelle est son équation ? »
- ✓ « x + 2y + z − 4 = 0 » : « Oui : 1(x − 3) + 2y + 1(z − 1) = 0. »
- ✗ « 3x + z − 4 = 0 » (C1) : « Tu as mis le point à la place de la normale. » Indice : « Quels nombres se placent devant x, y, z ? »
- ✗ « x + 2y + z + 4 = 0 » : « Remplace par A : 3 + 0 + 1 + 4 ne fait pas 0. » Indice : « Remplace x, y, z par ceux de A. »

### Partie 1. Trois points

**2. `tabouret`, P**
- Scène : `dresse` : un sol irrégulier ; un tabouret à trois pieds, une chaise à quatre pieds.
- Texte : « Boiter, c'est avoir un pied en l'air. » « Sur un sol irrégulier, une chaise à quatre pieds peut boiter. » « Et un tabouret à trois pieds ? »
- « Il boite aussi, parfois » : « Trois bouts de pied sont toujours dans un même plan : aucun ne reste en l'air. »
- « Il ne boite jamais » (`vrai`) : « Oui : trois points non alignés sont dans un plan, et un seul. »
- « Cela dépend de la longueur des pieds » : « Des pieds inégaux le font pencher, pas boiter. »
- Après : « Au bac, on te donne trois points et, le plus souvent, l'équation du plan (ABC). À toi de la démontrer. »

**3. `deux-conditions`, Q**
- Scène : `dresse` : le plan, A, B, C, $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ; pas de normale.
- Texte : « Un point du plan, tu en as trois. » « Il manque un vecteur normal $\vec n$. » « À quoi doit-il être orthogonal ? »
- ✓ « À $\overrightarrow{AB}$ et à $\overrightarrow{AC}$ » : « Oui : deux directions du sol suffisent pour planter le mât droit. »
- ✗ « À $\overrightarrow{AB}$ seulement » (C2) : « Un mât orthogonal à (AB) peut encore pencher. » Indice : « Si le mât penche vers l'arrière, reste-t-il orthogonal à $\overrightarrow{AB}$ ? »
- ✗ « À $\overrightarrow{OA}$ et à $\overrightarrow{OB}$ » (C1) : « L'origine O n'est pas forcément dans le plan. » Indice : « Quels vecteurs sont couchés dans le plan ? »

### Partie 2. Deux vecteurs, un troisième

**4. `dresse`, P** · figure-clé
- Scène : `dresse` : $\vec u$ et $\vec v$ dans un plan horizontal, à 60° ; pas de troisième vecteur.
- Texte : « Deux vecteurs $\vec u$ et $\vec v$ sont couchés dans un plan. » « On cherche des vecteurs non nuls, orthogonaux aux deux à la fois. » « Combien y en a-t-il ? »
- « Un seul » : « Le mât en est un. Un mât deux fois plus haut en est un autre. »
- « Deux, de sens opposés » : « Vers le haut et vers le bas, oui. Mais chaque sens en contient beaucoup : des courts et des longs. »
- « Une infinité » (`vrai`) : « Oui, tous sur la même verticale : vers le haut ou vers le bas, courts ou longs. »
- Après : l'un d'eux se dresse, avec ses deux équerres : « $\vec u \wedge \vec v$, le **produit vectoriel** ».

**5. `ordre`, P** · tag « Dublin, 1843 »
- Scène : $\vec i$, $\vec j$ dans le plan ; $\vec i \wedge \vec j = \vec k$, vers le haut.
- Texte : « À Dublin, en 1843, Hamilton trouve une multiplication qui donnera le produit vectoriel. » « Il échange les deux facteurs, et regarde le résultat. » « Si $\vec i \wedge \vec j = \vec k$, que vaut $\vec j \wedge \vec i$ ? »
- « $\vec k$ aussi » (C3) : « C'est vrai des nombres : 2 × 3 = 3 × 2. Ici, l'ordre change le sens. »
- « $-\vec k$ » (`vrai`) : « Oui : même direction, même longueur, sens opposé. »
- « $\vec 0$ » (C3) : « Il reste orthogonal aux deux. Seul son sens change. »
- Après : le vecteur bascule vers le bas. « $\vec v \wedge \vec u = -(\vec u \wedge \vec v)$. Les deux sont normaux au plan. »

**6. `premiere`, D, l'élève choisit la ligne** · scène `composantes`
- Scène : $\vec u$(1 ; 2 ; 3) et $\vec v$(2 ; 1 ; 4) en deux colonnes ; la ligne des x est cachée ; aucune diagonale.
- Texte : « Dans un repère orthonormé direct, on calcule $\vec u \wedge \vec v$ ligne par ligne. » « Pour la première composante, on **cache la première ligne**. » « On croise : le produit en descendant, moins le produit en montant. »
- ✓ « 2×4 − 3×1 » : « Oui : 8 − 3 = 5. »
- ✗ « 3×1 − 2×4 » (C4) : « Tu as commencé en montant : tu trouves −5. » Indice : « Pars de l'étage du haut, à gauche. »
- ✗ « 2×1 − 3×4 » (C5) : « Tu as multiplié sans croiser. » Indice : « Relie par une diagonale : 2 avec quel nombre ? »

**7. `milieu`, Q** · scène `composantes`
- Scène : les mêmes colonnes ; une copie : « 2×4 − 3×1 = 5 », « 1×4 − 3×2 = −2 », « 1×1 − 2×2 = −3 » ; $\vec w$(5 ; −2 ; −3).
- Texte : « Un élève fait les trois lignes de la même façon et trouve $\vec w$(5 ; −2 ; −3). » « Contrôle : $\vec u \cdot \vec w$ = 5 − 4 − 9 = −8. Il fallait 0. » « Un seul signe est faux. Quelle composante corriges-tu ? »
- ✓ « La deuxième » : « Oui : avec 2, on a 5 + 4 − 9 = 0, et avec $\vec v$ : 10 + 2 − 12 = 0. »
- ✗ « La première » (C4) : « Avec −5 : −5 − 4 − 9 ne fait pas 0. » Indice : « Change un signe à la fois, et refais le contrôle. »
- ✗ « La troisième » (C4) : « Avec 3 : 5 − 4 + 9 ne fait pas 0. » Indice : « Change un signe à la fois, et refais le contrôle. »
- Après : « **La ligne du milieu commence par le bas** : 3×2 − 1×4 = 2. » « Deux produits scalaires nuls : garde ce contrôle. Il vérifie la direction, pas le sens ni la longueur. »

**8. `colineaires`, P** · figure-clé, geste de l'élève après la réponse
- Scène : `dresse`, $\vec v$ à 60°, le vecteur dressé.
- Texte : « On referme l'angle : $\vec v$ tourne vers $\vec u$, de 60° à 0°. » « Que devient le vecteur dressé ? »
- « Il garde sa longueur » (C6) : « Fais tourner $\vec v$ : plus l'angle se ferme, plus il raccourcit. »
- « Il raccourcit, puis devient nul » (`vrai`) : « Oui : alignés, les deux vecteurs ne fixent plus un plan. »
- « Il se couche sur $\vec u$ » (C2) : « Il reste orthogonal à $\vec u$, donc vertical. »
- Après : l'élève referme l'angle. « Contrôle : (1 ; 2 ; 3) et (2 ; 4 ; 6) donnent (0 ; 0 ; 0). »

**9. `alignes`, Q**
- Scène : `composantes` : $\overrightarrow{AB}$(1 ; 2 ; −1), $\overrightarrow{AC}$(−2 ; −4 ; 2).
- Texte : « Trois points A, B, C. » « On te donne ces deux vecteurs. » « Que peux-tu dire des trois points ? »
- ✓ « Ils sont alignés » : « Oui : $\overrightarrow{AC} = -2\overrightarrow{AB}$, et $\overrightarrow{AB} \wedge \overrightarrow{AC} = \vec 0$. »
- ✗ « Ils forment un triangle rectangle en A » (C7) : « Il faudrait un produit **scalaire** nul. Ici, il vaut −12. » Indice : « Calcule la première composante de $\overrightarrow{AB} \wedge \overrightarrow{AC}$. »
- ✗ « Ils définissent un plan et un seul » (C6) : « Le tabouret aurait ses trois pieds sur une ligne : il bascule. » Indice : « Compare les coordonnées des deux vecteurs. »
- Après : « $\overrightarrow{AB} \wedge \overrightarrow{AC} \neq \vec 0$ : A, B, C ne sont pas alignés. Le bac 2023 le demande, au rattrapage. »

### Partie 3. Sa longueur

**10. `longueur`, P** · figure-clé, geste de l'élève après la réponse
- Scène : `dresse` et la vue de dessus ; $\vec u$ et $\vec v$ de longueurs 4 et 3, à 30° ; le parallélogramme tracé.
- Texte : « Les longueurs de $\vec u$ et $\vec v$ ne changent pas : 4 et 3. » « On ouvre l'angle, de 30° à 150°. » « Quand le vecteur dressé est-il le plus long ? »
- « À 30° » (C6) : « Souviens-toi : quand l'angle se ferme, il raccourcit. »
- « À 90° » (`vrai`) : « Oui. Regarde le parallélogramme : lui aussi est alors le plus grand. »
- « À 150° » (C6) : « À 180°, les vecteurs sont encore alignés : il raccourcit déjà. »
- Après : l'élève ouvre l'angle ; le vecteur et le parallélogramme grandissent et diminuent ensemble.

**11. `rectangle`, Q**
- Scène : la vue de dessus à 90° ; $\vec u$(4 ; 0 ; 0), $\vec v$(0 ; 3 ; 0).
- Texte : « Calculons : $\vec u \wedge \vec v$ = (0 ; 0 ; 12). » « Sa longueur est 12. » « À quoi ce nombre est-il égal, sur la figure ? »
- ✓ « À l'aire du rectangle » : « Oui : 4 × 3 = 12. »
- ✗ « Au périmètre du rectangle » : « Il vaut 14. » Indice : « Calcule-le : 4 + 3 + 4 + 3. »
- ✗ « Au produit scalaire $\vec u \cdot \vec v$ » (C7) : « Il est nul : les vecteurs sont à angle droit. » Indice : « Que vaut le produit scalaire à angle droit ? »
- Après : « C'est vrai à tout angle : ‖$\vec u \wedge \vec v$‖ = **aire du parallélogramme**. »

**12. `moitie`, Q**
- Scène : un parallélogramme construit sur $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ; pas de diagonale.
- Texte : « ‖$\overrightarrow{AB} \wedge \overrightarrow{AC}$‖ = 20. » « Quelle est l'aire du **triangle** ABC ? »
- ✓ « 10 » : « Oui : la diagonale coupe le parallélogramme en deux triangles de même aire. »
- ✗ « 20 » (C8) : « C'est le parallélogramme entier. » Indice : « Trace [BC] : combien de triangles ? »
- ✗ « 40 » (C8) : « Tu as multiplié par 2. Le triangle est plus petit que le parallélogramme. » Indice : « Trace [BC] : combien de triangles ? »
- Après : « Aire(ABC) = ½ ‖$\overrightarrow{AB} \wedge \overrightarrow{AC}$‖ »

**13. `hauteur`, Q**
- Scène : le même parallélogramme, d'aire 20 ; AC = 5, AB = 6 ; la hauteur issue de B en pointillé, sans nombre.
- Texte : « Le parallélogramme a pour aire 20. Sa base AC mesure 5. » « Quelle est la distance de B à la droite (AC) ? »
- ✓ « 4 » : « Oui : c'est la hauteur, et 5 × 4 = 20. »
- ✗ « 6 » (C9) : « C'est AB, un chemin penché. La distance se mesure à angle droit. » Indice : « Quelle longueur, sur la figure, est cette distance ? »
- ✗ « 2 » (C8) : « Tu as pris l'aire du triangle, puis oublié son ½. » Indice : « Aire du parallélogramme = base × hauteur. »
- Après : « $d(M,(D)) = \dfrac{\lVert\overrightarrow{AM} \wedge \vec u\rVert}{\lVert\vec u\rVert}$, avec A sur (D) et $\vec u$ sa direction. »

**14. `rappel`, Q, « Vérifie »**
- Scène : `composantes` : $\vec u$(1 ; 0 ; 2), $\vec v$(0 ; 1 ; 1), aucune ligne masquée.
- Texte : « Pause. Sans regarder en arrière. » « $\vec u$(1 ; 0 ; 2) et $\vec v$(0 ; 1 ; 1). » « Que vaut $\vec u \wedge \vec v$ ? »
- ✓ « (−2 ; −1 ; 1) » : « Oui. Contrôle : −2 + 0 + 2 = 0, et 0 − 1 + 1 = 0. »
- ✗ « (−2 ; 1 ; 1) » (C4) : « Contrôle avec $\vec v$ : 0 + 1 + 1 = 2, pas 0. Le signe du milieu. » Indice : « Vérifie avec $\vec v$. »
- ✗ « (0 ; 0 ; 2) » (C5) : « Tu as multiplié ligne par ligne. » Indice : « Cache une ligne, croise les deux autres. »

### Partie 4. S'en servir

**15. `trois-points`, Q**
- Scène : A(1 ; 0 ; 0), B(0 ; 2 ; 0), C(0 ; 0 ; 2) ; $\overrightarrow{AB}$(−1 ; 2 ; 0), $\overrightarrow{AC}$(−1 ; 0 ; 2).
- Texte : « On calcule : $\overrightarrow{AB} \wedge \overrightarrow{AC}$ = (4 ; 2 ; 2). » « On veut un vecteur normal au plan (ABC), aussi simple que possible. » « Lequel prends-tu ? »
- ✓ « (2 ; 1 ; 1) » : « Oui : la moitié de (4 ; 2 ; 2), même direction. »
- ✗ « (−1 ; 2 ; 0) » (C1) : « C'est $\overrightarrow{AB}$ : il est couché dans le plan. » Indice : « Quel vecteur est orthogonal au plan ? »
- ✗ « (1 ; 0 ; 0) » (C1) : « Ce sont les coordonnées de A, un point du plan. » Indice : « Quel vecteur est orthogonal au plan ? »
- Après : « 2(x − 1) + y + z = 0, soit 2x + y + z − 2 = 0. »

**16. `controle`, Q**
- Scène : une copie : 2x − y + z − 2 = 0, et les trois points A(1 ; 0 ; 0), B(0 ; 2 ; 0), C(0 ; 0 ; 2).
- Texte : « Une autre copie, sur les mêmes points, a une faute de signe au milieu. » « Elle trouve 2x − y + z − 2 = 0. » « Quel point révèle la faute ? »
- ✓ « B » : « Oui : −2 − 2 = −4, pas 0. »
- ✗ « A » : « 2 − 2 = 0 : A vérifie cette équation, puisque la copie est partie de A. » Indice : « Mets chaque point dans l'équation. »
- ✗ « C » : « 2 − 2 = 0 : C la vérifie aussi. » Indice : « Mets chaque point dans l'équation. »
- Après : « Contrôle **les trois points**. S'ils vérifient l'équation, elle est juste : un seul plan passe par trois points non alignés. »

**17. `quel-point`, Q**
- Scène : `coupe` : une droite (D), deux de ses points A et A′, A′ plus loin de M ; un point M ; le parallélogramme construit sur A.
- Texte : « Dans la formule, A est un point de la droite (D). » « Tu en choisis un autre, A′, plus loin de M. » « Que devient la distance trouvée ? »
- ✓ « Elle reste la même » : « Oui : le parallélogramme penche plus, mais il garde sa base et sa hauteur. »
- ✗ « Elle grandit, comme A′M » (C9) : « A′M grandit. La distance à la droite est la hauteur, pas A′M. » Indice : « Où se lit la hauteur, sur la figure ? »
- ✗ « Elle diminue, comme l'angle » (C6) : « L'angle se ferme, mais A′M s'allonge. » Indice : « Où se lit la hauteur, sur la figure ? »
- Après : le parallélogramme glisse de A à A′. « Prends le point le plus simple. »

**18. `distance-droite`, Q** · tag « Sciences expérimentales, 2017 rattrapage » · question 2 b) (0,75)
- Scène : `table` : Ω(1 ; 1 ; 1), le centre d'une sphère de rayon 2 ; (Δ) passe par A(1 ; −2 ; 2), direction $\vec u$(0 ; 1 ; −1).
- Texte : « Le sujet demande si la droite (Δ) coupe la sphère. » « $\overrightarrow{\Omega A}$(0 ; −3 ; 1), donc $\overrightarrow{\Omega A} \wedge \vec u$ = (2 ; 0 ; 0). » « Quelle est la distance de Ω à (Δ) ? »
- ✓ « √2 » : « Oui : 2/‖$\vec u$‖ = 2/√2 = √2. »
- ✗ « 2 » (C8) : « C'est l'aire du parallélogramme. On la divise par la base, ‖$\vec u$‖. » Indice : « Aire = base × hauteur. Quelle est la base ? »
- ✗ « √10 » (C9) : « C'est ΩA, un chemin penché. » Indice : « Aire = base × hauteur. Quelle est la base ? »
- Après, la phrase du sujet : « « Montrer que $\lVert\overrightarrow{\Omega A}\wedge\vec u\rVert=\sqrt2\,\lVert\vec u\rVert$ » : c'est ce que tu viens de faire. »

**19. `droite-sphere`, Q** · la suite de la question
- Scène : `coupe` : la sphère de rayon 2 en coupe, sans la droite ; « d(Ω,(Δ)) = √2 ».
- Texte : « La distance du centre à la droite est √2. Le rayon est 2. » « Que partagent la droite (Δ) et la sphère ? »
- ✓ « Deux points » : « Oui : √2 < 2, la droite traverse. »
- ✗ « Un cercle » (C10) : « C'est un plan qui coupe en cercle. Une droite entre, puis sort. » Indice : « Une aiguille traverse une orange : que perce-t-elle ? »
- ✗ « Un seul point » (C10) : « Il faudrait une distance égale au rayon. » Indice : « √2 est-il plus petit que 2 ? »
- Après : la droite apparaît. « Distance égale à R : tangente. Plus grande que R : aucun point. »

### Partie 5. Au bac : à toi

**20. `bac-geste`, Q** · tag « Sciences expérimentales, 2022 normale »
- Scène : l'énoncé, mot pour mot : « Dans l'espace rapporté à un repère orthonormé direct $(O;\vec{i},\vec{j},\vec{k})$, on considère les points $A(0,1,1)$, $B(1,2,0)$ et $C(-1,1,2)$ » ; « Montrer que $\overrightarrow{AB} \wedge \overrightarrow{AC} = \vec{i} + \vec{k}$ ».
- Texte : « Cet exercice vaut 3 points. » « Quel est le premier geste ? »
- ✓ « Écrire les coordonnées de $\overrightarrow{AB}$ et $\overrightarrow{AC}$ » : « Oui : arrivée moins départ. (1 ; 1 ; −1) et (−1 ; 0 ; 1). »
- ✗ « Croiser les coordonnées de A, B et C » (C1) : « On croise des **vecteurs**, pas des points. » Indice : « Quels vecteurs sont dans la formule ? »
- ✗ « Calculer les longueurs AB et AC » : « Une longueur ne donne pas de composante. » Indice : « Que mets-tu dans les deux colonnes ? »

**21. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · questions 1 et 2 (1,25)
- Scène : `composantes` : la copie s'écrit ; à droite, la raison ; la troisième composante est vide.
- Texte : « Suis la copie. » « Avant chaque calcul, dis-toi quelle ligne est cachée. » « Quelle est la troisième composante ? »
- Lignes : « $\overrightarrow{AB}$(1 ; 1 ; −1), $\overrightarrow{AC}$(−1 ; 0 ; 1) » ; « 1×1 − (−1)×0 = 1 » ; « (−1)×(−1) − 1×1 = 0 » (la ligne du milieu commence par le bas ; ici elle est nulle, et une erreur de signe ne se verrait pas) ; **la ligne à choisir** ; « $\vec i + \vec k$ est normal à (ABC) : x + z + d = 0 ; avec A, d = −1 » ; « (S) : (x − 1)² + (y − 1)² + (z − 2)² = 2 ».
- ✓ « 1×0 − 1×(−1) » : « Oui : 0 + 1 = 1. »
- ✗ « 1×0 − 1×1 » (C4) : « La première coordonnée de $\overrightarrow{AC}$ est −1. » Indice : « Cache la dernière ligne, et relis les signes. »
- ✗ « 1×(−1) − 1×0 » (C4) : « Seule la ligne du milieu commence par le bas. » Indice : « Pour la dernière ligne, par où commence-t-on ? »

**22. `bac-tangent`, Q** · question 3 (0,5)
- Scène : `coupe`, décor `carre` : le plan y = 1, qui contient Ω, A, C et D, à l'échelle ; la trace de (ABC), le cercle, sans rayon tracé.
- Texte : « « Montrer que le plan $(ABC)$ est tangent à la sphère $(S)$ au point $A$ » » « d(Ω,(ABC)) = |1 + 2 − 1|/√2 = √2 = R : le plan est tangent. » « Pourquoi le point de contact est-il A ? »
- ✓ « Parce que ΩA = √2 » : « Oui : A est dans le plan, et à la distance R du centre. Il est donc sur la sphère. »
- ✗ « Parce que A est dans (ABC) » : « B et C y sont aussi. » Indice : « Que doit vérifier un point de contact, en plus d'être dans le plan ? »
- ✗ « Parce que AC = √2 » : « C'est vrai, mais cette longueur ne part pas du centre. » Indice : « De quel point mesure-t-on un rayon ? »

**23. `bac-tangente`, Q** · question 4 a) et 4 b) (0,25 + 0,5)
- Scène : `coupe`, décor `carre`, sans la droite ; la réponse à 4 a) : x = −1 + t ; y = 1 ; z = 2 + t.
- Texte : « « Montrer que la droite $(\Delta)$ est tangente à la sphère $(S)$ en un point $D$ dont on déterminera les coordonnées » » ; deux lignes de calcul : (t − 2)² + 0 + t² = 2 ; 2(t − 1)² = 0. « Une seule solution : la droite est tangente. Quel est le point D ? »
- ✓ « (0 ; 1 ; 3) » : « Oui : t = 1 dans les trois lignes. »
- ✗ « (1 ; 0 ; 1) » (C1) : « C'est le vecteur directeur. » Indice : « Calcule x, y, z avec la valeur de t. »
- ✗ « (−2 ; 1 ; 1) » : « C'est t = −1. » Indice : « Pour quel t le carré est-il nul ? »

**24. `bac-distance`, Q** · question 4 c) (0,5)
- Scène : `coupe`, décor `carre` : (Δ), C sur (Δ), A à côté ; $\overrightarrow{AC}$(−1 ; 0 ; 1).
- Texte : « « Calculer le produit scalaire $\overrightarrow{AC} \cdot (\vec{i} + \vec{k})$, puis en déduire la distance $d(A,(\Delta))$ » » « Le produit scalaire vaut −1 + 0 + 1 = 0. » « Et la distance ? »
- ✓ « √2 » : « Oui : (AC) est perpendiculaire à (Δ) en C. La distance est AC : inutile d'employer la formule. »
- ✗ « 0 » (C7) : « C'est le produit scalaire. A n'est pas sur (Δ). » Indice : « Quel angle font (AC) et (Δ) ? »
- ✗ « √2/2 » (C8) : « Aucune aire à couper en deux ici. » Indice : « Quel point de (Δ) est le plus proche de A ? »

**25. `seul-milieu`, Q** · tag « Sciences expérimentales, 2023 normale » · question 1 a) (0,25)
- Scène : l'énoncé, mot pour mot : « Dans l'espace rapporté à un repère orthonormé direct $(O,\vec{i},\vec{j},\vec{k})$, on considère les points $A(0,1,4)$, $B(2,1,2)$, $C(2,5,0)$ et $\Omega(3,4,4)$. » ; « Montrer que $\overrightarrow{AB} \wedge \overrightarrow{AC} = 4\left(2\vec{i} + \vec{j} + 2\vec{k}\right)$ ».
- Texte : « À toi. Calcule d'abord sur ta feuille. » « $\overrightarrow{AB}$(2 ; 0 ; −2), $\overrightarrow{AC}$(2 ; 4 ; −4). » « Quelle ligne est celle du milieu ? »
- ✓ « (−2)×2 − 2×(−4) » : « Oui : 4. Avec 8 en haut et 8 en bas : 4(2 ; 1 ; 2). »
- ✗ « 2×(−4) − (−2)×2 » (C4) : « La ligne du milieu commence par le bas. » Indice : « Cache la ligne du milieu : par où commence-t-on ? »
- ✗ « 2×2 − (−2)×(−4) » (C5) : « Tu as multiplié sans croiser. » Indice : « Relie par une diagonale : −2 avec quel nombre ? »

**26. `seul-aire`, Q** · question 1 b) (0,5)
- Scène : $\overrightarrow{AB} \wedge \overrightarrow{AC}$ = 4(2 ; 1 ; 2) ; $\overrightarrow{AC}$(2 ; 4 ; −4).
- Texte : « « En déduire l'aire du triangle $ABC$ et la distance $d(B,(AC))$ » » « Que trouves-tu ? »
- ✓ « 6, puis 2 » : « Oui : la norme est 4 × 3 = 12, sa moitié 6 ; puis 12 divisé par AC = 6. »
- ✗ « 12, puis 2 » (C8) : « 12 est l'aire du parallélogramme. » Indice : « Quelle part du parallélogramme est le triangle ? »
- ✗ « 6, puis 1 » (C8) : « Pour la distance, on divise l'aire du **parallélogramme** par la base. » Indice : « Aire du parallélogramme = AC × hauteur. »

**27. `seul-pied`, Q** · question 2 (0,25 + 0,5)
- Scène : `table` : D(1 ; 3 ; 2), milieu de [AC] ; « « Vérifier que $\overrightarrow{D\Omega} = \dfrac{1}{4}\left(\overrightarrow{AB} \wedge \overrightarrow{AC}\right)$ » » : (2 ; 1 ; 2), c'est fait.
- Texte : « « En déduire que $d(\Omega,(ABC)) = 3$. » » « D est dans le plan, et DΩ = 3. » « Pourquoi la distance de Ω au plan est-elle DΩ ? »
- ✓ « (DΩ) est perpendiculaire au plan (ABC) » : « Oui : D est le pied de la perpendiculaire issue de Ω. »
- ✗ « D est le milieu du segment [AC] » : « Un milieu n'a aucune raison d'être le point le plus proche de Ω. » Indice : « Quel point du plan est le plus proche de Ω ? »
- ✗ « D est le point de [AC] le plus proche de Ω » (C9) : « Sur [AC], oui. Il faut le plus proche dans tout le plan. » Indice : « Quel point du plan est le plus proche de Ω ? »

**28. `seul-rayon`, Q** · question 3 a) (0,5)
- Scène : « Soit $(S)$ la sphère d'équation $x^2 + y^2 + z^2 - 6x - 8y - 8z + 32 = 0$ ».
- Texte : « « Déterminer le centre et le rayon de la sphère $(S)$ » » « Que trouves-tu ? »
- ✓ « (3 ; 4 ; 4) et 3 » : « Oui : le centre est Ω, et R² = 9 + 16 + 16 − 32 = 9. »
- ✗ « (−3 ; −4 ; −4) et 3 » : « x² − 6x est le début de (x − 3)². » Indice : « Pour quel x le carré (x − 3)² est-il nul ? »
- ✗ « (3 ; 4 ; 4) et 9 » : « 9, c'est R². Il reste la racine. » Indice : « À droite de l'équation, est-ce R ou R² ? »

**29. `seul-contact`, Q** · question 3 b) (0,5)
- Scène : `tranche`, sans plan : la sphère de centre Ω et de rayon 3 ; « d(Ω,(ABC)) = 3 ».
- Texte : « « Montrer que le plan $(ABC)$ est tangent à la sphère $(S)$ en un point que l'on déterminera. » » « La distance est égale au rayon : il est tangent. » « En quel point ? »
- ✓ « En D » : « Oui : D est le pied de la perpendiculaire issue de Ω, et DΩ = 3. »
- ✗ « En B » : « B est dans le plan, mais ΩB = √14, plus que 3. » Indice : « Quel point du plan est à la distance 3 de Ω ? »
- ✗ « En Ω » (C10) : « Ω est le centre : il n'est pas dans le plan. » Indice : « Quel point du plan est à la distance 3 de Ω ? »

**30. `seul-distance`, Q** · question 4 (0,5), premier pas
- Scène : `tranche` : « « Soient $(Q_1)$ et $(Q_2)$ les deux plans parallèles à $(ABC)$ tels que chacun d'eux coupe $(S)$ suivant un cercle de rayon $\sqrt{5}$ » » ; R = 3.
- Texte : « Le rayon du cercle est donné. » « À quelle distance de Ω sont ces deux plans ? »
- ✓ « 2 » : « Oui : d² = R² − r² = 9 − 5. »
- ✗ « √14 » : « d serait plus grand que R : aucun point commun. » Indice : « Dans le triangle rectangle, quel côté est l'hypoténuse ? »
- ✗ « 3 − √5 » : « Les longueurs se combinent par leurs carrés. » Indice : « Dans le triangle rectangle, quel côté est l'hypoténuse ? »

**31. `seul-paralleles`, Q** · question 4, fin
- Scène : (ABC) : 2x + y + 2z − 9 = 0 ; Ω(3 ; 4 ; 4) ; un plan parallèle : 2x + y + 2z + k = 0.
- Texte : « Un plan parallèle à (ABC) a la même normale : seule la constante k change. » « Il doit être à la distance 2 de Ω. » « Que vaut k ? »
- ✓ « −12 ou −24 » : « Oui : |18 + k|/3 = 2, donc 18 + k = 6 ou −6. Un plan de chaque côté de Ω. »
- ✗ « −16 ou −20 » : « Tu as oublié de diviser par ‖$\vec n$‖ = 3 : la distance serait 2/3. » Indice : « Écris la distance de Ω à ce plan, avec k. »
- ✗ « −7 ou −11 » : « Tu as décalé −9 de 2. Une distance se divise par ‖$\vec n$‖. » Indice : « Écris la distance de Ω à ce plan, avec k. »
- Après : « $(Q_1)$ : 2x + y + 2z − 12 = 0 et $(Q_2)$ : 2x + y + 2z − 24 = 0. »

### Partie 6. Bilan

**32. `fin`**
- Retour au tabouret : trois points, un plan, une normale.
- Quatre lignes : « Trois points : deux vecteurs, un produit vectoriel, une normale. » · « Contrôle : deux produits scalaires nuls. » · « Sa longueur : le parallélogramme. La moitié : le triangle. » · « Divisée par la base : la distance à la droite. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Point, vecteur du plan et normale confondus (`normal-vs-directeur`) | `trois-points` | `savoir`, `deux-conditions`, `bac-geste`, `bac-tangente` | G2, G6 |
| C2 | Orthogonal à un seul vecteur suffit ; $\vec u \wedge \vec v$ dans le plan | `deux-conditions` | `colineaires` | G1 |
| C3 | L'ordre ne compte pas | `ordre` | | G1 |
| C4 | Signe de la ligne du milieu (`produit-vectoriel-ordre-composantes`) | `milieu` | `premiere`, `rappel`, `bac-copie`, `seul-milieu` | G1 |
| C5 | Multiplier ligne par ligne | `premiere` | `rappel` | G1 |
| C6 | Vecteurs alignés : rien ne change (`colinearite-mal-testee`) | `colineaires` | `alignes`, `longueur`, `quel-point` | G5 |
| C7 | Produit scalaire et vectoriel confondus (`scalaire-vectoriel-confondus`) | `rectangle` | `alignes`, `bac-distance` | G3 |
| C8 | Le ½ oublié, ou mis partout (`aire-oubli-demi`) | `moitie` | `hauteur`, `distance-droite`, `seul-aire`, `bac-distance` | G3, G4 |
| C9 | La distance à la droite est la distance à un de ses points | `quel-point` | `hauteur`, `distance-droite`, `seul-pied` | G4 |
| C10 | Une droite coupe une sphère comme un plan (`secantes-comme-dans-le-plan`) | `droite-sphere` | `seul-contact` | G4 |

## 6. Au bac

- **Commenté** : 2022 N, exercice 1, entier (3 points).
- **Mené par l'élève** : 2023 N, exercice 1 (3 points), toutes les questions ; 2 a) est donnée comme faite. Le sujet donne $\overrightarrow{D\Omega}$ : l'élève n'a pas besoin de la formule de la distance. 2017 R, 2 b) sert dans la partie 4.
- Le produit vectoriel paraît dans 12 sessions sur 16 et ouvre 9 exercices. Quand le résultat est donné, le contrôle par produits scalaires permet de refaire le calcul jusqu'à tomber juste.
- L'aire est demandée en 2017 N et 2023 N ; la distance d'un point à une droite en 2017 R, 2022 N, 2023 N et 2025 N, et trois fois sur quatre sans la formule (un angle droit suffit : 2022 N, 2025 N ; l'aire : 2023 N). 2022 R, 1 a) à c), le demande sans le nommer : (ΩA) est perpendiculaire à (Δ), et ΩA = 3 = R.

## 7. Exercices générés (`exercices/produit-vectoriel.js`, tous `filieres: ['PC','SVT']`)

| Gabarit (ordre de la page) | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| `composantes` | 1 | 2.3.4 | Deux vecteurs entiers de −4 à 4 : le calcul d'une composante, le vecteur, puis l'ordre des facteurs ; une fois sur quatre avec un paramètre, comme 2025 N, 3 a) | C3, C4, C5 |
| `alignes` | 1 | 2.3.4 | Trois points alignés ou presque : une composante, la conclusion, un quatrième point à placer sur la droite | C6, C7 |
| `plan-trois-points` | 2 | 2.3.2 | Trois points : normale simplifiée, nombre seul, un quatrième point du plan | C1, C4 ; nombre seul au mauvais signe |
| `aire` | 2 | 2.3.1, 2.3.3 | Trois points, norme entière une fois sur deux : produit vectoriel, aire, distance d'un sommet à un côté | C3, C4, C8, C9 |
| `point-droite` | 2 | 2.3.3, 2.2.6 | Une droite, une sphère : produit vectoriel, distance du centre, position | C4, C8, C9, C10 |
| `type-bac` | 3 | toutes | Forme de 2019 N et 2023 N : produit vectoriel, plan, distance, cercle ou point de contact, puis une question (aire, distance, plans parallèles) | tous |

Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre (SExp 50/35/15) ; la séance tire selon ces poids.
Rejets : une composante du milieu nulle dans G1 (elle cache C4) ; trois points alignés dans G2, G3 et G6 ; une norme en radical de plus de deux chiffres ; un plan qui passe par O dans G2 (la constante nulle cache l'erreur).

## 8. Contrôles, histoire, points non sourcés

**Recalculé par script** : (1 ; 2 ; 3) ∧ (2 ; 1 ; 4) = (5 ; 2 ; −3) et ses deux contrôles ; −8 avec le signe faux ; (4 ; 0 ; 0) ∧ (0 ; 3 ; 0) = (0 ; 0 ; 12) ; (−2 ; −1 ; 1) ; (4 ; 2 ; 2) ; 2022 N : (1 ; 0 ; 1), √2, D(0 ; 1 ; 3), √2 ; 2023 N : (8 ; 4 ; 8), 12, 6, 2, D(1 ; 3 ; 2), ΩB = √14, R = 3, k = −12 et −24 ; 2017 R : (2 ; 0 ; 0), √2 contre 2.

**Histoire : une place.** W. R. Hamilton, Dublin, 16 octobre 1843 : les quaternions, où ij = k et ji = −k [S : [lettres publiées par Trinity College Dublin](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Letters/BroomeBridge.html), [Wikipedia](https://en.wikipedia.org/wiki/History_of_quaternions), lus par extrait]. Le produit vectoriel en est tiré plus tard ; Gibbs et Heaviside l'isolent ; la bible donne 1901 (B5), la date de leurs premiers travaux est **[À VÉRIFIER]**. Cette phrase n'est pas à l'écran. L'étape dit « donnera », pas « invente le produit vectoriel ».

**Points ouverts.**
- La règle d'orientation (trois doigts, tire-bouchon) : une fiche, `repere-direct`. Aucun des sujets lus ne demande le sens du vecteur.
- 2025 R n'est pas confirmé sur un scan : il n'est pas cité.
- La notation « ∧ » est celle des sujets.

**Décidé par défaut.** La règle « cache une ligne » est la seule enseignée. En PC, la leçon sur la particule chargée montre la même figure : une phrase de `fin` y renvoie, en PC seulement.

**Fiches** : `produit-vectoriel`, `repere-direct`, `aire-parallelogramme`, `distance-point-droite`, `colineaires`, `hamilton`.

## 9. Critiques traitées (24 décembre 2026)

Deux critiques indépendantes, pédagogie et fidélité au bac ; chaque constat vérifié avant d'être suivi.
- **Suivi, bloquants** : nouvelles valeurs à `premiere` ; `milieu` et `verifier` fondues : le contrôle trouve l'erreur, la règle vient après ; les résultats ne sont plus dans les options de `seul-milieu` ; l'aire est constatée sur un calcul (`rectangle`) avant d'être énoncée ; valeurs distinctes à `moitie` et `hauteur` ; 2017 R se calcule ; 2023 N est mené en entier (`seul-pied`, `seul-rayon`).
- **Suivi** : `dresse` demande combien de vecteurs conviennent ; `trois-points` demande la normale ; l'élève choisit une ligne de `bac-copie` ; citation entière de 2.2.6 ; « repère orthonormé direct » ; décompte des sessions ; paramètre de 2025 N dans G1.
- **Suivi en partie** : la règle d'orientation reste en fiche : aucun sujet lu ne demande le sens du vecteur.

### Troisième critique, avant d'écrire (24 décembre 2026)
- **Réponses reconnaissables à leur forme**, refaites : `controle` (la preuve la plus longue était la bonne : l'élève cherche maintenant le point qui révèle une faute), `bac-tangent` (même défaut), `quel-point` (« Non » contre deux « Oui »), `bac-tangente` et `bac-distance` (options de formes différentes), `seul-pied`, `seul-paralleles` (une seule valeur contre deux).
- **Leurres que l'étape d'avant écartait** : « Aucun » à `dresse`, « + » à `premiere`, remplacés par une erreur réelle.
- **Une figure à l'échelle** pour 2022 N : Ω, A, C et D ont tous y = 1 ; ils sont dans un même plan de coupe, et ΩACD y est un carré de côté √2.
- **[À VÉRIFIER]** : 2017 R est relu sur son scan ; l'aire du parallélogramme n'est plus supposée acquise ; la date de Gibbs et de Heaviside n'est pas à l'écran.

### Écarts entre ce plan et la leçon écrite (24 décembre 2026)
- **`tabouret`** : les trois options ont la même forme (« Il boitera, à certains endroits », « Il ne boitera à aucun endroit », « Il boitera si ses pieds sont inégaux »).
- **`savoir`** : « un vecteur normal », et non « son » : un plan en a une infinité, et `dresse` le demande.
- **`ordre`** : la multiplication de Hamilton n'est pas appelée produit vectoriel ; la fiche `hamilton` dit ij = k et ji = −k.
- **`seul-milieu`** : la question demande « la deuxième composante » ; « la ligne du milieu » livrait la règle.
- **`bac-tangent`** : le leurre « AC = √2 » donnait la réponse de `bac-distance`, deux étapes plus loin. Il devient « A est sur la droite (AC) », et la bonne réponse n'est plus la seule à porter un nombre.
- **`seul-pied`** : le retour dit pourquoi l'angle est droit (*DΩ⃗* est colinéaire au produit vectoriel).
- **`seul-paralleles`** : la figure nomme (Q₁), puis (Q₂) ; elle portait le nom de (ABC), qui est tangent.
- **`dresse`** : le plan est vu de l'autre côté ; sous l'angle d'abord choisi, *v⃗* se confondait avec le vecteur dressé entre 60° et 70°. Le curseur suit l'animation.
- **`bac-copie`** : la figure avance avec la copie (une ligne cachée, son calcul), au lieu de montrer d'emblée le deuxième calcul. L'équation de la sphère est dans la phrase qui l'annonce.
- **`seul-pied`** : la question est « Pourquoi la distance de Ω au plan est-elle DΩ ? ».
- **`alignes`** : l'indice du leurre « triangle rectangle » fait calculer le produit scalaire, et non une composante déjà nulle.
- **Un seul mot, « ligne »**, pour une ligne du tableau : « rangée » a disparu.
- **Exercices** : la bonne longueur n'est plus toujours au même rang parmi les trois options ; le contrôle proposé à l'élève démasque toujours l'erreur (il ne marche pas avec un vecteur dont le nombre du milieu est 0) ; la normale est toujours simplifiée, avec un premier nombre positif.
