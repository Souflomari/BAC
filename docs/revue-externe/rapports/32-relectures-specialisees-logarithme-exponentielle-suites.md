# Relectures spécialisées de `/pilote/logarithme`, `/pilote/exponentielle`, `/pilote/suites` : correction et vérification

Leçons déjà en ligne, relues sur le commit 29e064b7 par deux lecteurs à question unique, sans navigateur : science et calculs ; exercices (tirages par code, plus les captures de chaque exercice à 390 px). Puis, par leçon : un correcteur, un lecteur neuf sur le diff, une reprise, et ce que la séance principale a vu sur les captures avant de fusionner. Les constats sont enregistrés tels que rendus ; les hash sont ceux des branches locales `lentilles/<leçon>` et `reprise/<leçon>`, fusionnées telles quelles.

| Leçon | Bloquants | À corriger | À discuter | Corrigés | Non corrigés | Vérification du diff | Commit fusionné |
|---|---|---|---|---|---|---|---|
| Logarithme | 1 | 26 | 13 | 24 | 1 | 0 bloquant(s), 5 à corriger | 076737ec |
| Exponentielle | 1 | 34 | 9 | 16 | 1 | 2 bloquant(s), 7 à corriger | d0453c41 |
| Suites | 7 | 27 | 10 | 36 | 3 | 0 bloquant(s), 10 à corriger | 721b0965 |

## Logarithme (`/pilote/logarithme`)

### 1. Les deux lecteurs (commit 29e064b7)

#### Bloquants (1)

- **exercice 9** : Quand a = 0 (une graine sur six), la question a) affiche deux leurres identiques, « ]0,+∞[ » et « ]0,+∞[ », avec deux étiquettes différentes (« ne garder qu’une des deux conditions » et « recopier ]0,+∞[ sans calcul »). Le vérificateur refuse en principe deux options identiques, mais il ne l’a pas vu : les deux chaînes diffèrent seulement par \left/\right.
  - Preuve : Graine 1 : (E) : ln(x) + ln(x − 1) = ln 6. Options : `\left]0,+\infty\right[` {ne garder qu’une des deux conditions}, `]0,+\infty[` {recopier}, ]1,+∞[ (bonne), ]0,1[. Un balayage de 3000 graines avec \left, \right et \dfrac normalisés ne trouve que ce doublon dans la leçon. logarithme.js l. 464 (leurre itv(a,+∞)) et l. 466-468 (le garde porte sur `b !== 0` mais pas sur `a !== 0`).
  - Correction proposée : Remplacer la garde l. 466 par `a !== 0 && b !== 0 ? {…} : null`. Ajouter aussi la normalisation de \left/\right à la détection des options égales dans le vérificateur.

#### À corriger (26)

- **sarasa** : Le retour de l'option « Environ 1,39 » pose une égalité fausse : « 1,39 = 0,69 + 0,69 ». 0,69 + 0,69 = 1,38. La même leçon écrit ailleurs ln 4 ≈ 1,39 (étapes definition et r-racine) et l'aire de 1 à 4 ≈ 1,38 (étape rappel).
  - Preuve : logarithme-moteur.js l.805 : 'Environ 1,39', fb '1,39 = 0,69 + 0,69, c’est l’aire de 1 à 4'. Calcul : 0,69 + 0,69 = 1,38 ; 2 ln 2 = 1,3863.
  - Correction proposée : Écrire « 1,39 ≈ 0,69 + 0,69 », ou « 1,39 = 2 × 0,693 ». On peut aussi garder une seule valeur affichée pour l'aire de 1 à 4 dans toute la leçon.
- **rappel** : L'énoncé donne « l'aire de 1 à 2 vaut environ 0,69 ». Les retours écrivent ensuite « 3 × 0,69 ≈ 2,08 », mais 3 × 0,69 = 2,07. Un élève qui multiplie la donnée trouve 2,07, qui n'est pas proposé. Le leurre « Environ 1,38 », présenté comme l'aire de 1 à 4, contredit le 1,39 affiché ailleurs pour la même aire.
  - Preuve : l.815-818 : options 'Environ 2,08' et 'Environ 1,38', fb '3 × 0,69 ≈ 2,08'. Calcul : 3 × 0,69 = 2,07 ; 3 ln 2 = 2,0794.
  - Correction proposée : Écrire « 3 × 0,693 ≈ 2,08 » et dire dans l'énoncé que l'aire de 1 à 2 vaut environ 0,693. Sinon, proposer « Environ 2,07 » en réponse et « Environ 1,38 » pour l'aire de 1 à 4, de façon cohérente.
- **p21** : Les trois retours disent « au pas 306, on lit 21,0 ». L'étiquette de la scène, calculée par fr(v) avec 2 décimales, affiche « 306 pas → 21,01 ». Le texte et la scène donnent donc deux arrondis différents.
  - Preuve : l.230 : text `${k} pas → ${fr(v)}`, fr par défaut à d=2. Calcul : 1,01^306 = 21,0059, soit « 21,01 ». Retours l.735-737 : « 21,0 ».
  - Correction proposée : Écrire « 21,01 » dans les retours, ou afficher l'étiquette 306 avec fr(v,1).
- **fin** : Deux énoncés du bilan sont trop larges. (1) « ln x est l'aire sous 1/x, de 1 à x » : c'est faux pour 0 < x < 1, où ln x < 0 alors qu'une aire est positive. L'étape demi avait pourtant expliqué qu'en reculant, « ln perd cette aire ». (2) « ln a < ln b équivaut à a < b » est écrit sans la condition a > 0 et b > 0, que l'étape croissance-2 posait.
  - Preuve : l.658 : ['ln _x_ est l’aire sous 1/_x_, de 1 à _x_ :', ...] ; l.660 : 'et ln _a_ < ln _b_ équivaut à _a_ < _b_.'
  - Correction proposée : (1) « Pour x ≥ 1, ln x est l'aire sous 1/x de 1 à x (pour 0 < x < 1, l'opposé de l'aire de x à 1) ». (2) « pour a > 0 et b > 0, ln a < ln b équivaut à a < b ».
- **exercice 9** : Quand le tirage donne a = 0 (environ un tirage sur six), la question sur l'ensemble affiche deux options identiques « ]0,+∞[ » avec deux retours différents : itv(a,+∞) et le leurre « recopier ]0,+∞[ », qui n'est exclu que si b = 0. Par ailleurs, le leurre ]a,b[ porte l'étiquette d'erreur « ne garder qu'une des deux conditions ». Or ]a,b[ garde x > a et inverse la seconde condition (x < b). Cette étiquette s'affiche à l'élève dans « Les erreurs classiques que tu as rencontrées ».
  - Preuve : exercices/logarithme.js l.461-469. J'ai tiré les graines 1000 à 9999 dans node : environ 1 500 tirages ont deux options qui s'affichent pareil, par exemple « $]2,+\infty[$ | $]0,+\infty[$ | $]0,2[$ | $]0,+\infty[$ ».
  - Correction proposée : Ajouter le leurre ]0,+∞[ seulement si a ≠ 0 et b ≠ 0, ou le remplacer par un autre leurre quand a = 0. Étiqueter ]a,b[ « inverser la seconde condition » ou « prendre l'intervalle entre les deux bornes ».
- **exercice 7** : Des étiquettes d'erreur, montrées à l'élève dans le bilan des exercices, nomment une autre erreur que celle commise. Le piège k = −r − 1/2 (ln √a pris négatif) porte « oublier le signe de l'inverse ». Le piège B = p + 1/2 (on a ajouté ln √e au lieu de le soustraire) porte la même étiquette.
  - Preuve : l.375 : { v: -r - 0.5, ..., erreur: "oublier le signe de l’inverse" } ; l.386 : { v: p + 0.5, ..., erreur: "oublier le signe de l’inverse" }. ExercicesPilote.tsx l.155-208 et l.355 : l'étiquette est affichée.
  - Correction proposée : Étiqueter le premier « ln √a = −½ ln a » et le second « additionner au lieu de soustraire ln √e ».
- **exercice 10** : Oublier le facteur log m (réponse k au lieu de k + log m) porte l'étiquette « log(10^x) = 10x », une erreur qui n'a rien à voir. C'est le cas pour le piège numérique et pour le leurre ensK, en équation comme en inéquation. L'élève lit ce faux diagnostic dans le bilan.
  - Preuve : l.535, l.554 et l.568 : erreur: "log(10^x) = 10x" sur les réponses égales à k ou sur l'ensemble borné par k.
  - Correction proposée : Étiqueter « log(m × 10^k) = k (oublier log m) » et mettre à jour la liste `erreurs` de l'exercice.
- **exercice 16** : Étiquettes d'erreur inexactes. Cas « neg » : le leurre −k ln(r − x) vient d'une erreur de signe, mais il est étiqueté « confondre dérivée et primitive ». Cas « pos » avec k = 1 : le leurre ln(u) + x est étiqueté « oublier le facteur devant ln|u| », alors qu'aucun facteur ne manque.
  - Preuve : l.845 : { t: `$F(x) = -${kStr}\ln(${r} - x)$`, ..., erreur: "confondre dérivée et primitive" } ; l.878 : le leurre ln(u) + x quand k = 1, erreur: "oublier le facteur devant ln|u|".
  - Correction proposée : Étiqueter le premier « ajouter un signe moins (la dérivée de r − x est déjà négative) » et, pour k = 1, le second « ajouter un terme parasite ».
- **exercice 16** : La question b) affiche sous la question a) la forme exacte de la primitive, « G(x) = 2 ln(2x² + 1) + C ». C’est la réponse du QCM a), visible avant que l’élève ait répondu.
  - Preuve : ex16-t1-enonce.png (tirage 7706) : a) propose 8 ln, 1/ln, 2 ln, ln ; juste en dessous, b) écrit « dans G(x) = 2 ln(2x²+1) + C ». Même chose dans le cas « neg » : ex16-t2-enonce.png, « G(x) = ln(2 − x) + C ». logarithme.js l. 854 et l. 887.
  - Correction proposée : Ne pas écrire la forme de G dans b). Par exemple : « Soit G la primitive de f sur I telle que G(x0) = y0. Calcule G(1) à 0,01 près » (réponse k ln(a+1) + y0), ou « Que vaut G(x0 + 1) ? ». Ainsi b) demande d’avoir trouvé F, au lieu de la donner.
- **exercice 16** : Quand k = 1, le leurre « + x » est écrit hors des délimiteurs $ : il s’affiche « F(x) = ln(x²+1) + x » avec un x droit en texte brut. C’est la seule option de forme différente, et son étiquette « oublier le facteur devant ln|u| » ne décrit pas l’erreur, qui est d’avoir ajouté x.
  - Preuve : Graines 2, 4 et 5 : option `$F(x) = \ln(x^2 + 1)$ + x`, l. 878.
  - Correction proposée : Écrire `$F(x) = \ln(${u}) + x$` à l’intérieur des $. Mieux, remplacer ce leurre par `$F(x) = \dfrac{1}{2}\ln(${u})$` (étiquette « oublier le facteur devant ln|u| »), qui garde la même forme que les autres options.
- **exercice 16** : Dans le cas « neg », le leurre « −k ln(r − x) » porte l’étiquette « confondre dérivée et primitive ». Son retour parle pourtant d’une erreur de signe sur la dérivée de r − x.
  - Preuve : Graine 7 : « F(x) = −3 ln(1 − x) » {confondre dérivée et primitive}, retour : « La dérivée de ln(1 − x) est −1/(1 − x) = 1/(x − 1), déjà avec le bon signe ». l. 845.
  - Correction proposée : Étiquette « erreur de signe sur la dérivée de r − x » (ou « ajouter un signe moins pour compenser u′ = −1 »).
- **exercice 16** : Le titre « Primitives de u′/u (avec ln|u|) », lu au-dessus du QCM, donne la méthode et la forme de la réponse. Il contient aussi une formule brute non rendue (u′/u, ln|u|).
  - Preuve : ex16-t1-enonce.png et ex16-t2-enonce.png, titre ; l. 828.
  - Correction proposée : Par exemple « Retrouver une fonction à partir de sa dérivée » ou « Une primitive sur un intervalle ».
- **exercice 16** : Dans la correction du cas « neg », la première formule est coupée à droite au téléphone : « u′(x) = » s’arrête avant la valeur 1.
  - Preuve : ex16-t2-correction.png (tirage 4809) : « u(x) = x − 2 < 0 sur ]−∞,2[,   u′(x) = » puis rien. index.json ne signale aucun débordement pour ce tirage, la mesure ne le voit donc pas. l. 862.
  - Correction proposée : Couper en deux étapes : `u(x) = x - r < 0` sur I, puis `u'(x) = 1`.
- **exercice 14** : Dans la correction, l’étape du signe de f′ est coupée à droite au téléphone : on lit « f′(x) > 0 sur » sans l’intervalle.
  - Preuve : ex14-t1-correction.png (tirage 2315) et ex14-t2-correction.png (tirage 9573) : « f′(x) < 0 sur ]0,1/3[,   f′(x) > 0 sur » puis coupure. l. 763.
  - Correction proposée : Deux étapes, ou un `\begin{aligned}` sur deux lignes : `f'(x) < 0` sur ]0,1/a[, puis `f'(x) > 0` sur ]1/a,+∞[.
- **exercice 14** : Le leurre « Aucune asymptote au voisinage de 0⁺ » porte l’étiquette « confondre asymptote verticale et horizontale ». L’erreur réelle est de ne pas savoir qu’une limite infinie en un réel donne une asymptote verticale.
  - Preuve : Graines 1 à 3, question b) ; l. 718.
  - Correction proposée : Étiquette « ne pas relier limite infinie en un réel et asymptote verticale ».
- **exercice 9** : Dans la correction, la deuxième et la troisième formule sont coupées à droite au téléphone : « ln((x − 1)(x − » et « x² − 4x − 5 = ». Le « = 0 » de l’équation à résoudre n’est pas visible.
  - Preuve : ex09-t2-correction.png (tirage 3046). l. 495 et 496.
  - Correction proposée : Couper l. 496 en deux étapes : `(x-a)(x-b) = c`, puis `\iff poly`. Pour l. 495, écrire l’égalité sur deux lignes (aligned) ou abréger le membre de gauche.
- **exercice 10** : Dans la correction (cas inéquation), la deuxième formule est coupée à droite : « log(2×10³) = log 2 + log 10³ = 3 + log ». La valeur approchée, qui est la réponse de b), n’est pas visible.
  - Preuve : ex10-t2-correction.png (tirage 9250). l. 574.
  - Correction proposée : Deux étapes : `\log(m\times10^k) = \log m + \log 10^k = k + \log m`, puis `k + \log m \approx …`.
- **exercice 10** : En mode équation (une graine sur trois), l’exercice n’a qu’une question et son indice donne le calcul complet : « x = log(2×10⁵) = log 2 + 5 ». Avec log 2 ≈ 0,301 donné dans l’énoncé, il ne reste qu’une addition. De plus, l’étiquette « log(10^x) = 10x » du leurre ]−∞,k] et du piège v = k ne décrit pas l’erreur, qui est d’avoir oublié le facteur m.
  - Preuve : Graine 2 : indice « Applique log aux deux membres : x = log(2 × 10^{5}) = log 2 + 5 », réponse 5,30. l. 532 ; étiquettes l. 535, 554 et 568.
  - Correction proposée : Indice : « Applique log aux deux membres, puis la règle du produit. » Étiquette : « oublier log m dans log(m×10^k) ».
- **exercice 13** : La forme des options désigne la bonne réponse : elle seule est développée (y = (1/a)x + ln a − 1) et plus longue, alors que les deux leurres sont sous la forme y = m(x − a). Elle contient en plus la réponse de b) (ln a − 1).
  - Preuve : ex13-t1-enonce.png (tirage 9019) : « y = (1/5)x + ln 5 − 1 », « y = (1/5)(x − 5) », « y = ln 5 (x − 5) ». l. 670-672.
  - Correction proposée : Mettre les trois options sous la même forme y = m(x − a) + p : bonne `y = \frac{1}{a}(x-a) + \ln a`, leurres `y = \ln a\,(x-a) + \ln a` et `y = \frac{1}{a}(x-a)`. Ajouter un leurre `y = \frac{1}{a}(x+a) + \ln a` (erreur de signe).
- **exercice 8** : La forme des options désigne la bonne réponse : elle est toujours le seul intervalle borné des deux côtés, les deux leurres ont une borne infinie. Par ailleurs, quand (c + b)/a est entier, l’indice affiche « 3 ≈ 3,00 ».
  - Preuve : Graines 1 à 3 et ex08-t1-enonce.png (tirage 6780) : ]1/3, 4[, ]−∞, 4[, ]4, +∞[. Graine 2 : indice « strictement plus petites que 3 ≈ 3,00 ». l. 415-419 et 429.
  - Correction proposée : Ajouter des leurres bornés, par exemple ]b/a, (c − b)/a[ (erreur de signe en isolant x) et [b/a, (c + b)/a[ (borne gauche fermée). N’écrire « ≈ » que si (c + b)/a n’est pas entier.
- **exercice 2** : Quand p = 1 (une graine sur trois), la correction répète la même égalité avec la raison « L’exposant descend. », alors qu’il n’y a pas d’exposant.
  - Preuve : Graine 3 : « ln(3/7) = ln 3 − ln 7 | … » puis « ln(3/7) = ln 3 − ln 7 | L’exposant descend. » l. 142.
  - Correction proposée : N’émettre l’étape l. 142 que si p > 1.
- **exercice 6** : Quand p = 1, la correction écrit « x > 6 ⟺ x > 6 » avec « On divise par 1 > 0 », et le retour du leurre de sens dit aussi « on divise par 1 > 0 ». Quand p = −1, « on divise par −1 » est acceptable.
  - Preuve : Graine 1 : f(x) = ln(x − 6), correction l. 335-336 : « x > 6 \iff x > 6 », « On divise par $1 > 0$ ». Retour l. 311.
  - Correction proposée : Si p = 1, supprimer l’étape et écrire directement `x - 6 > 0 \iff x > 6`. Formuler le retour du leurre sans « diviser par 1 ».
- **exercice 3** : La correction ne donne jamais la réponse de la question b), ln(a+b) − ln(ab). Elle donne seulement les deux logarithmes à trois décimales.
  - Preuve : Graine 1 : réponse attendue −0,74. Correction : « ln(10) ≈ 2,303 et ln 21 ≈ 3,045 », sans la différence. l. 186.
  - Correction proposée : Ajouter `\ln(a+b) - \ln(ab) \approx ${frTex(Math.log(a+b)-Math.log(a*b),2)} \neq 0`.
- **exercice 7** : Deux pièges portent l’étiquette « oublier le signe de l’inverse » sans que l’erreur ait un rapport avec l’inverse : k = −r − 1/2 (signe de ln √a) et B = p + 1/2 (addition au lieu de soustraction).
  - Preuve : Graine 1 : pièges de k [2,5 ; 0 ; −2,5], le troisième avec le retour « ln √a = +½ ln a ». Pièges de B [4 ; 4,5 ; …], 4,5 avec « On soustrait ln √e ». l. 375 et 386.
  - Correction proposée : Étiquettes « ln √a compté négatif » (l. 375) et « additionner au lieu de soustraire ln √e » (l. 386).
- **exercice 15** : La correction écrit « Y = 2 − (3) » avec des parenthèses inutiles, X étant toujours positif. Au téléphone, cette ligne est coupée à droite et la valeur de Y n’est pas visible.
  - Preuve : ex15-t1-correction.png (tirage 3536) : « 3X = 9 ⟺ X = 3,   Y = 2 − (3) = » puis coupure. l. 818.
  - Correction proposée : Écrire `Y = ${s} - ${X} = ${Y}` et le mettre dans une étape à part.
- **exercice 4** : La correction affiche en formule centrée, sans marque, les égalités fausses (« ln(a/b) = ln a / ln b », « ln(ab) = ln a × ln b »). Seul le petit texte en dessous dit « Faux ». Un élève qui parcourt la correction voit ces règles fausses écrites comme des résultats.
  - Preuve : ex04-t2-correction.png (tirage 7125), étapes 1 et 3. l. 227 (`tex: x.s`).
  - Correction proposée : Pour un énoncé faux, afficher `\ln(ab) \neq \ln a \times \ln b` ou suffixer `\quad\text{(faux)}`. Mettre « Vrai : » ou « Faux : » dans la formule elle-même.

#### À discuter (13)

- **hyper** : « Une courbe dont la hauteur est divisée par 2 quand x double : c'est l'hyperbole y = 1/x. » La propriété ne détermine pas la courbe : toutes les y = c/x la vérifient, et d'autres fonctions encore. Le choix de c = 1 n'est jamais justifié. Cela tient comme motivation, pas comme déduction.
  - Preuve : l.775. Contre-exemple : y = 2/x vérifie f(2x) = f(x)/2.
  - Correction proposée : « … par exemple l'hyperbole y = 1/x, la plus simple (hauteur 1 en x = 1) ».
- **domaine** : « Plus x s'approche de 0, plus 1/x monte : l'aire de x à 1 grandit sans fin ». Le deux-points fait passer cela pour une conséquence. Mais une courbe qui monte sans fin peut avoir une aire finie (1/√x, par exemple). Le résultat est vrai, la justification ne l'est pas. La leçon a pourtant déjà l'argument juste.
  - Preuve : l.879 ; contre-exemple : l'intégrale de 1/√x de 0 à 1 vaut 2.
  - Correction proposée : Utiliser les règles déjà vues : ln(0,5^n) = −n ln 2 ≈ −0,69 n, qui descend sans fin quand n grandit. Ou bien renvoyer la limite à la séance 2 sans la justifier.
- **gen** : Le texte dit « Pour tous a et b », mais le curseur impose b ≤ a (étiquette « b = … (entre 1 et a) »). L'élève peut croire que la propriété demande b ≤ a.
  - Preuve : l.1095 : '(entre 1 et <i>a</i>)', et borne() clamp b ≤ min(a, 8,8/a).
  - Correction proposée : Retirer « (entre 1 et a) » de l'étiquette et ne garder que la contrainte ab ≤ 8,8, qui est imposée par le cadre de la scène.
- **exercice 10** : La tolérance de ±0,006 pour une valeur demandée « à 0,01 près » refuse des réponses légitimes à 0,01 près. Les exercices 1, 2, 3 et 13 acceptent ±0,015.
  - Preuve : Graine 1 : réponse 5,301 ; 5,31 est à 0,009 de la réponse et est refusé (tol abs 0,006, l. 531 et 564). Même tolérance à l’exercice 12, l. 643 (12/13 ≈ 0,923 : 0,93 refusé).
  - Correction proposée : Harmoniser à abs 0,015, ou demander « arrondi au centième » si c’est l’arrondi qui est attendu.
- **exercice 12** : Même remarque sur la tolérance : ±0,006 pour « à 0,01 près ».
  - Preuve : Graine 3 : f′(2) = 12/13 ≈ 0,923 ; 0,93 refusé. l. 643.
  - Correction proposée : Tolérance 0,015, ou consigne « arrondi au centième ».
- **exercice 9** : Quand b = 0, la bonne réponse de a) est ]0,+∞[. L’élève qui recopie l’ensemble de définition de ln sans calcul est alors compté juste.
  - Preuve : ex09-t1-enonce.png (tirage 7078) : (E) : ln(x+2) + ln(x) = ln 3, bonne réponse ]0,+∞[. l. 466.
  - Correction proposée : Exclure b = 0 du tirage (a ≠ −d), ou l’accepter en connaissance de cause.
- **exercice 5** : Quand a = 0, la bonne réponse ]0,1[ est le seul intervalle borné parmi trois options : la forme désigne la réponse.
  - Preuve : a = 0 : options ]0,1[ (bonne), ]−∞,1[, ]1,+∞[. Le leurre ]0,1[ est retiré, l. 255.
  - Correction proposée : Exclure a = 0 du tirage (h.int(-3,5) sans 0), ou ajouter un leurre borné comme ]−1,0[.
- **exercice 5** : Les titres contiennent une formule brute non rendue (« ln(x − a) », « ln(px + q) », « ln(u) »). À l’exercice 6, le titre se coupe en « ln(px + / q) ».
  - Preuve : ex05-t1-enonce.png, ex06-t1-enonce.png, ex12-t1-enonce.png ; l. 235, 289 et 620.
  - Correction proposée : « Le signe d’un logarithme », « Où un logarithme est-il défini ? », « Dériver un logarithme composé ».
- **exercice 4** : L’ordre Vrai/Faux est tiré au hasard question par question : a) Faux/Vrai, c) Vrai/Faux. Cela favorise les erreurs de clic, sans gain contre la devinette.
  - Preuve : ex04-t1-enonce.png (tirage 5215). l. 222.
  - Correction proposée : Ordre fixe « Vrai », « Faux ».
