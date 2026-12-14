# Relecture — `/pilote/evolution-spontanee`

- Commit relu : `ffa2053e` (`origin/claude/vibrant-fermi-v1lxj5`)
- Périmètre : 31 étapes de la leçon (1280×800 avec bandes en mouvement réel et second essai `--mauvaise`, et 390×844), page `/pilote/evolution-spontanee/exercices` (1280×800 et 390×844), 7 gabarits d’exercices testés sur 60 tirages chacun, recalcul indépendant de toutes les valeurs numériques.

## Bloquant

- `q1` — Le leurre « elle confond $Q_{r,i}$ égal à un avec l’équilibre » est contredit par la copie citée dans l’énoncé (« $Q_{r,i} = 1 < K = 10^{18}$ : $Q_{r,i}$ est plus petit, le système recule : sens inverse »), qui ne conclut jamais à un équilibre (`web/src/components/pilote/evolution-spontanee-moteur.js` l. 559 et 564 ; capture `28-q1-avant.png`), et écrit « un » en lettres alors que l’énoncé et `q3` utilisent `1`. → Remplacer ce leurre par une erreur plausible vis-à-vis du texte de la copie (par exemple « elle oublie les solides Zn et Ni dans $Q_{r,i}$ ») et conserver une écriture chiffrée homogène.
- `bac-2b` — La valeur numérique `0,65` est écrite en dur dans la formule, le texte alternatif, les rétroactions et les indices (`web/src/components/pilote/evolution-spontanee-moteur.js` l. 532-536 : `0{,}65^{2}/0{,}65^{3}`, `0,65² / 0,65³`), en infraction avec la règle du dépôt (tout nombre affiché doit provenir du fichier d’outils, alors que `BAC17.cCu` et `B17.fauxUnSeul` existent dans `evolution-spontanee-outils.js`). → Formater la valeur depuis `evolution-spontanee-outils.js` et remplacer chaque occurrence de `0,65` en dur par cette variable.
- `critere` — À l’entrée de l’étape (capture `10-critere-entree.png`), le bloc HTML de la nouvelle réaction ($\mathrm{CH_3COOH + NH_3}$, $K = 2{,}5 \times 10^4$, $Q_{r,i} = 50$) s’affiche déjà sous la première ligne de `deriv` pendant que la scène de gauche montre encore les deux mélanges de $\mathrm{CH_3COOH + C_6H_5COO^-}$ ; puis au clic sur « Ligne suivante » (`evolution-spontanee-moteur.js` l. 284, `p: { fant: 0, ax: 0, eq: 0 }`, captures `10-critere-avant.png` et `390/10-critere-avant.png`), la scène se vide complètement (seuls restent le titre et le sous-titre) pendant toute la question, tandis que la ligne 2 de `deriv` (« $Q_{r,i} = 0{,}10 < K \Rightarrow Q_r$ augmente jusqu’à $K$ — le pari d’avant : sens direct (1) ») demeure seule visible juste au-dessus d’une question dont la bonne réponse est « le sens direct (1) ». → Scinder en deux étapes distinctes (la mise en regard des deux mélanges, puis l’application à $\mathrm{CH_3COOH + NH_3}$ avec sa propre scène d’axe sans curseur) afin que la figure ne se vide pas et que les deux réactions ne coexistent pas à l’écran.
- `exercice 7` — Le gabarit `es-bac` (`web/src/components/pilote/exercices/evolution-spontanee.js` l. 577-589) ne tire que trois réactions d’oxydoréduction à très grande constante ($K \in \{10^{18}, 5\cdot 10^{36}, 10^{200}\}$) avec $Q_{r,i} < 10^{12}$ (`l. 586`), de sorte que `sens === 1` (« le sens direct (1) ») est la bonne réponse dans 100 % des tirages (60/60 vérifiés) et toute la branche `sens === 2` (`l. 626-630`) est du code mort. → Ajouter un tirage ou une écriture d’équation permettant aussi le sens inverse (2), ou retirer la branche morte si l’exercice reste strictement borné aux trois sujets de piles tels qu’imprimés.

## À corriger

