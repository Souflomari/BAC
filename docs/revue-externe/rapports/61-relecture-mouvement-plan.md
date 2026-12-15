# Relecture de la leçon `/pilote/mouvement-plan` (tour 1)

Commit relu : `be72afd9aefa7ef4ee8063eec1303399ce6e0721`. Résultat : 4 bloquants (dont 1 à l'écran), 11 à corriger à l'écran
et 23 à corriger sur le fond et les exercices, 9 à discuter. Les `preuve` renvoient à des captures de la séance de relecture
(`/tmp/lecon-mouvement-plan/...`), qui ne sont pas conservées.

## Bloquants

1. **ombre-x → ombre-y** — La rétroaction de l'option « diminuent » d'ombre-x dit : « Elle ralentit en montant, mais seulement
   sur l'axe vertical : à l'horizontale, aucune force. » Le pari suivant, ombre-y, demande ce que font, pendant la montée, les
   écarts entre deux ombres verticales : l'élève qui a choisi « diminuent » a déjà lu la réponse, et le texte d'ombre-y
   (« Sur l'axe vertical, le poids agit. ») l'achève.
   *Correction* : retirer de cette rétroaction ce qui se passe sur l'axe vertical ; dire seulement qu'à l'horizontale aucune force
   n'agit et que la vitesse ne change pas.
   *Preuve* : `mouvement-plan-moteur.js:221` et `:228` ; captures 06-ombre-x-apres, 07-ombre-y-avant.
2. **exercice 4 (forme v_x(t), v_y(t))** — La question 4 demande la vitesse à un instant tt qui peut suivre t0 = v0y/g. Le SVG
   trace v_y de (0 ; v0y) à (t0 ; 0), sans ordonnée négative, alors que l'indice dit « Lis v_x et v_y à cet instant ». Un élève
   lit v_y = 0, répond v = v_x et est refusé.
   *Preuve* : `exercices/mouvement-plan.js` l. 296 (tt tiré dans {0,2…1,2}, seulement à 0,15 s de t0), l. 581 (l2 s'arrête à t0),
   l. 579 (axe positif). Sur 500 tirages de la forme 2, 108 ont tt > t0 ; exemple v0y = 6, t0 = 0,6 s, tt = 1,0 s : v_y = −4.
   *Correction* : limiter tt à tt < t0 − 0,15, ou prolonger v_y jusqu'à tm avec un axe négatif gradué tous les 2 m·s⁻¹, ou
   changer l'indice en « v_y = −g·t + v0y, avec g trouvé à la question 1 ».
3. **exercice 1** — L'énoncé ne donne pas g, alors que la question b (v_y à l'instant t) en a besoin. La tolérance
   max(0,05 ; 2 %) refuse g = 9,81 dans 238 tirages sur 1000 (graine 3 : attendu 2,81, tolérance 0,056, 9,81 donne 2,87).
   L'énoncé est à `mouvement-plan.js:113`, sans « g = 10 », alors que les gabarits 2 à 7 le donnent.
   *Correction* : ajouter « ; $g=10\ \mathrm{m\cdot s^{-2}}$ » à l'énoncé.
4. **exercice 4 (forme v_x(t), v_y(t))** — Une tolérance de 12 % (LU) sur V0 et sur la vitesse à t fait accepter l'erreur que la
   question veut détecter, alors que toutes les valeurs tombent sur des nœuds du quadrillage. Le piège v_y(0) est retiré par
   `pieges()` parce qu'il est dans la tolérance ; v_x seul n'est pas un piège en q4. Sur 1006 tirages, q4 accepte v_x seul dans
   585 cas et |v_y(t)| seul dans 58 ; q3 accepte v_{0y} seul dans 202 (graine 1 : 12 accepté pour 12,65).
   *Correction* : pour q3 et q4, tolérance relative de 3 à 4 % ; ajouter en q4 le piège « v_x seul » ; tirer tt pour que
   |v_y(tt)| ≥ v_x/2.

## À corriger

### À l'écran

- **symétrie-pari** — À la révélation, les cercles pointillés (montée reportée en miroir) ne tombent pas sur les points de la
  descente : ils s'intercalent avec un décalage régulier ; le dernier est au sol alors que M17 est au-dessus. Le plan veut qu'ils
  « tombent sur la descente ». *Correction* : refléter les instants autour de t_S, ou ne refléter que la courbe.
  (`mouvement-plan-scenes-a.js:257-258`, t_S n'est pas un multiple de τ.)
- **vitesse-xy** — Avant la question « Les équations différentielles : », le panneau affiche a⃗_G = g⃗ puis g⃗ = −g·j⃗ (en accent) ;
  le titre dit « Projeter a⃗_G = g⃗ ». La projection est déjà faite ; les deux leurres sont contredits. *Correction* : arrêter la
  dérivation avant g⃗ = −g·j⃗ (laisser « g⃗ vers le bas, j⃗ vers le haut »). (`moteur.js:267-270`)
- **q3** — Après une première erreur, l'indice « Quel exposant porte v0 dans v0²·sin 2α/g ? » écrit le carré : le second essai se
  joue entre « varie comme v0² : quadruple » et une option sans v0². *Correction* : « Que devient la portée si v0 est multipliée
  par 2 dans la formule de la portée ? ». (`moteur.js:548`)
- **tir** — (1) Le curseur v0 démarre à 10 m·s⁻¹, son maximum (VITESSES = [5, 10]) : « Puis double v0 » est impossible depuis
  l'état de départ. (2) La conclusion « La portée est la plus grande à 45°, et elle varie comme v0² » s'affiche dès que les deux
  curseurs ont bougé, avant qu'on ait trouvé 45° ou doublé v0 (un clic sur « Essayer d'autres valeurs » mène à 75° et 5 m·s⁻¹).
  (3) À 1280 px, « ← Retour » se coupe sur deux lignes à côté de « Bouge les deux curseurs d'abord ». *Correction* : démarrer v0 à
  5 ; n'afficher la phrase qu'après un passage par 45° et par les deux vitesses au même angle ; raccourcir needLabel.
  (`moteur.js:393-395, 629-651`, `outils.js:77`)
- **bac-ed** — La ligne « V_C cos α = 19,02 ; V_C sin α = 6,18 — question 2 : on identifie avec les expressions numériques données »
  fait paraître 19,02 et 6,18 sans qu'aucune expression ne soit à l'écran. L'énoncé de la question 2 n'est cité ni à bac ni à
  bac-ed. *Correction* : citer la question 2 du sujet dans le texte de bac-ed, avant les lignes de rédaction. (`moteur.js:440-450`)
- **graphes** — Après la réponse, l'étiquette « Δv_y = −12 m·s⁻¹ » du triangle de pente sort du cadre : on lit « Δv_y = - », à 1280
  comme à 390. *Correction* : ancrer l'étiquette à gauche du segment vertical (text-anchor end) ou la placer sous le triangle.
  Les deux signalements de `pilotes-fuites-ecran` sont écartés (E1 : 15 n'est qu'une graduation ; E3 : 21 attrape la somme 9 + 12).
  (`scenes-b.js:50`)
- **retour** — La ligne « mêmes hauteurs à chaque éclair » chevauche l'étiquette « ombres sur un axe vertical » ; au téléphone,
  cette étiquette touche le bord droit. *Correction* : descendre ou décaler l'étiquette. (`scenes-a.js:261` et `:357`)
- **bilan** — Dans « Ce que tu as compris », ligne 2, la flèche de ΣF⃗ se dessine au-dessus du « = » : « ΣF =⃗ m·g⃗ ».
  *Correction* : écrire « Σ*F⃗* = *m*·*g⃗* » dans FIN. (`moteur.js:71`, `outils.js:142-153`)
- **dv-pari** — À la révélation, l'étiquette rouge « Δv⃗ » se pose sur « M8 » dont le 8 est caché ; les flèches Δv⃗ passent contre
  « M4 » et « M6 ». Avant la question, la pointe de v⃗2 touche « M4 ». *Correction* : placer l'étiquette Δv⃗ du côté opposé aux
  noms Mᵢ, ou décaler ces noms quand une construction est montrée. (`scenes-a.js:296-300`)
- **bac** — Sur la figure du sujet 2019 N (de bac à bac-b), V⃗_C est tracé sur la parabole : seule sa pointe se distingue, son
  indice C est barré par la courbe, et l'étiquette « C » est traversée par le trait épais du tremplin. *Correction* : ne tracer la
  parabole qu'après la question, ou décaler V⃗_C et son étiquette (épaisseur et couleur distinctes) ; déplacer « C » au-dessus de
  la jonction. (`scenes-a.js:70, 77, 313-316`, `moteur.js:428`)
- **bac2-ed** — Sur la figure du sujet 2023 R (bac2-ed, bac2-a, bac2-b), le trait de la ligne de fond C, à 0,73 m de O, barre le
  vecteur i⃗ et son étiquette. *Correction* : déplacer i⃗ et son étiquette, ou placer la marque C hors du vecteur unitaire.
  (`scenes-a.js:85, 88-89, 100`)

### Sur le fond

- **vitesse-xy** — Après l'étape, la phrase « Le sujet 2019 N les écrit avec les coordonnées : dx/dt et dy/dt. C'est la même
  chose. » : on ne sait pas ce que « les » désigne ; dx/dt = V_C·cos α est l'équation de v_x déjà intégrée une fois, pas dv_x/dt = 0.
  *Correction* : « Le sujet 2019 N appelle équations différentielles les expressions de v_x = dx/dt et v_y = dy/dt, c'est-à-dire ces
  équations déjà intégrées une fois. » (`moteur.js:283`)
- **bac2-ed** — La citation de la question 2 du sujet 2023 R est reformulée (« Déduire que l'équation de la trajectoire s'écrit ainsi. »).
  Le sujet dit « Déduire que l'équation de la trajectoire du mouvement de G s'écrit : y = … ». *Correction* : citer exactement.
  (`moteur.js:494`, `docs/sujets/_incoming/pc-spc-2023-r.md`)
- **galere** — « un navire en marche » : la pierre ne tombe au pied du mât que si le navire va en ligne droite à vitesse constante.
  *Correction* : « sur un navire qui avance à vitesse constante, en ligne droite ». (`moteur.js:170, 176`)
- **impact** — L'équation affichée −5,0·t² + 8,7·t + 4,0 = 0 donne 2,12 s avec les coefficients à l'écran, mais la clé 2,11 s est
  calculée avec v0y = 8,660. *Correction* : afficher v0y à deux décimales (8,66) dans le sous-titre, la rétroaction et le texte qui suit.
- **exercice 1** — Q2 dit « axe Oy vers le haut », q4 (forme 1) « L'axe Oy est vers le bas » : contradiction dans le même repère (106
  tirages sur 300). *Correction* : « On oriente cette fois l'axe Oy vers le bas. » (`exercices/mouvement-plan.js` l. 88 et 100)
- **exercice 1** — Le leurre « perpendiculaire à la trajectoire » dit que a⃗ ne l'est pas « sauf au hasard d'un point » ; or a⃗ = g⃗ est
  perpendiculaire à la trajectoire au sommet seulement, jamais pendant la montée ou la descente. *Correction* : « il ne l'est qu'au
  sommet, où la vitesse est horizontale ; pendant la montée ou la descente, jamais ». (l. 108)
- **exercice 4 (chronophotographie)** — Des écarts verticaux sortent négatifs et sont écrits comme des longueurs (« M_3M_4 = −5,00 cm » ;
  36 tirages sur 500). *Correction* : écrire y_{i+1} − y_i, ou exclure τ = 0,1 s avec v0y = 3 m·s⁻¹. (l. 269, 284)
- **exercice 4 (chronophotographie)** — « On mesure sur le document » sans échelle ; la clé traite les longueurs comme réelles (80 cm
  mesurés sur une page pour v_x = 8 m·s⁻¹, τ = 0,1 s). *Correction* : « les distances réelles, déduites du document à l'échelle donnée »,
  ou donner une échelle. (l. 269, 284)
- **exercice 5 (V_min)** — Le leurre de q2 (durée de la montée au lieu de 2·t_S) porte l'erreur « x = V₀·t : V₀ non projetée ».
  *Correction* : « durée de vol prise pour t_S », à ajouter à la liste. (l. 388)
- **exercice 6** — Forme 0 q1 : le 2 oublié est étiqueté « cos² oublié ». Forme 2 q1 : le signe de g est étiqueté « signe de y au point
  d'arrivée ». *Correction* : créer « 2 oublié » et « signe de g sur un axe montant ». (l. 443, 490)
- **exercice 7** — La rétroaction de « sort de ce plan » dit « Le poids g⃗ = −g j⃗ est dans ce plan » : poids et champ confondus.
  *Correction* : « Le poids P⃗ = −m·g·j⃗ est dans ce plan ». (l. 543)
- **sav-test** — v0x = 20·cos 30° = 17,3 est affiché « ≈ 17 » alors que la leçon donne les vitesses à une décimale. *Correction* :
  fr(SAV_VX, 1) dans l'option, la rétroaction et le tex. (moteur l. 42)
- **bac-b** — Le tex affiché ensuite écrit « 30 » et « 36° » à la main (l. 472). *Correction* : `${S19.cpMin}` et `${2*S19.al}`.
- **graphes** — La rétroaction « v_x et v_y sont perpendiculaires » applique la perpendicularité à deux coordonnées scalaires.
  *Correction* : « les composantes v_x·i⃗ et v_y·j⃗ sont perpendiculaires : la norme se calcule avec le théorème de Pythagore ». (l. 308)
- **exercice 1** — Dans 35 % des tirages (forme 1 de q4), Oy est vers le haut en q2 et vers le bas en q4 ; la bonne réponse de q4 est
  dv_y/dt = +g, mais la correction (l. 118) affirme « Sur Oy, a_y = −g » et ne traite jamais q4. *Correction* : soit q4 garde l'axe de
  l'énoncé, soit la forme « vers le bas » vient avec son repère nommé (O, i, j′) et la correction ajoute une étape propre à q4.
- **exercice 1** — q5 au sommet : le leurre « horizontal, comme la vitesse » est la seule option justifiée et la plus longue.
  *Correction* : « horizontal » seul. (l. 110)
- **exercice 2** — L'étape 2 de la correction donne le coefficient de x² positif (0,0252) alors que la réponse de q1 est négative dès
  que j est vers le haut. *Correction* : `${bas ? "+" : "-"}\dfrac{g}{2v_0^2\cos^2\alpha} = ${nb(sgn*k2,4)}`. (l. 180)
- **exercice 2** — q3 : le leurre « exactement par N » porte « h oublié ou soustrait » ou « signe du terme en x² » alors que son retour
  parle d'une comparaison numérique. *Correction* : étiquette propre, par exemple « point non vérifié par le calcul ». (l. 164)
- **exercice 4 (chronophotographie)** — q3 donne v_y en M1 et en M3 ; leur moyenne est exactement v_y en M2, réponse de q2 affichée en
  même temps. *Correction* : donner v_y en M2 et M4 (ou M0 et M2), ou faire calculer a_y depuis les écarts verticaux (Δd = a·τ²) sans
  redonner de vitesse.
- **exercice 4 (chronophotographie)** — q1 : le leurre v_x/2 porte « Δt = τ au lieu de 2τ » alors que l'erreur est l'inverse (diviser par
  2τ). *Correction* : ajouter « Δt = 2τ au lieu de τ ». (l. 274)
- **exercice 4 (graphes)** — q4 : dans 19 % des tirages tt > t0 mais le graphe de v_y s'arrête à (t0 ; 0) (193 tirages sur 1006).
  *Correction* : tracer v_y jusqu'à tm avec un axe négatif, limiter tt à moins que t0, ou changer l'indice. (Voir le bloquant 2.)
- **exercice 4 (protocole)** — qc : la bonne option est la seule qui porte une formule (« multipliée par sin 80°/sin 40° ») face à
  « doublée » et « inchangée ». *Correction* : donner la même forme aux leurres. (l. 248)
- **exercice 5 (V_min)** — q2 écrit « Avec V0 = 21,6 m·s⁻¹ », réponse de q1 arrondie, visible en même temps, acceptée à 2 % : contraire à
  la règle d'en-tête. *Correction* : « Avec la vitesse V_min trouvée » sans la valeur, ou un autre V0 (Vref). (l. 387)
- **exercice 5 (V_min)** — q2 : l'étiquette du leurre « durée de la montée » (voir plus haut). (l. 388)
- **exercice 5 (obstacle)** — Quand le ballon passe sous le filet, q2 et q3 font calculer l'impact au sol au-delà du filet : contradictoire
  dans 12 % des tirages (graine 29 : y(D) = 1,77 < 2,2 et q3 attend x_s = 13,4 > D = 9). Les leurres de q4 sont étiquetés « cos² oublié ».
  *Correction* : imposer y(D) > H_f, ou préciser en q2 « en supposant le filet absent » ; étiqueter les leurres par une erreur de
  comparaison. (l. 356-365)
- **exercice 6** — Étiquettes fausses (voir plus haut). (l. 443, 490)
- **exercice 7** — Plusieurs étiquettes ne correspondent pas au leurre : « derrière le mât » = « le mouvement garde l'élan du navire »
  (c'est l'idée juste, l'erreur est l'élan qui s'use) ; « devant le mât » = « la vitesse horizontale soutient la balle » ; « verticale, non
  nulle » = « vitesse nulle au sommet » ; « se fait sur une droite verticale » = « poids sur l'horizontale ». Le leurre « sort de ce plan :
  le poids n'y est pas contenu » est la seule option justifiée et la plus longue. *Correction* : renommer l'erreur du mât en « l'élan du
  navire s'use en tombant » ; étiquettes propres pour les trois autres ; raccourcir en « sort de ce plan ». (l. 522-523, 529, 543-544)

## À discuter

- **ombre-x** — À la révélation, seules des ombres rouges paraissent sur l'axe x ; la balle n'est jamais montrée (voulu par le plan : les
  positions donneraient la réponse d'ombre-y). *Idée* : montrer une balle qui avance sur l'axe x, ou dire que la balle est cachée.
- **angle-pari** — La révélation fait passer α de 60° à 30° ; aux images 3 à 5 la courbe retombe au-delà de 8,7 m (passage par 45°) sans
  angle affiché. *Idée* : poser directement 30°, ou afficher l'angle courant.
- **graphes** — v_x va jusqu'à 1,4 s, v_y s'arrête à 1,2 s (v_y = 0) : le même enregistrement paraît durer moins longtemps. *Idée* :
  arrêter les deux tracés à 1,2 s, ou prolonger v_y sous zéro. (Signalé deux fois.)
- **portee** — Avant la question, la cote « 3,75 m » de la flèche, à la même échelle que x, sert de règle (la portée vaut ≈ 2,3 fois la
  flèche) et écarte « 17 m ». *Idée* : retirer la cote à portee. (`moteur.js:366`)
- **horaires** — Le leurre « −½·g·t² + v0·cos α·t » est contredit par v_y = −g·t + v0·sin α affichée au-dessus. *Idée* : une erreur de
  primitive plausible. (`moteur.js:288, 294`)
- **chute-libre** — L'indice de « dix fois plus grande » écrit « Dans m·a⃗_G = m·g⃗, que devient m ? » : l'égalité donne la réponse.
  *Idée* : « Le poids de la balle lourde est-il plus grand ? Et son inertie ? ». (`moteur.js:208`)
- **bac2-b** — La question s'intitule « Ligne suivante ? » alors qu'aucune ligne n'est affichée avant. *Idée* : « Première ligne de la
  réponse ? ». (`moteur.js:512`)
- **galere** — Un disque gris sans nom à droite du haut du mât, à côté de la pierre rouge, reste en haut pendant la chute : on peut y voir
  une seconde pierre. *Idée* : le retirer ou le nommer (vigie). (`scenes-a.js:119`)
- **impact** — À la révélation, la parabole se trace en avance sur les points de la chronophotographie. *Idée* : synchroniser par et n,
  ou tracer la courbe après les points. (`moteur.js:413`)
- **exercice 4 (chronophotographie)** — q3 : tolérance de 12 % sur un calcul fait sur des valeurs imprimées exactes (a_y = −10 exactement) ;
  *Idée* : TOL (2 %). (l. 278)
- **exercice 4 (chronophotographie)** — pour v_{y0} = 3 et τ = 100 ms, M3M4 est négatif (−5,00 cm) ; 1 tirage sur 15. (l. 284)
- **exercice 2** — Notation : le gabarit est de niveau 2 (v₀), mais l'énoncé écrit V₀ dans les formes « h > 0 » et « vers le bas ». (l. 173, 176)
- **exercice 3** — La correction ne traite pas q5 (angle complémentaire) ; au gabarit 3 q6, le leurre « 30° » est étiqueté « angle optimal le
  plus grand ». (l. 216, 221-226)
- **exercice 7** — La correction est la même pour tous les tirages et ne couvre pas les questions tirées. (l. 551-554)

## Ce qui n'a pas été vérifié

Écran : 33 étapes vues à 1280 (capture avant chaque question, bandes d'animation) ; à 390 seulement les étapes 4, 7, 9, 12, 17, 18,
21, 22, 27 et 33. Réponses fausses (build local port 6002) : sav-test, chute-libre, vitesse-xy, graphes, portee, impact, bac2-b, q3 ;
curseurs de `tir` testés à 45° et 5 m·s⁻¹.

Non vérifié : les rétroactions fausses des autres questions ; le second essai au téléphone ; les bandes d'entrée image par image au
téléphone ; le thème clair à 390 et le thème sombre à 1280 ; les largeurs 900/1024 ; les exercices à l'écran ; la reprise après
rechargement ; le saut « Je le sais : passer à l'énigme » ; la voix. L'en-tête du site au milieu des captures 390 en pleine page vient
sans doute de l'en-tête fixe : non rapporté.

Science : recalculé avec node depuis `mouvement-plan-outils.js` (T60, T30, TH, TRAJ, V2_SIN, les écarts, S19 : t_P = 1,236 s, CP = 23,5 m,
V_min = 22,6 m·s⁻¹, leurres 11,8 / 1,9 / 25,5 / 17,3 ; S23 : y(D) = 3,96 m, leurres 4,21 / 9,19, x_s = 21,5 m, leurres 22,6 / 7,0, t_s = 1,413 s ;
valeurs des graphes 15 ; 53° ; −10 ; énigme 0,50 s ; Δv⃗ = (0 ; −1) ; copies 9,2 m·s⁻¹ ; ×4). Non vérifié : la lecture de `ok` et `juste` par
`noyau.js` ; le dessin dans le navigateur (position de P et de la bande (π) du décor 19n) ; `frTex` ; `apprentissage-catalogue/mouvement-plan.ts` et
`catalogue.js` ; l'histoire exacte de Gassendi (1641/1642, lieu, type de navire) ; la date des *Discorsi* (1638), seulement comparée à la bible.

Exercices : lecture du fichier au commit be72afd9 ; `node scripts/pilotes-exercices.mjs` (300 tirages par gabarit, aucun défaut) ; au moins trois
tirages de chaque gabarit lus en refaisant les calculs, et de chaque forme pour les gabarits 4, 5, 6 ; balayages de 1000 à 2000 graines sur les
gabarits 1, 4 et 5. Non vérifié : le rendu KaTeX et SVG (écran et téléphone) ; la concordance fine avec la leçon (chiffres significatifs,
notation) ; les identifiants de capacités au-delà du script ; le texte exact des sujets cités (aucune citation dans ces gabarits) ; les
messages d'indice et de retour tels que l'interface les affiche.

## Vérification, tour 1

- **tir** (à corriger) : corrigé. `S.tirVu` n'est plus alimenté par `maj()` mais seulement par les écouteurs des curseurs (une combinaison par geste) ; « Essayer d'autres valeurs » ne change plus qu'un curseur à la fois (angle, puis vitesse, en alternance). Mesuré à 1280 et 390 : 60°/5 → 75°/5 → 75°/10 → 15°/10 → 15°/5 → 30°/5 → 30°/10, phrase masquée ; elle n'apparaît qu'après 45° et deux vitesses au même angle. Conséquence : deux clics au moins pour débloquer « Suivant ».
- **bac2-ed** (à corriger) : corrigé. i⃗ placé à droite de la pointillée de D (X0 + 14, Y0 + 34, ancré au début), j⃗ à droite de l'axe Oy (X0 + 14, Y0 − 28). Regardé à 1280 et 390.
- **ombre-x** (à discuter, trace) : corrigé, « aussi » retiré.
- **bac-ed** (à discuter) : corrigé, V⃗C, sa pointe et son étiquette en couleur d'accent (19n/23r).
- Non traités : angle-pari (balayage par 45°), impact (parabole devant les points), horaires (leurre), ombre-x (balle absente), exercice 7 (corrigé fixe) ; points de discussion qui demandent une décision, pas une réponse lisible avant sa question.
