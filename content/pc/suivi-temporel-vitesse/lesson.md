# Suivi temporel d'une transformation — vitesse de réaction

---

## R0 — Accroche : la teinte qui apparaît, minute après minute

Rappelle-toi la réaction de la leçon précédente : les ions peroxodisulfate $S_2O_8^{2-}$ et les ions iodure $I^-$ réagissent lentement pour donner des ions sulfate et du diiode $I_2$ — une espèce qui colore la solution d'une teinte jaune-brune de plus en plus marquée. Tu as utilisé cette teinte pour UNE SEULE chose : chronométrer la durée totale de la transformation. 40 minutes à température ambiante, 6 minutes à $50\,^\circ\text{C}$. Un chronomètre, un nombre, un point final.

Mais si, au lieu d'attendre la fin, tu mesurais l'intensité de cette teinte minute après minute, dès l'instant où tu mélanges les réactifs — et que tu portais chaque mesure sur un graphique, avec le temps en abscisse et la quantité de diiode formé en ordonnée ?

Avant de lire la suite, prends position, en une phrase : à quoi ressemblerait cette courbe, à ton avis ? Une droite qui monte à rythme constant, à la même vitesse du début à la fin ? Ou une courbe qui grimpe vite au tout début, puis de plus en plus lentement, jusqu'à devenir presque plate bien avant que tu n'aies arrêté ton chronomètre ?

[[checkpoint:cp-r0-predict]]

[[figure:prediction-avancement]]

Voici ce qu'on observe réellement, si on prend une mesure toutes les minutes : la courbe ne monte JAMAIS à rythme constant. Elle grimpe vite dès les premières minutes, puis ralentit sans cesse, et devient quasiment horizontale largement avant la « fin » que tu chronométrais dans la leçon précédente. Si tu avais prédit une droite, l'écart avec cette observation est justement ce qu'on va comprendre. Si tu avais deviné le ralentissement, la vraie question commence maintenant : comment transformer cette courbe en un nombre précis — une vitesse, à un instant donné, exprimée dans une unité — plutôt qu'une impression visuelle de « ça ralentit » ?

C'est exactement la promesse de la leçon précédente : mesurer une grandeur physique liée à l'avancement de la réaction, minute après minute, pour en tirer une vitesse chiffrée. C'est l'objet de cette leçon : comment suivre une transformation dans le temps, comment construire et lire sa courbe d'avancement $x(t)$, comment en extraire une vitesse volumique de réaction à n'importe quel instant, et comment repérer un repère de durée particulier, le temps de demi-réaction.

---

## R1 — Le mécanisme : suivre une transformation qui dure

### La condition pour qu'un suivi ait un sens

Suivre une transformation dans le temps, concrètement, ça veut dire choisir une grandeur physique qu'on peut mesurer facilement et à répétition — une couleur, une conductivité, un pH, un volume de gaz — et s'en servir comme substitut de l'avancement $x$, qu'on ne peut pas mesurer directement.

Pour que ce substitut soit utilisable, une seule condition compte vraiment : la grandeur mesurée doit varier de façon connue et monotone avec l'avancement — elle doit croître (ou décroître) tout du long, sans stagner ni changer de sens, pour qu'à chaque valeur mesurée corresponde une seule valeur de $x$. Si la grandeur choisie ne bouge pas du tout pendant que la réaction avance, ou si elle varie de façon ambiguë, le suivi ne dit rien : tu peux prendre autant de mesures que tu veux, tu ne sauras jamais où en est la transformation.

*Ce qu'on cherche ici, et pourquoi ce geste :* avant même de choisir UNE méthode de suivi, il faut vérifier que la réaction étudiée fait bien varier, de façon monotone, la grandeur que cette méthode mesure. C'est ce test — pas la disponibilité de l'appareil — qui décide si une méthode convient.

### Une méthode chimique : le titrage, par prélèvements bloqués

La méthode la plus générale, applicable à n'importe quelle transformation, est le **titrage** (dosage) : à intervalles réguliers, on prélève un petit volume du mélange réactionnel (une **prise d'essai**), puis on dose l'une des espèces qu'il contient pour en déduire l'avancement à cet instant précis.

Il y a un piège évident : un titrage prend du temps — plusieurs minutes, parfois. Si la réaction continuait à avancer DANS l'échantillon prélevé pendant qu'on le dose, le résultat du dosage ne représenterait plus l'avancement au moment du prélèvement, mais un avancement plus grand, mesuré trop tard. C'est pour ça qu'on réalise une **trempe** : on bloque brutalement la réaction dans l'échantillon, en général en le diluant fortement dans de l'eau glacée.