- `bac-ed` — La raison de la ligne 4 de `deriv` expose une note interne de rédaction — « `je conclus (indicatif) : le zinc est consommé, du cuivre se dépose` » (`web/src/components/pilote/evolution-spontanee-moteur.js` l. 510 ; capture `24-bac-ed-fin.png`) — incompréhensible pour un élève ; de plus, la raison de la ligne 1 (`j’écris Q_r,i sur l’équation : le zinc et le cuivre solides n’y...`) est tronquée avec des points de suspension sur l’écran final (`24-bac-ed-fin.png`), et l’étape déroule quatre lignes de `deriv` passives sans geste de l’élève. → Retirer `(indicatif)` et raccourcir la raison de la ligne 1 pour qu’elle s’affiche en entier sans troncature.
- `ajout` — L’option cible (« dans le sens inverse : $Q_{r,i}$ baisse mais reste au-dessus de $K$ », 61 car., deux lignes) est nettement plus longue et plus argumentée que les deux autres (« dans le sens direct : $Q_{r,i}$ passe sous $K$ », 41 car. ; « dans aucun sens : $Q_{r,i}$ arrive sur $K$ », 36 car. ; `web/src/components/pilote/evolution-spontanee-moteur.js` l. 339-341 ; capture `13-ajout-avant.png`). → Donner aux trois options la même longueur et la même structure (par exemple « dans le sens direct : $Q_{r,i} < K$ », « dans le sens inverse : $Q_{r,i} > K$ », « dans aucun sens : $Q_{r,i} = K$ »).
- `ni-final` — Les trois options ont des formats numériques asymétriques (`environ 10⁻²⁰ mol·L⁻¹` et `environ 10⁻¹⁸ mol·L⁻¹` sans mantisse contre `environ 5 × 10⁻⁴ mol·L⁻¹` avec mantisse, `web/src/components/pilote/evolution-spontanee-moteur.js` l. 466-470 ; capture `21-ni-final-avant.png`), et la bonne option arrondit $1{,}1 \times 10^{-20}$ à « environ $10^{-20}$ » alors que la rétroaction affiche immédiatement $1{,}1 \times 10^{-20}\ \text{mol}\cdot\text{L}^{-1}$. → Utiliser une écriture scientifique homogène à deux chiffres significatifs sur les trois options (`1,1 × 10⁻²⁰`, `1,0 × 10⁻¹⁸`, `5,0 × 10⁻⁴ mol·L⁻¹`).
- `melange-pari`, `qr-glisse`, `sous-k-pari` — Sur la première image des bandes en mouvement réel de révélation (`03-melange-pari-revelation-bande.png`, `06-qr-glisse-revelation-bande.png`, `09-sous-k-pari-revelation-bande.png`), les étiquettes des barres passent brièvement de `1,0 mmol` à `1,00 mmol` avant de s’effacer, parce que `web/src/components/pilote/evolution-spontanee-scenes-a.js` l. 220 maintient `lectures` vrai jusqu’à `xc <= 0.001` tandis que dès `xc > 0`, `nAff(v)` quitte le cas exact à une décimale et formate à deux décimales. → Masquer les lectures dès que `xc > 0 && xc < 1` (ou ne basculer le formatage qu’à `xc >= 0.999`).
- `redox-sens` — L’ordre horizontal des barres (`Zn²⁺` produit en rouge à gauche, `Ni²⁺` réactif en gris à droite, `web/src/components/pilote/evolution-spontanee-scenes-a.js` l. 228 et 235 ; capture `19-redox-sens-avant.png`) inverse celui de l’équation juste au-dessus (`Zn + Ni²⁺ ⇄ Zn²⁺ + Ni`) et la convention tenue dans toute la partie acido-basique (réactifs à gauche, produits à droite) ; en outre, le sous-titre `mélange construit, avec le K du sujet 2011 R` laisse `K` en romain au lieu d’italique (`evolution-spontanee-moteur.js` l. 428). → Placer `Ni²⁺` (réactif) à gauche et `Zn²⁺` (produit) à droite, et composer `K` en italique dans le sous-titre.
- `exercice 3` — Le gabarit `es-sens` déclare `"les deux sens à la fois"` dans `erreurs` (`web/src/components/pilote/exercices/evolution-spontanee.js` l. 290), étiquette absente du reste du fichier et jamais déclenchée sur 60 tirages ; de plus, trois tirages sur quatre (`type` 0, 1 ou 2) tirent une réaction d’oxydoréduction à $K \ge 10^{18}$ avec $Q_{r,i} \le 10^8$, ce qui conduit à « le sens direct (1) » dans environ 85 % des tirages. → Retirer l’étiquette morte `"les deux sens à la fois"` et rééquilibrer la part des tirages acido-basiques pour exercer aussi le sens inverse (2) et l’équilibre.
- `exercice 4`, `exercice 6` — Les tableaux `erreurs` de `es-couples` (`exercices/evolution-spontanee.js` l. 349) et `es-echelle` (`l. 516`) contiennent des notes de documentation (`"prérequis réinvesti : ..."`) qui ne sont jamais attachées à une option ni à un piège (jamais déclenchées sur 60 tirages). → Déplacer ces notes hors de `erreurs` (commentaire ou champ dédié) pour que `erreurs` ne liste que des étiquettes effectivement produites.
- `exercice 5` — Le gabarit `es-ajout` déclare `"le seuil pris égal à 1"` dans `erreurs` (`exercices/evolution-spontanee.js` l. 412), mais cette étiquette est mathématiquement inatteignable : `sensQ` n’est appelé qu’en dilution acido-basique (`l. 431`, $K = 0{,}2512$) où les quantités tirées dans `[0.5, 1, 2, 4]` donnent toujours pour $Q_{r,i}$ une puissance de 2, et la seule valeur entre $K$ et $1$ ($Q_{r,i} = 0{,}5$) est rejetée par `ecart(0.5, 0.2512) = 0,299 < SEUIL_DECADE = 0,3` (0 déclenchement sur 60 tirages). → Retirer `"le seuil pris égal à 1"` de `erreurs` ou élargir les quantités tirables pour produire des mélanges avec $0{,}55 \le Q_{r,i} < 1$.

