# Relecture de la leçon complexes-4 (tour 1, commit 8e24814)

Rapport enregistré tel quel (texte des relecteurs, en anglais ou en français selon l'auteur du point).
Trois listes : bloquants, à corriger, à discuter ; puis ce qui n'a pas été vérifié.
Décompte du relecteur : 1 bloquant (l'écran), 14 à corriger, 7 à discuter pour l'écran ; la science et les exercices ajoutent les points ci-dessous.

## Bloquants

### 1. bac-2-c : la réponse se choisit en comparant à l'énoncé
- **Défaut** : La réponse se choisit en la comparant à l'énoncé. Avant la question, l'énoncé cité affiche « … sont cocycliques si et seulement si k = −2 » juste au-dessus des options (moteur l.394, enonce24('3')). Des trois options, seule la bonne, « R réel : k + 2 = 0 », donne k = −2. Les leurres « 3k − 4 = 0 » (k = 4/3) et « 6k² − 12k + 16 = 0 » (aucune racine réelle) sont éliminés sans raisonner. C'est le même cas que l'exemple 5 (bac-L). Fichier : `web/src/components/pilote/complexes-4-moteur.js` l.330-333.
- **Correction** : Retirer l'équation en k des options (garder « R réel / R imaginaire pur / |R| = 1 ») ou écrire des leurres dont l'équation donne aussi k = −2, pour que seul le critère départage les options.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/29-bac-2-c-avant.png` ; `/tmp/lecon-complexes-4/captures-390/29-bac-2-c-avant.png` (k = −2 visible juste au-dessus des trois options).

### 2. exercice 1 : un leurre équivaut à la bonne réponse
- **Défaut** : In the arguments question, the decoy « argument non divisé par n » (α_k = Φ + 2kπ/n) gives the same set of arguments as the right answer when n = 3, Φ = π, and when n = 4, Φ = ±2π/3. Both cases are drawn (q = ±4 for n = 3; q = ±2, ±4 for n = 4). A student who picks it is right but is marked wrong.
- **Preuve** : Drawn by running EXERCICES[0].gen. For z³ = 27e^{iπ}: right answer π/3 + 2kπ/3 gives {π/3, π, 5π/3}; decoy π + 2kπ/3 gives {π, 5π/3, 7π/3 ≡ π/3}, the same set. For z⁴ = 16e^{i2π/3}: right answer π/6 + kπ/2 gives {π/6, 2π/3, 7π/6, 5π/3}; decoy 2π/3 + kπ/2 gives {2π/3, 7π/6, 5π/3, 13π/6 ≡ π/6}, the same set. In general the two sets are equal as soon as (n − 1)Φ ≡ 0 [2π]. File `web/src/components/pilote/exercices/complexes-4.js`, lines 76-82 and 97.
- **Correction** : In tirer, reject any draw where (n − 1)·Φ ≡ 0 [2π], i.e. where angRed((n − 1)·Phi) === 0 (or test equality of the sets {Φ/n + 2kπ/n} and {Φ + 2kπ/n} modulo 24). This removes n = 3 with Φ = π, and n = 4 with Φ = ±2π/3.

### 3. exercice 3 : rétroactions avec i écrit à la main (angle −π/2)
- **Défaut** : In the « centre » variant with angle −π/2, the feedback text has i written by hand where the rotation's own coefficient belongs. On the wrong option « image et antécédent échangés » it says « tu as résolu b − p = i(a − p) ». For −π/2 that equation is equivalent to the right relation a − p = −i(b − p): the feedback presents the right equation as the mistake. On the decoy « terme constant oublié » it says « a = i(b − p) donne p = b + ia », but the value shown is b − ia.
- **Preuve** : Seed with A(−1 − 2i), B(3i), angle (−π/2). Right answer: p = −3 + i. Decoy 2 comes from b − p = −i(a − p). The feedback's equation b − p = i(a − p) gives p = (b − ia)/(1 − i) = (−2 + 4i)(1 + i)/2 = −3 + i, the right answer. Decoy −2 + 4i = b − ia, while the feedback announces b + ia = 2 + 2i. File `exercices/complexes-4.js`, lines 256-257.
- **Correction** : Build both feedbacks from `ei`: « tu as résolu b − p = ${ei}(a − p) » and « a = ${ei}(b − p) donne p = b − a/${ei} = ${T(pconst)} ». Better still, show the computed value of p.

### 4. racines-unite : rétroaction fausse sur e^{ikπ/n}, k ∈ {0, …, n − 1}
- **Défaut** : The feedback for the option e^{ikπ/n}, k ∈ {0, …, n − 1} says « e^{ikπ/n} ne ramène à 1 qu’en k = 0 ». That is false: (e^{ikπ/n})ⁿ = e^{ikπ} = 1 for every even k, so k = 2, 4, … also give solutions. What is wrong with this list is that the odd k are not solutions and half of the solutions are missing.
- **Preuve** : n = 6, k = 2: e^{i2π/6} = e^{iπ/3}, and (e^{iπ/3})⁶ = e^{i2π} = 1. File `complexes-4-moteur.js`, line 110.
- **Correction** : Write for example: « (e^{ikπ/n})ⁿ = e^{ikπ} vaut −1 pour k impair : un point sur deux n’est pas solution, et il manque la moitié des solutions. Le pas est 2π/n. »

### 5. bac-a-2 : « même argument, pas le même module »
- **Défaut** : The feedback for the option « deux quotients égaux, différence nulle » says « ils ont le même argument, pas le même module ». On the example shown the opposite holds: (p − k)/(q − k) = −i and (p − d)/(q − d) = i have the same modulus (1) and different arguments (−π/2 and π/2, equal only modulo π). The same sentence then gives the difference −2i.
- **Preuve** : Computed from the tools: B21.qk = −i, B21.qd = i, B21.mal = −2i. |−i| = |i| = 1; arg(−i) − arg(i) = −π ≢ 0 [2π]. File `complexes-4-moteur.js`, line 298.
- **Correction** : Write for example: « Deux angles égaux à π près ne donnent pas deux quotients égaux : leurs arguments diffèrent de 0 ou π, et leurs modules peuvent différer. Ici les quotients valent −i et i : leur différence vaut −2i, leur quotient −1, réel. »

### 6. exercice 1 : « polygone régulier à 2 côtés »
- **Défaut** : When n = 2 (554 of 2000 draws), the expected answer to the last question says the solutions are « les sommets d’un polygone régulier à 2 côtés ». A regular polygon with 2 sides does not exist, so the option the exercise marks as right states something false. The two decoys and the correction (« 2 solutions, les sommets d’un polygone régulier… ») repeat the same wording.
- **Preuve** : Seeds 3, 7, 8, 9, 15 (e.g. seed 3: z^2 = 81e^{iπ}, right option « polygone régulier à 2 côtés … rayon 9 »). `complexes-4.js` lines 99-101 and 107: the text is built with `${n} côtés` and n is never tested.
- **Correction** : For n = 2, write « deux points diamétralement opposés du cercle de centre O et de rayon ρ » in the right option, in the two decoys and in the correction. Alternatively, drop n = 2 from h.pick([2, 3, 4, 6]) for this question.

## À corriger

### 1. bac-2-b : second facteur calculé avec m = 1 sans le dire
- **Défaut** : Le second facteur est calculé avec la valeur de la figure, m = 1, sans le dire. Le texte affiche « (z₃ − z₁)/(z₃ − z₂) = (−1 + 2i)/(−1 + i) » (moteur l.318 : T.csub(T.C(0,2),B24.z1), avec z₃ = 2i pris pour m = 1). Juste au-dessous, le premier facteur garde m : « (km − m − im)/(km − m) ». Or l'étape `bac` déclare faux ce geste (leurre « a, b, c remplacés par les valeurs… » : « Tu prends un cas particulier pour une preuve »). Le résultat est juste parce que m se simplifie, mais l'écran montre le geste qu'on vient de sanctionner.
- **Correction** : Écrire (2im − m)/(2im − m − im), puis simplifier par m (m ≠ 0) avant d'arriver à (−1 + 2i)/(−1 + i).
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/28-bac-2-b-avant.png`

### 2. bac-a-2 : « Ligne 7 » non numérotée
- **Défaut** : La question s'intitule « Ligne 7 : quel nombre, et que doit-il être ? » et la suite dit « Ligne 7, réel. Ligne 8 : P, D, Q ne sont pas alignés ». Aucune ligne n'est numérotée à l'écran (la dérivation n'a qu'un bloc, la copie de bac-copie non plus) : l'élève ne sait pas de quelle ligne on parle. Fichier : moteur l.295 et l.300.
- **Correction** : Nommer la ligne (« La ligne qui conclut ») ou numéroter les lignes à l'écran.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/25-bac-a-2-avant.png` ; `…/25-bac-a-2-apres.png`

### 3. bac-a-2 : « K et D sont vus depuis [PQ] »
- **Défaut** : Le texte dit « K et D sont vus depuis [PQ] ». C'est l'inverse : l'angle droit est en K et en D, c'est donc [PQ] qui est vu depuis K et D. La suite de l'étape le dit d'ailleurs correctement (« K et D voient [PQ] »). Fichier : moteur l.293.
- **Correction** : « K et D voient [PQ] » (ou « [PQ] est vu depuis K et depuis D »).
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/25-bac-a-2-avant.png`

### 4. difference : étiquette « i − e^{iπ/3} »
- **Défaut** : À la révélation, l'étiquette du point « i − e^{iπ/3} » est placée à gauche (outils l.416, pos « l ») et son « i » tombe sous le trait du cercle. À 1280 on lit « − e^{iπ/3} », qui est un autre point. Sur téléphone, les étiquettes e^{i5π/12} et e^{iπ/3} sont empilées et se touchent.
- **Correction** : Placer l'étiquette à l'intérieur du cercle (sous ou au-dessus du point) et écarter e^{i5π/12} de e^{iπ/3}.
- **Preuve** : `/tmp/lecon-complexes-4/relecture/z-difference-label.png` ; `/tmp/lecon-complexes-4/relecture/z-390-difference.png`

### 5. composee-trans : étiquette « O′ »
- **Défaut** : L'image de O par t ∘ r porte l'étiquette « O′ » (outils l.497, l1:"*O*′"). Or l'étape écrit la composée z″ = iz + 2, et l'étape précédente nomme O″ et A″ les images par la composée. Ici O′ = r(O) = O : l'étiquette désigne le mauvais point.
- **Correction** : Étiqueter « O″ ».
- **Preuve** : `/tmp/lecon-complexes-4/relecture/z-trans-O.png`

### 6. developper : graduations sur la courbe
- **Défaut** : Les graduations −π/2, π/2 et 3π/2 sont posées exactement là où cos 3x coupe l'axe (scenes-a l.62, Y(0)+32). La courbe passe à travers ces nombres, et π/2 devient illisible, à 1280 comme sur téléphone.
- **Correction** : Décaler les étiquettes de graduation (sous l'axe avec un fond, ou entre deux zéros) ou leur donner un halo de fond.
- **Preuve** : `/tmp/lecon-complexes-4/relecture/z-developper-ticks.png` ; `/tmp/lecon-complexes-4/captures-390/08-developper-avant.png`

### 7. fin : lignes 4 et 5 coupées (téléphone)
- **Défaut** : Sur téléphone, les lignes 4 et 5 de « Ce que tu as compris » sont coupées au bord droit : « Composer : les angles s'ajoutent, les rapports se m… » et « (z − a)/(z − b) imaginaire pur : un cercle de diamètre… ». Les sous-lignes font environ 8 px (scenes-c l.35, une seule ligne de texte SVG par item).
- **Correction** : Couper les items en deux lignes sur écran étroit, ou les passer en HTML qui revient à la ligne.
- **Preuve** : `/tmp/lecon-complexes-4/captures-390/34-fin-entree.png`

### 8. fin : ligne 5 du bilan perd « privé de A et de B »
- **Défaut** : La ligne 5 du bilan dit « (z − a)/(z − b) imaginaire pur : un cercle de diamètre [AB] ». Elle perd « privé de A et de B » (et « non nul »), que angle-droit et q3 ont précisément exigé (moteur l.63).
- **Correction** : « … : le cercle de diamètre [AB], privé de A et de B ».
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/34-fin-entree.png`

### 9. sav-rappel : formules illisibles sur téléphone
- **Défaut** : Sur téléphone, les trois formules à retenir (Moivre, Euler, demi-tour) n'existent que dans la scène, en environ 9 px, avec des légendes d'environ 8 px. Le panneau ne les nomme que par des mots (« La formule de Moivre. »).
- **Correction** : Écrire les formules dans le panneau, ou agrandir la scène savoir sur écran étroit.
- **Preuve** : `/tmp/lecon-complexes-4/captures-390/02-sav-rappel-entree.png`

### 10. barycentre : écritures mélangées
- **Défaut** : Les options mélangent deux écritures : le leurre « 1 + (3/2)i » et la bonne réponse « 3 + ½i », la seule écrite avec le glyphe ½. Elle se distingue donc par sa typographie. De plus, « (B, 3) » se coupe entre « (B, » et « 3) » à 1280 comme à 390.
- **Correction** : Même écriture partout (« 3 + (1/2)i » ou « 3 + i/2 ») et une espace insécable dans « (B, 3) ».
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/22-barycentre-avant.png` ; `…/captures-390/22-barycentre-avant.png`

### 11. composee-rot : angle de r₂ démesuré
- **Défaut** : L'angle de r₂ s'affiche en grande fraction avec de grandes parenthèses, « (−π/3) » sur trois lignes, alors que celui de r₁, sur la ligne au-dessus, est écrit en ligne « π/3 » (moteur l.210, M(\left(…\right))). La ligne est démesurée.
- **Correction** : Écrire l'angle en ligne, « (−π/3) », comme pour r₁.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/16-composee-rot-avant.png`

### 12. bac : formules coupées au milieu d'une parenthèse (téléphone)
- **Défaut** : Sur téléphone, les formules de l'énoncé cité se coupent au milieu d'une parenthèse : « 2p = b + a + (a − / b)i », « k = / a + (i/2)(c − b) ». Dans l'option juste, « 2d = » se sépare aussi de « b + c ».
- **Correction** : Empêcher la coupure à l'intérieur de chaque formule (classe nw ou équivalent), sans toucher au texte cité.
- **Preuve** : `/tmp/lecon-complexes-4/captures-390/23-bac-avant.png`

### 13. centre-deux-points : étiquettes traversées par l'axe (téléphone)
- **Défaut** : Sur téléphone, les étiquettes « A(1 + 3i) » et « P(1 + i) » sont traversées par l'axe des imaginaires, et « A(1 + 3i) » recouvre la graduation 3.
- **Correction** : Placer ces deux étiquettes à droite de leur point sur écran étroit.
- **Preuve** : `/tmp/lecon-complexes-4/relecture/z-390-centre.png`

### 14. polygone-pari : étiquette d'arc sur l'axe
- **Défaut** : À la révélation, l'étiquette d'arc « × e^{i2π/3} » de gauche est posée sur l'axe des réels : le trait la barre. Sur téléphone, elle touche aussi la graduation −1 et le cercle.
- **Correction** : Écarter cette étiquette de l'axe (plus haut ou plus bas que l'arc).
- **Preuve** : `/tmp/lecon-complexes-4/relecture/z-pari-label.png` ; `/tmp/lecon-complexes-4/captures-390/03-polygone-pari-apres.png`

### 15. racines-unite : « k = n redonne k = 0 »
- **Défaut** : The feedback for the option e^{ikπ/n}, k ∈ {0, …, n} says « k = n redonne k = 0 : il y a n solutions, pas n + 1 ». That holds for the right formula, not for this option: here k = n gives e^{iπ} = −1, not 1, and the list has n + 1 distinct points (a closed half-circle).
- **Preuve** : The file's own check, `complexes-4-outils.js` line 123: « k = n donne e^{iπ} = −1 ». Feedback text: `complexes-4-moteur.js`, line 111.
- **Correction** : Write for example: « Deux erreurs : le pas est 2π/n, et avec le bon pas k = n redonne k = 0 ; il y a n solutions, pas n + 1. »

### 16. angle-droit : « un quotient réel donne la droite (AB) privée de A et de B »
- **Défaut** : The text shown after the question says « un quotient réel donne la droite (AB) privée de A et de B ». At A the quotient is 0, which is real, so A belongs to the set where the quotient is real. Only a real non-zero quotient gives the line minus A and B.
- **Preuve** : z = −1 gives (z + 1)/(z − 3) = 0 ∈ ℝ. File `complexes-4-moteur.js`, line 255.
- **Correction** : Write « un quotient réel non nul donne la droite (AB) privée de A et de B ». This also matches the wording of the decoy, line 253.

### 17. q3 : « non nul » absent de la copie
- **Défaut** : The student's copy says « (z − a)/(z − b) est imaginaire pur », with no « non nul ». The right option answers « le cercle de diamètre [AB], privé de A et de B ». With the usual convention Re(z) = 0, 0 counts as imaginaire pur, so A belongs to the set and the answer would be the circle minus B only. The lesson says « imaginaire pur non nul » itself at angle-droit (line 247).
- **Preuve** : At z = a the quotient is 0 and Re(0) = 0. Files `complexes-4-moteur.js` line 353 (the copy) and line 355 (right option); COPIES[2] at line 56.
- **Correction** : Write « non nul » in the copy and in COPIES[2] (« (z − a)/(z − b) imaginaire pur non nul »). Alternatively, keep the copy and give the answer « privé de B ».

### 18. bac-a-2 : sens de « vus depuis » (doublon du n° 3)
- **Défaut** : The text says « K et D sont vus depuis [PQ] ». The direction is reversed: it is K and D that see the segment [PQ] under a given angle. The lesson's own wording at cocyclique is « C et D voient [AB] ».
- **Preuve** : File `complexes-4-moteur.js`, line 293; compare line 257.
- **Correction** : Write « K et D voient [PQ] : on compare les angles en K et en D. »

### 19. q4 : « est un module négatif »
- **Défaut** : The feedback for the option « module √2, argument 3π/4 » says « −√2e^{i3π/4} est un module négatif ». A complex number is not a modulus. The point is that −√2 is a negative coefficient, which therefore cannot be the modulus.
- **Preuve** : File `complexes-4-moteur.js`, line 363.
- **Correction** : Write for example: « dans −√2e^{i3π/4}, le coefficient −√2 est négatif : ce n’est pas une forme exponentielle, le demi-tour ajoute π à l’argument. »

### 20. exercice 1 : n = 2 (doublon du n° 6)
- **Défaut** : n = 2 is drawn, and the right option of question 4 then reads « les sommets d’un polygone régulier à 2 côtés ». Two diametrically opposite points are not a polygon. The decoys use the same wording.
- **Preuve** : Seed drawn: z² = 81e^{iπ}. File `exercices/complexes-4.js`, lines 74 and 99-101.
- **Correction** : For n = 2, write « deux points diamétralement opposés du cercle de centre O et de rayon ρ ». Alternatively, keep only n ≥ 3 for this question.

### 21. exercice 2 : « Tu as pris la partie réelle » (sin x − sin y)
- **Défaut** : In the « sin x − sin y » form, the decoy 2sin a sin b gets the feedback « Tu as pris la partie réelle ». The real part of 2i sin b e^{ia} is −2sin a sin b, not +2sin a sin b, so the feedback does not describe the option shown.
- **Preuve** : Re(2i sin b (cos a + i sin a)) = −2 sin a sin b. File `exercices/complexes-4.js`, line 207.
- **Correction** : Either set the decoy to −2sin a sin b (the real part, read by mistake), or change the feedback to « tu as pris un produit de sinus (partie réelle, au signe près) : la partie imaginaire de 2i sin b e^{ia} est 2 sin b cos a ».

### 22. exercice 4 : explication de la correction toujours « réel »
- **Défaut** : The correction line under the value of the quotient always explains « Deux angles égaux à π près : ce quotient de quotients est réel. » It is also shown in draws where D is off the circle and the number is not real, so it contradicts the next line.
- **Preuve** : File `exercices/complexes-4.js`, line 387; cocy = false in one draw out of three (line 350).
- **Correction** : Make the explanation depend on reelNum, or make it neutral: « Cocycliques (A, B, C non alignés) ⇔ ce quotient de quotients est réel. »

### 23. exercice 1 : la bonne réponse est toujours la médiane
- **Défaut** : In the question « Combien l’équation a-t-elle de solutions ? » the right answer is always the middle value: the options are n−1, n and n+1. The cue is compounded because every question shows at once: the next question already says « pour k ∈ {0, …, n−1} », and the last question's options say « à n côtés ».
- **Preuve** : 2000 draws: the right answer is the median of the three options 2000 times out of 2000. Lines 93-96 and 99. `ExercicesPilote.tsx` line 453 renders all questions together.
- **Correction** : Use decoys that do not frame the answer, for example 2n (« ± counted twice ») or 1 (« a single root, like in R »). Remove « k ∈ {0,…,n−1} » from question 3 (or move the count after it), and leave n out of the options of question 4.

### 24. exercice 1 : leurre en fraction non réduite
- **Défaut** : For n = 2, the decoy « module divisé par n » shows as an unreduced fraction (\dfrac{81}{2}, \dfrac{16}{2}), while the other options are integers. Its form alone marks it as wrong.
- **Preuve** : Seeds 3, 7, 8, 9, 15 (seed 7: options 4 / 16 / 16/2). Line 83: mauvaisMod = `\dfrac{${Rr}}{${n}}`.
- **Correction** : Show the reduced value (Q(Rr, n) through zStr or rStr): 8, 32, 81/2.

### 25. exercice 1 : a non défini
- **Défaut** : The statement never defines a. Yet question 4 (« le cercle de centre le point d’affixe a ») and the feedbacks (« le module de a ») use it.
- **Preuve** : Line 88: enonce = « l’équation z^{n} = 16e^{…} ». Lines 91 and 100-101 use a.
- **Correction** : Write « On pose a = 16e^{-iπ/3} et on considère l’équation z^n = a ».

### 26. exercice 2 : argument non réduit dans la correction
- **Défaut** : For a sum with θ > π, the question asks for the argument in ]−π ; π] and the right option gives −π/6. The correction instead ends with z = √3 e^{i11π/6}, so it does not match the option.
- **Preuve** : Seeds 25, 26, 28, 33, 41 (seed 25: θ = 5π/3, option « argument −π/6 », correction « z = \sqrt{3}\, e^{i\frac{11\pi}{6}} »; seed 26: 7π/4 instead of −π/4). Line 184: eK(argOk) with argOk = dm + 12, which is not reduced.
- **Correction** : Use eK(K(argOk)) in lines 184 and 189.

