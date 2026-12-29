# Relecture indépendante — `equations-differentielles`

- **Commit relu** : `ffa2053e` (`claude/vibrant-fermi-v1lxj5`)
- **Routes relues** : `/pilote/equations-differentielles` (35 étapes) et `/pilote/equations-differentielles/exercices` (6 gabarits, 60 tirages chacun)
- **Outils exécutés** : `pilotes-captures.mjs` à `1280x800` (avec `--mauvaise` et bandes de 6 images en mouvement réel, 193 images) et à `390x844` (102 images), contrôle rendu `/exercices` à `1280x800` et `390x844` (`0` débordement / erreur KaTeX / erreur console), contrôle des textes d’écran `avantReponse` sur `index.json`, 60 tirages par gabarit via `CATALOGUE`, confrontation du sujet 2022 N avec `docs/sujets/maths/equations-differentielles.md` et recalcul indépendant de toutes les constantes de `equations-differentielles-outils.js`.

## Bloquant

- `q1`, `q2`, `q3` — Élimination d’un leurre avant la question (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 534, 539, 551, 563 ; captures `32-q1-avant.png`, `34-q3-apres.png`, `390/32-q1-avant.png`) : le texte d’introduction de `q1` annonce explicitement « `Trois copies fautives, pour finir.` » alors que chacune des trois étapes `q1`, `q2` et `q3` propose l’option « `aucune erreur : ...` », qui se trouve ainsi éliminée avant même la lecture de la copie (réduisant les trois questions du bilan à un choix à deux issues). Remplacer « Trois copies fautives, pour finir. » par une formule neutre (« Trois copies imaginées à relire : pour chacune, dis si elle est juste ou où est l’erreur. ») et rendre au moins une copie juste (ou retirer le leurre « aucune erreur »).
- `osc-omega`, `delta-neg`, `sm-ramener`, `bac-calc` — Fuites par vote majoritaire à deux axes dans quatre questions de la leçon (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 307-311, 387-391, 417-420, 490-494 ; captures `17-osc-omega-avant.png`, `23-delta-neg-avant.png`, `25-sm-ramener-avant.png`, `29-bac-calc-avant.png`) : l’intersection des deux segments majoritaires (2/3 × 2/3) reconstitue chaque fois la bonne réponse exacte : `cos/sin` × `3` sur `osc-omega` ; `e^{−2x}` × `(A cos … + B sin …)` sur `delta-neg` ; `Ce^{2x}` × `− 2x − 1` sur `sm-ramener` ; `B = 1` × `A + B = 2` sur `bac-calc`. Remplacer au moins un leurre par étape pour casser la structure en croix 2×2.
- `exercice 1`, `exercice 3`, `exercice 4`, `exercice 5`, `exercice 6` — Fuites par vote majoritaire à deux axes dans cinq des six gabarits d’exercices (`web/src/components/pilote/exercices/equations-differentielles.js`, l. 57-65 et 74-84 `ed-ordre1-homogene`, l. 167-171 `ed-oscillateur`, l. 235-239 et 252-256 `ed-ordre2-carac`, l. 287-291 `ed-physique-modele`, l. 336-340 `ed-sm-changement`) : l’intersection des composantes majoritaires (2/3 × 2/3) donne exactement la bonne réponse dans l’exercice 1 (1/3 des tirages `gen` et 1/2 des tirages `x0`), l’exercice 3 (`gen` : `cos/sin` × `ω`), l’exercice 4 (`nul` : `(Ax+B)` × `e^{r_0 x}` ; `neg` : `e^{...}` × `(A cos βx + B sin βx)`), l’exercice 5 (`palier` : `Ce^{-t/τ}` × `+ E`) et l’exercice 6 (`affine` : `Ce^{ax}` × `- px - q`). Modifier un leurre dans chacun de ces QCM (par exemple erreur combinée) afin qu’aucun vote majoritaire par morceaux ne désigne la bonne réponse.
- `fin` — Compteur de réussite du bilan tronqué à 2 questions sur 27 (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 601 ; captures `35-fin-entree.png`, `390/35-fin-entree.png`) : `profileHTML()` ne compte que `STEPS.filter((s) => s.verifie)` (`sav-test` et `rappel`, soit 2 questions) alors que les 25 autres questions notées (`VF`, dont tout le bac et `q1`–`q3`) sont déclarées sous `pari`, de sorte que l’écran final affiche « `« Vérifie » réussies du premier coup : 0 sur 2` » (ou `2 sur 2`). Compter toutes les étapes ayant une option `ok` (`s.verifie || (s.pari && s.pari.opts.some((o) => o.ok))`).
- `sav-test`, `eq-def`, `famille-ay`, `signe-a`, `carac-eq`, `champ-curseur`, `retour-cafe`, `bac-2`, `q2`, `q3` — Nombres écrits à la main dans le moteur et les scènes au lieu d’être calculés dans `equations-differentielles-outils.js` (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 49-60, 93-99, 135, 155-160, 168-173, 198-203, 333-340, 443-455, 502-512, 637 ; `equations-differentielles-scenes-a.js`, l. 83, 92, 101, 110, 226) : les coefficients de `sav-test`, `eq-def`, `famille-ay`, `signe-a`, `carac-eq`, `q2` (`y″ + 4y′ + 4y = 0, r₀ = −2`), `q3` (`−1 ± 2i`) ainsi que `−0,1`, `2`, `20 °C`, `−0,5`, `4`, `16 − 52 = −36` sont écrits en dur hors du fichier d’outils. Exporter ces constantes et calculs depuis `equations-differentielles-outils.js` et les interpoler dans le moteur et les scènes.

