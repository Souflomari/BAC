# Relecture à l'aveugle : `limites` (Limites et continuité en un point)

- **Commit relu (`claude/vibrant-fermi-v1lxj5`)** : `17f46d1a`
- **Date** : 2026-12-11
- **Périmètre** : `/pilote/limites` (33 étapes, bureau 1280×800 avec mauvais essais et bandes de mouvement réel + mobile 390×844), `/pilote/limites/exercices` (8 gabarits, 50 tirages contrôlés par gabarit + 1 000 tirages sur les cas limites de l'exercice 1, rendu bureau et mobile), moteur, scènes, outils, feuille de style et plan (`docs/refonte/specs/limites-continuite.md`).
- **Condition d'aveugle** : aucun rapport existant de `docs/revue-externe/rapports/` ni aucun fichier de `docs/revue-externe/etalon/` n'a été ouvert.

## Bloquant

- `q1`, `q2`, `q3` : `q1` annonce explicitement « Trois copies fautives, pour finir » (`web/src/components/pilote/limites-moteur.js` l. 308) et les trois questions demandent « Quelle est son erreur ? » (`l. 308`, `314`, `320`), ce qui présuppose une faute dans chaque copie et disqualifie d'avance le leurre « aucune : … » présent aux trois étapes (`l. 311`, `317`, `323`, vérifié sur capture `30-q1-avant.png`). → Reformuler en « Trois copies d'élèves, pour finir » et « Que penses-tu de cette copie ? », ou remplacer chaque leurre « aucune : … » par une mauvaise identification d'erreur.
- `fi-nom` : le leurre `3/0` (`web/src/components/pilote/limites-moteur.js` l. 117) est marqué faux au motif qu'un « nombre non nul divisé par 0⁺ ou par 0⁻ est déterminé », alors que `3/0` sans signe au dénominateur n'est pas déterminé (ainsi `(x + 1)/(x − 2)` en `2` tend vers `−∞` à gauche et `+∞` à droite et n'a pas de limite en `2`) et contredit le tableau des cas déterminés de la même étape (`l. 120`, qui écrit `ℓ / 0⁺ ou ℓ / 0⁻`). → Remplacer le leurre `3/0` par `3/0⁺` (ou `3/0⁻`).
- `retour-cuve` : la rétroaction de la bonne option (`web/src/components/pilote/limites-moteur.js` l. 256, vérifié sur capture `24-retour-cuve-apres.png`) affirme « Ce nombre est positif pour tout *t* » à propos de `3 000/(10t + 100)`, ce qui est faux pour `t ≤ −10` (expression négative pour `t < −10` et non définie en `t = −10`) ; la formule de `apres` (`l. 259`) écrit également `3 000/(10t + 100) > 0` sans indiquer `t ≥ 0`. → Écrire « pour tout *t* ≥ 0 » dans la rétroaction et dans la ligne de `apres`.

## À corriger

- `rappel` : la scène affichée avant et pendant la question (`web/src/components/pilote/limites-moteur.js` l. 167, `set: Z('cuve', {dz: T.DZ_JOURS, cb: 1, asy: 1})`, vérifié sur capture `15-rappel-avant.png`) montre la courbe de la cuve et son asymptote « 30 g/L », sans rapport avec la limite demandée `lim_{x→+∞} (10x + 7)/(2x² − 3) = 0` ; de plus, l'`apres` (`l. 174`) emploie le symbole d'équivalence asymptotique `\sim` (`(10x + 7)/(2x² − 3) ~ 10x/(2x²)`), notation post-bac hors programme de 2ème Bac marocain et jamais définie dans la leçon. → Afficher une scène neutre ou la courbe du quotient étudié au `reveal`, et remplacer `\sim` par une égalité de limites ou une factorisation par `x` et `x²`.
- `trois` : dans l'encart de `u(x) = √(x² + 4x) − x` (`web/src/components/pilote/limites-scenes-a.js` l. 171-182), la chaîne `u(x) = √(x² + 4x) − x  (+∞ − ∞)` (`l. 181`) perd son double espace en SVG et se lit comme un produit `− x(+∞ − ∞)` sur 1280 px (`08-trois-entree-bande.png`) comme sur 390 px (`08-trois-entree.png`) ; à 390 px, la graduation `3` touche ce titre, `y = 2` touche la courbe et `u(100) = 1,98` / `u(1000) = 1,998` se serrent contre le bord droit de l'encart. → Séparer la forme par un point médian (`· forme +∞ − ∞`, ou une seconde ligne), agrandir légèrement le cadre `EB` et relever l'étiquette `y = 2`.
- `bac-calc` : l'étape (`web/src/components/pilote/limites-moteur.js` l. 271-279, capture `26-bac-calc-avant.png`) demande la factorisation du numérateur devant un repère vide sans rappeler le quotient `(e^{2x} − 4e^x + 3)/(e^{2x} − 1)` à calculer. → Rappeler l'expression de la limite de 1 c) dans un encadré court ou dans le sous-titre de scène.
- `bac-2-droite` : l'encadré d'énoncé (`web/src/components/pilote/limites-moteur.js` l. 291, capture `28-bac-2-droite-avant.png`) ne répète que « 8. a) (0,5) Etudier la continuité de h au point 0 », alors que les formules de `h(x)` et la valeur `f(0) = 0` ont disparu du panneau et n'apparaissent pas sur la scène (repère vide), obligeant l'élève à retenir l'étape précédente pour relier `h` et `f` pour `x > 0`. → Rappeler dans l'encadré la définition de `h` pour `x > 0` (`h(x) = f(x)`) et le résultat de la question 1 (`lim_{x→0⁺} f(x) = f(0) = 0`).
- `cuve-curseur` : le bouton « Montre-moi » (`web/src/components/pilote/limites-moteur.js` l. 386-387) passe `S.tMontre = true` et appelle `ctx.majNav()` dès le clic, avant que la boucle asynchrone de 2,4 s n'ait avancé jusqu'au dernier cran `100 000 min` (captures `04-cuve-curseur-fin.png` à 1280 px et 390 px montrant `Temps t = 10 min` avec `Suivant →` déjà actif). → Activer `S.tMontre` et appeler `ctx.majNav()` à la fin de l'animation (ou laisser l'animation se terminer avant de déverrouiller « Suivant »).
- `zero-zero`, `conjugue`, `droite` : après avoir insisté à `factoriser` (`web/src/components/pilote/limites-moteur.js` l. 165-166) sur la nécessité d'écrire `x ≠ 2` avant de simplifier par le facteur nul, les formules TeX de `apres` dans `zero-zero` (`l. 183`), `conjugue` (`l. 192`) et `droite` (`l. 245`) simplifient directement sans rappeler la condition sur `x` (`x ≠ 2` et `x ≠ −2` ; `x ≥ 0, x ≠ 4` ; `x > 0`). → Ajouter la condition d'existence en tête de chaque égalité simplifiée, comme dans `factoriser` (`l. 165`) et `bac-calc` (`l. 278`).
- `gendarmes` : la bonne option (`f tend vers 3`, 13 caractères, `web/src/components/pilote/limites-moteur.js` l. 200) est presque trois fois plus courte que les deux leurres (33 et 35 caractères, `l. 201-202`) et est la seule à proposer une limite numérique, ce qui la rend repérable à sa forme. → Harmoniser la forme et la longueur des options (par exemple en ajoutant un leurre de même forme « `f` tend vers … » ou en raccourcissant les deux leurres).
- `bac` : l'indice du leurre « conclure que la limite vaut 0 » (`web/src/components/pilote/limites-moteur.js` l. 268 : « Le numérateur tend vers 0, mais le dénominateur aussi : lis la forme. ») reprend mot pour mot « lire la forme » de la bonne option (`l. 267` : « remplacer x par 0 pour lire la forme »). → Reformuler l'indice sans reprendre les mots de la bonne réponse (« Que valent le numérateur et le dénominateur quand on remplace x par 0 ? »).
- `sav-test` : sur écran mobile 390 px (`01-sav-test-apres.png`), l'indice `x→+∞` de la dernière ligne `lim_{x→+∞} √x = +∞` (`web/src/components/pilote/limites-scenes-a.js` l. 31) est réduit sous le seuil de lisibilité lors du dégonflage. → Donner à `lim_{x→+∞} √x = +∞` une ligne ou une classe lisible à 390 px, sans chevauchement vertical.
- `quotient`, `rappel`, `trou`, `factoriser`, `zero-zero`, `conjugue`, `gendarmes`, `composee`, `continu-pari`, `droite`, `retour-cuve`, `q1`, `q2`, `q3`, `fin` : de nombreux nombres calculés ou coefficients d'énoncé sont écrits en dur dans `web/src/components/pilote/limites-moteur.js` au lieu de provenir de `limites-outils.js` (par exemple `12`, `4`, `3`, `5` à `l. 141` ; `10`, `7`, `2`, `3`, `5` à `l. 174` ; `30` à `l. 250` et `l. 355` ; coefficients et valeurs aux `l. 36-38`, `151`, `165`, `176-183`, `185-193`, `198-200`, `207-214`, `218-227`, `241-245`, `310-324`). → Déplacer ces paramètres dans `limites-outils.js` et les interpoler dans `limites-moteur.js`.
- `exercice 1` : dans `web/src/components/pilote/exercices/limites.js`, (a) pour `m < n` lorsque le terme constant `c0` du numérateur vaut `0` (reproduit sur la graine 391 : `(3x² − 5x)/(5x³ − 6x² + 8x − 3)`, 3 tirages sur 1 000), `constOk` (`l. 135`) ne vérifie pas `c0 !== 0`, donc le leurre `c0/e0 = 0` se confond avec la bonne réponse `$0$` et est supprimé par `sansDoublon`, réduisant le QCM à 3 options au lieu de 4 ; (b) les corrections des cas `m > n` (`l. 133`) et `m < n` (`l. 144`) utilisent le symbole `\sim` hors programme de 2ème Bac. → Ajouter `c0 !== 0` dans `constOk` (`l. 135`) et écrire les corrections par égalité de limites sans `\sim`.
- `exercice 2` : dans le cas (b) (`web/src/components/pilote/exercices/limites.js` l. 200), le champ `sujet` porte une note interne d'auteur : `"la quantité conjuguée (entraînement : aucun sujet transcrit ne la demande)"` ; par ailleurs `l. 170` contient du code mort (`&& false`) et l'étiquette d'erreur `l. 194` dit `"le +2 du conjugué perdu"` même lorsque `c` vaut `1`, `3` ou `4`. → Remplacer `sujet` par `"la quantité conjuguée"`, nettoyer la condition `l. 170` et renommer l'étiquette d'erreur en `"terme constant du conjugué perdu"`.
- `exercice 3` : les questions Q1 et Q2 s'affichent ensemble dans `web/src/components/pilote/exercices/limites.js` (`l. 241-244`), et Q2 propose des interprétations géométriques qui mentionnent toutes des limites infinies ou latérales (« asymptote », « les limites à gauche et à droite diffèrent »), ce qui disqualifie d'avance le leurre « c'est une forme indéterminée : pas de limite » de Q1 (même fuite entre Q2 « où ℓ est la limite trouvée » et Q1 « pas de limite » dans `exercice 1`, `l. 146-152`, lorsque `m < n`). → Masquer Q2 tant que Q1 n'est pas validée, ou ajouter à Q2 une option compatible avec l'absence de limite.
- `exercice 6` : dans le cas `(c)` avec bornes de limites différentes (`diff = true`, reproduit sur la graine 44, `web/src/components/pilote/exercices/limites.js` l. 398-401), la bonne option (`"on ne peut pas conclure : les deux bornes n'ont pas la même limite"`, 66 caractères) est plus de trois fois plus longue que la médiane des leurres (18 caractères pour `"$f(x)$ tend vers $0$"` et `"$f(x)$ tend vers $1$"`) et la seule à porter une justification. → Raccourcir la bonne option en `"on ne peut pas conclure"` et déplacer la justification dans la correction.

