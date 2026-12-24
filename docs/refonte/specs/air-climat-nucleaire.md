# L'air, le climat et l'énergie nucléaire : plan v3 (`climat`, SVT, filière Sciences Physiques)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 3 sur 3 du domaine 3 (25 % de l'épreuve), après
> [`dechets`](ordures-menageres.md) (son §0 donne le découpage et sa raison) et [`eaux`](eaux-polluees.md). Les textes d'écran sont des propositions à polir ; les réponses et la
> position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée ; [S] source secondaire ou lue par extraits ; [À VÉRIFIER] non sourcé. « Déduit » : vient de
> nous, aucun corrigé ne l'imprime. « Donnée du sujet » : le bac la donne, nous ne la garantissons pas ailleurs.
>
> **Source unique des sujets :** `docs/sujets/svt/matieres-organiques-pc.md` (lu une fois, second lecteur à passer), et
> `docs/sujets/svt/epreuve-2024-normale-filiere-pc.md`, `epreuve-2021-rattrapage-filiere-pc.md` (déjà relus).

**34 étapes**, le rappel en 17ᵉ (50 %).

**Pourquoi cette leçon.** 5 exercices sur 16, dont celui de 2026 normale, et l'effet de serre dans six premières parties. Ces exercices ne se ressemblent pas par le thème, mais par le geste :
**plusieurs figures à relier**. L'élève calcule, formule un problème, propose une hypothèse, la vérifie, donne une opinion appuyée sur des données.

## 1. Ce que demande le cadre

`docs/referentiel/svt-pc.yaml`, cadre p. 12 et 13 : sous-domaine 3.2 côté air et énergie ; sous-domaine 3.3, « Les matières radioactives et l'énergie nucléaire. », en entier.

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| 3.2.1 « Proposer un problème relatif à la pollution et formuler des hypothèses; » | `probleme`, `hypothese` | G3 |
| 3.2.2 « Exploiter des données relatives aux agents polluants et à la pollution des milieux naturels ; » | `figures`, `calculer`, `ozone` | G1, G2 |
| 3.2.3 « Appliquer le raisonnement scientifique pour résoudre un problème lié à la pollution des milieux naturels ; » | `relier`, `ocean`, `verifier`, `amplifie` | G2, G3 |
| 3.2.4 « Montrer les répercussions négatives des polluants sur la santé, l'environnement et l'économie ; » | `chlore`, `deux-ozones`, `pluies` | G4 |
| 3.2.5 « Exprimer son opinion sur l'utilisation de certains polluants ; » | `opinion` | G6 |
| 3.2.6 « Proposer des mesures visant à réduire les effets négatifs des polluants sur la santé, l'environnement et l'économie. » | `solutions`, `mesures` | G2, G4 |
| 3.3.1 « Formuler un problème lié à l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `dechets` | G5 |
| 3.3.2 « Exploiter des données relatives à l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `demi-vie`, `bac-nucleaire` | G5 |
| 3.3.3 « Appliquer le raisonnement scientifique pour résoudre un problème relatif à l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `irradie`, `iode` | G5 |
| 3.3.4 « Poser la problématique de la gestion des déchets nucléaires ; » | `dechets` | G5 |
| 3.3.5 « Montrer les avantages et les dangers de l'utilisation des matières radioactives et de l'énergie nucléaire ; » | `balance`, `bac-nucleaire` | G5, G6 |
| 3.3.6 « Exprimer son opinion sur l'utilisation de l'énergie nucléaire ; » | `seul-opinion` | G6 |
| 3.3.7 « Proposer des mesures visant à réduire les effets négatifs de l'énergie nucléaire sur la santé, l'environnement et l'économie. » | `iode`, `mesures` | G5 |

**L'élève sait déjà.** Aérobie et anaérobie, méthane des microbes (leçon `dechets`) ; écrire une chaîne (`eaux`). La demi-vie vient de la leçon de physique `radioactivite`, la même année : ici on s'en sert, on ne la reconstruit pas. Un lien y renvoie.

**Limites, et leur raison.** La fission et l'énergie de liaison : en physique (`energie-nucleaire`), absentes des sujets de SVT. Le rôle de la pression dans la formation de l'ozone (2020 R, question 1) : le sujet donne tout ; en exercice.
Le pouvoir de réchauffement chiffré de chaque gaz : en fiche, aucun sujet ne le demande.

## 2. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** Sans certains gaz, la Terre serait gelée.
2. **Un tube et une source de chaleur.** Quelques gaz arrêtent la chaleur, les autres non.
3. **L'effet de serre.** Le sol émet des infrarouges ; ces gaz en absorbent. Naturel, utile ; plus de gaz, plus de chaleur.
4. **Relier des figures.** Une rizière, trois figures, une chaîne, un calcul.
5. **Chercher.** Un problème, une hypothèse, une vérification. Deux boucles : l'océan, le pergélisol.
6. **L'ozone et les pluies acides.** Une autre histoire, avec d'autres gaz.
7. **L'atome.** Ce qu'il apporte, ce qu'il risque, combien de temps ça dure.
8. **La copie.** Une opinion se justifie par des données.

## 3. Nom, titres, parties

| Élément | Texte |
|---|---|
| Nom de code, place | `climat` ; après `eaux` ; même `unite` ; `filieres: ["pc"]` |
| Titre à l'écran | « Une Terre à −18 °C » (la valeur est dans le titre : l'étape 1 ne la demande donc pas) |
| Titre au catalogue | « L'air, le climat et l'énergie nucléaire » |
| `pourquoi` | « **Une Terre gelée.** Tu cherches ce qui lui manque. » · « **Un tube de gaz.** Tu paries avec Tyndall, en 1859. » · « **Une atmosphère à régler.** Tu cherches la nôtre. » · « **La rigueur du bac.** Quatre sujets réels, avec le barème des corrigés. » |

`BEATS` : 0 « Une Terre à −18 °C » (1) · 1 « Ce qui retient la chaleur » (2 à 6) · 2 « Relier des figures » (7 à 12) · 3 « Problème, hypothèse, vérification » (13 à 19) ·
4 « L'ozone et la pluie » (20 à 23) · 5 « L'atome » (24 à 29) · 6 « Au bac : à toi » (30 à 33) · 7 « Bilan » (34).

## 4. La figure-clé : une atmosphère à régler

**Pas un type de scène nouveau.** Copies adaptées, dans les fichiers de la leçon.

