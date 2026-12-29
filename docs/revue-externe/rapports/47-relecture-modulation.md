# Relecture de la leçon modulation (tour 1, commit e10eaed)

Rapport enregistré tel quel (texte des relecteurs, en anglais ou en français selon l'auteur du point ; les
preuves renvoient à des fichiers de /tmp de la séance de relecture). Trois listes : bloquants, à corriger,
à discuter ; puis ce qui n'a pas été vérifié.

## Bloquants

### 1. rc-condition : l'étape d'avant donne la réponse
- **Défaut** : À `rc-glisse`, la note sous le curseur (modulation-moteur.js l. 564-565) écrit « τ plus court que T_p : u_C suit la porteuse », « τ aussi long que T_s : u_C rate les creux », « τ entre T_p et T_s : regarde comment u_C suit l'enveloppe ». Une fois les trois réglages vus, elle ajoute en gras : « τ trop petit : u_C suit la porteuse. τ trop grand : u_C rate les creux. Entre les deux, u_C suit l'enveloppe. » L'étape suivante `rc-condition` (l. 372-379) demande « Une détection de bonne qualité demande : » et la bonne option est « T_p ≪ τ < T_s ». En plus, le sous-titre de la scène affiche « T_p = 0,125 ms · T_s = 2,5 ms » et la légende « τ = RC = 0,50 ms ». La condition est écrite à l'écran avant qu'on la demande.
- **Correction** : Ne garder dans la note de `rc-glisse` que la mesure (R, τ) et ce que fait la courbe, sans la comparer à T_p et T_s ; la règle « entre les deux » ne doit apparaître qu'après la réponse à `rc-condition`.
- **Preuve** : /tmp/lecon-modulation/captures-1280/31-rc-glisse-fin.png ; /tmp/lecon-modulation/relecture/moi/shots/1280-31-rc-glisse-cran1.png ; /tmp/lecon-modulation/captures-1280/32-rc-condition-avant.png

### 2. exercice 3 : F_p demandée en kHz, attendue en Hz
- **Défaut** : In both forms (the 2021 N form and the u_s screen form), the question asks for F_p « en kilohertz » with unit kHz, but the expected answer is FpH, which is in hertz. A student who types the right value in kHz is marked wrong, and the correction prints « F_p = 6000 kHz » for a 6 kHz carrier.
- **Correction** : Use FpH/1e3 as the answer to the kHz questions and in the corrections (`F_p=${nb(FpH/1e3,2)} kHz`). Shift the F_p pièges into kHz (fsH/1e3, FpH/2e3, …). In the f_s question, set the porteuse decoy to FpH (in Hz). Add a check to the verifier that compares the scale of the answer with the unit.
- **Preuve** : web/src/components/pilote/exercices/modulation.js l.220 `FpH = 1000 / dtp` (dtp in ms, so FpH is in Hz), l.249 `FpH = (ratio * 1000) / Tsms` (also Hz) ; l.227 and l.259 `nombre("…F_p… en kilohertz ?", FpH, LU, "kHz", …)`. node, seed 1 : reponse 6000, unite kHz, correction « F_p=6000 kHz » (T_s = 2 ms, 12 oscillations per period, so F_p = 6 kHz). Seed 7 (2021 form) : T_p = 0,25 ms, reponse 4000 « kHz ». In the f_s question the « porteuse » decoy `FpH * 1000` (4 000 000 Hz) is also wrong by a factor 1000.

### 3. exercice 2 : surmodulée et porteuse lente à la fois
- **Défaut** : When the draw is both surmodulated (sur) and has a slow carrier (lent), the right answer is « surmodulée », but the decoy « de mauvaise qualité : la porteuse n'est pas assez rapide devant le message » is also true. Its feedback states the opposite : « Ici F_p/f_s=5 : la porteuse est très rapide devant le message ». This happens in about 4 % of draws (128 out of 3000).
- **Correction** : Forbid sur && lent in `tire` (one defect per draw). Otherwise, offer an option « surmodulée et porteuse trop lente » and write each decoy's feedback from the values actually drawn (ratio < 10 means the carrier is too slow).
- **Preuve** : l.161-162 : `sur = h.r() < 0.25` and `lent = h.r() < 0.25` are drawn independently, so ratio is 2 to 5. l.199 : the feedback of the « mauvaise qualité » decoy does not depend on ratio. node, seeds 14 and 43 : right answer « surmodulée », decoy feedback « Ici $F_p/f_s=5$ : la porteuse est très rapide devant le message ».

### 4. exercice 4 : raies à fréquence négative
- **Défaut** : The `tire` condition `Fp / fs >= 10 && Fp - fs !== fs` only checks values drawn outside the callback, so it never draws again. Draws with F_p/f_s < 10 are kept, and so are draws with F_p < f_s. The spectrum marked right then shows a line at a negative frequency, which is physically impossible, presented as the spectrum of a normal AM voltage.
- **Correction** : Draw Fp and fs inside the `tire` function, or draw fs from a list filtered by Fp/fs ≥ 10. Check that Fp − 3fs > 0 for the axis of the reverse form.
- **Preuve** : l.296-297 : Fp and fs are drawn before `tire`, and the callback only reads x.A and x.mm. node : 58 out of 3000 draws contain a negative line. Seed 75 : F_p = 4 kHz, f_s = 4,5 kHz, right answer « raies à −0,5, 4 et 8,5 kHz ». By count, 10 of the 42 (F_p, f_s) pairs have F_p/f_s < 10 (e.g. 4 kHz / 2 kHz, where the lower line falls at f_s).

