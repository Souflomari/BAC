# Probabilités et géométrie dans l'espace : ce que le bac demande, et le découpage en six leçons

> **Statut : relevé et découpage proposés le 24 décembre 2026. Rien n'est construit.** Ce document précède six plans :
> [`denombrement`](denombrement.md) · [`probabilites-conditionnelles`](probabilites-conditionnelles.md) ·
> [`variable-aleatoire`](variable-aleatoire.md) · [`probabilites-sm`](probabilites-sm.md) ·
> [`geometrie-plans-spheres`](geometrie-plans-spheres.md) · [`geometrie-produit-vectoriel`](geometrie-produit-vectoriel.md).
>
> **Sources.** SExp : `docs/sujets/maths/{denombrement,probabilites-conditionnelles,geometrie-espace}.md` (2018 N, 2019 N, 2022 N, 2023 N,
> 2024 N, vérifiés) ; les onze autres sessions ouvertes pour ce relevé, dix sur les scans d'AlloSchool et une (2025 R) dans une version retapée ; une partie est transcrite dans
> [`_incoming/maths-probabilites-espace-2010-2025.md`](../../sujets/_incoming/maths-probabilites-espace-2010-2025.md) (lue deux fois, pas de second lecteur).
> 2025 R n'existe en ligne que retapée : elle compte dans les tableaux, elle n'est citée nulle part.
> **Contrôle.** Toutes les valeurs imprimées par les 32 exercices SExp et les 7 exercices SM ont été recalculées par script (tirages énumérés un à
> un, géométrie en calcul formel). Aucune ne contredit un énoncé. Les corrigés des dix entrées `bank.yaml` de ces notions (2018 N à 2024 N) ont été relus ligne à ligne : aucun écart.

## 1. En une page

