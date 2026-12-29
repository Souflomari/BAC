# Rapport 34 — le solveur indépendant (crédits de l'API)

Produit par `web/scripts/solveur-api.mjs` le 2026-12-07 18:35 UTC. Premier avis : `claude-opus-5-5` ; second avis, pour les seuls désaccords : `claude-sonnet-5-5`. Lots (Message Batches), sortie structurée, effort « high ».

> **Un désaccord n'est pas une erreur de la leçon.** C'est une clé peut-être fausse ou une question peut-être ambiguë : il se tranche en refaisant le calcul. Une question qui dépend d'une capture ou d'une figure a pu être mal lue par le modèle. Aucune leçon n'a été corrigée ici.

## Bilan

- Leçons traitées : 16 sur 16.
- Questions posées : 2440 (534 questions d'étape, 1906 questions d'exercice sur 777 tirages).
- Accords : 2437 · désaccords : 3 · sans réponse : 0.
- Désaccords où les deux modèles s'accordent contre notre clé : **2** ; où le second avis rejoint notre clé : 1 ; trois réponses différentes : 0.
- **Coût réel : 7,38 $** (somme de `usage` sur 20 lots relevés, prix des lots).

| Leçon | Tirages | Questions | dont étapes | Accords | Désaccords | dont deux modèles contre la clé | Sans réponse | Coût | Par question (1er avis) |
|---|---|---|---|---|---|---|---|---|---|
| logarithme | 4 | 183 | 25 | 183 | 0 | 0 | 0 | 0,39 $ | 0,21 ¢ |
| radioactivite | 4 | 157 | 17 | 157 | 0 | 0 | 0 | 0,35 $ | 0,22 ¢ |
| expression-genetique | 4 | 122 | 18 | 122 | 0 | 0 | 0 | 0,34 $ | 0,28 ¢ |
| exponentielle | 4 | 187 | 39 | 187 | 0 | 0 | 0 | 0,41 $ | 0,22 ¢ |
| meiose | 4 | 160 | 40 | 158 | 2 | 2 | 0 | 0,34 $ | 0,21 ¢ |
| transmission | 4 | 167 | 39 | 167 | 0 | 0 | 0 | 0,38 $ | 0,23 ¢ |
| noyaux | 4 | 165 | 33 | 165 | 0 | 0 | 0 | 0,48 $ | 0,29 ¢ |
| suites | 4 | 167 | 31 | 167 | 0 | 0 | 0 | 0,43 $ | 0,26 ¢ |
| dipole-rc | 4 | 195 | 43 | 195 | 0 | 0 | 0 | 0,57 $ | 0,29 ¢ |
| dipole-rl | 4 | 191 | 35 | 191 | 0 | 0 | 0 | 0,56 $ | 0,29 ¢ |
| rlc-libre | 3 | 98 | 23 | 97 | 1 | 0 | 0 | 0,33 $ | 0,33 ¢ |
| transformations-non-totales | 4 | 146 | 38 | 146 | 0 | 0 | 0 | 0,40 $ | 0,28 ¢ |
| complexes | 4 | 154 | 42 | 154 | 0 | 0 | 0 | 0,40 $ | 0,26 ¢ |
| acides-bases | 4 | 147 | 39 | 147 | 0 | 0 | 0 | 0,49 $ | 0,33 ¢ |
| dosage | 4 | 112 | 38 | 112 | 0 | 0 | 0 | 0,40 $ | 0,35 ¢ |
| genetique-humaine | 4 | 89 | 34 | 89 | 0 | 0 | 0 | 0,30 $ | 0,34 ¢ |

## À lire avant le détail (notes de la séance, écrites à la main)

**Ce qui a tourné.** Essai sur `rlc-libre` (3 tirages par gabarit, plafond 5 $ : 0,33 $ réels), puis les quinze autres leçons à 4 tirages par gabarit (graines 1 à 4), plafond 70 $. `logarithme` et `exponentielle` ont été posées deux fois : le premier passage envoyait cinq énoncés d'inéquation tronqués (voir plus bas) ; seul le second est compté dans les tableaux, mais les deux sont payés et figurent dans « Le coût, lot par lot ». **Dépense réelle de la nuit : 7,38 $ sur 70 $**, soit environ 0,3 cent par question au prix des lots.

**Comment lire le taux d'accord.** 2437 accords sur 2440 ne prouvent pas 2437 clés justes : un modèle et notre clé peuvent se tromper ensemble, et une demande par tirage d'exercice lie les réponses d'un même tirage. Ce contrôle trouve les clés qu'un solveur compétent contredit ; il ne remplace ni le relecteur « science » ni le lot 7 de Neon.

