# 58 — Relecture de la leçon /pilote/biometrie (tour 1)

Commit relu : ba6d6dc (branche `lecon/biometrie`, non poussée ; précédents 1041c9b, b3fe7ee).
Décompte du relecteur : 6 bloquants (la liste en compte davantage, des doublons venant des trois lecteurs), 12 à corriger, 5 à discuter.
Les chemins `/tmp/lecon-biometrie/...` sont ceux de la machine du relecteur.

## Bloquants

### 1. rappel
- **Défaut** : Le gabarit n'est pas interprété : la rétroaction de l'option « A et B sont pareils ; leur moyenne est la même » affiche, mot pour mot, « leurs écarts-types, ${T.RAPPEL.B.s} et ${T.RAPPEL.A.s}, le disent ». La chaîne est entre guillemets doubles, pas entre accents graves (web/src/components/pilote/biometrie-moteur.js l.160). On ne la voit qu'en choisissant cette option comme seconde erreur.
- **Correction** : Mettre cette rétroaction entre accents graves pour que 5 et 2 s'affichent.
- **Preuve** : /tmp/lecon-biometrie/relecture/c1280-faux-ancien/12-rappel-apres2.png (capture d'un parcours antérieur ; la ligne 160 est identique en ba6d6dc) et c1280-faux-ancien/log.json, entrée 12-rappel rep 2.

### 2. exercice 2
- **Défaut** : Avec des classes de largeur 5, le centre est arrondi par ent() (= fr(x, 0)) : pour la classe [40 ; 45[, l'option comptée juste est « 43 cm » et non 42,5. Les bornes 40 et 45 sont proposées comme leurres : la bonne réponse n'est donc jamais disponible et une fausse est validée. Le même arrondi donne le leurre « axes échangés » « 33 plantes » pour [30 ; 35[. Le défaut touche environ un tirage continu sur trois (larg pris dans [2, 5, 10]). Source : exercices/biometrie.js l.134 et l.139.
- **Correction** : Écrire le centre avec frT(l.x, 1) (42,5) partout où il est affiché.
- **Preuve** : Générateur lancé sous Node (/tmp/lecon-biometrie/relecture/ex/test.mjs 2) : « à quelle abscisse place-t-on le point de la classe [40 ; 45[ ? » → options « 45 cm », « 40 cm », « [OK] 43 cm ».

### 3. exercice 5
- **Défaut** : La question « Combien de … compte la classe la plus peuplée ? » attend l'effectif exact du sommet (par exemple 34 ou 38, tolérance 0,01). Or la figure n'a que des graduations tous les ymax/5 (0, 7, 14, 21, 28, 35 ou 0, 8, 16, …), sans valeur écrite près des points : 34 ne se lit pas. Source : exercices/biometrie.js l.63-66 (svgPoly) et l.300.
- **Correction** : Écrire l'effectif au-dessus de chaque point, ou graduer l'axe de 1 en 1, ou 2 en 2, avec un quadrillage, ou bien demander une valeur lisible à une graduation près.
- **Preuve** : Node, test.mjs 5 : « rep 34 », textes de la figure « 0 7 14 21 28 35 … » ; « rep 38 », figure « 0 8 16 24 32 40 ».

### 4. batons
- **Défaut** : L'étape deux-variables a déjà donné la réponse : son texte affiche « Le nombre de graines d'une gousse varie par sauts : 5, 6, jamais 5,5 » (moteur l.86). batons montre le vide entre les bâtons 5 et 6 et demande ce qu'il dit ; la bonne option est « aucune gousse ne peut porter 5,5 graines : les valeurs sont isolées » (l.111). Ce sont les mêmes nombres et la même conclusion, deux écrans plus tôt.
- **Correction** : Dans deux-variables, prendre une autre paire d'exemple (par exemple 3, 4, jamais 3,5) ou ne pas écrire la conclusion. Dans batons, ne pas reprendre « 5,5 » mot pour mot.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/03-deux-variables-avant.png ; /tmp/lecon-biometrie/captures-1280/06-batons-avant.png.

### 5. fluctuation
- **Défaut** : « Pourquoi la sélection est-elle sans effet ici ? » ; bonne option : « ses graines ont le même génotype : leurs écarts viennent du milieu ». Les trois étapes d'avant l'ont déjà dit. La suite de descendance : « L'écart d'une graine à la moyenne de sa lignée est une fluctuation, due au milieu » (l.207). La rétroaction juste de pari-lignee : « Dans une lignée pure, une graine plus lourde ne l'est que par son milieu : ses descendants n'en héritent pas » (l.219). La rétroaction juste de legeres : « Une graine plus légère ne l'est que par son milieu » (l.225).
- **Correction** : Retirer la cause « due au milieu » des rétroactions de pari-lignee et de legeres (elles constatent seulement que la moyenne ne bouge pas), pour que fluctuation soit la première à la demander.
- **Preuve** : /tmp/lecon-biometrie/relecture/c1280-faux-ancien/log.json, entrée 21-legeres ; /tmp/lecon-biometrie/captures-1280/19-descendance-apres.png ; /tmp/lecon-biometrie/captures-1280/22-fluctuation-avant.png.

### 6. efficace
- **Défaut** : Le fichier biometrie-outils.js (l.23-24) classe « À VÉRIFIER, jamais affiché comme fait » deux affirmations que l'écran présente pourtant comme des faits. D'abord le critère « un décalage petit devant σ ne compte pas » : suite d'efficace (« plus d'un σ, compte »), rétroaction et suite de bac-2-selection, et ligne 5 du bilan (« Un décalage petit devant σ ne compte pas »). Ensuite « unimodale = homogène », dans la ligne de copie de bac-conclure. Même cas que l'exemple 9 de l'étalonnage.
- **Correction** : Faire vérifier ces deux critères sur des corrigés du bac avant de les afficher, ou les présenter comme une règle de la leçon, pas comme le critère du bac.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/23-efficace-apres.png ; 31-bac-2-selection-apres.png ; 33-fin-entree.png.

### 7. exercice 2 (second lecteur)
- **Défaut** : Pour une classe de largeur 5, le centre tombe sur une demi-unité. La bonne réponse s'affiche avec `ent(l.x)` (arrondi à l'unité), donc la clé est fausse : la classe [65 ; 70[ donne « 68 cg » comme abscisse juste, alors que le centre est 67,5. Cela touche environ un tiers des questions « abscisse » (380 sur 1 118 en 3 000 tirages).
- **Preuve** : exercices/biometrie.js l. 134 : `qcm(h, …, `${ent(l.x)} ${V.u}`, …)` avec `larg = h.pick([2, 5, 10])` (l. 122) et `x = a0 + (i + 0.5) * larg`. Graine 1 à 3000 : la question « à quelle abscisse place-t-on le point de la classe [65 ; 70[ ? » a pour options 65 cg, 70 cg et « 68 cg » (ok: true).
- **Correction** : Écrire l'abscisse avec `frT(l.x, 1)` (67,5) dans la clé, et faire de même pour le leurre « axes échangés » de la question ordonnée (l. 139). Le contrôle `l.x === l.f` de la l. 131 doit comparer les valeurs telles qu'elles s'affichent : aujourd'hui 12,5 s'affiche « 13 » et peut égaler f = 13. Autre solution : retirer la largeur 5 des tirages continus.

### 8. efficace (second lecteur)
- **Défaut** : « + 14,8 cg, plus d'un σ, compte » n'est vrai qu'avec σ des descendants (G1 ≈ 9,7). Le lot de départ M a σ ≈ 17,58 cg, et 14,8 n'en fait que 84 %. L'exercice 6 juge pourtant le décalage avec le σ du lot de départ (`ratio = |dec| / S0.sigma`, clé « efficace : le décalage est de plus d'un σ »). Avec ce critère, l'exemple modèle de sélection efficace de la leçon échouerait : la leçon et l'exercice se contredisent.
- **Preuve** : ST.M.sigma = 17,5758 ; DEC_G1 = 14,8 ; 14,8 / 17,58 = 0,84. ST.G1.sigma = 9,734. moteur l. 240 : `Compare le décalage à σ (≈ ${fr(SIG_G1, 1)} cg ici)`. exercices/biometrie.js l. 343-345 et 352 : σ du départ, seuil ≥ 1.
- **Correction** : Choisir une seule référence pour σ et la nommer dans la leçon comme dans l'exercice (par exemple « σ de la lignée » ou « σ des descendants »). Sinon, réajuster M (lignées plus éloignées ou moins étalées) pour que le décalage dépasse aussi σ_M. Ou abandonner le seuil « plus d'un σ » au profit de « décalé / superposé », sans chiffre.

### 9. exercice 2 (troisième lecteur, en anglais)
- **Défaut** : The expected abscissa is wrong whenever the class width is 5. The class centre (for example 67.5) goes through `ent()`, which rounds to the whole number, so the 'right' option says 68 cg. A student who answers correctly with the centre 67.5 has no option for it. The 'axes échangés' decoy is rounded the same way (37.5 shown as 38).
- **Preuve** : Seed 1: class [65 ; 70[, right option '68 cg', true centre 67.5. Seed 3: [15 ; 20[ gives '18 cg', true 17.5. Scan of 300 draws: 37 of 117 abscissa questions have a wrong right answer (seeds 1, 3, 6, 20, 25, 26…). Line 134 `${ent(l.x)} ${V.u}`, line 139 `ent(l.x)`; l.x = a0 + (i + 0.5)·larg (line 47).
- **Correction** : Display the centre with `frT(l.x, 1)` (67,5 cg) in the right option and in the 'axes échangés' decoy. Or remove width 5 from `h.pick([2, 5, 10])` at line 122.

### 10. exercice 5 (troisième lecteur)
- **Défaut** : Question 2 asks for the exact head count of the most populated class (tolerance 0.01). The figure carries no value labels and no grid, and its y-axis ticks are multiples of ymax/5 (0, 7, 14, …, 35). The statement does not give the number, so it cannot be read.
- **Preuve** : Seed 1: answer 31, ticks 0, 7, 14, 21, 28, 35, point placed between 28 and 35. Seed 3: answer 39, ticks 0, 8, …, 40. Over 300 draws the answer falls on a labelled tick in only 47; in 253 it falls between ticks. Line 300 (`tol: { abs: 0.01 }`), svgPoly line 66 (ticks every ymax/5, no grid lines).
- **Correction** : Write the count above each point of the polygon. Or give the table. Or accept a reading tolerance of half a tick step and ask for an approximate value.

### 11. exercice 6 (troisième lecteur)
- **Défaut** : In the efficient case, the decoy 'efficace : la moyenne des descendants est supérieure à celle du départ' is true on its draw. The verdict is right, the fact is true (the feedback itself says 'Le verdict est juste'), and the student is marked wrong. When the smallest individuals are chosen, the same decoy becomes false ('supérieure' while the mean drops). The decoy 'inefficace : les descendants sont moins grands que les individus choisis' is also backwards in that case.
- **Preuve** : Seed 4 (largest chosen): 87.5 > 62.0, decoy true, verdict right. Seed 188 (smallest chosen): mean 44.1 < 68.3, but the decoy says 'supérieure'. Lines 356-357. The variable `sens` (line 350) is never used.
- **Correction** : Replace this decoy with one that is wrong without dispute, for example 'inefficace : les descendants ne dépassent pas les plus grands du lot de départ'. Word the direction from `haut` (supérieure / inférieure, plus grands / plus petits).

## À corriger

### 1. variance-D
- **Défaut** : À la révélation, le tableau perd les colonnes que la dérivation vient d'ajouter. La révélation repart de st.pre, l'état d'avant les lignes de dérivation (noyau.js l.309). Dans variance-D, (xᵢ − x̄)², fᵢ(xᵢ − x̄)² et Σ = 45,75 disparaissent alors que le texte écrit « 45,75 / 20 = 2,2875 ». Dans moyenne-D, la colonne fᵢxᵢ et Σ = 115 disparaissent. Dans bac-tableau, il ne reste que xᵢ et fᵢ, sans 859 ni 115,38. Fichier : biometrie-moteur.js l.127, 151, 270.
- **Correction** : Reprendre dans reveal[0].p l'état final de la dérivation (cols:5, sum:3 ; cols:3, sum:2).
- **Preuve** : /tmp/lecon-biometrie/relecture/c1280/11-variance-D-ligne2.png (5 colonnes) puis 11-variance-D-apres1.png (3 colonnes) ; 08-moyenne-D-apres1.png ; /tmp/lecon-biometrie/captures-1280/26-bac-tableau-apres.png.

### 2. meme-moyenne
- **Défaut** : Chaque segment d'écart est tracé à mi-hauteur de son bâton (scenes-a l.200). Les bâtons de même effectif ont donc leurs segments sur la même ligne : 3 et 9 (f = 1), 4 et 7 (f = 3) dans D ; 4 et 8 dans D2. À l'écran, ils se fondent en un trait continu de 3 à 9, et la rétroaction « ses segments d'écart sont plus longs » ne se vérifie pas segment par segment.
- **Correction** : Donner à chaque segment sa propre hauteur, par exemple en les étageant par valeur, ou les dessiner au sommet de chaque bâton.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/10-meme-moyenne-apres.png.

### 3. descendance (traits des repères)
- **Défaut** : Les traits verticaux des repères de moyenne barrent les étiquettes des autres repères (scenes-a l.227-239 : chaque trait part de sa rangée et descend à travers les rangées du dessous). Le trait de « lourde : 79,4 » coupe « descendants : 79,5 ». Ailleurs : le trait de 11,08 coupe « x̄ = 11,12 » (bac-2-selection) ; le trait de 92,3 coupe « graines semées » (semences, descendance) ; le trait de « légère : 50,0 » barre l'effectif « 24 » (deux-lignees, semences).
- **Correction** : Faire partir chaque trait sous la rangée d'étiquettes la plus basse, ou couper le trait derrière les étiquettes (fond opaque).
- **Preuve** : /tmp/lecon-biometrie/captures-1280/19-descendance-avant.png ; 31-bac-2-selection-apres.png ; 18-semences-apres.png ; 17-deux-lignees-entree.png.

### 4. descendance (superposition)
- **Défaut** : La suite affirme « Les descendants se superposent à leur lignée ». Or la révélation retire la lignée lourde (comp:0, moy G1 seule). Avant la réponse, le polygone de la lignée lourde (50 graines, sommet 22) fait la moitié de la hauteur de celui des descendants (100 graines, sommet 44) : ils ne se superposent pas. De plus, un point rouge isolé apparaît sur le polygone des descendants en (90 ; 20) : c'est dotSel, déclenché parce que sel = [90, 100] (scenes-a l.224-225), et il n'est expliqué nulle part.
- **Correction** : Garder la lignée lourde à la révélation et parler de « même centre » plutôt que de superposition, ou ramener la lignée à 100 graines. Ne pas afficher dotSel dans cette étape.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/19-descendance-avant.png ; 19-descendance-apres.png.

### 5. efficace (couleurs)
- **Défaut** : Les couleurs s'inversent d'un panneau à l'autre. À gauche, le départ (M) est noir à points et les descendants (G1) sont rouges. À droite, le départ (G1) est rouge, avec des points noirs, et les descendants (G2) sont noirs, parce que le trait principal prend STY[G1] = k-a (scenes-a l.206). Le duo n'a pas de légende. La question porte justement sur « le polygone des descendants » par rapport à « celui de départ ». Même figure à rendement.
- **Correction** : En mode duo, dessiner le départ en encre et les descendants en accent dans les deux panneaux, et ajouter une légende.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/23-efficace-avant.png ; 24-rendement-avant.png.

### 6. bac-2-polygone
- **Défaut** : Seule la bonne option porte une décimale : « 4,0 cm : 8 ÷ 2 », contre « 16 cm » et « 8 cm » (moteur l.300, fr(…, 1)). La figure révélée écrit « 4 cm ». L'exercice 2 fait de même à chaque tirage (« 3,5 cm », « 0,2 cm », « 4,0 cm » contre des leurres entiers, exercices/biometrie.js l.140-142).
- **Correction** : Formater les trois options de la même façon (frT, ou une décimale pour toutes).
- **Preuve** : /tmp/lecon-biometrie/captures-1280/30-bac-2-polygone-avant.png ; 30-bac-2-polygone-apres.png.

### 7. rappel (étiquette « lot A »)
- **Défaut** : À la révélation, l'étiquette « lot A » est posée sur la courbe B, qui traverse le « l » (scenes-a l.159 : x = 655, y = 545 − hA·0,25 − 14).
- **Correction** : Placer « lot A » près du sommet de la cloche A, hors de la courbe B.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/12-rappel-apres.png.

### 8. johannsen
- **Défaut** : Les trois étiquettes de l'axe des moyennes sont sur la même ligne (y = 330, scenes-a l.134). À 1280 px, « descendants : 79,5 » touche « graines semées : 92,3 ». À 390 px, elles se recouvrent : on lit « descendants :79,5es semées : 92,3 ».
- **Correction** : Étager les étiquettes sur deux hauteurs, ou les placer sous l'axe en alternance.
- **Preuve** : /tmp/lecon-biometrie/relecture/z-johannsen.png ; /tmp/lecon-biometrie/captures-390/02-johannsen-apres.png.

### 9. exercice 6 (sens de la sélection)
- **Défaut** : Dans un mélange où l'on choisit les plus petits individus (!pure && !haut), les descendants ont une moyenne plus basse (par exemple 41,3 contre 66,9). Le leurre « efficace : la moyenne des descendants est supérieure à celle du départ », avec sa rétroaction sur « toute hausse », est alors contredit par l'énoncé. Le leurre « inefficace : les descendants sont moins grands que les individus choisis » est faux lui aussi, puisqu'on a choisi les plus petits. Aucun des deux n'attrape une erreur réelle. Source : exercices/biometrie.js l.356-357.
- **Correction** : Faire dépendre ces deux leurres du sens de la sélection (« inférieure », « plus grands que les individus choisis »).
- **Preuve** : Node, test.mjs 6 'plus petits.*\[OK\] efficace' : « On choisit les plus petits individus … 41,3 cm » avec l'option « efficace : la moyenne des descendants est supérieure à celle du départ ».

### 10. exercice 5 (élision)
- **Défaut** : Faute d'élision : « Combien de épis compte la classe la plus peuplée ? » (exercices/biometrie.js l.300). L'exercice 2 écrit aussi « 1 épis », au singulier fautif (l.137).
- **Correction** : Élider devant une voyelle (« d'épis ») et accorder au singulier quand l'effectif vaut 1.
- **Preuve** : Node, test.mjs 5 : « Combien de épis compte la classe la plus peuplée ? » ; test.mjs 2 : « [OK] 1 épis ».

### 11. bilan
- **Défaut** : Le bilan dit « « Vérifie » réussies du premier coup : 27 sur 27 ». Or seules v-savoir, variance-D et rappel portent l'étiquette « Vérifie » ; les 24 autres questions sont marquées « Réponds » (moteur l.360-365).
- **Correction** : Écrire « Questions réussies du premier coup », ou ne compter que les « Vérifie ».
- **Preuve** : /tmp/lecon-biometrie/captures-1280/33-fin-entree.png.

### 12. bac-2-sigma (téléphone)
- **Défaut** : Au téléphone (390 px), le texte des scènes fait environ 6 à 8 px. Les cases du tableau à cinq colonnes ne se lisent pas (bac-2-sigma, variance-D, bac-tableau), ni les graduations et légendes du duo efficace/rendement. En thème sombre, « lignée légère » et « lignée lourde » ont des tirets identiques. La légende de descendance chevauche le haut de l'axe des ordonnées.
- **Correction** : Prévoir pour le téléphone une taille de texte minimale dans les scènes, ou une disposition propre (tableau en HTML, duo empilé), et distinguer les deux lignées par autre chose qu'une nuance de gris.
- **Preuve** : /tmp/lecon-biometrie/captures-390/29-bac-2-sigma-avant.png ; 23-efficace-avant.png ; /tmp/lecon-biometrie/relecture/z390-descendance.png.

### 13. rappel (doublon, troisième option)
- **Défaut** : Le retour de la troisième option est écrit entre guillemets doubles et non entre accents graves. L'élève voit donc littéralement « leurs écarts-types, ${T.RAPPEL.B.s} et ${T.RAPPEL.A.s}, le disent. » au lieu de 5 et 2.
- **Preuve** : biometrie-moteur.js l. 160.
- **Correction** : Passer cette chaîne en gabarit (accents graves).

### 14. descendance (doublon, superposition)
- **Défaut** : Le texte affirme que les descendants « se superposent à leur lignée », et l'indice dit « Compare le polygone des descendants à celui de la lignée lourde ». Or G1 compte 100 graines et MG 50 : sur le même axe des effectifs, le polygone de G1 culmine à 44 et celui de MG à 22. Les deux ont le même centre (79,5 contre 79,4), mais ils ne se superposent pas. Le même graphe sert ensuite à enseigner que « plus haut » n'est pas « décalé ».
- **Preuve** : outils : MG = {60:4, 70:11, 80:22, 90:10, 100:3} (N = 50) ; G1 = {60:7, 70:23, 80:44, 90:20, 100:6} (N = 100). Étape `descendance` : `comp: 1` (ML et MG en tirets) puis `sup: ["G1"]` sur le même repère (scenes-a l. 215-222).
- **Correction** : Donner à G1 (et à G2, G3) le même effectif que MG (50), ou tracer en fréquences relatives. Sinon, écrire « se centrent sur la moyenne de leur lignée » et non « se superposent ».

### 15. bac-2-polygone (doublon, écriture de la hauteur)
- **Défaut** : L'option juste s'affiche « 4,0 cm : 8 ÷ 2 » (arrondi forcé à une décimale), alors que la cote de la scène affiche « 4 cm » et que l'étape `echelle` écrit « 3 cm ». La même grandeur n'a pas la même écriture. Le plan prévoyait le point 12 (5 plants → 2,5 cm) ; le code prend le mode (8 plants).
- **Preuve** : moteur l. 300 : `fr(T.cm("F", F.fmax), 1)` → "4,0" ; scenes-a l. 258 : `fr(cm, Number.isInteger(cm) ? 0 : 1)` → "4" ; plan biometrie.md l. 183 : « point 12 … 2,5 cm ».
- **Correction** : Utiliser la même règle que la scène (0 décimale si le nombre est entier), ou revenir au point 12 (2,5 cm) du plan.

### 16. variance-D (arrondi de V)
- **Défaut** : La même variance s'écrit de trois façons : « 45,75 / 20 ≈ 2,29 » dans le leurre, « = 2,2875 » dans `apres` et dans le tableau de la scène. L'étape `bac-tableau` fait de même (« ≈ 2,31 » dans le texte, « = 2,3076 » dans la scène), et `bac-2-sigma` aussi (« ≈ 1,91 » contre « 1,9136 »).
- **Preuve** : moteur l. 153 `fr(D.V)` ; l. 151 `T.vr("D")` ; scenes-b L[1] : `*V* = ${frT(S.SC)} / ${ent(S.N)} = ${vr(p.jeu)}`.
- **Correction** : Choisir un seul arrondi pour V (le plan fixe x̄ et σ au centième) et l'appliquer au texte, aux options et à la scène.

### 17. deux-lignees (décimales)
- **Défaut** : Le texte donne les moyennes « 50 et 79,4 cg » ; le repère de la scène affiche « légère : 50,0 ». Les deux moyennes, et le texte face à la scène, n'ont pas le même nombre de décimales.
- **Preuve** : moteur l. 192 : `fr(MOY.ML, 0)` et `fr(MOY.MG, 1)` ; scenes-a l. 232 : `xb(o.k)` (dec 1).
- **Correction** : Écrire `fr(MOY.ML, 1)` (50,0) dans le texte, ou utiliser `T.xb` partout.

### 18. deux-lignees (fiche lignée pure)
- **Défaut** : La fiche [[lignee-pure]] définit la lignée pure comme « les descendants d'un individu qui s'autoféconde, tous de même génotype », sans le mot homozygote. Un hétérozygote qui s'autoféconde donne une descendance qui ségrège : la définition est fausse dans ce cas. La bible (P3, prérequis) attend « Lignée pure, homozygote ». La même définition sert de clé dans l'exercice 7. La phrase « ce sont les deux mêmes mots » dit aussi l'inverse de ce qu'elle veut dire.
- **Preuve** : moteur l. 344 (mots.lignee-pure) ; exercices/biometrie.js l. 387 ; docs/bible/04-svt.md P3, tableau des prérequis.
- **Correction** : Écrire : « Des individus homozygotes pour le caractère étudié, issus par autofécondation d'un même ancêtre homozygote : ils ont tous le même génotype. » et « deux mots pour la même chose ». Corriger la clé de l'exercice 7 de la même façon.

### 19. mode-D (fiche mode)
- **Défaut** : La fiche [[mode]] affirme que mode et moyenne « diffèrent dès que le lot n'est pas symétrique ». C'est faux en général : un lot dissymétrique peut avoir un mode égal à sa moyenne, et un lot symétrique à deux sommets a un mode différent de sa moyenne.
- **Preuve** : moteur l. 336.
- **Correction** : « Le mode n'est pas la moyenne : ils diffèrent en général, comme dans le lot D (5 contre 5,75). »

### 20. batons (troisième leurre)
- **Défaut** : Le retour du troisième leurre affirme qu'« un caractère mesuré qui ne prendrait que quelques valeurs n'aurait pas de vides ». C'est faux : un diagramme en bâtons d'une grandeur mesurée relevée en peu de valeurs montre bien des vides entre les bâtons. Ce qui manque, c'est un vrai saut.
- **Preuve** : moteur l. 113.
- **Correction** : « Le nombre de valeurs ne décide pas : une masse relevée en peu de valeurs laisse des vides sur le graphe, mais d'autres masses existent entre elles. Ici, aucune valeur n'existe entre 5 et 6. »

### 21. fin (ligne 5 du bilan)
- **Défaut** : La ligne 5 du bilan, « On ne sélectionne que ce qui s'hérite. », est fausse à la lettre : on peut choisir sur n'importe quelle différence. La sélection n'est efficace que sur ce qui s'hérite.
- **Preuve** : biometrie-scenes-c.js, FIN[4][0].
- **Correction** : « La sélection n'agit que sur ce qui s'hérite. »

### 22. exercice 4 (leurre « bornes arrondies »)
- **Défaut** : Le leurre « bornes arrondies » annonce « on arrondit d'abord les bornes à loA et hiA », mais hiA = Math.ceil(x̄ + σ). Par exemple 7,26 serait « arrondi » à 8, ce qui est faux : un élève qui arrondit vraiment trouve une autre borne et un autre compte, qui ne figurent pas parmi les options.
- **Preuve** : exercices/biometrie.js l. 219 : `loA = Math.floor(S.lo), hiA = Math.ceil(S.hi)` ; l. 232 : texte « on arrondit d'abord les bornes à … ».
- **Correction** : Utiliser `Math.round` pour les deux bornes, comme l'étape `intervalle` de la leçon, ou écrire « on élargit les bornes aux entiers ».

### 23. exercice 5 (effectif de 100)
- **Défaut** : L'énoncé annonce « un lot de 100 », mais les effectifs tracés sont des arrondis jamais recalés : leur somme vaut 97 à 102. En 2 000 tirages, 1 035 ne font pas 100 (97 : 5 ; 98 : 91 ; 99 : 496 ; 101 : 412 ; 102 : 31).
- **Preuve** : exercices/biometrie.js l. 262 et 265 : `e = w.map((x) => Math.round((N * x) / W))`, sans correction (contrairement à `fix` dans l'exercice 6). Effectifs relus sur la figure SVG.
- **Correction** : Recaler la somme à 100 (comme `fix` de l'exercice 6) avant le test des sommets, ou annoncer l'effectif calculé.

### 24. exercice 6 (cas lignée pure)
- **Défaut** : Dans le cas « lignée pure », la question « Pour obtenir un meilleur rendement, que fait-on ? » a pour clé « cultiver la lignée telle quelle, sans resélectionner ». Cette réponse n'améliore pas le rendement : elle le conserve. La clé ne répond pas à la question posée.
- **Preuve** : exercices/biometrie.js l. 363 et correction l. 373.
- **Correction** : Pour le cas pur, poser « Que conclure pour le rendement ? », avec la clé « resélectionner dans cette lignée n'améliorera pas le rendement : il faut une autre lignée, plus productive ».

### 25. exercice 7 (clé « lignée pure »)
- **Défaut** : La clé de « lignée pure (race pure) » reprend la définition sans le mot homozygote (voir le constat sur `deux-lignees`).
- **Preuve** : exercices/biometrie.js l. 387.
- **Correction** : Ajouter « homozygotes » à la clé.

### 26. exercice 1 (règle de l'intrus)
- **Défaut** : The odd-one-out rule always gives the answer. The right option is the only one in its category ('par sauts' against two 'sans sauts', or the reverse), so a student who never reads the content gets 100 %. In the continuous case without rounding, the decoy 'par sauts : on peut la compter' carries the label 'dénombrable pris pour continue'. The error there is the opposite one (a measured trait taken for a counted one).
- **Preuve** : Scan of 300 draws: the right option is alone in its category 300 times out of 300. Lines 91-99. Seed 1: label 'dénombrable pris pour continue' on 'par sauts (discontinue) : on peut la compter' (line 99).
- **Correction** : Give two options per category (for example one right and one with a wrong reason on the same side), or make all three start the same way. Create an error 'mesuré pris pour compté' for line 99.

### 27. exercice 1 (élision)
- **Défaut** : Faulty elision in the statement: 'un lot de épis' (also 'de épis' in exercises 2, 4 and 5, see below).
- **Preuve** : Seed 2: 'sur un lot de épis d'une même variété'. Line 102 `un lot de ${V.pl}`.
- **Correction** : Add an article or elided form to each variable (`de: "d'épis"`) and use it in lines 58, 102, 141 and 300.

### 28. exercice 2 (correction)
- **Défaut** : The worked correction does not use the draw's numbers. It states three generic rules, even about questions that were not asked, and never gives the expected answer (centre, head count, height).
- **Preuve** : Seed 1: questions on the scale (3 graines, 1 cm for 5) and on [65 ; 70[. The correction never states '0,6 cm' or '67,5 cg'. Lines 147-151.
- **Correction** : Generate one correction line per question asked: 'centre = (65 + 70) / 2 = 67,5 cg', '3 ÷ 5 = 0,6 cm', 'ordonnée = 3 graines'.

### 29. exercice 2 (échelle)
- **Défaut** : In the scale question, the right option is the only one with '÷'. Both decoys have '×', one of them as the artificial '3 × 1'. There are also grammar errors: '1 épis', 'moins de centimètres que de épis'.
- **Preuve** : Seed 4: options '5 cm : 1 × 5', '0,2 cm : 1 ÷ 5', '1 cm : 1 × 1'. The statement says 'représente 1 épis'. Lines 140-142.
- **Correction** : Drop the operation from all three options and keep only the value, or write the 'échelle ignorée' decoy as '1 cm : 1 cm par épi'. Make V.pl / V.un agree with the number (1 → singular).

### 30. exercice 3
- **Défaut** : The statement gives the answer to question 1: 'On a relevé … sur 40 gousses' while the question asks for Σ fᵢ = 40. The piège for the number of rows also carries the wrong label 'division par le nombre de valeurs' (nothing is divided).
- **Preuve** : Seed 1: statement 'sur 40 gousses', answer 40. Line 189 (statement) and line 182 (label of the piège `v: n`).
- **Correction** : Leave N out of the statement ('On a relevé … sur un lot de gousses'). Create the error 'lignes comptées pour l'effectif total' for the piège `n`.

### 31. exercice 4 (leurre arrondi, « la majorité »)
- **Défaut** : The decoy 'on arrondit d'abord les bornes à 11 et 15' is computed with floor/ceil, not by rounding. It names values that do not round from the bounds shown, so the student who really rounds finds neither this count nor the feedback that fits. The 'tout le lot' feedback says the interval holds 'la majorité', which is false on some draws.
- **Preuve** : Seed 1: bounds 11.62 and 14.78, the decoy says '11 et 15' (rounding gives 12 and 15). Seed 2: 18.06 rounded becomes '19'. 220 of 300 draws are affected. Majority: seed 4 gives 8/20 (40 %), seeds 24, 36, 37, 66, 177 and 296 give ≤ 50 %. Lines 219, 232, 233.
- **Correction** : Use `Math.round(S.lo)`, `Math.round(S.hi)` and reject the draw if the count equals nDans. Or rename the error 'bornes élargies aux entiers' with matching text. Replace 'la majorité' with 'une partie, autour de la moyenne'.

### 32. exercice 4 (unités et en-têtes)
- **Défaut** : The mean in the statement has no unit ('x̄ = 13,20'). The header 'nombre de épis' is wrongly elided, the 'continue' header says 'valeur (cm)' for a length or a height, and the right count option reads 'les valeurs dont la valeur est dans l'intervalle'.
- **Preuve** : Seeds 1 and 3. Lines 237, 58, 231.
- **Correction** : Add `${V.u}` after x̄. Write 'longueur (cm)' / 'hauteur (cm)'. In the discrete case write 'les valeurs comprises dans l'intervalle'.

### 33. exercice 5 (leurre « milieu »)
- **Défaut** : The decoy 'les classes ont coupé un groupe en deux' carries the label and feedback 'le milieu crée deux sommets'. In biometry 'milieu' means the environment: the label talks about the environment while the decoy talks about classes. The question also says 'Combien de épis'.
- **Preuve** : Seed 5 (bimodal case). Lines 281, 292, 300.
- **Correction** : Rename the error 'les classes créent deux sommets' and its feedback. Elide 'd'épis'.

### 34. exercice 6 (énoncé du cas non efficace)
- **Défaut** : In the ineffective case (89 % of draws) the statement never says the lot is a pure line. Yet one decoy speaks of 'les individus de la lignée', and the expected answer to question 2 is 'cultiver la lignée telle quelle'. This contradicts exercise 5 ('un seul sommet n'est pas la preuve d'une lignée pure : seule la façon dont le lot est formé le dit'). The word 'lignée' in the options also hints at the verdict. Finally, the right verdict is always the majority verdict among the three options (2 'inefficace' against 1, or 2 'efficace' against 1).
- **Preuve** : Seed 1: statement 'Un lot de 100 graines … On choisit les plus grands', no mention of a pure line. Decoy line 355, right answer line 363. Majority: 300 draws checked, the right one is never alone in its category.
- **Correction** : Say in the statement how the lot was formed (for example 'issu d'une seule plante autofécondée' or 'un mélange de plusieurs variétés'). Balance the options: 2 'efficace' and 2 'inefficace', or vary the majority.

### 35. exercice 6 (étiquette « toute hausse »)
- **Défaut** : The label 'toute hausse prise pour une sélection efficace' and the text 'la moyenne des descendants a changé' are attached to draws where the largest individuals are chosen and the descendants' mean drops. The label speaks of a rise that did not happen.
- **Preuve** : 120 of the 267 'pure' draws have a decrease that runs against the selection (seed 2: largest chosen, 59.1 → 58.0). Line 354 (`pasUp ? "efficace" : "efficace"` changes nothing).
- **Correction** : Rename the error 'tout changement de moyenne pris pour une sélection efficace', or draw `eps` with the sign of the selection.

### 36. exercice 7 (définitions)
- **Défaut** : Some definition options give the answer away by their form. The right one is clearly longer, and for discontinuous/continuous variation it is the only one justified after a colon. Several decoys carry a label that does not match them: 'écart-type nul' (population homogène) and 'tous identiques' (population homogène) are both labelled 'lignée pure prise pour des individus identiques'. 'Différence entre deux lignées pures' (fluctuation) and 'individus les plus productifs' (lignée pure) are labelled 'sélectionner améliore toujours'.
- **Preuve** : Lengths (right one starred): variation continue *96 / 67 / 57, population hétérogène *79 / 62 / 42, population homogène *65 / 54 / 40. Over 300 draws the right one is the strict longest in 136. Lines 385-391.
- **Correction** : Shorten the right definitions or lengthen the decoys to the same form ('une variation … : …' for all three). Create labels that fit ('homogène pris pour identique', 'fluctuation prise pour une différence génétique', 'lignée pure prise pour un lot sélectionné').

### 37. exercice 7 (lignée pure, forme vrai/faux)
- **Défaut** : The expected definition of a pure line, 'les descendants d'un individu qui s'autoféconde, tous de même génotype', is inaccurate. The selfed descendants of a heterozygous individual do not all share one genotype; the individual has to be homozygous. The vrai/faux form drops the article ('« Variation continue désigne … »'), and the correction stacks two colons ('« Variation discontinue » : une variation par sauts : …').
- **Preuve** : Line 387 (`ok`). Seed 8 (vrai/faux statement). Line 400.
- **Correction** : 'les descendants, par autofécondations successives, d'un individu homozygote : tous de même génotype'. Add the article in the vrai/faux statement. Replace the first colon of the correction with 'désigne'.

## À discuter

### 1. pari-lignee
- **Défaut** : Ce « Je parie » refait l'expérience que descendance vient de résoudre. La suite de semences a dit « Les 13 graines semées sont toutes de la lignée lourde », et la bonne réponse de descendance dit que leur excès « venait du milieu, et il ne s'hérite pas ». Semer les plus lourdes d'une lignée pure n'est donc plus une prédiction. Le bilan comptera pourtant « l'échec de la sélection dans une lignée pure t'a surpris ».
- **Correction** : Placer ce pari avant descendance, ou en faire une question « Réponds » d'application.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/18-semences-apres.png ; 20-pari-lignee-avant.png.

### 2. rendement
- **Défaut** : La scène reste celle d'efficace, avec ses légendes « efficace : + 14,8 cg » sous « à gauche un mélange » et « inefficace : − 0,2 cg » sous « à droite une lignée pure ». Le choix entre « isoler dans un mélange » et « resélectionner dans sa lignée pure » se lit sur l'image. La figure porte en outre sur la masse des graines alors que la question parle de gousses par plant.
- **Correction** : Montrer à rendement une scène neutre, ou masquer les légendes efficace/inefficace.
- **Preuve** : /tmp/lecon-biometrie/captures-1280/24-rendement-avant.png.

### 3. descendance (repères superposés)
- **Défaut** : Avant la réponse, « lourde : 79,4 » et « descendants : 79,5 » sont affichés l'un sur l'autre. L'écran élimine ainsi le leurre « ils gardent la moitié de l'excès » (il faudrait environ 86) avant tout raisonnement. C'est peut-être voulu, puisque c'est la donnée à interpréter.
- **Correction** : Décider si la comparaison doit être faite par l'élève (n'afficher que 79,5) ou fournie (garder les deux repères).
- **Preuve** : /tmp/lecon-biometrie/captures-1280/19-descendance-avant.png.

### 4. rappel (minuscule initiale)
- **Défaut** : Après deux erreurs, « La réponse : B est plus étalé ; les deux produisent autant en moyenne. même moyenne, donc… » : la phrase commence par une minuscule. Dans noyau.js l.292, l'expression /^[a-z]\b/ reconnaît le « m » de « même », parce que « ê » n'est pas un caractère de mot. C'est un défaut du noyau, visible dans cette leçon.
- **Correction** : Commencer cette rétroaction par un mot qui ne se termine pas ainsi, ou corriger l'expression du noyau (séance du noyau).
- **Preuve** : /tmp/lecon-biometrie/relecture/c1280-faux/12-rappel-apres2.png.

### 5. bac-2-selection
- **Défaut** : La scène s'intitule « Les plants semés » alors qu'elle montre tout le lot de départ : seuls les plants à 13 et 14 gousses ont été semés.
- **Correction** : Intituler la scène « Le second lot et ses descendants ».
- **Preuve** : /tmp/lecon-biometrie/captures-1280/31-bac-2-selection-avant.png.

### 6. quetelet
- **Défaut** : « Vers 1835, Quetelet mesure des milliers d'hommes » : Quetelet a analysé des mesures relevées par d'autres (conscrits, soldats écossais pour le tour de poitrine, 1846) ; il ne les a pas prises lui-même.
- **Correction** : « Vers 1835, Quetelet étudie les mesures de milliers d'hommes d'une même population. »
- **Preuve** : moteur l. 93 ; l'en-tête de biometrie-outils.js cite seulement « des mesures qui suivent une courbe en cloche ».

### 7. exercice 4 (convention de classe)
- **Défaut** : Pour une variable continue, le compte des individus dans [x̄ − σ ; x̄ + σ] prend toute classe dont le centre est dans l'intervalle (« les classes dont le centre est dans l'intervalle »). C'est une convention approchée : une classe coupée par une borne est comptée en entier ou pas du tout. Elle n'est pas lue dans un corrigé du bac (le seul corrigé connu porte sur une variable discontinue). 374 tirages sur 2 000 sont concernés.
- **Correction** : Réserver la question du compte aux variables discontinues, ou l'écrire « classes dont le centre est dans l'intervalle » dans l'énoncé, comme convention annoncée.
- **Preuve** : exercices/biometrie.js l. 211 et 231 ; stats() : `dans = P.filter(([x]) => x >= lo && x <= hi)`.

### 8. efficace (seuil σ)
- **Défaut** : Le seuil « un décalage d'au moins un σ » (et « petit devant σ ne compte pas ») est enseigné comme critère, alors que l'en-tête de biometrie-outils.js le range dans « À VÉRIFIER, jamais affiché comme fait ». Il apparaît pourtant dans `efficace`, `bac-2-selection`, le bilan et les exercices 6 et 7.
- **Correction** : Soit sourcer le critère sur un corrigé, soit le présenter comme une règle de la leçon et non comme le critère du bac.
- **Preuve** : biometrie-outils.js l. 21-22 ; moteur l. 240, 307-308 ; scenes-c FIN[4][1].

### 9. exercice 6 (déséquilibre)
- **Défaut** : The draw is very unbalanced: the 'efficace' case (mixed start) fails its constraint most of the time and the loop picks again, so 89 % of the draws are 'inefficace'. A student will almost never see an efficient selection.
- **Preuve** : 300 draws: 267 inefficace, 33 efficace. Line 326 (the `pure` pick inside the retry loop) and line 345 (`ratio < 1` rejects the mix).
- **Correction** : Pick `pure` outside the loop, or tighten c1 and c2 so the mix passes the ratio ≥ 1 test more often.

### 10. exercice 6 (critère σ donné comme raison)
- **Défaut** : The criterion 'décalage très petit devant σ' / 'de plus d'un σ' is given as the reason in the right answer and in the correction. biometrie-outils.js marks it 'À VÉRIFIER, jamais affiché comme fait'. Exercises 5 and 7 likewise give 'unimodale = homogène' as a definition, and the same file says it is a course convention still to be checked.
- **Preuve** : biometrie-outils.js header (À VÉRIFIER list). biometrie.js lines 352, 371-372, 388.
- **Correction** : Settle the criterion with the bible or a past paper's marking scheme before showing it as the reason, or word it as 'les deux polygones se superposent' / 'le polygone est nettement décalé'.

### 11. exercice 1 (« 14 valeurs différentes »)
- **Défaut** : In the discrete case, the decoy 'elle prend 14 valeurs différentes dans le lot' cites a figure the statement never gives, since the statement has no table.
- **Preuve** : Seed 7. Line 92 (`k` is drawn on line 87 but never shown).
- **Correction** : Give the figure in the statement ('le lot montre 14 valeurs différentes') or drop it from the decoy.

## Ce qui n'a pas été vérifié

Signalements des contrôles, écartés un par un :
- E2 descendance (« graines semées ») : c'est l'étiquette de la bande des graines semées, pas le raisonnement de la réponse.
- E1 moyenne-D (20 = Σfᵢ affiché) et E1 bac-2-moyenne (25) : ce sont des données que la question demande d'utiliser.
- E1 histo-M (50) : l'axe est gradué aux bornes (45, 55), 50 n'y est pas écrit.
- E3 bac-2-moyenne (277 / 7 ≈ 39,57) : ce leurre représente une erreur réelle (diviser par le nombre de valeurs), déjà rencontrée à moyenne-D.

Défaut apparent du paquet, écarté : dans les captures « avant » de variance-D et bac-tableau, la colonne 4 est pâle et la colonne 5 absente. C'est un instantané pris pendant une transition : le parcours du relecteur (/tmp/lecon-biometrie/relecture/c1280/11-variance-D-ligne2.png) montre le tableau complet avant la réponse.

Ce que le premier lecteur (écran) a fait : lu les quatre fichiers de la leçon et l'exercice. Regardé les 33 captures « avant » à 1280, une dizaine de bandes d'animation et une sélection de captures à 390. Refait un parcours complet à 1280 en mouvement réel, sur le port 5702, au commit ba6d6dc. Fait un parcours en mauvaises réponses à 1280 sur rappel, histo-M, moyenne-D, semences, descendance et bac-2-polygone (deux erreurs puis la révélation), avec une erreur au premier point de polygone-M.

Non vérifié (écran) :
- Le rappel « ${T.RAPPEL…} » est vu sur une capture d'un parcours antérieur. La ligne 160 est identique en ba6d6dc, mais le parcours n'a pas recapturé ce cas.
- Les défauts des exercices 2, 5 et 6 viennent des générateurs lancés sous Node, avec un tirage maison. Non vus dans la page /pilote/biometrie/exercices, ni à 390 px.
- Les exercices 1, 3, 4 et 7 n'ont été relus que dans le code, sans tirage systématique.
- Aucun parcours à 390 px (seulement le paquet, en thème sombre). Débordement horizontal au téléphone non mesuré.
- Le thème clair à 390 et le thème sombre à 1280 n'ont pas été regardés.
- Les bandes d'entrée de toutes les étapes n'ont pas été regardées une à une.
- La voix n'a pas été écoutée.
- « Rejouer l'étape », le bouton Retour et la reprise après rechargement n'ont pas été testés.
- La science de fond (graphe attendu pour une variable discontinue, critère σ, notation) relève des deux autres lecteurs.

Science : statistiques des jeux D, D2, M, ML, MG, G1, G2, G3, E, F, F2 et SEM recalculées (node, avec stats() de biometrie-outils.js). valeursDuPlan() renvoie []. Options et retours de chaque étape du moteur refaits à la main ; 3 000 tirages des exercices 2 et 6 et 2 000 des exercices 4 et 5 rejoués.

Non vérifié (science) :
- Le rendu réel des étapes dans le navigateur (site non construit) : positions déduites du code des scènes.
- Les sources historiques citées (Johannsen 1903, Quetelet 1835) : non relues.
- L'exercice 3 : lecture seule (largeur 5, mode au centre de classe, tolérance 0,011).
- Les exercices 1 et 7 (formes « définir », « vrai ou faux », QCM) : lus, pas rejoués.
- L'exercice 6 : la cohérence affichée du décalage arrondi testée sur 3 000 graines seulement.
- La conformité des conventions « unimodale = homogène » et « point au centre de classe » aux corrigés officiels.
- Le catalogue d'apprentissage (web/src/lib/apprentissage-catalogue/biometrie.ts) : seulement survolé.

Non vérifié (exercices) : rendu navigateur ou à 390 px, rendu KaTeX/HTML au-delà du vérificateur. `node scripts/pilotes-exercices.mjs --tirages 300` ne signale aucun défaut pour biometrie. Notation (Σfᵢ contre n, « polygone de fréquences » pour une variation discontinue, en-têtes « valeur (cm) ») et chiffres significatifs non comparés au texte de la leçon. Forme visuelle des polygones (recouvrement de l'exercice 6, étiquettes de l'axe des x) non vérifiée au-delà des coordonnées SVG. Figure svgPoly des exercices 5 et 6 pour le cas bimodal non vérifiée au-delà du nombre de points, ni le traitement des `pieges` des questions numériques. Tirages lus en entier pour les graines 1 à 4 de chaque modèle, balayages sur 300 graines pour les défauts précis. Capacités svt-sma non comparées au référentiel.

## Vérification, tour 1

Corrections faites sur la relecture du tour 2 (commit de départ 795b776).

À corriger
- rendement : corrigé. L'étape n'a plus de transition depuis l'étape d'avant (`d: 1`) et pose le jeu M : six images à 300 ms, plus aucun polygone du lot D à l'entrée.
- exercice 1 : corrigé. Dans la moitié des tirages, l'option « bonne raison, mauvais verdict » remplace le leurre « bon verdict, mauvaise raison » : la bonne option est tantôt dans la paire, tantôt seule. Nouvelle étiquette « verdict contredisant la bonne raison » (catalogue et graphe régénérés).
- exercice 6 : corrigé. L'énoncé du cas pur dit « formé d'une lignée pure, issue par autofécondations successives d'une plante homozygote », comme la fiche.
- efficace : corrigé. `NNB` vaut l'espace fine insécable (U+202F) : « 2 % de σ » ne se coupe plus.
- exercice 5 : corrigé. Étiquettes d'effectif décalées selon la pente (à gauche sur une montée, à droite sur une descente, au-dessus d'un sommet), avec un halo de la couleur du fond.
- bac-2-sigma au téléphone : corrigé en partie. Tableau élargi (bornes 40 à 960) et texte à 33 unités au téléphone ; la légende des polygones descend sous l'étiquette de l'axe. Le texte du tableau reste petit sur un écran de 390 px.

À discuter, traités
- fluctuation (fiche) : la phrase sur la lignée pure est retirée de la fiche.
- bac-2-selection : le titre est « Le second lot » avant la réponse. La légende départ/descendants n'est pas ajoutée.

Non traités : rendement (repère vide gardé : choix de mise en page), pari-lignee (ordre des étapes), descendance (comparaison fournie ou non : décision du propriétaire), exercice 6 (origine du lot dans l'énoncé : décision du propriétaire).

## Vérification, tour 2 (au commit afbd923), et corrections de la séance

Décompte du vérificateur : 0 bloquant, 4 à corriger, 5 à discuter.

Corrigé par la séance après la chaîne :
- **descendance** (`pilotes-fuites-ecran`, E2) : la bonne option reprenait l'étiquette « graines semées » de la
  scène. Elle dit maintenant « l'excès de leurs parents ne s'hérite pas », sur le modèle du leurre 3. Après :
  0 signalement (`pilotes-fuites-ecran --porte`, `pilotes-fuites --porte`), `pilotes-parcours --porte` sans défaut.
- **exercice 1** (né de la correction du tour 2) : le leurre « bonne raison, mauvais verdict » recopiait la raison
  de la bonne option, qui se trouvait sans rien savoir (environ 75 %). Il est retiré, avec sa conception
  `bio.verdict-contredit` (catalogue, graphe, générateur). Une fois sur trois, le leurre « nombre de valeurs » prend
  le verdict faux : la bonne option est alors seule avec son verdict. La bonne option a trois formulations de
  longueurs différentes. Mesure sur 3 000 tirages : longueur au rang 1, 2, 3 dans 995, 949 et 1 056 tirages ;
  bonne option seule avec son verdict dans 980 ; aucune raison partagée entre deux options.

Restent (à corriger, non traités) :
- **exercice 5** : l'étiquette d'un point montant peut tomber sur le titre d'axe « effectif » (32 tirages sur
  1 500) ; les étiquettes centrées restent sur un trait raide (108 sur 1 500).
- **legeres** (390 px) : la seconde ligne de la légende traverse la bande des graines semées.
- **bac-2-sigma** (390 px) : indices et exposants des en-têtes du tableau trop petits.

À discuter (décisions du propriétaire) : la fiche [[lignee-pure]], lisible deux étapes avant `fluctuation`, en donne
la réponse ; la légende départ/descendants de `bac-2-selection` ; l'origine du lot dans l'énoncé de l'exercice 6
(« un lot de 100 épis, formé d'une lignée pure » : une lignée est faite de plantes) ; `rendement`, `pari-lignee`,
`descendance` (déjà posés).

## Les trois « à corriger » restants, et la partie « au bac » (séance, après la vérification du tour 2)

- **exercice 5** : chaque étiquette d'effectif prend, parmi neuf places autour de son point, celle dont la boîte
  s'écarte le plus de tous les segments ; le titre « effectif » monte au-dessus de la zone des étiquettes. Mesure sur
  1 500 tirages (exercices 5 et 6, 13 530 étiquettes) : 0 étiquette à moins de 3 unités d'un trait (avant : 982),
  0 chevauchement d'étiquettes, 0 sur un point, 0 sur le titre. Vu à 390 et 1280 px.
- **legeres** (390 px) : la largeur de la légende est mesurée (le texte grossit au téléphone) ; si elle croise la
  bande des valeurs choisies, elle prend sa forme courte (« descendants »), et si cela ne suffit pas l'étiquette de
  la bande descend sous la légende. Vu à 390 px (forme courte, bande dégagée) et à 1280 px (légende complète).
- **bac-2-sigma** (390 px) : les indices et exposants des en-têtes suivent la taille du texte du tableau
  (0,7 em). Vu à 390 px : « xᵢ », « fᵢxᵢ », « (xᵢ − x̄)² » se lisent.
- **Partie « au bac »** : aucun sujet de biométrie n'est transcrit. Elle ne se présente donc jamais comme un sujet
  réel : aucune session ni année citée ; elle est libellée « dans le style du bac » (source sous le tableau, texte
  de l'étape, énoncé « Exercice dans le style du bac (ce n'est pas un sujet réel) ; données inventées ; barème
  indicatif », page d'accueil de la leçon, description, énoncés « Partie I » des exercices).

Contrôles après ces corrections : `pilotes-fuites-ecran --porte` 0, `pilotes-fuites --porte` 0, `pilotes-parcours
--porte` sans défaut à 1280 et 390 px, `pilotes-exercices` (300 tirages) sans défaut, `pilotes-exercices-captures
--porte` (exercices 1, 5, 7, trois tirages, 390 et 1280) 0 défaut, `apprentissage-catalogue` 0 écart.
