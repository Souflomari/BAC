# Relecture à l’aveugle : `pendules`

- **Commit relu** : `0a22961e873bfbdd7c7747aa57adc5007048a1ab` (`0a22961`)
- **Date** : 2026-12-26
- **Routes** : `/pilote/pendules` et `/pilote/pendules/exercices` (1280×800 et 390×844, thème clair)
- **Périmètre relu** : `web/src/components/pilote/pendules-moteur.js`, `web/src/components/pilote/pendules-outils.js`, `web/src/components/pilote/pendules-scenes-a.js`, `web/src/components/pilote/pendules-scenes-b.js`, `web/src/components/pilote/pendules-autrement.js`, `web/src/components/pilote/exercices/pendules.js`, `web/src/components/pilote/PendulesPilote.tsx`, `web/src/app/pilote/pendules/pendules.css`, `web/src/app/pilote/pendules/page.tsx`, `web/src/app/pilote/pendules/exercices/page.tsx`, `docs/refonte/specs/pendules.md`, `docs/sujets/pc/fin-mecanique-releve.md`, `docs/sujets/pc/systemes-oscillants.md`

## Synthèse des contrôles automatisés

- `pilotes-fuites.mjs --pilote pendules --detail` : 0 signalement (plafond 0).
- `pilotes-exercices-ruses.mjs --pilote pendules` : 0 signalement R2 à R5 (`R1×9` pour information).
- `pilotes-fuites-ecran.mjs --pilote pendules --base http://localhost:3001 --detail` : 0 signalement E1/E2 (27 questions lues sur 38 étapes).
- `pilotes-mouvement.mjs --pilote pendules --base http://localhost:3001` : 1 avertissement d’hydratation React à `chargement` sous `next dev`, 0 défaut d’étape.
- `pilotes-captures.mjs --pilote pendules --base http://localhost:3001` : 38/38 étapes, 164 images à 1280×800 et 164 images à 390×844 (`blocages: []`, `erreursPage: []`).
- `pilotes-exercices-captures.mjs --pilote pendules --base http://localhost:3001` : 16 tirages (8 exercices) à 390×844 et 8 tirages à 1280×800, 0 défaut mesuré (`erreursPage: []`).
- Audit numérique indépendant (`400 graines × 8 gabarits` + recalcul des constantes, `posExacte` RK4 comparé à la moyenne arithmético-géométrique, `thSolide`, `thFluide`, `REG`/`reussi`, `P13`/`P14`/`P25`/`S12`/`N12`/`RET`) : toutes les formules et clés de réponse vérifiées sont exactes ; 9 occurrences de piège dégénéré `0` relevées sur `pen-compose` (voir ci-dessous).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

1. **Nombres non verbatim écrits à la main dans `web/src/components/pilote/pendules-moteur.js`** (règle d’`AGENTS.md` : tout nombre du texte vient du fichier d’outils de la leçon).
   - **Preuves** :
     - `barre-pari` (`pendules-moteur.js:107-109`) : `"30 cm"`, `"40 cm"`, `"60 cm"` écrits en dur au lieu de `cm(FILS[0])`, `cm(FILS[1])`, `cm(FILS[2])`.
     - `sav-equation` (`pendules-moteur.js:122`) : `"√100"` écrit en dur dans l’indice alors que `fr(SAV.a, 0)` est interpolé dans le texte (l. 116) et la rétroaction (l. 120).
     - `masse-pari` (`pendules-moteur.js:306, 315` et `pendules-scenes-a.js:97`) : `"100 g"` et `"400 g"` écrits en dur sans constante exportée dans `pendules-outils.js`.
     - `pc14-a` (`pendules-moteur.js:468`) : `"0,21 rad"` écrit en dur au lieu de `fr(P14.X, 2)` (`π/15 = 0,2094 rad`).
     - `pc14-b` (`pendules-moteur.js:608`) : `"10 × 4/40"` écrit en dur au lieu d’interpoler `P14.g`, `P14.T ** 2` et `4 * P14.p2`.
     - `pc25-c` (`pendules-moteur.js:500-501, 612`) : `"6,67.10⁻³"` (et `"40 × 6,67·10⁻³/16"` en l. 612) écrit en dur alors que `P25.J`, `P25.p2` et `P25.T` existent dans `pendules-outils.js`.
     - `sm12-b` (`pendules-moteur.js:616`) : `"8 rad.s⁻²"`, `"π/16 rad"` et `"π/4"` écrits en dur au lieu d’être dérivés de `S12`.
     - `bac-redige` (`pendules-moteur.js:518, 529`) : `"9,8.10⁻²"`, `"0,098/0,98"` et `"0,063 s"` écrits en dur (calcul vérifié : `2·√(10 × 0,098 / (200 × 9,8 × 0,5)) = 0,0632 s`).
     - `profileHTML` (`pendules-moteur.js:628`) : `"le fil de 40 cm t’avait surpris"` écrit en dur au lieu de `cm(BAR_L)`.
   - **Correction** : exporter les constantes manquantes (`MASSES`, `N12.J`, etc.) dans `web/src/components/pilote/pendules-outils.js` et interpoler chaque valeur numérique dans `web/src/components/pilote/pendules-moteur.js`.

