# Évaluation du site, 22 décembre 2026

Deux évaluations sur une copie figée : l'une technique, l'autre en parcourant le site comme un élève (trois leçons
entières au téléphone, 39 épreuves ouvertes). Constats simulés dans un navigateur : ni vrai téléphone, ni vrai élève.

**Verdict.** Prises seules, les leçons interactives tiennent leur promesse. Le site autour ne la tient pas encore : il ne sait
pas où en est l'élève, et les sujets d'examen ne sont pas présentés comme le jour J.

## Corrigé le soir même

- L'accueil propose de reprendre la dernière leçon ouverte ; sans leçon commencée, la première notion suit la filière.
- Une épreuve blanche (temps, notes) se retrouve après un rechargement.
- Chaque filière ne voit que les chapitres de ses cadres officiels ; ce qui manque est écrit (SVT en PC : 25 % de l'épreuve).
- La page d'exercices ne charge plus les exercices des 42 leçons.
- Téléphone : plus de débordement à 360 px, cibles de 44 px, numéros d'exercices sur une ligne, scène réduite sur petit écran.
- Un titre principal (h1) dans chaque leçon ; une page `/confidentialite` ; « Effacer mes données » efface tout.

- Chaque chapitre ouvre d'abord sur ses leçons interactives, puis sur son cours écrit ; le cours renvoie à la leçon (point 1).
- « Un exercice fait pour la déjouer » ouvre l'exercice annoncé (point 3) ; les exercices déjà faits se retrouvent (point 4).
- La page des examens dit quels sujets manquent (point 10).
- La recherche connaît les parties et les mots des leçons : « demi-vie » ouvre l'étape qui l'explique (point 2).
- Un pari marque la bonne réponse après le choix, sans rien noter (point 5) ; le bilan de Limites compte tout (point 7).
- Au bilan d'une leçon, les questions ratées au premier essai sont nommées et se refont, options remélangées (point 6). Une
  explication différente de la première reste à écrire, question par question.
- Le bilan d'une épreuve liste les questions à reprendre par chapitre, le plus coûteux d'abord, avec la leçon (point 9).

## Bloquait le lancement, corrigé le 22 décembre

- **Les sujets affichés n'étaient pas ceux du jour J.** L'énoncé se lit maintenant comme il est imprimé, avec ses figures ;
  nos notes sont dans le corrigé. Contrôle : `enonces-officiels --porte`, à zéro.

## À corriger avant l'ouverture

Les points 1 à 10 sont corrigés (6 en partie). Le 8, les exposants illisibles au téléphone, touchait une trentaine de
leçons, pas une. S'était ajouté : le mode examen n'avait aucune épreuve de SVT ; cinq y sont depuis.

## Plus tard

Poids des anciennes notions, CSP, `/pilote/maquettes`.

**Poids, fait le 23 décembre** (téléphone, premier chargement) : accueil 1 079 → 390 ko, une leçon 1 127 → 570, ses
exercices 951 → 488. Une seule police préchargée, plus de page tirée sans un geste. Les polices sont dans le dépôt : un
build ne dépend plus de Google Fonts. `donnees-sweep` garde ces chiffres.