## À discuter

- `cuve` : les deux leurres (`120 g/L` et `85,7 g/L`, `web/src/components/pilote/limites-moteur.js` l. 79-81) sont tous deux supérieurs à la concentration de l'eau salée versée (`30 g/L`), si bien que `24 g/L` est la seule réponse physiquement possible pour un mélange d'eau pure et d'eau à `30 g/L`. → Remplacer un des deux leurres par une erreur plausible ≤ `30 g/L` (par exemple `30 g/L`) si l'on veut éviter une élimination par simple majoration physique.
- `trou` : juste après `berkeley` (`web/src/components/pilote/limites-moteur.js` l. 145-149), dont l'`apres` conclut déjà « on ne divise jamais par 0, on regarde où va le rapport quand *o* s'approche de 0 », le pari `trou` (`l. 150-156`) reprend la même intuition avec la phrase d'aide « Mais tout près de 2, *f*(*x*) existe ». → Retirer cette phrase avant le pari pour préserver le doute de prédiction.
- `fi-nom` : le tableau des cas déterminés (`web/src/components/pilote/limites-moteur.js` l. 120) donne `(+∞) + (+∞) → +∞` mais omet `(−∞) + (−∞) → −∞`. → Regrouper sur une ligne `(±∞) + (±∞) (même signe) → ±∞`.
- `exercice 5` : dans `continuite-droite` (`web/src/components/pilote/exercices/limites.js` l. 317 et `334`), le numérateur est affiché déjà factorisé `x(px + q)/(rx)`, rendant la simplification par `x` immédiate par rapport à l'étape `droite` (`(x² + 3x)/(2x)`). → Afficher le numérateur développé `px² + qx`.
- `exercice 7` : l'indice de Q3 (`web/src/components/pilote/exercices/limites.js` l. 471) écrit `${a}` au lieu de `mn(a)` (produisant `-1` avec un tiret ASCII quand `a = -1`). → Remplacer `${a}` par `${mn(a)}`.

