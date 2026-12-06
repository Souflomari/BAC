# Spec v3 : évolution spontanée d'un système chimique (`pc/evolution-spontanee`)

> Plan d'auteur de la leçon pilote `/pilote/evolution-spontanee` (dossier de contenu
> `content/pc/evolution-spontanee/`, fichiers `evolution-spontanee-*.js`), premier chapitre du
> sous-domaine « Sens d'évolution d'un système chimique », **suite directe de `/pilote/acides-bases`**
> (où Q_r et K ont été construits) et de `/pilote/transformations-non-totales` (l'équilibre dynamique).
> Ligne « Évolution spontanée » de la carte [`10-premier-semestre.md`](../10-premier-semestre.md) §4
> (en classe fin janvier-février, PC, SM, SVT). Règles : [`07-regles-du-format.md`](../07-regles-du-format.md),
> [`08-kit-de-lecon.md`](../08-kit-de-lecon.md), `.claude/skills/lecon-pilote/SKILL.md` §2 et §5. Modèle de
> forme : [`rlc-libre.md`](rlc-libre.md). Fiche : bible **C7** (`docs/bible/03-chimie.md`, l. 621-666).
> Leçon minée, non portée : `content/pc/evolution-spontanee/` (`lesson.md` R0-R6, `items.yaml` : dix-huit
> `misconceptions`, `media/echelle-des-quotients.json`). Sujets : `docs/sujets/pc/evolution-spontanee.md`
> (2012 N, vérifié), et deux entrées vérifiées rangées dans `docs/sujets/_incoming/` : 2011 R (pile
> nickel-zinc) et 2017 N (pile aluminium-cuivre) (§9.3 point 6).
>
> **Format allégé** : 32 étapes, 27 questions (4 paris de prédiction, 23 questions à bonne réponse),
> 1 manipulation, 7 gabarits. **Aucune scène d'un type nouveau** : `echelle` est une copie adaptée de la
> scène `axe` d'acides-bases (l'axe des pH devient l'axe des quotients, le pK_A devient K, le curseur de pH
> devient Q_r ; les barres viennent de `barres`) ; `bac`, `quiz`, `end` se copient d'acides-bases (§3.4).
> L'adaptation de `axe` est assez large pour qu'on la tranche : **décision à prendre n° 1, §10**.
> **Tout nombre est à recalculer par le code** (`evolution-spontanee-outils.js`) ; les valeurs écrites ici
> sont des contrôles faits à la main (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

**Une correction de la commande** : Q_r et K ne viennent pas de `/pilote/transformations-non-totales`
(son plan les exclut, §1.3 : « Q_r, K, K_A, pK_A … jamais nommés ») mais de **`/pilote/acides-bases`**
(parties 2, 3 et 7 : `qr-nom`, `qr-solides`, `qr-exposants`, `trois-flacons`, `k-nom`, `deux-couples`,
`k-proches`). La première leçon de chimie a donné l'équilibre dynamique (la loupe : `qui`, `vitesses`,
`equilibre`) et la double flèche.

Ce que l'élève possède, avec les notations de ces leçons :
- Q_r = produits sur réactifs, sans le solvant, sans les solides, coefficients en exposants ; Q_r,éq = K ;
  K ne dépend que de la réaction et de la température (acides-bases `qr-*`, `k-nom`) ;
- K d'une réaction entre deux couples : K = K_A1/K_A2 = 10^(pK_A2 − pK_A1) ; **la réaction de la leçon est
  celle de `k-proches`** : CH₃COOH + C₆H₅COO⁻ ⇄ CH₃COO⁻ + C₆H₅COOH, K = 10^(4,2 − 4,8) ≈ 0,25 ;
- `dilution-sens` (acides-bases) a montré un Q_r tombé sous K qui **remonte** vers K, sans énoncer de
  critère, et renvoyait ici : « Prévoir le sens par le calcul : leçon “évolution spontanée” » ; `sens`
  (première leçon) a montré qu'un mélange A⁻ + H₃O⁺ forme de l'acide, et renvoyait aussi ici ;
- à l'équilibre, les deux réactions continuent à la même vitesse (première leçon) ;
- le logarithme décimal et l'axe des pH (acides-bases) ;
- l'oxydoréduction (couples Mⁿ⁺/M, oxydé, réduit) : 1ère Bac et cinétique `2.1.1.1` (aucune leçon pilote) ;
  rappelée par une seule étape (`redox-qui`).