| Scène | Copiée de | Sert à |
|---|---|---|
| `serre` | `barrage` (`muscle`, figure à flux et paramètres continus), avec un curseur comme `sarcomere` | `gelee`, `rayons`, `ordre`, `regler`, `rappel` |
| `tubes` | `ballons` (`respiration-fermentation-scenes-a.js`) : trois récipients, une source, un détecteur | `tyndall` |
| `barres` | `poly`, mode bâtons (`biometrie-scenes-a.js`) | `figures`, `solutions`, `balance` |
| `courbe` | `courbe` (`respiration-fermentation-scenes-a.js`) | `probleme`, `ocean`, `hypothese`, `opinion` |
| `chaine` | `schema`, jeu `synthese`, et `ctl: lignes` | `relier`, `boucle`, `amplifie`, `chlore` |
| `decroit` | `loi` (leçon `radioactivite`) | `demi-vie`, `dechets` |
| `bac`, `end` | `respiration-fermentation-scenes-c.js` | textes du bac, bilan |

Les diagrammes circulaires de 2017 R et 2022 N se redessinent en bâtons ou en tableau : aucune scène circulaire n'existe, et on n'en demande pas.

`serre`, paramètre `a` (0 à 1) : la part des infrarouges du sol que l'atmosphère absorbe. **Modèle à une couche** : T = [S(1 − A) / (4σ(1 − a/2))]^(1/4), S = 1361 W/m², A = 0,30.

| a | Température moyenne au sol |
|---|---|
| 0 | −18,6 °C |
| 0,50 | 0,4 °C |
| 0,78 | 14,9 °C |
| 0,85 | 19,2 °C |

Le sous-titre dit « modèle simplifié ». Il sert à montrer le **sens** d'une variation ; ne jamais y lire une prévision du climat.

**Règles de la figure.** Deux sortes de flèches, deux formes : lumière du Soleil (pleine), infrarouge du sol (ondulée). Un seul rouge : les infrarouges absorbés. Avant `rayons`, aucune flèche n'est nommée, l'`aria-label` non plus.

**Outils** (`climat-outils.js`) : `temperature(a)`, `methane(hectares)` (× 0,6), `ecart(emis, absorbe)`, `reste(t, T)`. Toute réponse en sort.

## 5. Les 34 étapes

P = pari (`BET`, `vrai: true` sur l'option établie). Q = question (`VF`, second essai après l'indice). M = manipulation. ✓ la bonne ; K1 à K11 : la conception du leurre (§6). La dernière phrase du texte est la phrase `fort`. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Une Terre à −18 °C

**1. `gelee`, P**
- Scène : deux Terres, l'une à −18 °C, l'autre à 15 °C ; rien n'explique l'écart.
- Texte : « Un calcul de physique donne la température moyenne de la Terre sans atmosphère : −18 °C. » « On mesure environ 15 °C. » « D'où viennent ces 33 degrés ? »
- « De la pollution des usines et des voitures » (K3) : « Elle en ajoute un peu, depuis deux siècles. Mais il faisait déjà doux bien avant les usines. »
- « De gaz naturellement présents dans l'air » (`vrai`) : « Oui : sans eux, l'eau de la planète serait gelée. Cherchons lesquels. »
- « De la chaleur qui monte du centre de la Terre » : « Elle existe, mais elle est très faible en surface à côté de celle du Soleil. »

### Partie 1. Ce qui retient la chaleur

**2. `tyndall`, P** · tag « Londres, 1859 »
- Scène : `tubes` : un tube entre une plaque chaude et un détecteur ; trois étiquettes de gaz.
- Texte : « John Tyndall remplit un tube de gaz, devant une plaque chaude. » « Au bout, un détecteur mesure la chaleur qui traverse. » « Quel gaz en arrête une partie ? »
- « Le diazote et le dioxygène, presque tout l'air » : « C'est ce qui est le plus abondant. Pourtant, ils laissent passer presque toute cette chaleur. »
- « Le CO₂ et la vapeur d'eau, très rares dans l'air » (`vrai`) : « Oui, et c'est la surprise de Tyndall : très peu de gaz suffit. »
- « Aucun : un gaz transparent laisse tout passer » : « Transparent pour la lumière, oui. La plaque chaude n'émet pas de lumière visible, mais des infrarouges. »

**3. `rayons`, Q** · sujet « le rayonnement absorbé »
- Scène : `serre` : une flèche pleine descend, une flèche ondulée monte, sans nom.
- Texte : « Le Soleil éclaire le sol, qui se réchauffe. » « Un corps chaud émet à son tour un rayonnement. » « Lequel les [[gaz-serre|gaz à effet de serre]] absorbent-ils surtout ? »
- ✓ « Les infrarouges émis par le sol » : « Oui : comme la plaque chaude de Tyndall. L'énergie repart moins facilement vers l'espace. »
- ✗ « Les ultraviolets venus du Soleil » (K1) : « Eux, c'est l'ozone de haute altitude qui les arrête. C'est une autre histoire. » Indice : « Dans l'expérience, qui émettait : un Soleil, ou une plaque chaude ? »
- ✗ « La lumière visible venue du Soleil » (K1) : « Elle traverse l'air : tu vois le jour. Pense à ce qui repart. » Indice : « Que fait un sol chaud, même la nuit ? »
- Après : « En 2024, l'item « absorption d'une partie des rayonnements ultraviolets par le CO₂ » était *faux*. »

**4. `ordre`, M (`ctl: lignes`)** · sujet « l'effet de serre dans l'ordre »
- Scène : quatre cartes mêlées.
- Texte : « Range l'histoire, du Soleil au climat. »
- Ordre : « la lumière du Soleil atteint le sol » → « le sol absorbe cette lumière et se réchauffe » → « le sol émet des infrarouges » → « des gaz absorbent les infrarouges et en renvoient vers le sol ». Intrus : « des gaz réfléchissent la lumière du Soleil vers le sol » (K1), retour « La lumière est déjà passée. Que renvoie un sol chaud ? »
- Après : l'item 2020 N, II-3, et sa réponse officielle c, « 3 → 1 → 2 → 4 → 5 ». « Le sujet y écrit « rayonnement solaire » pour les gaz. Au bac, écris *infrarouge*, comme le sujet 2026. »