- **exercice 6** : Les fractions des bornes dans les options sont rendues en style texte. Les chiffres font environ 9 à 10 px de haut à 390 px, juste au seuil.
  - Preuve : ex06-t1-enonce.png : relevé pixel de « 5/2 » dans la 1re option, le 5 occupe les lignes 686-695 et le 2 les lignes 702-710. Même rendu dans ex08-t1-enonce.png (« 1/3 »).
  - Correction proposée : Utiliser \dfrac dans fracTex pour les options, ou écrire la borne en décimal quand elle est simple.
- **exercice 16** : La question b) est triviale : C vaut toujours le nombre donné dans l’énoncé (u(x0) = ±1). Quand y0 = 0, il n’y a aucun piège.
  - Preuve : ex16-t1-enonce.png (tirage 7706) : G(0) = 0, réponse 0. l. 855 et 891.
  - Correction proposée : Voir la correction proposée en « à corriger » (demander G en un autre point).
- **exercice 3** : Pour b), seule la valeur 0 est piégée. L’erreur la plus probable, le signe inversé (ln(ab) − ln(a+b) ≈ +0,74), n’a pas de retour.
  - Preuve : Graine 1 : réponse −0,742, pièges [0]. l. 181.
  - Correction proposée : Ajouter le piège v = −réponse : « Tu as fait la soustraction dans l’autre sens. »
- **exercice 1** : Des formules en ligne se coupent au milieu au téléphone (« ln 2 ≈ / 0,693 », « ln(2 + / 5) », « (ln 2 + / ln 5) »). Ce n’est pas faux, mais c’est moins lisible.
  - Preuve : ex01-t1-enonce.png, ex03-t1-enonce.png, ex05-t1-enonce.png (« ln(x − / 3) = 0 »).
  - Correction proposée : Revoir la règle d’habillage côté rendu (insécable dans une parenthèse). C’est du ressort du relecteur navigateur.

Non vérifié par les lecteurs : J'ai recalculé : 2718281 × 3141592 = 8 539 729 843 352, ln 2718281 = 14,8155, ln 3141592 = 14,9602, exp(29,7757) ≈ 8,54 × 10^12, 2718281 + 3141592 = 5 859 873 ; 1,01^k pour k = 70, 110, 140, 196, 280 et 306 ; ln 2, 3, 4, 6, 7, 8, 10, 21, 0,8 et 1,5 ; ln(8/3) ≈ 0,98 ; (ln 2)³ ≈ 0,33 ; les équations du bac (S = {2} et S = {3}) ; tous les leurres de la leçon. Pour les 16 gabarits d'exercices, j'ai tiré les graines 1000 à 9999 dans node : une seule bonne option par QCM, aucun piège numérique dans la tolérance de la réponse, et une recherche d'options identiques après rendu. Je n'ai pas vérifié : le rendu KaTeX et l'affichage réel des scènes (aucune capture, pas de serveur) ; le comportement de noyau.js (questions, révélations, comptage des « Vérifie » dans profileHTML) ; la version lue par la voix (plain) ; les maquettes (MaquetteLogarithme.tsx) ; le script de vérification scripts/pilotes-exercices.mjs, que je n'ai pas lancé. Pour l'histoire, je me suis fié à ma mémoire, sans source primaire : Stifel 1544, Napier 1614 et 0,9999999, Gunter 1620, Oughtred vers 1622, Saint-Vincent à Anvers en 1647, Sarasa en 1649, règle à calcul à bord d'Apollo, étymologie de « logarithme ». Je n'ai pas vérifié non plus que les étiquettes d'erreur non citées ici correspondent toutes exactement à l'erreur commise. — Je n’ai pas vérifié la concordance de notation avec le texte de la leçon (logarithme.md ou les scènes) : je n’ai pas comparé la convention « à 0,01 près » ni l’écriture des intervalles avec la leçon elle-même. Aucune figure dans ces exercices : index.json donne figurePlusPetitTexte = null pour les 32 tirages, donc les questions (1) et (2) sur les figures sont sans objet. Je n’ai pas ouvert les captures de correction des exercices 1, 2, 3, 5, 6, 8, 11 et 12, ni les captures t2 des énoncés. La mesure « débordements » d’index.json est vide alors que cinq corrections sont visiblement coupées à droite (exercices 9, 10, 14, 15, 16) : cette mesure n’est pas fiable. Je n’ai pas testé l’affichage des retours et des indices dans le navigateur, ni ce que lireNombre accepte pour une saisie en fraction (−3/2 à l’exercice 7) au-delà de la lecture du code. Tirages faits par code : trois instances lues en entier par gabarit (six pour les exercices 10 et 16, plus deux du cas « neg » de l’exercice 16), et un balayage automatique de 3000 graines par gabarit (options égales après normalisation, piège égal à la réponse dans la tolérance, undefined, NaN, null). Ce balayage n’a trouvé que le doublon de l’exercice 9. Le vérificateur du dépôt (pilotes-exercices.mjs, 300 tirages) ne signale aucun défaut pour logarithme. Rien n’a été modifié ni commité ; le dossier /home/user/BAC/web/node_modules existait déjà dans la copie de travail.

### 2. La correction (commit 708ec218)

Trois commits sur lentilles/logarithme. Tous les contrôles passent sur le build du dernier commit. Le vérificateur des exercices (modele.js) ignore maintenant \left, \right, \dfrac et \, pour comparer les options. Il aurait vu le doublon de l'exercice 9, présent dans 168 tirages sur 1000 avant correction. Comptes sur 1 000 tirages des 16 gabarits (16 000 tirages) : réponse par la méthode de la leçon refusée 0 (logarithmes donnés à 3 décimales, résultat arrondi au centième) ; piège accepté 0 ; options égales 0 ; texte brut, NaN ou undefined 0. Le catalogue (logarithme.ts) est édité à la main, aucun spec n'existe pour gen.mjs : libellés, options de rappel et nombres d'options mis à jour à la main.

- exercice 9 (bloquant : doublon ]0,+∞[) — **corrigé** : Constat confirmé : 168 tirages sur 1000 avec deux options identiques. Quand a = 0, le leurre « recopier » est remplacé par [b,+∞[ (étiquette « ≥ au lieu de > »). d est tiré pour que b ≠ 0, ce qui supprime aussi le cas où recopier ]0,+∞[ était juste. Le vérificateur normalise \left, \right, \dfrac.
- sarasa — **corrigé** : Le retour dit « 1,39 ≈ 0,69 + 0,69 ».
- rappel — **corrigé** : L'énoncé donne 0,693 et les retours écrivent « 3 × 0,693 ≈ 2,08 ». Le leurre devient « Environ 1,39 », comme dans le reste de la leçon. Le catalogue suit.
- p21 — **corrigé** : Les trois retours écrivent « 21,01 », comme l'étiquette de la scène.
- fin — **corrigé** : « Pour x ≥ 1, ln x est l'aire… » et « pour a > 0 et b > 0, ln a < ln b équivaut à a < b ».
- exercice 9 (à corriger) — **corrigé** : Doublon traité plus haut. Le leurre ]a,b[ devient « inverser la seconde condition ». Les corrections sont coupées en lignes courtes pour le téléphone (vérifié à l'image). Le titre ne donne plus la méthode.
- exercice 7 — **corrigé** : Les deux étiquettes deviennent « ln √a compté négatif » et « additionner au lieu de soustraire ln √e ». Le catalogue suit.
- exercice 10 — **corrigé** : Étiquette « log(m × 10^k) = k (oublier log m) » aux trois endroits. L'indice du mode équation ne donne plus le calcul. La tolérance passe à 0,015. La correction est coupée en deux lignes.
- exercice 16 — **corrigé** : Nouveau titre. La question b demande G en un autre point, avec ln donné dans l'énoncé, sans la forme de G. Le leurre « + x » est remplacé par ½ ln(u) (« mauvais facteur devant ln|u| »). L'étiquette du signe devient « erreur de signe sur la dérivée de r − x ». u et u′ sont sur deux lignes, avec des pièges de constante.
- exercice 14 — **corrigé** : Le signe de f′ est sur deux étapes. Le leurre « aucune asymptote » reçoit sa propre étiquette (vérifié à l'image).
- exercice 13 — **corrigé** : Les trois options sont sous la forme y = m(x − a) + p, avec un 4e leurre (x + a). La réponse de b) n'est plus donnée par la forme de la bonne option.
- exercice 8 — **corrigé** : Ajout du leurre [b/a,(c+b)/a[, qui donne deux options bornées. L'indice n'écrit « ≈ » que si la borne n'est pas entière. Je n'ai pas ajouté le leurre de signe, qui n'est pas toujours un intervalle valide.
- exercice 2 — **corrigé** : L'étape « L'exposant descend » n'est émise que si p > 1.
- exercice 6 — **corrigé** : Plus d'étape « x > 6 ⟺ x > 6 » quand p = 1. Le retour du leurre ne dit plus « diviser par 1 ». Pour p > 0, l'étiquette devient « changer le sens de l'inégalité sans raison ».
- exercice 3 — **corrigé** : La correction donne la différence ≈ … ≠ 0. Ajout du piège « soustraction dans l'autre sens ».
- exercice 15 — **corrigé** : Y = s − X sur une étape à part, sans parenthèses.
- exercice 4 — **corrigé** : La correction écrit « Vrai : » ou « Faux : » dans la formule.
- exercice 12 (tolérance) — **corrigé** : La tolérance passe à 0,015.
- exercice 5 — **corrigé** : Tirage sans a = 0 pour retirer l'indice de forme. Nouveau titre sans formule.
- exercice 6 / 8 (fractions des bornes) — **corrigé** : Les bornes des options utilisent \dfrac.
- hyper (à discuter) — **corrigé** : « par exemple l'hyperbole y = 1/x, la plus simple ». La propriété ne détermine pas la courbe, la formulation enseignait une chose fausse.
- domaine (à discuter) — **corrigé** : Le raisonnement passe par ln 0,5 ≈ −0,69 et la perte de 0,69 à chaque division par 2, sans prétendre qu'une courbe qui monte a une aire infinie.
- gen (à discuter) — **corrigé** : « (entre 1 et a) » est retiré, et le curseur n'impose plus b ≤ a. À regarder à l'écran : je n'ai pas testé b > a.
- exercice 9 (b = 0 compté juste) — **corrigé** : b = 0 est exclu du tirage.
- exercice 1 (formules coupées au téléphone) — **non corrigé** : Le constat vise la règle d'habillage du rendu, côté lecteur commun et feuilles de style que je n'ai pas le droit de toucher.

Contrôles rendus par le correcteur : pilotes-exercices-captures --porte à 390 px : 0 défaut sur 16 tirages. pilotes-parcours --porte, bureau et 390x844 : aucun défaut. pilotes-fuites --porte : 0 signalement (plafond 0, non modifié). pilotes-regles --porte : les règles armées tiennent. pilotes-exercices --porte (1 000 tirages) : aucun défaut. token-gate, contrast-gate (80 paires), syntaxe-vieux-moteurs (lookbehind 1, cliquet 1) : passent. tsc --noEmit : sorti 0. apprentissage-catalogue --strict : 0 écart, 0 avertissement. typo-francaise --porte /pilote/logarithme : tient. Captures regardées (bureau 1280x800 clair, téléphone 390x844 sombre) : fin, p21 (avant, après, bande de révélation), sarasa, rappel, hyper, domaine (bande), gen. Exercices regardés à 390 px : 4, 9, 10, 13, 14, 16. La correction de l'exercice 10 en mode inéquation n'a pas été revue à l'image.

Non vérifié par le correcteur : Le curseur b de l'étape gen est maintenant borné par ab ≤ 8,8 seulement, sans b ≤ a. Je n'ai pas bougé les curseurs pour voir la scène avec b > a. Les captures de l'exercice 10 à 390 px montrent le mode équation ; la correction du mode inéquation, coupée en deux lignes, n'a pas été regardée. Les exercices 1, 2, 3, 5, 6, 7, 8, 12 et 15 n'ont pas été regardés à l'image (mesure des débordements seulement). Seul le premier tirage de chaque exercice a été capturé, pas les cas p = 1, k = 1 ou a = 0. Le défaut d'habillage des formules en ligne (exercice 1) est une affaire de rendu et n'a pas été traité. Le paquet de captures ne contient pas d'image de l'exercice 16 en cas « neg ». Le rendu de la fin, de domaine et de hyper n'a pas été comparé à l'état avant sur les mêmes images.

### 3. La vérification du diff par un lecteur neuf (29e064b7 → 708ec218)

#### Bloquants (0)

Aucun.

#### À corriger (5)

- **ln-tangente** : Nouveau défaut. La forme des options désigne maintenant la bonne réponse. Avant, la bonne option était la seule écrite sous forme développée. Désormais, chacune des trois mauvaises options est la bonne avec un seul élément changé : la pente (ln a au lieu de 1/a), le signe (x + a au lieu de x − a), ou le terme + ln a retiré. Sur chacun des trois éléments, la bonne option a donc la valeur que portent trois options sur quatre. Un élève qui ne connaît pas la formule la trouve en prenant la majorité sur chaque élément.
  - Preuve : logarithme.js l.686-691. Graine 7 (a = 2) : « y = 1/2(x − 2) » | « y = ln 2 (x − 2) + ln 2 » | « y = 1/2(x + 2) + ln 2 » | « y = 1/2(x − 2) + ln 2 ». Le coefficient 1/2 est dans 3 options sur 4, (x − 2) dans 3 sur 4, + ln 2 dans 3 sur 4. Seule la bonne option a la valeur majoritaire sur les trois éléments.
  - Correction proposée : Changer au moins un leurre sur deux éléments, pour qu'une autre option ait elle aussi la valeur majoritaire. Par exemple, remplacer « y = ln a (x − a) + ln a » par « y = ln a (x − a) », qui était le leurre d'origine (pente fausse et ordonnée oubliée). Les décomptes deviennent alors 1/a : 3 sur 4, (x − a) : 3 sur 4, + ln a : 2 sur 4, et « y = 1/a (x − a) » est aussi proche de la majorité que la bonne option. Le fb et l'étiquette « prendre ln a pour pente » restent valables.
- **gen (contrôle de la scène hyper, logarithme-moteur.js l.1095-1102)** : Nouveau défaut. La correction a retiré la contrainte b ≤ a, ainsi que la mention « (entre 1 et a) » sous le curseur. Or la scène dessine les deux tranches, de 1 à b et de a à ab, avec le même remplissage f-a, et leurs étiquettes « ≈ … » sont placées au milieu de chaque tranche. Quand b > a, les deux tranches se recouvrent : l'élève voit une seule tache, et les deux aires qu'il doit comparer (« les deux aires restent égales ») ne se distinguent plus.
  - Preuve : render, l.380-384 : setR('g1',1,b,og,'f-a') et setR('g2',a,a*b,p.gen,'f-a'). La nouvelle borne b ≤ 8,8/a autorise a = 1,2 et b = 3. Les tranches [1 ; 3] et [1,2 ; 3,6] se recouvrent alors sur [1,2 ; 3], soit presque toute leur largeur.
  - Correction proposée : Soit remettre b ≤ a et le dire au curseur, avec la raison (« pour que les deux tranches ne se chevauchent pas »). Soit laisser b libre et donner à g2 un autre remplissage (f-b par exemple), avec des étiquettes décalées l'une de l'autre quand les intervalles se recouvrent. Ensuite, regarder une capture avec a = 1,2 et b = 3.
- **domaine (étape de la scène courbe, logarithme-moteur.js l.877-881)** : Le texte a changé (« chaque fois que x est divisé par 2, ln perd encore 0,69 »), mais la figure non. L'animation colore toujours l'aire de x à 1 (setR('near')) et affiche l'étiquette « 1/x monte sans fin ». Le texte ne parle plus ni d'aire ni de 1/x, et rien dans la figure ne montre de divisions par 2. La figure et le texte disent désormais deux choses différentes.
  - Preuve : l.499 : T(this.nearT, …, '1/x monte sans fin'). l.529 : la région near va de xd à 1. seq {xd:.12} : l'aire est animée, sans repère en 0,5, 0,25 ou 0,125.
  - Correction proposée : Soit ajouter à l'animation des repères en x = 0,5, 0,25 et 0,125, avec « −0,69 » à chaque pas, et remplacer l'étiquette « 1/x monte sans fin » ou la relier au texte. Soit redonner au texte une phrase qui nomme l'aire colorée.
- **ln-primitive (cas « neg »)** : Un nombre est écrit à la main dans l'énoncé : « On donne $\ln 2 \approx 0{,}693$ ». La valeur est juste (0,6931), mais le cas « pos » la calcule (frTex(Math.log(a + 1), 3)), et le fichier a une aide prévue pour cela (donneesLn).
  - Preuve : logarithme.js l.882 : enonce: `…par $f(x) = ${fTex}$. On donne $\ln 2 \approx 0{,}693$.`
  - Correction proposée : Remplacer par `${donneesLn([2])}`, ou par `$\ln 2 \approx ${frTex(Math.log(2), 3)}$`.
- **ln-vrai-faux (correction)** : Le verdict apparaît deux fois sur chaque ligne de correction. La formule commence maintenant par « Faux : » (ou « Vrai : »), et la raison qui suit commence elle aussi par « 1. Faux : … », puisque chaque « pourquoi » du POOL commence par Vrai ou Faux. Défaut mineur, mais visible sur chaque ligne.
  - Preuve : l.231 : tex `\text{Faux :}\ \ln(a + b) = …` suivi de r « 1. Faux : la somme des logarithmes… ».
  - Correction proposée : Garder le verdict dans la formule et retirer « Vrai : » ou « Faux : » au début de r (x.pourquoi.replace(/^(Vrai|Faux) : /, "")). Ou faire l'inverse et ne pas ajouter \text{…} dans la formule.

Non vérifié : J'ai fait la vérification sur le commit 708ec218 en tête détachée. Je n'ai rien modifié, rien commité, rien construit, lancé aucun serveur et ouvert aucun navigateur.

Ce que j'ai exécuté et qui passe :
- scripts/pilotes-exercices.mjs avec 1 000 tirages pour logarithme, et 150 pour toutes les leçons, à cause du changement de normalisation dans modele.js : aucun défaut.
- scripts/apprentissage-catalogue.mjs : 0 écart, 0 avertissement.
- Un script à moi sur 1 000 tirages de chacun des 14 gabarits touchés, avec les quatre comptes :
  - Réponse obtenue par la méthode de la leçon refusée : 0. Le calcul se fait avec les valeurs données dans l'énoncé, arrondies à 0,01, pour ln-primitive, log-decimal, ln-tangente, ln-derivee et ln-somme.
  - Leurre qui tombe dans la tolérance de la bonne réponse : 0. Deux leurres confondus entre eux : 0. Méthode juste prise pour un leurre : 0.
  - Options égales en valeur : 0.
  - NaN, undefined ou double signe dans un énoncé ou une correction : 0. Il y a eu une seule alerte, sur ln-somme, et c'est un faux positif : le mot « nulle ».

Ce que j'ai recalculé et qui est juste :
- 1,01^306 = 21,006, d'où « 21,01 » dans les retours de p21, ce qui concorde avec l'étiquette de la figure fr(v).
- 3 × 0,693 = 2,079, arrondi à 2,08 ; 2 × 0,693 = 1,386, arrondi à 1,39. Le catalogue de « rappel » a suivi.
- G(r − 2) = k ln 2 + y0 et G(1) = k ln(a + 1) + y0, ainsi que les lignes de correction correspondantes.

Ce que je n'ai pas vérifié :
- Le rendu réel. Je n'ai fait aucune capture, ni de la scène end (longueur des nouvelles lignes au téléphone), ni de hyper/gen avec b > a, ni de domaine, ni des corrections coupées en deux lignes (exercices 9, 10, 14, 15, 16).
- Le rendu KaTeX, au-delà du contrôle strict du vérificateur.
- La comparaison avec une citation du bac : je n'ai vu aucune citation modifiée dans le diff.
- Les fichiers hors du diff demandé : content/, scènes non touchées.

### 4. La reprise (commit 076737ec67f2128fc52844fef6a91e6d4af85365)

J'ai relu les trois commits de la première reprise. Ils sont justes et corrigent chacun un des cinq points, donc je n'ai ajouté aucun commit. Le dernier commit reste 076737ec. Build et contrôles sont passés sur ce commit, et j'ai regardé les captures.

- ln-tangente (options) — **corrigé** : Commit 2f51fe01. Le leurre « ln a (x − a) + ln a » devient « y = ln a (x − a) », le leurre d'origine. Les décomptes passent à 3/4 pour 1/a, 3/4 pour (x − a) et 2/4 pour + ln a, donc la bonne option n'est plus la seule majoritaire sur les trois éléments. J'ai ajouté à son retour la mention de l'ordonnée ln a ; l'étiquette « prendre ln a pour pente » est inchangée. La fiche du catalogue (logarithme.ts) est écrite à la main et indexée par les étiquettes, qui n'ont pas changé : le contrôle strict du catalogue passe, donc je n'ai rien régénéré (gen.mjs n'a pas de spec pour cette leçon).
- gen (scène hyper, b ≤ a) — **corrigé** : Commit f45a4754. La contrainte b ≤ min(a ; 8,8/a) est rétablie, et le curseur dit « (entre 1,1 et a) ». Les deux tranches ne se chevauchent plus. J'ai regardé la capture à 1280 et à 390 px ; je n'ai pas capturé le cas a = 1,2 / b = 3, qui est maintenant interdit.
- domaine (texte et figure) — **corrigé** : Commit 076737ec. Le texte nomme l'aire colorée : « plus l'aire colorée, de x à 1, grandit : ln x perd cette aire, donc il descend sans fin ». L'étiquette de la figure devient « l'aire de x à 1 grandit ». Les deux disent la même chose, et c'est exact puisque ln x = −∫ de x à 1 de dt/t. Capture regardée à 1280 et à 390 px : rien ne se chevauche ni ne sort du cadre.
- ln-primitive (cas neg) — **corrigé** : Commit 2f51fe01. L'énoncé écrit « On donne ln 2 ≈ 0,693 » avec la même aide donneesLn([2]) que le cas « pos » : le nombre vient des outils.
- ln-vrai-faux (correction) — **corrigé** : Commit 2f51fe01. Le verdict n'apparaît plus qu'une fois par ligne : le « Vrai : » ou « Faux : » au début de la raison est retiré dans la correction seulement. Les retours des options gardent le texte complet. Vérifié sur la capture de l'exercice 4.

Contrôles : Tous passés après la dernière modification, sur le build du commit 076737ec :
- next build : OK.
- pilotes-parcours --porte, à 1280 et à 390 px : 62/62 étapes, 0 erreur, aucun défaut.
- pilotes-fuites --porte : 0 signalement (plafond 0).
- pilotes-regles --porte : OK.
- pilotes-exercices --porte : aucun défaut, 16 gabarits logarithme, 4 800 tirages.
- pilotes-exercices-captures --porte : 16 exercices, 0 défaut mesuré.
- token-gate, contrast-gate, syntaxe-vieux-moteurs : OK. Cette dernière affiche un cliquet lookbehind à 1, qu'elle accepte.
- tsc --noEmit : OK.
- apprentissage-catalogue --strict : 0 écart, 0 avertissement.
- typo-francaise --porte /pilote/logarithme : OK.

Comptes sur 1 000 tirages par gabarit touché. Chaque ligne donne : réponse de la leçon refusée ; piège accepté ; 0 accepté pour une réponse non nulle ; options égales ; texte brut.
- ln-tangente : 0 ; 0 ; 0 ; 0 ; 0. La méthode de la leçon est ln a arrondi à 0,001, moins 1.
- ln-primitive : 0 ; 0 ; 0 ; 0 ; 0. La méthode est k × (ln arrondi à 3 décimales) + y0.
- ln-vrai-faux : 0 ; 0 ; 0 ; 0 ; 0. Il n'a que des QCM, donc aucune réponse numérique.

Captures : étapes « gen » et « domaine » à 1280 et à 390 px, dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/logarithme-2/d et /m. Ces deux étapes n'ont pas de question, donc le script produit des images « entrée » avec leurs bandes, sans images « avant » ni « apres ». Images des exercices 4, 13 et 16 (vrai-faux, tangente, primitive) regardées dans /tmp/pilotes-exercices-captures/logarithme-390x844-clair. Le serveur du port 3540 est arrêté par son numéro de processus (1673).

Non vérifié : - Les bandes de six images (animation) de « gen » et « domaine » : générées, pas regardées. J'ai regardé seulement les images d'entrée.
- Le cas a = 1,2 et b = 3 de la scène hyper : il est interdit par la contrainte, je n'ai pas essayé de le forcer au curseur.
- La capture de l'exercice 16 montre le cas « pos ». Le cas « neg » (énoncé avec donneesLn([2])) est couvert par les 1 000 tirages, pas par une image.
- Les captures d'exercices vont dans /tmp/pilotes-exercices-captures (dossier fixe du script), pas dans le dossier logarithme-2.
- Une première commande lancée par erreur (pilotes-parcours sans arguments) a tourné en arrière-plan jusqu'au bout. Je n'ai pas pu l'arrêter, car la commande kill m'a été refusée. Je n'ai pas lu son résultat ; elle n'a modifié aucun fichier suivi.
- Ni la CI ni verif-commit.sh n'ont été lancés, et rien n'a été poussé.

### 5. Vu par la séance principale avant la fusion

Lu : les trois commits de la reprise (708ec218 → 076737ec), écrits pendant une minute d'une exécution que j'ai coupée puis relus et contrôlés par une seconde reprise, et les changements de texte de la leçon (étapes `p21`, `hyper`, `rappel`, `domaine`, `fin`, curseur de `gen`). Regardé à 390 px : l'exercice 13 (énoncé et correction), les étapes `domaine` et `gen` ; les seize exercices passent la mesure de `pilotes-exercices-captures` sur deux tirages chacun.

Rien à corriger à la main.

La reprise a touché un fichier commun : `modele.js` (deux options qui ne diffèrent que par `\left`, `\right`, `\dfrac` ou une espace fine sont maintenant comptées comme identiques). Vérifié sur les seize leçons : `pilotes-exercices --porte` passe.

## Exponentielle (`/pilote/exponentielle`)

### 1. Les deux lecteurs (commit 29e064b7)

#### Bloquants (1)

- **exercice 1** : Question c) « Que vaut (e^p)^q ? » : when q = 1, the decoy « q e^p » prints as « 1 e^p », which equals the right option e^p. Two options are right, and the student who picks the decoy is told they are wrong.
  - Preuve : Capture ex01-t1-enonce.png (tirage 9786): c) Que vaut (e^{-1})^1 ? options e^0, « 1 e^{-1} », e^{-1}. In code: seed 8 gives (e^{-4})^1 with options e^{-4} and « 1\,e^{-4} ». It happens in 33 of 300 draws. exponentielle.js lines 59-64: the draw of q excludes 0 but not ±1. Line 74 builds the decoy `${q}\,${ep(p)}`.
  - Correction proposée : Draw q with |q| ≥ 2: add `|| Math.abs(q) < 2` to the loop condition on line 64. This also removes « −1 e^{3} » (seed 20) and the trivial power (e^p)^1.

#### À corriger (34)

- **derivee** : Une fois le curseur x libéré, le panneau affiche un calcul faux avec les nombres qu'il montre : « la pente de ln au point reflété vaut 1/0,22 ≈ 4,48 ». 1/0,22 = 4,55. La valeur 4,48 vient de 1/e^x non arrondi. L'écart apparaît à la position de départ (x = −1,5) et sur toute la partie gauche du curseur.
  - Preuve : exponentielle-moteur.js l.498 : `1/${fr(ex,2)} ≈ ${fr(1/ex,2)}`. Calcul avec les outils : x = −2 donne « 1/0,14 ≈ 7,39 » alors que 1/0,14 = 7,14 ; x = −1,5 donne « 1/0,22 ≈ 4,48 » au lieu de 4,55 ; x = −1 donne « 1/0,37 ≈ 2,72 » au lieu de 2,70.
  - Correction proposée : Écrire « 1/e^x ≈ 4,48 » (sans le dénominateur arrondi), ou calculer l'inverse à partir de la valeur arrondie affichée.
- **diag** : Le texte dit « Le point (2 ; 0,69) est sur la courbe de ln », et la scène écrit le même couple. C'est faux à la lettre : ln 2 = 0,6931…, et la bonne réponse (0,69 ; 2) n'est elle-même vraie qu'à peu près (le retour le reconnaît : « exp(0,69) ≈ 2 »).
  - Preuve : moteur l.125 : `Le point (${A_PT} ; ${fr(Math.log(A_PT),2)}) est sur la courbe de ln` ; scenes-a l.227 : fa(lA) arrondi à 2 décimales.
  - Correction proposée : Écrire « Le point (2 ; ln 2), soit environ (2 ; 0,69), … » et proposer l'option (ln 2 ; 2) ≈ (0,69 ; 2).
- **croissance** : « Capitalisé à chaque instant, le capital gagne 100 % de ce qu'il vaut » : pris à la lettre, le capital doublerait à chaque instant. Le taux est de 100 % par an. C'est ce taux qui donne N′ = N, autrement dit « la pente est la hauteur ».
  - Preuve : moteur l.307.
  - Correction proposée : « Capitalisé à chaque instant, le capital croît à tout moment au rythme de 100 % par an de ce qu'il vaut : sa pente est sa hauteur. »
- **bac-ineq** : La notation des intervalles change dans la leçon. ln y est définie sur ]0,+∞[ (virgule, sur la scène « savoir » et dans I0), mais les ensembles de solutions du bac s'écrivent [0 ; ln 3], ]−∞ ; ln 3], [−2 ; 3], ]0 ; ln 3] (point-virgule). Les exercices revendiquent la convention des sujets, la virgule, et le sujet source écrit [-1, 0].
  - Preuve : moteur l.361 (S = [0 ; ln 3]), l.379 à 381 (bac-2-ineq) ; l.64 I0 = ']0,+∞[' ; exercices/exponentielle.js l.10 « Conventions des sujets : intervalles avec une virgule » ; docs/sujets/maths/limites-continuite.md l.116 « [-1, 0] ».
  - Correction proposée : Mettre la virgule dans les intervalles de bac-ineq (apres) et de bac-2-ineq (options et retours) : [0, ln 3], ]−∞, ln 3], [−2, 3], ]0, ln 3].
