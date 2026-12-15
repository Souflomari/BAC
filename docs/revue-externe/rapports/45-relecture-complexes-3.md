# Relecture de la leçon complexes-3 (tour 1, commit fdeb85d)

Rapport enregistré tel quel (texte des relecteurs, en anglais ou en français selon l'auteur du point).
Trois listes : bloquants, à corriger, à discuter ; puis ce qui n'a pas été vérifié.

## Bloquants

Aucun.

## À corriger

### 1. bac-b : leurres plus grands que 1
- **Défaut** : The two wrong options are √6 + √2 ≈ 3,86 and √6 − √2 ≈ 1,035. Both are greater than 1, so neither can be a cosine. The fraction (√6 + √2)/4 is the only possible value of cos π/12, and the only option with a fraction bar. The student can choose without identifying anything. The hint for the first wrong option even says it : « Un cosinus peut-il dépasser 1 ? ». Code : `complexes-3-moteur.js:207-209`.
- **Correction** : Replace at least one wrong option with a value below 1 that comes from a real mistake, for example (√6 + √2)/2 (divide by |b| or |c| instead of the modulus 4) or (√6 − √2)/4 (cos and sin swapped, modulus divided).
- **Preuve** : `/tmp/lecon-complexes-3/captures-1280/18-bac-b-avant.png` ; `/tmp/lecon-complexes-3/relecture/faux/1280-18-bac-b-faux1.png`.

### 2. cercle-module : la fenêtre dépend de la réponse
- **Défaut** : Before the answer, the frame shows x from −3,6 to 5,6 and y from −5,6 to 1,8 (VUES.cm, `complexes-3-outils.js:269`). This window is built around the right circle : centre (1, −2), radius 3. The point −1 + 2i (wrong option 1) is off the frame, since y = 2 is not drawn. A circle of radius 6 (wrong options 1 and 2) would not fit. The screen contradicts the wrong options before the student chooses (same kind of defect as example 11).
- **Correction** : Use a window that does not depend on the answer, symmetric around O (for example −7…7 on both axes), or one that holds every option.
- **Preuve** : `/tmp/lecon-complexes-3/captures-1280/15-cercle-module-avant.png`.

### 3. q4 : la lettre a change de valeur
- **Défaut** : The bilan copy writes « a = 2e^{iπ/12} = (√6 + √2)/2 + i((√6 − √2)/2) ». In part 07, which the student has just finished, a was 4e^{iπ/12} = (√6 + √2) + i(√6 − √2), and that value is still on the bac-b and bac-copie screens. The same letter now stands for a different number. A student who remembers a = 4e^{iπ/12} will look for the error at « 2e^{iπ/12} », not where it is. Code : `complexes-3-moteur.js:259`.
- **Correction** : Name the copy's number with a different letter (w = 2e^{iπ/12}), or base the copy on the a of part 07 (4e^{iπ/12}, cos π/12 = √6 + √2).
- **Preuve** : `/tmp/lecon-complexes-3/captures-1280/25-q4-avant.png` ; `19-bac-copie-entree.png`.

### 4. rappel : le rappel teste l'écran précédent
- **Défaut** : The « mid-point recall » asks e^{i2x} + e^{−i2x} = ?. The exact equality « e^{i2x} + e^{−i2x} = 2cos 2x » is in the feedback of carre (step 8) and of sin-carre (step 9, two screens earlier). The general form e^{ikx} + e^{−ikx} = 2cos(kx) is also on euler-nom. The recall therefore tests the memory of the screen just read, not retrieval after a gap. Code : `complexes-3-moteur.js:125, 135, 145-149`.
- **Correction** : Ask the recall about something that has not been rewritten in the last screens (for example e^{i3x} − e^{−i3x}, or the linearised form of cos²x), or remove the equality from the sin-carre feedback.
- **Preuve** : `09-sin-carre-apres.png` puis `11-rappel-avant.png`.

### 5. mediatrice : « la première partie »
- **Défaut** : « Dans la première partie, |z − a| est la distance AM. » In this lesson, part 01 (« Ce qu'il faut savoir ») is about the conjugate, not distance. The distance |z − a| was taught in the first complexes lesson (`complexes-moteur.js:252`, step 'cercle'). The student will look for something on this page that is not here. Code : `complexes-3-moteur.js:164`.
- **Correction** : Write « Dans la première leçon sur les complexes » (or recall it directly : « |z − a| est la distance AM »).
- **Preuve** : `13-mediatrice-avant.png`.

### 6. mediatrice-calc : l'équation après la question
- **Défaut** : The panel reads : « Cherche l'ensemble des points M d'affixe z tels que : », then the bold question « L'ensemble des points M est… », and only then the block |z − 2i| = |z + 2|. The equation that ends the first sentence comes after the question, so the reading order is broken. Code : `complexes-3-moteur.js:172` (tex rendered after text).
- **Correction** : Put the equation inside the first sentence (inline), or put the question after the block.
- **Preuve** : `14-mediatrice-calc-avant.png` ; téléphone : `captures-390/14-mediatrice-calc-avant.png`.

### 7. euler-somme : le cercle unité coupe les graduations ±1 ; étiquettes trop petites au téléphone
- **Défaut** : The unit circle runs exactly through the graduations 1 and −1 on both axes : the figures « 1 » and « −1 » are crossed by the circle's line. This is the same on euler-diff, euler-nom, and on the phone (dark theme). The figure's point labels at 390 px are about 7 px tall, with an exponent « iπ/4 » of about 5 px, which cannot be read. Code : CIRCS.u1 and VUES.u, `complexes-3-outils.js:266, 305`.
- **Correction** : Move the graduation labels of ±1 off the circle (outside, or with a background halo), and raise the point labels and their exponents to the scene's minimum size on the phone.
- **Preuve** : `relecture/zoom-05.png` ; `relecture/z390-05.png` ; `relecture/z390-06.png`.

### 8. bac-a : le cercle de rayon 4 déborde
- **Défaut** : The circle of radius 4 through a is drawn in full, outside the bac20 window (x ≥ −1,2, y ≥ −1,2). Its arc goes to the left edge of the scene (x ≈ −2,8) and below the axes. It crosses the graduation « 4 » and the label « axe des réels », through the middle of « des » on the phone. Visible on bac-a, bac-b and bac-copie. Code : CIRCS.bac2 and VUES.bac20, `complexes-3-outils.js:270, 307`.
- **Correction** : Clip the circle to the axis window (or draw only the arc from 0 to π/2), and move « axe des réels » away from the point (4, 0).
- **Preuve** : `18-bac-b-avant.png` ; `relecture/z1280-18.png` ; `relecture/z390-18.png`.

### 9. mediatrice : la droite x = 1 recouvre la graduation 1 et l'étiquette de l'axe
- **Défaut** : At the reveal, the red line x = 1 covers the graduation « 1 » of the real axis and cuts through the label « axe des imaginaires » (it starts on the « i » of « imaginaires »). Code : LINES.med, `complexes-3-outils.js:300` (window med, line 267).
- **Correction** : Stop the line below the axis label and move the graduation 1 aside (or give it a halo).
- **Preuve** : `relecture/zoom-13.png`.

### 10. cercle-module : l'étiquette Ω sur l'axe
- **Défaut** : At the reveal, the label « Ω(1 − 2i) » placed on the left (pos 'l') sits on the imaginary axis : the axis line runs through « Ω( ». Code : PTS.cm, `complexes-3-outils.js:283`.
- **Correction** : Place the label above the centre (pos 'u'), or give it a background halo.
- **Preuve** : `relecture/zoom-15.png`.

### 11. bac-2-b : formules coupées au milieu dans l'énoncé cité
- **Défaut** : In the quoted exam statement, KaTeX breaks the formulas in the middle. « tan(π/12) = 2 − » sits at the end of the line and « √3 » starts the next one. « (1 − i)(1 + √3 i)/(2√2) = » is followed by « e^{iπ/12} » on the next line. Same on bac-2 (« u = 1 + / (2 − √3)i ») and on the phone. Code : enonce23b, `complexes-3-moteur.js:286`.
- **Correction** : Make each formula of the statement unbreakable (nowrap block, or a display formula on its own line after « Montrer que : »).
- **Preuve** : `21-bac-2-b-avant.png` ; `captures-390/21-bac-2-b-avant.png`.

### 12. fin : « Vérifie » compte des questions étiquetées « Réponds »
- **Défaut** : The bilan says « « Vérifie » réussies du premier coup : X sur 6 ». On screen, only sav-test and rappel carry the label « Vérifie ». q1 to q4 are counted but are labelled « Réponds » (label:'Réponds'). The student cannot tell which 6 questions are meant. Code : `complexes-3-moteur.js:239-260, 313-314`.
- **Correction** : Count with the label the student saw (« questions réussies du premier coup ») or list the 6 questions in « Voir le détail ».
- **Preuve** : `26-fin-entree.png` ; `22-q1-avant.png`.

### 13. fin : texte de la scène illisible au téléphone
- **Défaut** : On the phone, the scene's summary (« Ce que tu as compris ») is written at about 8 px. The grey lines are smaller still, and the exponents of e^{ix}, e^{−ix} are about 4 px, which cannot be read.
- **Correction** : Raise the summary text to the scene's minimum size at 390 px (or move it into the panel on the phone).
- **Preuve** : `relecture/z390-26.png`.

### 14. onde-curseur : légende doublée, lecture avant la courbe
- **Défaut** : With the slider at n = 1, the legend shows « cos x » twice (bold and grey), one label on top of the other for the same curve. While the slider moves, the boxes « période … / valeurs entre … » switch to the new n at once, while the new curve is drawn over 700 ms : at n = 4, « période π, valeurs entre 0 et 1 » shows over a curve that stops at x ≈ 3π/4. Code : `complexes-3-moteur.js:94, 335-337`.
- **Correction** : At n = 1, hide the reference label (or the curve) ; show the reading after the curve has finished drawing.
- **Preuve** : `relecture/curseur.png`.

### 15. mediatrice : le retour du cercle de diamètre [AB] est faux pour deux points
- **Défaut** : Le retour de l'option « le cercle de diamètre [AB] » affirme que « ses points ne sont pas à égale distance de A et de B ». C'est faux pour deux points de ce cercle, et ce sont justement les deux premiers points M que la révélation pose : 1 + 2i et 1 − 2i. L'élève qui a choisi le cercle voit donc ses deux premiers points tomber sur son cercle.
- **Preuve** : A(−1), B(3) : le cercle de diamètre [AB] a pour centre 1 et pour rayon 2. MED.ys = [2, −2, 1] (`complexes-3-outils.js` l. 155) donne M = 1 + 2i, 1 − 2i, 1 + i, et |1 ± 2i − 1| = 2 : ces deux points sont sur le cercle, avec AM = BM = 2√2. Seul 1 + i (distance 1 au centre) est hors du cercle. Moteur l. 166.
- **Correction** : Écrire « ses points ne sont pas tous à égale distance de A et de B (seuls deux le sont) », ou bien tirer en premier le point M d'ordonnée 1 ou 3, qui n'est pas sur le cercle.

### 16. bac-copie : forme exponentielle au lieu de trigonométrique
- **Défaut** : La « rédaction attendue » de 2)b) donne b = 2e^{iπ/3} et c = 2e^{iπ/4}, c'est-à-dire la forme exponentielle, alors que le sujet demande « sous forme trigonométrique ». Le plan de la leçon (§3.3) définit la forme trigonométrique comme r(cos θ + i sin θ).
- **Preuve** : Moteur l. 214 : polStr(Q(4,1),B20.kb) affiche « 2e^{iπ/3} ». Énoncé cité l. 276 : « Ecrire les nombres complexes b et c sous forme trigonométrique ». `docs/refonte/specs/complexes-3.md` l. 230.
- **Correction** : Dans la copie de 2)b), écrire b = 2(cos π/3 + i sin π/3) et c = 2(cos π/4 + i sin π/4). La forme exponentielle peut suivre, mais en second.

