# ADR 0055 — L'accueil : une énigme, continuer, revoir

Date : 2026-12-25. Approuvé par le propriétaire le 25 décembre (accueil, entrée des chapitres, révision du jour).

## Contexte

L'accueil était un tableau de bord d'environ sept écrans de téléphone : rien n'y donnait envie, la révision due n'y était
pas dite, et chaque chapitre proposait côte à côte « Leçon interactive » et « Cours écrit ».

## Décision

1. **Première visite** (aucun journal sur l'appareil) : une énigme jouable tout de suite, dans un composant isolé
   (`EnigmeAccueil.tsx`), et un seul bouton vers sa leçon. L'énigme ne donne pas sa réponse. Source du fait : Richter et
   al., *Nature* 546, 2017 (silex chauffés, thermoluminescence ; pas le carbone 14).
   Après le choix, un geste : tenir le bouton fait passer les années et s'éteindre, un à un, 24 atomes de carbone 14 du
   crâne ; le temps s'arrête quand il en reste trois, et la question reste ouverte. Sans JavaScript, le choix et le lien suffisent.
2. **Visite suivante** : « Continuer » (la leçon, l'étape), puis « À revoir aujourd'hui ». Trois questions au plus : d'abord
   ce qui a été manqué, puis ce que le modèle (`apprentissage.ts`) dit dû ; jamais ce qui a été travaillé le jour même.
   Rien à revoir se dit en une ligne. Ni série, ni badge, ni pourcentage, ni score global.
3. **`/matieres`** porte les matières et les chapitres, la filière en tête. L'accueil y mène, comme aux examens blancs et à
   « Où j'en suis ». Le compte à rebours, les coefficients et le sujet de maths y sont aussi.
4. **Un seul bouton par chapitre** : la leçon interactive quand elle existe, le cours écrit sinon ; « Relire le cours » reste,
   discret. Aucune adresse ne change.
5. **Le bon état avant JavaScript.** La page est statique : deux courts scripts lisent le journal avant la première peinture,
   avec les fonctions mêmes du site. La filière choisie est posée sur `<html>` de la même façon.

## Conséquences

- Deux événements de plus dans le journal de l'appareil, `revision_reponse` et `revision_correction`. Rien n'est envoyé.
- `SessionCard`, `NextUp`, `SessionDuJour`, `LeconsVitrine`, `DansFiliere` et `ProgrammeMap` sont retirés : plus rien ne les
  affichait.
- `lib/session.ts` n'est plus lu par une page ; il est gardé avec ses tests pour l'état d'élève côté serveur.
- La révision repose une seule question d'un exercice, avec un nouveau tirage. Une question qui renvoie à une question
  précédente du même énoncé est remplacée par la première.

## Retractions and Corrections

Aucune.
