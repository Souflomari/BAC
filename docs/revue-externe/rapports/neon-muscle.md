# Relecture à l’aveugle — `/pilote/muscle`

- **Commit relu** : `ab39db91` (`origin/claude/vibrant-fermi-v1lxj5`).
- **Périmètre examiné** : `MusclePilote.tsx`, `muscle-outils.js`, `muscle-moteur.js`, `muscle-scenes-{a,b,c}.js`, `muscle-figures.js`, `exercices/muscle.js`, `app/pilote/muscle/{page.tsx,muscle.css}` ; 45 étapes capturées dans le navigateur à 1280×800 (`--mauvaise`, avec bandes de mouvement) et 390×844 (`--sans-bandes`), 7 exercices capturés à 390×844 (2 tirages chacun) et 1280×800 (1 tirage chacun), `pilotes-fuites-ecran --pilote muscle --detail` (0 signalement E1/E2 sur 30 questions) et audit automatisé sur 60 tirages par exercice.

## Bloquants

- `fin` — Dans `finHTML()` (`web/src/components/pilote/muscle-moteur.js` l. 56, 415–433), trois étapes de pari sans propriété `ok` (`BET` : `bande-constante`, `atp-decroche`, `trente-secondes`) sont évaluées par `ctx.juste(k)` ; or `noyau.js` l. 143 calcule `!!st.pari.opts[S.first[cle]].ok`, qui renvoie systématiquement `false` dès que l’élève a répondu, quelle que soit l’option choisie. Dans « Voir le détail », ces 3 pièges sur 7 s’affichent donc toujours en `✗` (`ko`) et entrent toujours dans « Par où commencer les exercices », même quand la phrase juste au-dessus confirme que l’élève a bien prédit (« tu avais vu que la bande sombre garde sa longueur ; tu avais vu que l’ATP décroche la tête », captures `1280/45-fin-entree.png` et `390/45-fin-entree.png`).
  **Correction** : Évaluer ces trois paris via `ctx.rep(k)` comparé à l’indice attendu, ou relier ces trois entrées de `P` à des étapes notées (`rappel`/`glisser`, `rearmer`/`sans-hydrolyse`, `type-effort`).

- `exercice 3` — Sur 100 % des tirages de `conditions-contraction` (`web/src/components/pilote/exercices/muscle.js` l. 110–124), le même milieu `K = autres[0]` est utilisé à la fois dans le leurre « explication » de la question a (`car ${MIL[autres[0]].why}`) et dans la question b affichée juste dessous (`Que déduit-on de la comparaison de « ATP et Ca²⁺ » et de « ${MIL[K].nom} » ?`). Sur `exos-390/ex03-t1-enonce.png`, l’option 3 de a écrit « ATP, Ca²⁺ et poison de l’hydrolyse : pas de contraction, car sans hydrolyse la tête ne se réarme pas » juste au-dessus de b qui demande ce qu’on déduit de la comparaison avec ce même milieu (de même avec `sans Ca²⁺` ou `sans ATP`).
  **Correction** : Utiliser `autres[1]` dans le leurre explicatif de la question a afin qu’il ne porte jamais sur le milieu `K` interrogé à la question b.

- `exercice 4` — Deux défauts bloquants dans `cycle-mecanisme` (`web/src/components/pilote/exercices/muscle.js` l. 159–203 ; capture `exos-390/ex04-t1-enonce.png`). (1) Les 3 formes tirées parmi 5 (`ordre`, `appariement`, `legende`, `definir`, `vf`) s’affichent ensemble sans filtre d’exclusion croisée : `appariement` donne mot pour mot les couples exacts (`le Ca²⁺` / `se fixe sur la troponine`, `la fixation d’un ATP` / `décroche la tête de l’actine`, `le pivot de la tête` / `tire l’actine vers le centre`) sur la même page que `vf` qui interroge exactement ces affirmations, ou que `ordre` qui impose la suite `fixation d’un ATP → hydrolyse de l’ATP`. (2) La forme `vf` ne propose que 2 options (`vrai` / `faux`, confirmé sur `ex04-t1-enonce.png` et sur 60 tirages), soit 50 % de réussite au hasard.
  **Correction** : Exclure de `vf` tout thème déjà couvert par `appariement` ou `ordre` dans le même tirage, et remplacer le QCM binaire `vrai`/`faux` par une question à trois options homogènes.

