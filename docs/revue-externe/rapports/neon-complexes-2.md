# Relecture — Nombres complexes, deuxième partie (`/pilote/complexes-2`)

- **Commit relu** : `ffa2053e` (`claude/vibrant-fermi-v1lxj5`, 38 étapes, 7 gabarits d'exercices).
- **Conditions** : relecture à l'aveugle (aucun rapport existant ni étalon ouvert ; plan `docs/refonte/specs/nombres-complexes-2.md`, bible B2 et sujets 2018/2019 lus). Leçon servie sous `npx next dev` et parcourue dans Chrome à 1280×800 (`--mauvaise` + bandes en mouvement réel, 186 captures) et 390×844 (97 captures) ; `pilotes-fuites-ecran.mjs --pilote complexes-2 --detail` (0 signalement E1/E2) ; 30 tirages par gabarit contrôlés sur les 7 exercices et calculs chiffrés refaits.

## Bloquant

- `expo` (et `moivre`) : les fiches de glossaire `forme-expo` et `moivre` affichent du LaTeX brut (`re^{iθ}`, `e^{iθ}`, `e^{inθ}`) à l'élève — `web/src/components/pilote/complexes-2-moteur.js` l.390-391 écrit ces exposants en texte brut alors que `ouvrirMot` (`noyau.js` l.341-342) ne rend en KaTeX que les éléments `.m[data-tex]`. → Remplacer ces chaînes par `M(...)` ou `sup('<i>e</i>', ...)` dans `mots['forme-expo'].d` et `mots.moivre.d`.
- `wessel` : le troisième leurre (« en gardant l’angle de z, et en changeant seulement la longueur », `complexes-2-moteur.js` l.99) est contredit avant la question à la fois par l'`apres` de `ou-va` (« Le point a tourné autour de O, et il s’est éloigné », l.93) et par la figure déjà visible sur `04-wessel-avant.png` (segments `OM` et `OM′` d'inclinaisons distinctes et deux arcs différents depuis l'axe des réels). → Remplacer ce leurre par une règle fausse sur l'angle compatible avec la rotation visible (par exemple retrancher l'angle de `1 + i`, ou prendre la moyenne des deux angles).
- `retour` : le deuxième leurre (`1 + i`, `complexes-2-moteur.js` l.195) est directement réfuté par la phrase qui introduit la question juste au-dessus (« multiplier par 1 + i faisait tourner M de π/4 autour de O, et l’éloignait. Par quel nombre multiplier z pour tourner de π/4 sans agrandir ? », l.192, capture `18-retour-apres.png`). → Remplacer `1 + i` par un leurre crédible de normalisation ou de sens, comme `(1 − i)/√2` (module 1 mais angle `−π/4`).
- `exercice 1` : dans `forme-trigo` Q3 (`web/src/components/pilote/exercices/complexes-2.js` l.104), l'étiquette `erreur` du leurre combiné est codée en dur à `"module sans la racine et argument lu sur le cosinus seul"` alors que `f1` vient de `mauvaisArgs` et vaut une autre erreur sur 17/30 tirages (ex. graine 1, `z = 3 + i√3`, le leurre `$12e^{i\frac{\pi}{3}}$` et sa rétroaction portent sur `cos et sin intervertis`, pas sur le cosinus seul). → Construire l'étiquette `erreur` à partir de `f1[1]` et déclarer les libellés correspondants dans `erreurs`.
- `exercice 6` : dans `probleme-rotation` Q2 (`web/src/components/pilote/exercices/complexes-2.js` l.330), sur 30/30 tirages la bonne réponse `c = m·e^{iθ}` est la seule option sans fraction (ex. graine 1 : `$1 + i\sqrt{3}$` face à `$\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}i$` et `$\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}i$`), car le premier leurre `cconj(e)` omet le facteur `m` et cumule deux erreurs sous l'étiquette `"angle de signe perdu : e^{-iθ}"` ; de plus la rétroaction du second leurre dit « sans le module » alors que `|e^{iθ}| = 1`. → Remplacer le premier leurre par `cscal(mm, cconj(e))` et corriger le libellé/retour du second en oubli du facteur `1/m`.

## À corriger

- `fois-a-curseur` : la validation exige deux valeurs distinctes de chaque curseur enregistrées après le départ (`S.aMod.length >= 2 && S.aArg.length >= 2`, `complexes-2-moteur.js` l.411, 427-429), sans y inscrire la position initiale `(2, π/3)`, si bien qu'un élève qui glisse une fois le module puis une fois l'argument reste bloqué sur « Fais glisser le module et l’argument d’abord ». → Initialiser `S.aMod` et `S.aArg` avec les indices de départ `[T.CRAN_RK.indexOf('2')]` et `[T.CRAN_K.indexOf(FA.k)]`.
- `angle` : la raison de la première ligne de dérivation dit « Comme à l’étape précédente : l’extrémité moins l’origine. » (`complexes-2-moteur.js` l.242, capture `24-angle-avant.png`), alors que l'étape précédente est `homothetie` (étape 23) qui n'aborde pas cette règle — elle date de `rotation` (étape 19). → Remplacer « Comme à l’étape précédente » par « Comme pour la rotation ».
- `quotient` : l'énoncé n'écrit que `z′ ≠ 0` (`complexes-2-moteur.js` l.149), alors que `arg(z/z′)`, `arg z` et `1/z` (`apres`, l.154) exigent aussi `z ≠ 0` (rappelé à l'étape `argument`, l.105). → Préciser « `z` et `z′` non nuls ».
- `fois-a` : sur les captures 1280 px (`10-fois-a-avant.png`) et 390 px, la lettre `C` est placée sur/contre l'axe des imaginaires côté `x > 0`, de l'autre côté de l'axe par rapport à son cercle pointillé (`x = 1 − √3 ≈ −0,73`), à cause du choix de signe `sd = 1` dans `complexes-2-scenes-b.js` l.180-184. → Placer l'étiquette `C` à gauche ou au-dessus de son cercle (`x < −0,73`) pour la garder du même côté de l'axe que son point.
- `ou-va` : sur `03-ou-va-avant.png`, la lettre `B` est repoussée à gauche de l'axe des imaginaires (`dl = 54`, `complexes-2-scenes-b.js` l.183), séparée de son cercle pointillé `(1 ; 5)` par l'axe vertical. → Placer l'étiquette `B` à droite ou au-dessus de son cercle.
- `bac` : la bonne option (« traduire B = R(A) par `b = e^{iθ}a`, θ angle de R », `complexes-2-moteur.js` l.280) est la seule option portant une formule rendue en KaTeX et une précision après virgule, contrairement aux deux leurres rédigés en texte simple. → Harmoniser la forme des trois options (retirer `, θ angle de R` et utiliser un formatage mathématique homogène).
- `expo` (et `vers-alg`, `moivre`, `rappel`, `rotation`, `reconnaitre`, `bac-c`, `bac-2`, `bac-2-b`) : plusieurs valeurs numériques ou angulaires sont écrites à la main dans `complexes-2-moteur.js` (`Q(4,1)` l.117 ; `2` l.121 et 125 ; `8` l.174-178 ; `½` l.185, 220, 317, 321-322, 326 ; `π/2` l.209 ; `B18.kq - 2` l.300 ; `d = −2 + 2√3` l.372). → Calculer ou tirer toutes ces valeurs depuis `complexes-2-outils.js`.
- `exercice 2` : dans `produit-puissance` Q3 (`exercices/complexes-2.js` l.137-138), les deux leurres portent le même module faux `n·r` (`ra * n * n`), de sorte que la bonne réponse est l'unique option au module `rⁿ` sur 30/30 tirages (l'élève peut trouver sans calculer l'argument `nθ`). → Mettre le bon module `ra ** n` dans le second leurre `M2` pour isoler l'erreur d'argument.
- `exercice 3` (et `exercice 4`) : deux angles de rotation présents dans les listes de tirage sont silencieusement rejetés à 100 % par `valide` — `kk = 12` (`π`) dans `ecrire-transformation` (`exercices/complexes-2.js` l.187, 198, car `cconj(e^{iπ}) = e^{iπ}`) et `kk = 3` (`π/4`) dans `reconnaitre-transformation` (l.231, 246, car `6 - k = k`). → Remplacer le leurre en collision pour `kk = 12` et `kk = 3` (ou retirer ces valeurs des listes de tirage).
- `exercice 6` : dans `probleme-rotation`, l'étiquette `"isocèle en O non reconnu"` est déclarée dans `erreurs` (`exercices/complexes-2.js` l.316) mais jamais émise (0/30 tirages), et en Q4 lorsque `|θ| ≠ π/3` (19/30 tirages), la bonne option (« OAA′ est isocèle en O, sans être équilatéral », 45 car.) est presque deux fois plus longue que les leurres (20 et 23 car., ratio 1,91) et la seule à porter une incise restrictive. → Retirer l'étiquette inutilisée (ou l'employer) et équilibrer la forme et la longueur des trois options de Q4.

## À discuter

- `q1` : la scène de révélation (`PIEGES[0]`, `complexes-2-moteur.js` l.50) n'affiche que `|2i| = 2` et `AC = 2AB`, ce qui écarte le troisième leurre mais ne montre pas la réponse attendue (« angle droit en A »). → Afficher `arg(2i) ≡ π/2 : rectangle en A` en `r1` et `|2i| = 2 : AC = 2AB` en `r2`.
- `vers-alg` : le retour de la bonne option et l'`apres` (`complexes-2-moteur.js` l.121, 125, capture `09-vers-alg-apres.png`) s'arrêtent à `2(−√2/2 + i√2/2)` sans écrire l'égalité simplifiée `= −√2 + i√2`. → Terminer la ligne par `= ${h(T.VALG.z)}`.
- `bac-2-b` : la dernière ligne de l'`apres` (`complexes-2-moteur.js` l.329, capture `34-bac-2-b-apres.png`) écrit `(OP⃗, OH⃗) ≡ π/2` sans `[2π]` et sans formuler la conclusion de la question 4)b) (« OHP est rectangle et isocèle en O »). → Ajouter `[2π]` et la phrase de conclusion.
- `exercice 7` : la Q2 de `proprietes-argument` (`exercices/complexes-2.js` l.366) interroge `arg(λz)` selon le signe d'un réel `λ` non nul, règle qui n'est jamais énoncée explicitement dans la leçon (`aligne` indique seulement qu'un réel non nul a pour argument `0` ou `π`, sans associer positif → `0` et négatif → `π`). → Ajouter une phrase dans `conj-arg` ou `aligne` explicitant `arg(λz)` selon le signe de `λ` (B7).
- `wessel` : sur `04-wessel-avant.png` et `04-wessel-apres.png`, aucun segment ne relie `O` au point `1 + i`, si bien que l'arc `π/4` s'arrête dans le vide sous le point `1 + i`. → Tracer un fin rayon de `O` à `1 + i`.

---

**Décompte** : 5 bloquants, 10 à corriger, 5 à discuter (20 constats).

**Non vérifié** :
- `web/scripts/pilotes-exercices.mjs` et `web/scripts/pilotes-fuites.mjs` natifs sous Windows (import ESM de chemins absolus sans préfixe `file://`, compensés par `pilotes-fuites-ecran.mjs` dans Chrome et par un contrôle autonome sur 30 tirages par gabarit appelant `defautsGabarit`/`defautsTirage` de `modele.js`) ;
- rendu visuel de la page `/pilote/complexes-2/exercices` (route servie en HTTP 200 sous `next dev`, capture dédiée en échec sur le même import `file://` Windows) ;
- thème sombre (`--theme sombre`) et synthèse vocale.

## Suite donnée par la séance de finitions (14 décembre)

Avant d'être confié au correcteur (ADR 0052), chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) : options relues, gabarits lus, captures à 1280 px des lettres de `ou-va` et `fois-a`. La correction est le commit 44376e2 (branche `correction/cx2-neon`), reprise ici. La séance a relu le diff et regardé à 390 px `ou-va`, `fois-a`, `bac` et `retour` avant réponse.

**Bloquants**
- **expo, moivre (fiches en LaTeX brut)** : confirmé et corrigé. Les exposants sont rendus en HTML ; les fiches ont été ouvertes à 1280 et à 390 px.
- **wessel** : confirmé et corrigé. Le 3e leurre devient « en retranchant à l'angle de z celui de 1 + i », une règle fausse que l'écran ne contredit pas.
- **retour** : confirmé et corrigé. Le leurre devient (1 − i)/√2 : module 1, mais angle −π/4.
- **exercice 1** : confirmé et corrigé. L'étiquette du leurre combiné est construite depuis l'erreur d'argument réellement tirée, et les combinaisons émises sont déclarées.
- **exercice 6** : confirmé et corrigé.
  - En Q2, le premier leurre est m·ē. Le second est ē, étiqueté comme un cumul de deux erreurs. Garder e comme second leurre aurait reconstitué la bonne réponse par vote majoritaire.
  - En Q4, les trois options ont la même forme et des longueurs proches.
  - L'étiquette jamais émise est retirée.

**À corriger**
- **fois-a-curseur** : confirmé et corrigé. Les positions de départ comptent ; testé dans le navigateur, un geste par curseur suffit.
- **angle** : confirmé et corrigé (« Comme pour la rotation »).
- **quotient** : confirmé et corrigé (« z et z′ non nuls »).
- **fois-a, ou-va (lettres)** : confirmé et corrigé. Chaque lettre est du même côté de l'axe que son point, à 1280 et à 390 px.
- **bac** : confirmé et corrigé. Les trois options ont la même forme : un verbe, puis une formule.
- **nombres en dur** : confirmé et corrigé pour les valeurs hors citation, désormais tirées de `complexes-2-outils.js`. Les énoncés 2018, 2019 et 2024 cités restent tels quels.
- **exercice 2** : confirmé et corrigé. Les deux leurres portent une erreur d'argument ; l'un a le bon module, l'autre cumule deux erreurs.
- **exercices 3 et 4 (angles rejetés)** : confirmé et corrigé. Le leurre en collision est remplacé : θ = π sort maintenant dans 159 tirages sur 1 500 à l'exercice 3, π/4 dans 102 tirages sur 3 000 à l'exercice 4.
- **exercice 6 (étiquette, Q4)** : confirmé et corrigé (voir plus haut).

**À discuter**
- **q1** : confirmé et corrigé. La révélation montre arg 2i ≡ π/2, rectangle en A, puis |2i| = 2.
- **vers-alg** : confirmé et corrigé. La ligne se termine par −√2 + i√2, sans débordement à 390 px.
- **bac-2-b** : confirmé et corrigé. `[2π]` est ajouté, avec la conclusion « OHP rectangle et isocèle en O ».
- **exercice 7 (B7)** : confirmé et corrigé. La règle arg(λz) selon le signe de λ est énoncée dans l'`apres` de `conj-arg`, où elle ne donne la réponse d'aucune question.
- **wessel (rayon)** : confirmé et corrigé. Un fin rayon relie O à 1 + i.

**Contrôles du correcteur sur 44376e2**
- next build ; pilotes-parcours 38/38 à 1280 et à 390.
- pilotes-fuites 0.
- pilotes-regles vert. Deux cibles ne sont pas atteintes, sur `bac-a` et `bac-b`, des étapes non touchées.
- pilotes-exercices 2 100 tirages sans défaut ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- Les bandes en mouvement de `ou-va`, `fois-a` et `wessel`.
- L'écran d'un tirage θ = π (exercice 3) ou π/4 (exercice 4) : ces cas ne sont vérifiés que par script.
- Les captures de `quotient`, `rappel`, `reconnaitre`, `rotation`, `bac-c` et `bac-2`.
- Le vote par morceaux, établi par raisonnement et non par script.
