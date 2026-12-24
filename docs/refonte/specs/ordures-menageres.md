# Les ordures ménagères : plan v3 (`dechets`, SVT, filière Sciences Physiques)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Leçon 1 sur 3 du domaine 3 (25 % de l'épreuve). Les textes d'écran
> sont des propositions à polir ; les réponses et la position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée ; [S] source secondaire ou lue par extraits ; [À VÉRIFIER] non sourcé. « Déduit » : vient de
> nous, aucun corrigé ne l'imprime. « Donnée du sujet » : le bac la donne, nous ne la garantissons pas ailleurs.
>
> **Source unique des sujets :** `docs/sujets/svt/matieres-organiques-pc.md` (lu une fois, second lecteur à passer avant de copier).

**27 étapes**, le rappel en 13ᵉ (48 %).

## 0. Le découpage du domaine 3 : trois leçons

| Leçon | Cadre | Ce qu'elle apprend à faire d'un document | Sujets entiers |
|---|---|---|---|
| 1. `dechets` (ici) | 3.1 | lire **un tableau ou des barres** : décrire, comparer, déduire | 2018 R |
| 2. [`eaux`](eaux-polluees.md) | 3.2 côté eau et vivant, 3.4 | comparer **des stations** entre elles et à une norme, puis expliquer en chaîne | 2016 N, 2017 N, 2018 N, 2019 N, 2021 N, 2022 R, 2023 R, 2024 R, 2025 N, 2026 R |
| 3. [`climat`](air-climat-nucleaire.md) | 3.2 côté air et énergie, 3.3 | **relier plusieurs figures** : calcul, hypothèse, vérification, opinion | 2017 R, 2020 R, 2022 N, 2024 N, 2026 N |

