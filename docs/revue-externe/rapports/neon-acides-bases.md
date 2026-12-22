# Relecture de `acides-bases` (État d’équilibre, acides et bases)

- **Commit relu** : `ab39db91` (`claude/vibrant-fermi-v1lxj5`)
- **Relecture à l’aveugle** : aucun rapport existant de `docs/revue-externe/rapports/` portant sur cette leçon, aucun fichier `neon-*`, aucun contenu de `docs/revue-externe/etalon/` ni aucune branche `antigravity/correction-*` n’ont été ouverts.
- **Contrôles lancés** : lecture intégrale de `acides-bases-outils.js`, `acides-bases-moteur.js`, `acides-bases-scenes-a.js`, `acides-bases-scenes-b.js`, `acides-bases-scenes-c.js`, `acides-bases-scenes-d.js`, `exercices/acides-bases.js`, `acides-bases.css`, `page.tsx`, `lib/apprentissage-catalogue/acides-bases.ts`, `docs/refonte/specs/acides-bases.md`, `docs/referentiel/pc-pc.yaml`, `pc-svt.yaml` et des transcriptions de `docs/sujets/pc/` (`etat-equilibre.md`, `reactions-acido-basiques.md`, `transformations-deux-sens.md`, `evolution-spontanee.md`, `piles.md`) ; revérification indépendante des calculs chimiques sous Node ; `pilotes-fuites-ecran.mjs --pilote acides-bases --detail` (2 signalements E2 dus aux données d’énoncé, plafond 2) ; 200 tirages par gabarit d’exercice et contrôle des longueurs rendues des QCM ; captures `1280×800` clair (`--mauvaise`, 51/51 étapes, 263 images, 0 erreur console/page) et `390×844` clair (`--sans-bandes`, 51/51 étapes, 142 images, 0 erreur console/page), inspection visuelle d’étapes représentatives, des bandes de mouvement (`qr-monte`, `dilution-sens`, `autoprotolyse`) et des écrans mobiles (`390/`).

## Bloquant

Aucun constat bloquant relevé lors de cette relecture (0 erreur console/page, calculs et citations des sujets nationaux conformes, score final `39 sur 39` sur la capture `390/`).

## À corriger

1. `qr-nom` — **La fiche de vocabulaire cliquable sur l’étape livre la réponse de la question.**  
   Preuve : `web/src/components/pilote/acides-bases-moteur.js` l. 300-305 pose `[[quotient|quotient de réaction]]` juste avant « H₂O est un réactif de l’équation, et pourtant il ne figure pas dans Q_r. Pourquoi ? » (bonne option : « l’eau est le solvant »). Or la fiche `mots.quotient` (l. 1113-1115) écrit explicitement : « ni le solvant ni les solides n’y figurent. »  
   Correction : retirer « ni le solvant ni les solides n’y figurent » de `mots.quotient` ou n’ouvrir ce lien cliquable qu’à l’étape suivante (`qr-valeur`).

2. `exercice ab-k-couples` — **L’option juste contredit la notion d’équilibre dynamique et se repère à sa longueur.**  
   Preuve : `web/src/components/pilote/exercices/acides-bases.js` l. 610 (branche `!grandK`, tirée quand `K < 1`) affiche `[OK] (83 car.) limitée : à l’équilibre, la transformation s’arrête avant l’épuisement des réactifs`, contre `(59 car.) totale : un acide et une base réagissent jusqu’à épuisement` (l. 611) et `(46 car.) nulle : comme K < 1, aucune molécule ne réagit` (l. 613). Sur 200 tirages, l’écart de longueur rendu dépasse systématiquement 24 caractères, et le verbe « s’arrête » contredit le message d’équilibre dynamique de la leçon (`qr-monte`, `dilution-sens`, `ab-k`).  
   Correction : reformuler l’option juste sans « s’arrête » (par exemple « limitée : les réactifs coexistent encore avec les produits ») et rapprocher la longueur des trois options.

3. `exercice ab-distribution` — **Tolérance de lecture graphique très serrée sur l’axe 0–14 à 390 px.**  
   Preuve : `web/src/components/pilote/exercices/acides-bases.js` l. 119-122 et l. 785 : `svgDistribution` trace un axe de 14 unités sur `x1 - x0 = 386` unités dans un `viewBox="0 0 540 270"`, avec une graduation verticale toutes les 1 unité seulement et aucun chiffre au croisement ; la première question demande le `pK_A` (valeurs `3,75`, `3,9`, `4,2`, `4,8`, `4,9`) avec `tol: { abs: 0.2 }`, soit environ `3,8 px` réels sur un écran de 390 px.  
   Correction : élargir la tolérance de lecture graphique (par exemple `abs: 0.35` ou `0.4`) ou afficher un repère vertical au croisement.