### 27. exercice 2 : leurre à module négatif (différence)
- **Défaut** : For a difference with θ > π, the decoy « différence traitée comme une somme » shows a negative module (« module −√2 »). Nobody writes a negative number as a module, so the option rules itself out. The feedback « Tu as pris le cosinus pour le sinus » does not explain the sign either.
- **Preuve** : Seeds 5, 10, 31, 34 (seed 5: θ = 3π/2, option « module −\sqrt{2}, argument π/4 »). Line 171: mod(rscal(2, cdm)) with cos(θ/2) < 0.
- **Correction** : Use the absolute value of 2cos(θ/2), or redraw when cos(θ/2) < 0 in this case.

### 28. exercice 2 : étiquettes de leurres inadaptées
- **Défaut** : Several decoy labels do not match the error. For cos 2x, the decoy « cos² x » has the label « partie réelle d’un cube prise pour le cube… » although this is a square. For sin 3x, the decoy « 3cos²x sin x » has the label « partie imaginaire prise pour la partie réelle », but the error is dropping the i³ term. For sin x − sin y, the decoy « −2cos a sin b » carries the label « différence prise dans l’autre ordre », which is not in the template's erreurs list.
- **Preuve** : Seed 7 (cos2), seed 6 (sin3). Lines 120, 128, 130 and 207.
- **Correction** : Add labels that fit: « partie réelle d’une puissance prise pour la puissance de la partie réelle » (for cos2 and cos3), and « terme en i³ oublié » for sin3. Declare « différence prise dans l’autre ordre » in erreurs.

