# L'air, le climat et l'énergie nucléaire : plan v3 (`climat`, SVT, filière Sciences Physiques)

> **Statut : version révisée relue en entier et corrigée le 24 décembre 2026 (§15), avant d'écrire `/pilote/climat`.** Leçon 3 sur 3 du domaine 3 (25 % de l'épreuve), après
> [`dechets`](ordures-menageres.md) (son §0 donne le découpage et sa raison) et [`eaux`](eaux-polluees.md). Les textes d'écran sont des propositions à polir ; les réponses et la
> position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée ; [S] source secondaire ou lue par extraits ; [À VÉRIFIER] non sourcé. « Déduit » : vient de
> nous, aucun corrigé ne l'imprime. « Donnée du sujet » : le bac la donne, nous ne la garantissons pas ailleurs.
>
> **Source unique des sujets :** `docs/sujets/svt/matieres-organiques-pc.md` (second lecteur passé sur les sujets cités ici), et
> `docs/sujets/svt/epreuve-2024-normale-filiere-pc.md`, `epreuve-2021-rattrapage-filiere-pc.md` (déjà relus).

**39 étapes**, le rappel en 17ᵉ (44 %). C'est la plus longue des trois. Décision du 24 décembre : une seule leçon, avec un vrai point d'arrêt avant la partie 5 (`halte`, 26ᵉ étape : un rappel court, puis « tu peux t'arrêter ici » ; le lecteur retrouve cette étape au retour).

**Pourquoi cette leçon.** 5 exercices sur 16, dont celui de 2026 normale, et l'effet de serre dans six premières parties. Ces exercices ne se ressemblent pas par le thème, mais par le geste :
**plusieurs figures à relier**. L'élève calcule, formule un problème, propose une hypothèse, la vérifie, donne une opinion appuyée sur des données.

## 1. Ce que demande le cadre

`docs/referentiel/svt-pc.yaml`, cadre p. 12 et 13 : sous-domaine 3.2 côté air et énergie ; sous-domaine 3.3, « Les matières radioactives et l'énergie nucléaire. », en entier.

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| 3.2.1 « Proposer un problème relatif à la pollution et formuler des hypothèses; » | `probleme`, `hypothese` | G3 |
| 3.2.2 « Exploiter des données relatives aux agents polluants et à la pollution des milieux naturels ; » | `decrire`, `calculer`, `cycle`, `electricite` | G1, G2 |
| 3.2.3 « Appliquer le raisonnement scientifique pour résoudre un problème lié à la pollution des milieux naturels ; » | `relier`, `riziere`, `boucle`, `verifier`, `amplifie`, `electricite` | G2, G3 |
| 3.2.4 « Montrer les répercussions négatives des polluants sur la santé, l'environnement et l'économie ; » | `chlore`, `deux-ozones`, `pluies` | G4 |
| 3.2.5 « Exprimer son opinion sur l'utilisation de certains polluants ; » | `opinion` | G6 |
| 3.2.6 « Proposer des mesures visant à réduire les effets négatifs des polluants sur la santé, l'environnement et l'économie. » | `solutions`, `methanotrophes`, `captage`, `mesures` | G2, G4 |
| 3.3.1 « Formuler un problème lié à l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `dechets` | G5 |
| 3.3.2 « Exploiter des données relatives à l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `demi-vie`, `bac-nucleaire` | G5 |
| 3.3.3 « Appliquer le raisonnement scientifique pour résoudre un problème relatif à l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `irradie`, `iode` | G5 |
| 3.3.4 « Poser la problématique de la gestion des déchets nucléaires ; » | `dechets` | G5 |
| 3.3.5 « Montrer les avantages et les dangers de l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `balance`, `bac-nucleaire` | G5, G6 |
| 3.3.6 « Exprimer son opinion sur l'utilisation de l'énergie nucléaire ; » | `seul-opinion` | G6 |
| 3.3.7 « Proposer des mesures visant à réduire les effets négatifs de l'énergie nucléaire sur la santé, l'environnement et l'économie. » | `proteger` | G5 |

**Connaissances (texte exact).** 3.2, p. 12 : « Les polluants et les milieux pollués; » (parties 2 à 4), « L'impact des polluants sur l'environnement, la santé et l'économie ; » (`pluies`, `deux-ozones`), « Les alternatives. » (`captage`, `sources`, `mesures`).
3.3, p. 13 : « Les éléments radioactifs ; » (`irradie`, `demi-vie`), « Les avantages ; » (`balance`), « Les dangers de la pollution nucléaire ; » (`iode`, `bac-nucleaire`), « La problématique des déchets nucléaires ; » (`dechets`), « Les alternatives écologiques. » (`sources`, `seul-opinion`).

**L'élève sait déjà.** Aérobie et anaérobie, méthane des microbes (leçon `dechets`) ; écrire une chaîne (`eaux`). La demi-vie vient de la leçon de physique `radioactivite`, la même année : ici on s'en sert, on ne la reconstruit pas. Un lien y renvoie.

**Limites, et leur raison.** Le mécanisme de la fission et l'énergie de liaison : en physique (`energie-nucleaire`). Les items de SVT s'arrêtent à « la désintégration libère une énergie exploitable » (2016 R, IV-1) : `irradie` et G7. Les questions 1-b et 2 de 2017 R, la question 2 de 2024 N et les questions 1 et 2-a de 2020 R : en exercice. Le rôle de la pression dans la formation de l'ozone (2020 R, question 1) : le sujet donne tout ; en exercice.
Le pouvoir de réchauffement chiffré de chaque gaz : en fiche, aucun sujet ne le demande.

## 2. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** Sans certains gaz, la Terre serait gelée.
2. **Un tube et une source de chaleur.** Quelques gaz arrêtent la chaleur, les autres non.
3. **L'effet de serre.** Le sol émet des infrarouges ; ces gaz en absorbent. Naturel, utile ; plus de gaz, plus de chaleur.
4. **Relier des figures.** Une rizière, trois figures, une chaîne, un calcul.
5. **Chercher.** Un problème, une hypothèse, une vérification. Deux boucles : l'océan, le pergélisol.
6. **L'ozone et les pluies acides.** Une autre histoire, avec d'autres gaz.
7. **L'énergie et l'atome.** Les fossiles et le CO₂. Puis l'atome : ce qu'il apporte, ce qu'il risque, combien de temps ça dure.
8. **La copie.** Une opinion se justifie par des données.

## 3. Nom, titres, parties

| Élément | Texte |
|---|---|
| Nom de code, place | `climat` ; après `eaux` ; même `unite` ; `filieres: ["pc"]` |
| Titre à l'écran | « Une Terre à −18 °C » (la valeur est dans le titre : l'étape 1 ne la demande donc pas) |
| Titre au catalogue | « L'air, le climat et l'énergie nucléaire » |
| `pourquoi` | « **Une Terre gelée.** Tu cherches d'où vient notre douceur. » · « **Une expérience de 1859.** Tu paries avec Tyndall. » · « **Une atmosphère à régler.** Tu cherches la nôtre. » · « **La rigueur du bac.** Des questions réelles, avec le barème des corrigés. » |

`BEATS` : 0 « Une Terre à −18 °C » (1) · 1 « Ce qui retient la chaleur » (2 à 5) · 2 « Relier des figures » (6 à 12) · 3 « Problème, hypothèse, vérification » (13 à 20) · 4 « L'ozone et la pluie » (21 à 26) · 5 « L'énergie et l'atome » (27 à 34) · 6 « Au bac : à toi » (35 à 38) · 7 « Bilan » (39).

## 4. La figure-clé : une atmosphère à régler

**Pas un type de scène nouveau.** Copies adaptées, dans les fichiers de la leçon.

| Scène | Copiée de | Sert à |
|---|---|---|
| `serre` | `barrage` (`muscle`, figure à flux et paramètres continus), avec un curseur comme `sarcomere` | `gelee`, `rayons`, `ordre`, `regler`, `rappel` |
| `tubes` | `ballons` (`respiration-fermentation-scenes-a.js`) : trois récipients, une source, un détecteur | `tyndall` |
| `barres` | `poly`, mode bâtons (`biometrie-scenes-a.js`) | `relier`, `solutions`, `electricite` |
| `courbe` | `courbe` (`respiration-fermentation-scenes-a.js`) | `decrire`, `methanotrophes`, `probleme`, `captage`, `hypothese`, `verifier`, `amplifie` |
| `chaine` | `schema`, jeu `synthese`, et `ctl: lignes` | `riziere`, `ocean`, `boucle`, `cycle`, `chlore`, `ozone-ou-serre`, `deux-ozones`, `pluies`, `sources`, `irradie`, `iode`, `proteger` |
| `decroit` | `loi` (leçon `radioactivite`) | `demi-vie`, `dechets` |
| `table` | `table` (`biometrie-scenes-b.js`) | `calculer`, `bac-nucleaire`, `opinion`, `seul-opinion` |
| `bac`, `end` | `respiration-fermentation-scenes-c.js` | textes du bac (`bac-copie`, `mesures`), cartes à relier ou à ranger (`halte`, `balance`), bilan |

