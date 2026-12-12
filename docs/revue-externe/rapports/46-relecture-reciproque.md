# Relecture de /pilote/reciproque (tour 1)

Commit relu : 99ea098. Décompte : 8 bloquants (formule, bac-calc, bac-2-trace, bac-sm, bac-sm-taf, bac-sm-signe, bac-sm-fin, q3) plus les bloquants des exercices (4, 6, 8, iaf-borne), 14 à corriger côté écran et un grand nombre côté science et exercices, 4 à discuter.

## Bloquant

- **formule** : dans les boutons d'option (Archivo italique), le premier ′ ou ⁻ qui suit un `<i>f</i>` ou `<i>g</i>` est caché sous le crochet de la lettre : l'élève lit « (f⁻¹)′(y) = 1/f(f⁻¹(y)) » avec f au lieu de f′, et « f¹ » pour f⁻¹. Le DOM est juste ; la boîte du ′ commence au bord droit de la boîte du f, alors que l'encre du f déborde. Correction : correction italique (`.opt i{padding-right:.12em}`) puis capture à 2x. Preuve : reciproque-moteur.js:262-264 ; noyau.js:281.
- **bac-calc** : même perte du ′ : la bonne option s'affiche « f(2 + ln 3) = −(e^ln3 − 1)² = −4 ≠ 0 », faux. Correction : la même. Preuve : reciproque-moteur.js:344-346.
- **bac-2-trace** : les trois options finissent par « car g(1) = 0 » (g′ caché) ; la bonne dit « en (−2, 1) … car g(1) = 0 » alors que la ligne 2 pose g(1) = −2. Correction : la même. Preuve : reciproque-moteur.js:382-384.
- **bac-sm** : dans l'énoncé cité (bloc HTML en Archivo), f′ se lit f et f″ se lit f′. Correction : la même, appliquée aussi à `.rc-sujet` ; vérifier contre le sujet 2019. Preuve : reciproque-moteur.js:561-564, 568-570.
- **bac-sm-taf** : les options « f′(x) − f′(x0) = (x − x0) f″(c) » et « f″(c) = 0 et f′(x) = f′(x0) » sont décalées d'un cran ; la question dit « appliqué à f″ ». Correction : la même. Preuve : reciproque-moteur.js:581-583.
- **bac-sm-signe** : la question demande « la ligne de f‴ » mais les options s'affichent « f″(x) = 4(3 − x)e^−x > 0 » : le premier ′ est caché. Correction : la même. Preuve : reciproque-moteur.js:593-595.
- **bac-sm-fin** : avant la question « Quelle est la conclusion de 3-c ? », la scène trace la courbe de f″ sur [0, 1] (elle coupe l'axe vers 0,44) : la réponse se lit sur la figure. L'énoncé du sujet dit « En déduire que I(x0, f(x0)) est un point d'inflexion » : les deux leurres (« sans inflexion », « on ne peut rien conclure ») sont contredits par le sujet. f″ s'affiche aussi f′. Correction : à l'entrée, revenir à la courbe de f (bac19) et ne tracer f″ qu'à la révélation ; remplacer les leurres par des erreurs qui concluent aussi à l'inflexion avec un raisonnement faux (ex. « f″(x0) = 0 suffit »). Preuve : reciproque-moteur.js:597, 602, 564.
- **q3** : le ′ de g′ est caché : « g(1) = 0 donne une tangente verticale », et la bonne option semble tirer (g⁻¹)′(1) = 1 de g(0) = 1. Les leurres disent « g(1) = 0 » alors que la copie dit g′(1) = 0. Correction : la même. Preuve : reciproque-moteur.js:647-649.
- **exercice 4** (variante « pente ») : la pente m et le sens de variation de la question 2 sont tirés indépendamment ; la moitié des tirages se contredisent (pente négative et « strictement croissante »). Sur 500 graines, 42 des 78 tirages « pente ». Correction : `croit = m > 0` pour « pente » ; tirage libre pour « point ». Preuve : exercices/reciproque.js l.292-306, 294/331, 335-343.
- **exercice 6** (variante « diff ») : le leurre « f vérifie la conclusion : il existe c ∈ ]a ; b[ tel que f′(c) = 0 » est vrai chaque fois que f′ s'annule dans ]a ; b[ (57 des 116 tirages sur 500 graines) ; « f′(milieu) = 0 » est parfois vrai (5 tirages). Exemples : graine 4, x³ − 2x² − 3x sur [−2 ; 0] ; graine 20, x³ − x² − 2 sur [−2 ; 2]. Correction : écrire le leurre comme une application du théorème (« Rolle s'applique : il existe c … ») ; rejeter les tirages où f′(milieu) = 0, comme la branche poly (l.447) ; ou rejeter les cubiques dont f′ s'annule dans ]a ; b[. Preuve : l.459-466, 452, 466, 476.
- **exercice 8** : plusieurs leurres de « Que donne l'inégalité des accroissements finis » sont des inégalités vraies, plus faibles que la bonne : « ≤ e » (racine), « ≤ q − p » (inv), « ≤ k·w + 3 » (cube, toujours), « ≤ w » (cube, w = 1), « m ≤ f(b) − f(a) ≤ M » (deux, b = 3). Graines 1, 7, 14, 20. Correction : ne garder que des leurres faux ; calculer f(b) − f(a) dans le générateur et rejeter tout leurre qu'elle vérifie ; supprimer le leurre k·w + 3 ; reformuler la question (« avec le k trouvé, l'inégalité donne : »). Preuve : l.552, 561, 570, 579.
- **iaf-borne** : le leurre « √9,3 − 3 ≤ 0,3 » (« Tu as oublié la borne k ») est une inégalité vraie (0,0496 ≤ 0,3). Correction : reformuler « Avec k = 1/6, quelle majoration ? » ou remplacer par une borne fausse. Preuve : reciproque-moteur.js l.473, 477.

## À corriger

- **iaf-ecart** : la rétroaction de l'option 3 affiche du balisage brut (« u_n ≠ α », « u_n − α »). Écrire u<sub><i>n</i></sub> en HTML dans fb et indice. (reciproque-moteur.js:508-509)
- **bac-calc** : l'indice de « perte du signe » affiche « e^{x−2} » avec accolades brutes. Écrire e<sup><i>x</i>−2</sup>. (l.346)
- **bac-sm-suite** : la note « Ligne 3 : a_n et a … » et l'indice de l'option 2 affichent du balisage brut ; la scène reste un repère vide (−1 à 5) pendant toute l'étape. Écrire a<sub><i>n</i></sub> ; tracer f ou la toile, ou retirer le repère. (l.530, 541, 552)
- **bac-sm-signe** : indices avec « e^{−x} » brut ; même défaut dans l'indice de bac-sm l.570. Écrire e<sup>−<i>x</i></sup>. (l.570, 594, 595)
- **bac-2-trace** : la rétroaction du leurre 2 dit « le point de f … f⁻¹ » alors que l'étape parle de g ; la courbe de g traverse l'étiquette « y = x ». Remplacer f et FI par g et g⁻¹ ; déplacer l'étiquette. (l.383)
- **formule** : l'étiquette « pente m » est au bout de la tangente rouge, « pente 1/m » au bout de la courbe rouge ; la tangente noire n'a pas d'étiquette. Ancrer chaque étiquette au bout de sa tangente (ldx, ldy, scenes-a l.180-181).
- **bac-calc** : l'étiquette « pente −1/4 » coupe la courbe noire et n'est pas sur la tangente rouge ; les points de contact ne sont pas marqués ; les tangentes traversent « A(2,2) » ; le commentaire de la ligne 3 se répète. Marquer les points, replacer les étiquettes, supprimer la seconde moitié de la phrase. (scenes-a l.218 ; moteur l.339)
- **retour-cube** : à la révélation les axes s'échangent mais la courbe noire du volume garde son étiquette « (2 ; 8) » ; la droite V = 9 traverse « y = x » ; « (8 ; 2) » est à mi-chemin de son point. Estomper la courbe du volume et son étiquette ; coller (8 ; 2) à son point ; déplacer y = x. (scenes-a l.98, 389-390)
- **image-j** : l'étiquette « x = 1 » est posée sur l'axe des ordonnées ; même défaut à sens-pari. La placer à droite de la droite pointillée.
- **iaf-borne** : l'étiquette « pente 1/6 » est traversée par la tangente rouge et touche la courbe ; dans le panneau, « l' » reste seul en fin de ligne. Écarter l'étiquette ; souder « l’ » au mot. (scenes-a l.296 ; moteur l.473)
- **sav-test** (téléphone) : le titre (.pilote-titre, nowrap) déborde jusqu'à 428 px dans 390 : la page défile à l'horizontale. Sous 900 px, `white-space: normal; min-width: 0`, comme complexes.css:60. (reciproque.css:54-57)
- **fin** : à 390 px, les six lignes de « Ce que tu as compris » font environ 8 px et sont rognées à droite. Couper chaque ligne en deux ou passer le résumé dans le panneau HTML.
- **q3** : la bonne option est la plus longue, seule à porter le raisonnement chiffré. Donner à chaque leurre un calcul de même longueur, ou réduire la bonne à son verdict. (l.647-649)
- **rolle-fprime** : le titre « Rolle pour f″ » pousse vers le leurre « Rolle à d″ » (la fonction est d) ; à taf-nom, l'étiquette dit « f′(c) » pour s. Titrer « Rolle appliqué à d′ » et étiqueter « s′(c) ». (scenes-a l.254, 274)
- **exercice 1** : cas affine à I = [p ; q[, le leurre qui ferme la borne non atteinte porte « ouv » (« valeur atteinte pour une borne ouverte »), alors que l'erreur est inverse ; l'intervalle inversé [haut ; bas] porte la même mauvaise étiquette quand a > 0 ; homographique : [1 ; +∞[ porte « limite prise pour valeur atteinte » alors que 1 est la borne de I. Corriger : « lim » pour le leurre fermé, « ord » pour l'intervalle inversé, feedback dédié « 1 est la borne de I, pas une valeur de f ». (l.97-98, 112, 124, 133-137)
- **sav-test** : le rappel de la scène « savoir » dit « f strictement croissante sur [a ; b] : f([a ; b]) = [f(a) ; f(b)] » : faux sans continuité. Écrire « f continue et strictement croissante ». (scenes-a l.40)
- **bac-2** : le commentaire tire la stricte monotonie de la seule continuité. Écrire « g′ > 0 sur ]1, +∞[ et g continue sur [1, +∞[ : g est strictement croissante ». (l.361)
- **bac** : l'énoncé cité de 8-b omet « (O, i, j) » (fonction-exponentielle.md, 2020 Q8-b). Rétablir le texte exact. (l.317)
- **bac-calc** : la citation de 8-b est tronquée (« (O, i, j) », « de la fonction », remarque sur la bissectrice). La citer en entier ou marquer la coupure « […] ». (l.333)
- **bac-2** : la citation 7-b (répétée dans bac-2-trace) omet « (O, i, j) » (fonction-logarithme.md, 2021 Q7-b). Rétablir aux deux endroits. (l.359, 375)
- **q3** : la citation 2024 est reformulée : « Soit g la restriction de la fonction f sur l’intervalle I = ]−∞, 1] ». Citer mot pour mot. (l.643)
- **rolle-abs** : le texte ne dit jamais f(x) = |x| ; l'option juste donne une mauvaise causalité. Écrire « f(x) = |x| » ; « ne vaut jamais 0 : elle vaut −1 puis +1, et f n’est pas dérivable en 0 ». (l.413, 416)
- **rolle-1691** : « vaut pour toute fonction dérivable » (et rolle-nom « pour toute fonction ») est faux sans continuité ni f(a) = f(b). Compléter. (l.403, 408)
- **corde-pari** : étiquettes « f′(c) » pour la fonction s ; scène « rolle » : « f(a) = f(b) » pour le polynôme P. Écrire « s′(c) » et « P(1) = P(3) ». (scenes-a l.274, 241)
- **exercice 1** : variante affine, leurre aux bornes inversées écarté à vue et mal étiqueté. Le remplacer par une erreur plausible ; en semi-ouvert, étiqueter le leurre fermé « lim ». (l.97-98)
- **exercice 1** : variante homographique, feedback de [1 ; +∞[ sans rapport avec l'option ; la correction ne calcule ni f(q) ni la limite. Feedback propre ; ajouter les calculs. (l.112, 133-137)
- **exercice 2** : la branche croissante de x² + c n'est jamais tirée (le 3e leurre de domaine se confond avec I et fait rejeter le tirage) ; ce leurre porte « domaine I recopié » à tort. Prendre un autre 3e leurre ([−c ; +∞[, ]c ; +∞[) avec une étiquette exacte. (l.193, 195)
- **exercice 2** : la correction passe de y = f(x) à f⁻¹(x) sans la résolution, ni le choix du signe moins ; le leurre « ax − b » est étiqueté « signes changés ». Ajouter x² = y − c, x = −√(y − c) car x ∈ I ; étiquette propre. (l.163, 202-206)
- **exercice 4** (oblique) : la bonne réponse est la seule justifiée et la plus longue ; la correction est la même pour tous les tirages. Écrire la bonne réponse sur le modèle des autres ; compléter la correction avec les données du tirage et le sens de variation de f⁻¹. (l.327-328, 347-350)
- **exercice 4** (pente) : étiquettes croisées (−m porte « pente gardée », −1/m « mauvaise symétrie »). Créer « signe de la pente changé ». (l.306)
- **exercice 5** : le leurre 1/g′(b) s'affiche « 0,000 » ou « 0,001 » quand g′(b) > 720 (232 graines sur 500) ; deux étiquettes absentes de `erreurs`. Écrire `\dfrac{1}{gb}` ; ajouter les étiquettes. (l.35-37, 399, 406-407)
- **exercice 5** : question 1, la bonne option est la seule justifiée entre parenthèses. La retirer ou en mettre une au leurre. (l.389)
- **exercice 5** : pour p = 0, « (x)^{3} », « 2(x) », « 3(x)(x+2) » (148 graines sur 500 ; aussi exercices 6 et 7). Ne pas parenthéser x seul. (l.70, 371, 376, 445, 504)
- **exercice 6** : étiquettes croisées (poly : « Rolle refusé car f(a) = 0 » ; diff : « Rolle sans la dérivabilité ») ; la correction ne calcule ni f(a) ni f(b). Créer « dérivabilité d'un polynôme mise en doute » ; donner f(a) et f(b). (l.452, 466, 476)
- **exercice 7** : le titre « Rolle pour f″, puis le théorème sur f″ » oriente vers le leurre ; borne négative non protégée « [{-2} ; -1] ». Retitrer ; `br(q)` l.505 et 519.
- **exercice 8** : étiquettes qui ne correspondent pas aux feedbacks (cube « 0 », « 3w » ; racine 1/(2n²), n) ; la correction inv ne donne pas la valeur finale. Étiquettes « f′ mal dérivée », « f prise pour f′ », « |f′| prise au mauvais bout » ; finir par = nb(k(qq−pp)). (l.549, 558, 562, 567)
- **exercice 9** : si u₀ = 0, deux leurres disent « converge vers 0 » ; le leurre « la valeur de u₀ » est mal étiqueté. Remplacer par « diverge, car |u_n − α| ne fait que décroître » ; étiquette « premier terme pris pour la limite ». (l.635-636)
- **exercice 10** : pour a = 1, « −\dfrac{t}{1} » et « \dfrac{1}{1} » non simplifiés ; phrase agrammaticale « On a f′(x) = … croît sur … ». Écrire −t et 1/(1+t) − 1 ; « …, et f′ croît sur … ». (l.680-681, 686, 701)

## À discuter

- **pente-pari** : à la révélation, la tangente reflétée tourne de la pente 3 à la pente 1/3 ; à 1,5 s les étiquettes se doublent. Animer un pliage le long de y = x ou un fondu.
- **bac-sm-taf** : l'énoncé cité dit « appliquant le théorème des accroissements finis à f″ » ; le leurre « Rolle appliqué à f″ » est contredit par le sujet. Le remplacer par une erreur sur le TAF lui-même. (l.563, 582)
- **asymptote** : « Sa symétrique, pour la courbe de h⁻¹ : » n'a pas d'antécédent dans le texte. Écrire « La droite y = 2 est asymptote à la courbe de h. Sa symétrique… ». (l.214)
- **bac-2** : la ligne de dérivation g′ s'affiche au-dessus de l'énoncé. Placer l'énoncé avant.
- **rolle-1691** : « notre P′ » est une lecture moderne des « cascades » de Rolle. « ce que nous appelons aujourd’hui le polynôme dérivé ». (l.394)
- **expression** : « en PC et SVT, le bac ne demande pas f⁻¹(x) » généralise un sujet ; la bible (A3) n'a pas cette restriction. Citer le cadre SExp 2025 ou adoucir. (l.155)
- **exercice 7** : le leurre « f‴(c) = 0 » peut être vrai pour certains x ; rejeter les tirages où (p + q + s)/3 ∈ [p ; q], ou reformuler. (l.494-513)
- **exercice 10** : variante cube, t³ encadré par 0 < t³ < 3t³, évident sans le théorème. Prendre (1+t)³ − 1 sur [1 ; 1+t] ou supprimer. (l.688-696)
- **exercice 10** : l'énoncé donne déjà la monotonie de f′, ce qui désamorce « bornes inversées ». (l.701)
- **exercice 3** : question 2, la bonne option est la seule complétée (« avec a = f⁻¹(b) »). (l.270)
- **exercice 4** : variante asyv, borne négative non protégée « ]-1 ; +\infty[ ». br(a) ou itv(). (l.318)
- **exercice 2** : affine avec a < 0, « \dfrac{x-5}{-3} » : écrire −\dfrac{x−5}{3} ou \dfrac{5−x}{3}. (l.159)

## Ce qui n'a pas été vérifié

Écran : pilotes-fuites et pilotes-fuites-ecran ne relèvent aucun signalement. Les dix gabarits d'exercices ne sont pas regardés à l'écran ; gestes de cube-curseur et de pliage non essayés au serveur ; seules quatre bandes d'animation regardées (sens-pari, pente-pari, retour-cube révélation, bac-calc entrée) ; téléphone : seulement formule, bac-calc, fin et les mesures de débordement ; thème sombre non regardé à 1280 ; voix, fiches de mots, profil de fin avec erreurs, bouton « Passer à la suite » de rolle-1691 non vérifiés.

Science : scans originaux des sujets non consultés (comparaison aux transcriptions de docs/sujets/ seulement) ; imprimé de Rolle (1691) non lu ; page non rendue dans un navigateur par ce lecteur ; ReciproquePilote.tsx, noyau.js, le plan docs/refonte/specs/reciproque.md et les catalogues non relus. Exercices 2, 3, 5, 9, 10 vérifiés par lecture et calcul à la main sans échantillon complet ; 1, 4, 6, 8 échantillonnés sous node. Notations de la leçon (fractions ou décimaux, intervalles, noms des théorèmes) et spec §8 non confrontées ; rendu KaTeX vérifié seulement par pilotes-exercices.mjs (300 graines par gabarit, aucun défaut) ; pas de test à largeur de téléphone ; site non construit.

## Vérification, tour 1

Reprise de fadd9e3, un commit par-dessus. Points bloquants et à corriger :

- fin (bloquant) : corrigé. La règle serif s'applique désormais à tout `<i>` du panneau de la leçon (reciproque.css), plus à une liste de conteneurs : le résumé téléphone `.rc-res`, la case « Admis ici » (`.rc-admis`), le profil de fin et la note du pliage sont couverts.
- bac-sm-suite (bloquant) : corrigé par la même règle (`.rc-admis`).
- iaf-ecart : corrigé, le `padding-right: .12em` est supprimé (la serif seule ne cache plus le prime).
- bac-sm-taf : corrigé, l'expression régulière de insec accepte `<sub>` dans les parenthèses (f″(x₀) ne se coupe plus).
- bac-sm-fin : corrigé, le leurre devient « f″ > 0 avant x₀, f″ < 0 après : I est un point d'inflexion », même rétroaction.
- retour-cube : corrigé, la tangente reflétée apparaît en fondu à (8 ; 2) (clé `tm`, miroir fixe) au lieu de pivoter depuis son ancienne place.
- bac-calc : corrigé dans le code (étiquette A(2,2) placée sous et à droite du point). Non corrigé : « pente −1/4 » à 390 px, non déplacée (pas de capture pour choisir le côté).
- sens-pari : corrigé, l'étiquette « x = 1 » est ancrée à y = 5.
- fin, téléphone : corrigé, le titre de la scène porte la classe `rc-fin-item` et se masque sous 640 px avec les six lignes.
- pliage : corrigé par la règle sur tout le panneau.
- exercice 1 : corrigé, le leurre à bornes inversées devient un intervalle mêlant une borne de I et une borne de J (ordonné).
- exercice 5 : corrigé, la virgule « , donc » est remise dans la bonne option.
- À discuter : non touchés (bac : les remarques en italique citées restent en serif ; exercice 4 b = −a ; rolle-1691).

## Reprise par la séance, après le tour 2 (2026-12-12)

La vérification du tour 2 laissait 3 bloquants et 6 points à corriger. Repris à la main :

- **Prime caché sous le *f* italique (bloquant, régression du tour 2 ; formule, bac-calc, bac-sm, bac-sm-taf, bac-sm-signe, bac-sm-fin, bac-sm-suite, fin)** : `insec` pose `class="pr"` sur une lettre italique suivie de ′ ″ ‴ ⁻, et seule `.pr` reçoit la correction italique (0,15 em). Vérifié sur 38 captures à 3x, à 1280 px, en maigre et en gras : tous les primes se lisent.
- **Coupure avant « = »** : espace insécable posée aussi devant =, ≠, ≤, ≥.
- **image-j, sens-pari** : « x = 1 » sous l'axe des abscisses, à droite de l'asymptote (ni la bande J, ni l'axe, ni la courbe, ni y = x). Vu à 1280 et 390 px.
- **bac-calc** : « A(2,2) » sous A, à gauche ; « pente −1/4 » à droite de la tangente rouge, hors de l'axe. Vu à 1280 et 390 px.
- **fin (téléphone)** : la scène vide est masquée, le résumé ouvre l'écran. Vu à 390 px.
- **exercice 1 (affine)** : le leurre garde f(p) et prend la borne q de I au lieu de f(q), étiqueté « borne de I prise pour borne de J », avec un retour général ; nouveau tirage s'il vaut I ou si la question n'a pas quatre options (2 000 tirages : 0 cas).

Non vérifié : les points « à discuter » ; les animations de ces étapes en mouvement (captures fixes seulement) ; le thème sombre.
