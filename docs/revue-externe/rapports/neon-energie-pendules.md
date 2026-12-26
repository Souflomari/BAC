# Relecture — `energie-pendules` (L’énergie des pendules)

- **Commit relu** : `0a22961`
- **Routes** : `/pilote/energie-pendules` (40 étapes, 23 questions) et `/pilote/energie-pendules/exercices` (8 gabarits)
- **Méthode** : lecture à l’aveugle du plan (`docs/refonte/specs/energie-pendules.md`), des sources (`outils`, `moteur`, `scenes-a`, `scenes-b`, `autrement`, `exercices`, `css`, pages), recalcul indépendant des constantes et 400 tirages par gabarit, parcours et captures à 1280×800 et 390×844 (dont bandes d’animation).

## Contrôles automatiques (1 ligne par outil)

- `node scripts/pilotes-fuites.mjs --pilote energie-pendules --detail` : `0 signalement(s) (plafond 0)`.
- `node scripts/pilotes-fuites-ecran.mjs --pilote energie-pendules --base http://localhost:3001 --detail` : `0 signalement(s) E1/E2` (2 notes info sur `pc16-l` : E1 `0,2` graduation d’axe seule, E3 `0,4 rad` absent de l’écran).
- `node scripts/pilotes-exercices-ruses.mjs --pilote energie-pendules` : `0 signalement(s) R2 à R5` (`R1×7` info).
- `node scripts/pilotes-mouvement.mjs --pilote energie-pendules --base http://localhost:3001` : `1 défaut(s)` (avertissement d’hydratation React au chargement sous `next dev`, `0` défaut d’étape).
- `node scripts/pilotes-captures.mjs` et `node scripts/pilotes-exercices-captures.mjs` (1280×800 et 390×844) : `40/40` étapes sans blocage ni erreur de page ; exercices sans défaut mesuré (`0` débordement, `0` texte brut, texte ≥ 11 px).
- Audit indépendant (400 tirages × 8 gabarits) : `0` anomalie (aucune réponse égale, aucune option en double, aucune constante fausse vérifiée sur `BAR`, `TOR`, `P19`, `P16`, `P23`, `P25`, `S10`, `Q16`, `R15` et conservation RK4).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

1. **`fin`** — À 1280×800, le sous-titre de la ligne 7 (« ligne au-dessus du sommet : il tourne », `y = 122 + 6 * 82 + 36 = 650`) chevauche le bouton « Rejouer l’étape » en bas à gauche dans `web/src/components/pilote/energie-pendules-scenes-b.js:236-237` (observé sur `40-fin-entree.png`). Réduire le pas vertical (par exemple `y = 122 + i * 74` et sous-titre à `y + 32`) pour dégager la marge inférieure.
2. **`amorti-torsion`, `pc19-a`, `pc19-m`, `pc19-k`, `pc19-b`, `pc16-b`, `pc16-c`, `pc23`, `pc25-em`, `pc25-w`, `sm10-b`, `pc16r`, `vitesse-torsion`, `bac-redige`** — Plusieurs nombres hors citation verbatim de sujet sont écrits à la main dans `web/src/components/pilote/energie-pendules-moteur.js` (l. 191 `0,40² − 0,50²`, l. 336 `0,005 J`, l. 349 `0,05 J`, l. 394 `6,67.10⁻³`, l. 446 `−4.10⁻⁴ J`, l. 530 `0,50 × √10`, l. 534 `2 × 0,05/0,25`, l. 535 `0.32`, l. 538 `0,050 − 0,025`, l. 539 `0.075`, l. 540 `0,3 s`, l. 542-543 `30`, `31`, `34`, l. 546 `2 × 0,040/0,350`, l. 554 `9`, `10/2,4`, l. 558 `6,67.10⁻³`, `0,25²`, l. 559 `0.01`, `0.04`, l. 562 `6,67.10⁻³`, `0,20²`, l. 566 `0,5/(9,80 × 0,30 × 0,5)`, l. 570 `10,8 mJ`, `0,05 × 0,7²`, `0,0108`, l. 571 `0.004`). Interpoler ces valeurs depuis les constantes de `web/src/components/pilote/energie-pendules-outils.js` (`TOR`, `P19`, `P16`, `P23`, `P25`, `S10`, `Q16`, `R15`).
3. **`pc25-em`** — Le message du piège `0.5 * P25.J * 0.04` renvoie à une borne absente de l’axe (« Relis la crête : entre 0,2 et 0,3, chaque petit carreau vaut 0,01. ») dans `web/src/components/pilote/energie-pendules-moteur.js:559`, alors que l’axe vertical de `web/src/components/pilote/energie-pendules-scenes-b.js:176` s’arrête à `v1 = 0.26` et n’étiquette que `0,1`, `0` et `−0,1` (observé sur `31-pc25-em-fin.png`). Étiqueter `0,2` sur l’axe ou reformuler l’indice à partir de `0,1` (« au-dessus de 0,1, chaque petit carreau vaut 0,01 »).

## À discuter

1. **`web/src/components/pilote/energie-pendules-scenes-a.js:18-19`** — Import direct de `posExacte` (`./pendules-outils`) et de `jeuPendule` (`./pendules-scenes-a`), contraire à la règle générale d’`AGENTS.md` (copier-adapter plutôt qu’importer une scène d’une autre leçon), même si `docs/refonte/specs/energie-pendules.md:57` consigne l’acceptation du jeu `pendule`. Décider si l’exception reste actée ou si `jeuPendule` doit être copié localement.
2. **`ep-diagramme-theta` (`web/src/components/pilote/exercices/energie-pendules.js:236-246`)** — La dernière question tire aléatoirement soit l’énergie en `θₘ/2`, soit l’angle où `E_c = E_p`, mais la correction affiche systématiquement les deux lignes (l. 244 et l. 245). Conditionner la ligne affichée au tirage effectivement posé.
3. **`ep-torsion` (`web/src/components/pilote/exercices/energie-pendules.js:114,121-122`)** — En mode degrés, l’énoncé indique « Garde trois chiffres pour les angles en radians », alors que la correction affiche `nb(a, 4)` (quatre chiffres significatifs). Aligner la consigne ou l’arrondi affiché sur trois chiffres significatifs.
4. **`web/src/components/pilote/energie-pendules-moteur.js:519` et `web/src/components/pilote/energie-pendules-scenes-b.js:237`** — `LUES["N·m·rad⁻¹"]` accepte `Nm` comme synonyme (tolérable dimensionnellement, mais `N·m` désigne usuellement un moment) ; à 390×844 sur `40-fin-entree.png`, le sous-titre de la ligne 6 frôle le bord droit sans déborder ; les notations d’unités mêlent point (`.`) et point médian (`·`) hors citations. Resserrer la formulation de la ligne 6, uniformiser le séparateur d’unités et confirmer si `Nm` doit rester accepté pour `C`.

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 4
- **Total** : 7

## Ce que je n’ai pas pu vérifier

- Avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` au chargement sous `next dev` (non rejoué sous `next start`).
- Toutes les combinaisons aléatoires non tirées dans `pilotes-exercices-captures.mjs` (par exemple `ep-tour` en mode `tour`, autres variantes de `ep-diagramme-t` et `ep-demontre`).
- Rendu tactile réel sur téléphone et lecture vocale.
