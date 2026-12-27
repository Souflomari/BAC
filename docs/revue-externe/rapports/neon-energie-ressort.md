# Relecture à l’aveugle : `energie-ressort`

Leçon : `/pilote/energie-ressort` et `/pilote/energie-ressort/exercices` (38 étapes, 7 gabarits d’exercices).
Base : `origin/claude/vibrant-fermi-v1lxj5` (`e75793a`).
Relecture menée en lecture seule, sans ouvrir de rapport existant sur la leçon. Tous les calculs de la leçon et des exercices ont été refaits (script indépendant sur 400 tirages par gabarit, soit 2 800 exercices, 0 écart).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

1. **`svt25-a` → `svt25-b` (fuite de la réponse avant la question, et option seule chiffrée en *X*ₘ)** — Dans [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L426) (l. 426 et l. 434-440), la bonne option de `svt25-a` (« au bord, en *x*_{G} = 0,04 m ») donne déjà l’amplitude *X*ₘ = 0,04 m juste avant `svt25-b` (« à toi de lire *X*_{m} et de calculer », dont le leurre « 12,5 N·m⁻¹ » vise précisément la confusion entre 0,08 m et 0,04 m) ; de plus, seule cette option donne une abscisse non nulle alors que « en face du nombre 10 » ne donne pas de coordonnées.
   **Correction** : écrire « au bord, à l’écart maximal » (et uniformiser les deux autres options sans indiquer de mesure d’abscisse), afin que `svt25-b` reste une vraie lecture sur la figure.

2. **`fin` (flèche de vecteur décalée dans le SVG et marge droite nulle à 390 px)** — Dans [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L41-L46) (l. 41-46) et [`energie-ressort-scenes-b.js`](../../../web/src/components/pilote/energie-ressort-scenes-b.js#L277-L280) (l. 277-280), vérifié à 1280 px et à 390 px (`38-fin-entree.png`), le caractère combinant de vecteur rend « Avec un frottement *f⃗* » avec la flèche déportée sur la fin de « frottement » (`frottement⃗f`), décale légèrement la flèche de `W(F⃗)` à la ligne 2, et le sous-titre de la ligne 1 (« l’énergie rangée dans le ressort ; la masse n’y entre pas ») arrive au bord droit du SVG à 390 px.
   **Correction** : remplacer les flèches Unicode combinantes dans le SVG par un rendu vectoriel ou HTML/KaTeX (comme dans le panneau), et raccourcir ou réduire légèrement les sous-titres pour garder une marge droite à 390 px.

3. **`ed-energie` (390 px : en-tête de panneau coupé et libellés `Ec`/`Epe`/`Em` collés)** — Sur `20-ed-energie-avant.png` à 390 px (étape définie à [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L350) l. 350, par contraste avec `21-ed-fin-avant.png`), la zone supérieure du panneau est coupée à travers la ligne « 07 — L’équation, par l’énergie », le titre « La somme ne change pas » frôle le sous-titre « aucun frottement » et les trois étiquettes `Ec`, `Epe`, `Em` sous les barres se touchent (`EcEpeEm`).
   **Correction** : empêcher la compression verticale de la scène sur les étapes à plusieurs lignes de dérivation + bouton de saut (ou espacer davantage les trois barres), et caler le défilement initial du panneau en haut à 390 px.

## À discuter

1. **`pc15-a` et `er-amorti` (un mot de l’énoncé élimine déjà « périodique »)** — Dans [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L477) (l. 477, sous-titre « frottements fluides ») et [`exercices/energie-ressort.js`](../../../web/src/components/pilote/exercices/energie-ressort.js#L343) (l. 343, « Un liquide le freine. »), la présence d’un frottement écarte d’emblée l’option « périodique » avant même de regarder la courbe (seules « pseudo-périodique » et « apériodique » restent compatibles).
   **Correction** : laisser la mention dans `pc15-a` si elle reprend mot pour mot le sujet de bac, et envisager dans l’exercice généré `er-amorti` soit de remplacer « périodique » par un autre leurre de lecture, soit de poser la question du régime avant d’indiquer que le liquide freine.

2. **Commentaire périmé (« 37 étapes »)** — Dans [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L85) (l. 85), le commentaire annonce `/* ---------- les 10 parties (37 étapes) ---------- */` alors que l’en-tête (l. 6) et le tableau `STEPS` comptent 38 étapes.
   **Correction** : remplacer `37` par `38`.

3. **`frottement-pari` (bandeau précédent brièvement visible en fondu)** — Sur `22-frottement-pari-entree-bande.png` (image 1/6, étape [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L380) l. 380), le bandeau « TOMBÉ EN SM… » de `ed-fin` reste brièvement visible en fondu pendant le passage initial du solide de la gauche vers la droite ; aucun impact sur la question ni sur la réponse.
   **Correction** : passer à l’état de départ de `frottement-pari` sans héritage visible si l’on veut une coupe franche entre les deux parties.

4. **`pc15-a` (coquille « figue 3 » dans la citation)** — Dans [`energie-ressort-moteur.js`](../../../web/src/components/pilote/energie-ressort-moteur.js#L478) (l. 478), la citation porte « de la figue 3 » ; selon la convention du projet, une coquille d’un sujet officiel cité mot pour mot se conserve, donc ce point n’est pas compté comme une erreur.
   **Correction** : vérifier sur le scan officiel lors de la passe dédiée aux étapes `bac-redige` / citations de bac.

## Contrôles automatiques et outils

- `pilotes-fuites.mjs --pilote energie-ressort --detail` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses.mjs --pilote energie-ressort` : 0 signalement R2 à R5 (plafond 0) ; R1×4 pour information.
- `pilotes-fuites-ecran.mjs --pilote energie-ressort --detail` : 0 signalement E1/E2 sur 31 questions lues sur 38 étapes (plafond 0).
- `pilotes-mouvement.mjs --pilote energie-ressort` : 38 étapes parcourues, 1 avertissement d’hydratation React au `chargement` sous `next dev`, 0 défaut d’animation relevé.
- `pilotes-captures.mjs --pilote energie-ressort` : 38/38 étapes capturées (168 images chacune) à 1280×800 et à 390×844 en thème clair ; inspection de l’`index.json` et des écrans clés, bandes d’animation et transitions.
- `pilotes-exercices-captures.mjs --pilote energie-ressort` : 0 défaut mesuré à 390×844 (14 tirages, 7/7 exercices) et à 1280×800 (7 tirages, 7/7 exercices) ; inspection visuelle de `ex04` à `ex07` (dont correction de `ex05`).
- Audit indépendant des formules et des 7 gabarits sur 400 tirages chacun (2 800 exercices) : 0 écart sur les constantes, les clés, les renvois `passer`, `AUTREMENT` (31/31 questions couvertes) et les tolérances.

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 4
- **Total** : 7

## Ce que je n’ai pas pu vérifier

- Thème sombre et second essai (`--mauvaise`) non capturés pour cette passe (captures faites en thème clair à 1280×800 et 390×844).
- Avertissement d’hydratation React au `chargement` sous `next dev` (à ne pas confondre avec une erreur de leçon en production).
- Conformité mot pour mot des énoncés et coquilles de bac (notamment « figue 3 » à `pc15-a`, barèmes et données de `svt25-*`, `pc17-*`, `pc15-*`, `sm23-*` et `bac-redige`) non vérifiée sur les scans officiels à cette étape.
