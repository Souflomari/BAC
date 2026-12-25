# ADR 0054 — La leçon vitrine, et le lecteur de leçon refait

Date : 2026-12-25. Approuvé par le propriétaire le 25 décembre, après la critique du 24
([audit](../audits/2026-12-24-design-et-pedagogie.md)) : dix corrections, et une scène d'un type nouveau (tracer une
courbe au doigt).

## Décision

1. **Le lecteur, pour toutes les leçons.**
   - La figure remplit sa place : un cadre mesuré par scène et par partie (`cadrages.json`, `pilotes-cadrage.mjs`).
   - Au téléphone : une barre d'une ligne, la figure qui se resserre quand une question a besoin de place, les réponses
     courtes côte à côte. Trop petite, la figure garde son titre et laisse tomber son sous-titre.
   - **Après deux erreurs**, l'explication, puis une question jumelle (même idée, autres nombres). Ratée encore, on
     avance : la question est gardée pour la révision. Pas de verrou. Une question sans jumelle revient une fois, plus loin.
   - **La réponse écrite** (`redige`) : l'élève écrit sur sa feuille, puis coche ce qu'il a vraiment écrit. Le total de la
     question vient du sujet ; son partage ligne par ligne est le nôtre, et l'écran le dit.
2. **Deux gestes nouveaux** (`gestes.js`) : tenir le bouton pour que le temps passe, tracer sa courbe avant de voir la
   vraie. Chacun a une autre porte (clavier, appui bref, formes toutes prêtes) : personne n'est bloqué.
3. **Une leçon vitrine** ajoute à une leçon ordinaire : une énigme dès le premier écran, résolue par la leçon ; un grand
   geste ; trois moments de pensée scientifique (prédire avant de voir, choisir l'expérience qui tranche, trouver
   l'erreur de quelqu'un) ; une réponse écrite ; une carte sourcée sur un métier.
4. **Une vitrine à la fois.** La première est la radioactivité ; une de maths puis une de SVT suivent, seulement quand la
   première est jugée bonne.

## Ce qu'on accepte

La radioactivité perd ses dés et le tiroir de Becquerel : les atomes eux-mêmes font le hasard, et l'énigme est
marocaine. Les autres leçons reçoivent le lecteur, pas les gestes.

## Retractions and Corrections

Aucune.
