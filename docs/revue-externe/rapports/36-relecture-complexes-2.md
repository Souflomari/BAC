# Relecture de /pilote/complexes-2 (tour 1)

Décompte : 3 bloquants, 16 à corriger (plus les points de fond issus des deux autres lecteurs, listés ci-dessous), 5 à discuter.
Les captures citées sont celles du relecteur (scratchpad de sa séance, `complexes-2/captures-1280`, `captures-390`, `relecture/shots`).

## Bloquants

1. **sav-rappel** : la scène annonce « cos et sin de π/6, π/4, π/3 », mais affiche « π/2 : 0 et 1 ; π/4 ; π/3 ». Cause : `complexes-2-outils.js:66`, `REMARQ = [6, 3, 4]` (6 = π/2). Correction : `[2, 3, 4]`.
2. **nature** : le triangle ABC est tracé dès l'entrée dans un repère gradué (`tri:'nat',trv:1`, moteur l.257) : le quotient i se lit sur la figure, les deux leurres sont contredits par l'écran (même cas que le défaut n° 7, complexes-1 `bac-c`). Correction : triangle tracé à la révélation seulement (trv:0 dans `set`, trv:1 dans `reveal`), affixes dans l'énoncé.
3. **bac-c** : seule la bonne option dit « OA = OC » ; les leurres commencent par « OC = ½·OA », contredit par l'énoncé, et ne diffèrent que par l'ordre des vecteurs (moteur l.297-299). Correction : même module (OA = OC) dans les leurres, l'erreur portant sur l'angle (ordre des vecteurs, π/6 au lieu de π/3) ; le leurre « partie réelle prise pour le module » peut passer dans une autre étape.

## À corriger

1. **arg-calc** : l'indice du second essai écrit « π − π/6, puis le signe moins » (l.111-112), c'est la réponse. Correction : s'arrêter à la question du quadrant.
2. **centre** (et **arg-calc**) : la révélation affiche « Ω − iω = … » et « Cos θ = … » : `noyau.js:292` met en majuscule le premier caractère (explications l.224 et l.110). Correction : faire commencer par un mot (« On a ω − iω = … », « Ici cos θ = … »).
3. **fois-a** : z = 1 + i ne se lit que sur l'étiquette de la figure. Correction : « Le module de a est 2, son argument π/3, et z = 1 + i. »
4. **angle** : l'étape ne pose aucune question (l.240, 243). Correction : écrire la question en clair (« arg((c − a)/(b − a)) est donc la mesure de… »).
5. **angle** : `\vec{AB}` ne place la flèche que sur la première lettre (l.41, 104, 245-247, 251, 297, 308). Correction : `\overrightarrow{…}` dès deux lettres.
6. **angle-calc** : pointes de flèche grandes posées sur B et C (scenes-b l.68) ; étiquette « π/3 » sur [BC] (outils l.278, arc `ang2`, r = 70). Correction : pointe réduite arrêtée avant le point ; étiquette à l'intérieur de l'angle.
7. **nature** : les affixes de A, B, C ne figurent que dans le sous-titre gris (≈ 9 px au téléphone). Correction : a, b, c dans le texte de l'étape.
8. **aligne** : à la révélation, l'étiquette « B » est posée exactement sur le point B (centre de gravité du segment). Correction : position d'étiquette explicite (`lab`) pour `alg`, disque visible.
9. **somme-arg** : l'étiquette « π/6 » recouvre « √3 » (arc `sg`, r = 90, outils l.274). Correction : rayon ou position (`la`).
10. **vers-alg** et **arg-calc** : l'étiquette du point traverse l'axe des imaginaires et sa graduation, « 3π/4 » et « −5π/6 » se collent à l'axe (arcs `valg`, `argc`, outils l.271-272). Correction : étiquette du point à gauche (pos 'g'), étiquette d'angle à l'extérieur de l'arc.
11. **trigo** : « r cos θ » chevauche « θ » (scenes-b l.159, arc `trigo`). Correction : descendre « r cos θ » sous l'axe, ou sortir θ de l'arc.
12. **argument** : OM⃗ n'est pas tracé alors que l'arc d'argument l'est (scenes-b l.153, `rv`) ; même absence à `arg-calc`, `vers-alg`, `somme-arg`, `rappel`. Correction : tracer [OM] partout où un arc d'argument est montré.
13. **fois-a-curseur** : le « i » de l'exposant ne se lit pas (« a = ½e^{2π/3} »), illisible à 390 px (corps l.178, outils l.114). Correction : exposant sans italique imbriqué ou agrandi.
14. **bac-a** : l'explication de la ligne 2 reste coupée (« …2π/… », l.286). Correction : raccourcir ou ne pas couper.
15. **wessel** (typographie) : coupures dans « (1 + / i)z », « i sin / θ) », « (2 + / i) = 2 », « r > / 0 », « (1 + i)/ / √2 » (l.94, 96, 106, 272, 348, 197). Correction : `NW(...)`, `insec` étendu au « > 0 » final.
16. **transfos** : notation non tenue (e droit l.212 ; i droit l.82, 85, 86). Correction : `EI('θ')` et `I`.
17. **sav-rappel** (Science) : le titre est écrit à la main dans scenes-a l.25 ; le calculer depuis REMARQ.
18. **centre** (Science) : « Si a = 1, aucun point fixe : une translation » est faux pour b = 0. Correction : « Si a = 1 et b ≠ 0, … ».
19. **wessel** (Science) : « l'arpenteur danois » est imprécis. Correction : « l'arpenteur norvégien Caspar Wessel, au service du Danemark » ; corriger `docs/bible/01-maths.md` l.691.
20. **bac-a** (Science) : valeurs écrites à la main (moteur l.286, 287, 305 ; `moivre` l.176 ; `arg-calc` l.111-112 ; `rappel` l.184 ; `reconnaitre` l.218 ; `homothetie` l.233 ; `fois-a` l.130-132). Correction : les construire depuis les outils.
21. **Exercices** (`exercices/complexes-2.js`) :
    - ex. 2, leurre kmin + 1 : étiquette « n réel mais pas le plus petit » et retour faux (z₁^(kmin+1) n'est jamais réel) ; étiquette et retour propres.
    - ex. 2, corrections : « nθ = 0 ⇒ n = … » faux (congruence nécessaire) ; la question 3 ne montre pas la réduction de nθ modulo 2π (l.148-149).
    - ex. 1 q3 et ex. 2 q3 : la bonne réponse est le recoupement des deux leurres (400 tirages sur 400) ; ajouter un leurre croisé.
    - ex. 1 q4 : « un des deux signes est négatif » faux pour le troisième quadrant (l.88, 102).
    - ex. 3 q1 : la paire {centre oublié, + ω oublié} laisse la bonne réponse seule sous forme développée ; le leurre « + ω oublié » s'écrit « z + (−3 − 3i) » au lieu de « z − (3 + 3i) » (l.187, 191).
    - ex. 3 et 4 : notation des écritures complexes (« (-i)z + (-3 + 3i) ») différente de la leçon (l.47-53).
    - ex. 4 : retour « Une rotation a un coefficient de module 1 qui n'est pas réel » faux (rotation d'angle π, l.229) ; étiquettes « sens inversé » inexactes pour le conjugué et pour b − m (l.228-229, 242, 249).
    - ex. 5 : retour « Un réel non nul n'est pas de module 1 » faux (l.280) ; q2, retours inversés ou hors sujet pour ±i et équilatéral (l.277-280) ; q2 ±i, la bonne réponse est la réunion des deux leurres (l.277).
    - ex. 6 : leurre « coefficient lu sans le module » ≠ erreur décrite (l.320) ; q4, étiquettes « mauvais sommet pour l'angle droit » et « isocèle pris pour équilatéral » inexactes (l.310, 314) ; conflit de notation a, θ entre énoncé et retours hérités de `mauvaisArgs` (l.63-68, 311, 325).
    - ex. 7 : retours sur « k > 0 » alors que k n'est pas défini (l.357-358) ; correction q1 « −θ + π = valeur réduite » fausse pour θ < 0 (l.363).

