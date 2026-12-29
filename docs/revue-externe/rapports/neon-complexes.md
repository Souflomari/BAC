# Relecture à l’aveugle — `complexes`

- **Route** : `/pilote/complexes` (et `/pilote/complexes/exercices`)
- **Commit relu** : `ab39db91c4eb86e656c53bd6340a8d331e927e82` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Conditions** : relecture à l’aveugle, en lecture seule sur le code de la leçon. Aucun rapport antérieur de cette route, aucun dossier `docs/revue-externe/etalon/`, aucun autre fichier `neon-*` ni aucune branche `antigravity/correction-*` n’a été ouvert. Références consultées : `docs/sujets/maths/nombres-complexes-1.md` (2022 N Ex 2 Q4, 2018 N Ex 2 Q1), `docs/sujets/maths/nombres-complexes-2.md` (SM 2024 N Ex 3 I Q2) et `docs/refonte/07-regles-du-format.md`.
- **Contrôles exécutés** : `pilotes-fuites-ecran.mjs --pilote complexes --detail` (0 signalement E1/E2 sur 42 questions / 55 étapes, plafond 0), `pilotes-captures.mjs` 1280×800 (`--mauvaise`, 55/55 étapes, 257 images, 0 erreur de page) et 390×844 (`--sans-bandes`, 55/55 étapes, 142 images, 0 erreur de page), `pilotes-exercices-captures.mjs` 390×844 (`--tirages 2 --porte`, 24 tirages de 12 exercices, 0 défaut mesuré), recalcul des données de `complexes-outils.js` et audit sur 200 tirages des 12 gabarits de `web/src/components/pilote/exercices/complexes.js` (registre `erreurs` synchronisé sur 12/12 gabarits).

## Bloquant

Aucun bloquant constaté.

## À corriger

- `bac` : sur `1280/45-bac-avant.png`, le panneau droit (introduction + encadré `.lg-copie` de la question 4 a/b/c) est trop haut, si bien que les options 2 et 3 passent sous la ligne de flottaison : seule l’option 1 est visible sans défiler (`web/src/components/pilote/complexes-moteur.js:371`). Compacter la mise en page du panneau (marge et interligne de `.lg-copie`) pour afficher les trois options à 1280×800.
- `bac-copie` (et `bac`, `ou-zzbar`) : la règle `.ov { text-decoration: overline; }` (`web/src/app/pilote/complexes/complexes.css:35`) place la barre de `z̄` trop haut au-dessus du `z`, jusqu’à heurter la ligne précédente dans `.lg-copie` (`1280/49-bac-copie-entree.png` et `390/49-bac-copie-entree.png` : la barre de `z̄` donne l’impression de souligner `|z + 2|²` et `z` sur la ligne du dessus). Utiliser KaTeX `\bar{z}` ou augmenter l’interligne et rapprocher la barre via `border-top` / `padding-top`.
- `bac-copie` : sur la scène `plan`, l’étiquette `−4` du point commun recouvre partiellement le cercle `(Γ)` et la graduation `−4` de l’axe des réels ; l’étiquette `(Γ)` frôle également l’arc de `(Γ′)` (`1280/49-bac-copie-entree.png`, `390/49-bac-copie-entree.png`, `web/src/components/pilote/complexes-scenes-b.js`). Décaler l’étiquette `−4` sous l’axe à gauche du point et éloigner `(Γ)` de l’arc de `(Γ′)`.
- `fausse` (et `diviser`, `bac-copie` à 390 px) : sur `390/05-fausse-avant.png`, le titre `Nombres complexes : forme algébrique et équations` est coupé verticalement en haut de l’écran et l’exposant `³` de `³√` devient quasi illisible ; sur `390/05-fausse-avant.png`, `390/24-diviser-avant.png` et `390/49-bac-copie-entree.png`, la barre basse fixe (`← Retour` / `Choisis d’abord`) recouvre une option ou une ligne de rédaction au chargement. Ajuster la hauteur haute/basse réservée sur mobile et agrandir légèrement le `³` de `³√` (`complexes-scenes-a.js`).
- `page` (390 px) : la bande de sous-navigation partagée (« Exercices », « Où j’en suis », « Voix », « Mode d’emploi ») est coupée verticalement à moitié au-dessus de `bac.` (`390/14-fois-i-avant.png`, `390/49-bac-copie-entree.png`). Corriger le décalage dans le gabarit partagé.
- `diviser` : le segment en pointillés reliant `1 − 2i` et `1 + 2i` traverse la graduation `1` de l’axe des réels (`1280/24-diviser-avant.png`, `390/24-diviser-avant.png`). Donner un fond/halo à la graduation ou décaler le chiffre `1` quand un miroir passe en `x = 1`.
- `exercices` (`forme-algebrique`, `module-distance`, `ensemble-points`, `second-degre-reel`, `racine-de-delta`) : cinq questions numériques ne proposent qu’un seul `piege` sur tout ou partie des 200 tirages (`web/src/components/pilote/exercices/complexes.js`) : `forme-algebrique` `q2` (200/200), `module-distance` `q2` (200/200), `ensemble-points` `q1` (200/200), `racine-de-delta` `q1` (200/200) et `second-degre-reel` `q0` (70/200 quand `a = 1`). Ajouter un second piège distinct lorsque c’est pertinent.
- `exercice 3` (`quart-de-tour`) et `exercice 12` (`deux-cercles`) : écart systématique de longueur — dans `quart-de-tour` `q2`, la bonne réponse (`un demi-tour autour de O`) est la plus courte sur **200/200 tirages** (24 contre 28 et 41 caractères, `exo390/ex03-t1-enonce.png`) ; dans `deux-cercles` `q1`, `$z = 6$` est bien plus court que `$z = 6 + 6i \text{ ou } z = 6 - 6i$` (5,5 contre 14,5 caractères en moyenne, `exo390/ex12-t1-enonce.png`). Homogénéiser la forme des options.

