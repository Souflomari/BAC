# Relecture indépendante — `/pilote/reciproque`

- **Branche / commit relu** : `claude/vibrant-fermi-v1lxj5` (`ffa2053e`)
- **Périmètre** : `/pilote/reciproque` (40 étapes, 26 questions notées, 8 paris, 2 manipulations ; captures 1280×800 avec bandes d’images en mouvement et `--mauvaise`, captures 390×844, `pilotes-fuites-ecran --detail`), `/pilote/reciproque/exercices` (10 gabarits, 60 tirages par gabarit vérifiés, rendu 1280×800 et 390×844), et recalcul indépendant des valeurs de `web/src/components/pilote/reciproque-outils.js`.

## Bloquant

- `exercice 8` (`iaf-encadrer`) : dans les variantes `racine`, `inv` et `cube` (3 variantes sur 4), la question `b)` affichée simultanément sous la question `a)` donne littéralement la réponse exacte de `a)` (`Avec k = …`, `web/src/components/pilote/exercices/reciproque.js`, l. 587, 597, 607 ; affichage simultané de toutes les questions dans `web/src/components/pilote/ExercicesPilote.tsx`, l. 453) — retirer la valeur numérique de $k$ de l’intitulé de `b)` (« Avec le $k$ trouvé en a)… ») ou réunir les deux étapes en une seule question.
- `exercice 5` (`rec-probleme`) : les questions `b)` et `c)` affichées sous `a)` révèlent le résultat de `a)` avant réponse : `b)` nomme $g^{-1}$ et répète deux fois $(g(p) ; p)$ (ce qui élimine le leurre « pas de réciproque » et dévoile la borne inférieure de $J$), et `c)` demande $(g^{-1})'(b)$ (`exercices/reciproque.js`, l. 417-439) ; en outre `b)` cumule un vote majoritaire 2D exact (`au point (g(p) ; p)` 2/3 × `tangente verticale` 2/3, l. 428-430) — remplacer le leurre « pas de réciproque » de `a)` (ou ne pas écrire la valeur numérique de $g(p)$ en `b)`), et modifier un leurre de `b)` en `(p ; g(p))` à tangente horizontale ou à quatre options croisées pour casser la majorité 2D.
- `q3` : l’extrait du sujet 2024 affiché juste au-dessus de la question (« Vérifier que $g^{-1}$ est dérivable en 1 et calculer $(g^{-1})'(1)$ », `web/src/components/pilote/reciproque-moteur.js`, l. 647 ; capture `39-q3-avant.png`) contredit directement la copie jugée (« donc $g^{-1}$ n’est pas dérivable en 1 ») et élimine d’emblée l’option « juste » ; de plus, sur l’ensemble du bilan (`q1`, `q2`, `q3`, l. 626-628, 638-640, 651-653), les trois copies sont toutes fausses avec deux options `fausse :` contre une `juste :` — rendre au moins une des trois copies juste (ou retirer la phrase qui annonce la dérivabilité en `q3`) et varier la polarité des trois questions du bilan.
- `asymptote`, `formule`, `bac-calc`, `bac-2`, `iaf-borne`, `iaf-ecart`, `bac-sm-taf` : sept questions notées de la leçon ont un vote majoritaire 2D dont le croisement des deux traits à 2/3 désigne la bonne réponse sans calcul (`asymptote` l. 222-224 : `verticale x =` × `= 2` ; `formule` l. 267-269 : `1/…` × `f′(f⁻¹(y))`, renforcé par la ligne dérivée juste au-dessus qui affiche déjà `quand f′(f⁻¹(y)) ≠ 0`, capture `14-formule-avant.png` ; `bac-calc` l. 349-351 : `f′(2 + ln 3)` × signe `−` ; `bac-2` l. 369-371 : `g(1) = −2 et lim` × borne fermée `[` ; `iaf-borne` l. 481-483 : `≤` × `0,05`, capture `28-iaf-borne-avant.png` ; `iaf-ecart` l. 512-514 : `|…|` × `≤ … par l’IAF sur I` ; `bac-sm-taf` l. 586-588 : `f″(x) − f″(x₀) = (x − x₀) f‴(…)` × `c`, avec un leurre absurde « il existe c … » où `c` n’apparaît pas) — remanier un leurre dans chacune de ces sept questions pour qu’aucun croisement de traits majoritaires ne reconstitue la bonne réponse, et supprimer « il existe c » du leurre en $f'''(x_0)$ de `bac-sm-taf`.
- `bac-sm-signe` : la bonne réponse est l’unique option strictement positive (`> 0`, `reciproque-moteur.js`, l. 598-600 ; capture `35-bac-sm-signe-avant.png`) face à deux leurres négatifs (`≤ 0` et `< 0`), alors que l’énoncé de la question 3-b (`bac-sm`, l. 568) annonce déjà qu’on doit prouver $f''(x)/(x - x_0) > 0$ — donner à l’un des deux leurres une dérivée fausse mais positive sur $[0, 1]$ (par exemple $4(x + 1)\mathrm{e}^{-x} > 0$) afin que le signe seul ne trahisse pas la réponse.

## À corriger

- `exercice 6` (`rolle-hypotheses`) : l’amorce des options négatives trahit si le théorème s’applique : dans `poly` et `poly0` (où Rolle s’applique), les deux options négatives commencent par `Rolle ne s’applique pas :`, tandis que dans `abs` et `diff` (où il ne s’applique pas), elles commencent par `on ne peut pas conclure avec Rolle :` (`exercices/reciproque.js`, l. 481-501) — employer la même formulation (`on ne peut pas conclure avec Rolle :`) dans les quatre variantes.
- `exercice 2`, `exercice 7`, `exercice 8`, `exercice 9` : quatre gabarits conservent un vote majoritaire 2D ou une fuite de forme : `exercice 2` (`carre` Q1, l. 191-196 : signe de la branche 2/3 × signe intérieur 2/3), `exercice 7` (Q2, l. 547-549 : `il existe c … f'''(c)` 2/3 × `f''(x) - f''(x_0) = (x - x_0)…` 2/3), `exercice 8` (`racine`/`inv`/`cube` Q2, l. 588-589, 598-599, 608-609 : `≤` 3/4 × borne droite répétée 2/4 ; et `deux` Q1, l. 619 : leurre absurde $M(b-a) \le \dots \le m(b-a)$ avec borne gauche supérieure à la borne droite), `exercice 9` (Q1, l. 661-665 : `|…|` 2/3 × `≤` 2/3, et les trois options de Q2 affichées juste dessous commencent toutes par `|u_n - α| ≤`) — remplacer un leurre dans chacun de ces QCM pour casser la majorité 2D, remplacer l’inégalité inversée de `exercice 8` (`deux`) par un oubli du facteur $(b - a)$, et ne pas reprendre simultanément `|…|` et `≤` dans toutes les options de Q2 de `exercice 9`.
- `exercice 1`, `exercice 2` : accolades LaTeX mal placées `{]-\infty} ; 0]` (`exercices/reciproque.js`, l. 116 et 186) et `]-\infty ; 0]` sans accolades autour de `-\infty` (l. 201), au lieu de `]{-\infty} ; 0]` généré par `itv()` (l. 46-49), ce qui produit un espacement de signe moins binaire dans KaTeX — utiliser `itv(-Infinity, true, 0, false)` aux trois emplacements.
- `exercice 1` (`rec-intervalle-j`, variante `carre`) : la ligne 120 de `exercices/reciproque.js` construit un troisième leurre immédiatement écrasé par la ligne 121 (`itv(-c, false, Infinity, true)`), qui étiquette cette erreur de signe sur $c$ avec le code `ord` (« bornes de J rangées dans l’ordre de I ») — supprimer le code mort de la ligne 120 et associer à `[-c ; +∞[` une rétroaction nommant l’erreur de signe sur $f(0) = c$.
- `exercice 2` (`rec-expression`, variante `affine`) : la raison de la première ligne de correction écrit ``On défait $+ ${b}$`` (`exercices/reciproque.js`, l. 178), ce qui produit `On défait $+ -5$` dans la moitié des tirages ($b \in \{-5, -3, -2\}$) — formater explicitement le signe de `b` (`+ ${b}` si $b > 0$, `- ${-b}` si $b < 0$).
- `exercice 3` (`rec-derivee-point`) : l’énoncé emploie le mot « bijective » (`exercices/reciproque.js`, l. 267) alors que le gabarit vise aussi les PC et SVT (`capacites: CAP_DE`, sans `filieres: ["SM"]`, contrairement au cadrage de `docs/refonte/specs/reciproque.md` §1.2) ; par ailleurs, quand `!vert`, la question `b)` demande la condition de dérivabilité après le calcul de `a)`, et son option juste (`$f'(a) \neq 0$, avec $a = f^{-1}(b)$`, l. 293) reprend l’indice de `a)` tout en étant plus longue que `$f'(b) \neq 0$` face à un leurre qui s’annonce (« cela suffit », l. 295) — remplacer « bijective » par la formulation SExp (« admet une fonction réciproque »), placer la vérification avant le calcul et équilibrer la forme des trois options de `b)`.
- `rolle-abs` : l’étiquette SVG `pente −1` est coupée par la demi-tangente rouge de gauche à 1280×800 comme à 390×844 (captures `reciproque-1280/23-rolle-abs-apres.png` et `reciproque-390/23-rolle-abs-apres.png` ; `web/src/components/pilote/reciproque-scenes-a.js`, l. 268) — décaler `pente −1` davantage à gauche ou au-dessus du segment pour dégager le texte du trait.
- `q1`, `q2`, `q3` : les en-têtes de scène indiquent `Copie 1 sur 3`, `Copie 2 sur 3`, `Copie 3 sur 3` sans mentionner « imaginée » (`reciproque-moteur.js`, l. 40, 45, 50 ; captures `37-q1-avant.png` et `39-q3-avant.png`), et `q3` écrit « Une copie du sujet 2024 » (l. 646) pour une erreur fabriquée — ajouter « imaginée » sur les trois cartes et préciser « Une copie imaginée sur le sujet 2024 » en `q3`.
- `sav-test`, `rappel`, `bac-2-trace`, `corde-pari`, `taf-nom`, `iaf-borne`, `iaf-ecart`, `contraction-pari` : plusieurs valeurs numériques restent écrites en dur au lieu de venir de `reciproque-outils.js` (`2` et `3` dans `reciproque-scenes-a.js`, l. 36 et 38 ; `3 − 2x`, `(−2, 1)`, `1/3`, `9/4`, `120 km/h`, `3`, `1/6`, `2` et `1/2` dans `reciproque-moteur.js`, l. 247, 392, 454, 459, 485, 507, 516, 529) — lire chaque nombre depuis `reciproque-outils.js`.

## À discuter

- `fin` : la ligne de bilan affiche `« Vérifie » réussies du premier coup : X sur 5` (`reciproque-moteur.js`, l. 705-710 ; capture `40-fin-entree.png`) parce qu’elle ne compte que les 5 étapes `verifie` (`sav-test`, `rappel`, `q1`, `q2`, `q3`), dont 4 portent en réalité le libellé `Réponds` (seule `rappel` affiche `Vérifie`), alors que la leçon comporte 26 questions à bonne réponse — clarifier le libellé du compteur ou comptabiliser l’ensemble des questions notées.
- `bac-calc`, `bac-sm-suite`, `contraction-pari` : à 390×844, l’option juste de `bac-calc` coupe après un signe moins orphelin (`f'(2 + ln 3) = −` / `(e^{ln 3} − 1)²`, capture `reciproque-390/18-bac-calc-apres.png`) ; à 1280×800, le panneau de `bac-sm-suite` repousse les options 2 et 3 sous la ligne de flottaison (`32-bac-sm-suite-avant.png`) ; dans `contraction-pari`, l’étiquette `y = w(x)` touche la droite `y = x` et la jauge affiche `0,01` (2 décimales) pour $u_4$ au milieu de valeurs à 3 décimales (`31-contraction-pari-apres.png`) — empêcher la coupure après `−(`, alléger la hauteur de l’encadré en `bac-sm-suite`, décaler `y = w(x)` et fixer 3 décimales sur la jauge.
- `sens-pari`, `verticale-pari`, `rolle-1691`, `rolle-abs`, `rolle-fprime`, `taf-encadre`, `bac-sm-suite` : des noms de variables et de fonctions dans plusieurs options et dans l’encadré SM 2024 (`g`, `k`, `x`, `t`, `d`, `a_n`, `n`) sont composés en romain alors que les énoncés voisins les mettent en italique (`reciproque-moteur.js`, l. 209-211, 279-281, 403-405, 421-423, 434-436, 468-470, 539-541) — homogénéiser la mise en italique des symboles mathématiques.
- `exercice 4` (`rec-courbe`, variante `oblique`) : la bonne option est la seule à nommer `(Δ)` et à ajouter « elle-même » (`exercices/reciproque.js`, l. 356-357), en plus d’un croisement 2D (`y = -x` 2/4 × signe de la constante 2/4) — formuler les quatre options sur un patron strictement symétrique par leur seule équation.

