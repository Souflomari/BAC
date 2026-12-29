# Relecture — `dipole-rc`

- **Commit relu** : `ab39db91` (branche `claude/vibrant-fermi-v1lxj5`, branche de relecture `antigravity/relecture-dipole-rc`)
- **Relecture à l’aveugle** : aucun rapport existant, aucun rapport `neon-*`, aucun dossier `etalon/` et aucune branche `antigravity/correction-*` n’ont été ouverts.
- **Vérifications exécutées** : lecture intégrale du moteur, des outils, des quatre fichiers de scènes, de la feuille CSS, du composant de page, de la page d’exercices, des 15 gabarits d’exercices, des 3 exercices « sur le document » (`Ex1.tsx`, `Ex2.tsx`, `Ex3.tsx`, `Courbe.tsx`, `calculs.ts`) et du catalogue d’apprentissage ; audit indépendant de tous les calculs sous Node (constantes `TAU`, `I0`, `U63`, `U37`, `I_TAU`, `T_FAUX37`, `T_HALF`, `DQ_Q0`/`DQ_Q1`/`iQ`, `U_10`, `EE_12`/`EE_24`, `S22`, `S21`, `S18`, `S25`, 1 000 tirages × 15 gabarits sans piège accepté ni rejet d’un arrondi à trois chiffres significatifs) ; `fuzz-exos.mjs` (500 tirages/gabarit, 0 plantage) ; `check-exos-len.mjs` (80 tirages, 0 signalement après suppression du LaTeX) ; contrôle des citations bac (2018, 2019, 2021, 2022, 2025) dans `docs/sujets/pc/rc-charge.md` et du décalage des capacités SVT dans `docs/referentiel/pc-{pc,sm,svt}.yaml` ; `pilotes-fuites-ecran.mjs --pilote dipole-rc --detail` (1 signalement E1 attendu à `bac-C`, plafond 1, pour « montrer que `C = 50 µF` », + 1 info à `bac-2c`) ; captures `1280x800` (56/56 étapes, 283 images, 0 blocage, 0 erreur page) et `390x844` (56/56 étapes, 160 images, 0 blocage, 0 erreur page).

## Bloquant

- `curseurs` — **Contradiction à l’écran à l’entrée de l’étape : `u_C(τ) = 15,2 V` affiché alors que `E = 12 V` et que la courbe montre `7,6 V`.**
  Dans `web/src/components/pilote/dipole-rc-moteur.js` L636–637, la fonction `note()` appelée à l’initialisation de `CTL.rc` lit `sc.p.R`, `sc.p.C` et `sc.p.E` alors que la scène `courbe` est encore en transition depuis l’étape précédente `influence-E` (où `E = 24 V`). Sur les captures `1280/35-curseurs-entree.png` et `390/35-curseurs-entree.png`, la courbe et le curseur indiquent `E = 12 V` et `7,6 V`, tandis que la note sous le bouton affiche `τ = RC = 2,2 s ; u_C(τ) = 15,2 V.`
  *Correction* : dans `note()`, lire les valeurs directement depuis les curseurs (`CRANS_R[+I.r.value]`, `CRANS_C[+I.c.value]`, `CRANS_E[+I.e.value]`), jamais depuis `sc.p`.

## À corriger

- `page` — **Description `metadata` copiée de la leçon `noyaux`.**
  Dans `web/src/app/pilote/dipole-rc/page.tsx` L24–25, la propriété `metadata.description` décrit la leçon sur les noyaux : `« D’où vient l’énergie des noyaux : E = mc², le défaut de masse, l’énergie de liaison, la courbe d’Aston, le bilan d’une réaction, la fission et la fusion, puis deux sujets du bac. »`
  *Correction* : remplacer ce texte par une description exacte du dipôle RC.

- `page` — **La fonction `pct` n’insère aucune espace insécable.**
  Dans `web/src/components/pilote/dipole-rc-moteur.js` L544, `pct` remplace `' '` par `' '` (espace ASCII ordinaire dans les deux motifs, au lieu de `\u202f` avant `%` et `\u00a0` avant les unités) et conserve encore le mot `dés` issu de la leçon sur la radioactivité.
  *Correction* : utiliser `\u202f` avant `%` et `\u00a0` avant les unités, et retirer `dés`.

- `leyde`, `verif-ident` et `tangente` — **Mots français accentués partiellement mis en italique par `ix()`.**
  Dans `web/src/components/pilote/dipole-rc-moteur.js` L77, l’expression régulière `IXRE` utilise `\b` sans drapeau Unicode `/u`. En JavaScript, `é` n’est pas un caractère de mot `\w`, ce qui provoque la mise en italique de la lettre `R` dans `Réaumur` (visible sur `1280/05-leyde-apres.png`, L154 : `<i>R</i>éaumur`) et dans `Résous` (L301, L335, L336).
  *Correction* : remplacer les bornes `\b` par des assertions Unicode (`(?<![\p{L}\p{N}_])` et `(?![\p{L}\p{N}_])`) avec le drapeau `/gu`.