**5. `regler`, M (`ctl` : curseur `a` ; `need` : température entre 14 et 16 °C)** · sujet « régler l'atmosphère »
- Scène : `serre`, départ à a = 0, −18,6 °C.
- Texte : « Voici une atmosphère sans gaz à effet de serre. » « Ajoutes-en avec le curseur. » « Trouve notre Terre : 15 °C en moyenne. »
- `needLabel` : « Amène la température à 15 °C ». Après 15 : « Continue un peu : plus de gaz, plus de chaleur. C'est ce que nous faisons depuis deux siècles. »

**6. `ozone-ou-serre`, Q** · sujet « deux phénomènes à ne pas confondre »
- Scène : deux vignettes : le sol et ses infrarouges ; la haute atmosphère et les ultraviolets.
- Texte : « Un journal écrit : *le trou d'ozone laisse entrer la chaleur, donc la Terre se réchauffe*. » « Que réponds-tu ? »
- ✓ « Le trou laisse passer des ultraviolets ; le réchauffement vient des gaz à effet de serre » : « Oui : deux gaz, deux rayonnements, deux problèmes. »
- ✗ « C'est exact : par le trou, l'atmosphère reçoit bien plus de chaleur venue du Soleil » (K2) : « Le trou laisse passer un peu plus d'ultraviolets, pas beaucoup plus de chaleur. » Indice : « Que filtre l'ozone de haute altitude ? »
- ✗ « C'est l'inverse : c'est le réchauffement de la Terre qui a percé la couche d'ozone » (K2) : « Le trou vient de produits chlorés. Tu le verras dans la partie 4. » Indice : « Un gaz peut-il être détruit par un autre ? »

### Partie 2. Relier des figures

**7. `riziere`, Q** · 0,5 pt · sujet « le méthane des rizières » · tag « Sciences Physiques, 2022 normale »
- Scène : une rizière en coupe : l'eau, le sol, des racines.
- Texte : « Le riz pousse dans un sol couvert d'eau. » « La question 3 demande d'expliquer la formation du méthane. » « Quelle chaîne écris-tu ? »
- ✓ « sol sous l'eau → pas de dioxygène → fermentation → méthane » : « Oui : c'est le marais de Volta, planté de riz. »
- ✗ « sol sous l'eau → plus de dioxygène → respiration → méthane » : « L'eau empêche l'air d'entrer, et la respiration donne du CO₂. » Indice : « Une boue sous l'eau reçoit-elle de l'air ? »
- ✗ « plants de riz → photosynthèse → fermentation → méthane » : « La plante ne fabrique pas de méthane. Cherche qui vit dans le sol. » Indice : « Quels microbes le sujet cite-t-il ? »
- Après : la chaîne du corrigé, mot pour mot.

**8. `figures`, Q** · sujet « relier trois figures »
- Scène : les trois figures de 2022 N, en bâtons et en courbe, sans rien de surligné.
- Texte : la question 2, mot pour mot. « Trois figures, et une question sur leur *relation*. » « Que cherches-tu d'abord ? »
- ✓ « Ce que les trois figures ont en commun : le méthane » : « Oui : c'est le maillon. Chaque figure dit une chose sur lui. »
- ✗ « La plus grande valeur de chacune des trois figures » : « 49 %, c'est le CO₂. La question parle de riz : ce n'est pas le bon maillon. » Indice : « Quel gaz les rizières produisent-elles ? »
- ✗ « La figure la plus claire, pour répondre avec elle seule » : « Le corrigé paie une idée par figure, plus une pour la donnée 1. » Indice : « Combien de figures la question cite-t-elle ? »

**9. `relier`, M (`ctl: lignes`)** · 1,25 pt · sujet « mettre en relation »
- Scène : les trois figures, réduites.
- Texte : « Donnée 1 : les rizières remplacent les marécages. » « Construis la relation, une figure à la fois. »
- Ordre : « les surfaces de rizières augmentent (donnée 1) » → « les rizières donnent 31 % du méthane émis (figure b) » → « le méthane de l'air augmente (figure a) » → « le méthane compte pour 18 % du réchauffement (figure c) » → « donc la riziculture accentue le réchauffement ». Intrus : « donc le méthane est le premier gaz du réchauffement », retour « 18 % contre 49 % pour le CO₂. Relis la figure c. »
- Après : « Chaque maillon vaut 0,25 dans le corrigé. » L'ordre des figures b et a est libre : les deux sont acceptés.

**10. `calculer`, Q numérique** · 0,25 pt · sujet « calculer une émission »
- Scène : le document 2, figure b.
- Texte : « Un hectare de rizière libère en moyenne 0,6 tonne de méthane par an. » « En 1986, le sujet compte 2 000 000 ha. » « Combien de tonnes par an ? »
- Attendu 1 200 000 (tolérance 2 %). Reconnus : 3 333 333 « Tu as divisé. Chaque hectare ajoute 0,6 tonne : on multiplie. » ; 120 000 « C'est le résultat de 1950, avec 200 000 ha. »
- Après : « En 1950 : 120 000 t. Dix fois moins de surface, dix fois moins de méthane. Ces surfaces sont celles du sujet. »

**11. `solutions`, Q** · 0,25 pt · sujet « proposer une solution à partir d'un document »
- Scène : `barres` : sol submergé 700, sol drainé puis irrigué 100 (μmol/m²).
- Texte : « On vide la rizière de son eau, puis on l'irrigue à nouveau. » « Les émissions tombent de 700 à 100. » « Pourquoi ? »
- ✓ « L'air entre dans le sol, et la fermentation s'arrête » : « Oui : tu as coupé la première flèche de la chaîne. C'est une des deux solutions du corrigé. »
- ✗ « L'eau évacuée emporte le méthane avec elle » : « Un peu, peut-être. Mais le sol en refabriquerait aussitôt s'il restait sans air. » Indice : « De quoi les microbes du méthane ont-ils besoin ? »
- ✗ « Le riz pousse moins, donc il émet moins de gaz » : « Le riz n'émet pas ce méthane, et le document ne parle pas de récolte. » Indice : « Qui fabrique le méthane ? »

**12. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · questions 1, 2 et 4, 3,25 pts
- Scène : la copie à gauche, la raison et les points à droite.
- Texte : « La copie de l'exercice, ligne par ligne. » « Avant chaque ligne, dis-toi quelle figure elle lit. »
- Lignes, mot pour mot du corrigé : la description (0,5) ; la relation (1,25) ; les deux calculs (0,5) ; l'explication après 1950 (1). Les questions 3 et 5 ont été faites aux étapes 7 et 11.

