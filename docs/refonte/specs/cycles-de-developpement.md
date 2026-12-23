# Cycles de développement et cycles chromosomiques : plan v3 (`cycles`, SM-A)

> **Statut : plan à relire, rien n'est construit (23 décembre).** Les textes d'écran sont des propositions à polir ; les
> citations du bac, les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée (page web ou image du sujet) ; [S] source secondaire ou lue par
> extraits ; [L] légende. « Déduit » : vient de nous, aucun corrigé ne l'imprime.
>
> **Pourquoi cette leçon.** 15 des 22 sujets SM-A de 2016 à 2026 ont un exercice de cycle en Partie II, et rien ne
> l'enseigne. Elle mène droit à la copie : « Réalisez le cycle chromosomique … et déduisez son type ».
>
> **Source unique des sujets :** `docs/sujets/svt/cycles-de-developpement.md`. les six exercices (2026 N, 2025 N, 2023 R,
> 2022 R, 2021 N, 2018 N) sont passés au second lecteur le 23 décembre.

**30 étapes**, le rappel en 11ᵉ (37 %). Si le propriétaire veut plus court : §12, point 5.

## 1. Ce que demande le cadre

| Capacité (texte exact, `docs/referentiel/svt-sma.yaml`, cadre p. 5) | Connaissance |
|---|---|
| `svt-sma 1.1.3` « Analyser des données relatives aux cycles de développement » | « Cycles de développement et cycles chromosomiques. » |
| `svt-sma 1.1.5` « Réaliser des schémas en relation avec les phases de la méiose, les cycles de développement et les cycles chromosomiques. » (ici : les deux derniers) | la même |

**Déjà couvert par `meiose`, à ne pas refaire :** les phases, 2n et n, haploïde et diploïde, la fécondation qui additionne deux
lots, « Méiose et fécondation alternent » (étape `v-cycle`), l'exercice `cycle-caryotype` (n + n = 2n). La leçon reprend ses
mots : « 2n devient n », « les deux lots s'ajoutent », « gamète », « cellule-œuf ». Le mot « zygote », celui des
corrigés, est donné comme synonyme à `deux-evenements`.

**Hors périmètre :** les stades cachés des organismes réels (deux noyaux séparés, spores en 2n), les noms d'organes, sauf
cités par un sujet, et les croisements qui suivent dans les mêmes exercices.

