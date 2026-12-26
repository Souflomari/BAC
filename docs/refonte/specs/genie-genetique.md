# Spec v3 : le génie génétique, principes et techniques (`svt/genie-genetique`)

> **Plan d'auteur, format allégé** (36 étapes, 8 gabarits) pour la leçon pilote `/pilote/genie-genetique`,
> **filière SVT seulement**. Suite de `/pilote/expression-genetique` (en ligne) ; `mitose-adn` est écrite en
> même temps par une autre séance (structure de l'ADN, réplication, mitose) : ces notions sont supposées
> acquises, avec renvoi. Le chapitre est en classe en novembre-décembre (`10-premier-semestre.md` §2.5,
> ligne 5 ; 11 h sur les 34 h de l'unité 2, P-SVT p. 34). Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md). Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md). Fiche :
> bible G3 (`docs/bible/04-svt.md` l. 549-622 ; prérequis G1, G2). L'auteur suit ce plan ; il rédige les
> textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Toute séquence, tout site de coupure, tout
> bout collant, toute paire de bases, tout compte de fragments est **calculé** par `genie-genetique-outils.js`,
> y compris dans les `fb` (aucune lettre de séquence tapée dans un texte).
> Écrit le 2026-12-12, révisé le même jour d'après deux critiques (§11). Décisions prises par délégation du
> propriétaire : §10.

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadre 2025, `svt-svt.yaml` l. 197-205)

| Id | Page | Libellé | Où |
|---|---|---|---|
| `svt-svt 2.3.1` | 11 | Dégager les techniques et les étapes de transfert d'un gène en déduisant la notion de modification génétique à partir de l'étude d'un exemple précis ; | parties 1 à 7, 9 |
| `svt-svt 2.3.2` | 11 | Déduire l'importance du génie génétique à partir de l'exploitation de données ; | `trois-insulines`, `cible`, gabarit 7 |
| `svt-svt 2.3.3` | 11 | Réaliser un schéma résumant les techniques et les étapes du génie génétique. | partie 8 (`v-etapes` ; `schema`, manipulation), gabarit 5 |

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
  réenseigné** : `v-savoir` teste la complémentarité, `code-commun` s'appuie sur le code commun (renvoi dans
  l'indice, jamais avant la réponse).
- De `mitose-adn` (en cours d'écriture, à relier quand ses clés seront connues) : l'ADN double brin, la
  réplication, la mitose qui donne à chaque cellule fille une copie de l'ADN. `modification` et
  `plante-entiere` raisonnent dessus ; `defense` suppose connu le bactériophage (Hershey-Chase, si
  `mitose-adn` le traite : **à vérifier**, sinon le texte de `defense` dit « un virus de bactérie » sans plus).
- De `role-enzymes` (`content/svt/role-enzymes/lesson.md`, bible G3 prérequis) : une enzyme agit sur une
  molécule précise ; la digestion découpe les grosses molécules des aliments (`manger`).

### 1.3 Hors périmètre (enrichissement, jamais présenté comme « au bac »)

Obtenir la partie codante d'un gène eucaryote (ADNc, transcriptase inverse, synthèse chimique : §10 q. 4) ;
PCR, séquençage, CRISPR, thérapie génique, clonage d'animaux, vaccins produits par génie génétique (lien
I5) ; la carte du plasmide Ti (bornes, gènes *vir*, opines) ; le mécanisme de la toxine Cry (intestin
alcalin, pore) ; la régénération d'une plante en culture de tissus et la transmission du gène aux graines ;
le débat de société sur les OGM et la consommation des OGM (§10 q. 5) ; les résistances des insectes aux
plantes Bt [V] (une ligne possible dans la fiche `bt`, rien de plus). Tout ceci vit dans les fiches,
marqué « pour aller plus loin » ; deux étapes y touchent (`plante-entiere` par sa prémisse, `manger`), et
portent la marque à l'écran.

### 1.4 Filière et poids

| | SVT |
|---|---|
| Capacités | `2.3.1` à `2.3.3`, filière SVT seulement |
| Filière PC | absent : `svt-pc.yaml` l. 5 et 346 (« Absents du document : … génie génétique ») |
| Filière SM-A | absent : `svt-sma.yaml` n'a que deux domaines (l. 89-169 : « Transmission de l'information génétique par la reproduction sexuée – La génétique humaine » ; « La variation génétique et la génétique des populations »), et l. 177 liste « ADN, expression des gènes » parmi les absents |
| Filière SM-B | pas d'épreuve de SVT : `examen.yaml` l. 39-44 (maths, PC, sciences de l'ingénieur, philosophie, anglais) |
| Poids | recouvrement du domaine 2 : 18 % (`poids_page` 10). Examen (`svt-svt.yaml` l. 95, p. 22) : les domaines 2-3-4 pèsent **45 % à 50 % de la note, Partie I comprise** ; en Partie II, 45 % si aucun de ces domaines n'est en Partie I, 25 % sinon. La Partie I entière (5 pts, p. 23) peut porter sur le domaine 2 |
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

**Le problème (partie 3, `insuline`).** Une fois la modification génétique posée, un besoin réel donne au
couper-coller son but : avant le génie génétique, l'insuline des malades venait du pancréas d'animaux [V].
Le pari `insuline` ouvre la partie 3 ; le projet « faire fabriquer l'insuline humaine par une bactérie »
porte toute la figure-clé, et sa réussite (1978) est la révélation de `code-commun`.

**Le retour (partie 7, `desarme`).** La bactérie de la galle devient l'outil : on retire du plasmide Ti les
gènes de la galle, on y loge un gène utile (Bt). Question 1 résolue en partie 2, question 2 en parties 3 à 6,
question 3 en parties 6 et 7.

Fil rouge : « **un gène ne se lit pas autrement ailleurs** » (annoncé d'une ligne dans l'`apres` d'`adn-t`,
nommé à `code-commun`), puis « **couper et coller avec la même enzyme** », puis « **l'antibiotique trie, il
ne crée rien** ».

**Pourquoi la galle et pas l'insuline en énigme** (§10 q. 7) : le cadre met le transfert naturel en
premier et en déduit la notion de modification génétique ; la nature a fait le premier transfert, l'homme
copie ses outils. L'insuline devient le problème de la partie 3 (ci-dessus).

---

## 3. La chaîne des idées

1. Rappel : deux brins complémentaires, de sens opposés → 2. une galle : des cellules sans bactérie qui se
divisent sans arrêt → 3. un segment d'ADN de la bactérie (l'ADN-T, porté par le plasmide Ti) entre dans
le noyau et s'intègre à l'ADN de la plante ; ses gènes font fabriquer des hormones de croissance → 4. la
cellule a un gène étranger et l'exprime : **modification génétique** ; ses cellules filles le portent →
5. le problème : l'insuline des malades venait d'animaux ; la faire fabriquer par une bactérie → 6. il faut
un **vecteur**, le plasmide, que la bactérie copie → 7. il faut des ciseaux : les **enzymes de
restriction**, défense naturelle des bactéries contre les virus → 8. une enzyme reconnaît **une** séquence,
la même sur les deux brins lus de 5′ vers 3′ → 9. elle coupe en décalé : deux **bouts collants**, qui
portent la même séquence **et** s'apparient → 10. une coupure dans la partie codante la détruirait : on
choisit l'enzyme dont les sites l'encadrent → 11. deux enzymes différentes : bouts non complémentaires ;
donc **la même enzyme** pour le gène et le plasmide ; un plasmide coupé une fois s'ouvre en un seul
morceau → 12. l'appariement ne suffit pas : la **ligase** relie les nucléotides voisins → ADN recombiné
→ 13. la bactérie fait entrer le plasmide (transformation) ; une partie seulement → 14. le gène de
résistance du plasmide permet de **trier** sur antibiotique → 15. la bactérie lit le gène humain avec le
même code : la même suite d'acides aminés (1978) ; elle ne devient pas humaine → 16. importance, avec des
données : les insulines animales diffèrent de l'humaine, celle de la bactérie suit le gène humain →
17. retour à la galle : le plasmide Ti **désarmé** porte un gène utile → 18. la plante issue d'une cellule
transformée porte le gène dans toutes ses cellules (mitoses) → 19. le gène Bt fait fabriquer une protéine
toxique ; un tableau montre qu'elle n'agit que sur les animaux qui ont son récepteur → 20. (pour aller plus
loin) manger une plante Bt : la digestion découpe l'ADN → 21. le schéma des étapes → 22. le bac.