## À corriger

- `sav-test` — Superposition de deux formules en mouvement réel (`web/src/components/pilote/equations-differentielles-scenes-a.js`, l. 42-43 ; capture `01-sav-test-revelation-bande.png`, image 3/6 à `0,6 s`) : `this.qg` (`(e^{3x})′ = 3e^{3x}`) monte de `y = 330` à `y = 180` avec le même paramètre `p.r1` qui fait apparaître `this.rs[0]` (`(e^{ax})′ = a e^{ax}`) à `y = 250`, si bien que les deux formules se croisent et se recouvrent pendant la transition. Séparer l’animation de montée de `this.qg` de l’apparition de `this.rs[0]`.
- `q1`, `q2`, `q3` — En-tête de copie non conforme à la règle B6 et formule petite sur mobile (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 40, 48, 56 ; `equations-differentielles-scenes-c.js`, l. 36 ; captures `32-q1-avant.png`, `390/32-q1-avant.png`) : les trois copies portent « `Copie 1 sur 3` » (etc.) au lieu de préciser « imaginée » (règle B6), et à `390x844` l’énoncé central `this.big` paraît très réduit au milieu d’un cadre blanc. Renommer les bandeaux en « `Copie imaginée 1 sur 3` » (etc.) et agrandir `this.big` sur petit écran.
- `fin` — Formules SVG écrasées et collées sur l’écran final bureau (`web/src/components/pilote/equations-differentielles-scenes-c.js`, l. 8-15 et 58-59 ; capture `35-fin-entree.png`) : dans `Ce que tu as compris` à `1280x800`, l’exposant `²` empiète sur `*r*` (`r²` se lit presque `i²`), les exposants indicés `*Ae*^{*r*₁*x*}` et `*e*^{*r*₀*x*}` sont difficilement lisibles, et les variables italiques collent au mot suivant (`*ay*a`, `*b*seul`, `*g*ramène`). Insérer une espace très fine après les `<tspan>` italiques suivis d’une espace et aérer/agrandir la ligne 4 (`r²`, `r₁x`, `r₂x`, `r₀x`).
- `sav-test`, `eq-def`, `famille-ay`, `forme-ayb`, `ci-zero`, `ci-x0`, `physique-rc`, `rappel`, `osc-omega`, `osc-ci`, `carac-eq`, `delta-pos`, `delta-nul-ci`, `delta-neg`, `delta-neg-ci`, `sm-ramener`, `sm-changement`, `retour-cafe`, `bac`, `bac-calc`, `bac-2`, `bac-2-ci`, `q1`, `q2`, `q3` — Variables mathématiques en romain droit dans les options et libellés (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 96-98, 171-173, 230-232, 308-310, 388-390, 488-493, 508-510 ; captures `12-ci-zero-apres.png`, `17-osc-omega-avant.png`, `23-delta-neg-avant.png`, `29-bac-calc-avant.png`) : contrairement aux énoncés et rétroactions qui composent les variables en italique (`<i>x</i>`, `<i>A</i>`, `<i>B</i>`, `<i>C</i>`), presque toutes les options QCM et plusieurs `label` les laissent en romain droit. Mettre les variables mathématiques en italique dans les options et libellés.
- `ci-x0`, `eq-def`, `famille-ay` — Collage typographique dans les sous-titres SVG (`web/src/components/pilote/equations-differentielles-scenes-a.js`, l. 92, 101, 152 ; captures `06-eq-def-apres.png`, `13-ci-x0-apres.png`) : `*y*′ = 3*y* et *y*(2) = 5` rend `y' = 3yet y(2) = 5` et `*y*′ = 3*y* sur ℝ` rend `y' = 3ysur ℝ`, sans espace visible après le `*y*` italique. Ajouter une espace très fine après les `<tspan>` italiques suivis d’une espace dans le rendu SVG.
- `physique-rc` — Tension `E = 6 V` introduite avant une question purement littérale (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 265-270 ; capture `14-physique-rc-avant.png`) : le texte pose `E = 6 V` dès la première phrase alors que la question porte uniquement sur le symbole littéral `E` (`−E`, `E`, `E/(RC₀)`), ce qui peut amener un élève à chercher une valeur numérique avant de lire les choix. N’introduire la valeur numérique `E = 6 V` qu’après la réponse (ou sur la légende du palier à la révélation).