**Pourquoi trois.** Une seule leçon ferait près de 85 étapes. Deux (déchets et eaux d'un côté) en feraient 58 du premier côté. Chaque
leçon porte un geste de lecture, et les points sont dans ce geste : sur 71 questions d'exercice, 22 demandent d'expliquer, 16 de comparer,
11 de proposer des mesures.
**Pourquoi cet ordre.** La leçon 1 installe l'idée qui sert partout : avec ou sans dioxygène, des microbes ne font pas la même chose de la
matière organique. La leçon 2 la reprend dans une rivière, la leçon 3 dans une rizière et dans le pergélisol.
**Ce que la leçon 1 pèse.** Un seul exercice sur seize, mais des items dans huit premières parties (tri, compostage, biogaz, incinération, lixiviat).
Elle est la plus courte.

## 1. Ce que demande le cadre

`docs/referentiel/svt-pc.yaml`, cadre p. 12, sous-domaine 3.1 « Les ordures ménagères issues de l'utilisation des matières organiques. »

Connaissances : « Les ordures ménagères et leurs natures ; » · « Les moyens d'élimination des ordures ménagères et leur traitement : le tri, le recyclage, le compostage, la méthanisation et l'incinération ; » · « L'impact des ordures ménagères sur l'environnement, la santé et l'économie. »

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| 3.1.1 « Formuler un problème relatif aux ordures ménagères ; » | `probleme` | G7 |
| 3.1.2 « Déduire les caractéristiques des ordures ménagères ; » | `sac`, `caracteres` | G1, G2 |
| 3.1.3 « Déterminer les moyens d'élimination des ordures ménagères ; » | `deux-bacs`, `nommer`, `lequel`, `tri`, `casier` | G3, G4 |
| 3.1.4 « Exploiter des données relatives à la gestion des ordures ménagères ; » | `geste`, `decrire`, `bac-comparer` | G1, G2, G6 |
| 3.1.5 « Montrer/ mettre en évidence l'importance du recyclage et du traitement des ordures ménagères dans les domaines économique et écologique ; » | `recycler`, `bac-chaine` | G4, G6 |
| 3.1.6 « Montrer / mettre en évidence les impacts négatifs des ordures ménagères sur l'environnement et l'économie ; » | `risque`, `pluie`, `lixiviat` | G5 |
| 3.1.7 « Montrer / mettre en évidence les répercussions de la gestion des ordures ménagères sur l'environnement et l'économie ; » | `cendres`, `casier`, `seul-expliquer` | G5, G6 |
| 3.1.8 « Proposer des mesures visant à réduire les effets négatifs des déchets ménagers sur la santé et l'environnement. » | `mesures` | G7 |

**L'élève sait déjà** (leçon `respiration-fermentation`, même filière) : respiration avec O₂, fermentation sans O₂. On reprend ces mots.

**Limites, et leur raison.** Les étapes chimiques de la méthanisation : absentes du cadre et des sujets. L'eutrophisation et les normes de l'eau : leçon 2.
Le méthane comme gaz à effet de serre : une phrase ici, la raison en leçon 3. La loi 77-15 sur les sacs en plastique : une fiche, pas une étape (B4).

## 2. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** En remuant la boue d'un marais, Volta fait monter un gaz. Il brûle.
2. **Sans dioxygène.** Des microbes l'ont fabriqué, avec des plantes mortes.
3. **Le sac.** Au Maroc, il est surtout fait de matière organique, et il est très humide. On le lit dans deux documents du bac.
4. **Deux bacs.** La même matière, avec ou sans air : pas les mêmes produits. Deux noms : compostage, méthanisation.
5. **Choisir.** La technique dépend de ce qu'il y a dans le sac. Le reste se trie, se recycle, se brûle, s'enfouit.
6. **Rien ne disparaît.** L'incinération laisse des cendres. La décharge laisse un jus : le lixiviat.
7. **La copie.** Décrire avec deux valeurs, comparer, expliquer par une chaîne de flèches, proposer une mesure qui répond à la question.

## 3. Nom, titres, parties

| Élément | Texte |
|---|---|
| Nom de code, place | `dechets` ; dans `pilotes.ts`, après `heredite-sexe` ; `unite: "Utilisation des matières organiques et inorganiques"` (unité nouvelle dans le catalogue de la filière) ; `filieres: ["pc"]` |
| Titre à l'écran | « Le gaz du marais » |
| Titre au catalogue | « Les ordures ménagères » |
| `pourquoi` | « **Un gaz dans la boue.** Tu paries sur ce qu'il fait près d'une flamme. » · « **Un sac à ouvrir.** Tu lis deux documents du bac 2018. » · « **Deux bacs, la même matière.** Tu choisis ce qui en sort. » · « **La rigueur du bac.** Deux exercices réels, avec le barème des corrigés. » |

`BEATS` : 0 « Le gaz du marais » (1, 2) · 1 « Ce qu'il y a dans le sac » (3 à 8) · 2 « Avec ou sans air » (9 à 12) · 3 « Le reste du sac » (13 à 20) ·
4 « Au bac : à toi » (21 à 26) · 5 « Bilan » (27).

## 4. La figure-clé : deux bacs, la même matière

**Pas un type de scène nouveau.** Toutes les scènes sont des copies adaptées, dans les fichiers de la leçon.

| Scène | Copiée de | Sert à |
|---|---|---|
| `bacs` | `ballons` (`respiration-fermentation-scenes-a.js` : deux récipients côte à côte, l'air qui entre dans l'un) | `marais`, `boue`, `deux-bacs`, `produits`, `nommer`, `lequel` |
| `barres` | `poly`, mode bâtons (`biometrie-scenes-a.js`) | `caracteres`, `seul-*` |
| `table` | `table` (`respiration-fermentation-scenes-a.js`) | `sac`, `geste`, `decrire`, `risque` |
| `schema` | `schema` (`respiration-fermentation-scenes-b.js` : blocs à placer, liaisons) | `produits`, `pluie`, `lixiviat`, `casier`, `cendres`, `bac-chaine` |
| `courbe` | `courbe` (même fichier que `table`) | `bac-comparer` |
| `bac`, `end` | `respiration-fermentation-scenes-c.js` | textes du bac, bilan |

`bacs`, paramètres : `air` (0 ou 1, l'entrée d'air du bac de gauche), `t` (0 à 1, l'avancement), `gaz` (0 à 1, les gaz sont nommés), `reste` (0 à 1, le résidu est nommé),
`marais` (1 : un seul récipient, la boue sous l'eau). **Qualitatif** : aucune quantité, aucune durée ; la scène le dit dans son sous-titre.

**Règles de la figure.** Un seul rouge : le gaz en question. Avant une question, ni « O₂ », ni « méthane », ni le nom d'une technique si c'est la réponse ; l'`aria-label` non plus.
Mouvement réduit : l'état final. À 390 px, les deux bacs restent côte à côte, les noms passent dessous.

**Outils** (`dechets-outils.js`) : les tableaux de 2018 R et 2022 R, `produits(o2)` (la liste des produits selon la présence de O₂), `chaine(cle)` (les maillons, dans l'ordre). Toute réponse en sort.

## 5. Les 27 étapes

P = pari (`BET`, `vrai: true` sur l'option établie). Q = question (`VF`, second essai après l'indice). M = manipulation (`ctl` + `need`). ✓ la bonne ; C1 à C8 : la conception du leurre (§6).
La dernière phrase du texte est la phrase `fort`.

### Partie 0. Le gaz du marais

**1. `marais`, P** · tag « Lac Majeur, 1776 »
- Texte : « Alessandro Volta remue la boue d'un marais avec un bâton. » « Des bulles montent. Il les recueille dans un flacon. » « Il approche une flamme : que se passe-t-il ? »
- Avant : la boue sous l'eau, des roseaux, un flacon retourné.
- « La flamme s'éteint, comme dans du CO₂ » : « Tu as pensé au gaz de la respiration. Celui-ci n'éteint rien : il brûle. »
- « Le gaz s'enflamme » (`vrai`) : « C'est ce que Volta observe : ce gaz brûle. Il l'appelle un air inflammable. »
- « Rien : c'est de l'air pris dans la boue » : « Tu as pensé à de l'air enfoui. L'air ne prend pas feu ; ce gaz, lui, brûle. »
- Après : une flamme bleue au col du flacon. « On l'appelle aujourd'hui le [[methane|méthane]], CH₄. »

**2. `boue`, Q** · sujet « l'origine du méthane »
- Texte : « Au fond, il y a des feuilles mortes et des microbes. » « L'eau recouvre tout : l'air n'arrive presque plus. » « D'où vient le méthane ? »
- ✓ « De microbes, qui décomposent les feuilles sans dioxygène » : « Oui : c'est une fermentation. Tu en connais une autre, celle des levures. »
- ✗ « De microbes, qui respirent en décomposant les feuilles » (C1) : « Tu as gardé la respiration. Elle demande du dioxygène, et la boue n'en a presque plus. » Indice : « Reste-t-il du dioxygène sous la boue ? »
- ✗ « Des feuilles mortes, qui respirent encore sous l'eau » : « Une feuille morte ne respire plus. Ce sont les microbes qui travaillent. » Indice : « Qui est encore vivant dans cette boue ? »

### Partie 1. Ce qu'il y a dans le sac

**3. `sac`, P**
- Texte : « Voici un sac d'ordures ménagères, au Maroc. » « On le trie, puis on pèse chaque tas. » « Quel tas est le plus lourd ? »
- « Le plastique » : « On le voit partout, mais il est léger : 10 % des ordures dans ce document de 2013. »
- « Les restes de cuisine et les épluchures » (`vrai`) : « C'est la matière organique : 70 % des ordures dans ce document de 2013. »
- « Le papier et le carton » : « C'était 20 % en 1960. En 2013, c'est 7 %. »
- Après : le tableau du bac 2018 se remplit, colonne 2013 seulement. « Les ordures viennent surtout de ce qu'on n'a pas mangé. »

**4. `geste`, Q** · sujet « décrire un tableau » · tag « Sciences Physiques, 2018 rattrapage »
- Texte : la question 1, première moitié, mot pour mot. « Le tableau est là, en entier. » « Par quoi commences-tu ? »
- ✓ « Je suis une ligne, de 1960 à 2013 » : « Oui : la question demande une évolution. Une composante à la fois, du début à la fin. »
- ✗ « Je suis une colonne, de haut en bas » : « Une colonne donne la composition d'une année. L'évolution se lit dans le temps, sur une ligne. » Indice : « Où lit-on le temps dans ce tableau ? »
- ✗ « Je recopie toutes les valeurs du tableau » (C7) : « Le lecteur a déjà le tableau. Décrire, c'est dire dans quel sens ça change. » Indice : « Que veut dire le mot évolution ? »

**5. `decrire`, Q** · 0,25 pt par composante · sujet « décrire un tableau »
- Texte : « Première ligne du corrigé, pour la matière organique : « faible diminution de son pourcentage de 75% en 1960 à 70% en 2013 ». » « Quelle phrase écris-tu pour le plastique ? »
- ✓ « Il augmente, de 0,3 % en 1960 à 10 % en 2013 » : « Oui : un sens, deux valeurs, deux dates. »
- ✗ « Il augmente énormément tout au long de ces années » (C7) : « Le sens est bon. Il manque les valeurs : sans elles, rien ne montre que tu as lu. » Indice : « Quels nombres du tableau peux-tu citer ? »
- ✗ « Il représente 10 % des ordures ménagères en 2013 » (C7) : « C'est une valeur, pas une évolution. Il faut un départ et une arrivée. » Indice : « Et en 1960 ? »
- Après : les quatre lignes du corrigé.

**6. `risque`, Q** · 0,5 pt · sujet « le risque d'une composante »
- Texte : « Le plastique ne fait que 10 % du sac. » « Regarde la dernière colonne du tableau. » « Pourquoi est-il un risque pour l'environnement ? »
- ✓ « Il reste dans la nature environ 450 ans » : « Oui : ce qu'on jette s'ajoute à ce qui est déjà là. »
- ✗ « Il est devenu la plus grande part du sac » : « Non pas la plus grande : 10 %, contre 70 % pour la matière organique. C'est sa durée qui compte. » Indice : « Compare 10 % aux autres lignes. »
- ✗ « Il pourrit vite et salit la terre » (C3) : « Tu as décrit la matière organique : 3 à 6 mois. Le plastique, lui, ne pourrit presque pas. » Indice : « Que dit la dernière colonne pour le plastique ? »

**7. `caracteres`, Q** · 1 pt · sujet « déduire une caractéristique »
- Texte : la question 2, mot pour mot. « Compare d'abord les barres des trois pays. » « Quelle déduction écris-tu ? »
- Avant : les barres (Maroc 80 et 60, France 30 et 35, USA 18 et 33).
- ✓ « Elles sont riches en matière organique et très humides » : « Oui : 80 % contre 30 et 18, puis 60 % contre 35 et 33. Le corrigé donne 0,5 pour la comparaison et 0,5 pour cette phrase. »
- ✗ « Elles sont riches en matière organique et plutôt sèches » : « La première moitié est juste. Relis la barre de l'humidité : 60 % au Maroc, 35 % en France. » Indice : « Quelle barre donne l'humidité ? »
- ✗ « Elles contiennent 80 % de matière organique et 60 % d'eau » (C7) : « Ce sont les valeurs lues. Déduire, c'est dire ce qu'elles montrent face aux autres pays. » Indice : « Ces taux sont-ils plus forts ou plus faibles qu'ailleurs ? »
- Après : « Ici 80 %, et 70 % dans le tableau : deux documents, deux études. Cite toujours celui de la question. »

**8. `bruler`, Q** · sujet « l'effet de l'humidité »
- Texte : « Une ville veut brûler ces ordures pour produire de l'électricité. » « Plus de la moitié de leur masse est de l'eau. » « Que devient la chaleur du feu ? »
- ✓ « Une grande part sert d'abord à évaporer l'eau » : « Oui : il reste moins de chaleur pour l'électricité. Brûler ces ordures est possible, mais peu avantageux. »
- ✗ « Elle augmente, car la vapeur nourrit le feu » : « L'eau ne brûle pas. L'évaporer coûte de la chaleur. » Indice : « Un bois mouillé brûle-t-il mieux qu'un bois sec ? »
- ✗ « Elle ne change pas, car tout finit par brûler » : « La matière sèche brûle, oui. Mais l'eau prend une part de sa chaleur pour s'évaporer. » Indice : « Que faut-il pour changer de l'eau en vapeur ? »

### Partie 2. Avec ou sans air

**9. `deux-bacs`, P**
- Texte : « Les mêmes épluchures, dans deux bacs. » « Le premier est ouvert et retourné souvent. Le second est fermé, sans air. » « Dans lequel récupère-t-on un gaz qui brûle ? »
- « Dans le bac ouvert : ses microbes sont plus actifs » (C1) : « Ils sont actifs, mais ils respirent : ils rejettent du CO₂, qui ne brûle pas. »
- « Dans le bac fermé : il ressemble à la boue » (`vrai`) : « Oui : sans dioxygène, comme au fond du marais, on obtient du méthane. »
- « Dans les deux : la matière est la même » (C1) : « La matière est la même, pas les microbes au travail. C'est le dioxygène qui décide. »

**10. `produits`, M (`ctl: schema`)** · sujet « les produits de chaque bac »
- Texte : « Chaque bac donne un gaz et un reste. » « Place les cinq étiquettes sous le bon bac. »
- Étiquettes : bac ouvert « CO₂ et vapeur d'eau », « beaucoup de chaleur », « compost » ; bac fermé « biogaz : CH₄ et CO₂ », « digestat ».
- Erreur attendue : « biogaz » sous le bac ouvert (C1), indice « Dans quel bac manque-t-il du dioxygène ? »
- Après : « Le compost et le digestat nourrissent le sol. Le biogaz, lui, donne de l'énergie. »

**11. `nommer`, Q, `fixe`** · sujet « nommer la technique » · tag « Sciences Physiques, 2020 normale »
- Texte : « Voici une définition du sujet 2020. » « Se produit en aérobie sous l'action des microorganismes qui oxydent la matière organique. » (citation) « Quelle technique est décrite ? »
- Options, mots du sujet : 1 « La production du biogaz » ✗ (C1) ; 2 « Le compostage » ✓ ; 3 « L'incinération » ✗ ; 4 « Le recyclage » ✗.
- Retours : 2 « Oui : *aérobie* veut dire avec dioxygène. C'est le bac ouvert. » ; 1 « Le biogaz se forme en *anaérobie*, sans dioxygène. » ; 3 « Brûler se fait sans microbes. » ; 4 « Recycler, c'est refaire un objet avec la matière d'un autre. Aucun microbe. »
- Indices : 1 « *Aérobie* : avec ou sans dioxygène ? » ; 3, 4 « Quelle technique a besoin de microbes ? »
- Après : « Sans dioxygène, avec récupération du biogaz : c'est la [[methanisation|méthanisation]]. »

**12. `lequel`, Q** · sujet « choisir une technique »
- Texte : « Une commune a des ordures riches en matière organique, et très humides. » « Elle veut produire de l'électricité. » « Que lui conseilles-tu ? »
- ✓ « La méthanisation : l'humidité ne gêne pas les microbes » : « Oui : la technique suit ce qu'il y a dans le sac, et le but qu'on se donne. »
- ✗ « Le compostage : il dégage beaucoup de chaleur » (C2) : « Il en dégage, oui, mais on en tire surtout un engrais. Le gaz qui brûle vient du bac fermé. » Indice : « Quel bac donne un gaz qui brûle ? »
- ✗ « L'incinération : elle convient à toutes les ordures » : « Celles-ci sont pleines d'eau : une grande part de la chaleur serait perdue. » Indice : « Que fait le feu de l'eau des ordures ? »

### Partie 3. Le reste du sac

**13. `rappel`, Q** · sujet « avec ou sans dioxygène »
- Texte : « Pause. Sans regarder en arrière. » « Un tas d'épluchures est tassé, trempé, jamais retourné. » « Qu'est-ce qui se forme au cœur du tas ? »
- ✓ « Du méthane, car l'air n'y entre plus » : « Oui : un compost mal aéré devient un marais. On le retourne pour cette raison. »
- ✗ « Du compost, car les microbes sont bien au chaud » (C1) : « Il leur manque le dioxygène. Sans lui, ils fermentent. » Indice : « L'air passe-t-il dans un tas trempé ? »
- ✗ « Rien, car sans air les microbes s'arrêtent » (C4) : « Certains microbes vivent très bien sans dioxygène. Pense à la boue du marais. » Indice : « Que se passait-il dans la boue ? »

**14. `tri`, Q, `fixe`** · 0,5 pt · sujet « les étapes du tri » · tag « Sciences Physiques, 2016 rattrapage »
- Texte : l'item III-4, mot pour mot (cinq étapes E1 à E5). « La succession de ces étapes est : »
- Options, mot pour mot : a « E3 → E2 → E4 → E5 →E1. » ✓ ; b « E3 → E5 → E4 → E1 →E2. » ✗ ; c « E3 → E4 → E1 → E2 →E5. » ✗ ; d « E3 → E1 → E2 → E5 →E4. » ✗.
- Retours : a « Oui : on trie à la maison, on collecte, on décharge, on trie encore, on envoie au recyclage. » ; b, c, d « La collecte E2 vient juste après la maison : rien n'arrive au centre sans elle. »
- Indice : « Qui apporte les déchets au centre de tri ? »

**15. `recycler`, Q** · sujet « l'intérêt économique du recyclage »
- Texte : « Une boîte en métal va au recyclage. » « Le sujet 2021 demande l'intérêt *économique* de cette technique. » « Quelle réponse va avec ce mot ? »
- ✓ « La boîte remplace une matière première à acheter » : « Oui : c'est l'idée du corrigé, des déchets utilisés « comme matière première ». »
- ✗ « La boîte ne traîne plus dans la nature pendant des siècles » (C8) : « C'est vrai, et c'est un intérêt écologique. La question demande l'économique. » Indice : « Quel mot parle d'argent, de coût, d'emplois ? »
- ✗ « La boîte disparaît, donc elle ne coûte plus rien » (C5) : « Elle ne disparaît pas : elle devient un autre objet. » Indice : « Où est passé le métal ? »

**16. `cendres`, Q** · sujet « ce qui reste après l'incinération »
- Texte : « On brûle un camion d'ordures dans une usine. » « Le volume baisse d'environ 90 %. » « Que devient le reste ? »
- ✓ « Des cendres et des fumées, qu'il faut traiter » : « Oui : la matière a changé de forme. L'incinération réduit et donne de l'énergie, sans faire disparaître. »
- ✗ « Plus rien : tout est devenu de la chaleur » (C5) : « La matière ne se change pas en chaleur dans un feu. Elle part en gaz et en cendres. » Indice : « Que reste-t-il dans une cheminée ? »
- ✗ « De la vapeur d'eau, sans danger pour l'air » (C5) : « Il y en a, mais avec d'autres gaz et des poussières. On filtre les fumées. » Indice : « N'y a-t-il que de l'eau dans le sac ? »

**17. `pluie`, P**
- Texte : « Le reste part à la décharge, à même le sol. » « Il pleut pendant une nuit. » « Où va l'eau de pluie ? »
- « Elle traverse les ordures et ressort propre, filtrée » (C6) : « Tu as pensé à un filtre de sable. Ici, l'eau dissout ce qu'elle rencontre : elle se charge. »
- « Elle traverse les ordures et ressort chargée » (`vrai`) : « Oui : elle emporte de la matière organique, des microbes, des métaux. Ce jus s'appelle le lixiviat. »
- « Elle s'évapore : les ordures sont chaudes » : « Une partie s'évapore. Le reste descend, et emporte ce qu'il dissout. »

**18. `lixiviat`, M (`ctl: lignes`)** · sujet « le trajet du lixiviat »
- Texte : « Une décharge, un sol qui laisse passer l'eau, un puits. » « Range les quatre maillons, de la pluie au verre d'eau. »
- Ordre : « l'eau de pluie traverse les ordures » → « le lixiviat s'infiltre dans le sol » → « il atteint la nappe » → « l'eau du puits est polluée ».
- Retour d'erreur : « Un maillon doit pouvoir causer le suivant. Lis ta chaîne avec *donc*. »
- Après : l'item 2016 R III-1 et sa réponse officielle, d : « la pollution des nappes phréatiques ». « Au bac, *expliquer*, c'est écrire cette chaîne, avec ses flèches. »

**19. `casier`, Q, `fixe`** · 0,5 pt · sujet « la décharge contrôlée » · tag « Sciences Physiques, 2025 rattrapage »
- Texte : l'item III-2, mot pour mot : « La technique d'enfouissement des déchets vise : »
- Options, mot pour mot : a « la valorisation des déchets plastiques. » ✗ (C2) ; b « la valorisation des déchets en produisant du compost. » ✗ (C2) ; c « le dépôt des déchets dans des casiers pour éviter la pollution de l'environnement. » ✓ ; d « la valorisation des déchets métalliques. » ✗ (C2).
- Retours : c « Oui : un casier étanche retient le lixiviat, qu'on récupère et qu'on traite. » ; a, b, d « Valoriser, c'est tirer quelque chose du déchet. Enfouir, c'est seulement l'isoler. »
- Indice : « Récupère-t-on quelque chose d'utile quand on enfouit ? »

**20. `probleme`, Q** · sujet « formuler un problème »
- Texte : « Une décharge ouvre près d'un village. Dix ans après, l'eau des puits sent mauvais. » « Le bac demande : *formulez un problème*. » « Laquelle de ces phrases en est un ? »
- ✓ « Comment la décharge peut-elle polluer l'eau des puits ? » : « Oui : une question, née des données, à laquelle une étude peut répondre. »
- ✗ « Le lixiviat de la décharge a pollué l'eau des puits. » : « C'est une hypothèse : une réponse possible. Le problème vient avant, et c'est une question. » Indice : « Laquelle de ces phrases attend une réponse ? »
- ✗ « Faut-il interdire toutes les décharges du pays ? » : « C'est une question d'opinion, plus large que les données. » Indice : « Laquelle peut se vérifier par des mesures ? »

### Partie 4. Au bac : à toi

**21. `dbo`, Q** · sujet « lire la DBO₅ » · tag « Sciences Physiques, 2018 rattrapage »
- Texte : « La suite du sujet traite un lixiviat. On y lit une DBO₅ de plusieurs milliers de mg/L. » « La [[dbo5|DBO₅]] est la quantité de dioxygène que des microbes consomment en 5 jours pour oxyder la matière organique d'un litre d'eau. » « Une DBO₅ énorme veut dire : »
- ✓ « beaucoup de matière organique à oxyder » : « Oui : plus il y a à décomposer, plus les microbes demandent de dioxygène. »
- ✗ « beaucoup de dioxygène dans le lixiviat » : « C'est une demande, pas une réserve. Il en faudrait beaucoup ; il n'y en a presque pas. » Indice : « Que veut dire la lettre D ? »
- ✗ « beaucoup de microbes morts dans le lixiviat » : « La DBO₅ ne compte pas les microbes. Elle mesure le dioxygène qu'ils demandent. » Indice : « Dans la définition, que consomment les microbes ? »

**22. `bac-comparer`, Q** · question 4, 1 pt · sujet « comparer deux courbes »
- Texte : la question 4, mot pour mot. « Deux courbes par figure : lixiviat aéré, lixiviat témoin. » « Quelle ligne écris-tu pour la DBO₅ ? »
- ✓ « Elle baisse plus vite dans le lixiviat aéré que dans le témoin » : « Oui : la même grandeur, les deux lixiviats, un écart. C'est la ligne du corrigé (0,5). »
- ✗ « Elle baisse fortement dans le lixiviat aéré en 60 jours » (C7) : « C'est une description. Comparer demande les deux courbes dans la même phrase. » Indice : « Où est le témoin dans ta phrase ? »
- ✗ « Elle baisse dans le lixiviat aéré et reste stable dans le témoin » : « Regarde le témoin : sa DBO₅ baisse aussi, plus lentement. » Indice : « La courbe en tirets est-elle horizontale ? »

**23. `bac-chaine`, M (`ctl: lignes`)** · question 5, 1 pt · sujet « expliquer par une chaîne »
- Texte : la question 5, mot pour mot. « Trouve d'abord la première cause, dans le document 3. » « Construis la chaîne pour la DBO₅. »
- Ordre : « on fait passer de l'air » → « le lixiviat est plus riche en dioxygène » → « les microbes aérobies sont plus actifs » → « ils oxydent la matière organique » → « la DBO₅ diminue ». Un intrus, à laisser de côté : « les microbes produisent du méthane » (C1), indice « Ces microbes ont-ils du dioxygène ? »
- Après : la ligne du corrigé, mot pour mot, et la dernière phrase : « Le corrigé explique la DCO par la force du courant d'air, d'après la remarque du document. »

**24. `mesures`, Q** · question 3, 0,5 pt · sujet « proposer une technique »
- Texte : la question 3, mot pour mot. « Elle dit : *valoriser*. » « Laquelle de ces réponses convient ? »
- ✓ « Produire du compost et du biogaz » : « Oui : deux techniques, choisies pour des ordures riches en matière organique. Le corrigé donne ces deux-là. »
- ✗ « Enfouir les ordures dans des casiers » (C2) : « C'est une bonne protection, mais on n'en tire rien. *Valoriser*, c'est rendre utile. » Indice : « Que récupère-t-on ? »
- ✗ « Jeter moins et mieux nettoyer les rues » : « C'est utile, mais ce n'est pas une technique de traitement. Réponds au mot de la question. » Indice : « La question demande-t-elle une conduite ou une technique ? »

**25. `seul-comparer`, Q** · 0,75 pt · tag « Sciences Physiques, 2022 rattrapage » · sujet « comparer deux lixiviats »
- Texte : la question 2 de l'exercice 4, mot pour mot, avec les documents 2 et 3. « Écris d'abord ta réponse sur une feuille. » « Quelle comparaison ressemble à la tienne ? »
- ✓ « Les cinq métaux sont plus concentrés à Marrakech qu'à Rabat » : « Oui, et tu peux citer un couple : chrome, 420 contre 65 ppm. »
- ✗ « Le lixiviat de Marrakech contient 1570 ppm de cuivre » (C7) : « Une valeur seule ne compare rien. Il manque Rabat : 8 ppm. » Indice : « Où est la deuxième ville ? »
- ✗ « Les deux lixiviats contiennent les mêmes cinq métaux » : « C'est vrai, et cela cache l'essentiel : l'écart entre les deux. » Indice : « Compare 690 et 3 pour le zinc. »

**26. `seul-expliquer`, Q** · 0,75 pt · sujet « expliquer une composition »
- Texte : « Même question, seconde moitié : *expliquez*. » « Le document 3 parle des tanneurs de Marrakech. » « Quelle chaîne écris-tu ? »
- ✓ « tannage → déchets avec métaux → décharge → lixiviat chargé » : « Oui : c'est la chaîne du corrigé. Le lixiviat garde la trace de ce qu'on a jeté. »
- ✗ « pluie plus forte → plus de lixiviat → plus de métaux » : « Le document ne parle pas de pluie, et l'eau ne fabrique pas de métaux. » Indice : « Que dit le document 3 ? »
- ✗ « matière organique → microbes → métaux dans le lixiviat » : « Les microbes ne fabriquent pas de métaux : un métal vient d'un objet jeté. » Indice : « Quelle activité utilise du chrome ? »

### Partie 5. Bilan

**27. `fin`**
- Retour au marais : « Une décharge tassée et humide, c'est un marais : elle fait du méthane elle aussi. »
- Quatre lignes : « Avec dioxygène : compost et CO₂. » · « Sans dioxygène : biogaz. » · « Rien ne disparaît : cendres, fumées, lixiviat. » · « La technique dépend du sac. »
- Les gestes : « Décrire : un sens, deux valeurs, deux dates. Comparer : les deux dans la même phrase. Expliquer : une chaîne de flèches. » Puis « piège → exercice » (§6).

## 6. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Compostage et méthanisation, c'est pareil ; les microbes respirent toujours | `deux-bacs` | `boue`, `produits`, `nommer`, `rappel`, `bac-chaine` | G3 |
| C2 | Toutes les techniques se valent ; enfouir, c'est valoriser | `mesures` | `lequel`, `casier` | G4 |
| C3 | Tout ce qu'on jette finit par pourrir vite | `risque` | | G1 |
| C4 | Sans air, plus rien ne vit | `rappel` | | G3 |
| C5 | Incinérer ou recycler fait disparaître le déchet | `cendres` | `recycler` | G4 |
| C6 | La terre et les ordures filtrent l'eau ; une décharge recouverte ne pollue plus | `pluie` | `lixiviat` | G5 |
| C7 | Décrire, c'est recopier des valeurs, ou n'en donner aucune | `decrire` | `geste`, `caracteres`, `bac-comparer`, `seul-comparer` | G1, G2 |
| C8 | Économique et écologique, c'est la même chose | `recycler` | | G4 |

De la bible (M1), une conception reste dehors : « on peut recycler un plastique indéfiniment », sans source. **[À VÉRIFIER]**

## 7. Histoire : une place, à prédire

**Volta, lac Majeur, 1776** (`marais`). Il remue la vase près d'Angera, recueille les bulles, les enflamme ; il publie ses lettres sur « l'air inflammable natif des marais » à Milan en 1777.
[S : [Wikipedia, Alessandro Volta](https://en.wikipedia.org/wiki/Alessandro_Volta) ; [Museo Galileo, Methane](https://catalogue.museogalileo.it/indepth/Methane.html), extraits]
- **Ne pas donner le mois** : novembre pour Wikipedia, l'été pour une autre source, janvier pour une brochure de Côme.
- Ne pas lui prêter le mot « méthane » ni l'idée des microbes : la réponse de `boue` est la nôtre, d'aujourd'hui.

## 8. Faits et sources

| Fait | Étape | Source |
|---|---|---|
| Composition des ordures 1960-2013, durées de décomposition | `sac` à `risque` | Donnée du sujet 2018 R |
| Matière organique autour de 70 %, humidité 65 à 70 %, incinération difficile (Casablanca et autres villes) | `sac`, `bruler` | [S : [episciences 7977](https://eid.episciences.org/7977/pdf) ; [core.ac.uk 492997014](https://core.ac.uk/download/492997014.pdf)] ; la Banque mondiale dit 60 % ([2016](https://www.banquemondiale.org/fr/news/feature/2016/02/16/morocco-lets-nothing-go-to-waste)) |
| Biogaz : 50 à 70 % de méthane ; sans dioxygène ; le compostage est aérobie | `produits` | [S : [fiche ADEME, février 2015](https://www.enrchoix.idf.ademe.fr/ressources/autres/doc16-fiche-technique-methanisation-201502.pdf) ; [Connaissance des énergies](https://www.connaissancedesenergies.org/questions-et-reponses-energies/methanisation-et-compostage-quelle-difference)] |
| Incinération : volume − 90 %, masse − 70 %, mâchefers 200 à 250 kg par tonne | `cendres` | [S : [avis de l'ADEME, 2012](https://www.bioenergie-promotion.fr/wp-content/uploads/2013/01/avis_ademe_incineration_2012.pdf)] |
| Lixiviat : liquide qui percole à travers les déchets, riche en matière organique et en éléments traces | `pluie` | [S : [glossaire Eau et biodiversité](https://glossaire.eauetbiodiversite.fr/en/taxonomy/term/30)] ; corrigé 2019 R |
| Casier étanche et récupération du lixiviat | `casier` | [S : arrêté français du 15 février 2016 sur le stockage des déchets, [version AIDA](https://aida.ineris.fr/node/28734/printable/pdf), extraits : casier indépendant, géomembrane, drainage et collecte des lixiviats]. La règle marocaine n'a pas été cherchée **[À VÉRIFIER]** |
| DBO₅ : 20 °C, obscurité, cinq jours | `dbo` | corrigé 2019 R (« cinq jours en obscurité ») ; [S : [Presses universitaires de Franche-Comté](https://books.openedition.org/pufc/10972)] |
| Loi 77-15 (1ᵉʳ juillet 2016), sacs en plastique | fiche | [SEC dans la bible, M1] |

## 9. Fiches de glossaire

`methane`, `aerobie`, `anaerobie`, `compostage`, `methanisation`, `biogaz`, `digestat`, `incineration`, `recyclage`, `lixiviat` (définition du corrigé 2019 R, mot pour mot, puis une ligne simple), `dbo5` (définition du sujet 2019 R, IV-b),
`dco` (IV-c, lue en leçon 2), `valoriser` (de nous : « tirer du déchet une matière ou une énergie utile »), `loi-77-15`, `matiere-organique`.
Le corrigé 2016 R range l'incinération parmi les « procédures permettant la valorisation » : la fiche `valoriser` le dit, parce qu'on récupère de l'énergie.

## 10. Gabarits d'exercices (`exercices/dechets.js`)

Trois formes de question seulement (`qcm`, `nombre`, `texte`) et une `figure` SVG. Une réponse ouverte s'écrit sur une feuille, puis se compare.

| Gabarit | Niv. | Capacité | Donné et demandé | Leurres (conception) |
|---|---|---|---|---|
| G1 `lire-evolution` | 1 | 3.1.4, 3.1.2 | Un tableau à 4 composantes et 4 années (« ville d'étude, données inventées », total ≤ 100). La phrase qui décrit une ligne ; un écart en points (nombre) ; la composante la plus durable | phrase sans valeur, sans départ, sens inversé (C7) ; durée de vie confondue avec la part (C3) |
| G2 `comparer-lieux` | 1 | 3.1.4, 3.1.2 | Des barres pour 3 lieux et 2 critères. La phrase qui compare ; la caractéristique déduite | valeur seule ; caractéristique qui recopie (C7) ; critères échangés |
| G3 `avec-sans-o2` | 1 | 3.1.3 | Une situation (tas retourné, cuve fermée, boue, tas trempé). O₂ ou non, le gaz, la technique | l'autre technique (C1) ; « rien ne se passe » (C4) |
| G4 `quelle-filiere` | 2 | 3.1.3, 3.1.5 | Un déchet, son humidité, le but de la commune. La technique, puis l'intérêt économique ou écologique | technique qui ne valorise pas (C2) ; intérêt de l'autre type (C8) ; « disparaît » (C5) |
| G5 `chaine-lixiviat` | 2 | 3.1.6, 3.1.7 | Une décharge, un sol perméable ou étanche, un puits en amont ou en aval. Le puits est-il menacé ? Le maillon manquant de la chaîne | « le sol filtre » (C6) ; puits en amont dit menacé ; maillon qui n'a pas de cause |
| G6 `exercice-type` | 3 | 3.1.4 à 3.1.7 | Forme 2018 R : deux courbes (traité, témoin) calculées, exponentielles de constantes tirées. Comparer, lire deux valeurs (12 %), choisir la chaîne | description à la place de comparaison (C7) ; chaîne avec méthane en milieu aéré (C1) |
| G7 `partie-un` | 1 | 3.1.1, 3.1.3, 3.1.8 | Items officiels : 2016 R III-1 et III-4, 2020 N II-1 et IV, 2025 R III-1 et III-2 et IV-3, 2024 R III-2 et III-3 ; problème contre hypothèse ; deux mesures parmi quatre | ceux des sujets ; mesure qui ne répond pas au mot de la question |

## 11. Points de science à surveiller

| Point | Ce que fait la leçon |
|---|---|
| 70 % (tableau) et 80 % (barres) de matière organique dans le même sujet | Le dire à `caracteres`. Ne jamais les mettre dans la même phrase |
| La méthanisation donne aussi du CO₂ | « biogaz : CH₄ et CO₂ », jamais « méthane pur » |
| « Les microbes oxydent la matière organique en anaérobie » (2019 R, III-1, vrai au corrigé) | Donner la réponse officielle en exercice. Dans la leçon : « décomposent sans dioxygène » |
| Explication de la DCO par « la force du courant d'air » (corrigé 2018 R) | La citer comme celle du corrigé, d'après la remarque du document. Ne pas l'enseigner comme une loi |
| L'eau est neutre ou « propre » après passage dans un sol | Un sol retient une partie des polluants ; ne pas dire « rien n'est filtré ». On dit « elle se charge » |
| Le digestat « nourrit le sol » | Après traitement ou compostage, selon l'ADEME ; ne pas dire « directement » |

## 12. Décidé, et ce qui est au propriétaire

Décidé ici : trois leçons ; une seule place d'histoire ; les documents du bac 2018 servent à apprendre la lecture dès la partie 1 (exemple commenté : `geste` à `caracteres`), puis l'élève prend la main (partie 4).
**Au propriétaire :** la place de l'unité nouvelle dans l'ordre d'étude de la filière (proposé : après la génétique, comme dans le cadre).

## 13. Défauts à éviter

- Écrire « sans air » sur le bac fermé avant `deux-bacs` est voulu (c'est l'énoncé) ; y écrire « méthane » ne l'est pas.
- Montrer la colonne 2013 avant `sac`.
- Dire « le bac paie » sans citer l'année. Un point sans source porte « indicatif ».
- Une option juste reconnaissable à ses valeurs chiffrées : à `decrire`, deux options sur trois en portent.

## 14. Reste à vérifier

- Second lecteur sur les extraits de 2018 R et 2022 R ; lecture des courbes du document 4 de 2018 R (valeurs à ± 10 %).
- La règle marocaine sur les décharges contrôlées (§8) ; le recyclage du plastique (§6).
- Les règles mesurées (`pilotes-regles.mjs`) n'ont pas tourné : longueurs contrôlées par un script de lecture du plan, à refaire sur la leçon.

**Fichiers à déclarer** (kit 08) : les mêmes que pour `cycles` (`cycles-de-developpement.md`, fin du §14), avec `dechets` ; et la clé `sans-lecon/matieres-organiques` de `web/src/lib/examens.ts`, à remplacer question par question quand les trois leçons existent.