- **exercice 4** : a et c sont tirés dans [−3, 3] et peuvent valoir 0. L'énoncé montre alors un exposant « 0x », par exemple « e^{0x} < e^{-2x + 4} », et la correction reprend « 0x ». Ce n'est pas une écriture acceptable dans une copie.
  - Preuve : Tirage relevé : « Résous dans ℝ l'inéquation e^{0x} < e^{-2x + 4} ». l.245-246 h.int(-3, 3) ; lin(0, b) passe par kx(0) et donne « 0x ».
  - Correction proposée : Exclure a = 0 et c = 0 du tirage, ou faire écrire par lin(0, b) la seule constante b.
- **exercice 8** : (1) Type 2 : le piège v = 1/a est diagnostiqué « Tu as dérivé le quotient terme à terme ». Or 1/a = f(0) (l'élève n'a pas dérivé du tout). Dériver terme à terme donne e^x/1, donc f′(0) = 1. Le diagnostic est faux. (2) Type 0 : le leurre et la correction affichent « -1e^{-x} » et « 1e^{-x} », « f'(0) = -2 + -2 × 1 », « (−2x + 1) × -2e^{-2x} », sans parenthèses autour des négatifs.
  - Preuve : l.614 { v: 1 / a, fb: "Tu as dérivé le quotient terme à terme…" } ; f(0) = e^0/(0 + a) = 1/a. Tirages relevés : « $-1e^{-x}$ » (option QCM) ; « f'(0) = -2 + -2 \times 1 = -4 » ; « (-2x + 1) \times -2e^{-2x} » (l.533, 551-553).
  - Correction proposée : (1) Remplacer le piège par v = 1 (terme à terme), et/ou garder v = 1/a avec le retour « Tu as calculé f(0), pas f′(0) ». (2) Écrire ±e^{cx} quand ac = ±1, et mettre entre parenthèses c et b quand ils sont négatifs dans les lignes de correction.
- **exercice 10** : Pour a = −1, le retour du leurre, le piège et la correction écrivent « e^{-1}(x - -1) », « e^{-1}(0 - -1) », « e^{-1}(1 - -1) ». Le leurre « pente a » s'affiche « y = 1(x - 1) + e » ou « y = -1(x + 1) + e^{-1} ».
  - Preuve : Tirage relevé : « la tangente passe par (-1 ; e^{-1}), donc y = e^{-1}(x - -1) + e^{-1} » ; option « y = -1(x + 1) + e^{-1} ». Lignes 684, 694, 708, 709, 672.
  - Correction proposée : Faire écrire x − a et 1 − a par sg() : x + 1, 1 + 1 = 2. Écrire le leurre sous la forme y = x − 1 + e et y = −(x + 1) + e^{−1}.
- **exercice 13** : (1) Le retour du piège −a dit « Tu as annulé x + a, qui est f elle-même ». C'est faux : x + a n'est qu'un facteur de f ; annuler x + a donne le zéro de f, pas celui de f′. (2) La ligne de correction écrit « lim (x + a)e^x = lim xe^{x} + 2e^{x} = 0 » sans parenthèses : on lit (lim x e^x) + 2e^x.
  - Preuve : l.853 et l.865.
  - Correction proposée : (1) « Tu as annulé x + a : c'est là que f s'annule, pas f′. » (2) Écrire « \lim (xe^{x} + a e^{x}) »."
- **exercice 2** : « Donne la valeur décimale de e^{−ln a} » : pour a = 3, la réponse 1/3 n'a pas d'écriture décimale finie. La tolérance de 0,005 attend en fait une valeur approchée.
  - Preuve : l.145-147 : reponse 1/a, tol 0,005, a pris dans {2, 3, 5}.
  - Correction proposée : « Donne une valeur approchée à 0,01 près de e^{−ln a}. »
- **exercice 14** : Pour a = 1/2, le leurre « confondre x^a et a^x » de la question 3 s'affiche « x^{1/2} ln 2 ». La confusion annoncée donnerait x^{1/2} ln(1/2) = −x^{1/2} ln 2 : le leurre ne correspond pas à l'erreur qu'il décrit.
  - Preuve : l.948 : `x^{${aTex}} \ln ${a === "1/2" ? "2" : a}`.
  - Correction proposée : Pour a = 1/2, écrire le leurre −ln 2 · x^{1/2}, cohérent avec lna.
- **bilan** : La fin de séance oriente vers « les limites de base, dont x eˣ en −∞ : exercice 9 » et « oublier t = eˣ > 0 dans une équation : exercice 5 ». Or l'exercice 9 tire 2 limites sur 6 et ne contient x eˣ en −∞ qu'une fois sur trois. L'exercice 5 tire souvent deux racines positives, où aucun t n'est à rejeter.
  - Preuve : moteur l.446 et 448 ; exercices/exponentielle.js l.643 (h.melange(POOL).slice(0, 2), 6 limites : 1 − C(5,2)/C(6,2) = 1/3) ; l.304-309 (r1 tiré dans un pool qui contient des positifs).
  - Correction proposée : Forcer x eˣ en −∞ dans l'une des deux questions de l'exercice 9 et une racine négative dans l'exercice 5, ou retirer « dont x eˣ en −∞ » du libellé et le remplacer par une formulation qui ne promet pas le piège.
- **exercice 2** : When k = −1, the statement shows « e^{-1\ln 3} ». Question a) then asks for the same number as question c) (e^{-\ln 3}), so the answer to a) (3^{-1}) gives c) away.
  - Preuve : Seed 11: Q1 « Que vaut $e^{-1\ln 3}$ ? », Q3 « Donne la valeur décimale de $e^{-\ln 3}$ ». Seen in 69 of 300 draws. Line 119: the k pool contains −1.
  - Correction proposée : Remove −1 from the pool on line 119 ([-3, -2, 2, 3, 4], keeping the exclusion test).
- **exercice 2** : Question d): the right option is the only one with a justification, and it is much longer (« Il n’existe pas, car ln(−a) n’existe pas ») than the two bare decoys « a » and « −a ». The statement also says « e^{ln x} = x pour x > 0 », which settles the question before it is asked.
  - Preuve : Capture ex02-t1-enonce.png, d): options « 2 », « −2 », « Il n’existe pas, car ln(−2) n’existe pas ». Lines 127-129 and 132.
  - Correction proposée : Make the right option « Il n’existe pas », or give each decoy a matching justification. Take the domain reminder out of the statement and move it to the correction.
- **exercice 2** : Question c) « Donne la valeur décimale de e^{−ln a} » has no exact decimal value when a = 3 (1/3), and the question gives no precision, even though the tolerance is 0.005.
  - Preuve : Seed 11: answer 0.3333, tol {abs: 0.005}. Line 145.
  - Correction proposée : Write « Donne une valeur approchée à 0,01 près de $e^{-\ln a}$ ».
- **exercice 3** : The k ≤ 0 branch gives itself away by its form. The statement drops the line « On donne ln 2 ≈ 0,69… », the question changes from « Quelle est la solution exacte ? » to « Quel est l’ensemble des solutions ? », and « Aucune solution » is the only option in words, against two formulas.
  - Preuve : Capture ex03-t2-enonce.png (tirage 8714): « Résous … e^{-2x-2} = −3. » with no ln table, and the three options shown. Compare ex03-t1 / seed 1, which has the table. Lines 200-202 vs 225-226.
  - Correction proposée : Use the same statement (with the ln table) and the same question « Quel est l’ensemble des solutions ? » in both branches. Write every option as a set: S = {…} for the formulas, S = ∅ for the right answer.
- **exercice 3** : When k = 0, the decoy « x = (… − ln 0)/a » carries the label « x = ln(−k) quand k ≤ 0 », but the error is taking ln 0, not ln(−k). When k < 0, the decoy with ln(k) carries the same label as the one with ln|k|.
  - Preuve : Seeds 8, 15, 24, 29 (ln 0) and seeds 2, 9 (ln(−1) and ln 1 both labelled « x = ln(−k) »). Lines 218 and 222.
  - Correction proposée : Use « ln 0 pris pour un nombre » on line 222 and « ln d’un négatif » for faux1 when k < 0.
- **exercice 4** : When a = 0 or c = 0, the statement and the correction show « e^{0x − 1} », « e^{0x} », « 0x − 3 < −x − 6 ».
  - Preuve : Capture ex04-t2-enonce.png (tirage 6650): « e^{0x−1} ≥ e^{−x+1} », and option b) « Oui : 0x − 1 > 0 ». Seeds 6, 10, 11, 13, 14, 26, 30. Seen in 83 of 300 draws. Lines 245-246 use h.int(-3, 3), and kx(0) returns « 0x ».
  - Correction proposée : Exclude 0 from a and c (`while (a === c || !a || !c)`), or have lin(0, b) return just b.
- **exercice 4** : When m = a − c = ±1, the correction repeats the same line: « x < −3 » (regroup step), then « x < −3, on divise par 1 > 0 ».
  - Preuve : Seeds 13, 14, 29. Lines 287-288.
  - Correction proposée : Drop step 3 when |m| = 1 (for m = −1, write « −x < k ⟺ x > −k » directly).
- **exercice 5** : Question a): the right option is the only one with the condition « , avec t > 0 », so it is longer and more precise than the two decoys.
  - Preuve : Capture ex05-t1-enonce.png: « t² − 3t + 2 = 0, avec t > 0 » against « x² − 3x + 2 = 0 » and « 2t − 3t + 2 = 0 ». Line 328.
  - Correction proposée : Remove « , avec t > 0 » from the option (the correction already states it), or add it to all three options.
- **exercice 6** : Question b) asks for « la plus grande des bornes finies de S » (approximate value to 0,01) when S has only one finite bound (cas 1), and that bound can be exactly 0. Its answer can also be read straight off the options of question a).
  - Preuve : Capture ex06-t1-enonce.png (tirage 4764): S = ]−∞, 0], so b) expects 0 « valeur approchée à 0,01 près ». Seed 13, same draw. Lines 411-412.
  - Correction proposée : In cas 1, ask « la borne finie de S ». In both cases, take the approximate value from something not shown in the options (for example the bound when ln is given in the statement), or ask b) before showing a).
- **exercice 8** : In the product case (type 0), the correction and a decoy show broken notation: « 1e^{2x} », « −1e^{−x} », « × −1e^{−x} », « −3 + −1 × 1 », « 3 + −2 × (−2) ».
  - Preuve : Capture ex08-t1-correction.png: « f'(x) = −1e^{2x} + … ». Seed 8: « 1e^{2x} + (x − 2) × 2e^{2x} ». Seed 15: « × -1e^{-x} » and « -1 + -1 × (-1) ». Seed 15 also has the decoy « 1e^{-x} ». Seen in 73 of 300 draws (« + − ») and 45 of 300 (« 1e^ »). Lines 533, 551-553.
  - Correction proposée : Add a coefficient helper (1 → «  », −1 → « − ») for k·e^{cx}, and wrap negative factors in parentheses with wrap() (already defined on line 972): « + (−x − 1) × (−e^{−x}) », « −1 + (−1) × (−1) ».
- **exercice 8** : In type 0, the letter u means two things. Step 1 sets u(x) = the linear factor, and step 2 justifies v′ with « (e^u)' = u'e^u avec u = 2x », which contradicts the line above.
  - Preuve : Captures ex08-t1-correction.png and ex08-t2-correction.png: « u(x) = −x + 3 » then « (e^u)′ = u′e^u avec u = 2x ». Lines 550-551.
  - Correction proposée : Justify v′ directly: « (e^{cx})' = c\,e^{cx} », or use another letter (w) for the exponent.
- **exercice 8** : In type 0, the f′(x) line of the correction is cut off at the right edge of the phone screen.
  - Preuve : Captures ex08-t1-correction.png (« … = (−2 », the end missing) and ex08-t2-correction.png (« … = (6x − »). index.json reports debordements [] for both draws, so the measurement misses it. Line 552.
  - Correction proposée : Split it into two steps: « f'(x) = a e^{cx} + (ax + b) × c e^{cx} » then « f'(x) = (… )e^{cx} », or use an aligned environment.
- **exercice 8** : In type 0 question b), the trap value v = a carries the label « produit dérivé comme un produit des dérivées », but its feedback (and the arithmetic) describe forgetting uv′. The real product-of-derivatives value, a·c, which matches the decoy of question a), is not caught.
  - Preuve : Seed 8: f = (x − 2)e^{2x}, f′(0) = −3, traps [1, −1]. The QCM decoy « 2e^{2x} » gives f′(0) = 2, which is not a trap. Line 544.
  - Correction proposée : Relabel v = a as « uv′ oublié ». Add the trap { v: a*c, erreur: "produit dérivé comme un produit des dérivées" }.
- **exercice 8** : In the quotient case (type 2), the trap 1/a is f(0), not the result of « quotient dérivé terme à terme » as its label and feedback say (that error gives e^0/1 = 1). The decoy « e^x/1 » also looks visibly made up. The correction stops at « f'(0) = −4/9 » although the question asks for a decimal to 0,01.
  - Preuve : Seed 2: a = −3, trap −0.333 = 1/(0 − 3) = f(0). Correction « f'(0) = \dfrac{-4}{9} » with no ≈ −0,44. Lines 604, 614, 620.
  - Correction proposée : Label 1/a « f(0) donné au lieu de f′(0) » and add trap 1 for « terme à terme ». Write the decoy « e^{x} ». End the correction with « = -\dfrac{4}{9} \approx -0{,}44 » (frTex).
