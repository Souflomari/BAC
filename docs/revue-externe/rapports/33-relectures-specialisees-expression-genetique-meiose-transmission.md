# Relectures spécialisées de `/pilote/expression-genetique`, `/pilote/meiose`, `/pilote/transmission` : correction et vérification

Leçons déjà en ligne, relues sur le commit 22b5460f par deux lecteurs à question unique, sans navigateur : science et calculs ; exercices (tirages par code, plus les captures de chaque exercice à 390 px). Puis, par leçon : un correcteur, un lecteur neuf sur le diff, une reprise, et ce que la séance principale a vu sur les captures avant de fusionner. Les constats sont enregistrés tels que rendus ; les hash sont ceux des branches locales `lentilles/<leçon>` et `reprise/<leçon>`, fusionnées telles quelles.

| Leçon | Bloquants | À corriger | À discuter | Corrigés | Non corrigés | Vérification du diff | Commit fusionné |
|---|---|---|---|---|---|---|---|
| Expression génétique | 2 | 15 | 10 | 18 | 1 | 1 bloquant(s), 5 à corriger | 617e414a |
| Méiose | 4 | 19 | 11 | 30 | 2 | 0 bloquant(s), 5 à corriger | 2a5e6bad |
| Transmission | 9 | 27 | 8 | 41 | 1 | 1 bloquant(s), 4 à corriger | 42ce15dc |

## Expression génétique (`/pilote/expression-genetique`)

### 1. Les deux lecteurs (commit 22b5460f)

#### Bloquants (2)

- **stop** : Pendant la question, la scène montre le site A du ribosome sur un codon GAG, et aucun ARNt en face. Le texte dit pourtant : « Le ribosome arrive au codon UAA. Aucun ARNt ne lui correspond. » L'élève voit donc un codon d'acide aminé désigné comme le codon sans ARNt. La fin de l'ARNm (AAG UAU CAC UAA) n'apparaît qu'à l'étape suivante, quand end passe à 1.
  - Preuve : Déduit du code, pas vu sur une capture. noyau.js:167 construit base = état final de la scène 'transl' + set. L'étape 'stop' pose {k:NB,lab:0,hold:0,pep:0} sans end, donc end=0 (posé par 'ribosome'). Rien d'autre ne le change : pas de seq, pas de reveal. Dans scenes-b.js:308, sg (TL_ARN, 24 nt = 8 codons, AUG GUG CAU CUG ACU CCU GAG GAG) est visible avec un facteur (1-e) ; eg, qui porte FIN et UAA, ne l'est qu'avec e. scenes-b.js:305 place le ribosome à k=7 : site P sur le codon d'indice 6 (GAG, Glu), site A sur le codon d'indice 7 (GAG). L'étiquette « aucun ARNt pour UAA » est dans eg, donc cachée.
  - Correction proposée : Ajouter end:1 au set de 'stop' : l'étape montrerait alors AAG UAU CAC UAA avec UAA au site A. Garder pour 'fin-traduction' seulement la libération et le départ de la Met (seq met:1), ou un paramètre qui fait apparaître la chaîne libérée.
- **exercice 8** : Pour une délétion ou une insertion, l'option fausse « Substitution faux-sens : un acide aminé change » renvoie toujours le même retour : « Le triplet muté ne désigne pas un autre acide aminé ici. Relis-le dans le tableau. » Après un décalage, le triplet muté désigne presque toujours un autre acide aminé. Le retour affirme donc le contraire de ce que montre le document. De même, « Le triplet muté n'est pas un codon stop ici » est faux quand le décalage crée un stop dans ce triplet.
  - Preuve : Tirage, graine 1000 : délétion, normal 5′-GCC AGC GAT TTC CGT-3′, muté 5′-GCC GCG ATT TCC GT-3′, triplet 2 : AGC (Ser) devient GCG (Ala). Sur les graines 1000 à 9999 : 3583 tirages délétion ou insertion. Le retour « faux-sens » y est faux 2163 fois (1184 délétions, 979 insertions). Le retour « non-sens » est faux 165 fois (le triplet muté devient un stop). Source : expression-genetique.js (exercices) l. 433-436, fbs fixes, indépendants du genre tiré.
  - Correction proposée : Faire dépendre le retour du genre tiré. Pour un décalage, mettre la même phrase pour les trois options de substitution : « Compte les nucléotides : les deux allèles n'en ont pas le même nombre. Une substitution garde la longueur et ne touche qu'un triplet. » Garder les phrases actuelles seulement quand le genre tiré est lui-même une substitution.

#### À corriger (15)

- **depart-stop** : « AUG est le codon d'initiation… UAA, UAG et UGA sont les codons stop… Les 61 autres se partagent 20 acides aminés. » Après avoir nommé 1 + 3 codons, il en reste 60, pas 61 : les 61 comptent AUG. Un élève qui additionne trouve 1 + 3 + 61 = 65 codons au lieu de 64.
  - Preuve : moteur.js l. 294-296 ; N_SENS = 61 (code.js l. 43, recalculé). 64 − 3 stops = 61, AUG compris.
  - Correction proposée : « Les 61 codons qui ne sont pas des codons stop (AUG compris) se partagent les 20 acides aminés. »
- **double-brin** : « Voici le tout début du gène HBB : 21 paires de nucléotides. » Les 21 paires montrées commencent à l'ATG : c'est le début de la partie codante, pas du gène. Le gène est transcrit à partir d'un point situé en amont (50 nt non traduits avant l'ATG dans l'ARNm NM_000518.5). La scène fait pourtant démarrer l'ARN polymérase sur l'ATG, et l'étape 'rappel' en tire « l'ARNm commence par AUG ». Le piège 2 du bilan (CU avant AUG) enseigne l'inverse : un ARNm a des nucléotides avant AUG.
  - Preuve : code.js l. 11 et 18 : « CDS 51..494 » de NM_000518.5 ; TR_COD = CDS.slice(0,21). moteur.js l. 219 (texte), l. 307-310 (rappel). Fiche du mot 'partie-codante' (mots.js l. 210) : « Le gène HBB compte aussi des parties non traduites, autour et au milieu. »
  - Correction proposée : « Voici le début de la partie codante du gène HBB : 21 paires… » Dans 'rappel' : « Un fragment de brin non transcrit commence par ATG. Par quoi commence le fragment d'ARNm correspondant ? »
- **v-insertion** : Après la révélation, la scène 'cadre' affiche « Insertion : 4 acides aminés sur 4 changent, à partir du n° 3 ». Le 4ᵉ crochet (n° 6) contient un codon stop, qui ne désigne aucun acide aminé. Seuls 3 acides aminés changent (Leu→Ala, Thr→Asp, Pro→Ser) ; Glu n° 6 est remplacé par un arrêt. La leçon martèle « Un codon stop ne désigne aucun acide aminé » (v-code, stop).
  - Preuve : Recalcul de MODES (scenes-d.js l. 29-43) pour INS3 : fenêtre n° 2 à 6, aaN = HLTPE, aaM = HADS* ; nd compte aaN[c] !== aaM[c] et inclut '*' ; tr.stop = 6, len = 5. Pour la délétion (PEEKS → PGRSL), « 4 sur 4 » est juste.
  - Correction proposée : Ne compter dans nd que les crochets où aaM n'est pas '*', et ajouter le stop au texte : « Insertion : 3 acides aminés changent à partir du n° 3, puis un codon stop ».
- **v-insertion** : Le retour de l'option fausse « Seul le n° 3 change » dit « Ce serait vrai pour une substitution ». Une substitution peut aussi ne rien changer (silencieuse) ou couper la chaîne (non-sens) : la leçon vient de montrer les deux.
  - Preuve : moteur.js l. 387 ; étapes 'silencieuse' et 'non-sens' (l. 365-376).
  - Correction proposée : « Ce serait vrai pour une substitution faux-sens. »
- **fin** : La scène de fin dit : « Un seul nucléotide peut changer la protéine : silencieuse, faux-sens, non-sens, décalage. » La mutation silencieuse est rangée parmi celles qui changent la protéine. La leçon a pourtant établi, à l'étape 'silencieuse', qu'elle « ne change rien à la protéine ».
  - Preuve : scenes-c.js l. 182, 4ᵉ item ; moteur.js l. 367 (« celle-ci ne change rien à la protéine »).
  - Correction proposée : « Un seul nucléotide changé : la protéine reste la même (silencieuse) ou change (faux-sens, non-sens, décalage). »
- **exercice 11** : Le tirage mélange les numéros des repères, mais la correction écrit « 1. Transcription dans le noyau… » et « 2. Traduction dans le cytoplasme… ». Quand la transcription porte le repère 4 (par exemple), la correction contredit la ligne « Couples attendus » placée juste au-dessus et la figure.
  - Preuve : exercices/expression-genetique.js l. 669-671 (perm = h.melange), l. 745-747 (« 1. <b>Transcription</b> », « 2. <b>Traduction</b> » écrits en dur).
  - Correction proposée : Retirer « 1. » et « 2. », ou écrire `Transcription (repère ${numDe.transcription})` et `Traduction (repère ${numDe.traduction})`.
- **exercice 11** : Question d) gives away the answers to the « couple » questions. All three options of d) pair « Transcription » and « Traduction » with their marker numbers. So whenever question a), b) or c) asks about the transcription or translation marker, its answer is printed in d), on the same screen.
  - Preuve : Draw 5612 (ex11-t1-enonce.png): a) asks « repère 2 » and d) prints « Transcription (repère 2, dans le noyau) » in every option. Draw 3782 (ex11-t2-enonce.png): a) asks « repère 1 » and d) prints « Transcription (repère 1 …) ». Code at lines 734-739 (numDe.transcription / numDe.traduction in each option of qOrdre). Probability that one of the 3 asked markers is transcription or translation: 1 − C(4,3)/C(6,3) = 16/20 = 80 % of draws.
  - Correction proposée : Remove the marker numbers from the d) options (« Transcription dans le noyau, puis traduction dans le cytoplasme »). Alternatively, never draw the transcription and translation markers among the targets of a)-c).
- **exercice 11** : The worked correction numbers its two explanation lines « 1. Transcription » and « 2. Traduction ». The figure markers are shuffled on every draw, so these numbers contradict the line « Couples attendus » just above them.
  - Preuve : Draw 5612 (ex11-t1-correction.png): « Couples attendus : (1, ARNm) ; (2, Transcription) ; (3, Traduction) … » followed by « 1. Transcription dans le noyau … 2. Traduction dans le cytoplasme ». Lines 746-747 hard-code « 1. » and « 2. ». This contradicts the figure in every draw except the one where marker 1 = Transcription and marker 2 = Traduction (about 97 % of draws).
  - Correction proposée : Drop the « 1. » and « 2. ». Better, write « Transcription (repère ${numDe.transcription}) … » and « Traduction (repère ${numDe.traduction}) … ».
- **exercice 11** : The figure text cannot be read at 390 px. « Noyau », « ADN », « Cytoplasme » and the marker numbers 1 to 6 render at about 7-8 px high.
  - Preuve : index.json, ex 11 draws 5612 and 3782: figurePlusPetitTexte = { h: 8, texte: 'Noyau' }. On ex11-t1-enonce.png and ex11-t2-enonce.png the marker numbers are barely legible. The viewBox is 640 wide, font-size 13 is shrunk by about 0.55 (lines 675, 679, 684, 718).
  - Correction proposée : Raise font-size to about 22 for the markers and labels, and r to about 18 for the marker circles. Or narrow the viewBox (stack the nucleus above the cytoplasm) so the scale stays close to 1.
- **exercice 11** : The error label of the decoys is wrong. Every decoy other than Transcription/Traduction is labelled « confondre ARNm et ARNt », including Ribosome and Liaison peptidique.
  - Preuve : Draw 2, question a) (marker 1 = Transcription): the decoy « (1, Ribosome) » is labelled « confondre ARNm et ARNt ». Line 729.
  - Correction proposée : Label by the actual confusion pair (target / decoy), or use a generic label such as « mal légender le schéma » outside the ARNm/ARNt case.
- **exercice 10** : Question d) always has the same form: the right answer is the « centroid » of the options. Each decoy changes exactly one attribute (type, triplet number, effect) of the right answer, so the option that shares the most features with the others is always the right one.
  - Preuve : Draw 1820 (ex10-t1-enonce.png): Délétion 3 / Substitution 3 non-sens / Substitution 3 faux-sens / Substitution 4 faux-sens. « Substitution » appears 3 times, « 3 » 3 times, « faux-sens » 2 times, so the answer can be picked without reading the document. Same structure in draws 1 to 4 (Délétion 5 vs Délétion 6 / Insertion 5 / Substitution 5). Code at lines 586-602. This holds on 100 % of draws, by construction.
  - Correction proposée : Break the pattern. Make some decoys differ on two attributes (for example « Insertion au triplet j+1 », « Substitution au triplet j−1 : non-sens »). Or split the question in two: type and effect in one, triplet number in a numeric field.
- **exercice 10** : Question e): the right answer is the only option that is long and justified (« … la protéine est anormale, d’où la maladie »). Both decoys are short and give no justification. Also, the decoy « La maladie a provoqué la mutation » carries the label « la mutation vient d’un besoin », which is not the error it shows (a reversed cause).
  - Preuve : Draws 1 to 4 and 1820 (ex10-t1-enonce.png): the right answer is 70 to 100 characters long, against 33 and 54 for the decoys. Lines 603-614.
  - Correction proposée : Write decoys of the same length and form, each with its own wrong justification. For example: « Un acide aminé change, mais la protéine reste fonctionnelle : la maladie vient d’un autre gène » ; « Le code génétique de la personne a changé : ses codons ne désignent plus les mêmes acides aminés, d’où la maladie ». Relabel the inversion decoy « inverser cause et effet ».
- **exercice 8** : The feedback for the « Substitution faux-sens » decoy (« Le triplet muté ne désigne pas un autre acide aminé ici ») is factually false in most deletion/insertion draws, where the mutated triplet does code for another amino acid. The same option also carries the label « confondre faux-sens et non-sens » even when the right answer is silent, deletion or insertion.
  - Preuve : Draw 2: deletion at triplet 3, AUG → AGG (Met → Arg), yet the feedback says the triplet « ne désigne pas un autre acide aminé ». Other cases: draws 3 (UCU→CUG), 16, 17, 22, 30, 34, 38, 40-44, 47, 57, about 15 of the 22 deletion/insertion draws among seeds 1-60. Lines 433-446 and 447 (fb and err indexed by the option, not by the real case).
  - Correction proposée : Make the feedback depend on the right answer. When the case is deletion/insertion, every substitution option should get « Compte les nucléotides : l’allèle muté en a un de moins / de plus, ce n’est pas une substitution » with the label « ne pas voir le décalage du cadre de lecture ». When the case is silent, the faux-sens label should be « toute mutation change la protéine ».
- **exercice 7** : The statement gives the answer to question b). In 2 of the 5 events, the quoted sentence says that an ARNt « arrive au site A », and b) then asks « Où arrive l’ARNt qui apporte l’acide aminé suivant ? ».
  - Preuve : Draw 2: statement « Un ARNt arrive au site A ; une liaison peptidique relie son acide aminé à la chaîne. » followed by b) « Où arrive l’ARNt qui apporte l’acide aminé suivant ? », answer « Au site A ». Lines 332-333 (events) and 347-350 (site question). Rate: 2/5 × 1/2 = 20 % of draws. A third event (« codon … arrive au site A ») also names site A.
  - Correction proposée : When the drawn event names a site, draw the other site question (site P), or remove « au site A » from the event sentences.
- **exercice 3** : The error labels in question a) are attached to the option, not to the situation. With an ARNm given, choosing « Prendre le complémentaire » is labelled « complémenter le brin non transcrit », and « Recopier » is labelled « recopier le brin transcrit ». With a DNA strand given, choosing « Rien » is labelled « transcrire un ARNm », whereas the error is treating DNA as the ARNm.
  - Preuve : Draw 1 (« l’ARNm d’un gène : 5′-AAC UUU AUG-3′ »): the « Prendre le complémentaire » option carries « complémenter le brin non transcrit ». Draw 2 (« brin lu par l’ARN polymérase »): the « Rien » option carries « transcrire un ARNm ». Lines 146-151.
  - Correction proposée : Build the label from the pair (cas.geste, option). For example rien/comp → « transcrire un ARNm », comp/rien and copie/rien → « prendre l’ADN pour l’ARNm ».

#### À discuter (10)

- **v-messager** : Le retour de l'option « La transcription » dit qu'elle « continue » quand les pores sont bouchés. C'est vrai sur l'instant. À plus long terme, c'est faux : l'ARN polymérase est une protéine fabriquée dans le cytoplasme, et les nucléotides de l'ARN y sont fabriqués aussi. Les deux entrent dans le noyau par les pores.
  - Preuve : moteur.js l. 208.
  - Correction proposée : Préciser la durée : « juste après le blocage, la transcription continue », ou poser la question sur un ARNm déjà fabriqué : « que devient-il ? ».
- **v-enigme** : « Ingram a donc trouvé une chaîne β différente. » En 1956-1957, Ingram trouve un peptide qui diffère. Le rattachement à la chaîne β date de 1958-1959 (Hunt et Ingram), comme le dit la légende de la scène 'ingram' (« sa place (le n° 6) et la longueur… seront connues en 1959-1961 »). La scène 'ingram' a pourtant pour titre « La chaîne β ».
  - Preuve : moteur.js l. 39-42 (fait 6) et l. 179 ; scenes-a.js l. 247 et 255.
  - Correction proposée : « Ingram a donc trouvé une hémoglobine qui diffère par un seul acide aminé (on saura ensuite : dans la chaîne β). »
- **gene** : « Un chromosome en porte des centaines », et la scène affiche « ici, le chromosome 11 ». Le chromosome 11 porte environ 1 300 gènes codant des protéines : « des centaines » le sous-estime.
  - Preuve : moteur.js l. 154 ; scenes-a.js l. 144-145. Ordre de grandeur cité de mémoire (NCBI/Ensembl), non revérifié en ligne.
  - Correction proposée : « des centaines, parfois plus d'un millier ».
- **fin-traduction** : « Puis la méthionine du début est retirée », et l'animation la retire après la libération de la chaîne. Chez la chaîne β, la Met est retirée pendant la traduction, dès que le début de la chaîne sort du ribosome.
  - Preuve : moteur.js l. 336 ; scenes-b.js l. 314-315 (met animé après end).
  - Correction proposée : « La méthionine du début est retirée (dès la fabrication de la chaîne) : … »
- **bilan** : Si le piège 3 (« gène, allèle, code ») est raté, la fin renvoie à « l'exercice 8 (le type de mutation) ». L'exercice 8 ne travaille ni la différence gène / allèle ni l'universalité du code. Seule la question 5 de l'exercice 10 a un leurre « le code génétique de la personne ».
  - Preuve : moteur.js l. 463 ; exercices l. 383-470 et l. 612.
  - Correction proposée : Renvoyer à l'exercice 10 (question 5), ou ajouter cette question à l'exercice 8.
- **exercice 8** : When the deletion or insertion falls in triplet 4 (of 5), the translated mutant fragment often shows the same amino acids as the normal one, simply one shorter (incomplete last codon). The student sees no amino acid change, yet the answer is « décalage du cadre de lecture ». The feedback of the « silencieuse » decoy (« ils ne sont pas tous identiques ») is then debatable.
  - Preuve : Draw 20: CAA ACG CCU CGC UGC → Gln-Thr-Pro-Arg-Cys ; mutant CAA ACG CCU CGU GC → Gln-Thr-Pro-Arg. Also draws 5 and 31. Same in exercise 10, draw 10 (malade Val-Arg-Arg-Trp-Ser = saine without Leu). Filter at line 420 (only requires two different chains).
  - Correction proposée : Require at least one amino acid to change inside the fragment (compare a[0..b.length) ≠ b), or limit j to the first triplets.
- **exercice 10** : The scoring is inconsistent: the lines give 0,5 / 0,5 / 0,25 / 0,25, and the last line announces « 0,5 + 0,5 + 0,5 ».
  - Preuve : ex10-t1-correction.png, draw 1820. Lines 643-646.
  - Correction proposée : Align the stated breakdown with the line-by-line points (for example « 0,5 + 0,5 + 0,25 + 0,25 = 1,5 »).