**Les trois désaccords.**
- `meiose-phase`, graines 1 et 3 (en tête) : la figure de la prophase I range les bivalents sur une même ligne au centre de la cellule ; les deux modèles y lisent une métaphase I. La clé n'est sans doute pas fausse, c'est la figure qui ne distingue pas les deux phases. Réserve : la figure a été rendue hors de la page (SVG du gabarit sur fond blanc, couleurs de remplacement), sans le fuseau ni la légende que la page ajouterait peut-être ; à regarder dans le navigateur avant de conclure.
- `rlc-libre`, étape 13 (rappel) : le solveur a répondu pour l'énergie magnétique « conservée », le second avis rejoint notre clé. À relire seulement pour la formulation de la question.

**Ce que le solveur signale tout en étant d'accord avec la clé** (listes « jugées ambiguës » de chaque leçon ; les plus nettes) :
- `dipole-rc`, `rc-expressions` : l'énoncé parle de « l'armature A » et des « flèches » sans qu'aucune figure accompagne le tirage ;
- `dipole-rc`, `rc-energie` : graine 2, une capacité de 47,0 mF (au lieu de µF ?) ; question 3, on ne sait pas de quelle tension part la décharge ;
- `radioactivite`, `bac-complet` : la question 5 renvoie à « la question 2 » alors que la demi-vie se lit à la question 3 ; la lecture graphique donne 135 à 140 jours ;
- `transformations-non-totales` (`tnt-ph`, `tnt-dilution`), `acides-bases` (`ab-bac`), `transmission` (`gene-letal`) : la forme attendue n'est pas dite (fraction ou pourcentage ; quantité ou concentration) ;
- `logarithme` (`ln-produit-puissance`), `exponentielle` (`exp-trinome-ineq`) : la valeur calculée avec les arrondis donnés par l'énoncé et la valeur exacte tombent de part et d'autre de l'arrondi demandé ;
- `dipole-rl` (`rl-rupture`) : u_L avec ou sans le terme r·i ; `dosage` (`dos-bac`) : « masse restante » sans la donnée d'origine.

