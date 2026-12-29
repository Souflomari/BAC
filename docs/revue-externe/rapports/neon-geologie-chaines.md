# Relecture à l’aveugle : `geologie-chaines`

> **Leçon** : « Une lave sous-marine à 2 634 m » (`/pilote/geologie-chaines`, `/pilote/geologie-chaines/exercices`)  
> **Branche examinée** : `d3d7f35` (`claude/vibrant-fermi-v1lxj5`, en lecture seule)  
> **Périmètre** : moteur, scènes (`a`, `b`, `c`), outils, `autrement`, exercices (8 gabarits), plan (`docs/refonte/specs/geologie-chaines.md`), rendu à `1280×800` et `390×844`, bandes d’animation en mouvement réel. Relecture menée sans ouvrir aucun rapport antérieur sur cette leçon.

## Bloquant

Aucun défaut bloquant relevé : aucune erreur de science ni clé fausse. La géométrie des plis, des failles (inverse, normale, décrochement), du forage recoupant deux fois la couche C, des triangles de chevauchement (klippe, fenêtre, front), des schémas `svgPli`, `svgAxe`, `svgFaille`, `svgCarte`, des quatre repères de `pli-mots` et de la conservation d’aire (`L × e = 1 000 km²` pour `s = 0`, `0,3`, `0,5`) a été vérifiée exacte.

## À corriger

1. **`pli-faille`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 172 et 302)  
   La fiche `[[pli-faille|pli-faille]]` affichée dans le texte avant la réponse définit : « Un pli dont un flanc s’est étiré, puis a cassé. Le pli vient d’abord, la faille ensuite. », ce qui vend l’ordre des quatre moments et écarte le leurre « la faille déjà faite se courbe, et donne le pli ».  
   *Correction* : retirer le lien de glossaire dans `text` avant réponse (ne l’ouvrir que dans `CHAINES["pli-faille"].suite`, après validation).

2. **`plis-types`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 159), `web/src/components/pilote/geologie-chaines-scenes-a.js` (l. 102) ; capture `08-plis-types-entree-bande.png`  
   En venant de `pli-mots` (`n = 4`), `lieu` bascule immédiatement sur `types` tandis que `n` interpole de `4` vers `0` sur `750 ms` (leçon à `d` par défaut dans `noyau.js`, l. 305–339, car l’étape n’a pas de `pari`), affichant les trois noms attendus (`pli droit`, `pli déversé`, `pli couché`) à `0,0 s` puis encore `pli droit` et `pli déversé` à `0,3 s` avant disparition à `0,6 s`.  
   *Correction* : poser `d: 1` sur l’étape `plis-types` (ou réinitialiser `n` à `0` dès le changement de `lieu`).

3. **`failles`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 161), `web/src/components/pilote/geologie-chaines-scenes-a.js` (l. 120) ; capture `09-failles-entree-bande.png`  
   En venant de `plis-types` (`n = 3`), `n` interpole de `3` vers `0` sur `lieu: "failles"`, montrant les trois noms (`faille inverse`, `faille normale`, `décrochement`) et les flèches rouges de contrainte à `0,0 s`, puis encore `faille inverse` et ses flèches à `0,3 s` avant disparition à `0,6 s`.  
   *Correction* : poser `d: 1` sur l’étape `failles`.

4. **`casse-ou-plie`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 165), `web/src/components/pilote/geologie-chaines-scenes-a.js` (l. 140) ; capture `11-casse-ou-plie-entree-bande.png`  
   En quittant `doublee` avant la fin de son interpolation `r: 0 → 1` (`900 ms`), la valeur intermédiaire de `r` n’est pas effacée d’un coup et fait flasher l’état révélé de `profil` (calcaire cassé en haut, plissé en bas) à `0,0 s` avant le retour aux blocs plats à `0,6 s`.  
   *Correction* : poser `d: 1` sur l’étape `casse-ou-plie`.

5. **`rif`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 195), `web/src/components/pilote/geologie-chaines-scenes-b.js` (l. 53) ; capture `17-rif-entree-bande.png`  
   En venant de `carte-signe` (`r = 1`), l’étape `rif` (sans `pari`, avec `ctl: "chaine"`) interpole `r` de `1` vers `0`, affichant la flèche rouge de charriage Nord → Sud (la déduction demandée) à `0,0 s` et encore visible en fondu à `0,3 s` avant disparition à `0,6 s`.  
   *Correction* : poser `d: 1` sur l’étape `rif`.

6. **`ex3` (`nappe-carte`, Q3)** — `web/src/components/pilote/exercices/geologie-chaines.js` (l. 138)  
   Le leurre `Vers ${aL}, sur ${Math.round(km / 10)} km au plus` porte le bon sens et une distance dix fois trop faible (son retour commence d’ailleurs par « Le sens est bon. »), mais émet l’étiquette `X.sens` (« le sens du déplacement inversé »).  
   *Correction* : créer une étiquette distincte pour l’erreur de distance (par ex. `X.distance`) et l’associer à ce leurre.

## À discuter

