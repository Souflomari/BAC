# Relecture de /pilote/cinetique (tour 1, commit 60c2695)

Décompte : 6 bloquants, 27 à corriger, 11 à discuter (le relecteur annonçait « 1 bloquant, 11 à corriger, 6 à discuter » pour l'écran).
Fichiers : `web/src/components/pilote/cinetique-moteur.js`, `cinetique-outils.js`, `cinetique-scenes-a/b/c.js`, `exercices/cinetique.js`.

## Bloquant

- **bac-2c** : la révélation affiche « Σ(t1/2) = 0,25 − … » au lieu de σ. Cause : noyau.js:292 met en majuscule le premier caractère (σ devient Σ). L'explication vient de cinetique-moteur.js:577. Correction : commencer par un mot (« On calcule σ(t½) = … »).
- **sav-test** : retour sur le leurre « I₂ + e⁻ ⇄ 2I⁻ » : « 0 d'un côté et −2 de l'autre » est faux (−1 à gauche). cinetique-moteur.js l.157. Correction : « −1 d'un côté, −2 de l'autre. Il en faut deux. »
- **bac-vf** : « à 2 t½, x vaut 75 % de x_f » dit comme fait général, et leurre 3 « il en reste encore x_f/4 ». Vrai seulement pour une exponentielle ; l'argument général est la concavité. Le retour du 2e leurre dit « sans exception ». Correction : lier le chiffre à la figure 1 (2 t½ = 48 h, x ≈ 0,375 mmol), idem pour le leurre 3, adoucir « sans exception ». Moteur l.54, 513-515.
- **exercice 6 (QCM σ diminue)** : l'énoncé ne nomme aucune réaction ; le leurre « le nombre d'ions diminue » est défendable. exercices/cinetique.js l.363, 367-368. Correction : nommer la réaction (CH₃COOC₂H₅ + HO⁻ → CH₃COO⁻ + C₂H₅OH) ou changer la question.
- **exercice 6 (lecture de la vitesse)** : sur une partie des tirages, la pente n'est pas lisible à 12 % près (axe σ depuis 0, deux points à 9,4 px d'écart). Graine 44. l.342-351. Correction : axe sur [σ_f − marge ; σ₀ + marge] ou tirages k·n0 ≥ 0,1 ; second point plus loin (t₁ + 2τ).
- **exercice 6 (leurre ions)** : même défaut que le QCM, la bonne réponse ne se déduit pas de l'énoncé (graines 1 à 3, énoncé générique). Correction : nommer la réaction ou remplacer le leurre par une affirmation fausse quelle que soit la réaction.

## À corriger

