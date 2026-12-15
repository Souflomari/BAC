# Relectures spécialisées de `/pilote/genetique-humaine`, correction et vérification

Leçon écrite par la chaîne dans sa propre séance (PR 24, commit b77fcfa8 ; relecture dans le navigateur : [rapport 25](25-relecture-genetique-humaine.md)). Ce rapport garde la suite : deux lecteurs à question unique (science et calculs ; exercices), sans navigateur ; un correcteur, coupé une fois par la limite d'usage puis repris ; un lecteur neuf sur le diff ; une reprise ; puis ce que la séance principale a vu sur les captures avant de fusionner. Les constats sont enregistrés tels que rendus.

La leçon est entrée sur la branche de travail en un seul commit (528da4d5) : les hash cités aux sections 2 à 4 sont ceux des branches locales de la correction.

## 1. Les deux lecteurs (commit b77fcfa8)

### Bloquants (6)

- **exercice 2** : Hérédité récessive liée à l'X : quand la question porte sur un homme malade, le leurre X^A Y reçoit le retour « il faut deux allèles de la maladie ». C'est faux pour un hémizygote, à qui un seul X^a suffit.
  - Preuve : exercices/genetique-humaine.js l.119 : la branche `p.ill && mode !== "AD" && c !== vrai` ne regarde pas le sexe. Tirage observé (node, 3000 tirages) : « Quel est le génotype de #, un homme malade ? | X<sup>A</sup>Y | Tu as écrit un génotype qui ne correspond pas au phénotype malade d'un allèle récessif : il faut deux allèles de la maladie. »
  - Correction proposée : Pour mode XR et p.sx==='M', donner un retour propre : « Un homme malade porte X^a sur son seul X : X^aY. X^AY est sain. »
- **exercice 2** : Hérédité récessive liée à l'X : quand la question porte sur la mère saine (I₂), le leurre X^A X^A reçoit le retour « Son enfant malade a reçu un allèle de la maladie de chacun de ses parents : il est hétérozygote ». C'est faux sous X : le fils reçoit son seul X de sa mère, et l'énoncé dit justement que le père ne porte pas l'allèle.
  - Preuve : l.118 : la branche « parent sain qui ne transmet pas l'allèle » est commune à AR et XR. Tirage observé : « une femme saine ? | X<sup>A</sup>X<sup>A</sup> | … de chacun de ses parents … », avec l'énoncé « récessif lié au chromosome X. I₁ ne porte pas l'allèle ».
  - Correction proposée : Pour XR, retour à donner : « Son fils malade a reçu X^a de sa seule mère (le père donne le Y) : la mère, saine, est X^A X^a. »
- **exercice 2** : Mode autosomique dominant, question sur I₁ (homme malade de la génération I) : le leurre A//A reçoit le retour « sa mère homozygote saine ne lui a donné que l'allèle normal ». I₁ n'a pas de parents dans l'arbre, et I₂, homozygote, est son épouse, pas sa mère. Le retour enseigne une lecture fausse de l'arbre.
  - Preuve : l.117 : le retour est le même pour tout malade. Tirages observés : la question sur I₁ (« Ce génotype ne correspond pas au phénotype de I₁ (malade) ») s'accompagne du leurre « A//A | … sa mère homozygote saine … ». En effet genotypesCertains force I₁ = 01 (il a une fille saine), et p.g < 2 le garde.
  - Correction proposée : Si p.g === 0 : « I₁ a un enfant sain avec I₂, homozygote saine : il lui a donné l'allèle normal, donc il est A//a. » Sinon, garder le retour actuel.
- **exercice 3** : Dans les tirages XR1 et XR2, la question du schéma chromosomique marque juste « chaque parent : deux chromosomes de la paire, un allèle sur chacun ». Pour le père X^H Y, c'est faux : le Y ne porte pas le gène, le père a un seul allèle. Le leurre « les deux allèles sur le même chromosome » ne s'applique pas non plus à lui.
  - Preuve : exercices/genetique-humaine.js l.187-191 : la question est ajoutée quel que soit le type (h.r() < 0.5), alors que type ∈ {AR, AD, XR1, XR2} (l.148).
  - Correction proposée : Ne poser le schéma que pour AR et AD, ou écrire une version XR : « la mère : deux X, un allèle sur chacun ; le père : un X porteur d'un allèle et un Y qui n'en porte pas ; chaque gamète : un seul gonosome ».
- **bilan** : La règle « Une fille malade d'un père sain : pas sur X » est fausse en général. Sous hérédité dominante liée à l'X, une fille malade peut tenir X^D de sa mère malade, avec un père sain. La leçon ne l'a établie que pour un allèle récessif (fille-pere-sain).
  - Preuve : genetique-humaine-outils.js l.432, PIEGES_FIN[1], affichée par la scène `end`. L'énumération le confirme : VERIF.A.paire = [AR, AD, XD], donc le couple père sain / fille malade laisse X dominant possible.
  - Correction proposée : « Allèle récessif : une fille malade d'un père sain, donc pas sur X. »
- **exercice 3** : La question « Quel schéma chromosomique représente ce croisement ? » est posée aussi pour les croisements liés à l'X (XR1, XR2). Or la réponse attendue dit « chaque parent : deux chromosomes de la paire, un allèle sur chacun ». C'est faux pour le père X^H Y ou X^h Y : son Y ne porte aucun allèle du gène. Le plan le dit lui-même (docs/refonte/specs/genetique-humaine.md l.259 : « X^h Y (rien sur le Y) »). La bonne réponse proposée est donc fausse sur environ la moitié des tirages qui posent cette question.
  - Preuve : genetique-humaine.js l.187-191 : la question est ajoutée quand h.r() < 0.5, quel que soit `type`. Exemples : graine 1 (X^HX^h × X^HY), graines 2, 4, 10, 16, 17, 20, 22 (X^HX^h × X^hY), toutes avec Q3 et la même réponse « un allèle sur chacun ».
  - Correction proposée : Ne poser Q3 que si `type` est AR ou AD. Pour un type lié à l'X, il faut une réponse propre : « la mère : deux X, un allèle sur chacun ; le père : un X qui porte un allèle et un Y qui n'en porte pas ; chaque gamète : un seul gonosome ».