**Ce qui n'a pas été couvert, et pourquoi.**
- **Les paris** (121 étapes sur les seize leçons) : aucune option n'y est marquée juste dans le moteur, c'est la scène qui répond. Pas de clé, donc rien à comparer. Ils sont listés par leçon.
- **92 questions d'étape posées sans capture**, sur le texte seul : `radioactivite` (13, à partir de l'étape 22), `meiose` (40, toutes) et `transmission` (39, toutes). `pilotes-captures.mjs` ne franchit pas ces leçons : il s'arrête à l'étape 15 de `radioactivite` (« Suivant » bloqué, « Lance d'abord ») et plante sur `meiose` et `transmission` (clic sur un bouton « Montre-moi » caché, `me-cache` / `tr-cache`). Reproduit deux fois, seul et sous charge : c'est l'outil, pas la machine. Pour ces questions le solveur n'a vu ni la scène ni la figure ; leur accord vaut moins, et celles qui se lisent à l'écran restent à poser quand l'outil sera corrigé. Je n'ai pas touché à `scripts/lib/pilotes-ecran.mjs`.
- **Les réponses qui se donnent par un geste** (curseur, glisser, lignes de calcul) et les exercices sur document (`exercices-document/`) : hors du périmètre demandé.
- **Les tirages au-delà de la graine 4** (3 pour `rlc-libre`) : un gabarit dont la clé n'est fausse que pour certaines valeurs peut passer au travers. Le budget le permet largement (moins de 0,10 $ par leçon et par tirage supplémentaire).
- **Les captures** sont celles de l'écran de bureau (1280 × 800, thème clair), prises sur un `next build` de cette branche.

**Deux défauts d'outil trouvés en chemin.**
- `brut()` (`web/scripts/lib/pilote-etapes.mjs`) retire tout ce qui va d'un « < » à un « > » : « $\ln(3x - 1) < \ln 9$ … $x > 2$ » perd son second membre. Touchés dans les exercices : `ln-inequation` (graines 1 à 4) et `exp-inequation` (graine 4) ; dans les textes d'étape : `ek-ineq` (exponentielle), `difference` (suites), `retour` (acides-bases), où la capture montrait le texte entier. Corrigé pour les énoncés d'exercice dans `solveur-api.mjs` (`propre()`) ; **`questionnaire.mjs`, que lit Neon, a le même défaut** et n'est pas corrigé ici.
- `pilotes-captures.mjs` : les trois leçons ci-dessus.

**Réglages retenus.** Une demande par question d'étape ; une demande par tirage d'exercice, toutes ses questions ensemble (elles s'enchaînent). Effort « high », réflexion adaptative. Le plafond se vérifie sur le pire cas de chaque lot (entrée comptée par `count_tokens`, sortie bornée par `max_tokens`) : le pire cas annoncé vaut environ dix fois le réel. La consigne commune (1726 jetons) est relue dans le cache par presque toutes les demandes d'un lot.

## En tête : les deux modèles s'accordent contre notre clé (2)

#### meiose — exercice 1 (meiose-phase), graine 1, question 1

Énoncé (avec une figure) : Le schéma représente une cellule d’un animal à $2n = 6$ chromosomes en cours de division (le chromosome d’origine paternelle est en rouge).

> Quelle phase ce schéma représente-t-il ?

- A. anaphase I
- B. fin de la division II
- C. prophase I
- D. métaphase I

- **Notre réponse** : C — prophase I
- **Solveur** (claude-opus-5-5, confiance : probable) : D — métaphase I
- **Son raisonnement** : La figure montre 3 bivalents (tétrades : 2 chromatides rouges et 2 noires par cadre) alignés au centre de la cellule, sur le plan équatorial. C'est la métaphase I.
- **Second avis** (claude-sonnet-5-5, confiance : probable) : D — métaphase I — Trois bivalents (chacun avec 2 chromatides rouges et 2 noires) sont alignés sur le plan équatorial, centromères de part et d'autre de l'axe : c'est la métaphase I.
- **Lecture** : les deux modèles s'accordent contre notre clé.

#### meiose — exercice 1 (meiose-phase), graine 3, question 1

Énoncé (avec une figure) : Le schéma représente une cellule d’un animal à $2n = 8$ chromosomes en cours de division (le chromosome d’origine paternelle est en rouge).

> Quelle phase ce schéma représente-t-il ?

- A. prophase I
- B. anaphase de mitose
- C. métaphase I
- D. fin de la division II

- **Notre réponse** : A — prophase I
- **Solveur** (claude-opus-5-5, confiance : probable) : C — métaphase I
- **Son raisonnement** : La figure montre 4 groupes encadrés, alignés sur une même ligne au centre de la cellule. Chaque groupe est une tétrade : un homologue rouge et un noir, à 2 chromatides chacun. Ces bivalents rangés sur le plan équatorial caractérisent la métaphase I.
- **Second avis** (claude-sonnet-5-5, confiance : sûr) : C — métaphase I — Quatre tétrades (bivalents) sont alignées sur le plan équatorial : chacune associe un chromosome rouge à deux chromatides et son homologue noir à deux chromatides. 4 bivalents correspondent à 2n = 8, soit la métaphase I.
- **Lecture** : les deux modèles s'accordent contre notre clé.

## Par leçon

### logarithme

183 questions posées (25 d'étape, 158 d'exercice, 4 tirage(s) par gabarit) · 183 accords · 0 désaccords · 0 sans réponse · 0,39 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 1 (ln-produit-puissance), graine 3, question 2 : Avec les valeurs données on obtient 2,485, qui tombe pile entre 2,48 et 2,49 ; la vraie valeur 2,4849 donne 2,48.
- exercice 1 (ln-produit-puissance), graine 4, question 2 : Avec les valeurs données, on obtient 2,485, qui est à mi-chemin ; or la vraie valeur de ln 12 (≈ 2,4849) s'arrondit à 2,48, donc 2,48 et 2,49 se défendent.
- exercice 14 (ln-etude), graine 4, question 5 : La valeur exacte est 1/3 ; son écriture décimale est forcément arrondie.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 11 (trou), étape 13 (p21), étape 21 (a24), étape 27 (sarasa), étape 36 (e), étape 38 (gauche), étape 46 (r-puissance), étape 52 (bac)

### radioactivite

157 questions posées (17 d'étape, 140 d'exercice, 4 tirage(s) par gabarit) · 157 accords · 0 désaccords · 0 sans réponse · 0,35 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 11 (bac-complet), graine 1, question 3 : La lecture graphique donne entre 135 et 140 jours ; 138 j correspond à la valeur tabulée du polonium 210.
- exercice 11 (bac-complet), graine 1, question 5 : Le résultat dépend de la demi-vie lue sur le graphe (138 ou 140 j) ; l'énoncé renvoie à la « question 2 » alors que la demi-vie est lue à la question 3.
- exercice 11 (bac-complet), graine 2, question 3 : La lecture graphique donne entre environ 135 et 140 jours ; 138 j est la valeur tabulée du Po-210 et concorde avec la courbe.
- exercice 11 (bac-complet), graine 2, question 5 : Le résultat dépend de la demi-vie lue sur le graphe (138 ou 140 j).
- exercice 11 (bac-complet), graine 3, question 3 : La lecture graphique est imprécise : on peut lire entre 138 et 140 jours.
- exercice 11 (bac-complet), graine 3, question 5 : Le résultat dépend de la demi-vie lue sur le graphe (138 ou 140 jours).

Non couvert :

- 15 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 5 (tiroir), étape 6 (enigme), étape 7 (c14), étape 10 (alpha), étape 11 (betaplus), étape 12 (gamma), étape 16 (pari10), étape 19 (duel), étape 21 (grands), étape 24 (marche2), étape 27 (ruther), étape 39 (activite), étape 45 (pari30), étape 48 (irhoud), étape 52 (bac-geste)
- 13 question(s) d'étape posée(s) SANS capture, sur le texte seul (des (étape 15) : « Suivant » bloqué sans geste possible (Lance d’abord)) : étape 22 (v-des), étape 28 (v-demivie), étape 29 (rappel), étape 31 (deltaN), étape 33 (x-test), étape 36 (verif), étape 38 (ln2), étape 43 (v-tau), étape 50 (v-datation), étape 53 (bac-litteral), étape 56 (q1), étape 57 (q2), étape 58 (q3)

### expression-genetique

122 questions posées (18 d'étape, 104 d'exercice, 4 tirage(s) par gabarit) · 122 accords · 0 désaccords · 0 sans réponse · 0,34 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 10 (bac-2026), graine 1, question 3 : Le fragment se termine par un codon incomplet (GU) et ne montre aucun codon stop, donc la suite de la chaîne est inconnue.
- exercice 10 (bac-2026), graine 2, question 3 : Le fragment se termine par un codon incomplet (AU), donc la suite de la chaîne au-delà de Ser n'est pas connue.

Non couvert :

- 10 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 6 (drep), étape 8 (ingram), étape 10 (gene-chr), étape 12 (messager), étape 26 (nirenberg), étape 33 (pari-aa), étape 40 (mutation), étape 43 (silencieuse), étape 44 (non-sens), étape 45 (decalage)

### exponentielle

187 questions posées (39 d'étape, 148 d'exercice, 4 tirage(s) par gabarit) · 187 accords · 0 désaccords · 0 sans réponse · 0,41 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 38 (retour-limite) : Les textes de A et C sont identiques (« hln(1+h) ») ; l'écran montre en 1ʳᵉ position la fraction ln(1+h)/h, donc A correspond à la fraction mal transcrite.
- exercice 6 (exp-trinome-ineq), graine 1, question 2 : La valeur exacte ln 4 ≈ 1,386 s'arrondit à 1,39, alors que la valeur donnée ln 2 ≈ 0,69 conduit à 1,38.

Non couvert :

- 4 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 5 (fortune), étape 35 (tangente0), étape 40 (course), étape 43 (bac)

### meiose

160 questions posées (40 d'étape, 120 d'exercice, 4 tirage(s) par gabarit) · 158 accords · 2 désaccords, dont 2 en tête de ce rapport · 0 sans réponse · 0,34 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 43 (bac-phases) : L'énoncé parle de la cellule a alors que les options décrivent la cellule b, et sans la capture du document 2 on ne peut pas vérifier ce que montre la cellule.
- étape 44 (bac-courbe) : Ni les documents 1 et 2 ni la capture ne sont disponibles : la phase de la cellule c est déduite de la structure classique de l'exercice (a et b en division I, c en division II).
- étape 45 (bac-copie) : Sans la capture, on ne voit pas la copie : la « première ligne » pourrait aussi être celle qui justifie l'haploïdie, mais parmi les options seule A est juste.
- étape 47 (bac-schema) : La réponse dépend des schémas 1, 2 et 3 affichés à l'écran, et la capture n'est pas disponible.
- exercice 12 (meiose-document), graine 2, question 3 : Si l'on considère c comme une fin de télophase II avec cytodiérèse, on pourrait la placer à q, mais il s'agit d'une seule cellule, qui contient 2q.

Non couvert :

- 6 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (ascaris), étape 9 (quelle-moitie), étape 12 (metaphase1), étape 23 (alleles), étape 26 (deux-paires), étape 42 (bac-doc)
- 40 question(s) d'étape posée(s) SANS capture, sur le texte seul (pilotes-captures a planté avant d'écrire son index) : étape 1 (v-savoir), étape 4 (doublement), étape 5 (caryotype), étape 7 (homo-soeurs), étape 8 (v-haploide), étape 10 (interphase), étape 11 (tetrade), étape 13 (anaphase1), étape 14 (telophase1), étape 15 (metaphase2), étape 16 (anaphase2), étape 18 (ou-reduction), étape 19 (gonosomes), étape 20 (courbe), étape 22 (rappel), étape 25 (une-cellule), étape 27 (trois-paires), étape 28 (humain-2-23), étape 29 (v-inter), étape 30 (chiasma), étape 31 (echange), étape 32 (quand-co), étape 33 (v-intra), étape 34 (fecondation), étape 35 (hasard-fec), étape 36 (v-cycle), étape 37 (retour-moitie), étape 38 (retour-freres), étape 39 (retour-mendel), étape 40 (bac-qcm), étape 41 (bac-vf), étape 43 (bac-phases), étape 44 (bac-courbe), étape 45 (bac-copie), étape 46 (bac-2), étape 47 (bac-schema), étape 48 (bac-erreur), étape 49 (q1), étape 50 (q2), étape 51 (q3)

### transmission

167 questions posées (39 d'étape, 128 d'exercice, 4 tirage(s) par gabarit) · 167 accords · 0 désaccords · 0 sans réponse · 0,38 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 24 (demarche) : La ligne « Lire » avec les effectifs n'est pas visible sans la capture, mais les options B et C sont incompatibles avec des classes voisines de ¼.
- étape 31 (quatre-classes) : Sans la capture, je ne vois pas les pourcentages : si les quatre classes étaient égales (25 % chacune), B serait la bonne réponse.
- étape 43 (bac-q1) : Sans la capture ni le corrigé, on ne sait pas si les trois lignes visent aussi la dominance et la pureté des lignées (F1 homogène), au-delà de la liaison des gènes.
- étape 47 (bac-2) : L'énoncé ne précise pas explicitement ce qui est demandé (gamètes ou descendance) ; les options correspondent aux gamètes.
- exercice 4 (gene-letal), graine 1, question 3 : Le format attendu de la fraction (2/3, 0,667 ou pourcentage) n'est pas précisé.
- exercice 4 (gene-letal), graine 2, question 3 : La question ne précise pas si l'on attend la fraction théorique 2/3 ou la fraction observée 172/255 ≈ 0,675.
- exercice 4 (gene-letal), graine 4, question 3 : La forme attendue (fraction 2/3, décimal ou pourcentage) n'est pas précisée.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 4 (mendel), étape 5 (f2), étape 17 (deux-pour-un), étape 21 (tc-indep), étape 30 (vrai-tc), étape 32 (crossing-over), étape 37 (double), étape 42 (bac-doc)
- 39 question(s) d'étape posée(s) SANS capture, sur le texte seul (pilotes-captures a planté avant d'écrire son index) : étape 2 (sav-lignee), étape 3 (v-savoir), étape 6 (ratio), étape 7 (dominance), étape 9 (derniere-case), étape 10 (rapports), étape 11 (lisses-purs), étape 12 (produit), étape 13 (testeur), étape 14 (deux-hypotheses), étape 15 (v-testcross), étape 16 (jaunes), étape 18 (letal-calc), étape 19 (deux-genes), étape 23 (retour-556), étape 24 (demarche), étape 25 (demarche-ecrire), étape 26 (rappel), étape 27 (souris-f1), étape 28 (absolu-tc), étape 29 (absolu-f2), étape 31 (quatre-classes), étape 33 (deux-sur-quatre), étape 34 (pourcentage), étape 35 (parentaux-recombines), étape 36 (cinquante), étape 39 (total), étape 40 (trois-genes), étape 41 (v-carte), étape 43 (bac-q1), étape 44 (bac-q2), étape 45 (bac-gametes), étape 46 (bac-erreur), étape 47 (bac-2), étape 48 (bac-2-cases), étape 49 (bac-2-suite), étape 50 (q1), étape 51 (q2), étape 52 (q3)

