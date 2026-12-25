# 62. Relecture de la leçon « La chute verticale » (/pilote/chute-verticale), tour 1

Commit relu : ab237c75. Rapport enregistré tel quel, mis en forme.

## Bloquant (11)

1. **bac24-mu** : Après deux erreurs, la correction affiche « La réponse : 5,0·10⁻² kg·s⁻¹. Μ = m_B/τ, la masse en kilogrammes. » Le μ est devenu un grand mu, identique à un M : l'élève lit « M = m_B/τ », une formule fausse.
   - Correction proposée : Ne pas commencer l'explication par une lettre grecque (« On isole : μ = m_B/τ… »), ou exclure les lettres grecques de la mise en majuscule dans noyau.js:545.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/rep-bac24-mu.png ; chute-verticale-moteur.js:316 (« Oui : μ = … ») et noyau.js:545 (toUpperCase, l'exception ne couvre que [a-z])
2. **bac24-rho** : Même défaut : après deux erreurs, on lit « P_L = ρ_B (1 − a₀/g) », grand rho qui ressemble à un P, au lieu de ρ_L.
   - Correction proposée : Commencer par des mots (« On isole : ρ_L = … ») ou corriger noyau.js:545.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/rep-bac24-rho.png et d-bac24-rho-2.png ; chute-verticale-moteur.js:322
3. **pluie-pari** : Le mouvement de la goutte contredit la réponse. Avant la question, elle descend à vitesse constante (139 px/s) puis freine jusqu'à l'arrêt en l'air (92, 57, 38, 21, 11, 0) : le leurre « diminue » semble vrai. À la révélation, elle part de zéro et accélère pendant 1 s (3, 16, 39, 84, 133 px/s) sous le texte « environ 8 m·s⁻¹ », alors qu'il s'agit de montrer une vitesse constante. `lin()` ne défait l'amorti que pour un trajet complet de 0 à 1, pas pour 0→0,45 ni 0,45→1.
   - Correction proposée : Avant la question, laisser la goutte immobile (image arrêtée) ; à la révélation, une descente à vitesse réellement constante, d'un seul trajet de 0 à 1.
   - Preuve : Vitesses relevées image par image dans le navigateur ; bandes captures-1280/01-pluie-pari-entree-bande.png et 01-pluie-pari-revelation-bande.png ; chute-verticale-moteur.js:60 (u: .45), chute-verticale-scenes-a.js:13 et render de `pluie`
4. **retour** : Même mouvement faux qu'à l'énigme : la goutte s'arrête en l'air avant la question, puis repart de zéro et accélère jusqu'au sol pendant que l'écran dit « elle a atteint sa vitesse limite bien avant le sol ».
   - Correction proposée : Même correction : descente à vitesse constante, sans arrêt ni départ amorti.
   - Preuve : captures-1280/43-retour-entree-bande.png et 43-retour-revelation-bande.png ; chute-verticale-moteur.js:359
5. **masse-pari** : La colonne contredit la courbe. La bille 2m s'immobilise à y = 600 (au-dessus du fond du tube) dès t ≈ 0,85 s, alors que sa courbe continue de monter jusqu'à 3,8 m·s⁻¹. La bille m la rejoint ensuite en ralentissant à vue d'œil. L'image finale montre les deux billes à la même hauteur, sous la réponse « deux fois plus grande ».
   - Correction proposée : Choisir l'échelle pour que la lourde n'atteigne le bas qu'à la date finale, la légère restant nettement au-dessus, et faire avancer t à vitesse constante (`lin`).
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/masse-2000.png et masse-fin.png ; relevé : à t = 0,886, y(2m) = 600 et y(m) = 483 ; à t = 1,2, tous deux à 600 ; chute-verticale-scenes-a.js, render de `chute` (Math.min(600, …))
6. **pas-pari** : Après la révélation, la figure montre 8 points espacés de 0,025 s, mais son sous-titre dit toujours « pas de 0,05 s ». Pendant l'animation, le nombre de points et le pas glissent séparément : on voit des points à des pas qui n'existent pas, et le dernier tombe vers 0,21 puis 0,18 s au lieu de 0,20 s.
   - Correction proposée : Faire suivre le sous-titre (« pas de 0,025 s ») et passer d'un coup de (4 ; 0,05) à (8 ; 0,025), sans interpolation, en gardant si possible les anciens points en gris pour voir l'écart se réduire.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/pas-fin.png et pas-1.png à pas-4.png (planche p/m1.png) ; chute-verticale-moteur.js:292
7. **reglages** : Avec m = 100 g et k = 0,05, la courbe monte, casse net à 10 et reste plate jusqu'au bout : elle montre une vitesse limite de 10 m·s⁻¹ alors que la ligne du dessous affiche v_ℓ = 20,0 m·s⁻¹. C'est la notion même de palier qui est faussée, dès que v_ℓ dépasse 10.
   - Correction proposée : Laisser la courbe sortir du cadre (la couper, sans l'aplatir) ou borner les curseurs pour que v_ℓ reste sous 10.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/reg-2.png ; chute-verticale-scenes-b.js, jeu `reglage` : Math.min(vF(t, o), J.y[1])
8. **exercice 3** : Le gabarit cv-lire-tau dit « on néglige la poussée d'Archimède » mais tire v_ℓ et τ indépendamment. Sans Archimède, v_ℓ = g·τ est imposé (c'est ce qu'enseigne l'étape tau-g). La plupart des figures sont donc impossibles, avec une accélération initiale de 2,5 à 15 m·s⁻², et un élève qui calcule k = m·g/v_ℓ, formule de la leçon, est compté faux.
   - Correction proposée : Soit tirer τ et poser v_ℓ = g·τ (en élargissant les valeurs de τ), soit ne plus négliger Archimède : le dire dans l'énoncé et ne garder que v_ℓ < g·τ.
   - Preuve : web/src/components/pilote/exercices/chute-verticale.js l. 51-54 (tau dans {0,2 ; 0,3 ; 0,4}, vl dans {1 ; 1,5 ; 2 ; 2,5 ; 3}) et l. 114. Seuls (0,2 ; 2) et (0,3 ; 3) vérifient v_ℓ = 10·τ. Sur 4000 tirages, 86 % sont incompatibles, et dans ces mêmes 86 % k = m·g/v_ℓ sort de la tolérance de 15 %. Exemple : m = 20 g, τ = 0,4 s, v_ℓ = 1 m·s⁻¹ donne m/τ = 0,050 mais m·g/v_ℓ = 0,20 kg·s⁻¹. Avec τ = 0,2 et v_ℓ = 3, la pente à l'origine vaut 15 m·s⁻² > g.
