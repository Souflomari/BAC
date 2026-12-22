# Rapport 56 — pilotes-captures sur toutes les leçons, et le solveur indépendant sur dix leçons

Séance fille du 12 au 15 décembre 2026, branche `outillage/captures` (PR brouillon 87 vers
`claude/vibrant-fermi-v1lxj5`). La partie « Bilan » et la suite sont produites par `web/scripts/solveur-api.mjs
--rapport` ; les notes qui suivent sont écrites à la main.

## 1. Ce qui bloquait `pilotes-captures`

Le parcours est dans `web/scripts/lib/pilotes-ecran.mjs` (`parcourir`), partagé avec `pilotes-fuites-ecran`. Les
captures jouent en mouvement réel les étapes qu'elles photographient ; c'est là que tout cassait. Cinq causes, toutes
dans le parcours, aucune dans les leçons :

| Cause | Leçons | Réparation |
|---|---|---|
| Les boutons d'un geste se désactivent pendant qu'il joue (les dés roulent 480 ms) ; « Suivant désactivé, aucun geste actif » était pris pour un blocage définitif | radioactivité (étape 15, `des`) | un blocage seulement après 35 s sans geste possible |
| « Montre-moi », actif mais caché (`display:none`) pendant 20 s, comptait comme geste : le clic attendait 30 s puis levait une exception | méiose, transmission | seuls les boutons visibles comptent |
| Un curseur (`input range`) que le parcours ne savait pas bouger ; en mouvement réduit, `pilotes-parcours` ne passait que parce qu'il attendait l'apparition de « Montre-moi » | dérivation, TVI, équations différentielles, complexes 1 à 3, limites, exponentielle, suites, logarithme | le curseur est poussé comme par un élève : un extrême, l'autre, le milieu (`input` puis `change`) |
| « Avance d'un codon » recliqué toutes les 40 ms interrompait son glissement de 700 ms : le codon n'était jamais compté | expression génétique (`ribo`) | après un clic de geste en mouvement réel, 900 ms d'attente |
| Un budget d'étape de 80 tours de 40 ms (≈ 3 s), puis un clic sur un « Suivant » désactivé | toutes les étapes à geste long | budget en temps (120 s), et une étape inachevée est un blocage dit, pas une exception |

**Un vrai défaut de leçon trouvé en chemin, corrigé** : `logarithme`, étape `e`. « Montre-moi » fait glisser x jusqu'à
e en 1,4 s puis appelle `sync()` ; « Suivant » est actif dès le clic. Si l'élève passait avant la fin, `sync()` écrivait
dans un `#ox` disparu (`TypeError` dans la console). Reproduit sur la seule étape, gardé comme dans dérivation.

**Ce qui passe** (`--sans-bandes`, thème clair) :

- **1280 px : 34 leçons sur 34 parcourues en entier**, aucune erreur de page (28 le 12 décembre sur la base d'alors,
  puis les dix leçons du solveur et les six intégrées depuis, le 15 décembre sur la base actuelle).