### Partie 3. Problème, hypothèse, vérification

**13. `probleme`, Q** · 0,25 pt · sujet « formuler un problème » · tag « Sciences Physiques, 2024 normale »
- Scène : `courbe` : CO₂ émis 25 puis 45 Gt/an, absorbé par l'océan 15 puis 20.
- Texte : « Écart en 1995 : 25 − 15 = 10 Gt/an. En 2015 : 45 − 20 = 25. » « La question 1 demande de *formuler un problème scientifique* sur cet écart. » « Lequel écris-tu ? »
- ✓ « Comment expliquer que cet écart augmente ? » : « Oui : une question, sur ce que montrent les courbes. Le corrigé accepte toute formulation logique. »
- ✗ « L'océan se réchauffe, donc il absorbe mal. » (K11) : « C'est une hypothèse, et une bonne. Le problème est la question à laquelle elle répond. » Indice : « Où est le point d'interrogation ? »
- ✗ « Faut-il arrêter toutes les usines du monde ? » : « C'est une question d'opinion. Les courbes n'y répondent pas. » Indice : « Laquelle peut-on étudier avec des mesures ? »

**14. `ocean`, P**
- Scène : deux verres d'eau, à 0 °C et à 30 °C, sous la même cloche de CO₂.
- Texte : « Le CO₂ de l'air se dissout dans l'eau. » « Deux verres : l'un à 0 °C, l'autre à 30 °C. » « Lequel en dissout le plus ? »
- « L'eau à 30 °C, comme pour le sucre » (K9) : « Le sucre, oui. Un gaz fait l'inverse : une boisson gazeuse tiède perd ses bulles. »
- « L'eau à 0 °C » (`vrai`) : « Oui : 1,2 mol/L contre 0,2 dans le document. Un gaz se dissout mieux dans l'eau froide. »
- « Autant dans les deux : c'est la même eau » : « La même eau, mais pas la même température : le document passe de 1,2 à 0,2 mol/L. »

**15. `boucle`, M (`ctl: lignes`)** · 0,5 pt · sujet « une boucle qui s'aggrave »
- Scène : un cercle vide à quatre places.
- Texte : « Une boucle : la dernière conséquence relance la première cause. » « Construis celle de l'océan. »
- Ordre : « l'air se réchauffe » → « l'océan se réchauffe » → « l'océan dissout moins de CO₂ » → « plus de CO₂ reste dans l'air » → retour. Intrus : « l'océan dissout plus de CO₂ » (K9).
- Après : la chaîne du corrigé, mot pour mot, qui va jusqu'au stockage dans les sédiments.

**16. `hypothese`, Q** · 0,75 pt · sujet « proposer une hypothèse » · tag « Sciences Physiques, 2026 normale »
- Scène : les documents 1 et 2 : la température du sol et la surface dégelée montent ensemble.
- Texte : la question 1, mot pour mot. « Le [[pergelisol|pergélisol]] est un sol gelé toute l'année. Sa surface dégelée augmente. » « Quelle phrase est une hypothèse ? »
- ✓ « Le réchauffement du climat ferait dégeler ce sol » : « Oui : une cause possible, qu'on pourra vérifier. Le corrigé accepte toute hypothèse logique. »
- ✗ « La surface dégelée augmente avec les années » (K11) : « C'est ce que tu observes. Une hypothèse propose une cause. » Indice : « Cette phrase explique-t-elle, ou décrit-elle ? »
- ✗ « Pourquoi la surface dégelée augmente-t-elle ? » (K11) : « C'est le problème. L'hypothèse est une réponse possible. » Indice : « Laquelle de ces phrases répond à la question *pourquoi* ? »

**17. `rappel`, Q** · sujet « des gaz qui réchauffent »
- Scène : un marais, le sol, le ciel ; aucune flèche.
- Texte : « Pause. Sans regarder en arrière. » « Une région se couvre de marais. Du méthane monte dans l'air. » « Comment ce méthane réchauffe-t-il le sol ? »
- ✓ « Il absorbe des infrarouges émis par le sol » : « Oui, et il en renvoie une partie vers le bas. »
- ✗ « Il laisse entrer davantage d'ultraviolets » (K1) : « Le méthane n'ouvre rien vers le ciel. Il retient ce qui repart du sol. » Indice : « Quel rayonnement un sol chaud émet-il ? »
- ✗ « Il brûle au contact du dioxygène de l'air » : « Il brûle si on l'allume. Dans l'air, il ne brûle pas tout seul. » Indice : « Que mesurait Tyndall au bout de son tube ? »

**18. `verifier`, Q** · 0,25 pt · sujet « vérifier une hypothèse »
- Scène : les documents 3 et 4 de 2026 N ; l'hypothèse de l'étape 16 épinglée en haut.
- Texte : « Température de l'Arctique : −1,5 °C de 1940 à 1980, puis +3 °C de 1980 à 2020. » « Le sol dégèle dans la même période. » « Comment finis-tu ta réponse ? »
- ✓ « L'hypothèse est vérifiée : le climat se réchauffe quand le sol dégèle » : « Oui : tu reprends ton hypothèse, et la donnée qui la soutient. »
- ✗ « L'Arctique s'est réchauffé de 3 °C, donc le climat change vite » (K11) : « La donnée est bonne. Il manque le retour à ton hypothèse. » Indice : « Que demande la question à propos de ton hypothèse ? »
- ✗ « L'hypothèse est peut-être vraie : il faudrait encore d'autres mesures » : « Un scientifique dirait cela, oui. Mais le sujet te donne des mesures : dis ce qu'elles montrent. » Indice : « Ces données vont-elles dans le sens de ton hypothèse ? »

**19. `amplifie`, M (`ctl: lignes`)** · 1 pt · sujet « une amplification »
- Scène : un cercle vide à cinq places.
- Texte : la question 3, mot pour mot. « Le sol gelé contient des restes de plantes. » « Construis la boucle, comme pour l'océan. »
- Ordre : « le climat se réchauffe » → « le pergélisol dégèle » → « la matière organique du sol devient accessible aux microbes » → « les microbes libèrent CO₂ et CH₄ » → « ces gaz retiennent plus de chaleur » → retour.
- Intrus : « le sol dégelé absorbe le CO₂ de l'air », retour « Alors le réchauffement ralentirait. Le document montre des émissions qui montent. »
- Après : la chaîne du corrigé, mot pour mot.

### Partie 4. L'ozone et la pluie