---

**Décompte** : 5 bloquants, 9 à corriger, 4 à discuter (18 constats).
**Contrôles automatiques exécutés** : `pilotes-fuites-ecran --pilote reciproque --detail` (0 signalement E1/E2 sur 26 questions), `pilotes-captures --pilote reciproque` à 1280×800 (40/40 étapes, 202 images, `--mauvaise`) et 390×844 (40/40 étapes, 110 images), contrôle de 60 tirages par gabarit sur les 10 gabarits (0 défaut de tirage), recalcul indépendant de `reciproque-outils.js` (toutes valeurs exactes).
**Non vérifié sous Windows natif** : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/liens-fichiers.mjs --porte`, ainsi que le thème sombre et la synthèse vocale.

## Suite donnée par la séance de finitions (14 et 15 décembre)

Chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) avant d'être confié au correcteur (ADR 0052) : options et gabarits lus. La correction est le commit 9baf8b5 (branche `correction/rec-neon`), reprise ici ; le correcteur avait été interrompu une fois par la limite d'usage, puis repris. La séance a relu le diff et regardé à 1280 px `q3` et `bac-sm-suite` avant réponse.

**Bloquants**
- **exercice 8 (k donné en b)** : confirmé et corrigé. b) dit « Avec le k de la question précédente ».
- **exercice 5** : confirmé et corrigé.
  - a) a de nouveaux leurres, que b) et c) ne contredisent plus.
  - b) ne contient plus g(p), et sa croix est cassée.
- **q3** : confirmé et corrigé.
  - Le texte dit « Une copie imaginée, sur le sujet 2024 ».
  - L'extrait du sujet, qui contredisait la copie, passe à la révélation sans être reformulé.
  - Les trois copies fausses du bilan : écarté, la question est déjà neutre.
- **asymptote, formule, bac-calc, bac-2, iaf-borne, iaf-ecart, bac-sm-taf (vote majoritaire)** : confirmé et corrigé.
  - `formule` ne montre plus la condition au-dessus de la question.
  - Le leurre de `bac-sm-taf` qui ne contient pas c perd son « il existe c ».
  - L'absence de vote est vérifiée par code pour `bac-sm-taf`, par raisonnement option par option pour les autres.
- **bac-sm-signe** : confirmé et corrigé. Un leurre est faux mais positif sur [0, 1].

**À corriger**
- **exercice 6** : confirmé et corrigé. L'amorce est la même dans les quatre variantes.
- **exercices 2, 7, 8, 9** : confirmé et corrigé. Les croix sont cassées, et le leurre absurde de l'exercice 8 (`deux`) devient l'oubli du facteur (b − a). Sur 200 tirages, la bonne réponse n'est jamais seule désignée par le vote, sauf à `rec-expression` Q2 (voir plus bas).
- **exercices 1 et 2 (`]-\infty`)** : confirmé et corrigé (`itv(...)`).
- **exercice 1 (code mort, étiquette)** : confirmé et corrigé. Nouvelle étiquette « signe de f(0) perdu ».
- **exercice 2 (« + -5 »)** : confirmé et corrigé.
- **exercice 3** : confirmé et corrigé.
  - « admet une fonction réciproque » remplace « bijective ».
  - La condition de dérivabilité vient avant le calcul, et les options ont la même forme.
- **rolle-abs** : reproduit et corrigé (« pente −1 » dégagée).
- **en-têtes « Copie imaginée »** : écarté (B6 ne l'exige pas), sauf le texte de q3.
- **nombres en dur** : confirmé et corrigé. Les valeurs hors citation viennent de `reciproque-outils.js`.

**À discuter**
- **fin** : confirmé et corrigé. Le compteur couvre les 26 questions notées.
- **bac-calc à 390 px** : non reproduit.
- **bac-sm-suite** : reproduit et corrigé. Les options sont dans l'écran : la note « virgule » est retirée, et la ligne b) du sujet passe à la révélation, sans reformulation.
- **contraction-pari** : reproduit et corrigé. L'étiquette y = w(x) est dégagée, et la jauge affiche trois décimales.
- **italiques** : confirmé et corrigé.
- **exercice 4 (`oblique`)** : confirmé et corrigé. Les quatre droites sont du même patron.

**Vu et corrigé en plus**
- Aux exercices 3 et 5, le leurre de la dérivée sans l'inverse est maintenant pris au bon point. Le vote le désignait dans 85 % des tirages ; il ne le désigne plus.
- À l'exercice 9, le groupe |uₙ − 3| est insécable.

**Vu en plus, non corrigé**
- À `rec-expression` Q2, le vote par mots désigne encore la bonne réponse : dans 42 % des tirages pour `carre`, 100 % pour `racine`. Ce n'était pas dans la liste du rapport ; c'est à reprendre.

**Contrôles du correcteur sur 9baf8b5**
- next build ; pilotes-parcours 40/40 à 1280 et à 390 ; pilotes-fuites 0 ; pilotes-regles vert ; pilotes-exercices 3 000 tirages sans défaut ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- La plupart des captures à 390 px ont été regardées sur un build intermédiaire, et revues sur le build final pour trois étapes seulement.
- L'écran de fin à 1280 px.
- Les bandes en mouvement.
- Le thème sombre.
