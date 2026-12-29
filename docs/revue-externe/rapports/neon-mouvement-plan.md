# Relecture pédagogique — `mouvement-plan`

Cible : branche `lecon/mouvement-plan` (`18a052ad`, PR 90), revue aveugle sur `/pilote/mouvement-plan` et `/pilote/mouvement-plan/exercices`.

Contrôles exécutés sur serveur `next dev` (port 3000) :
- `pilotes-fuites-ecran.mjs --pilote mouvement-plan --detail` : `0` signalement E1/E2 sur `21` questions (`33` étapes), `2` infos sur `graphes` (`15` en graduation d’axe ; `21` absent des graduations).
- `pilotes-captures.mjs` `1280×800 --mauvaise` : `33/33` étapes, `168` images, **`24` erreurs de page** (SVG `NaN`, voir Bloquant 2).
- `pilotes-captures.mjs` `390×844 --sans-bandes` : `33/33` étapes, `93` images, **`24` erreurs de page** identiques.
- `pilotes-exercices-captures.mjs` `--tirages 2 --porte` : `390×844` (`14` tirages / `7` exercices, `0` défaut mesuré) et `1280×800` (`14` tirages / `7` exercices, `0` défaut mesuré).
- Recalcul indépendant en Node de toutes les constantes de `mouvement-plan-outils.js` (`ENIG`, `T60`, `T30`, `TRAJ`, `HAUT`, `GR`, `SAV`, `S19`, `S23`) : concordance vérifiée. Citations Bac vérifiées sur `docs/sujets/pc/chute-mouvements-plans.md` (l. 297–319, 2019 N Ex. IV II) et `docs/sujets/_incoming/pc-spc-2023-r.md` (l. 495–574, 2023 R Ex. 4 I). Note : `galere` (`mouvement-plan-moteur.js:169`) respecte la réserve de `mouvement-plan-outils.js:19` (« au XVIIᵉ siècle », « un navire »).
- Audit automatisé `200` tirages sur `exercices/mouvement-plan.js` (`double signe dans enonce` sur `tir-graphes` vérifié comme faux positif : `--` vient de `var(--color-text-secondary)` / `var(--color-text-primary)` dans `svgVxVy`, l. 574–589).

---

## Bloquant

- `q1` — Contradiction directe entre la copie affichée, l’option leurre 2 et sa rétroaction (`web/src/components/pilote/mouvement-plan-moteur.js:64,522-529` ; captures `1280/29-q1-avant.png` et `1280/29-q1-apres.png`). La copie (`QUIZ[0]`, l. 64) affiche `Axe (O, j⃗) vers le haut. a_y = g, donc v_y = g·t + v_0·sin α`, mais l’option leurre `la projection : *v*_{0}·cos α sur Oy` (l. 527) décrit une erreur absente de la copie tout en énonçant une formule fausse (`cos α` sur `Oy`), puis sa rétroaction répond `La projection est juste : la composante verticale de v⃗_{0} est bien v_{0}·sin α.` — l’élève qui choisit ce leurre voit donc une projection fausse qualifiée de « juste ». Correction : remplacer l’option par `la projection : *v*_{0}·sin α sur Oy` afin qu’elle corresponde à la copie et à sa rétroaction.
- `tir` → `origine` — `24` erreurs SVG `NaN` reproduites à l’identique en `1280×800` et `390×844` à la transition de `tir` (18/33) vers `origine` (19/33) (`web/src/components/pilote/mouvement-plan-moteur.js:569`, `web/src/components/pilote/mouvement-plan-outils.js:36`, `web/src/components/pilote/mouvement-plan-dessin.js:28`, `web/src/components/pilote/noyau.js:174-176`). `st.d = 1` (1 ms) déclenche `tweenTo` où `t = d ? Math.min(1, (now - t0) / d) : 1` n’est pas borné à `0` ; lorsque l’horodatage `rAF` précède `t0` d’environ `2,6 ms`, `ease(t) = 4t³` devient fortement négatif, `lerp(0, 4, k)` rend `p.h` négatif, `Math.sqrt(vy * vy + 2 * G * h)` dans `tir()` reçoit `-5747.930593203861` (`NaN`), et `fleche.set()` (`if (l < 3)`) laisse passer `NaN` vers `circle`, `text`, `path` et `line` (`g19.P`, `g19.Pl`, `parP`, `fantP`, `cP`, `cPg`). Correction : du côté de la leçon, passer `st.d = 0` au lieu de `1` (l. 569), borner `Math.sqrt(Math.max(0, ...))` dans `mouvement-plan-outils.js:36`, et tester `if (!Number.isFinite(l) || l < 3)` dans `mouvement-plan-dessin.js:28` (et signaler séparément la borne `Math.max(0, ...)` manquante dans `noyau.js:176`, non modifié ici).