### 5. exercice 3 : chaque question F_p attend une valeur 1000 fois trop grande
- **Défaut** : Every F_p question (both forms) expects a value 1000 times too large. The code computes F_p in hertz and then asks for it in kilohertz. The correction then states, for example, F_p = 6000 kHz.
- **Correction** : Compute F_p in kHz : `FpH = ratio / Tsms` (line 249) and `FpH = 1 / dtp` (line 220). Recompute the dependent decoys : in the f_s question, the carrier-taken-for-message decoy becomes `FpH * 1000` in Hz, which is correct once FpH is in kHz. In the F_p question, the message-taken-for-carrier decoy becomes `fsH / 1000`. Check the correction lines 239, 268 and 276.
- **Preuve** : Line 249 : `FpH = (ratio * 1000) / Tsms` with Tsms in ms gives Hz. Line 220 : `FpH = 1000 / dtp` with dtp in ms gives Hz. Both are asked "en kilohertz" (lines 227 and 259). Seed 1 (output screen) : T_s = 10 div × 0.2 ms = 2 ms, 12 oscillations, so F_p = 12/2 ms = 6 kHz, but rep = 6000 and the correction says "F_p=6000 kHz". Seed 7 (form 2021 N) : 20 oscillations over 10 div × 0.5 ms, so T_p = 0.25 ms and F_p = 4 kHz, but rep = 4000. Same on seeds 2 to 10 (1500, 4800, 4000, 2500, 24000, 1200, 600, 2000). The "porteuse et message échangées" decoys (`FpH * 1000`) and the `FpH * base` decoys are off by the same factor.

### 6. exercice 2 : doublon du point 3
- **Défaut** : When the draw is both overmodulated (`sur`) and has a slow carrier (`lent`), the expected answer is "surmodulée". The decoy "de mauvaise qualité : la porteuse n'est pas assez rapide devant le message" is then also true. Its feedback states the opposite of what is printed in the same sentence.
- **Correction** : Forbid `sur && lent` in the `tire` at line 164 (add the condition `!(x.sur && x.lent)`). Otherwise, when both hold, drop the "mauvaise qualité" option and offer another decoy.
- **Preuve** : Seed 14 : F_p = 10 kHz, f_s = 2 kHz (ratio 5), U_0 = 2 V, S_m = 3 V, m = 1.5. Decoy feedback : "Ici $F_p/f_s=5$ : la porteuse est très rapide devant le message." Same on seed 43. Lines 194 to 200 : `rep` gives priority to `sourcem`, and the "mauvaise qualité" decoy is kept with a fixed feedback. By construction this happens on about 1 draw in 16 (sur 0.25 × lent 0.25).

## À corriger

### 1. q3 : indices et exposants plus gros que le texte
- **Défaut** : Dans toutes les scènes, les indices et les exposants s'affichent plus gros que le texte de base. modulation.css ne donne aucune taille de police aux classes .rl-s/.rl-l/.rl-g/.rl-t : dipole-rl.css les fixe aux l. 42-44, la feuille de cette leçon ne le fait pas. Or `lab` (modulation-outils.js l. 215-219) donne aux indices 0,7 × fs en unités du SVG. Résultat : les copies du bilan, qui sont l'objet des questions q1 à q4 (modulation-scenes-c.js l. 16-17), sont déformées. Exemples : « C = 1/(4π²L f_p) = 2,0 × 10⁻⁵ F » avec un « p » et un « −5 » énormes et un « ² » minuscule, alors que q3 porte justement sur une puissance manquante ; « U_max » avec un « max » plus grand que « = 4,5 V » (q1) ; « 10⁸ m·s⁻¹ » avec des exposants géants (fin) ; « Pourquoi U₀ ? » (role-U0) ; « On baisse U₀ » (surmod-pari). Les numéros 1 à 6 de la fin (rl-g) ne sortent ni gros ni gras.
- **Correction** : Ajouter à modulation.css les tailles .rl-s/.rl-l/.rl-g/.rl-t (et leur version téléphone) comme dans dipole-rl.css, puis revoir les copies q1 à q4 et la fin.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/q3-zoom.png ; /tmp/lecon-modulation/captures-1280/42-q1-avant.png ; /tmp/lecon-modulation/captures-1280/46-fin-entree.png ; /tmp/lecon-modulation/captures-1280/13-role-U0-avant.png

### 2. etages : circuit ouvert et étiquette barrée
- **Défaut** : Le schéma du récepteur dessine un circuit ouvert, et une étiquette ne se lit pas. Le fil qui descend du nœud s'arrête en y = 420 et la résistance R₀ commence en y = 450 : R₀ n'est reliée à rien (modulation-scenes-a.js l. 158). L'étiquette « C » du condensateur variable est posée en x = 304, sur le bord pointillé de l'étage X (x = 310), et le trait la barre (l. 149).
- **Correction** : Prolonger le fil jusqu'au haut de la résistance (ou recentrer `resis`) et sortir l'étiquette « C » de l'encadré.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/etages-zoom.png ; /tmp/lecon-modulation/captures-1280/34-etages-avant.png

### 3. bac2-c1 : même défaut sur la figure 4 du sujet 2025
- **Défaut** : Même défaut sur la figure 4 du sujet 2025, aux étapes bac2-role, bac2-c1 et bac2-rc. La résistance variable R n'est pas reliée au nœud B : le fil s'arrête en y = 420 et la résistance commence en y = 450 (modulation-scenes-a.js l. 167). À bac2-c1, la question porte sur la capacité C, et son étiquette est barrée par le pointillé rouge de l'étage 1 encadré : on lit « ⊙ ». À 1280×800, la troisième option (ici la bonne, 4,8 × 10⁻¹⁰ F) est cachée sous le fondu au-dessus des boutons : il faut faire défiler le panneau pour la voir.
- **Correction** : Relier R au nœud B, sortir « C » de l'encadré, et resserrer la citation ou l'encadré pour que les trois options tiennent à l'écran à 1280×800.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/bac2-R-zoom.png ; /tmp/lecon-modulation/relecture/moi/shots/1280-40-bac2-c1-entree.png

### 4. rc-glisse : état de départ interpolé
- **Défaut** : À l'entrée, R glisse depuis les 25 kΩ de rc-pari : la scène affiche « R = 23 kΩ », « τ = RC = 2,3 ms », puis « 11 kΩ / 1,1 ms », alors que le curseur et la note disent déjà « R = 10 kΩ ; τ = 1,0 ms ». Ni 23 ni 11 kΩ ne sont des crans (CRANS_R, modulation-outils.js l. 143).
- **Correction** : Poser R = 10 kΩ sans tween à l'entrée de l'étape.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/rcglisse-entree-bande.png ; /tmp/lecon-modulation/relecture/moi/shots/1280-31-rc-glisse-t0.png

