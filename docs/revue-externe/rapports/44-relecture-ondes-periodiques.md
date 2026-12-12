# Relecture de la leçon « Les ondes mécaniques progressives périodiques » (tour 1)

Leçon : `/pilote/ondes-periodiques`, commit relu `05ac01a`. Décompte du relecteur : 5 bloquants, 28 à corriger, 11 à discuter.
Rapport enregistré tel quel avant correction ; les captures citées sont dans `/tmp/lecon-ondes-periodiques/` du relecteur.

## Bloquants

### 1. montage-us
- **Défaut** : la réponse est dessinée avant la question. Avant de répondre, la scène montre déjà un arc gradué de −60° à 60° derrière la fente, et un graphe « amplitude reçue » en fonction de l'angle (−60°, 0°, 60°). La question demande « On place le récepteur… » et la bonne option est « sur un arc derrière la fente » : l'élève n'a qu'à lire la figure.
- **Correction** : avant la réponse, ne montrer que E, la plaque et l'oscilloscope. L'arc gradué et le graphe amplitude/angle apparaissent avec la révélation (place, bal).
- **Preuve** : captures-1280/19-montage-us-avant.png et captures-390/19-montage-us-avant.png ; `ondes-periodiques-scenes-b.js` l.223-229 (arc et graduations, toujours visibles) et l.242-245 (axes du profil, toujours visibles) ; moteur l.374-385.

### 2. doc-diffraction
- **Défaut** : l'étape précédente a déjà donné la réponse. À la révélation de montage-us, la scène trace point par point le profil d'amplitude de la « plaque à fente de 5 mm » : une cloche qui va de 0,53 sur les bords à 1 sur l'axe, sans minimum. Le profil (C) du document est cette même courbe (même enveloppe, même λ = 8,5 mm). Pour « Le profil le plus large vient de la fente de… », l'élève reconnaît la courbe et répond 5 mm sans faire le lien entre largeur de fente et étalement.
- **Correction** : changer de fente entre les deux étapes (par exemple 4 mm au montage), ou ne pas tracer le profil complet à la révélation de montage-us. Le document doit être lu, pas reconnu.
- **Preuve** : captures-1280/19-montage-us-apres.png comparée à 20-doc-diffraction-avant.png (profil C) ; scenes-b l.258-265 ; scenes-c l.72 ; outils l.182 (`DOC.as[0] = US.a`).

### 3. exercice 5 (forme 1, question 2, leurre égal à la bonne valeur)
- **Défaut** : un leurre est égal en valeur à la bonne réponse chaque fois que a = λ2 : « devient égale à la largeur de l'ouverture, 2 cm » est proposé à côté de « reste égale à 2 cm », marqué juste. L'élève peut défendre ce leurre et il est compté faux.
- **Preuve** : exercices/ondes-periodiques.js l.330 : a ∈ {1, 2, 3}, l2 ∈ {2, 3, 4}, donc a = l2 possible pour (2, 2) et (3, 3) ; l.336 : le leurre affiche nb(a). hasard(1042), (1053), (1086) : 2 cm ; hasard(1079) : 3 cm.
- **Correction** : tirer l2 parmi des valeurs différentes de a (refuser a === l2 dans un `tire()`), ou remplacer ce leurre par un autre quand a = l2.

### 4. exercice 5 (forme 1, même point vu autrement)
- **Défaut** : quand la largeur a est égale à la seconde longueur d'onde, le piège « devient égale à la largeur de l'ouverture, a » donne la bonne valeur, celle de l'option juste. L'élève qui le choisit écrit une valeur juste et se fait dire qu'il a tort.
- **Preuve** : graine 18 : a = 2 cm, λ2 = 2 cm. Même cas aux graines 49, 59, 211, 222 (2 cm) et 127, 136, 164, 205, 213, 271, 359 (3 cm) : 12 tirages sur 500. Lignes 330 et 336.
- **Correction** : tirer l2 parmi des valeurs différentes de a, ou retirer ce piège quand a === l2.

### 5. exercice 7 (variante parTau, τ arrondi)
- **Défaut** : l'écart τ s'affiche arrondi à trois décimales (0,313 au lieu de 0,3125). Avec ce τ, d = v·τ ne vaut plus un nombre entier ou demi-entier de λ, alors que la réponse attendue repose sur ce cas exact. La correction utilise d = 1,25 m, qui ne vient pas de l'énoncé.
- **Preuve** : graine 8 : v = 4, τ = 0,313 s, λ = 0,5 m, d = 1,252 m, d/λ = 2,504 ; réponse attendue « en opposition de phase ». Graine 11 : τ = 1,313 s, d/λ = 3,501. Graines 35, 65 : 3,504. La correction affiche 1,25/0,5 = 2,5. Ligne 428 : `nb(d / v, 3)` ; ligne 426 : la contrainte porte sur d, pas sur d/v.
- **Correction** : imposer dans `tire` que d/v tombe juste à trois décimales au plus (ou afficher τ avec nb(d/v, 4)). Dans la correction, écrire d = v·τ avec les nombres du tirage.

