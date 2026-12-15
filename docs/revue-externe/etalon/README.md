# Le jeu d'étalonnage des relecteurs

> Né de l'[audit du 4 décembre](../../audits/2026-12-04-audit-chaine-sota.md) (§1, §4) : nous ne savions pas
> quelle part des défauts notre relecteur trouve. Ce dossier le mesure.

## Ce que c'est

Un **cas** est une leçon pilote à un commit précis, et la liste des défauts que des relectures passées y
ont trouvés, étape par étape. Un fichier par cas dans [`cas/`](cas/). Chaque défaut porte le numéro du
point dans le rapport (`n`), sa gravité, la clé de l'étape (`cle` ; `exercice N`, `bilan` ou `page` quand
ce n'est pas une étape), un `type`, ce qu'il faut regarder pour le voir (`visible` : `statique`,
`mouvement` ou `revelation`) et un résumé. Un point qui touche plusieurs étapes donne une entrée par
étape, avec le même `n`. Les points « à discuter » n'entrent pas. Les remarques du rapport 23 sur le
lecteur commun aux trois leçons, qui n'étaient classées ni bloquantes ni à corriger, n'entrent pas non plus.

| Cas | Leçon | Commit | Bloquants | À corriger | Entrées | Usage | Rapport |
|---|---|---|---|---|---|---|---|
| `dipole-rl-1` | dipole-rl | `799cc909` | 7 | 17 | 37 | exemple | 16 |
| `dipole-rl-2` | dipole-rl | `735ba9ff` | 4 | 12 | 21 | exemple | 23 |
| `complexes-1` | complexes | `d25292d3` | 8 | 16 | 32 | exemple | 16 |
| `tnt-1` | transformations-non-totales | `0d9fb972` | 9 | 15 | 46 | mesure | 16 |
| `tnt-2` | transformations-non-totales | `735ba9ff` | 4 | 8 | 17 | mesure | 23 |
| `complexes-2` | complexes | `735ba9ff` | 3 | 13 | 25 | mesure | 23 |
| `acides-bases-1` | acides-bases | `d45bcc6f` | 9 | 11 | 48 | mesure | 21 |
| `dosage-1` | dosage | `7756c06b` | 14 | 19 | 85 | mesure | 20 |
| `dosage-2` | dosage | `accb273f` | 0 | 16 | 22 | mesure | 22 |

Bloquants et « à corriger » comptent les **points** du rapport (ils redonnent ses décomptes) ; les entrées
comptent les couples point × clé. Le champ `preuve_commit` de chaque cas dit comment le commit a été
établi. Pour les trois cas du rapport 23, les fichiers des leçons sont identiques de la reprise du
25 novembre à `735ba9ff` ; le commit suivant (`5417b0a2`) ne retouche que la ponctuation de quelles
options non citées, si bien que le choix entre les deux ne change aucun défaut.

**Exemple ou mesure : la répartition est fixe.** Les cas `exemple` nourrissent
[`exemples.md`](../../../.claude/skills/relecture-navigateur/exemples.md), lu par le relecteur ; leur
mesure ne vaut donc rien. Seuls les cas `mesure` mesurent. Une précaution : `complexes-2` (mesure) garde
quelques défauts déjà vus dans `complexes-1` (exemple), à moitié corrigés entre-temps (le triangle de
`module-somme`, le leurre de l'exercice 8, l'égalité avec une racine de négatif) ; aucun d'eux n'est
dans les exemples.

## La limite, dite honnêtement

La liste ne contient que **ce que des relecteurs ont trouvé**. Elle n'est pas la liste de tous les
défauts. Un constat qui n'y est pas peut être un vrai défaut nouveau ou un faux positif : il s'arbitre à
la main, en regardant la capture. Le rappel mesuré est donc un **rappel sur les défauts connus**, et un
relecteur meilleur que ceux d'hier peut avoir l'air de faire du bruit. Deux autres limites : le
rapport 22 (`dosage-2`) a été fait en lisant le code, sans navigateur ; et l'appariement par clé est
large (un constat sur une étape « retrouve » tous les défauts connus de cette étape), d'où l'affichage
côte à côte, à confirmer par un humain. Les entrées `page` ne se retrouvent que si le constat est lui
aussi rangé sous `page`.

## Comment on s'en sert

1. Choisir un cas `mesure`. Partir d'une copie de travail détachée sur son commit
   (`git checkout --detach <commit>` ; pour `acides-bases-1` et les deux `dosage`, d'abord
   `git fetch origin antigravity/acides-bases antigravity/dosage`). Le relecteur ne doit voir ni ce
   dossier ni le rapport du cas ; pour `dosage-2`, qui est une vérification, il reçoit le rapport 20
   comme rapport précédent, comme le vérificateur d'alors.
