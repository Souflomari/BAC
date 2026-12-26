# Relecture à l'aveugle : `tvi` (Le théorème des valeurs intermédiaires)

- **Commit relu (`claude/vibrant-fermi-v1lxj5`)** : `17f46d1a`
- **Date** : 2026-12-11
- **Périmètre** : `/pilote/tvi` (33 étapes, bureau 1280×800 avec mauvais essais et bandes de mouvement réel + mobile 390×844), `/pilote/tvi/exercices` (6 gabarits, 50 tirages contrôlés par gabarit + 100 tirages ciblés sur les exercices 2 et 5, rendu bureau et mobile), moteur, scènes, outils et plan (`docs/refonte/specs/tvi.md`).
- **Condition d'aveugle** : aucun rapport existant de `docs/revue-externe/rapports/` ni aucun fichier de `docs/revue-externe/etalon/` n'a été ouvert.

## Bloquant

- `sav-test` : question oui/non (`web/src/components/pilote/tvi-moteur.js` l. 77 : « La fonction f est-elle continue au point 1 ? », vérifié sur capture `01-sav-test-avant.png`) dont la bonne option (`l. 79`, 70 caractères : `"continue au point 1 : à gauche, à droite et en 1, on trouve 2"`) est à la fois la plus longue (contre 52 et 51 caractères) et la seule à afficher la valeur calculée `2`, ce qui la trahit à sa forme. → Poser une question ouverte (« Que peut-on dire de f au point 1 ? ») avec trois options de même forme et de longueur proche (toutes sans valeur calculée, ou toutes chiffrées).
- `bac-calc` : la bonne option (`web/src/components/pilote/tvi-moteur.js` l. 258 : `h(−1) = e^{−2} + e^{−1} − 4 < 0`, vérifié sur capture `23-bac-calc-avant.png`) est la seule qui conclut `< 0`, alors que les deux leurres (`l. 259-260`) concluent `> 0` ; comme la question demande de prouver l'existence d'une solution sur `[−1, 0]` et que `h(0) = 2 > 0` se voit immédiatement, la bonne réponse se choisit au seul signe `< 0` sans calculer. → Faire conclure `< 0` à au moins un leurre (par exemple `h(−1) = −e² − e − 4 < 0`) ou retirer l'inégalité `< 0` / `> 0` des trois options.
- `exercice 1` : dans `web/src/components/pilote/exercices/tvi.js`, deux étiquettes d'erreur utilisées dans les options (`l. 129` : `"valeur visée jugée hors de [f(a) ; f(b)]"` et `l. 130` : `"continuité jugée en défaut"`) sont absentes du tableau `erreurs` (`l. 90`) ; de plus, dans le cas `mode === "entre"` (`l. 142-148`, reproduit sur 20 tirages sur 50), la bonne option (`106` à `112` caractères) est environ 1,55× plus longue que la médiane des leurres (`68` à `72` caractères, au-delà du seuil 1,3 de la règle A5). → Ajouter les deux étiquettes dans `erreurs` (`l. 90`) et raccourcir la bonne option de `mode === "entre"` au niveau des leurres.
- `exercice 2` : dans le cas `(a)` (`web/src/components/pilote/exercices/tvi.js` l. 193-208), les questions Q2 et Q3 affichées sous Q1 trahissent Q1 : le leurre `"signe perdu en une borne"` produit deux valeurs de même signe dans 56 tirages sur 56 (contredit par Q3 qui écrit « `f(m)` et `f(m + 1)` sont de signes contraires »), et le leurre `"valeurs des bornes échangées"` donne `f(m) > f(m + 1)` (contredit par Q2 qui dit « `f` est strictement croissante »). → Ne révéler Q2 et Q3 qu'après validation de Q1, ou formuler Q2/Q3 sans présupposer le signe ni le sens de variation avant la réponse à Q1.
- `exercice 5` : dans le cas `(a)` (`web/src/components/pilote/exercices/tvi.js` l. 382-392), les trois options de Q2 affichées sous Q1 écrivent toutes `φ(a) > 0 > φ(b)`, ce qui élimine d'avance le leurre `à f, avec k = x` de Q1 et laisse la bonne option seule avec `φ(b) < 0` dans 34 tirages sur 42. → Masquer Q2 tant que Q1 n'est pas validée, ou ne pas écrire le signe de `φ(a)` et `φ(b)` dans Q2.
- `exercice 4` : le leurre 3 de Q2 (`web/src/components/pilote/exercices/tvi.js` l. 338 : `"de signe inconnu sans la formule de g"`) est directement contredit par l'énoncé (`l. 328`), qui écrit la formule explicite de `g(x)`. → Retirer l'expression explicite de `g(x)` de l'énoncé (inutile puisque le sens de variation et les valeurs `g(lo)`, `g(hi)` sont donnés) ou remplacer ce leurre par une erreur réelle sur le signe de `g`.