9. **experience** : L'expérience marquée juste (« Comparer les v_ℓ de deux billes de masses différentes ») ne départage pas les modèles telle qu'elle est décrite. Il manque « même taille, donc même k », et la carte propose « des billes d'acier » : deux masses différentes y imposent deux diamètres, donc deux k. Le retour « avec k v, v_ℓ double ; avec k v², multipliée par √2 » suppose aussi une masse double, jamais énoncée.
   - Correction proposée : Option : « Comparer les v_ℓ de deux billes de même taille, l'une de masse double ». Carte : « des billes de même diamètre, de matières différentes » (ou creuses et pleines) au lieu de « billes d'acier ». Retour : « même taille, donc même k : … ».
   - Preuve : chute-verticale-moteur.js l. 255-260 et carte « experience » (chute-verticale-scenes-a.js : « des billes d'acier, une balance »). À densité égale m ∝ r³. Avec k ∝ r dans le modèle k·v, v_ℓ ∝ m/r ∝ m^(2/3), donc ×1,59 et non ×2 quand m double. Avec k ∝ r² dans le modèle k·v², v_ℓ ∝ m^(1/6), donc ×1,12 et non ×1,41. Avec deux k inconnus, chaque modèle s'ajuste aux deux mesures : l'argument qui rejette l'option 2 rejette alors aussi la bonne réponse.
10. **exercice 3** : L'énoncé est contradictoire. Il dit la poussée d'Archimède négligée et f = kv, ce qui impose v_ℓ = mg/k = gτ. Or v_ℓ et τ sont tirés indépendamment. L'élève qui calcule k = mg/v_ℓ, méthode juste et enseignée, est refusé. Certains tirages donnent même une accélération initiale v_ℓ/τ plus grande que g, ce qui est impossible.
   - Correction proposée : Au choix. (a) Retirer « on néglige la poussée d'Archimède », écrire que le liquide exerce aussi une poussée d'Archimède, ne tirer que v_ℓ < gτ (donc sans (0,2 ; 2), (0,2 ; 2,5), (0,2 ; 3) ni (0,3 ; 3)), et ajouter le piège mg/v_ℓ avec « ici la poussée d'Archimède compte : passe par τ ». (b) Garder la poussée négligée et calculer v_ℓ = 10 τ.
   - Preuve : Lignes 52 et 112-119. Graine 1 : m = 40 g, v_ℓ = 1 m/s, τ = 0,3 s. Réponse attendue k = m/τ = 0,133 ; or mg/v_ℓ = 0,040 × 10/1 = 0,40, et v_ℓ/τ = 3,3 m/s² au lieu de 10. Graine 2 : 0,075 attendu, mg/v_ℓ = 0,20. Sur 300 graines, mg/v_ℓ sort de la tolérance de 15 % dans 267 cas. Seuls les couples (0,2 ; 2) et (0,3 ; 3) sont cohérents, soit 2 sur 15. Avec τ = 0,2 et v_ℓ = 3, a₀ = 15 m/s² > g.
11. **exercice 6** : Forme « Euler à l'envers », question « Vitesse v_z(t_i) ? » : la tolérance de 2 % est relative à une vitesse de 6 à 11 m/s, alors que le pas d'Euler ne la change que de 0,04 à 0,2 m/s. L'élève qui recopie sa réponse précédente v_{i−1}, sans aucun pas d'Euler, reçoit « Juste ». Une erreur de signe (v_{i−1} − aΔt) passe aussi sur une partie des tirages.
   - Correction proposée : Prendre une tolérance absolue, par exemple { abs: 0.01 } : toutes les réponses tombent juste au centième. Demander « au centième » dans la question. Ajouter les pièges v_{i−1} (« c'est la vitesse au début du pas ») et v_{i−1} − aΔt (« l'accélération est positive : ajoute »). Attention : `pieges()` compare avec tol.rel, il faut l'adapter à tol.abs.
   - Preuve : Ligne 182, TOL = { rel: 0.02 }. Graine 1 : v_{i−1} = −8,4, attendu −8,24, écart 0,16 pour une tolérance de 0,165 : accepté. Graine 6 : −6,5 accepté pour −6,38. Sur les 146 tirages de cette forme (300 graines), v_{i−1} est accepté 122 fois et v_{i−1} − aΔt 36 fois.

## À corriger (50)

1. **ed** : À l'entrée, l'axe apparaît d'abord orienté vers le HAUT (z en haut, O en bas), puis se retourne, sous un sous-titre « axe vers le bas ». En même temps la bille qui « tombe » remonte du fond vers le haut. L'étape porte justement sur le sens de l'axe.
   - Correction proposée : Poser l'état de départ d'un coup (d: 1) au lieu de l'interpoler.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/ed-2.png et ed-3.png ; relevé : `sens` va de 1 à −1 pendant que l'axe est déjà visible à 37 % ; moteur.js:178
2. **sommet-pari** : À l'entrée, la balle déjà en l'air retombe au sol pendant 0,7 s, puis repart vers le haut : on voit une chute qui n'est pas celle de l'énoncé (« lancée à 8,0 m·s⁻¹, arrêtée tout en haut »).
   - Correction proposée : Poser la balle au sol sans interpolation avant le lancer.
   - Preuve : captures-1280/07-sommet-pari-entree-bande.png, images 1 à 3 ; relevé y : 419 → 620 → 290 ; moteur.js:108
3. **masse-pari** : À l'entrée, pendant environ 0,3 s, l'ancien tube, le nouveau tube et son liquide se chevauchent, décalés les uns des autres, avec les étiquettes « masse m » et « masse 2m » loin de leurs tubes.
   - Correction proposée : Passer d'un coup à la figure à deux tubes.
   - Preuve : captures-1280/20-masse-pari-entree-bande.png, image 2 ; scenes-a.js (seuils p.deux > 0.5, b2 en fondu)
4. **fleches-pari** : La réponse est que l'accélération diminue, mais la flèche a⃗ n'est jamais vue grande : elle apparaît en fondu pendant qu'elle raccourcit (à 46 % d'opacité elle est déjà passée de 68 à 43 px). L'élève ne voit qu'une petite flèche finale, sans rien à quoi la comparer. Avant la question, la flèche f⃗ est un petit trait rouge à l'intérieur de la bille et son étiquette mord sur la bille.
   - Correction proposée : À la révélation, montrer d'abord a⃗ à sa longueur de départ, puis faire avancer le temps, en gardant une trace de la première longueur. Faire partir f⃗ du bord de la bille et écarter l'étiquette.
   - Preuve : captures-1280/14-fleches-pari-revelation-bande.png et 14-fleches-pari-avant.png (agrandi : /home/user/lecon-credit-api/tmp/relecture/p/zoom.png) ; moteur.js:156
5. **vlim-pari** : Le texte dit « la bille tombe maintenant à vitesse constante », mais la bille est immobile près du fond du tube ; les flèches v⃗ et P⃗ traversent le fond et sortent du tube. Même image à l'étape `vlim`. À 390 px, la flèche P⃗ touche presque le bord de la figure.
   - Correction proposée : Placer la bille à mi-hauteur et la faire descendre à vitesse constante, flèches entièrement dans le tube.
   - Preuve : captures-1280/17-vlim-pari-avant.png, 19-vlim-avant.png, captures-390/17-vlim-pari-avant.png ; moteur.js:171 et 185
6. **trop-vite** : La question porte sur le sens de l'accélération et l'explication compare f et P, mais ni la figure ni la révélation ne montrent une bille, une force ou une accélération : seule la courbe v(t) descend. Le plan prévoyait « f⃗ plus longue que P⃗ ». Le point de départ touche aussi la graduation 4.
   - Correction proposée : Montrer à la révélation la bille avec f⃗ plus longue que P⃗ et a⃗ vers le haut, à côté de la courbe ; décaler la graduation.
   - Preuve : captures-1280/30-trop-vite-apres.png et 30-trop-vite-avant.png ; moteur.js:261
