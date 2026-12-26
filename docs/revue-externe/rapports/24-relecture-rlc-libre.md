# Rapport 24 — Relecture de « RLC série : oscillations libres » (tour 1)

> Relecture dans le navigateur de /pilote/rlc-libre (35 étapes) à 1280×800, quelques étapes à 390×844.
> Les étapes sont nommées par leur clé. Les chemins de captures cités sont ceux de la session du relecteur.

## Bloquant

1. `pseudo-pari` : la réponse au pari est donnée dans la question. Le mot souligné « pseudo-période » de la
   consigne ouvre une fiche qui dit « Elle est voisine de la période propre T0 ; les sujets prennent T ≈ T0 »,
   presque mot pour mot l'option 1. (rlc-libre-moteur.js:233, définition ligne 398.)
   → retirer le lien du texte de la question et le poser dans le html « apres », ou enlever la phrase de la définition.

## À corriger

1. `decharge-pari`, `demi` : T₀ apparaît avant d'être défini (« à 0,3·T₀ », « Après T₀/4 »), alors qu'il n'est défini
   qu'à l'étape `verif`. → « l'instant où u_C atteint 0 », « un peu après » ou une durée en ms.
2. `demi` et retour juste de `quart` : « le courant décroît à son tour », « le courant cesse de grandir » alors que i est
   négatif et remonte vers 0. → « |i| diminue », « |i| cesse de grandir ».
3. `amorti-pari` : retour de l'option 1 faux en science : « Sans générateur, R ne reçoit rien ». La résistance reçoit
   (R + r)·i². → « Sans générateur, rien ne remplace l'énergie que la résistance reçoit et dissipe : l'amplitude baisse. »
4. `ed-maille`, `verif`, `i-t`, `amorti-pari`, `ed-amortie`, `dEdt`, `entretien-ed` : intitulés des questions en notation
   brute (« u_C », « d²u_C/dt² = ? »). pari.label ne passe pas par ix(). → le faire passer par pct(ix()).
5. `joule-calc` : « E_j » brut dans la conclusion ; la clé manque dans IX.
6. `t0-calc` : la formule KaTeX de la conclusion est coupée à droite (464 px pour 365 à 1280, 327 à 390).
   → deux lignes de tex.
7. `q1` (bilan, « Voir le détail », « À revoir ») : « R oubliée dans la période propre » dit le contraire de l'erreur.
   → « R mise à tort dans la période propre ».
8. `periode-energie` : après la réponse, l'étiquette « T₀/2 » est traversée par la courbe de E_e, l'indice se lit « C »,
   et la double flèche est au ras de l'axe. → la poser au-dessus des maxima (vers 190 µJ), étiquette au-dessus.
9. `isochrone` : l'étiquette « 12 V » est posée sur le départ de la courbe de 6 V ; la courbe de 6 V n'a pas d'étiquette.
   → « 12 V » contre le pic rouge, ajouter « 6 V » sur la courbe noire.
10. `retour-savary` : le texte parle d'une bobine absente du dessin (une bouteille et un fil droit).
    → dire que le fil de décharge joue le rôle de la bobine.
11. `rappel` : « Mi-parcours : une pause, puis un rappel. » ne situe pas « cet instant ».
    → « À t = T₀/2 (3,1 ms), u_C = −6,0 V. À cet instant, E_m vaut… »
12. scène couple (`decharge-pari`, `quart`, `energie-quart`, `demi`, `isochrone`, `phase`, `i-t`, `rappel`) : la flèche E du
    générateur est à droite, contre le fil de la borne (2), et se lit comme une tension sur ce fil.
    → la mettre à gauche du générateur (XL − 52).
13. `dEdt`, `escalier-pari`, `q2`, bilan : l'exposant de « i² » chevauche le point du i italique (« ı²² »). La raison de la
    ligne 3 de `dEdt` affiche « C·duC/dt » sans indice. → espace fine ; écrire 'C·du_C/dt = i'.
14. toutes les scènes à 390×844 : textes de scène de 8 à 9 px ; l'étiquette « t » de l'axe sort du cadre, « 14 » touche
    « t (ms) ». → agrandir les textes de scène sur écran étroit, rentrer l'étiquette de l'axe.

## À discuter

1. `energie-quart` : avant la réponse, la barre E_e affiche « 180 µJ » et E_m « 0 µJ » : la bonne option est le seul nombre
   déjà affiché. → masquer les valeurs chiffrées jusqu'à la révélation.