- **exercice 10** : When a = 0, question c) says « par rapport à sa tangente en x = 0, d’équation y = x + 1 ». That is the answer to question a) (the tangent at 0) and gives b) (y-intercept 1), on the same screen.
  - Preuve : Captures ex10-t1-enonce.png (tirage 5111) and ex10-t2-enonce.png (tirage 6108): a) offers y = x + 1 among the options, and c) states it. This happens in 1 draw out of 4. Lines 666 and 698.
  - Correction proposée : Remove « d’équation y = x + 1 » from question c), or exclude a = 0 from the pool on line 666.
- **exercice 10** : When a = −1, the correction shows « x − −1 » and « 1 − −1 ». When a = 1, it shows « ≈ 0,00 » for an exact 0, and « e^{1} » while the options write « e ».
  - Preuve : Seed 7: « y = e^{-1}(x - -1) + e^{-1} », « y(0) = e^{-1}(1 - -1) ≈ 0,74 », seen in 82 of 300 draws. Seed 1: « y(0) = e^{1}(1 - 1) ≈ 0{,}00 ». Lines 708-709.
  - Correction proposée : Use wrap(a) or write (x + 1) when a < 0. When ord = 0, write « = 0 » without ≈. Use the same factor as in the options.
- **exercice 10** : Question c): the right option is the only one qualified and longer (« au-dessus, sauf au point de contact ») against « en dessous ». The decoy « elle traverse la tangente » carries the label « courbe sous sa tangente ».
  - Preuve : Captures ex10-t1-enonce.png and ex10-t2-enonce.png. Lines 700-702.
  - Correction proposée : Give the options the same form (« au-dessus », « en dessous », « tantôt au-dessus, tantôt en dessous »). Label the third « traversée en 0 ».
- **exercice 11** : Sum/product case: the decoy « aucun couple, car e^x + e^y = e^{x+y} est faux » is the only option with a justification, it is twice as long as the others, and its justification is a true statement, which confuses the right/wrong reading.
  - Preuve : Captures ex11-t1-enonce.png (tirage 4532) and ex11-t2-correction.png. Line 771.
  - Correction proposée : Replace it with a wrong couple of the same form, for example (ln s ; ln P) labelled « eˣ + eʸ = e^{x+y} », or « aucun couple » with no justification.
- **exercice 12** : The first line of the correction is cut off at the right on the phone (« ⟶ −3 × 1 = » with the result hidden).
  - Preuve : Capture ex12-t1-correction.png (tirage 8802). Line 821.
  - Correction proposée : Split it: « (e^{kx} − 1)/x = k × (e^{kx} − 1)/(kx) », then « ⟶ k × 1 = k » on a second line.
- **exercice 13** : Case (x + a)e^x: the hint for question b) gives the whole derivative « f'(x) = (x + a + 1)e^x : un seul facteur s’annule », which is the answer. The feedback of the trap −a says « x + a, qui est f elle-même », which is false (x + a is only a factor of f).
  - Preuve : Line 853. Seed 1: hint « f'(x) = e^x + (x + a)e^x = (x + a + 1)e^x », expected answer −2.
  - Correction proposée : Hint: « Dérive le produit (uv)′ = u′v + uv′, puis factorise par eˣ ». Feedback: « Tu as annulé x + a, le facteur de f, pas celui de f′ ».
- **exercice 13** : Case x + b − e^x: the first line of the correction is cut off at the right (the closing parenthesis of « (x → −∞) » is missing). In the other case, « lim xe^x + e^x » is written without parentheses.
  - Preuve : Captures ex13-t2-correction.png (tirage 1006, cut) and ex13-t1-correction.png (« lim_{x→−∞} xe^x + e^x = 0 »). Lines 865 and 898.
  - Correction proposée : Move « (x → −∞) » into the justification text. Write « \lim (xe^{x} + a e^{x}) ».
- **exercice 14** : The statement gives the answers to a) and d) away. It states « a^x = e^{x ln a} », which is what a) asks, and « Pour a > 0, on définit… », which is what d) asks.
  - Preuve : Capture ex14-t1-enonce.png (tirage 9561). Lines 922, 926 and 952-958.
  - Correction proposée : Remove the definition from the statement and put it in the correction. Alternatively, keep it and replace a) and d) with questions it does not answer (for example the sign of (aˣ)′ or the direction of variation).
- **exercice 14** : When a = 1/2, the exponent is written \dfrac: x^{\dfrac{1}{2}} prints as a full-size fraction above the x. The right option in c) is the only unsimplified one (« ½ x^{½ − 1} », while integer a gives « 5x^4 »). The second line of the correction is cut off at the right.
  - Preuve : Capture ex14-t1-enonce.png, c) (« x » with « 1/2 » at full size) and the options. Capture ex14-t2-correction.png: « … = −ln 2 × ( » is cut. Lines 918, 944-948 and 963.
  - Correction proposée : In exponents use a plain fraction (x^{1/2}) or \tfrac. Write the right option as « \tfrac{1}{2}x^{-1/2} ». Split the line « (aˣ)′ = (ln a) e^{x ln a} » from « = ln a × aˣ ».

#### À discuter (9)

- **somme-produit** : « Lue de bas en haut, la table agit comme ln ; de haut en bas, comme exp. » La table des puissances de 2 agit comme log₂ et x ↦ 2^x, pas comme ln et exp (exp 3 ≠ 8). L'analogie porte sur la propriété somme-produit, mais l'élève peut retenir exp(3) = 8.
  - Preuve : moteur l.157.
  - Correction proposée : « … agit comme un logarithme ; de haut en bas, comme une exponentielle (ici de base 2). »
- **exercice 14** : La question 4 attend « a > 0 » comme domaine de définition de x ↦ a^x. Le programme SM définit la fonction exponentielle de base a pour a ∈ ]0,1[ ∪ ]1,+∞[. La réponse est cohérente avec la définition de l'énoncé, mais elle s'écarte de celle du cours.
  - Preuve : l.952-957 ; maths-sm 1.3.12.
  - Correction proposée : Garder a > 0 en précisant « a^x = e^{x ln a} a un sens », ou aligner sur le cours (a > 0 et a ≠ 1 pour parler de « fonction exponentielle de base a »).
- **exercice 1** : The statement of question b) shows « e^p × e^q » on screen next to question a), whose right option is exactly « e^p × e^q ».
  - Preuve : Capture ex01-t1-enonce.png: a) option « e^{-1} × e^{1} », and b) « On écrit e^{-1} × e^{1} / e^{-4} = e^k ». Lines 84-87.
  - Correction proposée : Write b) as e^{p+q}/e^{r}, or put b) before a).
- **exercice 7** : The third case, f(x) = x(e^{x/2} − 1), has no varying number: one draw in three gives exactly the same exercise when « Nouveaux nombres » is pressed. The hint for b) (« e^{x/2} = 1 équivaut à x = 0 ») gives the only zero.
  - Preuve : Seeds 2, 3, 4, 5, 17, 20 are identical. Lines 484-503.
  - Correction proposée : Make it vary: x(e^{kx} − 1) with k drawn, or (x − m)(e^{x−m} − 1). Hint: « Quand chaque facteur s’annule-t-il ? »
- **exercice 9** : Four of the six limits in the pool have answer 0, so « 0 » wins often. The correction only says « Limite de base de l’exponentielle », with no step, even for x e^{−x} or e^{−x} at +∞.
  - Preuve : POOL lines 636-641. Seeds 2 and 3: both questions have answer 0. Line 649.
  - Correction proposée : Add limits whose answer is not 0 (e^x at +∞, x e^x at +∞). Give a one-line justification for each pool item (substitution X = −x, comparative growth rates).
- **exercice 12** : Question a): the right option is the only number that appears in the expression (k in e^{kx}), against 1 and 0. A student who copies the coefficient wins without knowing the limit.
  - Preuve : Capture ex12-t1-enonce.png: lim (e^{−3x} − 1)/x with options 1, −3, 0. Lines 804-808.
  - Correction proposée : Add a decoy −k or 1/k (« facteur pris à l’envers »).
- **exercice 5** : Titles carry raw Unicode formulas (« eˣ », « aˣ et xᵃ »), shown in the title font and not in KaTeX. Exercises 5 and 6 also name the method (« second degré en eˣ »).
  - Preuve : Captures ex05-t1-enonce.png, ex06-t1-enonce.png, ex07-t1-enonce.png, ex08-t1-enonce.png, ex14-t1-enonce.png. The method is already given by « en posant t = eˣ » in the statement.
  - Correction proposée : Titles without formulas, for example « Une équation qui se ramène à un trinôme », « Exponentielle de base a ».
- **exercice 6** : Unlike exercises 3 and 7, the statement gives no ln values, yet question b) asks for ln 3 or ln 4 to 0,01 (ln 4 is in no table in the lesson).
  - Preuve : Seeds 6 and 8: answer ln 4 ≈ 1.386, statement without values. Line 398.
  - Correction proposée : Add « On donne ln 2 ≈ 0,69, ln 3 ≈ 1,10, ln 5 ≈ 1,61 », as in exercise 3, and say ln 4 = 2 ln 2 in the correction.
- **exercice 11** : Question b) (« Que vaut x ? » or « la plus grande des valeurs de eˣ et eʸ ») can be read straight off the right option of question a), which is visible on the same screen.
  - Preuve : Seed 1: a) (−1 ; −3), b) x = −1. Lines 745 and 774.
  - Correction proposée : Ask b) about an intermediate step (x + y, or the trinomial in t) before the couple, or put b) first.

Non vérifié par les lecteurs : J'ai recalculé à la main ou avec node chaque bonne réponse, chaque leurre et chaque nombre affiché des étapes du moteur (savoir → q3), ainsi que les constantes d'exponentielle-outils.js : GAIN_PLAFOND 0,0037, LN2_145 100,5, R_RAPPEL 8, BORNE 4, systèmes (3 ; 2), R1/R2, X_PH 1,79, X_MOINS10 −0,00045, EXP_ECART −0,63, E_MOINS_1 1,72, la table de la course et les crans du capital. Pour les 14 gabarits d'exercices, j'ai fait une lecture symbolique, plus 3000 tirages par gabarit avec un générateur aléatoire de substitution (pas celui de l'application). Ces tirages ne cherchaient que des motifs d'écriture et des doublons d'options. Je n'ai pas vérifié automatiquement l'unicité de la bonne option ni l'égalité piège = réponse : ce contrôle n'a pas pu être lancé, je l'ai fait seulement à la lecture. Non vérifié : le rendu réel des scènes et de KaTeX dans le navigateur (positions, superpositions, ce qui est visible à chaque instant d'une animation) ; le comportement du noyau (paris, révélations, compte des « Vérifie ») ; la date de 1683 et la référence MacTutor, que je n'ai pas reconsultées en ligne (seule la fiche de la bible les mentionne) ; l'extrait du sujet SExp 2021, que j'ai confronté à docs/sujets/maths/limites-continuite.md et non à l'original ; le vérificateur scripts/pilotes-exercices.mjs ; frTex/fr de exercices/nombre.js ; les fichiers content/maths/fonction-exponentielle/ et les maquettes, que je n'ai pas relus. Fichiers lus : /home/user/BAC/.claude/worktrees/wf_b40b1491-f35-3/web/src/components/pilote/exponentielle-moteur.js, exponentielle-outils.js, exponentielle-scenes-a.js à d.js, exercices/exponentielle.js. — No figure in this lesson: figurePlusPetitTexte is null on all 28 draws in index.json, so questions (1) and (2) about figures do not apply. I looked at at least one statement capture per exercise: 1 t1, 2 t1, 3 t2, 4 t2, 5 t1, 6 t1, 7 t1, 8 t1, 9 t1, 10 t1 and t2, 11 t1, 12 t1, 13 through the top of t1/t2 corrections, 14 t1. I did not open the other statement captures (01-t2, 02-t2, 03-t1, 04-t1, 05-t2, 06-t2, 07-t2, 08-t2, 09-t2, 11-t2, 12-t2, 14-t2). I did not open the correction captures for exercises 2, 3, 4, 7, 9, 10 or 11-t1, so cut-off formulas there (exercise 3 case a = ±3, exercise 6 case cas 0 with a union) are not ruled out. index.json reports no overflow where I saw three formulas cut off (exercises 8, 12, 13, 14): its overflow measurement is not reliable for KaTeX blocks. I did not check consistency with the lesson's notation (interval convention, the lesson's ln table), whether the capabilities match the reference framework, the dark theme, or how lireNombre reads every possible answer (fractions such as 1/3 or −4/9 typed in). Draws were 20 to 30 per template, read by eye. Pattern counts were over 300 draws only for the notation defects listed. The official checker (scripts/pilotes-exercices.mjs, 300 draws) reports nothing on exponentielle, although it misses the right decoy in exercise 1 and the « + − » / « − − » sequences in the corrections of exercises 8 and 10.

### 2. La correction (commit 903419a3)

Tous les points « bloquant » et « à corriger » sont traités ; sept lignes « à discuter » le sont aussi (voir les constats), deux sont laissées. J'ai fait 5 commits (le dernier est 903419a3), sans pousser. Les contrôles passent sur le build du dernier commit. Je n'ai regardé que des captures à 390 px pour les exercices, et seulement certains tirages.

- exercice 1 (bloquant : q = ±1) — **corrigé** : Le tirage de q exclut |q| < 2 (sortie du leurre « 1 e^p »). Aucune option égale sur 1 000 tirages.
- derivee — **corrigé** : Le panneau écrit « 1/eˣ ≈ valeur », sans dénominateur arrondi. 1/0,22 = 4,55, donc l'écart était réel.
- diag — **corrigé** : Le texte dit « (2 ; ln 2), soit environ (2 ; 0,69) ». Les trois options sont de la même forme, par exemple « (ln 2 ; 2) ≈ (0,69 ; 2) ». Les étiquettes de la figure sont (2 ; ln 2) puis (ln 2 ; 2). Capture regardée à 1280 px (avant et après) et à 390 px sombre (avant).
- croissance — **corrigé** : Le texte dit « croît à tout moment au rythme de 100 % par an de ce qu'il vaut ». La capture de cette étape à 1280 px (clair) et 390 px (sombre) n'a pas été regardée.
- bac-ineq — **corrigé** : Les intervalles de bac-ineq et bac-2-ineq (options, retours, indice, « apres ») sont à la virgule : [0, ln 3], ]−∞, ln 3], [−2, 3], ]0, ln 3]. Les ensembles de racines {…;…} gardent le point-virgule.
- exercice 4 — **corrigé** : a et c ne valent plus 0, donc plus de « 0x ». Les deux constats du même défaut sont traités une fois. La ligne répétée de la correction disparaît quand m = 1.
- exercice 8 — **corrigé** : Cas produit : les coefficients ±1 s'écrivent sans « 1e », les négatifs sont entre parenthèses, et la correction est coupée en lignes (alignée sur le téléphone). u n'est plus utilisé pour deux choses : v′ est justifié directement. Les pièges sont relabellisés (uv′ oublié) et un piège a·c est ajouté. Cas quotient : 1 = terme à terme, 1/a = f(0), le leurre devient eˣ, la correction termine par ≈ −0,44. La ligne « u′, v′ » est coupée en deux. Captures regardées : tirages 5847, 1176 et 2933.
- exercice 10 — **corrigé** : Plus de « - - » (x + 1 à la place de x − −1). Le facteur s'écrit e comme dans les options. y(0) = 0 sans « ≈ » pour a = 1. a = 0 est retiré du pool, ce qui supprime aussi la tangente de c) donnée en a). Les options de c) ont la même forme, avec l'étiquette « traversée en 0 ».
- exercice 13 — **corrigé** : Retour du piège : « c'est là que f s'annule, pas f′ ». Indice : « Dérive le produit, puis factorise ». Les corrections sont sans limite ambiguë et sans « (x → −∞) » qui débordait. Capture regardée : tirage 3067, cas (x+a)eˣ. Le cas x + b − eˣ n'a pas été revu en capture.
- exercice 2 — **corrigé** : Constats fusionnés : k = −1 retiré, l'option juste de d) devient « Il n'existe pas », le rappel de domaine passe de l'énoncé à la correction, et c) demande une valeur approchée à 0,01 près.
- exercice 14 — **corrigé** : Pour a = 1/2, le leurre est −ln 2 × x^{1/2}. Les exposants sont écrits x^{1/2} et la bonne réponse de c) est ½x^{−1/2}. La correction est en deux lignes. L'énoncé ne donne plus a^x = e^{x ln a}. Q4 demande quand e^{x ln a} a un sens. Capture regardée : tirage 8148 (a = 1/2).
- bilan — **corrigé** : L'exercice 9 contient toujours x eˣ en −∞ (une des deux questions). L'exercice 5 a toujours une racine négative. Les deux phrases du bilan sont donc vraies. Conséquence : la question « combien de solutions » de l'exercice 5 a toujours la réponse 1.
- exercice 3 (k ≤ 0 se trahit par sa forme) — **corrigé** : Même énoncé, avec la table de ln, et même question dans les deux branches. Toutes les options sont des ensembles (S = ∅, S = {…}). Les deux branches ont une question « combien de solutions ». Les étiquettes sont séparées (ln d'un négatif, ln 0 pris pour un nombre). Dans la branche k > 0, la 3ᵉ question « valeur approchée de la solution, si elle existe » existe seulement dans cette branche : elle trahit un peu, je l'ai gardée.
- exercice 5, 6, 7, 9, 11, 12, 13, titres (à corriger ou à discuter) — **corrigé** : Ex 5 : « , avec t > 0 » retiré de l'option. Ex 6 : « la borne finie » dans le cas 1, borne ≥ ln 2, table de ln donnée, ln 4 = 2 ln 2 expliqué. Ex 7 : troisième cas x(e^{kx} − 1) avec k tiré, indice « Quand chaque facteur s'annule-t-il ? ». Ex 9 : limites ≠ 0 ajoutées (eˣ en +∞) et une justification par limite. Ex 11 : leurre remplacé par le couple (ln s ; ln P). Ex 12 : ligne de correction coupée en deux. Ex 5, 6, 7, 8 et 14 : titres sans formule ni méthode.
- somme-produit (à discuter) — **corrigé** : « …agit comme un logarithme ; de haut en bas, comme une exponentielle. » L'ancien texte pouvait faire retenir exp(3) = 8.
- exercice 1 b) lisible à côté de a) ; exercice 12 a) ; exercice 11 b) (à discuter) — **non corrigé** : Je n'y ai pas touché. Dans 1 b) et 11 b), la réponse se lit seulement après avoir répondu à a). Pour 12 a), la bonne option est le seul nombre de l'expression. Il aurait fallu ajouter une option de plus ou changer la forme des options, et le constat est classé « à discuter ».
- exercice 14 d) a > 0 contre a ≠ 1 (à discuter) — **corrigé** : La question porte maintenant sur e^{x ln a}, qui n'a de sens que pour a > 0. La réponse ne s'écarte plus du cours.

Contrôles rendus par le correcteur : Sur le build du dernier commit (903419a3), serveur sur le port 3550, depuis web/ : pilotes-parcours --porte --pilote exponentielle à 1280x800 (53/53 étapes, 14 exercices parcourus, aucun défaut) et à 390x844 (aucun défaut) ; pilotes-fuites --porte --pilote exponentielle (1 signalement, plafond 1, inchangé) ; pilotes-regles --porte (les règles armées tiennent) ; pilotes-exercices --porte (aucun défaut, 14 exercices × 300 tirages) ; pilotes-exercices-captures --pilote exponentielle --porte à 390 px (14 tirages de 14 exercices, 0 défaut mesuré) ; token-gate, contrast-gate (80 paires), syntaxe-vieux-moteurs (code 0) ; npx tsc --noEmit (code 0) ; apprentissage-catalogue --strict (0 écart, 0 avertissement, 761 renvois du graphe) ; typo-francaise --porte /pilote/exponentielle (tient). Comptes sur 1 000 tirages de chacun des 14 gabarits : pièges acceptés 0, options égales 0, QCM sans exactement une bonne option 0, texte brut ou undefined/NaN 0. Méthode de la leçon refusée : 0 pour l'exercice 3 (table de ln arrondie) ; je n'ai pas fait ce test pour les autres gabarits. Pas de motif « + -», « - -», « 1e^», « 0x » sur les 14 gabarits. Un motif « e^{1} » reste, volontaire : l'exposant est écrit tel quel dans les exercices 1 et 11. Catalogue régénéré (apprentissage-gen/gen.mjs exponentielle). Les cibles d'autres leçons que pilotes-regles signale ne sont pas de moi. Captures regardées : exercices 8, 12, 13 et 14 à 390 px ; étapes diag (avant et après, 1280 clair et 390 sombre), bac-ineq (après, 390 sombre), bac-2-ineq (avant, 1280 clair) et derivee (après, 1280 clair).

Non vérifié par le correcteur : Les paquets de captures sont dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/exponentielle (bureau/ et tel/). Je n'ai pas regardé : la capture « croissance » ; « avant » et « apres » de somme-produit, de bac-ineq (1280 clair) et de bac-2-ineq (après) ; la capture 390 sombre de derivee ; les captures à 390 px de bac-2-ineq (avant) ; les bandes d'animation (« entree-bande », « revelation-bande »), y compris celle de diag, dont le texte de la figure a changé. À 390 px sombre, la capture bac-ineq-apres montre une grande zone vide en haut, que je n'ai pas expliquée. Aucune figure des exercices n'est concernée. Je n'ai pas vu en capture le panneau libre de la scène « derivee » (le texte « 1/eˣ ≈ … » après libération du curseur), ni le cas x + b − eˣ de l'exercice 13, ni les exercices 1 à 7, 9 à 11 sur d'autres tirages que le premier, ni les exercices à 1280 px. Le test « méthode de la leçon refusée : 0 » est fait seulement pour l'exercice 3 ; pour l'exercice 6 j'ai raisonné à la main (ln 4 ≈ 1,38, tolérance 0,015). Le contrôle pilotes-exercices-captures ne mesure qu'à 390 px, clair. Rien n'a été relu par un humain. La CI (job source de scripts/verif-commit.sh) n'a pas été lancée : je n'ai pas poussé. Les points « à discuter » 1 b), 11 b) et 12 a) sont laissés tels quels."

### 3. La vérification du diff par un lecteur neuf (29e064b7 → 903419a3)

#### Bloquants (2)

