# Relecture indépendante — `ondes-progressives`

- **Commit relu** : `ffa2053e` (`claude/vibrant-fermi-v1lxj5`)
- **Routes relues** : `/pilote/ondes-progressives` (32 étapes) et `/pilote/ondes-progressives/exercices` (6 gabarits, 60 tirages chacun)
- **Outils exécutés** : `pilotes-captures.mjs` à `1280x800` (avec `--mauvaise` et bandes de 6 images en mouvement réel, 165 images) et à `390x844` (90 images), `pilotes-fuites-ecran.mjs --detail` (`0 signalement`, plafond `0`, 18 questions lues), contrôle rendu `/exercices` à `1280x800` et `390x844` (`0` débordement / erreur KaTeX / erreur console), 60 tirages par gabarit via `CATALOGUE` et recalcul indépendant des valeurs de `ondes-progressives-outils.js`.

## Bloquant

- `exercice 6` — Contresens dans l’énoncé de Q1 (`web/src/components/pilote/exercices/ondes-progressives.js`, l. 446-450, forme 1 du gabarit `ondes-deux-trajets`) : l’énoncé demande « Le retard $\tau$ de la seconde sur la première vaut… » alors que la seconde onde se propage dans le liquide à célérité $V_2 > V_1$ (plus rapide que la première dans l’air) ; elle arrive donc en avance sur la première, et l’expression comptée juste $\tau = L\left(\frac{1}{V_1} - \frac{1}{V_2}\right) > 0$ est le retard de la **première sur la seconde** (la rétroaction du leurre l. 449 contredit d’ailleurs Q1 : « Tu as pris le retard de l’onde la plus rapide sur la plus lente »). Corriger Q1 en « Le retard $\tau$ de la première onde (air) sur la seconde (liquide) vaut… » (ou inverser les indices $V_1$ et $V_2$).
- `ce-qui-voyage` — Fuite par vote majoritaire à deux axes (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 170-174 ; capture `03-ce-qui-voyage-avant.png`) : les trois options sont « une perturbation, et de l’énergie » (juste), « de la matière, et de l’énergie » (faux) et « une perturbation, sans énergie » (faux), de sorte que l’intersection des deux composantes majoritaires (`une perturbation` 2/3 × `et de l’énergie` 2/3) désigne mécaniquement la bonne réponse sans raisonnement physique. Casser la croix 2×2 en reformulant un leurre (par exemple « de la matière, entraînée avec la bosse » ou « uniquement de l’énergie, sans déformation de la corde »).
- `exercice 5` — Fuite par vote majoritaire à deux axes sur Q1 et Q2 (`web/src/components/pilote/exercices/ondes-progressives.js`, l. 377-383, forme 1 du gabarit `ondes-oscillo`) : en Q1, les options croisent « du même côté » (2/3) × « à des distances différentes » (2/3) = bonne réponse ; en Q2, elles croisent « entre le premier et le second microphone » (2/3) × « entre le début d’une salve et le début de l’autre » (2/3) = bonne réponse. Remplacer au moins un leurre par question afin qu’aucune intersection de segments majoritaires ne reconstitue la bonne réponse.
- `ruban-pari`, `mots.celerite` — Nombres écrits à la main dans le moteur au lieu d’être exportés depuis `ondes-progressives-outils.js` (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 151 et 570) : `fr(4, 1)` remplace `fr(LONG, 1)` sur `ruban-pari`, et les valeurs historiques `1738`, `332 m·s⁻¹` et `0 °C` sont codées en dur dans `mots.celerite` sans figurer ni être sourcées dans `ondes-progressives-outils.js`. Remplacer `fr(4, 1)` par `fr(LONG, 1)` et exporter les constantes sourcées de l’expérience de 1738 depuis `ondes-progressives-outils.js`.

## À corriger

