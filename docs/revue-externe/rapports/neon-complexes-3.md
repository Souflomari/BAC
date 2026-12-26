# Relecture — Nombres complexes, troisième partie (`complexes-3`)

- **Commit relu** : `ffa2053e` (`claude/vibrant-fermi-v1lxj5`)
- **Route** : `/pilote/complexes-3` et `/pilote/complexes-3/exercices`
- **Conditions** : relecture à l'aveugle (aucun rapport existant ni étalon ouvert ; plan `docs/refonte/specs/complexes-3.md` et cadre officiel consultés). Parcours complet des 26 étapes sous `npx next dev` à 1280×800 (avec mauvaises réponses, second essai et bandes en mouvement réel) et à 390×844, `pilotes-fuites-ecran` (0 signalement E1/E2), calcul refait pour chaque question chiffrée, et 60 tirages par gabarit sur les 5 exercices.

## Bloquant

- `exercice 4` : la moitié des tirages (`conj = true`) porte sur l'équation $|\bar z - w| = r$ (conjugaison de l'intérieur du module), technique qui n'est enseignée nulle part dans la leçon (`cercle-module` et `q1` ne traitent que $|kz - w| = r$), en écart à la règle B7, et le cas $k = -2$ mobilise $|-2| = 2$ sans que la leçon ait montré un facteur négatif (`web/src/components/pilote/exercices/complexes-3.js` l. 259-275). → Retirer la branche `conj = true` (ou enseigner $|\bar z - w| = |z - \bar w|$ dans la leçon) et limiter $k$ aux facteurs positifs enseignés.
- `exercice 2` : un tirage sur quatre demande de linéariser $\sin^3 x$ avec $(2i)^3 = -8i$ et simplification par $i$, alors que la leçon n'enseigne que $\cos^2 x$, $\sin^2 x$ et $\cos^3 x$ et n'aborde jamais $(2i)^3$ ni les puissances impaires de sinus (règle B7) ; en outre, sur `sin3` Q1 (et sur `cos2` Q1), la bonne réponse est désignée par le vote majoritaire entre options (`exercices/complexes-3.js` l. 124, 133-135, 155-162). → Retirer `sin3` du gabarit (ou l'enseigner dans la leçon) et, sur `cos2` Q1, donner un leurre cumulant deux erreurs (`\dfrac{\cos 2x}{4}`).
- `retour-cube` : le second leurre écrit `= cos 3x + 3cos x` (qui vaut 4 en $x = 0$) alors que sa rétroaction dit uniquement « Tu as perdu le dénominateur 8 en regroupant » et l'indice « Que devient le /8 de la ligne 2 ? », or perdre seulement le `/8` depuis `(2cos 3x + 6cos x)/8` donne `2cos 3x + 6cos x` (qui vaut 8 en 0) : l'option proposée oublie à la fois le facteur 2 d'Euler et le dénominateur 8 (`web/src/components/pilote/complexes-3-moteur.js` l. 158, `complexes-3-outils.js` l. 137 ; à comparer à `exercices/complexes-3.js` l. 151 qui écrit bien `2cos 3x + 6cos x`). → Remplacer le leurre par `= 2cos 3x + 6cos x` (ou nommer les deux erreurs dans la rétroaction et l'indice).
- `exercice 2` : dans le cas `cos3` Q2, le leurre $\frac{1}{4}\cos 3x + \frac{1}{4}\cos x$ porte la rétroaction « Tu as pris les coefficients du binôme 1, 1, 1, 1 au lieu de 1, 3, 3, 1 : le terme en $\cos x$ porte le coefficient 3 », erreur contredite par l'écran puisque le développement $(e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix})/8$ est donné dans l'énoncé et que la Q1 vient d'établir $(2\cos 3x + 6\cos x)/8$ (`exercices/complexes-3.js` l. 148, 153, 176). → Remplacer ce leurre par une erreur réelle sur le passage de Q1 à Q2 (par exemple $\frac{1}{8}\cos 3x + \frac{3}{8}\cos x$ pour l'oubli du facteur 2 d'Euler).

## À corriger

