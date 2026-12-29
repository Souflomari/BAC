# ADR 0053 — Quand une leçon est finie, et des séances courtes

Date : 2026-12-22. Tiré de l'[audit de la méthode](../audits/2026-12-22-audit-methode.md). Décision de travail prise par
la séance ; le propriétaire peut la révoquer. Elle ne change rien aux règles de production.

## Décision

1. **Une leçon est finie** quand ces quatre points sont vrais sur le même commit :
   - tous les contrôles de la CI sont verts, plafonds compris ;
   - elle a reçu **une** relecture complète par une autre famille de modèles que celle qui l'a écrite ;
   - ses constats « bloquant » et « à corriger » sont corrigés, ou écartés avec leur raison ;
   - un lecteur neuf a relu le diff des corrections et n'y voit aucun bloquant.
2. **Une leçon finie n'est plus relue** avant qu'un élève l'ait parcourue. Elle se rouvre sur un défaut signalé par un
   élève, un enseignant, le propriétaire ou un contrôle, pas pour une relecture de plus.
3. **Un défaut trouvé trois fois devient un contrôle** quand un script peut le mesurer, et sort de ce qu'on demande aux
   lecteurs.
4. **Une séance fille par unité, neuve**, deux ou trois à la fois. On ne rouvre pas une longue séance pour une petite
   tâche. Une unité = une leçon, ou un lot de rapports d'une même matière.

## Ce qu'on accepte

Une leçon finie peut garder des défauts : une relecture trouve environ trois bloquants connus sur quatre (étalonnage de
décembre). On préfère que les suivants soient trouvés par des élèves sur l'aperçu.

## Retractions and Corrections

Aucune.
