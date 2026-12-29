# Spec v3 : la biométrie, étude quantitative de la variation (`svt/biometrie`)

> **Plan d'auteur, format allégé** (33 étapes, 7 gabarits) pour la leçon pilote `/pilote/biometrie`,
> filière **SM-A seulement**. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md).
> Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md). Fiche : bible **P3**
> (`docs/bible/04-svt.md` l. 1111-1180). Cadre : `docs/referentiel/svt-sma.yaml`, domaine 2, sous-domaine
> 2.1. **Aucun sujet de biométrie n'est transcrit** dans `docs/sujets/` (seuls
> `svt/expression-information-genetique.md` et `svt/meiose-fecondation-brassages.md` existent) : tout ce
> que ce plan dit des sujets vient de la bible et de `docs/bible/sources/verification-svt.md` §6, et porte
> « non vérifié » (§9.3). Les données de la leçon sont **inventées, dites « lot d'étude »** ; tout nombre
> affiché est **calculé** par `biometrie-outils.js` (les valeurs du §3.3 ont été vérifiées à la main pour ce
> plan et servent de test). L'auteur rédige les textes ; il ne décide ni l'ordre, ni les paris, ni les leurres.
> **Règle de ce plan** : tant que le corrigé RA 36F n'est pas lu, aucune question ne dépend du choix
> « bâtons ou histogramme » pour une variation discontinue (§9.3, §10 q. 3).

---

## 1. Périmètre

### 1.1 Capacités et connaissances (mot pour mot, `svt-sma.yaml`, p. 6)

| Id | Libellé | Où |
|---|---|---|
| `svt-sma 2.1.1` | Déterminer les caractéristiques de la variation continue et de la variation discontinue des caractères héréditaires à partir de l'étude d'exemples ; | parties 2, 6 ; gabarits 1, 5, 7 |
| `svt-sma 2.1.2` | Représenter graphiquement la variation continue et la variation discontinue ; | parties 3, 6 (`polygone-M`), 9 (`bac-2-polygone`) ; gabarit 2 |
| `svt-sma 2.1.3` | Calculer les paramètres de position et les paramètres de dispersion et déduire leurs significations statistiques ; | parties 3 à 6 (x̄ aux centres de classes), 9 ; gabarits 3, 4 |
| `svt-sma 2.1.4` | Déduire le rôle de la sélection artificielle dans l'amélioration du rendement de la productivité. | parties 7, 8 ; gabarits 6, 7 |

Connaissances (2.1, p. 6) : « Variation continue et variation discontinue des caractères héréditaires ; »,
« Population homogène et population hétérogène ; », « Paramètres de position et paramètres de dispersion et
leurs significations statistiques ; », « Notion de race pure (sélection efficace et sélection inefficace) ; »,
« Sélection artificielle. ». Prose p. 4 (notes de lecture du yaml, l. 175) : « Exploiter l'étude biométrique pour
déterminer les caractéristiques et les particularités du groupe (homogénéité ou hétérogénéité, lignée pure),
et construire la notion de sélection artificielle en mettant en évidence son efficacité dans la sélection des
races pures » ; « Utiliser la représentation graphique de la variation continue et de la variation discontinue
afin de mettre en évidence ces caractéristiques ». Matériel d'épreuve (p. 9) : « Une calculatrice non
programmable ; Du papier millimétré. » **Vocabulaire** : le cadre dit « race pure », la prose « lignée pure » et
« races pures » ; la leçon pose « lignée pure (race pure) » en synonymes (`deux-lignees`, fiche [[lignee-pure]],
`bac-p1`, gabarit 7).

### 1.2 Poids et forme

Domaine 2 = 50 % (`poids_page` 6) ; Partie I (5 pts) sur l'un des deux domaines, Partie II : 10 pts sur le
domaine absent de la Partie I, 5 pts sur le reste de l'autre (p. 8-9). Partie I SM-A (p. 9) : questions
« définir », QCM, vrai / faux, appariements. Formes connues **par la bible seulement** : SM-A 2026 N, Partie II
exercice 2, 5 pts (gousses de fève par plant : variation discontinue, moyenne, écart-type, intervalle, polygones
de fréquences à l'échelle imposée, unimodale ou bimodale, sélection efficace dans une population, inefficace
dans l'autre) ; SM-A 2024 R, Partie I (biométrie, contenu inconnu). Programme : second semestre, 12 h
(`10-premier-semestre.md`, P-SVT-SM p. 46).

### 1.3 Hors périmètre

`genetique-populations` (2.2 : population, pool génique, Hardy-Weinberg, facteurs de variation, espèce) est
écrite par une autre séance : **aucune** de ces notions ici, ni le mot « pool ». La mutation comme source de
variation héréditaire : non traitée (2.2.4). Médiane, quartiles, coefficient de variation : absents par défaut ;
**limite non tirée du cadre** (2.1.3 dit « paramètres de position et paramètres de dispersion », sans liste), à
confirmer sur RA 36F (§10 q. 2). Aucune donnée agricole réelle (rendements marocains, variétés de fève) : bible
P3 « [À VÉRIFIER] ». La fève du sujet 2026 n'est pas reprise : les lots de la leçon sont des haricots (geste de
Johannsen, données d'étude) et une « plante d'étude » sans nom.

Prérequis repris de `transmission` (vérifié : `transmission-moteur.js` l. 124, fiche [[lignee-pure]]) :
lignée pure, homozygote, génotype / phénotype. Prérequis de maths (moyenne pondérée) : testé en `v-savoir`.

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `johannsen`, pari).** En 1903, Johannsen sème les graines les plus lourdes d'un lot de
haricots ; l'élève refait le geste sur un **lot d'étude** : lot 64,7 cg en moyenne, graines semées 92,3 cg.
Il parie sur la moyenne des descendants. Révélation : **79,5 cg**, plus que le lot, moins que les graines
semées. Trois questions restent ouvertes (`apres`, en `fort`) : **comment résumer un lot de cent graines en
deux nombres ? pourquoi les descendants ne sont-ils pas aussi lourds que leurs parents ? en recommençant,
gagnerait-on encore ?**

**Le retour.** Question 1 : parties 3 à 5 (moyenne, écart-type), puis `polygone-M` (x̄ = 64,7 recalculé aux
centres des classes). Question 2 : `descendance` (les descendants reviennent à la moyenne de leur lignée :
l'excès des graines semées venait du milieu). Question 3 : `pari-lignee` et `legeres` (dans une lignée pure,
non). Fil rouge : « **un lot se décrit par où il se tient et combien il s'étale ; on ne sélectionne que ce qui
s'hérite** ».

---

## 3. La chaîne des idées, la figure-clé

