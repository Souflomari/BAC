# Rapport 22 — Vérification de la correction du dosage (PR 20, commit `accb273f`)

> Relecture indépendante de la reprise faite d'après le rapport 20, en lecture du code seulement (pas de
> rendu navigateur : les largeurs KaTeX et la géométrie à 390 px restent à contrôler à l'écran).
> Lignes : fichiers de la branche `antigravity/dosage`, sous `web/src/components/pilote/`
> (M = `dosage-moteur.js`, A = `dosage-scenes-a.js`, B = `dosage-scenes-b.js`, O = `dosage-outils.js`,
> X = `exercices/dosage.js`, S = `web/scripts/apprentissage-gen/spec-dosage.mjs`).

**Bilan.** Sur les 33 points du rapport 20 : 21 corrigés sans réserve, 8 corrigés avec un défaut à côté
(n° 1, 2, 6, 9, 13, 27, 29, 31), 4 pas vraiment corrigés (n° 10, 20, 25, 26). Aucun bloquant ne reste.
Restent 16 points à corriger et 6 à discuter. Chimie : rien de faux.

## À corriger

1. **`ca`** : la bonne réponse est la seule en notation scientifique (« 6,0 × 10⁻² » contre « 0,17 » et « 0,10 », M l.320–322). → même notation pour les trois.
2. **`dilution`** : la bonne réponse est la seule en décimal (« 4,80 » contre deux puissances de dix, M l.514–516). → même notation.
3. **`etiquette`** (n° 20) : deux options sur trois affichent déjà « C₀·M ≈ 499 g·L⁻¹ » (M l.532–533, X l.633–634). → faire choisir d'abord la valeur parmi trois valeurs calculées, puis la conclusion.
4. **`avant-E`** (n° 1) : avec `reac: 0`, les 4 HO⁻ versés ne sont dessinés nulle part (A l.282–285) : l'image montre « aucun HO⁻ libre », la bonne réponse. → dessiner les 4 jetons versés dans une rangée neutre.
5. **`bande`** (n° 6) : la bande recouvre la graduation « 4 » de l'axe des pH (B l.247–252). → la décaler ou la poser sous l'axe.
6. **`bande`** : « vire entre 0,1 à 3,7 mL », « dès 0,1 à 3,7 mL » (M l.482–484). → « entre 0,1 et 3,7 mL ».
7. **`allure`** : le pH-mètre affiche « 2,99 » (A l.299) quand le texte dit « 3,0 » (M l.349). → un seul arrondi.
8. **`question`** : « ce que 12 mL n'avaient pas touché » (M l.204) alors que l'élève a versé 11,95 mL. → la valeur des outils.
9. **Tangentes de `dos-lecture`** (n° 10) : l'écart `err` entre la médiane et E est calculé, jamais contrôlé (O l.165, X l.97). → rejeter les tirages où `err > 0,1`, ou ajuster la pente.
10. **`fin`** (n° 27) : « Tes paris », « À revoir » et la liste piège par piège affichent des underscores bruts (M l.738–743). → passer ces chaînes par `ix`.
11. **`bac`, catalogue** (n° 31) : le leurre « Calculer V_BE = C_A·V_A / C_B » est étiqueté `dos.equivalence-egalite` (S l.44), ce qui n'est pas cette erreur.
12. **`dos-indicateur`** : l'erreur déclarée « tout indicateur vire à 7 » (X l.542) n'est produite par aucune option et manque au catalogue (S l.64).
13. **`dos-demi` Q2** : le même retour sert deux étiquettes et ne nomme jamais l'erreur pH_E/2 (X l.479–480).
14. **`dos-demi`** (n° 29) : titre « pKₐ » avec un a minuscule (X l.443). → pK_A.
15. **Nombres écrits à la main** (n° 26) : « quatre » et « deux » dans `avant-E` (M l.267–268) ; portion `4…8` en dur (A l.327) ; `8.2` et `10.0` dans `etatDosage` (O l.183) ; « 7,6 » dans le sujet de `bbt` (M l.498) ; exercices : `20{,}0 mL` et `0.020` (X l.588, l.603), `p1 = 4.75, p2 = 4.2` (X l.186), `T.VE + 4` (X l.356).
16. **« 2 × concentré »** (n° 25) inchangé (A l.88, l.269) : à vérifier à 390 px, avec le reste de la géométrie.

## À discuter

- **`equivalence`** : l'étape précédente `pari-E` écrit déjà « on aura versé autant de HO⁻ qu'il y avait de CH₃COOH au départ » (M l.289), et l'écran affiche « (12 jetons HO⁻) » à côté des « 12 jetons au départ » (A l.286). → faire porter la question sur la relation C·V ou sur le changement de réactif limitant.
- **`tangentes`** : les coordonnées demandées ont déjà été données deux fois, et le leurre (6,0 ; 4,75) est contredit par l'écran (B l.219). → poser la question sur une autre courbe ou sur la méthode.
- **`rappel`** reprend les leurres de `pari-E` et de `pHE`.
- **`bac`** : la question 2 du sujet 2018 passe avant la question 1 ; la question 1 du sujet 2024 est absente.
- **`q1`** : la bonne option est la seule à parler de « la flèche » (M l.655).
- **`dos-K`**, cas proche : le leurre « totale (K > 0) » est un épouvantail (X l.194).
