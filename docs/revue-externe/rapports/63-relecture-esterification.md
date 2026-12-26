# Relecture de /pilote/esterification (tour 1)

Relecture au commit bef48f04d29eb12b71b33b18c429f6317971d904. Rapport tel que reçu, mis en forme.

## Bloquant (10)

### 1. calcul-xeq

- Défaut : En arrivant de k-hydrolyse, la ligne rouge « x trouvé : 0,10 / 0,10 / 0,20 / 0,20 » reste lisible environ 0,44 s au-dessus de la question « Calcule x_éq ». La réponse 0,20 est donc affichée avant le calcul, à 1280 comme à 390. L'étape précédente finit à rv = 1 et le changement de tableau est immédiat, tandis que rv redescend en glissant. aEffacer (noyau.js, environ l. 280) ne s'applique qu'aux étapes à question (st.pari), pas aux étapes à calcul (ctl). Le contrôle fuites-ecran (0 signalement) ne l'a pas vu.
- Preuve : Capture prise pendant l'entrée : /home/user/lecon-credit-api/tmp/relecture/t-1280-calcul-xeq.png et t-390-calcul-xeq.png. Relevé image par image (opacité > 0,3) : « x trouvé », « 0,10 », « 0,20 » visibles de 21 à 441 ms à 1280, de 7 à 439 ms à 390. Code : esterification-moteur.js l. 303 et 309.
- Correction : Remettre rv à 0 d'un coup à l'entrée (par exemple `d: 1` sur l'étape), ou masquer `fin` dans la scène `tableau` tant que le mode vient de changer.

### 2. rappel

- Défaut : Même défaut : en arrivant de calcul-xeq, la ligne rouge « trouvé : 0,67 / 0,67 / 1,33 / 1,33 » reste lisible environ 0,43 s sous « 2,0 mol », alors que la question demande le pourcentage d'acide qui a réagi (1,33/2,0 = 67 %). C'est la question « sans relire la leçon ». L'effacement du noyau ne se déclenche pas, car l'état rv = 1 posé par le calcul (CALC.p) n'est pas connu de st.efface.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/t-1280-rappel.png (ligne « trouvé » pleinement visible au-dessus des options). Relevé : visible de 17 à 434 ms, à 1280 et à 390. Code : esterification-moteur.js l. 309-312.
- Correction : Même correction que calcul-xeq : poser l'état d'entrée sans glissement (`d: 1`), puis vérifier par une capture prise 100 ms après « Suivant ».

### 3. bac13-exces

- Défaut : Les options portent leur résultat : « ≈ 4,0 », « ≈ 13 », « ≈ 0,05 ». L'étape juste avant (bac13-k) vient de donner K ≈ 4,1, et toute la leçon répète K = 4. Il suffit de prendre la ligne qui finit par 4,0, sans vérifier les quantités restantes, qui sont pourtant l'objet de la question.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/35-bac13-exces-avant.png, à rapprocher de 34-bac13-k-apres.png (« ≈ 4,1 »). Code : esterification-moteur.js l. 421-425.
- Correction : Retirer les résultats des trois options (ne garder que les quotients posés) et donner la valeur 4,0 dans la rétroaction.

### 4. temps

- Défaut : Le compte rendu sous le bouton annonce un nombre faux dès qu'on relâche en route. La date est arrondie au mois inférieur, mais la quantité est celle de la date réelle. Bouton relâché vers 1,85 mois : « Après 1 mois : 0,64 mol », alors que la courbe à 1 mois passe à 0,57. Vers un demi-mois : « Après un mois : 0,43 mol ». Le texte contredit la courbe affichée à côté.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/p-1280-clair-temps-lache.png (« Après 1 mois : 0,64 mol », courbe arrêtée vers 1,85 mois), p-1280-clair-temps-0.png (« Après un mois : 0,43 mol », courbe vers 0,55 mois), q-390-clair-temps-lache.png (« 1 mois : 0,61 »). Calcul avec xt() du module : xt(1) = 0,568 ; xt(1,85) = 0,642. Code : esterification-moteur.js l. 94-98.
- Correction : Calculer la quantité à la date annoncée (xt(1), xt(2)…), ou annoncer la vraie date (« après 1,8 mois »), et ne rien dire du mois avant qu'il soit atteint.

### 5. temps

- Défaut : Pendant que l'élève tient le bouton, la note attribue la quantité de l'instant t à une date arrondie. Dès t = 0,24 mois elle écrit « Après un mois : 0,28 mol », alors que la courbe affichée vaut 0,57 mol à un mois. Si l'élève relâche à ce moment, la phrase fausse reste à l'écran. De même, « 2 mois » est associé à la valeur de t = 2,9 mois.
- Preuve : web/src/components/pilote/esterification-moteur.js, CTL.temps, note() : `Après ${t < 1.05 ? 'un mois' : fr(Math.floor(t), 0) + ' mois'} : ${fr(xt(t), 2)} mol`. Calcul : xt(0,25) = 0,280 ; xt(0,5) = 0,429 ; xt(1) = 0,568 ; xt(2) = 0,648 ; xt(3) = 0,663.
- Correction : Calculer la quantité à la date affichée : n'afficher « un mois » que pour t ≥ 1, puis xt(Math.floor(t)). Avant un mois, afficher t en jours (Math.round(30 t)) avec xt de cette même date.

### 6. plus-vite-plus-loin

- Défaut : La question dit que 0,67 mol suffit et que le parfumeur veut seulement l'avoir plus tôt. Doubler l'alcool et retirer l'eau, comptés faux, donnent eux aussi 0,67 mol plus tôt, d'après les courbes que la leçon vient de montrer. Les deux leurres sont donc défendables. Le retour du 3e leurre (« pas la vitesse ») et la règle finale (« Deux gestes font arriver plus tôt ») contredisent aussi la cinétique apprise : la concentration est un facteur cinétique.
- Preuve : Modèle de la leçon : 0,66 mol est atteint à 2,66 mois pour 1 + 1 mol, à 0,47 mois avec 2 mol d'alcool et à 1,23 mois avec l'eau retirée. À un mois : xt = 0,568, xExces = 0,804, xEau = 0,612.
- Correction : Poser la question sur le palier : « Quels gestes raccourcissent l'attente sans changer la quantité finale ? ». Réécrire les retours : « Ce geste change le palier ; on cherche ceux qui le gardent. » Dans l'apres : « Deux gestes font arriver plus tôt au même palier ». Supprimer « pas la vitesse ».

### 7. retour

- Défaut : Le leurre « 4 mol d'éthanol à froid, sans catalyseur » est refusé au motif qu'« il faudrait des mois pour l'atteindre ». Dans le modèle de la leçon, ce mélange dépasse 0,90 mol en 17 jours environ. Il remplit donc les deux critères affichés : plus de 0,90 mol, sans attendre des mois. L'élève a vu cette courbe à l'étape `curseur`.
- Preuve : xModele(t, KV, 1, 4) = 0,90 à t = 0,575 mois (17 jours) ; 0,92 à 0,77 mois ; 0,929 (le palier) à 1,25 mois.
- Correction : Changer le critère de temps pour que le modèle départage, par exemple « le plus tôt possible » ou « en quelques jours » (avec le catalyseur, 0,90 mol vers 2 jours). Écrire le retour d'après le calcul : « Le palier est assez haut, mais il faut plus de deux semaines ; le catalyseur y mène en deux jours. »

### 8. exercice 2

- Défaut : Le nom donné comme juste est mal formé dès que l'alcool est l'éthanol : « méthanoate de éthyle », « propanoate de éthyle ». Le nom exact est « méthanoate d'éthyle », et c'est justement la capacité évaluée. Le même défaut touche les options et la correction (« donc de éthyle »).
- Preuve : web/src/components/pilote/exercices/esterification.js, ester() : `${ACIDES[i-1][0]}oate de ${ALCOOLS[j-1][1]}`. « de éthyle » apparaît dans 1943 tirages sur 5000.
- Correction : Élider devant une voyelle dans ester() et dans la ligne de correction : « d’éthyle », sinon « de … ».

### 9. exercice 9

- Défaut : Sur la figure du mélange 0,5 + 0,5 mol, les graduations de l'axe sont fausses : 0 ; 0,2 ; 0,3 ; 0,5 à intervalles égaux, pour des valeurs réelles 0 ; 0,167 ; 0,333 ; 0,5. L'élève lit un palier de 0,3, prend la moitié, 0,15, la reporte sur l'axe et trouve un t½ refusé. Pour 1 et 2 mol, le palier (0,667 et 1,333) tombe exactement sur des traits étiquetés 0,7 et 1,3.
- Preuve : courbe() : `n = (ymax * i) / 3 ; fr(n, 1)`. 0,15 reporté aux trois quarts du premier intervalle correspond à x = 0,125 mol, donc k·t = 0,336 au lieu de 0,511, soit −34 % pour une tolérance de 12 %.
- Correction : Graduer sur des valeurs exactes à une décimale : 0 ; 0,1 ; … ; 0,5 pour 0,5 mol, 0 ; 0,2 ; … ; 1,0 pour 1 mol, pas de 0,5 pour 2 mol.

### 10. exercice 9

- Défaut : Lecture de t½ : les graduations de l'axe des ordonnées sont fausses. Elles tombent à n0/3 et 2n0/3 mais s'affichent à une décimale. Pour 0,5 mol, l'axe porte 0,0 / 0,2 / 0,3 / 0,5 à intervalles égaux. Un élève qui lit le palier à « 0,3 », prend 0,15 et le reporte sur l'axe est refusé.
- Preuve : courbe() : `fr((ymax*i)/3, 1)`. Graine 1007 (0,5 mol) : t½ attendu 4,82 jours. Avec le palier lu 0,3 (moitié 0,15 mol) on trouve environ 4,1 jours, soit 15 % d'écart pour une tolérance de 12 %. Pour 1,0 et 2,0 mol, les étiquettes 0,3 / 0,7 et 0,7 / 1,3 sont fausses aussi, mais la lecture reste dans la tolérance (8 % et 4 %).
- Correction : Graduer l'axe en valeurs exactes : pas de 0,1 pour n0 = 0,5, de 0,2 pour 1, de 0,5 pour 2 (ou n0 = 0,6 ; 0,9 ; 1,2 avec un pas exact). Faire tomber les lignes du quadrillage sur ces valeurs.


## À corriger (53)

### 1. trace-cata

- Défaut : Le bouton « Aussi vite, plus haut » dessine une courbe nettement plus lente que la courbe sans catalyseur : à 1 mois, 0,35 mol contre 0,57, et elle ne la croise que vers 3 mois. L'élève qui choisit « aussi vite » voit « plus lentement ».
- Preuve : /home/user/lecon-credit-api/tmp/relecture/q-1280-sombre-trace-aussi-vite.png et q-390-clair-trace-aussi-vite.png. Code : esterification-moteur.js l. 58 (`1 - Math.exp(-u * 3)`).
- Correction : Prendre une forme qui suit la courbe de départ au début (par exemple xt(t) étiré vers 0,88) et s'en sépare vers le haut.

### 2. trace-cata

- Défaut : Le bouton « Plus vite, même niveau », la bonne prévision, dessine une courbe presque confondue avec la courbe sans catalyseur (0,60 contre 0,57 à 1 mois). On ne voit pas « plus vite ».
- Preuve : /home/user/lecon-credit-api/tmp/relecture/p-1280-clair-trace-meme.png : les deux courbes se touchent sur presque toute la longueur. Code : esterification-moteur.js l. 57.
- Correction : Augmenter le coefficient de vitesse des deux formes « plus vite » pour que l'écart se voie au premier coup d'œil.

### 3. catalyseur-pari

- Défaut : Deux courbes sont interrompues : la référence en tirets et celle de l'élève en points. L'étape d'avant dit « La courbe sans catalyseur est en pointillé », puis la légende de la révélation dit « en pointillé : ta courbe ». Le même mot désigne deux courbes.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/21-catalyseur-pari-apres.png. Code : esterification-moteur.js l. 328, esterification-scenes-a.js l. 61.
- Correction : Écrire « en tirets : sans catalyseur » et « en points : ta courbe », avec les mêmes mots dans le texte de trace-cata.

### 4. catalyseur-pari

- Défaut : L'étiquette « avec acide sulfurique » est traversée par la courbe de l'élève quand celui-ci a prévu « plus vite, plus haut », l'erreur que l'étape veut corriger. Placée sur cette courbe, l'étiquette semble la nommer.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/21-catalyseur-pari-apres.png et captures-390/21-catalyseur-pari-apres.png. Code : esterification-scenes-a.js l. 63 (X(0.9), Y(0.82)).
- Correction : Placer l'étiquette sous le palier, près de la montée rouge, hors du trajet des trois formes proposées.

### 5. curseur

- Défaut : Au-dessus de 5 mol, l'étiquette rouge sort par le haut de la grille. À 10 mol, sur ordinateur, « 10 mol d'alcool : 0,97 mol » recouvre « courbe de la leçon (modèle) ». Au téléphone, elle est écrasée entre la ligne 1 et la courbe, qui la soulignent et la barrent.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/p-1280-clair-curseur-10.png, p-1280-clair-curseur-5.png, q-390-clair-curseur-10.png. Code : esterification-scenes-a.js l. 69 et `excT.setAttribute("y", yb - 14)`.
- Correction : Écrire l'étiquette sous la courbe (yb + 40) dès que le palier dépasse environ 0,85 mol.

### 6. eau-pari

- Défaut : L'étiquette « eau retirée à mesure » est barrée dans sa partie haute par la ligne pointillée tracée à 1 mol, sur ordinateur et au téléphone.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/29-eau-pari-apres.png et captures-390/29-eau-pari-apres.png. Code : esterification-scenes-a.js l. 71 (Y(0.96)).
- Correction : Descendre l'étiquette entre la courbe rouge et le palier à 0,67, à droite.

### 7. bac23-compo

- Défaut : L'étiquette « palier : 0,30 mol d'acide » est posée sur la courbe C₂, qui passe derrière le début du mot « palier » : on voit le trait s'interrompre sous le texte.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/32-bac23-compo-fin.png (agrandie dans relecture/z.png) et captures-390/32-bac23-compo-fin.png. Code : esterification-scenes-a.js l. 98.
- Correction : Mettre l'étiquette sous la ligne du palier, où rien ne passe.

### 8. nommer

- Défaut : En thème sombre, la légende dit « en noir : la partie qui porte CO », alors que cette partie est écrite en blanc. Or la légende sert justement à répondre.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/q-1280-sombre-nommer.png et captures-390/06-nommer-avant.png. Code : esterification-scenes-b.js l. 63.
- Correction : Désigner la partie colorée (« en rouge : la partie après CO »), qui garde sa couleur dans les deux thèmes.

### 9. exces-calcul

- Défaut : Au téléphone, le tableau est réduit et les deux expressions de la ligne « à l'équilibre » se collent : on lit « 1,00 – x2,00 – x ». Le sous-titre touche aussi le titre.
- Preuve : /home/user/lecon-credit-api/tmp/captures-390/25-exces-calcul-avant.png et relecture/q-390-clair-exces-calcul-avant.png. Code : esterification-scenes-b.js l. 116 (cx = 350, 505, 660, 815).
- Correction : Écarter les colonnes acide et alcool (la colonne de gauche a de la marge), ou empêcher la réduction de la scène à cette étape.

### 10. bac23-ajout

- Défaut : Au téléphone, avant la réponse, le sous-titre « 0,1 mol d'acide de plus, au palier (K = 4) » recouvre le bas du titre « 3-6 : on ajoute de l'acide » : les deux lignes se chevauchent.
- Preuve : /home/user/lecon-credit-api/tmp/captures-390/33-bac23-ajout-avant.png (agrandie dans relecture/z.png). Code : esterification-scenes-b.js l. 206 ; titre et sous-titre à y = 54 et 90, scène réduite.
- Correction : Supprimer le sous-titre, déjà dit par la citation, ou augmenter l'écart entre titre et sous-titre sur cette carte.

### 11. bac-redige

- Défaut : Au téléphone, la carte de données du sujet 2015 est réduite et son sous-titre tombe à 9,6 px. C'est la carte où l'élève doit lire ρ et les masses molaires pendant qu'il rédige.
- Preuve : /home/user/lecon-credit-api/tmp/captures-390/38-bac-redige-fin.png et parcours-390.log (« sous 11 px réels au téléphone aux étapes 38 (9,6 px) »).
- Correction : Mettre les données dans le panneau à cette étape, ou raccourcir la carte (cadre vide en bas) pour qu'elle garde sa taille.

### 12. sav-critere

- Défaut : Dans la grande ligne « Q_r = 1,0 », l'indice r est plus gros que le Q. La taille 54 demandée ne s'applique qu'à l'indice (0,7 × 54 = 38 px), car la classe .eh-t impose 30 px au reste. Les deux grandeurs, prévues en grand, restent petites au milieu d'une scène vide.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/q-1280-sombre-sav-critere-apres.png et captures-390/03-sav-critere-avant.png. Code : esterification-scenes-b.js l. 161-162, esterification-outils.js l. 140 (`lab` ne pose jamais font-size), esterification.css l. 31.
- Correction : Dans `lab`, poser `t.style.fontSize = fs + "px"`, puis revoir les autres textes, dont la taille demandée était ignorée jusque-là.

### 13. sav-critere

- Défaut : Le bouton « Je le sais : passer à la suite » n'apparaît jamais, même avec les deux questions justes du premier coup. Il vise `groupes`, qui est déjà l'étape suivante, et le noyau retire un saut qui ne saute rien (sansSautVide). La zone sous la réponse reste vide.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/q-1280-sombre-sav-critere-apres.png ; HTML relevé : `<div class="apres" id="apres"></div>` (relecture/q1280.txt). Code : esterification-moteur.js l. 189, noyau.js l. 520.
- Correction : Supprimer ce bouton et garder une phrase de liaison, ou placer le saut après sav-acide.

### 14. lente-limitee

- Défaut : L'énoncé lit la courbe à la place de l'élève : « au fil des mois » dit lente, « puis un palier » dit limitée. L'étape précédente vient d'écrire « Après des mois : 0,67 mol, et cela ne monte plus. » Il ne reste qu'à traduire.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/10-lente-limitee-avant.png et 09-temps-fin.png. Code : esterification-moteur.js l. 258.
- Correction : Réduire l'énoncé à « Voici la courbe que tu viens de tracer. Cette réaction est… ».

### 15. lente-limitee

- Défaut : « Un début modeste » contredit la figure : la courbe est la plus raide au départ et atteint 0,5 mol avant la fin du premier mois.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/10-lente-limitee-avant.png. Code : esterification-moteur.js l. 258.
- Correction : Retirer « un début modeste ». Si l'on veut parler du premier jour, dire « 0,05 mol après un jour ».

### 16. eau-compte

- Défaut : L'énoncé dit « un peu d'eau formée par la réaction : ici l'eau n'est pas le solvant », avec « formée » en gras. Le leurre sans eau, qui vise l'erreur centrale de la leçon, est réfuté avant d'être choisi.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/14-eau-compte-avant.png. Code : esterification-moteur.js l. 287.
- Correction : Poser seulement « Le mélange contient quatre espèces, dans le même volume. K s'écrit… » et garder la phrase sur le solvant pour la suite, où elle figure déjà.

### 17. plus-vite-plus-loin

- Défaut : Les pointes de flèche sont trop grosses et grises, même sur la flèche rouge. Elles touchent la fin des titres « arriver plus tôt » et « aller plus loin » et mordent sur le bord des cartes « chauffer » et « doubler l'alcool ».
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/30-plus-vite-plus-loin-apres.png et captures-390/30-plus-vite-plus-loin-apres.png. Code : esterification-scenes-a.js l. 179-180 (trait de 5 avec marqueur proportionnel).
- Correction : Réduire l'épaisseur du trait fléché ou la taille du marqueur, et donner à la pointe la couleur du trait.

### 18. dynamique

- Défaut : Même pointe trop grosse : elle touche la dernière lettre du mot « estérification », et la flèche rouge de l'hydrolyse a une tête grise.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/13-dynamique-apres.png (agrandie dans relecture/z.png). Code : esterification-scenes-a.js l. 76-79.
- Correction : Même correction que plus-vite-plus-loin, et remonter le mot d'une dizaine d'unités.

### 19. exercice 9

- Défaut : Sur la courbe à lire, les graduations de l'axe des quantités sont arrondies : 0,0 ; 0,7 ; 1,3 ; 2,0 pour des lignes placées à 0 ; 0,667 ; 1,333 ; 2. L'élève doit lire un palier et sa moitié sur un axe aux valeurs fausses et irrégulières.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/x-1280-9.png et x-390-9.png. Code : exercices/esterification.js l. 50 (ymax × i/3, une décimale).
- Correction : Graduer en quarts ou en cinquièmes de ymax (0 ; 0,5 ; 1,0 ; 1,5 ; 2,0) avec un quadrillage accordé.

### 20. bilan

- Défaut : La phrase des paris est bancale : « tu pensais que le catalyseur changeait le palier ou pas la vitesse ». On ne la comprend pas à la première lecture.
- Preuve : /home/user/lecon-credit-api/tmp/relecture/p-1280-clair-fin-detail.png. Code : esterification-moteur.js l. 489.
- Correction : Écrire « tu pensais que le catalyseur ferait monter le palier » : les deux paris faux disent « finit plus haut ».

### 21. lente-limitee

- Défaut : Le texte décrit la courbe comme « un début modeste, puis un palier ». La courbe affichée monte au contraire le plus vite au début (vitesse maximale à t = 0), puis ralentit. « Début modeste » suggère un démarrage lent, ce qui est faux.
- Preuve : xt(0,1) = 0,136 ; xt(0,5) = 0,43 ; xt(1) = 0,57 ; xt(2) = 0,65 ; xt(3) = 0,66. 85 % du palier est atteint au premier mois.
- Correction : « La courbe monte d'abord vite, puis de moins en moins, jusqu'à un palier. »

### 22. trace-cata

- Défaut : Les formes prêtes ne montrent pas ce que dit leur bouton. « Aussi vite, plus haut » monte bien plus lentement que la courbe sans catalyseur et reste dessous jusque vers 3 mois. « Plus vite, même niveau », la bonne prévision, se superpose presque à la courbe sans catalyseur.
- Preuve : FORMES (esterification-moteur.js). À 0,25 mois : sans catalyseur 0,280 ; forme 2 : 0,295 ; forme 3 : 0,103. À 1 mois : 0,568 ; 0,602 ; 0,346. Vraie courbe catalysée à 0,25 mois : 0,648.
- Correction : Construire les formes à partir du modèle : forme 2 = xCata ; forme 3 = une courbe de même pente initiale que xt et de palier plus haut ; forme 1 = la même, accélérée.

### 23. calcul-xeq

- Défaut : Le piège 0,04 est mal diagnostiqué. « Tu as élevé au carré au lieu de prendre la racine » ne mène pas à 0,04 mais à 0,28 mol. 0,04 est le carré de la bonne réponse. L'élève qui commet vraiment l'erreur nommée tape 0,28 et ne reçoit que le message général.
- Preuve : 4² = 16 : x/(0,30 − x) = 16, donc x = 0,30 × 16/17 = 0,282 mol. Le code met `XEQ_03 * XEQ_03` = 0,04. 0,282 n'est pris par aucun piège (tolérance 3 %).
- Correction : Remplacer la valeur du piège par 0,3 × K²/(1 + K²) en gardant le message.

### 24. copie-k

- Défaut : La ligne 4 affiche K = 12, mais les valeurs des lignes 1 et 2 donnent 11. La correction affiche 4,0, alors que les valeurs affichées donnent 3,8. Un élève qui vérifie la copie avec les nombres visibles trouve un écart sans rapport avec le piège.
- Preuve : 0,33/0,17² = 11,4 ; 0,33²/0,17² = 3,77. COPIE.faux est calculé avec 1/3 et 1/6.
- Correction : Prendre une quantité de départ qui tombe juste : 0,60 mol donne 0,20 et 0,40, d'où K faux = 0,40/0,20² = 10 et K juste = 4,0.

### 25. exces-qr

- Défaut : Le leurre « Qr = 1,3 » (alcool déjà présent oublié) ne correspond pas aux nombres affichés. Avec 0,67, 0,33 et 1,00, l'élève qui fait cette erreur trouve 1,4.
- Preuve : 0,67²/(0,33 × 1,00) = 1,36, soit 1,4. Le code affiche QR_AJOUT_OUBLI = 4/3, soit 1,3.
- Correction : Calculer le leurre avec les valeurs affichées, ou préciser que les quantités valent 1/3 et 2/3 de mole.

### 26. remonter

- Défaut : La définition du mot « ester » (groupe –CO–O– « entre deux chaînes carbonées ») exclut les méthanoates. Or cette étape et le sujet 2013 utilisent H–CO–O–CH₂–CH₃, où le CO porte un H. La même formulation figure dans le retour de l'exercice 1, qui peut tirer H–CO–O–CH₃.
- Preuve : mots.ester (esterification-moteur.js) ; fbs["un ester"] (exercices/esterification.js).
- Correction : « Une molécule qui porte le groupe –CO–O– relié à une chaîne carbonée du côté du O. » Dans l'exercice 1 : « le O du groupe –CO–O– est relié à une chaîne carbonée, sans second CO ».

### 27. exercice 1

- Défaut : Les libellés d'erreur sont inversés ou hors sujet, et ils s'affichent à la fin sous « Les erreurs classiques que tu as rencontrées ». Un élève qui prend un ester pour un acide lit « acide pris pour un ester ». Pour un alcool ou un anhydride montré, le libellé cite une espèce qui n'est pas celle de l'énoncé.
- Preuve : Molécule montrée CH₃–CH₂–CO–O–CH₃ (ester) : l'option « un acide carboxylique » porte `erreur: "acide pris pour un ester"`. Le libellé dépend de l'option choisie, pas de la molécule tirée.
- Correction : Construire le libellé avec le couple (molécule montrée, option choisie) : « ester pris pour un acide ».

### 28. exercice 3

- Défaut : L'énoncé écrit « avec le éthanol ».
- Preuve : alcool() : `le ${ALCOOLS[j-1][0]}` ; 632 tirages sur 5000.
- Correction : « l’éthanol ».

### 29. exercice 4

- Défaut : Pour acide éthanoïque + éthanol, le tirage donne des K de 2,2 à 6,7. La leçon affirme que, pour ce couple précis, K vaut environ 4. L'élève obtient donc des constantes différentes pour une même réaction.
- Preuve : x tiré entre 0,60·n0 et 0,72·n0 ; sur 5000 tirages, K va de 2,25 à 6,68. Exemple : 0,74 mol et 0,532 mol donnent K = 6,54.
- Correction : Tirer x entre 0,66·n0 et 0,675·n0 (K entre 3,8 et 4,3), ou ne pas nommer l'acide et l'alcool dans ce cas.

### 30. exercice 7

- Défaut : Environ un tirage sur dix annonce une quantité d'éthanoate d'éthyle impossible : elle dépasse nettement l'équilibre (K = 4) pour les quantités données, sans que l'énoncé dise que l'eau est retirée. Cela contredit la leçon.
- Preuve : 520 tirages sur 5000 dépassent x_éq de plus de 3 %. Exemple : 22,9 g d'acide (0,382 mol), 21,8 mL d'éthanol (0,374 mol), 29,65 g d'ester (0,337 mol). r = 90 % alors que l'équilibre plafonne à 0,252 mol, soit 67 % ; le K implicite serait 68.
- Correction : Borner la quantité d'ester par xEq(nA, nB), par exemple r tiré entre 0,2 et 1 fois xEq/limitant ; ou écrire « l'eau est éliminée à mesure ».

### 31. exercice 8

- Défaut : Les volumes équivalents tirés vont de 6,5 à 148 mL. Les deux tiers dépassent une burette de 25 mL et un tiers dépasse 50 mL. Le plan fixait 8 à 24 mL.
- Preuve : Sur 5000 tirages : 67 % au-dessus de 25 mL, 33 % au-dessus de 50 mL. Exemple : 0,090 mol, soude à 0,5 mol·L⁻¹, 66,1 mL.
- Correction : Tirer V_E entre 8 et 24 mL et en déduire la concentration ou n0.

### 32. exercice 9

- Défaut : La correction arrondit t½ au jour entier. Dans un tirage de lecture sur dix, la valeur affichée comme réponse serait refusée si l'élève la tapait.
- Preuve : `t½ ≈ ${fr(td, 0)} jours` avec une tolérance de 12 %. Pour t½ = 3,5 jours, la correction affiche 4 (écart 14 %). 100 cas sur 1009 tirages de courbe.
- Correction : Afficher une décimale : fr(td, 1).

### 33. exercice 9

- Défaut : Lecture de t½ : la correction arrondit à l'entier, et cette valeur est parfois refusée par l'exercice lui-même. L'élève qui recopie la correction est alors compté faux.
- Preuve : `t½ ≈ ${fr(td, 0)} jours`. Graine 1049 : réponse 3,45, correction « 3 jours », soit 13 % d'écart pour 12 % tolérés. Cela touche 184 des 1812 tirages de courbe (10 %).
- Correction : Afficher une décimale (`fr(td, 1)`) et donner dans la correction le palier et sa moitié en mol.

### 34. exercice 9

- Défaut : Lecture de t½ : la correction dit « on repère le palier », mais pour les petites valeurs de k la courbe monte encore à 30 jours. Le palier n'est pas sur la figure et rien ne le signale.
- Preuve : k tiré entre 0,1 et 0,16, x ∝ (1−e^(−kt))/(1−e^(−kt)/3). À k = 0,1, on est à 96,6 % du palier à t = 30. 789 des 1812 tirages finissent sous 98,5 %. Figure de la graine 1007 regardée : la courbe est encore croissante au bord droit.
- Correction : Prendre k entre 0,17 et 0,25 par jour, ou allonger tmax, ou tracer le palier en pointillé.

### 35. exercice 9

- Défaut : QCM des gestes : les trois options n'ont pas la même forme. Deux commencent par « La quantité finale d'ester… », la troisième (« La réaction s'arrête tout de suite. ») ne répond pas à la question « Que devient la quantité d'ester ? ». Elle s'élimine sans rien savoir.
- Preuve : Toutes les graines de cas 0 à 3, par exemple g1, g7, g8.
- Correction : Remplacer par « La quantité finale d'ester diminue. », avec son retour et son étiquette propres. Traiter « équilibre = arrêt » ailleurs.

### 36. exercice 9

- Défaut : Le titre « Choisir le bon geste » ne correspond pas à la tâche : aucun tirage ne demande de choisir un geste. On demande l'effet d'un geste donné, ou la lecture de t½.
- Preuve : titre du gabarit est-leviers comparé aux deux questions possibles.
- Correction : Par exemple « Durée et quantité finale ».

### 37. exercice 4

- Défaut : Composition à l'équilibre (K = 4,0) : la correction donne x avec deux décimales. Pour les petites quantités, le nombre affiché est refusé par la tolérance de 2 %.
- Preuve : Graines 1 et 1136 : 0,11 mol, réponse 0,0733, correction « ≈ 0,07 mol » (4,5 % d'écart). Graine 6 : 0,10 mol, réponse 0,0667, correction 0,07 (5 %). 126 des 2977 tirages de ce cas sont refusés.
- Correction : Afficher trois décimales : `tex(xf, 3)`.

### 38. exercice 4

- Défaut : Calcul de K pour « acide éthanoïque » et « éthanol » : K change d'un tirage à l'autre, de 2,2 à 6,7. La leçon enseigne que K vaut 4,0 pour ce couple et ne varie presque pas. Deux tirages successifs se contredisent.
- Preuve : Graine 7 : K = 6,49 ; graine 8 : K = 3,05, même réaction. Sur 3021 tirages, 81 % sont hors de [3,6 ; 4,4]. Source : `n0 * h.dec(0.6, 0.72, 3)`.
- Correction : Écrire « un acide carboxylique » et « un alcool » sans les nommer, ou resserrer x_f/n0 autour de 2/3 (0,655 à 0,678) pour garder ce couple.

### 39. exercice 4

- Défaut : Hydrolyse : la correction passe de la formule littérale au résultat sans remplacer par les nombres du tirage. Les symboles n_e et n_w ne sont définis nulle part (w vient de l'anglais « water »).
- Preuve : Graine 2 : `K=\dfrac{x^2}{(n_{e}-x)(n_{w}-x)}≈0,262`. La ligne attendue serait 0,080²/(0,020 × 1,220) = 0,262.
- Correction : Ajouter la ligne chiffrée et nommer les quantités n(ester) et n(eau).

### 40. exercice 4

- Défaut : Trois étiquettes d'erreur ne correspondent pas à la faute. (a) Équimolaire, x/(n0−x) : l'élève a oublié les carrés, l'étiquette dit « racine carrée oubliée ». (b) Hydrolyse, eau de départ non diminuée de x : l'étiquette dit « avancement final pris égal au maximal ». (c) Hydrolyse, x au lieu de x² en haut : l'étiquette dit « l'eau absente du quotient » alors que l'eau y est. Ces libellés sont montrés à l'élève dans le bilan.
- Preuve : Gabarit est-k, cas 0 premier piège, cas 2 premier et troisième pièges. Le retour écrit (« L'eau restante vaut n(eau) moins x ») contredit l'étiquette.
- Correction : (a) « carré oublié » ; (b) « quantité restante mal comptée » ; (c) « un produit oublié dans le quotient ». Mettre à jour la liste `erreurs`.

### 41. exercice 1

- Défaut : Les étiquettes d'erreur sont inversées ou hors sujet. Elles dépendent de l'option choisie, sans tenir compte de la molécule, et disent l'inverse de la confusion faite.
- Preuve : Graine 2 : molécule acide, choix « un ester », étiquette « ester pris pour un acide » (c'est l'acide qui est pris pour un ester). Graine 1 : molécule ester, choix « un acide », étiquette « acide pris pour un ester ». Graine 8 : molécule alcool, choix « un ester », étiquette « ester pris pour un acide ».
- Correction : Construire l'étiquette avec la cible et le choix : « <cible> pris pour <choix> ». Ou une étiquette neutre, « familles confondues ».

### 42. exercice 1

- Défaut : La correction n'explique rien. Elle donne la famille puis « on regarde ce qui entoure l'oxygène et le groupe CO », la même phrase pour les quatre familles, sans dire quel groupe on voit dans la molécule tirée.
- Preuve : Même texte pour les graines 1, 2, 5 et 8.
- Correction : Une phrase par famille. Par exemple pour l'acide : « le CO porte un OH : groupe –CO–OH » ; pour l'anhydride : « deux CO autour du même O : –CO–O–CO– ».

### 43. exercice 1

- Défaut : Le retour de l'option « un ester » n'écarte pas l'anhydride et exclut un vrai ester. Il dit « un groupe –CO–O– entre deux chaînes ». On lit aussi –CO–O– dans CH₃–CO–O–CO–CH₃, et le méthanoate de méthyle tiré ici n'a qu'un H du côté du CO.
- Preuve : Graine 5 (anhydride), option « un ester » ; graine 7 (H–CO–O–CH₃, réponse ester).
- Correction : « Un ester a un seul CO, et l'autre côté du O porte une chaîne de carbones, sans H ni second CO. »

### 44. exercice 2

- Défaut : Élision manquante : l'élève lit « propanoate de éthyle » et « donc de éthyle » alors qu'on écrit « d'éthyle ». C'est l'exercice où il apprend à écrire ce nom, et la leçon écrit « d'éthyle ».
- Preuve : Graines 2 et 7. Environ 38 % des tirages (question, options ou correction). Source : `ester()` avec « oate de ${…} », et la correction « donc de ${…} ».
- Correction : Écrire « d'éthyle » quand le radical commence par une voyelle, dans `ester()` et dans la correction.

### 45. exercice 2

- Défaut : Le leurre « le carbone du CO oublié » ne correspond pas à cette erreur dans environ la moitié des tirages. Formule vers nom avec i = 1 : le leurre a un carbone de trop, pas un de moins. Nom vers formule avec i ≥ 2 : oublier que le CO compte donnerait une chaîne plus longue, or le leurre est plus court.
- Preuve : Graine 4 : H–CO–O–CH₂–CH₂–CH₃, leurre « éthanoate de propyle », retour « Compte tous les carbones du côté acide, celui du CO compris » (l'élève en a compté deux pour un). Graine 1 : propanoate de méthyle, leurre CH₃–CO–O–CH₃ ; l'erreur visée donnerait CH₃–CH₂–CH₂–CO–O–CH₃.
- Correction : Formule vers nom : leurre i−1, et ne tirer que i ≥ 2. Nom vers formule : leurre i+1, dans tous les cas où i+1 ≤ 4. Sinon, une étiquette et un retour propres (« un carbone de trop »).

### 46. exercice 3

- Défaut : Élision manquante dans l'énoncé : « avec le éthanol ».
- Preuve : Graines 2 et 7. Environ 12 % des tirages. Source : `alcool()` avec « le ${…} ».
- Correction : « l'éthanol » quand le nom commence par une voyelle.

### 47. exercice 5

- Défaut : La correction saute toute la difficulté de l'exercice. Elle pose le quotient puis donne x, sans l'équation développée ni les deux racines, alors que la leçon montre ces lignes (étape exces-calcul).
- Preuve : Graine 2 : deux lignes, (0,76−x)(1,52−x) puis x ≈ 0,642. Il manque 3x² − 9,12x + 4,6208 = 0 et les racines 0,642 et 2,398.
- Correction : Ajouter la ligne 3x² − 4(a+b)x + 4ab = 0 avec les nombres du tirage, puis « x ≈ … ou x ≈ … », puis le choix de la racine.

### 48. exercice 5

- Défaut : Étiquette fausse sur le leurre x = a : l'élève croit la réaction totale, l'étiquette dit « quantité restante mal comptée ».
- Preuve : Gabarit est-exces, troisième piège. Son retour dit « La réaction reste limitée : tout l'acide ne disparaît pas ».
- Correction : Étiquette « avancement final pris égal au maximal », comme à l'exercice 4, et l'ajouter à `erreurs`.

### 49. exercice 6

- Défaut : La correction ne répond pas aux deux premières questions : ni le calcul du quotient après l'ajout, ni le sens d'évolution. Elle ne traite que le rendement, et sans montrer l'équation du second degré.
- Preuve : Graine 2 (1,20 mol, ajout 0,48 mol) : il manque x = 0,80 et reste = 0,40 à l'équilibre, Qr = 0,80²/(0,88 × 0,40) = 1,82, puis Qr < K donc sens direct.
- Correction : Ajouter trois lignes chiffrées : la composition au premier équilibre, Qr, la comparaison à K et le sens. Développer ensuite l'équation.

### 50. exercice 6

- Défaut : La question du sens a toujours la même réponse, « le sens direct », car on ajoute toujours de l'acide. Après un premier tirage, l'élève répond sans raisonner.
- Preuve : `opt(h, { t: "le sens direct" }, …)` est fixe ; graines 1 à 7 identiques. Le plan (§7) parle d'ajouter « un réactif ».
- Correction : Tirer l'espèce ajoutée : acide ou alcool (sens direct), ester ou eau (sens inverse), avec la troisième question adaptée.

### 51. exercice 8

- Défaut : Dans certains tirages, l'acide restant vaut presque l'avancement. L'élève qui répond l'acide restant à la seconde question, l'erreur même que vise l'exercice, est alors compté juste.
- Preuve : Graine 1008 : n = 0,0446 et x = 0,0444. 178 tirages sur 9000 (2 %). `pieges()` retire le leurre trop proche mais garde le tirage. `frac` va de 0,25 à 0,75.
- Correction : Tirer `frac` hors de [0,45 ; 0,55], par exemple entre 0,60 et 0,72.

### 52. exercice 8

- Défaut : La correction ne montre ni la conversion en litres ni les nombres remplacés. C'est pourtant la première erreur visée (« millilitres non convertis »). C_B et V_E ne sont pas définis dans l'énoncé.
- Preuve : Graine 1 : `n_{restant}=C_B V_E=0,0394 mol`, sans 0,5 × 78,7×10⁻³ ; puis `x_f=n_0-n=0,0416`, sans 0,081 − 0,0394.
- Correction : Écrire les deux lignes chiffrées et mettre C_B et V_E dans l'énoncé.

### 53. exercice 8

- Défaut : Volumes équivalents irréalistes : jusqu'à 148 mL, alors qu'une burette de lycée fait 25 mL. Le plan fixait V_E entre 8 et 24 mL.
- Preuve : Graine 4 : 122,7 mL ; graine 2 : 105,6 mL. Sur 9000 tirages, V_E va de 6,5 à 148,4 mL et 67 % dépassent 25 mL.
- Correction : Tirer V_E entre 8 et 24 mL et en déduire n0, ou rejeter les tirages hors de cet intervalle.


## À discuter (19)

### 1. bac12-methodes

- Défaut : L'option juste « un réactif en excès ; l'eau enlevée » reprend mot pour mot la suite de plus-vite-plus-loin (« un réactif en excès, l'eau enlevée »). L'application est légitime sept étapes plus loin, mais elle peut se faire par simple reconnaissance.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/30-plus-vite-plus-loin-apres.png et 37-bac12-methodes-avant.png. Code : esterification-moteur.js l. 391 et 436.
- Correction : Varier la formulation de l'option, par exemple « mettre plus d'acide que d'alcool ; distiller l'eau ».

### 2. bac13-k

- Défaut : La leçon a répété K = 4 partout : on peut choisir « K ≈ 4,1 » contre 2,0 et 0,24 sans lire la courbe.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/34-bac13-k-avant.png.
- Correction : Faire taper x_éq lu sur la courbe avant K, ou demander quel quotient poser.

### 3. exces-calcul

- Défaut : Deux étapes plus tôt, la suite d'exces-pari dit « on ne peut pas faire plus de 1,00 mol d'ester », et sa courbe s'arrête vers 0,85. La racine 3,15 est donc déjà écartée avant la question.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/23-exces-pari-apres.png et 25-exces-calcul-avant.png. Code : esterification-moteur.js l. 349.
- Correction : Garder si l'on veut un simple rappel. Sinon, déplacer la phrase d'exces-pari dans la suite d'exces-calcul.

### 4. exces-pari

- Défaut : L'axe s'arrête à 1 mol alors qu'un pari propose « 1,33 mol d'ester, soit le double » : l'écran écarte ce leurre d'avance.
- Preuve : /home/user/lecon-credit-api/tmp/captures-390/23-exces-pari-avant.png. Code : esterification-moteur.js l. 348.
- Correction : Accepter, ou remplacer par « 1,00 mol d'ester : tout l'acide réagit ».

### 5. equation

- Défaut : L'énoncé et la figure disent déjà que l'acide perd OH et l'alcool H : le leurre « + H₂ » est contredit par l'écran. Il ne reste que l'échange des chaînes à trancher.
- Preuve : /home/user/lecon-credit-api/tmp/captures-390/05-equation-avant.png.
- Correction : Remplacer « + H₂ » par un leurre que l'écran n'écarte pas, par exemple une liaison C–C entre les deux morceaux.

### 6. k-hydrolyse

- Défaut : Le leurre « −4 » n'attrape pas d'erreur courante : une constante négative s'écarte d'elle-même.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/16-k-hydrolyse-apres.png.
- Correction : Le remplacer par une erreur plausible, par exemple 0,5 (racine de 1/4).

### 7. bac23-compo

- Défaut : Après la bonne réponse, un seul bloc petit et dense donne aussi les réponses des questions 3-4 et 3-5 du sujet (t₁/₂ ≈ 3,5 h, r ≈ 66,7 %), sans que l'élève les cherche ni que la figure montre la lecture de t₁/₂.
- Preuve : /home/user/lecon-credit-api/tmp/captures-1280/32-bac23-compo-fin.png. Code : esterification-moteur.js l. 82.
- Correction : Couper en deux paragraphes, et montrer la lecture de t₁/₂ sur C₂ ou la laisser à faire.

### 8. bac-redige

- Défaut : À 1280×800, un vide d'environ 100 px sépare le compteur « 38 / 40 » du titre de partie, tandis que le bouton « J'ai écrit ma réponse » est coupé en bas du panneau (contenu de 719 px pour 690 px visibles).
- Preuve : /home/user/lecon-credit-api/tmp/relecture/s-redige.png ; mesures : compteur à y = 145, titre de partie à y = 250. Je n'ai pas vérifié si les autres leçons ont le même vide (mise en page commune probable).
- Correction : Supprimer le décalage du haut quand le contenu dépasse le panneau : le bouton tiendrait alors à l'écran.

### 9. fin

- Défaut : Le titre « Ce que tu as compris » est décalé vers la droite par rapport à la liste. Au téléphone en thème sombre, il touche presque le bord droit.
- Preuve : /home/user/lecon-credit-api/tmp/captures-390/40-fin-entree.png et relecture/p-1280-clair-fin-detail.png. Code : esterification-scenes-b.js l. 239.
- Correction : Aligner le titre à gauche sur la liste (x = 60).

### 10. exercice 9

- Défaut : La leçon martèle « des mois », et cette courbe arrive à son palier en une vingtaine de jours sans dire pourquoi (ni catalyseur, ni température).
- Preuve : /home/user/lecon-credit-api/tmp/relecture/x-390-9.png.
- Correction : Préciser la condition dans l'énoncé (« mélange chauffé »).

### 11. curseur

- Défaut : Avec 3 mol d'alcool, le rendement vaut 90,3 %, donc plus de 90 %. L'écran affiche « 90 % » et l'étape ne se valide pas : il faut 3,5 mol.
- Preuve : xEq(1, 3) = 0,9028 ; la condition `r > 90` porte sur la valeur arrondie.
- Correction : Viser « Dépasse 91 % », ou afficher et tester la valeur avec une décimale.

### 12. exercice 8

- Défaut : L'avancement « à l'équilibre » du mélange équimolaire va de 25 % à 75 %, sans que l'acide ni l'alcool soient nommés. L'élève, à qui la leçon a appris les deux tiers, peut croire à une erreur.
- Preuve : Exemple : n0 = 0,076 mol, reste 0,056 mol, soit 26 % et K = 0,13.
- Correction : Nommer un couple simple et tirer autour de deux tiers, ou écrire « à un instant donné, on arrête la réaction » au lieu de « Quand l'équilibre est atteint ».

### 13. exercice 9

- Défaut : Le retour « Ce geste fait reculer le quotient sous K » accompagne aussi « On met un réactif en excès au départ ». Au départ, Q_r = 0 : rien ne recule. L'image convient à un ajout fait à l'équilibre.
- Preuve : Cas 2 de est-leviers ; sans produits au départ, Q_r = 0.
- Correction : Pour ce cas : « Avec un réactif en excès, il faut former plus d'ester pour que le quotient atteigne K. »

### 14. exercice 7

- Défaut : Environ 13 % des tirages donnent un rendement supérieur à celui de l'équilibre pour K = 4,0. La leçon montre que c'est impossible sans retirer l'eau, et l'énoncé n'en dit rien.
- Preuve : Graine 1011 : n_A = 0,497, n_B = 0,507, rendement 83 % alors que l'équilibre donne 67 %. Graine 1006 : 85 % pour un maximum de 69 %.
- Correction : Plafonner la masse d'ester à 95 % de xEq(nA, nB), ou ajouter à l'énoncé « on retire l'eau à mesure qu'elle se forme ».

### 15. exercice 8

- Défaut : L'avancement à l'équilibre d'un mélange équimolaire va de 25 à 75 %, donc K de 0,11 à 9. La leçon donne 67 % pour K = 4,0. L'élève qui vérifie avec ses connaissances croit s'être trompé.
- Preuve : Graine 2 : x/n0 = 0,0342/0,087 = 39 %, soit K ≈ 0,42. 75 % des tirages ont K hors de [2 ; 6].
- Correction : Tirer la fraction entre 0,60 et 0,72. Cela règle aussi le tirage où l'acide restant égale l'avancement.

### 16. exercice 9

- Défaut : Dans le geste du chauffage, la parenthèse « K ne varie presque pas » donne presque la réponse. L'idée visée (la chaleur ne donne pas plus d'ester) est dite dans l'énoncé.
- Preuve : gestes[1].txt.
- Correction : Retirer la parenthèse et mettre cette information dans le retour et la correction : la leçon l'a établie à l'étape chauffer.

### 17. exercice 9

- Défaut : Le retour « Ce geste fait reculer le quotient sous K » convient mal à l'excès « au départ » : le quotient vaut alors zéro et rien ne le fait reculer. La correction dit de même que le geste « déplace l'équilibre ».
- Preuve : Graine 6, option « ne change pas ».
- Correction : Un retour propre à l'excès : « avec plus d'un réactif, le quotient atteint K pour un avancement plus grand ».

### 18. exercice 9

- Défaut : t½ n'est pas défini dans l'énoncé. Dans la leçon, je ne trouve la définition (x = x_éq/2) que dans un retour de l'étape du sujet 2023, avec la notation t indice 1/2. La question n'a ni indice ni leurre.
- Preuve : `pieges: []` ; recherche de « demi », « t½ » et de la notation indicée dans le moteur et les scènes de la leçon.
- Correction : Écrire « la date où la moitié de la quantité finale d'ester est formée », reprendre la notation de la leçon, et ajouter le leurre « moitié de la quantité initiale d'acide ».

### 19. exercice 4

- Défaut : La raison affichée sous la correction écrit « n0 − x » sans indice, alors que la formule au-dessus porte n₀.
- Preuve : Cas 0 : `r: "… n0 − x chacun."`.
- Correction : Écrire `$n_0 - x$`.

## Non vérifié

Écran : Décompte : 4 bloquants, 19 à corriger, 10 à discuter.

Contrôles existants : pilotes-fuites et pilotes-fuites-ecran donnent 0 signalement, donc rien à confirmer ni à écarter. Le second n'a pas vu les deux réponses affichées à l'entrée de calcul-xeq et de rappel.

Vérifié en plus du paquet de captures, sur mon serveur (port 3994, arrêté) :
- dix questions avec une première réponse fausse (indice, second essai) ;
- six questions avec deux erreurs (révélation), et leur retour « on y revient » ;
- les saisies fausses des trois calculs (calcul-xeq, rendement, bac23-compo) ;
- le tracé à la souris et les trois formes proposées ;
- le curseur à 1,5, 3, 5 et 10 mol ;
- le bouton tenu puis relâché en route ;
- le bilan avec et sans erreurs ;
- un relevé image par image des entrées de toutes les étapes, à 1280 et à 390.

Non vérifié :
- les 17 autres questions avec une réponse fausse : rétroactions et indices lus dans le code seulement ;
- « Explique-moi autrement » : textes lus dans le code, jamais ouverts à l'écran ;
- les mots soulignés (définitions), « Voix », « Mode d'emploi », « Rejouer l'étape », la reprise après fermeture ;
- les boutons « Un coup de pouce » et le barème coché de bac-redige ;
- « Retour » suivi de « Suivant » sur calcul-xeq et rappel ;
- le geste tactile réel : le tracé et l'appui long ont été faits à la souris ;
- les exercices : un tirage par exercice et par taille d'écran, une seule réponse essayée par question, corrections rédigées non ouvertes ;
- les largeurs autres que 1280 et 390, et un vrai téléphone ;
- l'exactitude des citations des sujets et la science, relues par les deux autres lecteurs. Science : Toutes les étapes à question et les 9 gabarits ont été relus, et leurs calculs refaits. Restent non vérifiés :
- les scans des sujets : les citations n'ont été comparées qu'aux banques (PC 2012 N, 2013 R, 2015 R, 2023 N) ;
- les courbes 2013 R et 2023 N : comparées seulement aux SVG du dépôt et à leurs commentaires ;
- la date de 1862 et l'attribution à Berthelot et Péan de Saint-Gilles : reprises de la bible et du plan, sources non rouvertes ;
- le réalisme des choix d'auteur : 0,05 mol après un jour, facteurs de vitesse 8 (catalyseur) et 5 (60 °C) ;
- le rendu dans le navigateur : la note de l'étape `temps` et les graduations de l'exercice 9 sont déduites du code et du calcul, pas d'une capture ;
- les étiquettes de conceptions du catalogue d'apprentissage et la numérotation des capacités, parcourues sans contrôle systématique. Exercices : Méthode : 8 tirages lus en entier par gabarit, 9000 tirages calculés pour les gabarits 2 à 9. Sur 300 tirages par gabarit, defautsTirage ne signale aucun défaut (formules, NaN, options identiques, leurre égal à la réponse).

Non vérifié :
- Le vérificateur complet pilotes-exercices.mjs, arrêté avant la fin parce qu'il parcourt toutes les leçons. L'existence des capacités dans le référentiel n'a donc pas été contrôlée.
- Le rendu dans la page réelle et à la largeur d'un téléphone. Une seule figure de l'exercice 9 (graine 1007) a été regardée, hors du site.
- L'adéquation au programme SVT : second degré des exercices 5 et 6, dosage de l'exercice 8.
- La plausibilité des formes de question face aux sujets du bac cités dans le plan.

## Vérification, tour 1

Relecture du commit 0271c52 : 1 bloquant, 3 à corriger, 4 à discuter.

### Bloquant

- Exercice 6, eau ajoutée (nouveau) : la réponse attendue et la correction donnaient x0 + aj − y, soit la quantité
  d'eau. La quantité d'ester est x0 − y ; les deux pièges doivent suivre ce cas.

### À corriger

- plus-vite-plus-loin (nouveau) : « sans la changer » désigne l'attente ; le pluriel « Quels gestes » et la seule
  option à deux gestes désignent la réponse.
- Exercice 2 (à moitié) : « la formule du éthanoate de méthyle » dans l'énoncé.
- exces-calcul (nouveau) : la suite répète la rétroaction de la bonne réponse.

### À discuter (non repris : aucune réponse lisible avant sa question)

- catalyseur-pari : étiquette rouge placée sous la courbe en tirets.
- retour : « en deux jours », alors que le modèle passe 0,90 mol vers 2,2 jours.
- curseur : « Rendement : 90 % » affiché quand le bouton attend plus de 90 %.
- Exercice 9 : mélange chauffé non dit, t½ non défini.

## Vérification, tour 2

Relecture du commit c60b6c77 : 0 bloquant, 0 à corriger, 7 à discuter (trois nouveaux, quatre repris du tour 1).

- plus-vite-plus-loin : à la révélation, les titres de colonnes paraissent pendant que les cartes descendent encore.
- plus-vite-plus-loin : la bonne option est la plus longue (41 caractères contre 33 et 34).
- Exercice 6 : pour un petit ajout d'eau ou d'ester, le piège « quantité juste après l'ajout » est écarté, trop près de la réponse.
- catalyseur-pari, retour, curseur, exercice 9 : les quatre points du tour 1 ci-dessus.

## Après la chaîne : relecture de la fusion

Faite sur la branche fusionnée, écrans regardés à 360 × 800, clair et sombre.

### Corrigé

- Les dix bloquants et les 53 points à corriger du tour 1, puis le bloquant et les trois points du tour 2 : par la chaîne.
- plus-vite-plus-loin : les titres paraissent une fois les cartes posées ; la bonne option est « chauffer et ajouter un
  catalyseur » ; la question se réduit à « Pour cela, il va… », et les trois options
  prennent les mots des cartes, le catalyseur dans un leurre aussi.
- Exercice 6 : un produit ajouté l'est à partir de 30 % de la quantité de départ.
- catalyseur-pari : l'étiquette dit « en trait plein : avec acide sulfurique », comme la légende des deux autres courbes.
- retour : « en quelques jours ». curseur : 90 % affichés suffisent, et la consigne dit « Atteins 90 % ».
- Exercice 9 : « un mélange chauffé », et t½ est défini dans la question.
- bac-redige (nouveau) : au téléphone, après « comparer », la troisième ligne de la carte sortait de son cadre.
- bac-redige (nouveau) : le barème écrivait 0,33 mol puis 67 %, alors que 0,33/0,50 donne 66 %. Il écrit 0,334 et 0,166 mol, et
  accepte l'arrondi à deux chiffres.

### Réponse de bac-redige, recalculée à la main

n(A) = 1,05 × 28,6 / 60 = 0,5005, soit 0,50 mol. x(éq) = 43,40 / 130 = 0,3338, soit 0,334 mol de (P) et d'eau. Il reste
0,50 − 0,334 = 0,166 mol d'acide et autant d'alcool. r = 0,334 / 0,50 = 66,8 %, soit environ 67 %. L'écran dit la même chose.

### Les dix points du § 0 du plan

1. Énigme d'abord : fait. 2. Tenir, puis tracer, avec formes prêtes : fait. 3. Prédire, choisir le moment de la comparaison
(`protocole`), trouver la ligne fausse (`copie-k`) : fait. 4. Calculs tapés `calcul-xeq`, `rendement`, `bac23-compo` : fait.
5. Réponses non lisibles : fait ; le rappel demande 67 % sur 2,0 mol, et l'élève a vu 0,67 mol pour 1,00 mol, ce qui est le
souvenir demandé. 6. `bac-redige` sur PC 2015 R, 2-3 b) et c) : fait. 7. **Carte métier : absente**, aucune source ouverte et lue.
8. Citations : comparées à la banque, mêmes mots. 9. « K ne varie presque pas avec la
température » : confirmé par la page « Estérification » de fr.wikipedia.org, rouverte (« presque athermique ») ; 1862 : seul
l'équilibre est attribué à Berthelot et Péan de Saint-Gilles, source du plan non rouverte. 10. Leçon déclarée partout.

### Non corrigé

- Pas de carte sur un métier (point 7).
- bac-redige : 76 mots à l'écran, cible 60 ; c'est la citation du sujet, elle ne se coupe pas davantage.
- Les autres points « à discuter » du tour 1 qui ne figurent pas ci-dessus.

### Non vérifié

- Un vrai téléphone et les gestes au doigt réels ; un lecteur d'écran ; la voix ; « Explique-moi autrement » à l'écran.
- Les scans des sujets (citations comparées à la banque seulement) et les courbes redessinées de 2013 R et 2023 N.
- Les conceptions marquées « + » au plan : un enseignant doit les valider.

## Dernier passage, après la fusion de la base (25 décembre, au soir)

Relu à 360 × 800 (clair et sombre) et à 1280 × 800, sur Next 15.5. Corrigé, affichage seulement :

- `eau-pari` : « eau retirée à mesure » touchait « 0,67 mol » ; l'étiquette est passée au-dessus de la courbe.
- Courbes de la leçon : « courbe de la leçon (modèle) » touchait le sous-titre ; la mention est passée sous l'axe.
- Tableaux d'avancement : « 1,00 − x » et « 2,00 − x » se touchaient à `exces-calcul`, titre et sous-titre aussi.
- Calculs tapés et curseur : l'unité passait à la ligne sous la case.
