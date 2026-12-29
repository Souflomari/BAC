# Relecture à l’aveugle : `immunite-reponse`

Base : `d3d7f35` (`origin/claude/vibrant-fermi-v1lxj5`). Relecture en lecture seule (aucune leçon modifiée).

Contrôles automatiques exécutés sur `immunite-reponse` :
- `pilotes-fuites.mjs --pilote immunite-reponse --detail` : 0 signalement (plafond 0).
- `pilotes-fuites-ecran.mjs --pilote immunite-reponse --base http://localhost:3011 --detail` : 0 signalement E1/E2 (plafond 0), 16 questions lues sur 38 étapes (49 s).
- `pilotes-exercices-ruses.mjs --pilote immunite-reponse --tirages 300 --detail` : 0 signalement R2 à R5 (plafond 0), R1×2 pour information sur `ex3` (`rep-anticorps`, paires d’options partageant l’attaque « Rien : ils » ou « Elles »).
- `pilotes-mouvement.mjs --pilote immunite-reponse --base http://localhost:3011` : 38 étapes, 0 défaut d’animation, 1 avertissement d’hydratation au chargement sous `next dev` (voir « Ce que je n’ai pas vérifié »).
- Captures navigateur (`PW_CHROMIUM_PATH=/usr/bin/google-chrome`, `next dev -p 3011`, thème clair) : leçon 1280×800 (38/38 étapes, 167 images, `--mauvaise`, bandes d’entrée et de révélation), leçon 390×844 (38/38 étapes, 99 images, `--sans-bandes`), exercices 390×844 (18 tirages de 9/9 exercices, 0 défaut mesuré), exercices 1280×800 (9 tirages de 9/9 exercices, 0 défaut mesuré).
- Recalcul indépendant (Node) sur `immunite-reponse-outils.js` et 30 tirages par gabarit sur `exercices/immunite-reponse.js` : `CLONES` (24 éléments, 2 étoiles aux indices 8 et 21), `TRANSFERT` (23 / 2,5 = 9,2 ≈ « environ neuf fois plus »), `DEUXFOIS` (LTc 500 → 4 890 ; anticorps 550 → 1 150 ; virus ≤ 0,2 vers j 12 puis j 5,7), `POUMONS` (LTc max 280 × 10³ au jour 6), `ASLO` (LB max 14 000, plasmocytes max 14 000, ASLO max 3 060), `INTERLEUKINES` (50, 50, 105, 710, 1 010), 0 anomalie sur 30 tirages × 9 gabarits.

---

## Bloquant

Aucune erreur de science ni mauvaise réponse donnée pour juste n’a été trouvée dans le moteur, les scènes ou les 9 gabarits d’exercices de `immunite-reponse` (sous réserve de la vérification de la graduation `0` du document de 2016 normale sur le PDF officiel, signalée ci-dessous).

---

## À corriger

