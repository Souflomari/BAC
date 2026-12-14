# Relecture de la leçon ln-fonction (tour 1, commit c970a0d)

Rapport enregistré tel quel (traduit en liste, sans retouche de fond). Chaque point : clé, défaut, preuve, correction proposée.

## Bloquants

1. **retour-carre** — À 1280×800 la page gèle pendant la révélation (hauteur de 25 à 50 cm). Cause : `ln-fonction-outils.js:145-156` (graduations) retombe sur le premier pas, 1e-4, quand aucun pas de PAS ne marque ; appelée par `ln-fonction-scenes-a.js:118` avec nmin 1,5 / nmax 3,6, les pas 1-2-5 laissent un trou (toute étendue entre 7,2·10^k et 7,5·10^k), la boucle tourne alors span/1e-4 fois. Preuve : `/tmp/lecon-ln-fonction/relecture/gel.log`, `4a-captures-1280.txt`, `grad.mjs` (h = 47,953). Correction : ne jamais retomber sur 1e-4 ; prendre le pas dont le nombre est le plus proche de [nmin, nmax] ou passer nmax à 4, et borner la boucle.
2. **course-pari** — Même cause en mode course (`scenes-a.js:149`, ticks 1,5/3,6, lx de 3 à 10^6) : gel de 5,85 s, voire indéfini (trou à 7,2–7,5·10^5). Preuve : `gel2.log`. Correction : même correctif.
3. **exercice 6** — Cas f(x) = (ln x)/x (t = « hor »), le leurre « branche parabolique de direction l'axe des ordonnées » reçoit le retour par défaut (axes inversés, direction Ox), qui oriente vers l'autre leurre. La bonne réponse est l'asymptote horizontale y = 0 (limite finie). Preuve : `exercices/ln-fonction.js` l. 347 et 361. Correction : retour dédié « lim f(x) = 0 est un nombre : la droite y = 0 est asymptote horizontale ; une branche parabolique demande lim f infinie », étiquette « branche parabolique pour une limite finie ».
4. **exercice 1** — Question « Quelle conclusion pour la courbe de f ? » : le leurre « branche parabolique de direction l'axe des abscisses » est vrai (f → ±∞, f(x)/x → 0 en +∞) ; la question ne précise pas le voisinage de x0. Preuve : graines 2, 3, 5, 7, 8, 9, 12, 14, 15, 17, 18 ; l. 80-82. Correction : « Que déduit-on de cette limite pour la courbe de f ? » ; leurre faux (« y = x0 est asymptote horizontale » ou « pas d'asymptote »).
5. **exercice 2** — Sous-gabarit b3, « par quelle expression majore-t-on (ln x)³/x² ? » : les deux leurres sont des majorants vrais pour x ≥ 1 (8√x ≥ 8/√x ; max de (ln x)³·x^(−3/2) = 8e^(−3) ≈ 0,40 < 2). Le retour du leurre 8√x (« oublié de diviser par x² ») est faux : cela donne 8x√x. Preuve : graines 4, 30, 36 ; l. 150-152. Correction : demander ce que donne l'inégalité admise élevée au cube puis divisée par x², ou leurres non majorants ; corriger le retour (diviseur x au lieu de x²).

## À corriger

