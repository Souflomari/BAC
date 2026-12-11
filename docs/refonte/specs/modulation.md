# Spec v3 : ondes électromagnétiques et modulation d'amplitude (`pc/ondes-em-modulation`)

> Plan d'auteur pour la leçon pilote `/pilote/modulation` (dossier de contenu `content/pc/ondes-em-modulation/`,
> fichiers `modulation-*.js`, gabarits `exercices/modulation.js`). Filières PC et SM ; **absente du cadre SVT**.
> Place dans l'année **contestée** (§1.1) : fin du semestre 1 dans le cours BIOF, début du semestre 2 dans le cours
> arabophone ([`10-premier-semestre.md`](../10-premier-semestre.md) l. 15, 22, 75-84, 195, 309 [SEC]). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md),
> `.claude/skills/lecon-pilote/SKILL.md` §2 et §5. Modèle de forme : [`ondes-progressives.md`](ondes-progressives.md).
> Fiche : bible E5 (`docs/bible/02-physique.md`, l. 967-1038), avec E1 (l. 641), E3 (l. 800), O3 (l. 376). Décision
> de filière : ADR 0052 point 4 (ce qui est SM seul va sous « Programme SM (utile pour tous) », avec « Passer à la
> suite »). Leçon minée, non portée : `content/pc/ondes-em-modulation/` (`lesson.md` R0-R6, `items.yaml` : dix
> `misconceptions`, `checkpoints.yaml`, `exercises.yaml`, `bank.yaml` : dix entrées, `spec-scene-modulation.md` : le
> banc de modulation et ses cinq paris S1-S5). Sujets : `docs/sujets/pc/ondes-em-modulation.md` (2017 N, 2021 N,
> 2023 N, 2025 N, vérifiés) et le sas `docs/sujets/_incoming/` (2010 N, 2010 R, 2012 R, 2015 N, 2022 R, 2023 R, 2025 R ;
> §7, §9.3).
>
> **Format** : 47 étapes, 44 actions (12 paris de prédiction, 25 questions à bonne réponse, 6 « Vérifie »,
> 1 manipulation ; 3 étapes sans action), 7 gabarits.
>
> **Aucune scène d'un type nouveau.** Deux scènes copiées et adaptées (jamais importées) : `courbe` (de
> `rlc-libre-scenes-b.js` : écran à divisions, coin d'étalonnage, double flèche ; avec les deux voies de
> `dipole-rl-scenes-b.js` jeu `voies` et de `ondes-progressives-scenes-b.js` jeu `oscillo`, et les curseurs de
> `dipole-rc-scenes-b.js`) et `circuit` (de `rlc-libre-scenes-a.js` : bobine en hélice, condensateur, résistance,
> flèches de tension ; le dessin de la cloche copié du jeu `cloche` de `ondes-progressives-scenes-a.js`). Plus `quiz`
> et `end` (de `rlc-libre-scenes-c.js`), telles quelles. Les jeux nouveaux et les symboles à dessiner sont au §3.4 ;
> la variante la plus économe au §10 point 1.
>
> **Tout nombre est à recalculer par le code** (`modulation-outils.js`). Les valeurs écrites ici sont des contrôles
> faits à la main, avec leur calcul (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà, et la place contestée du chapitre

**Les deux ordres d'enseignement** ([`10-premier-semestre.md`](../10-premier-semestre.md) §1.2, [SEC] AlloSchool) :
- cours **arabophone** PC/SM : ondes, nucléaire, RC, RL, RLC libre, RLC forcé (SM), chimie du S1, devoirs du S1,
  puis **ondes EM et modulation**, puis Newton ;
- cours **BIOF** PC : même ordre, mais « Ondes électromagnétiques » et « Modulation d'amplitude » sont **avant** les
  devoirs du S1 [DÉDUIT : vraisemblablement juste après le RLC, comme dans le cadre, où 1.3.4 suit 1.3.3]. Aucun
  devoir lu ne tranche (l. 84). Pour un élève BIOF, le chapitre se fait en ce moment (décembre-janvier).

**Ce que cela implique pour les prérequis.** Dans les deux ordres, sont déjà vus : les ondes mécaniques (O1, O2 : une
onde mécanique a besoin d'un milieu ; f = 1/T), la lumière (O3 : λ = c/ν, c = 3,00 × 10⁸ m·s⁻¹, 400 à 800 nm), le
dipôle RC (E1 : τ = RC, charge et décharge), le RL, le RLC libre (E3 : T₀ = 2π√(LC)). **Le RLC forcé (résonance,
bande passante, facteur de qualité) n'est vu qu'en SM** (`pc-sm.yaml` 1.3.3.15 à 1.3.3.26 ; absent de `pc-pc.yaml`),
et avant la modulation dans les deux ordres : la seule étape qui s'en sert est sous « Programme SM (utile pour tous) »
(§3.2, partie 11). Rien de la mécanique n'est requis. Prérequis encore à situer (§9.3) : la formule
cos a · cos b (maths de 1ère Bac ?), la diode (tronc commun ?), la limite d'audition vers 20 kHz.

La leçon teste en tête les deux outils dont elle a le plus besoin (`sav-f` : f = 1/T avec des ms ; `sav-lc` :
N₀ = 1/(2π√(LC))). τ = RC est rappelé dans le texte de `condensateur`, au moment où il sert.

**Le fil : « la porteuse transporte, l'amplitude porte le message ».** Le poste réglé sur 540 kHz fait entendre une voix
de quelques centaines de hertz (énigme). Une onde électromagnétique passe sans fil (`hertz-pari`) et dans le vide
(`vide-pari`), à la même fréquence de l'antenne émettrice à l'antenne réceptrice. Une voix seule ne se trie pas d'une
autre (`melange-pari`) : chaque station la confie à sa porteuse. Le multiplieur fait suivre s(t) à l'amplitude
(`enveloppe-pari`) ; l'enveloppe ne dépend pas de la porteuse (`porteuse-pari`) ; trop de message replie l'enveloppe
(`surmod-pari`). Le spectre range les stations côte à côte ; le circuit bouchon en choisit une ; la diode et le
condensateur suivent l'enveloppe (`rc-pari`) ; un condensateur en série ôte la composante continue. Retour : la voix.

### 1.2 Le nom et les capacités officielles

Chapitre « 4- Applications : » (PC, cadre p. 9, `pc-pc.yaml` l. 233-255) ; « 4- Applications : Production d'ondes
électromagnétiques et communication » (SM, cadre p. 9-10, `pc-sm.yaml` l. 246-268). Annexe des contenus, mot pour mot
(PC p. 21, `pc-pc.yaml` l. 515 ; SM p. 23, `pc-sm.yaml` l. 529) : « 4.1. Ondes électromagnétiques- Transmission
d'informations. », « 4.2. Modulation d'une tension sinusoïdale. », « 4.3. Modulation d'amplitude : Principe de
modulation d'amplitude- Principe de démodulation. », « 4.4. Réalisation d'un dispositif permettant de capter une
émission radio en modulation d'amplitude. » TP (PC « 4- Ondes électromagnétiques », p. 26, l. 544 ; SM « 5- Ondes
électromagnétiques », p. 27, l. 558) : « Etudier expérimentalement : o La modulation d'amplitude. o La démodulation
d'une tension modulée en amplitude. », « Réaliser un récepteur radio AM simple. »

| Id (PC et SM) | Libellé (mot pour mot, identique dans les deux cadres) | Étapes |
|---|---|---|
| `1.3.4.1` | Connaître les principales opérations nécessaires pour la transformation des informations en messages oraux ou écrits. | `chaine`, `retour` ; gabarit 7 |
| `1.3.4.2` | Connaître la vitesse de transmission des informations. | `celerite-em` ; gabarit 1 |
| `1.3.4.3` | Connaître que la lumière fait partie des ondes électromagnétiques et correspond à un domaine restreint de fréquences. | `lumiere` ; gabarit 1 |
| `1.3.4.4` | Connaître que pour une antenne émettrice, l'onde électromagnétique émise a la même fréquence que celle du signal électrique qui lui est transmis. | `hertz-pari` (`apres`), `meme-frequence` ; gabarit 1 |
| `1.3.4.5` | Connaître que dans une antenne réceptrice, l'onde électromagnétique engendre un signal électrique de même fréquence. | `hertz-pari`, `meme-frequence` ; gabarit 1 |
| `1.3.4.6` | Connaître l'expression mathématique d'une tension sinusoïdale. | `sinus`, `sav-f` ; gabarit 2 |
| `1.3.4.7` | Connaître que la transmission des informations par une onde électromagnétique se fait par transport d'énergie mais sans transport de matière. | `hertz-pari` (énergie), `vide-pari` (sans matière, sans milieu) ; gabarit 1 |
| `1.3.4.8` | Savoir qu'une antenne peut être utilisée comme émetteur et récepteur (cas d'un téléphone portable par exemple). | `meme-frequence` (`apres`), `vide-pari` ; gabarit 1 |
| `1.3.4.9` | Savoir qu'une modulation d'amplitude est de rendre l'amplitude du signal modulé fonction affine de la tension modulante. | `enveloppe-pari` (`apres`), `multiplieur` (`apres`), `q2`, `fin` ; gabarit 2 |
| `1.3.4.10` | Connaître les conditions à remplir pour éviter la surmodulation. | `surmod-pari`, `conditions` ; gabarits 2, 3 |
| `1.3.4.11` | Reconnaître les étapes de la modulation d'amplitude. | `multiplieur`, `role-U0`, `chaine` ; gabarits 2, 7 |
| `1.3.4.12` | Exploiter les différentes courbes obtenues expérimentalement. | `lire-F`, `entrees`, `porteuse-pari`, `taux`, `taux-num`, `bac`, `bac-ed` ; gabarit 3 |
| `1.3.4.13` | Reconnaître, à partir d'un schéma, les différents étages du montage de modulation et de démodulation d'amplitude. | `etages`, `bac2-role` ; gabarit 7 |
| `1.3.4.14` | Connaître le rôle des différents filtres utilisés. | `bouchon-pari`, `continue-pari`, `etages` ; gabarit 7 |
| `1.3.4.15` | Connaître et exploiter le spectre de fréquences. | `trois-raies`, `spectre-pari`, `stations`, `bande-sm`, `bac-ed` (3-3) ; gabarit 4 |
| `1.3.4.16` | Reconnaître les étapes de la démodulation. | `diode`, `condensateur`, `continue-pari`, `etages` ; gabarits 6, 7 |
| `1.3.4.17` | Connaître les conditions permettant d'obtenir une modulation d'amplitude et une détection d'enveloppe de bonne qualité. | `conditions`, `F-grand-pari`, `rc-condition`, `bac2-rc`, `q3` ; gabarits 3, 6 |
| `1.3.4.18` | Connaître le rôle sélectif du circuit bouchon LC pour la tension modulée. | `bouchon-pari`, `accord`, `bac2-c1` ; gabarit 5 |
| `1.3.4.19` | Reconnaître les constituants essentiels qui constituent le montage d'un récepteur radio AM, et leurs rôles dans la démodulation. | `diode`, `condensateur`, `rc-pari`, `rc-glisse`, `etages`, `bac2-role` ; gabarits 6, 7 |

Reprise d'une capacité d'un autre chapitre, sans la réenseigner : `1.1.3.4` « Connaître et exploiter la relation
λ = c / ν. » (O3 ; `lambda-voix`, `lumiere`).

**Ce qui diffère entre PC et SM** (relevé ligne par ligne, `pc-pc.yaml` l. 237-255 contre `pc-sm.yaml` l. 250-268) :
**aucun libellé**. Diffèrent seulement : le titre du chapitre (ci-dessus) ; les pages (PC p. 9 pour les dix-neuf ; SM
p. 9 pour 1.3.4.1 à 1.3.4.6, p. 10 pour 1.3.4.7 à 1.3.4.19) ; la page de l'annexe (21 contre 23) ; le numéro du TP (4
contre 5) ; les poids d'habileté (PC 50 / 15 / 35, SM 45 / 15 / 40, `pc-sm.yaml` l. 47-55) ; dans le sous-domaine
électricité (21 % dans les deux), la part « utilisation » et « résolution » (PC 10,5 et 7,35 ; SM 9,45 et 8,40,
`pc-sm.yaml` l. 66). Ce que la SM a en plus est **dans le chapitre voisin** (le RLC forcé, 1.3.3.15 à 1.3.3.26) : il
sert à une seule étape, `bande-sm`. **SVT** : aucun chapitre 1.3.4 ; la bible propose de ne pas offrir la leçon en SVT
(E5, « À trancher ») ; §10 point 14.

### 1.3 Hors de cette leçon, et pourquoi

**[DÉDUIT]** marque ce qui vient d'un silence du cadre.

- **La modulation de fréquence** (FM) [DÉDUIT] : aucun tiret. Elle n'apparaît que comme leurre (`enveloppe-pari`,
  `porteuse-pari` : « l'information serait dans la fréquence ») ; l'ancienne leçon la dit « hors programme ici »
  (`checkpoints.yaml` l. 163).
- **Le mode XY et le trapèze** : absents de tous les sujets transcrits (mesure de `spec-scene-modulation.md` §0.5 :
  une seule occurrence de « trapèze » dans `docs/sujets/`, un socle de tube). Le taux se lit par les extrema.
- **La conception quantitative des filtres** (fonction de transfert, fréquence de coupure, décibels) [DÉDUIT] : le
  cadre dit « Connaître le rôle des différents filtres » (1.3.4.14). Les filtres sont des étages : sélection,
  détection, passe-haut. La condition du détecteur compare des durées (T_p, τ, T_s) ; aucune ondulation n'est
  chiffrée.
- **Les composants actifs** (amplificateur, intérieur du multiplieur) [DÉDUIT] : le multiplieur est un rectangle « X »
  à deux entrées et une sortie, comme dans tous les sujets ; « Amplification » est une boîte, comme dans 2010 N, 2022 R
  et 2025 N.
- **La démodulation synchrone** (multiplier de nouveau par la porteuse) : aucun sujet, aucun tiret ; les sujets
  démodulent tous par diode et condensateur.
