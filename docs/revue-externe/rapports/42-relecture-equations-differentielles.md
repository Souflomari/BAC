# Relecture de la leçon pilote « Équations différentielles » (tour 1)

Commit relu : `df3ba7fb6b5ae8c6eaa81e98d7e9190e7d0a3832`. Décompte : 5 bloquants, 28 à corriger (dont des doublons entre lecteurs), 6 à discuter. Les deux contrôles de fuites (`pilotes-fuites`, `pilotes-fuites-ecran`) sont à 0 dans le paquet.

## Bloquants

1. **famille-ay** — La réponse est écrite dans le texte de l'étape. Le panneau dit « Pour tout réel a fixé, les fonctions y(x) = Ce^{ax} (C ∈ ℝ) sont solutions de y′ = ay », puis demande les solutions de y′ = 3y : il suffit de remplacer a par 3. De plus, l'étape précédente (eq-def) a déjà montré y = Ce^{2x} dans son retour.
   - Correction : retirer la formule générale du texte (elle devient la révélation), et faire trouver la famille en dérivant un candidat, par exemple en demandant laquelle des fonctions vérifie y′ = 3y.
   - Preuve : `web/src/components/pilote/equations-differentielles-moteur.js:165` ; `/tmp/lecon-equations-differentielles/captures-1280/07-famille-ay-avant.png`.
2. **unicite** — On trouve la bonne option en la comparant au texte, sans raisonner. Le texte annonce « prouvons qu'il n'existe aucune autre solution » que Ce^{ax}. La bonne option est la seule qui se termine par « y(x) = Ce^{ax} » ; les deux leurres concluent « y(x) = C » et « y(x) = 0 seulement ». Le leurre « y = 0 seulement » est en plus contredit par la figure (trois courbes solutions non nulles). Même cas que l'exemple 5 (bac-L).
   - Correction : faire porter la question sur la seule déduction intermédiaire (« z est constante » ou « z est nulle » ou « y est constante »), sans conclusion en y dans les options.
   - Preuve : `equations-differentielles-moteur.js:178-189` ; `captures-1280/08-unicite-avant.png`.
3. **fin** — La fiche bilan affiche du balisage brut. La ligne 4 se lit « Δ > 0 : Ae^{r_{1}x} + Be^{r_{2}x} ; Δ = 0 : (Ax + B)e^{r_{0}x} », avec « r_{1}x} » visible tel quel : la mini-syntaxe de la scène ne gère pas un indice dans un exposant. Formule-clé illisible sur bureau comme sur téléphone.
   - Correction : réécrire la ligne avec des indices séparés de l'exposant (par exemple e^{r₁x} avec r₁ en Unicode) ou la passer en KaTeX.
   - Preuve : `equations-differentielles-scenes-c.js:36` ; `captures-1280/35-fin-entree.png` ; `relecture/crop-fin4.png`.
4. **exercice 4** — Dans le cas Δ = 0, la bonne réponse et le leurre « signe inversé » n'ont pas de `$` fermant : texte brut « $(Ax + B)e^{-3x} », alors que le troisième leurre est rendu par KaTeX. La bonne réponse est l'une des deux options brutes, ce qui la désigne à moitié. Le vérificateur ne le voit pas.
   - Preuve : `exercices/equations-differentielles.js`, lignes 224 et 226. Graines 1, 6, 10, 11, 13, 14, 16, 18, 21, 22, 25 sur 25 (environ un tirage sur trois).
   - Correction : `$(Ax + B)${expT(r0)}$` (l. 224) et `$(Ax + B)${expT(-r0)}$` (l. 226). Ajouter au vérificateur un contrôle qui refuse un nombre impair de `$` hors `$$` dans les énoncés, les options et les explications.
