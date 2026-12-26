# Répétition générale du 24 décembre : le site parcouru comme un nouvel élève

Build local servi par `next start`, dans Chromium, à 360 × 800 et 390 × 844, en clair et en sombre, puis à l'ordinateur.
Quatre élèves (SM-A, SM-B, PC, SVT). Trois leçons faites en se trompant deux fois à chaque question, animations en
mouvement (dérivation, ondes périodiques, muscle). Trois épreuves entières (maths PC/SVT, physique-chimie PC et SVT,
session normale 2022). Chaque constat est reproduit au moins deux fois et retrouvé dans le code.

## Ce qui marche

- Première visite : filière, première leçon et bouton principal tiennent sur le premier écran.
- Les trois leçons se finissent en se trompant partout. « Explique-moi autrement » répond à chaque fois, et le bilan
  liste les questions ratées. Aucune erreur dans la console.
- Exercices : le retour nomme l'erreur, la correction se déroule. « Où j'en suis » conseille un exercice qui existe.
  L'effacement demande confirmation et ne garde que la filière.
- Épreuves : la pause arrête le chrono, le rechargement le retrouve, et aucun lien du bilan n'est mort.
- Adresses fausses : page 404 avec un retour à l'accueil. La recherche accepte les mots sans accents.
- 3G simulée (400 kbit/s, 400 ms) : accueil en 2,5 s, première étape d'une leçon en 9,6 s. Réseau coupé en pleine
  leçon : elle continue, et l'étape est retrouvée ensuite.
- Au clavier seul, une leçon entière se finit (théorème des valeurs intermédiaires, 33 étapes).

## Corrigé

### Bloquant

1. **La touche Retour ne ramenait pas à l'épreuve.** Bilan → lien d'une question → « Refaire la leçon » → Retour :
   l'adresse changeait, l'écran restait sur la leçon. Next ignore les entrées d'historique créées par un lien `#`.
   Réparé pour tout le site (`RetourApresAncre.tsx`).
2. **Le bilan nommait un mauvais exercice.** Dans sept sujets de maths, les questions du « Problème » étaient annoncées
   « Exercice 3 » ou « Exercice 4 ». Elles sont maintenant sous « Problème ».

### À corriger

3. **Une leçon finie se perdait.** Recharger au bilan rouvrait l'étape 1 et effaçait les erreurs à refaire. L'accueil
   disait « étape 45 sur 45, reprendre la leçon ». Le bilan se retrouve, et l'accueil propose les exercices.
4. **« Exercice suivant » ouvrait le milieu de l'exercice.** Le titre était jusqu'à 1 050 px au-dessus de l'écran.
5. **Rien ne menait à la leçon suivante.** Elle est proposée au bilan des exercices et sur l'accueil, dans l'ordre et
   le programme de la filière. « Ensuite dans le parcours » sautait les leçons interactives.
6. **L'accueil proposait « Du gène à la protéine » à SM-A et SM-B**, qui ne l'ont pas au programme.
7. **Examens : la filière ne montrait qu'une matière.** Un élève de PC ne voyait ni ses maths ni sa SVT. Un onglet
   « Ma filière » les réunit et s'ouvre par défaut.
8. **« Terminer l'épreuve » touche « Pause » et ne se rattrapait pas.** Tant que rien n'est noté, « Reprendre
   l'épreuve » ramène au sujet, chrono conservé.
9. **« Où j'en suis » manquait au menu** du téléphone et à la barre de l'ordinateur (à partir de la grande largeur).
10. **SVT : le muscle était rangé avant la respiration**, à l'inverse de l'ordre d'étude.
11. **À 200 % sur téléphone, la leçon était presque impraticable** : bouton coupé lettre par lettre, scène collée sur
    la question, page élargie. Repris le même jour : à 180 px de large, plus aucune étape des 44 leçons n'élargit la
    page, et les formules passent à la ligne.

Tests ajoutés : `test-parcours-lecons.mjs` (reprise et leçon suivante de chaque filière) et un cas dans
`test-bilan-epreuve.mjs`.

## Reste, sans correction

### À corriger

- **SM-B : les sciences de l'ingénieur (coefficient 3) n'ont aucun contenu.** Le choix de filière le dit (« à venir »).
  Choix du propriétaire.
- **Hors ligne, ouvrir une autre page affiche l'erreur du navigateur.** Il faudrait un mode hors ligne : choix du
  propriétaire.

### Confort

- 31 questions sur 2 046 gardent leur rang dans le bilan (« 5e question ») : leur numéro imprimé n'a pas pu être retrouvé
  avec certitude dans les transcriptions (physique-chimie, sessions normales 2018, 2020 et 2021).
- La taille de police réglée dans le navigateur est sans effet ; le zoom et le réglage A+ du site marchent.

## Points de confort repris (branche `corrections/confort-site`)

Vrais, corrigés :

- **Bilan d'épreuve** : le numéro imprimé remplace le rang (« question 1-a »). Sans numéro reconnu, 818 questions étaient
  nommées par leur rang. Quand les numéros repartent de 1, le bilan ajoute la partie (« question 2-a (partie B) »).
- **Retour depuis une leçon** : l'élève retrouve sa correction, au même endroit du bilan, avec ses notes et son temps.
- **Page d'une matière** : le compte et la description suivent la filière. Le onzième chapitre de SVT, « rôle des
  enzymes », n'est au programme d'aucune des quatre filières ; sans filière choisie, il est compté et affiché.
- **Menu** : « Changer de filière (PC) » quand elle est choisie.
- **Recherche** : une faute est rattrapée et la correction est dite (« Résultats pour « logarithme » »). Les leçons de la
  filière passent devant ; les autres restent trouvables.
- **`/pilote/maquettes`** et sa page d'exercices : 404 en production. Un contrôle de la CI s'en sert ; il ouvre la page
  avec `PAGES_DE_TRAVAIL=1`.
- **À 200 % sur téléphone** : la scène garde sa largeur de téléphone et défile dans son cadre. Règle commune aux
  44 leçons ; au-dessus de 260 px de large, rien ne change.
- **Corrections d'exercices** : dipôle RC 10 (question c), projectile 1 et 7, dipôle RL 10 donnent toutes les étapes. Les
  textes des figures de dipôle RL, à 7 ou 8 px sur un écran de 360 px, en font 10.

Faux :

- « derivé » était déjà trouvé : la recherche plie les accents, et « derive » est le début de « dérivée ».
- Le texte à 8 px ne touchait pas que l'exercice 10 de dipôle RL : les exercices 2, 3, 8, 9 et 14 aussi, à 360 px
  seulement (rien à 390 px).

## Pas vérifié

- Un vrai téléphone, un vrai élève, Safari et Firefox, un lecteur d'écran, la voix.
- Les autres leçons et épreuves : trois de chaque ont été parcourues en entier. Le zoom à 200 % et le clavier n'ont été
  menés au bout que sur une leçon.
- L'exactitude scientifique des contenus n'était pas l'objet de cette relecture.
