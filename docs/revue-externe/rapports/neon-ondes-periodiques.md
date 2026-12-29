# Relecture indépendante — `ondes-periodiques`

- **Commit relu** : `ffa2053e` (`claude/vibrant-fermi-v1lxj5`)
- **Routes relues** : `/pilote/ondes-periodiques` (31 étapes hors filière SVT capturées + 2 étapes SVT `phase-pari` et `phase-q` relues dans le code et recalculées) et `/pilote/ondes-periodiques/exercices` (8 gabarits, 60 tirages chacun)
- **Outils exécutés** : `pilotes-captures.mjs` à `1280x800` (avec `--mauvaise` et bandes de 6 images en mouvement réel, 158 images) et à `390x844` (86 images), `pilotes-fuites-ecran.mjs --detail` (`0 signalement`, plafond `0`, 19 questions lues sur 31 étapes), contrôle rendu `/exercices` à `1280x800` et `390x844` (`0` débordement / erreur KaTeX / erreur console), 60 tirages par gabarit via `CATALOGUE` et recalcul indépendant des valeurs de `ondes-periodiques-outils.js`.

## Bloquant

- `dispersif`, `mots.stroboscope`, `mots.diffraction` — Valeurs marquées « `à vérifier (jamais affiché comme un fait)` » affichées comme des faits devant l’élève (`web/src/components/pilote/ondes-periodiques-outils.js`, l. 22-24 et 187 ; `ondes-periodiques-moteur.js`, l. 411-420, 575 et 578 ; capture `22-dispersif-avant.png`) : `dispersif` affiche comme données expérimentales `10 Hz : λ = 2,0 cm` et `20 Hz : λ = 1,2 cm` (`0,20` et `0,24 m·s⁻¹`), et les fiches `stroboscope` et `diffraction` affichent en dur les dates `1833` (Plateau/Stampfer) et `1665` (Grimaldi), toutes explicitement classées « à vérifier (jamais affiché comme un fait) » dans `ondes-periodiques-outils.js` (et codées à la main dans le moteur pour les deux dates). Sourcer ces valeurs (ou les qualifier explicitement en exemple d’auteur pour `dispersif`) et exporter depuis `ondes-periodiques-outils.js` toute date conservée.
- `montage-us`, `exercice 5` — Fuite par vote majoritaire à deux axes dans la leçon et dans l’exercice (`web/src/components/pilote/ondes-periodiques-moteur.js`, l. 383-386 ; `web/src/components/pilote/exercices/ondes-periodiques.js`, l. 387-388, forme 4 du gabarit `per-diffraction` ; capture `19-montage-us-avant.png`) : les trois options croisent `sur un arc [de cercle]` (2/3) × `derrière la fente` (2/3) = bonne réponse exacte (« sur un arc [de cercle] derrière la fente »), les deux leurres étant « sur l’axe derrière la fente » et « sur un arc [de cercle] devant la fente ». Casser cette croix 2×2 en reformulant l’un des deux leurres (par exemple « contre la fente, face à l’émetteur »).
- `exercice 1`, `exercice 6`, `exercice 8` — Fuite par vote majoritaire à deux axes dans trois QCM d’exercices (`web/src/components/pilote/exercices/ondes-periodiques.js`, l. 145-146 `per-definitions`, l. 411-412 `per-dispersif` cas `disp === true`, l. 469-470 `per-probleme`) : l’intersection des deux segments majoritaires reconstitue chaque fois la bonne réponse exacte — `est inférieure ou égale à` (2/3) × `à λ` (2/3) dans l’exercice 1 ; `dispersif :` (2/3) × `la célérité` (2/3) dans l’exercice 6 ; `$N \leqslant$` (2/3) × `$\dfrac{v}{a}$` (2/3) dans l’exercice 8. Remplacer au moins un leurre par question afin qu’aucune combinaison de morceaux majoritaires ne donne la bonne réponse.
- `exercice 3` — Point source `S` détaché de la courbe sur 2 tirages sur 5 (`web/src/components/pilote/exercices/ondes-periodiques.js`, l. 60-69 et 232-239, forme 0 du gabarit `per-photo`, `svgCoupe`) : le disque de la source `S` est toujours tracé sur l’axe de repos (`cy = YC`, l. 69) alors que pour `mm = 2,25` et `mm = 2,75`, la courbe démarre à une crête ou un creux (`y = YC ∓ 40`), 40 px au-dessus ou au-dessous de `S` ; de plus, pour `mm = 2,25`, `cs[0] = X0`, faisant tomber la ligne de rappel gauche de la cote directement sur `S`. Tracer `S` à l’ordonnée réelle de la courbe en `X0` (`YC - A * Math.sin(2 * Math.PI * mm)`) ou limiter `mm` aux valeurs où `y(S) = 0` (`2,5`, `3,0`, `3,5`).
- `bac` — Nombre écrit à la main dans le moteur et dans la scène (`web/src/components/pilote/ondes-periodiques-moteur.js`, l. 439 ; `ondes-periodiques-scenes-b.js`, l. 84) : la cote `1 cm` est codée en dur dans la rétroaction `apres` (« La cote de 1 cm part de la crête 2… ») et dans la scène (`dbl(S.cuQ, "1cm", "k-ink")`) au lieu de venir de `S20.cote` (`s20c`). Remplacer ces littéraux par `${s20c} cm` dans le moteur et `${fr(S20.cote * 100, 0)} cm` dans la scène.