- `euler-diff` : la bonne réponse `2i sin x` est désignée par le vote majoritaire sur ses deux traits (signe `+` présent dans 2 options, facteur `i` présent dans 2 options), contrairement à la règle du plan (`complexes-3.md` §3.2) ; de plus, l'indice du 3e choix (`cos x + i sin x moins cos x − i sin x`) manque de parenthèses autour du second terme (`complexes-3-moteur.js` l. 108-111). → Changer le 3e leurre en `−2 sin x` (erreur double) et parenthéser `(cos x + i sin x) moins (cos x − i sin x)` dans l'indice.
- `carre` : la bonne réponse `= (2 + 2cos 2x)/4` est désignée par le vote majoritaire (`2 +` dans 2 options, `2cos 2x` dans 2 options) (`complexes-3-moteur.js` l. 125-127). → Remplacer l'un des deux leurres par `= (cos 2x)/4` (qui cumule `e^{ix}e^{-ix} = 0` et l'oubli du 2 d'Euler).
- `rappel` : la bonne réponse `2i sin 3x` est désignée par le vote majoritaire (`2i` présent deux fois, `sin 3x` présent deux fois), contrairement au plan (`complexes-3.md` §4 étape 11) où le vote pointait vers un leurre (`complexes-3-moteur.js` l. 146-149). → Remplacer le leurre `2 sin 3x` par `2 sin³x` (erreur double) ou reprendre les options du plan (`2cos 2x` / `2cos²x` / `cos²x`).
- `bac-2` : le texte `apres` mentionne « divisé par $2\sqrt{2}$ : $e^{i\pi/12}$, la cible de 1)b) » alors que `enonce23a()` n'affiche que la question 1)a) et que 1)b) n'est visible qu'à l'étape suivante `bac-2-b` ; en outre `enonce23a()` affiche `u = 1 + (2 − √3)i` qui ne sert dans aucune des deux étapes (`complexes-3-moteur.js` l. 220, 226, 283-288). → Afficher 1)b) dès `enonce23a()` (ou garder la mention de 1)b) pour `bac-2-b`) et préciser que $u$ introduit la suite du sujet.
- `bac-2-b` : l'encadré `enonce23b()` affiche déjà $\tan(\pi/12) = 2 - \sqrt{3}$ ($\approx 0{,}27 < 1$) juste au-dessus de la question « `tan π/12 = ?` », ce qui rend la question confuse et permet d'écarter par ordre de grandeur $(\sqrt{3}+1)/(\sqrt{3}-1) > 1$ et $(\sqrt{3}+1)/(2\sqrt{2}) \approx 0{,}97$ (`complexes-3-moteur.js` l. 228-233, 289-294 ; capture 1280×800 `21-bac-2-b-avant.png`). → Reformuler en « Quelle fraction tirée du produit donne $\tan(\pi/12)$ avant simplification ? » ou n'afficher la cible `2 − √3` qu'après réponse.
- `q4` : `exStr(Q4.im)` renvoyant déjà `(√6 − √2)/2` avec parenthèses, `${I}(${exStr(Q4.im)})` affiche une double parenthèse redondante `i((√6 − √2)/2)` ; de plus, la valeur `cos(π/12) = (√6 + √2)/4` reprend l'angle et le résultat déjà trouvés sept étapes plus tôt à `bac-b` (`complexes-3-moteur.js` l. 208, 260 ; capture 1280×800 `25-q4-avant.png`). → Supprimer les parenthèses extérieures autour de `exStr(Q4.im)` et changer l'angle de `q4` (par exemple $5\pi/12$).
- `retour-cube` : à 390×844, la légende des quatre courbes sur une seule ligne (`cos³x`, `¼cos 3x`, `¾cos x`, `¼cos 3x + ¾cos x`) atteint et affleure le bord droit de la scène SVG (`complexes-3-scenes-a.js` l. 96-105 ; capture 390×844 `12-retour-cube-apres.png`). → Passer la légende sur deux lignes à partir de 3 courbes ou resserrer les écarts horizontaux.
- `cercle-module` : à 390×844, l'étiquette `Ω(1 − 2i)` centrée sous le point `Ω` (`pos: "d"`) chevauche l'axe des imaginaires et frôle la graduation `−2` (`complexes-3-outils.js` l. 283, `complexes-3-scenes-b.js` l. 118 ; capture 390×844 `15-cercle-module-apres.png`). → Placer l'étiquette à droite ou en bas à droite du point (`pos: "dr"`).
- `euler-nom` : à 390×844, les étiquettes `e^{iπ/4}` et `e^{−iπ/4}` mordent sur le tracé noir du cercle unité ; dans `carre`, l'étiquette `y = ½` (sans halo) est traversée par la courbe rouge (`complexes-3-outils.js` l. 279, `complexes-3-scenes-a.js` l. 77 ; captures 390×844 `07-euler-nom-entree.png` et `08-carre-apres.png`). → Décaler `e^{iπ/4}` et `e^{−iπ/4}` vers l'extérieur du cercle et poser un halo (`c3-halo`) sur `asyT`.
- `exercice 3` : la Q1 ne comporte que 2 options (50 % de réussite au hasard) et sa rétroaction cite toujours `$z + p = z - (-p)$` même lorsque l'énoncé porte déjà un signe moins (`|z - 3|`) ; à la ligne 242, la correction contient le pléonasme « et lui est perpendiculaire à $(AB)$ » (`exercices/complexes-3.js` l. 229-230, 242). → Ajouter une troisième option à Q1 (par exemple le conjugué de $a$ ou une partie seule), adapter la rétroaction au signe de $a$, et écrire « et est perpendiculaire à $(AB)$ ».
- `exercice 4` : l'étiquette d'erreur `"rayon pris dans l’affixe du centre"` utilisée à la ligne 292 n'est pas déclarée dans le tableau `erreurs` du gabarit (l. 255), alors que `"facteur divisé trois fois"` y est déclarée mais jamais tirée (`exercices/complexes-3.js` l. 255, 292). → Remplacer `"facteur divisé trois fois"` par `"rayon pris dans l’affixe du centre"` dans `erreurs`.