## À corriger

- `rappel` : la scène affichée pendant la question (`web/src/components/pilote/tvi-moteur.js` l. 187, `set: Z('sentier', {c1: 1, c2: 1})`, vérifié sur capture `16-rappel-avant.png`) montre le graphique du sentier (deux courbes strictement monotones avec un unique croisement), sans rapport avec l'énoncé sur `[−1 ; 2]` et susceptible d'induire le leurre « exactement une solution ». → Afficher une scène neutre ou liée aux données de `rappel`, sans courbe strictement monotone avant réponse.
- `retour-sentier` : la bonne option (`web/src/components/pilote/tvi-moteur.js` l. 231) écrit « `ce jour-là, m(t) = n(t)` », alors que `t` est une heure et que l'égalité compare la distance du premier jour (`m(t)`) et celle du second jour (`n(t)`). → Remplacer « ce jour-là » par « à cette heure-là ».
- `sentier-curseur`, `dicho-curseur` : les boutons « Montre-moi » (`web/src/components/pilote/tvi-moteur.js` l. 388-389 et `l. 402-403`) passent `S.rMontre = true` / `S.nMontre = true` et appellent `ctx.majNav()` dès le clic, avant la fin des boucles asynchrones (captures `03-sentier-curseur-fin.png` et `28-dicho-curseur-fin.png` avec `Suivant →` actif avant le dernier cran). → N'activer `S.rMontre` / `S.nMontre` et `ctx.majNav()` qu'en fin de boucle.
- `retour-combien` : l'étape (`web/src/components/pilote/tvi-moteur.js` l. 235-242) vient après toute la partie 4 sur la stricte monotonie mais est codée en pari non noté (`BET`, sans `ok`, sans `indice` et sans second essai), alors que le retour de son option 2 commence par « Oui : si m croît et n décroît… » (`l. 239`). → Passer l'étape en `VF` avec indices de second essai (et retirer « Oui : » des paris `saut` `l. 100` et `bolzano` `l. 127`).
- `sav-test`, `entre`, `bac-calc`, `bac-2`, `bac-2-mono`, `bac-2-fin` : plusieurs valeurs ou coefficients calculés sont écrits en dur dans `web/src/components/pilote/tvi-moteur.js` (`3,5` et `−3` `l. 119-122` ; `3x − 1` `l. 79-81` ; `1 + 1 + 0 = 2` `l. 261` ; bornes et valeurs `−1`, `0`, `1` `l. 268-288`) au lieu d'être tirés de `tvi-outils.js`. → Sortir ces paramètres dans `tvi-outils.js` et les interpoler.

## À discuter

- `dicho-etapes` : les deux indices de second essai (`web/src/components/pilote/tvi-moteur.js` l. 307-308) recopient presque à l'identique la rétroaction finale (`"La largeur de départ est 7 − 5 = 2, pas 1."` et `"Une coupe divise la largeur par 2, pas par 10."`). → Formuler chaque indice sous forme de question courte plutôt que d'affirmation.
- `exercice 1` : dans le cas `saut` (`web/src/components/pilote/exercices/tvi.js` l. 134), la bonne option (`105` caractères) est plus longue que les trois leurres (`75` à `89` caractères). → Raccourcir en `"on ne peut pas conclure : f n’est pas continue en c"`.

## Décompte et non vérifié

- **Décompte** : 6 bloquants, 5 à corriger, 2 à discuter (13 constats).
- **Contrôles exécutés** : `pilotes-fuites-ecran.mjs --pilote tvi --detail` (0 signalement E1/E2 sur 24 questions / 33 étapes, 1 info hors porte sur `auxiliaire`), captures mobile 390×844 et bureau 1280×800 avec mauvais essais et bandes de mouvement réel (`sentier-pari`, `sentier-curseur`, `saut`, `image-dec`, `bolzano`, `rappel`, `encadrer`, `bac-calc`, `dicho-moitie`, `dicho-curseur`), audit de 50 tirages par gabarit sur les 6 exercices (+ 100 tirages ciblés sur les exercices 2 et 5), vérification navigateur de `/pilote/tvi/exercices` à 1280×800 et 390×844 (0 erreur console/page, 0 erreur KaTeX, 0 débordement horizontal), recalcul indépendant de toutes les valeurs numériques, racines, étapes de dichotomie et extraits Bac 2021/2024.
- **Non vérifié** : thème sombre (non capturé), lecture vocale, captures 1280×800 en bande des dernières étapes `retour-combien` à `fin` (vérifiées en code et en 390×844), `pilotes-fuites.mjs` (chargeur ESM sous Windows) et contrôles POSIX (`verif-commit.sh`, `pilotes-parcours.mjs`, `pilotes-regles.mjs`).

