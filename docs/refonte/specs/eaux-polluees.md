# Les eaux polluées et ce qui s'y accumule : plan v3 (`eaux`, SVT, filière Sciences Physiques)

> **Statut : relu une troisième fois et corrigé le 24 décembre 2026 (§15), puis construit : `/pilote/eaux`.** Leçon 2 sur 3 du domaine 3 (25 % de l'épreuve), après
> [`dechets`](ordures-menageres.md) (son §0 donne le découpage et sa raison). Les textes d'écran sont des propositions à polir ; les réponses et la
> position de chaque question sont arrêtées.
> Étiquettes : [V] vérifié sur la source citée ; [S] source secondaire ou lue par extraits ; [À VÉRIFIER] non sourcé. « Déduit » : vient de
> nous, aucun corrigé ne l'imprime. « Donnée du sujet » : le bac la donne, nous ne la garantissons pas ailleurs.
>
> **Source unique des sujets :** `docs/sujets/svt/matieres-organiques-pc.md` (second lecteur passé sur les sujets cités ici), et
> `docs/sujets/svt/epreuve-2024-rattrapage-filiere-pc.md` (déjà relu).

**37 étapes**, le rappel en 17ᵉ (46 %).

**Pourquoi cette leçon.** C'est le cœur du domaine : 10 exercices sur 16. Presque tous ont la même forme : des mesures en plusieurs stations, une norme ou une référence,
puis « expliquez ». Un élève qui sait lire des stations et écrire une chaîne de causes tient l'essentiel de ces points.

## 1. Ce que demande le cadre

`docs/referentiel/svt-pc.yaml`, cadre p. 12 et 13. Sous-domaine 3.2, « La pollution liée à la consommation des matières énergétiques et à l'utilisation des matières organiques et inorganiques dans les industries chimiques, alimentaires et minérales », côté eau et vivant ; sous-domaine 3.4, « Contrôle de la qualité et de la salubrité des milieux naturels. », en entier.
Le sous-domaine 3.4 n'a pas de ligne au tableau de spécification (p. 19), mais la norme intervient dans 6 exercices sur 16 : il est enseigné ici.

| Capacité (texte exact) | Étapes | Gabarits |
|---|---|---|
| 3.2.1 « Proposer un problème relatif à la pollution et formuler des hypothèses; » | la vérification ici (`hypothese`) ; formuler, en leçon 3 : `probleme`, `hypothese` | G7 |
| 3.2.2 « Exploiter des données relatives aux agents polluants et à la pollution des milieux naturels ; » | `dbo5`, `dco`, `reference`, `bac-comparer` | G1, G2 |
| 3.2.3 « Appliquer le raisonnement scientifique pour résoudre un problème lié à la pollution des milieux naturels ; » | `chaine`, `ordre`, `sahla`, `hypothese`, `cochenille`, `retour-poissons` | G3, G6 |
| 3.2.4 « Montrer les répercussions négatives des polluants sur la santé, l'environnement et l'économie ; » | `maladie`, `cout`, `grebes`, `bac-puits` | G3, G5 |
| 3.2.5 « Exprimer son opinion sur l'utilisation de certains polluants ; » | leçon 3, `opinion` | leçon 3 |
| 3.2.6 « Proposer des mesures visant à réduire les effets négatifs des polluants sur la santé, l'environnement et l'économie. » | `bac-mesures`, `cochenille`, `bioplastique` | G7, G9 |
| 3.4.1 « Déterminer / Evaluer la qualité et la salubrité des milieux naturels en appliquant des normes de contrôle et en exploitant diverses données ; » | `grille`, `claire`, `habitants`, `bac-irrigation`, `seul-decision` | G2, G4 |
| 3.4.2 « Proposer des mesures pour préserver la salubrité des milieux naturels. » | `bac-mesures` | G7 |

Connaissances du cadre : « Les alternatives. » (3.2) est tombée en 2019 N (lutte biologique) et 2023 R (bioplastique) : `cochenille`, `bioplastique`. Les autres lignes de 3.2 et 3.4 sont à recopier de `svt-pc.yaml` au moment de construire.

**L'élève sait déjà.** Respiration et fermentation ; lixiviat, DBO₅ en une phrase, et les gestes *décrire*, *comparer*, *déduire* (leçon `dechets`).

**Limites, et leur raison.** Le rapport coliformes sur streptocoques (2017 N) : la règle est donnée par le sujet et abandonnée par l'INSPQ (§8), donc en exercice seulement, avec sa règle dans l'énoncé.
Le diagramme de classement des eaux d'irrigation et l'arrosage par des eaux usées (2021 N) : en exercice (G10), pour ne pas allonger le fil.

## 2. La chaîne, dans l'ordre de la compréhension

1. **Énigme.** Des tonnes de poissons morts. L'usine en amont fait du sucre.
2. **Un flacon.** Du sucre dans l'eau de rivière : des microbes le mangent, et respirent. Le dioxygène baisse.
3. **Un nombre.** La DBO₅ mesure cette demande. La DCO compte tout ce qui peut s'oxyder.
4. **Une rivière.** Le dioxygène est au plus bas plus loin que le tuyau, puis il remonte.
5. **Des stations.** On compare à la référence, puis à la norme, puis on explique en chaîne.
6. **Des engrais.** Trop d'algues finit par manquer de dioxygène. Et les nitrates descendent jusqu'au puits.
7. **Ce qui ne part pas.** Un métal ou un pesticide ne se décompose guère : il s'accumule, et monte dans la chaîne alimentaire.
8. **La copie.** Des sujets réels, puis retour aux poissons.

## 3. Nom, titres, parties

| Élément | Texte |
|---|---|
| Nom de code, place | `eaux` ; après `dechets` ; même `unite` ; `filieres: ["pc"]` |
| Titre à l'écran | « Des tonnes de poissons morts » |
| Titre au catalogue | « Les eaux polluées et ce qui s'y accumule » |
| `pourquoi` | « **Une rivière sans poissons.** Tu cherches ce qui les a tués, comme au bac 2018. » · « **Un flacon et du sucre.** Tu paries sur le dioxygène. » · « **Une rivière à régler.** Tu cherches le plus gros rejet qu'elle supporte. » · « **La rigueur du bac.** Quatre sujets réels, avec le barème quand le corrigé existe. » |

`BEATS` : 0 « Des tonnes de poissons morts » (1) · 1 « Un flacon et du sucre » (2 à 8) · 2 « Lire des stations » (9 à 14) · 3 « Trop d'engrais » (15 à 22) ·
4 « Un lac, une moule, une anguille » (23 à 27) · 5 « Au bac : à toi » (28 à 36) · 6 « Bilan » (37).

## 4. La figure-clé : une rivière et son creux de dioxygène

**Pas un type de scène nouveau.** Copies adaptées, dans les fichiers de la leçon.

| Scène | Copiée de | Sert à |
|---|---|---|
| `flacons` | `ballons` (`respiration-fermentation-scenes-a.js`) | `flacon`, `qui`, `dbo5` |
| `riviere` | `courbe` (même fichier), avec un curseur `type="range"` comme `sarcomere` | `courant`, `remonte`, `regler`, `rappel` |
| `table` | `table` (même fichier), ligne encadrée | `dco`, `reference`, `grille`, `hypothese`, `bac-*` |
| `carte` | `schema` (`respiration-fermentation-scenes-b.js`) : un cours d'eau dessiné, des repères numérotés | `chaine`, `habitants`, `nappe` |
| `chaine` | `schema`, jeu `synthese`, et `ctl: lignes` | `chaine`, `ordre`, `sahla`, `maladie`, `grebes`, `monte`, `retour-poissons` |
| `courbe` | `courbe` | `sahla`, `cochenille` |
| `bac`, `end` | `respiration-fermentation-scenes-c.js` | textes du bac, bilan |

**À dire au propriétaire :** il n'existe pas de scène « carte » ; un oued dessiné et des repères suffisent ici. Une vraie carte serait un type nouveau, non demandé.

`riviere` : abscisse, la distance en aval du tuyau, 0 à 200 km ; deux courbes, la matière organique à oxyder et le dioxygène dissous (mg/L). Paramètres : `rejet` (0 à 30), `o2` (0 ou 1, la courbe est dessinée), `x` (station mobile).
**Modèle** (celui de Streeter et Phelps, 1925, valeurs choisies par nous) : D = 0,3·L/(0,6 − 0,3) × (e^(−0,3 t) − e^(−0,6 t)), O₂ = 9 − D, t en jours, 20 km par jour. Le sous-titre dit « modèle simplifié, valeurs inventées ».

| Rejet L | O₂ au plus bas | Où |
|---|---|---|
| 30 mg/L | 1,5 mg/L | 46 km |
| 16 mg/L | 5,0 mg/L | 46 km |
| 10 mg/L | 6,5 mg/L | 46 km |

Le creux ne se déplace pas quand on change le rejet : ne jamais faire dire le contraire à un texte.

**Règles de la figure.** Avant `courant`, la courbe du dioxygène n'est ni dessinée ni décrite dans l'`aria-label`. Un seul rouge : le creux. Aucun poisson n'est dessiné mort. Aucun seuil de survie des poissons n'est affiché, faute de source : on se sert de la grille du sujet 2022 R.

**Outils** (`eaux-outils.js`) : `o2(L, x)`, `mo(L, x)`, `creux(L)`, `classe(parametre, valeur)` (grille 2022 R), `depasse(valeur, norme, sens)` (le sens vient du sujet : « ≤ 10³ » en 2025 N, interdit dès « supérieure ou égale à 2 » en 2026 R), `fbc(tissus, eau)`. Toute réponse en sort.

## 5. Les 37 étapes

P = pari (`BET`, `vrai: true` sur l'option établie). Q = question (`VF`, second essai après l'indice). M = manipulation. ✓ la bonne ; E1 à E10 : la conception du leurre (§6). La dernière phrase du texte est la phrase `fort`. « Scène » dit ce qui est visible **avant** la réponse.



### Partie 0. Des tonnes de poissons morts

**1. `poissons`, P, `sansMarque`** (raison : la réponse est `retour-poissons`, 31 étapes plus loin) · tag « Moulouya, 2011 »
- Scène : une rive, des poissons ; aucune mesure.
- Texte : « En 2011, la Moulouya rejette des tonnes de poissons morts sur ses rives. » « En amont, un affluent reçoit les eaux d'une sucrerie et de la ville de Zaio. » « Quelle mesure ferais-tu en premier dans cette eau ? »
- « Je cherche un poison » : « Pari noté. Tu y reviens à la fin. »
- « Je mesure le dioxygène de l'eau » : « Pari noté. Tu y reviens à la fin. »
- « Je mesure la température de l'eau » : « Pari noté. Tu y reviens à la fin. »

### Partie 1. Un flacon et du sucre

**2. `flacon`, P**
- Scène : `flacons`, fermés, même niveau ; « avec sucre », « sans sucre ».
- Texte : « Deux flacons d'eau de rivière, fermés, dans le noir. » « Dans l'un, on ajoute un peu de sucre. » « Cinq jours après, où reste-t-il le moins de dioxygène ? »
- « Dans le flacon sans sucre » : « Tu as peut-être pensé que le sucre nourrit la vie, donc l'oxygène. Il nourrit des microbes, et eux respirent. »
- « Dans le flacon avec le sucre » (`vrai`) : « Oui : il y a plus à manger pour les microbes de l'eau, donc plus de respiration. »
- « Pareil : le sucre n'est pas vivant » (E1) : « Le sucre ne respire pas, c'est vrai. Mais l'eau de rivière contient des microbes qui s'en nourrissent. »

**3. `qui`, Q** · sujet « qui consomme le dioxygène »
- Scène : le protocole en trois vignettes : bouillir, refroidir et aérer, ajouter le sucre.
- Texte : « On recommence avec de l'eau bouillie, puis refroidie et aérée. » « Cette fois, le sucre ne change presque rien. » « Qu'est-ce que l'ébullition a enlevé ? »
- ✓ « Les microbes, qui consommaient le dioxygène » : « Oui : sans eux, le sucre reste là, et le dioxygène aussi. »
- ✗ « Le sucre, qui absorbait le dioxygène » : « Le sucre a été ajouté après : il est bien là. Ce sont les microbes qui manquent. » Indice : « À quel moment ajoute-t-on le sucre ? »
- ✗ « Le dioxygène, que l'eau avait dissous » : « L'ébullition le chasse, mais on a aéré l'eau ensuite. Il est revenu. » Indice : « Que fait-on après avoir refroidi l'eau ? »

**4. `dbo5`, Q** · sujet « calculer une DBO₅ »
- Scène : un flacon, 9 au jour 0, 3 au jour 5.
- Texte : « Un flacon d'eau de rivière contient 9 mg/L de dioxygène. » « Après cinq jours à l'obscurité, il en reste 3. » « Combien vaut sa DBO₅ ? »
- ✓ « 6 mg/L » : « Oui : la DBO₅ est ce qui a été consommé, 9 moins 3. »
- ✗ « 3 mg/L » (E5) : « C'est ce qui reste. La DBO₅ compte ce que les microbes ont pris. » Indice : « Que veut dire le D de DBO₅ ? »
- ✗ « 12 mg/L » : « Tu as ajouté. Une consommation est une différence : ce qu'il y avait, moins ce qui reste. » Indice : « Combien de dioxygène a disparu ? »
- Après : « Eau peu chargée : DBO₅ petite. Eau très chargée : DBO₅ grande. Une telle eau viderait le flacon : on la dilue d'abord, puis on multiplie. Elle peut ainsi dépasser 300. »

**5. `dco`, Q** · sujet « distinguer DBO₅ et DCO »
- Scène : deux barres, 300 et 900.
- Texte : « En aval d'une décharge, on lit DBO₅ 300 et DCO 900 mg/L. » « La [[dco|DCO]] se mesure avec un produit chimique, sans microbes. » « Pourquoi est-elle plus grande ? »
- ✓ « Les microbes n'oxydent qu'une partie de la matière » : « Oui : le produit chimique oxyde aussi ce que les microbes laissent. »
- ✗ « L'eau contient plus de dioxygène que de microbes » (E5) : « Les deux nombres sont des demandes, pas des réserves. » Indice : « Que mesurent les deux nombres : ce qu'il y a, ou ce qu'il faut ? »
- ✗ « La mesure chimique dure plus longtemps que l'autre » : « Elle est plus courte. C'est la quantité de matière oxydée qui change. » Indice : « Que peut oxyder le produit, que les microbes laissent ? »

**6. `courant`, P**
- Scène : `riviere`, `o2` 0 : le tuyau, le courant, la matière organique qui diminue.
- Texte : « Un tuyau verse des eaux sucrées dans une rivière. » « L'eau avance de 20 km par jour. » « Où le dioxygène est-il le plus bas ? »
- « Juste à la sortie du tuyau » (E8) : « C'est là qu'il y a le plus de sucre. Mais les microbes ont besoin de temps, et l'eau avance pendant qu'ils respirent. »
- « Plus loin, en aval du tuyau » (`vrai`) : « Oui : pendant que les microbes consomment, l'eau avance. Le creux arrive plus loin. »
- « Partout pareil après le tuyau » : « Il faudrait que rien ne se passe en route. Or les microbes consomment, et il leur faut du temps. »
- Après : la courbe se trace ; le creux passe en rouge. « Au bac, il n'y a que deux ou trois stations. La valeur la plus basse est souvent celle qui suit le rejet : personne n'a mesuré entre deux. »

**7. `remonte`, Q** · sujet « la remontée du dioxygène »
- Scène : `riviere`, la courbe du dioxygène, le creux en rouge.
- Texte : « Après le creux, le dioxygène remonte. » « Personne n'a nettoyé la rivière. » « Que s'est-il passé ? »
- ✓ « Il reste moins à oxyder, et l'air en redonne » : « Oui : la demande baisse, et le dioxygène de l'air se dissout dans l'eau. »
- ✗ « Les microbes ont fini par en fabriquer » : « Ces microbes consomment du dioxygène, ils n'en produisent pas. » Indice : « D'où peut venir du dioxygène, au-dessus de l'eau ? »
- ✗ « La matière organique est tombée au fond » : « Une partie se dépose, mais au fond elle demande encore du dioxygène. » Indice : « Qui a mangé le sucre en route ? »

**8. `regler`, M (`ctl` : curseur du rejet ; `need` : O₂ au plus bas entre 5,0 et 5,3)** · sujet « le rejet qu'une rivière supporte » · pour aller plus loin (aucun sujet ne le demande)
- Scène : `riviere` et le curseur, départ à 4 mg/L.
- Texte : « Une rivière peut digérer un petit rejet. » « Règle le tuyau : garde le dioxygène à 5 mg/L ou plus, partout. » « Quel est le plus gros rejet possible ? »
- Réponse : 16 mg/L. `needLabel` : « Cherche le plus gros rejet qui garde une eau bonne ». Trop petit : « Elle supporte plus. Monte encore. » Trop grand : « Regarde le creux : il passe sous 5. »
- Après : « 5 mg/L, c'est la limite de l'eau *bonne* dans la grille du bac 2022. »

### Partie 2. Lire des stations

**9. `reference`, M (`ctl: lignes`, assembler une phrase)** · 1 pt · sujet « comparer à la référence » · tag « Sciences Physiques, 2018 normale »
- Scène : le tableau du document 2, aucune ligne encadrée.
- Texte : la question 1-a, mot pour mot. « Commence par la DBO₅ de la station 2. » « Construis la comparaison. »
- Blocs : « La DBO₅ est bien plus forte à la station 2 » · « (881,6 mg/L) » · « qu'à la station 1, la référence (1 mg/L) ».
- Intrus : « La DBO₅ est très forte à la station 2 » (E6b), retour « Forte par rapport à quoi ? Compare. » ; « que le dioxygène (0,1 mg/L) », retour « Garde la même mesure, change de station. »
- Après, exemple commenté : « Même geste pour les autres : matières en suspension et NH₄⁺ plus élevés, dioxygène plus faible. L'écart est très fort en 2 (3530 contre 125 ; 0,1 contre 8,46), faible en 3 (212 contre 125 ; 7,13 contre 8,46). » Puis la phrase du corrigé, mot pour mot.

**10. `grille`, Q** · sujet « juger par une norme » · tag « Sciences Physiques, 2022 rattrapage »
- Scène : la grille et les trois mesures de S₁, sans encadré.
- Texte : « Sur l'oued Boufekrane : S₁ avant la décharge, S₂ après. » « S₂ a 0,5 mg/L de dioxygène : moins de 1, donc *très mauvaise*. » « S₁ a 4,5 de dioxygène, 8 de DBO₅, 30 de DCO : quelle qualité ? »
- ✓ « Moyenne, pour les trois mesures » : « Oui : 4,5 est entre 3 et 5 ; 8 entre 5 et 10 ; 30 entre 25 et 40. »
- ✗ « Bonne, car elle est avant la décharge » (E4) : « Être en amont ne donne pas une note. Seules les mesures la donnent. » Indice : « Dans quelle colonne tombe 4,5 ? »
- ✗ « Mauvaise, car sa DBO₅ dépasse 5 » (E9) : « Au-dessus de 5, on entre dans *moyenne*, jusqu'à 10. » Indice : « Quelles sont les deux bornes autour de 8 ? »

**11. `chaine`, M (`ctl: lignes`)** · 1 pt · sujet « expliquer par une chaîne »
- Scène : `carte` : S₁, la décharge, S₂ ; aucune flèche.
- Texte : la question 1-b, mot pour mot. « Pose les maillons, de la cause à la mesure. »
- Ordre : « la décharge apporte de la matière organique » → « les bactéries se multiplient » → « les bactéries consomment plus de dioxygène » → « le dioxygène dissous diminue en S₂ ».
- Intrus : « la décharge absorbe le dioxygène de l'eau », retour « Une décharge ne respire pas. Qui respire ici ? »
- Après : la ligne du corrigé, mot pour mot. « Le corrigé passe directement de la décharge aux bactéries ; notre premier maillon dit pourquoi elles se multiplient. »

**12. `bac-copie`, exemple commenté (`deriv`, lignes révélées)** · question 1 entière, 2,5 pts
- Scène : la copie à gauche, raison et points à droite.
- Texte : « La question 1 en entier, comme on l'écrit sur une copie. » « Avant chaque ligne, dis-toi quel verbe elle sert : *décrire*, *déduire* ou *expliquer*. »
- Lignes, mot pour mot du corrigé : la description des trois mesures, avec départ et arrivée (0,5) ; la qualité de S₁, moyenne (0,5) ; celle de S₂, très mauvaise (0,5) ; la chaîne (1).

**13. `claire`, P** · sujet « la potabilité »
- Scène : un verre d'eau limpide ; aucune analyse.
- Texte : « L'eau d'un puits est limpide et sans odeur. » « Personne ne l'a encore analysée. » « Peut-on la boire ? »
- « Oui : une eau polluée se verrait, ou elle sentirait » (E4) : « Une bactérie ne se voit pas dans un verre. Regarde l'analyse. »
- « On ne peut pas le savoir sans une analyse » (`vrai`) : « Oui : on juge une eau par une mesure et une norme. »
- « Non : l'eau d'un puits est toujours polluée » : « Certains puits sont bons. Tu en verras deux au bac 2025. »
- Après : l'analyse apparaît : 20 bactéries fécales dans 100 mL. « La norme du sujet 2025 en demande zéro : cette eau n'est pas potable. *Très peu* ne suffit pas. »

**14. `habitants`, Q** · sujet « l'indice biotique »
- Scène : la vase et ses animaux, lundi ; ceux qui manquent sont en pointillé.
- Texte : « Lundi, l'eau d'une rivière est bien oxygénée. » « Dans la vase, les animaux qui ont besoin de beaucoup de dioxygène ont disparu. » « Que conclus-tu ? »
- ✓ « L'eau a manqué de dioxygène avant lundi » : « Oui : les animaux gardent la trace du passé. C'est l'idée de l'[[ib|indice biotique]]. »
- ✗ « L'eau est bonne : la mesure de lundi le prouve » (E6a) : « Elle le prouve pour lundi. Qu'a vécu la vase avant ? » Indice : « Pourquoi ces animaux seraient-ils partis ? »
- ✗ « La mesure de lundi est fausse : il faut la refaire » : « Les deux peuvent être vraies : elles ne parlent pas du même moment. » Indice : « Un rejet peut-il s'arrêter ? »
- Après : « Pour l'eau, on compte les animaux de la vase : IB. Pour un sol, on fait pareil : [[ibqs|IBQS]]. » C'est l'item 2025 R, III-3.

### Partie 3. Trop d'engrais

**15. `algues`, P**
- Scène : un lac en coupe, des algues en surface ; le fond est caché.
- Texte : « Des engrais arrivent dans un lac. » « En surface, les algues se multiplient, et elles produisent du dioxygène. » « Que devient le dioxygène au fond du lac, à la fin de l'été ? »
- « Il augmente, grâce aux algues » (E2) : « Le jour et en surface, oui. Mais ces algues meurent, tombent au fond, et des microbes les décomposent. »
- « Il diminue, malgré les algues » (`vrai`) : « Oui : mortes, elles deviennent de la matière organique. Au fond, des microbes la décomposent en respirant. »
- « Il ne change pas : le fond est trop loin » : « Les algues mortes tombent. Le fond reçoit tout ce que la surface a produit. »
- Après : « Et en surface, les algues font de l'ombre : plus bas, les plantes ne reçoivent plus de lumière. »

**16. `ordre`, M (`ctl: lignes`)** · 0,5 pt · sujet « l'eutrophisation dans l'ordre » · tag « Sciences Physiques, 2025 rattrapage »
- Scène : cinq cartes mêlées.
- Texte : l'item III-4 et ses cinq évènements, mot pour mot. « Range-les, de la cause à la conséquence. »
- Réponse officielle : c, « 4 → 3 → 5 → 2 → 1 ».
- Erreur attendue : 1 avant 2 (E2), indice « De quoi meurent-ils ? » ; 2 avant 5, indice « Qui consomme le dioxygène au fond ? »
- Après : « On appelle ce phénomène l'[[eutrophisation|eutrophisation]]. »

**17. `rappel`, Q** · sujet « une eau trop chargée »
- Scène : une rivière, une laiterie ; aucune courbe.
- Texte : « Pause. Sans regarder en arrière. » « Une laiterie verse du lait dans une petite rivière. » « Que mesures-tu quelques kilomètres plus bas ? »
- ✓ « Moins de dioxygène : des microbes oxydent le lait » : « Oui : sucre, lait ou algues mortes, c'est la même histoire. »
- ✗ « Rien de spécial : le lait est un produit naturel » (E1) : « Naturel ne veut pas dire sans effet. Trop de matière organique vide l'eau de son dioxygène. » Indice : « De quoi se nourrissent les microbes de la rivière ? »
- ✗ « Plus de dioxygène : les microbes sont bien nourris » (E2) : « Bien nourris, ils respirent davantage : ils en consomment plus. » Indice : « Un microbe qui respire prend-il ou donne-t-il du dioxygène ? »

**18. `sahla`, M (`ctl: lignes`)** · 1,5 pt pour la question entière · sujet « expliquer un décalage » · tag « Sciences Physiques, 2024 rattrapage »
- Scène : `courbe` : quatre périodes, mois de rejet marqués ; à côté, les trois lignes de description du corrigé, mot pour mot (0,25 chacune).
- Texte : « Les huileries versent leurs [[margines|margines]] pendant les périodes 1 et 3. » « Le barrage s'eutrophise pendant les périodes 2 et 4. » « Explique ce retard, maillon par maillon. »
- Ordre : « les huileries rejettent des margines (périodes 1 et 3) » → « les margines enrichissent l'eau en matière organique, azote et phosphates » → « les algues et les bactéries se multiplient (périodes 2 et 4) » → « le degré d'eutrophisation monte vers 5 UA ».
- Intrus : « les algues se multiplient (périodes 1 et 3) », retour « Lis la courbe : pendant ces périodes, elle reste près de 0,5. »
- Après : l'explication du corrigé (0,75). « Le sujet ne parle pas de la chaleur de l'été : ne l'écris pas comme une donnée. »

**19. `cout`, Q** · 0,75 pt · sujet « l'impact économique » · tag « Sciences Physiques, 2024 rattrapage »
- Scène : les barres du document 2, deux périodes.
- Texte : « Autre lieu : la station M'kansa rend potable l'eau de l'oued Sebou. » « Quand les huileries travaillent, la chaux passe de 10 à 90 mg/L, et le mètre cube de 0,87 à 5,12 dirhams. » « Quel lien écris-tu ? »
- ✓ « margines rejetées → eau plus polluée → plus de réactifs → coût plus élevé » : « Oui : c'est la chaîne du corrigé. L'économie est au bout. »
- ✗ « margines rejetées → huileries plus actives → coût plus élevé pour la ville » : « Les deux bouts sont là. Il manque ce que fait la station. » Indice : « Que montrent les barres du document ? »
- ✗ « margines rejetées → eau plus polluée → poissons morts → coût plus élevé » : « Le document parle de réactifs, pas de poissons. Reste dans ses données. » Indice : « Que met la station dans l'eau ? »

**20. `nappe`, Q** · sujet « la pollution de la nappe »
- Scène : `carte` en coupe : champ, sol, nappe, puits ; aucun trajet.
- Texte : « Un agriculteur met plus d'engrais que ses plantes n'en prennent. » « Son puits est à cent mètres, loin de toute rivière. » « Comment les nitrates y arrivent-ils ? »
- ✓ « L'eau les dissout, puis s'infiltre jusqu'à la nappe » : « Oui : pluie ou irrigation, l'eau descend et emporte les nitrates. »
- ✗ « Ils n'y arrivent pas : le sol les retient tous » (E7) : « Le sol retient bien certaines substances, mais les nitrates sont très solubles : ils suivent l'eau. » Indice : « Que devient du sel dans l'eau ? »
- ✗ « Le vent les pousse, puis ils tombent dans le puits » : « Un puits couvert en contient aussi. Le chemin est sous tes pieds. » Indice : « D'où vient l'eau d'un puits ? »
- Après : « Le fumier aussi : dans le sol, l'ammoniac devient nitrate, puis l'eau de pluie l'emporte. C'est la chaîne du corrigé 2017 (1,25 pt). »

**21. `sante`, Q** · 0,5 pt · sujet « de l'engrais à la santé » · tag « Sciences Physiques, 2025 normale »
- Scène : six barres et la ligne des 50 ; aucune couleur de verdict.
- Texte : la question 1, mot pour mot. « Le seuil tolérable est 50 mg/L. Lis chaque barre. » « Quelle conclusion tires-tu du document 1 ? »
- ✓ « Quatre puits sur six sont pollués, car ils dépassent 50 mg/L » : « Oui : P1 (40) et P6 (45) sont dessous ; P2 à P5 vont de 90 à 140, d'après le corrigé. »
- ✗ « Les six puits sont pollués, car tous contiennent des nitrates » (E9) : « En contenir ne suffit pas : c'est le seuil qui juge. P1 et P6 sont dessous. » Indice : « Combien de barres passent la ligne des 50 ? »
- ✗ « Les six puits sont pollués, car leur moyenne dépasse 50 mg/L » (E6a) : « La moyenne dépasse bien 50. Mais on ne boit pas une moyenne : chaque puits se compare au seuil. » Indice : « Que vaut P1, tout seul ? »
- Construction : nos relevés des barres de P2 à P5 vont de 95 à 135 ; dessiner nos relevés, accepter 90 à 140.

**22. `maladie`, M (`ctl: lignes`)** · 1 pt · sujet « de l'engrais à la maladie »
- Scène : le document 2, une étude faite en Allemagne sur 745 enfants atteints ; les barres de l'étape d'avant, réduites.
- Texte : « Le document 2 : 97,3 % des cas de [[methemoglobinemie|méthémoglobinémie]] viennent d'une eau riche en nitrates. » « C'est une maladie du sang. » « Construis la mise en relation. »
- Ordre : « des engrais azotés sont utilisés en grande quantité » → « les nitrates dépassent 50 mg/L dans l'eau des puits » → « des habitants boivent l'eau des puits » → « la méthémoglobinémie devient possible ».
- Intrus : « les nitrates font pousser des algues dans les puits », retour « C'était le lac. Un puits est à l'ombre, et on parle ici de santé. »
- Après : la chaîne du corrigé, mot pour mot (0,75), et sa ligne sur le document 2 (0,25). Document 2, mot pour mot : « La méthémoglobinémie, est une maladie qui empêche le sang de transporter efficacement le dioxygène dans le corps. 97,3 % des cas atteints par cette maladie sont directement liés à une consommation des eaux de puits contaminée par les nitrates. 8,6 % des personnes atteintes sont décédées à cause de cette maladie. »

### Partie 4. Un lac, une moule, une anguille

**23. `grebes`, P** · tag « Clear Lake, Californie »
- Scène : le lac, le plancton (5 mg/kg), le poisson et le grèbe sans valeur.
- Texte : « On traite un lac contre des moucherons, avec un pesticide très dilué. » « Dans le plancton, on en trouve 5 mg par kg. » « Que trouve-t-on dans la graisse des grèbes, des oiseaux qui mangent les poissons du lac ? »
- « Presque rien : le produit s'est dilué en route » (E3) : « Dilué dans l'eau, oui. Dans les oiseaux, on a mesuré 1600 mg par kg. L'étape suivante cherche pourquoi. »
- « À peu près autant : 5 mg par kg » : « On a mesuré 1600 mg par kg : trois cents fois plus. L'étape suivante cherche pourquoi. »
- « Des centaines de fois plus que dans le plancton » (`vrai`) : « Oui : 1600 mg par kg ont été mesurés dans leur graisse. »

**24. `monte`, Q** · sujet « la bioamplification »
- Scène : trois maillons : plancton 5, poisson sans valeur, grèbe 1600.
- Texte : « Dans le plancton : 5 mg par kg. Dans la graisse des grèbes : 1600. » « Personne n'a rajouté de pesticide. » « D'où vient l'écart ? »
- ✓ « Le pesticide avalé reste, repas après repas » : « Oui : il s'élimine très lentement. Dans un organisme : [[bioaccumulation|bioaccumulation]]. D'un maillon à l'autre : [[bioamplification|bioamplification]]. »
- ✗ « L'animal en fabrique lui-même en grandissant » (E10) : « Aucun animal n'en fabrique. Tout vient de ce qu'il avale. » Indice : « Que mange un poisson, chaque jour ? »
- ✗ « Le pesticide du lac devient plus fort avec le temps » : « Dans l'eau, il reste dilué. C'est dans les corps qu'il se concentre. » Indice : « Où a-t-on mesuré 1600 : dans l'eau, ou dans l'oiseau ? »
- Après : la chaîne du sujet 2023 R, de 0,0025 à 124 ppm. « Son corrigé attend *bioamplification*, et accepte *bioaccumulation*. »

**25. `moule`, Q** · 0,75 pt · sujet « l'eau et le mollusque » · tag « Sciences Physiques, 2019 normale »
- Scène : le document 3, été et automne.
- Texte : « Plage d'Anza, automne 2010 : 0,32 ng/L de pesticide dans l'eau, 985 ng/kg dans un mollusque. » « Environ 3 000 fois plus. » « Il se nourrit en filtrant l'eau de mer. Pourquoi cet écart ? »
- ✓ « Le pesticide de l'eau filtrée reste dans son corps » : « Oui : c'est l'explication du corrigé (0,5), avec le mot *bioaccumulation*. »
- ✗ « Il vit là où l'eau de mer est la plus polluée » : « L'eau et l'animal viennent de la même plage. L'écart est entre les deux. » Indice : « Où a-t-on prélevé l'eau ? »
- ✗ « Il est en bout de chaîne et mange des poissons » : « Il filtre l'eau : il est au début de la chaîne. » Indice : « Relis comment il se nourrit. »
- Après : les deux saisons, comme la question le demande : été, 0,80 et 1920. « Et 985 divisé par 0,32 : ce rapport porte un nom. Tu le retrouveras. »

**26. `hypothese`, Q** · 1 pt · sujet « vérifier une hypothèse » · tag « Sciences Physiques, 2016 normale »
- Scène : `table` : le document 3, trois métaux et leurs normes (µg/g de poids frais).
- Texte : « Dans le Sebou, l'anguille se fait rare. Hypothèse 1 : les barrages. Hypothèse 2 : la pollution par les usines. » « Dans l'anguille, trois métaux dépassent les normes ; tous viennent des usines, dit le sujet. » « Laquelle est vérifiée ? »
- ✓ « L'hypothèse 2 : ces métaux d'usine dépassent les normes » : « Oui : mercure 0,58 pour 0,5 ; plomb 0,51 pour 0,4 ; cadmium 0,16 pour 0,1. »
- ✗ « L'hypothèse 1 : les barrages empêchent de migrer » : « C'est possible, et la carte montre des barrages. Mais aucune mesure du sujet ne teste leur effet. » Indice : « Quelle hypothèse a des mesures pour elle ? »
- ✗ « Aucune : dépasser une norme ne veut rien dire » : « La norme dit ce qui est normal dans l'anguille. La dépasser est une donnée. » Indice : « Compare chaque métal à sa norme. »
- Après : « Ces données soutiennent l'hypothèse 2. Elles ne prouvent pas que les barrages n'ont aucun effet. »

**27. `cochenille`, Q** · 0,5 pt · sujet « un pesticide qui n'agit plus » · tag « Sciences Physiques, 2019 normale »
- Scène : `courbe` : le nombre de cochenilles par arbre, avec le DDT et avec la [[lutte-biologique|lutte biologique]] (un insecte prédateur), périodes 1 et 2.
- Texte : « Période 1 : le DDT fait chuter les cochenilles plus vite que leur prédateur. » « Période 2 : on continue le DDT, et elles redeviennent nombreuses. » « Pourquoi ? »
- ✓ « Les cochenilles résistantes survivent et se multiplient » : « Oui : le corrigé attend le mot *résistance* (0,5). »
- ✗ « Les cochenilles se sont habituées, une par une, au DDT » : « Aucune n'apprend à résister. Quelques-unes résistaient déjà, et elles seules ont eu des petits. » Indice : « Qui survit au traitement ? »
- ✗ « Le DDT ne s'accumule pas, donc il a quitté les arbres » : « Le sujet dit que le traitement continue. » Indice : « Qu'est-ce qui a changé : le produit, ou l'insecte ? »
- Après : la question 4 et son corrigé, mot pour mot (1 pt). « Une [[alternative|alternative]] se défend avec deux raisons : elle marche, et elle ne pollue pas. »

### Partie 5. Au bac : à toi

**28. `bac-puits`, Q** · question 2, 1 pt · sujet « montrer un impact » · tag « Sciences Physiques, 2025 normale »
- Scène : le document 3, six puits ; la donnée 2 sur les fosses septiques.
- Texte : la question 2, mot pour mot. « La norme du sujet : zéro bactérie fécale. » « Quelle phrase finit ta réponse ? »
- ✓ « P2 à P5 dépassent la norme, zéro bactérie : eau non potable, à cause des fosses » : « Oui : la norme, le verdict, la cause. »
- ✗ « P2 à P5 contiennent bien plus de bactéries que P1 et P6, à cause des fosses » : « La comparaison est juste. Il manque la norme, et le mot *potable*. » Indice : « Quel mot de la question n'apparaît pas ? »
- ✗ « Les six puits dépassent la norme, zéro bactérie : eau non potable, à cause des fosses » (E9) : « P1 et P6 ont zéro bactérie : ils respectent cette norme. » Indice : « Regarde P1 et P6. »
- Après : les quatre lignes du corrigé, 0,25 chacune. « N'oublie pas P1 et P6 : le corrigé dit aussi qu'ils sont potables. »

**29. `bac-comparer`, M (`ctl: lignes`, assembler une phrase)** · question 3a, 1,5 pt · sujet « comparer, puis déduire »
- Scène : le document 4, sans la colonne des normes.
- Texte : la question 3-a, mot pour mot. « Deux verbes. Commence par la DBO₅. » « Construis la comparaison, puis la déduction. »
- Blocs : « La DBO₅ baisse » · « de 455 mg/L à l'entrée » · « à 73 mg/L à la sortie » · « donc le traitement réduit la matière organique ».
- Intrus : « à 100 mg/L à la sortie », retour « 100, c'est la DCO. Garde la même ligne du tableau. » ; « donc le traitement rend l'eau propre » (E9), retour « Baisser n'est pas passer sous une norme. Dis seulement ce que la station *fait*. »
- Après : les trois autres comparaisons (0,25 chacune), puis la déduction du corrigé, mot pour mot (0,5).

**30. `bac-irrigation`, Q** · question 3b, 0,5 pt · sujet « juger ligne par ligne »
- Scène : le document 4 avec la colonne des normes, sans couleur.
- Texte : la question 3-b, mot pour mot. « Le tableau donne quatre mesures à la sortie, et quatre normes. » « Lesquelles cites-tu ? »
- ✓ « La DBO₅, la DCO et les coliformes » : « Oui : ces trois-là dépassent. Les streptocoques sont à 10³, et la norme est ≤ 10³. »
- ✗ « Les quatre mesures du tableau » (E9) : « Relis les streptocoques : 10³ pour une norme ≤ 10³. Ils sont à la norme. » Indice : « Que veut dire le signe ≤ ? »
- ✗ « Seulement les deux sortes de bactéries » : « 73 pour une norme de 10, 100 pour 40 : la matière organique dépasse aussi. » Indice : « Compare aussi les deux premières lignes. »

**31. `bac-mesures`, M (`ctl: schema`, relier), puis écrire** · question 4, 0,5 pt · sujet « à chaque cause sa mesure »
- Scène : quatre causes, quatre mesures, mêlées.
- Texte : la question 4, mot pour mot. « Une bonne mesure répond à une cause. » « Relie chaque cause à sa mesure. »
- Paires : « un champ trop fertilisé » et « mettre moins d'engrais azotés » ; « des maisons sans égout » et « construire un réseau d'assainissement » ; « un insecticide répandu chaque année » et « libérer un prédateur de l'insecte » ; « une usine qui rejette du cadmium » et « traiter les rejets avant l'oued ».
- Erreur : « Cette mesure est utile, mais elle n'agit pas sur cette cause. »
- Ensuite, sur une feuille : « Écris deux mesures pour la Moulouya. » Comparaison avec les trois du corrigé 2018 N, puis les quatre du corrigé 2025 N, mot pour mot. « Toute mesure logique est acceptée. »

**32. `retour-poissons`, M (`ctl: lignes`)** · question 2, 1,75 pt · sujet « expliquer la mort des poissons » · tag « Sciences Physiques, 2018 normale »
- Scène : le document 5 de 2018 N.
- Texte : la question 2, mot pour mot. « Le tableau a une référence, S1. » « Construis la réponse : une comparaison, puis la chaîne. »
- Ordre : « par rapport à S1, le dioxygène chute en S2 (0) et en S3 (1,2) » → « la sucrerie et la ville de Zaio rejettent de la matière organique » → « les microbes oxydent cette matière et consomment le dioxygène » → « les poissons manquent de dioxygène et meurent ».
- Intrus : « un métal s'accumule dans les poissons », retour « Aucune mesure du document ne porte sur un métal. » La comparaison est acceptée au début ou après les rejets.
- Après : les quatre parts du corrigé et leurs points (0,5 · 0,5 · 0,5 · 0,25), mot pour mot. Puis le pari de l'étape 1, réponse à chacun : dioxygène « Oui. » ; poison « Le sujet cite des rejets chimiques, sans les mesurer. » ; température « Le sujet ne la donne pas. Une eau chaude contient moins de dioxygène, mais pas zéro. »

**33. `bioplastique`, écrire puis comparer** · question 4, 2 pts · sujet « défendre une alternative » · tag « Sciences Physiques, 2023 rattrapage »
- Scène : le document 5 de 2023 R, bioplastique et plastique pétrochimique.
- Texte : la question 4, mot pour mot. « Écris ta réponse sur une feuille : une différence par ligne du tableau. » « Coche ce que tu as écrit. »
- Le tableau a une cinquième ligne, le coût de production, « Elevé » pour le bioplastique : c'est un inconvénient. Le corrigé n'en parle pas ; la leçon le dit après, sans le lui attribuer.
- Liste : « les ressources : renouvelables contre épuisables » ; « le besoin en pétrole » ; « les gaz à effet de serre » ; « la toxicité » ; « deux solutions de plus ». Case manquante : « Relis cette ligne du tableau et ajoute la phrase. »
- Après : le corrigé, mot pour mot (0,25 × 4, puis 0,5 × 2).

**34. `seul-fbc`, Q numérique, puis écrire** · question 2, 1 pt (corrigé introuvable : réponse déduite) · sujet « le facteur de bioconcentration » · tag « Sciences Physiques, 2026 rattrapage »
- Scène : le document 3 de 2026 R.
- Texte : la question 2, mot pour mot, et le document 3. « FBC : concentration dans les moules, divisée par concentration dans l'eau. » « Moules 1,44 mg/kg ; eau 0,0006 mg/L. Calcule. »
- Attendu 2400 (tolérance 2 %). Reconnus : 0,00042 (division retournée) « Tu as divisé l'eau par la moule. Le facteur dit combien de fois *plus* dans la moule. » ; 24 ou 240 « Compte les zéros : 0,0006 = 6·10⁻⁴. »
- Ensuite, sur une feuille : « Explique ce nombre. » Modèle (déduit, indicatif) : « 2400 est entre 2000 et 5000 : le cadmium est bioaccumulable. La moule filtre l'eau et élimine très peu de cadmium : il s'accumule dans ses tissus. »

**35. `seul-decision`, Q** · question 4, 1 pt (déduit) · sujet « justifier par une norme »
- Scène : le document 2, la donnée 4 et le document 4 (effets du cadmium chez la souris).
- Texte : la question 4, mot pour mot. « Écris d'abord ta réponse sur une feuille. » « En S₂, les moules ont de 4,5 à 7,1 mg/kg de cadmium ; l'interdiction commence à 2. Quelle réponse ressemble à la tienne ? »
- ✓ « S₂ dépasse 2 toute l'année, et le cadmium nuit à la santé » : « Oui : la norme, la mesure, et la raison de la norme. Le document 4 porte sur des souris : dis-le. »
- ✗ « S₂ dépasse la limite de 2 mg/kg pendant toute l'année » : « C'est juste, et c'est la moitié. Il manque pourquoi on interdit : l'effet sur la santé. » Indice : « La question demande aussi *l'importance de la décision*. »
- ✗ « S₂ est près d'une usine, donc ses moules sont dangereuses » : « L'usine est une cause possible. Ce qui interdit, c'est la mesure face à la limite. » Indice : « Quelle valeur compares-tu à 2 ? »

**36. `definir`, Q** · 0,5 pt · sujet « définir l'eutrophisation » · tag « Sciences Physiques, 2021 rattrapage »
- Scène : aucune.
- Texte : « En première partie, on te demande de définir. Ici : *eutrophisation*. » « Écris ta définition sur une feuille. » « Laquelle a tout ce qu'il faut ? »
- ✓ « La prolifération d'algues dans une eau trop riche en matières minérales et organiques » : « Oui : ce qui se passe, et pourquoi. »
- ✗ « La prolifération d'algues dans une eau très riche en dioxygène, du fond à la surface » (E2) : « Les algues y sont. La cause est l'enrichissement, et le fond manque de dioxygène. » Indice : « Qu'est-ce qui nourrit les algues ? »
- ✗ « La mort des poissons dans une eau trop riche en pesticides et en métaux lourds » : « Tu décris une intoxication. Ici, tout commence par des algues. » Indice : « Quel est le premier évènement de la chaîne ? »
- Après : la définition du corrigé, mot pour mot.

### Partie 6. Bilan

**37. `fin`**
- Quatre lignes : « Trop de matière organique : le dioxygène manque. » · « Trop d'engrais : algues, puis manque de dioxygène. » · « Un toxique qui ne part pas : il s'accumule. » · « Une eau se juge à une norme, ligne par ligne. »
- Les gestes : « Référence d'abord. Même mesure, deux stations. Verdict par la norme. Puis la chaîne, de la source à la mesure. » Puis « piège → exercice » (§6).

## 6. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| E1 | Un déchet naturel ne pollue pas | `rappel` | `flacon`, `sahla` | G3 |
| E2 | Plus d'algues ou de microbes, donc plus de dioxygène | `algues` | `ordre`, `rappel` | G3 |
| E3 | Diluer suffit | `grebes` | `monte` | G5 |
| E4 | Une eau claire est potable ; en amont, elle est bonne | `claire` | `grille` | G4 |
| E5 | La DBO₅ est du dioxygène présent dans l'eau | `dbo5` | `dco` | G1 |
| E6a | Une seule mesure suffit | `habitants` | `sante` | G2 |
| E6b | On peut comparer sans référence | `reference` | | G2 |
| E7 | Le sol retient tout | `nappe` | | G3 |
| E8 | Le dioxygène est au plus bas à la sortie du tuyau | `courant` | | G6 |
| E9 | Juger un tableau en bloc, sans lire chaque ligne face à la norme | `bac-irrigation` | `grille`, `sante`, `bac-puits`, `bac-comparer` | G2, G4 |
| E10 | L'animal fabrique le toxique | `monte` | | G5 |

E1 à E4 et E6a viennent de la bible (M2, M4). E5, E6b, E7 à E10 sont de nous, d'après les pièges des sujets.

## 7. Histoire : une place, à prédire

**Clear Lake, Californie** (`grebes`). Un pesticide, le DDD, est répandu en 1949, 1954 et 1957 contre des moucherons ; les grèbes meurent ; 5 ppm dans le plancton, 1600 ppm dans la graisse des grèbes.
[S : Rachel Carson, *Silent Spring*, 1962, [extrait](https://oicr.squarespace.com/s/Rachel-Carson-Surface-Waters-and-Underground-Seas-Silent-Spring-38-51.pdf) ; Hayes et al. 2022 et EPA HERO 3061006, extraits]
- Ne pas citer le rapport à l'eau : le livre écrit « 25 fois » là où 5 ppm pour 0,02 ppm donnent 250.
- Ne pas dire que le DDD a tué seul les grèbes : d'autres causes sont discutées, dont le mercure.
- Second appui, même idée : Woodwell, Wurster et Isaacson, *Science* 156, 821 (1967), 0,04 ppm dans le plancton, 75 ppm chez un goéland. [S]

**Hors du fil** : Minamata et John Snow (bible, M2 et M4), sans pari utile de plus ; une fiche au plus.

## 8. Faits et sources

| Fait | Étape | Source |
|---|---|---|
| Creux de dioxygène en aval, puis remontée | `courant`, `remonte` | [S : modèle de Streeter et Phelps, 1925, étude de l'Ohio, [Wikipedia](https://en.wikipedia.org/wiki/Streeter%E2%80%93Phelps_equation), [CSU Sacramento](https://www.csus.edu/indiv/j/johnstonj/ce170/lab/dosag/sag_bkg.html)] |
| DBO₅ et DCO : définitions | `dbo5`, `dco` | sujet et corrigé 2019 R, IV |
| Nitrates, 50 mg/L, méthémoglobinémie du nourrisson au biberon | `sante` | [V : [OMS](https://www.who.int/docs/default-source/wash-documents/wash-chemicals/nitrate-nitrite-chemical-fact-sheet.pdf)] ; sujet 2025 N |
| « absence totale des coliformes et des streptocoques » | `claire` | Donnée du sujet 2025 N, non retrouvée telle quelle à l'OMS |
| Maladies transmises par une eau souillée : choléra, typhoïde, dysenterie, hépatite A | fiche | [S : [OMS, eau potable](https://www.who.int/fr/news-room/fact-sheets/detail/drinking-water)] |
| Eutrophisation : apports d'azote et de phosphore | `algues`, `ordre` | [S : expertise CNRS, Ifremer, INRA, Irstea, 2017, [hal-02791790](https://hal.inrae.fr/hal-02791790)] ; corrigés 2016 R, 2025 R |
| Indice biotique : invertébrés aquatiques | `habitants` | sujet 2019 R ; [S : [notice IBGN](https://www.nouvelle-aquitaine.developpement-durable.gouv.fr/), extrait]. Aucune durée n'est dite |
| Rapport CF/SF, seuil 0,7 (« origine animale (et non humaine) ») | exercice | Donnée du sujet 2017 N, qui ne donne aucun autre seuil ; indice abandonné selon l'[INSPQ](https://www.inspq.qc.ca/node/1854) |
| Cadmium : reins, os, cancérogène certain | `seul-decision` | [S : sante.fr, extrait] ; le document 4 de 2026 R porte sur des souris |
| Limite de 2 mg/kg de cadmium dans les moules | `seul-decision` | Donnée du sujet 2026 R ; l'arrêté 1950-17 existe ([ECOLEX/PNUE](https://leap.unep.org/)), la valeur n'y a pas été relue : la leçon écrit « d'après le sujet » |
| Phosphates sédimentaires du Maroc plus riches en cadmium que les roches magmatiques de Russie | G2 | Donnée du sujet 2026 R ; [S : presse, [Le Desk](https://ledesk.ma/enclair/cadmium-dans-les-engrais-ocp-nutricrops-un-temps-davance-sur-lagence-sanitaire-francaise/)]. Sujet discuté : rester sur les données de l'énoncé |

## 9. Sujets du bac utilisés

| Sujet | Rôle | État |
|---|---|---|
| 2018 N, exercice 3, Q1a | première comparaison (`reference`) | extrait lu une fois |
| 2022 R, exercice 3, Q1 | exemple commenté : norme puis chaîne (`grille`, `chaine`) | extrait lu une fois |
| 2025 N, exercice 3 | l'élève choisit les lignes (`sante`, `bac-puits` à `bac-mesures`) | extrait lu une fois ; barres du document 1 à ± 5 |
| 2018 N, Q2 | retour de l'énigme | extrait lu une fois |
| 2026 R, exercice 3, Q2 et Q4 | l'élève seul | corrigé introuvable : réponses déduites, à marquer « indicatif » |
| 2024 R, exercice 3 | `sahla`, `cout` | relu par un second lecteur |
| 2016 N, 2019 N, 2023 R | `hypothese` ; `moule`, `cochenille` ; `monte`, `bioplastique` | 2023 R relu ; les deux autres lus une fois |

## 10. Fiches de glossaire

`dbo5`, `dco`, `ib`, `ibqs` (les quatre définitions du sujet 2019 R), `eutrophisation` (corrigés 2016 R et 2021 R, mot pour mot, puis une ligne simple), `nitrates`, `methemoglobinemie`, `nappe`, `coliformes`, `station-epuration`, `margines`,
`bioaccumulation` (« augmentation de la concentration d'un polluant dans les tissus d'un organisme vivant », d'après 2023 N, III-3), `bioamplification` (d'un maillon à l'autre), `fbc`, `norme`, `lutte-biologique`, `alternative`, `maladies-hydriques`, `metaux-lourds`.

## 11. Gabarits d'exercices (`exercices/eaux.js`)

| Gabarit | Niv. | Capacité | Donné et demandé | Leurres (conception) |
|---|---|---|---|---|
| G1 `flacon-dbo` | 1 | 3.2.2 | O₂ au jour 0 et au jour 5, deux eaux. La DBO₅ (nombre), la plus chargée | O₂ restant (E5) ; somme ; l'eau qui garde le moins de demande |
| G2 `trois-stations` | 1 | 3.2.2, 3.4.1 | Une référence et deux stations, 4 mesures tirées dans les ordres de grandeur des sujets. La phrase qui compare ; combien de mesures dépassent la norme, dont une exactement à la limite quand la norme dit « ≤ » (jamais une valeur égale à une borne de la grille 2022 R) | description (E6b) ; valeur égale comptée comme dépassée ; verdict en bloc (E9) |
| G3 `chaine-causes` | 2 | 3.2.3, 3.2.4 | Une situation (sucrerie, margines, engrais, fosses, laiterie). Le maillon manquant ; l'ordre ; la conséquence économique | chaîne retournée ; O₂ qui augmente (E2) ; « naturel » (E1) ; sol qui retient tout (E7) |
| G4 `verdict-norme` | 2 | 3.4.1 | Un tableau de mesures et de normes. Potable ? irrigation ? Quelle mesure le prouve ? | eau claire (E4) ; norme lue à l'envers ; moyenne des puits (E6a) |
| G5 `chaine-alimentaire` | 2 | 3.2.2, 3.2.4 | Quatre maillons et leurs concentrations. Le rapport entre deux maillons (2 %) ; le terme ; le facteur de bioconcentration et sa classe | division retournée ; dilution (E3) ; bioaccumulation et bioamplification échangées (jamais quand le corrigé accepte les deux) |
| G6 `riviere` | 3 | 3.2.3, pour aller plus loin | La courbe O₂ du modèle, L tiré entre 8 et 28. Lire le creux et sa place (12 %) ; expliquer la remontée ; l'effet d'un rejet doublé | creux au tuyau (E8) ; creux déplacé par un rejet plus grand |
| G7 `mesures-hypotheses` | 1 | 3.2.1, 3.2.6, 3.4.2 | Une cause, quatre mesures ; deux hypothèses, un tableau. La mesure qui répond ; l'hypothèse que les données soutiennent | mesure utile pour une autre cause ; hypothèse plausible sans donnée |
| G8 `partie-un` | 1 | 3.2, 3.4 | Définir l'eutrophisation (2016 R, 2021 R), la nommer (2023 N) ; items officiels : 2016 R III-3 ; 2019 R II-2, II-3, IV ; 2020 N II-2, II-4 ; 2021 R III-1, III-2, IV-3, IV-4 ; 2023 N III-3 ; 2025 R III-3, III-4, IV-2 ; rapport CF/SF de 2017 N avec sa règle | ceux des sujets |
| G9 `alternative` | 2 | 3.2.6 | Deux solutions (pesticide ou prédateur ; bioplastique ou plastique) et un document en deux périodes ou en tableau. La plus efficace par période, la raison (résistance), la meilleure en tout | efficacité lue sur une seule période ; « habitués » ; solution choisie sans donnée |
| G10 `decrire-courbe` | 2 | 3.2.2, 3.4.1 | Une courbe en phases (forme 2016 N Q1, 2017 N Q4, 2019 N Q1a) ; un point à placer dans un diagramme de classement ou une culture arrosée d'eaux usées (forme 2021 N). Les phases avec dates et valeurs ; la classe ; le rendement **et** la contamination | phases sans valeurs ; « plus polluée, donc rendement plus faible » |

## 12. Points de science à surveiller

| Point | Ce que fait la leçon |
|---|---|
| Bioaccumulation et bioamplification | Deux mots, deux sens (`monte`). Le corrigé 2023 R accepte les deux : le dire |
| Azote ou phosphore ? | L'azote et le phosphore ensemble. Le phosphore limite souvent en eau douce : fiche seulement |
| Les algues produisent du dioxygène | Vrai, et dit. Le manque vient de leur décomposition, au fond |
| Matières en suspension et mort des poissons | Le corrigé 2018 N relie la charge en suspension à l'activité des microbes : garder sa phrase quand on le cite |
| « Un toxique ne part pas » | « Il part très lentement » dans une phrase au moins ; ne pas dire « jamais » |
| 2018 N, station 3 de la question 1 et station 3 de la question 2 | Deux documents, deux tableaux : ne pas mélanger 7,13 et 1,2 |
| Corrigé 2025 N, bactéries « /mL » | Le sujet dit « /100 mL » : garder le sujet |

## 13. Décidé, défauts à éviter

Décidé : l'eau et le vivant ensemble, parce que les sujets passent de l'un à l'autre (2016 N, 2019 N, 2026 R) ; l'énigme ouverte à l'étape 1 et refermée à l'étape 32 ; 3.4 enseigné par l'usage, sans partie à part ; l'opinion en leçon 3.
Défauts à éviter : décrire le creux avant `courant` ; annoncer le manque de dioxygène dans un titre de partie ; colorer la ligne qui dépasse avant la réponse ; faire de Jorf Lasfar un coupable au-delà des données du sujet.

## 14. Reste à vérifier

- Corrigé 2026 R : introuvable. Les réponses des étapes `seul-*` et de l'exercice qui en vient portent « réponse de la leçon ».
- Les sources [S] du §8 n'ont pas été relues sur l'original.
- Les valeurs lues sur les courbes des sujets (2019 N document 4, 2026 R documents 2 et 4) : lecture à l'œil, dite « lecture » à l'écran.

## 15. Critiques traitées (24 décembre 2026)

Deux lecteurs neufs (pédagogie, fidélité au bac), 36 constats. Vérifiés sur les sujets et corrigés 2016 N, 2017 N, 2018 N, 2019 N, 2022 R, 2023 R, 2024 R, 2025 N.
- **Retenu.** Erreurs : station 3 dite « proche » contre le corrigé, document 2 pris pour le 3, M'kansa confondue avec Sahla, barrages dits absents du sujet, moule « sans plancton ». Réponses données d'avance (`sante`, titre de la partie 4, `courant`, `habitants`). L'élève construit désormais six phrases ou chaînes. Ajoutés : `maladie`, `cochenille`, `bioplastique`, G9, G10. `bac-deduire` fondu dans `bac-comparer`.
- **Retenu autrement.** IBQS : une ligne à `habitants` et G8, pas une étape (items de première partie seulement). Eaux usées et irrigation (2021 N) : en exercice. Formuler un problème : en leçon 3.
- **Écarté.** « Lignes de `bac-copie` sans source » : le corrigé 2022 R, 1a, donne bien ces trois lignes et leurs points.

**Troisième lecture, avant d'écrire (24 décembre).** Sujets et corrigés rouverts.
- `sante` : le leurre « bons en moyenne » était contredit par la figure (la moyenne vaut environ 92) ; il devient « leur moyenne dépasse 50 ». Les trois options donnent désormais une raison : la bonne ne se reconnaît plus à sa forme.
- `bioplastique` : la ligne du coût manquait. `monte` : 1600 est mesuré dans la graisse, pas dans l'oiseau entier : le dire.
- Rapport CF/SF : le sujet 2017 N ne donne que le seuil 0,7. Barre de P4 : 135, pas 140. S₂ de 2026 R : jusqu'à 7,1.
- Les questions du bac, trop longues pour l'écran, vont dans l'énoncé replié, mot pour mot ; le texte de l'étape reste court.

**Relecture au navigateur, leçon écrite (24 décembre).** Écarts avec les étapes décrites plus haut.
- `claire` : « Personne ne l’a encore analysée » donnait la réponse, retiré.
- `moule` et `cochenille` : deux leurres étaient contredits par l’énoncé. Ils deviennent « l’écart vient des unités » et « le DDT perd sa force ». Écarté : « le prédateur a disparu, tué par le DDT », qui est une cause réelle de retour des ravageurs.
- `seul-decision` : les trois options ont deux parties ; la bonne ne se reconnaît plus à sa forme.

**Fichiers à déclarer** (kit 08) : les mêmes que pour `cycles` (`cycles-de-developpement.md`, fin du §14), avec `eaux`.