## À corriger

### crete-pari (a)
- **Défaut** : avant le pari « la crête peinte avance de… », la cote « λ = 2,0 m » (gardée de l'étape précédente) part exactement de la crête peinte en rouge et finit sur la crête suivante. Le texte dit en plus « Chaque point refait alors exactement son mouvement ». Le dessin montre le trajet attendu (2,0 m) avant le pari.
- **Correction** : dans le `set` de crete-pari, retirer lam et lamNom (ou poser la cote ailleurs que sur la crête peinte), et ne les rendre qu'à la révélation.
- **Preuve** : captures-1280/08-crete-pari-avant.png ; moteur l.226.

### crete-pari (b)
- **Défaut** : pendant la révélation, la cote noire « λ = 2,0 m » suit la première crête (de 1,9 à 3,9 m à 1 050 ms), puis revient d'un coup sur 0–2,0 m (à 1 200 ms) quand une nouvelle crête naît en S. L'étiquette saute en arrière pendant que l'élève suit la crête qui avance.
- **Correction** : pendant la course, figer la cote λ (position fixe ou masquée), puis la reposer à la fin.
- **Preuve** : relecture/planche-crete.png ; captures-1280/08-crete-pari-revelation-bande.png ; scenes-a l.164-169.

### retard-T
- **Défaut** : à la révélation, le graphe temporel y_S/y_M apparaît sous la corde, mais la cote spatiale « λ = 2,0 m » reste à sa place. Elle se retrouve dans le graphe, au-dessus de l'axe des t, entre environ 0,53 s et 1,27 s : on croirait une durée mesurée sur le film. Elle touche aussi l'étiquette « y (cm) ».
- **Correction** : masquer la cote λ quand le film apparaît (fv), ou la placer au-dessus de la corde.
- **Preuve** : captures-1280/11-retard-T-apres.png ; moteur l.256 et l.260 ; scenes-a l.166-168.

### fente-large-pari (règle λ)
- **Défaut** : la règle « λ » de la cuve à paroi va du bord du vibreur à un point situé avant la deuxième crête, pas d'une crête à la suivante (environ 1,1 λ). Même défaut à glisse-a et à meme-fente-pari : à droite, la flèche λ part du vibreur et dépasse la seule crête ; à gauche (λ = 0,50 cm à P = 50), la double flèche est écrasée en un pâté illisible.
- **Correction** : ancrer la règle λ sur deux crêtes incidentes voisines (positions xx calculées l.107-111), et la cacher quand λ dessinée fait moins de 40 unités.
- **Preuve** : relecture/crop-fente-lambda.png ; captures-1280/17-meme-fente-pari-avant.png ; scenes-b l.129-131.

### glisse-a (position de départ)
- **Défaut** : la position de départ compte pour l'une des trois positions exigées. Après deux clics (4 → 2 → 1 cm), la conclusion « Quand l'ouverture se rétrécit jusqu'à λ… Condition : inférieure ou égale à la longueur d'onde » s'affiche et « Suivant » se libère alors que a = 1,00 cm = 2 λ. L'élève n'a jamais vu le cas a = λ (0,50 cm).
- **Correction** : exiger le passage par a = λ (par exemple `S.ga.has(3)`), ou ne montrer la conclusion qu'à cette position.
- **Preuve** : captures-1280/16-glisse-a-fin.png ; relecture/planche-glisse.png ; moteur l.346 et l.636.

### dispersif (rétroaction)
- **Défaut** : après la mauvaise réponse « l'eau atténue l'onde », la rétroaction dit « Tu confonds dispersif et amortissant ». Or le mot « dispersif » n'apparaît nulle part avant la réponse : on reproche à l'élève de confondre un mot qu'il n'a pas encore rencontré.
- **Correction** : écrire la rétroaction sans le mot : « Tu as pensé à l'amplitude. Ici c'est la célérité qui change avec la fréquence. »
- **Preuve** : relecture/bur.txt ; captures-1280/22-dispersif-avant.png ; moteur l.414.

### bac (énoncé trop haut)
- **Défaut** : à 1280×800, l'énoncé cité remplit le panneau : seule l'option 1 est visible, les deux autres sont sous le pli et rien n'indique qu'il faut faire défiler. Selon le tirage, l'élève ne voit que la bonne réponse ou qu'un leurre.
- **Correction** : réduire l'énoncé (questions 2 et 3 repliables), ou garder la question et ses options visibles, l'énoncé défilant au-dessus.
- **Preuve** : captures-1280/23-bac-avant.png ; moteur l.420-436 ; info « le texte déborde du panneau » dans 1a-parcours-bureau.txt.

### bac-ed (ligne I-4)
- **Défaut** : la rédaction attendue commence par « I-4 : D — la diffraction ne modifie ni… », et le barème affiché commence par 0,25 point. Ni la question I-4 ni ses options n'ont jamais été montrées : l'étape bac ne cite que la partie II. Même constat à moteur l.422-426 (seule la partie II est citée), l.438 (barème 0,25 + 0,5 + 0,5 + 0,75) et l.440.
- **Correction** : retirer la ligne I-4 et le 0,25 du barème, ou citer la question I-4 et ses options dans l'étape bac (le sujet 2020 N, cité dans le rapport en double).
- **Preuve** : captures-1280/24-bac-ed-fin.png ; moteur l.438 et l.440.

### sav-test (téléphone)
- **Défaut** : téléphone, toutes les étapes : le titre « Les ondes mécaniques progressives périodiques » ne se coupe pas et fait déborder la page de 28 px (scrollWidth 418 pour 390).
- **Correction** : ajouter dans ondes-periodiques.css la règle déjà posée pour les complexes : `.pilote[data-pilote="ondes-periodiques"] .pilote-titre { white-space: normal; flex-wrap: wrap; min-width: 0; }` sous 640 px.
- **Preuve** : relecture/cap/390-debord-droite.png ; relecture/tel.txt ; modèle : complexes.css l.60.

### diffractee-pari
- **Défaut** : à la révélation, la flèche rouge « 2,0 cm » de gauche recouvre de sa pointe la lettre « a » de la cote d'ouverture, et ce « a » est posé sur la ligne de crête.
- **Correction** : arrêter la mesure de gauche avant le crochet de a, ou décaler l'étiquette « a » (au-dessus du crochet).
- **Preuve** : captures-1280/18-diffractee-pari-apres.png ; scenes-b l.128 et l.139.

### retour
- **Défaut** : l'étiquette rouge « 2,0 m en 0,50 s » de la première corde touche l'anneau de la crête peinte de la seconde corde.
- **Correction** : écarter les deux cordes, ou poser l'étiquette de la première course au-dessus de sa flèche.
- **Preuve** : relecture/crop-retour.png ; scenes-a l.179-180.

### bac2-l (flèche T)
- **Défaut** : la double flèche « T = 20 ms » est posée à cheval sur le bord inférieur du cadre du graphe, et sa pointe droite touche la graduation « 35 ». Même dessin à bac2-n (révélation) et à bac2-v.
- **Correction** : placer la flèche T dans le cadre (par exemple à y = −7 mm), loin des graduations.
- **Preuve** : relecture/crop-bac2-T.png ; scenes-c l.84-87 (`yy = by(-6) + 40`).

### cuve (numéros d'intervalle)
- **Défaut** : à la révélation, les numéros d'intervalle rouges 2, 3, 4 et 5 sont traversés par les cercles noirs des crêtes.
- **Correction** : poser les numéros sous l'horizontale de S, hors des cercles, ou leur donner un fond.
- **Preuve** : relecture/crop-cuve-num.png ; scenes-b l.182-186.

### dispersif (étiquette et coupure)
- **Défaut** : dans la bande à 20 Hz, la première ligne de crête traverse l'étiquette « 20 Hz », entre « 20 » et « Hz ». Dans le texte, « λ » reste en fin de ligne et « = 1,0 cm » passe à la ligne suivante, à 1280 comme à 390 ; même coupure après la réponse de cuve (« λ / = 1,2 cm »).
- **Correction** : décaler l'étiquette ou la première crête de la bande. Lier « *λ* = » à sa valeur par une espace insécable (pct ne traite que nombre + unité).
- **Preuve** : captures-1280/22-dispersif-avant.png ; scenes-b l.76 ; moteur l.408 et l.543.

### glisse-N (écritures)
- **Défaut** : à 8,0 Hz, la cote affiche « λ = 0,5 m », alors que les autres longueurs de la corde sont écrites « 2,0 m » ou « 1,0 m » et que la règle graduée lit « 0,50 ». À glisse-a, la même ouverture est écrite « a = 4,0 cm » à l'entrée et « a = 4,00 cm » après le curseur.
- **Correction** : une seule écriture par grandeur : fr(λ, 2) pour les λ inférieures à 1 m de la corde, et fr(a, 1) partout pour a.
- **Preuve** : relecture/planche-glisse.png ; scenes-a l.168 ; moteur l.345 et l.638.

### crete-pari (énoncé faux sur le dernier mètre)
- **Défaut** : le texte dit « Chaque point refait alors exactement son mouvement ». Le retour juste dit « après une période, la photo est la même ». La scène montre le contraire sur le dernier mètre : à t0 = 0,75 s, le front est à 3,0 m et la corde est plate de 3 à 4 m ; à t1 = 1,25 s, toute la corde vibre. Le retour sur le leurre 1,0 m a le même défaut.
- **Correction** : restreindre l'énoncé : « chaque point déjà atteint refait son mouvement » et « là où l'onde était déjà, la photo est la même ». Autre solution : partir d'un instant où le front a dépassé 4 m (t0 ≥ 1,0 s), ce qui demande de recalculer CRETE.
- **Preuve** : front(0,75) = 3,0 m ; front(1,25) = 5,0 m > LONG ; moteur l.227, l.233, l.234.

### exercice 2 (question 2 redemande une donnée)
- **Défaut** : la question 2 redemande souvent une donnée de l'énoncé. Forme 2 avec N donné : « quelle est la fréquence N ? », réponse = le N de l'énoncé. Forme 1 avec T donné : « quelle est la période T, en ms ? », réponse = le T donné. L'en-tête du fichier affirme pourtant qu'aucune question ne redonne une valeur déjà trouvée. Sur 300 graines, 102 tirages ont une question 2 dont la réponse est dans l'énoncé ; 200 écrivent la valeur de λ dans la question 2 (formes 1 et 2 : « Une longueur d'onde de 17 mm… », réponse de la question 1).
- **Preuve** : l.178-203 ; hasard(1044), (1009), (1003), (1014) ; graines 6 et 2 ; lignes 198 et 201.
- **Correction** : choisir la forme selon parT : demander N quand l'énoncé donne T, et T quand il donne N. Ne pas écrire λ dans la question 2 (« Pour cette onde… »).