| | SExp (PC, SVT) | SM |
|---|---|---|
| Géométrie dans l'espace | un exercice de 3 points dans les **16 sessions** où l'épreuve suit le format courant | hors du cadre (relève de la 1ère Bac, `maths-sm.yaml` l. 144) |
| Probabilités | un exercice de 2 à 3 points dans les mêmes **16 sessions** | **0 session normale** ; 7 rattrapages sur les 15 de 2010 à 2025 ouverts ou recensés (2014 R ne l'est pas) |
| Poids au cadre | géométrie 15 % ; complexes et probabilités ensemble 30 % | arithmétique et probabilités ensemble 15 % |
| Calculatrice | non programmable autorisée | interdite (« L'usage de la calculatrice n'est pas autorisé », page 1 depuis 2015 R) |

Les 16 sessions SExp : normale et rattrapage de 2016 à 2019 et de 2022 à 2025. En 2020 et 2021, les pages de composition lues n'annoncent ni l'un ni l'autre.
Sur les vingt sessions de 2016 à 2025, c'est donc 16 sur 20 (`CENSUS.md` classe 2020 N et 2021 N « atypiques » ; 2020 R et 2021 R : page 1 seule lue).
**À deux, ces exercices font 5 à 6 points sur 20 dans chacune de ces 16 sessions, en PC et en SVT.**

**Corrigé ailleurs à l'intégration.** Le dépôt écrivait « 6 rattrapages SM sur 13 » (bible, `01-programme-bac-maroc.md`). Avec 2019 R (un exercice de 3 points) et
2021 R (aucun), ouverts pour ce relevé, c'est 7 sur 15. Les rattrapages SM 2020, 2022, 2023, 2024 et 2025 sont repris de `CENSUS.md`, pas relus ici.

## 2. Les probabilités en SExp, question par question

Un code par question. **C** compter pour une probabilité · **I** intersection · **N** indépendance · **K** conditionnelle, arbre, probabilités totales ·
**L** loi d'une variable aléatoire (avec E(X) quand la question la joint) · **B** expérience répétée, loi binomiale.

| Session | Tirage | Questions (points) |
|---|---|---|
| 2016 N | 2 simultanées parmi 10 | 1 C (1) · 2a L (0,5) · 2b L (1,5) |
| 2016 R | 2 successives sans remise parmi 10 | 1 C (1) · 2 B (2) |
| 2017 N | 3 simultanées parmi 8 | 1 C (1,5) · 2a L (0,5) · 2b L (1) |
| 2017 R | 4 simultanées parmi 10 | 1 C (1,5) · 2a L (0,5) · 2b L, E(X) (1) |
| 2018 N | 3 simultanées parmi 9 | 1 C (1,5) · 2a B (0,5) · 2b B (1) |
| 2018 R | 2 simultanées parmi 12 | 1 C (1,5) · 2a I (0,5) · 2b N (0,5) · 3 K (0,5) |
| 2019 N | 3 simultanées parmi 10 | 1 C (2) · 2 C, contraire (1) |
| 2019 R | 3 successives **avec** remise parmi 6 | 1 C (2) · 2 C (1) |
| 2022 N | 3 simultanées parmi 10 | 1 à 4 C (4 × 0,75) |
| 2022 R | 3 simultanées parmi 12 | 1a C (0,75) · 1b K et N (0,75) · 2a L (1) · 2b L (0,5) |
| 2023 N | une boule de U₁ passe dans U₂, puis une de U₂ | 1a C (0,5) · 1b K, arbre (0,5) · 2 K (0,75) · 3 L (0,25 + 0,5 + 0,5) |
| 2023 R | 2 simultanées parmi 6, puis successives jusqu'à la première blanche | 1a, 1b C (0,5 + 0,5) · 1c B (0,5) · 2 L (0,25 + 0,25 + 0,5 + 0,5) |
| 2024 N | 2 simultanées parmi 7 | 1, 2 C (0,5 + 0,5) · 3 I (0,5) · 4 N (0,5) |
| 2024 R | 3 successives sans remise parmi 8 | 1 à 4 C (0,25 + 0,5 + 0,75 + 0,5) |
| 2025 N | 2 simultanées parmi 6 | 1a, 1b C (0,5 + 0,5) · 1c N (0,5) · 2a B (0,75) · 2b B, E(X) (0,25) |
| 2025 R | 2 successives sans remise parmi 7 | 1a, 1b C (0,5 + 0,5) · 2a I (0,5) · 2b, 2c K (0,5 + 0,5) |

| Tâche | Points sur 45 | Questions sur 61 | Sessions sur 16 |
|---|---|---|---|
| **C** compter pour une probabilité | **24,25 (54 %)** | 28 | **16** |
| **L** loi d'une variable aléatoire | 9,25 (21 %) | 15 | 6 |
| **B** répétition, binomiale | 5 (11 %) | 6 | 4 |
| **K** conditionnelle, arbre | 3,5 (8 %) | 6 | 4 |
| **I** intersection | 1,5 (3 %) | 3 | 3 |
| **N** indépendance | 1,5 (3 %) | 3, et une demi-question (2022 R, 1b) | 3, ou 4 avec 2022 R |

Ce que les tableaux disent :
- **Le tirage simultané domine** : 11 sessions sur 16. Successif sans remise : 4 (2016 R, 2023 R, 2024 R, 2025 R). Avec remise : 1 (2019 R). Deux urnes : 1 (2023 N).
- **La valeur est donnée environ deux fois sur trois** (« Montrer que p(A) = … ») : il reste alors à montrer le comptage. Une fois sur trois, l'élève doit trouver seul (2019 N, 2 ; 2022 N, 2 et 4 ; 2023 R, 1a ; 2024 R, 2 et 4).
- **« Au moins »** revient en 2019 N, 2022 N, 2022 R, 2023 R et 2024 R. En 2024 R, l'événement contraire vient d'être calculé ; en 2019 N, il faut le trouver et le compter.
- **Une somme de numéros** revient deux fois (2018 R, 2024 N). La réunion avec tirages communs, au cadre, n'est demandée par aucun des sujets lus.
- **Une loi, ou une répétition**, dans 9 sessions sur 16 (2023 R a les deux). L'espérance : 2017 R et 2025 N. **La variance : jamais.** Le cadre demande pourtant « ses différents paramètres ».
- La même session enchaîne : ce qui est compté à la question 1 sert aux suivantes. Une valeur donnée se réutilise même si on ne l'a pas démontrée.

## 3. La géométrie dans l'espace en SExp, question par question

**PV** produit vectoriel de coordonnées données · **PL** équation d'un plan · **SP** sphère (équation, centre, rayon, un point dessus) · **DP** distance d'un point à un plan, et
position du plan et de la sphère · **CE** le point H (centre du cercle, point de contact, droite et plan) · **PA** représentation paramétrique · **DS** droite et sphère ·
**AI** aire, distance d'un point à une droite · **OR** orthogonalité, droites et plans perpendiculaires.

| Session | Questions (points) |
|---|---|
| 2016 N | 1a PV (0,5) · 1b PL (0,5) · 2a SP (0,5) · 2b DP (0,5) · 3a PA (0,5) · 3b CE (0,5) |
| 2016 R | 1a PV (0,5) · 1b PL (0,5) · 2 SP (0,5) · 3a DP (0,75) · 3b CE (0,75) |
| 2017 N | 1a PL (0,5) · 1b DP (0,75) · 2a PA (0,25) · 2b DS (0,75) · 3 PV et AI (0,75) |
| 2017 R | 1a SP (0,5) · 1b DP (0,5) · 1c CE (0,5) · 2a PA (0,25) · 2b PV et DS (0,75) · 2c DS (0,5) |
| 2018 N | 1 PV et PL (1) · 2 SP (0,5) · 3a PA (0,25) · 3b CE (0,5) · 4 DP (0,75) |
| 2018 R | 1 SP (0,5) · 2 PL (0,5) · 3a PA (0,5) · 3b CE (0,5) · 4a, 4b DP (0,25 + 0,75) |
| 2019 N | 1a PV (0,75) · 1b PL (0,5) · 2 SP (0,75) · 3a, 3b DP (0,5 + 0,5) |
| 2019 R | 1a PV (0,75) · 1b PL (0,5) · 2 SP par ME⃗·MF⃗ = 0 (0,75) · 3a, 3b DP (0,5 + 0,5) |
| 2022 N | 1a PV (0,5) · 1b PL (0,25) · 2 SP (0,5) · 3 DP (0,5) · 4a PA (0,25) · 4b DS (0,5) · 4c AI (0,5) |
| 2022 R | 1a, 1b OR (0,25 + 0,5) · 1c DS (0,25) · 2 PA (0,5) · 3a PL (0,5) · 3b, 3c DP (0,5 + 0,5) |
| 2023 N | 1a PV (0,25) · 1b AI (0,5) · 2a, 2b DP (0,25 + 0,5) · 3a SP (0,5) · 3b DP (0,5) · 4 PL (0,5) |
| 2023 R | 1a PV (0,5) · 1b PL (0,25) · 1c DP (0,5) · 2a, 2b CE (0,5 + 0,5) · 3a DP (0,25) · 3b OR (0,5) |
| 2024 N | 1 PL (0,25) · 2 SP (0,25) · 3a, 3b DP (0,5 + 0,5) · 4a PA (0,5) · 4b CE (0,5) · 4c OR (0,5) |
| 2024 R | 1a PL (0,5) · 1b OR (0,5) · 2a SP (0,5) · 2b DP (0,5) · 3a PL (0,25) · 3b OR (0,5) · 3c DP (0,25) |
| 2025 N | 1a, 1b SP (0,25 + 0,5) · 2a DP (0,25) · 2b AI (0,5) · 3a PV (0,5) · 3b PL (0,25) · 3c, 4 DP (0,25 + 0,5) |
| 2025 R | 1a PV (0,5) · 1b PL (0,25) · 2a DP (0,5) · 2b PA (0,25) · 2c CE (0,5) · 2d SP (0,5) · 3 DS (0,5) |

| Tâche | Points sur 48 | Questions sur 100 | Sessions sur 16 |
|---|---|---|---|
| **DP** distance, plan et sphère | **13 (27 %)** | 27 | **16** |
| **SP** sphère | 7 (15 %) | 14 | 13 |
| **PL** équation de plan | 6 (13 %) | 15 | 14 |
| **PV** produit vectoriel | 5,75 (12 %) | 10, et deux demi-questions | 10, et 2017 N et R |
| **CE** le point H | 4,75 (10 %) | 9 | 8 |
| **PA** représentation paramétrique | 3,25 (7 %) | 9 | 9 |
| **DS** droite et sphère | 3,25 (7 %) | 6 | 5 |
| **OR** orthogonalité | 2,75 (6 %) | 6 | 4 |
| **AI** aire, point et droite | 2,25 (5 %) | 4 | 4 |

Ce que les tableaux disent :
- **Une seule histoire** : un plan, une sphère, la distance du centre au plan, puis le point H. Elle fait plus de la moitié des points.
- **Le produit vectoriel ouvre 9 exercices sur 16** et paraît dans 12 sessions (en 2025 N, il vient à la question 3). Il sert surtout à trouver un vecteur normal. L'aire tombe deux fois (2017 N, 2023 N), la distance d'un point à une droite quatre fois (2017 R, 2022 N, 2023 N, 2025 N).
- **Rien n'est demandé** sur le produit mixte, le volume d'un tétraèdre ou une représentation paramétrique de la droite commune à deux plans. L'ancienne leçon y consacre une partie entière (R4) : ce n'est ni dans le cadre ni dans les sujets.
- **Une exception, une fois** : 2023 R, 3 b) (0,5) « Montrer que les plans $(Q)$ et $(ABC)$ se coupent suivant la droite $(BC)$ ». La droite est donnée : deux points communs suffisent. Comptée en OR.
- **Conventions du comptage.** Une question à deux gestes compte pour le premier : 2018 N, 1 (1 point) est comptée en PV, donc PL paraît en fait dans 15 sessions, toutes sauf 2017 R. 2022 R, 1 a) (ΩA) sert la perpendicularité : OR. 2017 R, 2 a) donne une direction : PA.