1. Moyenne pondérée (prérequis) → 2. la variation existe dans une même variété ; elle varie **par sauts**
(valeurs isolées, comptées : **discontinue**) ou **sans sauts** (mesurée : **continue**) : la nature de la
variable, pas le nombre de ses valeurs ni leur arrondi → 3. les valeurs se répartissent en cloche autour d'un
centre (histoire, sans chiffre) → 4. tableau des effectifs, Σfᵢ ; une discontinue se représente valeur par
valeur (bâtons à l'écran ; le graphe attendu au bac reste à lire, §9.3), échelle → 5. la moyenne
x̄ = Σfᵢxᵢ / Σfᵢ → 6. le mode, distinct de la moyenne → 7. même moyenne, lots différents : l'étalement →
8. les écarts à x̄ se compensent (Σfᵢ(xᵢ − x̄) = 0), d'où le carré : variance V = Σfᵢ(xᵢ − x̄)² / Σfᵢ,
écart-type σ = √V → 9. l'intervalle [x̄ − σ ; x̄ + σ] : ici 13 gousses sur 20 ; petit σ, lot serré →
10. variation continue : classes, histogramme, polygone de fréquences aux **centres** des classes, classe
modale, x̄ calculée aux centres → 11. deux sommets (courbe **bimodale**) : un mélange, population
**hétérogène** ; un sommet (**unimodale**) : **homogène** → 12. sélectionner dans un mélange : la descendance
se décale (**efficace**), sans atteindre les graines semées, car une part de leur écart venait du milieu →
13. dans une **lignée pure (race pure)**, les écarts sont des **fluctuations** (milieu) : la sélection est
**inefficace** ; un décalage petit devant σ ne compte pas → 14. le rendement : sélectionner dans une
population hétérogène pour isoler la lignée pure la plus productive, puis la cultiver → 15. le bac.

**Figure-clé : « deux polygones superposés »** (étapes 14 à 23, 10 étapes, scène `poly`, un seul repère
« masse d'une graine (cg) / effectif », un changement par étape) :
`histo-M` (l'histogramme du lot de l'énigme apparaît ; Q : à quelle masse va le point d'une classe) ·
`polygone-M` (l'élève pose les points : le polygone naît ; x̄ aux centres) · `sommets` (les deux sommets
s'étiquettent ; bimodale) · `deux-lignees` (deux polygones en tirets, les deux lignées mêlées, avec leurs
moyennes 50 et 79,4) · `semences` (les classes 90 et 100 s'allument ; Q : quel calcul redonne 92,3) ·
`descendance` (le polygone G1 se superpose à MG ; **retour du pari 1** ; en fin de révélation, M et ses
composantes se grisent) · `pari-lignee` (la classe 100 de G1 s'allume ; **pari 2**) · `legeres` (la classe
allumée passe à 60 ; question) · `fluctuation` (une étiquette « même génotype ») · `efficace` (les deux couples
de polygones côte à côte).

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Deux sortes de variation | Variation | 2 |
| 3 | Représenter un lot | Graphe | 3 |
| 4 | Le centre | Moyenne | 2 |
| 5 | L'étalement | Écart-type | 4 (dont `rappel`) |
| 6 | Un lot, deux sommets | Sommets | 5 |
| 7 | Sélectionner | Sélection | 5 |
| 8 | Le rendement | Rendement | 1 |
| 9 | Au bac | Bac | 8 |
| 10 | Bilan | Bilan | 1 |

**33 étapes.** Ordre : 1 `v-savoir` V · 2 `johannsen` P · 3 `deux-variables` Q · 4 `quetelet` P ·
5 `effectif-total` Q · 6 `batons` Q · 7 `echelle` Q · 8 `moyenne-D` D+Q · 9 `mode-D` Q · 10 `meme-moyenne` Q ·
11 `variance-D` D+Q · **12 `rappel` V (12/33 = 36,4 %, A8)** · 13 `intervalle` Q · 14 `histo-M` Q ·
15 `polygone-M` M · 16 `sommets` Q · 17 `deux-lignees` – · 18 `semences` Q · 19 `descendance` Q ·
20 `pari-lignee` P · 21 `legeres` Q · 22 `fluctuation` Q · 23 `efficace` Q · 24 `rendement` Q · 25 `bac-geste` Q ·
26 `bac-tableau` D+Q · 27 `bac-conclure` Q · 28 `bac-2-moyenne` Q · 29 `bac-2-sigma` Q · 30 `bac-2-polygone` Q ·
31 `bac-2-selection` Q · 32 `bac-p1` Q · 33 `fin` –. Trois paris de prédiction (`johannsen`, `quetelet`,
`pari-lignee`) ; une manipulation (`polygone-M`) ; deux étapes sans action. A7 : plus longue suite sans action
notée = 1. Titres de parties neutres : « Un lot, deux sommets », jamais « population hétérogène ».

### 3.2 Les scènes (aucun type nouveau)

| Scène | Copiée de | Étapes |
|---|---|---|
| `poly` | `loi` (`radioactivite-scenes-b.js` l. 125-220 : `axes`, `courbe`, barres `barR`, accolade `br`, étiquettes posées par calcul) + séries superposées de `des` (même fichier, l. 35 : polylignes `bigs`) | 2, 4, 6, 7, 9, 10, 12 (repère vide), 13-24, 27, 30, 31, 32 (repère vide) |
| `table` | `table` (`dosage-scenes-c.js` l. 14-85 : grille, cases révélées une à une, `fx` surligne une case) | 5, 8, 11, 25, 26, 28, 29 |
| `end` | `end` (`genetique-humaine-scenes-c.js` l. 198) | 33 |
| contrôle `points` | `ctl:'etiq'` de `genetique-humaine-moteur.js` (l. 299 et son `CTL`) : toucher une cible, contrôle, indice si faux | 15 |

**`poly`.** Repère calculé (graduations de `axes`) ; jeux lus dans `outils` (`JEU.D`, `D2`, `M`, `ML`, `MG`,
`G1`, `G2`, `G3`, `E`, `F`). **Paramètres** : `jeu` (le jeu principal) ; `mode` (`batons` : un trait par
valeur ; `histo` : rectangles contigus sur les classes ; `aucun`) ; `poly` 0 → 1 (le polygone du jeu principal
se trace, points aux valeurs ou aux **centres** de classes) ; `pts` (points déjà posés, pour `polygone-M`) ;
`sup` (jeux superposés, polygone en `k-a`) ; `comp` (les deux composantes de M en tirets `k-dim`, avec leurs
repères de moyenne) ; `sel` (classes surlignées en `s-a`, « graines semées ») ; `moy` (repères verticaux
« x̄ = … » des jeux listés) ; `ecarts` (segments horizontaux de chaque bâton au repère x̄, copie des traits de
`br`, pour `meme-moyenne`) ; `sig` (accolade [x̄ − σ ; x̄ + σ] sous l'axe, copie de `br`, **première fois à
`intervalle`**) ; `som` (étiquettes des sommets) ; `ech` (légende d'échelle, texte par jeu : « 1 cm ↔ 2 gousses »
pour `D`, « 1 cm ↔ 2 plants » pour `F`) ; `cloche` (une cloche schématique, **sans graduation ni nombre**,
pour `quetelet`) ; `axe` (un seul axe gradué titré « lot d'étude : masse moyenne (cg) » et trois repères, pour
`johannsen`) ; `duo` (deux petits repères côte à côte, pour `efficace`) ; `dim` (jeux grisés) ; `tit`, `sub`.
Ordonnée : « effectif » partout ; le nom « polygone de fréquences » est gardé (terme rapporté du sujet 2026,
§9.3), la fiche dit « fréquence absolue = effectif ». **Caché jusqu'à la réponse** : `moy` (sauf repères déjà
révélés), `ecarts`, `sig`, `sup`, `comp`, `som`, et tout mot « homogène / hétérogène / unimodale / bimodale /
efficace / classe modale ». **390 px** : 8 classes au plus ; étiquettes de moyennes alternées haut / bas si
deux repères sont à moins de 40 px.

**`table`.** Colonnes `xᵢ`, `fᵢ`, `fᵢxᵢ`, `(xᵢ − x̄)²`, `fᵢ(xᵢ − x̄)²`, ligne « Σ » ; `cols` 0 → 5 (les colonnes
arrivent une à une), `sum` (ligne Σ), `q` (une case affichée « ? »), `fx` (case surlignée), `src` (« lot
d'étude, données inventées », ou la ligne de forme d'un sujet), `enonce` (une question de forme bac au-dessus
du tableau, pour `bac-geste`). Jusqu'à 8 lignes à 390 px.

### 3.3 Les jeux de données (inventés ; à recalculer par `outils`, valeurs vérifiées à la main)

| Jeu | Variable | Valeurs : effectifs | N | x̄ | Σfᵢ(xᵢ − x̄)² | V | σ | autres |
|---|---|---|---|---|---|---|---|---|
| `D` | graines par gousse | 3:1 · 4:3 · 5:6 · 6:4 · 7:3 · 8:2 · 9:1 | 20 | 5,75 (115/20) | 45,75 | 2,2875 | 1,51 | Σfᵢ(xᵢ − x̄) = 0 ; mode 5 ; [4,24 ; 7,26] : 13 sur 20 (65 %), bâtons 4 à 7 : 16, bâtons 5 et 6 : 10 ; Σxᵢ = 42 ; 42/7 = 6 ; 115/7 ≈ 16,43 ; √(45,75/7) ≈ 2,56 |
| `D2` | idem | 4:1 · 5:8 · 6:7 · 7:3 · 8:1 | 20 | 5,75 | 17,75 | 0,8875 | 0,94 | mode 5 : même N, x̄, mode que `D` |
| `M` | masse (cg), classes de 10, centres | 30:3 · 40:10 · 50:24 · 60:14 · 70:14 · 80:22 · 90:10 · 100:3 | 100 | 64,7 (6 470/100) | 30 891 | 308,91 | 17,58 | sommets 50 et 80 ; classe modale [45 ; 55[ ; cumul à 50 : 37 (gabarit 2) |
| `ML` / `MG` | composantes de M | ML 30:3 · 40:10 · 50:24 · 60:10 · 70:3 ; MG 60:4 · 70:11 · 80:22 · 90:10 · 100:3 | 50 / 50 | 50 / 79,4 | | | | ML + MG = M, classe par classe |
| semences | classes 90 et 100 de M | 90:10 · 100:3 | 13 | 92,3 (1 200/13) | | | | leurres : (90 + 100)/2 = 95 ; bornes hautes (95×10 + 105×3)/13 = 1 265/13 ≈ 97,3 |
| `G1` | descendants des semences | 60:7 · 70:23 · 80:44 · 90:20 · 100:6 | 100 | 79,5 | 9 475 | 94,75 | 9,73 | décalage + 14,8 (plus d'un σ) |
| `G2` | descendants des graines de 100 cg de G1 | 60:9 · 70:21 · 80:44 · 90:20 · 100:6 | 100 | 79,3 | 10 051 | 100,51 | 10,03 | décalage − 0,2 (2 % de σ de G1) |
| `G3` | descendants des graines de 60 cg de G1 | 60:7 · 70:23 · 80:43 · 90:21 · 100:6 | 100 | 79,6 | | | | **recalculé** : les légères donnent un peu plus que les lourdes, aucun « sens » à lire |
| `E` | gousses par plant (bac, exemple) | 14:2 · 15:5 · 16:9 · 17:14 · 18:10 · 19:6 · 20:4 | 50 | 17,18 (859/50) | 115,38 | 2,3076 | 1,52 | [15,66 ; 18,70] : 33 sur 50 (66 %) ; √(115,38/7) ≈ 4,06 |
| `F` | gousses par plant (bac, élève) | 8:1 · 9:2 · 10:5 · 11:8 · 12:5 · 13:3 · 14:1 | 25 | 11,08 (277/25) | 47,84 | 1,9136 | 1,38 | 277/7 ≈ 39,57 ; (8+14)/2 = 11 ; √(47,84/7) ≈ 2,61 ; point 12 à l'échelle 1 cm ↔ 2 plants : 2,5 cm (leurres 10 cm, 5 cm) ; descendants des plants à 13-14 : x̄ = 11,12 (donné), + 0,04 ≈ 3 % de σ |

Contraintes tenues : V et σ diffèrent à l'affichage (pas de V entre 0,8 et 1,25 dans une question σ / σ²) ;
mode ≠ x̄ ; chaque leurre calculé tombe sur une valeur fausse et distincte (B3) ; aucun leurre plus lourd que
toute graine du lot. Arrondis : x̄ et σ au centième, l'intervalle calculé sur les valeurs non arrondies
(question 7 du §10).

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

✓ juste ; ✗ leurre → conception (nommée au §5). **Avant** = l'écran ; **Caché → Après** = la révélation. Dans
chaque question, les trois options ont la même forme (« constat : raison », ou trois calculs, ou trois nombres).

### Parties 0 à 2

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ 3 : (3 × 2 + 1 × 6) / 4 · ✗ 4 : (2 + 6) / 2 (effectifs oubliés) · ✗ 2 : la valeur la plus fréquente (mode pris pour moyenne) | texte seul : « Trois plants portent 2 gousses, un plant en porte 6. Nombre moyen de gousses par plant ? » | `apres` : « chaque valeur compte autant de fois que son effectif » |
| `johannsen` P | « plus lourds que le lot, aussi lourds que les graines semées » · « plus lourds que le lot, moins que les graines semées » · « comme le lot : choisir ne change rien » | `poly`, `axe:1` : axe titré « lot d'étude : masse moyenne (cg) », deux repères « lot : 64,7 » et « graines semées : 92,3 » ; texte : « En 1903, Johannsen sème les graines les plus lourdes d'un lot de haricots. Refais son geste sur un lot d'étude. » Le tag « 1903 · Johannsen » est sur le texte, **jamais sur l'axe** | repère « descendants : 79,5 » ; `apres` : les trois questions du §2 |
| `deux-variables` Q | ✓ sans sauts : entre 52 et 53 cg, d'autres masses existent · ✗ sans sauts : elle prend beaucoup de valeurs différentes dans ce lot (nombre de valeurs) · ✗ par sauts : elle n'est notée qu'en cg entiers (arrondi pris pour nature) | texte : « Le nombre de graines d'une gousse varie par sauts : 5, 6, jamais 5,5. » ; « La masse d'une graine, notée au cg près, varie-t-elle par sauts ou sans sauts ? » ; aucun des mots « continue », « discontinue » | `apres` : « par sauts : variation **discontinue** ; sans sauts : variation **continue**. La raison compte autant que le mot. » ; fiches [[variation-discontinue]], [[variation-continue]] |
| `quetelet` P | « la plupart près du centre, de moins en moins vers les extrêmes » · « à peu près autant à chaque taille » · « deux groupes : les petits et les grands » | `poly`, repère vide, sans nombre ; tag « 1835 · Quetelet » ; texte : il mesure des milliers d'hommes | `cloche:1` (schéma, sans graduation) ; `apres` : « une forme en cloche, autour d'un centre, pour des individus d'une même population ; la partie 6 montre un lot qui ne suit pas cette forme. » Encadré « pour aller plus loin » : « l'homme moyen » [V]. **Aucun gabarit ne teste la cloche ni l'homme moyen** |

### Parties 3 à 5 (jeu `D`, puis `D2`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `effectif-total` Q | ✓ 20 = 1 + 3 + 6 + 4 + 3 + 2 + 1 · ✗ 7 = nombre de lignes (k pour Σf) · ✗ 42 = 3 + 4 + … + 9 (valeurs additionnées) | `table`, `D`, `cols:2` (xᵢ, fᵢ), `sum:0` ; « Combien de gousses ont été étudiées ? » | `sum:1` : Σfᵢ = 20, nommé « effectif total » |
| `batons` Q | ✓ aucune gousse ne peut porter 5,5 graines : les valeurs sont isolées · ✗ aucune gousse de ce lot n'en porte, par hasard : avec plus de gousses, le vide se comblerait (vide = hasard d'échantillon) · ✗ le caractère ne prend que 7 valeurs ici : ce petit nombre fait les vides (nombre de valeurs) | `poly`, `D`, `mode:'batons'` ; « Entre le bâton 5 et le bâton 6, rien. Que dit ce vide ? » | `apres` : « valeurs isolées : la variation discontinue se représente valeur par valeur ». **Aucune règle sur le type de graphe** (§10 q. 3) |
| `echelle` Q | ✓ 3 cm : 6 ÷ 2 · ✗ 12 cm : 6 × 2 (échelle multipliée) · ✗ 6 cm : 1 cm par gousse (échelle ignorée) | `ech:1` « 1 cm ↔ 2 gousses » ; « Le bâton de la valeur 5 (6 gousses) mesure ? » | le bâton coté « 3 cm » |
| `moyenne-D` D+Q | **D** : colonne fᵢxᵢ ; Σfᵢxᵢ = 115. **Q** ✓ 115 / 20 = 5,75 · ✗ 115 / 7 ≈ 16,43 (k pour Σf) · ✗ 42 / 7 = 6 (effectifs oubliés) | `table`, `cols:3` | la ligne « x̄ = 115 / 20 = 5,75 » sous le tableau |
| `mode-D` Q | ✓ 5 : six gousses en portent 5 · ✗ 6 : le plus grand effectif lu (valeur et effectif confondus) · ✗ 5,75 : la valeur moyenne, la plus typique du lot (mode = moyenne) | bâtons de `D`, repère x̄ = 5,75 (calculé à l'étape 8) ; « Quel nombre de graines par gousse est le plus fréquent ? » ; le mot « mode » n'apparaît pas | `som` sur le bâton 5 ; `apres` : « la valeur la plus fréquente : le **mode**, 5 ; ce n'est pas la moyenne, 5,75 » ; fiche [[mode]] |
| `meme-moyenne` Q | ✓ D est plus étalé : ses valeurs s'écartent plus de 5,75 · ✗ D est plus fourni : ses gousses montent jusqu'à 9 graines (étalé = plus fourni) · ✗ rien ne les distingue : même effectif, même moyenne (la position suffit) | `poly`, `D` et `D2` en bâtons côte à côte, `moy` des deux (5,75) ; « Qu'est-ce qui distingue ces deux lots ? » | `ecarts` sur les deux : segments horizontaux de chaque bâton à 5,75 ; `apres` : « même centre, étalements différents : il faut un second nombre ». Pas de `sig` |
| `variance-D` D+Q | **rédigée au §8.2** | | |
| `rappel` V (pause) | ✓ B est plus étalé ; les deux produisent autant en moyenne · ✗ B produit plus ; son écart-type est plus grand (σ grand = plants plus grands) · ✗ A et B sont pareils ; leur moyenne est la même (la position suffit) | texte de pause : « mi-parcours, le bon moment pour une pause » ; « Lot A : x̄ = 12, σ = 2. Lot B : x̄ = 12, σ = 5. » ; **aucun graphe** | `apres.html` : deux cloches schématiques, même centre, largeurs 2 et 5 |
| `intervalle` Q | ✓ 13 : bâtons 5 à 7 · ✗ 16 : bâtons 4 à 7 (bornes arrondies avant de compter) · ✗ 10 : bâtons 5 et 6 (borne décimale lue comme exclusive) | `poly`, `D`, `sig:0` ; texte : [x̄ − σ ; x̄ + σ] = [4,24 ; 7,26] ; « Combien de gousses y tombent ? » | `sig:1` (première accolade de la leçon), bâtons 5, 6, 7 surlignés : 6 + 4 + 3 = 13 (65 %) ; `apres` : « la majorité du lot est dans l'intervalle ; plus σ est petit, plus le lot est groupé autour de sa moyenne ». La proportion « attendue » et le lien σ / homogénéité : non affichés (§9.3) |

### Parties 6 et 7 : la figure-clé (jeux `M`, `G1` à `G3`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `histo-M` Q | **rédigée au §8.3** | | |
| `polygone-M` M | `ctl:'points'`, `need` : 7 points (le premier est posé) ; un toucher hors du milieu fait clignoter le milieu de la classe (indice : « au milieu de la classe ») | l'histogramme de M et le point de [45 ; 55[ | les segments se tracent ; `apres` : « x̄ = Σfᵢxᵢ / Σfᵢ, avec xᵢ au **centre** de chaque classe : 6 470 / 100 = 64,7 cg, la moyenne du lot de l'énigme » ; fiche [[polygone-de-frequences]] |
| `sommets` Q | ✓ deux groupes de graines mêlés, chacun autour de son sommet · ✗ un seul groupe, très étalé (deux sommets lus comme un grand σ) · ✗ un seul groupe que le milieu a coupé en deux (le milieu crée deux sommets) | le polygone de M, sans étiquette ; « Que dit la forme de ce polygone sur le lot ? » | `som` : « 50 cg » et « 80 cg » ; `apres` : « deux sommets : courbe **bimodale**, population **hétérogène** ; un sommet : courbe **unimodale**, population **homogène** » ; fiche [[population-heterogene]] |
| `deux-lignees` – | | | `comp:1` : ML et MG en tirets, repères « 50 » et « 79,4 » ; texte : « Ce lot d'étude a été formé en mêlant deux [[lignee-pure\|lignées pures (races pures)]], une légère et une lourde. » ML + MG = M, classe par classe. On le sait par la façon dont le lot a été formé, pas par les deux sommets |
| `semences` Q | ✓ (90 × 10 + 100 × 3) / 13 · ✗ (90 + 100) / 2 (effectifs oubliés) · ✗ (95 × 10 + 105 × 3) / 13 (bornes au lieu des centres) ; **options sans leur résultat** | `sel` [90, 100] ; texte : on sème ces 13 graines ; « Quel calcul redonne le 92,3 cg de l'énigme ? » | `moy` « semées : 92,3 » ; les 13 graines sont toutes sous la courbe MG |
| `descendance` Q | ✓ ils reviennent à la moyenne de leur lignée : l'excès des graines semées venait du milieu · ✗ la saison suivante a été moins bonne : un accident de culture (accident de culture) · ✗ ils gardent la moitié de l'excès de leurs parents : l'acquis s'hérite à moitié (l'acquis s'hérite à moitié) | MG en tirets avec « 79,4 » (depuis l'étape 17) ; `sup` [G1] apparaît avec `moy` « 79,5 » ; « Pourquoi 79,5, et non 92,3 ? » | G1 et MG coïncident (79,5 contre 79,4) ; puis M et ses composantes se grisent (dernier temps du `reveal`) ; fiche [[fluctuation]] ; `apres` : question 2 de l'énigme résolue |
| `pari-lignee` P | **rédigée au §8.1** | | |
| `legeres` Q | ✓ proche de 79,5 cg, comme la génération précédente · ✗ proche de 60 cg : des graines légères donnent des graines légères (le milieu s'hérite) · ✗ entre 60 et 79,5 cg : un peu plus légères (l'acquis s'hérite à moitié) | G1 seul, `sel` [60] ; « Et les graines de 60 cg de la même lignée ? » | `sup` [G3], `moy` 79,6 (un peu au-dessus de G2 : aucun sens à lire) ; source [S] (§9.1) |
| `fluctuation` Q | ✓ ses graines ont le même génotype : leurs écarts viennent du milieu · ✗ la sélection n'a pas duré assez : il faut plus de générations · ✗ ses graines sont toutes identiques : il n'y a rien à choisir (lignée pure = phénotypes identiques) | G1, G2, G3 superposés ; « Pourquoi la sélection est-elle sans effet ici ? » | étiquette « même génotype · écarts dus au milieu » ; `apres` : question 3 résolue |
| `efficace` Q | ✓ le polygone des descendants est décalé par rapport à celui de départ · ✗ le polygone des descendants est plus haut (hauteur prise pour décalage) · ✗ les descendants sont aussi lourds que les graines semées (critère trop strict) | `duo:1` : à gauche M et G1, à droite G1 et G2, sans légende ; « Sur un graphe, qu'est-ce qui signe une sélection efficace ? » | légendes « efficace : + 14,8 cg » et « inefficace : − 0,2 cg » ; `apres` : « compare le décalage à σ (≈ 9,7 cg ici) : + 14,8, plus d'un σ, compte ; − 0,2, 2 % de σ, ne compte pas. Un décalage petit devant σ ne compte pas. » ; fiche [[selection-artificielle]] |

### Partie 8 : le rendement

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `rendement` Q | ✓ sélectionner dans une population hétérogène jusqu'à isoler la lignée pure la plus productive, puis la semer · ✗ resélectionner chaque année les plus beaux plants de sa lignée pure (sélectionner améliore toujours) · ✗ bien nourrir ses plants : leurs graines donneront des plants plus productifs (l'acquis s'hérite) | `poly`, `duo` de l'étape précédente ; texte : un agriculteur veut plus de gousses par plant | `apres` : capacité 2.1.4 en une phrase ; aucun chiffre agricole |

### Partie 9 : au bac (B6), voir §6. Partie 10 : `fin` (scène `end`)

Cinq lignes : la nature de la variable (par sauts ou sans sauts) ; le polygone aux centres des classes ;
x̄ = Σfᵢxᵢ / Σfᵢ, σ = √V ; bimodale, hétérogène ; la sélection n'agit que sur ce qui s'hérite, et un décalage
petit devant σ ne compte pas. Paris rappelés : `johannsen`, `quetelet`, `pari-lignee`. Renvois (B7) : nombre
de valeurs, arrondi → gabarit 1 ; centres, échelle, effectif cumulé → gabarit 2 ; k pour Σf, mode pris pour
moyenne, centres de classes → gabarit 3 ; σ² pour σ → gabarit 4 ; deux sommets → gabarit 5 ; sélection
toujours efficace → gabarit 6 ; définitions, race pure → gabarit 7.

---

## 5. Conceptions erronées → étape et leurre (B5)

**Une conception par pari** (la révélation la réfute) : `johannsen` → « les descendants héritent toute la
masse des parents semés » ; `quetelet` → « la variation est sans forme (autant à chaque valeur) » ;
`pari-lignee` → « sélectionner les plus grosses graines améliore toujours ».

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Continue ou discontinue dépend du nombre de valeurs » | bible P3 | `deux-variables` (✗ 2), `batons` (✗ 3) |
| Une masse notée en entiers devient discontinue | ajoutée | `deux-variables` (✗ 3) |
| Le vide entre deux valeurs est un hasard d'échantillon | ajoutée | `batons` (✗ 2) |
| « Mode = moyenne » | bible P3 | `mode-D` (✗ 5,75), `v-savoir` (✗ 2) |
| Le mode est le plus grand effectif (valeur et effectif confondus) | ajoutée | `mode-D` (✗ 6) |
| Effectif total = somme des valeurs | ajoutée | `effectif-total` (✗ 42) |
| Un lot plus étalé est un lot plus fourni (forme sans σ de la suivante) | ajoutée | `meme-moyenne` (✗ 2) |
| « Écart-type grand = plantes plus grandes » | bible P3 | `rappel` (✗ 2) |
| La position suffit à décrire un lot | ajoutée | `meme-moyenne` (✗ 3), `rappel` (✗ 3) |
| Diviser par le nombre de valeurs k au lieu de Σfᵢ | demande | `effectif-total` (✗ 7), `moyenne-D` (✗ 2), `variance-D` (✗ 3), `bac-tableau` (✗ 3), `bac-2-moyenne` (✗ 2), `bac-2-sigma` (✗ 3) |
| Moyenne des valeurs, effectifs oubliés | ajoutée | `v-savoir` (✗ 4), `moyenne-D` (✗ 3), `semences` (✗ 2) |
| Moyenne = milieu des extrêmes | ajoutée | `bac-2-moyenne` (✗ 3) |
| σ² pris pour σ | demande | `variance-D` (✗ 2), `bac-tableau` (✗ 2), `bac-2-sigma` (✗ 2) |
| On arrondit les bornes de l'intervalle avant de compter | ajoutée | `intervalle` (✗ 16) |
| Une borne décimale exclut la valeur entière voisine | ajoutée | `intervalle` (✗ 10) |
| Piège de copie : polygone aux bornes des classes | bible P3 | `histo-M` (✗ 45, ✗ 55), `polygone-M` (indice), `semences` (✗ 3) |
| Hauteur d'un point = effectif cumulé | ajoutée | gabarit 2 seulement |
| Piège de copie : échelle non respectée | bible P3 | `echelle` (✗ 2, ✗ 3), `bac-2-polygone` (✗ 2, ✗ 3) |
| La variation est sans forme, ou en deux types | ajoutée | `quetelet` (pari) |
| Deux sommets = un lot homogène étalé ; le milieu crée deux sommets | ajoutée | `sommets` (✗ 2, ✗ 3) |
| Toute variation prouve un mélange ; un sommet prouve une lignée pure | ajoutée | `bac-conclure` (✗ 2, ✗ 3) |
| « Sélectionner les plus grosses graines améliore toujours » | bible P3 | `johannsen` (option « aussi lourds »), `pari-lignee` (pari, ✗ 2), `rendement` (✗ 2), `bac-p1` (✗ 2) |
| Les descendants héritent toute la masse des parents semés | ajoutée | `johannsen` (pari), `pari-lignee` (✗ 1) |
| Un écart de moyenne s'explique par un accident de culture | ajoutée | `descendance` (✗ 2) |
| Ce que fait le milieu s'hérite (en tout ou en partie) | ajoutée | `descendance` (✗ 3), `legeres` (✗ 2, ✗ 3), `rendement` (✗ 3) |
| « Une lignée pure a des individus tous identiques » | bible P3 | `fluctuation` (✗ 3), `bac-p1` (✗ 3) |
| La sélection échoue faute de générations | ajoutée | `fluctuation` (✗ 2) |
| Efficace = descendants aussi lourds que les semences ; polygone plus haut = efficace | ajoutée | `efficace` (✗ 3, ✗ 2) |
| Toute hausse de moyenne est une sélection efficace | ajoutée | `bac-2-selection` (✗ 2) |
| Les parents choisis tiennent lieu de descendants | ajoutée | `bac-2-selection` (✗ 3) |
| Calculer, ou tracer, avant d'identifier la variable | ajoutée | `bac-geste` (✗ 2, ✗ 3) |

---

## 6. Au bac (B6)

**Aucun sujet transcrit** : les deux exemples sont **de la forme** de SM-A 2026 N, exercice 2 (bible P3,
`verification-svt.md` §6), sur les jeux inventés `E` et `F` ; tout point porte « indicatif » ; aucune phrase
ne cite le corrigé (question 1 du §10). Le jour où SM-A 2026 N est transcrit, ses données remplacent `E`.

**L'exemple commenté (jeu `E`, gousses par plant, N = 50).**
- **`bac-geste`** Q · `table`, `E`, `cols:2`, `src` « forme du bac, données inventées » ; `enonce` affiché
  **avant** la question : « Le tableau donne le nombre de gousses par plant de 50 plants d'une même variété.
  Représente graphiquement cette variation, puis caractérise-la par ses paramètres. » Puis « Premier geste ? »
  ✓ « Nommer la variation : on compte des gousses, elle est discontinue ; le graphe et les calculs en
  dépendent » ✗ « Calculer x̄ et σ : des nombres d'abord, le graphe s'en déduit » (calculer avant de lire) ✗
  « Tracer le graphe : la question commence par “représente” » (tracer avant de nommer la variable). Indice :
  « Où places-tu les points : sur les valeurs, ou aux centres de classes ? » **Après** : la ligne de copie
  (forme indicative).
- **`bac-tableau`** D+Q · **D** : Σfᵢxᵢ = 859 ; x̄ = 17,18 ; Σfᵢ(xᵢ − x̄)² = 115,38. **Q** « σ ? » ✓ √(115,38 /
  50) ≈ 1,52 ✗ 115,38 / 50 ≈ 2,31 (σ² pour σ) ✗ √(115,38 / 7) ≈ 4,06 (k pour Σf). **Après** : V, σ,
  [15,66 ; 18,70], 33 plants sur 50.
- **`bac-conclure`** Q · `poly`, `E`, `mode:'aucun'`, `poly:1` (le **polygone**, forme rapportée du sujet) ;
  ✓ « courbe unimodale : population homogène » ✗ « les plants n'ont pas tous le même nombre de gousses :
  population hétérogène » ✗ « courbe unimodale : c'est une lignée pure, c'est prouvé ».

**Le second, que l'élève complète (jeu `F`, N = 25)** : quatre lignes de la copie, choisies.
- **`bac-2-moyenne`** Q ✓ 277 / 25 = 11,08 ✗ 277 / 7 ≈ 39,57 (k pour Σf) ✗ (8 + 14) / 2 = 11 (milieu des
  extrêmes).
- **`bac-2-sigma`** Q (le tableau donne Σfᵢ(xᵢ − x̄)² = 47,84) ✓ ≈ 1,38 ✗ ≈ 1,91 (σ² pour σ) ✗ ≈ 2,61 (k pour Σf).
- **`bac-2-polygone`** Q · `poly`, `F`, repère gradué vide, `ech` « 1 cm ↔ 2 plants » en ordonnée ; « Trace le
  polygone de F à l'échelle imposée. Le point de la valeur 12 (5 plants) se place à quelle hauteur ? » ✓ 2,5 cm
  ✗ 10 cm (échelle multipliée) ✗ 5 cm (échelle ignorée). **Après** : le polygone de F se trace, points sur
  les valeurs. La question ne dépend pas du type de graphe.
- **`bac-2-selection`** Q · descendants des plants à 13 et 14 gousses : x̄ = 11,12 ; `poly`, `sup` superposé.
  ✓ « inefficace : + 0,04, très petit devant σ ≈ 1,38 ; les polygones se superposent » ✗ « efficace : 11,12 >
  11,08 » (toute hausse) ✗ « efficace : les plants choisis avaient 13 et 14 gousses » (parents pris pour
  descendants). Renvoie au critère de `efficace`.

**Partie I, forme QCM (`bac-p1`)**, indicatif : « Choisis la proposition exacte. Dans une race pure (lignée
pure) : » ✓ « choisir les individus extrêmes ne déplace pas la moyenne de la descendance » ✗ « choisir les
individus extrêmes déplace toujours la moyenne de la descendance » ✗ « tous les individus ont le même
phénotype : il n'y a pas d'extrêmes ». Les formes « définir » et vrai / faux de la Partie I vont au gabarit 7.

---

## 7. Les exercices générés (`components/pilote/exercices/biometrie.js`)

Format de `transmission.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le gabarit
rejette tout tirage où deux options s'affichent pareil. Données toujours « inventées » ; variables tirées
dans une liste fermée sans espèce réelle chiffrée (graines par gousse, gousses par plant, pétales par fleur,
masse d'une graine, longueur d'un épi, hauteur d'une plante). Barèmes : « indicatif ». **Aucun gabarit ne
pose le choix bâtons / histogramme** tant que RA 36F n'est pas lu.

| # | id | Niveau | Capacité | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `nature-variation` | 1 | `svt-sma 2.1.1` | une variable de la liste ; pour une continue, valeurs affichées arrondies (« notée au cg près ») une fois sur deux ; options « constat : raison » | nombre de valeurs ; arrondi pris pour nature ; « dénombrable = continue » (inversion) |
| 2 | `representer` | 1-2 | `svt-sma 2.1.2` | discontinue : 5-8 valeurs entières, N ∈ {20, 25, 40, 50} ; continue : 6-8 classes de largeur 2, 5 ou 10 ; échelle « 1 cm ↔ k » avec k ∈ {1, 2, 5, 10} ; question tirée, **une coordonnée à la fois** : abscisse d'un point (centre de classe, ou valeur pour une discontinue), ordonnée d'un point (effectif), hauteur en cm à l'échelle | bornes au lieu des centres (gauche, droite) ; effectif cumulé ; échelle multipliée ; échelle ignorée |
| 3 | `position` | 1-2 | `svt-sma 2.1.3` | tableau de 5-8 valeurs, N ∈ {20, 25, 40, 50, 100} ; ou **variable continue en classes, xᵢ = centre de classe** (6-8 classes) ; **rejet** si mode = x̄ au centième ; question : mode (ou classe modale), Σfᵢ, x̄ | k pour Σf ; effectifs oubliés ; mode pris pour moyenne ; valeur et effectif confondus ; bornes au lieu des centres |
| 4 | `dispersion` | 2-3 | `svt-sma 2.1.3` | même tirage ; **rejet** si 0,8 ≤ V ≤ 1,25 ; l'élève choisit la ligne V, puis σ, puis l'intervalle ; niveau 3 : compter les individus de l'intervalle, et comparer deux lots de même x̄ (« le plus groupé ») ; aucune proportion « attendue » tant que §9.3 n'est pas levé | σ² pour σ ; k pour Σf ; Σ(xᵢ − x̄)² sans fᵢ ; intervalle x̄ ± V ; bornes arrondies avant de compter ; « l'intervalle contient tout le lot » |
| 5 | `homogeneite` | 2 | `svt-sma 2.1.1`, `2.1.2` | polygone calculé : une composante (homogène) ou deux composantes (poids 0,3 à 0,7, centres séparés d'au moins 3 σ de composante) ; **contrainte** : à deux composantes, deux maxima locaux et un creux ≤ 0,8 × le plus petit sommet ; vocabulaire des options : unimodale / bimodale, classe modale, homogène / hétérogène | deux sommets lus comme un grand σ ; le milieu crée deux sommets ; toute variation = mélange ; un sommet = lignée pure prouvée |
| 6 | `selection` | 2-3 | `svt-sma 2.1.4` (avec 2.1.1) | population de départ tirée (lignée pure ou mélange de deux lignées) ; classes extrêmes sélectionnées (haut ou bas) ; descendants calculés : lignée pure → même loi que la lignée, écart de moyenne < 0,1 σ, de signe tiré au hasard ; mélange → loi de la composante dominante dans les classes choisies, décalage ≥ 1 σ ; questions : efficace ou non, puis la justification (décalage comparé à σ), puis (niveau 3) la conduite pour le rendement | toute hausse = efficace ; descendants = parents semés ; lignée pure = individus identiques ; l'acquis s'hérite ; sélectionner améliore toujours |
| 7 | `partie-1` | 1 | `svt-sma 2.1.1`, `2.1.4` | une notion tirée : variation discontinue, variation continue, lignée (race) pure, population homogène / hétérogène, sélection efficace / inefficace, fluctuation ; forme tirée : définir (choisir la définition parmi trois), vrai / faux justifié, QCM ; barème « indicatif » | nombre de valeurs ; lignée pure = individus identiques ; sélectionner améliore toujours ; l'acquis s'hérite |

Chaque gabarit déclare `sujet` (B7) ; aucun ne teste la médiane, la cloche de Quetelet, ni la génétique des
populations.

---

## 8. Trois étapes rédigées en exemple

### 8.1 `pari-lignee` (la figure-clé, pari 2)

```js
{ cle: "pari-lignee", beat: 7, scene: "poly", sujet: "la sélection dans une lignée pure",
  set: P({ jeu: "G1", mode: "aucun", poly: 1, sup: [], comp: 0, sel: [100], moy: ["G1"], dim: ["M"] }),
  text: ["Ces descendants appartiennent tous à la lignée lourde : une [[lignee-pure|lignée pure]], le haricot s’autoféconde.",
    `On recommence : on sème leurs graines les plus lourdes, celles de ${fr(100)} cg.`,
    { t: "Que deviendra la masse moyenne de leurs descendants ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { sup: ["G2"] }, d: 900 }, { p: { moy: ["G1", "G2"] }, d: 500 }],
    apres: { html: `Descendants : ${fr(MOY.G2)} cg, génération précédente : ${fr(MOY.G1)} cg. Les polygones se superposent : choisir n’a rien changé.` },
    ...BET([
    [`proche de ${fr(100)} cg, la masse des graines semées`,
     "Tu as supposé que toute la masse des parents se transmet. Ici leurs descendants reviennent à la moyenne de la génération précédente."],
    [`nettement au-dessus de ${fr(MOY.G1)} cg : choisir les lourdes a déjà marché`,
     "Tu as reconduit le premier résultat. Dans le lot mélangé, on triait deux lignées ; ici il n’y en a qu’une."],
    [`proche de ${fr(MOY.G1)} cg, la moyenne de la génération précédente`,
     "Oui. Dans une lignée pure, une graine plus lourde ne l’est que par son milieu : ses descendants n’en héritent pas."]]) } }
```
Avant : G1 seul, la classe 100 surlignée, le repère « 79,5 » ; aucun mot « efficace » ni « inefficace ». Le
passage de M à G1 (M grisé, composantes retirées) a lieu **dans le dernier temps de la révélation de
`descendance`**, après sa réponse ; par rapport à l'écran qui clôt `descendance`, `pari-lignee` ne change
qu'une chose : la classe allumée (90 et 100 de M → 100 de G1). La révélation superpose G2 (79,3). Les trois
options ont la même forme (« estimation, raison ») ; aucune ne reprend le mot « lignée » du texte.

### 8.2 `variance-D` (le calcul ligne à ligne, B3)

```js
{ cle: "variance-D", beat: 5, scene: "table", sujet: "la variance et l’écart-type",
  set: T({ jeu: "D", cols: 3, sum: 1, fx: -1 }),
  text: ["Pour mesurer l’étalement, pars de l’écart de chaque valeur à la moyenne, xᵢ − x̄.",
    "On veut un nombre par gousse, exprimé en graines comme les valeurs.",
    { t: "Quel calcul mesure l’étalement du lot D ?", fort: true }],
  deriv: [
    { tex: "\\sum f_i(x_i-\\bar x)=115-20\\times 5{,}75=0", alt: "Σ fᵢ(xᵢ − x̄) = 115 − 20 × 5,75 = 0", r: "les écarts se compensent toujours : on les élève au carré, tous deviennent positifs" },
    { tex: "(x_i-\\bar x)^2:\\ (3-5{,}75)^2=7{,}5625\\ \\dots", alt: "(xᵢ − x̄)² : (3 − 5,75)² = 7,5625 …", r: "une colonne de plus", p: { cols: 4 } },
    { tex: "\\sum f_i(x_i-\\bar x)^2=45{,}75", alt: "Σ fᵢ(xᵢ − x̄)² = 45,75", r: "chaque carré compté autant de fois que son effectif", p: { cols: 5 } }],
  verifie: { ...VF([
    ["√(45,75 / 20) ≈ 1,51", true, "Oui : la moyenne des carrés par gousse, puis sa racine pour revenir en graines."],
    ["45,75 / 20 ≈ 2,29", false, "Tu t’es arrêté à la moyenne des carrés : elle est en graines au carré. Prends sa racine.", "Dans quelle unité est ce nombre ?"],
    ["√(45,75 / 7) ≈ 2,56", false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, Σfᵢ = 20.", "Combien de gousses compte le lot ?"]]),
    apres: { html: "45,75 / 20 = 2,2875 : c’est la [[variance]] V. Sa racine, σ ≈ 1,51 graine, est l’[[ecart-type|écart-type]]. Pour le lot D2, σ ≈ 0,94 : D est bien le plus étalé." } } }
```
(La forme `verifie` est celle de `noyau.js` ; si l'auteur préfère un `pari` à bonne réponse, même contenu.)
Avant : le tableau de `moyenne-D` (trois colonnes, ligne Σ) ; les deux colonnes nouvelles arrivent avec les
lignes de `deriv`, qui s'arrêtent à Σfᵢ(xᵢ − x̄)² = 45,75 : ni V ni σ n'est affiché avant la question. Les
mots « variance » et « écart-type » n'arrivent que dans `apres`. Les valeurs viennent de `outils` (`fr`),
jamais tapées.

### 8.3 `histo-M` (le point du polygone)

```js
{ cle: "histo-M", beat: 6, scene: "poly", sujet: "le polygone de fréquences d’une variation continue",
  set: P({ jeu: "M", mode: "histo", poly: 0, pts: [], sup: [], comp: 0, sel: [], moy: [] }),
  text: ["Reviens aux cent graines du lot de l’énigme : pesées, puis rangées en classes de 10 cg.",
    "Le [[polygone-de-frequences|polygone de fréquences]] relie un point par classe, à la hauteur de son effectif.",
    { t: "À quelle masse places-tu le point de la classe [45 ; 55[ ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { pts: [50] }, d: 600 }],
    apres: { html: "La classe la plus peuplée, [45 ; 55[ avec 24 graines, est la [[classe-modale|classe modale]]." },
    ...VF([
    ["en 50 cg", true, "Oui : la classe est représentée par la masse qui est en son milieu."],
    ["en 45 cg", false, "Tu as placé le point sur la borne gauche. Le point représente toute la classe : il va en son milieu.", "Quelle masse représente le mieux les graines de 45 à 55 cg ?"],
    ["en 55 cg", false, "Tu as placé le point sur la borne droite, qui ouvre déjà la classe suivante. Le point va au milieu de la classe.", "Quelle masse représente le mieux les graines de 45 à 55 cg ?"]]) } }
```
Avant : l'histogramme de M (8 rectangles, effectifs lisibles au-dessus), axe « masse (cg) », ordonnée
« effectif », titre « Le lot de l'énigme », sous-titre « 100 graines, classes de 10 cg » ; ni polygone, ni
sommet, ni moyenne. Rien ne dit « deux groupes ». Seule l'abscisse est demandée ; l'erreur d'effectif cumulé
est travaillée au gabarit 2.

---

## 9. Histoire, sources, à vérifier

### 9.1 Histoire (2 places, chacune un pari)

1. **Johannsen, 1903** (`johannsen`, `pari-lignee`, `legeres`). [V] ses expériences de « pure line » datent de
   1903, sur le haricot commun autofertile ([Wilhelm Johannsen](https://en.wikipedia.org/wiki/Wilhelm_Johannsen),
   relu le 2026-12-12). [S] « chose the lightest and the heaviest seeds of the phenotype-variations of pure
   lines … » sans changement de la masse moyenne ; « A selection within pure lines is thus without effect »
   ([Botany online, Hambourg](https://www-archiv.fdm.uni-hamburg.de/b-online/e13/13.htm)) ; la sélection dans
   la population mélangée de départ, elle, sépare des lignées ([S] [Carr, Memorial University](https://www.mun.ca/biology/scarr/Johannsen_bean_experiment.html)).
   **Affiché** : la date, le haricot, le geste (semer les plus lourdes, les plus légères), le résultat
   qualitatif. **Jamais affiché comme mesure de Johannsen** : 64,7, 92,3, 79,5 (lot d'étude, écrit sur l'axe
   dès l'état Avant ; le tag de date est sur le texte, pas sur l'axe). Les mots génotype et phénotype (1909,
   [V] même page) vont dans la fiche [[lignee-pure]], hors du fil (B8).
2. **Quetelet, 1835** (`quetelet`). [V] « l'homme moyen », caractérisé par les moyennes de variables « that
   follow a normal distribution » ; « human traits were distributed according to a normal curve »
   ([Adolphe Quetelet](https://en.wikipedia.org/wiki/Adolphe_Quetelet), relu le 2026-12-12). Aucun nombre
   (les mesures de soldats écossais souvent citées ne sont **pas** sur cette page : non affichées).
   Enrichissement « pour aller plus loin » : hors cadre, testé par aucun gabarit.

Non retenu : Galton (1886, [V] « extreme characteristics … are not passed on completely to their offspring »,
[Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean)) : il éclaire le
pari 1, mais sur des tailles humaines où milieu et mélange ne se séparent pas ; une quatrième place serait du
décor.

### 9.2 Sources du cadre

`svt-sma.yaml` (relu sur scans le 2026-10-22) : capacités 2.1.1-2.1.4, connaissances, prose p. 4 (l. 175),
matériel p. 9. Bible P3. `verification-svt.md` §6 (SM-A 2026 N, II-2).

### 9.3 Ce qui n'est pas vérifié (rien de ceci n'est affiché comme fait)

- **SM-A 2026 N, exercice 2** (sujet NS 36F, corrigé RA 36F) : connu par la bible et `verification-svt.md`
  seulement. Questions décrites au §1.2 et §6 (calculer x̄ et σ, tracer histogramme / polygone à l'échelle,
  unimodale ou bimodale, fluctuation contre variation héréditaire, sélection efficace ou non) : **forme non
  vérifiée**. Barème « 1,25 pt dont 0,5 pour l'échelle », la justification « la variable ne peut prendre que
  des valeurs entières », x̄ = 25,608, σ = 1,76 : non lus. **Incohérence à lever** : 25,608 ± 1,76 donne
  [23,848 ; 27,368], et le corrigé (selon la bible) écrit [23,84 ; 27,36], ce qui correspond à x̄ arrondi à
  25,6 ou à une troncature.
- **SM-A 2024 R, Partie I** : contenu inconnu ; de plus `01-programme-bac-maroc.md` §3.8 dit « 2024 R » mais sa
  source S-S3 est listée comme « SVT SM-A 2024 N (NS 36F) » (l. 741).
- **Le graphe attendu pour une discontinue** (bâtons, histogramme ou polygone sur les valeurs), le tracé du
  polygone (fermé ou non sur l'axe), l'ordonnée (effectif ou fréquence relative), le nom « polygone de
  fréquences » pour une ordonnée en effectifs. En attendant, aucune question ne dépend du type de graphe.
- **La notation** : Σfᵢ ou n (N) pour l'effectif total, fᵢ ou nᵢ ; à aligner sur RA 36F (ligne Σ de `table`,
  texte de `variance-D`).
- La variance divisée par N (et non N − 1) ; la place de la médiane dans « paramètres de position ».
- La « signification statistique » attendue de l'intervalle (le « environ 68 % » d'une loi normale n'est pas
  affiché tant qu'une source n'est pas relue ; la leçon affiche le compte calculé, 13 sur 20). Le lien
  « σ faible : indice d'homogénéité » : **absent de la prose p. 4** (relue, `svt-sma.yaml` l. 175 : elle dit
  seulement « homogénéité ou hétérogénéité ») ; la leçon n'affiche que « petit σ, lot groupé autour de sa
  moyenne », qui découle de la définition.
- Le critère « un décalage petit devant σ ne compte pas » (`efficace`, `bac-2-selection`, gabarit 6) : règle de
  lecture de la leçon, **non lue sur un corrigé** ; la formulation attendue (« polygones superposés / décalés »,
  ou un test sur les moyennes) est à lire sur RA 36F.
- La règle « une courbe unimodale = population homogène » : convention des cours, à confirmer sur un corrigé ;
  un mélange peut n'avoir qu'un sommet.
- Que Johannsen ait observé, dans le lot mélangé, des descendants **moins lourds que les graines semées** : non
  lu ; la leçon ne le lui attribue pas (le chiffre est celui du lot d'étude).
- Le niveau de statistiques acquis en maths au tronc commun (bible P3, « [À VÉRIFIER] »).

---

## 10. Questions au propriétaire (chacune avec son choix par défaut, recommandé)

1. **Partie Bac sans sujet transcrit.** Par défaut : la leçon se construit avec `E` et `F` « forme du bac,
   données inventées, barème indicatif », et la transcription de SM-A 2026 N (NS 36F + RA 36F) est mise dans la
   file d'Antigravity par celui qui fusionne ce plan, avec ces points de lecture : graphe d'une discontinue,
   notation de l'effectif, signification de l'intervalle, critère de sélection efficace, médiane. À son arrivée,
   `E` est remplacé par les données du sujet. **Recommandé : ce défaut** (B6 tenu sur la forme, rien d'inventé
   présenté comme réel).
2. **Médiane.** Par défaut : absente des étapes et des gabarits ; une ligne dans la fiche [[moyenne]] ; ajoutée
   si un corrigé la demande. Limite non tirée du cadre. Recommandé.
3. **Graphe d'une variation discontinue.** Par défaut : la leçon **montre** des bâtons puis, au bac, le
   polygone sur les valeurs (forme rapportée du sujet 2026), mais **ne pose aucune question** dont la réponse
   dépend du type de graphe ; règle fixée à la lecture de RA 36F. Recommandé.
4. **« Unimodale = homogène ».** Par défaut : enseignée comme critère du bac (`sommets`, `bac-conclure`,
   gabarit 5), avec la nuance « un mélange peut avoir un seul sommet » dans la fiche [[population-heterogene]]
   seulement. Recommandé.
5. **Variance sur N.** Par défaut : V = Σfᵢ(xᵢ − x̄)² / Σfᵢ partout (bible P3) ; jamais N − 1. Recommandé.
6. **Quetelet.** Par défaut : gardé (deuxième place d'histoire, pari sur la forme, contenu historique en
   « pour aller plus loin ») ; retiré si la relecture le juge décoratif, la leçon passe alors à 32 étapes (le
   `rappel` reste entre 30 et 70 %). Recommandé : garder.
7. **Arrondis.** Par défaut : x̄ et σ au centième, l'intervalle calculé sur les valeurs non arrondies ; les
   exercices acceptent ± 0,01 sur l'intervalle (écart du corrigé 2026, §9.3). Recommandé.
8. **Contrôle `points`** (copie de `etiq`, propre au moteur de la leçon ; pas un type de scène nouveau). Par
   défaut : accepté. Recommandé ; sinon `polygone-M` devient une question à trois options (perte : la
   manipulation qui porte l'idée, §4 de la règle 07).

---

## 11. Critiques traitées

**Arbitrage.** Pédagogie (« aucune question bâtons / histogramme ») et fidélité (« faire tracer le polygone au
bac ») se rejoignent une fois le cadre lu : 2.1.2 (p. 6) ne fixe pas le type de graphe, donc aucune question ne
dépend de ce choix, et la seule question de tracé ajoutée (`bac-2-polygone`) porte sur la hauteur à l'échelle,
vraie pour tout graphe.

**Changé.**
- Bâtons / histogramme : `batons` interroge le vide entre deux valeurs, sans règle de graphe ; leurre retiré de
  `bac-geste` et du gabarit 2, question « type de graphe » retirée du gabarit 2 ; §10 q. 3 réécrite.
- `variance-D` : `deriv` s'arrête à 45,75 et commence par Σfᵢ(xᵢ − x̄) = 0 (pourquoi le carré) ; trois options
  de même forme ; V et σ nommés dans `apres`.
- `descendance` : 79,4 (MG) visible depuis `deux-lignees` ; bonne option « reviennent à la moyenne de leur
  lignée » ; options de même forme.
- `semences` : trois expressions sans résultat ; le leurre « 600 cg » remplacé par les bornes (≈ 97,3).
- `mode-D` placé après `moyenne-D`, question sans le mot « mode ».
- `deux-variables` : une seule variable, « par sauts / sans sauts », noms dans `apres` ; deux options « sans
  sauts » pour casser l'option à part.
- `sommets` : options sans « homogène » ; bimodale / unimodale et homogène / hétérogène dans `apres`.
- `histo-M` : abscisse seule (50 / 45 / 55), sans « centre » ni « borne » ; « lot de l'énigme » ; classe modale
  nommée ; effectif cumulé déplacé au gabarit 2.
- `meme-moyenne` : révélation par `ecarts`, plus de `sig` ; la conception σ comptée seulement à `rappel`.
- `intervalle` : leurres de comptage (16, 10) ; « majorité » dans `apres` ; première accolade `sig`.
- `G3` recalculé à 79,6 (au-dessus de G2) : plus aucun sens à lire.
- `pari-lignee` : leurre 2 « nettement au-dessus … a déjà marché » ; bonne option sans « lignée » ; note sur le
  changement unique réécrite (le passage M → G1 est déplacé à la fin de `descendance`).
- `rappel` : lots A et B ; options « X ; Y ».
- `bac-geste` : question de forme bac affichée avant ; chaque option justifiée.
- `efficace` : critère « décalage petit devant σ » dans `apres` ; `bac-2-selection` y renvoie.
- `johannsen` : « lot d'étude » sur l'axe dès l'état Avant, tag de date sur le texte.
- `deux-lignees` : « formé en mêlant deux lignées pures », et « race pure » en synonyme.
- `effectif-total` : trois calculs de même forme. `echelle` : « gousses » partout pour `D`.
- Fidélité : `bac-2-polygone` ajouté (2.1.2 au bac, 33 étapes, `rappel` à 36,4 %) ; `bac-conclure` sur le
  polygone, sans « valeurs serrées » ; x̄ aux centres de classes (`polygone-M`, gabarit 3, M avec V et σ au
  §3.3) ; `bac-p1` en QCM avec « race pure », gabarit 7 pour « définir » et vrai / faux ; médiane dite « limite
  non tirée du cadre » ; notation n / Σfᵢ en §9.3 ; Quetelet étiqueté « pour aller plus loin », hors gabarits.

**Non suivi, ou suivi en partie.**
- Phrase « σ faible : indice d'homogénéité » présentée comme sourcée par la prose p. 4 : la prose relue ne la
  contient pas ; seule la lecture « petit σ, lot groupé » est affichée, le reste va en §9.3.
- File d'Antigravity : non modifiée (consigne : aucun autre fichier) ; les points à lire sur RA 36F sont listés
  en §10 q. 1 pour celui qui fusionne.
- Leurre d'abscisse dans `bac-2-polygone` : non ajouté ; pour une discontinue, le point est sur la valeur, et
  demander deux coordonnées recréerait la faille d'intersection relevée sur `histo-M`. L'abscisse est travaillée
  à `histo-M` et au gabarit 2.
- Bonne option « comme leurs parents » proposée pour `pari-lignee` : remplacée par « la génération
  précédente », car les parents de ces descendants sont les graines de 100 cg.
- Une étape « Définir » dans la leçon : placée au gabarit 7 pour ne pas allonger la partie Bac.
- (À discuter) Fondre `legeres` dans `pari-lignee` : non ; avec `G3` recalculé, `legeres` affronte seule
  « l'acquis s'hérite à moitié » dans l'autre sens.
- (À discuter) Déplacer `rappel` après `intervalle` : non ; la conception « σ grand = plants plus grands » n'y
  est plus affrontée qu'à `rappel`, qui doit suivre la définition de σ.
- (À discuter) Aligner la notation sur le corrigé : reporté à la lecture de RA 36F (§9.3).