### exercice 2 (correction muette, étiquette fausse)
- **Défaut** : la correction ne traite que la question 1 : rien pour la question 2, quelle que soit la forme. En forme 1, le piège 1/T(ms) est étiqueté « T et λ confondues ».
- **Preuve** : graine 16 ; lignes 199 et 207-210.
- **Correction** : ajouter une étape de correction par forme de q2 avec les nombres du tirage. Étiqueter le piège 1/T(ms) « kHz, ms ou cm non convertis ».

### exercice 4 (piège L/τ/100)
- **Défaut** : question 4 (célérité). Le piège L/τ/100 annonce « L en centimètres divisés par des millisecondes sans convertir ». Or L(cm)/τ(ms) vaut v/10, pas v/100. L'élève qui commet cette erreur ne reçoit pas le retour ciblé. Le second piège (τ/L) est étiqueté « kHz, ms ou cm non convertis », ce qui n'est pas l'erreur décrite.
- **Preuve** : l.284 ; hasard(1002) : L = 2,5 cm, τ = 10 ms, v = 2,5 ; 2,5/10 = 0,25, le piège vaut 0,025. Graine 1 : piège 0,05 au lieu de 0,5.
- **Correction** : prendre v: L / tau (soit v/10) pour ce retour. Pour τ/L, une étiquette « rapport inversé ».