## À corriger

- `page` — `pct()` est un no-op typographique (`web/src/components/pilote/mouvement-plan-moteur.js:572-574`) : les deux remplacements écrivent des espaces ASCII `0x20` (`"$1 %"` et `"$1 $2"`), et les 6 fichiers `mouvement-plan*.js` contiennent `0` espace insécable (`0xA0`) et `0` fine insécable (`0x202F`). Correction : utiliser `\u202F` (ou `\u00A0`) dans les deux remplacements de `pct()` pour souder nombre et unité.
- `bac` — Sous `1280×800`, la bonne option (`définir le système et le référentiel`) est coupée à moitié sous la barre `Choisis d’abord` dans le panneau défilant (`web/src/components/pilote/mouvement-plan-moteur.js:427-439`, capture `1280/22-bac-avant.png`) ; elle est aussi la plus longue (`36` caractères contre `24` et `31`). Correction : compacter le texte ou la citation et raccourcir l’option (par ex. `système et référentiel d’abord`) pour que les trois options restent entièrement lisibles au-dessus de la barre.
- `bac-b` — Le leurre `17,3 m·s⁻¹` (`S19.fauxSin`) s’élimine sans calcul (`web/src/components/pilote/mouvement-plan-moteur.js:462-474`, `web/src/components/pilote/mouvement-plan-outils.js:107`, capture `1280/25-bac-b-avant.png`) : le sous-titre rappelle `CP = 23,5 m pour V_C = 20 m·s⁻¹` alors que le saut doit atteindre `30 m`, donc `V_min` est nécessairement supérieure à `20 m·s⁻¹`. Correction : remplacer ce leurre par une erreur qui reste supérieure à `20 m·s⁻¹` (ou adapter le calcul proposé pour éviter un ordre de grandeur impossible).
- `impact`, `bac-a`, `fin` — Collision visuelle entre `t` italique et l’exposant `²` dans le rendu texte SVG (`captures 1280/20-impact-avant.png`, `1280/24-bac-a-avant.png`, `1280/33-fin-entree.png`, `390/33-fin-entree.png`) : `−5,0·t²`, `−5·t²` et `y = −½·g·t²` se lisent visuellement presque comme `−5,0·i²`, `−5·i²` et `−½·g·i²`. Correction : ajouter un léger `dx` (ou une espace fine) entre un `t` italique et l’exposant `²` dans le générateur d’étiquettes SVG.
- `exercice 3` — À `q4` (`e)` à l’écran, `web/src/components/pilote/exercices/mouvement-plan.js:213-215`, capture `exo390/ex03-t1-enonce.png`), la bonne option `la même portée, une flèche différente` est systématiquement la plus longue sur `200/200` tirages (`37` caractères contre `32` et `22`, moyenne des leurres `27`). Correction : équilibrer la longueur des trois options (par ex. `même portée, flèche différente`, `même portée, même flèche`, `autre portée, même flèche`).
- `exercice 5` — Deux défauts sur `tir-obstacle` (`web/src/components/pilote/exercices/mouvement-plan.js:354-395`, capture `exo390/ex05-t1-enonce.png`, audit `200` tirages) : en forme 1 (tirage `6888`), quand `Pref > L` (`61,6 m > 25 m`), la question demande `V_min` pour atteindre `25 m` alors que la vitesse de référence `25 m·s⁻¹` va déjà plus du double, et `q0` perd tous ses pièges sur `2/200` tirages (ex. `t11` : `V_0 = 20`, `L = 40`, `V_min = 20,15 m·s⁻¹`) ; en forme 0, `q2` perd son piège unique sur `7/71` tirages (ex. `t7`). Correction : filtrer les tirages de forme 1 pour imposer `L > Pref` avec un écart suffisant, et ajuster les bornes pour maintenir au moins un piège actif en `q0` et `q2`.
- `exercice 6` — À `q1` (distance `d = OE` le long du plan en forme 0, `web/src/components/pilote/exercices/mouvement-plan.js:436-465`, audit `200` tirages), aucun piège ne survit au filtre `pieges()` sur `9/132` tirages (ex. `t7`). Correction : resserrer le choix de `(V_0, β)` ou ajouter un piège pertinent suffisamment éloigné de la bonne réponse.
- `exercice 7` — L’erreur déclarée `"poids sur l’horizontale"` n’est rattachée à aucune rétroaction de `tir-idees` (`web/src/components/pilote/exercices/mouvement-plan.js:522`, audit `200` tirages). Correction : la supprimer de `erreurs` ou l’associer à une question qui la teste.

