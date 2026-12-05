# Vérification de la correction d'acides et bases (commit fe863daf), 2026-12-04

Relecteur neuf, dans le navigateur, sur son propre build de `fe863daf`. Sur les points 1 à 20 du rapport 21 :
17 corrigés, 3 à moitié (8, 14, 20). Aucune clé fausse (toutes les questions chiffrées recalculées), aucun
point bloquant nouveau. Reste : 13 points à corriger, 6 à discuter.

## À corriger

1. `bac-2a` (créé par la correction) : moteur l. 83, `ho20` est passé à 3 chiffres (« 3,98 × 10⁻⁴ ») alors que
   les leurres restent à 2 (« 9,4 », « 2,5 ») : la bonne option est la seule plus précise. → même précision pour les trois.
2. `autoprotolyse` (nouveau) : à la révélation, les deux H₂O n'apparaissent qu'en fondu à moitié transparent
   (0,3 s) puis HO⁻ s'affiche dès 0,6 s ; l'état « deux molécules d'eau » n'est jamais tenu (scenes-b l. 160–163).
   Avant la réponse, la scène n'est qu'un cadre vide. → tenir H₂O + H₂O environ 400 ms à pleine opacité avant le transfert.
3. `egalite` : moteur l. 652, le titre « La frontière d'un couple », au-dessus d'un axe dont la seule marque du
   couple est « pK_A = 4,8 », désigne la réponse. → titre neutre, marque pK_A montrée seulement à la révélation.
4. `predom-distrib` : moteur l. 735, le titre « Prédominer n'est pas être seul » réfute le leurre « 100 % et
   100 % » avant le choix. → titre neutre.
5. `k-total` : moteur l. 789, le leurre « le rapport vaut 1 / √K » est contredit par la ligne affichée juste
   au-dessus, « x_f / (n − x_f) = √K ≈ 158 ». → un leurre que l'écran ne contredit pas.
6. `q3` : moteur l. 110, titre de scène « Piège de copie » alors qu'il n'y a pas de copie ; il annonce que la
   réponse attendue n'est pas l'habituelle. → titre neutre.
7. `bac` : moteur l. 913, « la suite du sujet commencé en C3 » : « C3 » est un repère interne. → le dire en clair.
8. `deux-couples`, `bac-2a`, `bac-2b`, `bac-2c` : l'équation s'écrit `NH_{4(aq)}^{+}`, soit NH₄₍aq₎⁺ au lieu de
   NH₄⁺(aq) (scenes-d l. 208, outils l. 399).
9. Exercice 11, question a : exercices l. 811, le leurre « In⁻ : en comparant le pH à 7 » nomme la méthode que la
   leçon déclare fausse en gras ; la bonne option est la seule justifiée par la zone de virage. → trois options de même forme.
10. Exercices 2, 3, 4, 8, 12 à 390 px : formules coupées à droite dans les corrections (« ≈ 1,27 × 1( » dans
    l'exercice 2, « pH = (3,9 + » dans l'exercice 8) ; énoncé de l'exercice 12 (forme 2012) coupé après « CH₃COO »,
    un point seul sur la ligne suivante.
11. `rapport` et `deux-couples` à 390 px : la deuxième ligne de calcul est coupée (« log[H₃O⁺]é… »,
    « [NH₄⁺]/[NH₃][H₃… »).
12. Scène des trois flacons à 390 px : « pH2,90 » sans espace ; la graduation « 1 × 10⁻⁵ » touche la troisième boîte de pH.
13. Restes des points 8, 14 et 20 du rapport 21 :
    - 8 : titres d'exercices « Kₐ et pKₐ » (l. 360) et « Au bac : Qr,éq, pKₐ » (l. 841) : un « a » minuscule en
      exposant Unicode au lieu de K_A, et « Qr,éq » sans indice ;
    - 14 : `domaines`, au pH 6,0 de départ, le pointillé rouge passe sur le « n » de « neutre (7) » et le pointillé
      de pK_A touche le « e » de « solution acide » ; `retour-transfert`, à la révélation, le pointillé du pH 7,5
      traverse « (7) » de « neutre (7) » ;
    - 18 : les deux leurres de l'exercice 12, forme 2021, question 2, n'ont plus d'étiquette d'erreur ;
    - 20 : le texte dit « zone de virage 8,2 – 10 » (l. 895, `zPhH` arrondi à 0 décimale), la figure « 8,2 – 10,0 ».

## À discuter

1. `bac-2c` et `bac-pka` : les réponses 9,2 et 4,9 ont déjà été affichées dans la leçon (`bases-comparer`,
   `deux-couples`, `comparer-acides`) : on peut choisir de mémoire.
2. `k-nom` : les trois flacons sur un seul K réfutent d'avance le leurre « la diluer 10 fois » ; le pari se réduit
   à « chauffer » contre « catalyseur ». Proposition : un leurre que l'écran ne tranche pas (« attendre plus longtemps »).
3. `egalite` : le leurre « la moitié de pKe » déguise l'erreur réelle, qui est « 7 ».
4. `predom` : le titre « Deux frontières distinctes » oriente vers les options qui mélangent les deux critères.
5. `dilution-k` : la chute de Q_r est animée comme une glissade par des valeurs intermédiaires, au même tic, alors
   qu'elle est instantanée.
6. Exercice 7, question b : la bonne option est la seule qui donne le τ calculé (« τ ≈ 0,77 »).

## Non vérifié par le relecteur

La révélation après deux erreurs ; « Voir le détail » de la fin de leçon ; le mouvement à 390 px (vu seulement par
les bandes du paquet, lui-même antérieur au dernier commit) ; la taille des textes de scène à 390 px ; un seul
tirage par exercice.
