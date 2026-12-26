# Relecture — `esterification`

- **Commit relu** : `0a22961` (branche `claude/vibrant-fermi-v1lxj5`, branche de relecture `antigravity/relecture-esterification`)
- **Relecture à l’aveugle** : aucun rapport existant sur la leçon n’a été ouvert.
- **Vérifications exécutées** : lecture intégrale de `esterification-outils.js`, `esterification-moteur.js`, `esterification-autrement.js`, `esterification-scenes-a.js`, `esterification-scenes-b.js`, `EsterificationPilote.tsx`, `exercices/esterification.js`, `esterification.css`, des pages `page.tsx` et `exercices/page.tsx`, de `docs/refonte/specs/esterification.md` et du catalogue `web/src/lib/apprentissage-catalogue/esterification.ts` ; contrôle indépendant sous Node des constantes et équations différentielles d’`esterification-outils.js` (`xt`, `xCata`, `xChaud`, `xExces`, `xEau`, `nEsterHydro` vérifiées à `1e-11` près) et de 300 tirages × 9 gabarits d’exercices (0 erreur mathématique, 0 doublon d’option, 0 piège accepté, 0 rejet d’arrondi à 3 chiffres significatifs) ; citations bac vérifiées contre `docs/sujets/pc/esterification-hydrolyse.md`, `content/pc/esterification-hydrolyse/bank.yaml` et `content/pc/transformations-deux-sens/bank.yaml` (2023 N, 2013 R, 2012 N, 2015 R) ; `pilotes-exercices-ruses.mjs --pilote esterification --detail` : 0 signalement ; `pilotes-fuites.mjs --pilote esterification --detail` : 0 signalement ; `pilotes-fuites-ecran.mjs --pilote esterification --detail` : 0 signalement E1/E2 sur 27 questions (40 étapes) ; `pilotes-mouvement.mjs --pilote esterification` : 0 erreur sur les 40 étapes, 1 avertissement d’hydratation React au chargement sous `next dev` ; captures navigateur `1280x800` (40/40 étapes, 175 images, 0 blocage, 0 erreur page), `390x844` (40/40 étapes, 175 images, 0 blocage, 0 erreur page), exercices `390x844` (18 tirages sur 9 exercices, 0 défaut mesuré) et exercices `1280x800` (9 tirages sur 9 exercices, 0 défaut mesuré).

## Bloquant

Aucun défaut bloquant relevé.

## À corriger

- `groupes` — **La consigne pointe vers le mauvais atome pour distinguer les trois groupes.**
  Dans `web/src/components/pilote/esterification-moteur.js` L223, « Regarde ce qui entoure le carbone relié à l’oxygène » ne sépare pas les molécules A (`CH₃–CH₂–CO–OH`), B (`CH₃–CO–O–CH₂–CH₃`) et C (`CH₃–CO–O–CO–CH₃`), car dans les trois cas le carbone carbonyle porte `=O`, un `O` et une chaîne carbonée ; ce sont les voisins de l’atome d’oxygène simplement lié `–O–` qui les distinguent (comme l’expliquent L225–227 et `web/src/components/pilote/esterification-autrement.js` L5).
  *Correction* : écrire « Regarde ce qui entoure l’atome d’oxygène `–O–` après le groupe `CO` ».

- `bac23-geste` — **La figure et l’encadré réfutent d’avance les deux leurres.**
  Dans `web/src/components/pilote/esterification-moteur.js` L398–403 (vérifié sur `1280/31-bac23-geste-avant.png` et `390/31-bac23-geste-avant.png`), les courbes `C₁` et `C₂` partent visiblement du même point `(0 ; 0,9)` (confirmé par l’encadré `n₀ = 0,9 mol`) et rejoignent visiblement le même palier `0,3`, ce qui élimine « comparer les quantités de départ des courbes » et « voir quelle courbe a le palier le plus bas » avant le choix.
  *Correction* : remplacer ces deux leurres par des gestes plausibles sur la vitesse (par exemple comparer la hauteur à la date finale ou relever seulement la pente au milieu du palier) ou masquer les valeurs de la courbe jusqu’à la révélation.

- `temps`, `exces-pari`, `calcul-xeq`, `exces-calcul`, `bac23-ajout`, `bac13-exces` — **Nombres calculés ou du modèle codés en dur hors d’`esterification-outils.js`.**
  Dans `web/src/components/pilote/esterification-scenes-a.js` L56 (`"un jour : 0,05 mol"`) et L138 (`1 / 30` au lieu de `JOUR`), ainsi que dans `web/src/components/pilote/esterification-moteur.js` L351 (`'1,33 mol d’ester, soit le double'`), L363–365 (`3x^{2}-12x+8=0`, `0{,}85`, `3{,}15` alors qu’`EQ_EXCES` est exporté L85 d’`esterification-outils.js` sans être importé), L410–412 (`0{,}60`, `0{,}40`, `0{,}30`, `3{,}0`, `0{,}031`) et L426–428 (`71,5`, `21,5`), ces valeurs calculées sont écrites manuellement.
  *Correction* : injecter toutes ces valeurs depuis `esterification-outils.js` (`JOUR`, `X_JOUR`, `X_EQ`, `EQ_EXCES`, `X_EXCES`, `X_EXCES_2`, `B23`, `B13`).

