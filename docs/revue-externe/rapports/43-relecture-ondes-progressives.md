# Relecture — /pilote/ondes-progressives (tour 1)

> Rapport enregistré tel quel (certains points étaient rédigés en anglais, par deux relecteurs : écran et exercices).
> Le doublon de plusieurs points entre relecteurs est conservé.
> Base : commit 9053531. Fichiers : `web/src/components/pilote/ondes-progressives-{moteur,outils,scenes-a,scenes-b}.js`, `exercices/ondes-progressives.js`.

## Bloquants

1. **exercice 3** — Forme « y_B en fonction de y_A » : la question a) demande le retard τ de B, et les options de b), sur le même écran, l'écrivent trois fois sur quatre (« y_A(t − 3) », « y_A(t + 3) », « y_A(t) − 3 », plus le leurre « t − 30 »). La réponse de a) se lit avant qu'on la calcule. L'en-tête « Au programme » cite « y_M(t) = y_S(t − τ) », la relation que b) demande de choisir.
   Preuve : ex390/ex03-t1-enonce.png (tirage 5016 : d = 6,00 m, v = 2 m·s⁻¹) ; exercices l. 230-235.
   Correction : options de b) avec τ littéral (y_A(t − τ), y_A(t + τ), y_A(t) − τ…), et ne pas citer la relation dans l'en-tête.
2. **exercice 1** — Question « vitesse du point en montant » : les deux leurres disent leur erreur (« 4 m·s⁻¹, la célérité », « 30 m·s⁻¹, les centimètres lus en mètres »), la bonne est la seule justifiée. Preuve : ex390b/ex01-t3-enonce.png ; l. 129. Correction : ne garder que les nombres, nom de l'erreur dans la rétroaction.
3. **exercice 5** — Forme droite Δt = f(d), question c) : la liste donnée (aluminium, laiton, acier, plomb) ne contient pas les options (polystyrène, verre, PVC, aluminium). Bonne réponse absente pour PVC/verre/polystyrène. Correction : « Cette célérité est celle de le PVC ». Aluminium : liste 5 100, mesure 5 000. « aluminium 5 / 100 » coupé en fin de ligne ; question a) « le point marqué » alors que deux points rouges. Preuve : ex05-t1-*.png (tirage 9050) ; l. 359-372, 104, fr0 l. 481. Correction : tirer dans la liste affichée avec ses valeurs exactes, « au PVC / du verre », espace insécable dans les milliers, un seul point marqué.
4. **exercice 2** — Forme onde circulaire (2024 N) : r1 = v·t1, r2 = v·t2, r3 affichés à 0 décimale (fl(x,0)), clé calculée sur les valeurs exactes (tolérance 2 %). 68 des 288 combinaisons écartent la clé de plus de 2 %. Ex. v = 3, t1 = 0,5, t2 = 2,0 : r1 affiché 2 cm (réel 1,5) → v = 2,67 contre 3. l. 154, 167, 164. Correction : rayons entiers (rejeter dans tire) ou afficher 1 décimale.
5. **exercice 5** — (doublon de 3) tableau de la forme 0 ≠ options ; construire le tableau depuis MAT.
6. **exercice 5** — (doublon) deux points p1, p2 marqués, q1 sans d ; l. 370, 363. Correction : un seul point ou donner l'abscisse.
7. **colladon-pari** — La rétroaction « moins vite » enseigne une loi fausse : « Tu penses qu'un milieu plus dense freine l'onde. Les molécules serrées se passent la perturbation plus vite. » Le son va plus vite dans l'eau car elle est bien moins compressible (v = √(K/ρ)) ; l'exercice 5 contredit : plomb 1 200 contre aluminium 5 100. moteur l. 265, 270. Correction : justifier par la rigidité (« l'eau se laisse bien moins comprimer que l'air »), retirer « plus dense → plus vite ».
8. **exercice 2** — Forme « caillou dans l'eau » : r₁, r₂, r₃ calculés en décimaux puis arrondis à l'entier ; l'énoncé se contredit avec « tombe à t = 0 ». Graine 4 : t₃ = 8/3 = 2,67 contre 2,5 attendu (6,7 %). 126 des 468 tirages refusent une réponse juste. l. 154-157, 164, 167, 169. Correction : tirer v, t₁, t₂, décalage de t₃ pour que v·t₁, v·t₂, r₃ soient entiers, ou calculer depuis les valeurs affichées.
9. **exercice 4** — Forme « rampe » : t₁ = 2,5 × 0,05 = 0,125 s affiché « 0,13 s » mais réponse v × 0,125. Graine 4 : 4 × 0,13 = 0,52 contre 0,5 (4 %). 100 des 1006 tirages touchés. l. 329, 333, 341. Correction : retirer 2,5 des multiplicateurs quand tm = 0,05, ou afficher 0,125.
10. **exercice 5** — Forme droite : q1 « le retard du point marqué », deux points de même style. Graine 7 : p1 à 2,5 m (0,5 ms), p2 à 2 m (0,4 ms) : 20 % d'écart. 272 des 349 tirages. l. 104, 363, 370. Correction : un point ou nommer P₁, P₂.
11. **exercice 5** — Forme droite, q3 : tableau sans les options (sauf aluminium) ; correction 5000 contre 5 100. 267 des 349 tirages. l. 359, 366, 367, 372. Correction : tableau depuis MAT, « au PVC / celle du PVC » (MAT : { de, a }).