## 4. Les probabilités en SM : 7 rattrapages

| Session | Exercice | Points |
|---|---|---|
| 2010 R | sans remise jusqu'à la première blanche ; loi, E(X), E(X²), V(X) | 3 |
| 2013 R | 4 tirages avec remise ; puis une urne modifiée, p(E), p(R sachant E) | 3 |
| 2015 R | fin d'un exercice d'arithmétique : un numéro parmi 50, trois répétitions | 1 |
| 2016 R | deux boîtes, probabilités totales | 3 |
| 2017 R | 2n boules, gain +20, −20 ou 0, cinq répétitions, loi du gain | 3 |
| 2018 R | dix lancers, la **fréquence** de pile | 3 |
| 2019 R | n boules, toutes tirées : trois numéros dans l'ordre ; loi du rang du dernier | 3 |

Sur 19 points : répétition 5, loi 4,25, conditionnelle 4, comptage 3,75, espérance 1,25, variance 0,75.

**Ce qui diffère de SExp.**
1. Une capacité de plus au cadre : « Déterminer et représenter la fonction de répartition. » (`sm 2.3.6`). **Elle n'est tombée dans aucun des 7 exercices.**
2. L'énoncé porte souvent un paramètre (2n boules, n boules) ou une expérience en plusieurs étapes, et la valeur n'est pas toujours donnée.
3. La calculatrice est interdite : les fractions se simplifient à la main.
4. Les combinaisons sont déjà vues en 1ère Bac SM ; elles sont nouvelles en SExp (bible, B3).
5. La géométrie dans l'espace n'existe pas.
Le reste, soit six capacités sur sept, est le même texte à quelques mots près.