## Décompte et non vérifié

- **Décompte** : 3 bloquants, 14 à corriger, 5 à discuter (22 constats).
- **Contrôles exécutés** : `pilotes-fuites-ecran.mjs --pilote limites --detail` (0 signalement E1/E2 sur 24 questions / 33 étapes), captures bureau 1280×800 avec mauvais essais et bandes de mouvement réel (`170` images), captures mobile 390×844 (`90` images), audit de 50 tirages par gabarit sur les 8 exercices (+ 1 000 tirages sur `exercice 1`), vérification navigateur de `/pilote/limites/exercices` à 1280×800 et 390×844 (0 erreur console/page, 0 erreur KaTeX, 0 débordement horizontal), recalcul indépendant de toutes les valeurs numériques de la leçon et des exercices.
- **Non vérifié** : thème sombre (non capturé), lecture vocale, textes originaux complets de Berkeley (1734) et Cauchy (1821) hors résumés du plan, `pilotes-fuites.mjs` (échoue sous Windows natif sur le chargeur ESM des chemins `c:`), et contrôles POSIX (`verif-commit.sh`, `pilotes-parcours.mjs`, `pilotes-regles.mjs`).

## Suite donnée par la séance de finitions (12 décembre)

Chaque constat a d'abord été vérifié dans le code de `finitions/11-dec` (90778f9), selon l'ADR 0052. Les constats visuels (trois, sav-test) ont été confirmés par le correcteur sur capture avant d'être corrigés. Les corrections sont dans les commits f60168c, 2d40384 et a58c8f4 (branche `correction/limites-neon`), intégrés sur `finitions/11-dec`. La séance a relu le diff et regardé à 390 px, avant réponse, les captures de gendarmes, rappel et bac-2-droite. Après intégration, pilotes-fuites-ecran ne signale rien de neuf sur les 27 leçons, et `--strict` passe.