## À corriger

- **q2** — q1 et q3 titrés « Une copie », q2 (la seule sans erreur) « Sujet 2024 R, Ex. 2 » : le titre oriente vers « aucune ». moteur l. 70. → Titre « Une copie » pour les trois, sujet 2024 R en sous-titre.
- **bac-ed** — La rédaction commence par « 1.1 : faux » et « 1.2 : vrai » mais ces questions ne sont jamais affichées (`bac` ne cite que 2 et 3) ; raisons des lignes 1 et 4 tronquées. moteur l. 418-424, 437-438. → Citer 1.1 et 1.2 (docs/sujets/pc/ondes-mecaniques-progressives.md) ou retirer ces deux lignes.
- **rappel** — « Ce ruban commence à bouger à… » demande d/v ; l'écran n'affiche ni la célérité, ni « même corde », ni l'instant de la secousse. moteur l. 334-335. → Sous-titre « même corde, v = 4,0 m·s⁻¹ », texte « la main secoue à t = 0 ».
- **ou-pari** — Après la révélation, la corde du haut est à t = 0,40 s mais le sous-titre dit « photo à t = 0,20 s » ; la bande du dessous porte la même date. moteur l. 216, 220. → « photos à t = 0,20 s et t = 0,40 s ».
- **sens** — À la révélation, une étiquette unique passe de « y_S » à « y_M » : la courbe de la main est nommée y_M ; la lecture « 1,5 cm » chevauche le sommet noir. scenes-a l. 339, 343. → Deux étiquettes, y_S en encre, y_M en accent ; lecture à droite du point.
- **photo-pari** — La pente en accent est dessinée sous la corde noire (liseré) ; le texte dit « L'amplitude, 3,0 cm, se lit sur la photo » sans graduation. scenes-a l. 74-75, moteur l. 357. → Pente au-dessus ; graduer 3 cm ou retirer « se lit ».
- **deux-vitesses** — La flèche « ruban : 0,30 m·s⁻¹ » vers le haut est posée à t = 0,40 s, sommet de la course (immobile). moteur l. 252. → t = RUBAN_DEB + T_MONTEE/2.
- **son** — La rétroaction du leurre « transversale » dit « Tu penses à la courbe de l'oscilloscope » alors qu'aucun oscilloscope n'a été montré ; la membrane recouvre la première colonne de points à l'entrée. moteur l. 209. → « tu transposes la corde au son ».
- **bac2-num** — L'indice « Combien de fois ℓ figure-t-il dans d − v·τ ? » égare (d − v·τ = 2ℓ), sans italiques, coupé « d − / v·τ ». moteur l. 486. → « d − v·τ vaut 2ℓ : que reste-t-il à faire ? », *d*, *v*, *τ* en italique.
- **oscillo** — La suite de `montage` dit déjà « τ entre les débuts des deux salves », règle que `oscillo` doit faire trouver. moteur l. 383. → À `montage`, s'arrêter à « on mesure d au mètre, et τ sur l'oscilloscope ».
- **echo-pari** — La pointe de la flèche « retour » recouvre « sonde » ; la salve qui descend est en ∩ (au lieu de ∪). scenes-a l. 224, 391, 394. → Étiquette à gauche du boîtier, flèche sous la sonde, courbure inversée à l'aller.
- **film-pari** — Au téléphone, « y (cm) » touche les graduations, « 1,4 » et « t (s) » se collent, graduations qui se touchent ; à 1280 les pointillés de τ traversent « 0,4 » et « 1,0 » (idem `relation`, `glisse-M`, `retour`). scenes-a l. 118-125, 326. → Descendre le film d'une vingtaine d'unités, « t (s) » sous l'axe, pointillés au-dessus des nombres.
- **sav-test** — Les lettres en italique avalent l'espace qui suit (« Le graphe de gest celui de fdécalé… »), idem en gras. → Rétablir l'espace après `</i>`.
- **relation** — Unité séparée de son nombre en fin de ligne (« 0,50 / s » ; `retour` « 0,30 / s » ; `oscillo` « d/ / τ »). moteur l. 536-538. → Vérifier que pct() écrit U+00A0/U+202F et l'appliquer au texte et à apres.
- **exercice 3** — Figure « film de M » (2022 R) : axe « y_M » en texte brut. exercices l. 88 ; en-tête « Au programme » idem. → `y<tspan baseline-shift="sub">M</tspan>`.
- **sav-test** — Rétroaction et indice reposent sur g(5) = f(3) = 0 (fin de la bosse) : un décalage à gauche donne aussi 0. → Utiliser le sommet : g(4) = f(2) = 2 (SAV.apres = (t1+t2)/2 + a).
- **bac2-num** — « τ n'a que deux chiffres significatifs : ℓ ≈ 1,1 m » applique la règle des produits à une différence (2,85 − 0,68 = 2,17) ; source : ℓ = 1,09 m (≈ 1,085) ; l'exercice 6 arrondit à 3 chiffres. outils l. 141-143 ; exercices l. 427. → ℓ ≈ 1,09 m et retirer la justification, ou même arrondi partout.
- **exercice 6** — Forme 1, q3 « pour L … dans l'air et un autre liquide » : τ donné = τ calculé en q2, V2b = V2 exactement. l. 451. → Tirer un autre τ (ou V2) pour q3.
- **exercice 6** — Forme 0 : piège (d·1000)/v/2 avec rétroaction « d/v, le trajet de bout en bout » : c'est d/(2v) en ms. l. 431. → Retirer ou d/(2v) avec rétroaction adaptée.
- **exercice 4** — Forme 0 : xi peut valoir 0,1 m alors que la bosse fait 0,12 m : la corde revient derrière la source. l. 73, 310. → xi ≥ 0,15.
- **exercice 3** — Forme 2 : piège « sans retard » min(hh, hh·T/tm) n'est la main qu'en montée. l. 273. → Geste réel : T<tm ? hh·T/tm : T<2tm ? hh(2tm−T)/tm : 0.
- **exercice 5** — Forme écran : « alignés avec un émetteur » ; la leçon enseigne « du même côté ». l. 403. → « alignés avec l'émetteur, du même côté ».
- **bac** — La figure « 2 du sujet 2022 N » ne la reproduit pas : source (a) 2ᵉ trait (X(1)), (b) 7ᵉ (X(6)), rectangles, flèche en bas à droite ; leçon X(2), X(7), salves, flèche à gauche. docs/sujets/pc/ondes-mecaniques-progressives.md l. 193-206, 260-274 ; scenes-b l. 86-93. → a = 1, b = 6, rectangles, flèche aux 9ᵉ-10ᵉ traits, sinon ne pas l'appeler la figure du sujet.
- **deux-vitesses** — Étiquette « ruban : … » calculée avec H/0.1 au lieu de V_RUBAN. scenes-a l. 299. → Importer V_RUBAN.
- **retour** — Sous-titre « M à 1,20 m · τ = 0,30 s » vient de FILM alors que la scène filme X_RUBAN (sans « M »). moteur l. 411. → fr(X_RUBAN, 2), fr(X_RUBAN / V, 2), nommer le ruban.
- **exercice 6** — Forme écho : durée écrite hors mode math (`${nb(ms,1)} ms`) : « 62{,}1 » affiché brut ; 329 des 643 tirages. l. 467, 475. → `$\Delta t=…\ \mathrm{ms}$`, même valeur arrondie dans la correction.
- **exercice 6** — Forme « deux milieux » : q3 imprime le τ que q2 fait calculer ; V₂ déjà donné. l. 449-452, en-tête l. 9. → Autre liquide et autre L en q3.
- **exercice 3** — Forme 0 : options de q2 (y_A(t − 0,24)) écrivent τ demandé par q1. l. 232. → τ littéral.
- **exercice 3** — Forme 2 : piège « sans le retard » toujours égal à hh (filtre T > tm), confondu avec « élongation maximale » ; l'option « est au repos » reçoit un feedback inadapté. l. 271, 273. → Piège calculé avec y_S(T) ; feedback « tu as regardé la main à l'instant t : elle a fini son geste, M pas encore ».
- **exercice 3** — Forme 3 : axe « y_M » en texte brut. l. 88. → tspan.
- **exercice 3** — Les pièges v/d et d·v sont étiquetés « τ en puissance de dix fausse ». l. 231, 250. → Ajouter « v/d ou d·v au lieu de d/v » aux erreurs du gabarit.
- **exercice 2** — pieges() fusionne des pièges petits distincts (seuil = tolérance absolue de la réponse) : l'« unité non convertie » disparaît. l. 27. → Comparer avec l'échelle propre du piège.
- **exercice 2** — Correction « τ = 1,500/1,5 = 1 s = 1 s » ; pièges de q2 (d et d/2) mal étiquetés. l. 188, 205-206. → « = … » seulement si u ≠ « s » ; nouvelle étiquette.
- **exercice 4** — Forme « rampe » : q2 dit que la pente est contre le front, ce qui élimine les leurres du QCM de q3. l. 335-339. → Formuler q2 sans situer la pente.
- **exercice 4** — Forme « photos » : le piège n étiqueté « photos comptées ». l. 315. → « nombre d'images non divisé par la fréquence ».
- **exercice 5** — Forme droite : correction « Δt = 0,38 ms … v = 1,5/0,00038 = 4000 » faux (3947). l. 372. → nb(p1[1], 3) et nb(p1[1]/1000, 6).
- **exercice 5** — Forme montage : la bonne option est la plus longue et la seule à trois membres / à nommer d et τ. l. 377-382. → Leurres de même forme.
- **exercice 1** — Options qui trahissent leur statut (« 30 m·s⁻¹, les centimètres lus en mètres » ; bonne option de la barre seule justifiée et plus longue). l. 129-132. → Retirer les justifications, raccourcir la bonne option.
- **exercice 6** — Forme « émetteur entre deux micros » : pièges de τ étiquetés « durées additionnées » ; piège (d·1000)/v/2 présenté comme longueur avec feedback « d/v ». l. 429, 431. → Étiquettes de l'exercice 5 ; remplacer par d/2 ou supprimer.

