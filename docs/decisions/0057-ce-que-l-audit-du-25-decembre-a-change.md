# ADR 0057 : ce que l'audit du 25 décembre a changé

Date : 25 décembre 2026. Statut : accepté (le propriétaire a demandé de tout corriger).

## Contexte

L'[audit du 25 décembre](../audits/2026-12-25-audit-complet.md) a trouvé des réponses justes et quatre défauts de fond : des
corrigés d'épreuves sans étapes, des comptes ouvrables alors que la page Confidentialité dit qu'il n'y en a pas, une fin de leçon
identique que l'élève ait tout réussi ou tout manqué, une page de leçon vide environ quatre secondes au téléphone.

## Décisions

1. **Les comptes se ferment dans le code**, pas dans le réglage de l'hébergeur : `COMPTES_OUVERTS` (`web/src/lib/auth/mode.ts`). Les
   ouvrir demande l'accord du propriétaire et de réécrire d'abord la page Confidentialité ; un test tient les deux ensemble.
2. **La fin d'une leçon dépend du résultat.** Plus d'un tiers des questions encore manquées : reprendre passe avant les exercices,
   sur le bilan comme sur l'accueil. Refaire une question avec succès la retire du compte.
3. **Une leçon commencée passe avant ses exercices** à la reprise.
4. **Un corrigé montre tout** : étapes, résultat, chapitres cités. Une note d'étape s'écrit comme sur une copie, jamais en code ;
   un test les lit toutes.
5. **La première étape d'une leçon est servie avec la page** (`web/src/lib/premieres-etapes.json`). C'est le moteur qui reste la
   source : `scripts/premieres-etapes.mjs` relit les pages rendues, la CI refuse un écart. Changer la première étape d'une leçon
   demande de relancer ce script avec `--ecrire`.

## Conséquences

Un élève qui reprend plus loin ne voit pas l'étape 1 : un petit script la cache avant la première peinture. La figure, elle,
attend toujours le moteur.
