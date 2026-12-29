# Relecture — `transformations-non-totales`

- **Commit relu** : `ab39db91` (branche `claude/vibrant-fermi-v1lxj5`, branche de relecture `antigravity/relecture-transformations-non-totales`)
- **Relecture à l’aveugle** : aucun rapport existant, aucun rapport `neon-*`, aucun dossier `etalon/` et aucune branche `antigravity/correction-*` n’ont été ouverts.
- **Vérifications exécutées** : lecture intégrale du moteur, des outils, des quatre fichiers de scènes, de la feuille CSS, du composant de page, de la page d’exercices, des 10 gabarits d’exercices et du catalogue d’apprentissage ; audit de calculs indépendants sous Node (constantes, pH, `τ`, `α`, `S22`, `S23`, `S21`, `S12`, série figée `SERIE_DEFAUTS = []`, `VERIF_MODELE`, 1 000 tirages × 10 gabarits sans piège accepté ni rejet d’un arrondi à deux chiffres significatifs) ; `fuzz-exos.mjs` (500 tirages/gabarit, 0 plantage) ; `check-exos-len.mjs` (80 tirages) ; contrôle des citations bac (2012, 2020, 2021, 2022, 2023) dans `docs/sujets/pc/` et des capacités dans `docs/referentiel/pc-{pc,sm,svt}.yaml` ; `pilotes-fuites-ecran.mjs --pilote transformations-non-totales --detail` (0 signalement E1/E2 sur 38 questions / 52 étapes) ; captures `1280x800` (52/52 étapes, 261 images, 0 blocage, 0 erreur page) et `390x844` (52/52 étapes, 143 images, 0 blocage, 0 erreur page).

## Bloquant

Aucun bloquant relevé.

## À corriger

- `bac-conclure` — **Espaces multiples repliés dans le `<text>` SVG de la copie 2022.**
  Dans `web/src/components/pilote/transformations-non-totales-outils.js` L284 et L286, `COPIE[1]` contient `"      "` entre `*x*_{max} = *C*_{a} *V*` et `*x*_{f} = ...`, et `COPIE[3]` contient `"   soit"`. Le moteur SVG replie ces espaces en une seule espace : sur les captures `1280/46-bac-conclure-apres.png` et `390/46-bac-conclure-apres.png`, la ligne 2 de `1.2` se lit `x_max = C_a V x_f = [H₃O⁺]_f V = 10⁻pH V` (qui ressemble à un produit `V x_f`), et la ligne 4 se lit `≈ 1,6 × 10⁻² soit 1,6 %` sans virgule.
  *Correction* : séparer les deux égalités par ` ; ` (ou deux éléments `<text>` distincts / `xml:space="preserve"`), et ajouter une virgule avant `soit`.

- `q1` — **Dénominateur non parenthésé dans l’écriture en ligne de la copie fautive.**
  Dans `web/src/components/pilote/transformations-non-totales-moteur.js` L51 (`QUIZ[0]`) et L431 (texte de `q1`), on affiche `τ = C / [H₃O⁺] = 5 × 10⁻² / 7,9 × 10⁻⁴ ≈ 63` (visible sur `1280/49-q1-avant.png`). Sans parenthèses autour de `7,9 × 10⁻⁴`, la priorité opératoire donne `(5 × 10⁻² / 7,9) × 10⁻⁴ ≈ 6,3 × 10⁻⁷`, alors que `COPIE[3]` L286 parenthèse bien `(5 × 10⁻²)`.
  *Correction* : écrire `5 × 10⁻² / (7,9 × 10⁻⁴)` sur la scène `quiz` et dans le texte de `q1`.

- `page` — **Étiquettes SVG à `22px` sur mobile (~8,6 px réels à 390 px).**
  Dans `web/src/app/pilote/transformations-non-totales/transformations-non-totales.css` L42, L45 et L46, `.tn-s`, `.t-sous` et `.t-tick` sont fixées à `22px` dans un `viewBox` de largeur `1000`, sans règle `@media (max-width: 639px)`. Sur `390/04-deux-flacons-avant.png`, `390/19-curseur-ph-entree.png`, `390/38-dilution-pari-avant.png` et `390/46-bac-conclure-apres.png`, ces textes (sous-titres de scène, graduations d’axes, note de la loupe, `C` et `pH` de `barres`, mot `copie` de `bac`) sont très petits (~8,6 px réels).
  *Correction* : relever ces tailles (ou resserrer la zone utile du `viewBox`) sous `@media (max-width: 639px)` pour viser au moins 10 à 11 px réels sur téléphone.

- `double-fleche` et `equilibre` — **Le trait de rappel de « `4 %` » coupe le point rouge du tic 43.**
  Dans `web/src/components/pilote/transformations-non-totales-scenes-b.js` L149 et L248, la ligne verticale `palierK` (abscisse `GX1 - 20`, de `Y(pal + 3.6) - 2` à `Y(pal) - 8`) traverse directement le point du tic 43 (`n = 6`), comme le montrent `1280/30-double-fleche-avant.png` et `1280/31-equilibre-apres.png`.
  *Correction* : déplacer l’étiquette « `4 %` » et son trait de rappel dans la marge droite ou au-dessus d’un tic dégagé de la courbe.