### 5. rc-glisse : l'écran contredit la règle enseignée
- **Défaut** : Le curseur démarre au cran 10 kΩ (value="3", modulation-moteur.js l. 559), soit τ = 1,0 ms. La note le classe « τ entre T_p et T_s » (l. 564), et la conclusion en gras dit « Entre les deux, u_C suit l'enveloppe ». Pourtant, à ce cran, la courbe u_C reste nettement au-dessus de l'enveloppe pendant toute la descente : elle rate les creux. Les crans 1 à 3 valident tous l'exigence « un cran du milieu » (l. 494) : un élève peut ne voir que ce cran-là.
- **Correction** : Faire démarrer le curseur et exiger le cran du milieu sur 5 kΩ (I_CRAN_CONT), ou dire à 10 kΩ que u_C commence déjà à décrocher dans la descente.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/shots/1280-31-rc-glisse-cran3.png ; /tmp/lecon-modulation/captures-1280/31-rc-glisse-entree.png

### 6. rappel : la question n'est pas posée
- **Défaut** : Le texte donne F_p, f_s, U₀ et S_m, l'en-tête dit seulement « Vérifie » (modulation-moteur.js l. 267-272), puis viennent les options « m = 0,50 ; 2,0 kHz », etc. Rien ne dit que la seconde grandeur est la fréquence de l'enveloppe : l'élève doit deviner ce qu'on lui demande. sav-f et sav-lc ont le même « Vérifie » sans question, mais là l'unité suffit à la deviner.
- **Correction** : Écrire la question, par exemple « Le taux de modulation, et la fréquence à laquelle se répète l'enveloppe : ».
- **Preuve** : /tmp/lecon-modulation/captures-1280/19-rappel-avant.png

### 7. entrees : cote S_m sur la courbe
- **Défaut** : À la révélation, la cote « S_m = 3,0 V » est posée sur la descente de la sinusoïde, et la courbe traverse « 3,0 » (modulation-scenes-b.js l. 294, étiquette en X(T_s) + 16).
- **Correction** : Placer l'étiquette de S_m de l'autre côté de la flèche, ou avec un halo de fond.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/entrees-cotes-zoom.png ; /tmp/lecon-modulation/relecture/moi/shots/1280-15-entrees-faux2.png

### 8. q3 : texte illisible au téléphone
- **Défaut** : Au téléphone (390×844), le texte des scènes est illisible. Les copies du bilan font environ 7 px de haut : « C = 1/(4π²L f_p) = 2,0 × 10⁻⁵ F », c'est-à-dire ce que la question demande de corriger. Dans les schémas du récepteur (etages, bac2-rc), les étiquettes font 6 à 8 px et les indices de C₀, R₀, C₃, R₂ quelques pixels. Le sous-titre du multiplieur fait environ 8 px.
- **Correction** : Au téléphone, grossir les textes de la scène quiz et des schémas (ou recopier la copie dans le panneau).
- **Preuve** : /tmp/lecon-modulation/relecture/moi/shots/390-44-q3-entree.png ; /tmp/lecon-modulation/relecture/moi/etages390.png ; /tmp/lecon-modulation/relecture/moi/shots/390-41-bac2-rc-entree.png ; /tmp/lecon-modulation/relecture/moi/mult390.png

### 9. q2 : leurre qui contredit sa prémisse
- **Défaut** : The decoy « la période : 5 divisions font une demi-période, f_s = 2,0 kHz » contradicts its own premise. If 5 divisions were half a period, T_s would be 10 × 0,2 ms = 2 ms and f_s = 0,5 kHz, not 2,0 kHz.
- **Correction** : Either keep 2,0 kHz with the wording « 2,5 divisions prises pour la période », or keep the wording with Q2.demi = 1/(2·nEnv·base) = 0,5 kHz.
- **Preuve** : modulation-outils.js l.196 `Q2.demi = 1 / (Q2.nEnv * Q2.base / 2)` = 1/(0,5 ms) = 2,0 kHz, which takes half of the 5 divisions as the period. Text in modulation-moteur.js l.472.

### 10. bac-ed : commentaire sur les propositions
- **Défaut** : The comment on 3-1 says « la proposition sur la porteuse à 4 kHz est la bonne ; les deux autres échangent porteuse et signal modulant ». The subject has four propositions (A, B, C, D), so there are three others, and C (« signal modulant 100 Hz ») is not a swap.
- **Correction** : « B est la bonne ; A et D échangent porteuse et signal modulant, C donne au modulant une fréquence deux fois trop petite ».
- **Preuve** : docs/sujets/pc/ondes-em-modulation.md l.414-417 : A modulant 4 kHz, B porteuse 4 kHz, C modulant 100 Hz, D porteuse 200 Hz. moteur l.427.

### 11. rc-glisse : le cran 10 kΩ ne suit pas l'enveloppe
- **Défaut** : The slider starts at 10 kΩ (τ = 1,0 ms). At that cran the simulated u_C misses the dip in the envelope (1,20 V against 0,50 V, and up to 0,79 V above the envelope). The note on screen still files it under « τ entre T_p et T_s : regarde comment u_C suit l'enveloppe », and the conclusion says « Entre les deux, u_C suit l'enveloppe ». The scene contradicts the text.
- **Correction** : Base the diagnosis on the simulation (UC_AU_CREUX already exists) rather than on τ < T_s alone, or replace the 10 kΩ cran (e.g. 3 kΩ). Start the slider on a cran whose trace matches the text.
- **Preuve** : node simulerUc : R = 10 kΩ gives u_C at the dip 1,20 V (envelope 0,50 V) ; R = 5 kΩ gives 0,57 V. The diagnosis at moteur l.564 tests only τ < T_s. Default slider value is 3 (l.559). The real limit for following the envelope with m = 0,75 is τ ≲ √(1−m²)/(m·2πf_s) ≈ 0,35 ms.