2. **Période propre hors de `[0,3 ; 6] s` dans `pen-simple`** (`web/src/components/pilote/exercices/pendules.js:168, 179` vs `docs/refonte/specs/pendules.md:194`).
   - **Preuve** : le plan §7 fixe la règle de rejet `T₀ hors de [0,3 ; 6] s`. Sur la Lune (`g = 1,6 m·s⁻²`), le mode direct autorise jusqu’à `L = 2,0 m`, donnant `T₀ = 2π·√(2,0/1,6) = 7,02 s` (`T ∈ [0,90 ; 7,02] s` sur 400 graines), et le mode inverse autorise jusqu’à `L = 1,5 m`, donnant `T₀ = 2π·√(1,5/1,6) = 6,08 s` (`D = 60,8 s` pour `n = 10`).
   - **Correction** : ajouter la borne `s.T <= 6` (et `simple(s.L, s.g) <= 6` en mode inverse) dans les filtres `tire(...)` des lignes 168 et 179.

3. **Piège dégénéré `v = 0` dans `pen-compose` quand `t.q === t.m`** (`web/src/components/pilote/exercices/pendules.js:370`).
   - **Preuve** : la ligne `[t.q > t.m ? NaN : periode(t.m - t.q, t.K), "Les deux inerties s’ajoutent.", "signe en regroupant"]` ne filtre pas l’égalité `t.q === t.m` (32 tirages sur 1 000, dont 9 sur 400 dans l’audit), ce qui produit `periode(0, t.K) = 0` au lieu de `NaN`.
   - **Correction** : remplacer `t.q > t.m` par `t.q >= t.m` à la ligne 370.

## À discuter

1. **Un leurre éliminable par la figure avant réponse à `petit-angle`** (`web/src/components/pilote/pendules-moteur.js:236-245`, `web/src/components/pilote/pendules-scenes-a.js:223`).
   - **Constat** : la figure initiale affiche `θ = 1,00 rad`, `sin θ = 0,84` et `écart : 19 %`, tandis que l’énoncé précise qu’on referme l’angle jusqu’à `0,20 rad`. L’option « de plus de 30 % » peut donc être écartée avant même d’estimer l’écart à `0,20 rad` (compromis déjà noté au plan §4 l. 97 ; c’est un pari sans bonne réponse notée).
   - **Piste** : remplacer ce leurre par une valeur comprise entre `1 %` et `19 %` (par exemple « d’environ 4 % ») si l’on veut conserver trois options plausibles.

2. **Conversion des unités omise dans le calcul détaillé de `bac-redige`** (`web/src/components/pilote/pendules-moteur.js:529`).
   - **Constat** : la note affiche directement `0,098/0,98 = 0,1 s²` alors que l’énoncé donne `m₁ + m₂ = 200 g` et `d = 50 cm`. Un élève en difficulté doit deviner que `0,2 × 9,8 × 0,5 = 0,98`.
   - **Piste** : détailler le dénominateur `0,2 × 9,8 × 0,5 = 0,98` dans la note de correction.

3. **Cohérence de ponctuation des unités et marge droite serrée à 390 px** (`web/src/components/pilote/pendules-moteur.js:500`, `web/src/components/pilote/pendules-scenes-b.js:79, 87, 118`).
   - **Constat** : les sous-titres/axes des sujets utilisent le point (`kg.m²`, `rad.s⁻¹`, `rad.s⁻²`) tandis que les champs de saisie et rétroactions utilisent le point médian (`N·m·rad⁻¹`, `m·s⁻²`). Par ailleurs, sur 390×844, la bille `60 cm` de `barre-pari` (à l’instant initial) et la ligne 2 de `fin` (« le poids ramène ; seulement pour les petits angles ») frôlent le bord droit de la vue SVG sans être coupées, et le point sur `θ̇` dans `pc25` (`pendules-scenes-b.js:79`, rendu par `rotation-outils.js:97`) est légèrement décalé vers la droite du `θ`.
   - **Piste** : harmoniser le point médian hors citations littérales et ajouter une légère marge droite sur `rang`/`end` à 390 px.

## Décompte

Bloquant : 0 · À corriger : 3 · À discuter : 3 · Total : 6

## Ce que je n’ai pas pu vérifier

- L’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` à `chargement` n’a été observé que sous `next dev` (non testé sous `next start`).
- La variante `vitesse` du gabarit `pen-lire` (`exercices/pendules.js:254-261`) n’a pas été tirée dans les 3 captures aléatoires de l’exercice 4 (`theta` et `accel` à 390 px, `amorti` à 1280 px) ; ses calculs et options ont toutefois été vérifiés sur 400 graines.
- Les interactions tactiles sur mobile réel et la lecture vocale n’ont pas été testées.
