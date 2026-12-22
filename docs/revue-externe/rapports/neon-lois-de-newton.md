# Relecture — Lois de Newton (`lois-de-newton`)

- **Commit relu** : `ffa2053e` (`claude/vibrant-fermi-v1lxj5`)
- **Route** : `/pilote/lois-de-newton` et `/pilote/lois-de-newton/exercices`
- **Conditions** : relecture à l'aveugle (aucun rapport existant ni étalon ouvert ; plan `docs/refonte/specs/lois-de-newton.md`, bible M1 et cadre officiel consultés). Parcours complet des 40 étapes sous `npx next dev` à 1280×800 (avec mauvaises réponses, second essai et bandes en mouvement réel) et à 390×844, `pilotes-fuites-ecran` (0 signalement E1/E2), calcul refait pour chaque question chiffrée, et 60 tirages par gabarit sur les 7 exercices.

## Bloquant

- `sav-test` : le bouton « Je le sais : passer à l’énigme → » (`data-aller="glisse-pari"`) mène à l'étape immédiatement suivante (aucune étape de rappel n'existe entre `sav-test` et `glisse-pari`), et en cas d'erreur le texte « La suite te le rappelle. » est faux puisqu'aucun rappel de dérivation ne suit (`web/src/components/pilote/lois-de-newton-moteur.js` l. 148-168 ; capture 390×844 `01-sav-test-apres.png`). → Ajouter une étape de rappel sur la dérivation entre `sav-test` et `glisse-pari`, ou supprimer le bouton de saut et la promesse de rappel.
- `normale` : la question demande un calcul numérique (`R_N = ?` : `4,3 N / 5,0 N / 2,5 N`) avec `m = 0,50 kg · α = 30° · f = 1,0 N` sans que la valeur `g = 10 m·s⁻²` ait été donnée avant la question (elle n'apparaît que dans la rétroaction juste ; même omission avant les résultats numériques de `horizontal` l. 418 et `plan-ed` l. 464) (`lois-de-newton-moteur.js` l. 467-476 ; capture 390×844 `24-normale-avant.png`). → Afficher `g = 10 m·s⁻²` dans les données de chaque étape qui l'utilise (`horizontal`, `plan-ed`, `normale`, `bac-a`, `bac2-b`).
- `bac2-b` : la question demande la valeur numérique `a_2x = ?` (`−4,0 / −3,0 / 0 m·s⁻²`) sur la portion `AB` sans jamais indiquer dans le texte avant réponse que la force motrice $\vec F$ disparaît en $A$ (seule l'absence de flèche $\vec F$ sur la figure le suggère), ni rappeler `g = 10 m·s⁻²` (`lois-de-newton-moteur.js` l. 616-625 ; capture 390×844 `35-bac2-b-avant.png`). → Écrire explicitement dans l'énoncé de `bac2-b` que la force motrice $\vec F$ est supprimée sur `AB` et indiquer `g = 10 m·s⁻²`.
- `exercice 6` : dans la branche $V_x(t)$ (`v0 ≠ 0`), Q1 accorde 12 % de tolérance sur la lecture graphique de $a_x$ (`LU = { rel: 0.12 }`) mais Q2 fixe la tolérance de $f = m(g\sin\alpha - a_x)$ à 4 % (`tolF = { rel: 0.04 }`) ; avec la garde `gs - a > 0.35 * a`, une lecture de $a_x$ à 2 % près (acceptée en Q1) décale $f$ jusqu'à $5{,}7\%$ et fait rejeter la réponse de Q2 (`web/src/components/pilote/exercices/lois-de-newton.js` l. 440, 443, 448, 453). → Propager réellement la tolérance de $f$ depuis la tolérance de lecture de $a_x$ (ex. `abs: m * a * 0.12`).
- `exercice 7` : même défaut de tolérance non propagée entre Q2 (`a_G` à 12 %) et Q3 (`F = m(a_G - g\sin\beta)` fixé à 5 %) : sur le tirage #1 ($a_G = 2{,}5$, $g\sin 10^\circ = 1{,}736$, $F = 0{,}382\ \mathrm{N}$), une lecture $a_G = 2{,}55\ \mathrm{m\cdot s^{-2}}$ (+2 %, validée en Q2) donne $F = 0{,}407\ \mathrm{N}$ (+6,5 %, refusée en Q3) ; par ailleurs, en Q2 (l. 522), le piège `a * 2` (« Tu as doublé la pente ») porte à tort l'étiquette `"v₂/t₂ par l’origine"` alors que la droite passe par l'origine (`exercices/lois-de-newton.js` l. 513, 521-527). → Propager la tolérance de $F$ depuis $a_G$ et renommer l'étiquette d'erreur de Q2 en `"pente doublée (confondue avec x = f(t²))"`.

## À corriger

- `sav-test` : la bonne réponse `4t + 3` est désignée par le vote majoritaire entre options (`4t` présent deux fois, `+ 3` présent deux fois) (`lois-de-newton-moteur.js` l. 152-156). → Remplacer le leurre `4t` par `2t` (double erreur).
- `dimension` : la bonne réponse `M·L·T⁻²` est désignée par le vote majoritaire (`M` dans 2 options, `T⁻²` dans 2 options) (`lois-de-newton-moteur.js` l. 352-356). → Remplacer un leurre par `L·T⁻¹` pour éviter que le vote ne désigne la bonne réponse.
- `plan-ed` : la bonne réponse `m·g·sin α − f = m·a_x` est désignée par le vote majoritaire (`sin α` deux fois, `− f` deux fois) ; même vote majoritaire dans `horaire-x` (`1,5·t²` / `3,0·t²` / `1,5·t`), dans `exercice 5` Q1 (montée et descente), dans `exercice 7` Q1 (`F + m g sin β = m a_G` / `cos β` / `− sin β`) et dans `exercice 3` homogénéité (`F/m + g sin β`) (`lois-de-newton-moteur.js` l. 458-460, 498-500 ; `exercices/lois-de-newton.js` l. 269-271, 375-380, 518-520). → Remplacer un leurre par une erreur double dans chacun de ces QCM (ex. `m·g·cos α + f = m·a_x` dans `plan-ed`).
- `masse-pari` : en mouvement réel, le passage de `mv` de $0{,}50$ à $1{,}00\ \mathrm{kg}$ affiche à 0,3 s un palier intermédiaire `m = 0,75 kg` et `pente : 0,80 m·s⁻²` dont l'étiquette chevauche la droite pointillée `avant`, en contradiction avec le commentaire du code (`lois-de-newton-scenes-c.js` l. 87, 106-107 ; capture 1280×800 `14-masse-pari-revelation-bande.png` image 2/6). → Passer directement le sous-titre à `1,00 kg` et n'afficher l'étiquette de la nouvelle pente qu'en fin de transition.
- `bac-a` : à 390×844, l'étiquette `"entre deux traits"` traverse la courbe noire et sort par le bord droit de la scène SVG (`lois-de-newton-scenes-c.js` l. 73 ; capture 390×844 `32-bac-a-apres.png`). → Ancrer `"entre deux traits"` à gauche du point (`text-anchor="end"`, `x - 16`) pour qu'elle reste dans le cadre.
- `pousse-pari` : l'étiquette de lecture `dès M₃M₄, chaque écart dépasse le précédent de 0,54 cm` touche `grille : 1 cm` en bas à droite ; dans `frein`, en haut à droite, la flèche sur `a⃗` de `sc2` touche la ligne supérieure `sc1` (`lois-de-newton-scenes-a.js` l. 46, 82-84 ; captures 1280×800 `06-pousse-pari-apres.png` et `09-frein-apres.png`). → Remonter `lect` (ou sortir `grille : 1 cm` sous le cadre) et agrandir l'interligne entre `sc1` et `sc2`.
- `delta` : le texte (« L’accélération moyenne vaut Δv⃗/Δt. a = ? ») n'indique pas que `Δv⃗` est calculé entre $M_3$ et $M_5$ ($\Delta t = 2\tau$), forçant l'élève à déduire l'intervalle uniquement depuis les étiquettes de la figure (`lois-de-newton-moteur.js` l. 245-248 ; capture 390×844 `08-delta-avant.png`). → Préciser dans le texte : « Entre M₃ et M₅, l’accélération moyenne vaut Δv⃗/Δt. ».
- `exercice 7` : Q1 et Q3 partagent la même étiquette d'erreur `"F/m − g·sin β"` pour deux erreurs différentes (projection de $P_x$ en Q1 et signe de $g\sin\beta$ dans $F$ en Q3), alors que Q1 est sous la forme $F \pm mg\sin\beta = ma_G$ (`exercices/lois-de-newton.js` l. 520, 526). → Donner deux étiquettes distinctes et exactes (`"signe de P_x sur un axe descendant"` en Q1 et `"poids ajouté dans F"` en Q3).
- `page` : dans `jeuPlan` (`sav-test`, `referentiel`, `composante`, `coupe-pari`, `bac2-ed`), le solide et la carrosserie du bus (`class="cell k-ink"`) ont un contour gris très pâle presque confondu avec le fond clair (`lois-de-newton-scenes-b.js` l. 48, 82 ; captures `01-sav-test-apres.png`, `04-referentiel-revelation-bande.png`, `22-composante-revelation-bande.png`). → Utiliser une classe de trait d'encre qui ne soit pas écrasée par `.cell`.

## À discuter

- `bac-ed` : la dérivation de 5 lignes est entièrement passive, sans ligne choisie par l'élève (cible B3 de `07-regles-du-format.md` l. 33 et 49 ; `lois-de-newton-moteur.js` l. 546-554). → Faire choisir au moins la ligne de projection sur `(A, i⃗₁)`.
- `virage-pari` : le sous-titre et le schéma notent le rayon `R = 25 m` tandis que les formules `apres` emploient `ρ` (`a_N = v²/ρ`) sans dire que sur un arc de cercle $\rho = R$ (`lois-de-newton-moteur.js` l. 287, 298-299). → Préciser « ici $\rho = R$ » dans `apres`.
- `pente-t2` : la même question (« lire $a$ sur $x = f(t^2)$ » avec les trois mêmes options `2×pente / pente / pente/2`) revient à l'identique dans `bac2-a` et `q2`, et l'indice du 3e choix dans `pente-t2` (l. 523) et `bac2-a` (l. 604) donne directement `a = 2 × pente` (`lois-de-newton-moteur.js` l. 520-524, 601-605). → Reformuler l'indice en question (« Que vaut le rapport $x/t^2$ dans $x = \frac{1}{2}a t^2$ ? »).
- `bilan` : les quatre copies (`q1` à `q4`) sont toutes fautives alors que chacune inclut une option « aucune : … » (`lois-de-newton-moteur.js` l. 636-675). → Inclure une copie juste afin que l'option « aucune » reste crédible.
- `exercice 1` : dans la variante chronophotographie, l'énoncé fournit $M_4M_6$ alors que Q2 donne directement la valeur numérique de $v_5$, laissant $M_4M_6$ inutilisée (`exercices/lois-de-newton.js` l. 107, 116). → Demander $v_5$ ou retirer $M_4M_6$ de l'énoncé si $v_5$ est donnée.

## Décompte et périmètre non vérifié

- **Décompte** : 5 bloquants, 9 à corriger, 5 à discuter (19 constats).
- **Non vérifié** : thème sombre (`--theme sombre`), mode voix, et les contrôles POSIX (`scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `liens-fichiers`) sous Windows natif.

## Suite donnée par la séance de finitions (14 décembre)

Chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) avant d'être confié au correcteur (ADR 0052) : options relues, calculs de tolérance refaits, captures à 1280 et à 390 px. La correction est le commit f0e47ec (branche `correction/ldn-neon`), repris ici. La séance a relu le diff et regardé à 390 px `normale` et `bac2-b` avant réponse, et `bac-a` après réponse.

**Bloquants**
- **sav-test** : confirmé et corrigé. Le bouton de saut, la promesse « La suite te le rappelle » et la phrase d'en-tête sont retirés. Après une erreur, l'`apres` rappelle les dérivées de *t*² et de *t*.
- **normale, bac2-b (g non donné)** : confirmé et corrigé.
  - g = 10 m·s⁻² est dans le sous-titre de chaque étape qui calcule avec g.
  - Dans `bac2-b`, une phrase hors citation dit que la force motrice est supprimée sur AB. La citation n'est pas touchée.
- **exercices 6 et 7 (tolérances)** : confirmé et corrigé. Les questions calculées depuis une lecture graphique héritent de sa tolérance (12 %). Sur 400 tirages et cinq lectures acceptées, 932 refus sur 9 495 réponses avant correction, 0 après. Aucun leurre n'entre dans la nouvelle tolérance.
- **exercice 7 (étiquettes)** : confirmé et corrigé. Les étiquettes sont « pente doublée » (Q2), « signe de P_x sur un axe descendant » (Q1) et « poids ajouté au lieu d'être retranché » (Q3).

**À corriger**
- **vote majoritaire** (sav-test, dimension, plan-ed, horaire-x, exercices 3, 5 et 7) : confirmé et corrigé. Un leurre change désormais deux morceaux à la fois. Le vote par morceaux, sur 200 tirages, désignait la bonne réponse dans 100 % des cas aux exercices 5 Q1, 7 Q1 et 3 ; il ne la désigne plus jamais.
- **masse-pari** : écarté. L'état intermédiaire 0,75 kg n'est pas reproduit : la bande de révélation passe de 0,50 à 1,00 kg.
- **bac-a** : confirmé et corrigé. L'étiquette « entre deux traits » est ancrée à gauche du point et reste dans le cadre à 390 px.
- **pousse-pari, frein** : confirmé et corrigé. La ligne de lecture et la seconde ligne d'échelle sont aérées.
- **delta** : confirmé et corrigé. Le texte dit « Entre M₃ et M₅ ».
- **exercice 7 (étiquettes partagées)** : confirmé et corrigé (voir plus haut).
- **contour pâle du bus et du solide** : écarté. Il est lisible à la capture de `referentiel`.

**À discuter**
- **bac-ed** : écarté. Selon B6, le premier sujet est l'exemple commenté ; c'est le second (2022 R) que l'élève complète.
- **virage-pari** : confirmé et corrigé (« ici ρ = R »).
- **pente-t2, bac2-a** : confirmé et corrigé. L'indice devient une question sur le coefficient de *t*².
- **bilan (copies toutes fautives)** : écarté. La question est neutre depuis 507c483 (« Que penses-tu de cette copie ? »), comme pour limites.
- **exercice 1** : confirmé et corrigé. v₅ se calcule avec M₄M₆ au lieu d'être donnée.

**Vu en plus, non corrigé**
- Dans la ligne « Au programme » des exercices 5 à 7, la flèche combinante de v⃗G et a⃗G s'affiche comme un carré vide. Elle vient du libellé du référentiel, hors de la leçon.

**Contrôles du correcteur sur f0e47ec** : next build ; pilotes-parcours 40/40 à 1280 et à 390 ; pilotes-fuites 0 ; pilotes-regles vert ; pilotes-exercices 2 100 tirages sans défaut ; captures d'exercices 0 défaut ; jetons, contrastes, tsc, catalogue `--strict`, typographie verts. La batterie `verif-commit.sh` de ce commit est rejouée avant la pousse.

**Non vérifié**
- Les bandes des autres étapes du jeu `table`, touchées par le déplacement de la ligne de lecture.
- La saisie des tolérances dans le navigateur (simulation seulement).
