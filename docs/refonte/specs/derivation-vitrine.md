# Plan : la dérivation, deuxième leçon vitrine

> Refonte de `/pilote/derivation` (ADR 0054), sur le modèle de la vitrine `/pilote/radioactivite`. Le périmètre, les citations du
> bac, les conceptions et les gabarits d'exercices restent ceux de [`derivation.md`](derivation.md) ; ce plan change l'entrée,
> le fil, les gestes et l'ordre. À écrire par une séance neuve, seulement quand la vitrine de radioactivité est jugée bonne.

## 1. L'idée en une phrase

La dérivée est la vitesse d'une courbe : **zoome assez, toute courbe lisse devient une droite, et la pente de cette droite est le nombre
dérivé**. Tout le chapitre (tangente, signe, variations, extremum, concavité) se lit sur une seule course.

## 2. L'énigme : Berlin, 16 août 2009

Usain Bolt court 100 m en 9,58 s. Sa vitesse moyenne : 10,44 m/s.

1. **Prédire avant de voir** : « Où court-il le plus vite ? » Options : *dès le départ* ; *vers le milieu, puis il tient jusqu'à la ligne* ;
   *après la mi-course, puis il ralentit* ; *sur la ligne d'arrivée*. La vraie réponse surprend : il ralentit avant la fin.
2. **Tracer au doigt** sa courbe de vitesse (`traceur`, comme `dessine` de la radioactivité), avant toute formule.
3. **La question qui bloque** : à l'instant 6,74 s, il parcourt 0 m en 0 s. Que veut dire « sa vitesse à cet instant » ?

### Les données (vérifiées le 25 décembre 2026)