### 12. continue-pari : sortie décalée de −0,17 V
- **Défaut** : The output drawn after C₂ is u_C − A with A = 2,0 V, but the mean of the simulated u_C at 5 kΩ is 1,83 V. The « centered » output is therefore offset by −0,17 V, which a high-pass filter cannot produce in steady state. The decoy also gives 2,0 V as the mean of u_C.
- **Correction** : Subtract the computed mean of u_C over a whole number of periods, and show that value in the decoy (or call it « environ A »).
- **Preuve** : modulation-scenes-b.js l.318 `Y(sim.uc[i] - A)`. node : mean of u_C over one T_s = 1,83 V (min 0,46 V, max 3,5 V).

### 13. exercice 6 : le bon R ne suit pas l'enveloppe
- **Défaut** : In the form with three traces, the trace for the right R, which the feedback describes as « suivrait l'enveloppe, sans dents ni creux ratés », stays 0,4 to 0,5 V above the dip of the envelope. This is because τ ≈ 0,3 T_s with m = 0,75.
- **Correction** : Take τ = √(T_p·T_s) (about 0,6 ms) or a smaller m (u0 = 4, sm = 2), then check the dip numerically before keeping the feedback.
- **Preuve** : node simulerUc with fp = 10 kHz, C = 10 nF, u0 = 4, sm = 3 : r = 40 gives Rb = 120 kΩ, τ = 1,2 ms, T_s = 4 ms, u_C at the dip 0,91 V against an envelope of 0,50 V. For r = 36 : 0,92 V ; for r = 45 : 0,80 V.

### 14. exercice 3 : lecture des extrema et leurre d'étalonnage
- **Défaut** : (1) Surmodulated form : U_max = A(1+m) falls at 2,2 or 3,3 divisions (A = 1, m = 1,2 ; A = 1,5, m = 1,2). That is not on a line or half-line, so a careful reading (2 or 2,5 div) is outside the 5 % tolerance. (2) Form with the L-shaped scale marker : the piège « étalonnage pris pour une période » is the value fsH·base. That is the value for a forgotten time base, not the 1000 Hz a student gets by taking T_s = 1 division.
- **Correction** : Limit (A, m) to pairs where A(1+m) is a multiple of 0,5 division. For the L form, use the piège v = 1000/base (one division taken as T_s).
- **Preuve** : l.246 `Umax: A * (1 + mm)` with A ∈ {1 ; 1,5 ; 2} and mm ∈ {1,2 ; 1,5 ; 2} ; header l.11 « extrema … sur des traits ou des demi-traits ». l.258 `v: fsH * base`.

### 15. exercice 2 : u₁ et u₂ jamais définis
- **Défaut** : In the main variant (v = 0) the inputs are called p(t) and u(t), but the output is written u_s(t) = k × u₁(t) × u₂(t). u₁ and u₂ are never defined in that statement.
- **Correction** : Write u_s(t) = k·p(t)·u(t) when v = 0, and keep u₁·u₂ for variant 1.
- **Preuve** : l.170 (inputs p(t), u(t)) and l.171 (`k\times u_1(t)\times u_2(t)`).

### 16. exercice 1 : « une puissance de dix de moins »
- **Défaut** : The feedback for the decoy 3,00 × 10⁵ m·s⁻¹ says « Tu as une puissance de dix de moins ». It is three powers of ten less (factor 10³). The real error is 3 × 10⁵ km·s⁻¹ read as m·s⁻¹.
- **Correction** : « Tu as écrit la valeur en km·s⁻¹ : c = 3,00 × 10⁵ km·s⁻¹ = 3,00 × 10⁸ m·s⁻¹ ».
- **Preuve** : l.113.

### 17. sav-lc : arrondis incohérents
- **Défaut** : Inconsistent rounding : the options and the formula give N₀ ≈ 1,6 × 10³ Hz, but the alternative text gives « N₀ ≈ 1592 Hz ». The same in sav-f : « 5,0 kHz » and 5,0 × 10³ in the formula, « f = 1/T = 5000 Hz » in the alternative text.
- **Correction** : Use sciR(SAVLC.N0,1) and sciR(SAVF.f,1) in the alternative texts.
- **Preuve** : moteur l.118 `fr(SAVLC.N0,0)` ; l.111 `fr(SAVF.f,0)`.

### 18. sinus : « φ sa phase »
- **Défaut** : « φ sa phase » : φ is the phase at t = 0 (initial phase). The phase is 2πft + φ.
- **Correction** : « φ sa phase à l'origine ».
- **Preuve** : moteur l.176.

### 19. hertz-pari : définition de l'onde électromagnétique
- **Défaut** : The glossary entry `ondeem` (first linked here) defines the wave as « une perturbation qui se propage sans milieu matériel », which suggests it does not propagate in matter (air, glass), although the lesson uses c in air.
- **Correction** : « une perturbation qui peut se propager sans milieu matériel ».
- **Preuve** : moteur l.511.

### 20. entrees : nombres écrits à la main
- **Défaut** : Numbers written by hand although the header says « AUCUN nombre affiché n'est écrit à la main » : `voie A : ${fr(2,0)} V` instead of SENS_A. The same in taux and taux-num (`fr(1,0)` V per division, « Lis-les, à 1 V par division » instead of SENS_B), lire-F (« 1 ms par division … 0,5 ms par division »), lumiere (« 400 à 800 nm » instead of LAM_MIN/LAM_MAX), bouchon-pari (« 162 kHz » instead of STATIONS[0].F), q2 (« 0,2 ms par division », and QUIZ r1 « 5 divisions »), sinus (SIN.Um/3), and the alternative texts of accord, bac2-c1 and bac-ed (« (5,4 × 10⁵)² », « (1,62 × 10⁵)² », « T_s = 5 ms »).
- **Correction** : Replace each one with the constant from modulation-outils.js (SENS_A, SENS_B, BASE_T, LAM_MIN/MAX, STATIONS, Q2.base, Q2.nEnv, sciR(…)).
- **Preuve** : moteur l.232, 248, 257-258, 231, 166, 333, 469, 51, 175, 339, 444, 426.