## À discuter

- `bac-a` : la dérivation compte 5 lignes entièrement passives sans aucune ligne choisie par l'élève (cible B3 de `07-regles-du-format.md` l. 33 et 49 ; `complexes-3-moteur.js` l. 197-203). → Faire choisir au moins la ligne du quotient `a = 4b/c`.
- `carre` : la phrase `apres` écrit « Reprends ton pari du début sur la période : la courbe le tranche » alors que la courbe de `cos²x` a déjà tranché la période à `onde-pari` ; ici c'est la formule `½ + ½cos 2x` qui explique la période $\pi$ (`complexes-3-moteur.js` l. 129). → Remplacer « la courbe le tranche » par « la formule l'explique : le $2x$ divise la période par 2 ».
- `exercice 1` : la Q3 demande le conjugué de $e^{ix}$ alors que Q1 ($e^{ix} + e^{-ix}$) et Q2 ($e^{ix} - e^{-ix}$) ont déjà exigé de le connaître (`exercices/complexes-3.js` l. 91-100). → Placer Q3 avant Q1 et Q2.
- `exercice 3` : la correction affiche des doubles signes avec parenthèses du type `y - (-\dfrac{5}{2}) = (-1)\left(x - (-\dfrac{1}{2})\right)` quand une coordonnée du milieu est négative (`exercices/complexes-3.js` l. 214, 223). → Simplifier `sous(v, q)` pour écrire `y + \dfrac{5}{2}` lorsque $q < 0$.
- `exercice 5` : la garde `rnum(f1) <= 0` rejette tous les quotients avec $|z_1| = \sqrt{2}$ et $|z_2| = 2$ (car $\sqrt{2} - 2 < 0$), si bien que $|z|$ ne prend jamais la valeur $\sqrt{2}/2$ et se limite à $2\sqrt{2}$ (produit) et $\sqrt{2}$ (quotient) (`exercices/complexes-3.js` l. 363-364). → Prendre $|mb - ma|$ ou $ma + mb$ comme leurre pour autoriser les deux ordres dans le quotient.

## Décompte et périmètre non vérifié

- **Décompte** : 4 bloquants, 11 à corriger, 5 à discuter (20 constats).
- **Non vérifié** : thème sombre (`--theme sombre`), mode voix, et les contrôles POSIX (`scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`) sous Windows natif.

## Suite donnée par la séance de finitions (14 décembre)

Avant d'être confié au correcteur (ADR 0052), chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) : options et gabarits lus, fin de leçon relue, captures à 390 px de `cercle-module` et `euler-nom`. La correction est le commit fcfde55 (branche `correction/cx3-neon`), reprise ici. La séance a relu le diff et regardé à 390 px `bac-2-b` et `q4` avant réponse, `cercle-module` après réponse et `euler-nom` à l'entrée.