### 17. bac : barème annoncé
- **Défaut** : Le texte annonce « exercice 2, question 2 (0,5 + 0,5) », alors que la question 2 affichée dans l'énoncé vaut 0,75 + 0,5 + 0,5. Le barème 0,5 + 0,5 ne couvre que 2)b) et 2)c).
- **Preuve** : Moteur l. 190 ; l'énoncé cité l. 275-277 montre a) (0,75), b) (0,5), c) (0,5), conformément à `docs/sujets/maths/nombres-complexes-1.md` l. 165-168.
- **Correction** : Écrire « exercice 2, questions 2 b) et 2 c) (0,5 + 0,5) ».

### 18. carre : « 0,50 »
- **Défaut** : Le retour de l'option « (2cos 2x)/4 » écrit « ta ligne vaut 0,50 » : un zéro final inutile. Ailleurs, la même valeur s'écrit « 0,5 » (retour-cube) ou « ½ ».
- **Preuve** : Moteur l. 127 : fr(CARRE.f2(0),2), qui sort « 0,50 ». L. 156 : fr(CUBE.f1(0),1) sort « 0,5 ».
- **Correction** : Afficher la valeur en x = 0 avec le même nombre de décimales que les autres lignes : « 0,5 » ou « ½ ».

### 19. exercice 2 : raison de regroupement pour sin²x
- **Défaut** : Pour sin²x, la troisième ligne de la correction justifie le regroupement par « e^{ikx} − e^{−ikx} = 2i sin kx ». Or la ligne (2cos 2x − 2)/(−4) vient de e^{2ix} + e^{−2ix} = 2cos 2x : pour une puissance paire de sin, ce qu'on regroupe est une somme, donc un cosinus.
- **Preuve** : `exercices/complexes-3.js` l. 180 : la raison ne dépend que de kind. Tirage 12 : « f(x) = (2cos 2x − 2)/(−4) | On regroupe un nombre et son miroir : e^{ikx} − e^{−ikx} = 2i sin kx ».
- **Correction** : Choisir la raison selon la parité de n : pour sin² (n pair), « e^{ikx} + e^{−ikx} = 2cos kx » ; pour sin³, la formule de la différence.

