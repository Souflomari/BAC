# Spec v3 : circuit RLC série en régime sinusoïdal forcé (`pc/rlc-force`, SM seulement)

> Plan d'auteur pour la leçon pilote `/pilote/rlc-force` (dossier de contenu proposé `content/pc/rlc-force/`,
> fichiers `rlc-force-*.js`), **suite directe de `/pilote/rlc-libre`** ([`rlc-libre.md`](rlc-libre.md)). Filières
> **SM-A et SM-B seulement** : le régime forcé n'est ni au cadre PC ni au cadre SVT. En classe en janvier [DÉDUIT]
> ([`10-premier-semestre.md`](../10-premier-semestre.md) l. 194 et l. 308). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md), format v3 de
> [`02-comprendre-en-profondeur.md`](../02-comprendre-en-profondeur.md) §4. Modèle de forme :
> [`ondes-progressives.md`](ondes-progressives.md). Fiche : bible E4 (`docs/bible/02-physique.md`, l. 885-963).
> Cadre : `docs/referentiel/pc-sm.yaml` l. 234-245 (capacités, p. 9), l. 528 (annexe, « 3.2. »), l. 557 (TP 4).
>
> **Aucune leçon existante à miner** : `content/pc/` n'a pas de dossier pour le régime forcé (recherche
> « résonance », « bande passante », « facteur de qualité », « impédance » : rien d'utile ; le circuit d'accord de
> `content/pc/ondes-em-modulation/` relève de la modulation, bible E5).
>
> **Aucun sujet transcrit** (§7, §9.3) : la partie « Au bac » est un exercice de la leçon bâti sur les valeurs L et C
> de SM 2026 N, sans citation ni barème, à remplacer par le texte du sujet dès qu'il sera transcrit (§10 point 2).
>
> **Format** : 36 étapes, 33 actions (9 paris de prédiction, 18 questions à bonne réponse, 5 « Vérifie »,
> 1 manipulation ; 3 étapes sans action), 8 gabarits. **Aucune scène d'un type nouveau** (décision du propriétaire) :
> `circuit`, `couple`, `courbe`, `quiz`, `end` se copient de `rlc-libre` et s'adaptent (§3.4). **Tout nombre est à
> recalculer par le code** (`rlc-force-outils.js`) ; les valeurs écrites ici sont des contrôles à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

De `rlc-libre` (même circuit, mêmes valeurs) : T₀ = 2π√(LC), qui ne dépend ni de R ni de la charge de départ ;
E_t = ½·C·u_C² + ½·L·i², le condensateur et la bobine **échangent** l'énergie, seules R et r la dissipent
(dE_t/dt = −(R + r)·i²) ; l'entretien u_G = k·i **n'impose pas** de fréquence (conception I-8 de rlc-libre) ; Y₂ aux
bornes de R donne l'image de i. De RC et RL : la constante de temps τ (RC, L/R), à ne pas confondre avec le décalage
horaire τ d'ici (§6, B-5). De maths SM : cos a·cos b = ½[cos(a − b) + cos(a + b)] [À VÉRIFIER : classe exacte] ;
lire une sinusoïde. **Non acquis** : la fréquence propre N₀ (rlc-libre n'écrit que T₀ : N₀ = 1/T₀ est posé ici, dans
`sav-test`) ; la résonance mécanique (bible E4 la met en prérequis, mais « Systèmes oscillants » vient au second
semestre : excitateur et résonateur sont donc **définis ici**, §9.3 point 5) ; la valeur efficace (bible :
« collège [À VÉRIFIER] » ; enseignée ici, `efficace`).

**Le fil : « le GBF impose le rythme, le circuit décide de l'amplitude ».** Laissé seul, le circuit oscille à N₀.
Branché sur un GBF, il oscille à la fréquence du GBF (`gbf-pari`), mais il ne répond fort que si cette fréquence est
la sienne (`lodge-pari`, `balayage-pari`). À la résonance, u et i sont en phase et seules les résistances limitent le
courant : I₀ = U/(R + r). Le **pourquoi** tient dans un bilan que l'élève possède déjà : C et L rendent ce qu'ils
reçoivent, R et r dissipent ; donc U·I·cos φ = (R + r)·I², et à φ = 0, Z₀ = R + r (`z-r`).

### 1.2 Le nom et les capacités officielles

Chapitre « 3- Circuit RLC série » du cadre SM (C-P2 p. 9). Annexe des contenus, mot pour mot (`pc-sm.yaml` l. 528,
p. 22 dans le fichier ; la bible écrit p. 23 [À VÉRIFIER, §9.3 point 12]) : « 3.2. Oscillations forcées dans un
circuit RLC série. - Oscillations forcées en régime sinusoïdal dans un circuit RLC série. - Courant alternatif
sinusoïdal - Intensité efficace et tension efficace - Impédance du circuit. - Résonance d'intensité - bande passante -
facteur de qualité - Puissance en courant alternatif sinusoïdal - facteur de puissance. » TP (l. 557, p. 27) :
« 4- Circuit RLC série à la résonance. », objectifs « Mettre en évidence le phénomène de la résonance électrique. » et
« Etudier l'influence de la résistance du circuit sur l'acuité de la résonance. »

| Id (SM seulement) | Libellé (mot pour mot, coquilles comprises) | Étapes |
|---|---|---|
| `1.3.3.15` | Distinguer les oscillations libres des oscillations forcées. | `gbf-pari`, `libre-force`, `q3` |
| `1.3.3.16` | Connaitre le rôle de l'excitateur et du résonateur. | `gbf-pari` (`apres` : les deux mots), `lodge-pari`, `libre-force` |
| `1.3.3.17` | Connaitre et exploiter l'expression \|φ\| = 2.π.τ / T de la phase d'une grandeur par rapport à une autre. | `decalage-pari`, `phase`, `phase-pari`, `curseurs` |
| `1.3.3.18` | Connaitre et exploiter l'expression de l'impédance Z = U / I du circuit. | `impedance`, `rappel`, `z-r`, `bac`, `bac-ed` |
| `1.3.3.19` | Connaitre l'unité de l'impédance (Ω) . | `impedance` (options en Ω, `apres`) |
| `1.3.3.20` | Reconnaitre le phénomène de résonnance électrique et ses caractéristiques. | `i0-pari`, `phase-pari`, `balayage-pari`, `resonance`, `rappel`, `r-pari`, `retour` |
| `1.3.3.21` | Connaitre et exploiter l'expression du facteur de qualité Q = N₀ / ΔN | `facteur-q`, `q-r`, `bac-ed`, `bac2-n2` |
| `1.3.3.22` | Exploiter des documents expérimentaux pour : * connaitre l'influence de la résistance sur le facteur de qualité. * déterminer la largeur de la bande passante à -3dB | `aigu-pari`, `bande`, `q-r`, `curseurs`, `montage`, `bac-ed` |
| `1.3.3.23` | Reconnaitre le phénomène de surtension. | `surtension-pari` |
| `1.3.3.24` | Connaitre la puissance instantanée dans le régime alternatif sinusoïdal. | `p-inst` |
| `1.3.3.25` | Etablir et exploiter l'expression de la puissance moyenne P = U.I.cos φ | `p-moy` (établir), `facteur-puissance`, `z-r`, `demi-puissance`, `bac2-p` |
| `1.3.3.26` | Connaitre le facteur de puissance. | `facteur-puissance` (fiche), `z-r` |

`notions_app` de ces douze capacités est **vide** dans `pc-sm.yaml` : la correspondance vers le dossier de la leçon
est à poser (§10 point 10). Les niveaux d'habileté SM (45 / 15 / 40) sont dans `pc-sm.yaml` l. 45-57 (p. 19) ;
`examen.yaml` ne les porte pas.

### 1.3 Hors cadre, qu'on n'enseigne pas

**[DÉDUIT]** marque ce qui vient d'un silence du cadre.
- **L'expression Z = √((R + r)² + (Lω − 1/(Cω))²)**, la représentation de Fresnel, les impédances complexes : le cadre
  écrit seulement Z = U/I (§10 point 1). Les outils s'en servent pour calculer les courbes ; elle n'est **jamais
  affichée**. Z₀ = R + r à la résonance se démontre par la puissance (`z-r`), sans elle.
- **Le signe de φ, « inductif » et « capacitif »** [DÉDUIT] : le cadre écrit |φ|. La leçon lit laquelle des deux
  courbes passe la première par son maximum, sans vocabulaire (§10 point 4).
- **U_C = Q·U à la résonance** [DÉDUIT] : le cadre dit « Reconnaitre le phénomène de surtension » ; la relation n'est
  pas posée (§10 point 5).
- **Q = (1/(R + r))·√(L/C)**, ΔN = (R + r)/(2πL) [DÉDUIT] : seule Q = N₀/ΔN est au cadre.
- **Le régime transitoire** : montré une fois (`i0-pari`), nommé, jamais étudié (§10 point 6).
- **Le décibel** : « à −3 dB » est l'étiquette du cadre, définie par I ≥ I₀/√2 ; aucune définition du dB (§10
  point 9).
- **La résonance mécanique** (M7, `pc-sm` 1.4.4.29-30) : autre leçon, au second semestre.
- **Le circuit d'accord d'un récepteur** (LC parallèle, sujets PC 2010 N et 2012 R) : leçon `ondes-em-modulation`
  (E5).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 36 étapes | non publiée | toutes | non publiée |
| Capacités | aucune | 1.3.3.15 à 1.3.3.26 | aucune |
| TP de l'annexe | aucun | l. 557 | aucun |
| Au bac (sujets transcrits) | | **aucun** (SM 2026 N décrit, non transcrit, §9.3 point 1) | |

