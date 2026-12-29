# Relecture à l’aveugle : `genie-genetique`

- **Commit relu** : `ab39db91` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Route** : `/pilote/genie-genetique` et `/pilote/genie-genetique/exercices`
- **Conditions** : relecture à l’aveugle (aucun rapport existant de `docs/revue-externe/rapports/`, aucun rapport `neon-*`, aucun fichier de `docs/revue-externe/etalon/` ni aucune branche `antigravity/correction-*` ouvert) ; plan `docs/refonte/specs/genie-genetique.md`, transcription `docs/sujets/svt/meiose-fecondation-brassages.md` (l. 470-485), code (`moteur`, `outils`, `mots`, `scenes-{a,b,c}`, `exercices`), 200 tirages par gabarit d’exercices, `pilotes-fuites-ecran.mjs` (0 signalement E1/E2 sur 27 questions / 36 étapes), captures navigateur 1280×800 avec bandes d’animation et second essai (`--mauvaise`, 36/36 étapes, 190 images) et 390×844 (36/36 étapes, 104 images).

## Bloquant

- `fin` : `finHTML()` interroge `juste(s.k)` et `rep(s.k)` alors que les objets de `STEPS` portent la propriété `cle`, jamais `k` ; le bilan affiche donc systématiquement « « Vérifie » réussies du premier coup : **0 sur 3**. Tes paris : 6 faits. » quel que soit le parcours réel de l’élève (`genie-genetique-moteur.js` l. 455-456 ; capture `1280/36-fin-entree.png`). Remplacer `s.k` par `s.cle` aux deux lignes de `finHTML()`.
- `exercice 5` (`etapes-schema`) : sur le schéma d’*Agrobacterium* quand `k = 4`, la bonne réponse « l’ADN du noyau de la cellule de plante » (38 caractères) est 2,7 fois plus longue que les deux leurres (« l’ADN-T », 7 caractères ; « le plasmide Ti », 14 caractères ; médiane 14, +24 caractères, règle A5), détecté sur 200 tirages (`seed=14`) (`exercices/genie-genetique.js` l. 241, 255). Donner aux trois options une forme et une longueur comparables (par exemple « l’ADN du noyau de la plante », « l’ADN-T venu de la bactérie », « le plasmide Ti de la bactérie »).
- `exercice 7` (`importance`) : dans le scénario Bt, question 2, la bonne réponse « elle vise les ravageurs qui ont le récepteur, sans toucher les autres animaux du tableau » (88 caractères) dépasse de plus de 30 % et de 32 caractères la médiane des leurres (56 et 31 caractères, règle A5), détecté sur 200 tirages (`seed=1`) (`exercices/genie-genetique.js` l. 338-339). Raccourcir la bonne option (ou allonger le leurre court) pour ramener les trois propositions autour de 55 caractères.

## À corriger

- `meme-enzyme` : sur l’anneau agrandi du plasmide bactérien, l’étiquette « gène de résistance à un antibiotique » chevauche le bord gauche de l’arc gris du gène, sur ordinateur comme sur téléphone (`genie-genetique-scenes-a.js` l. 269 ; captures `1280/14-meme-enzyme-avant.png` et `390/14-meme-enzyme-avant.png`). Éloigner le texte de l’arc (ou aligner `text-anchor="end"` à gauche du rayon `R + 20`).
- `trois-insulines`, `cible` : la question tutoie ailleurs dans la leçon (règle B10) mais passe au vouvoiement dans ces deux étapes hors citation d’examen : « En vous basant sur ce tableau, quelle insuline… » et « En vous basant sur ce tableau, expliquez pourquoi… » (`genie-genetique-moteur.js` l. 280, 332). Reformuler en tutoiement (« En te basant sur ce tableau, quelle insuline… » et « explique pourquoi… »).
- `bac-doc`, `bac-enzyme` : le schéma `bac` ne trace aucune coordonnée en paires de bases (`250`, `400`, `600`, `800`, `950`, `500`, `1200`, `1800`, `2400`) pourtant définies dans `CARTE` et présentes dans `svgCarte` de l’exercice 2 ; à 390 px, le mot « écartée » à `y = 366` se retrouve très serré contre « plasmide (mis à plat) » à `y = 392` (`genie-genetique-scenes-c.js` l. 174-176 ; captures `1280/30-bac-doc-avant.png`, `390/31-bac-enzyme-apres.png`). Afficher les bornes et positions des sites comme dans l’exercice 2, et augmenter l’écart vertical entre le fragment et le plasmide.
- `bac-2` : l’option 1 (juste) « Seuls les lots 1 et 2 poussent : ils portent le plasmide, donc la résistance » mélange la comparaison et son explication (qui correspond plutôt à la question suivante), alors que la consigne demande ici « La ligne de la comparaison ? » (`genie-genetique-moteur.js` l. 389-396 ; capture `1280/32-bac-2-avant.png`). Limiter les trois options à la comparaison pure (ou mettre la même structure explicative après les deux points dans le retour `fb`).
- `fin` : en plus du bogue `s.k`, la formule « « Vérifie » réussies du premier coup » accorde le participe au féminin sans nom féminin (`genie-genetique-moteur.js` l. 455 ; capture `1280/36-fin-entree.png`). Écrire « Questions « Vérifie » réussies du premier coup ».
- `exercice 6` (`modification`) : à la question 2 (« ses cellules filles portent-elles le gène ? »), deux options commencent par « non : » et la bonne est la seule à commencer par « oui : », et la question 1 utilise deux leurres qui parlent de remplacement/transformation alors que la bonne option répète mot pour mot la définition du cours (`exercices/genie-genetique.js` l. 280-290). Remplacer l’un des deux « non : » par un cas mixte (ex. « oui, mais dans la moitié des cellules filles seulement ») afin que les options ne trahissent pas la réponse par le mot « oui ».
- `bac-doc`, `bac-2` : à 1280×800, le bas de la 3ᵉ option de `bac-doc` et toute la 3ᵉ option (et une partie de la 2ᵉ) de `bac-2` sont masqués sous la barre de navigation inférieure sans indicateur de défilement (`captures 1280/30-bac-doc-avant.png`, `1280/32-bac-2-avant.png`). Réduire légèrement l’espacement vertical du panneau sur les étapes `bac` afin d’afficher les trois options ensemble.