**Ce que les deux leçons précédentes ont laissé ici, à reprendre** : la forme complète de B-6, « l'espèce
ajoutée impose le sens » (plan de la première leçon §5 ; plan d'acides-bases §0 bis : « reste à C7 ») :
étape `ajout`. Le critère Q_r,i face à K (acides-bases §1.3, « C7 ») : parties 2 à 4.

**Le fil : « le sens se calcule ».** Une même réaction, écrite une fois pour toutes, va dans un sens ou dans
l'autre selon le mélange. Ce n'est ni l'équation, ni l'espèce ajoutée, ni un métal « plus réactif » qui
décide : c'est la place de Q_r,i face à K, parce qu'au cours du temps Q_r tend vers K.

### 1.2 Le nom et les capacités officielles

Chapitre « 1- Evolution spontanée d'un système chimique » du « Sous domaine 3 : Sens d'évolution d'un
système chimique » (PC p. 15, `pc-pc.yaml` l. 449-454 ; SM p. 17, `pc-sm.yaml` l. 464-469) ; en SVT,
chapitre « 6- Évolution spontanée d'un système chimique » (p. 12, `pc-svt.yaml` l. 370-375). Poids **du
sous-domaine entier** (évolution spontanée, piles et, en PC et SM, électrolyse) : 10 % en PC (l. 69), 10 % en SM
(l. 70), 7 % en SVT (l. 72). Annexe des contenus, mot pour mot (PC p. 24, `pc-pc.yaml` l. 528 ; SM p. 26,
`pc-sm.yaml` l. 541) : « - critère d'évolution spontanée : au cours du temps, la valeur du quotient de réaction
Qr tend vers la constante d'équilibre K. », « - illustration de ce critère sur des réactions acido-basiques et
des réactions d'oxydo-réduction. » Le cadre SVT n'a pas d'annexe (`pc-svt.yaml` l. 418).

| PC, SM | SVT | Libellé (cadre 2025, mot pour mot, identique dans les trois) | Étapes |
|---|---|---|---|
| `2.3.1.1` | `2.3.6.1` | Calculer la valeur du quotient de réaction Qr d'un système chimique dans un état donné. | `sav-qr`, `qri-calc`, `qr-final`, `qr-ou-k`, `ajout`, `volumes`, `redox-qr`, `ni-final`, `retour-transfert`, `bac-ed`, `bac-2a`, `bac-2b` |
| `2.3.1.2` | `2.3.6.2` | Déterminer le sens d'évolution spontanée d'un système chimique. | `melange-pari`, `qr-glisse`, `egal-k`, `sous-k-pari`, `critere`, `curseur`, `ajout`, `rappel`, `redox-sens`, `vitesse`, `retour-transfert`, `bac`, `bac-2c`, `q1` à `q3` |

Les deux tirets de l'annexe : « Qr tend vers K » est la figure-clé (`qr-glisse`, `sous-k-pari`, `critere`) ;
l'illustration acido-basique occupe les parties 1 à 5, l'oxydoréduction la partie 6 et les deux sujets du bac.

Prérequis non testés seuls : Q_r et K (`2.2.2.3`, `2.2.2.4`), K de deux couples (`2.2.3.7`, testé en
`sav-test`), n = C·V, log, oxydant, réducteur, oxydé, réduit (`2.1.1.1`).

### 1.3 Hors cadre, qu'on n'enseigne pas

- **Les piles** (chapitre suivant, `2.3.2.1` à `2.3.2.5`) : schéma conventionnel, porteurs de charges,
  pont salin, polarité, Q = I·Δt = n(e⁻)·F, pile usée. Les trois sujets du bac de cette leçon sont des
  sujets de pile : la leçon ne traite que leur première question (le sens) et nomme les suivantes « la suite
  du sujet, chapitre des piles ». La capacité `2.3.2.2` (« le sens de déplacement des porteurs de charges …
  en utilisant le critère d'évolution spontanée ») est le pont : une phrase dans l'`apres` de `redox-sens`,
  sans exercice.
- **L'électrolyse** (`2.3.3.*`, PC et SM ; absente du cadre SVT) : imposer le sens inverse est une
  transformation forcée. Aucune étape.
- **Ce que l'ancienne leçon traitait et que le cadre de ce chapitre ne nomme pas** : la chaleur dégagée
  (R3) ; transfert direct ou pile (R4, c'est l'annexe des piles, `pc-pc.yaml` l. 529) ; la précipitation et
  Q_r = [Ag⁺][Cl⁻] (R5 ; l'annexe ne nomme que l'acido-basique et l'oxydoréduction) ; l'équilibrage des
  demi-équations (R1 : cinétique `2.1.1.1`, piles `2.3.2.4`).
- Les potentiels standard, la relation de Nernst, l'enthalpie : aucun tiret.
- Le principe de Le Chatelier (aucun tiret) ; « un réactif en excès déplace l'équilibre dans le sens direct »
  est un tiret de l'estérification (`2.4.1.*`, SVT `2.4.8.8`) : `ajout` reste sur un mélange **initial**.
- Le cas limite d'un produit absent au départ (Q_r,i infini, ou nul si c'est un réactif) : aucun mélange de la
  leçon ni des gabarits ne l'a (§3.5).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 32 étapes | toutes | toutes | toutes |
| Capacités | `2.3.1.1-2` | `2.3.1.1-2` | `2.3.6.1-2` |
| Annexe des contenus | l. 528 | l. 541 | aucune |
| Au bac (sujets transcrits) | 2012 N, 2011 R, 2017 N | aucun | aucun |

Aucune différence de contenu : les libellés sont identiques mot pour mot. Réserve SVT habituelle : le cadre
transcrit porte « Filière : Sciences agronomiques » [NC] (`pc-svt.yaml` l. 417).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`melange-pari`** (scène `echelle`, axe caché, quatre barres) : dans 100 mL d'eau, on met **1,0 mmol de
   chacune des quatre espèces** de la réaction de `k-proches`, CH₃COOH + C₆H₅COO⁻ ⇄ CH₃COO⁻ + C₆H₅COOH
   (K = 0,25, que `sav-test` vient de faire recalculer). L'élève parie : de l'acide benzoïque se forme, rien
   ne change, ou de l'acide éthanoïque se forme. La révélation fait évoluer les barres : **de l'acide
   éthanoïque se forme** (1,33 mmol), l'éthanoate et l'acide benzoïque reculent (0,67 mmol). La réaction a
   avancé « à l'envers » de son écriture. Les quantités sont **calculées** (note de scène), comme les pH des
   deux leçons précédentes.
2. **`berthollet`** (histoire, B8, enrichissement non noté au bac) : au laboratoire, Na₂CO₃ + CaCl₂ donne
   2 NaCl + CaCO₃. Pendant l'expédition d'Égypte, Berthollet trouve du carbonate de sodium sur les rives du lac
   Natron. Qu'en conclut-il ? Réponse (source [S], §9.2) : il y voit le produit de la réaction **inverse** de
   celle du laboratoire.

**La question qui reste ouverte (`question`) : la même réaction, la même écriture, et elle avance « à
l'envers » ; qu'est-ce qui décide du sens, et peut-on le savoir avant de mélanger ?**

**Le retour (`retour`, partie 7).** Dans le bécher, Q_r,i = 1,0 et K = 0,25 : Q_r,i est au-dessus de K. Au cours
du temps Q_r tend vers K, il ne peut que baisser : les produits écrits à droite reculent, l'acide éthanoïque
se forme, sens 2. Le sens n'est pas écrit dans l'équation : il se calcule avant de mélanger. Berthollet avait
vu une réaction aller dans l'autre sens ; le critère dit quand. Phrase forte : « Le sens se calcule : Q_r,i face
à K. » Transfert : `retour-transfert` (8,0 mmol de benzoate : cette fois l'acide benzoïque se forme).

---

## 3. La chaîne des idées

1. K d'une réaction entre deux couples ; l'expression de Q_r → 2. énigme : un mélange qui avance « à l'envers »
(Berthollet) → 3. Q_r,i = 1,0 au départ, Q_r = 0,25 = K à la fin → 4. sur un axe en puissances de 10, Q_r a
glissé de 1 jusqu'à K → 5. à Q_r = K, les deux sens continuent, autant l'un que l'autre → 6. un mélange sous K :
Q_r monte jusqu'à K, et pas jusqu'à 1 → 7. le critère : Q_r,i < K, sens direct ; Q_r,i > K, sens inverse ;
Q_r,i = K, équilibre ; il vaut aussi pour K > 1 → 8. changer le mélange déplace Q_r,i, jamais K (le curseur) →
9. ajouter un réactif ne suffit pas à imposer le sens direct → (pause et rappel) → 10. Q_r,i d'un mélange de
solutions : n = C·V, pas les concentrations des flacons → 11. l'oxydoréduction : les solides hors de Q_r ; le même
critère, avec K = 10¹⁸ ; qui est oxydé ; Q_r monte jusqu'à K : il ne reste pratiquement plus d'ions Ni²⁺ ; le
critère ne dit rien de la vitesse → 12. retour → 13. le bac (2012 N, 2017 N).

### 3.1 La figure-clé : l'échelle des quotients et le bécher (scène `echelle`)

Un seul paramètre continu, **`x`** (0 = état initial, 1 = équilibre ; l'avancement algébrique est calculé par les
outils pour chaque mélange `mel`), pilote **à la fois** les quatre barres (quantités) et la position du curseur
Q_r(x) sur l'axe des quotients (M2, M3). Axe en puissances de 10, de 10⁻³ à 10³ pour l'acido-basique ; la note
« une graduation : × 10 » reste visible dès que l'axe paraît (M6). Aucune couleur nommée dans le texte.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `melange-pari` | quatre barres à 1,0 mmol, axe caché ; au `reveal`, `x : 0 → 1`, les barres évoluent |
| 2 | `qri-calc` | barres ramenées à l'état initial (`x : 0`), étiquette « état initial », concentrations sous les barres |
| 3 | `qr-final` | `x : 1`, concentrations finales sous les barres (pas d'axe) |
| 4 | `qr-glisse` | l'axe paraît (`ax:1`), marque K, curseur à 1 (`x : 0`) ; au `reveal`, `x : 0 → 1` : le curseur glisse jusqu'à K |
| 5 | `egal-k` | étiquette « Q_r = K » sur le curseur ; à l'`apres`, une double flèche « sens 1 / sens 2 » sur la marque K |
| 6 | `sous-k-pari` | second mélange (`mel:'S'`) : la barre d'éthanoate tombe à 0,10 mmol, curseur à 0,10 ; au `reveal`, il monte jusqu'à K, la graduation « 1 » se souligne (`un:1`) |
| 7 | `critere` | les deux trajets en fantôme (`fant:1`) ; à l'`apres`, les domaines « sens direct (1) » et « sens inverse (2) » de part et d'autre de K (`dom:1`) |
| 8 | `qr-ou-k` | retour au mélange de l'énigme, curseur à 1 ; à l'`apres`, il saute à 2 (`seq`), K immobile |
| 9 | `curseur` | le curseur de la quantité d'éthanoate s'ouvre à l'élève (`ctl:'n'`) |
| 10 | `ajout` | la barre d'acide éthanoïque monte de 1,0 à 2,0 mmol à l'entrée, curseur caché (`qv:0`) ; au `reveal`, il paraît à 0,50 et glisse jusqu'à K |

**Ses trois paris** : `melange-pari` (le sens d'un mélange équimolaire), `sous-k-pari` (jusqu'où monte Q_r),
`ajout` (un réactif ajouté impose-t-il le sens direct ?).

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 3 |
| 2 | Le quotient de départ | Départ | 4 |
| 3 | Un second mélange | Second mélange | 2 |
| 4 | Ce qui décide | Décider | 3 |
| 5 | Préparer un mélange | Préparer | 2 |
| 6 | Avec des métaux | Métaux | 5 |
| 7 | Retour à l'énigme | Retour | 2 |
| 8 | Au bac | Au bac | 5 |
| 9 | Bilan | Bilan | 4 |

**32 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une
`ok`, indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 15ᵉ étape
sur 32 (47 %)**, précédé de la pause (texte « mi-parcours »). A7 : les seules étapes sans action sont
`question`, `retour`, `bac-ed` et `fin`, jamais deux de suite. Aucun titre de partie ne donne une réponse
(« Un second mélange » et non « L'autre côté de K », qui trancherait `sous-k-pari`).

### 3.3 Conventions et écritures (tenues partout)

Relevé des sujets : 2012 N écrit l'équation avec ⇄, « 1 » au-dessus, « 2 » au-dessous, et
« [Cu²⁺_(aq)]_i » ; 2017 N écrit « Q_{r,i} » et « (1) », « (2) » ; 2011 R écrit « Qr_i » (sans indice r,
coquille S7 de sa transcription) ; acides-bases écrit Q_r et Q_r,éq.

- **La leçon écrit Q_r, Q_r,i (état initial), Q_r,éq, K**, et dit une fois (`bac-ed`) que les sujets écrivent
  aussi Qr_i.
- **Sens direct (1), sens inverse (2)** : l'équation de la leçon porte toujours 1 et 2 sur la double flèche ;
  les options disent « le sens direct (1) », jamais seulement « à droite ».
- **[X]_i** pour une concentration initiale ; **n en mmol** sur les barres, concentrations en mol·L⁻¹ sous les
  barres et dans Q_r. Pour la réaction de la leçon (deux espèces dissoutes de chaque côté), le volume se
  simplifie ; la leçon le dit à `volumes`, et seulement là.
- **pK_A** : 4,8 pour CH₃COOH/CH₃COO⁻ (affiché par acides-bases depuis `ka-nom`, sujet 2012 N), 4,2 pour
  C₆H₅COOH/C₆H₅COO⁻ (tableau du sujet 2021 N). K = 10^(−0,6) = 0,2512, **affiché 0,25**.
- États physiques dans chaque équation ; solides notés (s) dans la leçon (les citations gardent l'écriture du
  sujet, « Zn_(S) » en 2011).
- « sens d'évolution spontanée » (cadre) ; « spontané » ne s'emploie que pour un sens, jamais pour une durée.

**Formules au téléphone (390 px)** : l'équation de la leçon se coupe **à la double flèche**, sur deux rangées
de `tex` : « CH₃COOH_(aq) + C₆H₅COO⁻_(aq) » puis « ⇄ CH₃COO⁻_(aq) + C₆H₅COOH_(aq) » (1 et 2 sur la flèche).
Q_r en fraction composée `\dfrac`, une seule rangée (environ 22 caractères de large) ; si `pilotes-parcours`
la refuse, deux rangées `Q_r = \dfrac{[CH_3COO^-]\,[C_6H_5COOH]}{…}` alignées par `aligned`, sans changer
d'écriture. Le critère s'écrit en trois rangées courtes. Équation de 2017 : coupée à la flèche aussi.

### 3.4 Les scènes : réutilisées, adaptées, nouvelles

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `echelle` | `axe` (`acides-bases-scenes-c.js`) ; barres de `barres` (`acides-bases-scenes-d.js`, jeu `trois`) | **adaptée** (décision §10 n° 1) | l'axe 0-14 du pH devient un axe en **log Q** de `lo` à `hi` décades (−3 à 3 en acido-basique, −2 à 20 en oxydoréduction), graduations par décade, étiquettes en puissances de 10 tous les `pas` décades ; la marque du pK_A devient la **marque K** (`k`, `kv`) ; le curseur de pH devient le **curseur Q_r** (`qv`, position calculée depuis `mel` et `x`, étiquette « Q_r,i = … » à `x = 0`, « Q_r » en route, « Q_r = K » à `x = 1`) ; la bande des domaines du couple devient les **domaines** « sens direct (1) » à gauche de K et « sens inverse (2) » à droite (`dom`) ; la marque 7 (`p7`) devient le soulignement de la graduation « 1 » (`un`) ; **le repère de distribution du bas est remplacé par les barres** (quatre espèces en mmol, ou deux concentrations en oxydoréduction, `bars`, `nlab` lectures, `cl` concentrations, `nmax` échelle) ; `fant` : trajets fantômes avec flèche ; en tête, l'équation sur deux rangées avec 1 et 2 ; note « une graduation : × 10 » ; note « quantités calculées à partir de K » ; `ctl:'n'` reprend le geste de `ctl:'ph'` (curseur à crans) |
| `bac` | `acides-bases-scenes-d.js` | **adaptée** (contenus) | modes `lab` (Berthollet : deux lignes d'équation), `vol` (quatre flacons, volumes et concentrations), `s2011` (équation et K du sujet 2011 R), `s2012` (données du sujet 2012 N, citées), `s2017` (données du sujet 2017 N, citées) |
| `quiz`, `end` | `acides-bases-scenes-d.js` | **telles quelles** | contenus seulement |
| `solution`, `avancement`, `axe` | acides-bases | non utilisées | la loupe ne modélise qu'un acide avec l'eau, pas deux couples |

**Aucune scène d'un type nouveau.** Pourquoi `axe` et non un type nouveau : la structure est la même (un axe
logarithmique, une marque fixe qui partage l'axe en deux domaines, un curseur mobile, une lecture en
cartouche) ; seul le dessin du bas change (barres au lieu de courbes de distribution), comme `couple` dans
RLC a reçu des barres d'énergie et est restée une copie adaptée. Outils : copier ceux d'acides-bases dans
`evolution-spontanee-outils.js` ; `mulberry32` et le formatage (`fr`, `sciF`) depuis `radioactivite-outils.js`,
comme les leçons précédentes. Poids de `echelle` : ≤ 5 Ko compressés, à mesurer. Lisible à 390 px : au plus quatre
étiquettes à la fois ; noms d'espèces sous les barres, valeurs au-dessus.

### 3.5 Le garde-fou des valeurs (leçon et gabarits)

- **Jamais de verdict au bord de K** : tout mélange vérifie |log Q_r,i − log K| ≥ 0,3 (un facteur 2 au moins),
  pour que l'arrondi de K (0,25 pour 0,2512) ou d'une donnée ne retourne jamais le sens. Le seul cas
  « Q_r,i = K » est l'état final d'une évolution, calculé par le code (`egal-k`), ou, en gabarit, un mélange
  construit à partir du K exact.
- **Les quatre espèces sont présentes au départ** (Q_r,i fini et non nul) ; aucune concentration nulle.
- **Acide benzoïque ≤ 1,5 × 10⁻² mol·L⁻¹** à l'état initial comme à l'équilibre (solubilité limitée, valeur à
  vérifier, §9.3 point 2). Les mélanges de la leçon montent au plus à 1,23 × 10⁻² mol·L⁻¹ (§9.1).
- Crans du curseur `ctl:'n'` : n(CH₃COO⁻) ∈ {0,050 ; 0,10 ; 0,50 ; 1,0 ; 2,0} mmol, les trois autres espèces à
  1,0 mmol, donc Q_r,i ∈ {0,050 ; 0,10 ; 0,50 ; 1,0 ; 2,0} : K tombe entre les crans 0,10 et 0,50 (facteurs 2,5
  et 2,0), aucun cran ne l'approche.

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre,
valeurs affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ;
les trois options (✓ juste ; ✗ leurre → conception du §6). Les trois options d'une question ont toujours la même
forme ; une justification va dans `fb`, l'indice ou `apres`. Capacités entre parenthèses.

### Partie 0 · Ce qu'il faut savoir (scène `bac`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis `2.2.3.7`) · `ctl:'saut'` | « Ce qu'il faut savoir » ; « La réaction de la leçon » / « deux couples acide/base » ; l'équation sur deux rangées, **sans 1 ni 2** ; pK_A(CH₃COOH/CH₃COO⁻) = 4,8 et pK_A(C₆H₅COOH/C₆H₅COO⁻) = 4,2. Aucun K à l'écran. | ligne « K = 10^(4,2 − 4,8) ≈ 0,25 » ; « la réaction de “Deux couples face à face”, leçon précédente » | « K = ? » ✓ 0,25 · ✗ 4,0 (AB-BASE-7) · ✗ 0,60 (ab.k-egal-delta-pk) |
| 2 `sav-qr` · V (`2.3.1.1`, rappel `2.2.2.3`) | même scène ; K = 0,25 posé. Texte : « Q_r se calcule pour n'importe quel état du mélange, avec les concentrations de cet instant. » Rien sur la place des produits. | `apres.tex` : Q_r ; « à l'équilibre, Q_r,éq = K (leçon précédente) » | « Q_r = ? » ✓ [CH₃COO⁻][C₆H₅COOH] / ([CH₃COOH][C₆H₅COO⁻]) · ✗ le quotient renversé (es.qr-inverse) · ✗ [CH₃COO⁻] / [CH₃COOH] (+1) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `melange-pari` · P (`2.3.1.2`) · `echelle` | entièrement rédigée au §5.1 | | |
| 4 `berthollet` · P · enrichissement · `bac` mode `lab` | « Une réaction, deux sens ? » / « au laboratoire » ; une ligne : Na₂CO₃ + CaCl₂ → 2 NaCl + CaCO₃ (s). Texte : le carbonate de sodium et le chlorure de calcium donnent du sel et du carbonate de calcium, qui précipite ; pendant l'expédition d'Égypte de Bonaparte, Berthollet trouve du carbonate de sodium sur les rives du lac Natron. Avant : les barres finales de l'énigme. | deuxième ligne, « au bord du lac » : 2 NaCl + CaCO₃ → Na₂CO₃ + CaCl₂ ; `apres` : « Pour Berthollet, l'état final d'une réaction est un équilibre entre deux réactions opposées. » (§9.2) | « Il en conclut… » « que la réaction du laboratoire s'y fait dans l'autre sens » · « que ce carbonate vient d'une autre réaction : une réaction n'a qu'un sens » (tnt.B-5) · « que l'équation du laboratoire était mal écrite » (+2) |
| 5 `question` · sans action | `fort` : « La même réaction, la même écriture, et elle avance à l'envers. Qu'est-ce qui décide du sens ? Peut-on le savoir avant de mélanger ? » | | |

### Partie 2 · Le quotient de départ (scène `echelle`, `mel:'E'`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `qri-calc` · Q (`2.3.1.1`) | « Le quotient de départ » ; « Avant toute évolution » / « 100 mL » ; barres ramenées à 1,0 mmol (`x:0`), étiquette « état initial » ; sous les barres « 1,0 × 10⁻² mol·L⁻¹ » (`cl:1`) ; bandeau Q_r (de `sav-qr`) ; **pas d'axe** (`ax:0`). | cartouche « Q_r,i = 1,0 » | « Q_r,i = ? » ✓ 1,0 · ✗ 0,25 (es.confond-qr-et-k) · ✗ 1,0 × 10⁻² (+3) |
| 7 `qr-final` · Q (`2.3.1.1`) | même scène, `x:1` (état final), sous les barres « 1,33 × 10⁻² » et « 0,67 × 10⁻² mol·L⁻¹ » ; cartouche « Q_r,i = 1,0 » gardé ; **pas d'axe**, aucune marque K. | `apres` : « 0,25 : c'est K. À l'équilibre, Q_r,éq = K. » | « À l'état final, Q_r = ? » ✓ 0,25 · ✗ 0,50 (ab.qr-carre-oublie) · ✗ 4,0 (es.qr-inverse) |
| 8 `qr-glisse` · Q (`2.3.1.2`) | « Sur une échelle de quotients » / « une graduation : × 10 » ; `ax:1` : axe de 10⁻³ à 10³ ; marque « K = 0,25 » ; curseur « Q_r,i = 1,0 » à la graduation 1 ; barres à l'état initial (`x:0`). Avant : Q_r,i = 1,0 et Q_r final = 0,25 (étapes 6 et 7). | `reveal` : `x : 0 → 1` (2 s), le curseur glisse de 1 à K pendant que les barres évoluent ; double flèche « 0,6 graduation » ; `apres` : « log(1,0/0,25) = 0,6 » | « Du début à la fin, le point de Q_r recule de… » ✓ 0,6 graduation · ✗ 0,75 graduation (+4) · ✗ 4 graduations (+5) |
| 9 `egal-k` · Q (`2.3.1.2`) | curseur sur la marque K, étiquette « Q_r = K » ; barres finales (1,33 et 0,67 mmol). Texte : « Q_r = K : les quantités ne bougent plus. » | double flèche « sens 1 / sens 2 » sur la marque K ; `apres` : « C'est l'équilibre dynamique de la première leçon de chimie. » | « À l'échelle des molécules, à cet instant… » ✓ « les deux sens continuent, à la même vitesse » · ✗ « plus aucune molécule ne réagit » (es.equilibre-arret) · ✗ « seul le sens inverse continue, au ralenti » (mc.une-reaction-domine) |

### Partie 3 · Un second mélange (scène `echelle`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `sous-k-pari` · P (`2.3.1.2`) | « Un second mélange » / « 0,10 mmol d'éthanoate · 1,0 mmol des trois autres » ; `mel:'S'`, `x:0` : barre CH₃COO⁻ courte ; curseur « Q_r,i = 0,10 » à gauche de K ; graduation « 1 » non soulignée ; **aucun domaine**. Avant : `egal-k`. | `reveal` : `x : 0 → 1` (2 s), le curseur monte de 0,10 à K et s'y arrête, `un:1` (la graduation 1 se souligne, loin du curseur) ; barres : CH₃COO⁻ 0,19, C₆H₅COOH 1,09, CH₃COOH 0,91, C₆H₅COO⁻ 0,91 mmol | « Au cours du temps, le point de Q_r… » « monte jusqu'à K : c'est la valeur de l'équilibre » · « monte jusqu'à 1 : à l'équilibre, autant de produits que de réactifs » (es.seuil-un) · « descend vers 0 : cette réaction va dans le sens inverse » (tnt.B-5) |
| 11 `critere` · D puis Q (`2.3.1.2`) | entièrement rédigée au §5.2 | | |

### Partie 4 · Ce qui décide (scène `echelle`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `qr-ou-k` · Q (`2.3.1.1`) | « Ce qui décide » / « le mélange de l'énigme » ; `mel:'E'`, `x:0`, curseur à 1, marque K, domaines (de `critere`). Texte : on double la quantité d'éthanoate de sodium, avant toute évolution. Le curseur n'a pas encore bougé. | `seq` : la barre CH₃COO⁻ double, le curseur saute de 1 à 2, la marque K ne bouge pas | « Que deviennent Q_r,i et K ? » ✓ « Q_r,i double ; K reste 0,25 » · ✗ « Q_r,i et K doublent » (mc.k-depend) · ✗ « Q_r,i est divisé par 2 ; K reste 0,25 » (es.qr-inverse) |
| 13 `curseur` · M (`2.3.1.2`) · `ctl:'n'` | curseur à crans sur n(CH₃COO⁻) (§3.5) ; la barre, le curseur Q_r,i et le domaine allumé suivent ; une flèche du curseur vers K ; `need` : franchir K dans les deux sens. Texte : « Fais varier la quantité d'éthanoate. Regarde ce qui bouge et ce qui ne bouge pas. » | `fort` : « K ne bouge pas : c'est la place de Q_r,i qui donne le sens. » | (manipulation) |
| 14 `ajout` · P (`2.3.1.1`, `2.3.1.2`) | entièrement rédigée au §5.3 | | |

### Partie 5 · Préparer un mélange

| Clé | Avant | Après | Options |
|---|---|---|---|
| 15 `rappel` · V (pause, A8) · `echelle` | texte : « mi-parcours : une pause, puis un rappel ». Axe, marque « K = 0,25 », **curseur caché** (`qv:0`), **domaines cachés** (`dom:0`), barres cachées. Énoncé : un mélange de la réaction de l'énigme a Q_r,i = 2,0. L'étape demande un fait des parties 2 et 3, pas une lecture. | curseur à 2,0, glisse jusqu'à K ; `dom:1` | « Au cours du temps, Q_r… » ✓ « diminue jusqu'à 0,25 » · ✗ « augmente au-delà de 2,0 » (es.critere-inverse) · ✗ « diminue jusqu'à 1,0 » (es.seuil-un) |
| 16 `volumes` · Q (`2.3.1.1`) · `bac` mode `vol` | « Préparer un mélange » / « quatre flacons à 1,0 × 10⁻² mol·L⁻¹ » ; quatre lignes : 20 mL d'acide éthanoïque, 20 mL de benzoate de sodium, 5,0 mL d'éthanoate de sodium, 4,0 mL d'acide benzoïque. Aucun Q_r, aucune quantité calculée. | `apres` : n = C·V ligne par ligne (0,20 ; 0,20 ; 0,050 ; 0,040 mmol) ; « le volume total, 49 mL, se simplifie : deux concentrations en haut, deux en bas » ; « 5,0 × 10⁻² < K : sens direct (1) » | « Q_r,i = ? » ✓ 5,0 × 10⁻² · ✗ 1,0 (+6) · ✗ 20 (es.qr-inverse) |

### Partie 6 · Avec des métaux

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `redox-qr` · Q (`2.3.1.1`) · `bac` mode `s2011` | « Avec des métaux » / « sujet 2011, rattrapage » ; l'équation citée : Zn_(S) + Ni²⁺_(aq) ⇌ Zn²⁺_(aq) + Ni_(S), et « K = 10¹⁸ ». | `apres.tex` : Q_r = [Zn²⁺]/[Ni²⁺] ; « les solides n'ont pas de concentration » | « Q_r = ? » ✓ [Zn²⁺]/[Ni²⁺] · ✗ [Zn²⁺][Ni]/([Ni²⁺][Zn]) (es.solide-dans-qr) · ✗ [Ni²⁺]/[Zn²⁺] (es.qr-inverse) |
| 18 `redox-sens` · Q (`2.3.1.2`) · `echelle` `mel:'R'` | « Une lame de zinc » / « [Zn²⁺]_i = 1,0 × 10⁻² · [Ni²⁺]_i = 1,0 × 10⁻³ mol·L⁻¹ » ; axe de 10⁻² à 10²⁰ (étiquettes toutes les 4 décades) ; marque « K = 10¹⁸ » ; **curseur caché** ; deux barres (concentrations) ; mention « Zn(s), Ni(s) : hors de Q_r ». | `reveal` : le curseur paraît à 10, puis glisse jusqu'à 10¹⁸ (17 graduations) ; la barre Ni²⁺ tombe à presque rien ; `apres` : « Dans une pile, c'est ce critère qui donne le sens du courant : chapitre suivant. » | « Le système évolue… » ✓ « dans le sens direct (1) » · ✗ « dans le sens inverse (2) » (es.seuil-un) · ✗ « on ne peut pas le prévoir : ni acide ni base ici » (es.critere-limite-redox) |
| 19 `redox-qui` · Q (prérequis `2.1.1.1`) | même scène, état final. Texte : « Dans le sens direct, chaque atome de zinc devient un ion Zn²⁺. » | `apres` : « Zn → Zn²⁺ + 2 e⁻ : oxydation ; les ions Ni²⁺ captent ces électrons : réduction. » | « L'atome de zinc… » ✓ « cède deux électrons : il est oxydé » · ✗ « cède deux électrons : il est réduit » (es.ox-red-inversees) · ✗ « capte deux électrons : il est oxydé » (es.ox-red-inversees, sens des électrons) |
| 20 `ni-final` · Q (`2.3.1.1`) | même scène, curseur sur K ; barre Ni²⁺ sans lecture (`nlab:0`). Texte : à l'équilibre, [Zn²⁺]_éq = 1,1 × 10⁻² mol·L⁻¹. | lecture de la barre ; `apres` : « il ne reste pratiquement plus d'ions Ni²⁺ : avec K = 10¹⁸, la transformation est pratiquement totale (leçon précédente, K grand). » | « [Ni²⁺]_éq = ? » ✓ 1,1 × 10⁻²⁰ mol·L⁻¹ · ✗ 1,0 × 10⁻¹⁸ mol·L⁻¹ (+3) · ✗ 5,0 × 10⁻⁴ mol·L⁻¹ (+7) |
| 21 `vitesse` · Q (`2.3.1.2`) | même scène. Texte : « Le critère a donné le sens direct. » Aucune durée affichée ; aucune horloge dans la scène. | `apres` : « Le critère compare deux nombres sans unité de temps. La vitesse, c'est la cinétique. » | « Il dit aussi que la transformation… » ✓ « peut être rapide ou lente : il ne parle pas de durée » · ✗ « sera rapide : Q_r,i est très loin de K » (es.spontane-instantane) · ✗ « sera lente : Q_r a dix-sept graduations à parcourir » (es.spontane-instantane, version inverse) |

### Partie 7 · Retour à l'énigme

22 `retour` · `echelle` `mel:'E'` à l'état final, avec Berthollet en vignette `bac` · texte du §2 (retour), dépendant
du pari `melange-pari` (forme de `rappelEnigme`), sans action ; `fort` cité au §2.

| Clé | Avant | Après | Options |
|---|---|---|---|
| 23 `retour-transfert` · Q (`2.3.1.1`, `2.3.1.2`) | « Le même bécher » / « 8,0 mmol de benzoate · 1,0 mmol des trois autres » ; `mel:'T'`, barres initiales, marque K, **curseur caché**, domaines visibles. | curseur à 0,125, glisse jusqu'à K ; barres : C₆H₅COOH et CH₃COO⁻ montent (1,23 mmol), CH₃COOH 0,77, C₆H₅COO⁻ 7,77 mmol | « Il se forme… » ✓ « de l'acide benzoïque » · ✗ « de l'acide éthanoïque, comme dans l'énigme » (tnt.B-5) · ✗ « rien : le benzoate ajouté compense » (+8) |

### Partie 8 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `bac` · Q · `bac` mode `s2012` | « Au bac » ; « Sujet 2012 N, Chimie, deuxième partie » ; les données citées (équation avec 1 et 2, volumes, [Cu²⁺]_i, [Zn²⁺]_i, K = 5·10³⁶) et la question 1 citée. | la ligne Q_r,i s'écrit | « Premier geste ? » ✓ « écrire Q_r,i avec les concentrations initiales » · ✗ « comparer K à 1 : K est énorme » (+9) · ✗ « chercher lequel des deux métaux est le plus réactif » (es.reactivite-metal) |
| 25 `bac-ed` · D commenté | lignes du §7 ; barème 0,5 cité | | (sans action) |
| 26 `bac-2a` · Q (`2.3.1.1`) · `bac` mode `s2017` | « Sujet 2017 N, Exercice I, Partie I » ; données citées ; question 1 citée. | `apres.tex` : Q_r,i = [Al³⁺]_i² / [Cu²⁺]_i³ | « Expression de Q_r,i ? » ✓ [Al³⁺]_i² / [Cu²⁺]_i³ · ✗ [Al³⁺]_i / [Cu²⁺]_i (es.exposants-oublies) · ✗ [Cu²⁺]_i³ / [Al³⁺]_i² (es.qr-inverse) |
| 27 `bac-2b` · Q (`2.3.1.1`) | même scène ; l'expression de `bac-2a` ; [Al³⁺]_i = [Cu²⁺]_i = 6,5.10⁻¹ mol.L⁻¹ (citées). | `apres` : « 0,65²/0,65³ = 1/0,65 ≈ 1,5 » | « Valeur de Q_r,i ? » ✓ 1,5 · ✗ 1,0 (+10) · ✗ 0,65 (+10b) |
| 28 `bac-2c` · Q (`2.3.1.2`) | question 2 citée ; K = 10²⁰⁰ ; **la valeur de Q_r,i n'est pas redonnée** dans l'énoncé de l'étape (elle est dans l'`apres` de `bac-2b`). | `apres`, `html` : la rédaction ; barème 0,5 + 0,5 cité ; « la suite du sujet (schéma conventionnel, quantité d'électricité) : chapitre des piles » | « Le sens d'évolution spontanée ? » ✓ « le sens direct (1) » · ✗ « le sens inverse (2) » (es.seuil-un) · ✗ « aucun : le système est à l'équilibre » (+11) |

### Partie 9 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 29 `q1` · V · copie fautive | « Une copie, sujet 2011 R : “Q_r,i = 1 < K = 10¹⁸ : Q_r,i est plus petit, le système recule : sens inverse.” Son erreur ? » | | ✓ « Q_r,i < K : Q_r doit monter vers K, sens direct » · ✗ « aucune : un Q_r,i plus petit que K annonce un recul » (es.critere-inverse) · ✗ « Q_r,i = 1 : le système est déjà à l'équilibre » (es.seuil-un) |
| 30 `q2` · V · copie fautive | « Une copie : “Q_r,i = 5,0 × 10⁻² et K = 0,25 : Q_r,i ≠ K, une donnée de l'énoncé est fausse.” Son erreur ? » | | ✓ « Q_r,i ≠ K est le cas normal hors équilibre » · ✗ « aucune : Q_r et K sont la même grandeur » (es.confond-qr-et-k) · ✗ « il fallait calculer Q_r à l'équilibre » (+12) |
| 31 `q3` · V · copie fautive | « Une copie : “K = 0,25 et Q_r,i = 0,50 : Q_r,i < 1, donc sens direct.” Son erreur ? » | `apres` : « 0,50 > 0,25 : sens inverse » | ✓ « elle compare Q_r,i à 1 au lieu de K » · ✗ « aucune : sous 1, le sens est direct » (es.seuil-un) · ✗ « il fallait comparer K à 1 » (+9) |
| 32 `fin` · `end` | six lignes : Q_r,i se calcule avec les concentrations initiales (n = C·V dans un mélange) ; au cours du temps Q_r tend vers K ; Q_r,i < K sens direct, Q_r,i > K sens inverse, Q_r,i = K équilibre ; le seuil est K, jamais 1 ; changer le mélange déplace Q_r,i, jamais K ; le critère donne un sens, pas une vitesse. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `melange-pari` · pari de prédiction, énigme et figure-clé (étape 3)

- **Partie** : L'énigme. **Scène** `echelle`, `set: { mel: 'E', x: 0, ax: 0, bars: 1, nlab: 1, cl: 0, qv: 0, dom: 0, eq: 1 }`.
  Titre « Quatre espèces dans un bécher » ; sous-titre « 1,0 mmol de chaque · 100 mL ». En tête, l'équation sur
  deux rangées, 1 et 2 sur la double flèche. Quatre barres égales, noms dessous, « 1,0 mmol » dessus. **Aucun axe
  des quotients, aucun Q_r**. Avant : `sav-qr` (le K de 0,25 et l'expression de Q_r).
- **Texte** : « Dans 100 mL d'eau, on verse 1,0 mmol de chacune des quatre espèces de cette réaction. K = 0,25. »
- **Question** (`BET`, options nues) : « Dans le bécher… »
  1. « De l'acide benzoïque se forme. » · fb : « C'est ce que dit l'écriture de gauche à droite. Regarde ce que
     donne le calcul. »
  2. « Rien ne change. » · fb : « Autant de chaque espèce, c'est un mélange bien particulier. Regarde s'il est en
     équilibre. »
  3. « De l'acide éthanoïque se forme. » · fb : « Regarde si les barres te donnent raison, et garde ta raison en
     tête : on y revient. »
- **Révélation** : `seq` x : 0 → 1 (1 500 ms) ; CH₃COOH et C₆H₅COO⁻ montent à 1,33 mmol, CH₃COO⁻ et C₆H₅COOH
  descendent à 0,67 mmol ; les lectures s'écrivent à la fin du mouvement ; la note « quantités calculées à partir
  de K » paraît avec elles (une étiquette ne précède pas ce qu'elle nomme).
- **Après** : `html` : « De l'acide éthanoïque s'est formé : la réaction a avancé dans le sens 2. »
- Conceptions : (1) +0 (le sens direct toujours, principal) ; (2) +11 (équilibre = quantités égales). Le pari
  revient dans `retour` (texte selon l'option choisie) et `retour-transfert`.

### 5.2 `critere` · dérivation, puis question de transfert (étape 11)

- **Partie** : Un second mélange. **Scène** `echelle`, `set: { mel: 'E', fant: 1, dom: 0, qv: 0 }` : les deux
  trajets en fantôme avec leur flèche (1 → K, 0,10 → K), marque « K = 0,25 », aucun domaine. Sous-titre « deux
  mélanges, un seul K ».
- **Texte** : « Deux mélanges de la même réaction. Mets-les côte à côte. »
- **`deriv`** :
  1. énigme : Q_r,i = 1,0 > K ; Q_r a diminué jusqu'à K : sens inverse (2) · r : « les barres de l'énigme »
  2. second mélange : Q_r,i = 0,10 < K ; Q_r a augmenté jusqu'à K : sens direct (1) · r : « le pari d'avant »
- **Question** (Q, cachée jusqu'à la 2ᵉ ligne) : « Une autre réaction : CH₃COOH + NH₃ ⇄ CH₃COO⁻ + NH₄⁺, K = 2,5 ×
  10⁴ (calculé dans la leçon précédente, pK_A du sujet 2012). Un mélange a Q_r,i = 50. Il évolue dans… »
  1. ✓ « le sens direct (1) » · fb : « Oui : 50 est sous K. Q_r monte jusqu'à 2,5 × 10⁴. »
  2. ✗ « le sens inverse (2) » · fb : « Tu as comparé 50 à 1. Le seuil est K, et ici K vaut 2,5 × 10⁴. » · indice :
     « Place 50 et 2,5 × 10⁴ : lequel est le plus grand ? »
  3. ✗ « les deux sens, autant l'un que l'autre » · fb : « Les deux sens existent toujours, mais tant que Q_r,i ≠ K,
     l'un l'emporte : celui qui rapproche Q_r de K. » · indice : « Vers quelle valeur Q_r va-t-il ? Dans quel sens
     faut-il aller pour l'atteindre ? »
- **Après** : `tex`, trois rangées : Q_r,i < K → sens direct (1) ; Q_r,i > K → sens inverse (2) ; Q_r,i = K →
  équilibre ; `html` : « C'est le [[critere|critère d'évolution spontanée]] : au cours du temps, Q_r tend vers K. »
  (annexe du cadre, mot pour mot) ; `dom:1` : les deux domaines s'allument de part et d'autre de K.
- Conceptions : (2) es.seuil-un ; (3) es.sens-symetrique. Capacité `2.3.1.2`.

### 5.3 `ajout` · pari de prédiction, la forme complète de B-6 (étape 14)

- **Partie** : Ce qui décide. **Scène** `echelle`, `set: { mel: 'A', x: 0, qv: 0, dom: 1 }` ; `seq` d'entrée : la
  barre CH₃COOH monte de 1,0 à 2,0 mmol (800 ms), les trois autres restent à 1,0 mmol. Marque « K = 0,25 »,
  domaines visibles, **curseur caché** (sa place donnerait le verdict). Sous-titre « + 1,0 mmol d'acide éthanoïque ».
  Avant : `curseur` (le `fort` « c'est la place de Q_r,i qui donne le sens »).
- **Texte** : « Au mélange de l'énigme, avant toute évolution, on ajoute 1,0 mmol d'acide éthanoïque, un réactif. »
- **Question** (`BET`, trois options justifiées) : « Le mélange évolue… »
  1. « dans le sens direct : on a ajouté un réactif » · fb : « Ajouter un réactif fait baisser Q_r,i, de 1,0 à
     0,50. Regarde où 0,50 tombe par rapport à K. »
  2. « dans le sens inverse : Q_r,i reste au-dessus de K » · fb : « Regarde le curseur paraître. »
  3. « dans aucun sens : l'ajout compense l'excès de produits » · fb : « Compenser, ce serait amener Q_r,i sur K.
     Il faudrait ajouter bien plus que 1,0 mmol. »
- **Révélation** : `qv : 0 → 1` (le curseur paraît à 0,50, à droite de K), puis `x : 0 → 1` (1 600 ms) : il glisse
  jusqu'à K ; barres finales : CH₃COOH 2,19, C₆H₅COO⁻ 1,19, CH₃COO⁻ 0,81, C₆H₅COOH 0,81 mmol.
- **Après** (`fort`) : « Ce n'est pas l'espèce ajoutée qui décide : c'est Q_r,i face à K. »
- Conceptions : (1) tnt.B-6 (principal) ; (3) +8. Le geste revient dans `retour-transfert` (8,0 mmol de benzoate :
  cette fois l'ajout fait passer Q_r,i sous K).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/evolution-spontanee/items.yaml` (préfixe `mc.chemistry.pc_evolution_spontanee.`, abrégé
es.) ; bible C7 (B-) ; conceptions des leçons précédentes (tnt., mc., ab., AB-, registre de
`web/src/lib/apprentissage-catalogue/graphe-transversal.ts`) ; ajoutées ici (+), avec leur raison. **Cette table
est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| es.seuil-un | le seuil du critère est 1 (au-dessus, sens inverse ; à 1, équilibre ; Q_r tend vers 1) | items ; bible (le premier de la fiche) | `sous-k-pari`, `critere`, `rappel`, `redox-sens`, `bac-2c`, `q1`, `q3` |
| es.critere-inverse | comparaison inversée : Q_r,i petit annonce un recul, Q_r,i grand une avancée | items ; bible | `rappel`, `q1` |
| es.confond-qr-et-k | Q_r et K, la même chose ; Q_r,i ≠ K serait une anomalie | items ; mc. (acides-bases) | `qri-calc`, `q2` |
| es.spontane-instantane | spontané veut dire rapide (ou lent) | items ; bible | `vitesse` (deux leurres) |
| es.solide-dans-qr | un solide dans Q_r | items ; bible | `redox-qr` |
| es.exposants-oublies | coefficients oubliés ou en facteur | items ; bible | `bac-2a` ; gabarits 1, 2 |
| es.qr-inverse | produits et réactifs inversés (es.qr-produits-reactifs-inverses, ab.qr-inverse) | items ; bible | `sav-qr`, `qr-final`, `qr-ou-k`, `volumes`, `redox-qr`, `bac-2a` |
| es.ox-red-inversees | oxydé et réduit inversés (es.oxydation-reduction-inversees) | items ; bible | `redox-qui` |
| es.reactivite-metal | un métal a une réactivité fixe qui décide seule du sens | items | `bac` |
| es.sens-symetrique | les deux sens sont spontanés à la fois | items | `critere` |
| es.equilibre-arret | à Q_r = K, plus rien ne se passe (es.equilibre-egale-arret-total) | items ; tnt.B-3 | `egal-k` |
| es.critere-limite-redox | le critère ne vaut que pour l'acido-basique | items | `redox-sens` |
| es.pas-de-critere-predictif | le sens ne se prédit pas, il s'observe | items | **pas de leurre** (une option « on ne peut pas savoir » frôle A6) ; `question` pose la question, `retour` y répond ; gabarit 6 |
| tnt.B-5 | le sens est une propriété fixe de la réaction | première leçon | `berthollet` (principal), `sous-k-pari`, `retour-transfert` |
| tnt.B-6 | c'est l'espèce ajoutée qui impose le sens (forme complète, renvoyée ici par les deux plans précédents) | première leçon ; acides-bases §0 bis | `ajout` (principal) ; gabarit 5 |
| mc.k-depend | K dépend du mélange (mc.k-depend-etat-initial) | acides-bases | `qr-ou-k` ; gabarit 5 |
| mc.une-reaction-domine | une seule des deux réactions continue | acides-bases | `egal-k` |
| ab.qr-carre-oublie | un seul facteur de chaque côté | acides-bases | `qr-final` |
| AB-BASE-7, ab.k-egal-delta-pk | K renversé ; K pris pour l'écart des pK_A | acides-bases | `sav-test` ; gabarit 4 |
| +0 | la réaction va toujours dans le sens direct, celui de l'écriture | commande ; réflexe d'écriture | `melange-pari` (principal) |
| +1 | Q_r réduit au rapport d'un seul couple (le rapport de prédominance) | ajoutée : acides-bases `rapport` vient juste avant | `sav-qr` |
| +2 | un sens contraire prouverait une équation fausse | ajoutée : pari d'histoire | `berthollet` |
| +3 | une concentration oubliée dans le calcul | ajoutée : calcul | `qri-calc`, `ni-final` |
| +4 | une échelle logarithmique lue comme linéaire | ajoutée : l'ancienne scène le note (`echelle-des-quotients.json`, `fit_caveat` 1) | `qr-glisse` ; gabarit 6 |
| +5 | un facteur compté en graduations (× 4, donc 4 graduations) | ajoutée : même figure | `qr-glisse` |
| +6 | Q_r,i d'un mélange calculé avec les concentrations des flacons, avant mélange | ajoutée : `2.3.1.1` « dans un état donné » | `volumes` ; gabarit 2 |
| +7 | l'équilibre partage moitié-moitié (tnt, `hcl-zoom`) | première leçon | `ni-final` |
| +8 | un ajout « compense » : raisonner sur les quantités sans calculer Q_r,i | ajoutée : sert `ajout` | `ajout`, `retour-transfert` |
| +9 | le sens se lit sur K seul (K comparé à 1) | ajoutée : 2012 N (K = 5·10³⁶) ; items (confond-qr-et-k, « K seul renseigne ») | `bac`, `q3` |
| +10, +10b | puissances mal simplifiées (0,65²/0,65³ lu 0,65/0,65, ou 0,65) | ajoutée : 2017 N | `bac-2b` |
| +11 | équilibre = quantités ou concentrations égales | ajoutée : 2017 N (deux concentrations égales), énigme | `melange-pari`, `bac-2c` |
| +12 | Q_r,éq pris pour Q_r,i | ajoutée : vocabulaire des sujets | `q2` |

**Laissées aux piles (C8)**, conceptions de `items.yaml` hors de ce cadre (§1.3) : es.spontane-egale-chaleur,
es.oxydoreduction-egale-pile, es.fil-jonction-confondus ; **au chapitre de cinétique et aux piles** :
es.demi-equation-isolee, es.electrons-non-equilibres.

**Pari → conception que sa révélation réfute** (B5, une par pari) : `melange-pari` → +0 ; `berthollet` → tnt.B-5 ;
`sous-k-pari` → es.seuil-un ; `ajout` → tnt.B-6. Toutes les conceptions de la fiche bible C7 (seuil 1,
comparaison inversée, spontané-instantané, solide dans Q_r, exposants oubliés, produits et réactifs inversés,
oxydé et réduit inversés) ont un leurre.

---

## 7. Au bac (B6)

**L'exemple commenté** : bac PC 2012, session normale (NS28), Exercice de chimie, Deuxième partie « Étude de la
pile Cuivre-Zinc », question 1 (0,5 pt, barème imprimé) (`docs/sujets/pc/evolution-spontanee.md`, statut
vérifié). Citations, mot pour mot : l'équation Zn_(s) + Cu²⁺_(aq) ⇄ Zn²⁺_(aq) + Cu_(s), « 1 » au-dessus, « 2 »
au-dessous ; « La constante d'équilibre associée à la transformation étudiée est : K = 5·10³⁶ » ;
[Cu²⁺_(aq)]_i = 10⁻² mol·L⁻¹ et [Zn²⁺_(aq)]_i = 10⁻² mol·L⁻¹, chacune dans V = 200 mL ; « 1. (0,5) Préciser le
sens d'évolution spontané du système constituant la pile. »

- `bac` : le premier geste (§4).
- `bac-ed` (D commenté) : « j'écris Q_r,i sur l'équation : Q_r,i = [Zn²⁺]_i/[Cu²⁺]_i, le zinc et le cuivre
  solides n'y figurent pas » ; « je remplace : Q_r,i = 10⁻²/10⁻² = 1 » ; « je compare à K, pas à 1 :
  Q_r,i = 1 < K = 5·10³⁶ ; Q_r,i = 1 ne veut pas dire équilibre » ; « je conclus : le système évolue dans le sens
  direct (1) : le zinc est consommé, du cuivre se dépose ». Une ligne : « les sujets écrivent aussi Qr_i ».
  Barème 0,5 cité ; questions 2 et 3 nommées « la suite du sujet : chapitre des piles ».

**Le second exemple, que l'élève complète** : bac PC 2017, session normale (NS 28F), Exercice I, Partie I « La
pile aluminium - cuivre », questions 1 et 2 (0,5 pt chacune, barème imprimé) (`docs/sujets/_incoming/pc-2017-n.md`,
bloc 1, statut vérifié). Citations : « 3Cu²⁺_(aq) + 2Al_(s) ⇄ 3Cu_(s) + 2Al³⁺_(aq) » avec « (1) » et « (2) » ;
« K = 10²⁰⁰ » ; [Cu²⁺_(aq)]_i = 6,5.10⁻¹ mol.L⁻¹ ; [Al³⁺_(aq)]_i = 6,5.10⁻¹ mol.L⁻¹ ; « (0,5) 1- Ecrire
l'expression du quotient de réaction Q_{r,i} à l'état initial puis calculer sa valeur. » ; « (0,5) 2- Préciser le
sens d'évolution spontanée du système chimique lors du fonctionnement de la pile. Justifier. » L'élève choisit
trois lignes : l'expression (`bac-2a`), la valeur (`bac-2b`), le sens (`bac-2c`). Ce sujet a les exposants que
2012 n'a pas, et ses deux concentrations égales tendent le piège +11 ; avec Q_r,i = 1,5 > 1, il tend aussi
es.seuil-un, que 2012 tendait autrement (Q_r,i = 1).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Troisième sujet vérifié, gardé pour `q1` et le
gabarit 7 : 2011 R, Chimie, Partie II « Etude de la pile Nickel-Zinc », question 1 (0,5 pt)
(`docs/sujets/_incoming/pc-2011-r.md`, bloc 2) : « Préciser, en calculant le quotient de réaction Qr_i à l'état
initial, le sens spontané d'évolution du système constituant la pile. » ; K = 10¹⁸ ; [Ni²⁺_(aq)]_i =
[Zn²⁺_(aq)]_i = 10⁻² mol.L⁻¹. 2020 N (pile argent-chrome, `piles.md`) ne pose pas le critère : non utilisé ici.
Les sujets SVT R 2026 cités par la bible (K = 6,8·10²⁸) ne sont pas transcrits : ils ne servent pas.

---

## 8. Les exercices générés (`components/pilote/exercices/evolution-spontanee.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée ; chaque piège porte `fb` et `erreur` (id du §6) ; chaque
question porte `sujet`. **Capacités** : `pc-pc` et `pc-sm` `2.3.1.1`, `2.3.1.2` ; `pc-svt` `2.3.6.1`, `2.3.6.2` ;
aucun gabarit filtré par filière. **Niveaux** : `niveau` du modèle (1 application, 2 entraînement, 3 niveau bac) et
niveau du cadre (R ressources, E démarche expérimentale, P problème ; `docs/bible/00-reussir-le-bac.md` §4).
Poids de tirage, comme RLC : PC R 50 / E 15 / P 35 ; SM 45 / 15 / 40 ; SVT 60 / 15 / 25.

**Règles communes.**
- **Constantes** : K des sujets seulement (5·10³⁶ en 2012, 10¹⁸ en 2011, 10²⁰⁰ en 2017), ou K = 10^(pK_A2 − pK_A1)
  calculé depuis les pK_A des sujets (HCOOH 3,75 ; C₆H₅COOH 4,2 ; CH₃COOH 4,8 ; C₂H₅COOH 4,9 ; NH₄⁺/NH₃ 9,2 ; un
  seul pK_A par espèce dans un tirage). **Aucune constante de l'ancienne leçon** (1,8·10³⁷, 2,5, 4,0·10¹⁵, 10⁴² :
  sans source, §9.3 point 10).
- **Garde-fou du §3.5** : |log Q_r,i − log K| ≥ 0,3 hors du cas d'égalité construit ; toutes les espèces dissoutes
  présentes ; acide benzoïque ≤ 1,5 × 10⁻² mol·L⁻¹ à l'état initial et à l'équilibre.
- **Tolérance relative seulement** (`tol: { rel: 0.03 }`), jamais absolue : une valeur de Q_r peut valoir 10⁻⁴ ou
  10⁴. La réponse se calcule depuis les données **affichées** (arrondies). **Rejet** de tout tirage où un piège
  tombe à moins de 10 % de la réponse ou d'un autre piège (Q_r,i = 1 rend le piège « renversé » égal à la réponse :
  rejeté ; quatre volumes égaux rendent le piège +6 égal à la réponse : rejeté).
- **Aucune question ne redonne la valeur qu'une question précédente fait trouver** : la question du sens ne
  rappelle pas Q_r,i ; ses options sont nues (« le sens direct (1) », « le sens inverse (2) », « aucun : équilibre »).

| # | id | Niveau | Tirage et paramètres | Réponse, tolérance | Pièges (calcul) | Capacités |
|---|---|---|---|---|---|---|
| 1 | `es-qr` | 1 · R | une équation : deux couples acide/base de la liste, ou une oxydoréduction des sujets (2012, 2011, 2017 ; 2020 Ag⁺/Cr, équation déduite, §9.3 point 9) ; concentrations dans {1,0 ; 2,0 ; 5,0} × 10⁻³ à 10⁻¹ mol·L⁻¹ | QCM : l'expression parmi quatre ; nombre : Q_r,i = Π[produits]^ν / Π[réactifs]^ν, `rel 0.03` | renversé 1/Q (es.qr-inverse) ; solides écrits (es.solide-dans-qr, QCM) ; exposants oubliés Π[ ] sans ν (es.exposants-oublies) ; coefficient en facteur ν·[X] (ab.coef-facteur) | `2.3.1.1` |
| 2 | `es-melange` | 2 · E | (a) quatre flacons acido-basiques, V_i ∈ {4,0 ; 5,0 ; 10 ; 20 ; 50} mL, au moins deux volumes différents, C_i tirées ; (b) forme 2017 dans un seul bécher : lame d'aluminium, V₁ de Cu²⁺ à C₁, V₂ de Al³⁺ à C₂ | n_i = C_i·V_i ; (a) Q = n₃n₄/(n₁n₂) ; (b) Q = (C₂V₂/V_T)² / (C₁V₁/V_T)³ = (C₂V₂)²·V_T/(C₁V₁)³, `rel 0.03` | concentrations des flacons (+6) : (a) C₃C₄/(C₁C₂), (b) C₂²/C₁³ ; (b) V_T oublié, quantités en mol à la place des concentrations : n₂²/n₁³ (+6) ; renversé | `2.3.1.1` |
| 3 | `es-sens` | 1 · R | K d'un sujet ou K = 10^(ΔpK_A) ; Q_r,i donné ou calculé ; **une fois sur deux, Q_r,i entre 1 et K** ; une fois sur six, Q_r,i = K exact (construit) | QCM sens ; QCM « au cours du temps, Q_r… » (augmente jusqu'à K, diminue jusqu'à K, reste égal) | seuil 1 (es.seuil-un) ; inversion (es.critere-inverse) ; « Q_r,i ≠ K, donnée fausse » (es.confond-qr-et-k) ; « les deux sens » (es.sens-symetrique) ; « jusqu'à 1 » (es.seuil-un) | `2.3.1.2` |
| 4 | `es-couples` | 2 · R | deux couples de la liste, l'acide de l'un et la base de l'autre ; quatre quantités tirées | nombre : K = 10^(pK_A(couple de la base) − pK_A(couple de l'acide)), `rel 0.03` ; nombre : Q_r,i ; QCM sens ; QCM « quelle espèce se forme » | K renversé 1/K (AB-BASE-7) ; K = écart des pK_A (ab.k-egal-delta-pk) ; seuil 1 ; espèces formées échangées (tnt.B-5) | `2.3.1.1`, `2.3.1.2` (K de deux couples : prérequis `2.2.3.7`, décision §10 n° 7) |
| 5 | `es-ajout` | 2 · P | un mélange initial ou à l'équilibre (quantités finales calculées) ; une opération tirée : ajout de n d'un réactif ou d'un produit (n tel que le sens change une fois sur deux), ou dilution × 10 (2/2 : Q inchangé ; forme 2017 en un bécher : Q × 10) | nombre : nouveau Q_r, `rel 0.03` ; QCM sens | « on a ajouté un réactif, donc sens direct » (tnt.B-6) ; « l'ajout compense » (+8) ; K qui suit le mélange (mc.k-depend) ; « diluer augmente toujours τ » (mc.dilution-effet-universel) ; Q_r non recalculé (es.confond-qr-et-k) | `2.3.1.1`, `2.3.1.2` |
| 6 | `es-echelle` | 1 · R | K et Q_r,i placés sur un axe en puissances de 10 (figure SVG, une graduation par décade, étiquettes lisibles à 390 px) ; questions tirées : nombre de graduations entre Q_r,i et K, sens du déplacement, ce qui se passe à Q_r = K, ce que dit le critère de la vitesse, peut-on prévoir avant d'observer | nombre de graduations : log(K/Q_r,i) en valeur absolue, `rel 0.05` (lecture) ; QCM sinon | lecture linéaire (+4) ; facteur compté en graduations (+5) ; arrêt à l'équilibre (es.equilibre-arret) ; une seule réaction continue (mc.une-reaction-domine) ; vitesse (es.spontane-instantane) ; « ne se prédit pas » (es.pas-de-critere-predictif) | `2.3.1.2` |
| 7 | `es-bac` | 3 · P | formes 2012 N q1, 2011 R q1, 2017 N q1-q2 ; valeurs imprimées une fois sur trois, sinon concentrations des deux compartiments tirées dans {10⁻³ … 1} mol·L⁻¹ (les deux ions présents) | QCM premier geste ; QCM expression ; nombre Q_r,i, `rel 0.03` ; QCM sens ; QCM espèce oxydée | K seul (+9) ; métal plus réactif (es.reactivite-metal) ; exposants (es.exposants-oublies) ; puissances (+10) ; Q_r,i = 1 lu « équilibre » et Q_r,i > 1 lu « inverse » (es.seuil-un) ; concentrations égales lues « équilibre » (+11) ; oxydé et réduit inversés (es.ox-red-inversees) | `2.3.1.1`, `2.3.1.2` |

Aucun gabarit ne pose le schéma conventionnel, la durée de fonctionnement, Q = I·Δt ni une électrolyse (§1.3).
Renvois de `fin` (B7) : Q_r mal construit, solides, exposants → 1 ; mélange de solutions → 2 ; seuil 1, critère
inversé, Q_r ≠ K → 3 ; K de deux couples → 4 ; espèce ajoutée, dilution → 5 ; échelle, équilibre, vitesse → 6 ;
sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**K de la leçon** : K = 10^(−4,8)/10^(−4,2) = 10^(−0,6) = 0,25119 (affiché 0,25) ; √K = 10^(−0,3) = 0,50119.
`sav-test` : 0,25 ; leurres 10^0,6 = 3,98 (4,0) et 4,8 − 4,2 = 0,60.

**Énigme** (1,0 mmol de chaque, 100 mL ; sens 2, y = quantité de CH₃COO⁻ consommée) :
(1 − y)²/(1 + y)² = K, d'où (1 − y)/(1 + y) = √K et y = (1 − √K)/(1 + √K) = 0,49881/1,50119 = 0,3323 mmol ; finales
1,3323 et 0,6677 mmol (1,33 et 0,67) ; contrôle 0,6677²/1,3323² = 0,4458/1,7750 = 0,2512 = K. `qri-calc` : 1,0 ;
leurres 0,25 et 1,0 × 10⁻². `qr-final` (avec les concentrations affichées, 0,67 et 1,33 × 10⁻²) : 0,4489/1,7689 =
0,2538 (0,25) ; leurres 0,67/1,33 = 0,504 (0,50) et 1/0,2538 = 3,94 (4,0, le code dira 3,9 ou 4,0 selon l'arrondi :
garder deux chiffres et vérifier que l'option reste 4,0 ; sinon afficher 3,9). `qr-glisse` : log(1/0,25119) = 0,600
graduation ; leurres 0,75 et 4.

**Second mélange** (`mel:'S'`, CH₃COO⁻ 0,10 mmol, le reste 1,0) : Q_r,i = 0,10 ; sens 1, x tel que
(0,1 + x)(1 + x) = K(1 − x)² ⇔ 0,74881x² + 1,60238x − 0,15119 = 0 ⇒ x = 0,0905 mmol ; finales CH₃COO⁻ 0,19,
C₆H₅COOH 1,09, CH₃COOH et C₆H₅COO⁻ 0,91 mmol ; contrôle 0,1905 × 1,0905/0,9095² = 0,2511.

**`critere`** : K = 10^(9,2 − 4,8) = 10^4,4 = 2,51 × 10⁴ (acides-bases `deux-couples`) ; 50 < K.
**`qr-ou-k`** : Q_r,i passe de 1,0 à 2,0, K reste 0,25 ; les options sont littérales (« double », « est divisé
par 2 »), aucune valeur n'y est écrite.
**Curseur** : Q_r,i = n(CH₃COO⁻)/1,0 mmol ∈ {0,050 ; 0,10 ; 0,50 ; 1,0 ; 2,0} ; K/0,10 = 2,51 ; 0,50/K = 1,99.

**`ajout`** (`mel:'A'`, CH₃COOH 2,0, le reste 1,0) : Q_r,i = 1 × 1/(2 × 1) = 0,50 > K ; sens 2, y tel que
(1 − y)² = K(2 + y)(1 + y) ⇔ 0,74881y² − 2,75357y + 0,49762 = 0 ⇒ y = 0,1906 mmol ; finales CH₃COOH 2,19,
C₆H₅COO⁻ 1,19, CH₃COO⁻ et C₆H₅COOH 0,81 ; contrôle 0,8094²/(2,1906 × 1,1906) = 0,2512.
**`rappel`** : Q_r,i = 2,0 > K. **`volumes`** : n = 0,20 ; 0,20 ; 0,050 ; 0,040 mmol ; Q = (0,050 × 0,040)/(0,20 ×
0,20) = 0,050 ; leurres 1,0 (C égales) et 20 ; 0,050 < K (facteur 5,0).

**Oxydoréduction** (`mel:'R'`, 2011 R : K = 10¹⁸) : Q_r,i = 1,0 × 10⁻²/1,0 × 10⁻³ = 10 ; log K − log Q = 17 graduations.
Pratiquement tout Ni²⁺ réagit : [Zn²⁺]_éq = 1,0 × 10⁻² + 1,0 × 10⁻³ = 1,1 × 10⁻² ; [Ni²⁺]_éq = 1,1 × 10⁻²/10¹⁸ =
1,1 × 10⁻²⁰ mol·L⁻¹ ; leurres 1/K = 1,0 × 10⁻¹⁸ et 1,0 × 10⁻³/2 = 5,0 × 10⁻⁴. Barre Ni²⁺ initiale : 10 % de la
barre Zn²⁺, visible.

**`retour-transfert`** (`mel:'T'`, C₆H₅COO⁻ 8,0, le reste 1,0) : Q_r,i = 1/8 = 0,125 < K ; sens 1, (1 + x)² =
K(1 − x)(8 − x) ⇔ 0,74881x² + 4,26071x − 1,00952 = 0 ⇒ x = 0,2278 mmol ; finales C₆H₅COOH et CH₃COO⁻ 1,23,
CH₃COOH 0,77, C₆H₅COO⁻ 7,77 mmol ; acide benzoïque 1,23 × 10⁻² mol·L⁻¹ (≤ 1,5 × 10⁻²) ; contrôle 1,2278²/(0,7722
× 7,7722) = 1,5075/6,0017 = 0,2512.

**Acide benzoïque, maximum de la leçon** : 1,23 × 10⁻² mol·L⁻¹ (`retour-transfert`) ; 1,09 × 10⁻² (`sous-k-pari`) ;
1,0 × 10⁻² (états initiaux) ; au curseur, cran 0,050 mmol : 0,74881x² + 1,55238x − 0,20119 = 0 ⇒ x = 0,122 mmol,
1,12 × 10⁻² mol·L⁻¹.

**Sujets** : 2012 : Q_r,i = 10⁻²/10⁻² = 1 ; K = 5·10³⁶ ; log K = 36,7. 2017 : Q_r,i = 0,65²/0,65³ = 1/0,65 = 1,538
(1,5) ; leurres 1,0 et 0,65 ; K = 10²⁰⁰. 2011 : Q_r,i = 1 < 10¹⁸. **Aucun leurre ne coïncide avec une réponse ni
avec un autre leurre de la même étape** (écart minimal : `bac-2b`, 0,65 contre 1,5).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `berthollet`, `retour` (enrichissement) | **Affiché** : pendant l'expédition d'Égypte de Bonaparte, Berthollet trouve du carbonate de sodium sur les rives du lac Natron ; il y voit le produit de la réaction inverse de Na₂CO₃ + CaCl₂ → 2 NaCl + CaCO₃ ; il en conclut que l'état final d'une réaction est un équilibre entre deux réactions opposées. **Non affiché** : la raison de l'inversion au bord du lac (excès de sel, calcaire du sol), l'année, toute valeur | [Wikipédia, Law of mass action](https://en.wikipedia.org/wiki/Law_of_mass_action), note 5, qui cite Berthollet, *Essai de statique chimique*, Paris, Firmin Didot, 1803, p. 404-407 (lu le 2026-12-06) ; [Wikipédia, Claude Louis Berthollet](https://en.wikipedia.org/wiki/Claude_Louis_Berthollet) (« went with Napoleon to Egypt » ; « one of the first chemists to recognize the characteristics of a reverse reaction », d'après Britannica) | [S] : source primaire non lue |
| 2. fiche de mot `critere` (sans pari) | Guldberg et Waage, 1864, partent des idées de Berthollet sur les réactions réversibles | même page, section History | [S] |
| 3. aucune | | | |

[V] (source primaire lue) : aucun. La bible C7 range Berthollet en C3 avec le seul fait « défend la réversibilité » ;
`02-comprendre-en-profondeur.md` (l. 538, 612) notait « le récit classique du natron … n'a pas été confirmé ici » :
la note 5 de la page *Law of mass action* le confirme au niveau secondaire, rien de plus.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Berthollet** : le texte de 1803 (p. 404-407) n'a pas été lu ; la date de l'observation (expédition 1798-1801,
   d'après la bible [V] mais pas relue sur la page) ; la raison de l'inversion au bord du lac. Le pari et le retour
   ne s'appuient que sur « il y voit le produit de la réaction inverse ».
2. **Solubilité de l'acide benzoïque** dans l'eau à 25 °C (de mémoire : environ 3 g·L⁻¹, soit 2,5 à 3 × 10⁻²
   mol·L⁻¹) : non sourcée dans le dépôt. Le garde-fou de 1,5 × 10⁻² mol·L⁻¹ est une précaution.
3. **L'état initial « avant toute évolution »** d'un mélange acido-basique : une idéalisation (la réaction est
   rapide) ; même statut que « à l'instant de la dilution » d'acides-bases (§8.2 point 5). La note de scène dit
   « quantités calculées à partir de K ».
4. **Sels entièrement dissociés** (benzoate et éthanoate de sodium) et activités négligées : hypothèse des sujets,
   non écrite.
5. **pK_A de l'acide éthanoïque** : 4,8 (2012 N, affiché par acides-bases), 4,75 (2021 N, dosage), 4,79 (2023 N) ;
   la leçon prend 4,8 pour retrouver le K ≈ 0,25 de `k-proches`.
6. **Les sujets 2011 R et 2017 N** sont rangés dans `docs/sujets/_incoming/` avec la mention « vérifié — clearé pour
   conversion » ; ils ne sont pas encore reportés dans `docs/sujets/pc/evolution-spontanee.md` ni `piles.md`. À
   confirmer qu'on peut les citer d'ici.
7. **La vitesse de Zn + Ni²⁺** : inconnue ; `vitesse` n'affirme rien d'autre que « le critère ne le dit pas ».
8. **Barème de « Préciser le sens »** : ce qu'il faut écrire pour les 0,5 pt (le sens seul, ou aussi les espèces
   consommées) n'est pas sourcé ; la rédaction de `bac-ed` porte le mot « indicatif » pour la dernière ligne.
9. **L'équation 3 Ag⁺ + Cr ⇄ 3 Ag + Cr³⁺** du sujet 2020 (gabarit 1) est déduite (acides-bases §8.2 point 9).
10. **Les constantes de l'ancienne leçon** (Zn/Cu 1,8·10³⁷ « à une autre température », Sn/Pb 2,5, Cu/Ag 4,0·10¹⁵,
    Fe/Ag 10⁴²) : sans source dans le dépôt ; aucune n'est reprise. Une réaction d'oxydoréduction à K modéré (Sn/Pb)
    donnerait une énigme métallique ; il faudrait d'abord une source.
11. **Réserve SVT** [NC] (§1.4) ; aucun sujet SVT de ce chapitre transcrit.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **`echelle`, copie adaptée de `axe`** (axe en log Q, marque K, curseur Q_r, domaines, barres à la place de la
   distribution) : copie adaptée, comme `couple` dans RLC, ou type nouveau ? Le plan la compte comme adaptée.
2. **L'énigme acido-basique, aux quantités calculées**, plutôt que la lame de zinc de la bible : aucune scène ne
   dessine une lame dans une solution, et aucune oxydoréduction à K modéré n'a de source (§9.3 point 10). Avec K =
   5·10³⁶, le sens d'un mélange zinc-cuivre ne se retourne jamais : l'énigme ne surprendrait personne.
3. **Berthollet** ([S], enrichissement) : le garder, ou un pari sans histoire ?
4. **Les sujets 2011 R et 2017 N de `_incoming/`** comme second exemple et copie fautive (§9.3 point 6).
5. **`redox-qui`** (oxydé, réduit) : prérequis de cinétique, mais conception de la fiche C7 ; le garder ici ou le
   laisser aux piles (la fiche C7 perdrait alors un leurre) ?
6. **`ni-final`** (« pratiquement totale » quand K est énorme) : illustration de « Q_r tend vers K » ; d'accord ?
7. **Gabarit 4** : le calcul de K depuis deux pK_A est un prérequis (`2.2.3.7`, acides-bases) ; le déclarer dans
   `capacites` ou seulement dans `erreurs` ? (B7 : aucune capacité que la leçon n'enseigne pas.)
8. **Route et fichiers** : `/pilote/evolution-spontanee`, `evolution-spontanee-*.js`, contenu
   `content/pc/evolution-spontanee/`.
9. **Unités** : barres en mmol, Q_r en concentrations ; ou tout en concentrations (barres en mol·L⁻¹) ?
10. **es.pas-de-critere-predictif** sans leurre propre (A6) : le laisser au gabarit 6, ou une 33ᵉ étape ?

---

## 11. Ce que les relectures des plans précédents ont appris, et où ce plan l'applique

D'après `rlc-libre.md` §12, `transformations-non-totales.md` §0 et `acides-bases.md` §3.4 :
- **Une réponse lisible avant le pari** : curseur caché dans `ajout`, `rappel`, `redox-sens`, `retour-transfert`
  (sa place donnerait le verdict) ; pas d'axe dans `qr-final` (le curseur posé sur K donnerait 0,25) ; domaines
  cachés jusqu'à l'`apres` de `critere` ; titre « Un second mélange » ; `sav-qr` ne dit pas « produits en haut » ;
  `bac-2c` ne redonne pas la valeur trouvée à `bac-2b`.
- **Un leurre contredit par l'écran** : `egal-k` n'a pas « il ne reste plus de réactif » (les barres montrent 1,33
  mmol) ; `qr-ou-k` passe avant `curseur`, qui sinon montrerait déjà K immobile.
- **Options de même forme** : options nues dans `melange-pari`, `critere`, `redox-sens`, `bac-2c` ; toutes
  justifiées dans `sous-k-pari`, `ajout` ; aucune question oui ou non.
- **Un leurre principal par pari** (§6, fin), et un leurre par conception réelle et nommée.
- **Des nombres recalculés et des coïncidences cherchées** (§9.1) ; aucun mélange au bord de K (§3.5).
- **Une constante sans source n'entre pas** : les K de l'ancienne leçon restent dehors (§9.3 point 10).
- **Le périmètre justifié par le cadre** : piles et électrolyse nommées « la suite du sujet », sans exercice (§1.3).