## À discuter

1. **produit** : la règle complète a été énoncée à la suite de `wessel` ; la « ligne suivante » se choisit de mémoire. Correction possible : ne pas énoncer la règle complète à la suite de `wessel`.
2. **angle-calc** : le triangle tracé montre l'angle avant la question ; masquer le triangle (trv:0) jusqu'à la révélation.
3. **bac** : la bonne option est la plus longue et la seule justifiée ; la question est au-dessus de l'énoncé cité.
4. **reconnaitre** : repère vide pendant quatre étapes (`transfos`, `reconnaitre`, `centre`, `homothetie`).
5. **rappel** : « une pause » annoncée mais absente.
6. **expo** : « C'est la formule d'Euler » (fiche `forme-expo`) alors que la séance suivante annonce « les formules d'Euler » : écrire « Cette notation est due à Euler (1748) » ou supprimer.
7. **bac** : citation 2018, `\vec{OA}` à remplacer par `\overrightarrow{OA}` dans la citation seulement.
8. **Exercices** : ex. 2 q3, formes « 4096e^{0} » et modules jusqu'à 20736 ; motif « paire ± + un leurre de forme différente » (ex. 2 q2, ex. 5 q1, ex. 7 q3, ex. 4 centre) ; corrections qui sautent le calcul central (ex. 3, 4, 5, 6) ; titre de l'exercice 5 qui donne la méthode ; ex. 7 q4, seulement trois couples possibles.

## Ce qui n'a pas été vérifié par la relecture

- Les contrôles de fuite (pilotes-fuites, pilotes-fuites-ecran) n'ont rien signalé (0 et 0).
- Les captures à 390 px du paquet sont des pleines pages (barre fixe posée sur les options) ; refaites en fenêtre 390×844 : sans défaut de ce genre.
- Non vérifié : les 7 exercices en rendu ; les indices et rétroactions des options fausses des 22 autres questions ; les animations à 390 px ; le thème sombre et les largeurs 900 et 1024 px ; la voix, le clavier, les fiches « mot », le bouton « Passer à l'énigme » ; les citations des sujets 2019, 2021 et 2024 face aux originaux (l'énoncé 2019 écrit « d = −2 + 2√3 », conforme au scan d'après le relecteur science).
- Science : nombres de `complexes-2-outils.js` recalculés ; énoncés 2018 et 2019 comparés à `docs/sujets/maths/nombres-complexes-1.md` ; `pilotes-exercices.mjs` passe (2100 tirages). Pas lu : `content/maths/nombres-complexes-2/*.yaml`, catalogue d'apprentissage, rendu KaTeX, la formulation de la règle de Wessel (classée « à vérifier »).
- Exercices : 7 gabarits tirés 400 fois, 3 à 8 tirages lus par gabarit ; pas d'évaluation numérique indépendante de toutes les options ; corps exact non audité ligne par ligne ; mise en page téléphone hors périmètre.
