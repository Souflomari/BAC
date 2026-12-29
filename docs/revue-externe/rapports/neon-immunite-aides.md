# Relecture à l’aveugle : `immunite-aides`

Base : `d3d7f35` (`origin/claude/vibrant-fermi-v1lxj5`). Relecture en lecture seule (aucune leçon modifiée).

Contrôles automatiques exécutés sur `immunite-aides` :
- `pilotes-fuites.mjs --pilote immunite-aides --detail` : 0 signalement (plafond 0).
- `pilotes-fuites-ecran.mjs --pilote immunite-aides --base http://localhost:3011 --detail` : 0 signalement E1/E2 (plafond 0), 13 questions lues sur 40 étapes (53 s).
- `pilotes-exercices-ruses.mjs --pilote immunite-aides --tirages 300 --detail` : 0 signalement R2 à R5 (plafond 0), R1×2 pour information sur `ex3` (`vih-cycle`) et `ex9` (`dys-schema`).
- `pilotes-mouvement.mjs --pilote immunite-aides --base http://localhost:3011` : 40 étapes, 0 défaut d’animation, 1 avertissement d’hydratation au chargement sous `next dev` (voir « Ce que je n’ai pas vérifié »).
- Captures navigateur (`PW_CHROMIUM_PATH=/usr/bin/google-chrome`, `next dev -p 3011`, thème clair) : leçon 1280×800 (40/40 étapes, 169 images, `--mauvaise`, bandes d’entrée et de révélation), leçon 390×844 (40/40 étapes, 101 images, `--sans-bandes`), exercices 390×844 (18 tirages de 9/9 exercices, 0 défaut mesuré), exercices 1280×800 (9 tirages de 9/9 exercices, 0 défaut mesuré).
- Recalcul indépendant (Node) sur `immunite-aides-outils.js` et 30 tirages par gabarit sur `exercices/immunite-aides.js` : `CHARGE` (25 / 4,6 = 5,435 à 8 semaines ; 52,6 / 25 = 2,104 entre 8 et 24 semaines chez les non vaccinés ; 5,4 / 4,6 = 1,174 chez les vaccinés), `LOTS` (850 / 90 = 9,44 ; 850 / 95 = 8,95), `VIH19` (LT4 940 → 28 ; pic virus 10⁷·²), `VIH18` (LT4 1 150 → 0 ; pic virus 10⁷ à `u = 24`, ~10⁶ vers la semaine 6), 0 anomalie sur 30 tirages × 9 gabarits.

---

## Bloquant

Aucune erreur de science ni mauvaise réponse donnée pour juste n’a été trouvée dans le moteur, les scènes ou les 9 gabarits d’exercices de `immunite-aides`.

---

## À corriger