La coquille déclare les filières SM-A et SM-B ; la page d'exercices ne tire que pour `pc-sm`. La leçon n'est pas
proposée aux PC et SVT (pas une ligne « pas à ton programme » : la leçon entière ne l'est pas).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`gbf-pari`** : le circuit de rlc-libre (L = 0,10 H, C = 10 µF, R + r = 20 Ω), laissé seul, oscille à N₀ ≈ 159 Hz.
   On remplace l'interrupteur par un GBF réglé à **50 Hz**. En régime permanent, le courant oscille à 50 Hz, pas à
   159 Hz.
2. **`lodge-pari`** (histoire, B8 ; enrichissement, non noté au bac ; tag « années 1890 ») : Oliver Lodge décharge une
   bouteille de Leyde (celle de Savary, leçon précédente) dans un circuit ; à deux mètres, une seconde bouteille a
   son propre circuit, qu'un curseur modifie. La seconde ne déborde que pour **une** position du curseur.

**La question qui reste ouverte : si le circuit suit le rythme qu'on lui impose, pourquoi ne répond-il fort qu'à un
seul réglage ?**

**Le retour (`retour`, partie 10).** La courbe I(N) des deux résistances, et l'écran à N₀ : u et i en phase. Le
circuit suit toujours le rythme de l'excitateur, mais son amplitude dépend de l'écart entre ce rythme et le sien ;
elle est la plus grande quand N = N₀, et alors seules R et r limitent le courant. La seconde bouteille de Lodge
débordait quand son curseur lui donnait la fréquence propre de la première. La phrase forte : « Le GBF impose sa
fréquence ; le circuit répond le plus fort quand cette fréquence est la sienne. »

---

## 3. La chaîne des idées

1. Énigme : le courant oscille au rythme du GBF, pas à N₀ → 2. un résonateur ne répond fort qu'à un réglage (Lodge)
→ 3. libres, entretenues, forcées : seul le GBF impose une fréquence → 4. courant alternatif, valeurs efficaces
U = U_m/√2 → 5. u(t) et i(t) ont la même période mais sont décalées → 6. |φ| = 2πτ/T, τ décalage horaire → 7. Z = U/I,
en ohms, différente de R + r → 8. **au rythme propre**, l'amplitude se stabilise (I₀ = 100 mA) → 9. et u, i sont en
phase → 10. **balayer N** : I monte jusqu'à N₀ puis redescend, c'est la résonance d'intensité → 11. N₀ = 1/(2π√(LC))
→ (pause et rappel : Z₀ = U/I₀) → 12. **R ne déplace pas N₀**, elle abaisse le sommet → 13. **et élargit le pic** →
14. bande passante à I₀/√2, ΔN → 15. Q = N₀/ΔN → 16. Q baisse quand R monte → 17. surtension aux bornes de C →
18. p(t) = u·i → 19. P = U·I·cos φ (établie) → 20. facteur de puissance → 21. **pourquoi Z₀ = R + r** : U·I₀ =
(R + r)·I₀² → 22. pourquoi √2 : à N₁ et N₂, P = P₀/2 → 23. mesurer : U constante pendant le balayage → 24. retour →
25. au bac.

### 3.1 La figure-clé : la courbe de résonance I(N) (scène `courbe`, jeu `resonance`)

Valeurs (§9.1) : U = 2,0 V (efficace) ; L = 0,10 H ; C = 10 µF ; r = 10 Ω ; R = 10 Ω puis 40 Ω (R + r = 20 Ω puis
50 Ω) ; N₀ = 159 Hz ; axe N de 0 à 300 Hz (gradué tous les 50 Hz, sous-graduations 10 Hz), axe I de 0 à 120 mA. La
courbe est **calculée** (I = U/Z, Z calculée par les outils, jamais affichée) ; chaque point est posé à sa valeur.
Trois points sont déjà connus de l'élève quand la figure paraît : 50 Hz (7,0 mA, `gbf-pari`), 125 Hz (38 mA,
`impedance`), N₀ (100 mA, `i0-pari`).

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `balayage-pari` | les trois points connus, sans courbe ; au `reveal`, les points de 170 à 300 Hz un à un, puis de 60 à 150 Hz, puis la courbe qui les relie, le sommet marqué « N₀ » |
| 2 | `resonance` | au `reveal`, la courbe fantôme de L = 0,40 H, sommet à 80 Hz |
| 3 | `r-pari` | fantôme retiré ; au `reveal`, le sommet de la courbe R + r = 50 Ω seul (159 Hz, 40 mA) |
| 4 | `aigu-pari` | au `reveal`, la courbe 50 Ω entière, puis les deux courbes rapportées à leur hauteur (I/I₀) superposées |
| 5 | `bande` | retour aux deux courbes en mA, 50 Ω estompée ; au `reveal`, la droite I₀/√2 = 70,7 mA, N₁, N₂ et la double flèche ΔN |
| 6 | `facteur-q` | au `reveal`, l'étiquette « Q = 5,0 » |
| 7 | `q-r` | la courbe 50 Ω en avant, sa droite I₀/√2 = 28,3 mA, N₁ et N₂ lus ; au `reveal`, « Q = 2,0 » |
| 8 | `curseurs` | curseurs N et R ; l'encart des deux voies u(t), i(t) suit N |
| 9 | `demi-puissance` | la courbe 20 Ω et sa droite I₀/√2 ; au `reveal`, P₀ et P₀/2 en lecture |
| 10 | `retour` | les deux courbes, l'encart des voies à N₀ |

**Ses trois paris** : `balayage-pari` (au-delà de N₀, I continue-t-elle de monter ?), `r-pari` (R déplace-t-elle le
sommet ?), `aigu-pari` (une R plus grande rend-elle le pic plus aigu ?). Le pari central est `aigu-pari` : il sépare
« plus de résistance, résonance plus marquée » de « plus de résistance, résonance floue », que le TP de l'annexe
demande d'établir.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Le rythme imposé | Rythme | 2 |
| 3 | Deux courbes | Courbes | 3 |
| 4 | Au rythme propre | Propre | 2 |
| 5 | Balayer | Balayer | 3 |
| 6 | La résistance | Résistance | 6 |
| 7 | Aux bornes du condensateur | Condensateur | 1 |
| 8 | La puissance | Puissance | 5 |
| 9 | Mesurer | Mesurer | 1 |
| 10 | Retour à l'énigme | Retour | 1 |
| 11 | Au bac | Au bac | 5 |
| 12 | Bilan | Bilan | 4 |

