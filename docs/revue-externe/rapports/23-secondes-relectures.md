# Rapport 23 — Secondes relectures : dipôle RL, transformations non totales, nombres complexes

> 2026-11-30. Trois relecteurs indépendants, un par leçon, dans le navigateur : les 51, 52 et 55 étapes
> à 1280×800 puis à 390×844, une capture avant et après chaque question, et les animations filmées
> image par image (toutes les 300 ms environ) à l'entrée de l'étape et à la révélation. C'est la première
> fois que ces animations sont regardées en mouvement. Les étapes sont nommées par leur clé.
>
> **Non vérifié par aucun des trois** : les mauvaises réponses et le second essai, le thème sombre, les
> pages d'exercices dans le navigateur, les animations au téléphone.

**Bilan.** Les 24 points bloquants des premières relectures (7 + 9 + 8) sont corrigés, sauf deux à moitié
(dipôle RL n° 1, complexes n° 1). Les secondes relectures en trouvent 11 nouveaux : 4 + 4 + 3. Cinq sont
des défauts que seule l'animation en mouvement ou la révélation montre.

## Commun aux trois leçons (lecteur)

- Le libellé d'une question qui contient un indice ou une italique (« x_max = ? », « Donc (2 + i)³ = ? »)
  s'étalait en morceaux sur toute la largeur. Corrigé dans le lecteur le jour même.
- Formules d'une ligne coupées au bord droit du panneau, sans repère de défilement.
- À 1280×800, la troisième option peut être sous le bord du panneau sans signe qu'il reste du contenu.

## Dipôle RL

### Bloquant

1. `bac-L` : le texte dit « montrer que L = 1 H » et seule la bonne option finit par « = 1,0 H ». → faire
   choisir la ligne littérale ou la lecture, ou donner 1 H dans les trois options et faire choisir le raisonnement.
2. `surtension`, révélation : l'instant revient de 30 ms à 0 pendant que l'interrupteur bascule ; on lit
   i = 0,0 mA puis i remonte à 100 mA. Le courant semble s'annuler puis sauter, à l'étape qui dit « i continu ».
   → deux temps : basculer à instant fixé, puis couper net à t = 0, puis dérouler.
3. `rupture-pari`, révélation : même défaut (99,8 mA, puis 64,1 mA, puis 100,0 mA).
4. `r-palier`, `triangle-L` : le sous-titre ne donne plus la grandeur demandée, mais r = 10 Ω est affiché
   deux étapes avant (`influence-E`, `allure`, sous-titres de la courbe) et L = 0,30 H dans `bobine-reelle`.
   → une bobine d'autres valeurs pour ces deux étapes, lectures recalculées.

### À corriger

5. `etincelle` : l'étincelle flotte sous le fil et reste affichée ; la pile est dessinée avec deux éléments en opposition.
6. `verif` : la troisième ligne de calcul déborde à 1280 (« = E » coupé).
7. `pas-pari` : la courbe exacte reste cachée sous les segments jusqu'à la fin d'une révélation de 4,6 s,
   alors que le texte en parle déjà.
8. `bac-2c` : la figure marque d'un point l'intersection à 6 mA ; le leurre « lu à 3 mA » n'attrape rien. → leurre τ = L/R₁.
9. `sav-test` (indice) et bilan : « 37 % », « 63 % » encore écrits à la main.
10. `bac`, `bac-ed` : le sous-titre dit « résistance négligeable », le schéma étiquette « (L, r) ».
11. `surtension`, fin : « t = 0,0 ms ; i = 86,1 mA » (τ = 0,28 ms). → deux décimales pour t à cette étape.
12. Entrée de `surtension` : l'instant est interpolé de 0 à 30 ms ; on lit 10 mA puis 99,7 mA. → état posé sans interpolation.
13. `r-palier`, `permanent` : le texte dit 100 mA, la scène lit 99,8 mA.
14. `permanent` : l'étiquette « permanent » chevauche le repère et dépasse l'axe.
15. `deux-lampes`, `retour-lampes` : le halo de la lampe recouvre « ohmique ».
16. Téléphone, scènes `couple` et `triangle` : « 20 » et « 30 » touchent « t (ms) ».

### À discuter

- `oscillo-voies` : avec la masse entre R et la bobine, la seconde voie afficherait −u_L ; l'écran montre +u_L.
- `sav-test` : question sur un dipôle RC devant le circuit RL.
- `q2` : le sous-titre « une bobine réelle, de résistance r » oriente vers la bonne option.
- `energie-pari` : « seule R dissipe », puis « R et r ».
- `influence-E` : la formule vient d'être rappelée par `double-R`.

## Transformations non totales

### Bloquant

1. `retour` : la scène affiche « undefined » quatre fois (une variable locale masque le paramètre du rendu).
2. `double-fleche` et les étapes qui gardent la double flèche (`equilibre`, `catalyseur`,
   `vitesse-avancement`) : les chiffres de sens « 1 » et « 2 » sont posés à droite de ⇄, l'un sur l'autre ;
   l'équation se lit « ⇄ ½ CH₃COO⁻ ». → les centrer au-dessus et au-dessous de la flèche.