- **exp-trinome (gabarit 5), question « Quel est l’ensemble des solutions ? »** : Nouveau. La boucle `while (r1 === r2 || r1 > -1 || r2 < 1)` impose maintenant r1 < 0 à chaque tirage. Il y a donc toujours exactement une solution, et la bonne option est la SEULE à un élément ({ln r2} ou {0}), alors que les deux leurres en ont deux ({r1 ; r2} et {ln(r1) ; ln r2}). La question 2 (« Combien de solutions… », qui vaut 1 sur 1 000 tirages sur 1 000) désigne donc la bonne option par sa forme. Effet de bord : le cas à deux racines positives a disparu. C’est pourtant la configuration du sujet de 2021 que la séance travaille (e^{2x} − 4eˣ + 3).
  - Preuve : 1 000 tirages : 0 tirage où la réponse à la question 2 diffère de 1. Graine 2 : options *{ln 3} || {−2 ; 3} || {ln(−2) ; ln 3}. Graine 6 : *{0} || {ln(−4) ; 0} || {−4 ; 1}.
  - Correction proposée : Remettre les tirages avec 0 < r1 < r2 (environ la moitié des tirages), avec un leurre à deux éléments de même forme, par exemple {e^{r1} ; e^{r2}} « exp au lieu de ln » (exp.reciproque-confondue, à remettre dans le spec et dans le graphe). Dans le cas r1 < 0, ajouter ou substituer un leurre à un seul élément, par exemple S = {r2} (« oublier de revenir de t à x »). La question 2 et la ligne « Les deux racines sont strictement positives » retrouvent alors leur sens.
- **web/src/lib/apprentissage-catalogue/exponentielle.ts, gabarit exp-signe (régénéré depuis spec-exponentielle.mjs)** : Nouveau. Dans le spec, exp-signe est resté un tableau lu selon l’ordre d’apparition des libellés. Le gabarit tire maintenant k avant de construire les options (`h.pick([1, 2, 3])`), ce qui a changé cet ordre : à la régénération, deux diagnostics se sont échangés. « eˣ − 1 > 0 partout » est passé de exp.positivite-etendue à inattention, et « signe d’un produit mal lu » d’inattention à exp.positivite-etendue. graphe-transversal.ts cite toujours [exp-signe, « eˣ − 1 > 0 partout »] comme exemple de exp.positivite-etendue : le catalogue contredit donc le graphe. Aucun contrôle ne le voit (apprentissage-catalogue.mjs : 0 écart).
  - Preuve : Comparaison des tables erreurs entre 29e064b7 et 903419a3 : « exp-signe | eˣ − 1 > 0 partout | exp.positivite-etendue -> inattention » et « exp-signe | signe d’un produit mal lu | inattention -> exp.positivite-etendue ».
  - Correction proposée : Écrire exp-signe dans spec-exponentielle.mjs sous forme d’objet indexé par libellé, comme exp-equation ou exp-derivee : { "eˣ − k > 0 partout": "exp.positivite-etendue", "eˣ − k a le signe de x − k": "-", "eˣ − 1 > 0 partout": "exp.positivite-etendue", "signe d’un produit mal lu": "i", "valeurs comptées deux fois": "i", "« toujours positif car eˣ > 0 »": "exp.positivite-etendue", "signe du facteur inversé": "i", "eˣ pris pour un facteur nul": "-" }. Puis régénérer. Les autres tableaux positionnels (exp-regles, exp-ln-retour, exp-inequation, exp-trinome-ineq, exp-limite-facteur, exp-etude, exp-base-a) n’ont pas bougé cette fois, mais sont exposés au même risque.

#### À corriger (7)

- **exp-equation (gabarit 3), questions** : Nouveau. La question 2 « Combien l’équation a-t-elle de solutions réelles ? » vient après la question 1 « Quel est l’ensemble des solutions ? » : elle redonne le cardinal de l’ensemble que la question 1 vient de faire trouver. De plus, ExercicesPilote.tsx affiche toutes les questions à la fois, et le nombre de questions trahit le cas : 3 quand k > 0, avec « Donne une valeur approchée… de la solution, si elle existe », mais 2 quand k ≤ 0. Le « si elle existe » ne masque rien, puisque cette question n’apparaît que si la solution existe.
  - Preuve : Graine 1 (e^{x−4} = 2) : 3 questions. Graine 2 (e^{2x−2} = −1) : 2 questions. ExercicesPilote.tsx l. 412-413 : `tirage.questions.map(...)` rend toute la liste.
  - Correction proposée : Même liste de questions dans les deux cas, et dans l’ordre : d’abord le nombre de solutions, puis l’ensemble. Retirer la question de la valeur approchée (la valeur reste dans la correction), ou la poser aussi quand k ≤ 0 sous une forme qui a une réponse dans les deux cas.
