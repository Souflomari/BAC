# Spec v3 : le génie génétique, principes et techniques (`svt/genie-genetique`)

> **Plan d'auteur, format allégé** (35 étapes, 8 gabarits) pour la leçon pilote `/pilote/genie-genetique`,
> **filière SVT seulement**. Suite de `/pilote/expression-genetique` (en ligne) ; `mitose-adn` est écrite en
> même temps par une autre séance (structure de l'ADN, réplication, mitose) : ces notions sont supposées
> acquises, avec renvoi. Le chapitre est en classe en novembre-décembre (`10-premier-semestre.md` §2.5,
> ligne 5 ; 11 h sur les 34 h de l'unité 2, P-SVT p. 34). Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md). Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md). Fiche :
> bible G3 (`docs/bible/04-svt.md` l. 549-622 ; prérequis G1, G2). L'auteur suit ce plan ; il rédige les
> textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Toute séquence, tout site de coupure, tout
> bout collant, tout compte de fragments est **calculé** par `genie-genetique-outils.js`.
> Écrit le 2026-12-12. Décisions prises par délégation du propriétaire : §10.

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadre 2025, `svt-svt.yaml` l. 197-205)

| Id | Page | Libellé | Où |
|---|---|---|---|
| `svt-svt 2.3.1` | 11 | Dégager les techniques et les étapes de transfert d'un gène en déduisant la notion de modification génétique à partir de l'étude d'un exemple précis ; | parties 1 à 7, 9 |
| `svt-svt 2.3.2` | 11 | Déduire l'importance du génie génétique à partir de l'exploitation de données ; | `trois-insulines`, `bt`, `cible`, gabarit 7 |
| `svt-svt 2.3.3` | 11 | Réaliser un schéma résumant les techniques et les étapes du génie génétique. | partie 8 (`schema`, manipulation ; `v-etapes`), gabarit 5 |

Sous-domaine `2.3` : « Le génie génétique : ses principes et ses techniques. » Connaissances (p. 11) :
« Les étapes de transfert d'un gène : la notion de modification génétique ; ○ Transfert naturel de gènes de
l'Agrobacterium tumefaciens à une plante. ○ Les techniques et les étapes de transfert d'un gène à une
bactérie; » et « Quelques domaines d'application des principes du génie génétique : ○ La production
industrielle de l'insuline humaine. ○ La production industrielle des protéines toxiques pour lutter contre
les insectes nuisibles. »

**Partie I.** Le domaine 2 s'intitule, à la Partie I (`svt-svt.yaml` l. 39, p. 23) : « 2. Nature de
l'information génétique et mécanisme de son expression et le génie génétique » : la restitution (5 pts,
25 %) peut porter sur ce chapitre (QCM, vrai / faux, sériation, définir, légender un schéma). Un item réel
existe (§6, `bac-p1-vf`).

### 1.2 Ce que la leçon reprend, en une ligne et un renvoi (vérifié dans le code)

- De `expression-genetique` : le code génétique, « le même chez presque tous les êtres vivants »
  (`expression-genetique-moteur.js`, étape `lire-table`) et « universel » (étape `q3`) ; la transcription et
  la traduction (fiches `transcription`, `traduction`) ; la complémentarité A-T, G-C et le sens 5′ → 3′
  (fiches `complementaire`, `sens`) ; la « partie codante » d'un gène (fiche `partie-codante`). **Rien n'est
  réenseigné** : `v-savoir` teste la complémentarité, `insuline` s'appuie sur le code commun, chaque fois avec
  un lien vers l'étape d'origine.
- De `mitose-adn` (en cours d'écriture, à relier quand ses clés seront connues) : l'ADN double brin, la
  réplication, la mitose qui donne à chaque cellule fille une copie de l'ADN. `modification` et `graines`
  raisonnent dessus ; `defense` suppose connu le bactériophage (Hershey-Chase, si `mitose-adn` le traite :
  **à vérifier**, sinon le texte de `defense` dit « un virus de bactérie » sans plus).
- De `role-enzymes` (`content/svt/role-enzymes/lesson.md`, bible G3 prérequis) : une enzyme agit sur une
  molécule précise.

### 1.3 Hors périmètre (enrichissement, jamais présenté comme « au bac »)

Obtenir la partie codante d'un gène eucaryote (ADNc, transcriptase inverse, synthèse chimique : §10 q. 6) ;
PCR, séquençage, CRISPR, thérapie génique, clonage d'animaux, vaccins produits par génie génétique (lien
I5) ; la carte du plasmide Ti (bornes, gènes *vir*, opines) ; le débat de société sur les OGM (§10 q. 5) ;
les résistances des insectes aux plantes Bt [V] (une ligne possible dans la fiche `bt`, rien de plus).

### 1.4 Filière et poids