Aucun nom de partie ne donne une réponse : la partie 7 ne s'appelle pas « Surtension », la partie 5 pas
« La résonance ». **36 étapes.** Notation : **P** pari de prédiction ; **Q** question (une `ok`, indice, second
essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 13ᵉ étape sur 36 (36 %)**, précédé
de la pause. A7 : les seules étapes sans action sont `retour`, `bac-ed` et `fin`, jamais deux de suite.

### 3.3 Conventions et notations (tenues partout)

- **N** pour la fréquence (le cadre écrit N₀ et ΔN ; les sujets PC d'accord écrivent f, §9.3 point 2), T = 1/N.
- **U, I** valeurs efficaces ; **U_m, I_m** amplitudes ; **I₀** intensité efficace à la résonance (bible) ; **Z₀** =
  U/I₀. Attention : en rlc-libre, U₀ était l'amplitude de u_C ; ici l'indice 0 dit « à la résonance » ou « propre ».
- **τ** : le décalage horaire entre deux maxima voisins de u(t) et i(t) (cadre, 1.3.3.17) ; dit « décalage horaire »
  à chaque emploi, pour le séparer de la constante de temps de RC et RL.
- **φ** : la phase de u par rapport à i ; on n'écrit que |φ| (cadre).
- **R + r** : la résistance totale (rlc-libre) ; jamais « R » seul pour le total.
- GBF : « générateur basse fréquence », fléché u(t) en convention générateur dans le sens de i. Y₁ aux bornes du GBF,
  Y₂ aux bornes de R (masse commune entre GBF et R ; signe de Y₂ : §9.3 point 7).
- « régime permanent » (le mot de RL, `dipole-rl-scenes-d.js`) ; « régime transitoire » nommé une fois.
- Fiches de mots (B10), à leur premier emploi : `frequencepropre` (`sav-test`), `gbf`, `forcees`, `excitateur`,
  `resonateur` (`gbf-pari`), `efficace` (`efficace`), `dephasage` (`phase`), `impedance` (`impedance`), `resonance`
  (`balayage-pari`), `acuite` (`aigu-pari`), `bandepassante` (`bande`), `facteurqualite` (`facteur-q`), `surtension`
  (`surtension-pari`), `puissanceinst` (`p-inst`), `puissancemoy` (`p-moy`), `facteurpuissance`
  (`facteur-puissance`).
- Formules détachées à 390 px : un seul « = » par rangée ; P = U·I·cos φ et Z₀ = U/I₀ = R + r tiennent sur une ;
  p(t) développée sur deux.

### 3.4 Les scènes : toutes copiées et adaptées

| Scène | Fichier source copié | Ce qui change |
|---|---|---|
| `circuit` | `rlc-libre-scenes-a.js` (lui-même copie de `dipole-rl-scenes-a.js` et du condensateur de `dipole-rc-scenes-a.js`) | **jeu `gbf`** : le générateur E et l'interrupteur K sont remplacés par un GBF (le cercle du générateur, un « ∿ » dedans, l'étiquette « GBF » et `N` affichée) ; flèche u(t) ; `amp` : un ampèremètre en série (le cercle du générateur, réduit, marqué A) ; `vol` : un voltmètre aux bornes du GBF (marqué V) ; `vc` : un voltmètre aux bornes de C ; `lec` : les lectures des appareils, cachées tant que `lec:0`. **Jeu `oscillo`** : Y₁ aux bornes du GBF (au lieu de C), Y₂ aux bornes de R (inchangé). **Jeu `lodge`** : copie du jeu `savary` (bouteille, fil) dédoublée : deux bouteilles, chacune dans sa boucle, à distance ; `cur` (0 → 1) : la position du curseur de la seconde boucle ; `etin` : l'étincelle à la lèvre de la seconde bouteille, posée seulement à la position accordée (dessin illustratif, aucune distance cotée) |
| `couple` | `rlc-libre-scenes-d.js` (copie de `dipole-rl-scenes-d.js`, dont le jeu `triangle` a déjà un générateur qui impose un courant périodique) | **jeu `force`** : le circuit `gbf` en haut ; dessous, la courbe du haut devient u(t) du GBF (encre), celle du bas i(t) (rouge, comme partout) ; même axe des temps (ms, gradué) ; paramètres `N` (Hz), `Rt` (Ω), `t`, `uc`, `ic`, `tr` (0 : régime permanent ; 1 : départ du repos, régime transitoire calculé), `dec` (la double flèche τ entre deux maxima voisins), `lect`. Les charges et lignes de champ restent (∝ q et ∝ \|i\|) |
| `courbe` | `rlc-libre-scenes-b.js` (jeux `bac23` pour l'écran à divisions et son coin d'étalonnage, `energies` pour une courbe et sa moyenne) et `dipole-rl-scenes-b.js` (jeu `voies` : deux tensions sur le même écran) | **jeu `ecran`** : écran 10 × 8, deux voies, coin d'étalonnage « 1 ms/div » ; `dec`, `perT` (doubles flèches τ et T) ; **jeu `resonance`** (figure-clé, §3.1) : points posés un à un (`pts` : liste de fréquences), `curve`, `Rt` (20 ou 50), `ghL` (fantôme L = 0,40 H), `nrm` (courbes rapportées à I₀), `bp` (droite I₀/√2, N₁, N₂, ΔN), `q`, `vo` (encart des deux voies, dessin de `voies`), `ctl:'nr'` ; **jeu `puissance`** : u(t), i(t), p(t) = u·i (copie de `energies` : trois courbes, une moyenne en pointillés `moy`) ; **jeu `bac26`** : le document I(N) de l'exercice sur les valeurs L, C de SM 2026 (axe 0-20 kHz, `bp`, `rep`) |
| `quiz`, `end` | `rlc-libre-scenes-c.js` | telles quelles, contenus seulement |

**Le manipulable de la fiche** (curseurs N et R, courbe et deux oscillogrammes) tient dans `courbe` jeu `resonance`
avec l'encart `vo` : le contrôle `ctl:'nr'` est une copie de `CTL.rlc` (`rlc-libre-moteur.js` l. 427-448) : deux
curseurs à crans, N ∈ {60, 80, 100, 120, 140, 150, N₀, 170, 180, 200, 250, 300} Hz (N₀ = 159 Hz est un cran exact),
R ∈ {10 ; 40} Ω ; « Montre-moi un exemple » ; `need` : N₀ atteint avec les deux R, et trois crans de N essayés.
Outils : copier `rlc-libre-outils.js` dans `rlc-force-outils.js` (L, C, r, R repris ; la constante interne
`Z = √(L/C)` y est renommée `ZC` pour ne pas croiser l'impédance).

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre ; ce qui n'apparaît qu'**après** ; les options
(✓ juste ; ✗ leurre → conception du §6). **Options nues**, même forme, longueurs voisines (A5) ; la raison va dans
`fb`, l'indice ou `apres`. Seules les copies du bilan portent une raison, dans les trois options.

**L'ordre des options des paris** (le moteur ne mélange pas les paris, `noyau.js`) :

| Pari | `gbf` | `lodge` | `decalage` | `i0` | `phase` | `balayage` | `r` | `aigu` | `surtension` |
|---|---|---|---|---|---|---|---|---|---|
| place de ✓ | 2 | 1 | 3 | 2 | 1 | 2 | 1 | 3 | 3 |

Trois fois en 1, trois en 2, trois en 3 ; jamais trois fois de suite au même rang ; `surtension` (rangé par
grandeur) a la juste à une extrémité.

### Partie 0 · Ce qu'il faut savoir (scène `circuit`, jeu `gbf`, GBF éteint)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis rlc-libre, 1.3.3.5) | « Ce qu'il faut savoir » ; « Le circuit de la leçon précédente » / « *L* = 0,10 H · *C* = 10 µF » ; le circuit, GBF éteint. Texte : « Laissé seul, ce circuit oscillait avec sa période propre T₀. » | `apres` : T₀ = 2π√(LC) = 6,3 ms ; « Sa [[frequencepropre\|fréquence propre]] N₀ = 1/T₀ = 1/(2π√(LC)) ≈ 159 Hz : 159 oscillations par seconde. » ; bouton « Je le sais : passer à l'énigme » | « T₀ = ? » ✓ 6,3 ms · ✗ 6,3 × 10² s (rl.+1 : 2π√(L/C)) · ✗ 6,3 s (rl.+9 : µF lu comme F) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `gbf-pari` · P (1.3.3.15) · `couple` jeu `force` | « L'énigme » ; « Un GBF dans le circuit » / « N₀ ≈ 159 Hz · GBF à 50 Hz » ; le circuit, le GBF à la place de K ; u(t) tracée (3 périodes, axe 0-60 ms gradué) ; **i(t) cachée** (`ic:0`). Texte : « On remplace l'interrupteur par un [[gbf\|GBF]] : il impose une tension sinusoïdale de fréquence 50 Hz. » | `ic` 0 → 1 : i(t) se trace (rouge), même période que u ; double flèche « T = 20 ms » ; lecture « I = 7,0 mA » ; `apres` : « Le circuit oscille au rythme du GBF : ce sont des [[forcees\|oscillations forcées]]. Le GBF est l'[[excitateur\|excitateur]], le circuit le [[resonateur\|résonateur]]. » | « En régime permanent, le courant oscille… » ✗ « à 159 Hz » (B-1) · ✓ « à 50 Hz » · ✗ « à 50 Hz et à 159 Hz mêlés » (+18, le transitoire pris pour le régime permanent). fb ✗1 : « Tu penses que le circuit garde son rythme. Seul, oui ; ici le GBF impose le sien. » |
| 3 `lodge-pari` · P · enrichissement · tag « années 1890 » · `circuit` jeu `lodge` | « Deux bouteilles » / sans valeur ; deux bouteilles de Leyde dans leurs boucles, le curseur de la seconde au repos (`cur:0`), aucune étincelle. Texte : « Oliver Lodge décharge une bouteille dans son circuit : c'est l'excitateur. Plus loin, une seconde bouteille a son propre circuit, qu'un curseur modifie : c'est le résonateur. » | `cur` 0 → 1 : le curseur parcourt sa course, une étincelle à **une seule** position ; `apres` : « Lodge écrit qu'un récepteur mal accordé ne résonne plus, plus ou moins complètement. » (§9.2) | « La seconde bouteille déborde d'une étincelle… » ✓ « pour une seule position du curseur » · ✗ « pour toutes les positions du curseur » (+20) · ✗ « d'autant plus que le curseur va loin » (+1). Puis la question ouverte du §2. |

### Partie 2 · Le rythme imposé (scène `circuit`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `libre-force` · Q (1.3.3.15, 1.3.3.16) · jeu `gbf` | « Libres ou forcées » / sans valeur. Texte : trois montages en une ligne chacun : un condensateur chargé se décharge dans la bobine ; un générateur u_G = k·i compense l'effet Joule ; un GBF impose sa tension. | `apres` : « Libres et entretenues, elles gardent la période propre. Forcées, elles prennent la fréquence de l'excitateur. » | « Les oscillations sont forcées quand… » ✓ « un GBF impose sa tension » · ✗ « u_G = k·i compense l'effet Joule » (+2) · ✗ « C se décharge dans la bobine » (+2, forme « toute oscillation a une cause qui la force »). Indice ✗2 : « Avec u_G = k·i, quelle était la période dans la leçon précédente ? » |
| 5 `efficace` · Q (annexe : « Intensité efficace et tension efficace ») · jeu `gbf`, `vol:1`, `lec:0` | « Courant alternatif » / « *U*_{m} = 2,8 V (lue à l'oscilloscope) » ; le voltmètre aux bornes du GBF, sa lecture cachée. Texte : « En mode alternatif, un voltmètre affiche la [[efficace\|valeur efficace]] : U = U_m/√2. » | `lec:1` : « 2,0 V » ; `apres` : « De même, I = I_m/√2. Les sujets donnent tantôt U, tantôt U_m : lis lequel. » | ✓ 2,0 V · ✗ 2,8 V (+3, forme « l'appareil lit le maximum ») · ✗ 1,4 V (+3, forme « la moitié »). |

### Partie 3 · Deux courbes

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `decalage-pari` · P (1.3.3.17) · `couple` jeu `force`, `N:125` | « Deux courbes » ; « Le GBF à 125 Hz » / « *U* = 2,0 V » ; u(t) tracée ; i(t) cachée ; aucun repère. Texte : « Le GBF passe à 125 Hz. Le courant prend cette fréquence. » | `ic` 0 → 1 : i(t) ; repère vertical sur un maximum de i, puis sur le maximum voisin de u ; `apres` : « Même période, mais décalées : i(t) passe par son maximum avant u(t). » | « Les maxima de u(t) et de i(t) arrivent… » ✗ « au même instant » (+4) · ✗ « à une demi-période d'écart » (+4, forme « opposition ») · ✓ « décalés d'une fraction de période » |
| 7 `phase` · Q (1.3.3.17) · `courbe` jeu `ecran` | entièrement rédigée au §5.2 | | |
| 8 `impedance` · Q (1.3.3.18, 1.3.3.19) · `circuit` jeu `gbf`, `amp:1`, `vol:1`, `lec:1` | « L'impédance » / « *N* = 125 Hz · *U*_{m} = 2,8 V · *U* = 2,0 V · *I* = 38 mA » ; les deux appareils et leurs lectures. Texte : « L'[[impedance\|impédance]] du circuit est Z = U/I. Elle se mesure en ohms. » | `apres` : « Z = 2,0/0,038 ≈ 53 Ω. Elle dépasse R + r = 20 Ω : à 125 Hz, le circuit s'oppose au courant plus que ses seules résistances. » | « Z = ? » ✓ 53 Ω · ✗ 20 Ω (+6) · ✗ 74 Ω (+7). Indices : ✗2 « R + r est la résistance totale ; Z se calcule avec ce que lisent les appareils. » ; ✗3 « U_m est une amplitude, I une valeur efficace : prends deux valeurs efficaces. » |

### Partie 4 · Au rythme propre (scène `couple`, jeu `force`, `N` = N₀)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 9 `i0-pari` · P (1.3.3.20) | « Au rythme propre » ; « Le GBF à *N*_{0} » / « *U* = 2,0 V · *R* + *r* = 20 Ω » ; `tr:1` (départ du repos), **u(t) cachée** (`uc:0`), i(t) cachée ; axe 0-60 ms. Texte : « Le GBF est réglé à N₀ : il pousse le circuit à son propre rythme. On le met en marche à t = 0. » | `seq` t : 0 → 60 ms : i(t) se trace, son amplitude monte puis se fixe ; repère « régime transitoire » sur les 40 premières ms ; lecture « I₀ = 100 mA » ; `apres` : « En régime permanent, l'intensité efficace se fixe : I₀ = 100 mA. » | « Au fil des oscillations, l'amplitude de i(t)… » ✗ « grandit sans limite » (B-4) · ✓ « grandit, puis se stabilise » · ✗ « grandit, puis s'éteint » (+18, forme « s'amortit comme en libre »). fb ✗1 : « Tu penses que pousser au bon rythme ajoute toujours. R et r dissipent à chaque période : l'amplitude monte jusqu'à ce que la perte égale l'apport. » |
| 10 `phase-pari` · P (1.3.3.17, 1.3.3.20) | « En phase ? » / « *N* = *N*_{0} » ; régime permanent (`tr:0`) ; u(t) tracée ; i(t) cachée. Avant : à 125 Hz, i(t) passait la première (`decalage-pari`). | i(t) se superpose ; repère vertical commun sur deux maxima ; `apres` : « À la résonance, u(t) et i(t) sont en phase : τ = 0, φ = 0. » | « À N₀, le décalage horaire τ entre u(t) et i(t)… » ✓ « s'annule » · ✗ « vaut un quart de période » (+24) · ✗ « est le plus grand » (+24, forme « la résonance maximise tout ») |

### Partie 5 · Balayer (scène `courbe`, jeu `resonance`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `balayage-pari` · P (1.3.3.20) | entièrement rédigée au §5.1 | | |
| 12 `resonance` · Q (1.3.3.20) | « La résonance d'intensité » / « *L* = 0,10 H · *C* = 10 µF » ; la courbe et son sommet à N₀. Texte : « La résonance a lieu à N₀ = 1/(2π√(LC)). On remplace la bobine par une bobine de 0,40 H, de même résistance ; C ne change pas. » | `ghL:1` : la courbe fantôme, sommet à 80 Hz ; `apres` : « L quatre fois plus grande : √(LC) double, N₀ est divisée par deux. » | « La résonance a lieu à… » ✓ 80 Hz · ✗ 40 Hz (+9) · ✗ 318 Hz (+9, forme « N₀ croît avec L »). Indice ✗2 : « L est sous une racine. » |
| 13 `rappel` · V (pause, A8) · `circuit` jeu `gbf`, `amp:1`, `lec:0` | texte : « Mi-parcours : une pause, puis un rappel. » « Rappel » / « *U* = 2,0 V · *N* = *N*_{0} » ; lecture de l'ampèremètre **cachée** ; **ni Z = U/I ni I₀ écrits**. L'étape joint deux faits : Z = U/I (partie 3), I₀ = 100 mA (partie 4). | `lec:1` : « 100 mA » ; « Z₀ = 20 Ω » | « À la résonance, Z₀ = ? » ✓ 20 Ω · ✗ 53 Ω (+8) · ✗ 0 Ω (B-4) |

### Partie 6 · La résistance (scène `courbe`, jeu `resonance`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 14 `r-pari` · P (1.3.3.20, 1.3.3.22) | « Une autre résistance » / « *R* + *r* = 50 Ω · *U* = 2,0 V » ; la courbe 20 Ω ; aucune trace de la nouvelle. Texte : « On remplace R = 10 Ω par R = 40 Ω. » | `pts` : le seul sommet de la nouvelle courbe (159 Hz, 40 mA) ; `apres` : « N₀ ne dépend que de L et C. R abaisse le sommet : I₀ = 40 mA. » | « Le sommet de la nouvelle courbe sera… » ✓ « à N₀, plus bas » · ✗ « à une fréquence plus basse » (B-2) · ✗ « à une fréquence plus haute » (B-2) |
| 15 `aigu-pari` · P (1.3.3.22 ; TP « acuité ») | « Plus pointue ? » / « 20 Ω et 50 Ω » ; la courbe 20 Ω, le seul sommet 50 Ω. Texte : « Pour comparer deux formes, on rapporte chaque courbe à sa hauteur : I/I₀. Une résonance est d'autant plus [[acuite\|aiguë]] que ce pic est étroit. » | la courbe 50 Ω entière ; puis `nrm` 0 → 1 : les deux courbes I/I₀ superposées, sommets à 1 ; `apres` (`fort`) : « Plus la résistance est grande, moins la résonance est aiguë. » | « Rapportée à sa hauteur, la courbe 50 Ω sera… » ✗ « plus étroite » (B-3) · ✗ « aussi étroite » (+12) · ✓ « plus large » |
| 16 `bande` · Q (1.3.3.22) | « La bande passante » / « *R* + *r* = 20 Ω · *I*_{0} = 100 mA » ; courbe 20 Ω, 50 Ω estompée ; droite cachée. Texte : « La [[bandepassante\|bande passante à −3 dB]] : les fréquences où I ≥ I₀/√2. Sa largeur : ΔN = N₂ − N₁. » | `bp:1` : droite 70,7 mA ; N₁ = 144 Hz, N₂ = 176 Hz ; double flèche ΔN | « ΔN = ? » ✓ 32 Hz · ✗ 55 Hz (B-7) · ✗ 17 Hz (+10). Indices : ✗2 « I₀/√2 = 70,7 mA, pas 50 mA. » ; ✗3 « ΔN va de N₁ à N₂, pas de N₀ à N₂. » |
| 17 `facteur-q` · Q (1.3.3.21) | même figure, ΔN = 32 Hz affichée. Texte : « Le [[facteurqualite\|facteur de qualité]] : Q = N₀/ΔN. » | « Q = 5,0 » | ✓ 5,0 · ✗ 0,20 (+11) · ✗ 2,9 (B-7, avec ΔN = 55 Hz) |
| 18 `q-r` · Q (1.3.3.21, 1.3.3.22) | « Q et la résistance » / « *R* + *r* = 50 Ω » ; courbe 50 Ω en avant, droite I₀/√2 = 28,3 mA, lectures « *N*_{1} = 124 Hz · *N*_{2} = 204 Hz ». | « Q = 2,0 » ; `apres` (`fort`) : « R grande, Q petit : la résonance est floue. R petite, Q grand : elle est aiguë. » | « Q = ? » ✓ 2,0 · ✗ 5,0 (+12) · ✗ 0,50 (+11) |
| 19 `curseurs` · M (1.3.3.17, 1.3.3.20, 1.3.3.22) · `ctl:'nr'`, `vo:1` | curseurs N et R ; l'encart des deux voies ; lecture « τ = …, \|φ\| = …, I = … ». `need` : N₀ avec les deux R, et trois crans de N. Texte : « Fais varier N, puis R. Regarde le décalage. » | `fort` : « À N₀, u et i sont en phase pour toute R ; loin de N₀, le décalage grandit et I baisse. » | (manipulation) |

### Partie 7 · Aux bornes du condensateur (scène `circuit`, jeu `gbf`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `surtension-pari` · P (1.3.3.23) · `vc:1`, `lec:0` | « Aux bornes du condensateur » / « *N* = *N*_{0} · *U* = 2,0 V » ; un voltmètre aux bornes de C, lecture cachée. Texte : « Le GBF fournit 2,0 V efficaces. On mesure la tension efficace U_C du condensateur. » | `lec:1` : « U_C = 10 V » ; `apres` : « C'est une [[surtension\|surtension]] : à la résonance, U_C dépasse la tension du GBF. Les tensions efficaces ne s'additionnent pas : u_C(t) et L·di/dt se compensent à chaque instant. » | « U_C sera… » ✗ « inférieure à 2,0 V » (+13) · ✗ « égale à 2,0 V » (+13) · ✓ « supérieure à 2,0 V ». fb ✓ : « Oui : 10 V. Un condensateur prévu pour 6 V ne le supporterait pas. » |

### Partie 8 · La puissance (scène `courbe`, jeu `puissance`, puis `circuit`, puis `resonance`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 21 `p-inst` · Q (1.3.3.24) · `puissance` | « La puissance » / « *N* = 125 Hz » ; u(t) et i(t) ; p(t) cachée. Texte : « À chaque instant, le GBF fournit de l'énergie au circuit. » | `p` 0 → 1 : p(t) = u·i se trace, négative sur une partie de chaque période ; `apres` : « La [[puissanceinst\|puissance instantanée]] p(t) = u(t)·i(t) est parfois négative : C et L rendent au GBF une part de ce qu'ils ont reçu. » | « La puissance reçue à l'instant t : » ✓ p(t) = u(t)·i(t) · ✗ p(t) = (R + r)·i(t)² (+14) · ✗ p(t) = U·I (+16) |
| 22 `p-moy` · D puis Q (1.3.3.25) · `puissance` | même figure, moyenne cachée. Lignes : u = U√2·cos(ωt + φ), i = I√2·cos(ωt) (r : valeurs efficaces, phase de u par rapport à i) ; p = 2U·I·cos(ωt + φ)·cos(ωt) (r : p = u·i) ; cos a·cos b = ½[cos(a − b) + cos(a + b)] (r : trigonométrie). La question reste cachée jusqu'à la 3ᵉ ligne. | `moy:1` : la droite de la moyenne ; `apres.tex` : P = U·I·cos φ ; `apres.html` : « cos(2ωt + φ) a une moyenne nulle sur une période. » ; fiche [[puissancemoy\|puissance moyenne]] | « p(t) = ? » ✓ U·I·cos φ + U·I·cos(2ωt + φ) · ✗ 2U·I·cos φ + 2U·I·cos(2ωt + φ) (+15) · ✗ U·I + U·I·cos(2ωt + φ) (+16) |
| 23 `facteur-puissance` · Q (1.3.3.25, 1.3.3.26) · `circuit` jeu `gbf`, `lec:1` | « Le facteur de puissance » / « *U* = 2,0 V · *I* = 38 mA · \|φ\| = 67,5° » . Texte : « cos φ est le [[facteurpuissance\|facteur de puissance]]. » | `apres` : « P = 2,0 × 0,038 × cos 67,5° ≈ 29 mW. Une puissance moyenne reçue négative signale une calculatrice en radians. » | « P = ? » ✓ 29 mW · ✗ 76 mW (+16) · ✗ −3,4 mW (B-6) |
| 24 `z-r` · D puis Q (1.3.3.18, 1.3.3.25, 1.3.3.26) | entièrement rédigée au §5.3 | | |
| 25 `demi-puissance` · Q (1.3.3.22, 1.3.3.25) · `resonance`, `bp:1` | « Pourquoi √2 » / « *R* + *r* = 20 Ω · *I*_{0} = 100 mA » ; la courbe et la droite I₀/√2 ; aucune puissance affichée. Texte : « Toute l'énergie reçue est dissipée dans R et r : P = (R + r)·I². À la résonance, P₀ = 0,20 W. » | lectures « P₀ = 0,20 W », « P = 0,10 W » à N₁ et N₂ ; `apres` (`fort`) : « La bande passante est la bande où le circuit reçoit au moins la moitié de P₀ : d'où I₀/√2, et non I₀/2. » | « À N₁, où I = I₀/√2, P vaut… » ✓ 0,10 W · ✗ 0,14 W (+10b) · ✗ 0,050 W (B-7) |

### Partie 9 · Mesurer (scène `circuit`, jeu `oscillo`, `amp:1`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 26 `montage` · Q (1.3.3.22 ; TP 4) | « Mesurer » / « voie *Y*_{1} aux bornes du GBF · voie *Y*_{2} aux bornes de *R* » ; le montage complet. Texte : « Pour tracer I(N), on change N au GBF et on lit I à l'ampèremètre. » | `apres` : « Si U changeait avec N, I changerait aussi pour cette raison, et la courbe ne dirait plus rien du circuit. Y₂ donne u_R = R·i, l'image de i. » | « Entre deux mesures, on garde constante… » ✓ « la tension efficace U du GBF » · ✗ « l'intensité efficace I » (+19) · ✗ « le décalage horaire τ » (+19) |

### Partie 10 · Retour à l'énigme

27 `retour` · `courbe` jeu `resonance`, les deux courbes, `vo:1` à N₀ · texte du §2 (retour), sans action ;
`fort` cité au §2 ; un rappel de ce que l'élève avait parié à `gbf-pari` (comme `rappelSavary` de rlc-libre).

### Partie 11 · Au bac (voir §7 ; scène `courbe`, jeu `bac26`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 28 `bac` · Q (1.3.3.18, 1.3.3.20) | « Au bac » ; « Exercice sur les valeurs de SM 2026 N » / « *L* = 2,5 mH · *C* = 120 nF · *U* = 5,0 V » ; le document I(N) (0-20 kHz) ; les trois questions de la leçon (§7.1), **non présentées comme celles du sujet**. | `apres` : « À la résonance, Z₀ = U/I₀ = R + r : une lecture et une division. » | « Pour la question b, premier geste ? » ✓ « lire I₀ au sommet de la courbe » · ✗ « écrire Z avec L, C et ω » (+21) · ✗ « lire I en un point, puis U/I » (+6). Indices : ✗2 « Le cadre ne donne que Z = U/I. Où U/I vaut-elle R + r ? » ; ✗3 « Hors de N₀, U/I n'est pas R + r. » |
| 29 `bac-ed` · D commenté | lignes du §7.1, raisons écrites comme la pensée d'un expert | | (sans action) |
| 30 `bac2-n0` · Q (1.3.3.20) | « À toi » / « même *L*, même *C* · *R* + *r* = 25 Ω » ; le document, nouvelle courbe cachée. | la nouvelle courbe, sommet au même N₀ | « N₀ = ? » ✓ 9,2 kHz · ✗ 4,6 kHz (B-2, N₀ ∝ R) · ✗ 18 kHz (B-2, N₀ ∝ 1/R) |
| 31 `bac2-n2` · Q (1.3.3.21) | « *Q* = 5,8 · *N*_{1} = 8,43 kHz » ; N₂ non marquée. | flèche ΔN ; N₂ marquée | « N₂ = ? » ✓ 10,0 kHz · ✗ 1,6 kHz (+22) · ✗ 10,8 kHz (+22b) |
| 32 `bac2-p` · Q (1.3.3.25) | « *U* = 5,0 V · *R* + *r* = 25 Ω » ; la résonance marquée. | `apres` : I₀ = U/(R + r) = 0,20 A ; P = U·I₀·cos 0 = 1,0 W ; « contrôle : (R + r)·I₀² = 1,0 W » | « P à la résonance = ? » ✓ 1,0 W · ✗ 2,0 W (+7) · ✗ 0,71 W (+23) |

### Partie 12 · Bilan (scènes `quiz`, `end`) : trois copies, dont une juste

Question commune : « Cette copie a-t-elle une erreur ? » ; les trois options portent chacune une raison ; « aucune »
est juste une fois (`q3`).

| Clé | Avant | Options |
|---|---|---|
| 33 `q1` · V (1.3.3.22) | « Copie : “I₀ = 80 mA. Je trace I = I₀/2 = 40 mA et je lis ΔN entre les deux points.” » | ✓ « oui, la droite : I₀/√2 = 57 mA » · ✗ « oui, il fallait I₀/4, la moitié de la puissance » (+10b) · ✗ « aucune : −3 dB, c'est la moitié » (B-7) |
| 34 `q2` · V (1.3.3.18, 1.3.3.20) | « Copie : “À la résonance, L et C se compensent, donc Z₀ = 0 et I₀ est infinie.” » | ✓ « oui : R et r restent, Z₀ = R + r » · ✗ « oui : il reste R, Z₀ = R » (+17) · ✗ « aucune : rien ne limite le courant » (B-4) |
| 35 `q3` · V (1.3.3.15, 1.3.3.20) | « Copie : “Le courant a la fréquence du GBF. N₀ = 1/(2π√(LC)) ne dépend pas de R.” » | ✓ « aucune : excitateur et N₀ sont bien placés » · ✗ « oui : le courant a la fréquence N₀ » (B-1) · ✗ « oui : N₀ dépend aussi de R » (B-2) |
| 36 `fin` · `end` | six lignes : forcées, à la fréquence de l'excitateur ; U = U_m/√2, Z = U/I en Ω ; \|φ\| = 2πτ/T, τ décalage horaire ; résonance à N₀ = 1/(2π√(LC)), u et i en phase, Z₀ = R + r ; bande passante à I₀/√2, Q = N₀/ΔN, R grande ⇒ Q petit ; P = U·I·cos φ. Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `balayage-pari` · pari de prédiction, premier pari de la figure-clé (étape 11)

- **Partie** : Balayer. **Scène** `courbe`, jeu `resonance`,
  `set: { Rt: 20, pts: [50, 125, 159.15], curve: 0, bp: 0, ghL: 0, nrm: 0, vo: 0 }`. Titre « On balaie *N* » ;
  sous-titre « *U* = 2,0 V · *R* + *r* = 20 Ω ». Axes N (0-300 Hz) et I (0-120 mA) ; trois points : (50 Hz ; 7,0 mA),
  (125 Hz ; 38 mA), (N₀ ; 100 mA), chacun étiqueté par l'étape qui l'a donné. **Aucune courbe.**
- **Ce que l'élève a sous les yeux** : la figure ; l'étape précédente (`phase-pari`, u et i en phase à N₀). Les trois
  points montent : « toujours plus haut quand N augmente » se défend ; « un sommet à N₀ » aussi (Lodge, `lodge-pari`).
  Le mot « résonance » n'a pas encore paru.
- **Texte** : « On garde U = 2,0 V et on fait varier la fréquence du GBF de 50 à 300 Hz. Trois points sont déjà
  connus. »
- **Question** (`BET`, ✓ en 2) : « Au-delà de N₀, quand N continue d'augmenter, I… »
  1. « continue d'augmenter » · fb : « Tu as prolongé la montée. Le circuit répond le plus fort à son propre rythme :
     plus loin, il répond moins. »
  2. « diminue » · fb : « Oui : I passe par un maximum à N₀, puis redescend. »
  3. « reste égale à I₀ » · fb : « Tu penses qu'une fois N₀ atteinte, le circuit garde son maximum. Il le perd dès
     qu'on s'en écarte, d'un côté comme de l'autre. »
- **Révélation** : `seq` `pts` : 170, 180, 200, 250, 300 Hz un à un (300 ms chacun), puis 60, 80, 100, 120, 140,
  150 Hz ; puis `curve` 0 → 1 (900 ms) ; le repère « *N*_{0} » et la lecture « 100 mA » au sommet, à la fin.
- **Après** (`fort`) : « Le circuit répond le plus fort à sa fréquence propre : c'est la
  [[resonance|résonance d'intensité]]. »
- Conceptions : (1) +1, leurre principal ; (3) +1, forme « palier ». Capacité 1.3.3.20. Le fait revient dans `r-pari`
  (14), `curseurs` (19), `retour` (27).

### 5.2 `phase` · question, le piège des deux τ (étape 7)

- **Partie** : Deux courbes. **Scène** `courbe`, jeu `ecran`, `set: { N: 125, Rt: 20, dec: 0, perT: 0 }`. Titre
  « L'écran » ; sous-titre « *L* = 0,10 H · *R* + *r* = 20 Ω · 1 ms/div ». Écran 10 × 8 ; voie Y₁ : u(t) (encre,
  1 V/div) ; voie Y₂ : u_R(t) = R·i(t) (rouge, 0,2 V/div) ; une période = 8 divisions ; le maximum de u_R précède
  celui de u de 1,5 division. **Aucune double flèche.**
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; `decalage-pari` (les courbes sont décalées). L/(R + r)
  se calcule avec le sous-titre : c'est le leurre de B-5, et il doit être possible.
- **Texte** : « Le GBF est à 125 Hz. Le [[dephasage|déphasage]] se tire du décalage horaire τ entre deux maxima
  voisins : |φ| = 2π·τ/T. »
- **Question** (Q, options mélangées) : « |φ| = ? »
  1. ✓ « 3π/8 rad » · fb : « Oui : τ = 1,5 div = 1,5 ms et T = 8 div = 8,0 ms ; 2π × 1,5/8 = 3π/8 rad. »
  2. ✗ « 5π/4 rad » · fb : « Tu as pris pour τ la constante de temps L/(R + r) = 5 ms. Ici τ est un décalage lu sur
     l'écran. » · indice : « Compte les divisions entre deux maxima voisins des deux voies. »
  3. ✗ « 3/16 rad » · fb : « Tu as calculé τ/T. Le rapport donne une fraction de tour : multiplie par 2π. » ·
     indice : « Un décalage d'une période entière vaut 2π. »
- **Révélation** : `perT` 0 → 1 : double flèche « T = 8 div » ; `dec` 0 → 1 : double flèche « τ = 1,5 div » entre
  le maximum de u_R et le maximum voisin de u (l'étiquette après le trait).
- **Après** : `tex` |φ| = 2π·τ/T ; `html` : « 3π/8 rad ≈ 1,18 rad, soit 67,5°. Ici i(t) passe la première. Le τ de
  cette formule est un décalage horaire ; celui de RC et RL est une constante de temps. »
- Conceptions : (2) B-5, leurre principal ; (3) +5. Capacité 1.3.3.17. Revient dans `phase-pari` (10),
  `facteur-puissance` (23), gabarit 2.

### 5.3 `z-r` · dérivation avec une ligne choisie, le pourquoi de la résonance (étape 24)

- **Partie** : La puissance. **Scène** `circuit`, jeu `gbf`, `set: { amp: 1, vol: 1, lec: 0, N: 159.15 }`. Titre
  « Pourquoi *Z*_{0} = 20 Ω » ; sous-titre « *R* + *r* = 20 Ω · *N* = *N*_{0} ». Le circuit, appareils sans lecture.
- **Ce que l'élève a sous les yeux** : la figure ; `rappel` (Z₀ = 20 Ω mesurée) ; `phase-pari` (φ = 0 à N₀) ;
  `p-moy` (P = U·I·cos φ). La coïncidence 20 Ω = R + r n'a jamais été expliquée.
- **Texte** : « Sur une période, C et L rendent ce qu'ils reçoivent : seules R et r dissipent. »
- **`deriv`** :
  1. P = U·I·cos φ · r : « la puissance moyenne reçue (`p-moy`) »
  2. P = (R + r)·I² · r : « l'effet Joule dans R et r, seules à dissiper »
  3. à la résonance, φ = 0 et cos φ = 1 · r : « u et i en phase (`phase-pari`) »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 3ᵉ ligne) : « Donc, à la résonance, Z₀ = U/I₀ vaut… »
  1. ✓ « R + r » · fb : « Oui : U·I₀ = (R + r)·I₀², d'où U/I₀ = R + r. »
  2. ✗ « R » · fb : « Tu as oublié la résistance de la bobine. Elle dissipe comme R. » · indice : « Ligne 2 : qui
     dissipe ? »
  3. ✗ « 0 » · fb : « Tu penses que rien ne limite le courant à la résonance. La ligne 2 dit le contraire : R et r
     dissipent, P n'est pas nulle. » · indice : « Égale les lignes 1 et 2 avec cos φ = 1. »
- **Après** : `tex` Z₀ = U/I₀ = R + r ; `html` : « D'où I₀ = U/(R + r) = 100 mA : à la résonance, le circuit ne
  s'oppose au courant que par ses résistances. »
- Conceptions : (2) +17 ; (3) B-4, leurre principal. Capacités 1.3.3.18, 1.3.3.25, 1.3.3.26. Sert à `bac`, `bac-ed`,
  `bac2-p`, `q2`, gabarits 3, 7, 8.

---

## 6. Conceptions erronées → étapes (B5)

Sources : bible E4 (B-) ; rlc-libre (rl. ; I-8 de rlc-libre) ; ajoutées ici (+), avec leur raison. La notion n'a pas
d'inventaire dans `items.yaml`. **Cette table est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| B-1 | en régime forcé, le circuit oscille à sa fréquence propre | bible | `gbf-pari`, `q3` ; gabarit 4 |
| B-2 | N₀ dépend de R | bible | `r-pari`, `bac2-n0`, `q3` ; gabarits 1, 4 |
| B-3 | plus R est grande, plus la résonance est aiguë | bible | `aigu-pari` ; gabarit 5 |
| B-4 | à la résonance, l'intensité est infinie (Z₀ = 0) | bible | `i0-pari`, `rappel`, `z-r`, `q2` ; gabarit 3 |
| B-5 | τ décalage horaire confondu avec τ constante de temps | bible | `phase` ; gabarit 2 |
| B-6 | φ en degrés dans un cos calculé en radians | bible | `facteur-puissance` ; gabarit 6 |
| B-7 | bande passante lue à I₀/2 | bible (piège de copie) | `bande`, `facteur-q`, `demi-puissance`, `q1` ; gabarit 5 |
| rl.+1, rl.+9 | T₀ = 2π√(L/C) ; µF lu comme F | rlc-libre | `sav-test` ; gabarit 1 |
| +1 | la réponse croît avec N (ou plafonne) : pas de sommet | ajoutée (intuition « pousser plus vite ») | `balayage-pari`, `lodge-pari` |
| +2 | entretien ou décharge pris pour un régime forcé | ajoutée (miroir de I-8 de rlc-libre) | `libre-force` |
| +3 | la valeur efficace est le maximum, ou sa moitié | ajoutée | `efficace` ; gabarit 3 |
| +4 | u et i toujours en phase (loi d'Ohm), ou en opposition | ajoutée | `decalage-pari` |
| +5 | |φ| = τ/T : 2π oublié | ajoutée | `phase` ; gabarit 2 |
| +6 | Z = R + r à toute fréquence ; R + r = U/I lue hors de N₀ | ajoutée | `impedance`, `bac` ; gabarit 3 |
| +7 | valeurs maximales et efficaces mêlées (U_m/I, U_m·I_m) | ajoutée | `impedance`, `bac2-p` ; gabarits 3, 6 |
| +8 | Z ne dépend pas de N | ajoutée | `rappel` |
| +9 | N₀ ∝ 1/(LC) ou croissante avec L | ajoutée | `resonance` ; gabarit 1 |
| +10 | la demi-bande N₂ − N₀ prise pour ΔN | ajoutée | `bande` ; gabarit 5 |
| +10b | « moitié de la puissance » appliquée avec √2 ou 4 de travers | ajoutée | `demi-puissance`, `q1` |
| +11 | Q = ΔN/N₀ (rapport inversé) | ajoutée | `facteur-q`, `q-r` ; gabarit 5 |
| +12 | R change la hauteur du pic, pas sa largeur (Q indépendant de R) | ajoutée | `aigu-pari`, `q-r` ; gabarit 5 |
| +13 | les tensions efficaces s'additionnent : U_C ≤ U | ajoutée | `surtension-pari` ; gabarit 4 |
| +14 | p(t) = (R + r)·i² à chaque instant (l'échange L, C oublié) | ajoutée (rlc-libre) | `p-inst` ; gabarit 6 |
| +15 | le ½ du produit des cosinus oublié | ajoutée | `p-moy` ; gabarit 6 |
| +16 | cos φ oublié : P = U·I | ajoutée | `p-inst`, `p-moy`, `facteur-puissance` ; gabarit 6 |
| +17 | r oubliée : Z₀ = R | ajoutée (rl. +11 de rlc-libre) | `z-r`, `q2` ; gabarits 3, 8 |
| +18 | les oscillations forcées s'amortissent comme les libres, ou le transitoire pris pour le régime | ajoutée | `gbf-pari`, `i0-pari` |
| +19 | au balayage, garder I constante, ou rien | ajoutée (TP 4) | `montage` |
| +20 | une excitation assez forte fait toujours répondre le résonateur | pari d'histoire | `lodge-pari` |
| +21 | au bac, chercher la formule générale de Z (hors cadre) | ajoutée | `bac` ; gabarit 7 |
| +22, +22b | ΔN pris pour N₂ ; N₀ pris pour N₁ | ajoutée | `bac2-n2` ; gabarit 7 |
| +23 | cos φ = 1/√2 pris à la résonance (mêlé à la bande passante) | ajoutée | `bac2-p` |
| +24 | à la résonance, u et i en quadrature (comme u_C et i en libre), ou déphasage maximal | ajoutée (transfert de rlc-libre) | `phase-pari` |

**Un leurre principal par pari** (B5) : `gbf-pari` B-1, `lodge-pari` +20, `decalage-pari` +4, `i0-pari` B-4,
`phase-pari` +24, `balayage-pari` +1, `r-pari` B-2, `aigu-pari` B-3, `surtension-pari` +13. Toutes les conceptions
de la fiche (B-1 à B-7) ont un leurre dans la leçon.

---

## 7. Au bac (B6)

**Les sujets disponibles : aucun transcrit** (§9.3 points 1-3). Le seul sujet connu, SM 2026 N (NS 30F),
exercice 4, partie 2, est **décrit** par la bible (l. 890 : « N₀ à partir de L = 2,5 mH et C = 120 nF ; vérifier que
N₁ et N₂ délimitent la bande passante à −3 dB ; N₂ à partir de Q ; R à la résonance, R ≈ 50 Ω ») et par
`verification-pc.md` §6 (« N₀, bande passante à −3 dB, facteur de qualité, R à la résonance », 4,25 pt pour tout
l'exercice 4, RL et RLC libre compris). Aucun libellé, aucun barème de la partie 2 n'est connu. **Rien n'est donc
cité** : l'exercice ci-dessous est celui de la leçon, sur les valeurs L et C de ce sujet, et le dit à l'écran.

### 7.1 L'exemple commenté (la pensée d'un expert)

Données (L, C : SM 2026 selon la bible ; U et le document : choix d'auteur) : L = 2,5 mH, C = 120 nF, U = 5,0 V ;
document I(N) de 0 à 20 kHz, calculé pour R + r = 50 Ω (sommet 100 mA). Questions de la leçon : a. Calculer N₀.
b. Déterminer la résistance totale du circuit. c. Déterminer la largeur de la bande passante à −3 dB et en déduire Q.

- `bac` : le premier geste de b (§4).
- `bac-ed` (D commenté ; chaque `r` dit ce que l'expert regarde) :
  1. N₀ = 1/(2π√(LC)) = 1/(2π√(2,5·10⁻³ × 120·10⁻⁹)) ≈ 9,19·10³ Hz · r : « L et C seuls ; R n'y entre pas. Je
     convertis mH et nF avant tout. »
  2. Sommet lu : I₀ = 100 mA, vers 9,2 kHz · r : « contrôle : le sommet tombe bien à N₀. »
  3. R + r = Z₀ = U/I₀ = 5,0/0,100 = 50 Ω · r : « à la résonance seulement (`z-r`). L'expression littérale d'abord. »
  4. I₀/√2 = 70,7 mA : la droite · r : « −3 dB, c'est I₀/√2, pas I₀/2 (`demi-puissance`). »
  5. N₁ ≈ 7,7 kHz, N₂ ≈ 10,9 kHz, ΔN ≈ 3,2 kHz · r : « deux intersections, de part et d'autre de N₀. »
  6. Q = N₀/ΔN ≈ 9,19/3,2 ≈ 2,9 · r : « contrôle : Q > 1, le pic est visible ; il serait plus aigu avec moins de R. »

### 7.2 Le second exemple, que l'élève complète

Même L, même C, R + r = 25 Ω, U = 5,0 V ; donnés : Q = 5,8 et N₁ = 8,43 kHz. Trois lignes choisies : N₀ inchangée
(`bac2-n0`), N₂ = N₁ + N₀/Q (`bac2-n2`, forme « N₂ à partir de Q » que la bible attribue au sujet), P à la résonance
(`bac2-p`). Aucun barème (B6 : ni cité ni « indicatif », puisqu'aucun n'est affiché).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1).

---

## 8. Les exercices générés (`components/pilote/exercices/rlc-force.js`), huit gabarits

Format de `exercices/modele.js` : réponse calculée, chaque leurre porte `fb` et `erreur` (id du §6), chaque question
`sujet`. **Capacités : identifiants `pc-sm` seulement** ; la page d'exercices ne tire que pour SM. **Tirage commun** :
L ∈ [1 mH ; 1 H], C ∈ [10 nF ; 10 µF], gardés si N₀ ∈ [50 Hz ; 20 kHz] ; R + r gardée si Q ∈ [1,5 ; 10] (pic visible,
bande lisible) ; U ∈ {1,0 ; 2,0 ; 5,0 ; 6,0 ; 10} V ; une fois sur deux « on prend π² = 10 » [À VÉRIFIER : usage SM].
**Tolérances** : calcul depuis des valeurs imprimées, `tol.rel` 0,02 ; lecture d'une courbe I(N), N₁ et N₂ tombent
sur des sous-graduations, `tol.rel` 0,05, héritée par Q ; lecture d'écran, maxima sur des traits ou des
demi-divisions. **Rejet** : un leurre à moins de 2 % de la réponse, une coïncidence de chiffres, une réponse sur une
demi-unité du dernier chiffre. Jamais une question ne redonne une valeur qu'une précédente fait trouver.

**Niveaux d'habileté SM** (`pc-sm.yaml` l. 45-57, p. 19) : **R** « Utilisation des ressources » 45, **E**
« Application d'une solution expérimentale » 15, **P** « Résolution de problème » 40 ; le poids d'un niveau se répartit
également entre ses gabarits (R : 4 × 11,25 ; E : 2 × 7,5 ; P : 2 × 20).

| # | id | Niveau | Tirage et réponse | Capacités | Pièges (id du §6) |
|---|---|---|---|---|---|
| 1 | `force-n0` | R | L, C → N₀ ; ou N₀ (mesurée) et C → L ; R + r donnée en leurre de données | 1.3.3.20 | ω₀ pris pour N₀ ; 2π√(L/C) (rl.+1) ; préfixes (rl.+9) ; N₀ ∝ 1/(LC) (+9) ; N₀ calculée avec R (B-2) |
| 2 | `force-phase` | E | **document** : écran à deux voies, sensibilité ∈ {0,1 ; 0,2 ; 0,5 ; 1 ; 2} ms/div, T de 4 à 10 div, τ en demi-divisions : T, N, \|φ\| en rad ou en degrés ; quelle voie passe la première | 1.3.3.17 | 2π oublié (+5) ; τ/T inversé ; τ = RC ou L/R donnée dans l'énoncé (B-5) ; période lue sur une demi-période |
| 3 | `force-impedance` | R | U ou U_m, I ou I_m tirés → Z ; unité ; à la résonance, Z₀ → R + r, puis r avec R donnée | 1.3.3.18, 1.3.3.19 | valeurs mêlées (+7) ; Z = R + r hors résonance (+6) ; Z₀ = 0 (B-4) ; r oubliée (+17) ; efficace (+3) ; unité en S ou en V·A |
| 4 | `force-resonance` | R | vrai ou faux et QCM : libres, entretenues, forcées ; excitateur, résonateur ; fréquence du courant ; N₀ et R ; u, i en phase à N₀ ; I₀ finie ; reconnaître une surtension (U_C > U, valeurs tirées) | 1.3.3.15, 1.3.3.16, 1.3.3.20, 1.3.3.23 | B-1 ; +2 ; B-2 ; +24 ; B-4 ; +13 |
| 5 | `force-bande` | E | **document** : une ou deux courbes I(N) tirées (R + r tirées, mêmes L, C) : I₀, droite I₀/√2, N₁, N₂, ΔN, Q ; laquelle a la plus grande R ; R + r par Z₀ = U/I₀ | 1.3.3.21, 1.3.3.22, 1.3.3.20 | I₀/2 (B-7) ; demi-bande (+10) ; Q inversé (+11) ; R grande ⇒ aiguë (B-3) ; Q indépendant de R (+12) |
| 6 | `force-puissance` | R | U, I, \|φ\| (rad ou degrés) → P, cos φ ; p(t) = u·i parmi trois ; la ligne de l'établissement à choisir ; à la résonance P = U·I₀ = (R + r)·I₀² | 1.3.3.24, 1.3.3.25, 1.3.3.26 | cos φ oublié (+16) ; degrés et radians (B-6) ; ½ oublié (+15) ; p = (R + r)·i² (+14) ; valeurs max (+7) |
| 7 | `force-probleme` | P | **enchaîné, forme décrite de SM 2026 (§7)** : N₀ de L, C → R + r par U/I₀ lue → bande passante lue, Q → N₂ à partir de Q et N₁ → P à la résonance | 1.3.3.18, 1.3.3.20, 1.3.3.21, 1.3.3.22, 1.3.3.25 | +21 ; +6 ; B-7 ; +22 ; +22b ; +23 ; B-2 |
| 8 | `force-bobine` | P | **caractéristiques d'une bobine** (forme « caractéristiques d'une bobine et d'un condensateur », SM 2026 Ex. 4, intitulé seulement) : C connue, N₀ lue sur une courbe → L ; R connue, U et I₀ lus → r ; vérifier que u et i sont en phase sur un écran à N₀ ; Q, puis ΔN prévue | 1.3.3.17, 1.3.3.18, 1.3.3.20, 1.3.3.21 | +17 ; +9 ; B-2 ; +5 ; +11 |

**Couverture (B7)** : 1.3.3.15 (4), .16 (4), .17 (2, 8), .18 (3, 7, 8), .19 (3), .20 (1, 4, 5, 7, 8), .21 (5, 7, 8),
.22 (5, 7), .23 (4), .24 (6), .25 (6, 7), .26 (6). La leçon enseigne chacune (§1.2). **Renvois de `fin`** : rythme
imposé, excitateur, surtension → 4 ; N₀ → 1 ; déphasage → 2 ; impédance, efficaces → 3 ; bande passante, Q, R → 5 ;
puissance → 6 ; sujet complet → 7 et 8.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

Circuit de la leçon (rlc-libre) : √(LC) = √(0,10 × 10⁻⁵) = 1,000 ms ; T₀ = 6,283 ms ; **N₀ = 159,15 Hz** ;
ω₀ = 1 000 rad·s⁻¹ ; √(L/C) = 100 Ω. `sav-test` : leurres 2π × 100 = 628 s, 2π√(0,10 × 10) = 6,28 s.
I = U/Z avec Z = √((R + r)² + X²), X = 2πN·L − 1/(2πN·C) = 0,62832·N − 15 915,5/N (outils seulement).

R + r = 20 Ω, U = 2,0 V : I₀ = 100 mA (I_m = 141 mA). 50 Hz : X = −286,9, Z = 287,6 Ω, I = 6,95 → **7,0 mA**
(I_m = 9,8 mA, u_R crête 98 mV). 100 Hz : 20,3 mA. 120 Hz : 33,0 mA. 125 Hz : X = 78,540 − 127,324 = −48,784 ;
Z = √(400 + 2 379,9) = 52,72 Ω ; I = 37,93 → **38 mA** ; tan|φ| = 2,439, |φ| = 1,1816 rad (67,7°) ; τ = |φ|/(2πN) =
1,504 ms → 1,5 div à 1 ms/div, T = 8,0 ms = 8 div ; lu : 2π × 1,5/8 = 3π/8 = 1,178 rad (écart 0,3 %) ; leurres
L/(R + r) = 5 ms → 2π × 5/8 = 5π/4 = 3,93 rad, et 1,5/8 = 0,19 rad. 140 Hz : 61,4 mA. 150 Hz : X = −11,86,
I = 86,0 mA. 170 Hz : X = 13,19, I = 83,5 mA. 180 Hz : 63,0 mA. 200 Hz : X = 46,09, I = 39,8 mA. 250 Hz : 20,9 mA.
300 Hz : 14,6 mA. `efficace` : 2,8/√2 = 1,98 → 2,0 V ; leurres 2,8 et 1,4 V. `impedance` : 2,0/0,038 = 52,6 → 53 Ω ;
leurres 20 Ω et 2,83/0,038 = 74,4 → 74 Ω. `i0-pari` : λ = (R + r)/(2L) = 100 s⁻¹, enveloppe à 1 − e⁻⁵ = 99,3 % en
50 ms. `resonance` : L = 0,40 H, √(LC) = 2,0 ms, N₀′ = 79,6 → 80 Hz ; leurres 159/4 = 39,8 → 40 Hz, 2 × 159 =
318 Hz. `rappel` : 2,0/0,100 = 20 Ω ; leurres 53 et 0 Ω.

Bande passante (|X| = R + r) : 20 Ω : 1/(2Q) = 0,1, √1,01 = 1,004 99 ; N₁ = 144,03 Hz, N₂ = 175,86 Hz,
**ΔN = 31,83 → 32 Hz**, Q = 5,00 ; I₀/√2 = 70,7 mA. Leurre I₀/2 (|X| = √3 × 20 = 34,64) : 133,96 et 189,09 Hz,
ΔN = 55,1 → 55 Hz ; Q faux 159/55 = 2,9 ; demi-bande 175,9 − 159,2 = 16,7 → 17 Hz ; ΔN/N₀ = 0,20. 50 Ω (R = 40 Ω) :
I₀ = 40 mA, I₀/√2 = 28,3 mA ; 1/(2Q) = 0,25, √1,0625 = 1,030 78 ; N₁ = 124,26, N₂ = 203,84 Hz, ΔN = 79,6 → 80 Hz,
**Q = 2,0** ; leurres 5,0 et 0,50. Surtension : U_C = I₀/(C·ω₀) = 0,1/(10⁻⁵ × 1 000) = **10 V** ; bobine :
0,1 × √(10² + 100²) = 10,05 V ; U_R = 1,0 V.

Puissance (125 Hz) : P = 2,0 × 0,038 × cos 67,5° = 2,0 × 0,038 × 0,3827 = 29,1 → **29 mW** (vrai : 2 × 0,037 93 ×
0,379 3 = 28,8 mW = 20 × 0,037 93²) ; leurres U·I = 76 mW ; cos(67,5 rad) = cos(4,668 rad) = −0,044 3 →
−3,4 mW. p(t) : maximum U·I(cos φ + 1) = 0,105 W, minimum U·I(cos φ − 1) = −0,047 W. `demi-puissance` : P₀ = 20 ×
0,1² = 0,20 W = U·I₀ ; à N₁ : 20 × 0,005 = 0,10 W ; leurres 0,20/√2 = 0,14 W, 0,20/4 = 0,050 W.

SM 2026 (L, C) : LC = 3,0·10⁻¹⁰ ; √(LC) = 1,7321·10⁻⁵ s ; **N₀ = 9 188,8 Hz → 9,19 kHz** (avec π² = 10 :
1/√(1,2·10⁻⁸) = 9 128,7 Hz, à trancher par le sujet, §9.3 point 1) ; √(L/C) = 144,34 Ω. Exemple commenté
(R + r = 50 Ω) : Q = 2,887 ; 1/(2Q) = 0,173 2 ; √1,03 = 1,014 89 ; N₁ = 7 734 Hz, N₂ = 10 917 Hz ; ΔN = 3 183 Hz
(= 50/(2π × 2,5·10⁻³)) ; lu 7,7 et 10,9 kHz → 3,2 kHz → Q = 2,87 → 2,9. Second exemple (25 Ω) : Q = 5,774 (affiché
5,8) ; N₁ = 8 427 Hz (affiché 8,43 kHz), N₂ = 10 019 Hz ; N₂ = 8,43 + 9,19/5,8 = 10,01 → **10,0 kHz** ; leurres
9,19/5,8 = 1,58 → 1,6 kHz et 9,19 + 1,58 = 10,77 → 10,8 kHz ; `bac2-n0` leurres 4,6 et 18 kHz ; I₀ = 5,0/25 =
0,20 A ; P = 1,0 W ; leurres 2U·I₀ = 2,0 W et 1,0 × 0,707 = 0,71 W. Bilan : `q1` I₀/√2 = 80/1,414 = 56,6 → 57 mA.
**Aucun leurre ne coïncide avec une réponse.** Nombres qui reviennent : 20 Ω est la réponse de `rappel` puis la
donnée de `z-r` (où la question porte sur l'expression, pas sur 20) ; 2,9 est un leurre à `facteur-q` et la valeur de
Q de l'exemple commenté, dans deux contextes séparés par vingt étapes.

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `lodge-pari` (pari, B8 ; enrichissement) | **Affiché** : Oliver Lodge, années 1890, deux bouteilles de Leyde dans leurs circuits ; la seconde déborde quand elle est accordée sur la première, par un curseur ; un récepteur mal accordé « ne résonne plus, plus ou moins complètement ». **Non affichés** : la date de 1889, la Royal Institution, le brevet d'accord (1897 ou 1898 selon les sources), ce que le curseur modifie | Lodge, *Signalling across space without wires* (conférence du 1ᵉʳ juin 1894, [Project Gutenberg n° 69253](https://gutenberg.org/cache/epub/69253/pg69253-images.html), lu le 2026-12-11 : « I take two Leyden jars with circuits about a yard in diameter, and situated about two yards apart » ; « the surgings set up in the other can cause it to overflow if it is syntonised with the first » ; « if the receiver is not thus accurately syntonised with the source, it fails more or less completely to resound » ; le curseur : « altering the position of the slider ») ; [Science Museum Group, *Syntonic Leyden jars, 1880-1889*](https://collection.sciencemuseumgroup.org.uk/objects/co34842/syntonic-leyden-jars-1880-1889) (Royal Institution, mars 1889 ; « If the slider adjustment on the second jar was moved to a different position it failed to resonate ») | [V] pour le texte de 1894 (source primaire lue, via une numérisation) ; [S] pour 1889 et le curseur |
| 2. aucune autre dans le fil | Marconi (1901, bible E4 ①) : l'accord d'un poste relève de la modulation (E5) ; non utilisé ici | bible, Wikipédia | [S] (la bible écrit [V] sur la foi de Wikipédia) |
| — | **Tacoma Narrows (1940) : [L], jamais affiché** ni comme exemple ni comme copie fautive : c'est un flottement aéroélastique, pas une résonance forcée (bible E4 ②) ; le réfuter demanderait une physique hors cadre | [Wikipédia, Tacoma Narrows Bridge (1940)](https://en.wikipedia.org/wiki/Tacoma_Narrows_Bridge_(1940)), via la bible | [L] |

La passerelle du Millénaire (bible E4 ③) est une résonance mécanique : leçon « Systèmes oscillants », pas ici.

### 9.3 Sources et réserves (B9), à ne pas afficher tant que ce n'est pas levé

1. **SM 2026 N (NS 30F), exercice 4, partie 2** : statut [OFF-sujet] **de seconde main**. `verification-pc.md` §6 le
   décrit d'après une copie AdrarPhysic (pas un original du CNEE ; « en-tête et page 1 lus visuellement, texte
   extrait ; corrigé d'enseignant parcouru », §1 ; un corrigé imprime « NS 26F » [NC]). Les valeurs L = 2,5 mH,
   C = 120 nF, « R ≈ 50 Ω », « N₂ à partir de Q » ne sont que dans la bible (l. 890), sans ligne de sujet. **Non
   transcrit**, ni dans `docs/sujets/pc/` ni dans `_incoming/` ; libellés, figure, barème de la partie 2 et usage de
   « π² = 10 » inconnus. Conséquence : rien n'est cité, l'exercice de la leçon le dit (§7), et R + r = 50 Ω de
   l'exemple commenté est un choix d'auteur qui recoupe la note de la bible sans la confirmer.
2. **Recherche dans le sas** (`docs/sujets/_incoming/`, 26 fichiers, le 2026-12-11) : « impédance », « résonance »,
   « résonnance », « bande passante », « facteur de qualité », « facteur de puissance », « régime forcé »,
   « oscillations forcées », « excitateur », « résonateur », « efficace », « GBF » : **aucune occurrence sur le régime
   forcé**. Tous les sujets PC du sas sont de la filière PC (où le régime forcé n'est pas au cadre). Seules des
   questions voisines existent, hors de cette leçon : le **circuit d'accord LC parallèle** de pc-2012-r (Q1-2, L₁ pour
   160 kHz, f = 1/(2π√(L₁C₁)), transcription vérifiée) et l'encadrement de f₀ d'un circuit d'accord de pc-2010-n
   (l. 656-658) : ils relèvent de `ondes-em-modulation` et notent **f**, pas N. `docs/sujets/pc/` (filière PC) : la
   seule mention est le libellé de notion « RLC forcé/résonance » de `ondes-em-modulation` dans son README (l. 102),
   sans sujet. **Aucune question d'examen n'est inventée ici.**
3. **Les sujets SM 2019-2025** n'ont pas été dépouillés (bible E4 [NT]) : la forme réelle des questions (document
   I(N), écran à deux voies, vrai ou faux) est supposée d'après le cadre, pas d'après des sujets.
4. **La formule générale de Z** : les manuels SM la donnent-ils ? (bible [À VÉRIFIER]). Le plan ne l'affiche pas
   (§10 point 1).
5. **Prérequis** : la bible met M7 (résonance mécanique) en prérequis, mais « Systèmes oscillants » est au second
   semestre (`10-premier-semestre.md`) : la leçon définit excitateur et résonateur. La valeur efficace « collège »
   [À VÉRIFIER] : la leçon l'enseigne. La formule cos a·cos b (classe exacte en maths SM) [À VÉRIFIER].
6. **« Résonance d'intensité »** (annexe), « acuité » (TP 4), « bande passante à -3dB » (1.3.3.22) sont les mots du
   cadre ; « régime permanent » est celui de la leçon RL, pas relevé dans un sujet SM [À VÉRIFIER].
7. **Oscilloscope** : masse commune entre GBF et R, et signe de Y₂ (u_R ou −u_R selon l'ordre des dipôles) : déjà
   ouvert dans rlc-libre §9.3 point 9 ; ici, la leçon lit des maxima voisins et |φ|, que le signe ne change pas.
8. **Lodge** : l'année affichée est la décennie du texte lu (1894) ; 1889 (Science Museum) et le brevet (1897 ou
   1898) ne sont pas affichés ; ce que modifie le curseur n'est pas dit par les sources lues (le dessin ne l'affirme
   pas).
9. **« Un voltmètre en mode alternatif affiche la valeur efficace »** : vrai des appareils à valeur efficace vraie et,
   en sinusoïdal, des autres ; physique standard, non sourcée dans le dépôt.
10. **Le régime transitoire de `i0-pari`** : calculé par les outils (solution complète depuis le repos) ; à relire
    sur une capture : il ne doit montrer aucune oscillation à N₀ distincte visible (le circuit est accordé).
11. **`notions_app` vide** pour 1.3.3.15-26 dans `pc-sm.yaml` : à remplir dans une modification séparée du référentiel.
12. **Page de l'annexe** : `pc-sm.yaml` place « 3. Circuit RLC série » p. 22, la bible et `verification-pc.md` écrivent
    p. 23 ; à relire sur le scan.
13. **Le fichier de format** cité par la demande, `docs/refonte/02-format-lecon-v3.md`, n'existe pas : le format v3
    est dans `02-comprendre-en-profondeur.md` §4.

---

## 10. Décisions à prendre (le propriétaire les a déléguées ; chacune a un choix par défaut)

1. **Fresnel, complexes, formule générale de Z.** Hors cadre. **Par défaut : rien de tout cela à l'écran**, ni en
   note ; Z n'existe que comme U/I ; Z₀ = R + r se démontre par la puissance (`z-r`) ; la formule vit dans les outils.
   À rouvrir si les manuels SM la donnent comme exigible (§9.3 point 4).
2. **La partie « Au bac » sans sujet transcrit.** **Par défaut : exercice de la leçon sur les valeurs L, C de
   SM 2026 N, annoncé comme tel, sans citation ni barème** ; une ligne à ajouter à la file d'Antigravity :
   transcrire SM 2026 N (NS 30F) Ex. 4 sur un original, puis remplacer `bac`, `bac-ed` et les `bac2-*` par le texte
   du sujet (citations mot pour mot, barème imprimé).
3. **Valeurs.** **Par défaut : le circuit de rlc-libre** (L = 0,10 H, C = 10 µF, r = 10 Ω, R = 10 Ω puis 40 Ω ;
   N₀ = 159 Hz, Q = 5,0 puis 2,0), U = 2,0 V ; GBF à 50 Hz (énigme) et 125 Hz (écran, impédance, puissance). Raison :
   « le même circuit, un GBF à la place de K » porte l'énigme, et Q = 5 donne un pic lisible.
4. **Le signe de φ.** **Par défaut : |φ| seulement** (le cadre) ; l'écran dit laquelle des courbes passe la première,
   sans « inductif » ni « capacitif ».
5. **U_C = Q·U.** **Par défaut : non enseignée** ; la surtension est reconnue (10 V contre 2,0 V), comme le cadre
   l'écrit.
6. **Le régime transitoire.** **Par défaut : montré une fois** (`i0-pari`, où il porte le pari « sans limite ? »),
   nommé, jamais étudié ; partout ailleurs, régime permanent.
7. **Lodge.** **Par défaut : gardé comme enrichissement**, « années 1890 », sans brevet ni 1889 ; Tacoma jamais
   affiché ; Marconi laissé à la modulation.
8. **Les copies du bilan.** **Par défaut : trois copies dont une juste** (`q3`), comme ondes-progressives.
9. **« −3 dB ».** **Par défaut : étiquette du cadre définie par I ≥ I₀/√2**, sans définition du décibel ; le pourquoi
   du √2 par la puissance moitié (`demi-puissance`).
10. **Route et fichiers.** **Par défaut : `/pilote/rlc-force`, fichiers `rlc-force-*.js`, contenu
    `content/pc/rlc-force/`, gabarits `exercices/rlc-force.js`** ; filières SM-A et SM-B seulement ; `notions_app` de
    1.3.3.15-26 → `rlc-force` dans une modification séparée du référentiel.
11. **Scènes.** **Par défaut : copies adaptées seulement** (§3.4) ; les appareils de mesure sont le cercle du
    générateur réduit, marqué A ou V, pas un dessin nouveau.
12. **Notation.** **Par défaut : N (cadre) et non f** ; U, I efficaces ; U_m, I_m ; I₀ et Z₀ à la résonance ; τ
    « décalage horaire » à chaque emploi.

---

## 11. Défauts des plans précédents : comment ce plan les tient

- **La réponse lisible avant la question** : `gbf-pari` cache i(t) ; `i0-pari` cache u(t) (sinon `phase-pari` serait
  donné) ; `phase-pari` cache i(t) ; `balayage-pari` ne montre que trois points ; `r-pari` ne révèle que le sommet
  (sinon `aigu-pari` serait tranché) ; `rappel` cache l'ampèremètre et n'écrit ni Z = U/I ni I₀ ; `bande` cache la
  droite ; `surtension-pari` cache la lecture ; aucun nom de partie ne nomme une réponse.
- **Le vocabulaire (B10)** : chaque mot a sa fiche à son premier emploi (§3.3) ; « résonance » ne paraît qu'après
  `balayage-pari`, « surtension » qu'après `surtension-pari`.
- **Les options** : nues, même patron, longueurs voisines ; ordre fixé pour les paris (§4).
- **Les nombres** : recalculés par les outils ; leurres à plus de 2 % ; aucun leurre ne vaut une réponse (§9.1).
- **Le bac** : rien de cité tant que le sujet n'est pas transcrit ; aucun barème ; aucune phrase sur « le
  correcteur ».
- **À 390 px** : regarder `p-moy` (p(t) sur deux rangées), `z-r`, `bac-ed`.

## 12. Critiques traitées

À remplir après les relectures (exactitude, puis pédagogie).
