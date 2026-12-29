# Relecture — `/pilote/cinetique`

- Commit relu : `ffa2053e` (`origin/claude/vibrant-fermi-v1lxj5`)
- Périmètre : 35 étapes de la leçon (1280×800 avec bandes en mouvement réel et second essai `--mauvaise`, et 390×844), page `/pilote/cinetique/exercices` (1280×800 et 390×844), 8 gabarits d’exercices testés sur 60 tirages chacun, recalcul indépendant de toutes les valeurs numériques.

## Bloquant

- `demi-n` — Dans l’encart $n(\mathrm{I^-})$ (`web/src/components/pilote/cinetique-scenes-b.js` l. 68 et 74-75 ; captures `20-demi-n-apres.png` et `390/20-demi-n-apres.png`), le cadre commence à `IX0 = X(14)` ($t = 14\ \mathrm{min}$), mais la courbe `nI(t)` est tracée de $t = 0$ à `T_FIN` sur l’axe principal `X`, de sorte qu’elle sort par la gauche du rectangle, traverse ses propres graduations `37` et `38` (elles-mêmes placées hors du cadre) et coupe le graphe $x(t)$ jusqu’à $t = 0$, tandis que le pointillé rouge $n(\mathrm{I^-}) = 38\ \mathrm{mmol}$ sort également du cadre par la gauche sur la graduation `38`. → Tracer $n(\mathrm{I^-})(t)$ dans un repère propre contenu entre `IX0` et `IX1` (ou sous un second axe aligné de `X0` à `X1`) et élargir la marge gauche du cadre pour englober les graduations `35` à `40`.
- `facteurs`, `demi`, `chaud-demi`, `bac-demi`, `bac-2a` — Les cinq questions marquées `fixe: true` (`web/src/components/pilote/cinetique-moteur.js` l. 229, 406, 445, 523 et 552 ; captures `06-facteurs-avant.png`, `19-demi-avant.png`, `22-chaud-demi-apres.png`, `28-bac-demi-avant.png`, `30-bac-2a-avant.png`) placent toutes la bonne réponse en position 1 (5 sur 5) ; de plus, dans `facteurs` (`B et C`, `A et C`, `A et B`), `bac-demi` (`24 h`, `6 h`, `120 h`) et `bac-2a` (`1,0 × 10⁻³`, `1,0 × 10⁻²`, `2,0 × 10⁻³`), les options ne sont même pas ordonnées. → Retirer `fixe: true` sur `facteurs` et trier les valeurs numériques par ordre croissant dans `bac-demi` (`6 h`, `24 h`, `120 h`) et `bac-2a` (`1,0 × 10⁻³`, `2,0 × 10⁻³`, `1,0 × 10⁻²`) pour supprimer le biais systématique sur l’option 1.
- `exercice 2` — Dans `cin-facteurs` (`web/src/components/pilote/exercices/cinetique.js` l. 188-195), les questions Q2 et Q3 sont toutes deux résolubles par vote majoritaire sans lire le tableau : en Q2, la bonne réponse croise le premier membre majoritaire (« `la transformation va plus vite` », 2/4) et le second membre majoritaire (« `la température est un facteur cinétique` », 3/4) ; en Q3, elle croise le premier membre majoritaire (« `de A.dur à B.dur` », 3/4) et le second membre majoritaire (« `la concentration est un facteur cinétique, la transformation va plus vite` », 2/4). → Rééquilibrer les composantes des leurres (2×2 symétrique ou un seul axe testé par question) afin qu’aucun vote majoritaire ne reconstruise la bonne option.
- `exercice 3` — Dans `cin-suivi` (`web/src/components/pilote/exercices/cinetique.js` l. 232), l’énoncé ne donne que l’équation du dosage ($\mathrm{I_2}+2\,\mathrm{S_2O_3^{2-}}\to 2\,\mathrm{I^-}+\mathrm{S_4O_6^{2-}}$) et ne donne jamais l’équation de la réaction suivie ni le coefficient stœchiométrique de $\mathrm{I_2}$, si bien que la relation $x = n(\mathrm{I_2})$ exigée en Q3 (`l. 238`) est indécidable d’après l’énoncé seul (alors que `exercice 1` utilise aussi la réaction $\mathrm{MnO_4^-}/\mathrm{I^-}$ qui forme $5\,\mathrm{I_2}$). → Écrire explicitement l’équation de la réaction suivie (ou préciser qu’une mole d’avancement forme $1\ \mathrm{mol}$ de $\mathrm{I_2}$) dans l’énoncé de `cin-suivi`.
- `exercice 7` — Dans `cin-probleme` Q1 (`web/src/components/pilote/exercices/cinetique.js` l. 407-410), la bonne réponse (`a : vrai ; b : faux ; c : vrai`) coïncide sur les trois lettres avec le vote majoritaire à 3 contre 1 parmi les quatre options (`a : vrai` 3/4, `b : faux` 3/4, `c : vrai` 3/4). → Choisir des combinaisons de leurres équilibrant chaque lettre (2/2 sur au moins deux affirmations, par exemple `vrai/vrai/vrai`, `faux/vrai/faux`, `faux/faux/vrai`).
- `bac-2c`, `facteurs`, `exces-pari`, `chocs`, `chocs-chaud`, `chaud-pari`, `chaud-demi`, `ralentit` — Plusieurs valeurs numériques sont écrites en dur dans le script (`web/src/components/pilote/cinetique-moteur.js` l. 579 : `160·x` deux fois au lieu de `${kS}` ; l. 231, 238, 255, 265, 429, 430, 432, 442, 444 : `20 °C`, `40 °C`, `10 tics` au lieu des constantes de `cinetique-outils.js` ; l. 389 : `20 min`), en infraction avec la règle du dépôt (tout nombre affiché doit venir du fichier d’outils). → Remplacer ces nombres en dur par les constantes formatées depuis `cinetique-outils.js`.