## À corriger

- `bac-ed` — Collision graphique sur l’indice d’intervalle (`web/src/components/pilote/ondes-periodiques-scenes-b.js`, l. 85 et 215 ; capture `24-bac-ed-fin.png`) : le chiffre rouge `1` au-dessus de la cote `1cm` est coupé par le troisième cercle noir de la cuve, car `S.qInt[k].n` n’a pas la classe de halo blanc `op-halo` (contrairement à `S.mCnt` l. 68). Ajouter `op-halo` à `S.qInt[k].n`.
- `bac2-n`, `bac2-v`, `bac2-l` — Graduation supérieure manquante sur l’axe des ordonnées (`web/src/components/pilote/ondes-periodiques-scenes-c.js`, l. 55 ; captures `25-bac2-n-avant.png`, `26-bac2-v-avant.png`) : l’axe vertical du sujet 2022 R étiquette `3`, `0`, `−3`, `−6` mais omet `6` en haut, bien que les sommets atteignent `+6 mm` et que la marge gauche à `bX0 - 12` soit entièrement libre. Ajouter `[6, "6"]` aux graduations de l’axe vertical.
- `bac2-v` — Changement d’unité silencieux et deux-points orphelin en fin de ligne (`web/src/components/pilote/ondes-periodiques-moteur.js`, l. 466, 470 et 480 ; capture `26-bac2-v-avant.png`) : `bac2-n` cite `L = 2,5 cm` mais `bac2-v` bascule sans prévenir en `L = 25 mm` dans le sous-titre et dans la rétroaction d’erreur (`Tu as écrit 25 mm comme 0,0025 m`) ; en outre, dans la citation de la question 3 (`...de l’eau est :`), l’espace sécable avant `:` rejette le deux-points seul sur la ligne suivante. Mentionner `2,5 cm = 25 mm` (ou conserver les cm dans la rétroaction) et mettre une espace insécable `\u00A0:` avant `:` dans `copie(...)`.
- `montage-us` — Trait d’union ASCII au lieu du signe moins sur les angles négatifs (`web/src/components/pilote/ondes-periodiques-scenes-b.js`, l. 239 et 257 ; capture `19-montage-us-apres.png`) : l’arc gradué (`-60°`, `-30°`) et l’axe du profil (`-60°`) affichent `-` au lieu du moins typographique `−` (utilisé correctement sur `20-doc-diffraction`). Remplacer `${d}°` par `${d < 0 ? "−" : ""}${Math.abs(d)}°`.
- `q1`, `q2`, `q3` — En-tête de copie non conforme à la règle B6 (`web/src/components/pilote/ondes-periodiques-moteur.js`, l. 81-83 ; capture `28-q1-avant.png`) : les trois copies du bilan affichent « `Une copie` » au lieu de « `Une copie imaginée` » alors que les réponses d’élève présentées sont synthétiques. Remplacer `"Une copie"` par `"Une copie imaginée"` dans `QUIZ`.
- `fin` — Décalage de numérotation des exercices hors filière SVT (`web/src/components/pilote/ondes-periodiques-moteur.js`, l. 601) : dans le bloc `<details>` de fin de séance, quand `SVT` est faux, la liste `<ol>` compte 7 entrées mais le 7ᵉ item affiche « `Un problème sur la diffraction : exercice 8.` ». Aligner l’étiquette d’exercice sur la numérotation effectivement présentée (ou éviter une liste `<ol>` dont l’index contredit le numéro annoncé).
- `retard-T`, `lambda-vt`, `fin` — Incohérences d’italique et collage après italique (`web/src/components/pilote/ondes-periodiques-moteur.js`, l. 107 et 272 ; `ondes-periodiques-scenes-a.js`, l. 182 et 248 ; `ondes-periodiques-scenes-c.js`, l. 122 ; captures `09-lambda-vt-apres.png`, `12-retard-T-apres.png`, `31-fin-entree.png`) : dans `retard-T`, `τ` et `T` sont en romain dans la citation du bac ; dans les scènes, `λ = *v*·*T*` et `τ = 1,5 *T*` mêlent lettres grecques romaines et variables italiques ; enfin, dans `31-fin-entree.png`, les variables italiques SVG collent au mot suivant (`Test`, `λet`, `vdépend`), et `ix()` n’insère pas `\u200a` avant `</span> `. Mettre `*τ*`, `*T*`, `*λ*` en italique partout et ajouter une espace très fine après les `<tspan>` italiques / `</i></span>` suivis d’une espace.
- `exercice 3`, `exercice 5` — Variable `$k$` non définie imprimée dans la correction (`web/src/components/pilote/exercices/ondes-periodiques.js`, l. 257, 265 `per-photo` et l. 376 `per-diffraction` forme 3) : la première ligne de correction indique littéralement « `la cote couvre $k$ intervalles` » alors que `$k$` n’est jamais introduit dans l’énoncé. Interpoler le nombre entier d’intervalles du tirage (`${k}`, `${kk}`, `${k1}`).

