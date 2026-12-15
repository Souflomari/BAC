# Spec v3 : génétique humaine, arbres généalogiques, hérédité liée au sexe, caryotypes et anomalies (`svt/genetique-humaine`)

> **Plan d'auteur, format allégé** (41 étapes, 6 gabarits) pour la leçon pilote `/pilote/genetique-humaine`,
> suite de `/pilote/meiose` et `/pilote/transmission`. Priorité n° 2 de la carte
> [`10-premier-semestre.md`](../10-premier-semestre.md) §4 b1 (lignes 2 et 3) : le chapitre arrive en classe en
> décembre-janvier et tombe au devoir 3 (4-9 janvier 2027). Règles : [`07`](../07-regles-du-format.md),
> [`08`](../08-kit-de-lecon.md), `.claude/skills/lecon-pilote/SKILL.md` §2. Modèle de forme :
> [`transmission-caracteres.md`](transmission-caracteres.md). Fiches : bible T4, T5 (prérequis T1, T2).
> Sujets : `docs/sujets/svt/expression-information-genetique.md` (2022 N Ex. 1, 2024 N Ex. 2, statut
> « vérifié, second lecteur ») et `meiose-fecondation-brassages.md` (Partie I 2020 R, 2024 R).
> L'auteur suit ce plan ; il rédige les textes, il ne décide ni l'ordre, ni les paris, ni les leurres. Toute
> fraction, tout compte de chromosomes, toute formule est **calculé** par `genetique-humaine-outils.js`.
> **Révisé le 2026-12-03** d'après trois critiques (pédagogie, fidélité, Gemini) : voir §10.

---

## 1. Périmètre

### 1.1 Capacités officielles (mot pour mot, cadres 2025)

