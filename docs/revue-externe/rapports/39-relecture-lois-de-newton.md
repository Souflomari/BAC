# Relecture externe 39 : /pilote/lois-de-newton (tour 1, commit 903b218)

Rapport de relecture (écran, science, exercices) : 11 bloquants, 35 à corriger, 14 à discuter. Preuves abrégées ;
captures sous `/home/user/lecon-credit-api/tmp/{captures-1280,captures-390,relecture}`.

## Bloquants

1. **plan-ed** : l'étiquette f⃗ n'est pas près de la flèche de frottement, elle est sur la flèche de l'axe i⃗ (descendante). La vraie flèche f⃗ (~20 px, montante) porte « i⃗ ». Avant « Sur Ox : … ± f », l'élève lit f⃗ près d'une flèche dans le sens de la descente : mène au leurre « m·g·sin α + f = m·a_x ». Cause : `scenes-b.js:137`, étiquette à max(fL+26, BW/2+26) du centre. Correction : étiquette de chaque force au bout de sa flèche, même courte (ou f⃗ plus longue hors de la boîte) ; éloigner l'étiquette i⃗.
2. **bac-ed** : même cause. La flèche partant de l'origine de l'axe vers B (i⃗₁) porte « f⃗ », la courte flèche montante (vrai frottement) porte « i⃗₁ ». La figure contredit la dérivation. Deux étiquettes « A », origine de l'axe flottant au-dessus du plan. (`moteur.js:543`, rep 1, xo 0,97 ; `scenes-b.js:137`.) Correction : f⃗ au bout de la flèche montante, i⃗₁ sur l'axe, un seul « A », origine sur le plan.
3. **bac2-ed, bac2-b** : « f⃗ » au bout de la flèche d'axe i⃗ (montante), à côté de « i⃗ ». La vraie f⃗ (~14 px, descendante) est cachée sous la boîte derrière P⃗. Pour 2.1 la figure montre f⃗ poussant vers le haut. Étiquette « O » au pied du plan alors que l'origine de l'axe est un point sans nom au-dessus du plan. Dans bac2-b le solide est entre O et A alors que la question porte sur AB. (`moteur.js:573`, `:613`.) Correction : f⃗ au bout de sa flèche, origine nommée O, solide au-delà de A dans bac2-b.
4. **exercice 1 (chronophotographie)** : dans 38 % des tirages (767 / 2022) l'accélération moyenne attendue est négative ; le contrôle compare des valeurs signées, donc la norme (« valeur ») est refusée. q3 dit « La trajectoire est courbe » alors que q1 et q2 ne valent qu'en ligne droite (M₂M₄ pris pour la distance, (v₅ − v₃)/2τ ≠ ‖Δv⃗‖/Δt sur une courbe) ; le générateur est unidimensionnel. Dans 33 tirages le palet rebrousse chemin avant M₆ (τ = 60 ms, M₂M₄ = 4,20, M₄M₆ = 0,60 cm, v₆ = −0,10). (`exercices/lois-de-newton.js` l. 95-114 ; `nombre.js` l. 30-35.) Correction : « trajectoire rectiligne » ; demander la coordonnée a_x sur l'axe orienté ou |a| ; sortir la direction de v⃗ dans une autre situation courbe ; rejeter v(6τ) ≤ 0.
5. **reaction** : le retour du leurre « 5,0 N » (m·g) dit « Sur un plan incliné, elle ne compense pas le poids » : faux en général (repos, MRU avec frottement : R⃗ = −P⃗). Ici R ≠ m·g parce que le solide accélère (a = 3,0 m·s⁻²). (`moteur.js` l. 483.) Correction : « Ici le solide accélère (a = 3,0 m·s⁻²) : P⃗ + R⃗ = m·a⃗ ≠ 0⃗, donc R⃗ ne compense pas le poids. » Indice : « Le solide est-il en mouvement uniforme ? »
6. **q2** : la copie de scène donne la pente de x = f(t²) en m·s⁻¹ ; l'unité est m·s⁻² (comme l'étape pente-t2 et le plan). (`moteur.js` l. 71, `uv` au lieu de `ua` ; plan l. 396.) Correction : `${cq2} ${sv(ua)}`.
7. **exercice 2** : pour ‖a⃗‖, la tolérance de 2 % accepte a_N seul (a_T oublié) ; le piège a_N est retiré par `pieges()`. 519 tirages / 1000. Graine 1 : ρ = 10, v = 21, a_T = +2, a_N = 44,1, ‖a⃗‖ = 44,145, tolérance 0,88. (l. 166.) Correction : 1 ≤ a_N/|a_T| ≤ 3, ou rejeter dans `tire()` si |‖a⃗‖ − a_N| ≤ 2 × tolérance.
8. **exercice 4** : forme principale, R = √(R_N² + f²) accepte R_N (frottement oublié), 645 / 746 tirages. Graine 2 : m = 1,5, f = 1,0, R_N = 15, R = 15,033, tolérance 0,30. Piège de la l. 299 absent. Correction : f de 0,3 à 0,6 × m·g, ou rejeter si |R − R_N| ≤ 2 × tolérance.
9. **exercice 5** : R accepte R_N dans 872 / 1000 tirages ; à α = 10°, R_N accepte m·g (erreur visée). Graine 1 : R_N = 14,772, R = 14,907, m·g = 15 à 1,5 %. (l. 325, 355.) Correction : retirer α = 10°, f comparable à R_N, ou rejeter si R et R_N à moins de 2 tolérances.
10. **exercice 6** : tolérances propagées depuis 12 % sur a. Forme x(t²) : F − f accepté 249 / 757 ; forme v(t) : m·g·sin α accepté pour f 98 / 732. Graine 10 : F = 12,76, F − f = 11,76, tolérance 1,53 (l. 435). Graine 1 (v(t)) : f = 1,963, m·g·sin α = 2,113, tolérance 0,236 (l. 405). Correction : tolérance relative de 3 à 5 % sur F et f, ou erreur d'un demi-carreau puis vérification dans `tire()`.
11. **exercice 1 (énoncé)** : l'énoncé ne dit pas « rectiligne », q3 dit « courbe », q2 attend (v₅ − v₃)/2τ comme « valeur de l'accélération moyenne » (tangentielle seulement sur une courbe). Graine 7 : τ = 20 ms, M₂M₄ = 4,60, M₄M₆ = 5,00 cm, a = 2,5 (l. 107, 112, 116). Correction : « sur une trajectoire rectiligne » et q3 sur une autre situation, ou demander a_T.