- **tableau** : à la réponse, la ligne « en cours » disparaît (noyau.js:308 repart de st.pre). cinetique-moteur.js:291-296. Correction : `det: 2` dans le p de la révélation.
- **demi** : la boucle d'animation de « Parcourir pour moi » (ralentit, moteur l.701-711) n'a pas de jeton et continue après le changement d'étape. Correction : l'arrêter au changement d'étape, ne plus poser cto = 1 hors de ralentit.
- **chaud-demi** : la courbe à 40 °C traverse son étiquette (scenes-b l.84, X(4.6), Y(1.62)). Déplacer (X(1), Y(1.9)).
- **bac-demi** : (T) barre l'étiquette « x = 0,25 mmol » (scenes-b l.150). La placer sous x_f/2 ou à droite de t½.
- **bac-v (chiffres)** : l'option juste est la seule à 3 chiffres significatifs (moteur l.52, 542). Même nombre pour les trois.
- **rappel** : au téléphone, le sous-titre touche « x (mmol) » ; il dit de regarder la courbe alors qu'elle est déjà tracée (moteur l.334). Raccourcir, ne tracer qu'après la réponse ou changer la consigne.
- **sigma** : à 390, la ligne « x_f = n_B = C_B V = … » déborde (moteur l.472). La couper en deux.
- **bac-2a** : « énoncé, à gauche » alors qu'il est au-dessus au téléphone (moteur l.549) ; texte de l'énoncé s21 d'environ 7 px (aussi bac-2b, bac-2c). Dire « dans l'énoncé », grossir ou reprendre dans le panneau.
- **chocs** : compteurs en retard d'un tic sur le dessin (outils l.130 ; scenes-a l.151-163). Compter les chocs du tic en cours dès que frac > 0,5.
- **exercice 2 (tableau)** : en-têtes collés (« BécherTempérature »), exercices/cinetique.js:179. Espacement des cellules.
- **exercice 4 (graduations)** : au téléphone graduations d'environ 8 px, chiffres 5-6 px (exercices 4 à 7). Agrandir sous 640 px ou pleine largeur.
- **bac-v (précision)** : les deux points sont lus à 2 chiffres, v affiché avec 3 (1,25 × 10⁻²). Afficher 1,3 × 10⁻² (sciH(S24.v, 1)) dans l'option, le retour et la copie.
- **chaud-pari** : « Pour une transformation totale, … pas x_max » (moteur l.439, l.78). Écrire « … pas la valeur finale x_f = x_max, fixée par le réactif limitant ».
- **exercice 7 (indice τ)** : τ non défini dans l'indice (l.411) ; 75 % général (l.407, 414). Indice : deux points éloignés de (T). Correction : « sur cette courbe, à 2 t½, x ne vaut que 75 % de x_f ».
- **exercice 5 (75 %)** : bonne réponse « Non : x n'atteint que 75 % de x_f » sans renvoi à la figure, valeur écrite à la main (l.320-322). « sur cette courbe », calculer 75 de 1 − 2⁻².
- **exercice 1 (⇄)** : demi-équation « écrite dans le sens où il réagit » garde ⇄ (l.109, 158 ; moteur l.197, 203). Utiliser \longrightarrow ou retirer la mention.
- **points** : « Au-delà de 4 min » écrit à la main (moteur l.330). `${tP}`.
- **tangente-0** : « La droite de 0 à 40 min » à la main (moteur l.368). `${tFin}`.
- **bac-vf (0,75 pt)** : « Question 1 (0,75 pt) » à la main (moteur l.509). `bar24[0]`.
- **fin** : « σ, G, ΔP (PC, SM) : exercice 6 » (moteur l.683) alors que l'exercice 6 ne couvre que σ. « σ et conductivité ».
- **exercice 1 (acide)** : « Les deux oxydants sont en solution acide » (l.151) vide de sens, faux selon les paires. « Le milieu est acidifié » seulement pour h2o2 et mno4.
- **exercice 2 (forme des options)** : q2 et q3 désignent la bonne réponse par sa forme ; le leurre « sans citer de durées » est vrai (l.187, 191-192). Même structure, leurre réellement faux.
- **exercice 2 (amidon)** : l'énoncé parle du « premier bleu » sans l'empois d'amidon (l.182). Ajouter « et quelques gouttes d'empois d'amidon ».
- **exercice 3 (indices bruts)** : « V_E », « V_p/V » et l'étiquette « V/V_p » hors de $…$ (l.240, 241, 211). Écrire $V_E$, $V_p/V$, $V/V_p$.
- **exercice 4 (q2)** : étiquettes ne correspondant pas aux leurres (l.273-274), « courbe bien formée » sans sens. Étiquettes « vitesse supposée constante », « vitesse maximale placée plus tard » ; remplacer le 2e leurre.
- **exercice 4 (q3)** : deux leurres commencent par « Parce que… », pas la bonne (l.275-277). Même tournure.
- **exercice 5 (q2)** : seule « Non » face à deux « Oui », seule à porter un nombre ; étiquettes « 2 t_{1/2} » brute et « moitié de l'axe des x » (l.320-322, 293, 307). Deux « Non » et un « Oui », ou retirer le chiffre ; $2\,t_{1/2}$ ; « moitié de l'axe vertical ».
- **exercice 6 (étiquettes)** : (1) piège σ_f étiqueté « σ₀/2 lu à la place de σ(t½) » ; (2) v×1000 explication à l'envers (l.355) ; (3) « Le volume diminue » étiqueté « conductance liée au seul nombre d'ions » (l.360, 355, 369).
- **exercice 6 (notations brutes)** : « à t_{1/2}, x vaut x_f/2 » et « σ₀/2 lu à la place de σ(t_{1/2}) » (l.372, 339). Mettre entre $.
- **exercice 7 (indice)** : même défaut τ, point « (t₁+τ ; x_f) » (l.411). « Choisis deux points éloignés de la droite (T), lis leurs coordonnées : la pente vaut Δx/Δt ; divise par V en litres ».
- **exercice 7 (étiquettes vrai/faux)** : les trois leurres portent « transformation jugée terminée à 2 t_{1/2} » ; le piège 2·t½ porte « un carreau lu comme une unité » (l.407-409, 397). Étiquettes « concentration niée comme facteur cinétique », « température niée… », « t₁/₂ lu au double ».
- **exercice 8** : l'énoncé donne la réponse à la q2 (« Un choc ne fait réagir que s'il a assez d'énergie ») ; bonne réponse seule « Non » (l.443, 439-441). Retirer la définition, équilibrer les options.

