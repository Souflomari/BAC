# Gène lié au sexe hors de l'Homme, codominance (et rappel du gène létal) : plan v3 (`heredite-sexe`)

> **Statut : plan révisé après deux critiques (22 décembre), construit le 22 décembre : `/pilote/heredite-sexe`.** Les points des critiques sont
> traités un par un au §12. Les textes d'écran ci-dessous sont des propositions à polir ; les nombres, les génotypes et
> les citations sont arrêtés.
> Étiquettes de source : [V] vérifié sur la source citée ; [S] source secondaire ; [L] légende.
>
> **Tranché :** leçon à part, nom de code `heredite-sexe`, entre `transmission` et `genetique-humaine`, pour SVT, SM-A
> et PC. Les deux exemples du bac sont transcrits et passés au second lecteur
> (`docs/sujets/svt/heredite-liee-au-sexe-codominance.md`, ne pas modifier). Le croisement 4 de SM-A 2024 R n'est ni
> utilisé ni commenté. Le mot du bac est « codominance ». `reciproques` reste dans `genetique-humaine`, comme rappel.

**31 étapes** (29 dans la première version), le rappel en 12ᵉ (39 %).

## 1. Ce que demande le cadre

| Filière | Capacité (texte exact) | Connaissances (texte exact) |
|---|---|---|
| SVT, `svt-svt 3.2.1`, p. 12 | « Analyser et interpréter les résultats de la transmission d'un couple d'allèles à partir de l'étude d'un exemple précis (cas d'un gène lié au sexe et cas d'un gène non lié au sexe) ; » | « Hérédité non liée au sexe et hérédité liée au sexe ; » « Dominance et codominance et gène létal ; » |
| SM-A, `svt-sma 1.2.1`, p. 5 | même libellé | « Hérédité non liée au sexe et hérédité liée au sexe ; » « Dominance, codominance et gène létal ; » |
| PC, `svt-pc 2.4.1`, p. 11 | même libellé | « Dominance et codominance ; » « Le gène létal ; » « L'hérédité non liée au sexe et hérédité liée au sexe. » |

Appui pour la partie « au bac » et le gabarit G7 (un gène de l'X et un gène d'autosome) : `svt-svt 3.2.2`,
`svt-sma 1.2.2`, `svt-pc 2.4.2`, « deux gènes indépendants ». La méthode à deux gènes est enseignée par `transmission`.

## 2. Déjà couvert, hors périmètre

| Contenu | Où | Conséquence ici |
|---|---|---|
| Gène létal | `transmission-moteur.js` : `jaunes`, `deux-pour-un`, `letal-calc`, `bac-2`, `bac-2-cases`, `bac-2-suite`, `q2` ; exercices `gene-letal`, `deux-genes-letal`. La leçon est proposée aux trois filières (`TransmissionPilote.tsx`, `pilotes.ts`) et ses exercices portent `svt-sma 1.2.x` | Aucun enseignement. Il revient au bilan (`q2`) et dans G5, face aux autres rapports |
| Dominance, F2, première loi, croisement-test, deux gènes indépendants | `transmission` | Utilisés tels quels |
| Gène de l'X chez l'Homme, arbres | `genetique-humaine`, SVT et SM-A seulement | Vient après ; un élève de PC ne la voit pas : cette leçon doit se suffire |

**La leçon ajoute trois choses :** compter par sexe ; lire deux croisements réciproques ; reconnaître la codominance.

**Hors périmètre :**
- **ZZ/ZW.** Le cadre ne le nomme pas parmi les croisements. La seule occurrence connue, « 2n = 38AA + ZZ » (SM-A 2026 N,
  Partie I, bible `04-svt.md` l. 645), est une formule chromosomique : elle relève des caryotypes, à confier à la leçon
  qui les traite.
- **ABO** : le cadre dit « un couple d'allèles ».
- **Un gène porté par Y** : pas enseigné pour lui-même, mais **écarté** par un raisonnement (`ou-gene`, `signature`), car le
  cadre dit « lié au sexe » sans se limiter à X. Son échiquier reste dans `genetique-humaine` (`y-lie`).
- Le mécanisme du pelage tacheté, les arbres, les maladies.

## 3. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** Une F1 aux yeux rouges ; en F2, des yeux blancs chez des mâles, chez aucune femelle.
2. **Ce qui distingue les sexes.** XX, XY : un mâle tient son seul X de sa mère.
3. **Hypothèse.** Ni autosome, ni Y : le gène est sur l'X. Un mâle n'a donc qu'un allèle.
4. **Mise à l'épreuve.** Les quatre cases rendent la classe vide. Une femelle aux yeux blancs est possible, avec un père aux
   yeux blancs. Le croisement inverse doit donner une autre F1.
5. **Règle.** Réciproques identiques : autosome. Réciproques différentes : gène lié au sexe ; si des femelles montrent le
   caractère, ce n'est pas le Y, c'est l'X.
6. **Copie.** Le mode de transmission justifié en tête, puis les génotypes, les gamètes, les proportions par sexe.
7. **Pause et rappel.**
8. **Second étonnement.** Une F1 homogène qui ne ressemble à aucun parent : aucun allèle ne masque l'autre.
9. **Codominance.** L'écriture, puis la F2 : 1:2:1, un phénotype par génotype.
10. **Les deux ensemble.** Allèles codominants sur l'X : seule une femelle peut montrer les deux. C'est le sujet SVT 2026.

## 4. Titres, parties, pages

La réponse ne se lit nulle part avant sa question. Les titres sont donc neutres.

| Élément | Texte |
|---|---|
| Titre de la leçon à l'écran (`PiloteCoquille`, `titre`) | « Quand Mendel ne suffit plus » |
| Titre au catalogue (`pilotes.ts`), au plan du site, dans les métadonnées | « Hérédité liée au sexe et codominance » |
| `filieres` | « SVT · PC · SM-A » |
| `pourquoi` (4 lignes) | « **Un compte de mouches qui surprend.** Tu paries sur le résultat, puis tu cherches la raison. » · « **Une hypothèse à l'épreuve.** Elle doit prédire un croisement que tu n'as pas encore vu. » · « **Des veaux inattendus.** Une deuxième surprise, et une écriture nouvelle. » · « **La rigueur du bac.** Deux exercices réels, des filières SVT et SM-A, avec le barème des corrigés. » |
| Sous l'exemple du bac | « Les deux exemples viennent des filières SVT et SM-A ; la réponse à rédiger, à la fin, vient de la filière PC. La capacité est la même. » |

`BEATS` : 0 « Les mouches de Morgan » (1 à 8) · 1 « Le croisement inverse » (9 à 11) · 2 « Pause » (12) · 3 « Les bovins »
(13 à 16) · 4 « Un cas construit » (17, 18) · 5 « Au bac : un exemple » (19 à 24) · 6 « Au bac : à toi » (25 à 27) ·
7 « Bilan » (28 à 31).

## 5. Les scènes et le calcul

Aucun type de scène nouveau : des copies, dans les fichiers de la leçon, de scènes existantes.