### 21. exercice 5 : leurres de la forme 2010 N
- **Défaut** : Form 2010 N (station captée or not). The decoy feedbacks are wrong. When the station is captée, the feedback on the "manquée" decoys says "la station n'est pas captée", which endorses the wrong answer. When the station is manquée, the decoy "captée" gets the feedback "au-dessous de la plage, pas au-dessus", which answers a choice the student did not make. All decoys carry the label "C₁ et C₂ échangés", which does not describe the error.
- **Correction** : Write one feedback per option. For "captée" when it is false : "Ici C = … pF, hors de la plage [Ca ; Cb]". For "manquée : au-dessus/au-dessous" when the station is captée : "Ici C = … pF est entre Ca et Cb : la station est captée". For the wrong side : "C est au-dessous, pas au-dessus". Give each its own label (for example "comparaison à la plage inversée").
- **Preuve** : Seed 73 : L = 10 mH, range 20 to 80 pF, F = 300 kHz, C = 28.1 pF (in range). The two decoys show "La capacité nécessaire n'est pas dans la plage du condensateur variable : la station n'est pas captée." Seed 9 : C = 15.4 pF, range 100 to 400 pF ; decoy "captée" with fb "…au-dessous de la plage, pas au-dessus." Lines 373 and 376 : `fbs[dedans ? 0 : (i + 1)]`, where fbs[1] and fbs[2] are identical.

### 22. exercice 4 : étiquettes TeX brutes dans la figure
- **Défaut** : The labels of the inverse-form spectrum (SVG figure) show raw TeX : heights appear as "0{,}3 V". Decimal frequencies come out the same way ("539{,}8").
- **Correction** : Use the text formatter (`f1` or `tx`) for SVG labels instead of `nb` / `kHzS`.
- **Preuve** : Seed 1, figure rendered : side lines labelled "0{,}3 V". Line 314 : `txt(..., kHzS(f), ...)` and `` txt(..., `${nb(v, 2)} V`, ...) ``, where `nb` = `frTex` (TeX). Seed 5 : F_p = 540 kHz, f_s = 0.2 kHz, so labels 539{,}8 and 540{,}2.

### 23. exercice 2 : notation u₁, u₂ et rétroaction « u(t) »
- **Défaut** : In the main notation (3 draws out of 4), the statement names the inputs p(t) and u(t). It then writes the output as `u_s(t)=k×u_1(t)×u_2(t)`, and u_1, u_2 are defined nowhere. In the 2015 N variant, the feedback of the decoy S_m/P_m talks about "u(t)", which does not exist in that variant.
- **Correction** : In the main notation, write `k\times p(t)\times u(t)`. Make the line 193 feedback depend on the variant (u_1(t) / u(t)).
- **Preuve** : Seed 1 : "reçoit $p(t)=P_m\cos(2\pi F_p t)$ sur l'entrée $E_1$ … et $u(t)=U_0+S_m\cos(2\pi f_s t)$ sur $E_2$ … Sa sortie est $u_s(t)=k\times u_1(t)\times u_2(t)$". Lines 170 and 171. Line 193 : fb "les deux grandeurs de $u(t)$".

### 24. exercice 2 : étiquette « A pris pour U₀ » et correction en Hz
- **Défaut** : The decoy A = P_m·U_0 (constant k forgotten) carries the label "A pris pour U₀", while its feedback says "Tu as oublié la constante k". The ω question's correction gives the frequency in Hz ("200000 Hz") while the question asks for kilohertz.
- **Correction** : Add a label "constante k oubliée" to `erreurs` and use it. End the correction with "= 200 kHz" (`nb(Fq/1e3, …)` in kHz).
- **Preuve** : Line 191 : second decoy `{ v: Pm * U0, …, erreur: "A pris pour U₀" }`. Seed 2 : correction "F=…=200000\ \mathrm{Hz}" for an expected answer of 200 kHz (line 184).

### 25. exercice 3 : étiquettes de leurres, indice, conclusion
- **Défaut** : On the L-frame screen, the decoy f_s·base is labelled and explained as "étalonnage pris pour une période". That value is actually what you get when you forget the time base. Taking one division (the calibration mark) as the period would give 1000/base Hz. In the 2021 N form, the decoy U_0 + S_m (maximum read) is labelled "écart crête à crête pris pour l'amplitude". The hint "Combien d'oscillations de l'entrée 1 tiennent dans une division" leads to non-integer counts. The correction answers "Réponse : de bonne qualité" to a question that is not asked.
- **Correction** : Use the label "base de temps oubliée" in both cases, or compute a real calibration decoy (1000/base). Add a label "maximum pris pour la valeur moyenne". Reword the hint as "Combien d'oscillations sur tout l'écran ?". Remove the conclusion line or add the quality question.
- **Preuve** : Seed 1 (L) : base 0.2 ms, f_s = 500 Hz, decoy 100 Hz = 1000/T_s(div). The calibration taken as a period gives 1/0.2 ms = 5000 Hz (line 258). Line 234 : label of the U_0 + S_m decoy. Seed 9 : T_s = 10 div, ratio 6, so 0.6 oscillation per division (hint at line 227). Line 239 : last correction item, with no matching question at line 238.

### 26. exercice 1 : leurres incohérents avec la situation
- **Défaut** : Two decoys carry feedback that does not match the situation. The decoy "km non convertis" for the duration says "Tu as gardé la distance en kilomètres", but the statement gives d in metres, so this error is impossible. The decoy 3.00×10⁵ m·s⁻¹ says "une puissance de dix de moins" while there are three (it is c in km/s).
- **Correction** : Either give d in km in the statement (for example 384 000 km) so the decoy makes sense, or remove the decoy. Reword the feedback : "3,00×10⁵ est la valeur en km·s⁻¹ ; en m·s⁻¹, c=3,00×10⁸".
- **Preuve** : Seed 1 : d = 3.84 × 10⁸ m, decoy 0.00128 s (line 132). Line 113 : fb "Tu as une puissance de dix de moins" for 10⁵ against 10⁸.