Les diagrammes circulaires de 2017 R et 2022 N se redessinent en bâtons ou en tableau : aucune scène circulaire n'existe, et on n'en demande pas.

`serre`, paramètre `a` (0 à 1) : la part des infrarouges du sol que l'atmosphère absorbe. **Modèle à une couche** : T = [S(1 − A) / (4σ(1 − a/2))]^(1/4), S = 1361 W/m², A = 0,294 (albédo voisin de 0,3, arrêté par nous pour retrouver −18 °C ; avec 0,30, le modèle donne −18,6 °C et l'écran contredirait le titre).

| a | Température moyenne au sol |
|---|---|
| 0 | −18,0 °C |
| 0,50 | 1,0 °C |
| 0,77 | 14,9 °C |
| 0,85 | 19,8 °C |
| 1 | 30,2 °C |

Le sous-titre dit « modèle simplifié ». Il sert à montrer le **sens** d'une variation ; ne jamais y lire une prévision du climat.

**Règles de la figure.** Deux sortes de flèches, deux formes : lumière du Soleil (pleine), infrarouge du sol (ondulée). Un seul rouge : les infrarouges absorbés. Avant `rayons`, aucune flèche n'est nommée, l'`aria-label` non plus.

**Outils** (`climat-outils.js`) : `temperature(a)`, `methane(hectares)` (× 0,6), `ecart(emis, absorbe)`, `reste(t, T)`. Toute réponse en sort.

## 5. Les 39 étapes

P = pari (`BET`, `vrai: true` sur l'option établie). Q = question (`VF`, second essai après l'indice). M = manipulation. ✓ la bonne ; K1 à K11 : la conception du leurre (§6). La dernière phrase du texte est la phrase `fort`. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Une Terre à −18 °C

**1. `gelee`, P**
- Scène : deux Terres, l'une à −18 °C, l'autre à 15 °C ; rien n'explique l'écart.
- Texte : « Avec la seule lumière du Soleil, un calcul donne à la Terre −18 °C en moyenne. » « On mesure environ 15 °C. » « D'où viennent ces 33 degrés ? »
- « De la pollution des usines et des voitures » (K3) : « Elle en ajoute un peu, depuis deux siècles. Mais il faisait déjà doux bien avant les usines. »
- « De gaz naturellement présents dans l'air » (`vrai`) : « Oui : sans atmosphère, presque toute l'eau de la planète serait gelée. Cherchons lesquels. »
- « De la chaleur qui monte du centre de la Terre » : « Elle existe, mais elle est très faible en surface à côté de celle du Soleil. »

### Partie 1. Ce qui retient la chaleur

**2. `tyndall`, P** · tag « Londres, vers 1860 »
- Scène : `tubes` : un tube entre une plaque chaude et un détecteur ; quatre étiquettes de gaz, sans mesure.
- Texte : « John Tyndall remplit un tube de gaz, devant une plaque chaude. » « Au bout, un détecteur mesure la chaleur qui traverse. » « Quel gaz en arrête une partie ? »
- « Le diazote et le dioxygène, presque tout l'air » : « C'est ce qui est le plus abondant. Pourtant, ils laissent passer presque toute cette chaleur. »
- « Le CO₂ et la vapeur d'eau, peu abondants dans l'air » (`vrai`) : « Oui, et c'est la surprise de Tyndall : très peu de gaz suffit. »
- « Aucun de ces gaz, puisqu'un gaz est transparent » : « Transparent pour tes yeux, oui. La plaque chaude émet un rayonnement que tu ne vois pas. »

**3. `rayons`, Q** · sujet « le rayonnement absorbé »
- Scène : `serre`, sans flèche : une flèche ondulée arrêtée par l'air donnait la réponse. Les deux flèches et leurs noms viennent avec elle.
- Texte : « Le Soleil envoie sa lumière. Le sol, chauffé, émet lui aussi. » « Des gaz comme le CO₂ en absorbent une partie. » « Ils agissent surtout sur quel rayonnement ? »
- ✓ « Les infrarouges émis par le sol » : « Oui : comme la plaque chaude de Tyndall. On les appelle [[gaz-serre|gaz à effet de serre]]. »
- ✗ « Les ultraviolets venus du Soleil » (K1) : « Eux, c'est l'ozone de haute altitude qui les arrête. C'est une autre histoire. » Indice : « Dans l'expérience, qui émettait : un Soleil, ou une plaque chaude ? »
- ✗ « La lumière visible venue du Soleil » (K1) : « Elle traverse l'air : tu vois le jour. Pense à ce qui repart. » Indice : « Que fait un sol chaud, même la nuit ? »
- Après : l'item 2024 R, III-1, mot pour mot : « L'effet de serre s'explique par l'absorption d'une partie des rayonnements ultraviolets par le CO₂ atmosphérique. » Réponse : *faux*.

**4. `ordre`, M (`ctl: lignes`)** · sujet « l'effet de serre dans l'ordre »
- Scène : quatre cartes mêlées.
- Texte : « Range l'histoire, du Soleil au climat. »
- Ordre : « la lumière du Soleil atteint le sol » → « le sol absorbe cette lumière et se réchauffe » → « le sol émet des infrarouges » → « des gaz absorbent les infrarouges et en renvoient vers le sol ». Intrus : « des gaz réfléchissent la lumière du Soleil vers le sol » (K1), retour « La lumière est déjà passée. Que renvoie un sol chaud ? »
- Après : l'item 2020 N, II-3, avec ses **cinq** évènements mot pour mot, et sa réponse officielle c, « 3 → 1 → 2 → 4 → 5 ». « Le sujet y écrit « rayonnement solaire » pour les gaz. Au bac, écris *infrarouge*, comme le sujet 2026. »

**5. `regler`, M (`ctl` : curseur `a` ; `need` : température entre 14 et 16 °C)** · sujet « régler l'atmosphère »
- Scène : `serre`, départ à a = 0, −18 °C.
- Texte : « Voici une atmosphère sans gaz à effet de serre. » « Ajoutes-en avec le curseur. » « Trouve notre Terre : 15 °C en moyenne. »
- `needLabel` : « Amène la température à 15 °C ». Après 15, une question avant de rendre le curseur : « On ajoute encore un peu de ces gaz : monte, baisse, ou ne bouge pas ? » Puis : « Elle monte. L'effet de serre est naturel ; notre pollution l'augmente. Quand le bac demande le gaz de la pollution, il attend ce gaz ajouté. »

### Partie 2. Relier des figures

**6. `riziere`, Q** · 0,5 pt · sujet « le méthane des rizières » · tag « Sciences Physiques, 2022 normale »
- Scène : une rizière en coupe : l'eau, le sol, des racines.
- Texte : « Le riz pousse dans un sol couvert d'eau. » « La question 3 demande d'expliquer la formation du méthane. » « Quelle chaîne écris-tu ? »
- ✓ « sol sous l'eau → pas de dioxygène → fermentation → méthane » : « Oui : sans air, des microbes fermentent la matière organique du sol, comme dans un marais. »
- ✗ « sol sous l'eau → plus de dioxygène → respiration → méthane » : « L'eau empêche l'air d'entrer, et la respiration donne du CO₂. » Indice : « Une boue sous l'eau reçoit-elle de l'air ? »
- ✗ « plants de riz → photosynthèse → fermentation → méthane » : « La plante ne fabrique pas de méthane. Cherche qui vit dans le sol. » Indice : « Quels microbes le sujet cite-t-il ? »
- Après : la chaîne du corrigé, mot pour mot.

**7. `decrire`, M (`ctl: lignes`, assembler)** · question 1, 0,5 pt · sujet « décrire une courbe » · tag « Sciences Physiques, 2022 normale »
- Scène : la figure a, le CH₄ de l'air de 1600 à 2000.
- Texte : la question 1, mot pour mot. « Une phrase par phase : les dates, le sens, les valeurs. » « Construis les deux phrases. »
- Blocs : « Entre 1600 et 1800, » · « le CH₄ reste stable, à 650 UA. » · « Entre 1800 et 2000, » · « le CH₄ augmente de 650 à 1600 UA. »
- Intrus : « le CH₄ augmente beaucoup, à cause du riz. », retour « *Décrire*, c'est dire ce que montre la courbe. La cause vient à la question suivante. »
- Après : les deux lignes du corrigé (0,25 chacune).

