# ADR 0048 — Les exercices se font sur le document

Date : 2026-12-02. Direction validée par le propriétaire sur maquette (« c'est ce que je voulais dire ») ;
les décisions de détail ci-dessous sont prises par délégation et restent révisables par lui.

## Décision

1. **La forme** : un exercice « sur le document » fait travailler la figure, comme au bac : l'élève y lit,
   y trace, y branche ; la figure reste sous ses yeux pendant toutes les questions, et la correction s'y
   dessine. Maquette de référence : `/pilote/maquettes/exercices` (dipôle RC).
2. **Les exercices générés actuels restent la base** (énoncé chiffré, champs, réponses calculées). On leur
   ajoute, par notion, deux ou trois exercices sur le document, en commençant par l'exercice de type bac
   noté, avec sa « copie » de fin (la ligne attendue par question, acquise ou à reprendre).
3. **Une bibliothèque partagée avant de généraliser** : repère gradué, poignées (point sur une courbe,
   extrémité sur une droite, point libre, étiquette sur un nœud), cycle de question, calques de
   correction. Aucun exercice sur le document ne s'écrit hors d'elle.
4. **Mêmes règles que le reste** : nombres tirés au hasard reproductible, réponse calculée par le code ;
   tout geste a son double au clavier ; ni points, ni badges, ni séries ; un exercice de type bac n'est
   attribué à aucune session réelle s'il n'en reproduit pas le sujet.
5. **Lisibilité pour tout tirage** : un exercice n'entre que si un balayage de tirages ne trouve ni
   étiquettes qui se chevauchent, ni texte sous 11 px au téléphone.

6. **Selon la matière** (mesuré le 2026-12-02 sur trois maquettes : dipôle RC, suites, génétique) : en
   physique-chimie et en maths, où l'élève lit et trace sur une figure continue, deux ou trois exercices
   par notion. En SVT, un seul par notion, l'exercice de type bac, dont le document change d'une question
   à l'autre ; pas d'exercice de remplissage (un échiquier où chaque case est un choix parmi quatre devient
   mécanique), sauf si la figure se lit ou se construit vraiment (arbre généalogique, caryotype, courbe).

## Ce que la mesure a donné

La bibliothèque (`web/src/components/pilote/exercices-document/`, environ 1 300 lignes avec la grille)
ramène un exercice à 200 à 300 lignes, dont le tirage et les retours ciblés. Un balayage de 20 tirages par
exercice, à 390 et 1 280 px, ne trouve ni chevauchement ni texte sous 11 px. Non vérifié : le doigt sur un
vrai téléphone, le clavier dans la grille de bout en bout, le contenu de génétique par un enseignant de SVT.

## Pourquoi

Le propriétaire jugeait les exercices trop légers et pas assez visuels (ADR 0047). Les épreuves du bac
font lire et construire sur un document ; un champ « ta réponse » n'entraîne pas ce geste. Le coût est
réel : la maquette estime à environ une journée un exercice de cette qualité écrit à la main, contre
quelques minutes pour un gabarit de texte. D'où la base inchangée, le petit nombre par notion, et la
bibliothèque d'abord.

## Ce que cela ne change pas

Les leçons passent avant les exercices (ADR 0047). Le glisser au doigt n'a été essayé qu'en émulation :
à vérifier sur un vrai téléphone avant de montrer ces exercices aux élèves.
