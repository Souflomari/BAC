# Relecture de /pilote/electrolyse (un tour)

Trois relectures séparées (science, exercices, navigateur), puis une correction. Aucun constat n’a été corrigé
sans avoir été vérifié dans le code ou à l’écran. Pas de second tour complet : les étapes changées ont été
rejouées et regardées à 360 × 800 et à 1280 × 800.

## Bloquant (4) : corrigés

1. `compter` : en revenant de l’étape d’avant, la figure repartait de zéro alors que le panneau disait « C’est fait ».
   La scène reprend maintenant son compte. Contrôle : même image, au pixel près, en finissant le geste, en revenant de
   l’étape suivante et en repassant par la précédente.
2. `compter` : les électrons sautaient de trois quarts d’intervalle et semblaient reculer. Le rang avance maintenant d’un
   intervalle par électron arrivé, à chaque image. Contrôle : 122 images relevées, aucun recul.
3. Exercices 1, 2 et 3 : environ un tirage sur quatre ou cinq posait une solution impossible (Ag⁺ avec un halogénure, I⁻ avec
   Cu²⁺ ou Au³⁺). Ces couples sont exclus. Contrôle : 1 500 tirages par gabarit, aucun.
4. Exercice `ely-volume` : « se forme à l’cathode ». Corrigé.

## À corriger : corrigés

- Science : une seule raison par flèche dans `chlorure` ; retours de `chlorure`, `couples`, `rappel` ; texte de `eau-pari` ;
  la jumelle de `erreur` porte sur le nombre d’électrons ; unité de *M*(Cu) sur la carte.
- Science, suite : l’axe de *Q*ᵣ dans `force` s’accorde avec la lame ; la charge *Q* est reconnue dans `bac22r-duree`.
- Exercice `ely-solution` : la réponse se lisait sans calcul (toujours la plus concentrée). Trois solutions, des volumes différents.
- Exercices : pièges de minutes, de bilans et de Faraday revus ;
  étiquettes d’erreur précisées ; bornes nommées en toutes lettres dans `ely-schema`.
- `tension-pari` : la figure montre d’abord 6 V et sa masse, puis 12 V, la résistance et la même masse.
- `ions-sens` : deux flèches gardent la trace du trajet des ions, y compris en mouvement réduit.
- `rappel`, `bac22r-schema` : la clé, le nickel et l’or sont nommés sur la figure.
- `compter` : le texte ne dit plus d’avance ce que deviennent les ions Sn²⁺ ; « anode » ne recouvre plus le compte.
- Étiquettes « Sn » et « elle maigrit » : nettes dès qu’elles paraissent.
- Cartes `s2011`, `tp`, `s2015`, `s2022n`, `s2022n2` : raccourcies ou coupées en deux lignes pour tenir à 360 px.
- `ions-suffisants`, `purifier-pari` : options plus nettes (« le générateur a fourni des ions », « reste la même »).

## Laissé tel quel

- `force`, option « reste égal à K » : le leurre est lisible, le retour l’explique.
- Trois écritures de la constante de Faraday (F, 1F, ℱ) : ce sont celles des sujets cités.
- « Oui : » au début du retour d’une question jumelle ratée : cela vient du noyau, donc de toutes les leçons.
- `fin` : le titre « Ce que tu as compris » paraît un peu à droite à 360 px.

## Pas vérifié

- Un vrai téléphone, un lecteur d’écran, un vrai Safari sur appareil.
- Les entrées 2013 R et 2012 R de `content/pc/electrolyse/bank.yaml` : ni la leçon ni ses exercices ne s’en servent,
  elles n’ont pas été comparées aux scans.
- Les idées fausses ajoutées par l’auteur et le partage du barème de `bac-redige` : à valider par un professeur.
- Banque, 2011 N, question 3 : « 1,8×10⁻² » là où le scan écrit « 1,8.10⁻² ». Banque non modifiée.
- Le plan demande une tolérance de 2 % sur les calculs, le code accepte 3 %. Le plan (§ 4) garde l’ancien ordre des parties.