- `exercice 5` — Deux fuites dans `voies-atp` (`web/src/components/pilote/exercices/muscle.js` l. 212–240 ; `web/src/components/pilote/muscle-figures.js` l. 74–85 ; capture `exos-390/ex05-t2-enonce.png`). (1) En variante `bilan`, lorsque `cache === "atp"` (1/4 des tirages de `bilan`), `svgBilan("atp")` affiche `2 ATP` et `38 ATP` sur les flèches menant à la case `?` et l’énoncé précise `(2 ATP et 38 ATP par glucose)`, ce qui donne la réponse « l’ATP » ; de plus, les deux leurres sont codés en dur (`la phosphocréatine` et `la respiration externe`) quel que soit le repère caché (hors catégorie quand `cache === "contr"`) et le retour affirme que « la phosphocréatine » n’est pas sur le schéma alors qu’elle figure bien dans `schema-bilan` de la leçon. (2) Les 2 variantes tirées ensemble ne filtrent pas les fuites croisées : sur `exos-390/ex05-t2-enonce.png`, `effort` écrit « Les trois voies refont l’ATP ensemble » juste au-dessus de la question b (`sprint`) demandant si l’ATP « est refait à mesure » ou « n’est pas refait pendant l’effort ».
  **Correction** : Masquer `2 ATP` / `38 ATP` quand `cache === "atp"`, adapter les leurres à la catégorie du repère caché (sans qualifier la phosphocréatine d’élément « hors schéma »), et empêcher la combinaison simultanée de `effort` et `sprint`.

- `exercice 6` — Sur 100 % des tirages de `phenomenes` (`web/src/components/pilote/exercices/muscle.js` l. 259–269 ; captures `exos-390/ex06-t1-enonce.png` et `ex06-t2-enonce.png`), la question suivante dévoile la réponse de la question a, affichée simultanément. Quand `L` porte sur le glucose ou le O₂ (2/3 des tirages), la question b demande « Pourquoi le muscle consomme-t-il **plus** de glucose/dioxygène au travail ? » juste sous a (« que dire de la ligne … au travail, par rapport au repos ? ») ; quand `L` porte sur la chaleur (1/3 des tirages), la question suivante demande « D’où vient la chaleur dégagée par le muscle qui travaille ? », écartant le leurre « le muscle se refroidit ».
  **Correction** : Reformuler les questions b et c en termes neutres (sans présupposer l’augmentation ni le dégagement) ou réunir lecture du tableau et interprétation dans une même question.

- `exercice 7` — Trois fuites structurelles sur 100 % des tirages de `fibres-types` (`web/src/components/pilote/exercices/muscle.js` l. 286–293 ; captures `exos-390/ex07-t1-enonce.png` et `ex07-t2-enonce.png`). (1) À la question c, les trois options répètent toutes `les fibres de type ${maj} dominent`, ce qui indique directement si la réponse numérique de la question a est `< 50 %` ou `> 50 %` (et 2 options sur 3 donnent le bon sport). (2) À la question b, 2 options sur 3 portent la mauvaise voie (`la respiration…` quand `maj === "II"`), rendant la bonne option isolée. (3) À la question d, 2 options sur 3 annoncent le bon sens d’évolution (`elle a diminué` sur `ex07-t1` et `ex07-t2`, ou `elle a augmenté` si `plusI`), révélant la tendance sans comparer les deux coupes.
  **Correction** : Équilibrer les options des questions b, c et d pour qu’aucun recoupement ni asymétrie 2 contre 1 ne dévoile le type majoritaire, la voie dominante ou le sens de variation.

## À corriger

- `tetanos` — Le sous-titre de la scène affiche « même intensité de stimulation » avant la réponse (`web/src/components/pilote/muscle-moteur.js` l. 99, 105 ; capture `1280/06-tetanos-avant.png`), ce qui élimine d’emblée le leurre « les stimulations de (b) sont plus faibles que celles de (c) » (fuite E3).
  **Correction** : Retirer « même intensité de stimulation » du sous-titre avant la réponse (ou ne l’afficher qu’après révélation) pour que l’élève compare lui-même la hauteur des traits de stimulation.

- `recuperation` — Avant la réponse à « À quoi sert ce O₂ ? », l’ordonnée du graphique vide porte déjà la légende « phosphocréatine, en % de la valeur de repos » (`web/src/components/pilote/muscle-scenes-c.js` l. 60 ; capture `1280/33-recuperation-avant.png`), orientant directement vers « à reconstituer les réserves du muscle » contre « refroidir » et « faire contracter ».
  **Correction** : N’afficher « phosphocréatine, en % de la valeur de repos » sur l’axe vertical qu’au moment de la révélation (`r1 > 0`).