**20. `chlore`, P**
- Scène : une molécule d'ozone, un atome de chlore.
- Texte : « En haute altitude, l'ozone filtre les ultraviolets. » « Des gaz de réfrigérateurs, les [[cfc|CFC]], y libèrent du chlore. » « Combien de molécules d'ozone un seul atome de chlore peut-il détruire ? »
- « Une seule, puis il est usé » : « Ce serait vrai s'il restait accroché. Il se libère, et recommence. »
- « Une centaine, puis il disparaît » : « Tu as deviné qu'il ressert. C'est encore mille fois plus. »
- « Au moins cent mille » (`vrai`) : « Oui. Il ressort intact de chaque destruction. »

**21. `cycle`, Q** · 0,5 pt · sujet « le danger du chlore » · tag « Sciences Physiques, 2020 rattrapage »
- Scène : les deux réactions du document 3 : Cl + O₃ → ClO + O₂ ; ClO + O → Cl + O₂.
- Texte : « Montrez la dangerosité du chlore sur l'ozone stratosphérique. » (citation) « Regarde ce qui entre et ce qui sort. » « Que montrent ces deux réactions ? »
- ✓ « Le chlore détruit l'ozone, puis il est libéré » : « Oui : il est prêt pour un nouveau cycle. Les deux idées valent 0,25 chacune. »
- ✗ « Le chlore détruit l'ozone, puis il est consommé » : « Regarde la fin de la seconde réaction : Cl est de retour. » Indice : « Où retrouves-tu Cl ? »
- ✗ « Le chlore produit du dioxygène, donc il est utile » : « Il en produit, en détruisant l'ozone qui nous protège. » Indice : « Que devient O₃ ? »

**22. `deux-ozones`, Q** · sujet « deux ozones »
- Scène : une coupe de l'air, du sol à 50 km ; aucun jugement.
- Texte : « L'été, en ville, on respire aussi de l'ozone. » « Il se forme près du sol, avec les gaz des voitures et la lumière. » « Est-ce une bonne nouvelle ? »
- ✓ « Non : ici, il irrite les poumons et retient la chaleur » : « Oui : le même gaz protège là-haut et pollue ici. En 2025, l'item « gaz à effet de serre résultant de la pollution de l'air » est *vrai*. »
- ✗ « Oui : il monte ensuite et répare le trou d'ozone » (K10) : « Il réagit et disparaît bien avant d'y arriver. » Indice : « À quelle altitude est la couche d'ozone ? »
- ✗ « Oui : il nous protège des ultraviolets en ville » (K10) : « Le filtre est là-haut. Près du sol, on respire surtout un polluant. » Indice : « Où se trouve cet ozone par rapport à ton nez ? »

**23. `pluies`, Q** · sujet « les pluies acides »
- Scène : une usine à charbon, un nuage, une forêt.
- Texte : « Une centrale brûle du charbon qui contient du soufre. » « Plus loin, sous le vent, la pluie est acide. » « Quels gaz en sont la cause ? »
- ✓ « Les oxydes de soufre et d'azote » : « Oui : dans l'eau du nuage, ils donnent des acides. C'est l'item de 2016, *vrai*. »
- ✗ « Les CFC, qui libèrent du chlore » (K2) : « Eux attaquent l'ozone. En 2019, cette phrase est *fausse*. » Indice : « Que contient ce charbon ? »
- ✗ « Le méthane et la vapeur d'eau » (K2) : « Eux retiennent des infrarouges. Ils ne rendent pas la pluie acide à ce point. » Indice : « Quel mot du texte ressemble au nom d'un acide ? »

### Partie 5. L'atome

**24. `irradie`, P**
- Scène : une fraise sous une source, dans une boîte fermée.
- Texte : « Pour tuer les microbes, on expose des fraises à un rayonnement, puis on les retire. » « On les pose devant un compteur de radioactivité. » « Que mesure-t-il ? »
- « Beaucoup : elles sont devenues radioactives » (K4) : « Être éclairé par une lampe ne transforme pas en lampe. Le rayonnement est passé, la source est restée. »
- « Rien de plus que pour des fraises ordinaires » (`vrai`) : « Oui : elles ont reçu un rayonnement, elles n'ont pas reçu de matière radioactive. »
- « Un peu, puis de moins en moins chaque jour » (K4) : « Ce serait le cas si de la matière radioactive était posée dessus. »
- Après : « Recevoir un rayonnement : [[irradiation|irradiation]]. Porter ou avaler de la matière radioactive : [[contamination|contamination]]. »

**25. `iode`, Q** · sujet « de l'accident à la santé »
- Scène : une centrale, une prairie, une vache, un verre de lait ; aucune flèche.
- Texte : « En 1986, l'accident de Tchernobyl disperse de l'iode radioactif. » « La thyroïde, dans le cou, capte l'iode. » « Comment des enfants ont-ils été touchés loin de la centrale ? »
- ✓ « L'iode est tombé sur l'herbe, puis passé dans le lait » : « Oui : contamination, par la chaîne alimentaire. Interdire ce lait à temps protège : c'est une mesure. »
- ✗ « Le rayonnement de la centrale a voyagé jusqu'à eux » (K4) : « À cette distance, il est arrêté bien avant. C'est la matière qui a voyagé. » Indice : « Qu'est-ce que le vent peut transporter ? »
- ✗ « Les enfants sont devenus une source pour les autres » (K4) : « Ce n'est pas la voie principale. Cherche ce qu'ils ont avalé. » Indice : « Que mange une vache ? »

**26. `demi-vie`, Q** · sujet « ce qui reste »
- Scène : `decroit` : 80 noyaux au départ, axe en demi-vies, courbe non tracée.
- Texte : « Le césium 137 a une [[demi-vie|demi-vie]] de 30 ans. » « On part d'une quantité donnée. » « Que reste-t-il après 60 ans ? »
- ✓ « Un quart » : « Oui : la moitié, puis la moitié de la moitié. »
- ✗ « Rien » (K5) : « Deux moitiés ne se retirent pas du même tas : la seconde se prend sur ce qui reste. » Indice : « Combien en reste-t-il après 30 ans ? »
- ✗ « La moitié » : « C'est ce qui reste après 30 ans. Il s'en passe encore 30. » Indice : « Combien de demi-vies dans 60 ans ? »
- Après : l'item 2019 R, III-4, *faux* au corrigé.

