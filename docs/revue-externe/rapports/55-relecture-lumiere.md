# Relecture de la leçon lumière (tour 1, commit 334554f)

Rapport enregistré tel quel (texte des relecteurs, en anglais ou en français selon l'auteur du point).
Trois listes : bloquants, à corriger, à discuter ; puis ce qui n'a pas été vérifié.

## Bloquants

### 1. fin
- **Défaut** : Dans le bilan, « λ = c/ν » et « n = c/v » s'affichent avec deux glyphes identiques. L'élève lit « λ = c/v » puis « n = c/v » : la fiche de fin donne une formule fausse. La cause est commune à toute la leçon : en italique, dans la police du panneau et des scènes, ν (nu) ne se distingue pas de v. Seul KaTeX les dessine différemment.
- **Correction** : Écrire ν en KaTeX (mat) ou dans une police où ν et v diffèrent, partout hors des dérivations : FIN, options, retours, indices, sous-titres.
- **Preuve** : lumiere-moteur.js:76 (FIN « *λ* = *c*/*ν* ») et :78 ; rendu par conv() l.87-91. Capture /tmp/lecon-lumiere/captures-1280/33-fin-entree.png, agrandie dans /tmp/lecon-lumiere/relecture/fin-nu.png : « λ = c/v » et « n = c/v » sont dessinés de la même façon.

### 2. q2
- **Défaut** : Le leurre « la fréquence : ν diminue avec v » s'affiche comme « v diminue avec v », et l'option juste comme « aucune : v ne change pas ». Dans la copie de la scène, « ν reste celle de la source ; λ change avec v » devient « v reste… ; λ change avec v ». La question porte justement sur la différence entre ν et v, et l'écran ne la montre pas.
- **Correction** : Même correction que pour `fin` : un ν qu'on distingue de v à l'œil, dans les options et dans le texte de la scène `quiz`.
- **Preuve** : lumiere-moteur.js:71, 518-520. Captures /tmp/lecon-lumiere/captures-1280/31-q2-avant.png, agrandies dans /tmp/lecon-lumiere/relecture/q2-crop.png et /tmp/lecon-lumiere/relecture/q2-scene.png.

### 3. lambda-milieu
- **Défaut** : Après une réponse fausse, l'indice s'affiche « v ne change pas, v diminue : λ = v/v augmente-t-elle ou diminue-t-elle ? ». L'élève en difficulté, celui qui lit l'indice, reçoit une phrase contradictoire. Le commentaire de la première dérivation se lit aussi « avec v pour la lumière ». Le même indice existe à `bac2-n` (l.482-483).
- **Correction** : Rendre ν distinct de v dans les retours et les indices, ou y écrire « la fréquence » et « la célérité » en toutes lettres.
- **Preuve** : lumiere-moteur.js:358, 366-367, 482-483. Capture /tmp/lecon-lumiere/relecture/mauvaise-1280/19-lambda-milieu-second-essai.png, agrandie dans /tmp/lecon-lumiere/relecture/indice-nu-v.png.

### 4. bac2-L
- **Défaut** : La question « Première ligne de 2-2 : tan θ = … » (réponse L/(2D)) suit directement `bac-ed`. Sur cet écran, la dernière ligne visible avant « Suivant » se termine par « 3.1) L = 2λD/a — tan θ = (L/2)/D ≈ θ = λ/a ». La réponse est donc écrite mot pour mot à l'étape précédente, sur la même figure. Il ne reste aucun raisonnement : il suffit de recopier.
- **Correction** : Retirer « tan θ = (L/2)/D » du commentaire 3.1 de `bac-ed`, en ne gardant par exemple que « θ de l'axe au bord, tan θ ≈ θ », ou placer `bac2-L` avant `bac-ed`.
- **Preuve** : lumiere-moteur.js:452 (bac-ed, r de 3.1) et 464-466. Captures /tmp/lecon-lumiere/captures-1280/26-bac-ed-fin.png (ligne 3.1 visible) puis /tmp/lecon-lumiere/captures-1280/27-bac2-L-avant.png.

### 5. exercice 7
- **Défaut** : In the « fibre-disp » form, q1 (n = 1,484 + 5,6·10⁻¹⁵/λ'₀²) has a 2 % tolerance. With that tolerance, a student who drops the dispersive term and types n = 1,484 is marked right for λ'₀ = 450 nm and 500 nm, two of the three draws. The trap the question is built for, « Tu as gardé le premier terme seul », is accepted as the right answer. For the same reason, `pieges()` drops that decoy and its feedback never shows.
- **Correction** : Give q1 an absolute tolerance on the order of the third decimal (for example { abs: 0.002 }), or make the second term larger. Then check that the decoy A is kept and is not accepted.
- **Preuve** : Run with node: n(400) = 1,5190, gap to A 2,30 %; n(450) = 1,5117, gap 1,83 %; n(500) = 1,5064, gap 1,49 %. `proche` with rel 0,02 accepts |1,484 − 1,5117| = 0,0277 ≤ 0,0302. Over 400 seeds, q1 has 0 decoys kept in every draw. lumiere.js l. 373-378.

### 6. exercice 3
- **Défaut** : In q1 (θ = λ/a), the « nanomètres et millimètres non convertis » decoy is computed from the drawn values (λ in nm / a in mm), but its feedback always says « Tu as divisé 600 par 0,10 ». For most draws the statement gives other numbers (for example λ = 633 nm, a = 0,04 mm, decoy 15825). The feedback then contradicts the statement on screen.
- **Correction** : Build the feedback from the drawn values: `Tu as divisé ${nb(lam*1e9,0)} par ${nb(a*1e3,3)}`.
- **Preuve** : Seed 1: statement λ = 633 nm, a = 0,04 mm; decoy v = 15825, fb « Tu as divisé 600 par 0,10 ». lumiere.js l. 162.

### 7. exercice 7
- **Défaut** : In the « fibre-disp » form, the 2 % tolerance on an index near 1,5 accepts the exact error the question is meant to catch. If the student ignores the dispersive term (n = 1,484), or leaves λ'0 in nanometres (which also gives ≈ 1,484), the answer is marked right whenever λ'0 = 450 or 500 nm (2 of the 3 values drawn). The error then carries into v and τ', which are accepted too. For q1 the decoy list is empty: both decoys are filtered out because they sit within 2 tolerances of the answer.
- **Correction** : Make the dispersive term large compared with the tolerance: use an absolute tolerance on n ({abs: 0.003}), or a larger B (for example 1,0e-14 m², so a term of 0,04 to 0,06), or ask for n − A. Then put the « A seul » decoy back, and check that v(A) and τ'(A) fall outside the tolerance.
- **Preuve** : Seed 20: λ'0 = 450 nm, n = 1,484 + 5,6e-15/(4,5e-7)² = 1,5117. proche(1.484, 1.5117, {rel:0.02}) = true (gap 1,8 %). At 500 nm, n = 1,5064 and the gap is 1,5 %: accepted. Also accepted: v = 3e8/1,484 = 2,022e8 against 1,985e8, and τ' in the same ratio. Only 400 nm (n = 1,519, gap 2,3 %) rejects it. lumiere.js l. 373-382 (TOL = {rel:0.02}, l. 18).

## À corriger

### 1. lambda-nu
- **Défaut** : La phrase qui introduit ν se lit « se note v (nu) ». Le commentaire de la dérivation se lit « pour la lumière, N devient v ; dans le vide, v = c », et la question « v = ? ». Au moment même où la leçon présente la nouvelle lettre, l'élève voit la lettre de la célérité. Même défaut au sous-titre de `indice-nu` : « v = 5,0·10¹⁴ Hz · dans le verre : λ = 400 nm », c'est-à-dire une célérité en hertz.
- **Correction** : Comme pour les bloquants : un ν qui se distingue de v, aussi dans les titres et sous-titres des scènes (sv() / titre).
- **Preuve** : lumiere-moteur.js:192-199, 409. Captures /tmp/lecon-lumiere/captures-1280/06-lambda-nu-avant.png (agrandie : /tmp/lecon-lumiere/relecture/nu-crop.png) et /tmp/lecon-lumiere/captures-1280/23-indice-nu-avant.png (agrandie : /tmp/lecon-lumiere/relecture/indicenu-sub.png).

### 2. newton-pari
- **Défaut** : Le second prisme a son angle droit en haut et son arête de 40° en bas à gauche. Le rayon rouge entre par la face gauche, sort par le côté du bas, qui se lit comme la base, puis remonte vers la droite. Pour un élève qui reconnaît un prisme à son sommet en haut, la lumière sort par la base et part vers le sommet, à l'inverse du premier prisme de l'étape d'avant. Le calcul de prismeGeom(flip) est juste, mais le dessin se lit faux.
- **Correction** : Dessiner le second prisme isocèle et retourné, arête nettement en bas, pour que la déviation vers la base se voie.
- **Preuve** : lumiere-scenes-b.js:125-133 (prismeGeom(E2, dir, A, 50, 50, true)). Capture /tmp/lecon-lumiere/captures-1280/22-newton-pari-apres.png, agrandie dans /tmp/lecon-lumiere/relecture/newton-p2.png.

### 3. prisme-pari
- **Défaut** : À la révélation, le rayon le plus dévié est tracé dans la couleur d'accent (rouge), avec l'étiquette « violet » en rouge, tandis que « rouge » est écrit en noir sur un rayon gris. À l'étape suivante (`newton-pari`), le même trait rouge désigne le rouge. Dans une partie sur les couleurs, l'élève voit un rayon rouge nommé violet, puis la même couleur changer de sens d'un écran à l'autre.
- **Correction** : Ne pas mettre le violet à l'accent rouge, par exemple accent neutre ou trait distinct, et garder le même code d'une étape à l'autre.
- **Preuve** : lumiere-scenes-b.js:50 (lV « s-a »), :111 (k === 6 en « k-a ») contre :56/:60 (Newton, rouge en « k-a »). Captures /tmp/lecon-lumiere/captures-1280/21-prisme-pari-apres.png et /tmp/lecon-lumiere/captures-1280/22-newton-pari-apres.png.

### 4. nu-pari
- **Défaut** : 1) Le film de B se trace sur l'axe des temps : sa ligne de repos est l'axe (y = 570), et la sinusoïde coupe les graduations et descend jusqu'aux nombres « 1,0 ». 2) Le texte dit « On filme l'onde », mais le train d'onde reste figé : sur les douze images (bande d'entrée et bande de révélation), rien ne bouge, seule la trace de B s'allonge.
- **Correction** : Donner à y_B sa propre ligne de repos au-dessus de l'axe, comme y_A, et faire avancer le train d'onde pendant que les films se tracent.
- **Preuve** : lumiere-scenes-a.js:267 (ligne B à 570) et :281 (graduations à 570). Captures /tmp/lecon-lumiere/captures-1280/18-nu-pari-apres.png (agrandie : /tmp/lecon-lumiere/relecture/yB.png), /tmp/lecon-lumiere/captures-1280/18-nu-pari-entree-bande.png et /tmp/lecon-lumiere/captures-1280/18-nu-pari-revelation-bande.png.

### 5. L-formule
- **Défaut** : À la révélation, l'étiquette « L/2 » flotte dans le triangle, contre l'hypoténuse, à 130 px de l'écran. Or le côté opposé à θ, celui que la question demande de repérer, est le demi-segment vertical sur l'écran, et il n'est pas désigné.
- **Correction** : Poser « L/2 » le long du demi-segment, sur l'écran, entre l'axe et le bord, avec un crochet.
- **Preuve** : lumiere-scenes-a.js:167 (setT(b.halfL, XE - 130, …)). Capture /tmp/lecon-lumiere/captures-1280/10-L-formule-apres.png, agrandie dans /tmp/lecon-lumiere/relecture/Lsur2.png.

### 6. ecran-pari
- **Défaut** : 1) Au téléphone, l'étiquette « θ = 6,0·10⁻³ rad » recouvre le « L » de « L = 2,4 cm » : on lit « θ = 6,0·10⁻³ rad = 2,4 cm ». Même chevauchement à `L-formule`, avant la question. 2) La règle du banc est graduée « 0 · 0,50 · 1,0 · 1,50 · 2,0 m », avec un nombre de décimales différent d'une graduation à l'autre.
- **Correction** : Écarter ou empiler les deux étiquettes quand la scène est étroite, et graduer la règle avec une seule précision (0 · 0,5 · 1,0 · 1,5 · 2,0).
- **Preuve** : lumiere-scenes-a.js:159 (brL) et :164 (thL). Captures /tmp/lecon-lumiere/captures-390/09-ecran-pari-apres.png (agrandie : /tmp/lecon-lumiere/relecture/tel-09-ecran-pari-apres.png), /tmp/lecon-lumiere/captures-390/10-L-formule-avant.png (agrandie : /tmp/lecon-lumiere/relecture/tel-10-L-formule-avant.png) et /tmp/lecon-lumiere/captures-1280/09-ecran-pari-avant.png (règle).

### 7. produit
- **Défaut** : « Voici tes cinq lectures. » Or `glisse-a` débloque « Suivant » dès trois positions essayées (need: S.ga.size >= 3), et le tableau affiche toujours les cinq lignes. L'élève qui en a essayé trois lit des lectures qu'il n'a pas faites, présentées comme les siennes.
- **Correction** : Dire « Voici les cinq lectures », ou exiger les cinq positions dans `glisse-a`.
- **Preuve** : lumiere-moteur.js:266 et :269. Capture /tmp/lecon-lumiere/captures-1280/12-produit-avant.png.

### 8. q2
- **Défaut** : La copie porte l'étiquette « Sujet 2025 R, Ex. 2, Q1-D ». Quatre écrans plus tôt, `bac2-L` affichait la réponse officielle de cette même question : « 1- (0,5) La fréquence d'une lumière monochromatique ne dépend pas du milieu de propagation : proposition D. » La question du bilan se résout en se souvenant de l'écran précédent, sans raisonner.
- **Correction** : Retirer la ligne 1- des « premières réponses » de `bac2-L`, ou changer la proposition testée dans q2.
- **Preuve** : lumiere-moteur.js:459 et :71. Captures /tmp/lecon-lumiere/captures-1280/27-bac2-L-avant.png et /tmp/lecon-lumiere/captures-1280/31-q2-avant.png.

### 9. bac2-v
- **Défaut** : Seule l'option juste a trois chiffres significatifs (« 2,25·10⁸ » contre « 4,0·10⁸ » et « 3,0·10⁸ »). C'est aussi exactement la célérité affichée à l'étape `indice` pour n = 1,33 : on peut la choisir par simple correspondance. De plus, le retour et la révélation écrivent « 3·10⁸/1,33 = 2,25·10⁸ », alors que 3/1,33 donne 2,26 : l'élève qui vérifie à la calculatrice ne retrouve pas le nombre.
- **Correction** : Donner aux trois options la même précision et écrire un calcul qui tombe juste avec les valeurs affichées : 3,00·10⁸/1,33 = 2,26·10⁸, ou n = 4/3.
- **Preuve** : lumiere-moteur.js:64, 493-497 ; lumiere-outils.js:172-173. Captures /tmp/lecon-lumiere/captures-1280/29-bac2-v-avant.png et /tmp/lecon-lumiere/captures-1280/17-indice-avant.png.

### 10. bac2-v
- **Défaut** : The right answer's feedback and the `apres` text say « 3·10^8 / 1,33 = 2,25·10^8 m·s⁻¹ ». That equality is false: 3·10^8/1,33 = 2,256·10^8, which is 2,26·10^8. The tool divides by the unrounded n_L = 2,4/1,8 = 1,3333 but displays 1,33.
- **Correction** : Either write the division that matches: v_L = c/n_L = c·L′/L = 3·10^8 × 1,8/2,4 = 2,25·10^8 m·s⁻¹. Or show 2,26·10^8 m·s⁻¹ and compute it from the rounded 1,33.
- **Preuve** : S25.n = L/Lp = 1,33333; S25.v = 2,25·10^8. 3e8/1.33 = 2,2556·10^8. lumiere-moteur.js l. 493 and 497.

### 11. exercice 4
- **Défaut** : In the « a » and « fil » forms, the decoy rep×10³ carries the feedback « Tu as laissé a en mètres ou L en centimètres ». Neither error gives that value. Leaving a in metres gives rep/10³ in the mm field; using L in cm gives rep/10². The diagnosis does not match the number.
- **Correction** : Replace the decoy with rep/1e3 (a left in metres) or rep/1e2 (L in cm), each with its own feedback.
- **Preuve** : Draw λ = 450 nm, D = 2 m, L = 2,25 cm: answer 0,08 mm, decoy 80. With L = 2,25 (cm used as m): a = 8·10⁻⁷ m = 8·10⁻⁴ mm. lumiere.js l. 207 and 213.

### 12. exercice 5
- **Défaut** : In the « L = f(D) » form, qb has the decoy lamNm/2 with the feedback « Tu as multiplié par 2 au lieu de diviser ». Multiplying by 2 instead of dividing gives λ = 2·p·a, which is 4× the answer, not half.
- **Correction** : Use v: lamNm * 4 for this feedback. Or keep lamNm/2 and write a feedback that produces it (dividing by 4).
- **Preuve** : Seed tested: answer 532 nm, decoy 266 nm with that feedback. λ = p·a/2, so 2·p·a = 2128 nm. lumiere.js l. 276.

### 13. onde
- **Défaut** : The [[diffraction]] card defines diffraction as the spreading caused by « une ouverture ou un obstacle de dimension inférieure ou égale à sa longueur d’onde ». The same step teaches that a 0,10 mm slit, about 170 λ, clearly diffracts light (decoy feedback « un faisceau trop large pour diffracter » and the `apres` text).
- **Correction** : Rewrite the definition without the a ≤ λ threshold: « … qui rencontre une ouverture ou un obstacle : elle s’étale derrière lui, d’autant plus que la dimension est proche de sa longueur d’onde ».
- **Preuve** : lumiere-moteur.js l. 570 (card `diffraction`) against l. 163 and 165 (ONDE.rapport = 170).

### 14. exercice 7
- **Défaut** : In the « prisme » form, q2 (v_j) has two decoys of the same value: CL and l0·nuJ = c exactly. The second, « Tu as pris la longueur d’onde du vide », is always dropped, so that error is never diagnosed.
- **Correction** : Keep one decoy at c with a feedback covering both causes, or replace the second with a value reached by another error (for example lj·CL/lj).
- **Preuve** : l0·(CL/l0) = CL. lumiere.js l. 339.

### 15. theta
- **Défaut** : Values written by hand in the feedback: « Tu as divisé 600 par 0,10 ». The `produit` step does the same in its hint: « Compare les lignes 0,300 mm et 0,150 mm ». Today they match LAM, THETA.a and GLISSE_A.as, but they are not computed.
- **Correction** : Use `${lamS}` / `${thA}` and `${gaA[0]}` / `${gaA[2]}`.
- **Preuve** : lumiere-moteur.js l. 235 and 275-276.

### 16. bac-ed
- **Défaut** : The data in the TeX lines are written by hand (3×10^8, 589×10^-9, 355×10^-9, 474×10^-9 × 3,91×10^14, 2×6×10^-7×2/3×10^-2), while S21 holds them. They agree with the source and with S21 today.
- **Correction** : Interpolate S21.lam0J, S21.lamJ, S21.lamR, S21.nuR, S21.lam, S21.Di and S21.Li.
- **Preuve** : lumiere-moteur.js l. 449-454 against lumiere-outils.js l. 166.

### 17. indice-nu
- **Défaut** : The right answer's feedback gives the speed with no unit: « v = λ·ν = 2,0·10^8, puis n = … ».
- **Correction** : `v = λ·ν = ${inuV} ${um}`.
- **Preuve** : lumiere-moteur.js l. 414 (inuV = e8(...) with no unit).

### 18. dispersion
- **Défaut** : The scene labels the two speeds « v = 1,99·10^8 » and « v = 1,96·10^8 » with no unit.
- **Correction** : Add sv(um) to vt1 and vt2.
- **Preuve** : lumiere-moteur.js l. 371 (vt1, vt2).

### 19. q3
- **Défaut** : Decoy 3 says « θ = a/λ, donc λ = a·D/(2L) ». The derivation does not follow from its own error: with θ = a/λ and tan θ = L/(2D), you get λ = 2aD/L; with the copy's L/D, λ = aD/L. The decoy's « donc » teaches a false derivation step.
- **Correction** : Write « la formule : θ = a/λ, donc λ = 2a·D/L ».
- **Preuve** : a/λ = L/(2D) gives λ = 2aD/L.

### 20. exercice 7
- **Défaut** : « Prisme » form: the statement of q3 prints v_j = … m·s⁻¹, which is exactly the answer to q2. All the questions show on the same screen (ExercicesPilote.tsx l. 453), so q2 can be answered by copying it. The file header says the opposite (« Aucune question ne redonne une valeur qu'une question précédente fait trouver »).
- **Correction** : In q3, give only v_r, or say « Avec ta valeur de v_j et v_r = … », or ask for v_r in q2 and compare it with v_j in q3.
- **Preuve** : Seed 7: q2 expects v_j = 1,976e8 m·s⁻¹; the stem of q3 reads « Les célérités dans le verre sont v_j = 1,98 × 10^8 … et v_r = 2,01 × 10^8 ». lumiere.js l. 340.

### 21. exercice 6
- **Défaut** : q1 can be answered from the statement alone. The statement lists the equipment (laser, slit of adjustable width, screen, ruler). Two of the three options come from that list, and only the right answer (« une lentille / un prisme / un récepteur à ultrasons ») is missing from it. The two decoys also carry the error label « lentille, prisme ou récepteur à ultrasons dans le montage », which describes the opposite mistake (judging the screen or the slit to be useless).
- **Correction** : Change the statement to « On dispose du matériel suivant : laser, fente réglable, écran, règle, <intrus>, <second intrus> » and ask which elements are needed. Or drop the list from the statement. Relabel the decoys (« élément indispensable jugé inutile »).
- **Preuve** : Seed 1: statement « On dispose d'un laser, d'une fente de largeur réglable, d'un écran et d'une règle graduée », options « une fente de largeur réglable | un écran | *un prisme ». lumiere.js l. 297-298, 308.

### 22. exercice 2
- **Défaut** : The worked correction gives ν and v to 2 significant figures (S2) from data given to 3 (633 nm, 1,47, c = 3,00×10^8). For n = 2,42, the value shown in the correction (v = 1,2 × 10^8 m·s⁻¹) is itself rejected by the 2 % tolerance. A student who copies the method of the correction gets marked wrong.
- **Correction** : Use S3 for ν and v in the correction, as template 7 does (3 significant figures, the same as the data).
- **Preuve** : Seed 9: n = 2,42, v = 3e8/2,42 = 1,2397e8. The correction shows « 1{,}2 \times 10^{8} »: gap 3,2 % > 2 %. For n = 1,47, 2,0e8 sits exactly at the 2 % limit. lumiere.js l. 143-144 (S2).

### 23. exercice 3
- **Défaut** : Two defects in q1. (a) The feedback for the decoy « nanomètres et millimètres non convertis » has hard-coded figures: « Tu as divisé 600 par 0,10 », whatever the draw. (b) The correction gives θ to 2 significant figures, and for 4 of the 35 (λ, a) pairs that rounded value is rejected by the 2 % tolerance.
- **Correction** : (a) Build the feedback with nb(lam*1e9,0) and nb(a*1e3,3). (b) Use S3 in the correction, or a tolerance that accepts 2 significant figures.
- **Preuve** : (a) Seed 1: λ = 633 nm, a = 0,04 mm, decoy 633/0,04 = 15825, feedback « 600 par 0,10 » (l. 162). (b) Seed 16: θ = 0,01055 rad, correction 1,1×10⁻² (gap 4,3 %). Seed 7: 0,01125 gives 1,1×10⁻² (2,2 %). Seed 12: 0,0133 gives 1,3×10⁻² (2,3 %). (450; 0,2) gives 2,3×10⁻³ (2,2 %). l. 174 (S2).

### 24. exercice 4
- **Défaut** : Decoys whose value does not match the error they name. In the « a » and « fil » forms, the value rep×1e3 (for example 80) is attached to « Tu as laissé a en mètres ou L en centimètres ». Those two mistakes give rep/1000 and rep/100, not rep×1000 (80 is the value in µm). In the « a » form, the inverted-ratio decoy (L/(2λD))·1e3·1e-6 = 12,5 matches no calculation a student would do (the inversion gives 12 500 m⁻¹). In the « lam2 » form, the additive decoy λ1 + (L2−L1)·1e4 mixes cm and nm and carries the label « unités non converties », while its feedback says « on multiplie, on n'ajoute pas ». Also in q1, the decoy D/(L/2) carries the label « a/λ au lieu de λ/a ».
- **Correction** : Unconverted units: use rep/1e3 (a given in m) or rep/100 (L in cm) as the value, with the matching feedback, or drop the decoy. Inverted ratio: use L/(2λD) in m⁻¹, or drop it. Relabel the additive decoy and the D/(L/2) decoy with their own labels (« proportionnalité prise pour une différence », « tangente inversée »).
- **Preuve** : Seed 12 (« a »): λ = 450 nm, D = 2 m, L = 2,25 cm, a = 0,08 mm. Decoys 0,04 (right), 12,5 (no matching calculation), 80 (feedback wrong: L in cm gives 8e-4 mm, a in m gives 8e-5). Seed 4 (« lam2 »): 532 + 0,27 cm × 1e4 = 559. lumiere.js l. 194, 207, 213, 219.

### 25. exercice 5
- **Défaut** : Several defects. (1) The title « Vérifier θ = λ/a avec des mesures » gives the answer to q1 in the « invA » form, whose right option is « … : la relation θ=λ/a est vérifiée ». It is also the only option that carries a formula. (2) In the « D » form, the decoy λ/2 has the feedback « Tu as multiplié par 2 au lieu de diviser ». Multiplying by 2 gives 2pa = 4λ, not λ/2. (3) The correction has no line for q1. (4) In the « invA » form, the correction rounds p to 2 significant figures and then shows λ computed from the exact slope, so its arithmetic is wrong. (5) The decoys « L ne dépend pas de a/D : la tache est une ombre » carry the label « droite qui ne passerait pas par l'origine ».
- **Correction** : Give a neutral title (« Exploiter une série de mesures »). Remove the formula from the right option, or put one in every option. Make the λ/2 feedback say « tu as divisé par 4 (demi-largeur et facteur 2) », or use the value 2pa = 4λ with the current feedback. Add a correction line for q1. Show λ from the rounded p, or give p to 3 significant figures. Relabel the « ombre » decoys.
- **Preuve** : (2) Seed 1: a = 0,08 mm, p = 1,33 cm/m, λ = 532 nm, decoy 266. (4) Seed 7: « p ≈ 0,21 cm·mm = 2,1×10⁻⁶ m² », then « λ = 2,1×10⁻⁶/(2×2) = 532 nm », but 2,1e-6/4 = 525 nm. lumiere.js l. 242, 263, 276, 280-284.

### 26. exercice 1
- **Défaut** : The title « Aspect ondulatoire, couleurs, indice, dispersion » answers the question « … met en évidence que la lumière a un aspect… » (answer « ondulatoire »). Three decoys carry the wrong label: « visible » (UV/IR questions) is labelled « ultraviolet et infrarouge échangés »; « son indice vaut 1 » is labelled « dispersif pris pour absorbant »; « n'est formée que de deux radiations différentes » is labelled « le prisme créerait les couleurs », while its feedback talks about the number of radiations. The correction only restates the answer, with no reason.
- **Correction** : Give a neutral title (« Questions de cours sur la lumière »). Labels: « visible mal borné », « dispersif confondu avec le vide », « monochromatique et polychromatique confondues ». Add one sentence of reasoning to each line of the correction.
- **Preuve** : Seed 1: question « aspect » drawn under that title. lumiere.js l. 68, 76, 83, 91, 93, 99, 110.

### 27. exercice 7
- **Défaut** : Error labels that do not match the decoys. Prism: c·λ0 is labelled « v/c au lieu de c/v »; v = c (vacuum speed kept) is labelled « n·c au lieu de c/n »; « non dispersif » is labelled « λ inchangée d'un milieu à l'autre ». Fibre: ℓ/τ with τ in µs, and τ/ℓ, are labelled « v/c au lieu de c/v ». Fibre-disp: λ'0 left in nm, v/ℓ and τ in ms are all labelled « v/c au lieu de c/v ». Liquid: v = c is labelled « n·c au lieu de c/n ».
- **Correction** : Add the matching labels to `erreurs` (« longueur d'onde du vide utilisée dans le milieu », « célérité du vide gardée », « durée non convertie », « nanomètres non convertis ») and attach each decoy to its own.
- **Preuve** : lumiere.js l. 337, 339, 341, 354, 365, 378, 382.

### 28. exercice 6
- **Défaut** : Other mismatched labels. « laser, écran, fente » (wrong order) is labelled « écran contre la fente ». « éteindre la lumière de la salle pour mieux le voir » is labelled « laser dirigé vers un œil ».
- **Correction** : Labels « ordre du montage inversé » et « précaution confondue avec un confort d'observation ».
- **Preuve** : lumiere.js l. 300, 304.

## À discuter

### 1. vide
- **Défaut** : La scène est fixe : le marteau ne bouge pas, aucun son n'est figuré, et rien ne montre que le son s'est tu. La phrase « Tu as vu le marteau frapper dans le vide » renvoie à la leçon précédente. Le retour du leurre (« le son s'est tu dans le vide ») s'appuie sur une observation que cet écran ne fait pas. L'option juste est aussi la plus longue.
- **Correction** : Faire frapper le marteau, avec une mention « on ne l'entend plus », ou rappeler l'observation sonore dans le texte.
- **Preuve** : lumiere-scenes-a.js:286-306 (K.ham jamais animé). Bande /tmp/lecon-lumiere/captures-1280/05-vide-entree-bande.png (six images identiques).

### 2. bleu-pari
- **Défaut** : Le texte annonce un laser bleu, mais l'éventail et la tache restent dessinés en rouge, la couleur du premier laser. Dans une leçon sur la longueur d'onde et les couleurs, le dessin contredit le texte.
- **Correction** : Teinter l'éventail de cette étape autrement, ou ajouter une mention « laser bleu » sur la scène.
- **Preuve** : Capture /tmp/lecon-lumiere/captures-1280/04-bleu-pari-apres.png.

### 3. bleu-pari
- **Défaut** : La suite de `onde`, juste avant ce pari, affirme : « La diffraction est d'autant plus marquée que a s'approche de λ ». Le retour du leurre de `onde` dit de même : « plus a s'approche de λ, plus l'étalement est fort ». Avec une λ plus courte pour la même fente, cette phrase donne le sens du pari en une ligne de raisonnement.
- **Correction** : Garder cette règle pour la révélation de `bleu-pari`.
- **Preuve** : lumiere-moteur.js:163, 165. Index /tmp/lecon-lumiere/captures-1280/index.json (étape 3, apresReponse).

### 4. dispersion
- **Défaut** : Le leurre « aucune : les deux vont à c/1,52 » est contredit par le sous-titre, qui affiche deux indices différents (1,51 et 1,53). Il n'attrape qu'un élève qui ne lit pas l'écran, et 1,52, une moyenne, n'apparaît nulle part.
- **Correction** : Remplacer ce leurre par une erreur réelle, par exemple v = c·n (le violet le plus rapide).
- **Preuve** : lumiere-moteur.js:371, 379. Capture /tmp/lecon-lumiere/captures-1280/20-dispersion-avant.png.

### 5. onde
- **Défaut** : Le panneau n'a aucun texte : la question « Ce qu'on voit sur l'écran, c'est… » arrive sous un double filet, sans phrase d'introduction. L'option juste renvoie à « la cuve », que l'écran ne montre qu'après la réponse.
- **Correction** : Une phrase d'entrée qui rappelle la cuve de la leçon précédente.
- **Preuve** : lumiere-moteur.js:156. Capture /tmp/lecon-lumiere/captures-1280/03-onde-avant.png.

### 6. rappel
- **Défaut** : « Mi-parcours : une pause, puis un rappel. » Aucune pause n'est proposée : la question arrive tout de suite. Le texte promet un écran qui n'existe pas.
- **Correction** : Supprimer « une pause », ou proposer réellement la pause.
- **Preuve** : lumiere-moteur.js:320. Capture /tmp/lecon-lumiere/captures-1280/16-rappel-avant.png.

### 7. fin
- **Défaut** : Au téléphone, la fiche « Ce que tu as compris » est dessinée dans la scène réduite : les lignes font environ 8 px de haut. Le récapitulatif, qu'on veut lire et relire, est à peine lisible à 390 px.
- **Correction** : Mettre le récapitulatif dans le panneau, ou agrandir la scène `end` sur petit écran.
- **Preuve** : Capture /tmp/lecon-lumiere/captures-390/33-fin-entree.png (planche /tmp/lecon-lumiere/relecture/tel-6.png).

### 8. bac
- **Défaut** : À 1280×800, la troisième option (« égaler la pente à 2a/λ ») est sous la ligne de flottaison du panneau, derrière les boutons : l'élève voit deux options. Le parcours signale aussi un panneau qui déborde aux étapes 6, 7, 8, 10, 17, 19, 22, 23, 25, 26, 27 et 28.
- **Correction** : Raccourcir l'énoncé cité ou le replier, pour que les trois options tiennent à l'écran.
- **Preuve** : Capture /tmp/lecon-lumiere/captures-1280/25-bac-avant.png ; /tmp/lecon-lumiere/parcours-desktop.txt.

### 9. exercice 1
- **Défaut** : The « cond » item takes the 2012 R answer key as its right answer: « petite, de l’ordre de la longueur d’onde ». The lesson shows the opposite (step `onde`): a 0,10 mm slit, about 170 λ, gives clear diffraction, and the step argues against the reading « trop large pour diffracter ».
- **Correction** : Keep the 2012 R answer key but add to the feedback/correction: « plus a est proche de λ, plus la diffraction est marquée ; avec la lumière, quelques dixièmes de millimètre suffisent ».
- **Preuve** : lumiere.js l. 102 against lumiere-moteur.js l. 163; plan lumiere.md l. 112-113 (deliberate choice).

### 10. exercice 4
- **Défaut** : In the « lam2 » form, λ₁ = 450 nm × 0,8 gives a second laser at 360 nm, ultraviolet. The statement describes it like a visible laser making a spot on an ordinary screen.
- **Correction** : Exclude factor 0,8 for λ₁ = 450 nm, or keep λ₂ inside 400-800 nm.
- **Preuve** : Draw found: λ₁ = 450 nm, L₁ = 1,8 cm, L₂ = 1,44 cm, answer 360 nm. lumiere.js l. 216.

### 11. montage
- **Défaut** : In the front view of the screen, the secondary spots have width L/2 but are centred at ±L. They span 0,75L to 1,25L, leaving a dark band between L/2 and 0,75L. Physically, the first secondary spot runs from L/2 to L (centre at 0,75L).
- **Correction** : Centre the secondary spots at ±0,75·L (dpos = sg·0.75·L·FS) if the view is meant to stay physically right.
- **Preuve** : lumiere-scenes-a.js l. 364-366: dpos = sg·L·FS, wl = L·FS·0,5.

### 12. exercice 6
- **Défaut** : « une lentille » is given as the item that « n’a pas sa place » in a diffraction setup. A converging lens is used in some setups (Fraunhofer observation in its focal plane). The claim is only true for the bac setup.
- **Correction** : Change the question to « … dans le montage du programme (laser, fente, écran) », or keep only the prism and the ultrasound receiver as intruders.
- **Preuve** : lumiere.js l. 296-297.

### 13. exercice 4
- **Défaut** : The values in the statement lose their significant figures through nb(), which drops trailing zeros (« L = 3 cm », « D = 2 m », « a = 0,1 mm »), while the correction writes S3(a) = 1,00×10⁻⁴. In the « lam2 » form, λ1 = 450 nm × 0,8 gives a second « laser » at about 360 nm (UV), whose spot would not be visible on the screen.
- **Correction** : Write the printed values with fixed significant figures (frTex(x, d)). Leave out the factor 0,8 when λ1 = 450 nm.
- **Preuve** : Seed 15: « L = 3 cm ». Seed 7: « a = 0,1 mm ». l. 196, 216.

### 14. exercice 4
- **Défaut** : q1: the parenthesis « (dans le triangle de l'axe au bord de la tache) » almost gives away the half-width, which is the very point being tested (L vs L/2).
- **Correction** : Define θ in the statement (« θ, l'écart angulaire entre l'axe et le bord de la tache ») and ask about tan θ without the parenthesis, or add a figure.
- **Preuve** : lumiere.js l. 193.

### 15. exercice 3
- **Défaut** : The statement prints a = « 0,04 mm » (1 significant figure); the correction writes 4,00×10⁻⁵ m.
- **Correction** : Print a with a fixed number of decimals (0,040 mm).
- **Preuve** : Seed 1, l. 171 vs l. 174.

### 16. exercice 7
- **Défaut** : « Fibre » form: τ = 1,00 µs is printed « 1 µs » (seed 11). « Liquide » form: the notation λ_a (air) sits next to the slit width a in the same formula L' = 2λ_aD/(n a).
- **Correction** : Print τ with 3 significant figures. Rename the wavelength in air λ_0 or λ_air.
- **Preuve** : Seed 11: ℓ = 200 m, n0 = 1,50, « τ = 1 µs ». l. 347-349, 362.

### 17. exercice 6
- **Défaut** : « une lentille » as the element that has no place is open to debate: some diffraction setups use one (a beam expander, observation in the focal plane).
- **Correction** : Keep the prism and the ultrasound receiver only, or replace the lens with an unambiguous item (a microphone, for instance).
- **Preuve** : l. 296.

## Ce qui n'a pas été vérifié

Écran : Décompte : 4 bloquants (dont 3 viennent d'une même cause, ν et v rendus par le même glyphe), 9 à corriger, 8 à discuter.

Les deux détecteurs, pilotes-fuites et pilotes-fuites-ecran, n'ont rien signalé (0 et 0) : il n'y avait aucun signalement à confirmer ou écarter. Le défaut de `bac2-L` leur a échappé.

Non vérifié :
- Les pages d'exercices (/pilote/lumiere/exercices) : aucune capture regardée, donc aucun constat « exercice n ».
- Le thème sombre au bureau et le thème clair au téléphone.
- Au téléphone : le parcours des réponses fausses et les bandes d'animation. Je n'ai regardé que les captures « avant » et deux captures « après ».
- Les bandes : seulement celles de sav-test (entrée), fente-pari, bleu-pari, vide, spectre, ecran-pari, nu-pari (entrée et révélation) et prisme-pari. Aucune autre bande regardée image par image.
- Le curseur de glisse-a : seulement sa capture finale. Je n'ai pas vérifié en mouvement que la fente dessinée s'ouvre.
- Les fiches de mots (bulles « diffraction », « Arago », etc.), le mode Voix, « Rejouer l'étape » et le retour arrière.
- La justesse scientifique des nombres et des sujets cités, confiée aux deux autres lecteurs. Exception : l'arithmétique de bac2-v, qui se voit à l'écran.
- Les en-têtes dupliqués sur les captures téléphone (« bac. » par-dessus le titre) : probablement un effet de la capture pleine page avec en-tête collant, non jugé et non vérifié dans un vrai navigateur mobile.
- Réponses fausses faites sur 13 questions au total : second essai sur vide, spectre, L-formule, lambda-milieu, dispersion, bac2-L, bac2-v, q2 ; deux erreurs puis révélation sur vide, theta, produit, dispersion, bac2-L, q2. Les autres retours d'erreur sont lus dans le code seulement.

Mes scripts et captures sont dans /tmp/lecon-lumiere/relecture. Le serveur que j'ai lancé sur le port 5502 a été arrêté par ses numéros de processus. Aucun fichier du dépôt n'a été modifié : la compilation a écrit .next, ignoré par git, et `git status` est propre. Science : History in the cards (`c`, `diffraction`, `arago`, newton-pari): I did not check Fizeau's value and dates (« 1848-1849 », « environ 313 000 km/s, à peu près 4,5 % trop »; some sources give 315 000 km/s and 1849 only), Grimaldi 1665, Arago and Poisson 1818-1819, or the exact wording of the translated Newton quote. I also did not check the « Programme PC et SM » note in the `em` card.

Other sources: I did not open the 2012 R reference (« 2012 R Q4 » in cheveu-pari). The 2023 R references (580 nm, Q1-C) and the 2021 N and 2025 R quotations I compared only with the transcriptions in docs/sujets, not with the scans.

Rendering: I did not check the TS/TN output (radioactivite-outils) in the `apres` TeX of lambda-nu, theta and indice-nu, or what the browser actually draws (prism geometry, Newton's second prism, train-of-waves films).

Exercises: I ran exercises 3, 4, 5 and 7 on a limited number of seeds. I did not run exercises 1, 2 and 6 systematically; I only read them.

Checked by computation: every value in lumiere-outils (SAV, ENIGME, BLEU, LAMNU, THETA, ECRAN, LFORM, GLISSE_A, CHEVEU, DROITE, RAPPEL, INDICE, MILIEU, DISP, INDICE_NU, S21, S25, COPIE_Q1), the decoys of every lesson step, and the 2021 N and 2025 R mark schemes (3 and 2,5 points).

Files: /home/user/BAC/.claude/worktrees/wf_425d6d71-4d2-4/web/src/components/pilote/lumiere-moteur.js, /home/user/BAC/.claude/worktrees/wf_425d6d71-4d2-4/web/src/components/pilote/lumiere-outils.js, /home/user/BAC/.claude/worktrees/wf_425d6d71-4d2-4/web/src/components/pilote/exercices/lumiere.js, /home/user/BAC/.claude/worktrees/wf_425d6d71-4d2-4/web/src/components/pilote/lumiere-scenes-a.js Exercices : I did not check how anything renders: KaTeX, the SVG figures at phone width, or how easy the graph of template 5 is to read on a grid. I did not check how the referential capacity identifiers map to the curriculum framework (`C(...)`). I did not compare the exam paper sources cited in the comments. I read the lesson only for the bounds of the visible range (400–800 nm, lumiere-outils.js) and not for its conventions on significant figures. Method: I ran the project's checker (pilotes-exercices.mjs, 300 draws; « aucun défaut »). For each of the 7 templates, I drew 20 to 24 seeds and read in full seeds 1-3 of templates 2 and 3, seeds 1-2 and 7-8 of template 5, and the listed draws of the others. I also ran a script over 2000 seeds that compares every decoy with the answer, and the 2- and 3-significant-figure roundings with the tolerance. I made no edits and no commits.

## Vérification, tour 1

Points repris de la relecture du tour 2 (1 bloquant, 5 à corriger, 2 à discuter).

- `lambda-milieu` (bloquant) : corrigé. *v* en italique prend la police des formules (`.nu`, KaTeX_Math), où il ne ressemble plus à ν : dans les retours, les spans `.nw`, les indices, les lignes de dérivation, les `apres` en HTML et les fiches de mots (`ix` et la fiche dans `lumiere-moteur.js`). Vu à l'écran sur `lambda-milieu`, `indice`, `indice-nu`, `dispersion`.
- `bac2-L` : corrigé. Quand la figure est symbolique, θ est posé à y = zy + 38, près de son arc, au-dessus de la flèche D ; hors figure symbolique il reste sous le rayon (zy + 68).
- `nu-pari` : corrigé. Le film de A avance avec le même temps que le train (tracé jusqu'à `fB` pendant la révélation) : A n'oscille plus avant l'arrivée de l'onde. Reste une coupure franche au début de la révélation : on passe de l'état fini (train complet, `y_A` complet) à un rejeu depuis t = 0.
- `newton-pari` : corrigé autrement. Le second prisme est dessiné au minimum de déviation : le rayon y court parallèle à la base, la base est en haut, l'arête est nettement le point le plus bas. Les angles viennent de `nDe` et de A. Le rayon intérieur et la sortie sont calculés avec la même loi.
- `dispersion` : corrigé. Les étiquettes de vitesse passent sous chaque courbe (le mot « verre » reste lisible, 1280 et 390 px).
- `onde` : corrigé. Légende « la cuve », arcs de la vignette rognés au cadre, et le leurre « un faisceau trop large pour diffracter » a son propre indice (« Combien de λ fait la fente ? La tache a-t-elle grandi ? »).
- `bac-ed` (à discuter, lisible) : corrigé. Commentaire de 3.1 raccourci : « θ de l'axe au bord ; tan θ ≈ θ ».
- `prisme-pari` (à discuter) : corrigé. Le rayon rouge est tracé en dernier.
