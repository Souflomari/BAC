# Relecture de /pilote/derivation (tour 1, commit 1a7d886)

Décompte : 3 bloquants, 36 à corriger, 12 à discuter (le relecteur d'écran annonçait « 1 bloquant, 11 à corriger, 6 à discuter »).
Fichiers : `web/src/components/pilote/derivation-moteur.js`, `derivation-outils.js`, `derivation-scenes-a.js`, `derivation-scenes-c.js`, `exercices/derivation.js`.

## Bloquant

- **bac-2-inflexion** : quand l'élève choisit un leurre et arrive à la révélation, le retour affiche du code brut : « Tu as perdu le signe moins devant (e^{${x_}−2} − 1)², et e^{${x_}−2} − 1 change de signe en 2. » Le leurre « −2(e^{x−2} − 1) » produit la même chose (« u′(${x_}) = e^{${x_}−2} »). Les lignes 524 et 525 de derivation-moteur.js sont des chaînes entre guillemets doubles, pas des gabarits ; `${x_}` n'y est jamais remplacé. C'est la correction que lit l'élève qui s'est trompé. Correction : accents graves (gabarits) ou `<i>x</i>` directement. Preuve : `/tmp/lecon-derivation/relecture/faux/crop-b2i-faux2.png`.
- **concavite** : le leurre « ]1, +∞[ » est vrai (la courbe y est convexe : f″(x) = 6x > 0 pour tout x > 1). La question « Sur quel intervalle la courbe est-elle convexe ? » ne demande pas le plus grand intervalle, et l'élève est noté faux. La rétroaction (« tu as utilisé la racine 1 de f′ ») suppose une erreur que la réponse ne prouve pas (derivation-moteur.js l. 341 et 346). Correction : « Sur quel plus grand intervalle… » ou « Quel est l'ensemble des x où f″(x) > 0 ? », ou un intervalle faux de même erreur (« ]−1, 1[ »).
- **graphique-ineq** : le leurre « [0, 2] » se défend : sur [0, 2], f(x) ≤ 0 ≤ x = g(x). La question « Sur quel ensemble lit-on f(x) ≤ g(x) ? » ne demande pas l'ensemble de toutes les solutions (l. 326 et 330). Correction : reprendre le verbe du bac : « Résoudre graphiquement l'inéquation f(x) ≤ g(x) » ou « Quel est l'ensemble des solutions de f(x) ≤ g(x) ? ».

## À corriger

- **bac-2-inflexion** : la notation brute e^{x−2} s'affiche telle quelle dans le panneau (phrase d'amorce, trois options, retours). À bac-2 (l. 500), l'encadré « Admis ici » affiche « (e^{x−2})′ = e^{x−2}, (e^{2(x−2)})′ = 2e^{2(x−2)} » ; les retours des l. 509 et 510 ont le même défaut (l. 500, 509-510, 517-525 : du HTML qui n'est pas passé par M() ni par KaTeX). Correction : `<sup>` ou M(), comme l'énoncé.
- **graphique-ineq** : indices bruts avec tiret bas dans le panneau : « (C_f) » et « (D) » (l. 329-334) ; même chose à oblique-calc (« (C_f) », l. 411), à bac-calc (« h′_g(0) = 3 », l. 479 et indice l. 488), à inflexion-piege (« 1 ∉ D_f », l. 362). Correction : `<i>C</i><sub>f</sub>`, `<i>h</i>′<sub>g</sub>(0)`, `<i>D</i><sub>f</sub>`.
- **bille-curseur** : à l'entrée, la sécante repart de h = 0,01 (état de bille-pari) et revient à h = 1 ; la lecture affiche des flottants bruts (« h = 0,010574116543147207 s », « écart à 4 : 0,0105741… »). Cause : decH (derivation-outils.js l. 57-62) compte les décimales de String(h) sur une valeur interpolée. Correction : poser l'état de départ (h = 1) sans interpolation, arrondir la lecture au cran de CRANS_H le plus proche.
- **sav-test** : pendant la révélation, « (x³)′ = 3x² » remonte de 150 px (derivation-scenes-a.js l. 45) pendant que la première règle, posée à y = 250 (l. 36-38), apparaît en fondu : à 0,9 s, les deux lignes sont superposées. Correction : ne faire apparaître r1 qu'après la translation, ou placer les règles plus bas.
- **reunion** : les deux leurres sont contredits par le texte affiché juste au-dessus (« h′(x) = 1/x² > 0 », « h(−1) = 1 et h(1) = −1 »). Le titre de la scène, « Deux intervalles séparés », reprend les mots de la bonne option, qui est aussi la plus longue (l. 300-306 ; scenes-a l. 162). Correction : titre neutre ; remplacer au moins un leurre par une erreur que l'énoncé ne réfute pas d'avance (« croissante sur ℝ* car h′ > 0 sur ℝ* »).
- **bac-calc** : la ligne de calcul affichée avant la question conclut « h est dérivable à gauche en 0 et h′_g(0) = 3 » ; le leurre « demi-tangente horizontale en 0 ; non dérivable en 0 car la formule change en 0 » est contredit par l'écran. La bonne option est la plus longue (l. 479, 486-488). Correction : un leurre d'interprétation réelle (« demi-tangente à gauche de pente 3 ; dérivable en 0 car h est continue en 0 »).
- **bac-2-inflexion** : l'énoncé demande de « montrer que A(2, 2) est un point d'inflexion » ; le leurre « …qui reste positive sur ℝ » est contredit (l. 518 contre l. 525). Les deux autres disent « qui change de signe en 2 » : seul le facteur les départage, et la bonne option est la plus longue. Correction : les trois options portent sur le même « change de signe en 2 », seuls le facteur et le signe varient : −2e^{x−2}(…), −2(…), 2e^{x−2}(…).
- **fermat** : les leurres « en x = 10, là où le facteur x est maximal » et « en x = 0, là où le produit s'annule » n'attrapent aucune erreur réelle ; seule la bonne option porte une justification géométrique juste (l. 424-426). Correction : leurres issus d'une vraie faute de méthode (x = 10/3 si l'on oublie le facteur 2 en développant ; « e = 0 avant de diviser : 0 = 0 »).
- **bac-2-inflexion** : après la révélation, l'étiquette « point d'inflexion » de la tangente est posée exactement sur l'étiquette « A(2 ; 2) ». Idem à inflexion-piege : « au-dessus des deux côtés » recouvre « (0 ; 0) » (scenes-a l. 226-227 et 185-186 ; placement l. 367-370 et 392-393). Correction : décaler l'étiquette de la tangente quand un point étiqueté est posé à son abscisse.
- **quotient** : après la révélation, la branche droite de la courbe barre l'étiquette « x = 2 » de l'asymptote (X(2) + 12, PL.y0 + 34, scenes-a l. 335). Aussi une étiquette traversée par la courbe à signe-monotonie (« (1 ; −2) ») et une étiquette « +2 » sur l'axe des ordonnées à oblique-pari. Correction : étiquette de l'asymptote du côté où la courbe ne monte pas ; vérifier les deux autres.
- **reunion** : coupures de ligne au milieu d'une expression (« pour tout x ≠ » / « 0. » ; à tangente-eq, « pente f′ » / « (a) » ; à retour-bille, « d′ » / « (t) »). insec (l. 574) ne protège que <, > et &gt;. Correction : ≠, = et ′( protégés par espaces insécables, ou span nowrap.
- **bac-2-inflexion** : deux rétroactions entre guillemets doubles (l. 524-525) ; les trois options et le texte affichent « e^{x−2} » avec accolades : le panneau HTML ne transforme pas ^{…} (noyau.js l. 47-54). Correction : gabarits ; `<sup>` (comme exponentielle-moteur.js l. 170-174) ou M(tex, alt).
- **bac-2** : dans « Admis ici », la rétroaction et l'indice, exposants bruts « (e^{x−2})′ = e^{x−2}, (e^{2(x−2)})′ = 2e^{2(x−2)} » et « −(e^{x−2} − 1)² » (l. 500, 509-510). Correction : `<sup>` ou M(). Ne pas toucher aux citations du sujet, qui passent déjà par M().
- **domaine-deriv** : la rétroaction et l'indice du leurre « [1, +∞[ » justifient la non-dérivabilité en 1 par le fait que la formule 1/(2√(x − 1)) n'existe pas en 1 : ce n'est pas une preuve (l. 251). L'argument valide : (f(x) − f(1))/(x − 1) = 1/√(x − 1) → +∞ quand x → 1⁺. Correction : « En 1, le taux (f(x) − f(1))/(x − 1) = 1/√(x − 1) tend vers +∞ : f n'est pas dérivable à droite en 1 (demi-tangente verticale). » Indice : « Que devient le taux d'accroissement en 1⁺ ? »
- **signe-tableau** : « Un minimum positif prouve f(x) > 0 partout » (l. 321 ; scenes-c l. 37, item 4). En français, « positif » veut dire ≥ 0. Correction : « Un minimum strictement positif prouve f(x) > 0 » aux deux endroits.
- **bille-curseur** : pour h = 1 s, la lecture affiche « pente = 5,0 m/s » et « écart à 4 : 1,0 m/s » alors que l'étape « bille » annonce « 5 m/s » (outils l. 59-62 : Math.max(1, decH(h))). Correction : decH(h) sans Math.max quand h ≥ 1, ou ent().
- **bille-pari** : les lectures montrées à la révélation (« h = 0,1 : pente = 4,1 ») n'ont pas d'unité, alors que l'étape suivante porte « s » et « m/s » (outils l. 58 contre l. 60). Correction : « s » et « m/s » dans lecBille.
- **oblique-pari** : les écarts sont listés « 2, 5, 10 aux abscisses 4, 25, 100 » ; avec la virgule décimale, « 2, 5 » se lit 2,5 (l. 398). Correction : séparer par « ; » ou « 2 en x = 4, 5 en x = 25, 10 en x = 100 ».
- **graphique-ineq** (doublon) : « (C_f) » avec tiret bas brut dans les options, la rétroaction et la phrase finale ; « D_f » à inflexion-piege (l. 362), « h′_g(0) » dans l'indice de bac-calc (l. 488), « (C_f) » à oblique-calc (l. 411-412) et dans « asymptote-oblique » (l. 593). Correction : `(C<sub>f</sub>)`, `D<sub>f</sub>`, `h′<sub>g</sub>(0)`.
- **produit** : valeurs intermédiaires écrites à la main dans la rétroaction (« 2 × 1 + 5 × 4 », « 2 × 4 ») au lieu de PROD.up/v/u/vp ; idem « V(x) = 4x³ − 48x² + 144x » et « 12x² − 96x + 144 » à optimisation (l. 367 et 372), et les étiquettes de scène « A(3 ; 6) », « pente 1/2 », « (1/3 ; 0) », « (−1 ; 2) » (scenes-a l. 89, 129, 122, 140). Correction : `${ent(T.PROD.up(T.PROD.a))}` etc., 4, 4L, L² tirés de T.BOITE.L ; étiquettes de scène depuis TANG, COMP2 et CUB.
- **exercice 7** (optimisation) : le milieu est écrit avec mn(mil) = String(v) : « 1.5 » ou « 4.5 » ; la correction affirme « V′(x) < 0 sur ]k, 3k] », faux en 3k (exercices/derivation.js l. 51, 540, 546). Correction : nb(mil) ou frTex(mil, 1) ; « ]k, 3k[ ».
- **exercice 7** (Oy) : la rétroaction du leurre (Ox) affirme « f(x)/x = kx → +∞ » pour f(x) = kx² − 1 ; en réalité kx − 1/x (l. 516, 520). Correction : « f(x)/x = kx − 1/x → +∞ ».
- **exercice 1** (deriv) : le leurre 2a·x0 (terme constant b oublié) porte l'étiquette « valeur f(a) et nombre dérivé f′(a) confondus » (l. 89). Correction : étiquette propre (« terme du premier degré mal dérivé »).
- **exercice 1** (valeur absolue) : la bonne option est la seule à porter une précision chiffrée (« (pentes −1 et +1) ») ; dans les modes |x−a| et √(x−a), la bonne réponse combine toujours les deux traits les plus fréquents (l. 120-122, 135-137). Correction : retirer la parenthèse ou en donner une de même forme à chaque leurre ; un leurre « dérivable en a : tangente de pente 1 ».
- **exercice 1** (tangente) : quand f′(x0) = ±1, la correction affiche « y = 1(x + 2) + 7 » (l. 111). Correction : coefficient écrit comme eqT (rien pour 1, « − » pour −1).
- **exercice 1** : « Etudier » sans accent (l. 126 et 141). Correction : « Étudier ».
- **exercice 2** (produit) : le leurre u′v − uv′ porte l'étiquette « ordre uv′ − u′v inversé au quotient » (l. 183). Correction : étiquette dédiée « signe moins dans la dérivée d'un produit ».
- **exercice 2** (quotient) : deux options sont toujours ±k/(x−d)² et le seul leurre de forme différente a un numérateur en x : la forme désigne la paire qui contient la bonne réponse (l. 201-205). Correction : un leurre constant qui n'est pas l'opposé de la bonne réponse (signe faux sur b ; v′ pris égal à v), ou un leurre en x qui fasse paire avec le leurre « + ».
- **exercice 2** (quotient) : quand a = ±1, la correction affiche « 1(x−3) » ou « −1(x−1) » (l. 210). Correction : supprimer le coefficient 1, écrire −(x−d) pour a = −1.
- **exercice 3** (uⁿ) : options na(u)^{n−1} (juste), n(u)^{n−1}, na(u)^n : la bonne réponse est l'intersection des deux traits majoritaires (l. 235-239). Correction : quatre options sur la grille {na, n} × {n−1, n}, ou un leurre hors grille (a(u)^{n−1}, na(u)^{n+1}).
- **exercice 3** (√u) : les leurres valent rep/(2x0) et 2·rep : la bonne réponse est toujours la valeur du milieu ; quatre énoncés possibles seulement (l. 256-263). Correction : un leurre non symétrique (x0/s², 1/s).
- **exercice 4** (cub) : le retour du leurre [r2, +∞[ affiche « (x - -1) », « (x - -3) », « (x - 0) » quand r1 ≤ 0 (l. 298). Correction : construire le facteur comme dans le mode « noext » ; « x » seul quand r1 = 0.
- **exercice 4** (cub) : quand une racine vaut 0, la correction affiche un facteur vide « (x ) », par exemple « 3(x )(x - 2) » (l. 304). Correction : « x » sans parenthèses.
- **exercice 4** (min) : le leurre « f change de signe au point x = a » porte l'étiquette « décroissance confondue avec un signe négatif », alors que son retour décrit la confusion f / f′ (l. 316). Correction : étiquette « signe de f confondu avec signe de f′ ».
- **exercice 6** (cub) : le leurre « convexe sur ℝ tout entier, sans point d'inflexion » porte l'étiquette « f″(a) = 0 pris pour un point d'inflexion sans changement de signe », qui décrit l'erreur inverse (l. 420). Correction : étiquette « changement de signe de f″ non vu (inflexion manquée) ».
- **exercice 6** (cub) : « convexe » deux fois sur trois et « point d'inflexion d'abscisse a » deux fois sur trois : la bonne réponse est l'intersection des traits majoritaires (l. 417-421). Correction : le quatrième coin de la grille (« concave sur ℝ tout entier, sans point d'inflexion »), ou des options à intervalle complet (« concave sur ]−∞, a], convexe sur [a, +∞[ » contre l'inverse).
- **exercice 7** (optim) : « V′(x) < 0 sur ]k, 3k] » faux en 3k (l. 546). Correction : « ]k, 3k[ » ou « V′(x) ≤ 0 sur [k, 3k] ».
- **exercice 7** (optim) : le milieu s'affiche avec un point décimal (« 1.5 ») alors que la leçon écrit « 0,5 pt » (l. 51 et 540). Correction : frTex(mil) ou nb(mil).
- **exercice 7** (optim) : le leurre x = 3k porte l'étiquette « maximum placé au milieu sans dériver » alors que l'élève a dérivé et pris le mauvais point critique (l. 541). Correction : étiquette « point critique pris pour un maximum sans étudier le signe de V′ ».
- **exercice 7** (br-axe, (Oy)) : le leurre « asymptote verticale en +∞ » porte l'étiquette « lim f(x)/x confondue avec lim f(x) », que ni l'option ni son retour ne décrivent ; il est peu plausible (l. 517). Correction : une erreur réelle (« asymptote oblique de direction y = kx ») avec son étiquette.

## À discuter

- **bac, bac-2** : la scène reste un repère vide pendant toute l'étape (pas de révélation, la courbe n'apparaît qu'à l'étape suivante) ; à 1280×800, à bac, les options sont sous le pli ; à bac-2, seule la première option est visible. Correction : tracer la courbe à la révélation, ou retirer le repère.
- **bac-2, bac-calc** : les lignes de calcul (deriv) s'affichent avant l'énoncé du sujet ; l'ordre de lecture est inversé (pas une fuite). Correction : énoncé (html) avant les lignes deriv, si le lecteur commun le permet.
- **concavite** : la courbe de x³ − 3x est tracée avant la question (cb:1, l. 340) ; l'inflexion se lit sur la figure. Correction : courbe à la révélation seulement.
- **rappel** : la scène montre la bille de l'énigme, sans rapport avec la question ; rien ne matérialise la « pause ». Correction : scène neutre ou scène savoir.
- **signe-tableau** : le niveau du minimum est tracé en tirets avec l'étiquette « y = 1 », dans le style des asymptotes (asys, l. 171) ; l'étiquette « minimum (2 ; 1) » est posée sur ces tirets. Correction : autre style, ou ne garder que le point.
- **signe-monotonie** : le f italique rendu par le lecteur commun se lit « ı » ou « / » dans les titres de scène (« Signe de ı′ et variations »). Probablement commun à toutes les leçons (police de fx()) : à traiter dans le lecteur commun, pas ici.
- **bac** : le leurre « calculer la dérivée 3x² + 3 sans revenir à la limite du taux » est défendable (h coïncide avec x³ + 3x sur ]−∞, 0] ; spec l. 296, piège +13). Correction : nuancer la rétroaction (« juste ici parce que h(0) est donné par la même formule, mais au bac on attend la limite du taux au point de raccord »), ou changer le leurre.
- **signe-tableau** : la droite y = 1 en tirets avec l'étiquette « y = 1 », dans l'élément des asymptotes : une parabole n'a pas d'asymptote horizontale (scenes-a l. 171 ; révélée par asy: 1, moteur l. 320). Correction : « minimum 1 » ou « niveau y = 1 », ou trait fin.
- **exercice 1** (tangente) : le quatrième leurre (ordonnée à l'origine de signe opposé, l. 101) ne s'affiche jamais (opts.slice(0, 3)). Correction : le supprimer, ou en tirer deux au hasard parmi trois.
- **exercice 1** (|x − a|) : la correction donne f′g(a) = −1 et f′d(a) = 1 sans le calcul des limites du taux (l. 128). Correction : ajouter lim |x−a|/(x−a) à gauche (−1) et à droite (1).
- **exercice 1** (|x − a| et √(x − a)) : le leurre « dérivable … » porte l'étiquette « continuité prise pour une preuve de dérivabilité », mais l'option invoque « car f(a) = 0 » (l. 121 et 137). Correction : reformuler l'option ou changer l'étiquette.
- **exercice 4** (cub) : la bonne option est le seul intervalle borné ; les deux leurres sont des demi-droites (l. 295-299). Correction : un intervalle borné faux (« [r1 − 1, r2 − 1] »).
- **exercice 5** : 3 énoncés distincts seulement (z ∈ {1, 2, 3}) ; l'énoncé donne en clair les abscisses d'intersection ; la réponse [0, r] suppose qu'il n'y a pas d'autre intersection hors fenêtre (l. 355 et 389). Correction : faire varier la droite et la fenêtre ; lire les intersections sur la figure ; préciser que la figure montre toutes les intersections.

## Ce qui n'a pas été vérifié

Écran : 1 bloquant, 11 à corriger et 6 à discuter relevés. Regardé : la capture « avant » des 27 questions et paris à 1280×800 ; toutes les bandes de révélation et les bandes d'entrée par échantillons (groupes 00, 04, 12, 24) ; huit captures « avant » à 390 (sav-test, bille, bille-pari, extremum-pari, rappel, reunion, retour-bille, bac) et sept autres (bac-calc, bac-2, bac-2-inflexion, q1, inflexion-piege, optimisation, branche-axes) ; des mauvaises réponses à 1280 sur un serveur de développement (port 4402) : une fois à 7 questions, deux fois à 5.
Non vérifié : les captures 390 des autres étapes ; les bandes 390 ; les mauvaises réponses à 390 ; les bandes d'entrée des groupes 08, 16, 20, 28, 32 ; le geste réel du curseur h (glisser, « Montre-moi » après 20 s) ; les infobulles des mots ; les exercices de /pilote/derivation/exercices ; le thème clair à 390 et le thème sombre à 1280. Les barres pleine page à 390 (« Retour / Choisis d'abord ») : artefact de capture. Le signalement « nom de partie trop long pour la barre (Variations) » n'est pas confirmé à 900 et 1024 px. pilotes-fuites et pilotes-fuites-ecran ne signalent rien. Justesse mathématique non relue en détail par ce lecteur.