### exercice 4 (film coupé)
- **Défaut** : pour T = 40 ms et τ = 15 ms, la figure est coupée à 60 ms. Le premier maximum est à 25 ms et le suivant à 65 ms, hors du cadre. L'indice (« deux maximums consécutifs ») et la correction ne s'appliquent pas à ce tirage. Pour τ = 10 ms, le second maximum tombe juste sur le bord.
- **Preuve** : l.275 ; hasard(1000) ; graines 80 et 111.
- **Correction** : prendre tmax ≥ τ + 5T/4 + marge (70 à 80 ms pour T = 40 ms), ou exclure le couple.

### exercice 3 (tolérance de 12 %)
- **Défaut** : forme 0 (coupe, M au front), questions 3 et 4. La tolérance de 12 % accepte une erreur d'un quart de longueur d'onde dans la lecture du nombre de λ entre S et M : une réponse fausse est marquée juste. Même chose pour q4 (τ en ms).
- **Preuve** : l.246 ; réponse ∈ {2,25 ; 2,5 ; 2,75 ; 3 ; 3,5}, tolérance LU = 12 % ; mm = 2,25 : 2,5 accepté ; mm = 3 : 2,75 et 3,25 acceptés ; graine 8.
- **Correction** : pour x, tolérance absolue inférieure à 0,125 (`{ abs: 0.1 }`) ; pour τ en ms, tolérance relative de 4 % au plus. Ces valeurs se comptent sur la figure, elles ne s'y mesurent pas.