4. `page` — **Collage visuel des variables en italique contre le texte suivant dans le panneau et dans les SVG.**  
   Preuve : `web/src/app/pilote/acides-bases/acides-bases.css` l. 32 applique `padding-right: .08em` uniquement à `.ab-copie i`, et non au reste du panneau ni aux `<tspan>` SVG. Constaté sur les captures : `1280/17-dilution-sens-apres.png` (« C’est le passage de *τ*de 4,0 % à 12,0 % »), `1280/36-k-proches-avant.png` (« *K*est inférieur à 1 »), `1280/46-bac-2b-avant.png` (« 2.3 Calculer *τ*(0,5 pt) ») et `1280/51-fin-entree.png` (« *K*dépend de la température ; *τ*dépend de *K*et de *C* »).  
   Correction : étendre le léger espacement à droite aux `i` du panneau et ajouter un fin espacement après les lettres italiques suivies d’un mot dans les chaînes SVG concernées (`acides-bases-scenes-d.js` l. 165 et l. 247).

## À discuter

1. `bac-ed` — **Cohérence d’arrondi dans la ligne affichée de la copie 2022.**  
   Preuve : `web/src/components/pilote/acides-bases-outils.js` l. 387 écrit `[H₃O⁺]_éq = 10⁻³·¹ ≈ 7,9 × 10⁻⁴ mol·L⁻¹ ⇒ Q_r,éq ≈ 1,28 × 10⁻⁵` ; recalculé à partir de la valeur arrondie `7,9 × 10⁻⁴`, on obtient `1,268 × 10⁻⁵` (`1,27 × 10⁻⁵`), alors que `1,28 × 10⁻⁵` provient de `10⁻³·¹` non arrondi (`7,943 × 10⁻⁴`).  
   Correction : écrire `7,94 × 10⁻⁴` ou rappeler que `Q_r,éq` est calculé depuis `10⁻³·¹` non arrondi.

2. `ka-nom` — **Nombre de décimales de `pH` différent pour le même flacon.**  
   Preuve : `web/src/components/pilote/acides-bases-moteur.js` l. 58 formate `phC3 = fr(KA_NOM.phC3, 1)` (`3,4`, affiché l. 574), alors que le même flacon `PH_TRIO[1]` s’affiche `3,40` dans la scène, dans `qr-valeur` et dans `trois-flacons`.  
   Correction : utiliser deux décimales (`3,40`) pour `phC3` afin de garder la même écriture d’une étape à l’autre.

3. `dilution-k` — **Légende « taux d’avancement final *τ* » maintenue pendant l’instant hors équilibre de la dilution.**  
   Preuve : sur `1280/16-dilution-k-avant.png` et `web/src/components/pilote/acides-bases-scenes-a.js` l. 74, la légende des barres indique « taux d’avancement final *τ* » alors que le flacon central affiche `pH 4,40` (instant juste après dilution, hors équilibre, barre encore à `4,0 %` avant de monter à `12,0 %`). À noter aussi la différence de masque de pH vide entre `trio` (`—`, l. 157) et `becher` (`- - , -`).  
   Correction : préciser dans la légende ou en sous-titre que la barre du flacon dilué reste sur l’ancien équilibre avant la remontée, et harmoniser le masque vide entre `trio` et `becher`.

4. `page` — **Deux étiquettes de conceptions approximatives dans le catalogue d’apprentissage.**  
   Preuve : `web/src/lib/apprentissage-catalogue/acides-bases.ts` l. 95 relie « eau solvant écrite dans `$Q_r$` » à `"ab.eau-negligeable"` (qui désigne à `qr-nom`, l. 47, l’erreur inverse « l’eau est trop peu abondante ») ; les lignes 60 (`ho-ph`, option `16,7`) et 118 (« signe de log[HO⁻] perdu ») renvoient à `"ab.ph-concentration"` au lieu d’une erreur de signe.  
   Correction : attribuer des identifiants fidèles au mécanisme d’erreur décrit dans les rétroactions.

## Décompte

- Bloquant : 0
- À corriger : 4
- À discuter : 4
- Total : 8

## Ce que je n’ai pas vérifié

- Non lancés sous Windows : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs` (erreur ESM sur chemin `c:`), `pilotes-exercices.mjs` (chemin Windows dupliqué `C:\C:\Dev\BAC\...`).
- Non exécutés lors du lot : `npx next build`, `npx tsc --noEmit`, `token-gate.mjs`, `contrast-gate.mjs`, `syntaxe-vieux-moteurs.mjs`, `liens-fichiers.mjs`.
- Thème sombre et second essai (`-second-essai.png`) non inspectés visuellement sur `acides-bases` ; captures `1280/` et `390/` inspectées par échantillon représentatif (étapes clés, toutes les scènes `axe`/`trio`/`zoom`/`bac`/`quiz`/`end` et les 3 bandes de révélation), pas l’intégralité des 405 images.
- Les 2 signalements `E2` de `pilotes-fuites-ecran.mjs` (`retour-transfert` « incolore », `q2` « acide benzoïque ») ont été vérifiés manuellement comme données d’énoncé légitimes, non des fuites.
- Non repris en détail : le rendu de la page `/pilote/acides-bases/exercices` dans le navigateur (les exercices ont été contrôlés par tirages Node).
- Remarque de capture : sur `1280/47-bac-2c-avant.png` et `390/32-croisement-avant.png`, la dernière option apparaît légèrement atténuée par l’animation d’entrée au moment du cliché ; cela n’a pas été compté comme défaut sans reproduction figée.
