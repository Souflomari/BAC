# Épreuve entière : SVT, filière SVT, 2017 session de rattrapage (RS 32F)

> | Bloc de la copie | Points | Entrée de banque |
> |---|---|---|
> | Partie I (restitution) | 5 | `bk-2017-r-x0`, liberation-energie-matiere-organique |
> | Partie II, Exercice 1 (gène p53) | 4 | `bk-2017-r-x1`, genetique-humaine |
> | Partie II, Exercice 2 (pois) | 5 | `bk-2017-r-x2`, transmission-caracteres |
> | Partie II, Exercice 3 (mémoire immunitaire) | 3 | `bk-2017-r-x3`, moyens-de-defense |
> | Partie II, Exercice 4 (Nouvelle-Calédonie) | 3 | `bk-2017-r-x4`, chaines-de-montagnes |
>
> Total : 5 + 4 + 5 + 3 + 3 = 20. Quatre exercices, tous obligatoires.
>
> **Sources.** Sujet : https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-sujet.pdf (7 pages). Corrigé : https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-corrige.pdf (4 pages, NR 32F).
>
> **Mode de lecture.** PDF composé, à couche texte native : `pdftotext -layout` pour la lettre, pages rendues en images pour contrôler, à
> 300 ppp pour les documents. Barres, schémas, coupe et diagramme : tracés vectoriels, coordonnées lues dans le PDF. Les courbes de l'exercice 3
> et les deux colonnes de l'exercice 4 (document 2) sont des images : mesurées au pixel.
>
> Durée 3 h, coefficient 7.
>
> **L'année.** L'en-tête imprimé dit 2017, sur toutes les pages. La couche texte cachée du PDF garde « 2016 », reste d'un modèle : une
> recherche dans le texte donnerait la mauvaise année. Le sujet de 2016 rattrapage est un autre sujet (vérifié). Sur le corrigé, la page 1 dit
> « session de rattrapage » ; les pages 2 à 4 disent « session normale », et le code imprimé est NR 32F. Ses réponses sont bien celles de ce sujet.
>
> **Lectures incertaines ou choix de lecture.**
> - Les valeurs données sous les documents sont **lues sur les tracés**, pas imprimées.
> - Des cadres trop petits cachent des mots à l'impression. Ils sont dans la couche texte, et rendus ici : exercice 1, document 2,
>   « normales » et « cancéreuse » (la parenthèse n'est pas refermée) ; exercice 4, document 2, la fin des deux titres de colonnes ;
>   document 3, « caractéristiques ».
> - Exercice 3, document 2 : l'axe des anticorps n'est pas régulier (de 0 à 10, l'écart est plus court que de 10 à 20). Rendu tel quel.
> - Exercice 4, question 2 : le sujet n'imprime **aucun point**. Les autres questions font 2 points sur 3 : elle vaut donc 1 point. Le corrigé
>   compte autrement : 0,75 pour la question 2, et 0,5 pour la question 3.b, imprimée à 0,25 dans le sujet. On garde les points du sujet.
> - Partie I, question II : le sujet imprime « ( 0,5 pt) », avec une espace ; rendu « (0,5 pt) ». Exercice 4 : le sujet écrit « R1 » dans le texte,
>   puis « R₁ » dans les questions ; rendu « R₁ » partout dans l'énoncé.
> - Exercice 1, question 4 : le sujet donne 1 point, le corrigé « 0,25×3 », soit 0,75. On garde le point du sujet.
> - Le tableau du I et celui du IV de la partie I sont servis proposition par proposition.
> - Exercice 2 : les tableaux des documents 1 et 2 (croisement ; génération obtenue) sont rendus en liste, mot pour mot : un tableau de phrases ne se
>   lit pas au téléphone. Les symboles, imprimés après les questions 2 et 4, sont donnés avec les questions 1 et 3, dont les réponses s'en servent.
> - Exercice 1, document 3 : « Sens de lecture ⟶ » est imprimé sous les séquences ; rendu en tête du tableau. Exercice 3, document 3 : une seule case
>   « Absence de lyse » couvre les trois lignes de la colonne « Souris saines » ; elle est répétée. Les deux en-têtes de la case d'angle sont réunis.
> - Dans le corrigé, les réponses du I et du IV de la partie I sont réparties par proposition, avec leur note. Les lignes de points sont omises, et la note de la colonne de droite est mise en gras à la fin de l'élément. Une note
>   écrite « 0,25×3 » reste écrite ainsi. Exercice 2, question 5 : les trois notes 0,5 vont aux trois calculs, dans l'ordre.
>
> **Une erreur dans le corrigé officiel** (exercice 2, question 4). Il écrit que « l'hypothèse 1 est celle qui est correcte ». Il vient de
> démontrer que les gènes sont **liés** : c'est l'hypothèse **2**. Transcrit tel quel ; la correction est dans `note_maison` et `reasoning`.
>
> **D'autres maladresses du corrigé**, transcrites telles quelles. Exercice 2, question 2 : le titre « Liaison des deux caractères » pour une
> démonstration d'indépendance ; question 4 : 5,63 % et 5,34 % sont tronqués (5,64 et 5,35 en arrondissant). Exercice 3, question 2 : l'élimination
> « après 5 jours » est attribuée à des LTc à 4900 UA, qui ne sont atteints que vers 12 jours.
>
> **Des lectures larges dans le corrigé.** Exercice 1, question 1 : 0,04 et 0,02 cm³ ; les barres sont à ≈ 0,08 et ≈ 0,03. Question 4 : le
> « triplet 174 » ; le document ne numérote pas les triplets, et la mutation touche le triplet 175 de la protéine humaine (le 174 est le 7ᵉ du fragment). Exercice 3, question 3 : 22 et 2 UA ; les barres sont à ≈ 23 et ≈ 2,5.
> Exercice 4, question 3.a : 0,8 à 1,8 GPa ; le domaine D va de ≈ 0,85 à ≈ 1,95. Dit dans `reasoning`.

Statut: vérifié — second lecteur, 2026-12-23 : les deux PDF relus par un lecteur neuf, couche texte comparée par programme, les 9 figures
comparées au scan une à une, calculs refaits.

---

## 2017 — session de rattrapage — Première partie : restitution des connaissances (5 pts) *(filière SVT)*
Source: https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-sujet.pdf, page 1 sur 7

**L'usage de la calculatrice non programable est autorisé**

**I-** Pour chacune des propositions numérotées de 1 à 4, il y a une seule suggestion correcte. **Recopiez** les couples (1,…) ; (2,…) ; (3,…) ; (4,…), et **adressez** à chaque numéro la lettre qui correspond à la suggestion correcte. (2 pts)

**1 – La glycolyse est une étape :**

a. commune de la fermentation et la respiration;

b. spécifique de la respiration;

c. spécifique de la fermentation lactique;

d. spécifique de la fermentation alcoolique.

**2 – Parmi les produits du cycle de Krebs:**

a. les composés réduits, le dioxyde de carbone et l'acétyle coenzyme A;

b. le dioxyde de carbone, l'acétyle coenzyme A et l'ATP;

c. les composés réduits, le dioxyde de carbone et l'ATP;

d. les composés réduits, l'acétyle coenzyme A et l'ATP.

**3- Les myofilaments de myosine sont présents uniquement au niveau des:**

a. bandes claires du sarcomère;

b. bandes sombres du sarcomère;

c. bandes sombres et une partie des bandes claires;

d. bandes claires et une partie des bandes sombres.

**4- Le rendement énergétique de la respiration exprime:**

a. la quantité globale d'énergie latente du glucose;

b. le nombre de molécules d'ATP synthétisées à partir de l'oxydation du glucose;

c. le pourcentage d'énergie extraite sous forme d'ATP par rapport à l'énergie globale latente du glucose;

d. le pourcentage d'énergie extraite de l'oxydation du glucose sous forme de chaleur.

**II- Répondez brièvement aux questions suivantes :**

1\. **définissez** la sphère pédonculée. (0,5 pt)

2\. **citez** les protéines constitutives des myofilaments. (0,5 pt)

**III- Reliez** chaque voie métabolique aux réactions chimiques qui lui correspondent : **Recopiez** les couples (1, ….) ; (2, …. ) ; (3, …. ) ; (4, …. ) et **adressez** à chaque numéro la lettre correspondante. (1 pt)

| les voies métaboliques |
|---|
| **1 –** fermentation alcoolique. |
| **2 –** respiration cellulaire. |
| **3 –** glycolyse. |
| **4 –** fermentation lactique. |

| les réactions biochimiques |
|---|
| **a -** C₆H₁₂O₆ + 6O₂ + 38ADP + 38Pi → 6CO₂ + 6H₂O + 38ATP |
| **b –** C₆H₁₂O₆ + 2ADP + 2Pi → 2 CH₃-CHOH-COOH + 2 ATP |
| **c –** C₆H₁₂O₆ + 2ADP + 2Pi → 2 CH₃-CH₂OH + 2CO₂ + 2 ATP |
| **d –** C₆H₁₂O₆ + 2NAD⁺ + 2ADP + 2Pi → 2ATP + 2 CH₃-CO-COOH + 2NADH,H⁺ |

**IV- Recopiez** la lettre de chaque suggestion, et **écrivez** devant chacune d'elles « vrai » ou « faux » : (1 pt)

**a** — Les réactions du cycle de Krebs produisent du dioxyde de carbone et consomment du dioxygène.

**b** — Le renouvellement des molécules d'ATP se fait à partir de la phosphorylation des molécules d'ADP.

**c** — Les mitochondries sont des organites dans les quelles se déroule la respiration ou la fermentation selon la présence ou l'absence du dioxygène.

**d** — Le sarcomère est la plus petite unité structurelle de la fibre musculaire qui peut se contracter.

### Corrigé officiel — Partie I (NR 32F, p. 1 sur 4)

**Question I-1**

(1, a) — **0,5**

**Question I-2**

(2,c) — **0,5**

**Question I-3**

(3,b) — **0,5**

**Question I-4**

(4,c) — **0,5**

**Question II-1**

**1- les sphères pédonculées :** se sont des protéines enzymatiques, présentes au niveau de la membrane interne de la mitochondrie et qui interviennent dans la phosphorylation de l'ADP en ATP. **0,5**

**Question II-2**

**2-** Actine ; Myosine ; Troponine ; Tropomyosine. **0,5**

**Question III**

(1, c) ; (2, a) ; (3, d) ; (4, b) — **0,25×4**

**Question IV-a**

a : faux — **0,25**

**Question IV-b**

b : vrai — **0,25**

**Question IV-c**

c : faux — **0,25**

**Question IV-d**

d : vrai — **0,25**

---

## 2017 — session de rattrapage — Exercice 1 (4 pts) *(filière SVT)*
Source: https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-sujet.pdf, pages 2 et 3 sur 7

Afin de mettre en évidence la relation gènes- caractères héréditaires et de déterminer quelques mécanismes de l'expression de l'information génétique, on propose les donnés suivants :

- La division cellulaire est l'une des propriétés fondamentales des cellules vivantes. Pour assurer le développement et le bon fonctionnement de l'organisme, les divisions cellulaires doivent être contrôlées. Parmi les gènes qui interviennent dans le contrôle de la division cellulaire, on trouve le gène p53. Dans certains cas, ce contrôle peut être altéré ce qui est à l'origine d'un phénotype qui se manifeste par une multiplication anarchique des cellules et la formation de tumeurs.

- Afin de mettre la relation entre le gène p53 et la formation de tumeurs cancéreuses (phénotype) des chercheurs ont irradiés des souris dont le gène p53 est inactif, ce qui déclenche la formation de tumeurs puis ils ont réactivé le gène p53. Le document 1 présente les résultats sont indiqués dans le document1.

*Document 1 (barres, tracés lus dans le PDF) :* « Volume de la tumeur (cm3) », axe gradué 0 ; 0 ,1 ; 0 ,2 ; 0 ,3 ; 0 ,4. Un cadre « Activation du
gène p53 » couvre les trois dernières barres. Flèche en tirets : « disparition de la tumeur ». Valeurs lues :

| début de l'expérience | après 12 jours | après 18 jours | après 28 jours |
|:-:|:-:|:-:|:-:|
| ≈ 0,42 | ≈ 0,08 | ≈ 0,03 | 0 |

1\. **Décrivez** les résultats représentés par le document 1, déduisez le rôle du gène p53. (1pt)

- Le gène p53 code pour une protéine du même nom (La protéine p53) qui intervient dans la régulation des divisions cellulaires suite à une anomalie de l'ADN. La figure 2 représente un schéma explicatif qui illustre la relation entre la protéine p53 et le phénotype cellulaire : division normale (premier cas) et la formation d'une tumeur cancéreuse (deuxième cas).

*Document 2 (schéma) :*
- « 1ᵉʳ cas » : « Anomalie dans l'ADN » → « Arrêt de la division cellulaire avec réparation de l'ADN » ⇒ « Divisions cellulaires normales ». Une
  flèche venue de « protéine p53 fonctionnelle » arrive sur la première flèche.
- « 2ᵉᵐᵉ cas » : « Anomalie dans l'ADN » → « divisions cellulaires sans réparation de l'ADN » ⇒ « multiplication cellulaire anarchique (tumeur
  cancéreuse ». La flèche venue de « protéine p53 non fonctionnelle » est barrée d'une croix.

2\. En exploitant les données du document 2, **dégagez** la relation entre la protéine p53 et le phénotype cellulaire dans chacune des deux cas, puis montrez la relation protéine caractère. (1pt)

- Des études ont montré que l'altération du gène p53 est retrouvée dans plus de la moitié des cancers humains. Le document 3 présente la séquence nucléotidique d'un fragment du brin transcrit de l'allèle normal du gène p53 et celle de l'allèle anormal de ce gène. Le document 4 présente un extrait du tableau du code génétique.

**Document 3**

| | Sens de lecture ⟶ |
|---|---|
| **Allèle p53 normale** | …GTG-TAC-TGC-CTC-CAA-CAC-TCC-GCG-ACG… |
| **Allèle p53 anormale** | …GTG-TAC-TGC-CTC-CAA-CAC-TCC-TCG-ACG… |

**Document 4**

| **Codons** | GUU GUG | GAG GAA | AGU AGC | ACA ACG | AUG | CGC AGG | CAC CAU | UGU UGC | UAA UAG |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **Acides aminés** | Val | Ac.Glu | Ser | Thr | Met | Arg | His | Cyc | Non sens |

3\. En vous basant sur les figures 3 et 4, **déterminez** la séquence de l'ARNm et celle de la chaîne peptidique correspondants à l'allèle normale et l'allèle anormale du gène p53. (1pt)

4\. En vous basant sur les documents précédents, **montrez** la relation entre la mutation du gène p53 et la formation de la tumeur cancéreuse. (1pt)

### Corrigé officiel — Exercice 1 (NR 32F, p. 1 et 2 sur 4)

**Question 1**

**Description des résultats :**

Au début de l'expérience, le volume de la tumeur était 0,4 cm³, ce volume diminue progressivement, suite à l'activation du gène p53, pour atteindre 0 ,04 cm³ après 12 jours et 0,02 cm³ après 18 jours jusqu'à ce qu'il disparait complètement après 28 jours **0,5**

**Déduction :**

La tumeur apparait en présence du gène p53 inactif, et disparait suite à l'activation de ce gène. donc le gène p53 intervient dans l'élimination de la tumeur. **0,5**

**Question 2**

Relation entre la protéine p53 et le phénotype cellulaire :

- 1ᵉʳ cas : protéine p53 fonctionnelle interrompe la division cellulaire (en cas d'endommagement d'ADN) jusqu'à ce que l'ADN soit réparé, puis la division cellulaire devient normale. **0,25**
- 2éme cas : protéine p53 non fonctionnelle incapable d'interrompre la division cellulaire (en cas d'endommagement d'ADN) et les cellules , ayant l'ADN non réparé, entament des divisions anarchiques aboutissant à la formation du tumeur. **0,25**

**Relation protéine caractère :**

Protéine p53 fonctionnelle → division cellulaire normale

Protéine p53 non fonctionnelle → division cellulaire anarchiques (formation de la tumeur)

═> tout changement dans l'état de la protéine induit un changement du phénotype lié à ce caractère ce qui traduit la relation protéine- caractère. **0,5**

**Question 3**

\+ l'allèle normal :

- ARNm : CAC AUG ACG GAG GUU GUG AGG CGC UGC **0,25**
- polypeptide : His – Met – Thr – ac.Glu – Val – Val – Arg – Arg – Cys **0,25**

\+ l'allèle anormal :

- ARNm : CAC AUG ACG GAG GUU GUG AGG AGC UGC **0,25**
- polypeptide : His – Met – Thr – ac.Glu – Val – Val – Arg – Ser – Cys **0,25**

**Question 4**

Cellule normale → mutation du gène p53 (substitution du nucléotide « G » par « T » au début du triplet 174) → protéine p53 non fonctionnelle → pas de régulation de la division cellulaire (en cas de dommage) → divisions anarchiques → cellules cancéreuse. **0,25×3**

---

## 2017 — session de rattrapage — Exercice 2 (5 pts) *(filière SVT)*
Source: https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-sujet.pdf, pages 3 et 4 sur 7

Dans le cadre de l'étude de la transmission de quelques caractères héréditaires et la détermination de la structure génique chez une population de pois, on propose les données suivantes :

**Etude I :**

En 1856 Mendel entama ses expériences d'hybridations sur la plante du petit pois afin d'étudier la transmission de quelques caractères héréditaires.. Parmi ces croisements, on cite les deux croisements présentés dans le tableau du document 1.

**Document 1**

**Croisement 1 :** Entre une plante P₁ à **fleurs violettes** et **axillaires** et une plante P₂ à **fleurs blanches** et **apicales**.

La génération obtenue : La génération F₁ : Toutes les plantes sont à **fleurs violettes** et **axillaires**.

**Croisement 2 :** Entre les plantes F₁.

La génération obtenue : La génération F₂ est constituée de :

- 91 plantes à fleurs violets et axillaires,
- 32 plantes à fleurs violets et apicales,
- 29 plantes à fleurs blanches et axillaires,
- 8 plantes à fleurs blanches et apicales.

**1.** Que **déduisez-vous** du premier croisement. (0,75pt)

**Utilisez les symboles suivants :**

- B et b pour les allèles du gène responsable de la coloration des fleurs ;
- P et p pour les allèles du gène responsable de la position des fleurs.

**2.** En vous basant sur les croisements 1 et 2, **montrez** que les deux gènes étudiés sont indépendantes et **donnez** les génotypes des parents (P₁ et P₂) et des individus de la génération F₁. (1,25 pts)

**Etude II :**

Batron et Punnetse se sont intéressés par 2 caractères chez le pois : la couleur de la fleur qui peut être pourpre ou rouge et la forme des grains de pollen qui peuvent être longs ou ronds.

**Document 2**

**Croisement 3 :** Entre des plantes qui ont des **fleurs pourpres** et des **grains de pollen longs** et des plantes qui ont des **fleurs rouges** et des **grains de pollen ronds**

La génération obtenue : La génération F₁ : Les individus ont tous des **fleurs pourpres** et des **grains de pollen qui sont longs**.

**Croisement 4 :** Plantes F₁ entre elles

La génération obtenue : génération F₂ est constituée de :

- 483 plantes avec des fleurs pourpres et des grains de pollen longs,
- 39 plantes avec des fleurs pourpres et des grains de pollen ronds,
- 37 plantes avec des fleurs rouges et des grains de pollen longs,
- 133 plantes avec des fleurs rouges et des grains de pollen ronds.

**3.** Que **déduisez-vous** du troisième croisement. (0,75pt)

**Utilisez les symboles suivants :**

- R et r pour les allèles du gène responsable de la couleur des fleurs ;
- L et ℓ pour les allèles du gène responsable de la forme des grains de pollen.

Ces deux généticiens ont proposes deux hypothèses pour expliquer les résultats du croisement 4 :

- Hypothèse 1 : les deux gènes étudies sont indépendantes.
- Hypothèse 2 : les deux gènes étudies sont liés.

**4. Comparez** les resultats de la génération F₂ avec les proportions obtenus dans le cas de deux gènes indépendants (1/16 ; 3/16 ; 3/16 ; 9/16). **Déduisez** l'hypothèse qui va être acceptée par les deux généticiens. (0,75 pt)

**Etude III :**

Dans une population de petit de pois, On considère le gène responsable de la longueur de la tige qui se présente sous deux formes d'allèles : un allèle dominant « T » pour le phénotype « Tige longue » et un allèle « t » récessif pour le phénotype « Tige courte ». La fréquence de l'allèle « T » est p= 0.64. On suppose que la population est en équilibre de Hardy- Weinberg.

**5.** a- **Calculez** la fréquence de l'allèle récessif « **t** ». (0,5pt)

b- **Calculez** la fréquence des hétérozygotes( T//t ) puis celle des homozygotes( t//t). (1pt)

### Corrigé officiel — Exercice 2 (NR 32F, p. 2 sur 4)

**Question 1**

**Déductions :**

- les parents sont de lignes pures.
- l'allèle responsable de couleur violette des fleurs (B) est dominant par-rapport à l'allèle responsable de la couleur blanche (b).
- l'allèle responsable de la position axillaire des fleurs (P) est dominant par-rapport à l'allèle responsable de la position apicale des fleurs (p).

**0,25×3**

**Question 2**

**Liaison des deux caractères :**

La génération F₂ est composée de 4 phénotypes avec les proportions suivantes :

- [B, P] → 91 → 56,88 % ≈ 9/16
- [B, p] → 32 → 20 % ≈ 3/16
- [b, P] → 29 → 18,13 % ≈ 3/16
- [b, p] → 8 → 5 % ≈ 1/16

F₂ présente les proportions 9/16 , 3/16 , 3/16 , 1/16 donc les deux caractéres sont indépendants. **0,25×2**

**Génotypes des individus P₁, P₂ ,F₁ :**

| Individus | P₁ | P₂ | F₁ |
|---|---|---|---|
| Phénotypes | [B, P] | [b, p] | [B, P] |
| Génotypes | (B//B ; P//P) | (b//b ; p//p) | (B//b ; P//p) |

**0,25×3**

**Question 3**

**Déductions :**

- les parents sont de lignes pures.
- l'allèle responsable de couleur pourpre des fleurs (R) est dominant par-rapport à l'allèle responsable de la couleur rouge (r).
- l'allèle responsable de la forme des grains de pollen longs (L) est dominant par-rapport à l'allèle responsable de la forme des grains de pollen ronds ( ℓ).

**0,25×3**

**Question 4**

**Comparaison des résultats de F₂ avec les résultats obtenus :**

| Phénotypes | Résultats obtenus en F₂ | Résultats attendues en F₂ |
|---|---|---|
| [R, L] | 483 → 69,80 % | 9/16 ≈ 56,25 % |
| [R, ℓ] | 39 → 5,63 % | 3/16 ≈ 18,75% |
| [r, L] | 37 → 5,34 % | 3/16 ≈ 18,75 % |
| [r, ℓ] | 133 → 19,22 % | 1/16 ≈ 6,25 % |

**0,5**

Les résultats obtenus en F2 sont différents des résultats attendus en cas de deux caractères séparés, donc les deux caractères étudiés sont liés, et par conséquence l'hypothèse 1 est celle qui est correcte et qu'on peut garder. **0,25**

**Question 5-a**

**a- fréquence de l'allèle « t » :** f(t) = q = 1 – p = 1 – 0,64 = 0,36 **0,5**

**Question 5-b**

**b- fréquence des hétérozygotes (T//t) :** f ( T//t ) = 2pq = 2 × 0,64 × 0,36 = 0,46 **0,5**

**fréquence des homozygotes (t//t) :** f ( t//t ) = q² = 0,36 × 0,36 = 0,13 **0,5**

---

## 2017 — session de rattrapage — Exercice 3 (3 pts) *(filière SVT)*
Source: https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-sujet.pdf, pages 4 à 6 sur 7

Dans le but de préciser quelques caractéristiques de la réponse immunitaire acquise on présente les données expérimentales suivantes :

- Le document 1 présente la réponse immunitaire contre le virus de la grippe chez des souris infectées pour la première fois par ce virus (figure a) et chez d'autres souris infectées pour la deuxième fois par le même virus (figure b).

*Document 1, figure (a), « réponse primaire » (courbes, image mesurée au pixel) :* axe de gauche « Concentration en virus dans le sang (UA) », 0 à 10.
Axe de droite « Anticorps/LTc (UA) », 0 à 5000 de 500 en 500. Abscisse en jours, 0 à 20. Flèche à 0 : « Infection ». Valeurs lues :
- virus (trait plein) : ≈ 5,9 au départ ; ≈ 6,5 vers 2 à 3 jours ; ≈ 6 à 5 jours ; ≈ 1 à 10 jours ; presque 0 après 12 jours ;
- lymphocytes T<sub>C</sub> (pointillés) : 0 jusqu'à 5 jours ; ≈ 500 vers 10 jours ; moins de 100 à 20 jours ;
- anticorps (tirets) : 0 jusqu'à 7 jours ; ≈ 550 vers 13 jours ; ≈ 270 à 20 jours.

*Document 1, figure (b), « réponse secondaire » (mêmes axes) :* valeurs lues :
- virus : 6 au départ ; ≈ 3 à 3 jours ; moins de 1 à 5 jours ; presque 0 après 6 jours ;
- lymphocytes T<sub>C</sub> : 0 au départ ; ≈ 300 à 5 jours ; ≈ 4500 à 10 jours ; ≈ 4900 vers 12 jours ; ≈ 4500 à 15 jours ; ≈ 2400 à 20 jours ;
- anticorps : ≈ 270 au départ ; ≈ 1150 à 10 jours ; ≈ 1000 à 20 jours.

1\. **Décrivez** puis **expliquez** l'évolution de la concentration du virus présentée dans la figure (a) du document1. (0,75 pts)

2\. **Comparez** la réaction du système immunitaire lors d'une réponse immunitaire primaire et d'une réponse secondaire, et **déduisez**, en **justifiant** votre réponse, l'existence d'une mémoire immunitaire. (0,75 pts)

- Afin de déterminer les éléments responsables de la mémoire immunitaire, on présente Le document 2 qui montre les résultats d'une expérience de transfert de lymphocytes chez les souris. (Les souris numéro 2,3 et 4 n'ont jamais été en contact avec la bactérie responsable du choléra ou avec la toxine qu'elle produit).

*Document 2 (schéma et barres) :*
- « injection de la toxine du choléra » à la « sourie n°1 » → « 1 an » → « prélèvement de lymphocytes » → « injection de lymphocytes » à la
  « sourie n°2 » → « 1 jour » → « injection de la toxine du choléra » → « 6 jours » → « Analyse de la production d'anticorps contre la toxine du
  choléra » ;
- « sourie n°3 » (aucune injection) → « 1 an » → « prélèvement de lymphocytes » → « injection de lymphocytes » à la « sourie n°4 » → « 1 jour » →
  « injection de la toxine du choléra » → « 6 jours » → même analyse ;
- barres, « concentration en anticorps (UA) », graduées 0, 10, 20 : souris n°2 ≈ 23 ; souris n°4 ≈ 2,5.

Les souris du sujet sont redessinées en schéma ; les étapes, sur deux longues lignes dans le sujet, sont empilées.

3\. **Comparez** les résultats de l'expérience et **déduisez** les cellules responsables de la mémoire immunitaire. (0,75 pts)

- Des cellules dermiques de souris sont cultivées in vitro. certaines sont saines, d'autres ont été infectées soit par un virus A soit par un virus B. Des lymphocytes cytotoxiques prélevées d'autres souris, soit saines, soit infectées par l'un ou l'autre virus, sont rajoutées dans le milieu. le document 3 présente les conditions de l'expérience et le devenir des cellules dermiques.

**Document 3**

| Provenance des lymphocytes T cytotoxiques ↓ / Provenance des cellules dermiques → | Souris saines | Souris infectées par le virus A | Souris infectées par le virus B |
|---|---|---|---|
| Souris saines | Absence de lyse | Absence de lyse | Absence de lyse |
| Souris infectées par le virus A | Absence de lyse | Lyse des cellules dermiques | Absence de lyse |
| Souris infectées par le virus B | Absence de lyse | Absence de lyse | Lyse des cellules dermiques |

4\. A partir des résultats du document 3, **déterminez** les conditions de lyse des cellules dermiques, et **déduisez** la caractéristique de la réponse immunitaire mise en évidence par cette expérience. (0,75 pts)

### Corrigé officiel — Exercice 3 (NR 32F, p. 3 sur 4)

**Question 1**

**Description :**

durant les deux premières journées de l'infection, la concentration du virus augmente légèrement pour atteindre une valeur maximale 6,5 UA , après cette concentration diminue progressivement pour disparaitre à la 11ème journée

**Explication :**

- l'augmentation de la concentration du virus s'explique par sa prolifération dans le corps avant le développement d'une réponse immunitaire convenable
- La diminution de la concentration du virus s'explique par son élimination par les effecteurs de la réponse immunitaire cellulaire(LTC) et humorale (AC)

**0,25×3**

**Question 2**

**Différence :**

- **réponse primaire :** élimination du virus après 11 jours suite à l'augmentation des LTc qui atteint 500 UA et des anticorps qui atteignent environ 550UA.
- **réponse secondaire :** élimination du virus après 5 jours suite à l'augmentation des LTc qui atteint 4900UA UA et des anticorps qui atteignent environ 1100UA.

**0,5**

**Déduction :** Le 2ème contact ave l'antigène (virus de la grippe) produit une réponse immunitaire puissante (forte) et instantanée (rapide) →Elimination rapide de l'antigène → présence d'une mémoire immunitaire **0,25**

**Question 3**

**Comparaison:**

Suite à l'injection de la toxine cholérique:

Les deux souris 2 et 4 produisent des anticorps anti-toxine cholérique. **0,25**

La souris 2, a produit une quantité d'anticorps antitoxine cholérique supérieure à celle produite par la souris 4 : (22UA) contre (2UA) **0,25**

**Déduction:** les cellules responsables de la mémoire immunitaire sont les lymphocytes. **0,25**

**Question 4**

**Conditions de lyse des cellules dermiques**

- Les cellules dermiques doivent être infectée; **0,25**
- les lymphocytes doivent être sensibilisé contre le même virus ayant été infectés Les cellules dermiques **0,25**

**Déduction:** La caractéristique de la réponse immunitaire mise en évidence est la spécificité **0,25**

---

## 2017 — session de rattrapage — Exercice 4 (3 pts) *(filière SVT)*
Source: https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2017-rattrapage-sujet.pdf, pages 6 et 7 sur 7

La mobilité des plaques lithosphériques entraine des modifications dans la répartition des masses lithosphériques continentales et océaniques. Afin de montrer la relation entre l'affrontement des lithosphères et la formation des chaines de montagnes on présente les données suivantes :

- la Nouvelle Calédonie est une ile située à la frontière entre la plaque australienne et la plaque pacifique, longue de 400Km et large de 40 à 50Km, comportant une chaine de montagne qui culmine à 1650m. le document 1 présente une coupe géologique schématique de la partie nord de la Nouvelle Calédonie.

*Document 1 (coupe, tracés lus dans le PDF) :* de gauche à droite : « Ouest », « Unité Poya », « Unité Koumac - Diahot », « Unité Puebo », « Est ». En
dessous : « croute continentale ». Échelles : « 2,5Km » en hauteur, « 5Km » en longueur. Deux nappes ophiolitiques, une dans l'unité de Poya,
l'autre à l'Est. Des tirets prolongent vers le haut le bord est de la nappe de Poya et le bord ouest de la nappe
de l'Est, puis s'interrompent ; deux autres, courts, prolongent les failles à l'ouest de Poya. Des flèches partent des failles. Légende :
- grisé à petits v : « Nappe ophiolitique » ;
- tirets : « Les ophiolites ont recouvert les unités de Koumac/Diahot et de Puebo ; celles-ci n'apparaissent plus à cause de l'érosion. » ;
- ovales : « Unité de Puebo : basaltes et roches d'origine sédimentaire présentant des minéraux de grenat et jédéite. » ;
- petits traits : « Unité de Koumac/Diahot : unités sédimentaires ; l'unité du Diahot présente des minéraux de glaucophane. » ;
- flèche : « Les flèches indiquent les failles inverses et les nappes. » ;
- arcs : « Unité de Poya : unité constituée de basaltes avec de rares gabbros. »

1\. A partir de l'exploitation des données du document 1, **décrivez** la répartition des nappes ophiolitiques de l'Est vers l'Ouest, et **déduisez**, en **justifiant** votre réponse, la nature des contraintes tectoniques qui ont affectées cette région. (0,75 pts)

Le document 2 représente une Coupe verticale schématique d'une lithosphère océanique de référence (figure a) et une Coupe verticale schématique de la nappe ophiolitiques de la région de Poya (figure b).

*Document 2, figure a (colonne) :* « Coupe verticale schématique d'une lithosphère océanique de référence ». « Lithologie », de haut en bas : 1
« Sédiments océaniques et basalte en coussins » ; 2 « Filons de dolérite » ; 3 « Gabrro » (sic) ; 4 « Péridotite ».

*Document 2, figure b (colonne) :* « Coupe verticale schématique de la nappe ophiolitiques de Nouvelle-Calédonie ». « Lithologie », de haut en bas : 1
« Sédiments océaniques » ; 2 « Basalte en coussins » ; 3 « Filons de dolérite » ; 4 « Gabbro » ; 5 « Péridotite ».

2\. **Comparez** la structure de la nappe ophiolitique de Poya et celle de la lithosphère océanique, puis déduisez le phénomène géologique qui a eu lieu dans cette région.

*[Note : le sujet a oublié d'imprimer les points de cette question. Par le total de l'exercice, elle vaut (1 pt).]*

- l'étude minéralogique d'un échantillon d'une roche R₁ est récolté de la région de Puebo, montre la présence de grenat et de jadéite. le document 3 présente un diagramme qui montre les domaines de stabilité de quelques associations de minéraux caractéristiques. Ces domaines de stabilité sont déterminés expérimentalement.

*Document 3 (diagramme, tracés lus dans le PDF) :* « Les domaines de stabilité de quelques associations de minéraux caractéristiques ». Axe du haut
« Température (°C) », 0 à 800. Axe vers le bas « Pression (GPa) », 1 et 2, et « profondeur (Km) », 25 et 50. Limites lues :
- A « chlorite + actinote + plagioclase » : ≈ 270 à 460 °C, moins de 0,8 GPa ;
- B « glaucophane + plagioclase » : ≈ 60 à 450 °C, de 0,45 à 1 GPa environ ;
- C « glaucophane + jadéite » : ≈ 90 à 380 °C, de 0,6 à 1,5 GPa environ ;
- D « grenat + jadéite + glaucophane » : ≈ 220 à 515 °C, de 0,85 à 1,95 GPa environ.

3\. a - En **exploitant** le diagramme du document 3, **déterminez** les conditions de pression et de température dans lesquelles s'est formée la roche R₁. (0,5 pt)

b - Sachant que la roche R₁ est le résultat d'un métamorphisme qui a affecté les roches de la croute océanique, **déduisez** le phénomène géologique responsable. (0,25 pt)

4\. **En vous basant** sur les données précédentes, **proposez** une succession des étapes essentielles de la formation de la chaine de montagne de la Nouvelle calédonie. (0,5 pt)

### Corrigé officiel — Exercice 4 (NR 32F, p. 3 et 4 sur 4)

**Question 1**

**Déscription :**

- à l'est les nappes ophiolitiques sont charriées sur la croûte continentale ;
- au niveau des unités Puebo et Koumac-Diahot : absence de nappes ophiolitiques suit au phénomène de l'érosion.
- à l'ouest, au niveau de l'unité de Poya, les nappes ophiolitiques sont charriées sur la croûte continentale **0,5**

**Déduction de la nature des contraintes tectoniques:**

La région est sous régime compressif → présence de plis et de failles inverses et les nappes de charriages **0,25**

**Question 2**

**Comparaison :**

La nappe ophiolitique présente la même lithologie que lithosphère océanique **0,25**

**Déduction :**

La nappe ophiolitique de Poya, est une partie de lithosphère océanique, charriée sur la croute continentale. Donc le phénomène géologique qui a lieu dans la région étudiée est l'obduction **0, 5**

**Question 3-a**

a-Condition de pression et de température de la formation de R1 :

La roche R1 appartient au domaine D : 0.8 GPa <P< 1.8 GPa ; 200°C <T< 500°C **0, 5**

**Question 3-b**

b- La roche R1 s'est formée sous forte pression et moyenne température → métamorphisme dynamique → Phénomène de subduction **0, 5**

**Question 4**

Succession des étapes : Rapprochement des plaques australienne et pacifique →Subduction →blocage de la subduction →obduction→formation de la chaine de montagne de la nouvelle calédonie **0, 5**