Science : non vérifié : le rendu réel dans un navigateur (KaTeX des M() et des tex, emplacement des étiquettes des scènes) ; la fidélité des énoncés 2020 N et 2021 N aux scans (comparés à la transcription « vérifiée » de docs/sujets/maths) ; les dates historiques au-delà de la bible (Fermat vers 1636) ; les fichiers hors moteur et scènes (exercices/page.tsx, DerivationPilote.tsx, apprentissage-catalogue/derivation.ts, graphe-transversal.ts, spec-derivation.mjs, plan docs/refonte/specs/derivation.md).

Exercices : 20 à 25 instances tirées par gabarit (6 pour l'exercice 5), calculs refaits sur au moins trois tirages par mode ; 500 tirages par gabarit balayés pour l'écriture brute ; `web/scripts/pilotes-exercices.mjs --tirages 400` ne signale aucun défaut ; 20 000 tirages : aucun QCM n'a d'option en double ni plus d'une bonne réponse. Non vérifié : le rendu KaTeX et SVG à l'écran (figure de l'exercice 5 lue en code seulement) ; la mise en page sur téléphone ; le comportement de l'interface face aux `pieges` et aux tolérances (proche()) ; la correspondance des `capacites` avec le référentiel au-delà du contrôle automatique ; le rattachement des étiquettes « erreur » des pièges (plusieurs semblent mal nommées). Aucun gabarit n'a d'`indice`.

## Vérification, tour 1

Points de la relecture du tour 2, corrigés par-dessus a8f085d.

- oblique-pari (étiquette « +2 ») : corrigé. Dans le cas du bord gauche, l'étiquette est posée à droite du segment, à mi-hauteur (`derivation-scenes-a.js`), au-dessus de l'axe sans le toucher. Vu à 1280 et 390.
- reunion (leurre contredit) : corrigé. Le leurre « décroissante … car h change de signe » est remplacé par « croissante sur ]−∞, 0[ et sur ]0, +∞[, donc h(−1) < h(1) », que l'énoncé ne réfute pas. La bonne option est raccourcie (« croissante sur chaque intervalle car h′ > 0, mais h(−1) > h(1) ») pour garder trois options de même forme et de longueurs proches (pilotes-fuites et pilotes-regles à zéro).
- composee-puiss : corrigé. L'étiquette de la tangente est déplacée à droite du point (lx 0,8, ancrée au début) ; « (1/3 ; 0) » est lisible, à 1280 et 390.
- reunion et composee-racine (courbe sous les étiquettes) : corrigé. Dans la scène inv, « (−1 ; 1) » est posée à gauche et « (1 ; −1) » en dessous (option `cote: "g"` du point, `bas: true`) ; l'étiquette de comp2 passe sous le point.
- fermat, retour-bille, oblique-pari, bac-2-inflexion (coupures de ligne) : corrigé. `insec` soude les opérandes de + et − (« f(x) − x », « x + e »), le nombre et son unité (« 4 m/s »), « (2, 2) », et ajoute un joint insécable entre « ] » et « −∞ ». Vérifié à l'écran à bac-2-inflexion et reunion (390) ; fermat et retour-bille vus à 1280 sans coupure.
- À discuter : signe-monotonie (prime fondu dans le f), bac-2-inflexion (option la plus longue), bac-2 (scène vide) : non touchés (lecteur commun interdit, ou choix de fond).

Non vérifié : le geste réel du curseur h ; les exercices (`pilotes-exercices-captures` échoue ici sur l'attente de `.exos-suivi`, aussi pour une autre leçon : défaut d'environnement non élucidé) ; le thème sombre ; les infobulles ; les captures 390 de fermat et retour-bille ; les bandes de mouvement des étapes changées.

## Vérification, tour 2 (commit 41e30ee)

Relecteur neuf dans le navigateur, étapes changées et voisines, 1280 et 390 px, deux mauvaises réponses par question.
Captures : `/tmp/lecon-derivation/verification-2/` (non versionnées). **Bloquants : 0. À corriger : 5** (la chaîne
s'arrête après deux tours ; ils restent ouverts).

### À corriger (reste ou nouveau)

- **reunion** (nouveau) : seul le nouveau leurre écrit *h* en italique (`<i>h</i>`), les deux autres options en romain : la
  typographie distingue le leurre (derivation-moteur.js l. 306-308). Écrire les trois options de la même façon.
- **reunion** (nouveau, catalogue) : la rétroaction du nouveau leurre décrit l'erreur `der.reunion-intervalles`, mais
  `web/scripts/apprentissage-gen/spec-derivation.mjs` l. 33 le marque « - » : le catalogue régénéré lui donne `e: "aucune"`.
  Le marquer `reunion-intervalles` et régénérer.
- **composee-puiss** (à moitié) : à 390 px la courbe traverse l'étiquette « (1/3 ; 0) » et « tangente horizontale » finit à
  8 px du bord (derivation-scenes-a.js l. 123-124).
- **composee-racine** (reste) : à 390 px la courbe traverse « pente 1/2 » (scenes-a l. 130) ; même défaut à retour-bille sur
  « tangente en A ». Poser l'étiquette sous la tangente.
- **composee-racine / composee-puiss** (à moitié) : `insec` (moteur l. 580) ne soude pas « × » : « 2/(2 × » | « 2) = 1/2 »
  et « 4 × 3 × » | « (3x − 1)³ » se coupent à 1280 et 390. Ajouter `×` et `·` à la règle.

### À discuter

- **reunion** : les deux leurres impliquent h(−1) < h(1), la bonne option est la seule à dire h(−1) > h(1) ; un calcul
  sur h(x) = −1/x tranche sans le théorème. Envisager un leurre qui ne se départage pas par h(±1).
- **oblique-pari** : « +2 » bien placé, mais son halo mord les tirets de y = x à 390 px ; lisible.
- **signe-monotonie, bac-2-inflexion, bac-2** : les trois points « à discuter » du tour 1 ne sont pas touchés.

## Finitions du 11 décembre

Le correcteur a travaillé dans sa copie (commits b24395f et 9ba2aec, sur 17f46d1). La séance de finitions a relu le diff, puis l'a intégré sur `finitions/11-dec`. Elle a regardé les captures à 390 px après réponse de composee-puiss, composee-racine et signe-tableau.

**Points à corriger du tour 2**
- **reunion, typographie** : corrigé. Les trois options écrivent h de la même façon.
- **reunion, catalogue** : corrigé. Le leurre est marqué `reunion-intervalles` et le catalogue est régénéré.
- **composee-puiss** : corrigé.
  - « (1/3 ; 0) » est au-dessus du point, dans le creux de la courbe.
  - « tangente horizontale » est sous l'axe ; la fenêtre descend à y = −2,5.
- **composee-racine, retour-bille** : corrigé. « pente 1/2 » et « tangente en A » sont sous la tangente, hors de la courbe.
- **insec** : corrigé. × et · sont soudés comme + et −. « 2/(2 × 2) = 1/2 » tient sur une ligne à 390 px.

**Points à discuter**
- **concavite** : déjà en place avant ce tour. La courbe n'apparaît qu'à la révélation.
- **reunion, h(±1)** : corrigé en partie.
  - Aucune option ne se départage plus par un calcul de h(±1).
  - Défaut restant, vu par la séance : les deux leurres concluent tous deux « croissante sur ℝ* ». La bonne option est donc la seule à dire « pas sur leur réunion », ce qui reste un indice de forme.
  - Correction possible : un leurre de conclusion différente que l'écran ne réfute pas.
- **signe-tableau** : corrigé.
  - Le trait « y = 1 » de style asymptote est remplacé par une tangente horizontale rouge au minimum, sans étiquette.
  - « minimum (2 ; 1) » est centré au-dessus du point.
- **bac, rétroaction nuancée** : déjà en place avant ce tour.
- **bac, bac-2, repère vide** : corrigé. La courbe est tracée à la révélation.
- **bac, bac-2, options sous le pli à 1280×800** : non corrigé. L'énoncé cité et « Admis ici » remplissent le panneau, qui défile.
- **rappel** : corrigé. Une scène neutre, « Pause de mi-parcours », remplace la bille.
- **exercice 1** : déjà corrigé avant ce tour.
  - Il y a trois options, sans quatrième leurre perdu.
  - Les limites du taux de |x − a| sont calculées dans la correction.
  - L'étiquette du leurre est cohérente.
- **exercice 4 (cub)** : corrigé. Le leurre devient l'intervalle borné [−r₂, −r₁], « racines lues avec le signe opposé ».
  - Les tirages symétriques sont exclus.
  - Sur 3 000 tirages : chaque tirage a deux intervalles bornés, une seule bonne réponse et aucun doublon.
- **exercice 5** : corrigé en partie.
  - L'énoncé ne donne plus les abscisses d'intersection : 0 tirage sur 1 000 ; elles se lisent sur la figure.
  - Le gabarit a toujours trois énoncés seulement (droite et fenêtre fixes).
- **signe-monotonie** (f italique, lecteur commun), **bac-2-inflexion**, **oblique-pari** : non touchés, comme décidé aux tours précédents.

**Contrôles du correcteur sur 9ba2aec**
- `next build` : vert.
- pilotes-parcours 1280 et 390 : 35/35 étapes, 0 défaut.
- pilotes-fuites : 0 (plafond 0).
- pilotes-regles : vert.
- pilotes-exercices sur 1 000 tirages : aucun défaut.
- pilotes-exercices-captures : 0 défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue `--strict` et typographie : verts.

**Non vérifié**
- Les mauvaises réponses.
- Le thème sombre.
- Les bandes de mouvement de reunion, composee-puiss, composee-racine et retour-bille : seules les étiquettes y ont bougé.
- Les captures à 1280 d'une partie des étapes.
- Les exercices 1 à 3, 6 et 7, pris en capture mais non regardés un par un.
