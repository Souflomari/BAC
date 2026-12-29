# Cycles de développement et cycles chromosomiques : plan v3 (`cycles`, SM-A)

> **Statut : plan approuvé après deux critiques et une révision (23 décembre), rien n'est construit.** Les textes d'écran sont des
> propositions à polir ; les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée (page web ou image du sujet) ; [S] source secondaire ou lue par
> extraits ; [L] légende. « Déduit » : vient de nous, aucun corrigé ne l'imprime.
>
> **Pourquoi cette leçon.** 15 des 22 sujets SM-A de 2016 à 2026 ont un exercice de cycle en Partie II, et rien ne
> l'enseigne. Elle mène droit à la copie : « Réalisez le cycle chromosomique … et déduisez son type ».
>
> **Source unique des sujets :** `docs/sujets/svt/cycles-de-developpement.md`. Les six exercices (2026 N, 2025 N, 2023 R,
> 2022 R, 2021 N, 2018 N), la section « Partie I » et la justification du type de 2017 N sont passés au second lecteur le
> 23 décembre : ces blocs peuvent être copiés mot à mot (§8). « Accepter toute
> représentation correcte » (2017 N, corrigé p. 2 ; étape `bac-figure`) a été relue sur l'image le même jour.

**30 étapes**, le rappel en 11ᵉ (37 %).

## 1. Ce que demande le cadre

| Capacité (texte exact, `docs/referentiel/svt-sma.yaml`, cadre p. 5) | Connaissance |
|---|---|
| `svt-sma 1.1.3` « Analyser des données relatives aux cycles de développement » | « Cycles de développement et cycles chromosomiques. » |
| `svt-sma 1.1.5` « Réaliser des schémas en relation avec les phases de la méiose, les cycles de développement et les cycles chromosomiques. » (ici : les deux derniers) | la même |

**Le but des cycles, selon le cadre (p. 3) :** « Traiter des exemples de cycles de développement pour mettre en évidence le rôle de
l'alternance de la fécondation et de la méiose dans le maintien du caryotype chez les individus d'une même espèce d'une génération
à une autre ». Les énoncés 2018 N, 2021 N et 2022 R s'ouvrent dessus. La capacité 1.1.4 (rôle des deux phénomènes) est enseignée
par `meiose` ; ici une phrase la rappelle à `deux-evenements` et à `fin`.

**Déjà couvert par `meiose`, à ne pas refaire :** les phases, 2n et n, haploïde et diploïde, la fécondation qui additionne deux
lots, « Méiose et fécondation alternent » (étape `v-cycle`), les exercices `cycle-caryotype` (n + n = 2n) et `caryotype-formule`
(formules avec gonosomes, comme « n= 19= 18A + X » en 2021 R). La leçon reprend ses mots : « 2n devient n », « les deux lots
s'ajoutent », « gamète », « cellule-œuf ». **La mitose**, elle, n'est qu'évoquée par `meiose`, et la bible (T1) demande de
l'enseigner directement en SM-A : l'étape 2 dit ce qui sert ici, « la mitose copie les chromosomes et garde le nombre ».

**Limites, et leur raison**
- Les croisements qui suivent dans les mêmes exercices : capacités 1.2.x, traitées par `transmission` et `heredite-sexe`.
- Les noms d'organes : absents du cadre ; on n'emploie que ceux qu'un énoncé donne.
- Les noyaux qui tardent à s'unir (tavelure) : sujet et corrigé n'en parlent pas. C'est notre choix, le cadre ne l'écrit pas.
- Les cellules dispersées en 2n : on ne les enseigne pas comme une notion. On les rencontre dans le sujet 2021 N (`seul`) et dans G10.

## 2. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** La poussière du dos d'une fougère ne donne pas une petite fougère feuillée, mais une petite lame verte.
2. **Compter.** La mitose garde le nombre. La lame, née d'un grain en n, est tout entière en n : un corps peut être en n.
3. **Deux événements.** Sur tout le trajet, le nombre ne change que deux fois : à la méiose, à la fécondation.
4. **La roue.** On ferme la boucle. Une seule chose reste libre : la place de la méiose entre deux fécondations.
5. **Trois vies.** Méiose juste avant la fécondation (l'Homme), loin d'elle (la fougère), juste après (la tavelure).
6. **Les types.** Leur nom dit dans quelle phase un corps pousse.
7. **Les mots.** Spore et gamète, d'après ce que la cellule fait. La méiose ne donne pas toujours des gamètes. Pause.
   Puis génération sporogène et gamétogène, d'après ce que le corps produit.
8. **Le dessin.** Le bon dessin parmi trois ; ses symboles ; les deux méioses du diplophasique ; **l'ordre des gestes** ; la
   phrase qui caractérise le type.
9. **La méthode.** Partir de l'union, suivre les mitoses, trouver la seule place qui reste pour la méiose.
10. **La copie.** Un exemple commenté, deux sujets guidés, un sujet seul.

## 3. Nom, titres, parties

Un titre ne donne jamais la réponse de l'étape qui le suit.

| Élément | Texte |
|---|---|
| Nom de code, place | `cycles` ; dans `pilotes.ts`, entre `meiose` et `transmission` ; `filieres: ["sm-a"]`, comme `biometrie` |
| Titre à l'écran | « La poussière de la fougère » |
| Titre au catalogue | « Cycles de développement et cycles chromosomiques (SM-A) » |
| `pourquoi` (4 lignes) | « **Une poussière à semer.** Tu paries sur ce qui se passe. » · « **Une roue à régler.** Tu déplaces la méiose, et tu regardes ce qui change. » · « **Un cercle à tracer.** Une feuille, un crayon, cinq gestes. » · « **La rigueur du bac.** Quatre exercices réels de SM-A, avec le barème des corrigés. » |

`BEATS` : 0 « Une poussière à semer » (1 à 3) · 1 « La roue » (4 à 8) · 2 « Les mots » (9 à 12, la pause en 11) · 3 « Le dessin »
(13 à 17) · 4 « Au bac : un exemple » (18 à 22) · 5 « Au bac : à toi » (23 à 28) · 6 « Bilan » (29, 30).

## 4. La figure-clé : la roue

**Pas un type de scène nouveau.** `roue` réunit deux modèles existants, copiés dans les fichiers de la leçon :

| Repris de | Quoi |
|---|---|
| `schema`, `meiose-scenes-c.js` ; contrôle `ctl: schema`, `meiose-moteur.js` | repères numérotés, légendes à choisir, légende fausse grisée avec un indice |
| `sarcomere`, `muscle-scenes-b.js` ; curseur `type="range"` et boutons + / −, `muscle-moteur.js` | figure calculée à partir d'un seul paramètre continu |
| `deriv` et `ctl: lignes`, `meiose-moteur.js` | des lignes de texte révélées une à une, la figure avance avec elles (`tracer`) |
| `quiz`, `bac`, `end` de `meiose` | rien ne change, sauf le contenu |

**Ce qu'elle dessine**, d'après les corrigés (synthèse « La figure attendue »). Un cercle lu dans le sens des aiguilles d'une
montre. La fécondation est fixe, à droite (0°). Trait **simple** : n. Trait **double** : 2n. Méiose : deux barres courtes
parallèles, puis un éventail de quatre branches. **Le trait simple repart d'une seule des quatre branches.** Fécondation : une barre
où arrivent deux traits simples ; dessous, un petit cercle, le zygote. Un second arc, dehors, apporte le second gamète.

| Paramètre | Sens |
|---|---|
| `m`, de 0,1 à 0,9 | part du cercle en trait double, donc place de la méiose : angle = 360° × m. 0,1 : juste sous la fécondation (2018 N) ; 0,5 : à gauche (2025 N, 2026 N) ; 0,9 : en haut à droite (2023 R) |
| `ouv`, 0 à 1 | 0 : la chaîne à plat ; 1 : la boucle fermée |
| `trait`, 0 à 1 | 0 : tout en gris, un seul trait ; 1 : simples et doubles visibles |
| `ext`, 0 à 1 | pour le diplophasique (2023 R) : un court arc double, dehors, et sa propre méiose. De **chaque** éventail, une seule branche se prolonge, en trait simple et fin, jusqu'à la barre de fécondation ; « Gamètes » est écrit deux fois |
| `gest`, 0 à 5 | les cinq gestes de `tracer`, dessinés l'un après l'autre |
| `et` ; `rep`, `pl` | étiquettes montrées ; repères et légendes posées |

**Règles de la figure**
- Un arc dit « ce qui est vécu dans cette phase », pas une durée. Le dire une fois, à `glisser`.
- Un seul rouge : l'élément en question à cette étape, jamais une des phases. L'encre pour tout le reste.
- Avant une question : `trait: 0` si la réponse est n ou 2n ; pas d'étiquette « Méiose » si la réponse est sa place. L'`aria-label`
  ne nomme ni le type ni la phase. L'`aria-valuetext` du curseur donne une position neutre (« méiose à 9 heures »).
- Quatre branches, toujours : c'est le symbole des corrigés. Ne jamais écrire « quatre gamètes » ni « quatre spores » à côté (§11).
- À 390 px : texte ≥ 11 px, quatre étiquettes au plus autour du cercle ; au-delà, repères numérotés et clé dessous.
- Rien ne démarre seul. Mouvement réduit : la figure passe à l'état final.

**La liste à cocher** (`LISTE`), la même aux étapes 21, 25, 27 et 28, après le corrigé redessiné, devant la feuille de l'élève :
le cercle et la légende des deux traits · la fécondation (une barre, deux gamètes qui arrivent) · le zygote juste dessous · la
méiose à sa place (deux barres, quatre branches) · la formule de chaque phase, n et 2n · les noms et les lettres du sujet · le
type. À dire une fois, à `bac-figure` : « Cette liste est la nôtre. Le corrigé donne 0,75 pour la figure entière. » Appui : deux
corrigés arabes (2010 R, 2012 R, lecture rapide) nomment la place de la méiose, celle de la fécondation et la formule de chaque phase.

**Outils** (`cycles-outils.js`), seule source de toute réponse, dans la leçon et les exercices :

```js
// un cycle : la suite des stades à partir de la cellule-œuf, et ce qui mène à chacun
{ stades: [{ nom, corps: true | false }], liens: ["mitoses" | "meiose" | "fecondation"], n }
phases(c)   // "2n" ou "n" pour chaque stade : 2n après la fécondation, n après la méiose, gardé par les mitoses
type(c)     // corps en 2n et en n : haplodiplo ; en 2n seulement : diplo ; en n seulement : haplo
role(c, i)  // "sporogene", "gametogene" ou null, d'après ce que le stade produit
```

Au chargement, le fichier lève une erreur si un cycle n'a pas exactement une place de méiose et une fécondation, ou si *Allomyces*,
*Coelomomyces*, *Antithamnion*, la tulipe, *Venturia* et *Helix pomatia* ne redonnent pas le type de leur corrigé.

## 5. Les 30 étapes

P = pari sans réponse notée (`BET`), avec `vrai: true` sur l'option établie (A10) ; ses options ne sont **pas** mélangées par le noyau,
leur ordre est donc celui d'ici. Q = question (`VF`, second essai après l'indice, options mélangées sauf `fixe: true`). M =
manipulation (`ctl` + `need`). ✓ la bonne ; C1 à C9 : la conception du leurre (§6). La dernière phrase du texte est la phrase `fort`.