### noyaux

165 questions posées (33 d'étape, 132 d'exercice, 4 tirage(s) par gabarit) · 165 accords · 0 désaccords · 0 sans réponse · 0,48 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 51 (q1) : Au sens strict, l'expression « masse convertie en énergie » est discutable (c'est l'énergie de masse qui se conserve), mais c'est la formulation admise au programme marocain.

Non couvert :

- 11 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 4 (charbon), étape 6 (aston), étape 7 (eddington), étape 9 (pile), étape 13 (peser), étape 18 (sens), étape 24 (aston-courbe), étape 27 (trois-niveaux), étape 32 (fer-fer), étape 39 (retour-duree), étape 42 (bac)

### suites

167 questions posées (31 d'étape, 136 d'exercice, 4 tirage(s) par gabarit) · 167 accords · 0 désaccords · 0 sans réponse · 0,43 $.

Non couvert :

- 9 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 5 (plateau), étape 11 (ou-vont), étape 13 (depart), étape 15 (pas-assez), étape 23 (spirale), étape 25 (theoreme), étape 28 (pas-retrecissent), étape 35 (malthus), étape 41 (bac)

### dipole-rc

195 questions posées (43 d'étape, 152 d'exercice, 4 tirage(s) par gabarit) · 195 accords · 0 désaccords · 0 sans réponse · 0,57 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 7 (rc-expressions), graine 1, question 3 : Sans la figure, on ne sait pas avec certitude si l'armature A est celle par laquelle entre le courant ; on la suppose telle, d'où q > 0.
- exercice 7 (rc-expressions), graine 2, question 1 : Sans figure, l'orientation de i par rapport à l'armature A n'est pas connue ; le signe est supposé positif (i dirigé vers A).
- exercice 7 (rc-expressions), graine 2, question 3 : Sans figure, on suppose que A est l'armature vers laquelle i est orienté, donc q_A > 0 en charge.
- exercice 7 (rc-expressions), graine 3, question 1 : Sans la figure, le sens d'orientation de i n'est pas visible ; le signe positif suppose que i est orienté vers l'armature A qui se charge.
- exercice 7 (rc-expressions), graine 3, question 3 : Le signe de q dépend de l'orientation sur la figure absente ; on suppose que A est l'armature vers laquelle i est orienté, donc q > 0.
- exercice 7 (rc-expressions), graine 4, question 3 : Sans la figure, on suppose que A est l'armature vers laquelle pointe i, avec q_A = C·u_C > 0.
- exercice 10 (rc-regimes), graine 4, question 3 : L'énoncé décrit une décharge (u_C → 0), alors que l'option C évoque u_C = E à la charge ; seule C donne i = 0, ce qui est juste dans les deux cas.
- exercice 12 (rc-energie), graine 1, question 3 : L'énoncé ne précise pas si la décharge part de u_C = 12 V (0,72 µJ) ou de la tension doublée 2u_C (2,88 µJ) ; on a retenu la charge initiale sous 12 V.
- exercice 12 (rc-energie), graine 2, question 1 : 47,0 mF est une capacité inhabituelle. Avec 47,0 µF on obtiendrait 0,846 mJ, mais j'ai pris la valeur de l'énoncé telle qu'elle est écrite.
- exercice 12 (rc-energie), graine 2, question 3 : L'énoncé ne précise pas si la décharge suit la charge sous 6,0 V ou sous la tension doublée (3384 mJ dans ce cas). J'ai pris la charge initiale sous 6,0 V.
- exercice 12 (rc-energie), graine 3, question 3 : L'énoncé ne précise pas si la décharge part de l'état chargé sous 9,0 V (405 mJ) ou sous la tension doublée de la question 2 (1620 mJ).
- exercice 12 (rc-energie), graine 4, question 3 : L'énoncé ne précise pas si la décharge part de la tension initiale 6,0 V (846 mJ) ou de la tension doublée (3384 mJ) ; on retient 6,0 V.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (allumage), étape 4 (flash), étape 5 (leyde), étape 9 (allure), étape 11 (pas-pari), étape 33 (double), étape 40 (energie-pari), étape 46 (bac)