### À corriger (31)

- **gautier** : La scène affiche « 2n = 47 » pour la trisomie 21, ici et aux étapes origine-t21 et opinion (le retour juste d'opinion cite « 2n = 47 »). Les sources des outils disent pourtant que la formule de la trisomie 21 n'est « (non affichée) » et la classent « À VÉRIFIER ». De plus, « 2n = 47 » abuse de la notation : 2n désigne le nombre diploïde, 46. L'écriture courante est 2n + 1 = 47, ou 47 chromosomes.
  - Preuve : genetique-humaine-outils.js l.31-32 (source 6) ; l.390 : cnt = `2n = ${total}` ; genetique-humaine-scenes-b.js l.135 ; moteur l.264, l.285, l.335.
  - Correction proposée : Afficher « 47 chromosomes » (cnt) pour les caryotypes aneuploïdes tant que l'écriture n'est pas vérifiée. Sinon, mettre à jour la source 6. Même remarque pour 2n = 47 = 44A + XXY et 2n = 45 = 44A + X (caryotype-lire, turner), déjà marqués « forme indicative ».
- **gautier** : Anachronisme. En 1958-1959, Gautier, Lejeune et Turpin décrivent un petit chromosome surnuméraire. Le numéro 21 ne vient qu'avec la nomenclature de Denver, en 1960. Les retours disent « Gautier compte 47 chromosomes : […] un troisième 21 ».
  - Preuve : moteur l.266-268, retours des trois options du pari.
  - Correction proposée : « Gautier compte 47 chromosomes : un petit chromosome en trop, qu'on identifiera comme un troisième 21. »
- **exercice 6** : Paire de gonosomes : le leurre « 2n = 46 = 44A + XY » reçoit le retour « Tu as supposé un œuf normal ». Or le spermatozoïde de l'énoncé est « 22A + X » : un œuf normal serait 44A + XX, jamais XY. Le leurre et son retour ne correspondent pas aux données.
  - Preuve : exercices/genetique-humaine.js l.295-298.
  - Correction proposée : Leurre « 2n = 46 = 44A + XX », avec le même retour.
- **exercice 1** : La correction générique dit « le chromosome ensuite, par un autre couple : Y avant X, puis l'autosome » pour tous les modes. Pour un arbre XR, la conclusion est X, pas l'autosome. Autre point : le retour du leurre AR « parents sains… porté par X » affirme que des parents sains avec un enfant malade « prouvent la dominance ». Ils prouvent que l'allèle est récessif.
  - Preuve : exercices/genetique-humaine.js l.86 et l.39.
  - Correction proposée : Correction selon le mode (XR : « Y écarté, puis l'autosome écarté : X ») ; retour : « prouvent que l'allèle est récessif, pas sur quel chromosome il est ».
- **exercice 2** : Accord faux dans la question : « un homme saine », « phénotype de II₂ (sain) » pour une femme. Les mots sont choisis selon p.ill seulement, sans le sexe.
  - Preuve : l.123 : `${p.ill ? "malade" : "saine"}` ; l.120 : `(${p.ill ? "malade" : "sain"})`. Tirages observés : « Quel est le génotype de #, un homme saine ? ».
  - Correction proposée : Accorder selon p.sx (sain / saine).
- **bilan** : « Un frère sain d'un malade : deux chances sur trois d'être porteur » ne vaut que pour une maladie autosomique récessive à parents sains, porteurs. Sous X récessif, un frère sain n'est jamais porteur.
  - Preuve : genetique-humaine-outils.js l.433.
  - Correction proposée : « Autosomique récessif, parents sains : un frère ou une sœur sain d'un malade a deux chances sur trois d'être porteur. »
- **bac-2-suite** : La citation du sujet entre guillemets est tronquée : « (Utilisez les symboles B et b) ». L'original porte « (Utilisez les symboles B et b pour désigner les allèles du gène étudié). ». Une citation du bac ne se reformule pas.
  - Preuve : moteur l.376 ; docs/sujets/svt/expression-information-genetique.md l.86.
  - Correction proposée : Recopier la phrase entière.
- **deux-tiers** : Le sujet de l'étape dit « un frère sain : porteur ou non », alors que l'individu étudié, III₃, est une fille (« III₃, leur fille, est saine »).
  - Preuve : moteur l.155-157 ; FAM.A : P("III3", "F", …).
  - Correction proposée : « une sœur saine : porteuse ou non ».
- **quart** : Nombre écrit à la main : F_MOITIE = fLab(2, NN_N), où 2 est tapé, pas compté sur l'échiquier. Ailleurs aussi, des nombres sont tapés : « 46, comme tout le monde » et « 45 : un chromosome manque » (gautier), « Une cellule humaine normale en a 46 », « 44A + XXY » dans le retour de caryotype-lire, 44 et 22A dans caryo, oeufX et etiqGamete. Cela contredit l'en-tête : « Aucune valeur affichée n'est tapée à la main ».
  - Preuve : moteur l.57, l.263, l.266-268, l.274 ; outils l.389, l.418, l.421.
  - Correction proposée : F_MOITIE = fLab(NN.filter(c => c.hetero).length, NN_N) ; options de gautier depuis N_HOMME et N_HOMME - 1 ; 44 = 2 × ESPECES.homme46.auto.
- **exercice 5** : Le leurre « n = … » est faux en arithmétique pour XXY : « n = 24 = 22A + X » (22 + 1 = 23). Pour une femme XX, le leurre « un homme » porte l'étiquette d'erreur « deux X donc une femme » et le retour « mauvais gonosome », qui ne correspondent pas au cas.
  - Preuve : exercices/genetique-humaine.js l.262, l.270 : Math.round(K.total / 2) avec K.total = 47.
  - Correction proposée : Calculer le leurre gamète depuis 22A + un gonosome, soit n = 23 = 22A + X. Écrire une étiquette et un retour propres au cas « femme normale lue comme un homme ».
- **exercice 1** : La correction ne conclut pas : elle ne donne ni le mode (autosomique récessif, autosomique dominant, récessif lié à l'X) ni le test du chromosome qui a servi. Elle se limite à la phrase générique « Y avant X, puis l'autosome ».
  - Preuve : l.84-87. Graine 7 (AR) : la correction ne contient pas « autosomique récessif ». Graine 4 (XR) : rien n'indique que le père I₁, qui ne porte pas l'allèle, et son fils malade II₄ placent l'allèle sur X.
  - Correction proposée : Ajouter une ligne de conclusion propre au tirage, avec le couple qui teste le chromosome (ev.fille/ev.pere, ev.filleSaine/ev.pere, ev.filsMalade/ev.mere, ev.fils/ev.pere) et le nom du mode.
- **exercice 1** : Le retour du leurre « conductrice sous dominance », variante père, est faux en biologie : « elle n'a pas reçu le X de son père ». Une fille reçoit toujours le X de son père. Dans la variante fils, « sa mère n'a que des allèles normaux » est ambigu : « sa » peut désigner la grand-mère.
  - Preuve : l.58 et l.62. Graines 1, 3, 6, 10, 13, 16, 20 (variante père) ; graines 2, 5, 11, 17 (variante fils).
  - Correction proposée : Variante père : « Sous X, elle aurait reçu de son père malade son X porteur de l'allèle dominant et serait malade : elle est saine, l'allèle n'est pas sur X. » Variante fils : « Le seul X du fils vient de sa mère, saine, qui ne porte pas l'allèle dominant : sous X il serait sain. »
- **exercice 1** : Accord fautif dans le leurre « effectif » : « 3 hommes et 1 femmes ». Indice dans la forme : la bonne option est la plus longue dans 534 questions sur 800 (400 tirages). En AD/Q2 et en XR/Q2, c'est la seule option qui suit le schéma « pas Y ; … pas X ; donc … » enseigné dans la leçon.
  - Preuve : l.54 : `${cm.h} hommes et ${cm.f} femmes`, 59 tirages sur 400 avec « 1 femmes » (graines 1, 2, 3, 6, 11). Mesure de longueur faite par un script sur 400 tirages.
  - Correction proposée : Accorder (femme/femmes). Donner à au moins un leurre la même structure en trois temps, avec un test faux ; par exemple en AD : « des femmes sont malades : pas Y ; II₁ malade, fils du père I₁ malade : pas X ; donc autosome » (couple père-fils, qui ne teste pas X).
- **exercice 1** : Quatre étiquettes d'erreur utilisées dans les options sont absentes de la liste `erreurs` du gabarit : « dominance mal déduite », « un enfant malade d'un seul parent sain », « seuls des hommes malades : Y », « récessif pris pour autosome ». À l'inverse, « un test pour deux axes », etc. sont déclarées.
  - Preuve : l.69 contre l.33, 42, 43, 50 ; un script les relève sur 400 tirages (266, 134, 64 et 64 occurrences).
  - Correction proposée : Ajouter ces quatre étiquettes à `erreurs`.
- **exercice 2** : Accord fautif dans la question : « un homme saine ». « saine » est écrit quel que soit le sexe.
  - Preuve : l.123 : `${p.ill ? "malade" : "saine"}`. 236 tirages sur 400 (graines 2, 3, 4, 5, 7, 8, 10…).
  - Correction proposée : Écrire p.ill ? "malade" : (p.sx === "M" ? "sain" : "saine").
- **exercice 2** : Mode XR, homme malade : le leurre X^M Y porte l'étiquette « même phénotype, même génotype » et le retour « il faut deux allèles de la maladie ». C'est faux pour un homme hémizygote, à qui un seul allèle suffit. En AR, malade : les leurres B//B et B//b portent la même étiquette, qui ne correspond pas au retour (ce retour parle de génotype incompatible).
  - Preuve : l.119. Graines 4, 5, 17 (X^MY pour II₄/II₃ malade) ; graines 7, 9, 19 (AR malade).
  - Correction proposée : Pour un homme XR : étiquette « génotype incompatible avec le phénotype », retour « Un homme n'a qu'un X : malade, cet X porte l'allèle de la maladie ». Pour l'AR malade : étiquette « génotype incompatible avec le phénotype ».
- **exercice 2** : Mode XR, femme saine conductrice (mère d'un fils malade) : le leurre X^M X^M a pour retour « Son enfant malade a reçu un allèle de la maladie de chacun de ses parents ». C'est faux en XR : le fils malade a reçu l'allèle de sa mère seulement. Mode AD, I₁ malade : le retour du leurre B//B invoque « sa mère homozygote saine », mais la mère de I₁ ne figure pas dans l'arbre. I₁ est hétérozygote parce qu'il a des enfants sains.
  - Preuve : l.117-118. Graine 20 (II₁ X^MX^m, leurre X^MX^M) ; graines 1, 21, 22 (I₁ malade, leurre B//B).
  - Correction proposée : XR : « Son fils malade a reçu son seul X de sa mère : elle porte l'allèle. » AD/I₁ : « I₁ a des enfants sains, qui ont reçu de lui l'allèle normal : il est hétérozygote. » Choisir le retour selon p.par.
- **exercice 2** : La correction donne le génotype seul, sans justification. Pour un hétérozygote, l'argument parent-enfant n'apparaît pas.
  - Preuve : l.129. Graine 8 : « I₂ : N//n (barème indicatif). »
  - Correction proposée : Ajouter la raison, par exemple : « saine, mère d'un enfant malade n//n à qui elle a transmis n ».
- **exercice 3** : Les étiquettes de leurre se perdent au dédoublonnage. Le pool est mélangé (l.172), puis on garde le premier de deux valeurs égales. Les fractions génériques ¼ et ¾ (« fraction sans lien avec l'échiquier ») prennent alors la place de l'erreur nommée de même valeur : ¾ et ¼ « proportions inversées », ¼ « fils malade parmi les fils et parmi tous confondus ». L'élève lit « ne correspond pas aux cases de l'échiquier » alors que sa fraction vient bien de l'échiquier.
  - Preuve : Graine 8 (AR malade ¼) : ¾ porte l'étiquette « sans lien », alors que c'est la part des sains. Graine 23 (AR sain ¾) : ¼ porte l'étiquette « sans lien ». Graines 2, 22 (fils sachant garçon ½) : ¼ porte l'étiquette « sans lien », alors que c'est fils malade parmi tous. Sur 400 tirages : « AR malade ¾ sans lien » 67 fois contre 26 « inversées ».
  - Correction proposée : Ne pas mélanger le pool avant le dédoublonnage : passer d'abord les erreurs nommées (inversées, ½, autre), puis les génériques ; ne mélanger que les options finales.
- **exercice 3** : Pour une question sur une fille, le leurre `autre` (filles malades parmi les filles) garde l'étiquette et le retour écrits pour les fils : « Tu as confondu « parmi les fils » et « parmi tous les enfants » ». Le leurre « tous X^H / tous B/ » porte l'étiquette « fraction sans lien avec l'échiquier », alors que son retour dit « Tu as appliqué la dominance à la méiose ».
  - Preuve : l.169 et l.183. Graine 20 : fille malade ¼, leurre ½ étiqueté « fils malade parmi les fils… ». Toutes les graines : « tous B/ » est étiqueté « fraction sans lien ».
  - Correction proposée : Rendre le retour générique (« parmi les enfants de ce sexe » / « parmi tous les enfants ») ou le choisir selon q. Créer l'étiquette « dominance appliquée à la méiose » pour le leurre « tous ».
- **exercice 3** : Le texte comporte des fautes : « les gamètes de le parent » et « dont 1 correspondent ». La correction ne traite que Q2 : rien sur les gamètes (Q1) ni sur le schéma (Q3). Pour « fils sachant garçon », elle ne dit pas que l'on compte sur les seules cases garçons.
  - Preuve : l.178 (`le parent ${a}//${b}` derrière « de ») : 202 tirages sur 400. l.196 : graine 7 « dont 1 correspondent ». l.195-198.
  - Correction proposée : Écrire « du parent ». Accorder « correspond(ent) ». Ajouter une ligne pour les gamètes (« ½ X / ½ x ») et une pour le dénominateur (« 1 fils malade sur 2 fils »).
- **exercice 3** : La bonne option du schéma chromosomique est toujours la plus longue (198 cas sur 198). C'est aussi la seule qui donne à la fois le parent et le gamète.
  - Preuve : Script sur 400 tirages ; l.188-190.
  - Correction proposée : Équilibrer les longueurs : chaque leurre doit décrire lui aussi le parent et le gamète avec le même niveau de détail.
- **exercice 4** : Indice dans la forme : quand le conjoint est hétérozygote, la bonne réponse « 1/6 » est la seule fraction écrite n/d, face à « ⅔ » et « ¼ » en glyphes.
  - Preuve : fLab (outils l.40-46) n'a pas de glyphe pour 1/6. Graines 2, 3, 4, 13 ; 88 tirages sur 400.
  - Correction proposée : Ajouter « 1/6 » → « ⅙ » dans la table de fLab, ou écrire toutes les options en n/d.
- **exercice 4** : Conjoint homozygote normal : le leurre ¼ porte l'étiquette « oubli de la pondération (¼) », mais l'erreur décrite par son retour est autre (le conjoint traité comme un porteur).
  - Preuve : l.227. Graines 1, 6, 7, 12, 14.
  - Correction proposée : Étiquette « conjoint homozygote pris pour porteur » (à ajouter à `erreurs`).
- **exercice 5** : L'énoncé donne en clair les autosomes et les gonosomes : le nombre (Q1) et le sexe (Q2) se lisent dans la phrase. Or l'indice (« dernière place comprise ») et les retours (« regarde la dernière place du caryotype », « écrits sous la dernière place ») renvoient à un caryotype qui n'est pas affiché : le gabarit n'a pas de figure.
  - Preuve : l.258, 262-263, 274. Graine 1 : « montre 44 autosomes et les gonosomes X Y », puis « Combien de chromosomes ? » (46).
  - Correction proposée : Afficher une figure de caryotype (caryo/outils de scène) sans le décompte, ou réécrire l'indice et les retours sans parler de « place ».
- **exercice 5** : Étiquettes qui ne correspondent pas au retour. Piège 46 : « gonosome compté en autosome », alors que le retour dit « caryotype normal supposé ». Option « on ne peut pas le savoir » : « deux X donc une femme ». « une femme » chez un homme XY : « deux X donc une femme », alors que la personne n'a qu'un X. « un homme » chez une femme XX : même étiquette.
  - Preuve : l.259 et l.262-263. Graines 1, 2, 5, 10, 11.
  - Correction proposée : Créer les étiquettes « caryotype normal supposé », « sexe illisible au caryotype » et « gonosome mal lu », et les déclarer dans `erreurs`.
- **exercice 5** : Le leurre « n = … » du syndrome de Klinefelter est faux dans sa propre arithmétique : « n = 24 = 22A + X » (22 + 1 = 23). On l'écarte sans rien savoir.
  - Preuve : l.270 : Math.round(47/2) = 24, mais Math.round(44/2) + 1 gonosome = 23. Graines 10 et 24.
  - Correction proposée : Construire le leurre à partir de ses composants (n = A/2 + 1 → « n = 23 = 22A + X ») ou prendre la moitié réelle des gonosomes.
- **exercice 6** : Faute dans l'énoncé : « la chromosome 21 ».
  - Preuve : l.289 : lib = "chromosome 21", précédé de « la » à la l.306. 200 tirages sur 400 (graines 1, 2, 3…).
  - Correction proposée : lib = "paire de chromosomes 21".
- **exercice 6** : Division I, piège 2 : l'étiquette est « division I recopiée en division II », alors que le retour dit « Tu as compté une seule cellule ». C'est l'erreur inverse (le raisonnement de la division II appliqué à la division I).
  - Preuve : l.291, branche division === 1. Graines 7, 8, 9, 12.
  - Correction proposée : Étiquette « division II appliquée à la division I » (déclarée dans `erreurs`).
- **exercice 6** : Gonosomes : le leurre « œuf normal » est 2n = 46 = 44A + XY, alors que l'énoncé fixe un spermatozoïde « 22A + X ». Un œuf normal serait 44A + XX. Le leurre ne correspond pas à l'erreur qu'il nomme et s'écarte d'emblée.
  - Preuve : l.298. Graines 5, 8, 9, 10, 11, 18.
  - Correction proposée : Leurre « 2n = 46 = 44A + XX ».
- **exercice 6** : La correction ne traite que Q1. La formule de l'œuf (gonosomes) ou son nombre de chromosomes (21) n'est jamais corrigé. L'énoncé écrit aussi « Un gamète à 0 exemplaire ».
  - Preuve : l.308 et l.302. Graine 1 : Q2 = 45, absent de la correction.
  - Correction proposée : Ajouter une ligne : « gamète 22A + XX × 22A + X → 2n = 47 = 44A + XXX » ou « 0 + 1 = 1 chromosome 21 → 45 chromosomes ». Écrire « un gamète sans chromosome 21 ».

### À discuter (5)

- **couple-decisif** : La question est « L'allèle est-il dominant ou récessif ? ». L'option « récessif : peu de personnes sont malades » est notée fausse alors que sa réponse, récessif, est la bonne : seule la raison est fausse. Même cas à dominant-hetero (« dominant : les malades sont nombreux »). L'élève qui répond juste au sens strict de la question est noté faux.
  - Preuve : moteur l.116 et l.122 ; l.182 et l.185.
  - Correction proposée : Faire porter la question sur la preuve : « Quelle observation prouve que l'allèle est récessif ? ». On peut aussi garder les options et changer seulement la question.
- **victoria** : Le retour juste affirme « Trois enfants le portent, il était donc chez un parent ». C'est juste pour Leopold, mais l'allèle est très probablement apparu chez Victoria elle-même, par une mutation dans une cellule germinale de l'un de ses parents. La leçon laisse croire qu'il est ancien dans la famille. L'option « apparu chez Leopold » est bien écartée, mais l'idée qu'un allèle peut apparaître par mutation chez une conductrice n'est jamais dite.
  - Preuve : moteur l.101-103.
  - Correction proposée : Ajouter dans « après » : « chez Victoria, l'allèle est sans doute né d'une mutation : aucun de ses ascendants n'était hémophile », après vérification de la source.
- **exercice 6** : Quand la paire étudiée est XX, le parent est une mère. L'ovogenèse donne un seul ovule, pas « quatre gamètes ».
  - Preuve : l.290 et l.306 ; le plan (nd-schema, l.332) fait de même (« Étiquette chaque ovule », 4 gamètes).
  - Correction proposée : Écrire « les quatre cellules issues de la méiose » ou suivre un parent XY pour les gonosomes. Sinon, garder la simplification de la leçon et la dire.
- **exercice 4** : L'énoncé nomme III₁ et III₃ sans III₂. Ce n'est pas faux, mais l'élève cherchera III₂.
  - Preuve : l.234.
  - Correction proposée : Appeler la fille III₂, ou dire que III₂ est un autre enfant.
- **exercice 5** : Le cas Turner est écrit « les gonosomes X » (pluriel pour un seul).
  - Preuve : l.274, graine 5.
  - Correction proposée : Écrire « le gonosome X » quand sx.length === 1.

## 2. La correction (commit 4d691f93)

J'ai relu le travail du premier correcteur : il était juste et je l'ai gardé, avec des finitions. Je n'ai relevé aucun plafond. Je n'ai touché ni noyau.js, ni le composant commun des exercices, ni une autre leçon. J'ai commité par groupes de constats. Les captures (1280x800 clair, 390x844 sombre, bandes comprises) sont dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/finir/genetique-humaine/pc et /tel.

- A1 translocation : légende et segment — **corrigé** : La légende dit « rouge : venu du 5 · noir : venu du 11 · gris : les autres » et les autres paires sont grises. Au téléphone le segment fait environ 13 px (mesuré), contre 5 avant.
- A2 exposants et indices au téléphone — **corrigé** : Exposants des génotypes de Victoria et indices de la légende de dominant-homozygote : le plus petit texte de la scène fait 11 px à 390 (mesuré sur victoria, retour-victoria, dominant-homozygote, garrod, dominant-hetero, translocation).
- A discuter : leurres origine-t21, dominant-homozygote, difficultes — **corrigé** : Leurres remplacés par des méprises que l'écran ne contredit : crossing-over, génotype de la mère recopié, nombre de gènes. Retours, étiquettes et fiche du catalogue régénérés. L'option juste d'origine-t21 est chiffrée comme ses leurres (pilotes-fuites à 0).
- A discuter : opinion « 2n = 47 » — **corrigé** : Le nombre est révélé après la réponse et s'écrit « 47 chromosomes ».
- A discuter : garrod — **corrigé** : Le soulignement de I1 est dégagé du trait de fratrie ; vérifié à 390 px.
- A discuter : caryotype-lire, Y au bord du cadre — **corrigé** : Cadre du groupe XXY élargi, de 92 à 112.
- A discuter : sous-titre et note de turner — **corrigé** : Le sous-titre devient « Fécondation : gamète + gamète = œuf ».
- A discuter : rappel, bac-p1-qcm, bac-p1-vf — **corrigé** : La moitié gauche porte maintenant les données de la question. Rien n'y donne la réponse.
- B bloquant : exercice 2, X^AY pour un homme malade — **corrigé** : Retour propre : un homme n'a qu'un X, malade il porte l'allèle.
- B bloquant : exercice 2, X^AX^A pour la mère saine d'un fils malade — **corrigé** : Retour propre à l'hérédité liée à l'X : le fils reçoit son seul X de sa mère.
- B bloquant : exercice 2, I1 en autosomique dominant (A//A) — **corrigé** : Retour : I1 a un enfant sain avec I2, il lui a donné l'allèle normal.
- B bloquant : exercice 3, schéma chromosomique pour les types liés à l'X (signalé deux fois) — **corrigé** : Version propre à l'X : le père a un X porteur et un Y sans allèle. Un seul constat, traité une fois.
- B bloquant : bilan, fille malade d'un père sain — **corrigé** : Devient « Allèle récessif : une fille malade d'un père sain, donc pas sur X ».
- B : gautier, « 2n = 47 » — **corrigé** : Les trisomies s'écrivent « 47 chromosomes ». Les formules XXY (caryotype-lire) et X (turner) restent « forme indicative », déjà déclarées comme telles.
- B : gautier, anachronisme du 21 — **corrigé** : « un petit chromosome en trop, qu'on identifiera comme un troisième 21 ».
- B : exercice 6, leurre œuf XY — **corrigé** : Le leurre est 44A + XX.
- B : exercice 1, correction qui ne conclut pas et retour du leurre « porté par X » — **corrigé** : Correction selon le mode (couple décisif, test du chromosome, nom du mode). Le retour dit « prouvent que l'allèle est récessif ».
- B : exercice 2, accord « un homme saine » (signalé deux fois) — **corrigé** : Traité une fois : sain ou saine selon le sexe.
- B : bilan, frère sain porteur aux deux tiers — **corrigé** : Réservé à l'autosomique récessif à parents sains, fraction calculée.
- B : bac-2-suite, citation tronquée — **corrigé** : Phrase recopiée en entier, comparée à la source docs/sujets.
- B : deux-tiers, « frère » au lieu de « sœur » — **corrigé** : « une sœur saine : porteuse ou non ».
- B : quart, nombres tapés à la main — **corrigé** : Les nombres viennent des outils. Plus aucun 44, 45, 46, 47 ni 22A écrit à la main dans le moteur ou les exercices.
- B : exercice 5, leurre « n = 24 » et étiquettes — **corrigé** : n = 23 = 22A + X ; étiquettes et retours propres au cas.
- B : exercice 1, conductrice sous dominance, accord « 1 femmes », indice de longueur, étiquettes absentes de `erreurs` — **corrigé** : La bonne option est la plus longue dans 22 % des questions, sous le hasard (33 %). Aucune étiquette hors de la liste.
- B : exercice 2, retours et étiquettes (homme XR, AR malade, mère XR, I1 AD), correction sans justification — **corrigé** : La raison dépend de l'enfant malade réellement trouvé dans l'arbre (j'ai corrigé un cas où la mère d'un fils malade lisait « saine, elle a deux X »).
- B : exercice 3, étiquettes perdues au dédoublonnage, retour fille/fils, « de le parent », « 1 correspondent », correction partielle, bonne option toujours la plus longue — **corrigé** : Erreurs nommées passées avant les fractions génériques, retours génériques, gamètes et dénominateur corrigés. J'ai aussi corrigé « 2 filss ».
- B : exercice 4, ⅙ en n/d, étiquette du leurre ¼, III₂ absent — **corrigé** : Glyphe ⅙, étiquette « conjoint homozygote pris pour porteur », la fille s'appelle III₂.
- B : exercice 5, indice et retours qui parlent d'un caryotype non affiché — **corrigé** : Indice et retours réécrits sans « place ». L'énoncé donne toujours autosomes et gonosomes : c'est un exercice d'addition de niveau 1.
- B : exercice 5, pluriel « les gonosomes X » — **corrigé** : « le gonosome X ».
- B : exercice 6, « la chromosome 21 », étiquette de la division I, correction Q2, « gamète à 0 exemplaire » — **corrigé** : « paire de chromosomes 21 », étiquette « division II appliquée à la division I », ligne de correction pour Q2, « sans chromosome 21 ».
- B : exercice 6, ovogenèse (quatre gamètes chez la mère) — **corrigé** : Je parle des quatre cellules issues de la méiose. Pour les gonosomes, l'énoncé parle d'une mère.
- B : couple-decisif et dominant-hetero, option juste au sens strict notée fausse — **corrigé** : La question porte sur la conclusion et sa raison : « Quelle conclusion, avec quelle raison, la copie doit-elle donner ? ».
- B : victoria, mutation chez Victoria — **non corrigé** : Ce fait historique n'a aucune source dans le dépôt ; la consigne interdit d'afficher un fait non sourcé. Le retour actuel reste exact pour Leopold.

Contrôles rendus par le correcteur : pilotes-parcours --porte : 41/41 étapes, 0 erreur, aucun défaut à 1280x800 et à 390x844. pilotes-fuites --porte (genetique-humaine) : 0 signalement, plafond 0 (pilotes-fuites-ecran : 0). pilotes-regles --porte : les règles armées tiennent (0 écart, 1 cible non atteinte : bac-p1-qcm, 83 mots pour une cible de 60, citation du sujet). pilotes-exercices --porte : aucun défaut, 6 gabarits, 1 800 tirages. Comptage sur 1 000 tirages de chaque gabarit : plantage 0, texte brut ou undefined/NaN 0, options égales 0, une seule bonne option par QCM, piège égal à la réponse 0, étiquette hors liste 0. token-gate, contrast-gate (80 paires) et syntaxe-vieux-moteurs : passent. tsc --noEmit : aucune erreur. apprentissage-catalogue --strict : 0 écart, 0 avertissement. typo-francaise --porte /pilote/genetique-humaine : tient. Build refait sur le dernier code de l'application ; le dernier commit ne touche que le catalogue et une étape de leçon déjà rebâtie. Captures regardées : avant et après sur les étapes à question, bande de chaque animation changée ; les captures de victoria, difficultes, dominant-hetero, bac-2-suite, fin, ainsi que les bandes de garrod et de turner, sont dans le paquet sans que je les aie regardées une à une.

Non vérifié par le correcteur : La réponse n'est pas lisible dans les étapes que j'ai regardées avant la réponse. Je n'ai pas regardé une à une les captures de victoria, difficultes (téléphone), dominant-hetero, bac-2-suite, fin, ni les bandes de garrod et de turner. Je n'ai pas re-capturé les 19 étapes après la dernière modification de texte (option juste d'origine-t21) : seul son texte a changé, mais je ne l'ai pas revue à l'écran. Le thème clair au téléphone et le thème sombre au bureau n'ont pas été capturés. En thème sombre, « noir » de la légende désigne une couleur claire. Je n'ai pas modifié ce libellé hérité. Les formules 2n = 47 = 44A + XXY et 2n = 45 = 44A + X restent « forme indicative », car leur écriture n'est pas vérifiée par une source. La mutation de Victoria n'est pas ajoutée, faute de source.

## 3. La vérification du diff par un lecteur neuf (b77fcfa8 → 4d691f93)

Aucun bloquant ; 5 points à corriger.

- **exercice risque-enfant (web/src/components/pilote/exercices/genetique-humaine.js, ex3, dédoublonnage des leurres `nommees`)** : Quand l'erreur de dénominateur donne ½, elle a la même valeur que le leurre « ½ par un seul parent ». `h.melange(nommees)` décide alors au hasard laquelle des deux étiquettes reste, et donc quel retour s'affiche. Pour les questions qui portent sur un sexe, l'élève qui a confondu « parmi les garçons » et « parmi tous les enfants » lit environ une fois sur deux « Tu as raisonné sur un seul parent ». Le commentaire de la correction (« un dédoublonnage ne remplace jamais une erreur nommée ») ne tient pas : les deux erreurs sont nommées.
  - Preuve : Sur 1 000 tirages : « garçon malade (parmi tous) » avec XH Xh × XHY, 85 tirages ½[½ par un seul parent] contre 80 ½[dénominateur] ; « fille malade (parmi tous) » avec XH Xh × XhY, 32 tirages ½[½ par un seul parent] contre 43 ½[dénominateur]. Au total, 117 tirages sur 1 000 donnent le mauvais retour.
  - Correction proposée : Ne pas mélanger `nommees`. Placer l'entrée `autre` (E_DENOM) en tête quand elle existe : `[...(autre ? [denomEntry] : []), ...h.melange(baseNommees), ...h.melange(sansLien)]`. Sur une question qui porte sur un sexe, un ½ vient du dénominateur.
- **exercice risque-enfant, leurre « proportions inversées » quand la bonne réponse vaut 0** : Avec XH Xh × XHY et la question « une fille malade (parmi tous les enfants) », la réponse est 0 et le leurre inversé vaut [4−0]/4, soit 1. Depuis que les erreurs nommées passent avant les fractions sans lien, ce leurre absurde (« une fille malade à coup sûr ») est TOUJOURS présenté. Son retour, « tu as donné la part des cases opposées », ne correspond à aucun calcul qu'un élève ferait. Avant, ¼ ou ¾ pouvaient le remplacer.
  - Preuve : 94 tirages sur 1 000 donnent les options « 0* ; 1[proportions inversées] ; ½[½ par un seul parent] » (graines 1 et 6, par exemple).
  - Correction proposée : Ne pas pousser « proportions inversées » quand p[0] === 0 (ou quand p[0] === p[1]). La fraction sans lien ¼ (fils malade parmi tous, une confusion de sexe plausible) prend alors la place.
- **exercice non-disjonction, retour du piège v = 1 (« un seul gamète anormal »)** : Le mot « gamètes » est devenu « cellules » sans que le pronom suive : « Les deux cellules issues d'une cellule qui se divise mal sont anormales : l'un a un exemplaire de trop, l'autre en manque. »
  - Preuve : Texte de `pieges[0].fb` dans ex6 (graines 1, 2, 5 et 7).
  - Correction proposée : « l'une a un exemplaire de trop, l'autre en manque ».
- **graphe-transversal.ts, conceptions dont les renvois n'ont pas suivi le changement des leurres** : (1) gh.un-parent-sain-recessif et gh.homozygote-pris-porteur citent encore l'étape « dominant-homozygote », qui porte maintenant gh.malade-homozygote et gh.genotype-copie-mere. (2) gh.anomalie-nombre-gene cite encore l'étape « origine-t21 », dont le leurre est devenu gh.crossing-over-nd. (3) Deux renvois d'exercice manquent dans les conceptions, alors que la spec (`g`) et la fiche du catalogue les déclarent : gh.homozygote-pris-porteur n'a pas ["genetique-humaine","porteur-conditionnel","conjoint homozygote pris pour porteur"], et gh.hemizygotie-ignoree n'a pas ["genetique-humaine","risque-enfant","père à deux X (hémizygotie ignorée)"]. (4) Le libellé de gh.fils-parmi-tous dit encore « parmi les fils », alors que l'erreur couvre aussi les filles (« dénominateur : un sexe ou tous les enfants »). Le contrôle (apprentissage-catalogue.mjs, 0 écart) vérifie seulement que l'étape existe, pas que la conception y est encore exercée : il ne voit rien.
  - Preuve : graphe-transversal.ts lignes 290, 291, 296 et 305, à comparer avec spec-genetique-humaine.mjs (q["dominant-homozygote"], q["origine-t21"], g["porteur-conditionnel"], g["risque-enfant"]).
  - Correction proposée : Retirer "dominant-homozygote" des `etapes` de gh.un-parent-sain-recessif et de gh.homozygote-pris-porteur, et retirer "origine-t21" de celles de gh.anomalie-nombre-gene. Ajouter les deux renvois d'exercice manquants. Reformuler le libellé de gh.fils-parmi-tous : « parmi les enfants d'un sexe » et « parmi tous les enfants » confondus.
- **genetique-humaine-outils.js PIEGES_FIN, ligne 3 du bilan, comparée à l'étape deux-tiers** : Le sujet de l'étape deux-tiers est devenu « une sœur saine : porteuse ou non », et elle parle de III₃, une fille. La ligne du bilan qui la résume dit toujours « un frère sain d'un malade a ⅔ de chances d'être porteur ». Le bilan ne cite donc pas la personne vue dans l'étape.
  - Preuve : moteur.js : sujet de « deux-tiers » ; outils.js : PIEGES_FIN[2].
  - Correction proposée : « … un frère ou une sœur sains d'un malade ont ⅔ de chances d'être porteurs. » (la valeur reste FRERE_SAIN, calculée).

Non vérifié : Je n'ai rien regardé dans un navigateur : ni capture, ni rendu au téléphone. Donc non vérifié : le nouveau rendu en em des exposants (outils.js, branche `tel`), `plat()` qui écrit les indices en chiffres pleins dans les titres, les « cartes » des étapes rappel, bac-p1-qcm et bac-p1-vf (chevauchement avec le titre ; les espaces multiples de « ♂ n//n   ×   ♀ N//N » sont probablement réduits à une seule en SVG ; les glyphes ♂/♀ peuvent manquer dans la police), le cadre du groupe XXY porté à 112, les couleurs et la légende de la translocation. Je n'ai pas relu les figures d'arbre (svgArbre n'a pas changé). Ce qui est vérifié : 1 000 tirages par gabarit avec mon propre harnais, sans aucun plantage, undefined, NaN, null ni gabarit non rempli, sans option en double, avec une seule bonne réponse par question, sans piège égal à la réponse et sans étiquette absente de `erreurs`. Le vérificateur du dépôt (pilotes-exercices --tirages 1000) ne trouve aucun défaut, pilotes-fuites ne fait aucun signalement pour genetique-humaine (plafond 0), et apprentissage-catalogue trouve 0 écart. J'ai lu les textes produits pour les trois modes de mode-arbre, pour toutes les raisons de la correction de genotypes-arbre et pour risque-enfant, non-disjonction et formule-caryotype : toutes les valeurs sont recalculées et justes (⅙ = ⅔ × ¼, 45/46/47, les formules de l'œuf, les fractions de l'échiquier). La citation du bac 3.b est désormais conforme au sujet (docs/sujets/svt/expression-information-genetique.md:86) : elle a été rétablie, pas reformulée.

## 4. La reprise (commit e3fa4eab)

Les cinq constats étaient fondés et sont corrigés. Le comptage sur 1 000 tirages ne montre plus de ½ du « seul parent » à la place du dénominateur, ni de leurre « proportions inversées » à 0 ou 1. Tous les contrôles passent après la dernière modification. Les captures « avant » manquent, et un seul des quatre accrochages du mot-clé est vérifié sur les captures.

Contrôles : Après la dernière modification (build refait, serveur sur le port 3450) :
- pilotes-parcours --porte (1280) : 41/41 étapes, 0 erreur, rc 0.
- pilotes-parcours --porte --ecran 390x844 : 41/41 étapes, 0 erreur, rc 0.
- pilotes-fuites --porte : 0 signalement, plafond 0 inchangé.
- pilotes-regles --porte : 0 écart, 1 cible non atteinte (bac-p1-qcm, 83 mots pour une cible de 60), comme avant mes changements.
- pilotes-exercices --porte : 6 exercices, 1 800 tirages vérifiés, aucun défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs : rc 0.
- npx tsc --noEmit : rc 0.
- apprentissage-catalogue --strict : 0 écart, 0 avertissement.
- typo-francaise --porte /pilote/genetique-humaine : 0 défaut.

Comptes sur 1 000 tirages de risque-enfant, première question de probabilité (le tirage ne donne qu'une question de ce type) :
- enfant malade, ¼ : ¼*, ¾[inversées], ½[un seul parent] = 133.
- enfant malade, ½ : ½*, ¼[sans lien], ¾[sans lien] = 120.
- enfant sain, ½ : ½*, ¼[sans lien], ¾[sans lien] = 130.
- enfant sain, ¾ : ¾*, ¼[inversées], ½[un seul parent] = 121.
- fils malade parmi les garçons : ½*, ¼[dénominateur], ¾[sans lien] = 162.
- garçon malade parmi tous : ¼*, ½[dénominateur], ¾[inversées] = 165.
- fille malade parmi tous, réponse 0 : 0*, ¼[sans lien], ½[un seul parent] = 52 ; 0*, ¾[sans lien], ½[un seul parent] = 42.
- fille malade parmi tous, réponse ¼ : ¼*, ½[dénominateur], ¾[inversées] = 75.
Total 1 000. Plus aucun tirage où ½[un seul parent] remplace le ½[dénominateur], ni où « 1[inversées] » apparaît.

Non vérifié : - Les captures « avant » ne sont pas faites : je n'ai pas rebâti le commit 4d691f93. Le texte d'avant est connu par le diff.
- Seule l'étape « fin » (bilan) a été capturée et regardée, en « apres » à 1280 et à 390 px, dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/finir/genetique-humaine-2/apres-1280/41-fin-entree.png et apres-390/41-fin-entree.png. Dans cette capture à 390 px, le sous-titre de la ligne 1 du bilan reste coupé, ce qui n'est pas de mon fait.
- Je n'ai pas capturé le rendu des exercices risque-enfant et non-disjonction : le comptage porte sur la génération des options, pas sur l'écran. Le composant commun des exercices n'est pas touché.
- Le retour du leurre ¼ ou ¾ « fraction sans lien » sur la question « fille malade parmi tous, réponse 0 » n'a pas été relu à l'écran.
- La CI distante n'a pas tourné : je n'ai rien poussé.

## 5. Vu par la séance principale avant la fusion

Étapes regardées à 390 px : `victoria`, `deux-tiers`, `dominant-homozygote`, `rappel`, `caryotype-lire`, `origine-t21`, `turner`, `translocation`, `opinion`, `bac-p1-qcm` ; `translocation` et `dominant-homozygote` à 1280 px. Les six exercices à 390 px, énoncé et correction, deux tirages (`pilotes-exercices-captures`). Trois défauts vus sur les captures des exercices et corrigés à la main (commit 92132009) :

- **exercices 1 et 2** : les noms des individus de l'arbre faisaient 7 px au téléphone (21 unités dans un dessin de 1000) ; ils passent à 28 unités ;
- **exercices 1, 2, 3, 4, 5 et 6** : huit lignes de correction et un énoncé finissaient par « (barème indicatif) » sans qu'aucun barème soit affiché ; mention retirée ;
- **exercice 3** : « 4 cases, dont 2 correspondent à un enfant malade (2 garçons, 2 filles) » se lisait comme le détail des malades ; la parenthèse passe avant « dont ».

Contrôles sur la branche fusionnée : `pilotes-parcours --porte` à 1280 et à 390 px (41 étapes, 6 exercices, aucun défaut), `pilotes-fuites` 0 signalement, `pilotes-fuites-ecran` 0 signalement, `pilotes-exercices` 1 800 tirages sans défaut, catalogue strict 0 écart. Pour information : à 1280 px le texte déborde du panneau à 36 étapes sur 41 (25 à 33 sur une cinquantaine dans les leçons plus anciennes) : la leçon est plus bavarde que les autres. Reste non regardé : le thème sombre ; les animations en mouvement après la dernière reprise ; un fait resté sans source et donc non affiché (la mutation apparue chez Victoria).