- `legendes` — Les repères 2 (`bande claire`), 3 (`bande sombre`) et 4 (`zone H`) pointent par un trait pointillé ponctuel au lieu d’une accolade (`web/src/components/pilote/muscle-scenes-b.js` l. 160 ; captures `1280/09-legendes-entree.png` et `09-legendes-fin.png`) : le repère 2 aboutit sur le filament d’actine supérieur exactement comme le repère 5 (`filament d’actine`) sur le filament inférieur, et le repère 3 aboutit aussi sur le filament d’actine supérieur dans la zone de chevauchement, rendant les bandes indiscernables des filaments.
  **Correction** : Relier les repères 2, 3 et 4 à des accolades embrassant toute la largeur des bandes I, A et H, et réserver les traits ponctuels à la strie Z et aux deux filaments.

- `mesure-h` — La scène masque la valeur de `ΔL` (`dv: 0`, `mes: 0`, `web/src/components/pilote/muscle-moteur.js` l. 143–149 ; `muscle-scenes-b.js` l. 148–150 ; capture `1280/12-mesure-h-avant.png`), si bien que `ΔL = 4` n’apparaît nulle part avant la réponse (la règle sous le sarcomère contracté ne gradue que `0` à `32`) alors que les trois options demandent une valeur numérique (`2`, `4` ou `8 graduations`) et que seul un leurre cite « 4 » ; de plus, l’étiquette rouge `ΔL` flotte au centre sous la zone H, loin des deux petits segments rouges placés aux extrémités Z.
  **Correction** : Afficher `ΔL = 4` dès l’état initial (`dv: 1`) ou exprimer les options en multiples de `ΔL`, et relier visuellement l’étiquette `ΔL` aux deux retraits des stries Z.

- `schema-bilan` — Dans `muscle-scenes-c.js` l. 183 et 191–192 (captures `1280/34-schema-bilan-entree.png` et `390/34-schema-bilan-entree.png`), l’étiquette `O₂` est placée en `x = 190, y = 548`, soit 110 px à gauche de sa flèche verticale `M300 522L300 500` ; de plus, la pastille numérotée `3` recouvre la pointe de la flèche venant de la boîte `1` (`M226 329L300 450`) et la flèche `O₂` arrive sur le bord gauche de la boîte `3` plutôt qu’en son centre (`x = 415`).
  **Correction** : Centrer la flèche `O₂` et son libellé sous la boîte `3` (`x = 415`, `text-anchor="middle"`), et décaler la pastille `3` ou le point d’arrivée de la flèche depuis `1`.

- `atp-decroche` — Deux défauts graphiques dans la scène `cycle` (`web/src/components/pilote/muscle-scenes-b.js` l. 181, 225, 251 ; captures `1280/14-calcium-avant.png`, `17-atp-decroche-avant.png`, `18-rearmer-revelation-bande.png`, `20-sans-hydrolyse-avant.png`). (1) Quand `ca = 1` et `lab = 1` (`atp-decroche` et `rearmer`), la tropomyosine est remontée en `Y_CH + 2`, mais le trait de légende « tropomyosine » (`l. 251`) pointe toujours en `Y_CH + 24`, directement sur un site de fixation de l’actine désormais découvert. (2) Le `clipPath` (`x: 40, width: 960`, `l. 181`) coupe la chaîne d’actine au bord droit du `viewBox` (`x = 1000`), tranchant une molécule d’actine et, à `k = 2`, la pastille rouge `Ca²⁺` de droite.
  **Correction** : Pointer le trait « tropomyosine » vers `yt` (la position courante du brin) et ajuster la longueur de la chaîne ou le `clipPath` avec une marge droite pour ne couper ni bille ni `Ca²⁺`.

- `trente-secondes` — À 390 px (`web/src/components/pilote/muscle-scenes-c.js` l. 94, 102–109 ; capture `390/31-trente-secondes-apres.png`), la verticale du repère « environ 75 s » (`g75`) traverse directement le libellé `1 min` sur l’axe logarithmique (`60 s` et `75 s` n’étant séparés que d’environ 20 px SVG).
  **Correction** : Décaler légèrement `1 min` à gauche ou raccorder le repère `75 s` par un petit décroché oblique au-dessus de l’axe.