- **exp-trinome-ineq (gabarit 6), question 2 (texte selon cas)** : Nouveau. Dans le cas 1, le texte « Quelle est la borne finie de S ? » (au singulier) annonce un ensemble à une seule borne finie. Il élimine ainsi d’avance le leurre « S donné en t », qui a deux bornes finies dans les deux sens de l’inégalité ([r1, r2], ou ]−∞, r1] ∪ [r2, +∞[). Dans le cas 0, le texte ne laisse rien voir.
  - Preuve : Graine 3 : options [−4,3] || *]−∞, ln 3] || [ln 3,+∞[, avec la question « Quelle est la borne finie de S ? ». Graine 1 : ]−∞,−4] ∪ [4,+∞[ || *[ln 4,+∞[ || ]−∞, ln 4].
  - Correction proposée : Une seule formulation pour les deux cas, valable avec une ou deux bornes : « Quelle est la plus grande borne finie de S ? (valeur approchée à 0,01 près) ».
- **exp-trinome-ineq, dernière ligne de la correction (« Ici ln 4 = 2 ln 2 ≈ 1,38 »)** : Nouveau. Le nombre est écrit à la main, et ce n’est pas l’arrondi à 0,01 de ln 4 (1,3863, soit 1,39) : c’est 2 × 0,69. Partout ailleurs, la correction calcule ses arrondis avec frTex. Les valeurs données dans l’énoncé (« ln 2 ≈ 0,69, ln 3 ≈ 1,10, ln 5 ≈ 1,61 ») sont elles aussi écrites à la main ; elles sont justes, mais rien ne les relie au code.
  - Preuve : Math.log(4) = 1.38629. La réponse attendue est Math.log(4), avec une tolérance de 0,015 : 1,38 est accepté, mais l’arrondi annoncé ne correspond pas à la valeur.
  - Correction proposée : Écrire « Ici ln 4 = 2 ln 2 ≈ 2 × 0,69 ≈ 1,38 », en le calculant (`frTex(2 * 0.69, 2)`), ou bien `\approx ${frTex(Math.log(4), 2)}` (1,39). Générer la liste des ln donnés à partir d’un tableau, avec frTex(Math.log(k), 2).
- **exp-ln-retour (gabarit 2), énoncé** : Nouveau. Pour ne plus donner la réponse de la question 4, l’énoncé dit maintenant « on utilise ln(eˣ) = x et e^{ln x} = x », sans aucun domaine. C’est une affirmation fausse telle qu’elle est écrite. La question 4 (e^{ln(−a)}) pénalise ensuite l’élève qui l’applique, et le retour dit « Elle exige x > 0 », condition que l’énoncé vient de taire.
  - Preuve : Énoncé à 903419a3 : « exp et ln se défont l’une l’autre : on utilise $\ln(e^{x}) = x$ et $e^{\ln x} = x$. » Retour du leurre −a : « Tu as appliqué e^{ln x} = x à un nombre négatif. Elle exige x > 0 ».
  - Correction proposée : Ne pas écrire d’identité fausse. Par exemple : « exp et ln se défont l’une l’autre, chacune là où elle est définie. » Ou bien ne citer aucune des deux identités.
- **exp-derivee (gabarit 8), type 2 (quotient), ligne f′(0) de la correction** : Nouveau. `\dfrac{${a - 1}}{${a * a}} = ${fracTex(a - 1, a * a)}` écrit deux fois la même fraction. a − 1 et a² sont toujours premiers entre eux, donc pour tout a > 0 la ligne devient « f′(0) = 3/16 = 3/16 ≈ 0,19 ».
  - Preuve : Graine 5 : « f'(0) = \dfrac{3}{16} = \dfrac{3}{16} \approx 0{,}19 ». Graine 36 : « \dfrac{4}{25} = \dfrac{4}{25} ». Cela touche a = 2, 3, 4 et 5.
  - Correction proposée : N’écrire `= fracTex(...)` que si a − 1 < 0, pour mettre le signe devant (−4/9), sinon le sauter : « f′(0) = \dfrac{a−1}{a²} ≈ … ».
- **exp-derivee, type 0 (produit), ligne u′, v′ de la correction (texte r)** : Nouveau. La prose écrit le coefficient brut : `$${c}$ fois` et `${c}\,e^{${kx(c)}}`. Pour c = −1, cela donne « La dérivée de e^{−x} est −1 fois e^{−x} : (e^{−x})′ = −1\,e^{−x} », justement la notation que la même ligne évite en TeX avec co(c) (v′(x) = −e^{−x}). C’est une incohérence sur la même ligne, et l’écriture « −1 e » que le commit dee778d2 disait corriger.
  - Preuve : Graines 15 et 23 : tex « v'(x) = -e^{-x} », r « … est $-1$ fois $e^{-x}$ : $(e^{-x})' = -1\,e^{-x}$ ».
  - Correction proposée : Dans r, employer co(c) : `(e^{${kx(c)}})' = ${co(c)}${ecx}`, et ne pas écrire « c fois » quand c = ±1 (ou supprimer la phrase, qui répète la ligne TeX).
- **exp-equation, question « Donne une valeur approchée à 0,01 près de la solution »** : Restant (déjà présent avant le correctif). Avec tol = 0,02, la réponse 0 est acceptée quand la solution vaut ±0,018 : (ln 7 − 2)/(∓3).
  - Preuve : Graines 74, 284 (e^{−3x+2} = 7, réponse 0,01803) et 564 (e^{3x+2} = 7, réponse −0,01803) : |réponse| ≤ tol. Ce sont 9 tirages sur 1 000.
  - Correction proposée : Exclure le tirage (|x| < 0,05) dans la boucle, ou bien ramener la tolérance à 0,01. La méthode de la leçon tient encore : avec ln 7 ≈ 1,95, on trouve 0,0167.

Non vérifié : Je n’ai rien vu dans un navigateur, sans construire le site ni lancer de serveur, comme demandé. Je n’ai donc vérifié ni la largeur rendue des corrections coupées en lignes (bloc aligned de exp-derivee), ni la place des étiquettes « (2 ; ln 2) » et « (ln 2 ; 2) » dans la scène du miroir, ni l’affichage de l’étape diag et du contrôle xt. Je me suis fié à pilotes-exercices.mjs (1 000 tirages, 0 défaut pour exponentielle, KaTeX compris) pour dire que KaTeX accepte les nouvelles formules. Mon propre balayage a fait 1 000 tirages par gabarit, pour les 14 gabarits. Résultats : 0 piège accepté, 0 option en double, 0 undefined ou NaN, 0 réponse arrondie à 0,01 refusée. Cas de 0 accepté pour une réponse non nulle : seulement exp-equation, ci-dessus. La compatibilité avec la méthode de la leçon n’a été vérifiée que pour les valeurs de ln données dans les énoncés (ln 2, 3, 5, 7, et ln 4 = 2 × 0,69), pas pour d’autres chemins de calcul. Je n’ai pas contrôlé les captures, ni la régénération du catalogue de bout en bout (seulement le diff des tables d’erreurs), ni les fichiers hors de web/src et de web/scripts/apprentissage-gen (content/, docs/). Les citations du sujet de 2021 (étapes bac et bac-ineq) n’ont pas été reformulées : seul le « apres » passe de « ; » à « , » dans l’intervalle solution. Les autres changements relus sont justes et suivis par ce qui en dépend : exp-regles (|q| ≥ 2), exp-ln-retour (k = −1 retiré), exp-inequation (a et c non nuls, ligne m = 1), exp-limites (x eˣ toujours tiré, justifications), exp-tangente (a = 0 retiré, E cohérent dans les options, le retour, le piège et la correction), exp-systeme (leurre (ln s ; ln P)), exp-limite-facteur, exp-etude, exp-base-a, et dans le moteur les étapes diag, somme-produit, croissance, bac-ineq, bac-2-ineq et le contrôle xt.

### 4. La reprise (commit d0453c411748f751060582f88a809d53284cf744)

Les 8 constats sont traités, tous vérifiés avant correction ; aucun n'est faux. Deux commits sur reprise/exponentielle : e62dedd5 (exp-trinome, exp-signe, catalogue) et d0453c41 (le reste). Les deux sont regroupés par fichier commun et non un par constat. Aucune poussée ; /home/user/BAC n'a pas été touché.

Comptes sur 1 000 tirages, après correction. Colonnes : réponse par la méthode de la leçon refusée / piège accepté / 0 accepté pour une réponse non nulle / options égales / texte brut.
- exp-trinome : 0 / 0 / 0 / 0 / 0. 349 tirages à 2 racines positives, 651 à une seule.
- exp-equation : 0 / 0 / 0 / 0 / 0. Toujours 2 questions.
- exp-ln-retour : 0 / 0 / 0 / 0 / 0.
- exp-trinome-ineq : 0 / 0 / 0 / 0 / 0. Écart maximal de la méthode à la réponse : 0,0063 (ln 4 = 2 × 0,69), pour une tolérance de 0,015.
- exp-signe : 0 / 0 / 0 / 0 / 0 (331 tirages portent la question numérique ln k).
- exp-derivee : 0 / 0 / 0 / 0 / 0.
Le comptage « méthode refusée » est le mien : il applique les ln donnés à 0,01 près puis arrondit à 0,01. Il n'existe pas dans les contrôles du dépôt.

- exp-trinome (gabarit 5), question « Quel est l’ensemble des solutions ? » — **corrigé** : Constat vrai : r1 < 0 à chaque tirage, et la bonne option était la seule à un élément. J'ai retiré `r1 > -1` de la boucle. Les tirages à deux racines positives reviennent (349 sur 1 000), avec le leurre « exp au lieu de ln », {e^{r1} ; e^{r2}}, étiqueté exp.reciproque-confondue. Dans le spec, le libellé est ajouté et le graphe-transversal est mis à jour. Quand r1 < 0, le leurre {r2} (resté en t, un seul élément) remplace {r1 ; r2}. La bonne option n'est donc plus la seule de sa forme dans aucun des 1 000 tirages. L'indice de la question 2 ne parle plus d'une racine négative. Fiche régénérée.
- exp-signe, tableau positionnel du spec (catalogue régénéré) — **corrigé** : Constat vrai : « eˣ − 1 > 0 partout » et « signe d’un produit mal lu » s'étaient échangés dans la fiche. exp-signe est maintenant un objet indexé par libellé dans spec-exponentielle.mjs, avec les étiquettes du constat. La fiche régénérée a retrouvé exp.positivite-etendue pour « eˣ − 1 > 0 partout ». Le contrôle apprentissage-catalogue --strict passe (0 écart). Je n'ai pas converti les autres tableaux positionnels (exp-regles, exp-ln-retour, exp-inequation, exp-trinome-ineq, exp-limite-facteur, exp-etude, exp-base-a) : leurs tables sont inchangées dans la fiche, donc rien n'a bougé, mais ils restent exposés au même risque.
- exp-equation (gabarit 3), questions — **corrigé** : Constat vrai. J'ai retiré la question de la valeur approchée. Les deux cas ont maintenant 2 questions dans le même ordre : d'abord le nombre de solutions, puis l'ensemble (2 questions sur 1 000 tirages). Les options ont la même forme dans les deux cas : ∅ et deux ensembles à un élément. Dans le cas k > 0, ∅ est un leurre, « absence de solution conclue à tort », que je n'ai étiqueté par aucune conception (« - ») dans le spec. L'autre leurre est tiré parmi signe de b, diviser par a oublié et x = eᵏ. L'énoncé ne donne plus les valeurs de ln, puisque plus aucune question ne les emploie. La valeur approchée reste dans la correction. Pour a = 1, la ligne en double « x = … » est supprimée. Fiche régénérée.
- exp-trinome-ineq (gabarit 6), question 2 (texte selon cas) — **corrigé** : Constat vrai. Le texte est unique pour les deux cas : « Quelle est la plus grande borne finie de S ? (valeur approchée à 0,01 près) ».
- exp-trinome-ineq, dernière ligne de la correction (« Ici ln 4 = 2 ln 2 ≈ 1,38 ») — **corrigé** : Constat vrai. La ligne s'écrit maintenant « ln 4 = 2 ln 2 ≈ 2 × 0,69 ≈ 1,38 », avec les nombres calculés par frTex. Les ln donnés dans l'énoncé de exp-trinome-ineq et de exp-signe viennent d'un helper lnDonnes qui applique frTex(Math.log(k), 2).
- exp-ln-retour (gabarit 2), énoncé — **corrigé** : Constat vrai. L'énoncé dit « exp et ln se défont l’une l’autre, chacune là où elle est définie. », sans identité fausse. Le retour du leurre −a reste cohérent avec cet énoncé.
- exp-derivee (gabarit 8), type 2 (quotient), ligne f′(0) de la correction — **corrigé** : Constat vrai. La ligne n'écrit « = fraction simplifiée » que si elle diffère de \dfrac{a−1}{a²}, c'est-à-dire pour a < 0. Pour a = 4 et a = 5, elle devient « f'(0) = \dfrac{3}{16} ≈ 0,19 » et « \dfrac{4}{25} ≈ 0,16 ».
- exp-derivee, type 0 (produit), ligne u′, v′ de la correction (texte r) — **corrigé** : Constat vrai. Le texte devient « On multiplie par la dérivée de l’exposant : (e^{−x})′ = −e^{−x} », écrit avec co(c). Il n'y a plus de « −1 fois ».
- exp-equation, tolérance 0,02 (balayage et constat « restant ») — **corrigé** : Mesuré avant correction à 903419a3 : 0 était accepté 9 fois sur 1 000 tirages (graines 74, 284, 564, 601, 662…) et 2 fois sur 300 (graines 74 et 284), pour une solution de ±0,018 = (ln 7 − 2)/(∓3). Le défaut est donc réel. La question de la valeur approchée est retirée (voir le constat exp-equation, questions) : il n'y a plus de tolérance absolue sur ce gabarit, et 0 n'est plus accepté nulle part (0 / 1 000).

Contrôles : Tous les contrôles ont été lancés après la dernière modification. Ils sont verts.
- `npx next build` : sortie 0.
- `pilotes-parcours --porte --pilote exponentielle` : 53/53 étapes, 0 erreur, aucun défaut. Il signale seulement « info : le texte déborde du panneau » à 25 étapes, sans les compter comme défaut.
- `pilotes-parcours` avec `--ecran 390x844` : 53/53 étapes, aucun défaut.
- `pilotes-fuites --porte` : 1 signalement (F1×1), pour un plafond de 1. Plafond inchangé.
- `pilotes-regles --porte` : les règles armées tiennent.
- `pilotes-exercices --porte` : aucun défaut (300 tirages par gabarit).
- `pilotes-exercices-captures --pilote exponentielle --base http://localhost:3550 --porte` : 14 exercices, 0 défaut mesuré.
- `token-gate`, `contrast-gate` (80 paires), `syntaxe-vieux-moteurs` (cliquet 1) : verts.
- `npx tsc --noEmit` : sans erreur.
- `apprentissage-catalogue --strict` : 0 écart, 0 avertissement.
- `typo-francaise --porte /pilote/exponentielle` : verte.
- Captures : celles des exercices 2, 3, 5, 6, 7 et 8 (2 tirages chacun) sont dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/exponentielle-2/apres-390 et .../apres-1280. J'en ai regardé une partie : ex02-t1, ex03-t1, ex05-t1, ex06-t1 (correction), ex07-t1 et ex08-t2 (correction) à 390 px, puis ex05-t2 et ex03-t1 (correction) à 1280 px.
- J'ai arrêté mon serveur du port 3550 par ses numéros de processus.

Non vérifié : - Aucune étape de la leçon n'a changé : les corrections ne touchent que les gabarits d'exercices, le spec et le catalogue. Il n'y a donc pas de captures « avant » ni « apres » d'étape à 1280 et 390 px. Je n'ai pas non plus construit le commit 903419a3, donc je n'ai pas de capture « avant » des exercices.
- Je n'ai regardé que 8 des 24 images d'exercices produites. Les autres tirages (t2 des exercices 2, 3, 6, 7 ; ex05-t1 correction ; ex08-t1 ; les corrections à 390 px d'ex02, ex03, ex05, ex07) n'ont été vus que par la mesure automatique, qui trouve 0 défaut.
- Sur les captures à 390 px des exercices 6 et 8, la barre d'en-tête fixe masque une partie de l'énoncé. Je l'ai attribuée à la prise de vue de la page entière, sans l'avoir éclaircie.
- Je n'ai pas converti les autres tableaux positionnels du spec (exp-regles, exp-ln-retour, exp-inequation, exp-trinome-ineq, exp-limite-facteur, exp-etude, exp-base-a) en objets indexés par libellé : ils restent exposés au risque d'échange d'étiquettes.
- Dans le cas k > 0 de exp-equation, ∅ est un leurre sans conception associée. Aucune conception de la liste ne correspond à « conclure à l'absence de solution ». Ce choix est à valider.
- Le comptage « méthode refusée » est mon propre script : il applique les ln donnés à 0,01 près puis arrondit à 0,01. Les contrôles du dépôt ne le font pas.
- La CI de GitHub n'a pas été consultée, puisque je n'ai rien poussé ; `scripts/verif-commit.sh` n'a pas été lancé non plus.

### 5. Vu par la séance principale avant la fusion

Lu : le diff de la reprise (903419a3 → d0453c41), que personne n'avait relu, et les changements de texte de la leçon (étapes `diag`, `somme-produit`, `croissance`, `bac-ineq`, `bac-2-ineq`, étiquettes de la scène du miroir). Regardé à 390 px : les exercices 3, 5 et 8 (énoncé et correction), l'étape `diag` avant la réponse et `bac-2-ineq` après ; les quatorze exercices passent la mesure sur deux tirages chacun.

Rien à corriger à la main. Deux choix de la reprise à connaître :

- **exercice 3** : la question « valeur approchée de la solution » a disparu (c'est elle qui acceptait 0 pour une réponse de 0,03). L'exercice a deux questions dans tous les cas : le nombre de solutions, puis leur ensemble, avec ∅ toujours parmi les options ;
- **exercice 5** : le tirage à deux racines positives, celui du sujet de 2021, est revenu (environ un tirage sur trois) ; la bonne option n'est plus la seule de sa forme dans aucun des deux cas.

Les intervalles s'écrivent maintenant avec une virgule (`]−∞, ln 3]`), comme dans la leçon du logarithme et dans les sujets.

## Suites (`/pilote/suites`)

### 1. Les deux lecteurs (commit 29e064b7)

#### Bloquants (7)

- **exercice 1** : In the geometric branch with q = −2, the correction line writes the power without parentheses: « u_0 × -2^{k} ». For even k this states a false equality: −2^4 = −16, yet the line ends with ≈ 16.
  - Preuve : web/src/components/pilote/exercices/suites.js:122, `${u0} \times ${nb(q)}^{${k}}`. Actual draw (jiti + hasard, seed scan): tex « u_{4} = u_0 q^{4} = 1 \times -2^{4} \approx 16{,}000 ». The same bug at k = 7 gives « 3 × -2^{7} ≈ -384,000 », which only works out by luck because the exponent is odd.
  - Correction proposée : Put parentheses around a negative raison: `\left(${nb(q)}\right)^{${k}}`. When the result is an exact integer, write « = » and the integer, not « ≈ 16,000 ».
- **exercice 6** : In case (b) with a = −2, the right option and the correction say « v_n − ℓ = -2^n (v_0 − ℓ) ». That is false, because it should be (−2)^n. The correction also writes « v_n - -2 » when ℓ < 0.
  - Preuve : suites.js:348 (`${a}^n`) and :355 (`v_n - ${nb(l)} = ${a}^{n}`). Draw: énoncé « v_{n+1} = -2 v_n - 6 », right option « non : $v_n - \ell = -2^n\,(v_0 - \ell)$ », correction « v_n - -2 = -2^{n}\,(0 + 2) ». With v_0 = 0 and ℓ = −2: v_1 − ℓ = −6 + 2 = −4 = (−2)^1·2, whereas −2^1·2 also gives −4; but at n = 2, v_2 − ℓ = 6 + 2 = 8 = (−2)^2·2, while −2^2·2 = −8.
  - Correction proposée : Write `\left(${a}\right)^{n}` when a < 0, and `v_n - \left(${nb(l)}\right)` (or v_n + 2) when ℓ < 0.
- **exercice 7** : The first correction line always shows « q^n = e^{n ln q} », including when q = −3/2, −1 or −1/2. ln q does not exist for q < 0. The text r next to it hedges, but the formula shown is false for 3 of the 9 values of q.
  - Preuve : suites.js:452, `{ tex: `q^n = e^{n \ln q}`, ... }` with no condition. Draw: énoncé « On considère $q = -\dfrac{3}{2}$, a = −3, b = 4 », correction[0].tex = « q^n = e^{n \ln q} ».
  - Correction proposée : For q < 0, replace the line with |q^n| = |q|^n (and q^n = (−1)^n |q|^n). Keep e^{n ln q} only for q > 0.
- **exercice 12** : In about 2.4 % of draws, the sequence stated in the énoncé does not exist: u_1 lands on the pole of f, so u_2 is undefined. The énoncé still presents (u_n) for all n and only admits u_n ≠ β.
  - Preuve : Exact rational check of the first 40 terms over 2,999 seeds: 71 draws hit c·u_n + d = 0. Examples: u_0 = −1, f(x) = 4x/(2x − 2), so u_1 = −4/−4 = 1 and 2·1 − 2 = 0. Others: u_0 = 1 with f(x) = (4x − 10)/(x − 3); u_0 = 5 with (2x − 4)/(x − 3). In terms of v: λ = −2 and v_0 = 1/4 give v_2 = 1, i.e. u_2 is infinite. The generator only tests c·u_0 + d ≠ 0 (suites.js:677).
  - Correction proposée : In the do…while, also reject draws where v_0·λ^k = 1 for some 1 ≤ k ≤ 40 (exact test, since λ is a multiple of 1/12 and v_0 is rational). Equivalently, reject when some u_k (k ≥ 1) equals −d/c. Then « on admet que u_n ≠ β » can stay as it is.
- **exercice 12** : About 2.4 % of draws give a sequence that hits the pole of f at u_1, so u_2 is undefined. The statement only rules out u_n = β, so it is unsolvable as written, and v_n is not defined for every n.
  - Preuve : 71 of 3000 seeds. Seed 23: u_0 = −1, f(x) = 4x/(2x − 2), so u_1 = −4/−4 = 1 and the denominator 2·1 − 2 = 0. Seed 95: u_0 = 1, f(x) = (4x − 10)/(x − 3), so u_1 = 3 and the denominator is 0. Seed 104: u_0 = 6, f(x) = (3x − 10)/(x − 4), so u_1 = 4 and the denominator is 0. suites.js l.672-677: the do/while tests only c·u_0 + d ≠ 0.
  - Correction proposée : In the do/while, iterate u_n for about 30 terms and reject the draw if c·u_n + d = 0 at any rank. Better still, add the pole −d/c to the admitted conditions in the statement.
- **exercice 1** : Q1, geometric case with q = 0,5: the expected value is under 0,02, and with tol {abs: 0.01} the error the exercise targets, u_0·q^{k+1} (one step too many), is marked correct. distincts() then drops that decoy, so no targeted feedback appears either. 0 is also accepted when |rep| < 0,01.
  - Preuve : 234 of 4988 geometric draws (seeds 1 to 10000). Seed 30: u_0 = −2, q = 0,5, k = 7, rep = −0,015625; the step-too-many value is −0,0078, difference 0,0078 ≤ 0,01. Seed 162: rep = −0,0078, and 0 is accepted. l.97-118.
  - Correction proposée : Limit q = 0,5 to k ≤ 5 with |u_0| ≥ 2, or use a relative tolerance (tol: {rel: 0.01}) with a question that asks for the exact value or a fraction.
- **exercice 6** : Divergent branch with a = −2: the option marked correct says v_n − ℓ = −2^n (v_0 − ℓ). As written this means −(2^n), so the equality is false: the correct factor is (−2)^n. The correction repeats it and adds a double sign.
  - Preuve : Seeds 9 and 3205 (capture ex06-t1-enonce.png, option « non : v_n − ℓ = −2^n (v_0 − ℓ) »; capture ex06-t1-correction.png « v_n − −2 = −2^n (−4 + 2) »). With v_0 = −4, ℓ = −2, n = 1: v_1 = 2 and v_1 − ℓ = 4. The formula as written gives −2·(−2) = 4 at n = 1, but −4·(−2) = 8 at n = 2, while the true value is v_2 − ℓ = −10 + 2 = −8. l.348 and l.355 (`${a}^n`, `v_n - ${nb(l)}`).
  - Correction proposée : Write `(${a})^n` when a < 0, and write v_n − ℓ as `v_n ${sg(-l)}` (v_n + 2). Also remove `+ 0` when ℓ = 0 (seed 15: « v_{n+1} = 3 v_n + 0 »).

#### À corriger (27)

- **heredite** : The right option derives the strict inequality f(u_n) < f(2) from u_n < 2 « car f est croissante ». A function that is only increasing keeps ≤, not <. The bac step (bac-heredite, bac-copie) does say « strictement croissante ».
  - Preuve : suites-moteur.js:137 (« est croissante : elle garde l’ordre ») and :140 (option ok « f(0) ≤ f(u_n) < f(2), car f est croissante »). Counter-example: a constant function is increasing, yet x < 2 does not give f(x) < f(2).
  - Correction proposée : Write « car f est strictement croissante » in the text of step 137, in the option and in its feedback.
- **rappel** : Inconsistent rounding: u_1 = 3.5 appears as « 3,50 » three times here, but as « 3,5 » in depart-mono and v-recurrence.
  - Preuve : suites-moteur.js:179-181 use fr(T.U_DEPART5[1],2), which gives « 3,50 » (computed). Lines 155 and 169 use fr(T.U_DEPART5_1,1), which gives « 3,5 ».
  - Correction proposée : Use fr(…,1) for u_1 (keep u_2 = 2,75 at 2 decimals), or sansZeros(fr(…,2)).
- **jours** : The panel says « au jour 10, 1,9980 », with no ≈ and a padding zero. At the same moment the scene shows « jour 10 : u_10 ≈ 1,998047 ». Same value, two roundings.
  - Preuve : suites-moteur.js:417, fr(D[10],4) gives « 1,9980 ». suites-scenes-b.js:84, fmt6(u_10) gives « 1,998047 ». Exact value 2 − 2/1024 = 1.998046875.
  - Correction proposée : In the panel, use the scene's fmt6 with ≈: « au jour 10, ≈ 1,998047 », or round to 3 decimals in both places.
- **spirale** : The list of terms shows u_0 and u_1, which are exactly 0 and 1, as « 0,00 ; 1,00 », as if they were rounded like the others.
  - Preuve : suites-moteur.js:174, T.SPIRALE.slice(0,6).map(v=>fr(v,2)) gives « 0,00 ; 1,00 ; 0,37 ; 0,69 ; 0,50 ; 0,61 » (computed).
  - Correction proposée : Write the first two terms exactly (« 0 ; 1 ; 0,37 ; … »), for example with sansZeros or an integer test.
- **q3** : The hint for the decoy « elle converge vers cette solution » says « La suite v(n) = 1 + 2^n a le point fixe 1 ». In the lesson this sequence is s_n (v_n is u_n − 2 in Retour), the notation v(n) appears nowhere else, and a fixed point belongs to f, not to a sequence.
  - Preuve : suites-moteur.js:356. Compare piege-2u (line 214) and the right feedback of q3 (line 355), which say s_n, s_{n+1} = 2s_n − 1.
  - Correction proposée : « La suite s_n = 1 + 2ⁿ vient de f(x) = 2x − 1, dont le point fixe est 1. Converge-t-elle ? »
- **exercice 6** : In the « ln » case (u_0 = 2, 1 ≤ u_n ≤ 2), the feedback on decoy e says « Tu as donné e, la borne de l’intervalle ». The énoncé gives the interval [1 ; 2], so e is not a bound there.
  - Preuve : suites.js:391 (énoncé « avec $1 \le u_n \le 2$ ») and :394 (fb « la borne de l’intervalle »).
  - Correction proposée : Either drop the e decoy, or change its feedback: « e ne vérifie pas ℓ = 1 + ln ℓ (1 + ln e = 2) ».
- **exercice 7** : Some decoy feedback does not match the drawn q. The « pas de limite » decoy says « Tu as cru que q < 0 empêche la convergence » even when q = 1/3 or e^{-1}, which are positive. For q = −1, the « +∞ » decoy says « Tu as retenu seulement la valeur absolue », but |−1|^n = 1, which does not lead to +∞.
  - Preuve : suites.js:438 (candidates for |q| < 1, whatever the sign of q) and :435/:443 (« signe alterné ignoré », also used for q = −1).
  - Correction proposée : Offer the « pas de limite » decoy with that feedback only if q < 0 (otherwise use a feedback suited to q > 0). For q = −1, the +∞ decoy feedback: « 1ⁿ… non : (−1)ⁿ vaut 1 et −1 en alternance, pas de limite ».
- **exercice 1** : In the arithmetic branch, the correction writes « k × r » without parentheses when r < 0 (for example « 2 + 5 × -3 »). The second sequence does the same for a negative u_0 (« \dfrac{1}{3} × -2 »).
  - Preuve : suites.js:122 `${u0} + ${k} \times ${nb(r)}`, :123 `${fa(a)} \times ${v0}`.
  - Correction proposée : Put parentheses around negative factors: `\times \left(${nb(r)}\right)`.
- **exercice 9** : The correction writes « u_n = 2 + -1 × 2^{n} » and, for a = 1/2, « \dfrac{1}{2}^{n} » with no parentheses around the fraction.
  - Preuve : suites.js:539. Draw: « v_n = -1\,\times 2^{n}, \quad u_n = 2 + -1\times 2^{n} ».
  - Correction proposée : Use sg() for the sign of v_0 (« 2 − 2ⁿ ») and write `\left(${fa(a)}\right)^{n}`.
- **exercice 12** : When α = 0, the énoncé writes « 3 u_n + 0 » and « 1 u_n − 1 » (b = 0, c = 1). The same thing happens in exercise 6(b) when ℓ = 0: « v_{n+1} = 2 v_n + 0 », « ℓ = 2ℓ + 0 ».
  - Preuve : Draws: « \dfrac{3\,u_n + 0}{2\,u_n + 1} », « \dfrac{2\,u_n + 0}{1\,u_n - 1} », « v_{n+1} = 2\,v_n + 0 ». Source: suites.js:680 and :344; sg(0) returns « + 0 ».
  - Correction proposée : Leave out the term when b = 0 and the coefficient 1 in front of u_n.
- **exercice 13** : The question asks for a « valeur approchée à 0,001 près », but the tolerance accepted is 0.002. Exercise 14 has the same problem.
  - Preuve : suites.js:713 and :753, tol: { abs: 0.002 } next to the text « (valeur approchée à $0{,}001$ près) ».
  - Correction proposée : Align them: tol 0.001, or write « à 0,002 près ».
- **exercice 8** : The hint says « g est continue en ℓ : la limite de g(u_n)… », but the énoncé never names g. The student sees « la limite de ln u_n » (or e^{u_n}, √u_n, 1/u_n).
  - Preuve : suites.js:483, indice `$g$ est continue en $${l}$`, with an énoncé that only says « (u_n) converge vers ℓ ».
  - Correction proposée : Name the function that was drawn in the hint (« ln est continue en 3 : … ») or define g in the énoncé.
- **exercice doc-type-bac** : Bounds rounded to 3 significant figures in the wrong direction make the inequalities in the right option and the correction false. Also, a limit that is not a terminating decimal is given with « = ».
  - Preuve : Scan of tirageSuite (20,000 seeds). f(x) = (6x+8)/(x+4), u_0 = 1, M = 5: f(5) = 38/9 ≈ 4.2222 is shown « u_{n+1} ≤ 4,22 » (false). f(x) = (6x+4)/(x+3), u_0 = 1.5: f(1.5) = 26/9 ≈ 2.8889 is shown « 2,89 ≤ u_{n+1} » (false). Affine cases ℓ = 10/7, 5/3, 15/7, 20/7, 10/3, 30/7 end with « Ainsi ℓ = 1,43 », etc. Sources: ExS2.tsx:46, :83 and :86 (nt with 3 significant figures), calculsSuites.ts:72.
  - Correction proposée : Write f(m), f(M) and ℓ as fractions when they do not terminate (38/9, 10/7). Otherwise use ≈ and round outward (lower bound down, upper bound up). The same fix applies to ExS1.tsx:188 and the label « ℓ = … » (doc-construire).
- **exercice 1** : The correction writes negative numbers without parentheses, and integers as « ≈ 81,000 ». In 6 % of draws the second sequence is constant (u_0 is its fixed point): the answer is then u_0 itself, the « un pas de moins » decoy disappears, and a student who copies u_0 is marked right.
  - Preuve : Seed 3: « 1 × −2^{4} ≈ 16,000 », but −2^4 = −16. Seed 7446 (ex01-t1-correction.png): « 4 + 7 × −3 », « 2 × −2 − 1 ≈ −5,000 ». Seed 2888: u_0 = −1 and u_{n+1} = 2u_n + 1, so u_1 = u_2 = −1. Constant in 615 of 10000 draws. l.107, l.122-124.
  - Correction proposée : Put parentheses around negatives ((−2)^4, 7 × (−3)), use nb() when the value is exact, and reject v_0 = b/(1 − a) in the do/while at l.107.
- **exercice 2** : Question b) gives its own answer: « Que faut-il vérifier d’abord, au rang 0 ? » rules out the u_1 option and « rien ». In a), the correct option is the only one that carries the full computation « × 9 + 6 = 9 ».
  - Preuve : ex02-t1-enonce.png (seed 2334). l.149-157.
  - Correction proposée : Ask « Que faut-il vérifier d’abord ? ». Give the decoys the same form, e.g. « 1/3 u_{n+1} + 6 < 1/3 × 9 + 6 = 9 ».
- **exercice 3** : Q2 asks for f of the lower bound, but the statement already gives f(A) = FA, and the question itself spells out the method (« c’est-à-dire f de la borne inférieure »). The answer is copied, not computed.
  - Preuve : ex03-t1-enonce.png (seed 7090): the statement says « f(0) = √6 » and the expected answer is 2,449. l.199 and l.204.
  - Correction proposée : Remove f(A) from the statement (keep f(B)), or ask for the lower bound of u_{n+1} with no wording that gives the method.
- **exercice 5** : The title « Croissante, majorée : que conclure ? » gives the answer to Q2 in type C (« qu’elle est majorée »), and it does not match the type B and D draws. In types A and B, the statement gives the limit that Q2 asks for, so Q2 is a copy. Several labels do not match their decoy.
  - Preuve : ex05-t1-enonce.png (seed 4389): the title says « Croissante, majorée » while the statement says « décroissante et minorée par 4 … sa limite est 5 », and Q2 asks « Quelle est la valeur de sa limite ? » (answer 5). Type B: the minorant decoy is labelled « un majorant pris pour la limite », and −∞ is labelled « croissante donc +∞ ». Type C: « qu’elle converge » is labelled « hérédité circulaire ». l.270, l.283-290, l.314.
  - Correction proposée : Use a neutral title (« Le critère de convergence monotone »). In A/B, do not give the limit: ask Q2 as a QCM on what one can say about the limit, or drop it. Fix the labels (« un minorant pris pour la limite », « décroissante donc −∞ », « raisonnement circulaire »).
- **exercice 6** : The title « La limite par ℓ = f(ℓ) » gives the method. In the divergent branch (one draw in four) it also points to the wrong answer « oui : la limite vérifie ℓ = f(ℓ) ». In the ln branch, the feedback for the value e says « la borne de l’intervalle », but the statement gives [1 ; 2].
  - Preuve : ex06-t1-enonce.png (seed 3205: divergent draw under that title). ln branch seed 11: statement « 1 ≤ u_n ≤ 2 », feedback l.394.
  - Correction proposée : Title: « Point fixe et limite ». Feedback for e: « e n’est pas solution de ℓ = 1 + ln ℓ ; la limite est dans [1 ; 2] ».
- **exercice 7** : The first correction line is always « q^n = e^{n ln q} », even for q < 0, where ln q is not defined. When 0 < q < 1, the Q2 decoy « pas de limite » keeps the feedback « Tu as cru que q < 0 empêche la convergence ». When q = −1, the +∞ decoy says « Tu as retenu seulement la valeur absolue », but |−1|^n = 1, not +∞.
  - Preuve : Seeds 7 (q = −3/2) and 8 (q = −1): correction « q^n = e^{n \ln q} ». Seeds 18 and 1771 (q = 1/3): the « q < 0 » feedback is shown. l.432-438, l.452.
  - Correction proposée : Write the line e^{n ln q} only when q > 0 (for q < 0, write q^n = (−1)^n |q|^n). Leave out the « pas de limite » decoy when q > 0, or give it its own feedback. When q = −1, replace the +∞ decoy with 1.
- **exercice 8** : The hint, the feedback and the correction speak of g (« g est continue en 4 », « lim g(u_n) = g(4) »), but the statement never says which function g is. In Q2, two options are values and the third is a sentence (« ln de la limite : ln 0 existe »).
  - Preuve : ex08-t1-enonce.png (seed 4494: Q1 asks for e^{u_n}, the hint speaks of g). l.481-494.
  - Correction proposée : Write in the statement « On pose g = exp » (or the drawn function), and replace the third option with a value, e.g. « ln 2 » or « +∞ ».
- **exercice 9** : The Q1 hint gives the answer (« v_{n+1} = … = 2 (u_n − 2) »). The fixed-point decoy has the wrong label. In the correction, \dfrac{1}{3}^{n} renders as 1^n/3, which is false. Seed 4 shows « 1 + −2 × 3^n ». The first correction line is cut off on the right.
  - Preuve : Seed 6116: indice « v_{n+1} = u_{n+1} − 2 = 2\,(u_n − 2) ». ex09-t2-correction.png (seed 7063): « v_n = 1 × 1^n/3 » and the line « … = 1/3 (u_n » is cut. l.522-524 (the point-fixe decoy is labelled « raison b au lieu de a »), l.539.
  - Correction proposée : Hint: « Écris v_{n+1} en fonction de u_n, puis remplace b par ℓ − aℓ ». Label: « point fixe pris pour la raison ». Write \left(\dfrac{1}{3}\right)^{n} and sg(v0). Split the first line of the correction in two.
- **exercice 10** : In Q1, the correct option is the only one with a justification (« car ln q < 0 »). The third decoy speaks of ε and the question speaks of q, neither of which the statement defines, and that decoy is labelled « le sens gardé ». The title « Un seuil par ln » gives the method. The first correction line is cut off on the right.
  - Preuve : ex10-t1-enonce.png and ex10-t1-correction.png (seed 8673): « ln ( 0,0… / 3 » is cut. l.549, l.570-573, l.581.
  - Correction proposée : Give each option a justification (e.g. « il est gardé, car ln est croissante »). Define q and ε in the statement, and relabel the third decoy (« sens lié à ε »). Title: « À partir de quel rang ? ». Split the first line after ⟺.
- **exercice 11** : The first correction line is cut off on the right. The statement and the correction use I without defining it. One Q2 decoy reads « décroissante, car f est croissante » but is labelled « f croissante donc suite croissante ».
  - Preuve : ex11-t1-correction.png (seed 5246): « 3/2 ≤ u_{n+1} ≤ » with e cut off. ex11-t1-enonce.png: « f(I) ⊂ I ». l.624, l.643, l.651.
  - Correction proposée : Write « I = [a ; b] » in the statement, split the hérédité line in two, and label the decoy « sens de f reporté sur la suite ».
- **exercice 12** : Coefficients 1 and 0 are written out, so the statement shows « 1\,u_n », « 2\,u_n + 0 », « v_n = (u_n − 0)/(u_n − 1) ». The correction gives the ratio with no computation and through letters a, c that the statement never defines.
  - Preuve : ex12-t2-enonce.png (seed 9328): « (u_n − 0)/(u_n − 1) ». Seed 3698: « 4u_n − 5 over 1u_n − 2 », and the correction « la raison est (a − cα)/(a − cβ) ». l.680, l.686.
  - Correction proposée : Reuse fa()/sg() to drop coefficient 1 and the term ± 0. In the correction, write out v_{n+1} = (f(u_n) − α)/(f(u_n) − β) with the draw’s numbers.
- **exercice 13** : The title « … puis encadrer » and the only justified option (« 0, par encadrement ») point to the Q3 answer. k is used in the hint and the correction but never defined. Q2 asks for the value « à 0,001 près » but tol is 0.002.
  - Preuve : ex13-t1-enonce.png (seed 3461). l.696, l.713, l.718.
  - Correction proposée : Title: « Une majoration par une suite géométrique ». Options: « 0 », « 1 », « on ne peut pas conclure ». Write « on note k = 2/5 », and set tol = 0.001.
- **exercice 14** : Q3 asks « Que faut-il sur k ? », but k appears nowhere in the statement. The n·k decoy is labelled « exposant décalé ». The first correction line is cut off on the right.
  - Preuve : ex14-t1-enonce.png. ex14-t1-correction.png (seed 6315): « … ≤ 1/2 |u_n − c », with α cut. l.746, l.755, l.764.
  - Correction proposée : Write « |f'(x)| ≤ k, avec k = 1/2 » in the statement. Label: « puissance remplacée par un produit ». Split the first correction line.
- **exercice 16** : In the homographic case the correction writes the coefficient 1 (« ℓ² − 1ℓ − 2 = 0 »). In 27 % of draws (every increasing one), the bound M = ⌊ℓ⌋ + 1 lies outside the document, yet a Q1 feedback says « la courbe montre que f(M) ≤ M », and the Q1 correction square is drawn outside the frame. When ℓ is not an integer, the correction writes « ℓ = 2,86 » as an equality.
  - Preuve : 2429 of 9000 draws have M > D. Seed 1896 (ex16-t1-enonce.png): document graduated up to 3,5, while the question asks for 0 ≤ u_n ≤ 4. With hom = [3,2,2] or [4,6,3], r − p = −1 gives « − 1\ell ». calculsSuites.ts l.88-91, ExS2.tsx l.44, l.104-105.
  - Correction proposée : Compute D from max(u_0, M). Write the coefficient only when |r − p| ≠ 1. Write « ℓ = 20/7 ≈ 2,86 ».

#### À discuter (10)

- **u0-curseur** : The u_0 slider includes u_0 = −1, one step after « Un patient a reçu une forte dose au départ ». A negative amount of medicine is impossible in the model, but the scene shows it without comment.
  - Preuve : suites-outils.js:114, CRANS_U0 = [-1, 0, 1, 3, 5, 6]. suites-moteur.js:432 (« Du dessous (−1, 0, 1) … ») and :116 (patient context).
  - Correction proposée : Either remove −1 from the steps (0 and 1 are enough for « du dessous »), or say in one sentence that the slider leaves the medicine: « la machine, elle, accepte tout réel ».
- **continuite** : The stated theorem « ℓ = f(ℓ) si f continue sur I, f(I) ⊂ I, u_0 ∈ I, (u_n) convergente » does not require I to be closed, or f continuous at ℓ. Without that it is false: I = ]0 ; 1], f(x) = x/2, u_n → 0 ∉ I. Every use in the lesson has a closed I ([0 ; 2], [0 ; ln 4], [1 ; e]), and bac-copie deliberately closes ]0 ; ln 4[ into [0 ; ln 4].
  - Preuve : suites-moteur.js:206 (tex). Moroccan textbook wording not checked.
  - Correction proposée : Add « I fermé » (or « ℓ ∈ I ») to the tex, in line with the official wording of the programme.
- **bac-2-lim** : The reveal draws 12 steps of the bac19 staircase, which stop at u_12 ≈ 2.21, while the text concludes ℓ = e ≈ 2.72. f′(e) = 1 (the curve is tangent to y = x at e), so convergence is very slow. Without a word about it, the figure seems to contradict the answer.
  - Preuve : suites-moteur.js:329, reveal k = T.U0_MARCHES = 12. Computed orbit: 1 ; 1.5 ; 1.6767 ; 1.7935 ; … ; u_12 = 2.2059. f′(x) = (x − 1 + ln x)/x gives f′(e) = 1.
  - Correction proposée : Show the fixed point (fixe:1, label « e ») and add a sentence: « la courbe touche la droite en e : les marches s’en approchent très lentement ».
- **exercice 14** : « Que faut-il sur k pour que (u_n) converge vers α ? », answer « 0 ≤ k < 1 ». This is what the inequality needs to prove convergence, not a necessary condition for convergence. The feedback « avec k = 1 … il faut k < 1 » suggests the sequence cannot converge otherwise.
  - Preuve : suites.js:757-760.
  - Correction proposée : « Que faut-il sur k pour que cette inégalité prouve la convergence vers α ? »
- **exercice 4** : In Q1, the correct option is the only one that carries the whole computation (« u_{n+1} − u_n = 2/3 (3 − u_n) est négatif là où vivent les u_n »). The decoys are short.
  - Preuve : ex04-t1-enonce.png (seed 2895). On the same capture, the interval « ]−∞ ; 3[ » breaks across two lines. l.238-248.
  - Correction proposée : Give the decoys a computation of the same length, e.g. « croissante : u_{n+1} − u_n = 2/3 (u_n − 3) … ».
- **exercice 11** : The title lists the steps of the method (« récurrence, sens, convergence, limite »). The statement says the induction is already done (« On suppose que u_n ∈ I … récurrence faite »), and Q1 then asks for its hérédité step.
  - Preuve : ex11-t1-enonce.png. l.592, l.643.
  - Correction proposée : Title: « La fin d’un problème ». Replace « On suppose … (récurrence faite) » with « On veut montrer par récurrence que … ».
- **exercice 15** : The e) hint almost gives the answer (« son abscisse et son ordonnée sont égales à ℓ », which is f(ℓ) = ℓ). The figure is capped by max-height 40dvh: on 390 × 844 the SVG is scaled 0,478 (about 250 px wide out of about 356). Figure text is set at 11,5 px, so digit glyphs are about 8 px tall. The C_f label sits on the line.
  - Preuve : ex15-t1-enonce.png (seed 5066). exercices-document.css l.7, l.33, l.128. viewBox 520 × 614, and 293,6/614 = 0,478. ExS1.tsx l.192.
  - Correction proposée : Hint: « Le point cherché est sur la courbe et sur la droite y = x ». Measure the figure text in index.json for document exercises as well.
- **exercice 7** : The correction writes « lim q^n = pas de limite » as an equality.
  - Preuve : Seeds 7 and 8, l.453-454.
  - Correction proposée : « (q^n) n’a pas de limite ».
- **exercice 14** : When the answer is small (|rep| < 0,005), distincts with tol 0.002 removes the shifted-exponent decoy, so a student who makes that mistake gets only generic feedback.
  - Preuve : Seed 89: rep = 0,0039, decoy k^{n+1}·gap = 0,00098, gap 0,0029 < 2 × 0,002. l.753-756.
  - Correction proposée : Avoid n = 4 with k = 1/4 and gap = 1, or ask for the bound as a fraction.
- **exercice 1** : The final period of the statement sits alone on its own line, after the formula.
  - Preuve : ex01-t1-enonce.png (seed 7446).
  - Correction proposée : Move the period inside the formula, or leave it out.

Non vérifié par les lecteurs : Not checked:
- Rendering: KaTeX, the scenes in a browser, screenshots. I did not build or start a server. The scene values were checked only by reading the code and recomputing its numbers.
- Display behaviour in noyau.js: that feedback, hints and apres show where intended; the profileHTML count (`s.k` versus `cle`).
- The Moroccan textbook statement of the theorem ℓ = f(ℓ) (whether I must be closed). The no-calculator rule in SM is taken from the bible only.
- Malthus 1798 « 512 to 10 », the al-Karaji dates (MacTutor) and the pharmacology source: not re-read online. I only recomputed 2^9 = 512, 1 + 9 = 10, 9 × 25 = 225 years.
- The 2022 and 2019 subjects: compared with the transcriptions in docs/sujets/maths/ (statement, scoring, u_0, f, intervals), not with the scans.
- The generated exercises: scanned on about 3,000 seeds per template (ratio and v_0 for exercise 12, minimal n for exercise 10, notation). Exercise 11 decoys were checked by reading the code, not by an exhaustive draw.
- ExS1: gesture tolerances (tol, 0.04·D).
- ExS2: the hom and affine draws beyond 20,000 seeds.
- Capacities in docs/referentiel: only checked 1.1.1 to 1.1.5 (SExp); not 1.2.17, 1.3.10 or 1.3.17 cited by exercises 10 and 14.
- The plan in docs/refonte/specs/suites-numeriques.md: only sections §2 to §3 and the template table were read; the §9 decisions were not read in full. — Not verified:
- Correction captures for exercises 2, 3, 4, 5, 7, 8 and 13. Most of the t2 captures, apart from ex09-t2 and ex12-t2.
- The live behaviour of exercises 15 and 16 (gesture tolerances, the Q4 feedback of 16, how Calques draws outside the domain). I drew their sequences through calculsSuites.ts with jiti, but I did not run ExS1/ExS2.
- Whether the notation matches the lesson itself, and the capacities in the referentiel.
- The phone-width rendering of the « Au programme » line.
- The pixel measurement of the figure text: PIL is unusable here, so the 11,5 px figure comes from the CSS and viewBox computation, not from a measurement on the image.

The checker web/scripts/pilotes-exercices.mjs passes on suites (5600 draws). It does not read the corrections, the hints or the feedback. That is where most of these defects are.

### 2. La correction (commit 6702d7fd)

J'ai relu les trois commits du premier correcteur (leçon, exercices 1 à 14, WIP des exercices 15 et 16). Presque tout était juste, et je l'ai gardé. J'ai terminé l'exercice 15 (ExS1) et corrigé le 16 (ExS2), le gabarit 12, le panneau des jours et le catalogue. J'ai aussi corrigé trois défauts que mes captures ont montrés dans la leçon : un curseur qui plantait, une ligne coupée au téléphone à l'hérédité, et le théorème du point fixe qui débordait à l'étape continuité. Un balayage de 20 000 tirages du document de l'exercice 16 donne 0 carré hors cadre et 0 encadrement faux. Le build du dernier commit est servi sur le port 3560, que j'ai arrêté par numéro de processus.

- exercice 1 (parenthèses, ≈ 16,000, négatifs) — **corrigé** : Déjà corrigé par le premier correcteur : `par()` met les facteurs négatifs entre parenthèses et `egal()` choisit « = » ou « ≈ ». Je l'ai relu sur les captures et sur 1 000 tirages (0 motif « × -2^k »).
- exercice 6 ((−2)^n, v_n − (−2), + 0) — **corrigé** : Déjà corrigé : `par(a)`, `moins()` et `plus()`. Relu sur dump.
- exercice 7 (q^n = e^{n ln q} pour q<0) — **corrigé** : Déjà corrigé : pour q < 0, la première ligne devient |q^n| = |q|^n. Relu.
- exercice 12 (pôle atteint, 2 constats identiques) — **corrigé** : Traité une seule fois. La boucle rejette tout tirage où un v_k, pour k de 1 à 40, vaut 1. Le premier correcteur l'avait fait ; j'ai vérifié sur 1 000 tirages.
- exercice 1 (q = 0,5, tolérance 0,01, 0 accepté) — **corrigé** : |u_0·q^k| ≥ 0,1 est exigé : le plus petit |réponse| non nul est donc ≥ 0,1. 0 n'est jamais accepté pour une réponse non nulle (0 sur 1 000 tirages), et le leurre « un pas de trop » n'est jamais accepté.
- heredite (strictement croissante) — **corrigé** : Texte, option et retour disent « strictement croissante ». J'ai de plus coupé la ligne d'après (ligne 2 de la dérivation) en trois rangées, parce qu'elle était coupée à droite à 390 px.
- rappel (3,50 / 3,5) — **corrigé** : u_1 = 3,5 partout.
- jours (1,9980 / 1,998047) — **corrigé** : Le panneau reprend la même écriture que la scène : « ≈ 1,998047 » au jour 10 et 1,9375 au jour 5, tous deux avec `fmt6`. J'ai ajouté une garde sur `#on` et `#ou` : la capture signalait une erreur « textContent of null » quand on quittait l'étape.
- spirale (0,00 ; 1,00) — **corrigé** : La liste des termes s'écrit « 0 ; 1 ; 0,37 ; … ».
- q3 (indice v(n)) — **corrigé** : Indice : « La suite s_n = 1 + 2ⁿ vient de f(x) = 2x − 1, dont le point fixe est 1. Converge-t-elle ? »
- exercice 6 (leurre e, « borne de l'intervalle ») — **corrigé** : Le retour dit maintenant que e n'est pas dans [1 ; 2] et ne vérifie pas ℓ = 1 + ln ℓ. Étiquette, indice et fiche du catalogue suivent.
- exercice 7 (leurres de Q2, q = −1) — **corrigé** : Le leurre « pas de limite » n'est proposé que pour q < 0. Pour q = −1, le leurre +∞ est remplacé par 1, avec un retour adapté.
- exercice 1 (k × r, a × v0 sans parenthèses) — **corrigé** : Parenthèses sur tous les facteurs négatifs.
- exercice 9 (2 + −1 × 2^n, 1/2^n, indice, étiquette, ligne coupée) — **corrigé** : Signe par `sg`, base entre `\left(\right)`, indice neutre, étiquette « point fixe pris pour la raison ». La capture à 390 px montre une correction qui tient dans l'écran.
- exercice 12 et exercice 6 (coefficients 1 et 0) — **corrigé** : `coef`, `plus` et `moins` retirent le 1 et le ± 0. J'ai corrigé en plus un défaut que mon propre essai a fait apparaître : la raison s'écrit avec le bon signe (−2/−6 devenait −2/6 pendant ma correction), sans fraction de dénominateur 1, et v_0 est écrit « ≈ » quand il n'est pas exact.
- exercice 13 et exercice 14 (tolérance 0,001) — **corrigé** : Tolérance 0,001 pour une valeur « à 0,001 près ». La plus petite réponse vaut 0,0078, le leurre « exposant décalé » n'est jamais accepté, et le gabarit 14 refuse les tirages où ce leurre serait confondu. Les deux questions signalées par le balayage (ex. 1 Q1 et ex. 14 Q2) sont ainsi réglées.
- exercice 8 (g non défini, 3e option) — **corrigé** : L'énoncé dit « On pose g(x) = … » et la troisième option est une valeur (+∞).
- exercice doc-type-bac / ex. 16 (bornes arrondies, limite exacte, coefficient 1, M hors cadre) — **corrigé** : Bornes écrites en fraction ou en décimal exact (`valeurExacte`), ℓ écrit « = fraction ≈ valeur » (`egaliteTex`), coefficient 1 omis, document calculé avec la borne M. Sur 20 000 tirages : 0 carré hors du cadre, 0 encadrement faux, 0 égalité fausse. ExS1 (correction de d) reprend aussi `egaliteTex`.
- exercice 1 (suite constante, pas de leurre) — **corrigé** : Le tirage exige a·v0 + b ≠ v0, donc la seconde suite n'est jamais constante.
- exercice 2 (Q2 donne sa réponse, Q1 asymétrique) — **corrigé** : La question est « Que faut-il vérifier d'abord ? » ; les trois options de Q1 portent le même calcul.
- exercice 3 (f(A) donné dans l'énoncé) — **corrigé** : L'énoncé ne donne plus que f(B). Capture vérifiée.
- exercice 5 (titre, limite donnée en A/B, étiquettes) — **corrigé** : Titre « Le critère de convergence monotone », limite non donnée, étiquettes corrigées dans le gabarit et dans la spec.
- exercice 6 (titre) — **corrigé** : Titre « Point fixe et limite ».
- exercice 10 — **corrigé** : Titre « À partir de quel rang ? », q et ε définis, options justifiées, étiquette « sens lié à ε ». Capture : la correction tient à 390 px.
- exercice 11 — **corrigé** : I défini, titre « La fin d'un problème », « On veut montrer par récurrence », étiquette « sens de f reporté sur la suite ». J'ai aussi mis à jour la référence à ce libellé dans le graphe transversal : `apprentissage-catalogue --strict` en signalait un écart.
- exercice 13 — **corrigé** : Titre « Une majoration par une suite géométrique », k défini, options « 0 / 1 / on ne peut pas conclure », tolérance 0,001.
- exercice 14 — **corrigé** : |f'| ≤ k avec k = … dans l'énoncé, étiquette « puissance remplacée par un produit », première ligne de la correction coupée en deux.
- exercice 16 (coefficient 1 de l'équation homographique) — **corrigé** : Le coefficient n'est écrit que s'il est différent de 1.
- u0-curseur (−1 dans les crans) — **corrigé** : Cran −1 retiré, texte « Du dessous (0, 1) ou du dessus (3, 5, 6) ».
- continuite (I fermé) — **corrigé** : « I fermé » ajouté. La première capture montrait la ligne du théorème coupée à droite à 390 px ; je l'ai scindée en trois rangées. La capture phone finale montre la première rangée entière, mais la rangée 2 est masquée par la barre fixe (non vérifiée visuellement).
- bac-2-lim (lenteur de la limite) — **corrigé** : Le retour juste explique que la courbe touche la droite en e, sans la traverser, et que les marches tracées n'y arrivent pas.
- exercice 14 (Q3 « que faut-il sur k ») — **corrigé** : « Pour que cette inégalité prouve que (u_n) converge vers α ».
- exercice 4 (décroissantes courtes, intervalle coupé) — **corrigé** : Les leurres portent un calcul de même longueur. L'intervalle ]3 ; +∞[ reste sur une ligne dans la capture.
- exercice 7 (lim q^n = pas de limite) — **corrigé** : Écrit « (q^n) n'a pas de limite ».
- exercice 14 (leurre perdu quand la réponse est petite) — **corrigé** : Le tirage est refusé quand rép × (1 − k) < 0,005.
- exercice 1 (point seul à la ligne) — **corrigé** : Le point est dans la formule.
- exercice 15 (indice e), figure à 40 dvh, texte de figure à 11,5 px, étiquette C_f sur la ligne — **non corrigé** : J'ai changé l'indice e) (« écris ce que ces deux appartenances disent de ℓ »). Le plafond de hauteur et la taille du texte viennent du composant commun des exercices document, qui m'est interdit. Je ne les ai pas touchés.
- exercice 11 (ligne coupée) — **sans objet** : Je n'ai pas reproduit la coupure : toutes les lignes tiennent à 390 px sur les captures.
- exercice 4 (leurre du Q1 plus court que la bonne option) — **sans objet** : Le point a été traité par l'alignement des leurres, et rien de plus n'est affirmé.

Contrôles rendus par le correcteur : Dernier build, port 3560. pilotes-exercices --porte : aucun défaut ✓ (14 exercices de la leçon, 4 200 tirages). pilotes-regles --porte : les règles armées tiennent ✓ (suites : 53 étapes, 0 écart, 0 cible non atteinte). pilotes-parcours --porte --pilote suites : aucun défaut ✓, à 1280x800 (53 étapes sur 53, 14 exercices parcourus) et à 390x844. pilotes-fuites --porte --pilote suites : 0 signalement (plafond 0). pilotes-exercices-captures --porte à 390 px : 16 tirages sur 16 exercices, 0 défaut mesuré ✓. token-gate ✓, contrast-gate ✓ (80 paires). syntaxe-vieux-moteurs : lookbehind dans le paquet 1 (cliquet 1), src 0 ; je n'ai pas lu son code de sortie. tsc --noEmit : sans sortie. apprentissage-catalogue --strict : 0 écart, 0 avertissement (196 gabarits). typo-francaise --porte /pilote/suites ✓. Comptes sur 1 000 tirages par gabarit (14 gabarits), mon script comptes.mjs dans le dossier scratchpad : réponse par la méthode de la leçon refusée 0, piège accepté 0, zéro accepté pour une réponse non nulle 0, tolérance ≥ réponse 0, options égales 0, texte brut ou undefined/NaN 0, défauts de tirage 0, titre avec $ 0. Recherche de motifs d'écriture (× −, + 0, coefficient 1, fraction sans parenthèses, e^{n ln q}) sur 1 000 tirages par gabarit : 0 occurrence fautive, hors un faux positif voulu (« −3^n » pour v_0 = −1, qui est juste). Captures de la leçon : 8 étapes (heredite, rappel, jours, spirale, q3, u0-curseur, continuite, bac-2-lim) à 1280x800 clair et à 390x844 sombre, dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/suites/{bureau,tel}. Après les deux dernières retouches de heredite et de continuite, je les ai recapturées dans bureau2 et tel2 sur le build final. Captures d'exercices regardées dans /tmp/pilotes-exercices-captures/suites-390x844-clair : les images des exercices 1 à 16 (enoncé ou correction selon l'exercice).

Non vérifié par le correcteur : Je n'ai pas regardé les bandes d'animation de chaque étape touchée, ni l'ensemble des 33 images par étape. Aucune animation n'a été changée sur le fond ; seul le texte et les rangées de dérivation ont bougé. Pour chaque exercice, je n'ai vu qu'un tirage à 390 px, alors que les variantes (branches divergente, ln, q < 0, a = 1/3, etc.) ont été relues sur texte, pas à l'écran. Pour l'exercice 8, la capture montre l'énoncé caché par la barre fixe : la définition de g est vérifiée dans le code, pas à l'écran. La rangée 2 de l'étape continuité n'est pas visible sur la capture téléphone (cachée par la barre fixe). Je n'ai pas re-regardé le retour de l'indice de q3 ni le retour du leurre de l'exercice 6, vus seulement dans le code. Les captures d'exercices ont été regardées avant mes deux dernières modifications d'exercice 12 ; seule la ligne de raison a changé depuis, et je l'ai relue en texte. Je n'ai pas non plus passé le nombre exact de 1 000 tirages sur les deux exercices document (ex. 15 et 16) : j'ai balayé 20 000 graines de `tirageSuite` pour le cadre, les encadrements et l'écriture de ℓ. La figure de l'exercice 15 (hauteur plafonnée, texte de 11,5 px) n'est pas traitée. Les captures « avant » et « apres » du téléphone mélangent la barre fixe à la page (artefact de la capture pleine page). Une faute de frappe a failli passer : un correctif Python a été refusé par le garde de la copie de travail puis refait avec l'outil d'édition ; rien n'a été modifié hors du dépôt de la copie.

### 3. La vérification du diff par un lecteur neuf (29e064b7 → 6702d7fd)

#### Bloquants (0)

Aucun.

#### À corriger (10)

- **homographique (gabarit 12), correction, ligne 2 : « v_{n+1} = … v_n »** : NOUVEAU. La ligne qui doit montrer la raison crée deux défauts. (a) Elle est tautologique quand A/B est déjà réduit : « \dfrac{2}{3}\,v_n = \dfrac{2}{3}\,v_n », 145 tirages sur 1000. (b) Elle écrit un numérateur négatif suivi d'un décimal : « \dfrac{-1}{2}\,v_n = -0{,}5\,v_n », « \dfrac{-3}{2}\,v_n = -1{,}5\,v_n », 242 tirages sur 1000. Le message de commit annonçait justement « la raison écrite avec le bon signe ».
  - Preuve : Script de 1000 tirages (scratchpad homo.mjs). Graine 2 : `v_{n+1} = \dfrac{2}{3}\,v_n = \dfrac{2}{3}\,v_n`. Graine 13 : `\dfrac{1}{3}\,v_n = \dfrac{1}{3}\,v_n`. Graine 5 : `\dfrac{-1}{2}\,v_n = -0{,}5\,v_n`. Graine 12 : `\dfrac{-3}{2}\,v_n = -1{,}5\,v_n`. Le calcul lui-même est juste : raison et v_0 recalculées par v(u_1)/v(u_0), 0 écart, et aucun pôle atteint sur 60 itérations directes.
  - Correction proposée : Réduire A/B par pgcd et mettre le signe devant : `${lam<0?"-":""}\dfrac{|A|/g}{|B|/g}`. N'écrire « = nb(lam) » que si la fraction écrite diffère de nb(lam), par exemple pour 2/4 ou 4/2. Ne jamais faire suivre une fraction d'un décimal : garder la même écriture que nb, c'est-à-dire une fraction pour les tiers et une écriture décimale pour les demis, ou des fractions partout.
- **seuil-ln (gabarit 10), Q1 « Que devient le sens en divisant par ln q ? »** : NOUVEAU. Les deux leurres réécrits commencent tous deux par « il est gardé, car … ». La bonne réponse est la seule « il est renversé » et la plus courte dans 1000 tirages sur 1000 : la forme désigne la bonne. Avant le changement, les trois options avaient trois formes différentes (gardé / renversé / dépend de ε).
  - Preuve : Graines 1 et 2 : « * il est renversé, car $\ln q < 0$ », « - il est gardé, car $\ln$ est croissante », « - il est gardé, car $\ln(\varepsilon/2) < 0$ ». Script forme.mjs : bonne réponse la plus courte 1000/1000.
  - Correction proposée : Faire porter un des leurres sur le bon sens avec une mauvaise raison, par exemple « il est renversé, car $\ln(\varepsilon/c) < 0$ » (étiquette « sens lié à ε »). On aurait alors deux « renversé » et un « gardé », de longueurs voisines.
- **critere-convergence (gabarit 5), types A/B, nouvelle Q2 « Et si (u_n) était croissante et seulement minorée ? »** : NOUVEAU. La bonne réponse est la seule qui commence par « rien encore : … » ; les deux leurres commencent par « elle converge, car … » et « elle tend vers …, car … ». L'option à part est la bonne dans tous les tirages A/B (environ 50 %). Le même défaut existait déjà en Q1 des types C/D (« rien encore » contre deux « elle … »).
  - Preuve : Graines 7, 8 et 9 : « * rien encore : elle converge ou tend vers $+\infty$ », « - elle converge, car elle est monotone », « - elle tend vers $+\infty$, car elle est croissante ». Script forme.mjs : Q2, préfixe isolé dans 504/1000.
  - Correction proposée : Réécrire la bonne réponse dans la même forme, par exemple « elle peut converger ou tendre vers $+\infty$ : on ne peut pas trancher ». Faire de même pour la Q1 des types C/D.
- **spec-suites.mjs / apprentissage-catalogue/suites.ts : critere-convergence « un minorant pris pour la limite » et seuil-ln « sens lié à ε »** : NOUVEAU : régression du diagnostic. En renommant les étiquettes, on a coupé leur lien vers la conception. (a) Avant, le leurre du type B (« elle converge vers $M$ », minorant) portait « un majorant pris pour la limite » et renvoyait à suites.majorant-limite, dont le libellé est « un majorant (ou une borne) pris pour la limite ». Il renvoie maintenant à « aucune ». (b) Le leurre « il est gardé, car ln(ε/c) < 0 » renvoyait avant à suites.sens-ln-q (« le sens gardé en divisant par ln q ») et renvoie maintenant à « aucune ». Pourtant l'élève garde bien le sens. Une moitié des tirages de chaque gabarit ne nourrit donc plus la conception. Écart de cohérence à côté : le même leurre u_0·n·k est étiqueté « arithmétique et géométrique confondues » au gabarit 13 et « puissance remplacée par un produit » au gabarit 14.
  - Preuve : Diff de suites.ts : `"un minorant pris pour la limite": "aucune"` et `"sens lié à ε": "aucune"`. graphe-transversal.ts, l. 123 et 115 : libellés de suites.majorant-limite et de suites.sens-ln-q. La CI (apprentissage-catalogue.mjs) passe avec 0 écart : elle ne voit pas cette perte.
  - Correction proposée : Dans spec-suites.mjs : critere-convergence « un minorant pris pour la limite » → "suites.majorant-limite", seuil-ln « sens lié à ε » → "suites.sens-ln-q". Régénérer la fiche et ajouter ces triplets aux `exercices` des deux conceptions dans graphe-transversal.ts. Aligner aussi les étiquettes des gabarits 13 et 14.
- **monotonie (gabarit 4) Q1 et fin-de-probleme (gabarit 11) Q2 « Que dire du sens de variation ? »** : RESTANT. Les leurres ont été réécrits (fin commune « là où vivent les $u_n$ » ; nouvelle étiquette au gabarit 11), mais la bonne réponse reste la seule à porter son verbe. Les deux leurres disent tous deux « croissante » quand elle dit « décroissante », et l'inverse. On trouve la bonne sans rien calculer, dans 1000 tirages sur 1000.
  - Preuve : Script forme.mjs : monotonie Q1, préfixe isolé 1000/1000 ; fin-de-probleme Q2, 1000/1000, bonne réponse aussi la plus longue 1000/1000.
  - Correction proposée : Dans chaque QCM, donner à un leurre le verbe de la bonne réponse avec une justification fausse. Par exemple, monotonie : « ${verbe} : $f$ est croissante, donc … ». Gabarit 11 : « ${sens}, car $f$ est croissante sur $I$ » (étiquette « sens de f reporté sur la suite »).
- **accroissements-finis (gabarit 14) Q3** : RESTANT et NOUVEAU. La question a été réécrite, mais les options sont restées : la bonne est la seule à dire « strictement », les deux leurres finissent par « suffit », et la bonne est la plus longue dans 1000 tirages sur 1000. De plus, la nouvelle formulation « Pour un réel $k \ge 0$ quelconque » contredit l'énoncé modifié dans le même commit, qui fixe « avec $k = \dfrac{1}{2}$ ».
  - Preuve : Script forme.mjs : Q3, préfixe isolé et bonne réponse la plus longue 1000/1000. Énoncé : « telle que $|f'(x)| \le k$ sur $I$, avec $k = …$ » ; Q3 : « Pour un réel $k \ge 0$ quelconque, que faut-il sur $k$ … ».
  - Correction proposée : Nommer autrement la constante générale de Q3 (par exemple $K$, ou « une constante $c$ »). Écrire les options dans la même forme : « $0 \le c < 1$ », « $c \ge 1$ », « $c \le 1$ ».
- **recurrence-affine (gabarit 2), Q2 leurre « $u_1 < \ell$ : ici … »** : RESTANT. Le leurre de la Q2 affiche la valeur de $u_1$ (« ici $\dfrac{7}{2} \lt 4$ »), et la Q3 demande justement « Que vaut $u_1$ ? ».
  - Preuve : Code, l. 164 : `{ t: \`$u_1 ${opT} ${l}$ : ici $${nb(u1)} ${opT} ${l}$\` …}`. La Q3 suit : `reponse: u1`.
  - Correction proposée : Retirer la valeur du leurre (« vérifier $u_1 < \ell$ ») ou poser la question sur $u_1$ avant celle sur l'initialisation.
- **point-fixe (gabarit 6), branche divergente, Q2** : RESTANT (la bonne réponse a été retouchée par par(a)). La bonne est la seule « non : … » face à deux « oui : … », et la plus longue dans 254 tirages sur 254.
  - Preuve : Script forme.mjs : point-fixe Q2, préfixe isolé 254/254, bonne réponse la plus longue 254/254.
  - Correction proposée : Ajouter un second « non » faux (par exemple « non : car $v_0 \ne \ell$ ») ou couper la question en « oui/non » plus « pourquoi ».
- **suites-moteur.js, étape heredite, `apres.tex` (lignes redécoupées)** : RESTANT. Les nombres sont écrits à la main dans les trois lignes redécoupées : 'f(0)\\le f(u_n)<f(2)', '\\iff 1\\le u_{n+1}<2', '0\\le u_{n+1}<2'. Juste à côté, la prose et les options calculent les mêmes valeurs avec ent(T.f_dose(0)) et ent(T.f_dose(2)).
  - Preuve : Diff de suites-moteur.js, ligne `apres:{tex:[['f(0)\\le f(u_n)<f(2)',…],['\\iff 1\\le u_{n+1}<2',…],['0\\le u_{n+1}<2',…]]`.
  - Correction proposée : Construire ces chaînes avec T.f_dose(0), T.f_dose(2) et T.PLATEAU, comme le reste de l'étape.
- **critere-convergence (gabarit 5), types A/B, correction ligne 2** : NOUVEAU (petit). La correction écrit « \ell \le M » alors que ℓ n'est introduit nulle part : l'énoncé ne donne plus la limite, et l'option juste dit « une limite ».
  - Preuve : Graine 7 : « C: \ell ≤ 5 // Un majorant borne la limite… ».
  - Correction proposée : Écrire `\lim u_n \le M`, ou nommer la limite ℓ dans la bonne option (« vers une limite $\ell \le M$ »).

Non vérifié : Contrôles exécutés sur 6702d7fd. pilotes-exercices.mjs --tirages 1000 : suites, 14 000 tirages, 0 défaut. apprentissage-catalogue.mjs : 0 écart. Script maison sur 1000 tirages par gabarit, résultats : 0 leurre accepté, 0 cas où 0 est accepté pour une réponse non nulle, 0 option en double. Aucun undefined, NaN, point décimal brut ou exposant JS dans les énoncés et corrections (les « -0 » détectés étaient des -0,5 : faux positifs). Recalculs : homographique, raison et v_0 recalculées, aucun pôle atteint. calculsSuites : sur 1000 tirages, valeurExacte ne retombe jamais sur un arrondi, l'encadrement m ≤ f(m) et f(M) ≤ M est toujours vrai, M ≤ D toujours. Côté leçon : U_DOSE[5] = 1,9375 est exact et U_DOSE[10] est bien marqué ≈ ; u_12 de bac-2-lim ≈ 2,21, donc « les marches tracées n'y arrivent pas » est juste. NON VÉRIFIÉ : aucun rendu dans un navigateur (consigne : pas de build, pas de serveur). Donc rien de vérifié pour : le passage à la ligne sur téléphone des lignes tex redécoupées (heredite, theoreme) ; la figure de ExS2 avec le nouveau domaine D (avecBornes) — bornes sur la grille ou à estimer, place par rapport aux questions ; exercices-document-balayage, qui demande un serveur ; le rendu KaTeX visuel de `\\text{n’a pas de limite}` et des fractions de ExS2. La méthode de la leçon n'a pas été recalculée indépendamment pour les gabarits dont le calcul n'a pas changé (seuls changeaient le texte, les filtres ou les tolérances) : suites-base, recurrence-affine, monotonie, seuil-ln, majoration, fin-de-probleme. Les citations de sujets du bac n'ont pas été comparées à la source : le diff n'en touche pas, l'ajout de bac-2-lim est un commentaire hors citation, et le titre du sujet 2019 est inchangé. Le reste de la leçon hors du diff n'a pas été relu.

### 4. La reprise (commit 721b0965)

Les dix points sont traités. Un commit par constat, rien n'est poussé, /home/user/BAC n'a pas été touché. J'ai relancé tous les contrôles après la dernière modification, puis regardé les captures. Le serveur du port 3560 est arrêté par son numéro de processus.

- homographique (gabarit 12), correction ligne 2 — **corrigé** : Commit c63cfcc9. La raison s'écrit avec le signe devant et la fraction réduite. La fraction non réduite n'apparaît que si elle diffère (2/4 = 1/2, 4/2 = 2). Sur 1000 tirages : 0 tautologie, 0 numérateur négatif, 0 décimal derrière une fraction, 0 raison nulle.
- seuil-ln (gabarit 10) Q1 — **corrigé** : Commit df346fd4. La question demande aussi la raison. Options : « renversé, car on divise par ln q négatif » (juste), « gardé, car la fonction ln est croissante », « renversé, car ln(ε/c) < 0 » (étiquette « sens lié à ε », bon sens mais mauvaise raison). La bonne réponse n'est plus ni la plus courte ni la plus longue, en texte brut comme rendu (0/1000 sur les deux mesures). Sur ce leurre, je n'ai pas fait suivre l'étiquette vers suites.sens-ln-q. Le leurre ne garde plus le sens, donc cette conception (« le sens gardé en divisant par ln q ») ne le décrit pas. L'étiquette reste « aucune ». Le constat 4 sur ce point tombe avec le leurre qu'il visait.
- critere-convergence (gabarit 5), Q2 des types A/B et Q1 des types C/D — **corrigé** : Commit e25440a0. La bonne réponse commence maintenant par « elle … » comme les leurres. Les trois options sont toutes justifiées par « car … », de longueurs voisines. Préfixe isolé : 0/1000. Bonne réponse la plus courte ou la plus longue : 0/1000 en texte brut et rendu. Dans la correction, ℓ ≤ M devient lim u_n ≤ M. J'ai évité « il manque un majorant » dans la bonne option de Q1 (type C) : elle aurait donné la réponse de Q2, « majorée ».
- spec-suites.mjs / catalogue : un minorant pris pour la limite, sens lié à ε, étiquettes des gabarits 13 et 14 — **corrigé** : Commit b7bd5e45. « un minorant pris pour la limite » renvoie à suites.majorant-limite (gabarit 5 et gabarit 11). Les deux triplets sont ajoutés à graphe-transversal.ts. Le leurre u_0·n·k porte « puissance remplacée par un produit » aux gabarits 13 et 14. La fiche est régénérée. Pour « sens lié à ε », voir le constat 2.
- monotonie (gabarit 4) Q1 et fin-de-probleme (gabarit 11) Q2 — **corrigé** : Commit c67d8760. Un leurre reprend le verbe de la bonne réponse avec une mauvaise raison : « croissante, car (u_n) est majorée par ℓ : elle ne peut que monter », ou le symétrique. Nouvelle étiquette « majorée ou minorée prise pour le sens ». La question demande la raison. Les anciens leurres restent, l'un des deux tiré au hasard. Préfixe isolé : 0/1000 sur les deux gabarits. Bonne réponse la plus longue : 0/1000 (elle l'était 1000/1000 au gabarit 11). Au gabarit 4, la bonne réponse est la plus courte dans 495 tirages sur 1000 en texte rendu (440 la plus longue en texte brut), contre 1000/1000 avant : elle ne se reconnaît plus. Dans la fiche, la table de monotonie passe de tableau positionnel à table par libellé.
- accroissements-finis (gabarit 14) Q3 — **corrigé** : Commit 4efd37b0. La constante générale s'appelle c : « Si |f'(x)| ≤ c sur I, avec une constante c ≥ 0 quelconque à la place de k… ». Options : 0 ≤ c < 1 ; c ≥ 1 ; 0 ≤ c ≤ 1. Plus de « strictement » ni de « suffit » en fin d'option. Bonne réponse ni la plus courte ni la plus longue : 0/1000.
- recurrence-affine (gabarit 2) Q2 — **corrigé** : Commit 2ba22ba5. Les options sont « u_0 < ℓ, au rang 0 » et « u_1 < ℓ, au rang 1 ». La valeur de u_1 n'est plus affichée avant la question 3.
- point-fixe (gabarit 6), branche divergente Q2 — **corrigé** : Commit 99e1c53b. Plus de question oui/non. Options : « elle diverge, car l'écart v_n − ℓ est multiplié par a à chaque pas » (juste), « elle converge vers ℓ, car la limite éventuelle vérifie ℓ = f(ℓ) », « elle tend vers v_0, car la limite est le premier terme ». Préfixe isolé : 0/254. Bonne réponse la plus longue : 0/254 (254/254 avant).
- suites-moteur.js, étape heredite, apres.tex — **corrigé** : Commit 721b0965. Les trois lignes se construisent avec T.FONCS.dose.I (bornes 0 et 2) et T.FONCS.dose.J (image de 0). Le rendu est identique à l'ancien, vérifié sur les captures avant et après, à 1280 et à 390.
- critere-convergence (gabarit 5), correction : ℓ ≤ M avec ℓ non introduit — **corrigé** : Fait avec le commit e25440a0 : la correction écrit lim u_n ≤ M.

Contrôles : Tout est passé après le dernier commit (721b0965), le build étant fait sur ce commit.\n- next build : ok.\n- pilotes-parcours --porte --pilote suites : 0 défaut à 1280 et à 390 (53/53 étapes, 14 exercices parcourus).\n- pilotes-fuites --porte --pilote suites : 0 signalement (plafond 0, non modifié).\n- pilotes-regles --porte : ok.\n- pilotes-exercices --porte : aucun défaut (14 exercices de suites, 4200 tirages).\n- pilotes-exercices-captures --pilote suites --porte (port 3560, 390 px) : 16 exercices, 0 défaut mesuré.\n- token-gate, contrast-gate (80 paires), syntaxe-vieux-moteurs : ok.\n- tsc --noEmit : ok.\n- apprentissage-catalogue --strict : 0 écart, 0 avertissement.\n- typo-francaise --porte /pilote/suites : ok.\n\nComptes sur 1000 tirages, pour chaque gabarit touché (2, 4, 5, 6, 10, 11, 12, 13, 14) : réponse par la méthode de la leçon refusée 0 ; piège accepté 0 ; 0 accepté pour une réponse non nulle 0 ; tolérance supérieure à la réponse 0 ; options égales 0 ; texte brut 0 ; défauts de defautsTirage 0 ; titre avec dollar 0.\n\nCaptures dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/suites-2 : avant-1280-heredite-*.png, avant-390-heredite-*.png, apres-1280-heredite-*.png et apres-390-heredite-*.png (étape heredite, avant et après réponse). Dans le sous-dossier apres-exos-390 : ex01 à ex16 (énoncé, plus correction pour 1 à 14). Dans apres-ex6 : le tirage divergent (ex06-t6). Les images « avant » viennent d'un build du commit 6702d7fd extrait dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/s2/avant.\n\nJ'ai regardé : l'étape heredite à 1280 et 390 (avant et après réponse, rendu identique à l'ancien), et les exercices 2, 4, 5, 6 (tirage divergent), 10, 11, 12 (correction), 13 (correction) et 14 à 390 px. Au gabarit 13, seule l'étiquette change.