- **390 px : 34 leçons sur 34**, le 15 décembre, aucune erreur de page (de 62 s pour complexes 3 à 234 s pour
  l'expression génétique).
- `pilotes-fuites-ecran --porte`, qui partage ce parcours : 34 leçons, toutes exactement à leur plafond, aucun
  blocage, 132 s. Le parcours réparé ne change aucun compte.

Non couvert : les étapes réservées à une filière (par exemple `phase-pari` et `phase-q` d'ondes périodiques, SVT)
ne sont pas montrées dans la filière par défaut, donc jamais capturées ; `phase-q` est partie au solveur sans capture.

## 2. `verif-commit` lance `pilotes-fuites-ecran`

Demandé par la séance principale le 15 décembre : muscle (PR 82) et ondes-periodiques (PR 76) étaient vertes en local et
rouges en CI, parce que ce contrôle du job `rendu` ne tournait pas avant la poussée. Après la batterie, verif-commit
calcule les leçons que la branche touche depuis sa base commune avec la branche visée
(`web/scripts/verif-ecran-lecons.mjs` : aucune ; celles-là ; ou toutes dès qu'un fichier partagé bouge), construit
dans l'arbre de vérification, et lance `pilotes-fuites-ecran --porte` avec les plafonds de la CI (`--pilote` accepte
maintenant une liste). `VERIF_ECRAN=toutes` force les 34 leçons. Mesuré sur 753f5abe : batterie 111 s, puis
`pilotes-fuites-ecran` sur les 34 leçons 305 s build compris, **7 min au total** ; une branche qui ne touche
aucune leçon reste à 2 min.

**Écart restant entre verif-commit et la CI** : le job `source` est rejoué à l'identique (même liste, même ordre ;
`plafonds-cliquet` compare par défaut à la même branche visée). Des jobs `rendu`, `texte` et `telephone`, seul
`pilotes-fuites-ecran` tourne maintenant en local ; restent en CI seulement : `syntaxe-vieux-moteurs`, `dom-truth`,
`source-en-double`, `desaccords-hydratation`, `pilotes-parcours`, `exercices-document-balayage`, `pilotes-regles`,
`marge-etiquettes`, `figure-preview` (clair et sombre), `liens-internes`, `formules-rendues`, `latex-nu`,
`typo-francaise`, `etroit-sweep`, `verdict-qcm`. Les trois candidats suivants, parce qu'ils lisent les leçons pilotes et
réutilisent le même build : `pilotes-parcours --porte`, `pilotes-regles --porte`, `exercices-document-balayage`.

## 3. Le solveur indépendant

Clé `BAC_CLE_API` présente. **Les trois leçons** (radioactivité, méiose, transmission) : leurs 96 questions d'étape
reposées, cette fois toutes avec leur capture (aucune « sans capture »), sans les exercices déjà faits (`--tirages 0`).
**Les sept leçons entrées depuis le 9 décembre et pas encore passées** (dérivation, TVI, équations différentielles,
ondes progressives, ondes périodiques, complexes 3, réciproque) : étapes et exercices, quatre tirages par gabarit
(graines 1 à 4, comme le rapport 34). Une leçon à la fois : le pire cas de tous les lots ensemble (18 $) dépassait le
plafond de 6 $ ; chaque lot relevé libère son pire cas avant l'envoi du suivant.

**Résultat : 633 questions, 632 accords, un désaccord, aucune clé fausse.**

**Le désaccord, tranché : la clé est juste, l'outil lisait mal.** complexes 3, étape 21 `bac-2-b` (sujet SM 2023) :
tan(π/12) = Im/Re de (√3 + 1) + i(√3 − 1), soit (√3 − 1)/(√3 + 1) = 2 − √3 ≈ 0,268. C'est l'option 2 à l'écran,
notre clé B. Les deux modèles ont choisi C, (√3 + 1)/(√3 − 1) = tan(5π/12), en suivant le texte des options : le
texte lu à l'écran aplatit KaTeX, où le dénominateur d'une fraction précède le numérateur dans le DOM, et
(√3 − 1)/(√3 + 1) se lisait « 3+13−1 ». Ils l'ont d'ailleurs signalé comme ambigu (« la capture place (√3−1)/(√3+1)
en 2e position »). **Corrigé dans l'outil** : `pilotes-captures` inscrit l'indice moteur `j` de chaque option, et le
solveur pose le texte du moteur (« (√3 − 1)/(√3 + 1) ») dans l'ordre de l'écran. Recapturé et reposé : complexes 3,
18 questions d'étape, **18 accords**, 0,10 $. Les autres questions à fractions des dix leçons ont été répondues juste
malgré le texte aplati (le modèle lisait la capture) ; elles n'ont pas été reposées.

**Un vrai défaut d'énoncé, trouvé dans une remarque « ambiguë » (le modèle s'accordait avec la clé) : non corrigé,
à faire.** `ondes-progressives`, gabarit `ondes-deux-trajets`, forme 1 (`web/src/components/pilote/exercices/
ondes-progressives.js`, question 1) : « l'une dans l'air (célérité V₁), l'autre dans un liquide (V₂, plus grande).
Le retard τ **de la seconde sur la première** vaut… ». La seconde est l'onde du liquide, la plus rapide, arrivée la
première : son retard sur l'autre vaut L(1/V₂ − 1/V₁) < 0, l'option B. La clé C, L(1/V₁ − 1/V₂), est le retard de
l'onde dans l'air sur celle dans le liquide ; le retour du leurre B dit lui-même « Tu as pris le retard de l'onde la
plus rapide sur la plus lente », ce que la phrase demande. Correction proposée : « Le retard τ de l'onde dans l'air
sur celle dans le liquide vaut… ». **Pas corrigé ici** : ce fichier a bougé sur la branche de travail depuis le départ
de la séance (finitions du 11 décembre), et la consigne était alors de l'écrire au rapport.