**Figure-clé : « le couper-coller »** (étapes 8 à 16, 9 étapes ; scène `coupe`, une étape sur `cellule` ;
un changement par étape) : `site` (le site s'encadre sur le brin du haut ; manipulation) · `palindrome` (le
site s'encadre sur le brin du bas, flèche 5′ → 3′) · `coupure` (les deux brins se coupent en décalé ;
**pari 1**) · `bouts-collants` (les deux bouts se rapprochent, leurs bases libres s'apparient) ·
`sortir-gene` (le gène, ses deux sites EcoRI et un site BamHI dans la partie codante : EcoRI le sort
entier) · `autre-enzyme` (un bout de plasmide coupé par BamHI arrive en face ; **pari 2**) · `meme-enzyme`
(sur `cellule` : l'anneau du plasmide s'ouvre une fois) · `appariement` (le gène s'insère, deux coupures
restent sur les brins) · `ligase` (les deux coupures se ferment ; « ADN recombiné »). Le passage par
`cellule` pour `meme-enzyme` est voulu (§11, non suivi) : un anneau ne se montre pas sur deux brins de
lettres.

**Séquences de la figure** (`outils`, calculées, aucune lettre tapée ailleurs) :
- `FRAG_A` : 16 bases, **un seul** site EcoRI (5′-GAATTC-3′) aux positions 6 à 11, aucun site BamHI ; brin du
  bas calculé par complémentarité ;
- `GENE` : un fragment portant la « partie codante » (dessinée en trait `k-a`, ses bases intérieures non
  dessinées, mention « … ») entre deux sites EcoRI ; **un site BamHI dans la partie codante** (écrit en
  lettres au milieu du trait, pour `sortir-gene`, `bac-doc`) ; aucun site EcoRI dans la partie codante ;
- `PLASMIDE` : une séquence circulaire avec **un** site EcoRI, **un** site BamHI, un segment « gène de
  résistance à un antibiotique » ; aucun site dans ce segment ;
- `bouts(enz)` : le bout collant = `site.slice(cut, site.length - cut)` (EcoRI : AATT ; BamHI : GATC) ;
  `apparie(a, b)` : pour deux bouts mis tête-bêche, la liste des paires, position par position, avec
  `ok: true | false` ; `decrit(paires)` : la phrase « T en face de G, A en face de C » des paires fausses.
  Contrôle à l'écriture : `apparie(bouts("EcoRI"), bouts("BamHI"))` rend `[false, true, true, false]` (les
  deux bases du milieu s'apparient, celles des bords non) ; `apparie(bouts("EcoRI"), bouts("EcoRI"))`
  rend quatre `true` ;
- `bas(frag)` : le brin du bas, lu de 5′ vers 3′ ; `decale(brin, i)` : six bases lues avec un décalage d'une
  position par rapport au site (leurre de `palindrome`) ;
- `SITES.EcoRI = { seq: "GAATTC", cut: 1 }` : les deux bases qui encadrent la coupure (`seq[cut - 1]`,
  `seq[cut]`) sont lues là, jamais tapées dans un texte (`coupure`).

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Un transfert naturel | Naturel | 2 |
| 3 | Un problème, des outils | Outils | 3 |
| 4 | Couper | Couper | 5 |
| 5 | Coller | Coller | 4 |
| 6 | Dans la bactérie | Bactérie | 6 (dont `rappel`) |
| 7 | Retour à la galle | Retour | 5 |
| 8 | Le schéma | Schéma | 2 |
| 9 | Au bac | Bac | 6 |
| 10 | Bilan | Bilan | 1 |

Les titres ne donnent aucune réponse (« Couper », pas « Les extrémités cohésives » ; « Un transfert
naturel », pas « Le T-DNA s'intègre au noyau »).

**36 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite des actions, étape par étape :
1 V `v-savoir` · 2 P `galle` · 3 Q `adn-t` · 4 Q `modification` · 5 P `insuline` · 6 Q `plasmide` ·
7 P `defense` · 8 M `site` · 9 Q `palindrome` · 10 P `coupure` · 11 Q `bouts-collants` ·
12 Q `sortir-gene` · 13 P `autre-enzyme` · 14 Q `meme-enzyme` · 15 Q `appariement` · 16 Q `ligase` ·
17 Q `transfert` · 18 P `selection` · **19 V `rappel`** · 20 Q `code-commun` · 21 Q `trois-insulines` ·
22 Q `pas-humaine` · 23 Q `desarme` · 24 Q `plante-entiere` · 25 Q `bt` · 26 Q `cible` · 27 Q `manger` ·
28 V `v-etapes` · 29 M `schema` · 30 Q `bac-doc` · 31 D+Q `bac-enzyme` · 32 Q `bac-2` · 33 Q `bac-2-prot` ·
34 Q `bac-2-concl` · 35 Q `bac-p1-vf` · 36 – `fin`.

A7 : aucune suite de plus d'une étape sans question, pari ni « Vérifie ». A6 : aucune option « je ne sais
pas » ni « on ne peut pas le savoir ». **A8 : `rappel` est l'étape 19 sur 36 (53 %)**, au milieu de la
partie 6. 6 paris de prédiction (`galle`, `insuline`, `defense`, `coupure`, `autre-enzyme`, `selection`),
3 « Vérifie » (`v-savoir`, `rappel`, `v-etapes`), 24 questions à bonne réponse (dont `bac-enzyme`, D+Q),
2 manipulations (`site`, `schema`), 1 étape sans action (`fin`). **35 étapes à action** sur 36.

### 3.2 Les scènes : uniquement des copies adaptées de scènes existantes

| Scène | Copiée de (fichier, fonction) | Ce qui change | Étapes |
|---|---|---|---|
| `apercu` | `expression-genetique-scenes-a.js`, `scene('apercu')` | quatre panneaux : « ADN : deux brins complémentaires », « gène : un segment d'ADN », « code : le même chez les êtres vivants », « enzyme : une action précise » | 1 |
| `levels` | `expression-genetique-scenes-c.js`, `scene('levels')` (trois colonnes et une ligne de flux) | mode `galle` : plante à galle au collet · cellules qui se divisent · « une cellule de la galle », noyau dessiné sans emphase (le segment `k-a` caché jusqu'au `reveal`) ; aucun tag avant la réponse ; mode `regen` : une cellule transformée (segment `k-a`) · une plante, ses cellules **non marquées** jusqu'au `reveal` ; aucune graine dessinée | 2, 24 |
| `cellule` | `expression-genetique-scenes-a.js`, `scene('cell')` (cytoplasme, noyau, ADN, ribosomes, un objet qui suit un chemin `msg`) | `m:'plante'` : paroi, noyau, une bactérie collée à la paroi avec son chromosome et un plasmide Ti (segment ADN-T en `k-a`) ; `m:'bact'` : pas de noyau, chromosome bactérien en boucle, plasmide(s) ; paramètres ajoutés `pl`, `ins` (arc `k-a` dans le plasmide), `int` (le segment rejoint l'ADN du noyau, le chemin de `msg` inversé), `div` (une division, deux cellules filles portant le segment), `vir`, `cutv` (ADN d'un virus, puis coupé en morceaux : **les deux dans le `reveal` de `defense`**), `zp`, `open` (le plasmide agrandi, puis ouvert en un point), `gal` (gènes de la galle grisés), `prot` (la chaîne d'insuline sort des ribosomes) | 3-7, 14, 17, 20, 22, 23, 25 |
| `coupe` | `expression-genetique-scenes-b.js`, `scene('trans')` (deux brins de lettres, barreaux d'appariement, 5′ / 3′, ouverture des brins) ; les zones cliquables copiées de `scene('atelier')` (même fichier) | `frag` (`'A'` ou `'G'`, séquence d'`outils`) ; `hl`, `hl2` (cadre du site sur chaque brin, flèche 5′ → 3′) ; `cut` 0 → 1 (chaque brin se sépare à sa coupure, les barreaux entre les deux coupures disparaissent, les deux morceaux s'écartent) ; `lib` (bases libres en `k-a`) ; `pieces` (jusqu'à trois morceaux : bout de plasmide, gène, bout de plasmide) ; `near` (rapprochement) ; `bad` (les paires fausses marquées, d'après `apparie`) ; `gap` (deux coupures restantes, marquées) ; `lig` (elles se ferment) ; `ctl:'site'` | 8-13, 15, 16 |
| `boites` | `radioactivite-scenes-b.js`, `scene('des')` (une grille de 100, ceux qui « sortent ») | les dés deviennent des bactéries (bâtonnets) ; `pl` (celles qui portent le plasmide, sous-ensemble tiré d'une graine fixe dans `outils`, marqué « schéma : proportion non réelle ») ; `ab` 0 → 1 (antibiotique : les autres s'effacent, `leaveDie` adapté) ; le graphe et le duel de la copie sont retirés | 18, 19 (`rappel` reste sur cette scène, sans séquence à l'écran) |
| `table` | `meiose-scenes-b.js`, `scene('table')` (lignes révélées une à une, troisième colonne) | `ins` : trois insulines et leurs différences ; `cry` : une ligne par espèce, colonnes « récepteur dans l'intestin » et « effet » ; `lots` : le document de l'exemple 2 du bac | 21, 26, 27, 32, 33, 34 |
| `schema` | `expression-genetique-scenes-c.js`, `scene('schema')` et `REPERES`, contrôle `ctl:'schema'` | le dessin : ADN humain coupé, plasmide ouvert, plasmide recombiné, bactérie, boîte à antibiotique, insuline ; six repères ; `dessin` 0 → 1 (à 0 : titre seul, aucun dessin ni numéro, pour `v-etapes`) | 28, 29 |
| `bac` | `expression-genetique-scenes-c.js`, `scene('bac')` (un document à lignes de séquence, bande de surlignage) | une carte du fragment (positions des sites calculées), un tableau d'enzymes ; `doc:0` pour `bac-p1-vf` (texte seul) | 30, 31, 35 |
| `end` | `expression-genetique-scenes-c.js`, `scene('end')` | quatre lignes | 36 |

Aucun type de scène nouveau. **La copie la plus adaptée est `coupe`** (la coupure en décalé n'existe dans
aucune scène) : c'est la question 2 du §10. Les contrôles `ctl:'site'` et `ctl:'schema'` vivent dans le
moteur de la leçon, comme `atelier` et `schema` dans `expression-genetique-moteur.js` ; `noyau.js` ne change
pas. **À vérifier sur capture** avant d'écrire les étapes : `coupe` à 390 px (16 bases, deux brins, trois
morceaux en partie 5 ; `frag:'G'` avec ses deux sites EcoRI et le site BamHI au milieu de la partie codante :
si c'est illisible, le gène est montré par ses deux bouts et son site intérieur, « … » entre eux).

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| un brin, l'autre brin | `5′-…GAATTC…-3′` au-dessus de `3′-…CTTAAG…-5′` | sens 5′ / 3′ : `expression-genetique` (fiche `sens`), sujets G2 |
| site et coupure | `5′-G↓AATTC-3′` | EcoRI « G↓AATTC » [V] ; la notation des manuels marocains : **à vérifier** |
| bout collant | « AATT », quatre bases libres | EcoRI « 5' end overhangs of AATT » [V] ; BamHI « GGATCC », coupe « just after the 5'-guanine on each strand » [V], d'où GATC (calculé) |
| enzymes nommées | EcoRI, BamHI (leçon) ; HindIII (gabarits seulement) ; **chaque énoncé donne la séquence de reconnaissance comme une donnée**, aucun site n'est à savoir | EcoRI, BamHI [V] ; HindIII `A↓AGCTT` [S] : **à vérifier** avant tirage |
| ADN-T | « ADN-T » (le « T-DNA » des sources) | forme française : **à vérifier** dans un manuel |
| plasmide | « molécule d'ADN circulaire indépendante du chromosome bactérien » | SVT 2024 R, Partie I, III d [OFF-sujet] |

Mots à fiche (`[[cle|mot]]`) : `galle`, `agrobacterium`, `plasmide`, `plasmide-ti`, `adn-t`,
`modification-genetique`, `ogm` (porte, « pour aller plus loin », la transmission aux graines et la
consommation), `vecteur`, `enzyme-restriction`, `site`, `palindromique` (enrichissement, non exigé),
`bouts-collants` (« extrémités cohésives » : terme des manuels **à vérifier**), `ligase`, `adn-recombine`,
`transformation`, `gene-resistance`, `antibiotique`, `insuline` (Banting et Best, 1922 ; Genentech, Eli
Lilly), `bt` (Ishiwatari 1902, Berliner 1911, maïs 1996 ; mécanisme Cry, enrichissement), `desarme`.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

**Avant** = tout ce qui est à l'écran ; **Caché** = ce que la scène garde jusqu'à la réponse ; **Après** = la
révélation. ✓ juste ; ✗ leurre → conception (nommée au §5). Les trois options d'une étape ont la même forme
et le même grain ; aucun mot nouveau n'apparaît dans une seule option.

### Parties 0 et 1 : savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ 3′-TACGG-5′ · ✗ 5′-TACGG-3′ (bases justes, sens inversé) · ✗ 3′-UACGG-5′ (U de l'ARN dans l'ADN) | `apercu`, quatre panneaux ; texte : « Un brin porte 5′-ATGCC-3′. Le brin d'en face ? » (séquences calculées) | les barreaux apparaissent ; réussi du premier coup : « Passer à l'énigme » ; raté : lien vers `expression-genetique`, étape `double-brin` |
| `galle` P | « un produit de la bactérie, resté dans le cytoplasme » · « un segment d'ADN de la bactérie, dans le noyau » · « une bactérie cachée entre les cellules » | `levels`, mode `galle` : la plante, la galle, les cellules ; colonne 3 : « une cellule de la galle », noyau sans emphase ; **aucun tag** ; texte : la bactérie, la blessure, « dans ces cellules, aucune bactérie » [V] ; « Qu'est-ce qui les fait se diviser sans arrêt ? » | `reveal` : le segment `k-a` apparaît dans l'ADN du noyau ; puis le tag « 1977 · Mary-Dell Chilton » [V] ; `apres` : les trois questions du §2, en `fort` |

### Partie 2 : un transfert naturel

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `adn-t` Q | ✓ des gènes que la cellule exprime : ils lui font fabriquer des hormones de croissance · ✗ des gènes de division de bactérie : la cellule se divise comme une bactérie (« la cellule devient bactérie ») · ✗ des hormones toutes faites, livrées par la bactérie (protéine prise pour gène) | `cellule`, `m:'plante'` : la bactérie collée à la paroi, son plasmide Ti, le segment ADN-T en `k-a` ; un « ? » sur le noyau ; texte : « Seul ce segment entre dans le noyau. Que doit-il porter pour que la cellule se divise sans arrêt ? » | `int` 0 → 1 : le segment rejoint l'ADN du noyau ; `apres` : gènes d'auxine et de cytokinines [V] (mot « hormones de croissance », les noms dans la fiche `adn-t`) ; une ligne : « Des gènes de bactérie, lus par une cellule de plante : retiens-le, on y reviendra. » |
| `modification` Q | ✓ son ADN porte un gène venu d'un autre être vivant, qu'elle exprime · ✗ elle est devenue en partie une cellule de bactérie (« receveur devenu donneur ») · ✗ rien dans son ADN : seulement des hormones reçues (protéine prise pour gène) | même scène, segment intégré ; texte : « Qu'est-ce qui a changé dans cette cellule ? » | `div` 0 → 1 : la cellule se divise, les deux cellules filles portent le segment ; `apres` `fort` : la [[modification-genetique]], « (formulation indicative) » (§10 q. 9), et « elle se transmet aux cellules filles » |

### Partie 3 : un problème, des outils

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `insuline` P | « de cellules humaines cultivées » · « d'une fabrication chimique » · « du pancréas d'autres animaux » | `cellule`, `m:'bact'` : chromosome en boucle, **aucun plasmide** ; tag « 1922 » ; texte : « Dès 1922, on soigne des diabétiques avec de l'insuline [V]. D'où venait-elle ? » | révélation : « extract it from the pancreas of another creature », porcs ou bovins [V] ; `apres` `fort` : « Le projet : faire fabriquer l'insuline humaine par une bactérie. » |
| `plasmide` Q | ✓ la bactérie copie le plasmide avant de se diviser : le gène sera copié avec lui · ✗ le plasmide fabrique lui-même la protéine (ADN pris pour ribosome) · ✗ pour le stocker : il ira ensuite dans le chromosome, seul lu par la bactérie (plasmide pris pour un simple stockage) | même scène, deux petits anneaux apparaissent (`pl`) ; texte : « Il faut donner à la bactérie la partie codante du gène humain. Elle a, en plus de son chromosome, de petites molécules d'ADN circulaire : des [[plasmide\|plasmides]]. Pourquoi y loger le gène ? » | `div` : la bactérie se divise, chaque fille a ses plasmides [V] ; `apres` : [[vecteur]] ; les gènes d'un plasmide sont lus (« Plasmids often carry useful genes » [V]) |
| `defense` P | « à digérer l'ADN de leur nourriture » · « à couper l'ADN des virus qui les attaquent » · « à couper leur propre chromosome avant de se diviser » | même scène, **bactérie seule** (aucun virus) ; texte : « Pour ouvrir le plasmide et découper le gène, il faut des ciseaux. Les bactéries en fabriquent : des enzymes qui coupent l'ADN à une séquence précise. À quoi leur servent-elles ? » | `reveal` : `vir:1` (un virus pose son ADN en `k-a`), puis `cutv` (il est coupé en morceaux) ; le chromosome de la bactérie, protégé par une modification chimique, ne l'est pas [V] ; `apres` : [[enzyme-restriction\|enzymes de restriction]] ; tag « 1978 · Arber, Nathans, Smith », prix Nobel [V] |

### Parties 4 et 5 : le couper-coller (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `site` M | `ctl:'site'`, `need` : toucher le G qui commence le site ; une erreur : « lis six bases de suite, de 5′ vers 3′ » | `coupe`, `FRAG_A`, deux brins, 5′ / 3′, aucun cadre ; texte : « EcoRI reconnaît une seule séquence : 5′-GAATTC-3′. Trouve-la sur le brin du haut. » | `hl:1` : le site s'encadre |
| `palindrome` Q | trois séquences nues, calculées : ✓ 5′-GAATTC-3′ · ✗ 5′-CTTAAG-3′ (brin lu de gauche à droite, donc de 3′ vers 5′) · ✗ `decale(bas(FRAG_A), 1)` (six bases du brin du bas, lues de 5′ vers 3′ une position trop loin) | site encadré en haut ; texte : « Lis le brin du bas, en face du site, de 5′ vers 3′. » | `hl2:1` : cadre et flèche 5′ → 3′ sur le brin du bas ; `apres` : « la même séquence sur les deux brins » ; [[palindromique]] (le mot n'est pas exigé) |
| `coupure` P | **rédigée au §8.1** | les deux cadres, la flèche sur chaque brin | `cut` 0 → 1, puis `lib` |
| `bouts-collants` Q | ✓ oui : en face de chaque base libre, sa complémentaire · ✗ non : ils portent la même séquence, `${B}` (même séquence crue non appariable) · ✗ seulement avec un bout coupé par une autre enzyme | les deux morceaux écartés, bases libres en `k-a` ; texte : « Ces deux bouts peuvent-ils s'apparier ? » (`B = bouts("EcoRI")`) | `near` 1 → 0 : les morceaux se rapprochent, les barreaux reviennent ; `apres` : [[bouts-collants]] ; « les deux bouts portent `${B}`, et `${B}` s'apparie à `${B}` : c'est ce que donne un site qui se lit pareil sur les deux brins (`palindrome`) » |
| `sortir-gene` Q | ✓ EcoRI : ses deux sites encadrent la partie codante · ✗ BamHI : un seul site, donc une seule coupure à faire (couper dans la partie codante crue sans effet) · ✗ les deux : plus de coupures, un gène mieux dégagé (couper plus = mieux) | `coupe`, `frag:'G'` : le gène, partie codante en trait `k-a`, deux sites EcoRI à ses bords, un site BamHI au milieu du trait, tous en lettres ; texte : « On veut sortir la partie codante **entière**. Quelle enzyme utiliser ? » | `cut` 0 → 1 avec EcoRI : la partie codante sort d'un seul morceau ; `apres` : « Une coupure dans la partie codante la couperait en deux : on choisit l'enzyme dont les sites l'encadrent. » |
| `autre-enzyme` P | **rédigée au §8.2** | `pieces` : à gauche le bout droit du gène (EcoRI), à droite un bout de plasmide coupé par BamHI | `near` 0 → 1 ; `bad` : les paires fausses marquées |
| `meme-enzyme` Q | ✓ un morceau : l'anneau s'ouvre en un point · ✗ deux morceaux : une coupure fait deux bouts, donc deux morceaux (circulaire traité comme linéaire) · ✗ plusieurs morceaux : EcoRI coupe aussi hors de son site (« les enzymes coupent n'importe où ») | `cellule`, `m:'bact'`, `zp:1` : le plasmide agrandi, son site EcoRI marqué ; texte : « Le plasmide n'a qu'un site EcoRI. Coupé par EcoRI, que devient-il ? » | `open` 0 → 1 ; les deux bouts `${B}` écrits ; `apres` : « on ouvre le plasmide avec la même enzyme que le gène » |
| `appariement` Q | ✓ pas encore : sur chaque brin, deux nucléotides voisins restent séparés · ✗ oui : l'appariement des bases suffit à le tenir · ✗ pas encore : la coupure a enlevé des bases, il faut les remettre (coupure crue retirer des nucléotides) | `coupe`, `pieces` : bout de plasmide, gène, bout de plasmide, appariés ; texte : « Les bases libres sont appariées. Le gène tient-il solidement ? » | `gap:1` : deux coupures marquées sur chaque jonction ; aucune base ne manque |
| `ligase` Q | ✓ une enzyme qui relie deux nucléotides voisins d'un même brin · ✗ l'enzyme de restriction, qui agit en sens inverse (coupure et collage confondus) · ✗ une enzyme qui ajoute des nucléotides en face d'un brin modèle (réplication ou transcription confondue) | les coupures marquées ; texte : « Quelle sorte d'enzyme referme ces coupures ? » | `lig` 0 → 1 ; `apres` : son nom, la [[ligase]] ; `fort` : « Le plasmide porte le gène : c'est un [[adn-recombine\|ADN recombiné]]. » |

### Partie 6 : dans la bactérie

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `transfert` Q | ✓ un plasmide de plus, à côté de son chromosome inchangé · ✗ un plasmide qui se fond dans son chromosome · ✗ un plasmide dont le gène prend la place d'un des siens (« le gène étranger remplace un gène ») | `cellule`, `m:'bact'`, le plasmide recombiné hors de la bactérie ; texte : « Mises au contact des plasmides, certaines bactéries en font entrer un. Qu'a-t-elle reçu ? » | le plasmide entre (`pl`, `ins`), le chromosome ne bouge pas ; `apres` : [[transformation]] |
| `selection` P | **rédigée au §8.3** | `boites` : une grille de bactéries, aucune marque ; `pl:0`, `ab:0` | `pl:1`, puis `ab` 0 → 1 |
| `rappel` V (pause, étape 19 sur 36) | ✓ deux bouts `${B}`, qui s'apparient l'un à l'autre · ✗ deux bouts `${B}` : la même séquence, ils ne s'apparient pas · ✗ deux bouts droits, sans base libre (la coupure décalée oubliée) | texte de pause : « mi-parcours, le bon moment pour une pause » ; « Un gène et un plasmide coupés tous deux par EcoRI : quels bouts ? » ; la scène reste `boites`, **aucune séquence à l'écran** | `apres.html` : les deux bouts écrits face à face, appariés (calculés), et le renvoi à `bouts-collants` |
| `code-commun` Q | ✓ oui : avec la même suite d'acides aminés que chez nous · ✗ non : la bactérie lit les gènes avec son propre code · ✗ oui, mais avec d'autres acides aminés que les nôtres | `cellule`, `m:'bact'`, plasmide recombiné à l'intérieur, ribosomes ; texte : « Le gène est humain, la bactérie est une bactérie. Va-t-elle fabriquer l'insuline humaine ? » ; **indice** : renvoi à `expression-genetique`, étape `lire-table` | `prot` 0 → 1 : la chaîne sort des ribosomes ; `apres` : « Un gène ne se lit pas autrement ailleurs. » ; « 1978 : une bactérie fabrique l'insuline humaine » [V] |
| `trois-insulines` Q | ✓ celle de la bactérie : gène humain, même code · ✗ celle de bœuf : trois, c'est le plus grand nombre (lecture inversée du tableau) · ✗ celle de porc : une seule différence (ligne 3 ignorée, données non exploitées) | `table`, mode `ins` : trois lignes, « insuline de bœuf : trois acides aminés de différence avec l'humaine », « insuline de porc : un acide aminé de différence » [V], « produite par la bactérie : gène humain » ; texte : « En vous basant sur ce tableau, quelle insuline est la plus proche de l'insuline humaine ? » | `apres` : la déduction écrite (gène humain + code commun → même suite d'acides aminés que l'insuline humaine) ; l'importance : une insuline humaine sans pancréas d'animal. La ligne 3 du tableau n'affiche jamais « 0 » (§9) |
| `pas-humaine` Q | ✓ une protéine humaine de plus ; tout le reste d'elle est bactérien · ✗ elle devient en partie humaine (« la bactérie devient humaine ») · ✗ elle perd ses propres protéines, remplacées par la nôtre | retour à `cellule`, `m:'bact'`, `prot:1` (la scène de `code-commun`) ; texte : « La bactérie fabrique de l'insuline humaine. Qu'est-elle devenue ? » | `apres` : un gène sur des milliers ; renvoi au gabarit 6 |

### Partie 7 : retour à la galle

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `desarme` Q | ✓ retirer du plasmide Ti les gènes qui font la galle, et y mettre le gène utile · ✗ garder le plasmide entier et ajouter le gène utile (la galle reste) · ✗ renoncer à cette bactérie : elle rend la plante malade (« *Agrobacterium* est une maladie, donc inutilisable ») | `cellule`, `m:'plante'`, `zp:1` : le plasmide Ti agrandi, segment ADN-T avec « gènes de la galle » ; texte : « On veut donner un gène utile à une plante, sans galle. Que faire ? » | `gal:1` (les gènes de la galle disparaissent), `ins:1` (le gène utile prend leur place) ; `apres` : [[desarme\|plasmide désarmé]] [V, Chilton : « the genes responsible for causing disease could be removed »] ; 1983, premières plantes modifiées par un plasmide Ti désarmé [V] |
| `plante-entiere` Q | ✓ toutes : chaque mitose copie l'ADN, avec le gène · ✗ celles de la tige : là où la bactérie est entrée · ✗ la cellule de départ : ses filles ne l'ont pas (modification crue non héritée) | `levels`, mode `regen` : une cellule transformée (segment `k-a`) → une plante, cellules non marquées ; texte, prémisse marquée « pour aller plus loin » : « Cultivée, une seule cellule peut donner une plante entière [V]. » puis « Dans la plante issue de cette cellule transformée, quelles cellules portent le gène ? » | `reveal` : toutes les cellules de la plante se marquent `k-a` ; `apres` : la modification génétique est transmise à toutes les cellules issues de la cellule transformée ; renvoi à `mitose-adn`. Les graines : fiche `ogm`, « pour aller plus loin », **à vérifier** |
| `bt` Q | ✓ un gène de la bactérie, qui fait fabriquer une protéine toxique pour certains insectes · ✗ la bactérie Bt entière, qui vit dans le maïs (même conception qu'`adn-t`, ✗2) · ✗ un insecticide pulvérisé, qui entre dans la plante (produit pris pour gène) | même scène qu'`desarme` ; **aucun tag** ; texte : « Une bactérie du sol, *Bacillus thuringiensis*, a été découverte chez des vers à soie qu'elle tuait [à vérifier, §9]. On a donné au maïs quelque chose qui vient d'elle. Quoi ? » | `apres` : la connaissance du cadre, « protéines toxiques pour lutter contre les insectes nuisibles » ; les dates et le mécanisme dans la fiche `bt` |
| `cible` Q | ✓ elle n'agit que sur les animaux dont l'intestin porte son récepteur · ✗ elle agit sur tout animal qui en mange, selon la dose (spécificité ignorée) · ✗ elle n'agit que sur les petits animaux (données non exploitées) | `table`, mode `cry` : une ligne par espèce (un insecte ravageur du maïs ; un insecte non visé, petit ; un mammifère), colonnes « récepteur dans l'intestin » (oui / non) et « effet de la protéine » (mort / aucun) ; texte : « En vous basant sur ce tableau, expliquez pourquoi cette protéine ne touche pas tous les animaux. » | `apres` : « that lack the appropriate receptors in their gut cannot be affected » [V] ; l'importance : une protéine qui vise le ravageur. Les espèces et leurs valeurs : **à vérifier** ; tant qu'elles ne sont pas sourcées, les lignes s'écrivent « insecte A », « insecte B », « mammifère », sous la mention « tableau construit d'après une règle sourcée » |
| `manger` Q (**pour aller plus loin**, marque à l'écran) | ✓ non : la digestion découpe l'ADN mangé, comme celui de tout aliment · ✗ oui : les gènes mangés entrent dans nos cellules (« manger un OGM nous modifie ») · ✗ oui, mais seulement dans les cellules de l'intestin | même scène, sans le tableau ; bandeau « pour aller plus loin, hors programme du bac » ; texte : « Manger une plante Bt change-t-il nos gènes ? » (une phrase dit que la question de société existe et n'est pas celle-ci) | `apres` : « DNA is extensively broken down during digestion », « DNA has always been present in food » [V, FSANZ] ; renvoi à `role-enzymes` ; la question de société est ailleurs (§10 q. 5). Exclue des gabarits |

### Partie 8 : le schéma (`2.3.3`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-etapes` V | trois listes des **six** étapes, celles des six repères du schéma (isoler la partie codante du gène ; ouvrir le plasmide avec la même enzyme ; relier par une ligase ; faire entrer le plasmide dans la bactérie ; trier sur antibiotique ; la bactérie fabrique la protéine) : ✓ dans cet ordre · ✗ tri avant l'entrée du plasmide · ✗ ligase avant la coupure | `schema`, `dessin:0` : le titre seul, **aucun dessin, aucun numéro** ; texte : « Remets les étapes dans l'ordre. » (sériation, une forme de Partie I) | `apres` : les six étapes numérotées ; renvoi au gabarit 5 |
| `schema` M | `ctl:'schema'`, `need` : les six repères placés ; chaque repère a son indice, qui ne donne pas la légende | `dessin` 0 → 1 : le dessin complet, six ronds numérotés, aucune légende ; texte : « Au bac, on demande ce schéma. Pour chaque repère, choisis sa légende. » | chaque légende s'écrit ; `apres` : les six repères suivent les six étapes de `v-etapes` |

### Partie 9 : au bac (B6). Voir §6. — Partie 10 : `fin`

Scène `end` : quatre lignes (le code est commun · la même enzyme des deux côtés · l'antibiotique trie ·
un gène de plus, pas un autre être vivant) ; les paris `galle`, `insuline`, `coupure`, `autre-enzyme`,
`selection` rappelés ; le renvoi piège par piège (B7) : deux enzymes différentes → gabarit 2 ; une coupure
dans la partie codante → gabarit 2 ; deux bouts AATT crus incompatibles → gabarit 1 ; l'antibiotique qui
rend résistant → gabarit 4 ; « la bactérie devient humaine » → gabarit 6 ; circulaire traité comme
linéaire → gabarit 3.

---

## 5. Conceptions erronées → étape et leurre (B5)

Les quatre premières lignes sont celles de la fiche bible G3 (l. 577-584) ; les autres sont ajoutées par ce
plan ou viennent de G2. **Un pari, une conception** : la colonne « pari » donne la seule que chaque pari
affronte.

| Conception | Source | Pari qui la réfute | Autres étapes, leurre |
|---|---|---|---|
| « La bactérie devient humaine » | bible G3 | — | `pas-humaine` (✗2, ✗3), `bac-2-prot` (✗3), gabarit 6 |
| « Les enzymes de restriction coupent n'importe où » | bible G3 | — | `meme-enzyme` (✗3), `site` (erreur de la manipulation), gabarits 2, 8 |
| « Manger un OGM, c'est manger des gènes qui vont nous modifier » | bible G3 | — | `manger` (✗2, ✗3 ; étape marquée « pour aller plus loin ») |
| « *Agrobacterium* est une maladie, donc inutilisable » | bible G3 | — | `desarme` (✗3) |
| Deux enzymes différentes : les bouts s'apparient quand même | bible G3 (pari de l'atelier) | `autre-enzyme` | `bac-enzyme` (✗2), gabarit 2 |
| Le changement de la galle vient d'un produit passager, pas de l'ADN | ajoutée | `galle` | `modification` (✗3), `adn-t` (✗3) |
| L'insuline des malades crue toujours humaine ou faite par chimie | ajoutée | `insuline` | — |
| Les enzymes de restriction crues au service de la bactérie elle-même (digérer sa nourriture, couper son chromosome), et non de sa défense | ajoutée | `defense` | — |
| La coupure est droite : pas de base libre | ajoutée | `coupure` | `rappel` (✗3), gabarit 1 |
| « L'antibiotique rend les bactéries résistantes » / il crée la résistance | ajoutée | `selection` | `bac-2-concl` (✗2), gabarit 4 |
| Deux bouts qui portent la même séquence AATT ne peuvent pas s'apparier | ajoutée (lecture de G2, fiche `complementaire`) | — | `bouts-collants` (✗2), `rappel` (✗2), gabarit 1 |
| Couper dans la partie codante est sans effet ; couper plus est mieux | ajoutée | — | `sortir-gene` (✗2, ✗3), `bac-doc` (✗3), gabarit 2 |
| L'appariement des bases suffit à ressouder l'ADN (ligase oubliée) | ajoutée | — | `appariement` (✗2), `ligase` (✗2) |
| Une coupure retire des nucléotides | ajoutée | — | `appariement` (✗3) |
| Une molécule circulaire coupée une fois donnerait deux morceaux | ajoutée | — | `meme-enzyme` (✗2), gabarit 3 |
| Le plasmide pris pour une machine qui fabrique la protéine, ou pour un simple stockage avant le chromosome | ajoutée | — | `plasmide` (✗2, ✗3), `transfert` (✗2) |
| « Le gène étranger remplace un gène de la bactérie » | ajoutée | — | `transfert` (✗3), gabarit 6 |
| Une protéine prise pour un gène (hormones livrées, insecticide pulvérisé) | ajoutée | — | `adn-t` (✗3), `bt` (✗3) |
| La cellule transformée crue devenue bactérie | ajoutée | — | `adn-t` (✗2), `modification` (✗2), `bt` (✗2) |
| « Chaque espèce a son propre code génétique » | bible G2 (universalité) | — | `code-commun` (✗2, ✗3) |
| Le brin complémentaire lu dans le mauvais sens | bible G2 (« le piège de copie numéro un ») | — | `v-savoir` (✗2), `palindrome` (✗2) |
| La toxine Bt crue toxique pour tout animal | ajoutée | — | `cible` (✗2), gabarit 7 |
| La modification crue non héritée par les cellules filles | ajoutée | — | `plante-entiere` (✗3), gabarit 6 |

---

## 6. Au bac (B6)

**Aucun exercice de Partie II de génie génétique n'est transcrit** dans `docs/sujets/` ; la bible G3 note
« aucun exercice de génie génétique relevé dans l'échantillon » [NT]. La leçon **n'invente aucun sujet
réel** : l'exemple commenté et celui que l'élève complète sont **construits par l'auteur** et portent, à
l'écran, la mention « exercice construit, sur la forme des sujets » ; leurs barèmes portent « indicatif ».
**L'énoncé affiché suit la forme des sujets SVT transcrits** : « En vous basant sur le document n,
comparez / expliquez / déduisez … (x pt) », au vouvoiement (`docs/sujets/svt/expression-information-genetique.md`
l. 56, 75, 166, 181). Les questions de l'app (« Premier geste ? », « Quelle ligne ? ») sont les étapes de
la copie, posées sous l'énoncé. Le seul item réel disponible est de Partie I, et il est posé tel quel.

**L'exemple commenté (construit) : « choisir l'enzyme ».** Document 1 : la carte d'un fragment d'ADN portant
la partie codante d'un gène, avec les positions des sites EcoRI, BamHI et HindIII (calculées par `outils` ;
leurs séquences données dans le tableau, rien à savoir), et un plasmide dont les sites sont donnés. Forme
des documents de G2 (séquences alignées, numérotation depuis le premier élément montré). **Énoncé** : « En
vous basant sur le document 1, déterminez l'enzyme de restriction à utiliser pour insérer la partie
codante de ce gène dans le plasmide, et justifiez votre réponse. (1 pt, indicatif) »
- **`bac-doc`** Q · scène `bac` · « Premier geste ? ». Options : ✓ « Chercher, sur la carte, les enzymes
  dont les sites encadrent la partie codante sans la couper » / ✗ « Écrire l'ARNm du gène » (le réflexe de
  la leçon précédente, hors sujet ici) / ✗ « Choisir l'enzyme qui coupe le plus souvent » (couper plus =
  mieux). **Après** : les sites hors partie codante se surlignent. Ce geste a été construit à `sortir-gene`.
- **`bac-enzyme`** D+Q · **D** : (1) « EcoRI coupe deux fois, de part et d'autre de la partie codante »
  (0,25, indicatif) ; (2) « BamHI coupe à l'intérieur de la partie codante : écartée » (0,25, indicatif).
  **Q** « Ligne 3 ? » ✓ « Le plasmide porte un site EcoRI : la même enzyme ouvre le plasmide, les bouts
  sont complémentaires » ✗ « Le plasmide porte un site BamHI : on ouvre le plasmide avec BamHI » (deux
  enzymes différentes) ✗ « On coupe le gène avec EcoRI et on recolle les bouts avec EcoRI » (coupure et
  collage confondus). **Après** : la ligne 3 puis la ligne 4, « ligase, ADN recombiné » (0,25 chacune,
  indicatif).

**Le second, que l'élève complète (construit) : « le lot qui pousse ».** Document 2 : trois lots de
bactéries mises au contact de plasmides (lot 1 : plasmide recombiné ; lot 2 : plasmide non coupé ; lot 3 :
aucun plasmide), cultivés avec et sans antibiotique ; la protéine humaine est cherchée dans chaque lot.
Scène `table`, mode `lots`. **Énoncé** : « 1. En vous basant sur le document 2, comparez la croissance des
trois lots sur le milieu contenant l'antibiotique, puis expliquez la présence de la protéine humaine dans
le seul lot 1. (1,5 pt, indicatif) 2. Déduisez ce qu'a subi la bactérie du lot 1. (0,5 pt, indicatif) »
L'élève choisit **trois** lignes de copie.
- **`bac-2`** Q · « La ligne de la comparaison ? » ✓ « Les lots 1 et 2 poussent, pas le lot 3 » ✗ « Le lot 1
  pousse, pas les lots 2 et 3 » (colonne de la protéine lue pour celle de la croissance) ✗ « Les lots 1, 2 et 3
  poussent tous » (colonne sans antibiotique). Trois lectures du même tableau, de même forme : la ligne se choisit
  en lisant le document (révision du 2026-12-22, après deux relectures).
- **`bac-2-prot`** Q · « La ligne de l'explication ? » ✓ « Seul le lot 1 fabrique la protéine humaine : son
  plasmide porte le gène » ✗ « Les lots 1 et 2 la fabriquent : ils ont tous deux un plasmide » ✗ « Le lot 1
  la fabrique parce qu'il est devenu humain ».
- **`bac-2-concl`** Q · « La ligne de la déduction ? » ✓ « Elle a reçu un gène étranger, l'exprime et le
  transmet : c'est une modification génétique » ✗ « Elle a reçu un plasmide, comme celle du lot 2 : c'est une
  modification génétique de même effet » (le lot 2 ne fabrique pas la protéine) ✗ « Elle a réagi à
  l'antibiotique, qui lui fait fabriquer la protéine : c'est une adaptation » (révision du 2026-12-22).

**La Partie I, item réel, sous sa forme d'examen.**
- **`bac-p1-vf`** Q · SVT **2024, session de rattrapage**, Partie I, question III, proposition **d**
  (RS 32F ; corrigé RR 32F p. 1, « (d, Vrai) », « Note : (0,25x4) pt »), cité mot pour mot : « Le plasmide
  est une molécule d'ADN circulaire indépendante du chromosome bactérien. » Consigne citée aussi
  (« **Recopiez,** … puis **écrivez** devant chaque lettre **« Vrai »** ou **« Faux »**. »). « Écris : »
  ✓ « (d, Vrai) : un ADN circulaire, séparé du chromosome » ✗ « (d, Faux) : le plasmide fait partie du
  chromosome bactérien » ✗ « (d, Faux) : le plasmide est une molécule d'ARN ». Chaque option porte sa
  justification ; **Après** : la forme d'examen nue, « (d, Vrai) », et « Note : (0,25x4) pt » recopié tel
  quel. Statut de la transcription : **vérifié, second lecteur**
  (`docs/sujets/svt/meiose-fecondation-brassages.md` l. 467-485).
- Les définitions de la Partie I (plasmide, enzyme de restriction, modification génétique, OGM) vivent dans
  les fiches de mots ; aucune n'est présentée comme « attendue » faute d'un corrigé transcrit qui la donne.

---

## 7. Les exercices générés (`components/pilote/exercices/genie-genetique.js`)

Format de `transmission.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le
gabarit rejette tout tirage où deux options ont la même valeur. Enzymes tirées : EcoRI et BamHI (sites
[V]) ; HindIII seulement une fois sa séquence vérifiée (§9). **Chaque énoncé donne la séquence de
reconnaissance de chaque enzyme** : aucun gabarit ne suppose un site connu. Barèmes : tous « indicatifs »
(aucun corrigé de Partie II transcrit).

**Poids** : l'épreuve donne 25 % à la restitution et 75 % au raisonnement (`svt-svt.yaml` l. 56-64). Les
gabarits suivent cette répartition : **niveau 1 (restitution : définir, vrai / faux, sériation, légender)
= 25 % des tirages** (gabarits 5 et 8) ; **niveaux 2 et 3 (raisonnement sur documents) = 75 %** (gabarits 1
à 4, 6, 7).

| # | id | Niveau | Part | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|---|
| 1 | `bouts-collants` | 2 | 15 % | `2.3.1` | une enzyme tirée (EcoRI, BamHI) ; un fragment tiré par le code avec 1 ou 2 sites ; questions : le bout collant, le nombre de morceaux, les bases libres, deux bouts de même enzyme s'apparient-ils | même séquence crue non appariable ; coupure droite ; site lu de 3′ vers 5′ |
| 2 | `choisir-enzyme` | 2-3 | 15 % | `2.3.1` | une carte tirée : partie codante, 2 ou 3 enzymes, sites placés par le code ; contrainte : **une seule** enzyme encadre la partie codante sans la couper **et** a un site sur le plasmide hors du gène de résistance ; question : laquelle, et pourquoi | deux enzymes différentes ; l'enzyme qui coupe dans la partie codante ; « celle qui coupe le plus » ; « coupent n'importe où » |
| 3 | `plasmide-coupe` | 2 | 10 % | `2.3.1` | plasmide circulaire, 1 ou 2 sites de l'enzyme tirée ; question : nombre de morceaux, et lesquels portent le gène de résistance | circulaire traité comme linéaire ; un site compté pour deux coupures |
| 4 | `selection` | 2 | 15 % | `2.3.1`, `2.3.2` | trois ou quatre lots tirés (plasmide recombiné / plasmide vide / aucun plasmide / plasmide sans gène de résistance), avec et sans antibiotique ; question : quels lots poussent, lesquels fabriquent la protéine | l'antibiotique rend résistant ; l'antibiotique provoque la production ; « tous ceux qui poussent produisent » |
| 5 | `etapes-schema` | 1 | 15 % | `2.3.3` | les six repères du schéma, ou les six étapes à remettre en ordre (sériation, forme de la Partie I) ; une fois sur trois, légender le schéma d'*Agrobacterium* | tri avant l'entrée du plasmide ; ligase avant la coupure ; ADN-T pris pour la bactérie entière |
| 6 | `modification` | 2 | 10 % | `2.3.1` | un receveur tiré (bactérie, plante) et un gène tiré (insuline humaine, Bt) ; question : ce qui a changé chez le receveur, et ce que portent ses cellules filles | la bactérie devient humaine ; le gène remplace un gène du receveur ; changement non héritable |
| 7 | `importance` | 2-3 | 10 % | `2.3.2` | un jeu de données tiré **parmi les deux applications du cadre seulement** (insuline : différences d'acides aminés des insulines animales [V] ; Bt : effet selon la présence du récepteur, valeurs **sourcées avant tirage**, sinon tableau construit dit tel) ; question : la conclusion que les données permettent | conclure sans les données ; généraliser la toxicité Bt ; lecture inversée du tableau |
| 8 | `definitions` | 1 | 10 % | `2.3.1` | vrai / faux et définitions, sur la forme de la Partie I, portant sur : plasmide (formulation du corrigé 2024 R), enzyme de restriction, ligase, ADN recombiné, modification génétique ; hors « plasmide », chaque item porte « terme du cours, non cité par le cadre » tant qu'aucun sujet ne l'atteste | plasmide dans le chromosome ; plasmide d'ARN ; enzyme qui coupe n'importe où |

---

## 8. Trois étapes rédigées en exemple

### 8.1 `coupure` (prédire la coupure décalée)

```js
// B = bouts("EcoRI") ; N = B.length ; S = SITES.EcoRI ; X = S.seq[S.cut - 1] ; Y = S.seq[S.cut]
// tout vient d'outils : aucune lettre de séquence tapée
{ cle: "coupure", beat: 4, scene: "coupe", sujet: "la coupure d’une enzyme de restriction",
  set: { frag: "A", hl: 1, hl2: 1, cut: 0, lib: 0, near: 0, pieces: 0, gap: 0, lig: 0 },
  text: [`Sur chaque brin, lu de 5′ vers 3′, EcoRI coupe entre ${X} et ${Y}.`,
    { t: "Les deux coupures sont-elles face à face ?", fort: true }],
  pari: { label: "Ton pari",
    reveal: [{ p: { cut: 1 }, d: 1600 }, { p: { lib: 1 }, d: 800 }],
    opts: [
      { t: "face à face, au début du site",
        fb: `Tu as lu les deux brins de gauche à droite. Le brin du bas se lit dans l’autre sens : son ${X}-${Y} est à l’autre bout du site, et chaque bout garde ${N} bases libres, ${B}.` },
      { t: "décalées, à deux bouts opposés du site",
        fb: `Oui : le site se lit pareil sur les deux brins, donc chaque coupure est à un bout opposé. Chaque bout garde ${N} bases libres, ${B}.` },
      { t: "face à face, au milieu du site",
        fb: `Une coupure au milieu, en face, laisserait des bouts droits. Ici chaque coupure est entre ${X} et ${Y}, à deux bouts opposés : chaque bout garde ${N} bases libres, ${B}.` }] } }
```
Avant : les deux cadres de `palindrome`, la flèche 5′ → 3′ sur chaque brin ; la règle « entre `${X}` et
`${Y}`, sur chaque brin lu de 5′ vers 3′ » est donnée (lettres lues dans `SITES`), la position relative
des deux coupures ne l'est pas : l'élève la déduit du palindrome et des flèches. Aucune base en `k-a`, aucun mot « collant » à l'écran. Les trois
options ont la même forme (position + lieu) ; aucune ne parle de « bases libres » avant la révélation. Un
seul changement : la coupure, puis les bases libres. Les trois `fb` disent le même fait et diffèrent par
l'erreur nommée (B2) ; pari de prédiction, rien n'est noté (A3 : les trois options ont un `fb`). Les
positions de coupure viennent de `outils` (`SITES.EcoRI = { seq: "GAATTC", cut: 1 }`), jamais d'un dessin
posé à l'œil. Conception affrontée (une seule) : la coupure droite.

### 8.2 `autre-enzyme` (pourquoi la même enzyme des deux côtés)

```js
// E = bouts("EcoRI") ; G = bouts("BamHI") ; N = E.length ; P = apparie(E, G) ; F = decrit(P.filter(p => !p.ok))
// contrôle d'écriture : P.map(p => p.ok) == [false, true, true, false]
{ cle: "autre-enzyme", beat: 5, scene: "coupe", sujet: "la même enzyme des deux côtés",
  set: { frag: "A", pieces: 2, cut: 1, lib: 1, near: 0, bad: 0, hl: 0, hl2: 0 },
  text: [`À gauche, le bout du gène coupé par EcoRI : ${E}.`,
    `À droite, un bout de plasmide coupé par BamHI : ${G}.`,
    { t: "Ces deux bouts peuvent-ils s’apparier ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { near: 1 }, d: 1400 }, { p: { bad: 1 }, d: 800 }],
    opts: [
      { t: `oui : les deux ont ${N} bases libres`,
        fb: `Compter les bases ne suffit pas : chaque base doit trouver sa complémentaire. Les bases du milieu s’apparient, celles des bords non (${F}) : le bout ne se referme pas.` },
      { t: "non : leurs bases ne sont pas toutes complémentaires",
        fb: `Oui : les bases du milieu s’apparient, celles des bords non (${F}). Le gène et le plasmide se coupent donc avec la même enzyme.` },
      { t: "oui : une partie des bases s’apparie, cela suffit",
        fb: `Il faut que toutes s’apparient. Les bases du milieu le font, celles des bords non (${F}) : le bout ne se referme pas.` }] } }
```
Avant : deux morceaux écartés, leurs bases libres écrites (tirées d'`outils`) et en `k-a`, **aucun
barreau** entre eux ; la règle « même enzyme » n'est écrite nulle part avant la réponse, et aucun nom
d'enzyme pas encore vu (la ligase vient à l'étape 16) n'apparaît dans les options. La révélation rapproche
les deux bouts : les deux paires du milieu prennent leur barreau, les deux paires des bords sont marquées
(`bad`, d'après `apparie()`). Les trois `fb` ne contiennent aucune lettre tapée : `${F}` vient de
`decrit()`. L'étape suivante (`meme-enzyme`) en tire la conséquence sur le plasmide : une idée par étape
(B4). Conception affrontée (une seule) : deux enzymes différentes, des bouts qui s'apparient quand même.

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
      { t: "celles qui ont le plasmide : il porte la résistance",
        fb: "Oui : le gène de résistance voyage avec le gène utile. L’antibiotique ne crée rien : il trie." },
      { t: "aucune : l’antibiotique tue les bactéries",
        fb: "Il tue celles qui n’ont pas le gène de résistance. Celles qui ont reçu le plasmide poussent : l’antibiotique trie." }] } }
```
Avant : la grille de bactéries, **aucune** marquée, aucun mot sur le tri ; la mention « schéma : proportion
non réelle » est à l'écran dès le départ (B9 : aucune fréquence de transformation n'est sourcée). Les trois
options ont 40 à 51 caractères et la même forme « qui : pourquoi » (A5). Conception affrontée (une seule) :
l'antibiotique crée la résistance. Le pari revient dans `bac-2-concl` (✗2), le gabarit 4 et le renvoi de `fin`
(point 4 du §4 de `07`) ; `rappel` porte sur les bouts, pas sur le tri.

---

## 9. Histoire, sources, à vérifier

**Histoire (3 places, chacune un pari ou une révélation de pari — B8).**
1. **Chilton, 1977** (`galle`, révélation). [V] « In 1977, Chilton was the first to demonstrate the presence
   of a fragment of Agrobacterium Ti plasmid DNA in the nuclear DNA of crown gall tissue »
   ([Mary-Dell Chilton](https://en.wikipedia.org/wiki/Mary-Dell_Chilton), lu le 2026-12-12) ; « plant cells
   of secondary tumours were found to lack any bacterial cells within » ([Ti plasmid](https://en.wikipedia.org/wiki/Ti_plasmid)) ;
   « crown gall disease (the formation of tumours) in over 140 species of eudicots », « The Ti plasmid
   integrates a segment of its DNA, known as T-DNA, into the chromosomal DNA of its host plant cells », « to
   transfer the T-DNA into the nucleus », « the T-DNA encodes genes for the production of auxin or
   indole-3-acetic acid », « Genes for the production of cytokinins are also expressed »
   ([Agrobacterium tumefaciens](https://en.wikipedia.org/wiki/Agrobacterium_tumefaciens)).
   1983, plantes modifiées avec un plasmide Ti désarmé : « produced the first genetically modified plants
   using Agrobacterium carrying the disarmed Ti plasmid » [V, Chilton] (révélation de `desarme`).
2. **Les enzymes de restriction, Nobel 1978** (`defense`, révélation). [V] « These enzymes are found in
   bacteria and archaea and provide a defense mechanism against invading viruses » ; « host DNA is protected
   by a modification enzyme (a methyltransferase) » ; « the 1978 Nobel Prize for Physiology or Medicine was
   awarded to Werner Arber, Daniel Nathans, and Hamilton O. Smith »
   ([Restriction enzyme](https://en.wikipedia.org/wiki/Restriction_enzyme)). EcoRI : « The nucleic acid
   recognition sequence where the enzyme cuts is G↓AATTC », « EcoRI creates sticky ends with 5' end
   overhangs of AATT », « isolated from Escherichia coli » ([EcoRI](https://en.wikipedia.org/wiki/EcoRI)).
   BamHI : site « 5'-GGATCC-3' », coupe « just after the 5'-guanine on each strand », « sticky ends which
   are 4 bp long » ([BamHI](https://en.wikipedia.org/wiki/BamHI)) ; le bout GATC est **calculé**, la page ne
   l'écrit pas. Ligase : « and then glued together with the assistance of an enzyme known as a DNA ligase »
   [V, Restriction enzyme].
3. **L'insuline : 1922, puis 1978** (pari `insuline`, puis révélation de `code-commun`). [V] « Insulin was
   first used as a medication in Canada by Charles Best and Frederick Banting in 1922 » ; « Initially, the
   only way to obtain insulin for clinical use was to extract it from the pancreas of another creature » ;
   « Insulin can be made from the pancreas of pigs or cows » ; « three amino acid difference in bovine
   insulin, one amino acid difference in porcine » ; « 1978 Genentech produces biosynthetic human insulin in
   Escherichia coli bacteria using recombinant DNA techniques »
   ([Insulin (medication)](https://en.wikipedia.org/wiki/Insulin_(medication))). À l'écran : « 1922 »
   (pari) et « 1978 : une bactérie fabrique l'insuline humaine » (révélation), rien de plus. Fiche
   `insuline` seulement : Banting et Best ; Genentech, « licensed to and manufactured by Lilly »
   ([Genentech](https://en.wikipedia.org/wiki/Genentech)) ; mise sur le marché **« au début des années
   1980 »** (la même page donne 1982 puis 1983 pour Humulin, relu le 2026-12-12 : « Eli Lilly marketed
   Humulin in 1982 » et une entrée 1983 ; formulation de la bible G3, l. 608-610).

**Autres faits affichés, et leur source.** Plasmide : « A plasmid is a circular DNA molecule, separate from
the genome, that can replicate inside of bacteria », « Plasmids often carry useful genes, such as those
involved in antibiotic resistance », « the antibiotics act as a filter to select only the bacteria
containing the plasmid DNA », « only cells containing the plasmid may survive »
([Plasmid](https://en.wikipedia.org/wiki/Plasmid)) — et la formulation d'examen, [OFF-sujet] SVT 2024 R.
Bt (fiche `bt`, hors fil) : « In 1902, B. thuringiensis was first discovered in silkworms by Japanese
sericultural engineer Ishiwatari Shigetane » ; « In 1911, German microbiologist Ernst Berliner rediscovered
it » ; « crystals of two types of proteinaceous insecticidal delta endotoxins » ; mécanisme, enrichissement
de la fiche : « their alkaline digestive tracts denature the insoluble crystals », « cry proteins bind to
specific receptors on the membranes of mid-gut », « forming a pore » ; à l'écran (`cible`) : « that lack the
appropriate receptors in their gut cannot be affected by the cry protein » ; « In 1996, genetically
modified maize producing Bt Cry protein was approved »
([Bacillus thuringiensis](https://en.wikipedia.org/wiki/Bacillus_thuringiensis)). Régénération d'une plante
depuis une cellule (prémisse de `plante-entiere`, marquée « pour aller plus loin ») : « a single cell from a
mature plant can be harvested and then under the right conditions form a new plant », « through a process
known as tissue culture » ([Genetically modified plant](https://en.wikipedia.org/wiki/Genetically_modified_plant)).
Digestion de l'ADN (`manger`) : « DNA is extensively broken down during digestion and this process is the
same for recombinant DNA and non-recombinant DNA », « DNA has always been present in food », « The cells of
the human body have effective mechanisms of defence … against the uptake, integration and continued
expression of foreign DNA from food » ([FSANZ, Safety of ingested recombinant DNA](https://www.foodstandards.gov.au/consumer/gmfood/safety-of-ingested-recombinant-DNA),
lu le 2026-12-12) [V]. ADN recombiné et insuline : « Recombinant insulin (insulin aspart) is synthesized by
inserting the human insulin gene into E. coli or yeast », « rDNA technology uses palindromic sequences and
leads to the production of sticky and blunt ends » ([Recombinant DNA](https://en.wikipedia.org/wiki/Recombinant_DNA)).
Insuline humaine recombinante et suite d'acides aminés : « insulin is identical to the naturally occurring
molecule » (par opposition aux analogues) [V, Insulin (medication)] ; « same amino acid sequence » et
« identical to native human insulin » ne sont lus que sur des pages secondaires (DrugBank DB00030, une page
de l'université Memorial) [S], **à relire** sur une notice ou une source primaire.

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
- **« L'insuline produite par la bactérie a la même suite d'acides aminés que l'insuline humaine »** :
  la leçon l'affiche **comme une déduction** (gène humain + code commun, `code-commun`, `trois-insulines`),
  jamais comme un chiffre dans le tableau (pas de « 0 acide aminé de différence »). La source primaire reste
  à relire (ci-dessus) ; la page Wikipedia note aussi que les préparations cliniques « differ from
  endogenous human insulin in several important respects » (préparations, pas molécule) : rien de cela
  n'est affiché.
- **Bt découverte chez des vers à soie « qu'elle tuait »** : la page dit « discovered in silkworms » ; que
  ce fût la cause d'une maladie mortelle du ver à soie est à relire avant d'écrire « tuait » (sinon :
  « découverte chez des vers à soie malades », ou « chez des vers à soie »).
- **Le tableau de `cible` et du gabarit 7** : espèces réelles (ravageur visé, insecte non visé, mammifère),
  présence du récepteur, effet ; aucune n'est sourcée ici. Jusqu'à ce qu'elles le soient, tableau construit
  (« insecte A », « insecte B », « mammifère ») d'après la règle sourcée, dit tel à l'écran.
- **La transmission du transgène aux graines** (bible G3 [À VÉRIFIER]) : seule la phrase « the seed produced
  will be transgenic » est sourcée, et dans un contexte précis (trempage floral). Rien dans le fil : une
  ligne de la fiche `ogm`, « pour aller plus loin », marquée à vérifier.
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
   recombiné, transformation, gène de résistance (items de définition marqués « terme du cours, non cité
   par le cadre », gabarit 8). Sont **enrichissement marqué** : les noms d'enzymes (EcoRI, BamHI servent
   d'exemples, leur site est toujours donné, jamais à apprendre par cœur), le mot « palindromique », les
   bornes et les gènes *vir* du plasmide Ti. Les termes français exacts restent **à vérifier** (§9).
2. **La scène `coupe`** : c'est la copie la plus modifiée (deux brins de lettres de `trans`, zones
   cliquables d'`atelier`, plus la coupure décalée et les morceaux). **Retenu : copie adaptée, pas de type
   nouveau** — le dessin, les paramètres interpolés et le contrôle restent ceux des scènes existantes. Si la
   relecture juge que la coupure décalée en fait une scène d'un type nouveau, c'est une décision du
   propriétaire et le plan s'arrête là.
3. **Aucun sujet réel de Partie II.** **Retenu : deux exercices construits, dits tels à l'écran, énoncés
   sur la forme des sujets (« En vous basant sur… »), barèmes « indicatifs »**, plus l'item réel de Partie I.
   On n'invente aucune référence de sujet. À remplacer dès qu'un sujet de génie génétique est transcrit
   (2016-2018 à chercher).
4. **Le gène humain transféré tel quel.** Un gène humain contient des parties non traduites que la bactérie
   ne retire pas ; les procédés réels (ADNc, synthèse) sont hors cadre. **Retenu : la leçon dit « la partie
   codante du gène » et ne dit jamais « le gène entier »** — le mot existe déjà dans
   `expression-genetique` (fiche `partie-codante`). Une ligne de la fiche `insuline` signale, en
   enrichissement, qu'on part d'une copie de la partie codante.
5. **Les OGM comme question de société, et leur consommation.** Le cadre ne les demande pas ; la bible G3
   en fait une conception erronée (l. 581-582), que B5 oblige à affronter. **Retenu : une seule étape
   (`manger`), marquée « pour aller plus loin, hors programme du bac » à l'écran, exclue des gabarits**,
   qui tranche la question biologique par une source (FSANZ) et dit explicitement que la question de
   société existe et n'est pas celle-là. Aucune position, aucun militantisme.
6. **Les applications.** Le cadre n'en cite que deux (insuline humaine, protéines toxiques contre les
   insectes nuisibles). **Retenu : seules ces deux-là, dans la leçon et dans le gabarit 7** ; les vaccins
   (lien I5) et la thérapie génique restent hors leçon.
7. **La galle en énigme, et non l'insuline.** **Retenu : la galle** (§2). L'ordre du cadre va du transfert
   naturel aux techniques, et la galle donne un vrai pari : des cellules qui se divisent sans bactérie.
   **L'insuline ouvre la partie 3 comme problème** : la figure-clé coupe et colle un gène dont l'élève sait
   le nom et le but.
8. **Le pari `graines`, remplacé.** Le pari ne tranchait pas (B1), son option « on ne peut pas le savoir »
   était un « je ne sais pas » (A6), et sa matière (régénération, graines) est hors cadre. **Retenu : la
   question `plante-entiere`**, sûre et dans le cadre (la modification génétique transmise aux cellules
   filles) ; la régénération est sa prémisse, sourcée et marquée « pour aller plus loin » ; les graines
   vont dans la fiche `ogm`, à vérifier.
9. **Les formulations « indicatives ».** Aucune ligne de copie ne se présente comme celle d'un corrigé :
   aucun corrigé de Partie II n'est transcrit. Toutes portent « formulation indicative ». Seul le
   « (d, Vrai) » de 2024 R est donné comme réponse officielle, avec son barème recopié tel quel.
10. **Nombre d'étapes.** 36, contre 41 pour `genetique-humaine` : le chapitre pèse 11 h en classe mais n'a
    que trois capacités et aucun exercice d'examen relevé. **Retenu : 36**, dont 9 pour la figure-clé
    (`sortir-gene` ajoutée, `graines` remplacée). `cible` et `manger` restent séparées (B4 : deux idées).

---

## 11. Critiques traitées (révision du 2026-12-12)

**Ce qui a changé.**
- *Exactitude des retours.* `autre-enzyme` : EcoRI et BamHI tête-bêche donnent deux paires justes au milieu
  et deux fausses aux bords ; les trois `fb`, l'« Après » et le contrôle d'`apparie()` le disent, et les
  lettres viennent d'`outils` (`${F}`) ; le leurre « une ligase les joindra » (nom pas encore enseigné)
  devient « une partie des bases s'apparie, cela suffit », et le leurre « des bases libres » devient « quatre
  bases libres » (compter au lieu d'apparier).
- *Bouts « identiques ».* La conception est renommée : « deux bouts qui portent la même séquence AATT ne
  peuvent pas s'apparier » ; `bouts-collants` (question « peuvent-ils s'apparier ? », « ressouder » réservé
  à la ligase), `rappel` (trois descriptions de bout), `fin`, gabarit 1 et §5 suivent ; `palindrome` sert
  enfin dans l'`apres` de `bouts-collants`.
- *Rien à l'écran avant la réponse.* `coupure` : la règle « entre G et A sur chaque brin » est donnée, la
  question porte sur la position relative, trois options de même forme. `defense` : virus dans le
  `reveal`. `galle` : colonne « une cellule de la galle », noyau sans emphase, tag après, options de même
  grain. `adn-t` ✗2, `transfert` ✗2, `modification` (✓ sans « transmet », ✗3), `code-commun` (renvoi dans
  l'indice, ✓ sur la suite d'acides aminés), `cible` (lignes par espèce), `v-etapes` (avant le schéma, sur
  `dessin:0`, six étapes alignées sur les six repères).
- *Conceptions (B5).* « Coupent n'importe où » affrontée dans `meme-enzyme` (un / deux / plusieurs
  morceaux) ; attribution à `bac-enzyme` retirée. Liste « conception → pari » au §5, une par pari.
- *B7.* Ajout de `sortir-gene` (étape 12) : le site BamHI dans la partie codante ; `GENE` en porte un.
- *Leurres sans erreur réelle remplacés* : `plasmide` ✗3, `appariement` ✗3, `ligase` (trois fonctions, nom
  dans l'`apres`), `palindrome` (trois séquences nues), `v-savoir` ✗2 (5′-TACGG-3′), `desarme` ✗3 (la
  conception de la bible), `bt` ✗2, `cible` ✗3, `bac-2-concl` ✗2 ; `selection` ✓ justifié ; `bac-p1-vf`
  justifié pour les trois ; faute d'accord de `bac-2` corrigée.
- *Décor retiré (B4, B8).* `bt` sans dates ni noms ; `insuline` réduit à « 1922 » et « 1978 », dates et
  firmes en fiche ; « au début des années 1980 » comme la bible.
- *Ordre.* `insuline` ouvre la partie 3 (le problème) ; 1978 devient la révélation de `code-commun` ;
  `trois-insulines` assume la déduction (gène humain + code commun) et se lit sur le tableau (3 > 1, ligne 3).
  Renvoi d'une ligne dans l'`apres` d'`adn-t` vers le fil rouge.
- *Cadre.* `graines` remplacé par `plante-entiere` ; `manger` marqué « pour aller plus loin » à l'écran,
  ✓ fondé sur la digestion et sourcé (FSANZ) ; mécanisme Cry en fiche ; énoncés construits du §6 à la forme
  « En vous basant sur… (x pt, indicatif) » ; « (0,25x4) pt » recopié ; §1.4 corrigé (poids Partie I
  comprise, SM-A et SM-B sourcées).
- *Seconde passe (même jour), pour tenir la règle « aucune lettre de séquence tapée » (en-tête, l. 11)
  jusqu'au bout.* `coupure` : « entre G et A » vient de `SITES` (`${X}`, `${Y}`), dans le texte et les `fb` ;
  `autre-enzyme` ✗1 : « quatre » vient de `bouts()` (`${N}`) ; `rappel` : « AATT » devient `${B}` ;
  `palindrome` ✗3 : le brin décalé est nommé (`decale(bas(FRAG_A), 1)`), `bas()` et `SITES` ajoutés aux
  outils. §5 : la conception de `defense` est réécrite pour coller à ses leurres (digérer, couper son
  chromosome ; « outils de laboratoire » n'était dans aucune option). §1.4 : lignes de `svt-sma.yaml`
  corrigées (89-169) ; SM-B relu dans `examen.yaml` l. 39-44.
- *Gabarits.* Gabarit 7 porté à 10 %, gabarit 2 ramené à 15 % ; gabarit 2 vérifie aussi le site du plasmide
  hors du gène de résistance ; gabarit 8 marque les termes non cités par le cadre ; chaque énoncé donne la
  séquence des sites.

**Ce que je n'ai pas suivi, et pourquoi.**
- `adn-t` ✗2 : le leurre proposé, « un signal qui ordonne une seule division », est contredit par la
  question elle-même (« se divise sans arrêt ») : leurre mort. Remplacé par « des gènes de division de
  bactérie : la cellule se divise comme une bactérie », compatible avec l'écran et porteur d'une erreur
  réelle (la cellule devenue bactérie).
- `manger` : la critique de fidélité proposait aussi de le ramener à une ligne de fiche. Je garde l'étape,
  marquée « pour aller plus loin » : B5 oblige à affronter chaque conception de la bible, et celle-ci y
  figure.
- `plante-entiere` : la critique de fidélité demandait de marquer ou supprimer `graines`. La question qui
  la remplace porte sur la modification génétique transmise (dans le cadre) ; seule sa prémisse, la
  régénération, est marquée « pour aller plus loin ».
- `meme-enzyme` sur `cellule` : rupture de scène gardée. Un anneau ne se dessine pas sur deux brins de
  lettres sans créer un dessin nouveau (§3.2 : aucune scène nouvelle) ; le retour à `coupe` pour
  `appariement` est le retour à la vue de la figure.
- `trois-insulines` : la ligne 3 du tableau n'affiche toujours pas « 0 différence » ; la déduction est
  écrite dans l'`apres`, parce que l'identité de séquence n'est lue que sur des sources secondaires (§9).
- `bac-p1-vf` : justification ajoutée aux trois options plutôt que retirée, car un vrai / faux nu n'aurait
  que deux options ; la forme d'examen nue s'affiche dans l'« Après ».