- `exercice 3` (`est-equation`) — **Étiquette `erreur` inappropriée sur des questions sans nom d’ester.**
  Dans `web/src/components/pilote/exercices/esterification.js` L139 et L147, les leurres d’échange des chaînes alkyles (en estérification comme en hydrolyse) portent l’étiquette `"les deux parties du nom échangées"`, alors que l’exercice ne demande que des formules semi-développées et aucun nom.
  *Correction* : utiliser une étiquette fidèle au geste (par exemple `"chaînes de l’acide et de l’alcool échangées"`).

- `exercice 6` (`est-ajout`) et `exercice 9` (`est-leviers`) — **Deux étiquettes `erreur` ne correspondent pas au piège testé.**
  Dans `web/src/components/pilote/exercices/esterification.js` L251 (`est-ajout`, ajout d’ester, piège `v: x0` : « Le système ne revient pas à l’ancienne composition : seul le quotient revient à K »), l’étiquette `"quantité restante mal comptée"` ne décrit pas cette erreur. À L348 (`est-leviers`, cas excès et retrait d’eau), répondre « La quantité finale d’ester ne change pas. » est étiqueté `"vitesse et quantité finale confondues"`, alors que l’erreur est d’ignorer le déplacement d’équilibre.
  *Correction* : réétiqueter L251 en `"ancienne composition crue inchangée"` (ou `"quotient de réaction confondu avec K"`) et L348 en `"déplacement d’équilibre ignoré"` pour les cas `cas === 2` et `cas === 3`.

## À discuter

- `dynamique` — **L’étiquette « même vitesse : rien ne change » reste ambiguë pour un équilibre dynamique.**
  Dans `web/src/components/pilote/esterification-scenes-a.js` L84 (`1280/13-dynamique-apres.png`), la formule « rien ne change » peut être lue comme un arrêt alors que la leçon insiste sur le fait que les molécules continuent de réagir.
  *Correction* : remplacer par « même vitesse : quantités constantes ».

- `eau-pari` — **L’étiquette rouge `0,67 mol` reste colorée en accent alors que la nouvelle courbe rouge monte vers `1 mol`.**
  Dans `web/src/components/pilote/esterification-scenes-a.js` L160 (`1280/29-eau-pari-apres.png`), `this.palT` n’est masquée que lorsque `p.exc > 0.5 || p.dyn > 0.5`, pas lorsque `p.eau > 0.5` : le palier de référence noir garde donc une étiquette rouge.
  *Correction* : ajouter `|| p.eau > 0.5` ou passer l’étiquette de référence en noir/gris neutre.

- `exces-calcul` — **Absence de phrase de question avant les options après la dérivation.**
  Dans `web/src/components/pilote/esterification-moteur.js` L361–369 (`1280/25-exces-calcul-avant.png`), l’étape passe directement des trois lignes de dérivation aux trois options (`0,85 mol seulement`, `3,15 mol seulement`, `0,85 mol comme 3,15 mol`) sans question explicite.
  *Correction* : ajouter « Quelle valeur garde-t-on ? » avant le bloc `Vérifie`.

- `exercice 7` (`est-rendement`) et `exercice 8` (`est-dosage`) — **Finitions de notation mathématique dans les corrections.**
  Dans `web/src/components/pilote/exercices/esterification.js` L303 (`ex07-t1-correction.png`), `n_A = 0,443` est affiché sans formule ni unité `\text{mol}` ; à L326 (`ex08-t1-correction.png`), `n_{restant}` est composé en italique mathématique au lieu de `n_{\text{restant}}`.
  *Correction* : écrire `n_A = \dfrac{m_A}{M_A} = ... \ \text{mol}` à L303 et `n_{\text{restant}}` à L326.

- `page` — **Modes de scènes inutilisés et indice manquant dans `carte`.**
  Dans `web/src/components/pilote/esterification-scenes-b.js` L109 (`tableau`, mode `b23`) et L200–215 (`carte`, modes `enonce03`, `chaud`, `calc_exces`, `bac23`, `q31`, `b13`, `rappelK`), ces entrées ne sont pas appelées par le moteur ; à L210 (`1280/35-bac13-exces-avant.png`), `x′éq` est affiché sans mise en indice.
  *Correction* : supprimer les modes morts si inutiles et utiliser `x′ₑq` ou un rendu en indice pour `éq` à L210.

## Décompte

- Bloquant : **0**
- À corriger : **5**
- À discuter : **5**
- Total : **10**

## Ce que je n’ai pas vérifié

- Thème sombre non capturé (seul le thème clair a été vérifié en `1280x800` et `390x844`).
- L’avertissement d’hydratation React signalé au chargement par `pilotes-mouvement.mjs` sous `next dev` n’a pas été retesté sur un build de production (`next start`).
- Mode `--mauvaise` (second essai après erreur) non capturé.
- Bandes de mouvement ouvertes et inspectées image par image : `12-depart-ester`, `21-catalyseur-pari`, `30-plus-vite-plus-loin` ; les autres bandes n’ont pas été ouvertes.
- Les deux tirages `390x844` de l’exercice 9 (`est-leviers`) sont tombés sur des cas QCM : la figure de courbe de `t½` a été vérifiée par lecture du code et sur 300 graines sous Node, pas dans le navigateur.