| | SVT |
|---|---|
| Capacités | `2.3.1` à `2.3.3` ; ni PC ni SM-A (`svt-pc.yaml` l. 5 et 346 : « Absents du document : … génie génétique » ; SM-A n'a pas le domaine 2) |
| Poids | recouvrement du domaine 2 : 18 % (`poids_page` 10) ; examen : domaines 2-3-4 = 45-50 % de la note (Partie II, p. 22), ou la Partie I entière (5 pts, p. 23) |
| Forme vue | **aucun exercice de Partie II relevé** (bible G3 [NT] ; `docs/sujets/svt/` n'en contient pas) ; Partie I : un vrai / faux réel, SVT 2024 R, III d (le plasmide) |
| Prérequis | `expression-genetique` ; `mitose-adn` ; enzyme (3AC, `role-enzymes`) ; insuline et glycémie (1ère Bac) |

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `galle`).** Une bactérie du sol, *Agrobacterium tumefaciens*, entre dans une tige par
une blessure ; une galle pousse [V]. Dans les cellules d'une galle, on ne trouve pas de bactérie [V], et
pourtant elles continuent de se diviser. L'élève parie sur la cause ; la révélation est l'histoire : en 1977,
Mary-Dell Chilton trouve un fragment de l'ADN d'un plasmide de la bactérie **dans l'ADN du noyau** des
cellules de la galle [V]. **Trois questions restent ouvertes** (dans l'`apres`) : comment ce segment
entre-t-il, et que porte-t-il ? peut-on faire de même, avec un gène choisi, chez une bactérie ? à quoi
cela sert-il ?

**Le retour (partie 7, `desarme`).** La bactérie de la galle devient l'outil : on retire du plasmide Ti les
gènes de la galle, on y loge un gène utile (Bt). Question 1 résolue en partie 2, question 2 en parties 3 à 6,
question 3 en parties 6 et 7.

Fil rouge : « **un gène ne se lit pas autrement ailleurs** » (le code est commun), puis « **couper et
coller avec la même enzyme** », puis « **l'antibiotique trie, il ne crée rien** ».

**Pourquoi la galle et pas l'insuline en énigme** (§10 q. 10) : le cadre met le transfert naturel en
premier et en déduit la notion de modification génétique ; la nature a fait le premier transfert, l'homme
copie ses outils. L'insuline reste un pari historique (partie 6).

---

## 3. La chaîne des idées

1. Rappel : deux brins complémentaires, de sens opposés → 2. une galle : des cellules sans bactérie qui se
divisent sans arrêt → 3. un segment d'ADN de la bactérie (l'ADN-T, porté par le plasmide Ti) entre dans
le noyau et s'intègre à l'ADN de la plante ; ses gènes font fabriquer des hormones de croissance → 4. la
cellule a un gène étranger, l'exprime, le transmet à ses cellules filles : **modification génétique** →
5. faire de même chez une bactérie : il faut un **vecteur**, le plasmide, que la bactérie copie → 6. il
faut des ciseaux : les **enzymes de restriction**, défense naturelle des bactéries contre les virus →
7. une enzyme reconnaît **une** séquence, la même sur les deux brins lus de 5′ vers 3′ → 8. elle coupe en
décalé : deux **bouts collants** complémentaires → 9. deux enzymes différentes : bouts non complémentaires ;
donc **la même enzyme** pour le gène et le plasmide ; un plasmide coupé une fois s'ouvre en un seul
fragment → 10. l'appariement ne suffit pas : la **ligase** relie les nucléotides voisins → ADN recombiné
→ 11. la bactérie fait entrer le plasmide (transformation) ; une partie seulement → 12. le gène de
résistance du plasmide permet de **trier** sur antibiotique → 13. la bactérie lit le gène humain avec le
même code : **insuline humaine** ; elle ne devient pas humaine → 14. importance, avec des données : les
insulines animales diffèrent, l'insuline produite ainsi non → 15. retour à la galle : le plasmide Ti
**désarmé** porte un gène utile (Bt) → 16. une cellule transformée régénère une plante dont toutes les
cellules portent le gène ; ses graines peuvent le porter → 17. la protéine Bt n'agit que sur les animaux
qui ont ses récepteurs ; manger une plante Bt ne transfère pas son gène à nos cellules → 18. le schéma des
étapes → 19. le bac.

**Figure-clé : « le couper-coller »** (étapes 7 à 14, 8 étapes ; scène `coupe`, une étape sur `cellule` ;
un changement par étape) : `site` (le site s'encadre sur le brin du haut ; manipulation) · `palindrome` (le
site s'encadre sur le brin du bas, flèche 5′ → 3′) · `coupure` (les deux brins se coupent en décalé ;
**pari 1**) · `bouts-collants` (les deux bouts se rapprochent, leurs bases libres s'apparient) ·
`autre-enzyme` (un bout de plasmide coupé par BamHI arrive en face ; **pari 2**) · `meme-enzyme` (sur
`cellule` : l'anneau du plasmide s'ouvre une fois) · `appariement` (le gène s'insère, deux coupures restent
sur les brins) · `ligase` (les deux coupures se ferment ; « ADN recombiné »).

**Séquences de la figure** (`outils`, calculées, aucune lettre tapée ailleurs) :
- `FRAG_A` : 16 bases, **un seul** site EcoRI (5′-GAATTC-3′) aux positions 6 à 11, aucun site BamHI ; brin du
  bas calculé par complémentarité ;
- `GENE` : un fragment portant la « partie codante » (dessinée en trait `k-a`, ses bases intérieures non
  dessinées, mention « … ») entre deux sites EcoRI ; aucun site EcoRI ni BamHI dans la partie codante ;
- `PLASMIDE` : une séquence circulaire avec **un** site EcoRI, **un** site BamHI, un segment « gène de
  résistance à un antibiotique » ; aucun site dans ce segment ;
- `bouts(enz)` : le bout collant = `site.slice(cut, site.length - cut)` (EcoRI : AATT ; BamHI : GATC) ;
  `apparie(a, b)` : la liste des paires de bases faisables, lue base à base.

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Un transfert naturel | Naturel | 2 |
| 3 | Un transporteur, des ciseaux | Outils | 2 |
| 4 | Couper | Couper | 4 |
| 5 | Coller | Coller | 4 |
| 6 | Dans la bactérie | Bactérie | 7 (dont `rappel`) |
| 7 | Retour à la galle | Retour | 5 |
| 8 | Le schéma | Schéma | 2 |
| 9 | Au bac | Bac | 6 |
| 10 | Bilan | Bilan | 1 |

Les titres ne donnent aucune réponse (« Couper », pas « Les extrémités cohésives » ; « Un transfert
naturel », pas « Le T-DNA s'intègre au noyau »).

**35 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite des actions, étape par étape :
1 V `v-savoir` · 2 P `galle` · 3 Q `adn-t` · 4 Q `modification` · 5 Q `plasmide` · 6 P `defense` ·
7 M `site` · 8 Q `palindrome` · 9 P `coupure` · 10 Q `bouts-collants` · 11 P `autre-enzyme` ·
12 Q `meme-enzyme` · 13 Q `appariement` · 14 Q `ligase` · 15 Q `transfert` · 16 P `selection` ·
**17 V `rappel`** · 18 Q `code-commun` · 19 P `insuline` · 20 Q `trois-insulines` · 21 Q `pas-humaine` ·
22 Q `desarme` · 23 Q `bt` · 24 Q `cible` · 25 Q `manger` · 26 P `graines` · 27 M `schema` ·
28 V `v-etapes` · 29 Q `bac-doc` · 30 D+Q `bac-enzyme` · 31 Q `bac-2` · 32 Q `bac-2-prot` ·
33 Q `bac-2-concl` · 34 Q `bac-p1-vf` · 35 – `fin`.

A7 : aucune suite de plus d'une étape sans question, pari ni « Vérifie ». A6 : aucune option « je ne sais
pas ». **A8 : `rappel` est l'étape 17 sur 35 (49 %)**, au milieu de la partie 6. 7 paris de prédiction
(`galle`, `defense`, `coupure`, `autre-enzyme`, `selection`, `insuline`, `graines`), 3 « Vérifie »
(`v-savoir`, `rappel`, `v-etapes`), 22 questions à bonne réponse (dont `bac-enzyme`, D+Q), 2 manipulations
(`site`, `schema`), 1 étape sans action (`fin`). **34 étapes à action** sur 35.

### 3.2 Les scènes : uniquement des copies adaptées de scènes existantes

| Scène | Copiée de (fichier, fonction) | Ce qui change | Étapes |
|---|---|---|---|
| `apercu` | `expression-genetique-scenes-a.js`, `scene('apercu')` | quatre panneaux : « ADN : deux brins complémentaires », « gène : un segment d'ADN », « code : le même chez les êtres vivants », « enzyme : une action précise » | 1 |
| `levels` | `expression-genetique-scenes-c.js`, `scene('levels')` (trois colonnes et une ligne de flux) | mode `galle` : plante à galle au collet · cellules qui se divisent · noyau (le segment `k-a` caché jusqu'au `reveal`) ; mode `regen` : une cellule transformée · une plante · des graines « ? » | 2, 26 |
| `cellule` | `expression-genetique-scenes-a.js`, `scene('cell')` (cytoplasme, noyau, ADN, ribosomes, un objet qui suit un chemin `msg`) | `m:'plante'` : paroi, noyau, une bactérie collée à la paroi avec son chromosome et un plasmide Ti (segment ADN-T en `k-a`) ; `m:'bact'` : pas de noyau, chromosome bactérien en boucle, plasmide(s) ; paramètres ajoutés `pl`, `ins` (arc `k-a` dans le plasmide), `int` (le segment rejoint l'ADN du noyau, le chemin de `msg` inversé), `div` (une division, deux cellules filles portant le segment), `vir`, `cutv` (ADN d'un virus, coupé en morceaux), `zp`, `open` (le plasmide agrandi, puis ouvert en un point), `gal` (gènes de la galle grisés), `prot` (la chaîne d'insuline sort des ribosomes) | 3, 4, 5, 6, 12, 15, 18, 19, 21, 22, 23 |
| `coupe` | `expression-genetique-scenes-b.js`, `scene('trans')` (deux brins de lettres, barreaux d'appariement, 5′ / 3′, ouverture des brins) ; les zones cliquables copiées de `scene('atelier')` (même fichier) | `frag` (la séquence d'`outils`) ; `hl`, `hl2` (cadre du site sur chaque brin, flèche 5′ → 3′) ; `cut` 0 → 1 (chaque brin se sépare à sa coupure, les barreaux entre les deux coupures disparaissent, les deux morceaux s'écartent) ; `lib` (bases libres en `k-a`, mention « bases libres ») ; `pieces` (jusqu'à trois morceaux : bout de plasmide, gène, bout de plasmide) ; `near` (rapprochement) ; `gap` (deux coupures restantes, marquées) ; `lig` (elles se ferment) ; `ctl:'site'` | 7, 8, 9, 10, 11, 13, 14 |
| `boites` | `radioactivite-scenes-b.js`, `scene('des')` (une grille de 100, ceux qui « sortent ») | les dés deviennent des bactéries (bâtonnets) ; `pl` (celles qui portent le plasmide, sous-ensemble tiré d'une graine fixe dans `outils`, marqué « schéma : proportion non réelle ») ; `ab` 0 → 1 (antibiotique : les autres s'effacent, `leaveDie` adapté) ; le graphe et le duel de la copie sont retirés | 16, 17 (`rappel` reste sur cette scène, sans séquence à l'écran) |
| `table` | `meiose-scenes-b.js`, `scene('table')` (lignes révélées une à une, troisième colonne) | `ins` : trois insulines et leurs différences ; `cry` : sensibilité selon les récepteurs ; `lots` : le document de l'exemple 2 du bac | 20, 24, 25, 31, 32, 33 |
| `schema` | `expression-genetique-scenes-c.js`, `scene('schema')` et `REPERES`, contrôle `ctl:'schema'` | le dessin : ADN humain coupé, plasmide ouvert, plasmide recombiné, bactérie, boîte à antibiotique, insuline ; six repères | 27, 28 |
| `bac` | `expression-genetique-scenes-c.js`, `scene('bac')` (un document à lignes de séquence, bande de surlignage) | une carte du fragment (positions des sites calculées), un tableau d'enzymes ; `doc:0` pour `bac-p1-vf` (texte seul) | 29, 30, 34 |
| `end` | `expression-genetique-scenes-c.js`, `scene('end')` | quatre lignes | 35 |

Aucun type de scène nouveau. **La copie la plus adaptée est `coupe`** (la coupure en décalé n'existe dans
aucune scène) : c'est la question 2 du §10. Les contrôles `ctl:'site'` et `ctl:'schema'` vivent dans le
moteur de la leçon, comme `atelier` et `schema` dans `expression-genetique-moteur.js` ; `noyau.js` ne change
pas. **À vérifier sur capture** avant d'écrire les étapes : `coupe` à 390 px (16 bases, deux brins, trois
morceaux en partie 5 : si c'est illisible, le gène est montré par ses deux bouts seulement, « … » au milieu).

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| un brin, l'autre brin | `5′-…GAATTC…-3′` au-dessus de `3′-…CTTAAG…-5′` | sens 5′ / 3′ : `expression-genetique` (fiche `sens`), sujets G2 |
| site et coupure | `5′-G↓AATTC-3′` | EcoRI « G↓AATTC » [V] ; la notation des manuels marocains : **à vérifier** |
| bout collant | « AATT », quatre bases libres | EcoRI « 5' end overhangs of AATT » [V] ; BamHI « GGATCC », coupe « just after the 5'-guanine on each strand » [V], d'où GATC (calculé) |
| enzymes nommées | EcoRI, BamHI (leçon) ; HindIII (gabarits seulement) | EcoRI, BamHI [V] ; HindIII `A↓AGCTT` [S] : **à vérifier** avant tirage |
| ADN-T | « ADN-T » (le « T-DNA » des sources) | forme française : **à vérifier** dans un manuel |
| plasmide | « molécule d'ADN circulaire indépendante du chromosome bactérien » | SVT 2024 R, Partie I, III d [OFF-sujet] |

Mots à fiche (`[[cle|mot]]`) : `galle`, `agrobacterium`, `plasmide`, `plasmide-ti`, `adn-t`,
`modification-genetique`, `ogm`, `vecteur`, `enzyme-restriction`, `site`, `palindromique` (enrichissement,
non exigé), `bouts-collants` (« extrémités cohésives » : terme des manuels **à vérifier**), `ligase`,
`adn-recombine`, `transformation`, `gene-resistance`, `antibiotique`, `insuline`, `bt`, `desarme`.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché** = ce que la scène garde jusqu'à la réponse ; **Après** = la
révélation. ✓ juste ; ✗ leurre → conception (nommée au §5). Les trois options d'une étape ont la même forme.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ 3′-TACGG-5′ · ✗ 3′-ATGCC-5′ (brin recopié) · ✗ 3′-UACGG-5′ (U de l'ARN dans l'ADN) | `apercu`, quatre panneaux ; texte : « Un brin porte 5′-ATGCC-3′. Le brin d'en face ? » (séquence calculée) | les barreaux apparaissent ; réussi du premier coup : « Passer à l'énigme » ; raté : lien vers `expression-genetique`, étape `double-brin` |
| `galle` P | « la bactérie a laissé un produit, qui finira par s'épuiser » · « un segment d'ADN de la bactérie est entré dans leur ADN » · « la plante grossit pour enfermer la bactérie » | `levels`, mode `galle` : la plante, la galle, les cellules ; colonne 3 : noyau sans rien de marqué ; tag « 1977 · Mary-Dell Chilton » ; texte : la bactérie, la blessure, « dans ces cellules, aucune bactérie » [V] | `reveal` : le segment `k-a` apparaît dans l'ADN du noyau ; Chilton, 1977 [V] ; `apres` : les trois questions du §2, en `fort` |

### Partie 2 : un transfert naturel

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `adn-t` Q | ✓ des gènes que la cellule exprime : ils lui font fabriquer des hormones de croissance · ✗ la bactérie entière, qui se multiplie dans le noyau (« la cellule est infectée ») · ✗ des hormones toutes faites, livrées par la bactérie (protéine prise pour gène) | `cellule`, `m:'plante'` : la bactérie collée à la paroi, son plasmide Ti, le segment ADN-T en `k-a` ; un « ? » sur le noyau ; texte : « Seul ce segment entre dans le noyau. Que doit-il porter pour que la cellule se divise sans arrêt ? » | `int` 0 → 1 : le segment rejoint l'ADN du noyau ; `apres` : gènes d'auxine et de cytokinines [V] (mot « hormones de croissance », les noms dans la fiche `adn-t`) |
| `modification` Q | ✓ son ADN porte un gène venu d'un autre être vivant ; elle l'exprime et le transmet · ✗ elle est devenue en partie une cellule de bactérie (« receveur devenu donneur ») · ✗ rien de durable : le changement part avec la bactérie | même scène, segment intégré ; texte : « Qu'est-ce qui a changé dans cette cellule ? » | `div` 0 → 1 : la cellule se divise, les deux cellules filles portent le segment ; `apres` `fort` : la [[modification-genetique]], « (formulation indicative) » (§10 q. 9) |

### Partie 3 : un transporteur, des ciseaux

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `plasmide` Q | ✓ la bactérie copie le plasmide avant de se diviser : le gène sera copié avec lui · ✗ le plasmide fabrique lui-même la protéine (ADN pris pour ribosome) · ✗ le plasmide perce la bactérie pour y faire entrer le gène (vecteur pris pour une seringue) | `cellule`, `m:'bact'` : chromosome en boucle, deux petits anneaux ; texte : « À ton tour de donner un gène choisi à une bactérie. Elle a, en plus de son chromosome, de petites molécules d'ADN circulaire : des [[plasmide|plasmides]]. Pourquoi y loger le gène ? » | `div` : la bactérie se divise, chaque fille a ses plasmides [V] ; `apres` : [[vecteur]] |
| `defense` P | « à digérer l'ADN de leur nourriture » · « à couper l'ADN des virus qui les attaquent » · « à couper leur propre chromosome avant de se diviser » | même scène ; `vir:1` : un virus pose son ADN (`k-a`) dans la bactérie ; tag « 1978 · Arber, Nathans, Smith » ; texte : « Pour ouvrir le plasmide et découper le gène, il faut des ciseaux. Les bactéries en fabriquent : des enzymes qui coupent l'ADN à une séquence précise. À quoi leur servent-elles ? » | `cutv` : l'ADN du virus est coupé en morceaux ; le chromosome de la bactérie, protégé par une modification chimique, ne l'est pas [V] ; `apres` : [[enzyme-restriction|enzymes de restriction]] ; prix Nobel 1978 [V] |

### Parties 4 et 5 : le couper-coller (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `site` M | `ctl:'site'`, `need` : toucher le G qui commence le site ; une erreur : « lis six bases de suite, de 5′ vers 3′ » | `coupe`, `FRAG_A`, deux brins, 5′ / 3′, aucun cadre ; texte : « EcoRI reconnaît une seule séquence : 5′-GAATTC-3′. Trouve-la sur le brin du haut. » | `hl:1` : le site s'encadre |
| `palindrome` Q | ✓ GAATTC : la même séquence · ✗ CTTAAG (brin lu de gauche à droite, donc de 3′ vers 5′) · ✗ une autre séquence : EcoRI ne reconnaît que le brin du haut | site encadré en haut ; texte : « Lis le brin du bas, en face du site, de 5′ vers 3′. » | `hl2:1` : cadre et flèche 5′ → 3′ sur le brin du bas ; `apres` : [[palindromique]] (le mot n'est pas exigé) |
| `coupure` P | **rédigée au §8.1** | les deux cadres | `cut` 0 → 1, puis `lib` |
| `bouts-collants` Q | ✓ oui : en face de chaque base libre, sa complémentaire · ✗ non : il faudrait deux bouts identiques (complémentaire pris pour identique) · ✗ seulement avec un bout coupé par une autre enzyme | les deux morceaux écartés, bases libres en `k-a` ; texte : « Ces deux bouts peuvent-ils se ressouder par leurs bases libres ? » | `near` 1 → 0 : les morceaux se rapprochent, les barreaux reviennent ; `apres` : [[bouts-collants]] |
| `autre-enzyme` P | **rédigée au §8.2** | `pieces` : à gauche le bout droit du gène (EcoRI), à droite un bout de plasmide coupé par BamHI | `near` 0 → 1 ; les paires impossibles marquées |
| `meme-enzyme` Q | ✓ un seul morceau : l'anneau s'ouvre, avec deux bouts AATT · ✗ deux morceaux, comme un fragment linéaire coupé une fois (circulaire traité comme linéaire) · ✗ il reste fermé : EcoRI ne coupe qu'un brin | `cellule`, `m:'bact'`, `zp:1` : le plasmide agrandi, son site EcoRI marqué ; texte : « Le plasmide n'a qu'un site EcoRI. Coupé par EcoRI, que devient-il ? » | `open` 0 → 1 ; les deux bouts AATT écrits |
| `appariement` Q | ✓ pas encore : sur chaque brin, deux nucléotides voisins ne sont pas reliés · ✗ oui : l'appariement des bases suffit · ✗ non : il faut recouper avec EcoRI pour l'ancrer | `coupe`, `pieces` : bout de plasmide, gène, bout de plasmide, appariés ; texte : « Les bases libres sont appariées. Le gène tient-il solidement ? » | `gap:1` : deux coupures marquées sur chaque jonction |
| `ligase` Q | ✓ la ligase : elle relie deux nucléotides voisins d'un même brin · ✗ EcoRI, qui recolle ce qu'elle a coupé (coupure et collage confondus) · ✗ l'ARN polymérase, qui assemble des nucléotides (transcription confondue) | les coupures marquées ; texte : « Quelle enzyme referme ces coupures ? » | `lig` 0 → 1 ; mention « ADN recombiné » ; `apres` `fort` : « Le plasmide porte le gène : c'est un [[adn-recombine|ADN recombiné]]. » |

### Partie 6 : dans la bactérie

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `transfert` Q | ✓ un gène de plus, sur un plasmide ; son chromosome ne change pas · ✗ le chromosome humain entier qui porte ce gène · ✗ un gène qui prend la place d'un des siens | `cellule`, `m:'bact'`, le plasmide recombiné hors de la bactérie ; texte : « Mises au contact des plasmides, certaines bactéries en font entrer un. Qu'a-t-elle reçu ? » | le plasmide entre (`pl`, `ins`) ; `apres` : [[transformation]] |
| `selection` P | « toutes » · « seulement celles qui ont reçu le plasmide » · « aucune » (cultivées sur un milieu contenant un antibiotique) | `boites` : une grille de bactéries, aucune marque ; `pl:0`, `ab:0` ; texte : « Une partie seulement des bactéries a reçu un plasmide, et on ne voit pas lesquelles. Le plasmide porte aussi un gène de résistance à un antibiotique. Sur un milieu qui contient cet antibiotique, lesquelles poussent ? » | `pl:1` (celles qui portent le plasmide se marquent), puis `ab` 0 → 1 : les autres s'effacent [V] ; `apres` : « L'antibiotique ne rend personne résistant : il **trie**. » (mention « schéma : proportion non réelle ») |
| `rappel` V (pause, étape 17 sur 35) | ✓ deux bouts AATT complémentaires, qu'une ligase referme · ✗ deux bouts identiques, qui ne s'apparient pas (complémentaire pris pour identique) · ✗ des bouts droits, sans base libre (la coupure décalée oubliée) | texte de pause : « mi-parcours, le bon moment pour une pause » ; « Un gène et un plasmide coupés tous deux par EcoRI : quels bouts ? » ; la scène reste `boites`, **aucune séquence à l'écran** | `apres.html` : les deux bouts écrits, et le renvoi à `coupure` |
| `code-commun` Q | ✓ oui : le code est le même, la bactérie lit ce gène comme les siens · ✗ non : la bactérie a son propre code, elle lirait autre chose · ✗ oui, mais la protéine sortirait différente des nôtres | `cellule`, `m:'bact'`, plasmide recombiné à l'intérieur, ribosomes ; texte : « Le gène est humain, la bactérie est une bactérie. Va-t-elle fabriquer la protéine humaine ? » (renvoi en une ligne à `expression-genetique`, étape `lire-table`) | `prot` 0 → 1 : la chaîne sort des ribosomes ; `apres` : « Un gène ne se lit pas autrement ailleurs. » |
| `insuline` P | « on cultive des cellules humaines » · « on la fabrique chimiquement, molécule par molécule » · « on l'extrait du pancréas d'autres animaux » (avant le génie génétique, pour soigner un diabétique) | `cellule` inchangée, sans la chaîne ; tag « 1922 · 1978 » ; texte : Banting et Best, 1922 [V] ; « D'où venait l'insuline des malades ? » | révélation : « extract it from the pancreas of another creature », porcs ou bovins [V] ; puis 1978, Genentech, insuline humaine dans *E. coli*, concédée à Eli Lilly, commercialisée en 1982 [V] |
| `trois-insulines` Q | ✓ celle produite par la bactérie : le gène est le gène humain · ✗ l'insuline de bœuf, la plus proche (lecture inversée du tableau) · ✗ les trois se valent, l'insuline est l'insuline (données non exploitées) | `table`, mode `ins` : trois lignes, « insuline de bœuf : trois acides aminés de différence », « insuline de porc : un acide aminé de différence » [V], « produite par la bactérie : ? » ; texte : la consigne de `2.3.2` | la troisième ligne se remplit avec **le seul fait sourcé** : « le gène transféré est le gène humain ». Aucun chiffre de différence n'est écrit pour cette ligne : « 0 acide aminé de différence » n'est sourcé nulle part (§9) |
| `pas-humaine` Q | ✓ une protéine humaine de plus ; tout le reste d'elle est bactérien · ✗ elle devient en partie humaine (« la bactérie devient humaine ») · ✗ elle perd ses propres protéines, remplacées par la nôtre | retour à `cellule`, `m:'bact'`, `prot:1` (la scène de `code-commun`) ; texte : « La bactérie fabrique de l'insuline humaine. Qu'est-elle devenue ? » | `apres` : un gène sur des milliers ; renvoi au gabarit 6 |

### Partie 7 : retour à la galle

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `desarme` Q | ✓ retirer du plasmide Ti les gènes qui font la galle, et y mettre le gène utile · ✗ garder le plasmide entier et ajouter le gène utile (la galle reste) · ✗ se passer du plasmide : injecter le gène dans la plante | `cellule`, `m:'plante'`, `zp:1` : le plasmide Ti agrandi, segment ADN-T avec « gènes de la galle » ; texte : « On veut donner un gène utile à une plante, sans galle. Que faire du plasmide Ti ? » | `gal:1` (les gènes de la galle disparaissent), `ins:1` (le gène utile prend leur place) ; `apres` : [[desarme|plasmide désarmé]] [V, Chilton : « the genes responsible for causing disease could be removed »] ; 1983, premières plantes modifiées par un plasmide Ti désarmé [V] |
| `bt` Q | ✓ un gène de bactérie qui fait fabriquer une protéine toxique pour certains insectes · ✗ un gène qui rend la plante dure à mâcher · ✗ un insecticide pulvérisé, qui entre dans la plante (produit pris pour gène) | même scène ; tag « 1902 · Ishiwatari » ; texte : *Bacillus thuringiensis*, découverte chez le ver à soie en 1902 [V], redécouverte par Berliner en 1911 [V] ; « Qu'a-t-on transféré au maïs approuvé en 1996 ? » [V] | `apres` : les protéines Cry, cristaux formés à la sporulation [V] ; la connaissance du cadre, « protéines toxiques pour lutter contre les insectes nuisibles » |
| `cible` Q | ✓ elle n'agit que chez les insectes qui portent les récepteurs correspondants dans leur intestin · ✗ elle agit sur tout animal qui en mange (spécificité ignorée) · ✗ elle est détruite par la cuisson, et c'est tout | `table` (deux lignes : insecte sensible, animal sans récepteur) ; texte : « Pourquoi cette protéine ne touche-t-elle pas tous les animaux ? » | l'intestin alcalin de l'insecte libère la toxine, qui se fixe sur des récepteurs du tube digestif et le perce [V] ; « that lack the appropriate receptors in their gut cannot be affected » [V] |
| `manger` Q | ✓ non : nos cellules ne font pas entrer dans leur ADN les gènes de ce qu'on mange · ✗ oui : les gènes mangés entrent dans nos cellules (« manger un OGM nous modifie ») · ✗ oui, mais seulement dans les cellules de l'intestin | même scène ; texte : « Manger une plante Bt change-t-il nos gènes ? » (une phrase dit que la question de société existe et n'est pas celle-ci) | `apres` : toute nourriture contient des gènes, mangés depuis toujours ; la question biologique est tranchée, la question de société est ailleurs (§10 q. 5) |
| `graines` P | « toutes ses graines » · « aucune » · « on ne peut pas le savoir » (le gène transféré, dans les graines de la plante modifiée) | `levels`, mode `regen` : une cellule transformée → une plante → des graines dessinées « ? » ; texte : d'une cellule transformée, on obtient une plante entière dont toutes les cellules portent le gène | **traité prudemment** (bible G3 [À VÉRIFIER]) : la révélation ne tranche pas par un chiffre. Elle affiche le seul fait sourcé : « the seed produced will be transgenic » [V, *Agrobacterium tumefaciens*, à propos de la méthode du trempage floral], et dit que la part des graines dépend du nombre de copies et de la méiose, « hors de ce chapitre ». Les trois options reçoivent un `fb` factuel ; le pari **ne note rien** (A3, B1) |

### Partie 8 : le schéma (`2.3.3`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `schema` M | `ctl:'schema'`, `need` : les six repères placés ; chaque repère a son indice, qui ne donne pas la légende | `schema` : le dessin complet, six ronds numérotés, aucune légende ; texte : « Au bac, on demande ce schéma. Pour chaque repère, choisis sa légende. » | chaque légende s'écrit ; `apres` : l'ordre des six étapes, lu sur le dessin |
| `v-etapes` V | ✓ couper le gène et le plasmide avec la même enzyme, les relier par une ligase, faire entrer le plasmide, trier sur antibiotique · ✗ (même liste, tri avant l'entrée du plasmide) · ✗ (même liste, ligase avant la coupure) | le schéma légendé ; texte : « Remets les étapes dans l'ordre. » (sériation, une forme de Partie I) | `apres` : les quatre étapes numérotées ; renvoi au gabarit 5 |

### Partie 9 : au bac (B6). Voir §6. — Partie 10 : `fin`

Scène `end` : quatre lignes (le code est commun · la même enzyme des deux côtés · l'antibiotique trie ·
un gène de plus, pas un autre être vivant) ; les paris `galle`, `coupure`, `autre-enzyme`, `selection`,
`insuline` rappelés ; le renvoi piège par piège (B7) : deux enzymes différentes → gabarit 2 ; bouts
identiques → gabarit 1 ; l'antibiotique qui rend résistant → gabarit 4 ; « la bactérie devient humaine »
→ gabarit 6 ; circulaire traité comme linéaire → gabarit 3.

---

## 5. Conceptions erronées → étape et leurre (B5)

Les six premières lignes sont celles de la fiche bible G3 ; les autres sont ajoutées par ce plan ou
viennent de G2.

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « La bactérie devient humaine » | bible G3 | `pas-humaine` (✗ 2, ✗ 3), `transfert` (✗ 2) |
| « Les enzymes de restriction coupent n'importe où » | bible G3 | `site` (manipulation : il n'y a qu'un site), `bac-enzyme` (✗ 2) |
| Deux enzymes différentes : les bouts s'apparient quand même | bible G3 (pari de l'atelier) | `autre-enzyme` (pari), gabarit 2 |
| « Manger un OGM, c'est manger des gènes qui vont nous modifier » | bible G3 | `manger` (✗ 2, ✗ 3) |
| « *Agrobacterium* est une maladie, donc inutilisable » | bible G3 | `desarme` (✗ 3 : se passer du plasmide) |
| La plante transgénique et ses graines : réponse supposée connue | bible G3 [À VÉRIFIER] | `graines` (pari non noté, révélation prudente) |
| Un bout collant s'apparie avec un bout **identique** | ajoutée (lecture de G2, fiche `complementaire`) | `bouts-collants` (✗ 2), `rappel` (✗ 2) |
| La coupure est droite : pas de base libre | ajoutée | `coupure` (pari), `rappel` (✗ 3) |
| L'appariement des bases suffit à ressouder l'ADN (ligase oubliée) | ajoutée | `appariement` (✗ 2), `ligase` (✗ 2, ✗ 3) |
| Une molécule circulaire coupée une fois donnerait deux morceaux | ajoutée | `meme-enzyme` (✗ 2), gabarit 3 |
| « L'antibiotique rend les bactéries résistantes » / il crée la résistance | ajoutée | `selection` (pari : « toutes »), gabarit 4 |
| Le plasmide pris pour une seringue, ou pour une machine qui fabrique la protéine | ajoutée | `plasmide` (✗ 2, ✗ 3) |
| « Le gène étranger remplace un gène de la bactérie » | ajoutée | `transfert` (✗ 3) |
| Une protéine prise pour un gène (hormones livrées, insecticide pulvérisé) | ajoutée | `adn-t` (✗ 3), `bt` (✗ 3) |
| « Chaque espèce a son propre code génétique » | bible G2 (« le gène, c'est la protéine » ; universalité) | `code-commun` (✗ 2, ✗ 3) |
| Le brin complémentaire lu dans le mauvais sens | bible G2 (« le piège de copie numéro un ») | `v-savoir` (✗ 2), `palindrome` (✗ 2) |
| La toxine Bt crue toxique pour tout animal | ajoutée | `cible` (✗ 2) |
| La modification crue non héritée par les cellules filles | ajoutée | `modification` (✗ 3) |
| La cellule transformée crue « infectée » par la bactérie | ajoutée | `adn-t` (✗ 2) |

---

## 6. Au bac (B6)

**Aucun exercice de Partie II de génie génétique n'est transcrit** dans `docs/sujets/` ; la bible G3 note
« aucun exercice de génie génétique relevé dans l'échantillon » [NT]. La leçon **n'invente aucun sujet
réel** : l'exemple commenté et celui que l'élève complète sont **construits par l'auteur** et portent, à
l'écran, la mention « exercice construit, sur la forme des sujets » ; leurs barèmes portent « indicatif ».
Le seul item réel disponible est de Partie I, et il est posé tel quel.

**L'exemple commenté (construit) : « choisir l'enzyme ».** Document : la carte d'un fragment d'ADN portant
la partie codante d'un gène, avec les positions des sites EcoRI, BamHI et HindIII (calculées par `outils`),
et un plasmide dont les sites sont donnés. Forme des documents de G2 (séquences alignées, numérotation
depuis le premier élément montré).
- **`bac-doc`** Q · scène `bac` · texte : l'énoncé construit, « Premier geste ? ». Options : ✓ « Chercher,
  sur la carte, les enzymes dont le site est **hors** de la partie codante » / ✗ « Écrire l'ARNm du gène »
  (le réflexe de la leçon précédente, hors sujet ici) / ✗ « Choisir l'enzyme qui coupe le plus souvent »
  (couper plus = mieux). **Après** : les sites hors partie codante se surlignent.
- **`bac-enzyme`** D+Q · **D** : (1) « EcoRI coupe deux fois, de part et d'autre de la partie codante »
  (0,25, indicatif) ; (2) « BamHI coupe à l'intérieur de la partie codante : écartée » (0,25, indicatif).
  **Q** « Ligne 3 ? » ✓ « Le plasmide porte un site EcoRI : la même enzyme ouvre le plasmide, les bouts
  sont complémentaires » ✗ « Le plasmide porte un site BamHI : on ouvre le plasmide avec BamHI » (deux
  enzymes différentes) ✗ « On coupe le gène avec EcoRI et on recolle les bouts avec EcoRI » (coupure et
  collage confondus). **Après** : la ligne 3 puis la ligne 4, « ligase, ADN recombiné » (0,25 chacune,
  indicatif).

**Le second, que l'élève complète (construit) : « le lot qui pousse ».** Document : trois lots de bactéries
mises au contact de plasmides (lot 1 : plasmide recombiné ; lot 2 : plasmide non coupé ; lot 3 : aucun
plasmide), cultivés avec et sans antibiotique ; la protéine humaine est cherchée dans chaque lot. Scène
`table`, mode `lots`. L'élève choisit **trois** lignes de copie.
- **`bac-2`** Q · « La ligne du tri ? » ✓ « Sur milieu avec antibiotique, seuls les lots 1 et 2 poussent :
  elles portent le plasmide, donc le gène de résistance » ✗ « Les trois lots poussent : l'antibiotique rend
  les bactéries résistantes » ✗ « Aucun lot ne pousse : l'antibiotique tue les bactéries ».
- **`bac-2-prot`** Q · « La ligne de la protéine ? » ✓ « Seul le lot 1 fabrique la protéine humaine : son
  plasmide porte le gène » ✗ « Les lots 1 et 2 la fabriquent : ils ont tous deux un plasmide » ✗ « Le lot 1
  la fabrique parce qu'il est devenu humain ».
- **`bac-2-concl`** Q · « La conclusion ? » ✓ « La bactérie du lot 1 a reçu un gène étranger, l'exprime et
  le transmet : c'est une modification génétique » ✗ « Le plasmide a remplacé le chromosome bactérien » ✗
  « L'antibiotique a provoqué la fabrication de la protéine ».

**La Partie I, item réel, sous sa forme d'examen.**
- **`bac-p1-vf`** Q · SVT **2024, session de rattrapage**, Partie I, question III, proposition **d**
  (RS 32F ; corrigé RR 32F p. 1, « (d, Vrai) », barème (0,25 × 4) pt), cité mot pour mot : « Le plasmide est
  une molécule d'ADN circulaire indépendante du chromosome bactérien. » Consigne citée aussi
  (« **Recopiez,** … puis **écrivez** devant chaque lettre **« Vrai »** ou **« Faux »**. »). « Écris : »
  ✓ « (d, Vrai) » ✗ « (d, Faux) : le plasmide fait partie du chromosome bactérien » ✗ « (d, Faux) : le
  plasmide est une molécule d'ARN ». **Après** : « (d, Vrai) », 0,25 imprimé. Statut de la transcription :
  **vérifié, second lecteur** (`docs/sujets/svt/meiose-fecondation-brassages.md` l. 467-485).
- Les définitions de la Partie I (plasmide, enzyme de restriction, modification génétique, OGM) vivent dans
  les fiches de mots ; aucune n'est présentée comme « attendue » faute d'un corrigé transcrit qui la donne.

---

## 7. Les exercices générés (`components/pilote/exercices/genie-genetique.js`)

Format de `transmission.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le
gabarit rejette tout tirage où deux options ont la même valeur. Enzymes tirées : EcoRI et BamHI (sites
[V]) ; HindIII seulement une fois sa séquence vérifiée (§9). Barèmes : tous « indicatifs » (aucun corrigé de
Partie II transcrit).

**Poids** : l'épreuve donne 25 % à la restitution et 75 % au raisonnement (`svt-svt.yaml` l. 56-64). Les
gabarits suivent cette répartition : **niveau 1 (restitution : définir, vrai / faux, sériation, légender)
= 25 % des tirages** (gabarits 5 et 8) ; **niveaux 2 et 3 (raisonnement sur documents) = 75 %** (gabarits 1
à 4, 6, 7).

| # | id | Niveau | Part | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|---|
| 1 | `bouts-collants` | 2 | 15 % | `2.3.1` | une enzyme tirée (EcoRI, BamHI) ; un fragment tiré par le code avec 1 ou 2 sites ; questions : le bout collant, le nombre de morceaux, les bases libres | bouts identiques ; coupure droite ; site lu de 3′ vers 5′ |
| 2 | `choisir-enzyme` | 2-3 | 20 % | `2.3.1` | une carte tirée : partie codante, 2 ou 3 enzymes, sites placés par le code ; contrainte : **une seule** enzyme coupe hors de la partie codante **et** a un site sur le plasmide ; question : laquelle, et pourquoi | deux enzymes différentes ; l'enzyme qui coupe dans la partie codante ; « celle qui coupe le plus » |
| 3 | `plasmide-coupe` | 2 | 10 % | `2.3.1` | plasmide circulaire, 1 ou 2 sites de l'enzyme tirée ; question : nombre de morceaux, et lesquels portent le gène de résistance | circulaire traité comme linéaire ; un site compté pour deux coupures |
| 4 | `selection` | 2 | 15 % | `2.3.1`, `2.3.2` | trois ou quatre lots tirés (plasmide recombiné / plasmide vide / aucun plasmide / plasmide sans gène de résistance), avec et sans antibiotique ; question : quels lots poussent, lesquels fabriquent la protéine | l'antibiotique rend résistant ; l'antibiotique provoque la production ; « tous ceux qui poussent produisent » |
| 5 | `etapes-schema` | 1 | 15 % | `2.3.3` | les six repères du schéma, ou les quatre étapes à remettre en ordre (sériation, forme de la Partie I) ; une fois sur trois, légender le schéma d'*Agrobacterium* | tri avant l'entrée du plasmide ; ligase avant la coupure ; ADN-T pris pour la bactérie entière |
| 6 | `modification` | 2 | 10 % | `2.3.1` | un receveur tiré (bactérie, plante) et un gène tiré (insuline humaine, Bt) ; question : ce qui a changé chez le receveur, et ce qu'il transmet à ses cellules filles | la bactérie devient humaine ; le gène remplace un gène du receveur ; changement non héritable |
| 7 | `importance` | 2-3 | 5 % | `2.3.2` | un jeu de données tiré **parmi les deux applications du cadre seulement** (insuline : différences d'acides aminés des insulines animales ; Bt : mortalité d'un insecte avec et sans récepteurs) ; question : la conclusion que les données permettent | conclure sans les données ; généraliser la toxicité Bt ; « l'insuline est l'insuline » |
| 8 | `definitions` | 1 | 10 % | `2.3.1` | vrai / faux et définitions, sur la forme de la Partie I, portant sur : plasmide (formulation du corrigé 2024 R), enzyme de restriction, ligase, ADN recombiné, modification génétique | plasmide dans le chromosome ; plasmide d'ARN ; enzyme qui coupe n'importe où |

---

## 8. Trois étapes rédigées en exemple

### 8.1 `coupure` (prédire la coupure décalée)

```js
{ cle: "coupure", beat: 4, scene: "coupe", sujet: "la coupure d’une enzyme de restriction",
  set: { frag: "A", hl: 1, hl2: 1, cut: 0, lib: 0, near: 0, pieces: 0, gap: 0, lig: 0 },
  text: ["EcoRI coupe les deux brins à l’intérieur de son site.",
    { t: "Va-t-elle couper les deux brins au même endroit, ou en décalé ?", fort: true }],
  pari: { label: "Ton pari",
    reveal: [{ p: { cut: 1 }, d: 1600 }, { p: { lib: 1 }, d: 800 }],
    opts: [
      { t: "au même endroit : deux bouts droits",
        fb: "Regarde : la coupure du brin du haut n’est pas en face de celle du brin du bas. Chaque bout garde quatre bases sans partenaire." },
      { t: "en décalé : des bases restent sans partenaire",
        fb: "Oui : elle coupe après le G sur chaque brin, lus de 5′ vers 3′. Chaque bout garde quatre bases libres, AATT." },
      { t: "elle ne coupe qu’un seul des deux brins",
        fb: "Elle coupe bien les deux, mais pas en face : chaque bout garde quatre bases libres, AATT." }] } }
```
Avant : les deux cadres de `palindrome`, la flèche 5′ → 3′ sur chaque brin ; **rien** sur la position de la
coupure, aucune base en `k-a`, aucun mot « collant » à l'écran. Un seul changement : la coupure, puis les
bases libres. Les trois `fb` disent le même fait et diffèrent par l'erreur nommée (B2) ; pari de prédiction,
rien n'est noté (A3 : les trois options ont un `fb`). Les positions de coupure viennent de `outils`
(`SITES.EcoRI = { seq: "GAATTC", cut: 1 }`), jamais d'un dessin posé à l'œil.

### 8.2 `autre-enzyme` (pourquoi la même enzyme des deux côtés)

```js
{ cle: "autre-enzyme", beat: 5, scene: "coupe", sujet: "la même enzyme des deux côtés",
  set: { frag: "A", pieces: 2, cut: 1, lib: 1, near: 0, hl: 0, hl2: 0 },
  text: ["À gauche, le bout du gène coupé par EcoRI : AATT.",
    "À droite, un bout de plasmide coupé par BamHI : GATC.",
    { t: "Ces deux bouts peuvent-ils se joindre ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { near: 1 }, d: 1400 }],
    opts: [
      { t: "oui : les deux ont des bases libres",
        fb: "Des bases libres ne suffisent pas : il faut que chaque base trouve sa complémentaire. A en face de G, A en face de A : aucune paire ne tient." },
      { t: "non : les bases ne se correspondent pas",
        fb: "Oui : A en face de G, A en face de A : aucune paire ne tient. Le gène et le plasmide se coupent donc avec la même enzyme." },
      { t: "oui : une ligase les joindra de force",
        fb: "La ligase relie deux nucléotides voisins d’un même brin, une fois les bases appariées. Ici aucune paire ne tient : A en face de G, A en face de A." }] } }
```
Avant : deux morceaux écartés, leurs bases libres écrites et en `k-a`, **aucun barreau** entre eux ; la
règle « même enzyme » n'est écrite nulle part avant la réponse. La révélation rapproche les deux bouts et
marque chaque paire impossible (`apparie()` calcule la liste : aucune paire valide). L'étape suivante
(`meme-enzyme`) en tire la conséquence sur le plasmide : une idée par étape (B4).

### 8.3 `selection` (l'antibiotique trie)

```js
{ cle: "selection", beat: 6, scene: "boites", sujet: "le tri sur antibiotique",
  set: { dice: 1, pl: 0, ab: 0 },
  text: ["Mises au contact des plasmides, une partie seulement des bactéries en a fait entrer un.",
    "Rien ne les distingue à l’œil. Le plasmide porte aussi un gène de résistance à un antibiotique.",
    { t: "Sur un milieu qui contient cet antibiotique, lesquelles poussent ?", fort: true }],
  pari: { label: "Ton pari",
    reveal: [{ p: { pl: 1 }, d: 900 }, { p: { ab: 1 }, d: 1600 }],
    opts: [
      { t: "toutes : l’antibiotique les rend résistantes",
        fb: "Un antibiotique ne rend personne résistant. Seules celles qui ont reçu le plasmide, donc le gène de résistance, poussent ; les autres s’arrêtent." },
      { t: "seulement celles qui ont reçu le plasmide",
        fb: "Oui : le gène de résistance voyage avec le gène utile. L’antibiotique ne crée rien : il trie." },
      { t: "aucune : l’antibiotique tue les bactéries",
        fb: "Il tue celles qui n’ont pas le gène de résistance. Celles qui ont reçu le plasmide poussent : l’antibiotique trie." }] } }
```
Avant : la grille de bactéries, **aucune** marquée, aucun mot sur le tri ; la mention « schéma : proportion
non réelle » est à l'écran dès le départ (B9 : aucune fréquence de transformation n'est sourcée). Les trois
options ont 38 à 44 caractères (A5). Le pari revient en `rappel` et dans le gabarit 4 (point 4 du §4 de
`07`).

---

## 9. Histoire, sources, à vérifier

**Histoire (3 places, chacune un pari ou une révélation de pari — B8).**
1. **Chilton, 1977** (`galle`). [V] « In 1977, Chilton was the first to demonstrate the presence of a
   fragment of Agrobacterium Ti plasmid DNA in the nuclear DNA of crown gall tissue »
   ([Mary-Dell Chilton](https://en.wikipedia.org/wiki/Mary-Dell_Chilton), lu le 2026-12-12) ; « plant cells
   of secondary tumours were found to lack any bacterial cells within » ([Ti plasmid](https://en.wikipedia.org/wiki/Ti_plasmid)) ;
   « crown gall disease (the formation of tumours) in over 140 species of eudicots », « The Ti plasmid
   integrates a segment of its DNA, known as T-DNA, into the chromosomal DNA of its host plant cells », « to
   transfer the T-DNA into the nucleus », « the T-DNA encodes genes for the production of auxin or
   indole-3-acetic acid », « Genes for the production of cytokinins are also expressed »
   ([Agrobacterium tumefaciens](https://en.wikipedia.org/wiki/Agrobacterium_tumefaciens)).
   1983, plantes modifiées avec un plasmide Ti désarmé : « produced the first genetically modified plants
   using Agrobacterium carrying the disarmed Ti plasmid » [V, Chilton].
2. **Les enzymes de restriction, Nobel 1978** (`defense`). [V] « These enzymes are found in bacteria and
   archaea and provide a defense mechanism against invading viruses » ; « host DNA is protected by a
   modification enzyme (a methyltransferase) » ; « the 1978 Nobel Prize for Physiology or Medicine was
   awarded to Werner Arber, Daniel Nathans, and Hamilton O. Smith »
   ([Restriction enzyme](https://en.wikipedia.org/wiki/Restriction_enzyme)). EcoRI : « The nucleic acid
   recognition sequence where the enzyme cuts is G↓AATTC », « EcoRI creates sticky ends with 5' end
   overhangs of AATT », « isolated from Escherichia coli » ([EcoRI](https://en.wikipedia.org/wiki/EcoRI)).
   BamHI : site « 5'-GGATCC-3' », coupe « just after the 5'-guanine on each strand », « sticky ends which
   are 4 bp long » ([BamHI](https://en.wikipedia.org/wiki/BamHI)) ; le bout GATC est **calculé**, la page ne
   l'écrit pas. Ligase : « and then glued together with the assistance of an enzyme known as a DNA ligase »
   [V, Restriction enzyme].
3. **L'insuline : 1922, puis 1978** (`insuline`). [V] « Insulin was first used as a medication in Canada by
   Charles Best and Frederick Banting in 1922 » ; « Initially, the only way to obtain insulin for clinical
   use was to extract it from the pancreas of another creature » ; « Insulin can be made from the pancreas
   of pigs or cows » ; « three amino acid difference in bovine insulin, one amino acid difference in
   porcine » ; « 1978 Genentech produces biosynthetic human insulin in Escherichia coli bacteria using
   recombinant DNA techniques » ; « Eli Lilly marketed Humulin in 1982 »
   ([Insulin (medication)](https://en.wikipedia.org/wiki/Insulin_(medication))) ; « they produced the
   hormone somatostatin in 1977 », Humulin « licensed to and manufactured by Lilly »
   ([Genentech](https://en.wikipedia.org/wiki/Genentech)).

**Autres faits affichés, et leur source.** Plasmide : « A plasmid is a circular DNA molecule, separate from
the genome, that can replicate inside of bacteria », « Plasmids often carry useful genes, such as those
involved in antibiotic resistance », « the antibiotics act as a filter to select only the bacteria
containing the plasmid DNA », « only cells containing the plasmid may survive »
([Plasmid](https://en.wikipedia.org/wiki/Plasmid)) — et la formulation d'examen, [OFF-sujet] SVT 2024 R.
Bt : « In 1902, B. thuringiensis was first discovered in silkworms by Japanese sericultural engineer
Ishiwatari Shigetane » ; « In 1911, German microbiologist Ernst Berliner rediscovered it » ; « crystals of
two types of proteinaceous insecticidal delta endotoxins » ; « their alkaline digestive tracts denature the
insoluble crystals » ; « cry proteins bind to specific receptors on the membranes of mid-gut » ; « The Cry
toxin is then inserted into the insect gut cell membrane, paralyzing the digestive tract and forming a
pore. » ; « that lack the appropriate receptors in their gut cannot be affected by the cry protein » ;
« In 1996, genetically modified maize producing Bt Cry protein was approved »
([Bacillus thuringiensis](https://en.wikipedia.org/wiki/Bacillus_thuringiensis)). Régénération d'une plante
depuis une cellule : « a single cell from a mature plant can be harvested and then under the right
conditions form a new plant », « through a process known as tissue culture »
([Genetically modified plant](https://en.wikipedia.org/wiki/Genetically_modified_plant)). Graines : « the
seed produced will be transgenic » [V, Agrobacterium tumefaciens]. ADN recombiné et insuline : « Recombinant
insulin (insulin aspart) is synthesized by inserting the human insulin gene into E. coli or yeast », « rDNA
technology uses palindromic sequences and leads to the production of sticky and blunt ends », premières
publications de 1972-1973 (Stanford, UCSF), Berg, Nobel de chimie 1980
([Recombinant DNA](https://en.wikipedia.org/wiki/Recombinant_DNA)).

**Le statut des sujets transcrits (correction d'une consigne de commande).** La commande de ce plan
annonçait que les transcriptions de `docs/sujets/svt/` « ne sont pas vérifiées ». **Relu le 2026-12-12 : ce
n'est pas ce que portent les fichiers.** Chaque bloc de `expression-information-genetique.md` et de
`meiose-fecondation-brassages.md` porte `Statut: vérifié — second lecteur, 2026-11-24`, avec le protocole
(re-téléchargement indépendant, rendu des pages, diff ligne à ligne). L'item de Partie I cité au §6 est donc
cité comme **vérifié**, pas comme « à vérifier ». Ce qui manque n'est pas la vérification : c'est le sujet
lui-même — **aucun exercice de génie génétique n'est transcrit**, ni en Partie II, ni en Partie I hors du
vrai / faux sur le plasmide. Ce plan n'en invente aucun (§10 q. 3).

**Non sourcé, à vérifier avant mise en ligne (rien de ceci ne s'affiche à l'élève tant que ce n'est pas
vérifié).**
- **Les termes français des manuels marocains** : « enzyme de restriction », « extrémités cohésives » ou
  « bouts collants », « ADN-T », « plasmide désarmé », « ADN recombiné », « transformation ». Le cadre ne
  cite aucun de ces mots (§10 q. 1) : la leçon emploie les plus simples et met le synonyme en fiche. À
  trancher sur un manuel marocain ou un sujet 2016-2018 **non transcrit**.
- **La notation du site avec la flèche** (`G↓AATTC`) telle qu'un corrigé marocain l'écrirait.
- **HindIII** (`A↓AGCTT`) : non relu sur une source ; non tirée dans les gabarits avant vérification.
- **« L'insuline produite par la bactérie est identique à l'insuline humaine »** : relu sur deux pages, la
  formulation n'y est **pas** ; la page écrit même que « the clinical preparations prepared from such
  insulins differ from endogenous human insulin in several important respects » (préparations, pas molécule).
  La leçon affiche donc seulement : le gène transféré est le gène humain, et le code est le même. Le
  tableau de `trois-insulines` laisse la troisième ligne à « le gène est le gène humain », **pas** à
  « 0 acide aminé de différence ».
- **La transmission du transgène aux graines** (bible G3 [À VÉRIFIER]) : seule la phrase « the seed produced
  will be transgenic » est sourcée, et dans un contexte précis (trempage floral). Aucune proportion n'est
  affichée ; le pari `graines` ne tranche pas.
- **Qu'*Agrobacterium* soit le seul exemple attendu**, et la place exacte de la « notion de modification
  génétique » dans un corrigé : aucun exercice de Partie II transcrit (bible G3 [NT]). Transcrire un sujet
  2016-2018 lèverait cela et fixerait aussi la forme des documents.
- **La fréquence de transformation** (quelle part des bactéries fait entrer un plasmide) : non sourcée ;
  d'où la mention « schéma : proportion non réelle » de `boites`.
- **Que `mitose-adn` enseigne le bactériophage** (`defense` s'y appuierait) et ses clés d'étapes, pour les
  renvois du §1.2.
- Les figures d'`expression-genetique` réutilisées (fiches `complementaire`, `sens`) : à relire pour que les
  deux leçons ne disent pas la même chose deux fois.

---

## 10. Questions au propriétaire, et le choix retenu par défaut

Le propriétaire a délégué ces décisions ; chaque choix par défaut est **retenu** et motivé. Une relecture
peut les renverser avant écriture.

1. **Jusqu'où nommer les outils, alors que le cadre ne cite ni enzyme de restriction, ni ligase, ni
   plasmide ?** (bible G3, « À trancher »).
   **Retenu : on les enseigne, sans nomenclature fine.** Le cadre demande « Les techniques et les étapes de
   transfert d'un gène à une bactérie » et un « schéma résumant les techniques et les étapes » : une
   technique sans ses outils n'est pas une technique, et le transfert à une bactérie ne s'explique pas sans
   vecteur ni coupure. Le mot **plasmide** est d'ailleurs exigé par l'examen lui-même (2024 R, Partie I,
   III d, « Vrai »). Sont enseignés : plasmide, enzyme de restriction, site, bouts collants, ligase, ADN
   recombiné, transformation, gène de résistance. Sont **enrichissement marqué** : les noms d'enzymes
   (EcoRI, BamHI servent d'exemples, jamais à apprendre par cœur), le mot « palindromique », les bornes et
   les gènes *vir* du plasmide Ti. Les termes français exacts restent **à vérifier** (§9).
2. **La scène `coupe`** : c'est la copie la plus modifiée (deux brins de lettres de `trans`, zones
   cliquables d'`atelier`, plus la coupure décalée et les morceaux). **Retenu : copie adaptée, pas de type
   nouveau** — le dessin, les paramètres interpolés et le contrôle restent ceux des scènes existantes. Si la
   relecture juge que la coupure décalée en fait une scène d'un type nouveau, c'est une décision du
   propriétaire et le plan s'arrête là.
3. **Aucun sujet réel de Partie II.** **Retenu : deux exercices construits, dits tels à l'écran, barèmes
   « indicatifs »**, plus l'item réel de Partie I. On n'invente aucune référence de sujet. À remplacer dès
   qu'un sujet de génie génétique est transcrit (2016-2018 à chercher).
4. **Le gène humain transféré tel quel.** Un gène humain contient des parties non traduites que la bactérie
   ne retire pas ; les procédés réels (ADNc, synthèse) sont hors cadre. **Retenu : la leçon dit « la partie
   codante du gène » et ne dit jamais « le gène entier »** — le mot existe déjà dans
   `expression-genetique` (fiche `partie-codante`). Une ligne de la fiche `insuline` signale, en
   enrichissement, qu'on part d'une copie de la partie codante.
5. **Les OGM comme question de société.** **Retenu : une seule étape (`manger`), qui tranche la question
   biologique et dit explicitement que la question de société existe et n'est pas celle-là.** Aucune
   position, aucun militantisme, aucun gabarit : le cadre ne demande pas d'opinion sur ce domaine (contrairement
   au diagnostic prénatal, `3.3.3`).
6. **Les applications.** Le cadre n'en cite que deux (insuline humaine, protéines toxiques contre les
   insectes nuisibles). **Retenu : seules ces deux-là, dans la leçon et dans le gabarit 7** ; les vaccins
   (lien I5) et la thérapie génique restent hors leçon.
7. **La galle en énigme, et non l'insuline.** **Retenu : la galle** (§2). L'ordre du cadre va du transfert
   naturel aux techniques, et la galle donne un vrai pari : des cellules qui se divisent sans bactérie.
8. **Le pari `graines`.** **Retenu : un pari de prédiction non noté, dont la révélation n'affiche que le
   fait sourcé** et dit que la part des graines dépend de choses hors chapitre. C'est le traitement prudent
   d'un [À VÉRIFIER] de la fiche : mieux qu'une étape supprimée (la question vient d'elle-même) et qu'une
   affirmation non sûre.
9. **Les formulations « indicatives ».** Aucune ligne de copie ne se présente comme celle d'un corrigé :
   aucun corrigé de Partie II n'est transcrit. Toutes portent « formulation indicative ». Seul le
   « (d, Vrai) » de 2024 R est donné comme réponse officielle, avec son barème imprimé.
10. **Nombre d'étapes.** 35, contre 41 pour `genetique-humaine` : le chapitre pèse 11 h en classe mais n'a
    que trois capacités et aucun exercice d'examen relevé. **Retenu : 35**, dont 8 pour la figure-clé ; si la
    relecture trouve la partie 7 trop chargée, `cible` et `manger` peuvent fusionner en une étape (la
    spécificité et la question « manger un OGM » sont deux idées : B4 s'y oppose, d'où le choix de les
    garder séparées).
