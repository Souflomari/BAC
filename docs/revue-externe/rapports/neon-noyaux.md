# Relecture — `noyaux`

- **Branche / commit relu** : `antigravity/relecture-noyaux` créée depuis `origin/claude/vibrant-fermi-v1lxj5` (`ab39db91`)
- **Relecture à l’aveugle** : confirmée (aucun rapport existant sur `noyaux`, aucun rapport `neon-*`, aucun fichier de `docs/revue-externe/etalon/`, aucune branche `antigravity/correction-*` ouvert)
- **Contrôles exécutés** :
  - `pilotes-fuites-ecran.mjs --pilote noyaux --detail --base http://127.0.0.1:3000` : 3 signalements `E1` (plafond 3 ; tous liés à des données d’énoncé : `94` dans « strontium 94 », `7,07` dans les données de 2019, `238` dans `²³⁸U`) et 1 `E3` info (`bac-erreur` : le leurre `1 685,14 + 28,28 + 1 707,18` est une somme non écrite à l’écran, normale pour un QCM de diagnostic)
  - `pilotes-captures.mjs --pilote noyaux --ecran 1280x800 --theme clair --mauvaise` : 54/54 étapes, 265 images, 0 blocage, 0 erreur de page ; captures clés et bandes de mouvement inspectées visuellement
  - `pilotes-captures.mjs --pilote noyaux --ecran 390x844 --theme clair --sans-bandes` : 54/54 étapes, 144 images, 0 blocage, 0 erreur de page ; captures clés inspectées visuellement
  - Contrôle de fuzzing (`fuzz-exos.mjs noyaux 500`) et audit Node indépendant sur 1 000 tirages (`exercices/noyaux.js`, `noyaux-outils.js`, `noyaux-moteur.js`, `noyaux-scenes-{a,b,c,d}.js`)
  - Contrôle des longueurs d’options QCM (`check-exos-len.mjs noyaux` + vérification sur les 54 étapes dans `1280/index.json`)
  - Vérification des valeurs citées contre `docs/sujets/pc/noyaux-masse-energie.md` et `docs/sujets/pc/decroissance-radioactive.md`, et des capacités contre `docs/referentiel/pc-{pc,sm,svt}.yaml` (`1.2.2.*`)

## Bloquant

- `aston-lire` — **La bande « les plus stables » reste figée sur le creux de la courbe pendant toute l’étape qui demande de trouver le noyau le plus bas.**
  - Preuve : `noyaux-moteur.js:262` passe `top: 0` sur `aston-lire`, mais `CTL.nuc.init()` (`noyaux-moteur.js:574-582`) appelle immédiatement `poser(...)`, qui exécute `ctx.stop()` (`noyaux-moteur.js:576`) sans forcer `sc.p.top = 0`. La transition héritée de `aston-courbe` (`top: 1` après révélation, `noyaux-moteur.js:256`) est annulée avant d’avoir effacé la bande. Confirmé sur `1280/25-aston-lire-entree-bande.png` (les 6 images de `0,0 s` à `1,5 s`), `1280/25-aston-lire-fin.png` et `390/25-aston-lire-fin.png` : la bande rose et le libellé « les plus stables » restent visibles à pleine opacité sur `A ≈ 46–72` pendant toute l’exploration au curseur.
  - Correction : dans `CTL.nuc.init()` (`noyaux-moteur.js:576`), forcer `sc.p.top = 0` avant `sc.render()`.

## À corriger

- `sav-test` — **La particule α dessinée sur la scène ne montre que 3 nucléons distincts au lieu de 4.**
  - Preuve : `noyaux-scenes-a.js:45` appelle `noyau(c0, 820, Y, 13, 2, 2, 10)`. Avec `R = 13` et `rho = 10` (diamètre `20`), la formule de `radioactivite-outils.js:246-251` place les 4 centres à `(4,6 ; 0)`, `(−5,9 ; 5,4)`, `(0,9 ; −10,2)` et `(7,4 ; 9,7)` : les distances entre le proton `i = 0` et les trois autres valent `11,8`, `10,9` et `10,1` (`< 20`), si bien qu’un proton est presque entièrement recouvert. Vérifié visuellement sur `1280/01-sav-test-avant.png` et `390/01-sav-test-avant.png` : on distingue 1 disque gris foncé et 2 disques blancs face à la légende `A = 4 · Z = 2`.
  - Correction : dessiner explicitement les 4 nucléons de la particule α en losange ou carré serré sans recouvrement (comme dans `assemblage`, `noyaux-scenes-d.js:35`).

- `exercice 8` (`nme-type`) — **Six libellés `erreur` émis ne figurent pas dans `erreurs`, et un libellé déclaré n’est jamais émis.**
  - Preuve : `exercices/noyaux.js:341` déclare 5 libellés (`"α et β⁻ confondues"`, `"β⁺ et β⁻ confondues"`, `"α et fission confondues"`, `"fission et fusion confondues"`, `"β⁺ et fusion confondues"`). Or `ordre = Object.keys(court)` (`exercices/noyaux.js:353`) place `bm` avant `bp`, donc `erreur()` (`exercices/noyaux.js:354`) produit les 10 paires triées, dont 6 absentes de `erreurs` : `"β⁻ et β⁺ confondues"`, `"α et β⁺ confondues"`, `"β⁺ et fission confondues"`, `"β⁻ et fusion confondues"`, `"β⁻ et fission confondues"` et `"α et fusion confondues"` (relevé par `fuzz-exos.mjs` sur 500 tirages et confirmé sur 1 000 tirages Node) ; `"β⁺ et β⁻ confondues"` n’est jamais émis.
  - Correction : remplacer la liste de `exercices/noyaux.js:341` par les 10 libellés triés effectivement produits par `erreur()` (avec `"β⁻ et β⁺ confondues"`).