**Les autres remarques « ambiguë » (accords), lues, sans suite à donner sauf une** :
- ondes périodiques, `phase-q` : « λ n'est ni dans le texte ni sur une capture » — la question a été posée sans
  capture (étape SVT, voir § 1) ; la scène porte « λ = … m » dans son sous-titre. Pas un défaut de la leçon.
- ondes périodiques, `cuve` : « si les 3,0 cm étaient déjà une distance réelle » — la scène affiche l'échelle
  « 1 cm sur la figure représente … cm » au-dessus de la cote ; lu, rien à changer.
- ondes périodiques, `per-photo` graine 4 : la cote couvre deux intervalles, à lire sur la figure — c'est le travail
  demandé.
- ondes progressives, `ondes-retard` graine 1 (origine des temps non dite), `ondes-relation` graines 2 et 3 (montée
  supposée linéaire), `ondes-oscillo` graine 2 (1 450 m·s⁻¹, célérité de l'eau, milieu non dit) : à regarder par le
  correcteur qui reprendra `ondes-deux-trajets` ; non tranché ici.

**Dépense exacte : 2,34 $** sur le plafond de 6 $ : 2,24 $ pour les onze lots du passage (dix leçons, un second avis),
0,10 $ pour la reprise de complexes 3. Les passages « à blanc » ne comptent que des jetons (gratuit).

**Aucun agent correcteur lancé** : aucune clé fausse, et le seul défaut trouvé est dans un fichier qu'il ne fallait
pas toucher.

---

## Bilan du passage (produit par le script)

- Leçons traitées : 10 sur 34 (sans bilan : logarithme, expression-genetique, exponentielle, noyaux, suites, dipole-rc, dipole-rl, rlc-libre, transformations-non-totales, complexes, complexes-2, acides-bases, dosage, genetique-humaine, limites, evolution-spontanee, cinetique, lois-de-newton, genetique-populations, modulation, rlc-force, ln-fonction, lumiere, mitose-adn).
- Questions posées : 633 (257 questions d'étape, 376 questions d'exercice sur 192 tirages).
- Accords : 632 · désaccords : 1 · sans réponse : 0.
- Désaccords où les deux modèles s'accordent contre notre clé : **1** ; où le second avis rejoint notre clé : 0 ; trois réponses différentes : 0.
- **Coût réel : 2,24 $** (somme de `usage` sur 11 lots relevés, prix des lots).

| Leçon | Tirages | Questions | dont étapes | Accords | Désaccords | dont deux modèles contre la clé | Sans réponse | Coût | Par question (1er avis) |
|---|---|---|---|---|---|---|---|---|---|
| radioactivite | 0 | 17 | 17 | 17 | 0 | 0 | 0 | 0,10 $ | 0,60 ¢ |
| meiose | 0 | 40 | 40 | 40 | 0 | 0 | 0 | 0,22 $ | 0,55 ¢ |
| transmission | 0 | 39 | 39 | 39 | 0 | 0 | 0 | 0,23 $ | 0,58 ¢ |
| complexes-3 | 4 | 78 | 18 | 77 | 1 | 1 | 0 | 0,21 $ | 0,25 ¢ |
| derivation | 4 | 55 | 27 | 55 | 0 | 0 | 0 | 0,21 $ | 0,38 ¢ |
| tvi | 4 | 65 | 24 | 65 | 0 | 0 | 0 | 0,23 $ | 0,35 ¢ |
| equations-differentielles | 4 | 52 | 28 | 52 | 0 | 0 | 0 | 0,19 $ | 0,37 ¢ |
| ondes-progressives | 4 | 75 | 18 | 75 | 0 | 0 | 0 | 0,22 $ | 0,30 ¢ |
| ondes-periodiques | 4 | 115 | 20 | 115 | 0 | 0 | 0 | 0,30 $ | 0,26 ¢ |
| reciproque | 4 | 97 | 26 | 97 | 0 | 0 | 0 | 0,33 $ | 0,34 ¢ |

## En tête : les deux modèles s'accordent contre notre clé (1)

#### complexes-3 — étape 21 (bac-2-b)

> Développé, le produit vaut (√3 + 1) + i(√3 − 1).
> tan π/12 = ?

- A. 223+1
- B. 3+13−1
- C. 3−13+1

- **Notre réponse** : B — 3+13−1
- **Solveur** (claude-opus-5-5, confiance : probable) : C — 3−13+1
- **Son raisonnement** : tan(π/12) = Im/Re de 2√2·e^{iπ/12} = (√3−1)/(√3+1) (= 2−√3). Dans la liste textuelle, c'est l'option C « 3−13+1 », soit (√3−1)/(√3+1).
- Jugée ambiguë par le solveur : La capture place (√3−1)/(√3+1) en 2e position (B), alors que la liste textuelle la met en C : l'ordre des options diffère entre l'écran et le texte.
- **Second avis** (claude-sonnet-5-5, confiance : probable) : C — 3−13+1 — (1−i)(1+i√3) = (√3+1)+i(√3−1), divisé par 2√2 donne e^{iπ/12}. tan π/12 = Im/Re = (√3−1)/(√3+1).
- Jugée ambiguë par le second avis : L'ordre des options du texte (B = (√3+1)/(√3−1), C = (√3−1)/(√3+1)) ne correspond pas à celui de l'écran, où (√3−1)/(√3+1) est en position 2 ; j'ai suivi le contenu des options du texte.
- **Lecture** : les deux modèles s'accordent contre notre clé.

## Par leçon

### radioactivite

17 questions posées (17 d'étape, 0 d'exercice, 0 tirage(s) par gabarit) · 17 accords · 0 désaccords · 0 sans réponse · 0,10 $.

Non couvert :

- 15 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 5 (tiroir), étape 6 (enigme), étape 7 (c14), étape 10 (alpha), étape 11 (betaplus), étape 12 (gamma), étape 16 (pari10), étape 19 (duel), étape 21 (grands), étape 24 (marche2), étape 27 (ruther), étape 39 (activite), étape 45 (pari30), étape 48 (irhoud), étape 52 (bac-geste)

### meiose

40 questions posées (40 d'étape, 0 d'exercice, 0 tirage(s) par gabarit) · 40 accords · 0 désaccords · 0 sans réponse · 0,22 $.

Non couvert :

- 6 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (ascaris), étape 9 (quelle-moitie), étape 12 (metaphase1), étape 23 (alleles), étape 26 (deux-paires), étape 42 (bac-doc)

### transmission

39 questions posées (39 d'étape, 0 d'exercice, 0 tirage(s) par gabarit) · 39 accords · 0 désaccords · 0 sans réponse · 0,23 $.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 4 (mendel), étape 5 (f2), étape 17 (deux-pour-un), étape 21 (tc-indep), étape 30 (vrai-tc), étape 32 (crossing-over), étape 37 (double), étape 42 (bac-doc)

### complexes-3

78 questions posées (18 d'étape, 60 d'exercice, 4 tirage(s) par gabarit) · 77 accords · 1 désaccords, dont 1 en tête de ce rapport · 0 sans réponse · 0,21 $.

Non couvert :

- 1 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (onde-pari)

### derivation

55 questions posées (27 d'étape, 28 d'exercice, 4 tirage(s) par gabarit) · 55 accords · 0 désaccords · 0 sans réponse · 0,21 $.

Non couvert :

- 5 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (bille-pari), étape 7 (anguleux), étape 15 (extremum-pari), étape 24 (oblique-pari), étape 26 (fermat)

### tvi

65 questions posées (24 d'étape, 41 d'exercice, 4 tirage(s) par gabarit) · 65 accords · 0 désaccords · 0 sans réponse · 0,23 $.

Non couvert :

- 4 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 2 (sentier-pari), étape 4 (saut), étape 8 (bolzano), étape 21 (retour-combien)

### equations-differentielles

52 questions posées (28 d'étape, 24 d'exercice, 4 tirage(s) par gabarit) · 52 accords · 0 désaccords · 0 sans réponse · 0,19 $.

Non couvert :

- 5 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (cafe-pari), étape 5 (newton), étape 10 (palier-pari), étape 16 (osc-pari), étape 21 (delta-nul-pari)

### ondes-progressives

75 questions posées (18 d'étape, 57 d'exercice, 4 tirage(s) par gabarit) · 75 accords · 0 désaccords · 0 sans réponse · 0,22 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 2 (ondes-retard), graine 1, question 2 : L'énoncé ne précise pas l'origine des temps ; on suppose que la source émet la perturbation à t = 0.
- exercice 3 (ondes-relation), graine 2, question 2 : L'énoncé ne précise pas que l'élongation varie linéairement dans le temps (profil triangulaire supposé).
- exercice 3 (ondes-relation), graine 3, question 2 : L'énoncé ne précise pas que la montée est linéaire (forme triangulaire) ; on l'a supposée pour obtenir 2,8 cm.
- exercice 5 (ondes-oscillo), graine 2, question 2 : La valeur obtenue (1450 m·s⁻¹) correspond au son dans l'eau, pas dans l'air, alors que l'énoncé ne précise pas le milieu.
- exercice 6 (ondes-deux-trajets), graine 1, question 1 : L'onde dans le liquide arrive en premier, donc le « retard de la seconde sur la première » est mal formulé ; seule l'expression C donne un écart positif.

Non couvert :

- 10 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 2 (ruban-pari), étape 4 (vide-pari), étape 5 (ressort-pari), étape 7 (ou-pari), étape 9 (ample-pari), étape 11 (colladon-pari), étape 12 (premier-pari), étape 14 (film-pari), étape 18 (photo-pari), étape 22 (echo-pari)

### ondes-periodiques

115 questions posées (20 d'étape, 95 d'exercice, 4 tirage(s) par gabarit) · 115 accords · 0 désaccords · 0 sans réponse · 0,30 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 14 (phase-q) : La longueur d'onde λ n'est ni dans le texte ni sur une capture : selon sa valeur (par exemple 1,5 m ou 2,0 m), la réponse serait B ou A.
- étape 16 (cuve) : Si les 3,0 cm étaient déjà une distance réelle et non une longueur mesurée sur la figure, on obtiendrait 0,60 cm.
- exercice 3 (per-photo), graine 4, question 1 : Il faut lire sur la figure que la cote couvre deux intervalles entre crêtes, puis appliquer l'échelle 1/2.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 2 (serre-pari), étape 6 (heritage-pari), étape 8 (crete-pari), étape 13 (phase-pari), étape 15 (strobo-pari), étape 17 (fente-large-pari), étape 19 (meme-fente-pari), étape 20 (diffractee-pari)
- 1 question(s) d'étape posée(s) SANS capture, sur le texte seul (étape non capturée) : étape 14 (phase-q)

### reciproque

97 questions posées (26 d'étape, 71 d'exercice, 4 tirage(s) par gabarit) · 97 accords · 0 désaccords · 0 sans réponse · 0,33 $.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 2 (cube-pari), étape 10 (sens-pari), étape 12 (pente-pari), étape 15 (verticale-pari), étape 21 (rolle-1691), étape 23 (rolle-abs), étape 25 (corde-pari), étape 31 (contraction-pari)

## Le coût, lot par lot

| Leçon | Avis | Modèle | Demandes | Pire cas estimé avant l'envoi | Réel | Entrée | Écrit au cache | Lu au cache | Sortie |
|---|---|---|---|---|---|---|---|---|---|
| radioactivite | solveur | claude-opus-5-5 | 17 | 0,65 $ | 0,10 $ | 33048 | 3452 | 25890 | 2521 |
| meiose | solveur | claude-opus-5-5 | 40 | 1,50 $ | 0,22 $ | 70723 | 0 | 69040 | 7214 |
| transmission | solveur | claude-opus-5-5 | 39 | 1,48 $ | 0,23 $ | 72741 | 0 | 67314 | 7577 |
| derivation | solveur | claude-opus-5-5 | 55 | 1,96 $ | 0,21 $ | 53312 | 0 | 94930 | 9513 |
| tvi | solveur | claude-opus-5-5 | 48 | 1,89 $ | 0,23 $ | 50273 | 0 | 82848 | 11728 |
| equations-differentielles | solveur | claude-opus-5-5 | 52 | 1,86 $ | 0,19 $ | 52877 | 0 | 89752 | 7827 |
| ondes-progressives | solveur | claude-opus-5-5 | 42 | 1,82 $ | 0,22 $ | 40680 | 0 | 72492 | 13365 |
| ondes-periodiques | solveur | claude-opus-5-5 | 52 | 2,47 $ | 0,30 $ | 46797 | 0 | 89752 | 19625 |
| complexes-3 | solveur | claude-opus-5-5 | 38 | 1,76 $ | 0,20 $ | 38679 | 0 | 65588 | 11340 |
| complexes-3 | second | claude-sonnet-5-5 | 1 | 0,02 $ | 0,01 $ | 2064 | 1726 | 0 | 837 |
| reciproque | solveur | claude-opus-5-5 | 66 | 2,66 $ | 0,33 $ | 62657 | 0 | 113916 | 19038 |
