# Relecture de /pilote/integration-parties (tour 1)

Commit relu : 6e0984f. Décompte : 2 bloquants, 28 à corriger, 8 à discuter (plusieurs points recoupent la lecture « écran » et la lecture « exercices »).

## Bloquants

1. **encadrer-pari** — « Ta table ne donne aucune primitive de f » pour f(x) = 5/(1 + x²) est faux en SM (arctan au programme : K = 5 arctan 2 ≈ 5,53574). Preuve : moteur l. 320 ; plan l. 333 (« En PC et SVT, aucune formule ne donne de primitive de f »), §9.3 point 6. Correction : rétablir « En PC et SVT, aucune formule du programme ne donne de primitive de f », ou une fonction sans primitive élémentaire (e^{−x²} sur [0 ; 2]).
2. **exercice 3** (variante K = ∫₁^e (1 − ln x)² dx = 2e − 5) — trois leurres sur quatre ont une valeur étrangère à l'erreur nommée. « crochet seul » affiche e − 1 (devrait être −1) ; « signe » affiche 2e + 5 (devrait être 3 − 2e) ; « le 2 de u′ perdu » affiche 2e − 3 (devrait être e − 3 ; 2e − 3 = G(1) mal évalué). Preuve : exercices l. 349-351. Correction : Q([[-1, UN]]), Q([[-2, EXP(1)], [3, UN]]), Q([[1, EXP(1)], [-3, UN]]).

## À corriger

- **volume-calc** : « = π[x²/2]₀⁴ = 8,00π u.v. » au lieu de 8π (moteur l. 431, TN sans décimales). Écrire TN(T.RAC.k, 0) ou ent().
- **sm-double** : « ^e » brut dans « ∫₁^e x ln x dx = (1 + e²)/4 » (moteur l. 556). Utiliser INT(1, "e", …).
- **bilan** : « le résultat avec l'autre choix t'a surpris » dit à qui a parié « donne 1, aussi vite » (réponse 0) ; pour 0 : « le chemin plus difficile avec l'autre choix t'a surpris » (moteur l. 667).
- **chaine-fin** : la rétroaction renvoie à « la partie 2 » alors que la partie affichée est « 03 — Défaire un produit » (moteur l. 263).
- **choix-pari** : la bande rouge ∫(x²/2)eˣ n'a pas de légende (scènes-a l. 157-160). Ajouter l'emplacement 1.
- **moyenne-ineg** : la figure écrit « longueur 2 » avant la question ; la bonne option, la plus longue, reprend les trois étiquettes ; le leurre « 1 ≤ K ≤ 5 » n'attrape plus l'oubli de la longueur (scènes-a l. 202-204 ; moteur l. 344-346).
- **dessous** : « Il reste l'étage du dessous » (moteur l. 179) et les options « le tout moins la bande » / « le tout plus la bande » (l. 191-193) réduisent la question à e − (e − 1).
- **empiler** (téléphone 390 px) : exposants et indices des sous-titres de scène illisibles (scènes-a l. 137, 154, 188).
- **ipp-nom** : « l' » séparé de son nom en fin de ligne (moteur l. 203 et 332).
- **dessous** : le retour du leurre e/2 dit « produit des intégrales » ; c'est le produit des primitives (moteur l. 193).
- **chaine-fin** : le retour du leurre e − 1 offre deux causes ; seule « tu as perdu le 2 » donne e − 1 (moteur l. 263).
- **retour-rectangle** : « la région entre la courbe et l'axe des ordonnées » n'est pas bornée ; « …l'axe des ordonnées et la droite y = 1 » ; le leurre : « …l'axe des abscisses et la droite x = e » (moteur l. 308-309).
- **moyenne-ineg** : la borne haute du leurre « bornes de x » est calculée par ENC.M − ENC.m ; calculer a(b − a) et b(b − a) dans outils.js, pour le texte et le contrôle B3.
- **sav-test** : conditions k ≠ 0 et n ≠ −1 absentes (scènes-a l. 45).
- **exercice 3** : variante (ln x)² : le leurre « ln 1 lu 1 » (e − 3) place l'erreur dans H(1) ; elle est dans le crochet (l. 324).
- **exercice 4** : \dfrac{2}{-1}\int x e^{-1x} (k = −1), « e^{kx} » non rempli (l. 396-397) ; étiquette « signe à la première intégration » manquante (l. 409, 430, 439) ; \dfrac{2}{2} (k = 2) ; l'intégrale qui reste dite ∫2x e^{kx} est fausse ; l'étiquette « primitive de e^{kx} … » s'affiche brute au bilan.
- **exercice 1** : v(x) = \dfrac{1}{-2}e^{-2x} (l. 126) ; v(x) = x² − 1x (l. 135) ; « $(x)$ dérivé donne $1$ » (l. 123).
- **exercice 7** : étiquette « volume laissé en u.v. » manquante (l. 636-642) ; unit non mélangé.
- **exercice 3** : variante (ln x)² : l'énoncé donne e − 2 et la question 2 le redemande (l. 334, 337) ; la question 2 doit porter sur ∫₁^e 2 ln x dx = 2 (leurres 1, 0, −2).
- **exercice 4** : correction de x² e^{kx} sans le crochet, ni la seconde intégration, ni le report 2/k (l. 418-421).
- **exercice 2** : correction de (αx + β)e^{kx} sans crochet ni intégrale restante (l. 218) ; étiquette « e^{kx} » brute au bilan (l. 168, 191).
- **exercice 5** : l'énoncé ne définit ni m, ni M, ni a, ni b (l. 497-500) ; trois familles sur cinq ne sont jamais tirées, toutes les fonctions tirées sont décroissantes (l. 470-495).
- **exercice 6** : variante α < 0 : seule la bonne option porte la justification (l. 537) ; leurre « f(α) = 0 » sans donnée dans l'énoncé (l. 533, 544) ; variante (b) : « est majorée » donne la réponse (l. 558-562) ; titre « Une inégalité par le signe de l'intégrale » donne la méthode (l. 515).
- **exercice 8** : titre donnant la méthode (l. 661) ; correction sans u, v′, crochet (l. 702) ; « ^{3} » brut en cm³ (l. 703) ; famille √(x e^{−x}) : deux leurres négatifs s'éliminent d'eux-mêmes (l. 668).