### 29. exercice 2 : rétroactions du cas « produit »
- **Défaut** : The feedbacks for the « produit » case are inaccurate. For sin x − sin y, the decoy 2 sin a sin b gets « Tu as pris la partie réelle », but the real part of 2i sin b e^{ia} is −2 sin a sin b, not +2 sin a sin b. Several feedbacks also use a and b, which the student never sees defined: the options write (x+y)/2 and (x−y)/2.
- **Preuve** : Line 207 (sin-) and lines 204-207 (« 2i\sin b\,e^{ia} »). Calculation: Re(2i sin b (cos a + i sin a)) = −2 sin a sin b.
- **Correction** : Change the decoy to −2 sin a sin b (the real part), or rewrite the feedback (« cos and sin swapped in the first factor »). Write a = (x+y)/2 and b = (x−y)/2 in the feedbacks, or define them in the statement.

### 30. exercice 3 : leurre « centre 0 » pour une translation
- **Défaut** : When f is a translation, the decoy « centre d’une des transformations pris pour celui de la composée » shows the centre 0. A translation has no centre, and 0 is not the centre of g, so both the label and the feedback (« Tu as pris le centre d’une des deux transformations ») are false.
- **Preuve** : Seeds 1, 9, 12, 19, 32 (seed 1: f = translation 3 − 2i, g = half-turn about 1 + i, decoy « rotation de centre 0 et d’angle π »). Line 300: alt = f.kind === "trans" ? C(0) : f.w.
- **Correction** : When f is a translation, build another decoy, for example the centre ω computed without the translation (that is, g's centre, which is already the « dernière » decoy), or the centre obtained from β with its sign changed. Do not use 0.

### 31. exercice 3 : i codé en dur (doublon du n° 3)
- **Défaut** : In the « centre » case with angle −π/2, the feedbacks hard-code i. They say « tu as résolu b − p = i(a − p) » and « a = i(b − p) donne p = b + ia », but the decoy shown comes from −i: p = b − ia. The feedback therefore gives a number different from the option.
- **Preuve** : Seeds 2, 4, 5, 17, 35. Seed 2: a = −1 − 2i, b = 3i, the decoy shown is −2 + 4i = b − ia, while the feedback gives b + ia = 2 + 2i. Lines 256-257.
- **Correction** : Use ei in both feedbacks (`${ei}`), and write p = b − ia or p = b + ia according to sg.

### 32. exercice 3 : étiquette « sens de la rotation inversé » pour une translation
- **Défaut** : When h is a translation, the opposite-vector decoy has the label « sens de la rotation inversé », while its feedback says « Tu as pris le vecteur opposé ». The label does not describe that error.
- **Preuve** : Seeds 10 and 13 (seed 10: right answer translation 4 − 8i, decoy −4 + 8i labelled « sens de la rotation inversé »). Line 307.
- **Correction** : Add a « vecteur de la translation opposé » label to erreurs and use it in this case.

### 33. exercice 4 : explication « réel » (doublon du n° 22)
- **Défaut** : The correction always says « Deux angles égaux à π près : ce quotient de quotients est réel. », including when the number is not real and the points are not cocyclic. The next line then says the opposite.
- **Preuve** : Seeds 1, 3, 4, 8, 9 (seed 1: number 110/51 + 2/51 i, « …est réel » then « Ce nombre n’est pas réel »). Line 387: r is a fixed string.
- **Correction** : Make r depend on reelNum: « Les quatre points sont cocycliques si et seulement si ce nombre est réel (A, B, C non alignés). »

### 34. exercice 4 : titre qui oriente
- **Défaut** : The title « Un angle droit, quatre points cocycliques » steers the first question toward the circle. Yet in half of the draws the expected answer is the line (UV), because the quotient is real.
- **Preuve** : 2000 draws: the right answer is « la droite (UV) » 1000 times. Line 335.
- **Correction** : Use a neutral title, for example « Un lieu, quatre points ».

### 35. exercice 5 : points confondus
- **Défaut** : Two named points can coincide (B = C, A = C). The statement then gives two names to the same point, which is degenerate for a barycentre exercise.
- **Preuve** : 22 of 2000 draws. Seed 34: B(3i), C(3i). Seed 66: A(−3 − 3i), C(−3 − 3i). Line 405: pts are drawn without a distinctness check.
- **Correction** : In the tirer callback, throw when two points of pts are equal (ceq).

## À discuter

### 1. transformation : leurre contredit par l'écran
- **Défaut** : La dérivation affichée donne déjà « = 2cos((x − y)/2) e^{i(x+y)/2} ». Prendre la partie réelle reste à faire, c'est un geste. Mais le leurre « 2cos(x + y)cos(x − y) » (moteur l.165) est contredit par l'écran, qui montre les « /2 » avant le choix : il n'attrape plus l'erreur visée (proche de l'exemple 11).
- **Correction** : Remplacer ce leurre par une erreur que l'écran ne contredit pas (par exemple 2cos((x + y)/2)sin((x − y)/2)), ou poser la question avant la seconde ligne.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/11-transformation-avant.png`

### 2. racines-unite : leurres en demi-cercle réfutés par le curseur
- **Défaut** : Les deux leurres en e^{ikπ/n} placent les points sur un demi-cercle. L'étape d'avant (polygone-curseur) vient de montrer n points répartis sur tout le cercle, jusqu'à n = 6. L'écran récent contredit donc ces leurres ; ils restent toutefois une erreur réelle (lire nα ≡ 0 à π près).
- **Correction** : À trancher : garder ces leurres, assumés comme vérification, ou en écrire un que le curseur n'a pas réfuté.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/04-polygone-curseur-fin.png` ; `…/05-racines-unite-avant.png`

### 3. composee-homo : l'image intermédiaire n'apparaît jamais
- **Défaut** : L'étape définit « h puis r » (h de rapport −2, puis r d'angle π/2). La révélation fait pourtant aller M(2) d'un seul geste, en spirale de rapport 2 et d'angle −π/2, jusqu'à M″(1 − 2i) (outils l.498). L'image intermédiaire h(M) = −1 n'apparaît jamais. Dans le texte de la suite, « r » se sépare de « ∘ h » en fin de ligne.
- **Correction** : Animer h, puis r (en passant par M′(−1)), puis montrer que c'est la même chose que la spirale ; mettre une espace insécable autour de ∘.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/18-composee-homo-revelation-bande.png` ; `…/18-composee-homo-apres.png`

### 4. bac : renvoi à une question 1)b) invisible
- **Défaut** : Le leurre « a, b, c remplacés par les valeurs de 1)b) » renvoie à une question 1)b) que l'élève ne voit nulle part : l'énoncé cité commence à « Soient a, b et c … » puis passe à 2).
- **Correction** : Dire « par les valeurs de la figure » (a = 1 + 3i, b = −2, c = 2, que l'écran montre), ou citer 1)b).
- **Preuve** : `/tmp/lecon-complexes-4/captures-390/23-bac-avant.png`

### 5. q2 : leurre « −3i » et rétroaction répétée
- **Défaut** : Le leurre « le rapport est −3i : seul le signe est faux » se réfute de lui-même pour qui sait qu'un rapport d'homothétie est réel, et ne correspond à aucune erreur de copie plausible. Après deux erreurs, la même phrase « Le rapport d'une homothétie est réel » s'affiche trois fois de suite (retour, « La réponse », suite).
- **Correction** : Un leurre tiré d'une vraie erreur (par exemple « le centre est −i ») et une suite qui ne répète pas la rétroaction.
- **Preuve** : `/tmp/lecon-complexes-4/relecture/deux-erreurs/31-q2-erreur2.png`

### 6. q3 : « Son erreur ? » et options qui donnent le lieu
- **Défaut** : La question demande « Son erreur ? », mais les options donnent le bon lieu (« c'est le cercle de diamètre [AB]… ») et non l'erreur. La bonne option est la plus longue, et reprend mot pour mot la bonne option de angle-droit.
- **Correction** : « Le bon lieu ? », ou des options qui nomment l'erreur de la copie, avec une longueur équilibrée.
- **Preuve** : `/tmp/lecon-complexes-4/captures-1280/32-q3-avant.png`

### 7. retour : l'indice écrit le nombre 12
- **Défaut** : Après un premier essai faux (n = 24k), l'indice « 12 × π/12 = π : où est A₁₂ ? Sur la droite (OA₀) ? » écrit le nombre 12 : le second essai n'a plus rien à trouver entre 12k et 12k + 6.
- **Correction** : Un indice qui fait chercher le premier n > 0 qui convient, sans l'écrire.
- **Preuve** : `/tmp/lecon-complexes-4/relecture/deux-erreurs/14-retour-erreur1.png`

### 8. bac : « mot pour mot » inexact
- **Défaut** : The function enonce21 presents the SM 2021 statement as « mot pour mot », but it differs from the transcription. It writes « tels que » where the transcription has « tel que ». It drops « (O, u, v) » after « repère orthonormé direct ». It writes « Soient P(p) …, Q(q) …, et D(d) » where the transcription has « Soient P(p) … et Q(q) … et D(d) ».
- **Preuve** : `docs/sujets/maths/nombres-complexes-2.md`, lines 241 and 247-249, against `complexes-4-moteur.js`, lines 380-381.
- **Correction** : Copy the transcription exactly, keeping the source's « tel que », or remove the claim « mot pour mot ».

### 9. polygone-curseur : n = 2
- **Défaut** : The slider includes n = 2, and the final text says « les sommets d’un polygone à n côtés ». For n = 2 the lesson draws a segment.
- **Preuve** : NS = [2, 3, 4, 6, 8, 12] (`complexes-4-outils.js`, line 95); text FINAL in `complexes-4-moteur.js`, line 445.
- **Correction** : Start the slider at 3, or word the text « n points régulièrement espacés sur le cercle (un polygone régulier dès n ≥ 3) ».

### 10. bac-2-b : m = 1 non annoncé (voir « À corriger » n° 1)
- **Défaut** : The text writes (z₃ − z₁)/(z₃ − z₂) = (−1 + 2i)/(−1 + i), using the values for m = 1 (z₃ = 2i) without saying that m cancels out. The equality holds for every m, but a student may think that m = 1 was assumed.
- **Preuve** : (2im − m)/(2im − m − im) = (2i − 1)/(i − 1) for all m ≠ 0. File `complexes-4-moteur.js`, line 318.
- **Correction** : Show the intermediate step (2im − m)/(im − m) = (2i − 1)/(i − 1), as is done for the first factor (line 319).

### 11. exercice 1 : option majoritaire
- **Défaut** : In the questions on the arguments and on the polygon, the right option is always the one that shares one feature with each decoy (the right φ/n with one decoy and the gap 2π/n with the other; centre O with one and radius ρ with the other). Picking the option that agrees with the majority on every feature always finds the answer.
- **Preuve** : Seeds 1 to 20: true on every draw. Lines 96-101.
- **Correction** : Add a decoy that combines two errors (φ not divided and gap π/n; centre a and radius |a|), so the right answer is no longer the majority option.

### 12. exercice 1 : notation non simplifiée
- **Défaut** : Notation is unsimplified for small n: « k ∈ {0, …, 1} », « \dfrac{2k\pi}{2} », « \dfrac{2k\pi}{4} ».
- **Preuve** : Seeds 3 and 7 (n = 2), seed 1 (n = 4). Lines 81 and 96.
- **Correction** : Write {0, 1} for n = 2 and reduce 2kπ/n with piQ, keeping the same form in all three options.

### 13. exercice 2 : cos²x + sin²x et technique nommée
- **Défaut** : In the « dev » case, the decoy cos²x + sin²x equals 1 for all x, so a student rules it out without expanding. Separately, the « produit » statement names the technique (« en mettant en facteur l’angle moyen »), although the header puts this template at level 2 (« sans nommer la technique »).
- **Preuve** : Seeds 7 and 12 (cos2). Line 214.
- **Correction** : Replace the decoy with 2cos²x − 1 + sin²x, or with cos²x − 2sin²x. Decide whether the « produit » statement should keep the method.

### 14. exercice 2 : « module −√3 »
- **Défaut** : In the sum case with cos(θ/2) < 0, the decoy « signe non corrigé » shows « module −√3 ». That is exactly the error it targets, but the student can rule it out at a glance because a module is never negative.
- **Preuve** : Seeds 25, 26, 28. Line 163.
- **Correction** : Write the decoy as the student would: « z = −√3 e^{i5π/6} », with the question asking for the exponential form rather than a module/argument pair.

### 15. exercice 3 : choix cinquante-cinquante par la forme
- **Défaut** : In the « Quelle est la nature de h ? » question, the right answer and the decoy « centre d’une des transformations » always share the same wording except for the centre. The third option (« la dernière transformation ») stands apart. This leaves a fifty-fifty choice by form. Prose such as « d’angle (−π/2) » also puts parentheses around a negative angle.
- **Preuve** : Seeds 7, 8, 16, 22, 25. Lines 274 and 302-306.
- **Correction** : Add a decoy with the right centre and a wrong angle or ratio. Write « d’angle −π/2 » without parentheses.

### 16. exercice 4 : « privé(e) de U et de V »
- **Défaut** : In the locus question, the right option and the circle/line decoy both end with « privé(e) de U et de V ». The médiatrice option is the only one without it, so it stands out by form.
- **Preuve** : Seeds 1 to 20. Lines 344 and 373-374.
- **Correction** : Add « privée de… » to the médiatrice option too, or remove it from all three and put it in the correction.

### 17. exercice 5 : la question 1 donne la réponse de la question 2
- **Défaut** : The feedback of the decoy « division par le nombre de points » in question 1 gives the answer to question 2 (« on divise par la somme des poids, S »), and both questions show at the same time. Question 2 asks again something the correct option of question 1 already shows (its denominator).
- **Preuve** : Lines 418 and 436-438.
- **Correction** : Remove question 2 or replace it (for example: « G est-il sur le segment [AB] ? », which depends on the signs of the weights).

## Ce qui n'a pas été vérifié

**Écran.** J'ai regardé à 1280 toutes les captures « avant » des 28 questions et presque toutes les captures « après ». J'ai regardé les bandes d'animation de polygone-pari, racines-unite, racines-a, developper, moitie, difference, retour, composee-regle, composee-rot, composee-homo, polygone-curseur et bac-a ; les autres bandes non. À 390, j'ai regardé environ 25 captures, pas toutes.

Les mauvaises réponses : j'ai répondu faux deux fois de suite sur sept étapes (sav-test, racines-unite, moitie-signe, retour, centre-deux-points, bac-2-c, q2), seulement à 1280, sur mon serveur 4802 (construit au commit 8e24814, puis arrêté par son numéro de processus). Script : `/tmp/lecon-complexes-4/relecture/deux-erreurs.mjs` ; captures : `/tmp/lecon-complexes-4/relecture/deux-erreurs/`. Les indices des autres étapes sont lus dans le code, pas vus à l'écran.

Pas vérifié :
- les 5 gabarits d'exercices (aucune capture regardée) ;
- le curseur de polygone-curseur manipulé à la main, le bouton « Montre-moi » après 20 s et le bouton « Passer à l'énigme » de sav-test ;
- le thème sombre à 1280 et le thème clair à 390 ;
- la navigation au clavier et la reprise après rechargement.

Sur téléphone, les captures pleine page montrent l'en-tête « bac. » et la barre Retour/Suivant au milieu de la page. Je les ai tenues pour un effet de la capture pleine page, sans le vérifier dans un vrai défilement.

La conformité des citations des sujets SM 2021, 2023 et 2024 au texte officiel n'a pas été vérifiée (c'est l'affaire des autres lecteurs).

Les signalements de pilotes-fuites et de pilotes-fuites-ecran étaient à 0 : il n'y avait rien à confirmer ni à écarter. Le défaut bloquant de bac-2-c leur a pourtant échappé.

**Science.** I recomputed by hand every lesson step that has a question (sav-test through q4) and checked its decoys and feedback; I ran `web/src/components/pilote/complexes-4-outils.js` with jiti to read the strings actually displayed. Beyond that:
- Exercises: I read all five templates. For exercise 1 I scanned 4,000 draws only for the cases n = 3, Φ = π and n = 4, Φ = ±2π/3. For exercises 2 to 5 I sampled only a few draws; I did not replay hundreds of seeds or check every combination: f/g kinds in exercise 3, every θ in exercise 2, every set of weights in exercise 5.
- Rendering: I checked no KaTeX rendering of the tex strings, and no label positions or overlaps in the scenes.
- Not read: noyau.js, Complexes4Pilote.tsx, web/src/lib/apprentissage-catalogue/complexes-4.ts, graphe-transversal.ts, web/scripts/apprentissage-gen/spec-complexes-4.mjs, and the author's plan docs/refonte/specs/complexes-4.md.
- Exam papers: I compared quotations and marks only against the transcriptions in docs/sujets/maths/nombres-complexes-2.md and docs/sujets/_incoming/maths-sm-2024-r.md, not against the original scans.
- The 2022 discriminant and the « à confirmer » glyphs of the transcriptions were out of scope.

**Exercices.** I did not read the lesson text, so I did not compare its notation (the exact wording for a composition of a rotation and a homothety, the angle notation, how a regular polygon is named) with the exercises. I did not check rendering on screen or phone layout, and I did not build the site. KaTeX validity rests on web/scripts/pilotes-exercices.mjs, which reported no defect for complexes-4 over 1500 draws (300 per template). I checked the calculations by hand on three or more draws per template (template 1: seeds 1, 3, 12, 15; template 2: seeds 2, 3, 5, 16, 25; template 3: seeds 1, 6, 7, 10, 11, 13–17, 25; template 4: seed 2; template 5: seeds 4, 6, 34). Wider checks were done by script on 2000 draws per template. I did not check whether some draws are too hard (fractions such as 117/194 − 7/388 i in template 4). I did not check that the cited cadre capacities match the template contents.

## Correction du tour 1 : ce qui est fait

Branche `lecon-complexes-4-tour1`, départ au commit d683b74 (travail du premier correcteur : 3892d8a, ff58ce9, d683b74). « fait » = corrigé et regardé à l'écran ou prouvé par tirage ; « laissé » = avec sa raison.

### Bloquants
1. bac-2-c : fait (premier correcteur) ; les options ne portent plus d'équation en k (« R réel », « R imaginaire pur », « |R| = 1 ») ; capture 1280 et 390 regardée : l'énoncé cité (k = −2) ne départage plus rien.
2. exercice 1, leurre égal : fait (rejet du tirage quand (n − 1)Φ ≡ 0 [2π]) ; 2000 tirages, aucun leurre d'arguments de même ensemble que la bonne réponse.
3. exercice 3, i écrit à la main : fait (`ei` dans les deux rétroactions) ; 2000 tirages : la relation juste donne p, aucune relation fausse n'est équivalente.
4. racines-unite, e^{ikπ/n} : fait (rétroaction : −1 pour k impair, la moitié des solutions manque).
5. bac-a-2, « même module » : fait (rétroaction recalculée : quotients −i et i, différence −2i, quotient −1).
6. exercice 1, polygone à 2 côtés : fait (« deux points diamétralement opposés » dans les options et la correction) ; 0 occurrence sur 2000 tirages.

### À corriger
1 bac-2-b : fait (écriture en m puis simplification par m). 2 bac-a-2 « Ligne 7 » : fait (« La ligne qui conclut »). 3 et 18 « vus depuis » : fait (« K et D voient [PQ] »). 4 difference : fait (étiquette de i − e^{iπ/3} au-dessus du point ; e^{iπ/3} en bas à droite et e^{i5π/12} en haut à droite) ; à 390 px l'étiquette e^{iπ/3} touche encore le cercle, lisible. 5 composee-trans : fait (O″). 6 developper : fait (halo sur les graduations). 7 fin : fait (items coupés en lignes). 8 fin, ligne 5 : fait. 9 sav-rappel : fait (formules dans le panneau). 10 barycentre : fait (écriture (1/2), « (B, 3) » insécable). 11 composee-rot : fait. 12 bac : fait (formules insécables). 13 centre-deux-points : fait (étiquettes à droite). 14 polygone-pari : fait (étiquette d'arc écartée de l'axe). 15 racines-unite, k = n : fait. 16 angle-droit : fait (« non nul »). 17 q3 : fait (« non nul » dans la copie, sa question devient « Quel est le bon lieu ? »). 19 q4 : fait. 20 : voir bloquant 6. 21, 29 exercice 2, « partie réelle » : fait (le leurre vaut −2 sin a sin b, rétroaction juste ; a et b définis dans l'énoncé). 22, 33 exercice 4 : fait (explication neutre). 23 exercice 1, médiane : fait en partie (leurres variés, n−1/n+1, n+1/2n, 1/2n, 1/n−1 ; la bonne valeur est la médiane dans 55 % des tirages, le minimum dans 27 %, le maximum dans 18 %) ; « k ∈ {0,…,n−1} » retiré de la question 3 et n retiré des options de la question 4. 24 : fait. 25 : fait (a défini). 26 : fait (argument réduit). 27 : fait (module positif). 28 : fait (étiquettes ajoutées et déclarées). 30 : fait (plus de centre 0 pour une translation ; le centre 0 reste quand c'est le vrai centre de f ou g). 31 : voir bloquant 3. 32 : fait (étiquette « vecteur de la translation opposé »). 34 : fait (titre « Un lieu, quatre points »). 35 : fait (points distincts, 0 point confondu sur 2000 tirages).

### À discuter
1 transformation : fait (leurre 2cos((x+y)/2)sin((x−y)/2), non contredit par l'écran). 2 racines-unite, leurres en demi-cercle : laissé, ils restent une erreur réelle (lire nα à π près). 3 composee-homo : laissé en partie : l'insécable autour de ∘ est posé, l'animation en deux temps (h puis r) n'est pas refaite (hors du périmètre du tour 1, à trancher par le propriétaire). 4 bac, « 1)b) » : fait (« valeurs de la figure »). 5 q2 : fait en partie (la suite ne répète plus la rétroaction) ; le leurre « −3i » est laissé. 6 q3 : fait (question « Quel est le bon lieu ? »). 7 retour : fait (l'indice n'écrit plus 12). 8 mot pour mot : fait (« tel que », « (O, u, v) », « et Q(q) … et D(d) » comme la transcription). 9 polygone-curseur n = 2 : fait (texte « un polygone régulier dès n ≥ 3 »). 10 : voir à corriger 1. 11 exercice 1, option majoritaire : laissé (un leurre à deux erreurs allongerait la question sans erreur réelle de plus). 12 notation n = 2 : fait (pas réduits). 13 exercice 2 : laissé (cos²x + sin²x est l'erreur « i² oublié » ; l'énoncé du cas « produit » garde la méthode, à trancher). 14 « module −√3 » : fait autrement : le leurre du cas somme est maintenant « module positif, argument non corrigé » (écrire −√3 e^{…} aurait été égal à la bonne réponse). 15 exercice 3 : laissé. 16 exercice 4, « privé de U et de V » : laissé. 17 exercice 5 : laissé (la question 2 reste).

### Défauts trouvés en plus
Fuite pilotes-fuites F1 sur l'étape bac (seule option juste chiffrée) : corrigée, plafond 0 tenu, jamais relevé. Exercice 1 : l'ensemble des solutions débordait à 390 px (n = 4 et n = 6) : coupé en lignes. Le graphe transversal citait trois anciens libellés d'erreur : mis à jour ; catalogue régénéré.

### Preuve par tirage (exercices touchés : 1, 2, 3, 4, 5)
Script indépendant (hors dépôt), 2000 tirages par gabarit : une seule bonne réponse, aucune option dupliquée, aucun leurre égal en valeur à la bonne réponse (arguments modulo 2π, formules trigonométriques en cinq points, composées par leurs coefficients, quotients et barycentres recalculés depuis l'énoncé), aucun module négatif, aucun polygone à 2 côtés, aucune notation {0,…,1}. La bonne réponse occupe chaque place avec 31 à 36 % des tirages. Seul signalement du script : 13 faux positifs de l'exercice 3 (le centre 0 y est le vrai centre de f ou de g).

## Vérification, tour 1 (relecteur navigateur neuf, commit e382b1f comparé à 8e24814)

Captures et scripts : /tmp/lecon-complexes-4/verif-tour1/ (c1280-clair/, c390-sombre/, erreurs-1280-clair/, ciblees-A/, ex390-sombre/, ex1280-clair/, exc-390-sombre/, exc-1280-clair/, zoom/).

### Bloquants

1. **Halo de 12 px qui efface les italiques des étiquettes de la scène plan** (composee-regle, composee-rot, composee-trans, composee-homo, centre-deux-points, angle-droit, barycentre). `web/src/app/pilote/complexes-4/complexes-4.css` l.116 ajoute `.c4-halo { stroke: var(--color-surface-base); stroke-width: 12px }`, qui écrase la règle de la l.87 (4 px) déjà appliquée aux noms de points (`complexes-4-scenes-b.js` l.71-75). Le halo du morceau qui suit une lettre italique la recouvre : barycentre affiche « ⁄(2 ) » et « E(4) » au lieu de A(2i), B(4) (les affixes ne sont écrites nulle part ailleurs : l'élève calcule faux) ; composee-trans « C″ » au lieu de O″ ; composee-regle « M′(2 ) », « M″(4 ) » ; centre-deux-points « A(1 + 3 ) », « P(1 + ) », « B(3 + ) » ; au téléphone, le i perd son point, B se lit E. Le DOM est juste : seul l'écran le montre. Preuves : c1280-clair/22-barycentre-avant.png, zoom/1280-trans-O.png, zoom/new-regle-fin.png (comparer zoom/old-regle.png), c1280-clair/19-centre-deux-points-apres.png, zoom/390-cp.png ; sans halo : zoom/etiq-complexes-4-centre-deux-points-sans.png. **Correction** : réserver le halo de 12 px aux graduations de la scène onde (classe propre posée en complexes-4-scenes-a.js l.69) et retirer la règle générale l.116.

### À corriger

2. **difference** : l'étiquette e^{iπ/3} (position `dr`, outils l.416) est barrée par le cercle à 1280 et 390 px (zoom/1280-diff.png, zoom/390-diff.png). La poser hors du cercle.
3. **difference** : rétroaction de la bonne réponse « e^{ia} − e^{i−a} » (moteur l.174, `ex('−<i>a</i>')`), défaut antérieur au tour 1 (zoom/1280-diff-oui.png). Écrire e^{−ia}.
4. **transformation** : le nouveau leurre « 2cos((x + y)/2)sin((x − y)/2) » (moteur l.166) est réfuté par la ligne déjà affichée « = 2cos((x − y)/2)e^{i(x+y)/2} » ; et il reste étiqueté `cx4.angle-moitie-perdu` (spec-complexes-4.mjs l.22, catalogue), dont le libellé décrit l'ancien leurre (c1280-clair/11-transformation-avant.png). Poser la question avant la seconde ligne de calcul, ou choisir une erreur que l'écran ne réfute pas ; ré-étiqueter.
5. **polygone-curseur** : « dès n ≥ » coupé de « 3) » en fin de ligne à 1280 px (moteur l.447 ; c1280-clair/04-polygone-curseur-fin.png). `NW('n ≥ 3')`.
6. **polygone-pari** (390 px) : l'étiquette d'arc de gauche (« 3 » de × e^{i2π/3}) touche encore le cercle (zoom/390-pari-arc.png). Décalage `la` ou rayon `lr` plus grand pour k = 1 (outils l.477).
7. **Exercices 2, 4, 5** : formules coupées en fin de ligne. Ex. 4 énoncé « U(2 + / 2i) », « A(−6 − / 2i) », « D(1 + / 5i) » (antérieur) ; ex. 2 « a = / (x+y)/2 », « e^{ix} − / e^{iy} », aussi à 1280 ; ex. 5 correction « (a − / g) », énoncé « GA + / 2GB… » (zoom/ex4-t1-haut.png, exc-390-sombre/ex2-sinmoins-correction.png, exc-1280-clair/ex2-sinmoins-enonce.png, exc-390-sombre/ex5-trois-correction.png). Un bloc insécable par affixe et par égalité courte.

### À discuter

8. Exercice 2, sin x − sin y : la bonne réponse est la seule sans signe moins (leurres −2 sin a sin b, −2 cos a sin b) : repérable par la forme (exc-1280-clair/ex2-sinmoins-enonce.png).
9. retour : l'indice « le plus petit n > 0 pour lequel nπ/12 vaut π » mène à 12 en une ligne (ciblees-A/14-retour-e1.png).
10. Exercice 2, somme avec θ > π : « z = 1 e^{−iπ/3} » dans la correction (exc-390-sombre/ex2-sommeneg-correction.png).
11. Catalogue : « terme en i³ oublié » sous `cx4.i-carre-oublie` ; « signe du terme constant inversé » et « vecteur de la translation opposé » sous `cx4.composee-sens` (libellé : sens d'une rotation). spec-complexes-4.mjs l.46-47, graphe-transversal.ts.
12. q3 : la bonne option reste la plus longue (mot pour mot celle d'angle-droit ; c1280-clair/32-q3-avant.png).
13. bac-a-2 : « La suivante » renvoie à une ligne de rédaction montrée seulement à bac-copie (c390-sombre/25-bac-a-2-apres.png).

### Points du tour 1 confirmés / non faits

Confirmés : bloquants 1, 4, 5, 6 à l'écran ; 2 et 3 dans le code et par calcul (rétroactions non vues à l'écran) ; à corriger 1, 2, 3, 6, 7, 8, 9, 11, 12, 15, 16, 17, 18, 19 ; exercices 21/29, 22/33, 24, 25, 26, 27, 30, 32, 34, 35 ; 23 en partie (médiane 55 %) ; à discuter 4, 5, 6 en partie, 8, 9, 12, 14, 15 ; fuite F1 de bac.
Non faits ou à moitié : à corriger 5, 10, 13 (masqués par le bloquant 1), 4 (n° 2), 14 (n° 6) ; à discuter 1 (n° 4), 7 (n° 9).

### Non vérifié par ce relecteur

Thème sombre à 1280 et clair à 390, clavier ; curseur de polygone-curseur à la main ; certaines rétroactions d'exercices vues seulement dans les tirages ; fin des révélations longues (composee-regle) ; angle-droit en mouvement à 390, composee-homo image par image ; citations de sujets au texte officiel.

## Correction du tour 2 : ce qui est fait

Base : e382b1f. Commits : 2e35136 (texte de la vérification) et celui de la correction (voir la fin du compte-rendu).

1. **Bloquant 1, halo de 12 px** : fait. La règle générale `.c4-halo` de 12 px (complexes-4.css, fin de fichier) est retirée ; le halo large n'existe plus que sous `.c4-halo.c4-halo-onde`, classe posée sur les graduations de la scène onde (complexes-4-scenes-a.js l.69). Les noms de points gardent le halo de 4 px. Vérifié par capture à 1280 clair et 390 sombre : A(2i), B(4), O″, M′(2i), M″(4i), A(1 + 3i), P(1 + i), B(3 + i) lisibles (barycentre, composee-trans, composee-regle, centre-deux-points ; composee-rot, composee-homo et angle-droit regardés aussi). Restant : le P italique de « P(1 + i) » est très légèrement rogné par le halo de 4 px de la parenthèse ; lisible, laissé.
2. **difference, e^{iπ/3} barré par le cercle** : fait. Étiquette en position `r`, et celle de e^{i5π/12} remontée (position `uur`, nouvelle entrée de POS) pour qu'elles ne se touchent pas à 390 px.
3. **difference, e^{i−a}** : fait. Un helper `exm` écrit e^{−ia} ; remplacé aussi aux autres endroits où `ex('−…')` produisait e^{i−…} (moitie, transformation, difference).
4. **transformation, leurre réfuté par l'écran** : fait. Le leurre devient « cos((x + y)/2)cos((x − y)/2) » (facteur 2 perdu), rétroaction et indice recalculés ; étiquette `inattention` dans le spec ; `cx4.angle-moitie-perdu` ne cite plus l'étape transformation. Limite : le 2 est affiché dans la ligne de calcul au-dessus ; l'erreur est une étourderie, pas une erreur de méthode.
5. **polygone-curseur** : fait. `NW('n ≥ 3')`.
6. **polygone-pari, arc de gauche à 390 px** : fait. Rayon d'étiquette 1,5 au lieu de 1,28 pour k = 1.
7. **Exercices 2, 4, 5, formules coupées** : fait. Toute formule en ligne de 40 caractères ou moins est enveloppée dans un groupe `{…}` (KaTeX ne coupe pas dans un groupe) par `insecable` en fin de complexes-4.js ; les formules longues restent coupables. Vérifié sur les captures 390 px (affixes de l'exercice 4, énoncé de l'exercice 5).
8. **Exercice 2, sin x − sin y, bonne option seule sans moins** : fait. Le leurre « −2cos a sin b » devient « 2 sin a cos b » (formule de la somme employée pour une différence). 3000 tirages : aucun cas où la bonne option est la seule sans (ou avec) signe moins ; aucun doublon, une seule bonne option par question.
9. **retour, indice « le plus petit n > 0… »** : laissé, à discuter ; un indice de second essai qui oriente est son rôle, et le retirer demande de repenser la question.
10. **« 1 e^{−iπ/3} »** : fait. Le module 1 n'est plus écrit (3000 tirages, aucune occurrence).
11. **Étiquettes du catalogue** : fait. « terme en i³ oublié » passe à `aucune` ; « signe du terme constant inversé » et « vecteur de la translation opposé » vont sous une entrée neuve `cx4.composee-terme-constant`, `cx4.composee-sens` gardant les deux étapes. Catalogue régénéré.
12. **q3, bonne option la plus longue** : laissé, à discuter ; c'est l'énoncé du sujet, qui fixe les formulations.
13. **bac-a-2, « La suivante »** : fait. « Comme P, D, Q ne sont pas alignés (triangle rectangle), K, P, Q, D sont cocycliques. »

Contrôles (build refait, port 4823) : pilotes-parcours 1280 et 390 : aucun défaut ; pilotes-fuites 0 (plafond 0) ; pilotes-regles tenues ; pilotes-exercices (1000 tirages par gabarit) 0 défaut ; pilotes-exercices-captures 390 : 0 défaut mesuré ; token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue --strict (0 écart), typo-française : verts.

Non vérifié : thème sombre à 1280 et clair à 390 ; mouvement image par image ; rétroactions des leurres vues seulement dans le code.

## Remplacement de l'exemple du sas par SM 2017

Branche `lecon-complexes-4-sm2017`, départ d74b78e. Raison : la branche est publiée sur l'aperçu, et un sujet du sas (SM 2024 rattrapage) ne doit pas l'être avant la passe du 27 août. Le repli du plan §7.2 est appliqué : SM 2017, session normale, exercice 2, partie 2, fichier vérifié `docs/sujets/maths/nombres-complexes-2.md` (l. 259-290). Énoncé copié mot pour mot (partie 1 omise, 2.c non citée), figure tracée pour m = −0,2 + 0,6 i (M, M₁, M₂ alignés, M sur le cercle de diamètre [AB]).

- `bac-2` : « Que vérifie ω ? » ✓ ω(1 − i) = 1 ; ✗ ω(1 + i) = 1 (sens) ; ✗ ω(1 − i) = −1 (signe du terme constant).
- `bac-2-b` : « L'égalité qui traduit 1)b) ? » ✓ z₁ − ω = i(z₂ − ω) ; ✗ z₂ − ω = i(z₁ − ω) (image et antécédent) ; ✗ z₁ − ω = −i(z₂ − ω) (sens).
- `bac-2-c` : 2)b), « L'alignement se traduit par » ✓ i(m − 1)/(m − i) réel ; ✗ imaginaire pur (+k1) ; ✗ de module 1 (I-mlect).
- Catalogue et spec régénérés (`cx4.quotient-conjugue-module` et `cx4.fraction-renversee` retirées : plus aucune étape). Plan : §4, §7.2 (version SM 2024 r gardée en §7.2 bis), §9.1, §9.3, §10 décision 3. `q1` ne cite plus le bac 2024.
- Contrôles : build, pilotes-parcours 1280 et 390, fuites et fuites-écran (0, plafond 0), règles, exercices, captures d'exercices 390, token, contraste, syntaxe, tsc, catalogue strict, typographie : verts.
- Défaut trouvé en route : e^{iπ/4} écrit au lieu de e^{iπ/2} (unité kπ/12), corrigé.
- Non vérifié : mouvement image par image, bandes de révélation ; thème sombre à 1280 et clair à 390 ; le gabarit d'exercice G4 du plan cite encore la « forme SM 2024 rattrapage » (aucun texte affiché).