### 27. exercice 6 : choix de R (forme 2)
- **Défaut** : Choice of R (form 2) : the right answer is always the second-smallest value, because the decoys are one small value (0.3 T_p/C) and two large ones (3 T_s/C, 30 T_s/C). It is also the only value with a mantissa other than 1.5 or 3 (1.3 ; 8.2 ; 180). Large values are written "3000 kΩ" or "30000 kΩ" instead of MΩ.
- **Correction** : Vary the position : sometimes two small decoys (0.03 T_p/C and 0.3 T_p/C) and one large one. Round all four values to two significant figures in the same way, with non-round mantissas. Extend `rU` to MΩ.
- **Preuve** : Lines 421 and 425 to 429. Seed 1 : 30 Ω, 1.3 kΩ (OK), 15 kΩ, 150 kΩ. Seed 3 : 3 kΩ, 180 kΩ (OK), 3000 kΩ, 30000 kΩ. Seed 5 : 30 Ω, 8.2 kΩ (OK), 600 kΩ, 6000 kΩ. By construction R_s < R_b < R_g < R_g2.

### 28. exercice 6 : étiquette « demi-condition », « Justifier. », f_s
- **Défaut** : Form 1 : in the "petit" case (τ ≤ T_p), the decoy "de bonne qualité" carries the label "demi-condition : τ ≫ T_p seul", which describes the opposite error. The QCM asks "Justifier.", which a multiple-choice question cannot collect. Form 3 : the message frequency is shown as f_s = 277.778 Hz (6 significant figures, non-round value).
- **Correction** : Label the "bonne" decoy "condition inversée : τ ≪ T_p" when cas = petit. Remove "Justifier.". In form 3, draw f_s from round values (250, 200 Hz…) and derive r from them, or display f_s to 3 significant figures.
- **Preuve** : Line 403 : `cas === "grand" ? … : "demi-condition : τ ≫ T_p seul"` also applies to `petit`. Line 404 : "La démodulation est… Justifier.". Seed 4 : "f_s=277{,}778 Hz" (line 434 : `fs = Fp / r` with r = 36).

### 29. exercice 5 : QCM du rôle du circuit d'accord
- **Défaut** : In the role-of-the-tuned-circuit QCM, the right answer is the only long, precise option ("sélectionner la station dont la porteuse a la fréquence propre du circuit"). The decoys are short ("démoduler le signal reçu"). The direct-form hint uses N_0 while the statement says F. The correction for the C range (2023 R form) gives C_max and C_min in F only, while the questions ask for pF or nF.
- **Correction** : Shorten the right answer to "sélectionner une station" or lengthen the decoys to the same form. Use F in the hint. Add "soit … pF" to the correction.
- **Preuve** : Line 342 ; seeds 1 to 7. Line 348 : hint "$N_0=\dfrac{1}{2\pi\sqrt{LC}}$". Seed 5 : questions in pF, correction "1,41×10⁻¹⁰ F" with no conversion (line 366).

### 30. exercice 7 : options de longueurs inégales, énoncé qui annonce les sujets
- **Défaut** : The right answers to the "moy" and "serie" questions are the only long, justified options. The statement announces "circuit d'accord, détecteur d'enveloppe, condensateur en série, puis la chaîne entière", but the three questions are drawn at random from six and often miss one of these topics. The decoy "ôter la composante continue" in the "bouchon" question carries the label "rôles de la diode et du condensateur en série échangés".
- **Correction** : Balance the length of the options (justify the decoys as well, or shorten the right answer). Write the statement without listing the topics ("Trois questions sur les étages d'un récepteur radio AM."). Give the "bouchon" decoy its own label.
- **Preuve** : Seed 1 : "a la forme du message, mais reste au-dessus de zéro : elle porte une composante continue" against "est la composante continue seule". Seed 4 : "ôter la composante continue, en laissant passer ce qui varie" against "retrouver l'enveloppe du signal". Seed 2 : no question on the series capacitor, which the statement announces. Lines 463, 466, 472 and 495.

### 31. exercice 4 : étiquettes de leurres
- **Défaut** : Several decoy labels do not match their feedback. In the inverse form, the decoy F_p − f_s (side line taken for the carrier) is labelled "raie lue à f_s au lieu de F_p ± f_s". In the bandwidth question, the decoy f_s (half the band) is labelled "raies à F_p ± 2 f_s".
- **Correction** : Add the labels "raie latérale prise pour la porteuse" and "demi-largeur prise pour la largeur".
- **Preuve** : Line 319 (seed 1 : decoy 3 kHz for F_p = 4 kHz). Line 307 (seed 6 : decoy 1 kHz, label "raies à F_p ± 2 f_s").

### 32. exercice 1 : chiffres significatifs de la correction, QCM « lum »
- **Défaut** : The final line of the correction does not keep the significant figures of the scientific line just before it. In the "lum" QCM, the right answer is the only qualified one, and the decoy "une onde électromagnétique à elle seule, sans autre domaine" is unclear.
- **Correction** : Use 3 significant figures in the "Soit …" line (`sig(rep, 3)`). Reword the decoy ("une onde électromagnétique de fréquence quelconque") and shorten the right answer ("une onde électromagnétique").
- **Preuve** : F = 540 kHz : λ = 5.56 × 10² m, then "Soit 555,556 m". F = 162 kHz : "Soit 1,852 km" after 1.85 × 10³ m (lines 133 and 140, `tx(rep, 3)` = 3 decimal places, not 3 significant figures). Lines 120 and 121.

## À discuter

### 1. rc-glisse : cinq crans, « les trois réglages »
- **Défaut** : Le curseur a cinq crans (0,5 / 2 / 5 / 10 / 25 kΩ), mais le bouton dit « Montre-moi les trois réglages » et « Suivant » attend « Essaie les trois réglages » (modulation-moteur.js l. 371, 559).
- **Correction** : Dire « les réglages extrêmes et un réglage du milieu », ou réduire le curseur à trois crans.
- **Preuve** : /tmp/lecon-modulation/captures-1280/31-rc-glisse-entree.png

### 2. trois-raies : axe qui élimine un leurre
- **Défaut** : L'axe du spectre va de 6 à 10 kHz. Le leurre « f_s et F_p » demande une raie à 400 Hz, qui ne peut pas être sur cet axe : la figure élimine ce leurre avant qu'on réponde.
- **Correction** : Faire partir l'axe de 0 (ou le placer après la réponse).
- **Preuve** : /tmp/lecon-modulation/captures-1280/23-trois-raies-avant.png