## À discuter

- `curseur` — Le libellé HTML du curseur (`<label><span>n</span>`, `web/src/components/pilote/evolution-spontanee-moteur.js` l. 690 ; captures `12-curseur-fin.png` et `390/12-curseur-fin.png`) affiche `n` en romain droit juste au-dessus de `$n(\mathrm{CH_3COO^-})$` en italique. → Mettre `<i>n</i>` dans le libellé du curseur.
- `egal-k` — Les deux leurres sont négatifs et plus courts (« plus aucune molécule ne réagit », « les molécules ne se rencontrent plus ») face à la bonne réponse positive et nuancée (« les deux sens continuent, à la même vitesse », `web/src/components/pilote/evolution-spontanee-moteur.js` l. 255-257 ; capture `08-egal-k-avant.png`). → Remplacer l’un des deux leurres négatifs par une formulation positive fausse (par exemple « seul le sens direct (1) continue », déjà utilisée dans `exercice 6`).
- `rappel` — `pilotes-fuites-ecran` signale trois `E1` justifiés comme données d’énoncé (`qri-calc` : `1,0`, `qr-ou-k` : `0,25`, `rappel` : `0,25`) et une info `E3` sur `rappel` (`16-rappel-avant.png`) parce que `1,0` (leurre) s’écrit `1` sur l’axe alors que `0,25` et `5,0` apparaissent exactement tels quels. → Écrire `1` (comme sur l’axe) ou formuler les trois options sans chiffre (« diminue jusqu’à $K$ », « diminue jusqu’à 1 », « augmente au-delà de $Q_{r,i}$ »).
- `exercice 1` — Dans le leurre `"solide écrit dans $Q_r$"` pour les réactions à coefficients $\neq 1$ (`3 Ag⁺ + Cr ⇄ 3 Ag + Cr³⁺` et `3 Cu²⁺ + 2 Al ⇄ 3 Cu + 2 Al³⁺`, `exercices/evolution-spontanee.js` l. 111 ; capture `evolution-spontanee-exos-1280.png`), les solides sont insérés sans exposants (`[Ag]_i` au lieu de `[Ag]_i^3`). → Élever aussi les solides à leur coefficient dans ce leurre pour tester uniquement l’erreur d’inclusion des solides.
- `exercice 6` — Le prédicat de tirage de `es-echelle` (`exercices/evolution-spontanee.js` l. 522) se termine par `|| true`, ce qui neutralise la pondération prévue pour placer $Q_{r,i}$ entre $1$ et $K$ ; en outre, à l’écart minimal autorisé (`0,5` décade), l’étiquette `Q_r,i` dans le SVG (`l. 528`) passe très près de la verticale pointillée de $K$ (26 unités SVG pour une étiquette d’environ 38 unités). → Supprimer le `|| true` mort et porter l’écart minimal visuel de la figure à `0,7` décade.

---

**Décompte** : 4 bloquants, 8 à corriger, 5 à discuter (17 constats au total).

**Non vérifié** :
- Thème sombre (`--theme sombre`) et mode voix.
- Contrôles automatiques incompatibles avec Windows natif (`scripts/verif-commit.sh`, `web/scripts/pilotes-parcours.mjs`, `web/scripts/pilotes-regles.mjs`, `web/scripts/typo-francaise.mjs`, `web/scripts/pilotes-fuites.mjs`, `web/scripts/pilotes-exercices.mjs`, `web/scripts/liens-fichiers.mjs`) ; les 7 gabarits d’exercices ont été contrôlés directement par exécution Node sur 60 tirages chacun et par rendu navigateur sur `/pilote/evolution-spontanee/exercices` à 1280×800 et 390×844.

## Suite donnée par la séance de finitions (14 décembre)