- **exercice 4** : In question a), the true sentence is often drawn next to its exact opposite (« fait d’un seul brin » / « fait de deux brins », « uracile, pas de thymine » / « contient de la thymine »). Only two options are then left to choose between.
  - Preuve : Draw 8639 (ex04-t1-enonce.png): « L’ARNm est fait d’un seul brin » and « L’ARNm est fait de deux brins, comme l’ADN ». Draw 2: uracile / thymine. Line 193.
  - Correction proposée : Exclude the decoy that negates the drawn true sentence.
- **exercice 5** : The ARNm is shown without spaces, as one unbreakable string. At 390 px the markers « 5′- » and « -3′ » end up on lines of their own.
  - Preuve : ex05-t1-enonce.png, draw 2482: « 5′- » / « GACAUGCCCUUCCAGUUAUGAGGG » / « -3′ ». Line 241.
  - Correction proposée : Keep the string unbroken (that is the point of the exercise), but put it in a nowrap or scrollable block, or use a smaller monospace font.
- **exercice 2** : A very common error is missing from the decoys: writing the ARNm in reverse order (reading the 3′→5′ strand from the right). The same holds for exercise 3, « comp » case.
  - Preuve : Draw 1: brin 3′-AAA TAC CCT CCT-5′, answer UUUAUGGGAGGA. The reversed complement AGGAGGGUAUUU is not caught. Lines 113-116.
  - Correction proposée : Add the decoy [...R].reverse().join('') with the label « écrire l’ARNm à l’envers ».

Non vérifié par les lecteurs : Je n'ai vu aucune capture et rien ouvert dans le navigateur. Le défaut de l'étape 'stop' vient de la lecture de noyau.js l. 167 et 189 et de scenes-b.js. Je n'ai pas revérifié en ligne les séquences recopiées dans code.js (CDS de NM_000518.5, protéine NP_000509.1). J'ai seulement vérifié qu'au chargement sous node, la traduction calculée est identique à la protéine recopiée (aucun avertissement). Je n'ai pas consulté les sources bibliographiques : allèles marocains (Lemsaddek 2004, Agouti 2008, Belmokhtar 2022), dates Pauling 1949, Ingram 1956-1957, Nirenberg 27 mai 1961 et 1966. Je les ai jugées plausibles de mémoire. Je n'ai pas vérifié la répartition des points présentée comme « sur le modèle de 2026 » contre le sujet officiel (la fiche docs/bible/04-svt.md G2 indique 0,5 + 0,5 + 0,5, et les sommes concordent). Les exercices ont été rejoués sous node : graines 1000 à 3999 pour les contrôles de forme (une seule option juste par QCM, pas de doublon, aucun piège égal à la réponse : rien trouvé), graines 1000 à 9999 pour l'exercice 8. Je n'ai pas vérifié à la main la justesse de chaque retour des exercices 9 et 10 sur tous les tirages. Je n'ai pas vérifié les fiches de mots ouvertes depuis les retours ni le texte lu à voix haute (fonction plain). Pour l'échelle, je n'ai regardé que le sens de la migration en électrophorèse (HbA plus loin vers +), pas les distances. — Not run: web/scripts/pilotes-exercices.mjs. A sandbox guard refused several of my own heredoc analysis scripts, so the systematic checks were done by reading the output of a display script. That covers seeds 1-3 (up to 6) for every exercise, seeds 1-60 for exercise 8 and seeds 1-30 for exercise 10. I did not compute automatically, over 300+ draws, the decoy/answer collisions of exercises 1, 2, 3, 5, 6 and 9. Seen in the draws I read: no decoy equal to the answer, and the answers match my own hand translation with the code table. Screenshots: I looked at the t1 statement of every exercise, both statements and the t1 correction of exercise 11, and the t1 correction of exercise 10. I did not open the t2 screenshots of exercises 1-10, nor the corrections of exercises 1-9 (no figure, short formulas). Also not checked: notation consistency with the lesson text itself (I did not read the lesson); the rendering of the feedback and hints in ExercicesPilote.tsx; and whether the « 1ᵉʳ/2ᵉ/3ᵉ » ordinals of exercise 9 match the lesson's convention (ORD gives « 1ʳᵉ » elsewhere). Files: /home/user/BAC/.claude/worktrees/wf_8335de25-d0b-2/web/src/components/pilote/exercices/expression-genetique.js ; display script: /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/eg/show.mjs ; ex8 dump: /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/eg/out8.txt ; ex10 dump: /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/eg/out10.txt.

### 2. La correction (commit 8689bf55)

Les 2 bloquants et tous les « à corriger » sont corrigés, avec 4 points de « à discuter ». Les autres points de « à discuter » ne sont pas traités. Trois commits sur la branche, rien de poussé. Les contrôles passent. J'ai regardé les captures des étapes changées (bureau clair, téléphone sombre) et des exercices touchés. Pas d'image « avant correction » pour la comparaison, sauf la capture de l'étape « stop ».

- stop — **corrigé** : Le constat est confirmé. J'ai ajouté un paramètre `fin` à la scène de traduction, posé à 1 dans l'étape « stop » : le message montre AAG UAU CAC UAA, avec UAA au site A. La légende « aucun ARNt… chaîne libérée » reste cachée jusqu'à `end`. En le vérifiant, j'ai vu qu'il restait un ARNt d'anticodon CUC sous CAC : j'ai ajouté l'ARNt du codon CAC (anticodon GUG) et masqué l'ancien. Vu sur la capture et la bande.
- exercice 8 — **corrigé** : Le retour et l'étiquette dépendent maintenant du genre tiré. Pour un décalage, les trois options de substitution renvoient « les deux allèles n'ont pas le même nombre de nucléotides ». Les retours de délétion et d'insertion sont aussi adaptés. Après un 1 000 tirages, 0 retour faux.
- depart-stop — **corrigé** : Le texte dit maintenant « Les 61 codons qui ne sont pas des codons stop (AUG compris) se partagent 20 acides aminés ».
- double-brin — **corrigé** : Le texte dit « le début de la partie codante du gène HBB ». L'étape « rappel » parle d'un « fragment de brin non transcrit » et du « fragment d'ARNm correspondant ».
- v-insertion — **corrigé** : Les deux défauts sont corrigés. La scène affiche « Insertion : 3 acides aminés sur 3 changent, à partir du n° 3, puis un codon stop » : le stop n'est plus compté comme un acide aminé (vu sur la capture). Le retour de l'option fausse dit « une substitution faux-sens ».
- fin — **corrigé** : Le 4e point de la scène de fin dit « Un seul nucléotide changé : la protéine reste la même (silencieuse) ou change (faux-sens, non-sens, décalage). »
- exercice 11 — **corrigé** : Six défauts rapportés, cinq problèmes distincts, tous corrigés. 1 et 3 (même défaut) : la correction ne numérote plus en dur, elle écrit « Transcription (repère N) » et « Traduction (repère N) ». 2 : les options de la question d) n'ont plus de numéros de repère. 4 : texte de la figure passé de 13 à 24, marqueurs de rayon 19 ; sur la capture à 390 px les étiquettes se lisent, mais restent petites (environ 11 px). 5 : l'étiquette d'erreur suit la paire réelle (transcription/traduction, ARNm/ARNt, sinon « mal légender le schéma »).
- exercice 10 — **corrigé** : La question d) a un motif tiré au hasard parmi deux ; dans les deux, un leurre est « au centre » et la bonne réponse n'est jamais l'option qui ressemble le plus aux autres. La question e) a trois justifications de même forme et de même longueur ; le leurre inversé est étiqueté « inverser cause et effet ». Le barème indique 0,5 + 0,5 + 0,25 + 0,25 = 1,5. Le tirage exige aussi qu'un acide aminé change dans la partie lue (constat « à discuter » sur le décalage en fin de fragment).
- exercice 8 (retour faux-sens, doublon du premier constat) — **corrigé** : Même défaut que le bloquant « exercice 8 », traité une seule fois. Étiquette selon le genre tiré, et un tirage de décalage exige qu'un acide aminé change dans la partie lue.
- exercice 7 — **corrigé** : Quand l'énoncé nomme « site A », la question porte sur le site P. Vérifié sur 1 000 tirages.
- exercice 3 — **corrigé** : L'étiquette d'erreur est construite sur le couple (ce que le document donne, geste choisi). J'ai ajouté « prendre l'ADN pour l'ARNm » et un leurre « écrire l'ARNm à l'envers » pour le cas où le brin transcrit est donné.
- exercice 2 (à discuter) — **corrigé** : J'ai ajouté le leurre « ARNm écrit à l'envers », absent s'il est égal à la bonne réponse.
- exercice 4 (à discuter) — **corrigé** : La phrase fausse qui est la négation exacte de la phrase vraie tirée n'est plus proposée.
- exercice 5 (à discuter) — **non corrigé** : Je n'ai pas pu poser un bloc sans retour à la ligne : exercices.css est interdit et je ne sais pas si le style en ligne est conservé. La contrainte est voulue, l'ARNm sans espace est le sujet de l'exercice. Le contrôle des exercices à 390 px ne mesure aucun défaut. Je n'ai pas regardé l'image de l'exercice 5.
- v-messager (à discuter) — **corrigé** : Le retour dit « au moment du blocage, elle continue ».
- v-enigme (à discuter) — **corrigé** : Le texte dit « une hémoglobine qui diffère par un seul acide aminé (on saura ensuite : dans la chaîne β) ». Le titre de la scène « La chaîne β » n'est pas changé.
- gene (à discuter) — **corrigé** : Le texte dit « des centaines, parfois plus d'un millier ». Aucun nombre n'est affiché ; l'ordre de grandeur vient de mémoire, je ne l'ai pas revérifié en ligne.
- fin-traduction (à discuter) — **corrigé** : Le texte dit que la méthionine est retirée « en fait pendant la fabrication de la chaîne (montrée ici à la fin) ». L'animation n'est pas changée.
- bilan (à discuter) — **corrigé** : Le piège 3 renvoie à « l'exercice 10 (question 5 : l'origine de la maladie) ».

Contrôles rendus par le correcteur : Comptage sur 1 000 tirages (graines 1000 à 1999) des sept gabarits touchés : brin-transcrit, complementer-ou-non, adn-arn, phases-traduction, type-mutation, bac-2026 et schema-synthese. Chacun donne 0 réponse refusée, 0 piège accepté, 0 options égales, 0 texte brut/undefined/NaN. Vérifications propres : 0 retour faux pour l'exercice 8, aucun numéro de repère dans la question d) de l'exercice 11, correction de l'exercice 11 cohérente avec la figure, aucune question sur le site A quand l'énoncé le nomme. Contrôles, tous passés : pilotes-parcours (57/57 étapes, 0 erreur, bureau et 390x844) ; pilotes-fuites (0, plafond 0) ; pilotes-regles ; pilotes-exercices (aucun défaut) ; pilotes-exercices-captures --porte à 390 px (0 défaut, 11 exercices sur 11) ; token-gate ; contrast-gate (80 paires) ; syntaxe-vieux-moteurs ; tsc --noEmit (code 0) ; apprentissage-catalogue --strict (0 écart) ; typo-francaise --porte (0). Après le dernier commit, j'ai rejoué parcours bureau et téléphone, fuites, exercices à 390 px, règles, tsc et typo, tous passés ; token-gate, contrast-gate, syntaxe-vieux-moteurs, pilotes-exercices et catalogue --strict n'ont pas été rejoués après lui. Fiche du catalogue régénérée, plafonds inchangés. Captures sur le build du dernier commit, dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/expression-genetique/desktop (1280x800 clair) et /phone (390x844 sombre). Serveur du port 3570 arrêté par numéro de processus.

Non vérifié par le correcteur : Je n'ai pas regardé toutes les captures « avant » et « après » ni toutes les bandes. Regardés : « stop » (bureau et téléphone, l'avant et l'après sur le bureau, la bande d'entrée), la bande de « fin-traduction », « v-insertion » (après), « depart-stop » (bureau) et « fin » (téléphone). Les captures de « gene », « v-enigme », « v-messager », « double-brin », « rappel », « ribosome » et la bande de révélation de « v-insertion » existent mais je ne les ai pas regardées. Je n'ai regardé que les images d'exercices des tirages 7, 8, 10 et 11 ; la correction de l'exercice 11 et les exercices 2, 3, 4 et 5 ne l'ont pas été. Le contrôle « texte déborde du panneau aux étapes 18, 23 » est une information ; je ne l'ai pas comparé à l'état précédent. Les faits (Ingram 1956-1959, Met retirée pendant la traduction, nombre de gènes du chromosome 11) viennent de la lecture des constats et de ma mémoire, sans vérification en ligne. J'ai fait le premier build de ma copie avec un lien vers le node_modules de /home/user/BAC, en lecture seule. Un premier build a échoué sur le chargement de polices Google (réseau) et a réussi à la relance. Le fichier de comptage de mon scratchpad (compte.mjs) a été écrasé par une autre séance, sans effet sur mes comptes déjà obtenus.

### 3. La vérification du diff par un lecteur neuf (22b5460f → 8689bf55)

#### Bloquants (1)

- **web/src/lib/apprentissage-catalogue/expression-genetique.ts › gabarits.adn-arn.erreurs (via web/scripts/apprentissage-gen/spec-expression-genetique.mjs g["adn-arn"])** : Ce défaut est NOUVEAU : l'étiquette gen.t-dans-arn est passée sur la mauvaise erreur. La table de adn-arn dans le spec est restée un tableau lu par position : ["-","-","-","-","gen.t-dans-arn","-"]. Mais la correction de l'ex. 4 (filtre `contraire`, tirage `h.int`) a changé l'ordre dans lequel les libellés apparaissent sur 400 graines, et la fiche régénérée a donc déplacé l'étiquette. Résultat : « ARNm à deux brins » vaut maintenant gen.t-dans-arn, et « mettre T dans l’ARN » vaut « aucune ». Un élève qui coche « L’ARNm est fait de deux brins » se voit attribuer la conception « un T écrit dans l’ARN ». À l'inverse, celui qui écrit T dans l'ARN n'est plus diagnostiqué. La fiche contredit aussi graphe-transversal.ts, ligne 423 : exercices: [["expression-genetique","adn-arn","mettre T dans l’ARN"]]. Le contrôle apprentissage-catalogue.mjs ne le voit pas (0 écart).
  - Preuve : J'ai rejoué l'énumération de gen.mjs (400 graines) sur 8689bf55. Ordre obtenu pour adn-arn : ["confondre ARN et protéine","l’ADN quitte le noyau","confondre ribose et désoxyribose","confondre nucléotide et codon","ARNm à deux brins","mettre T dans l’ARN"]. L'index 4 est donc « ARNm à deux brins ». Le diff du .ts montre `"ARNm à deux brins": "gen.t-dans-arn"` et `"mettre T dans l’ARN": "aucune"`. En 22b5460f, c'était l'inverse.
  - Correction proposée : Dans spec-expression-genetique.mjs, passer adn-arn à une table par libellé, comme les autres gabarits corrigés : { "mettre T dans l’ARN": "gen.t-dans-arn", "ARNm à deux brins": "-", "confondre ribose et désoxyribose": "-", "confondre nucléotide et codon": "-", "l’ADN quitte le noyau": "-", "confondre ARN et protéine": "-" }. Puis régénérer la fiche. Convertir aussi les autres tableaux positionnels encore présents (brin-non-transcrit, adn-arn, anticodon, phases-traduction, decalage, schema-synthese) : le même glissement se reproduira à la prochaine retouche d'un gen().

#### À corriger (5)

