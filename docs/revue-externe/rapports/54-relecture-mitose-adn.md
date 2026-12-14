# Relecture de la leçon « L'information génétique : mitose, ADN, réplication » (tour 1)

Leçon : `/pilote/mitose-adn`, commit relu `c3da19f8`. Décompte du relecteur : 4 bloquants, 27 à corriger, 12 à discuter.
Rapport enregistré tel quel avant correction ; les captures citées sont dans `/tmp/lecon-mitose-adn/` du relecteur.

## Bloquants

### 1. retour-enigme
- **Défaut** : La révélation joue la mitose entière à partir de G₁ (u de 0 à 7 en 6,4 s). Entre 1,2 s et 1,65 s environ, le sous-titre affiche « G₁ » alors que les quatre chromosomes sont déjà dessinés avec deux chromatides pleines. Le compteur, qui apparaît en fondu, lit « 4 chromatides · ADN : 2q » pendant que huit chromatides sont dessinées. La leçon fait pourtant répondre trois fois qu'en G₁ un chromosome n'a qu'une chromatide (étapes g1, bac-qcm-g1 et rappel). Cause dans le code : la seconde chromatide est entièrement opaque dès u = 0,25 (mitose-adn-scenes-a.js l.195, `clamp(rep * 4, 0, 1)`), alors que le sous-titre et le compteur arrondissent u à l'entier le plus proche, donc restent sur G₁ jusqu'à u = 0,5 (scenes-a l.44 `SOUS = PALIERS[Math.round(u)]`, mitose-adn-outils.js l.65). Visible aussi avec la bonne réponse : captures-1280/35-retour-enigme-revelation-bande.png, image 6/6.
- **Preuve** : /tmp/lecon-mitose-adn/relecture/retour-enigme-1500ms-G1-deux-chromatides.png ; /tmp/lecon-mitose-adn/relecture/dense/retour-enigme-deux-erreurs-1280-01200.png à -01650.png ; /tmp/lecon-mitose-adn/relecture/retour-rev-6.png
- **Correction** : Faire apparaître la seconde chromatide au même rythme que le changement de nom et de compteur (même seuil sur u), pour que « G₁ » ne s'affiche jamais au-dessus d'un chromosome à deux chromatides.