### 20. exercice 2 : le contrôle en x = 0 ne détecte rien pour sin
- **Défaut** : Pour sin²x et sin³x, la correction se termine par « Contrôle en x = 0 : f(0) = 0 et la formule donne la même valeur ». En x = 0, toute combinaison de sin kx vaut 0, et pour sin² l'erreur (2i)² = 4 donne aussi 0. Ce contrôle ne détecte donc rien, à l'inverse de ce que la leçon enseigne (sin-carre teste en π/2 pour cette raison).
- **Preuve** : l. 182. Calcul : ½cos 0 − ½ = 0 = sin²0 (la copie fausse de q3 passe le contrôle) ; ¼sin 0 − ¾sin 0 = 0. Le commentaire de `complexes-3-outils.js` l. 133 le note.
- **Correction** : Pour sin, contrôler en x = π/2 : sin²(π/2) = 1, ½ − ½cos π = 1 ; sin³(π/2) = 1, ¾sin(π/2) − ¼sin(3π/2) = ¾ + ¼ = 1.

### 21. cercle-module : |w| désigne deux objets
- **Défaut** : Le retour et l'indice emploient |w| pour désigner |z − (1 − 2i)|. Le sujet de l'étape (« |kz − w| = r ») et la scène de fin emploient w pour la constante. Dans la même étape, la même lettre nomme deux objets différents.
- **Preuve** : Moteur l. 179 (sujet), l. 182-183 (« 2|w| = 6 donne |w| = 3 »), scenes-c l. 37. Même chose dans q1, l. 241-242.
- **Correction** : Dans les retours, nommer Z′ = z − (1 − 2i), ou écrire directement « 2|z − (1 − 2i)| = 6 donne |z − (1 − 2i)| = 3 ».