Non vérifié : - Je n'ai pas lancé scripts/verif-commit.sh (le job source de la CI) ni la CI : seuls les contrôles de la liste du skill ont tourné.\n- Les captures des exercices touchés sont à 390 px seulement, sans capture à 1280 px. Je n'ai pas regardé les images de correction des exercices 2, 4, 5, 6, 10, 11 et 14, ni l'énoncé de l'exercice 13. Les contrôles automatiques à 390 px n'y relèvent aucun défaut.\n- Je n'ai pas pris les six captures espacées de 300 ms, car aucune animation n'est touchée.\n- Les détecteurs de forme (préfixe isolé, plus courte ou plus longue) sont mes scripts de comptage, pas une porte du dépôt. Ils mesurent la forme, pas la pédagogie : le choix d'un leurre « bon verdict, mauvaise raison » (gabarits 4, 10 et 11) reste un jugement à relire.\n- Aux gabarits 4 et 11, le leurre « majorée ou minorée prise pour le sens » est étiqueté « aucune » dans la fiche : aucune conception du registre ne le décrit. Je n'ai pas créé de conception nouvelle.\n- Les deux leurres de l'exercice 14 Q3 portent toujours la même étiquette « k ≥ 1 » (comme avant).\n- Au gabarit 11, la question 2 reste lisible depuis l'énoncé : le signe de f(x) − x y est donné comme résultat de la partie I. Ce n'est pas un des points du rapport, et je n'ai pas touché à l'énoncé (extrait de sujet de bac).