1. **`bac17-decrire`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 241–246), `web/src/components/pilote/geologie-chaines-scenes-b.js` (l. 94) ; capture `27-bac17-decrire-avant.png`  
   La légende reproduite du document 1 cite « celles-ci n’apparaissent plus à cause de l’érosion », ce qui permet un repérage lexical sur « érosion » dans l’option juste sans suivre le tracé en tirets au-dessus de Koumac-Diahot et Puebo (choix défendable si l’objectif est d’entraîner la lecture de la légende réelle du sujet).  
   *Correction* : demander de situer la zone érodée entre Poya et l’Est, ou conserver en l’état si l’entraînement vise la lecture directe de légende.

2. **`bac-probleme` et `bac-redige`** — `web/src/components/pilote/geologie-chaines-moteur.js` (l. 57, 265 et 271) ; captures `33-bac-probleme-avant.png` et `34-bac-redige-entree.png`  
   `enonce(..., true)` ouvre `<details open>` par défaut, poussant la 3ᵉ option de `bac-probleme` sous la ligne de flottaison à `1280×800` et le bouton de `bac-redige` en bas d’écran à `390×844` (même choix que dans d’autres leçons).  
   *Correction* : refermer le volet par défaut ou confirmer que l’énoncé doit rester ouvert d’emblée.

3. **`bac26-etapes`** — `web/src/components/pilote/geologie-chaines-scenes-b.js` (l. 105–107) ; capture `32-bac26-etapes-entree.png`  
   La pointe inférieure de la lithosphère plongeante de la vignette 1 (`−95 à −75 Ma`) dépasse de quelques pixels le bord inférieur du cadre de mise en évidence (`y = 108`, hauteur `190`).  
   *Correction* : agrandir légèrement le cadre ou remonter le groupe `caucase1` de quelques pixels.

## Vérifications exécutées

- `node scripts/pilotes-fuites.mjs --pilote geologie-chaines --detail` : `✓ geologie-chaines : 0 signalement(s) (plafond 0)`
- `node scripts/pilotes-exercices-ruses.mjs --pilote geologie-chaines --tirages 300 --detail` : `✓ geologie-chaines : 0 signalement(s) (plafond 0)`
- Contrôle indépendant sur 30 tirages par gabarit et calculs de surface (`s = 0` : `L = 100`, `e = 10,00`, `L·e = 1 000,00` ; `s = 0,3` : `L = 70`, `e = 14,29`, `L·e = 1 000,00` ; `s = 0,5` : `L = 50`, `e = 20,00`, `L·e = 1 000,00`) : `30-draw sanity ISSUES: 0 []`
- `node scripts/pilotes-fuites-ecran.mjs --pilote geologie-chaines --base http://localhost:3011 --detail` : `✓ geologie-chaines : 0 signalement(s) (plafond 0) · 13 question(s) lue(s) sur 36 étapes`
- `node scripts/pilotes-mouvement.mjs --pilote geologie-chaines --base http://localhost:3011` : `36 étapes, 1 défaut(s), 47 s` (avertissement d’hydratation `next dev` au chargement, 0 défaut de mouvement mesuré)
- `node scripts/pilotes-exercices-captures.mjs --pilote geologie-chaines --base http://localhost:3011 --ecran 390x844 --tirages 2` : `16 tirage(s) de 8 exercice(s) sur 8, 0 défaut(s) mesuré(s)`
- `node scripts/pilotes-exercices-captures.mjs --pilote geologie-chaines --base http://localhost:3011 --ecran 1280x800 --tirages 1` : `8 tirage(s) de 8 exercice(s) sur 8, 0 défaut(s) mesuré(s)`
- `node scripts/pilotes-captures.mjs --pilote geologie-chaines --base http://localhost:3011 --ecran 1280x800 --mauvaise` : `36 étape(s) sur 36, 150 image(s)` (254 s) — toutes les planches, toutes les bandes d’animation et 17 captures plein format inspectées (`05-raccourci-fin`, `20-ophiolite-avant`, `29-bac17-comparer-avant` confirmés lisibles grâce aux halos blancs).
- `node scripts/pilotes-captures.mjs --pilote geologie-chaines --base http://localhost:3011 --ecran 390x844 --sans-bandes` : `36 étape(s) sur 36, 89 image(s)` (187 s) — toutes les planches inspectées.
- Audit complet des liens de glossaire `[[mot|...]]` dans `geologie-chaines-moteur.js` : seul `pli-faille` divulgue la réponse avant l’action de l’élève.

## Ce que je n’ai pas vérifié

- `scripts/verif-commit.sh` n’a pas abouti dans la limite de 10 min imposée par l’environnement (la commande globale `pilotes-exercices.mjs` ignore `--pilote` et parcourt les 81 leçons).
- Le thème sombre n’a pas été capturé.
- L’avertissement d’hydratation observé par `pilotes-mouvement.mjs` sous `next dev` n’a pas été rejoué sur un build de production (`next start`).
- La conformité mot pour mot des énoncés, légendes, figures et corrigés du bac (2016 N, 2017 R, 2019 N, 2022 R, 2023 R, 2023 R PC, 2025 N, 2026 N) aux PDF officiels n’est pas vérifiée dans ce rapport.

## Décompte

**0 bloquant, 6 à corriger, 3 à discuter (total : 9).**