1. **`sav-cmh`** — Fuite de la réponse par la fiche du mot `macrophage` avant réponse.
   - Preuve : [`immunite-reponse-moteur.js#L143`](../../../web/src/components/pilote/immunite-reponse-moteur.js#L143) affiche le lien cliquable `[[macrophage|macrophage]]` dans la consigne avant la question « Sur quoi le pose-t-il ? », et [`immunite-reponse-moteur.js#L342`](../../../web/src/components/pilote/immunite-reponse-moteur.js#L342) définit `mots.macrophage` par « Une grande cellule qui avale et digère les microbes. Elle en montre des morceaux sur son CMH de classe II. », ce qui donne directement la bonne option (« Sur son propre CMH, de classe II »). Confirmé sur la capture `02-sav-cmh-avant.png` où `macrophage` apparaît souligné en pointillés.
   - Correction : retirer le lien `[[macrophage|macrophage]]` à l’étape `sav-cmh`, ou retirer la mention « sur son CMH de classe II » de la fiche `mots.macrophage`.

2. **`bac-redige`** (jeu `poumons`) — Graduation logarithmique étiquetée `0` à la place de `10⁰ = 1`.
   - Preuve : [`immunite-reponse-scenes-c.js#L75-L77`](../../../web/src/components/pilote/immunite-reponse-scenes-c.js#L75-L77) trace l’axe gauche `virus dans le sang (UA)` avec un pas uniforme en exposants (`Y(2 * i)`) mais l’étiquette `["0", "10²", "10⁴", "10⁶"]`, et [`immunite-reponse-outils.js#L48`](../../../web/src/components/pilote/immunite-reponse-outils.js#L48) place le jour 7 en `[7, 0]` sur `Y(0)`. Deux décades sous `10²` correspondent à `10⁰ = 1` et non à `0` (`log₁₀(0)` n’existe pas). Confirmé visuellement sur `36-bac-redige-entree.png` (1280×800 et 390×844).
   - Correction : étiqueter la base `10⁰` (ou `1`) avec coupure d’axe si la charge devient nulle, ou ajouter une mention explicite si la notation `0` reproduit littéralement le graphique du sujet officiel de 2016 normale.

3. **Exercice 6 (`rep-lots`, question 1)** — Étiquette d’erreur `X.lu` inadaptée au leurre `LT + (LB + LT)`.
   - Preuve : [`exercices/immunite-reponse.js#L215`](../../../web/src/components/pilote/exercices/immunite-reponse.js#L215) attache `X.lu` (« résultat mal lu ») à l’option `LT` + `LB + LT`, alors que le tableau de l’énoncé ne contient aucun résultat (seulement les cellules injectées) et que la rétroaction explique l’absence de LB dans le lot LT (`X.lblt`, « LB et LT échangés »).
   - Correction : remplacer `X.lu` par `X.lblt` (ou créer une étiquette correspondant à la confusion sur le rôle des LB).

4. **Exercice 4 (`rep-lyse`, question 2, `CAS[0]`)** — Étiquette d’erreur `X.uni` contraire à l’erreur du leurre.
   - Preuve : [`exercices/immunite-reponse.js#L146`](../../../web/src/components/pilote/exercices/immunite-reponse.js#L146) attache `X.uni` (« un anticorps ou un lymphocyte cru bon pour tout ») à l’option « Intacte : seul ${s} fait agir des LTc », qui traduit l’erreur inverse (croire qu’un seul virus peut déclencher des LTc, et non qu’un LTc agit contre n’importe quel virus).
   - Correction : remplacer `X.uni` par une étiquette fidèle au piège (par exemple une lecture trop étroite du tableau sur le seul virus de l’énoncé).

---

## À discuter

1. **`bac-redige`** — Énoncé `<details open>` ouvert par défaut.
   - Preuve : [`immunite-reponse-moteur.js#L313`](../../../web/src/components/pilote/immunite-reponse-moteur.js#L313) appelle `enonce("poumons", true)`. Sur 1280×800 (`36-bac-redige-entree.png`), la consigne « Prends une feuille… » est partiellement masquée sous le bouton `Écris d’abord` ; sur 390×844, la barre basse recouvre la question du sujet au premier affichage.
   - Correction : fermer l’énoncé par défaut (`enonce("poumons")`) afin que la consigne et le bouton restent lisibles sans défilement.

2. **`deuxieme-pari` / `deux-courbes`** — Espacement vertical serré entre les deux cadres du graphique.
   - Preuve : [`immunite-reponse-scenes-c.js#L63-L65`](../../../web/src/components/pilote/immunite-reponse-scenes-c.js#L63-L65) place la ligne `0, 5, 10, 15, 20 jours` du cadre supérieur juste au-dessus du titre `seconde infection, même virus` (`y0 = 330` en haut, `y1 = 424` en bas). Sur `28-deux-courbes-avant.png`, les deux blocs restent lisibles mais se frôlent.
   - Correction : augmenter légèrement l’écart vertical entre les deux cadres.

---

## Décompte

- **Bloquant** : 0
- **À corriger** : 4
- **À discuter** : 2
- **Total** : 6

---

## Ce que je n’ai pas vérifié

- **Documents officiels du bac** : les citations mot pour mot, les courbes redessinées et les barèmes (en particulier la graduation `0` de 2016 normale) n’ont pas été comparés aux PDF officiels dans cette relecture à l’aveugle (travail prévu séparément).
- **Avertissement d’hydratation** : `pilotes-mouvement.mjs` a relevé 1 message `A tree hydrated but some attributes of the server rendered HTML didn't match the client properties` au chargement sous `next dev` ; non retesté sur une compilation de production (`next build` + `next start`).
- **Thème sombre** : non capturé (seul le thème clair a été vérifié).
- **Porte globale `scripts/verif-commit.sh` / `pilotes-exercices.mjs`** : non exécutée pour cette branche seule, car `pilotes-exercices.mjs` ignore `--pilote` et dépasse 10 min sur les 81 leçons ; sur ce socle commun `d3d7f35`, les 22 premiers contrôles de `verif-commit.sh` et les 5 contrôles rapides de `batterie-locale.mjs` (`pilotes-exercices-ruses --porte`, `pilotes-fuites --porte`, `pilotes-paris --porte`, `plafonds-cliquet --porte`, `liens-fichiers --porte`) ont déjà été passés, et les 9 gabarits de `immunite-reponse` avaient passé `pilotes-exercices.mjs` (2 700 tirages).
- **Relecture par un enseignant** : non réalisée.