## À discuter

- **horloge** : le bleu de l'empois est peint en rose/bordeaux (scenes-a l.136).
- **q1 / q2** : sous-titres de scène « durée et moitié de la durée », « vitesse volumique » (moteur l.62, 67) orientent vers la réponse.
- **bac-2a** : l'option juste reprend le seul nombre en mol de l'énoncé. Ajouter un leurre en 10⁻³.
- **retour-horloge** : chevauchement de quelques centaines de ms à l'entrée.
- **chocs** : entités immobiles dans les loupes, rien ne montre l'énergie.
- **bac-v** : le début de la question 3 est caché sous le haut du panneau à 1280×800.
- **exercice 6 (tirage)** : k tiré indépendamment de V0 (l.342) ; tirer Δλ réaliste, k = Δλ/V0.
- **exces-pari** : « Tout réactif compte, même en excès » généralise (moteur l.247, 74).
- **chocs (orientation)** : la définition du choc efficace omet l'orientation (moteur l.252, 657).
- **exercice 1 (leurres)** : leurres tous dérivés de la bonne réponse ; étiquette « oublié » sur un coefficient augmenté (l.136-140).
- **exercice 5 / 4 (tolérance)** : 12 % au niveau de la finesse du quadrillage (l.302, 391) ; second point de la tangente (l.256-281).

## Ce qui n'a pas été vérifié

Écran : pilotes-fuites et pilotes-fuites-ecran ne signalent rien. Vérifié en mouvement : tableau, ralentit → demi, deux mauvaises réponses (demi-h2o2, equivalence, tangente-t1, demi, bac-2c), au téléphone rappel, sigma, chaud-demi, bac-2a, bac-2c, fin, premier tirage des 8 exercices aux deux tailles.
Non vérifié : la science et la justesse des exercices ; le parcours SVT et « Passer à la suite » ; le thème sombre à 1280 et le clair à 390 ; les largeurs 900 et 1024 ; le curseur de ralentit ; la voix, le clavier, « Recommencer », le détail du bilan ; mauvaises réponses, indices et autres tirages des exercices ; les bandes d'animation autres que horloge, chocs, points, chaud-pari, chaud-demi, bac-demi, demi, retour-horloge ; téléphone à forte densité de pixels.
Science : valeurs d'outils recalculées (t½ = 6,93 min, etc.). Non vérifiés : faits historiques (Harcourt, Esson), références de sujets, identifiants de capacités du référentiel, affichage pixel par pixel, plausibilité de τ = 10 min. Exercices : `pilotes-exercices --tirages 300` sans défaut ; marges de lecture estimées par modèle, pas à l'œil.

## Vérification, tour 1

Relecture au commit 0951a2d : 2 bloquants (nouveaux), 5 à corriger, 4 à discuter.

Bloquants
- bac-vf : le retour du troisième leurre affichait `${fr(100 - Number(pct2), 0)}` tel quel (chaîne entre guillemets). À corriger : chaîne entre accents graves.
- bac-v : `sciH(S24.v, 1)` donnait 1,2 × 10⁻² (valeur flottante 0,01249999…) alors que 2,5 × 10⁻³ / 0,200 = 1,25 × 10⁻² s'arrondit à 1,3 × 10⁻². À corriger : arrondi après une correction de 1e-12.

À corriger
- fin : la ligne 6 du bilan sortait de la scène au téléphone. À raccourcir.
- chocs : le compteur n'avançait qu'à frac > 0,5 alors que l'anneau est visible dès frac > 0 ; le froid paraissait en avance. À compter dès l'anneau, et à répartir les tirages pour que le cumul à 40 °C reste ≥ celui à 20 °C.
- chaud-demi : « x_f/2 » coupé par la courbe à 40 °C ; « 40 °C » trop loin de sa courbe. À déplacer.
- exercice 8 : l'option juste de a) donnait la réponse de b) (« énergétique ») ; le leurre « basse température » reprenait l'étiquette d'un leurre de a). À reformuler, nouvelle étiquette.
- exercice 2 : « 1er bleu » passait sur deux lignes au téléphone. Espace insécable.

