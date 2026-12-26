# Relecture : `genetique-humaine`

- Commit relu : `ab39db91` (`origin/claude/vibrant-fermi-v1lxj5`)
- Relecture à l’aveugle : aucun rapport de `docs/revue-externe/rapports/` propre à `genetique-humaine`, aucun rapport `neon-*`, rien dans `docs/revue-externe/etalon/` et aucune branche `antigravity/correction-*` n’ont été ouverts.
- Captures : 1280×800 (`--mauvaise`, avec bandes de mouvement) et 390×844 (`--sans-bandes`), thème clair, sous `npx next dev`.
- Contrôles exécutés : `pilotes-fuites-ecran.mjs --pilote genetique-humaine --detail` (`0 signalement(s) (plafond 0) · 34 question(s) lue(s) sur 41 étapes`), `pilotes-captures.mjs` (41/41 étapes, 0 blocage, 0 erreur de page à 1280 px et à 390 px), contrôle de style (0 hit), vérification des deux arbres (2022 Document 4, 2024 Document 5), des corrigés et des QCM/VF 2020 R et 2024 R dans `docs/sujets/svt/expression-information-genetique.md` et `meiose-fecondation-brassages.md`, test aléatoire des 6 gabarits d’exercices (`exercices/genetique-humaine.js`, 200 tirages par gabarit, 0 plantage) et contrôle des longueurs rendues des options.

## Bloquant

- `fin` (`web/src/components/pilote/genetique-humaine-outils.js` l. 434 ; `genetique-humaine-scenes-c.js` l. 199–206 ; capture `390/41-fin-entree.png`) : à 390×844, le sous-titre de la ligne 1 de la scène `end` déborde et est tronqué à droite (`« Dominance d’abord, chromosome ensuite : jamais un seul test pour d »`). Correction : raccourcir cette ligne ou la découper sur deux lignes dans la scène `end` sur petit écran.

## À corriger

- `caryotype-lire`, `turner`, `exercice 5`, `exercice 6` (`web/src/components/pilote/genetique-humaine-outils.js` l. 390–391 et 425 ; captures `1280/24-caryotype-lire-avant.png`, `1280/29-turner-apres.png`) : le commentaire l. 390 précise que « `2n = N` n’est écrit que pour un nombre normal », mais la condition `t21 ? ... : "2n = ..."` omet les anomalies gonosomiques : `caryo("XXY")`, `caryo("X")` et `oeufX` écrivent donc `2n = 47` et `2n = 45` (nombre impair pour `2n`). Correction : tester `total !== 46` (ou écrire le nombre de chromosomes seul / `2n + 1 = 47`, `2n − 1 = 45`, comme prévu pour la trisomie 21).
- `bac-doc`, `bac-2`, `bac-2-x`, `bac-2-suite`, `bac-p1-qcm` (`web/src/components/pilote/genetique-humaine-moteur.js` l. 343, 361, 369, 377 et 385 ; captures `1280/34`, `36`, `38`, `39`) : ces cinq étapes répètent mot pour mot la question en gras dans le label au-dessus des options (par exemple « La ligne de la dominance ? » / « Ligne de la dominance ? », « Copier le couple (2, …) : ton couple ? » / « Ton couple ? »). Correction : utiliser le label neutre « Réponds » pour éviter la redondance.
- `exercice 1` (`mode-arbre`, `web/src/components/pilote/exercices/genetique-humaine.js` l. 45 et 53) : en `mode === "AD"`, seule la bonne réponse reprend le mot-indice « homozygote » de l’énoncé (l. 53) ; en `mode === "XR"`, seule la bonne réponse reprend « ne porte pas l’allèle » (l. 45). Correction : reprendre ou omettre ces données de façon symétrique dans les trois options.
- `echiquier-x` (`web/src/components/pilote/genetique-humaine-scenes-b.js` l. 176–177 ; capture `390/15-echiquier-x-fin.png`) : à 390×844, le titre du croisement (`♀ Xᴴ Xʰ × ♂ Xᴴ Y`, à `haut - 52`) frôle l’en-tête de colonne (`½ Xᴴ`, à `haut - 14`) après grossissement mobile des polices. Correction : augmenter l’espacement vertical entre `o.sub` et `o.colH` sur écran étroit.
- `exercice 2` (`genotypes-arbre`, `web/src/components/pilote/exercices/genetique-humaine.js` l. 146 et 167) : en `mode === "XR"`, l’énoncé précise « `${pere}` ne porte pas l’allèle de la maladie », mais `sels` peut tirer `A.ev.pere` lui-même, ce qui rend son génotype immédiat. Correction : exclure `A.ev.pere` de `sels` en `mode === "XR"` lorsque son statut allélique est donné dans l’énoncé.
- `bac-2`, `bac-2-x`, `bac-2-suite` (`web/src/components/pilote/genetique-humaine-outils.js` l. 147 ; captures `1280/36-bac-2-avant.png`, `38-bac-2-suite-avant.png`) : sur l’arbre du sujet 2022, `II₂` (épouse de `II₁`, extérieure à la fratrie `I₁ × I₂`) est dessinée entre `II₁` et `II₃`, tout près sous le trait horizontal de fratrie, ce qui risque une lecture ambiguë malgré l’absence de trait vertical. Correction : placer `II₂` à gauche de `II₁` pour dégager la barre de fratrie.