## À corriger

- `bac-vf` — Les options de la question vrai/faux (`web/src/components/pilote/cinetique-moteur.js` l. 512-516 ; capture `27-bac-vf-avant.png`) commencent deux fois par `faux :` et une seule fois par `vrai :`, dévoilant le verdict `faux` par vote majoritaire ; de plus, le leurre « `faux : x atteint x_f à 2 t_{1/2}, mais pas toujours` » est formulé de manière ambiguë en chimie générale (une réaction d’ordre 0 atteint bien $x_f$ à $2 t_{1/2}$). → Reformuler la question sans préfixe vrai/faux asymétrique (par exemple demander directement ce que vaut $x$ à $2 t_{1/2}$ sur cette courbe, ou équilibrer les préfixes).
- `tableau` — Sur `11-tableau-avant.png` (`web/src/components/pilote/cinetique-scenes-a.js` l. 269 et 276), la cellule `40 − 2x` de la ligne `en cours` reste vide tant que l’interpolation `det: 1 → 2` n’atteint pas exactement `2` (`p.det >= 2 ? 1 : 0`), et la case d’en-tête de la colonne 4 (`I₂`) apparaît comme un rectangle vide avant la réponse (`show(this.tete[3], 1 - p.cache)`) alors que l’équation et la question nomment déjà `I₂`. → Laisser visibles l’en-tête `I₂` et l’état initial `0` dès le départ (en ne cachant que les cases `en cours` et `état final` de `I₂`), et rendre `40 − 2x` visible dès la seconde ligne (`clamp(p.det - 1, 0, 1)` ou `d: 1`).
- `retour-horloge` — Dans la vignette $x(t)$ (`web/src/components/pilote/cinetique-scenes-a.js` l. 77 ; captures `25-retour-horloge-entree.png` et `390/25-retour-horloge-entree.png`), l’étiquette `Δx` placée à `X0 + 12` est barrée par le trait vertical rouge du deuxième bleu ; à 390 px, le cartouche `ANNÉES 1860 · HARCOURT ET ESSON` affleure le titre « Une horloge à diiode ». → Placer `Δx` à gauche de l’axe vertical (`X0 - 12`, ancre `end`) et augmenter l’espace entre le cartouche et le titre sur petit écran.
- `q1`, `q2` — Les deux étapes du bilan titrent « `Une copie` » (`web/src/components/pilote/cinetique-moteur.js` l. 62, 67, 587, 597 ; captures `33-q1-avant.png` et `34-q2-avant.png`) au lieu de « `Une copie imaginée` » (règle B6 : aucune copie réelle n’est sourcée) ; de plus, les deux questions demandent « Quelle est son erreur ? » (présupposant qu’il y en a une) tout en incluant un leurre « `aucune : ...` ». → Titrer « Une copie imaginée » et remplacer « aucune » par une seconde erreur crédible (ou poser « Cette copie est-elle juste ? »).
- `sigma` — La rétroaction de la bonne réponse (`web/src/components/pilote/cinetique-moteur.js` l. 479 ; capture `390/24-sigma-apres.png`) écrit `G = −0,72 × 1,0 × 10⁻³ + 2,5 × 10⁻³ = 1,78 mS` en sautant l’étape `= 1,78 × 10⁻³ S` (écart apparent d’un facteur $10^3$ faute d’unité à gauche) ; par ailleurs `G₀` est saisi en Unicode dans l’`apres` (`l. 483`) au lieu de `G_0`, laissant `G` en romain à côté de `G_f` en italique. → Écrire `= 1,78 × 10⁻³ S = 1,78 mS` et remplacer `G₀` par `G_0`.
- `chocs`, `methode`, `bac-2c` — Le bouton de saut prévu pour la filière SVT (`Passer à la suite →`, `web/src/components/pilote/cinetique-moteur.js` l. 108, 253, 458, 573 ; captures `08-chocs-avant.png` et `32-bac-2c-avant.png`) apparaît directement au-dessus de la question sans mentionner « SVT » dans son libellé, au risque qu’un élève de PC ou SM saute des étapes de son programme. → Libeller le bouton « Je suis en SVT : passer à la suite → ».
- `trempe`, `points`, `rappel`, `v-def`, `tangente-0`, `tangente-t1`, `ralentit`, `demi`, `demi-n`, `bac`, `bac-v` — Plusieurs symboles de grandeurs physiques s’affichent en romain droit au lieu d’italique : `x(t)` dans les titres/sous-titres de `courbe` (`cinetique-moteur.js` l. 320, 334, 345, 361, 373, 387, 402, 415), `V` dans les sous-titres (`l. 277, 345, 361, 373, 387`), et `t₁` en Unicode dans le panneau (`l. 374, 497, 533, 536, 540, 544`, non converti par `SUBS` qui attend `t_1` ; captures `10-trempe-avant.png`, `15-v-def-avant.png`, `26-bac-avant.png`, `29-bac-v-avant.png`). → Utiliser `*x*(*t*)` et `*V*` dans les chaînes SVG et `t_1` dans les chaînes du panneau.
- `exercice 8` — Dans `cin-chocs` (`web/src/components/pilote/exercices/cinetique.js` l. 437-442), en Q1 mode concentration deux options sur trois commencent par « `Ils sont plus nombreux` » (vote majoritaire sur la direction), et en Q2 deux options sur trois commencent par « `Non : seul un choc ... est efficace` » face à un seul « `Oui` ». → Proposer trois directions distinctes en Q1 et reformuler Q2 en question ouverte (sans oui/non) sur la condition d’un choc efficace.