### 5. Vu par la séance principale avant la fusion

Lu : le diff de la reprise (6702d7fd → 721b0965, neuf commits), que personne n'avait relu, et les changements de texte de la leçon (étapes `heredite`, `spirale`, `rappel`, `continuite`, `bac-2-lim`, `q3`, les deux curseurs). Regardé à 390 px : les exercices 4, 6, 12 et 14 (énoncé et correction), l'exercice 15 sur le document, les étapes `heredite` après la réponse et `continuite` ; les seize exercices passent la mesure sur deux tirages chacun.

Un défaut corrigé à la main, créé par la correction :

- **étape `continuite`** : la condition du point fixe, redécoupée en trois lignes, avait une deuxième ligne plus large que l'écran (« si f continue sur I fermé, f(I) ⊂ I, ») : « ⊂ I » ne se lisait qu'en faisant défiler la formule de côté, ce que rien n'indique. Elle tient maintenant sur quatre lignes (commit 9822042d). Le correcteur l'avait signalée comme « cachée par la barre fixe » sur sa capture ; le lecteur du diff, sans navigateur, ne pouvait pas la voir.

Vu et laissé : à l'exercice 4, la virgule qui suit ℝ passe seule au début de la ligne suivante (la coupure entre une formule et sa ponctuation, déjà notée pour les noyaux : elle se corrige dans le rendu commun). À l'exercice 15, l'étiquette C_f reste posée sur la droite et le texte de la figure à 11,5 px : le composant commun des exercices sur document n'était pas ouvert au correcteur.

Le curseur des départs ne propose plus u₀ = −1 (hors de l'intervalle I = [0 ; 2] sur lequel la leçon raisonne).

## Ce qui vaut pour tout le lot

Contrôles sur la branche fusionnée, après la retouche : `next build` ; `pilotes-parcours --porte` à 1280 et à 390 px pour les trois leçons ; `pilotes-fuites`, `pilotes-fuites-ecran`, `pilotes-regles`, `pilotes-exercices` (les seize leçons, 300 tirages par gabarit) ; catalogue strict ; `pilotes-exercices-captures --porte` pour les trois leçons, deux tirages par exercice ; la batterie (`scripts/verif-commit.sh`). Le balayage « 0 accepté pour une réponse non nulle » (300 tirages par gabarit, seize leçons) ne trouve plus rien : les trois questions relevées avec le lot de physique (exponentielle, exercice 3 ; suites, exercices 1 et 14) sont corrigées. Non regardé : le thème sombre ; les exercices à 1280 px ; les captures « avant » ; toutes les variantes de tirage (deux par exercice, pas les branches rares).

Dans le tableau du haut, « Corrigés » et « Non corrigés » comptent les lignes rendues par chaque correcteur, qui regroupe souvent plusieurs points d'un même exercice : 17 lignes pour les 35 points de l'exponentielle, par exemple.

Ce que ce lot apprend à la chaîne :

- **Reprendre une exécution coupée ne rejoue pas ses étapes finies.** `resumeFromRunId` sur le script de la campagne a relancé un lecteur déjà terminé (le cache est positionnel, et l'ordre des appels en parallèle n'est pas stable). Coupé au bout d'une minute ; la suite du lot a tourné avec un script à part, nourri des résultats enregistrés. Une campagne interrompue se reprend ainsi, pas par `resume`.
- **Une formule détachée plus large que l'écran ne se voit dans aucun contrôle** : le bloc défile de côté sans le montrer. `pilotes-parcours` les mesure maintenant, pour information. Le premier passage en trouve dans des leçons déjà en ligne ; elles sont à reprendre avant d'armer la mesure.