7. **volume** : La flèche F⃗_A est noire, tracée depuis l'intérieur de la bille noire : il n'en dépasse qu'une pointe de travers, sans tige, et son étiquette est loin d'elle. La force dont parle toute l'étape ne se voit pas.
   - Correction proposée : Faire partir F⃗_A du bord de la bille, dans une couleur distincte de P⃗, avec l'étiquette contre la flèche.
   - Preuve : captures-1280/27-volume-avant.png (agrandi : /home/user/lecon-credit-api/tmp/relecture/p/zoom.png) ; scenes-a.js, up(this.fA, …, 12, …, 30)
8. **tau** : À la révélation, la lecture se réduit à un petit « τ » isolé dans le quadrillage, au-dessus de l'axe et à côté du trait 0,2. Rien ne relie le point où la tangente coupe le palier à la date lue, alors que « Explique-moi autrement » dit de descendre à la verticale.
   - Correction proposée : Tracer à la révélation le point d'intersection et la verticale pointillée jusqu'à l'axe, avec « τ » contre l'axe.
   - Preuve : captures-1280/22-tau-apres.png et 22-tau-revelation-bande.png ; scenes-b.js (lab(this.l2, …, "τ"))
9. **tau-g** : Le titre de la figure est « τ sans courbe » et l'énoncé parle d'« une autre bille » avec v_ℓ = 3,0 m·s⁻¹, mais la figure affiche la courbe de la première bille, dont le palier est à 2. L'élève peut y lire un τ, celui du leurre 0,20 s, sans rien qui l'en avertisse.
   - Correction proposée : Retirer la courbe (carte avec les deux formules) ou l'étiqueter « première bille » et changer le titre.
   - Preuve : captures-1280/24-tau-g-avant.png ; moteur.js:224
10. **ed-libre** : La question jumelle dit « Même balle, mais l'axe (Oz) est dirigé vers le bas » alors que la figure garde l'axe vers le haut et son sous-titre « axe vers le haut ».
   - Correction proposée : Retourner l'axe de la figure pour la jumelle, ou donner une jumelle compatible avec la figure affichée.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/d-ed-libre-3.png et t-ed-libre-3.png ; moteur.js:92 (jumelle)
11. **sav-mruv** : La question vérifie un acquis, mais la figure affiche déjà « v = a t + v₀ », v₀ = 3,0 et a = 2,0. Il ne reste qu'à remplacer : les leurres « vitesse de départ oubliée » et « rôles échangés » sont contredits par l'écran.
   - Correction proposée : Ne montrer que le chariot et ses données avant la réponse, et la formule à la révélation.
   - Preuve : captures-1280/02-sav-mruv-avant.png ; scenes-a.js, CARTES.chariot
12. **experience** : La carte propose « des billes d'acier » et la bonne option dit seulement « deux billes de masses différentes ». Deux billes d'acier de masses différentes n'ont pas la même taille, donc pas le même k : la mesure ne départage plus comme annoncé. Le retour dit « v_ℓ double » sans dire que la masse a doublé.
   - Correction proposée : Écrire « deux billes de même taille, l'une deux fois plus lourde » (carte et option) et « si la masse double » dans le retour.
   - Preuve : captures-1280/29-experience-avant.png et 29-experience-apres.png ; moteur.js:255 et CARTES.experience
13. **bac23-euler** : La phrase entre guillemets n'est pas celle du sujet : l'écran dit « l'accélération à l'instant t_{i−1} est… », le sujet dit « l'accélération du mouvement à l'instant t_{i−1} est… ».
   - Correction proposée : Rétablir la citation mot pour mot.
   - Preuve : captures-1280/41-bac23-euler-avant.png ; docs/sujets/pc/chute-mouvements-plans.md:1016-1019 ; moteur.js:341
14. **bac-redige** : Le second coup de pouce affiche les notations brutes « Isole ρ_r » et « multiplie par ρ_a », avec le tiret bas. Sur la carte, « dv/dt » est en lettres droites et « v » en italique dans la même équation.
   - Correction proposée : Écrire les indices avec <sub> et composer d*v*/d*t* comme aux autres étapes.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/red-1.png ; moteur.js:348 (indices) et CARTES.pc22
15. **fin** : Le bouton « Série SVT : passer à la fin » mène à « Ce que tu as compris », avec sept idées dont six portent sur ce que l'élève SVT vient de sauter (vitesse limite, τ, Archimède, v², Euler). Le détail lui parle aussi d'Euler et d'Archimède. Sa réponse à l'énigme de la goutte ne vient jamais. Le plan prévoyait une fin SVT de trois lignes.
   - Correction proposée : Donner à la SVT une fin propre : trois idées de la partie sans air, un détail limité à ces étapes, et une phrase qui dénoue l'énigme.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/svt-fin.png et svt-detail.png ; moteur.js:153 (cv-saut), 366 et profileHTML
16. **pluie-pari** : La figure dit « Ce qu'on observe : environ 8 m·s⁻¹ » et le texte d'à côté « (modèle numérique) » : observé ou calculé ? Seul le nombre du poids seul est donné en km/h (620), si bien que les deux nombres à comparer n'ont pas la même unité parlante.
   - Correction proposée : Un seul statut pour ce nombre des deux côtés, et ajouter « soit environ 30 km/h ».
   - Preuve : captures-1280/01-pluie-pari-apres.png ; scenes-a.js (n2) et moteur.js:60
17. **euler-v** : Une fois le tableau complété, la case a₂ reste vide alors que les lignes 0,15 et 0,20 sont remplies : l'accélération qui sert à trouver 1,16 manque. Le tableau écrit « 0,5 » là où le texte et le calcul écrivent « 0,50 » (aussi à `euler-a`).
   - Correction proposée : Remplir a₂ (5,63) à la révélation et écrire 0,50 dans le tableau.
   - Preuve : captures-1280/33-euler-v-apres.png et 32-euler-a-avant.png ; scenes-a.js, CARTES.euler2 et euler1
18. **trace** : La mention du programme et le bouton « Série SVT : passer à la fin » s'intercalent entre la consigne « Trace au doigt… » et sa suite « Ou choisis une forme : ». L'élève PC ou SM lit une phrase coupée en deux, et le premier bouton sous la consigne le sort de la leçon.
   - Correction proposée : Placer la mention SVT avant la consigne ou tout en bas, après les formes.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/trace-avant.png et s-13.png ; moteur.js:153
19. **quadratique** : Des formules sont coupées en fin de ligne au milieu d'un produit : « m | g = k v_ℓ² ». Même défaut à `experience` (« f = k | v² »), `ed` (« m g − k v = | m dv/dt »), `volume` (« m g − | F_A »), `bac-redige` (« V_ℓ/(g | τ) ») et entre nombre et unité à 360 px (`pluie-pari` « 1500 | m », `bac24-rho` « 7,0 | m·s⁻² »).
   - Correction proposée : Rendre ces formules et ces nombres avec unité insécables (espaces insécables ou bloc nowrap).
   - Preuve : captures-1280/28-quadratique-avant.png, 29-experience-avant.png, 18-ed-avant.png, 27-volume-avant.png, 42-bac-redige-fin.png ; /home/user/lecon-credit-api/tmp/relecture/c/s-01.png et s-38.png