- `fin` — **Le bilan de fin exclut les 8 questions `pari` évaluées par `VF` de ses compteurs et 7 d’entre elles de « À revoir ».**
  - Preuve : `profileHTML()` (`noyaux-moteur.js:528-529`) calcule `V = STEPS.filter(s => s.verifie)` (25 étapes) et `P = STEPS.filter(s => s.pari && !s.verifie && !s.pari.opts.some(o => o.ok))` (11 paris neutres). Les 8 questions `pari` + `VF` (`u-mev`, `axe-energie`, `par-nucleon`, `bilan-masse`, `deux-routes`, `fission-bilan`, `retour-de`, `bac-dm`) ne sont comptées ni dans `V` ni dans `P` (visible sur `1280/54-fin-entree.png` : `« Vérifie » réussies du premier coup : 0 sur 25. Tes paris : 11 faits.`). De plus `revoir` (`noyaux-moteur.js:540`) ne parcourt que `vko` (issu de `V`), si bien qu’un échec sur 7 de ces 8 questions (seule `par-nucleon` est reprise en `noyaux-moteur.js:538`) ne figure jamais dans « À revoir ».
  - Correction : inclure les étapes `pari` comportant `o.ok` dans le score de réussite et dans `revoir`, ou les afficher dans une ligne dédiée du bilan.

- `bac-2022-num` — **Le second leurre affiche l’unité « MeV » pour un produit `Δm (en u) × c²`.**
  - Preuve : `noyaux-moteur.js:448` écrit `|(130,905 082 + 5,4858 × 10⁻⁴ − 130,906 125) × (3,00 × 10⁸)²| ≈ 4,45 × 10¹³ MeV` (`S22.kg = -4,44978e13` dans `noyaux-outils.js:227`). Traiter des u comme des kilogrammes dans `mc²` donne une grandeur prétendument en **J**, pas en **MeV** (comparer `axe-energie`, `noyaux-moteur.js:205`, qui affiche bien `J` pour ce même leurre). Vérifié sur `1280/48-bac-2022-num-avant.png`.
  - Correction : afficher ce leurre en `J` avec un retour signalant la double erreur (u lus comme kg et absence de conversion en MeV), ou conserver `MeV` en précisant explicitement dans le retour qu’aucune conversion d’unité n’a été faite.

## À discuter

- `type` — **Option juste 1,61× plus longue que les leurres.** Sur `1280/36-type-avant.png`, `n + ²³⁵U → ⁹⁴Sr + ¹⁴⁰Xe + 2 n` (29 car.) dépasse nettement `²³⁵U → ²³¹Th + ⁴He` et `²H + ³H → ⁴He + n` (18 car.). Cela tient naturellement à l’équation de fission (neutron incident, deux fragments et neutrons émis), mais un troisième leurre plus long (ex. capture ou fusion avec deux particules) équilibrerait l’indice visuel.
- `aston-lire` — **Le libellé dynamique du curseur passe très près du sous-titre.** Sur `1280/25-aston-lire-fin.png` et `390/25-aston-lire-fin.png`, `²³⁸U : Eℓ/A = 7,57 MeV/nucléon` (`noyaux-scenes-b.js:143`, `y = 128`) effleure le sous-titre `−Eℓ/A en fonction de A : les noyaux les plus stables sont en bas` (`y = 92`). Augmenter légèrement l’écart vertical améliorerait la respiration à 390 px.
- `exercice 7` (`nme-equation`) — **Un seul piège calculé sur les questions de fusion.** Sur 1 000 tirages Node, `minPieges = 1` pour `nme-equation` (pour `²H + ³H → ⁴He + n`, `r1[1] + r2[1]` retombe sur `rep = 2` et est écarté par `pieges()`). Ajouter un second piège distinct (par exemple `Z = 0` ou `r1[0] + r2[0] + p2[0]`) enrichirait le diagnostic.
- `bac-2022-num` / `noyaux-outils.js` — **Note exemplaire sur les masses atomiques du sujet 2022 ; commentaire dupliqué mineur.** L’après-réponse (`noyaux-moteur.js:450`) signale honnêtement que les masses imprimées du sujet 2022 sont des masses atomiques tout en demandant d’ajouter `m(β⁻)` (`0,461 MeV` selon l’énoncé contre `0,971 MeV` avec les masses des noyaux, que `nme-bilan-masses` utilise bien). Par ailleurs `noyaux-outils.js:91` contient un commentaire dupliqué inoffensif en fin de ligne.

## Décompte

- **Bloquant** : 1
- **À corriger** : 4
- **À discuter** : 4
- **Total** : 9 constats

## Ce que je n’ai pas vérifié

- Non lancés sous Windows (arrêt serveur par groupe de processus POSIX) : `scripts/verif-commit.sh`, `pilotes-parcours`, `pilotes-regles`, `typo-francaise`, `pilotes-fuites.mjs`, `pilotes-exercices.mjs`.
- `npx next build`, `npx tsc --noEmit`, `token-gate.mjs`, `contrast-gate.mjs`, `syntaxe-vieux-moteurs.mjs`, `liens-fichiers.mjs` (relecture seule sans build ; serveur `next dev` sur le port 3000).
- Rendu en thème sombre (`--theme sombre`) et parcours des 14 exercices directement dans le navigateur (`exercices/noyaux.js` vérifié par Node sur 500–1 000 tirages).
- Contrôle audio / synthèse vocale (`plain`).