## À discuter

- ln-pari : pendant le pli, la courbe de ln se replie, la région grise reste en place.
- volume-nom : le disque « de face » garde un rayon fixe pendant le balayage (scènes-a l. 473).
- cm3 : la figure est un carré plat, pas un cube (scènes-a l. 256-264).
- chaine : l'intégrale et le choix de u, v′ ne sont que dans le titre de scène (moteur l. 246).
- dessus : le leurre « −e » n'attrape rien ; la courbe en pointillés n'est pas nommée.
- sm-inegalite : scène vide, options coupées à 1280×800.
- bilan : « 6 sur 6 » compte q1 à q3 présentées comme « Réponds ».
- sm-double : le bouton « Passer à la suite → » n'annonce pas qu'il saute la partie SM.
- exercice 5 : leurre « f n'a pas de primitive donnée par la table » faux pour 1/x, √x, ln(1 + x) ; leurre m/M vide (l. 471, 473-474, 493, 496).
- sm-double : « Utile pour tous : … » est une lecture de trois sujets, pas une règle (moteur l. 544).
- exercice 1 : le leurre « aucune intégration par parties possible » est le seul en phrase (l. 151).
- exercices 2 et 4 : ordre et forme des sommes exactes (−e + 3, \dfrac{-1}{2}).
- exercice 7 : correction sans primitive ni crochet ; $cm^{3}$ en italique (l. 628, 629, 645, 691).

## Ce qui n'a pas été vérifié

Écran : second essai et révélation après deux erreurs (sauf à dessous) ; animations en thème sombre ; révélations de q1 à q3 image par image ; autres choix de pari ; curseur de ln-curseur hors e et 2 ; les 8 exercices (seule la première page de l'exercice 1) ; science et histoire (Ibn al-Haytham) ; contraste et accessibilité clavier.

Science : citation Katz (Mathematics Magazine 68 (3), 1995, p. 168) ; citations d'examens comparées aux transcriptions de docs/sujets/maths/ et non aux scans ; positions des étiquettes et ellipses 3D ; exercices lus et tirés au hasard, vérificateur pilotes-exercices.mjs non exécuté ; routage de profileHTML et catalogue ; l'appartenance de arctan au programme SM repose sur la bible (A3) et le plan, pas sur le texte officiel.

Exercices : huit gabarits relus au commit 6e0984f, au moins vingt tirages chacun, répartition sur 3000 graines pour les exercices 5 à 8 ; aucune bonne réponse fausse. Non vérifié : accord fin de la notation avec la leçon ; appartenance au programme de cos, sin (exercice 1) et arctan ; rendu KaTeX ; poids de tirage de l'en-tête face au plan ; textualité des citations de sujets.

## Vérification, tour 1

Relecture au commit 98e0007 ; corrections par-dessus.

- retour-rectangle : option et rétroaction disent « la région entre la courbe, les deux axes et la droite y = 1 » (région fermée).
- titres de scène au téléphone : la règle `tspan[font-size] { font-size: 0.7em }` vise aussi `.t-titre`.
- exercice 3 : leurres négatifs (crochet seul, signe) remplacés par « G(1) mal évalué » (2e − 3) et « G(e) mal évalué » (4e − 5) ; au plus un leurre négatif par tirage.
- exercice 2 : l'intégrale qui reste s'écrit `lePrime \times pv` (plus de « 2½ »).
- dessous : rétroaction du leurre e/2 reformulée (une primitive de x par une primitive de eˣ).
- exercice 8 : intégrale qui reste mise entre parenthèses quand elle commence par un moins.
- exercice 4 : parenthèses du report seulement si l'intégrale a plusieurs termes.
- exercice 5 : pour les fonctions croissantes, le leurre « m et M intervertis » devient une majoration seule.
- Non traités : bilan q1 à q3 « Réponds » et bouton « Passer à la suite → » de sm-double (à discuter, inchangés).