### Partie 0. Une poussière à semer

**1. `semis`, P (P1)** · tag « Berlin, 1847 »
- Texte : « Sous les feuilles d'une fougère, il y a une poussière brune. » « Un naturaliste, Leszczyc-Sumiński, la sème et regarde
  au microscope. » « Que donne un grain, seul, sur un sol humide ? »
- Avant : la feuille vue de dos, un grain agrandi, un sol vide.
- « Une petite fougère, avec tige et feuilles » (C1, le grain pris pour une graine) : « Tu as pensé à une graine. Il pousse autre
  chose : une petite lame verte, sans tige ni feuilles. »
- « Une petite plante très différente de la fougère » (`vrai`) : « C'est ce qu'on voit : une petite lame verte en forme de cœur,
  sans tige ni feuilles. »
- « Rien, s'il ne rencontre pas un autre grain » (C1) : « Tu as pensé à un gamète, qui doit s'unir à un autre. Ce grain germe
  seul : il donne une petite lame verte. »
- Après : la lame pousse. Suite : « Pourtant, une fougère naîtra de cette lame. »

**2. `lame`, Q** · sujet « les chromosomes de la lame »
- Texte : « La fougère a des cellules à 2n chromosomes. » « Le grain est une seule cellule, née d'une méiose. Il se divise par
  mitoses, qui copient ses chromosomes, et donne la lame. » « Que contiennent les cellules de la lame ? »
- Avant : grain → lame, sans n ni 2n sur le dessin.
- ✓ « n chromosomes » : « Oui : la mitose garde le nombre. Un corps de nombreuses cellules peut être tout entier en n. »
- ✗ « 2n chromosomes » (C4) : « Tu as donné à la lame le nombre de la fougère. Elle vient du grain, qui a n chromosomes, et la mitose
  garde ce nombre. » Indice : « Combien de chromosomes a le grain, juste après la méiose ? »
- ✗ « n, puis 2n en grandissant » (C6) : « Tu as fait doubler le nombre en grandissant. Seule une fécondation ajoute un second
  lot. » Indice : « Une mitose copie : le nombre change-t-il ? »

**3. `gametes-lame`, Q** · sujet « l'origine des gamètes de la lame »
- Texte : « Sur la lame se forment des gamètes. » « Deux d'entre eux s'unissent, et une jeune fougère pousse. » « Comment la lame
  fabrique-t-elle ses gamètes ? »
- Avant : la lame, deux gamètes, un « ? » sur la flèche qui y mène.
- ✓ « Par mitose, et ils ont n chromosomes » : « Oui : la lame est en n, ses gamètes aussi. Le nombre ne change pas. »
- ✗ « Par méiose, et ils ont n chromosomes » (C7) : « Tu as suivi la règle des animaux. Ici la lame est déjà en n : elle n'a plus de
  paires à séparer. » Indice : « Reste-t-il des paires d'homologues dans une cellule en n ? »
- ✗ « Par mitose, et ils ont 2n chromosomes » : « Tu as lié mitose et 2n. La mitose garde le nombre de départ, et la lame est en
  n. » Indice : « Combien de chromosomes ont les cellules de la lame ? »
- Après : la jeune fougère sort de la lame. Détail replié : l'accueil fait à Leszczyc-Sumiński (§7).

### Partie 1. La roue

**4. `deux-evenements`, Q** · sujet « suivre le nombre sur un tour »
- Texte : « Voici tout le trajet : cellule-œuf, fougère, grain, lame, gamètes, cellule-œuf. » « Suis le nombre de chromosomes. » « Combien
  de fois change-t-il ? »
- Avant : la chaîne à plat (`ouv: 0, trait: 0`), aucun événement nommé.
- ✓ « Deux fois » : « Oui : 2n devient n à la méiose, n redevient 2n à la fécondation. »
- ✗ « Une seule fois » : « Tu as vu un seul passage. S'il était seul, le nombre ne reviendrait jamais à 2n. » Indice : « Pars de la
  cellule-œuf : retrouves-tu 2n à la fin ? »
- ✗ « À chaque étape » (C6) : « Tu as fait changer le nombre quand la forme change. Une cellule-œuf devient fougère par
  mitoses, sans changer de nombre. » Indice : « De la cellule-œuf à la fougère, quelle division travaille ? »
- Après : la chaîne se ferme, puis les traits apparaissent, m = 0,5. « La boucle se ferme. Un seul trait : *n*. Deux traits : 2*n*.
  À chaque tour, le nombre redevient le même. »

**5. `homme`, P (P2)**
- Texte : « Chez toi aussi, il y a une méiose et une fécondation. » « Sur ce cercle vide, la fécondation est à droite, et on tourne
  comme une montre. » « Où mets-tu la méiose de l'Homme ? »
- Avant : un cercle gris, trois repères 1 (sous la fécondation), 2 (à gauche), 3 (en haut à droite). La roue de la fougère
  n'est plus à l'écran.
- « En 1, juste après la fécondation » : « Alors ton corps serait en n. Il est en 2n = 46 : la méiose vient en 3, quand se forment
  les gamètes. »
- « En 2, à mi-chemin » (C8) : « Alors un corps en n vivrait après la méiose, comme la lame. Chez l'Homme, seuls les gamètes sont en
  n : c'est 3. »
- « En 3, juste avant la fécondation » (`vrai`) : « C'est là : ton corps est en 2n = 46, et seuls les gamètes ont 23 chromosomes. »
- Après : la méiose se pose en 3, le trait double court jusqu'à elle.

**6. `glisser`, M**
- Texte : « À chaque tour, une méiose et une fécondation. Seule la place de la méiose change. » « Règle la roue pour chaque vie, puis
  valide. »