## À discuter

- **retour** — Sous-titre « M à 1,20 m » mais le ruban n'a pas d'étiquette ; la courbe s'appelle y_M.
- **montage** — Les micros sont déjà posés du même côté de l'émetteur avant la réponse. scenes-b l. 135.
- **bac** — La figure « citée » place (a), (b) en X(2), X(7) au lieu du 2ᵉ et 7ᵉ trait (voir plus haut).
- **colladon-pari** — « les molécules sont serrées » oriente par une cause non soutenue par la physique (voir bloquant 7).
- **vide-pari** — À air = 0 les arcs du son restent (opacité 0,25) ; avant la réponse les points d'air recouvrent le cadran du réveil. scenes-a l. 374.
- **ample-pari** — Cote « 0,80 m » en accent sous la corde avant la réponse, non expliquée ; « de l' / amplitude » coupé. scenes-a l. 277-279.
- **exercice 6** — Forme écho : v = 340 ou 5000 pour « une sonde émet une salve vers le fond » (30 à 120 m) ; incohérent. l. 462, 467.
- **exercice 6** — Forme 1 : q1 nomme le pétrole, V2 tiré parmi 1000…1500 (1450, 1500 sont l'eau). l. 442, 446.
- **exercice 1** — Étiquette « cm non convertis » absente de la liste erreurs ; leurre « sans amortissement » mal étiqueté ; correction sans calcul 0,03/0,1. l. 114-138.
- **exercice 6** — Pièges négatifs (V₁ − L/τ < 0, −ℓ) non plausibles. l. 453, 462.

## Ce qui n'a pas été vérifié

**Écran.** Le paquet annoncé n'existait pas (seul build.txt, un build en échec). Build refait en copie de travail, serveur 4602. Produits : c1280 (32 étapes), c390, exercices (ex390 : 3 tirages ; ex390b : 10 tirages des exercices 1, 3, 5). pilotes-fuites : 0 signalement ; pilotes-parcours à 390 : 0 défaut. pilotes-fuites-ecran non lancé. Bandes de révélation de 1,5 s seulement (révélations de 3,4 à 5,2 s : début et état final). Captures 390 en pleine page découpées par l'en-tête collant. Non vérifiés : thème sombre, bouton « Relancer » de `glisse-M` image par image, exercices 2, 4, 6 au-delà de 3 tirages, formes non tirées (exercice 2 forme 2024 N ; exercice 6 « deux milieux »). Science non relue en profondeur.

**Science.** Non vérifiés : la mesure de 1738 (Académie des sciences, canon, 332 m·s⁻¹ à 0 °C ; seule source Wikipédia) ; ≈ 1435 m·s⁻¹ pour Colladon et Sturm (DOSITS) ; la formulation exacte des citations 2017 N (« coupe verticale ») et 2024 N (« l'aspect de la surface de l'eau ») ; exercices 1 à 6 exercés en partie ; pas de recalcul exhaustif des formes principales de l'exercice 2, de l'exercice 3 (formes 0, 1, 3), de l'exercice 4 (forme 1) ; figures non inspectées au pixel ; scènes animées lues dans le code seulement ; définition marocaine de « onde progressive » (« à vérifier » dans outils).

**Exercices.** `pilotes-exercices.mjs` (300 tirages) : aucun défaut signalé. Non vérifiés : rendu réel des figures SVG, mise en page au téléphone, rendu KaTeX au-delà du vérificateur, cohérence avec OndesProgressivesPilote.tsx, correspondance des capacités C(…) avec le référentiel, valeurs physiques des matériaux (verre, PVC, polystyrène).

## Vérification, tour 1

> Relecture du tour 2 (base d5c1f5a), corrigée sur la branche `lecon/ondes-progressives`. Aucun bloquant.

### À corriger

- **sav-test** (coupure dans la parenthèse) — corrigé : la relation « g(t) = f(t − 2) » est dans un `<span class="nw">` ; elle ne se coupe plus, quelle que soit la largeur.
- **photo-pari, sens** (italique en HTML brut) — corrigé : la règle « espace très fine après `</i>` » s'applique maintenant dans `ix()` après le recollage, donc aux apres écrits en `<i>t</i>` comme à ceux écrits en `*t*`. Vu : « à l'instant *t* (2024 N… » à photo-pari.
- **oscillo** (fraction coupée) — corrigé : `<i>d</i>/<i>τ</i>` et `1,02 / (3,0 × 10⁻³)` sont chacun dans un `.nw`.
- **film-pari, relation, glisse-M, retour** (pointillés de τ) — corrigé : nombres de l'axe remontés de 2 unités (YF + 34), pointillés « 8 36 8 » (blanc de 8 à 44, sous les nombres), flèche de τ à YF + 52. Vu à 1280 et à 390 sur film-pari et relation : plus de rouge sur les nombres ; l'étiquette « τ = 0,30 s » est à environ 8 unités de la légende. Glisse-M et retour : vus à 1280 (retour) ; glisse-M seulement à l'entrée et à la fin, à 1280 et 390.
- **son** (membrane sur les points) — corrigé : les points d'air sont décalés de 40 unités vers la droite (membrane à 140 + 9, qui avance de 24 au plus). Vu, état posé.
- **exercice 4** (b présuppose la pente) — corrigé : « Quelle longueur de corde la montée du geste occupe-t-elle, en mètres ? ». Vu à 390 (tirage 7207).
- **exercice 1** (unités séparées de leur nombre) — corrigé dans l'énoncé, les options et les rétroactions de la question des 3 cm (espace insécable avant m·s⁻¹, cm, s, m) ; idem pour « (5 000 m·s⁻¹) » du tableau de l'exercice 5.

### À discuter (lus comme des réponses lisibles ou corrigés parce que peu coûteux)

- **exercice 5, montage** — corrigé : les deux leurres varient sur deux axes (« de part et d'autre, à des distances différentes » ; « du même côté, à la même distance de lui »). L'intrus de forme n'est plus la bonne réponse.
- **exercice 6, deux milieux** — corrigé : le second liquide s'appelle V₃ (énoncé, indice, correction) ; le piège négatif V₁ − L/τ est remplacé par une erreur plausible (retard ajouté à la durée dans l'air).
- **exercice 6, écho** — corrigé : acier à 5 900 m·s⁻¹ (ondes longitudinales).
- **exercice 5, droite** — corrigé : options sans article (« aluminium », « PVC »).
- **montage** — corrigé : aucun micro n'est dessiné avant la réponse ; ils apparaissent à la révélation. Vu avant et après.
- **ample-pari** — corrigé : la cote du front de la petite bosse (fantôme) est en encre pointillée ; « l'amplitude » est dans un `.nw`. Vu avant.
- **vide-pari** — corrigé : aucun point d'air sur le réveil (cadran, cloches, marteau). Vu avant.
- **retour** — corrigé : le ruban est étiqueté « M » sur la corde.
- **son** (minuscule après « La réponse : ») — corrigé dans le contenu : le noyau ne met pas de majuscule quand la rétroaction commence par « l’ », « c’ » ; elle commence maintenant par « Dans l’air, … » ; mêmes réécritures pour trois autres bonnes réponses qui commençaient ainsi (étapes colladon, echo, bac-ed). Vu : « La réponse : longitudinale. Dans l’air, … ».

### Non corrigé

- Rien de la liste.

## Vérification, tour 2, et reprise en séance

La vérification du tour 2 ne trouve aucun bloquant. Il reste trois points à corriger ; la séance en a repris deux.

- **exercice 6, forme « deux milieux »** : le piège `V₁ − L/τ` était toujours là, et toujours négatif (999 tirages sur 3 000). Le paragraphe « À discuter » du tour 1 annonçait pourtant qu'il était remplacé. Il l'est maintenant : le piège vaut L/(L/V₁ + τ), c'est-à-dire le retard ajouté à la durée dans l'air.
- **q1** : la rétroaction disait « pendant l'écho ». Elle dit maintenant « entre l'émission et l'écho », et la relation n'est plus coupée en fin de ligne (`nw`).
- **Non repris** : dans **retour**, l'étiquette « M » est traversée par la trace du ruban. Six points restent à discuter : le leurre de l'exercice 5 (forme « montage »), les micros qui traversent le rail dans **montage**, l'espace fine devant « = » et « − », la coupure de KaTeX après « = » au téléphone (exercices 4 et 6), l'anneau de points de **vide-pari** et le film de y_S en avance dans **retour**.

## Finitions du 11 décembre

Le correcteur a travaillé dans sa copie : commit 7a820d9, posé sur 17f46d1. La séance de finitions a intégré ce commit sur `finitions/11-dec` après avoir relu le diff. Elle a aussi regardé les captures à 390 px : bande d'entrée de retour, montage après la réponse, énoncé de l'exercice 6.

- **retour, « M » traversé par la trace** : corrigé. L'étiquette est posée au-dessus du sommet de la trace.
- **retour, film de y_S en avance** : corrigé. y_S se trace au fil du temps, et son étiquette n'apparaît qu'une fois le sommet atteint.
- **exercice 5, forme « montage »** : corrigé. Les trois options de b) ont la même charpente.
  - Nouveau leurre : « d entre l'émetteur et le premier microphone », étiqueté « distance prise depuis l'émetteur » et déclaré au catalogue.
  - Sur 3 000 tirages, les longueurs des trois options diffèrent de 4 caractères au plus, et la bonne n'est jamais la plus longue ni la plus courte.
- **montage, micros qui traversent le rail** : corrigé. Les micros sont posés sur le rail et glissent dessus.
- **espace devant « = » et « − »** : corrigé autrement que demandé. Une espace insécable normale (U+00A0) remplace l'espace fine, qui collait « v= » aux lettres italiques. Elle s'applique au texte du panneau et aux étiquettes de scène, par la fonction `esp` de `-outils.js`.
- **exercices 4 et 6, coupure de KaTeX après « = »** : corrigé. Les formules en ligne de 48 caractères ou moins sont insécables. Sur 1 000 tirages par exercice, aucune formule courte ne reste sans protection.
- **vide-pari, anneau de points** : rien à corriger. Les points ne couvrent ni le réveil ni les parois, et ils ne donnent pas la réponse.
- **À discuter du tour 1** (sous-titre de retour, figure du bac 2017 au 2ᵉ et au 7ᵉ trait, colladon-pari, exercice 6 forme 1, étiquettes de l'exercice 1) : déjà corrigés avant ce jour, revérifiés dans le code.
- **Bloquants et à corriger du tour 1** : déjà corrigés. Une seule trace restait : la vitesse du ruban, dans `deux-vitesses`, est maintenant importée de `V_RUBAN`.

**Vu en plus par la séance, non corrigé.** À l'exercice 6 a), « le retard τ de la seconde sur la première » nomme comme retardée l'onde du liquide, qui arrive en premier. La formule attendue, L(1/V₁ − 1/V₂), est le retard de l'air sur le liquide. Formulation à reprendre : « le décalage τ entre les deux arrivées ».

**Contrôles du correcteur sur 7a820d9**
- next build : vert.
- pilotes-parcours 1280 et 390 : 32/32 étapes, 0 défaut.
- pilotes-fuites : 0 (plafond 0).
- pilotes-regles : vert.
- pilotes-exercices : 1 800 tirages, aucun défaut.
- pilotes-exercices-captures : 0 défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue `--strict`, typographie : verts.

**Non vérifié**
- Le thème sombre.
- Les bandes de retour et de montage après le dernier changement d'espace : le mouvement est identique.
- Les exercices 1 et 3 à l'écran.
