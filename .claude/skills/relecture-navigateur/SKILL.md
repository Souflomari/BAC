---
name: relecture-navigateur
description: Relire une leçon pilote livrée, dans un vrai navigateur et en mouvement, sans rien modifier — le protocole, ce qu'il faut chercher, la forme du rapport. À charger pour toute relecture ou vérification d'une leçon, d'une correction ou d'un exercice.
---

# relecture-navigateur — juger ce que l'élève voit, pas ce que le code dit

Tu ne modifies aucun fichier du dépôt. Tes scripts et tes captures vont dans le dossier temporaire qu'on
t'a donné. Tu ne rapportes que ce que tu as constaté sur une capture ou dans le code, avec sa preuve.

Des défauts réels notés, et trois faux défauts : [`exemples.md`](exemples.md), à lire avant une première relecture.

## 1. Le protocole

1. Lis le moteur de la leçon (`web/src/components/pilote/<nom>-moteur.js`), ses scènes, ses outils, et le
   rapport précédent s'il y en a un.
2. Parcours la leçon dans le navigateur, à 1280×800 puis à 390×844, en mouvement réel
   (`reducedMotion: 'no-preference'`). `web/scripts/pilotes-parcours.mjs` montre comment avancer et répondre.
3. **Chaque étape à question** : une capture avant de répondre, que tu regardes.
4. **Chaque étape animée** : six captures à 300 ms d'intervalle, à l'entrée et à la révélation.
5. **Une fois par leçon** : répondre faux à cinq questions, pour voir l'indice, le second essai et la
   révélation après deux erreurs.
6. Pour une **vérification après correction** : seulement les étapes changées et leurs deux voisines,
   d'après le diff du commit de correction.

## 2. Ce qu'on cherche, dans cet ordre

1. **La réponse donnée avant la question**, à l'écran (titre de partie, titre et sous-titre de scène,
   légende, valeur affichée, figure) ou par l'étape précédente (texte, suite, rétroactions, révélation).
2. **Les options** : bonne réponse seule chiffrée, la plus longue, seule justifiée ; leurre qui s'annonce,
   que l'écran contredit, ou qui n'attrape aucune erreur réelle.
3. **Le mouvement** : état intermédiaire faux, étiquette en avance sur le dessin, saut, chevauchement,
   sortie du cadre, animation qui ne joue pas.
4. **Le fond** : erreur de science ou de notation ; un geste enseigné ici et compté faux ailleurs ; un
   nombre qui diffère entre le texte et la figure.
5. **La correction précédente** : chaque point corrigé, à moitié, ou non ; un défaut créé à côté.
6. **Le téléphone** : texte illisible, chevauchement, débordement horizontal.

## 3. Le rapport

Trois listes : **Bloquant** (faux, ou réponse donnée), **À corriger**, **À discuter**. Chaque point : la
clé de l'étape, le fichier et la ligne, ce que tu as vu avec le chemin de la capture, la correction en une
phrase. Pas de compliment. Puis le décompte, et **ce que tu n'as pas vérifié**.