**8. `relier`, M (`ctl: lignes`)** · question 2, 1,25 pt · sujet « mettre en relation »
- Scène : les trois figures, réduites ; rien n'est surligné.
- Texte : la question 2, mot pour mot. « Donnée 1 : les rizières remplacent les marécages. » « Quel gaz relie les trois figures ? Construis la relation. »
- Cartes : « les surfaces de rizières augmentent » · « les rizières donnent 31 % du méthane émis » · « le méthane compte pour 18 % du réchauffement » · « le méthane de l'air augmente après 1800 » · « la riziculture accentue le réchauffement ».
- Contrôle : la première carte et la dernière sont fixes ; les trois autres, dans **n'importe quel ordre** (le corrigé donne b, c, a, sans l'exiger). Le retour nomme la figure lue par la carte ; pas de second geste, l'étape est déjà longue.
- Intrus : « le CO₂ compte pour 49 % du réchauffement », retour « C'est vrai, mais la question parle de riz. Quel gaz en sort ? »
- Après : « Chaque idée vaut 0,25 », et la dernière ligne du corrigé, mot pour mot.

**9. `calculer`, Q numérique** · 0,25 pt · sujet « calculer une émission »
- Scène : le document 2, figure b.
- Texte : « Un hectare de rizière libère en moyenne 0,6 tonne de méthane par an. » « En 1986, le sujet compte 2 000 000 ha. » « Combien de tonnes par an ? »
- Attendu 1 200 000 (tolérance 2 %). Reconnus : 3 333 333 « Tu as divisé. Chaque hectare ajoute 0,6 tonne : on multiplie. » ; 120 000 « C'est le résultat de 1950, avec 200 000 ha. »
- Après : « En 1950 : 120 000 t. Dix fois moins de surface, dix fois moins de méthane. Ces surfaces sont celles du sujet. »

**10. `solutions`, Q** · 0,25 pt · sujet « proposer une solution à partir d'un document »
- Scène : `barres` : sol submergé 700, sol drainé puis irrigué 100 (μmol/m²), dites « valeurs du corrigé » (nos lectures : environ 680 et 130).
- Texte : « On vide la rizière de son eau, puis on l'irrigue à nouveau. » « Les émissions tombent de 700 à 100. » « Pourquoi ? »
- ✓ « L'air entre dans le sol, et la fermentation ralentit » : « Oui : tu as coupé la première flèche de la chaîne. C'est une des deux solutions du corrigé. »
- ✗ « L'eau évacuée emporte le méthane avec elle » : « Un peu, peut-être. Mais le sol en refabriquerait aussitôt s'il restait sans air. » Indice : « De quoi les microbes du méthane ont-ils besoin ? »
- ✗ « Le riz pousse moins, donc il émet moins de gaz » : « Le riz n'émet pas ce méthane, et le document ne parle pas de récolte. » Indice : « Qui fabrique le méthane ? »

**11. `methanotrophes`, Q** · 0,75 pt · sujet « des bactéries qui consomment le méthane »
- Scène : `courbe` : deux sols pendant deux jours, l'un avec, l'autre sans ces bactéries. Le sujet écrit leurs noms ; la leçon les cache et le dit. Valeurs du corrigé (nos lectures : 200 puis environ 280 ; 200 puis environ 1480).
- Texte : « D'autres bactéries consomment le méthane et rejettent du CO₂. Il leur faut du dioxygène. » « Courbe 1 : 200, stable. Courbe 2 : de 200 à 1600 en deux jours. » « Que conclus-tu ? »
- ✓ « Courbe 1 : elles sont là ; en apporter réduirait les émissions » : « Oui : c'est la seconde solution du corrigé. Ce sont les [[methanotrophe|méthanotrophes]]. »
- ✗ « Courbe 2 : elles sont là ; leur travail libère plus de gaz » : « Elles rejettent du CO₂, mais on mesure ici le méthane. » Indice : « Que mesure l'axe vertical ? »
- ✗ « Courbe 1 : elles sont là, mais elles ne changent rien » : « Compare : sans elles, on arrive à 1600. » Indice : « Quel est l'écart entre les deux courbes au deuxième jour ? »

**12. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · l'exercice entier, 5 pts
- Scène : la copie à gauche, la raison et les points à droite.
- Texte : « L'exercice entier, comme sur une copie. » « Avant chaque ligne, dis-toi quelle figure elle lit. »
- Lignes, mot pour mot du corrigé, avec les points : question 1 (0,5) ; 2 (1,25) ; 3 (0,5) ; 4 (0,25 + 0,25 + 1) ; 5 (3 comparaisons à 0,25, 2 solutions à 0,25).
- L'explication « après 1950 » (1 pt) est une ligne de la copie, avec sa raison : « chaque hectare libère autant ; il y en a dix fois plus ». (Le lecteur ne joint pas une question à un exemple commenté.)

### Partie 3. Problème, hypothèse, vérification

**13. `probleme`, M (`ctl: lignes`, assembler)** · 0,25 pt · sujet « formuler un problème » · tag « Sciences Physiques, 2024 normale »
- Scène : `courbe` : CO₂ émis 25 puis 45 Gt/an, absorbé par l'océan 15 puis 20.
- Texte : « Écart en 1995 : 25 − 15 = 10 Gt/an. En 2015 : 45 − 20 = 25. » « La question 1 demande de formuler un problème scientifique. » « Assemble-le. »
- Blocs : « Comment expliquer que » · « l'écart entre le CO₂ émis et le CO₂ absorbé » · « augmente entre 1995 et 2015 ? »
- Intrus : « Faut-il que », retour « Une opinion. Les courbes n'y répondent pas. » ; « à cause des usines ? » (K11), retour « C'est déjà une réponse. Le problème la cherche. »
- Après : la formulation du corrigé, mot pour mot. « Toute formulation logique est acceptée. »

**14. `ocean`, P**
- Scène : deux verres d'eau, à 0 °C et à 30 °C, sous la même cloche de CO₂.
- Texte : « Le CO₂ de l'air se dissout dans l'eau. » « Deux verres : l'un à 0 °C, l'autre à 30 °C. » « Lequel en dissout le plus ? »
- « L'eau à 30 °C, comme pour le sucre » (K9) : « Le sucre, oui. Un gaz fait l'inverse : une boisson gazeuse tiède perd ses bulles. »
- « L'eau à 0 °C » (`vrai`) : « Oui : 1,2 mol/L contre 0,2 dans le document. Un gaz se dissout mieux dans l'eau froide. »
- « Autant dans les deux : c'est la même eau » : « La même eau, mais pas la même température : le document passe de 1,2 à 0,2 mol/L. »

**15. `boucle`, M (`ctl: lignes`)** · 1 pt · sujet « une boucle qui s'aggrave »
- Scène : `chaine` en cercle ; la première carte est posée : « le climat se réchauffe ». À côté : +0,2 °C puis +0,8 °C dans l'océan.
- Texte : « L'océan absorbe 15, puis 20 Gt. Mais sa *part* baisse : 60 % du CO₂ émis, puis 44 %. » « Construis la suite, qui revient au départ. »
- Ordre : « l'océan se réchauffe » → « l'océan dissout une part plus faible du CO₂ » → « plus de CO₂ reste dans l'air » → retour.
- Intrus : « l'océan chaud dissout mieux le CO₂ » (K9), retour « Souviens-toi des deux verres. »
- Après : l'exploitation (0,5) et l'explication (0,5) du corrigé, mot pour mot : une chaîne en ligne, jusqu'aux sédiments. « La fermeture en boucle est de nous. »

**16. `captage`, Q** · 0,5 pt · sujet « justifier une technique » · tag « Sciences Physiques, 2024 normale »
- Scène : `courbe` : trois scénarios pour 2100, +1,5, +2,5 et +4,5 °C, valeurs du corrigé.
- Texte : « Le [[captage|captage]] prend le CO₂ à la sortie des usines et le stocke dans des sédiments profonds. » « Sans mesures, le scénario 3 donne +4,5 °C. » « Comment justifies-tu cette technique ? »
- ✓ « Moins de CO₂ dans l'air → climat moins chaud → on évite les 4,5 °C » : « Oui : la chaîne du corrigé, avec la valeur du document au bout. »
- ✗ « Plus de CO₂ dans le sol → le sol se refroidit → on évite les 4,5 °C » : « Le CO₂ stocké ne refroidit rien. Il manque seulement dans l'air. » Indice : « Où le CO₂ agit-il sur la température ? »
- ✗ « Moins de CO₂ dans l'air → océan plus chaud → on évite les 4,5 °C » : « Moins de CO₂, c'est moins de chaleur retenue, donc un océan moins chaud. » Indice : « Reprends la boucle de l'étape d'avant. »
- Après : les trois calculs du corrigé (0,75).