## À discuter

- `delta-neg-ci`, `bac-2-ci` — Bonne réponse seule entière face à deux fractions (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 401-403 et 523-525 ; captures `24-delta-neg-ci-apres.png`, `31-bac-2-ci-avant.png`) : dans les deux étapes de conditions initiales pour `Δ < 0`, la bonne réponse est `B = 1` tandis que les deux leurres sont des tiers (`−1/3` et `−5/3` ; `5/3` et `7/3`), introduisant un biais de « nombre rond ». Choisir des paramètres où les leurres tombent aussi sur des entiers (ou où la réponse elle-même est une fraction simple).
- `exercice 1`, `exercice 2`, `exercice 3`, `exercice 4`, `exercice 5`, `exercice 6` — Une seule question isolée par exercice (`web/src/components/pilote/exercices/equations-differentielles.js`, l. 38-369 ; capture `equations-differentielles-exos-1280.png`) : chaque tirage ne propose qu’une seule question `a)` (un QCM ou un nombre isolé), sans enchaîner résolution générale puis détermination des constantes comme dans un exercice de bac. Enchaîner forme générale et condition initiale dans un même tirage sur les gabarits 2, 3, 5 et 6.
- `unicite` — Seconde carte `deriv` blanche sur la capture `1280x800` (`web/src/components/pilote/equations-differentielles-moteur.js`, l. 182-186 ; captures `08-unicite-avant.png` et `390/08-unicite-avant.png`) : la seconde ligne `z′(x) = e^{−ax}(y′(x) − ay(x)) = 0` s’affiche bien à `390x844` mais apparaît vide sur `08-unicite-avant.png` à `1280x800` juste au-dessus du QCM. Vérifier en navigateur réel que la transition de la dernière carte `deriv` s’achève bien avant la présentation de la question.

---

## Compte et limites de la vérification