**Bloquants**
- **exercice 4** : confirmé et corrigé.
  - La branche |z̄ − w| = r, que la leçon n'enseigne pas, est retirée.
  - k est limité à 2 et 3.
  - `erreurs` correspond maintenant aux étiquettes émises.
- **exercice 2, sin³x** : écarté pour B7. La capacité « linéariser » est enseignée, et la fin de la leçon renvoie à sin³x. L'indice et la correction montrent désormais (2i)³ = −8i et la simplification par i.
- **exercice 2, cos2 Q1** : confirmé et corrigé. Un leurre cumule deux erreurs : (cos 2x)/4.
- **exercice 2, cos3 Q2** : confirmé et corrigé. Le leurre que l'écran contredisait devient ⅛cos 3x + ⅜cos x (le 2 d'Euler oublié).
- **retour-cube** : confirmé et corrigé.
  - Le leurre garde ses deux erreurs (/8 et 2 d'Euler), désormais nommées dans la rétroaction et l'indice.
  - Avec la seule perte du /8, la bonne ligne serait redevenue majoritaire au vote par morceaux.

**À corriger**
- **euler-diff, carre, rappel (vote majoritaire)** : confirmé et corrigé.
  - Les nouveaux leurres sont −2 sin x, (cos 2x)/4 et 2 sin³x.
  - L'indice d'`euler-diff` est parenthésé.
- **bac-2** : confirmé et corrigé.
  - L'`apres` ne renvoie plus à 1)b).
  - L'extrait affiché commence à la question 1)a), mot pour mot. La phrase qui introduit u ne sert à aucune des deux étapes et n'est plus affichée ; le texte cité n'est pas reformulé.
- **bac-2-b** : confirmé et corrigé.
  - L'encadré cité est intact.
  - La question devient « Pour obtenir tan π/12 à partir de ce produit, on divise… ». Ses trois options sont en mots, sans ordre de grandeur à lire.
- **q4** : confirmé et corrigé, la double parenthèse est retirée. La reprise de π/12 est écartée : le bilan reprend un geste de la leçon sans montrer de réponse.
- **retour-cube, légende à 390 px** : reproduit et corrigé.
- **cercle-module** : confirmé et corrigé. L'étiquette Ω(1 − 2i) ne touche plus l'axe.
- **euler-nom** : confirmé et corrigé. Les étiquettes e^{±iπ/4} sont sorties du cercle, ainsi que dans `euler-somme` et `euler-diff`.
- **carre, y = ½** : reproduit et corrigé (halo, étiquette déplacée).
- **exercice 3** : confirmé et corrigé.
  - Q1 a une troisième option.
  - La rétroaction suit le signe.
  - « et est perpendiculaire » ; `y + 5/2` au lieu de `y − (−5/2)`.
- **exercice 4, étiquette** : confirmé et corrigé (voir plus haut).

**À discuter**
- **bac-a** : écarté. Selon B6, le premier sujet est l'exemple commenté.
- **carre, `apres`** : confirmé et corrigé. C'est la formule qui explique la période π.
- **exercice 1** : confirmé et corrigé. Le conjugué est la première question.
- **exercice 3, doubles signes** : confirmé et corrigé.
- **exercice 5** : confirmé et corrigé. Le leurre |ma − mb| autorise les deux ordres : |z₁| = √2 et |z₂| = 2 sortent dans 58 tirages sur 400.

**Vu et corrigé en plus**
- Exercice 1 Q4 : un vote majoritaire désignait la bonne réponse dans 99 tirages sur 200 ; le leurre est remplacé.
- Exercice 3 Q3 : même cas dans 17 tirages sur 200, que le gabarit rejette désormais.

Sur 200 tirages par QCM, aucun vote par morceaux ne désigne plus la bonne réponse dans les cinq exercices. Dans la leçon, c'est établi par raisonnement option par option.

**Non corrigé**
- `docs/refonte/specs/complexes-3.md` cite encore le leurre « binôme 1, 1, 1, 1 ».

**Contrôles du correcteur sur fcfde55**
- next build ; pilotes-parcours 26/26 à 1280 et à 390 ; pilotes-fuites 0 ; pilotes-regles vert ; pilotes-exercices 1 500 tirages sans défaut ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- Les bandes en mouvement.
- Les corrections des exercices 1, 4 et 5 à l'écran.
- Le vote par morceaux de la leçon, non automatisé.