- **La propagation lointaine** (ionosphère, portée) : aucun tiret. La fiche Marconi (§9.2) la tait.
- **La taille d'une antenne en fonction de λ** (l'antenne « quart d'onde » de l'ancienne leçon, R1) : aucun tiret,
  aucun sujet (recherche « longueur de l'antenne », « λ/4 » dans `docs/sujets/` : rien). La leçon calcule λ = c/f
  (1.1.3.4) pour une voix et pour la porteuse ; la phrase « une antenne doit avoir une taille de l'ordre de λ » ne
  s'affiche qu'une fois sourcée (§9.3 point 3, §10 point 5).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 47 étapes | toutes ; `bande-sm` (partie 11) peut se passer | toutes | leçon non proposée (§10 point 14) |
| Capacités | 1.3.4.1 à 1.3.4.19 | idem, mot pour mot ; plus 1.3.3.20 à 1.3.3.22 réutilisées par `bande-sm` | aucune |
| TP de l'annexe | TP 4, p. 26 | TP 5, p. 27 | aucun |
| Au bac (sujets transcrits) | 2017 N, 2021 N, 2023 N, 2025 N (vérifiés) ; sas : 2010 N, 2010 R, 2012 R, 2015 N, 2022 R, 2023 R, 2025 R (§7) | aucun relevé (la bible cite SM R 2026, non transcrit) | sans objet |

---

## 2. L'énigme et son retour

**L'énigme (partie 1).** Un poste radio, une antenne, un haut-parleur ; le cadran dit **540 kHz**. Le haut-parleur fait
entendre une voix. Quelle est la fréquence du son qui en sort (`cadran-pari`) ? Quelques centaines de hertz : l'oreille
n'entend rien au-delà d'environ 20 kHz, et 540 kHz est 27 fois plus haut.

**La question qui reste ouverte : que veut dire « 540 kHz », et comment la voix voyage-t-elle avec ?**

**Le retour (`retour`, partie 14).** Le même poste, ouvert : antenne, circuit d'accord, diode et condensateur,
condensateur en série, haut-parleur ; sous chaque étage, sa tension (l'onde modulée, l'enveloppe au-dessus de zéro, la
voix centrée). Texte : « 540 kHz est la fréquence de la porteuse de la station. La voix est dans son amplitude. Le
circuit d'accord garde 540 kHz parmi toutes les ondes reçues ; la diode et le condensateur suivent l'enveloppe ; le
condensateur en série ôte la composante continue. » Phrase forte : « La porteuse transporte, l'amplitude porte le
message. »

---

## 3. La chaîne des idées

1. Énigme : le poste « sur 540 kHz » rend une voix de quelques centaines de hertz → 2. une onde électromagnétique
traverse la salle sans fil et apporte de l'énergie : l'anneau de Hertz étincelle ; antenne émettrice, antenne
réceptrice, **même fréquence** → 3. elle passe dans le vide (le téléphone sous cloche reçoit l'appel, le son ne sort
plus), à c = 3,00 × 10⁸ m·s⁻¹ ; la lumière en est un domaine étroit → 4. une voix envoyée seule : λ = 300 km ; et deux
voix reçues ensemble ne se séparent plus → on confie chaque voix à **sa porteuse** → 5. une tension sinusoïdale a trois
grandeurs : U_m, F, φ → 6. **le multiplieur fait suivre u(t) à l'amplitude** : l'enveloppe a la forme de s(t) ;
u_S = A[1 + m cos(2πft)] cos(2πFt), A = kP_mU₀, m = S_m/U₀ ; U₀ garde l'amplitude positive → 7. lire F, f, U₀, S_m sur
l'écran ; **l'enveloppe ne dépend pas de la porteuse** ; m par les extrema, A ≠ U₀ → (pause et rappel) → 8. **trop de
message** : S_m > U₀ replie l'enveloppe ; conditions m < 1 et F ≫ f → 9. le spectre : F − f, F, F + f ; deux stations se
rangent côte à côte → 10. le circuit bouchon garde la station de sa fréquence propre ; C = 1/(4π²LN₀²) → (11. SM : la
bande passante doit couvrir F ± f) → 12. démoduler : la diode garde les alternances positives, C se charge aux sommets
et se décharge dans R ; **τ trop grand rate les creux, trop petit suit la porteuse** : T_p ≪ τ < T_s ; un condensateur
en série ôte la composante continue → 13. les étages d'un récepteur ; la chaîne de la voix à l'oreille → 14. retour
→ 15. le bac.

### 3.1 La figure-clé : l'écran du multiplieur (scène `courbe`, jeu `am`)

Valeurs de la leçon (§9.1) : écran de **10 × 8 divisions**, **0,5 ms par division** ; voie B (u_S) à **1 V par
division**, voie A (u(t)) à **2 V par division** ; coin d'étalonnage « 1 V · 0,5 ms » (celui de `bac23` de
`rlc-libre-scenes-b.js`). Message s(t) = S_m cos(2πft), **f = 400 Hz** (T_s = 2,5 ms = 5 divisions, deux périodes à
l'écran) ; porteuse p(t) = P_m cos(2πFt), **F = 8,0 kHz** (T_p = 0,125 ms, 40 oscillations à l'écran) ; multiplieur
**k = 0,25 V⁻¹**, **P_m = 2,0 V** (donc kP_m = 0,50) ; **U₀ = 4,0 V**, **S_m = 3,0 V** (m = 0,75, A = 2,0 V, U_max = 3,5 V,
U_min = 0,5 V). Le montage est dessiné en bande au-dessus de l'écran : rectangle « X », u(t) sur E₁, p(t) sur E₂, sortie
S (la disposition de 2015 N et 2025 R). Mention écrite sur l'image : « F/f = 20 ici ; à la radio, F dépasse cent fois
f ». Tout est calculé : u_S(t) = kP_m(U₀ + S_m cos(2πft)) cos(2πFt), en cosinus comme dans les sujets (le renflement est
au bord gauche). F/f est entier : les sommets de la porteuse tombent exactement sur les extrema de l'enveloppe. Rien ne
bouge hors d'une révélation.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `enveloppe-pari` | l'écran montre u(t) (voie A) et p(t) (voie B) ; au `reveal`, la voie B passe sur S : u_S se trace de gauche à droite, puis l'enveloppe en pointillés (accent) |
| 2 | `multiplieur` | u_S et son enveloppe restent ; l'étiquette « u_S = k·u(t)·p(t) » paraît sur le multiplieur |
| 3 | `role-U0` | au `reveal`, le fantôme de u_S pour U₀ = 0 (accent) : enveloppe |s(t)|, deux fois plus rapide |
| 4 | `lire-F` | l'enveloppe retirée ; au `reveal`, le crochet « 40 oscillations · 5,0 ms » sur toute la largeur, puis la double flèche « T_s = 5 div » entre deux renflements |
| 5 | `entrees` | la voie A (u(t)) revient au-dessus de u_S ; au `reveal`, les cotes U₀ (niveau moyen) et S_m |
| 6 | `porteuse-pari` | voie A retirée, enveloppe en fantôme ; au `reveal`, F passe de 8,0 à 4,0 kHz : 20 oscillations, l'enveloppe nouvelle se pose sur le fantôme |
| 7 | `taux` | F revient à 8,0 kHz ; au `reveal`, deux traits horizontaux au niveau des renflements et des resserrements |
| 8 | `taux-num` | au `reveal`, les valeurs 3,5 V et 0,5 V sur les traits, puis le trait A = 2,0 V |
| 9 | `rappel` | l'écran éteint (aucune trace) |
| 10 | `surmod-pari` | au `reveal`, U₀ glisse de 4,0 à 3,0 V (l'enveloppe touche zéro), puis à 2,0 V (elle se replie) ; puis la forme de s(t) en pointillés fins, posée dessus |
| 11 | `conditions` | au `reveal`, U₀ remonte de 2,0 à 3,0 V (frontière) puis 4,0 V |
| 12 | `F-grand-pari` | au `reveal`, F passe de 8,0 à 1,2 kHz : six oscillations, leurs sommets marqués |

**Ses trois paris** : `enveloppe-pari` (que sort-il du multiplieur ?), `porteuse-pari` (la porteuse change, et
l'enveloppe ?), `surmod-pari` (on baisse U₀ : l'enveloppe suit-elle encore s(t) ?). Ce dernier est le pari central :
`role-U0` vient de dire pourquoi on ajoute U₀ ; `surmod-pari` demande ce qui arrive quand U₀ ne suffit plus, et sépare
« moduler plus fort, c'est mieux » de « l'amplitude ne descend pas sous zéro ».

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 1 |
| 2 | L'anneau de Hertz | Hertz | 2 |
| 3 | Sans air | Vide | 3 |
| 4 | Envoyer une voix | Voix | 2 |
| 5 | Une tension sinusoïdale | Sinus | 1 |
| 6 | Le message et la porteuse | Porteuse | 3 |
| 7 | Lire l'écran | Lecture | 5 |
| 8 | On change les réglages | Réglages | 4 |
| 9 | Les fréquences du signal | Spectre | 3 |
| 10 | Choisir la station | Accord | 2 |
| 11 | Programme SM (utile pour tous) | SM | 1 |
| 12 | Retrouver le message | Démodulation | 6 |
| 13 | Le récepteur entier | Récepteur | 2 |
| 14 | Retour à l'énigme | Retour | 1 |
| 15 | Au bac | Au bac | 5 |
| 16 | Bilan | Bilan | 4 |

Les noms de partie ne disent aucune réponse : pas « Sans fil » pour la partie 2 (la réponse de `hertz-pari`), pas
« La voix seule ne suffit pas » pour la partie 4 (celle de `melange-pari`), pas « Surmodulation » pour la partie 8. La
partie 11 porte le bouton « Passer à la suite » (ADR 0052 point 4).

**47 étapes.** Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une `ok`, indice, second essai) ;
**V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 20ᵉ étape sur 47 (43 %)**, précédé de la
pause (texte « mi-parcours »). A7 : les seules étapes sans action sont `retour` (38), `bac-ed` (40) et `fin` (47),
jamais deux de suite.

Ordre : 1 `sav-f`, 2 `sav-lc`, 3 `cadran-pari`, 4 `hertz-pari`, 5 `meme-frequence`, 6 `vide-pari`, 7 `celerite-em`,
8 `lumiere`, 9 `lambda-voix`, 10 `melange-pari`, 11 `sinus`, 12 `enveloppe-pari`, 13 `multiplieur`, 14 `role-U0`,
15 `lire-F`, 16 `entrees`, 17 `porteuse-pari`, 18 `taux`, 19 `taux-num`, 20 `rappel`, 21 `surmod-pari`,
22 `conditions`, 23 `F-grand-pari`, 24 `trois-raies`, 25 `spectre-pari`, 26 `stations`, 27 `bouchon-pari`,
28 `accord`, 29 `bande-sm`, 30 `diode`, 31 `condensateur`, 32 `rc-pari`, 33 `rc-glisse`, 34 `rc-condition`,
35 `continue-pari`, 36 `etages`, 37 `chaine`, 38 `retour`, 39 `bac`, 40 `bac-ed`, 41 `bac2-role`, 42 `bac2-c1`,
43 `bac2-rc`, 44 `q1`, 45 `q2`, 46 `q3`, 47 `fin`.

### 3.3 Conventions et notations (tenues partout)

**Relevé des notations des sujets** (lignes relues le 2026-12-11) :

| Sujet | Montage | Notations |
|---|---|---|
| 2017 N, Ex. III, partie II (`pc/ondes-em-modulation.md` l. 20-50) | multiplieur (X) ; u₁ = P_m cos(2πF_p t) sur E₁, u₂ = U₀ + s(t) sur E₂ | u_s = k u₁ u₂ = A[1 + m cos(2πf_s t)]cos(2πF_p t) ; F_p, f_s ; « tension modulante » |
| 2021 N, Ex. IV, partie III (l. 132-190) | même montage ; l'oscilloscope montre u₁ (voie A) et u₂ (voie B), pas la sortie | S_m, U₀, F_p, f_s ; « Sensibilité verticale », « Sensibilité horizontale » |
| 2023 N, Ex. 3, §3 (l. 401-470) | pas de montage ; u(t) seule | u(t) = A(1 + m.cos(2πf_s.t)).cos(2πf_p.t) ; f_s, f_p ; U₀ (« composante continue ») sans définition dans l'expression (§9.3 point 7) |
| 2025 N, Ex. 3, partie 3 (l. 266-304) | chaîne : étage 1 (antenne, bobine (b) ∥ C variable), amplification, étage 2 (diode D, rhéostat R ∥ C₀, C₂ en série, R₂), amplification, HP | f_p, f_s, C₁, R₀, C₀, L |
| 2015 N, Ex. 3, partie 2 (sas, `pc-2015-n.md` l. 2081-2175) | u₁ = U₀ + U₁m cos(2πft) sur E₁, u₂ = U₂m cos(2πFt) sur E₂ | u_S = k u₁ u₂ ; U_S = A[1 + m cos(2πft)] ; f, F |
| 2025 R, Ex. 3, partie II (sas, `pc-spc-2025-r.md` l. 408-489) | u(t) = U₀ + S_m cos(2πft) sur E₁, p(t) = P_m cos(2πFt) sur E₂ | u_S = k.u(t).p(t) = A.(1 + m.cos(2πft)).cos(2πFt) ; F, f ; double flèche de calibration « 0,10 » |
| 2010 R, Ex. 2, §II (sas, traduction non ministérielle, `pc-2010-r.md` l. 1111-1130) | p(t) sur E₁, s(t) + U₀ sur E₂ | F_p, f_s, U_S |
| 2010 N, 2012 R, 2022 R, 2023 R (sas) | récepteurs : étages X, Y, Z ; parties 1, 2, 3 ; circuit bouchon | L, C, f, f₀ ; u_EM, u_GM, u_HM (2012 R) |

**Les conventions de la leçon** :
- **F** pour la porteuse, **f** pour le message ; **T_p = 1/F**, **T_s = 1/f**. Les citations gardent F_p, f_p, f_s.
  L'`apres` de `lire-F` met la tournure à côté : « au bac, F_p ou f_p pour la porteuse, f_s pour le signal modulant ».
- **u(t) = U₀ + s(t)** sur **E₁**, **s(t) = S_m cos(2πft)** ; **p(t) = P_m cos(2πFt)** sur **E₂** (2015 N, 2025 R) ;
  **u_S(t) = k·u(t)·p(t)** (u_S comme 2015 N et 2025 R ; 2017 N et 2021 N écrivent u_s : les citations le gardent).
- **A = kP_mU₀**, **m = S_m/U₀** ; **U_max**, **U_min** pour les extrema de l'enveloppe ; **τ = RC** au détecteur.
- **N₀** pour la fréquence propre du circuit LC (notation de E3 et de SM 1.3.3.21) ; les sujets écrivent f₀, f_p.
- **Chaque mot a sa fiche à son premier emploi** (B10) : onde électromagnétique et antenne (`hertz-pari`, `apres`),
  porteuse (`melange-pari`, `apres`), multiplieur et composante continue (`enveloppe-pari`, texte), modulation
  d'amplitude et enveloppe (`enveloppe-pari`, `apres`), taux de modulation (`multiplieur`, `apres`), surmodulation
  (`surmod-pari`, `apres`), spectre de fréquences (`trois-raies`, texte), circuit bouchon (`bouchon-pari`, texte),
  démoduler et diode (`diode`, texte), détecteur d'enveloppe (`condensateur`, `apres`), filtre passe-haut
  (`continue-pari`, `apres`).
- **La tournure du sujet à côté du mot de la leçon** : « taux de modulation » et « qualité de modulation » (2017 N) ;
  « composante continue » (2017 N, 2021 N, 2015 N) ; « circuit bouchon », « circuit d'accord » (2023 R) ; « sélectionner
  et démoduler » (2025 N) ; « sensibilité verticale », « sensibilité horizontale » (2021 N).
- Unités : « m.s⁻¹ » dans les citations, « m·s⁻¹ » ailleurs (comme `ondes-progressives`, §10 point 15) ; π² = 10 quand
  le calcul imite un sujet qui le donne, et alors écrit.
- **Formules détachées à 390 px** : un seul « = » par rangée ; u_S = kP_mU₀[1 + (S_m/U₀)cos(2πft)]cos(2πFt) sur deux
  rangées (au signe « · » avant cos(2πFt)).

