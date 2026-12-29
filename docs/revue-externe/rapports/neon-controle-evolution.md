# Relecture — `controle-evolution`

- **Commit relu** : `0a22961` (branche `claude/vibrant-fermi-v1lxj5`, branche de relecture `antigravity/relecture-controle-evolution`)
- **Relecture à l’aveugle** : aucun rapport existant sur la leçon n’a été ouvert.
- **Vérifications exécutées** : lecture intégrale de `controle-evolution-outils.js`, `controle-evolution-moteur.js`, `controle-evolution-autrement.js`, `controle-evolution-scenes-a.js`, `controle-evolution-scenes-b.js`, `exercices/controle-evolution.js`, `controle-evolution.css`, `page.tsx` et `docs/refonte/specs/controle-evolution.md` ; contrôle indépendant sous Node des constantes, masses molaires (`laurine`, `myristine`, `palmitine`, `stéarine` et savons), EDO `xTotale` (`a < b`, erreur `5,8e-8`), `xDose`, `B17`, `B10`, `B25`, `B15N`, et de 300 tirages × 8 gabarits d’exercices (0 erreur mathématique, 0 doublon d’option, 0 piège accepté, 0 rejet d’arrondi à 3 chiffres significatifs) ; citations bac vérifiées contre `content/pc/esterification-hydrolyse/bank.yaml`, `content/pc/controle-catalyse/bank.yaml` et `docs/sujets/_incoming/pc-spc-2025-r.md` ; `pilotes-exercices-ruses.mjs --pilote controle-evolution --detail` : 0 signalement ; `pilotes-fuites.mjs --pilote controle-evolution --detail` : 0 signalement ; `pilotes-fuites-ecran.mjs --pilote controle-evolution --detail` : 0 signalement E1/E2 sur 21 questions (36 étapes) ; `pilotes-mouvement.mjs --pilote controle-evolution` : 0 erreur sur les 36 étapes, 1 avertissement d’hydratation React au chargement sous `next dev` ; captures navigateur `1280x800` (36/36 étapes, 159 images, 0 blocage, 0 erreur page), `390x844` (36/36 étapes, 159 images, 0 blocage, 0 erreur page), exercices `390x844` (16 tirages sur 8 exercices, 0 défaut mesuré, plus petit texte SVG 12 px) et exercices `1280x800` (8 tirages sur 8 exercices, 0 défaut mesuré).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

- `page` (toutes les scènes `courbe`, `mol`, `schema`, `carte`) — **Titres et sous-titres de scène rendus minuscules faute de classe CSS correspondante.**
  `web/src/components/pilote/controle-evolution-outils.js` L71 réexporte `outilsCe = outilsEh` depuis `web/src/components/pilote/esterification-outils.js` L147–148, qui pose les classes `eh-t` et `eh-s` sur le titre et le sous-titre ; or `web/src/app/pilote/controle-evolution/controle-evolution.css` L29–30 ne définit que `.ce-t` (30 px) et `.ce-s` (24 px). Les titres et sous-titres retombent donc à la taille SVG par défaut (~15 px à 1280 px, ~6–7 px à 390 px), visible sur `1280/09-base-pari-apres.png`, `1280/15-tete-queue-avant.png`, `1280/23-montage-choix-avant.png`, `1280/28-bac17-demi-fin.png`, `1280/33-bac25-vf-avant.png`, `390/15-tete-queue-avant.png` et `390/23-montage-choix-avant.png`.
  *Correction* : écrire un helper `titre()` propre dans `controle-evolution-outils.js` posant `ce-t` et `ce-s` (ou styler `eh-t` et `eh-s` dans `controle-evolution.css`).

- `bac17-tau`, `bac10-r2` et `bac-redige` — **Résultats intermédiaires ou données calculées écrits en dur hors de `controle-evolution-outils.js`.**
  Dans `web/src/components/pilote/controle-evolution-moteur.js` L79 (`0,30 mol` au lieu de `B17.n0`), L85 (`13,8/138`, `1,08 × 19,0/102`, `15,3/180` au lieu de `B10.*`) et L356–358 (`2,44/122 = 2,00·10⁻²`, `0,78 × 10/46`, `2,00·10⁻² × 150`, `2,25/3,00` au lieu de `B15N.*`), les valeurs calculées et opérandes sont recopiés manuellement dans le moteur.
  *Correction* : injecter ces valeurs depuis les objets `B17`, `B10` et `B15N` de `controle-evolution-outils.js`.

## À discuter

- `micelle-pari` — **Un ion du savon dépasse brièvement le cadre inférieur de l’eau pendant la rotation d’entrée.**
  Sur `1280/16-micelle-pari-revelation-bande.png` (image 2/6, `0,3 s`), l’ion situé en bas est placé à une distance `168 + 24 = 192` du centre `y = 380` (`web/src/components/pilote/controle-evolution-scenes-b.js` L191), si bien que sa chaîne (longueur `84`) franchit momentanément la bordure basse du rectangle `eau` (`y = 632`).
  *Correction* : réduire le décalage d’approche (`d = 168 + 14 * (1 - k)` ou rayon du récipient élargi) pour garder les huit ions dans le cadre pendant toute l’animation.

- `exercice 2` (`ctl-saponification`) et `exercice 6` (`ctl-catalyseur`) — **Accord grammatical mineur et étiquette d’erreur légèrement réductrice.**
  Dans `web/src/components/pilote/exercices/controle-evolution.js` L124, « `${fr(lim, 2)} mol d’éthanol s’est formé` » laisse le participe au masculin alors que « mole » est féminin (`s’est formée` ou `se sont formées`). À L258, pour les cas `cat` et `dose`, l’option « la quantité finale seulement » reçoit l’étiquette `"catalyseur qui déplace le palier"`, qui ne reflète pas l’oubli de l’effet sur la durée.
  *Correction* : accorder au féminin (ou reformuler « on obtient … mol d’éthanol ») à L124, et préciser l’étiquette à L258 si nécessaire.

- `bac17-demi` — **Le marqueur de `t₁/₂` de la courbe `(2)` est tracé sans étiquette numérique sur la figure.**
  Sur `1280/28-bac17-demi-fin.png` (`web/src/components/pilote/controle-evolution-scenes-a.js` L80–81), les pointillés et le point rouge sont tracés pour les deux courbes mais seule `t₁/₂ ≈ 8 min` (courbe `(1)`) est annotée ; la valeur `2 min` de la courbe `(2)` ne figure que dans le panneau texte.
  *Correction* : ajouter l’étiquette `t₁/₂ ≈ 2 min` près de la courbe `(2)` ou réserver le tracé rouge à la courbe `(1)` à cette étape.

## Décompte

- Bloquant : **0**
- À corriger : **2**
- À discuter : **3**
- Total : **5**

## Ce que je n’ai pas vérifié

- Thème sombre non capturé (seul le thème clair a été vérifié en `1280x800` et `390x844`).
- L’avertissement d’hydratation React signalé au chargement par `pilotes-mouvement.mjs` sous `next dev` n’a pas été retesté sur un build de production (`next start`).
- Mode `--mauvaise` (second essai après erreur) non capturé.
- Bandes de mouvement ouvertes image par image : `06-anhydride-pari` et `16-micelle-pari` ; les autres bandes n’ont pas été ouvertes.
- Les citations de `PC 2010 R` et `PC 2017 N` (`2.1`) n’ont été recoupées que contre `content/pc/esterification-hydrolyse/bank.yaml` (pour `2017 N` §2.2–2.4) et `docs/refonte/specs/controle-evolution.md` (pour `2010 R` et `2017 N` 2.1), sans rouvrir les scans d’origine.