- La roue part de m = 0,5. Curseur « place de la méiose », deux butées qui accrochent (m = 0,1 et m = 0,9). Trois cartes, une à la
  fois : 1 « En n, seulement les gamètes. » (butée 0,9) · 2 « En 2n, seulement la cellule-œuf. » (butée 0,1) · 3 « Un corps en 2n, puis
  un corps en n. » (toute place entre les butées). La carte 3 vient en dernier : la roue y est déjà au départ.
- **La lecture ne s'affiche qu'après « Valider ».** 1 : « Un corps en 2n. Puis la méiose, les gamètes, et tout de suite la
  fécondation. » 2 : « Tout de suite la méiose. Puis un corps en n. » 3 : « De la fécondation à la méiose, un corps en 2n. De la méiose
  à la fécondation, un corps en n. »
- Retours d'erreur : carte 1 « Ici, un corps pousse encore en n après la méiose. Rapproche-la de la fécondation qui suit. » ; carte 2
  « Ici, un corps pousse en 2n avant la méiose. Colle-la à la cellule-œuf. » ; carte 3 « Ici, une seule des deux phases a un corps.
  Écarte la méiose de la fécondation. »
- `need` : trois cartes validées ; `needLabel` : « Règle les trois vies » ; « Montre-moi » après deux erreurs sur une carte.
- Après : « Le cercle ne mesure pas le temps : il montre ce qui est vécu. »

**7. `tavelure`, Q** · sujet « lire un cycle » · tag « SM-A, 2018 normale »
- Texte : « Le champignon de la tavelure tache les feuilles du pommier. » « Le sujet dit : "Les cellules œufs obtenues entrent en
  méiose suivie d'une mitose". Les cellules qui en sortent germent sur les feuilles, par mitoses. » « Le champignon qui tache la
  feuille vit… »
- Avant : la chaîne à plat, en gris : cellule-œuf, asque, grains à deux cellules, champignon sur la feuille, filaments.
- ✓ « en n » : « Oui : la méiose suit tout de suite la fécondation. Seule la cellule-œuf est en 2n. »
- ✗ « en 2n » (C4) : « Tu as mis en 2n ce qui est grand. La cellule-œuf fait sa méiose dès le début : tout ce qui pousse
  ensuite est en n. » Indice : « La méiose a-t-elle lieu avant ou après la naissance du champignon ? »
- ✗ « en 2n, puis en n » (C8) : « Tu as suivi la fougère. Ici aucun corps ne pousse à partir de la cellule-œuf avant la méiose. »
  Indice : « La cellule-œuf se divise-t-elle par mitoses avant sa méiose ? »
- Après : le cercle se ferme, m = 0,1. Les deux lignes du corrigé, mot pour mot, avec 0,5 pt chacune : elles demandent une formule
  **et** sa raison. « Le corrigé écrit "Zygote" : c'est l'autre nom de la [[zygote|cellule-œuf]]. »

**8. `types`, Q** · sujet « nommer le type »
- Texte : « *Haplo* veut dire simple, *diplo* veut dire double : comme les traits. » « Le nom du cycle dit dans quelle phase un corps
  pousse. » « La fougère a un corps en 2n et un corps en n : son cycle est *haplodiplophasique*. » « Et celui de la tavelure ? »
- Avant : les trois roues, sans nom sous la tavelure ni sous l'Homme.
- ✓ « Haplophasique » : « Oui : un corps pousse en n. La phase 2n se réduit à la cellule-œuf. »
- ✗ « Haplodiplophasique » (C8) : « Tu as compté la cellule-œuf comme une vie en 2n. Elle existe toujours ; ce qui compte ici, c'est
  qu'aucun corps ne pousse en 2n. » Indice : « Y a-t-il un corps en 2n chez la tavelure ? »
- ✗ « Diplophasique » : « Tu as inversé. *Diplo* veut dire double, et le champignon vit en n. » Indice : « *Haplo* ou *diplo* : lequel
  va avec un seul trait ? »
- Après : les trois noms se posent (Homme : diplophasique).

### Partie 2. Les mots

**9. `spore-gamete`, Q** · sujet « spore ou gamète »
- Texte : « Deux cellules en n, qui se ressemblent. » « L'une germe seule : c'est une [[spore|spore]]. L'autre doit s'unir à une
  autre : c'est un gamète. » « Et la poussière du dos de la fougère ? »
- Avant : la feuille et la poussière seules ; pas la lame.
- ✓ « Des spores, car chaque grain a donné une lame » : « Oui : le grain a germé seul, sans s'unir à un autre. »
- ✗ « Des gamètes, car elles sont en n » (C1) : « Tu as jugé sur le nombre. Ici, spore et gamète sont en n tous les deux ; ce qui les
  distingue, c'est ce qu'ils font. » Indice : « Le grain a-t-il eu besoin d'un autre grain ? »
- ✗ « Des graines, car elles donnent une plante » (C1) : « Tu as pensé aux plantes à fleurs. Une graine contient déjà un embryon ; ce
  grain est une seule cellule. » Indice : « Combien de cellules dans un grain de cette poussière ? »

**10. `meiose-donne`, Q** · sujet « ce que donne la méiose »
- Texte : « Reprends les trois vies : la fougère, l'Homme, la tavelure. » « La méiose y donne toujours des cellules en n. » « Où donne-t-elle
  des gamètes ? »
- Avant : les trois roues, « ? » au bout de chaque éventail.
- ✓ « Chez l'Homme » : « Oui, et là seulement : chez la fougère et la tavelure, la méiose donne des spores, qui germent. »
- ✗ « Chez l'Homme et la fougère » (C2) : « La fougère a bien des gamètes, mais ils viennent de la lame, par mitose. Sa méiose donne
  des spores. » Indice : « Les gamètes de la fougère viennent-ils de la feuille ou de la lame ? »
- ✗ « Dans les trois vies » (C2) : « Tu as étendu à tous la règle des animaux. Après la méiose de la fougère, la cellule germe : c'est
  une spore. » Indice : « Que fait la cellule qui sort de la méiose de la fougère ? »

**11. `rappel`, Q (Vérifie), pause** · tag « Pause » · sujet « nommer le type »
- Texte : « Fais une pause, puis réponds de mémoire. » « Une algue inventée : sa cellule-œuf donne un corps, qui fait la méiose ; les
  cellules obtenues germent en un second corps, qui donne les gamètes. » « Quel est son type de cycle ? »
- Avant : ni roue ni tableau.
- ✓ « Haplodiplophasique » : « Oui : un corps en 2n, puis un corps en n. »
- ✗ « Diplophasique » (C4) : « Tu as cru les deux corps en 2n. Le second vient de cellules nées d'une méiose : il est en n. »
  Indice : « Le second corps vient de cellules en n ou en 2n ? »
- ✗ « Haplophasique » : « Tu as oublié le premier corps. Il vient de la cellule-œuf par mitoses : il est en 2n. » Indice :
  « Que donne la cellule-œuf, avant la méiose ? »

**12. `generations`, Q** · sujet « sporogène ou gamétogène »
- Texte : « Un corps prend le nom de ce qu'il produit. » « S'il donne des spores, c'est la génération sporogène. S'il donne des gamètes,
  la génération gamétogène. » « Chez la fougère, quelle est la génération gamétogène ? »
- Avant : la roue m = 0,5, deux dessins, aucun nom.
- ✓ « La petite lame verte » : « Oui : c'est elle qui produit les gamètes. »
- ✗ « La grande fougère feuillée » (C3) : « Tu as choisi la plante qu'on voit. Elle produit des spores : c'est la génération
  sporogène. » Indice : « Que trouve-t-on sous ses feuilles ? »
- ✗ « La poussière brune » (C1) : « La poussière, ce sont des spores. Une génération est un corps, et celui qui donne les gamètes est la
  lame. » Indice : « D'où sortent les deux cellules qui s'unissent ? »
- Après : « Pour une plante ou une algue, on dit aussi [[sporophyte|sporophyte]] et [[gametophyte|gamétophyte]]. La lame s'appelle le
  [[prothalle|prothalle]]. » Détail replié « Et une plante à fleurs ? » (§11).

### Partie 3. Le dessin

**13. `deux-cycles`, Q** · sujet « quel dessin rendre »
- Texte : « Un sujet demande : "Réalisez le cycle chromosomique". Il s'agit de la fougère. » « Quel dessin rends-tu ? »
- Avant : trois vignettes sans titre : 1, la boucle des organismes avec des flèches ; 2, un cercle à trait simple et à trait double ;
  3, une cellule en méiose.