### 2. adn-support
- **Défaut** : L'étape précédente (hershey-chase, moteur l.181) écrit en toutes lettres : « Ce qui entre dans la bactérie porte donc l'information. » Sa révélation laisse ensuite dans le tableau « ADN : ³²P → surtout dans le culot (80 %) », et la rétroaction de la bonne réponse dit « l'ADN est entré dans les bactéries, les protéines sont restées dehors ». La question d'adn-support (« Quelle molécule porte l'information génétique ? », l.189-196) se résout donc en mettant bout à bout deux phrases déjà affichées. De plus, la bonne option, « l'ADN, seul à entrer dans la bactérie », reprend mot pour mot la prémisse de hershey-chase.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/15-hershey-chase-avant.png (panneau, 1er paragraphe) ; /tmp/lecon-mitose-adn/captures-1280/16-adn-support-avant.png
- **Correction** : Retirer la conclusion « ce qui entre… porte donc l'information » de hershey-chase et la laisser construire à l'élève dans adn-support, à partir de « la bactérie fabrique de nouveaux virus ».

### 3. exercice 4
- **Défaut** : The template imposes a strict order: 'séparation des chromatides', then 'partage de la cellule en deux', then 'décondensation des chromosomes'. When i = 3 (the event after the chromatid separation), the decoy 'la décondensation des chromosomes' comes up in about half the draws and is marked wrong. Yet decondensation belongs to telophase and comes before or alongside the cytokinesis (cytodiérèse), which the manuals place at the end of telophase. A defensible answer is therefore refused, and the feedback ('L'ordre du cycle est : …, puis le partage de la cellule en deux, puis la décondensation des chromosomes') teaches that order as a fact.
- **Preuve** : web/src/components/pilote/exercices/mitose-adn.js l. 217-226: EV = [réplication, condensation, alignement, séparation, partage, décondensation]; i = h.int(1, 3); aut = 2 decoys drawn from the 4 remaining events, décondensation included. The lesson itself, at the 'telophase' step (moteur l. 117), writes 'l'enveloppe du noyau se reforme, la cellule se partage en deux' with no strict order.
- **Correction** : Take 'la décondensation des chromosomes' out of the decoys when a = 'la séparation des chromatides' (or drop decondensation from EV and replace it with 'la reformation de l'enveloppe du noyau' only if a source settles the order). In the feedback, write the end of the cycle as 'télophase : décondensation et partage de la cellule'.

### 4. exercice 4 (même point, autre relecteur)
- **Défaut** : Dans Q1, quand l'événement donné est « la séparation des chromatides », la réponse attendue est « le partage de la cellule en deux ». Or le leurre « la décondensation des chromosomes » peut lui aussi passer pour juste : la décondensation se fait en télophase, en même temps que la cytodiérèse ou avant elle. C'est l'ordre retenu par les manuels marocains : télophase, puis cytodiérèse. Un élève qui suit son manuel se voit refuser une réponse défendable.
- **Preuve** : Sur 400 tirages, 64 ont a = séparation et proposent « décondensation » comme leurre : graines 2, 3, 4, 17 (graine 2 : options partage *, décondensation, alignement). Code : lignes 217 à 221 (EV dans un ordre linéaire, `aut` tiré parmi les autres événements, sans exclusion). La leçon elle-même place la télophase avant la décondensation (« Les chromosomes arrivent aux pôles, l'enveloppe du noyau se reforme, la cellule se partage en deux », moteur l. 117 ; puis « Les chromosomes se décondensent : la cellule fille est en G₁ », l. 266), mais ces deux événements ne se suivent pas strictement.
- **Correction** : Quand i === 3, retirer « la décondensation des chromosomes » de `aut` : `EV.filter((x) => x !== a && x !== b && !(i === 3 && x === EV[5]))`. On peut aussi limiter i à 1..2.

## À corriger

### 1. anaphase
- **Défaut** : Avant la question « Que va séparer l'anaphase ? », la figure relie déjà chaque chromatide d'un même chromosome à un pôle opposé par sa propre fibre. La rétroaction de la bonne réponse de metaphase (moteur l.105) dit « Chaque chromatide est reliée à un pôle par sa fibre. » Le mot « fuseau », cliquable dans la suite de metaphase, ouvre une fiche qui dit « chacune tire une chromatide vers son pôle » (l.419). La bonne réponse, « les deux chromatides de chaque chromosome », est donc écrite avant d'être demandée.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/05-anaphase-avant.png ; /tmp/lecon-mitose-adn/captures-1280/04-metaphase-apres.png
- **Correction** : Ôter de la rétroaction de metaphase et de la fiche « fuseau » le rattachement d'une chromatide à un pôle (le garder pour la suite de anaphase), ou poser la question avant que la scène relie chaque chromatide à un pôle.

### 2. prophase
- **Défaut** : L'entrée ne pose pas l'état de départ : elle part des deux cellules filles laissées par l'énigme et les fond, à rebours, en une seule cellule mère. À 0,3 s, trois cellules se superposent et le compteur de la mère s'affiche en transparence : « dans la cellule · 4 chromosomes · 8 chromatides · ADN : 4q ». Ce compteur contredit d'avance le leurre « deux chromosomes collés : il y en a donc 8 ». Cause : moteur l.92, MI({ u: 2 }) remet fd et cnt à 0 par interpolation.
- **Preuve** : /tmp/lecon-mitose-adn/relecture/prophase-entree-2.png (tiré de captures-1280/03-prophase-entree-bande.png, image 2/6)
- **Correction** : Poser la cellule mère en G₂ sans fondu depuis les filles (fd et cnt mis à 0 instantanément), puis jouer seulement la condensation.

### 3. phase-s
- **Défaut** : Pendant la révélation, les étiquettes « phase S » et « G₂ » et trois yeux de réplication sur le chromosome apparaissent alors que le point reste sur le palier à 2q et que la courbe ne monte pas encore (image 4/6, 0,9 s). Les étiquettes sont en avance sur la courbe, et le chromosome se copie sans que la quantité d'ADN change. Cause : mitose-adn-scenes-b.js l.86 (lab passe de 1 à 2 dès le début) et l.101 (les yeux grandissent dès u > 0), alors que la montée ne commence qu'à x = 270, soit u ≈ 0,43 (l.32-33).
- **Preuve** : /tmp/lecon-mitose-adn/relecture/phase-s-rev-4.png ; /tmp/lecon-mitose-adn/captures-1280/20-phase-s-revelation-bande.png
- **Correction** : Ne faire apparaître les yeux de réplication et les étiquettes « phase S » / « G₂ » qu'au moment où le point quitte le palier bas, en synchronisant les seuils sur la montée.

### 4. ou-mitose
- **Défaut** : Sur la courbe, la bande « mitose » et son surlignage rouge s'arrêtent avant la chute. La descente tombe dans une colonne sans nom, entre deux traits, avant « G₁ ». Le texte dit pourtant « la mitose est sur le palier haut, jusqu'à la chute », et l'étape chute dit « La mitose se termine : la cellule se partage en deux, et la courbe redescend ». La figure laisse la chute hors de toute phase. Cause : scenes-b l.59 (surlignage de 450 à 592) et l.61-62 (traits à 590 et 620, aucune étiquette entre les deux).
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/23-condensation-avant.png ; /tmp/lecon-mitose-adn/captures-1280/24-chute-avant.png ; /tmp/lecon-mitose-adn/captures-1280/25-g1-fille-entree.png (même figure à condensation, chute, g1-fille, rappel et aux items du bac)
- **Correction** : Étendre la colonne « mitose » et son surlignage jusqu'au bas de la chute et supprimer le trait à 590.

### 5. rappel
- **Défaut** : Ce « Vérifie » demande ce que contient une cellule en métaphase. Le point rouge est posé sur le palier haut, au niveau de 4q, avec les étiquettes G₁ / phase S / G₂ / mitose affichées. Le leurre « 4 chromosomes à une chromatide, 2q » est donc éliminé par simple lecture du graphique, et la quantité « 4q » des deux autres options est donnée.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/27-rappel-avant.png ; moteur l.269 (CY({ u: 4, … vis: 1, lab: 3 }))
- **Correction** : Pour ce rappel, masquer le point, ou montrer une scène qui ne lit pas la quantité d'ADN.

### 6. deux-filles
- **Défaut** : Avant la question « Que dire des deux molécules filles ? », la scène montre les deux molécules complètes : chacune a un brin ancien (noir) et un brin neuf (rouge), avec des séquences lisibles et identiques. Les deux leurres sont contredits par l'écran : « l'une ancienne, l'autre neuve » par les couleurs, « complémentaires l'une de l'autre » par les lettres identiques. Ils n'attrapent plus aucune erreur.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/34-deux-filles-avant.png
- **Correction** : Poser la question avant la fin de la copie (brins neufs incomplets ou lettres masquées), ou remplacer les leurres par des erreurs que la figure ne dément pas.

### 7. bac-qcm-s
- **Défaut** : À 1280×800, le panneau déborde : la 4ᵉ option « (4, d) » est sous le pli et la 3ᵉ est coupée par la barre Retour / Choisis d'abord. Rien n'indique qu'il faut faire défiler. Même défaut à bac-qcm-mitose (« (4, a) » invisible) et à bac-2 (3ᵉ option coupée). Le parcours signale un débordement du texte du panneau à 24 étapes sur 44 (parcours-1280.txt). À bac-lignes et meselson-2 (après réponse), l'en-tête de partie est rogné en haut.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/38-bac-qcm-s-avant.png ; /tmp/lecon-mitose-adn/captures-1280/39-bac-qcm-mitose-avant.png ; /tmp/lecon-mitose-adn/captures-1280/42-bac-2-avant.png ; /tmp/lecon-mitose-adn/captures-1280/41-bac-lignes-avant.png
- **Correction** : Pour les items du bac, faire tenir l'énoncé et toutes les options dans 800 px de haut (énoncé replié ou plus compact), ou signaler visiblement que la suite est en dessous.

### 8. replication
- **Défaut** : En fin de copie (4,5 s et 5 s), l'étiquette « ADN polymérase » du haut s'écrit par-dessus la légende « brin neuf ». Tout au long de l'animation, la pastille de la polymérase recouvre la base en cours sur le brin ancien.
- **Preuve** : /tmp/lecon-mitose-adn/relecture/replication-chevauchement.png ; /tmp/lecon-mitose-adn/relecture/sheet-replication.png ; mitose-adn-scenes-c.js l.132 et l.135
- **Correction** : Placer la légende hors de la course de l'étiquette (en bas, ou à gauche), ou faire disparaître l'étiquette avant la dernière base.

### 9. bac-doc
- **Défaut** : Dans le document 2, la lettre « c » de la cellule c touche la première chromatide rouge de la cellule.
- **Preuve** : /tmp/lecon-mitose-adn/relecture/bac-doc-c.png (tiré de captures-1280/40-bac-doc-avant.png) ; mitose-adn-scenes-d.js l.23
- **Correction** : Décaler la lettre ou abaisser les chromatides de la cellule c.

### 10. v-savoir
- **Défaut** : Sur téléphone (390 px), toute la page défile de côté de 33 px, à chaque étape : le titre de la leçon « L'information génétique : mitose, ADN, réplication » (div.pilote-titre, 407 px de large) est coupé à « réplica ». Mesure : scrollWidth = 423 pour clientWidth = 390. Les captures 390 font toutes 423 px de large. mitose-adn.css n'a pas la règle de retour à la ligne que portent complexes.css, complexes-2/3.css et ondes-periodiques.css (`.pilote-titre { white-space: normal; flex-wrap: wrap; min-width: 0; }`).
- **Preuve** : /tmp/lecon-mitose-adn/relecture/390-viewport.png ; /tmp/lecon-mitose-adn/relecture/390-scrollx.png ; web/src/app/pilote/mitose-adn/mitose-adn.css l.75-81
- **Correction** : Ajouter à mitose-adn.css, sous 640 px, la règle de retour à la ligne du titre déjà utilisée par les autres leçons à titre long.

### 11. nucleotide
- **Défaut** : Sur téléphone, les étiquettes « phosphate » et « sucre » se collent en « phosphatesucre », et « phosphate » sort du cadre du nucléotide.
- **Preuve** : /tmp/lecon-mitose-adn/relecture/390-nucleotide.png (tiré de captures-390/28-nucleotide-entree.png) ; mitose-adn-scenes-c.js l.93
- **Correction** : Écarter les deux étiquettes (ou les placer sur deux hauteurs) pour la largeur téléphone.

### 12. bilan
- **Défaut** : Le détail du bilan affiche « ✓ la mitose double l'ADN » quand l'élève a réussi l'étape condensation. Avec la coche, une affirmation fausse se lit comme un acquis, alors que les autres lignes sont des énoncés justes (« complémentaire n'est pas identique »). Le libellé « nommer une phase » est aussi rattaché à l'étape anaphase, qui demande ce que sépare l'anaphase et non le nom d'une phase (le geste de nommer est à ordre-phases).
- **Preuve** : moteur l.436-440 ; texte du panneau de l'étape 44 dans /tmp/lecon-mitose-adn/captures-1280/index.json (« ✓ chromatide et chromosome ✓ la mitose double l'ADN ✓ nommer une phase … »)
- **Correction** : Formuler chaque ligne comme un acquis juste (par ex. « la condensation ne double pas l'ADN ») et rattacher « nommer une phase » à ordre-phases ou à bac-lignes.

### 13. chute
- **Défaut** : The feedback on the decoy '2 chromosomes à deux chromatides, 2q' ends with 'Et 2q correspond à 4 chromatides', which refutes nothing: 2 chromosomes × 2 chromatides = 4 chromatides = 2q, so this decoy is consistent on DNA quantity. Its only error is the number of chromosomes. The hint on the third decoy, 'Combien de chromatides correspondent à 2q ?', also types the value by hand instead of using ADN_FILLE.
- **Preuve** : moteur l. 263-264. With n = 2: 2 × 2 = 4 chromatides, 4 / n = 2q = ADN_FILLE (node: etatMitose(7).adn = 2).
- **Correction** : Decoy 2: drop the second sentence or replace it with 'La quantité, 2q, est juste ; c'est le nombre de chromosomes qui ne l'est pas.' Decoy 3 hint: `Combien de chromatides correspondent à ${q(ADN_FILLE)} ?`

### 14. g1-fille
- **Défaut** : Decondensation is placed after the mitosis, in G₁ ('Les chromosomes se décondensent : la cellule fille est en G₁'), and the 'telophase' step does not mention it. At bac level, decondensation is a defining event of telophase (along with the nuclear envelope reforming). The 'mitose' scene matches this misplacement: cytokinesis at u 5.65-6, then decondensation and nuclear envelopes at u 6.2-7.
- **Preuve** : moteur l. 117-118 and 266; scenes-a l. 154 (cd falls from u = 6.2), l. 171 (nucD from u = 6.3), l. 155 (s1 from 5.65 to 6).
- **Correction** : In the 'telophase' step, write 'les chromosomes se décondensent, l'enveloppe du noyau se reforme, la cellule se partage en deux'. In 'g1-fille', write 'La cellule fille est en G₁ : ses chromosomes sont décondensés.'

### 15. coloration
- **Défaut** : The Feulgen document labels a row 'cellule au repos', while the lesson teaches that the interphase is not a rest ('La cellule n'y est pas au repos', interphase card), and the spec lists 'L'interphase est une phase de repos' as a misconception to fight.
- **Preuve** : outils l. 145: { a: ["cellule au repos"], b: ["noyau coloré"] }; moteur l. 420 (mot interphase).
- **Correction** : Replace it with 'cellule qui ne se divise pas' (the wording of the step's feedback, l. 204) or 'cellule en interphase'.

### 16. hershey-chase
- **Défaut** : The 'bactériophage' word card says the virus 'fixe son ADN dans la bactérie'. The virus attaches itself to the bacterium and injects its DNA into it: 'fixe son ADN' is inexact, and it blurs what the experiment shows (the DNA enters).
- **Preuve** : moteur l. 429.
- **Correction** : 'Un virus qui infecte les bactéries : il se fixe sur la bactérie et y injecte son ADN ; la bactérie fabrique alors de nouveaux virus.'

### 17. acetabulaire
- **Défaut** : 'On échange les chapeaux… Peu à peu, chaque chapeau prend la forme…' suggests that an existing cap changes shape. In the experiment, the cap is cut off and the cap that grows back takes the form of the foot's species. The scene table writes 'le chapeau', where exercise 5 rightly writes 'le chapeau qui repousse'.
- **Preuve** : moteur l. 132; outils l. 116 (hb: "le chapeau"); exercices/mitose-adn.js l. 248 ("le chapeau qui repousse").
- **Correction** : 'On coupe les chapeaux et on greffe le pédoncule de chaque espèce sur le pied de l'autre. Le chapeau qui repousse prend la forme…', and hb: 'le chapeau qui repousse'.

### 18. exercice 2 (coïncidence 2n / ADN)
- **Défaut** : With 2n = 4, the DNA quantity after the copy (4q) equals the number of chromosomes (4). The trap '2n et quantité d'ADN confondus' is then dropped and a student who makes exactly this confusion gets the answer right in G₂, prophase, metaphase and anaphase. The file header says 'tout tirage où deux valeurs coïncident est exclu'.
- **Preuve** : exercices/mitose-adn.js l. 131 (n2 ∈ {4, 6, 8, 46}) and l. 142: piege(e.chrom, e.adn, …) returns [] when e.chrom === e.adn, i.e. 4 === 4 for k ∈ {2, 3, 4, 5}.
- **Correction** : Exclude n2 = 4 when k ∈ {2, 3, 4, 5} (redraw), or take 4 out of the list for this template.

### 19. exercice 3 (point t4 absent, version 1)
- **Défaut** : In the 'construire' variant, the table of points has no point at t4 (end of the high plateau): it goes from (t3, g2) straight to (t5, g1). A student told to plot 'point à point' draws a slow descent across the whole mitosis, while the figure in the correction (svgCourbe) holds the plateau up to t4 and then drops in 1 h. The data contradict the correction and teach a false curve shape.
- **Preuve** : exercices/mitose-adn.js l. 169: lignes = [[0,g1],[t1,g1],[t2,g2],[t3,g2],[t5,g1],[fin,g1]]; l. 41: courbeUA uses [T.t4, g2] then [T.t5, g1].
- **Correction** : Add [T.t4, g2] to `lignes` (and to `ts`).

### 20. exercice 1 (anaphase, leurre « 2 × 2n par pôle »)
- **Défaut** : Variante « composer », en anaphase : le retour du leurre « 2 × 2n par pôle » dit « La cellule a toujours 2n chromosomes ». C'est faux en anaphase : la cellule entière compte 4n chromosomes à une chromatide, soit 2n par pôle.
- **Preuve** : Graine 18 (2n = 6, anaphase) : leurre « 12 par pôle », retour « La cellule a toujours 6 chromosomes : chacun a une chromatide. » Ligne 76.
- **Correction** : En anaphase (et en télophase), écrire : « Chaque pôle reçoit ${n2} chromosomes, un par chromatide séparée : tu as compté deux fois chaque chromosome. »

### 21. exercice 1 (singulier « le chromosome d'origine paternelle »)
- **Défaut** : Le singulier « le chromosome d'origine paternelle est en rouge » ne correspond pas au schéma : n chromosomes sur 2n sont rouges, un par paire (col(r) alterne).
- **Preuve** : Ligne 112 ; dessinCellule : col = (r) => (r % 2 ? "ink" : "a") sur 2n rangées, donc n chromosomes rouges. Graine 2 : 2n = 8, soit 4 chromosomes rouges.
- **Correction** : « (les chromosomes d'origine paternelle sont en rouge) ».

### 22. exercice 2 (2n = 4, même point)
- **Défaut** : Quand 2n = 4 et que l'ADN est doublé (G₂, prophase, métaphase, anaphase), la réponse attendue vaut 4q, soit exactement 2n. L'élève qui commet l'erreur ciblée « 2n et quantité d'ADN confondus » est noté juste, et le piège disparaît (piege() l'exclut parce que v === rep). L'en-tête du fichier promet pourtant que « tout tirage où deux valeurs coïncident est exclu ».
- **Preuve** : 94 tirages sur 600. Graine 8 : 2n = 4, métaphase, Q3 reponse = 4, aucun piège 2n. Lignes 131 et 142.
- **Correction** : Retirer 4 de h.pick([4, 6, 8, 46]) quand k ∈ {2, 3, 4, 5}, ou tirer à nouveau dans ce cas.

### 23. exercice 2 (anaphase, Q1 puis Q3)
- **Défaut** : En anaphase, Q1 fait compter « vers chaque pôle », puis Q3 demande l'ADN de la cellule entière. L'élève qui répond 2 a compté un seul pôle (8 chromatides ÷ 4). Le retour lui dit pourtant « Tu as oublié la copie de l'ADN », avec l'étiquette « copie de l'ADN oubliée » : ni l'étiquette ni le retour ne correspondent à son erreur.
- **Preuve** : Graine 5 : 2n = 8, anaphase, Q3 reponse 4, piège v = 2 {copie de l'ADN oubliée}. Ligne 142.
- **Correction** : Pour k === 5, donner au piège 2 le retour « Tu as compté un seul pôle : la question porte sur la cellule entière, dont les deux lots ne sont pas encore séparés » et une étiquette propre (« un pôle pris pour la cellule »).

### 24. exercice 3 (Q2, phase S nommée dans l'énoncé)
- **Défaut** : Variante « construire » : l'énoncé dit « La phase S commence à t = t1 h et se termine à t = t2 h ». Q2 demande ensuite « Quelle étape du cycle occupe le segment de t = t1 h à t = t2 h ? ». La réponse est donc écrite dans l'énoncé.
- **Preuve** : Graine 1 : énoncé « La phase S commence à t = 4 h et se termine à t = 10 h », Q2 « segment de t = 4 h à t = 10 h », réponse « la phase S ». Lignes 172 et 176 (128 tirages « construire » sur 400).
- **Correction** : Ne pas nommer la phase S dans l'énoncé (« entre t1 et t2, la quantité varie régulièrement »). Ou faire porter Q2 sur un autre segment, celui de t3 à t5 (mitose) ou celui de t2 à t3 (G₂).

### 25. exercice 3 (t4, version 2)
- **Défaut** : Variante « construire » : le tableau donne (t3 ; g2) puis (t5 ; g1), mais pas t4. Tracée « point à point » comme le demande l'énoncé, la courbe descend en pente de t3 à t5. La courbe de correction garde au contraire le palier jusqu'à t4 puis chute en 1 h. La correction ne correspond pas au tracé demandé.
- **Preuve** : Graine 1 : tableau 0, 4, 10, 14, 17, 20 h, sans t4 = 16 ; svgCourbe trace le palier à 20 UA jusqu'à 16 h, puis la chute de 16 à 17 h. Lignes 167 à 170 (le tableau omet T.t4) et 41 et 182.
- **Correction** : Ajouter la ligne [T.t4, g2] au tableau (`lignes`).

### 26. exercice 4 (Q2)
- **Défaut** : Q2 « Quand la cellule copie-t-elle son ADN ? » : seule la bonne option porte une justification (« en phase S, avant la mitose »). Elle est aussi la plus longue sur 400 tirages sur 400. La question est par ailleurs identique à chaque tirage.
- **Preuve** : Ligne 219 : « en phase S, avant la mitose » face à « pendant la prophase » et « pendant l'anaphase ». Mesure : bonne option la plus longue sur 400 tirages sur 400.
- **Correction** : Donner aux trois options la même forme : « pendant la phase S », « pendant la prophase », « pendant l'anaphase ». Ou ajouter « pendant la phase G₂ » ou « pendant la phase G₁ » pour varier.

### 27. exercice 5 (marquage, énoncé sans le ³⁵S)
- **Défaut** : 'marquage' variant: the statement gives only the share of ³²P in the pellet and says nothing about where the ³⁵S goes. The right answer, 'l'ADN, seul à entrer dans la bactérie', needs the fact that the proteins stay outside, which the data on screen do not give (only the decoy 'les protéines, qui restent avec le ³⁵S dans le surnageant' gives it away).
- **Preuve** : exercices/mitose-adn.js l. 304 (statement) and l. 307-310 (options).
- **Correction** : Add a result to the statement: 'Le ³⁵S est retrouvé surtout dans le surnageant.' (illustrative value given as such if it is a number).

### 28. exercice 5 (marquage, même point vu autrement)
- **Défaut** : Document « marquage » : l'énoncé ne donne que la part du ³²P dans le culot, et jamais où va le ³⁵S. La bonne réponse « l'ADN, seul à entrer dans la bactérie » exige donc un fait absent de l'énoncé. Ce fait n'apparaît que dans un leurre (« les protéines, qui restent avec le ³⁵S dans le surnageant »), qui sert ainsi de donnée.
- **Preuve** : Graines 1, 2, 3. Ligne 304 : seul « ${culot} % du ³²P est dans le culot » est donné. Ligne 308 : « seul à entrer ». Ligne 309 : le leurre apporte le résultat du ³⁵S.
- **Correction** : Ajouter à l'énoncé : « le ³⁵S se retrouve presque entièrement dans le surnageant » (valeur illustrative, dite telle).

### 29. exercice 5 (Avery et Griffith, case cachée)
- **Défaut** : Documents Avery (case cachée sur la ligne « sans son ADN ») et Griffith (case cachée sur la dernière ligne) : la case cachée est le résultat décisif. Les autres lignes ne permettent pas de la déduire, et la question suivante (« Que conclure ? ») s'appuie sur ce résultat. L'élève doit réciter l'issue de l'expérience au lieu d'exploiter le document, ce qui contredit le titre « Exploiter une expérience ».
- **Preuve** : Avery, graines 10, 11, 25 : Q1 « Quel résultat pour la ligne « l'extrait sans son ADN » ? ». Rien n'exclut qu'une autre molécule que l'ADN ou les protéines transforme les R. Griffith, graines 18, 24, 32 : ligne « S tuées + R vivantes » cachée. Lignes 265 et 285.
- **Correction** : Ne cacher que les lignes déductibles (Avery : cache = 1 ; Griffith : cache = 1). Ou, quand la case décisive est cachée, remplacer « Que conclure ? » par une question de prédiction sous une hypothèse donnée (« si l'ADN est le principe transformant, que prévois-tu ? »).

### 30. exercice 5 (hypothèse / protocole)
- **Défaut** : Variante « hypothèse / protocole » : la bonne option est toujours nettement la plus longue et la seule détaillée (deux lots nommés, ce qu'on fait de chacun). La correction ne nomme pas le bon protocole et n'explique pas pourquoi il éprouve l'hypothèse.
- **Preuve** : Mesure : bonne option la plus longue sur 71 tirages sur 71. Graine 4 : « préparer deux lots d'extrait, l'un sans ADN, l'autre sans protéines, et les mettre chacun avec des R » (96 caractères), face à « observer l'extrait entier au microscope » (38). Graine 30 : 113 caractères face à 50 et 72. Lignes 318 à 326.
- **Correction** : Écrire les leurres avec le même niveau de détail (par exemple « préparer un seul lot d'extrait entier et le mettre avec des R, puis recommencer dix fois »). Ajouter à la correction une ligne qui nomme le protocole juste et le résultat attendu si l'hypothèse est vraie.

### 31. exercice 6
- **Défaut** : La troisième ligne de la correction n'est pas accordée : « Il contient 0 G, en face des 0 C du premier brin », « en face des 1 C ». Quand le brin n'a aucun C, Q2 vaut 0 sans que l'énoncé y prépare.
- **Preuve** : Graine 23 : « Il contient 0 G, en face des 0 C du premier brin. » Graine 3 : « en face des 1 C ». Q2 vaut 0 dans 163 tirages sur 2000 et 1 dans 479. Ligne 349.
- **Correction** : Accorder la phrase : « aucun G : le premier brin n'a aucun C », « 1 G, en face de l'unique C », sinon « k G, en face des k C ». Ou imposer nC ≥ 2 au tirage.

### 32. exercice 7 (dispersif, « la bande unique »)
- **Défaut** : Modèle dispersif : Q2 parle de « la bande unique ». Elle donne ainsi la réponse de Q1 (« Combien de bandes ? » → 1), affichée en même temps.
- **Preuve** : Graine 7 : Q1 « Combien de bandes observe-t-on à la génération 1 ? » (rep 1, piège 2) ; Q2 « Que devient la bande unique d'une génération à la suivante… ». Ligne 378.
- **Correction** : « Que devient la position de la bande (ou des bandes) d'une génération à la suivante ? », avec le leurre « elle se partage en deux bandes » conservé.

### 33. exercice 7 (semi-conservatif nommé)
- **Défaut** : Modèle semi-conservatif : l'énoncé dit « on suppose ici la réplication semi-conservative », puis Q3 demande « le seul modèle compatible ». La réponse est lue dans l'énoncé.
- **Preuve** : Graines 2, 3, 4 : énoncé ligne 391 (nom = semi-conservative), Q3 lignes 384 à 388, réponse « le modèle semi-conservatif ».
- **Correction** : Poser Q3 dans un énoncé qui ne nomme pas le modèle, ou en faire une question séparée (une autre variante du gabarit) où l'élève reçoit les observations sans hypothèse.

### 34. exercice 7 (étiquette du leurre conservatif)
- **Défaut** : Q3, leurre « le modèle conservatif » : l'erreur décrite par le retour est « deux bandes = conservatif », mais l'étiquette posée est « conservatif à une bande », qui désigne l'erreur inverse.
- **Preuve** : Ligne 387 : fb « Tu as pris deux bandes pour la signature du conservatif… », erreur: "conservatif à une bande". Graine 2.
- **Correction** : Ajouter à `erreurs` une étiquette « deux bandes prises pour le conservatif » et la poser sur ce leurre.

## À discuter

### 1. g2-compte
- **Défaut** : Avant la question « Combien de chromosomes, et de chromatides par chromosome ? », le chromosome dessiné au-dessus du point a deux chromatides : le leurre « 8, chacun à une chromatide » est contredit par la figure. La question garde son enjeu (4 ou 8).
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/21-g2-compte-avant.png
- **Correction** : Masquer le chromosome (chr: 0) jusqu'à la réponse, comme à g1 et à rappel.

### 2. telophase
- **Défaut** : À l'entrée, la scène reste figée sur l'anaphase pendant environ 1,4 s alors que le panneau dit déjà « Les chromosomes arrivent aux pôles, l'enveloppe du noyau se reforme ». Ensuite, l'arrivée aux pôles, le partage et les noyaux s'enchaînent en moins d'une seconde (entre 1,35 s et 2,25 s).
- **Preuve** : /tmp/lecon-mitose-adn/relecture/sheet-telophase.png ; /tmp/lecon-mitose-adn/captures-1280/06-telophase-entree-bande.png
- **Correction** : Démarrer le mouvement avec le texte et l'étaler sur toute la durée.

### 3. enigme
- **Défaut** : La révélation de l'énigme est un fondu enchaîné, pas un partage : à 0,6 s, trois cellules et trois noyaux se superposent en transparence. L'élève ne voit pas la cellule se diviser.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/02-enigme-revelation-bande.png (image 3/6)
- **Correction** : Acceptable pour une révélation de pari qui ne veut pas montrer le mécanisme ; sinon, un fondu plus franc (l'une s'efface avant que les deux n'apparaissent).

### 4. trois-modeles
- **Défaut** : Les trois modèles défilent un par un et l'étape s'arrête sur le seul modèle dispersif. L'élève ne voit jamais les trois côte à côte avant meselson-1 et meselson-2, qui demandent de les comparer (le panneau, lui, les décrit tous les trois). À 0,3 s, les lettres de l'étape précédente se superposent au dessin du modèle conservatif.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/30-trois-modeles-entree.png ; /tmp/lecon-mitose-adn/captures-1280/30-trois-modeles-entree-bande.png
- **Correction** : Finir sur les trois modèles réunis, comme dans la figure de bac-2.

### 5. complementaire
- **Défaut** : Le titre de la scène dit « Une molécule d'ADN » alors que la scène ne montre qu'un brin, et que le panneau dit « Voici un brin d'ADN de 6 bases ».
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/29-complementaire-avant.png ; mitose-adn-scenes-c.js l.123 et l.148
- **Correction** : Titrer « Un brin d'ADN » tant que le brin complémentaire n'est pas affiché.

### 6. chromosomes-role
- **Défaut** : La question commence par « Dans le noyau, qu'est-ce qui désigne les chromosomes… » et un leurre répond « ils se trouvent dans le noyau de la cellule ». La question elle-même rend ce leurre hors sujet.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/11-chromosomes-role-avant.png ; moteur l.148-153
- **Correction** : Retirer « Dans le noyau, » de la question pour que le leurre (localisation prise pour un rôle) reste tentant.

### 7. adn-support
- **Défaut** : Le tableau affiche « surtout dans le culot (80 %) » sans préciser « valeur illustrative ». La précision n'apparaît que dans la rétroaction de la bonne réponse de hershey-chase : l'élève qui a parié faux ne la lit jamais.
- **Preuve** : /tmp/lecon-mitose-adn/captures-1280/16-adn-support-avant.png ; moteur l.186
- **Correction** : Porter la mention « valeur illustrative » dans la scène, sous le tableau.

### 8. g1
- **Défaut** : DNA convention: G₁ = 2q, G₂ = 4q, q = one gamete. Fiche G1 writes q → 2q → q, and Moroccan corrigés often note G₁ = Q. The choice is written down (meiose decision 3, spec §10 q. 1), but a student may meet the other convention on exam day.
- **Preuve** : outils l. 24-25; docs/bible/04-svt.md l. 390, 400, 422; spec §9.3 and §10 q. 1.
- **Correction** : Keep the convention, but add once (in 'g1' or 'bac-doc') a sentence saying that a paper may write Q for the G₁ quantity, and that the doubling is what matters.

### 9. acetabulaire (« pas de mélange »)
- **Défaut** : The feedback on the decoy 'un mélange des deux' asserts 'Pas de mélange'. In the classic grafts (Hämmerling), the first cap that grows back is often intermediate, and only the following ones take the form of the nucleus's species. The spec knowingly leaves this nuance out (§9.3), but the feedback states the opposite. The same goes for exercise 5, 'greffe' variant ('Pas de mélange : un seul noyau…').
- **Preuve** : moteur l. 138; exercices/mitose-adn.js l. 258; spec §9.3 (Acétabulaire).
- **Correction** : Say 'À terme, pas de mélange : …', or make clear that the document reports the lasting cap.

### 10. chromosomes-role (fiche fuseau)
- **Défaut** : The 'fuseau' word card says that each fiber 'tire une chromatide vers son pôle'. Not all spindle fibers attach to a chromatid (polar fibers).
- **Preuve** : moteur l. 419.
- **Correction** : 'Des fibres tendues entre les deux pôles ; certaines s'accrochent au centromère et tirent chaque chromatide vers son pôle.'

### 11. coloration (cytoplasme)
- **Défaut** : The feedback 'Le cytoplasme reste incolore : l'ADN n'y est pas' is absolute, while mitochondria (and chloroplasts) contain DNA. Feulgen does not detect it under the light microscope.
- **Preuve** : moteur l. 206.
- **Correction** : 'Le cytoplasme reste incolore : on n'y détecte pas d'ADN ; l'ADN est dans le noyau.'

### 12. chute (place de la chute)
- **Défaut** : Where the drop sits on the curve: the scene puts it at cytokinesis (telophase, u = 6 at x = 620, already on the low plateau), while fiche G1 writes 'chute à l'anaphase'. The spec flags it as unverified (§9.3), and no question depends on it, but the scene shows it.
- **Preuve** : scenes-b l. 33-34 (PTS, PX[6] = 620); docs/bible/04-svt.md l. 400-401.
- **Correction** : Settle it from a transcribed corrigé (SVT 2024 N, PC 2026 N), then bring the fiche or the scene into line.

### 13. exercice 9 (tige G₁)
- **Défaut** : La tige G₁ reprend l'item 2 d'un sujet du bac (« Au cours de la phase G₁ de l'interphase, chaque chromosome est : monochromatidien non condensé ») mais la reformule (« les chromosomes sont : monochromatidiens non condensés »). L'item 4 (« fin de la phase S ») est en revanche recopié mot pour mot. L'énoncé dit « un item de la forme de la première partie » sans indiquer lesquels sont cités.
- **Preuve** : docs/sujets/svt/meiose-fecondation-brassages.md l. 446 à 450, comparé à mitose-adn.js l. 432 et 442 ; graines 7, 8, 9.
- **Correction** : Soit citer exactement les deux items du sujet (avec leur source), soit dire clairement que les autres moments sont engendrés. Ne pas corriger la grammaire de l'item « fin de S » (« pas des yeux »), qui est une citation.

### 14. exercice 9 (étiquette « toujours en X »)
- **Défaut** : L'étiquette « un chromosome toujours en X » est posée sur « bichromatidiens non condensés » en G₁ ou dans une cellule fille. Un chromosome non condensé n'a pas la forme d'un X : l'erreur réelle est la copie supposée déjà faite.
- **Preuve** : Lignes 445 et 451 ; graine 7 (G₁) : « bichromatidiens non condensés » {un chromosome toujours en X}.
- **Correction** : Réserver « un chromosome toujours en X » au cas « bichromatidiens condensés ». Pour le non condensé, une étiquette « chromatides comptées avant la copie ».

### 15. exercice 1 (étiquette du leurre « une » chromatide)
- **Défaut** : Variante « composer », prophase et métaphase : le leurre « une » chromatide porte l'étiquette « chromosomes et chromatides confondus », alors que le retour décrit une copie oubliée.
- **Preuve** : Ligne 81 : erreur `par === 1 ? "phases confondues" : "chromosomes et chromatides confondus"` ; fb « la copie est faite : chaque chromosome en a deux ». Graine 3.
- **Correction** : Étiquette « copie de l'ADN oubliée » (à ajouter à `erreurs`).

### 16. exercice 8
- **Défaut** : L'énoncé donne les deux brins de la molécule mère. Les réponses à Q1 et Q2 sont donc recopiables telles quelles depuis l'énoncé, sans appliquer la complémentarité. Le seul piège prévu est la copie du modèle.
- **Preuve** : Graine 1 : énoncé « brin du haut A G C C T G G T C et brin du bas T C G G A C C A G » ; Q1 rep = TCGGACCAG (le brin du bas), Q2 rep = AGCCTGGTC (le brin du haut). Lignes 408 à 411.
- **Correction** : Ne donner que le brin du haut, ou demander d'abord le brin du bas puis les filles, si l'objectif est de faire appliquer l'appariement.

### 17. exercice 6 (notation des bases)
- **Défaut** : Notation des bases : l'énoncé les met en mode math ($A\,G\,C…$), donc en italique KaTeX. La correction et l'exercice 8 les écrivent en romain (« A G C C »). L'écriture change d'un exercice et d'une ligne à l'autre.
- **Preuve** : Ligne 344 (énoncé en $…$), lignes 349 et 408 (texte brut).
- **Correction** : Écrire la séquence en texte, sans $, comme dans la correction et l'exercice 8.

### 18. exercice 5 (greffe)
- **Défaut** : Document « greffe » : l'en-tête de colonne dit « le chapeau qui repousse », mais l'énoncé ne dit jamais qu'on coupe le chapeau. Q1 fait aussi conclure sur les « deux premières lignes » alors que le résultat de la deuxième est caché et n'est demandé qu'en Q2.
- **Preuve** : Graine 7 ; lignes 248, 250 et 255.
- **Correction** : Ajouter « on coupe le chapeau, puis on observe celui qui repousse », et poser Q2 (ligne cachée) avant Q1.

## Ce qui n'a pas été vérifié

### Écran
Je n'ai vérifié ni les neuf gabarits d'exercices (aucune capture ni tirage), ni le thème clair à 390 px et le thème sombre à 1280 px (le paquet ne contient que le clair à 1280 et le sombre à 390), ni les largeurs intermédiaires 900 et 1024 px.

Les cinq réponses fausses ont été faites, sur mon serveur de développement (port 5402, arrêté depuis par son numéro de processus), aux étapes anaphase, adn-support, g2-compte, rappel, deux-filles, retour-enigme et bac-2-suite (dossier /tmp/lecon-mitose-adn/relecture/mauvaise-1280). La révélation après deux erreurs n'a été vue qu'à retour-enigme (dossier /tmp/lecon-mitose-adn/relecture/dense). Les indices relus sont ceux de ces étapes seulement.

Je n'ai pas fait les légendes fausses aux schémas ordre-phases et cycle-roue. Je n'ai pas ouvert visuellement le détail replié du bilan : le constat repose sur le code et sur le texte du panneau.

Pour les animations longues, je n'ai capturé en rafale que telophase, replication et retour-enigme (rafales prises au serveur de développement, pas au build). Les autres ne sont vues que sur 1,5 s de bande.

Les rapports de pilotes-fuites et de pilotes-fuites-ecran ne signalent rien (0 signalement) : il n'y avait rien à confirmer ni à écarter.

La science et la fidélité des citations du bac (corrigés RR 32F et 34F) ne sont pas relues ici ; elles reviennent aux deux autres lecteurs.

Je n'ai rien modifié ni commité dans le dépôt ; git status est vide.

### Science
Not checked: the visual rendering (scenes, KaTeX, colours: that the 'k-a' / '--color-signal' chromosome really appears red, as exercise 1 says); the mechanics of noyau.js beyond the order of the options (bets not shuffled, so the indexes in 'Tes paris' are right); the exam quotations against the PDFs themselves (checked only against the transcription docs/sujets/svt/meiose-fecondation-brassages.md, whose texts, numbers and keys match: (2,b), (4,a), (4,b)); the historical facts (Griffith 1928, Avery 1944, Hershey-Chase 1952, Meselson-Stahl 1958, Watson-Crick 1953, Flemming) checked against fiche G1 and the sources cited in the files, not against primary sources; the Moroccan vocabulary (cloison / phragmoplaste, fuseau achromatique, ADN polymérase) and the official textbook order of telophase, which I am stating from the usual knowledge of French-language manuals, not from a source I read. Exercise templates: the 9 templates run 3,000 times each with a pseudo-random generator (checked: no duplicate options, exactly one right answer per QCM, no trap equal to the answer within the tolerance). Not every combination is covered, and the texts of the drawn instances were reviewed by reading the code, not one by one. The cells drawn by dessinCellule were checked through the code (chromosome and chromatid counts), not on screen. The 'Lire d'abord la courbe' feedback in 'bac-doc' and the bet feedbacks were checked for science, not for pedagogy.

### Exercices
J'ai lu au moins trois tirages complets de chaque gabarit et fait des contrôles par code sur 400 à 2000 graines : longueur relative des options, coïncidences de valeurs, fréquence des cas limites. Le vérificateur `node scripts/pilotes-exercices.mjs --tirages 300` ne signale aucun défaut sur 2700 tirages de mitose-adn. Ce que je n'ai pas fait :
- je n'ai ouvert aucun SVG (cellules dessinées, courbes) : je n'ai pas vérifié visuellement que chaque schéma montre bien la phase annoncée, ni la lisibilité du surlignage de la mitose quand elle ne dure qu'une heure ;
- je n'ai pas vérifié le rendu KaTeX, ni le comportement de `normaliser` sur une séquence saisie avec des espaces ou en minuscules, ni la saisie décimale (« 12,5 ») par `lireNombre` ;
- je n'ai pas vérifié la mise en page sur téléphone ;
- je n'ai pas relu la leçon au-delà des étapes télophase, chute et g1-fille.
L'exactitude des expériences historiques (Acetabularia, valeurs Hershey-Chase) n'a été contrôlée que contre les sources citées dans mitose-adn-outils.js. Fichier relu : web/src/components/pilote/exercices/mitose-adn.js, au commit c3da19f8.

## Vérification, tour 1

Points repris du tour 2 de relecture (commit 924dbb82). Les captures regardées sont à 1280×800 et 390×844.

**Bloquant**
- adn-support : corrigé. Les rétroactions de pari de hershey-chase ne parlent plus que du lieu (« le ³²P est surtout dans le culot, avec les bactéries » ; « c'est le ³⁵S qui reste dans le surnageant »), sans rien dire de l'hérédité ni de « entrer ». La bonne option d'adn-support devient « l'ADN, formé de deux brins de nucléotides » (plus de « entre / injecte ») ; la déduction « ce qui entre porte l'information » passe dans sa rétroaction.

**À corriger**
- deux-filles : corrigé. L'étape reprend la copie à son début (n = 0, polymérases en place, aucun brin neuf) ; la question devient « Quand la copie sera finie, que dira-t-on… » ; la révélation fait avancer la copie puis sépare les deux molécules.
- bac-qcm-mitose : corrigé. Le paragraphe d'introduction est fondu dans la question ; les quatre options tiennent dans le panneau à 1280×800 (citation intacte).
- bac-lignes : corrigé. La phrase « Voici les lignes de la copie » est retirée, la raison d'une ligne validée se retire (CSS de la leçon) ; capture finale regardée après le dernier build (voir « non vérifié »).
- telophase (compteur) : corrigé. « cellule fille » ne s'affiche qu'à partir de u = 5,65, le seuil du partage (`palier` dans mitose-adn-outils.js).
- exercice 3 : corrigé. L'indice et les rétroactions de Q1 ne disent plus « phase S » ni « copie » ; ces mots restent pour Q2.
- exercice 5, Avery : corrigé. La case cachée est « l'extrait entier » (cache = 0), connue depuis Griffith ; la rétroaction du leurre est réécrite.
- adn-support, accord : corrigé (« seul l'ADN entre »).

**À discuter**
- telophase : texte écrit dans l'ordre de la scène (arrivée, partage, puis décondensation et noyaux) ; animation raccourcie de 3,2 s à 2,6 s. La scène n'est pas modifiée.
- exercice 5, greffe : corrigé. La question sur la ligne cachée vient avant la conclusion.
- bac-doc : corrigé. L'en-tête « Document 1 » est abaissé de 14 unités.
- trois-modeles, chute : non traités (aucune réponse lisible avant la question ; chute attend un corrigé transcrit).