### dipole-rl

191 questions posées (35 d'étape, 156 d'exercice, 4 tirage(s) par gabarit) · 191 accords · 0 désaccords · 0 sans réponse · 0,56 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 6 (rl-solution), graine 4, question 1 : Trois chiffres significatifs imposent 1,04×10³ mA, soit 1040, alors que la valeur calculée est 1043 mA.
- exercice 6 (rl-solution), graine 4, question 2 : Trois chiffres significatifs imposent −1,04×10³ mA, soit −1040, alors que la valeur calculée est −1043 mA.
- exercice 11 (rl-rupture), graine 1, question 2 : Si u_L désignait seulement L·di/dt (sans r), on trouverait −426,9 V au lieu de −425,1 V.
- exercice 11 (rl-rupture), graine 3, question 2 : Si u_L désigne seulement la partie inductive L·di/dt, on obtient −1052 × 0,2308 = −242,8 V.
- exercice 11 (rl-rupture), graine 4, question 2 : Si u_L désigne seulement le terme L·di/dt, sans r, on obtient −(1042)×0,2857 = −297,7 V.

Non couvert :

- 12 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (deux-lampes), étape 4 (etincelle), étape 9 (triangle), étape 11 (allure), étape 13 (i-saute), étape 14 (pas-pari), étape 24 (double-L), étape 25 (double-R), étape 29 (rupture-pari), étape 33 (surtension), étape 34 (energie-pari), étape 40 (bac)