## À discuter

- `fois-i`, `distance` et `q1` : l’italique synthétique du `i` penche contre la parenthèse fermante dans `M(3 + 2i)`, `A(−2 + 4i)` et `B(4 − 4i)` (`1280/14-fois-i-avant.png`, `1280/29-distance-avant.png`) ; dans le panneau, `padding-right: .08em` sur `i` (`complexes.css:54`) crée un léger espace devant la virgule dans `3i , avec` (`1280/52-q1-avant.png`).
- `complexes-moteur.js` (`:26`) : `const NNB = " ";` est commentée « espace fine insécable » mais contient une espace ordinaire (`U+0020`) ; remplacer par `"\u202F"` pour empêcher une coupure avant `?` ou `…`.
- `exercices` (`ex08`, `ex09`, `ex12` à 390 px) : césures maladroites dans les formules (`z² − 2z +` / `28 = 0` sur `exo390/ex08-t1-enonce.png`, `(1) ... ; (2)` / `z⁴ + 3z² − 4 = 0` sur `ex09-t1-enonce.png`, `d =` / `3.` sur `ex12-t1-enonce.png`).
- `quart` : l’animation de révélation dure 1 800 ms, si bien que sur la bande `1280/08-quart-revelation-bande.png` (fenêtre de 1,5 s) le point rouge n’est pas encore tout à fait arrivé en `i` à l’image 6/6.
- `bilan` (code mort bénin) : `web/src/components/pilote/complexes-scenes-b.js:126` (`r = rotation(...)` inutilisée), `:197` (ternaire identique `"1000 1000" : "1000 1000"`) et `web/src/components/pilote/exercices/complexes.js:381` (ternaire identique `qmul(qc, qc) : qmul(qc, qc)`).

## Décompte

- Bloquant : **0**
- À corriger : **8**
- À discuter : **5**
- Total : **13**

## Ce que je n’ai pas vérifié

- Le thème sombre (seul le thème clair a été capturé).
- Les contrôles POSIX sous Windows natif (`scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`) ainsi que `pilotes-fuites.mjs` (import ESM d’un chemin Windows brut).
- La manipulation manuelle du curseur `z` (`fois-i-curseur`) et des 6 crans de `CRANS_Z`.
- Les captures d’exercices à 1280 px (24 captures 390 px produites ; aucune figure SVG dans ces exercices).
- La référence primaire hors dépôt MacTutor (Cardan 1545).