1. **`bac-redige`** (jeu `vih18`) — Mention « Apparition d’anticorps spécifiques » absente du graphique redessiné.
   - Preuve : [`immunite-aides-scenes-b.js#L78-L81`](../../../web/src/components/pilote/immunite-aides-scenes-b.js#L78-L81) ne place pas la mention « Apparition d’anticorps spécifiques » à la semaine 6 sur le graphique `vih18`, alors qu’elle sert à la ligne 3 de la grille de correction (« des anticorps », [`immunite-aides-moteur.js#L320`](../../../web/src/components/pilote/immunite-aides-moteur.js#L320)) et n’apparaît qu’en toute fin de note sous `<details open>` ([`immunite-aides-moteur.js#L46`](../../../web/src/components/pilote/immunite-aides-moteur.js#L46), [`#L313`](../../../web/src/components/pilote/immunite-aides-moteur.js#L313)), coupée sous la barre de navigation sur 390×844 et estompée en bas de panneau sur 1280×800 (`38-bac-redige-entree.png`).
   - Correction : dessiner la flèche et le repère « Apparition d’anticorps spécifiques » à la semaine 6 directement sur le graphique `vih18`.

2. **Exercice 5 (`vih-vaccin`, question 4)** — Étiquette d’erreur `X.cib` inadaptée au leurre.
   - Preuve : [`exercices/immunite-aides.js#L185`](../../../web/src/components/pilote/exercices/immunite-aides.js#L185) attache `X.cib` (« la cible du VIH mal identifiée », [`#L16`](../../../web/src/components/pilote/exercices/immunite-aides.js#L16)) à l’option « Elles détruisent les virus libres », qui porte sur la cible des **LTc** et non sur celle du VIH.
   - Correction : créer ou utiliser une étiquette correspondant à la cible des LTc (ou `X.hs` si l’on ne souhaite pas ajouter d’étiquette).

3. **Exercice 7 (`aid-choix`, question 1, `CAS[3]`)** — Étiquette d’erreur `X.vacu` inadaptée au cas sans lymphocytes.
   - Preuve : [`exercices/immunite-aides.js#L246`](../../../web/src/components/pilote/exercices/immunite-aides.js#L246) affecte `X.vacu` (« un vaccin cru bon pour tout », [`#L17`](../../../web/src/components/pilote/exercices/immunite-aides.js#L17)) aux options « Un vaccin » et « Un sérum et un vaccin » lorsque `K.r === 3` (bébé né sans lymphocytes), alors que la rétroaction explique « Sans lymphocytes, son corps ne peut pas répondre à un vaccin » (ce n’est pas une erreur de spécificité du vaccin).
   - Correction : remplacer `X.vacu` par une étiquette adaptée (par exemple « vaccin cru actif sans lymphocytes » ou `X.vacs`).

---

## À discuter

1. **`bac-redige`** — Énoncé `<details open>` ouvert par défaut.
   - Preuve : [`immunite-aides-moteur.js#L313`](../../../web/src/components/pilote/immunite-aides-moteur.js#L313) appelle `enonce("red18", true)`. Sur 390×844 et 1280×800 (`38-bac-redige-entree.png`), la citation complète pousse la consigne « Prends une feuille… » et la fin de la note sous le bouton `Écris d’abord`.
   - Correction : fermer l’énoncé par défaut (`enonce("red18")`) afin de garder la consigne et le bouton dégagés sans défilement.

2. **`six-mois-pari`** — Brève apparition de la case pointillée `anticorps` à l’entrée.
   - Preuve : dans [`immunite-aides-scenes-c.js#L62`](../../../web/src/components/pilote/immunite-aides-scenes-c.js#L62), quand `p.q` passe de `0` (étape `behring-pari`) à `1` (`six-mois-pari`), la bande `28-six-mois-pari-entree-bande.png` montre la case pointillée `anticorps` à `0,0 s` puis un fondu vers `?` à `0,3 s` (sans révéler la réponse ensuite).
   - Correction : masquer la case pointillée dès l’initialisation (`efface` sur `q` ou état neutre) si l’on veut éviter ce flash à l’entrée.

---

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 2
- **Total** : 5

---

## Ce que je n’ai pas vérifié

- **Documents officiels du bac** : les citations mot pour mot, les courbes redessinées et les écarts déjà signalés par la leçon (940 vs 900 en 2019 N, 4 000/6 vs 8 000/8 en 2018 N, « presque 5 fois » vs 5,4 en 2019 N, 10⁶ vs 10⁷ à la semaine 6 en 2018 R) n’ont pas été vérifiés sur les PDF officiels dans cette relecture à l’aveugle (travail prévu séparément).
- **Avertissement d’hydratation** : `pilotes-mouvement.mjs` a relevé 1 message `A tree hydrated but some attributes of the server rendered HTML didn't match the client properties` au chargement sous `next dev` ; non retesté sur une compilation de production.
- **Thème sombre** : non capturé (seul le thème clair a été vérifié).
- **Porte globale `scripts/verif-commit.sh` / `pilotes-exercices.mjs`** : non exécutée pour cette branche seule, car `pilotes-exercices.mjs` ignore `--pilote` et dépasse 10 min sur les 81 leçons ; sur ce socle commun `d3d7f35`, les 22 premiers contrôles de `verif-commit.sh` et les 5 contrôles rapides de `batterie-locale.mjs` ont déjà été passés, et les 9 gabarits de `immunite-aides` avaient passé `pilotes-exercices.mjs` (2 700 tirages).
- **Relecture par un enseignant** : non réalisée.