3. `tableau` : à la révélation, le tableau perd toutes ses cases ; « excès » n'apparaît jamais.
   → la révélation porte aussi l'état des lignes de calcul.
4. `curseur-ph` : à l'entrée, le panneau dit « τ = 0,20, soit 20,0 % » quand curseurs et scène donnent 0,040
   (la note lit l'état avant la fin de la transition).

### À corriger

5. `eau-base` : la bonne réponse est validée avec une flèche → pour l'acide éthanoïque ; la note « flèches
   provisoires » vise les demi-équations, écrites avec ⇄. → options avec « = » ou ⇄.
6. `dilution-calc` : « le compte passe de 4 à environ 12 sur 100 » (retour et suite de `dilution-pari`) et
   « 12 A⁻ sur 100 » dans la scène donnent 0,12. → « le compte augmente », sans nombre, jusqu'à `dilution-calc`.
7. `dilution-pari` : la même phrase deux fois de suite (retour, puis suite).
8. `dilution-pari`, `dilution-pourquoi` : l'étiquette « 4 % » reste sous la courbe montée à 12.
9. `curseur-ph` : « τ = 0,000 » quand la barre n'est pas nulle. → écriture scientifique sous 10⁻³.
10. `inverse`, entrée : la grille recouvre la vignette à la première image.
11. Téléphone : la note de bas de scène sort du cadre à droite (`dilution-pari`, `retour`).
12. `q2` : « H₃O⁺ : elle peut capter… », « CH₃COO⁻ : elle… » → « il ».

### À discuter

- `dilution-pari` : le pH-mètre affiche 4,40 avant le pari puis descend à 3,92 ; on peut lire « diluer fait baisser le pH ».
- `vitesses` : le retour annonce « 10 cédés et 10 repris » quatre secondes avant les compteurs ; seule la bonne option porte « à un près ».
- `tau-formule` : le sous-titre « avec V = 100 mL » réfute d'avance un leurre.
- `tableau` : mêmes valeurs et même leurre que `sav-test`.
- `hcl-zoom` : la réponse découle de « τ = 1 » ; les 100 jetons se superposent en bord de grille.
- Vignettes : H₃O⁺ en disque, en triangle dans la grille ; HO⁻ sans signe.
- Étiquette « 1923 » visible avant le pari `bronsted`.

## Nombres complexes

### Bloquant

1. `retour-cube` : le texte dit « un nombre dont le cube a 2 pour partie réelle » ; une seule option a 2
   pour partie réelle. → le dire dans la suite, pas dans l'énoncé.
2. `retour-conj` : « où le 11i change de signe » donne la réponse.
3. `retour-somme`, suite : la ligne ajoutée écrit ∛(2 + √−121) = 2 + i comme une égalité, alors que le
   bilan compte faux « √(−9) = 3i ». → « x = (2 + i) + (2 − i) = 4 » seul ; Cardan en phrase.

### À corriger

4. `retour-cube` : « ∛(2 + √−121) … est un nombre » → « on cherche un nombre a + i dont le cube s'écrit 2 + 11i ».
5. Formules coupées à droite : `retour-cube` (le « 4i² » manque), `retour-somme` (le « = 4 »), `bac-b` (le « + 4 »),
   `bac` (suite), `formule` au téléphone. → deux lignes.
6. `module` : « √(z z̄) » se coupe en fin de ligne, la barre se lit comme un soulignement. → insécable.
7. i² en police sans empattement : l'exposant recouvre le point du i.
8. `q3` : la scène écrit « x² + 6x + 13 = 0 », le panneau « z² + 6z + 13 = 0 ».
9. `module-somme` : le triangle O, z, z + w n'est toujours pas tracé.
10. `fois-i` : la suite parle des vecteurs OM et OM′ ; ni les segments ni M′ ne sont dessinés.
11. Axe des imaginaires gradué « i, 2i, 3i » : à `point-z`, « b » devant « 2i » suggère b = 2i, juste avant
    le piège de `partie-imag`. → graduer 1, 2, 3.
12. Étiquette en avance sur le dessin : « iz = … » (`fois-i`, `fois-i-curseur`), « AB = 10 » (`distance`).
13. Chevauchements : `module` (« |z| = √13 » coupé par l'axe, « −2 + 3i » sur le cercle), `distance`
    (« A(−2 + 4i) » coupé, « AB = 10 » sur l'axe), `fausse` (courbe sur « 4 »).
14. `fausse`, suite : « −3,73 ; −0,27 » donnés comme exacts. → « ≈ ».
15. Téléphone : la page fait 443 px de large pour 390 (titre qui ne passe pas à la ligne) ; textes de la
    scène de Cardan et du bilan très petits ; « −1 » touche « O ».
16. Exercice 3 : étiquette d'erreur à l'envers (« opposé pris pour le conjugué »). Exercice 8 : le leurre
    s'affiche « z = 1 − 1 ou z = 1 + 1 ».

### À discuter

- `retour-pourquoi` : la bonne option répète la suite de l'étape précédente.
- `bac-a` refait la suite de `bac`.
- Fiche de fin : « i est un quart de tour », « un complexe est un point ».
- `quatre-quarts` : la graduation « −i » montre la case suivante du cycle.
