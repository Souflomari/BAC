# Relecture de la leçon `rlc-force` (tour 1)

Décompte du relecteur : 5 bloquants, 24 à corriger, 8 à discuter (le relecteur annonçait « 0 bloquant, 13 à corriger, 4 à discuter » pour l'écran seul ; les exercices en ajoutent). Chaque point : défaut, correction proposée, preuve.

## Bloquants

1. **exercice 6** — U, I, |φ| et R + r sont tirés indépendamment, alors que dans un RLC série cos φ = (R + r)·I/U. La quatrième question dit « avec R + r = … et la même tension efficace U » : même circuit, données contradictoires, parfois impossibles (I > I₀, P > P₀). *Correction* : calculer R + r = U·cos φ/I (ou I = U·cos φ/R + r), recalculer pour rester cohérent, et vérifier I < U/Rt dans `tire`. *Preuve* : exercices/rlc-force.js l. 289-291 ; 875 combinaisons, 220 avec I > U/Rt ou P > P₀, 847 à plus de 5 % de Rt = U·cos φ/I ; U = 2 V, I = 200 mA, φ = 30°, Rt = 50 Ω.
2. **libre-force** — le leurre « à la fréquence de u_G » est vrai (u_G = k·i oscille à N₀). Le retour le reconnaît. *Correction* : « à une fréquence que le générateur G impose » (ou « réglée sur le générateur G »), même retour. *Preuve* : rlc-force-moteur.js l. 145.
3. **exercice 2** — τ ∈ {0,5 ; 1 ; 1,5} avec seulement τ < T/2 donne |φ| = 90°, 108°, 135° dans 44 % des tirages ; impossible en RLC série (|φ| < 90°) ; à 135° l'avance/retard est ambigu. *Correction* : filtrer `t / nT < 0.25`. *Preuve* : 2000 graines ; graine 16 ; ligne 162.
4. **exercice 7** — pour N₀ de 50 à 115 Hz, `figureI` se rabat sur un pas de 1000 Hz : axe 0 à 1000, courbe illisible. *Correction* : rejeter ces tirages (N₀ ≥ 150 Hz comme l'exercice 8) ou ajouter les pas 10, 20, 25. *Preuve* : 167 tirages sur 3000 ; graines 29 et 1553 ; ligne 84.
5. **exercice 8** — la tolérance de r, max(0,15·(R + r), 1) Ω, est ≥ r dans 55 % des tirages : r = 0 accepté. *Correction* : environ 0,03·(R + r), plancher 1 Ω, plafonnée sous r/2 ; ou ne garder que r ≥ 0,2·(R + r). *Preuve* : graines 2 et 3 ; 1658 tirages sur 3000 ; ligne 368.

## À corriger

1. **sav-test** — le titre dit « Le circuit de la leçon précédente » mais le schéma montre un GBF ; gbf-pari dit « On remplace l'interrupteur par un GBF » alors que l'élève n'a jamais vu l'interrupteur. *Correction* : dessiner à sav-test le circuit précédent (E et K), ou réécrire gbf-pari. *Preuve* : captures 01-sav-test-avant, 02-gbf-pari-avant ; moteur l. 114, 124.
2. **r-pari** — sous-titre « R + r = 50 Ω · U = 2,0 V » au-dessus de la seule courbe de 20 Ω (sommet 100 mA). *Correction* : « R + r : 20 Ω → 50 Ω » ou rappeler que la courbe tracée est celle de 20 Ω. *Preuve* : 14-r-pari-avant ; moteur l. 226.
3. **aigu-pari** — pendant la mise à l'échelle I/I₀ les deux axes se superposent, état intermédiaire faux ; l'étiquette « I/I₀ » en italique se lit « ///₀ ». *Correction* : retirer l'axe en mA avant de mettre à l'échelle ; étiquette en romain ou « I / I₀ ». *Preuve* : aigu-f5, aigu-planche, zoom-ii0 ; scenes-b l. 182-193.
4. **aigu-pari** (aussi bande, facteur-q, curseurs, retour) — les courbes de 20 Ω et 50 Ω ne sont pas étiquetées sur la figure. *Correction* : « 20 Ω » et « 50 Ω » au bout de chaque courbe, dans sa couleur. *Preuve* : 15-aigu-pari-apres, 27-retour-entree.
5. **curseurs** — un curseur ou « Montre-moi un exemple » pendant la transition d'entrée : `ctx.stop()` fige la transition, les restes de q-r restent (Q = 2,0, N₁, N₂, pointillés), « N₁ = 124 Hz » chevauche l'encart. *Correction* : poser l'état complet de l'étape avant le geste. *Preuve* : 1280-stop-curseurs-tot, 1280-19-curseurs-auto ; moteur l. 481, 483.
6. **bande** (toute la leçon) — la fonction censée coller un nombre à son unité utilise une espace ASCII : coupures « 144 | Hz », « 57 | mA », « 10,0 | kHz », « 5 | ms », « 29 | mW ». *Correction* : dans `pct`, espace insécable (U+00A0 ou U+202F) pour '$1 $2' et '$1 %'. *Preuve* : moteur l. 404 ; captures 16, 33, 31, 07-phase-faux2.
7. **lodge-pari** — l'étincelle n'apparaît que sur 1 image sur 12 (300 ms), faiblement ; le curseur finit sans étincelle, aucune marque de la position accordée. *Correction* : ralentir le passage ou laisser une marque « accordé ». *Preuve* : lodge-planche ; scenes-a l. 38, 187 ; moteur l. 133.
8. **lodge-pari** (téléphone) — la plaque « ANNÉES 1890 · POUR ALLER PLUS LOIN · HORS EXAMEN » passe sur deux lignes et recouvre le titre « Deux bouteilles ». *Correction* : raccourcir la plaque au téléphone ou descendre le titre. *Preuve* : 390-stop-lodge-pari, 03-lodge-pari-avant (390).
9. **phase** — l'écran ne dit pas quelle courbe est u(t) et laquelle i(t) ; le texte affirme « Ici i(t) passe la première ». *Correction* : légende « Y₁ : u(t) » et « Y₂ : u_R = R·i ». *Preuve* : 07-phase-apres ; scenes-b l. 78-79.
10. **balayage-pari** — à la révélation « N₀ » touche « 100 mA » : « 100 mA^N₀ ». *Correction* : N₀ au pied du pointillé, sur l'axe. *Preuve* : zoom-pic, 11-balayage-pari-apres ; scenes-b l. 203, 208.
11. **p-moy** — « moyenne » coupe la courbe de p(t) ; à p-inst et p-moy « u(t), i(t) » et « p(t) = u·i » chevauchent l'axe vertical. *Correction* : « moyenne » au-dessus du maximum, à droite ; décaler les deux étiquettes d'axe. *Preuve* : zoom-moy, zoom-pinst1, zoom-pinst2 ; scenes-b l. 124-126.
12. **bac-ed** — dès l'entrée, le sous-titre affiche « R + r = 50 Ω », résultat de la question b. *Correction* : sous-titre « U = 5,0 V » (avec L et C) ; R + r après la ligne 3. *Preuve* : 29-bac-ed-entree ; moteur l. 344.
13. **q1** — la justification de la ligne 4 de bac-ed (« −3 dB, c'est I₀/√2, pas I₀/2 ») est presque l'option juste de q1. *Correction* : remplacer par le geste (« je trace la droite à I₀/√2 et je lis les deux intersections »). *Preuve* : moteur l. 350, 379 ; 33-q1-avant.
14. **exercice 2** — le second piège de la question sur N vaut 1/(nT·sens) (ms non converties) mais son retour parle de « divisions » et son étiquette est « période lue sur une demi-période ». *Correction* : retour « Tu as gardé T en millisecondes : convertis-la en secondes… », étiquette « ms non converties en s ». *Preuve* : l. 173.
15. **exercice 5** — l'énoncé dit « en kHz » quand N₀ = 1 000 Hz alors que la figure est en Hz (400…1600). *Correction* : tirer l'unité du même test que la figure (b ≥ 2000). *Preuve* : l. 270, 85 ; 377 tirages sur 3000 (graine 15).
16. **montage** — la baisse du GBF de 2,0 à 1,7 V est affichée alors que le fichier d'outils la classe « à vérifier » ; 1,7 V suppose r_g ≈ 3,5 Ω, un GBF de TP a 50 Ω. *Correction* : sourcer, ou ne pas donner de chiffre (« le voltmètre baisse »), ou valeur cohérente avec 50 Ω. *Preuve* : outils l. 26-27, 49 ; moteur l. 324-325.
17. **exercice 2** — en degrés, le leurre « 2π oublié » vaut (τ/T)·180/π (7,16°) : personne ne l'obtient. *Correction* : v = tau / nT sans `pP`. *Preuve* : graine 4 ; l. 175.
18. **exercice 2** — étiquettes fausses : Q1 « période gardée en divisions » porte « période lue sur une demi-période » ; Q3 « en phase avec u(t) » porte « avance et retard confondus ». *Correction* : étiquettes « période non convertie » et « décalage ignoré ». *Preuve* : l. 173, 177.
19. **exercice 2** — constante de temps avec virgule brute en mode math (« 4, 50 »). *Correction* : `.replace(".", "{,}")` ou `frTex`. *Preuve* : l. 167.
20. **exercice 3** — l'indice de Q3 (« À la résonance, l'impédance vaut Z₀ = R + r ») donne la réponse de Q4. *Correction* : QCM de Z₀ avant I₀, ou indice sans l'égalité. *Preuve* : l. 207, 209.
21. **exercice 3** — étiquettes fausses : leurre U/Z de Q3 (« Z = R + r hors résonance ») ; leurre Um de Q1 (« valeur efficace prise pour le maximum »). *Correction* : étiquette « Z hors résonance reprise à la résonance » ; retirer le leurre Um ou « tension donnée pour l'impédance ». *Preuve* : l. 205, 208.
22. **exercice 4** — le titre « …résonance et surtension » annonce la réponse de Q6. *Correction* : « Le régime forcé et la résonance : vrai ou faux ». *Preuve* : l. 220, 233.
23. **exercice 4** — trois leurres portent l'étiquette d'une autre erreur (Q4 « en opposition », Q5 « nulle », Q6 « erreur de mesure du GBF »). *Correction* : étiquettes « opposition de phase à la résonance », « intensité nulle à la résonance », « surtension prise pour une erreur de mesure ». *Preuve* : l. 231-233.
24. **exercice 5** — (doublon du 15) 12,6 % des tirages : énoncé « kHz », figure en Hz. *Correction* : calculer l'unité une fois.
25. **exercice 5** — « chaque petit carré vaut un cinquième de la graduation principale » est faux en ordonnée (un demi). *Correction* : « en abscisse un cinquième ; en ordonnée la moitié », ou 5 sous-divisions en ordonnée. *Preuve* : l. 90, 91, 270.
26. **exercice 5** — « 10 / (200 mA) = 50 Ω » : unités incohérentes. *Correction* : `\dfrac{10\ \text{V}}{0{,}200\ \text{A}}`. *Preuve* : l. 275, 343.
27. **exercice 7** — N₂ (Q5) calculé avec le Q exact à ±6 % alors que Q4 accepte ±15 % : 30 % des tirages refusent un élève cohérent. *Correction* : tolérance de Q5 ≥ 0,15·ΔN/N₂ (8 à 10 %). *Preuve* : 852 tirages sur 2833 ; l. 335, 337.
28. **exercice 7** — même énoncé faux sur le quadrillage. *Preuve* : l. 326.
29. **exercice 8** — leurre v = U/(2·I₀) sans erreur réelle sur r, étiqueté « résistance de la bobine oubliée ». *Correction* : v = 2·Rt − R, étiquette « I₀ lue au mauvais endroit », ou supprimer. *Preuve* : graine 2 ; l. 369.
30. **exercice 8** — même énoncé faux sur le quadrillage. *Preuve* : l. 363.

## À discuter

1. **lodge-pari** — le curseur glisse sur le fil d'une boucle qui reste identique ; le dessin ne montre pas ce que le curseur change. *Correction* : le curseur raccourcit/allonge la boucle (barre court-circuit). *Preuve* : 03-lodge-pari-avant ; scenes-a l. 158-163.
2. **curseurs** (et retour) — à N₀, i recouvre entièrement u dans l'encart : une seule courbe visible. *Correction* : amplitude différente pour i. *Preuve* : 19-curseurs-fin, 27-retour-entree.
3. **i0-pari** — « On le met en marche à t = 0 » mais la piste de u(t) reste vide. *Correction* : tracer u(t) dès t = 0. *Preuve* : 09-i0-pari-apres ; moteur l. 183.
4. **facteur-puissance** — le leurre « −3,4 mW » se reconnaît sans calcul. *Correction* : le garder pour entraîner au signe, sinon un leurre de même signe. *Preuve* : 23-facteur-puissance-faux2 ; moteur l. 302.
5. **libre-force** — « Libres et entretenues, elles gardent la fréquence propre » : pseudo-période voisine de T₀ sans lui être égale. *Correction* : « libres (à peu près) et entretenues… ». *Preuve* : moteur l. 147 ; scenes-c l. 37 ; ω = 995 contre 1000 rad/s.
6. **q2** — le leurre « Z₀ = R » est faux ici (r = 10 Ω) mais SM 2026 N écrit « Z = R à la résonance ». *Correction* : préciser « (bobine de résistance r) » ou « la résistance de la bobine oubliée ». *Preuve* : bible 02-physique l. 901-902 ; outils l. 25.
7. **exercice 2** — Q2 a 2 % de tolérance alors que τ se lit sur l'écran (en-tête : 12 %). Tient parce que τ est multiple de 0,5 division. *Correction* : LU ou commentaire.
8. **exercice 4** — l'énoncé mêle N ≠ N₀ et « À la résonance, … U ». *Correction* : U dans l'énoncé de Q6.
9. **exercice 5** — ΔN ne couvre que 3 à 5 petits carreaux dans une partie des tirages des exercices 7 et 8. *Correction* : pas plus fin si ΔN < 6 carreaux, ou 15 %.
10. **exercice 6** — le titre annonce le facteur de puissance, aucune question ne le demande ; U sans chiffre significatif (« U = 6 V »). *Correction* : ajouter une question cos φ ou retirer le terme ; même précision que la leçon.

## Ce qui n'a pas été vérifié

Écran : décompte 0 bloquant, 13 à corriger, 4 à discuter. Signalements des contrôles écartés : pilotes-fuites 0 ; pilotes-fuites-ecran E1 (le « 80 » est une graduation en mA) et E3 (rien n'élimine le leurre « 318 Hz ») ; captures 390 pleine page (en-tête chevauchant, artefact) ; bac-ed (troncature « … » vient du noyau commun).

Non vérifié : les 8 gabarits d'exercices (côté écran) ; la justesse scientifique d'ensemble (relue par un autre lecteur) ; les bandes d'animation au téléphone (seul lodge-pari vu à 390 px) ; les curseurs à la main ; saut par la barre des parties, reprise depuis le stockage local, voix, clavier, contraste du thème sombre ; le bouton « passer » de sav-test réussi du premier coup.

Science, non vérifié : source Lodge (Gutenberg 69253, 1er juin 1894, citation, « syntonic jars ») ; valeurs L = 2,5 mH, C = 120 nF, R ≈ 50 Ω de SM 2026 N ; rendu réel des scènes (géométrie relue dans le code) ; noyau.js ; `scripts/pilotes-exercices.mjs` non lancé pour la science ; tirages en masse des gabarits 1, 3, 4, 7, 8 non rejoués statistiquement ; tolérances jugées à la main ; forme du transitoire de `i0-pari`.

Exercices : rendu réel (KaTeX, SVG, téléphone) non regardé ; leçon non relue en entier pour notations et chiffres significatifs ; capacités pc-sm citées non comparées au référentiel ; ordre interne de rlc-force-outils.js non vérifié au-delà de Q() et frequencePropre(). Fait : `node scripts/pilotes-exercices.mjs --tirages 300` vert (2400 tirages) ; lecture de 2 à 4 tirages par gabarit ; balayages de 2000 à 3000 graines.

## Vérification, tour 1

- q-r : corrigé. « 20 Ω » (rNom1) est masqué dès que qr > 0 ; « Q = 2,0 » se lit seul, à 1280 et 390 px.
- sav-test : corrigé. Nouveau jeu `seul` de la scène circuit : le circuit est dessiné sans GBF (fil continu), le texte « laissé seul » devient vrai ; gbf-pari « On branche un GBF » est alors la première apparition du GBF.
- p-moy : corrigé. « moyenne » est posée à Yp(Pmoy) − 10, au-dessus du pointillé rouge.
- exercices 3 et 4 (catalogue) : corrigé. « tension donnée pour l’impédance », « opposition de phase à la résonance » et « surtension prise pour une erreur de mesure » sont associées à « - » ; catalogue régénéré.
- aigu-pari : corrigé. « 50 Ω » est masqué pendant la mise à l’échelle (0,1 < nrm < 0,9) : plus de recouvrement avec « 20 Ω ».
- montage (à discuter) : traité. Le leurre « je lis I telle quelle » devient « je corrige I par le calcul, sans régler le GBF », avec sa rétroaction.
- facteur-q (à discuter) : non traité (empilement N₀ / Q = 5,0 ; P₀), laissé au propriétaire.
