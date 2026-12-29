# Relecture de la leçon /pilote/primitives (tour 1)

Rapport enregistré tel quel (mis en forme) : trois listes, puis ce qui n'a pas été vérifié. Chaque point porte sa clé (étape ou exercice), le défaut, la correction proposée et la preuve citée par le relecteur. Les exercices sont dans `web/src/components/pilote/exercices/primitives.js`.

Bilan du relecteur : 2 bloquants, 36 points à corriger, 17 à discuter.

## Bloquants

1. **bac** — Les options trahissent la réponse. La bonne option est la plus longue (58 caractères, contre 48 et 51). C'est aussi la seule dont la justification reprend la donnée admise juste au-dessus : la question 2, eˣ − x > 0, et la figure où (C_u) est tracée au-dessus de (C_v). Le leurre « ∫₀¹ (x − eˣ) dx, car x vient avant eˣ » se disqualifie lui-même, puisque personne ne raisonne par l'ordre d'écriture (même cas que l'exemple q3 de dipole-rl-1). On peut donc choisir par élimination, sans poser « dessus moins dessous ».
   - Correction : donner aux trois options des justifications de même forme et de même longueur (par exemple « car eˣ − x > 0 » pour l'une, « car x − eˣ < 0 » ou « car la région est sous (C_u) » pour les autres), et ne garder que des leurres qui attrapent une erreur réelle.
   - Preuve : primitives-moteur.js:333-335 ; captures-1280/34-bac-avant.png ; longueurs relevées dans captures-1280/index.json.

2. **retour-segment** — Le texte montré après la réponse dit que le segment vertical en x = 1/2 mesure « 1/2 − 1/4 = 1/8 ». Il mesure 1/4, et la phrase suivante dit « deux triangles de base 1/4 » : l'écran se contredit.
   - Preuve : primitives-moteur.js l.320 : `mesure 1/2 − 1/4 = ${FR(T.M_ARCH.vert*0.5)}`. M_ARCH.vert = 0.5 − 0.25 = 0.25, donc vert*0.5 = 0.125 ; fracTxt(T.M_ARCH.vert*0.5) donne « 1/8 », fracTxt(T.M_ARCH.vert) donne « 1/4 ».
   - Correction : écrire `${FR(T.M_ARCH.vert)}` (1/4). Le ×0,5 appartient à l'aire d'un demi-triangle, pas à la longueur du segment.

## À corriger

3. **positivite** — La bonne option « négatif ou nul : F(1) − F(3) = −(F(3) − F(1)) » sort du panneau et est coupée à droite : on lit « −(F(3) − F( ». La formule fait 106 % de la largeur du panneau à 1280 px et 117 % à 390 px. C'est aussi la plus longue des trois options (40 caractères contre 30 et 35), et la seule qui porte le calcul.
   - Correction : raccourcir les trois options à la même forme (« négatif ou nul », « positif ou nul », « nul ») et déplacer le calcul F(1) − F(3) dans la rétroaction.
   - Preuve : primitives-moteur.js:262 ; captures-1280/26-positivite-avant.png ; relecture/tel-26-positivite-bas.png ; 1a-parcours.txt et 1b-parcours-390.txt (défaut de la porte, étape 26).

4. **archimede-pari** — Dans le repère d'Archimède, les graduations de l'axe des abscisses (0 ; 0,5 ; 1,0) sont presque invisibles, d'un gris très pâle, alors que celles des ordonnées se lisent. Cause : la fenêtre arch (largeur 1,3, tmx: 6) supprime le pas 0,2 et ne garde le pas 0,5 qu'avec une opacité d'environ 0,17. Même défaut à archimede-curseur et à retour-segment.
   - Correction : dans FEN.arch, retirer tmx: 6 ou l'augmenter pour garder le pas 0,2, ou forcer une opacité de 1 sur l'axe x de cette fenêtre.
   - Preuve : primitives-outils.js:274 ; primitives-scenes-a.js:72 ; relecture/crop-02-axe.png ; captures-1280/03-archimede-curseur-entree.png ; 32-retour-segment-avant.png.

5. **verifier** — À la révélation, l'étiquette rouge « H » vient se poser exactement à la place de l'étiquette « h » de la courbe noire, en (693 ; 398) px. Elle la recouvre : la courbe h n'a plus de nom, et le « H » se lit sous la courbe noire, comme s'il la désignait.
   - Correction : placer « H » contre la courbe rouge, par exemple en x = 2 avec dy positif, et garder « h » visible au-dessus de la courbe noire.
   - Preuve : primitives-scenes-a.js:195 ; captures-1280/07-verifier-avant.png contre 07-verifier-apres.png ; relecture/1280-07-verifier-3revele.png.

6. **inverse-carre** — La lecture « pente de F = hauteur de f » ne montre rien. Le point de tangence est en x = 3,5, où f vaut 0,08 : la tangente se confond avec la courbe rouge et le pointillé de hauteur ne mesure que 2 px. De plus la courbe 1/x² traverse l'étiquette (le mot « pente »). La même figure reste affichée à table-nom.
   - Correction : mettre le second point de tangence vers x = 1 (CAS.inv2.tg[1]) pour que la pente et la hauteur, proches de 1, se voient, et descendre l'étiquette hors de la courbe.
   - Preuve : primitives-outils.js:126 ; relecture/crop-12-label.png ; crop-12-tg.png ; captures-1280/12-inverse-carre-apres.png ; 13-table-nom-entree.png.

7. **table-nom** — Les lignes du tableau des primitives usuelles se touchent : le x de 1/x touche le 1 de 1/√x, et √x touche eˣ. Le tableau de formules-nom a le même défaut (u′/u² touche u′/u, qui touche u′/√u). À 1280 px comme à 390 px.
   - Correction : espacer les lignes des deux tableaux (`\renewcommand{\arraystretch}{1.6}` ou `\\[6pt]` entre les lignes).
   - Preuve : primitives-moteur.js:165 et 177 ; relecture/crop-13-table.png ; captures-1280/15-formules-nom-entree.png ; relecture/tel-13-table-nom-bas.png.

8. **rappel** — La question porte sur F(x) = x³ − x, mais la figure montre y = x² et y = x³/3, titrée « y = x² et y = x³/3 sur ℝ ». Elle n'a rien à voir avec la question, et l'élève peut croire que f = x².
   - Correction : tracer f = 3x² − 1 et F = x³ − x, ou une scène sans repère, comme pour linéarité.
   - Preuve : primitives-moteur.js:194 ; captures-1280/18-rappel-avant.png.

9. **ordre** — Les deux courbes n'ont pas d'étiquette (x² en noir, x³ en rouge) : le titre « L'ordre, sur [0 ; 1] » ne dit pas laquelle est laquelle. Quand on les identifie, la figure montre x³ sous x² avant la question, ce qui contredit à l'écran le leurre « ≥, car x³ ≥ x² » avant qu'on le choisisse (exemple 11).
   - Correction : étiqueter les deux courbes, et ne montrer la courbe x³ (c2) qu'à la révélation, ou retirer le leurre que la figure contredit.
   - Preuve : primitives-scenes-a.js:244-250 ; primitives-moteur.js:266-272 ; captures-1280/27-ordre-avant.png.

10. **bac-2** — Aux étapes bac-2 et bac-2-calc, la scène est un repère vide : des axes gradués, aucune courbe, sous le titre « Bac 2020, session normale ». La courbe de g n'apparaît qu'à la révélation de bac-2-fin.
    - Correction : afficher la courbe g (c1) dès bac-2, ou remplacer ce repère vide par une scène qui sert la question (l'énoncé, ou G = uv).
    - Preuve : primitives-moteur.js:348 et 357 (set: Z('bac20') sans c1) ; captures-1280/36-bac-2-avant.png ; 37-bac-2-calc-avant.png.

11. **bac-2-fin** — L'écran montre trois lignes de copie sans numéro. Leurs justifications disent « Ligne 4. » et « Ligne 5. », la question demande « La ligne 6 ? », et la rétroaction du leurre G(4) renvoie à « la ligne 5 ». L'élève ne voit aucune numérotation.
    - Correction : numéroter les lignes à l'écran, ou remplacer « Ligne 4/5/6 » par « la ligne de G(4) », « la ligne de G(1) », « la conclusion ».
    - Preuve : primitives-moteur.js:372-377 ; captures-1280/38-bac-2-fin-avant.png ; relecture/tel-38-bac-2-fin.png.

12. **bac-calc** — Dans la suite qui renvoie au Bac SM 2019, le texte affiche en clair « l'aire est −∫₀^α f », avec l'accent circonflexe brut. Dans la justification de la ligne 1, « (𝒞u) » et « (𝒞v) » ont l'indice écrit sur la ligne, alors que la figure et l'énoncé écrivent C avec u et v en indice.
    - Correction : écrire −∫₀^α f en KaTeX (m(R`-\int_0^{\alpha} f`, …)) et (𝒞_u), (𝒞_v) avec l'indice.
    - Preuve : primitives-moteur.js:347 et 339 ; captures-1280/35-bac-calc-apres.png ; relecture/crop-35-C.png.

13. **aire-ua** — Dans la scène, « ‖i‖ » et « ‖j‖ » s'affichent mal. Dans le sous-titre, les doubles barres se réduisent à de simples traits : on lit « IiI = 2 cm ». Dans les cotes, elles sont collées à la lettre. La scène n'a pas de flèche de vecteur, alors que le panneau écrit ‖ı⃗‖ avec flèche. Même rendu à q3 (copie 3) et au bilan de fin (« ‖i‖ × ‖j‖ »).
    - Correction : rendre la norme en KaTeX dans la scène (`\|\vec{\imath}\|`), ou insérer une espace fine entre les barres et la lettre, et écrire la même notation dans la scène et dans le panneau.
    - Preuve : primitives-scenes-a.js:269 et 275 ; relecture/crop-28-sous.png ; crop-28-cotes.png ; captures-1280/43-q3-avant.png ; 44-fin-entree.png.

14. **aire-signe** — Après deux erreurs, la révélation affiche « La réponse : 2 u.a.. », avec deux points. Le noyau ajoute un point après le texte de l'option, qui finit déjà par « u.a. ». entre-courbes produit le même doublon (« 1/4 u.a.. »).
    - Correction : dans noyau.js:292, n'ajouter le point que si le texte de l'option ne finit pas déjà par un point.
    - Preuve : web/src/components/pilote/noyau.js:292 ; relecture/1280-29-aire-signe-3revele.png.

15. **signe-integrale** — Des intervalles et des égalités sont coupés en fin de ligne. Ici « Sur [0 ; » en fin de ligne, puis « 1], f ≤ 0 ». À famille-nom, « (G − » puis « F)′ = 0 ». À entre-courbes, « x = » puis « b ». sSg et les textes écrits à la main utilisent des espaces ordinaires.
    - Correction : mettre des espaces insécables dans sSg (« [a ; b] ») et autour des signes « − » et « = » dans ces trois textes.
    - Preuve : primitives-moteur.js:72, 135, 229, 293 ; captures-1280/22-signe-integrale-avant.png ; 09-famille-nom-entree.png ; 30-entre-courbes-avant.png.

16. **constante** — Des étiquettes de figure sont posées sur des traits. Ici, « pente 1 » est traversée par la tangente et par la courbe copiée. À constante-bornes et à integrale-nom, « A(2) = 8/3 » chevauche la parabole noire. À moyenne, « hauteur 3 » touche la courbe. Le halo masque le trait, mais aussi le point de tangence.
    - Correction : décaler ces étiquettes hors des traits : dx/dy de x10 à scenes-a.js:172, du point p2 à :156, de « hauteur » à :233.
    - Preuve : primitives-scenes-a.js:156, 172, 233 ; relecture/crop-08-pente.png ; crop-20-A2.png ; captures-1280/31-moyenne-apres.png.

17. **bac** (2) — L'option fausse 2 dit « car x vient avant eˣ », et sa rétroaction dit « Tu as soustrait dans l'ordre où les courbes sont nommées, la droite d'abord ». Dans le sujet cité, l'exponentielle est nommée en premier : u(x) = eˣ, puis v(x) = x, et l'aire est bornée par (𝒞u) puis (𝒞v). La rétroaction décrit mal le texte à l'écran.
    - Preuve : primitives-moteur.js l.334. La citation de l.331 correspond à docs/sujets/maths/fonction-logarithme.md l.169 et l.173 (u d'abord, puis v).
    - Correction : donner à l'erreur une autre cause, par exemple « car la droite (𝒞v) est au-dessus », avec la rétroaction « Tu as retranché la courbe du dessus : l'intégrale serait négative ». Ne pas parler de l'ordre des noms.

18. **positivite** (2) — Le texte montré après la réponse écrit ∫ᵦᵃ f = −∫ₐᵇ f. La borne basse est l'indice grec bêta (U+1D66), pas un b. La règle est enseignée avec une lettre qui n'est pas dans l'énoncé.
    - Preuve : primitives-moteur.js l.265, `html:'… ∫ᵦᵃ f = −∫ₐᵇ f.'`, caractère 0x1d66, GREEK SUBSCRIPT SMALL LETTER BETA.
    - Correction : Unicode n'a pas d'indice b. L'écrire en KaTeX (`\int_b^a f=-\int_a^b f`) ou en mots : « l'intégrale de b à a est l'opposée de celle de a à b ».

19. **fin** — Bilan de fin, item 5 : « Jamais de règle du produit : ∫fg ≠ ∫f × ∫g. » Le ≠ affirme que les deux sont toujours différents, ce qui est faux (f = 1 sur [0 ; 1] donne l'égalité pour tout g). La leçon enseigne ailleurs « n'est pas, en général ».
    - Preuve : primitives-scenes-c.js l.38. Contre-exemple : f = 1, g = x sur [0 ; 1] donne ∫fg = 1/2 = 1 × 1/2.
    - Correction : « Pas de règle du produit : en général, ∫fg n'est pas ∫f × ∫g. »

20. **integrale-nom** — Beaucoup de nombres affichés par KaTeX sont tapés à la main dans les chaînes tex. Seul le repli alt est calculé. Cela contredit l'en-tête du fichier (« Aucune valeur calculée n'est tapée à la main »). Toutes les valeurs concordent aujourd'hui, mais un changement dans outils.js n'atteindrait pas l'écran.
    - Preuve : tex tapés à la main : integrale-nom (options \dfrac73, \dfrac83, \dfrac13 ; ∫₁² = 8/3 − 1/3 = 7/3), constante-bornes (\dfrac73, \dfrac{13}{3}, \dfrac{19}{3}), condition (F(1)=1+1+C=5), calcul (6−2=4), linearite (2×2−3=1), produit et ordre (\dfrac12, \dfrac13, \dfrac14, \dfrac16), chasles (12=5+…), aire-ua (2 cm, 3 cm, aussi dans le sous-titre de la scène `ua`), aire-signe, entre-courbes, moyenne, retour-segment, retour-large, bac-calc, bac-2-calc (G(1)), bac-2-fin (20/3, 19/3), sm-puissance (\tfrac34 x^{4/3}). Tout recalculé : tout concorde avec outils.js.
    - Correction : construire ces chaînes tex avec fracTex/ent à partir de T.* (INT, CB, CALC, LIN, PROD, ORD, UA, AS, ENT, MOY, SEG, LARGE, B24, B20, SMP), comme le fait déjà alt.

21. **aire-borne** — Pendant que la borne passe de 1 à 2, la lecture A(x) met x arrondi à une décimale à côté de A calculée en x exact. Une image peut montrer « A(1,6) ≈ 1,24 », alors que A(1,6) ≈ 1,37 (1,24 est A(1,55)).
    - Preuve : primitives-scenes-a.js l.164 : `*A*(${nb(xb)}) ≈ ${z2(T.A(xb))}` avec nb = z1. A(1.55) = 1.241 et A(1.6) = 1.365.
    - Correction : calculer A à la valeur affichée, T.A(+z1-arrondi xb), ou arrondir xb à deux décimales aux deux endroits.

22. **exercice 2** — Pour u′/u², l'option dont la rétroaction dit « Tu as dérivé au lieu de chercher une primitive » n'est pas la dérivée de f. Affiché : −2λ/(px+q)³ (cas linéaire) ou −2λx/(x²+c)³ (cas quadratique). La fonction du contrôle numérique (−2λp/u³) est une troisième expression.
    - Preuve : exercices/primitives.js l.240. f = 6/(2x+2)² donne l'option −6/(2x+2)³, mais f′ = −24/(2x+2)³. f = 2x/(x²+3)² donne −2x/(x²+3)³, mais f′ = (6 − 6x²)/(x²+3)³.
    - Correction : montrer la vraie dérivée (−2λp²/u³ ; pour le cas quadratique 2λ(u − 4x²)/u³), ou garder cette option et changer sa rétroaction et son libellé d'erreur (par exemple « exposant baissé sans u′ »). Même expression pour le texte affiché et pour le contrôle numérique.

23. **exercice 2** — Quand la racine de u est négative, l'intervalle s'écrit ]\left(-2\right) ; +\infty[, soit « ](−2) ; +∞[ », qui n'est pas la notation standard. L'autre branche écrit ]−∞ ; −2[ sans parenthèses.
    - Preuve : exercices/primitives.js l.202 (sg()). 292 tirages sur 3000, par exemple « définie sur $]\left(-2\right) ; +\infty[$ ».
    - Correction : écrire la borne sans sg() : ]−2 ; +∞[.

24. **exercice 3** — Cas « exp » avec s = −1, la ligne juste et l'option u′v′ écrivent « (…) × −e^{−x} » : un signe moins juste après ×, sans parenthèses.
    - Preuve : exercices/primitives.js l.307–308. 601 tirages sur 3000, par exemple `\left(-2x^{2} + 2x + 1\right)\times -\mathrm{e}^{-x}`.
    - Correction : écrire `\times\left(-\mathrm{e}^{-x}\right)`.

25. **exercice 4** — Cas k·e^{px}, quand k/p = ±1, la rétroaction de l'option « C = y₀ » imprime « 1\mathrm{e}^{4} » (1e⁴).
    - Preuve : exercices/primitives.js l.409, `${cfe.tex()}${ex0}`. 166 tirages sur 3000, par exemple « la partie $\mathrm{e}^{2x}$ vaut déjà $1\mathrm{e}^{4}$ en $2$ ».
    - Correction : utiliser cf(cfe), qui supprime déjà le 1 et le −1.

26. **exercice 5** — Cas ∫ x e^{x²}, l'option (e^{b²} − e^{a²}) sans le 1/2 a la rétroaction « Tu as oublié le facteur 1/2 » mais le libellé d'erreur « constante ajoutée au résultat ». Le diagnostic enregistré pour l'élève est faux.
    - Preuve : exercices/primitives.js l.522.
    - Correction : ajouter un libellé d'erreur tel que « facteur 1/2 de la primitive oublié » (ER.fac convient).

27. **exercice 6** — Mode « en déduire » avec coefficient négatif : la rétroaction écrit « ∫g = ∫(−2f + g) − −2∫f » (deux signes de suite). L'option w2 a le libellé « coefficient mis sur toute la combinaison » alors que sa rétroaction décrit « ajouté au lieu de retrancher ». Mode « signe » sans bornes inversées : l'option « nul » a le libellé « bornes inversées prises pour une intégrale nulle » alors que les bornes ne sont pas inversées.
    - Preuve : exercices/primitives.js l.614 (142 tirages sur 3000 montrent « − −2∫f ») et l.596.
    - Correction : envelopper al dans sg(), ou écrire « + 2∫f » quand al < 0. Donner à w2 et à l'option « nul » non inversée des libellés conformes à leur rétroaction.

28. **exercice 7** — Mode synthèse : l'option « Chasles lue comme une addition » vaut (P + Sv)·u. Un élève qui additionne obtiendrait ∫꜀ᵇ f = Sv + P et une aire P + |P + Sv|, donc la valeur de l'option ne suit pas l'histoire de sa rétroaction. Elle peut même être 0 cm² ou négative.
    - Preuve : exercices/primitives.js l.697 et l.701. P = 4, Sv = −4, 1 u.a. = 6 cm² : bonne réponse 72 (4 + 8 = 12 u.a.) ; leurre montré 0 cm², l'erreur décrite donne 4 + |0| = 4 u.a. = 24 cm². P = 1, Sv = −3, u = 3 : leurre −6 cm², l'erreur décrite donne 1 + 2 = 3 u.a. = 9 cm².
    - Correction : calculer le leurre (P + |Sv + P|)·u, et rejeter le tirage s'il égale la réponse ou une autre option. faux2, qui est calculé, n'est pas utilisé.

29. **exercice 7** — Correction des courbes qui se croisent : factoriser avec une racine négative donne « (x − −1) », et k = ±1 donne « −1(x − …) ».
    - Preuve : exercices/primitives.js l.668. 189 tirages sur 3000, par exemple `3\left(x - 2\right)\left(x - -1\right)` et `-1\left(x - \dfrac{7}{2}\right)`.
    - Correction : utiliser plus(rr.neg()) / plus(s.neg()) pour obtenir (x + 1), et cf(kf) pour le coefficient.

30. **moyenne** — L'entrée de glossaire « valeur moyenne » écrit « μ = (1/(b − a) ∫ₐᵇ f(x) dx ». La première parenthèse n'est jamais fermée.
    - Preuve : primitives-moteur.js l.437.
    - Correction : μ = (1/(b − a)) ∫ₐᵇ f(x) dx, ou μ = 1/(b − a) × ∫ₐᵇ f(x) dx.

31. **exercice 3** — Quand F = P(x)eˣ (s = 1, environ 20 % des tirages), les deux leurres de la ligne 1 sont la même expression : « (P′)×eˣ » (étiqueté u′v′) et « (P′)eˣ » (étiqueté « un terme oublié »). Elles ne diffèrent que par le signe ×. L'élève élimine la paire, et l'une des deux étiquettes est forcément fausse.
    - Preuve : graine 7 : F = (3x²+2x)eˣ, options « (6x + 2)\times e^{x} » et « (6x + 2)e^{x} ». Même chose à la graine 12. Lignes 308-309 : fausse1 = dP×e et fausse2 = dP·e, identiques puisque (eˣ)′ = eˣ. Le contrôle de la ligne 311 ne compare les leurres qu'à f, pas entre eux.
    - Correction : pour s = 1, remplacer le leurre u′v′ par une autre erreur à deux termes, par exemple u′v − uv′ ou (P′)eˣ + P·e⁻ˣ (mauvaise dérivée de v). Ajouter un rejet des leurres égaux entre eux (évaluer v1 contre v2).

32. **exercice 3** — La bonne réponse de la ligne 1 est toujours la seule option à deux termes (u′v + uv′). Les deux leurres n'en ont qu'un. On répond juste en choisissant la plus longue, sans dériver.
    - Preuve : graines 1 à 12, les cinq familles (exp, xlnx, axb, racine). Lignes 341-343.
    - Correction : donner des leurres de même forme, à deux termes : signe faux (u′v − uv′), v′ faux (×eˣ au lieu de ×(−e⁻ˣ), ×ln x au lieu de ×1/x), ou u′v + u′v′.

33. **exercice 3** — Multiplication par un négatif sans parenthèses : « \times -\mathrm{e}^{-x} », dans l'option juste, un leurre et la correction.
    - Preuve : graine 8 : « F'(x) = (-4x + 2)e^{-x} + (-2x^{2} + 2x + 1)\times -e^{-x} ». Lignes 306-308 (sgn collé après \times).
    - Correction : écrire `\times\left(-\mathrm{e}^{-x}\right)` quand s = −1.

34. **exercice 4** — Indice de forme : dans la branche polynôme, la bonne réponse est souvent la seule dont la constante finale est une fraction. Les constantes des leurres sont y₀ et y₀ − f(x₀), toujours entières.
    - Preuve : sur 1 000 graines, 680 tirages polynôme, dont 438 (64 %) où seule l'option juste finit par une fraction. Graine 1 : −25/3 contre −5 et −8. Graine 3 : +25/6 contre +1 et +4. Graine 11 : −2/3 contre +1 et +2. Lignes 371-377.
    - Correction : tirer f de sorte que F₀(x₀) soit entier (x₀ ∈ {0, ±1} avec des coefficients adaptés), ou rejeter le tirage quand la seule constante fractionnaire est la bonne.

35. **exercice 4** — Écritures brutes dans la branche exponentielle : « \mathrm{e}^{-1x} » quand p = −1, et « \mathrm{e}^{1} » quand p·x₀ = 1.
    - Preuve : graines 18 et 22 : f(x) = 4e^{-1x}. Une autre graine donne « vaut déjà −6\mathrm{e}^{1} en −1 ». Lignes 398 et 400 (`e^{${p}x}`, `e^{${p * x0}}`). 80 tirages sur 1 000 contiennent -1x ou -1e.
    - Correction : écrire l'exposant avec polyTex([0, p]) (soit −x) et e plutôt que e^{1}.

36. **exercice 2** — Avec cos(px + q) et p < 0, le leurre « (−λ/p)·sin » porte le retour « Tu as ajouté un signe − ». Or c'est ici la bonne réponse qui porte le signe −, et le leurre n'en a pas. Le retour contredit ce que l'élève voit.
    - Preuve : graine 136 : f = 2cos(−2x + 4). Juste : « -1\sin(-2x+4) ». Leurre « 1\sin(-2x+4) » avec le retour « Tu as ajouté un signe − ». Ligne 258. Le cas sin avec p < 0 (graine 43) a le même problème : « Tu as oublié le signe − » est accolé à −5/2 cos(−2x).
    - Correction : formuler le retour selon l'erreur, sans parler du signe affiché : « tu as pris −1/p au lieu de 1/p », ou « (sin u)′ = u′cos u, et ici u′ = p est négatif ».

37. **exercice 2** — Coefficient 1 ou −1 écrit en clair dans les cas trigonométriques : « 1\sin », « -1\sin », « -1\cos », dans l'énoncé, les options et la correction.
    - Preuve : graine 89 : f(x) = 1\sin(-3x + 3), leurre « -1\cos(-3x+3) ». Graine 136 : réponse « -1\sin(-2x+4) ». Lignes 254, 256-258, 260, 262-264 (`${lam}`, `cf.tex()` sans le cf() qui efface 1).
    - Correction : passer par le cf() du haut du fichier (que la ligne 255 masque en redéclarant `cf`) pour λ et λ/p.

38. **exercice 2** — Le leurre « dérivée de f » du cas u′/u² n'est pas la dérivée de f, et le retour « Tu as dérivé au lieu de chercher une primitive » est donc faux. Le texte affiché ne correspond pas non plus à la fonction testée par jug().
    - Preuve : graine 28 : f = 6/(2x+2)², leurre « −6/(2x+2)³ », alors que f′ = −24/(2x+2)³. La fonction testée vaut −12/u³. Graine 27 : f = 2x/(x²+3)², leurre « −2x/(x²+3)³ », alors que f′ = (6 − 6x²)/(x²+3)³. Ligne 240.
    - Correction : afficher la vraie dérivée (−2λu′²/u³ en linéaire : −4λp²/u³ ; en quadratique, l'expression complète), ou choisir l'erreur « −1/(3u³) » avec le libellé « exposant mal descendu ». Tester la même fonction que celle affichée.

39. **exercice 2** — Intervalle mal écrit quand la borne gauche est négative : « ]\left(-2\right) ; +\infty[ ».
    - Preuve : graines 21 et 24 : « définie sur ](−2) ; +∞[ ». 17 tirages sur 270. Ligne 202 (sg() appliqué à la borne).
    - Correction : écrire `]${z} ; +\infty[` sans sg().

40. **exercice 1** — Pour f = k/√x, les deux leurres ne sont pas simplifiés alors que la bonne réponse l'est : « \dfrac{2\sqrt{x}}{2} » et « -\dfrac{2}{2x\sqrt{x}} » pour k = 2, « -\dfrac{4}{2x\sqrt{x}} » pour k = 4. Leur forme les désigne comme faux.
    - Preuve : graine 6 (k = 2), graine 11 (k = 4), graines 10 et 23 (k = 6). Lignes 133-135.
    - Correction : simplifier les deux leurres par Fr : k/2·√x et −k/2 · 1/(x√x).

41. **exercice 5** — Mode x·e^{x²}, le leurre « e^{b²} − e^{a²} » porte le libellé « constante ajoutée au résultat », alors que son retour (et l'erreur réelle) est « oublié le facteur 1/2 ».
    - Preuve : graine 1 : option « e^{4} − e » {constante ajoutée au résultat}, retour « Tu as oublié le facteur 1/2 ». Ligne 522.
    - Correction : libellé « facteur constant mal ajusté » ou « facteur 1/2 oublié », à ajouter à `erreurs` de l'exercice.

42. **exercice 6** — Trois libellés ne correspondent pas à l'erreur. (a) Mode « déduire », le leurre S + αF porte « coefficient mis sur toute la combinaison », alors que son retour parle d'une erreur de signe. (b) Mode « signe » avec bornes dans l'ordre, le leurre « nul » porte « bornes inversées prises pour une intégrale nulle », alors que les bornes ne sont pas inversées. (c) Mode « produit », le leurre « somme des deux intégrales » porte « produit des intégrales ».
    - Preuve : (a) graine 2 : « −11 » {coefficient mis sur toute la combinaison}, retour « Tu as ajouté −12 au lieu de le retrancher », ligne 614. (b) graine 18 : ∫₀³ f, « nul » {bornes inversées…}, ligne 596. (c) graine 4 : « 5 : la somme des deux intégrales » {intégrale d'un produit prise pour le produit des intégrales}, ligne 584.
    - Correction : (a) « signe de la soustraction inversé ». (b) « positive confondue avec nulle » dans le cas non inversé. (c) « intégrale d'un produit prise pour la somme des intégrales ». Ajouter ces libellés à `erreurs`.

43. **exercice 6** — Mode « linéaire », le retour du leurre α(F + βG) affirme que le coefficient α « ne multiplie que f ». C'est faux à l'écran quand g porte le même coefficient (β = α), car la combinaison est alors α(f + g).
    - Preuve : graine 9 : ∫(−3f − 3g). Leurre 27 = −3(6 − 15), retour « Tu as mis le coefficient −3 sur toute la combinaison : il ne multiplie que f ». Ligne 578.
    - Correction : rejeter β = α, ou dire précisément ce qui a été calculé : « tu as calculé α(∫f + β∫g) ».

44. **exercice 7** — Mode synthèse, le leurre « Chasles lue comme une addition » ne vaut pas ce que produit cette erreur. On affiche (P + S)·u, alors que l'élève qui additionne trouverait l'aire P + |P + S| u.a., puis la convertirait. Le leurre est souvent nul ou négatif, donc éliminé d'emblée.
    - Preuve : graine 4 : P = 4, S = −4, u = 6. Leurre « 0 cm² », alors que l'erreur décrite donne (4 + 0)×6 = 24 cm². Graine 7 : P = 1, S = −3, u = 3. Leurre « −6 cm² », alors que l'erreur donne (1 + 2)×3 = 9 cm². Ligne 697 (faux3).
    - Correction : faux3 = (P + |P + S|)·u, en rejetant le tirage s'il coïncide avec une autre option.

45. **exercice 7** — Des aires négatives sont proposées en leurre (« −24 cm² », « −72 unités d'aire »). Elles s'éliminent sans calcul. Le retour du leurre « ordre des courbes inversé » le dit : « une aire ne peut pas être négative ».
    - Preuve : graine 4 : « −24 cm² » {intégrale signée}. Graine 5 : « −72 unités d'aire » {ordre des courbes inversé}. Graine 15 : « −32/3 unités d'aire ». Lignes 654, 667, 673 et 701.
    - Correction : remplacer les leurres négatifs par des valeurs positives issues d'erreurs plausibles : aire sur un seul morceau convertie, intégrale de g − f d'un seul tenant prise en valeur absolue sur un autre découpage, etc. Sinon, rejeter les tirages où un leurre est négatif.

46. **exercice 7** — Mode cm², l'énoncé parle de « la courbe (C), la droite (Δ) » sans dire que ce sont les courbes de f et de g. Le lien entre le domaine et l'intégrale de f − g donnée n'est pas écrit.
    - Preuve : graines 1 et 2 : « 𝒟 est le domaine limité par la courbe (C), la droite (Δ) et les droites x = 0 et x = 1. On a établi que ∫₀¹ (f(x) − g(x))dx = … ». Ligne 688.
    - Correction : écrire « (C) la courbe de f et (Δ) la droite d'équation y = g(x) ».

47. **exercice 7** — Double signe dans la correction des courbes qui se croisent : « \left(x - -1\right) » quand la seconde racine s est négative.
    - Preuve : graine 24 : « 3(x − 2)(x − −1) ». Graine 33 : « (x − −3) ». Graine 57 : « (x − −2) ». Ligne 668.
    - Correction : écrire le facteur avec plus() : x + 1 quand s = −1.

48. **exercice 9** — Indice de forme : dans la variante arctan, la bonne réponse est toujours la seule option avec π. On la trouve sans calculer.
    - Preuve : graine 7 : 2π/3 contre « 4\dfrac{1}{\sqrt{3}} », 4 ln(4/3) et −1. Graine 8 : π/2 contre 2, 2 ln 2 et −1. Graine 9 : π/3 contre ln 4, −3/4 et √3. Ligne 770.
    - Correction : ajouter un leurre en π issu d'une erreur d'angle : arctan(1/√3) pris pour π/3 ou arctan √3 pris pour π/6, ou π/4 lu pour tout c. Il peut remplacer le leurre f(c) − f(0).

49. **exercice 9** — Juxtaposition ambiguë dans le leurre « arctan c lu comme c » : « 4\dfrac{1}{\sqrt{3}} » se lit comme un nombre fractionnaire (4 + 1/√3).
    - Preuve : graine 7 : « 4\dfrac{1}{\sqrt{3}} ». Même chose avec k = 3 : « 3\dfrac{1}{\sqrt{3}} ». Ligne 769 (valc).
    - Correction : écrire \dfrac{k}{\sqrt{3}}, ou simplifier (√3 pour k = 3).

## À discuter

50. **signe-integrale** — Le texte affirme « Sur [0 ; 1], f ≤ 0 », et la seule option qui répète cette phrase mot pour mot est la bonne : « négative : f ≤ 0 sur [0 ; 1] ». C'est un pari, mais il se gagne par simple correspondance avec l'énoncé. À l'entrée, le sous-titre « f(x) = x² − 1 » s'affiche pendant que la courbe est encore y = x² et descend (images 1 à 5 de la bande).
    - Correction : retirer « Sur [0 ; 1], f ≤ 0 » du texte (la figure suffit), ou retirer la justification des trois options. Ne montrer le sous-titre qu'à la fin de la descente.
    - Preuve : primitives-moteur.js:229-230 ; captures-1280/22-signe-integrale-avant.png ; 22-signe-integrale-entree-bande.png.

51. **bande** — Avant la question, la figure trace un rectangle étiqueté « largeur h » et une cote « hauteur » qui monte jusqu'à la courbe. L'écran pose déjà « largeur × hauteur » et contredit le leurre « x² » (largeur oubliée) avant qu'on le choisisse (exemple 11).
    - Correction : ne faire apparaître la cote « largeur h » (b1, x6) qu'à la révélation, ou remplacer ce leurre par une autre erreur.
    - Preuve : primitives-moteur.js:106 ; captures-1280/05-bande-avant.png.

52. **aire-signe** — La figure de départ fait déjà le découpage en x = 1 : seul le morceau sous l'axe est hachuré et marqué « − ». Le geste demandé, « découper où f change de signe », est fait à l'écran. Le leurre 2/3 (∫₀² f) devient moins tentant.
    - Correction : ne montrer à l'entrée que la courbe et la droite x = 2, et laisser les deux morceaux et leurs signes pour la révélation.
    - Preuve : primitives-moteur.js:284 (set rn:1, sn:1) ; captures-1280/29-aire-signe-avant.png.

53. **uprime-un** — L'aide « On sait déjà que ((x² + 1)⁴)′ = 8x(x² + 1)³ » ne laisse qu'une division par 4. La question ne vérifie plus que l'élève repère u′uⁿ.
    - Correction : donner l'aide en indice après une erreur plutôt que dans l'énoncé, ou ne donner que u = x² + 1.
    - Preuve : primitives-moteur.js:167-168 ; captures-1280/14-uprime-un-avant.png.

54. **constante-bornes** — L'étape d'avant a affiché « ∫₁² x² dx = 8/3 − 1/3 = 7/3 u.a. ». Ici la même intégrale est redemandée sous la même aire hachurée. Elle ne peut pas changer de valeur, et l'élève peut répondre 7/3 sans écrire (F(2) + 2) − (F(1) + 2).
    - Correction : demander plutôt le calcul écrit, par exemple « (8/3 + 2) − (1/3 + 2) vaut… », ou changer de fonction.
    - Preuve : primitives-moteur.js:211-215 ; captures-1280/19-integrale-nom-apres.png ; 20-constante-bornes-avant.png.

55. **retour-large** — Le pari « Ici, le segment vaut… » propose 4/3. Or l'écran d'avant finissait en gras sur « 4/3 : le nombre d'Archimède », et archimede-curseur avait dit « ce segment vaut 4/3 de son triangle ». Le pari a peu de chances de surprendre.
    - Correction : garder ce pari en assumant qu'il est facile, ou le reformuler (« le rapport change-t-il ? ») pour qu'il porte sur la généralisation.
    - Preuve : primitives-moteur.js:320-323 ; captures-1280/32-retour-segment-apres.png ; 33-retour-large-avant.png.

56. **archimede-curseur** — Le texte donne en gras la conclusion, « ce segment vaut 4/3 de son triangle », avant que l'élève touche au curseur. La découverte de l'approche de 4/3 par les étages perd son effet. Le curseur fonctionne : n = 5 donne 1,332, « Suivant » se libère.
    - Correction : faire apparaître la phrase en gras sur 4/3 seulement quand n = 5 est atteint.
    - Preuve : primitives-moteur.js:98 ; relecture/1280-03-curseur-0.png ; 1280-03-curseur-5.png.

57. **archimede-curseur** — « Il lui faut une infinité de triangles. » Archimède évitait une somme infinie en acte : il concluait par exhaustion (double raisonnement par l'absurde) après un nombre fini d'étapes. La phrase lui prête un passage à la limite qui n'est pas le sien.
    - Correction : « Il lui faut des triangles de plus en plus nombreux, et un raisonnement par l'absurde pour conclure. » Ou garder la phrase si le plan accepte cette simplification.
    - Preuve : primitives-moteur.js l.98. Source citée dans outils (MacTutor, Archimedes_parabola).

58. **table-nom** — « Sur ℝ, sauf pour 1/x, 1/√x et xⁿ avec n ≤ −2 : sur ]0 ; +∞[. » Pour xⁿ avec n ≤ −2, la primitive xⁿ⁺¹/(n+1) vaut aussi sur ]−∞ ; 0[. La leçon (uprime-u, sur ]−∞ ; 3[) et l'exercice 2 (u′/u² sur ]−∞ ; z[) travaillent sur des intervalles négatifs, donc la table semble interdire ce que fait le reste de la leçon.
    - Correction : « xⁿ avec n ≤ −2 : sur ]0 ; +∞[ ou sur ]−∞ ; 0[ ».
    - Preuve : primitives-moteur.js l.164 ; exercices/primitives.js l.200–202.

59. **bac-2-fin** — La scène bac20 étiquette le résultat « ≈ 0,79 unité d'aire », mais la question 2-b demande « Calculer l'intégrale », pas une aire. L'étiquette n'est pas fausse ici car g ≥ 0 sur [1 ; 4], mais elle confond intégrale et aire dans une étape qui suit signe-integrale.
    - Correction : afficher « ∫₁⁴ g ≈ 0,79 », ou ajouter « (g ≥ 0 : c'est aussi l'aire) ».
    - Preuve : primitives-scenes-a.js l.266.

60. **exercice 2** — Pour u linéaire, l'intervalle est une demi-droite tirée au hasard, même quand f est définie sur ℝ (puissance, exponentielle, cos, sin). Rien ne le justifie, et l'élève peut chercher une singularité qui n'existe pas.
    - Preuve : graine 20 : 10e^{2x−2} « définie sur ]−∞ ; 1[ ». Graine 36 : 4cos(2x + 4) sur ]−∞ ; −2[. Graine 8 : −10(−2x + 2)² sur ]−∞ ; 1[. Lignes 192-204.
    - Correction : garder la demi-droite pour ln, u′/u² et √u. Mettre ℝ pour la puissance, l'exponentielle et la trigonométrie.

61. **exercice 2** — Fractions à double signe dans l'énoncé du cas u′/u : « \dfrac{-12}{-2x} », « \dfrac{-6}{-2x - 4} ». Lisibles, mais elles ne ressemblent pas aux énoncés du bac.
    - Preuve : graines 15, 21 et 24. Ligne 229.
    - Correction : écrire −\dfrac{6}{-2x-4}, ou tirer p > 0 pour le numérateur.

62. **exercice 5** — Mode eˣ, le leurre « constante ajoutée au résultat » s'affiche « e − 1 + 5 ». Aucun élève n'écrit une telle forme, et ce leurre s'élimine à vue.
    - Preuve : graine 6 : options « e − 1 », « e − 1 + 5 », « e », « 1 − e ». Ligne 454.
    - Correction : prendre une erreur plausible : F(b) + F(a), ou k·e^{b} − 0 avec e⁰ lu comme 0.

63. **exercice 7** — La notation n'est pas la même d'un endroit à l'autre : le point de découpe vaut « 1{,}5 » dans la correction mais « \dfrac{3}{2} » dans le retour du même tirage. Les options disent « unités d'aire » quand la correction et la leçon disent « u.a. ». En synthèse, le repère est toujours dit « orthogonal », même avec ‖i‖ = ‖j‖, alors que le mode cm² dit « orthonormé ».
    - Preuve : graine 16 : correction « \int_{0}^{1{,}5} », retour « découper en \dfrac{3}{2} ». Les fichiers primitives-*.js emploient 26 fois « u.a. ». Lignes 640, 654 et 700.
    - Correction : choisir une seule écriture du point de découpe (la fraction). Aligner « u.a. » sur la leçon.

64. **exercice 6** — Mode « ordre », le leurre ≤ porte le libellé « positivité appliquée sans vérifier a ≤ b », alors que c'est la propriété d'ordre (comparaison) qui est en jeu.
    - Preuve : graines 1 et 10. Ligne 603.
    - Correction : libellé « ordre appliqué sans vérifier a ≤ b ».

65. **exercice 9** — Les exposants rationnels s'écrivent avec une barre oblique (x^{2/3}). La leçon fait de même, mais le leurre « dérivée de f », calculé ligne 757, n'est jamais montré (ops.slice(0, 3)) : l'erreur déclarée « la dérivée de f écrite à la place d'une primitive » n'est jamais servie.
    - Preuve : lignes 757 et 761. Graines 2, 3 et 5 : trois options seulement.
    - Correction : retirer ce leurre et son libellé de `erreurs`, ou le servir à la place d'un autre.

## Ce qui n'a pas été vérifié

### Écran

J'ai trouvé 1 bloquant, 14 points à corriger et 7 à discuter. Les exercices (9 gabarits), les cinq cartes de mots et la chronologie historique n'ont pas été relus.

Les contrôles de fuite (pilotes-fuites et pilotes-fuites-ecran) ont fait 0 signalement : je n'avais rien à confirmer ni à écarter.

Ce que j'ai regardé :
- La capture « avant » des 33 questions et les captures « après » à 1280 px.
- Les bandes d'animation d'archimede-pari, aire-borne, bande, primitive-nom, constante, famille-nom, usuelles, integrale-nom, signe-integrale et q1. Je n'ai pas ouvert les autres bandes une par une : celles de verifier, uprime-*, constante-bornes, calcul, produit, ordre, aire-ua, aire-signe, entre-courbes, moyenne, retour-segment, retour-large, bac-calc, bac-2-fin, sm-* et q2, q3. Un état intermédiaire faux dans ces révélations peut donc m'avoir échappé.
- Les captures 390 px des étapes 1, 2, 5, 7, 13, 15, 26, 28, 34, 36, 38 et 44.

Ce que j'ai refait dans mon propre navigateur (serveur `next dev` sur le port 5102, arrêté par numéro de processus) :
- Mauvaises réponses, en mouvement réel, à six questions : sav-test, bande, verifier, condition, calcul et aire-signe. L'indice, le second essai et la révélation après deux erreurs s'affichent bien, sans erreur dans la page. Le seul défaut vu est le double point « u.a.. ».
- Le curseur d'archimede-curseur : il marche.
- Des captures du téléphone à la taille réelle de l'écran, sans capture pleine page.

Écarté :
- Dans le paquet 390, l'en-tête « bac. » semble recouvrir la scène (par exemple 38-bac-2-fin-avant.png). C'est un effet de la capture pleine page : à la taille réelle de l'écran, rien ne se chevauche (relecture/tel-38-bac-2-fin.png).
- Au téléphone, il n'y a pas de débordement horizontal de la page.
- Le texte de scène mesure au moins 11 px au téléphone, y compris sur le bilan de fin. Il reste petit.

Non vérifié :
- Le thème sombre à 1280 px.
- Les largeurs de 900 et 1024 px.
- Le bouton « Passer à la suite » de sm-puissance.
- Le retour des étapes 32 à 34 selon le pari fait en 2 (je n'ai vu que la branche « un tiers de plus »).
- La voix et le mode d'emploi.

Le serveur a tourné en `next dev`, pas sur un build de production : un écart de rendu entre les deux modes n'est pas exclu.

Mes scripts et mes captures sont dans /tmp/lecon-primitives/relecture.

### Science

Non vérifié :
- Le rendu des dessins SVG : positions des étiquettes et des hachures. J'ai lu le code des scènes sans rien construire ni afficher.
- Le noyau.js en entier (seulement la gestion de st.k et de `verifie`).
- Les autres modules importés par outils.js (exponentielle-outils, limites-outils), hors les valeurs qu'ils renvoient ici.
- Les scans des sujets cités. Les citations SExp 2024 (Partie I), SExp 2020 (Ex. 3 Q2) et SM 2019 (Ex. 4 I 5-a/5-c) concordent avec les transcriptions de docs/sujets/maths, que je n'ai pas comparées aux originaux.
- La section de la spec docs/refonte/specs/primitives.md.

Pour les exercices :
- Le vérificateur scripts/pilotes-exercices.mjs passe : 2 700 tirages, aucun défaut.
- J'ai échantillonné 3 000 tirages par gabarit à la recherche de motifs de notation, et recalculé à la main les formules de chaque branche et quelques tirages.
- Je n'ai pas prouvé la réponse numérique juste pour tous les tirages possibles des exercices 5, 7 et 8. L'arithmétique des fractions est calculée en code et je l'ai relue, sans l'épuiser.

Recalculé à la main ou avec node et trouvé juste :
- sav-test, aire-borne, bande, verifier, constante, condition, usuelles, inverse-carre, uprime-un, uprime-u, uprime-eu, rappel, integrale-nom, constante-bornes, calcul, signe-integrale, linearite, produit, chasles, positivite, ordre, aire-ua, aire-signe, entre-courbes, moyenne.
- retour-segment (sauf le défaut signalé), retour-large, bac, bac-calc (e − 3/2 ≈ 1,22).
- bac-2 : G′ = g.
- bac-2-calc : 20/3 − 4 ln 4 ; 52/3 et 5/3 pour les leurres.
- bac-2-fin : 19/3 − 4 ln 4 ≈ 0,79.
- sm-puissance, sm-arctan.
- q1, q2, q3 (2e − 3 ≈ 2,44).
- Les étages, 1 à 1,332, et le rapport 4/3.

### Exercices

Je n'ai pas fait de rendu KaTeX ni contrôlé l'affichage. Je me suis appuyé sur le vérificateur web/scripts/pilotes-exercices.mjs, qui ne signale aucun défaut sur 300 tirages par gabarit (2 700 tirages, sans erreur d'exécution). Je n'ai relu ni la leçon (lesson.md, primitives-scenes-*.js), sauf pour la notation u.a. et les exposants, ni la spec docs/refonte/specs/primitives.md. Je n'ai pas vérifié la correspondance des capacités avec le référentiel, ni les poids et niveaux. Méthode : 300 tirages par gabarit dans des fichiers du dossier scratchpad, environ 20 lus pour chaque gabarit, au moins trois refaits à la main par gabarit (ex. 1 graines 6, 7 et 18 ; ex. 2 graines 8, 18, 21 et 28 ; ex. 4 graines 1, 4 et 11 ; ex. 5 graines 2, 3 et 4 ; ex. 7 graines 3, 4, 15 et 18 ; ex. 8 graines 1 et 4 ; ex. 9 graines 7 et 8). Aucun gabarit ne porte de réponse numérique, il n'y avait donc pas de tolérance à juger. Je n'ai pas cherché systématiquement, sur toutes les graines, un leurre qui serait lui-même juste : le code le contrôle numériquement pour les ex. 1 et 2, et je n'en ai trouvé aucun dans les tirages lus. Je n'ai pas cherché d'indices entre les deux questions de l'ex. 3 : la ligne 2 est fixe, avec trois options constantes.

## Vérification, tour 1

Points du tour 2 de la relecture, état après correction.

Corrigés : table-nom (cas séparés : 1/x et 1/√x sur ]0 ; +∞[, xⁿ avec n ≤ −2 sur l'un ou l'autre intervalle) ; bac (leurre « car on retranche la première courbe nommée », que l'écran ne contredit pas ; indice sans tiret bas) ; constante (« pente 1 » posée au bout d'une tangente, « (1 ; 5) » décalé) ; verifier (« h » au-dessus de la courbe noire) ; aire-ua (voir plus bas) ; ordre (marque ✓/× : formules coupées avant « car », plus de débordement à 390 px, scrollWidth = 390) ; entre-courbes (leurre 1/2 au lieu de −1/4) ; exercice 7 (tirages à leurre négatif rejetés) ; positivite (« −( » soudé) ; integrale-nom (nombres construits avec TF depuis T.*) ; archimede (« pourquoi ce rapport ? », bilan « Deux primitives remplacent les triangles d'Archimède ») ; exercice 2 (u′/u : fraction à double signe remplacée par la même fraction aux signes changés en haut et en bas).

aire-ua : écart à la demande. La relecture voulait la flèche partout. La flèche combinante (ı⃗, ȷ⃗) ne se rend pas dans le texte brut : la fonte du site ne l'a pas et la scène affichait des carrés. La norme avec flèche reste en KaTeX (panneau, q3). Dans la scène, la copie, le glossaire et le bilan, la notation de norme est remplacée par des mots (« unité des x = 2 cm », « unité des abscisses vaut p cm »), donc aucune notation concurrente.

Non corrigés : constante-bornes et retour-large (la relecture renvoie à la précédente sans défaut précis ; à décider) ; verifier (« H » avant le tracé), bande, signe-integrale (justifications inégales) : « à discuter », laissés.