### 3.4 Les scènes : copiées et adaptées

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `courbe` | `rlc-libre-scenes-b.js` (écran à divisions, coin d'étalonnage, double flèche, lecture) ; deux voies sur un écran : `dipole-rl-scenes-b.js` jeu `voies`, `ondes-progressives-scenes-b.js` jeu `oscillo` ; curseurs : `dipole-rc-scenes-b.js` (`R C E`, `live`) | **adaptée** | jeux ci-dessous |
| `circuit` | `rlc-libre-scenes-a.js` (bobine, condensateur, résistance, flèches) ; la cloche : `ondes-progressives-scenes-a.js` jeu `cloche` (dessin copié) | **adaptée** | jeux ci-dessous ; symboles à dessiner : antenne, diode, multiplieur « X », haut-parleur, téléphone, tiges et anneau de Hertz |
| `quiz`, `end` | `rlc-libre-scenes-c.js` | **telles quelles** | contenus seulement |

**`courbe`** (repère 1000 × 650 ; classes de couleur seulement ; l'accent est réservé à ce que l'étape cherche ; une
étiquette ne paraît qu'après ce qu'elle nomme ; paramètres communs `jeu`, `tit`, `sub`) :

| Jeu | Ce qu'il dessine | Paramètres | Étapes |
|---|---|---|---|
| `sinus` | une sinusoïde sur un écran à divisions, ou sur des axes gradués en ms | `Um`, `F`, `base` (ms/div), `sens` (V/div), `per` (nombre de périodes à l'écran), `crochet`, `rep` (double flèche T), `cote` (U_m) | `sav-f`, `sinus` |
| `am` | la figure-clé (§3.1) : bande du montage, écran 10 × 8, deux voies | `voie` (`'AB'` : u et p ; `'S'` : u_S ; `'AS'` : u en A, u_S en B), `U0`, `Sm`, `F`, `f` (kP_m fixe), `env` (0 → 1 l'enveloppe en pointillés), `gh` (l'enveloppe précédente en fantôme), `g0` (u_S pour U₀ = 0), `ghS` (la forme de s(t) à l'échelle), `crochet`, `ts`, `cotes`, `ext`, `vext`, `aline`, `som` (sommets marqués), `lab` (« u_S = k·u·p »), `noir` (écran éteint) | 12-23 |
| `detect` | l'écran (u_S à F = 8,0 kHz, m = 0,75) et, au-dessus, le détecteur : diode, R, C, puis C₂ en série et R₂ | `diode` (0 → 1 : la tension redressée), `uc` (0 → 1 : u_C se trace), `R` (Ω), `C` (100 nF, fixe), `ctl` (`'R'` : crans 0,5 ; 2,0 ; 5,0 ; 10 ; 25 kΩ), `hp` (0 → 1 : C₂ et R₂, puis la sortie centrée), `lect` (τ), `env` | 30-35 |
| `spectre` | un axe des fréquences et des raies (segments verticaux), ou des bandes ; en coin, le schéma du circuit bouchon | `mode` (`'voix'` : deux bandes ; `'am'` : trois raies ; `'stations'`), `F`, `f`, `A`, `m`, `noms` (F − f, F, F + f), `glisse`, `bouchon` (0 → 1 : la tension aux bornes du circuit), `bande` (la bande de F − f à F + f) | `melange-pari`, 24-29 |
| `domaines` | un axe des fréquences en puissances de dix (10² à 10¹⁶ Hz), des repères | `rep` (« voix », « radio : 540 kHz »), `vis` (0 → 1 : la bande visible), `lam` (0 → 1 : les λ sous les repères) | `lumiere`, `lambda-voix` |
| `bac23n` | la figure 5 de 2023 N : 12 × 8 divisions, axes non chiffrés, repère en L (« 2V », « 1 ms ») au trait (7 ; +2 div), enveloppe 6 V / 2 V, T_s = 5 ms, T_p = 0,25 ms | `etal` (0 → 1 : le repère encadré), `rep` (crochets T_s, T_p), `ext`, `raies` (le spectre en encart) | `bac`, `bac-ed` |

**`circuit`** :

| Jeu | Ce qu'il dessine | Paramètres | Étapes |
|---|---|---|---|
| `lc` | la boucle LC de `rlc-libre` (sans générateur) | `L`, `C` dans le sous-titre | `sav-lc` |
| `poste` | une antenne, une boîte « poste » avec son cadran, un haut-parleur ; variante `station` : l'antenne de la station à gauche ; variante `ouv` : la boîte ouverte (les étages et, sous chacun, une petite trace) ; variante `chaine` : six cases vides puis remplies | `station`, `freq` (les étiquettes de fréquence), `son` (la courbe lente sous le haut-parleur), `ouv`, `sigs`, `chaine` | `cadran-pari`, `meme-frequence`, `chaine`, `retour` |
| `hertz` | deux tiges séparées d'un petit intervalle, reliées à une bobine d'induction (une boîte) ; plus loin, un anneau ouvert | `et` (étincelles de l'émetteur), `ea` (0 → 1 : étincelle de l'anneau, accent) | `hertz-pari` |
| `cloche` | dessin copié du jeu `cloche` : une cloche de verre, une pompe ; un téléphone à la place du réveil ; une antenne relais au loin | `air` (1 → 0), `appel` (0 → 1 : l'écran du téléphone s'allume, des arcs électromagnétiques traversent le verre), `son` (l'épaisseur des arcs de son suit `air`), `relais` | `vide-pari`, `celerite-em` |
| `recepteur` | la disposition de 2010 N : antenne, étage X (L ∥ C variable), amplification, étage Y (D, C₀ ∥ R₀), étage Z (C₃ en série, R₃), vers l'amplificateur | `noms` (0 → 1 : les rôles sous les étages) | `etages` |
| `bac25n` | la figure 4 de 2025 N redessinée (§7.2) | `fig`, `et` (l'étage encadré), `lect` | 41-43 |

**Aucun type nouveau.** Les jeux `am`, `detect`, `spectre`, `domaines`, `bac23n`, `poste`, `hertz`, `recepteur`,
`bac25n` sont des jeux nouveaux dans des copies adaptées ; les symboles nouveaux (antenne, diode, « X », haut-parleur,
téléphone) sont de petits dessins de quelques segments. Le spectre est fait de segments verticaux sur un axe : c'est
une `courbe`. Si le coût de `hertz` et de `cloche` paraît trop haut, la variante sans eux est au §10 point 1.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie ; scène : titre / sous-titre ; valeurs
affichées ; ce que la figure dessine ; ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ; les trois
options (✓ juste ; ✗ leurre → conception du §6). **Les options sont nues**, de même forme, de longueurs voisines (A5) ;
aucune ne reprend le titre ou le texte ; la raison va dans `fb`, l'indice ou `apres`. Seules les copies du bilan et les
deux conclusions du bac (`bac2-rc`, `bac2-role`) portent une raison, alors dans les trois options. Capacités entre
parenthèses.

**L'ordre des options.** Le moteur mélange les options d'une question, pas celles d'un pari (`noyau.js` : « mélangé
pour une question, celui de l'auteur pour un pari »). Dans les douze paris, l'ordre écrit est l'ordre affiché :

| Pari | `cadran` | `hertz` | `vide` | `melange` | `enveloppe` | `porteuse` | `surmod` | `F-grand` | `spectre` | `bouchon` | `rc` | `continue` |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| place de ✓ | 2 | 3 | 2 | 3 | 1 | 1 | 3 | 2 | 2 | 1 | 3 | 1 |

Quatre fois en 1, quatre en 2, quatre en 3 ; jamais trois fois de suite au même rang.

### Partie 0 · Ce qu'il faut savoir

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-f` · V (1.3.4.6 en germe ; f = 1/T) · `courbe` `sinus` | « Ce qu'il faut savoir » ; « Une tension qui se répète » / sans valeur ; une sinusoïde sur un axe gradué de 0 à 2,0 ms, dix oscillations, aucune période marquée. Texte : « Cette tension fait 10 oscillations en 2,0 ms. » Avant : rien. | crochet « T = 0,20 ms » ; `apres.tex` : T = 2,0 ms/10 = 2,0 × 10⁻⁴ s ; f = 1/T = 5,0 × 10³ Hz | « Sa fréquence : » ✓ 5,0 kHz · ✗ 5,0 Hz (+10, ms non converties) · ✗ 200 Hz (`lecture-oscillogramme`, le nombre divisé par la durée pris pour T : T = 5 ms) |
| 2 `sav-lc` · V (E3) · `circuit` `lc` | « Ce qu'il faut savoir » ; « Un circuit LC » / « L = 10 mH · C = 1,0 µF » ; la boucle. Texte : « Rappel du chapitre RLC : T₀ = 2π√(LC), et N₀ = 1/T₀. » | `apres.tex` : N₀ = 1/(2π√(1,0 × 10⁻⁸)) ≈ 1,6 × 10³ Hz | « N₀ vaut : » ✓ 1,6 × 10³ Hz · ✗ 6,3 × 10⁻⁴ Hz (+17, T₀ pris pour N₀) · ✗ 1,6 × 10⁷ Hz (+17, racine oubliée) |

### Partie 1 · L'énigme (scène `circuit`, jeu `poste`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `cadran-pari` · P | « L'énigme » ; « Un poste radio » / « réglé sur 540 kHz » ; antenne, boîte « poste », haut-parleur ; aucune courbe. Texte : « Le poste est réglé sur 540 kHz, et il te fait entendre une voix. » | sous le haut-parleur, une courbe lente « quelques centaines de hertz » ; `apres` : « Une voix va de quelques centaines de hertz à quelques kilohertz. Ton oreille n'entend rien au-delà d'environ 20 kHz : un son de 540 kHz serait inaudible. Alors, que veut dire 540 kHz ? » | « Le son du haut-parleur a une fréquence… » ✗ « de 540 kHz » (`porteuse-vs-signal-modulant`) · ✓ « de quelques centaines de hertz » · ✗ « qui dépend de la distance à la station » (+4). fb ✗1 : « Tu as pris le nombre du cadran pour celui du son. L'oreille s'arrête vers 20 kHz. » |

### Partie 2 · L'anneau de Hertz

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `hertz-pari` · P (1.3.4.4, 1.3.4.5, 1.3.4.7) · histoire [S] · `circuit` `hertz` | « L'anneau de Hertz » ; « L'expérience de Hertz » / « deux tiges, une bobine, un anneau » ; des étincelles entre les tiges ; l'anneau, ouvert sur un petit intervalle, relié à rien. Texte : « Hertz relie deux tiges de métal à une bobine qui fait jaillir des étincelles entre elles. Plus loin dans la salle, un anneau de fil, ouvert sur un petit intervalle, n'est relié à rien. » Aucune date. | une petite étincelle dans l'intervalle de l'anneau (accent), à chaque étincelle de l'émetteur ; `apres` : « Quelque chose a traversé la salle sans fil, et apporté assez d'énergie pour une étincelle : une [[ondeem\|onde électromagnétique]]. Les tiges sont une [[antenne\|antenne]] émettrice, l'anneau une antenne réceptrice. » | « Dans l'anneau… » ✗ « rien : aucun fil ne le relie à la bobine » (+1) · ✗ « un courant trop faible pour une étincelle » (+2) · ✓ « une petite étincelle, à son tour » |
| 5 `meme-frequence` · Q (1.3.4.4, 1.3.4.5, 1.3.4.8) · `circuit` `poste` `station:1` | « L'anneau de Hertz » ; « Émettre, recevoir » / « antenne de la station : 540 kHz » ; à gauche l'antenne de la station, à droite celle du poste, une flèche entre elles, sans fréquence. Texte : « L'antenne de la station est alimentée par une tension sinusoïdale de 540 kHz. » | les deux étiquettes « 540 kHz » ; `apres` : « L'onde émise a la fréquence de la tension qui alimente l'antenne ; dans l'antenne réceptrice, elle crée une tension de même fréquence. Une même antenne peut émettre et recevoir : celle d'un téléphone portable fait les deux. » | « L'onde émise, puis la tension créée dans l'antenne du poste : » ✓ « 540 kHz, puis 540 kHz » · ✗ « 540 kHz, puis moins en s'éloignant » (+4 ; fb : « En s'éloignant, l'onde s'affaiblit : son amplitude baisse, pas sa fréquence. ») · ✗ « 540 kHz, puis la fréquence du poste » (`circuit-accorde-selection`) |

### Partie 3 · Sans air

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `vide-pari` · P (1.3.4.7, 1.3.4.8) · `circuit` `cloche` | « Sans air » ; « Un téléphone sous cloche » / sans valeur ; un téléphone sous une cloche de verre, la pompe ; `air` 1 → 0 joué à l'entrée (les arcs de la sonnerie d'essai s'amincissent). Texte : « On a pompé l'air de la cloche. On appelle maintenant le téléphone. Le son, tu l'as vu au chapitre des ondes, est une onde mécanique. » | l'écran du téléphone s'allume, des arcs électromagnétiques traversent le verre (accent) ; presque aucun arc de son ; `apres` : « L'appel arrive : une onde électromagnétique se propage dans le vide. Le son, onde mécanique, ne sort presque plus. L'onde a apporté de l'énergie au téléphone, sans transporter de matière. » | « Le téléphone… » ✗ « ne reçoit pas l'appel » (+1) · ✓ « reçoit l'appel ; on ne l'entend presque plus » · ✗ « reçoit l'appel ; on l'entend aussi fort » (+3) |
| 7 `celerite-em` · Q (1.3.4.2) · `circuit` `cloche` `relais:1` | « Sans air » ; « Le trajet de l'appel » / « antenne relais à 3,0 km » ; la cloche, le relais au loin, une flèche sans durée. Texte : « Dans le vide, et presque autant dans l'air, une onde électromagnétique se propage à c = 3,00 × 10⁸ m·s⁻¹. » | « 10 µs » sur la flèche ; `apres.tex` : t = d/c = 3,0 × 10³/3,00 × 10⁸ = 1,0 × 10⁻⁵ s | « Durée du trajet : » ✓ 10 µs · ✗ 10 ns (+10, km non convertis) · ✗ 8,8 s (+11, 340 m·s⁻¹) |
| 8 `lumiere` · Q (1.3.4.3, 1.1.3.4) · `courbe` `domaines` | « Sans air » ; « Les ondes électromagnétiques » / « axe des fréquences » ; un axe de 10² à 10¹⁶ Hz, un seul repère « radio : 540 kHz ». Texte : « La lumière visible est aussi une onde électromagnétique. Dans le vide, ses longueurs d'onde vont de 400 à 800 nm, et ν = c/λ. » | la bande visible paraît, étroite (accent) ; `apres` : « La lumière n'occupe qu'un domaine étroit des fréquences des ondes électromagnétiques. Les ondes radio sont bien plus bas. » | « La lumière visible va de… » ✓ « 3,8 × 10¹⁴ à 7,5 × 10¹⁴ Hz » · ✗ « 3,8 × 10¹¹ à 7,5 × 10¹¹ Hz » (+10, nm lus comme µm) · ✗ « 4,3 × 10⁸ à 8,5 × 10⁸ Hz » (+11, 340 m·s⁻¹) |

### Partie 4 · Envoyer une voix

| Clé | Avant | Après | Options |
|---|---|---|---|
| 9 `lambda-voix` · Q (1.1.3.4) · `courbe` `domaines` | « Envoyer une voix » ; « Une voix, directement » / « f = 1,0 kHz » ; l'axe des fréquences, repères « voix » et « radio : 540 kHz », sans λ. Texte : « Branchons un micro directement sur une antenne : elle émettrait une onde de la fréquence de la voix, ici 1,0 kHz. » | sous les repères : « λ = 300 km », « λ ≈ 556 m » ; `apres` : par défaut « Une onde de 300 km de longueur d'onde, pour une voix ; 556 m pour la radio de l'énigme. » (la phrase sur la taille d'antenne : §10 point 5) | « λ = c/f = ? » ✓ 300 km · ✗ 3,0 × 10¹¹ m (`lambda-relation-cf`) · ✗ 0,34 m (+11) |
| 10 `melange-pari` · P · `courbe` `spectre` `mode:'voix'` | « Envoyer une voix » ; « Deux stations, une antenne » / sans valeur ; un axe des fréquences de 0 à 10 kHz, les étiquettes « station 1 » et « station 2 », aucune bande. Texte : « Deux stations émettent chacune une voix, directement. Une voix mêle des sons graves et aigus, de quelques centaines de hertz à quelques kilohertz. Ton antenne reçoit les deux à la fois. » | les deux bandes paraissent, l'une sur l'autre ; puis chacune glisse vers une fréquence haute, F₁ et F₂, séparées (accent) ; `apres` : « Deux voix occupent les mêmes fréquences : aucun filtre ne les sépare. On confie donc chaque voix à une onde de haute fréquence F, propre à la station : sa [[porteuse\|porteuse]]. » | « On retrouve la voix de la station 1 seule… » ✗ « en gardant le signal le plus fort » (`circuit-accorde-selection`) · ✗ « en filtrant ses fréquences » (+8) · ✓ « d'aucune façon » |

### Partie 5 · Une tension sinusoïdale

| Clé | Avant | Après | Options |
|---|---|---|---|
| 11 `sinus` · Q (1.3.4.6) · `courbe` `sinus` | « Une tension sinusoïdale » ; « Une tension rapide » / « 1 V par division · 0,01 ms par division » ; écran 10 × 8 ; la sinusoïde monte à 3 divisions, deux périodes de 5 divisions ; aucune cote. Texte : « Une tension sinusoïdale s'écrit u(t) = U_m cos(2πFt + φ) : U_m son amplitude, F sa fréquence, φ sa phase. Ici, φ = 0. » | double flèche « T = 5 div = 0,05 ms », cote « U_m = 3,0 V » ; `apres` : « F = 1/T = 2,0 × 10⁴ Hz. Pour transporter un message, on fera varier l'une de ces trois grandeurs au rythme du message. » | « Son expression : » ✓ u(t) = 3,0 cos(2π·2,0 × 10⁴ t) · ✗ u(t) = 3,0 cos(2π·5,0 × 10⁻⁵ t) (+14) · ✗ u(t) = 6,0 cos(2π·2,0 × 10⁴ t) (`lecture-oscillogramme`, crête à crête) |

La fréquence 20 kHz de `sinus` n'est pas celle de la figure-clé (8,0 kHz) : `lire-F` ne se lit pas ici.

### Partie 6 · Le message et la porteuse (scène `courbe`, jeu `am`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `enveloppe-pari` · P (1.3.4.9, 1.3.4.12) | « Le message et la porteuse » ; « Le multiplieur » / « u(t) sur E₁ · p(t) sur E₂ » ; la bande du montage (rectangle « X », E₁, E₂, S) ; l'écran, `voie:'AB'` : u(t), lente, au-dessus de l'axe ; p(t), rapide. Texte : « Sur E₁, le message u(t) = U₀ + s(t), où U₀ est une tension constante, la [[continue\|composante continue]]. Sur E₂, la porteuse p(t). Le [[multiplieur\|multiplieur]] donne u_S(t) = k·u(t)·p(t). » | `voie:'S'` : u_S se trace ; puis `env` : l'enveloppe en pointillés (accent) ; `apres` : « L'amplitude de u_S suit u(t) : c'est la [[modam\|modulation d'amplitude]]. La courbe qui joint les sommets est l'[[enveloppe\|enveloppe]] : elle a la forme de s(t). » | « u_S sera faite… » ✓ « d'oscillations rapides, plus hautes quand u(t) est grand » · ✗ « d'oscillations rapides, plus serrées quand u(t) est grand » (`porteuse-vs-signal-modulant`, forme FM) · ✗ « de la courbe u(t), avec de petites oscillations dessus » (+5) |
| 13 `multiplieur` · D puis Q (1.3.4.9, 1.3.4.11) | « Le message et la porteuse » ; « Le multiplieur » / « s(t) = S_m cos(2πft) · p(t) = P_m cos(2πFt) » ; u_S et son enveloppe ; `lab` : « u_S = k·u·p ». Lignes : u_S = k·u(t)·p(t) (r : le multiplieur) ; u_S = k(U₀ + S_m cos(2πft))·P_m cos(2πFt) (r : on remplace). | `apres.tex` : A = kP_mU₀ ; m = S_m/U₀ ; `apres.html` : « m est le [[taux\|taux de modulation]]. L'amplitude A[1 + m cos(2πft)] = kP_m(U₀ + s(t)) est une fonction affine de s(t) : c'est ce que veut dire « moduler en amplitude ». Au bac : « Montrer, en précisant les expressions de A et de m, que… » (2017 N, question 1). » | « On met kP_mU₀ en facteur : » ✓ kP_mU₀[1 + (S_m/U₀)cos(2πft)]cos(2πFt) · ✗ kP_mS_m[1 + (U₀/S_m)cos(2πft)]cos(2πFt) (`taux-modulation-calcul`) · ✗ U₀[1 + kP_mS_m cos(2πft)]cos(2πFt) (+6) |
| 14 `role-U0` · Q (1.3.4.11) | « Le message et la porteuse » ; « Pourquoi U₀ ? » / sans valeur ; u_S et son enveloppe. Texte : « L'amplitude de u_S vaut kP_m(U₀ + s(t)). Imagine qu'on supprime U₀. » | `g0` : le fantôme de u_S pour U₀ = 0 (accent), enveloppe |s(t)|, deux fois plus rapide ; `apres` : « Une amplitude ne peut pas être négative : l'enveloppe deviendrait |s(t)|, qui n'a plus la forme de s(t). On ajoute U₀ pour que U₀ + s(t) reste positive : c'est la première étape de la modulation ; la seconde est la multiplication. » | « kP_m·s(t) serait alors… » ✓ « tantôt positive, tantôt négative » · ✗ « toujours positive » (+7) · ✗ « toujours nulle » (+7, forme « sans U₀, plus de signal ») |

### Partie 7 · Lire l'écran (scène `courbe`, jeu `am`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 15 `lire-F` · Q (1.3.4.12) | entièrement rédigée au §5.2 | | |
| 16 `entrees` · Q (1.3.4.12) | « Lire l'écran » ; « Les entrées » / « voie A : 2 V par division » ; `voie:'AS'` : u(t) entre 0,5 et 3,5 divisions au-dessus de l'axe ; aucune cote. Texte : « Au bac, on lit parfois U₀ et S_m sur la voie qui montre u(t) (2021 N). » | cotes « U₀ = 4,0 V » (niveau moyen) et « S_m = 3,0 V » ; `apres.tex` : U₀ = (7,0 + 1,0)/2 ; S_m = (7,0 − 1,0)/2 | ✓ « U₀ = 4,0 V et S_m = 3,0 V » · ✗ « U₀ = 2,0 V et S_m = 1,5 V » (`lecture-oscillogramme`, sensibilité oubliée) · ✗ « U₀ = 4,0 V et S_m = 6,0 V » (`lecture-oscillogramme`, crête à crête) |
| 17 `porteuse-pari` · P (1.3.4.12) | « Lire l'écran » ; « Une autre porteuse » / « F : 8,0 → 4,0 kHz · u(t) inchangée » ; u_S à 8,0 kHz, `gh` : l'enveloppe en fantôme. Texte : « On ne touche pas à u(t). On divise par deux la fréquence de la porteuse. » | u_S se retrace : 20 oscillations ; la nouvelle enveloppe se pose exactement sur le fantôme ; `apres` (`fort`) : « L'enveloppe n'a pas bougé : le message est dans l'amplitude. La porteuse ne fixe que le nombre d'oscillations sous l'enveloppe. » | « L'enveloppe… » ✓ « garde sa forme et sa période » · ✗ « s'étire : sa période double » (`porteuse-vs-signal-modulant`) · ✗ « se resserre : sa période est divisée par deux » (même conception) |
| 18 `taux` · D puis Q (1.3.4.12) | « Lire l'écran » ; « Le taux de modulation, lu » / « 1 V par division » ; F revenue à 8,0 kHz. Lignes : U_max = A(1 + m) (r : au renflement, cos(2πft) = 1) ; U_min = A(1 − m) (r : au resserrement, cos(2πft) = −1). | `ext` : deux traits au niveau des renflements et des resserrements, sans valeur ; `apres.tex` : A = (U_max + U_min)/2 | « m = ? » ✓ (U_max − U_min)/(U_max + U_min) · ✗ (U_max − U_min)/U_max (`taux-modulation-calcul`) · ✗ (U_max + U_min)/(U_max − U_min) (`taux-modulation-calcul`, inversé) |
| 19 `taux-num` · Q (1.3.4.12) | « Lire l'écran » ; « Le taux de modulation, lu » / « 1 V par division · U₀ = 4,0 V » (S_m non écrite) ; les deux traits de `taux`, sans valeur (U_max à 3,5 div, U_min à 0,5 div). | `vext` : « 3,5 V », « 0,5 V » ; `aline` : « A = 2,0 V » ; `apres` : « A = (3,5 + 0,5)/2 = 2,0 V, la moitié de U₀ : A = kP_mU₀ et ici kP_m = 0,50. Et m = 3,0/4,0 = 0,75 = S_m/U₀. » | ✓ « A = 2,0 V et m = 0,75 » · ✗ « A = 4,0 V et m = 0,75 » (+6) · ✗ « A = 2,0 V et m = 0,86 » (`taux-modulation-calcul`, U_max seul au dénominateur) |

### Partie 8 · On change les réglages (scène `courbe`, jeu `am`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 20 `rappel` · V (pause, A8) | texte : « Mi-parcours : une pause, puis un rappel. » « Rappel » / sans valeur ; l'écran éteint (`noir:1`). Texte : « Une station émet sur F = 1,0 MHz une voix de fréquence f = 2,0 kHz, avec U₀ = 2,0 V et S_m = 1,0 V. » L'étape joint deux faits : m = S_m/U₀ (partie 6) ; l'enveloppe a la fréquence du message (partie 7). | (aucune) | « Taux de modulation et fréquence de l'enveloppe : » ✓ « m = 0,50 ; 2,0 kHz » · ✗ « m = 0,50 ; 1,0 MHz » (`porteuse-vs-signal-modulant`) · ✗ « m = 2,0 ; 2,0 kHz » (`taux-modulation-calcul`, U₀/S_m) |
| 21 `surmod-pari` · P (1.3.4.10) | entièrement rédigée au §5.1 | | |
| 22 `conditions` · Q (1.3.4.10, 1.3.4.17) | « On change les réglages » ; « Éviter le repli » / « S_m = 3,0 V · U₀ = 2,0 V » ; la trace repliée de `surmod-pari`. Texte : « Le repli vient de U₀ + s(t), qui devient négative pendant une partie de la période. » | `seq` U₀ 2,0 → 3,0 V (l'enveloppe touche zéro, un point marqué) → 4,0 V ; `apres` : « S_m < U₀, soit m < 1 : c'est la première condition d'une modulation de bonne qualité. À m = 1, l'enveloppe touche zéro. » | « Pour éviter le repli, il faut… » ✓ « S_m < U₀ » · ✗ « S_m > U₀ » (`surmodulation-nature`) · ✗ « P_m < U₀ » (`taux-modulation-calcul`, forme m = S_m/P_m) |
| 23 `F-grand-pari` · P (1.3.4.10, 1.3.4.17) | « On change les réglages » ; « Une porteuse lente » / « f = 400 Hz · F : 8,0 → 1,2 kHz » ; u_S à U₀ = 4,0 V, enveloppe en fantôme. Texte : « On garde le message et on ralentit la porteuse : 1,2 kHz. » `conditions` n'a rien dit de F. | six oscillations à l'écran, leurs sommets marqués (accent) : ils sont sur l'enveloppe mais trop espacés, et le creux de s(t) tombe entre deux ; `apres` : « Trois oscillations par période du message : les sommets ne dessinent plus s(t). Deuxième condition : F ≫ f. » | « Les sommets des oscillations… » ✗ « dessinent toujours la forme de s(t) » (+15) · ✓ « sont trop peu nombreux pour dessiner s(t) » · ✗ « dessinent s(t) avec une période plus longue » (`porteuse-vs-signal-modulant`) |

### Partie 9 · Les fréquences du signal (scène `courbe`, jeu `spectre`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `trois-raies` · D puis Q (1.3.4.15) | « Les fréquences du signal » ; « Le spectre » / « A = 2,0 V · m = 0,75 · F = 8,0 kHz · f = 400 Hz » ; un axe des fréquences vide. Texte : « Le [[spectre\|spectre de fréquences]] d'un signal montre les sinusoïdes qui le composent : leur fréquence et leur amplitude. Outil de maths : cos a · cos b = ½[cos(a − b) + cos(a + b)]. » Ligne : u_S = A cos(2πFt) + Am cos(2πft)·cos(2πFt) (r : on développe). | trois raies à 7,6, 8,0, 8,4 kHz, hauteurs 0,75, 2,0, 0,75 V, nommées F − f, F, F + f ; `apres` : « Trois raies : F − f, F et F + f. Hauteur A au centre, Am/2 de chaque côté. Au bac : « Représenter l'allure du spectre de fréquences » (2023 N, 3-3). » | « Am cos(2πft)·cos(2πFt) = ? » ✓ (Am/2)[cos 2π(F − f)t + cos 2π(F + f)t] · ✗ (Am/2)[cos 2πft + cos 2πFt] (`spectre-raies-position`) · ✗ Am[cos 2π(F − f)t + cos 2π(F + f)t] (`spectre-raies-position`, ½ oublié) |
| 25 `spectre-pari` · P (1.3.4.15) | « Les fréquences du signal » ; « Le spectre » / « f : 400 Hz → 1,0 kHz » ; les trois raies à 7,6, 8,0 et 8,4 kHz, **sans leurs noms** (`noms:0`). Texte : « La voix monte : f passe de 400 Hz à 1,0 kHz. » | la raie centrale reste ; les deux autres glissent jusqu'à 7,0 et 9,0 kHz ; les noms reparaissent ; `apres` : « Le signal occupe une bande de F − f à F + f : sa largeur est 2f. » | « Des trois raies… » ✗ « celle du milieu glisse ; les deux autres la suivent » (`spectre-raies-position`) · ✓ « celle du milieu reste ; les deux autres s'écartent » · ✗ « celle du milieu reste ; les deux autres grandissent » (+4) |
| 26 `stations` · Q (1.3.4.15) | « Les fréquences du signal » ; « Deux stations voisines » / « F₁ = 540 kHz · F₂ = 549 kHz » ; les deux raies centrales seules. Texte : « Chaque station occupe de F − f à F + f. Leurs bandes ne doivent pas se recouvrir. La plus grande fréquence f de la voix est : » | les deux bandes, jointives à 544,5 kHz ; `apres.tex` : F₁ + f ≤ F₂ − f ; f ≤ (F₂ − F₁)/2 ; `apres.html` : « Chaque station a sa porteuse : leurs spectres se rangent côte à côte, comme à `melange-pari`. » | ✓ 4,5 kHz · ✗ 9,0 kHz (`spectre-raies-position`, un seul côté de chaque bande) · ✗ 18 kHz (+9, facteur 2 du mauvais côté) |

### Partie 10 · Choisir la station

| Clé | Avant | Après | Options |
|---|---|---|---|
| 27 `bouchon-pari` · P (1.3.4.18, 1.3.4.14) · `courbe` `spectre` `mode:'stations'` | « Choisir la station » ; « Le circuit bouchon » / « N₀ = 540 kHz » ; trois raies égales à 162, 540 et 1 000 kHz (« ce que reçoit l'antenne ») ; en coin, l'antenne reliée à une bobine et un condensateur en parallèle. Texte : « L'antenne reçoit toutes les stations. On la relie à un circuit LC parallèle, le [[bouchon\|circuit bouchon]], réglé pour que sa fréquence propre soit N₀ = 540 kHz. On regarde la tension à ses bornes. » | `bouchon` : les raies de 162 et 1 000 kHz s'effondrent, celle de 540 kHz reste haute (accent) ; `apres` : « Le circuit bouchon garde la station dont la porteuse a sa fréquence propre : c'est le circuit d'accord. Pour changer de station, on change C. » | « Aux bornes du circuit, il reste… » ✓ « la station de 540 kHz seule » · ✗ « la station la plus puissante » (`circuit-accorde-selection`) · ✗ « les trois stations, également » (`circuit-accorde-selection`, forme « un circuit ne trie pas ») |
| 28 `accord` · D puis Q (1.3.4.18) · `courbe` `spectre` | « Choisir la station » ; « Accorder » / « L = 0,50 mH · N₀ = 540 kHz » ; le circuit en coin. Lignes : N₀ = 1/(2π√(LC)) (r : chapitre RLC) ; N₀² = 1/(4π²LC) (r : on élève au carré). | `apres.tex` (deux rangées) : C = 1/(40 × 0,50 × 10⁻³ × (5,4 × 10⁵)²) ; C ≈ 1,7 × 10⁻¹⁰ F (π² = 10, comme dans les sujets) | « C = ? » ✓ 1/(4π²LN₀²) · ✗ 4π²LN₀² (+9) · ✗ 1/(2πLN₀²) (+9) |

### Partie 11 · Programme SM (utile pour tous)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 29 `bande-sm` · Q (1.3.4.15, 1.3.4.18 ; SM 1.3.3.20 à 1.3.3.22) · `courbe` `spectre` | « Programme SM (utile pour tous) », bouton « Passer à la suite » ; « Laisser passer la voix » / « F = 540 kHz · f jusqu'à 4,5 kHz » ; la raie de 540 kHz seule. Texte : « Un circuit accordé laisse passer une bande de fréquences autour de N₀. Cette station transporte une voix jusqu'à 4,5 kHz. » | `bande` : la bande de 535,5 à 544,5 kHz ; `apres` : « En SM : la bande passante d'un circuit résonant vaut ΔN = N₀/Q. Il faut ΔN ≥ 9 kHz, donc Q ≤ 60 : un circuit trop sélectif couperait les sons aigus de la voix. » (enrichissement, §9.3 point 19) | « La bande doit couvrir au moins… » ✓ « de 535,5 à 544,5 kHz » · ✗ « 540 kHz, et rien d'autre » (`spectre-raies-position`) · ✗ « de 540 à 544,5 kHz » (`spectre-raies-position`, un seul côté) |

### Partie 12 · Retrouver le message (scène `courbe`, jeu `detect`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 30 `diode` · Q (1.3.4.16, 1.3.4.19) | « Retrouver le message » ; « La diode » / sans valeur ; u_S (F = 8,0 kHz, m = 0,75) ; au-dessus, une diode D (pointe vers la droite) puis une résistance R. Texte : « [[demod\|Démoduler]], c'est retrouver s(t) à partir de u_S. Une [[diode\|diode]] ne laisse passer le courant que dans le sens de sa pointe. » | `diode` : la tension aux bornes de R, alternances positives seules ; `apres` : « La diode garde les alternances positives : leurs sommets dessinent l'enveloppe du haut. » | « Aux bornes de R, on voit… » ✓ « les alternances positives seules » · ✗ « les alternances négatives seules » (+13) · ✗ « u_S entière, inchangée » (`demodulation-detecteur-crete`) |
| 31 `condensateur` · Q (1.3.4.19) | « Retrouver le message » ; « La diode et le condensateur » / « C = 100 nF » ; un condensateur C en parallèle sur R ; la tension redressée. Texte : « À chaque sommet, la diode conduit et C se charge. Juste après, la tension d'entrée redescend sous celle de C : la diode est bloquée. » | `apres` : « Charge rapide aux sommets, décharge lente dans R, avec la constante de temps τ = RC du chapitre RC. Diode, R et C forment le [[detecteur\|détecteur d'enveloppe]]. » | « Entre deux sommets, C… » ✓ « se décharge dans R » · ✗ « se décharge à travers la diode » (+13, diode bloquée) · ✗ « garde toute sa charge » (`demodulation-detecteur-crete`) |
| 32 `rc-pari` · P (1.3.4.17, 1.3.4.19) | « Retrouver le message » ; « Une décharge lente » / « R = 25 kΩ · C = 100 nF » ; u_S, l'enveloppe en pointillés ; T_s = 5 divisions lisible sur l'écran. Texte : « Ici τ = RC = 2,5 ms : la décharge est très lente, aussi lente qu'une période du message. » | `uc` : u_C se trace (accent) ; elle part du sommet, descend à peine, reste à plus de 2 V quand l'enveloppe touche 0,5 V, et rejoint l'enveloppe au renflement suivant ; `apres` : « τ trop grand : le condensateur n'a pas le temps de suivre la descente de l'enveloppe. » | « La tension aux bornes de C… » ✗ « suit l'enveloppe, en plus lisse » (`demodulation-detecteur-crete`, « plus lent, c'est mieux ») · ✗ « suit chaque oscillation rapide » (`demodulation-detecteur-crete`) · ✓ « reste haute et rate les creux » |
| 33 `rc-glisse` · M (1.3.4.17, 1.3.4.19) · `ctl:'R'` | curseur R : 0,5 ; 2,0 ; 5,0 ; 10 ; 25 kΩ ; à chaque cran, u_C se retrace ; lecture « τ = … » ; `need` : trois crans essayés. Texte : « Change R et regarde u_C. » | `fort` : « τ trop petit : u_C suit la porteuse. τ trop grand : u_C rate les creux. Entre les deux, u_C suit l'enveloppe. » | (manipulation) |
| 34 `rc-condition` · Q (1.3.4.17) | « Retrouver le message » ; « La condition » / « T_p = 0,125 ms · T_s = 2,5 ms » ; u_C au cran 5,0 kΩ (τ = 0,50 ms), qui suit l'enveloppe. | `apres.tex` : T_p ≪ τ = RC < T_s ; `apres.html` : « Ici 0,125 ms < 0,50 ms < 2,5 ms : facteur 4 d'un côté, 5 de l'autre, parce que F/f est réduit à 20. Cette fenêtre n'existe que si F ≫ f. » | « Une détection de bonne qualité demande : » ✓ « T_p ≪ τ < T_s » · ✗ « τ ≪ T_p < T_s » (`demodulation-detecteur-crete`, inversée) · ✗ « T_p < T_s ≪ τ » (`demodulation-detecteur-crete`, « plus grand, c'est mieux ») |
| 35 `continue-pari` · P (1.3.4.14, 1.3.4.16) | « Retrouver le message » ; « Après le détecteur » / « R = 5,0 kΩ » ; u_C, entre 0,5 et 3,5 V, de valeur moyenne 2,0 V ; on dessine C₂ en série puis R₂. Texte : « u_C a la forme de s(t), mais elle reste au-dessus de zéro. On ajoute un condensateur C₂ en série, puis une résistance R₂. » | `hp` : la sortie, de même forme, centrée sur zéro, d'amplitude 1,5 V (accent) ; `apres` : « Le condensateur en série bloque la partie constante : ce [[passehaut\|filtre passe-haut]] ôte la composante continue. Il reste le message, prêt pour l'amplificateur et le haut-parleur. » | « En sortie, on obtient… » ✓ « la même forme, centrée sur zéro » · ✗ « une tension constante de 2,0 V » (`etage-reception-role-confondu`) · ✗ « la même forme, avec la porteuse revenue » (`etage-reception-role-confondu`) |

### Partie 13 · Le récepteur entier (scène `circuit`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 36 `etages` · Q (1.3.4.13, 1.3.4.14, 1.3.4.19) · `recepteur` | « Le récepteur entier » ; « Trois étages » / sans valeur ; la disposition de 2010 N : antenne, étage X (L ∥ C variable), étage Y (D, C₀ ∥ R₀), étage Z (C₃ en série, R₃) ; aucun rôle écrit. | `noms` : sous X « sélection », sous Y « détection d'enveloppe », sous Z « composante continue ôtée » ; `apres` : « Y et Z font la démodulation. Trois filtres : le circuit bouchon garde une bande de fréquences, le détecteur garde l'enveloppe, le condensateur en série ôte la continue. » | « Rôles de X, Y, Z : » ✓ « sélectionner, détecter l'enveloppe, ôter la continue » · ✗ « détecter l'enveloppe, sélectionner, ôter la continue » (`etage-reception-role-confondu`) · ✗ « sélectionner, ôter la continue, détecter l'enveloppe » (`etage-reception-role-confondu`) |
| 37 `chaine` · Q (1.3.4.1, 1.3.4.11, 1.3.4.16) · `poste` `chaine:1` | « Le récepteur entier » ; « De la voix à l'oreille » / sans valeur ; six cases vides entre un micro et une oreille. | les cases se remplissent dans l'ordre ; `apres` : « À l'émission : capter, moduler, émettre. À la réception : sélectionner, démoduler, amplifier, rendre le son. » | « Dans l'ordre : » ✓ « micro, modulation, antenne, accord, détection, haut-parleur » · ✗ « micro, antenne, modulation, accord, détection, haut-parleur » (`etage-reception-role-confondu`, la modulation après l'émission) · ✗ « micro, modulation, antenne, détection, accord, haut-parleur » (`etage-reception-role-confondu`) |

### Partie 14 · Retour à l'énigme

38 `retour` · `circuit` `poste` `ouv:1 sigs:1` · texte du §2 (retour), sans action ; `fort` cité au §2.

### Partie 15 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 39 `bac` · Q (1.3.4.12) · `courbe` `bac23n` | « Au bac » ; « Sujet 2023 N, Ex. 3, §3 » / « figure 5 » ; la figure redessinée (12 × 8, axes non chiffrés, repère en L « 2V » et « 1 ms ») ; énoncé et questions 3-1, 3-2-a, 3-3 cités (§7.1). | `etal` : le repère encadré ; `apres` : « Chaque flèche du repère couvre une division : 1 division = 1 ms en temps, 2 V en tension. » | « Pour 3-1, premier geste : » ✓ « lire ce que vaut une division » · ✗ « lire la période sur la flèche « 1 ms » » (`lecture-oscillogramme`, l'étalonnage pris pour une période) · ✗ « tirer f_s et f_p de l'expression de u(t) » (+16). Indices : ✗2 « La flèche couvre une seule division : elle donne l'échelle. » ; ✗3 « L'expression ne contient aucune valeur : tout se lit sur la figure. » |
| 40 `bac-ed` · D commenté (1.3.4.12, 1.3.4.15) | lignes du §7.1 ; barème cité | | (sans action) |
| 41 `bac2-role` · Q (1.3.4.13, 1.3.4.16) · `circuit` `bac25n` | « Au bac » ; « Sujet 2025 N, Ex. 3, partie 3 » / « f_p = 162 kHz · L = 2 mH » ; la figure 4 redessinée, avec « Étage 1 » et « Étage 2 » comme dans le sujet ; énoncé et question 3-1 cités ; 3-2 et 3-3 pas encore affichées. | `et:2` : l'étage 2 encadré ; `apres` : « 0,25 point (barème imprimé). » | « 3-1, rôle de l'étage 2 : » ✓ « démoduler : garder l'enveloppe, sans sa composante continue » · ✗ « sélectionner : garder l'onde de fréquence f_p » (`etage-reception-role-confondu`) · ✗ « moduler : multiplier le signal par la porteuse » (`etage-reception-role-confondu`, émission et réception confondues) |
| 42 `bac2-c1` · D puis Q (1.3.4.18) · `bac25n` | question 3-2 citée ; l'étage 1 encadré. Ligne : C₁ = 1/(4π²Lf_p²) (r : l'accord, N₀ = f_p). | `apres.tex` : C₁ = 1/(40 × 2 × 10⁻³ × (1,62 × 10⁵)²) ≈ 4,8 × 10⁻¹⁰ F | « C₁ = ? » ✓ 4,8 × 10⁻¹⁰ F · ✗ 1,9 × 10⁻⁸ F (+9, 4π² oublié) · ✗ 7,7 × 10⁻⁵ F (+9, f_p non élevée au carré) |
| 43 `bac2-rc` · D puis Q (1.3.4.17, 1.3.4.19) | entièrement rédigée au §5.3 | | |

### Partie 16 · Bilan (scènes `quiz`, `end`) : trois copies, dont une juste

Les erreurs qui coûtent des points dans les sujets relevés (2017 N, 2021 N, 2023 N, 2025 N). Valeurs neuves ; rien
d'autre à l'écran que la copie. Les trois options portent chacune une raison. **Une copie sur trois est juste** (`q2`).
La question est la même : « Cette copie a-t-elle une erreur ? »

| Clé | Avant | Options |
|---|---|---|
| 44 `q1` · V (1.3.4.12) | « Copie : “U_max = 4,5 V et U_min = 1,5 V, donc m = (4,5 − 1,5)/4,5 = 0,67.” » | ✓ « oui, le dénominateur : m = 3,0/6,0 = 0,50 » · ✗ « oui, le numérateur : m = 1,5/4,5 = 0,33 » (`taux-modulation-calcul`) · ✗ « aucune : m compare l'écart à U_max » (`taux-modulation-calcul`) |
| 45 `q2` · V (1.3.4.9) · 2021 N, Q1 | « Sujet 2021 N, Ex. IV : « 1. (0,25) Définir la modulation d'amplitude. » Copie : “Moduler en amplitude, c'est rendre l'amplitude du signal modulé fonction affine de la tension modulante.” » | ✓ « aucune : c'est la définition du cours » · ✗ « oui : c'est la fréquence qui suit le message » (`porteuse-vs-signal-modulant`) · ✗ « oui : l'amplitude doit être proportionnelle au message » (+7) |
| 46 `q3` · V (1.3.4.17) | « Copie : “T_p = 2,0 µs, T_s = 0,50 ms et RC = 1,0 µs. Comme RC < T_s, la détection est de bonne qualité.” » | ✓ « oui : RC doit aussi dépasser largement T_p » · ✗ « oui : RC doit dépasser T_s » (`demodulation-detecteur-crete`) · ✗ « aucune : RC < T_s suffit » (`demodulation-detecteur-crete`, demi-condition) |
| 47 `fin` · `end` | six lignes : la définition, le libellé du cadre (1.3.4.9) mis en phrase, la même que la copie juste de `q2` : « Moduler en amplitude, c'est rendre l'amplitude du signal modulé fonction affine de la tension modulante. » ; u_S = A[1 + m cos(2πft)]cos(2πFt), A = kP_mU₀, m = S_m/U₀ = (U_max − U_min)/(U_max + U_min) ; bonne qualité : m < 1 et F ≫ f ; spectre : F − f, F, F + f ; réception : le circuit bouchon (N₀ = 1/(2π√(LC))) sélectionne, la diode et RC détectent l'enveloppe (T_p ≪ RC < T_s), le condensateur en série ôte la continue ; onde EM : sans milieu, c = 3,00 × 10⁸ m·s⁻¹, énergie sans matière, même fréquence d'une antenne à l'autre. Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `surmod-pari` · pari central de la figure-clé, le piège de la surmodulation (étape 21)

- **Partie** : On change les réglages. **Scène** `courbe`, jeu `am`,
  `set: { voie: 'S', U0: 4.0, Sm: 3.0, F: 8000, f: 400, env: 1, gh: 1, g0: 0, ghS: 0, ext: 0, som: 0, noir: 0 }`.
  Titre « On baisse U₀ » ; sous-titre « S_m = 3,0 V · U₀ : 4,0 → 2,0 V ». L'écran : u_S au réglage de la partie 7
  (U_max = 3,5 V, U_min = 0,5 V), l'enveloppe en pointillés, le coin d'étalonnage « 1 V · 0,5 ms ».
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'étape précédente (`rappel`, une autre station,
  m = 0,50). Il a vu à `role-U0` qu'on ajoute U₀ « pour que U₀ + s(t) reste positive », et que sans U₀ l'enveloppe
  devient |s(t)|. **Rien n'a encore dit ce qui arrive quand U₀ est plus petit que S_m** ; le mot « surmodulation » n'a
  pas paru ; « m < 1 » non plus (il ne vient qu'à `conditions`). Le titre dit l'action, pas son effet.
- **Texte** : « On garde S_m = 3,0 V et on baisse la composante continue U₀ de 4,0 à 2,0 V. Les pointillés montrent
  l'enveloppe actuelle. »
- **Question** (`BET`, ordre de l'auteur, ✓ en 3) : « Avec U₀ = 2,0 V, l'enveloppe… »
  1. « garde la forme de s(t), en plus petit » · fb : « Tu penses que U₀ ne règle que la taille. Au creux, U₀ + s(t)
     vaut 2,0 − 3,0 = −1,0 V : l'amplitude ne peut pas suivre. »
  2. « garde la forme de s(t), avec des creux plus profonds » · fb : « Tu penses qu'un creux peut descendre sans
     limite. Une amplitude ne passe pas sous zéro : arrivée à zéro, l'enveloppe se replie. »
  3. « touche zéro et ne suit plus s(t) » · fb : « Oui : U₀ + s(t) devient négative pendant une partie de la période,
     et l'enveloppe se replie. »
- **Révélation** : `seq` U₀ 4,0 → 3,0 V (1 200 ms) : l'enveloppe descend jusqu'à toucher zéro au resserrement (un
  point marqué, étiquette « U₀ = S_m » après le trait) ; attente 600 ms ; U₀ 3,0 → 2,0 V (1 200 ms) : l'enveloppe
  touche zéro à 1,83 et 3,17 divisions, entre les deux elle remonte à une petite bosse de 0,5 V ; puis `ghS` 0 → 1
  (700 ms) : la forme de s(t) à l'échelle, en pointillés fins, posée sur l'enveloppe du haut ; elles se séparent
  entre les deux zéros.
- **Après** (`fort`) : « Quand S_m dépasse U₀, l'enveloppe ne reproduit plus s(t) : c'est la
  [[surmod|surmodulation]]. Le message reçu serait déformé. »
- Conceptions : (2) `surmodulation-nature` (« moduler plus fort, c'est mieux »), leurre principal ; (1) même
  conception, forme « U₀ ne règle que l'échelle ». Capacités 1.3.4.10, 1.3.4.12. Le fait sert à `conditions` (22),
  revient au gabarit 2 (une fois sur quatre, S_m > U₀) et au gabarit 3 (forme « surmodulation »).

### 5.2 `lire-F` · question, le piège F et f (étape 15)

- **Partie** : Lire l'écran. **Scène** `courbe`, jeu `am`,
  `set: { voie: 'S', U0: 4.0, Sm: 3.0, F: 8000, f: 400, env: 0, gh: 0, g0: 0, crochet: 0, ts: 0 }`.
  Titre « Deux rythmes sur un écran » ; sous-titre « 0,5 ms par division · 40 oscillations sur l'écran ». L'écran
  10 × 8, u_S seule, renflements à 0, 5 et 10 divisions, resserrements à 2,5 et 7,5 ; **l'enveloppe retirée** ; aucune
  flèche, aucun crochet.
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'étape précédente (`role-U0` : l'enveloppe |s(t)|,
  deux fois plus rapide, vue en fantôme, retirée ici). Le sous-titre donne le nombre d'oscillations (à 390 px, on ne
  peut pas compter 40 traits) ; il ne donne ni T_p ni F. **Aucune fréquence de la figure-clé n'a été écrite** : `sinus`
  était à 20 kHz, `sav-f` à 5,0 kHz. L'expression u_S = A[1 + m cos(2πft)]cos(2πFt) de `multiplieur` dit que F est la
  porteuse ; elle ne dit pas laquelle des deux périodes de l'écran est la plus courte.
- **Texte** : « Sur cet écran, il y a deux rythmes. Les oscillations rapides sont celles de la porteuse, de
  fréquence F. L'enveloppe se répète à la fréquence f du message. »
- **Question** (Q, options mélangées) : « F et f valent : »
  1. ✓ « F = 8,0 kHz et f = 400 Hz » · fb : « Oui : T_p = 5,0 ms/40 = 0,125 ms, et l'enveloppe se répète en
     5 divisions, soit 2,5 ms. »
  2. ✗ « F = 400 Hz et f = 8,0 kHz » · fb : « Tu as échangé les deux rôles. La porteuse est la plus rapide : c'est
     elle qui a la plus grande fréquence. » · indice : « Laquelle des deux se répète le plus souvent sur l'écran ? »
  3. ✗ « F = 8,0 kHz et f = 800 Hz » · fb : « Tu as mesuré d'un renflement au resserrement suivant : c'est une
     demi-période. » · indice : « Mesure d'un renflement au renflement suivant. »
- **Révélation** : `crochet` 0 → 1 (900 ms) : un crochet sur toute la largeur, « 40 oscillations · 5,0 ms » ; puis
  `ts` 0 → 1 (700 ms) : la double flèche de 0 à 5 divisions, entre deux renflements, « T_s = 5 div = 2,5 ms ».
- **Après** : `tex` (deux rangées) : T_p = 5,0 ms/40 = 0,125 ms ; F = 1/T_p = 8,0 kHz et f = 1/T_s = 400 Hz.
  `html` : « Au bac, la porteuse s'appelle F_p ou f_p, le signal modulant f_s (2017 N, 2023 N). Ici F/f = 20, réduit
  pour qu'on voie les oscillations ; à la radio, F dépasse cent fois f. »
- Conceptions : (2) `porteuse-vs-signal-modulant` (les deux rôles échangés : c'est le piège des propositions A et D de
  2023 N, 3-1), leurre principal ; (3) `lecture-oscillogramme` (demi-période). Capacité 1.3.4.12. Le geste revient à
  `bac` et `bac-ed` (2023 N), au `rappel` (fréquence de l'enveloppe) et au gabarit 3.

### 5.3 `bac2-rc` · dérivation au bac, la qualité du détecteur (étape 43)

- **Partie** : Au bac. **Scène** `circuit`, jeu `bac25n`, `set: { fig: 1, et: 2, lect: 0 }`. Titre « Sujet 2025 N,
  Ex. 3, partie 3 » ; sous-titre « f_p = 162 kHz · f_s = 5 kHz · R₀ = 1,5 kΩ · C₀ = 1 µF ». La figure 4 redessinée
  (§7.2), l'étage 2 encadré.
- **Ce que l'élève a sous les yeux** : la figure ; la question 3-3 citée : « 3-3. (0,5) La fréquence du signal
  modulant est $f_s = 5\ \text{kHz}$. Si on ajuste $R$ à la valeur $R_0 = 1{,}5\ \text{k}\Omega$, aura-t-on une
  démodulation de bonne qualité ? Justifier. » ; une ligne sous la figure : « C₀ = 1 µF : trouvée à la partie 1 du même
  sujet » (`docs/sujets/pc/rc-charge.md`, 2025 N, partie 1) ; l'étape précédente (`bac2-c1`, C₁ ≈ 4,8 × 10⁻¹⁰ F).
  **Aucune valeur de τ, de T_s ni de T_p n'est écrite.** La condition T_p ≪ τ < T_s a été vue à `rc-condition` (34) :
  c'est elle qu'on applique.
- **`deriv`** (deux lignes, puis la troisième se choisit) :
  1. τ = R₀C₀ = 1,5 × 10³ × 1 × 10⁻⁶ = 1,5 × 10⁻³ s · r : « la constante de temps du détecteur »
  2. T_s = 1/f_s = 2,0 × 10⁻⁴ s ; T_p = 1/f_p ≈ 6,2 × 10⁻⁶ s · r : « les deux périodes à comparer »
- **Question** (`pari` avec `ok`, donc options mélangées, cachée jusqu'à la 2ᵉ ligne) : « Démodulation de bonne
  qualité ? »
  1. ✓ « non : τ est plus grand que T_s » · fb : « Oui : τ = 1,5 ms dépasse T_s = 0,20 ms. u_C ne redescend pas avec
     l'enveloppe. »
  2. ✗ « oui : τ est très grand devant T_p » · fb : « Tu n'as vérifié qu'une moitié de la condition. τ doit aussi
     rester plus petit que T_s. » · indice : « Compare aussi τ et T_s. »
  3. ✗ « non : τ est trop petit devant T_p » · fb : « Tu as comparé dans le mauvais sens : 1,5 ms vaut environ 240 fois
     T_p. » · indice : « Écris τ et T_p dans la même unité. »
- **Après** : `tex` : T_p ≪ τ, mais τ > T_s ; `html` : « La condition T_p ≪ τ < T_s n'est pas remplie : réponse
  « non », justifiée par la comparaison chiffrée. 0,5 point (barème imprimé). »
- Conceptions : (2) `demodulation-detecteur-crete` (demi-condition), leurre principal ; (3) même conception, forme
  inversée. Capacités 1.3.4.17, 1.3.4.19. Une ligne choisie de plus à `bac2-role` et à `bac2-c1` : l'élève choisit
  trois lignes de la copie (B6). Le geste revient à `q3` et au gabarit 6 (forme 2025 N).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/ondes-em-modulation/items.yaml` (préfixe `mc.physics.pc_ondes_em_modulation.`, dix entrées) ;
bible E5 ; ajoutées ici (+), avec leur raison. **Cette table est la liste « conception → étape » à rendre avec la
leçon.**

| Conception (slug) | Source | Étape qui la confronte (leurre) |
|---|---|---|
| on rayonne un signal quelle que soit la taille de l'antenne (`antenne-taille-vs-longueur-onde`) | items | gabarit 1, **seulement si** la phrase sur l'antenne est sourcée (§10 point 5) ; sinon aucune |
| λ = c/f mal manié (`lambda-relation-cf`) | items | `lambda-voix` ; gabarit 1 |
| porteuse et message confondus, l'information dans la fréquence (`porteuse-vs-signal-modulant`) | items ; bible (« l'information est dans la fréquence », « porteuse et modulant inversés », piège F et f) | `cadran-pari`, `enveloppe-pari`, `lire-F`, `porteuse-pari`, `rappel`, `F-grand-pari`, `q2` |
| taux de modulation mal calculé (`taux-modulation-calcul`) | items | `multiplieur`, `taux`, `taux-num`, `rappel`, `conditions`, `q1` |
| surmodulation mal comprise : m > 1 mieux, ou réparable (`surmodulation-nature`) | items ; bible | `surmod-pari` (deux formes), `conditions` ; forme « réparable » : gabarits 2 et 3 |
| rôle du détecteur, de son condensateur (`demodulation-detecteur-crete`) | items ; bible | `diode`, `condensateur`, `rc-pari` (deux formes), `rc-condition` (deux formes), `bac2-rc`, `q3` |
| rôle du circuit accordé (`circuit-accorde-selection`) | items ; bible | `meme-frequence`, `melange-pari`, `bouchon-pari` (deux formes) |
| oscillogramme lu sans calibration, mauvais repères (`lecture-oscillogramme`) | items ; bible | `sav-f`, `sinus`, `lire-F`, `entrees` (deux formes), `bac` |
| rôle d'un étage attribué à un autre (`etage-reception-role-confondu`) | items ; bible | `continue-pari` (deux formes), `etages` (deux), `chaine` (deux), `bac2-role` (deux) |
| raies du spectre mal placées (`spectre-raies-position`) | items ; bible | `trois-raies` (deux formes), `spectre-pari`, `stations`, `bande-sm` (deux) |
| +1 l'onde électromagnétique a besoin d'un fil ou d'un milieu | ajoutée (bible O1 : le contraste avec l'onde mécanique) | `hertz-pari`, `vide-pari` |
| +2 l'onde électromagnétique ne transporte pas d'énergie | ajoutée (1.3.4.7) | `hertz-pari` |
| +3 le son passe dans le vide | ajoutée (bible O1, `onde-sans-milieu`) | `vide-pari` |
| +4 fréquence et amplitude confondues (la fréquence baisse en route, les raies « grandissent » quand f monte) | ajoutée (1.3.4.5) | `cadran-pari`, `meme-frequence`, `spectre-pari` |
| +5 multiplier pris pour additionner | ajoutée (le schéma « X ») | `enveloppe-pari` |
| +6 A = U₀ | ajoutée (`spec-scene-modulation.md` §0.2 : « Un élève fidèle à la leçon calcule m = S_m/P_m ») | `multiplieur`, `taux-num` |
| +7 une amplitude peut être négative ; U₀ ne sert à rien (modulation proportionnelle) | ajoutée (1.3.4.9 : « fonction affine ») | `role-U0` (deux formes), `q2` |
| +8 deux signaux de mêmes fréquences se séparent par un filtre | ajoutée | `melange-pari` |
| +9 isoler une grandeur : 4π², carré, inversion ; facteur 2 du mauvais côté | ajoutée (sujets 2022 R, 2023 R, 2025 N) | `accord` (deux), `bac2-c1` (deux), `stations` |
| +10 conversions et puissances de dix (ms, km, nm, kHz, pF) | ajoutée (bible E5, prérequis) | `sav-f`, `celerite-em`, `lumiere` |
| +11 la célérité du son pour une onde électromagnétique | ajoutée | `celerite-em`, `lumiere`, `lambda-voix` |
| +12 la lumière n'est pas une onde électromagnétique | ajoutée (1.3.4.3) | gabarit 1 |
| +13 sens de la diode ; une diode bloquée qui conduit | ajoutée (1.3.4.19) | `diode`, `condensateur` |
| +14 la période écrite à la place de la fréquence dans cos(2πFt) | ajoutée (1.3.4.6) | `sinus` |
| +15 F ≫ f n'est qu'un confort de lecture | ajoutée (`spec-scene-modulation.md` §5.7 : F ≫ f ouvre la fenêtre du détecteur) | `F-grand-pari` |
| +16 chercher dans l'énoncé ce qui se lit sur la figure | ajoutée (bible : « piège de copie ») | `bac` |
| +17 T₀ pris pour N₀ ; racine oubliée | ajoutée (bible E3, prérequis) | `sav-lc` |

**Un leurre principal par pari** (B5) : `cadran-pari` `porteuse-vs-signal-modulant` ; `hertz-pari` +1 ; `vide-pari`
+1 ; `melange-pari` +8 ; `enveloppe-pari` `porteuse-vs-signal-modulant` (forme FM) ; `porteuse-pari`
`porteuse-vs-signal-modulant` ; `surmod-pari` `surmodulation-nature` ; `F-grand-pari` +15 ; `spectre-pari`
`spectre-raies-position` ; `bouchon-pari` `circuit-accorde-selection` ; `rc-pari` `demodulation-detecteur-crete`
(« plus lent, c'est mieux ») ; `continue-pari` `etage-reception-role-confondu`. Toutes les conceptions de la fiche bible
ont un leurre dans la leçon ; la forme « la surmodulation se répare » n'a le sien que dans les gabarits 2 et 3. D'
`items.yaml` : neuf sur dix dans la leçon, la dixième (`antenne-taille-vs-longueur-onde`) suspendue à §10 point 5.

---

## 7. Au bac (B6)

### 7.0 Le relevé : les questions telles qu'elles tombent

Onze sujets PC portent une partie « modulation » dans le dépôt : quatre vérifiés dans
`docs/sujets/pc/ondes-em-modulation.md`, sept dans le sas (chacun avec un `Statut: vérifié` **dans son fichier**, mais
non promu : §9.3 point 9). La bible écrit « 01 : 6/10 » (6 sujets sur les 10 de `01-programme` §3.3), non recompté ici.
Questions **mot pour mot**, barème imprimé entre parenthèses, comme dans les transcriptions.

| Sujet | Exercice, barème | Questions (mot pour mot) | Statut, réserve |
|---|---|---|---|
| **2017 N** (NS28F) | Ex. III, partie II, 1,75 pt (l. 20-50) | « 1. (0,75) Montrer, en précisant les expressions de $A$ et de $m$, que la tension $u_s(t)$ s'écrit sous la forme : $u_s(t) = A\left[1 + m \cos(2\pi f_s\,t)\right]\cos(2\pi F_p\,t)$. » ; « 2. En exploitant la courbe de la figure 4 : » « (0,5) Trouver les fréquences $F_p$ de la porteuse et $f_s$ de la tension modulante. » ; « (0,5) Déterminer le taux de modulation et en déduire la qualité de modulation. » | vérifié ; **F_p = 1 kHz mesuré, 2 kHz publié dans `bank.yaml` et `exercises.yaml`** (§9.3 point 10) |
| **2021 N** (NS 28F) | Ex. IV, partie III, 1,75 pt (l. 132-157) | « 1. (0,25) Définir la modulation d'amplitude. » ; « 2. Déterminer graphiquement : » « (0,5) les fréquences $F_p$ et $f_s$. » ; « (0,5) la valeur de $S_m$ et celle de $U_0$. » ; « 3. (0,5) La modulation réalisée dans ce cas sera-t-elle de bonne qualité ? Justifier votre réponse. » | vérifié ; comptage des oscillations de la porteuse « à confirmer » |
| **2023 N** (NS 28F) | Ex. 3, §3, 1,75 pt (l. 401-424) | §7.1 | vérifié ; 3-2-b à part (§9.3 point 7) |
| **2025 N** (NS28F) | Ex. 3, partie 3, 1,5 pt (l. 266-282) | §7.2 | vérifié |
| 2010 N (NS28) | Électricité, 2ᵉ partie, 1,75 pt (`_incoming/pc-2010-n.md` l. 1392-1408) | « **2-1-** *(0,75)* Quel est le rôle de chacun des étages Y et Z dans la réception de l'émission ? » ; « **2-2-** *(1)* S'assurer que l'étage X permet la sélection de l'émission désirée. » | sas ; défaut imprimé « 1 μF = 10⁻¹² F » |
| 2010 R (RS28) | Ex. 2, §II, 1,50 pt (`_incoming/pc-2010-r.md` l. 1124-1130) | « **2-1-** Quelle est la condition que doivent satisfaire les deux fréquences f_s et F_p pour avoir une bonne modulation ? **(0,25 pts)** » ; « **2-2-** Relier les courbes des figures 5 et 6 aux tensions correspondantes. **(0,75 pts)** » ; « **2-3-** Déterminer le taux de modulation m, sachant que la sensibilité verticale de l'oscilloscope est 1 V/div. Que peut-on déduire ? **(0,5 pts)** » | sas ; **le document français n'est pas l'édition ministérielle** (traduction professorale) ; figures 5 et 6 à des F_p/f_s différents |
| 2012 R (RS28) | Électricité, 2ᵉ partie, 2,00 pt (`_incoming/pc-2012-r.md` l. 1736-1756) | « **1-1-** Quel est le rôle de la partie 1 ? **(0,25)** » ; « **1-2-** Pour recevoir une onde AM de fréquence f = 160 KHz [sic, K majuscule], on fixe l'inductance de la bobine sur la valeur L₁. Calculer L₁. **(0,5)** » ; « **2-** Les deux parties **1 et 2**, permettent la démodulation du signal recu [sic]. Quel est le rôle de chacune des deux parties dans la démodulation ? **(0,5)** » ; « Associer chacune des courbes (a), (b) et (c), à la tension corréspondante [sic]. Justifier. » (question 3, 0,75) | sas ; **défaut F1** : l'original arabe dit « 2 et 3 » ; jamais repris tel quel |
| 2015 N (NS 28) | Ex. 3, 2ᵉ partie, 2,00 pt (`_incoming/pc-2015-n.md` l. 2098-2113) | « **2-1-** *(0,75)* L'expression de la tension $u_S(t)$ à la sortie du circuit multiplieur est : $u_S(t) = k\,u_1(t)\,u_2(t)$, avec $k$ une constante caractérisant le circuit multiplieur. Montrer que l'amplitude de la tension $u_S(t)$ s'écrit sous la forme : $$U_S = A\,[\,1 + m\cos(2\pi\,f\,t)\,]$$ en précisant les **expresions** de $A$ et $m$. » ; « **2-2-** *(0,5)* […] Déterminer la fréquence $f$ du signal modulant, et la fréquence $F$ de l'onde porteuse. » ; « **2-3-** *(0,75)* Montrer, en calculant la valeur du taux de modulation $m$, que la modulation est bonne. » | sas ; code « NS 28 » sans « F » : antérieur à l'option internationale |
| 2022 R (RS 28F) | Ex. 3, §3, 1,0 pt (`_incoming/pc-spc-2022-r.md` l. 535-539) | « **3.1.** (0,5) Quel est le rôle de chacune des deux parties 1 et 3 de ce montage ? » ; « **3.2.** (0,5) Déterminer la valeur de l'inductance $L$ de la bobine qui permet de recevoir l'onde radio de fréquence $f_0$. (On prend $\pi^2 = 10$). » | sas |
| 2023 R (RS 28F) | Ex. 3, §3, 1,0 pt (`_incoming/pc-spc-2023-r.md` l. 361-365) | « **3-1.** (0,25 pt) Donner le rôle de ce circuit bouchon LC. » ; « **3-2.** (0,75 pt) Trouver les valeurs limites $C_1$ et $C_2$ de la capacité $C$ du condensateur pour balayer la plage de fréquences qui va en modulation d'amplitude de $f_1 = 150\ \text{kHz}$ à $f_2 = 280\ \text{kHz}$ (on prend $\pi^2 = 10$). » | sas ; défaut du sujet : le même C vaut 10 µF puis 3 à 11 pF |
| 2025 R (RS28F) | Ex. 3, partie II, 1,25 pt (`_incoming/pc-spc-2025-r.md` l. 432-435) | « **1-** (0,5) Déterminer la fréquence $F$ de la porteuse et la fréquence $f$ de l'onde sonore. » ; « **2-** (0,75) Déterminer la valeur de $A$ et celle de $m$. Conclure à propos de la qualité de la modulation. » | sas |

Ce que le relevé dit de la forme des questions : lire F et f (7 sujets) ; m et la qualité (6) ; A et m par le
multiplieur (3) ; le rôle d'un étage (5) ; C ou L d'accord avec π² = 10 (5) ; le spectre (1, 2023 N) ; la qualité du
détecteur (1, 2025 N) ; la condition sur F et f énoncée (1, 2010 R). **Aucun sujet n'imprime la condition du détecteur
ni la forme « F ≫ f »** : §9.3 points 1 et 2.

### 7.1 L'exemple commenté : 2023 N, Exercice 3, §3 (1,5 point traité sur 1,75, barème imprimé)

Bac PC 2023, session normale (NS 28F). Barème imprimé 0,5 + 0,5 + 0,25 + 0,5. Figure 5 (l. 426-470) : 12 × 8
divisions, axes non chiffrés hors le « 0 » ; repère en L au trait (7 div ; +2 div), flèche « 2V » et flèche « 1 ms »
d'une division chacune ; enveloppe : maximum 3 divisions (6 V), minimum 1 division (2 V) ; renflements à 0, 5 et 10 ms ;
T_p = 0,25 ms. Citations mot pour mot (l. 403-424) :
- énoncé : « La courbe de la figure 5 représente l'évolution temporelle de la tension $u(t)$ associée à un signal
  modulé en amplitude. L'expression mathématique de $u(t)$ est de la forme :
  $u(t) = A\left(1 + m.\cos(2\pi f_s.t)\right).\cos(2\pi f_p.t)$ avec $A$ est une constante, $m$ est le taux de
  modulation, $f_s$ et $f_p$ sont respectivement les fréquences du signal modulant et de la porteuse. »
- « **3-1.** (0,5) Choisir la bonne proposition : » A « La fréquence du signal modulant est $4\ \text{kHz}$. » ;
  B « La fréquence de la porteuse est $4\ \text{kHz}$. » ; C « La fréquence du signal modulant est $100\ \text{Hz}$. » ;
  D « La fréquence de la porteuse est $200\ \text{Hz}$. » (le scan écrit « est **de** 4 kHz », §9.3 point 8)
- « **3-2.** Répondre par vrai ou faux en justifiant : » « **a-** (0,5) Le taux de modulation est $m = 0{,}4$. »
- « **3-3.** (0,5) Représenter l'allure du spectre de fréquences du signal modulé $u(t)$ sans respect d'échelle très
  précise. »

**3-2-b** (« (0,25) La valeur de la composante continue de la tension est : $U_0 = 2\ \text{V}$. ») n'est **pas** traitée :
l'expression donnée ne contient pas U₀, et sa réponse suppose A = U₀ (§9.3 point 7).

Déroulé :
- `bac` : le premier geste (§4) : lire ce que vaut une division.
- `bac-ed` (D commenté) : 1 division = 1 ms et 2 V (r : le repère couvre une division, ce n'est pas une période) ;
  3-1 : d'un renflement au suivant, 5 divisions : T_s = 5 ms, f_s = 200 Hz ; sur une division, 4 oscillations rapides :
  T_p = 0,25 ms, f_p = 4 kHz : **B** (r : A et D échangent porteuse et modulant, `lire-F`) ; 3-2-a : U_max = 3 × 2 = 6 V,
  U_min = 1 × 2 = 2 V, m = (6 − 2)/(6 + 2) = 0,5 : **faux** (r : `taux`) ; 3-3 : u = A cos(2πf_pt) + (Am/2)cos 2π(f_p −
  f_s)t + (Am/2)cos 2π(f_p + f_s)t ; A = (6 + 2)/2 = 4 V ; trois raies à 3,8 kHz (1 V), 4 kHz (4 V), 4,2 kHz (1 V)
  (r : `trois-raies`). Barème 0,5 × 3 cité ; 3-2-b dite « non traitée ici ».

### 7.2 Le second exemple, que l'élève complète : 2025 N, Exercice 3, partie 3 (1,5 point, barème imprimé)

Bac PC 2025, session normale (NS28F). Barème imprimé 0,25 + 0,75 + 0,5. Données : diode idéale, bobine (b) idéale,
L = 2 mH, f_p = 162 kHz, π² = 10, f_s = 5 kHz, R₀ = 1,5 kΩ, C₀ = 1 µF (partie 1 du même sujet : `rc-charge.md`, 2025 N,
« $C_0=1\ \mu\text{F}$ »). Figure 4 (l. 284-304) : étage 1 (antenne en mât surmonté d'un V ouvert vers le haut, bobine
(b) ∥ C variable), bloc « Amplification », étage 2 (diode D vers B, rhéostat R de B à M, C₀ de N à M, C₂ en série,
R₂), bloc « Amplification », « HP ». Citations mot pour mot (l. 268-282) :
- énoncé : « On utilise une chaine électronique simplifiée représentée sur la figure 4 pour sélectionner et
  démoduler une onde électromagnétique modulée en amplitude. » ; « Dans cette chaine on utilise une diode $D$
  considérée idéale, la bobine $(b)$ (supposée aussi idéale) et le condensateur de capacité $C_0$ précédemment
  utilisé. »
- « **3-1.** (0,25) Quel est le rôle de l'étage 2 ? »
- « **3-2.** (0,75) Trouver la valeur $C_1$ à laquelle il faut ajuster la capacité $C$ pour capter le signal modulé
  de fréquence $f_p = 162\ \text{kHz}$ sachant que $L = 2\ \text{mH}$ (on prend $\pi^2 = 10$). »
- « **3-3.** (0,5) La fréquence du signal modulant est $f_s = 5\ \text{kHz}$. Si on ajuste $R$ à la valeur
  $R_0 = 1{,}5\ \text{k}\Omega$, aura-t-on une démodulation de bonne qualité ? Justifier. »

**Les lignes que l'élève choisit** (B6, trois) : le rôle de l'étage 2 (`bac2-role`), la valeur C₁ ≈ 4,8 × 10⁻¹⁰ F
(`bac2-c1`), la conclusion « non : τ > T_s » (`bac2-rc`, §5.3).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Aucun point de barème n'est inventé ; aucune phrase
sur ce que fait « le correcteur ».

---

## 8. Les exercices générés (`components/pilote/exercices/modulation.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée ; chaque piège porte `fb` et `erreur` (slug du §6) ; chaque question
`sujet`. **Capacités** : mêmes ids pour `pc-pc` et `pc-sm` (1.3.4.1 à 1.3.4.19). **Tolérances** : calcul depuis des
valeurs imprimées, `tol.rel` 0,02 (couvre π² = 10 contre 9,87 : 1,3 %) ; lecture d'un écran à divisions : extrema et
débuts de période **sur des traits ou des demi-traits** (lecture exacte) ; toute valeur calculée depuis une lecture
hérite de `tol.rel` 0,05. **Rejet général** : un piège à moins de 2 % de la réponse, ou égal à un autre piège ; une
réponse ou un piège sur une demi-unité du dernier chiffre affiché. **Jamais** une question ne redonne une valeur
qu'une question précédente fait trouver. **Arrondi** explicite au nombre de chiffres des données.

**Niveaux d'habileté du cadre** (PC p. 18, `pc-pc.yaml` l. 43-56 ; SM `pc-sm.yaml` l. 46-55) : **R** « Utilisation des
ressources (connaissances et savoir-faire) », **E** « Application d'une solution expérimentale », **P** « Résolution de
problème ». Poids de tirage : PC 50 / 15 / 35 ; SM 45 / 15 / 40, répartis également entre les gabarits d'un niveau.

| # | id | Niveau | Tirage et réponse | Capacités | Pièges |
|---|---|---|---|---|---|
| 1 | `em-onde` | R, niveau 1 | vrai ou faux et QCM tirés : se propage dans le vide ; transporte de l'énergie, pas de matière ; c = 3,00 × 10⁸ m·s⁻¹ (pièges : 340 m·s⁻¹, 3,00 × 10⁵ m·s⁻¹) ; l'antenne émettrice émet à la fréquence de sa tension, la réceptrice rend la même ; une antenne de téléphone émet et reçoit ; la lumière visible (400 à 800 nm dans le vide) est une onde EM d'un domaine étroit. Calculs : t = d/c, d ∈ {3,0 km ; 36 000 km ; 3,84 × 10⁵ km}, t en µs, ms ou s ; λ = c/F, F ∈ {162 kHz ; 540 kHz ; 1,0 MHz ; 100 MHz} ; ν = c/λ pour une λ visible. | 1.3.4.2, 1.3.4.3, 1.3.4.4, 1.3.4.5, 1.3.4.7, 1.3.4.8 | +1, +2, +3, +4, +10, +11, +12 ; `lambda-relation-cf` ; `antenne-taille-vs-longueur-onde` (seulement après §10 point 5) |
| 2 | `am-expression` | R, niveau 2 | **formes 2017 N, 2015 N, 2025 R** : u(t) = U₀ + S_m cos(2πft) et p(t) = P_m cos(2πFt) sur E₁ et E₂ (côté tiré), k : montrer u_S = A[1 + m cos(2πft)]cos(2πFt) (choisir la mise en facteur), A et m littéraux puis chiffrés, conclure (m < 1 ; F/f). k ∈ {0,10 ; 0,20 ; 0,25 ; 0,50} V⁻¹ ; P_m ∈ {1,0 ; 2,0 ; 3,0 ; 4,0 ; 5,0} V ; U₀ ∈ {1,0 ; 1,5 ; 2,0 ; 3,0 ; 4,0 ; 5,0} V ; S_m ∈ {0,5 ; 1,0 ; 1,5 ; 2,0 ; 3,0} V (une fois sur quatre S_m > U₀) ; F, f tirés avec F/f ≥ 20 ou F/f ≤ 5. **Une fois sur trois** : lire U_m et F dans une expression p(t) = P_m cos(ωt) (ω tiré, dont 1,0 × 10⁵π). **Rejet** : kP_m = 1 (A = U₀ égalerait le piège +6) ; P_m = U₀ (S_m/P_m égalerait S_m/U₀) ; S_m = U₀ (m = 1) ; 5 < F/f < 20 (« F ≫ f » indécidable). | 1.3.4.6, 1.3.4.9, 1.3.4.10, 1.3.4.11 | A = U₀ (+6) ; m = U₀/S_m, m = S_m/P_m (`taux-modulation-calcul`) ; m > 1 jugé bon ou « corrigé à la réception » (`surmodulation-nature`) ; amplitude négative (+7) ; T à la place de F (+14) |
| 3 | `am-oscillo` | E, niveau 2 | **document** : un écran tiré parmi quatre présentations des sujets (10 × 8 et coin d'étalonnage ; 12 × 8 et repère en L, **forme 2023 N** ; « 1div » seule, **forme 2015 N** ; double flèche de calibration sur deux carreaux, **forme 2025 R**). Sensibilités ∈ {0,5 ; 1 ; 2} V/div et {0,1 ; 0,2 ; 0,5 ; 1 ; 2} ms/div ; T_s ∈ {4 ; 5 ; 6 ; 8} div ; F/f ∈ {10 ; 12} (au plus 24 oscillations à l'écran : comptables à 390 px) ; U_max, U_min sur des demi-divisions, 0,2 ≤ m ≤ 0,8. Questions : F, f, U_max, U_min, A, m, qualité. **Une fois sur trois, forme 2021 N** : les deux entrées à l'écran (u₁ porteuse, u₂ = U₀ + s(t)) : F, f, S_m, U₀, m = S_m/U₀, qualité. **Une fois sur cinq, forme surmodulée** : l'enveloppe touche l'axe, U_min = 0 lu ; conclure « surmodulation » (et non « m = 1, bonne »). | 1.3.4.12, 1.3.4.10, 1.3.4.17 | étalonnage pris pour une période, demi-période, sensibilité oubliée, crête à crête (`lecture-oscillogramme`) ; F et f échangés (`porteuse-vs-signal-modulant`) ; m avec U_max seul (`taux-modulation-calcul`) ; A = U₀ (+6) ; surmodulation lue « m = 1, limite acceptable » (`surmodulation-nature`) |
| 4 | `am-spectre` | R, niveau 2 | **forme 2023 N** : de F, f, A, m (donnés ou lus), choisir l'allure du spectre parmi trois dessins (raies et hauteurs) ; **inverse** : un spectre à trois raies chiffrées → F, f, m, A ; **stations** : deux porteuses voisines, écart ΔF ∈ {9 ; 10 ; 20} kHz → f maximale. F ∈ {4 ; 5 ; 10 ; 20 ; 162 ; 540 ; 1 000} kHz, f ∈ {0,1 ; 0,2 ; 0,5 ; 1 ; 2 ; 4,5} kHz avec F/f ≥ 10 ; A ∈ {1 ; 2 ; 4 ; 5} V ; m ∈ {0,2 … 0,8} par 0,1. **Rejet** : F − f = f ; Am/2 égal à un piège de hauteur. | 1.3.4.15 | raie à f, raies à F ± 2f, ½ oublié (Am sur les côtés), A(1 + m) au centre (`spectre-raies-position`) ; f ≤ ΔF au lieu de ΔF/2 (`spectre-raies-position`) ; facteur 2 du mauvais côté (+9) |
| 5 | `accord` | P, niveau 2 | **formes 2025 N, 2022 R, 2012 R** : C (ou L) pour une fréquence donnée, π² = 10 écrit ; **forme 2023 R** : C₁ et C₂ pour une plage f₁-f₂ ; **forme 2010 N** : L et une plage [C₁ ; C₂] données, vérifier qu'une station F est captée (calculer C requise, ou la plage de fréquences) ; une fois sur quatre, le rôle du circuit bouchon (QCM : sélectionner, amplifier, démoduler). L ∈ {2 ; 5 ; 10 ; 100} mH ; F ∈ {150 … 1 600} kHz ; résultats entre 1 pF et 10 nF. **Rejet** : un tirage dont la réponse sort de 1 pF-10 nF ; une station au bord de la plage (à moins de 3 %). | 1.3.4.18, 1.3.4.14 | 4π² oublié, F non élevée au carré, C = 4π²LF² (+9) ; C₁ et C₂ échangés (la grande fréquence va avec la petite capacité) (+9) ; pF, nF, kHz (+10) ; « le bouchon démodule » ou « garde la plus forte » (`circuit-accorde-selection`) |
| 6 | `detection` | P, niveau 3 | **forme 2025 N** : R₀, C₀, f_p, f_s : τ, T_p, T_s, verdict justifié (trois options justifiées) ; **choix** : trois ou quatre valeurs de R (ou de C), garder celle qui donne une bonne détection ; **forme oscillogramme** : trois tracés de u_C (suit la porteuse, suit l'enveloppe, rate les creux) à associer à trois τ. F ∈ {5 … 50 kHz} (TP) ou {100 … 1 000 kHz} ; f ∈ {0,1 … 5 kHz} ; R ∈ {0,1 … 100} kΩ ; C ∈ {1 nF … 1 µF}. **Rejet** (pour que « T_p ≪ τ < T_s » et « T_p ≪ τ ≪ T_s » tranchent pareil, §10 point 3) : une « bonne » détection exige τ ≥ 10 T_p et τ ≤ T_s/3 ; une « mauvaise » exige τ ≤ T_p ou τ ≥ T_s ; aucun tirage entre les deux. | 1.3.4.17, 1.3.4.19, 1.3.4.16 | demi-condition, condition inversée, « plus grand, c'est mieux » (`demodulation-detecteur-crete`) ; T_p et T_s échangés (`porteuse-vs-signal-modulant`) ; kΩ × nF mal converti (+10) |
| 7 | `recepteur` | E, niveau 2 | **document** : un schéma de récepteur tiré parmi les dispositions des sujets (étages X, Y, Z de 2010 N ; parties 1, 2, 3 de 2012 R et 2022 R ; étages 1 et 2 de 2025 N ; antenne et circuit bouchon de 2023 R) : rôle d'un étage, d'un constituant (diode, C₀, R, C₂ en série) ; **forme 2012 R**, question 3 : associer trois oscillogrammes (onde modulée ; enveloppe au-dessus de zéro ; message centré) aux tensions de sortie des parties ; **chaîne** : ordre des opérations de l'émission et de la réception ; étapes de la modulation (ajouter U₀, multiplier). Les libellés de 2012 R ne reprennent **jamais** « les deux parties 1 et 2 » (défaut F1). | 1.3.4.1, 1.3.4.11, 1.3.4.13, 1.3.4.14, 1.3.4.16, 1.3.4.19 | `etage-reception-role-confondu` (le bouchon qui démodule, la modulation au récepteur, passe-haut et détecteur échangés) ; la composante continue prise pour le message (`etage-reception-role-confondu`) ; diode bloquée qui conduit (+13) |

**Couverture (B7)** : 1.3.4.1 (7), 1.3.4.2 (1), 1.3.4.3 (1), 1.3.4.4 (1), 1.3.4.5 (1), 1.3.4.6 (2), 1.3.4.7 (1), 1.3.4.8
(1), 1.3.4.9 (2), 1.3.4.10 (2, 3), 1.3.4.11 (2, 7), 1.3.4.12 (3), 1.3.4.13 (7), 1.3.4.14 (5, 7), 1.3.4.15 (4), 1.3.4.16
(6, 7), 1.3.4.17 (3, 6), 1.3.4.18 (5), 1.3.4.19 (6, 7). La leçon enseigne chacune (§1.2). Aucun gabarit n'utilise les
valeurs de 2017 N (litige F_p) ni le libellé fautif de 2012 R. **Renvois de `fin`** : onde EM, antenne, c, lumière → 1 ;
multiplieur, A, m, conditions → 2 ; lecture d'écran → 3 ; spectre → 4 ; accord → 5 ; détecteur → 6 ; étages, chaîne →
7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**Prérequis.** `sav-f` : T = 2,0/10 = 0,20 ms ; f = 1/(2,0 × 10⁻⁴) = 5,0 × 10³ Hz ; pièges 1/0,20 = 5,0 (Hz) et
T = 10/2,0 = 5 ms → 200 Hz. `sav-lc` : LC = 1,0 × 10⁻² × 1,0 × 10⁻⁶ = 1,0 × 10⁻⁸ ; √ = 1,0 × 10⁻⁴ ; T₀ = 6,283 × 10⁻⁴ s ;
N₀ = 1 592 Hz → 1,6 × 10³ Hz ; pièges 6,3 × 10⁻⁴ (T₀) et 1/(2π × 10⁻⁸) = 1,59 × 10⁷ → 1,6 × 10⁷ Hz.

**Ondes EM.** `cadran-pari` : 540/20 = 27. `celerite-em` : 3,0 × 10³/3,00 × 10⁸ = 1,0 × 10⁻⁵ s = 10 µs ; pièges
3,0/3,00 × 10⁸ = 1,0 × 10⁻⁸ s = 10 ns et 3,0 × 10³/340 = 8,82 s → 8,8 s. `lumiere` : 3,00 × 10⁸/(800 × 10⁻⁹) =
3,75 × 10¹⁴ → 3,8 × 10¹⁴ Hz ; /(400 × 10⁻⁹) = 7,5 × 10¹⁴ Hz ; pièges avec 10⁻⁶ : 3,75 × 10¹¹ et 7,5 × 10¹¹ ; avec
340 m·s⁻¹ : 340/(800 × 10⁻⁹) = 4,25 × 10⁸ → 4,3 × 10⁸ et 340/(400 × 10⁻⁹) = 8,5 × 10⁸. `lambda-voix` : 3,00 × 10⁸/1,0 × 10³
= 3,0 × 10⁵ m = 300 km ; pièges 3,0 × 10¹¹ m et 340/1,0 × 10³ = 0,34 m ; à 540 kHz : 3,00 × 10⁸/5,40 × 10⁵ = 555,6 m →
556 m. `sinus` : U_m = 3 div × 1 V = 3,0 V ; T = 5 div × 0,01 ms = 0,05 ms ; F = 2,0 × 10⁴ Hz ; pièges 5,0 × 10⁻⁵ (T)
et 6,0 V (crête à crête).

**Figure-clé** (k = 0,25 V⁻¹, P_m = 2,0 V, kP_m = 0,50). u(t) = 4,0 + 3,0 cos(2π·400t) V, de 1,0 à 7,0 V, soit 0,5 à
3,5 div à 2 V/div. A = 0,50 × 4,0 = 2,0 V ; m = 3,0/4,0 = 0,75 ; U_max = 0,50 × 7,0 = 3,5 V ; U_min = 0,50 × 1,0 = 0,5 V.
T_s = 1/400 = 2,5 ms = 5 div ; T_p = 1/8 000 = 0,125 ms = 0,25 div ; 10 div × 0,5 ms = 5,0 ms ; 5,0/0,125 = 40
oscillations ; F/f = 20, entier (les sommets de la porteuse tombent sur les extrema : cos(2π·8 000·1,25 × 10⁻³) =
cos(20π) = 1). `lire-F` : pièges 400 Hz / 8,0 kHz (échange) et 2,5 div × 0,5 = 1,25 ms → 800 Hz. `role-U0` : U₀ = 0 →
amplitude 0,50 × 3,0 |cos(2π·400t)| = 1,5 |cos| V, période 1,25 ms. `entrees` : U₀ = (7,0 + 1,0)/2 = 4,0 V, S_m = (7,0 −
1,0)/2 = 3,0 V ; pièges sans le facteur 2 V/div : (3,5 + 0,5)/2 = 2,0 et (3,5 − 0,5)/2 = 1,5 ; crête à crête 6,0 V.
`porteuse-pari` : F = 4,0 kHz → T_p = 0,25 ms = 0,5 div, 20 oscillations, F/f = 10, entier. `taux`, `taux-num` :
m = (3,5 − 0,5)/(3,5 + 0,5) = 0,75 ; A = (3,5 + 0,5)/2 = 2,0 V ; pièges 3,0/3,5 = 0,857 → 0,86 et A = U₀ = 4,0 V.
`rappel` : m = 1,0/2,0 = 0,50 ; piège 2,0/1,0 = 2,0 ; l'enveloppe à 2,0 kHz, piège 1,0 MHz.

`surmod-pari` (U₀ = 2,0 V, S_m = 3,0 V) : m = 1,5 ; A = 0,50 × 2,0 = 1,0 V ; U_max = 1,0 × 2,5 = 2,5 V ; bosse
secondaire A(m − 1) = 0,5 V ; zéros de l'enveloppe où cos(2π·400t) = −1/1,5 = −0,667 : arccos(−0,667) = 2,301 rad,
t = 2,301/(2π × 400) = 0,916 ms = 1,83 div, et (2π − 2,301)/(2π × 400) = 1,585 ms = 3,17 div ; pincement de 1,34 div
centré sur le resserrement (2,5 div). À U₀ = 3,0 V : m = 1, l'enveloppe touche zéro à 2,5 div. `F-grand-pari`
(F = 1,2 kHz) : T_p = 0,833 ms = 1,67 div ; 6 oscillations ; F/f = 3 ; sommets positifs à t = 0 ; 0,833 ; 1,667 ;
2,5 ms : 0,50 × (4,0 + 3,0 × cos(0)) = 3,5 V, 0,50 × (4,0 + 3,0 × (−0,5)) = 1,25 V, 1,25 V, 3,5 V : le creux 0,5 V
n'est touché par aucun sommet positif.

**Spectre et accord.** `trois-raies` : Am/2 = 2,0 × 0,75/2 = 0,75 V ; raies 8,0 ∓ 0,4 = 7,6 et 8,4 kHz. `spectre-pari` :
f = 1,0 kHz → 7,0 et 9,0 kHz ; piège « tout glisse de 600 Hz » : 8,2 / 8,6 / 9,0 kHz. `stations` : (549 − 540)/2 =
4,5 kHz ; pièges 9,0 et 18 kHz. `accord` : 4π²LN₀² = 40 × 5,0 × 10⁻⁴ × (5,4 × 10⁵)² = 40 × 5,0 × 10⁻⁴ × 2,916 × 10¹¹ =
5,832 × 10⁹ ; C = 1,71 × 10⁻¹⁰ F → 1,7 × 10⁻¹⁰ F (avec π exact : 1,74 × 10⁻¹⁰ → 1,7 × 10⁻¹⁰, même affichage).
`bande-sm` : 540 ∓ 4,5 = 535,5 et 544,5 kHz ; ΔN ≥ 9 kHz → Q ≤ 540/9 = 60.

**Détecteur** (C = 100 nF, F = 8,0 kHz, f = 400 Hz) : τ = 0,05 ; 0,20 ; 0,50 ; 1,0 ; 2,5 ms pour R = 0,5 ; 2,0 ; 5,0 ;
10 ; 25 kΩ (500 × 10⁻⁷ = 5,0 × 10⁻⁵ s, etc.) ; chute entre deux sommets e^(−T_p/τ) : e^(−2,5) = 0,082, e^(−0,625) =
0,535, e^(−0,25) = 0,779, e^(−0,125) = 0,882, e^(−0,05) = 0,951 (valeurs de `spec-scene-modulation.md` §5.7, refaites).
`rc-pari` (τ = 2,5 ms) : sur une demi-période du message (1,25 ms), e^(−0,5) = 0,607 : de 3,5 V à 2,1 V, contre 0,5 V
pour l'enveloppe. `rc-condition` : 0,50/0,125 = 4 et 2,5/0,50 = 5. `continue-pari` : u_C ≈ A(1 + m cos) = 2,0 + 1,5 cos
(diode idéale, ondulation négligée), moyenne 2,0 V ; sortie 1,5 cos(2π·400t), centrée.

**Bac.** 2023 N : T_s = 5 div × 1 ms = 5 ms, f_s = 200 Hz ; 4 oscillations par division, T_p = 0,25 ms, f_p = 4 kHz ;
m = (6 − 2)/(6 + 2) = 0,5 ; A = 4 V ; Am/2 = 1 V ; raies 3,8, 4 et 4,2 kHz. 2025 N : 4π²Lf_p² = 40 × 2 × 10⁻³ ×
(1,62 × 10⁵)² = 0,08 × 2,6244 × 10¹⁰ = 2,0995 × 10⁹ ; C₁ = 4,76 × 10⁻¹⁰ → 4,8 × 10⁻¹⁰ F ; pièges 1/(2 × 10⁻³ ×
2,6244 × 10¹⁰) = 1,905 × 10⁻⁸ → 1,9 × 10⁻⁸ F et 1/(40 × 2 × 10⁻³ × 1,62 × 10⁵) = 7,72 × 10⁻⁵ → 7,7 × 10⁻⁵ F ;
τ = 1,5 × 10³ × 1 × 10⁻⁶ = 1,5 × 10⁻³ s ; T_s = 2,0 × 10⁻⁴ s ; T_p = 6,17 × 10⁻⁶ s ; τ/T_p ≈ 243 ; τ/T_s = 7,5.

**Bilan.** `q1` : 3,0/6,0 = 0,50 ; copie 3,0/4,5 = 0,667 → 0,67 ; piège 1,5/4,5 = 0,33. `q3` : RC = 1,0 µs < T_p = 2,0 µs.

**Autres sujets, pour les gabarits** (recalculés) : 2010 N, C requise pour 540 kHz avec L = 5,3 mH : 1,64 × 10⁻¹¹ F =
16,4 pF, dans [13,1 ; 52,4] pF (plage de 302 à 604 kHz) ; 2012 R, L₁ = 2,1 × 10⁻³ H (π exact) ; 2022 R, L = 1,00 × 10⁻² H
(π² = 10) ; 2023 R, C₁ = 1,1 × 10⁻¹¹ F (150 kHz), C₂ = 3,2 × 10⁻¹² F (280 kHz).

**Aucun leurre ne coïncide avec une réponse.** Les nombres qui reviennent : 540 kHz est la station de la leçon (énigme,
`meme-frequence`, `bouchon-pari`, `accord`, `bande-sm`, `retour`) et n'est jamais une réponse à choisir ; 0,75 est m
(partie 7) et 0,75 V la hauteur d'une raie latérale (partie 9), en apres seulement ; 4,5 kHz (`stations`) et 4,5 V
(`q1`) n'ont pas la même unité ; 4,0 kHz est la porteuse de `porteuse-pari` (donnée) et f_p de 2023 N (exemple
commenté, non demandé).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `hertz-pari` (pari, B8) | **Affiché** : Hertz relie deux tiges à une bobine qui fait jaillir des étincelles entre elles ; plus loin, un anneau ouvert, relié à rien, étincelle à son tour. **Non affichés** : la date, la distance, la fréquence (≈ 50 MHz), la citation « It's of no use whatsoever » | [Wikipédia, *Heinrich Hertz*](https://en.wikipedia.org/wiki/Heinrich_Hertz) (lu le 2026-12-11 : « Between 1886 and 1889 Hertz conducted a series of experiments » ; un dipôle de deux fils d'un mètre avec un éclateur, alimenté par une bobine de Ruhmkorff ; « a micrometer spark gap between the ends » du récepteur, une boucle résonante) | [S] : mémoires de Hertz non lus ; la bible écrit [V] pour la même page |
| 2. fiche `antenne` (sans pari) | En décembre 1901, Marconi annonce avoir reçu à Terre-Neuve la lettre S envoyée de Cornouailles, à environ 3 500 km ; aucun témoin indépendant ne l'a confirmé. Prix Nobel 1909, avec Braun | [Wikipédia, *Guglielmo Marconi*](https://en.wikipedia.org/wiki/Guglielmo_Marconi) (lu le 2026-12-11 : « about 2,200 miles (3,500 km) » ; « There was no independent confirmation of the reported reception » ; « jointly received the 1909 Nobel Prize in Physics with Ferdinand Braun ») | [S] |
| (non affichée) | La « première émission » de Fessenden, Noël 1906 | [Wikipédia, *Reginald Fessenden*](https://en.wikipedia.org/wiki/Reginald_Fessenden) (lu le 2026-12-11 : premier récit en 1928, récit détaillé en 1932 ; « there did not appear to be any independent corroborating evidence for his account ») | [L] : ni pari, ni fiche (bible E5 ③ ; 02 §5.4) |

Le téléphone sous cloche (`vide-pari`) n'est pas un fait d'histoire : c'est une expérience de cours, sans nom ni date.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **La forme de la condition du détecteur.** Aucun sujet transcrit ne l'imprime (recherche « \ll », « ≪ »,
   « qualité » dans `docs/sujets/` : seules des questions « de bonne qualité ? Justifier ») ; la bible écrit
   1/F ≪ RC < 1/f [À VÉRIFIER] ; les vérificateurs du sas écrivent 1/f_p ≪ R₀C₀ ≪ 1/f_s. Aucun corrigé officiel lu. La
   leçon écrit T_p ≪ τ < T_s (§10 point 3) ; les gabarits ne tirent jamais dans la zone où les deux formes divergent.
2. **« F ≫ f », et « au moins dix fois ».** Le seul sujet qui demande la condition (2010 R, 2-1) est une traduction non
   ministérielle ; « F_p ≥ 10·f_s » vient de la re-dérivation du transcripteur (« usage du cours »), pas du sujet. La
   leçon dit F ≫ f ; « au moins dix fois » attend une source (manuel ou corrigé).
3. **La taille d'une antenne de l'ordre de λ** (ancienne leçon R1 : « une antenne rayonne à l'échelle de sa longueur
   d'onde », admis ; bible E5 : « il faudrait des antennes immenses ») : physique classique, mais sans source dans le
   dépôt et hors cadre. Ne s'affiche qu'avec une source (§10 point 5).
4. **La limite d'audition « environ 20 kHz »** (`cadran-pari`) : vue en tronc commun ou au chapitre des ondes ? À
   situer ; la valeur elle-même est d'ordre de grandeur.
5. **La diode** (`diode`) : où l'élève l'a-t-il vue (tronc commun, électricité) ? Les sujets la donnent « idéale »
   (2025 N) sans la présenter.
6. **cos a · cos b = ½[cos(a − b) + cos(a + b)]** : au programme de maths de 1ère Bac SExp ou seulement SM ? (bible E5,
   prérequis [À VÉRIFIER]). Par défaut, donnée comme outil (§10 point 7).
7. **2023 N, 3-2-b** (« La valeur de la composante continue de la tension est : U₀ = 2 V ») : l'expression du sujet ne
   contient pas U₀ ; la transcription vérifiée conclut « faux » par U₀ = (U_max + U_min)/2 = 4 V, ce qui suppose
   A = U₀ (kP_m = 1). Le corrigé officiel n'est pas lu. Question écartée de l'exemple commenté jusque-là.
8. **2023 N, proposition B** : le scan porte « est **de** 4 kHz », la table de la transcription omet « de »
   (l. 382-383). Corriger la transcription (autre séance) avant de citer ; la leçon cite alors le scan.
9. **Les sept sujets du sas** : 2010 N, 2010 R, 2012 R, 2015 N, 2022 R, 2023 R, 2025 R ont un `Statut: vérifié` dans
   leur fichier mais restent dans `_incoming/` (README du sas : un exercice n'en sort qu'après vérification, puis
   déplacement). `JOURNAL-VERIFICATION.md` ne contient aucune entrée sur la modulation (recherche « modul » : rien).
   Aucun n'est un exemple de la leçon ; ils fondent des formes de gabarits. Réserves propres : 2010 R n'est pas
   l'édition ministérielle (traduction signée, `pc-2010-r.md` §1.7) ; 2012 R porte le défaut F1 (« parties 1 et 2 »
   pour « 2 et 3 ») ; 2015 N et 2010 N sont codés « NS 28 », antérieurs à l'option internationale ; 2023 R porte un
   défaut du sujet (le même C vaut 10 µF puis 3 à 11 pF).
10. **2017 N : F_p.** `bank.yaml` (`bk-2017-n-x3`) et `exercises.yaml` (`r-bac`) publient F_p = 2 kHz ; la mesure
    (`_incoming/pc-2017-n.md` §8.2) et le corrigé donnent 1 kHz (T_s = 10 ms = 10 T_p). À corriger dans l'ancienne
    leçon (autre séance) ; la nouvelle leçon n'emploie aucune valeur de 2017 N.
11. **2021 N** : le comptage des oscillations de la porteuse reste « à confirmer » (F_p ≈ 1 500 Hz) ; seule la forme
    (lire S_m et U₀ sur une entrée) sert, au gabarit 3.
12. **Histoire** : Hertz et Marconi [S] (Wikipédia seule) ; la réception de 1901 est contestée, la fiche le dit ;
    Fessenden [L], non affiché.
13. **« 6 sujets PC sur 10 »** (bible, `01-programme` §3.3) : non recompté. Le dépôt en compte onze avec une partie
    modulation (§7.0), sur des fenêtres d'années différentes.
14. **Le téléphone sous cloche** : la cloche de verre laisse passer les ondes radio (une cage métallique les
    arrêterait) ; avec une pompe réelle, le son ne disparaît pas tout à fait (le support vibre). L'option juste dit
    « presque plus », jamais « plus du tout ».
15. **Le rapport F/f réduit à 20** est écrit sur l'image ; « à la radio, F dépasse cent fois f » repose sur 540 kHz
    contre 5 kHz au plus (108) : ordre de grandeur, à garder vague.
16. **Les sujets de 2026** cités par la bible (PC N, PC R, SM R, [OFF-sujet]) ne sont pas transcrits : aucun n'est
    cité ; la forme « choix du condensateur de détection » (PC R 2026) est reprise au gabarit 6 sans citation.
17. **« Deux stations voisines à 540 et 549 kHz »** (`stations`) : présenté comme un exemple, sans dire que 9 kHz est
    l'espacement réglementaire (non vérifié).
18. **La bande d'une voix** (« de quelques centaines de hertz à quelques kilohertz ») : volontairement vague.
19. **`bande-sm`** applique ΔN = N₀/Q (RLC série, SM 1.3.3.21) au circuit bouchon (parallèle) : transfert qualitatif,
    marqué enrichissement. « Un circuit trop sélectif couperait les aigus » : physique classique, sans source dans le
    dépôt.
20. **Le vocabulaire « filtre passe-haut »** : employé par les vérificateurs du sas (2010 N, 2012 R) ; à confirmer dans
    un corrigé ou un manuel marocain avant d'en faire une fiche.
21. **1.3.4.2, « la vitesse de transmission des informations »** : lue comme la célérité c. Si le manuel y met autre
    chose (un débit), l'étape change.
22. **La définition de `fin`** reprend le libellé du cadre (1.3.4.9) en phrase ; la définition attendue au bac
    (2021 N, Q1) n'est pas vérifiée sur un corrigé : `q2` accepte cette forme.

---

## 10. Décisions à trancher (chacune avec son choix par défaut)

1. **Les scènes.** Deux copies adaptées (`courbe`, `circuit`) avec des jeux nouveaux et de petits symboles nouveaux
   (antenne, diode, « X », haut-parleur, téléphone, tiges et anneau). **Par défaut : ainsi, aucun type nouveau.** Si
   le coût de dessin est refusé, la variante la plus économe : `hertz-pari` et `vide-pari` sur `circuit` jeu `poste`
   (deux antennes ; le pari de Hertz en texte, la révélation par une étincelle dessinée entre deux traits) et la
   cloche reprise telle quelle du jeu `cloche` avec un rectangle pour le téléphone ; tout le reste inchangé.
2. **Les valeurs de la figure-clé** : F = 8,0 kHz, f = 400 Hz (F/f = 20, écrit sur l'image), k = 0,25 V⁻¹, P_m = 2,0 V,
   U₀ = 4,0 V, S_m = 3,0 V (m = 0,75, A = 2,0 V ≠ U₀), écran 10 × 8, 0,5 ms et 1 V par division, détecteur
   C = 100 nF et R de 0,5 à 25 kΩ. **Par défaut : celles-ci.** Aucune ne vient d'un sujet (2,0 kHz, en litige, est
   absente).
3. **La forme de la condition du détecteur.** Les sujets ne l'impriment pas (§9.3 point 1). **Par défaut :
   T_p ≪ τ = RC < T_s** dans la leçon (la forme de la bible), et des gabarits qui ne tirent jamais entre T_s/3 et T_s
   ni entre T_p et 10 T_p, pour que la forme « ≪ … ≪ » donne le même verdict.
4. **La condition sur les fréquences.** **Par défaut : « F ≫ f »**, sans chiffre affiché ; « au moins dix fois »
   seulement après une source (§9.3 point 2). Les gabarits ne tirent F/f qu'au-dessus de 10 ou au-dessous de 5.
5. **La taille d'antenne.** **Par défaut : `lambda-voix` calcule λ (300 km, 556 m) sans phrase sur l'antenne** ;
   l'argument de la porteuse repose sur `melange-pari`. La phrase « une antenne doit avoir une taille de l'ordre de λ »
   et le leurre `antenne-taille-vs-longueur-onde` (gabarit 1) n'entrent qu'avec une source.
6. **La partie SM.** **Par défaut : une étape, `bande-sm`, sous « Programme SM (utile pour tous) » avec « Passer à la
   suite »** (ADR 0052 point 4), marquée enrichissement. Alternative : la retirer (46 étapes, rappel à 20/46).
7. **Le spectre par cos a · cos b.** **Par défaut : la formule donnée comme outil de maths dans le texte de
   `trois-raies`, pour toutes les filières** ; l'élève choisit la ligne qui l'applique. Elle n'est pas démontrée.
8. **L'exemple commenté.** **Par défaut : 2023 N (vérifié), questions 3-1, 3-2-a et 3-3** ; 3-2-b dite « non traitée
   ici » tant que le corrigé n'est pas lu (§9.3 point 7) ; citation de la proposition B après correction de la
   transcription (§9.3 point 8).
9. **L'exemple complété.** **Par défaut : 2025 N, partie 3 (vérifié)**, C₀ = 1 µF donnée comme « trouvée à la
   partie 1 du même sujet ».
10. **La place dans l'année** (S1 en BIOF, S2 en arabophone). **Par défaut : une leçon autonome**, prérequis testés en
    tête (`sav-f`, `sav-lc`), τ = RC rappelé au moment où il sert, aucun renvoi à Newton ; dans la file, juste après
    `rlc-libre`.
11. **Les notations.** **Par défaut : F, f, T_p, T_s, u(t) sur E₁, p(t) sur E₂, u_S, A, m, U_max, U_min, N₀** ; les
    citations gardent F_p, f_p, f_s, u_s ; la tournure du sujet posée à côté dans l'`apres` de `lire-F`.
12. **Hertz** : **par défaut : le pari gardé, sans date affichée** ([S], 1886-1889 selon la source).
13. **Marconi et Fessenden** : **par défaut : Marconi en fiche `antenne`, avec le doute dit ; Fessenden ni pari ni
    fiche.**
14. **La filière SVT** : la leçon n'est pas au cadre SVT. **Par défaut : la leçon n'est listée que pour PC et SM dans
    le catalogue** ; rien n'est masqué à l'intérieur (pas de variable de filière, ADR 0052).
15. **Les unités** : **par défaut : « m·s⁻¹ » hors citations, « m.s⁻¹ » dans les citations**, comme `ondes-progressives`
    (décision d'ensemble encore ouverte, son §10 point 8).
16. **Le titre de la leçon** contient « modulation d'amplitude », ce qui oriente `enveloppe-pari` (§11). **Par défaut :
    garder le titre** ; les options du pari n'emploient pas le mot « amplitude » (« plus hautes » contre « plus
    serrées »).
17. **Route et fichiers** : **par défaut : `/pilote/modulation`, fichiers `modulation-*.js`
    (`-moteur`, `-outils`, `-scenes-a` : `circuit`, `-scenes-b` : `courbe`, `-scenes-c` : `quiz` et `end`), gabarits
    `exercices/modulation.js`**, contenu sous `content/pc/ondes-em-modulation/`.
18. **L'ancienne leçon** (`lesson.md`, `exercises.yaml`, `bank.yaml`) : son F_p = 2 kHz (2017 N) est faux. **Par
    défaut : signalé ici, corrigé par une autre séance** ; ce plan ne modifie aucun autre fichier.

---

## 11. Défauts des plans précédents : comment ce plan les tient

- **La réponse lisible avant la question** : chaque ligne du §4 liste ce qui est à l'écran. Points sensibles : aucune
  fréquence de la figure-clé n'est écrite avant `lire-F` (`sinus` est à 20 kHz) ; `entrees` n'a pas de cote ;
  `taux-num` n'écrit pas S_m ; `surmod-pari` ne dit ni « surmodulation » ni « m < 1 », et `conditions` vient après ;
  `F-grand-pari` suit une étape qui ne parle pas de F ; `spectre-pari` masque les noms F − f, F + f ; `stations` ne
  dessine pas les bandes ; `bande-sm` ne montre que la raie centrale ; `bac2-role` n'affiche pas encore 3-2 et 3-3 ;
  `bac2-rc` n'écrit aucune durée ; les noms de partie (« L'anneau de Hertz », « Envoyer une voix », « On change les
  réglages ») ne donnent aucune réponse. Deux points assumés : `porteuse-pari` suit l'`apres` de `lire-F` (« f est la
  fréquence de l'enveloppe, celle du message »), dont on peut déduire la réponse par un raisonnement (B1 : c'est le
  but) ; le titre de la leçon nomme l'amplitude (§10 point 16).
- **Le vocabulaire (B10)** : chaque mot a sa fiche à son premier emploi (§3.3) ; porteuse, enveloppe, composante
  continue, surmodulation n'apparaissent pas avant l'étape qui les pose.
- **Les options** : nues dans toutes les questions de la leçon ; même patron dans les trois (« F = … et f = … »,
  « U₀ = … et S_m = … », « celle du milieu … ; les deux autres … ») ; seules les copies du bilan et deux conclusions du
  bac portent une raison, dans les trois options ; aucune option oui / non.
- **L'ordre des options** : fixé pour les douze paris (§4), mélangé par le moteur pour les questions ; au bilan,
  « aucune » est juste une fois sur trois.
- **Les nombres** : tous recalculés par `modulation-outils.js`, arrondis explicitement ; F/f entier pour que les sommets
  tombent sur l'enveloppe ; extrema sur des demi-divisions ; aucun leurre égal à une réponse (§9.1).
- **Le mouvement** : rien ne bouge hors d'une révélation ; une étiquette (« T_s = 5 div », « U₀ = S_m », « 3,5 V »)
  après le trait qu'elle nomme ; le repli de `surmod-pari` passe par la frontière m = 1, marquée ; u_C se trace d'un
  sommet au suivant, sans saut vertical (la diode remonte le flanc de la porteuse, comme dans `spec-scene` révisée).
- **Le bac** : citations copiées depuis `docs/sujets/`, jamais reformulées ; barèmes imprimés seulement ; la question
  douteuse (2023 N, 3-2-b) écartée et dite ; les sujets du sas signalés, aucun en exemple ; aucune valeur de 2017 N.
- **Les formules à 390 px** : la mise en facteur de `multiplieur` et l'expression du spectre sur deux rangées ;
  l'auteur passe `pilotes-parcours --ecran 390x844` et regarde `multiplieur`, `trois-raies`, `accord`, `bac2-c1`.
