# Relecture de /pilote/evolution-spontanee (tour 1)

Décompte du relecteur : 2 bloquants (3 listés), 9 à corriger côté écran, plus les points de science et d'exercices ci-dessous, 5 à discuter côté écran. Les captures citées sont celles du relecteur (`/home/user/lecon-credit-api/evolution-spontanee/tmp/…`).

## Bloquants

1. **critere** : la question porte sur CH₃COOH + NH₃ (K = 2,5 × 10⁴, Q_r,i = 50), mais la scène reste celle de la leçon : axe de 10⁻³ à 10³, marque « K = 0,25 », trajets fantômes vers 0,25. L'indice dit « Place 50 et 2,5 × 10⁴ sur l'axe » alors que 2,5 × 10⁴ est hors de l'axe. À la révélation, les domaines « sens direct (1) | sens inverse (2) » se dessinent autour de 0,25 : 50 tombe dans « sens inverse (2) » alors que le panneau affiche « le sens direct (1) ». Preuve : moteur l. 278, 288, 299 ; scenes-a l. 108. Correction : cacher l'axe et les domaines de la leçon pour la partie NH₃, ou un axe propre (jusqu'à 10⁵, marque K = 2,5 × 10⁴, point à 50).
2. **qr-glisse** : la rétroaction du pari « rien ne change » (melange-pari) affirme « À l'équilibre, Q_r vaut K », réponse de qr-glisse ; la scène de qr-glisse écrit « valeurs calculées depuis K ». Preuve : moteur l. 185, 192 ; scenes-a l. 47, 137. Correction : « Autant de chaque espèce : est-ce forcément l'équilibre ? Regarde les barres. » ; ne pas écrire « depuis K » avant qr-glisse.
3. **ajout** : aucune option du pari n'est marquée juste ; le bilan lit `bet("ajout")`, toujours faux, et affiche à tout élève « tu pensais qu'un réactif ajouté impose le sens direct ». Preuve : moteur l. 335-339, 101, 650-652, 673 ; Q_r,i = 0,50 > K = 0,251, sens inverse (2). Correction : ajouter `1` à l'option « dans le sens inverse : Q_r,i baisse mais reste au-dessus de K ».

## À corriger

1. **ni-final** : les crochets fermants disparaissent devant l'indice « éq » (« [Zn²⁺éq = … »). moteur l. 93 : `slice(0, -4)` au lieu de `slice(0, -3)`.
2. **qr-ou-k** : le sous-titre de critere « deux mélanges, un seul K » et les énoncés « Même réaction, même K » (sous-k-pari, retour-transfert) donnent la conclusion « K reste 0,25 ». Correction : sous-titre neutre (« deux mélanges côte à côte »), « Même réaction » sans « même K » avant qr-ou-k. (moteur l. 278, 265)
3. **retour-transfert** : « Si ta raison était « K est plus petit que 1, donc ça recule », l'étape suivante la met à l'épreuve » annonce l'issue. Correction : « Tu avais parié sur l'acide éthanoïque ; garde ta raison en tête. » (moteur l. 126)
4. **retour** : le sous-titre « avant l'évolution » alors que l'animation finit sur l'équilibre ; l'entrée part de l'état final d'ajout et interpole à 1,0 mmol (le point de Q_r monte de K vers 1,0). Correction : état initial posé sans interpolation, sous-titre « de l'état initial à l'équilibre ». (moteur l. 346-347)
5. **retour-transfert** : même défaut d'entrée, la scène glisse de l'équilibre de l'énigme vers le mélange T. Correction : poser T d'emblée. (moteur l. 356)
6. **egal-k** : les flèches « 2 ← → 1 » sont tracées par-dessus l'étiquette « K = 0,25 ». (scenes-a l. 70, 72-75) Correction : flèches au-dessus de l'axe ou étiquette sous les flèches.
7. **redox-sens** : le repère « 2 » chevauche la note « Zn(s) et Ni(s) : hors de Q_r » ; idem redox-qui, ni-final, vitesse, melange-pari (révélation), question (« valeurs calculées depuis K »). (scenes-a l. 44, 47, 49) Correction : descendre les notes (y ≈ 236) ou x ≥ 140.
8. **sous-k-pari** : « 0,100 mmol » contre « 0,10 mmol » ; les barres passent de « 1,0 » à « 1,00 mmol » au premier instant des révélations. (outils l. 174-177, nAff) Correction : arrondir v avant le choix des décimales (1e-9).
9. **volumes** : la scène des quatre flacons ne montre pas l'équation ; « 25 mL de l'acide éthanoïque » (article fautif, forme variable) ; concentration écrite deux fois. (scenes-b l. 16, 49-51, 75-78) Correction : eqRows en tête, « 25 mL de solution d'acide éthanoïque » pour les quatre, supprimer la ligne redondante.
10. **qr-glisse** : l'indice du leurre « tout près de zéro » (« les réactifs ont-ils tous disparu ? ») est faux : le système évolue dans le sens inverse, ce sont les produits (numérateur) qui sont consommés. (moteur l. 223) Correction : « les produits (au numérateur) ont-ils tous disparu ? » ou « Reste-t-il de chaque espèce à l'équilibre ? ».
11. **qr-route** : « 0,20 mmol d'éthanoate de sodium a réagi » : l'espèce qui réagit est CH₃COO⁻. (moteur l. 232) Correction : « 0,20 mmol d'ions éthanoate CH₃COO⁻ a réagi ».
12. **bilan** : « K vaut 0,25 pour la réaction de la leçon, 10¹⁸ avec des métaux » : 10¹⁸ n'est que le K de Zn + Ni²⁺. (scenes-b l. 153) Correction : « 10¹⁸ pour la réaction du zinc avec les ions nickel ».
13. **bac-ed** : nombres écrits à la main (K = 5·10³⁶, 10²⁰⁰, « 6,5.10⁻¹ », 10⁻²/10⁻² dans la dérivation, K de s2012) alors que l'en-tête du moteur affirme le contraire. (moteur l. 52, 54, 71, 503-504 ; scenes-b l. 82, 95-96) Correction : les produire depuis BAC12.K, BAC17.K, BAC17.cCu, BAC12.cCu, avec un formateur gardant la typographie du sujet.
14. **volumes** (commentaires) : valeurs périmées dans outils l. 99-104 (0,20 mmol, 49 mL, Q = 0,050, leurre inversé 20) ; le code donne n = [0,25 ; 0,20 ; 0,050 ; 0,040] mmol, V = 54 mL, Q = 4,0 × 10⁻², leurre inversé 25. Mettre à jour les commentaires (et le plan, § étape 18).
15. **exercice 2** (quatre flacons) : le flacon d'acide benzoïque est tiré jusqu'à 0,20 mol·L⁻¹ (≈ 21 % des tirages au-dessus de la solubilité ≈ 2,8 × 10⁻² mol·L⁻¹). Garde-fou seulement sur le mélange. (exercices l. 219-226) Correction : filtre `u.C[3] <= 1.5e-2` ou C[3] dans {1, 2, 5} × 10⁻³ et 1,0 × 10⁻².
16. **exercice 3** : pour les équations des sujets, Q_r,i tiré en puissances de 10 jusqu'à 10²⁰³ (états impossibles à préparer). (l. 302-308) Correction : oxydoréduction, |log Q_r,i| ≤ 8 et côté Q_r,i < K seulement ; « au-dessus de K » réservé aux acido-basiques.
17. **exercice 5** (dilution) : le filtre ne vérifie que l'équilibre ; 1 tirage sur 3 affiche 2,0 mmol d'acide benzoïque dans 100 mL initialement. (l. 413) Correction : ajouter `n[3] <= 1.5`.
18. **exercice 7** : le retour « puissances mal simplifiées » cite toujours 0,65²/0,65³ ; ~38 % des tirages concernés n'ont aucun 0,65 à l'écran. (l. 583) Correction : construire avec cR et cP affichés, ou sans nombres.
19. **exercice 7** (étiquettes) : Q_r,i ≤ 1 et sens inverse enregistré « quotient renversé » au lieu de « critère lu à l'envers » ; « solides écrits dans Q_r » enregistré « quotient renversé » ; exercice 4 : piège « × V » enregistré « quotient renversé ». (l. 590, 593-594, 382) Correction : « critère lu à l'envers », « solide écrit dans $Q_r$ », « volume mal placé » (déclarer dans `erreurs`).
20. **exercice 4** : la correction écrit les pK_A à deux décimales (10^{9,20−4,80}), l'énoncé à une (sauf 3,75). (l. 372, 392) Correction : `pka === 3.75 ? 2 : 1`.
21. **exercice 1** : dans la branche redox 1:1 (z12, z11), le filtre n'accepte jamais rien ; 69 tirages sur 1332 ont Q_r,i = 1, le leurre disparaît et l'erreur est acceptée. (l. 170-172) Correction : pour nR = nP = 1, ne garder que [1/q] dans fi (plus les variantes d'exposants) et rejeter cR = cP.
22. **exercice 2** (pieges) : un leurre est retiré s'il est à moins de 2 × seuil de la réponse d'un leurre gardé ; les retours spécifiques sont perdus (l. 56, graines 1, 2 ; exercice 7 graine 5 ; exercice 5 graine 4). Correction : distance relative entre leurres, |q.v − p.v| ≤ 0,1·max(|q.v|, |p.v|), sans seuil de la réponse.
23. **exercice 2** (branche acido-basique) : la correction ne donne ni la réponse à Q1 (n d'éthanoate) ni les quatre quantités ; l'énoncé écrit « de l'acide éthanoïque », « de l'éthanoate de sodium » à côté de « de benzoate de sodium ». (l. 229, 244-246) Correction : étape n_1…n_4 = … mmol et substitution dans Q_r,i ; « d'acide éthanoïque », « de benzoate de sodium », « d'éthanoate de sodium », « d'acide benzoïque ».
24. **exercice 3** (Q_r,i = K) : les leurres « le sens direct (1) » / « le sens inverse (2) » et « augmente / diminue jusqu'à K » portent « $Q_r$ pris égal à $K$ à tout instant », erreur inverse. (l. 643, 660-661) Correction : étiquette dédiée « évolution prévue alors que $Q_{r,i}=K$ », déclarée dans `erreurs`.
25. **exercice 4** (étiquettes) : Q2, le leurre Q×V porte « quotient renversé » ; Q3, « aucun des deux » porte « le seuil pris égal à 1 » et sa rétroaction « Ni $Q_{r,i}$ ni $K$ ne sont égaux ici » ne dit rien. (l. 382, 366) Correction : étiquette propre à Q×V ; pour « aucun des deux » : « $Q_r$ pris égal à $K$ à tout instant » et « $Q_{r,i} \neq K$ : le système évolue. »
26. **exercice 4** (Q4, « Laquelle de ces espèces se forme ? ») : la bonne réponse vient toujours du premier couple, la troisième option (second couple) est toujours fausse. (l. 386-388) Correction : tirer laquelle des deux espèces formées est juste ; leurres construits sur les deux espèces consommées.
27. **exercice 5** (« mélange initial ») : les options supposent un équilibre avant l'ajout ; « aucun sens : $Q_r$ reste égal à $K$ » est faux puisque Q_r n'a jamais égalé K ; ligne 483, les deux branches du ternaire donnent la même étiquette. (l. 479, 482, 483) Correction : options nues (« le sens direct (1) », « le sens inverse (2) », « aucun des deux ») sans mention d'équilibre antérieur ; « critère lu à l'envers » dans la branche fausse, déclaré dans `erreurs`.
28. **exercice 5** (dilution 2017) : la correction ne montre ni Q_r avant dilution ni f = 10 ; elle nomme l'expression Q_r,i puis Q_r′ = f·Q_r sans les nombres du tirage ; graine 43 affiche « 10000 ». (l. 446-447) Correction : Q_r,i = (2,0·10⁻³)²/(0,10)³ = 4,0·10⁻³ puis Q_r′ = 10 × 4,0·10⁻³ = 4,0·10⁻² ; notation scientifique dès 10⁴.
29. **exercice 6** : dans « Peut-on connaître le sens… ? » la bonne option est la seule à énoncer la méthode ; dans « Où le point… s'arrêter ? » le leurre « au bout de l'axe » porte « critère lu à l'envers » alors que le sens est juste. (l. 540, 527) Correction : leurres aussi précis (« non : il faut laisser évoluer et mesurer $Q_r$ », « oui : on compare $K$ à 1 ») ; étiquette propre pour « au bout de l'axe ».
30. **exercice 7** (étiquettes) : en 1:1 le leurre « solides dans $Q_r$ » est « quotient renversé » ; Q4 « le sens inverse (2) » est « quotient renversé » alors que sa rétroaction dit « Critère lu à l'envers » ; « aucun des deux » est « deux concentrations égales prises pour l'équilibre » même quand les concentrations diffèrent (1894 tirages sur 3000). (l. 590, 594, 595) Correction : « solide écrit dans $Q_r$ » ; « critère lu à l'envers » ; « deux concentrations égales… » seulement si cR === cP, sinon « $Q_r$ pris égal à $K$ à tout instant ».
31. **exercice 7** : la rétroaction « puissances mal simplifiées » est écrite pour les valeurs 2017 (« $0{,}65^2/0{,}65^3$… ») et affichée avec d'autres concentrations (271 tirages sur 3000). (l. 583) Correction : `${cAff(cP)}^2/${cAff(cR)}^3` ne vaut pas `${cAff(cP)}^2/${cAff(cR)}^2`, ou formulation générale.
32. **exercice 7** : environ 1 tirage 2017 sur 6 (166 sur 3000), une mauvaise méthode donne exactement la valeur attendue (exposants oubliés, puissances mal simplifiées, quotient renversé acceptés). (l. 568-574) Correction : hors cas imprimé du sujet, rejeter les tirages où cP/cR, (cP/cR)² ou 1/q est à moins de 10 % de q (comme l'exercice 1, ligne 171).
33. **exercice 7** : l'énoncé se présente comme « Bac PC 2017, session normale (sujet de la filière PC) » alors que, 2 tirages sur 3, les concentrations sont inventées. (l. 599) Correction : quand `imprime` est faux, « D'après le bac PC 2017, session normale : concentrations modifiées ».

## À discuter

1. **qr-ou-k** : à la révélation, les étiquettes défilent par des valeurs intermédiaires (« Q_r,i = 1,3 », « 1,97 », barre « 1,31 mmol »). Correction : masquer les lectures pendant le tween de n3, ou poser n3 = 2 d'un coup. (moteur l. 313)
2. **volumes** : la bonne réponse « 4,0 × 10⁻² » est la seule en notation scientifique face à « 1,0 » et « 25 ». Correction : même forme (0,040 ; 1,0 ; 25) ou leurre de même forme. (moteur l. 397-399)
3. **q1** : le leurre « elle confond Q_r,i égal à un avec l'équilibre » est contredit par la copie (elle conclut « le système recule »). Correction : une erreur réellement attribuable à la copie. (moteur l. 559)
4. **redox-qr** : « Zn(S) … Ni(S) » (S majuscule) à redox-qr et q1, « (s) » ensuite. Correction : le dire une fois (notation du sujet 2011 R) ou unifier en (s). (scenes-b l. 110-111 ; moteur l. 63)
5. **bac-2a** : au téléphone, les données du sujet dans la scène et les concentrations sous les barres (qr-route, redox-sens) sont très petites. Correction : reprendre les données dans le panneau ou agrandir le corps.
6. **exercice 7** : quand `imprime` est faux, « Bac PC 2012, session normale (sujet de la filière PC) » avec des concentrations tirées. Correction : « Équation et K du sujet 2012 N (filière PC) ; concentrations de l'exercice ». (l. 567-570, 599)
7. **exercice 5** : « le sens direct (1) : Q_r passe sous K », « aucun sens : Q_r reste égal à K » supposent un franchissement ; correction : « Q_r est sous K » / « au-dessus de K » / « vaut K ». (l. 466, 479)
8. **exercice 7** : le sens est toujours « le sens direct (1) » (K ≥ 10¹⁸, Q < 10¹²), la branche sens 2 de Q5 est du code mort ; en Q5 la bonne réponse est la seule à dire « oxydé ». Correction : accepter la constante, ou l'ensemble 2×2 complet. (l. 576, 609-617)
9. **exercice 3** : Q_r,i souvent chimiquement inatteignable (jusqu'à 5,6·10¹⁰⁴ Al/Cu ; Zn/Cu 3,2·10³⁸). Correction : bornes réalistes pour l'oxydoréduction (voir « À corriger » 16). (l. 302-308)
10. **exercice 6** : lq peut valoir 0 ; le leurre « vers la graduation 1, puis il s'y arrête » n'a alors pas de sens. Correction : exclure lq = 0. (l. 509)
11. **exercice 1** : la correction donne Q_r,i à 3 chiffres significatifs (0,0500 ; 0,400) pour des données à 2, sans substitution en redox, unité seulement après la dernière concentration. Correction : 2 chiffres (ou qAff de la leçon), substitution en redox, unité à chaque concentration. (l. 152)

## Ce qui n'a pas été vérifié

Écran : signalements de pilotes-fuites-ecran tous écartés par le relecteur (E1 qri-calc « 1,0 » : donnée ; E1 qr-ou-k « 0,25 » : marque K, la vraie fuite est le sous-titre de critere ; E1 rappel « 0,25 » : donnée ; E3 qri-calc et rappel : leurres de vraies erreurs) ; pilotes-fuites : 0 signalement.

- La science et les exercices (gabarits, tirages) relus par les deux autres lecteurs ; aucune page /exercices ouverte par le lecteur d'écran.
- Mauvaises réponses vues à 1280 seulement (critere, qr-ou-k, retour-transfert, rappel, volumes, redox-sens, ni-final), pas au téléphone.
- Texte de l'étape retour pour les trois paris : vu pour « acide éthanoïque » et « acide benzoïque » seulement.
- Curseur vu seulement par « Montre-moi un exemple ».
- Bandes d'animation limitées à 1,5 s ; fin des révélations longues (redox-sens 3,1 s, retour 2,3 s) vue sur les captures « après ».
- Taille du texte de chaque scène au téléphone non mesurée ; recouvrement de la barre « Exercices / Où j'en suis » par l'en-tête « bac. » sur toutes les captures 390, probablement du noyau commun, non rapporté.
- Thème sombre à 1280 et largeurs 900 et 1024 px.
- Science recalculée avec node (K = 0,251 ; 1/K = 4,0 ; Q_r,i des mélanges E, S, A, P, T ; ROUTE ; CRITERE ; DOUBLE ; VOLUMES ; Zn/Ni ; sujets 2012, 2017, 2011 R ; copies q1 à q3). Données des sujets relues dans docs/sujets, pas dans les scans.
- Non vérifié : K = 2,5 × 10⁴ « calculée dans la leçon précédente » (seule sa source pK_A) ; « Les sujets écrivent aussi Qr_i » (le sujet 2011 R écrit « Qri ») ; « l'équilibre dynamique de la première leçon de chimie » ; rendu KaTeX et texte après passes ix/pct ; solubilité de l'acide benzoïque (≈ 3,4 g·L⁻¹, valeur de mémoire) ; content/pc/evolution-spontanee (items, bank) et catalogue non relus ; référentiel lu via la fiche C7 de la bible et le plan.
- Exercices : rendu KaTeX (pilotes-exercices.mjs, 300 tirages : aucun défaut) ; figure SVG de l'exercice 6 ; mise en page au téléphone ; cohérence des notations et chiffres significatifs avec la leçon ; identifiants de capacité contre le référentiel ; portée des citations de sujets au-delà des valeurs de evolution-spontanee-outils.js.

---

# Correction et vérification (reprise du 8 décembre 2026)

## La coupure de la chaîne

La chaîne `lecon` a été coupée par l'arrêt du conteneur pendant le premier tour de correction. Le correcteur
avait commité deux fois (9d39d217, 41061972), et il repassait les contrôles. Il laissait une ligne non commitée :
à critere, la révélation cachait l'axe, les fantômes et l'équation de la leçon avant de passer à l'axe NH₃.
Cette ligne est juste. Elle est reprise telle quelle (686dee5f).

La chaîne n'a pas été relancée. Une séance de reprise a fait le point du diff `edfd5d5b..41061972` et repassé les
contrôles. Elle a confié le reste à un correcteur (f59eaa06, entré en 25f6aa5d), puis fait vérifier le tout par
un relecteur navigateur neuf. Un second tour de correction a suivi (5e0d5e6c, entré en 2299af17). Ce second tour
n'a pas été revu par un relecteur neuf : la séance de reprise a regardé elle-même ses captures, faute de budget.

## Le point du tour 1, item par item

**Bloquants**
- B1 critere : corrigé. Un axe propre à la réaction NH₃ (de 1 à 10⁶), la marque K = 2,5 × 10⁴, le point à 50,
  et les domaines autour de K. L'axe et l'équation de la leçon sont cachés. L'indice ne parle plus de l'axe.
- B2 : corrigé. La rétroaction est neutre, et la note devient « quantités calculées ».
- B3 : corrigé. L'option « sens inverse » est juste, et le bilan distingue les deux erreurs.

**À corriger**
- 1 à 14 (leçon) : tous corrigés.
  - 1 : les crochets.
  - 2 et 3 : les sous-titres et les énoncés sans la conclusion.
  - 4 et 5 : `d: 1`, état initial posé, sous-titre « de l'état initial à l'équilibre ».
  - 6 : les flèches à AY + 62.
  - 7 : les notes à y = 240.
  - 8 : nAff arrondi.
  - 9 : l'équation, « de solution d'… », la ligne en double supprimée.
  - 10 et 11 : l'indice, les ions éthanoate.
  - 12 : Zn + Ni²⁺.
  - 13 : sujetH, sujetF, sujetT, sujetU.
  - 14 : les commentaires et le plan.
- 15 à 33 (exercices) : tous corrigés dans le code, d'après le diff.
  - 15 : C[3] ≤ 1,5 × 10⁻².
  - 16 : redox entre 10⁻⁸ et 10⁸.
  - 17 : n[3] ≤ 1,5.
  - 18 et 31 : la rétroaction construite sur les nombres du tirage.
  - 19, 24, 25, 30 : les étiquettes dédiées, déclarées.
  - 20 : les pK_A.
  - 21 : la branche 1:1.
  - 22 : la distance relative entre leurres.
  - 23 : n₁ à n₄ et la substitution.
  - 26 : l'espèce formée tirée.
  - 27 : les options nues.
  - 28 : Q_r avant dilution et f.
  - 29 : les leurres de même forme.
  - 32 : les tirages ambigus rejetés.
  - 33 : « D'après le bac PC … : concentrations modifiées ».

  Le relecteur du tour 2 a revérifié par le générateur 15, 32 et 33, et vu à l'écran 20, 23 et 29.

**À discuter, traités** : 1 (qr-ou-k, révélation posée d'un coup), 2 (volumes : 0,040 / 1,0 / 25), 10 (lq ≠ 0).
Les autres sont laissés en l'état : 3, 4, 5, 6, 7, 8, 9 (couvert par le 16), 11.

## Défauts trouvés en reprise, corrigés

- **Catalogue `--strict` rouge.** Le libellé « le sens fixé par l'écriture » n'était plus produit. L'exercice 6
  devient « Comment prévoir le sens d'évolution d'un mélange ? », avec trois options de même forme, dont « en
  suivant l'écriture : de gauche à droite ».
- **Chevauchement.** La note « une graduation : × 10 » recouvrait « sens inverse (2) » à 390 px ; elle est
  remontée à y = 194.
- **Note illisible.** « hors de Q_r » s'affichait « hors de Q, » ; la note dit maintenant « hors du quotient de
  réaction ».
- **Tour 2 (relecteur), entrée de qr-ou-k.** L'axe NH₃ restait affiché environ 375 ms ; l'étape est posée sans
  interpolation (`d: 1`).
- **Tour 2 (relecteur), titre de critere.** Il disait « Deux mélanges » pendant la question NH₃ ; il dit
  maintenant « Une autre réaction / CH₃COOH + NH₃ ».
- **Tour 2 (relecteur), retour-transfert.** La rétroaction parlait de « benzoate ajouté » alors que rien n'est
  ajouté ; elle dit maintenant que le mélange n'est pas à l'équilibre.
- **Tour 2 (relecteur), qr-route.** Le sous-titre et le panneau sont unifiés sur les ions éthanoate.

## Contrôles sur 2299af17

- Build : OK.
- Parcours à 390x844 et en sombre : aucun défaut.
- Fuites : 0.
- Règles : OK, avec une cible non atteinte : bac-ed, dérivation de 4 lignes sans ligne choisie.
- Exercices : 2100 tirages, aucun défaut.
- Captures d'exercices : 0 défaut.
- Catalogue `--strict` : 0 écart.
- Typographie, token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc : OK.
- **Fuites à l'écran : rouge.** 3 E1 pour un plafond de 0 (qri-calc « 1,0 », qr-ou-k « 0,25 », rappel « 0,25 »).
  Deux lecteurs les jugent faux positifs : « 1,0 » est la quantité donnée sous les barres, le quotient ne se lit
  qu'en le calculant ; « 0,25 » est la marque K, une donnée, et ce qui est testé (le sens, ce qui varie) n'est pas
  à l'écran. Le plafond n'a pas été touché : la dérogation revient à celui qui fusionne.

## Non corrigé (à discuter)

- **retour-transfert.** « Q_r,i = 0,125 » a trois chiffres significatifs, contre deux ailleurs.
- **Exercice 4.** La correction ne substitue pas les nombres dans Q_r,i et ne nomme pas l'espèce formée.
- **Exercice 5 (graine 43).** Notation mêlée : « 1000 », puis « 1,00 × 10⁴ ».
- **Libellés non déclarés dans `erreurs`.** Le relecteur les relève sur 1500 graines :
  - exercice 4 : « quotient renversé » et « critère lu à l'envers » ;
  - exercice 3 : « quotient renversé » ;
  - exercice 5 : « $Q_r$ pris égal à $K$ à tout instant » et « le seuil pris égal à 1 ».

  Les contrôles du catalogue et des exercices restent verts.
- **Étape ajout.** La séquence n1 de 1 à 2 dure 800 ms, lectures « mmol » visibles pendant le mouvement : c'est
  probablement le même défaut d'état intermédiaire que qr-ou-k. Non regardé.
- **Exercice 3, E3 de l'étape 16.** Le leurre « 1,0 » est le seul nombre absent de l'écran : un indice faible.
- **À discuter du tour 1, laissés en l'état** : 3, 4, 5, 6, 7, 8, 11.

## Non vérifié

- Le second tour (2299af17) n'a pas été revu par un relecteur neuf. La séance a regardé l'entrée de qr-ou-k
  (six images à 300 ms) et critere avant réponse, à 390 px. La rétroaction de retour-transfert n'a pas été vue à
  l'écran.
- Le retour en arrière de qr-ou-k vers critere.
- « Voir le détail » du bilan.
- Le curseur manipulé.
- Les étapes 22, 23, 25 à 27 et 30, après correction.
- Le thème sombre et les largeurs 900 et 1024 px, à l'œil (le parcours `--sombre` passe).
- Les exercices, au-delà de deux tirages chacun à 390 px.
- `rate_limit_info` (get_session) n'a pas été consulté avant les agents : l'outil n'est pas disponible dans
  cette séance.

## Finitions du 8 décembre

Séance de finitions sur `lecon/finitions`, sans agent ; commits c968d1d2 et 8b786962.

### Corrigé
- **retour-transfert, Q_r,i à trois chiffres.** Le mélange T passe de 8,0 à 10 mmol de benzoate : Q_r,i = 1/10 = 0,10,
  deux chiffres comme les autres quotients ; toujours sous K = 0,25, sens direct, la clé ne change pas. À l'équilibre :
  1,30 mmol d'acide benzoïque (1,30 × 10⁻² mol·L⁻¹, sous la solubilité 1,5 × 10⁻²). Le spec est mis à jour (calcul d'origine
  gardé pour mémoire). Bande de révélation à 390 regardée : « Q_r,i = 0,10 », le curseur monte jusqu'à K.
- **Exercice 4, correction.** Q_r,i s'écrit avec les espèces, n(B₁)·n(A₂) / (n(A₁)·n(B₂)), puis avec les nombres de
  l'énoncé, en deux lignes ; la dernière ligne nomme les deux espèces formées. Capture 390 regardée (tirage 4663 :
  2,0 × 4,0 / (2,0 × 0,50) = 8,00 > K, sens inverse, NH₄⁺ et CH₃COO⁻ formés). La même écriture est appliquée à la
  branche « ajout » de l'exercice 5 (capture 390 regardée, tirage 1878).
- **Exercice 5, notation mêlée.** Dans la branche 2017 (dilution), Q_r et Q_r' s'écrivent dans une même notation :
  scientifique dès que l'un des deux sort de [10⁻², 10³[. Graine 43 : 1,00 × 10³ puis 1,00 × 10⁴ (vérifié par code,
  avec les graines 20 et 41).
- **Étiquettes d'erreur non déclarées.** Ajoutées aux `erreurs` : exercice 3 « quotient renversé » ; exercice 4
  « quotient renversé », « critère lu à l'envers » ; exercice 5 « $Q_r$ pris égal à $K$ à tout instant », « le seuil
  pris égal à 1 ». Le spec du catalogue les associait déjà ; catalogue régénéré, sans changement.
- **ajout, 800 ms de lectures intermédiaires.** Deux défauts : l'entrée interpolait depuis qr-ou-k (« 1,62 mmol »,
  « 1,01 mmol » à l'écran) et la montée de la barre affichait les quantités en route. L'étape est posée sans
  interpolation (`d: 1`), les lectures se cachent pendant que la barre monte et reviennent à 2,0 mmol. Bande d'entrée
  à 390 regardée après correction.

### Non corrigé
- Les trois E1 de `pilotes-fuites-ecran` (qri-calc, qr-ou-k, rappel), au plafond 3 : la dérogation motivée est déjà
  écrite (commit ec1e778c) ; inchangé.
- Exercice 3, E3 de l'étape 16 et les « à discuter » du tour 1 (3 à 8, 11) : hors du périmètre de ces finitions.

### Contrôles (serveur `next start` sur 3600, build de 8b786962)
`next build` vert ; `pilotes-parcours` 1280, 390×844, 390×844 sombre : 31/31, aucun défaut ; `pilotes-fuites` 0 ;
`pilotes-fuites-ecran` 3 E1 (plafond 3, les mêmes) ; `pilotes-regles` vert ; `pilotes-exercices` vert (2100 tirages) ;
`pilotes-exercices-captures` 7/7, 0 défaut ; catalogue `--strict` 0 écart ; token-gate, contrast-gate,
syntaxe-vieux-moteurs, `tsc`, typo française verts.

### Non vérifié
- La branche 2017 de l'exercice 5 à l'écran (vérifiée par code seulement) ; les autres exercices au-delà d'un tirage.
- Le retour en arrière vers ajout ; retour-transfert avant réponse à 1280 ; le thème sombre à l'œil.
- Aucun relecteur neuf n'a revu ces finitions.
