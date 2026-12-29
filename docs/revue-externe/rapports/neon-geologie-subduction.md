# Relecture à l’aveugle : `geologie-subduction`

> **Leçon** : « Ce qui fond sous les volcans » (`/pilote/geologie-subduction`, `/pilote/geologie-subduction/exercices`)  
> **Branche examinée** : `d3d7f35` (`claude/vibrant-fermi-v1lxj5`, en lecture seule)  
> **Périmètre** : moteur, scènes (`a`, `b`), outils, `autrement`, `sujets`, exercices (8 gabarits), plan (`docs/refonte/specs/geologie-subduction.md`), rendu à `1280×800` et `390×844`, bandes d’animation en mouvement réel. Relecture menée sans ouvrir aucun rapport antérieur sur cette leçon.

## Bloquant

Aucun défaut bloquant relevé : aucune erreur de science ni clé fausse. Les calculs de `pression(km)`, `loin(km)`, `trajet(s)`, `domaineDe(T, P)`, `fondA(km, avecEau)`, les croisements géotherme/solidus hydraté (`85` et `160 km` dans le modèle, et `d1`/`d2` dans `ex6`), les liens de glossaire avant réponse et les 30 tirages indépendants par gabarit sont exacts.

## À corriger

1. **`bac-redige`** — `web/src/components/pilote/geologie-subduction-scenes-a.js` (l. 116), `web/src/components/pilote/geologie-subduction-sujets.js` (l. 24–25) ; captures `29-bac-redige-entree.png` (`1280` et `390 px`)  
   Le repère « lithosphère océanique » place son point d’attache à `(676, 640)`, dans le vide blanc à droite et sous l’extrémité inférieure de la plaque plongeante (qui s’arrête entre `(591,5 ; 654)` et `(663,5 ; 595,7)`).  
   *Correction* : déplacer le point d’attache à l’intérieur de la plaque plongeante (par ex. vers `(600, 600)`).

## À discuter

1. **`bac17-tester`, `bac17-eau`, `deux-hypotheses`, `bac-redige`** — `web/src/components/pilote/geologie-subduction-moteur.js` (l. 48, 244, 246, 252 et 258) ; captures `24-bac17-tester-entree.png`, `25-bac17-eau-entree.png`, `28-deux-hypotheses-avant.png`, `29-bac-redige-entree.png`  
   `enonce(..., true)` ouvre `<details open>` par défaut, poussant les cartes de choix ou le bouton « J’ai écrit ma réponse » sous la ligne de flottaison à `1280×800` (même choix que dans d’autres leçons).  
   *Correction* : refermer le volet par défaut ou confirmer que l’énoncé doit rester ouvert d’emblée.

2. **`dynamique`** — `web/src/components/pilote/geologie-subduction-scenes-b.js` (l. 73) ; capture `14-dynamique-entree.png`  
   À la position de départ (`10 km`), les points `gabbro` (`120 °C`) et « à l’écart » (`140 °C`) se chevauchent presque et le libellé « à l’écart » traverse la frontière horizontale `0,5 GPa` (`schiste vert` / `schiste bleu`) ; l’ensemble reste lisible grâce au halo et s’écarte dès le déplacement du curseur.  
   *Correction* : décaler légèrement « à l’écart » vers la droite lorsque `s` est proche de `0`.

3. **`ex1` (`isothermes`)** — `web/src/components/pilote/exercices/geologie-subduction.js` (l. 56) ; capture `ex01-t1-enonce.png`  
   Lorsque `dans = true`, le trait de rappel horizontal du libellé « P » (`px + 6` à `px + 50`, à la profondeur `km`) longe exactement la partie plate de l’isotherme voisine située à `km`, ce qui peut prêter à confusion visuelle au premier regard.  
   *Correction* : relier « P » par un trait oblique décalé en hauteur par rapport aux isothermes horizontales.

## Vérifications exécutées

- `node scripts/pilotes-fuites.mjs --pilote geologie-subduction --detail` : `✓ geologie-subduction : 0 signalement(s) (plafond 0)`
- `node scripts/pilotes-exercices-ruses.mjs --pilote geologie-subduction --tirages 300 --detail` : `✓ geologie-subduction : 0 signalement(s) (plafond 0)`
- Contrôle indépendant sur 30 tirages par gabarit et vérifications numériques (`pression(30) = 0,9375 GPa`, `pression(60) = 1,875 GPa`, `pression(80) = 2,5 GPa`, `fondA(100, false) = 1 552,3 °C`, `fondA(100, true) = 903 °C`, croisements géotherme/solidus hydraté à `85` et `160 km`, `domaineDe(300, 1,0) = bleu`, `domaineDe(380, 1,5) = eclo`, `ex6` vérifié sur les 6 couples `(d1, d2)`) : `ISSUES: 0` (faux positif du motif `null` sur le mot « nulle » écarté).
- `node scripts/pilotes-fuites-ecran.mjs --pilote geologie-subduction --base http://localhost:3011 --detail` : `✓ geologie-subduction : 0 signalement(s) (plafond 0) · 16 question(s) lue(s) sur 31 étapes · info ×1` (`E1 domaine`, graduation d’axe `0,5`)
- `node scripts/pilotes-mouvement.mjs --pilote geologie-subduction --base http://localhost:3011` : `31 étapes, 1 défaut(s), 58 s` (avertissement d’hydratation `next dev` au chargement, 0 défaut de mouvement mesuré)
- `node scripts/pilotes-exercices-captures.mjs --pilote geologie-subduction --base http://localhost:3011 --ecran 390x844 --tirages 2` : `16 tirage(s) de 8 exercice(s) sur 8, 0 défaut(s) mesuré(s)`
- `node scripts/pilotes-exercices-captures.mjs --pilote geologie-subduction --base http://localhost:3011 --ecran 1280x800 --tirages 1` : `8 tirage(s) de 8 exercice(s) sur 8, 0 défaut(s) mesuré(s)`
- `node scripts/pilotes-captures.mjs --pilote geologie-subduction --base http://localhost:3011 --ecran 1280x800 --mauvaise` : `31 étape(s) sur 31, 148 image(s)` (238 s) — toutes les planches, les 49 bandes d’animation (0 flash de réponse à l’entrée) et 8 captures plein format inspectées.
- `node scripts/pilotes-captures.mjs --pilote geologie-subduction --base http://localhost:3011 --ecran 390x844 --sans-bandes` : `31 étape(s) sur 31, 83 image(s)` (168 s) — toutes les planches inspectées.
- Audit complet des liens de glossaire `[[mot|...]]` dans `geologie-subduction-moteur.js` : aucune fuite avant réponse.

## Ce que je n’ai pas vérifié

- `scripts/verif-commit.sh` n’a pas abouti dans la limite de 10 min imposée par l’environnement (la commande globale `pilotes-exercices.mjs` ignore `--pilote` et parcourt les 81 leçons).
- Le thème sombre n’a pas été capturé.
- L’avertissement d’hydratation observé par `pilotes-mouvement.mjs` sous `next dev` n’a pas été rejoué sur un build de production (`next start`).
- La conformité mot pour mot des énoncés, valeurs, courbes, figures et corrigés du bac (2016 N, 2017 N, 2019 N, 2022 N, 2022 R, 2023 R, 2023 R PC, 2025 N, 2026 N) aux PDF officiels n’est pas vérifiée dans ce rapport.

## Décompte

**0 bloquant, 1 à corriger, 3 à discuter (total : 4).**