## À discuter

- `sortir-gene` : sur téléphone 390 px, les points de suspension `…` entre `EcoRI` et `BamHI` touchent presque les cadres noirs des sites (`captures 1280/12-sortir-gene-avant.png`, `390/12-sortir-gene-avant.png`). Élargir légèrement l’espacement ou le cadre autour des `…`.
- `bac-2-prot` : `bac-2` mentionne « lot 1 », « lot 2 », « lot 3 », mais à 390 px la colonne `protéine humaine` du tableau `lots` effleure ses deux bordures (`capture 390/32-bac-2-avant.png`). Donner 15 px de plus à la dernière colonne en les prenant sur `avec/sans antibiotique`.
- `rappel` : deux options commencent par « deux bouts AATT », une seule par « deux bouts droits » (`capture 1280/19-rappel-avant.png`), ce qui laisse légèrement écarter l’option 3 avant réflexion. Vérifier si un troisième leurre « deux bouts TTAA » ou « deux bouts GATC » serait plus crédible.
- `exercice 7` (`importance`) : la question 2 du scénario insuline propose un leurre hors document (« le génie génétique rend l’insuline moins chère ») qui se repère plus vite comme invraisemblable face à la reprise exacte du tableau. Remplacer par une erreur d’interprétation du tableau (par exemple, conclure que l’insuline humaine exige toujours des porcs).
- `fin` : la leçon n’a que quatre lignes de bilan et aucune ne mentionne la modification génétique chez les plantes (`Agrobacterium`, plasmide Ti désarmé, Bt) pourtant développée dans la partie 7 (`genie-genetique-scenes-c.js` l. 210-216). Envisager une cinquième ligne sur le transfert naturel et le plasmide désarmé.

## Décompte

- **Bloquant** : 3
- **À corriger** : 7
- **À discuter** : 5
- **Total** : 15 constats

## Ce que je n’ai pas vérifié

- `pilotes-regles.mjs --porte`, `pilotes-parcours.mjs --porte` et `typo-francaise.mjs` n’ont pas été lancés (poste Windows hors WSL : arrêt par groupe de processus POSIX).
- `pilotes-fuites.mjs` et `pilotes-exercices.mjs` ont échoué sur Windows à cause des chemins absolus (`C:\` sans `file://` et `C:\C:\Dev\BAC`) ; remplacés par `pilotes-fuites-ecran.mjs` (0 signalement) et 200 tirages aléatoires par gabarit (`fuzz-exos.mjs`).
- Le thème sombre n’a pas été capturé.
- La page `/pilote/genie-genetique/exercices` n’a pas été ouverte visuellement dans le navigateur (les 8 gabarits ont été vérifiés dans le code et sur 200 tirages chacun ; `exercices-document-balayage.mjs` reste non exécuté).
- Les faits externes non sourcés dans le dépôt listés dans `docs/refonte/specs/genie-genetique.md` §9 (notamment l’usage des termes exacts des manuels marocains pour « bouts collants » / « ADN-T ») n’ont pas été revérifiés dans un manuel.