### 22. exercice 5 : titre et angles négatifs
- **Défaut** : Le titre annonce cos, sin ou tan « de π/12, 5π/12, 7π/12 ». Or des tirages donnent un argument de −π/12, −5π/12 ou −7π/12 (par exemple (1 − i√3)/(1 + i), dont l'argument est −7π/12). La fiche de fin dit de même « cos, sin ou tan de π/12, 5π/12, 7π/12 ».
- **Preuve** : `exercices/complexes-3.js` l. 284 et l. 296 (Math.abs(kz) dans {1, 5, 7}) ; tirage : z1 = 1 − i√3, z2 = 1 + i, réponse tan θ = 2 + √3 avec θ ≡ −7π/12. Moteur l. 316.
- **Correction** : Écrire « d'un angle ±π/12, ±5π/12 ou ±7π/12 », ou ne tirer que des arguments positifs.

### 23. exercice 2 : raison de regroupement (second relecteur, même point que 19)
- **Défaut** : In the sin²x variant, the reason given for the grouping step is the sine formula e^{ikx} − e^{−ikx} = 2i sin kx. The line it justifies, (2cos 2x − 2)/(−4), uses the cosine formula e^{2ix} + e^{−2ix} = 2cos 2x. The reason does not match the step.
- **Preuve** : Seed 12 (sin²). complexes-3.js line 180 picks the reason only from `kind`, without looking at the parity of n.
- **Correction** : Pick the reason from the parity of n. For n even (cos² and sin²), give e^{ikx} + e^{−ikx} = 2cos kx. For sin³, keep the sine formula.

### 24. exercice 2 : leurre du cube à deux erreurs
- **Défaut** : In the cos³x variant, the decoy labelled 'dénominateur 2^n oublié' ('Tu as perdu le dénominateur 8 en regroupant') is cos 3x + 3cos x. That option also drops the factor 2 of Euler : two errors, while the feedback names only one.
- **Preuve** : Seed 1 (cos³) : the right option is (2cos 3x + 6cos x)/8 and this decoy is cos 3x + 3cos x. Dropping only the 8 gives 2cos 3x + 6cos x. Line 147.
- **Correction** : Replace the decoy with `2\cos 3x + 6\cos x` (only the denominator lost), with a value function to match. It is still distinct from cos³x at the test points (it equals 8cos³x).

### 25. exercice 2 : TeX brut dans les libellés d'erreur du bilan
- **Défaut** : Some error labels in this template contain raw TeX. The end-of-session summary (bilan) shows them through rendre(), outside any $…$, so the student sees the raw characters `^` and `{}`.
- **Preuve** : rendre('e^{ix}e^{-ix} pris pour 0') returns the string unchanged. Same for '(2i)^n pris pour 2^n dans un sinus' and 'dénominateur 2^n oublié'. Lines 117, 131, 138, 147. Display : `ExercicesPilote.tsx` around line 398.
- **Correction** : Wrap the formulas in $ : '$e^{ix}e^{-ix}$ pris pour 0', '$(2i)^n$ pris pour $2^n$ dans un sinus', 'dénominateur $2^n$ oublié'. Change the erreurs list and the options' `erreur` fields together.

### 26. exercice 4 : la bonne réponse est toujours la plus petite
- **Défaut** : Form cue in the 'kz − w' variant : the right radius is always the smallest of the three options. The decoys are rho·|k| and rho·k², so a student can answer without understanding that the module is divided by |k|.
- **Preuve** : Over 1000 seeds, 627 draws are of the non-conjugate type. In all 627, the right option (rho) is the minimum of the three. Seed 4 : options 4 (right), 12, 36. Lines 258–260.
- **Correction** : Add or replace a decoy with one below rho, for example r/k² (dividing twice) or r − |k|, so that the right answer is no longer at the end of the range.

### 27. exercice 4 : la lettre Ω nomme deux points
- **Défaut** : The letter Ω names two different points in one exercise. Q3 defines a new circle 'de centre Ω d'affixe ω', while the correction of the conjugate variant names Γ's centre Ω with a different affix.
- **Preuve** : Seed 1 : correction step 2 reads `\Omega(-2 - i), r = 4`, while Q3 says 'Le cercle de centre $\Omega$ d'affixe $2 - i$ et de rayon $4$'. Lines 261 and 270.
- **Correction** : Name Γ's centre Ω, and the centre of Q3 another letter (Ω′ or I), in the question and in the last correction step.

### 28. exercice 4 : lettres non définies dans les retours
- **Défaut** : Several feedbacks and correction steps use letters that the statement never defines (w, w̄, k, c, r), where they should give the draw's numbers. The feedback 'rayon confondu avec |w|' ends 'ici $r$' instead of the radius.
- **Preuve** : Seed 1 : the statement is $|\bar z + 2 - i| = 4$. The feedback reads 'Tu as pris le module de $w$ : le rayon est la valeur de $|\bar z - w|$, ici $r$.' Correction step 1 has no number from the draw. Seed 2 : 'Tu as gardé $w$ : … le centre est $w/(-2)$'. Lines 249–257, 269–270.
- **Correction** : Substitute the draw's values : |z̄ + 2 − i| = |z + 2 + i|, 'ici 4', 'tu as gardé 6 − 4i : le centre est (6 − 4i)/(−2)'. Alternatively, define w in the statement ('on pose w = …').

### 29. exercice 5 : le leurre « signe perdu » est toujours l'opposé
- **Défaut** : Form cue in 'Quel est un argument de z ?' : the decoy 'signe de l'argument perdu' is always the opposite of the right answer. A student picks the pair ±θ, then reads the sign from Im z given in the statement, and so skips the sum/difference rule for arguments that the question tests.
- **Preuve** : Over 1000 seeds, 1000 draws have an option equal to −(right answer). Seed 1 : options −7π/12 (right), 7π/12, −π/12. Im z < 0 gives the sign, and the decoy −π/12 is the odd one out. Lines 319 and 328–330.
- **Correction** : Break the pair. For example, replace the 'signe perdu' decoy with π − θ (argument read from |Re z|), or add the opposite of argF1 as a fourth option so that two ± pairs exist.

### 30. exercice 5 : correction incomplète
- **Défaut** : The worked correction is incomplete. It goes from 'z = |z|(cos θ + i sin θ) = …' straight to the value, without the division by the module, the rationalisation, or (for tan) the quotient Im/Re and its simplification.
- **Preuve** : Seed 1 (tan) : the correction ends at `\tan\theta = 2 + \sqrt{3}`. The missing calculation is [−(√3+1)/2]/[(1−√3)/2] = (√3+1)/(√3−1) = (√3+1)²/2 = 2 + √3. Seed 3 (cos) : (√3−1)/(2√2) = (√6−√2)/4 is not shown. Lines 333–338.
- **Correction** : Add one line with the draw's values : cos θ = Re z/|z| = …/(2√2) = (√6 − √2)/4, or tan θ = Im z/Re z = … = 2 + √3, with the multiplication by the conjugate.

## À discuter

1. **euler-nom** — The figure keeps the points e^{iπ/4} and e^{−iπ/4}, but the points at √2 and i√2 are now labelled « 2cos x » and « 2i sin x ». General labels on values computed for x = π/4. The parallelograms that built them have disappeared. Correction : keep « 2cos(π/4) » and « 2i sin(π/4) » on the figure, and keep the general form in the panel, or label the points « e^{ix} » with a generic angle. Preuve : `07-euler-nom-entree.png`. Code : PTS.eul3, `complexes-3-outils.js:279`.
2. **retour-cube** — At the reveal, the legend says « ¼cos 3x » and « ¾cos x » in the same grey, with no line sample. One curve is solid and the other dashed : only the amplitude tells them apart. Both labels also appear in full at 0,6 s, while the two curves are only drawn up to about π. Correction : put a line sample next to each label, and make each label appear with its curve. Preuve : `12-retour-cube-apres.png` ; `12-retour-cube-revelation-bande.png` (image 3/6).
3. **bac-2** — « Sujet de la filière SM : ces trois questions n'emploient que des outils de ton programme. » The lesson is shown as « SM · PC · SVT ». For an SM student the sentence reads oddly. Correction : show the sentence only outside the SM track, or write it neutrally (« Sujet SM, à la portée des trois filières »). Code : `complexes-3-moteur.js:218`. Preuve : `20-bac-2-avant.png`.
4. **fin** — « Tes trois questions de la figure » counts euler-somme, carre and retour-cube (profileHTML, `complexes-3-moteur.js:311`). carre and retour-cube are « La ligne suivante ? » questions on a calculation, not on the figure. Correction : rename them (« tes trois calculs clés ») or list them right away instead of under « Voir le détail ». Preuve : `26-fin-entree.png`.
5. **carre** — In the same panel the notation changes : KaTeX lines write e^{2ix}, while the feedback and the recall write e^{i2x}. Same on sin-carre, rappel and q3. Correction : use one form (e^{2ix}) everywhere. Preuve : `08-carre-apres.png`.
6. **bac** — L'indice du leurre « chercher le module et un argument de a » fait appel à arctan((√6 − √2)/(√6 + √2)). La fonction arctangente est au programme SM, pas au programme SExp, alors que la leçon s'adresse aux trois filières et que le sujet cité est un sujet SExp. Preuve : moteur l. 194 ; le texte vient du plan (`specs/complexes-3.md` l. 340). Le référentiel maths-sexp 2.4.x ne mentionne pas arctan. Correction : par exemple « (√6 − √2)/(√6 + √2) est-il la tangente d'un angle que tu connais ? Que donne 2)a) ? ».
7. **onde-pari** — L'option « période 2π, valeurs entre 0 et 1 » n'est pas fausse au sens strict : 2π est une période de cos²x. Le pari n'a pas d'option marquée juste, et le retour ne la déclare pas fausse. En revanche, le code et `carre` (« la courbe le tranche ») traitent π comme « la » période. Preuve : PARI[0] et PARI[2], `complexes-3-outils.js` l. 93-98. Correction : dire « la plus petite période » (ou « se répète dès π »).
8. **exercice 2** — Le contrôle « en x = 0 » ne discrimine pas dans les variantes en sinus (voir point 20). Contrôler en x = π/2.
9. **exercice 3** — Three smaller problems. The correction gives the equation of E without deriving it : no slope of (AB), no perpendicular slope, no substitution of the midpoint. The feedback of the decoy 'médiatrice … signe changé' speaks of '−a et −b' (a and b are never defined) and of 'un signe' when both are flipped. When B = 0, the correction writes |z − (0)|. Preuve : seed 1 : the correction jumps from I(1/2) to y = x/6 − 1/12. Seed 47 : `|z| = |z - (0)| = BM`. Lines 214 et 217–221. Correction : add a line with the draw's values : slope of (AB) = −6, so the perpendicular slope is 1/6, and the line through I gives p. Write 'les affixes opposées de A et B'. Skip the '= |z − (0)|' rewrite when b = 0.
10. **exercice 1** — Option cue across questions : the 'somme et différence échangées' decoy in Q1 is exactly the right answer of Q2. The pattern 'the right answer plus its opposite' also recurs in most of the lesson's MCQs : the odd option out is almost always a decoy. The title names the method ('Les formules d'Euler'), which the header owns for level 1. Preuve : seed 1 : in Q1, $i\sqrt{2}$ is a decoy ; in Q2, $i\sqrt{2}$ is the right answer. Lines 88–93 and 72. Correction : vary the third decoy so that it is sometimes the opposite of another decoy.
11. **exercice 5** — The title lists positive angles, while θ is negative in about half the draws, and sin and tan of those angles differ from the angles in the title. The tangent is written '−2 + √3' rather than '√3 − 2'. Preuve : seed 1 : θ = −7π/12, asked for tan θ. Seed 8 : right option `-2 + \sqrt{3}`. Lines 284 et 305. Correction : Title : 'Une valeur exacte tirée de deux écritures d'un même nombre'. Write the tangent with the positive term first (√3 − 2).