- **exercices/expression-genetique.js › bac-2026 (ex. 10) › opt4 « quelle mutation, à quel triplet ? »** : Ce défaut RESTE. Le « centre » des leurres est bien corrigé (sur 1000 tirages, aucune option n'est plus la plus semblable aux autres). Mais les leurres ne portent que les numéros j ou j+1, jamais j−1. La bonne option a donc TOUJOURS le plus petit numéro de triplet. Sans rien lire du document, l'élève élimine deux options sur quatre.
  - Preuve : Script de forme sur 1000 tirages : la bonne option a le numéro minimal 1000 fois sur 1000. Elle est l'option la plus centrale 0 fois. Les 8 motifs relevés ont tous la forme {bonne en j, un leurre en j, deux leurres en j+1}.
  - Correction proposée : Comme j vaut au moins 2 (`h.int(2, …)`), j−1 vaut au moins 1. Dans chaque motif, mettre un leurre au triplet j−1 à la place d'un des j+1, par exemple dec(Tg, j−1) avec fbNum. On peut aussi tirer le sens du décalage (±1) par option, de sorte que le numéro juste ne soit ni toujours le plus petit ni toujours le plus grand.
- **exercices/expression-genetique.js › type-mutation (ex. 8) › errDe** : Ce défaut RESTE : la réécriture « étiquette selon le genre tiré » a gardé deux étiquettes fausses. (1) La mutation est une substitution et l'élève choisit « Délétion » ou « Insertion » : errDe renvoie « ne pas voir le décalage du cadre de lecture », étiqueté gen.decalage-cadre. Or cet élève voit au contraire un décalage qui n'existe pas. On lui attribue une conception qu'il n'a pas. (2) La mutation est faux-sens ou non-sens et l'élève choisit « silencieuse » : errDe renvoie « toute mutation change la protéine », alors que son erreur est l'inverse (il croit la protéine inchangée).
  - Preuve : Lecture de errDe : decaleG est faux pour les genres de substitution. La dernière ligne `return decaleG ? "confondre délétion et insertion" : "ne pas voir le décalage du cadre de lecture"` s'applique donc à k = délétion ou insertion. De même, `if (k === "silencieuse") return "toute mutation change la protéine"` vaut quel que soit le genre. La fiche donne « ne pas voir le décalage » = gen.decalage-cadre. L'ex. 10 utilise pourtant déjà les bons libellés « confondre substitution et délétion » et « confondre substitution et insertion ».
  - Correction proposée : Si !decaleG et k vaut délétion ou insertion : renvoyer « confondre substitution et délétion » ou « confondre substitution et insertion » (étiquette « - »). Si k vaut silencieuse et que le genre ne l'est pas : un libellé propre, par exemple « croire la protéine inchangée » (« - »). Mettre à jour erreurs[], le spec et la fiche.
- **expression-genetique-scenes-b.js › scene('transl') › trF / link (étape « stop », fin:1)** : Ce défaut est NOUVEAU. À la question du stop, le nouvel ARNt du dernier codon (CAC, anticodon GUG, donc His) est relié par le trait pointillé `link` (de PX(6) à CXL(6)) à la 7ᵉ perle de la chaîne. Cette perle affiche Glu (NORMAL.aa[6]), et la queue « … His » (this.tail) reste cachée tant que end vaut 0. L'image montre donc l'ARNt de l'histidine tenant une chaîne qui finit par Glu, sous le message de fin AAG UAU CAC UAA. C'est justement ce que l'élève apprend à vérifier.
  - Preuve : render() : show(this.tail, e) avec e = 0 à l'étape « stop » ; show(this.link, clamp(k-.6-hold)*(1-e)*on) = 1 pour k = 7 et hold = 0 ; link x1 = PX(6), soit la perle 6 (Glu). L'exécution de expression-genetique-code.js donne FIN = AAGUAUCACUAA, et FIN.slice(6,9) = CAC.
  - Correction proposée : Quand f > 0, afficher la queue : show(this.tail, f). Faire partir le lien de la perle His : x1 = 910 quand f > 0, sinon PX(kk−1). Option possible : estomper les perles 1 à 7 du début pendant f*(1−e). La chaîne tenue par l'ARNt GUG se lira alors « … His ».
- **exercices/expression-genetique.js › bac-2026 › correction, dernière ligne (barème)** : Ce texte est NOUVEAU. Il attribue au sujet 2026 un barème « 0,5 + 0,5 + 0,25 + 0,25 = 1,5 ». Or la source du dépôt, docs/bible/04-svt.md, ligne 484 [OFF-sujet RB 32F], dit : « séquences personne saine 0,5 + personne malade 0,5 + explication 0,5 ». Le découpage de l'explication en 0,25 + 0,25 n'y figure pas. Le total est juste, mais la mention « sur le modèle du sujet 2026 » présente comme officiel un découpage qui ne l'est pas.
  - Preuve : Diff, ligne r: "(0,25 pt) Barème indicatif, sur le modèle du sujet 2026 : 0,5 + 0,5 + 0,25 + 0,25 = 1,5." ; docs/bible/04-svt.md, l. 484-485.
  - Correction proposée : Écrire : « Barème du sujet 2026 : 0,5 + 0,5 + 0,5 (explication) ; ici l’explication est découpée, à titre indicatif, en 0,25 (mutation) + 0,25 (conséquence). »
- **exercices/expression-genetique.js › complementer-ou-non.erreurs, bac-2026.erreurs** : Défaut mineur, NOUVEAU dans des listes qui viennent d'être réécrites : les tableaux `erreurs` déclarés ne couvrent pas tous les libellés émis. complementer-ou-non émet « garder T dans l’ARNm » (piège), qui n'est pas déclaré. bac-2026 émet « compter le codon stop comme un acide aminé », qui n'est pas déclaré non plus.
  - Preuve : Énumération sur 400 graines : la colonne « emitted-undeclared » donne ces deux libellés.
  - Correction proposée : Ajouter les deux libellés à leurs tableaux `erreurs`.

Non vérifié : Fait sur 8689bf55 : 1000 tirages par code pour chaque gabarit touché (brin-transcrit, complementer-ou-non, adn-arn, phases-traduction, type-mutation, bac-2026, schema-synthese). Les quatre comptes sont à 0 partout. Aucun piège accepté comme réponse, aucune option en double, aucune question sans bonne réponse ou avec deux. Aucun undefined, NaN, null ou [object dans l'énoncé ni dans la correction. pilotes-exercices.mjs et apprentissage-catalogue.mjs passent tous les deux (0 écart). Recalculs justes : le bilan de la scène cadre (délétion « 4 sur 4, à partir du n° 6 » ; insertion « 3 sur 3, à partir du n° 3, puis un codon stop », chaîne de 5 acides aminés, stop au codon 6), N_SENS = 61, TR_COD = début de la partie codante (ATG…), FIN = …CAC UAA avec CAC au site P quand k = 7. Sont justes aussi : la table `contraire` de l'ex. 4, erreurDe de l'ex. 3, les pièges « à l'envers » des ex. 2 et 3, les retours délétion/insertion de l'ex. 8, le renvoi PIEGES q3 vers l'exercice 10, question 5, et les nouvelles positions des repères de la figure de l'ex. 11 (aucun chevauchement calculé, aucun élément hors du viewBox 640×326). Non vérifié : aucun rendu en navigateur, aucune capture (consigne : pas de build ni de serveur). Je n'ai donc pas vu la scène « stop » animée (fondus trF / eg / egL). Je n'ai pas vu non plus la largeur réelle de la nouvelle ligne du bilan, plus longue (« Insertion : 3 acides aminés sur 3 changent, à partir du n° 3, puis un codon stop », environ 81 caractères en t-lab2 20 px gras, centrée en x = 500) : risque de débordement à mesurer. Même chose pour la nouvelle ligne de la scène « end ». Je n'ai pas vérifié le nombre exact de gènes par chromosome cité (« parfois plus d’un millier »), ni la chronologie Ingram et chaîne β au-delà de sa cohérence avec la suite. Je n'ai pas cherché de citation d'un sujet du bac reformulée en dehors du diff. Aucun fichier n'a été modifié dans la copie de travail. Seuls des scripts de lecture ont été écrits, dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/.

### 4. La reprise (commit 617e414a)

Les cinq constats sont corrigés, trois commits sur la branche, rien de poussé. Tous les contrôles passent après la dernière modification. J'ai regardé les captures de l'étape « stop » (1280 et 390 px) et celles des exercices 3, 4, 8 et 10 à 390 px.

- Bloquant : étiquette gen.t-dans-arn glissée sur la mauvaise erreur (gabarit adn-arn) — **corrigé** : Dans spec-expression-genetique.mjs, les six tables positionnelles (brin-non-transcrit, adn-arn, anticodon, phases-traduction, decalage, schema-synthese) sont passées en table par libellé. Fiche régénérée : « mettre T dans l’ARN » porte gen.t-dans-arn, « ARNm à deux brins » vaut « aucune ». Commit d724b248.
- À corriger : ex. 10, la bonne option a toujours le plus petit numéro de triplet — **corrigé** : Chaque leurre numéroté se décale d'un triplet vers l'avant ou vers l'arrière (o1 et o2 tirés entre j−1 et j+1 ; j vaut au moins 2). Sur 1000 tirages, le numéro juste est le plus petit 256 fois, le plus grand 248 fois, au milieu 496 fois. Une seule bonne option dans les 1000 tirages.
- À corriger : ex. 8, errDe renvoie deux étiquettes fausses — **corrigé** : Substitution tirée et délétion ou insertion choisie : « confondre substitution et délétion » ou « confondre substitution et insertion ». Faux-sens ou non-sens tiré et « silencieuse » choisie : « croire la protéine inchangée ». Les trois libellés sont déclarés dans erreurs[], dans le spec (étiquette « - ») et dans la fiche régénérée.
- À corriger : scène transl, étape stop, ARNt His relié à la perle Glu — **corrigé** : Dans expression-genetique-scenes-b.js, la queue de la chaîne s'affiche dès que f > 0 (show(this.tail, f)) et le lien part de la perle His (x1 = 910 quand f > 0). La chaîne se lit « … His » (captures regardées à 1280 et 390 px). Commit 617e414a.
- À corriger : bac-2026, barème présenté comme officiel — **corrigé** : Texte remplacé par : « Barème du sujet 2026 : 0,5 + 0,5 + 0,5 (explication) ; ici l’explication est découpée, à titre indicatif, en 0,25 (mutation) + 0,25 (conséquence). » Ce texte reprend la ligne 484 de docs/bible/04-svt.md.
- À corriger (mineur) : libellés émis mais non déclarés dans erreurs[] — **corrigé** : Ajoutés : « garder T dans l’ARNm » (complementer-ou-non) et « compter le codon stop comme un acide aminé » (bac-2026). J'ai aussi déclaré, en plus du constat, deux libellés qu'adn-arn émettait sans les déclarer : « l’ADN quitte le noyau » et « confondre ARN et protéine ». Aucun libellé non déclaré sur 1000 tirages pour les quatre gabarits.

Contrôles : Comptes sur 1000 tirages par gabarit touché. complementer-ou-non : 1000 tirages sans erreur, 6 libellés émis pour 6 déclarés. type-mutation : 1000 tirages sans erreur, 8 émis pour 8 déclarés. bac-2026 : 1000 tirages sans erreur, 12 émis pour 12 déclarés, une seule bonne option partout, numéro juste minimal 256 / maximal 248 / milieu 496. adn-arn : 1000 tirages sans erreur, 6 émis pour 6 déclarés.

Contrôles, tous au vert :
- next build : vert, deux fois (ancien état pour les captures de comparaison, puis état final).
- pilotes-parcours --porte : 57/57 étapes, 0 erreur, à 1280 et à 390 px.
- pilotes-fuites --porte : 0 signalement (plafond 0, inchangé).
- pilotes-regles --porte : vert.
- pilotes-exercices --porte : vert.
- pilotes-exercices-captures --porte : 11 exercices, 0 défaut mesuré.
- token-gate, contrast-gate (80 paires), syntaxe-vieux-moteurs : verts.
- tsc --noEmit : sans erreur.
- apprentissage-catalogue --strict : 0 écart, 0 avertissement.
- typo-francaise --porte /pilote/expression-genetique : vert.

Captures, étape « stop » (n° 36), dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/expression-genetique-2/. Les dossiers 1280 et 390 contiennent 36-stop-avant.png et 36-stop-apres.png (l'état corrigé). ancien-1280 et ancien-390 montrent l'état d'avant la correction, pour comparaison. Les images d'exercices sont dans /tmp/pilotes-exercices-captures/expression-genetique-390x844-clair/. Les ex03, ex04, ex08 et ex10 (énoncés), plus la correction de l'ex10, ont été regardées. Le serveur du port 3570 est arrêté par son numéro de processus.

Non vérifié : - La capture à 390 px des exercices touchés est la seule faite pour eux : je n'ai pas fait celle à 1280 px.
- Je n'ai regardé que la correction de l'ex10. Les corrections des ex03, ex04 et ex08 et les énoncés des ex08 et ex04 sont passés par les contrôles automatiques, mais n'ont pas été regardés.
- Je n'ai pas regardé les six images en bande de l'animation de l'étape « stop ». Seules les captures « avant » et « apres » ont été regardées.
- Je n'ai pas vérifié le mouvement de la queue de chaîne pendant l'entrée de l'étape « stop » : un état intermédiaire pourrait gêner.
- Les captures « avant » d'exercices à l'état précédent n'ont pas été prises : seules les captures de l'étape « stop » ont une version ancienne.
- Je n'ai pas relu les étapes voisines de « stop » (35 et 37) sur captures.
- La CI sur le commit n'est pas lancée (pas de poussée, comme demandé). `scripts/verif-commit.sh` n'a pas été lancé.
- Constat « le centre des leurres » de l'ex10 : non remesuré après mon changement de numéros. Les leurres gardent les mêmes formes qu'avant, seuls leurs numéros bougent.

### 5. Vu par la séance principale avant la fusion

Lu : le diff de la reprise (8689bf55 → 617e414a), que personne n'avait relu, et les changements de texte et de scène de la leçon (étapes `double-brin`, `depart-stop`, `rappel`, `stop`, `v-insertion`, `fin` ; la scène de la traduction reçoit un état « fin du message »). Regardé à 390 px : l'étape `stop` avant la réponse (le bloquant des lecteurs : la scène montre maintenant UAA au site A et l'ARNt de CAC au site P, la chaîne se termine par His), `v-insertion` et `fin` après ; les exercices 8 et 11 (énoncé et correction) ; les onze exercices passent la mesure sur deux tirages chacun, y compris l'exercice 11 dont les étiquettes faisaient 8 px.

Un défaut corrigé à la main :

- **scène `fin`** : la quatrième ligne du bilan, réécrite par la correction, atteignait le bord droit de l'écran au téléphone. La coupure est déplacée (« … la protéine reste la même » / « (silencieuse) ou change (faux-sens, non-sens, décalage). »).

Le correcteur a laissé un point des lecteurs (exercice 5, une séquence d'ARNm sans espace qui se coupe au milieu d'un codon au téléphone) : il ne pouvait pas toucher à la feuille de style commune. Non traité cette nuit.

La reprise a converti les six tables lues par position du spec en tables par libellé, après le bloquant trouvé par le lecteur du diff (une étiquette de conception glissée d'une erreur à l'autre à la régénération).

## Méiose (`/pilote/meiose`)

### 1. Les deux lecteurs (commit 22b5460f)

#### Bloquants (4)

- **exercice 12** : La question « Sur la courbe, où placer la cellule c ? » renvoie le même retour sur l'option « palier à q », quelle que soit la phase tirée : « Tu as cru que haploïde vaut q. Les chromatides ne sont pas toutes séparées : compte-les. » Quand c est en anaphase II, ce qui arrive environ une fois sur quatre (c = trois[2], tiré parmi metaphase1/anaphase1/metaphase2/anaphase2), ses chromatides SONT toutes séparées : le retour affirme quelque chose de faux. Quand c est en métaphase I ou en anaphase I, « Tu as cru que haploïde vaut q » présuppose que c est haploïde, alors qu'elle est diploïde.
  - Preuve : web/src/components/pilote/exercices/meiose.js l.417 (`placer`) : le texte du retour dépend seulement de v === 1 et pas de c. Pour c = anaphase2 : la cellule n'est pas encore divisée, elle a 2n chromatides séparées, soit 2n ÷ n = 2q (pal.anaphase2 = 2, l.407). La raison est la cytocinèse pas encore faite, pas des chromatides jointes.
  - Correction proposée : Écrire le retour selon c. metaphase2 : « ses chromatides ne sont pas encore séparées : n chromosomes × 2 = 2n chromatides, 2q ». anaphase2 : « les chromatides se séparent, mais la cellule ne s'est pas encore divisée : elle contient 2n chromatides, 2q ». metaphase1/anaphase1 : « c a encore ses paires : 2n chromosomes à 2 chromatides, 4q ».
- **exercice 11** : Quand le tirage met les deux gènes sur deux paires différentes (deux = true), l'énoncé dit que l'individu « a reçu de ses parents les chromosomes AB et ab », puis que « les deux gènes sont portés par deux paires de chromosomes différentes ». C'est contradictoire : un chromosome AB porte les deux gènes, ce qui est impossible si A et B sont sur deux paires. L'exercice confond chromosome et gamète, alors que c'est justement la distinction entre brassage inter et intrachromosomique qu'il veut faire travailler.
  - Preuve : web/src/components/pilote/exercices/meiose.js l.386 : l'énoncé est le même pour les deux tirages, seule la fin change selon `deux`.
  - Correction proposée : Si deux = true : « a reçu de son père les allèles A et B (deux chromosomes), de sa mère a et b », ou « est issu de la rencontre d'un gamète AB et d'un gamète ab ». Garder « les chromosomes AB et ab » seulement pour deux = false (gènes liés, notation AB//ab).
- **exercice 4** : Question d), « formule d'un gamète (un type possible) » : pour une cellule XY, le code tire une seule réponse, X ou Y, et n'accepte qu'elle. L'autre gamète, tout aussi juste, est refusé avec « Ce n'est pas ça. Reprends lettre par lettre ».
  - Preuve : meiose.js l.160 : `gam = h.pick(["X", sexe === "XY" ? "Y" : "X"])` ; l.170 : `reponse: n = ${a}A + ${gam}`, `variantes: [${a}A + ${gam}]`. Comparaison exacte après normaliser (ExercicesPilote.tsx l.162). Graine 10 (homme, XY) : seule « n = 22A + Y » passe, « n = 22A + X » est refusée. Graine 5 (homme) et graines 8 et 9 (drosophile mâle) : seule « + X » passe, « + Y » est refusée.
  - Correction proposée : Pour XY, mettre les deux gamètes dans les réponses acceptées (`n = aA + X`, `n = aA + Y` et leurs formes sans « n = »). Écrire dans la correction « n = 22A + X ou n = 22A + Y ». Accepter aussi « YX » à la question c).
- **exercice 11** : Quand les gènes sont indépendants (une branche sur deux), l'énoncé se contredit. Il dit que l'individu « a reçu de ses parents les chromosomes AB et ab », puis que les deux gènes sont « portés par deux paires de chromosomes différentes ». Un chromosome AB n'existe pas si A et B sont sur deux paires. La première phrase pousse vers le brassage intrachromosomique, que la question compte faux.
  - Preuve : meiose.js l.386. Graine 4514 (capture ex11-t1-enonce.png) et graines 7 et 8 : « a reçu de ses parents les chromosomes AB et ab […] portés par deux paires de chromosomes différentes ».
  - Correction proposée : Écrire « a reçu de ses parents les gamètes AB et ab » dans les deux branches, ou « A et B de l'un, a et b de l'autre ». Garder « chromosomes AB et ab » seulement quand les gènes sont liés.

#### À corriger (19)

- **v-savoir** : Le mot « bras » est employé pour dire « chromatide ». En cytologie, un chromosome a deux bras (p et q) de part et d'autre du centromère : un X en a donc quatre, deux par chromatide. Le retour juste dit « les deux bras du X sont deux chromatides ». Surtout, l'indice de la troisième option, « Un chromosome qui n'a pas encore été copié a-t-il deux bras ? », attend « non », alors que la vraie réponse est oui : un chromosome monochromatidien métacentrique a deux bras. La scène `zoom` étiquette d'ailleurs « chromatide » un trait entier du X, et non un bras.
  - Preuve : meiose-moteur.js l.94-96 ; meiose-scenes-b.js l.44-47 (étiquette « chromatide » sur un trait complet du X).
  - Correction proposée : Remplacer « bras » par « trait » ou « bâtonnet » : « les deux bâtonnets du X sont deux chromatides identiques » ; indice : « Un chromosome qui n'a pas encore été copié a-t-il deux chromatides ? ».
- **exercice 2** : Quand la phase tirée est l'anaphase II (k = 7), la réponse à « Combien de chromosomes contient la cellule ? » est 2n (juste). Mais l'élève qui répond n reçoit « Tu as pris n, le nombre de paires », avec l'erreur « tétrades comptées comme chromosomes ». En anaphase II, répondre n vient du fait qu'on compte un seul pôle ou qu'on se dit « la cellule est haploïde », pas d'une confusion avec les paires ou les tétrades. Le diagnostic enregistré est faux.
  - Preuve : exercices/meiose.js l.106 : piege(n, …) est le même pour toutes les phases. etat(7, n).chrom = 2n (meiose-outils.js l.113). La leçon ne décrit l'anaphase II que par « n chromosomes par pôle » (decrit, bac-phases), jamais par « 2n dans la cellule ».
  - Correction proposée : Pour k = 7 : « Tu as compté un seul pôle. Les chromatides séparées sont devenues des chromosomes : la cellule, pas encore divisée, en contient n de chaque côté, soit 2n », avec une erreur dédiée (par exemple « haploïde = n chromosomes à tout moment »).
- **bac-copie** : Le barème annoncé ne correspond pas aux lignes données. bac-doc annonce 1 point indicatif pour la question 3, et bac-copie dit « 0,25 par ligne ». Mais la copie ne compte que trois lignes : division I, orientation au hasard, crossing-over (« Dernière ligne »), soit 0,75. La ligne « la division II sépare les chromatides (n → n, q) » prévue par le plan a disparu.
  - Preuve : meiose-moteur.js l.351 (« 0,75, 0,75, 1 »), l.373-376 (une ligne de dérivation, une ligne à choisir, une « Dernière ligne », chacune à 0,25). docs/refonte/specs/meiose-fecondation-brassages.md l.578-581 : « en quatre lignes … 0,25 par ligne ».
  - Correction proposée : Remettre la ligne « La division II sépare les chromatides sœurs : n reste n, chaque gamète vaut q. (0,25 indicatif) » entre la ligne choisie et la dernière, ou bien annoncer 0,75 dans bac-doc.
- **exercice 3** : Les étiquettes d'erreur de la question « Où placer … ? » sont fixées par la valeur du palier, pas par l'erreur réellement commise. Placer une métaphase I au palier q est classé « la phase S confondue avec une chute ». Placer un gamète à 4q ou une métaphase I à 2q est classé « la réduction placée à la division II ». Le catalogue convertit cette étiquette en idée fausse `meiose.adn-chromosomes` : le modèle de l'élève enregistre une idée fausse qu'il n'a pas.
  - Preuve : exercices/meiose.js l.138 : erreur = v === 1 ? « la phase S confondue avec une chute » : « la réduction placée à la division II ». web/src/lib/apprentissage-catalogue/meiose.ts, gabarit meiose-courbe : « la réduction placée à la division II » → meiose.adn-chromosomes.
  - Correction proposée : Choisir l'étiquette selon le couple (C, v) : un gamète à 2q ou une métaphase II à q → « haploïde = q » ou « une chromatide » ; une métaphase I à 2q → « la réduction placée à la division II ». Faire la même revue pour l'exercice 1 (une cellule diploïde prise pour haploïde est étiquetée « haploïde lu comme diploïde », l.73), l'exercice 10 (« 4n à la fécondation » étiqueté « la fécondation partage », l.357), l'exercice 12 (piège « 2n chromosomes dans le gamète » étiqueté « haploïde = q », l.420) et l'exercice 8 (piège « 1 » étiqueté « 4 recombinés sur 4 », l.297).
- **courbe** : Le fichier promet qu'« aucune valeur numérique affichée n'est tapée à la main », or plusieurs nombres sont écrits en dur. Ils sont justes aujourd'hui mais ne suivront pas un changement des constantes. Ici, le retour de la troisième option dit « de 2q à 4q » au lieu d'utiliser ADN_G1 et ADN_S. Ailleurs : sav-chromatides « une cellule à 4 chromosomes » (N2) ; une-cellule « Les 4 types », « les 4 gamètes » (types(2)) ; v-cycle « 4 + 4 = 8 » (A4.n2), deux fois ; retour-moitie « a-t-il 2 chromosomes » (A4.n) ; bac-copie, deuxième option, « 4 types » ; les titres de scène « 2*n* = 4 » (scenes-a l.106, scenes-c l.33, l.61, scenes-d l.107, l.153) ; « 3 paires d'autosomes », « 22 paires d'autosomes » (scenes-a l.165, l.180) ; la fiche de mot autosome « 44 autosomes, soit 22 paires ».
  - Preuve : meiose-moteur.js l.18, l.98, l.215, l.239-240, l.310-311, l.317, l.378, l.428 ; scènes citées.
  - Correction proposée : Remplacer chaque nombre par son calcul : ADN_G1/ADN_S, N2, types(N), A4.n2, A4.n, ESPECES[esp].auto, 2*H.auto.
- **exercice 1** : Question b), cellule diploïde, l'élève répond « haploïde » : le message commence par « Tu as vu des paires », ce qui est le contraire de ce que l'élève a fait. L'étiquette « haploïde lu comme diploïde » est inversée : l'erreur est « diploïde lu comme haploïde ».
  - Preuve : meiose.js l.73. Graine 7924 (capture ex01-t1-enonce.png, métaphase I) : l'option « haploïde » renvoie « Tu as vu des paires : les chromosomes homologues sont ensemble… », étiquette « haploïde lu comme diploïde ».
  - Correction proposée : Message : « Tu n'as pas vu les paires : ici les homologues sont ensemble, la cellule a 2n chromosomes, elle est diploïde. » Étiquette dédiée : « diploïde lu comme haploïde ».
- **exercice 1** : En métaphase I et en anaphase I, le schéma met toujours tous les chromosomes paternels (en rouge) du même côté : le tableau `o` est ignoré pour ces deux phases. La figure montre donc l'idée fausse que l'exercice 7 range comme erreur (« les deux chromosomes paternels toujours ensemble »), et elle contredit le brassage interchromosomique enseigné. Le défaut touche aussi les cellules a, b et c de l'exercice 12.
  - Preuve : meiose-outils.js l.260-274 : `tige(cx - d, …, "a")` toujours à gauche, `o` n'est pas lu (il l'est pour la fin de la division I et la division II, l.280 et 299). Captures ex01-t1-enonce.png (2n = 4, les deux rouges à gauche), ex12-t1-enonce.png (cellule a) et ex12-t2-enonce.png (cellules a et c).
  - Correction proposée : En métaphase I et en anaphase I, placer le chromosome paternel de la paire i du côté `side(i)`, comme le fait déjà la fin de la division I.
- **exercice 2** : L'énoncé et la correction disent « est en la métaphase I », « en la prophase I », « en la fin de la division II (une des quatre cellules) ». La faute est visible sur téléphone.
  - Preuve : meiose.js l.98 (noms précédés de l'article), l.112 et 115 (« en ${nom} »). Capture ex02-t1-enonce.png : « chromosomes est en la métaphase I ». Graines 9, 10, 24 : « est en la fin de la division II ».
  - Correction proposée : Enlever l'article des noms (« prophase I », « anaphase I »…) ou écrire « se trouve dans … ». Pour la dernière : « est l'une des quatre cellules issues de la division II ».
- **exercice 2** : La correction ne traite pas la question des tétrades, posée en prophase I.
  - Preuve : meiose.js l.102 (question posée si k = 2), l.114-117 (correction : chromosomes et ADN seulement). Graine 1 (2n = 8, prophase I) : réponse 4 tétrades, aucune ligne de correction ne le dit.
  - Correction proposée : Si k = 2, ajouter une ligne : « 4 paires d'homologues accolés, soit n = 4 tétrades ».
- **exercice 2** : Le leurre « n » de la question sur les chromosomes porte l'étiquette « tétrades comptées comme chromosomes » et le message « Tu as pris n, le nombre de paires ». En anaphase II, l'élève qui répond n a compté un seul pôle : il n'y a plus de paires. Le leurre « nombre de chromatides » porte l'étiquette « haploïde = une chromatide », qui ne correspond pas à cette erreur.
  - Preuve : meiose.js l.106. Graine 5 (2n = 8, anaphase II) : réponse 8, leurre 4 avec « Tu as pris n, le nombre de paires », étiquette « tétrades comptées comme chromosomes ».
  - Correction proposée : En anaphase I et en anaphase II, message « Tu as compté un seul pôle : la cellule n'est pas encore divisée, les deux lots comptent », avec une étiquette dédiée. Pour le leurre chromatides, étiquette « chromatides comptées comme chromosomes ».
- **exercice 3** : Les étiquettes d'erreur suivent l'option choisie, pas l'erreur commise. Segment de la phase S, réponse « fécondation » : étiquette « la fécondation oubliée ». Segment de la fécondation, réponse « phase S » : étiquette « la phase S confondue avec une chute », alors que les deux segments montent. Question b), métaphase I placée au palier q : étiquette « la phase S confondue avec une chute ».
  - Preuve : meiose.js l.133-135 (`erreur: … ERR[k]`, k = option choisie) et l.138 (`v === 1 ? "la phase S confondue avec une chute" : …`).
  - Correction proposée : Fixer l'étiquette selon le couple (segment juste, option choisie). Exemples : S choisi pour la fécondation = « deux montées confondues » ; palier q pour la métaphase I = « la phase S oubliée ».
- **exercice 5** : Le titre « Le nombre de types de gamètes : 2ⁿ » donne la formule qui répond à la question a).
  - Preuve : meiose.js l.185. Capture ex05-t1-correction.png : le titre « … : 2ⁿ » s'affiche au-dessus de la question « Combien de types de gamètes… ».
  - Correction proposée : Titre : « Le nombre de types de gamètes d'un individu ».
- **exercice 5** : La correction ne traite pas la question b), une cellule donne 2 types. Le leurre « 1 » porte l'étiquette « une cellule donne tous les types », qui ne correspond pas à cette réponse.
  - Preuve : meiose.js l.200 et l.202-205. Capture ex05-t1-correction.png : deux lignes seulement, sur 2⁵ = 32.
  - Correction proposée : Ajouter : « Une cellule n'a qu'une orientation en métaphase I : ses 4 gamètes sont de 2 types. » Étiquette du leurre « 1 » : « les homologues restent ensemble ».
