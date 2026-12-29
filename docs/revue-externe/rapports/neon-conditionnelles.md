# Relecture à l’aveugle — `conditionnelles`

- **Routes relues** : `/pilote/conditionnelles` et `/pilote/conditionnelles/exercices`
- **Base** : commit `e75793a`.
- **Outils automatiques** (une ligne chacun) :
  - `node scripts/pilotes-fuites.mjs --pilote conditionnelles --detail` : `0 signalement(s) (plafond 0)`.
  - `node scripts/pilotes-fuites-ecran.mjs --pilote conditionnelles --base http://localhost:3011` : `0 signalement(s) E1/E2` sur 25 questions lues sur 33 étapes.
  - `node scripts/pilotes-exercices-ruses.mjs --pilote conditionnelles` : `0 signalement(s) R2 à R5, R1 pour information ; R1×2`.
  - `node scripts/pilotes-mouvement.mjs --pilote conditionnelles --base http://localhost:3011` : 33 étapes, 1 défaut (avertissement d’hydratation React à `chargement` sous `next dev`, 0 défaut d’animation).
  - `node scripts/pilotes-captures.mjs --pilote conditionnelles` (1280×800 et 390×844) : 33/33 étapes, 152 images par format.
  - `node scripts/pilotes-exercices-captures.mjs --pilote conditionnelles` (14 tirages à 390×844, 7 tirages à 1280×800) : 0 défaut mesuré (7/7 gabarits).
  - Audit indépendant sur 400 graines par gabarit : 0 incohérence mathématique, 0 entrée `AUTREMENT` incohérente.

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

Aucun défaut à corriger relevé.

## À discuter

1. **Exercice 5 (`independance`)** ([`conditionnelles.js`](../../../web/src/components/pilote/exercices/conditionnelles.js#L229)) — Le gabarit écrit `\${p(A)}=${fr(pA)}$`, `\${p(B)}=${fr(pB)}$` et `\${p(A\\cap B)}=${tI}$`, ce qui produit littéralement `${p(A)}=...$` (accolades externes superflues, mais valides en KaTeX) ; le rendu est propre sur `ex05-t1-enonce.png` et `ex05-t2-enonce.png`. **Correction** : retirer l’antislash et les accolades externes (`$p(A)=...$`) par propreté si le fichier est repris.

## Vérifications visuelles et de fond

- Calculs vérifiés sur l’ensemble des étapes : urne `U10` (`p(R∩N) = 4/10`, `p(N/R) = 4/6`, `p(R/N) = 4/5`), test positif (`1/10`), arbres sans et avec remise (`6/20`, `12/20 = 6/10`, `9/25`), dé puis urnes (`p(R) = 5/12`, `p(U/R) = 3/5`), classe de 20 élèves (`3/5`), sujets 2018 rattrapage (`13/22`, `6/11`, `3/11`, `39/121 ≠ 33/121`, `p(A/B) = 1/2`), 2023 normale (`p(B) = 9/36 = 1/4`, `p(A/B) = 2/3`), 2022 rattrapage (`30`, `p(A/B) = 30/105 = 2/7`, `2/7 = 110/385 ≠ 84/385 = 12/55`), 2025 normale (`14/75 ≠ 15/75`), 2024 normale (`p(A∩B) = 1/21 = 3/63 ≠ 5/63`, `p(A/B) = 1/5`).
- Aucune fuite de réponse avant réponse dans `index.json` (33 étapes) ni sur les captures inspectées à 1280×800 et 390×844 (`01-test`, `02-savoir`, `04-formule`, `07-retour`, `10-arbre`, `12-totales`, `13-rebours`, `14-portes`, `15-rappel`, `16-rien-change`, `17-regle`, `18-produit`, `19-incompatibles`, `22-bac-inter`, `23-bac-copie`, `25-seul-branche`, `26-seul-b`, `27-seul-sachant`, `29-seul-court`, `31-copie`, `32-bac-redige`, `33-fin`).
- Bandes d’animation `03-sachant-revelation-bande.png`, `13-rebours-revelation-bande.png` et `14-portes-revelation-bande.png` : transitions fluides (disparition des boules/branches exclues et fondu vers les trois cas des portes), sans saut ni chevauchement.
- Aucune coupe d’en-tête ni débordement de marge droite observé à 390×844 (les barres fixes apparaissant au milieu des captures `31-copie-avant.png`, `32-bac-redige-fin.png` et `ex05-t1-correction.png` relèvent de l’assemblage `fullPage` lors des captures automatiques, pas du contenu).
- Exercices `ex01` à `ex07` à 390×844 : lisibles, 0 débordement, 0 texte brut, rendu KaTeX correct sur `ex05`. Leçon solide sans défaut grave.

## Décompte

- **Bloquant** : 0
- **À corriger** : 0
- **À discuter** : 1
- **Total** : 1

## Ce que je n’ai pas pu vérifier

- Avertissement d’hydratation React signalé par `pilotes-mouvement` sur `chargement` sous `next dev` (non rejoué en `next start`).
- Concordance mot pour mot des barèmes cités en commentaire dans `produit` (`0,5 point` en 2018 rattrapage et 2025 normale) avec les scans officiels : hors périmètre de cette relecture à l’aveugle.
- Relecture du mouvement limitée aux bandes d’images capturées (`pilotes-captures`).
