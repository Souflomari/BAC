# Relecture à l’aveugle : `immunite-soi`

- **Commit relu** : `d3d7f35` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Routes** : `/pilote/immunite-soi` et `/pilote/immunite-soi/exercices`
- **Conditions** : relecture à l’aveugle (aucun rapport existant ouvert) ; lecture complète de `immunite-soi-moteur.js`, `immunite-soi-outils.js`, `immunite-soi-scenes-{a,b,c}.js`, `immunite-soi-autrement.js`, `exercices/immunite-soi.js` et du plan `docs/refonte/specs/immunite-soi.md` ; vérification indépendante des calculs (`SORTIE` : sommes 100/100/100 ; `THC` : tumeur 73,2/190 = 0,385 soit −61,5 %, rate 21,1/37,3 = 0,566 soit −43,4 % ; `FAMILLE` `ab × cd` pour `ac` : 1/4 = 25 % ; `ex4` `ab × ac` pour `bc` : 0/1/1/2 blocs communs).
- **Contrôles automatiques** : `pilotes-fuites-ecran.mjs` : 0 signalement E1/E2 sur 17 questions / 39 étapes ; `pilotes-fuites.mjs` : 0 signalement ; `pilotes-exercices-ruses.mjs` (300 tirages) : 0 signalement R2 à R5 (2 infos R1 sur `inn-signes`) ; `pilotes-exercices.mjs` : 8 exercices, 2 400 tirages vérifiés lors du passage global initial (plus 30 tirages/gabarit contrôlés pour doublons, `undefined`/`NaN`, clés et étiquettes `erreur` : 0 anomalie) ; `pilotes-mouvement.mjs` : 1 avertissement d’hydratation au chargement sous `next dev` (non présent sur un chargement normal) ; captures navigateur 1280×800 avec bandes d’animation et `--mauvaise` (39/39 étapes, 174 images), 390×844 (39/39 étapes, 104 images), exercices 390×844 (16 tirages, 0 défaut mesuré) et 1280×800 (8 tirages, 0 défaut mesuré).

## Bloquant

Aucun. Aucune erreur scientifique ni mauvaise réponse donnée pour juste n’a été relevée dans les 39 étapes ni dans les 8 gabarits d’exercices (la conformité des extraits du bac aux PDF officiels est traitée en partie 2).

## À corriger

- `bloque-pari` : dans la scène `carte`, jeu `souris` ([`immunite-soi-scenes-c.js`](../../../web/src/components/pilote/immunite-soi-scenes-c.js#L49) ; captures `1280/30-bloque-pari-apres.png` et `390/30-bloque-pari-apres.png`), les 5 bactéries sous « sans le produit » sont tracées avec `x = 285` (centre réel ≈ 278 px) alors que la souris, le libellé et le `?` sont centrés à `x = 250`, ce qui décale nettement le groupe vers la droite. Passer `x = 250` (ou centrer `barres()` autour de `x` selon le nombre de colonnes effectivement remplies).
- `exercice 2` (`soi-membrane`) : dans `err(t)` ([`exercices/immunite-soi.js`](../../../web/src/components/pilote/exercices/immunite-soi.js#L83)), quand la cellule tirée est `k = 3` (« une cellule de peau greffée, venue d’un inconnu »), choisir le leurre « Du soi » attribue l’étiquette `X.hs` (« une idée sans rapport avec la question ») alors que l’erreur porte sur le CMH étranger ignoré ; de même, choisir « Du soi modifié » pour une cellule saine (`k = 0` ou `k = 4`) attribue `X.support` (« le support et le peptide confondus ») alors que la rétroaction indique seulement qu’aucun peptide étranger n’est présent. Aligner les étiquettes `err(t)` sur le piège réel de chaque cas (ex. `X.support` ou étiquette dédiée pour `k = 3` / « Du soi »).

## À discuter

- `bac-redige` : l’encadré dépliable de l’énoncé 2025 N est ouvert par défaut (`enonce("listeria", true)`, [`immunite-soi-moteur.js`](../../../web/src/components/pilote/immunite-soi-moteur.js#L307) ; captures `1280/37-bac-redige-entree.png` et `390/37-bac-redige-entree.png`), ce qui pousse le bouton « J’ai écrit ma réponse » hors du premier écran sans défilement. Garder l’énoncé ouvert est pratique pour lire la question ; une légère réduction des marges ou un rappel synthétique au-dessus de la liste permettrait de voir l’action plus vite.
- `phago-ordre`, `schema` : la capture automatique `-fin.png` à 390 px (`390/25-phago-ordre-fin.png`, `390/32-schema-fin.png`) saisit le dernier élément de la scène encore en cours d’apparition (fondu de 700 ms alors que « Suivant → » est déjà actif). Le comportement est fonctionnel ; raccourcir légèrement le fondu éviterait un décalage perçu entre la liste et l’image.

## Décompte

- **Bloquant** : 0
- **À corriger** : 2
- **À discuter** : 2
- **Total** : 4 constats

## Ce que je n’ai pas vérifié

- La conformité mot pour mot, les courbes lues (`LISTERIA` 2025 N, `GRIPPE` 2016 N), le tableau `THC` (2024 R), les items de Partie I et les corrigés officiels seront vérifiés contre les PDF officiels dans la seconde partie.
- Le thème sombre n’a pas été capturé.
- `scripts/verif-commit.sh` dépasse le plafond de 10 min de l’environnement sur `pilotes-exercices.mjs` (parcours des 81 leçons) ; les autres contrôles rapides (`liens-fichiers`, `pilotes-fuites`, `pilotes-exercices-ruses`, `pilotes-paris`, `plafonds-cliquet`) ont été vérifiés à la place.
- `pilotes-regles.mjs --porte`, `pilotes-parcours.mjs --porte` et `typo-francaise.mjs` n’ont pas été lancés sur cette route.
- L’avertissement d’hydratation signalé par `pilotes-mouvement.mjs` sous `next dev` n’a pas été retesté sur un build de production (`next build && next start`).