2. Faire relire la leçon : notre relecteur (agent `relecteur-navigateur`), Neon avec le flux
   `relire-lecon`, ou un contrôle automatique. Le rapport se rend sous la forme de la chaîne `lecon`
   (`{ "bloquants": [{ "cle", "defaut", "preuve", "correction" }], "aCorriger": [...], "aDiscuter": [...] }`) ;
   un Markdown simple (clés entre accents graves en tête de point) est accepté en repli.
3. Depuis `web/` : `node scripts/etalon-score.mjs --cas <id> --relecture <fichier> [--json]`
   ([le script](../../../web/scripts/etalon-score.mjs)). Il imprime chaque défaut connu à côté des
   constats de la relecture sur la même clé, puis le rappel sur les bloquants, sur l'ensemble, par
   `type` et par `visible`, et la liste « à arbitrer ».
4. Confirmer à la main les appariements douteux et arbitrer les constats hors liste. Un vrai défaut
   nouveau peut s'ajouter au cas, avec sa source : la liste ne fait que grandir.

## Première mesure : notre relecteur, le 5 décembre 2026

Le relecteur de la chaîne (`relecteur-navigateur`, avec le paquet de captures et les exemples notés), rejoué
à l'aveugle sur quatre cas de mesure, une seule passe par cas. Constats bruts et comptages dans
[`mesures/2026-12-05-relecteur/`](mesures/2026-12-05-relecteur/). L'appariement se fait par clé d'étape : un
constat sur la bonne étape compte comme « retrouvé » même s'il vise autre chose, donc ces chiffres sont des
**plafonds**.

| Cas | Bloquants retrouvés | Tous défauts retrouvés | Constats hors liste (à arbitrer) |
|---|---|---|---|
| `tnt-1` | 5 / 13 | 21 / 46 | 9 |
| `tnt-2` | 5 / 7 | 8 / 17 | 8 |
| `acides-bases-1` | 8 / 17 | 18 / 48 | 6 |
| `dosage-1` | 12 / 23 | 37 / 85 | 1 |
| **Ensemble** | **30 / 60 (50 %)** | **84 / 196 (43 %)** | 24 |

Par type, sur les quatre cas : réponse lisible avant la question 20 / 32 ; forme des options 11 / 18 ; mise en
page 23 / 36 ; texte 16 / 50 ; **science 4 / 17** ; **exercices 1 / 20** ; défauts visibles seulement en
mouvement 1 / 5, à la révélation 4 / 10.

Les trois autres composants, sur les mêmes cas (étapes portant une fuite connue : 45) :

| Composant | Étapes signalées | Dont sur une fuite connue | Fuites connues touchées |
|---|---|---|---|
| `pilotes-fuites` (texte du moteur) | 24 | 11 | 24 % |
| `pilotes-fuites-ecran` (écran rendu) | 11 | 7 | 16 % |
| candidat aveugle | 104 sur 109 questions | 30 | 79 % |