### rlc-libre

98 questions posées (23 d'étape, 75 d'exercice, 3 tirage(s) par gabarit) · 97 accords · 1 désaccords · 0 sans réponse · 0,33 $.

#### rlc-libre — étape 13 (rappel)

> Quand u_C atteint −6,0 V pour la première fois, E_m vaut…

- A. 180 µJ
- B. 90 µJ
- C. 0 µJ

- **Notre réponse** : C — 0 µJ
- **Solveur** (claude-opus-5-5, confiance : incertain) : A — 180 µJ
- **Son raisonnement** : Circuit LC idéal, donc E_m se conserve : E_m = ½·C·U_0². Avec U_0 = 6,0 V et C = 10 µF (supposé), E_m = ½×10⁻⁵×36 = 1,8×10⁻⁴ J = 180 µJ.
- Jugée ambiguë par le solveur : La capture ne donne pas C : avec T_0 = 6,3 ms, C = 10 µF (L = 0,1 H) donne 180 µJ mais C = 5 µF (L = 0,2 H) donnerait 90 µJ.
- **Second avis** (claude-sonnet-5-5, confiance : sûr) : C — 0 µJ — La courbe passe de +6 V à −6 V, soit un demi-période, avec une tangente horizontale : du/dt = 0 donc i = C·du_C/dt = 0. E_m = ½·L·i² = 0 µJ, toute l'énergie est électrique.
- **Lecture** : le second avis rejoint notre clé.