5. **CI rendu** — Le job `rendu` de la CI est rouge sur df3ba7fb : `pilotes-parcours.mjs --porte` échoue avec « ✗ equations-differentielles : nom de partie trop long pour la barre (y′ = ay + b, Oscillateur) ». La règle (`web/scripts/pilotes-parcours.mjs:130`) exige que `court || name` de chaque BEATS fasse au plus 9 caractères.
   - Preuve : journal du job 149117430259 (run 48536588864).
   - Correction : raccourcir ces deux champs `court` (≤ 9 caractères) sans toucher à la règle ; relancer `pilotes-parcours.mjs --porte --pilote equations-differentielles`. Lancer aussi les contrôles que le poste Windows n'a pas lancés (next build, pilotes-regles, pilotes-exercices, pilotes-fuites, pilotes-fuites-ecran, syntaxe-vieux-moteurs, liens-fichiers, typo-francaise, test-apprentissage) et corriger ce qu'ils signalent.

## À corriger

1. **sm-ramener** — Une capacité hors du cadre SExp est présentée comme étant pour tous : « Programme SM (utile pour tous) », dans le texte et le titre de la scène. Pas de saut pour PC/SVT. Les autres leçons disent « Filière SM. En PC et SVT, ce n'est pas à ton programme » (`complexes-moteur.js:305`). Correction : formule maison, vrai titre de scène, saut vers « Retour » pour PC/SVT. Preuve : moteur l. 406 ; scenes-a l. 187 ; `25-sm-ramener-avant.png`.
2. **sm-changement** — Texte « Programme SM. » sans dire à PC/SVT que ce n'est pas à leur programme ; question notée pour toutes les filières. Correction : même mention et même saut. Preuve : moteur l. 418 ; `26-sm-changement-avant.png`.
3. **exercice 6** — Le gabarit 6 s'annonce « Programme SM. » ; le détail du bilan le propose à tous (« changement de fonction (programme SM) : exercice 6 »). Correction : mentionner « Filière SM. En PC et SVT, ce n'est pas à ton programme » dans l'énoncé et la ligne du bilan. Preuve : `exercices/equations-differentielles.js:303-323` ; moteur l. 600.
4. **rappel** — La figure ne correspond pas à la question : question sur y′ = −2y + 10 avec y(0) = 8 (palier 5), scène du champ de y′ = −3y + 12 (palier 4). Correction : figure de y′ = −2y + 10 (palier 5 caché jusqu'à la révélation) ou scène neutre. Preuve : moteur l. 274-275 ; `15-rappel-avant.png`.
5. **bac** — La bonne option est la seule qui contienne un calcul et la plus longue ; les leurres ne contiennent aucune formule ; « Intégrer deux fois » n'attrape aucune erreur vue dans la leçon. Correction : leurres de même forme (une action avec sa formule), par exemple « écrire r² + 2r + 1 = 0 » ou « chercher une solution constante y = k ». Preuve : moteur l. 462-466 ; `28-bac-avant.png`.
6. **cafe-pari** — Le pari est tranché par l'écran : le retour de cafe dit « le rythme tombe à 3,3 °C/min », le texte redit « Le rythme de refroidissement a déjà diminué » et « La pièce reste à 20 °C ». Correction : retirer la phrase sur le rythme, leurres plausibles (« descend jusqu'à 20 °C puis s'arrête net »). Preuve : moteur l. 114, 119-125 ; `03-cafe-pari-avant.png`.
7. **champ-curseur** — Trois défauts d'affichage : (1) la courbe rouge passe sous l'étiquette « palier y = 4 (pente 0) » et disparaît derrière son halo entre x ≈ 4,3 et 5,8 ; (2) les tirets du champ traversent les étiquettes « départ y(0) = 8 » et « palier » ; (3) le libellé « Fais glisser le départ y(0) d'abord » écrase le bouton Retour sur deux lignes. Correction : étiquette du palier sous la ligne, tirets masqués sous les étiquettes, libellé raccourci. Preuve : scenes-a l. 84, 299 ; `relecture/cap/1280-champ-8.png`, `1280-champ-4.png` ; `04-champ-curseur-entree.png`.
8. **physique-rc** — « RC₀ » s'affiche avec un « o » gras à la place du 0 en indice (« RCo u_C′ + u_C = E », « τ = RCo ») ; idem « r₀ » dans delta-nul-pari et bac-calc (« Racine double rₒ = 1 »). Correction : `<sub>0</sub>` au lieu du caractère Unicode ₀. Preuve : moteur l. 260, 268, 352, 474 ; `relecture/crop-rc0.png` ; `21-delta-nul-pari-avant.png` ; `29-bac-calc-avant.png`.
9. **bac-calc** — À 390 px, la ligne de calcul est coupée au bord : « y(x) = (Ax + B) » sans le e^x (96 % de la largeur). Correction : couper en deux lignes. Preuve : moteur l. 474 ; `captures-390/29-bac-calc-avant.png` ; `parcours-390.txt`.
10. **palier-pari** — À 390 px, la formule du retour « y′ = ay + b (a ≠ 0) ⟺ y(x) = Ce^{ax} − b/a, C ∈ ℝ » est coupée à « C ∈ I » (97 %). Les noms courts « y′ = ay + b » et « Oscillateur » sont trop longs. Correction : « C ∈ ℝ » sur une seconde ligne ; noms courts raccourcis. Preuve : moteur l. 71-72, 218 ; `captures-390/10-palier-pari-apres.png`.
11. **delta-nul-pari** — À 1280 px, des formules du panneau sont coupées en fin de ligne : « (r + / 3)² = 0 », « y′ / (x) » (eq-def), « (C ∈ / ℝ) » (famille-ay), « y′ = / 3y » (ci-x0), « Δ = 16 − / 52 » (delta-neg), « y′ − 2y = / 4x » et « z′ = / 2z » (sm-ramener), « vers 20 / °C » (retour-cafe), « h′(0) = / 2 » (bac), « T′ / (t) » (newton). Correction : espaces insécables ou élément insécable. Preuve : captures-1280 `21`, `06`, `07`, `23`, `25`, `27`, `28`.
12. **fin** — À 390 px, la fiche « Ce que tu as compris » est écrite à environ 8 px, les exposants à environ 5 px. Correction : présenter les six acquis dans le panneau (texte HTML) à cette largeur, ou sur deux écrans. Preuve : `captures-390/35-fin-entree.png` ; `relecture/crop-fin390.png`.
13. **cafe-pari** — À la révélation, la courbe traverse l'étiquette « (20 ; 29,5) », à gauche du point et sur le tracé ; idem à retour-cafe. Correction : étiquette au-dessus et à droite, ou sous la courbe. Preuve : scenes-a l. 331-333 ; `03-cafe-pari-apres.png` ; `27-retour-cafe-avant.png`.
14. **exercice 6** — Le gabarit `ed-sm-changement` exerce seulement `maths-sm 1.3.20` mais n'a pas de champ `filieres` : proposé à PC et SVT, dont le cadre (sexp 1.2.23 et 1.2.24) ne contient pas le changement de fonction. Correction : `filieres: ["SM"]` ; dans profileHTML (moteur l. 600), ligne réservée aux élèves de SM ou libellée « SM seulement ». Preuve : gabarit l. 304-308 ; modele.js l. 15 ; complexes.js l. 477, 509, suites.js l. 781.
15. **sm-ramener** (second lecteur) — « Programme SM (utile pour tous) » dans le texte et le titre de `sm1` ; `sm-changement` dit seulement « Programme SM. » : les deux étapes ne disent pas la même chose. Correction : dans les deux étapes et le titre de `sm1`, « Filière SM. En PC et SVT, ce n'est pas à ton programme. » ; retirer « utile pour tous ». Preuve : moteur l. 406, 418 ; scenes-a l. 187 ; maths-sexp.yaml l. 67-68.
16. **exercice 4** (second lecteur) — Cas Δ = 0 : option juste et leurre « signe inversé » sans `$` fermant ; 999 tirages sur 3000 contiennent « $(Ax ». Correction : fermer les deux formules.
17. **exercice 4** — Notation fautive quand un coefficient vaut ±1 : « r^2 + 1r − 2 = 0 » (correction et retour du cas Δ > 0), « y'' − 2y' + 1y = 0 » (énoncé du cas Δ = 0), « cos(1x) » (leurre du cas Δ < 0). Lignes 208, 215, 229, 243 ; 327 « 1r », 360 « 1y », 513 « (1x) » sur 3000 graines. Correction : fonction de coefficient (1 → rien, −1 → « − »), comme `expT`.
18. **rappel** (second lecteur) — Champ et sous-titre de y′ = −3y + 12 (palier 4) alors que la question porte sur y′ = −2y + 10 (palier 5). Preuve : moteur l. 274 ; scenes-a l. 118-119. Correction : figure `rap` (champ `RAP.a*y + RAP.b`, sous-titre calculé, palier RAP.palier) ou champ retiré.
19. **signe-a** — Le texte « a < 0 : décroissance exponentielle vers 0 ; a > 0 : croissance sans borne » est faux quand C < 0 (la scène trace −3e^{−2x}, qui monte vers 0). Preuve : moteur l. 203 ; scenes-a l. 113. Correction : « a < 0 : y(x) tend vers 0 (|y| décroît) ; a > 0 et C ≠ 0 : |y(x)| tend vers +∞ ».
20. **forme-ayb** — « palier » désigne −b/a même quand a > 0 (scènes `ayb2`, `sm2`), alors qu'ailleurs il désigne la valeur rejointe. Un élève peut croire que Ce^{2x} + 3 tend vers 3. Preuve : scenes-a l. 134, 193 ; moteur l. 624. Correction : pour a > 0 (et sm2), « solution constante y = −b/a » (resp. « y = 2 ») ; « palier » réservé à a < 0. Ou préciser une fois que les courbes s'en éloignent.
21. **delta-neg** — Dès cette étape, la scène trace e^{−2x}(2cos 3x + sin 3x) et écrit « enveloppe ±√5 · e^{−2x} » : √5 suppose A = 2 et B = 1, que l'étape suivante demande de trouver ; en outre écrit à la main. Preuve : moteur l. 385 ; scenes-a l. 179-184 ; outils l. 118-120. Correction : enveloppes génériques ±e^{−2x} à delta-neg ; courbe et enveloppe √(A²+B²) calculée depuis DNEG pour delta-neg-ci.
22. **bac-2** — Le texte de retour appelle g la solution générale alors que l'énoncé réserve g à la solution particulière. Preuve : moteur l. 502 ; l. 493. Correction : « y(x) = e^{2x}(A cos 3x + B sin 3x), A, B ∈ ℝ ».
23. **eq-def** — « Une équation différentielle seule donne toujours une famille de fonctions » est fausse en général ((y′)² + y² = 0 n'a que y = 0). Preuve : moteur l. 160. Correction : « Les équations du programme (y′ = ay + b, y″ + ay′ + by = 0) ont toujours une famille infinie de solutions. »
24. **champ-curseur** — « Que fait la courbe en passant par y = 4 ? » suggère qu'une courbe non constante atteint y = 4 ; le message final dit « sans jamais le traverser ». Preuve : moteur l. 625 contre l. 624. Correction : « Que fait la courbe quand le départ y(0) vaut 4, puis dépasse 4 ? ».
25. **ci-zero** — L'étape enseigne qu'une condition sélectionne une courbe unique ; la révélation trace trois courbes de la famille (C = 1, 4, −3). Preuve : moteur l. 242 ; scenes-a l. 120-124. Correction : ne tracer que C = AYB.c (ou les deux autres en tirets pâles « autres conditions initiales »).
26. **delta-pos** — Plusieurs nombres écrits à la main au lieu d'être calculés par les outils (« A + B = 1 et A + 2B = 0 », « B = −1, puis A = 1 − (−1) = 2 », « −1 + 2 × 2 = 3 » ; delta-nul-ci, delta-neg-ci, bac-2-ci, palier-pari, q1 (« −24 »), osc-omega (« 81 ») ; scènes FN.rc (6), osc, sm1, sm2, bac22, bac2, étiquettes « palier y = 4/3/2 », « (0 ; 1) », « (0 ; 2) », « période 2π/3 »). Justes aujourd'hui, mais aucun ne suit un changement de données. Preuve : moteur l. 339, 342, 344, 368, 394, 513, 214, 529, 303 ; outils l. 111-124 ; scenes-a l. 126, 134, 149, 155, 165, 183, 193. Correction : construire ces chaînes depuis DPOS, DNUL, DNEG, BAC2, AYB, AYB2, SM2, OSC9.
27. **retour-cafe** — Le coefficient 0,1 est donné sans unité. Preuve : moteur l. 435, 438-439. Correction : « (t en minutes, k = 0,1 min⁻¹) ».
28. **exercice 6** (second lecteur) — Gabarit SM seulement sans `filieres: ["SM"]` : servi à PC et SVT, pas de bandeau « filières SM seulement » (`ExercicesPilote.tsx` l. 448), compté au bilan SExp. Preuve : gabarit l. 304-308 ; modele.js l. 15 ; `EquationsDifferentiellesPilote.tsx` l. 17. Correction : `filieres: ["SM"]`.
29. **exercice 1** — Condition en x₀ : le leurre « y₀e^{ax} » porte l'étiquette « constante C oubliée » alors que l'élève a appliqué la condition comme en 0. Ligne 72. Correction : étiquette « condition initiale traitée en x = 0 » ajoutée à `erreurs` et utilisée ligne 72.
30. **exercice 1** — Condition en x₀ : seule la bonne réponse contient (x − x₀) ; les deux leurres ne l'ont pas (graine 1 : « 7e^{-4x - 2} » | « 7e^{-4(x - 2)} » ✓ | « 7e^{-4x} »). Correction : un leurre qui garde la parenthèse avec une vraie erreur (« y₀e^{a(x + x₀)} » ou « y₀e^{-a(x − x₀)} »), retour adapté.
31. **exercice 1** — Ligne 78 : `r: "On remplace x par x₀ dans Ce^{ax}."` : TeX hors `$`, rendu brut. Correction : `$x$`, `$x_0$`, `$Ce^{ax}$`.
32. **exercice 2** — Le leurre y₀ + p porte l'étiquette « signe du palier inversé (+b/a) » alors que le palier est donné dans l'énoncé ; l'erreur est un signe faux en isolant C. Ligne 128. Correction : étiquette « signe faux en isolant C ».
33. **exercice 4** — Coefficients 1 écrits en clair (graines 11, 13, 14, 18, 21 : « 1y » ; graine 7 : « r^2 + 1r - 2 = 0 » ; graines 2 et 5 : « cos(1x) »). Lignes 208, 215, 229, 232, 243, 246. Correction : petit assistant (« » pour 1, « − » pour −1) appliqué à `${b}y`, `${sg(a)}r`, `${Math.abs(alpha)}x`.
34. **exercice 5** — Contexte physique sans aucune unité (« Une tension vérifie 5u′(t) + u(t) = 6 ») ; C demandé avec `unite: ""`. Lignes 280, 289, 292. Correction : « avec t en s et u en V », `unite: "V"` pour C ; idem pour la forme « grandeur physique », ou présenter comme équation purement mathématique.
35. **exercice 5** — Le leurre C = E porte l'étiquette « terme b recopié comme palier » ; l'élève a confondu C avec le palier. Ligne 295. Correction : étiquette « constante C confondue avec le palier E » et retour « C est l'écart initial au palier : C = u(0) − E ».
36. **exercice 5** — La correction du mode « palier » écrit b non simplifié (\dfrac{10}{4}) alors que le leurre et son retour donnent la valeur simplifiée (5/2). Ligne 283. Correction : `nb(E / tau)`.

## À discuter

1. **plan** (§1.4 et décision 3, `docs/refonte/specs/equations-differentielles.md:87-93, 366`) — La partie 6 (sm 1.3.20) est « accessible à tous avec mention Programme SM (utile pour tous) » : PC/SVT voient une capacité hors de leur cadre avec des questions notées. Trancher si elle est réservée à SM. (Trois lecteurs, même point ; `maths-sexp.yaml` l. 67-68 ; le moteur l. 406 et l. 600.)
2. **palier-pari** — Un calcul à une seule bonne réponse présenté comme un pari (retour « Oui ») ; même cas à delta-nul-pari et newton ; la fenêtre y ∈ [0 ; 10] exclut d'avance k = 12 et k = −4. Préférer « Réponds » ou un vrai pari. Preuve : moteur l. 209-217, 351-358 ; `10-palier-pari-avant.png`.
3. **delta-neg** — La forme e^{αx}(A cos βx + B sin βx) n'a jamais été montrée avant ; la bonne option est la seule qui reprenne −2 et 3 à leur place. Enseigner la forme avant, ou ajouter un leurre qui reprend aussi −2 et 3 (e^{−2x}(A cos 3x) + Be^{3x}). Preuve : moteur l. 378-384 ; `23-delta-neg-avant.png`.
4. **q1** — La copie fautive porte sur la même équation y′ = −3y + 12 que palier-pari, ci-zero : réponse de mémoire. Prendre y′ = −2y + 6. Preuve : moteur l. 41-45, 523-531 ; `32-q1-avant.png`.
5. **osc-pari** — Le texte décrit déjà le mouvement (« rabattue vers l'axe », « relevée vers l'axe ») : le pari « oscille » est presque énoncé. Ne garder que le signe de y″. Preuve : moteur l. 287 ; `16-osc-pari-avant.png`.
6. **physique-rc** — L'axe porte « u_C (V) » et E est tracé à 6 V alors que E n'est donnée nulle part ; RC₀ s'écarte de la notation de la leçon de physique. Écrire « E = 6 V » ou retirer les volts ; expliquer C₀ en une phrase. Preuve : scenes-a l. 142-144.
7. **cafe** — Le modèle k = 0,1 min⁻¹ fait passer le café de 90 à 62,5 °C en 5 minutes, plus vite qu'une tasse réelle. Garder le modèle en le disant (« tasse très exposée, valeurs arrondies ») ou passer à k = 0,05. Preuve : outils l. 30-31.
8. **exercice 6** — Le gabarit ne tire que k ∈ {2, 3, 4, −2, −3} sur une équation toujours identique (cinq énoncés) ; le cas affine (`sm-ramener`) n'a aucun exercice ; le plan §8 annonce davantage. Tirer aussi l'homogène, ajouter un mode affine, ou retirer l'indication de méthode pour mériter le niveau 3.
9. **exercice 4** — Le plan §8 promet des conditions initiales en 0 pour le gabarit 4 ; le code ne pose que la forme générale. Le gabarit 1 annonce aussi y(0) = y₀ et a ∈ {−4…4}\{0}, alors que le code ne tire que x₀ ∈ {1, 2, 3} et exclut a = ±1. Ajouter un mode condition initiale ou aligner le plan.
10. **exercice 2** — Aucune question des six gabarits n'a d'`indice` (0 contre 8 à 33 dans les autres leçons). Ajouter un indice qui ne donne pas la réponse.

## Ce qui n'a pas été vérifié

**Écran.** Relu : les 35 captures « avant » et « entrée » à 1280, les bandes de révélation de cafe-pari, palier-pari, osc-pari et retour-cafe, une partie des captures à 390. Le geste réel du curseur y(0) à champ-curseur fonctionne (« Suivant » se débloque à 8). Réponse fausse à huit questions (famille-ay, unicite, physique-rc, rappel, delta-nul-ci, sm-ramener, bac-calc, q1) : retour, indice et « second essai » s'affichent. Non vérifié : la révélation après une deuxième erreur ; le bouton « Montre-moi » de champ-curseur (après 2 essais ou 20 s) ; les bandes d'entrée des étapes autres que retour-cafe et toutes les bandes de révélation (sav-test, eq-def, signe-a, osc-omega, delta-neg…) ; les exercices dans le navigateur ; les captures à 390 une par une (5 regardées) ; le thème sombre à 1280 ; la voix ; la fiche des mots ; la science et les exercices (autres lecteurs) ; la présence des dipôles RL et LC au programme de physique SVT.

**Science.** Recalculé (node/jiti sur les outils) : toutes les étapes à clé, leurs leurres et leurs retours (café 62,457 → 62,5 ; 45,75 → 45,8 ; 29,47 → 29,5 ; 5,5 ; 3,3 ; paliers 4, 3, 5 ; C = 1 et 3 ; constantes A, B de osc-ci, delta-pos, delta-nul-ci, delta-neg-ci, bac-calc, bac-2-ci) ; courbes dpos, dnul, dneg, bac22, bac2, sm2, osc16 vérifiées par dérivation numérique. Six gabarits générés sur 3000 graines : jamais moins de trois options ni de deux pièges. Moteur non lancé (DOM requis). Non vérifiés : le tracé des tirets du champ, les graduations, le rendu KaTeX des options ; la source primaire (1701, publication anonyme de Newton, statut [S]) ; la transcription du sujet 2022 N comparée seulement à `docs/sujets` ; les étiquettes de conceptions du catalogue d'apprentissage ; l'existence d'un mécanisme du noyau pour masquer des étapes selon la filière.

**Exercices.** 25 tirages par gabarit (graines 1 à 25). Lu en entier : graines 1, 7, 9 (ex. 1), 1, 3, 7 (ex. 2), 1, 5, 18 (ex. 3), 1, 2, 7, 11 (ex. 4), 1, 3, 14 (ex. 5), 1, 6 (ex. 6). `node scripts/pilotes-exercices.mjs --tirages 300` : aucun défaut signalé (il ne voit pas le `$` orphelin). Non vérifiés : la leçon elle-même, le rendu navigateur et la mise en page à 390 px, les graines au-delà de 25, `proche()` sur fractions et signes typographiques, la page `/pilote/equations-differentielles/exercices` compilée.

## Vérification, tour 1

- **sm-ramener, sm-changement (bloquant)** — corrigé : le moteur pose un écouteur `[data-aller]` sur la racine (retiré dans `demonter()`), et les trois règles `.lg-saut` sont dans la feuille de la leçon. Clic réel sur le bouton de sm-ramener : on passe à l’étape 27/35 « Retour à l’énigme ».
- **osc-ci, bac-calc, bac-2-ci, sm-changement (à corriger)** — corrigé : les fonds d’étiquettes passent sous les courbes (groupe entre les tirets et les courbes) ; une étiquette de point se place sous le point quand la courbe monte ; le libellé « solution constante » de sm-changement passe sous la ligne, à gauche.
- **fin (à corriger)** — corrigé : au téléphone, la scène de fin est masquée (classe `ed-vide`, rangée de grille réduite) et la liste `ol.acquis` porte ses numéros.
- **fin, ligne 4 (à corriger)** — corrigé : r₁, r₂ et r₀ en indices Unicode, comme dans la leçon.
- **bac (à corriger)** — corrigé : le leurre se lit « écrire l’équation caractéristique r² + 2r + 1 = 0 ».
- **exercice 1 (à corriger)** — corrigé : le leurre « (x + x₀) » est toujours gardé, seul l’autre leurre est tiré au sort.
- **eq-def (à corriger)** — corrigé : « Une fonction inconnue ».
- **delta-pos (à corriger)** — corrigé : texte de delta-pos, delta-neg, delta-neg-ci, indice de q1 et sous-titres osc16 et cix0 construits depuis DPOS, DNEG, AYB, OSC16 et CIX0.
- **cafe-pari (à discuter)** — non traité : T(10) donné au retour de l’étape cafe est un choix de pédagogie à trancher par le propriétaire.
- Reste `ed-halo` : classe retirée de tNote.

## Finitions du 11 décembre

Le correcteur a travaillé dans sa copie (commits c283ea0 et d8b2240, sur 17f46d1). La séance de finitions a intégré son travail sur `finitions/11-dec`, après avoir relu le diff et regardé à 390 px les captures avant la question de delta-neg, physique-rc et q1.

Le correcteur a revérifié dans le code chaque point du tour 1.

**Déjà corrigés avant ce jour**
- Les 5 bloquants.
- Les points « à corriger » 4 à 13, 16 à 25, 27 et 29 à 36.
- Exercice 6 : `filieres: ["SM"]` était déjà posé, et la mention de filière est dans l'énoncé et dans le bilan (points 3, 14 et 28).

**Corrigés ce jour**
- **26** (nombres écrits à la main) : corrigé en partie. Les textes, retours et formules de palier-pari, ci-zero, q1, delta-nul-pari et delta-nul-ci sont construits depuis les outils. Quelques chaînes de bilan et de scènes peuvent encore contenir des littéraux.
- **palier-pari, delta-nul-pari, newton** (à discuter 2) : libellé « Réponds ». Ces étapes restent non notées.
- **delta-neg** (à discuter 3) : le leurre « oubli de e^{αx} » est remplacé par e^{−2x}(Ae^{3x} + Be^{−3x}). L'erreur visée : ±3i traité comme des racines réelles. Ce leurre reprend aussi −2 et 3.
- **q1** (à discuter 4) : la copie fautive porte maintenant sur y′ = −2y + 6, tirée des outils (`Q1`), et non plus sur l'équation de palier-pari.
- **physique-rc** (à discuter 6) : « E = 6 V la tension du générateur » ; C₀ est expliquée comme la capacité du condensateur, l'indice la distinguant de la constante C. Cette explication est à valider contre la notation de la leçon de physique.
- **cafe** (à discuter 7) : la question précise « modèle idéalisé : tasse très exposée, valeurs arrondies ». Les nombres ne changent pas.
- **exercice 6** (à discuter 8) : mode affine ajouté, y′ − ay = cx. Le correcteur l'a vérifié par calcul sur 3 000 tirages : aucune bonne réponse fausse.
- **exercices 1 et 4** (à discuter 9) : le plan §8 est aligné sur le code.
- **indices** (à discuter 10) : chaque question des six gabarits a un indice qui ne donne pas la réponse.

**Non corrigés, décisions du propriétaire**
- La place de la partie SM pour PC et SVT (à corriger 1, 2, 15 ; à discuter 1).
- cafe-pari : T(10) est donné au retour de cafe.

**Déjà corrigé avant ce jour** : osc-pari (à discuter 5).

**Contrôles du correcteur sur d8b2240**
- `next build` : vert.
- pilotes-parcours à 1280 et à 390 : 35/35 étapes, 0 défaut.
- pilotes-fuites : 0 (plafond 0).
- pilotes-regles : 0 écart.
- pilotes-exercices, 1 000 et 3 000 tirages : aucun défaut dans cette leçon. Un défaut hors leçon apparaît, dans transmission `test-cross-deux-genes` à 3 000 tirages.
- pilotes-exercices-captures : 0 défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue `--strict` (après régénération) et typographie : verts.

**Non vérifié**
- Les bandes de révélation de newton, ci-zero, delta-nul-ci, delta-neg et q1.
- Un tirage affine de l'exercice 6 rendu dans le navigateur.
- Le thème sombre.
