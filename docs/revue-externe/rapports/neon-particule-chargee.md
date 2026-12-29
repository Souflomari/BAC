# Relecture à l’aveugle : `particule-chargee`

Leçon : `/pilote/particule-chargee` et `/pilote/particule-chargee/exercices` (40 étapes, 7 gabarits d’exercices).
Base : commit `e75793a`.
Relecture menée en lecture seule, sans ouvrir de rapport existant sur la leçon. Tous les calculs et les 7 gabarits d’exercices ont été refaits (script indépendant sur 400 tirages par gabarit, soit 2 800 exercices, 0 écart).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

1. **`sm21` et `sm16-a` (390 px : titre/sous-titre superposés et première ligne du panneau coupée)** — Sur `36-sm21-avant.png` à 390 px (étape [`particule-chargee-moteur.js`](../../../web/src/components/pilote/particule-chargee-moteur.js#L575) l. 575), la zone SVG comprimée superpose le titre « Sujet SM 2021 N, Ex. 5, partie II » et le sous-titre « L = 20 cm · d = 7 cm · α = 30° » tout contre la barre de progression, et coupe horizontalement la première ligne du panneau (« Question 3 (0,5 pt) : « Déterminer la valeur de la… ») sous le séparateur ; sur `33-sm16-a-avant.png` à 390 px ([`particule-chargee-moteur.js`](../../../web/src/components/pilote/particule-chargee-moteur.js#L533) l. 533), la première ligne du panneau (« Dans ce sujet, d est la longueur des plaques et ℓ leur… ») est aussi coupée par le séparateur (alors que `35-sm16-c-avant.png`, sans bouton de saut et avec deux lignes de dérivation, reste propre).
   **Correction** : empêcher la compression verticale du SVG sur les étapes à plusieurs lignes de dérivation et bouton de saut à 390 px, et caler le défilement initial du panneau en haut de la question.

2. **`fin` (390 px : marge droite nulle sur le sous-titre de la ligne 1)** — Sur `40-fin-entree.png` à 390 px ([`particule-chargee-moteur.js`](../../../web/src/components/pilote/particule-chargee-moteur.js#L52) l. 52 et [`particule-chargee-scenes-b.js`](../../../web/src/components/pilote/particule-chargee-scenes-b.js#L36) l. 36), le texte « charge au repos : aucune force ; *q* < 0 : sens opposé à *v⃗* ∧ *B⃗* » arrive au bord droit du SVG sans marge.
   **Correction** : raccourcir légèrement cette ligne (par exemple « au repos : *F* = 0 ; *q* < 0 : sens opposé à *v⃗* ∧ *B⃗* ») ou réduire légèrement sa taille dans le SVG.

## À discuter

1. **Commentaires périmés (« 39 étapes »)** — Dans [`particule-chargee-moteur.js`](../../../web/src/components/pilote/particule-chargee-moteur.js#L6) (l. 6 et l. 104), les commentaires indiquent 39 étapes alors que le tableau `STEPS` en compte 40 (`40 / 40` à l’écran sur `fin`).
   **Correction** : mettre à jour `39` en `40` dans les deux commentaires.

2. **`fin` (accord singulier/pluriel de « faits »)** — Dans [`particule-chargee-moteur.js`](../../../web/src/components/pilote/particule-chargee-moteur.js#L674) (l. 674), la chaîne `Tes paris : ${pv.length} faits.` affiche « 1 faits » si l’élève ne fait qu’un pari (et « 0 faits » s’il n’en fait aucun).
   **Correction** : utiliser `fait${pv.length > 1 ? "s" : ""}`.

## Contrôles automatiques et outils

- `pilotes-fuites.mjs --pilote particule-chargee --detail` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses.mjs --pilote particule-chargee` : 0 signalement R2 à R5 (plafond 0) ; R1×3 pour information.
- `pilotes-fuites-ecran.mjs --pilote particule-chargee --detail` : 0 signalement E1/E2 sur 27 questions lues sur 40 étapes (plafond 0).
- `pilotes-mouvement.mjs --pilote particule-chargee` : 40 étapes parcourues, 1 avertissement d’hydratation React au `chargement` sous `next dev`, 0 défaut d’animation relevé.
- `pilotes-captures.mjs --pilote particule-chargee` : 40/40 étapes capturées (181 images chacune) à 1280×800 et à 390×844 en thème clair ; inspection de l’`index.json`, des écrans clés (sens de la force de Lorentz, main droite, courbures de `lire-trace`, `bac`, `bac-redige`, `sm16-*`, `sm21`, `q1`–`q3`, `fin`) et des bandes d’animation (`couloirs-pari`, `tangente`, `retour`).
- `pilotes-exercices-captures.mjs --pilote particule-chargee` : 0 défaut mesuré à 390×844 (14 tirages, 7/7 exercices) et à 1280×800 (7 tirages, 7/7 exercices) ; inspection visuelle de `ex02`, `ex03`, `ex05`, `ex06` (deux tirages) et `ex07` à 390 px.
- Audit indépendant des constantes, clés, `AUTREMENT`, renvois `passer` et des 7 gabarits sur 400 tirages chacun (2 800 exercices) : 0 écart.

## Décompte

- **Bloquant** : 0
- **À corriger** : 2
- **À discuter** : 2
- **Total** : 4

## Ce que je n’ai pas pu vérifier

- Thème sombre et second essai (`--mauvaise`) non capturés pour cette passe (captures faites en thème clair à 1280×800 et 390×844).
- Avertissement d’hydratation React au `chargement` sous `next dev` (artefact de développement, à distinguer d’un défaut de production).
- Conformité mot pour mot des énoncés, données, figures et barèmes des sujets de bac cités (`bac`, `bac-ed`, `bac-a`, `bac-b`, `bac-redige`, `sm16-*`, `sm21`) non vérifiée sur les scans officiels dans cette relecture.