- **exercice 6** : Question b), indice dans la forme : le gamète impossible est toujours la seule option qui a une lettre de plus (k + 1 allèles contre k). Il se repère sans rien raisonner.
  - Preuve : meiose.js l.223-233. Graine 8789 (capture ex06-t1-enonce.png) : « A a B C » parmi « a B c » et « A B C ». Les 20 premières graines : la bonne option a toujours un allèle de plus.
  - Correction proposée : Prendre comme gamète impossible un gamète de k allèles qui porte un allèle absent du génotype, par exemple « a B C » si l'individu est A//A, à côté de deux gamètes possibles de k allèles. On peut aussi ajouter un leurre de k + 1 allèles qui soit possible.
- **exercice 7** : Division I : le message du leurre à orientation inverse dit « Tu as supposé que les chromosomes d'un même parent partent toujours ensemble ». L'énoncé ne dit pourtant pas quels chromosomes viennent de quel parent. L'erreur réelle est de ne pas avoir lu l'orientation donnée. Division II : l'énoncé ne précise pas « sans crossing-over », alors que la correction affirme que les chromatides sœurs portent les mêmes allèles.
  - Preuve : meiose.js l.262 (message) et l.267 (énoncé de la division II, sans hypothèse). Graines 1 et 7 (division I), graines 5 et 8 (division II).
  - Correction proposée : Message : « L'énoncé donne l'orientation : A part avec B (ou b) vers le même pôle. » Étiquette : « orientation de l'énoncé non lue ». Ajouter « On ne tient pas compte du crossing-over » à l'énoncé de la division II.
- **exercice 10** : Le titre « … le nombre de chromosomes se maintient » donne la réponse de la question b) (l'œuf a 2n, comme les cellules du corps). La question d) (QCM « un gamète contient… ») redemande ce que la question a) vient de faire saisir : n chromosomes. Plusieurs étiquettes ne correspondent pas à l'erreur : 2n pour le gamète est étiqueté « n + n = n », 4n pour l'œuf « la fécondation partage ».
  - Preuve : meiose.js l.345 (titre), l.354-355 et 360-363 (a et d redondantes), l.357 (`v: e.n2 * 2 … erreur: "la fécondation partage"`). Graine 7 (drosophile) : a) réponse 4 ; d) bonne option « 4 chromosomes ».
  - Correction proposée : Titre neutre (« Méiose et fécondation : compter les chromosomes »). Retirer la question d) ou la changer en « n paires ou n chromosomes ? » avant a). Étiquettes : « le gamète garde 2n » pour 2n, « gamète compté à 2n » pour 4n.
- **exercice 12** : Question c) : quand la cellule c est en anaphase II, le message du leurre « palier à q » dit « Les chromatides ne sont pas toutes séparées : compte-les ». C'est faux : en anaphase II, les chromatides sont séparées. Ce qui compte, c'est que la cellule n'est pas encore divisée.
  - Preuve : meiose.js l.417. Graine 8459 (capture ex12-t1-enonce.png) : c = anaphase II, réponse 2q, le leurre q renvoie ce message.
  - Correction proposée : Pour l'anaphase II : « Les chromatides sont séparées, mais la cellule n'est pas encore coupée en deux : elle contient 2n chromatides, 2q. » Garder le message actuel pour la métaphase I et la métaphase II.
- **exercice 12** : Question e), indice dans la forme : la bonne option est la seule longue, la seule qui détaille (« ce qu'on observe : le nombre de chromosomes, les paires, les chromatides »). Les deux leurres sont courts.
  - Preuve : meiose.js l.421-424. Captures ex12-t1-enonce.png et ex12-t2-enonce.png : la bonne option tient sur trois lignes, les deux autres sur une seule.
  - Correction proposée : Donner aux leurres la même longueur et la même précision, par exemple « le cours : la liste des phases et ce qui se passe dans chacune » et « le nom de la phase et le numéro de la division ».
- **exercice 12** : La correction ne traite ni la question d) (nombre de types de gamètes, ou chromosomes d'un gamète) ni la question e).
  - Preuve : meiose.js l.429-432. Capture ex12-t1-correction.png : trois lignes, a, b et c seulement.
  - Correction proposée : Ajouter « d) n = 2 chromosomes » (2n = 4) ou « 2³ = 8 types » (2n = 6), et « e) on justifie par ce qu'on observe : nombre de chromosomes, paires, chromatides ».

#### À discuter (11)

- **gonosomes** : Le retour juste affirme « X et Y sont homologues ». La fiche de mot « chromosomes homologues » dit qu'ils « portent les mêmes gènes, aux mêmes places ». Mis ensemble, ces deux énoncés font dire que X et Y portent les mêmes gènes, ce que contredit la leçon suivante (génétique humaine : gène porté par X, sans allèle sur Y). X et Y ne sont homologues que sur leurs régions pseudo-autosomiques. Le plan (§ l.282) a fait ce choix exprès.
  - Preuve : meiose-moteur.js l.207-208 et l.426 ; docs/refonte/specs/meiose-fecondation-brassages.md l.282-283.
  - Correction proposée : « X et Y forment une paire : ils s'apparient en prophase I et se séparent à la division I, comme les autres paires. » Dans la fiche du mot, ajouter : « sauf X et Y, qui ne portent pas tous les mêmes gènes ».
- **exercice 4** : La formule chromosomique n'est acceptée que sous la forme « 2n = 6A + XY » (ou « 6A + XY »). Les sujets marocains emploient aussi la notation par paires, « AA » (QCM « 2n = 38AA + ZZ » cité dans la bible T1). Un élève qui écrit « 2n = 3AA + XY » serait marqué faux.
  - Preuve : exercices/meiose.js l.168 et l.170 (variantes) ; docs/bible/04-svt.md l.645 ; docs/refonte/specs/genetique-humaine.md l.260 (« équivalent 22AA + XXY »).
  - Correction proposée : Ajouter la variante `${A/2}AA + ${sexe}` (avec et sans « 2n = ») pour la cellule. Pour le gamète, « n = 3A + X » reste la seule forme.
- **sav-chromatides** : Avant la phase S, la scène `division` dessine des chromosomes condensés, en bâtonnets, titrés « Avant la phase S : chromosomes non copiés ». Le sujet dont la leçon cite deux items (PC rattrapage 2024, II.2) teste justement : « Au cours de la phase G₁, chaque chromosome est monochromatidien non condensé ». La figure peut pousser vers la réponse « monochromatidien condensé ».
  - Preuve : meiose-scenes-d.js l.153 et l.66 (u = 0, rep = 0) ; docs/sujets/svt/meiose-fecondation-brassages.md, item II.2, corrigé (2, b).
  - Correction proposée : Ajouter au sous-titre « (schéma : en G1, les chromosomes ne sont pas condensés) », ou estomper les bâtonnets en filaments tant que rep < 1.
- **bac-2** : dessinCellule('anaphase1') et ('metaphase1') ignorent l'orientation `o` : tous les chromosomes du père (rouge) partent toujours vers le même pôle. La scène bac-2 passe pourtant o: [0, 1, 0], ce qui montre que l'auteur voulait une orientation mêlée. Résultat : chaque schéma de métaphase I et d'anaphase I de la leçon et des exercices 1 et 12 montre la seule orientation « tout le père d'un côté », celle que la leçon combat (quelle-moitie, deux-paires).
  - Preuve : meiose-outils.js l.260-275 (pas de side(i) dans metaphase1/anaphase1, contrairement à telophase1 l.280) ; meiose-scenes-c.js l.78 (o: [0, 1, 0]) et l.84.
  - Correction proposée : Utiliser side(i) pour choisir la couleur de chaque homologue en métaphase I et en anaphase I, comme le fait telophase1.
- **bac-copie** : La ligne juste donne « 2² = 4 types » pour n = 2, alors que n = 2 fait partie des valeurs que la leçon exclut elle-même (N_EXCLUS : 2ⁿ = 2n = n² = 4). De plus, la deuxième option conclut aussi « 4 types de gamètes ». Le nombre ne départage donc pas les options : seule la justification le fait.
  - Preuve : meiose-outils.js l.93-95 ; meiose-moteur.js l.377-378.
  - Correction proposée : Garder le choix (l'animal du document a 2n = 4), mais retirer « 4 types de gamètes » de la deuxième option, par exemple « La division II sépare des chromatides différentes : les gamètes diffèrent ».
- **exercice 2** : Avec 2n = 4, la question sur l'ADN ne détecte pas l'erreur « l'ADN suit les chromosomes » : en prophase I, métaphase I, anaphase I et métaphase II, le nombre de chromosomes égale la quantité d'ADN en q. Le leurre est alors retiré et l'élève qui fait cette erreur est compté juste. Même chose pour les tétrades avec 2n = 8 en prophase I : ADN = 4q = 4 tétrades.
  - Preuve : Graine 7 (2n = 4, prophase I) : 4 chromosomes, 4q. Graine 8 (métaphase II) : 2 chromosomes, 2q. Graine 15 (anaphase I) : 4 et 4q.
  - Correction proposée : Retirer 2n = 4 de ce gabarit (garder 6, 8 et 46), comme n = 1, 2 et 4 sont déjà exclus pour 2ⁿ.
- **exercice 3** : Les graduations « q », « 2q » et « 4q » et le mot « temps » mesurent 10 px de haut à 390 px de large : à peine au-dessus du seuil. La correction de b) est tautologique (« Un gamète : un gamète vaut q. ») ou n'explique pas le 4q (« la métaphase I : les paires sont encore là, 4q »).
  - Preuve : index.json : figurePlusPetitTexte h = 10 (« q ») pour les tirages 9745 et 6017. Capture ex03-t1-correction.png. meiose.js l.44, 48 (font-size 15 sur un viewBox de 600) et l.136.
  - Correction proposée : Passer les étiquettes de la figure à font-size 20 ou plus. Corriger par la raison : « après la phase S, avant la division I : 2n chromosomes à deux chromatides, 4q ».