**17. `rappel`, Q** · sujet « des gaz qui réchauffent »
- Scène : un marais, le sol, le ciel ; aucune flèche.
- Texte : « Pause. Sans regarder en arrière. » « Une région se couvre de marais. Du méthane monte dans l'air. » « Comment ce méthane réchauffe-t-il le sol ? »
- ✓ « Il absorbe des infrarouges émis par le sol » : « Oui, et il en renvoie une partie vers le bas. »
- ✗ « Il laisse entrer davantage d'ultraviolets » (K1) : « Le méthane n'ouvre rien vers le ciel. Il retient ce qui repart du sol. » Indice : « Quel rayonnement un sol chaud émet-il ? »
- ✗ « Il renvoie vers le sol la lumière du Soleil » (K1) : « Cette lumière traverse le méthane, à l'aller comme au retour. » Indice : « Que mesurait Tyndall au bout de son tube ? »

**18. `hypothese`, écrire, puis Q** · 0,75 pt sur 1,5 · sujet « proposer une hypothèse » · tag « Sciences Physiques, 2026 normale »
- Scène : le document 1 (température selon la profondeur, hiver et été) et le document 2 en schéma (surface dégelée en 2004 et en 2016). À côté, la description du corrigé, mot pour mot (0,75).
- Texte : la question 1, mot pour mot. « Le [[pergelisol|pergélisol]] est un sol gelé toute l'année. À Yamal, une partie a dégelé, et elle s'étend. » « Écris ton hypothèse, puis cherche la phrase qui en est une. »
- ✓ « Le réchauffement du climat ferait dégeler ce sol » : « Oui : une cause possible, qu'on pourra vérifier. Le corrigé accepte toute hypothèse logique. »
- ✗ « L'étendue dégelée augmente de 2004 à 2016 » (K11) : « C'est la description. Une hypothèse propose une cause. » Indice : « Cette phrase explique-t-elle, ou décrit-elle ? »
- ✗ « On devrait protéger ce sol gelé du réchauffement » : « C'est une opinion. Elle ne dit pas pourquoi le sol dégèle. » Indice : « Laquelle répond à la question *pourquoi* ? »
- Après, à cocher sur sa feuille : « elle propose une cause » ; « elle parle de l'étendue dégelée » ; « des mesures pourraient la vérifier ».

**19. `verifier`, M (`ctl: lignes`)** · 1,25 pt sur 1,75 · sujet « relier, puis vérifier »
- Scène : les documents 3 et 4 ; la remarque du sujet sur les deux bactéries ; l'hypothèse de l'étape d'avant, épinglée en haut.
- Texte : la question 2, mot pour mot. « La variation de température en Arctique passe de 0 à 3 °C entre 1980 et 2020. » « Construis la relation, puis conclus sur ton hypothèse. »
- Ordre : « l'Arctique se réchauffe » → « le pergélisol dégèle » → « sans dioxygène, les méthanogènes transforment sa matière organique en CH₄ » → « avec du dioxygène, les méthanotrophes transforment du CH₄ en CO₂ » → « l'hypothèse est vérifiée ».
- Intrus : « le pergélisol dégèle, donc l'Arctique se réchauffe », retour « Tu as retourné ton hypothèse. Quelle était la cause ? »
- Après : le corrigé, mot pour mot, avec son exploitation du document 3 (0,5) : de 1,5 à 0 °C, puis de 0 à 3 °C.

**20. `amplifie`, M (`ctl: lignes`)** · 1,75 pt · sujet « une amplification »
- Scène : le document 5 (2020 à 2100) : pergélisol 10 → 1,5 millions de km² ; CO₂ 0,8 → 7 Gt/an ; CH₄ 0,01 → 0,03 Gt/an. Un cercle, première carte posée : « le climat se réchauffe ».
- Texte : la question 3, mot pour mot. « Le sol gelé contient des restes de plantes. » « Construis la boucle, comme pour l'océan. »
- Ordre : « le pergélisol dégèle » → « la matière organique du sol devient accessible aux microbes » → « les microbes libèrent CO₂ et CH₄ » → « ces gaz retiennent plus de chaleur » → retour.
- Intrus : « le sol dégelé absorbe le CO₂ de l'air », retour « Alors le réchauffement ralentirait. Le document montre des émissions qui montent. »
- Après : les trois lectures du document 5 (0,25 chacune), puis la chaîne du corrigé, mot pour mot (1).

### Partie 4. L'ozone et la pluie