## 5. Le découpage

| N° | Leçon (nom de code) | Filières | Cadre | Ce qu'elle pèse en SExp | Étapes |
|---|---|---|---|---|---|
| 1 | Compter un tirage (`denombrement`) | toutes | sexp 2.5.1, 2.5.2 ; sm 2.3.1, 2.3.2 | 54 % des points, 16 sessions | 35 |
| 2 | Sachant que… (`conditionnelles`) | toutes | sexp 2.5.3, 2.5.4, 2.5.2 ; sm 2.3.3, 2.3.4 | 14 %, 6 sessions | 32 |
| 3 | La variable aléatoire et la loi binomiale (`variable-aleatoire`) | toutes | sexp 2.5.5, 2.5.6 ; sm 2.3.5, 2.3.7 | 32 %, 9 sessions | 40 |
| 4 | Probabilités : compléments pour les SM (`probabilites-sm`) | SM-A, SM-B | sm 2.3.6, et 2.3.1, 2.3.5 avec un paramètre | 0 | 24 |
| 5 | Plans et sphères (`plans-spheres`) | PC, SVT | sexp 2.1, 2.2 | DP, SP, PL, CE, PA, OR : 77 %, 16 sessions | 40 |
| 6 | Le produit vectoriel (`produit-vectoriel`) | PC, SVT | sexp 2.3, 2.2.6 côté droite | 23 % avec la droite et la sphère, 13 sessions | 32 |

**Pourquoi trois leçons de probabilités pour tous, et pas une ou deux.** Une seule ferait plus de cent étapes. Les tâches du bac se rangent en trois gestes qui s'enchaînent :
compter les cas ; changer d'univers quand on apprend quelque chose ; ranger les résultats par valeur. Chaque session SExp demande le premier ; trois seulement demandent les trois (2022 R, 2023 N, 2025 N).
La leçon 2 est la moins payée en SExp. Elle reste à part parce que « sachant que » est l'idée la plus mal comprise du chapitre (bible, B3), et qu'elle porte 4 points sur 19 en SM.