- **savoir** — « Réussi du premier coup, il te permet de passer le rappel » mais le bouton « Passer à l'énigme » n'apparaît jamais : `majSaut` n'est appelé que dans `CTL.saut.init` (`moteur.js:454-455, 465`), `surSaut` (l. 481-482) ne le rappelle pas (cf. `complexes-2-moteur.js:435-439`). Preuve : `moi/savoir-juste-1280.png`. Correction : `setTimeout(majSaut,0)` après chaque choix et sur keydown.
- **retour-carre** — Étiquette de la ligne pointillée en flottant brut (« 25.002132483847284 cm ») : `scenes-a.js:128` écrit `${yh}`. Correction : `fr(yh, 0)`.
- **retour-carre** — Conclusion « 50 cm : x ≈ 5,2 × 10^{16} km » avec accolades littérales : `lenTxt/sciF` renvoie la syntaxe SVG, `moteur.js:209` l'injecte en HTML. Correction : convertir ^{n} en `<sup>n</sup>` pour le panneau.
- **course-pari** — La jauge rouge sous « ln x / x » se remplit quand le rapport diminue (`scenes-a.js:166`) ; reste pleine en course-preuve et croissances-nom. Correction : largeur 250 × (1 − fraction) ou barre décroissante en échelle log.
- **preuve-tangente** — Courbe ln tracée seulement à partir de x = 0,6 (`lo = LO_DEBUT`, `moteur.js:37, 124, 129`) : l'écart en x = 0,4 (`ECARTS_X`, `outils.js:78`) descend dans le vide ; l'écart 3,21 en x = 6 part du bord haut sans toucher de tangente visible ; en position-pari la courbe s'arrête à (0,6 ; −0,51) alors que la conclusion parle de reculer vers la gauche. Correction : `lo: T.LO_FIN` dans les étapes lntan, et un x pour l'écart de droite dont la tangente reste dans le cadre.
- **mercator** — La série « ln(1 + x) = x − x²/2 + … » est traversée par l'axe des y, de même « (la suite est hors programme) » ; l'étiquette « 1 + x » est barrée par l'axe des x ; au téléphone la série touche « y = t − 1 ». Correction : série à droite de l'axe y ou dans un cadre (`scenes-b.js:168`, x = PL.x0 + 22), étiquette « 1 + x » au-dessus (bas: false).
- **taux-1** — Même lettre x pour l'abscisse (axe 0 à 2) et l'incrément (sous-titre « entre 1 et 1 + x », lectures « x = 0,5 : 0,811 » alors que le point est en 1,5). En mercator, tangente « y = t − 1 » (« y = x − 1 » deux étapes plus tôt), lecture « x = 0,1 : ln 1,1 » (`scenes-b.js:61-76`). Correction : incrément h (« h = 0,5 : 0,811 », « entre 1 et 1 + h ») et axe t en mercator, ou garder y = x − 1.
- **x-ln-x** — Point plein « (0 ; 0) » sur la courbe de x ln x (non définie en 0) et « La courbe de x ln x part de l'origine ». Correction : point creux (`scenes-b.js:90`) ; « tend vers l'origine ».
- **sans-fin** — Étiquettes « (2 ; 0,69) » et « (4 ; 1,39) » traversées par la courbe (`scenes-b.js:284`). Correction : en dessous à droite (bas: true) ou plus haut.
- **etude-solutions** — Après la révélation, abscisses « 1,43 » et « 8,61 » barrées par l'asymptote y = 0 ; l'étiquette « y = 0 » heurte la courbe et « y = 0,25 » au bord droit. Correction : abscisses sous la droite (dy plus grand), étiquette à gauche ou sous la droite (`scenes-b.js:104-106`).
- **bac-2-fin** — À 1280 avant réponse, le panneau a défilé : ligne d'intro disparue, question « Que vaut lim (1 − ln x)²/x ? » coupée en haut. Correction : raccourcir le panneau.
- **bac-2 / bac-2-inf** — « (On peut poser : t = √x) » se coupe avant le deux-points (`moteur.js:341, 350`). Correction : espace fine insécable avant « : » dans les deux énoncés.
- **course-preuve** — Téléphone : exposants de la scène course à 4,1-5,5 px (« 8 × 10⁵ », « 10⁶ », « x = 10⁶ : 1,4 × 10⁻⁵ »), idem colonne de retour-carre (« 50 cm : 5,2 × 10¹⁶ km »). Correction : exposants au plancher de 11 px, ou 1 000 000 / 0,000014 au téléphone.
- **savoir** — Téléphone, toutes étapes : page de 415 px pour un écran de 390 ; le titre ne se replie pas (`.pilote-titre white-space: nowrap`), d'autres leçons surchargent. Correction : dans `ln-fonction.css`, sous `@media (max-width: 639px)` : `.pilote[data-pilote="ln-fonction"] .pilote-titre { white-space: normal; flex-wrap: wrap; min-width: 0; }`.
- **log-nom** — « pKA = −log KA » sans indice (`moteur.js:371`), alors que le glossaire écrit p<i>K</i><sub>A</sub> (l. 428). Correction : pK<sub>A</sub> = −log K<sub>A</sub> (relevé deux fois).
- **course-pari** — Colonne de droite : « x = 10^6 » pour tout x de 10^5 à 10^6 (`scenes-a.js` l. 163), en contradiction avec ln x et le rapport. Correction : notation scientifique `sciF(x,1)` dès x ≥ 10^5, ou `puis(x)`.
- **retour-carre** — « Élever la distance au carré » et « 50 cm : x ≈ 5,2 × 10^16 km » ne valent que pour le nombre de cm ; au carré de 720 049 km on obtient ≈ 5,2 × 10^11. Correction : « élever au carré le nombre de centimètres » (x ≈ 7,2 × 10^10 cm, x² ≈ 5,2 × 10^21 cm) ou l'ajouter à la suite.
- **bac-2-fin** — Le texte cite « le numérateur de 1-a tend vers −2 en 0⁺ » : 1-a n'apparaît jamais à l'écran (ENO23 ne cite que b) et c)) ; le plan (étape 37) exigeait définition, 1-a et 1-b. Correction : citer 1-a mot pour mot dans le panneau avant d'y renvoyer.
- **bac-2-fin** — Indice et retour du leurre « 1 » : « utilise la ligne 2 / la ligne précédente » ; la ligne 2 ne sert pas à calculer (1 − ln x)²/x (`moteur.js` l. 360, 364). Correction : « Développe le carré, puis utilise 1-b : (ln x)²/x → 0, et ln x / x → 0. »
- **mercator** — L'axe horizontal est nommé x, la tangente « y = t − 1 », le point d'abscisse 1,1 « 1 + x » (`scenes-b.js` l. 71-74). Correction : axes t et y pour le jeu merc (`xl: "*t*"`).
- **taux-1** — Même conflit de notation : axe x, points en 1 + x, lectures « x = 0,5 : 0,811 » (`scenes-b.js` l. 60-67). Correction : axe t pour taux1, ou garder h dans les lectures.
- **taux-1** — Première lecture « x = 1,0 : 0,693 » puis « x = 0,5 » : seul zéro final (`outils.js` l. 83 : `fr(h, h >= 0.1 ? 1 : 2)`). Correction : `fr(h, 0)` pour les entiers ou retirer les zéros finaux.
- **x-ln-x** — Idem point plein (0 ; 0) (`scenes-b.js` l. 86-90) et suite `moteur.js` l. 184 ; le contraste avec le bac (où f(0) = 0 est donné) s'efface. Correction : cercle ouvert ou rien, « tend vers l'origine ».
- **log-nom** — Doublon : pKA sans indice (l. 371 contre l. 428).
- **bilan** — Corrections de la copie 2 écrites à la main (« u = 2x + 1 », « 2/(2x + 1) ») alors que copie et q2 viennent de T.Q2 (`moteur.js` l. 45). Correction : construire les deux lignes depuis T.Q2.a et T.Q2.b.
- **exercice 1** — Modes zero et dom : le retour du leurre opposé dit toujours « Tu as oublié que ln x tend vers −∞ près de 0⁺ : le coefficient devant change le signe, pas la direction » ; faux diagnostic quand a < 0, hors sujet quand a > 0 (l. 76). Correction : séparer selon le signe de a.
- **exercice 2** — Cas ln1p avec a < 0 : « \ln(1+-3x) » (replace ne remplace que la première occurrence) ; la correction écrit « \ln(1+(2)x) » et « (2)\times » pour a > 0 (l. 116-117). Correction : replaceAll ou aide 1 ± |a|x.
- **exercice 2** — b3 : retour du leurre 8√x « oublié de diviser par x² » faux (8x√x / x = 8√x) ; étiquette « croissances comparées à l'envers » inadaptée (l. 152). Correction : « Tu as divisé par x au lieu de x² : 8x√x / x² = 8/√x » et étiquette assortie.
- **exercice 4** — Mode u : domaine `x > ${be/al}` : « x > 0.6666666666666666 » etc. (l. 253). Correction : fraction `x > \dfrac{be}{al}` simplifiée quand al divise be.
- **exercice 7** — Cas ax : « f′ est négative sur ]0, 1/a] puis positive » ; f′(1/a) = 0 (l. 398). Correction : « négative sur ]0, 1/a[, nulle en 1/a, positive sur ]1/a, +∞[ ».
- **exercice 7** — a = 1 : « f'(x) = −1/x = (x−1)/x » faux ; « f(\frac{1}{1}) = 1 − ln 1 = 1 + ln 1 » (replace unique) ; k écrit « 0,0 » ou « −1,0 » (graine 1 ; l. 382, 391, 398). Correction : `${a === 1 ? "1" : a}-\dfrac1x`, replaceAll, k sans décimale quand entier.
- **exercice 7** — L'indice de « minimum » donne la réponse (« f(1/a) = 1 − ln(1/a) = 1 + ln a ») (l. 391). Correction : indice de méthode seulement.
- **exercice 7** — Famille (ln x)/x : l'énoncé donne « Le maximum est f(e) = 1/e » (l. 408, 410). Correction : retirer l'énoncé du maximum ; 1/e seulement dans la question sur le nombre de solutions ou la correction.
- **exercice 7** — Étiquettes qui ne correspondent pas à l'erreur (piège ln a, « une solution », « deux solutions » ; retours parlant de « 1/a » sans lettre a) (l. 389, 392, 394-395, 405-406). Correction : « 1 oublié dans f(1/a) », « valeur sous le minimum crue atteinte », « une solution comptée par flèche » ; remplacer « 1/a » par la valeur tirée.
- **exercice 6** — Toutes les questions s'affichent ensemble : la question 2 donne la réponse de la question 1 (« On a lim f(x)/x = 0 / +∞ / 1… ») (l. 361 ; graines 1, 2, 5, 8, 11). Correction : retirer la limite demandée en question 1 ; ne garder que lim f(x) − x pour dir et obl.
- **exercice 6** — Retours qui ne correspondent pas aux leurres (obl : « branche parabolique de direction y = x » ; hor : « axe des ordonnées » ; oy : « asymptote oblique y = x + a » ; question 1 : leurres 0 et 1 étiquetés « lim f(x)/x prise pour lim f ») (l. 343-347, 359, 361). Correction : un retour par couple (bonne réponse, leurre) ; étiquette « axes inversés » pour hor et oy.
- **exercice 2** — Texte mal formé : « ln(1+-2x) », « ln(1+(4)x) », « ln(1+(−2)x) », « 1 − 1·ln x/x » (b = 1), « x^{1} l'emporte » (n = 1), « aX » au lieu de ax (l. 104, 116-117, 124-125). Correction : fonction pour « 1 + ax » et « 1 − |a|x », `AL(b)`, `${xn}`.
- **exercice 2** — Étiquettes b3 fausses (leurre « 8 » : « ∞/∞ lu comme 1 » ; « 8√x » : « croissances comparées à l'envers ») (l. 152, 156). Correction : « coefficient de la majoration pris pour la limite » et « mauvaise puissance de x au dénominateur ».
- **exercice 2** — b2, « Comment s'écrit … en fonction de t ? » : le leurre (ln x / x)² est le seul sans t (l. 136). Correction : leurre en t, p. ex. 4 ln t / t ou 4 (ln t)²/t.
- **exercice 4** — Mode u : borne en flottant brut ; la correction ne traite pas la question 2 (ln par rapport à y = x − 1) ; en mode ln elle ne justifie pas (l. 253, 258). Correction : fraction ; ajouter l'étude de g(x) = x − 1 − ln x (minimum g(1) = 0).
- **exercice 5** — La bonne conclusion se lit dans l'énoncé (« On veut prouver que ln x ≥ (x−1)/x », « k(x) ≤ 0 sur ]0, 1] ») (l. 290, 296-298, 306, 312-314). Correction : porter la question sur le raisonnement (h(1) minimum / maximum ; pourquoi k(x) ≤ k(1)).
- **exercice 5** — Étiquettes et retours discordants (morc : « x > 0 étendu à x − 1 » vs retour sur k′ ; quot : retour de « 1/x − 1 » incompréhensible ; « inattention » absent de la liste erreurs) (l. 277-278, 293-294, 309). Correction : « signe de k pris pour celui de k′ », « Tu as dérivé (x−1)/x comme 1 : sa dérivée est 1/x² », étiquettes réelles.
- **exercice 1** — Le retour du leurre opposé se trompe d'erreur une fois sur deux ; étiquettes absentes de la liste erreurs ; en question 2, le leurre « branche parabolique » porte « asymptotes verticale et horizontale confondues » (l. 55, 59, 63, 76, 82). Correction : retour et étiquette selon le signe de a.

## À discuter

- **feuille-pari** — La formule ln(2ⁿ) = n ln 2 est dans le panneau avant le pari (`moteur.js:88`). Correction : la retirer.
- **position-pari** — Avant le pari, l'argument est écrit (« Elle vaut 1 en x = 1, plus de 1 avant, moins de 1 après »). Correction : ne garder que « Tu connais la pente de ln en chaque point ».
- **tableau-ln** — Tableaux de variation (TAB_LN, TAB_F, `moteur.js:70-71`) : −∞ sous x = 0 sans double barre. Correction : double barre (à confirmer par les relecteurs sciences).
- **sav-rappel** — x italique et x romain alternent dans la leçon (sav-rappel, tangente1, position-pari, croissances-nom, branche). Correction : `x_` / `I()`.
- **q1** — Téléphone : trois copies du bilan et « Ce que tu as compris » à 11,1-11,7 px. Correction : agrandir t-big2 (cf. `complexes.css:64-68`).
- **bac-2-fin** — La scène dit « question 1-c » alors que la limite en +∞ relève de 1-d. Correction : montrer l'énoncé 1-d avant la question.
- **bac-lim** — La bonne option est la seule qui soit une démarche ; le leurre « conclure : +∞ − ∞ = 0 » est contredit par la ligne 1. Correction : leurres en fausses démarches.
- **bac-2** — Le plan citait définition, 1-a et 1-b ; la leçon ne cite que b). Correction : rétablir 1-a ou retirer toute référence.
- **habille** — Retour du leurre « 1 » correct mais difficile à lire (`moteur.js:150`). Correction : « Le taux ln(1 + X)/X → 1 demande X = 3x en bas : il manque un facteur 3. »
- **exercice 3** — lin et quad : u'/u est la combinaison exacte des leurres 1/u et u'. Correction : leurre de même forme (fraction) mais faux, ou réponse numérique f'(x0).
- **exercice 3** — Leurre rat étiqueté « inattention » (l. 201). Correction : « signe moins perdu entre ln(x+a) et ln(x+b) ».
- **exercice 8** — Mode inéquation : la question sur la borne n'est qu'une addition (l. 442-454). Correction : indice de méthode ou ordre inversé.
- **exercice 2** — Leurre 1/a écrit `\dfrac{-1}{2}` quand a < 0 (l. 116). Correction : `-\dfrac{1}{${-a}}`.

## Ce qui n'a pas été vérifié

Écran : tally 2 bloquants, 15 à corriger, 7 à discuter. Deux constats des contrôles de fuites du pack, confirmés à l'écran et conservés ci-dessus (course-pari/course-preuve : jauge héritée ; position-pari : « y = x − 1 » hérité, une donnée et non une fuite). Non vérifié : les 8 exercices (page exercices jamais ouverte) ; thème sombre à 1280 et clair à 390 ; deuxième essai et révélation après deux erreurs à 390 ; le bouton « Montre-moi » après 20 s et le curseur manœuvré à la main en feuille-curseur (la capture 04 montre 5 cm avec Suivant actif, inexpliqué) ; à 1280 les bandes des étapes 21 à 46 hors captures examinées ; retour-carre répondu pour de vrai après le gel ; si le gel survient dans d'autres navigateurs ; la voix, les fenêtres du glossaire, « Recommencer », la reprise, le saut FILIÈRE SM de log-nom ; les 25 étapes signalées « texte qui déborde » (seule bac-2-fin confirmée). Sciences et exercices laissés aux autres relecteurs.

Science : non vérifié — aucun rendu navigateur (KaTeX, insec(), images intermédiaires d'animation) ; le vérificateur d'exercices non lancé, 400 tirages des exercices 2 et 4 échantillonnés avec un h maison, autres gabarits recalculés à la main ; citations du bac (2021, 2023, 2020 ex. 3) comparées aux transcriptions `docs/sujets/maths/*.md` seulement ; Mercator 1668 et la distance Terre-Lune 384 400 km non vérifiés ; codes de capacité vérifiés pour les ids listés ; étiquettes d'erreur des exercices non relues une à une ; correspondance q3 → exercice 2 non jugée.

Exercices : non vérifié — rendu KaTeX et mise en page (le vérificateur `--tirages 500` ne signale rien sur 4000 tirages) ; concordance de notation avec les scènes ; renvois « bac 2019 3-a », « 2021 6-b », « 2020 N », « 2023 N » ; capacités citées ; classement en niveaux ; affichage des étiquettes dans le bilan (`ExercicesPilote.tsx` l. 361-385). Tirages lus : 20 à 40 par gabarit, 2 à 5 graines lues en entier ; balayage automatique de 2000 graines (« +- », décimales à point, \frac{1}{1}, x^{1}, (n)x, 0{,}0), sans la chaîne « 1\frac ».

## Vérification, tour 1

Corrigés (vus à l'écran à 390×844 ; 1280×800 pour ln-u) :

- **ln-u, ln-u-signe, ln-u-nom** : `exposantsTel` ne multiplie plus le décalage de l'exposant des titres (T et S) ; le titre ne touche plus le sous-titre, le signalement « 7 px » du parcours à 390 px a disparu.
- **course-pari, course-preuve, croissances-nom, retour-carre** : le relèvement d'un exposant agrandi est borné à 0,3 de la taille réelle (11 px) ; les exposants des graduations ne barrent plus l'axe.
- **exercice 7, a = 1** : retour propre pour le piège v = 0 (« tu as pris ln 1 pour le minimum ») et correction « f(1) = 1 − ln 1 = 1 ».
- **exercice 5** : en `morc`, la question 2 demande ce que donne la monotonie (trois inégalités) sans écrire la conclusion ; en `quot` et `morc`, « On veut prouver que … » est retiré de l'énoncé (« Étudie le signe de … »).
- **À discuter, lisibles avant leur question** : habille (X en italique dans le retour), tangente1 et croissances-nom (x, a, f en italique), course-preuve (xCol écrit 10⁶ quand x = 10⁶).

Non traités : erreur console NaN/Infinity de course-pari (origine non établie), tableau-ln (double barre en 0, à confirmer par la relecture sciences), bac-2-fin / bac-lim (titre « 1-c », option démarche), l'indice de bac-2-fin (aucune chaîne romaine trouvée : « (ln x)²/x » y est déjà en x_).

## Vérification, tour 2 (commit 0dfa54a), puis correction par la séance (4c39337)

Vérifié dans le navigateur à 1280×800 et 390×844, en mouvement (20 étapes autour des changements, mauvaises
réponses données sur six questions, second essai et révélation).

**Bloquants : 0.**

**À corriger : 1, corrigé en 4c39337.** Au téléphone, la borne posée sur la montée des exposants
(`ln-fonction-outils.js`, `regle()`) laissait la redescente non bornée : le texte après chaque exposant retombait
de 1,3 px sous sa ligne de base, en escalier (mercator, fin ligne 4, retour-carre, course-preuve, croissances-nom).
Correction : un seul facteur par texte, min(k, HAUT / montée maximale), appliqué à tous les décalages. Mesuré au
DOM à 390 px : le texte après l'exposant revient à la ligne de base (mercator 154,1 / 154,1 ; fin 285,6 / 285,6 ;
retour-carre 252 / 252 ; course-preuve 277,3 / 277,3) ; capture de mercator après la réponse regardée.

**À discuter, laissés en l'état :**
- graduations de l'axe des x au téléphone (retour-carre, course-preuve) : l'exposant touche le trait de l'axe ;
  proposition : descendre les étiquettes `.t-tick` de 3 à 4 unités au téléphone ;
- sous-titre de ln-u : l'exposant de x² à pleine taille ne monte que de 2,6 px (« x2 » presque sur la ligne) ;
- course-pari → course-preuve : erreurs console « Infinity » / « NaN » (`ln-fonction-scenes-a.js` l. 145-167,
  `10 ** p.lx` sans garde), rien de visible ;
- italiques restantes en romain : bilan de fin, indices l. 108, 320, 354-355, option l. 396, bac-2-fin l. 358, 360 ;
- exercice 5 (mode morc) : le leurre « k est constante » reçoit un retour qui répond à une autre option ;
- tableau-ln (−∞ sous x = 0 sans double barre), introduction de bac-2-fin, bac-lim : non traités.

**Non vérifié :** thème sombre ; page d'exercices au navigateur (sauf exercices 5 et 7 à 390 px), modes morc et
quot de l'exercice 5 vus seulement par tirage node ; parcours du dépôt à 1280 ; « Montre-moi », voix, glossaire,
reprise, curseur au toucher ; étapes éloignées des changements.