## Ce qui n'a pas été vérifié

### Écran
Nothing blocking found. 14 points to fix and 5 to discuss, from the screens of the 26 steps.

Checked : the « avant » capture of each question at 1280×800 and at 390×844 (dark), and the reveal and entry strips of sav-test, onde-pari, onde-curseur, euler-somme, euler-diff, carre, retour-cube, mediatrice, cercle-module and bac-2-b. On a dev server on port 4802 (commit fdeb85d), wrong answers at 1280 on 9 questions : euler-somme, euler-diff, sin-carre, rappel, mediatrice-calc, cercle-module, bac-b, bac-2-b, q4 (hint, second try and reveal after two mistakes). The onde-curseur slider moved (n = 1, 3, 4, 2, 3) with captures mid-draw and at the end. The page logged no errors. The pilotes-fuites and pilotes-fuites-ecran checks reported 0 findings.

Not checked :
- The « Montre-moi » button of onde-curseur (after two tries or 20 s).
- The « Passer à l'énigme » shortcut after sav-test is passed.
- Wrong answers and second tries on the phone.
- Wrong answers on sav-test, carre, retour-cube, mediatrice, bac, bac-2, q1-q3, and the pari feedback other than the one captured.
- The cards of the words in the text (« formules d'Euler », « angle moitié », « médiatrice », « un ensemble défini par un argument »).
- The exercises page /pilote/complexes-3/exercices : no random draw looked at.
- Intermediate widths (900, 1024 px) and the light theme on the phone.
- The voice.
- The bac quotes word for word against the official exam papers.
- The science of the feedback (left to the two other readers).

### Science
Recalculé : les 26 étapes du moteur (chaque option, chaque retour, chaque indice et chaque texte après réponse), les chaînes affichées, rendues avec Node (jiti), les citations SExp 2020 et SM 2023 confrontées à `docs/sujets`, et les cinq gabarits d'exercices sur quelques tirages, en plus du vérificateur `pilotes-exercices.mjs` (1500 tirages, aucun défaut).

Non vérifié :
- le rendu KaTeX et SVG réel des étiquettes (le site n'a pas été construit) ;
- la position exacte des points et des légendes dans les scènes ;
- la référence historique « Introductio, § 138, p. 214 de la traduction d'Ian Bruce », non relue à la source ; la formule elle-même est exacte ;
- l'affirmation qu'aucun des seize sujets lus ne pose de question de linéarisation (non affichée) ;
- le catalogue d'apprentissage (`src/lib/apprentissage-catalogue/complexes-3.ts`) et la page d'exercices (`page.tsx`) ;
- la correspondance des capacités citées avec les cadres officiels, au-delà des libellés sexp 2.4.1 à 2.4.7.

### Exercices
Fait : read 3 draws of each template in full ; surveyed 20 to 25 draws per template ; independent check over 1000 seeds of the expected answers and of the absence of right decoys for exercises 1 (Q1–Q3), 3, 4 and 5 : 0 discrepancies ; project verifier on complexes-3 with 1000 draws : no defects.

Non vérifié :
- Exercise 2 by independent parsing : checked by hand (cos², sin², cos³, sin³), not by code.
- Q4 of exercise 1 (formula fixed across draws) : read, not tested.
- KaTeX rendering, apart from the error labels (tested with rendre).
- Agreement with the lesson's notation beyond a quick search.
- Display at phone width ; the site was not built.
- There are no `indice` fields in this file, so no hints were checked ; any generic hint added by ExercicesPilote.tsx was not reviewed.
- Agreement of the capacity codes with docs/referentiel : left to the verifier, which reports nothing.

## Vérification, tour 1

Reprise des points de la relecture du tour 2 (commit de départ f20fce3). Chaque correction a été regardée sur capture à 1280×800 et à 390×844 après reconstruction.

### À corriger
- **euler-somme, e de e^{iπ/4} lu comme ϵ** : corrigé. Le halo passe de 7 à 4 px et les exposants et italiques (`tspan`) n'ont plus de contour propre (`.c3-halo tspan { stroke: none }`) : le trait de l'exposant ne mord plus sur le e.
- **cercle-module** : corrigé. Ω(1 − 2i) est à droite et sous le centre (nouvelle position `dr`), hors de l'axe ; plus de halo sur le i (contour de 4 px, aucun contour sur les `tspan`). Le « 3 » est au milieu du rayon. Au téléphone, « axe des réels » passe au bord gauche, au-dessus de l'axe, hors du cercle. Reste vrai au téléphone : la fin de l'étiquette Ω touche le trait du cercle (le cercle est trop petit pour la contenir).
- **euler-somme, O sur le segment** : corrigé. O revient à gauche de l'origine, sous l'axe.
- **bac-2-b et bac-2, options sous le pli** : corrigé en partie. Les formules restent sur leur ligne, mais en style `\textstyle`, `\frac`, marges et espacements réduits : les trois options de bac-2-b sont visibles à 1280×800 ; sur bac-2, la troisième affleure le bord (lisible, sous la ligne des boutons).
- **mediatrice** : corrigé. Les points sont posés dans l'ordre −1, 1, 3 (aucun sur le cercle de diamètre [AB]) ; M est sous l'axe, son nom à droite et sous le point, loin de l'étiquette « x = 1 ». A et B sont placés à gauche et à droite, hors des pointillés.
- **exercice 4** : corrigé. Les leurres du rayon sont tirés par paire parmi « non divisé », « divisé deux fois » et « multiplié » : la bonne valeur est tantôt la plus petite, tantôt celle du milieu (60 tirages vérifiés : trois positions). Le centre est écrit avec le tirage (`z + 3 − 2i`) et « |k| = 2 » devient « par 2 ». Le retour « divisé deux fois » décrivait le bon calcul : il décrit maintenant l'erreur. Nouveau libellé « rayon multiplié par le facteur » ajouté au spec du catalogue.
- **bac-b, formule coupée** : corrigé. `exStr(B20.sin)` est dans `NW(...)`.

### À discuter, traités parce que lisibles ou sans risque
- **bac-b, leurre /8** : remplacé par (√6 − √2)/16 (sinus pris pour cosinus, divisé par |a|² = 16). Retour et indice réécrits.
- **fin** : le détail a trois titres (6 questions de contrôle, 3 questions du cœur, exercices) ; exposants du résumé à 0,75 em au téléphone.
- **q4** : la lettre w devient u (étape q4 et résumé de la copie 4).
- **retour-cube** : un échantillon de trait (plein, tireté, gras) devant chaque nom de la légende, pour toutes les courbes de la scène `onde`.
- **onde-pari** : les options et la question disent « plus petite période ».
- **rappel** : le texte après la réponse donne la forme générale e^{ikx} − e^{−ikx} = 2i sin kx.

### Contrôles (depuis web/, après la dernière modification)
Voir le message de livraison pour les sorties exactes.

### Non vérifié
- Largeurs intermédiaires (900, 1024 px), thème clair au téléphone, la voix, le bouton « Montre-moi », les cartes de mots.
- Les citations du bac mot pour mot (aucun énoncé cité reformulé ; seul le style des formules change).
- Le chevauchement de la fin de l'étiquette Ω et du cercle au téléphone n'est pas supprimé.

## Tour 3

Reprise des points laissés par la vérification du tour 2 (commit de départ 49643b3). Captures sous /tmp/lecon-complexes-3/tour3/ (avant : /tmp/lecon-complexes-3/verification-2/), vues à 1280×800 et à 390×844, en mouvement pour les figures (planches `*-planche-*.png`).

1. **Halo des étiquettes** : corrigé. Cause réelle : chaque texte de figure est écrit dans un `tspan`, et la règle `.c3-halo tspan { stroke: none }` supprimait donc le halo de toutes les graduations. Elle ne vise plus que les `tspan` décalés, réduits ou en italique (exposants, i) ; graduations, O et noms d'axes portent `c3-halo7` (7 px). Le cercle et la droite x = 1 ne traversent plus ±1, « 1 », −2, −4.
2. **mediatrice** : corrigé. O au-dessus de l'axe, à gauche (hors des segments au téléphone). Une graduation placée sous un point de l'axe s'efface (A(−1) et B(3) disent déjà la valeur) : les points ne touchent plus « −1 » et « 3 ». Le troisième point passe de 1 + 3i à 1 + 5/2 i (`MED.ys`), à l'écart du haut de la fenêtre et de l'étiquette « x = 1 ».
3. **cercle-module** : corrigé. Ω(1 − 2i) est sous le centre, centré, dans le cercle ; le rayon part à droite. Plus de contact avec le cercle à 390 px.
4. **Formules coupées** : corrigé. Cause : `complexes-3.css` n'avait aucune règle `.nw` ; `NW(...)` ne faisait rien. Règle ajoutée ; égalités de `rappel`, de `bac-b` (retour et texte après) et de `cercle-module` (retours, indices, texte après) enveloppées une à une.
5. **bac-2** : corrigé. L'introduction « Sujet SM, à la portée des trois filières… » (non citée) passe après la réponse. Avant la réponse à 1280×800 : scrollHeight 690 = clientHeight 690, dernière option à 636 px.
6. **onde-pari** : corrigé. La lecture de scène dit « plus petite période π » (`tLect`).
7. **Exercice 4** : corrigé. Trois paires de leurres : deux au-dessus, un au-dessus et un en dessous, deux en dessous (nouveau leurre r/|k|³, « facteur divisé trois fois », non naturel comme erreur : à juger). Sur 200 tirages, position du bon rayon : plus petit 38, milieu 42, plus grand 43. Étiquettes « rayon multiplié par le facteur » et « facteur divisé trois fois » ajoutées à `erreurs` et au spec du catalogue.
8. **CI « texte »** : corrigé. Apostrophes droites remplacées par ’ dans tout ce qu'affiche exercices/complexes-3.js, et dans les libellés correspondants (spec, catalogue, graphe transversal).

### Non vérifié
- Largeurs intermédiaires, voix, thème clair au téléphone, cartes de mots.
- Le tirage d'exercice 4 à 390 px où le rayon est le plus grand n'a pas été regardé sur capture (vérifié par code, 200 tirages).
- Le sous-titre « e^{iπ/4} et son conjugué » (titre de scène, hors halo) se lit encore un peu comme ϵ ; non touché.

## Finitions du 11 décembre

Le correcteur a travaillé dans sa copie (commit 55f26ee, sur 17f46d1). La séance de finitions a relu le diff puis l'a intégré sur `finitions/11-dec`. Elle a regardé la capture à 390 px de la correction de l'exercice 3 et refait le calcul du tirage 7018 : la pente de (AB) vaut 1/3, le milieu est I(−1/2 − 5/2 i), d'où E : y = −3x − 4, juste.

**Points « à corriger » 1 à 30 du tour 1** : le correcteur les a revérifiés dans le code. Tous étaient déjà corrigés avant ce jour, sauf le leurre du point 26 :
- **exercice 4, leurre r/|k|³** (« facteur divisé trois fois », peu naturel) : corrigé. Les deux leurres sont tirés parmi quatre erreurs réelles : r non divisé, r·|k|, r/|k|², et une coordonnée du centre prise pour le rayon.
- Sur 1 715 tirages avec un rayon à calculer, le bon rayon est le plus petit 666 fois, au milieu 636 fois et le plus grand 413 fois.

**Points ouverts du tour 3**
- **Sous-titre « e^{iπ/4} et son conjugué »**, dont le e se lisait comme ϵ : corrigé dans euler-somme et euler-diff. Le sous-titre devient « le point d'argument π/4 et son conjugué », sans exposant.

**À discuter**
- **1, 2, 3, 5, 6, 7, 8** : déjà corrigés avant ce jour.
- **4** : déjà corrigé ; la ligne dit « Tes trois questions du cœur de la leçon ».
- **9 (exercice 3)** : corrigé. La correction dérive maintenant l'équation de E avec les valeurs du tirage : pente de (AB), pente perpendiculaire, passage par I.
  - Les cas d'une médiatrice verticale ou horizontale ont leur propre démarche.
  - Plus aucun « |z − (0)| » sur 3 000 tirages.
- **10 (exercice 1)** : corrigé pour le leurre. Le leurre de Q1 n'est plus la bonne réponse de Q2 que dans 49,7 % des tirages, contre 100 % avant. Le titre « Les formules d'Euler » est gardé, car le niveau 1 nomme la technique (en-tête du fichier).
- **11 (exercice 5)** : corrigé. Le titre devient « Une valeur exacte tirée de deux écritures d'un même nombre » ; « √3 − 2 » était déjà en place.

**Non corrigé, vu par le correcteur** : dans l'exercice 4 sans conjugué, un leurre peut être une fraction quand les autres options sont des entiers (indice de forme déjà présent avant).

**Contrôles du correcteur sur 55f26ee**
- `next build` : vert.
- pilotes-parcours à 1280 et à 390 : 26/26 étapes, 0 défaut.
- pilotes-fuites : 0 (plafond 0).
- pilotes-regles : vert.
- pilotes-exercices : 1 500 tirages, aucun défaut.
- pilotes-exercices-captures : 0 défaut.
- token-gate, contrast-gate, syntaxe-vieux-moteurs, tsc, catalogue `--strict`, typographie : verts.

**Non vérifié**
- L'exercice 4 sans conjugué en capture : prouvé par comptage seulement.
- Le thème sombre.
- Les largeurs intermédiaires.