Ce que cela dit. **Une passe de relecture trouve la moitié des défauts bloquants connus** : c'est pourquoi une
seconde relecture en trouvait toujours. Le relecteur regarde l'écran et la forme, peu la science, presque
pas les exercices. Les deux contrôles automatiques sont étroits mais justes une fois sur deux : ils gardent
leur place de filet. **Le candidat aveugle signale presque toutes les questions : il ne trie rien, il sort
de la chaîne.** Limites : quatre cas, une passe, un seul relecteur ; les listes de défauts connus viennent
elles-mêmes de relecteurs de la même famille de modèles ; le paquet de captures n'a pas pu être produit pour
`acides-bases-1` (leçon trop ancienne pour l'outil), où le relecteur a donc travaillé sans lui.

## Deuxième mesure : deux lecteurs spécialisés, le 5 décembre 2026

Deux lecteurs sans navigateur, chacun avec une seule question, sur `tnt-1` et `dosage-1` : l'un refait la
science et les calculs, l'autre tire et recalcule les exercices. Constats bruts dans
[`mesures/2026-12-05-lentilles/`](mesures/2026-12-05-lentilles/). Même appariement par clé, mêmes plafonds
(une clé « exercice n » est retrouvée dès qu'un constat porte sur cet exercice).

| Cas | Bloquants : relecteur seul → avec les deux lecteurs | Tous défauts | Science | Exercices |
|---|---|---|---|---|
| `tnt-1` | 5 / 13 → 9 / 13 | 21 / 46 → 32 / 46 | 0 / 4 → 3 / 4 | 0 / 6 → 6 / 6 |
| `dosage-1` | 12 / 23 → 18 / 23 | 37 / 85 → 62 / 85 | 3 / 10 → 5 / 10 | 0 / 11 → 11 / 11 |
| **Ensemble** | **17 / 36 (47 %) → 27 / 36 (75 %)** | 58 / 131 → 94 / 131 | 3 / 14 → 8 / 14 | 0 / 17 → 17 / 17 |

Coût : environ 220 000 jetons et dix minutes par lecteur, sans construire le site. Les deux lecteurs ont aussi
rendu 16 constats hors liste ; trois, vérifiés à la main, sont de vrais défauts encore présents dans la leçon
en ligne (une tolérance de 1 % sur une valeur proche de 1 qui accepte une réponse fausse, une correction qui
dit « le pH est l'exposant de dix » pour une mantisse différente de 1, un retour qui affirme « très
inférieur » quand le tirage ne le garantit pas).

Décision : les deux lecteurs entrent dans la chaîne `lecon` à côté du relecteur dans le navigateur
(`.claude/agents/relecteur-science.md`, `relecteur-exercices.md`), et passent une fois sur chaque leçon déjà en
ligne. La science reste le point faible (8 sur 14) : c'est là que le regard d'une autre famille de modèles
(lot 7 et lot 8 de la file d'Antigravity, solveur par l'API) est attendu.


## Troisième mesure : Neon (famille Gemini, dans Antigravity), le 10 décembre 2026

Neon a relu à l'aveugle les quatre cas de mesure, comme `relecteur-navigateur` dans la première mesure : une passe par cas, le navigateur et le code à disposition. Ses rapports bruts sont dans [`mesures/2026-12-10-neon/`](mesures/2026-12-10-neon/). On les compte avec `etalon-score.mjs`, avec le même appariement par clé que les deux premières mesures ; les chiffres sont donc encore des **plafonds**.

| Cas | Bloquants retrouvés | Tous défauts retrouvés | Hors liste (à arbitrer) |
|---|---|---|---|
| `tnt-1` | 6 / 13 | 27 / 46 | 9 |
| `tnt-2` | 5 / 7 | 11 / 17 | 21 |
| `acides-bases-1` | 13 / 17 | 37 / 48 | 4 |
| `dosage-1` | 20 / 23 | 65 / 85 | 1 |
| **Ensemble** | **44 / 60 (73 %)** | **140 / 196 (71 %)** | 35 |

Le même découpage par type de défaut, sur les quatre cas ; entre parenthèses, notre relecteur seul (première mesure) :

| Type de défaut | Neon | Notre relecteur seul |
|---|---|---|
| réponse lisible avant la question | 18 / 32 | (20) |
| forme des options | 13 / 18 | (11) |
| mise en page | 30 / 36 | (23) |
| texte | 38 / 50 | (16) |
| **science** | **13 / 17** | **(4)** |
| **exercices** | **13 / 20** | **(1)** |
| visible seulement en mouvement | 2 / 5 | (1) |
| visible à la révélation | 5 / 10 | (4) |

Ce que cela dit :

- **En une passe, Neon trouve plus que notre relecteur seul** : 73 % des bloquants contre 50 %. L'écart est le plus net sur la science et les exercices, nos deux points faibles.
- Sur `tnt-1` et `dosage-1`, les seuls cas mesurés avec les trois lecteurs, l'écart disparaît. Les trois lecteurs ensemble retrouvent 27 bloquants sur 36 ; Neon seul en retrouve 26 sur 36.
- Neon ne fait pas mieux sur les réponses lisibles avant la question (18 sur 32) ni sur ce qui ne se voit qu'en mouvement (2 sur 5). Pourtant, Neon lit la vidéo, et pas seulement des images fixes.
- Sur `tnt-2`, Neon rend 21 constats hors liste, contre 8 pour notre relecteur. Ce sont surtout des points de forme et de cohérence. Ils restent à arbitrer, et aucun n'est encore vérifié à la main.

Limites :

- Quatre cas, une seule passe.
- Les listes de défauts connus viennent de relecteurs Claude. Un constat juste que Claude n'avait pas vu compte donc comme « hors liste », pas comme « retrouvé ».
- Neon tourne seulement sur le poste du propriétaire.

Ce que l'on retient, en attendant la décision du propriétaire : Neon devient un **relecteur indépendant de plus**, à côté des trois lecteurs Claude, et ne les remplace pas. Ses forces recouvrent les leurs (science, exercices), et ce sont deux familles de modèles différentes : ses erreurs ne sont pas celles de nos lecteurs. Le faire tourner depuis le conteneur demande une clé d'API Gemini payante.

Sur les clés (lots 7 et 8 de la file d'Antigravity, PR 39 à 50), Neon a refait 1 597 questions et n'a trouvé **aucune clé fausse**. Sur les ambiguïtés qu'il a signalées, deux étaient de vrais défauts d'énoncé, en méiose et en expression génétique ; ils sont corrigés dans la PR 51. Les autres venaient de l'export du questionnaire, qui perdait la formule, la dérivation et la consigne de 85 étapes sur 400 ; l'export est réparé dans la même PR.