Non couvert :

- 8 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 2 (decharge-pari), étape 3 (savary), étape 4 (quart), étape 7 (isochrone), étape 15 (amorti-pari), étape 16 (pseudo-pari), étape 19 (escalier-pari), étape 22 (entretien-pari)

### transformations-non-totales

146 questions posées (38 d'étape, 108 d'exercice, 4 tirage(s) par gabarit) · 146 accords · 0 désaccords · 0 sans réponse · 0,40 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 3 (tnt-ph), graine 1, question 3 : Le calcul compare les concentrations ; la quantité d'ions n'est dans le même rapport que si les deux volumes sont égaux, ce que l'énoncé ne précise pas.
- exercice 3 (tnt-ph), graine 3, question 3 : On compare des concentrations : il faut supposer des volumes égaux pour parler de quantités d'ions. La réponse peut aussi être attendue sous la forme 19,95 plutôt que 20.
- exercice 3 (tnt-ph), graine 4, question 3 : La question parle de quantité d'ions, ce qui suppose des volumes égaux ; seul le rapport des concentrations est calculable.
- exercice 9 (tnt-dilution), graine 2, question 1 : La question ne précise pas si τ s'exprime en fraction (0,055) ou en pourcentage (5,5 %).
- exercice 9 (tnt-dilution), graine 2, question 2 : La question ne précise pas si τ' s'exprime en fraction (0,16) ou en pourcentage (16 %).

Non couvert :

- 6 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 4 (deux-flacons), étape 7 (bronsted), étape 26 (attendre), étape 28 (qui), étape 29 (vitesses), étape 38 (dilution-pari)

### complexes

154 questions posées (42 d'étape, 112 d'exercice, 4 tirage(s) par gabarit) · 154 accords · 0 désaccords · 0 sans réponse · 0,40 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 52 (q1) : Certains écrivent abusivement √(−9) = 3i (option C), mais le programme marocain proscrit le symbole √ pour un nombre négatif.

Non couvert :

- 1 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 5 (fausse)

### acides-bases