- `exercice 3` — Trois étiquettes d’erreur déclarées dans `erreurs` ne sont jamais émises (`web/src/components/pilote/exercices/ondes-progressives.js`, l. 221, gabarit `ondes-relation` ; 0/60 tirages, absentes du corps du gabarit) : `"pente de la photo lue comme mouvement"`, `"retard pris de M vers la source"` et `"M oscille sans fin"`. Retirer ces étiquettes orphelines de `erreurs` ou les brancher sur les leurres correspondants.
- `colladon-pari` — Collision texte/dessin en mouvement réel (`web/src/components/pilote/ondes-progressives-scenes-a.js`, l. 396 ; capture `11-colladon-pari-revelation-bande.png`, images 2 à 6) : l’étiquette rouge `son dans l’eau` (`text-anchor="end"`, `x = clamp(xw - 12, 260, 860)`, `y = 432`) est barrée par la tige noire et la cloche (`x = 170`) pendant tout le début de la propagation. Décaler son ancrage (par exemple `text-anchor="start"` ou borne minimale `x >= 300`, ou placement sous la cloche) pour qu’elle ne croise jamais la tige.
- `q1`, `q2`, `q3` — En-tête de copie non conforme à la règle B6 (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 69-71 ; capture `29-q1-avant.png`) : le bandeau des trois copies du bilan affiche « `Une copie` » au lieu de « `Une copie imaginée` » alors qu’il s’agit de copies synthétiques. Remplacer `"Une copie"` par `"Une copie imaginée"` dans `copieEl` (l. 70).
- `montage` — Collision typographique entre `τ` italique et le mot suivant (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 88, 96 et 378 ; capture `20-montage-apres.png`) : dans « Pour que *v* = *d*/*τ* soit juste », `em()` n’insère l’espace très fine `\u200a` qu’avant un espace littéral après `</i>`, ce qui échoue quand `</i>` est suivi de `</span>` (fermeture de `<span class="nw">`), si bien que `d/τ` touche `soit` (`d/τsoit`). Étendre la règle d’insertion de `\u200a` dans `em()` au motif `</i></span> `.
- `montage`, `oscillo`, `bac2-tau`, `bac2-l`, `bac2-num` — Incohérence romain/italique sur les points et les variables (`web/src/components/pilote/ondes-progressives-scenes-b.js`, l. 79, 104, 106 ; `ondes-progressives-moteur.js`, l. 112, 218, 230, 309, 333, 419, 444-445, 448, 488, 617 ; captures `08-celerite-avant.png`, `16-glisse-M-fin.png`, `20-montage-apres.png`, `21-oscillo-apres.png`, `26-bac2-tau-avant.png`) : les microphones `M₁` et `M₂` sont en italique dans les scènes SVG alors que `E`, `S`, `M` et le panneau sont en romain ; à l’inverse, les variables `v`, `t`, `τ`, `L`, `d` apparaissent en romain droit dans plusieurs sous-titres et commentaires du moteur. Composer `M₁` et `M₂` en romain dans `ondes-progressives-scenes-b.js` et mettre les grandeurs `v`, `t`, `τ`, `L`, `d` en italique dans les sous-titres et commentaires.
- `bac`, `bac2-tau` — Énoncé long repoussant les options hors écran et libellé trop serré sur mobile (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 421-427 et 450-455 ; `ondes-progressives-scenes-b.js`, l. 98 ; captures `24-bac-avant.png`, `26-bac2-tau-avant.png`, `390/26-bac2-tau-avant.png`) : à `1280x800`, le bloc de citation masque entièrement les options de réponse tant que l’élève ne fait pas défiler le panneau ; à `390x844`, `schéma non à l’échelle` affleure le haut de `M₂`. Alléger ou replier l’énoncé pour que la question et ses options tiennent à l’écran, et remonter légèrement `schéma non à l’échelle`.
- `exercice 1` — Vote majoritaire partiel sur l’amorce des options (`web/src/components/pilote/exercices/ondes-progressives.js`, l. 123-126, forme 1 du gabarit `ondes-nature`) : 2 options sur 3 commencent par `mécanique` pour le son et 2 sur 3 par `longitudinale :` pour le ressort, ce qui révèle déjà la moitié de la classification par fréquence. Varier les amorces des trois options pour supprimer ce biais.

## À discuter

- `bac-ed` — Sept lignes de dérivation passives consécutives et anomalie de capture à `1280x800` (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 439-446 ; captures `25-bac-ed-fin.png` et `390/25-bac-ed-fin.png`) : la rédaction enchaîne 7 lignes `deriv` sans aucun choix intermédiaire de l’élève (règle B3), et la 6ᵉ ligne (`v = 0,85 / (2,5 × 10⁻³)`) reste blanche dans `25-bac-ed-fin.png` à `1280x800` bien qu’elle soit dans le DOM (`index.json`) et visible à `390x844`. Scinder la rédaction en deux étapes ou y insérer une question (expression littérale ou conversion) et vérifier le rendu de la 6ᵉ ligne au défilement rapide sur grand écran.
- `son` — Déséquilibre de longueur sur un leurre (`web/src/components/pilote/ondes-progressives-moteur.js`, l. 210-212 ; capture `06-son-avant.png`) : le troisième choix (« longitudinale dans l’eau, transversale dans l’air », 49 caractères) est presque quatre fois plus long que `longitudinale` et `transversale`. Aligner les trois options sur un gabarit court comparable.
- `ou-pari`, `celerite`, `photo-pari`, `sens` — Mention « temps ralenti 5 fois » conservée sur des photographies figées (`web/src/components/pilote/ondes-progressives-scenes-a.js`, l. 86-90 ; `index.json` l. 673, 800) : la légende `échelle verticale dilatée 20 fois · temps ralenti 5 fois` s’affiche aussi sur les scènes d’instantanés fixes où aucun mouvement ne se joue. Masquer « · temps ralenti 5 fois » lorsque la scène représente une photo figée.

---

## Compte et limites de la vérification

- **Compte** : 14 constats — 4 bloquants, 7 à corriger, 3 à discuter.
- **Non vérifié** :
  - Thème sombre (`--theme sombre`) non capturé.
  - Contrôles incompatibles avec Windows natif non lancés : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/liens-fichiers.mjs --porte`.
  - Sources externes des textes verbatim des sujets 2022 N et 2024 R non confrontées aux PDF officiels.

## Suite donnée par la séance de finitions (14 décembre)

Avant d'être confié au correcteur (ADR 0052), chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) : options et gabarits lus, captures à 1280 px de `bac`, `bac-ed` et `montage`, à 390 px de `bac2-tau`, et bande de révélation de `colladon-pari`. La correction est le commit ef9c9a8 (branche `correction/op-neon`), reprise ici. La séance a relu le diff et regardé `bac` à 1280 px avant réponse.

**Bloquants**
- **exercice 6 (forme 1)** : confirmé et corrigé. C'était une erreur de science : V₂ > V₁, donc la seconde onde arrive en avance.
  - Q1 dit désormais « le retard de l'onde dans l'air sur l'onde dans le liquide ». Q3, la correction et les rétroactions disent la même chose.
  - En plus : la croix de Q1 (1/V₁ en premier × signe moins) est cassée.
- **ce-qui-voyage** : confirmé et corrigé. Le leurre devient « de la matière, sans énergie » ; le vote par morceaux désigne désormais un leurre.
- **exercice 5** : confirmé et corrigé. Q1 et Q2 ont chacune un leurre qui change deux morceaux.
- **ruban-pari, fiche célérité** : confirmé et corrigé.
  - `fr(LONG, 1)` remplace la valeur en dur.
  - L'expérience de 1738 (Académie des sciences, 332 m·s⁻¹ à 0 °C) est tirée de `CANON` dans les outils. Sa source, unique et secondaire, est notée en commentaire.

**À corriger**
- **exercice 3** : confirmé et corrigé. Les trois étiquettes jamais émises sont retirées ; sur 200 tirages par exercice, les étiquettes déclarées sont exactement celles émises.
- **colladon-pari** : confirmé et corrigé. « son dans l'eau » passe sous le front et ne croise plus la tige (bande de révélation, à 1280 et 390 px).
- **q1–q3, « Copie imaginée »** : écarté, B6 ne l'exige pas.
- **montage** : reproduit et corrigé. L'espace fine manquait quand `</i>` était suivi de `</span>` ; `ix()` la pose maintenant.
- **italiques** : confirmé et corrigé. M₁ et M₂ sont en romain dans les scènes, comme les autres points ; les grandeurs sont en italique.
- **bac, bac2-tau** : confirmé et corrigé.
  - L'énoncé cité, intact, passe dans un bloc « L'énoncé du sujet ». Il est replié à partir de 900 px de large, ouvert au téléphone.
  - À 1280 px, la question et ses options tiennent à l'écran.
  - **Choix à valider par le propriétaire :** replié, l'énoncé n'est lu que si l'élève le déplie, alors que la question renvoie à « la question 2 ».
  - « schéma non à l'échelle » ne touche plus M₂ à 390 px.
- **exercice 1** : confirmé et corrigé. Les amorces des options varient, et le leurre du ressort devient un transport de matière.

**À discuter**
- **bac-ed** : la 6ᵉ ligne blanche est écartée, car non reproduite. La passivité de l'étape est écartée aussi : B6 en fait l'exemple commenté.
- **son** : confirmé et corrigé. Le 3ᵉ leurre devient « variable selon le milieu ».
- **« temps ralenti 5 fois »** : confirmé et corrigé. La mention est masquée sur les photos figées, sauf pendant une révélation où le temps passe.

**Contrôles du correcteur sur ef9c9a8**
- next build ; pilotes-parcours 32/32 à 1280 et à 390 ; pilotes-fuites 0.
- pilotes-regles vert, avec une cible non atteinte, `bac-ed`, déjà présente.
- pilotes-exercices sans défaut sur 1 800 tirages ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- Le masquage de « ralenti » sur `celerite`, `photo-pari` et `sens` à la capture.
- `bac` avec l'énoncé déplié à 1280 px.
- Les bandes de `ce-qui-voyage`, `son`, `bac` et `bac2-tau`.
