# Spec v3 : la biométrie, étude quantitative de la variation (`svt/biometrie`)

> **Plan d'auteur, format allégé** (32 étapes, 6 gabarits) pour la leçon pilote `/pilote/biometrie`,
> filière **SM-A seulement**. Règles : [`07`](../07-regles-du-format.md), [`08`](../08-kit-de-lecon.md).
> Modèle de forme : [`genetique-humaine.md`](genetique-humaine.md). Fiche : bible **P3**
> (`docs/bible/04-svt.md` l. 1111-1180). Cadre : `docs/referentiel/svt-sma.yaml`, domaine 2, sous-domaine
> 2.1. **Aucun sujet de biométrie n'est transcrit** dans `docs/sujets/` (seuls
> `svt/expression-information-genetique.md` et `svt/meiose-fecondation-brassages.md` existent) : tout ce
> que ce plan dit des sujets vient de la bible et de `docs/bible/sources/verification-svt.md` §6, et porte
> « non vérifié » (§9.3). Les données de la leçon sont **inventées, dites « lot d'étude »** ; tout nombre
> affiché est **calculé** par `biometrie-outils.js` (les valeurs du §3.3 ont été vérifiées à la main pour ce
> plan et servent de test). L'auteur rédige les textes ; il ne décide ni l'ordre, ni les paris, ni les leurres.

---

## 1. Périmètre

### 1.1 Capacités et connaissances (mot pour mot, `svt-sma.yaml`, p. 6)

| Id | Libellé | Où |
|---|---|---|
| `svt-sma 2.1.1` | Déterminer les caractéristiques de la variation continue et de la variation discontinue des caractères héréditaires à partir de l'étude d'exemples ; | parties 2, 6 ; gabarits 1, 5 |
| `svt-sma 2.1.2` | Représenter graphiquement la variation continue et la variation discontinue ; | parties 3, 6 (`polygone-M`, M) ; gabarit 2 |
| `svt-sma 2.1.3` | Calculer les paramètres de position et les paramètres de dispersion et déduire leurs significations statistiques ; | parties 3 à 5, 9 ; gabarits 3, 4 |
| `svt-sma 2.1.4` | Déduire le rôle de la sélection artificielle dans l'amélioration du rendement de la productivité. | parties 7, 8 ; gabarit 6 |

Connaissances (2.1, p. 6) : « Variation continue et variation discontinue des caractères héréditaires ; »,
« Population homogène et population hétérogène ; », « Paramètres de position et paramètres de dispersion et
leurs significations statistiques ; », « Notion de race pure (sélection efficace et sélection inefficace) ; »,
« Sélection artificielle. ». Prose p. 4 (notes de lecture du yaml) : « Exploiter l'étude biométrique pour
déterminer les caractéristiques et les particularités du groupe (homogénéité ou hétérogénéité, lignée pure),
et construire la notion de sélection artificielle en mettant en évidence son efficacité dans la sélection des
races pures » ; « Utiliser la représentation graphique de la variation continue et de la variation discontinue
afin de mettre en évidence ces caractéristiques ». Matériel d'épreuve (p. 9) : « Une calculatrice non
programmable ; Du papier millimétré. »

### 1.2 Poids et forme