### exercice 7 (τ arrondi)
- **Défaut** : quand l'énoncé passe par le retard (parTau), τ = d/v est arrondi à trois décimales. La distance qu'en tire l'élève ne vaut plus exactement kλ ou (2k + 1)λ/2.
- **Preuve** : l.428 ; d = 0,75 m : τ = 0,1875 s affiché 0,188 s ; d = 1,25 m : 0,3125 affiché 0,313.
- **Correction** : afficher τ avec quatre décimales, ou ne garder que des d multiples de 0,04 m quand parTau est vrai.

### frequence (chiffres de la période)
- **Défaut** : le retour juste et la formule affichée après écrivent T = 0,500 s, alors que le reste de la leçon écrit 0,50 s (T1S) et que N est donné à deux chiffres (2,0 Hz).
- **Preuve** : moteur l.55 : frT = fr(…, 3) ; l.194 et l.198.
- **Correction** : fr(…, 2) et TN(…, 2) : 1/0,50 = 2,0 Hz.

### strobo-pari (fiche stroboscope)
- **Défaut** : la fiche « stroboscope » définit l'objet comme « une source de lumière qui émet des éclairs très brefs », puis attribue son invention à Plateau et Stampfer en 1833. Ce qu'ils ont construit, ce sont des disques tournants à fentes (phénakistiscope), pas une source d'éclairs.
- **Preuve** : moteur l.572. L'en-tête des outils classe déjà l'année de Plateau « à vérifier ».
- **Correction** : « Plateau et Stampfer construisent en 1833 des disques à fentes qui découpent le mouvement en instants : le mot stroboscope vient de là. » Ou retirer la phrase historique.

### exercice 1 (définition de la période)
- **Défaut** : la définition proposée comme juste pour la période omet « la plus petite » : 2T ou 3T la vérifient aussi.
- **Preuve** : exercices/ondes-periodiques.js l.137 ; moteur l.175 et l.567.
- **Correction** : « la plus petite durée au bout de laquelle le mouvement de la source se répète ».

### exercice 3 (cote imprimée ambiguë)
- **Défaut** : quand l'échelle n'est pas 1/1, la cote imprimée (« 0,6 cm ») peut se lire comme la distance réelle ou comme la longueur sur la figure. Selon la lecture, la réponse change d'un facteur 2.
- **Preuve** : graine 2 : cote « 0,6 cm », « échelle 1/2 », λ attendue 0,6 cm ; lignes 230-232.
- **Correction** : écrire dans l'énoncé « la cote indique la longueur mesurée sur la figure », ou « 0,6 cm (sur la figure) » sur la cote.

### exercice 3 (étiquettes d'erreur)
- **Défaut** : question 2 : (λ/100)/N est étiqueté « d/T au lieu de d/λ » alors que le retour dit « divisé λ par N ». Forme 1, question 3 : v/d est étiqueté « d/T au lieu de d/λ » alors que le retour dit « divisé la célérité par la distance ».
- **Preuve** : lignes 242 et 255.
- **Correction** : étiquettes « v = λ/N au lieu de λ·N » et « v/d au lieu de d/v » ; ajouter ces erreurs à `erreurs`.

### exercice 5 (forme 3, paroi)
- **Défaut** : l'énoncé donne le nombre d'intervalles de chaque cote : la lecture de figure devient une division, et le piège « crêtes comptées » ne peut plus être atteint. Ce piège porte l'étiquette « condition de diffraction inversée », sans rapport.
- **Preuve** : graine 1 ; lignes 359 et 362.
- **Correction** : retirer de l'énoncé le nombre d'intervalles. Étiqueter le piège « crêtes comptées au lieu des intervalles » et l'ajouter à `erreurs`.

### exercice 6 (étiquette)
- **Défaut** : le piège « λ laissée en centimètres » (v en cm·s⁻¹) porte l'étiquette « v constante du milieu, quelle que soit N ». Le retour parle de conversion.
- **Preuve** : graine 1 ; lignes 398-399.
- **Correction** : étiqueter ces deux pièges « kHz, ms ou cm non convertis » et ajouter cette erreur à `erreurs`.