**Pourquoi une leçon SM à part.** Même modèle que `complexes-4` (ADR 0052) : ce qui n'est qu'au cadre SM n'est jamais montré à un élève de PC ou de SVT. Seule la fonction de répartition est dans ce cas ; le paramètre n n'a été observé qu'en SM [DÉDUIT]. La fonction de répartition, le tirage à n boules et la loi d'un rang parmi n
tiennent en 24 étapes. Un élève de SM suit les leçons 1, 2, 3, puis 4.

**Pourquoi deux leçons d'espace, et cet ordre.** Le bac commence par le produit vectoriel, mais l'élève qui ne sait pas ce qu'est un vecteur normal calcule sans voir. La leçon 5 part donc du vecteur normal et va jusqu'au cercle d'intersection.
Elle suffit à elle seule à trois exercices complets : 2018 R, 2024 N et 2024 R. La leçon 6 répond à la question qui reste : « et si on ne me donne que trois points ? ».

**Une leçon se tient seule.** Les leçons 2, 3 et 6 ouvrent par un test court sur ce qu'elles reprennent (compter un tirage ; le plan et la distance), avec le rappel complet dans la figure. Les liens vont vers la leçon d'origine.

**Les pages d'ancien format.** `denombrement` et `probabilites-conditionnelles` gardent leur chapitre ; `variable-aleatoire` et `probabilites-sm` se rattachent à `probabilites-conditionnelles`, les deux leçons d'espace à `geometrie-espace`.

## 6. Les scènes : aucun type nouveau

| Besoin | Scène du moteur, à copier et adapter |
|---|---|
| une grille de tirages, où une case s'allume et une moitié se replie | `rencontre` (`genetique-populations-scenes-a.js`), l'échiquier aux cases remplies une à une |
| cent personnes ou les boules d'une urne ; ceux qui sortent du jeu s'effacent | `des` (`radioactivite-scenes-b.js`), la grille de cent objets et sa sortie du jeu |
| un arbre pondéré à compléter | `schema`, jeu `synthese` (`respiration-fermentation-scenes-b.js`), des blocs à placer et des liaisons à tracer |
| une loi en bâtons, sa moyenne | `poly`, mode bâtons (`biometrie-scenes-a.js`) |
| une fonction en escalier, un cercle vide, un cercle plein | `courbe` (`tvi-scenes-a.js`) |
| un tableau qui se remplit case par case | `table` (`respiration-fermentation-scenes-a.js`), `effectifs` (`genetique-populations-scenes-b.js`) |
| **une sphère coupée par un plan, vue de biais** | `aire`, mode solide de révolution (`integration-parties-scenes-a.js`) : la courbe √(R² − x²) tourne et donne la sphère, la « tranche » donne le disque de rayon √(R² − d²) |
| un plan en perspective, un vecteur dressé | `mobile`, décor `biais` (`particule-chargee-scenes-a.js`) : plan horizontal, trois vecteurs, équerres |
| une coupe plane : cercle, droite, triangle rectangle | `plan` (`complexes-3-scenes-b.js`) : cercles, droites, segments, points étiquetés |

**Idées qui demanderaient un type nouveau** (décision du propriétaire, aucune n'est nécessaire aux plans) :
1. une vue de l'espace que l'élève fait tourner du doigt. Les anciennes leçons en ont deux en three.js (`SpherePlanDroitePanel.tsx`, `VectorielPanel.tsx`, ADR 0041), hors du moteur des pilotes ;
2. un simulateur de tirages (10 000 essais, la fréquence qui se stabilise). Les plans montrent à la place un nombre fini de tirages à graine fixe, dans `des`.

## 7. Ce qui reste ouvert

- Un second lecteur sur les 18 exercices du sas avant de copier leurs énoncés dans une leçon.
- Les corrigés officiels de maths ne sont pas dans le dépôt : aucun plan ne dit « le corrigé accepte ». Les barèmes cités sont ceux de la marge des sujets.
- Les notations $C_n^p$ et $A_n^p$ : ce sont celles des manuels marocains selon l'usage, sans source au dépôt **[À VÉRIFIER]**. Les sujets lus n'en impriment aucune. Le sujet écrit $p(A/B)$ : on écrit comme lui.
- Le sens de la fonction de répartition, $p(X\le x)$ ou $p(X<x)$ : voir le plan 4.
- **La longueur des leçons 3 et 5** : 40 étapes chacune, le haut de ce que font les plans récents. Une coupure est possible dans les deux (voir leur §8) : décision du propriétaire.
