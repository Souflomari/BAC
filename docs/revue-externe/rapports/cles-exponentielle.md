# Vérification des clés — leçon « exponentielle »

## 1. Bilan

- **Questions posées** : 150 (39 dans la leçon, 111 dans les 14 exercices × 3 tirages), **0 sans réponse**.
- **Accords** : 150 / 150 ; **désaccords** : 0 (0 clé fausse, 0 erreur propre, 0 désaccord par ambiguïté).
- **Questions signalées ambiguës (en accord)** : 8 au total — 1 ambiguïté réelle d’énoncé (`X-exp-trinome-ineq-1-2`) et 7 étapes de leçon dont l’équation ou l’expression du panneau manquait dans le questionnaire exporté (listées aussi en section 5).

## 2. Clés fausses

Aucune.

## 3. Questions ambiguës

- **`X-exp-trinome-ineq-1-2`** (accord, exercice 6, tirage 1, question 2) — L’énoncé demande une valeur approchée à $0{,}01$ près de la plus grande borne finie de $S = [\ln 4, +\infty[$ et fournit « On donne $\ln 2 \approx 0{,}69$, $\ln 3 \approx 1{,}10$, $\ln 5 \approx 1{,}61$ » sans donner $\ln 4$. Un élève sans calculatrice qui utilise la donnée de l’énoncé calcule $2 \times 0{,}69 = 1{,}38$, alors que l’arrondi exact de $\ln 4 \approx 1{,}38629$ à $0{,}01$ près est $1{,}39$ (en accord avec la clé). *Correction minimale* : ajouter $\ln 4 \approx 1{,}39$ dans la liste « On donne… » (ou donner $\ln 2 \approx 0{,}693$).

Questions marquées ambiguës en résolution aveugle par absence de formule dans le questionnaire exporté (toutes en accord avec la clé ; non vérifiables directement sur l’équation affichée, voir section 5) :

- **`L-inequation`** (accord, étape 25, clé `inequation`) : l’inéquation à résoudre manque dans le questionnaire exporté ; seule l’élimination du leurre B (`x < 4 et x > 1/2`) a permis de retenir C (`x < 4`). *Correction minimale (export)* : inclure le bloc formule du panneau dans l’export du questionnaire.
- **`L-systeme`** (accord, étape 26, clé `systeme`) : le système d’équations manque dans l’export ; B (`(3 ; 2)`) a été retenue par élimination de A (faux mathématiquement) et C (confusion $(x;y)/(e^x;e^y)$). *Correction minimale (export)* : inclure le bloc système dans l’export.
- **`L-preuve-tangente`** (accord, étape 36, clé `preuve-tangente`) : la capture montre les courbes $y = \exp(x)$ et $y = x + 1$, mais l’export n’indique pas que la question porte sur le signe de $g'(x) = e^x - 1$ (pour $g(x) = e^x - x - 1$). *Correction minimale (export)* : reprendre le bloc formule/question du panneau dans l’export.
- **`L-bac-sol`** (accord, étape 44, clé `bac-sol`) : l’équation de l’étape 43 manque dans l’export ; elle a été reconstituée via la référence au bac 2021 Sciences expérimentales SN Ex 1 Q1a ($e^{2x} - 4e^x + 3 = 0$, racines $t = 1$ et $t = 3$, donc A). *Correction minimale (export)* : exporter le bloc équation de l’étape 43.
- **`L-bac-ineq`** (accord, étape 46, clé `bac-ineq`) : l’inéquation (sens $\le 0$) manque dans l’export ; déduite de la mention « il est négatif entre elles » et du bac 2021 Q1b, donnant B ($0 \le x \le \ln 3$). *Correction minimale (export)* : exporter le bloc inéquation.
- **`L-bac-2`** (accord, étape 47, clé `bac-2`) : l’équation de l’exercice type manque dans l’export ; seule C ($t^2 - t - 6 = 0$, avec $t > 0$) correspond à un changement de variable valide. *Correction minimale (export)* : exporter le bloc équation.
- **`L-bac-2-ineq`** (accord, étape 49, clé `bac-2-ineq`) : l’inéquation (sens $\le 0$) manque dans l’export ; déduite des bornes proposées, donnant C ($]-\infty, \ln 3]$). *Correction minimale (export)* : exporter le bloc inéquation.

## 4. Je me suis trompé

Aucune.

## 5. Ce que je n'ai pas pu vérifier

- **Questions sans réponse** : aucune (150 / 150 traitées).
- **Écrans de leçon lus** : les 6 étapes marquées « À lire à l’écran » (`cent`, `diag`, `domaine-exp`, `passage`, `pente-hauteur`, `preuve-tangente`) ont été lues sur les captures pré-rendues.
- **Équations/expressions de panneau absentes de l’export** : pour 7 questions de la leçon (`L-inequation`, `L-systeme`, `L-preuve-tangente`, `L-bac-sol`, `L-bac-ineq`, `L-bac-2`, `L-bac-2-ineq`), l’équation, le système, l’inéquation ou l’expression dérivée $g'(x) = e^x - 1$ n’apparaissait pas dans le questionnaire exporté (ni sur la capture de scène pour `preuve-tangente`). Les réponses retenues sont toutes en accord avec la clé, mais le calcul direct à partir de la formule affichée à l’écran de la leçon n’a pas pu être vérifié sans lire les sources. Même remarque mineure sur `L-retour-limite` (étape 38, clé `retour-limite`), où la pose $h = 1/n$ n’était pas imprimée dans le texte exporté bien que le résultat $\ln(1 + h)/h$ soit sans équivoque.