*Ce qu'on cherche ici, et pourquoi ce geste :* pourquoi une trempe fonctionne-t-elle ? Parce qu'elle actionne exactement les deux leviers établis au chapitre précédent, mais dans le sens qui ralentit : diluer l'échantillon abaisse fortement les concentrations des réactifs restants, et le refroidir abaisse fortement la température. Les deux facteurs cinétiques — concentration et température — s'effondrent en même temps, donc la vitesse de la réaction dans l'échantillon s'effondre elle aussi, jusqu'à devenir négligeable pendant la durée du dosage. La trempe ne stoppe pas la réaction au sens strict ; elle la ralentit assez pour que son avancement, à l'échelle de temps du dosage, reste pratiquement figé.

Le titrage a un défaut pratique : il est **destructif** (l'échantillon prélevé est consommé par le dosage) et **discontinu** (chaque point de la courbe $x(t)$ coûte un prélèvement, une trempe, et un dosage complet). Pour tracer une courbe précise, il faut donc répéter l'opération de nombreuses fois.

### Des méthodes physiques : continues, non destructives

Quand la réaction s'y prête, on préfère des méthodes physiques : elles mesurent en continu, sans prélever ni détruire l'échantillon, une grandeur directement liée à l'avancement.

- **La conductimétrie.** On mesure la conductivité de la solution en continu, à l'aide d'électrodes plongées dans le mélange. Elle convient quand la réaction met en jeu des ions dont la disparition ou l'apparition fait varier la conductivité globale de façon monotone avec $x$ (des ions consommés et des ions formés ne conduisent pas tous également). Elle ne convient pas à une réaction qui ne met en jeu aucune espèce ionique.
- **La pH-métrie.** On mesure le pH en continu, à l'aide d'une électrode. Elle convient quand la réaction consomme ou produit des ions oxonium $H_3O^+$ ou hydroxyde $HO^-$ — typiquement une réaction acide-base. Sur une réaction qui ne touche à aucun de ces ions, le pH resterait constant : inutile ici.
- **Le suivi manométrique ou la mesure de volume gazeux.** Quand la réaction dégage un gaz, on peut mesurer soit la pression dans une enceinte fermée à volume constant (elle augmente avec la quantité de gaz formé), soit le volume de gaz recueilli à pression constante (par déplacement d'eau dans une éprouvette renversée, par exemple). Dans les deux cas, la grandeur mesurée croît de façon monotone avec $x$, précisément parce que la quantité de gaz formé lui est directement proportionnelle.
- **La spectrophotométrie.** On mesure l'absorbance de la solution, à une longueur d'onde choisie, à l'aide d'un spectrophotomètre. Elle convient quand un réactif ou un produit est coloré : la loi de Beer-Lambert relie alors l'absorbance à la concentration de l'espèce colorée de façon directement proportionnelle — donc monotone avec $x$. Sans espèce colorée, l'absorbance ne dirait rien de l'avancement.

### Retour au fil rouge : pourquoi la spectrophotométrie convient ici

La réaction $S_2O_8^{2-} + 2I^- \rightarrow 2SO_4^{2-} + I_2$ produit du diiode $I_2$, une espèce colorée — c'est exactement la teinte jaune-brune que tu as déjà rencontrée. C'est donc un candidat naturel pour la spectrophotométrie : au lieu de se contenter d'observer la couleur à l'oeil pour chronométrer une fin de réaction, on mesure précisément l'absorbance de la solution minute après minute, et on en déduit la concentration de diiode formé à chaque instant. (La conductimétrie fonctionnerait aussi, dans son principe, puisque des ions sont consommés et formés dans cette réaction — mais on garde ici la spectrophotométrie, qui exploite directement la teinte déjà observée.)

C'est cette mesure — l'absorbance, convertie en concentration de diiode, convertie en avancement — qui va nous servir de matière première dans le chapitre suivant.

---

## R2 — Tableau d'avancement, $x(t)$ et vitesse volumique de réaction

### Reconstruire le tableau d'avancement

Reprends l'équation établie au chapitre précédent, et fixe des quantités de matière initiales concrètes. On mélange $n_0(S_2O_8^{2-}) = 5{,}0\ \text{mmol}$ d'ions peroxodisulfate avec $n_0(I^-) = 40\ \text{mmol}$ d'ions iodure (en large excès), dans un volume total $V = 100\ \text{mL} = 0{,}100\ \text{L}$ qu'on suppose constant tout au long de la transformation.

| | $S_2O_8^{2-}$ | $2I^-$ | $2SO_4^{2-}$ | $I_2$ |
|---|---|---|---|---|
| État initial ($t=0$) | $5{,}0$ | $40$ | $0$ | $0$ |
| À l'avancement $x$ | $5{,}0 - x$ | $40 - 2x$ | $2x$ | $x$ |

(quantités en mmol)

*Ce qu'on cherche ici, et pourquoi ce geste :* pour trouver l'avancement maximal $x_{max}$, on identifie le réactif limitant — celui qui s'annule le premier. $S_2O_8^{2-}$ s'annule pour $x = 5{,}0\ \text{mmol}$ ; $I^-$ ne s'annulerait que pour $x = 20\ \text{mmol}$ (bien au-delà). C'est donc $S_2O_8^{2-}$ qui est limitant, et en admettant que la réaction est totale :

$$x_{max} = 5{,}0\ \text{mmol}$$

### De la couleur à l'avancement : $x(t)$

Ce que tu connaissais déjà du tableau d'avancement, c'était son état final — une seule valeur de $x$, celle atteinte quand la réaction s'arrête. Ici, la nouveauté, c'est de traiter $x$ comme une fonction du temps, $x(t)$ : à chaque instant $t$ après le mélange des réactifs, l'avancement a une valeur précise, comprise entre $0$ et $x_{max}$, et cette valeur augmente au fur et à mesure que la réaction progresse.

Le lien avec la mesure spectrophotométrique est direct : le diiode a un coefficient stoechiométrique de $1$ dans l'équation, donc sa concentration à l'instant $t$ vaut exactement $[I_2](t) = \dfrac{x(t)}{V}$. En mesurant l'absorbance (donc $[I_2]$) à chaque instant, on remonte donc directement à $x(t)$ en multipliant par $V$.

*Attention, un piège à noter :* ce lien direct entre concentration mesurée et $x/V$ ne fonctionne aussi simplement que parce que le coefficient de $I_2$ vaut $1$. Si on avait choisi de suivre une espèce de coefficient différent — les ions sulfate, par exemple, de coefficient $2$ — il aurait fallu diviser sa concentration par ce coefficient avant de l'assimiler à $x/V$. C'est justement pour éviter cette complication qu'on choisit ici de suivre le diiode.

### Définir la vitesse volumique de réaction

L'avancement $x(t)$ grimpe puis ralentit, comme tu l'as anticipé au chapitre 1 — mais « ça ralentit » n'est pas un nombre. Pour quantifier à quel rythme la réaction avance à un instant donné, on définit la **vitesse volumique de réaction** :

$$v = \frac{1}{V}\frac{dx}{dt}$$

**Pourquoi le $1/V$ ?** Imagine deux expériences strictement identiques en concentrations, mais où la seconde utilise un volume de solution deux fois plus grand que la première. Il y a alors deux fois plus d'entités réactives en tout dans la seconde expérience, donc $\dfrac{dx}{dt}$ y est environ deux fois plus grand — sans que la réaction soit, au sens chimique, « deux fois plus rapide » : les concentrations, donc la fréquence des chocs par unité de volume, sont identiques dans les deux cas. Diviser par $V$ élimine cette dépendance à la taille de l'échantillon : $v$ ne dépend plus que des conditions réelles de la réaction (concentrations, température), exactement comme une concentration (en mol/L) ne dépend pas de la taille de l'échantillon, contrairement à une quantité de matière brute (en mol).

**Unité.** $x$ s'exprime en mol, $t$ en seconde, $V$ en litre, donc :

$$[v] = \frac{\text{mol}}{\text{L}\cdot\text{s}} = \text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$$

C'est l'unité de référence. Si le graphe est gradué en minutes, on peut exprimer $v$ en $\text{mol}\cdot\text{L}^{-1}\cdot\text{min}^{-1}$, à condition de le préciser clairement — l'important est la cohérence de l'unité de temps utilisée.

[[figure:avancement-tangente]]

### Lecture graphique : la tangente, et comment l'estimer sans tangente tracée

$\dfrac{dx}{dt}$, à un instant $t$, c'est la pente de la tangente à la courbe $x(t)$ en ce point. Quand cette tangente est directement tracée sur un graphe (par exemple fournie dans un énoncé), on lit les coordonnées de deux points de cette droite et on calcule sa pente. Mais si on ne dispose que d'un tableau de mesures — comme ici — on peut estimer cette pente en traçant la **sécante** entre les deux points du tableau qui encadrent symétriquement l'instant visé.

*Ce qu'on cherche ici, et pourquoi ce geste :* pourquoi cette sécante symétrique approche-t-elle la tangente ? Parce que la tangente est la limite des sécantes quand les deux points qui l'encadrent se rapprochent l'un de l'autre. Une sécante prise juste avant et juste après l'instant visé, à distance égale, compense les écarts de premier ordre de part et d'autre — elle donne une bien meilleure approximation de la pente locale qu'une sécante prise uniquement après (ou uniquement avant) l'instant visé.

### Exemple travaillé : mesures sur la réaction $S_2O_8^{2-}/I^-$

Voici des valeurs de $x(t)$ obtenues par spectrophotométrie sur le mélange décrit plus haut ($n_0(S_2O_8^{2-}) = 5{,}0\ \text{mmol}$, $V = 0{,}100\ \text{L}$) :

<!-- Données changées le 2026-10-20 (critique de fidélité, pc-vagues-DE-fidelite.md ;
     LOCAL-TRANSITION §4.2 « Still open ») : l'ancien tableau (x = 0,0 ; 1,4 ; 2,5 ;
     3,4 ; 4,0 ; 4,3 ; 4,7 ; 4,85 ; 4,97) donnait t½ = 8 min, la réponse même du
     sommet r-bac (q3, t½ ≈ 8 min) et de deux entrées de bank.yaml : un élève qui
     retenait « t½ = 8 min » écrivait la réponse du sommet sans la méthode. t½ est
     désormais 12 min. 10 min était exclu aussi (réponse de l'item STV-14), comme
     4, 5, 6, 8, 11, 14, 15, 16, 24, 28 et 42 (déjà pris dans la notion).
     Valeurs = modèle x(t) = 5,0 × (1 − 2^(−t/12)) arrondi au centième de mmol
     (écart max 0,005 mmol). Deux décimales partout, et non une : arrondi au
     dixième, x(4 min) valait 1,0 mmol, le point exact (4 min ; 1,0 mmol) où
     r-variation lit SON t½ = 6 min (22 décembre : le sommet r-bac a été relu
     sur le scan, sa réponse est 4 min et non 8). Les quatre figures de x(t)
     (prediction-avancement, avancement-tangente, tangentes-decroissantes,
     temps-demi-reaction) tracent ce même modèle. Chaque valeur dérivée (0,146 ;
     2,4e-5 ; 0,0535 ; 8,9e-6 ; 0,017 ; rapports 2,7 et 15) a été cherchée dans
     exercises/bank/items/checkpoints : aucune n'y figure. Le rythme initial est
     écrit « un peu plus de 0,25 » (il vaut 0,2575) plutôt que « 0,26 », valeur
     de K dans une entrée de bank.yaml. L'item STV-11 cite ce tableau ; il a été
     mis à jour en même temps. -->

| $t$ (min) | $0$ | $4$ | $8$ | $12$ | $16$ | $20$ | $30$ | $40$ | $60$ |
|---|---|---|---|---|---|---|---|---|---|
| $x$ (mmol) | $0{,}00$ | $1{,}03$ | $1{,}85$ | $2{,}50$ | $3{,}02$ | $3{,}43$ | $4{,}12$ | $4{,}50$ | $4{,}84$ |

*Ce qu'on cherche ici, et pourquoi ce geste :* on veut $v$ à $t = 12\ \text{min}$. On construit la sécante entre les points encadrants $t = 8\ \text{min}$ et $t = 16\ \text{min}$, on en tire la pente, puis on divise par $V$ — jamais l'inverse.

$$\text{pente} \approx \frac{x(16) - x(8)}{16 - 8} = \frac{3{,}02 - 1{,}85}{8} \approx 0{,}146\ \text{mmol/min}$$

$$v(12\ \text{min}) = \frac{1}{V}\times\text{pente} = \frac{0{,}146\times10^{-3}}{0{,}100 \times 60}\ \text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$$

$$v(12\ \text{min}) \approx 2{,}4\times10^{-5}\ \text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$$

Garde cette valeur et ce tableau : ils reviennent dans les chapitres suivants.

[[checkpoint:cp-r2-vitesse-tangente]]

*Remarque en passant :* en toute rigueur, une transformation lente s'approche de son état final progressivement, de plus en plus lentement, sans qu'on puisse désigner un instant exact où elle « s'arrête » tout à fait — regarde la dernière ligne du tableau, $x$ s'approche de $x_{max} = 5{,}0\ \text{mmol}$ sans jamais l'atteindre exactement dans ces mesures. En pratique, on considère la transformation terminée dès que $x(t)$ ne varie plus de façon mesurable — dès que la courbe devient horizontale à l'oeil.

---

## R3 — Pourquoi la vitesse diminue au cours du temps

### Teste l'idée naïve avant de la croire : « la vitesse est constante »

Une intuition trompeuse consiste à imaginer une transformation chimique comme une voiture qui roulerait à vitesse constante : l'avancement progresserait alors régulièrement, au même rythme du début à la fin, et $x(t)$ serait une droite.

Regarde le tableau du chapitre 3 : entre $t=0$ et $t=4\ \text{min}$, $x$ gagne $1{,}03\ \text{mmol}$, soit un rythme d'un peu plus de $0{,}25\ \text{mmol/min}$. Entre $t=40$ et $t=60\ \text{min}$, $x$ ne gagne plus que $0{,}34\ \text{mmol}$ en $20$ minutes, soit $0{,}017\ \text{mmol/min}$ — environ $15$ fois moins vite. Une droite unique ne peut pas passer par des points aussi inégalement espacés : l'hypothèse « vitesse constante » est directement contredite par les mesures elles-mêmes.

### Ce que dit vraiment la vitesse volumique

$v(t)$ est **maximale tout au début** de la réaction (au tout premier instant, la pente de $x(t)$ est la plus raide de toute la courbe) et **diminue continûment** ensuite, en tendant vers zéro à mesure que la réaction s'achève.

[[figure:tangentes-decroissantes]]

Reprends le calcul du chapitre 3 : $v(12\ \text{min}) \approx 2{,}4\times10^{-5}\ \text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$. Calculons maintenant $v(30\ \text{min})$, avec la même méthode de sécante symétrique, en utilisant les points $t=20\ \text{min}$ et $t=40\ \text{min}$ du tableau :

$$\text{pente} \approx \frac{x(40) - x(20)}{40 - 20} = \frac{4{,}50 - 3{,}43}{20} = 0{,}0535\ \text{mmol/min}$$

$$v(30\ \text{min}) = \frac{1}{V}\times\text{pente} \approx 8{,}9\times10^{-6}\ \text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$$

La vitesse a été divisée par environ $2{,}7$ entre $t=12\ \text{min}$ et $t=30\ \text{min}$ : une chute nette, pas une petite variation.

### Le lien avec les chocs efficaces

Pourquoi cette chute ? Reviens au modèle du chapitre précédent : seuls les chocs efficaces entre entités réactives font avancer une transformation, et leur fréquence dépend directement de la concentration des réactifs — plus il y a d'entités par unité de volume, plus elles se croisent souvent.

Or regarde le tableau d'avancement du chapitre 3 : les quantités de réactifs restants, $5{,}0 - x$ pour $S_2O_8^{2-}$ et $40 - 2x$ pour $I^-$, DIMINUENT continûment à mesure que $x$ augmente. Moins de réactifs restants, c'est moins d'entités par unité de volume, donc moins de chocs par seconde, donc moins de chocs efficaces par seconde — donc une vitesse plus faible. C'est exactement le même mécanisme qu'aux chapitres 4 et 5 du chapitre précédent, appliqué non plus à une comparaison entre deux expériences différentes, mais à l'évolution d'UNE SEULE expérience au cours du temps : au fur et à mesure qu'elle avance, une transformation consomme ses propres réactifs, donc ralentit elle-même sa propre progression.

*Ce qu'on cherche ici, et pourquoi ce geste :* c'est une idée à bien distinguer de celles du chapitre précédent. Là-bas, on comparait deux expériences DIFFÉRENTES (concentrations initiales différentes, ou températures différentes) pour isoler l'effet d'un facteur. Ici, on regarde comment UNE SEULE expérience évolue dans le temps : les concentrations chutent au fil de la réaction elle-même, pas parce qu'on a changé les conditions de départ.

### Conséquence pratique

Puisque $v$ n'est pas constante, tu ne peux jamais obtenir une vitesse instantanée valable en divisant simplement « la quantité totale produite » par « le temps total écoulé » — ce calcul donnerait une vitesse MOYENNE sur tout l'intervalle, pas la vitesse à un instant précis. Pour connaître $v$ à un instant donné, il faut toujours revenir à la pente locale de la courbe $x(t)$ en ce point — la tangente, ou son estimation par sécante symétrique vue au chapitre 3.

[[checkpoint:cp-r3-vitesse-decroit]]

---

## R4 — Le temps de demi-réaction $t_{1/2}$

### Définition

Le **temps de demi-réaction** $t_{1/2}$ est l'instant où l'avancement atteint la moitié de sa valeur finale :

$$x(t_{1/2}) = \frac{x_{max}}{2}$$

### Pourquoi cet instant est unique

$x(t)$ ne fait qu'augmenter au cours du temps — un avancement ne peut jamais reculer, une transformation ne « redonne » pas ses produits en réactifs spontanément une fois formés (dans le cadre de ce chapitre). $x(t)$ croît donc continûment de $0$ à $x_{max}$, sans jamais redescendre : elle traverse forcément la valeur $x_{max}/2$ une fois, et une seule. C'est ce qui rend $t_{1/2}$ parfaitement défini, sans ambiguïté, quelle que soit l'allure exacte de la courbe.

### Lecture graphique

Concrètement : on repère (ou on calcule à partir du tableau d'avancement) la valeur $x_{max}$ — le plateau vers lequel la courbe tend. On calcule $x_{max}/2$. On trace une droite horizontale à cette hauteur sur le graphe $x(t)$ ; le point où elle coupe la courbe donne, en abscisse, $t_{1/2}$.

*Ce qu'on cherche ici, et pourquoi ce geste :* reprends le tableau du chapitre 3. $x_{max} = 5{,}0\ \text{mmol}$, donc $x_{max}/2 = 2{,}5\ \text{mmol}$. Le tableau donne directement $x(12\ \text{min}) = 2{,}50\ \text{mmol}$ :

$$t_{1/2} = 12\ \text{min}$$

Remarque : c'est exactement l'instant qu'on a utilisé au chapitre 3 pour calculer $v(12\ \text{min})$ — pas un hasard de la nature, mais un choix pour que tu repères tout de suite où $t_{1/2}$ se situe sur la courbe qu'on vient d'étudier en détail.

[[figure:temps-demi-reaction]]

[[checkpoint:cp-r4-demi-reaction]]

### À quoi sert $t_{1/2}$

$t_{1/2}$ condense en un seul nombre ce qui prendrait sinon toute une courbe à décrire : une durée caractéristique, facile à comparer d'une expérience à l'autre. Reprends les facteurs cinétiques du chapitre précédent : une expérience menée à plus haute température, ou à concentrations initiales plus élevées, atteint son avancement final plus vite — donc son $t_{1/2}$ est plus court. Comparer deux valeurs de $t_{1/2}$ revient ainsi à comparer directement la rapidité de deux transformations, sans avoir à comparer deux courbes entières point par point.

[[checkpoint:cp-r4-facteurs]]

### Exemple travaillé : suivre par conductimétrie — lire $t_{1/2}$ et la vitesse sur $\sigma(t)$

Reprends le principe du chapitre 2 : si la réaction met en jeu des ions, la conductimétrie fournit un suivi continu — mais ce que l'appareil affiche, c'est une conductivité $\sigma(t)$, pas $x(t)$. Il faut donc traduire chaque condition posée sur $x$ en une condition sur $\sigma$, avant de la lire sur la courbe.

Prends l'attaque d'un ruban de magnésium par l'acide chlorhydrique $(H_3O^+ + Cl^-)$, suivie par conductimétrie :

$$Mg_{(s)} + 2\,H_3O^+_{(aq)} \rightarrow Mg^{2+}_{(aq)} + H_{2(g)} + 2\,H_2O_{(\ell)}$$

Le magnésium est introduit en excès dans un volume $V = 300\ \text{mL} = 3{,}00\times10^{-4}\ \text{m}^3$, supposé constant, d'acide chlorhydrique de concentration $C = 1{,}4\times10^{-2}\ \text{mol}\cdot\text{L}^{-1}$. Les ions oxonium apportés valent donc $n_0(H_3O^+) = C\cdot V = 1{,}4\times10^{-2}\times0{,}300 = 4{,}2\times10^{-3}\ \text{mol}$. Comme au chapitre 3, on cherche le réactif limitant : le magnésium étant en excès, c'est $H_3O^+$ qui s'épuise le premier — mais attention à son coefficient $2$ : sa quantité restante, $n_0(H_3O^+) - 2x$, s'annule pour

$$x_{max} = \frac{n_0(H_3O^+)}{2} = \frac{4{,}2\times10^{-3}}{2} = 2{,}1\times10^{-3}\ \text{mol}$$

Au fil de la réaction, chaque ion magnésium $Mg^{2+}$ qui apparaît prend la place de deux ions oxonium $H_3O^+$, les plus mobiles de tous les ions en solution ; l'ion chlorure $Cl^-$, spectateur, ne bouge pas. Le tableau d'avancement donne donc une conductivité $\sigma$ fonction affine de $x$, exactement comme le principe du chapitre 2 le voulait — mais décroissante, puisque ce qui apparaît conduit bien moins que ce qui disparaît. Et elle ne tombe jamais à zéro : les ions $Cl^-$ et $Mg^{2+}$ restent en solution jusqu'au bout.

$$\sigma(x) = \sigma_0 + k\,x \qquad \sigma_0 = 0{,}60\ \text{S}\cdot\text{m}^{-1} \qquad k = -2{,}0\times10^{2}\ \text{S}\cdot\text{m}^{-1}\cdot\text{mol}^{-1}$$

Voici les mesures relevées :

| $t$ (min) | $0$ | $3$ | $6$ | $9$ | $12$ | $15$ | $20$ | $30$ |
|---|---|---|---|---|---|---|---|---|
| $\sigma$ ($\text{S}\cdot\text{m}^{-1}$) | $0{,}60$ | $0{,}48$ | $0{,}39$ | $0{,}33$ | $0{,}29$ | $0{,}26$ | $0{,}22$ | $0{,}19$ |

**Prends position avant de lire la suite :** pour lire $t_{1/2}$ sur ce tableau, faut-il chercher l'instant où $\sigma = \sigma_0/2 = 0{,}30\ \text{S}\cdot\text{m}^{-1}$, ou une autre valeur de $\sigma$ ? Note ta réponse avant de continuer.

**(a) Lire $t_{1/2}$ sur $\sigma(t)$.** *Ce qu'on cherche ici, et pourquoi ce geste :* la condition posée plus haut dans ce chapitre porte sur $x$, $x(t_{1/2}) = x_{max}/2$ — il faut la traduire en une condition sur $\sigma$, la seule grandeur portée sur cette courbe, à l'aide de la relation ci-dessus, avec $x_{max}/2 = 1{,}05\times10^{-3}\ \text{mol}$ :

$$x(t_{1/2}) = \frac{x_{max}}{2} \iff \sigma(t_{1/2}) = \sigma_0 + k\,\frac{x_{max}}{2} = 0{,}60 + (-2{,}0\times10^{2})\times1{,}05\times10^{-3} = 0{,}39\ \text{S}\cdot\text{m}^{-1}$$

Le tableau donne directement $\sigma(6\ \text{min}) = 0{,}39\ \text{S}\cdot\text{m}^{-1}$ :

$$t_{1/2} = 6\ \text{min}$$

**Le piège à éviter :** ne lis jamais $t_{1/2}$ à l'instant où $\sigma = \sigma_0/2$ — la moitié de la valeur initiale, et non de l'écart entre l'initiale et la finale. Ici, $\sigma_0/2 = 0{,}30\ \text{S}\cdot\text{m}^{-1}$, une valeur atteinte seulement vers $t \approx 11\ \text{min}$ sur ce même tableau (entre $0{,}33$ à $9\ \text{min}$ et $0{,}29$ à $12\ \text{min}$) — près de deux fois trop tard. La bonne demi-hauteur se prend entre $\sigma_0$ et la valeur finale $\sigma_f$ (le palier : $\sigma_f = \sigma_0 + k\,x_{max} = 0{,}60 + (-2{,}0\times10^{2})\times2{,}1\times10^{-3} = 0{,}18\ \text{S}\cdot\text{m}^{-1}$ ici), jamais entre $\sigma_0$ et zéro : $\sigma(x_{max}/2) = (\sigma_0+\sigma_f)/2$, une propriété de toute fonction affine, quelle que soit par ailleurs l'allure — jamais affine, elle — de $\sigma$ en fonction du temps. Le piège n'existe que parce que $\sigma_f$ n'est pas nul ; c'est justement le cas ici, où les ions $Cl^-$ et $Mg^{2+}$ conduisent encore le courant une fois la réaction terminée.

[[figure:t-demi-sur-sigma]]

**(b) La vitesse, à partir de $d\sigma/dt$.** *Ce qu'on cherche ici, et pourquoi ce geste :* on veut $v$ à $t = 6\ \text{min}$, l'instant $t_{1/2}$ qu'on vient de lire. Le principe du chapitre 3 reste entier, $v = \dfrac{1}{V}\dfrac{dx}{dt}$ — seulement, ici, on ne dérive pas $x$ directement : on inverse la relation $\sigma = \sigma_0+kx$ pour écrire $x = (\sigma-\sigma_0)/k$, puis on dérive par rapport au temps :

$$\frac{dx}{dt} = \frac{1}{k}\frac{d\sigma}{dt} \qquad \Longrightarrow \qquad v = \frac{1}{V}\frac{dx}{dt} = \frac{1}{kV}\frac{d\sigma}{dt}$$

On estime $d\sigma/dt$ en $t=6\ \text{min}$ par la sécante symétrique entre $t=3$ et $t=9\ \text{min}$ (méthode du chapitre 3), en passant tout de suite l'intervalle de temps en secondes ($9 - 3 = 6\ \text{min}$, soit $360\ \text{s}$) :

$$\left.\frac{d\sigma}{dt}\right|_{6\ \text{min}} \approx \frac{\sigma(9)-\sigma(3)}{(9-3)\times60} = \frac{0{,}33-0{,}48}{360} \approx -4{,}2\times10^{-4}\ \text{S}\cdot\text{m}^{-1}\cdot\text{s}^{-1}$$

On reporte dans la formule ci-dessus, avec $k = -2{,}0\times10^{2}\ \text{S}\cdot\text{m}^{-1}\cdot\text{mol}^{-1}$ et $V = 3{,}00\times10^{-4}\ \text{m}^3$ :

$$v(6\ \text{min}) = \frac{1}{kV}\times\left.\frac{d\sigma}{dt}\right|_{6\ \text{min}} = \frac{1}{(-2{,}0\times10^{2})\times3{,}00\times10^{-4}}\times(-4{,}2\times10^{-4})$$

$$v(6\ \text{min}) \approx 7{,}0\times10^{-3}\ \text{mol}\cdot\text{m}^{-3}\cdot\text{s}^{-1} = 7{,}0\times10^{-6}\ \text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$$

Les deux signes moins — celui de $k$, celui de la pente de $\sigma(t)$ — se compensent exactement : une vitesse volumique de réaction ne peut pas être négative, puisque $x(t)$ ne fait que croître.

### Et si la grandeur suivie est une pression ?

Le même principe — traduire la condition sur $x$ en condition sur la grandeur réellement mesurée — s'applique au suivi manométrique. Si la réaction dégage un gaz dans une enceinte fermée, à volume $V_{gaz}$ constant, la surpression $\Delta P = P(t) - P_0$ mesurée est due exactement au gaz formé, en quantité $x(t)$ : la loi des gaz parfaits donne $\Delta P\cdot V_{gaz} = x\cdot R\cdot T$ ($\Delta P$ en $\text{Pa}$, $V_{gaz}$ en $\text{m}^3$, $T$ en $\text{K}$, $R$ la constante des gaz parfaits). En divisant cette relation, prise à l'instant $t$, par la même relation prise à l'état final, $V_{gaz}$, $R$ et $T$ se simplifient tous les trois :

$$x(t) = x_{max}\,\frac{\Delta P}{\Delta P_{max}}$$

La condition $x(t_{1/2}) = x_{max}/2$ se traduit alors sans avoir besoin de connaître ni $R$, ni $T$, ni $V_{gaz}$ — pas même la valeur numérique de $R$ :

$$t_{1/2} : \quad \Delta P(t_{1/2}) = \frac{\Delta P_{max}}{2}$$

— la mi-hauteur du palier sur la courbe $\Delta P(t)$, lue exactement comme la mi-hauteur sur $\sigma(t)$ ci-dessus.

---

## R5 — Pour t'entraîner

### Récapitulatif express

- Suivre une transformation, c'est mesurer une grandeur physique liée de façon monotone à l'avancement $x$ : titrage (méthode chimique, par prélèvements bloqués par trempe), conductimétrie, pH-métrie, suivi manométrique ou volume gazeux, spectrophotométrie (méthodes physiques, continues).
- La vitesse volumique de réaction : $v = \dfrac{1}{V}\dfrac{dx}{dt}$, en $\text{mol}\cdot\text{L}^{-1}\cdot\text{s}^{-1}$ ; graphiquement, la pente de la tangente à $x(t)$ divisée par $V$.
- $v(t)$ diminue continûment au cours du temps : maximale au début, elle tend vers zéro quand la réaction s'achève — parce que les concentrations des réactifs chutent, donc les chocs efficaces se raréfient (lien avec le chapitre précédent).
- Le temps de demi-réaction $t_{1/2}$ : l'instant où $x(t_{1/2}) = x_{max}/2$, lu graphiquement ; un repère de durée pratique pour comparer la rapidité de deux transformations.
- Quand la grandeur suivie n'est pas $x$ mais une grandeur affine de $x$ (conductivité, pression…), $t_{1/2}$ se lit à la demi-hauteur **entre la valeur initiale et la valeur finale** — $\sigma = (\sigma_0+\sigma_f)/2$, ou $\Delta P = \Delta P_{max}/2$ — jamais à la moitié de la seule valeur initiale. Pour la vitesse, même réflexe : on exprime d'abord $x$ en fonction de la grandeur mesurée, en inversant la relation affine, puis on dérive par rapport au temps.

### Exercice de type bac

À toi. Ce qui suit est le sujet d'examen national **2021 (session normale)** — l'étude cinétique d'une saponification suivie par conductimétrie, le format que tu retrouveras le jour J. Pour chaque question : cherche sur papier d'abord, engage une réponse, puis seulement ouvre le raisonnement expert et compare-le au tien.

[[exercise:r-bac]]

### Une variation pour ne pas mémoriser

Même structure profonde, habillage différent : ici la réaction est suivie par spectrophotométrie (et non par conductimétrie), à partir d'un tableau de mesures de $x(t)$, et l'on estime la vitesse par sécante symétrique (et non sur une tangente déjà tracée). À toi de reconnaître quelle procédure s'applique quand la méthode de suivi et de lecture change.

[[exercise:r-variation]]
