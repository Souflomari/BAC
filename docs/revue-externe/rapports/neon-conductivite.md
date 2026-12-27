# Relecture à l’aveugle : `conductivite`

Route : `/pilote/conductivite` et `/pilote/conductivite/exercices`. Base : commit `e75793a`.

**Aucun défaut bloquant ni à corriger** relevé sur le fond scientifique, les conversions d’unités (`mol·L⁻¹` ↔ `mol·m⁻³`), les clés de réponse, l’absence de fuite avant question, les animations ou le rendu à 390 px et 1280 px. Les calculs du moteur (`conductivite-outils.js`, `conductivite-moteur.js`, dont le barème `0,75 + 0,5 + 0,5 = 1,75` de `bac-redige` et le suivi `S10`) et des 6 gabarits (`exercices/conductivite.js`, vérifiés sur 50 tirages par gabarit) sont exacts. Les boutons `SAUT` (`savoir-unite`, `savoir-tau`, `bac-conc`) et le rendu de `₍ₐᵩ₎` (`bac-ions`) s’affichent proprement à 390 px. Deux points mineurs restent à discuter.

## Outils lancés (résumé en une ligne)

- `pilotes-fuites --pilote conductivite --detail` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses --pilote conductivite` : 0 signalement R2 à R5 (plafond 0), 0 R1.
- `pilotes-fuites-ecran --pilote conductivite` : 0 signalement E1/E2 (plafond 0), 12 questions lues sur 30 étapes.
- `pilotes-mouvement --pilote conductivite` : 30 étapes, 1 défaut (`chargement` : avertissement d’hydratation React propre à `next dev`, aucune erreur d’animation ni de scène).
- `pilotes-captures --pilote conductivite` : 30 étapes sur 30, 115 images à 1280×800 et 115 images à 390×844 (thème clair).
- `pilotes-exercices-captures --pilote conductivite` : 12 tirages (6 exercices) à 390×844 et 6 tirages à 1280×800, 0 défaut mesuré.

## Bloquant

Aucun.

## À corriger

Aucun.

## À discuter

1. **Exercice 5 (`cd-suivi`, question c)** — *Donnée `λ(NH₄⁺)` absente et justification cinétique sur un leurre.* Dans [`exercices/conductivite.js`](../../../web/src/components/pilote/exercices/conductivite.js#L208), le tirage `NH₃ + H₃O⁺ → NH₄⁺ + H₂O` ne fournit pas `λ(NH₄⁺)` dans l’énoncé (la leçon `monte` apprend que `H₃O⁺` est le meilleur ion conducteur, mais l’exercice n’est pas entièrement autonome) ; à la ligne 222 ([`exercices/conductivite.js`](../../../web/src/components/pilote/exercices/conductivite.js#L222)), le leurre « `la réaction est de plus en plus lente` » invoque la vitesse plutôt qu’un bilan d’ions, ce qui reste un piège classique mais contraste un peu avec les deux autres formulations. *Correction :* ajouter `λ(NH₄⁺)` (ou rappeler `λ(H₃O⁺) > λ(NH₄⁺)`) pour ce tirage si l’on veut rendre la fiche autonome.
2. **`bac-baisse`** — *Étiquette `HCO₂⁻` tardive pendant la révélation.* Dans [`conductivite-scenes-b.js`](../../../web/src/components/pilote/conductivite-scenes-b.js#L52), le seuil d’affichage `w > 125` fait que la barre rose de `HCO₂⁻` reste muette pendant la majorité de l’animation de `2600 ms` (elle apparaît vers 85 % de la course, à `w = 147,4`). *Correction :* afficher l’étiquette `HCO₂⁻` à côté de la barre ou abaisser légèrement le seuil (avec une taille réduite) si l’on veut nommer l’ion formé plus tôt dans le mouvement.

## Ce que je n’ai pas pu vérifier

- Avertissement d’hydratation React signalé par `pilotes-mouvement` à `chargement` (lié au mode développement `next dev`, non testé en build de production).
- La fin complète de la barre `HCO₂⁻` dans `bac-baisse` (`21-bac-baisse-revelation-bande.png` s’arrête à `1,5 s` sur les `2,6 s` de l’animation ; le code confirme `147,4 > 125` en fin de course).
- La conformité mot pour mot des énoncés cités (`PC 2010 N`, `PC 2013 R`, `PC 2015 N`, `PC 2019 N`) par rapport aux scans officiels (hors portée de cette relecture à l’aveugle).
- Le thème sombre, les navigateurs hors Chromium et les écrans réels hors 390×844 et 1280×800.

## Décompte

- Bloquant : **0**
- À corriger : **0**
- À discuter : **2**
- Total : **2**