*Track & Field News*, novembre 2009, p. 6-8, d'après l'équipe de recherche IAAF/DLV
(<https://trackandfieldnews.com/wp-content/uploads/2019/08/Bolt-Berlin-WRs.pdf>) :

| Distance (m) | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 |
|---|---|---|---|---|---|---|---|---|---|---|
| Temps au laser (s) | 1,89 | 2,88 | 3,78 | 4,64 | 5,47 | 6,29 | 7,10 | 7,92 | 8,75 | 9,58 |

- Temps des caméras tous les 20 m : 2,89 ; 4,64 ; 6,31 ; 7,92 ; 9,58 (les plus sûrs). Au laser, l'erreur va jusqu'à 0,02 s : le dire.
- Vitesse maximale au laser : 12,27 m/s, 5 m après les 60 m. Temps de réaction : 0,146 s.
- Une étude de 2023 (*Bioengineering* 10:1254) donne 12,32 m/s vers 52 m : les sources ne s'accordent pas sur l'endroit. La leçon s'en
  tient à « entre 50 et 70 m » dans ses questions, et l'option juste s'écrit en conséquence.

### La courbe

x(t) = A(u − τ(1 − e^(−u/τ))) − B u²/2, avec u = t − t₀, A = 13,181, τ = 1,5741, B = 0,117, t₀ = 0,0147. Elle passe à 10 cm au plus des dix
mesures (écart quadratique 6 cm). Maximum de x′ : 12,21 m/s à t = 6,74 s, x = 65,5 m ; à l'arrivée, 12,03 m/s. Les dix mesures restent
affichées sur la courbe ; un mot dit que la courbe est **ajustée** sur elles. L'élève n'a jamais à manipuler cette formule : l'exponentielle
vient plus tard. Tous les nombres affichés sont calculés par `derivation-outils.js`, jamais recopiés d'ici.

## 3. Les trois gestes

1. **Tenir pour zoomer** (geste de signature, `tenir`). Le pouce posé sur un point de la courbe, la loupe grossit : × 2, × 10, × 100. La courbe se
   redresse ; à la fin, on ne la distingue plus de sa tangente. Relâcher : la loupe s'arrête. On refait le même geste sur |x| en 0 : le coin
   reste un coin à tous les grossissements. C'est la dérivabilité, vue avant d'être définie. La loupe affiche Δt, Δx et le quotient, qui se
   stabilise : 12,198 ; 12,2102 ; 12,2103 (écarts de 1 s, 0,1 s et 0,01 s de part et d'autre).
2. **Promener la tangente** : on fait glisser le point ; la pente se reporte en dessous et la courbe de la dérivée se dessine toute seule, par-dessus celle
   que l'élève a tracée au § 2. Retour par la **forme** de son tracé, jamais par la seule distance (voir `formeTrace` de la radioactivité et son test).
3. **Le tableau qui se remplit** : au passage de la tangente à l'horizontale, le signe de f′ change et la flèche de variation se pose.

Chaque geste garde un bouton de secours (`.ctl-btn`) et fonctionne au clavier.

## 4. Trois moments de pensée scientifique

- **Prédire** : § 2.
- **Choisir l'expérience** : « On veut sa vitesse à 6,74 s. Quelle mesure la donne le mieux ? » : *la distance totale sur le temps total* ; *la distance
  parcourue entre 5 et 9 s* ; *la distance entre 6,7 et 6,8 s* ; *la distance à 6,74 s*. La troisième approche ; la dernière donne 0/0. La suite :
  resserrer encore, c'est la limite.
- **Trouver l'erreur** : une copie étudie f(x) = x³ et écrit « f′(0) = 0, donc f a un extremum en 0 ». Où est l'erreur ? (f′ s'annule sans changer de signe.)

## 5. Les parties

| | Partie | Contenu | Repris de la leçon actuelle |
|---|---|---|---|
| 0 | Énigme | prédire, tracer, la vitesse d'un instant | nouveau |
| 1 | Zoomer | loupe, taux d'accroissement, limite, nombre dérivé, tangente ; coin et demi-tangentes ; tangente verticale | `taux-def`, `tangente-eq`, `anguleux`, `verticale` ; le test d'entrée `sav-test` se place ici |
| 2 | La fonction dérivée | tangente promenée, courbe de x′ sur le tracé de l'élève, dérivées usuelles | `rappel` |
| 3 | Calculer | produit, quotient, composées, domaine | `produit`, `quotient`, `composee-*`, `domaine-deriv` |
| 4 | Signe et variations | flèches, extremum, x³, réunion d'intervalles, lecture graphique | `signe-*`, `extremum-pari`, `reunion`, `graphique-ineq` |
| 5 | La vitesse de la vitesse | f″, concavité, inflexion ; optimisation | `concavite`, `inflexion-piege`, `optimisation` |
| 6 | Au loin | branches infinies, asymptote oblique | `branche-axes`, `oblique-*` |
| 7 | Retour à Berlin | x′ = 0 n'arrive jamais, x″ = 0 à 65,5 m : la vitesse maximale est le **point d'inflexion** de la position | remplace `retour-bille` |
| 8 | Au bac | les deux sujets actuels ; une question rédigée sur papier puis cochée ligne à ligne (`redige`) | `bac*`, citations inchangées |
| 9 | Bilan | pièges, carte métier sourcée, fin | `q1` à `q3`, `fin` ; `fermat` devient une ligne d'histoire |

Le § 7 est le sommet : la vitesse maximale de l'énigme, c'est x″ = 0 avec changement de signe. L'élève retrouve par le calcul du chapitre ce
que son doigt avait dessiné au début.

## 6. À vérifier avant d'écrire

- La carte métier : une source marocaine (école, laboratoire ou entreprise), ouverte et lue. À défaut, la carte dit seulement ce qui est sourcé.
- Le barème de la question rédigée : le total est celui du sujet, le découpage est le nôtre et le dit.
- « Point d'inflexion de la position » : l'élève voit la courbe presque droite à cet endroit ; la loupe doit l'aider, sinon le montrer sur x′.
- Le nom du coureur et les temps sont des faits publics et sourcés ; aucune image de lui, aucun portrait dessiné. La piste montre un point.

## 7. Ce qui décide que c'est bon

Les contrôles de la chaîne (`docs/PIPELINE.md`), la relecture par des agents neufs (science, exercices, navigateur), chaque étape regardée à 360 × 800 et à
1440 × 900, clair et sombre, les gestes joués avec un vrai appui tenu, et la durée : pas plus longue que la radioactivité (55 étapes).