20. **apollo-pari** : « L'astronaute David Scott l'a filmé » est faux : Scott a lâché le marteau et la plume, il était devant la caméra.
   - Correction proposée : « L'astronaute David Scott l'a fait, devant une caméra, pendant la mission Apollo 15. »
   - Preuve : chute-verticale-moteur.js, `apres` de apollo-pari ; docs/bible/02-physique.md M2 : « David Scott lâche un marteau de 1,32 kg et une plume ».
21. **masse-pari** : À la révélation, la bille de masse 2m touche le bas du tube vers 0,85 s et y reste immobile, alors que sa courbe v(t) continue de monter jusqu'à 1,2 s. La figure et la courbe liée se contredisent.
   - Correction proposée : Quand deux = 1, prendre une échelle calculée sur la bille lourde (s = 385/z_F(1,2 ; 2m)), pour qu'aucune bille n'atteigne le fond avant la fin.
   - Preuve : chute-verticale-scenes-a.js : ordonnée = min(600, 215 + z·s) avec s = 390/z_F(1,2) ≈ 195. Pour m = 0,10 kg, 215 + z·s vaut 569 à 0,8 s, 638 à 0,9 s et 854 à 1,2 s. À 0,85 s la courbe donne encore v ≈ 3,5 m·s⁻¹, puis 3,8 à 1,2 s.
22. **reglages** : Pour une grande masse et un petit k, la courbe est écrêtée à 10 m·s⁻¹ et dessine un faux palier, alors que la ligne du dessous affiche une vitesse limite jusqu'à 20 m·s⁻¹.
   - Correction proposée : Arrêter le tracé quand v atteint le haut du cadre au lieu de l'aplatir, ou limiter les curseurs pour que v_ℓ ≤ 10 m·s⁻¹.
   - Preuve : chute-verticale-scenes-b.js, jeu reglage : `Math.min(vF(t, o), J.y[1])`. Avec m = 100 g et k = 0,05 : v_ℓ = 20 m·s⁻¹, τ = 2 s, v atteint 10 à t = 2·ln 2 = 1,39 s, puis la courbe est tracée horizontale à 10 jusqu'à 2 s.
23. **pas-pari** : Après la révélation, la figure montre les points d'Euler au pas de 0,025 s, mais le sous-titre affiche toujours « pas de 0,05 s ».
   - Correction proposée : Calculer le sous-titre depuis p.dt dans la scène, ou écrire « pas de 0,05 s, puis 0,025 s ».
   - Preuve : chute-verticale-moteur.js l. 292-294 : `sub:'pas de 0,05 s'` dans set ; reveal `{n:8,dt:DT/2}` ne change pas sub.
24. **pas-pari** : Les écarts sont affichés « 0,24 ; 0,1 ; 0,04 » : le 0,10 perd son zéro. L'élève qui soustrait les deux nombres affichés trouve 0,11, pas 0,1. Le pas de la question (0,025 s) est absent de la liste.
   - Correction proposée : Afficher deux décimales fixes (0,24 ; 0,10 ; 0,04), donner Euler et la valeur exacte à trois décimales (1,367 et 1,264), et mettre 0,025 s dans PAS (écart 0,05).
   - Preuve : n() supprime les zéros finaux. Écarts exacts : 0,2358 ; 0,1029 ; 0,0384, et 0,0485 pour 0,025 s. Valeurs affichées : 1,37 et 1,26, soit 0,11 d'écart (exact : 1,367 − 1,264 = 0,103).
25. **euler-v** : À la révélation, la case a₂ de la ligne 0,10 s reste vide, alors que les lignes 0,15 et 0,20 s apparaissent. On ne peut pas retrouver v₃ = 1,16 sans a₂, et l'étape précédente vient de dire que a se recalcule à chaque ligne.
   - Correction proposée : Mettre dans cette case ["", nb(EULER[2].a)], soit 5,63 affiché à la révélation.
   - Preuve : Carte euler2 : `["0,10", ["v₂ = ?", …], ""]`. a₂ = 10 − 5 × 0,875 = 5,625, puis v₃ = 0,875 + 5,625 × 0,05 = 1,156.
26. **bac23-euler** : La citation entre guillemets n'est pas le mot à mot du sujet : « du mouvement » a été retiré sans signe de coupe.
   - Correction proposée : Rétablir « l'accélération du mouvement à l'instant… ».
   - Preuve : Leçon : « l'accélération à l'instant t_{i−1} est a_{i−1} = 5 m.s⁻² ». docs/sujets/pc/chute-mouvements-plans.md, 2023 N, 2-3 : « l'accélération du mouvement à l'instant t_{i−1} est a_{i−1} = 5 m.s⁻² ».
27. **definition** : « Explique-moi autrement » demande la liste de « ce qui touche encore » la balle, puis « à quels moments cette liste ne contient que le poids ». Le poids est une force à distance : l'air négligé, rien ne touche la balle et cette liste est vide.
   - Correction proposée : « Fais la liste des forces qui agissent encore sur elle : ce qui la touche, puis la Terre, à distance. À quels moments ne reste-t-il que le poids ? »
   - Preuve : chute-verticale-autrement.js, clé definition.
