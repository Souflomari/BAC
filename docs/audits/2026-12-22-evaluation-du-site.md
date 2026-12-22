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

## Bloque encore le lancement

- **Les sujets affichés ne sont pas ceux du jour J.** Physique-chimie (22 épreuves) : aucune figure, les courbes sont
  décrites en phrases, ce qui fait la lecture à la place de l'élève. Maths (17) : des notes internes et parfois la méthode avant
  la question. Pendant l'épreuve, n'afficher que l'énoncé officiel ; déplacer les notes dans le corrigé ; remettre les
  figures. À défaut, ne proposer que les sujets propres.

## À corriger avant l'ouverture

1. Une seule entrée par chapitre : la leçon interactive d'abord, l'ancien cours ensuite, avec un lien entre les deux.
2. La recherche trouve les leçons par leur titre et quelques mots ; pas encore par le contenu de leurs parties.
3. « Un exercice neuf, fait pour la déjouer » (`/ou-j-en-suis`) ouvre la page générale, pas l'exercice annoncé.
4. Les exercices faits s'affichent « pas encore faits » quand on rouvre la page, alors que le journal les a.
5. Après un pari perdu, la bonne option n'est pas marquée (`noyau.js`).
6. Après deux erreurs, aucune autre explication n'est proposée ; la question ne revient pas plus loin.
7. Bilan des Limites : les questions « Réponds » ne sont pas comptées, elles le sont ailleurs.
8. Limites, étape 10 : exposants illisibles au téléphone.
9. Le bilan d'une épreuve ne liste pas les questions ratées ; ses liens mènent à l'ancien cours.
10. Aucun sujet de SVT, ni de physique-chimie pour SM et SVT : le dire sur la page des examens.

## Plus tard

Fin de leçon : « Faire les exercices » en bouton principal. `/ou-j-en-suis` trop longue. Une grille « compare ta copie
ligne par ligne ». Poids des anciennes notions et des polices, CSP, titres en double, `/pilote/maquettes`, `/favicon.ico`.