Avant d'être confié au correcteur (ADR 0052), chaque constat a été vérifié dans le code de `claude/vibrant-fermi-v1lxj5` (0e5a8af) : options et gabarits lus, captures à 1280 px de `critere`, `redox-sens` et `bac-ed`, bande de révélation de `melange-pari`. La correction est le commit 2e1cdc5 (branche `correction/es-neon`), reprise ici. La séance a relu le diff et regardé à 390 px `critere`, `deux-melanges`, `redox-sens` et `ajout` avant réponse.

**Bloquants**
- **q1** : confirmé et corrigé. Le leurre devient « elle oublie Zn et Ni solides dans Q_r,i », et aucune option ne contient de chiffre.
- **bac-2b** : confirmé et corrigé. 0,65 vient de `BAC17.cCu` ; l'affichage ne change pas.
- **critere** : confirmé et corrigé, en scindant l'étape en deux.
  - `deux-melanges` (nouvelle) met les deux mélanges en regard.
  - `critere` a sa propre figure (axe, K = 2,5 × 10⁴, sans curseur). Elle ne se vide plus, et les deux réactions ne se superposent plus.
- **exercice 7** : confirmé et corrigé. L'exercice reste borné aux trois sujets imprimés : la branche morte est retirée, et la correction dit pourquoi le sens est toujours direct (K ≥ 10¹⁸).

**À corriger**
- **bac-ed** : confirmé et corrigé. « (indicatif) » est retiré, et la raison de la ligne 1 tient à l'écran. La passivité de l'étape est écartée : selon B6, le premier sujet est l'exemple commenté.
- **ajout** : confirmé et corrigé. Les trois options ont la même structure et 49 caractères chacune.
- **ni-final** : confirmé et corrigé. L'écriture scientifique est homogène, à deux chiffres significatifs.
  - Le texte donnait [Zn²⁺]_éq = 1,1 × 10⁻², dont la mantisse était celle de la bonne réponse (fuite F7).
  - Il écrit désormais la somme (1,0 × 10⁻² + 1,0 × 10⁻³), que l'élève calcule.
- **melange-pari, qr-glisse, sous-k-pari** : confirmé et corrigé. Les lectures disparaissent dès le début de la transition, et aucune « 1,00 mmol » n'apparaît en route.
- **redox-sens** : confirmé et corrigé. Ni²⁺ (réactif) est à gauche, Zn²⁺ (produit) à droite, et *K* est en italique.
- **exercice 3** : confirmé et corrigé.
  - L'étiquette morte est retirée.
  - Les couples acide-base forment désormais 70 % des tirages. Sur 3 000 tirages : 54 % de sens direct, 28 % de sens inverse et 18 % d'équilibre.
- **exercices 4 et 6 (notes dans `erreurs`)** : confirmé et corrigé. Les notes sont passées en commentaire.
- **exercice 5 (« le seuil pris égal à 1 » inatteignable)** : écarté. `SEUIL_DECADE` vaut 0,29, pas 0,30. Q_r,i = 0,5 face à K = 0,2512 donne un écart de 0,299 décade, qui passe : l'étiquette est émise. Le premier tri de la séance, qui avait repris le calcul du rapport, se trompait aussi.

Vérification sur 3 000 tirages par exercice : aucune étiquette déclarée n'est absente des tirages, et aucune étiquette tirée n'est absente des déclarations.

**À discuter**
- **curseur** : confirmé et corrigé (*n* en italique).
- **egal-k** : confirmé et corrigé. Un leurre devient « seul le sens direct (1) se poursuit ».
- **rappel** : confirmé et corrigé (« jusqu'à la graduation 1 », comme sur l'axe).
- **exercice 1** : confirmé et corrigé. Les solides du leurre portent leur coefficient.
- **exercice 6** : confirmé et corrigé. `|| true` est retiré, et l'écart minimal sur la figure est de 0,7 décade.

**Contrôles du correcteur sur 2e1cdc5**
- next build ; pilotes-parcours 32/32 à 1280 et à 390 ; pilotes-fuites 0.
- pilotes-regles vert, avec une cible non atteinte : la passivité de `bac-ed`, écartée plus haut.
- pilotes-exercices sans défaut ; captures d'exercices 0 défaut.
- Jetons, contrastes, tsc, catalogue `--strict` et typographie verts.

**Non vérifié**
- Les captures à 390 px de `q1`, `rappel`, `ni-final`, `bac-2b` et `curseur`.
- La bande de révélation de `redox-sens`.
- Les exercices 2, 4 et 5 à l'écran.
- Le thème sombre.
- Le plan `docs/refonte/specs/evolution-spontanee.md`, pas encore mis à jour pour l'étape `deux-melanges`.