Domaine 2 = 50 % (`poids_page` 6) ; Partie I (5 pts) sur l'un des deux domaines, Partie II : 10 pts sur le
domaine absent de la Partie I, 5 pts sur le reste de l'autre (p. 8-9). Formes connues **par la bible
seulement** : SM-A 2026 N, Partie II exercice 2, 5 pts (gousses de fève par plant : variation discontinue,
moyenne, écart-type, intervalle, polygones à l'échelle imposée, sélection efficace dans une population,
inefficace dans l'autre) ; SM-A 2024 R, Partie I (biométrie, contenu inconnu). Programme : second semestre,
12 h (`10-premier-semestre.md`, P-SVT-SM p. 46).

### 1.3 Hors périmètre

`genetique-populations` (2.2 : population, pool génique, Hardy-Weinberg, facteurs de variation, espèce) est
écrite par une autre séance : **aucune** de ces notions ici, ni le mot « pool ». La mutation comme source de
variation héréditaire : non traitée (2.2.4). Médiane, quartiles, coefficient de variation : non (question 2
du §10). Aucune donnée agricole réelle (rendements marocains, variétés de fève) : bible P3 « [À VÉRIFIER] ».
La fève du sujet 2026 n'est pas reprise : les lots de la leçon sont des haricots (Johannsen) et une
« plante d'étude » sans nom.

Prérequis repris de `transmission` (vérifié : `transmission-moteur.js` l. 124, fiche [[lignee-pure]]) :
lignée pure, homozygote, génotype / phénotype. Prérequis de maths (moyenne pondérée) : testé en `v-savoir`.

---

## 2. L'énigme et son retour

**L'énigme (partie 1, `johannsen`, pari).** 1903 : Johannsen sème les graines les plus lourdes d'un lot de
haricots. Lot : 64,7 cg en moyenne ; graines semées : 92,3 cg. L'élève parie sur la moyenne des descendants.
Révélation (lot d'étude) : **79,5 cg**, plus que le lot, moins que les graines semées. Trois questions restent
ouvertes (`apres`, en `fort`) : **comment résumer un lot de cent graines en deux nombres ? pourquoi les
descendants ne sont-ils pas aussi lourds que leurs parents ? en recommençant, gagnerait-on encore ?**

**Le retour.** Question 1 : parties 3 à 5 (moyenne, écart-type). Question 2 : `descendance` (l'excès de masse
des graines semées sur leur lignée venait du milieu). Question 3 : `pari-lignee` et `legeres` (dans une
lignée pure, non). Fil rouge : « **un lot se décrit par où il se tient et combien il s'étale ; on ne
sélectionne que ce qui s'hérite** ».

---

## 3. La chaîne des idées, la figure-clé

1. Moyenne pondérée (prérequis) → 2. la variation existe dans une même variété ; elle est **discontinue**
(dénombrable, valeurs entières) ou **continue** (mesurable) : la nature de la variable, pas le nombre de ses
valeurs → 3. les valeurs se répartissent en cloche autour d'un centre → 4. tableau des effectifs, Σfᵢ ;
diagramme en bâtons (discontinue), échelle → 5. le mode → 6. la moyenne x̄ = Σfᵢxᵢ / Σfᵢ → 7. même moyenne,
lots différents : l'étalement → 8. variance V = Σfᵢ(xᵢ − x̄)² / Σfᵢ, écart-type σ = √V → 9. l'intervalle
[x̄ − σ ; x̄ + σ] contient la majorité des individus → 10. variation continue : classes, histogramme, polygone
aux **centres** des classes → 11. deux sommets : un mélange, population **hétérogène** ; un sommet :
**homogène** → 12. sélectionner dans un mélange : la descendance se décale (**efficace**), sans atteindre les
parents, car une part de leur écart venait du milieu → 13. dans une **lignée pure**, les écarts sont des
**fluctuations** (milieu) : la sélection est **inefficace** → 14. le rendement : sélectionner dans une
population hétérogène pour isoler la lignée pure la plus productive, puis la cultiver → 15. le bac.

**Figure-clé : « deux polygones superposés »** (étapes 14 à 23, 10 étapes, scène `poly`, un seul repère
« masse d'une graine (cg) / effectif », un changement par étape) :
`histo-M` (l'histogramme du lot M apparaît ; Q : où va le point d'une classe) · `polygone-M` (l'élève pose
les points : le polygone naît) · `sommets` (les deux sommets s'étiquettent) · `deux-lignees` (deux polygones
en tirets, les deux lignées mêlées) · `semences` (les classes 90 et 100 s'allument) · `descendance` (le
polygone G1 des descendants se superpose ; **retour du pari 1**) · `pari-lignee` (M s'efface, G1 seul,
classe 100 allumée ; **pari 2**) · `legeres` (la classe allumée passe à 60 ; **pari 3**, en question) ·
`fluctuation` (une étiquette « même génotype ») · `efficace` (les deux couples de polygones côte à côte).

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Deux sortes de variation | Variation | 2 |
| 3 | Représenter un lot | Graphe | 4 |
| 4 | Le centre | Moyenne | 1 |
| 5 | L'étalement | Écart-type | 4 (dont `rappel`) |
| 6 | Un lot, deux sommets | Sommets | 5 |
| 7 | Sélectionner | Sélection | 5 |
| 8 | Le rendement | Rendement | 1 |
| 9 | Au bac | Bac | 7 |
| 10 | Bilan | Bilan | 1 |

**32 étapes.** Actions : 1 V · 2 P · 3 Q · 4 P · 5 Q · 6 Q · 7 Q · 8 Q · 9 D+Q · 10 Q · 11 D+Q · **12 V
(`rappel`, 12/32 = 37,5 %, A8)** · 13 Q · 14 Q · 15 M · 16 Q · 17 – · 18 Q · 19 Q · 20 P · 21 Q · 22 Q · 23 Q
· 24 Q · 25 Q · 26 D+Q · 27 Q · 28 Q · 29 Q · 30 Q · 31 Q · 32 –. Figure-clé : étapes 14 à 23. Trois paris de prédiction (`johannsen`,
`quetelet`, `pari-lignee`) ; une manipulation (`polygone-M`) ; deux étapes sans action. A7 : plus longue suite
sans action notée = 1. Titres de parties neutres : « Un lot, deux sommets », jamais « population hétérogène ».

### 3.2 Les scènes (aucun type nouveau)

| Scène | Copiée de | Étapes |
|---|---|---|
| `poly` | `loi` (`radioactivite-scenes-b.js` l. 125-220 : `axes`, `courbe`, barres `barR`, accolade `br`, étiquettes posées par calcul) + séries superposées de `des` (même fichier, l. 35 : polylignes `bigs`) | 2, 4, 6-8, 10, 12 (repère vide), 13-24, 27, 30, 31 (repère vide) |
| `table` | `table` (`dosage-scenes-c.js` l. 14-85 : grille, cases révélées une à une, `fx` surligne une case) | 5, 9, 11, 25, 26, 28, 29 |
| `end` | `end` (`genetique-humaine-scenes-c.js` l. 198) | 32 |
| contrôle `points` | `ctl:'etiq'` de `genetique-humaine-moteur.js` (l. 299 et son `CTL`) : toucher une cible, contrôle, indice si faux | 14 |

**`poly`.** Repère calculé (graduations de `axes`) ; jeux lus dans `outils` (`JEU.D`, `D2`, `M`, `ML`, `MG`,
`G1`, `G2`, `G3`, `E`, `F`). **Paramètres** : `jeu` (le jeu principal) ; `mode` (`batons` : un trait par
valeur ; `histo` : rectangles contigus sur les classes ; `aucun`) ; `poly` 0 → 1 (le polygone du jeu principal
se trace, points aux valeurs ou aux **centres** de classes) ; `pts` (points déjà posés, pour `polygone-M`) ;
`sup` (jeux superposés, polygone en `k-a`) ; `comp` (les deux composantes de M en tirets `k-dim`) ; `sel`
(classes surlignées en `s-a`, « graines semées ») ; `moy` (repères verticaux « x̄ = … » des jeux listés) ;
`sig` (accolade [x̄ − σ ; x̄ + σ] sous l'axe, copie de `br`) ; `som` (étiquettes des sommets) ; `ech` (légende
d'échelle « 1 cm ↔ 2 plants ») ; `cloche` (une cloche schématique, **sans graduation ni nombre**, pour
`quetelet`) ; `axe` (un seul axe gradué et trois repères, pour `johannsen`) ; `duo` (deux petits repères côte à
côte, pour `efficace`) ; `dim` (jeux grisés) ; `tit`, `sub`. **Caché jusqu'à la réponse** : `moy`, `sig`,
`sup`, `comp`, `som`, et toute phrase « homogène / hétérogène / efficace ». **390 px** : 8 classes au plus ;
étiquettes de moyennes alternées haut / bas si deux repères sont à moins de 40 px.

**`table`.** Colonnes `xᵢ`, `fᵢ`, `fᵢxᵢ`, `(xᵢ − x̄)²`, `fᵢ(xᵢ − x̄)²`, ligne « Σ » ; `cols` 0 → 5 (les colonnes
arrivent une à une), `sum` (ligne Σ), `q` (une case affichée « ? »), `fx` (case surlignée), `src` (« lot
d'étude, données inventées », ou la ligne de forme d'un sujet). Jusqu'à 8 lignes à 390 px.

### 3.3 Les jeux de données (inventés ; à recalculer par `outils`, valeurs vérifiées à la main)

| Jeu | Variable | Valeurs : effectifs | N | x̄ | Σfᵢ(xᵢ − x̄)² | V | σ | autres |
|---|---|---|---|---|---|---|---|---|
| `D` | graines par gousse | 3:1 · 4:3 · 5:6 · 6:4 · 7:3 · 8:2 · 9:1 | 20 | 5,75 (115/20) | 45,75 | 2,2875 | 1,51 | mode 5 ; [4,24 ; 7,26] : 13 sur 20 (65 %) ; Σxᵢ/7 = 6 ; 115/7 ≈ 16,43 ; √(45,75/7) ≈ 2,56 |
| `D2` | idem | 4:1 · 5:8 · 6:7 · 7:3 · 8:1 | 20 | 5,75 | 17,75 | 0,8875 | 0,94 | mode 5 : même N, x̄, mode que `D` |
| `M` | masse (cg), classes de 10, centres | 30:3 · 40:10 · 50:24 · 60:14 · 70:14 · 80:22 · 90:10 · 100:3 | 100 | 64,7 | | | | sommets 50 et 80 ; cumul à 50 : 37 |
| `ML` / `MG` | composantes de M | ML 30:3 · 40:10 · 50:24 · 60:10 · 70:3 ; MG 60:4 · 70:11 · 80:22 · 90:10 · 100:3 | 50 / 50 | 50 / 79,4 | | | | ML + MG = M, classe par classe |
| semences | classes 90 et 100 de M | 90:10 · 100:3 | 13 | 92,3 (1200/13) | | | | leurres : 95 ; 600 |
| `G1` | descendants des semences | 60:7 · 70:23 · 80:44 · 90:20 · 100:6 | 100 | 79,5 | | | | décalage + 14,8 |
| `G2` | descendants des graines de 100 cg de G1 | 60:9 · 70:21 · 80:44 · 90:20 · 100:6 | 100 | 79,3 | | | | |
| `G3` | descendants des graines de 60 cg de G1 | 60:8 · 70:23 · 80:44 · 90:20 · 100:5 | 100 | 79,1 | | | | |
| `E` | gousses par plant (bac, exemple) | 14:2 · 15:5 · 16:9 · 17:14 · 18:10 · 19:6 · 20:4 | 50 | 17,18 (859/50) | 115,38 | 2,3076 | 1,52 | [15,66 ; 18,70] : 33 sur 50 (66 %) ; √(115,38/7) ≈ 4,06 |
| `F` | gousses par plant (bac, élève) | 8:1 · 9:2 · 10:5 · 11:8 · 12:5 · 13:3 · 14:1 | 25 | 11,08 (277/25) | 47,84 | 1,9136 | 1,38 | 277/7 ≈ 39,57 ; (8+14)/2 = 11 ; √(47,84/7) ≈ 2,61 ; descendants des plants à 13-14 : x̄ = 11,12 (donné) |

Contraintes tenues : V et σ diffèrent à l'affichage (pas de V entre 0,8 et 1,25 dans une question σ / σ²) ;
mode ≠ x̄ ; chaque leurre calculé tombe sur une valeur fausse et distincte (B3). Arrondis : x̄ et σ au
centième, l'intervalle calculé sur les valeurs non arrondies (question 7 du §10).

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

✓ juste ; ✗ leurre → conception (nommée au §5). **Avant** = l'écran ; **Caché → Après** = la révélation.

### Parties 0 à 2

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ 3 : (3 × 2 + 1 × 6) / 4 · ✗ 4 : (2 + 6) / 2 (effectifs oubliés) · ✗ 2 : la valeur la plus fréquente (mode pris pour moyenne) | texte seul : « Trois plants portent 2 gousses, un plant en porte 6. Nombre moyen de gousses par plant ? » | `apres` : « chaque valeur compte autant de fois que son effectif » |
| `johannsen` P | « plus lourds que le lot, aussi lourds que les graines semées » · « plus lourds que le lot, moins que les graines semées » · « comme le lot : choisir ne change rien » | `poly`, `axe:1` : un axe « masse moyenne (cg) », deux repères « lot : 64,7 » et « graines semées : 92,3 » ; tag « 1903 · Johannsen » ; texte : il sème les plus lourdes d'un lot de haricots | repère « descendants : 79,5 » (lot d'étude) ; `apres` : les trois questions du §2 |
| `deux-variables` Q | ✓ le nombre de graines par gousse : il ne prend que des valeurs entières · ✗ la masse d'une graine : elle prend peu de valeurs dans ce lot (nombre de valeurs) · ✗ la masse d'une graine : on la note en centigrammes entiers (arrondi pris pour nature) | texte : deux caractères d'une même plante ; « Lequel varie de façon discontinue ? » | fiches [[variation-discontinue]], [[variation-continue]] |
| `quetelet` P | « la plupart près du centre, de moins en moins vers les extrêmes » · « à peu près autant à chaque taille » · « deux groupes : les petits et les grands » | `poly`, repère vide, sans nombre ; tag « 1835 · Quetelet » ; texte : il mesure des milliers d'hommes | `cloche:1` (schéma, sans graduation) ; `apres` : « l'homme moyen » [V] ; « une forme en cloche, autour d'un centre » |

### Parties 3 à 5 (jeu `D`, puis `D2`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `effectif-total` Q | ✓ 20 : la somme des effectifs Σfᵢ · ✗ 7 : le nombre de valeurs différentes (k pour Σf) · ✗ 42 : 3 + 4 + … + 9 (valeurs additionnées) | `table`, `D`, `cols:2` (xᵢ, fᵢ), `sum:0` ; « Combien de gousses ont été étudiées ? » | `sum:1` : Σfᵢ = 20 |
| `batons` Q | ✓ rien n'existe entre 5 et 6 graines : des valeurs isolées · ✗ l'effectif est petit : 20 gousses seulement · ✗ il n'y a que 7 valeurs différentes (nombre de valeurs) | `poly`, `D`, `mode:'batons'` ; « Pourquoi des bâtons séparés, et pas des rectangles collés ? » | `apres` : « discontinue : bâtons ; continue : histogramme » (convention à vérifier, §10 q. 3) |
| `echelle` Q | ✓ 3 cm · ✗ 12 cm : 6 × 2 (échelle multipliée) · ✗ 6 cm : un centimètre par plant (échelle ignorée) | `ech:1` « 1 cm ↔ 2 gousses » ; « Le bâton de la valeur 5 (6 gousses) mesure ? » | le bâton coté « 3 cm » |
| `mode-D` Q | ✓ 5 : la valeur la plus fréquente · ✗ 6 : le plus grand effectif (valeur et effectif confondus) · ✗ 5,75 : la moyenne (mode = moyenne) | bâtons de `D` ; « Le mode ? » (la moyenne n'est pas encore calculée : 5,75 vient du leurre seul) | `som` sur le bâton 5 ; fiche [[mode]] |
| `moyenne-D` D+Q | **D** : colonne fᵢxᵢ ; Σfᵢxᵢ = 115. **Q** ✓ 115 / 20 = 5,75 · ✗ 115 / 7 ≈ 16,43 (k pour Σf) · ✗ 42 / 7 = 6 (effectifs oubliés) | `table`, `cols:3` | la ligne « x̄ = 115 / 20 = 5,75 » sous le tableau |
| `meme-moyenne` Q | ✓ D est plus étalé : ses valeurs s'écartent plus de 5,75 · ✗ D a des gousses plus fournies : il monte jusqu'à 9 (σ grand = plants plus grands) · ✗ rien : même N, même moyenne, même mode (la position suffit) | `poly`, `D` et `D2` en bâtons côte à côte, `moy` des deux (5,75) | `sig` sur les deux (σ affichés seulement à l'étape suivante) |
| `variance-D` D+Q | **rédigée au §8.2** | | |
| `rappel` V (pause) | ✓ F est plus étalé ; les deux lots produisent autant en moyenne · ✗ F produit plus : son écart-type est plus grand (σ grand = plants plus grands) · ✗ E et F sont pareils : même moyenne (la position suffit) | texte de pause : « mi-parcours, le bon moment pour une pause » ; « Lot E : x̄ = 12, σ = 2. Lot F : x̄ = 12, σ = 5. » ; **aucun graphe** | `apres.html` : deux cloches schématiques, même centre, largeurs 2 et 5 |
| `intervalle` Q | ✓ 13 gousses sur 20 : la majorité, autour de la moyenne · ✗ les 20 gousses : l'intervalle les contient toutes · ✗ 10 gousses : la moitié exactement | `poly`, `D`, `sig:0` ; texte : [x̄ − σ ; x̄ + σ] = [4,24 ; 7,26] ; « Combien de gousses y tombent ? » | `sig:1`, bâtons 5, 6, 7 surlignés : 6 + 4 + 3 = 13 (65 %) ; `apres` : « un petit σ : un lot serré autour de sa moyenne » |

### Parties 6 et 7 : la figure-clé (jeux `M`, `G1` à `G3`)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `histo-M` Q | **rédigée au §8.3** | | |
| `polygone-M` M | `ctl:'points'`, `need` : 7 points (le premier est posé) ; un toucher hors du centre fait clignoter le centre de la classe (indice : « au milieu de la classe ») | l'histogramme de M et le point de [45 ; 55[ | les segments se tracent ; fiche [[polygone-de-frequences]] |
| `sommets` Q | ✓ deux groupes de graines mêlés : le lot est hétérogène · ✗ un lot homogène, très étalé (deux sommets lus comme un grand σ) · ✗ un lot homogène dont le milieu a séparé les graines en deux (le milieu crée deux sommets) | le polygone de M, sans étiquette | `som` : « 50 cg » et « 80 cg » ; fiche [[population-heterogene]] |
| `deux-lignees` – | | | `comp:1` : ML et MG en tirets ; texte : le lot mêle deux [[lignee-pure|lignées pures]], une légère et une lourde ; ML + MG = M, classe par classe |
| `semences` Q | ✓ (900 + 300) / 13 ≈ 92,3 cg · ✗ (90 + 100) / 2 = 95 cg (effectifs oubliés) · ✗ 1 200 / 2 = 600 cg (k pour Σf) | `sel` [90, 100] ; texte : on sème ces 13 graines ; « Leur masse moyenne ? » | `moy` « semées : 92,3 » ; les 13 graines sont toutes sous la courbe MG |
| `descendance` Q | ✓ leur surplus de masse venait du milieu : il ne s'hérite pas · ✗ la saison suivante a été moins bonne pour les haricots (un accident de culture) · ✗ ils héritent de la masse de leurs parents, mais à moitié (l'acquis s'hérite à moitié). Le retour juste chiffre le surplus : 92,3 contre 79,4 pour leur lignée | `sup` [G1] apparaît avec `moy` « 79,5 » (le résultat du pari 1, redessiné) ; « Pourquoi 79,5, et non 92,3 ? » | MG et G1 coïncident ; fiche [[fluctuation]] ; `apres` : question 2 de l'énigme résolue |
| `pari-lignee` P | **rédigée au §8.1** | | |
| `legeres` Q | ✓ ≈ 79 cg, comme la lignée · ✗ ≈ 60 cg : des graines légères donnent des graines légères · ✗ entre 60 et 79 cg : un peu plus légères (l'acquis s'hérite à moitié) | G1 seul, `sel` [60] ; « Et les graines de 60 cg de la même lignée ? » | `sup` [G3], `moy` 79,1 ; source [S] (§9.1) |
| `fluctuation` Q | ✓ ses graines ont le même génotype : leurs écarts viennent du milieu · ✗ la sélection n'a pas duré assez de générations · ✗ ses graines sont toutes identiques : il n'y a rien à choisir (lignée pure = phénotypes identiques) | G1, G2, G3 superposés ; « Pourquoi la sélection est-elle sans effet ici ? » | étiquette « même génotype · écarts dus au milieu » ; `apres` : question 3 résolue |
| `efficace` Q | ✓ le polygone des descendants est décalé par rapport à celui de départ · ✗ le polygone des descendants est plus haut (hauteur prise pour décalage) · ✗ les descendants sont aussi lourds que les graines semées (critère trop strict) | `duo:1` : à gauche M et G1, à droite G1 et G2, sans légende ; « Sur un graphe, qu'est-ce qui signe une sélection efficace ? » | légendes « efficace : + 14,8 cg » et « inefficace : − 0,2 cg » ; fiche [[selection-artificielle]] |

### Partie 8 : le rendement

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `rendement` Q | ✓ sélectionner dans une population hétérogène jusqu'à isoler la lignée pure la plus productive, puis la semer · ✗ resélectionner chaque année les plus beaux plants de sa lignée pure (sélectionner améliore toujours) · ✗ bien nourrir ses plants : leurs graines donneront des plants plus productifs (l'acquis s'hérite) | `poly`, `duo` de l'étape précédente ; texte : un agriculteur veut plus de gousses par plant | `apres` : capacité 2.1.4 en une phrase ; aucun chiffre agricole |

### Partie 9 : au bac (B6), voir §6. Partie 10 : `fin` (scène `end`)

Cinq lignes : la nature de la variable ; le polygone aux centres ; x̄ = Σfᵢxᵢ / Σfᵢ, σ = √V ; deux sommets,
deux groupes ; la sélection n'agit que sur ce qui s'hérite. Paris rappelés : `johannsen`, `quetelet`,
`pari-lignee`. Renvois (B7) : nombre de valeurs → gabarit 1 ; bornes, échelle → gabarit 2 ; k pour Σf, mode
pris pour moyenne → gabarit 3 ; σ² pour σ → gabarit 4 ; deux sommets → gabarit 5 ; sélection toujours
efficace → gabarit 6.

---

## 5. Conceptions erronées → étape et leurre (B5)

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Continue ou discontinue dépend du nombre de valeurs » | bible P3 | `deux-variables` (✗ 2), `batons` (✗ 3) |
| Une masse notée en entiers devient discontinue | ajoutée | `deux-variables` (✗ 3) |
| « Mode = moyenne » | bible P3 | `mode-D` (✗ 5,75), `v-savoir` (✗ 2) |
| Le mode est le plus grand effectif (valeur et effectif confondus) | ajoutée | `mode-D` (✗ 6) |
| « Écart-type grand = plantes plus grandes » | bible P3 | `meme-moyenne` (✗ 2), `rappel` (✗ 2) |
| La position suffit à décrire un lot | ajoutée | `meme-moyenne` (✗ 3), `rappel` (✗ 3) |
| Diviser par le nombre de valeurs k au lieu de Σfᵢ | demande | `effectif-total` (✗ 7), `moyenne-D` (✗ 2), `variance-D` (✗ 3), `semences` (✗ 3), `bac-tableau` (✗ 3), `bac-2-moyenne` (✗ 2) |
| Moyenne des valeurs, effectifs oubliés | ajoutée | `v-savoir` (✗ 4), `moyenne-D` (✗ 3), `semences` (✗ 2) |
| σ² pris pour σ | demande | `variance-D` (✗ 2), `bac-tableau` (✗ 2), `bac-2-sigma` (✗ 2) |
| L'intervalle [x̄ − σ ; x̄ + σ] contient tout le lot, ou la moitié | ajoutée | `intervalle` (✗ 2, ✗ 3) |
| Piège de copie : polygone aux bornes des classes | bible P3 | `histo-M` (✗ 2), `polygone-M` (indice) |
| Hauteur d'un point = effectif cumulé | ajoutée | `histo-M` (✗ 3) |
| Piège de copie : échelle non respectée | bible P3 | `echelle` (✗ 2, ✗ 3) |
| La variation est sans forme, ou en deux types | ajoutée | `quetelet` (pari) |
| Deux sommets = un lot homogène étalé ; le milieu crée deux sommets | ajoutée | `sommets` (✗ 2, ✗ 3) |
| Toute variation prouve un mélange ; un sommet prouve une lignée pure | ajoutée | `bac-conclure` (✗ 2, ✗ 3) |
| « Sélectionner les plus grosses graines améliore toujours » | bible P3 | `johannsen` (pari « choisir ne change rien » / « aussi lourds »), `pari-lignee` (pari), `rendement` (✗ 2), `bac-p1-vf` (✗ 2) |
| Les descendants héritent toute la masse des parents semés | ajoutée | `johannsen` (pari 1), `pari-lignee` (pari 1) |
| Ce que fait le milieu s'hérite (en tout ou en partie) | ajoutée | `descendance` (✗ 3), `legeres` (✗ 2, ✗ 3), `rendement` (✗ 3) |
| « Une lignée pure a des individus tous identiques » | bible P3 | `fluctuation` (✗ 3), `bac-p1-vf` (✗ 3) |
| La sélection échoue faute de générations | ajoutée | `fluctuation` (✗ 2) |
| Efficace = descendants aussi lourds que les semences ; polygone plus haut = efficace | ajoutée | `efficace` (✗ 3, ✗ 2) |
| Toute hausse de moyenne est une sélection efficace | ajoutée | `bac-2-selection` (✗ 2) |
| Calculer avant d'identifier la variable | ajoutée | `bac-geste` (✗ 2, ✗ 3) |

---

## 6. Au bac (B6)

**Aucun sujet transcrit** : les deux exemples sont **de la forme** de SM-A 2026 N, exercice 2 (bible P3,
`verification-svt.md` §6), sur les jeux inventés `E` et `F` ; tout point porte « indicatif » ; aucune phrase
ne cite le corrigé (question 1 du §10). Le jour où SM-A 2026 N est transcrit, ses données remplacent `E`.

**L'exemple commenté (jeu `E`, gousses par plant, N = 50).**
- **`bac-geste`** Q · `table`, `E`, `cols:2`, `src` « forme du bac, données inventées » ; « Premier geste ? »
  ✓ « Nommer la variation : des entiers, donc discontinue » ✗ « Calculer la moyenne » (calculer avant de lire)
  ✗ « Tracer l'histogramme » (graphe choisi avant la nature). Indice : « Quel graphe, quel calcul, sans
  connaître la variable ? » **Après** : la ligne de copie (forme indicative).
- **`bac-tableau`** D+Q · **D** : Σfᵢxᵢ = 859 ; x̄ = 17,18 ; Σfᵢ(xᵢ − x̄)² = 115,38. **Q** « σ ? » ✓ √(115,38 /
  50) ≈ 1,52 ✗ 115,38 / 50 ≈ 2,31 (σ² pour σ) ✗ √(115,38 / 7) ≈ 4,06 (k pour Σf). **Après** : V, σ,
  [15,66 ; 18,70].
- **`bac-conclure`** Q · `poly`, `E` en bâtons, `sig:1` (33 plants sur 50) ; ✓ « un seul sommet, des valeurs
  serrées autour de 17,18 : population homogène » ✗ « les plants n'ont pas tous le même nombre de gousses :
  population hétérogène » ✗ « un seul sommet : c'est une lignée pure, prouvé ».

**Le second, que l'élève complète (jeu `F`, N = 25)** : trois lignes de la copie, choisies.
- **`bac-2-moyenne`** Q ✓ 277 / 25 = 11,08 ✗ 277 / 7 ≈ 39,57 (k pour Σf) ✗ (8 + 14) / 2 = 11 (milieu des
  extrêmes).
- **`bac-2-sigma`** Q (le tableau donne Σfᵢ(xᵢ − x̄)² = 47,84) ✓ ≈ 1,38 ✗ ≈ 1,91 (σ² pour σ) ✗ ≈ 2,61 (k pour Σf).
- **`bac-2-selection`** Q · descendants des plants à 13 et 14 gousses : x̄ = 11,12 ; `poly`, `sup` superposé.
  ✓ « inefficace : les deux polygones se superposent » ✗ « efficace : 11,12 > 11,08 » (toute hausse) ✗
  « efficace : les plants choisis avaient 13 et 14 gousses » (parents pris pour descendants).

**Partie I, forme vrai / faux (`bac-p1-vf`)**, indicatif : « Dans une lignée pure, choisir les individus
extrêmes déplace la moyenne de la descendance. » ✓ « Faux : même génotype, les écarts viennent du milieu » ✗
« Vrai : choisir les extrêmes déplace toujours la moyenne » ✗ « Faux : une lignée pure n'a pas d'extrêmes,
tous ses individus sont identiques ».

---

## 7. Les exercices générés (`components/pilote/exercices/biometrie.js`)

Format de `transmission.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le gabarit
rejette tout tirage où deux options s'affichent pareil. Données toujours « inventées » ; variables tirées
dans une liste fermée sans espèce réelle chiffrée (graines par gousse, gousses par plant, pétales par fleur,
masse d'une graine, longueur d'un épi, hauteur d'une plante). Barèmes : « indicatif ».

| # | id | Niveau | Capacité | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `nature-variation` | 1 | `svt-sma 2.1.1` | une variable de la liste ; pour une continue, valeurs affichées arrondies (« notée au cg près ») une fois sur deux | nombre de valeurs ; arrondi pris pour nature ; « dénombrable = continue » (inversion) |
| 2 | `representer` | 1-2 | `svt-sma 2.1.2` | discontinue : 5-8 valeurs entières, N ∈ {20, 25, 40, 50} ; continue : 6-8 classes de largeur 2, 5 ou 10 ; échelle « 1 cm ↔ k » avec k ∈ {1, 2, 5, 10} ; question tirée : type de graphe, abscisse d'un point du polygone, longueur d'un bâton ou d'un rectangle en cm | bornes au lieu des centres ; effectif cumulé ; échelle multipliée ; échelle ignorée ; histogramme pour une discontinue |
| 3 | `position` | 1-2 | `svt-sma 2.1.3` | tableau de 5-8 valeurs, N ∈ {20, 25, 40, 50, 100} ; **rejet** si mode = x̄ au centième ; question : mode, Σfᵢ, x̄ | k pour Σf ; effectifs oubliés ; mode pris pour moyenne ; valeur et effectif confondus |
| 4 | `dispersion` | 2-3 | `svt-sma 2.1.3` | même tirage ; **rejet** si 0,8 ≤ V ≤ 1,25 ; l'élève choisit la ligne V, puis σ, puis l'intervalle ; niveau 3 : compter les individus de l'intervalle et dire ce qu'il signifie | σ² pour σ ; k pour Σf ; Σ(xᵢ − x̄)² sans fᵢ ; intervalle x̄ ± V ; « l'intervalle contient tout le lot » |
| 5 | `homogeneite` | 2 | `svt-sma 2.1.1`, `2.1.2` | polygone calculé : une composante (homogène) ou deux composantes (poids 0,3 à 0,7, centres séparés d'au moins 3 σ de composante) ; **contrainte** : à deux composantes, deux maxima locaux et un creux ≤ 0,8 × le plus petit sommet | deux sommets lus comme un grand σ ; le milieu crée deux sommets ; toute variation = mélange ; un sommet = lignée pure prouvée |
| 6 | `selection` | 2-3 | `svt-sma 2.1.4` (avec 2.1.1) | population de départ tirée (lignée pure ou mélange de deux lignées) ; classes extrêmes sélectionnées (haut ou bas) ; descendants calculés : lignée pure → même loi que la lignée, écart de moyenne < 0,1 σ ; mélange → loi de la composante dominante dans les classes choisies ; questions : efficace ou non, puis la justification, puis (niveau 3) la conduite pour le rendement | toute hausse = efficace ; descendants = parents semés ; lignée pure = individus identiques ; l'acquis s'hérite ; sélectionner améliore toujours |

Chaque gabarit déclare `sujet` (B7) ; aucun ne teste la médiane ni la génétique des populations.

---

## 8. Trois étapes rédigées en exemple

### 8.1 `pari-lignee` (la figure-clé, pari 2)

```js
{ cle: "pari-lignee", beat: 7, scene: "poly", sujet: "la sélection dans une lignée pure",
  set: P({ jeu: "G1", mode: "aucun", poly: 1, sup: [], comp: 0, sel: [100], moy: ["G1"], dim: ["M"] }),
  text: ["Les descendants forment une [[lignee-pure|lignée pure]] : le haricot s’autoféconde.",
    `On recommence : on sème leurs graines les plus lourdes, celles de ${fr(100)} cg.`,
    { t: "Que deviendra la masse moyenne de leurs descendants ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { sup: ["G2"] }, d: 900 }, { p: { moy: ["G1", "G2"] }, d: 500 }],
    apres: { html: `Descendants : ${fr(MOY.G2)} cg, lignée : ${fr(MOY.G1)} cg. Les polygones se superposent : choisir n’a rien changé.` },
    ...BET([
    [`proche de 100 cg, la masse des graines semées`,
     "Tu as supposé que toute la masse des parents se transmet. Ici leurs descendants reviennent à la moyenne de la lignée."],
    [`un peu au-dessus de ${fr(MOY.G1)} cg, comme la première fois`,
     "Tu as reconduit le premier résultat. Dans le lot mélangé, on triait deux lignées ; ici il n’y en a qu’une."],
    [`proche de ${fr(MOY.G1)} cg, la moyenne de la lignée`,
     "Oui. Dans une lignée pure, une graine plus lourde ne l’est que par son milieu : ses descendants n’en héritent pas."]]) } }
```
Avant : G1 seul (M grisé, ses composantes retirées), la classe 100 surlignée, le repère « 79,5 » de l'étape
précédente ; aucun mot « efficace » ni « inefficace ». Un seul changement par rapport à `descendance` : la
population de départ devient G1. La révélation superpose G2 (79,3). Les trois options ont 40 à 50 caractères.

### 8.2 `variance-D` (le calcul ligne à ligne, B3)

```js
{ cle: "variance-D", beat: 5, scene: "table", sujet: "la variance et l’écart-type",
  set: T({ jeu: "D", cols: 3, sum: 1, fx: -1 }),
  text: ["Pour mesurer l’étalement, on prend l’écart de chaque valeur à la moyenne, au carré.",
    { t: "Quel est l’écart-type σ du lot D ?", fort: true }],
  deriv: [
    { tex: "(x_i-\\bar x)^2:\\ (3-5{,}75)^2=7{,}5625\\ \\dots", alt: "(xᵢ − x̄)² : (3 − 5,75)² = 7,5625 …", r: "une colonne de plus", p: { cols: 4 } },
    { tex: "\\sum f_i(x_i-\\bar x)^2=45{,}75", alt: "Σ fᵢ(xᵢ − x̄)² = 45,75", r: "chaque carré compté autant de fois que son effectif", p: { cols: 5 } },
    { tex: "V=\\dfrac{45{,}75}{20}=2{,}2875", alt: "V = 45,75 / 20 = 2,2875", r: "divisé par l’effectif total Σfᵢ" }],
  verifie: { ...VF([
    ["σ = √V ≈ 1,51", true, "Oui : l’écart-type est la racine de la variance ; il s’exprime dans l’unité des valeurs, en graines."],
    ["σ = V ≈ 2,29", false, "Tu as pris la variance pour l’écart-type. La variance est en graines au carré : prends sa racine.", "Dans quelle unité est V ?"],
    ["σ = √(45,75 / 7) ≈ 2,56", false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, Σfᵢ = 20.", "Combien de gousses compte le lot ?"]]),
    apres: { html: "σ ≈ 1,51 graine ; pour le lot D2, σ ≈ 0,94 : D est bien le plus étalé." } } }
```
(La forme `verifie` est celle de `noyau.js` ; si l'auteur préfère un `pari` à bonne réponse, même contenu.)
Avant : le tableau de `moyenne-D` (trois colonnes, ligne Σ) ; les deux colonnes nouvelles arrivent avec les
lignes de `deriv`. Les valeurs viennent de `outils` (`fr`), jamais tapées.

### 8.3 `histo-M` (le point du polygone)

```js
{ cle: "histo-M", beat: 6, scene: "poly", sujet: "le polygone de fréquences d’une variation continue",
  set: P({ jeu: "M", mode: "histo", poly: 0, pts: [], sup: [], comp: 0, sel: [], moy: [] }),
  text: ["Cent graines d’un lot de haricots, pesées puis rangées en classes de 10 cg.",
    "Le [[polygone-de-frequences|polygone de fréquences]] relie un point par classe.",
    { t: "Où va le point de la classe [45 ; 55[ ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { pts: [50] }, d: 600 }],
    ...VF([
    ["en 50 cg, centre de la classe, à hauteur 24", true, "Oui : chaque classe est représentée par son centre et son effectif."],
    ["en 45 cg, borne de la classe, à hauteur 24", false, "Tu as placé le point sur la borne. Le point représente toute la classe : il va en son centre.", "Quelle valeur représente le mieux les graines de 45 à 55 cg ?"],
    ["en 50 cg, à hauteur 37 : 3 + 10 + 24", false, "Tu as cumulé les effectifs. La hauteur est l’effectif de la classe seule.", "Combien de graines dans cette classe-là ?"]]) } }
```
Avant : l'histogramme de M (8 rectangles, effectifs lisibles au-dessus), axe « masse (cg) », titre « Un lot de
haricots », sous-titre « 100 graines, classes de 10 cg » ; ni polygone, ni sommet, ni moyenne. Rien ne dit
« deux groupes ».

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
   qualitatif. **Jamais affiché comme mesure de Johannsen** : 64,7, 92,3, 79,5 (lot d'étude). Les mots
   génotype et phénotype (1909, [V] même page) vont dans la fiche [[lignee-pure]], hors du fil (B8).
2. **Quetelet, 1835** (`quetelet`). [V] « l'homme moyen », caractérisé par les moyennes de variables « that
   follow a normal distribution » ; « human traits were distributed according to a normal curve »
   ([Adolphe Quetelet](https://en.wikipedia.org/wiki/Adolphe_Quetelet), relu le 2026-12-12). Aucun nombre
   (les mesures de soldats écossais souvent citées ne sont **pas** sur cette page : non affichées).

Non retenu : Galton (1886, [V] « extreme characteristics … are not passed on completely to their offspring »,
[Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean)) : il éclaire le
pari 1, mais sur des tailles humaines où milieu et mélange ne se séparent pas ; une quatrième place serait du
décor.

### 9.2 Sources du cadre

`svt-sma.yaml` (relu sur scans le 2026-10-22) : capacités 2.1.1-2.1.4, connaissances, prose p. 4, matériel
p. 9. Bible P3. `verification-svt.md` §6 (SM-A 2026 N, II-2).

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
- Le graphe attendu pour une discontinue (bâtons, ou histogramme), le tracé du polygone (fermé ou non sur
  l'axe), l'ordonnée (effectif ou fréquence relative), la notation (fᵢ ou nᵢ).
- La variance divisée par N (et non N − 1) ; la place de la médiane dans « paramètres de position ».
- La « signification statistique » attendue de l'intervalle (le « environ 68 % » d'une loi normale n'est pas
  affiché tant qu'une source n'est pas relue ; la leçon affiche le compte calculé, 13 sur 20).
- La règle « une courbe unimodale = population homogène » : convention des cours, à confirmer sur un corrigé ;
  un mélange peut n'avoir qu'un sommet.
- Que Johannsen ait observé, dans le lot mélangé, des descendants **moins lourds que les graines semées** : non
  lu ; la leçon ne le lui attribue pas (le chiffre est celui du lot d'étude).
- Le niveau de statistiques acquis en maths au tronc commun (bible P3, « [À VÉRIFIER] »).

---

## 10. Questions au propriétaire (chacune avec son choix par défaut, recommandé)

1. **Partie Bac sans sujet transcrit.** Par défaut : la leçon se construit avec `E` et `F` « forme du bac,
   données inventées, barème indicatif », et la transcription de SM-A 2026 N (NS 36F + RA 36F) est mise dans la
   file d'Antigravity ; à son arrivée, `E` est remplacé par les données du sujet. **Recommandé : ce défaut**
   (B6 tenu sur la forme, rien d'inventé présenté comme réel).
2. **Médiane.** Par défaut : absente des étapes et des gabarits ; une ligne dans la fiche [[moyenne]] ; ajoutée
   si un corrigé la demande. Recommandé.
3. **Graphe d'une variation discontinue.** Par défaut : diagramme en bâtons + polygone ; histogramme réservé au
   continu ; à revoir sur le corrigé 2026. Recommandé.
4. **« Unimodale = homogène ».** Par défaut : enseignée comme critère du bac (`sommets`, gabarit 5), avec la
   nuance « un mélange peut avoir un seul sommet » dans la fiche [[population-heterogene]] seulement.
   Recommandé.
5. **Variance sur N.** Par défaut : V = Σfᵢ(xᵢ − x̄)² / Σfᵢ partout (bible P3) ; jamais N − 1. Recommandé.
6. **Quetelet.** Par défaut : gardé (deuxième place d'histoire, pari sur la forme) ; retiré si la relecture le
   juge décoratif, la leçon passe alors à 31 étapes (le `rappel` reste entre 30 et 70 %). Recommandé : garder.
7. **Arrondis.** Par défaut : x̄ et σ au centième, l'intervalle calculé sur les valeurs non arrondies ; les
   exercices acceptent ± 0,01 sur l'intervalle (écart du corrigé 2026, §9.3). Recommandé.
8. **Contrôle `points`** (copie de `etiq`, propre au moteur de la leçon ; pas un type de scène nouveau). Par
   défaut : accepté. Recommandé ; sinon `polygone-M` devient une question à trois options (perte : la
   manipulation qui porte l'idée, §4 de la règle 07).