## Suite donnée par la séance de finitions (11–12 décembre)

Chaque constat a été vérifié dans le code de `finitions/11-dec` (90778f9) avant d'être confié au correcteur (ADR 0052). Les corrections sont dans les commits 1b27143 et 5b002f1 (branche `correction/tvi-neon`), intégrés sur `finitions/11-dec`. La séance a relu le diff et regardé à 390 px les options de bac-calc et de dicho-etapes avant réponse.

**Bloquants**
- **sav-test** : confirmé à 17f46d1, déjà corrigé par la finition du 11 décembre. Les trois options ont la même forme, aucune ne porte la valeur 2, et leurs longueurs sont proches. La question reste « est-elle continue ? », mais les options sont trois conclusions justifiées, pas oui ou non.
- **bac-calc** : confirmé et corrigé. L'inégalité est retirée des trois options, qui deviennent trois lignes de calcul de h(−1) ; « < 0 » ne vient qu'après la réponse. L'énoncé cité est intact.
- **exercice 1** : confirmé et corrigé.
  - Les deux étiquettes sont déclarées dans `erreurs`.
  - Longueur de la bonne option sur 1 000 tirages : 1,03 fois la médiane des leurres au plus en « entre ». Le rapport de 1,55 ne se reproduit plus depuis la finition du 11 décembre.
  - Corrigé en plus : un `\neq` mal échappé produisait un saut de ligne suivi de « eq ».
- **exercice 2 (a)** : confirmé et corrigé. Q2 parle de « strictement monotone », et Q3 ne dit plus rien des valeurs aux bornes ni de leurs signes. Sur 542 tirages de la forme (a), aucun leurre de Q1 n'est contredit par Q2 ou Q3.
- **exercice 5 (a)** : confirmé et corrigé. Les options de Q2 ne portent plus le signe de φ (0 sur 404 tirages).
- **exercice 4** : confirmé et corrigé. Le leurre « de signe inconnu sans la formule de g » devient « nul » (erreur : annulation en α étendue à x < α). Ce leurre est faible, et pourra être repris.

**À corriger**
- **rappel** : confirmé à 17f46d1, déjà corrigé par la finition du 11 décembre (figure neutre, sans courbe).
- **retour-sentier** : confirmé et corrigé. La phrase dit maintenant « à cette heure-là ».
- **sentier-curseur, dicho-curseur** (Montre-moi) : confirmé et corrigé. « Suivant » ne se déverrouille qu'en fin de boucle, mesuré au bureau et au téléphone.
- **retour-combien** : écarté. C'est un pari (BET), une prédiction avant la révélation qui commente l'option choisie ; c'est le format des paris de toutes les leçons. Même raison pour le « Oui : » de saut et de bolzano.
- **nombres en dur** : confirmé, non corrigé. Ce sont surtout les nombres des énoncés de bac cités (2021, 2024) et de la fonction de sav-test ; aucun défaut n'est visible pour l'élève.

**À discuter**
- **dicho-etapes** : confirmé et corrigé. Les indices deviennent des questions : « Quelle est la largeur de l'intervalle de départ ? », « Par quel nombre une coupe divise-t-elle la largeur ? ».
- **exercice 1, saut** : confirmé à 17f46d1, déjà corrigé par la finition du 11 décembre. La bonne option fait au plus 0,98 fois la médiane des leurres.

**Vu en plus, non corrigé**
- **dicho-etapes** : la figure affiche encore « largeur 1/2⁷ ≈ 0,0078 », une valeur de l'étape précédente sur [0 ; 1], au moment où la question porte sur [5 ; 7]. Ce 7 est un leurre de la question, ce qui risque d'y induire.

**Contrôles du correcteur sur 5b002f1**
- next build : vert.
- pilotes-parcours : 33/33 étapes à 1280 et à 390.
- pilotes-fuites : 0.
- pilotes-regles : vert, avec une cible non atteinte, tvi-nom (62 mots pour 60).
- pilotes-exercices : 1 800 tirages, aucun défaut.
- Captures d'exercices : 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict`, typographie : verts.

**Non vérifié**
- Un tirage de la forme (a) de l'exercice 5 à l'écran (comptage seulement).
- Un départ de l'étape en pleine boucle de « Montre-moi ».
- Le thème sombre.
