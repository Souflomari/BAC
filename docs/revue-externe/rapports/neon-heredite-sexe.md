# Relecture à l’aveugle : `heredite-sexe`

- **Commit relu** : `d3d7f35` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Routes** : `/pilote/heredite-sexe` et `/pilote/heredite-sexe/exercices`
- **Conditions** : relecture à l’aveugle (aucun rapport existant ouvert) ; lecture complète de `heredite-sexe-moteur.js`, `heredite-sexe-outils.js`, `heredite-sexe-scenes-{a,b,c}.js`, `heredite-sexe-autrement.js`, `exercices/heredite-sexe.js`, `HerediteSexePilote.tsx` et du plan `docs/refonte/specs/codominance-letal-sexe.md` ; vérification indépendante des calculs (Morgan F₂ : 2 459 + 1 011 + 782 + 0 = 4 252, mâles 1 793 dont 43,61 % aux yeux blancs ; croisement en retour : 129 + 132 = 261 rouges, 88 + 86 = 174 blancs ; `q2` A : 228/72 = 3,17, χ² vs 3:1 = 0,16 vs 2:1 = 11,76 ; C : 202/98 = 2,06, χ² vs 2:1 = 0,06 vs 3:1 = 9,40 ; B : 76/149/75 ; `CR.sma` : 8 cases à 1/8).
- **Contrôles automatiques** : `pilotes-fuites-ecran.mjs` : 0 signalement E1/E2 sur 25 questions / 32 étapes ; `pilotes-fuites.mjs` : 0 signalement ; `pilotes-exercices-ruses.mjs` (300 tirages) : 0 signalement R2 à R5 ; `pilotes-exercices.mjs` : 7 exercices, 2 100 tirages vérifiés (plus 30 tirages/gabarit contrôlés pour doublons, `undefined`/`NaN`, clés et étiquettes `erreur` : 0 anomalie) ; `pilotes-mouvement.mjs` : 1 avertissement d’hydratation au chargement sous `next dev` (non reproduit au chargement normal dans Chrome) ; captures navigateur 1280×800 avec bandes d’animation et `--mauvaise` (32/32 étapes, 164 images), 390×844 (32/32 étapes, 92 images), exercices 390×844 (14 tirages, 0 défaut mesuré) et 1280×800 (7 tirages, 0 défaut mesuré).

## Bloquant

Aucun. Aucune erreur scientifique ni mauvaise réponse donnée pour juste n’a été relevée dans les 32 étapes ni dans les 7 gabarits d’exercices (les énoncés cités du bac seront confrontés aux scans officiels séparément).

## À corriger

- `bac2-lieu` : dans la scène `bac` (`BAC[1]`, [`heredite-sexe-moteur.js`](../../../web/src/components/pilote/heredite-sexe-moteur.js#L81) ; captures `1280/25-bac2-lieu-avant.png` et `390/25-bac2-lieu-avant.png`), la question recopiée « 2. b. montrez que : le gène responsable de la couleur du corps et le gène responsable de la couleur des yeux sont indépendants. » contredit directement le leurre « Yeux et corps : tous les deux sur l’X » (l. 282), puisque deux gènes portés par le même chromosome X sont liés. Masquer la ligne `2. b.` avant la réponse ou remplacer le leurre par « Yeux et corps : tous les deux sur des autosomes ».
- `bac2-fin` : le code lit `part(CR.sma[7].p)` ([`heredite-sexe-moteur.js`](../../../web/src/components/pilote/heredite-sexe-moteur.js#L293)), or `CR.sma[7]` est la case **mâle** `♂ X^{r} Y ; n//n` et non la case femelle `♀ X^{r} X^{r} ; n//n` (`CR.sma[6]`) ; la valeur affichée (`1/8`) n’est exacte que parce que les huit cases sont équiprobables (`p = 0,125`). Remplacer `CR.sma[7].p` par `CR.sma.find((c) => c.sexe === "F" && c.phe === "[r ; n]").p` (ou `CR.sma[6].p`).
- `femelle-blanche`, `pari-f2-rouan`, `mele-x`, `bac2-fin` : dans la scène `echiquier`, le sous-titre (`y = 112`, [`heredite-sexe-scenes-a.js`](../../../web/src/components/pilote/heredite-sexe-scenes-a.js#L44)) est très proche du libellé « gamètes du mâle ♂ » / « gamètes du taureau ♂ » (`y = 150`, l. 125), et sur téléphone 390 px le titre « Échiquier de croisement » (`y = 80`) effleure la barre de progression (captures `1280/08-femelle-blanche-apres.png`, `1280/16-pari-f2-rouan-apres.png`, `390/18-mele-x-avant.png`, `390/27-bac2-fin-avant.png`). Descendre légèrement `iy` et `gamètes du mâle` de 15 à 20 unités (et `this.ti.T` sur téléphone) pour aérer la lecture.

## À discuter

- `exercice 5` (`quel-rapport`) : pour le rapport 1:1 (`CAS.pur`, [`exercices/heredite-sexe.js`](../../../web/src/components/pilote/exercices/heredite-sexe.js#L200)), la seule option proposée est « codominance, un hybride et un parent pur », alors qu’un croisement-test en dominance (`D//d × d//d`) donne aussi deux classes en rapport 1:1 (aucune option ne le propose, donc la réponse reste unique parmi les quatre choix). Préciser dans la correction qu’un croisement-test en dominance produit également un rapport 1:1, ou le distinguer par le nombre d’allèles exprimés.
- `f2-cases` : en fin d’étape, la capture automatique (`1280/06-f2-cases-fin.png`) saisit le quatrième gamète encore en vol (trois cases estompées à `0,15`), preuve que le bouton « Suivant → » s’active avant la fin de l’animation de `1 700 ms` ([`heredite-sexe-moteur.js`](../../../web/src/components/pilote/heredite-sexe-moteur.js#L393), [`heredite-sexe-scenes-b.js`](../../../web/src/components/pilote/heredite-sexe-scenes-b.js#L52)). Rendre « Suivant » actif dès le clic est pratique pour l’élève pressé ; on pourrait simplement ne pas estomper les autres cases à `0,15` (ou accélérer légèrement le vol).

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 2
- **Total** : 5 constats

## Ce que je n’ai pas vérifié

- La conformité mot pour mot, les données et les corrigés officiels des trois extraits du bac (`bac-*`, `bac2-*`, `bac-redige`) seront vérifiés contre les PDF officiels dans la seconde partie.
- Le thème sombre n’a pas été capturé.
- Les contrôles `pilotes-regles.mjs --porte`, `pilotes-parcours.mjs --porte` et `typo-francaise.mjs` n’ont pas été lancés sur cette route (seuls `verif-commit.sh` et les scripts cités ci-dessus ont été exécutés).
- L’avertissement d’hydratation signalé par `pilotes-mouvement.mjs` sous `next dev` n’a pas été retesté sur un build de production (`next build && next start`).