## 2. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** La poussière du dos d'une fougère ne donne pas une petite fougère feuillée, mais une petite lame verte.
2. **Compter.** La lame a beaucoup de cellules, toutes en n. On peut donc avoir un corps en n.
3. **Deux événements.** Sur tout le trajet, le nombre ne change que deux fois : à la méiose, à la fécondation.
4. **La roue.** On ferme la boucle. Une seule chose reste libre : la place de la méiose entre deux fécondations.
5. **Trois vies.** Méiose juste avant la fécondation (l'Homme), loin d'elle (la fougère), juste après (la tavelure).
6. **Les types.** Leur nom dit quelle phase est vécue : haplo, diplo, ou les deux.
7. **Les mots.** Spore et gamète, d'après ce que la cellule fait. La méiose ne donne pas toujours des gamètes. Pause.
   Puis sporophyte et gamétophyte, d'après ce que l'organisme produit.
8. **Le dessin.** Cycle de développement ou chromosomique ; les symboles des corrigés ; les deux méioses du diplophasique.
9. **La copie.** Trouver la méiose que l'énoncé ne donne pas ; justifier ; dessiner ; nommer le type.

## 3. Nom, titres, parties

Un titre ne donne jamais la réponse de l'étape qui le suit.

| Élément | Texte |
|---|---|
| Nom de code, place | `cycles` ; dans `pilotes.ts`, entre `meiose` et `transmission` ; `filieres: ["sm-a"]`, comme `biometrie` |
| Titre à l'écran | « La poussière de la fougère » |
| Titre au catalogue | « Cycles de développement et cycles chromosomiques (SM-A) » |
| `pourquoi` (4 lignes) | « **Une poussière à semer.** Tu paries sur ce qui pousse. » · « **Une roue à régler.** Tu déplaces la méiose, et tu regardes ce qui change. » · « **Des mots à trier.** Tu les gagnes un par un, après l'idée. » · « **La rigueur du bac.** Trois exercices réels de SM-A, avec le barème des corrigés. » |

`BEATS` : 0 « Une poussière à semer » (1 à 3) · 1 « La roue » (4 à 8) · 2 « Les mots » (9 à 13, la pause en 11) · 3 « Le dessin »
(14 à 17) · 4 « Au bac : un exemple » (18 à 22) · 5 « Au bac : à toi » (23 à 27) · 6 « Bilan » (28 à 30).

## 4. La figure-clé : la roue

**Pas un type de scène nouveau.** `roue` réunit deux modèles existants, copiés dans les fichiers de la leçon :

| Repris de | Quoi |
|---|---|
| `schema`, `meiose-scenes-c.js` ; contrôle `ctl: schema`, `meiose-moteur.js` | repères numérotés, légendes à choisir, légende fausse grisée avec un indice |
| `sarcomere`, `muscle-scenes-b.js` ; curseur `type="range"` et boutons + / −, `muscle-moteur.js` | figure calculée à partir d'un seul paramètre continu |
| `quiz`, `bac`, `end` de `meiose` | rien ne change, sauf le contenu |

**Ce qu'elle dessine**, d'après les corrigés (synthèse « La figure attendue »). Un cercle lu dans le sens des aiguilles d'une
montre. La fécondation est fixe, à droite (0°). Trait **simple** : n. Trait **double** : 2n. Méiose : deux barres courtes
parallèles, puis un éventail de quatre branches. Fécondation : une barre où arrivent deux traits simples ; dessous, un petit
cercle, la cellule-œuf. Un second arc, dehors, apporte le second gamète.

| Paramètre | Sens |
|---|---|
| `m`, de 0,08 à 0,92 | part du cercle en trait double, donc place de la méiose : angle = 360° × m. 0,1 : juste sous la fécondation (2018 N) ; 0,5 : à gauche (2025 N, 2026 N) ; 0,9 : en haut à droite (2023 R) |
| `ouv`, 0 à 1 | 0 : la chaîne à plat ; 1 : la boucle fermée |
| `trait`, 0 à 1 | 0 : tout en gris, un seul trait ; 1 : simples et doubles visibles |
| `ext`, 0 à 1 | le court arc double du second parent et sa propre méiose, pour le diplophasique (2023 R) |
| `et` ; `rep`, `pl` | étiquettes montrées ; repères et légendes posées |

**Règles de la figure**
- La longueur d'un arc dit « ce qui est vécu dans cette phase », pas une durée mesurée. Le dire une fois, à `glisser`.
- Entre les trois zones (m ≤ 0,2 ; 0,35 à 0,65 ; ≥ 0,8), aucun nom ne s'affiche.
- Un seul rouge : l'élément en question à cette étape, jamais une des phases. Dans `meiose`, le rouge est le chromosome du
  père ; ici aucun chromosome n'est dessiné, donc pas de conflit. L'encre pour tout le reste.
- Avant une question : `trait: 0` si la réponse est n ou 2n ; pas d'étiquette « Méiose » si la réponse est sa place.
  L'`aria-label` et l'`aria-valuetext` du curseur ne nomment ni le type ni la phase.
- Quatre branches, toujours : c'est le symbole des corrigés. Ne jamais écrire « quatre gamètes » ni « quatre spores » à côté (§11).
- À 390 px : texte ≥ 11 px, quatre étiquettes au plus autour du cercle ; au-delà, repères numérotés et clé dessous.
- Rien ne démarre seul. Mouvement réduit : la figure passe à l'état final.

**Version sans curseur, si le curseur coûte trop.** À `glisser`, trois boutons « Place 1 / 2 / 3 » (modèle `ctl: orient`)
posent m = 0,1, 0,5 ou 0,9. Toutes les autres étapes sont inchangées : elles n'emploient que des valeurs fixes de `m`.

**Outils** (`cycles-outils.js`), seule source de toute réponse, dans la leçon et les exercices :

```js
// un cycle : la suite des stades à partir de la cellule-œuf, et ce qui mène à chacun
{ stades: [{ nom, corps: true | false }], liens: ["mitoses" | "meiose" | "fecondation"], n }
phases(c)   // "2n" ou "n" pour chaque stade : 2n après la fécondation, n après la méiose, gardé par les mitoses
type(c)     // corps en 2n et en n : haplodiplo ; en 2n seulement : diplo ; en n seulement : haplo
role(c, i)  // "sporogene", "gametogene" ou null, d'après ce que le stade produit
```

Au chargement, le fichier lève une erreur si un cycle n'a pas exactement une place de méiose et une fécondation, ou si *Allomyces*,
*Coelomomyces*, *Antithamnion*, *Venturia* et *Helix pomatia* ne redonnent pas le type de leur corrigé.

## 5. Les 30 étapes

P = pari sans option marquée (`BET`) ; Q = question (`VF`, second essai après l'indice) ; M = manipulation (`ctl` + `need`). ✓ la
bonne ; C1 à C9 : la conception du leurre (§6). La dernière phrase du texte est la phrase `fort`.

### Partie 0. Une poussière à semer

**1. `semis`, P (P1)** · tag « Berlin, 1847 »
- Texte : « Sous les feuilles d'une fougère, il y a une poussière brune. » « Un naturaliste, Leszczyc-Sumiński, la sème et regarde
  au microscope. » « Que donne un grain, seul, sur un sol humide ? »
- Avant : la feuille vue de dos, un grain agrandi, un sol vide.
- « Une petite fougère, avec tige et feuilles » (C1, le grain pris pour une graine) : « Tu as pensé à une graine. Il pousse autre
  chose : une petite lame verte, sans tige ni feuilles. »
- « Rien, s'il ne rencontre pas un autre grain » (C1) : « Tu as pensé à un gamète, qui doit s'unir à un autre. Ce grain germe
  seul : il donne une petite lame verte. »
- « Une petite plante très différente de la fougère » : « C'est ce qu'on voit : une petite lame verte en forme de cœur, sans tige
  ni feuilles. »
- Après : la lame pousse. Suite : « Pourtant, une fougère naîtra de cette lame. »

**2. `lame`, Q** · sujet « un corps en n »
- Texte : « La fougère a des cellules à 2n chromosomes. » « Le grain, lui, est né d'une méiose. Il se divise ensuite par mitoses,
  et donne la lame. » « Que contiennent les cellules de la lame ? »
- Avant : grain → lame, sans n ni 2n sur le dessin.
- ✓ « n chromosomes » : « Oui : la mitose garde le nombre. Un corps de nombreuses cellules peut être tout entier en n. »
- ✗ « 2n chromosomes » (C4) : « Tu as lié "beaucoup de cellules" à "2n". Le grain a n chromosomes, et la mitose garde ce
  nombre. » Indice : « Combien de chromosomes a le grain, juste après la méiose ? »
- ✗ « n, puis 2n en grandissant » (C6) : « Tu as fait doubler le nombre en grandissant. Seule une fécondation ajoute un second
  lot. » Indice : « La mitose change-t-elle le nombre de chromosomes ? »

**3. `gametes-lame`, Q** · sujet « gamètes par mitose »
- Texte : « Sur la lame se forment des gamètes. » « Deux d'entre eux s'unissent, et une jeune fougère pousse. » « La lame est déjà en
  n. Par quelle division fabrique-t-elle ses gamètes ? »
- Avant : la lame, deux gamètes, un « ? » sur la flèche qui y mène.
- ✓ « Par mitose » : « Oui : la lame est en n, ses gamètes aussi. Le nombre ne change pas. »
- ✗ « Par méiose » (C7) : « Tu as suivi la règle des animaux. Ici la lame est déjà en n : elle n'a plus de paires à séparer. »
  Indice : « Reste-t-il des paires d'homologues dans une cellule en n ? »
- ✗ « Par fécondation » : « Tu as pris l'étape d'après. La fécondation unit deux gamètes ; elle ne les fabrique pas. » Indice :
  « Que fait la fécondation : elle fabrique les gamètes, ou elle les unit ? »
- Après : la jeune fougère sort de la lame. Détail replié : l'accueil fait à Leszczyc-Sumiński (§7).

### Partie 1. La roue

**4. `deux-evenements`, Q** · sujet « deux événements »
- Texte : « Voici tout le trajet : cellule-œuf, fougère, grain, lame, gamètes, cellule-œuf. » « Suis le nombre de chromosomes. » « Combien
  de fois change-t-il ? »
- Avant : la chaîne à plat (`ouv: 0, trait: 0`), aucun événement nommé.
- ✓ « Deux fois » : « Oui : 2n devient n à la méiose, n redevient 2n à la fécondation. »
- ✗ « Une seule fois » : « Tu as vu un seul passage. S'il était seul, le nombre ne reviendrait jamais à 2n. » Indice : « Pars de la
  cellule-œuf : retrouves-tu 2n à la fin ? »
- ✗ « À chaque étape » (C6) : « Tu as fait changer le nombre quand la forme change. Une cellule-œuf devient fougère par
  mitoses, sans changer de nombre. » Indice : « De la cellule-œuf à la fougère, quelle division travaille ? »
- Après : la chaîne se ferme en cercle (`ouv: 1`), puis simples et doubles apparaissent (`trait: 1`), m = 0,5. « La
  cellule-œuf s'appelle aussi [[zygote|zygote]]. »

**5. `homme`, P (P2)**
- Texte : « Chez toi aussi, il y a une méiose et une fécondation. » « Sur ce cercle vide, la fécondation est à droite, et on tourne
  comme une montre. » « Où mets-tu la méiose de l'Homme ? »
- Avant : un cercle gris, trois repères 1 (sous la fécondation), 2 (à gauche), 3 (en haut à droite). La roue de la fougère
  n'est plus à l'écran.
- « En 1 : juste après la fécondation » : « Alors ton corps serait en n. Il est en 2n = 46 : la méiose vient tout à la fin,
  en 3. »
- « En 2 : à mi-chemin, comme la fougère » (C8) : « Alors un corps en n vivrait après la méiose. Chez l'Homme, seuls les gamètes
  sont en n : c'est 3. »
- « En 3 : juste avant la fécondation » : « C'est là : ton corps est en 2n = 46, et seuls les gamètes ont 23 chromosomes. »
- Après : la méiose se pose en 3, le trait double court jusqu'à elle.

**6. `glisser`, M**
- Texte : « Il y a toujours une méiose et une fécondation. » « Ce qui change, c'est ce qu'on vit entre les deux. » « Fais glisser la
  méiose sur le cercle, et regarde les deux traits. »
- La roue, curseur « place de la méiose ». `need` : passer dans les trois zones ; `needLabel` : « Amène la méiose tout près de la
  fécondation, des deux côtés. » Bouton « Montre-moi ».
- Lecture sous la figure, sans nom de type : « Vie en 2n : longue. Vie en n : courte. », etc. Une ligne : « Le cercle ne mesure
  pas le temps : il montre ce qui est vécu. »

**7. `tavelure`, Q** · sujet « lire un cycle » · tag « SM-A, 2018 normale »
- Texte : « Le champignon de la tavelure tache les feuilles du pommier. » « Le sujet dit : "Les cellules œufs obtenues entrent en
  méiose". Ce qui vient ensuite se fait par mitoses. » « Le champignon qui tache la feuille vit… »
- Avant : la chaîne à plat, en gris : cellule-œuf, asque, grains à deux cellules, champignon sur la feuille, filaments.
- ✓ « en n » : « Oui : la méiose suit tout de suite la fécondation. Seule la cellule-œuf est en 2n. »
- ✗ « en 2n » (C4) : « Tu as mis en 2n ce qui est grand. La cellule-œuf fait sa méiose dès le début : tout ce qui pousse
  ensuite est en n. » Indice : « La méiose a-t-elle lieu avant ou après la naissance du champignon ? »
- ✗ « en n, puis en 2n » : « Tu as suivi la fougère. Ici aucun corps ne pousse à partir de la cellule-œuf avant la méiose. »
  Indice : « La cellule-œuf se divise-t-elle par mitoses avant sa méiose ? »
- Après : le cercle se ferme, m = 0,1. Les deux lignes du corrigé (cellule œuf 2n, ascospore n), mot pour mot. Détail replié : la
  question des huit ascospores (§11).

**8. `types`, Q** · sujet « nommer le type »
- Texte : « Le nom du cycle dit quelle phase est vécue. *Haplo* : n. *Diplo* : 2n. » « Un être vit en 2n, puis en n : son cycle est
  *haplodiplophasique*, comme celui de la fougère. » « Et celui de la tavelure ? »
- Avant : les trois roues, sans nom sous la tavelure ni sous l'Homme.
- ✓ « Haplophasique » : « Oui : la vie se passe en n. La phase 2n se réduit à la cellule-œuf. »
- ✗ « Haplodiplophasique » (C8) : « Tu as compté la cellule-œuf comme une vie en 2n. Elle existe toujours ; ce qui compte ici, c'est
  qu'aucun corps ne pousse en 2n. » Indice : « Y a-t-il un corps en 2n chez la tavelure ? »
- ✗ « Diplophasique » : « Tu as inversé. *Diplo* veut dire 2n, et le champignon vit en n. » Indice : « *Haplo* ou *diplo* : lequel veut
  dire n ? »
- Après : les trois noms se posent (Homme : diplophasique).

### Partie 2. Les mots

**9. `spore-gamete`, Q** · sujet « spore ou gamète »
- Texte : « Deux cellules en n, qui se ressemblent. » « L'une germe seule : c'est une [[spore|spore]]. L'autre doit s'unir à une
  autre : c'est un gamète. » « Et la poussière du dos de la fougère ? »
- Avant : la feuille et la poussière seules ; pas la lame.
- ✓ « Des spores, car elles germent seules » : « Oui : un grain donne une lame sans s'unir à un autre. »
- ✗ « Des gamètes, car elles sont en n » (C1) : « Tu as jugé sur le nombre. Ici, spore et gamète sont en n tous les deux ; ce qui les
  distingue, c'est ce qu'ils font. » Indice : « Le grain a-t-il eu besoin d'un autre grain ? »
- ✗ « Des graines, car elles donnent une plante » (C1) : « Tu as pensé aux plantes à fleurs. Une graine contient déjà un embryon ; ce
  grain est une seule cellule. » Indice : « Combien de cellules dans un grain de cette poussière ? »

**10. `meiose-donne`, Q** · sujet « produit de la méiose »
- Texte : « Reprends les trois vies : la fougère, l'Homme, la tavelure. » « La méiose y donne toujours des cellules en n. » « Où donne-t-elle
  des gamètes ? »
- Avant : les trois roues, « ? » au bout de chaque éventail.
- ✓ « Chez l'Homme seulement » : « Oui : chez la fougère et la tavelure, la méiose donne des spores, qui germent. »
- ✗ « Dans les trois vies » (C2) : « Tu as étendu à tous la règle des animaux. Après la méiose de la fougère, la cellule germe : c'est
  une spore. » Indice : « Que fait la cellule qui sort de la méiose de la fougère ? »
- ✗ « Chez l'Homme et la fougère » (C2) : « La fougère a bien des gamètes, mais ils viennent de la lame, par mitose. Sa méiose donne
  des spores. » Indice : « Les gamètes de la fougère viennent-ils de la feuille ou de la lame ? »

**11. `rappel`, Q (Vérifie), pause** · tag « Pause » · sujet « nommer le type »
- Texte : « Fais une pause, puis réponds de mémoire. » « Chez une algue, la cellule-œuf grandit en un premier corps. Il fait la
  méiose. Les cellules obtenues germent en un second corps, qui donne les gamètes. » « Quel est son type de cycle ? »
- Avant : ni roue ni tableau. Cas construit, dit comme tel.
- ✓ « Haplodiplophasique » : « Oui : un corps en 2n, puis un corps en n. »
- ✗ « Diplophasique » (C4) : « Tu as cru les deux corps en 2n. Le second vient de cellules nées d'une méiose : il est en n. »
  Indice : « Le second corps vient de cellules en n ou en 2n ? »
- ✗ « Haplophasique » : « Tu as oublié le premier corps. Il vient de la cellule-œuf par mitoses : il est en 2n. » Indice :
  « Que donne la cellule-œuf, avant la méiose ? »

**12. `generations`, Q** · sujet « sporophyte ou gamétophyte »
- Texte : « Un corps prend le nom de ce qu'il produit. » « Des spores : génération sporogène, ou [[sporophyte|sporophyte]]. Des
  gamètes : génération gamétogène, ou [[gametophyte|gamétophyte]]. » « Chez la fougère, qui est le gamétophyte ? »
- Avant : la roue m = 0,5, deux dessins, aucun nom.
- ✓ « La petite lame verte » : « Oui : c'est elle qui produit les gamètes. »
- ✗ « La grande fougère feuillée » (C3) : « Tu as choisi la plante qu'on voit. Elle produit des spores : c'est le sporophyte. »
  Indice : « Que trouve-t-on sous ses feuilles ? »
- ✗ « La poussière brune » (C1) : « La poussière, ce sont des spores. Elles donnent le gamétophyte ; elles n'en sont pas un. »
  Indice : « D'où sortent les deux cellules qui s'unissent ? »

**13. `plus-gros`, Q** · sujet « justifier le type »
- Texte : « Un élève écrit : "On ne voit que la fougère feuillée. Elle est en 2n. Donc le cycle est diplophasique." » « Que lui
  réponds-tu ? »
- Avant : la phrase de l'élève seule.
- ✓ « La lame verte est aussi un corps, en n » : « Oui : deux corps, un en n et un en 2n. La taille ne décide pas du type. »
- ✗ « C'est juste : la fougère domine » (C3) : « Tu as décidé d'après la taille. Cherche plutôt la place de la méiose : ici, elle est
  loin de la fécondation. » Indice : « Entre la méiose et la fécondation, un corps pousse-t-il ? »
- ✗ « La fougère feuillée est en n » : « La fougère vient de la cellule-œuf par mitoses : elle est bien en 2n. L'erreur est
  ailleurs. » Indice : « D'où vient la fougère feuillée ? »
- Après : la phrase-outil : « Je cherche d'abord où est la méiose. » Détail replié : les plantes à fleurs (§11).

### Partie 3. Le dessin

**14. `deux-cycles`, Q** · sujet « quel cycle dessiner »
- Texte : « Le bac parle de deux dessins. Le [[cycle-dev|cycle de développement]] montre les organismes et les étapes. » « Le cycle
  chromosomique, lui, montre surtout… »
- Avant : la boucle dessinée de la fougère à gauche ; à droite, un cadre vide.
- ✓ « les phases n et 2n » : « Oui : deux traits, et les deux événements qui font passer de l'un à l'autre. »
- ✗ « la forme de chaque organisme » (C5) : « Tu as décrit le cycle de développement. Ici un cercle suffit, sans dessiner
  l'organisme. » Indice : « Que compte-t-on quand on dit "chromosomique" ? »
- ✗ « les phases de la méiose » : « Tu as pensé à la prophase et à l'anaphase. Dans ce dessin, toute la méiose tient en un seul
  symbole. » Indice : « Le dessin suit une vie entière, ou une seule division ? »

**15. `symboles`, M (`ctl: schema`)**
- Texte : « Voici le cercle des corrigés du bac. » « Pose les six légendes. »
- Roue m = 0,5, trait visible. Repères : 1 trait simple « haplophase (n) » ; 2 trait double « diplophase (2n) » ; 3 deux barres
  et quatre branches « méiose » ; 4 une barre où arrivent deux traits « fécondation » ; 5 petit cercle « zygote » ; 6 les deux
  arcs qui finissent « gamètes ». Légende de trop : « mitose » (« Ce dessin ne montre que les deux événements qui changent le nombre. »)
- Après : « Les corrigés écrivent aussi "phase haploïde" et "phase diploïde". Dessine toujours la légende. »

**16. `deux-meioses`, Q** · sujet « figure du diplophasique »
- Texte : « Passe au cercle de l'Homme. » « Un gamète vient du père, l'autre de la mère. » « Combien de symboles de méiose dessines-tu ? »
- Avant : la roue m = 0,9, sans symbole de méiose, deux arcs courts vers la fécondation.
- ✓ « Deux : un par parent » : « Oui : une méiose donne les gamètes mâles, l'autre les gamètes femelles. »
- ✗ « Un seul, comme la fougère » (C8) : « Tu as recopié l'autre cercle. Ici les deux gamètes viennent de deux corps différents. »
  Indice : « Un même corps fournit-il les deux gamètes ? »
- ✗ « Quatre : un par cellule » : « Tu as compté les cellules produites. Les quatre branches sont déjà dans le symbole. » Indice :
  « Que montrent les quatre branches de l'éventail ? »
- Après : `ext: 1`. Une ligne : « Chez la femelle, une seule des quatre cellules devient un gamète. On dessine quand même les quatre
  branches. »

**17. `justifier`, Q** · sujet « justifier le type »
- Texte : « Au bac, une phrase courte justifie le type. » « Laquelle va avec un cycle diplophasique ? »
- Avant : aucune roue.
- ✓ « La fécondation suit immédiatement la méiose » : « Oui, c'est la phrase d'un corrigé : seuls les gamètes sont en n. »
- ✗ « La méiose suit immédiatement la fécondation » : « Tu as inversé l'ordre. Dans ce cas la cellule-œuf fait sa méiose aussitôt : c'est
  l'haplophasique. » Indice : « Chez l'Homme, que se passe-t-il juste après la méiose ? »
- ✗ « L'organisme le plus visible est en 2n » (C3) : « C'est vrai aussi de la fougère, qui est haplodiplophasique. La place de la
  méiose, elle, décide. » Indice : « Cette phrase serait-elle fausse pour la fougère ? »
- Après : les trois phrases, une par type, avec leur source (§8).

### Partie 4. Au bac : un exemple commenté (SM-A 2026 normale, *Allomyces*, 2 pts)

Énoncé mot pour mot, document redessiné au trait d'après la description du fichier de sujets, identiques sur les cinq étapes ; le
texte passe dans un panneau repliable après la première. **Ni n, ni 2n, ni « méiose », ni « fécondation » sur le document** : le
sujet n'en porte pas.

**18. `bac-geste`, Q** · sujet « lire un document »
- Texte : « Voici le sujet de 2026. Lis l'énoncé, puis le document. » « Avant de répondre, que cherches-tu d'abord ? »
- ✓ « L'union et la méiose » : « Oui : ces deux endroits donnent les formules, les rôles et le type. »
- ✗ « Le thalle le plus grand » (C3) : « La taille ne dit rien du nombre de chromosomes. Cherche où il change. » Indice : « Quels sont
  les deux moments où le nombre change ? »
- ✗ « Les cellules à flagelle » (C1) : « Le flagelle fait nager une spore comme un gamète. Il ne dit ni n ni 2n. » Indice : « (a) et
  (b₁) ont un flagelle : font-elles la même chose ? »
- Après : « L'union des deux cellules (b₁) et (b₂) » se souligne dans l'énoncé.

**19. `bac-meiose`, Q** · sujet « déduire la méiose »
- Texte : « L'énoncé ne dit pas où est la méiose. » « La cellule (c) donne le thalle (I) par mitoses : il est en 2n. Le thalle (II) donne
  (b₁) et (b₂) par mitoses : il est en n. » « Où 2n devient-il n ? »
- ✓ « Dans la structure (A) » : « Oui : le thalle (I) est en 2n, et ses cellules (a) donnent un thalle en n. »
- ✗ « Dans (B₁) et (B₂) » (C2) : « Tu as mis la méiose avant les gamètes. L'énoncé dit "par mitoses" : le thalle (II) est déjà en n. »
  Indice : « Relis ce que l'énoncé dit des cellules (b₁) et (b₂). »
- ✗ « Dans la cellule (c) » (C8) : « Tu as suivi la tavelure. Ici (c) se divise par mitoses et donne le thalle (I). » Indice : « Que
  devient la cellule (c) ? »

**20. `bac-thalles`, Q** · sujet « justifier une génération » · 0,5 + 0,5 pt
- Texte : « Question 1 : le rôle et la formule des deux thalles, en justifiant. » « Le corrigé attend un nom, une formule, et *car*. » « Quelle
  phrase mets-tu pour le thalle (I) ? »
- ✓ « sporogène, 2n = 16, car il produit des spores par méiose » : « Oui : le nom, la formule, et ce qu'il produit. »
- ✗ « gamétogène, 2n = 16, car il produit des gamètes par méiose » (C2) : « Les cellules (a) germent sans s'unir : ce sont des
  spores. » Indice : « Que font les cellules (a), après leur libération ? »
- ✗ « sporogène, n = 8, car il produit des spores en n » : « Tu as donné au thalle le nombre de ses spores. Lui vient de (c), une
  cellule en 2n. » Indice : « Quelle cellule donne le thalle (I) ? »
- Après : les deux lignes du corrigé, mot pour mot, avec leurs points.

**21. `bac-figure`, M (`ctl: schema`)** · 0,75 pt
- Texte : « Question 2. Trace d'abord ton cercle sur une feuille. » « Puis complète celui-ci avec les lettres du sujet. »
- Roue m = 0,5, traits visibles, sans légende. À poser : « Thalle II (n) », « Thalle I (2n) », « Méiose », « Fécondation », « a », « c ».
  Déjà posés : b₁ et b₂. Erreur la plus tentante : (a) du côté de la fécondation (C1), indice « (a) s'unit-elle à une autre
  cellule ? »
- Après : la figure du corrigé redessinée, et la liste à cocher devant sa feuille : deux traits, légende, méiose, fécondation,
  noms des thalles. Dire : « Le corrigé donne 0,75 pour la figure entière. Il ne détaille pas. »

**22. `bac-type`, Q** · sujet « nommer le type » · 0,25 pt
- Texte : « Dernière ligne : le type, avec une phrase pour le justifier. » « Laquelle écris-tu ? »
- ✓ « Haplodiplophasique : un thalle en 2n, un thalle en n » : « Oui : 0,25 pour le type. La phrase n'est pas demandée ici ; elle
  montre que tu ne devines pas. »
- ✗ « Diplophasique : l'énoncé donne la formule 2n = 16 » (C8) : « La formule d'une espèce s'écrit en 2n. Elle ne dit pas ce qui est
  vécu en n. » Indice : « Le thalle (II) est-il en n ou en 2n ? »
- ✗ « Haplophasique : les spores et les gamètes sont en n » : « C'est vrai aussi d'autres cycles. Il faut regarder les corps : le
  thalle (I) est en 2n. » Indice : « Y a-t-il un corps en 2n ? »

### Partie 5. Au bac : à toi

**SM-A 2025 normale, *Coelomomyces psorophorae*, 2,75 pts** (étapes 23 à 25). Même méthode, sans ligne commentée. Le document n'a
aucune flèche : l'ordre se lit dans le texte.

**23. `bac2-generations`, Q** · 0,5 + 0,5 pt · sujet « justifier une génération »
- Texte : « Question 1. Le mycélium "D" donne les structures "A", et "A" libère (a) et (a'). » « Dans le cycle du parasite étudié, le
  mycélium "D" représente la génération : »
- Options, mot pour mot de la version adaptée de la même épreuve : a « gamétogène diploïde qui produit les gamètes » ✗ (C7) ; b
  « gamétogène haploïde qui produit les gamètes » ✓ ; c « sporogène diploïde qui produit les spores » ✗ (C1) ; d « sporogène haploïde
  qui produit les spores » ✗ (C1).
- Retours : b « Oui : (a) et (a') fusionnent, ce sont des gamètes ; et "D" vient de (d), en n. » ; a « Le rôle est bon, pas la
  formule. "D" vient de (d), une cellule née de la méiose : il est en n. » ; c « (a) et (a') fusionnent : ce sont des gamètes, pas des
  spores. Et "D" vient de (d), en n. » ; d « Tu as la bonne formule. Mais (a) et (a') fusionnent : ce sont des gamètes. » Indices :
  « "D" vient-il de la cellule (b) ou de la cellule (d) ? » (a) ; « Que font (a) et (a') ? » (c et d).
- Après : les deux lignes du corrigé, pour "B" et "D".

**24. `bac2-cycle`, Q** · 0,75 pt · sujet « déduire la méiose »
- Texte : « Question 2 : le cycle de développement, avec les lettres. » « Tu écris : A, puis (a) et (a'), (b), "B", "C", (d), "D", et
  retour en A. La fécondation donne (b). » « Où écris-tu "Méiose" ? »
- Avant : les lettres en rond, sans « Méiose ».
- ✓ « Entre "C" et (d) » : « Oui : "B" et "C" viennent de (b), en 2n ; (d) donne la génération en n. »
- ✗ « Entre "D" et "A" » (C2) : « Tu as mis la méiose avant les gamètes. "D" est déjà en n : ses gamètes viennent d'une mitose. »
  Indice : « Quelle génération est en 2n : "B" ou "D" ? » (C'est l'erreur du schéma a de la version adaptée.)
- ✗ « Entre (b) et "B" » (C8) : « Alors "B" serait en n. Or (b) se développe d'abord en un mycélium, qui donne les spores. »
  Indice : « Que devient (b) dans la larve ? »

**25. `bac2-figure`, Q** · 0,75 + 0,25 pt · sujet « choisir la figure »
- Texte : « Question 3. Trace ton cercle sur une feuille, avec son type. » « Le schéma qui représente le cycle chromosomique du champignon
  est : »
- Avant : trois petites roues a (m = 0,1), b (m = 0,5), c (m = 0,9, `ext: 1`), comme dans la version adaptée. Aucun nom de type.
- ✓ « Le cercle b » : « Oui : "B" en 2n, "D" en n, la méiose loin de la fécondation. Le cycle est haplodiplophasique. »
- ✗ « Le cercle a » : « Là, seule la cellule-œuf est en 2n. Or "B" est un corps en 2n. » Indice : « Où est le mycélium "B" sur ce
  cercle ? »
- ✗ « Le cercle c » (C3) : « Là, seuls les gamètes sont en n. Or "D" est un corps en n. » Indice : « Où est le mycélium "D" sur ce
  cercle ? »
- Après : la figure du corrigé, « d » après la méiose, « a » et « a' » avant la fécondation, « b » dessous ; la même liste à cocher.

**SM-A 2023 rattrapage, l'escargot *Helix pomatia*, 2 pts** (étapes 26 et 27). Raison : 7 exercices sur 15 sont diplophasiques.

**26. `bac3-cellules`, Q** · 0,25 pt par cellule · sujet « formule d'une cellule »
- Texte : l'énoncé en panneau ; puis « L'escargot a 54 chromosomes. » « La cellule (b₁) grossit et devient (b₂). (b₂) "subit deux
  divisions successives pour donner des cellules (b₃)". » « Quelle est la formule de (b₂) ? »
- Avant : le document 1 redessiné avec ses six légendes. Aucune formule.
- ✓ « 2n = 54, car elle va subir la méiose » : « Oui : les deux divisions successives sont la méiose, et (b₂) est encore avant. »
- ✗ « n = 27, car elle est déjà un gamète » (C9) : « Tu as sauté une étape. Le gamète est (b₃), après les deux divisions. » Indice :
  « (b₂) est-elle avant ou après les deux divisions ? »
- ✗ « 2n = 108, car elle a beaucoup grossi » (C6) : « Elle a grossi en gardant ses chromosomes. Des réserves dans le cytoplasme ne
  changent pas leur nombre. » Indice : « Que met (b₁) en réserve : des chromosomes ? »
- Après : le tableau du corrigé, les quatre lignes. Sous (b₁), « sans subir la méiose » : ajouter « comprends : pas encore ».

**27. `bac3-figure`, Q** · 0,75 + 0,25 pt · sujet « figure du diplophasique »
- Texte : « Question 2. Trace le cycle chromosomique de l'escargot, avec son type. » « Où dessines-tu la méiose ? »
- Avant : un cercle gris, la fécondation à droite.
- ✓ « Deux fois, juste avant la fécondation » : « Oui : un corps en 2n = 54, des gamètes en n = 27. Le cycle est diplophasique. »
- ✗ « Une fois, juste après la fécondation » : « Alors l'œuf ferait sa méiose aussitôt, et l'escargot serait en n. Or 2n = 54. »
  Indice : « Le corps de l'escargot est-il en n ou en 2n ? »
- ✗ « Une fois, à l'opposé de la fécondation » (C8) : « Alors un corps en n vivrait après la méiose. Ici, les cellules (a₃) et (b₃)
  fusionnent aussitôt. » Indice : « Une cellule (a₃) donne-t-elle un corps toute seule ? »
- Après : la figure du corrigé redessinée et la liste à cocher. « L'escargot est mâle et femelle à la fois. Mais il faut deux
  escargots : deux méioses, dans deux corps. »

### Partie 6. Bilan

**28. `q1`, Q** · SM-A 2023 normale, Partie I, II-4 [V, image du sujet et du corrigé : réponse c] · sujet « spore ou gamète »
- « Lors du cycle de développement, les spores : » a « haploïdes fusionnent pour donner des structures diploïdes » ✗ (C1) ; b « diploïdes
  fusionnent pour donner des structures diploïdes » ✗ (C1) ; c « haploïdes germent pour donner des structures haploïdes » ✓ ; d
  « diploïdes germent pour donner des structures haploïdes » ✗ (C6).
- Retours : c « Oui : une spore germe seule, par mitoses, et le nombre est gardé. » ; a « Tu as décrit des gamètes. Une spore germe
  seule. » ; b « Une spore ne fusionne pas. Et deux cellules en 2n donneraient 4n. » ; d « La germination se fait par mitoses : le
  nombre est gardé. » Indices : « Qui fusionne, la spore ou le gamète ? » (a, b) ; « La mitose change-t-elle le nombre ? » (d).

**29. `q2`, Q** · d'après SM-A 2021 normale, cellules (e) ; réponse déduite · sujet « produit de la méiose »
- Texte : « Chez une algue rouge, une cellule (c) naît d'une fécondation. » « Elle donne par mitoses un organe, qui libère des cellules
  (e) dans la mer. Chacune donne un thalle. » « Les cellules (e) sont… »
- ✓ « en 2n, car elles viennent de (c) par mitoses » : « Oui : aucune méiose n'a eu lieu entre (c) et (e). »
- ✗ « en n, car elles se dispersent comme des spores » (C9) : « Tu as jugé sur le voyage. Ce qui fixe le nombre, c'est la division qui
  a donné la cellule. » Indice : « Y a-t-il une méiose entre (c) et (e) ? »
- ✗ « en n, car elles donnent un nouveau thalle » (C9) : « Un thalle peut naître d'une cellule en 2n : c'est le cas ici. » Indice :
  « Quelle division donne l'organe, à partir de (c) ? »

**30. `fin`**
- Retour à la poussière : « Une vie de fougère, c'est deux corps. La poussière menait à celui qu'on ne remarque pas. » La roue
  en trois positions, les trois phrases de justification, puis « piège → exercice » (§6).

## 6. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Une spore est un gamète (ou une graine) | `semis`, puis `spore-gamete` | `bac-geste`, `bac-figure`, `q1` | G3 |
| C2 | La méiose donne toujours des gamètes | `meiose-donne` | `bac-meiose`, `bac-thalles`, `bac2-cycle` | G3, G5 |
| C3 | Le type se lit sur l'organisme le plus gros | `plus-gros` | `generations`, `justifier`, `bac-geste` | G1, G7 |
| C4 | Un corps de nombreuses cellules est en 2n | `lame` | `tavelure`, `rappel` | G2 |
| C5 | Cycle de développement = cycle chromosomique | `deux-cycles` | — | G6 |
| C6 | Grandir, grossir ou germer change le nombre | `deux-evenements` | `lame`, `bac3-cellules`, `q1` | G2 |
| C7 | Un gamète vient toujours d'une méiose | `gametes-lame` | `bac2-generations` | G5 |
| C8 | Le même cercle pour tous ; toute trace de 2n (ou de n) compte comme une phase vécue | `homme`, `types` | `bac-type`, `bac2-cycle`, `bac3-figure` | G1, G6 |
| C9 | Une cellule isolée ou libérée est toujours en n | `q2` | `bac3-cellules` | G2, G8 |

## 7. Histoire : une seule place, à prédire

**Leszczyc-Sumiński, Berlin, 1847-1848** (`semis`). [V : C. W. Domański, *Organon* 33, 2004, p. 111-120, pages lues sur
bazhum.muzhp.pl]
- Il étudie au microscope des fougères « that he himself grew from spores » (p. 113). Résultats annoncés à Berlin en décembre 1847,
  publiés en janvier 1848 (p. 113-114).
- Il montre que deux structures poussent sur la petite lame et participent ensemble à la naissance de la plante (p. 115).
- Détail replié à `gametes-lame` : des savants se moquent. Wigand demande comment un observateur sérieux a pu écrire « such a
  scientific tale » (p. 115, traduction anglaise de l'article). Hofmeister, puis Strasburger, confirment (p. 116).
- **Ne pas dire** qu'il a tout vu : il n'a pas observé la fécondation elle-même, et son explication de ce moment était la partie
  faible de son travail (p. 119). Ne pas lui prêter n et 2n : aucun texte lu ne les lui attribue.

Les deux autres places restent vides, exprès : la leçon est courte. En réserve : Hofmeister, 1851, l'alternance de deux générations chez
les plantes [V : Wikipedia, « Alternation of generations »] ; Strasburger, 1894, *Annals of Botany* 8, p. 281-316 [S : existence vérifiée,
texte non lu].

**Faits sur la fougère** [V : Wikipedia, « Fern »] : prothalle vert, en forme de cœur ou de rein, gamètes par mitose, spores par méiose. Taille :
quelques millimètres [S]. La bible (T1) signale que le Tronc commun emploie « prothalle ».

## 8. Citations du bac, mot pour mot

**Copier depuis `docs/sujets/svt/cycles-de-developpement.md`**, coquilles comprises.

| Étape | Citation | État |
|---|---|---|
| `bac-*` | 2026 N, Donnée 1, questions 1 et 2 ; corrigé RA 36F p. 1 | vérifié, second lecteur |
| `bac2-*` | 2025 N, Donnée 1, questions 1 à 3 ; corrigé NR - 36F p. 1-2 ; options de la version adaptée p. 4-5 | vérifié, second lecteur |
| `q2` | 2021 N, cellules (e) : récrit et simplifié, ne pas le présenter comme une citation | sujet vérifié ; réponse déduite |
| `tavelure` | 2018 N, partie I ; corrigé NR36F p. 1-2 | vérifié, second lecteur |
| `bac3-*` | 2023 R, Donnée 1, questions 1 et 2 ; corrigé RR 36F p. 1 | vérifié, second lecteur |
| `q1`, `justifier` | 2023 N, Partie I (NS 36F p. 1, NR 36F p. 1) | lu sur l'image pour ce plan, **pas transcrit** : à transcrire |

**Les phrases de justification** (`justifier`)
- Diplophasique et haplophasique : « Dans le cycle diplophasique la fécondation suit immédiatement la méiose alors que dans les cycles
  haplophasiques la méiose suit immédiatement la fécondation » (2023 N) [V]. La forme courte, « La fécondation suit immédiatement
  la méiose. », est donnée à 2020 R par la lecture rapide : **à relire sur l'image avant d'écrire**.
- Haplodiplophasique : une génération « gamétogène haploïde et une génération sporogène diploïde » (2023 N, QCM II-3, réponse b) [V].

**Ce que paie le corrigé.** Figure 0,75 + type 0,25 dans 10 sessions sur 15. Aucun corrigé ne détaille la figure, et aucun des six
transcrits n'imprime de justification du type. 2017 N écrit « Accepter toute représentation correcte », et 2018 R met la
fécondation à gauche (lecture rapide) : l'élève peut tourner son cercle, une ligne à `bac-figure` le dit.

## 9. Fiches de glossaire

`spore` (« Cellule qui germe seule et donne un nouvel organisme. Elle est le plus souvent en n. » ; la définition officielle de 2021 R,
lecture rapide, dit « généralement haploïde ») · `zygote` · `sporophyte` · `gametophyte` · `cycle-dev` (définition officielle 2023 N [V] :
« Ensemble d'évènements qui se succèdent au cours du développement de l'être vivant depuis la formation de l'œuf d'une génération jusqu'à la
formation de l'œuf de la génération suivante ») · `cycle-chrom` · `haplophase`, `diplophase` · `thalle`, `mycelium`, `ascospore` (mots des
sujets) · `prothalle` · `haploide`, `diploide`, `meiose`, reprises de la leçon `meiose` **avec une nuance** (§11).

## 10. Gabarits d'exercices (`exercices/cycles.js`)

Organismes tirés de la table de l'outil : fougère, Homme, *Helix pomatia*, *Venturia*, *Allomyces*, *Coelomomyces*, *Antithamnion*, et des
« cas construits », nommés « une algue », « un champignon », jamais d'un faux nom latin. 2n : la valeur du sujet pour un organisme
réel ; pour un cas construit, un pair de 6 à 48. Options mélangées ; un tirage où deux options se confondent est rejeté.

| Gabarit | Niv. | Capacité | Donné et demandé | Leurres (conception) |
|---|---|---|---|---|
| G1 `type-place` | 1 | 1.1.3 | Une chaîne de 4 à 6 stades en mots, la méiose nommée. Le type ? | les deux autres types : « le corps visible est en 2n » (C3) ; « il y a une cellule-œuf en 2n » (C8) |
| G2 `formules` | 1 | 1.1.3 | 2n tiré ; formule de 2 stades (réponses en nombre), dont un corps en n ou une cellule mère, forme 2023 R | 2n pour le corps en n (C4) ; nombre changé par des mitoses ou la croissance (C6) ; n pour une cellule mère (C9) |
| G3 `spore-ou-gamete` | 1 | 1.1.3 | Ce que fait une cellule (« germe », « s'unit »), sa formule. Son nom ? | gamète « car en n » (C1) ; gamète « car née d'une méiose » (C2) ; spore « car elle nage » (C1) |
| G4 `generation` | 2 | 1.1.3 | Un corps, ce qu'il produit, d'où il vient. Rôle et formule ? | les 4 croisements sporogène / gamétogène × n / 2n, comme la version adaptée 2025 (C1, C4, C7) |
| G5 `ou-meiose` | 2 | 1.1.3 | Une chaîne de lettres (5 à 7), la fusion et les « mitoses » dites, la méiose non. Entre quelles lettres ? | avant les gamètes (C2, C7) ; juste après la cellule-œuf (C8) ; à la première cellule libérée (C9) |
| G6 `bonne-figure` | 2 | 1.1.5 | Un cycle en mots, trois roues sans nom. Laquelle ? | les deux autres places (C8) ; variante : traits simple et double échangés ; variante : une boucle d'organismes sans n ni 2n (C5) |
| G7 `justifier-type` | 2 | 1.1.3 | Un type tiré. La phrase qui le justifie ? | la phrase inverse ; « le plus gros est en 2n » (C3), rejetée si elle désigne le bon type par hasard |
| G8 `document-cycle` | 3 | 1.1.3, 1.1.5 | « Exercice type », forme 2021 N ou 2023 R : corps et cellules à lettres, dont une fois sur deux des cellules dispersées en 2n. Trois questions : méiose et fécondation ; rôle ou formule justifiés ; figure et type | tous ; le piège des cellules dispersées (C9) |

Bornes : G5 n'est posé que si les données placent la méiose en un seul endroit (contrôle par énumération dans l'outil). Aucun gabarit ne
demande combien de spores ou de gamètes sort d'une méiose. Dans G6, les roues viennent de la scène, `aria-label` sans le type. Les
titres et les résumés ne nomment ni le type ni la place de la méiose.

## 11. Points de science à surveiller

| Point | Constat | Ce que fait la leçon |
|---|---|---|
| **Plantes à fleurs** | 2019 N (tournesol) et 2022 R (tulipe) : haplodiplophasique. 2008 R (maïs) : diplophasique, haplodiplophasique admis sous condition | **Haplodiplophasique**, comme les corrigés récents : le grain de pollen et le sac embryonnaire sont des gamétophytes de quelques cellules. Un détail replié à `plus-gros` le dit et cite l'ancien corrigé. Aucun exercice ne tire une plante à fleurs |
| **Tulipe 2022 R : spores avant la méiose** | Le document écrit « Microspore » et « Macrospore » sur les cellules qui **vont subir** la méiose ; le corrigé met les spores **après** | Ne pas prendre ce document en exemple. Fiche `spore` : « Au bac 2022, un document écrit ce mot avant la méiose. La spore est la cellule obtenue après : dessine-la après. » Ne pas reprendre non plus « le sac embryonnaire donne la graine » (c'est l'ovule) ni « Anthérozoïdes » |
| **Tavelure 2018 N : 4 spores dessinées, 8 dans l'asque** | La méiose donne quatre cellules ; une mitose les porte à huit. Le corrigé dessine quatre branches | Suivre le corrigé sur le cercle. Détail replié à `tavelure` : « Quatre cellules sortent de la méiose. Une mitose suit : huit ascospores. Le cercle ne montre que la méiose. » Ne pas compter les « deux cellules » de chaque ascospore |
| **Escargot 2023 R : quatre gamètes femelles** | Le corrigé dessine quatre branches de chaque côté. Une méiose femelle ne donne qu'un gamète fonctionnel | Dessiner les quatre branches, comme attendu. Une ligne à `deux-meioses` : « Chez la femelle, une seule des quatre cellules devient un gamète. » Ne jamais écrire « quatre gamètes » |
| **Tavelure : deux noyaux** | Chez ce groupe, l'union des cellules précède celle des noyaux ; sujet et corrigé n'en parlent pas | Rien à l'écran : « fusion des cellules », comme le sujet |
| ***Allomyces*** | Dans la nature, le thalle (I) fait aussi des spores en 2n [S]. 2n = 16 : donnée du sujet, non confirmée ailleurs | S'en tenir au sujet, dire « l'énoncé donne ». Ne pas écrire « cette espèce ne fait que… » |
| ***Coelomomyces*** | Le sujet ne situe pas la méiose ; la source extérieure consultée (résumé, PNAS 1975, 72, 693-696) non plus | « Déduit de l'énoncé, comme le corrigé » |
| ***Antithamnion*, 2021 N** | Le corrigé dit le thalle III issu du zygote (c), en sautant (d) et (e) | `q2` et G8 suivent le sujet. Dire « réponse de la leçon, le corrigé ne parle pas de (e) » |
| ***Derbesia*, 2019 R** | Corrigé : haplodiplophasique ; une étude de 1986 (*British Phycological Journal* 21, p. 287-295) décrit une phase aux noyaux non fusionnés [S, résumé] | Ne pas l'utiliser |
| **Leçon `meiose`** | Ses fiches disent que la méiose « fabrique les gamètes », et de haploïde « C'est le cas des gamètes » : la règle vaut pour l'animal | À nuancer là-bas (« chez l'animal »), hors de ce plan |

## 12. À trancher (avec recommandation)

1. **Curseur ou trois boutons à `glisser`.** Recommandé : le curseur, dont le modèle existe. Repli prêt (§4).
2. **L'Homme à `homme`.** Recommandé : le garder pour le pari (l'élève connaît 2n = 46), et *Helix pomatia* pour la copie. Le sujet
   2018 R sur l'Homme n'est ni cité ni transcrit.
3. **Plantes à fleurs.** Recommandé : haplodiplophasique, l'ancien corrigé en détail replié.
4. **Le mot « prothalle ».** Recommandé : « lame verte » dans le fil, « prothalle » en fiche et une fois après `generations`.
5. **Longueur.** Pour raccourcir : retirer `bac-geste` et `deux-cycles` (C5 passe alors dans le retour de `symboles`) : 28 étapes, rappel
   à 39 %. Recommandé : garder 30 ; ces étapes sont brèves.
6. **Partie I de 2023 N.** Recommandé : la transcrire dans le fichier de sujets, car `q1`, `justifier` et la fiche `cycle-dev` en vivent.

## 13. Défauts à éviter

- Écrire « spore », « n » ou « lame » dans la figure avant leur question ; montrer la roue de la fougère à `homme`.
- Trois roues avec leur nom avant `types` et `bac2-figure`. L'`aria-label` aussi peut souffler.
- Dire « l'être vit en 2n donc diplophasique » : c'est C3. Toujours partir de la place de la méiose.
- Ajouter des flèches, n ou 2n aux documents 2026 et 2025, ou n, 2n, « méiose » et « fécondation » à ceux de 2023 : les sujets n'en ont pas.
- Reprendre le document 2018 N en image : ses légendes sont masquées. Redessiner, avec les légendes relevées dans le fichier.
- Présenter « Méiose entre "C" et (d) » comme écrit dans l'énoncé : c'est le corrigé.
- Un leurre qui se trahit : les options donnent toutes une raison, ou aucune. Relire les longueurs (A5) après polissage.
- Plus de quatre phrases ou 85 mots par étape : `rappel`, `bac-meiose` et `bac3-cellules` sont les plus chargées.

## 14. Reste à vérifier

- Second lecteur de 2018 N et 2023 R ; transcription de 2023 N, Partie I.
- 2017 N, 2018 R, 2020 R, 2021 R (Partie I) : cités d'après la lecture rapide, **à relire sur l'image avant d'écrire**.
- 2n = 16 (*Allomyces*) et place de la méiose chez *Coelomomyces* : aucune source extérieure trouvée.
- Les règles mesurées (`pilotes-regles.mjs`) n'ont pas tourné : longueurs et position du rappel contrôlées à la main seulement.

**Fichiers à déclarer** (kit 08) : `app/pilote/cycles/{page.tsx,exercices/page.tsx}`, `components/pilote/CyclesPilote.tsx`, `cycles-moteur.js`,
`cycles-outils.js`, `cycles-scenes-*.js`, `cycles-autrement.js`, `exercices/cycles.js`, `exercices/catalogue.js`, `exercices/chargeurs.ts`, `lib/pilotes.ts`,
`lib/apprentissage-catalogue/` (fiche, `index.ts`, `graphe-transversal.ts`), `app/ou-j-en-suis/titres.ts`, `app/sitemap.ts`, `scripts/pilotes-parcours.mjs`,
`scripts/pilotes-regles.mjs`, `scripts/test-apprentissage.mjs`, `scripts/apprentissage-gen/spec-*.mjs`, plafonds `pilotes-fuites*.json`,
`web/public/pilote/recherche.json`, `.github/workflows/ci.yml` ; et la ligne de `docs/ETAT.md` qui dit la notion non enseignée.