**Bloquants**
- **q1, q2, q3** : confirmé et corrigé. « Trois copies d'élèves, pour finir » et « Que penses-tu de cette copie ? » ; les leurres « aucune » deviennent « aucune erreur ».
- **fi-nom** : confirmé et corrigé. Le leurre devient « 3/0⁺ » et sa rétroaction suit.
- **retour-cuve** : confirmé et corrigé. « pour tout t ≥ 0 », dans la rétroaction comme dans `apres`.

**À corriger**
- **rappel** : confirmé et corrigé.
  - La scène est neutre ; la courbe du quotient n'apparaît qu'à la révélation.
  - `\sim` est remplacé par une factorisation par x et x².
- **trois** : confirmé sur capture et corrigé. La forme « +∞ − ∞ » est sur une seconde ligne, et « y = 2 » est sorti du cadre ; plus aucun chevauchement à 390 px.
- **bac-calc** : confirmé et corrigé. La question 1 c) est rappelée, mot pour mot.
- **bac-2-droite** : confirmé et corrigé.
  - L'énoncé cité est rappelé : f, f(0) = 0, la question 1, h, la question 8 a).
  - Le résultat « lim f = 0 » n'est pas rappelé, pour ne pas désigner la bonne option.
- **cuve-curseur** (Montre-moi) : confirmé et corrigé. « Suivant » ne s'active qu'en fin de boucle.
- **zero-zero, conjugue, droite** : confirmé et corrigé. La condition sur x est écrite en tête des égalités.
- **gendarmes** : confirmé et corrigé. Trois options non chiffrées, de longueurs proches.
- **bac** : confirmé et corrigé. L'indice devient « Que valent le numérateur et le dénominateur quand on remplace x par 0 ? ».
- **sav-test** : confirmé sur capture et corrigé. La dernière formule a sa propre ligne, à la taille des autres.
- **nombres en dur** : confirmé, non corrigé. Le déplacement serait important, sans défaut visible pour l'élève.
- **exercice 1** : confirmé et corrigé.
  - `constOk` teste `c0 !== 0`. Sur 20 000 graines, l'ancien code donnait 51 QCM à 3 options ; le nouveau, aucun.
  - `\sim` est remplacé par une mise en facteur.