**27. `dechets`, Q** · sujet « le problème des déchets nucléaires »
- Scène : trois fûts : iode 131, 8 jours ; césium 137, 30 ans ; plutonium 239, 24 100 ans.
- Texte : « Trois déchets, trois demi-vies. » « On les garde 300 ans dans un bâtiment surveillé. » « Lequel pose encore un problème entier après ce temps ? »
- ✓ « Le plutonium 239 » : « Oui : il en reste 99 %. Comment isoler un déchet plus longtemps que toute l'histoire écrite ? C'est la [[dechets-nucleaires|problématique]] à poser. »
- ✗ « Le césium 137 » : « 300 ans, c'est dix demi-vies : il en reste environ un millième. » Indice : « Combien de fois 30 dans 300 ? »
- ✗ « L'iode 131 » : « Huit jours de demi-vie : en un an, il a pratiquement disparu. » Indice : « Laquelle des trois durées est la plus longue ? »
- Après : « On classe ces déchets par activité et par durée de vie : l'item de 2025 est *vrai*. »

**28. `sources`, Q** · sujet « classer les énergies »
- Scène : cinq vignettes : gaz naturel, charbon, vent, chaleur de la Terre, uranium.
- Texte : « Fossile, renouvelable, ou ni l'un ni l'autre ? » « Cherche la phrase juste. »
- ✓ « L'uranium n'est ni fossile ni renouvelable » : « Oui : c'est un minerai, en quantité limitée. En 2023, « une centrale nucléaire nécessite un carburant fossile » est *faux*. »
- ✗ « Le gaz naturel est une énergie renouvelable » (K7) : « *Naturel* ne veut pas dire renouvelable. Il a mis des millions d'années à se former. » Indice : « Combien de temps pour refaire du gaz ? »
- ✗ « La chaleur de la Terre est une énergie fossile » (K7) : « Rien n'est brûlé : c'est la géothermie, une énergie renouvelable. » Indice : « Y a-t-il une combustion ? »

**29. `balance`, M (`ctl: schema`, ranger)** · 1 pt · sujet « avantages et dangers » · tag « Sciences Physiques, 2021 rattrapage »
- Scène : une balance vide, six cartes mêlées.
- Texte : la question V, mot pour mot. « Range chaque carte du bon côté. »
- Avantages : « l'électricité produite sans CO₂ à la centrale », « des usages en médecine », « la stérilisation d'aliments ». Dangers : « les fuites radioactives lors d'un accident », « des déchets actifs très longtemps », « l'eau réchauffée autour des centrales ».
- Erreur : CO₂ côté danger (K7), « La centrale ne brûle rien. Que rejette une combustion ? »
- Après : le corrigé, mot pour mot : deux avantages et deux dangers suffisent (0,5 + 0,5). « La question limite aux usages *pour produire l'énergie* : médecine et aliments servent dans une autre question, celle de 2016. »

### Partie 6. Au bac : à toi

**30. `bac-nucleaire`, Q** · question 3, 1 pt · sujet « déduire des effets » · tag « Sciences Physiques, 2017 rattrapage »
- Scène : le document 3, figures a et b.
- Texte : la question 3, mot pour mot. « Figure a : des rejets d'iode et de césium. Figure b : des cancers et des décès estimés. » « Quelle réponse utilise les deux ? »
- ✓ « Un accident libère de l'iode et du césium → pollution, cancers et décès » : « Oui : environnement et santé, reliés par la même cause. »
- ✗ « Un accident provoque des cancers, dont beaucoup sont mortels » : « C'est la figure b seule. D'où viennent ces cancers ? » Indice : « Que dit la figure a ? »
- ✗ « Un accident libère 4260 PBq d'iode à Tchernobyl et 408 à Fukushima » : « Ce sont des valeurs lues. Dis leurs effets. » Indice : « Quel mot de la question parle de conséquences ? »
- Après : la ligne du corrigé, mot pour mot. « Ces nombres sont des estimations du sujet ; d'autres études en donnent de différents. »

**31. `opinion`, Q** · question 3, 1,5 pt · sujet « justifier une opinion » · tag « Sciences Physiques, 2020 rattrapage »
- Scène : le document 4 (CFC : 450 en 1995, 120 en 2004) et le document 5 (produits de remplacement).
- Texte : la question 3, mot pour mot. « Écris ta réponse sur une feuille. » « Laquelle prend tous les points ? »
- ✓ « Efficace : les CFC baissent de 450 à 120, et leurs remplaçants détruisent peu l'ozone » : « Oui : 0,5 pour l'opinion, 0,5 pour chaque document. »
- ✗ « Efficace : il faut protéger la planète, et tous les pays doivent faire des efforts » (K8) : « L'opinion est claire. Aucun document ne la soutient : tu perds les deux tiers. » Indice : « Combien de documents la question cite-t-elle ? »
- ✗ « Les CFC baissent de 450 à 120, et leurs remplaçants durent de 1,6 à 28 ans » (K8) : « Les données y sont. Mais que penses-tu de la décision ? » Indice : « Quel mot dit ton avis ? »

**32. `seul-opinion`, écrire puis comparer** · question 4, 1 pt · tag « Sciences Physiques, 2017 rattrapage »
- Scène : les documents 1 à 3 de 2017 R.
- Texte : la question 4, mot pour mot. « Écris ton opinion sur une feuille. Le corrigé accepte les deux positions, si elles sont justifiées. » « Coche ce que ta réponse contient. »
- Liste à cocher : « mon avis, en une phrase » ; « une donnée sur le CO₂ ou les énergies renouvelables » ; « une donnée sur le risque nucléaire » ; « un mot de liaison : *car*, *donc*, *mais* ». Il manque une case : « Ajoute-la à ta copie avant de continuer. »
- Après : la réponse du corrigé, mot pour mot, précédée de « Un exemple, pas la seule réponse ».

**33. `mesures`, Q** · 1 pt · sujet « réduire l'effet du CO₂ » · tag « Sciences Physiques, 2025 rattrapage »
- Scène : aucune.
- Texte : « Citer deux solutions permettant de réduire l'impact de la pollution par le CO2 sur l'environnement. » (citation) « Une solution agit sur la source, ou sur ce qui absorbe. » « Quelle paire convient ? »
- ✓ « Des énergies renouvelables, et des arbres plantés » : « Oui : moins d'émissions, plus d'absorption. Ce sont les deux exemples du corrigé. »
- ✗ « L'interdiction des CFC, et des filtres à soufre » (K2) : « Utile contre le trou d'ozone et les pluies acides. La question parle du CO₂. » Indice : « D'où vient le CO₂ ? »
- ✗ « Du gaz naturel à la place du vent, et moins de forêts » (K7) : « Le gaz rejette du CO₂ en brûlant, et les arbres en absorbent. C'est l'inverse qu'il faut. » Indice : « Qui absorbe du CO₂ dans la nature ? »