| Filière | Id | Page | Libellé | Où |
|---|---|---|---|---|
| SVT | `svt-svt 3.3.1` | 13 | Analyser, interpréter / expliquer les données d'arbres généalogiques et de caryotypes en déduisant le mode de transmission d'un gène dans le cas de : ○ Maladies héréditaires non liées aux chromosomes sexuels ; ○ Maladies héréditaires liées aux chromosomes sexuels ; | parties 2 à 7, 10 |
| SM-A | `svt-sma 1.3.1` | 5 | Analyser, interpréter **et** expliquer les données d'arbres généalogiques … (le reste identique) | idem |
| SVT | `svt-svt 3.3.2` | 13 | Analyser, interpréter / expliquer les anomalies chromosomiques en réalisant des schémas appropriés ; | partie 8 (`nd-schema` : l'élève complète le schéma) |
| SM-A | `svt-sma 1.3.2` | 5 | (même libellé) | idem |
| SVT | `svt-svt 3.3.3` | 13 | Exprimer son opinion sur le diagnostic prénatal des anomalies chromosomiques à partir de l'exploitation de données. | partie 9 (la méthode, pas une position) |
| SM-A | `svt-sma 1.3.3` | 5 | (même libellé) | idem |
| SVT | `svt-svt 3.1.2` | 12 | Analyser des caryotypes d'espèces diploïdes ; | `v-savoir`, partie 8 (caryotype humain seulement, voir §1.3) |
| SM-A | `svt-sma 1.1.2` | 5 | (même libellé) | idem |
| SVT | `svt-svt 3.2.1` | 12 | Analyser et interpréter les résultats de la transmission d'un couple d'allèles … (cas d'un gène lié au sexe et cas d'un gène non lié au sexe) ; | **la moitié « gène lié au sexe »** : partie 6 (`echiquier-x`, `reciproques`) |
| SM-A | `svt-sma 1.2.1` | 5 | (même libellé) | idem |
| PC | `svt-pc 2.4.1` | 11 | Analyser et interpréter les résultats de la transmission d'un couple d'allèles à partir de l'étude d'un exemple précis (cas d'un gène lié au sexe et cas d'un gène non lié au sexe) ; | **parcours PC** (§1.4) : `v-savoir`, `echiquier-x`, `reciproques`, gabarit 3 (cas X) |

Connaissances du cadre (`svt-svt 3.3` p. 13, `svt-sma 1.3` p. 5, identiques) : « Notion d'arbre généalogique et de
caryotype ; », « Maladies héréditaires non liées aux chromosomes sexuels ; », « Maladies héréditaires liées aux
chromosomes sexuels ; », « Les anomalies chromosomiques et leurs conséquences. », « L'interprétation
chromosomique des maladies héréditaires ; » (étape `chromosomes-victoria`, gabarit 3), « Techniques du
diagnostic prénatal des anomalies chromosomiques. ». Plus, de `3.2` / `1.2` : « Hérédité non liée au sexe et
hérédité liée au sexe ; » ; et de `svt-pc` 2.4 (p. 11) : « L'hérédité non liée au sexe et hérédité liée au sexe. ».

### 1.2 Ce que la leçon reprend de `transmission` (vérifié dans le code)

`transmission-moteur.js` (l. 12-13 et 494) et sa spec (§1.3, §9.7) : **rien** sur le chromosome X ni sur la
codominance ; l'étape `reciproques` a été retirée. L'élève arrive avec : la notation `A//a`, les gamètes
`½ A/`, le phénotype `[A]`, l'échiquier, le produit des probabilités, le test-cross ; et de `meiose` :
2n = 46, 44A + XY, gamète 22A + X ou Y (étape `gonosomes`), les deux divisions.

**Repris ici (ligne 3 de la carte)** : l'hérédité liée au sexe chez l'Homme (X récessif, X dominant, Y),
la notation `X^H X^h`, l'échiquier à gonosomes, et les croisements réciproques qui diffèrent
(`reciproques`, une étape, forme générale de `3.2.1` / `2.4.1`, sur un animal à gonosomes XX / XY).
La transmission liée à Y a son étape (`y-lie`) et son mode dans le gabarit 1.

**Non repris : la codominance.** Le cadre la range en `3.2` (« Dominance et codominance et gène létal »), pas
en `3.3` ; aucun sujet transcrit ne la pose sur une famille humaine ; le seul exemple humain courant (groupes
ABO) amène trois allèles, hors cadre. Le sujet qui la pose (SVT 2026 N, hamster, couleur liée à l'X et
codominante, bible T2) n'est pas transcrit dans `docs/sujets/`. Décision 1 du 2026-12-03 : un complément de
4 étapes à la leçon `transmission`, plus tard.

### 1.3 Hors périmètre

Hardy-Weinberg (`4.1`, leçon populations) ; la cause moléculaire d'une maladie (leçon expression ; les
sujets la mettent dans le même exercice, la leçon ne la refait pas ; pour SM-A, dont le cadre n'a pas
l'information génétique moléculaire, `svt-sma.yaml` l. 4, la « substitution » de `gene-ou-chromosome` est un
**rappel de 1ère Bac**, jamais présentée comme matière d'examen) ; les fréquences d'une maladie dans une
population (aucune donnée sourcée n'est affichée, bible T4 « à vérifier ») ; trisomies autres que 21,
triple X (la formule 44A + XXX apparaît comme leurre calculé de `turner`, sans nom) ; l'âge maternel ; le
cadre légal du diagnostic prénatal ; le calcul « porteur probable × conjoint porteur » (1/6) : gabarit 4,
niveau 3, marqué « au-delà des sujets transcrits ». Le ⅔ (porteur conditionnel, `deux-tiers`) est dans le
cadre par le raisonnement (3.3.1) mais **aucun sujet transcrit ne le pose** : il porte aussi « au-delà des
sujets transcrits ».

**Caryotypes d'autres espèces** (`3.1.2` / `1.1.2`, « espèces diploïdes ») : la limite « caryotype humain »
est déduite, pas écrite dans le cadre (la bible T1 cite un QCM « 2n = 38AA + ZZ »). **À vérifier** : que la
leçon `meiose` couvre les autres espèces ; sinon, une question du gabarit 5 en prend une (Z / W).

**Histoire** : Victoria, Garrod, Gautier sont dans le cadre par leur contenu (connaissances 3.3), pas par
l'histoire ; la leçon ne les présente jamais comme « au bac ».

### 1.4 Filières

| | SVT | SM-A | PC (hors de cette leçon : complément de `transmission`, décision 9) |
|---|---|---|---|
| Capacités | `3.3.1-3.3.3`, `3.1.2`, `3.2.1` | `1.3.1-1.3.3`, `1.1.2`, `1.2.1` : même texte, sauf « interpréter / expliquer » (SVT) contre « interpréter et expliquer » (SM-A), sans effet | `2.4.1` (p. 11), la moitié « gène lié au sexe » seulement ; le cadre PC n'a **aucune** génétique humaine (`svt-pc.yaml` l. 5) |
| Poids | recouvrement du domaine 3 : 18 % (`poids_page` 12) ; examen : domaines 2-3-4 = 45-50 % de la Partie II, ou la Partie I (restitution, 25 %, 5 pts) (p. 22) | domaine 1, 50 % (2 h, coef. 3) ; restitution 25 % (p. 7-9) | à relever dans `svt-pc.yaml` avant rédaction |
| Forme vue | Partie II : arbre en fin d'un exercice « expression → arbre » (2022 N, 2024 N), puis Hardy-Weinberg (2026 N, bible) ; Partie I : QCM 2020 R, vrai / faux 2024 R (transcrits) | **Partie I** aussi : définir trisomie et arbre généalogique, techniques et intérêts du diagnostic prénatal, vrai / faux sur Turner, translocation, consanguinité (SM-A 2026 N, bible T5 ; non transcrit) | croisements d'animaux (transmission) |
| Prérequis | expression génétique en 2ème Bac | expression génétique en **1ère Bac** seulement (P-SVT-SM p. 45) | `meiose`, `transmission` |

Une seule leçon, déclarée pour **SVT et SM-A** en entier. **Pour PC : pas de parcours partiel ici**
(décision 9, en fin de plan) : le lecteur n'a pas de parcours par filière, et on ne le modifie pas pour
cela. Le noyau « gène lié à X + croisements réciproques » de la capacité `svt-pc 2.4.1` sera porté dans
le complément de `transmission` (leçon des trois filières), avec la codominance. Les étapes `v-savoir`,
`echiquier-x`, `reciproques` et les cas X du gabarit 3 restent ici tels quels, pour SVT et SM-A. Les fiches de mots `trisomie`,
`arbre-genealogique`, `diagnostic-prenatal` servent la Partie I de SM-A (définitions à caler sur le corrigé
SM-A 2026 une fois transcrit).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Leopold (1853-1884), plus jeune fils de la reine Victoria, est le premier de la
famille à manifester l'hémophilie ; ses trois frères aînés ne l'ont pas [V]. L'élève parie d'où vient
l'allèle (`victoria`) ; la scène montre deux sœurs, Alice et Béatrice, saines et « conductrices confirmées »
[V], et pose la fiche [[conductrice]] (« porte l'allèle sans être malade »). **Trois questions restent
ouvertes : comment une femme saine transmet-elle une maladie ? pourquoi un fils, et pas les filles ?
comment le prouver sur un arbre ?** (dans l'`apres` de `victoria`).

**Le retour (partie 7).** `retour-victoria` : Victoria est `X^H X^h`, saine parce qu'elle a un second X ;
Leopold `X^h Y` n'a qu'un X (hémizygote). `chromosomes-victoria` le dessine en chromosomes. Les questions 1
et 2 sont résolues ; la 3 l'a été aux parties 3 à 6.

Fil rouge : « **un couple et son enfant tranchent ; un test par question** » (dominance, puis chromosome),
puis « **un caryotype compte les chromosomes, pas les allèles** ».

---

## 3. La chaîne des idées

1. Ce qu'on sait : un fils reçoit son X de sa mère, son Y de son père ; une fille un X de chacun → 2. chez
l'Homme, pas de croisement choisi : on lit des familles, symboles des sujets → 3. deux parents sains, un
enfant malade : l'allèle est récessif → 4. ce trio ne dit rien du chromosome : un second test → 5. une fille
malade d'un père sain : pas sur X ; des femmes malades : pas sur Y ; donc autosome → 6. alors seulement, les
génotypes (les deux parents porteurs) → 7. risque ¼ pour un enfant à naître ; ⅔ pour un frère sain ; le
risque ne dépend pas des enfants déjà nés ; la consanguinité rapproche deux allèles rares → 8. l'allèle
dominant : un hétérozygote malade, ou un enfant malade d'un parent sain homozygote → 9. le gène sur X :
notation, conductrice, hémizygote, échiquier lu par sexe ; une fille malade exige un père malade ; sous
dominance, un père malade a toutes ses filles malades, un fils malade a une mère malade ; le gène sur Y : de
père à tous les fils ; les croisements réciproques diffèrent → 10. retour à Victoria, en chromosomes → 11. le
caryotype : compter, classer, écrire la formule → 12. une non-disjonction à la méiose fait des gamètes n + 1
et n − 1 (schéma) ; trisomie 21, Turner, Klinefelter ; une mutation de gène ne se voit pas au caryotype ; une
translocation équilibrée garde tous les gènes → 13. le diagnostic prénatal : prélever des cellules
fœtales ; exprimer son opinion avec des données → 14. le bac (Partie II, puis Partie I).

**Figure-clé : « l'arbre détective »** (étapes 3 à 10, 8 étapes, scènes `arbre` et `echiquier`, une seule
famille, la famille A ; un changement par étape) : `difficultes` (l'arbre et sa légende apparaissent) ·
`couple-decisif` (la fenêtre naît sur le trio [II₃, II₄, III₂] ; **pari 1**) · `deux-axes` (même fenêtre, sa
légende devient « récessif : prouvé · chromosome : ? ») · `fille-pere-sain` (la fenêtre **glisse** sur
[II₂, III₁] ; **pari 2**) · `genotypes-parents` (les génotypes s'écrivent, la fenêtre reste) · `quart`
(l'enfant attendu « ? » apparaît) · `deux-tiers` (échiquier, une case barrée ; **pari 3**) · `independance`
(retour à l'arbre : le « ? » est né, III₄ malade, un nouveau « ? »).

**Famille A** (données de `genetique-humaine-outils.js`, inventée, dite « famille d'étude », aucune maladie
nommée ; NB affiché : allèles **N** et **n**), refaite pour que le trio décisif ne contienne pas le test X :
- I₁ ♂ malade × I₂ ♀ saine ;
- II₁ ♀ saine (fille de I) × II₂ ♂ sain (conjoint) ; II₃ ♂ sain (fils de I) × II₄ ♀ saine (conjointe) ;
- III₁ ♀ malade (fille de II₁ × II₂) ; III₂ ♂ malade, III₃ ♀ saine (enfants de II₃ × II₄) ;
- « ? » : enfant attendu de II₃ × II₄, sans numéro, caché jusqu'à `quart` ; il devient III₄ ♂ malade à
  `independance`, et un nouveau « ? » apparaît.

Vérification (par `outils`, énumération des génotypes) : autosomique récessif seul compatible ; X récessif
écarté **seulement** par [II₂, III₁] ; le trio [II₃, II₄, III₂] (fils malade) laisse X ouvert (II₄
conductrice possible) ; dominant écarté par tout trio sain → malade ; Y écarté par les femmes malades. Le
saut de génération (I₁ malade, génération II saine, III malade) est visible : il donne prise au leurre 3 de
`deux-axes`.

### 3.1 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 1 |
| 2 | Lire une famille | Arbre | 1 |
| 3 | Le couple décisif | Trio | 4 |
| 4 | Le risque pour un enfant | Risque | 4 |
| 5 | Une autre famille | Famille B | 3 (dont `rappel`) |
| 6 | Les chromosomes sexuels | Gonosomes | 6 |
| 7 | Retour à Victoria | Retour | 2 |
| 8 | Compter les chromosomes | Caryotype | 9 |
| 9 | Le diagnostic prénatal | Prénatal | 2 |
| 10 | Au bac | Bac | 7 |
| 11 | Bilan | Bilan | 1 |

Les titres de parties ne nomment aucun mode (« Une autre famille », pas « L'allèle dominant » ; « Les
chromosomes sexuels », pas « Le chromosome X » ; « Compter les chromosomes », pas « Caryotypes et
anomalies ») : le mode et l'anomalie ne s'écrivent que dans les `apres`.

**41 étapes.** Q question (une `ok`, indice, second essai) ; P pari de prédiction ; V `verifie` ; D `deriv` ;
M manipulation ; – rien. Suite des actions : 1 V · 2 P · 3 Q · 4 Q · 5 Q · 6 Q · 7 Q · 8 Q · 9 Q · 10 Q ·
11 P · 12 Q · 13 Q · 14 V · 15 M · 16 Q · 17 Q · 18 Q · 19 Q · 20 V · 21 Q · 22 Q · 23 P · 24 Q · 25 P ·
26 V · 27 Q · 28 M · 29 Q · 30 Q · 31 V · 32 Q · 33 Q · 34 Q · 35 D+Q · 36 Q · 37 Q · 38 Q · 39 Q · 40 Q ·
41 –. A7 : la plus longue suite sans question, pari ni « Vérifie » est de 1. A6 : aucune option « je ne sais
pas ». **A8 : `rappel` est l'étape 14 sur 41 (34 %)**, fin de la partie 5. **38 étapes à question** (Q, V,
P, D+Q), dont 4 paris de prédiction (`victoria`, `garrod`, `gautier`, `nd-1`), 5 « Vérifie » (`v-savoir`,
`rappel`, `reciproques`, `origine-t21`, `translocation`) et 29 questions à bonne réponse (dont `bac-q3`,
D+Q) ; 2 manipulations (`echiquier-x`, `nd-schema`) ; 1 étape sans action (`fin`). L'ancienne étape
`trois-questions` est fondue dans l'`apres` de `victoria`.

### 3.2 Les scènes

| Scène | Origine | Étapes |
|---|---|---|
| `arbre` | **nouvelle** (accordée par le propriétaire) | 2-8, 10-14, 17-19, 21, 34, 35, 36-38 |
| `caryotype` | **nouvelle**, copie adaptée du mode `kar` / `homme46` de `meiose-scenes-a.js` (accordée) | 1, 23, 24, 30-33 |
| `nd` | **adaptée** : copie de `division` (`meiose-scenes-d.js`) avec la non-disjonction (accordée, décision 2) | 22, 25-29 |
| `echiquier` | **réutilisée**, copiée de `transmission-scenes-b.js` (les leçons ne partagent pas de fichier de scène, précédent : `transmission-scenes-e.js`), deux paramètres ajoutés | 9, 15, 16, 20 |
| `end` | copie de `transmission-scenes-c.js` | 41 |
| (aucune nouvelle) | `bac-p1-qcm`, `bac-p1-vf` : texte seul, scène `arbre` vide (`fam: null`) | 39, 40 |

**`arbre` (nouvelle). Ce qu'elle montre.** Une famille lue dans `outils` (`FAM.A`, `FAM.victoria`,
`FAM.garrod`, `FAM.B`, `FAM.C`, `FAM.Y`, `FAM.bac24`, `FAM.bac22`) : générations en chiffres romains à
gauche ; carré (homme), cercle (femme), plein (malade), vide (sain) ; numéro **en indice** sous chaque symbole
(`III₄`, forme des sujets 2022 N Doc. 4 et 2024 N Doc. 5) ; trait d'union horizontal, double trait si
l'union est consanguine (`cons`) ; trait de fratrie ; l'enfant attendu dessiné « ? » ; légende à quatre
entrées **mot pour mot celle des sujets** (« Homme sain », « Homme malade », « Femme saine », « Femme
malade »). Positions calculées (largeur de fratrie, centrage des unions).
**Paramètres** : `fam` ; `leg` ; `gt` (table individu → génotype, écrit sous le symbole, un par un en 250 ms) ;
`win` (liste d'individus encadrés par la « fenêtre de test », avec `wcap`, sa légende d'une ligne) ; `hl`
(individus soulignés en `k-a`) ; `cd` (point central des conductrices) et `lcd` (5ᵉ entrée de légende
« conductrice ») ; `q` (montre l'enfant attendu) ; `inc` (individus dessinés « ? », phénotype caché, pour
`y-lie`) ; `gen` (générations affichées, pour `garrod`) ; `src` (« Document 5 · SVT 2024, session normale » et
le NB des symboles). **Ce qu'elle cache jusqu'à la réponse** : tout génotype (`gt` vide), la fenêtre et sa
légende, les points de conductrice et l'entrée « conductrice », les phénotypes `inc`, toute phrase sur le mode
(aucune dans le titre ni le sous-titre : titre « Une famille, trois générations », sous-titre « carré : homme
· cercle : femme · plein : malade »). **Mouvement** : la fenêtre naît du cadre du trio, puis glisse d'un
couple à l'autre ; rien d'autre ne bouge. **390 px** : jusqu'à 8 individus par génération (Doc. 5, génération
III) ; au-delà de 6, les génotypes ne s'écrivent que pour les individus `hl`, dans une liste sous l'arbre.
**À vérifier sur capture** avant d'écrire les étapes.

**`caryotype` (nouvelle, copie adaptée de `kar`).** Deux modes : `vrac` (une métaphase étalée, positions tirées
d'une graine fixe, sans chevauchement) et `range` (paires 1 à 22 numérotées, puis le groupe des gonosomes) ;
`tri` 0 → 1 fait glisser chaque chromosome de sa place en vrac à sa place rangée, paire après paire (aucun
croisement de trajectoires : chaque paire attend la précédente). Longueurs de `longueursPaires` (copiées de
`meiose-outils.js`). **Paramètres** : `vide` (cadre vide, mention « caryotype à venir », pour
`gene-ou-chromosome`) ; `sx` (`XX`, `XY`, `XXY`, `X`) ; `t21` (trois chromosomes 21) ; `trl` (translocation
réciproque entre deux paires : un segment change de chromosome, dessiné en `k-a`) ; `num` (numéros) ; `orig`
(couleurs d'origine, père `k-a`, mère `k-ink` ; 0 = tout en `k-ink`) ; `cnt` (« 2n = 47 » calculé) ; `frm` (la
formule calculée, affichée seulement pour les formes du tableau §3.3 une fois vérifiées) ; `nom` (le nom du
syndrome) ; `hl` (une paire ou le groupe des gonosomes) ; `src` (une ligne de légende, ex. « cellules
fœtales, prélevées par amniocentèse ») ; `tit` (titre). **Cache jusqu'à la réponse** : `cnt`, `frm`, `nom`,
`hl`, `orig`. **Retiré de la copie** : la ligne de `kar` « 22 paires d'autosomes et 1 paire de gonosomes
(XY) » et le « 2n = 46 » écrits d'office (ils donneraient la réponse de `v-savoir` et de `caryotype-lire`).
Les lettres X et Y sous les gonosomes restent : ce sont les données qu'un sujet fournit.

**`nd` (copie de `division`, adaptée).** Une seule paire dessinée (`pt:0` de l'original), étiquetée par `pr`
(« 21 » ou « X X »), avec la mention « les autres paires ne sont pas dessinées ». `nd` = 0 (normal), 1 (à
l'anaphase I, les deux homologues, chacun à deux chromatides, partent au même pôle), 2 (anaphase I normale ;
à l'anaphase II, dans la cellule du haut seulement, les deux chromatides sœurs partent au même pôle). `al`
(lettres d'allèles écrites sur les chromatides, ex. « H h », pour `chromosomes-victoria`). `cnt2` écrit sous
chaque gamète « 2 exemplaires · n + 1 », « 0 · n − 1 », « 1 · n » (calculé ; caché jusqu'à la révélation).
`ctl:'etiq'` (manipulation : l'élève touche chaque gamète et choisit son étiquette parmi trois, `need` : 4
gamètes justes). `fz` 0 → 1 : le gamète `fg` rejoint un gamète partenaire légendé `fp` (« 22A + X ») et l'œuf
affiche sa formule `fzf` (calculée, cachée jusqu'à la révélation) ; `nom` (le nom du syndrome, caché jusqu'à
la révélation). **Exactitude** : aucun centromère ne se clive en division I ; en `nd:1`, la division II
sépare normalement les chromatides des deux cellules.

**`echiquier` (copiée).** Ajouts : `barl` (la légende d'une case barrée : « exclue : III₃ est saine », qui ne
dit pas « létal ») et l'écriture des gonosomes en en-tête (`X^{H}`, `Y` par `fx`) ; chaque case X porte le
génotype, le phénotype et le sexe (« ♀ [H] conductrice » n'apparaît qu'avec `cd:1`).

### 3.3 La notation

| Objet | Écriture | Source |
|---|---|---|
| génotype, gène autosomique | `B//b`, `b//b`, `M//m`, `m//m` | corrigés 2022 N Q3b, 2024 N Q4a |
| gamètes | `(50%) B/` et `(50%) b/` · `(100%) b/` ; `1 m/ - ½ M/ et ½ m/` | 2022 N Q3b ; 2024 N Q4b |
| phénotypes | `[B]`, `[b]`, `[M]`, `[m]` (la lettre de l'allèle exprimé) | idem |
| parents | « III₁ ♀ x III₂ ♂ » | 2024 N Q4b |
| individus | II₁, III₂ (indice), « malade », « sain(e) » | 2022 N Doc. 4, 2024 N Doc. 5 et corrigés NR 32F |
| gène porté par X | `X^H X^h`, `X^h Y` (rien sur le Y) | bible §2.3 et T2 (« `X^N Y` ») ; **aucun corrigé transcrit** : à vérifier (avec ou sans `//` ; gamètes « ½ X^H / » ?) |
| formule chromosomique | `2n = 47 = 44A + XXY` ; équivalent `22AA + XXY` (AA = une paire) | bible T5 (« 2n = 44A + XXY ») ; bible T1, QCM « 2n = 38AA + ZZ » ; **à vérifier** sur un corrigé |
| formule, trisomie 21 | `2n = 47 = 45A + XY` (calculée : 44 + 1 autosomes) | **aucune source** : à vérifier ; non affichée tant qu'elle ne l'est pas (`gautier` montre `cnt` et `nom` seulement) |
| formule, Turner | `2n = 45 = 44A + X` | bible T5 ; **à vérifier** (la note de `verification-svt.md` écrit « 44AA + X », §9) |

Lettres de la leçon : famille A **N/n** ; hémophilie **H/h** ; familles B et C **D/d** ; sujets : **B/b**
(2022 N), **M/m** (2024 N), chacune avec son NB.

---

## 4. Les étapes, et ce que l'élève voit avant de répondre

Pour chaque question : **Avant** = tout ce qui est à l'écran (partie, scène, titre, sous-titre, légende,
figure, texte, et ce que l'étape précédente a laissé) ; **Caché** = ce que la scène garde jusqu'à la
réponse ; **Après** = la révélation. Les trois options ont la même forme ; chaque leurre porte sa conception
(nommée au §5). ✓ juste ; ✗ leurre → conception.

### Partie 0 et 1 : Savoir, l'énigme

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `v-savoir` V | ✓ de sa mère : son père lui donne le Y · ✗ de son père, qui lui donne la paire XY (gamète à deux gonosomes) · ✗ de l'un ou de l'autre, au hasard (gonosomes traités comme des autosomes) | `caryotype`, `range`, `sx:'XY'`, `orig:0` (tout à l'encre), titre « Le caryotype d'un garçon », lettres X, Y. Texte : « Un fils reçoit-il son X de son père ou de sa mère ? » | `orig` → X en encre (mère), Y en accent (père), légende « X de la mère · Y du père ». Réussi du premier coup : bouton « Passer à l'énigme » |
| `victoria` P | « d'un de ses parents, qui le porte sans être malade » · « d'aucun parent : l'allèle est apparu chez Leopold » · « d'un grand-parent, sans passer par ses parents » | `arbre`, `FAM.victoria` (arbre simplifié, dit tel : deux des cinq filles) : Victoria, Albert, quatre fils dont Leopold plein, Alice et Béatrice vides ; `cd:0`, `lcd:0` ; tag « 1853 · la reine Victoria » | `cd:1, lcd:1` : point sur Alice et Béatrice, « conductrices confirmées » [V] ; fiche [[conductrice]] (« porte l'allèle sans être malade »). La scène tranche : trois enfants portent l'allèle, il était donc chez un parent (ni apparu chez Leopold, ni venu d'un grand-parent sans passer par un parent). `apres` : les trois questions du §2, en `fort` |

### Partie 2 et 3 : l'arbre détective (figure-clé)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `difficultes` Q | ✓ on ne choisit pas les unions : peu d'enfants, générations longues · ✗ les lois de Mendel ne valent pas pour l'espèce humaine (« l'Homme échappe à Mendel ») · ✗ un arbre suffit, il montre directement les génotypes (phénotype pris pour génotype) | `arbre`, `FAM.A`, `leg:1`, titre et sous-titre neutres (§3.2) ; texte : « Pourquoi ne peut-on pas étudier cette maladie comme on étudie la drosophile ? » (aucune phrase sur les croisements) | rien n'est caché ; `apres` : « on lit des croisements déjà faits » |
| `couple-decisif` Q | **rédigée au §8.1** | `FAM.A` sans fenêtre, sans génotype, sans « ? » | `win` [II₃, II₄, III₂], `wcap` « deux parents sains → un enfant malade » |
| `deux-axes` Q | ✓ rien encore : il faut un autre couple de l'arbre · ✗ autosome : deux parents sains ont un enfant malade (un test pour deux questions) · ✗ X : la maladie saute une génération, de I₁ à III₂ (« sauter une génération, c'est lié au sexe ») | la fenêtre [II₃, II₄, III₂] et sa légende ; aucun génotype ; I₁ malade, génération II saine, III₂ malade visibles. Texte : « Ce trio prouve "récessif". Que dit-il du chromosome ? » | même fenêtre ; `wcap` → « récessif : prouvé · chromosome : ? » ; `apres` : « Une question, un test. » Retour ✗3 : sous X, I₁ donne son Y à son fils II₃, pas son X : le « saut » ne prouve rien |
| `fille-pere-sain` Q | **rédigée au §8.2** (l'élève choisit le couple qui teste X parmi trois couples de l'arbre) | `FAM.A`, la fenêtre de `deux-axes` sur le trio ; aucun génotype ; texte : hypothèse « sur X », notation `X^n` posée | la fenêtre glisse sur [II₂, III₁], `wcap` « fille malade, père sain : pas sur X » ; `apres` : ligne de copie (Y puis X, forme des corrigés) |
| `genotypes-parents` Q | ✓ N//n et N//n · ✗ N//N et N//N (« un parent sain ne transmet pas l'allèle ») · ✗ N//n et N//N (« un enfant reçoit l'allèle d'un seul parent ») | fenêtre [II₂, III₁] ; texte : « récessif, autosome : les génotypes de II₃ et II₄ ? » | `gt` : II₃ N//n, II₄ N//n, III₂ n//n. **Pourquoi après `fille-pere-sain`** : écrire `N//n` avant d'avoir écarté X donnerait la réponse |

### Partie 4 : le risque pour un enfant

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `quart` Q | ✓ ¼ · ✗ ½ (raisonner sur un seul parent, ou « malade ou pas : une chance sur deux ») · ✗ ¾ (prendre la part des sains pour celle des malades) | `FAM.A`, `q:1` (« ? » apparaît, enfant de II₃ × II₄), génotypes de l'étape précédente | `apres.html` : l'échiquier N//n × N//n en tableau, ¼ n//n ; B3 : ¼, ½, ¾ distincts |
| `deux-tiers` Q (au-delà des sujets transcrits, §1.3) | ✓ ⅔ · ✗ ½ (lire dans l'échiquier entier, 2 cases sur 4) · ✗ ¾ (prendre « sain » pour « porteur ») | `echiquier`, 2 × 2 rempli, génotypes et phénotypes, **sans** croix ni surlignage ; texte : « III₃ est saine. Probabilité qu'elle soit N//n ? » | `bar` sur n//n, `barl` « exclue : III₃ est saine », `cls` sur les deux N//n : 2 sur 3 |
| `independance` Q | ✓ ¼, comme pour chaque enfant · ✗ ⅔ : deux des trois enfants nés sont malades (fréquence de la fratrie prise pour une probabilité) · ✗ presque nul : le couple a déjà eu plus que son quart de malades (« le risque change selon les enfants déjà nés ») | retour à `arbre` ; **nouvel événement** : le « ? » est né, III₄ ♂ malade ; un nouveau « ? » ; texte : « Le couple attend un autre enfant. Risque qu'il soit malade ? » ; aucune fraction affichée | `apres` : « Chaque naissance tire à nouveau deux gamètes. » B3 : ¼, ⅔, ~0 distincts |
| `garrod` P | « plus fréquente » · « aussi fréquente » · « moins fréquente » (chez les enfants de cousins germains, que chez les autres enfants) | `arbre`, `FAM.garrod`, `gen` : seulement le couple de cousins germains (double trait) et l'enfant « ? » ; **ni** ancêtre commun **ni** génotype ; tag « 1902 · Garrod » ; texte : « L'alcaptonurie est une maladie héréditaire rare. Chez les enfants de cousins germains, sera-t-elle plus, aussi ou moins fréquente ? » | révélation 1 : Garrod, 1902 : « plus fréquente » [V] ; révélation 2 : `gen` → les grands-parents communs apparaissent, `gt` : l'ancêtre commun N//n, n descend par les deux branches ; `wcap` « un seul allèle, deux chemins ». `apres` : « La consanguinité ne crée pas l'allèle : elle rapproche deux copies d'un même allèle rare. » |

### Partie 5 : une autre famille (famille inventée B, avant les sujets réels de la partie 10)

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `dominant-hetero` Q | ✓ dominant : II₃ porte les deux allèles et il est malade · ✗ dominant : les malades sont nombreux dans l'arbre (« dominant = plus fréquent ») · ✗ récessif : un hétérozygote est un porteur sain (récitation) | partie « Une autre famille » ; `arbre`, `FAM.B` ; texte : « on sait que II₃ est hétérozygote » ; II₃ non souligné | `hl` II₃ ; `apres` : la ligne de copie (forme du corrigé 2024 N Q3, sans le citer ici) |
| `dominant-homozygote` Q | ✓ dominant : III₁ n'a reçu de sa mère qu'un allèle normal · ✗ récessif : un enfant malade d'une mère saine (le test du trio appliqué à un seul parent) · ✗ récessif : la mère homozygote lui a transmis l'allèle (homozygote sain pris pour porteur) | `FAM.B` ; texte : « II₂, saine, est homozygote ; son fils III₁ est malade » | `win` [II₂, III₁], `wcap` « mère saine homozygote, fils malade : dominant ». **Aucun génotype écrit** : le chromosome de la famille B n'est pas testé |
| `rappel` V (pause) | ✓ tous sains, N//n · ✗ la moitié malades, n//n ; la moitié sains, N//n (½ d'un test-cross appliqué) · ✗ tous sains : la moitié N//N, la moitié N//n (« tout individu donne deux types de gamètes ») | texte de pause : « mi-parcours, le bon moment pour une pause » ; « Un homme n//n et une femme N//N : leurs enfants ? » ; la scène reste celle de `dominant-homozygote` ; **aucune grille** | `apres.html` : l'échiquier 1 × 1, une case, N//n [N] |

### Partie 6 et 7 : les chromosomes sexuels, retour à Victoria

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `echiquier-x` M | `ctl:'case'`, `need` : 4 cases | `echiquier`, en-têtes ½ `X^H`, ½ `X^h` (mère) et ½ `X^H`, ½ Y (père), cases vides ; texte : notation, [[hemizygote]] (la fiche [[conductrice]] est déjà posée) | chaque case touchée se remplit ; `apres` : « filles : aucune malade, ½ conductrices ; fils : ½ hémophiles » |
| `fille-atteinte` Q | ✓ son père est hémophile et sa mère au moins conductrice · ✗ jamais : une maladie liée à X ne touche que les garçons · ✗ dès que sa mère est conductrice, comme un fils (fille traitée comme un fils) | la grille de `echiquier-x`, remplie, **sans** fille malade (elle rend le leurre « jamais » tentant, ne le contredit pas) | la grille passe à `X^H X^h × X^h Y` : une case ♀ `X^h X^h` hémophile |
| `dominant-x` Q | ✓ pas sur X : un père `X^D Y` donne `X^D` à toutes ses filles · ✗ sur X : III₁ est conductrice, saine et porteuse (raisonnement récessif sous dominance) · ✗ rien : son père a pu lui donner son autre X (hémizygotie ignorée) | `arbre`, `FAM.C` ; texte : « l'allèle D est dominant ; II₁, malade, a une fille III₁ saine » | `win` [II₁, III₁], `wcap` « père malade, fille saine : pas sur X » (le QCM 2020 R n'est **plus** montré ici : il est posé en `bac-p1-qcm`) |
| `dominant-x-fils` Q | ✓ pas sur X : son seul X vient de sa mère, saine, donc `X^d` · ✗ sur X : il a reçu `X^D` de son père, malade (le père donne un X à son fils) · ✗ sur X : sa mère est conductrice, saine et porteuse (conductrice sous dominance) | `FAM.C`, fenêtre de `dominant-x` ; texte : « D dominant ; III₂, malade, est le fils de II₂, saine » | la fenêtre glisse sur [II₂, III₂], `wcap` « fils malade, mère saine : pas sur X » (critère du corrigé 2022 N Q3a, enseigné ici avant `bac-2-x`) |
| `y-lie` Q | ✓ tous ses fils, aucune de ses filles · ✗ tous ses enfants, fils et filles (Y confondu avec un autosome) · ✗ la moitié de ses fils, au hasard (Y traité comme un X de la mère) | `arbre`, `FAM.Y` (inventée, aucune maladie nommée) : I₁ ♂ malade × I₂ ; ses enfants dessinés « ? » (`inc`), sexes visibles ; texte : « Si l'allèle était porté par Y, quels enfants de I₁ seraient malades ? » | `inc` → phénotypes : fils malades, filles saines ; `apres` : « Une seule femme malade suffit donc à écarter Y : c'est la première ligne des corrigés. » |
| `reciproques` V | ✓ filles et fils, tous [N] · ✗ filles [N] et fils [n], comme le premier (« les réciproques sont toujours identiques ») · ✗ filles [n] et fils [N], l'inverse (symétrie supposée) | `echiquier`, croisement 1 rempli : ♀ `X^n X^n` × ♂ `X^N Y` → filles [N], fils [n] ; texte : un gène de X chez un animal à gonosomes XX / XY, sans espèce nommée ; « le réciproque, ♀ `X^N X^N` × ♂ `X^n Y` ? » | grille du réciproque remplie ; `apres` : « Des réciproques qui diffèrent : la signature d'un gène porté par X. » |
| `retour-victoria` Q | ✓ Victoria a un second X, porteur de H ; Leopold n'a qu'un X · ✗ h est dominant chez l'homme, récessif chez la femme (dominance selon le sexe) · ✗ Leopold a reçu h de ses deux parents (le père donne un X à son fils) | `FAM.victoria` avec les points de `victoria` ; aucun génotype ; texte : « Victoria porte h sans être malade ; Leopold le porte et l'est. Pourquoi ? » | `gt` : Victoria, Alice, Béatrice `X^H X^h` ; Leopold `X^h Y` ; Albert et les fils aînés `X^H Y` (§9, source de « Albert non hémophile ») ; `fort` : « Les questions 1 et 2 sont résolues. » |
| `chromosomes-victoria` Q | ✓ H sur un X, h sur l'autre : chaque ovule reçoit l'un ou l'autre · ✗ H et h sur le même X : chaque ovule reçoit les deux (deux allèles sur un même chromosome) · ✗ H sur un X, h sur l'autre : chaque ovule reçoit les deux X (ségrégation oubliée) | `nd`, `pr:'X X'`, `al:'H h'` masqué (`al:0`), `nd:0, u:0` ; texte : « Victoria est X^H X^h. Où sont H et h dans ses cellules, que reçoivent ses ovules ? » | `al:1` puis `u` 0 → 6 : méiose normale, ovules `X^H` ou `X^h` ; `apres` : « Un gamète reçoit un chromosome de chaque paire, donc un allèle de chaque gène. » (connaissance « interprétation chromosomique ») |

### Partie 8 : compter les chromosomes

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `gautier` P | « 46, comme tout le monde : la maladie vient d'un gène » · « 47 : un chromosome en trop » · « 45 : un chromosome manque » | partie « Compter les chromosomes » ; `caryotype`, `vrac`, `t21:1, sx:'XY'`, sans compte ; tag « 1958 · Marthe Gautier » ; texte : elle cultive les cellules d'un garçon atteint du syndrome de Down et compte ses chromosomes [V]. Le mot « trisomie » n'est **pas** écrit avant | `cnt` 47 ; `tri` 0 → 1 ; `hl` paire 21 ; `nom` « trisomie 21 ». **Pas de `frm`** tant que « 45A + XY » n'est pas sourcée (§3.3). Retour de « 46 » : la confusion maladie génique / anomalie de nombre |
| `caryotype-lire` Q | **rédigée au §8.3** | `range`, `sx:'XXY'`, `num:1`, titre « Le caryotype d'une personne », sans compte, formule, nom ni surlignage | `cnt, frm, nom` (« syndrome de Klinefelter »), `hl` gonosomes |
| `nd-1` P | « les quatre » · « deux » · « un seul » | `nd`, `pr:'21'`, `nd:1, u:0` ; texte : « à l'anaphase I, les deux chromosomes 21 partent au même pôle. Sur quatre gamètes, combien d'anormaux ? » ; `cnt2:0` | `u` 0 → 6 puis `cnt2:1` : 2 × (n + 1), 2 × (n − 1) |
| `origine-t21` V | ✓ d'une non-disjonction à la méiose d'un parent au caryotype normal · ✗ d'un allèle récessif reçu des deux parents, comme une maladie génique · ✗ de la fécondation, qui ajoute un chromosome | `nd` à `u:6, cnt2:1` (l'étape précédente) ; texte : « les parents d'un enfant trisomique ont, le plus souvent, un caryotype normal [V] » | `fz:1` : gamète n + 1 × gamète normal → œuf, `fzf` « trois chromosomes 21 » |
| `nd-2` Q | ✓ deux : un à n + 1, un à n − 1 · ✗ quatre : deux à n + 1, deux à n − 1 (la division I recopiée) · ✗ deux, tous deux à n + 1 (ce qui manque à l'un est en trop chez l'autre) | `nd:2, u:3` (fin de division I normale), `cnt2:0` ; texte : « À la division II, **dans l'une des deux cellules seulement**, les chromatides sœurs du 21 partent au même pôle. Combien de gamètes anormaux ? » | `u` → 6, `cnt2:1` : n + 1, n − 1, n, n |
| `nd-schema` M | `ctl:'etiq'`, `need` : 4 gamètes ; étiquettes au choix : « 22A + XX », « 22A + X », « 22A » | `nd`, `pr:'X X'`, `nd:1`, `u:6`, gamètes sans étiquette ; texte : « Chez une mère, les deux X partent au même pôle à l'anaphase I. Étiquette chaque ovule. » | chaque gamète touché reçoit l'étiquette choisie ; une erreur fait clignoter le pôle d'origine (indice) ; `apres` : « Tu viens de faire le schéma demandé au bac : paire, anaphase, gamètes. » |
| `turner` Q | ✓ 2n = 45 = 44A + X : une fille · ✗ 2n = 45 = 44A + X : un garçon, il n'a qu'un X (« Turner touche les garçons ») · ✗ 2n = 47 = 44A + XXX : une fille (l'autre gamète de la non-disjonction, 22A + XX, pris pour celui qui féconde) | `nd` de `nd-schema` ; `fg` = l'ovule « 22A », `fp` « 22A + X » ; `fzf` et `nom` cachés ; aucune étape antérieure n'a donné le sexe d'une personne 44A + X | `fz:1`, `fzf` ; `nom` « syndrome de Turner » [V] |
| `gene-ou-chromosome` Q | ✓ 46 chromosomes normaux : une substitution ne se voit pas · ✗ 47 chromosomes : toute maladie héréditaire change le caryotype · ✗ un chromosome raccourci, là où le gène a muté (mutation crue visible au microscope) | `caryotype`, **`vide:1`** (cadre vide, « caryotype à venir ») ; texte : la drépanocytose, due à une substitution dans un gène (rappel, bible P1, SM-A 2026) | `vide:0` : le caryotype `range`, `sx:'XX'`, est dessiné, puis `cnt` 46 ; `apres` : « Le caryotype compte les chromosomes, pas les allèles. » |
| `translocation` V | ✓ est en général saine : tous ses gènes sont présents · ✗ est malade : ses chromosomes sont anormaux (« une translocation se voit toujours ») · ✗ a 47 chromosomes (structure confondue avec nombre) | `caryotype`, `trl:0` puis texte qui définit : deux chromosomes non homologues échangent un segment, sans perte ; pas de compte | `trl:1` (le segment change de chromosome), `cnt` 46 ; `apres` : ses gamètes peuvent être déséquilibrés [V] |

### Partie 9 : le diagnostic prénatal

| Clé | Options | Avant | Caché → Après |
|---|---|---|---|
| `dpn` Q | ✓ une ponction de liquide amniotique, dont on cultive les cellules fœtales · ✗ une échographie du fœtus, qui montre ses chromosomes (image prise pour caryotype) · ✗ une prise de sang des parents, dont on fait le caryotype (oubli de la non-disjonction) | `caryotype`, `vrac`, aucune légende `src` ; texte : « pour connaître le caryotype d'un fœtus, il faut… » | `src` « cellules fœtales, prélevées par amniocentèse » [V] ; `apres` : les deux techniques nommées. **À vérifier** : le terme attendu au Maroc (« choriocentèse » ou « biopsie du trophoblaste ») jusqu'à la transcription de SM-A 2026 ; d'ici là, seul « amniocentèse » est affiché |
| `opinion` Q | ✓ une position, appuyée sur une donnée du document, puis une limite · ✗ la définition et les techniques, sans position (réciter le cours) · ✗ une position nette, sans argument (avis sans données) | même scène ; texte : la consigne `3.3.3`, « Exprimer son opinion … à partir de l'exploitation de données » | `apres` : la méthode en trois temps (bible §2.2) ; la leçon ne donne **aucune** position |

### Partie 10 : au bac (B6). Voir §6.

### Partie 11 : `fin`

Scène `end` : cinq lignes (un trio par question ; fille malade et père sain : pas X ; ⅔ pour un frère sain ;
n + 1 et n − 1 ; le caryotype ne voit pas les gènes) ; les paris `victoria`, `garrod`, `gautier`, `nd-1`
rappelés ; le renvoi piège par piège (B7) : un test pour deux axes → gabarit 1 ; parent sain qui ne transmet
pas → gabarit 2 ; échiquier entier → gabarit 4 ; deux X donc femme, gonosome compté en autosome → gabarit 5 ;
division I recopiée → gabarit 6.

---

## 5. Conceptions erronées → étape et leurre (B5)

| Conception | Source | Étape(s), leurre |
|---|---|---|
| « Récessif veut dire rare » | demande ; ancienne leçon R2 | `couple-decisif` (✗ 3) |
| « Dominant = plus fréquent dans l'arbre » | demande ; ancienne leçon R2 | `dominant-hetero` (✗ 2), `bac-2` (✗ 3) |
| « Un allèle qui finit par s'exprimer est dominant » | items `dominance-mal-deduite` | `couple-decisif` (✗ 2) |
| « Un parent sain ne transmet pas » | demande | `genotypes-parents` (✗ 2) |
| « L'enfant reçoit l'allèle d'un seul parent » | ajoutée | `genotypes-parents` (✗ 3), `quart` (✗ ½) |
| Une mutation nouvelle explique tout cas isolé ; « la maladie saute les parents » | ajoutée | `victoria` (pari : « apparu chez Leopold », « d'un grand-parent ») |
| « Un même test tranche dominance et chromosome » | bible T4 ; items `axes-de-decision-melanges` | `deux-axes` (✗ 2), `bac-2-x` (✗ 2) |
| « Un caractère qui saute une génération est lié au sexe » | bible T4 | `deux-axes` (✗ 3 ; la famille A montre ce saut) |
| « Une maladie liée à X ne touche que les garçons » | demande | `fille-atteinte` (✗ 2) |
| Raisonner pour une fille comme pour un fils | ajoutée | `fille-pere-sain` (✗ 1 : « père sain, fils malade » pris pour un test de X), `fille-atteinte` (✗ 3) |
| Le test « père malade, fille saine » appliqué à un allèle récessif | ajoutée | `fille-pere-sain` (✗ 2) |
| Hémizygotie ignorée (« le père a deux X », « un fils reçoit X de ses deux parents ») | items `hemizygotie-masculine-ignoree` | `v-savoir` (✗ 2), `dominant-x` (✗ 3), `dominant-x-fils` (✗ 2), `retour-victoria` (✗ 3) |
| Y traité comme un autosome, ou comme un X | ajoutée | `y-lie` (✗ 2, ✗ 3) |
| « La dominance dépend du sexe » | ajoutée | `retour-victoria` (✗ 2) |
| Deux allèles d'un gène sur un même chromosome ; ségrégation oubliée | ajoutée | `chromosomes-victoria` (✗ 2, ✗ 3) |
| « Plus d'hommes malades, donc lié à l'X » | bible T4 | `bac-doc` (✗ « compter »), `bac-2-x` (✗ 3) |
| Sous dominance, la fille saine d'un père malade, ou la mère saine d'un fils malade, serait « conductrice » | ajoutée | `dominant-x` (✗ 2), `dominant-x-fils` (✗ 3), `bac-q3` (✗ 3), `bac-p1-qcm` (✗ b) |
| Un enfant malade d'un seul parent sain prouve « récessif » | ajoutée (forme 2022 N) | `dominant-homozygote` (✗ 2), `bac-2` (✗ 2) |
| « On lit la probabilité dans l'échiquier complet » | bible T4 ; items `probabilite-non-conditionnee` | `deux-tiers` (✗ ½) |
| « Le risque change selon les enfants déjà nés » | demande | `independance` (✗ ⅔, ✗ presque nul ; posée sur une naissance nouvelle) |
| « La consanguinité n'a pas d'effet : les allèles se tirent au hasard » | ajoutée | `garrod` (pari : « aussi fréquente ») |
| « La consanguinité crée la maladie » | bible T4 ; SM-A 2026 vrai / faux | `garrod` (révélation 2 : l'allèle vient de l'ancêtre commun) |
| « Les croisements réciproques donnent toujours la même descendance » | bible T2 | `reciproques` (✗ 2) |
| Anomalie de nombre confondue avec maladie génique ; « le caryotype détecte toutes les maladies génétiques » | demande ; bible T5 | `gautier` (« 46 »), `gene-ou-chromosome` (✗ 2, ✗ 3), `origine-t21` (✗ 2) |
| « La trisomie 21 se transmet comme une maladie héréditaire » | bible T5 | `origine-t21` (✗ 2), `dpn` (✗ 3) |
| « Deux X, donc une femme » ; « Turner touche les garçons » | bible T5 | `caryotype-lire` (✗ 2), `turner` (✗ 2) |
| Paires et chromosomes confondus (le groupe des gonosomes lu comme une paire) | bible T5 | `caryotype-lire` (✗ 3) |
| Un gonosome compté parmi les autosomes | items `autosomes-gonosomes-confondus` | gabarit 5 seulement (voir §10, non suivi) |
| Une erreur de méiose ne touche qu'un gamète ; la division I recopiée sur la II | ajoutée | `nd-1` (pari), `nd-2` (✗ 2, ✗ 3) |
| L'autre gamète de la non-disjonction pris pour celui qui féconde | ajoutée | `turner` (✗ 3) |
| « Une translocation se voit toujours dans le phénotype » | bible T5 ; SM-A 2026 | `translocation` (✗ 2, ✗ 3) |
| L'échographie montre les chromosomes | ajoutée | `dpn` (✗ 2) |
| Exprimer son opinion : un avis sans argument, ou réciter | bible §2.2 | `opinion` (✗ 2, ✗ 3) |
| « Même phénotype, même génotype » | bible T2 | `difficultes` (✗ 3), `bac-2-suite` (✗ 2) |
| « L'Homme échappe aux lois de Mendel » | ajoutée | `difficultes` (✗ 2) |
| Calculer avant de lire (l'échiquier en premier geste) | ajoutée | `bac-doc` (✗ « échiquier ») |

---

## 6. Au bac (B6)

Sujets **vérifiés par un second lecteur** (`expression-information-genetique.md`,
`meiose-fecondation-brassages.md`), cités exactement, points **imprimés au corrigé**. Les deux arbres sont
des maladies **autosomiques dominantes** : c'est la forme des sujets transcrits ; la forme récessive (2026 N,
épidermolyse bulleuse, bible T4) n'est pas transcrite.

**Formulations des corrigés** (à reprendre telles quelles dans les lignes de copie) :
- 2022 N, Q3a (0,5) : « Chaque individu malade est issu d'un parent malade (ou la maladie se manifeste dans
  toutes les générations), et puisque les individus I₂ ,II₂ et II₆ sont homozygotes, donc l'allèle
  responsable de la maladie est dominant et l'allèle normal est récessif » ; (0,5) « La maladie touche les
  mâles et les femelles, donc l'allèle responsable de la maladie n'est pas porté par le chromosome Y, Les
  mâles malades sont issus de mères saines, donc l'allèle responsable de la maladie n'est pas porté par le
  chromosome X. → La maladie est portée par un autosome (chromosome non sexuel) ».
- 2024 N, Q3 : « … montre que l'allèle responsable de la maladie est dominant noté M, et l'allèle normal est
  récessif noté m » (0,5) ; « La présence des femmes malades montre que l'allèle morbide n'est pas porté par
  le chromosome Y » (0,25) ; « La femme III₄ est saine issue du père II₃ malade montre que l'allèle
  responsable de la maladie n'est pas porté par le gonosome X » (0,25) ; « Donc l'allèle morbide est porté
  par un autosome » (0,25).
- Les formes « l'allèle responsable est récessif car… » et « porté par X car… » **n'apparaissent dans aucun
  corrigé transcrit** : les lignes récessives de la leçon (`couple-decisif`, `fille-pere-sain`) sont
  écrites sur le même moule (constat, puis « montre que l'allèle (n')est (pas) porté par… », Y avant X) et
  portent « forme indicative » (décision 4).

**L'exemple commenté : SVT, 2024, session normale, Exercice 2 (NS 32F), questions 3 (1,25 pt) et 4.a
(0,5 pt)** ; corrigé NR 32F p. 3. Arbre du Doc. 5 (`FAM.bac24`, d'après la description transcrite), NB
« M et m ».
- **`bac-doc`** Q (indice, second essai) · `arbre`, `src` · texte : l'énoncé de Q3, cité avec son « sic » (« A
  partir du le document 5 … (1,25pts) »), « Premier geste ? ». Options : ✓ « Repérer IV₄ : hétérozygote et
  malade » / ✗ « Compter les hommes et les femmes malades » (fréquence prise pour preuve) / ✗ « Faire
  l'échiquier de III₁ × III₂ » (calculer avant de lire). **Avant** : l'arbre, la légende des sujets, aucun
  individu souligné. **Après** : `win` [IV₄]. Indices : « compter » → « Un nombre de malades prouve-t-il un
  mode ? Cherche l'individu dont l'énoncé donne le génotype. » (ici 4 hommes et 4 femmes malades, calculé) ;
  « échiquier » → « Un échiquier demande des génotypes : les connais-tu déjà ? » (l'échiquier vient en Q4).
- **`bac-q3`** D+Q · **D** : (1) la ligne IV₄ du corrigé · 0,5 pt ; (2) la ligne « femmes malades → pas Y »
  · 0,25 pt. **Q** « Ligne 3 ? » ✓ « La femme III₄, saine, fille du père II₃ malade : l'allèle n'est pas porté
  par X » ✗ « Autant d'hommes que de femmes sont malades : l'allèle n'est pas porté par X » (fréquence prise
  pour preuve) ✗ « La femme III₄, saine, fille du père II₃ malade, est conductrice : l'allèle est sur X »
  (conductrice sous dominance). **Avant** : les deux lignes de `deriv`, la fenêtre sur IV₄ ; II₃ et III₄ non
  soulignés. **Après** : `win` [II₃, III₄] ; `apres` : ligne 4 (0,25) puis Q4.a, « III₁ … m//m » (0,25),
  « III₂ … son père II₁ sain [m] : M//m » (0,25). Aucune phrase sur ce que fait « le correcteur ».

**Le second, que l'élève complète : SVT, 2022, session normale, Exercice 1 (NS 32F), question 3 (a : 1 pt ;
b : 1 pt)** ; corrigé NR 32F p. 2. Arbre du Doc. 4 (`FAM.bac22`), NB « B et b ». L'élève choisit **trois**
lignes de la copie (dominance, chromosome, génotypes).
- **`bac-2`** Q · texte : l'énoncé de 3.a cité. « La ligne de la dominance ? » ✓ « Chaque malade a un parent
  malade, et I₂, II₂, II₆ sont homozygotes : l'allèle est dominant » ✗ « I₂, homozygote et saine, a un fils
  II₁ malade : l'allèle est récessif » (un seul parent sain) ✗ « Les malades sont nombreux dans l'arbre :
  l'allèle est dominant » (dominant = fréquent). **Avant** : l'arbre, I₂, II₂, II₆ non soulignés ;
  **après** : `hl` [I₂, II₂, II₆] ; `apres` : la ligne de dominance du corrigé (0,5).
- **`bac-2-x`** Q · « La ligne du chromosome ? » ✓ « Mâles et femelles malades : pas Y ; mâles malades issus de
  mères saines : pas X » ✗ « Mâles et femelles malades : pas Y ; donc l'allèle est porté par un autosome »
  (un test pour deux axes : X non testé) ✗ « Les mâles malades sont plus nombreux : l'allèle est porté par
  X » (plus d'hommes → X ; 5 hommes, 3 femmes, calculé). **Avant** : l'arbre, la ligne de dominance ; aucun
  individu souligné. **Après** : `win` sur un fils malade et sa mère saine (lu dans `FAM.bac22`) ; `apres` :
  la ligne Y / X du corrigé (0,5), citée.
- **`bac-2-suite`** Q · texte : l'énoncé de 3.b cité. « La ligne des génotypes ? » ✓ « II₅ B//b · II₆ b//b »
  ✗ « II₅ B//B · II₆ b//b » (malade dominant pris pour homozygote ; sa mère I₂ est b//b) ✗ « II₅ B//b · II₆
  B//b » (sain pris pour hétérozygote, contre l'énoncé). **Avant** : l'arbre, sans génotype ; **après** :
  `gt` ; `apres.html` : gamètes « (50%) B/ et (50%) b/ · (100%) b/ » (0,25), échiquier (0,25), « La
  probabilité d'avoir un enfant sain est de ½ (50%) » (0,25), plus la ligne des génotypes (0,25).

**La Partie I (restitution, 25 %, 5 pts ; svt-svt p. 22, svt-sma p. 7-9) : deux items réels, sous leur forme
d'examen.**
- **`bac-p1-qcm`** Q · SVT 2020 R, Partie I, II, donnée 2 (RS 32F ; corrigé RR 32F p. 1, (2,d), 0,5 pt),
  citée avec ses quatre suggestions a-d et la consigne « Copier … les couples ». « Ton couple ? » ✓ « (2, d) »
  ✗ « (2, b) » (raisonnement récessif sous dominance : la mère saine serait conductrice) ✗ « (2, c) »
  (hémizygotie ignorée : le père aurait un autre X à donner). Les options sont les couples, de même forme.
  **Avant** : le texte seul ; **après** : `apres` : « (2,d) », barème 0,5 imprimé.
- **`bac-p1-vf`** Q · SVT 2024 R, Partie I, III, proposition b (RS 32F ; corrigé RR 32F p. 1, (b, Vrai),
  0,25 pt) : « Le diagnostic prénatal permet de détecter des anomalies chromosomiques chez le fœtus. »
  « Écris : » ✓ « (b, Vrai) » ✗ « (b, Faux) : il ne voit que les maladies géniques » (caryotype et gène
  confondus) ✗ « (b, Faux) : il examine les parents, pas le fœtus » (oubli des cellules fœtales).
  **Après** : « (b, Vrai) », barème 0,25 imprimé.
- Les définitions « trisomie » et « arbre généalogique » (SM-A 2026 N, Partie I) vivent dans les fiches de
  mots, **à caler sur le corrigé SM-A 2026 une fois transcrit** ; aucune n'est présentée comme « attendue ».

---

## 7. Les exercices générés (`components/pilote/exercices/genetique-humaine.js`)

Format de `transmission.js` : réponse calculée ; chaque leurre porte `fb` et `erreur` (nom du §5) ; le
gabarit rejette tout tirage où deux options ont la même valeur. Maladies nommées : seulement celles des
sujets et de la bible (Blackfan-Diamond, Charcot, épidermolyse bulleuse, hémophilie, drépanocytose,
alcaptonurie, trisomie 21, Turner, Klinefelter), **avec le mode imprimé par leur source** ; sinon « une
maladie héréditaire ». Barèmes : ceux des corrigés cités, sinon « indicatif ». Individus en indice, « malade »
/ « sain(e) ».

| # | id | Niveau | Capacités | Tirage (paramètres admissibles) | Leurres → conception |
|---|---|---|---|---|---|
| 1 | `mode-arbre` | 2 | `svt-svt 3.3.1`, `svt-sma 1.3.1`, `svt-svt 3.2.1`, `svt-sma 1.2.1` | arbre de 3 ou 4 générations, 8 à 16 individus, construit par le code ; mode tiré : autosomique récessif (40 %), autosomique dominant (30 %), X récessif (20 %), X dominant (5 %, forme du QCM 2020 R), Y (5 %, aucune maladie nommée) ; donnée ajoutée au besoin « X est homozygote / hétérozygote » (formes 2022 N, 2024 N). **Contrainte** : le code énumère les génotypes et garde l'arbre seulement si un seul mode reste compatible et si le trio décisif existe. Questions : la ligne « dominance », puis la ligne « chromosome » (Y avant X, comme les corrigés), chacune avec l'individu décisif ; sous dominance, le critère X est tiré entre « père malade, fille saine » (2024 N) et « fils malade, mère saine » (2022 N) | un test pour deux axes ; récessif = rare ; dominant = fréquent ; plus d'hommes → X ; sauter une génération → X ; conductrice sous dominance ; fille traitée comme un fils ; Y traité comme un autosome |
| 2 | `genotypes-arbre` | 1-2 | idem | mode donné, 2 à 4 individus désignés ; réponse : génotype certain, ou « N//N ou N//n » | même phénotype, même génotype ; parent sain qui ne transmet pas ; homme `X^H X^h` ; notation `//` pour un gène de X |
| 3 | `risque-enfant` | 2 | idem, plus `svt-pc 2.4.1` (cas X, variante « animal à gonosomes XY ») | couples : N//n × N//n ; M//m × m//m ; `X^H X^h` × `X^H Y` ; `X^H X^h` × `X^h Y` ; question tirée : « un enfant malade », « un enfant sain », « un fils malade » (sachant que c'est un fils), « une fille malade », « un garçon malade » (parmi tous les enfants) ; l'élève choisit la ligne des gamètes et la conclusion (barème : 2024 N Q4b, 0,5 + 0,25) ; **une question sur deux** : la représentation chromosomique du croisement (quel schéma : chromosomes porteurs d'allèles, des parents aux gamètes puis à l'œuf ; autosomes, puis X et Y) | ½ par un seul parent ; ¾ / ¼ inversés ; « fils malade » parmi les fils confondu avec parmi tous ; 0 pour une fille quand le père est malade ; deux allèles sur un même chromosome ; gamète à deux chromosomes de la paire |
| 4 | `porteur-conditionnel` | 3 | `svt-svt 3.3.1`, `svt-sma 1.3.1` | **au-delà des sujets transcrits** (⅔ comme 1/6) : frère ou sœur sain(e) d'un malade (autosomique récessif) → ⅔ ; second temps optionnel : conjoint N//n (⅔ × ¼ = 1/6) ou N//N (0) | échiquier entier (½) ; ¾ ; oubli de la pondération (¼) |
| 5 | `formule-caryotype` | 1 | `svt-svt 3.1.2`, `svt-sma 1.1.2`, `svt-svt 3.3.2`, `svt-sma 1.3.2` | caryotype tiré : ♀ ou ♂ normal, trisomie 21 (♀ ou ♂), Turner, Klinefelter ; demander le nombre, la formule (forme 44A, et 22AA quand la notation sera vérifiée ; formules marquées « à vérifier » au §3.3 non tirées avant vérification), le sexe, le type (nombre ou normal) ; une fois sur cinq, une maladie génique (drépanocytose) : « que montre son caryotype ? » | deux X donc femme ; Turner garçon ; gonosome compté en autosome ; paires comptées pour des chromosomes ; mutation visible au caryotype |
| 6 | `non-disjonction` | 2-3 | `svt-svt 3.3.2`, `svt-sma 1.3.2` | division (I ou II), parent (mère ou père), paire (21 ou gonosomes) ; **niveau 2** : compléter le schéma (étiqueter les cellules de l'anaphase et les quatre gamètes, n + 1 / n − 1 / n), puis la formule de l'œuf avec un gamète normal tiré ; niveau 3 : à rebours, « quel parent, quelle division ? » seulement pour les cas à réponse unique (Klinefelter X de la mère + XY du père → division I du père) | un seul gamète anormal ; division I recopiée en II ; deux n + 1 en division II ; l'autre gamète pris pour celui qui féconde |

Le diagnostic prénatal et l'opinion (`3.3.3` / `1.3.3`) n'ont pas de gabarit : une opinion ne se note pas par
un tirage (question 4 du §9).

---

## 8. Trois étapes rédigées en exemple

### 8.1 `couple-decisif` (prouver la récessivité)

```js
{ cle: "couple-decisif", beat: 3, scene: "arbre", sujet: "deux parents sains, un enfant malade",
  set: { fam: "A", leg: 1, gt: {}, win: [], q: 0, cd: 0 },
  text: ["Regarde le couple II₃ et II₄ : tous deux sains.", "Leur fils III₂ est malade.",
    { t: "L’allèle responsable de la maladie est-il dominant ou récessif ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: ["II3", "II4", "III2"], wcap: "deux parents sains → un enfant malade" }, d: 700 }],
    ...VF([
    ["récessif : III₂ a reçu cet allèle de deux parents sains", true,
     "Oui. Si l’allèle était dominant, le parent qui l’a transmis à III₂ serait malade ; or II₃ et II₄ sont sains."],
    ["dominant : il s’exprime chez III₂, pas chez ses parents", false,
     "Tu as pris « il apparaît » pour « il domine ». Un allèle dominant s’exprime chez tout porteur : le parent qui l’a transmis serait malade.",
     "D’où vient l’allèle de III₂ ? S’il était dominant, que verrait-on chez ce parent ?"],
    ["récessif : peu de personnes sont malades dans la famille", false,
     "La conclusion est juste, la raison ne l’est pas. Le nombre de malades ne dit rien de la dominance ; c’est le couple sain et son enfant malade qui la prouvent.",
     "Une maladie dominante peut-elle être rare ? Cherche un couple et son enfant."]]),
    apres: { html: "Ligne de copie : « II₃ et II₄, sains, ont un fils malade, III₂ : cela montre que l’allèle responsable de la maladie est récessif. » (forme indicative)" } } }
```
Avant / après : voir §4, partie 3. Rien à l'écran ne nomme le mode ; la fenêtre n'existe qu'à la révélation.
Le retour juste ne dit pas « porteurs » : les génotypes N//n restent la réponse de `genotypes-parents`.

### 8.2 `fille-pere-sain` (écarter « porté par X »)

```js
{ cle: "fille-pere-sain", beat: 3, scene: "arbre", sujet: "fille malade, père sain : pas sur X",
  set: { fam: "A", leg: 1, gt: {}, win: ["II3", "II4", "III2"], wcap: "récessif : prouvé · chromosome : ?", q: 0 },
  text: ["Teste l’hypothèse « gène porté par X » : l’allèle récessif s’écrirait <i>X<sup>n</sup></i>.",
    { t: "Quel couple père-enfant de l’arbre la contredit ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { win: ["II2", "III1"], wcap: "fille malade, père sain : pas sur X" }, d: 700 }],
    ...VF([
    ["II₂ et sa fille III₁ : père sain, fille malade", true,
     "Oui. Malade, III₁ serait X<sup>n</sup>X<sup>n</sup> ; son père, qui lui donne son seul X, serait X<sup>n</sup>Y, donc malade. Or II₂ est sain."],
    ["II₃ et son fils III₂ : père sain, fils malade", false,
     "Tu as raisonné pour un fils comme pour une fille. Un fils reçoit le Y de son père et son seul X de sa mère : ce couple ne teste pas X.",
     "D’où vient le X d’un fils ?"],
    ["I₁ et sa fille II₁ : père malade, fille saine", false,
     "Ce test écarte X pour un allèle dominant. Ici l’allèle est récessif : II₁ peut avoir reçu X<sup>n</sup> de son père et rester saine.",
     "Si l’allèle est récessif, une fille qui reçoit un seul X<sup>n</sup> est-elle malade ?"]]),
    apres: { html: "Ligne de copie : « La présence de femmes malades montre que l’allèle n’est pas porté par le chromosome Y ; la fille III₁ malade, issue du père II₂ sain, montre qu’il n’est pas porté par le chromosome X ; donc l’allèle est porté par un autosome. » (forme indicative)" } } }
```
Avant : la fenêtre de `deux-axes` sur le trio, légende « chromosome : ? » ; aucun génotype écrit (d'où l'ordre
`fille-pere-sain` avant `genotypes-parents`) ; légende sans « conductrice ». Le texte ne rappelle pas d'où
une fille reçoit ses X (vu dans `v-savoir`) : c'est l'objet du choix. L'élève repère lui-même le couple
décisif parmi trois couples de l'arbre, de même forme (premier geste de `bac-doc`). Les trois options ont
45 à 46 caractères (A5). Un seul changement : la fenêtre glisse.

### 8.3 `caryotype-lire` (lire un caryotype)

```js
{ cle: "caryotype-lire", beat: 8, scene: "caryotype", sujet: "la formule chromosomique",
  set: { mode: "range", sx: "XXY", t21: 0, num: 1, cnt: 0, frm: 0, nom: 0, hl: null, orig: 0, tit: "Le caryotype d’une personne" },
  text: ["Voici le caryotype d’une personne : ses chromosomes, photographiés pendant une mitose, rangés par paires.",
    "Compte-les, puis regarde la dernière place.",
    { t: "Quelle est sa formule chromosomique ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cnt: 1, hl: "G" }, d: 600 }, { p: { frm: 1, nom: 1 }, d: 600 }],
    ...VF([
    ["2<i>n</i> = 47 = 44A + XXY : un homme", true,
     "Oui : 44 autosomes et trois gonosomes. Avec un Y, c’est un homme, malgré ses deux X : le syndrome de Klinefelter."],
    ["2<i>n</i> = 47 = 44A + XXY : une femme", false,
     "Tu as lu le sexe sur le nombre de X. Une personne 44A + XXY est un homme : c’est le syndrome de Klinefelter.",
     "Regarde le groupe des gonosomes : y a-t-il un Y ?"],
    ["2<i>n</i> = 46 = 44A + XY : un homme", false,
     "Tu as compté le groupe des gonosomes comme une paire. Compte les chromosomes un par un : la dernière place en porte trois.",
     "Combien de lettres sous la dernière place ?"]]),
    apres: { html: "Une écriture possible (forme indicative) : le nombre total, puis le détail, 2<i>n</i> = 47 = 44A + XXY." } } }
```
Avant : titre « Le caryotype d'une personne » (pas celui de `v-savoir`), 23 places numérotées, lettres X, X, Y
sous le groupe final (donnée), **ni** compte, **ni** formule, **ni** surlignage, sous-titre « chromosomes
rangés par paires, numérotés » (la ligne « 22 paires d'autosomes et 1 paire de gonosomes (XY) » de la scène
d'origine est retirée). Le retour du leurre 2 s'en tient au fait sourcé (Klinefelter : « phenotypically
male » [V]) : ni règle générale sur le Y, ni formule de Turner. Les trois options diffèrent par le compte ou
le sexe : la consigne « Compte-les » est testée. Étape précédente (`gautier`) : elle n'a laissé que « 47 » et
« trisomie 21 », sans formule.

---

## 9. Histoire, sources, à vérifier, questions

**Histoire (3 places, chacune un pari).**
1. **Victoria et l'hémophilie** (`victoria`, `retour-victoria`). [V] Leopold, duc d'Albany (1853-1884), « the
   first member of the family to manifest haemophilia » ; « none of her three elder sons did » ; « her
   daughters Alice and Beatrice were confirmed carriers » ; maladie liée à l'X, « the trait is recessive » ;
   origine probablement *de novo* (non affichée) ([Haemophilia in European royalty](https://en.wikipedia.org/wiki/Haemophilia_in_European_royalty),
   relu le 2026-12-03). **Albert non hémophile** : déduit de « the first member of the family to
   manifest » (Leopold, né du vivant d'Albert) et de l'arbre de la page, qui note Albert « XY » non atteint
   [S] ; la page ne le dit pas en toutes lettres. Albert est dessiné sain sur cette base ; **à relire** par le
   second lecteur avant mise en ligne, et dessiné en trait neutre sans `gt` si la relecture refuse la
   déduction. L'arbre ne dessine que deux des cinq filles, et le dit. L'hémophilie B (Romanov) n'est pas
   affichée (B4).
2. **Garrod, 1902** (`garrod`). [V] alcaptonurie « more likely to occur in the children of first cousins »,
   « autosomal recessive pattern », avec Bateson ([Archibald Garrod](https://en.wikipedia.org/wiki/Archibald_Garrod)).
   Le pari porte sur cette observation ; l'ancêtre commun n'est dessiné qu'à la révélation.
3. **Marthe Gautier, 1958-1959** (`gautier`). [V] mai 1958, « an additional chromosome in the cells of a
   trisomic boy » ; publication en janvier 1959 aux *Comptes rendus*, Lejeune premier auteur, Gautier
   (écrite « Gauthier ») deuxième, Turpin dernier ; la Fondation Lejeune conteste son rôle, le comité
   d'éthique de l'Inserm le reconnaît ([Marthe Gautier](https://en.wikipedia.org/wiki/Marthe_Gautier)). La
   leçon dit le fait et les trois noms, sans trancher la controverse. « 47 » est calculé (46 + 1).

**Faits médicaux affichés, et leur source.** Trisomie 21 : chromosome 21 en plus dans 94 % des cas, parents
« typically genetically normal », amniocentèse ou choriocentèse pour confirmer, échographie pour dépister
[V] ([Down syndrome](https://en.wikipedia.org/wiki/Down_syndrome)) ; aucun pourcentage n'est affiché.
Klinefelter : 47,XXY, « phenotypically male », « not an inherited condition » [V]
([Klinefelter](https://en.wikipedia.org/wiki/Klinefelter_syndrome)). Turner : 45,X, « only occurs in
females » (sans mosaïque), « most cases are not inherited » [V] ([Turner](https://en.wikipedia.org/wiki/Turner_syndrome)).
Translocation réciproque équilibrée : « do not experience any phenotypic effects », gamètes possiblement
déséquilibrés [V] ([Chromosomal translocation](https://en.wikipedia.org/wiki/Chromosomal_translocation)).
Drépanocytose par substitution : bible P1 et SM-A 2026 II-3 [S]. Tjio et Levan (46) : non affiché ici, déjà
dans `meiose`. Items de Partie I : `meiose-fecondation-brassages.md`, 2020 R II (corrigé (2,d)) et 2024 R
III b (corrigé Vrai), statut « vérifié, second lecteur ».

**Non sourcé, à vérifier avant mise en ligne (rien de ceci n'est affiché).**
- Aucun corrigé transcrit d'arbre **récessif** ni **lié à X** ni **lié à Y** : les lignes de copie de ces
  formes sont « indicatives ». Transcrire SVT 2026 N (épidermolyse bulleuse, hamster) les fixerait.
- La notation d'un génotype lié à X dans les corrigés (`X^H X^h` ou `X^H//X^h`) et de ses gamètes.
- La formule : « 44A » (bible T5, leçon `meiose`) ou « 22AA » ; « 45A + XY » pour la trisomie 21 (aucune
  source) ; la note de `verification-svt.md` (§6) écrit « Turner 44AA + X », incohérent avec « AA = une
  paire » (QCM « 38AA + ZZ ») : probablement une erreur de relevé, à relire sur le sujet SM-A 2026.
- Le terme du prélèvement attendu au Maroc (« choriocentèse », « biopsie du trophoblaste ») : SM-A 2026.
- SM-A 2026 N, Partie I (définitions, techniques acceptées, vrai / faux) et SVT 2024 N, Partie I
  (Klinefelter) : connus par la bible seulement, non transcrits.
- « Les difficultés de l'étude chez l'Homme » (`difficultes`) : raisonnement, aucune source citée.
- « C'est la présence du Y qui décide du sexe » : déduite des pages Klinefelter et Turner, pas lue comme
  telle ; **retirée de l'écran** (retour de `caryotype-lire`).
- Que la leçon `meiose` couvre les caryotypes d'autres espèces (`3.1.2`, §1.3).
- Pour PC : un exemple non humain sourcé (drosophile) pour `reciproques` et le gabarit 3 ; d'ici là,
  « un animal à gonosomes XX / XY », sans espèce nommée.
- Le poids exact du chapitre dans l'épreuve PC (`svt-pc.yaml`).

**Questions au propriétaire.**
1. **Codominance** : réglée (décision 1).
2. **Scène `nd`** : réglée (décision 2) ; ses ajouts `al` et `ctl:'etiq'` restent dans la même scène.
3. **Victoria** comme énigme : une famille réelle, une maladie grave ; le ton reste factuel. D'accord ?
4. **Opinion sur le diagnostic prénatal** : la leçon enseigne la forme (position, donnée, limite) et ne
   prend aucune position ; pas de gabarit. D'accord ?
5. **Sujets réels** : 2024 N et 2022 N ne servent qu'en partie 10 ; les parties 5 et 6 utilisent des
   familles inventées de même forme, pour ne pas montrer la réponse avant le bac.
6. **PC** (nouvelle) : la capacité `svt-pc 2.4.1` a un cas « gène lié au sexe » que `transmission` ne couvre
   pas. Le plan propose un parcours PC partiel dans cette leçon (§1.4). Si le kit ne permet pas de parcours
   par filière, préférez-vous porter le noyau « gène lié à X + réciproques » dans `transmission` ?

## Décisions prises le 2026-12-03 (par délégation du propriétaire)

1. La codominance n'entre pas ici : un complément de quatre étapes à la leçon « transmission », plus tard, une fois le sujet SVT 2026 transcrit.
2. La scène `nd` (non-disjonction, copie adaptée de `division`) est accordée, en plus de `arbre` et `caryotype`.
3. Les notations d'un génotype lié à X et d'une formule chromosomique se règlent sur les sujets et corrigés transcrits (`docs/sujets/svt/`) : la critique de fidélité tranche ; à défaut de source, `X^H X^h` et « 44 A + XY », marquées « à vérifier » dans le plan, et la leçon n'affirme jamais « le corrigé exige ».
4. Les formulations « forme indicative » restent présentées comme une rédaction possible, pas comme celle du corrigé.
5. Aucun fait historique ou médical non vérifié n'est affiché.
6. Victoria comme énigme (§9 q. 3) : oui, sur un ton factuel ; l'arbre dit qu'il est simplifié.
7. L'opinion sur le diagnostic prénatal (§9 q. 4) : la leçon enseigne la forme (position, donnée, limite), ne prend aucune position, et n'a pas de gabarit d'exercice.
8. Les sujets réels 2022 N et 2024 N ne servent qu'en partie 10 (§9 q. 5) : oui.
9. PC (§9 q. 6) : la leçon est déclarée pour SVT et SM-A seulement. Le noyau « gène lié à X + croisements réciproques » de `svt-pc 2.4.1` ira dans le complément de `transmission`, avec la codominance (décision 1). Aucun parcours par filière n'est construit dans le lecteur.

---

## 10. Critiques traitées (2026-12-03)

**Changé (pédagogie).**
- Famille A refaite : le trio décisif est [II₃, II₄, III₂] (un **fils** malade, X reste ouvert) ; la fille
  malade de père sain est ailleurs ([II₂, III₁]) ; I₁ malade rend visible le saut de génération (prise du
  leurre 3 de `deux-axes`). Le leurre 2 de `deux-axes` ne dit plus « porteurs ».
- La fenêtre « glisse » vraiment : `deux-axes` garde la fenêtre et change sa légende, `fille-pere-sain`
  la déplace ; un changement par étape.
- `fille-pere-sain` : la phrase « Une fille reçoit un X de son père et un X de sa mère » est retirée ;
  l'élève choisit le couple décisif parmi trois couples de l'arbre (proposition « à discuter » suivie :
  le premier geste de `bac-doc` est pratiqué avant le bac).
- Titres de parties neutres (« Une autre famille », « Les chromosomes sexuels », « Compter les
  chromosomes ») ; `dominant-homozygote` n'écrit plus de génotype.
- `couple-decisif` : le retour juste ne dit plus « le portent sans l'exprimer ».
- `gene-ou-chromosome` : cadre vide avant la réponse (`vide:1`).
- `independance` : nouvel événement (III₄ naît malade), leurres ⅔ et « presque nul ».
- `difficultes` : la phrase « on ne fait pas de croisement chez l'Homme » est remplacée par la question
  « comme on étudie la drosophile ».
- `caryotype-lire` : retour du leurre 2 réduit au fait sourcé (ni « le Y décide », ni Turner) ; un leurre
  de compte (2n = 46) remplace « 45A + XY » ; titre propre.
- `victoria` : pari sur ce que la scène tranche (d'un parent / apparu chez Leopold / d'un grand-parent) ;
  [[conductrice]] posée dès la révélation ; source donnée pour Albert (déduction, à relire).
- `garrod` : prédiction de l'observation ; l'ancêtre commun n'apparaît qu'à la révélation.
- `rappel` : aucune grille avant la réponse ; options « phénotype, génotype » ; déplacé en fin de partie 5
  (34 %, règle A8).
- Test « fils malade, mère saine → pas sur X » enseigné (`dominant-x-fils`) ; la ligne X / Y de 2022 est
  choisie par l'élève (`bac-2-x`) ; `bac-2` ✗3 change de conception.
- `nd-2` : « dans l'une des deux cellules seulement » écrit dans le texte. `turner` : `nom` ajouté à la scène
  `nd`, le sexe n'est donné par aucune étape antérieure.
- `dpn` : leurres de même poids technique ; seul « amniocentèse » affiché, l'autre terme « à vérifier ».
- `bac-doc` devient une Q avec indice ; l'indice de « compter » renvoie à la fréquence prise pour preuve.
- `reciproques` déplacé en fin de partie 6. `trois-questions` fondue dans l'`apres` de `victoria`.

**Changé (fidélité).**
- PC : capacité `svt-pc 2.4.1` (p. 11) ajoutée, parcours partiel déclaré (§1.4), question 6 au propriétaire.
- Colonne « page » au §1.1 ; poids corrigé (§1.4 : recouvrement 18 % p. 12 ; examen p. 22).
- Schéma de non-disjonction produit par l'élève (`nd-schema`, M) et au niveau 2 du gabarit 6.
- Interprétation chromosomique : `chromosomes-victoria` et une question sur deux du gabarit 3.
- Y : étape `y-lie`, mode Y (5 %) dans le gabarit 1 ; lignes de copie Y avant X.
- Lignes de copie sur le moule des corrigés (« montre que l'allèle n'est pas porté par le chromosome… »).
- Individus en indice (II₁) et « malade » partout (sous-titres, `wcap`, lignes de copie).
- « 45A + XY » ajoutée au §3.3 « à vérifier » et non affichée ; `caryotype-lire` ne s'y appuie plus.
- `caryotype-lire` : « Au bac : » remplacé par « Une écriture possible (forme indicative) : ».
- Partie I : `bac-p1-qcm` (2020 R, (2,d)) et `bac-p1-vf` (2024 R, Vrai), sous leur forme d'examen ;
  définitions SM-A dans les fiches, « à caler ».
- `turner` ✗3 : « 2n = 47 = 44A + XXX », qui porte bien la conception annoncée.
- « À discuter » suivis : ⅔ marqué « au-delà des sujets transcrits » ; mutation présentée comme rappel pour
  SM-A ; limite « caryotype humain » notée « à vérifier » ; histoire jamais « au bac » ; notation X laissée
  à la transcription de 2026.

**Non suivi, et pourquoi.**
- `opinion` avec une donnée (pédagogie, « à discuter ») : aucune donnée chiffrée vérifiée (risque de
  l'amniocentèse) ; décision 5. À reprendre dès qu'une source est lue.
- `fille-atteinte` remplacée par « fils malade, mère saine » (pédagogie, « à discuter ») : le test manquant
  a sa propre étape (`dominant-x-fils`) ; `fille-atteinte` reste, seule étape qui affronte « X ne touche que
  les garçons ».
- `origine-t21` et `translocation` : laissées en « Vérifie » telles quelles, comme la critique l'admet.
- « Un gonosome compté parmi les autosomes » n'a plus de leurre dans la leçon (le leurre « 45A + XY »
  reposait sur une formule non sourcée) : il reste dans le gabarit 5 ; à remettre en leçon quand la notation
  sera vérifiée. Écart assumé à B5.
- Gemini : aucune remarque produite (le script `web/scripts/gemini-plan.mjs` est absent de `web/`) ; rien à
  traiter ici, la décision sur le script ne relève pas de ce plan.
- Pour PC, la critique proposait aussi de porter le noyau dans `transmission` : ce plan ne modifie pas
  l'autre leçon ; la voie est laissée au propriétaire (question 6).