À discuter (traités seulement : bac-vf « 0,375 » → deux décimales ; exercice 2 c), tournure de la bonne réponse alignée sur les leurres)
- bac-2a (leurre en 10⁻³), demi (image fantôme de 0,3 s au fondu), exercice 2 b) (leurre contredit par le tableau) : laissés.

## Vérification, tour 2 (commit 92de639) — constats du relecteur, tels quels

0 bloquant, 2 à corriger, 4 à discuter.

À corriger
- chaud-pari : « Ce défaut RESTE : la relecture 1 l'a manqué. […] Après la réponse, la phrase en gras affiche la notation brute : « pas la valeur finale x_f = x_max, fixée par le réactif limitant. » On voit les tirets bas, sans indice. » Correction proposée : écrire la ligne 439 avec ses indices.
- bac-2a : « Les caractères « n₀ » et « V₀ » (indice Unicode U+2080) s'affichent comme un « o » gras en indice : l'élève lit « nₒ(HO⁻) » et « Vₒ », alors que la scène, juste à gauche, écrit bien n_0 et V_0. Le même glyphe revient dans la rétroaction « Tu as multiplié n₀ par V₀ ». À 1280, « 1 × » et « 10⁻³ mol » tombent aussi sur deux lignes. »

À discuter
- exercice 2 : « Au téléphone, « 1er bleu » tient sur une ligne, mais le tableau mange le retrait droit de l'encadré […] « bleu » finit donc à environ 4 px du bord gris, contre 20 px à gauche. […] le leurre de b) « La transformation va aussi vite » est toujours contredit par le tableau affiché. »
- bac-2a : « Le seul nombre en mol de l'énoncé, « 1 × 10⁻³ mol », est juste au-dessus de l'option juste « 1,0 × 10⁻³ mol », face à 10⁻² et 10⁻⁴. On peut choisir par simple correspondance. »
- fin : « la ligne de dessous, « elle est fixée par le réactif limitant », n'a plus d'antécédent clair. »
- demi : « l'image fantôme de la tangente pendant le fondu de sortie n'a pas été rejouée ici. »

## Après le workflow (séance de reprise, 8 décembre 2026)

Le travail du workflow (commits 60c2695..92de639, sauvegardés sur `sauvegarde/cinetique-wf`) entre dans
`lecon/cinetique` en un commit de fusion de cette séance.