### 3. bac2-role : leurre éliminé par la citation
- **Défaut** : Le texte du sujet, cité à l'écran, dit « pour sélectionner et démoduler » : il élimine le leurre « moduler : multiplier le signal par la porteuse ». De plus, la bonne option « démoduler : garder l'enveloppe, sans sa composante continue » réunit mot pour mot les deux étiquettes « détection d'enveloppe » et « composante continue ôtée » révélées à `etages`. On peut y voir une application (reconnaître les composants), mais l'option ne laisse en fait qu'un choix entre deux.
- **Correction** : Remplacer le leurre « moduler » par une erreur réelle, par exemple « détecter l'enveloppe seulement » (oublier C₂).
- **Preuve** : /tmp/lecon-modulation/relecture/moi/shots/1280-39-bac2-role-entree.png ; /tmp/lecon-modulation/relecture/moi/shots/1280-34-etages-apres.png

### 4. bac : option la plus longue
- **Défaut** : La bonne option « lire l'échelle du repère, 1 ms et 2 V par division » est la plus longue et la seule qui donne les deux valeurs de la figure ; on peut la choisir à sa forme.
- **Correction** : Équilibrer la longueur et le contenu des trois options.
- **Preuve** : /tmp/lecon-modulation/captures-1280/37-bac-avant.png

### 5. bac-ed : citations sous la dérivation
- **Défaut** : Les citations des questions 3-2 et 3-3 sont placées sous la dérivation qui y répond : on lit les réponses avant les questions, et à 1280×800 les citations sont coupées en bas du panneau. Une fois dépassées, les justifications sont tronquées par « … » (« d'un renflement au suivant : d'un renflement au… »).
- **Correction** : Placer les citations au-dessus de la dérivation.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/shots/1280-38-bac-ed-s3.png ; /tmp/lecon-modulation/relecture/moi/shots/1280-38-bac-ed-s4.png

### 6. etages : notation C₃/R₃ contre C₂/R₂
- **Défaut** : La notation n'est pas la même d'une étape à l'autre. Le schéma 2010 nomme C₃ et R₃ le condensateur en série et sa résistance (modulation-scenes-a.js l. 160), alors que continue-pari, juste avant, et la figure 2025 disent C₂ et R₂. Dans la scène du multiplieur, la sortie est écrite « u_S » alors que le panneau écrit u_s.
- **Correction** : Garder les noms du sujet cité s'ils sont tels, sinon C₂, R₂ et u_s partout.
- **Preuve** : /tmp/lecon-modulation/relecture/moi/etages-zoom.png ; /tmp/lecon-modulation/captures-1280/12-multiplieur-avant.png

### 7. lumiere : signalements pilotes-fuites-ecran écartés
- **Défaut** : Les deux signalements de pilotes-fuites-ecran sont écartés. E1 : 10¹⁴ est une graduation de l'axe, mais 10² (le leurre 3) y figure aussi, donc l'axe ne départage pas les options. E3 : le leurre en 10¹¹ n'est pas éliminé, puisqu'il tombe entre les graduations 10¹⁰ et 10¹². Avant la réponse, la figure ne place pas le domaine visible.
- **Correction** : Aucune.
- **Preuve** : /tmp/lecon-modulation/captures-1280/08-lumiere-avant.png

### 8. conditions : U₀ = S_m donne m = 1
- **Défaut** : The right answer (U₀ = 1,2 V = S_m) gives m = 1. The text shown afterwards then says that a good-quality modulation needs m < 1, so the value marked right is exactly the limit that the next line excludes. Also, during the reveal the scene marks « U₀ = 3,0 V » at the point where the envelope touches zero. That value belongs to the lesson's station (S_m = 3,0 V), not to the « autre station » of the question (answer 1,2 V).
- **Correction** : Ask « la valeur limite de U₀ » or « U₀ doit dépasser… ». Show the S_m of the station in the question in the scene, or say on screen that the scene shows the lesson's station.
- **Preuve** : moteur l.282-286 ; scenes-b l.279 (label U0_FRONTIERE).

### 9. exercice 5 : forme 2010 N prévisible
- **Défaut** : Form 2010 N : the answer is very predictable. "Manquée : au-dessous de la plage" comes out 77 % of the time, "au-dessus" 1.5 %.
- **Correction** : Draw the expected case first (in range, above, below), then choose F accordingly.
- **Preuve** : 3000 seeds : au-dessous 456, captée 125, au-dessus 9 (line 369 : F ranges from 300 to 1200 kHz against C from 20 to 400 pF).