## À discuter

- `page` — La source du sujet 2023 R (`docs/sujets/_incoming/pc-spc-2023-r.md`, l. 495–574) figure encore dans `_incoming/` comme le rappelle `mouvement-plan-outils.js:16` (« À promouvoir avant la mise en ligne ») ; le schéma et l’énoncé reproduits (y compris `C` et `E`, `D` depuis `O`, `d` depuis le filet) sont fidèles à la transcription.
- `exercices 1–7` — Le sous-titre `Au programme :` affiche les astérisques bruts `*` issus du YAML officiel (`*déterminer le type du mouvement (plan). *représenter...`), visibles sur `exo390/ex01..ex07` et `exo1280/ex04-t2-enonce.png` ; cela vient du rendu partagé `web/src/components/pilote/ExercicesPilote.tsx:338,447` (`libelleCadre(...)`).
- `exercice 1` — À `q2` (`c)` à l’écran, `web/src/components/pilote/exercices/mouvement-plan.js:93-95`, capture `exo390/ex01-t1-enonce.png`), `rectiligne uniforme` est la plus courte sur `200/200` tirages (`19` caractères contre `30` en moyenne), ce qui découle toutefois des intitulés canoniques du cours.
- `chute-libre` — La bonne option `la même` (`7` caractères) tranche fortement en longueur avec `dix fois plus petite` et `dix fois plus grande` (`20` caractères chacune ; `mouvement-plan-moteur.js:195-205`, capture `1280/05-chute-libre-apres.png`), bien que le contraste soit naturel en français.
- `exercice 5` — En forme 0 (`q3`, `web/src/components/pilote/exercices/mouvement-plan.js:372-373`), le leurre `juste au ras du filet` est structurellement exclu par le filtre de tirage (`Math.abs(s.y - s.Hf) > 0.35`, ce que confirme sa rétroaction `diffère de H_f de plus de 0,3 m`), et la bonne option est la plus courte sur `59/71` tirages (`20,5` contre `25,7` caractères).
- `fin` — `profileHTML()` (`web/src/components/pilote/mouvement-plan-moteur.js:609`, captures `1280/33-fin-entree.png` et `390/33-fin-entree.png`) annonce `« Vérifie » réussies du premier coup : 0 sur 21` (ou `21 sur 21`), en agrégeant les `6` étapes portant le titre `Vérifie` (`sav-test`, `rappel`, `q1`–`q4`) et les `15` questions `VF` sans cette étiquette.
- `vitesse-xy` — Dans le panneau de droite (`1280/10-vitesse-xy-avant.png`), le repère `(O, i⃗, j⃗)` se coupe entre `i⃗,` et `j⃗)`. Une espace insécable ou une balise `<span class="nw">` éviterait cette césure.

## Décompte

- Bloquant : 2
- À corriger : 8
- À discuter : 7
- Total : 17

## Ce que je n’ai pas vérifié

- Contrôles POSIX / Windows natif non lancés : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise` et `pilotes-fuites.mjs` (`ERR_UNSUPPORTED_ESM_URL_SCHEME` sous Windows ; non modifiés).
- Thème sombre (`--theme sombre`) et largeurs d’écran intermédiaires.
- Parcours clavier complet, lecteur d’écran et voix synthétique.
- Forme 1 (chronophotographie cotée) de l’exercice 4 (`tir-graphes`) non tirée lors des `2` tirages de capture (`ex04-t1` = protocole, `ex04-t2` = graphes `v_x`/`v_y`).
- Revue visuelle réalisée sur les écrans clés (questions, Bac, bilan, fin), les bandes d’animation en mouvement réel (`02`, `03`, `04`, `06`, `07`, `09`, `17`, `18`, `21`) et les captures d’exercices `exo390`/`exo1280`, sans ouvrir individuellement la totalité des `168` PNG bureau et `93` PNG mobile.