## À discuter

- `caryotype-lire` (`web/src/components/pilote/genetique-humaine-scenes-b.js` l. 113–117 ; capture `1280/24-caryotype-lire-avant.png`) : les lettres `X X Y` figurent sous le groupe des gonosomes avant réponse (choix volontaire commenté l. 16 car un sujet les donne), ce qui limite l’effort de reconnaissance visuelle à l’identification du total 47 et du sexe. Correction : confirmer si ce choix explicite convient ou masquer les lettres sur la variante de lecture.
- `bac-doc` (`web/src/components/pilote/genetique-humaine-moteur.js` l. 342 ; capture `1280/34-bac-doc-avant.png`) : la citation « A partir du le document 5 … (1,25pts) » (sic) est fidèle à l’original imprimé, mais l’abréviation « (sic) » seule reste peu explicite pour un élève. Correction : écrire « (formulation du sujet) » ou une courte note de bas de bloc.
- `fin` (`web/src/components/pilote/genetique-humaine-moteur.js` l. 445 ; capture `390/41-fin-entree.png`) : la formule « `« Vérifie » réussies du premier coup` » utilise le féminin pluriel sans nom explicite. Correction : écrire « Questions « Vérifie » réussies du premier coup : ... ».
- `nd-schema` (`web/src/components/pilote/genetique-humaine-moteur.js` l. 488–495 ; capture `1280/28-nd-schema-fin.png`) : après une mauvaise étiquette, la surbrillance rose du gamète reste affichée pendant 900 ms même si la bonne étiquette est posée entre-temps. Correction : annuler le minuteur et remettre `sc.p.flash = -1` dès qu’une bonne réponse est choisie.

## Décompte

- Bloquant : 1
- À corriger : 6
- À discuter : 4
- Total : 11

## Ce que je n’ai pas vérifié

- Non lancés sous Windows : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs` et `web/scripts/pilotes-exercices.mjs`.
- Non exécutés pendant le lot : `npx next build`, `npx tsc --noEmit`, `token-gate.mjs`, `contrast-gate.mjs`, `syntaxe-vieux-moteurs.mjs`, `liens-fichiers.mjs`, thème sombre, et captures de la page `/exercices` (les 6 gabarits ont été testés en script Node sur 200 tirages chacun).
- Les bandes `25-nd-1-revelation-bande.png` et `27-nd-2-revelation-bande.png` couvrent les 1,5 premières secondes d’animations longues (6 s et 4,5 s) ; les états finaux ont été vérifiés sur `25-nd-1-apres.png` et `27-nd-2-apres.png`.
- Sur les 1280 px, `41-fin-entree.png` affiche « 0 sur 5 » à cause de `--mauvaise` ; à 390 px (sans `--mauvaise`), `41-fin-entree.png` affiche bien « 5 sur 5 ».
- Les décalages d’en-tête collant visibles sur les captures `fullPage: true` à 390×844 relèvent de l’artefact Chromium sur `position: sticky`, non d’un défaut propre à `genetique-humaine`.