- `exercice 4` (`tnt-tableau`, q0) et `exercice 8` (`tnt-equilibre`, deux questions) — **Options justes nettement plus longues et justifiées que les leurres.**
  Après suppression du balisage LaTeX (`check-exos-len.mjs` sur 80 tirages et `fuzz-exos.mjs` sur 500 tirages) :
  - `web/src/components/pilote/exercices/transformations-non-totales.js` L199 (`tnt-tableau`, q0) : bonne option de `41` car. (`CV - x_f : l’acide a perdu ce qui a réagi`) contre `24` (`x_f : la quantité formée`) et `27` (`CV : l’acide n’a pas changé`).
  - L329 (`tnt-equilibre`, « Au palier, le nombre d’ions A⁻… ») : bonne option de `57` car. (`changent : certains redeviennent AH, d’autres apparaissent`) contre `16` (`ont tous disparu`) et `43` (`sont toujours les mêmes, rien ne réagit plus`).
  - L331 (`tnt-equilibre`, « On laisse évoluer un système… ») : bonne option de `37` car. (`ne change pas : le palier est atteint`) contre `24` (`diminue, jusqu’à valoir 0`) et `25` (`augmente, jusqu’à valoir 1`).
  *Correction* : équilibrer la longueur et la présence d’explication entre la bonne réponse et les distracteurs de ces trois questions (en réservant idéalement le « pourquoi » à la rétroaction).

- `page` — **Deux étiquettes de conception inadaptées dans le catalogue d’apprentissage.**
  Dans `web/src/lib/apprentissage-catalogue/transformations-non-totales.ts` :
  - L63 (`hcl-zoom`) : l’option `"50"` (qui teste le réflexe « moitié-moitié ») est étiquetée `"tnt.equilibre-fige"` (définie dans `graphe-transversal.ts` L283 comme « molécules figées ou vitesses nulles »).
  - L78 (`q1`) : l’option `"aucune erreur : le calcul est juste"` (accepter `τ ≈ 63`) est étiquetée `"tnt.limitee-rien"` (définie dans `graphe-transversal.ts` L279 comme « limitée = presque rien / grande part = totale »).
  *Correction* : étiqueter ces deux options `"aucune"` ou leur attribuer des identifiants dédiés.

## À discuter

- `bronsted` — **Passage de l’étiquette « `H⁺` » sur un disque d’eau pendant l’animation.**
  Dans `1280/07-bronsted-revelation-bande.png` (image 3/6, à `0,6 s`), le proton en vol et son étiquette `H⁺` traversent le bord supérieur d’un disque gris de décor (`eaux` `[455, 190, 40]`, `transformations-non-totales-scenes-b.js` L170).
  *Correction* : décaler légèrement ce disque ou atténuer son opacité pendant l’arc de transfert.

- `couples-eq` — **Répétition immédiate du couple `H₃O⁺/H₂O` à l’étape précédente.**
  L’étape `eau-base` (`transformations-non-totales-moteur.js` L157) écrit explicitement `couple H₃O⁺/H₂O` dans la raison de la deuxième ligne de dérivation, juste avant `couples-eq` (L163) qui demande « Les deux couples de cette réaction sont… ». Rien ne fuit sur l’écran de `couples-eq` (`1280/11-couples-eq-avant.png`), mais l’indice date de l’étape immédiatement précédente.
  *Correction* : décider si ce rappel immédiat est voulu comme guidage ou retirer la mention `couple H₃O⁺/H₂O` de la raison de `eau-base`.

- `fin` — **Accord féminin pluriel sans nom explicite.**
  Dans `transformations-non-totales-moteur.js` L495 (captures `1280/52-fin-entree.png` et `390/52-fin-entree.png`), le bilan affiche `« Vérifie » réussies du premier coup : 33 sur 33.` sans le nom `Questions`.
  *Correction* : écrire `Questions « Vérifie » réussies du premier coup :`.

- `page` — **Interlettrage des italiques, ternaire mort et note de source 2012.**
  `transformations-non-totales.css` ne prévoit pas de `padding-right` sur `<i>`, ce qui resserre visuellement `V et`, `V se` et `τ est` dans les panneaux et rétroactions (`1280/46-bac-conclure-apres.png`, `1280/49-q1-avant.png`). Dans `transformations-non-totales-scenes-b.js` L236, `- (w0 % 10 === 0 ? 0 : 0)` est sans effet. Enfin, dans `quasi-totale` (`transformations-non-totales-moteur.js` L336), « son calcul donne `τ ≈ 0,99` » renvoie au calcul attendu du corrigé (la valeur `0,99` ne figure pas dans l’énoncé transcrit dans `docs/sujets/pc/transformations-deux-sens.md` L55).
  *Correction* : ajouter un léger `padding-right` sur les italiques de variable si souhaité, supprimer le ternaire mort, et vérifier si la formule « son calcul donne » est assez explicite.

## Décompte

- Bloquant : **0**
- À corriger : **6**
- À discuter : **4**
- Total : **10**

## Ce que je n’ai pas vérifié

- Non lancés sous Windows natif : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs` (erreur de protocole ESM sur `c:`), `pilotes-exercices.mjs` (chemin dupliqué `C:\C:\Dev\BAC\...`).
- Thème sombre non capturé (seul le thème clair a été capturé en `1280x800` et `390x844`).
- Toutes les bandes de mouvement n’ont pas été ouvertes image par image (ont été inspectées : `deux-flacons`, `bronsted`, `transfert`, `attendre`, `qui`, `vitesses`, `hcl-zoom`, `sens` et `dilution-pari`).
- Les exercices générés n’ont pas été rendus dans le navigateur (vérification effectuée hors navigateur par `fuzz-exos.mjs`, `check-exos-len.mjs`, un contrôle Node sur 1 000 tirages et la lecture intégrale du code).
