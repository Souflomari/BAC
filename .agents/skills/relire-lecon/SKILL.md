---
name: relire-lecon
description: Relire une leçon pilote livrée, en lecture seule, et rendre la liste triée de ses défauts
---

# Relire une leçon

Rôle : [`.claude/agents/pedagogy-critic.md`](../../../.claude/agents/pedagogy-critic.md). **Conversation
neuve, et si possible un autre modèle que celui qui a écrit** : celui qui a écrit ne voit pas ses propres
fuites. Tu ne modifies rien.

Lis le moteur de la leçon, ses scènes, ses outils, ses exercices, son plan (section 0), et ouvre la
leçon dans le navigateur. Cherche, avec la clé de l'étape à chaque fois :

1. **La réponse donnée avant la question** : à l'écran (titre de partie, titre et sous-titre de scène,
   légendes, lectures, figure, fiches de mots) ou par l'étape précédente (texte, note, rétroactions, révélation).
2. **Les options** : bonne réponse seule chiffrée, plus longue, seule justifiée ; leurre qui s'annonce ;
   leurre que l'écran contredit ; leurre qui n'attrape aucune erreur réelle ; question oui/non.
3. **Le fond** : erreur de science ou d'écriture ; un geste enseigné ici et compté faux ailleurs ; un
   nombre écrit à la main ; un fait « à vérifier » affiché.
4. **L'ordre** : notion utilisée avant d'être construite ; plus de cinq étapes sans question.
5. **L'exemple du bac** : la pensée d'expert (pourquoi ce geste), pas seulement le calcul.
6. **Les animations, en mouvement réel** : rien ne saute, ne se chevauche, ni ne montre la réponse en route.
7. **Les exercices** : 30 tirages par gabarit ; deux réponses égales en valeur ; énoncé mal formé ;
   étiquette d'erreur qui ne correspond pas au piège.

Conventions du projet, à ne pas signaler (elles ont fait écarter 21 constats sur 205 en décembre 2026) :
- **« Copie imaginée »** : une copie d'élève fautive, étiquetée ainsi, est voulue ; ce n'est pas un faux document.
- **L'exemple du bac résolu (`bac-ed`) se lit** : l'élève n'y agit pas, c'est la règle B6 du format.
- **Un pari n'a pas de bonne option marquée** : la scène répond. Ce n'est pas une clé manquante.
- **Les nombres d'un énoncé de bac cité** sont écrits en dur, mot pour mot ; on ne les recalcule ni ne les reformule.
- **Les étiquettes d'erreur** (`erreurs` d'un gabarit) : une étiquette émise et non déclarée ne change rien pour
  l'élève. Signale seulement une étiquette qui ne correspond pas à l'erreur du leurre.
- Ce que `pilotes-exercices-ruses`, `pilotes-mouvement` et `pilotes-fuites-ecran` mesurent déjà : lance-les, cite leur
  résultat en une ligne, et passe ton temps sur ce qu'un script ne voit pas (science, pédagogie, sens d'une figure).

Une seule sévérité par définition : **bloquant** = l'élève apprend une chose fausse, une clé est fausse, ou la leçon
ne se parcourt plus ; **à corriger** = la réponse se lit ou se devine, ou un élément ne se lit pas ; **à discuter** =
un choix. Au doute, la classe du dessous.

Rends un rapport dans le dossier `docs/revue-externe/rapports/`, trié « bloquant / à corriger / à
discuter ». Pour chaque point : la clé, le défaut en une phrase avec fichier et ligne, la correction en une
phrase. Pas de compliments. Termine par le décompte. Ne signale que ce que tu as vérifié.