### Partie 7. Bilan

**34. `fin`**
- Quatre lignes : « Effet de serre : des infrarouges du sol, retenus par des gaz. » · « Ozone d'en haut : un filtre à ultraviolets. » · « Une boucle : la conséquence relance la cause. » · « Une demi-vie : la moitié de ce qui reste. »
- Les gestes : « Plusieurs figures : trouve le maillon commun. Problème : une question. Hypothèse : une cause possible. Opinion : un avis et deux données. » Puis « piège → exercice » (§6).

## 6. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| K1 | L'effet de serre vient de l'absorption des ultraviolets | `rayons` | `ordre`, `rappel` | G1 |
| K2 | Effet de serre, trou d'ozone et pluies acides, c'est la même chose | `ozone-ou-serre` | `pluies`, `mesures` | G4 |
| K3 | L'effet de serre est une pollution | `gelee` | `regler` | G1 |
| K4 | Un aliment irradié devient radioactif ; irradiation et contamination, c'est pareil | `irradie` | `iode` | G5 |
| K5 | Après deux demi-vies, il ne reste rien | `demi-vie` | | G5 |
| K7 | *Naturel* veut dire renouvelable ; l'uranium est un combustible fossile, il rejette du CO₂ | `sources` | `balance`, `mesures` | G4 |
| K8 | Une opinion sans données, ou des données sans opinion | `opinion` | `seul-opinion` | G6 |
| K9 | Un gaz se dissout mieux dans l'eau chaude | `ocean` | `boucle` | G3 |
| K10 | L'ozone est toujours bon | `deux-ozones` | | G4 |
| K11 | Problème, hypothèse, observation : mêmes phrases | `hypothese` | `probleme`, `verifier` | G3 |

K6 (« toute radioactivité est artificielle ») est dans la bible (M3) et reste hors du fil : aucun sujet ne la touche ; une phrase dans la fiche `radioactivite-naturelle`, avec Oklo. « Une centrale peut exploser comme une bombe » : dehors, **[À VÉRIFIER]** dans la bible.

## 7. Histoire : une place, à prédire