### 10. exercice 7 : forme oscillogrammes en permutation
- **Défaut** : Oscillogram form : the three QCMs are a permutation. Answering two forces the third. The options also describe the visual criterion ("toujours positive", "centré sur zéro"), which reduces the exercise to reading the label.
- **Correction** : Ask, for each oscillogram, which stage output it comes from (sortie du circuit d'accord / du détecteur / du condensateur en série), as the statement does, without the descriptive qualifier.
- **Preuve** : Seed 7, lines 480 to 490.

### 11. exercice 2 : seuil de qualité
- **Défaut** : The "de bonne qualité" option in the quality QCM also states the condition "porteuse très rapide" with F_p/f_s = 20, and the threshold of 10 is fixed by the code. The lesson's criterion was not checked.
- **Correction** : Align the threshold and the wording with the lesson.
- **Preuve** : Line 194 : `bonne = mm < 1 && Fp / fs >= 10`.

## Ce qui n'a pas été vérifié

Écran : Décompte : 1 bloquant, 8 à corriger, 7 à discuter (dont les 2 signalements de pilotes-fuites-ecran pour lumiere, écartés).

Non vérifié :
- les 7 gabarits d'exercices (/pilote/modulation/exercices), plusieurs tirages compris ;
- le thème sombre à 1280 et le thème clair à 390 ;
- les largeurs 900 à 1279 px (barre des parties sur deux lignes) ;
- la voix et l'audio, et les fenêtres des mots du glossaire ;
- le retour arrière et « Recommencer » ;
- la fin au téléphone : seuls les items 1 à 4 étaient visibles, sans doute parce que l'animation était en cours au moment de la capture, mais je ne l'ai pas confirmé.

J'ai répondu faux deux fois à six questions seulement : sav-lc, celerite-em, entrees, stations, rc-condition, q3. Les indices et rétroactions des autres questions n'ont été lus que dans le code. Des bandes d'animation, je n'ai regardé que enveloppe-pari, surmod-pari, chaine, continue-pari, bac-ed et rc-glisse (refaite moi-même) ; les autres bandes du paquet n'ont pas été examinées une à une.

La science et la justesse numérique des options n'ont été contrôlées que là où l'écran le demandait (sinus, entrees, taux-num, lire-F, sav-lc, bac2-c1, q3).

Mes scripts et captures sont dans /tmp/lecon-modulation/relecture/moi (run.mjs, shots/). Le serveur du port 4702 a été arrêté par ses numéros de processus. Aucun fichier du dépôt n'a été modifié.

Science : I did not check the following.
- **2010 N receiver** (`etages` step, scene `recepteur`, labels C₀/R₀/C₃/R₃) : its layout has no source in docs/sujets.
- **Exam forms cited only in the exercises** : 2015 N, 2025 R, 2022 R, 2012 R, 2023 R and 2010 N. Their wording and notation are not compared with any source.
- **History** : the Hertz and Marconi details (dates, 3 500 km, no independent confirmation) are taken from the cited Wikipedia articles, not checked against another source.
- **Rendering** : I did not render any scene or check KaTeX output. The numbers in the scenes were checked by reading the code and running the calculations in node, not on screen.
- **Other code** : ModulationPilote.tsx and noyau.js (step flow, retries, score) were not read.
- **Outside the 2nd bac programme** : I did not check whether cos a·cos b is in the PC maths programme, or the official form of the detector condition (T_p ≪ τ < T_s or ≪ on both sides).
- **Not recomputed** : the 20 kHz hearing limit (accepted as an order of magnitude), and the bands of the « domaines » scene against real EM ranges.
- **Exercise 5** : the 2010 N form's decoy feedback for « captée » was only read, not checked in depth.

Everything else in moteur, outils, scenes a/b/c and the exercice templates was recomputed with node : lesson calculations (SAVF, SAVLC, T_RELAIS, NU, SIN, A, m, U_max/U_min, FP_LU_FAUX, C_ACCORD, S23, S25, Q1-Q4), the detector simulation at each cran of R, and 3000 draws per exercise template.

Exercices : I did not read the lesson, so I did not check that notation, significant figures and quality criteria (thresholds 10 T_p, T_s/3, F_p/f_s ≥ 10) agree with it. I did not check exam quotations against the papers (2015 N, 2017 N, 2021 N, 2023 N/R, 2025 N/R). I did not check the referentiel capacities. I did not check KaTeX rendering in the application : I only rendered the SVGs of seeds 1/13 (ex. 3), 7 (ex. 3), 1 (ex. 4), 4 (ex. 6) and 7 (ex. 7) in headless Chrome. I did not check phone-width layout. I did not check every L/sur/π² branch on twenty draws one by one ; that coverage comes from the checker pass (`node scripts/pilotes-exercices.mjs --tirages 300`, no defects reported), and from targeted scans of the sur&&lent case (ex. 2) and the captée case (ex. 5).

## Vérification, tour 1

Relecture du tour 2 (commit de départ b6af8cc). Point par point.

### Bloquant

- **rc-condition** : corrigé. Le sous-titre « T_p = … · T_s = … » et la légende « τ = RC » ne s'affichent plus avant la réponse (`lect:0`, sous-titre vide) ; ils arrivent à la révélation. Le texte ne donne plus ni le cran en kΩ ni l'invitation à comparer les trois durées (« Au cran retenu, u_C suit l'enveloppe. »). Les options sont inchangées.

### À corriger

- **rc-glisse, bouton Retour** : corrigé. Libellé d'attente « Essaie les extrêmes » (plus court que l'ancien « Essaie les trois réglages »).
- **bac-ed** : corrigé. La justification de 3-1 ne renvoie plus à des lettres de propositions absentes : elle se comprend seule (« 4 oscillations rapides sur une division : f_p = 4 kHz pour la porteuse, f_s = 200 Hz pour le signal modulant »), nombres tirés de S23.
- **fin au téléphone** : corrigé. Le bilan a ses propres tailles à moins de 640 px (28 et 25 px, avec `lab` qui prend une taille de téléphone explicite) et la ligne 5 est raccourcie (« Aussi T_p ≪ RC ≪ T_s. … »). Captures lues à 390×844 : tout tient dans la scène.
- **étages au téléphone** : corrigé. Étiquettes de schéma plus petites au téléphone (classe `sch`, 27 px) ; « (b) » et « L » décalés hors du pointillé ; R₃ passé à gauche de sa résistance ; « 0 (voie A) » posé dans l'écran sous la ligne de zéro (il sortait de la scène) ; boîte du multiplieur agrandie de 6 unités, E₁ et E₂ repositionnés, p(t) et u(t) à 28 px.
- **étages, fils des condensateurs** : corrigé. Les fils des condensateurs verticaux (étage X / étage 1, C₀ des schémas 2010 et 2025) montent jusqu'à l'armature (440 et 438).
- **entrees, cote S_m** : corrigé. L'étiquette est posée au-dessus de la ligne U₀, à droite de la flèche, là où la courbe est en dessous (entre deux passages par U₀).
- **exercice 5** : corrigé. Les « Soit » des formes directes et de la forme 2023 R, et la plage de la forme 2010 N, s'écrivent avec trois chiffres significatifs (`sg`) ; dans une formule, la virgule décimale est `{,}` (`sgM`).
- **exercice 3** : corrigé. T_p s'écrit avec trois chiffres significatifs (1,67 ms au lieu de 1,6667 ms).

### À discuter

- **rc-glisse, dents à 5 kΩ** : corrigé. Quand la chute dépasse 0,3 V sans dépasser le seuil de diagnosticUc, la note ajoute « Elle a de petites dents (… V entre deux sommets), mais elle suit l'enveloppe. ».
- **Nombres écrits à la main** : corrigé. La rétroaction de bac2-c1 (π², L, f_p) et les justifications de bac-ed (U_max, U_min, nombre d'oscillations) viennent de PI2, S25 et S23.