## À discuter

- `horloge`, `equivalence` — Le bécher de diiode avec empois d’amidon est rempli en rose/rouge (`f-a`, `web/src/components/pilote/cinetique-scenes-a.js` l. 136 et 221 ; captures `02-horloge-avant.png` et `12-equivalence-avant.png`) alors que le texte et la légende nomment explicitement la couleur bleue (« bleu n° 1 », « le diiode bleuit l’empois »). → Si la charte limite les couleurs à l’accent unique, envisager un motif ou une légende sobre évitant le contraste visuel entre un liquide rose et la mention « bleu ».
- `trempe` — La bonne option (« `pour ralentir assez la réaction pendant le dosage` », 49 car., deux lignes, `10-trempe-avant.png`) est légèrement plus longue et précise que les deux leurres (39 et 38 car., une ligne). → Raccourcir légèrement la bonne option (« pour ralentir fortement la réaction ») pour égaliser les longueurs.
- `exercice 6` — Dans la rétroaction du piège `"variation seule prise pour σ"` de `cin-grandeur` (`web/src/components/pilote/exercices/cinetique.js` l. 360), la chaîne `` `${k}·$x$` `` place le coefficient et le point en dehors des délimiteurs KaTeX (`160·$x$`). → Écrire `$${k}\\,x$` pour un rendu homogène.
- `bilan` — Le bilan ne comporte que deux copies imaginées (`q1` et `q2`), alors que le format habituel en compte trois (un piège transversal à toutes les filières — par exemple l’invariance de $x_{\max}$ quand la température augmente pour une transformation totale — pourrait compléter le bilan). → Ajouter éventuellement une troisième étape `q3` au bilan.

---

**Décompte** : 6 bloquants, 8 à corriger, 4 à discuter (18 constats au total).

**Non vérifié** :
- Thème sombre (`--theme sombre`) et mode voix.
- Contrôles automatiques incompatibles avec Windows natif (`scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/liens-fichiers.mjs`) ; les 8 gabarits d’exercices ont été contrôlés directement par exécution Node sur 60 tirages chacun et par rendu navigateur sur `/pilote/cinetique/exercices` à 1280×800 et 390×844.

## Suite donnée par la séance de finitions (14 décembre)

Chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) avant d'être confié au correcteur (ADR 0052) : options relues, énoncés lus, captures à 390 px. La correction est le commit c0fae49 (branche `correction/cin-neon`), reprise ici. La séance a relu le diff et regardé à 390 px `demi-n` après réponse, ainsi que `bac-vf` et `tableau` avant réponse.

**Bloquants**
- **demi-n** : confirmé et corrigé. L'encart n(I⁻) a son propre cadre et sa propre échelle de temps. La courbe, le pointillé « 38 mmol » et les graduations 36 à 40 restent dans le cadre.
- **fixe: true** : confirmé et corrigé. La bonne réponse était en position 1 dans les cinq questions, et les valeurs n'étaient pas triées. `fixe` est retiré sauf pour `bac-demi`, rangée par ordre croissant (6 h, 24 h, 120 h).
- **exercice 2 (vote majoritaire)** : confirmé et corrigé. Les leurres de Q2 et de Q3 changent tous le même membre.
- **exercice 3** : confirmé et corrigé. L'énoncé écrit l'équation de la réaction suivie (coefficient 1 pour I₂).
- **exercice 7 (vote 3 contre 1)** : confirmé et corrigé. Les combinaisons sont équilibrées, 2 contre 2 pour chaque lettre.
- **nombres en dur** : confirmé et corrigé. 160, 20 °C, 40 °C, 10 tics et 20 min viennent de `cinetique-outils.js`. Aucune citation n'est touchée.

Le vote par morceaux, sur 200 tirages, désignait la bonne réponse 200 fois sur 200 en 2-Q2, 2-Q3 et 7-Q1 ; il ne la désigne plus jamais. En 2-Q3, une seconde mesure, par mots communs, voit encore la bonne réponse comme le « centre » des deux leurres. Ce point n'est pas corrigé.

**À corriger**
- **bac-vf** : confirmé et corrigé. La question devient « Pour l'affirmation b-, le bon raisonnement est… », avec trois raisonnements sans préfixe vrai/faux. Le leurre faible est remplacé par une erreur réelle : x_f/2 à t½, donc x_f à 2 t½. La citation est intacte.
- **tableau** : confirmé et corrigé. L'en-tête I₂, l'état initial 0 et « 40 − 2x » sont visibles ; seule la case demandée est cachée.
- **retour-horloge** : confirmé et corrigé. Δx est sorti du trait rouge, et le titre est dégagé du cartouche à 390 px.
- **q1, q2** : la question qui supposait une erreur est confirmée, et corrigée par 507c483 (« Que penses-tu de cette copie ? »). « Copie imaginée » est écarté, car B6 ne l'exige pas.
- **sigma** : confirmé et corrigé. L'unité intermédiaire s'écrit (1,78 × 10⁻³ S = 1,78 mS) ; G₀ et σ₀ deviennent G_0 et σ_0.
- **bouton « Passer à la suite »** : écarté. Le texte de l'étape dit déjà « Filières PC et SM. En SVT, ce n'est pas à ton programme. »
- **italiques** : confirmé et corrigé (x(t), V, t₁).
- **exercice 8** : confirmé et corrigé. Les trois options de Q1 ont trois ouvertures différentes, et Q2 devient une question ouverte (« Qu'est-ce qui rend efficace un choc… »).

**À discuter**
- **horloge, equivalence (bécher rose, texte « bleu »)** : confirmé, non corrigé. Les seules teintes bleues des jetons ont un sens réservé (énergie du condensateur, régime périodique), et la charte interdit d'ajouter une couleur. C'est une décision du propriétaire.
- **trempe** : confirmé et corrigé. Les trois options font 43 à 44 caractères ; même chose à l'exercice 3.
- **exercice 6** : confirmé et corrigé. `$k\,x$` est dans KaTeX.
- **troisième copie au bilan** : écarté. C'est un choix du plan, pas un défaut.

**Vu en plus, non corrigé**
- À l'exercice 8 (mode concentration), deux leurres partagent l'étiquette « température et concentration confondues ».

**Contrôles du correcteur sur c0fae49**
- next build ; pilotes-parcours 35/35 à 1280 et à 390 ; pilotes-fuites 0 ; pilotes-regles vert, avec une cible non atteinte sur bac-2a, texte non touché ; pilotes-exercices 2 400 tirages sans défaut ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- Les bandes en mouvement de l'encart n(I⁻) et du tableau.
- Les captures à 1280 de `retour-horloge`, `trempe` et `bac-vf`.
- Les corrections d'exercices à l'écran.
- Le thème sombre.