- `fibres-tableau` — Le sigle `LDH` apparaît dans le tableau comme donnée déterminante de la question (`web/src/components/pilote/muscle-moteur.js` l. 311–317 ; `muscle-outils.js` l. 149 ; capture `1280/36-fibres-tableau-avant.png`) sans jamais avoir été défini ni cité auparavant dans la leçon ; sa signification n’est révélée qu’en `apres` et dans les retours d’erreur.
  **Correction** : Préciser dès l’affichage du tableau (en note ou fiche mot) que la LDH est une enzyme transformant le pyruvate en lactate, comme dans les sujets du bac.

- `bac-q1` — L’étape ne contient aucune phrase de question avant `Réponds` (`web/src/components/pilote/muscle-moteur.js` l. 334–343 ; capture `1280/39-bac-q1-avant.png`) : après « Voici les deux premières lignes de la copie. » et les deux cartes `deriv`, trois groupes nominaux (« le raccourcissement de… ») apparaissent sans consigne explicite.
  **Correction** : Ajouter la phrase `{ t: "Quelle est la troisième modification ?", fort: true }` avant le bloc de choix.

- `fin` — Deux titres d’exercices cités dans `finHTML()` (`web/src/components/pilote/muscle-moteur.js` l. 418, 420) ne correspondent pas aux titres effectifs de `web/src/components/pilote/exercices/muscle.js` : « Le cycle de la tête de myosine » (titre réel : « Le mécanisme de la contraction », l. 131) et « Chaleur et consommation » (titre réel : « Chaleur et consommation d’un muscle », l. 255).
  **Correction** : Mettre à jour les deux libellés dans `P` (`muscle-moteur.js` l. 418 et 420) pour qu’ils correspondent exactement aux titres des exercices 4 et 6.

- `page` — Le panneau « Mode d’emploi » (`web/src/components/pilote/MusclePilote.tsx` l. 27–39), consultable dès la première étape, annonce directement plusieurs réponses de la leçon : « Après la mort, les muscles se raidissent » (`rigidite`), « Un sarcomère qui glisse » (`glisser`), « Le Ca²⁺ découvre, l’ATP décroche, l’hydrolyse réarme » (`calcium`, `atp-decroche`, `rearmer`) et « La phosphocréatine, la fermentation et la respiration travaillent ensemble » (`trente-secondes`).
  **Correction** : Reformuler ces quatre entrées de `pourquoi` en questions ou en thèmes neutres sans livrer les conclusions.

- `exercice 2` — Dans `sarcomere-mesure` (`web/src/components/pilote/exercices/muscle.js` l. 82–88 ; captures `exos-390/ex02-t1-enonce.png` et `ex02-t2-enonce.png`), l’énoncé donne une unique mesure pour la bande sombre (« La bande sombre mesure 7,2 cm. Le sarcomère relâché mesure 10,8 cm, le sarcomère contracté 10,2 cm. ») et la question a demande « la longueur réelle de la bande sombre » sans préciser l’état, suggérant son invariance juste avant la question b (« Quelle bande garde sa longueur entre les deux états ? »).
  **Correction** : Préciser sur quel état est mesurée la bande sombre dans l’énoncé et à la question a (par exemple « sur le sarcomère relâché »), sans présupposer son invariance avant la question b.

- `exercice 4` — Deux défauts secondaires dans `cycle-mecanisme` (`web/src/components/pilote/exercices/muscle.js` l. 176–180 ; `muscle-figures.js` l. 69 ; captures `exos-390/ex04-t2-enonce.png` et `ex04-t2-correction.png`). (1) Dans `appariement`, `corr.unshift(...)` insère le rappel des deux listes en tête de la correction, avant la réponse de la question a (`Repère 1`), séparant les listes de leurs `Couples` ; par ailleurs, le couple `(2, a)` est identique dans les trois options, si bien que l’item 2 n’est pas testé. (2) Dans `svgMyofil`, le repère `mol` (`une molécule de myosine`) pointe sur le cou de la tête centrale, visuellement ambigu avec `tete` (`une tête de myosine`).
  **Correction** : Remplacer `corr.unshift` par `corr.push` au bon rang, varier l’élément 2 dans au moins un distracteur, et faire pointer `mol` sur la barre du filament épais ou sur une molécule entière.