2. `oscillo` : K en (1) sur le montage alors qu'on observe avec K en (2) ; la voie Y₂ affiche −u_R avec les flèches de la
   leçon, le retour n'en dit rien.
3. `regimes` : l'exemple automatique (L = 0,40 H, C = 2,5 µF) garde le même LC : T₀ ne bouge pas. → L = 0,40 H et C = 10 µF.
4. `fin` : les sept questions « juste ou faux » posées sous forme de pari (ed-maille, verif, i-t, ed-amortie, dEdt,
   entretien-ed, bac-2b) ne comptent ni dans « Vérifie réussies » ni dans « Tes paris », ni dans « À revoir ».
5. scène couple (`quart` et suivantes) : le graphique de i a deux traits horizontaux (zéro et axe gradué sous −60 mA), celui
   de u_C n'a qu'un zéro. Les deux courbes ne se lisent pas sur le même repère.

## Ce qui n'a pas été vérifié

- Le paquet de captures annoncé n'existait pas : le relecteur a refait la build, lancé next start (port 3342) et produit
  les deux paquets avec pilotes-captures.mjs (1280 avec --mauvaise, 390).
- Les pistes du candidat aveugle : liste vide, rien à trancher.
- Calculs refaits, toutes les clés sont justes : T₀ = 6,3 × 10⁻³ s ; E_m(T₀/4) = 180 µJ ; u_C(T₀/2) = −6,0 V ; φ = 0 ;
  I_m = 60 mA ; E_e de période T₀/2 = 3,1 ms ; joule-calc 1,3 × 10⁻⁴ J ; bac-C 1,0 × 10⁻⁷ F ; bac-Em 1,7 × 10⁻⁶ J ;
  bac-2a 2,8 × 10⁻⁴ s ; bac-2c 2,6 × 10⁻⁵ J ; q2 1,95 × 10⁻⁴ J ; k = R + r = 20 Ω ; les équations différentielles et
  dE/dt = −(R + r)i².
- Seules quelques captures de téléphone regardées (02, 10, 12, 17), pas les 35 étapes à 390.
- Débordement horizontal à 390 mesuré seulement à `t0-calc`.
- Bandes d'entrée et de révélation regardées : étapes 02, 04, 13, 22 seulement.
- Sur la capture pleine page à 390, la barre « bac. » est au milieu de la page : artefact de capture ou vrai défaut, à vérifier
  sur un vrai téléphone.
- Deux erreurs suivies de la révélation vérifiées aux étapes 1, 5, 10, 21, 28, 33 ; second essai à toutes les étapes « Vérifie » à 1280.
- Thème sombre, voix, page /pilote/rlc-libre/exercices non vérifiés.
- Fidélité des citations des sujets 2023 et 2025 au texte officiel non vérifiée (docs/sujets/pc/rlc-serie.md non ouvert).
- Sources historiques de Savary et de Kelvin non vérifiées.

## Vérification, tour 1

Relecture de 34ed5ab, points corrigés ensuite.

- periode-energie (mouvement) : corrigé. L'étiquette E_e garde y à la hauteur du premier maximum (les deux maxima ont la même hauteur sans résistance) ; seul x glisse.
- rappel → periode-energie (fuite) : corrigé autrement que proposé. « T₀/2 » est retiré du texte, la lecture de t est masquée (tg:0). L'instant n'est pas non plus désigné par « le courant s'annule », ce qui donnerait la réponse (E_m = ½·L·i² = 0) : le texte dit « Quand u_C atteint −6,0 V pour la première fois, E_m vaut… ».
- dEdt (second essai) : corrigé. L'intitulé est raccourci : « Avec la maille amortie, dE_t/dt = … ».
- i² et indices : corrigé. Espace fine avant l'exposant dans la scène bilan ; « C₀·du_C/dt = i » à bac-2b.
- téléphone, 390 px : corrigé. Ligne 2 du bilan raccourcie ; légende u_C(t) descendue (UT − 12) ; le « E » du générateur est posé au-dessus de sa flèche.
- regimes : corrigé. L'exemple garde R au cran 1 (régime pseudo-périodique) avec L = 0,40 H : la période double.
- fin (profil) : corrigé. « Questions réussies du premier coup ».
- oscillo (K en (2), signe de Y₂) et axes de la scène couple : non traités, des choix de fond laissés au propriétaire.