## À corriger

1. **fin** : dans « Voir le détail », les vecteurs sont des cases vides (U+20D7 sans glyphe) et les indices des tirets bas bruts (« Δv⊠ », « a⊠ », « R⊠_N »). Les `sujet` et les paris sont du texte brut que `ix()` ne convertit pas. (`moteur.js:731-735`, `sujet` l. 206, 242, 266, 299, 311, 356, 464, 573.) Correction : les écrire dans le balisage du panneau (*v⃗*, *a*_{N}, *R⃗*_{N}).
2. **accel** : « Δv⊠/Δt » case vide ; « x(t) = −0,40 t² + 0,50 t » se coupe entre « −0,40 » et « t² ». (`moteur.js:267-269`.) Correction : Δ*v⃗*/Δ*t* dans `r` ; espace insécable.
3. **delta** : l'étiquette rouge « Δv⃗ » couvre M₅ et le début de v⃗₅ ; v⃗₃, M₅, Δv⃗ empilés sur 30 px ; pire à 390. (`scenes-a.js:69`.) Correction : étiquette sur le côté de la flèche rouge.
4. **galilee** : avant la question la bille couvre le « h » de « hauteur de départ ». À la révélation : (1) 300 ms de retour de la bille sur le second plan (mouvement inexistant) ; (2) l'angle ne s'affiche que pendant l'aplatissement (« 4° »), jamais à 15° ni 0° ; (3) sur le plan horizontal la bille disparaît à 2,4 s et la flèche « → … » n'apparaît que 0,6 s plus tard. (`moteur.js:181`, `scenes-a.js:315-320`.) Correction : étiquette écartée ; coupe franche au départ plutôt que d'interpoler `bt` ; flèche quand la bille atteint le bord ; angle à chaque état ou jamais.
5. **cheval** : F⃗_{C→P} touche « corde » ; après la révélation la pointe de F⃗_{P→C} tombe sur cette étiquette. (`scenes-a.js:373-375`.) Correction : « corde » sous la corde, F⃗_{C→P} sous sa flèche, loin de F⃗_{P→C}.
6. **composante** : à la révélation le plan passe à 0° puis 90° mais le sous-titre dit « α = 30° » ; à 90° plan, boîte et « m·g·sin α » sortent à droite ; à 0,6 s « m·g·cos α » chevauche l'arc α et P⃗. (`moteur.js:433, 437`.) Correction : sous-titre à l'angle courant (ou masqué), 90° dans le cadre.
7. **masse-pari** : à la révélation la masse double (pente 0,60) mais le sous-titre dit « m = 0,50 kg » ; la ligne « avant » traverse son étiquette « avant : 1,2 m·s⁻² ». (`moteur.js:325, 329`.) Correction : m = 1,0 kg après doublement ; étiquette hors de la ligne.
8. **nature** : à la révélation « a⃗ » est au-dessus de la composante pointillée a_N, pas de la flèche rouge pleine ; « n⃗ » entre les deux, « a_T » touche « G ». (`scenes-a.js:240-241`.) Correction : a⃗ au bout de la flèche pleine, a_N près de la composante, loin de n⃗ et G.
9. **pousse-pari, frein** : la lecture du bas (« chaque écart dépasse le précédent de 0,54 cm », « … plus court de 0,29 cm ») heurte « grille : 1 cm » (« 1 cmchaque »). Dans frein la chronophotographie tient dans un tiers de la grille : v⃗₀, v⃗₁, v⃗₃ tombent sur M₂, M₄, M₆, a⃗ sur M₁, indices illisibles. (`t.lect` (500, 640), `scenes-a.js:82`, grille l. 46.) Correction : lecture au-dessus de la grille ou « grille : 1 cm » dans un coin ; échelle plus grande ou étiquettes décalées dans frein.
10. **horaire-x, horaire** : horaire-x, la moitié du solide dépasse le haut du plan, O, i⃗, j⃗ dessinés dessus. horaire, le solide dépasse le pied et traverse le sol ; la cote « 24,0 m » est dans le triangle gris, pas le long de la pente, extrémité sous le sommet ; « α » sur la cote. (`moteur.js:487` x 0,85 ; `:501` x 0,15.) Correction : solide sur le plan (x borné), cote parallèle à la pente de O au point final, loin de l'angle.
11. **q2 (unité)** : la phrase donne la pente en « m·s⁻¹ » puis a en « m·s⁻² ». (`moteur.js:71`.) Correction : pente en m·s^{−2}, pour que la seule erreur soit « a = pente ».
12. **reaction (étiquette)** : après la révélation l'étiquette rouge « R⃗ » est collée à « R⃗_N ». Correction : R⃗ côté haut de la pente, loin de R⃗_N.
13. **exercice 1 (b)** : « la valeur de la vitesse v_x » attend la coordonnée signée, négative dans 981 / 1978 tirages. (a) : le palet sur coussin d'air accélère ou ralentit sans force mentionnée, contre le principe d'inertie. (b) affiche « +0t » si v₀ = 0 (190 tirages). (l. 116, 127-133.) Correction : « la coordonnée v_x » ; en (a) « soumis à une force constante parallèle au mouvement » (ou table inclinée) ; omettre le terme en t si v₀ = 0.
14. **exercice 2** : v jusqu'à 30, ρ jusqu'à 10 : a_N atteint 90 m·s⁻² pour « un véhicule » (37 % > 20) ; quand |a_T| ≪ a_N, a_N seul passe la tolérance de 2 % dans 51 % des tirages (2029 / 4000). (l. 166.) Correction : a_N ≲ 10 et |a_T| ≥ 0,3·a_N.
15. **exercice 4 et 5** : R accepte R_N dans 86 % des tirages (2610 / 3018 ; exercice 5 : 3439 / 4000), R_N + f dans 310 / 209. Exercice 5 à α = 10° : R_N = m·g accepté dans 792 / 4000 (cos 10° = 0,985). Correction : f/R_N ≥ 0,25 ; retirer α = 10° ou exiger |1 − cos α| > 4 %.
16. **exercice 6 (nœuds)** : « deux points sur des nœuds » faux dans 55 % des tirages (811 / 1461). (l. 429-434 ; a = 0,375, points (4 ; 0,75), (8 ; 1,5).) Correction : X2 et X2/2 multiples de ys, ou retirer la mention.
17. **pousse-pari (0,54)** : « chaque écart dépasse le précédent de 0,54 cm » est faux pour le premier écart après M₂ (M₂M₃ − M₁M₂ = 0,27 cm) ; écarts 3,000 ; 3,000 ; 3,270 ; 3,810 ; 4,350. Correction : « À partir de M₃M₄ … » ou montrer les écarts depuis M₃.
18. **livre** : P⃗ ne part pas de G (x = 450 pour un centre à 500) ; P⃗ et R⃗ sur deux verticales à 100 px alors que P⃗ + R⃗ = 0⃗ ; F⃗_livre→table part du dessous de la table (y = 470) au lieu du contact (y = 400). (`scenes-a.js` l. 400-402.) Correction : P⃗ (500, 345) et R⃗ (500, 400) sur la même verticale, étiquettes seules décalées ; F⃗ au contact, vers le bas.
19. **cheval (droite d'action)** : le retour dit « la même droite d'action » mais F⃗_C→P est à SOL − 55 et F⃗_P→C à SOL − 100. (`scenes-a.js` l. 393-394.) Correction : les deux sur la corde (SOL − 55), étiquettes seules séparées.
20. **retour** : « Le palet du début revient, sans force » et « aucune force » : sur coussin d'air le poids et la réaction se compensent (pseudo-isolé). Même raccourci dans l'exercice 3 q1. (`moteur.js` l. 526-528 ; `exercices` l. 207.) Correction : « sans force horizontale » ou « forces qui se compensent ».
21. **galilee (glossaire)** : l'entrée 'inertie' dit « un corps … garde une vitesse constante » sans centre d'inertie ni référentiel galiléen. (`moteur.js` l. 710.) Correction : « Dans un référentiel galiléen, le centre d'inertie G d'un solide isolé ou pseudo-isolé est au repos ou en mouvement rectiligne uniforme. »
22. **vitesse** : le sujet affiché dans « À revoir » : « v⃗ = M₃M₅/2τ », vecteur égal à une longueur (`moteur.js` l. 206). Correction : « v₄ = M₃M₅/2τ ».
23. **bac-a** : bornes « entre 0,40 et 0,45 » écrites à la main, S24 ne les exporte pas (`moteur.js` l. 558 ; outils l. 147). Correction : exporter vLuMin, vLuMax et en tirer texte et aMin/aMax.
24. **horaire (commentaires)** : les commentaires d'outils donnent les valeurs de l'ancien plan (13,5 m) : T_FAUX_T2 « 9,0 », V_HORAIRE « 9,0 », T_FAUX_DEMI « 2,1 », T_FAUX_DA « 4,5 » ; calculés : 16, 12, 2,83, 8 (outils l. 127-132). Correction : mettre les commentaires à jour.
25. **bac2-b** : B de la figure R 2022 placé avec AB = 2,0 écrit à la main (`scenes-b.js` l. 122). Correction : S22.AB (1,996).
26. **exercice 1 (signes)** : « valeur de la vitesse v_x » et « valeur de l'accélération moyenne » attendent des négatifs ; v_x < 0 dans 250 / 496 tirages de la forme x(t) ; graine 1 : v_x = −12 ; graine 12 : a = −3. Correction : « la coordonnée v_x », « la coordonnée a_x de l'accélération moyenne », ou norme + piège « signe ».
27. **exercice 1 (termes bruts)** : x(t) affiche « +0t » (56 / 1000), « −1t » / « +1t » (52 / 1000) ; correction « v_x(t) = −4t + 0 ». (l. 131, 150.) Correction : omettre le terme si v₀ = 0 ; « t » ou « −t » si |v₀| = 1, énoncé et correction.
28. **exercice 1 (étiquettes d'erreur)** : a·t₀ porte « v₀ pris pour a » alors que le retour dit « Tu as oublié v₀ ». Dans q3 le leurre « uniforme » porte « nature lue sur le signe de a seul » ; le leurre opposé porte la même étiquette même si v_x > 0 (246 / 496). (l. 135, 144-145.) Correction : erreur « v₀ oublié » ; « uniforme » = « a⃗ ≠ 0 ignoré » ; étiquette « signe de a seul » seulement si v_x < 0.
29. **exercice 1 (q3 options)** : la bonne option « tangent à la trajectoire en M₃, dans le sens du mouvement » est plus longue et précise que les leurres ; le leurre « perpendiculaire » porte l'étiquette « v⃗ vers le centre de la courbure ». (l. 112-114.) Correction : « tangent à la trajectoire en M₃ » ou leurres de même précision ; étiquette propre.
30. **exercice 2 (titre)** : « Le virage : a_N, a_T et la nature du mouvement » s'affiche avec tirets bas bruts (`ExercicesPilote.tsx` 377, 444) et annonce une « nature » non demandée (l. 161). Correction : « Le virage : accélération normale et tangentielle ».
31. **exercice 3 (options)** : aimant : les deux leurres sont justifiés, pas la bonne ; passager : deux leurres commencent par « est immobile », la bonne est l'intruse ; référentiel : seule la bonne porte « à vitesse constante ». (l. 210-225.) Correction : justifier toutes ou aucune ; varier les leurres ; ajouter un leurre de même forme.
32. **exercice 3 (correction)** : correction fixe, sans le résultat de a = F/m tiré (graine 1 : 12 m·s⁻²), sans passager ni homogénéité ; titre qui donne la méthode « a = F/m ». (l. 200, 243-247.) Correction : correction construite sur les quatre questions tirées ; titre « Les trois lois en questions courtes ».
33. **exercice 4 (étiquettes)** : F/m porte « (F + f)/m : frottement ajouté » alors que le retour dit « Tu as oublié le frottement » ; R_N = F porte « R_N influençant a_x ». (l. 293, 296.) Correction : erreurs « frottement oublié », « R_N = F (force horizontale projetée sur Oy) ».
34. **exercice 6 (nœuds, tirage)** : « deux points sur des nœuds » : 453 / 757 tirages avec au moins un point entre deux lignes, 178 pour les deux. Graine 5 : y de pas 1, points (3 ; 1,5), (6 ; 3). Correction : X2 pair ou ys = 0,5, ou retirer la mention.
35. **exercice 6 (étiquettes)** : m·g·sin α (accélération oubliée), m·(a − g·sin α) + f (signe de P_x) et m·a (poids et frottement oubliés) portent tous « signe de f » ; le leurre « garde la force constante, change la masse » porte « F et m changés ensemble » alors qu'une seule grandeur change. (l. 391, 418, 447, 448.) Correction : étiquettes « m·a oublié », « signe de P_x », « P et f oubliés », « mauvaise grandeur variée ».

## À discuter

1. **coupe-pari** : après la révélation la caisse est arrêtée (2,0 s, 3,0 m) mais f⃗ reste dessinée ; avant la question un point noir sans nom (première marque) sur la flèche R⃗_N. (`moteur.js:418-423`.) Correction : masquer f⃗ à l'arrêt, marques hors de la ligne du vecteur.
2. **dimension** : « [T] temps » puis « [a] = [v]/[T] = L·T⁻² » : [T] pour la dimension du temps, résultat avec T nu. (`moteur.js:343-344, 714`.) Correction : [v]/[t], « L, T, M les dimensions de base ».
3. **nature** : a_T = −4,0 et a_N = 16 deux fois dans la scène (sous-titre et ligne sous v = 20), v aussi. (`moteur.js:311`.) Correction : une seule fois.
4. **sav-test, q1, composante (étiquettes i⃗, j⃗)** : la flèche des étiquettes vectorielles SVG est au-dessus du bord gauche de la lettre, pas centrée. Correction : centrer la flèche.
5. **livre** : la flèche P⃗ s'arrête au milieu de la table, étiquette sous la table entre les pieds. Correction : P⃗ au bout de sa flèche.
6. **retour (entrée)** : 300 ms à l'entrée, le graphe de l'étape précédente (x contre t², « pente = 0,50 ») s'efface sous la nouvelle scène, deux titres se chevauchent. Correction : coupe franche au changement de scène.
7. **téléphone (q1 à q4, scènes de plan)** : à 390 px le texte de scène fait ~11 px (phrase de la copie, sous-titres, étiquettes de forces) ; le parcours signale 10,9 px aux étapes 8, 9, 18. Correction : phrase de la copie dans le panneau, ou texte de scène plus grand.
8. **virage-pari** : la `piste` est une vue de côté (creux) mais le texte dit « virage » en moto ; a_N = 16 m·s⁻² à 20 m·s⁻¹ sur R = 25 m puis a_T = −4,0 : poids apparent ≈ 2,6 g ; rayon sans source. Correction : « creux »/« bosse », ou R ≈ 40 m.
9. **exercice 4 (f sans la durée)** : 13 % des tirages (130 / 982) f > m·g. Correction : rejeter f > 0,6·m·g.
10. **horizontal** : la scène de plan dessine f⃗ et R⃗_N depuis G, pas depuis la surface de contact (`scenes-b.js` l. 131-141). Choix à confirmer.
11. **exercice 2 (réalisme)** : a_N > 20 dans 370 / 1000 tirages, jusqu'à 90 (graine 3 : ρ = 10, v = 24, a_N = 57,6). Correction : ρ de 30 à 200 m, v de 5 à 20 m·s⁻¹.
12. **exercice 7** : tolérance sur F max(0,12·F ; 0,12·m·a) atteint 30 à 43 % de la réponse (graine 19 : F = 0,332, tolérance 0,144). Correction : relative de 3 à 5 %.
13. **exercice 1 (palet freiné)** : un palet sur coussin d'air ralentit jusqu'à −3 m·s⁻², rien ne le freine dans l'énoncé (graines 12, 14, 15, 21, 23). Correction : mentionner la force ou garder a > 0 avec fil tracteur.
14. **exercice 6 (titre)** : « Lire l'accélération sur une courbe » couvre aussi la forme protocole (1 tirage sur 4) sans courbe. Correction : gabarit à part ou titre ajusté.

## Ce qui n'a pas été vérifié

**Écran.** Les contrôles de fuites (pilotes-fuites, pilotes-fuites-ecran) donnent 0 ; aucune réponse lisible à l'écran ou par l'étape précédente sur les captures « avant » à 1280 et 390. Vérifié : serveur 3702 (arrêté par PID) ; parcours complet 1280×800 avec mouvement réel, 6 questions ratées deux fois (vitesse, delta, accel, an-calc, normale, bac2-ed) ; 18 révélations filmées sur 4,8 s ; parcours 390×844 thème clair.
Non vérifié : les révélations à 390 px ; le thème sombre à 1280 ; la page /pilote/lois-de-newton/exercices et ses 7 gabarits côté écran ; les curseurs `banc` au clavier et leurs valeurs extrêmes ; les cartes de mots une à une ; le mode Voix ; les largeurs 900 et 1024 ; les révélations de vitesse, delta, accel, an-calc, dimension, horizontal, plan-ed, normale, horaire-x, horaire, bac2-a, bac2-b (état « après » seul) ; si les cases vides viennent de la seule police du conteneur ; la physique de la scène du bus (`referentiel`) et la précision des espacements de chronophotographie hors sondages coupe-pari et pousse-pari.

**Science.** Non recalculé : la lecture de la figure R 2024 (point 0,5 s ; 0,42 m·s⁻¹, pente 0,639 du plan), transcription de `docs/sujets/_incoming/pc-spc-2024-r.md` crue sur parole ; la traduction française des Principia (citation du cheval, première loi) et l'affirmation historique sur Galilée ; l'usage de v_G = b·t + c en 2017 N question 1.2 (grep seul) ; le rendu pixel des scènes au-delà des positions lues dans le code ; le rendu KaTeX des vecteurs et indices du panneau ; les énoncés d'exercice en affichage final (formats frTex comme « 30,0° ») ; le catalogue d'apprentissage et `content/pc/lois-de-newton/*.yaml` ; la bible M1/M3 au-delà des lignes lues.

**Exercices.** Examinés : 7 gabarits, 22 à 26 tirages chacun, comptages sur 1000 à 2000 graines (4000 pour les balayages). Restent : le rendu visuel KaTeX et SVG dans le navigateur, la largeur téléphone, l'affichage réel du titre de l'exercice 2 (déduit du code) ; la concordance des chiffres significatifs avec la leçon (sondage seulement) ; la comparaison des formes « 2011 N », « 2019 N », « 2022 R », « 2024 R » aux sujets originaux ; les identifiants de capacités (`pilotes-exercices.mjs` sur 400 tirages ne signale rien) ; la tolérance de 2 % de l'exercice 5 pour un élève qui arrondit sin α à deux décimales (graine 13 : 0,98 contre 1, exactement la limite) ; les banques YAML items.yaml et bank.yaml.

## Vérification, tour 1

Relecture du commit 23d2a00 (1280×800 et 390×844, mouvement réel). Corrections du tour 2, point par point.

**Bloquants**
- **bac2-ed** : corrigé. Le solide revient sur OA (x = 0,45, son bord droit à A) ; F⃗ n'agit que sur OA.
- **plan-ed** : corrigé. Repère hors sujet raccourci (72 px) et posé à xo = 0,97, solide à x = 0,3 : i⃗ et f⃗ ne se touchent plus.
- **bac-ed** : corrigé. Le nom de l'axe i⃗₁ passe sous le plan, le solide est à x = 0,45 : f⃗ et i⃗₁ sont séparés.

**À corriger**
- **livre** : corrigé. P⃗ (depuis G) et R⃗ (depuis le contact) décalées de 14 px, avec un point en G et un point de contact.
- **horizontal, coupe-pari** : corrigé. Étiquette de f⃗ et de F⃗ au-delà du bord du solide quand la flèche finit dedans ; F⃗ remontée de 18 px (plus de double flèche) ; aucune marque de chronophotographie avant la question.
- **virage-pari, an-calc** : corrigé. Étiquette de a⃗ décalée de 24 px le long de la tangente.
- **frein** : corrigé en partie. v⃗₀ s'efface quand les points sont tracés, a⃗ passe au-dessus des Mᵢ, Δv⃗ rapproché de sa flèche. Non corrigé : échelle plus grande et noms de M₄ et M₆ (les noms sont éclaircis à dessein quand les points se serrent).
- **delta, cote-pari** : corrigé. Étiquette de v⃗ᵢ relevée de 52 px, hors des noms des Mᵢ suivants.
- **composante** : corrigé. Axes estompés au-delà de 70° ; noms des composantes masqués hors de 8° à 50° ; m·g·cos α passe de l'autre côté de sa flèche ; solide à x = 0,4 (i⃗ hors du coin).
- **nature** : corrigé. a_T au-dessus-gauche de sa flèche, hors de la piste ; les deux lectures séparées par « ; ».
- **fin (paris)** : corrigé. « sans force horizontale » et « même intensité, des sens opposés ».

**À discuter**
- **masse-pari** : corrigé. 0,50 puis 1,00 kg, sans valeur intermédiaire.
- **coupe-pari** : corrigé (voir plus haut).
- **retour** : corrigé. Coupe franche entre scènes (CSS propre à la leçon, `.scene { transition: none }`).
- **horaire-x** : corrigé par le texte (« ici dessiné plus bas sur le plan »).
- **exercice 3 (passager)** : corrigé. « se déplace avec le train, car il y est assis » (longueur proche des leurres).

**Contrôles** : build, parcours 1280 et 390 (0 défaut), fuites 0 (plafond 0), règles, exercices (2100 tirages), captures d'exercices, token-gate, contrast-gate, syntaxe, tsc, catalogue --strict, typographie : verts.

**Non vérifié** : thème sombre, 900 et 1024 px, révélations à 390 px, exercices au-delà de l'exercice 3, téléphone réel.

## Vérification, tour 2 (relecteur-navigateur, commit c5b9594) — constats tels quels

Bloquants : aucun.

**À corriger**

1. **plan-ed (NOUVEAU, causé par la correction x 0,5 → 0,3)** : Les étiquettes i⃗ et f⃗ sont maintenant bien séparées (corrigé). Mais le solide est descendu au pied du plan : l'arc de α (rayon 96 depuis le pied) passe presque entièrement sous le solide, il n'en reste qu'un bout entre P⃗ et la caisse. L'étiquette « α » se retrouve dans le coin formé par la verticale de P⃗ et la ligne du plan, loin du sommet de l'angle. On la lit comme l'angle entre P⃗ et le plan (qui vaut 90° − α), juste avant le choix « m·g·cos α − f » / « m·g·sin α − f ». C'est exactement le piège que vise le leurre. Preuve : /home/user/lecon-credit-api/tmp/verification-2/z-planed.png (zoom ×3 de run/1280-23-plan-ed-avant.png) ; run/1280-23-plan-ed-complet.png ; 390 : m-390b.png (1re image). moteur.js:448 (x: 0.3), scenes-b.js:107 (ar = 96 quand al ≥ 20). Correction proposée : Remonter le solide (x ≈ 0,45) et garder xo 0,97 avec l'axe raccourci, ou réduire l'arc (ar 64) quand le solide est à moins de BW du pied, pour que l'arc et son « α » restent dégagés au pied du plan.
2. **bac2-ed (à moitié : corrigé, puis un défaut voisin)** : Corrigé : le solide est maintenant sur OA, entre O et A. Défaut voisin, venu du repère de sujet (étiquette de i⃗ passée sous le plan, ilp −28) : la flèche i⃗ part de O et finit au coin bas du solide, et la seule étiquette près de sa pointe est « f⃗ », posée juste au-dessus. La vraie flèche f⃗ n'est qu'un bout de 6 px caché à G, sous la jonction de R⃗_N et P⃗. L'étiquette « i⃗ » se retrouve sous le solide, collée à « α » : on lit « α i⃗ ». Même chose sur bac2-b (« f⃗ (S) » au-dessus de la pointe de i⃗). Preuve : /home/user/lecon-credit-api/tmp/verification-2/z-bac2ed.png (zoom de run/1280-33-bac2-ed-avant.png) ; run/1280-33-bac2-ed-rep2-15.png ; 390 : z-390bac2ed.png ; bac2-b : m-bac.png (en haut à droite). scenes-b.js:139 (dfl = max(fL, BW/2) + 26) et :166-167. Correction proposée : Raccourcir la flèche i⃗ du sujet 22r (elle doit finir avant le solide) et poser « i⃗ » à sa pointe, côté opposé à α ; quand f⃗ est plus courte que la demi-largeur, poser son nom au-dessus du solide, du côté de f⃗, et pas à la hauteur de la pointe d'un axe.
3. **an-calc (NOUVEAU, causé par le décalage +ux·24 de l'étiquette a⃗)** : Le décalage latéral ajouté pour dégager a⃗ de « R = 25 m » dans virage-pari est bon là-bas (corrigé). Mais à 10 m·s⁻¹, a⃗ est courte (4 m·s⁻²) et finit sous la pointe de n⃗ : l'étiquette « a⃗ » tombe exactement sur « n⃗ », les deux sont superposées. Avant la correction, elles étaient côte à côte. Preuve : /home/user/lecon-credit-api/tmp/verification-2/z-ancalc.png (à gauche avant, run de verification-1 ; à droite après : run/1280-12-an-calc-rep1-13.png) ; 390 : m-390a.png (en bas à droite). scenes-a.js:274. Correction proposée : Faire dépendre le décalage de la longueur de a⃗ (au-delà de la pointe de n⃗ quand ‖a⃗‖·SC < longueur de n⃗), ou poser « a⃗ » du côté opposé à n⃗ (−ux).
4. **livre (à moitié : P⃗/R⃗ corrigé, défaut voisin)** : P⃗ et R⃗ sont maintenant deux flèches distinctes, avec un point en G et un au contact (corrigé). Mais en marquant le point de contact (x 507), la figure montre que la réciproque F⃗_livre→table part de x 580, loin de ce point, sur une autre droite d'action. La scène sert à reconnaître une paire réciproque, et les deux forces de la paire (R⃗ et F⃗_livre→table) ne sont ni au même point ni sur la même droite. Preuve : /home/user/lecon-credit-api/tmp/verification-2/run/1280-19-livre-complet.png ; 390 : m-390a.png (en bas au milieu). scenes-a.js:406 (t.Fv.set(580, 400, …)). Correction proposée : Faire partir F⃗_livre→table du point de contact marqué (507, 400) vers le bas, et décaler P⃗ un peu plus à gauche pour que les trois flèches restent lisibles.
5. **composante (presque corrigé)** : Corrigé : le repère s'efface vers 70–80° et ne sort plus du cadre ; à 30°, « m·g·cos α » est dégagé de P⃗ ; les noms disparaissent hors de 8–50°. Reste, dans l'état final : « m·g·sin α » est écrit en travers de la ligne du plan, et l'arc α touche le « sin ». Preuve : /home/user/lecon-credit-api/tmp/verification-2/z-compo.png (run/1280-22-composante-complet.png) ; m-compo.png (images rep2-00 à 15 : 27°, 8°, 0°, 1°, 17°, 68°, 88°, 90°, 79°, 40°, 30°). Correction proposée : Poser « m·g·sin α » au-dessus du plan, au bout de sa flèche, côté solide (décalage +nn), et non en dessous de la ligne de pente.
6. **frein (presque corrigé)** : Corrigé : v⃗₀ s'efface quand les points se tracent (plus de « M₂v⃗₀ ») ; Δv⃗ est sous sa flèche ; a⃗ est au-dessus des Mᵢ. Reste : la flèche F⃗ et le palet couvrent les derniers points (M₇ et les suivants), et la flèche rouge a⃗ est tracée sur la flèche v⃗₁ (même ligne, M₁→M₃). À 390, les étiquettes font environ 8 px. Preuve : /home/user/lecon-credit-api/tmp/verification-2/z-frein.png (run/1280-09-frein-complet.png, ×2) ; z-frein-mid.png ; 390 : run/390-09-frein-rep1-15.png. Correction proposée : Effacer F⃗ (ou la poser sous la ligne) une fois les points tracés, et décaler a⃗ verticalement (comme Δv⃗, dy +22) pour qu'elle ne recouvre pas v⃗₁.

**À discuter**

1. **masse-pari (à moitié)** : La masse affichée ne passe plus par 0,77 kg, mais le test retient tout multiple de 0,25 : pendant le balayage, le sous-titre montre « m = 0,75 kg » alors que la courbe affiche déjà « pente : 0,60 m·s⁻² » (0,60 N / 0,75 kg = 0,80, pas 0,60). Une image avant, le sous-titre dit 0,50 kg alors que la pente vaut 0,91. Non signalé avant, mais présent aussi avant la correction : à la première image de la révélation, « pente : 1,2 » et « avant : 1,2 m·s⁻² » sont superposés (« peavant:1,2… »). Preuve : /home/user/lecon-credit-api/tmp/verification-2/m-masse.png (avant, rep1-00 à 05) ; z-masse.png (en haut : verification-1 rep1-00 ; au milieu : maintenant rep1-00 ; en bas : rep1-02). scenes-c.js:104-106. Correction proposée : Garder 0,50 kg jusqu'à la fin du balayage puis passer à 1,00 kg (mAff = p.mv seulement quand p.mv vaut 0,5 ou 1), et ne faire apparaître « avant : … » qu'une fois les deux courbes séparées.
2. **horaire-x (à moitié)** : Le dessin n'a pas changé (le solide est au milieu du plan, pas en O). Le texte ajoute « (ici dessiné plus bas sur le plan) » : l'énoncé avoue que la figure ne montre pas ce qu'il dit, au lieu de la corriger. Preuve : /home/user/lecon-credit-api/tmp/verification-2/run/1280-26-horaire-x-avant.png ; moteur.js:490-491. Correction proposée : Dessiner le solide en O (x ≈ xo − BW/2/LP) et retirer la parenthèse.
3. **horizontal, bac2-ed : F⃗ décollée de G ; livre : R⃗ hors de la droite de P⃗** : Pour éviter la double flèche, F⃗ part maintenant d'un point 18 px au-dessus de G, sur la droite de R⃗_N, alors que P⃗, R⃗_N et f⃗ partent de G. Dans la scène « la méthode », le seul point d'application montré qui n'est pas G est celui de F⃗. Dans livre, R⃗ est décalé de 14 px de la droite de P⃗ : la figure de l'équilibre montre deux forces égales et opposées sur deux droites parallèles, qui forment un couple. Preuve : /home/user/lecon-credit-api/tmp/verification-2/z-horiz.png (run/1280-20-horizontal-rep1-15.png) ; run/1280-33-bac2-ed-avant.png ; run/1280-19-livre-avant.png. scenes-b.js:141 (FOFF 18) ; scenes-a.js:404-405 (493 / 507). Correction proposée : Pour F⃗/f⃗, garder G comme origine et séparer par la couleur ou l'épaisseur ; pour le livre, réduire l'écart à 4–6 px comme proposé au tour 1.
4. **retour (corrigé, effet global)** : Coupe franche, plus de titres superposés (corrigé). La règle « .scene { transition: none } » supprime le fondu sur tous les changements de scène de la leçon, pas seulement à retour. Je n'ai vu aucun saut gênant sur les étapes filmées. Preuve : /home/user/lecon-credit-api/tmp/verification-2/m-retour.png (pente-t2, puis retour-entree-00 et 01, puis avant) ; lois-de-newton.css:36. Correction proposée : Laisser tel quel si c'est voulu, sinon limiter la règle aux changements de scène (classe posée au changement).

**Bilan et non vérifié du relecteur**

Décompte : 0 bloquant, 6 à corriger (3 nouveaux, causés par la correction : plan-ed α, an-calc a⃗ sur n⃗, livre F⃗_livre→table ; 1 voisin : bac2-ed f⃗ à la pointe de i⃗ ; 2 restes : composante, frein), 4 à discuter.

Les points de la relecture précédente, un par un :
- Bloquants
  - bac2-ed : corrigé (solide sur OA), avec un défaut voisin (étiquettes f⃗ et i⃗).
  - plan-ed : i⃗/f⃗ corrigé, avec un nouveau défaut (α).
  - bac-ed : corrigé (f⃗ au-dessus du plan, i⃗₁ dessous, run/1280-31-bac-ed-avant.png).
- À corriger
  - livre : P⃗/R⃗ corrigé, défaut voisin sur la réciproque.
  - horizontal et coupe-pari (f⃗ sur « caisse ») : corrigé (z-horiz.png, z-390coupe.png).
  - virage-pari (a⃗ contre « R = 25 m ») : corrigé (run/1280-11-virage-pari-rep1-15.png), avec un nouveau défaut dans an-calc.
  - frein : presque corrigé.
  - delta : corrigé (run/1280-08-delta-avant.png).
  - cote-pari : corrigé (run/1280-07-cote-pari-complet.png).
  - composante : presque corrigé.
  - nature : corrigé (a_T au-dessus de la piste, lectures séparées par « ; », run/1280-13-nature-rep2-12.png).
  - fin : corrigé (« sans force horizontale », « même intensité, des sens opposés », run/1280-40-fin-detail.png).
- À discuter
  - masse-pari : à moitié.
  - coupe-pari : corrigé (aucune marque avant la question, m-coupe.png).
  - retour : corrigé.
  - horaire-x : à moitié.
  - exercice 3 (passager) : corrigé dans le code (« se déplace avec le train, car il y est assis » n'est plus la plus longue), pas vu dans le navigateur.

Ce que j'ai fait : checkout détaché de c5b9594 dans la copie de travail (web/node_modules déjà présent). J'ai lancé `next dev` sur le port 3702, puis je l'ai arrêté par ses PID (1257, 1243, 1242, 1227, 1226) ; le next-server 2076, qui sert le port 3904, n'est pas à moi et je n'y ai pas touché. J'ai fait un parcours complet en mouvement réel, thème clair, à 1280×800 et à 390×844. J'ai capturé chaque étape avant sa question, et filmé l'entrée (6 images) et la révélation (16 images, 300 ms) de toutes les étapes changées et de leurs voisines (cote-pari à masse-pari, livre à plan-ed, horaire-x, pente-t2, retour, bac à bac2-a). J'ai répondu faux sur delta, nature (deux fois), composante, plan-ed et bac2-ed (deux fois) : j'ai vu l'indice, le second essai et la révélation après deux erreurs. Le script n'a relevé aucune erreur de page. Scripts et captures : /home/user/lecon-credit-api/tmp/verification-2 (run/1280-*, run/390-*, planches m-*.png, zooms z-*.png). Je n'ai modifié aucun fichier du dépôt et je n'ai rien poussé.

Non vérifié :
- La page des exercices dans le navigateur, et la question du passager à l'écran.
- Le thème sombre et les largeurs intermédiaires (900 et 1024).
- Les révélations à 390 hors de ma liste filmée, que je n'ai regardées qu'en partie (cote-pari, frein, nature, masse-pari et plan-ed vus ; virage-pari et bac2-b non regardés à 390).
- L'effet de « transition: none » sur les étapes non filmées (le contenu figé, les curseurs du banc, le mode Voix).
- Le rendu sur un vrai téléphone.

## Tour 3 (séance de pilotage, après le workflow)

Le workflow `lecon` (run wf_8f20dc0c-13b, 9 agents) a commité directement sur `lecon/lois-de-newton` (5a4f9f2 … c5b9594) :
il n'y avait donc rien à fusionner pour cette partie, le travail est déjà dans l'historique linéaire de la branche.
Les neuf points ci-dessus (six « à corriger », trois « à discuter » : masse-pari, horaire-x, F⃗ décollée de G / couple du livre)
ont été confiés à un seul agent `correcteur-lecon` ; son commit dfd84e8 entre par la fusion 119458d.

**Corrigé** (diff relu, captures à 390 px regardées par la séance : plan-ed, bac2-ed, an-calc, livre, composante, frein, masse-pari, horaire-x)
- **plan-ed** : solide remonté (x 0,45), arc de α de 80 px ; α est dans l'angle au pied du plan, à droite de P⃗, dégagé.
- **bac2-ed, bac2-b** : axe i⃗ du sujet 2022 R raccourci (64 px), il finit avant le solide, « i⃗ » à sa pointe ; quand f⃗ finit dans le solide, son nom passe au-dessus du solide.
- **an-calc** : quand a⃗ est courte, son nom passe de l'autre côté de la flèche ; « a⃗ » et « n⃗ » sont séparés. virage-pari inchangé.
- **livre** : R⃗ et F⃗_livre→table partent du même point de contact, sur la même droite ; P⃗ part de G à 6 px de cette droite ; traits de 4 px.
- **horizontal, bac2-ed** : F⃗ part de G comme les autres forces ; F⃗ épaisse, f⃗ fine.
- **composante** : « m·g·sin α » au bout de sa flèche, au-dessus du plan ; solide à x 0,5.
- **frein** : F⃗ s'efface quand le palet part ; a⃗ décalée de 50 px au-dessus de la ligne des points.
- **masse-pari** : la masse affichée suit la pente tracée (couples vrais 0,50/1,2 ; 0,75/0,80 ; 1,00/0,60) ; « avant : … » n'apparaît qu'une fois les courbes séparées.
- **horaire-x** : solide dessiné en O, repère depuis G ; la parenthèse « (ici dessiné plus bas sur le plan) » est retirée.

**Non corrigé**
- **retour** : la règle `.scene { transition: none }` de la leçon supprime le fondu sur tous les changements de scène de la leçon ; laissé tel quel (aucun saut gênant vu par le relecteur).
- **horaire-x** : à 390 px, le nom « O » tombe dans le contour du solide (vu sur la capture, non signalé par un relecteur).
- **livre** : à 390 px, P⃗ et R⃗ (6 px d'écart à 1280) se lisent presque comme un seul trait ; c'est le prix de l'alignement demandé.
- **frein** : à 390 px les noms des points et des vecteurs restent petits (≈ 8 px) ; M₄ et M₆ ne sont pas nommés.
- **horizontal** : quand f⃗ est très courte, elle se réduit à un crochet à G que seul son nom signale (relevé par le correcteur).
- **bac-2a** : 61 mots pour une cible de 60 (pilotes-regles, cible non atteinte, pas un écart).

**Contrôles sur 119458d** (build, puis serveur sur le port 3700) : `next build` vert ; pilotes-parcours 1280, 390×844 et 390×844 sombre : 40/40 étapes, 7 exercices, aucun défaut (infos : texte de scène 10,9 px aux étapes 8 et 9 à 390 ; texte qui déborde du panneau à 1280, info seulement) ; pilotes-fuites 0 (plafond 0) ; pilotes-fuites-ecran 0 (plafond 0, 26 questions) ; pilotes-regles vert ; pilotes-exercices 2100 tirages, aucun défaut ; pilotes-exercices-captures 7/7, 0 défaut ; catalogue --strict 0 écart ; typographie 0 ; token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc verts.

**Non vérifié**
- Le tour 3 n'a pas eu de relecteur neuf dans le navigateur : seules les captures avant question à 390 px des étapes touchées ont été regardées par la séance, pas les révélations en mouvement (six images à 300 ms) ni le 1280 de chaque étape.
- L'animation de composante (0° → 90° → 30°) avec le solide à x 0,5, image par image.
- bac-ed, coupe-pari, normale et reaction à 390 px après le tour 3.
- Les images d'exercices `exNN-t1-*.png` : le contrôle automatique passe, elles n'ont pas été regardées au tour 3 (aucun exercice touché).
- Le thème sombre à 1280, les largeurs 900 et 1024, un téléphone réel.

## Finitions du 11 décembre

Correcteur dans sa copie (commit 7e5c728, sur 17f46d1), intégré par la séance de finitions sur `finitions/11-dec`.
Diff relu ; captures regardées par la séance à 390 px (livre, frein, horaire-x, horizontal) et à 1280 px (horizontal).

- **horaire-x** (« O » dans le contour du solide à 390) : corrigé. Quand le solide est en O, le nom se pose au-delà du bord du solide, du côté opposé à Ox.
- **livre** (P⃗ et R⃗ confondus à 390) : corrigé en partie. Écart porté de 6 à 12 unités (≈ 4 px à 390). La distinction passe surtout par la couleur : P⃗ est en encre, R⃗ et F⃗_livre→table (la paire) sont en accent, et le point de contact est rouge. Une droite strictement commune ferait recouvrir P⃗ et R⃗ entre G et le contact ; un écart plus grand dessinerait un couple. À trancher si on juge 12 unités déjà trop.
- **frein** (noms ≈ 8 px, M₄ et M₆ sans nom) : corrigé en partie.
  - Les noms sont à 34 unités (≈ 12 px à 390), sur deux rangées ; M₀ à M₇ et M₁₀ sont nommés.
  - M₈ et M₉ ne sont pas écrits : ils sont trop serrés et sous le palet au repos.
- **horizontal** (f⃗ réduite à un crochet) : corrigé. f⃗ a une longueur minimale de dessin (46 unités).
  - Effet de bord : à 3,0 N contre 8,0 N, f⃗ paraît environ 0,6 fois F⃗ au lieu de 0,375. Les valeurs restent dans le sous-titre.
  - Même minimum sur normale, reaction, plan-ed et bac-ed.
- **bac-ed, coupe-pari, normale, reaction à 390** (non vérifiés au tour 3) : regardés par le correcteur. Un défaut trouvé et corrigé : le nom « caisse » / « chariot » était coupé par la droite de P⃗ et R⃗_N ; il est maintenant sous le solide. « (S) » reste dans le solide.
- **retour** (`transition: none`) et **bac-2a** (61 mots) : non touchés, choix assumés au tour 3.

Contrôles du correcteur sur 7e5c728 :
- `next build` vert.
- pilotes-parcours 1280 et 390×844 : 40/40 étapes, aucun défaut.
- pilotes-fuites 0 (plafond 0) ; pilotes-fuites-ecran 0.
- pilotes-regles vert, avec une cible non atteinte sur bac-ed : « dérivation de 5 lignes lue sans ligne choisie », étape non modifiée.
- pilotes-exercices et exercices-captures : 7/7, 0 défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue `--strict` et typographie : verts.

Non vérifié :
- Les bandes de mouvement à 1280.
- Composante, virage-pari et an-calc après le changement commun du nom du solide (captures prises, non regardées une à une).
- Le thème sombre et un vrai téléphone.