- **Compte** : 14 constats — 5 bloquants, 6 à corriger, 3 à discuter.
- **Non vérifié** :
  - `web/scripts/pilotes-fuites-ecran.mjs --detail` a expiré deux fois en timeout (`30 000 ms`) sur `page.goto` pendant l’exécution parallèle sous `next dev` (`0 question lue`) ; les textes d’écran `avantReponse` ont été contrôlés à partir de `index.json` généré par `pilotes-captures.mjs`, mais la porte officielle `pilotes-fuites-ecran.mjs` reste à exécuter sous serveur de production (CI).
  - Thème sombre (`--theme sombre`) non capturé.
  - Contrôles incompatibles avec Windows natif non lancés : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/liens-fichiers.mjs --porte`.
  - Loi de refroidissement de Newton (`1701`, source secondaire) non confrontée au mémoire original.

## Suite donnée par la séance de finitions (14 décembre)

Chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) avant d'être confié au correcteur (ADR 0052) : options relues, captures à 1280 et à 390 px, bande de révélation. La correction est le commit 72d5b81 (branche `correction/ed-neon`), reprise ici. La séance a relu le diff et regardé à 390 px `q1`, `q3` et `delta-neg` avant réponse, ainsi que l'écran de fin.

**Bloquants**
- **q1, q2, q3 (« Trois copies fautives »)** : confirmé, déjà corrigé par 507c483. La question est neutre et l'introduction dit « Trois copies d'élèves ».
- **osc-omega, delta-neg, sm-ramener, bac-calc (vote majoritaire)** : confirmé et corrigé. Dans chacune, un leurre change deux morceaux à la fois ; même chose pour `sm-changement`, vu en plus. L'énoncé cité de `bac-calc` n'est pas touché.
- **exercices 1, 3, 4, 5, 6 (vote majoritaire)** : confirmé et corrigé. Le détecteur du correcteur (200 tirages par gabarit) ne trouve plus de vote désignant la bonne réponse aux exercices 3, 4 et 6. Restent 16 tirages sur 200 à l'exercice 1 et 7 sur 200 à l'exercice 5. Le morceau « exposant » y prend trois valeurs, donc aucune n'est majoritaire ; ce sont des artefacts du découpage, mais ce n'est pas démontré par code.
- **fin (compteur)** : confirmé et corrigé. Le compteur passe de « 2 sur 2 » à toutes les questions notées (28).
- **nombres en dur** : confirmé et corrigé pour `q2`, `q3` et `bac-2` (variation type bac), qui viennent maintenant de `-outils.js`. Les nombres d'un sujet cité ne sont pas touchés.

**À corriger**
- **sav-test (superposition)** : confirmé et corrigé. Les deux formules se suivent au lieu de se croiser (bande de révélation, image 4/6).
- **q1–q3 (« Copie imaginée »)** : écarté, B6 ne l'exige pas. La formule centrale trop petite à 390 px est confirmée et corrigée : deux lignes, environ 19 px au lieu de 11.
- **fin (formules)** : partiellement confirmé et corrigé.
  - Les exposants indicés de la ligne 4 étaient illisibles : ils s'écrivent maintenant exp(r₁x), exp(r₂x) et exp(r₀x).
  - Les collages « aya » et « gramène » ne sont pas reproduits à la capture.
- **variables en romain** : confirmé et corrigé. Options et libellés sont en italique, et le catalogue est régénéré.
- **ci-x0, eq-def (collage « 3yet »)** : écarté. Le sous-titre se lit correctement à la capture.
- **physique-rc (E = 6 V)** : écarté. La valeur ne donne pas la réponse littérale demandée.

**À discuter**
- **delta-neg-ci, bac-2-ci (entier contre tiers)** : confirmé et corrigé. Avec y(0) = 3 et y′(0) = 9, les trois options sont entières. Texte, figure et `apres` suivent.
- **exercices à une question** : confirmé, non corrigé. Enchaîner les questions demande de refondre les gabarits, ce qui dépasse les finitions.
- **unicite (carte blanche)** : écarté. Non reproduit : les deux cartes s'affichent à 1280.

**Vu en plus, non corrigé**
- La même croix demeure à l'exercice 2 (palier, 45 tirages sur 200) et dans `eq-def`, `carac-eq`, `physique-rc`, `q1` et `q3`.
- Dans `delta-neg`, le texte donne α = −2 et β = 3 avant la question : il contredit les leurres qui portent sur α et β.
- À 390 px, l'exposant de la ligne « racine double » de `q2` reste petit.

**Contrôles du correcteur sur 72d5b81**
- next build ; pilotes-parcours 35/35 à 1280 et à 390 ; pilotes-fuites 0 ; pilotes-regles vert ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.
- pilotes-exercices : vert sur un état antérieur, non rejoué par le correcteur. La batterie `verif-commit.sh` de ce commit le rejoue.

**Non vérifié**
- Les bandes d'entrée.
- Les exercices 1, 2, 3 et 5 à 390 px.
- Les 33 rétroactions une à une dans le navigateur.