- ✓ « Le dessin 2 » : « Oui : il montre les phases n et 2n, et les deux événements qui font passer de l'une à l'autre. »
- ✗ « Le dessin 1 » (C5) : « C'est le cycle de développement : les organismes et les étapes. On te demande ici les chromosomes. »
  Indice : « Où lis-tu n et 2n ? »
- ✗ « Le dessin 3 » : « C'est une seule division. Le cycle suit toute une vie, d'une fécondation à la suivante. » Indice : « Ce dessin
  montre-t-il une fécondation ? »
- Après : les deux noms se posent, avec leurs fiches [[cycle-dev]] et [[cycle-chrom]]. « Le bac peut demander les deux, l'un après
  l'autre. » (2025 N : 0,75 et 1 pt.)

**14. `symboles`, M (`ctl: schema`)**
- Texte : « Voici le cercle des corrigés du bac. » « Pose les sept légendes. »
- Roue m = 0,5, trait visible. Repères : 1 trait simple « haplophase (n) » ; 2 trait double « diplophase (2n) » ; 3 deux barres
  et quatre branches « méiose » ; 4 le bout des branches « spores » ; 5 les deux traits qui arrivent « gamètes » ; 6 la barre
  « fécondation » ; 7 petit cercle « zygote ». Légende de trop : « mitose » (« Ce dessin ne montre que les deux événements qui changent le
  nombre. »). Erreur attendue en 4 : « gamètes » (C2), indice « Que font ces cellules : germer ou s'unir ? »
- Après : « sporophyte (2n) » et « gamétophyte (n) » se posent sur les deux moitiés, comme en 2021 et en 2022. « Des corrigés écrivent
  "phase haploïde" et "phase diploïde". »

**15. `deux-meioses`, Q** · sujet « combien de méioses dessiner »
- Texte : « Passe au cercle de l'Homme. » « Chez lui, la méiose donne directement les gamètes. » « Combien de symboles de méiose
  dessines-tu ? »
- Avant : la roue m = 0,9 ; la barre de fécondation et ses deux traits ; aucun symbole de méiose.
- ✓ « Deux : un par gamète » : « Oui : deux gamètes arrivent à la fécondation, et chacun sort de sa propre méiose. »
- ✗ « Un : un seul par cycle » (C8) : « C'est vrai pour la fougère : sa méiose donne des spores, et les gamètes viennent plus tard.
  Ici, chaque gamète sort d'une méiose. » Indice : « Combien de gamètes arrivent à la fécondation ? »
- ✗ « Quatre : un par cellule » : « Tu as compté les cellules produites. Les quatre branches sont déjà dans le symbole. » Indice :
  « Que montrent les quatre branches de l'éventail ? »
- Après : `ext: 1`. « Chez la femelle, une seule des quatre cellules devient un gamète. On dessine quand même les quatre branches. »

**16. `tracer`, Q avec `deriv`** · sujet « l'ordre des gestes »
- Texte : « Prends une feuille. Trace en même temps que la figure. »
- Lignes, une à une ; la roue se dessine avec elles (`gest` 1 à 5, m = 0,5) :
  1. « Un cercle. À droite, la fécondation : une barre, où deux traits arrivent. »
  2. « Juste dessous, un petit cercle : le zygote. »
  3. « De là, deux traits (2n), jusqu'à la méiose : deux barres, quatre branches. »
  4. « D'une seule branche, un seul trait (n), jusqu'à la fécondation. »
  5. « Les noms, les formules n et 2n, et la légende des traits. »
- Question : « Quel geste décide du type du cycle ? »
- ✓ « Placer la méiose » : « Oui : c'est là que deux traits deviennent un seul. »
- ✗ « Placer la fécondation » : « Dans nos trois cercles, elle est à droite. Ce qui bouge, c'est la méiose. » Indice : « Laquelle as-tu
  déplacée sur la roue ? »
- ✗ « Écrire les noms » : « Les noms suivent les traits. Le type est déjà fixé quand tu les écris. » Indice : « Que faut-il savoir
  avant d'écrire n ou 2n ? »

**17. `justifier`, Q** · sujet « caractériser un type »
- Texte : « Le bac peut demander ce qui caractérise un type de cycle, ou de justifier ton choix. Une phrase suffit. » « Laquelle va avec
  un cycle diplophasique ? »
- Avant : aucune roue.
- ✓ « La fécondation suit immédiatement la méiose » : « Oui, c'est la phrase d'un corrigé, en 2020. La méiose, puis tout de suite la
  fécondation : seuls les gamètes sont en n. »
- ✗ « La méiose suit immédiatement la fécondation » : « Cette phrase veut dire : la fécondation d'abord, la méiose ensuite. C'est
  l'haplophasique. » Indice : « Dans "A suit B", lequel vient en premier ? »
- ✗ « L'organisme le plus visible est en 2n » (C3) : « C'est vrai aussi de la fougère, qui est haplodiplophasique. La taille ne décide
  pas ; la place de la méiose, oui. » Indice : « Cette phrase serait-elle fausse pour la fougère ? »
- Après : un tableau de trois lignes, une par type, avec les phrases des corrigés (§8). « En 2020, deux caractéristiques valaient 1 pt.
  En 2017, justifier le type valait 0,25 pt. »

### Partie 4. Au bac : un exemple commenté (SM-A 2026 normale, *Allomyces*, 2 pts)