| Scène | Copie de | Ce qu'on change |
|---|---|---|
| `crx` (schéma d'un croisement) | `echiquier`, mode `crx`, `transmission-scenes-b.js` (`buildCrx`) | Aujourd'hui deux résultats au plus. Ajouter `res = { f: [...], m: [...] }` : deux lignes, ♀ et ♂, d'une à trois classes ; une classe attendue et absente se dessine en pointillé avec « 0 ». Garder la forme sans sexe (une ligne, une à trois classes) pour les bovins. **Avant la réponse, une seule case « ? »** : deux lignes ♀ / ♂ vides souffleraient que le sexe compte |
| `grille` | `echiquier`, mode grille, même fichier | En-tête en **texte libre** : aujourd'hui « / » est toujours ajouté, ce qui fausse `½ Y` et `½ X^R`. Jusqu'à 4 × 2 cases ; à 390 px, une grille de 8 cases n'affiche que les phénotypes (déjà prévu) |
| `rencontre` (deux gamètes glissent vers la case) | `transmission-scenes-d.js` | La source lit `CAS.f2` en dur : recevoir le cas en paramètre |
| `fecond` (deux parents, leurs gonosomes en bâtonnets, un fils, une fille) | panneau de fécondation de `nd`, `genetique-humaine-scenes-c.js` | X long, Y court. `u` de 0 à 1 : les gonosomes glissent des parents vers les enfants ; `al` : 0 sans allèle, 1 avec R et r sur les X |
| `quiz`, `bac`, `end` | `transmission` | Rien, sauf le contenu |

Paramètres communs repris de la source : `v2` masque la ligne « Génotypes », `fcnt` révèle les résultats, `fill` le nombre de
cases remplies, `cls` les cases mises en valeur (un seul rouge à l'écran). `v2: 0` partout où le génotype est la réponse.

**Outils** (`heredite-sexe-outils.js`), tout nombre affiché en vient :

```js
// un gène : { dom: "R", rec: "r" } ou { co: ["N", "J"] } ; x : porté par l'X, ou non
gametesSexe({ x: ["R", "Y"], auto: ["A", "a"] })   // [{ x, auto, p }] ; parts égales, types fusionnés
croiser(mere, pere, genes)   // [{ ri, ci, sexe: "F" | "M", geno, phe, p }]
parSexe(cases)               // { F: { "[R]": 1 }, M: { "[R]": .5, "[r]": .5 } }, parts DANS chaque sexe
surTout(cases)               // les mêmes classes, parts dans toute la descendance
MORGAN = { f1: 1237, f2: { Fr: 2459, Mr: 1011, Mb: 782, Fb: 0 }, retour: { Fr: 129, Mr: 132, Fb: 88, Mb: 86 } }
```

`echiquier()` de `transmission` ne connaît que dominant et récessif ; `grilleX()` de `genetique-humaine` rend le sexe, pas la
codominance : ce calcul est donc à écrire. Le fichier vérifie au chargement (il lève une erreur sinon) : F2 de Morgan, total
4 252 ; `X^R X^r × X^R Y` → ♀ 1 [R], ♂ ½ [R] ½ [r] ; `X^R X^r × X^r Y` → ½ et ½ dans chaque sexe ; `R//B × R//B` → ¼, ½, ¼ ;
les deux croisements du hamster ; les huit cases de 1/8 de SM-A 2024 R, Q4.

**Écriture.** `X^R X^r`, `X^r Y`, rien sur le Y (les deux corrigés). Codominants : `X^N X^J`, phénotype `[NJ]` ; d'un autosome :
`R//B`, `[RB]` (**transposition** : aucun corrigé lu ne montre ce cas). Gamètes : barre après l'allèle, `½ X^J A/`, comme le
corrigé de 2026 et comme `transmission` ; le corrigé SM-A 2024 la met devant (`X^R /N`), on le dit à `bac2-gametes`.
Lettres : R, r pour les yeux (celles du sujet 2024) ; R, B pour les bovins, légende rappelée à chaque étape ; E, F pour le cas
construit. Aides existantes : `xs()` (figure), `xh()` (panneau), `VF()`, `BET()` de `genetique-humaine`.

## 6. Les 31 étapes

Lecture : P = pari de prédiction (aucune option marquée, `BET`) ; Q = question (`VF`, second essai après l'indice) ; ✓ la bonne ;
C1 à C13 : la conception du leurre (§7). La dernière phrase du texte est la phrase `fort`. « Avant » : ce que la figure
montre avant la réponse ; « Après » : ce qui apparaît.

### Partie 0. Les mouches de Morgan

**1. `mouche`, Q, `crx`** · tag « 1910 · Morgan »
- Texte : « Dans un élevage de drosophiles, un mâle naît avec des yeux blancs. » « Thomas Morgan le croise avec ses sœurs, aux
  yeux rouges, et compte 1 237 mouches aux yeux rouges en F₁. » « Que dit cette F₁ des deux allèles ? »
- Avant : ♀ yeux rouges × ♂ yeux blancs ; F₁ « 1 237 aux yeux rouges ». Pas de ligne Génotypes. **Ne pas écrire « toutes ».**
- ✓ « Le rouge est dominant » : « Oui : l'hybride porte les deux allèles, et c'est le rouge qui se voit. »
- ✗ « Le blanc a disparu » : « Tu as pris "caché" pour "disparu". Un allèle récessif est présent chez l'hybride sans se voir. »
  Indice : « Que porte un hybride, s'il a reçu un allèle de chaque parent ? »
- ✗ « Le blanc est dominant » : « Tu as inversé les deux. L'allèle dominant est celui qui se voit chez l'hybride. » Indice :
  « Quelle couleur voit-on chez les hybrides ? »

**2. `pari-f2`, P (P1), `crx`**
- Texte : « Morgan croise les mouches de la F₁ entre elles. » « Quelle F₂ attends-tu ? »
- Avant : F₁ × F₁, une seule case « ? ».
- « Un quart d'yeux blancs, chez les mâles comme chez les femelles » (C1) : « C'est la F₂ de Mendel. Morgan n'a compté aucune
  femelle aux yeux blancs : ici, le sexe change le résultat. »
- « Des yeux blancs, mais chez des mâles seulement » : « C'est ce que Morgan a compté : 782 mâles aux yeux blancs, et aucune
  femelle. »
- « Que des yeux rouges, comme en F₁ » : « L'allèle du blanc était caché en F₁. Il se voit de nouveau chez 782 mâles. »
- Après : les deux lignes. ♀ : 2 459 rouges, 0 blanche (pointillé). ♂ : 1 011 rouges, 782 blancs. Suite : « Pourquoi aucune
  femelle ? C'est l'énigme de cette leçon. »

**3. `gonosomes`, Q, `fecond`**
- Texte : « Cherche ce qui distingue les deux sexes. Chez la drosophile comme chez l'Homme, une femelle a deux chromosomes X ;
  un mâle a un X et un Y, ses [[gonosome|gonosomes]]. » « D'où vient le X d'un mâle ? »
- Avant : les deux parents et leurs bâtonnets, un fils et une fille vides (`u: 0, al: 0`).
- ✓ « De sa mère » : « Oui : son père lui a donné le Y, donc son seul X vient de sa mère. »
- ✗ « De son père » (C3) : « Tu as donné au fils l'X de son père. Un père donne son X à ses filles, et son Y à ses fils. »
  Indice : « Qui peut donner le Y à un mâle ? »
- ✗ « De l'un ou de l'autre » : « Tu as traité les gonosomes comme des autosomes. Le Y vient toujours du père : le X d'un mâle
  vient donc de sa mère. » Indice : « La mère a-t-elle un Y à donner ? »
- Après : `u: 1`, le X de la mère glisse vers le fils, le Y du père aussi.

**4. `ou-gene`, Q, `crx`**
- Texte : « Reprends les deux générations. En F₁, des mâles et des femelles aux yeux rouges. En F₂, aucune femelle aux yeux
  blancs. » « Où placer le gène pour expliquer cette classe vide ? »
- Avant : F₁ et F₂ avec leurs effectifs.
- ✓ « Sur le chromosome X » : « Oui : une femelle de F₂ reçoit l'X de son père, qui a les yeux rouges. Un mâle n'a que l'X de sa
  mère. »
- ✗ « Sur le chromosome Y » (C13) : « Tu as lu "des mâles seulement" comme "sur le Y". Les fils de la F₁ ont reçu le Y du mâle
  aux yeux blancs, et leurs yeux sont rouges. » Indice : « Les mâles de la F₁ ont reçu le Y du mâle aux yeux blancs. De quelle
  couleur sont leurs yeux ? »
- ✗ « Sur un autosome » (C1) : « Tu as oublié le sexe. Un autosome se transmet de la même façon aux deux sexes : des femelles
  auraient aussi les yeux blancs. » Indice : « Avec un autosome, mâles et femelles auraient-ils des résultats différents ? »
- Suite : « C'est une hypothèse. Il reste à la mettre à l'épreuve. »

**5. `genotype-male`, Q, `fecond`**
- Texte : « L'allèle s'écrit en exposant, sur le chromosome qui le porte : R pour les yeux rouges, r pour les yeux blancs. »
  « Quel est le génotype du mâle aux yeux blancs ? »
- Avant : le mâle seul, ses deux bâtonnets sans lettre.
- ✓ `X^r Y` : « Oui : un seul X, donc un seul allèle, et il se voit. »
- ✗ `X^r X^r` : « Tu as écrit deux X : c'est le génotype d'une femelle. » Indice : « Combien de X a un mâle ? »
- ✗ `X^r Y^r` (C4) : « Tu as mis un allèle sur le Y. Le gène est sur l'X : le Y ne le porte pas, on l'écrit sans exposant. »
  Indice : « Sur quel chromosome as-tu placé le gène à l'étape précédente ? »
- Après : `al: 1`. Suite : « Un mâle n'a qu'un exemplaire de ce gène : il est [[hemizygote|hémizygote]] pour lui. »

**6. `f2-cases`, geste, `rencontre`** · `ctl: "cases"`, `need` : quatre cases, « Remplis quatre cases »
- Texte : « La femelle de F₁ a reçu X^R de sa mère et X^r de son père. Le mâle de F₁ est X^R Y. » « Remplis les quatre cases :
  chacune naît de la rencontre de deux gamètes. »
- Avant : en-têtes `½ X^R`, `½ X^r` (♀) et `½ X^R`, `½ Y` (♂), cases vides. À chaque toucher, les deux gamètes glissent, puis
  s'affichent le sexe, le génotype, le phénotype.

**7. `v-f2`, Q, `grille`**
- Texte : une première phrase qui rappelle son pari (`text` est une fonction de `S.first["pari-f2"]`) : « Tu avais parié sur un
  quart dans les deux sexes. » / « Tu avais parié sur des mâles seulement. » / « Tu avais parié sur des yeux rouges. » Puis :
  « Parmi les mâles, quelle part attend-on aux yeux blancs ? »
- Avant : les quatre cases remplies, aucune mise en valeur.
- ✓ « La moitié » : « Oui : deux cases sont des mâles, une seule a les yeux blancs. »
- ✗ « Le quart » (C5) : « Tu as compté sur toute la descendance. La question porte sur les mâles : deux cases, pas quatre. »
  Indice : « Combien de cases sont des mâles ? »
- ✗ « Tous » : « Tu as pris un caractère vu chez des mâles pour un caractère de tous les mâles. Celui qui reçoit X^R a les yeux
  rouges. » Indice : « Quels gamètes la mère donne-t-elle à ses fils ? »
- Après : les deux cases ♂ encadrées. Suite : « Morgan compte 782 mâles aux yeux blancs sur 1 793, moins que la moitié attendue.
  <b>La preuve n'est pas ce rapport, c'est la classe vide : aucune femelle aux yeux blancs.</b> » Puis, replié
  (`<details class="detail">`, « Le compte complet de 1910 ») : « En F₁, Morgan a aussi compté trois mâles aux yeux blancs. Il les
  attribue à une nouvelle mutation et les laisse de côté. »
- Ne donner aucune cause à l'écart entre 782 et la moitié.

**8. `femelle-blanche`, Q, `crx` puis `grille`**
- Texte : « Morgan croise des femelles de la F₁ avec le mâle aux yeux blancs. » « Parmi leurs filles, quelle part attend-on aux
  yeux blancs ? »
- Avant : ♀ F₁ yeux rouges × ♂ yeux blancs, case « ? », sans génotypes.
- ✓ « La moitié » : « Oui : chaque fille reçoit X^r de son père, et X^R ou X^r de sa mère. »
- ✗ « Aucune » (C11) : « Tu as cru les yeux blancs réservés aux mâles. Une femelle les a quand elle reçoit X^r de ses deux
  parents. » Indice : « Quel X le père aux yeux blancs donne-t-il à ses filles ? »
- ✗ « Le quart » (C5) : « Tu as compté sur toute la descendance, ou récité la F₂ de Mendel. La question porte sur les filles
  seulement. » Indice : « Combien de cases sont des filles ? »
- Après : la grille, puis les effectifs de Morgan : ♀ 129 rouges, 88 blanches ; ♂ 132 rouges, 86 blancs. Suite : « Les quatre
  classes existent. Une femelle peut avoir les yeux blancs : X^r X^r. »

### Partie 1. Le croisement inverse

**9. `pari-reciproque`, P (P2), `crx`**
- Texte : « Mets l'hypothèse à l'épreuve. On inverse le sexe des parents : une femelle aux yeux blancs, un mâle aux yeux rouges. »
  « Quelle F₁ attends-tu ? »
- Avant : à gauche, le premier croisement et sa F₁ rouge ; à droite, le nouveau, case « ? », sans génotypes.
- « Que des yeux rouges, comme la première F₁ » (C2) : « C'est vrai pour un autosome. Ici chaque fils reçoit l'X de sa mère, X^r :
  il a les yeux blancs. »
- « Des filles aux yeux rouges, des fils aux yeux blancs » : « C'est ce que l'hypothèse prédit : chaque fils reçoit l'X de sa mère,
  X^r. »
- « Des filles aux yeux blancs, des fils aux yeux rouges » : « Tu as donné à chaque enfant l'X du parent de son sexe. Un fils tient
  son X de sa mère ; une fille reçoit aussi X^R de son père. »
- Après : ♀ yeux rouges, ♂ yeux blancs, **sans effectif** (l'article n'en donne pas). Suite : « Morgan a observé ce résultat : il
  va dans le sens de l'hypothèse. Deux croisements où l'on échange le sexe des parents sont dits [[croisements-reciproques|réciproques]]. »

**10. `signature`, Q, `crx`**
- Texte : « Un autre gène, chez un rongeur : pelage gris ou blanc (cas construit). Les deux croisements réciproques donnent la même
  F₁, grise. » « Où est ce gène ? »
- Avant : à gauche les réciproques des yeux de la mouche, à droite ceux du pelage. Phénotypes seuls. Ne pas écrire « lignées pures ».
- ✓ « Sur un autosome » : « Oui : échanger le sexe des parents ne change rien, le sexe n'intervient pas. »
- ✗ « Sur le chromosome X » (C1) : « Tu as étendu le cas de la mouche. Avec un gène de l'X, l'un des deux croisements donnerait des
  fils différents des filles. » Indice : « Avec la mouche, les deux F₁ étaient-elles identiques ? »
- ✗ « Sur le chromosome Y » (C13) : « Un gène du Y passe du père à ses fils seulement. Échanger les parents aurait changé les fils. »
  Indice : « Que donnerait un père gris à ses fils, puis un père blanc aux siens ? »
- Suite, la règle, en trois lignes : « Réciproques identiques : autosome. Réciproques différentes : gène [[lie-au-sexe|lié au sexe]].
  Des femelles montrent aussi le caractère : ce n'est pas le Y, c'est l'X. »

**11. `copie-x`, `deriv` + Q, `crx`**
- Texte : « Rédige l'interprétation du croisement ♀ yeux blancs × ♂ yeux rouges, de lignées pures. » « Quelle phrase ouvre ta copie ? »
- Lignes données : phénotypes `♀ [r] × ♂ [R]` ; `F₁ : ♀ [R], ♂ [r]`.
- ✓ « F₁ séparée selon le sexe : gène lié au sexe » : « Oui : les parents sont purs, et chaque phénotype va avec un sexe. »
- ✗ « F₁ à deux phénotypes : un parent est hybride » (C6) : « Tu as pris deux phénotypes pour le signe d'un hybride. Un parent hybride
  donnerait les deux phénotypes dans chaque sexe ; ici, chaque sexe n'en a qu'un. » Indice : « Dans la F₁, trouve-t-on des mâles aux
  yeux rouges ? »
- ✗ « Des mâles aux yeux blancs : gène porté par Y » (C13) : « Tu as confondu "vu chez des mâles" et "porté par le Y". Leur père a les
  yeux rouges, et c'est lui qui donne le Y. » Indice : « De quelle couleur sont les yeux de celui qui a donné le Y ? »
- Après (`apres.tex`, forme indicative, calquée sur le corrigé RB 32F) : `X^r X^r × X^R Y` ; gamètes `1 X^r` × `½ X^R ; ½ Y` ;
  `½ ♀ X^R X^r [R] ; ½ ♂ X^r Y [r]`. Suite : « Mode de transmission et sa raison, dominance, génotypes, gamètes, échiquier,
  résultats par sexe. »

### Partie 2. Pause

**12. `rappel`, Q, `quiz`** · figure : les parents seuls, sans grille
- Texte : « Mi-parcours : c'est le bon moment pour une pause. Avant de repartir, un rappel. » « Une femelle X^R X^r et un mâle X^R Y :
  quelle part des filles a les yeux blancs ? »
- ✓ « Aucune » : « Oui : chaque fille reçoit X^R de son père. »
- ✗ « Le quart » (C1) : « Tu as raisonné comme pour un autosome. Une fille reçoit toujours l'X de son père, ici X^R. » Indice : « Quel
  gonosome un père donne-t-il à toutes ses filles ? »
- ✗ « La moitié » (C5) : « Tu as donné aux filles le résultat des fils. Les fils ont l'X de leur mère seul ; une fille a aussi X^R de
  son père. » Indice : « Une fille a deux X : d'où vient le second ? »

### Partie 3. Les bovins

**13. `pari-rouan`, P (P3), `crx`** · légende « R : poils rouges · B : poils blancs »
- Texte : « Chez les bovins Shorthorn, on croise une lignée pure à robe rouge et une lignée pure à robe blanche. Le croisement
  réciproque donne la même F₁. » « À quoi ressembleront les veaux ? »
- Avant : rouge × blanche, case « ? ».
- « Tous rouges, ou tous blancs » (C7) : « C'est la F₁ des pois de Mendel, où un allèle domine. Ici, aucun veau n'est tout rouge ni tout
  blanc. »
- « Moitié rouges, moitié blancs » : « Deux lignées pures donnent une F₁ homogène : chaque veau a reçu un allèle de chaque parent. »
- « Tous pareils, mais différents des deux parents » : « C'est le résultat attendu : tous les veaux sont [[rouan|rouans]]. »
- Après : une seule classe, rouan, dessinée en poils rouges et poils blancs côte à côte, **jamais en rose**.

**14. `rouan-lire`, Q, `crx`** (gros plan sur le pelage)
- Texte : « Sur un veau rouan, chaque poil est rouge ou blanc. » « Que dit ce pelage des deux allèles ? »
- ✓ « Aucun des deux ne masque l'autre » : « Oui : l'hybride montre les deux caractères à la fois. »
- ✗ « Le rouge domine, mais il est affaibli » (C7) : « Tu as cherché un allèle dominant à tout prix. Un allèle dominant masquerait
  l'autre : on ne verrait aucun poil blanc. » Indice : « Si le rouge dominait, verrais-tu des poils blancs ? »
- ✗ « Les deux couleurs se sont mélangées » (C12) : « Tu as imaginé une teinte moyenne. Chaque poil garde sa couleur : les deux allèles
  s'expriment, ils ne fusionnent pas. » Indice : « Y a-t-il des poils d'une couleur entre rouge et blanc ? »
- Suite : « C'est la [[codominance]]. »

**15. `ecrire-codo`, Q, `crx`**
- Texte : « Une lettre minuscule désigne un allèle masqué chez l'hybride. R est l'allèle des poils rouges ; l'autre est celui des poils
  blancs. » « Comment écrire le génotype d'un veau rouan ? »
- ✓ `R//B` : « Oui : deux majuscules, car les deux allèles s'expriment. Son phénotype s'écrit [RB]. »
- ✗ `R//r` (C7) : « Tu as écrit une dominance. La minuscule annonce un allèle masqué, et les poils blancs se voient. » Indice : « Quel
  allèle est masqué chez un rouan ? »
- ✗ `RB` : « Tu as écrit un phénotype sans crochets. Le génotype montre deux chromosomes : une double barre sépare les allèles. »
  Indice : « Comment sépare-t-on les deux allèles d'un génotype ? »

**16. `pari-f2-rouan`, P (P4), `crx` puis `grille`**
- Texte : « On croise un taureau rouan et une vache rouanne. » « Quels veaux attends-tu ? »
- « Que des rouans, comme leurs parents » (C8) : « Tu as pris les rouans pour une lignée pure. Un rouan est R//B : la moitié de ses
  gamètes porte R, l'autre B. »
- « Trois quarts d'une robe, un quart d'une autre » (C9) : « C'est le 3 pour 1 de la dominance. Sans allèle masqué, R//R et R//B n'ont pas
  la même robe : il y a trois classes. »
- « Des rouges, des rouans et des blancs » : « C'est ce que donne l'échiquier : un quart, une moitié, un quart. »
- Après : les quatre cases, `¼ [R], ½ [RB], ¼ [B]`, dites **attendues** (aucun effectif réel trouvé). Suite : « Chaque robe désigne un seul
  génotype : pas besoin de croisement-test. »

### Partie 4. Un cas construit

**17. `male-x`, Q, `fecond`** (le mâle seul)
- Texte : « Imagine un gène de l'X à deux allèles codominants : E donne des poils gris, F des poils roux. » « Quels phénotypes un mâle
  peut-il montrer ? »
- ✓ « [E] ou [F] » : « Oui : un seul X, donc un seul des deux allèles. »
- ✗ « [E], [F] ou [EF] » (C10) : « Tu as donné deux allèles à un mâle. Il n'a qu'un X : [EF] demande deux X. » Indice : « Combien
  d'allèles de ce gène un mâle porte-t-il ? »
- ✗ « [E] seulement » (C7) : « Tu as fait de E un allèle dominant. Un mâle X^F Y n'a que F, et F s'exprime. » Indice : « Que montre un mâle
  qui a reçu X^F ? »

**18. `mele-x`, Q, `grille`** (cases masquées, `fill: 0`)
- Texte : « On croise une femelle X^E X^F et un mâle X^E Y. » « Quelle descendance attends-tu, sexe par sexe ? »
- ✓ « ♀ ½ [E], ½ [EF] ; ♂ ½ [E], ½ [F] » : « Oui : les filles ont aussi l'X^E de leur père ; les fils n'ont que l'X de leur mère. »
- ✗ « ♀ ½ [E], ½ [EF] ; ♂ ½ [E], ½ [EF] » (C10) : « Tu as donné aux fils le résultat des filles. Un fils n'a qu'un X : il ne peut pas être
  [EF]. » Indice : « Un fils peut-il porter E et F ? »
- ✗ « ♀ ½ [E], ½ [EF] ; ♂ tous [E] » (C3) : « Tu as donné aux fils l'X de leur père. Leur X vient de leur mère : X^E ou X^F. » Indice :
  « D'où vient l'X d'un fils ? »
- Après : les quatre cases, puis les parts par sexe.

### Partie 5. Au bac : un exemple (SVT 2026, session normale, Exercice 3, 3 points)

Scène `bac` : l'énoncé des deux croisements, mot pour mot (§9), reste affiché. Tag « SVT 2026, session normale · Exercice 3 ».

**19. `bac-geste`, Q**
- Texte : « Lis les deux croisements. » « Quel est ton premier geste ? »
- ✓ « Comparer F₁ et F'₁, sexe par sexe, pour chaque caractère » : « Oui : la question 1 demande le mode de transmission, et il se lit dans
  cette comparaison. »
- ✗ « Dresser l'échiquier du croisement 1 » : « Tu as calculé avant de lire. L'échiquier demande de savoir où sont les gènes : c'est la
  question 2. » Indice : « Peux-tu écrire un génotype sans savoir quel chromosome porte le gène ? »
- ✗ « Chercher un rapport 9:3:3:1 dans la descendance » : « Tu as récité une F₂. Les parents sont ici de lignée pure et l'énoncé ne donne
  aucun effectif. » Indice : « Quelle génération l'énoncé décrit-il ? »

**20. `bac-couleur`, Q** · 0,5 pt
- Texte : « Question 1, premier caractère : la couleur du pelage. » « Que concluent les deux croisements ? »
- ✓ « Gène de l'X, allèles codominants » : « Oui : les mâles changent d'un croisement à l'autre, et les femelles montrent les deux couleurs. »
- ✗ « Gène de l'X, allèle du noir dominant » (C7) : « Tu as lu les mâles de F₁ seulement. Les femelles sont noires tachetées de jaune : aucun
  allèle ne masque l'autre. » Indice : « De quelles couleurs est le pelage des femelles ? »
- ✗ « Gène d'un autosome, allèles codominants » (C1) : « Tu as oublié de comparer les mâles : noirs en F₁, jaunes en F'₁. » Indice :
  « Les mâles sont-ils les mêmes dans les deux croisements ? »
- Suite : les deux phrases du corrigé, citées (§9), avec « 0,5 pt ». Puis : « Le corrigé écrit "caractère intermédiaire" : ici, le mot veut
  dire que l'hybride ne ressemble à aucun des deux parents. »

**21. `bac-longueur`, Q** · 0,5 pt
- Texte : « Deuxième caractère : la longueur des poils. » « Que concluent les deux croisements ? »
- ✓ « Gène d'un autosome, poils courts dominants » : « Oui : les deux F₁ sont identiques, et tous les hybrides ont des poils courts. »
- ✗ « Gène de l'X, poils courts dominants » (C1) : « Tu as étendu à ce caractère le résultat de la couleur. Les deux F₁ sont ici identiques. »
  Indice : « La longueur des poils change-t-elle d'un croisement à l'autre ? »
- ✗ « Gène d'un autosome, poils longs dominants » : « Tu as inversé la dominance. L'allèle dominant est celui que montre la F₁. » Indice :
  « Quelle longueur de poils voit-on chez les hybrides ? »
- Suite : les deux lignes du corrigé, citées, avec « 0,5 pt ».

**22. `bac-indep`, Q** · 0,5 pt
- Texte : « Fin de la question 1 : "montrez que les deux gènes sont indépendants". » « Quel argument écris-tu ? »
- ✓ « Ils sont portés par deux chromosomes différents » : « Oui : l'un est sur l'X, l'autre sur un autosome. »
- ✗ « Les deux caractères n'ont aucun rapport » : « Tu as confondu les caractères et les gènes. Deux caractères sans rapport peuvent dépendre
  de deux gènes d'un même chromosome. » Indice : « Où se trouve chacun des deux gènes ? »
- ✗ « La F₁ montre deux phénotypes à parts égales » : « Tu as pris une égalité pour une preuve. Ces deux phénotypes séparent les mâles des
  femelles, ils ne disent rien des deux gènes ensemble. » Indice : « À quoi correspondent ces deux moitiés ? »
- Suite : les deux lignes du corrigé, citées, avec « 0,5 pt ».

**23. `bac-2a`, `deriv` + Q** · 0,75 pt
- Texte : « Question 2.a : l'échiquier du croisement 1. » « Quels gamètes le mâle donne-t-il ? »
- Lignes données : phénotypes `♂ [J, A] × ♀ [N, a]` ; génotypes `X^J Y , A//A × X^N X^N ; a//a`.
- ✓ `½ X^J A/ ; ½ Y A/` : « Oui : chaque gamète porte un gonosome et un autosome. »
- ✗ `½ X^J A/ ; ½ Y^J A/` (C4) : « Tu as mis J sur le Y. Le Y ne porte pas ce gène. » Indice : « Quel chromosome porte le gène de la
  couleur ? »
- ✗ `½ X^J Y ; ½ A//A` : « Tu as séparé les gènes au lieu de séparer les chromosomes. Un gamète reçoit un chromosome de chaque paire. »
  Indice : « Combien de chromosomes de chaque paire dans un gamète ? »
- Après : `1 X^N a/` ; les deux cases ; `½ ♀ [NJ, A] ; ½ ♂ [N, A]`. Barème : gamètes 0,25, échiquier 0,25, résultats 0,25.

**24. `bac-2b`, `deriv` + Q** · 0,75 pt
- Texte : « Question 2.b : le croisement 2. » « Quel est le génotype des mâles de F'₁ ? »
- Lignes données : `♂ [N, a] × ♀ [J, A]` ; `X^N Y , a//a × X^J X^J ; A//A` ; gamètes `½ X^N a/ ; ½ Y a/ × 1 X^J A/`.
- ✓ `X^J Y ; A//a` : « Oui : leur X vient de leur mère, donc leur pelage est jaune. »
- ✗ `X^N Y ; A//a` (C3) : « Tu as donné aux fils l'X de leur père. Un père donne son Y à ses fils. » Indice : « De quelle couleur sont les
  mâles de F'₁, dans l'énoncé ? »
- ✗ `X^N X^J ; A//a` : « Tu as écrit le génotype des femelles : deux X. » Indice : « Combien de X a un mâle ? »
- Après : l'échiquier et `½ ♀ [NJ, A] ; ½ ♂ [J, A]`, même barème. Suite : « Vérifie toujours : l'échiquier doit redonner l'énoncé. »

### Partie 6. Au bac : à toi (SM-A 2024, rattrapage, Exercice 2)

Afficher seulement ce qui sert : P₃, P₄, le croisement 3 et sa remarque, puis les questions 2.b et 4. **Rien du croisement 4.**

**25. `bac2-lieu`, Q** · question 2.b, 0,5 pt
- Texte : « Compare la F'₁ et la génération du croisement réciproque, un caractère à la fois. » « Où sont les deux gènes ? »
- ✓ « Yeux : sur l'X ; corps : sur un autosome » : « Oui : la couleur des yeux change avec le croisement et le sexe, celle du corps ne
  change pas. »
- ✗ « Yeux : sur un autosome ; corps : sur l'X » : « Tu as échangé les deux caractères. Le corps est gris dans les deux croisements. »
  Indice : « Quel caractère sépare les mâles des femelles ? »
- ✗ « Yeux et corps : tous les deux sur l'X » (C1) : « Tu as étendu à un caractère le résultat de l'autre. Le corps ne change ni avec le
  sexe ni avec le croisement. » Indice : « La couleur du corps dépend-elle du sexe ? »
- Suite : les deux lignes du corrigé, citées, 2 × 0,25.

**26. `bac2-gametes`, Q** · question 4, génotypes 0,25 et gamètes 0,25
- Texte : « Question 4. La femelle est X^R X^r N//n : yeux rouges, ailes normales. » « Quels types de gamètes donne-t-elle ? »
- ✓ « Quatre types, à parts égales » : « Oui : les deux gènes sont indépendants, chaque X rencontre N ou n. »
- ✗ « Deux types, à parts égales » : « Tu as lié les deux gènes. L'X et l'autosome se séparent chacun de leur côté. » Indice : « Avec X^R, le
  gamète reçoit-il toujours N ? »
- ✗ « Quatre types, à parts inégales » : « Tu as pensé à des gènes liés et à un crossing-over. Ces deux gènes sont sur deux chromosomes
  différents. » Indice : « Ces deux gènes sont-ils sur le même chromosome ? »
- Après : `¼ X^R N/ ; ¼ X^R n/ ; ¼ X^r N/ ; ¼ X^r n/` × `½ X^r n/ ; ½ Y n/`. Une ligne : « Le corrigé met la barre devant l'allèle : X^R /N.
  C'est le même gamète. »

**27. `bac2-fin`, Q, `grille` 4 × 2** · échiquier 0,25, proportions 0,25 · `fixe: true`
- Texte : « Remplis l'échiquier avec le mâle X^r Y n//n. » « Quelle part de la descendance est une femelle [r ; n] ? »
- Avant : en-têtes remplis, cases vides.
- ✗ « Aucune » (C11) : « Tu as cru le caractère récessif de l'X réservé aux mâles. Le père donne X^r à ses filles, la mère peut le donner
  aussi. » Indice : « Quel X le père donne-t-il à ses filles ? »
- ✓ « 1/8 » : « Oui : ¼ × ½. Une case sur huit. »
- ✗ « 1/4 » (C5) : « Tu as compté mâles et femelles ensemble. [r ; n] fait bien ¼ de la descendance, dont la moitié sont des femelles. »
  Indice : « Parmi les individus [r ; n], combien de cases sont des femelles ? »
- Après : les huit cases, puis la réponse du corrigé, citée : « ¼ [ R; N]; ¼ [R; n]; ¼ [ r ; N]; ¼ [r ; n] ».

### Partie 7. Bilan

**28. `q1`, Q, `quiz`** (« cas construit »)
- Texte : « Chez un animal à gonosomes XX et XY, une femelle [d] et un mâle [D] ont des filles toutes [D] et des fils tous [d]. »
  « Quel est le génotype du père ? »
- ✓ `X^D Y` : « Oui : il donne X^D à ses filles et Y à ses fils. »
- ✗ `D//d` (C6) : « Tu as vu deux phénotypes et conclu à un hybride. Un père D//d donnerait des filles [d] et des fils [D] aussi. »
  Indice : « Avec un père D//d, toutes les filles seraient-elles [D] ? »
- ✗ `X^D Y^d` (C4) : « Tu as mis un allèle sur le Y. Les fils sont [d] par l'X de leur mère. » Indice : « D'où vient l'allèle d des fils ? »

**29. `q2`, Q, `quiz`** (« cas construits », trois listes d'effectifs bruts)
- Texte : « Trois croisements entre deux parents de même phénotype. A : 228 et 72. B : 76, 149 et 75. C : 202 et 98. » « Quel cas pour
  chacun ? »
- ✓ « A dominance, B codominance, C gène létal » : « Oui : 3 pour 1, puis 1:2:1, puis 2 pour 1. »
- ✗ « A gène létal, B codominance, C dominance » (C9) : « Tu as échangé 3 pour 1 et 2 pour 1. Calcule le rapport : 228 ÷ 72 est proche de 3. »
  Indice : « Divise le grand effectif par le petit, pour A puis pour C. »
- ✗ « A dominance, B gène létal, C codominance » (C9) : « Trois classes demandent trois phénotypes : aucun allèle n'est masqué. Un gène létal
  retire une classe. » Indice : « Un gène létal ajoute-t-il une classe, ou en retire-t-il une ? »

**30. `q3`, Q, `quiz`** (« exercice type : Partie I, vrai ou faux »)
- Texte : « 1. Un mâle XY reçoit son X de sa mère. 2. Deux croisements réciproques donnent toujours la même F₁. 3. Un hybride montre toujours
  un caractère intermédiaire. 4. Un mâle XY porte un seul allèle d'un gène de l'X absent du Y. » « Quelle série est juste ? »
- ✓ « (1, V) (2, F) (3, F) (4, V) » : « Oui : 2 est faux pour un gène lié au sexe, 3 est faux quand un allèle domine. »
- ✗ « (1, V) (2, V) (3, F) (4, V) » (C2) : « Tu as gardé la règle des autosomes. Rappelle-toi les deux F₁ de Morgan. » Indice : « Les deux F₁
  de Morgan étaient-elles identiques ? »
- ✗ « (1, V) (2, F) (3, V) (4, V) » (C12) : « Tu as fait d'un cas une règle. Les hybrides de Mendel et la première F₁ de Morgan ressemblent à
  un des parents. » Indice : « La première F₁ de Morgan avait-elle des yeux roses ? »

**31. `fin`, `end`**
- Texte : « L'énigme est résolue : une femelle de la F₂ reçoit X^R de son père, un mâle n'a que l'X de sa mère. » « En 1911, Morgan écrit que
  ce facteur est porté par le chromosome X. »
- Cinq lignes « si tu hésites sur… → revois l'étape → fais l'exercice » : compter par sexe → `v-f2`, G2 · réciproques → `signature`, G1 et G3 ·
  parents purs ou hybrides → `copie-x`, G3 · codominance → `pari-f2-rouan`, G4 et G5 · allèles codominants de l'X → `mele-x`, G6.
- Suite **par filière** : SVT et SM-A, « La génétique humaine » ; PC, les exercices de la leçon (`genetique-humaine` n'est pas à son programme).

## 7. Conceptions → étape (règle B5)

| Conception | Étape principale | Aussi |
|---|---|---|
| C1 Le sexe ne change rien : un gène se transmet comme sur un autosome (ou le résultat d'un caractère s'étend à l'autre) | `pari-f2` (P1) | `ou-gene`, `rappel`, `bac-couleur`, `bac-longueur` |
| C2 Les croisements réciproques donnent toujours la même F1 | `pari-reciproque` (P2) | `q3` |
| C3 Un père donne son X à son fils | `gonosomes` | `mele-x`, `bac-2b` |
| C4 Le Y porte aussi un allèle | `genotype-male` | `bac-2a`, `q1` |
| C5 Proportion prise sur le mauvais total | `v-f2` | `femelle-blanche`, `bac2-fin` |
| C6 F1 à deux phénotypes, donc un parent hybride | `copie-x` | `q1` |
| C7 Il y a toujours un allèle dominant | `pari-rouan` (P3) | `rouan-lire`, `ecrire-codo`, `bac-couleur` |
| C8 L'hybride codominant est une lignée stable | `pari-f2-rouan` (P4) | |
| C9 Rapport récité (3:1) au lieu d'être lu | `q2` | `pari-f2-rouan` |
| C10 Un mâle peut montrer deux allèles d'un gène de l'X | `male-x` | `mele-x` |
| C11 Un caractère récessif de l'X n'existe que chez les mâles | `femelle-blanche` | `bac2-fin` |
| C12 Deux allèles différents donnent toujours un intermédiaire | `rouan-lire` | `q3` |
| C13 « Vu chez des mâles » veut dire « porté par le Y » | `ou-gene` | `signature`, `copie-x` |

« Un rapport 2:1 est une erreur d'expérience » (bible T2) est affronté par `transmission` (`deux-pour-un`) et revient dans G5.

## 8. Histoire (trois places, chacune une expérience à prédire)

1. **Ouverture, `mouche` et `pari-f2`.** [V] T. H. Morgan, « Sex Limited Inheritance in Drosophila », *Science* 32, 22 juillet 1910,
   p. 120-122 ([article](https://zenodo.org/records/1448044), lu en entier). F1 : 1 237 aux yeux rouges et trois mâles aux yeux blancs,
   attribués à une nouvelle mutation. F2 : 2 459 ♀ rouges, 1 011 ♂ rouges, 782 ♂ blancs, aucune ♀ blanche (4 252 en tout).
2. **`femelle-blanche` et `pari-reciproque`.** [V] Même article. ♂ blanc × ses filles de F1 : 129 ♀ et 132 ♂ rouges, 88 ♀ et 86 ♂ blancs.
   ♀ blanche × ♂ rouge : femelles rouges, mâles blancs, observé (« prédit » retiré à la relecture : à recontrôler dans l'article de 1910) ; **aucun effectif donné, n'en écrire aucun**.
3. **Retour, `fin`.** [V] En 1910, Morgan parle d'un « facteur du sexe X ». C'est en 1911 qu'il écrit que le facteur est porté par le
   chromosome sexuel X ([article](https://zenodo.org/records/1546490), p. 365-368). **Ne pas dater de 1910 « le gène est sur l'X ».**
   La page de l'Embryo Project mêle les deux dates et les croisements : ne pas s'y appuyer.

**Bovins Shorthorn** (un exemple, pas une place d'histoire). [S] [OMIA 001216-9913](https://omia.org/OMIA001216/9913/) : un gène d'autosome,
deux allèles, l'hétérozygote rouan, poils colorés et poils blancs mêlés. OMIA classe le cas « Autosomal incomplete dominant » ; d'autres
sources disent « codominant ». Aucun effectif trouvé : les proportions sont « attendues ».

## 9. Citations du bac, mot pour mot

À copier depuis `docs/sujets/svt/heredite-liee-au-sexe-codominance.md` (fautes d'origine comprises), jamais depuis ce plan si les deux diffèrent.

**SVT 2026 N, NS 32F, Partie II, Exercice 3 (3 points), p. 14/11 ; corrigé RB 32F, p. 4-5.**
- « Croisement 1 : entre des mâles à pelage jaune et à poils courts (lignée pure), et des femelles à pelage noir et à poils longs (lignée
  pure). » F₁ : « Toutes les femelles présentent un pelage noir tacheté de jaune et des poils courts. » « Tous les mâles présentent un pelage
  noir et des poils courts. »
- « Croisement 2 : entre des mâles à pelage noir et à poils longs (lignée pure), et des femelles à pelage jaune et à poils courts (lignée
  pure). » F'₁ : les femelles, même phrase ; « Tous les mâles présentent un pelage jaune et des poils courts. »
- NB : « Utiliser les symboles (N ou n) pour l'allèle responsable du pelage noir ; (J ou j) pour l'allèle responsable du pelage jaune ; (A, a)
  pour les allèles du gène responsable de la longueur des poils. »
- `bac-couleur`, corrigé : « La génération F₁ est hétérogène pour la couleur de pelage, malgré que les parents soient de lignée pure → exception
  de la première loi de Mendel (accepter aussi que le croisement réciproque donne des résultats différents)→ gène de la couleur est lié au sexe
  (porté par chromosome X). » ; « Les femelles de F₁ sont noires tachetées de jaune → caractère intermédiaire → codominance entre l'allèle
  responsable du pelage jaune (J) et l'allèle responsable du pelage noir (N). »
- `bac-longueur`, corrigé : « Le croisement réciproque donne les mêmes résultats que le premier croisement → gène de la longueur est porté par un
  chromosome autosomal. » ; la seconde ligne porte « du poils courts » et « dominat » : la citer telle quelle avec *(sic)*, ou n'afficher que la première.
- `bac-indep`, corrigé : « Le gène de la couleur est porté par un chromosome sexuel (X) et le gène de la longueur des poils est porté par un
  autosome. » ; « Les deux gènes sont portés par des chromosomes différents, donc les deux gènes sont indépendants. »
- Barème : Q1, 3 × 0,5 ; Q2.a et Q2.b, chacune gamètes 0,25, échiquier 0,25, résultats 0,25.

**SM-A 2024 R, RS 36F, Partie II, Exercice 2 (5 points), p. 3 ; corrigé RR 36F, p. 2-3.** Questions utilisées : 2.b et 4.
- P₃ à « corps gris » et « yeux framboise » ; P₄ à « corps black » et « yeux rouges ». Croisement 3, P₃ ♀ x ♂ P₄ ; F'₁ : ♀ corps gris et yeux
  rouges, ♂ corps gris et yeux framboise. « Remarque : le croisement réciproque donne une génération uniforme à "corps gris" et "yeux rouges" »
- Q2.b : « montrez que : […] le gène responsable de la couleur du corps et le gène responsable de la couleur des yeux sont indépendants. »
- Corrigé 2.b : « Pour le caractère "couleur des yeux" : la génération F'₁ est hétérogène et le croisement réciproque donne une génération uniforme
  → le gène responsable est porté par le chromosome sexuel X » (0,25) ; « Pour le caractère "couleur du corps" : la génération F'₁ est homogène,
  de même pour la génération issue du croisement réciproque → le gène responsable est porté par un autosome. » (0,25)
- Q4 : « En vous aidant d'un échiquier de croisement, donnez les proportions des phénotypes attendus d'un croisement entre une femelle hybride, aux
  yeux rouges et aux ailes normales, et un mâle aux yeux framboise et aux ailes vestigiales. » Barème : 4 × 0,25.

**À dépouiller un jour** (contenu inconnu sur ces cas) : SVT 2019 N et 2021 N (dihybridisme), 2022 R, 2023 R, 2025 N ; PC et SM-A 2019 à 2025 ;
rattrapages 2026.

## 10. Fiches de glossaire

| Clé | Texte |
|---|---|
| `gonosome` | « Un chromosome sexuel, X ou Y. Les autres chromosomes sont des autosomes. » |
| `hemizygote` | « Un individu qui n'a qu'un exemplaire d'un gène, comme un mâle XY pour un gène de l'X absent du Y. L'allèle qu'il porte s'exprime toujours. » (même sens que la fiche de `genetique-humaine`) |
| `lie-au-sexe` | « Se dit d'un gène porté par un chromosome sexuel. Sa transmission n'est pas la même chez les mâles et chez les femelles. » |
| `croisements-reciproques` | « Deux croisements entre les mêmes lignées, où l'on échange le sexe des parents. » |
| `codominance` | « Deux allèles qui s'expriment tous les deux chez l'hybride : aucun ne masque l'autre. On écrit deux majuscules. » |
| `dominance-incomplete` (**enrichissement**, lien depuis la fiche `codominance` seulement) | « Certains livres séparent deux cas : codominance, quand l'hybride montre les deux caractères côte à côte ; dominance incomplète, quand il montre une teinte entre les deux. Pour un même animal, les sources ne choisissent pas toujours le même mot. Au bac, écris "codominance". » |
| `rouan` | « Robe où des poils colorés et des poils blancs sont mêlés. » |

## 11. Gabarits d'exercices, réglages, défauts

Réponses calculées par `croiser()` ; un tirage où deux options coïncident est rejeté. Animal « à gonosomes XX et XY », cas construit ; lettres tirées
parmi `B b`, `M m`, `N n`, `A a`, `D d`. Capacités : G1 à G6, `svt-svt 3.2.1`, `svt-sma 1.2.1`, `svt-pc 2.4.1` ; G7, `svt-svt 3.2.2`,
`svt-sma 1.2.2`, `svt-pc 2.4.2`. Dans le tableau, D domine d.

| Gabarit | Niv. | Donné et demandé | Bonne réponse | Leurres (erreur) |
|---|---|---|---|---|
| G1 `reciproque-x` | 1 | Sens A : ♀ [D] pure × ♂ [d] → tous [D]. F1 du réciproque ? | ♀ [D], ♂ [d] | tous [D] (C2) ; ♀ [d], ♂ [D] (symétrie) ; tous [d] (« comme la mère ») |
| | | Sens B : ♀ [d] × ♂ [D] → ♀ [D], ♂ [d]. F1 du réciproque ? | tous [D] | ♀ [D], ♂ [d] (C2) ; ♀ [d], ♂ [D] (symétrie) ; tous [d] (« comme le père ») |
| G2 `f2-x` | 2 | F1 × F1. Sens A (♀ [D] pure au départ) : part de [d] parmi les ♂ | ½ | ¼ (C5) ; tous ; aucun |
| | | Sens A : part de [d] parmi les ♀ | 0 | ¼ (C1) ; ½ (résultat des ♂) ; toutes |
| | | Sens B (♀ [d] au départ) : part de [d] parmi les ♀, les ♂ ou tous | ½ | ¼ (C1) ; aucun (C11) ; tous |
| G3 `x-ou-autosome` | 2 | Deux F1 réciproques, par sexe, **un** caractère. Cas X : l'une ♀ [D] ♂ [d], l'autre tous [D] | « X : les deux F1 diffèrent » | « autosome : une des deux F1 est homogène » (une seule F1 lue) ; « autosome : un parent est hybride » (C6) ; « Y : seuls des mâles sont [d] » (C13) |
| | | Cas autosome : deux F1 [D] | « autosome : les deux F1 sont identiques » | « X : le caractère [d] a disparu » ; « Y : les fils ressemblent à leur père » ; « aucune conclusion sans la F2 » |
| G4 `f2-codominante` | 1 | Hybride × hybride, N multiple de 12, de 48 à 480 : effectifs attendus | N/4, N/2, N/4 | 3N/4 et N/4 (C9) ; N/3 partout (trois classes supposées égales) ; N hybrides (C8) |
| G5 `quel-rapport` | 2 | Effectifs autour de 3:1, 1:2:1, 2:1 ou 1:1, N multiple de 12, de 264 à 600 : quel croisement ? | le cas tiré | les trois autres, dits en mots : dominance, codominance (deux hybrides), gène létal, codominance (hybride × lignée pure) |
| G6 `codominant-x` | 3 | Un couple parmi quatre, phénotypes par sexe | voir dessous | C10, C7, C3 |
| G7 `x-et-autosome` | 3 | Forme 2026 : ♀ X^d X^d a//a × ♂ X^D Y A//A : F1 ? | ♀ [D, A], ♂ [d, A] | tous [D, A] (C1) ; ♀ [D, A], ♂ [d, a] (deux gènes sur l'X) ; ♀ [d, A], ♂ [D, A] (C3) |
| | | Forme 2024, **père [D]** : ♀ X^D X^d A//a × ♂ X^D Y a//a : part, dans toute la descendance, des ♂ [d, a] ? | 1/8 | ¼ (part parmi les ♂, C5) ; 1/16 (deux autosomes, C1) ; 0 (fils avec l'X du père, C3) |

G6, vérifié : les quatre lignes de chaque couple sont distinctes. Exclus : ♀ EE × ♂ E et ♀ FF × ♂ F (descendance uniforme).

| Couple | Juste | C10 (mâle à deux allèles) | C7 (E posé dominant) | C3 (fils avec l'X du père) |
|---|---|---|---|---|
| ♀ EE × ♂ F | ♀ [EF] ; ♂ [E] | tous [EF] | tous [E] | ♀ [EF] ; ♂ [F] |
| ♀ FF × ♂ E | ♀ [EF] ; ♂ [F] | tous [EF] | ♀ [E] ; ♂ [F] | ♀ [EF] ; ♂ [E] |
| ♀ EF × ♂ E | ♀ ½ [E] ½ [EF] ; ♂ ½ [E] ½ [F] | ½ [E] ½ [EF] dans les deux sexes | ♀ [E] ; ♂ ½ [E] ½ [F] | ♀ ½ [E] ½ [EF] ; ♂ [E] |
| ♀ EF × ♂ F | ♀ ½ [F] ½ [EF] ; ♂ ½ [E] ½ [F] | ½ [F] ½ [EF] dans les deux sexes | ½ [E] ½ [F] dans les deux sexes | ♀ ½ [F] ½ [EF] ; ♂ [F] |

Pièges de tirage :
- G2 : **interdire « part sur tous, sens A »** : la réponse ¼ s'obtient aussi en croyant le gène autosomique (règle B3).
- G5 : tirer avec `observe()` (`transmission-outils.js`, écart d'au plus 8 % par classe avant mise au total), puis rejeter un tirage qu'un autre
  rapport à deux classes expliquerait aussi (khi-deux inférieur à 3,84). `gene-letal` impose déjà N ≥ 255 pour séparer 2:1 de 3:1.
- G7, forme 2026 : **la mère doit être récessive pour les deux gènes.** Si elle apporte A, « deux gènes sur l'X » donne la bonne réponse.
- G7, forme 2024 : **ne pas reprendre le père [d] du sujet.** Avec lui, ¼ par phénotype, et même 1/8 par phénotype et par sexe, s'obtiennent aussi
  en croyant les deux gènes autosomiques. À `bac2-fin`, cela ne gêne pas : `bac2-lieu` a déjà fait placer les gènes.
- G3 : deux listes de leurres, une par cas. Le gène létal n'a pas de gabarit propre ici.

**Où déclarer la leçon** (le kit 08 n'en liste qu'une partie ; chercher `genetique-humaine` dans `web/`) : `app/pilote/heredite-sexe/{page.tsx,
exercices/page.tsx}`, `components/pilote/HerediteSexePilote.tsx` et ses fichiers, `exercices/catalogue.js`, `lib/pilotes.ts` (chapitre
`transmission-caracteres`, filières `svt`, `pc`, `sm-a`, entre `transmission` et `genetique-humaine`), `lib/apprentissage-catalogue/` (fiche,
`index.ts`, `graphe-transversal.ts`), `app/ou-j-en-suis/titres.ts`, `app/sitemap.ts`, `scripts/pilotes-parcours.mjs`, `scripts/pilotes-regles.mjs`,
`.github/workflows/ci.yml`.

**Défauts à éviter :**
- Montrer le sexe des mouches blanches de la F2, ou deux lignes ♀ / ♂, avant la révélation de `pari-f2`. Citer les trois mâles de la F1 avant `v-f2`.
- Écrire un croisement sans ♀ ni ♂, ou une proportion sans dire sur quel total.
- Dire que Morgan « trouve ¼ » ou « trouve la moitié » : dire « attendu », puis donner ses effectifs.
- Laisser croire que l'X ne concerne que les mâles : `femelle-blanche` ne se coupe pas.
- Dessiner le rouan en rose, ou dire qu'un allèle codominant est « à moitié dominant ».
- Montrer le hamster, ou un croisement qui a sa forme, avant `bac-geste`.
- Réexpliquer le gène létal ou la première loi.

**Si la leçon paraît longue à l'essai,** couper dans cet ordre : `ecrire-codo` (le glisser dans la suite de `rouan-lire`), puis `q1`.

## 12. Les deux critiques, point par point

P : pédagogie ; F : fidélité.

| Point | Sort | Ce qui a été fait, ou pourquoi non |
|---|---|---|
| P1, F5 (l'X donné sans question ; Y écarté sans appui) | appliqué | `ou-gene` (autosome, X, Y), `genotype-male` ; règle en deux temps à `signature` |
| P2 (XX/XY avant le pari) | appliqué | `gonosomes` passe après `pari-f2` ; trois options proposées reprises |
| P3 (rouan donné d'emblée) | appliqué | `pari-rouan`, puis `rouan-lire` |
| P4 (titres et options absents) | appliqué | §4 et §6 ; titre neutre à l'écran, nom du bac au catalogue |
| P5, F21 (femelle blanche absente du fil) | appliqué | `femelle-blanche`, effectifs relus dans l'article de 1910 ; le Défi disparaît |
| P6 (règle nommée avant la question) | appliqué | `signature` en phénotypes seuls ; `deux-grilles` supprimée ; C6 passe à `copie-x` |
| P7, F7 (réciproques identiques jamais montrées) | appliqué | `signature`, puis `bac-longueur` ; F7 proposait les bovins : écarté, cela aurait montré la F1 rouanne trop tôt |
| P8, F13 (`mele-x`, lettres) | appliqué | `male-x` et `mele-x`, lettres E et F, grille masquée |
| P9 (écriture ; intermédiaire) | appliqué | `ecrire-codo` ; C12 à `rouan-lire` et `q3`. `R//B` gardé : la question fait réviser la règle de la majuscule |
| P10 (1:2:1 montré puis demandé) | appliqué | `trois-rapports` devient `q2`, avec des effectifs bruts |
| P11, F8, F9 (copie sans choix ; `bac-mode` triple ; Q2.b absente) | appliqué | `copie-x` ouvre sur le mode justifié ; `bac-couleur`, `bac-longueur`, `bac-indep`, `bac-2a`, `bac-2b` |
| P12 (rappel hors sujet) | appliqué | `rappel` porte sur les filles de F1 × F1 |
| P13 (révélations en double) | appliqué | `par-sexe`, `reciproque-cases`, `deux-grilles`, `f2-rouan` supprimées |
| P14, F14 (½ contre 782 sur 1 793) | appliqué | « attend-on » ; la preuve est la classe vide |
| P15 (figure répétée) | appliqué | `rencontre` et `fecond` ajoutées |
| P16 (deux ajouts, faux) | appliqué | §5 : `res` par sexe et trois classes ; vérifié dans `buildCrx` |
| P17 (suite pour PC ; retour sur P1) | appliqué | `fin` par filière ; `v-f2` rappelle le pari |
| P18, F6 (trois mâles de la F1) | appliqué | note repliée après `v-f2` |
| P19, F17 (doublons ; hémizygote) | appliqué | `reciproques` et `v-savoir` restent là-bas ; fiche alignée ici |
| P20, F18 (« intermédiaire ») | appliqué | nuance en fiche d'enrichissement ; `bac-couleur` dit en quel sens le corrigé emploie le mot |
| F1, F2, F3, F10, F11, F12 (gabarits) | appliqué | §11, recalculé. En plus, deux défauts trouvés dans G7 (une erreur menait à la bonne réponse), corrigés dans les pièges de tirage |
| F4 (gène létal non couvert pour SM-A) | **écarté** | Périmé : `transmission-moteur.js` (l. 4-5), `TransmissionPilote.tsx`, `pilotes.ts` et les exercices déclarent SM-A |
| F15 (dates de Morgan) | appliqué | articles de 1910 et 1911 lus ; §8 |
| F16 (ZZ/ZW) | appliqué | §2, avec le sujet qui l'imprime |
| F19 (aucun sujet PC) | appliqué | §4, phrase affichée |
| F20 (forme Partie I) | appliqué | `q3`, dite « exercice type » |
| F22 (sujets à dépouiller ; ABO) | appliqué | §9 et §2 |

## 13. Reste à vérifier, à corriger ailleurs

- **Codominance d'un autosome** : aucun corrigé marocain lu n'écrit ce cas ; `R//B` et `[RB]` sont transposés du corrigé 2026. À confirmer par un enseignant.
- **Robe rouanne** : sources secondaires seulement (OMIA) ; les sources ne s'accordent pas sur le nom du cas, d'où la fiche d'enrichissement.
- **Rien n'a été rendu ni exécuté** : longueurs d'options contrôlées à la lecture seulement ; `pilotes-regles` tranchera.
- Ailleurs, hors mandat : `genetique-humaine-moteur.js` l. 14 renvoie la codominance à `transmission` au lieu
  de cette leçon ; les notes des trois référentiels disent encore le gène létal absent des leçons.