28. **fin** : La ligne du bilan « Vitesse limite : le frottement égale le poids » est écrite sans condition. C'est faux dès qu'Archimède compte, ce qui est le cas de trois sujets de la partie « Au bac ».
   - Correction proposée : « Vitesse limite : le frottement (et la poussée d'Archimède) équilibre le poids. » Faire de même dans la correction de l'exercice 8.
   - Preuve : FIN[2] dans chute-verticale-moteur.js. À v_ℓ, f = P − F_A. PC 2024 N : f = m_B·a₀ = 0,005 × 7 = 0,035 N, alors que P = 0,050 N. La définition du mot « vitesse limite » de la leçon inclut bien Archimède.
29. **pluie-pari** : La figure annonce « Ce qu'on observe : environ 8 m·s⁻¹ », tandis que le texte de la même étape dit que ce nombre vient d'un « modèle numérique ». Un résultat de modèle n'est pas une observation.
   - Correction proposée : Étiquette « Avec l'air : environ 8 m·s⁻¹ », ou citer une mesure (Gunn et Kinzer, 1949) après l'avoir lue.
   - Preuve : chute-verticale-scenes-a.js, n2 « Ce qu'on observe : », contre `apres` « (modèle numérique) » et l'en-tête de chute-verticale-outils.js.
30. **exercice 6** : Forme « Euler à l'envers » : à la question v_z(t_i), la tolérance de 2 % accepte le plus souvent v_z(t_{i−1}) recopiée telle quelle. L'élève qui ne fait pas le pas d'Euler est compté juste.
   - Correction proposée : Tolérance absolue inférieure à la moitié de a·Δt pour cette question (ou Δt plus grand), et un piège explicite sur v_{i−1} : « C'est la vitesse d'avant le pas ».
   - Preuve : exercices/chute-verticale.js l. 176-183. Exemple : τ = 0,8 s, a = 2, Δt = 0,02 s donne −9,60 puis −9,56 m·s⁻¹, soit 0,4 % d'écart. Sur les tirages de cette forme, 84 % ont |v_{i−1} − v_i| ≤ 2 % de |v_i|.
31. **exercice 5** : Le tirage donne des liquides irréalistes : jusqu'à 4450 kg·m⁻³, ou seulement 405 et 540 kg·m⁻³. L'élève ne peut plus contrôler son ordre de grandeur.
   - Correction proposée : Tirer ρ_ℓ parmi des liquides réels (huile 900, eau 1000, glycérol 1260 kg·m⁻³) et en déduire a₀, ou écarter les couples hors de 750 à 1800.
   - Preuve : ρ_ℓ = ρ_s·(1 − a₀/10), avec ρ_s dans {2700 ; 3600 ; 8900} et a₀ dans {5 ; 6 ; 7 ; 8 ; 8,5}. Valeurs obtenues : 405, 540, 720, 810, 1080, 1335, 1350, 1440, 1780, 1800, 2670, 3560, 4450.
32. **exercice 2** : Quand la chute est libre, l'option « non : la vitesse augmente » reçoit un retour qui ne lui répond pas et pousse vers la mauvaise conclusion : « Une droite dit que l'accélération est constante, pas qu'elle vaut g ». Elle est aussi étiquetée « toute droite est une chute libre », l'erreur inverse.
   - Correction proposée : Si libre : « En chute libre aussi la vitesse augmente ; compare la pente à g. » Donner une étiquette d'erreur distincte.
   - Preuve : exercices/chute-verticale.js l. 99 : le même retour et la même erreur servent aux deux cas du ternaire.
33. **exercice 2** : QCM « Ce mouvement est-il une chute libre ? » : la bonne réponse est toujours la seule de son côté (un « oui » contre deux « non », ou un « non » contre deux « oui »). C'est aussi la seule qui parle de la pente ou de g. Elle se trouve sans regarder la courbe.
   - Correction proposée : Proposer quatre options identiques sur tous les tirages, deux « oui » et deux « non » : « oui : la pente vaut g », « oui : la courbe est une droite », « non : la pente est différente de g », « non : la vitesse augmente ». Une seule est juste selon le tirage.
   - Preuve : Lignes 98-101. Graine 1 : « non : la pente est différente de g » / « oui : la courbe est une droite » / « oui : la vitesse augmente ». Graine 9 : « oui : la pente vaut g » / « non : la vitesse augmente » / « non : la droite passe par l'origine ».
34. **exercice 2** : Quand la chute est libre, le retour et l'étiquette ne correspondent pas à l'erreur. L'élève qui répond « non : la vitesse augmente » lit « Une droite dit que l'accélération est constante, pas qu'elle vaut g » : cela contredit l'erreur inverse et le conforte dans son « non ». Les deux leurres « non » sont étiquetés « toute droite est une chute libre », libellé affiché au bilan de l'élève.
   - Correction proposée : Écrire un retour par branche. « non : la vitesse augmente » : « En chute libre, la vitesse augmente : de g à chaque seconde. Compare la pente à g. » « non : la droite passe par l'origine » : « Cela dit seulement que la vitesse initiale est nulle. » Créer une étiquette du type « chute libre refusée sans lire la pente ».
   - Preuve : Lignes 99-100 : le même retour et la même étiquette servent aux deux branches du ternaire. Graine 9 (a = 10).
35. **exercice 2** : La correction donne a = Δv/Δt = valeur sans montrer les deux points lus. L'élève qui s'est trompé de lecture ne peut pas trouver où. Le retour du quotient inversé, « Tu as inversé : Δv/Δt. », se lit comme si Δv/Δt était l'erreur.
   - Correction proposée : Correction : a = (8 − 0)/(2 − 0) = 4 m·s⁻², avec les valeurs du tirage. Retour : « Tu as calculé Δt/Δv ; la pente est Δv/Δt. »
   - Preuve : Lignes 103 et 97. Graine 1 : « a = Δv/Δt = 4 m·s⁻² », sans (0 ; 0) ni (2 s ; 8 m/s).
36. **exercice 4** : La question « Le bilan des forces comprend : » a sa réponse dans l'énoncé pour les cas « kv » et « archi » : les forces y sont nommées une à une. Elle vient en plus après l'équation différentielle, qui suppose le bilan déjà fait.
   - Correction proposée : Placer le bilan en première question. La faire porter sur ce que l'énoncé ne donne pas, par exemple le sens de chaque force ou sa projection sur l'axe (mg, −kv, −ρ_ℓVg), avec des leurres de signe.
   - Preuve : Lignes 131 et 142. Graine 2, énoncé : « frottement f = −kv et poussée d'Archimède F_A = ρ_ℓ V g » ; bonne option : « le poids, le frottement et la poussée d'Archimède ». Graine 1 : « frottement …, poussée d'Archimède négligée » ; bonne option : « le poids et le frottement ».
37. **exercice 4** : Les quatre leurres du bilan des forces portent une étiquette étrangère à l'erreur, et ce libellé s'affiche au bilan de l'élève. « le poids seul » est étiqueté « Archimède mal placée », même quand la poussée est négligée. « la force de la chute » est étiqueté « m non simplifiée ». « la force du lancer » et « aucune force au sommet » sont étiquetés « signe et axe ».
   - Correction proposée : Ajouter à `erreurs` : « force oubliée », « force inventée » (force du lancer, force de la chute), « pas de force au sommet », puis les affecter. Remplacer aussi « aucune force au sommet », qui n'est pas un bilan comme les deux autres options, par « le poids, sauf au sommet ».
   - Preuve : Lignes 143-144. Graine 1 (cas kv, Archimède négligée) : « le poids seul » donne « Archimède mal placée ». Affichage du libellé : ExercicesPilote.tsx, bilan « Les erreurs classiques que tu as rencontrées ».
38. **exercice 4** : La correction n'établit pas l'équation, alors que c'est la seule tâche de l'exercice. Elle liste les étapes en général puis donne le résultat. La projection, la simplification par m et le remplacement m = ρ_s V n'apparaissent pas.
   - Correction proposée : Écrire les lignes de chaque cas. Libre : ±mg = m dv_z/dt. kv : mg − kv = m dv/dt, puis division par m. Archimède : mg − kv − ρ_ℓVg = m dv/dt, puis ρ_ℓVg/m = gρ_ℓ/ρ_s.
   - Preuve : Ligne 146. Graine 2 : « Système, référentiel galiléen, … projection sur l'axe. » puis « On obtient dv/dt + (k/m)v = g(1 − ρ_ℓ/ρ_s). »
39. **exercice 5** : L'indice de la première question donne la réponse : « La tangente à l'origine a pour pente v_ℓ/τ ». Il ne reste qu'une division de deux nombres de l'énoncé.
   - Correction proposée : Indice : « À t = 0, l'accélération est la pente de la tangente ; elle coupe le palier à la date τ. »
   - Preuve : Ligne 160. Graine 1 : v_ℓ = 1,5 et τ = 0,3 sont donnés, l'indice dit v_ℓ/τ, la réponse est 5.
40. **exercice 5** : Quand a₀ = 5 m/s², la troisième question accepte la formule fausse. Le piège « le 1 − a disparu » (ρ_s·a₀/g) est alors égal à la bonne réponse, et l'erreur que l'exercice vise reçoit « Juste ».
   - Correction proposée : Retirer 5 de la liste des a₀, et y mettre par exemple 5,5 ou 6,5.
   - Preuve : Lignes 155 et 162. Graine 1 : ρ_s = 8900, a₀ = 5 ; 8900 × (1 − 0,5) = 8900 × 0,5 = 4450. Graine 3 : 1350 dans les deux cas. 56 tirages sur 300. Le filtre `pieges()` retire le piège sans rien signaler.
41. **exercice 5** : Le leurre v_ℓ × τ de la première question est étiqueté « Archimède mal placée », alors que l'erreur est une pente calculée comme un produit. Le libellé s'affiche au bilan.
   - Correction proposée : Ajouter une étiquette « pente mal calculée », comme à l'exercice 2.
   - Preuve : Ligne 160 : p(vl * tau, « Une pente est un quotient. », « Archimède mal placée »).
42. **exercice 3** : Le leurre k = m × τ est étiqueté « v_ℓ et τ confondus » alors que l'élève a mal isolé k dans τ = m/k.
   - Correction proposée : Ajouter une étiquette « k mal isolé dans τ = m/k ».
   - Preuve : Ligne 119. Graine 1 : 0,012, retour « Isole k : k = m/τ », étiquette « v_ℓ et τ confondus ».
43. **exercice 1** : La correction est incomplète. Elle n'écrit jamais z(t), alors que l'indice de la hauteur y renvoie et que le piège du ½ en dépend. Elle sort H = v₀²/(2g) sans calcul, ne montre pas t_s = v₀/g et ne répond pas à la quatrième question (accélération au sommet).
   - Correction proposée : Ajouter t_s = v₀/g = 15/10 ; z(t) = −5t² + 15t (ou 5t² − 15t, axe vers le bas, z = −H au sommet) ; H = 15 × 1,5 − 5 × 1,5² = 11,25 m ; puis « Au sommet v_z = 0, mais a = g vers le bas : le poids agit toujours ».
   - Preuve : Lignes 78-82. Graine 1 : a_z = −g ; v_z = −10t + 15 ; « t_s = 1,5 s, H = v₀²/2g = 11,25 m ». Rien sur l'accélération au sommet.
44. **exercice 1** : L'étiquette « date prise pour une hauteur » est donnée à deux erreurs qui n'en sont pas. L'une est la date du retour au sol prise pour celle du sommet. L'autre est une hauteur donnée comme date, soit l'inverse.
   - Correction proposée : Étiqueter 2t « date du sommet et date du retour confondues », et H « date et hauteur confondues » (à utiliser aussi ligne 72).
   - Preuve : Ligne 71 : p(2t, « C'est la date du retour au sol. ») et p(H, « C'est une hauteur, en mètres. »), même étiquette.
45. **exercice 1** : Le titre « Lancer ou lâcher, sans air » annonce un cas qui n'est jamais tiré : la balle est toujours lancée vers le haut.
   - Correction proposée : Ajouter le cas du lâcher prévu par la spec, ou titrer « Une balle lancée vers le haut, sans air ».
   - Preuve : Ligne 65, énoncé unique « Une balle est lancée verticalement vers le haut ». La spec (§7, gabarit 1) prévoyait aussi un lâcher de h ∈ [2 ; 50] m.
46. **exercice 6** : Deux étiquettes sont fausses. En forme inverse, donner aΔt au lieu de v + aΔt est étiqueté « a non recalculée ». En forme directe, la même erreur est étiquetée « Δt oublié », alors que Δt a bien servi.
   - Correction proposée : Une étiquette commune aux deux formes : « vitesse de départ oubliée ».
   - Preuve : Lignes 182 et 191. Graine 1 : 0,16 donne « a non recalculée ». Graine 4 : 0,144 donne « Δt oublié ».
47. **exercice 7** : L'oubli de conversion des grammes est étiqueté « v² traité comme v ». L'élève lit au bilan une erreur qu'il n'a pas faite.
   - Correction proposée : Ajouter « grammes non convertis » à `erreurs` (déjà utilisé aux exercices 3 et 5) et l'affecter.
   - Preuve : Ligne 206 : p((m*G)/(vl*vl), « Les grammes sont restés. », « v² traité comme v »). Graine 1 : 500 au lieu de 0,5.
48. **exercice 8** : La correction ne traite pas la question sur le pas d'Euler, pourtant présente dans environ trois tirages sur quatre. Elle est la même quel que soit le tirage, donc répond parfois à une question non posée.
   - Correction proposée : Construire la correction à partir des trois questions tirées, une phrase par question. Pour Euler : « Un pas plus petit rapproche de la valeur exacte, sans l'atteindre : on suppose l'accélération constante pendant chaque pas. »
   - Preuve : Ligne 224, correction fixe. Graine 1 : la première question est « Avec un pas Δt plus petit, la méthode d'Euler… » et la correction n'en dit rien.
49. **exercice 8** : La forme des options donne des indices. Deux leurres portent une justification que les autres options n'ont pas (« a disparu, car la vitesse ne change plus » ; « égale à celle de la légère, comme sans air »). La bonne réponse « les deux touchent le sol ensemble » reprend le mot « ensemble » de la question.
   - Correction proposée : Options sans justification : « a disparu » / « est plus grand que le poids » / « compense les autres forces » ; « égale à celle de la légère » / « plus petite que celle de la légère » / « plus grande que celle de la légère ». Question : « on lâche au même instant… ».
   - Preuve : Lignes 219-221. Graine 1 : question « on lâche ensemble une bille de 10 g et une de 100 g », bonne option « les deux touchent le sol ensemble ».
50. **exercice 8** : Trois étiquettes ne décrivent pas l'erreur choisie. « plus petite que celle de la bille légère » est étiqueté « la masse ne compte jamais », alors que l'élève fait compter la masse à l'envers. « est devenu plus grand que le poids » est étiqueté « frottement qui disparaît à v_ℓ ». « identique à celle du pas plus grand » est étiqueté « Euler donne la valeur exacte ».
   - Correction proposée : Ajouter « effet de la masse inversé », « forces non compensées à v_ℓ » et « le pas d'Euler sans effet », puis les affecter.
   - Preuve : Lignes 220, 221 et 222.

## À discuter (12)

1. **bac24-geste** : La carte énumère le poids, le frottement et la poussée d'Archimède, et la bonne option est la seule à parler des « trois forces ». Le leurre « lire v_ℓ et τ sur la courbe de la figure » renvoie à une courbe absente de l'écran. L'énumération vient toutefois de l'énoncé du sujet.
   - Correction proposée : Écrire « faire le bilan des forces » sans le nombre, ou montrer la figure 2 dès cette étape.
   - Preuve : captures-1280/35-bac24-geste-avant.png ; moteur.js:301
2. **rappel** : La même carte « Deux modèles de frottement » sert à `modeles`, `rappel` et `quadratique`. Au rappel, elle n'aide pas la question et montre un modèle v² qui ne sert pas.
   - Correction proposée : Montrer au rappel la bille et ses données plutôt que la carte des modèles.
   - Preuve : captures-1280/21-rappel-avant.png, 15-modeles-avant.png, 28-quadratique-avant.png
3. **volume** : Dans les scènes, la flèche des vecteurs P⃗ et F⃗_A passe dans le haut de la lettre au lieu d'être au-dessus ; elle est peu lisible au téléphone. Le dessin vient de l'outil commun.
   - Correction proposée : Remonter la flèche au-dessus des capitales dans l'outil commun.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/p/zoom.png (captures 14, 17 et 27 agrandies)
4. **exercice 2** : À la question b, la bonne réponse est la seule de son espèce : un seul « oui » contre deux « non » quand c'est une chute libre, un seul « non » contre deux « oui » sinon.
   - Correction proposée : Équilibrer les options, par exemple avec un « oui » et un « non » mal justifiés.
   - Preuve : /home/user/lecon-credit-api/tmp/relecture/c/e-2.png et f-2.png ; exercices/chute-verticale.js, cv-diagramme
5. **fin** : Dans les sept idées, f, m, k, v et a sont en lettres droites, alors que toute la leçon les écrit en italique.
   - Correction proposée : Passer ces lignes par la notation *f*, *v*, *a*…
   - Preuve : captures-1280/44-fin-entree.png ; moteur.js, constante FIN
6. **bac23-euler** : L'étape ne dit pas pourquoi la balle descend à 10 m·s⁻¹ alors que sa vitesse limite est 6,7 m·s⁻¹. Dans le sujet, le frottement n'agit qu'à partir du passage en O, où la balle arrive à 12 m·s⁻¹. Sans cela, la situation paraît impossible.
   - Correction proposée : Ajouter une phrase : « Le frottement n'agit qu'à partir de O, où la balle passe à −12 m·s⁻¹. »
   - Preuve : docs/sujets/pc/chute-mouvements-plans.md, 2023 N, partie 2 : « À partir de l'instant du passage […] par le point O vers le bas […] la balle est soumise, en plus de son poids, à une force de frottement fluide ». |v_ℓ| = 10 × 0,667 = 6,7 m·s⁻¹.
7. **exercice 5** : La masse volumique trouvée pour le liquide est souvent irréaliste : 405 ou 540 kg/m³, ou 2670 à 4450 kg/m³. Un élève qui contrôle l'ordre de grandeur, réflexe attendu au bac, doute d'une réponse juste.
   - Correction proposée : Tirer d'abord ρ_ℓ dans une plage plausible (800 à 1300 kg/m³), puis ρ_s, et en déduire a₀ = g(1 − ρ_ℓ/ρ_s).
   - Preuve : Lignes 155-156, 300 graines : 405 (24 fois), 540 (33), 2670 (18), 3560 (18), 4450 (17), soit 110 tirages.
8. **exercice 6** : Les deux formes sont de difficulté très inégale : un calcul direct, ou retrouver v_{i−1} à partir de a_{i−1}. Elles portent le même niveau 1 ; la spec §7 indiquait 2. Dans la forme inverse, la balle descend plus vite que sa vitesse limite sans que l'énoncé le justifie.
   - Correction proposée : Passer au niveau 2, ou séparer les deux formes. Ajouter « lancée vers le bas » à l'énoncé de la forme inverse.
   - Preuve : Lignes 169 et 176-185. Graine 1 : |v| = 8,4 m/s alors que gτ = 6 m/s.
9. **exercice 6** : L'équation dv/dt = A − B v est donnée sans unités et sans dire que v est en m/s. Certains v₁ ont quatre chiffres (1,067), sans rapport avec un tableau d'Euler du bac.
   - Correction proposée : Ajouter « (unités du SI) » et arrondir v₁ au centième dans le tirage.
   - Preuve : Lignes 173-174 et 188. Graine 2 : dv/dt = 8 − 3v, v₁ = 1,067, a₁ = 4,799.
10. **exercice 7** : La correction affiche k avec quatre décimales alors que les données ont un seul chiffre significatif. Même chose pour k à l'exercice 5 (0,0667).
   - Correction proposée : Afficher k avec deux chiffres significatifs (0,22 ; 0,56 ; 0,067) et donner v_ℓ sous la forme 3,0 m/s. La tolérance de 2 % accepte 0,22 et 0,56.
   - Preuve : Lignes 209 et 164. Graine 2 : v_ℓ = 3, k = 0,2222. Graine 4 : k = 0,5556.
11. **exercice 3** : La question sur l'accélération initiale et celle sur le régime à une date, prévues par la spec, manquent. `a0` est calculé dans `lire()` sans être utilisé, et le régime initial ou permanent fait partie de la capacité 1.4.2.2 déclarée.
   - Correction proposée : Ajouter « À la date t = …, régime initial ou permanent ? » ou, une fois l'énoncé rendu cohérent, la question de a₀.
   - Preuve : Lignes 51-54 et 116-120 ; spec chute-verticale.md §7, gabarit 3 : « v_ℓ, τ, a₀, régime à une date, puis k ».
12. **exercice 1** : Quand l'axe est vers le bas, la cote au sommet vaut −H. L'élève qui suit l'indice « Remplace la date du sommet dans z(t) » trouve une valeur négative et lit seulement « Ce n'est pas la bonne valeur ».
   - Correction proposée : Ajouter le piège −H : « C'est la cote z ; la hauteur est positive. »
   - Preuve : Ligne 72. Graine 5 : z(1,5) = 5 × 1,5² − 15 × 1,5 = −11,25, attendu 11,25.

## Ce qui n’a pas été vérifié

Écran : Décompte : 7 bloquants, 19 à corriger, 5 à discuter.

Contrôles de fuites : pilotes-fuites et pilotes-fuites-ecran donnent 0 signalement, il n'y avait donc rien à confirmer ou écarter.

Vérifié en plus du paquet, sur mon serveur (port 3993, arrêté ensuite par son numéro de processus) :
- deux mauvaises réponses à chacune des 31 questions (texte de l'indice et de la correction), avec captures pour 7 d'entre elles et question jumelle pour 3 ;
- tracé à la souris incomplet puis complet, bouton tenu, curseurs aux extrêmes, saut SVT, réponse écrite ;
- les 44 étapes à 360x800, sans débordement horizontal ;
- les 8 exercices à 1100 et 360 px, un tirage affiché pour chacun à chaque largeur ; pour l'exercice 4, quatre autres tirages lus en texte seulement.

Non vérifié :
- la justesse scientifique et les corrigés des exercices, confiés aux deux autres lecteurs (les points de science signalés ici se voient à l'écran) ;
- le rendu à l'écran de 11 des 14 jumelles, lues seulement dans le code ;
- les retours des mauvaises réponses aux exercices, et les autres tirages ;
- « Explique-moi autrement », lu dans le code mais pas ouvert à l'écran ;
- le tracé au doigt et le bouton tenu sur un vrai téléphone, le clavier, le lecteur d'écran et la voix ;
- « on y revient » et le refaire des erreurs en fin de leçon, et le saut SVT après avoir vraiment répondu aux premières étapes (testé sans réponses) ;
- les bandes d'animation à 390 px, regardées seulement à 1280 ;
- le thème sombre à 1280 ;
- la source de l'énigme (page Wikipédia, non ouverte) ;
- pilotes-cadrage, pilotes-paris et pilotes-mouvement : aucune sortie de ces contrôles dans le dossier fourni, et je ne les ai pas lancés. Science : Les sujets PC ont été comparés aux transcriptions de docs/sujets/pc/chute-mouvements-plans.md, pas aux scans d'origine. La vitesse de 8 m·s⁻¹ pour une goutte de 3 mm (page Wikipédia) et la page NASA d'Apollo 15 n'ont pas été ouvertes : le rôle de Scott vient de la bible du dépôt. La date « Euler, 1768 » n'est comparée qu'à la bible. Les renvois à la leçon du condensateur (même équation, petits pas) n'ont pas été contrôlés dans cette leçon. Les scènes ont été lues dans le code et leurs positions calculées, pas regardées dans un navigateur : le sous-titre de pas-pari, la bille lourde et l'écrêtage de reglages sont déduits du code. Les libellés du référentiel SM et SVT n'ont pas été relus ligne à ligne, et le filtrage des exercices par filière (forme avec frottement de cv-ed et cv-idees en SVT) n'a pas été vérifié. Exercices : Vérifié au commit ab237c75 : 40 graines tirées par gabarit, 3 ou 4 tirages lus en entier pour les gabarits 1 à 7, un seul pour le 8 (ses quatre questions sont fixes et ont été lues dans le fichier). Comptages de tolérance sur 300 graines pour les exercices 3, 5 et 6. Le script pilotes-exercices a tiré les 2400 instances de la leçon ; je n'ai vu passer aucun défaut, mais mon filtre de sortie n'aurait pas montré le détail d'un éventuel défaut.

Non vérifié :
- le rendu dans le navigateur : figures des exercices 2 et 3 (graduations, lisibilité du palier et de la tangente), KaTeX à l'écran, largeur téléphone. Les figures ont été contrôlées par le calcul des échelles seulement ;
- la notation comparée étape par étape avec la leçon : seulement quelques lignes du moteur, trouvées par recherche ;
- les exercices « sur document » que le lecteur peut ajouter après ces huit gabarits ;
- l'adéquation du choix d'exercices par filière dans l'interface, en particulier ce qu'un élève de SVT voit de l'exercice 4 (cas avec frottement) et de l'exercice 8 (vitesse limite, Euler).

## Vérification, tour 1

Décompte : 1 bloquant, 4 à corriger, 2 à discuter.

### Bloquant

1. **vlim-pari** (défaut créé par la correction des flèches ; aussi `vlim` et `ed`) : f⃗ partait du bord de la bille, P⃗ du
   centre ; à f = P, on voyait f⃗ environ 22 % plus longue. Corrigé : dans le fluide, P⃗ part du bord bas, comme f⃗ et
   F⃗_A partent du bord haut.

### À corriger

1. **trop-vite** : la bille restait figée dans l'état d'entrée à côté d'une courbe devenue plate. Corrigé : elle paraît
   avant le tracé avec « à l'entrée », puis f⃗ et a⃗ suivent la courbe jusqu'à f = P et a = 0 ; P⃗ part du bord.
2. **vlim-pari, vlim** : la bille s'arrêtait à mi-liquide sous « vitesse constante ». Corrigé : à l'arrêt, la figure écrit
   « image arrêtée : la bille, elle, continue ».
3. **tau-g** : « v_ℓ = | 3,0 m·s⁻¹ » coupé en fin de ligne. Corrigé : égalités en blocs insécables.
4. **fin (SVT)** : le compteur portait sur toute la leçon. Corrigé : en SVT, la phrase ne compte plus les questions « pas
   encore faites ».

### À discuter (non repris : aucune réponse lisible avant sa question)

- **euler-v** : a₂ = 5,63 est calculé avec v₂ = 0,875, affiché 0,88.
- **fin** : f, m, k, v, a en lettres droites dans les sept idées.

## Vérification, tour 2 (relecteur neuf, commit 25350b87)

Décompte : 0 bloquant, 1 à corriger, 3 à discuter.

- **trop-vite**, à corriger (défaut créé par la correction du tour 1) : l'image finale montrait f = P et « a = 0 » à côté d'une
  question dont la réponse est « vers le haut » ; en mouvement réduit, l'état d'entrée n'apparaissait jamais.
- À discuter : égalités coupées dans les rétroactions de `vlim` et de `volume` ; lettres droites à `fin` ; arrondi à `euler-v`.

## Contrôle de la séance, puis dernier tour de correction

Trouvé en plus par la séance, en repassant les contrôles et en regardant les 44 étapes à 360x800 :

- **experience** : `pilotes-fuites-ecran` était rouge ; le matériel (« billes de même diamètre ») soufflait la bonne option.
- Égalités coupées en fin de ligne à `masse-pari`, `bac23-euler`, `bac24-rho` ; numéro « 1-2-1 » coupé à `bac23-libre`.
- **bac24-geste** : la citation s'arrêtait avant « avec τ le temps caractéristique du mouvement de (S). » sans le signaler.
- La leçon manquait dans des listes partagées : titres de « Où j'en suis », mots-clés et index de la recherche, test
  d'apprentissage, liste de la CI, renvois « à revoir » de la banque (43 questions, énoncés inchangés), `docs/ETAT.md`. Aucun test
  ne portait sur ses gestes.

Corrigé : tous ces points, et les quatre du tour 2. À `trop-vite`, l'accélération d'entrée reste en pointillés dans l'image finale et la
question dit « À l'entrée ». Test ajouté : `web/scripts/test-chute-verticale-gestes.mjs`.

## Décisions prises à l'écriture

- 44 étapes au lieu de 40 : quatre ajouts du format vitrine (tracé, lâcher, choix de l'expérience, réponse écrite). `axe-bas` devient
  « trouve la première ligne fausse ». L'énigme passe avant le rappel.
- Deux scènes propres à la leçon (`chute`, `courbe`), pour ne pas modifier les fichiers des autres leçons.
- Réponse écrite : PC 2022 N, question 4 (0,75 point). Pas de carte métier : aucune source ouverte.

## Relecture finale, après la fusion de la base (Next 15.5, React 19)

Les 44 étapes regardées à 360x800, `bac-redige` avant et après « comparer », en clair et en sombre. Corrigé :

- **bac23-euler** : l'étape dit maintenant que le frottement n'agit que dès le retour en O.
- **bac-redige** : au téléphone, titre et sous-titre de la carte presque collés une fois la réponse affichée ; deux égalités
  du barème coupées en fin de ligne.

## Non corrigé

- **rappel** : la carte des deux modèles reste affichée ; elle n'aide pas la question.
- **Exercices** (à discuter 7 à 12) : niveau de l'exercice 6, unités et arrondis des exercices 5 à 7, question de régime à l'exercice 3,
  piège −H à l'exercice 1. Les masses volumiques de l'exercice 5 ont été ramenées entre 800 et 1800 kg·m⁻³.
- Flèche des vecteurs serrée contre les capitales : elle vient de l'outil commun.
- Au téléphone, les graduations de quelques courbes font 9,6 px réels (information de `pilotes-parcours`, pas un défaut bloquant).

## Non vérifié

- La source de l'énigme (goutte de 3 mm, environ 8 m·s⁻¹) : une page Wikipédia qui cite un modèle numérique ; source primaire non lue.
- Les scans des sujets : les citations sont comparées aux transcriptions de `docs/sujets/`.
- Un vrai téléphone, le clavier seul, un lecteur d'écran, la voix. Le tracé a été fait à la souris, puis retrouvé après rechargement.
- L'affichage de toutes les jumelles, de tous les « Explique-moi autrement » et de toutes les rétroactions d'erreur ; un seul tirage par
  exercice regardé, à 390 px, en clair.
- Aucun enseignant n'a relu la leçon.