### Corrigé
- chaud-pari : la phrase de la suite écrit *x*<sub>f</sub> = *x*<sub>max</sub> en HTML (capture 390 sombre : indices rendus).
- bac-2a : `n₀`, `V₀` remplacés par `n_0`, `V_0`, que le convertisseur de la leçon rend en indices, dans l'énoncé
  et les rétroactions (et à l'étape du tableau, ligne 421). Capture 390 clair : *n*<sub>0</sub>(HO⁻), *V*<sub>0</sub>.
- fin : « elle est fixée… » devient « la valeur finale est fixée par le réactif limitant ».

Ces trois corrections sont de texte seul, faites directement par la séance (pas de `correcteur-lecon`) : le
plafond de dépense restant (≈ 6 $) ne permettait pas un agent correcteur et sa revérification.

### Non corrigé
- bac-2a : correspondance entre « 1 × 10⁻³ mol » de l'énoncé et l'option juste (leurre en 10⁻³ à ajouter, avec son
  étiquette et le catalogue régénéré) ; « 1 × » / « 10⁻³ mol » coupés à 1280 (non revu).
- exercice 2 : tableau collé au bord droit de l'encadré au téléphone ; leurre de b) contredit par le tableau.
- demi : image fantôme de la tangente au fondu de sortie (`ct` remis à zéro).

### Contrôles (sur l'arbre du commit final, serveur `next start` sur 3700)
`next build` vert ; `pilotes-parcours` 1280, 390×844 et 390×844 sombre : 35/35, aucun défaut ; `pilotes-fuites`
0 (plafond 0) ; `pilotes-fuites-ecran` 0 (28 questions lues) ; `pilotes-regles` vert (info : bac-2a 61 mots pour
une cible de 60) ; `pilotes-exercices` vert ; `pilotes-exercices-captures` 8/8, 0 défaut ; token-gate,
contrast-gate, syntaxe-vieux-moteurs, `tsc` verts ; catalogue `--strict` 0 écart ; typo française verte.

### Non vérifié par cette séance
- Les captures d'exercices (`/tmp/pilotes-exercices-captures/cinetique-390x844-clair`) n'ont pas été regardées
  une à une ; seuls les écrans bac-2a, chaud-pari et fin ont été regardés à 390 (clair et sombre).
- Les animations n'ont pas été revues en mouvement après la fusion (chocs, demi).
- Les largeurs 900 et 1024, la voix, le clavier.

## Finitions du 8 décembre

Séance de finitions sur `lecon/finitions`, sans agent ; commits 6e4e8ce5 et 20cdfd01.

### Corrigé
- **bac-2a, correspondance avec l'énoncé.** Le leurre n₀·V₀ (1,0 × 10⁻⁴ mol, la même étiquette que n₀/V₀) est remplacé
  par 2,0 × 10⁻³ mol, « tu as compté les deux ions de la solution, Na⁺ et HO⁻ », étiquette `cin.coefficient-oublie`
  (une quantité mal comptée dans le tableau) ; spec du catalogue et `docs/refonte/specs/cinetique.md` mis à jour,
  catalogue régénéré. Deux options en 10⁻³ désormais. **Limite assumée** : la bonne réponse reste égale à la donnée
  n₀(HO⁻) de l'énoncé, parce que c'est la question du sujet (x_f = n₀ pour une réaction totale où HO⁻ est limitant) ;
  la citation ne se reformule pas. Le choix de l'étiquette est une décision de cette séance : aucune conception du
  graphe ne nomme exactement « Na⁺ compté avec HO⁻ ».
- **bac-2a à 1280.** « 1 × 10⁻³ mol » est écrit avec des espaces insécables : il tient sur une ligne (capture 1280 regardée).
- **Exercice 2, tableau au téléphone.** L'en-tête « 1er bleu » devient « Durée » (l'énoncé dit « la durée avant le premier
  bleu ») : la colonne finit avec une marge visible à droite de l'encadré (capture 390 regardée).
- **Exercice 2 b), leurre contredit par le tableau.** « La transformation va aussi vite » devient « À θ₁, la transformation
  va plus vite : la concentration est un facteur cinétique » (erreur « facteur confondu », déjà déclarée) ; la
  rétroaction rappelle que B et C ont la même concentration. Catalogue régénéré.
- **demi, image fantôme de la tangente.** Pendant le fondu de sortie, la tangente glissait de l'instant choisi vers
  t = 0 (ct interpolé). La scène garde maintenant la tangente à l'instant où elle a été laissée tant qu'elle s'efface
  (`cinetique-scenes-b.js`). Bande d'entrée de demi à 390 px regardée : la tangente reste à t = 40 min et s'éteint.

### Non corrigé
- La correspondance de fond de bac-2a (voir plus haut) : inhérente au sujet.
- bac-2a : 61 mots pour une cible de 60 (information de `pilotes-regles`, inchangée).

### Contrôles (serveur `next start` sur 3600, build du commit 8b786962 pour l'évolution, 20cdfd01 pour la cinétique)
`next build` vert ; `pilotes-parcours` 1280, 390×844, 390×844 sombre : 35/35, aucun défaut ; `pilotes-fuites` 0
(plafond 0) ; `pilotes-fuites-ecran` 0 (28 questions) ; `pilotes-regles` vert ; `pilotes-exercices` vert (2400
tirages) ; `pilotes-exercices-captures` 8/8, 0 défaut ; catalogue `--strict` 0 écart ; token-gate, contrast-gate,
syntaxe-vieux-moteurs, `tsc`, typo française verts.

### Non vérifié
- Captures regardées : exercice 2 (énoncé, 390), bac-2a (avant, 1280), bande d'entrée de demi (390). Les autres
  captures d'exercices et bac-2a à 390 n'ont pas été regardées une à une.
- Le retour en arrière de demi vers ralentit (la tangente réapparaît par un fondu d'entrée à l'instant 0, sans glisser,
  d'après le code ; non vu).
- Le thème sombre à l'œil, les largeurs 900 et 1024, la voix, le clavier. Aucun relecteur neuf n'a revu ces finitions.