- **exercice 2** : confirmé et corrigé.
  - `sujet` devient « la quantité conjuguée ».
  - Le code mort est retiré.
  - L'étiquette devient « terme constant du conjugué perdu » (catalogue et graphe mis à jour).
- **exercice 3** : confirmé et corrigé.
  - Q2 gagne une option compatible avec l'absence de limite.
  - Même correction dans l'exercice 1 pour m < n.
- **exercice 6 (c)** : confirmé et corrigé. La bonne option devient « on ne peut pas conclure » ; la justification passe dans la correction.

**À discuter**
- **cuve** : corrigé. Un leurre devient 30 g/L, physiquement possible.
- **trou** : corrigé. La phrase d'aide placée avant le pari est retirée.
- **fi-nom** : corrigé. La ligne devient « (±∞) + (±∞), de même signe → ±∞ ».
- **exercice 5** : corrigé. Le numérateur est développé.
- **exercice 7** : corrigé. Le moins s'écrit avec `mn(a)`.

**Contrôles du correcteur sur a58c8f4**
- pilotes-parcours : 33/33, à 1280 comme à 390.
- pilotes-fuites : 0.
- pilotes-regles : vert.
- pilotes-exercices sur 1 000 tirages : aucun défaut.
- Captures d'exercices : 0 défaut.
- Jetons, contrastes, tsc, `--strict`, typographie : verts.

**Non vérifié**
- Le thème sombre.
- Les captures à 390 px des exercices 4, 6, 7 et 8 (aucun défaut mesuré, mais non regardées).
- Les étapes touchées à 1280, hors trois et rappel.