## À discuter

- `exercice 4` — Cas dégénéré `T = τ` rendant `λ = L` (`web/src/components/pilote/exercices/ondes-periodiques.js`, l. 278-283 et 293, `per-film`) : lorsque `T = 10 ms` et `tau = 10 ms` (par exemple tirage #2 avec `L = 5 cm`), on obtient `λ = L`, si bien qu’un élève confondant la distance `SM` avec `λ` est compté juste à Q5 et le piège `"distance L prise pour λ"` ne peut pas se déclencher. Ajouter `s.T !== s.tau` au prédicat de `tire(...)` (l. 281).
- `photo-periodique`, `crete-pari`, `lambda-vt`, `retard-T` — Mention « temps ralenti 5 fois » conservée sur des photographies figées (`web/src/components/pilote/ondes-periodiques-scenes-a.js`, l. 128 ; capture `07-photo-periodique-avant.png`) : la légende temporelle s’affiche aussi sur les scènes d’instantanés fixes sans animation en cours. Masquer « `· temps ralenti 5 fois` » sur les vues figées.
- `exercice 5` — Cote serrée derrière la paroi pour `lam = 0,5 cm` et `k2 = 1` (`web/src/components/pilote/exercices/ondes-periodiques.js`, l. 117-120 et 365, `per-diffraction` forme 3, `svgParoi`) : lorsque `lam = 0,5` et `k2 = 1`, la flèche rouge ne mesure que 20 px alors que l’étiquette `0,5 cm` en fait ~50 px, recouvrant les arcs voisins à `y = yc`. Imposer `k2 >= 2` quand `lam === 0.5` (ou décaler l’étiquette au-dessus de la zone des arcs).

---

## Compte et limites de la vérification

- **Compte** : 16 constats — 5 bloquants, 8 à corriger, 3 à discuter.
- **Non vérifié** :
  - Les deux étapes réservées à la filière SVT (`phase-pari`, `phase-q`) n’ont pas été capturées dans le navigateur sous `?filiere=svt` (elles ont été relues dans le code source et recalculées dans `ondes-periodiques-outils.js`).
  - Thème sombre (`--theme sombre`) non capturé.
  - Contrôles incompatibles avec Windows natif non lancés : `scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/liens-fichiers.mjs --porte`.
  - Sources externes des textes verbatim des sujets 2020 N et 2022 R non confrontées aux PDF officiels.

## Suite donnée par la séance de finitions (14 et 15 décembre)

Avant d'être confié au correcteur (ADR 0052), chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) : outils et moteur lus, gabarits lus. La correction est le commit da94b09 (branche `correction/ope-neon`), reprise ici. Le correcteur a été interrompu une fois par la limite d'usage, puis repris. La séance a relu le diff et regardé à 390 px `dispersif` et `montage-us` avant réponse, ainsi que `bac-ed` en fin d'étape.

**Bloquants**
- **dispersif, fiches stroboscope et diffraction (faits « à vérifier » affichés)** : confirmé et corrigé.
  - `dispersif` est présenté comme « un milieu imaginé, avec des valeurs d'exemple ».
  - Les fiches disent « au XVIIᵉ siècle » et « au XIXᵉ siècle » ; aucune année n'est plus affichée.
  - Le commentaire des outils est à jour.
- **montage-us, exercices 1, 5, 6 et 8 (vote majoritaire)** : confirmé et corrigé. Un leurre change deux morceaux à la fois. Sur 400 tirages, le vote par morceaux ne désigne plus jamais la bonne réponse ; pour `montage-us`, c'est vérifié à la main.
- **exercice 3 (S détaché de la courbe)** : confirmé et corrigé. mm est limité aux valeurs où S est sur l'axe de repos.
- **bac (cote en dur)** : confirmé et corrigé. La cote vient de `S20.cote`.

**À corriger**
- **bac-ed** : confirmé et corrigé (halo sur les chiffres d'intervalle).
- **bac2-n, bac2-v, bac2-l** : confirmé et corrigé (graduation 6 ajoutée).
- **bac2-v** : confirmé et corrigé.
  - Le changement d'unité s'écrit « 2,5 cm = 25 mm » dans la rétroaction et l'indice.
  - Le sous-titre de scène reste « L = 25 mm ». La version « L = 2,5 cm = 25 mm » affichait 2,5, le nombre de la bonne réponse (2,5 m·s⁻¹), avant la question : la CI l'a refusée (`pilotes-fuites-ecran`, E1 sur e0f0c6e), d'où un commit de reprise.
  - Devant « : », l'espace est insécable ; le texte cité n'a pas changé.
- **montage-us** : confirmé et corrigé (signe moins typographique).
- **q1–q3, « Copie imaginée »** : écarté (B6 ne l'exige pas).
- **fin** : confirmé et corrigé. La dernière entrée garde le numéro 8, et la liste ne se décale plus hors SVT.
- **italiques et collages** : confirmé et corrigé.
  - τ, T, λ et les grandeurs sont en italique dans les scènes et les panneaux. Dans les citations, seule la composition change.
  - Les espaces fines sont ajoutées après les italiques (vu à l'écran de fin, à 1280 px).
- **exercices 3 et 5 ($k$ non défini)** : confirmé et corrigé. La correction écrit le nombre d'intervalles du tirage.

**À discuter**
- **exercice 4 (T = τ)** : confirmé et corrigé (le prédicat exclut T = τ).
- **« temps ralenti 5 fois »** : confirmé et corrigé. La mention est masquée sur les photos figées et affichée seulement pendant le mouvement.
- **exercice 5 (cote serrée)** : confirmé et corrigé (k2 ≥ 2 quand λ = 0,5).

**Contrôles du correcteur sur da94b09**
- next build ; pilotes-parcours 31/31 à 1280 et à 390 ; pilotes-fuites 0.
- pilotes-regles vert, avec une cible non atteinte (`bac-ed`, passive, déjà connue).
- pilotes-exercices 2 400 tirages sans défaut ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- Les bandes en mouvement de `crete-pari` et `retard-T` (masquage de « ralenti » pendant la course).
- La fiche stroboscope à l'écran.
- Les exercices 1, 6, 8 et 5 forme 4 à 390 px.
- Le thème sombre et le parcours SVT.