**21. `cycle`, Q** · 0,5 pt · sujet « le danger du chlore » · tag « Sciences Physiques, 2020 rattrapage »
- Scène : les deux réactions du document 3 : Cl + O₃ → ClO + O₂ ; ClO + O → Cl + O₂.
- Texte : « En haute altitude, une [[trou-ozone|couche d'ozone]] filtre les ultraviolets. Les [[cfc|CFC]] y libèrent du chlore. » « Montrez la dangerosité du chlore sur l'ozone stratosphérique. » (citation) « Que montrent ces deux réactions ? »
- ✓ « Le chlore détruit l'ozone, puis il est libéré » : « Oui : il est prêt pour un nouveau cycle. Les deux idées valent 0,25 chacune. »
- ✗ « Le chlore détruit l'ozone, puis il est consommé » : « Regarde la fin de la seconde réaction : Cl est de retour. » Indice : « Où retrouves-tu Cl ? »
- ✗ « Le chlore produit du dioxygène, donc il est utile » : « Il en produit, en détruisant l'ozone qui nous protège. » Indice : « Que devient O₃ ? »

**22. `chlore`, P**
- Scène : les deux réactions, puis un seul atome de chlore au milieu de la couche d'ozone.
- Texte : « Un seul atome de chlore entre dans la couche d'ozone. » « Il peut y rester longtemps. » « Combien de molécules d'ozone détruit-il ? »
- « Une seule : une réaction, une molécule » : « Oui pour la première réaction. Mais la seconde le rend libre : il recommence. »
- « Deux : une par réaction » : « La seconde réaction n'use pas d'ozone. Elle libère le chlore, qui recommence. »
- « Des milliers, l'une après l'autre » (`vrai`) : « Oui : libéré à chaque tour, il recommence. »
- Après : « Jusqu'à 100 000, selon l'agence américaine de l'environnement. »

**23. `ozone-ou-serre`, Q** · sujet « deux phénomènes à ne pas confondre »
- Scène : la phrase du journal, seule. Les deux vignettes (sol et infrarouges ; haute atmosphère et ultraviolets) viennent après la réponse.
- Texte : « Un journal écrit : *le trou d'ozone laisse entrer la chaleur, donc la Terre se réchauffe*. » « Que réponds-tu ? »
- ✓ « Le trou laisse passer des ultraviolets ; la chaleur est retenue par d'autres gaz » : « Oui : deux gaz, deux rayonnements, deux problèmes. »
- ✗ « Le trou laisse passer la chaleur du Soleil ; elle réchauffe toute la planète » (K2) : « Le trou laisse passer un peu plus d'ultraviolets, pas beaucoup plus de chaleur. » Indice : « Que filtre l'ozone de haute altitude ? »
- ✗ « Le trou est percé par la chaleur du sol ; elle détruit l'ozone en montant » (K2) : « Le trou vient de produits chlorés. Tu viens de voir leur chlore à l'œuvre. » Indice : « Un gaz peut-il être détruit par un autre ? »
- Ensuite, sur une feuille : « Définis *trou d'ozone*, puis *effet de serre*. » Comparaison avec les corrigés 2021 R et 2016 R, mot pour mot.

**24. `deux-ozones`, Q** · sujet « deux ozones »
- Scène : une coupe de l'air, du sol à 35 km ; aucun jugement.
- Texte : « L'été, en ville, on respire aussi de l'ozone. » « Il se forme près du sol, avec les gaz des voitures et la lumière. » « Que fait cet ozone-là ? » (une question en oui ou non se devinait)
- ✓ « Il irrite les poumons et retient de la chaleur » : « Oui : le même gaz protège là-haut et pollue ici. L'item 2025 R, IV-1, « L'ozone troposphérique est un gaz à effet de serre résultant de la pollution de l'air. », est *vrai*. »
- ✗ « Il monte peu à peu et répare le trou d'ozone » (K10) : « Il réagit et disparaît bien avant d'y arriver. » Indice : « À quelle altitude est la couche d'ozone ? »
- ✗ « Il arrête les ultraviolets et protège la ville » (K10) : « Le filtre est là-haut. Près du sol, on respire surtout un polluant. » Indice : « Où se trouve cet ozone par rapport à ton nez ? »

**25. `pluies`, Q** · sujet « les pluies acides »
- Scène : une centrale, un nuage, une forêt, un lac de pêche.
- Texte : « Une centrale brûle du charbon. » « Plus loin, sous le vent, la pluie est très acide : la forêt et la pêche en souffrent. » « Quels gaz en sont la cause ? »
- ✓ « Les oxydes de soufre et d'azote des fumées » : « Oui : dans l'eau du nuage, ils donnent des acides. L'environnement et l'économie sont touchés. C'est l'item 2016 R, IV-3, *vrai*. »
- ✗ « Le CO₂ des fumées, bien plus abondant » : « Il la rend un peu acide, partout. Ici elle l'est bien plus : le charbon contient aussi du soufre. » Indice : « Quels autres gaz sortent d'un charbon qui n'est pas pur ? »
- ✗ « Les CFC et le chlore contenus dans les fumées » (K2) : « Eux attaquent l'ozone, en altitude. » Indice : « Une centrale à charbon rejette-t-elle des CFC ? »

**26. `halte`, M (`ctl` : relier)** · sujet « trois gaz, trois problèmes » · **le point d'arrêt**
- Scène : `bac`, jeu `relier` : trois causes à gauche ; rien à droite.
- Texte : « Un court rappel. » « Tu connais maintenant trois problèmes de l'air. » « Donne à chaque gaz son effet. »
- Paires : « le CO₂ et le méthane » et « absorbent les infrarouges du sol » ; « le chlore des CFC » et « détruit l'ozone de haute altitude » ; « les oxydes de soufre et d'azote » et « rendent la pluie acide ». Erreur (K2) : « Cet effet existe, mais il vient d'un autre gaz. »
- Après : « Tu peux t'arrêter ici : la leçon garde ta place sur cet appareil. Il reste l'énergie, l'atome, et quatre questions du bac. »
- Reprise : le lecteur commun mémorise l'étape et les réponses ; au retour, l'élève retombe sur ce rappel, à refaire, avant la partie 5. À essayer dans un navigateur.

### Partie 5. L'énergie et l'atome

**27. `electricite`, M (`ctl: lignes`)** · question 1-a, 1,5 pt · sujet « de l'électricité à l'effet de serre » · tag « Sciences Physiques, 2017 rattrapage »
- Scène : `barres` : charbon 41 %, gaz 21 %, pétrole 6 %, hydraulique 16 %, nucléaire 13 %, autres 3 % ; à côté, le CO₂ émis par chaque source.
- Texte : la question 1-a, mot pour mot. « Lis les deux figures, puis construis la relation. »
- Ordre : « le charbon, le gaz et le pétrole donnent 68 % de l'électricité » → « ces sources fossiles émettent le plus de CO₂ » → « le CO₂ s'accumule dans l'air » → « l'effet de serre s'aggrave ». Les deux premières cartes sont acceptées dans les deux ordres.
- Intrus : « le nucléaire émet le plus de CO₂ » (K7), retour « Relis la figure b : sa barre est la plus basse. »
- Après : le corrigé, mot pour mot (0,5 × 3). Figure b, « Emission de CO₂ en g/kWh », nos lectures : charbon 1055, pétrole 960, gaz 820, solaire 150, éolien 75, hydroélectrique 50, nucléaire 35 (la plus basse).

**28. `sources`, Q** · sujet « classer les énergies »
- Scène : cinq vignettes : gaz naturel, charbon, vent, chaleur de la Terre, uranium.
- Texte : « Cinq énergies, trois phrases d'élèves. » « Laquelle est juste ? »
- ✓ « La chaleur interne de la Terre est une énergie renouvelable » : « Oui : c'est la [[geothermie|géothermie]]. On ne brûle rien, et elle se reconstitue. »
- ✗ « Le gaz naturel est une énergie renouvelable » (K7) : « *Naturel* ne veut pas dire renouvelable. Il a mis des millions d'années à se former. » Indice : « Combien de temps pour refaire du gaz ? »
- ✗ « L'uranium est une énergie fossile, comme le charbon » (K7) : « C'est un minerai, en quantité limitée : ni fossile, ni renouvelable. » Indice : « De quoi vient le charbon ? D'êtres vivants. Et l'uranium ? »
- Après : l'item 2023 N, II-1, mot pour mot, *faux* : « La production de l'énergie électrique dans une centrale nucléaire nécessite l'utilisation d'un carburant fossile. » Puis la définition des énergies renouvelables, à écrire et à comparer (corrigé 2020 N).

**29. `irradie`, P**
- Scène : une fraise sous une source, dans une boîte fermée.
- Texte : « Certains noyaux sont instables : ils se désintègrent et émettent un rayonnement. C'est la [[radioactivite-naturelle|radioactivité]]. » « Pour tuer les microbes, on expose des fraises à ce rayonnement, puis on les retire. » « Que mesure un compteur posé dessus ? »
- « Beaucoup : elles sont devenues radioactives » (K4) : « Être éclairé par une lampe ne transforme pas en lampe. Le rayonnement est passé, la source est restée. »
- « Autant que des fraises ordinaires » (`vrai`) : « Oui : un peu, comme tout aliment. Elles ont reçu un rayonnement, pas de matière radioactive. »
- « Rien : une fraise n'est jamais radioactive » (K6) : « Tout aliment l'est un peu, naturellement. Mais tu as raison sur un point : la boîte n'y a rien ajouté. »
- Après : « Recevoir un rayonnement : [[irradiation|irradiation]]. Porter ou avaler de la matière radioactive : [[contamination|contamination]]. » Puis deux usages à citer, mot pour mot du corrigé 2016 R, II-1.

**30. `iode`, Q** · sujet « de l'accident à la santé »
- Scène : une centrale, le vent, un village à 200 km. La prairie, la vache et le lait n'apparaissent qu'après la réponse.
- Texte : « En 1986, l'accident de Tchernobyl disperse de l'iode radioactif. » « Des enfants l'accumulent dans la thyroïde, une glande du cou. » « Comment est-il arrivé jusqu'à eux, si loin ? »
- ✓ « Il est tombé sur l'herbe, puis passé dans le lait » : « Oui : contamination, par la chaîne alimentaire. Ces rayonnements peuvent causer des cancers : c'est l'item 2023 N, II-4, *vrai*. »
- ✗ « Le rayonnement de la centrale a voyagé jusqu'à eux » (K4) : « À cette distance, l'air l'a arrêté depuis longtemps. C'est la matière qui a voyagé. » Indice : « Qu'est-ce que le vent peut transporter ? »
- ✗ « Ils ont côtoyé des personnes déjà irradiées » (K4) : « Une personne irradiée n'est pas une source. Cherche ce qui est entré dans leur corps. » Indice : « Qu'est-ce que ces enfants ont pu avaler ? »

**31. `demi-vie`, Q** · sujet « ce qui reste »
- Scène : `decroit` : 80 noyaux au départ, axe en demi-vies, courbe non tracée.
- Texte : « Le césium 137 a une [[demi-vie|demi-vie]] de 30 ans. » « On part d'une quantité donnée. » « Que reste-t-il après 60 ans ? »
- ✓ « Un quart » : « Oui : la moitié, puis la moitié de la moitié. »
- ✗ « Rien » (K5) : « Deux moitiés ne se retirent pas du même tas : la seconde se prend sur ce qui reste. » Indice : « Combien en reste-t-il après 30 ans ? »
- ✗ « La moitié » : « C'est ce qui reste après 30 ans. Il s'en passe encore 30. » Indice : « Combien de demi-vies dans 60 ans ? »
- Après : l'item 2019 R, III-4, *faux* au corrigé.

**32. `dechets`, M (`ctl: schema`, relier), puis assembler** · sujet « le problème des déchets nucléaires »
- Scène : `decroit` : trois fûts : iode 131, 8 jours ; césium 137, 30 ans ; plutonium 239, 24 100 ans.
- Texte : « On garde trois déchets pendant 300 ans. » « Que reste-t-il de chacun ? Relie. »
- Paires : iode 131 et « plus rien de mesurable » ; césium 137 et « environ un millième » ; plutonium 239 et « presque tout ». Erreur (K5) : « Compte les demi-vies dans 300 ans. »
- Ensuite, le problème à assembler : « Comment isoler » · « des déchets actifs pendant des milliers d'années » · « de l'eau, du sol et des êtres vivants ? » Intrus : « des déchets qui ne perdent jamais leur activité », retour « Ils la perdent, très lentement. »
- Après : l'item 2025 R, IV-4, *vrai*, mot pour mot.

**33. `proteger`, Q** · sujet « réduire les effets du nucléaire »
- Scène : la chaîne de `iode` : rejet → vent → herbe → lait → enfant ; et un site de déchets.
- Texte : « Une bonne mesure coupe une flèche. » « Quelle paire protège la santé après un accident, et l'eau pendant des siècles ? »
- ✓ « Interdire le lait touché, et confiner les déchets loin des nappes » : « Oui : deux flèches coupées. La première coûte cher aux éleveurs : l'économie est touchée aussi. »
- ✗ « Faire bouillir le lait touché, et diluer les déchets dans un fleuve » : « La chaleur ne change pas un noyau, et diluer répand la matière. » Indice : « L'ébullition détruit-elle un atome d'iode ? »
- ✗ « Interdire le lait touché, et planter des arbres près des déchets » : « La première est bonne. Les arbres absorbent du CO₂ ; ils n'arrêtent pas des noyaux radioactifs. » Indice : « Quelle flèche coupent les arbres ? »
- « Déduit » : aucun corrigé ne propose de mesure sur le nucléaire.

**34. `balance`, M (`ctl: schema`, ranger)** · 1 pt · sujet « avantages et dangers » · tag « Sciences Physiques, 2021 rattrapage »
- Scène : une balance vide et un bac « ne répond pas à la question » ; huit cartes mêlées (la huitième : « beaucoup d'électricité produite », avantage du corrigé 2017 R).
- Texte : la question V, mot pour mot. « Elle parle de production d'énergie. » « Range chaque carte. »
- Avantages : « pas de gaz à effet de serre à la centrale », « un faible coût de production ». Dangers : « les fuites radioactives lors d'un accident », « des déchets actifs très longtemps », « l'eau réchauffée autour des centrales ». Hors question : « des examens médicaux », « la stérilisation d'aliments ».
- Erreurs : gaz à effet de serre côté danger (K7), « La centrale ne brûle rien. Que rejette une combustion ? » ; médecine côté avantage, « C'est un usage de la radioactivité, pas de l'énergie nucléaire. »
- Après : le corrigé, mot pour mot : deux avantages et deux dangers (0,5 + 0,5). « Le coût dépend des pays et des époques : cette réponse est celle du corrigé. »

### Partie 6. Au bac : à toi

**35. `bac-nucleaire`, Q** · question 3, 1 pt · sujet « déduire des effets » · tag « Sciences Physiques, 2017 rattrapage »
- Scène : le document 3, figures a et b.
- Texte : la question 3, mot pour mot. « Figure a : des rejets d'iode et de césium. Figure b : des cancers et des décès estimés. » « Quelle réponse utilise les deux ? »
- ✓ « Un accident libère de l'iode et du césium → pollution, cancers et décès » : « Oui : environnement et santé, reliés par la même cause. »
- ✗ « Un accident provoque des cancers, dont beaucoup sont mortels » : « C'est la figure b seule. D'où viennent ces cancers ? » Indice : « Que dit la figure a ? »
- ✗ « Un accident libère 4260 PBq d'iode à Tchernobyl et 408 à Fukushima » : « Ce sont des valeurs lues. Dis leurs effets. » Indice : « Quel mot de la question parle de conséquences ? »
- Après : la ligne du corrigé, mot pour mot. « Ces nombres sont des estimations du sujet ; d'autres études en donnent de différents. »

**36. `opinion`, M (`ctl: lignes`, assembler)** · question 3, 1,5 pt · sujet « justifier une opinion » · tag « Sciences Physiques, 2020 rattrapage »
- Scène : le document 4 (émissions **de la région de Wallonie**, en tonnes équivalent CFC : 450 en 1995, 120 en 2004 d'après le corrigé) et le document 5 (durée de vie et capacité de destruction).
- Texte : la question 3, mot pour mot. « Un avis, puis une donnée de chaque document. » « Construis ta réponse. »
- Blocs : un avis au choix, « Cette décision est efficace » ou « Cette décision est utile, mais pas suffisante » · « car en Wallonie les émissions baissent de 450 à 120 tonnes entre 1995 et 2004 » · « et leurs remplaçants durent moins longtemps et détruisent peu ou pas l'ozone ».
- Intrus : « car il faut protéger la planète » (K8), retour « C'est vrai, mais aucun document ne le montre. » Sans avis en tête : « Les données y sont. Et toi, qu'en penses-tu ? » (K8)
- Après : le corrigé, mot pour mot (0,5 × 3) ; il accepte toute opinion logique.

**37. `seul-opinion`, écrire puis comparer** · question 4, 1 pt · tag « Sciences Physiques, 2017 rattrapage »
- Scène : les documents 1 à 3 de 2017 R. Le 1 et le 3 ont été lus ; pour le 2 (Maroc : fossile 62 % en 2015, 58 % attendus en 2020 ; la colonne 2009 du sujet fait 110 %, on ne la reprend pas), le corrigé de la question 2 est affiché, mot pour mot.
- Texte : la question 4, mot pour mot. « Écris ton opinion sur une feuille. Le corrigé accepte les deux positions, si elles sont justifiées. » « Coche ce que ta réponse contient. »
- Liste à cocher : « mon avis, en une phrase » ; « une donnée sur le CO₂ ou les énergies renouvelables » ; « une donnée sur le risque nucléaire » ; « un mot de liaison : *car*, *donc*, *mais* ». Il manque une case : « Ajoute-la à ta copie avant de continuer. »
- Après : la réponse du corrigé, mot pour mot, précédée de « Un exemple, pas la seule réponse ». Elle est contre le nucléaire : on ajoute un second exemple, de la leçon et annoncé comme tel, qui défend l'autre position avec les mêmes documents.

**38. `mesures`, écrire, puis Q** · 1 pt · sujet « réduire l'effet du CO₂ » · tag « Sciences Physiques, 2025 rattrapage »
- Scène : aucune.
- Texte : « Citer deux solutions permettant de réduire l'impact de la pollution par le CO2 sur l'environnement. » (citation) « Écris tes deux solutions. » « Puis choisis la paire qui convient entièrement. »
- ✓ « Des énergies renouvelables, et des arbres plantés » : « Oui : moins d'émissions, plus d'absorption. Ce sont les exemples du corrigé ; toute autre solution logique convient. »
- ✗ « Des arbres plantés, et des filtres à soufre » (K2) : « Les arbres, oui. Le soufre, c'est la pluie acide. » Indice : « Quel gaz chaque solution vise-t-elle ? »
- ✗ « Des énergies renouvelables, et plus aucun CFC » (K2) : « La première, oui. Les CFC, c'est surtout le trou d'ozone. » Indice : « Quel gaz chaque solution vise-t-elle ? »
- Note : les CFC sont aussi des gaz à effet de serre (14 % au document 1c de 2022 N) ; la question ne porte que sur le CO₂.

### Partie 7. Bilan

**39. `fin`**
- Quatre lignes : « Effet de serre : des infrarouges du sol, retenus par des gaz. » · « Ozone d'en haut : un filtre à ultraviolets. » · « Une boucle : la conséquence relance la cause. » · « Une demi-vie : la moitié de ce qui reste. »
- Les gestes : « Plusieurs figures : trouve le maillon commun. Problème : une question. Hypothèse : une cause possible. Opinion : un avis et deux données. » Puis « piège → exercice » (§6).

## 6. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| K1 | L'effet de serre vient de l'absorption des ultraviolets | `rayons` | `ordre`, `rappel` | G1 |
| K2 | Effet de serre, trou d'ozone et pluies acides, c'est la même chose | `ozone-ou-serre` | `pluies`, `mesures` | G4 |
| K3 | L'effet de serre est une pollution | `gelee` | `regler` | G1 |
| K4 | Un aliment irradié devient radioactif ; irradiation et contamination, c'est pareil | `irradie` | `iode` | G5 |
| K5 | Après deux demi-vies, il ne reste rien | `demi-vie` | `dechets` | G5 |
| K6 | Toute radioactivité est artificielle | `irradie` | | G5 |
| K7 | *Naturel* veut dire renouvelable ; l'uranium est un combustible fossile, il rejette du CO₂ | `sources` | `electricite`, `balance` | G4 |
| K8 | Une opinion sans données, ou des données sans opinion | `opinion` | `seul-opinion` | G6 |
| K9 | Un gaz se dissout mieux dans l'eau chaude | `ocean` | `boucle` | G3 |
| K10 | L'ozone est toujours bon | `deux-ozones` | | G4 |
| K11 | Problème, hypothèse, observation : mêmes phrases | `hypothese` | `probleme`, `verifier` | G3 |

Dérogation à B5 : « une centrale peut exploser comme une bombe » (bible, M3) reste dehors : aucun sujet ne la touche, et aucune source d'agence n'a été trouvée pour l'enrichissement du combustible.

## 7. Histoire : une place, à prédire

**Tyndall, 1859** (`tyndall`). Il mesure ce que chaque gaz laisse passer d'un rayonnement de chaleur : azote et oxygène presque tout, vapeur d'eau et CO₂ bien moins. [S : [NASA Earth Observatory](https://earthobservatory.nasa.gov/features/Tyndall)]
- Ne pas écrire « le premier » : Eunice Foote a publié en 1856 une expérience de CO₂ chauffé au Soleil. [S : [Royal Institution](https://www.rigb.org/)]
- Tyndall trouve la vapeur d'eau plus importante que le CO₂ : ne pas les donner à égalité.
- L'ozone (Molina et Rowland, 1974) reste une fiche : leur mécanisme est dans `cycle` et `chlore`, sans nom ni date.

## 8. Faits et sources

| Fait | Étape | Source |
|---|---|---|
| −18 °C sans atmosphère, 15 °C observés | `gelee` | [S : [CEA](https://www.cea.fr/multimedia/Documents/publications/clefs-cea/archives/fr/clefs200857memoA.pdf)] |
| Modèle à une couche, a = 0,77 pour 288 K | `regler` | [S : [Idealized greenhouse model](https://en.wikipedia.org/wiki/Idealized_greenhouse_model), [Penn State](https://courses.ems.psu.edu/meteo469/node/198)] ; recalculé |
| Effet de serre et ozone : deux phénomènes ; l'ozone n'est pas la cause principale du réchauffement | `ozone-ou-serre` | [S : [NOAA, 2022, question 17](https://www.al.noaa.gov/assessments/ozone/2022/downloads/twentyquestions/Q17.pdf) ; [NASA](https://science.nasa.gov/climate-change/faq/is-the-ozone-hole-causing-climate-change/)] |
| Un atome de chlore détruit plus de 100 000 molécules d'ozone | `chlore` | [V : [EPA](https://www.epa.gov/ozone-layer-protection/frequently-asked-questions-about-ozone-layer)]. La [NOAA](https://www.csl.noaa.gov/assessments/ozone/2014/twentyquestions/Q9.pdf) dit « up to tens of thousands » : l'option dit donc « des milliers », le nombre va dans « Après » avec son auteur |
| Ozone près du sol : oxydes d'azote, composés organiques et lumière ; il irrite les voies respiratoires | `deux-ozones` | [V : [EPA](https://www.epa.gov/ground-level-ozone-pollution/ground-level-ozone-basics) ; [Agence européenne pour l'environnement](https://climate-adapt.eea.europa.eu/en/observatory/topics/health-impacts/ground-level-ozone/ground-level-ozone)] ; sujets 2021 R, 2025 R |
| Tout aliment contient du potassium 40 radioactif (banane : 130 Bq/kg) | `irradie` | [V : [IRSN](https://expo-radioactivite.irsn.fr/s1p7-la-radioactivite-dans-les-aliments)] |
| Faible coût de production du nucléaire | `balance` | Corrigé 2021 R seulement ; discuté ailleurs, l'écran le dit |
| Pluies acides : SO₂ et NOx | `pluies` | [V : [EPA](https://www.epa.gov/acidrain)] ; 2016 R, IV-3 |
| Un aliment irradié ne devient pas radioactif | `irradie` | [S : [CDC](https://www.cdc.gov/radiation-health/food-irradiation/index.html) ; [EPA](https://epa.gov/radtown/food-irradiation)] |
| Iode 131, 8 jours ; césium 137, 30 ans | `demi-vie`, `dechets` | [V : [INRS](https://www.inrs.fr/risques/rayonnements-ionisants/generalites.html)] |
| Plutonium 239, 24 100 ans | `dechets` | [S : [CEA, Clefs CEA](https://www.cea.fr/multimedia/Documents/publications/clefs-cea/archives/fr/019_25p-boullis_53fr.pdf)] ; reste après 300 ans : 2^(−300/24 100) = 0,991 |
| Lait contaminé, thyroïde, enfants | `iode` | [S : [OMS](https://www.who.int/news-room/questions-and-answers/item/radiation-the-chernobyl-accident) ; [ONU, résumé de l'UNSCEAR](https://unis.unvienna.org/unis/en/pressrels/2011/unisinf398.html)] |
| Classement par activité et durée de vie | `dechets` | 2025 R, IV-4 ; [S : [ministère français de l'Écologie](https://www.ecologie.gouv.fr/politiques-publiques/demantelement-gestion-dechets-radioactifs)] |
| Électricité nucléaire : presque pas de CO₂ | `balance` | corrigé 2021 R ; [S : médiane GIEC 2014, 12 g/kWh contre 820 pour le charbon, [synthèse EPR2](https://debatpublic.fr/sites/default/files/2024-10/Synthese-Intensite-carbone-de-l-EPR2.pdf)] |
| CO₂ dissous selon la température | `ocean` | Donnée du sujet 2024 N |
| Rizières, 200 000 et 2 000 000 ha | `calculer` | Donnée du sujet 2022 N, invraisemblable à l'échelle du monde : dire « le sujet compte » |

## 9. Sujets du bac utilisés

| Sujet | Rôle | État |
|---|---|---|
| 2022 N, exercice 2 | exemple commenté, les cinq questions (`riziere` à `bac-copie`) | relu |
| 2024 N, exercice 3, Q1, Q3, Q4 | `probleme`, `ocean`, `boucle`, `captage` | relu |
| 2026 N, exercice 3 | l'élève construit (`hypothese`, `verifier`, `amplifie`) | relu, corrigé compris, sur image |
| 2020 R, exercice 4 (au choix) | `cycle`, `opinion` | relu |
| 2017 R, exercice 4, Q1-a, Q3, Q4 | `electricite`, `bac-nucleaire`, `seul-opinion` | relu |
| 2021 R, V ; 2025 R, II | `balance`, `mesures` | relus |

## 10. Fiches de glossaire

`effet-serre` (définition 2024 N, I-4, mot pour mot), `gaz-serre`, `infrarouge`, `methanogene`, `methanotrophe`, `pergelisol`, `cfc`, `trou-ozone` (corrigé 2021 R), `ozone-tropospherique`, `pluie-acide`, `irradiation`, `contamination`, `demi-vie` (renvoi à la leçon de physique), `dechets-nucleaires`, `energie-renouvelable` (corrigé 2020 N), `geothermie`, `radioactivite-naturelle`, `captage` (2024 N).

## 11. Gabarits d'exercices (`exercices/climat.js`)

| Gabarit | Niv. | Capacité | Donné et demandé | Leurres (conception) |
|---|---|---|---|---|
| G1 `effet-serre` | 1 | 3.2.2, 3.2.3 | Trois tubes, chacun avec autant de gaz que l'air au-dessus du sol : la chaleur qui traverse, la part dans l'air. Le gaz le plus actif ; la planète en gagne ou en perd, sens et raison ; quatre maillons à ranger | gaz le plus abondant ; ultraviolets (K1) ; effet retourné |
| G2 `relier-figures` | 2 | 3.2.2, 3.2.3, 3.2.6 | Une activité tirée (élevage, riz, décharges, transport), trois tableaux. Une émission (2 %), la phrase qui relie deux figures, la mesure qui agit sur la cause | l'autre gaz ; figure mal lue ; division ; mesure d'une autre activité ou d'un autre problème (K2) |
| G3 `probleme-hypothese` | 2 | 3.2.1, 3.2.3 | Deux séries, deux dates. L'écart, le problème, l'hypothèse, la mesure qui la vérifierait | observation, hypothèse, problème et opinion échangés (K11) ; mauvaise date |
| G4 `quel-gaz` | 1 | 3.2.4, 3.2.6 | Deux situations (serre, ozone d'en haut, pluie acide). Le gaz de l'une, la mesure pour l'autre, une énergie renouvelable | gaz ou mesure d'un autre phénomène (K2) ; gaz naturel, uranium (K7) |
| G5 `atome` | 2 | 3.3.2, 3.3.3, 3.3.7 | Un isotope et 2 à 5 demi-vies ; une situation ; une fuite. Ce qui reste ; irradiation ou contamination ; la mesure de protection | « rien » (K5) ; un rang de trop ou de moins ; « devient une source » (K4) ; chauffer ou diluer |
| G6 `opinion` | 3 | 3.2.5, 3.3.5, 3.3.6 | Deux documents, une décision. La copie complète parmi trois, pour un avis tiré au sort ; puis la donnée qui appuie l'avis contraire | avis sans donnée, données sans avis (K8) ; donnée de l'autre camp |
| G7 `partie-un` | 1 | 3.2, 3.3 | Items officiels, mot pour mot : deux QCM de deux thèmes, puis une proposition vraie parmi trois | ceux des sujets |
| G8 `ozone-altitude` | 3 | 3.2.2, 3.2.3 | Forme 2020 R, questions 1 et 2-a : l'ozone selon l'altitude, deux années, et le ClO. Lire, décrire, expliquer | mauvais axe ; valeur d'une seule année ; chlore dit consommé |

Laissés dehors : l'électricité du Maroc (2017 R, question 2) est dans `seul-opinion` ; le lieu final de stockage du CO₂ (2024 N, question 2) n'est pas enseigné, donc pas demandé. K6 et K9 se travaillent dans la leçon seulement.

## 12. Points de science à surveiller

| Point | Ce que fait la leçon |
|---|---|
| 2020 N, II-3 : les gaz bloquent le « rayonnement solaire » | Donner la réponse officielle, dire « infrarouge » |
| 2016 R, corrigé : effet de serre « phénomène naturel qui aboutit au réchauffement de la terre » | Compatible avec la leçon ; préférer la définition 2024 N |
| 2023 N, II-2 : l'usage médical « constitue une source de pollution radioactive » | Réponse officielle : vrai. En exercice, avec sa raison (déchets à gérer) |
| 2019 R, II-4 : déchets « type B », « faible activité » | La classification française dit moyenne activité à vie longue. Garder la réponse officielle en exercice, hors du fil |
| 2021 R, III-3 : la demi-vie « utilisée pour la datation absolue des fossiles » | Réponse officielle ; le verbe exact se dit « des roches et des restes » : en fiche |
| Le méthane « se transforme en CO₂ » (2026 N) | Des microbes l'oxydent là où il y a du dioxygène. Un CO₂ réchauffe moins qu'un CH₄ : ne pas le poser en question |
| 2017 R : 4260 PBq d'iode, décès estimés | Données du sujet. L'UNSCEAR (2000) retient 1760 PBq d'iode 131. Une note dit que ces nombres sont ceux du sujet et cite l'estimation du Forum Tchernobyl : jusqu'à 4000 décès parmi les personnes les plus exposées ([S : [OMS, 5 septembre 2005](https://www.who.int/news/item/05-09-2005-chernobyl-the-true-scale-of-the-accident)]) |
| 2019 R, II-1 : « L'effet de serre est le résultat de la pollution de l'air par : » (b, le méthane) | Le phénomène est naturel ; la pollution l'aggrave. Répondre b, et le dire à `regler` |
| 2021 R, IV-2 : le méthane « provient de l'utilisation des produits chimiques dans le domaine agricole », *faux* | Des microbes le produisent, sans dioxygène. À mettre près de 2022 N, en exercice |
| 2024 N, corrigé 3 : « Diminution de la dissolution du CO₂ » | L'absorption monte de 15 à 20 Gt/an ; c'est la **part** absorbée qui baisse (60 %, puis 44 %). `boucle` dit « une part plus faible » |
| 2026 N, document 3 | L'axe porte la *variation* de la température, pas la température |
| Nucléaire et climat | Ni pour, ni contre : le corrigé 2017 R cite le nucléaire parmi les mesures (question 1b) **et** ses dangers (question 3) |

## 13. Décidé, défauts à éviter

Décidé : le nucléaire dans la leçon du climat, parce que 2017 R les joint et que 3.3 seul ne remplit pas une leçon (2 points d'exercice en 22 sessions, en 2017 R, et des items dans cinq premières parties) ; la demi-vie empruntée à la physique ; l'opinion apprise sur l'ozone, puis faite seul sur le nucléaire.
Défauts à éviter : nommer « infrarouge » avant `rayons` ; donner un avis de l'auteur sur le nucléaire ; lire le modèle `serre` comme une prévision ; faire du sort des enfants de Tchernobyl un effet dramatique.

## 14. Reste à vérifier

- Les sources [S] du §8 ont été lues par extraits, pas ouvertes en entier.
- Les valeurs lues sur les figures des sujets (2017 R figure b, 2022 N document 3, 2020 R document 4) sont des lectures à l'œil ; quand le corrigé en imprime une, c'est elle que l'écran montre.
- Laissés dehors, faute de source d'agence : l'effet des rayonnements sur l'ADN, l'enrichissement de l'uranium.

## 15. Critiques traitées (24 décembre 2026)

Deux lecteurs neufs (pédagogie, fidélité au bac), 36 constats. Vérifiés sur les sujets et corrigés 2016 R, 2017 R, 2020 N, 2020 R, 2022 N, 2024 N, 2025 R et sur les images de 2026 N.
- **Retenu.** Erreurs : documents 1 et 2 de 2026 N mal décrits, cause et effet retournés dans `verifier`, ordre du corrigé 2022 N refusé, courbe de l'océan contredite par la chaîne, avantages hors question dans `balance`. Le CO₂ des fossiles n'était enseigné nulle part. Réponses données d'avance (`gelee`, `rayons`, `chlore`, `iode`, `pluies`). L'élève construit désormais le problème, la relation, la vérification et l'opinion.
- **Ajouté :** `decrire`, `methanotrophes`, `captage`, `electricite`, `proteger`. **Retiré :** `figures`, fondue dans `relier`. **Déplacé :** `ozone-ou-serre` après `chlore` ; `rappel` avant 2026 N.
- **Écarté.** « Item de 2025 introuvable » : 2025 R, IV-1 porte bien ces mots. « 2020 N, III-3 » : le sujet dit II-3 ; l'inventaire est corrigé.

**Troisième lecture, avant d'écrire (24 décembre).** Sujets et corrigés rouverts.
- Erreurs de fait : le document 4 de 2020 R porte sur la Wallonie, pas sur le monde ; la colonne 2009 du Maroc (2017 R) fait 110 % ; le modèle donnait −18,6 °C sous un titre à −18 °C ; la barre du nucléaire est la plus basse de la figure b.
- Réponses reconnaissables à leur forme : `ozone-ou-serre`, `pluies`. Question en oui ou non : `deux-ozones`. Réécrites.
- Ajoutés : `halte`, le point d'arrêt ; un second exemple d'opinion, pour ne pas laisser celui du corrigé passer pour la position de la leçon.
- Allégés : `relier` (un seul geste), `bac-copie` (la ligne à choisir). Les questions du bac trop longues vont dans l'énoncé replié, mot pour mot.

**Relecture de la leçon écrite (24 décembre).** Deux lecteurs neufs, science et exercices ; chaque constat vérifié dans le code et les sujets.
- Leurres qui étaient justes : « brûler moins de charbon » contre les pluies acides (l'item 2021 R en fait la source principale des oxydes d'azote). Donnée qui contredisait la réponse : tubes de gaz pur (`effet-serre`), forêt qui absorbait davantage (`probleme-hypothese`).
- Erreurs corrigées : la règle des dix demi-vies, la citation de 2026 N (« la variation de la température a augmenté »), les deux flèches vers l'atmosphère du document 4 de 2026 N, « goitre » mis pour cancer de la thyroïde dans 2017 R.
- `seul-opinion` donne maintenant une ligne sur le nucléaire ; `balance` a autant de cartes sourcées des deux côtés que les corrigés en donnent.
- Laissé : 1,2 mol/L de CO₂ dans l'océan est la valeur du sujet 2024 N, dite comme telle.

**Relecture dans le navigateur (24 décembre).** Un lecteur neuf, 360 × 800, clair et sombre ; 28 constats vérifiés un à un.
- Réponse donnée d'avance : `rayons` (« en absorbent » désignait le rayonnement du sol), `chlore` (la seconde idée du corrigé 2020 R se lisait à l'étape d'avant ; elle passe après la question), la note de l'énoncé de `boucle`. `bac-nucleaire` : une seule option avait une flèche.
- Retour invisible : au téléphone, le message d'une carte fausse se cachait derrière la figure. Il se place sous la carte touchée.
- `regler` : juge sur la valeur affichée ; la suite va à 17 °C, pas à 22. `electricite` : « ces sources » ne renvoyait à rien si l'élève commençait par là. `relier` : des puces, puisque l'ordre est libre.
- Figures : l'onde faiblit dans les tubes qui absorbent ; il reste de l'ozone à la fin de `chlore` ; le reste est écrit sur chaque fût ; `rappel`, `riziere` et `iode` sont dégagés ; la couche d'ozone va de 15 à 35 km.
- Ajoutés sur source nommée : où vivent les méthanotrophes d'une rizière (surface du sol et racines, PMC4479796 et PMC93059) ; les HFC sont de puissants gaz à effet de serre (EPA), une limite à citer dans `opinion`.
- Exercice 2 : un leurre porte maintenant sur la même activité, pour que le mot commun ne désigne plus la réponse.
- Laissés : le bilan des exercices et le « Juste. » sans explication (composant commun) ; deux gestes dans `dechets`, `hypothese` et `mesures` ; un second point d'arrêt après `bac-copie`, proposé par le lecteur, qui est une décision du propriétaire.

**Fichiers à déclarer** (kit 08) : les mêmes que pour `cycles` (`cycles-de-developpement.md`, fin du §14), avec `climat`.
