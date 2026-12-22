# 10 — Le premier semestre de 2ème Bac, par matière et par filière

> **Rapport de recherche, rédigé le 2026-11-30** pour l'[ADR 0047](../decisions/0047-lancement-decembre-premier-semestre.md)
> (lancement fin décembre sur le premier semestre). Il remplace par des sources la file remplie de mémoire
> ([`docs/revue-externe/FILE-ANTIGRAVITY.md`](../revue-externe/FILE-ANTIGRAVITY.md)). **Statut : recherche,
> à faire confirmer par un enseignant.** Étiquettes : celles de
> [`01-programme-bac-maroc.md`](01-programme-bac-maroc.md), plus **[DEV]** (devoir surveillé d'un lycée,
> publié en ligne : il montre ce qui a été réellement fait, une année donnée, dans un lycée) et
> **[DÉDUIT]** (mon calcul à partir d'une source, jamais une source).

## Synthèse (cinq lignes)

1. **SVT : la coupure est officielle.** Le programme ministériel de 2007 place au premier semestre l'énergie, l'information génétique et la transmission + génétique humaine (filière SVT) ; la transmission + génétique humaine seule (SM-A). Population, immunologie, géologie (SVT) et biométrie + populations (SM-A) sont au second semestre [OFF].
2. **Maths et physique-chimie : aucune coupure officielle trouvée.** Les programmes officiels donnent l'ordre et les heures, pas le semestre. La coupure vient de sources secondaires concordantes (les cours AlloSchool et les devoirs de lycées) : en maths SExp le semestre 1 va jusqu'au logarithme et aux complexes (1re partie) ; en physique-chimie, des ondes jusqu'au RLC libre, et en chimie jusqu'aux acides-bases et au dosage [SEC] [DEV].
3. **Ce qui arrive en classe entre mi-décembre et fin janvier et n'a pas de leçon au nouveau format** : RLC libre (toutes filières), génétique humaine (SVT et SM-A), équations différentielles (SM, placement contesté), RLC forcé (SM), modulation (PC et SM, placement contesté). Puis, au début du second semestre (déduit du calendrier) : lois de Newton, évolution spontanée, complexes 2e partie, génétique des populations, biométrie (SM-A).
4. **Le premier semestre de maths SExp et la chimie du premier semestre (sauf la cinétique) sont déjà couverts** par les leçons pilotes, à condition que acides-bases et dosage sortent de relecture. Les trous les plus gros sont les chapitres déjà passés : limites, dérivation, ondes, cinétique, énergie et information génétique (SVT).
5. **La SVT de la filière SM est un sous-ensemble de celle de la filière SVT au premier semestre** : mêmes contenus, mêmes heures. Les leçons méiose et transmission servent telles quelles. Au second semestre, la SM-A a la biométrie, que le cadre de la filière SVT n'a pas.

## Points « non sourcés » à faire confirmer par un enseignant

1. **La coupure du semestre en physique-chimie** (toutes filières) : aucun document officiel ne la donne ; je n'ai que l'ordre des cours AlloSchool et des devoirs de lycées des filières PC et SM (2011-2018). Pour la filière SVT, je n'ai que l'ordre AlloSchool, aucun devoir.
2. **Ondes électromagnétiques et modulation (filières PC et SM)** : fin du semestre 1 ou début du semestre 2 ? Les deux cours AlloSchool se contredisent (§1.2).
3. **Maths SM : exponentielle, équations différentielles, primitives, complexes 2e partie.** Leur semestre est contesté (§1.1). Dans les deux devoirs n° 3 de SM que j'ai lus, il n'y a ni logarithme ni exponentielle.
4. **Tous les mois de la colonne « mois approximatif »** : ils sont tirés des devoirs (numéro et parfois date) ou calculés à partir des heures officielles. Aucun n'est un calendrier officiel.
5. **Ce qui est fait en classe entre le dernier devoir du semestre 1 (4-9 janvier 2027) et la coupure de mi-année (24-31 janvier 2027)** : déduit, non sourcé. Le calendrier 2026-2027 lui-même n'est connu que par des sites secondaires (§1.4).
6. **SVT, second semestre** : faut-il commencer par la génétique des populations (ordre du programme de 2007), ou par l'immunologie ?
7. **Le BIOF suit-il le même ordre que la filière arabophone ?** Les deux cours AlloSchool BIOF le suivent, sauf pour la modulation. Je n'ai lu aucun devoir BIOF.

---

## 1. La progression officielle, et ce que les sources en disent

### 1.0 Les sources trouvées, par ordre de confiance

| Code | Source | Ce qu'elle donne | Étiquette |
|---|---|---|---|
| **P-SVT** | *التوجيهات التربوية وبرامج مادة علوم الحياة والأرض لسلك التعليم الثانوي التأهيلي* (MEN, 2007), programme de la 2ème année filière SVT, pp. 33-38 du document. Copie : <https://www.alloschool.com/assets/documents/course-112/educational-program-60.pdf> (pages 1-6 du PDF) | **la coupure par semestre** (« الدورة الأولى » / « الدورة الثانية »), les unités, les heures | [OFF] (copie AlloSchool d'un document officiel) |
| **P-SVT-SM** | Même document, programme 2ème année SM (أ), pp. 45-46. Copie : <https://www.alloschool.com/assets/documents/course-88/educational-program-58.pdf> | idem pour la SM-A | [OFF] (copie) |
| **ADAPT** | *وثيقة مرجعية في شأن تكييف البرامج الدراسية — سلك التعليم الثانوي التأهيلي*, Direction des curricula, janvier 2024, 336 p. <https://moutamadris.ma/wp-content/uploads/2024/02/Progra_adapte_Lycee.pdf> | programme **allégé de l'année des grèves 2023-2024** : SVT par semestre (pp. 188-201), maths en deux « périodes » sur 18 semaines (pp. 84-88), PC sans semestre (pp. 134-153) | [OFF], **exceptionnel** : ce n'est pas la progression d'une année normale |
| **P-PC** | *البرامج والتوجيهات التربوية لمادة الفيزياء والكيمياء الخاصة بالسنة الثانية من سلك البكالوريا* (SM A/B, PC), « نونبر 2006 », 78 p. Copie : <https://storage.canalblog.com/58/42/439144/23403420.pdf> | l'ordre des parties, les heures (p. 3), **pas de semestre** | [OFF] (copie de blog) |
| **P-M** | *التوجيهات التربوية وبرامج مادة الرياضيات* (2007), SExp pp. 87-99 <https://www.alloschool.com/assets/documents/course-102/educational-program-36.pdf>, SM pp. 100-113 <https://www.alloschool.com/assets/documents/course-86/educational-program-34.pdf> | contenus par domaine, **pas de semestre** dans les pages lues (SExp pp. 87-88, 90-91, 99 ; SM pp. 100-101) | [OFF] (copie) |
| **CDR** | Cadres de référence 2025 (`docs/referentiel/`) | les domaines et leurs poids, **pas le calendrier** : « 3. la répartition semestrielle » renvoie aux programmes (`svt-svt.yaml`, `svt-sma.yaml`, `svt-pc.yaml`, notes de lecture) | [OFF] |
| **ALLO** | Pages de cours AlloSchool : l'ordre des chapitres, et l'endroit où se trouvent les sections « devoirs du 1er semestre » (liens au §1.5) | une coupure **de fait**, la même pour les filières arabophones et BIOF, sauf la modulation | [SEC] |
| **DEV** | Devoirs surveillés de lycées, publiés sur AlloSchool (§1.5) | ce qui est évalué aux devoirs 1, 2 et 3 du semestre 1 | [DEV] [SEC] |
| **CAL** | Calendrier 2026-2027 (arrêté 047.26 du 3 juillet 2026), lu sur des sites secondaires | les dates (§1.4) | [SEC] |

**Plus récent que ces documents ?** Je n'ai trouvé aucune note ministérielle 2025-2026 ou 2026-2027 qui redistribue les programmes de 2ème Bac. Le document ADAPT (janvier 2024) cite encore comme référence « les documents d'orientations pédagogiques et les programmes (2007) avec les modifications apportées » (ADAPT p. 5). **Sites refusés** : le PDF de l'arrêté 047.26 sur moutamadris.ma (Cloudflare, « Attention Required ») ; je suis passé par d'autres sites (§1.4).

### 1.1 Mathématiques

**L'officiel.** P-M ne donne pas de semestre. ADAPT donne pour 2023-2024 un ordre officiel en deux « périodes » sur 18 semaines (« Le projet propose une organisation du programme et du contrôle continu étalée sur 18 semaines », p. 84). **Ces périodes ne sont pas des semestres** : l'année était raccourcie.

- SExp (p. 85), « Première » : « Continuité, Dérivation et Etude de fonctions · Suites numériques · Les primitives · Les fonctions logarithmiques » ; « Seconde » : « Les fonctions exponentielles · Les nombres complexes · Calcul intégral · Géométrie analytique · Calcul de probabilités ». Les équations différentielles ont été retirées cette année-là (p. 86).
- SM (p. 87), « Première » : « Limites et continuité · Suites numériques · Dérivabilité, théorème des accroissements finis et étude de fonctions · Les primitives · Les fonctions logarithmiques » ; « Seconde » : « Les fonctions exponentielles · Les nombres complexes · Calcul intégral · L'arithmétique · Structures algébriques · Calcul de probabilités ». Les équations différentielles et les espaces vectoriels ont été retirés (p. 88).

**Le secondaire.** ALLO, cours de maths arabophones et BIOF :
- **SExp** (filières PC et SVT : même ordre dans les deux cours arabophones et dans le cours BIOF PC). Avant les devoirs du semestre 1 : limites et continuité → dérivation → étude de fonctions → primitives → suites → logarithme → complexes (1re partie). Le cours BIOF place les suites avant les primitives. Après : exponentielle → complexes (2e partie) → équations différentielles → calcul intégral → géométrie dans l'espace → dénombrement et probabilités.
- **SM** (cours arabophone SM-A et cours BIOF SM-A). Avant les devoirs du semestre 1 : limites et continuité → dérivation et étude → accroissements finis → suites → logarithme → exponentielle → équations différentielles → complexes. Le BIOF écrit « Nombres complexes (Partie 1) ». Après : primitives et intégrale → (BIOF : complexes partie 2) → arithmétique → lois de composition, groupes, anneaux, corps → espaces vectoriels → probabilités. Le cours arabophone y ajoute « المخروطيات » (coniques), **absentes du cadre SM 2025** (`maths-sm.yaml`).

**Les devoirs** [DEV] :
- **SExp.** Devoir 2 du S1 (lycée Al Jahid, 2012/13) : suites + étude d'une fonction, sans logarithme. Devoir 3 du S1 (« الثانية علوم تجريبية ») : suites + h(x) = x² − 1 + 2 ln x ; l'en-tête date l'épreuve du « 2015/12/31 » pour l'année « 2014/2015 », date `incertain: true`. Un autre devoir 3 : suites, complexes, ln.
- **SM.** Devoir 2 : arctan, dérivabilité, suites adjacentes. Devoir 3 (lycée Mohammed V d'Essaouira, « أنجز يوم 8 يناير 2016 ») : **complexes seulement**. Un autre devoir 3 : arctan, suites, complexes.

**Désaccords.**
- (i) **SM, exponentielle et équations différentielles** : au S1 selon ALLO ; dans la « seconde » période ou retirées selon ADAPT, mais pour une année exceptionnelle.
- (ii) **SM, primitives** : « Première » période selon ADAPT ; S2 avec l'intégrale selon ALLO.
- (iii) **SM, complexes** : un seul chapitre au S1 (ALLO arabophone) ; partie 1 au S1 et partie 2 au S2 (ALLO BIOF) ; « Seconde » période (ADAPT).
- (iv) **SExp, suites et primitives** : leur ordre varie. Sans effet sur le semestre.

### 1.2 Physique-chimie (filières PC, SM, SVT)

**L'officiel.** P-PC (2006) donne l'ordre des parties : physique « الموجات ؛ التحولات النووية ؛ الكهرباء ؛ الميكانيك » (p. 5) ; chimie « التحولات السريعة والتحولات البطيئة … التحولات غير الكلية … منحى تطور مجموعة كيميائية … كيفية التحكم في تطور المجموعات الكيميائية » (p. 50). Il donne aussi les heures, SM et PC ensemble (p. 3) : ondes 19 h, nucléaire 14 h, électricité 38 h, mécanique 47 h, chimie 60 h, devoirs 24 h, **total 204 h**. **Il ne donne pas de semestre.** Les cadres 2025 annexent le même programme, dans le même ordre (`pc-pc.yaml`, clé `programme`, pp. 20-25). ADAPT (pp. 134-153) ne donne que les heures retirées, pas de semestre.

**Le secondaire.** ALLO :
- **Cours arabophone PC/SM** (<https://www.alloschool.com/course/alfiziaa-oalkimiaa-althania-bak-alom-fiziaiia>). Avant les devoirs du S1 : ondes progressives → ondes périodiques → propagation de la lumière (+ diffraction par un réseau) → décroissance radioactive → noyaux, masse et énergie → RC → RL → RLC libre → RLC forcé (« علوم رياضية ») → lentes et rapides → suivi temporel → deux sens → équilibre → acide-base → « المعايرة الحمضية القاعدية ». Après : **ondes EM et modulation** → Newton → chute → mouvements plans → satellites → rotation → oscillateurs → énergie → atome → évolution spontanée → piles → électrolyse → estérification → contrôle.
- **Cours BIOF PC** : même ordre, sauf que **« Ondes électromagnétiques » et « Modulation d'amplitude » sont avant les devoirs du S1**.
- **Cours arabophone et BIOF de la filière SVT** : même ordre, sans RLC forcé ni modulation ; les devoirs du S1 viennent après acide-base.

**Les devoirs, filières PC et SM** [DEV] :
- **Devoir 1 du S1** (25/11/2016, Chtouka Aït Baha ; autres modèles) : cinétique (Mg + HCl, CaCO₃ + HCl) et ondes mécaniques.
- **Devoir 2** : « الفيزياء النووية و التحولات الغير الكلية » (lycée Jaafar El Fassi El Fihri, 2011/2012) ; équilibre, K et taux d'avancement final (lycée Oued Eddahab, 2014-2015) ; charge et décharge d'un condensateur (lycée Oued Eddahab, année illisible, `incertain: true`).
- **Devoir 3** : RL et RLC libre, acide éthanoïque et titrage pH-métrique (Oulad Saïd, Béni Mellal, 2017/2018) ; RL, RLC, acide benzoïque, K_A et diagramme de prédominance (2014-2015) ; oscillations LC et dosage de l'acide lactique (2015-2016) ; RL, en SM, daté du « 2012/01/25 ».

**Désaccord** : la modulation est au S1 dans le cours BIOF, au S2 dans le cours arabophone, et aucun devoir lu ne tranche. **Concordance** : tous les devoirs 3 lus ont de l'acide-base ou du dosage et du RL ou du RLC. C'est aussi l'« ordre d'enseignement usuel [SEC] (AlloSchool) » déjà noté dans [`01-programme-bac-maroc.md`](01-programme-bac-maroc.md) §3.3.

### 1.3 SVT (filières SVT et SM-A ; la filière PC pour comparer)

**L'officiel, programme normal (P-SVT, P-SVT-SM, 2007).**

- **Filière SVT**, « 6 س » par semaine.
  - **الدورة الأولى** (S1) :
    - unité 1 « استهلاك المادة العضوية وتدفق الطاقة » (34 h) : réactions de libération 12 h, « دور العضلة الهيكلية المخططة في تحويل الطاقة » 11 h, synthèse des protéines 4 h, bilan 2 h (p. 33) ;
    - unité 2 « طبيعة الخبر الوراثي وآلية تعبيره - الهندسة الوراثية » (34 h) : concept 14 h, expression 4 h, génie génétique 11 h (p. 34) ;
    - unité 3 « نقل الخبر الوراثي عبر التوالد الجنسي - علم الوراثة البشرية » (34 h) : méiose 10 h (dont « + دورات النمو »), lois statistiques 10 h, génétique humaine 9 h (p. 35).
  - **الدورة الثانية** (S2) :
    - unité 4 « التغير و علم وراثة الساكنة » : biométrie 12 h, populations 17 h (p. 36) ;
    - unité 5 « علم المناعة » (p. 37) ;
    - unité 6, géologie des chaînes de montagnes (p. 38).
- **Filière SM (أ)**, « 2 س » par semaine.
  - **الدورة الأولى** : unité 1, « نقل الخبر الوراثي عبر التوالد الجنسي - علم الوراثة البشرية », 34 h : méiose 10 h, lois statistiques 10 h, génétique humaine 9 h (p. 45). Prérequis cité : « الأولى بكالوريا: طبيعة الخبر الوراثي وآلية تعبيره – الهندسة الوراثية ».
  - **الدورة الثانية** : unité 2, « التغير وعلم وراثة الساكنة », biométrie 12 h et populations 17 h (p. 46).

**L'officiel, année adaptée 2023-2024 (ADAPT).**
- Filière SVT : « 1e Semestre » = unités 1, 2, 3 ; « 2e Semestre » = unité 5, immunologie (pp. 195-196). Les unités 4 et 6 ont été retirées cette année-là.
- Filière PC : S1 = unité 1 + unité 2 « Nature de l'information génétique … – Transmission … », S2 = unité 3 « Utilisation des matières organiques et inorganiques » (pp. 197-198).
- SM-A : S1 = unité 1, 27 h ; S2 = biométrie (pp. 194, 201).

**Concordance** : les deux documents officiels ont le même S1, en filière SVT comme en SM-A. Les cours ALLO (arabophone et BIOF) suivent cet ordre, et un devoir 3 du S1 de filière SVT daté du « 14/01/2016 » porte sur la méiose, les gènes liés et l'hérédité liée à X [DEV].

**Écarts entre le programme et le cadre 2025.**
- La biométrie est au programme de la filière SVT (2007, unité 4), mais **pas dans le cadre de la filière SVT** : elle n'est que dans `svt-sma.yaml`, domaine 2.1.
- Les « cycles de développement » sont au programme SVT de 2007 (« + دورات النمو », p. 35), mais le cadre 2025 ne les a que pour la SM-A (`svt-sma.yaml`, notes de lecture).
- La synthèse des protéines de l'unité 1 (2007) n'est pas dans le cadre 2025.
- **Le cadre fait foi pour l'examen ; le programme, pour le calendrier.**

### 1.4 Le calendrier 2026-2027 [SEC]

- **Rentrée** : lundi 7 septembre 2026 ([9rayti](https://www.9rayti.com/article/organisation-de-l-annee-scolaire-en-cours)).
- **Vacances** : intermédiaires 1 du 18 au 25 octobre 2026, intermédiaires 2 du **6 au 13 décembre 2026**, mi-année du **24 au 31 janvier 2027** ([tasribat](https://www.tasribat.ma/2026/08/blog-post_546.html), [ostadipro](https://ostadipro.ma/news_details.php?id=9)).
- **Derniers devoirs du semestre 1** : du 4 au 9 janvier 2027. [educ24](https://www.educ24.ma/2026/09/Arrete-Ministeriel.html?hl=ar) l'écrit pour la 2ème Bac ; ostadipro donne la même date pour le primaire et le collège seulement. **Désaccord de portée, non tranché.**
- **Fin des cours de 2ème Bac** : 29 mai 2027 (9rayti).
- Ces dates sont de l'arrêté **047.26 du 3 juillet 2026**, que je n'ai pas pu lire (Cloudflare).

### 1.5 Liens des devoirs cités (AlloSchool)

- **PC/SM, devoirs 3 du S1** : [86752](https://www.alloschool.com/element/86752) (Béni Mellal 2017/18) · [86749](https://www.alloschool.com/element/86749) (2014-15) · [86743](https://www.alloschool.com/element/86743) (2015-16) · [86758](https://www.alloschool.com/element/86758) (devoir à la maison, 2014-15) · [86638](https://www.alloschool.com/element/86638) (SM, 25/01/2012) · [86641](https://www.alloschool.com/element/86641) (devoir n° 4, 2010-11 : ondes, RC/RLC, dosage de l'ammoniac).
- **PC, devoirs 2 du S1** : [86677](https://www.alloschool.com/element/86677) · [86683](https://www.alloschool.com/element/86683) · [86689](https://www.alloschool.com/element/86689).
- **PC, devoirs 1 du S1** : [39055](https://www.alloschool.com/element/39055) · [39059](https://www.alloschool.com/element/39059) · [39061](https://www.alloschool.com/element/39061) (25/11/2016).
- **Maths SM** : [86372](https://www.alloschool.com/element/86372) (devoir 2) · [86410](https://www.alloschool.com/element/86410) (devoir 3, 8 janvier 2016) · [86420](https://www.alloschool.com/element/86420) (devoir 3).
- **Maths SExp** : [88514](https://www.alloschool.com/element/88514) (devoir 2) · [88569](https://www.alloschool.com/element/88569) (devoir 3) · [98278](https://www.alloschool.com/element/98278) (devoir 3). AlloSchool range ces sujets sous « علوم وتقنيات » alors que leur en-tête dit « علوم تجريبية ».
- **SVT** : [88806](https://www.alloschool.com/element/88806) (devoir 3, 14/01/2016) · [88801](https://www.alloschool.com/element/88801).
- **Cours** : [maths SExp, filière PC](https://www.alloschool.com/course/alriadhiat-althania-bak-alom-fiziaiia) · [maths SExp, filière SVT](https://www.alloschool.com/course/alriadhiat-althania-bak-alom-alhiaa-oalardh) · [maths SM-A](https://www.alloschool.com/course/alriadhiat-althania-bak-alom-riadhia-awa) · [maths BIOF PC](https://www.alloschool.com/course/mathematiques-2eme-bac-sciences-physiques-biof) · [maths BIOF SM-A](https://www.alloschool.com/course/mathematiques-2eme-bac-sciences-mathematiques-a-biof) · [PC, filière SVT](https://www.alloschool.com/course/alfiziaa-oalkimiaa-althania-bak-alom-alhiaa-oalardh) · [PC BIOF PC](https://www.alloschool.com/course/physique-et-chimie-2eme-bac-sciences-physiques-biof) · [PC BIOF SVT](https://www.alloschool.com/course/physique-et-chimie-2eme-bac-sciences-de-la-vie-et-de-la-terre-biof) · [SVT, filière SVT](https://www.alloschool.com/course/alom-alhiaa-oalardh-althania-bak-alom-alhiaa-oalardh) · [SVT BIOF SVT](https://www.alloschool.com/course/sciences-de-la-vie-et-de-la-terre-svt-2eme-bac-sciences-de-la-vie-et-de-la-terre-biof) · [SVT SM-A](https://www.alloschool.com/course/alom-alhiaa-oalardh-althania-bak-alom-riadhia-awa) · [SVT BIOF SM-A](https://www.alloschool.com/course/sciences-de-la-vie-et-de-la-terre-svt-2eme-bac-sciences-mathematiques-a-biof).

---

## 2. Un tableau par matière

**Comment lire les colonnes.**
- **Sem.** : le semestre, avec sa source.
- **Mois** : un mois approximatif [DÉDUIT], tiré du numéro du devoir où le chapitre est évalué : devoir 1 ≈ fin novembre, devoir 2 ≈ décembre, devoir 3 ≈ début janvier, d'après les dates lues au §1.1-1.3. Quand aucun devoir ne le montre, le mois est calculé à partir des heures officielles.
- **Leçon v3** : la route `/pilote/…`, si la leçon existe.
- **Fiche** : la fiche de [`docs/bible/`](../bible/README.md).

### 2.1 Maths, SM (A et B)

| # | Chapitre (ordre ALLO) | Sem. | Mois | `content/` | Leçon v3 | Fiche |
|---|---|---|---|---|---|---|
| 1 | Limites et continuité (réciproque, arctan) | S1 [SEC] | sept.-oct. [DÉDUIT] | `maths/limites-continuite` | — | A2, A3 |
| 2 | Dérivation et étude de fonctions | S1 [SEC] | oct.-nov. (devoir 2) | `maths/derivabilite-etude-fonctions` | — | A4 |
| 3 | Accroissements finis | S1 [SEC] | nov. [DÉDUIT] | `maths/derivabilite-etude-fonctions` | — | A5 |
| 4 | Suites numériques | S1 [SEC] [DEV] | nov.-déc. (devoirs 2 et 3) | `maths/suites-numeriques` | `/pilote/suites` | A1 |
| 5 | Logarithme | S1 [SEC] ; « Première » période (ADAPT) | déc.-janv. [DÉDUIT], non vu aux devoirs | `maths/fonction-logarithme` | `/pilote/logarithme` | A6 |
| 6 | Exponentielle | **contesté** : S1 (ALLO) ou « Seconde » période (ADAPT) | janv. ? | `maths/fonction-exponentielle` | `/pilote/exponentielle` | A7 |
| 7 | Équations différentielles | **contesté** : S1 (ALLO) ou retirées (ADAPT 2023-24) | janv. ? | `maths/equations-differentielles` | — | A8 |
| 8 | Nombres complexes (partie 1) | S1 [SEC] [DEV] | déc.-janv. (devoir 3, 8 janv. 2016) | `maths/nombres-complexes-1` | `/pilote/complexes` | B1 |
| 9 | Primitives et calcul intégral | S2 (ALLO) ; les primitives dans la « Première » période selon ADAPT | févr.- | `maths/calcul-integral` | — | A9, A10 |
| 10 | Nombres complexes (partie 2) | S2 (ALLO BIOF) ; S1 (ALLO arabophone) | févr. ? | `maths/nombres-complexes-2` | — | B2 |
| 11 | Arithmétique | S2 | — | `maths/arithmetique` | — | B7 |
| 12 | Lois de composition, groupes, anneaux, corps | S2 | — | `maths/structures-algebriques` | — | B8 |
| 13 | Espaces vectoriels | S2 | — | `maths/structures-algebriques` | — | B9 |
| 14 | Probabilités | S2 | — | `maths/probabilites-conditionnelles`, `maths/denombrement` | — | B3, B4 |

### 2.2 Maths, sciences expérimentales (filières PC et SVT)

| # | Chapitre (ordre ALLO) | Sem. | Mois | `content/` | Leçon v3 | Fiche |
|---|---|---|---|---|---|---|
| 1 | Limites et continuité | S1 [SEC] ; « Première » (ADAPT) | sept.-oct. [DÉDUIT] | `maths/limites-continuite` | — | A2 |
| 2 | Dérivation, réciproque, étude de fonctions | S1 [SEC] [OFF ADAPT] | oct.-nov. (devoir 2) | `maths/derivabilite-etude-fonctions` | — | A3, A4 |
| 3 | Primitives | S1 [SEC] [OFF ADAPT] | nov. [DÉDUIT] | `maths/calcul-integral` | — | A9 (les primitives) |
| 4 | Suites numériques | S1 [SEC] [OFF ADAPT] [DEV] | nov.-déc. (devoirs 2 et 3) | `maths/suites-numeriques` | `/pilote/suites` | A1 |
| 5 | Logarithme | S1 [SEC] [OFF ADAPT] [DEV] | déc.-janv. (devoir 3) | `maths/fonction-logarithme` | `/pilote/logarithme` | A6 |
| 6 | Nombres complexes (partie 1) | S1 [SEC] [DEV] ; « Seconde » (ADAPT) | déc.-janv. (devoir 3) | `maths/nombres-complexes-1` | `/pilote/complexes` | B1 |
| 7 | Exponentielle | S2 [SEC] [OFF ADAPT] | fin janv.-févr. [DÉDUIT] | `maths/fonction-exponentielle` | `/pilote/exponentielle` | A7 |
| 8 | Nombres complexes (partie 2) | S2 [SEC] | févr. | `maths/nombres-complexes-2` | — | B2 |
| 9 | Équations différentielles | S2 [SEC] | — | `maths/equations-differentielles` | — | A8 |
| 10 | Calcul intégral | S2 | — | `maths/calcul-integral` | — | A9 |
| 11 | Géométrie dans l'espace (produits scalaire et vectoriel, sphère) | S2 | — | `maths/geometrie-espace` | — | B5, B6 |
| 12 | Dénombrement et probabilités | S2 | — | `maths/denombrement`, `maths/probabilites-conditionnelles` | — | B3, B4 |

### 2.3 Physique (filières PC, SM, SVT)

L'ordre est celui du programme (P-PC p. 5, `pc-pc.yaml` annexe). Le semestre vient de ALLO et DEV : **aucune coupure officielle**. Les colonnes PC, SM et SVT disent si le chapitre est au cadre de la filière (`pc-pc.yaml`, `pc-sm.yaml`, `pc-svt.yaml`).

| # | Chapitre | PC | SM | SVT | Sem. | Mois | `content/` | Leçon v3 | Fiche |
|---|---|:-:|:-:|:-:|---|---|---|---|---|
| 1 | Ondes mécaniques progressives | ✓ | ✓ | ✓ | S1 | sept.-oct. (devoir 1) | `pc/ondes-mecaniques-progressives` | — | O1 |
| 2 | Ondes progressives périodiques | ✓ | ✓ | ✓ | S1 | oct. | `pc/ondes-mecaniques-periodiques` | — | O2 |
| 3 | Propagation d'une onde lumineuse | ✓ | ✓ | ✓ | S1 | oct.-nov. | `pc/propagation-onde-lumineuse` | — | O3 |
| 4 | Décroissance radioactive | ✓ | ✓ | ✓ | S1 | nov. (devoir 2) | `pc/decroissance-radioactive` | `/pilote/radioactivite` | N1 |
| 5 | Noyaux, masse et énergie | ✓ | ✓ | ✓ | S1 | nov.-déc. (devoir 2) | `pc/noyaux-masse-energie` | `/pilote/noyaux` | N2 |
| 6 | Dipôle RC | ✓ | ✓ | ✓ | S1 | déc. (devoir 2) | `pc/rc-charge` | `/pilote/dipole-rc` | E1 |
| 7 | Dipôle RL | ✓ | ✓ | ✓ | S1 | déc.-janv. (devoir 3) | `pc/dipole-rl` | `/pilote/dipole-rl` | E2 |
| 8 | RLC série, oscillations libres | ✓ | ✓ | ✓ | S1 | déc.-janv. (devoir 3) | `pc/rlc-serie` | — | E3 |
| 9 | RLC série, régime forcé | — | ✓ | — | S1 (ALLO) | janv. [DÉDUIT] | aucun | — | E4 |
| 10 | Ondes EM, modulation d'amplitude | ✓ | ✓ | — | **contesté** : S1 (BIOF) ou S2 (arabophone) | janv.-févr. | `pc/ondes-em-modulation` | — | E5 |
| 11 | Lois de Newton | ✓ | ✓ | ✓ | S2 | fin janv.-févr. [DÉDUIT] | `pc/lois-de-newton` | — | M1 |
| 12 | Chute verticale | ✓ | ✓ | ✓ (chute libre) | S2 | — | `pc/chute-mouvements-plans` | — | M2 |
| 13 | Mouvements plans (+ particule chargée ; champ électrique en SM) | ✓ | ✓ | ✓ (sans particule) | S2 | — | `pc/chute-mouvements-plans` | — | M3, M4 |
| 14 | Satellites et planètes | ✓ | ✓ | — | S2 | — | `pc/chute-mouvements-plans` | — | M5 |
| 15 | Rotation autour d'un axe fixe | ✓ | ✓ | — | S2 | — | `pc/rotation-axe-fixe` | — | M6 |
| 16 | Systèmes oscillants | ✓ | ✓ | ✓ (solide-ressort) | S2 | — | `pc/systemes-oscillants` | — | M7 |
| 17 | Aspects énergétiques | ✓ | ✓ | ✓ | S2 | — | `pc/aspects-energetiques` | — | M8 |
| 18 | Atome et mécanique de Newton | ✓ | ✓ | — | S2 | — | `pc/atome-mecanique-newton` | — | M9 |

Le cours ALLO de la filière SVT garde un chapitre « rotation » au S2, alors que le cadre `pc-svt.yaml` n'en a pas (voir [`01-programme-bac-maroc.md`](01-programme-bac-maroc.md) §3.5). **Le cadre fait foi.**

### 2.4 Chimie (filières PC, SM, SVT)

| # | Chapitre | PC | SM | SVT | Sem. | Mois | `content/` | Leçon v3 | Fiche |
|---|---|:-:|:-:|:-:|---|---|---|---|---|
| 1 | Transformations lentes et rapides | ✓ | ✓ | ✓ | S1 | oct.-nov. (devoir 1) | `pc/transformations-lentes-rapides` | — | C1 |
| 2 | Suivi temporel, vitesse de réaction | ✓ | ✓ | ✓ | S1 | nov. (devoir 1, 25/11/2016) | `pc/suivi-temporel-vitesse` | — | C2 |
| 3 | Transformations dans les deux sens | ✓ | ✓ | ✓ | S1 | nov.-déc. (devoir 2) | `pc/transformations-deux-sens` | `/pilote/transformations-non-totales` | C3 |
| 4 | État d'équilibre (Q_r, K) | ✓ | ✓ | ✓ | S1 | déc. (devoir 2) | `pc/etat-equilibre` | acides-bases, **en relecture** ([spec](specs/acides-bases.md)) | C4 |
| 5 | Réactions acido-basiques (K_e, K_A, prédominance) | ✓ | ✓ | ✓ | S1 | déc.-janv. (devoir 3) | `pc/reactions-acido-basiques` | acides-bases, **en relecture** | C5 |
| 6 | Dosage acido-basique | ✓ | ✓ | ✓ | S1 | déc.-janv. (devoir 3) | `pc/reactions-acido-basiques` | dosage, **en relecture** ([spec](specs/dosage-acido-basique.md)) | C6 |
| 7 | Évolution spontanée | ✓ | ✓ | ✓ | S2 | fin janv.-févr. [DÉDUIT] | `pc/evolution-spontanee` | — | C7 |
| 8 | Piles | ✓ | ✓ | ✓ | S2 | — | `pc/piles` | — | C8 |
| 9 | Électrolyse | ✓ | ✓ | — | S2 | — | `pc/electrolyse` | — | C9 |
| 10 | Estérification et hydrolyse | ✓ | ✓ | ✓ | S2 | — | `pc/esterification-hydrolyse` | — | C10 |
| 11 | Contrôle de l'évolution (anhydride, catalyse, savon) | ✓ | ✓ | ✓ | S2 | — | `pc/controle-catalyse` | — | C11 |

### 2.5 SVT, filière SVT

Le semestre est **[OFF]** (P-SVT pp. 33-38, et ADAPT pp. 195-196 pour le S1). Le mois est [DÉDUIT] des heures officielles (34 h par unité, 6 h par semaine, soit environ six semaines par unité). Seul le devoir 3 (14/01/2016) le confirme, pour l'unité 3.

| # | Chapitre officiel | Sem. | Mois | `content/` | Leçon v3 | Fiche |
|---|---|---|---|---|---|---|
| 1 | Réactions de libération de l'énergie (respiration, fermentation) | S1, unité 1 | sept.-oct. | `svt/liberation-energie-matiere-organique` | — | E1 |
| 2 | Rôle du muscle strié squelettique | S1, unité 1 | oct. | aucun | — | E2 |
| 3 | Concept de l'information génétique (mitose, ADN, réplication) | S1, unité 2 | oct.-nov. | aucun | — | G1 |
| 4 | Expression de l'information génétique | S1, unité 2 | nov. | aucun | `/pilote/expression-genetique` | G2 |
| 5 | Génie génétique | S1, unité 2 | nov.-déc. | aucun | — | G3 |
| 6 | Méiose, fécondation, brassages | S1, unité 3 | déc. | aucun | `/pilote/meiose` | T1 |
| 7 | Lois statistiques (mono- et dihybridisme, gènes liés, carte) | S1, unité 3 | déc.-janv. | `svt/transmission-caracteres` | `/pilote/transmission`, puis `/pilote/heredite-sexe` (hérédité liée au sexe, codominance) | T2, T3 |
| 8 | Génétique humaine (arbres, caryotypes, anomalies, diagnostic prénatal) | S1, unité 3 | janv. (devoir 3, 14/01/2016) | `svt/genetique-humaine` | — | T4, T5 |
| 9 | Biométrie (au programme de 2007, **pas au cadre SVT 2025**) | S2, unité 4 | — | aucun | — | P3 |
| 10 | Génétique des populations, espèce | S2, unité 4 | févr. ? | `svt/genetique-populations` | — | P1, P2 |
| 11 | Immunologie (soi, défense, dysfonctionnements, aides) | S2, unité 5 | — | `svt/soi-non-soi`, `svt/moyens-de-defense`, `svt/dysfonctionnements-immunitaires` | — | I1 à I5 |
| 12 | Géologie (chaînes, déformations, métamorphisme, granitisation) | S2, unité 6 | — | `svt/chaines-de-montagnes`, `svt/granitisation-deformation` | — | Geo1 à Geo4 |

`svt/theorie-tectonique-plaques` et `svt/role-enzymes` ne correspondent à aucun chapitre du programme de 2ème Bac (déjà relevé dans `svt-svt.yaml`, notes de lecture).

### 2.6 SVT, filière SM (A)

Le semestre est **[OFF]** (P-SVT-SM pp. 45-46 ; ADAPT p. 201). Le mois est [DÉDUIT] : 2 h par semaine, et l'unité 1 occupe tout le S1.

| # | Chapitre officiel | Sem. | Mois | `content/` | Leçon v3 | Fiche |
|---|---|---|---|---|---|---|
| 1 | Méiose, fécondation, brassages (+ cycles de développement, SM-A seulement au cadre) | S1, unité 1 | sept.-oct. | aucun | `/pilote/meiose` | T1 |
| 2 | Lois statistiques | S1, unité 1 | nov.-déc. | `svt/transmission-caracteres` | `/pilote/transmission` (partielle) | T2, T3 |
| 3 | Génétique humaine | S1, unité 1 | déc.-janv. | `svt/genetique-humaine` | — | T4, T5 |
| 4 | Biométrie | S2, unité 2 | févr. ? | aucun | — | P3 |
| 5 | Génétique des populations | S2, unité 2 | — | `svt/genetique-populations` | — | P1, P2 |

---

## 3. La SVT de la filière SM, comparée à celle de la filière SVT

**Ce que dit le propriétaire** : réutiliser presque les mêmes leçons. **Vrai pour tout le premier semestre de la SM ; à moitié vrai pour le second.**

| Chapitre | Filière SVT | SM-A | Même leçon ? |
|---|---|---|---|
| Énergie, muscle (`svt-svt` 1) | S1 | **absent** (`svt-sma.yaml`, en-tête : « ni énergie ») | sans objet pour la SM |
| Information génétique, expression, génie génétique (`svt-svt` 2) | S1 | **absent du programme de 2ème Bac** ; « الأولى بكالوريا: طبيعة الخبر الوراثي وآلية تعبيره – الهندسة الوراثية » est donné comme prérequis (P-SVT-SM p. 45) | `/pilote/expression-genetique` peut servir de rappel, pas de chapitre |
| Méiose, brassages (`svt-svt` 3.1 / `svt-sma` 1.1) | S1, 10 h | S1, 10 h, même texte du programme | **oui**. Seul écart : le cadre SM-A ajoute les cycles de développement (`svt-sma` 1.1.3, 1.1.5) |
| Lois statistiques (`svt-svt` 3.2 / `svt-sma` 1.2) | S1, 10 h | S1, 10 h, mêmes capacités (`svt-sma` 1.2.1 à 1.2.4) | **oui** (la spec transmission le dit déjà, §« Ce qui est propre à chaque filière ») |
| Génétique humaine (`svt-svt` 3.3 / `svt-sma` 1.3) | S1, 9 h | S1, 9 h, mêmes contenus | **oui**, une seule leçon à écrire pour les deux |
| Biométrie (`svt-sma` 2.1) | au programme 2007, **pas au cadre** | S2, 12 h, au cadre (50 % avec les populations) | leçon **propre à la SM** |
| Génétique des populations (`svt-svt` 4 / `svt-sma` 2.2) | S2, 17 h | S2, 17 h, capacités proches (`svt-sma` 2.2.1 à 2.2.6) | **oui** |
| Immunologie, géologie (`svt-svt` 5, 6) | S2 | **absents** | sans objet pour la SM |

Ce qui change, c'est **le poids** : génétique 45 à 50 % de l'épreuve en filière SVT (coefficient 7), contre 100 % de l'épreuve en SM-A (coefficient 3, 2 h). La **forme** change aussi : en SM-A, la Partie II vaut 10 points sur le domaine absent de la Partie I (`svt-sma.yaml`, `specification`).

**Filière PC, pour comparer** (`svt-pc.yaml`, ADAPT pp. 197-198). Le S1 est l'unité 1 (énergie, comme en filière SVT) plus une unité 2 qui fond l'information génétique, l'expression, la méiose et les lois statistiques. Il n'y a ni génie génétique ni génétique humaine. Le S2 (année adaptée) est « Utilisation des matières organiques et inorganiques ». Pour une année normale en filière PC, je n'ai pas lu le programme de 2007 : non sourcé.

---

## 4. La liste de travail

Poids : celui du sous-domaine ou du domaine du cadre 2025 (`docs/referentiel/`), et le rappel de [`01-programme-bac-maroc.md`](01-programme-bac-maroc.md) quand il précise.

### (a) Premier semestre, déjà au nouveau format : 14 leçons

| Leçon | Matière, filières | Remarque |
|---|---|---|
| `/pilote/suites` | maths, toutes | S1 partout |
| `/pilote/logarithme` | maths, toutes | S1 partout |
| `/pilote/complexes` (1re partie) | maths, toutes | S1 (SExp [SEC] ; SM [SEC] [DEV]) |
| `/pilote/exponentielle` | maths, SM | S1 en SM seulement, et **contesté** ; S2 en SExp |
| `/pilote/radioactivite`, `/pilote/noyaux` | physique, toutes | S1 |
| `/pilote/dipole-rc`, `/pilote/dipole-rl` | physique, toutes | S1 |
| `/pilote/transformations-non-totales` | chimie, toutes | S1 |
| acides-bases (C4 + C5), dosage (C6) | chimie, toutes | S1, **en relecture** : pas en ligne tant que la file n'est pas fermée ([FILE-ANTIGRAVITY](../revue-externe/FILE-ANTIGRAVITY.md), lot 1) |
| `/pilote/expression-genetique` | SVT, filière SVT (rappel en SM) | S1 |
| `/pilote/meiose`, `/pilote/transmission` | SVT, filières SVT et SM-A | S1. `transmission` laisse l'hérédité liée au sexe et la codominance à une leçon suivante (sa spec, §1.3) |

### (b) Mi-décembre → fin janvier, sans leçon : la priorité, par date d'arrivée en classe

**b1 — fin du premier semestre** (évalué au devoir 3, ou placé juste avant les devoirs du S1)

| # | Arrivée | Chapitre | Matière | Filières | Fiche | Poids | Source du placement |
|---|---|---|---|---|---|---|---|
| 1 | déc.-janv. | RLC série, oscillations libres (`pc/rlc-serie`) | physique | PC, SM, SVT | `02-physique.md` E3 | électricité 21 % (PC, SM), 19 % (SVT) ; RLC/LC dans 5 sujets PC sur 10 (`01-programme` §3.3) | [SEC] ALLO + [DEV] quatre devoirs 3 |
| 2 | déc.-janv. | Génétique humaine : arbres, caryotypes, anomalies (`svt/genetique-humaine`) | SVT | SVT, SM-A | `04-svt.md` T4, T5 | SVT : domaine 3, 18 % de recouvrement (génétique 45-50 % de l'épreuve) ; SM-A : domaine 1, 50 % | [OFF] P-SVT p. 35, P-SVT-SM p. 45 ; [DEV] 14/01/2016 |
| 3 | déc.-janv. | Complément des lois statistiques : hérédité liée au sexe, codominance (`svt/transmission-caracteres`) | SVT | SVT, SM-A | `04-svt.md` T2 | mêmes domaines (capacités `svt-svt` 3.2.1, `svt-sma` 1.2.1) | [OFF] ; [DEV] 14/01/2016 (« صبغي X ») |
| 4 | janv. ? | Équations différentielles (`maths/equations-differentielles`) | maths | SM (en SExp : S2) | `01-maths.md` A8 | analyse 50 % (SM, `maths-sm` 1.3.18 à 1.3.20) | [SEC] ALLO ; **contesté** par ADAPT |
| 5 | janv. | RLC série, régime forcé (aucun dossier) | physique | SM | `02-physique.md` E4 | électricité 21 % (`pc-sm`) | [SEC] ALLO, cours PC/SM |
| 6 | janv.-févr. | Ondes EM, modulation (`pc/ondes-em-modulation`) | physique | PC, SM | `02-physique.md` E5 | électricité 21 % ; modulation dans 6 sujets PC sur 10 (`01-programme` §3.3) | **contesté** : S1 (BIOF) ou S2 (arabophone) |

**b2 — premiers chapitres du second semestre.** [DÉDUIT] du calendrier : il reste environ deux semaines de cours entre les derniers devoirs (4-9 janvier) et les vacances de mi-année (24-31 janvier). Cela tombe dans les « deux à trois semaines d'avance » de l'ADR. **Non sourcé** : je ne sais pas si les classes entament le S2 avant les vacances.

| # | Chapitre | Matière | Filières | Fiche | Poids | Source de l'ordre |
|---|---|---|---|---|---|---|
| 7 | Lois de Newton (`pc/lois-de-newton`) | physique | PC, SM, SVT | `02-physique.md` M1 | mécanique 27 % (PC, SM), 26 % (SVT) | [SEC] ALLO (sauf en PC/SM arabophone, où la modulation passe avant) |
| 8 | Évolution spontanée (`pc/evolution-spontanee`) | chimie | PC, SM, SVT | `03-chimie.md` C7 | sens d'évolution 10 % (PC, SM), 7 % (SVT) | [SEC] ALLO |
| 9 | Nombres complexes, 2e partie (`maths/nombres-complexes-2`) | maths | PC, SVT (et SM selon le cours BIOF) | `01-maths.md` B2 | complexes + probabilités 30 % (SExp) ; complexes + structures 35 % (SM) | [SEC] ALLO |
| 10 | Primitives et calcul intégral (`maths/calcul-integral`) | maths | SM | `01-maths.md` A9, A10 | analyse 50 % | [SEC] ALLO ; ADAPT met les primitives plus tôt |
| 11 | Génétique des populations (`svt/genetique-populations`) | SVT | SVT, SM-A | `04-svt.md` P1, P2 | SVT 11 % ; SM-A, domaine 2 : 50 % | [OFF] P-SVT p. 36 (début de l'unité 4) ; il reste à savoir si les professeurs commencent par là |
| 12 | Biométrie (aucun dossier) | SVT | SM-A | `04-svt.md` P3 | SM-A, domaine 2 : 50 % | [OFF] P-SVT-SM p. 46 (en tête de l'unité 2) |

L'exponentielle de SExp (S2) arrive au même moment, mais elle a déjà sa leçon.

### (c) Premier semestre déjà passé en classe, sans leçon : pour réviser

| # | Chapitre | Matière | Filières | Fiche | Poids |
|---|---|---|---|---|---|
| 1 | Ondes mécaniques progressives (`pc/ondes-mecaniques-progressives`) | physique | toutes | `02-physique.md` O1 | ondes 11 % (PC, SM), 14 % (SVT) |
| 2 | Ondes progressives périodiques (`pc/ondes-mecaniques-periodiques`) | physique | toutes | O2 | idem |
| 3 | Propagation d'une onde lumineuse (`pc/propagation-onde-lumineuse`) | physique | toutes | O3 | idem |
| 4 | Transformations lentes et rapides (`pc/transformations-lentes-rapides`) | chimie | toutes | `03-chimie.md` C1 | lentes et rapides 6 % (PC, SM), 7 % (SVT) |
| 5 | Suivi temporel, vitesse (`pc/suivi-temporel-vitesse`) | chimie | toutes | C2 | idem ; cinétique dans 3 sujets PC sur 10 (`01-programme` §3.3) |
| 6 | Limites, continuité, TVI (`maths/limites-continuite`) | maths | toutes | `01-maths.md` A2 | analyse 55 % (SExp), 50 % (SM) |
| 7 | Réciproque, dérivation, étude de fonctions (`maths/derivabilite-etude-fonctions`) | maths | toutes | A3, A4 | idem : c'est le cœur du problème d'analyse (`01-programme` §3.1-3.2) |
| 8 | Accroissements finis, Rolle (`maths/derivabilite-etude-fonctions`) | maths | SM | A5 | analyse 50 % (`maths-sm` 1.3.17) |
| 9 | Primitives (`maths/calcul-integral`) | maths | PC, SVT | A9 | analyse 55 % (`maths-sexp` 1.2.14, 1.2.15) |
| 10 | Respiration et fermentation (`svt/liberation-energie-matiere-organique`) | SVT | SVT | `04-svt.md` E1 | domaine 1, 17 % de recouvrement ; 3 ou 5 pts à l'épreuve |
| 11 | Muscle strié squelettique (aucun dossier) | SVT | SVT | E2 | idem ; énergie-muscle dans 9 sujets sur 10 (`01-programme` §3.6) |
| 12 | Information génétique : mitose, ADN, réplication (aucun dossier) | SVT | SVT | G1 | domaine 2, 18 % ; génétique 45-50 % |
| 13 | Génie génétique (aucun dossier) | SVT | SVT | G3 | idem |

**Décompte** : (a) 14 leçons, dont 2 en relecture ; (b) 6 chapitres de fin de S1 + 6 de début de S2 (déduits) ; (c) 13 chapitres.

**Ce qui change par rapport à la file actuelle** ([FILE-ANTIGRAVITY](../revue-externe/FILE-ANTIGRAVITY.md), lot 2) :
- `pc/rlc-serie` est confirmé, et c'est **la priorité n° 1**.
- Limites, dérivation, ondes progressives et la cinétique (lignes 4 à 8) sont des chapitres **déjà passés** en classe, donc du tas (c).
- Il manque à la file : la génétique humaine (SVT et SM), le complément hérédité liée au sexe et codominance, les équations différentielles (SM), le RLC forcé (SM), la modulation. Puis Newton, l'évolution spontanée, les complexes 2e partie et les populations.