- `exercice 5` — Trois défauts d’affichage et de métadonnées dans `voies-atp` (`web/src/components/pilote/exercices/muscle.js` l. 209 ; `muscle-figures.js` l. 77, 83, 111 ; capture `exos-390/ex05-t1-enonce.png`). (1) `capacites` place `"1.2.5"` en premier, si bien que l’en-tête « Au programme » affiche « Déterminer les phénomènes thermiques et chimiques accompagnant la contraction musculaire » alors que l’exercice porte sur la régénération de l’ATP (`1.2.7`, `1.2.8`, `1.3.1`). (2) Dans `svgReserves("sprint")`, la courbe rouge coupe directement en travers du texte « phosphocréatine » (`ex05-t1-enonce.png`). (3) Dans `svgBilan`, `fl()` ne trace qu’une demi-pointe de flèche et `O₂` n’est relié par aucune flèche à `respiration cellulaire`.
  **Correction** : Retirer `"1.2.5"` de `ex5.capacites`, décaler l’étiquette « phosphocréatine » au-dessus de sa droite (`Y(76)`), et compléter les pointes de flèches ainsi que la flèche de `O₂` dans `svgBilan`.

## À discuter

- `phosphocreatine` — L’étape précédente (`lundsgaard`, `web/src/components/pilote/muscle-moteur.js` l. 257) se termine sur « L’énergie venait de liaisons phosphate. Quelle molécule ? », alors que seule la bonne option de `phosphocreatine` (l. 266) contient le mot « phosphate » ; par ailleurs, le retour d’erreur du leurre 3 (l. 268) mentionne la « myoglobine » alors que cette protéine n’est introduite que six étapes plus loin (`rouge-pale`, étape 35).
  **Correction** : Mentionner « phosphate » dans un second choix ou alléger la phrase finale de `lundsgaard`, et supprimer la référence anticipée à la myoglobine dans le retour du leurre 3.

- `myofilaments` — Dans la scène `cycle` (`web/src/components/pilote/muscle-scenes-b.js` l. 262 ; capture `1280/15-myofilaments-entree.png`), le repère `4` (`molécule de myosine`) pointe sur la tige verticale juste sous le repère `5` (`tête de myosine`) plutôt que sur le corps du filament épais, ce qui peut prêter à confusion entre `4` et `5`.
  **Correction** : Faire pointer le repère `4` vers la barre du filament épais (ou englober queue + tête) pour mieux le distinguer de la tête seule.

- `rappel-e1` — À la révélation (`ng: 1`, `web/src/components/pilote/muscle-moteur.js` l. 270–272 ; `muscle-scenes-c.js` l. 185–186, 208–209 ; capture `1280/30-rappel-e1-apres.png`), `2 ATP` et `38 ATP` apparaissent sans flèche sortante à droite des boîtes `fermentation lactique` et `respiration cellulaire` (`vis: 3` masquant les flèches vers `ATP`), ce qui laisse les deux valeurs flotter dans le vide.
  **Correction** : Ajouter une courte flèche sortante vers `2 ATP` et `38 ATP` à la révélation (ou afficher la boîte `ATP` et ses flèches à l’étape `rappel-e1`).

- `bac-p1` — Dans les trois propositions d’appariement (`web/src/components/pilote/muscle-moteur.js` l. 377–379 ; capture `1280/44-bac-p1-avant.png`), le couple `(4, a)` est identique partout et la seule connaissance de l’élément `2. ATP` (`b`, `d` ou `c`) suffit à départager les trois options.
  **Correction** : Varier également `(4, a)` dans un distracteur et construire deux options partageant la même affectation pour `2. ATP` afin que l’élève vérifie plusieurs couples.

- `fibre` — Dans le cadre 2 (`faisceau de fibres`, `web/src/components/pilote/muscle-scenes-a.js` l. 138–139 ; captures `1280/07-fibre-avant.png` et `07-fibre-apres.png`), les rangées de cercles (`y = 32, 52, 72, 92`, `r = 8`) sont centrées en `y = 62` au lieu de `y = 60` (centre de l’ellipse `cy = 60, ry = 40`), de sorte que les deux cercles du bas dépassent le contour extérieur (`y_max = 100 > 98,8`).
  **Correction** : Centrer les quatre rangées en `y = 60` (`30, 50, 70, 90`, ou réduire légèrement `r` à `7,5`) pour que toutes les fibres tiennent nettement à l’intérieur de la gaine.

## Décompte

- **Bloquants** : 6
- **À corriger** : 14
- **À discuter** : 5
- **Total** : 25

## Non vérifié

- Non lancés sous Windows natif (scripts POSIX ou arrêt par groupe de processus) : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/liens-fichiers.mjs`.
- Mode sombre non capturé (captures navigateur réalisées en thème clair à 1280×800 et 390×844).
- Audio / synthèse vocale (« Voix ») non testé.