### exercice 7 (énoncé parTau, étiquettes)
- **Défaut** : la variante « parTau » ne dit pas de quoi parlent « les deux points » : la corde n'est pas nommée. Les étiquettes d'erreur ne suivent pas les retours : si la réponse est l'opposition, « ni l'un ni l'autre » est étiquetée « entier plus demi pris pour la concordance » ; si la réponse est en phase, l'option « opposition » est étiquetée « aucun cas particulier », alors que son retour dit « Tu as pris un nombre entier de λ pour une opposition ».
- **Preuve** : graine 1 ; lignes 428 et 436.
- **Correction** : commencer l'énoncé par « Une onde progressive sinusoïdale se propage le long d'une corde ; deux points M et N de la corde… ». Calculer l'étiquette d'après le couple (type, x) en reprenant la logique du retour.

### exercice 8
- **Défaut** : la question 2 donne la réponse de la question 1. Elle parle de « fréquence maximale », ce qui fixe le sens de l'inégalité, et son indice écrit N_max = v/a, l'option juste du QCM. Le piège « retard en secondes » (d/v) de la question 3 est mal étiqueté (« kHz, ms ou cm non convertis »).
- **Preuve** : tous les tirages ; lignes 456, 458, 461.
- **Correction** : dans la question 2, « Calculer la valeur limite de N… » et indice « Utilise la condition trouvée, avec a en mètres ». Étiqueter le piège d/v « τ/T pris pour τ » et l'ajouter à `erreurs`.

### exercice 1 (indices de forme)
- **Défaut** : pour « condition de diffraction », les deux pièges disent la même chose (a > λ, a ≫ λ) et s'éliminent ensemble. Pour « onde sinusoïdale », l'option juste est nettement la plus longue. Étiquettes d'erreur qui ne correspondent pas au piège : « arcs centrés sur la source » → « condition de diffraction inversée » ; « période change avec la distance », « crêtes par mètre » et « distance parcourue depuis la source » → « T et λ confondues ».
- **Preuve** : graines 3 et 10 ; lignes 136, 140, 142, 146, 152.
- **Correction** : pour la condition de diffraction, un piège « a est de l'ordre de grandeur de λ, quelle que soit sa valeur » ou « a est très inférieure à λ seulement ». Raccourcir l'option juste de « onde sinusoïdale ». Reprendre chaque étiquette d'après le retour.

### exercice 1 (tirage de trois questions)
- **Défaut** : le tirage de trois questions parmi dix peut réunir deux questions dont l'une donne la réponse de l'autre (onde diffractée + « la diffraction ne change pas λ » : 22 tirages sur 300 ; onde périodique + sinusoïdale : 22 ; période + fréquence : 14).
- **Preuve** : ligne 154.
- **Correction** : regrouper le pool par notion et ne tirer qu'une question par groupe : diffraction (N, λ, v), définition de l'onde, T et N.

## À discuter

- **fente-large-pari** : l'ouverture de 4,0 cm occupe presque toute la hauteur de la cuve : la paroi se réduit à deux talons d'environ 30 px ; « presque tout droit » et « s'étale en éventail » se distinguent à peine. Correction proposée : agrandir la cuve ou réduire P. (captures-1280/15-fente-large-pari-apres.png ; moteur l.333.)
- **glisse-a** : à a = 2 λ (1,00 cm), la figure montre déjà un net éventail, alors que la conclusion pose « inférieure ou égale à λ ». Correction proposée : écrire que l'étalement grandit à mesure que a s'approche de λ, et que le cadre retient a ≤ λ comme condition. (planche-glisse.png ; moteur l.630.)
- **frequence** : le leurre « 0,0020 Hz » n'attrape presque personne : le film y_S est gradué en secondes. Correction proposée : graduer le film en ms, ou le masquer jusqu'à la réponse. (05-frequence-avant.png ; moteur l.189-196.)
- **dispersif** : le texte fait le raisonnement à la place de l'élève (« Si la célérité était la même, à 20 Hz on aurait λ = 1,0 cm ») ; le leurre « l'eau atténue l'onde » ne correspond à rien de montré. Correction proposée : laisser l'élève calculer v = λ·N, leurre tiré d'une erreur de calcul réelle. (moteur l.408-415.)
- **rappel** : le rappel λ = v/N est rangé dans la partie « 06 — Figer l'onde (pour aller plus loin) ». Correction proposée : le rattacher à une autre partie ou en faire une partie à lui. (moteur l.125 et l.306.)
- **exercice 5, forme 0 (seuil net a ≤ λ)** : pour a/λ = 1,6 ; 2 ou 2,5, la bonne réponse imposée est « s'étale peu », alors que la leçon montre des étalements marqués à 1,18λ et 2,35λ. Correction proposée : ne tirer les cas « non nette » que pour a/λ ≥ 4, ou formuler « la condition a ≤ λ n'est pas remplie ». (l.314-316.)
- **exercice 4 (second maximum hors film)** : même point que le « film coupé » plus haut ; correction proposée alternative : indice « deux instants consécutifs où M passe par le même état en allant dans le même sens ». (graines 80 et 111 ; l.275.)
- **exercice 5, forme 0 (bis)** : pour a entre 1,6λ et 2λ, « s'étale peu » est discutable (fentes de 10 et 20 mm de la leçon). Correction proposée : limiter les cas « non nette » à a ≥ 4λ, ou dire « l'onde s'étale moins ». (l.314-317.)
- **exercice 5, forme 4 et forme 2** : l'option juste « sur un arc de cercle derrière la fente, que l'on parcourt » est la seule qui ajoute une précision ; la variable `cible` est tirée sans être utilisée. Correction proposée : « sur un arc de cercle derrière la fente », pièges parallèles ; supprimer `cible`. (l.342 et 377.)
- **exercice 1** : la correction recolle la question et la bonne réponse, sans justification. Correction proposée : une phrase de correction rédigée par entrée du pool. (l.158.)