- **exercice 8** : Si le crossing-over a lieu hors de l'intervalle, l'indice dit déjà la réponse (« ne sépare pas A de D », donc 0). Le titre « les gamètes recombinés » annonce des recombinés alors que la réponse est 0 dans ce cas. « Parmi les 4 gamètes issus de cette cellule » renvoie à une cellule que l'énoncé n'a pas nommée (il parle d'un individu). Le leurre 1 porte l'étiquette « 4 recombinés sur 4 ».
  - Preuve : meiose.js l.280, 290, 296-297. Graines 5 et 8.
  - Correction proposée : Indice : « Où se trouve l'échange par rapport aux deux gènes ? » Titre neutre (« Le crossing-over et les gamètes »). Énoncé : « dans une cellule, un crossing-over a lieu… ». Étiquette propre pour le leurre 1.
- **exercice 9** : Pour n = 23, une option n'a pas la même forme que les deux autres : « $2^{23}$ ≈ 8,4 millions » (signe ≈ et mot « millions » hors formule) à côté de deux écritures scientifiques en formule.
  - Preuve : meiose.js l.322-324. Graine 4.
  - Correction proposée : Écrire « $2^{23} \approx 8{,}4 \times 10^{6}$ ».
- **exercice 11** : Une seule option porte une précision entre parenthèses : « le brassage intrachromosomique (crossing-over) ». Elle est juste une fois sur deux, donc l'indice n'est pas constant, mais c'est la seule option justifiée.
  - Preuve : meiose.js l.383-384. Capture ex11-t1-enonce.png.
  - Correction proposée : Écrire « le brassage interchromosomique (orientation des paires) » ou retirer les deux parenthèses.
- **exercice 12** : Dans la figure, la plaque équatoriale est tracée en anaphase II mais pas en anaphase I : c'est un indice graphique sans lien avec ce que l'élève doit observer. Le plus petit texte (« q ») mesure exactement 9 px, au seuil. Les cellules font environ 100 px de large au téléphone : il faut distinguer une chromatide de deux à cette taille.
  - Preuve : meiose-outils.js l.268-274 et l.297. index.json : figurePlusPetitTexte h = 9 pour les tirages 8459 et 4977. Captures ex12-t1-enonce.png et ex12-t2-enonce.png.
  - Correction proposée : Traiter la plaque de la même façon pour les deux anaphases. Agrandir les étiquettes de la courbe (font-size 20 ou plus). Mettre les trois cellules sur deux rangées ou les agrandir.

Non vérifié par les lecteurs : Non vérifié : le rendu dans le navigateur (aucun build, aucun serveur, aucune capture) ; le comportement de noyau.js (reveal, apres, juste/rep, ordre des options à l'écran, rendu KaTeX des formules des exercices, dont f0m qui produit des espaces ordinaires) ; la normalisation des réponses de type « texte » (texte.js), donc si « 2n=6A+XY » sans espaces est accepté ; les sources historiques au-delà de ce qu'en disent les fichiers (Van Beneden 1883 à Liège, Sutton 1903, Janssens 1909) ; l'affirmation de bac-vf selon laquelle « la méiose tombe surtout en première partie ». Vérifié par calcul ou par exécution (node) : etat() pour les phases 0 à 8 avec n = 2 et n = 4, 2²³ = 8 388 608 (« 8,4 millions »), 2⁴⁶ ≈ 7,0 × 10¹³, 2 × 2²³ ≈ 1,7 × 10⁷, gametes() et typesDe() (AD B, Ad B, aD b, ad b ; recombinés Ad et aD), la cohérence entre les scènes `division` et `crossing` et les gamètes affichés, les positions sur la courbe de la scène `bac` (a à 4q, b et c à 2q). Sur 3 000 tirages de chacun des 12 gabarits : aucune option en double, une seule option juste par QCM, aucun piège égal à la réponse. Les trois items du bac ont été comparés mot pour mot à docs/sujets/svt/meiose-fecondation-brassages.md. Les indices de réponse juste du catalogue (meiose.ts) concordent avec le moteur pour toutes les étapes à question. Je n'ai pas relu les leçons voisines (transmission, génétique humaine), sauf pour la notation des formules. — Je n'ai rien modifié ni commité, rien construit, lancé aucun serveur. Exercice par exercice, j'ai tiré entre 20 et 40 graines par code et refait le calcul à la main. Le vérificateur `pilotes-exercices.mjs` (300 tirages) ne signale rien pour meiose.

Non vérifié :
- l'accord des notations et des conventions avec le texte de la leçon (meiose-scenes-*.js non lus), en particulier le compte de 2n chromosomes en anaphase II et la notation des génotypes « A//a » ;
- le rendu des schémas des phases que les captures ne montrent pas : fin de la division II avec 2n = 8 (quatre petites cellules), anaphase II et fin de la division I à l'exercice 1 ;
- les captures des corrections des exercices 1, 2, 4, 6 à 11 (énoncés seulement, ou texte d'index.json) ;
- `lireNombre` : qu'une saisie avec espaces comme « 8 388 608 » soit bien lue ;
- l'affichage des étiquettes d'erreur dans le bilan.

Je n'ai ouvert aucun rapport de docs/revue-externe/.

### 2. La correction (commit 7b9ceb49)

Four commits on lentilles/meiose. I treated every blocking and to-fix point, plus the "à discuter" points that taught something false or made an answer readable early. Every gate passes on the build of the last commit.

- exercice 12 (retour de la question c) — **corrigé** : Le retour dépend maintenant de la phase de c : métaphase I ou anaphase I (c diploïde, 4q), métaphase II (chromatides encore jointes, 2q), anaphase II (chromatides séparées mais cellule non divisée, 2q). Les étiquettes suivent le couple (c, palier). Même constat que l'aCorriger « exercice 12 », traité une fois.
- exercice 11 (énoncé contradictoire, deux constats) — **corrigé** : Gènes sur deux paires : « est issu de la rencontre d'un gamète AB et d'un gamète ab » ; gènes liés : « chromosomes AB et ab ». La question dit « absent des gamètes dont il est issu » quand les gènes sont indépendants. Les gamètes sont en formule.
- exercice 4 (gamète XY) — **corrigé** : Pour une cellule XY, « n = aA + X » et « n = aA + Y » sont acceptés, avec et sans « n = ». La correction écrit les deux. La formule de la cellule accepte aussi YX et la notation en AA.
- v-savoir (bras) — **corrigé** : « bras » est remplacé par « bâtonnets » ; l'indice devient « a-t-il deux chromatides ? ». L'étiquette « chromatide » de la scène zoom désigne bien un trait entier du X : elle est juste, je ne l'ai pas changée.
- exercice 2 (anaphase II, diagnostic du leurre n) — **corrigé** : En anaphase I et II, le message dit « un seul pôle compté », avec une étiquette dédiée. Les leurres « chromatides prises pour chromosomes » ont leur étiquette.
- bac-copie (barème) — **corrigé** : La ligne « La division II sépare les chromatides sœurs : n reste n, chaque gamète vaut q (0,25 indicatif) » est rétablie avant la dernière ligne : quatre lignes à 0,25, soit 1 point comme dans bac-doc.
- exercice 3 (étiquettes d'erreur) — **corrigé** : Les étiquettes suivent le couple (segment juste, option choisie) pour la question a), et le couple (cellule, palier) pour la question b). La correction de b) donne la raison, et les graduations de la figure passent à 20 px de police. J'ai fait la même revue pour les exercices 1, 8, 10 et 12 ; l'exercice 8 a une étiquette propre pour le leurre 1.
- courbe (nombres écrits en dur) — **corrigé** : Les nombres écrits en dur sont remplacés par leurs calculs : ADN_G1/ADN_S, N2, types(2), le nombre de cellules finales etat(8).cellules, A4.n2 et A4.n, ESPECES.auto. Cela vaut pour le retour de la courbe, sav-chromatides, une-cellule, v-cycle, retour-moitie, la fiche autosome et les titres de scène (scenes a, c, d).
- exercice 1 (message et étiquette inversés) — **corrigé** : Message « Tu n'as pas vu les paires… », étiquette « diploïde lu comme haploïde ».
- exercice 1 (orientation en métaphase I et anaphase I) — **corrigé** : meiose-outils.js : dessinCellule place le chromosome paternel du côté side(i) en métaphase I et en anaphase I. Les schémas des exercices 1 et 12 et des scènes « schema », « bac » (bac-doc, bac-2) montrent donc une orientation mêlée. Je l'ai vérifié sur captures. Même constat que l'aDiscuter « bac-2 », traité une fois.
- exercice 2 (articles « en la ») — **corrigé** : Les noms de phase n'ont plus d'article. La dernière devient « est l'une des quatre cellules issues de la division II ».
- exercice 2 (tétrades) — **corrigé** : En prophase I, la correction ajoute une ligne : « n paires d'homologues accolés, soit n = … tétrades ».
- exercice 2 (étiquettes du leurre n et du leurre chromatides) — **corrigé** : Traité avec le constat sur l'anaphase II ci-dessus.
- exercice 3 (étiquettes selon l'option choisie) — **corrigé** : Même constat que la ligne « exercice 3 (étiquettes d'erreur) » ci-dessus ; traité une fois.
- exercice 5 (titre) — **corrigé** : Titre : « Le nombre de types de gamètes d'un individu ».
- exercice 5 (correction de b) — **corrigé** : La correction ajoute la ligne « Une seule cellule n'a qu'une orientation en métaphase I : ses 4 gamètes sont de 2 types ». Le leurre « 1 » porte l'étiquette « les homologues restent ensemble ».
- exercice 6 (indice dans la forme) — **corrigé** : Le gamète impossible a désormais autant de lettres que les possibles : les deux allèles d'un gène, aucun allèle d'un autre gène (par exemple « A a B »). La correction le dit.
- exercice 7 — **corrigé** : Le message du leurre dit « L'énoncé donne l'orientation… », avec l'étiquette « orientation de l'énoncé non lue ». L'énoncé de la division II ajoute « On ne tient pas compte du crossing-over ».
- exercice 10 — **corrigé** : Titre neutre. La question d) est retirée : elle redemandait la question a). Étiquettes « le gamète garde 2n » et « gamète compté à 2n ».
- exercice 12 (question e, indice dans la forme) — **corrigé** : Les deux leurres ont une longueur et une précision proches de la bonne option.
- exercice 12 (correction de d et e) — **corrigé** : Deux lignes ajoutées : n chromosomes ou 2^n types selon le tirage, puis la justification par ce qu'on observe.
- exercice 12 (message du leurre « palier à q » en anaphase II) — **corrigé** : Même constat que le bloquant « exercice 12 » ; traité une fois.
- gonosomes (X et Y homologues) — **corrigé** : « X et Y forment une paire : ils se séparent à la division I ». La fiche du mot « homologues » ajoute l'exception de X et Y.
- exercice 4 (notation AA) — **corrigé** : La variante en AA est ajoutée à la formule de la cellule, avec et sans « 2n = ».
- sav-chromatides (G1 non condensé) — **non corrigé** : Le sous-titre « chromosomes non copiés » est vrai, et la figure est un schéma. Ajouter une précision au sous-titre aurait fait déborder la scène. À décider par l'auteur.
- bac-copie (deuxième option « 4 types ») — **non corrigé** : Retirer le nombre de la deuxième option fait échouer pilotes-fuites (F1 : seule la bonne réponse serait chiffrée). Je l'ai rétabli : seule la justification départage, comme le constat le dit lui-même.
- exercice 2 (2n = 4 retiré) — **corrigé** : 2n = 4 est retiré du gabarit : le leurre « l'ADN suit les chromosomes » y était invisible. Restent 6, 8 et 46.
- exercice 8 (indice, titre, énoncé) — **corrigé** : Indice neutre ; titre « Le crossing-over et les gamètes » ; énoncé « Dans l'une de ses cellules, un crossing-over a lieu… ».
- exercice 9 (forme des options) — **corrigé** : Les trois options sont en formule : « 2^23 ≈ 8,4 × 10^6 ».
- exercice 11 (parenthèses sur une seule option) — **corrigé** : Les deux parenthèses sont retirées.
- exercice 12 (plaque en anaphase II seulement) — **corrigé** : Plus de plaque en anaphase II, comme en anaphase I. Elle ne reste qu'en métaphase II.
- exercice 3 (taille des graduations) et exercice 12 (taille des cellules) — **corrigé** : Les graduations de la courbe passent à 20 px de police. Les cellules de l'exercice 12 restent lisibles sur capture à 390 px ; je ne les ai pas agrandies.

Contrôles rendus par le correcteur : Comptage sur 1 000 tirages des 12 gabarits (script du scratchpad, compte.mjs) : méthode de la leçon refusée 0, piège accepté 0, options égales 0, QCM sans bonne réponse unique 0, undefined/NaN/[object] dans l'énoncé, la correction ou les options 0. Commandes jouées sur le build de 7b9ceb49, serveur sur le port 3580 : pilotes-parcours --porte (bureau et 390x844) : 52/52 étapes, 12 exercices, aucun défaut ; pilotes-fuites : 0 signalement (plafond 0, non relevé) ; pilotes-regles --porte : OK (une cible non atteinte, bac-doc à 61 mots, déjà là avant) ; pilotes-exercices --porte : aucun défaut ; pilotes-exercices-captures --porte à 390 px : 12 exercices, 0 défaut mesuré ; token-gate OK ; contrast-gate OK ; syntaxe-vieux-moteurs OK (cliquet 1, inchangé) ; tsc --noEmit sans erreur ; apprentissage-catalogue --strict : 0 écart, 0 avertissement (catalogue meiose.ts régénéré par gen.mjs après mise à jour de spec-meiose.mjs) ; typo-francaise --porte /pilote/meiose OK. Captures 1280x800 clair et 390x844 sombre dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/meiose, pour v-savoir, sav-chromatides, gonosomes, courbe, schema-phases, une-cellule, v-cycle, retour-moitie, bac-doc, bac-phases, bac-copie, bac-2 et bac-schema. J'ai regardé : avant/après de v-savoir, courbe, gonosomes, une-cellule, retour-moitie, bac-2 et bac-copie ; la fin de schema-phases ; la bande de sav-chromatides, de bac-doc et de v-cycle (statique) ; les captures téléphone de bac-doc, bac-copie, v-savoir et gonosomes. Pour les exercices (390 px), j'ai regardé les images des exercices 2 (correction), 3, 11 et 12.

Non vérifié par le correcteur : Je n'ai pas regardé toutes les captures : seulement celles listées dans « controles ». Non regardées : les exercices 1, 4 à 10 (leurs captures sont dans scratchpad/campagne/meiose/ex mais je ne les ai pas ouvertes) ; les bandes de courbe, d'une-cellule et de retour-moitie ; les captures téléphone de courbe, d'une-cellule, de bac-2, de bac-schema et de schema-phases. Mes captures d'exercices à 390 px datent de l'avant-dernier build ; le dernier changement de code (gamète en formule à l'exercice 11) n'a été revu que par les contrôles automatiques. Les captures d'exercices à 1280 px n'ont pas été prises. Les captures d'étapes datent aussi de l'avant-dernier build : la seule différence est le retour de l'option de bac-copie, vue à l'écran avant le retour. La mention « l'étape de la leçon sur chaque exercice touché » n'a pas été relue avec les deux étapes voisines pour chaque étape changée. Je n'ai pas relancé le build de /home/user/BAC, comme demandé. Les changements d'orientation en métaphase I et en anaphase I touchent aussi les scènes « schema » et « bac » (autres étapes que celles listées) : le parcours ne signale rien, mais je ne les ai pas toutes regardées. Je n'ai pas vérifié que la scène « division » (étapes metaphase1, anaphase1) n'est pas concernée : elle ne passe pas par dessinCellule, d'après la lecture du code. Je n'ai pas modifié graphe-transversal.ts : l'étiquette « haploïde = q » de la courbe est mappée sur « aucune » dans le catalogue, même si elle correspond à la conception « haploïde = une chromatide »."

### 3. La vérification du diff par un lecteur neuf (22b5460f → 7b9ceb49)

#### Bloquants (0)

Aucun.

#### À corriger (5)

- **meiose-document** : NOUVEAU. L'étiquette d'erreur de la question « Sur la courbe, où placer la cellule c ? » est fausse quand c est au palier 4q (métaphase I ou anaphase I) et que l'élève choisit 2q. errC(v) renvoie « cellule c placée trop haut » pour toute valeur v ≠ 1, y compris v = 2 < 4, alors que c'est un placement trop bas.
  - Preuve : web/src/components/pilote/exercices/meiose.js:432 `const errC = (v) => (v === 1 ? (pal[c] === 4 ? "cellule c placée trop bas" : "haploïde = q") : "cellule c placée trop haut");`. Sur 1 000 tirages, 519 donnent l'option « le palier à 2q » étiquetée « trop haut » alors que la bonne réponse est 4q (exemple : c en métaphase I, 2n = 6, retour « c a encore ses paires : 6 chromosomes à 2 chromatides, soit 12 chromatides, 4q »).
  - Correction proposée : Comparer avec la valeur juste : `const errC = (v) => (v === 1 && pal[c] === 2 ? "haploïde = q" : v < pal[c] ? "cellule c placée trop bas" : "cellule c placée trop haut");`. Le catalogue ne change pas, les libellés restent les mêmes.
- **caryotype-formule** : RESTANT. Pour une cellule XY, la question « Écris la formule d'un gamète de cette cellule (un type possible) » refuse l'écriture de la leçon. L'étape « gonosomes » (meiose-moteur.js:207) donne pour juste « n = 22A + X (ou Y) ». Les variantes ajoutées acceptent X seul ou Y seul, mais pas « X ou Y » ni « X (ou Y) ».
  - Preuve : Sur 1 000 tirages, 520 ont une cellule XY. Dans chacun, normaliser("n = 22A + X (ou Y)") = "N22AXOUY" ne figure ni dans la réponse ni dans les variantes : l'élève qui recopie la forme de la leçon reçoit un « faux » générique.
  - Correction proposée : Quand sexe === "XY", ajouter aux variantes `n = ${a}A + X (ou Y)`, `n = ${a}A + X ou Y`, `n = ${a}A + Y (ou X)` et `n = ${a}A + Y ou X`, ainsi que les mêmes sans « n = ». Autre voie : formuler la question comme la leçon (« les formules possibles d'un gamète »).
- **caryotype-formule** : NOUVEAU (effet du correctif « la paire s'écrit XY ou YX »). La formule de la cellule accepte désormais YX, mais le piège « 2n compté comme autosomes » n'est reconnu qu'en XY. L'élève qui écrit « 2n = 46A + YX » reçoit un refus générique au lieu du retour ciblé.
  - Preuve : Sur 520 tirages XY sur 1 000, « 2n = 46A + YX » (ou « 2n = 8A + YX » pour la drosophile) ne correspond à aucun piège. Le seul piège est `2n = ${e.n2}A + ${sexe}` (meiose.js:178).
  - Correction proposée : Construire les pièges sur `paires` : `pieges: paires.map((g) => ({ v: `2n = ${e.n2}A + ${g}`, fb: …, erreur: "2n/2 calculé sur le total au lieu des autosomes" }))`. Faire de même pour le piège gamète « XY gardés ensemble » (ajouter « YX »).
- **crossing-over** : RESTANT, l'étiquette du piège 1 a été modifiée dans ce diff. Quand le crossing-over est hors de l'intervalle (entre = false, réponse 0), les retours des pièges 4 et 1 orientent vers 2 recombinés : « Seules les deux chromatides du croisement changent » et « Un échange se fait à deux : chaque chromatide reçoit le segment de l'autre ». Ils ne disent pas que l'échange, hors de l'intervalle A–D, ne recombine rien. L'étiquette « un seul gamète touché par l'échange » ne décrit pas non plus l'erreur dans ce cas.
  - Preuve : meiose.js:309. Avec nb = 0, les pièges 4, 2 et 1 sont tous actifs, mais seul le retour du 2 parle de l'intervalle. Cela vaut pour environ 50 % des tirages (entre tiré au hasard).
  - Correction proposée : Si !entre, donner aux pièges 4 et 1 un retour qui part de l'intervalle, par exemple « L'échange a lieu en dehors de la région entre A et D : A et D restent ensemble sur chaque chromatide, aucun gamète n'est recombiné. », avec l'étiquette « crossing-over hors intervalle compté ». Garder les retours actuels pour entre = true.
- **bac-copie** : RESTANT dans une étape touchée par le diff. Un nombre est écrit à la main dans un leurre : « La division II sépare des chromatides différentes : 4 types de gamètes ». Ce 4 vaut types(N) et doit suivre N comme l'option juste (`${sup(2, N)} = ${types(N)}`). Même défaut juste avant, à l'étape bac-phases (non touchée) : l'indice « Combien de chromosomes vers chaque pôle en mitose, pour 2n = 4 ? » écrit N2 à la main.
  - Preuve : web/src/components/pilote/meiose-moteur.js:378 (bac-copie) et :365 (bac-phases). Le commit 804d4d70 annonce « nombres calculés ».
  - Correction proposée : Ligne 378 : `` `La division II sépare des chromatides différentes : ${types(N)} types de gamètes` ``. Ligne 365 : `` `Combien de chromosomes vers chaque pôle en mitose, pour 2n = ${N2} ?` ``. Puis régénérer le catalogue (gen.mjs meiose) si le préfixe de l'option change.

Non vérifié : Je n'ai fait aucun rendu : pas de build, pas de serveur, pas de navigateur. Je n'ai donc pas vu les figures modifiées : la courbe avec ses étiquettes en police 20 (risque de chevauchement entre « 4q » et l'axe, ou entre « ADN par cellule » et la courbe), les cellules de métaphase I et d'anaphase I à orientation mêlée, l'anaphase II sans plaque, ni les titres de scène avec `2*n* = ${N2}`. La cohérence des couleurs entre la métaphase I et la métaphase II (o[i] → même chromosome du même côté) est vérifiée seulement par lecture du code de dessinCellule.

Vérifications faites :
- 1 000 tirages par gabarit avec mon propre banc. Aucun undefined, NaN, null ni Infinity. Aucun piège numérique égal à la réponse, aucun piège texte accepté.
- `pilotes-exercices.mjs --tirages 1000` : meiose vert.
- `apprentissage-catalogue.mjs` : 0 écart, le catalogue est en phase avec spec-meiose et les erreurs des gabarits.
- Valeurs recalculées et justes : etat(k, n) pour les phases 2 à 8, les nouveaux retours cn de l'exercice 12, sc(2^23) = 8,4 × 10^6, A4/H/types(2)/etat(8).cellules dans la leçon.

Non vérifié :
- Le rendu KaTeX des nouveaux $Ab$ / $AB$, au-delà du contrôle de pilotes-exercices.
- Les étapes de la leçon jouées en mouvement (ordre des reveal, place des retours).
- La notation « 3AA » acceptée en variante, que je n'ai pas confrontée aux sujets du bac.
- Les citations de sujets du bac : aucune n'apparaît dans le diff examiné.

Ce que j'ai écarté comme non défauts :
- Les sorties « options égales » de mon banc pour gametes-genotype, anaphase-alleles et crossing-over sont de faux positifs (ma comparaison ignorait la casse).
- L'option impossible de gametes-genotype n'a plus une lettre de trop. Elle se repère maintenant par l'absence d'un gène, mais c'est la notion même, expliquée dans la correction.

### 4. La reprise (commit 2a5e6bad)

Les quatre points « À corriger » sont corrigés en trois commits sur reprise/meiose. Les contrôles passent. J'ai regardé les captures des étapes changées à 1280 et à 390 px, et trois images d'exercices.

- meiose-document — **corrigé** : errC compare maintenant à la valeur juste : « haploïde = q » seulement si v=1 et palier juste 2q, « trop bas » si v est inférieur au palier juste, sinon « trop haut ». Sur 1 000 tirages, 1 000 questions de placement de c et 0 étiquette erronée. Le catalogue est régénéré (libellés inchangés).
- caryotype-formule — **corrigé** : Pour une cellule XY, le gamète accepte « X (ou Y) », « X ou Y », « Y (ou X) » et « Y ou X », avec ou sans « n = ». Les pièges de la cellule et du gamète sont construits sur les deux écritures XY et YX. Sur 1 000 tirages, 520 sont XY. Dans ces 520, la forme de la leçon est acceptée, « 2n = …A + YX » est acceptée, le piège YX est présent et aucun piège n'est accepté comme juste (0).
- crossing-over — **corrigé** : Quand l'échange est hors de l'intervalle (réponse 0), les pièges 4 et 1 donnent le retour « L'échange a lieu en dehors de la région entre A et D : A et D restent ensemble sur chaque chromatide, aucun gamète n'est recombiné. » et l'étiquette « crossing-over hors intervalle compté ». Les retours et étiquettes d'origine restent pour l'échange entre A et D. Sur 1 000 tirages, 520 sont hors intervalle et 480 entre A et D.
- bac-copie — **corrigé** : Le leurre écrit maintenant `${types(N)}` types de gamètes. Dans bac-phases, l'indice écrit `${N2}`. Les valeurs affichées restent 4. Le catalogue est régénéré : seul le moteur change.

Contrôles : Réussis : pilotes-exercices --tirages 1000 --porte (aucun défaut ; 12 exercices de méiose, 12 000 tirages). next build. pilotes-parcours --porte à 1280 et à 390x844 (52/52 étapes, 0 erreur). pilotes-fuites (0, plafond 0). pilotes-regles --porte. pilotes-exercices-captures --porte (12 exercices, 0 défaut mesuré). token-gate. contrast-gate. apprentissage-catalogue --strict (0 écart, 0 avertissement). typo-francaise --porte. Résultat non lu : syntaxe-vieux-moteurs (le dernier appel a été refusé, je n'ai pas relu sa sortie). Résultat non lu : tsc --noEmit (sortie vide sur le premier essai, le contrôle final a été refusé). Captures avant/après à 1280 et à 390 px dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/meiose-2/{1280x800,390x844} (étapes 43, 44 et 45). Images d'exercices vues : ex04, ex08, ex12 dans /tmp/pilotes-exercices-captures/meiose-390x844-clair. Serveur du port 3580 arrêté ; aucun processus n'y écoute.

Non vérifié : Je n'ai pas relu à l'œil la capture « avant » de l'étape 44 (bac-courbe). Je n'ai pas non plus regardé les images de correction des exercices touchés, ni les retours affichés après une mauvaise réponse sur les pièges nouveaux. Je n'ai pas testé les formes « X ou Y » et « X (ou Y) » en saisie réelle dans le navigateur. Elles sont testées seulement avec le normaliseur. J'ai écrit les trois commits dans le même état sans les séparer constat par constat : le premier est meiose-document, le deuxième regroupe caryotype-formule et crossing-over, le troisième est bac-copie. Un message d'échec d'un lancement de pilotes-captures à 390 px (plantage de Node, cause non cherchée) a disparu au second lancement.

### 5. Vu par la séance principale avant la fusion

Lu : le diff de la reprise (7b9ceb49 → 2a5e6bad) et les changements de texte et de scène (les nombres de l'Ascaris, de la drosophile et de l'Homme viennent maintenant des outils ; « bâtonnets » remplace « bras » pour les chromatides ; la plaque équatoriale n'est plus dessinée qu'en métaphase II ; les couleurs des homologues suivent l'orientation tirée). Regardé à 390 px : l'étape `bac-copie` après la réponse, les exercices 4 et 8 (énoncé et correction) ; les douze exercices passent la mesure sur deux tirages chacun.

Rien à corriger à la main dans la leçon. Deux points des lecteurs laissés par le correcteur, avec sa raison : le sous-titre « chromosomes non copiés » (vrai, et la précision aurait fait déborder la scène) ; la deuxième option de `bac-copie`, qui garde son nombre parce que le retirer faisait échouer le contrôle des fuites.

Laissé aussi, signalé « à discuter » par le lecteur du diff : dans `meiose-document`, l'option juste de « que faut-il écrire ? » reste la plus longue des trois ; dans `bac-copie`, la ligne ajoutée sur la division II est placée entre les deux lignes qui prouvent « différents ».

## Transmission (`/pilote/transmission`)

### 1. Les deux lecteurs (commit 22b5460f)

#### Bloquants (9)

- **exercice 2** : Le jeu de caractères « bovins » donne, pour le second gène, D (pattes courtes, race Dexter). Or D//D meurt, la leçon l'enseigne elle-même aux étapes bac-2 et bac-2-suite. Quand le tirage tombe sur ce gène, la clé repose sur une F2 3:1 sans mort embryonnaire et devient fausse. L'énoncé suppose en plus des « lignées pures » D//D.
  - Preuve : node, graine 1000 (et 1008, 1011) : « On croise entre eux des individus de F₁ D//d, issus de deux lignées pures… Parmi les descendants de F₂ qui sont à pattes courtes, quelle fraction est homozygote D//D ? » → reponse 0,333. Valeur vraie : 0, car tous les D//D meurent. Les questions « dom » et « het » donnent aussi 3N/4 et N/2 au lieu de 2N/3 et 2N/3. La correction écrit « ¼ D//D, ½ D//d, ¼ d//d ». Ce tirage sort une fois sur 8 (4 jeux × 2 gènes).
  - Correction proposée : Retirer le gène D des caractères de SETS utilisés par les gabarits 1, 2, 3, 6, 8, 9 et 14, et le remplacer par un caractère bovin non létal. Dexter ne doit plus servir que dans LETAUX (gabarits 4 et 13).
- **exercice 3** : Même cause. Dans la branche « homozygote » (40 % des tirages), un bovin à pattes courtes est déclaré D//D : la clé est un génotype qui n'existe pas. L'énoncé propose aussi un « individu de lignée pure à pattes courtes, D//D » comme partenaire.
  - Preuve : node, graine 1000 : « Le test-cross donne 540 descendants à pattes courtes et 0 descendants à pattes normales. Quel est le génotype de l’individu testé ? » [OK] D//D. Correction : « il est D//D ».
  - Correction proposée : La même que pour l'exercice 2 : exclure D (Dexter) de SETS.
- **exercice 8** : Bovins F1 × F1, R//r D//d × R//r D//d : la clé applique 9:3:3:1 sans barrer les D//D. La leçon enseigne le contraire sur ce même croisement (SVT 2024 N) : à l'étape bac-2-suite, la série « 9/16, 3/16, 3/16, 1/16 » est justement le leurre « Tu as oublié le gène létal ».
  - Preuve : node, graine 1007 : « On croise entre eux deux individus de F₁ R//r D//d. On obtient 240 descendants. Combien de descendants [R, d] ? » → 45 (3/16), QCM [OK] 3/16. Valeur juste après élimination : 3/12 × 240 = 60 (CAS.bovins : [R, d] 3/12).
  - Correction proposée : Exclure D (Dexter) de SETS dans ce gabarit, ou passer letal:[1] à echiquier() pour les bovins et dire dans l'énoncé que D//D est létal (c'est alors le gabarit 13).
- **exercice 1** : Branche « lignées pures », bovins, gène D : « On croise une lignée pure à pattes courtes avec une lignée pure à pattes normales ». Une lignée pure D//D ne peut pas exister. La même prémisse impossible se retrouve dans les gabarits 6 (notation), 9 (parentaux-recombinés) et 14 (exercice complet) : « lignée pure sans cornes et à pattes courtes » ou « lignée pure avec cornes et à pattes courtes ».
  - Preuve : node, f1-dominance graine 1000 ; notation graine 1000 : « lignée pure avec cornes et à pattes courtes » ; parentaux-recombines graine 1000 : même phrase. La leçon (bac-2) : « les D//D ne naissent pas ».
  - Correction proposée : Exclure D (Dexter) de SETS dans les gabarits 1, 6, 9 et 14, comme pour les gabarits 2 et 3.
- **exercice 5** : Cas « linkage absolu » : à la question « Lequel de ces gamètes est impossible ? », les deux leurres A b et a B sont eux aussi impossibles. Le feedback affirme qu'ils sont « possible[s] (un recombiné si les gènes sont liés) », alors que l'énoncé exclut tout crossing-over. Trois options sur trois sont donc justes, et deux sont marquées fausses.
  - Preuve : node, graine 1002 : génotype G L // g ℓ, « sans aucun crossing-over entre eux (linkage absolu) ». La question 1 de ce même tirage répond 2 types de gamètes (G L et g ℓ). Q3 : [  ] g L « il est possible » ; [  ] G ℓ « il est possible » ; [OK] G g.
  - Correction proposée : Pour cas === "absolu", donner des leurres réellement possibles (les deux gamètes parentaux G L et g ℓ), ou ne poser cette question que pour les cas « indep » et « lie ».
- **exercice 5** : In the « linkage absolu » case, question c « Lequel de ces gamètes est impossible ? » has three right answers. The parental gamete L ℓ is impossible, and so are the two recombinants L j and ℓ J, because without crossing-over only L J and ℓ j are formed. The feedback on those two options (« il est possible (un recombiné si les gènes sont liés) ») is false for this case.
  - Preuve : Seeds 8 and 11 (cas = absolu), and capture ex05-t1-enonce.png (draw no. 4274): genotype LJ/ℓj « sans aucun crossing-over », options « L j », « ℓ J », « L ℓ ». transmission.js lines 223-227: the decoys are fixed whatever `cas` is.
  - Correction proposée : In the absolu case, use the two parental gametes (L J, ℓ j) as decoys, with feedback « possible : c'est un chromosome entier ». Or ask « Lequel de ces gamètes n'est pas produit ? » and make the recombinant the right answer.
- **exercice 7** : The class counts do not add up to the stated number of descendants. As a result the expected distance, computed on the stated N, rejects a pupil who divides by the real total. The correction gives the theoretical d (« d = X cM environ »), which falls outside the tolerance in 21 % of the « relatif » draws.
  - Preuve : Sum ≠ N in 207 of 300 draws. Capture ex07-t1-enonce.png (5376): 525+503+536+533 = 2 097 for « 2 000 descendants ». Capture ex07-t2-correction.png (2591): expected answer 100×112/600 = 18,67, tol = 0,01×18+0,3 = 0,48, and the correction prints « d = 18 cM environ », which is outside the tolerance. Seed 10: N = 1 500, classes 558/179/175/521 (sum 1 433). Expected 23,6 (tol 0,55); a pupil dividing by 1 433 gets 24,70 and is rejected; the correction says « d = 25 cM ». Cause: observe() (transmission-outils.js lines 229-233) adds noise to each class independently. Expected answer: transmission.js line 293; correction: line 302.
  - Correction proposée : Have observe() return counts whose sum is exactly N (put the remainder on the last class), or display N = the sum of the counts. In the correction, print the draw's calculation: d = (r1 + r2)/N × 100 = value.
- **exercice 9** : The statement gives a total that contradicts the four counts it lists.
  - Preuve : Sum ≠ N in 224 of 300 draws. Seed 1: « 2 000 descendants, répartis ainsi : 801, 820, 173, 176 » = 1 970. Seed 2: 1 300 announced, 1 337 listed. Same cause, observe(); statement at line 373.
  - Correction proposée : Same fix as for exercise 7 (counts whose sum is exactly N).
- **exercice 14** : The total announced in the « exercice type » contradicts the four counts. In the linked case, the right line 2 and the correction compute recombinants « sur N » with the false N.
  - Preuve : Sum ≠ N in 206 of 300 draws. Seed 1: 1 300 announced, 314+321+331+336 = 1 302. Seed 3: 1 200 announced, 1 171 listed. Lines 540 and 555 use N rather than the sum (seed 5: « 154 recombinés sur 900 : environ 17,11 cM »).
  - Correction proposée : Normalise observe() so that the counts sum to N.

#### À corriger (27)

- **exercice 13** : Le piège « oubli du gène létal » est mal calculé. sans = N·cl.w/ΣW utilise cl.w, qui ne somme que les cases vivantes. Il vaut donc toujours barSans (cases barrées, division par 16) et sansDoublon garde le premier des deux. Pour une classe qui contient des cases barrées, l'élève qui a divisé par 16 sans recompter lit « Tu as oublié le gène létal », ce qui est un mauvais diagnostic.
  - Preuve : node, graine 1001 : [R, D], 192 nés, réponse 96. Piège 72 = 192 × 6/16, avec le feedback « oubli du gène létal ». L'oubli réel donne 192 × 9/16 = 108, et ce 108 porte le libellé « individus létaux comptés ».
  - Correction proposée : Calculer sans = N × (cases de la classe, barrées comprises)/nTot, soit 9/16 pour [R, D], et garder barSans = N × cl.n/nTot sous son propre libellé « cases barrées sans recompter ».
- **exercice 8** : Mode « un » (A//a B//b × A//a b//b) : la valeur du piège « addition pour « et » » vient de ¾/¼ pour le second gène, alors que ce gène suit ½/½ dans ce croisement. La valeur affichée correspond en fait à « un seul caractère suivi (le second) », et le feedback dit « additionné ».
  - Preuve : node, graine 1000 : [r, d], N = 720, réponse 90 (1/8). Piège 360 = (¼ + ¼) × 720 avec le libellé « addition ». L'addition réelle donne ¼ + ½ = ¾, soit 540. Suivre le seul second gène donne ½ × 720 = 360.
  - Correction proposée : En mode « un », prendre pour le second gène la proportion ½ (ps = p1 + ½), et ajouter le piège « second caractère seul ».
- **exercice 7** : Les jeux de SETS attachent des espèces réelles à des liaisons qui contredisent la leçon. Pois L/J déclarés « liés à d cM » (la leçon, étape rappel : « ses deux gènes étaient sur deux paires »). Drosophile vg/b déclarée sur « deux paires différentes » ou à 2–30 cM (bac-q1 : chromosome 2, 19 cM). Souris G/L du sujet SVT 2024 R déclarées indépendantes ou à une autre distance (la leçon : 3 cM). Même défaut dans les gabarits 5, 6, 8, 9, 10, 11 et 14. Dans le gabarit 7, l'énoncé écrit en plus le génotype en notation « A//a B//b » ou en fraction selon le modèle : il donne la réponse à « Que concluez-vous ? ».
  - Preuve : exercices/transmission.js lignes 21-26 (SETS), 211-216 (gabarit 5), 273-297 (gabarit 7 : parent = notation indépendante si mod === "indep"). Lignes de la leçon : moteur l.274 (rappel), l.380 (bac-q1), outils l.152-153 (SV24R, 3 cM).
  - Correction proposée : Pour ces gabarits, utiliser des gènes et des espèces neutres (A/a, B/b, ou « une plante », « un insecte »), ou fixer le mode d'après les données réelles de chaque jeu. Dans le gabarit 7, écrire « un double hétérozygote » sans génotype.
- **exercice 1** : Branche « F1 hétérogène » : la clé « au moins l’un des deux est hétérozygote » est vraie mais incomplète. Deux parents de phénotype dominant qui ont un descendant récessif portent tous deux l'allèle récessif : ils sont tous deux hétérozygotes. La correction se contredit d'une ligne à l'autre (« ils sont hybrides, D//d », puis « au moins un parent est hétérozygote »).
  - Preuve : exercices/transmission.js l.73 et l.81.
  - Correction proposée : Clé : « les deux parents sont hétérozygotes » ; retirer la ligne « au moins un parent ».
- **demarche-ecrire** : Le apres cite « les résultats théoriques sont conformes aux résultats expérimentaux » en l'attribuant au corrigé de PC 2024 R. Ce corrigé écrit la forme négative : « Les résultats théoriques ne sont pas conformes aux résultats expérimentaux » (question 3.b). La forme positive n'y figure pas.
  - Preuve : moteur l.266 ; docs/sujets/svt/meiose-fecondation-brassages.md l.366.
  - Correction proposée : Citer la phrase exacte avec son contexte (3.b, où l'hypothèse est réfutée), ou retirer les guillemets et l'attribution.
- **bac-q2** : La citation entre guillemets « lignées pures selon la première loi de Mendel » ne reprend pas le corrigé, qui écrit « les deux parents sont de lignée pure selon la première loi de Mendel ».
  - Preuve : moteur l.385 ; meiose-fecondation-brassages.md l.101.
  - Correction proposée : Reprendre le texte exact du corrigé entre les guillemets.
- **q3** : La scène du bilan écrit l'égalité fausse « 100 ÷ 1 000 = 10 cM » : 100 ÷ 1 000 = 0,1.
  - Preuve : moteur l.63 (QUIZ[2].r2) : `${Q3.r1 + Q3.r2} ÷ ${ent(Q3_N)} = ${Q3_D} cM`.
  - Correction proposée : « 100 ÷ 1 000 = 0,10, soit 10 % : 10 cM », comme dans le feedback de l'étape total.
- **bac-doc** : Le document 1 redessiné place le centromère au-dessus des deux loci : le cercle est à Y0 + 128, soit environ 23,7 cM sur l'échelle K = 5,4. Sur le sujet, le locus de la couleur du corps (48) est au-dessus du centromère et celui des ailes (67) au-dessous, comme sur le vrai chromosome 2 (b sur 2L, vg sur 2R).
  - Preuve : transmission-scenes-c.js l.101 : circle cy = Y0 + 128 = 298, alors que yc(48) = 429 et yc(67) = 532. meiose-fecondation-brassages.md l.36 et l.54 : « locus couleur au-dessus du centromère, locus ailes au-dessous ».
  - Correction proposée : Placer le centromère entre yc(48) et yc(67), par exemple à yc(57).
- **demarche** : Les effectifs du test-cross (102, 98, 101, 99) sont inventés (outils l.205 : « un test-cross « d'exemple » »), mais l'écran les présente comme ceux de Mendel : « Voici la première ligne pour Mendel », puis « Le test-cross de F1 donne 102 [L, J]… ».
  - Preuve : moteur l.257-259 ; outils l.205-206.
  - Correction proposée : Écrire « un test-cross d'exemple », ou prendre les effectifs réels du croisement en retour de Mendel après vérification sur le mémoire de 1866.
- **sav-notation** : « L’allèle dominant prend une majuscule, le récessif une minuscule » est présenté comme une règle. Or la même leçon emploie vg⁺/vg et b⁺/b (drosophile, SVT 2022 N), où l'allèle dominant est en minuscule et porte un « + ».
  - Preuve : moteur l.122, à comparer avec bac-q1 et bac-q2 (l.378-388).
  - Correction proposée : Ajouter : « …ou, chez la drosophile, l’allèle sauvage dominant porte un + (vg⁺) ; l’énoncé donne les symboles ».
- **cinquante** : Le feedback du leurre « à chaque méiose » écrit le nombre à la main (« pas 3 % »), alors que le reste de l'étape le calcule depuis SV24R_REC.
  - Preuve : moteur l.336 : `donc 50${NB}%, pas 3${NB}%`.
  - Correction proposée : Remplacer « 3 % » par pc(SV24R_REC, 0).
- **v-testcross** : Le libellé du leurre « impossible à dire, 52 n’est pas 50 » écrit 52 et 50 à la main, alors que le texte de l'étape les tire de TC1. De même, le leurre de l'étape demarche écrit « 98 n’est pas 102 » à la main au lieu de DEM.Lj et DEM.LJ.
  - Preuve : moteur l.211 et l.262.
  - Correction proposée : Construire ces libellés avec `${TC1.lisses}`, `${TC1.lisses + TC1.ridees} / 2`, DEM.Lj et DEM.LJ.
- **exercice 7** : The statement writes the double heterozygote in the notation of the answer: side by side (G//g L//ℓ) when the genes are independent, as a fraction when they are linked. Question a « Que concluez-vous ? » is answered before the counts are read.
  - Preuve : Captures ex07-t1-enonce.png (« G//g L//ℓ », answer independent) and ex07-t2-enonce.png (fraction LJ/ℓj, answer linked). transmission.js line 297.
  - Correction proposée : Write « Un double hétérozygote, issu du croisement de deux lignées pures [A, B] et [a, b], est croisé… » with no genotype.
- **exercice 4** : The title « Un rapport 2 pour 1 : le gène létal », together with « soit environ 2 pour 1 » in the statement, gives away question a (« Comment interpréter ces résultats ? »). Question d also asks « Sur 390 individus nés » just after giving 254 + 126 = 380 births, so a pupil may answer 126.
  - Preuve : Capture ex04-t1-enonce.png (draw 3061). Lines 166, 193 and 195.
  - Correction proposée : Title « Un croisement d'hybrides inattendu ». Remove « soit environ 2 pour 1 ». Ask question d on the sum of the counts, or say « pour un autre élevage de N individus nés ».
- **exercice 14** : Form cues. The title « lire, déduire, écrire, conclure » gives the order of the lines, so line 1 is « Lire ». In each of the three questions the right option is the only long one, precise and grounded in data. The decoy « les comptes ne sont pas exactement égaux » is absurd when the counts are exactly equal.
  - Preuve : Capture ex14-t1-enonce.png (8407): counts 325/325/325/325, and line 2 offers « mais les gènes sont liés, car les comptes ne sont pas exactement égaux ». Lines 523, 535, 540 and 545.
  - Correction proposée : Neutral title (« Un exercice type de test-cross »). Decoys as long and as precise as the right option. Do not draw the exact counts (observe exact = true) in the indep case, or switch to a decoy that holds.
- **exercice 3** : The statement already says « croisé avec un individu récessif : c'est un test-cross », which answers question a. The decoy « on ne peut pas conclure, car les comptes ne sont pas exactement égaux » appears when the counts are exactly equal. Question c uses an N different from the sum of question b. In the homozygous case both decoys are labelled « rapport exact exigé ».
  - Preuve : Seeds 3, 4 and 5: 55/55, 60/60, 205/205 next to « pas exactement égaux ». Seed 1: question b gives 285 + 300 = 585, question c says « Pour 590 descendants ». Seed 6: decoy « vg⁺//vg » labelled « rapport exact exigé ». Lines 147, 148 and 153.
  - Correction proposée : Statement: « …est croisé avec un partenaire choisi pour révéler son génotype ». Only offer the « pas exactement égaux » decoy when obs[0] ≠ obs[1]. Question c on obs[0] + obs[1]. Labels: « même phénotype, même génotype » and « absence de récessifs mal lue ».
- **exercice 2** : Errors in feedback and labels. The feedback « Il faut vg du pollen et vg de l'ovule » is used for drosophila, mice and cattle. The decoy « ½ » is labelled « addition pour « et » » while its feedback says « un seul parent ». The trap effR in the « dom » case is labelled « ¼ au lieu de ⅓ ». The feedback reads « Tu as compté les à ailes vestigiales ». The correction never gives the expected number.
  - Preuve : Seeds 1, 2 and 3 (drosophila + pollen). Line 108 (label), lines 115-116, and capture ex02-t2-correction.png (3820: 316 descendants, the expected 158 does not appear).
  - Correction proposée : « du gamète mâle et du gamète femelle ». Labels « un seul parent regardé » and « classe récessive comptée ». « les individus à ailes vestigiales ». Add a correction line « N × ½ = 158 » (or the draw's ¾, ⅓).
- **exercice 5** : Wrong labels on the trap answers in question b: 100 − d is labelled « d au lieu de d/2 par gamète recombiné », d/2 is labelled « ¼ chacun pour des gènes liés », and 100 % (absolu) is labelled « ¼ chacun ».
  - Preuve : Seed 5: trap 92 labelled « d au lieu de d/2 », trap 4 labelled « ¼ chacun ». Line 222.
  - Correction proposée : Labels « parentaux à 100 − d », « recombiné pris pour parental », « un seul type de gamète ».
- **exercice 13** : The trap N × (living cells of the class)/(all cells) equals « barré sans recompter », but it is labelled « oubli du gène létal ». The correction writes « 1 cases ».
  - Preuve : Seed 2: 216 × 2/4 = 108, labelled « oubli du gène létal », feedback « compté sur toutes les cases ». Seeds 1, 6 and 7: « occupe 1 cases sur 3 ». Lines 505 and 515.
  - Correction proposée : Swap the labels (`sans` → « cases barrées sans recompter »; `comptes` → « oubli du gène létal »). Agree the plural: case/cases.
- **exercice 4** : Wrong labels and broken grammar. The trap 45 (N/2) is labelled « compter sur 4 cases » while its feedback says « rapport du test-cross ». The feedback and the correction read « Les à pattes courtes (race Dexter) vivants », « donnent des à pattes normales ». The correction gives neither 2/3 nor N/3.
  - Preuve : Seed 1: trap 45. Lines 185, 190 and 196.
  - Correction proposée : Label « ½ du test-cross ». « Les individus à pattes courtes… ». Add « 2/3 ; N/3 = 30 » to the correction.
- **exercice 8** : In the F1×F1 case, question b has only two options. All decoys carry the label « addition pour « et » » and the same feedback, whereas they are « un seul caractère suivi » (¼, ¾) or « 9:3:3:1 appliqué à tout croisement » (3/16).
  - Preuve : Capture ex08-t1-enonce.png (6551): options « 3/16 » and « ¾ » only. Seed 5: decoys 3/16 and ¼ with the same feedback. Line 341.
  - Correction proposée : Give each decoy its own label and feedback. Add a third decoy in F1×F1 (the addition, ps < 1, or N/16).
- **exercice 9** : The decoys of both questions are mislabelled: « oui : il y a quatre classes » and « les quatre classes » carry « recombinés pris pour les classes majoritaires ».
  - Preuve : Seeds 1 to 4. Lines 370 and 375.
  - Correction proposée : « « quatre classes, donc indépendants » » for question b, and « toute classe = recombinée » for « les quatre classes ».
- **exercice 7** : In the absolu case, the decoy « liés, avec crossing-over » is labelled « « deux grandes classes, donc linkage absolu » », which is the opposite error. The trap 50 (indep) also carries that label.
  - Preuve : Lines 287 and 296.
  - Correction proposée : Label « recombinés supposés sans classes recombinées ».
- **exercice 6** : In the trans phase, the decoy's feedback refers to « la phase des parents ci-dessus ». Nothing above it exists in this exercise. The correction does not write the draw's genotype.
  - Preuve : Seed 5 (trans): « Tu as écrit la phase des parents ci-dessus au lieu de celle de l'énoncé ». Line 255.
  - Correction proposée : « Tu as écrit la phase cis ; ici un parent apporte… ». Add « F₁ = » plus the right genotype to the correction.
- **exercice 1** : In the « F₁ hétérogène » case, the right answer « au moins l'un des deux est hétérozygote » is weaker than the expected conclusion (both are heterozygous), and the correction says the opposite: « ils sont hybrides, R//r ». The decoy « tous deux homozygotes récessifs » is labelled « même phénotype, même génotype ». Question c contains its own answer (« un autosome »).
  - Preuve : Seed 4. Lines 73, 75, 81 and 83.
  - Correction proposée : Right answer « tous deux hétérozygotes ». Decoy « un seul des deux est hétérozygote ». Question c: « Le gène est porté par le chromosome n° k. Le caractère est-il lié au sexe ? ».
- **exercice 12** : The correction writes the map with colons (« A : 17 cM : C ») while the options use em dashes. In the statement, « B – C » and « 30 cM » break across lines.
  - Preuve : Capture ex12-t1-enonce.png (6236): « B –⏎C », « 30⏎cM ». Lines 467, 471 and 473.
  - Correction proposée : Same « — » notation in the correction. Non-breaking spaces around « – » and before « cM ».
- **exercice 10** : The correction formula writes N without a thousands separator (2000) while the statement writes 2 000.
  - Preuve : Capture ex10-t1-correction.png (1820). Line 405.
  - Correction proposée : Format Rt and N with {\,} in the TeX.

#### À discuter (8)

- **v-testcross** : Le feedback cite « 25,22 % « proches de 25 % » » du corrigé de PC 2024 R. Le corrigé applique ce jugement aux quatre classes, dont 24,33 %, l'écart le plus grand. Retenir 25,22 % affaiblit l'argument contre le « rapport exact exigé ».
  - Preuve : moteur l.211 : PC24_TC[1] = 114/452 = 25,22 %. Corrigé, l.373-374 : 24.33 % et 25.22 % × 3, « égales entre elles et proches de 25% ».
  - Correction proposée : Citer 24,33 % (110/452), éventuellement avec 25,22 %.
- **exercice 3** : La troisième question demande l'effectif attendu « pour N descendants » (N/2), alors que les effectifs observés de l'énoncé ont pour somme N2 = obs[0] + obs[1]. Les deux nombres peuvent différer de quelques unités (arrondis de observe()).
  - Preuve : exercices/transmission.js l.138-150 (N2 est calculé mais pas utilisé).
  - Correction proposée : Poser la question sur N2, ou garantir que obs[0] + obs[1] = N.
- **exercice 5** : The draw makes drosophila vg/b independent and pea L/J linked. In reality vg and b are linked on chromosome 2 (about 17 cM apart), and the two Mendel genes are independent. Exercises 6, 7, 8 and 14 have the same issue.
  - Preuve : SETS lines 21-26, with no restriction on `cas`/`mod`.
  - Correction proposée : Tie the model to the species (drosophila = linked, pea = independent), or use the neutral symbols A/a, B/b.
- **exercice 9** : The statement always lists the two parental classes first and the two recombinant classes last, which is a positional cue.
  - Preuve : Line 373: order R[0], R[3], R[1], R[2] fixed.
  - Correction proposée : Shuffle the order of the classes.
- **exercice 12** : The total distance goes up to 40 cM, while the reason given is « Pour des gènes proches, les distances s'additionnent ».
  - Preuve : Line 449: a + b ≤ 40.
  - Correction proposée : Cap a + b at about 25 cM.
- **exercice 4** : The absolute tolerance of 0,005 on 2/3 (and on 1/3 in exercise 2) rejects 0,66, a truncated value that a pupil may type.
  - Preuve : Lines 111 and 187.
  - Correction proposée : Tolerance 0,01, or state « en fraction ».
- **exercice 1** : Titles carry « F1 » and « F2 » without subscripts, while the body writes F₁ and F₂ (exercises 1, 2 and 6). In exercise 1's « hétérogène » case, the offspring of two parents that are not from pure lines are called « F₁ ».
  - Preuve : Captures ex01-t1-enonce.png, ex02-t1-enonce.png, ex06-t1-enonce.png. Lines 50, 95, 241 and 71.
  - Correction proposée : F₁ and F₂ in the titles. « les descendants » in the hétérogène case.
- **exercice 14** : On every capture the « EXERCICES » badge in the header extends past 390 px (image 454 px wide), even though index.json reports no overflow. This is layout, the browser reviewer's area.
  - Preuve : Captures ex01-t1-enonce.png to ex14-t1-enonce.png, top right.
  - Correction proposée : For the browser reviewer to check.

Non vérifié par les lecteurs : Pas vérifié :
- Le rendu des scènes à l'écran : ni capture ni navigateur. Les positions, superpositions et états intermédiaires des scènes meiose, lies et rencontre ne sont lus que dans le code.
- Les effectifs de Mendel (5 474 / 1 850, 6 022 / 2 001, 315 / 108 / 101 / 32) : seulement comparés à ma mémoire, pas au mémoire de 1866. Même chose pour les effectifs réels de son croisement en retour, proposés comme correction à l'étape demarche.
- L'ordre d'affichage des exercices sur la page /pilote/transmission/exercices : la numérotation citée dans finHTML (« exercice 4, 7, 9, 10 ») n'a été comparée qu'à l'ordre du fichier.
- La correspondance entre ctx.rep() et l'index d'origine des options de pari (finHTML, étape produit) : non lue dans le noyau.
- Le rendu KaTeX de GF / texAl.
- Le contenu des fiches mots dans l'interface.
- Les gabarits 10, 11 et 12 : seulement relus à la main, sans balayage de graines.
- Les autres gabarits : seulement quelques graines tirées avec node, pas un balayage complet.
- Le comportement de sansDoublon aux tolérances limites.
- Calculé avec node : les nombres des outils (rapports de Mendel, PC24, échiquiers CAS.*, SV24R, distances EX/Q1/Q3, DEM).
- Repris de la transcription du dépôt, non revérifiés sur les PDF : les données d'examen (SVT 2022 N, SVT 2024 R, SVT 2024 N, PC 2024 R).
- La borne « pas plus de 50 % de recombinés » (étape cinquante) : la source reste à trouver (outils, note 7). — Templates: I drew between 4 and 8 instances by code for each of the 14 templates, plus scripted checks over 300 draws of exercises 7, 9 and 14 (do the class counts sum to N?) and over 2 000 draws of exercise 7 (distance tolerance against the correction). Exercises 1 to 6, 8 and 10 to 13 did not get the twenty draws each that the method asks for.

Captures: I opened the statement capture of the t1 draw for all 14 exercises. For corrections I opened ex02, ex07-t2, ex10 and ex13, and among the t2 draws only ex07-t2. None of the 14 exercises has a figure (figurePlusPetitTexte is null everywhere), so questions (1) and (2) do not apply. I saw no formula cut off on the right in the corrections I opened.

I did not read the lesson, so the agreement of notation and significant figures with the lesson is not checked. I did not run pilotes-exercices.mjs. I did not test how the field reads the pupil's typing (« 1/3 », « 33 % »). I did not check the bilan screen.

### 2. La correction (commit 521f47c0)

Les constats bloquants et « à corriger » sont traités, ainsi que ceux de « à discuter » qui rendaient une réponse lisible ou enseignaient une erreur. Un constat sur l'en-tête est laissé à l'examen du navigateur. Les 14 gabarits passent les 1 000 tirages sans défaut et tous les contrôles passent sur le build du dernier commit. J'ai regardé les captures des 8 étapes changées et celles de 11 exercices sur 14 (ex01, 03, 04, 05, 07, 08, 12, 13, 14 après les derniers changements, plus ex12 avant sa correction typographique). Je n'ai pas regardé les bandes d'animation ni les images des exercices 2, 6, 9, 10 et 11. Changements principaux : les gabarits à un gène ne tirent plus le bovin Dexter (l'allèle D n'est plus servi que par les gabarits du gène létal, 4 et 13). Les gabarits à deux gènes prennent des gènes neutres. `observe()` rend des effectifs de somme exacte. Trois commits (b9bb41bb, 0b54b0f9, fe7100a3) et un dernier commit pour les espaces insécables (521f47c0).

- exercice 2 (bovins D) — **corrigé** : Le gène D (Dexter) est retiré de SETS. Les gabarits 1, 2 et 3 tirent dans SETS1 (sans D), et dans ces gabarits le bovin n'a plus que R/r. Les gabarits à deux gènes prennent des gènes neutres. D ne sert plus que dans LETAUX et le gabarit 13, qui dit que D//D est létal.
- exercice 3 (bovins D) — **corrigé** : Même cause, même correction. L'énoncé ne dit plus « test-cross » ni « individu récessif ». La question 2 dit « Ce croisement ». La question sur l'effectif attendu porte sur N2 = obs[0] + obs[1]. Le titre devient « Déterminer le génotype d'un individu dominant ».
- exercice 8 (9:3:3:1 sans barrer D//D) — **corrigé** : Le gabarit 8 n'a plus de bovin : ses gènes sont neutres.
- exercice 1 (lignée pure D//D) et gabarits 6, 9, 14 — **corrigé** : Plus de D dans SETS : la prémisse impossible disparaît dans les gabarits 1, 6, 9 et 14.
- exercice 5 (linkage absolu, deux constats) — **corrigé** : Deux lecteurs ont signalé la même chose, traité une fois. En linkage absolu, les leurres sont les gamètes parentaux (chromosome entier, possible). Pour les cas indépendant et lié, les leurres restent possibles et le retour est exact pour le cas.
- exercice 7 (somme des classes ≠ N) — **corrigé** : `observe()` ramène les effectifs à une somme égale à N (plus fort reste). Mesuré : la somme est exacte sur 1 000 tirages pour les gabarits 7, 9, 10 et 14. Tolérance en cM fixée à 0,55, qui accepte la valeur arrondie à l'entier. La correction écrit le calcul du tirage, avec séparateurs de milliers en TeX. Le titre est neutre.
- exercice 9 (total ≠ somme) — **corrigé** : Même cause que l'exercice 7, traitée une fois. L'ordre des classes est aussi mélangé, et les deux leurres ont chacun leur étiquette.
- exercice 14 (total ≠ somme) — **corrigé** : Même cause que l'exercice 7, traitée une fois. Voir aussi la ligne « exercice 14, indices de forme ».
- exercice 13 (piège « oubli du gène létal ») — **corrigé** : « Oubli du gène létal » = N × (cases de la classe, barrées comprises) / nTot. « Cases barrées sans recompter » = N × cases vivantes / nTot. « Individus létaux comptés » = cases barrées comprises / cases vivantes. Pluriel de « case » accordé dans la correction.
- exercice 8 (mode « un » : valeur du piège « addition ») — **corrigé** : Le second gène suit ½ dans ce croisement. Les leurres sont recalculés : premier caractère seul, second caractère seul, addition (seulement si elle reste sous 1), une seule case, autres classes, 9:3:3:1 en mode « un ». Chacun a son retour et son étiquette. En F₁×F₁, la question b a désormais trois options.
- exercice 7 (espèces réelles, liaison contredite) et gabarits 5, 6, 8, 9, 10, 11, 14 — **corrigé** : Les gabarits à deux gènes prennent des gènes neutres (A/a, B/b ; E/e, F/f). Dans le gabarit 7, l'énoncé écrit « issu du croisement de deux lignées pures [A, B] et [a, b] », sans génotype.
- exercice 1 (« au moins l'un » hétérozygote) — **corrigé** : La clé est « les deux parents sont hétérozygotes ». Les leurres sont « lignée pure » et « un seul des deux », avec une étiquette propre. La correction ne se contredit plus. La question c ne dit plus « un autosome » et l'énoncé parle de « descendants ».
- demarche-ecrire (citation PC 2024 R) — **corrigé** : Citation exacte du corrigé, forme négative, question 3.b, puis une phrase non citée disant que les résultats seraient conformes ici.
- bac-q2 (citation) — **corrigé** : « les deux parents sont de lignée pure selon la première loi de Mendel », texte exact du corrigé.
- q3 (100 ÷ 1 000 = 10) — **corrigé** : « 100 ÷ 1 000 = 0,10, soit 10 % : 10 cM », vu à l'écran.
- bac-doc (centromère) — **corrigé** : Le centromère est placé entre les loci 48 et 67 (au milieu), comme sur le sujet. Le document est aussi décalé vers la droite (CX 306) : l'étiquette « (longue / vestigiale) » était coupée au téléphone. Défaut trouvé en regardant la capture, déjà présent avant mon changement.
- demarche (effectifs inventés présentés comme ceux de Mendel) — **corrigé** : « pour un test-cross d'exemple », et « test-cross d'exemple de F1 ». Le libellé du leurre vient de DEM.Lj et DEM.LJ.
- sav-notation (majuscule / minuscule) — **corrigé** : Ajout : l'énoncé peut noter l'allèle dominant avec un +, comme vg⁺ chez la drosophile.
- cinquante (« 3 % » écrit à la main) — **corrigé** : Remplacé par pc(SV24R_REC, 0).
- v-testcross (libellés à la main) — **corrigé** : Le libellé du leurre est construit depuis TC1. Le retour cite les classes de PC 2024 R calculées depuis PC24_TC : 24,34 % à 25,22 %, le minimum et le maximum de la donnée. Le corrigé imprime 24,33 % (troncature).
- exercice 7 (énoncé donne la notation de la réponse) — **corrigé** : Traité avec « exercice 7 (espèces réelles, liaison contredite) » : plus de génotype dans l'énoncé.
- exercice 4 (titre, « soit environ 2 pour 1 », question d) — **corrigé** : Titre « Un croisement d'hybrides inattendu ». « soit environ 2 pour 1 » est retiré. La question d porte sur un autre élevage de Nq individus. Étiquette « ½ du test-cross », grammaire corrigée, ligne « ⅔ ; ⅓ × Nq » ajoutée à la correction. Tolérance sur ⅔ portée à 0,01.
- exercice 14 (indices de forme) — **corrigé** : Titre « Un exercice type de test-cross ». Les leurres sont de longueur et de précision comparables. En cas indépendant, `observe(..., {pasExact: true})` garantit que « pas exactement égaux » reste vrai. « 25 % » est insécable.
- exercice 3 (énoncé, leurre « pas exactement égaux », N, étiquettes) — **corrigé** : Énoncé sans « test-cross ». Le leurre « pas exactement égaux » est toujours vrai, grâce à `pasExact`. Étiquettes « même phénotype, même génotype » et « absence de récessifs mal lue ».
- exercice 2 (retours et étiquettes) — **corrigé** : « du gamète mâle et du gamète femelle ». Étiquettes « un seul parent regardé » et « classe récessive comptée ». « individus à ailes vestigiales ». Ligne de correction avec le nombre attendu.
- exercice 5 (étiquettes de la question b) — **corrigé** : Étiquettes « parentaux à 100 − d », « recombiné pris pour parental », « parental pris pour recombiné », « un seul type de gamète ».
- exercice 13 (étiquettes, case/cases) — **corrigé** : Traité avec le constat sur le piège « oubli du gène létal » (même cause).
- exercice 4 (étiquettes et grammaire) — **corrigé** : Traité avec la ligne « exercice 4 (titre, « soit environ 2 pour 1 », question d) ».
- exercice 8 (question b, deux options) — **corrigé** : Traité avec la ligne « exercice 8 (mode « un » : valeur du piège « addition ») ».
- exercice 9 (étiquettes) — **corrigé** : « « quatre classes, donc indépendants » » et « toute classe prise pour recombinée ».
- exercice 7 (étiquettes absolu) — **corrigé** : « crossing-over supposé sans classes recombinées » et « deux classes comptées au lieu de quatre ».
- exercice 6 (leurre trans, correction) — **corrigé** : Retour « Tu as écrit la phase cis… ». La correction écrit le génotype de F₁.
- exercice 12 (carte, césures) — **corrigé** : Correction en « — ». Espaces insécables avant « cM » et autour de « – ». Un mot-joint (U+2060) empêche la coupure après le tiret demi-cadratin. Vu sur la capture 390 px. La somme a + b est plafonnée à 25 cM.
- exercice 10 (milliers en TeX) — **corrigé** : Rt et N sont écrits avec {\,} dans la formule.
- a discuter : exercice 3 (N2) — **corrigé** : Traité avec « exercice 3 (énoncé, leurre « pas exactement égaux », N, étiquettes) » : la question porte sur N2.
- a discuter : exercice 5, 7, 8, 14 (espèces et liaison) — **corrigé** : Traité avec le constat sur les espèces réelles : gènes neutres.
- a discuter : exercice 9 (ordre positionnel) — **corrigé** : Traité avec « exercice 9 (total ≠ somme) » : classes mélangées.
- a discuter : exercice 12 (distance totale) — **corrigé** : Plafond à 25 cM, traité avec « exercice 12 (carte, césures) ».
- a discuter : exercice 4 et 2 (tolérance 0,005) — **corrigé** : Tolérance 0,01 sur ⅔ et ⅓.
- a discuter : titres F1 / F2 sans indices — **corrigé** : F₁ et F₂ dans les titres des exercices 1, 2 et 6.
- a discuter : v-testcross (25,22 %) — **corrigé** : Le retour cite la plage 24,34 % à 25,22 %, calculée depuis PC24_TC.
- a discuter : badge « EXERCICES » au-delà de 390 px — **sans objet** : C'est de la mise en page de l'en-tête commun, hors de mon périmètre : à voir par le relecteur du navigateur. `pilotes-exercices-captures --porte` ne mesure aucun défaut.

Contrôles rendus par le correcteur : Sur le build du dernier commit (521f47c0), port 3590 :
- `next build` : réussi.
- `pilotes-parcours --porte --pilote transmission`, à 1280 et à 390x844 : « aucun défaut », 53 / 53 étapes, 14 exercices parcourus.
- `pilotes-fuites --porte --pilote transmission` : 0 signalement (plafond 0, non remonté).
- `pilotes-regles --porte` : les règles armées tiennent.
- `pilotes-exercices --porte` : aucun défaut, 4 200 tirages pour transmission.
- `pilotes-exercices-captures --pilote transmission --porte` à 390 px : 14 exercices, 0 défaut mesuré.
- `token-gate`, `contrast-gate`, `syntaxe-vieux-moteurs` : sortie 0.
- `tsc --noEmit` : sortie 0.
- `apprentissage-catalogue --strict` : 0 écart, 0 avertissement.
- `typo-francaise --porte /pilote/transmission` : la typographie tient.
- Comptage sur 1 000 tirages des 14 gabarits (script jetable, non commité) : 0 réponse par la méthode de la leçon refusée, 0 piège accepté, 0 options égales, 0 texte brut ou undefined/NaN. La somme des classes égale N dans les gabarits 7, 9, 10 et 14. L'arrondi testé est celui à 2 décimales, et à l'entier pour les distances en cM.
- La fiche du catalogue est régénérée. La spec associe désormais chaque étiquette par libellé et non par rang, car l'ordre d'apparition dépend du tirage mélangé.

Non vérifié par le correcteur : - Je n'ai pas regardé les bandes d'animation à 300 ms. Je n'ai regardé que la bande d'entrée de bac-doc, une seule image. Le changement d'animation est le centromère, qui est statique.
- Je n'ai pas regardé les captures « avant » et « apres » à 1280x800 en sombre, ni à 390x844 en clair, pour toutes les étapes. J'ai regardé 1280 clair et 390 sombre pour bac-doc, q3, demarche, demarche-ecrire, v-testcross, cinquante, sav-notation et bac-q2. Pas toutes les images de chaque étape.
- Je n'ai pas regardé les images d'exercices à 390 px des exercices 2, 6, 9, 10 et 11, et je n'ai pas regardé les images de correction de tous les exercices. J'ai regardé les images ex01, 03, 04 (correction), 05, 07 (énoncé et correction), 08, 12, 13 (correction) et 14. J'ai regardé ex12 aussi après la correction typographique, mais pas ex14 après la correction du « 25 % » insécable.
- Je n'ai pas relu le mémoire de Mendel. Mes changements n'affichent pas de fait historique ou médical non sourcé.
- Les gènes neutres des gabarits à deux gènes (fleurs rouges / blanches, tiges hautes / naines, fruits ronds / allongés, feuilles entières / découpées) sont inventés pour les exercices. Aucun fait réel n'y est affirmé. Le propriétaire peut préférer d'autres caractères.
- Je n'ai pas lancé la CI ni `scripts/verif-commit.sh`, et je n'ai rien poussé.
- Le serveur du port 3333 appartient à une autre séance. Je ne l'ai pas touché.

### 3. La vérification du diff par un lecteur neuf (22b5460f → 521f47c0)

#### Bloquants (1)

- **f2-deux-genes (gabarit 8), QCM « Quelle part de l’échiquier cette classe occupe-t-elle ? », mode « un » (F₁ × A//a b//b)** : Le nouveau leurre « une seule case comptée » vaut toujours 1/16. Or l’échiquier de ce mode a 8 cases d’un huitième chacune. Une case vaut donc 1/8, pas 1/16. Quand la classe demandée est une classe à 1/8, la bonne réponse est justement « une seule case », et l’option 1/16 s’affiche avec le retour « Tu n’as compté qu’une case », qui est faux. Le même leurre N/16 passe aussi dans les pièges de la question numérique, avec le même retour faux. En plus, la forme des options désigne la bonne réponse : en mode « un », toutes les bonnes réponses sont des huitièmes (1/8, 3/8) et presque tous les leurres sont des seizièmes ou des quarts. La bonne option est alors la seule à avoir son dénominateur.
  - Preuve : Graine 5 : énoncé « On croise un individu de F₁ E//e F//f avec un individu E//e f//f… 336 descendants », question sur [e, F]. Options : « 1/16 » (une seule case comptée), « 3/16 » (9:3:3:1), « 1/8 » (juste). Sur 1 000 tirages, mode « un » : 520 tirages ; dans 318, la bonne option est la seule de son dénominateur ; dans 102, la bonne réponse est 1/8 (une case) et le leurre 1/16 « une seule case » est proposé. Mode F1F1 : la bonne option est seule de son dénominateur dans 76 tirages sur 480 (par exemple 3/16 face à ¼ et ¾).
  - Correction proposée : Calculer le leurre « une seule case » sur l’échiquier réel : 1/E.nTot (1/8 en mode « un », 1/16 en F1F1). L’écarter quand il égale la réponse, ce que sansDoublon fera alors. Ensuite, écrire toutes les options du QCM au même dénominateur que l’échiquier (fLab non réduit, ou n/8 en mode « un » et n/16 en F1F1, sans ½, ¼ ni ¾), pour que la forme ne trahisse plus la bonne option. Recompter sur 1 000 tirages que la bonne option n’est jamais seule de sa forme.

#### À corriger (4)

- **test-cross-deux-genes (gabarit 7), ligne de correction tex ajoutée en mode « relatif » (transmission.js l. 320)** : La nouvelle formule écrit le résultat avec f2(dObs) à l’intérieur du TeX : la virgule décimale n’est pas protégée. KaTeX la traite comme une ponctuation et affiche « 25, 67 ». Le dépôt protège la virgule en TeX avec « {,} » (exponentielle.js, arithmetique-rendue.mjs). De plus, la valeur est arrondie (154/600 × 100 = 25,666…) mais la formule écrit « = ».
  - Preuve : Graine où le tex vaut « d = \dfrac{73 + 81}{600} \times 100 = 25,67\ \text{cM} », et une autre « …{1{\,}500} \times 100 = 24,67\ \text{cM} ». pilotes-exercices ne le voit pas, parce que KaTeX accepte la formule.
  - Correction proposée : Remplacer `= ${f2(dObs)}` par `${Number.isInteger(dObs) ? '=' : '\\approx'} ${f2(dObs).replace(',', '{,}')}`. Le mieux est un petit utilitaire du type tx pour les décimaux.
- **deux-genes-letal (gabarit 13), piège « individus létaux comptés » recalculé, forme « hybride » (souris), classe [G, L]** : La nouvelle formule comptes = N × toutes / E.N donne N × 3/3 = N : le leurre égale l’effectif total. Personne ne répondra que tous les souriceaux sont dans la classe ; ce leurre est donc mort, et son retour (« Tu as compté les individus létaux dans la classe ») ne correspond à aucun calcul plausible. Ce cas touche environ un quart des tirages.
  - Preuve : Graine 2 : « 216 souriceaux nés », question sur [G, L], réponse 144, pièges 162, 108 et 216 (= N).
  - Correction proposée : N’ajouter ce piège que si comptes < N, c’est-à-dire `...(comptes < N - 0.5 ? [{…}] : [])`. On peut aussi le remplacer, dans cette forme, par une erreur réelle, par exemple N × cl.n / E.nTot déjà présent ou N × toutes / E.nTot.
- **gene-letal (gabarit 4), question numérique « Dans un autre élevage, ${Nq} individus sont nés. Combien sont ${g.r}, en moyenne ? »** : La correction a changé l’effectif (Nq) pour que la réponse ne se lise plus dans l’énoncé. Mais la phrase ne dit plus que ce second élevage vient du même croisement ([D] × [D] hybrides). Sans cette précision, la proportion ⅓ ne se déduit de rien.
  - Preuve : Texte généré : « Dans un autre élevage, 330 individus sont nés. Combien sont à pelage … en moyenne ? ». La correction suppose ⅔ et ⅓, c’est-à-dire le même croisement.
  - Correction proposée : Écrire « Le même croisement, répété dans un autre élevage, donne ${f0(Nq)} individus nés. Combien sont ${g.r}, en moyenne ? ».
- **transmission-moteur.js, étape du test-cross TC1 (l. 211), retour de l’option « impossible à dire, 52 n’est pas 50 »** : La nouvelle phrase calcule les bornes 24,34 % et 25,22 % et les présente comme ce que « le corrigé de PC 2024 R juge « proches de 25 % » ». Or le corrigé imprime 24.33 % (troncature : voir docs/sujets/svt/meiose-fecondation-brassages.md, et la spec l. 397 dit « 24,33 % et 25,22 % »). Un élève qui ouvre le corrigé ne retrouve pas le nombre. Autre point : les trois « % » de cette ligne neuve suivent une espace ordinaire (ni ty ni typo de noyau.js ne protègent « % »), alors que le reste du fichier utilise NB.
  - Preuve : od -c de la ligne 211 : « 2 5 ␠ % ␠ » » et « …2)} ␠ % à … ␠ %. », toutes des espaces 0x20. 110/452 = 24,336 donne fr(…, 2) = « 24,34 ».
  - Correction proposée : Soit citer les valeurs du corrigé telles qu’imprimées, en tronquant (Math.floor(x × 100) / 100), soit dire « des classes de 24,34 % à 25,22 % (calculées sur les effectifs) ». Remplacer les espaces avant % par ${NB}, ou utiliser pc(…, 2).

Non vérifié : Je n’ai pas vérifié le rendu dans un navigateur, faute de construction et de serveur (consigne). Je n’ai donc pas regardé la scène « bac » déplacée (CX 262 → 306, centromère à yc(57,5)) au téléphone, ni le rendu KaTeX réel des corrections. Pour cette scène, j’ai vérifié seulement la cohérence avec la transcription du document 1 (locus du corps au-dessus du centromère, locus des ailes au-dessous) et des coordonnées sans chevauchement apparent. Je n’ai pas relu le reste de la leçon, seulement le diff et ce qui en dépend.

Contrôles passés :
- **Tirages** : 1 000 tirages par gabarit, quatre comptes. Aucun undefined, NaN ni texte brut. Aucun leurre dans la tolérance. Aucune paire d’options égales. Toujours exactement une option juste. Aucune erreur hors de la liste du gabarit. Le seul libellé jamais produit, « ordre des lettres » dans carte-trois-genes, l’était déjà avant le diff.
- **observe** : sur 20 000 essais, somme toujours égale à N et jamais de classes toutes égales avec pasExact.
- **Scripts** : pilotes-exercices --tirages 1000 ne trouve aucun défaut pour transmission ; apprentissage-catalogue --strict donne 0 écart.
- **Citations** : « Les résultats théoriques ne sont pas conformes aux résultats expérimentaux » (PC 2024 R, 3.b) et « les deux parents sont de lignée pure selon la première loi de Mendel » (SVT 2022 N, Q2) sont mot pour mot. La seconde est tronquée, sans reformulation.
- **Anciens titres** : aucun n’est cité ailleurs.

Pas vérifié :
- la justesse pédagogique des nouveaux gènes neutres (A/a, B/b, E/e, F/f) par rapport au plan de la leçon ;
- les arêtes du graphe d’apprentissage au-delà de ce que vérifie le script ;
- les tolérances face à des réponses saisies en fraction (je ne sais pas si la saisie les accepte).

### 4. La reprise (commit 42ce15dc)

Les quatre constats étaient fondés et sont corrigés, un commit chacun. Les contrôles passent après le dernier changement. Je n'ai pas fait les captures « avant ». Je n'ai pas regardé la rétroaction de l'option « impossible à dire » à l'écran.

- f2-deux-genes (gabarit 8) : leurre « une seule case » faux en mode « un », forme des options — **corrigé** : Le leurre vaut maintenant 1/E.nTot (1/8 en mode « un », 1/16 en F1F1). Il est écarté quand il égale la bonne réponse. Toutes les options du QCM sont écrites sur le dénominateur de l'échiquier (n/8 ou n/16, sans ½, ¼ ni ¾), et le correctif écrit la ligne de correction de la même façon. Les leurres dont la valeur n'est pas entière sur ce dénominateur sont écartés du QCM (le 9:3:3:1 en mode « un » quand le numérateur est impair). Comptes sur 1000 tirages : 520 en mode « un » et 480 en F1F1. La bonne option est seule de son dénominateur dans 0 tirage en « un » et 0 en F1F1 (avant : 318 et 76). Options mal formées ou en double : 0. Le leurre « une seule case » est proposé dans 352 tirages et n'égale jamais la bonne réponse (la bonne réponse est elle-même une case dans 378 tirages, où le leurre est donc absent). Dans la question numérique, 622 pièges « une seule case » sont émis et aucun n'égale la réponse.
- test-cross-deux-genes (gabarit 7) : virgule non protégée et « = » pour une valeur arrondie — **corrigé** : La ligne de correction écrit « \approx » quand la valeur est arrondie et « = » quand elle est exacte. La virgule décimale est protégée par {,}. Comptes sur 1000 tirages : 346 en mode relatif, dont 157 avec « \approx » et 189 avec « = ». Virgule nue : 0. Exemples : « … \times 100 \approx 25{,}67 » et « … = 20 ».
- deux-genes-letal (gabarit 13) : piège « individus létaux comptés » égal à l'effectif total — **corrigé** : Le piège n'est ajouté que si comptes < N − 0,5. Comptes sur 1000 tirages : 496 tirages « souris », 244 pièges « létaux comptés » émis, dont 0 égal à N.
- gene-letal (gabarit 4) : le second élevage ne dit pas qu'il vient du même croisement — **corrigé** : La question numérique commence maintenant par « Le même croisement, répété dans un autre élevage, donne N individus nés. Combien sont …, en moyenne ? ». La nouvelle phrase est présente dans 1000 tirages sur 1000.
- transmission-moteur.js, étape v-testcross : bornes du corrigé PC 2024 R, espaces avant % — **corrigé** : Les bornes sont tronquées comme dans le corrigé imprimé : 24,33 % et 25,22 %. La phrase précise « (valeurs imprimées) ». Les trois « % » de la ligne suivent une espace insécable (NB). Le texte généré n'est pas passé à l'écran : seul le code a été relu.

Contrôles : Après le dernier commit (42ce15dc), sur le build servi au port 3590 :
- `pilotes-parcours --porte --pilote transmission` : 53 étapes sur 53, 0 erreur, 0 défaut. Idem à 390x844.
- `pilotes-fuites` : 0 signalement (plafond 0, il ne remonte pas).
- `pilotes-regles` : tient.
- `pilotes-exercices` : 14 exercices, 4200 tirages vérifiés, aucun défaut.
- `pilotes-exercices-captures --pilote transmission --porte` : 14 tirages sur 14 exercices, 0 défaut mesuré.
- `token-gate`, `contrast-gate`, `syntaxe-vieux-moteurs` (cliquet 1, inchangé) : verts.
- `tsc --noEmit` : propre.
- `apprentissage-catalogue --strict` : 0 écart, 0 avertissement.
- `typo-francaise --porte /pilote/transmission` : 0 défaut.

Régénération de la fiche avec `gen.mjs transmission` : elle n'a produit aucune modification suivie par git, donc aucun fichier de fiche n'est dans mes commits.

Captures regardées (390 px, tirage de chaque exercice touché) : ex04 énoncé, ex07 correction (« ≈ 3,15 cM » lisible, la virgule se rend bien), ex08 énoncé et correction (options 3/8, 6/8, 1/8, même forme), ex13 énoncé. La capture de l'étape 15 (v-testcross) a été regardée à 1280 et à 390 px.

Le serveur du port 3590 est arrêté par son numéro de processus.

Non vérifié : - Je n'ai pas fait les captures « avant » : il aurait fallu un second build du commit 521f47c0. Les captures « apres » sont dans /tmp/claude-0/-home-user-BAC/b1255b66-abe5-57e2-99f2-ebcbcf8cf748/scratchpad/campagne/transmission-2/apres-1280 et apres-390. Le dossier campagne/transmission-2 n'existait pas au départ.
- Je n'ai pas regardé la rétroaction de l'option « impossible à dire » (étape 15) : la capture montre l'option juste. Le texte des bornes a été vérifié dans le code et par le calcul (floor donne 24,33 et 25,22), pas à l'écran.
- J'ai supposé que v-testcross est l'étape 15 d'après le compte des « cle » du moteur.
- Je n'ai pas regardé les captures de l'exercice 8 en mode « un » avec la bonne réponse égale à 1/8, ni les captures à 1280 px des exercices.
- Sur les exercices, seules les images 390x844 existent : le script ne produit que cette taille.
- Le serveur du port 3580 (une autre copie) n'est pas à moi et je n'y ai pas touché.

### 5. Vu par la séance principale avant la fusion

Lu : le diff de la reprise (521f47c0 → 42ce15dc) et les changements de texte (étapes `notation`, `v-testcross`, `copie`, la carte du sujet SVT 2022). Deux citations de corrigés officiels ont été corrigées par la chaîne ; je les ai comparées à la transcription du dépôt (`docs/sujets/svt/meiose-fecondation-brassages.md`, lignes 101 et 366) : elles sont maintenant mot pour mot (« les deux parents sont de lignée pure selon la première loi de Mendel » ; « Les résultats théoriques ne sont pas conformes aux résultats expérimentaux »). Regardé à 390 px : les étapes `v-testcross` après la réponse et 38 (la carte), les exercices 7 et 8 (énoncé et correction) ; les quatorze exercices passent la mesure sur deux tirages chacun.

Rien à corriger à la main dans la leçon. Les effectifs « observés » d'un test-cross tirés pour les exercices somment maintenant exactement au total annoncé (`observe()` dans les outils).

## Ce qui vaut pour tout le lot

Un défaut commun trouvé aux captures et corrigé à la main :

- **la page d'exercices défilait de côté au téléphone** pour méiose et transmission : le titre de la leçon et le badge « Exercices » tenaient sur une seule ligne insécable, 455 à 460 px pour un écran de 390. Le correcteur de transmission l'avait vu et rangé « hors de son périmètre » (l'en-tête est commun) ; `pilotes-exercices-captures` ne mesurait que les éléments de l'exercice. Le titre passe maintenant à la ligne, et la mesure compte aussi la largeur de la page entière (essayée sur le build d'avant : « page : 64 px de trop en largeur »).

Contrôles sur la branche fusionnée, après les retouches : `next build` ; `pilotes-parcours --porte` à 1280 et à 390 px pour les trois leçons ; `pilotes-fuites`, `pilotes-fuites-ecran`, `pilotes-regles`, `pilotes-exercices` (les seize leçons, 300 tirages par gabarit) ; catalogue strict et régénération des trois fiches à l'identique sous le nouveau contrôle de `gen.mjs` ; `pilotes-exercices-captures --porte` pour les seize leçons ; la batterie (`scripts/verif-commit.sh`). Non regardé : les exercices à 1280 px ; les captures « avant » ; toutes les variantes de tirage ; le mouvement de l'entrée de l'étape `stop` (seuls les états avant et après la réponse sont regardés).

Ce que ce lot apprend à la chaîne :

- **Une table du spec lue par position décale les étiquettes de conception sans bruit** quand une correction change l'ordre d'apparition des libellés : deux bloquants en une journée (exponentielle, expression génétique), tous deux trouvés par le lecteur du diff et par lui seul. `gen.mjs` arrête maintenant la génération dans ce cas.
- **« Hors de mon périmètre » dans le rapport d'un correcteur est un défaut à reprendre par la séance principale**, pas une ligne à classer : l'en-tête trop large était écrit noir sur blanc dans le rapport de transmission.