**Tyndall, 1859** (`tyndall`). Il mesure ce que chaque gaz laisse passer d'un rayonnement de chaleur : azote et oxygène presque tout, vapeur d'eau et CO₂ bien moins. [S : [NASA Earth Observatory](https://earthobservatory.nasa.gov/features/Tyndall)]
- Ne pas écrire « le premier » : Eunice Foote a publié en 1856 une expérience de CO₂ chauffé au Soleil. [S : [Royal Institution](https://www.rigb.org/)]
- Tyndall trouve la vapeur d'eau plus importante que le CO₂ : ne pas les donner à égalité.
- L'ozone (Molina et Rowland, 1974) reste une fiche : son pari est dans `chlore`, sans nom ni date.

## 8. Faits et sources

| Fait | Étape | Source |
|---|---|---|
| −18 °C sans atmosphère, 15 °C observés | `gelee` | [S : [CEA](https://www.cea.fr/multimedia/Documents/publications/clefs-cea/archives/fr/clefs200857memoA.pdf)] |
| Modèle à une couche, a = 0,78 pour 288 K | `regler` | [S : [Idealized greenhouse model](https://en.wikipedia.org/wiki/Idealized_greenhouse_model), [Penn State](https://courses.ems.psu.edu/meteo469/node/198)] ; recalculé |
| Effet de serre et ozone : deux phénomènes | `ozone-ou-serre` | [S : [NOAA, questions sur l'ozone](https://csl.noaa.gov/)] |
| Un atome de chlore détruit au moins 100 000 molécules d'ozone | `chlore` | [S : [gouvernement du Canada](https://www.canada.ca/)] ; page exacte à remettre |
| Ozone près du sol : gaz d'échappement et lumière | `deux-ozones` | [S : travaux de Haagen-Smit, 1952, [Caltech](https://www.caltech.edu/)] ; sujets 2021 R, 2025 R. « Irrite les poumons » : **[À VÉRIFIER]**, source à nommer |
| Pluies acides : SO₂ et NOx | `pluies` | [V : [EPA](https://www.epa.gov/acidrain)] ; 2016 R, IV-3 |
| Un aliment irradié ne devient pas radioactif | `irradie` | [S : CORDIS ; OMS, dose jusqu'à 10 kGy, énergie limitée] |
| Iode 131, 8 jours ; césium 137, 30 ans | `demi-vie`, `dechets` | [S : fiches IRSN] |
| Plutonium 239, 24 100 ans | `dechets` | [S : CEA] ; reste après 300 ans : 2^(−300/24 100) = 0,991 |
| Lait contaminé, thyroïde, enfants | `iode` | [S : [ministère japonais de l'Environnement](https://www.env.go.jp/en/), d'après l'UNSCEAR ; ASNR 2021] |
| Classement par activité et durée de vie | `dechets` | 2025 R, IV-4 ; [S : Andra] |
| Électricité nucléaire : presque pas de CO₂ | `balance` | corrigé 2021 R ; [S : médiane GIEC 2014, 12 g/kWh contre 820 pour le charbon, [synthèse EPR2](https://debatpublic.fr/sites/default/files/2024-10/Synthese-Intensite-carbone-de-l-EPR2.pdf)] |
| CO₂ dissous selon la température | `ocean` | Donnée du sujet 2024 N |
| Rizières, 200 000 et 2 000 000 ha | `calculer` | Donnée du sujet 2022 N, invraisemblable à l'échelle du monde : dire « le sujet compte » |

## 9. Sujets du bac utilisés

| Sujet | Rôle | État |
|---|---|---|
| 2022 N, exercice 2 | exemple commenté, entier (`riziere` à `bac-copie`) | extrait lu une fois |
| 2024 N, exercice 3, Q1 et Q3 | `probleme`, `ocean`, `boucle` | relu |
| 2026 N, exercice 3 | l'élève construit (`hypothese`, `verifier`, `amplifie`) | extrait lu une fois, image |
| 2020 R, exercice 4 | `cycle`, `opinion` | extrait lu une fois |
| 2017 R, exercice 4, Q3 et Q4 | `bac-nucleaire`, `seul-opinion` | extrait lu une fois |
| 2021 R, V ; 2025 R, II | `balance`, `mesures` | 2021 R relu ; 2025 R lu une fois |

## 10. Fiches de glossaire

`effet-serre` (définition 2024 N, I-4, mot pour mot), `gaz-serre`, `infrarouge`, `methanogene`, `methanotrophe`, `pergelisol`, `cfc`, `trou-ozone` (corrigé 2021 R), `ozone-tropospherique`, `pluie-acide`, `irradiation`, `contamination`, `demi-vie` (renvoi à la leçon de physique), `dechets-nucleaires`, `energie-renouvelable` (corrigé 2020 N), `geothermie`, `radioactivite-naturelle`, `captage` (2024 N).

## 11. Gabarits d'exercices (`exercices/climat.js`)

| Gabarit | Niv. | Capacité | Donné et demandé | Leurres (conception) |
|---|---|---|---|---|
| G1 `effet-serre` | 1 | 3.2.2 | Une atmosphère, un gaz ajouté ou retiré, ou trois tubes de gaz. Le rayonnement, le sens de la température, l'ordre des évènements | ultraviolets (K1) ; « pollution » (K3) ; diazote |
| G2 `relier-figures` | 2 | 3.2.2, 3.2.3, 3.2.6 | Une activité, trois petits documents (part des sources, évolution, part au réchauffement), valeurs tirées. Le maillon commun, une émission (2 %), la relation complète, la mesure qui coupe la chaîne | premier gaz au lieu du bon ; division ; une seule figure |
| G3 `probleme-hypothese` | 2 | 3.2.1, 3.2.3 | Deux courbes et une troisième donnée. L'écart (nombre), le problème, l'hypothèse, la phrase de vérification | observation, hypothèse et problème échangés (K11) ; gaz et eau chaude (K9) |
| G4 `quel-gaz` | 1 | 3.2.4, 3.2.6 | Un phénomène ou une mesure (serre, ozone d'en haut, ozone du sol, pluie acide). Le gaz, le rayonnement, la mesure adaptée | gaz d'un autre phénomène (K2, K10) ; gaz naturel dit renouvelable (K7) |
| G5 `atome` | 2 | 3.3.1 à 3.3.5, 3.3.7 | Un isotope et une durée (1 à 6 demi-vies) ; une situation (exposé, contaminé) ; une fuite. La fraction qui reste ; irradiation ou contamination ; la mesure de protection | « rien » (K5) ; fraction d'un rang de trop ; « devient radioactif » (K4) |
| G6 `opinion` | 3 | 3.2.5, 3.3.5, 3.3.6 | Deux documents tirés, une décision. La réponse complète parmi trois ; puis écrire et cocher | avis sans donnée, donnée sans avis (K8) ; les deux avis possibles sont acceptés |
| G7 `partie-un` | 1 | 3.2, 3.3 | Items officiels : 2016 R I, II-1, III-2, IV ; 2019 R II-1, II-4, III-2 à 4 ; 2020 N I, II-3 ; 2021 R I, III-3, III-4, V ; 2023 N I, II, III-1, III-2 ; 2024 N I-4 ; 2024 R III-1, III-4 ; 2025 R II, IV-1, IV-4. Définitions écrites, puis comparées | ceux des sujets |
| G8 `ozone-2020` | 3 | 3.2.2, 3.2.4 | Forme 2020 R, questions 1 et 2 : une courbe d'ozone, une courbe de ClO, deux réactions | lecture d'un seul des deux axes ; chlore dit consommé |

## 12. Points de science à surveiller

| Point | Ce que fait la leçon |
|---|---|
| 2020 N, II-3 : les gaz bloquent le « rayonnement solaire » | Donner la réponse officielle, dire « infrarouge » |
| 2016 R, corrigé : effet de serre « phénomène naturel qui aboutit au réchauffement de la terre » | Compatible avec la leçon ; préférer la définition 2024 N |
| 2023 N, II-2 : l'usage médical « constitue une source de pollution radioactive » | Réponse officielle : vrai. En exercice, avec sa raison (déchets à gérer) |
| 2019 R, II-4 : déchets « type B », « faible activité » | La classification française dit moyenne activité à vie longue. Garder la réponse officielle en exercice, hors du fil |
| 2021 R, III-3 : la demi-vie « utilisée pour la datation absolue des fossiles » | Réponse officielle ; le verbe exact se dit « des roches et des restes » : en fiche |
| Le méthane « se transforme en CO₂ » (2026 N) | Des microbes l'oxydent là où il y a du dioxygène. Un CO₂ réchauffe moins qu'un CH₄ : ne pas le poser en question |
| 2017 R : 4260 PBq d'iode, décès estimés | Données du sujet. L'UNSCEAR (2000) retient 1760 PBq d'iode 131. Aucun nombre de morts dans nos propres phrases |
| Nucléaire et climat | Ni pour, ni contre : le corrigé 2017 R cite le nucléaire parmi les mesures (question 1b) **et** ses dangers (question 3) |

## 13. Décidé, défauts à éviter

Décidé : le nucléaire dans la leçon du climat, parce que 2017 R les joint et que 3.3 seul ne remplit pas une leçon (un tiers d'exercice en 22 sessions) ; la demi-vie empruntée à la physique ; l'opinion apprise sur l'ozone, puis faite seul sur le nucléaire.
Défauts à éviter : nommer « infrarouge » avant `rayons` ailleurs que dans le retour de `tyndall` ; donner un avis de l'auteur sur le nucléaire ; lire le modèle `serre` comme une prévision ; faire du sort des enfants de Tchernobyl un effet dramatique.

## 14. Reste à vérifier

- Second lecteur sur 2017 R, 2020 R, 2022 N, 2026 N ; documents 1 et 2 de 2026 N lus sur image.
- Adresses exactes des pages pour l'ozone (Canada, NOAA), l'IRSN, le CEA et CORDIS : seules les racines des sites sont notées ici.
- L'effet des rayonnements sur l'ADN n'est pas écrit dans la leçon : à sourcer avant de l'ajouter **[À VÉRIFIER]**.

**Fichiers à déclarer** (kit 08) : les mêmes que pour `cycles` (`cycles-de-developpement.md`, fin du §14), avec `climat`.