## Ce qui n'a pas été vérifié par les relecteurs

Écran :
- Le parcours en filière SVT (phase-pari, phase-q, ligne de bilan sur l'état de vibration) : les passages sont en PC/SM, 31 étapes.
- Les exercices : page `/pilote/ondes-periodiques/exercices` seulement ouverte, à 1280 et 390, sans débordement horizontal. Aucun tirage relu à l'écran.
- La science et les citations de sujets (2019 N, 2020 N, 2022 R, 2024 R/N), laissées aux autres lecteurs.
- Les mauvaises réponses : seulement sur cinq questions (motif, frequence, cuve, dispersif, bac2-l), à 1280.
- Les animations au-delà de 1,5 s, sauf crete-pari et les curseurs. L'éclair du stroboscope n'a pas été suivi.
- Le thème sombre ; les fiches de mots, la voix et le bouton « Rejouer l'étape ».
- Contrôles du paquet : pilotes-fuites et pilotes-fuites-ecran : 0 signalement.

Science et exercices :
- Le rendu réel des figures SVG des exercices (lues dans le code seulement), le rendu KaTeX.
- La plausibilité physique des valeurs `dispersif` (10 Hz → 2,0 cm ; 20 Hz → 1,2 cm), estimée ≈ 11,6 Hz et ≈ 19,8 Hz en eau profonde capillaire-gravité.
- L'usage de l'enveloppe |sinc| pour a < λ ; les dates historiques (Grimaldi 1665 non contrôlée sur source primaire).
- Les citations de sujets, confrontées aux transcriptions du dépôt, pas aux scans.
- Les gabarits tirés sur 60 à 400 graines, pas de façon exhaustive.
- noyau.js, le panneau, la navigation, la pondération par filière et le filtre SVT du gabarit 7.

## Vérification, tour 1

Quatre points « à corriger » traités, un « à discuter » traité, un laissé.

- **glisse-a (corrigé)** : `a` s'écrit avec deux décimales quand il est inférieur à 1 (`fa` dans le moteur) : « λ = 0,50 cm · a = 0,50 cm, soit 1 λ », curseur « 0,50 cm ». Autres positions : 1,0 / 2,0 / 4,0 cm.
- **diffractee-pari (corrigé)** : la mesure rouge de gauche est rétablie entre les deux crêtes incidentes (filtre `wx − 45` d'origine), posée plus bas (`yc + 90`, bornée au-dessus de la règle graduée), loin de la flèche de `a`. Vue à 1280 et 390 : deux mesures de 2,0 cm.
- **exercice 2 (corrigé)** : la conversion `= … mi.lu` n'est écrite que si l'unité n'est pas le mètre ; plus de « 0,75 m = 0,75 m ».
- **exercice 5, forme 3 (corrigé)** : la cote de derrière part du deuxième arc (j = 1), plus du premier qui se confond avec le bord de l'ouverture ; les étiquettes des cotes ont un halo (`paint-order: stroke`). Vérifié par un rendu isolé de trois tirages à 390 px.
- **exercice 1 (corrigé, à discuter)** : le piège devient « $a$ est très inférieure à $\lambda$ » (plus de « et seulement alors »). Catalogue régénéré.
- **doc-diffraction (non changé)** : décision de fond (garder la cloche et assumer le transfert, ou ne tracer que deux amplitudes) laissée au propriétaire.

Contrôles (après la dernière modification) : build, parcours 1280 et 390 (31/31, 0 défaut), fuites (0, plafond 0), règles, exercices (2400 tirages), captures d'exercices 390 (0 défaut), token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue strict (0 écart), typo : tous verts.
Non vérifié : thème sombre (halo `var(--st-bg)`), parcours SVT, mauvaises réponses, ex5 forme 3 dans la page avec KaTeX (rendu SVG isolé seulement).

## Reprise en séance, après la vérification du tour 2

- **exercice 1 (bloquant, corrigé)** : le piège « $a$ est très inférieure à $\lambda$ » était une phrase vraie. Il devient « $a$ est inférieure ou égale à l’amplitude de l’onde », de même forme que la bonne réponse ; erreur « amplitude prise pour la longueur d’onde ». Catalogue et spec mis à jour (`--strict` : 0 écart).
- **halo des cotes (corrigé)** : `cote` prend `var(--color-surface-base)`, défini sur la page des exercices dans les deux thèmes, au lieu de `--st-bg`, absent de cette page (blanc en thème sombre).
- Laissés à discuter : profil de la fente de 4 mm à `montage-us`, règle de gauche de `diffractee-pari`, étiquette « 0,5 cm » de l’exercice 5.

## Finitions du 11 décembre

Le correcteur a travaillé dans sa copie (commits 54c8de8 et d394a56, sur 17f46d1). La séance de finitions a relu le diff, puis l'a intégré sur `finitions/11-dec`. Elle a regardé à 390 px les captures de rappel (avant la question) et de glisse-N (à la fin de l'étape).

**Bloquants et « à corriger » du tour 1** : le correcteur les a revérifiés dans le code ; tous étaient corrigés avant ce jour. Pour l'exercice 4, le second maximum tient dans le film sur 2 000 tirages. Une seule nuance : les numéros d'intervalle de la cuve ont un halo mais n'ont pas été déplacés ; ils restent lisibles.

**À discuter**
- **diffractee-pari, règle de gauche** : corrigé. La règle part de la crête de l'état final, et ses graduations tombent sur les deux crêtes de la mesure.
- **fente-large-pari, glisse-a** : corrigé en partie. L'ouverture dessinée est réduite, avec des talons de 75 unités au lieu de 35. « Presque tout droit » et « en éventail » restent proches à l'œil.
- **glisse-a, conclusion** : corrigé. Elle dit maintenant que l'étalement grandit à mesure que a se rapproche de λ, et que le cadre retient a ≤ λ comme condition.
- **frequence** : corrigé. Le film est gradué en ms, ce qui rend opérant le leurre 0,0020 Hz.
- **dispersif** : corrigé.
  - Le raisonnement fait à la place de l'élève est retiré.
  - Le leurre « l'eau atténue l'onde » devient « v est à peu près la même », avec l'écart de 20 % calculé dans la rétroaction.
  - Le catalogue est régénéré.
- **rappel** : déplacé hors de la partie « Figer l'onde », juste après glisse-N (partie « La photo et le film »), sous le titre « Une autre corde ». Réserve de la séance : glisse-N vient de conclure « λ = v/N ». La réponse n'est pas lisible (il faut calculer 8,0/2,0), mais l'étape n'est plus un rappel espacé : c'est une application immédiate. Une meilleure place serait l'ouverture de la partie suivante.
- **exercice 5, forme 0** : corrigé. Le cas « non nette » n'est tiré que pour a/λ ≥ 4 ; sur 3 000 tirages, aucun non net sous 4.
- **exercice 5, formes 4 et 2** : corrigé. Les trois options sont parallèles (« sur un arc de cercle derrière la fente », etc.), et `cible` est supprimée.
- **exercice 1** : corrigé. Chaque entrée du pool a sa phrase de correction ; sur 2 000 tirages, aucune correction absente.
- **montage-us, profil de 4 mm** : regardé, aucun défaut propre trouvé.
- **exercice 5, étiquette « 0,5 cm »** (forme 3) : non corrigé et non regardé. La cote fait environ 20 px pour une étiquette d'environ 50 px.
- **doc-diffraction** : laissé au propriétaire, qui doit choisir entre la cloche et les deux amplitudes.

**Vu en plus, non vérifié** : les fiches « stroboscope » (1833) et « diffraction » (Grimaldi, 1665) affichent des dates que `-outils.js` marque « à vérifier ».

**Contrôles du correcteur sur d394a56**
- `next build` vert.
- pilotes-parcours à 1280 et à 390 : 31/31 étapes, 0 défaut.
- pilotes-fuites : 0 (plafond 0).
- pilotes-regles : 0 écart, et 1 cible non atteinte déjà présente (bac-ed).
- pilotes-exercices : 2 400 tirages, aucun défaut.
- pilotes-exercices-captures : 8/8, 0 défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue `--strict`, typographie : verts.

**Non vérifié**
- Thème sombre, parcours SVT, mauvaises réponses.
- L'étiquette « 0,5 cm ».
- Le fondu d'entrée de diffractee-pari image par image.