147 questions posées (39 d'étape, 108 d'exercice, 4 tirage(s) par gabarit) · 147 accords · 0 désaccords · 0 sans réponse · 0,49 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- étape 19 (neutre) : Le texte transmis comme question reprend la phrase sur Ke, sans interrogation ; la vraie question (« pH d'une solution neutre à 25 °C ») est lue sur la capture.
- exercice 10 (ab-distribution), graine 3, question 1 : La valeur vient d'une lecture graphique (≈ 4,8) et non d'une donnée chiffrée de l'énoncé.
- exercice 10 (ab-distribution), graine 4, question 1 : La valeur se lit sur la figure entre 4,8 et 5 ; je retiens 4,9, cohérent avec les points lus à pH 4 (environ 11 %) et pH 6 (environ 92 %).
- exercice 12 (ab-bac), graine 4, question 2 : Le taux peut être attendu sous forme décimale (0,994) ou en pourcentage (99,4 %).

Non couvert :

- 5 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 4 (helianthine), étape 7 (qr-monte), étape 12 (trois-flacons), étape 14 (k-nom), étape 17 (dilution-sens)

### dosage

112 questions posées (38 d'étape, 74 d'exercice, 4 tirage(s) par gabarit) · 112 accords · 0 désaccords · 0 sans réponse · 0,40 $.

D'accord avec notre clé, mais jugées ambiguës par le solveur :

- exercice 6 (dos-lecture), graine 4, question 2 : La précision de lecture sur la figure ne permet pas de trancher nettement entre 8,9 et 9,0 mL.
- exercice 12 (dos-bac), graine 1, question 2 : L'expression « masse restante » suggère une donnée de l'épreuve d'origine absente ici ; on a calculé la masse d'acide ascorbique présente dans le comprimé.

Non couvert :

- 6 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 3 (goutte), étape 4 (combien), étape 12 (pari-E), étape 16 (pHE), étape 17 (allure), étape 28 (bande)

### genetique-humaine

89 questions posées (34 d'étape, 55 d'exercice, 4 tirage(s) par gabarit) · 89 accords · 0 désaccords · 0 sans réponse · 0,30 $.

Non couvert :

- 4 pari(s) ou question(s) sans option marquée juste dans le moteur (la scène répond : pas de clé à comparer) : étape 2 (victoria), étape 11 (garrod), étape 23 (gautier), étape 25 (nd-1)

## Le coût, lot par lot

| Leçon | Avis | Modèle | Demandes | Pire cas estimé avant l'envoi | Réel | Entrée | Écrit au cache | Lu au cache | Sortie |
|---|---|---|---|---|---|---|---|---|---|
| rlc-libre | solveur | claude-opus-5-5 | 44 | 4,22 $ | 0,32 $ | 53942 | 1726 | 74218 | 20152 |
| rlc-libre | second | claude-sonnet-5-5 | 1 | 0,03 $ | 0,01 $ | 1611 | 1726 | 0 | 389 |
| radioactivite | solveur | claude-opus-5-5 | 65 | 3,17 $ | 0,35 $ | 39350 | 0 | 112190 | 25929 |
| exponentielle | solveur | claude-opus-5-5 | 95 | 4,27 $ | 0,42 $ | 81054 | 1726 | 162244 | 23757 |
| expression-genetique | solveur | claude-opus-5-5 | 62 | 2,78 $ | 0,34 $ | 49807 | 0 | 107012 | 22640 |
| logarithme | solveur | claude-opus-5-5 | 89 | 4,01 $ | 0,40 $ | 63288 | 0 | 153614 | 25597 |
| meiose | solveur | claude-opus-5-5 | 88 | 3,73 $ | 0,33 $ | 37457 | 0 | 151888 | 23958 |
| transformations-non-totales | solveur | claude-opus-5-5 | 78 | 3,48 $ | 0,40 $ | 84010 | 0 | 134628 | 22032 |
| noyaux | solveur | claude-opus-5-5 | 89 | 3,92 $ | 0,48 $ | 83505 | 0 | 153614 | 30055 |
| dipole-rl | solveur | claude-opus-5-5 | 95 | 4,36 $ | 0,56 $ | 97898 | 0 | 163970 | 34900 |
| transmission | solveur | claude-opus-5-5 | 95 | 3,97 $ | 0,38 $ | 39602 | 0 | 163970 | 28474 |
| complexes | solveur | claude-opus-5-5 | 90 | 3,83 $ | 0,40 $ | 83084 | 0 | 155340 | 21422 |
| dipole-rc | solveur | claude-opus-5-5 | 103 | 4,60 $ | 0,57 $ | 107526 | 0 | 177778 | 33483 |
| dosage | solveur | claude-opus-5-5 | 86 | 3,32 $ | 0,40 $ | 83471 | 0 | 148436 | 21547 |
| acides-bases | solveur | claude-opus-5-5 | 87 | 3,72 $ | 0,49 $ | 91892 | 0 | 150162 | 29205 |
| suites | solveur | claude-opus-5-5 | 87 | 3,88 $ | 0,43 $ | 76637 | 0 | 150162 | 25843 |
| genetique-humaine | solveur | claude-opus-5-5 | 58 | 2,41 $ | 0,30 $ | 71128 | 0 | 100108 | 15071 |
| meiose | second | claude-sonnet-5-5 | 2 | 0,05 $ | 0,01 $ | 1805 | 1726 | 1726 | 963 |
| exponentielle | solveur | claude-opus-5-5 | 95 | 4,27 $ | 0,41 $ | 81066 | 0 | 163970 | 23476 |
| logarithme | solveur | claude-opus-5-5 | 89 | 4,01 $ | 0,39 $ | 63320 | 1726 | 151888 | 24353 |