Énoncé mot pour mot ; document redessiné au trait d'après la description du fichier de sujets, **avec ses treize flèches** et sa
cellule à deux noyaux, sans légende (sous la figure, une fois : « Les deux cellules viennent de s'unir ; leurs noyaux, pas encore. »).
**Ni n, ni 2n, ni « méiose », ni « fécondation » sur le document.** Le texte passe dans un panneau repliable après l'étape 18.

**18. `bac-geste`, Q** · sujet « la méthode »
- Texte : « Voici le sujet de 2026. Lis l'énoncé, puis le document. » « Par quoi commences-tu ? »
- ✓ « Par l'union : elle donne une cellule en 2n » : « Oui : l'énoncé dit où elle est. De là, tu suis les mitoses. »
- ✗ « Par la méiose : elle donne des cellules en n » : « C'est ce qu'on cherche, mais l'énoncé ne dit pas où elle est. Pars de ce qu'il
  dit : l'union. » Indice : « L'énoncé dit-il où se fait la méiose ? »
- ✗ « Par le thalle (I) : l'énoncé commence par lui » : « L'énoncé ne dit pas si ce thalle est en n ou en 2n. L'union, elle, donne du 2n à
  coup sûr. » Indice : « Sais-tu déjà si le thalle (I) est en n ou en 2n ? »
- Après, la méthode, reprise dans `fin` : « 1. L'union donne une cellule en 2n. 2. Une mitose garde le nombre. 3. Les cellules qui
  s'unissent sont en n. 4. Entre les deux, une seule place pour la méiose. » « L'union des deux cellules (b₁) et (b₂) » se souligne.

**19. `bac-meiose`, Q** · sujet « trouver la méiose »
- Texte : « L'énoncé ne dit pas où est la méiose. » « Pars de (c), et suis les mitoses. Puis remonte depuis (b₁) et (b₂). » « Où 2n
  devient-il n ? »
- ✓ « Dans la structure (A) » : « Oui, c'est déduit. (c) donne le thalle (I) par mitoses : 2n. Les cellules (a) germent, et tout ce qui
  suit est en n. »
- ✗ « Dans (B₁) et (B₂) » (C2) : « Tu as mis la méiose avant les gamètes. L'énoncé dit "par mitoses" : le thalle (II) est déjà en n. »
  Indice : « Relis ce que l'énoncé dit des cellules (b₁) et (b₂). »
- ✗ « Dans la cellule (c) » (C8) : « Tu as suivi la tavelure. Ici (c) se divise par mitoses et donne le thalle (I). » Indice : « Que
  devient la cellule (c) ? »

**20. `bac-thalles`, Q** · sujet « justifier une génération » · 0,5 + 0,5 pt
- Texte : « Question 1. Voici la ligne du corrigé pour le thalle (I). » [ligne mot pour mot] « Quelle phrase écris-tu pour le thalle (II) ? »
- ✓ « gamétogène, n = 8, car il produit des gamètes par mitose » : « Oui : le nom, la formule, et *car* suivi de ce qu'il produit. »
- ✗ « gamétogène, 2n = 16, car il produit des gamètes par méiose » (C7) : « Tu as suivi la règle des animaux. L'énoncé dit "par
  mitoses" : le thalle (II) est déjà en n. » Indice : « Par quelle division (b₁) et (b₂) sont-elles produites ? »
- ✗ « sporogène, n = 8, car il produit des spores par mitose » (C1) : « (b₁) et (b₂) s'unissent : ce sont des gamètes. Une spore germe
  seule. » Indice : « Que font (b₁) et (b₂) après leur libération ? »
- Après : la ligne du corrigé pour le thalle (II). « Le corrigé ajoute "acceptez toute réponse correcte" : tes mots peuvent changer, pas
  les trois éléments. »

**21. `bac-figure`, M (`ctl: schema`, un seul contrôle)** · 0,75 pt
- Texte : « Question 2. Trace d'abord ton cercle en entier sur une feuille. » « Puis pose ici les sept légendes, et compare avec ton
  dessin. »
- Roue m = 0,5, traits visibles, sans légende. À poser : « Thalle I (2n) », « Méiose », « a », « Thalle II (n) », « b₁ et b₂ »,
  « Fécondation », « c ». Erreur attendue : « a » à la place de « b₁ et b₂ » (C1), indice « (a) s'unit-elle à une autre cellule ? »
- Après : la figure du corrigé redessinée, puis `LISTE`. « Tu peux tourner ton cercle : un corrigé dit "Accepter toute représentation
  correcte". Prends quand même une habitude : la fécondation à droite. »

**22. `bac-type`, Q** · sujet « nommer le type » · 0,25 pt
- Texte : « Dernière ligne : le type, avec une phrase pour le justifier. » « Laquelle écris-tu ? »
- ✓ « Haplodiplophasique : un thalle en 2n, un thalle en n » : « Oui : 0,25 pour le type. La phrase n'est pas demandée ici ; elle
  montre que tu ne devines pas. »
- ✗ « Diplophasique : l'énoncé donne la formule 2n = 16 » (C8) : « La formule d'une espèce s'écrit en 2n. Elle ne dit pas ce qui est
  vécu en n. » Indice : « Le thalle (II) est-il en n ou en 2n ? »
- ✗ « Haplophasique : les spores et les gamètes sont en n » : « C'est vrai aussi d'autres cycles. Il faut regarder les corps : le
  thalle (I) est en 2n. » Indice : « Y a-t-il un corps en 2n ? »

### Partie 5. Au bac : à toi

**SM-A 2025 normale, *Coelomomyces psorophorae*, 2,75 pts** (étapes 23 à 25). Le document n'a aucune flèche : l'ordre se lit dans le
texte. **On raisonne par les rôles**, parce que l'énoncé ne place pas la méiose et qu'aucun nombre ne la trahit.

**23. `bac2-generations`, Q, `fixe`** · 0,5 + 0,5 pt · sujet « justifier une génération »
- Texte : la question 1, mot pour mot. « Voici les choix de la version adaptée de la même épreuve. » « Dans le cycle du parasite étudié,
  le mycélium "D" représente la génération : »
- Options, mot pour mot : a « gamétogène diploïde qui produit les gamètes » ✗ (C7) ; b « gamétogène haploïde qui produit les gamètes » ✓ ;
  c « sporogène diploïde qui produit les spores » ✗ (C1) ; d « sporogène haploïde qui produit les spores » ✗ (C1).
- Retours : b « Oui : (a) et (a') fusionnent, ce sont des gamètes. Deux générations alternent, comme chez la fougère : celle qui donne
  les gamètes est en n. » ; a « Le rôle est bon, pas la formule. Deux générations alternent, comme chez la fougère : celle qui donne les
  gamètes est en n. » ; c « (a) et (a') fusionnent : ce sont des gamètes, pas des spores. Revois aussi la formule. » ; d « Tu as la bonne
  formule. Mais (a) et (a') fusionnent : ce sont des gamètes. » Indices : « Chez la fougère, la lame est-elle en n ou en 2n ? » (a) ;
  « Que font (a) et (a') ? » (c, d).
- Après : « À toi pour "B" : *génération … car il produit … qui …* » Dessous, un volet « Voir les deux lignes du corrigé », mot pour mot.
  Le corrigé de l'épreuve ordinaire ne donne pas n et 2n ici : le dire.

**24. `bac2-cycle`, Q** · 0,75 pt · sujet « trouver la méiose »
- Texte : « Question 2. Range les lettres en rond sur ta feuille, dans l'ordre de la vie. » « L'énoncé ne dit pas où est la méiose : on la
  déduit des rôles. » « Où l'écris-tu ? »
- Avant : les lettres A, a, a', b, B, C, d, D **en vrac**, sans flèche.
- ✓ « Entre "C" et (d) » : « Oui, comme le corrigé. (d) germe sans s'unir : c'est une spore, et "B", né de (b), est la génération
  sporogène, en 2n. »
- ✗ « Entre "D" et "A" » (C2) : « Tu as mis la méiose avant les gamètes. "D" est la génération gamétogène, déjà en n : ses gamètes
  viennent d'une mitose. » Indice : « Laquelle germe sans s'unir : (a) ou (d) ? » (C'est l'erreur du schéma a de la version adaptée.)
- ✗ « Entre (b) et "B" » (C8) : « Tu as suivi la tavelure. Ici (b) devient d'abord un mycélium, "B", qui donne les spores. » Indice :
  « Que devient (b) dans la larve ? »
- Après : le schéma du corrigé redessiné : deux flèches de A vers a et a', qui convergent vers b (« Fécondation »), puis B, C, d, D, et
  retour en A ; « Méiose » sur la flèche de C à d. « L'énoncé ne place pas la méiose. Le corrigé la place entre "C" et (d). »

**25. `bac2-figure`, Q** · 0,75 + 0,25 pt · sujet « la figure du parasite »
- Texte : « Question 3. Trace le cycle chromosomique sur ta feuille, avec son type. » « Sur ton dessin, qu'as-tu mis du côté du trait
  simple ? »
- Avant : aucun cercle.
- ✓ « (d), "D", (a) et (a') » : « Oui : tout ce qui va de la méiose à la fécondation est en n. »
- ✗ « "B", "C" et (d) » : « Tu as mis en n ce qui vient de (b) avant la méiose. Le trait simple commence après elle. » Indice : « Quel
  trait part de la cellule (b) ? »
- ✗ « (a), (a') et (b) » : « (b) naît de la fécondation : elle est déjà en 2n. » Indice : « (b) est-elle avant ou après la
  fécondation ? »
- Après : la figure du corrigé redessinée et son type, puis `LISTE`. Dessous, en petit, les trois cercles de la version adaptée avec leurs
  noms.

**SM-A 2023 rattrapage, l'escargot *Helix pomatia*, 2 pts** (étapes 26 et 27). Raison : 7 exercices sur 15 sont diplophasiques.

**26. `bac3-cellules`, Q** · 0,25 pt par cellule · sujet « la formule d'une cellule »
- Texte : l'énoncé en panneau ; puis « L'escargot a 54 chromosomes. » « La cellule (b₁) grossit et devient (b₂). (b₂) "subit deux
  divisions successives pour donner des cellules (b₃)". » « Quelle est la formule de (b₂) ? »
- Avant : le document 1 redessiné avec ses six légendes, sans flèche. Aucune formule.
- ✓ « 2n = 54, car elle va subir la méiose » : « Oui : les deux divisions successives sont la méiose, et (b₂) est encore avant. »
- ✗ « n = 27, car elle est déjà un gamète » (C9) : « Tu as sauté une étape. Le gamète est (b₃), après les deux divisions. » Indice :
  « (b₂) est-elle avant ou après les deux divisions ? »
- ✗ « 2n = 108, car elle a beaucoup grossi » (C6) : « Elle a grossi en gardant ses chromosomes. Des réserves dans le cytoplasme ne
  changent pas leur nombre. » Indice : « Que met (b₁) en réserve : des chromosomes ? »
- Après : le tableau du corrigé, les quatre lignes. Sous (b₁), « sans subir la méiose » : ajouter « comprends : pas encore ».

**27. `bac3-figure`, Q** · 0,75 + 0,25 pt · sujet « la figure de l'escargot »
- Texte : « Question 2. Trace le cycle chromosomique de l'escargot sur ta feuille, avec son type. » « Sur ton dessin, où est la méiose ? »
- Avant : aucun cercle.
- ✓ « Deux fois, juste avant la fécondation » : « Oui : un corps en 2n = 54, et seuls les gamètes sont en n = 27. »
- ✗ « Une fois, juste avant la fécondation » (C8) : « La place est bonne. Mais chaque gamète sort de sa propre méiose : il en faut
  deux. » Indice : « Combien de gamètes arrivent à la fécondation ? »
- ✗ « Deux fois, juste après la fécondation » : « Alors l'œuf ferait sa méiose aussitôt, et l'escargot serait en n. Or 2n = 54. »
  Indice : « Le corps de l'escargot est-il en n ou en 2n ? »
- Après : la figure du corrigé redessinée et son type, puis `LISTE`. « Chaque gamète sort de sa propre méiose : deux symboles, même si
  chaque escargot est mâle et femelle. »

**28. `seul`, Q** · tag « SM-A, 2021 normale » · sujet « le lieu de la méiose »
- L'exercice entier, 3 pts, tous sur le cycle. Énoncé mot pour mot en panneau, document redessiné avec ses flèches ; aucun cercle,
  aucune aide.
- Texte : « Dernier cycle, sans aide. Lis l'énoncé, réponds sur ta feuille, puis trace le cercle entier. » « Sur ton dessin, où est la
  méiose ? » (C'est la question 1 du sujet, payée 0,25.)
- ✓ « Au thalle III, qui donne les cellules (g) » : « Oui, c'est la réponse du corrigé. Chaque élément (f) libère "4 cellules (g)", la
  marque d'une méiose, et chacune germe. »
- ✗ « À l'organe (d), qui donne les cellules (e) » (C9) : « Tu as pris des cellules qui se dispersent pour des spores de méiose. Il n'y a
  qu'une méiose par tour, et les "4 cellules (g)" la placent plus loin. » Indice : « Quelles cellules sortent par quatre ? »
- ✗ « Au thalle I, qui donne les cellules (a) » (C7) : « (a) est un gamète, et le thalle I vient d'une cellule (g). Il est déjà en n :
  ses gamètes viennent d'une mitose. » Indice : « D'où vient le thalle I ? »
- Après : le corrigé des trois questions, mot pour mot, avec ses points ; la figure redessinée ; `LISTE`. Deux lignes de la leçon, dites
  comme telles : « Ici il y a deux gamétophytes, un mâle et un femelle : 0,5 pt chacun. » « Le corrigé ne parle pas des cellules (e).
  Réponse de la leçon : elles sont en 2n, car la méiose vient plus tard. »

### Partie 6. Bilan

**29. `q1`, Q, `fixe`** · SM-A 2023 normale, Partie I, II-4 (corrigé : c) · 0,5 pt · sujet « spore ou gamète »
- « Lors du cycle de développement, les spores : » a « haploïdes fusionnent pour donner des structures diploïdes » ✗ (C1) ; b « diploïdes
  fusionnent pour donner des structures diploïdes » ✗ (C1) ; c « haploïdes germent pour donner des structures haploïdes » ✓ ; d
  « diploïdes germent pour donner des structures haploïdes » ✗ (C6).
- Retours : c « Oui : une spore germe seule, par mitoses, et le nombre est gardé. » ; a « Tu as décrit des gamètes. Une spore germe
  seule. » ; b « Une spore ne fusionne pas. Et deux cellules en 2n donneraient 4n. » ; d « La germination se fait par mitoses : le
  nombre est gardé. » Indices : « Qui fusionne, la spore ou le gamète ? » (a, b) ; « La mitose change-t-elle le nombre ? » (d).

**30. `fin`**
- Retour à la poussière : « Une vie de fougère, c'est deux corps. La poussière menait à celui qu'on ne remarque pas. »
- « Méiose, fécondation, méiose, fécondation : à chaque tour, l'espèce garde son nombre de chromosomes. »
- La méthode en quatre lignes (étape 18), les cinq gestes (étape 16), puis « piège → exercice » (§6). « Un cycle comme la tavelure t'attend
  dans les exercices, à dessiner. »

## 6. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Une spore est un gamète (ou une graine) | `semis`, puis `spore-gamete` | `bac-thalles`, `bac-figure`, `bac2-generations`, `q1` | G3, G9 |
| C2 | La méiose donne toujours des gamètes | `meiose-donne` | `symboles`, `bac-meiose`, `bac2-cycle` | G3, G5 |
| C3 | Le type se lit sur l'organisme le plus visible | `justifier` | `generations` | G1, G4, G8 |
| C4 | Un corps de nombreuses cellules est en 2n | `lame` | `tavelure`, `rappel` | G2 |
| C5 | Cycle de développement = cycle chromosomique | `deux-cycles` | `bac2-cycle` (les deux dessins d'un même sujet) | G6 |
| C6 | Grandir, grossir ou germer change le nombre | `deux-evenements` | `lame`, `bac3-cellules`, `q1` | G2 |
| C7 | Un gamète vient toujours d'une méiose | `gametes-lame` | `bac-thalles`, `bac2-generations`, `seul` | G4, G5 |
| C8 | Le même cercle pour tous ; toute trace de 2n (ou de n) compte comme une phase vécue | `homme`, `types` | `deux-meioses`, `bac-type`, `bac2-cycle`, `bac3-figure` | G1, G6, G7 |
| C9 | Une cellule isolée ou dispersée est toujours en n | `seul` | `bac3-cellules` | G2, G10 |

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

Les deux autres places restent vides, exprès. En réserve : Hofmeister, 1851, l'alternance de deux générations chez les plantes [V :
Wikipedia, « Alternation of generations »] ; Strasburger, 1894, *Annals of Botany* 8, p. 281-316 [S : existence vérifiée, texte non lu].

**Faits sur la fougère** [V : Wikipedia, « Fern »] : prothalle vert, en forme de cœur ou de rein, gamètes par mitose, spores par méiose. Taille :
quelques millimètres [S]. La bible (T1) situe le mot « prothalle » au Tronc commun.

## 8. Citations du bac, mot pour mot

**Copier depuis `docs/sujets/svt/cycles-de-developpement.md`**, coquilles comprises.

| Étape | Citation | État |
|---|---|---|
| `bac-*` | 2026 N, Donnée 1, questions 1 et 2 ; corrigé RA 36F p. 1 | vérifié, second lecteur |
| `bac2-*` | 2025 N, Donnée 1, questions 1 à 3 ; corrigé NR - 36F p. 1-2 ; options de la version adaptée p. 4-5 | vérifié, second lecteur |
| `bac3-*` | 2023 R, Donnée 1, questions 1 et 2 ; corrigé RR 36F p. 1 | vérifié, second lecteur |
| `seul` | 2021 N, Exercice 1 entier ; corrigé NR 36F p. 1 | vérifié, second lecteur |
| `tavelure` | 2018 N, partie I ; corrigé NR36F p. 1-2 | vérifié, second lecteur |
| `q1`, `justifier`, fiche `cycle-dev` | 2023 N, Partie I, I-1, I-2-b, II-3, II-4 ; corrigé NR 36F p. 1 | vérifié, second lecteur |
| `justifier` | 2020 R, Partie I, I-2 ; corrigé RR 36F p. 1 | vérifié, second lecteur |
| `justifier` | 2017 N, Partie II, exercice 1-I, question 2 (sujet p. 3) ; corrigé NR 36F p. 1. Ce sujet n'a **pas** de question de cycle en Partie I | vérifié, second lecteur |
| fiches `spore`, `gametophyte` | 2021 R, Partie I, I ; corrigé RR 36F p. 1 | vérifié, second lecteur |
| G9 | 2020 R II-4, 2021 N II-4, 2023 N II-3 | vérifié, second lecteur |
| G9 | 2026 R, Partie I, II-1 à II-3 | énoncés vérifiés ; **corrigé introuvable**, réponses a, a, d **déduites**, à ne jamais dire officielles |

**Les phrases qui caractérisent un type** (tableau après `justifier`)

| Type | Phrases des corrigés |
|---|---|
| diplophasique | « Seul les gamètes sont haploïdes (n) » (sic) et « La fécondation suit immédiatement la méiose. » (2020 R : 0,5 pt chacune) ; « La phase haploïde est limitée aux gamètes. La fécondation a lieu juste après la meïose » (2017 N, sic : 0,25 pt) |
| haplophasique | « dans les cycles haplophasiques la méiose suit immédiatement la fécondation » (extrait de 2023 N, I-2-b) ; la méiose y « donne des spores » |
| haplodiplophasique | une génération « gamétogène haploïde et une génération sporogène diploïde » (2023 N, II-3, réponse b) |

À l'écran, la leçon écrit « Seuls les gamètes sont en n » en son nom, sans guillemets ; la phrase citée garde sa coquille.

**Quand la justification du type est payée.** Un seul sujet en français la demande, et son corrigé est le seul à l'imprimer : 2017 N
(« **déduisez, en justifiant votre réponse,** le type du cycle chromosomique de cet animal », 0,25 pt pour le type et 0,25 pour la
raison ; la figure est une autre question, 0,5 pt). Les quatorze autres corrigés d'exercice en français, 2018 R compris, n'en impriment
aucune. En Partie I, les caractéristiques se paient : 2020 R (1 pt, et « accepter d'autres caractéristiques d'un cycle
diplophasique »), 2023 N (deux différences, 0,5 pt).

**Ce que paie le corrigé.** Figure 0,75 + type 0,25 dans 10 sessions sur 15. Aucun corrigé français ne détaille la figure ; deux corrigés
arabes, 2010 R et 2012 R, nomment ce qu'ils exigent (place de la méiose, place de la fécondation, formule de chaque phase). 2017 N :
« Accepter toute représentation correcte ». 2018 R met la fécondation à gauche, et
2017 N en bas, avec deux méioses à quatre branches (p. 2, relue sur l'image).

## 9. Fiches de glossaire

- `spore` : « Cellule généralement haploïde capable de se développer pour donner un individu qui produit des gamètes. » (définition
  officielle, 2021 R). Puis, de nous : « Elle germe seule. Au bac 2022, un document écrit ce mot avant la méiose : dessine la spore après. »
- `gametophyte` : « végétal issu d'une spore destiné à produire les gamètes. » ou « une génération du cycle de vie qui produit des
  gamètes » (les deux dans le corrigé 2021 R). De nous : « Autre nom de la génération
  gamétogène, pour une plante ou une algue. »
- `sporophyte` : de nous, sur le même modèle ; aucune définition officielle trouvée.
- `cycle-dev` : « Ensemble d'évènements qui se succèdent au cours du développement de l'être vivant depuis la formation de l'œuf d'une
  génération jusqu'à la formation de l'œuf de la génération suivante » (2023 N).
- `haplophase`, `diplophase` : de nous, avec une ligne : « Chez un être d'une seule cellule, on regarde si des mitoses ont lieu dans
  cette phase. » (Le critère « un corps pousse » ne suffit pas pour *Chlamydomonas*, 2012 R.)
- `gamete`, nouvelle (`meiose` n'a pas cette fiche) : « cellules sexuelles haploïdes mâles ou femelles qui donnent un
  zygote diploïde après fusion lors de la reproduction sexuée » (2023 N).
- `cycle-chrom`, `zygote`, `prothalle`, `thalle`, `mycelium`, `ascospore` · `haploide`, `diploide`, `meiose`, repris de `meiose`
  **avec une nuance** (§11).

## 10. Gabarits d'exercices (`exercices/cycles.js`)

Le format (`modele.js`) n'a que trois formes de question : `qcm`, `nombre`, `texte` (comparé lettre à lettre), et une `figure` SVG. Pas de
contrôle à glisser : une figure se complète **repère par repère**, un QCM par repère.

**Organismes** : fougère, Homme, *Helix pomatia*, *Venturia*, *Allomyces*, *Coelomomyces*, *Antithamnion*, tulipe (G4, G8 seulement), et
des « cas construits », nommés « une algue », « un champignon », jamais d'un faux nom latin. Options mélangées ; un tirage où deux
options se confondent est rejeté.

| Gabarit | Niv. | Capacité | Donné et demandé | Leurres (conception) |
|---|---|---|---|---|
| G1 `type-place` | 1 | 1.1.3 | Une chaîne de 4 à 6 stades en mots, la méiose nommée. Le type ? | les deux autres types : « le corps visible est en 2n » (C3) ; « il y a une cellule-œuf en 2n » (C8) |
| G2 `formules` | 1 | 1.1.3 | Formule de 2 stades (réponses en nombre), dont un corps en n ou une cellule mère, forme 2023 R. **Seulement** *Helix* (54), *Allomyces* (16), Homme (46), et cas construits (2n pair de 6 à 48) : les autres sujets ne donnent pas de nombre utilisable ici | 2n pour le corps en n (C4) ; nombre changé par des mitoses ou la croissance (C6) ; n pour une cellule mère (C9) |
| G3 `spore-ou-gamete` | 1 | 1.1.3 | Ce que fait une cellule (« germe », « s'unit »), sa formule. Son nom ? | gamète « car en n » (C1) ; gamète « car née d'une méiose » (C2) ; spore « car elle nage » (C1) |
| G4 `generation` | 2 | 1.1.3 | Un corps, d'où il vient, ce qu'il produit : rôle, formule, et la phrase « … car … ». Trois variantes : un gamétophyte ; **deux gamétophytes**, à double raison (forme 2021 N : « issue du développement de la spore (g) et produit les gamètes mâles (a) ») ; **la tulipe** : qui est le gamétophyte, la plante feuillée ou le grain de pollen et le sac embryonnaire ? (phrases du corrigé 2022 R, question 2) | sporogène / gamétogène × n / 2n (C1, C4, C7) ; la plante qu'on voit (C3) ; une raison qui dit la taille ou le lieu, pas ce que le corps produit |
| G5 `ou-meiose` | 2 | 1.1.3 | Une chaîne de lettres (5 à 7), l'union et les « mitoses » dites, la méiose non : entre quelles lettres ? Variante « ranger » (forme 2025 N, question 2) : les lettres en vrac, écrire l'ordre (`texte`) | **fabriqués selon le type tiré**, voir dessous |
| G6 `bonne-figure` | 2 | 1.1.5 | Un cycle en mots, trois roues sans nom. Laquelle ? | les deux autres places (C8) ; variante : traits simple et double échangés ; variante : une boucle d'organismes sans n ni 2n (C5) |
| G7 `completer-cercle` | 2 | 1.1.5 | Un cycle en mots, un cercle gris à repères, pour les **trois** types à parts égales. Repère par repère : place de la méiose et leur nombre, trait simple ou double de chaque arc, zygote, spores ou gamètes au bout des branches, une lettre du sujet | spores / gamètes (C1, C2) ; trait échangé ; une seule méiose en diplophasique (C8) ; lettre du mauvais côté de la fécondation |
| G8 `justifier-type` | 2 | 1.1.3 | Un type ou un organisme tiré, dont la tulipe. La phrase qui le justifie ? | la phrase inverse ; « le plus visible est en 2n » (C3), rejetée si elle désigne le bon type par hasard |
| G9 `partie-un` | 1 | 1.1.3 | Quatre formes de Partie I, tirées ensemble, voir dessous | ceux des QCM officiels ; définition amputée |
| G10 `document-cycle` | 3 | 1.1.3, 1.1.5 | « Exercice type », forme 2021 N ou 2023 R : corps et cellules à lettres. Trois questions : méiose et fécondation ; rôle ou formule justifiés ; figure (par repères, comme G7) et type. Une fois sur deux, des cellules dispersées en 2n, **toujours avec un indice qui place la méiose ailleurs** (« 4 cellules »). Haplophasique : un tirage sur cinq | tous, dont C9 |

**G5, les leurres selon le type.** La bonne réponse change de place avec le type ; un leurre ne doit jamais devenir vrai.

| Type tiré | Bonne place | Leurres |
|---|---|---|
| haplodiplophasique | entre le corps en 2n et les spores | avant les gamètes (C2, C7) ; juste après la cellule-œuf (C8) |
| diplophasique | juste avant les gamètes | juste après la cellule-œuf (C8) ; entre le jeune et l'adulte, « quand il grandit » (C6) |
| haplophasique | juste après la cellule-œuf | avant les gamètes (C2, C7) ; à la dispersion des cellules (C9) |

G5 n'est posé que si les données placent la méiose en un seul endroit (contrôle par énumération dans l'outil). ***Coelomomyces* en est
exclu** : son énoncé ne le permet pas seul. Il peut servir dans la variante « ranger », où la place de la méiose n'est pas demandée.

**G9, les quatre formes de Partie I** (cadre p. 9 : QCM, vrai ou faux, appariement, réponses courtes)
- **Définir** : cycle de développement, gamètes, gamétophyte, spore. « Écris ta définition sur une feuille. Laquelle de ces trois est
  complète ? » Les leurres ont perdu un élément (« de l'œuf à l'adulte » ; spore « qui fusionne »). La correction montre la définition
  officielle à comparer avec la sienne.
- **Deux caractéristiques** d'un type, ou deux différences entre deux types (2020 R, 2023 N) : choisir la paire juste ; leurres : une phrase
  juste et une fausse, ou deux fois la même idée.
- **Vrai ou faux** : trois phrases sur les phases, une question chacune.
- **Appariement** : type ↔ place de la méiose ↔ corps vécu, un QCM par ligne.
- Un QCM officiel mot pour mot parmi 2020 R II-4, 2021 N II-4, 2023 N II-3, avec la réponse du corrigé. **2026 R, II-1 à II-3 : corrigé
  introuvable**, réponses a, a, d déduites ; s'il est tiré, la correction dit « réponse de la leçon » et donne la raison.

Aucun gabarit ne demande combien de spores ou de gamètes sort d'une méiose. Les formules avec gonosomes restent dans `meiose`
(`caryotype-formule`). Les roues viennent de la scène, `aria-label` sans le type. Titres et résumés ne nomment ni le type ni la place de
la méiose.

## 11. Points de science à surveiller

| Point | Constat | Ce que fait la leçon |
|---|---|---|
| **Plantes à fleurs** | 2019 N (tournesol) et 2022 R (tulipe) : haplodiplophasique. 2008 R (maïs) : diplophasique, haplodiplophasique admis sous condition | **Haplodiplophasique**, comme les corrigés récents : le grain de pollen et le sac embryonnaire sont des gamétophytes de quelques cellules. Détail replié à `generations`, avec l'ancien corrigé ; tirages dans G4 et G8 |
| **Tulipe 2022 R : spores avant la méiose** | Le document écrit « Microspore » et « Macrospore » sur les cellules qui **vont subir** la méiose ; le corrigé met les spores **après** | Ne pas prendre ce document en exemple ; le signaler dans la fiche `spore`. G4 n'emploie que les phrases du corrigé. Ne pas reprendre « le sac embryonnaire donne la graine » (c'est l'ovule) ni « Anthérozoïdes » |
| **Tavelure 2018 N : 4 spores dessinées, 8 dans l'asque** | La méiose donne quatre cellules ; une mitose les porte à huit. Le corrigé dessine quatre branches | Suivre le corrigé sur le cercle. La citation de `tavelure` garde « suivie d'une mitose ». Ne pas parler de huit ascospores à l'écran |
| **Escargot 2023 R : quatre gamètes femelles** | Le corrigé dessine quatre branches de chaque côté. Une méiose femelle ne donne qu'un gamète fonctionnel | Dessiner les quatre branches, comme attendu. Une ligne à `deux-meioses`. Ne jamais écrire « quatre gamètes » |
| **Combien de méioses sur le cercle** | Le critère n'est pas « deux parents » : en 2021 N, les gamètes viennent de deux thalles et le corrigé dessine une seule méiose | Dire : « deux quand chaque gamète sort directement d'une méiose » |
| **Tavelure : deux noyaux** | Chez ce groupe, l'union des cellules précède celle des noyaux ; sujet et corrigé n'en parlent pas | Rien à l'écran |
| ***Allomyces* : deux noyaux** | Le document 2026 dessine, sans la légender, une cellule à deux noyaux entre (b₁), (b₂) et (c) | La redessiner, avec une ligne sous la figure |
| ***Allomyces*** | Dans la nature, le thalle (I) fait aussi des spores en 2n [S]. 2n = 16 : donnée du sujet, non confirmée ailleurs | S'en tenir au sujet, dire « l'énoncé donne ». Ne pas écrire « cette espèce ne fait que… » |
| ***Coelomomyces* : place de la méiose** | L'énoncé ne la donne pas. Hors du bac, chez cette espèce, elle est elle aussi déduite : « by comparison with other Blastocladiales, meiosis is inferred to occur at this germination stage », quand les sporanges résistants germent [V : Wikipedia, « Coelomomyces psorophorae »]. Cela s'accorde avec le corrigé | Raisonner par les rôles ; « L'énoncé ne place pas la méiose. Le corrigé la place entre "C" et (d). » |
| ***Antithamnion*, 2021 N** | Le corrigé dit le thalle III issu du zygote (c), en sautant (d) et (e) | `seul` cite le corrigé, puis dit « réponse de la leçon » pour (e) |
| ***Derbesia*, 2019 R** | Corrigé : haplodiplophasique ; une étude de 1986 (*British Phycological Journal* 21, p. 287-295) décrit une phase aux noyaux non fusionnés [S, résumé] | Ne pas l'utiliser |
| **Leçon `meiose`** | Ses fiches disent que la méiose « fabrique les gamètes », et de haploïde « C'est le cas des gamètes » : la règle vaut pour l'animal | À nuancer là-bas (« chez l'animal »), hors de ce plan |

## 12. Décidé

**Décidé (23 décembre, après les critiques) :** le curseur reste, avec trois vies à régler et à valider · `q2` et `plus-gros`
supprimées · `tracer` et `seul` ajoutées · `deux-cycles` et `bac-geste` refaites, gardées · un seul contrôle à `bac-figure` · on
raisonne par les rôles en 2025. Puis, à la relecture
du plan révisé :

1. **Plantes à fleurs** : haplodiplophasique partout, l'ancien corrigé en détail replié.
2. **« Prothalle »** : « lame verte » dans le fil, le mot dit une fois après `generations`, jamais exigé en exercice.
3. **G7** : des QCM repère par repère. Un vrai contrôle « compléter la figure » changerait le format commun des exercices :
   une décision à part, pour plus tard.

## 13. Défauts à éviter

- Écrire « spore », « n » ou « lame » dans la figure avant leur question ; montrer la roue de la fougère à `homme`.
- Montrer un cercle avant la réponse à `bac2-figure`, `bac3-figure` et `seul` : l'élève ne tracerait plus.
- Les trois roues avec leur nom avant `types`. L'`aria-label`, le `sujet` d'une étape et un titre d'exercice peuvent aussi souffler.
- Dire « l'être vit en 2n donc diplophasique » : c'est C3. Toujours partir de la place de la méiose.
- **Flèches des documents** : 2025 N n'en a aucune, ni le document 1 de 2023 R ; ceux de 2026 N (treize), 2021 N, 2018 N et le document 2 de
  2023 R en ont : les garder.
- **Mots des documents** : ni n, ni 2n, ni « méiose », ni « fécondation » sur ceux de 2026 N, 2025 N, 2023 R et 2021 N.
- Reprendre le document 2018 N en image : ses légendes sont masquées. Redessiner, avec les légendes relevées dans le fichier.
- Dire que l'énoncé de 2026, de 2025 ou de 2021 ne parle pas de la méiose : la phrase d'introduction la nomme. Il ne dit pas **où** elle est.
- Un leurre qui se trahit : les options donnent toutes une raison, ou aucune. Relire les longueurs (A5) après polissage.
- Plus de quatre phrases ou 85 mots par étape : `types`, `tavelure`, `rappel` et `bac3-cellules` sont les plus chargées.

## 14. Reste à vérifier

- 2026 R : le corrigé, s'il paraît. D'ici là, ses trois réponses restent déduites.
- 2010 R et 2012 R (arabe) : exigences sur la figure connues par la lecture rapide seulement ; l'appui de `LISTE` en dépend. 2018 R : la
  fécondation à gauche, elle, a été relue sur l'image.
- 2008 R (arabe, maïs) : lu une fois sur l'image pour ce plan ; à transcrire avant de citer le détail replié.
- 2n = 16 (*Allomyces*) : aucune source extérieure trouvée.
- Les règles mesurées (`pilotes-regles.mjs`) n'ont pas tourné : longueurs et position du rappel contrôlées à la main seulement.

**Fichiers à déclarer** (kit 08) : `app/pilote/cycles/{page.tsx,exercices/page.tsx}`, `components/pilote/CyclesPilote.tsx`, `cycles-moteur.js`,
`cycles-outils.js`, `cycles-scenes-*.js`, `cycles-autrement.js`, `exercices/cycles.js`, `exercices/catalogue.js`, `exercices/chargeurs.ts`, `lib/pilotes.ts`,
`lib/apprentissage-catalogue/` (fiche, `index.ts`, `graphe-transversal.ts`), `app/ou-j-en-suis/titres.ts`, `app/sitemap.ts`, `scripts/pilotes-parcours.mjs`,
`scripts/pilotes-regles.mjs`, `scripts/test-apprentissage.mjs`, `scripts/apprentissage-gen/spec-*.mjs`, plafonds `pilotes-fuites*.json`,
`web/public/pilote/recherche.json`, `.github/workflows/ci.yml` ; et la ligne de `docs/ETAT.md` qui dit la notion non enseignée.
