# `energie` — Consommation de la matière organique et flux d'énergie (respiration cellulaire, fermentation, mitochondrie, ATP)

> Annales examen national, **SVT** 2ème Bac (option française / BIOF), filières
> SVT et Sciences Physiques.
> Transcriptions nées `Statut: transcrit, à vérifier par un second lecteur` (un
> seul lecteur, 2026-12-12) ; second lecteur passé le 2026-12-12 (voir la ligne
> `Statut` de chaque bloc). Le protocole de vérification est celui de la banque
> PC / Maths (`docs/sujets/pc/README.md` §3) : re-fetch indépendant de la
> source, rendu des pages, diff caractère par caractère, figures re-décrites
> depuis l'image.
>
> **Mode de lecture.** Les PDF AlloSchool retenus sont des PDF à **couche texte
> native** (fichier composé du CNEE), pas des scans. Méthode : `pdftotext
> -layout` pour la lettre exacte, puis rendu des pages (`pdftoppm`, 110 dpi ;
> 200-250 dpi sur les pages des exercices, 300 dpi sur certaines figures) et
> **lecture visuelle** pour contrôler le texte et décrire les documents. En cas
> de divergence, **l'image fait foi** (exemple : la couche texte du corrigé NR
> 34F donne « Exercice 0 » là où l'image porte « Exercice 2 » ; les années
> arabes « 2024 » sortent « 0202 » dans la couche texte).
>
> **Sources.** Les deux URL `moutamadris.ma` données pour les sujets normaux
> 2024 (`examen-national-svt2024-normal-SVT-BIOF.pdf`,
> `…-SPC-BIOF.pdf`) ont renvoyé, le 2026-12-12, une **page HTML** et non un
> PDF ; les sujets ont été pris chez AlloSchool (mêmes codes NS 32F / NS 34F,
> mêmes en-têtes CNEE).
>
> **Portée.** Exercices de la Deuxième partie portant sur la respiration, la
> fermentation, la mitochondrie et l'ATP ; un exercice qui mêle le muscle est
> transcrit en entier (2024 rattrapage PC, Exercice 1 : fibres de type I / II).
> Les blocs de la Première partie (restitution) qui interrogent la respiration
> ou la fermentation sont versés en fin de fichier, **chaque bloc en entier**
> (toutes ses propositions, y compris celles d'autres notions), pour que la
> consigne et le barème imprimés gardent leur sens. Les blocs de Première partie
> qui ne portent que sur le muscle ne sont pas transcrits (voir « Non
> transcrits » ci-dessous).
>
> **Corrigés.** Les « éléments de réponse » officiels (code `NR …` / `RR …`)
> sont transcrits **à part**, sous chaque exercice, dans un bloc « Corrigé
> officiel ».
>
> **Non trouvé (2026-12-12).** Le sujet **SVT filière PC 2026 rattrapage (RS 34F
> 2026)** n'est pas sur AlloSchool au chemin attendu
> (`course-399/examen-national-svt-sciences-physiques-2026-{normale,rattrapage}-{sujet,corrige}.pdf` :
> réponse « File Not Found ») ; la page de cours AlloSchool `course/399` renvoie
> une erreur 404. Une piste hors AlloSchool, non ouverte ni vérifiée : un PDF
> intitulé « bac 2026 sciences physiques option francais svt rattrapage sujet »
> chez `tawjih.pro`
> (`https://tawjih.pro/api/documents/file/bac-2026-sciences-physiques-option-francais-svt-rattrapage-sujet-tawjih-pro.pdf`)
> [NC] ; aucun corrigé officiel RR 34F 2026 repéré.
>
> **Transcrit ailleurs (2026-12-24).** Le sujet **SVT
> filière SVT 2026 normale (NS 32F 2026)**, absent d'AlloSchool le 2026-12-12
> (`course-398`), est relayé par
> `https://www.svtsciences.com/2026/06/bacsvtbiof2026.html`, avec ses éléments
> de réponse officiels (RB 32F). Son Exercice 1 (3 points, pages imprimées 14/4 à
> 14/6 : fibres musculaires de type I / II, LDH / MDH / SDH, AICAR) relève de
> cette notion ; il est transcrit dans `epreuve-2026-normale-filiere-svt.md`. Liens et empreintes des fichiers :
> `heredite-liee-au-sexe-codominance.md` (Exercice 3) ; l'Exercice 2 est dans
> `genetique-populations.md`.
>
> **Non transcrits (hors périmètre, signalés).** 2024 normale filière SVT,
> Partie I, bloc IV (schéma d'un sarcomère à légender, 1 pt) ; 2024 rattrapage
> filière PC, Première partie, bloc IV (appariement « Action / Effet dans le
> muscle » : fixation du Ca²⁺ sur la troponine, hydrolyse de l'ATP, fixation de
> l'ATP sur les têtes de myosine, hydrolyse de la phosphocréatine, 1 pt).

---

## 2024 — session normale — Exercice 1 *(filière SVT)*
Source: https://www.alloschool.com/element/145877 (PDF : https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2024-normale-sujet.pdf), pages 2-3 sur 6
Statut: vérifié — second lecteur, 2026-12-12 : source re-téléchargée indépendamment dans un dossier neuf (element/145877 → `course-398/…-2024-normale-sujet.pdf` re-dérivé de la page, 6 pages, couche texte native) ; `pdftotext -layout` p. 1-3, pages 1-3 rendues à 110 dpi, p. 2 à 300 dpi avec zooms sur Doc. 1 et Doc. 2-3 ; diff caractère par caractère de l'énoncé, des Données 1-3, du NB (gras italique), des questions et du barème (0,75 + 0,5 + 0,5 + 1,25 = 3), de l'en-tête (NS 32F, coefficient 7, sans « المسالك الدولية ») : conforme. Doc. 1 re-décrit sur l'image : conforme. Doc. 2 mesuré au pixel (axes étalonnés sur les graduations) : **corrigé** — la courbe « En absence de 2-DG » s'arrête au jour 3 (≈ 23,9), pas « vers 3,2 jours » ; jour 1 ≈ 8,3 (et non 8,5) ; la courbe en tirets s'arrête vers 3,1 jours à ≈ 17,6 ; autres lectures confirmées (≈ 6,1 au jour 1, ≈ 6,4 vers 1,3 jour, ≈ 10,7 au jour 2). Doc. 3 mesuré au pixel : 5 mM ≈ 43,2, 10 mM ≈ 29,6, concordant avec le « 30 UA » du corrigé. Doc. 4 (1.1 / 0.37) : conforme. Reste `incertain: true` par nature : les valeurs intermédiaires du Doc. 2 et la barre 5 mM du Doc. 3 (aucune n'est sur une graduation).

- Filière / épreuve : Sciences Expérimentales, filière Sciences de la Vie et de la Terre — شعبة العلوم التجريبية مسلك علوم الحياة والأرض (خيار فرنسية) — SVT, durée 3h, coefficient 7 [OFF-sujet, en-tête p. 1]
- Session : الدورة العادية 2024 (session normale 2024) ; l'en-tête du sujet ne porte pas « المسالك الدولية » (celui du corrigé, si)
- Code sujet : NS 32F · Barème de l'exercice : 3 points (imprimé « Exercice 1 (3 points) »)
- Pages du PDF : 2 (énoncé, Doc. 1, question 1, Donnée 2, Doc. 2-3) et 3 (questions 2-3, Donnée 3, Doc. 4) — sur 6
- Corrigé officiel : https://www.alloschool.com/element/145878 (PDF : https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2024-normale-corrige.pdf), code NR 32F, pages 1-2 sur 5
- Lien moutamadris fourni (`https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-normal-SVT-BIOF.pdf`) : HTML, non utilisé.

**Exercice 1 (3 points)**

Dans le cadre de l'étude des réactions métaboliques aérobies responsables de la libération de l'énergie potentielle du glucose nécessaire au processus de divisions cellulaires, et afin de déterminer l'effet du 2- désoxy-glucose (2-DG : petite molécule utilisée dans le traitement médical du cancer) sur ces réactions métaboliques, on propose les données suivantes :

● **Donnée 1** : Le document 1 présente l'ensemble des réactions métaboliques principales responsables de la synthèse de l'ATP en aérobiose au niveau cellulaire.

*Document 1 (schéma, lu à 250 dpi) :* à gauche, dans la zone légendée « Hyaloplasme » : « Glucose » → (flèche verticale, avec l'enzyme « Hexokinase » dans un cadre en pointillés reliée par une flèche pointillée) « Glucose - Phosphate » → (flèche en pointillés) « 2 Pyruvates » ; sur ce trajet, une réaction couplée : « 2ADP+2Pi » → « 2ATP » et « 2NAD⁺ » → « 2 (NADH, H⁺) ». Une flèche horizontale mène de « 2 Pyruvates » à une mitochondrie dessinée (enveloppe double, crêtes), légendée « Mitochondrie » : « 2 Pyruvates » → « 2 Acétyl – CoA » avec libération de « 2CO₂ » et production de « 2 (NADH, H⁺) » ; « 2 Acétyl – CoA » entre dans un cercle « Cycle de Krebs » qui libère « 6 (NADH, H⁺) », « 2 FADH₂ », « 2 ATP » et « 4CO₂ ». Les flèches issues de « 2 (NADH, H⁺) », « 2 FADH₂ » et « 6 (NADH, H⁺) » convergent vers un cadre « Phosphorylation oxydative », surmonté d'une flèche creuse vers « Synthèse d'ATP ».

**1.** En vous basant sur le document 1, **déterminez** les produits de dégradation du glucose au niveau de l'hyaloplasme, puis **calculez** le bilan énergétique (le nombre de molécules d'ATP) de l'oxydation complète des deux molécules de pyruvate au niveau de la mitochondrie. **(0,75 pt)**

***NB** : Au cours de la phosphorylation oxydative, la réoxydation de 1(NADH, H⁺) libère 3ATP et la réoxydation de 1 FADH₂ libère 2 ATP.* (NB en gras italique sur l'original.)

● **Donnée 2** : Les divisions des cellules normales se font d'une manière régulée, par contre chez les cellules cancéreuses les divisions se font d'une façon anarchique et continue. Pour déterminer l'effet du 2-DG sur les divisions des cellules cancéreuses, on cultive dans un milieu convenable des cellules issues d'un cancer du sein, en présence et en absence du 2-DG, puis on suit le nombre de cellules en culture au cours du temps. Le document 2 présente les résultats obtenus. On mesure par la suite, la quantité d'ATP libérée par la cellule cancéreuse en présence de différentes concentrations du 2-DG, les résultats obtenus sont présentés par le document 3.

*Document 2 (courbes, lu à 250 dpi) :* ordonnée « Nombre de cellules x10⁴ », graduée 5, 10, 15, 20, 25 ; abscisse « Jours », graduée 0, 1, 2, 3 (avec une graduation intermédiaire entre chaque jour). Deux courbes partant du même point (5 au jour 0) :
- « En absence de 2-DG » (trait plein) : ≈ 8,3 au jour 1, ≈ 13,5 au jour 2, puis forte montée jusqu'à ≈ 24 au jour 3, où la courbe s'arrête (droit au-dessus de la graduation 3) ;
- « En présence de 2-DG » (tirets) : ≈ 6 au jour 1, ≈ 6,5 vers 1,3 jour, ≈ 11 au jour 2, ≈ 17,5 en fin de courbe (vers 3,1 jours, un peu au-delà de la graduation 3).
Valeurs intermédiaires lues sur l'image, approximatives `incertain: true` ; seule l'origine commune (5) est sur une graduation.

*Document 3 (histogramme) :* ordonnée « Quantité d'ATP libérée (UA) », graduée 0, 25, 50, 75, 100 ; abscisse « Concentration en 2-DG (mM) », trois barres grises : 0 mM → 100 ; 5 mM → ≈ 43 (`incertain: true`, entre 25 et 50, plus près de 50) ; 10 mM → ≈ 30 (le corrigé officiel écrit « de 100 UA à 30 UA »).

**2.** En vous basant sur les documents 2 et 3 :

**a. Comparez** l'évolution du nombre des cellules cancéreuses en présence et en absence du 2-désoxy-glucose, puis **décrivez** la variation de la quantité d'ATP libérée en fonction de la concentration du 2- désoxy-glucose (2-DG). **(0,5 pt)**

**b. Proposez** une hypothèse expliquant l'effet du 2-désoxy-glucose lors du traitement médical du cancer. **(0,5 pt)**

● **Donnée 3** : Pour déterminer le mécanisme d'action du 2-désoxy-glucose (2-DG), on mesure l'activité de l'enzyme **Hexokinase,** enzyme qui catalyse la réaction de transformation du glucose en glucose-Phosphate lors de la glycolyse (document 1), en présence et en absence de 2-DG. Le document 4 présente les résultats obtenus.

*Document 4 (tableau) :*

| Document 4 | En absence du 2-DG | En présence du 2-DG |
|---|---|---|
| Activité de l'enzyme Hexokinase (UA) | **1.1** | **0.37** |

**3.** A partir du document 4, **comparez** l'activité de l'enzyme Hexokinase en présence et en absence du 2-désoxy-glucose, et en vous basant sur les données précédentes **expliquez** l'utilisation de la molécule 2-DG dans le traitement du cancer, puis **vérifiez** l'hypothèse déjà proposée. **(1,25 pts)**

Total imprimé : 0,75 + 0,5 + 0,5 + 1,25 = 3 points (conforme à l'en-tête).

### Corrigé officiel — 2024 normale, Exercice 1 (NR 32F, p. 1-2 sur 5, « Eléments de réponses »)
Statut: vérifié — second lecteur, 2026-12-12 : corrigé re-téléchargé indépendamment (element/145878 → `course-398/…-2024-normale-corrige.pdf` re-dérivé, 5 pages) ; couche texte p. 1-2 et rendu à 200 dpi comparés ligne par ligne : texte, points par ligne et notes de colonne (0,75 / 0,5 / 0,5 / 1,25), absence de point imprimé en bout de ligne de 2.b, « Chaine » : conformes. Bilan re-dérivé du Doc. 1 : 2 (NADH, H⁺) de la formation des 2 acétyl-CoA + 6 (NADH, H⁺) du cycle de Krebs = 8 ; 8 × 3 + 2 FADH₂ × 2 + 2 ATP = 24 + 4 + 2 = 30 ATP, avec le NB du sujet (3 ATP par NADH, 2 par FADH₂) : le « (8x3) + (2x2) +2=30 ATP » imprimé est exact. **Corrigé** dans la remarque de lecture : seules les **deux** premières flèches de l'explication sont épaisses (Wingdings), pas trois ; la troisième (« Glucose-P → Faible quantité ») est fine, présente dans la couche texte.

**Question 1 — Note : 0,75 pt**
- ● **Produits de dégradation du glucose :**
  La dégradation du glucose au niveau de l'hyaloplasme donne 2 molécules d'acide pyruvique, 2 (NADH, H⁺) et 2 molécules d'ATP……………………………**0,25 pt**
- ● **Calcul du bilan énergétique :**
  Les molécules énergétiques issues de l'oxydation complète de deux molécules d'acide pyruvique au niveau de la mitochondrie sont : 8 (NADH, H⁺) ; 2FADH₂ ; 2ATP
  Donc le bilan est (8x3) + (2x2) +2=30 ATP……………………….……..…**0,5 pt**

**Question 2.a — Note : 0,5 pt**
- ● **Comparaison :**
  • Augmentation importante du nombre de cellules en culture en absence de la molécule 2-DG par rapport aux cellules cultivées en présence de 2-DG….…**0,25 pt**
- ● **Description :**
  • Plus la concentration en 2-DG augmente dans le milieu (de 0 à 10 mM), plus la synthèse de l'ATP diminue (de 100 UA à 30 UA) ………….………….……**0,25 pt**

**Question 2.b — Note : 0,5 pt**
- ● **Hypothèse :**
  • Accepter toute hypothèse qui met en relation l'action de la molécule 2-DG avec la synthèse de l'ATP et les divisions des cellules cancéreuses, telle que : la molécule 2-DG inhibe la synthèse d'ATP et donc réduit le nombre de divisions des cellules cancéreuses ……………………………………………………………………….…

**Question 3 — Note : 1,25 pts**
- ● **Comparaison :**
  L'activité de l'enzyme Hexokinase est faible en présence de 2-DG par rapport à celle en son absence. Accepter aussi, l'activité de l'enzyme Hexokinase est élevée en absence de 2-DG par rapport à celle en sa présence………………..……**0,25 pt**
- ● **Explication :**
  Traitement par 2-DG → Inhibition de l'enzyme Hexokinase → Faible transformation du glucose en Glucose-P → Faible quantité de l'acide pyruvique au niveau mitochondrial → Faible synthèse d'ATP → Réduction du nombre des divisions cellulaires → Régression du cancer……………………..………. **0,75 pt**
- ● **Vérification de l'hypothèse :**
  Accepter toute vérification logique……………………………………..……**0,25 pt**

*(Remarque de lecture, non officielle : les deux premières flèches de l'explication (après « Traitement par 2-DG » et après « Hexokinase ») sont imprimées « → » épaisses (symbole Wingdings, absentes de la couche texte), les quatre suivantes « → » fines ; rendues ici toutes « → ». Le bilan 30 ATP du corrigé compte 8 (NADH, H⁺) = 2 issus de la décarboxylation oxydative du pyruvate + 6 du cycle de Krebs, d'après le Doc. 1.)*

---

## 2024 — session normale — Exercice 1 *(filière Sciences Physiques)*
Source: https://www.alloschool.com/element/145837 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-normale-sujet.pdf), pages 2-3 sur 6
Statut: vérifié — second lecteur, 2026-12-12 : source re-téléchargée indépendamment (`course-399/…-2024-normale-sujet.pdf`, 6 pages) ; page `element/145837` relevée (elle pointe sur ce PDF) et **ajoutée** à la ligne Source, ainsi que `element/145838` pour le corrigé ; `pdftotext -layout` p. 1-3, pages rendues à 110 dpi, p. 2-3 à 300 dpi avec zooms sur Doc. 1, 2, 3 et 4 ; diff de l'énoncé, des Données, des questions, du barème (1,5 + 1 + 2 + 0,5 = 5), du sic « Cox-6 A », de l'en-tête (NS 34F, coefficient 5) : conforme. Doc. 1 mesuré au pixel : WT ≈ 25,4 · 28,2 · 32,6 · 35,9 · 40,5 · 44,8 ; Cox6A ≈ 20,6 · 21,7 · 22,6 · 23,4 · 24,3 · 24,8 — **corrigé** le 3e point WT (≈ 33 → ≈ 32,5), le reste concorde. Doc. 2 mesuré au pixel : C_I ≈ 0,33 / 0,33 ; C_II ≈ 0,95 / 0,95 ; C_III ≈ 0,43 / 0,43 ; C_IV ≈ 0,51 (Cox6A) / 4,0 (WT) : conforme. Doc. 3 (38 / 37 °C ; 6 / 2 UA) et Doc. 4 (schéma, trajets pointillé / tirets, légende) re-décrits sur l'image : conformes. Reste `incertain: true` : les valeurs intermédiaires du Doc. 1 et les barres C_I à C_III du Doc. 2 (hors graduation).

- Filière / épreuve : filière **Sciences Physiques** — شعبة العلوم التجريبية مسلك العلوم الفيزيائية (خيار فرنسية) — SVT, durée 3h, coefficient 5 [OFF-sujet, en-tête p. 1]
- Session : الدورة العادية 2024 (session normale 2024)
- Code sujet : NS 34F · Barème de l'exercice : 5 pts (imprimé « Exercice 1 (5pts) »)
- Pages du PDF : 2 (énoncé, Donnée 1, Doc. 1-2, question 1, Donnée 2, Doc. 3) et 3 (question 2, Donnée 3, Doc. 4, questions 3-4) — sur 6
- Corrigé officiel : https://www.alloschool.com/element/145838 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-normale-corrige.pdf), code NR 34F, pages 1-2 sur 4
- Lien moutamadris fourni (`https://moutamadris.ma/wp-content/uploads/2017/11/examen-national-svt2024-normal-SPC-BIOF.pdf`) : HTML, non utilisé.

**Exercice 1 (5pts)**

L'obésité est une maladie caractérisée par un excès de poids résultant d'une accumulation importante des lipides dans le tissu adipeux pouvant nuire à la santé. Des études récentes ont montré qu'une modification du métabolisme énergétique pourrait constituer une autre solution contre l'obésité autre que l'activité sportive et le changement du régime alimentaire. Afin de comprendre la relation entre la modification du métabolisme énergétique et la protection contre l'obésité, on propose l'exploitation des données suivantes :

●**Donnée 1 :** Des recherches ont été réalisées chez deux souches de souris, des souris WT saines et des souris Cox6A atteintes d'une maladie mitochondriale. Le document 1 présente les résultats de mesures du poids du corps effectuées chaque semaine, chez les deux souches de souris nourries avec un régime riche en graisses (HFD) à partir de l'âge de 6 semaines. Le document 2 présente les résultats des mesures de l'activité enzymatique des complexes de la chaîne respiratoire mitochondriale dans les muscles des jambes de ces deux souches de souris.

*Document 1 (courbes, lu à 220 dpi) :* ordonnée « Poids du corps (g) », graduée 0, 5, 10 … 45 par pas de 5 ; abscisse « Temps (Semaines) », coupée (//) après l'origine puis graduée 6, 8, 10, 12, 14, 16 ; sous l'axe, une double flèche de 6 à 16 légendée « Régime HFD ». Deux courbes à points relevés aux semaines 6, 8, 10, 12, 14, 16 :
- « Souris WT » (trait plein, losanges) : ≈ 25,5 · 28 · 32,5 · 36 · 40,5 · 45 ; en bout de courbe, flèche vers le dessin d'une souris légendée « Obèse » ;
- « Souris Cox6A » (pointillés, ronds) : ≈ 20,5 · 22 · 22,5 · 23,5 · 24,5 · 25 ; flèche vers le dessin d'une souris légendée « Non obèse ».
Valeurs intermédiaires approximatives `incertain: true` (le corrigé officiel donne « de 25g à 45g » et « de 20g à 25g »).
Encadré en pointillés : « **Remarque :** Les dessins représentent les phénotypes des deux souches de souris après 10 semaines de régime HFD. »

*Document 2 (histogramme, lu à 220 dpi) :* ordonnée « Activité enzymatique (UA) », graduée 0, 1, 2, 3, 4 ; abscisse « Complexes de la chaîne respiratoire » : C_I, C_II, C_III, C_IV (chiffres romains en indice). Pour chaque complexe, une barre noire « Souris Cox6A » à gauche et une barre blanche « Souris WT » à droite : C_I ≈ 0,3 / ≈ 0,3 ; C_II ≈ 0,95 / ≈ 0,95 ; C_III ≈ 0,45 / ≈ 0,45 ; C_IV ≈ 0,5 (Cox6A) / 4 (WT). Valeurs de C_I à C_III approximatives `incertain: true` ; le corrigé donne C_IV « 0.5UA » et « 4 UA ».

**1.** A partir des documents 1 et 2, **comparer** les résultats obtenus entre les souris WT et les souris Cox6A puis **proposer** une hypothèse expliquant la protection contre l'obésité chez les souris Cox6A. **(1.5pt)**

Pour expliquer la protection contre l'obésité chez les souris Cox6A malgré leur régime riche en graisses, on propose les données suivantes :

●**Donnée 2 :** Dans plusieurs types de tissus tels que le muscle squelettique et le tissu adipeux, les mitochondries contiennent dans leur membrane interne une protéine, appelée UCP. Cette protéine agit comme un canal responsable de l'augmentation de la perméabilité de cette membrane aux protons H⁺. La figure (a) du document 3 présente les mesures de la température du corps après 8 semaines de régime HFD chez les deux souches de souris et la figure (b) du même document présente la quantité d'UCP mesurée dans un muscle de la jambe chez ces mêmes souris.

*Document 3 (deux histogrammes, lu à 220 dpi) :*
- *Figure (a)* : ordonnée « Température du corps (°C) », graduée 32, 34, 36, 38 (axe ne partant pas de 0) ; barre noire « Cox6A » ≈ 38, barre blanche « WT » ≈ 37 (le corrigé donne 38 °C et 37 °C).
- *Figure (b)* : ordonnée « Quantité de la protéine UCP (UA) », graduée 0, 2, 4, 6 ; barre noire « Cox6A » = 6, barre blanche « WT » = 2.
- Encadré en pointillés, en gras italique : « *Remarque : La température du corps traduit la quantité de la chaleur libérée.* »

**2.** En **exploitant** le document 3, **dégager** les différences observées entre les deux souches de souris puis **déduire** l'effet de la quantité de l'UCP sur la quantité de la chaleur libérée par les souris Cox6A. **(1pt)**

● **Donnée 3 :** Des études ont montré que le changement de l'activité enzymatique du complexe **C_IV** entraîne l'augmentation de l'activité de la protéine UCP responsable de la perte de poids (Protection contre l'obésité). Le document 4 représente le schéma du fonctionnement de la membrane mitochondriale interne et le rôle de la protéine UCP.

*Document 4 (schéma, lu à 220 dpi) :* titre interne « C_I, C_II, C_III, C_IV : Complexes de la chaîne respiratoire ». Une membrane hachurée légendée « Membrane interne » sépare l'« Espace inter-membranaire » (en haut) de la « Matrice » (en bas). Dans la membrane, de gauche à droite : C_I (qui reçoit « NADH,H⁺ » et rend « NAD⁺ »), C_II (petit, qui reçoit « FADH₂ » et rend « FAD »), « Q », C_III, « Cyt.c », C_IV (où « ½ O₂ » donne « H₂O ») ; des flèches « e- » relient C_I et C_II à Q, Q à C_III, C_III à Cyt.c, Cyt.c à C_IV. Au-dessus de C_I, C_III et C_IV, une flèche « H⁺ » monte de la matrice vers l'espace inter-membranaire. Plus à droite, la protéine « UCP » (forme noire marquée d'une étoile d'explosion) et l'« ATP synthase » (tige grise et sphère, « ADP + Pi » → « ATP » côté matrice). Deux trajets de retour des H⁺ vers la matrice : par l'ATP synthase en pointillés, par UCP en tirets. Légende : « ······▶ Trajet des protons H⁺ accompagné de la synthèse d'ATP. » ; « – – → Trajet des protons H⁺ accompagné de la libération de chaleur. » ; (pictogramme d'étoile) « Libération de chaleur entraînant l'augmentation des dépenses énergétiques. »

**3. En exploitant** les données du document 4 et les données précédentes, **expliquer** la relation entre l'activité de la protéine UCP, le fonctionnement de la chaîne respiratoire et la protection contre l'obésité chez la souris Cox-6 A. **Vérifier** l'hypothèse proposée. **(2 pts)** *(« Cox-6 A » : sic sur l'original, ailleurs « Cox6A ».)*

**4. En se basant** sur les données précédentes**, proposer** aux chercheurs une solution pour la protection contre l'obésité autre que l'activité sportive et le changement du régime alimentaire. (**0.5 pt)**

Total imprimé : 1,5 + 1 + 2 + 0,5 = 5 pts (conforme à l'en-tête).

### Corrigé officiel — 2024 normale filière PC, Exercice 1 (NR 34F, p. 1-2 sur 4, « Eléments de réponse »)
Statut: vérifié — second lecteur, 2026-12-12 : corrigé re-téléchargé indépendamment (element/145838 → `course-399/…-2024-normale-corrige.pdf`, 4 pages) ; couche texte p. 1-2 et rendu à 200 dpi comparés ligne par ligne : texte, points (0.25pt × 4 + 0.5pt ; 0.25 + 0.25 + 0.5 ; 1.5 + 0.5 ; 0.5), soulignements (« Comparaison », « Proposition d'hypothèse », « Les différences observées », « Déduction de l'effet », « Explication », « Proposition de solution »), passage de Q4 en haut de la p. 2 : conformes. Rien d'incertain.

**Question 1** (barème imprimé par ligne : 0.25pt × 4 + 0.5pt)
- __Comparaison :__
  - ● **Document 1** : Durant la période du régime HFD
    - Augmentation du poids du corps chez les deux souches de souris avec le temps…… **0.25pt**
    - L'augmentation du poids chez les souris WT est plus importante (de 25g à 45g) que chez les souris Cox6A (de 20g à 25g)………..……………………………………….. **0.25pt**
  - ● **Document 2** :
    - L'activité enzymatique des complexes I, II et III de la chaîne respiratoire est la même chez les deux souches de souris……………………………………………… **0.25pt**
    - L'activité enzymatique du complexe IV est plus faible chez les souris Cox6A (0.5UA) que celle des souris WT (4 UA)………………………………………… **0.25pt**
- __Proposition d'hypothèse :__ **(Accepter toute hypothèse logique tel que)**
  La protection contre l'obésité chez les souris Cox6A est expliquée par le déficit de l'activité enzymatique du complexe IV…………………………………………… **0.5pt**

**Question 2**
- __Les différences observées :__
  - **Figure a** : la température corporelle des souris Cox6A est supérieure (38°C) à celle des souris WT(37°C)…………………………………………………………… **0.25pt**
  - **Figure b** : la quantité de la protéine UCP chez les souris Cox6A est supérieure (6UA) à celle des souris WT (2UA)…………………………………………………. **0.25pt**
- __Déduction de l'effet :__ Chez les souris Cox6A, la quantité élevée de la protéine UCP entraîne une libération importante de la chaleur………………………….… **0.5pt**

**Question 3**
- __Explication :__ ………………………………………………………………………… **1.5pt**
  Diminution de l'activité enzymatique du complexe IV chez les souris Cox6A→ Augmentation de l'activité de l'UCP → Retour (Important) des protons H⁺ vers la matrice à travers la protéine UCP → Dissipation du gradient de protons H⁺ sous forme de chaleur → Augmentation des dépenses énergétiques → Perte de poids (Protection contre l'obésité).
- **Vérification de l'hypothèse**. (Hypothèse validée ou non)…………………………. ... **0.5pt**

**Question 4 — 0.5pt** (haut de la p. 2)
- __Proposition de solution__ : (**Accepter toute proposition logique en relation avec**)
  - La diminution de l'activité enzymatique du complexe IV de la chaîne respiratoire.
  - L'activation de la synthèse de la protéine UCP.

*(Soulignés : « Comparaison », « Proposition d'hypothèse », « Les différences observées », « Déduction de l'effet », « Explication », « Proposition de solution » sont soulignés sur l'original, rendus ici par `__…__`.)*

---

## 2024 — session rattrapage — Exercice 1 *(filière Sciences Physiques)*
Source: https://www.alloschool.com/element/145839 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-sujet.pdf), pages 2-3 sur 6
Statut: vérifié — second lecteur, 2026-12-12 : source re-téléchargée indépendamment (element/145839 → `course-399/…-2024-rattrapage-sujet.pdf` re-dérivé, 6 pages) ; `pdftotext -layout` p. 1-3, pages rendues à 110 dpi, p. 2-3 à 300 dpi, Doc. 5 à 600 dpi ; diff de l'énoncé, des Données, des tableaux Doc. 1 et Doc. 3 (avec l'encadré), des questions, du barème (1,25 + 1,5 + 1,25 + 1 = 5), de l'en-tête (RS 34F, coefficient 5) : conforme. Doc. 4 mesuré au pixel : CS ≈ 2,9 / 4,0 ; SDH ≈ 2,0 / 4,1 ; MDH ≈ 8,9 / 11,1 ; Fig. (b) ≈ 24,9 / 55,1 : conforme (graduations secondaires de 1 UA confirmées, jusqu'à 11). **Corrigé** Doc. 5 : les deux « 2RH₂ » (glycolyse, formation de l'acétyl CoA) ne gagnent pas le cadre directement, leurs flèches se rejoignent et aboutissent à « 12RH₂ », où aboutit aussi la flèche du cycle (12RH₂ = total) ; « 12RH₂ » → « 12R » le long du cadre ; l'acétyl CoA est relié au cycle par un trait sans pointe ; CS / MDH / SDH écrits autour du cercle. **Corrigé** Doc. 2 : les sections de fibres ne sont pas jointives, elles sont séparées par de minces espaces clairs. Reste `incertain: true` : les valeurs non entières du Doc. 4 ; le Doc. 2 ne donne aucun effectif (proportions seulement qualitatives).

- Filière / épreuve : filière **Sciences Physiques** — شعبة العلوم التجريبية مسلك العلوم الفيزيائية (خيار فرنسية) — SVT, durée 3h, coefficient 5 [OFF-sujet, en-tête p. 1]
- Session : الدورة الاستدراكية 2024 (session de rattrapage 2024)
- Code sujet : RS 34F · Barème de l'exercice : 5 pts (imprimé « Exercice 1 (5 pts) »)
- Pages du PDF : 2 (énoncé, Donnée 1, Doc. 1, question 1, Donnée 2, Doc. 2) et 3 (Doc. 3, question 2, Donnée 3, Doc. 4-5, questions 3-4) — sur 6
- Corrigé officiel : https://www.alloschool.com/element/145840 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-corrige.pdf), code RR 34F, pages 1-2 sur 4
- Portée : respiration cellulaire / fermentation lactique dans la fibre musculaire (fibres de type I et II) : exercice transcrit en entier.

**Exercice 1 (5 pts)**

L'endurance est définie comme la capacité d'un sportif à résister à la fatigue et à maintenir un effort physique prolongé. L'entraînement joue un rôle important dans l'amélioration de l'endurance des athlètes de longues distances en favorisant certaines voies métaboliques de production d'énergie dans les muscles. Afin d'étudier l'effet de l'entraînement sur l'amélioration de l'endurance chez les athlètes de longues distances, on propose les données suivantes :

● **Donnée 1 :** Le test d'endurance permet le calcul de la Vitesse Maximale Aérobie (VMA exprimée en Km/h) qui correspond à la vitesse de course à partir de laquelle la consommation du dioxygène est maximale. Le document 1 présente le résultat du calcul de la VMA et le résultat de la mesure de la consommation d'O₂ et de la concentration sanguine du lactate à la fin du test d'endurance, chez une personne non entraînée et chez une autre personne ayant effectué des entraînements d'endurance.

*Document 1 (tableau) :*

| | VMA (Km/h) | Consommation d'O₂ (L/min) | Concentration sanguine du lactate (mmol/L) |
|---|---|---|---|
| **Personne non entraînée** | 14 | 2.5 | 16 |
| **Personne entraînée** | 20.5 | 5.5 | 4 |

**1.** En se basant sur le document 1, **comparer** les résultats obtenus chez les deux personnes puis **proposer** une hypothèse concernant la voie métabolique favorisée par l'entraînement d'endurance. **(1.25pt)**

● **Donnée 2 :** L'observation microscopique d'un muscle strié montre la présence de deux types de fibres musculaires chez l'Homme. Le document 2 représente deux schémas montrant la proportion des fibres de type I et des fibres de type II dans un muscle strié chez une personne avant l'entraînement (Figure a) et après une période d'entraînement d'endurance (Figure b). Le document 3 présente certaines caractéristiques structurales et fonctionnelles de ces deux types de fibres.

*Document 2 (deux schémas de coupe transversale, lus à 300 dpi) :* deux cadres juxtaposés, « Figure (a) » à gauche et « Figure (b) » à droite, montrant des sections de fibres aux contours arrondis, séparées par de minces espaces clairs. Légende : motif à carrés noirs serrés = « Fibre de type I » ; motif à points clairsemés = « Fibre de type II ». Sur la figure (a), les fibres de type II (pointillées), plus grandes, occupent une part importante de la surface ; sur la figure (b), les fibres de type I (carrés noirs) sont nettement plus nombreuses et occupent la majeure partie de la surface. Aucun effectif ni pourcentage n'est imprimé.

*Document 3 (tableau, avec encadré de notes en pointillés à droite) :*

| Caractéristiques \ Type de fibre musculaire | Fibre de type I | Fibre de type II |
|---|---|---|
| Abondance des capillaires sanguins | +++ | + |
| Abondance des mitochondries | +++ | + |
| Pourcentage de la myoglobine | +++ | + |
| Résistance à la fatigue | +++ | + |
| Activité des enzymes du cycle de Krebs | +++ | + |
| Activité de l'enzyme LDH | + | +++ |

Encadré : « - Le nombre de signes (+) indique l'importance de la caractéristique. — - La myoglobine est une protéine fixatrice d'O₂ au niveau de la fibre musculaire. — - L'enzyme LDH catalyse les réactions de la production de l'acide lactique. »

**2.** En **exploitant** les données des documents 2 et 3, **montrer** la relation entre l'entraînement d'endurance et la voie métabolique favorisée chez la personne entraînée puis **vérifier** l'hypothèse proposée. **(1.5pt)**

● **Donnée 3 :** Des mesures de l'activité de certaines enzymes du cycle de Krebs (CS : Citrate synthase, SDH : Succinate déshydrogénase, MDH : Malate déshydrogénase) et de la vitesse de production de l'ATP par la voie aérobie ont été réalisées chez des personnes avant et après l'entraînement. Les figures (a) et (b) du document 4 présentent les résultats obtenus. Le document 5 représente deux voies métaboliques de production d'ATP au niveau de la cellule musculaire.

*Document 4 (deux histogrammes, lus à 200 dpi) :* légende commune : barre blanche = « Avant l'entraînement », barre noire = « Après l'entraînement ».
- *Figure (a)* : ordonnée « Activités des enzymes du cycle de Krebs en (UA) », graduée 0, 2, 4, 6, 8, 10 (graduations secondaires toutes les 1 UA) ; abscisse : CS, SDH, MDH. Lectures : CS ≈ 2,9 avant / 4 après ; SDH 2 avant / ≈ 4,1 après ; MDH ≈ 8,9 avant / ≈ 11 après. Valeurs non entières `incertain: true`.
- *Figure (b)* : ordonnée « Vitesse de production d'ATP en (UA) », graduée 0, 20, 40, 60 ; barre blanche ≈ 25, barre noire ≈ 55 (`incertain: true`).

*Document 5 (schéma, relu à 300 et 600 dpi) :* « Glucose » → (flèche vers la gauche, surmontée de l'accolade « Glycolyse ») « 2 Acide pyruvique », la flèche émettant « 2ATP » vers le haut et « 2RH₂ » vers le bas. De « 2 Acide pyruvique » : vers le haut, par « LDH », « 2 Acide lactique » ; vers le bas, « 2 Acétyl CoA », la flèche émettant « 2CO₂ » à gauche et « 2RH₂ » à droite. « 2 Acétyl CoA » est relié par un trait (sans pointe) à un cercle fléché « Cycle de Krebs », autour duquel sont écrits « CS » (en haut à droite), « MDH » (à gauche) et « SDH » (en bas à gauche) ; du cycle partent « 4CO₂ » (en bas à gauche), « 2ATP » (en bas) et une flèche vers « 12RH₂ » (à droite). Les deux flèches issues des deux « 2RH₂ » (glycolyse et formation de l'acétyl CoA) se rejoignent en une seule flèche qui aboutit elle aussi à « 12RH₂ » : « 12RH₂ » est donc le total des transporteurs réduits (2 + 2 + ceux du cycle). De « 12RH₂ », une flèche courbe longe le bord gauche d'un cadre « Chaine respiratoire + ATP synthase » et revient en « 12R » ; au-dessus du cadre, « ½ O₂ » → « H₂O » ; sous le cadre, une flèche vers « 34 ATP ». Légende : « RH₂ : Transporteur d'hydrogène ».

**3.** En **exploitant** le document 4 et en vous **aidant** du document 5, **expliquer** l'effet de l'entraînement sur la vitesse de production de l'ATP. **(1.25pt)**

**4.** En se basant sur vos réponses aux questions 2 et 3, **montrer** l'effet de l'entraînement sur l'amélioration de l'endurance des athlètes de longues distances**. (1pt)**

Total imprimé : 1,25 + 1,5 + 1,25 + 1 = 5 pts (conforme à l'en-tête).

### Corrigé officiel — 2024 rattrapage filière PC, Exercice 1 (RR 34F, p. 1-2 sur 4, « Eléments de réponse »)
Statut: vérifié — second lecteur, 2026-12-12 : corrigé re-téléchargé indépendamment (element/145840 → `course-399/…-2024-rattrapage-corrige.pdf` re-dérivé, 4 pages) ; couche texte p. 1-2 et rendu à 130 dpi comparés ligne par ligne : texte, points par ligne (Q1 = 1,25 ; Q2 = 1,5 ; Q3 = 1,25 ; Q4 = 1), passage de Q2 de la p. 1 à la p. 2, sics (« myoglobines », « fibres de types II », « entraine », « enzymes de cycle de Krebs », « tel que ») : conformes. Rien d'incertain.

**Question 1**
- ● **Comparaison :**
  - La VMA de la personne entraînée est plus élevée (20.5km/h) que celle de la personne non entraînée (14km/h) …………………………………………………… **0.25**
  - La consommation d'O₂ chez la personne entraînée est plus élevée (5.5L/min) que chez la personne non entraînée (2.5L/min) ………………………………..………… **0.25**
  - La concentration sanguine du lactate chez la personne entraînée est plus faible (4mmol/L) que chez la personne non entraînée (16mmol/L) ………….……..…… **0.25**
- ● **Proposition d'une hypothèse : (Accepter toute hypothèse logique)**
  La voie métabolique favorisée par l'entraînement d'endurance est la voie de la respiration cellulaire (Voie aérobie) ……………………………………………….. **0.5**

**Question 2** (p. 1 puis suite en haut de la p. 2, sans numéro de question répété)
- ● **Exploitation des documents 2 et 3 :**
  - **Document 2 :**
    L'entraînement d'endurance permet l'augmentation de la proportion des fibres de type I par rapport à celle des fibres de type II……….…………………………… **0.25**
  - **Document 3 :**
    - ▪ Les fibres de type I sont riches en capillaires sanguins, en myoglobine et en mitochondries, ont une activité importante des enzymes du cycle de Krebs et une faible activité de l'enzyme LDH et sont plus résistantes à la fatigue ………….. **0.25**
    - ▪ Les fibres de type II sont pauvres en capillaires sanguins, en myoglobines et en mitochondries, ont une activité importante de l'enzyme LDH et une faible activité des enzymes du cycle de Krebs et sont moins résistantes à la fatigue … **0.25**
- ● **La mise en relation :**
  L'entraînement d'endurance → l'augmentation de la proportion des fibres de type I adaptées à la voie métabolique aérobie (Respiration cellulaire)…………………..… **0.25**
  L'entraînement d'endurance → la diminution de la proportion des fibres de types II adaptées à la voie métabolique anaérobie (fermentation lactique) ………………… **0.25**
- **Vérification de l'hypothèse :** L'hypothèse proposée est acceptée (ou réfutée)…….. **0.25**

**Question 3**
- ● **Exploitation du document 4 :**
  - **Figure a :** L'entraînement permet l'augmentation de l'activité des trois enzymes du cycle de Krebs : CS, SDH et MDH…………………………………………… **0.25**
  - **Figure b :** L'entraînement permet l'augmentation de la vitesse de production d'ATP par voie aérobie ………………………….………………………………… **0.25**
- ● **Explication : ……………………………………………………………………….**
  L'entraînement → Augmentation de l'activité des enzymes du cycle de Krebs → augmentation de la production des RH₂…………………………………………….. **0.25**
  → Augmentation de l'activité de la chaîne respiratoire (Oxydation des RH₂)……… **0.25**
  → Augmentation de l'activité de l'ATP synthase→ Augmentation de la vitesse de production de l'ATP………………………………………………………………….. **0.25**

**Question 4**
- **L'effet de l'entraînement sur l'amélioration de l'endurance des athlètes de longues distances** :
  L'entraînement entraine une :
  - augmentation de la proportion des fibres de type I riches en capillaires sanguins, en myoglobine et en mitochondries ……………………………….………………. **0.25**
  - augmentation de l'activité des enzymes de cycle de Krebs et de la vitesse de production d'ATP par la respiration cellulaire ……………………………………. **0.5**
  → L'amélioration de la résistance à la fatigue et le maintien d'un effort physique prolongé (Amélioration de l'endurance)…………………………………………….. **0.25**

*(Sic conservés : « myoglobines », « fibres de types II », « entraine », « enzymes de cycle de Krebs ». Total des points imprimés : Q1 = 1,25 ; Q2 = 1,5 ; Q3 = 1,25 ; Q4 = 1 ; = 5.)*

---

## Première partie (restitution des connaissances) — questions portant sur la respiration et la fermentation

> Ces blocs ne sont pas des exercices de la Deuxième partie : ce sont des
> définitions, questions courtes ou QCM de la **Partie I**. Chaque bloc est
> transcrit **en entier** (toutes ses propositions, y compris celles qui
> portent sur d'autres notions), pour que la consigne et le barème imprimés
> gardent leur sens.

### 2024 — session normale — Partie I, question I (définitions) *(filière SVT)*
Source: https://www.alloschool.com/element/145877 (PDF : https://www.alloschool.com/assets/documents/course-398/examen-national-svt-2eme-bac-svt-2024-normale-sujet.pdf), page 1 sur 6
Statut: vérifié — second lecteur, 2026-12-12 : sujet (element/145877) et corrigé (element/145878) re-téléchargés indépendamment ; p. 1 du sujet et du corrigé, couche texte et rendu (110 / 200 dpi) comparés : consigne, notions a et b, barème (1 pt ; 0,5 + 0,5), « Chaine » sans accent sur le corrigé : conformes.

- Filière / épreuve : filière Sciences de la Vie et de la Terre — NS 32F, durée 3h, coefficient 7 [OFF-sujet, en-tête p. 1]
- Barème du bloc I : (1 pt), deux notions ; seule la notion **b** porte sur la respiration (a : réponse allergique). Le bloc est transcrit en entier.
- Corrigé officiel : https://www.alloschool.com/element/145878, code NR 32F, page 1 sur 5

**I. Définissez** les notions suivantes **: (1 pt)**
- **a** - La réponse allergique.
- **b** - La chaîne respiratoire.

**Corrigé officiel (NR 32F, p. 1, ligne « I ») :**
Accepter toute définition correcte telle que :
- **a- La réponse allergique** : réaction immunitaire spécifique dirigée contre certaines substances souvent inoffensives pour le corps (les allergènes) ……… **0,5 pt**
- **b- Chaine respiratoire :** ensemble de transporteurs d'électrons au niveau de la membrane mitochondriale interne responsables des réactions d'oxydoréduction ………………………………………………………….… **0,5 pt**

*(« Chaine » sans accent : sic sur le corrigé.)*
Statut: vérifié — second lecteur, 2026-12-12 (voir la ligne Statut en tête du bloc).

### 2024 — session normale — Première partie, question II (QCM) *(filière Sciences Physiques)*
Source: https://www.alloschool.com/element/145837 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-normale-sujet.pdf), page 1 sur 6
Statut: vérifié — second lecteur, 2026-12-12 : sujet (element/145837) et corrigé (element/145838) re-téléchargés indépendamment ; p. 1 du sujet et du corrigé, couche texte et rendu (110 / 200 dpi) comparés : consigne, les seize suggestions, gras, barème (2pts ; 0.5 x 4), réponses (1, a) ; (2, a) ; (3, c) ; (4, a), sic « dans le hyaloplasme » : conformes. Liens element/ **ajoutés** aux lignes Source et Corrigé.

- Filière / épreuve : filière **Sciences Physiques** — NS 34F, durée 3h, coefficient 5 [OFF-sujet, en-tête p. 1]
- Barème du bloc : (2pts) — Première partie : Restitution des connaissances (5 points) ; propositions 1-3 = glycolyse / fermentation ; proposition 4 = contraction musculaire (transcrite pour garder le bloc entier).
- Corrigé officiel : https://www.alloschool.com/element/145838 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-normale-corrige.pdf), code NR 34F, page 1 sur 4

**II.** Pour chacune des propositions numérotées de 1 à 4, il y a une seule suggestion correcte.
**Recopier** les couples (1,…) ; (2,…) ; (3,…) ; (4,…) et **adresser** à chaque numéro la lettre qui correspond à la suggestion correcte. **(2pts)**

**1. La dégradation du glucose dans le hyaloplasme libère du CO₂ lors de la transformation :**
- **a.** du pyruvate en éthanol.
- **b.** de l'éthanol en pyruvate.
- **c.** du pyruvate en acide lactique.
- **d.** de l'acide lactique en pyruvate.

**2. La glycolyse permet de produire à partir d'une molécule de glucose :**
- **a.** 2 pyruvates, 2ATP et 2NADH,H⁺.
- **b.** 2 pyruvates, 2ATP et 2NAD⁺.
- **c.** 2 pyruvates, 6ATP et 2NADH,H⁺.
- **d.** 2 pyruvates, 6ATP et 2NAD⁺.

**3. Les réactions de fermentation dans le sarcoplasme sont des réactions :**
- **a.** aérobies qui produisent du lactate et du CO₂.
- **b.** anaérobies qui produisent de l'éthanol et du CO₂.
- **c.** anaérobies qui produisent du lactate et de l'ATP.
- **d.** aérobies qui produisent de l'éthanol et de l'ATP.

**4. Lors de la contraction musculaire, on a un raccourcissement :**
- **a.** de la bande claire et de la zone H.
- **b.** de la bande sombre et de la bande claire.
- **c.** des bandes sombre et claire et de la zone H.
- **d.** de la bande sombre et de la zone H.

*(« dans le hyaloplasme » : sic.)*

**Corrigé officiel (NR 34F, p. 1, ligne « II ») :** (1, a) ; (2, a) ; (3, c) ; (4, a) — Note : 0.5 x 4
Statut: vérifié — second lecteur, 2026-12-12 (voir la ligne Statut en tête du bloc).

### 2024 — session rattrapage — Première partie, question I *(filière Sciences Physiques)*
Source: https://www.alloschool.com/element/145839 (PDF : https://www.alloschool.com/assets/documents/course-399/examen-national-svt-sciences-physiques-2024-rattrapage-sujet.pdf), page 1 sur 6
Statut: vérifié — second lecteur, 2026-12-12 : sujet (element/145839) et corrigé (element/145840) re-téléchargés indépendamment ; p. 1 du sujet et du corrigé, couche texte et rendu (110 / 130 dpi) comparés : consigne, questions 1, 2a, 2b, barème (0.5 + 0.25 + 0.25), réponses et sics (« tel que », « dans le hyaloplasme ») : conformes.

- Filière / épreuve : filière **Sciences Physiques** — RS 34F, durée 3h, coefficient 5 [OFF-sujet, en-tête p. 1]
- Barème du bloc I : 0.5 + 0.25 + 0.25 = 1 pt — Première partie : Restitution des connaissances (5 points)
- Corrigé officiel : https://www.alloschool.com/element/145840, code RR 34F, page 1 sur 4

**I. Répondre** sur votre feuille de rédaction aux questions suivantes :
1. **Définir** la fermentation lactique. **(0.5pt)**
2. **Déterminer** le sens de déplacement des protons H⁺ dans la mitochondrie au cours :
   - **a**. du fonctionnement de la chaîne respiratoire. **(0.25pt)**
   - **b**. du fonctionnement de la sphère pédonculée**. (0.25 pt)**

**Corrigé officiel (RR 34F, p. 1, ligne « I ») :**
- **1. Définition de la fermentation lactique** : (Accepter toute définition correcte tel que)
  Dégradation incomplète du glucose dans le hyaloplasme en absence du dioxygène (en anaérobiose) avec production de l'acide lactique et d'une faible quantité d'énergie…… **0.5**
- **2. Le sens de déplacement des protons H⁺ dans la mitochondrie au cours :**
  - **a.** du fonctionnement de la chaîne respiratoire : de la matrice vers l'espace intermembranaire……………………………………………………………. **0.25**
  - **b.** du fonctionnement de la sphère pédonculée : de l'espace intermembranaire vers la matrice……………………………………………………………………….. **0.25**

*(« tel que », « dans le hyaloplasme » : sic.)*
Statut: vérifié — second lecteur, 2026-12-12 (voir la ligne Statut en tête du bloc).