- `page` — **Étiquettes SVG à `22px` sur mobile (~8,6 px réels à 390 px).**
  Dans `web/src/app/pilote/dipole-rc/dipole-rc.css` L42, L47 et L48, `.rc-s`, `.t-sous` et `.t-tick` sont fixées à `22px` dans un `viewBox` de largeur `1000`, sans relèvement `@media (max-width: 639px)`. Sur `390/14-permanent-apres.png`, `390/35-curseurs-entree.png` et `390/48-bac-R-avant.png`, les sous-titres de scène et graduations d’axes sont rendus à environ `8,6 px` réels.
  *Correction* : relever ces tailles (ou resserrer le `viewBox` utile) sous `@media (max-width: 639px)` pour viser au moins 10 à 11 px réels sur téléphone.

- `exercice 5` (`rc-equation`), `exercice 6` (`rc-solution`), `exercice 10` (`rc-regimes`), `exercice 11` (`rc-influence`) et `exercice 14` (`rc-bac`) — **Dix libellés `erreur` utilisés dans les tirages sont absents de `ex.erreurs`.**
  Repéré par `fuzz-exos.mjs` (500 tirages/gabarit) dans `web/src/components/pilote/exercices/dipole-rc.js` :
  - L312 (`rc-equation`) : manque `"préfixe non converti"`.
  - L352 (`rc-solution`) : manquent `"E/R pris pour l’amplitude"` et `"préfixe non converti"`.
  - L493 (`rc-regimes`) : manquent `"2τ pris pour la durée du régime transitoire"` et `"u_C dépasse E"`.
  - L526 (`rc-influence`) : manquent `"τ = fin de la charge"` et `"37 % lu sur une montée"`.
  - L650 (`rc-bac`) : manquent `"RC multiplié au lieu de divisé"`, `"signe perdu"` et `"i part de zéro"`.
  *Correction* : compléter le tableau `erreurs` de ces cinq gabarits pour qu’il couvre exactement tous les libellés émis par `gen()`.

## À discuter

- `allumage` — **La lampe s’allume avant que l’interrupteur `K` touche la borne `(1)`.**
  Dans `1280/03-allumage-revelation-bande.png` (image 1/6, `0,0 s`), la lampe rayonne déjà en rouge alors que le levier pivote encore en l’air (`dipole-rc-scenes-a.js` L222–223 : `w = clamp(K, 0, 1)` devient positif dès que `K > 0`).
  *Correction* : n’activer l’éclat de la lampe qu’une fois le contact établi (par exemple `K >= 0.95` ou `K >= 1.95`).

- `energie-pari` — **Les pointillés horizontaux effleurent les étiquettes `15,8 mJ` et `63,4 mJ`.**
  Dans `dipole-rc-scenes-b.js` L206, `setT(q.t, X(q.u) - 16, Y(e) - 4)` place la ligne de base des étiquettes trop près des tirets horizontaux, comme le montre `1280/40-energie-pari-apres.png`.
  *Correction* : remonter ces étiquettes de 6 à 10 unités (par ex. `Y(e) - 12`).

- `page` — **Étiquettes du catalogue d’apprentissage et finitions mineures de texte.**
  Dans `web/src/lib/apprentissage-catalogue/dipole-rc.ts` L178 (`rc-droite-dudt`), `"pente prise pour RC"` est rattachée à `"rc.pente-lue"` (confusion pente / ordonnée à l’origine) plutôt qu’à une confusion `1/(RC)` vs `RC` ; à L234 (`rc-bac`), `"τ lu à 37 % ou à la moitié"` regroupe deux erreurs distinctes sous `"rc.tau-moitie"`. Par ailleurs, dans `dipole-rc-moteur.js` L581, « `« Vérifie » réussies du premier coup` » omet le nom `Questions` ; dans `exercices/dipole-rc.js` L191 et L399 figurent deux petites redondances (`${"$q$"}` et `${charge ? "La solution est" : "La solution est"}`).
  *Correction* : affiner ces deux étiquettes de catalogue, écrire `Questions « Vérifie » réussies du premier coup` et nettoyer les deux expressions dans `exercices/dipole-rc.js`.

- `oscillo` — **Nom `R` absent sur le schéma de branchement de l’oscilloscope.**
  Dans `1280/43-oscillo-apres.png` (`dipole-rc-scenes-a.js` L153), la résistance n’est pas nommée sur le schéma alors que la question et le sous-titre parlent de `R`, `A` et `B`.
  *Correction* : ajouter l’étiquette `R` au-dessus ou au centre du rectangle de résistance dans la vue `oscillo`.

## Décompte

- Bloquant : **1**
- À corriger : **5**
- À discuter : **4**
- Total : **10**

## Ce que je n’ai pas vérifié

- Non lancés sous Windows natif : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs` (erreur de protocole ESM sur `c:`), `pilotes-exercices.mjs` (chemin dupliqué `C:\C:\Dev\BAC\...`).
- Les exercices générés et les trois exercices « sur le document » (`Ex1.tsx`, `Ex2.tsx`, `Ex3.tsx`) n’ont pas été rendus ni manipulés dans le navigateur (`exercices-document-balayage.mjs` non lancé ; contrôle effectué par lecture complète du code, `fuzz-exos.mjs`, `check-exos-len.mjs` et vérification Node sur 1 000 tirages).
- Thème sombre non capturé (seul le thème clair a été capturé en `1280x800` et `390x844`).
- Toutes les bandes de mouvement n’ont pas été ouvertes image par image (ont été inspectées : `allumage`, `flash`, `permanent`, `i-decharge`).
