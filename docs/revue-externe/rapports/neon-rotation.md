# Relecture à l’aveugle — `rotation`

- **Commit relu** : `0a22961e873bfbdd7c7747aa57adc5007048a1ab` (`origin/claude/vibrant-fermi-v1lxj5`)
- **Routes vérifiées** : `/pilote/rotation` (34 étapes, 1280×800 et 390×844, bandes de mouvement réel) et `/pilote/rotation/exercices` (7 gabarits, 390×844 et 1280×800, 400 graines par gabarit).
- **Contrôles automatiques (1 ligne chacun)** :
  - `pilotes-fuites.mjs --pilote rotation --detail` : 0 signalement (plafond 0).
  - `pilotes-fuites-ecran.mjs --pilote rotation --base http://localhost:3001 --detail` : 0 signalement E1/E2 sur 27 questions lues / 34 étapes (plafond 0).
  - `pilotes-exercices-ruses.mjs --pilote rotation` : 0 signalement R2 à R5 (plafond 0 ; aucun R1).
  - `pilotes-mouvement.mjs --pilote rotation --base http://localhost:3001` : 34 étapes parcourues sans blocage ; 1 avertissement d’hydratation React au `chargement` sous `next dev`.
  - Captures navigateur (`pilotes-captures.mjs`, `pilotes-exercices-captures.mjs`) : 34/34 étapes à 1280×800 et 390×844 (151 images chacune), 0 blocage, 0 erreur de page ; 7/7 exercices capturés à 390×844 (14 tirages) et 1280×800 (7 tirages), 0 erreur de page.
- **Vérification scientifique et sujets du bac** : constantes et formules de `web/src/components/pilote/rotation-outils.js` recalculées de façon indépendante (`SAV_M = 2`, `ENI.ap = 5,0`, `ENI.ac = 3,33`, `ENI.Tp = 5,0`, `ENI.Tc = 6,67`, `TPP_A = 2,0`, `ACC_N = 2,5`, `RFD_A = 15`, `TRS_N = 15,92`, `RAP_A = 8,0`, quatre couples `(m, J_Δ)` réussissant `reussi`, `P24.Mo = 111,51`, `S24.w1 = 130`, `S24.an = 845`, `S24.T = 0,8`, `S24.J = 1,0·10⁻³`, `S22.n = 636,6`, `S22.J = 1,95·10⁻³`, `P11.T = 520`, `P11.J = 0,10`). Données et citations recoupées avec `docs/sujets/pc/rotation-axe-fixe.md`. Sur 400 graines × 7 gabarits d’exercices : 0 `NaN`/`undefined`, 0 doublon d’option, 0 piège dans la tolérance de la réponse, 0 clé fausse.

---

## Bloquant

Aucun défaut bloquant relevé.

---

## À corriger

1. **`sm22-b`, `sm22-c`** (`web/src/components/pilote/rotation-moteur.js:81,437,453`) — À 1280 px, l’étiquette « TOMBÉ EN SM · POUR ALLER PLUS LOIN EN PC » chevauche et masque le début du titre SVG « SM 2022 R, deuxième cas » (constaté sur `28-sm22-b-apres.png` et `29-sm22-c-apres.png`). **Correction** : raccourcir le texte de `smp` ou décaler/placer ce bandeau hors de la zone du titre de scène.
2. **`fin`** (`web/src/components/pilote/rotation-moteur.js:38-46`, `web/src/components/pilote/rotation-scenes-b.js:95-98`) — À 390 px, les sous-titres des lignes 1 et 3 effleurent le bord droit de l’écran (`34-fin-entree.png`) et, à 1280 px, le sous-titre de la ligne 7 (`y = 673`) descend tout en bas de la scène à hauteur de « Rejouer l’étape » (`34-fin-entree.png`). **Correction** : raccourcir les sous-titres des lignes 1 et 3 et réduire légèrement le pas vertical (ou remonter la ligne de départ) de la liste `end`.
3. **`pc24-a`, `sm24-a`, `pc11-b`, `retour`** (`web/src/components/pilote/rotation-moteur.js:354,356-357,396,482,489-490,517`) — Plusieurs valeurs non verbatim d’énoncés sont écrites à la main au lieu de venir de `web/src/components/pilote/rotation-outils.js` (`40`, `40·t`, `20·t` l. 354 et 356-357 ; `16/0,4` et `3` l. 396 ; `lb: "50 kg"` l. 482 ; `(104,2 − 104) × 0,2 / 0,4` et `0,2` l. 489-490 ; `10 / 3` l. 517). **Correction** : injecter ces valeurs depuis `P24`, `S24`, `P11`, `ENI` et `G` via `fr(...)`.

---

## À discuter

1. **`pc24-b`** (`web/src/components/pilote/rotation-moteur.js:387`) — `fr(P24.Mo, 0)` affiche `112 N.m` (arrondi de `111,51 N·m`), alors que le plan (`docs/refonte/specs/rotation.md:109,201`) évoque `1,1·10² N·m` / `111,5 N·m`. **Correction** : utiliser `fr(P24.Mo, 1)` ou `sciF(P24.Mo, 1)` pour harmoniser le nombre de chiffres significatifs.
2. **`sm24-a`** (`web/src/components/pilote/rotation-moteur.js:400`) — À 1280 px (`24-sm24-a-apres.png`), le retour à la ligne sépare `θ̈` de `= 40 rad·s⁻²` parce que `souder` ne regroupe pas le `<span class="m">` généré par `conv()`. **Correction** : entourer `θ̈ = ${fr(S24.tpp, 0)} ${ua}` d’un `<span class="ro-nc">...</span>`.

---

## Décompte

- **Bloquant** : 0
- **À corriger** : 3
- **À discuter** : 2
- **Total** : 5

---

## Ce que je n’ai pas pu vérifier

- Les scans originaux externes des sujets PC 2024 N, SM 2024 N, SM 2022 R et PC 2011 R (recoupement effectué avec `docs/sujets/pc/rotation-axe-fixe.md`).
- La cause exacte de l’avertissement d’hydratation React signalé par `pilotes-mouvement.mjs` au `chargement` sous `next dev` (non rejoué sous `next start`).
