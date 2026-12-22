# Audit de la méthode, 22 décembre 2026

> Demandé par le propriétaire : « un audit, surtout de notre workflow, méthodologie ». Il suit celui du
> [3 décembre](2026-12-03-audit-processus.md). Chaque chiffre dit d'où il vient ; ce qui n'est pas mesuré le dit.

## Le verdict

La chaîne écrit de bonnes leçons et sait les relire. Elle ne sait ni **s'arrêter** ni **livrer** : 39 leçons au
format v3, 3 liées depuis le site, aucun élève. À neuf jours de la date visée, la prochaine relecture rapporte moins
que le premier élève.

## Ce qui a été mesuré

| Sujet | Mesure | Source |
|---|---|---|
| Livré à l'élève | 3 leçons liées sur 39 ; pas de page légale ni de contact ; `main` inchangé depuis le 22 juin | `matieres/[subject]/page.tsx`, `web/src/app`, git |
| Constats de Neon | 205 constats sur 12 leçons : 182 confirmés (89 %), 21 écartés, 2 autres | rapports annotés de la PR 76 |
| Reste à traiter | 30 rapports : 78 bloquants, 262 à corriger, 147 à discuter | PR 91 à 120 |
| Durée d'une CI verte | 17 min fin novembre, 37 min le 21 décembre (max 39,6 pour une limite à 40) | 400 exécutions |
| Dont parcours des leçons | 1 186 s, soit 20 min, dans un seul job | étapes du job `rendu` |
| CI annulées | 43 sur 262 | idem |
| Coût d'une leçon écrite | 52 à 55 $ (équivalent API) | compteur de deux séances filles |
| Coût d'un rapport corrigé | environ 7 $ | séance de finitions, neuf rapports |
| Contexte relu à chaque tour | 260 000 à 630 000 jetons dans les longues séances | idem |

Limites : les constats de Neon ont été jugés par notre propre famille de modèles ; le coût ne compte peut-être pas
tous les sous-agents ; la sévérité du relecteur n'a pas été comparée d'une conversation à l'autre.

## Six constats

**1. Il n'y a pas de critère d'arrêt.** Chaque relecture trouve encore des bloquants, y compris sur des leçons
relues trois fois, et chaque correction en crée. Sans élève, « zéro constat » est un but qui recule. → règle d'arrêt
([ADR 0053](../decisions/0053-critere-d-arret-et-seances-courtes.md)).

**2. Des lecteurs coûteux trouvent ce qu'un script mesure.** Dans les 30 rapports, par mots-clés (approximatif) :
chevauchement ou 390 px 55 fois, réponse lisible trop tôt 52, forme des options 32, erreur d'exécution 22, réponse
donnée par la question voisine 21. → deux contrôles neufs, vus rouges sur des défauts réels (ci-dessous).

**3. La CI ne voyait aucune animation.** Les deux parcours tournent en mouvement réduit : chaque animation saute à sa
dernière image. Un `NaN` en chemin passait donc toujours. À vitesse réelle, le même défaut de `primitives` est apparu
à un essai sur deux : c'est aussi pour cela qu'une relecture le voit et la suivante non.

**4. La CI était à une leçon de sa limite.** Le parcours est séquentiel et grandit avec chaque leçon. Une séance
a déjà annoncé « CI verte » alors que le rendu avait été coupé à 40 minutes.

**5. Les longues séances coûtent cher et s'arrêtent mal.** Le gros de la dépense est la relecture du contexte. Dix-sept
séances en parallèle ont épuisé une fenêtre de cinq heures en 45 minutes ; l'arrêt suivant a duré deux jours.
→ une séance neuve par unité, deux ou trois à la fois.

**6. L'état n'était plus lisible.** `ETAT.md` faisait 52 Ko pour une règle d'« une page », et `PIPELINE.md` disait encore
que Neon écrit les premières versions, onze jours après la décision contraire. Une séance qui s'y fie part de travers.

**Écarté après vérification.** Les « étiquettes d'erreur non déclarées » (33 constats, 20 leçons) n'ont aucun effet sur
l'élève : aucun code servi ne lit la liste `erreurs` d'un gabarit. Neon ne les signalera plus.

## Fait aujourd'hui

- `pilotes-exercices-ruses` : joue chaque gabarit 300 fois sans rien savoir (la plus longue, la seule de sa forme, la
  même place, la réponse lue dans une autre question). Mesure de départ : 33 signalements dans 19 leçons, plafonnés,
  à faire baisser.
- `pilotes-mouvement` : toutes les images de toutes les animations, à horloge simulée, donc identiques d'une fois à
  l'autre. Premier passage : cinq leçons fautives (dosage, primitives, evolution-spontanee, ln-fonction, limites), une
  seule cause, dans le lecteur commun. La date d'une image peut précéder le départ de l'animation, surtout sur un
  téléphone lent : la scène se dessinait alors hors du cadre une image durant, ou levait une exception (dosage). Les 442
  étapes posées « sans interpolation » y étaient exposées. Corrigé dans `noyau.js`, au lieu d'une retouche par leçon.
- `apprentissage-catalogue --strict` entre en CI. Il n'y était pas, et il était rouge : l'exercice « aire en cm² » de
  primitives, une question classique du bac, ne sortait jamais (zéro tirage sur 1 000, 282 après réparation).
- CI : les leçons passent dans un job `lecons` en trois lots. Aucun contrôle retiré.
- Le skill de relecture de Neon connaît les conventions du projet et une définition unique des sévérités.
- `ETAT.md` et `PIPELINE.md` réécrits ; scripts de l'API passés aux modèles courants.

## La suite, dans l'ordre

1. Faire entrer les PR 76, 88, 89 et 90, puis fermer les rapports traités.
2. Traiter les 30 rapports, premier semestre d'abord, avec deux ou trois séances neuves : bloquants et à corriger
   seulement. Les 33 ruses des mêmes leçons se corrigent dans le même passage.
3. Lier au site chaque leçon qui atteint le critère d'arrêt.
4. **Cinq élèves sur l'aperçu**, avant toute relecture de plus. L'aperçu ne demande ni compte ni migration : c'est le
   seul essai qui n'attend pas la séance de production.

## Ce que seul le propriétaire peut débloquer

La séance de production (synchronisation, migrations 048 à 051, `main`) ; le texte des pages légales et une adresse de
contact ; un enseignant ; cinq élèves et un vrai téléphone. Rien de cela n'a bougé depuis l'audit du 3 décembre.
