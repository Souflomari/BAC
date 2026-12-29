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
> nickel-zinc) et 2017 N (pile aluminium-cuivre) (§9.3 point 6). **Les trois sujets sont de la filière PC.**
>
> **Format allégé** : 32 étapes, 27 questions (4 paris de prédiction, 23 questions à bonne réponse),
> 1 manipulation, 7 gabarits. **Aucune scène d'un type nouveau** : `echelle` est une copie adaptée de la
> scène `axe` d'acides-bases (l'axe des pH devient l'axe des quotients, le pK_A devient K, le curseur de pH
> devient Q_r ; les barres viennent de `barres`) ; `bac`, `quiz`, `end` se copient d'acides-bases (§3.4).
> L'adaptation de `axe` est assez large pour qu'on la tranche : **décision à prendre n° 1, §10**.
> **Tout nombre est à recalculer par le code** (`evolution-spontanee-outils.js`) ; les valeurs écrites ici
> sont des contrôles faits à la main (§9.1). Révisé le 2026-12-06 d'après deux relectures (§12).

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
| `2.3.1.1` | `2.3.6.1` | Calculer la valeur du quotient de réaction Qr d'un système chimique dans un état donné. | `sav-qr`, `qri-calc`, `qr-route`, `qr-ou-k`, `ajout`, `retour-transfert`, `volumes`, `redox-qr`, `bac-ed`, `bac-2a`, `bac-2b`, `q2` |
| `2.3.1.2` | `2.3.6.2` | Déterminer le sens d'évolution spontanée d'un système chimique. | `melange-pari`, `qr-glisse`, `sous-k-pari`, `critere`, `curseur`, `ajout`, `retour-transfert`, `rappel`, `redox-sens`, `bac`, `bac-2c`, `q1`, `q3` |

Les deux tirets de l'annexe : « Qr tend vers K » est la figure-clé (`qr-glisse`, `sous-k-pari`, `critere`) ;
l'illustration acido-basique occupe les parties 1 à 6, l'oxydoréduction la partie 7 et les deux sujets du bac.

**Prérequis réinvestis, jamais déclarés sous `2.3.1.*`** (ids PC, SM | SVT) :
- Q_r : `2.2.2.3` | `2.2.4.3` (`sav-qr`, `ni-final`) ; Q_r,éq = K : `2.2.2.4` | `2.2.4.4` (`qr-glisse`, `ni-final`) ;
- K de deux couples : `2.2.3.7` | `2.2.5.7` (`sav-test`, gabarit 4) ;
- équilibre dynamique : `2.2.1.6`, `2.2.2.2` | `2.2.4.2` (`egal-k`) ;
- oxydant, réducteur, oxydé, réduit : `2.1.1.1` | `2.1.1.1` (`redox-qui`) ;
- vitesse de réaction (cinétique) : `2.1.1.2`, `2.1.2.*` | `2.1.1.2`, `2.1.2.*` (`vitesse`) ;
- n = C·V et le logarithme : collège et 1ère Bac, sans id.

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
  (R3) ; **la comparaison « transfert direct face à pile »** (R4) : l'annexe des piles en fait son premier tiret,
  « Transfert spontané d'électrons entre des espèces chimiques (mélangées ou séparées) » (PC p. 24, `pc-pc.yaml`
  l. 529 ; SM p. 26). **Le transfert direct dans un mélange reste ici** : c'est l'illustration oxydoréduction du
  critère (annexe l. 528, 2ᵉ tiret), et `redox-sens` à `ni-final` comme le gabarit 2 (b) le font (une lame de
  métal dans un seul bécher) ; seule la mise en regard avec les espèces séparées d'une pile va au chapitre suivant.
  Hors cadre aussi : la précipitation et Q_r = [Ag⁺][Cl⁻] (R5 ; l'annexe ne nomme que l'acido-basique et
  l'oxydoréduction) ; l'équilibrage des demi-équations (R1 : cinétique `2.1.1.1`, piles `2.3.2.4`).
- Les potentiels standard, la relation de Nernst, l'enthalpie : aucun tiret.
- Le principe de Le Chatelier (aucun tiret) ; « un réactif en excès déplace l'équilibre dans le sens direct »
  est un tiret de l'estérification (`2.4.1.7` en PC et SM | `2.4.8.8` en SVT) : `ajout` reste sur un mélange
  **initial**.
- Le taux d'avancement final et l'effet de la dilution sur lui (`2.2.1.5`, `2.2.2.5` | `2.2.3.6`) : leçon précédente,
  aucun piège ici (gabarit 5 corrigé).
- Le cas limite d'un produit absent au départ (Q_r,i infini, ou nul si c'est un réactif) : aucun mélange de la
  leçon ni des gabarits ne l'a (§3.5).

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 32 étapes | toutes | toutes | toutes |
| Capacités | `2.3.1.1-2` | `2.3.1.1-2` | `2.3.6.1-2` |
| Prérequis réinvestis (§1.2) | `2.2.2.3`, `2.2.2.4`, `2.2.3.7`, `2.2.1.6`, `2.2.2.2`, `2.1.1.1`, `2.1.1.2`, `2.1.2.*` | mêmes ids | `2.2.4.3`, `2.2.4.4`, `2.2.5.7`, `2.2.4.2`, `2.1.1.1`, `2.1.1.2`, `2.1.2.*` |
| Annexe des contenus | l. 528 | l. 541 | aucune |
| Au bac (sujets transcrits) | 2012 N, 2011 R, 2017 N | aucun | aucun |

Aucune différence de contenu : les libellés sont identiques mot pour mot. Les trois sujets sont servis aux trois
filières avec la mention **« sujet de la filière PC »** dans les scènes `bac`, `bac-2a` et `q1`, tant qu'aucun sujet
SM (NS 25F) ni SVT (NS 27F) de ce chapitre n'est transcrit. Réserve SVT habituelle : le cadre transcrit porte
« Filière : Sciences agronomiques » [NC] (`pc-svt.yaml` l. 417).

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`berthollet`** (histoire, B8, enrichissement non noté au bac ; **sous réserve, décision §10 n° 3**) : titre
   neutre « Au bord du lac Natron ». Au laboratoire, Na₂CO₃ + CaCl₂ donne 2 NaCl + CaCO₃. Pendant l'expédition
   d'Égypte, Berthollet trouve du carbonate de sodium sur les rives du lac Natron. Qu'y voit-il ? Réponse (source
   [S], §9.2) : la réaction du laboratoire, **dans l'autre sens**. Ce pari ne dit rien du bécher qui suit.
2. **`melange-pari`** (scène `echelle`, axe caché, quatre barres) : dans 100 mL d'eau, on met **1,0 mmol de
   chacune des quatre espèces** de la réaction de `k-proches`, CH₃COOH + C₆H₅COO⁻ ⇄ CH₃COO⁻ + C₆H₅COOH
   (K = 0,25, que `sav-test` vient de faire recalculer). L'élève parie : de l'acide benzoïque se forme, rien
   ne change, ou de l'acide éthanoïque se forme. La révélation fait évoluer les barres : **de l'acide
   éthanoïque se forme** (1,33 mmol), l'éthanoate et l'acide benzoïque reculent (0,67 mmol). La réaction a
   avancé « à l'envers » de son écriture. Les quantités sont **calculées** (note de scène), comme les pH des
   deux leçons précédentes. Le bécher est l'expérience qui tranche ce que Berthollet affirmait.

**La question qui reste ouverte (`question`) : la même réaction, la même écriture, et elle avance « à
l'envers » ; qu'est-ce qui décide du sens, et peut-on le savoir avant de mélanger ?**

**Le retour (`retour`, partie 5, juste après `ajout` et avant la pause).** Dans le bécher, Q_r,i = 1,0 et
K = 0,25 : Q_r,i est au-dessus de K. Au cours du temps Q_r tend vers K, il ne peut que baisser : les produits écrits
à droite reculent, l'acide éthanoïque se forme, sens inverse (2). Le sens n'est pas écrit dans l'équation : **il se
calculait avant de mélanger**. Berthollet avait vu une réaction aller dans l'autre sens ; le critère dit quand.
Texte selon l'option de `melange-pari` ; pour l'option 3, il nomme le cas d'une bonne réponse pour une mauvaise
raison : « Si ta raison était “K est plus petit que 1, donc la réaction recule”, l'étape suivante la met à
l'épreuve : même K, et pourtant le sens direct. » Phrase forte : « Le sens se calcule : Q_r,i face à K. »
Transfert : `retour-transfert` (10 mmol de benzoate, 8,0 avant les finitions du 8 décembre : cette fois l'acide benzoïque se forme).

---

## 3. La chaîne des idées

1. K d'une réaction entre deux couples ; l'expression de Q_r → 2. Berthollet : une réaction peut aller dans l'autre
sens → 3. énigme : un mélange qui avance « à l'envers » → 4. Q_r,i = 1,0 au départ → 5. sur un axe en puissances de
10, Q_r glisse de 1 jusqu'à K, et s'y arrête (Q_r,éq = K, leçon précédente) → 6. en route, Q_r est entre sa valeur
de départ et K → 7. à Q_r = K, les deux sens continuent, autant l'un que l'autre → 8. un mélange sous K : Q_r monte
jusqu'à K, et pas jusqu'à 1 → 9. le critère : Q_r,i < K, sens direct ; Q_r,i > K, sens inverse ; Q_r,i = K, équilibre ;
il vaut aussi pour K > 1 → 10. changer le mélange déplace Q_r,i, jamais K (le curseur) → 11. ajouter un réactif ne
suffit pas à imposer le sens direct → 12. retour à l'énigme : le sens se calculait avant de mélanger → (pause et
rappel) → 13. Q_r,i d'un mélange de solutions : n = C·V, pas les concentrations des flacons → 14. l'oxydoréduction :
les solides hors de Q_r ; le même critère, avec K = 10¹⁸ ; qui est oxydé ; Q_r monte jusqu'à K : il ne reste
pratiquement plus d'ions Ni²⁺ ; le critère ne dit rien de la durée → 15. le bac (2012 N, 2017 N).

### 3.1 La figure-clé : l'échelle des quotients et le bécher (scène `echelle`)

Un seul paramètre continu, **`x`** (0 = état initial, 1 = équilibre ; l'avancement algébrique est calculé par les
outils pour chaque mélange `mel`), pilote **à la fois** les quatre barres (quantités) et la position du curseur
Q_r(x) sur l'axe des quotients (M2, M3). Axe en puissances de 10, de 10⁻³ à 10³ pour l'acido-basique ; la note
« une graduation : × 10 » reste visible dès que l'axe paraît (M6). Aucune couleur nommée dans le texte.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `melange-pari` | quatre barres à 1,0 mmol, axe caché ; au `reveal`, `x : 0 → 1`, les barres évoluent |
| 2 | `qri-calc` | barres ramenées à l'état initial (`x : 0`), étiquette « état initial », concentrations sous les barres |
| 3 | `qr-glisse` | l'axe paraît (`ax:1`), marque K, curseur à 1 (`x : 0`) ; au `reveal`, `x : 0 → 1` : le curseur glisse jusqu'à K et s'y arrête |
| 4 | `qr-route` | `x` posé à l'instant où 0,20 mmol d'éthanoate a réagi, curseur caché (`qv:0`) ; au `reveal`, il paraît à 0,44, entre 1 et K |
| 5 | `egal-k` | `x : 1`, étiquette « Q_r = K » sur le curseur ; à l'`apres`, une double flèche « sens 1 / sens 2 » sur la marque K |
| 6 | `sous-k-pari` | second mélange (`mel:'S'`) : la barre d'éthanoate tombe à 0,10 mmol, curseur à 0,10 ; au `reveal`, il monte jusqu'à K, la graduation « 1 » se souligne (`un:1`) |
| 7 | `critere` | les deux trajets en fantôme (`fant:1`) ; à l'`apres`, les domaines « sens direct (1) » et « sens inverse (2) » de part et d'autre de K (`dom:1`) |
| 8 | `qr-ou-k` | retour au mélange de l'énigme, curseur à 1 ; à l'`apres`, il saute à 2 (`seq`), K immobile |
| 9 | `curseur` | le curseur de la quantité d'éthanoate s'ouvre à l'élève (`ctl:'n'`) |
| 10 | `ajout` | la barre d'acide éthanoïque monte de 1,0 à 2,0 mmol à l'entrée, curseur caché (`qv:0`) ; au `reveal`, il paraît à 0,50 et glisse jusqu'à K |

**Ses trois paris** : `melange-pari` (le sens d'un mélange équimolaire), `sous-k-pari` (jusqu'où monte Q_r),
`ajout` (un réactif ajouté impose-t-il le sens direct ?). `qr-glisse` est une **question** (une `ok`) et non un
pari : sa réponse se tire d'un fait de la leçon précédente (Q_r,éq = K, `2.2.2.4` | `2.2.4.4`), que l'écran ne
redit pas avant elle.

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 2 |
| 1 | L'énigme | Énigme | 3 |
| 2 | Le quotient de départ | Départ | 4 |
| 3 | Un second mélange | Second mélange | 2 |
| 4 | Ce qui décide | Décider | 3 |
| 5 | Retour à l'énigme | Retour | 2 |
| 6 | Préparer un mélange | Préparer | 2 |
| 7 | Avec des métaux | Métaux | 5 |
| 8 | Au bac | Au bac | 5 |
| 9 | Bilan | Bilan | 4 |

**32 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une
`ok`, indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 17ᵉ étape
sur 32 (53 %, A8 : entre 30 et 70 %)**, précédé de la pause (texte « mi-parcours »). A7 : les seules étapes sans
action sont `question` (5), `retour` (15), `bac-ed` (25) et `fin` (32), jamais deux de suite. Aucun titre de
partie ni de scène ne donne une réponse (« Un second mélange » et non « L'autre côté de K », qui trancherait
`sous-k-pari` ; « Au bord du lac Natron » et non « Une réaction, deux sens ? », qui trancherait `berthollet`).

### 3.3 Conventions et écritures (tenues partout)

Relevé des sujets : 2012 N écrit l'équation avec ⇄, « 1 » au-dessus, « 2 » au-dessous, et
« [Cu²⁺_(aq)]_i » ; 2017 N écrit « Q_{r,i} » et « (1) », « (2) » ; 2011 R écrit « Qr_i » (sans indice r,
coquille S7 de sa transcription) et « Q_{r,éq} » ; acides-bases écrit Q_r et Q_r,éq.

- **La leçon écrit Q_r, Q_r,i (état initial), Q_r,éq, K**, et dit une fois (`bac-ed`) que les sujets écrivent
  aussi Qr_i.
- **Sens direct (1), sens inverse (2)** : l'équation de la leçon porte toujours 1 et 2 sur la double flèche, **y
  compris l'équation de la question de `critere`** ; les options disent « le sens direct (1) », jamais seulement
  « à droite ». La convention se dit une fois, dans l'`apres` de `melange-pari` (« de droite à gauche : le sens
  inverse (2) ; de gauche à droite : le sens direct (1) »), avant toute option qui s'en sert.
- **[X]_i** pour une concentration initiale ; **n en mmol** sur les barres, concentrations en mol·L⁻¹ sous les
  barres et dans Q_r, **en notation normalisée** (6,7 × 10⁻³, jamais 0,67 × 10⁻²). Pour la réaction de la leçon
  (deux espèces dissoutes de chaque côté), le volume se simplifie ; la leçon le dit à `volumes`, et seulement là.
- **pK_A** : 4,8 pour CH₃COOH/CH₃COO⁻ (affiché par acides-bases depuis `ka-nom`, sujet 2012 N), 4,2 pour
  C₆H₅COOH/C₆H₅COO⁻ (tableau du sujet 2021 N). K = 10^(−0,6) = 0,2512, **affiché 0,25**. Les deux valeurs viennent
  de deux sujets différents, et le tableau de 2021 N donne 4,75 pour CH₃COOH : `sav-test` le dit en une ligne
  (« 4,8 : sujet 2012 N ; 4,2 : sujet 2021 N »), la leçon garde 4,8 partout (un seul pK_A par espèce, comme les
  gabarits).
- États physiques dans chaque équation ; solides notés (s) dans la leçon (les citations gardent l'écriture du
  sujet, « Zn_(S) » en 2011).
- « sens d'évolution spontanée » (cadre) ; « spontané » ne s'emploie que pour un sens, jamais pour une durée.
  **Les citations gardent l'accord du sujet** : « sens d'évolution spontané » (2012 N q1), « sens spontané
  d'évolution » (2011 R q1), « sens d'évolution spontanée » (2017 N q2) ; on ne les corrige pas.
- Toute copie fautive est dite **« copie imaginée »** (B6 : aucune copie réelle n'est sourcée).

**Formules au téléphone (390 px)** : l'équation de la leçon se coupe **à la double flèche**, sur deux rangées
de `tex` : « CH₃COOH_(aq) + C₆H₅COO⁻_(aq) » puis « ⇄ CH₃COO⁻_(aq) + C₆H₅COOH_(aq) » (1 et 2 sur la flèche).
Q_r en fraction composée `\dfrac`, une seule rangée (environ 22 caractères de large) ; si `pilotes-parcours`
la refuse, deux rangées `Q_r = \dfrac{[CH_3COO^-]\,[C_6H_5COOH]}{…}` alignées par `aligned`, sans changer
d'écriture. Le critère s'écrit en trois rangées courtes. Équations de `critere` et de 2017 : coupées à la flèche
aussi.

### 3.4 Les scènes : réutilisées, adaptées, nouvelles

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `echelle` | `axe` (`acides-bases-scenes-c.js`) ; barres de `barres` (`acides-bases-scenes-d.js`, jeu `trois`) | **adaptée** (décision §10 n° 1) | l'axe 0-14 du pH devient un axe en **log Q** de `lo` à `hi` décades (−3 à 3 en acido-basique, −2 à 20 en oxydoréduction), graduations par décade, étiquettes en puissances de 10 tous les `pas` décades ; la marque du pK_A devient la **marque K** (`k`, `kv`) ; le curseur de pH devient le **curseur Q_r** (`qv`, position calculée depuis `mel` et `x`, étiquette « Q_r,i = … » à `x = 0`, « Q_r » en route, « Q_r = K » à `x = 1`) ; la bande des domaines du couple devient les **domaines** « sens direct (1) » à gauche de K et « sens inverse (2) » à droite (`dom`) ; la marque 7 (`p7`) devient le soulignement de la graduation « 1 » (`un`) ; **le repère de distribution du bas est remplacé par les barres** (quatre espèces en mmol, ou deux concentrations en oxydoréduction, `bars` qu'on peut effacer pendant un `reveal`, `nlab` lectures, `cl` concentrations, `nmax` échelle) ; `fant` : trajets fantômes avec flèche ; en tête, l'équation sur deux rangées avec 1 et 2 ; note « une graduation : × 10 » ; note « quantités calculées à partir de K » ; `ctl:'n'` reprend le geste de `ctl:'ph'` (curseur à crans) |
| `bac` | `acides-bases-scenes-d.js` | **adaptée** (contenus) | modes `lab` (Berthollet : deux lignes d'équation), `vol` (quatre flacons, volumes et concentrations), `s2011` (équation et K du sujet 2011 R), `s2012` (données du sujet 2012 N, citées), `s2017` (données du sujet 2017 N, citées) ; mention « sujet de la filière PC » dans les trois modes de sujet |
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
- **Aucune option ne se trouve en croisant les autres** : dans une option à deux composantes, aucune composante
  n'est majoritaire chez la bonne réponse (`qr-ou-k`, `redox-qui`).

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre,
valeurs affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ;
les trois options (✓ juste ; ✗ leurre → conception du §6). Les trois options d'une question ont toujours la même
forme ; une justification va dans `fb`, l'indice ou `apres`. Capacités entre parenthèses.

### Partie 0 · Ce qu'il faut savoir (scène `bac`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis `2.2.3.7` \| SVT `2.2.5.7`) · `ctl:'saut'` | « Ce qu'il faut savoir » ; « La réaction de la leçon » / « deux couples acide/base » ; l'équation sur deux rangées, **sans 1 ni 2** ; pK_A(CH₃COOH/CH₃COO⁻) = 4,8 et pK_A(C₆H₅COOH/C₆H₅COO⁻) = 4,2, avec la ligne « 4,8 : sujet 2012 N ; 4,2 : sujet 2021 N ». Aucun K à l'écran. | ligne « K = 10^(4,2 − 4,8) ≈ 0,25 » ; « la réaction de “Deux couples face à face”, leçon précédente » | « K = ? » ✓ 0,25 · ✗ 4,0 (AB-BASE-7) · ✗ 0,60 (ab.k-egal-delta-pk) |
| 2 `sav-qr` · V (`2.3.1.1`, rappel `2.2.2.3` \| SVT `2.2.4.3`) | même scène ; K = 0,25 posé. Texte : « Q_r se calcule pour n'importe quel état du mélange, avec les concentrations de cet instant. » Rien sur la place des produits. | `apres.tex` : Q_r. **Rien sur Q_r,éq = K** (la question `qr-glisse` le demande) | « Q_r = ? » ✓ [CH₃COO⁻][C₆H₅COOH] / ([CH₃COOH][C₆H₅COO⁻]) · ✗ le quotient renversé (es.qr-inverse) · ✗ [CH₃COO⁻][C₆H₅COO⁻] / ([CH₃COOH][C₆H₅COOH]), les bases sur les acides (+1) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 3 `berthollet` · P · enrichissement · `bac` mode `lab` (décision §10 n° 3) | « Au bord du lac Natron » / « au laboratoire » ; une ligne : Na₂CO₃ + CaCl₂ → 2 NaCl + CaCO₃ (s). Texte : au laboratoire, le carbonate de sodium et le chlorure de calcium donnent du sel et du carbonate de calcium, qui précipite ; pendant l'expédition d'Égypte de Bonaparte, Berthollet trouve du carbonate de sodium sur les rives du lac Natron. Avant : `sav-qr` ; aucun bécher encore. | deuxième ligne, « au bord du lac » : 2 NaCl + CaCO₃ → Na₂CO₃ + CaCl₂ ; `apres` : « Pour Berthollet, l'état final d'une réaction est un équilibre entre deux réactions opposées. » (§9.2) | « Qu'y voit Berthollet ? » « la réaction du laboratoire, dans l'autre sens » · « une autre réaction, sans lien » (tnt.B-5 ; fb : « Une explication possible, mais ce n'est pas celle de Berthollet », sans la dire fausse) · « une erreur dans l'équation du laboratoire » (+2) |
| 4 `melange-pari` · P (`2.3.1.2`) · `echelle` | entièrement rédigée au §5.1 | | |
| 5 `question` · sans action | `fort` : « La même réaction, la même écriture, et elle avance à l'envers. Qu'est-ce qui décide du sens ? Peut-on le savoir avant de mélanger ? » | | |

### Partie 2 · Le quotient de départ (scène `echelle`, `mel:'E'`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `qri-calc` · Q (`2.3.1.1`) | « Le quotient de départ » ; « Avant toute évolution » / « 100 mL » ; barres ramenées à 1,0 mmol (`x:0`), étiquette « état initial » ; sous les barres « 1,0 × 10⁻² mol·L⁻¹ » (`cl:1`) ; bandeau Q_r (de `sav-qr`) ; **pas d'axe** (`ax:0`). | cartouche « Q_r,i = 1,0 » | « Q_r,i = ? » ✓ 1,0 · ✗ 0,25 (es.confond-qr-et-k) · ✗ 1,0 × 10⁻² (+3) |
| 7 `qr-glisse` · Q (`2.3.1.2` ; prérequis `2.2.2.4` \| SVT `2.2.4.4`) | « Sur une échelle de quotients » / « une graduation : × 10 » ; `ax:1` : axe de 10⁻³ à 10³ ; marque « K = 0,25 » ; curseur « Q_r,i = 1,0 » à la graduation 1 ; barres à l'état initial (`x:0`). Aucune phrase « Q_r,éq = K » à l'écran (retirée de `sav-qr`). Indice : « Dans un état d'équilibre, que vaut Q_r ? Leçon précédente. » | `reveal` : `x : 0 → 1` (2 s), le curseur glisse de 1 à K et s'y arrête pendant que les barres évoluent ; `apres` : « Q_r,éq = K (leçon précédente). De 1 à 0,25 : un peu plus d'une demi-graduation. » (lecture de l'axe : outil de la leçon, non demandé au bac) | « Au cours de l'évolution, le point de Q_r s'arrête… » ✓ « sur la marque K » · ✗ « tout près de 0 » (tnt.B-1 : tout se transforme) · ✗ « à mi-chemin entre 1 et K » (+7) |
| 8 `qr-route` · Q (`2.3.1.1`) | « En route » / « 0,20 mmol d'éthanoate a réagi » ; `x` posé à cet instant (calculé par le code) ; barres CH₃COOH et C₆H₅COO⁻ à 1,2 mmol, CH₃COO⁻ et C₆H₅COOH à 0,80 mmol ; sous les barres 1,2 × 10⁻² et 8,0 × 10⁻³ mol·L⁻¹ ; marque K ; **curseur caché** (`qv:0`, sa place donnerait la valeur). | le curseur paraît à 0,44, entre 1 et K ; `apres` : « En route, Q_r est entre sa valeur de départ et K : il n'a pas fini de descendre. » | « À cet instant, Q_r = ? » ✓ 0,44 · ✗ 0,67 (ab.qr-carre-oublie) · ✗ 0,25 (es.confond-qr-et-k : Q_r vaudrait K à tout instant) |
| 9 `egal-k` · Q (prérequis réinvesti `2.2.1.6`, `2.2.2.2` \| SVT `2.2.4.2`) | `x:1` ; curseur sur la marque K, étiquette « Q_r = K » ; barres finales (1,33 et 0,67 mmol). Texte : « Q_r = K : les quantités ne bougent plus. » | double flèche « sens 1 / sens 2 » sur la marque K ; `apres` : « C'est l'équilibre dynamique de la première leçon de chimie. » | « À l'échelle des molécules, à cet instant… » ✓ « les deux sens continuent, à la même vitesse » · ✗ « plus aucune molécule ne réagit » (es.equilibre-arret) · ✗ « les molécules ne se rencontrent plus » (+13) |

### Partie 3 · Un second mélange (scène `echelle`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `sous-k-pari` · P (`2.3.1.2`) | « Un second mélange » / « 0,10 mmol d'éthanoate · 1,0 mmol des trois autres » ; `mel:'S'`, `x:0` : barre CH₃COO⁻ courte ; curseur « Q_r,i = 0,10 » à gauche de K ; graduation « 1 » non soulignée ; **aucun domaine**. Avant : `egal-k`. | `reveal` : `x : 0 → 1` (2 s), le curseur monte de 0,10 à K et s'y arrête, `un:1` (la graduation 1 se souligne, loin du curseur) ; barres : CH₃COO⁻ 0,19, C₆H₅COOH 1,09, CH₃COOH 0,91, C₆H₅COO⁻ 0,91 mmol | « Au cours du temps, le point de Q_r… » options nues : « monte jusqu'à K » · « monte jusqu'à 1 » (es.seuil-un ; fb : « autant de produits que de réactifs, ce n'est pas l'équilibre : l'équilibre, c'est Q_r = K ») · « descend, comme dans l'énigme » (tnt.B-5 ; fb : « le sens n'est pas attaché à la réaction : regarde d'où part Q_r ») |
| 11 `critere` · D puis Q (`2.3.1.2`) | entièrement rédigée au §5.2 | | |

### Partie 4 · Ce qui décide (scène `echelle`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 12 `qr-ou-k` · Q (`2.3.1.1`) | « Ce qui décide » / « le mélange de l'énigme » ; `mel:'E'`, `x:0`, curseur à 1, marque K, domaines (de `critere`). Texte : on double la quantité d'éthanoate de sodium, avant toute évolution. Le curseur n'a pas encore bougé. | `seq` : la barre CH₃COO⁻ double, le curseur saute de 1 à 2, la marque K ne bouge pas | « Que deviennent Q_r,i et K ? » ✓ « Q_r,i double ; K reste 0,25 » · ✗ « Q_r,i reste 1,0 ; K double » (mc.k-depend) · ✗ « Q_r,i est divisé par 2 ; K est divisé par 2 » (es.qr-inverse) — chaque composante n'apparaît qu'une fois |
| 13 `curseur` · M (`2.3.1.2`) · `ctl:'n'` | curseur à crans sur n(CH₃COO⁻) (§3.5) ; la barre, le curseur Q_r,i et le domaine allumé suivent ; une flèche du curseur vers K ; `need` : franchir K dans les deux sens. Texte : « Fais varier la quantité d'éthanoate. Regarde ce qui bouge et ce qui ne bouge pas. » | `fort` : « Le mélange déplace Q_r,i ; K ne bouge pas. » | (manipulation) |
| 14 `ajout` · P (`2.3.1.1`, `2.3.1.2`) | entièrement rédigée au §5.3 | | |

### Partie 5 · Retour à l'énigme

15 `retour` · `echelle` `mel:'E'` à l'état final, avec Berthollet en vignette `bac` · texte du §2 (retour), dépendant
du pari `melange-pari` (forme de `rappelEnigme`), sans action ; `fort` cité au §2. Placé ici, juste après `ajout`,
pour que la réponse à la question ouverte arrive quand le critère vient d'être construit, et non onze étapes plus tard.

| Clé | Avant | Après | Options |
|---|---|---|---|
| 16 `retour-transfert` · Q (`2.3.1.1`, `2.3.1.2`) | « Le même bécher » / « 10 mmol de benzoate · 1,0 mmol des trois autres » (8,0 avant le 8 décembre) ; `mel:'T'`, barres initiales, marque « K = 0,25 », **curseur caché**, domaines visibles. | curseur à 0,125, glisse jusqu'à K ; barres : C₆H₅COOH et CH₃COO⁻ montent (1,23 mmol), CH₃COOH 0,77, C₆H₅COO⁻ 7,77 mmol ; `apres` : « Même K, plus petit que 1, et pourtant le sens direct : K seul ne dit pas le sens. » | « Il se forme… » options nues : ✓ « de l'acide benzoïque » · ✗ « de l'acide éthanoïque » (tnt.B-5 ; fb : « comme dans l'énigme ? Le mélange a changé : calcule Q_r,i ») · ✗ « ni l'un ni l'autre » (+8 ; fb : « le benzoate ajouté ne “compense” rien : Q_r,i = 0,125 n'est pas K ») |

### Partie 6 · Préparer un mélange

| Clé | Avant | Après | Options |
|---|---|---|---|
| 17 `rappel` · V (pause, A8) · `echelle` | texte : « mi-parcours : une pause, puis un rappel ». Axe, marque « K = 0,25 », **curseur caché** (`qv:0`), **domaines cachés** (`dom:0`), barres cachées. Énoncé : un mélange de la réaction de l'énigme a Q_r,i = 5,0 (valeur jamais vue dans la leçon ; `mel:'P'` : 5,0 mmol d'éthanoate, 1,0 mmol des trois autres). L'étape demande un fait des parties 2 et 3, pas une lecture. | curseur à 5,0, glisse jusqu'à K ; `dom:1` | « Au cours du temps, Q_r… » ✓ « diminue jusqu'à 0,25 » · ✗ « augmente au-delà de 5,0 » (es.critere-inverse) · ✗ « diminue jusqu'à 1,0 » (es.seuil-un) |
| 18 `volumes` · Q (`2.3.1.1`) · `bac` mode `vol` | « Préparer un mélange » / « quatre flacons à 1,0 × 10⁻² mol·L⁻¹ » ; l'équation de la réaction, puis quatre lignes : 25 mL de solution d'acide éthanoïque, 20 mL de solution de benzoate de sodium, 5,0 mL de solution d'éthanoate de sodium, 4,0 mL de solution d'acide benzoïque (la concentration n'est écrite qu'au sous-titre). Aucun Q_r, aucune quantité calculée. Indice du second essai : « Chaque espèce est maintenant dans 54 mL : sa concentration n'est plus celle du flacon. Calcule d'abord n = C·V. » | `apres` : n = C·V ligne par ligne (0,25 ; 0,20 ; 0,050 ; 0,040 mmol) ; « le volume total, 54 mL, se simplifie : deux concentrations en haut, deux en bas » ; « 4,0 × 10⁻² < K : sens direct (1) » | « Q_r,i = ? » ✓ 4,0 × 10⁻² · ✗ 1,0 (+6) · ✗ 25 (es.qr-inverse) |

### Partie 7 · Avec des métaux

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `redox-qr` · Q (`2.3.1.1`) · `bac` mode `s2011` | « Avec des métaux » / « sujet 2011, rattrapage (filière PC) » ; l'équation citée : Zn_(S) + Ni²⁺_(aq) ⇌ Zn²⁺_(aq) + Ni_(S), et « K = 10¹⁸ ». | `apres.tex` : Q_r = [Zn²⁺]/[Ni²⁺] ; « les solides n'ont pas de concentration » | « Q_r = ? » ✓ [Zn²⁺]/[Ni²⁺] · ✗ [Zn²⁺][Ni]/([Ni²⁺][Zn]) (es.solide-dans-qr) · ✗ [Ni²⁺]/[Zn²⁺] (es.qr-inverse) |
| 20 `redox-sens` · Q (`2.3.1.2`) · `echelle` `mel:'R'` | « Une lame de zinc dans un bécher » / « **mélange construit, avec le K du sujet 2011 R** » ; texte : [Zn²⁺]_i = 1,0 × 10⁻² mol·L⁻¹ et [Ni²⁺]_i = 1,0 × 10⁻³ mol·L⁻¹ (valeurs de la leçon, pas du sujet) ; axe de 10⁻² à 10²⁰ (étiquettes toutes les 4 décades) ; marque « K = 10¹⁸ » ; **curseur caché** ; deux barres (concentrations initiales) ; mention « Zn(s), Ni(s) : hors de Q_r ». | `reveal` : les barres s'effacent (`bars:0`), le curseur paraît à 10, puis glisse jusqu'à 10¹⁸ ; **les barres restent cachées jusqu'à l'`apres` de `ni-final`** ; `apres` : « Dans une pile, c'est ce critère qui donne le sens du courant : chapitre suivant. » | « Le système évolue… » options nues : ✓ « dans le sens direct (1) » · ✗ « dans le sens inverse (2) » (es.seuil-un ; fb : « 10 est au-dessus de 1, mais le seuil est K ») · ✗ « dans aucun des deux » (es.critere-limite-redox ; fb : « Le critère ne demande ni acide ni base : il vaut pour toute réaction ») |
| 21 `redox-qui` · Q (prérequis `2.1.1.1`) | même scène, état final, barres cachées. Texte : « Dans le sens direct (1), le zinc métallique est consommé. » (Le passage Zn → Zn²⁺ se lit sur l'équation : c'est cette lecture que l'étape teste.) | `apres` : « Zn → Zn²⁺ + 2 e⁻ : oxydation ; les ions Ni²⁺ captent ces électrons : réduction. » | « L'atome de zinc… » ✓ « cède deux électrons : il est oxydé » · ✗ « cède deux électrons : il est réduit » (es.ox-red-inversees) · ✗ « capte deux électrons : il est réduit » (es.ox-red-inversees, sens des électrons) — la composante majoritaire (« cède », « réduit ») désigne un leurre |
| 22 `ni-final` · Q (prérequis réinvesti `2.2.2.3`, `2.2.2.4` \| SVT `2.2.4.3`, `2.2.4.4` ; décision §10 n° 6) | même scène, curseur sur K ; **barres cachées** (aucune ne trahit l'ordre de grandeur). Texte : à l'équilibre, [Zn²⁺]_éq = 1,1 × 10⁻² mol·L⁻¹ ; K = 10¹⁸. | les barres reviennent : Ni²⁺ réduite à rien ; `apres` : « il ne reste pratiquement plus d'ions Ni²⁺ : avec K = 10¹⁸, la transformation est pratiquement totale (leçon précédente, K grand). » | « [Ni²⁺]_éq = ? » ✓ 1,1 × 10⁻²⁰ mol·L⁻¹ · ✗ 1,0 × 10⁻¹⁸ mol·L⁻¹ (+3) · ✗ 5,0 × 10⁻⁴ mol·L⁻¹ (+7) |
| 23 `vitesse` · Q (illustration du critère ; prérequis de cinétique `2.1.1.2`, `2.1.2.*`) | même scène. Texte : « Le critère a donné le sens direct. » Aucune durée affichée ; aucune horloge dans la scène. | `apres` : « Le critère compare deux nombres sans unité de temps. La durée, c'est la cinétique. » | « Sur la durée de la transformation, le critère… » options nues : ✓ « ne la prévoit pas » · ✗ « la prévoit rapide » (es.spontane-instantane ; fb : « K = 10¹⁸ est énorme, mais K ne parle pas de temps ») · ✗ « la prévoit immédiate » (es.spontane-instantane ; fb : « “spontanée” dit un sens, pas “tout de suite” ») |

### Partie 8 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 24 `bac` · Q · `bac` mode `s2012` | « Au bac » ; « Sujet 2012 N, Chimie, deuxième partie (filière PC) » ; les données citées (équation avec 1 et 2, volumes, [Cu²⁺]_i, [Zn²⁺]_i, K = 5·10³⁶) et la question 1 citée. | la ligne Q_r,i s'écrit | « Premier geste ? » options nues : ✓ « écrire Q_r,i avec les concentrations initiales » · ✗ « comparer K à 1 » (+9) · ✗ « chercher le métal le plus réactif » (es.reactivite-metal) |
| 25 `bac-ed` · D commenté | lignes du §7 ; barème 0,5 cité | | (sans action) |
| 26 `bac-2a` · Q (`2.3.1.1`) · `bac` mode `s2017` | « Sujet 2017 N, Exercice I, Partie I (filière PC) » ; données citées ; question 1 citée. | `apres.tex` : Q_r,i = [Al³⁺]_i² / [Cu²⁺]_i³ | « Expression de Q_r,i ? » ✓ [Al³⁺]_i² / [Cu²⁺]_i³ · ✗ [Al³⁺]_i / [Cu²⁺]_i (es.exposants-oublies) · ✗ [Cu²⁺]_i³ / [Al³⁺]_i² (es.qr-inverse) |
| 27 `bac-2b` · Q (`2.3.1.1`) | même scène ; l'expression de `bac-2a` ; [Al³⁺]_i = [Cu²⁺]_i = 6,5.10⁻¹ mol.L⁻¹ (citées). | `apres` : « 0,65²/0,65³ = 1/0,65 ≈ 1,5 » | « Valeur de Q_r,i ? » ✓ 1,5 · ✗ 1,0 (+10) · ✗ 0,65 (+10b) |
| 28 `bac-2c` · Q (`2.3.1.2`) | question 2 citée ; K = 10²⁰⁰ ; **la valeur de Q_r,i n'est pas redonnée** dans l'énoncé de l'étape (elle est dans l'`apres` de `bac-2b`). | `apres`, `html` : la rédaction ; barème 0,5 + 0,5 cité ; « la suite du sujet (schéma conventionnel, quantité d'électricité) : chapitre des piles » | « Le sens d'évolution spontanée ? » options nues : ✓ « le sens direct (1) » · ✗ « le sens inverse (2) » (es.seuil-un) · ✗ « aucun des deux » (+11 ; fb : « deux concentrations égales ne font pas un équilibre : compare Q_r,i à K ») |

### Partie 9 · Bilan (scènes `quiz`, `end`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 29 `q1` · V · copie fautive | « Une copie imaginée, sur le sujet 2011 R (filière PC) : “Q_r,i = 1 < K = 10¹⁸ : Q_r,i est plus petit, le système recule : sens inverse.” Son erreur ? » | `apres` : « Q_r,i < K : Q_r monte vers K, sens direct (1). » | ✓ « elle lit le critère à l'envers » (es.critere-inverse) · ✗ « elle devait comparer K à 1, pas Q_r,i à K » (+9) · ✗ « elle oublie que Q_r,i = 1 veut dire équilibre » (es.seuil-un) |
| 30 `q2` · V · copie fautive | « Une copie imaginée, sur le sujet 2017 N : “Q_r,i = [Al³⁺]_i / [Cu²⁺]_i = 6,5.10⁻¹ / 6,5.10⁻¹ = 1.” Son erreur ? » (la faute qui coûte les 0,5 pt de la question 1) | `apres` : « Q_r,i = [Al³⁺]_i² / [Cu²⁺]_i³ ≈ 1,5. » | ✓ « elle oublie les coefficients en exposants » (es.exposants-oublies) · ✗ « elle oublie Al et Cu solides dans Q_r,i » (es.solide-dans-qr) · ✗ « elle met les réactifs en haut » (es.qr-inverse) |
| 31 `q3` · V · copie fautive | « Une copie imaginée : “K = 0,25 et Q_r,i = 0,50 : Q_r,i < 1, donc sens direct.” Son erreur ? » | `apres` : « 0,50 > 0,25 : sens inverse (2) » | ✓ « elle compare Q_r,i à 1 au lieu de K » (es.seuil-un) · ✗ « elle lit le critère à l'envers » (es.critere-inverse : la conclusion « sens inverse » est juste, la raison non) · ✗ « elle devait regarder K seul : K < 1 » (+9) |
| 32 `fin` · `end` | six lignes : Q_r,i se calcule avec les concentrations initiales (n = C·V dans un mélange) ; au cours du temps Q_r tend vers K ; Q_r,i < K sens direct, Q_r,i > K sens inverse, Q_r,i = K équilibre ; le seuil est K, jamais 1 ; changer le mélange déplace Q_r,i, jamais K ; le critère donne un sens, pas une durée. Renvois piège par piège (§8). | | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `melange-pari` · pari de prédiction, énigme et figure-clé (étape 4)

- **Partie** : L'énigme. **Scène** `echelle`, `set: { mel: 'E', x: 0, ax: 0, bars: 1, nlab: 1, cl: 0, qv: 0, dom: 0, eq: 1 }`.
  Titre « Quatre espèces dans un bécher » ; sous-titre « 1,0 mmol de chaque · 100 mL ». En tête, l'équation sur
  deux rangées, 1 et 2 sur la double flèche. Quatre barres égales, noms dessous, « 1,0 mmol » dessus. **Aucun axe
  des quotients, aucun Q_r**. Avant : `sav-qr` (le K de 0,25 et l'expression de Q_r) et `berthollet` (une réaction
  peut aller dans l'autre sens ; rien sur ce bécher).
- **Texte** : « Dans 100 mL d'eau, on verse 1,0 mmol de chacune des quatre espèces de cette réaction. K = 0,25. »
- **Question** (`BET`, options nues) : « Dans le bécher… »
  1. « De l'acide benzoïque se forme. » · fb : « C'est le sens de l'écriture, de gauche à droite. Les barres vont
     trancher. »
  2. « Rien ne change. » · fb : « Autant de chaque espèce, est-ce l'équilibre ? À l'équilibre, Q_r vaut K, pas
     forcément 1 (leçon précédente). Regarde les barres. »
  3. « De l'acide éthanoïque se forme. » · fb : « Les barres vont le dire. Retiens pourquoi tu l'as choisi : on
     vérifiera ta raison plus loin. » (le fb ne valide rien : une raison fausse, « K < 1, donc ça recule », mène
     aussi à cette option)
- **Révélation** : `seq` x : 0 → 1 (1 500 ms) ; CH₃COOH et C₆H₅COO⁻ montent à 1,33 mmol, CH₃COO⁻ et C₆H₅COOH
  descendent à 0,67 mmol ; les lectures s'écrivent à la fin du mouvement ; la note « quantités calculées à partir
  de K » paraît avec elles (une étiquette ne précède pas ce qu'elle nomme).
- **Après** : `html` : « De l'acide éthanoïque s'est formé : la réaction a avancé de droite à gauche, dans le
  **sens inverse (2)**. De gauche à droite, c'est le **sens direct (1)**. »
- Conceptions : (1) +0 (le sens direct toujours, principal) ; (2) +11 (équilibre = quantités égales). Le cas de
  l'option 3 choisie pour la raison +9 est nommé par `retour` et réfuté par `retour-transfert` (même K < 1, sens
  direct).

### 5.2 `critere` · dérivation, puis question de transfert (étape 11)

- **Partie** : Un second mélange. **Scène** `echelle`, `set: { mel: 'E', fant: 1, dom: 0, qv: 0 }` : les deux
  trajets en fantôme avec leur flèche (1 → K, 0,10 → K), marque « K = 0,25 », aucun domaine. Sous-titre « deux
  mélanges, un seul K ».
- **Texte** : « Deux mélanges de la même réaction. Mets-les côte à côte. »
- **`deriv`** :
  1. énigme : Q_r,i = 1,0 > K ; Q_r a diminué jusqu'à K : sens inverse (2) · r : « les barres de l'énigme »
  2. second mélange : Q_r,i = 0,10 < K ; Q_r a augmenté jusqu'à K : sens direct (1) · r : « le pari d'avant »
- **Question** (Q, cachée jusqu'à la 2ᵉ ligne) : « Une autre réaction, K = 2,5 × 10⁴ (calculé dans la leçon
  précédente, pK_A du sujet 2012). Un mélange a Q_r,i = 50. Il évolue dans… » ; l'équation sur deux rangées,
  coupée à la flèche, 1 et 2 dessus : « CH₃COOH_(aq) + NH₃_(aq) » puis « ⇄ CH₃COO⁻_(aq) + NH₄⁺_(aq) ».
  Options nues :
  1. ✓ « le sens direct (1) » · fb : « Oui : 50 est sous K. Q_r monte jusqu'à 2,5 × 10⁴. »
  2. ✗ « le sens inverse (2) » · fb : « Tu as comparé 50 à 1. Le seuil est K, et ici K vaut 2,5 × 10⁴. » · indice :
     « Place 50 et 2,5 × 10⁴ : lequel est le plus grand ? »
  3. ✗ « aucun des deux » · fb : « Q_r,i et K sont tous deux au-dessus de 1, mais ce n'est pas 1 qui compte : tant
     que Q_r,i ≠ K, Q_r bouge vers K. » · indice : « Vers quelle valeur Q_r va-t-il ? Dans quel sens faut-il aller
     pour l'atteindre ? »
- **Après** : `tex`, trois rangées : Q_r,i < K → sens direct (1) ; Q_r,i > K → sens inverse (2) ; Q_r,i = K →
  équilibre ; `html` : « C'est le [[critere|critère d'évolution spontanée]] : au cours du temps, Q_r tend vers K. »
  (annexe du cadre, mot pour mot) ; `dom:1` : les deux domaines s'allument de part et d'autre de K.
- Conceptions : (2) es.seuil-un ; (3) +9 (chaque nombre lu face à 1). Capacité `2.3.1.2`.

### 5.3 `ajout` · pari de prédiction, la forme complète de B-6 (étape 14)

- **Partie** : Ce qui décide. **Scène** `echelle`, `set: { mel: 'A', x: 0, qv: 0, dom: 1 }` ; `seq` d'entrée : la
  barre CH₃COOH monte de 1,0 à 2,0 mmol (800 ms), les trois autres restent à 1,0 mmol. Marque « K = 0,25 »,
  domaines visibles, **curseur caché** (sa place donnerait le verdict). Sous-titre « + 1,0 mmol d'acide éthanoïque ».
  Avant : `curseur` (le `fort` « Le mélange déplace Q_r,i ; K ne bouge pas », qui ne dit pas comment l'ajout le
  déplace).
- **Texte** : « Au mélange de l'énigme, avant toute évolution, on ajoute 1,0 mmol d'acide éthanoïque, un réactif. »
  (le leurre « on a ajouté un réactif » est dans le texte, pas dans une option)
- **Question** (`BET`, trois options de même forme, toutes appuyées sur Q_r,i ; il faut faire le calcul 1,0 → 0,50
  pour choisir) : « Le mélange évolue… »
  1. « dans le sens direct : Q_r,i passe sous K » · fb : « Tu as peut-être pensé “un réactif ajouté, donc il est
     consommé”. Calcule : 1,0 × 1,0 / (2,0 × 1,0) = 0,50. Est-ce sous 0,25 ? »
  2. « dans le sens inverse : Q_r,i baisse mais reste au-dessus de K » · fb : « Regarde le curseur paraître. »
  3. « dans aucun sens : Q_r,i arrive sur K » · fb : « Pour amener Q_r,i sur K, il faudrait environ 4,0 mmol
     d'acide éthanoïque au total, pas 2,0. »
- **Révélation** : `qv : 0 → 1` (le curseur paraît à 0,50, à droite de K), puis `x : 0 → 1` (1 600 ms) : il glisse
  jusqu'à K ; barres finales : CH₃COOH 2,19, C₆H₅COO⁻ 1,19, CH₃COO⁻ 0,81, C₆H₅COOH 0,81 mmol.
- **Après** (`fort`) : « Ce n'est pas l'espèce ajoutée qui décide : c'est Q_r,i face à K. » (seule phrase forte sur
  ce point ; celle de `curseur` ne dit plus « c'est la place de Q_r,i qui donne le sens »)
- Conceptions : (1) tnt.B-6 (principal) ; (3) +8. Le geste revient dans `retour-transfert`, juste après `retour`
  (10 mmol de benzoate : cette fois l'ajout fait passer Q_r,i sous K).

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/evolution-spontanee/items.yaml` (préfixe `mc.chemistry.pc_evolution_spontanee.`, abrégé
es.) ; bible C7 (B-) ; conceptions des leçons précédentes (tnt., mc., ab., AB-, registre de
`web/src/lib/apprentissage-catalogue/graphe-transversal.ts`) ; ajoutées ici (+), avec leur raison. **Cette table
est la liste « conception → étape » à rendre avec la leçon.**

| # | Conception | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| es.seuil-un | le seuil du critère est 1 (au-dessus, sens inverse ; à 1, équilibre ; Q_r tend vers 1) | items ; bible (le premier de la fiche) | `sous-k-pari`, `critere`, `rappel`, `redox-sens`, `bac-2c`, `q1`, `q3` (bonne réponse) |
| es.critere-inverse | comparaison inversée : Q_r,i petit annonce un recul, Q_r,i grand une avancée | items ; bible | `rappel`, `q1` (bonne réponse), `q3` |
| es.confond-qr-et-k | Q_r et K, la même chose ; Q_r vaudrait K à tout instant | items ; mc. (acides-bases) | `qri-calc`, `qr-route` ; gabarit 3 |
| es.spontane-instantane | spontané veut dire rapide, ou immédiat | items ; bible | `vitesse` (deux leurres de même sens) |
| es.solide-dans-qr | un solide dans Q_r | items ; bible | `redox-qr`, `q2` |
| es.exposants-oublies | coefficients oubliés ou en facteur | items ; bible | `bac-2a`, `q2` (bonne réponse) ; gabarits 1, 2 |
| es.qr-inverse | produits et réactifs inversés (es.qr-produits-reactifs-inverses, ab.qr-inverse) | items ; bible | `sav-qr`, `qr-ou-k`, `volumes`, `redox-qr`, `bac-2a`, `q2` |
| es.ox-red-inversees | oxydé et réduit inversés (es.oxydation-reduction-inversees) | items ; bible | `redox-qui` (deux leurres) |
| es.reactivite-metal | un métal a une réactivité fixe qui décide seule du sens | items | `bac` |
| es.sens-symetrique | les deux sens sont spontanés à la fois | items | gabarit 3 (plus de leurre dans la leçon : voir §12) |
| es.equilibre-arret | à Q_r = K, plus rien ne se passe (es.equilibre-egale-arret-total) | items ; tnt.B-3 | `egal-k` ; gabarit 6 |
| es.critere-limite-redox | le critère ne vaut que pour l'acido-basique | items | `redox-sens` |
| es.pas-de-critere-predictif | le sens ne se prédit pas, il s'observe | items | **pas de leurre** (une option « on ne peut pas savoir » frôle A6) ; `question` pose la question, `retour` y répond ; gabarit 6 |
| tnt.B-1 | toute réaction finit par consommer ses réactifs (tout se transforme) | première leçon | `qr-glisse` |
| tnt.B-5 | le sens est une propriété fixe de la réaction | première leçon | `berthollet` (principal), `sous-k-pari`, `retour-transfert` |
| tnt.B-6 | c'est l'espèce ajoutée qui impose le sens (forme complète, renvoyée ici par les deux plans précédents) | première leçon ; acides-bases §0 bis | `ajout` (principal) ; gabarit 5 |
| mc.k-depend | K dépend du mélange (mc.k-depend-etat-initial) | acides-bases | `qr-ou-k` ; gabarit 5 |
| mc.une-reaction-domine | une seule des deux réactions continue | acides-bases | gabarit 6 |
| ab.qr-carre-oublie | un seul facteur de chaque côté | acides-bases | `qr-route` |
| AB-BASE-7, ab.k-egal-delta-pk | K renversé ; K pris pour l'écart des pK_A | acides-bases | `sav-test` ; gabarit 4 |
| +0 | la réaction va toujours dans le sens direct, celui de l'écriture | commande ; réflexe d'écriture | `melange-pari` (principal) |
| +1 | Q_r écrit « bases sur acides » (le rapport de prédominance d'un couple, étendu aux deux) | ajoutée : acides-bases `rapport` vient juste avant | `sav-qr` |
| +2 | un sens contraire prouverait une équation fausse | ajoutée : pari d'histoire | `berthollet` |
| +3 | une concentration oubliée dans le calcul | ajoutée : calcul | `qri-calc`, `ni-final` |
| +6 | Q_r,i d'un mélange calculé avec les concentrations des flacons, avant mélange | ajoutée : `2.3.1.1` « dans un état donné » | `volumes` ; gabarit 2 |
| +7 | l'équilibre partage moitié-moitié (tnt, `hcl-zoom`) | première leçon | `qr-glisse`, `ni-final` |
| +8 | un ajout « compense » : raisonner sur les quantités sans calculer Q_r,i | ajoutée : sert `ajout` | `ajout`, `retour-transfert` ; gabarit 5 |
| +9 | le sens se lit sur K seul, ou chaque nombre face à 1 | ajoutée : 2012 N (K = 5·10³⁶) ; items (confond-qr-et-k, « K seul renseigne ») | `critere`, `bac`, `q1`, `q3` ; nommée par `retour`, réfutée par `retour-transfert` |
| +10, +10b | puissances mal simplifiées (0,65²/0,65³ lu 0,65/0,65, ou 0,65) | ajoutée : 2017 N | `bac-2b` |
| +11 | équilibre = quantités ou concentrations égales | ajoutée : 2017 N (deux concentrations égales), énigme | `melange-pari`, `bac-2c` |
| +13 | à l'équilibre, les molécules ne se rencontrent plus | ajoutée : leurre compatible avec des quantités fixes (`egal-k`) | `egal-k` |

**Retirées** (§12) : +4 et +5 (lecture de l'échelle logarithmique : outil de la leçon, non demandé au bac) ; +12
(Q_r,éq pris pour Q_r,i : `q2` vise désormais les exposants).

**Laissées aux piles (C8)**, conceptions de `items.yaml` hors de ce cadre (§1.3) : es.spontane-egale-chaleur,
es.oxydoreduction-egale-pile, es.fil-jonction-confondus ; **au chapitre de cinétique et aux piles** :
es.demi-equation-isolee, es.electrons-non-equilibres.

**Pari → conception que sa révélation réfute** (B5, une par pari) : `berthollet` → tnt.B-5 ; `melange-pari` → +0 ;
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
sens d'évolution spontané du système constituant la pile. » (accord du sujet, gardé)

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
es.seuil-un, que 2012 tendait autrement (Q_r,i = 1). La copie imaginée de `q2` reprend sa question 1.

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Troisième sujet vérifié, gardé pour `q1` et le
gabarit 7 : 2011 R, Chimie, Partie II « Etude de la pile Nickel-Zinc », question 1 (0,5 pt)
(`docs/sujets/_incoming/pc-2011-r.md`, bloc 2) : « Préciser, en calculant le quotient de réaction Qr_i à l'état
initial, le sens spontané d'évolution du système constituant la pile. » ; K = 10¹⁸ ; [Ni²⁺_(aq)]_i =
[Zn²⁺_(aq)]_i = 10⁻² mol.L⁻¹, chacune dans son compartiment (V = 150 mL). **Les concentrations de `redox-sens`
(1,0 × 10⁻² et 1,0 × 10⁻³ dans un seul bécher) ne sont pas celles du sujet** : seul K = 10¹⁸ en vient, et la scène le
dit. 2020 N (pile argent-chrome, `piles.md`) ne pose pas le critère : non utilisé ici. Les sujets SVT R 2026 cités
par la bible (K = 6,8·10²⁸) ne sont pas transcrits : ils ne servent pas. Les trois sujets sont de la filière PC
(§1.4).

---

## 8. Les exercices générés (`components/pilote/exercices/evolution-spontanee.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée ; chaque piège porte `fb` et `erreur` (id du §6) ; chaque
question porte `sujet`. **Capacités** : `pc-pc` et `pc-sm` `2.3.1.1`, `2.3.1.2` ; `pc-svt` `2.3.6.1`, `2.3.6.2` ;
aucun gabarit filtré par filière ; un prérequis réinvesti se déclare avec la paire d'ids PC, SM | SVT (§1.2), jamais
sous `2.3.1.*`. **Niveaux** : `niveau` du modèle (1 application, 2 entraînement, 3 niveau bac) et niveau du cadre
(R ressources, E démarche expérimentale, P problème ; `docs/bible/00-reussir-le-bac.md` §4). **Aucun gabarit E
dans ce chapitre** (le gabarit 2 est reclassé R, §12) ; poids de tirage R / P, ceux de RLC sans la part E, ramenés à
100 : PC 59 / 41 ; SM 53 / 47 ; SVT 71 / 29.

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
  rappelle pas Q_r,i ; ses options sont nues (« le sens direct (1) », « le sens inverse (2) », « aucun des deux »).
- **Options de même forme, aucune composante majoritaire chez la bonne réponse** (§3.5).

| # | id | Niveau | Tirage et paramètres | Réponse, tolérance | Pièges (calcul) | Capacités |
|---|---|---|---|---|---|---|
| 1 | `es-qr` | 1 · R | une équation : deux couples acide/base de la liste, ou une oxydoréduction des sujets (2012, 2011, 2017 ; 2020 Ag⁺/Cr, équation déduite, §9.3 point 9) ; concentrations dans {1,0 ; 2,0 ; 5,0} × 10⁻³ à 10⁻¹ mol·L⁻¹ | QCM : l'expression parmi quatre ; nombre : Q_r,i = Π[produits]^ν / Π[réactifs]^ν, `rel 0.03` | renversé 1/Q (es.qr-inverse) ; solides écrits (es.solide-dans-qr, QCM) ; exposants oubliés Π[ ] sans ν (es.exposants-oublies) ; coefficient en facteur ν·[X] (ab.coef-facteur) | `2.3.1.1` |
| 2 | `es-melange` | 2 · R (reclassé, était E) | (a) quatre flacons acido-basiques, V_i ∈ {4,0 ; 5,0 ; 10 ; 20 ; 50} mL, au moins deux volumes différents, C_i tirées ; (b) forme 2017 dans un seul bécher : lame d'aluminium, V₁ de Cu²⁺ à C₁, V₂ de Al³⁺ à C₂ (transfert direct dans un mélange, §1.3) | n_i = C_i·V_i ; (a) Q = n₃n₄/(n₁n₂) ; (b) Q = (C₂V₂/V_T)² / (C₁V₁/V_T)³ = (C₂V₂)²·V_T/(C₁V₁)³, `rel 0.03` | concentrations des flacons (+6) : (a) C₃C₄/(C₁C₂), (b) C₂²/C₁³ ; (b) V_T oublié, quantités en mol à la place des concentrations : n₂²/n₁³ (+6) ; renversé | `2.3.1.1` |
| 3 | `es-sens` | 1 · R | K d'un sujet ou K = 10^(ΔpK_A) ; Q_r,i donné ou calculé ; **une fois sur deux, Q_r,i entre 1 et K** ; une fois sur six, Q_r,i = K exact (construit) | QCM sens ; QCM « au cours du temps, Q_r… » (augmente jusqu'à K, diminue jusqu'à K, reste égal) | seuil 1 (es.seuil-un) ; inversion (es.critere-inverse) ; « Q_r,i ≠ K, donnée fausse » (es.confond-qr-et-k) ; « les deux sens » (es.sens-symetrique) ; « jusqu'à 1 » (es.seuil-un) | `2.3.1.2` |
| 4 | `es-couples` | 2 · R | deux couples de la liste, l'acide de l'un et la base de l'autre ; quatre quantités tirées | nombre : K = 10^(pK_A(couple de la base) − pK_A(couple de l'acide)), `rel 0.03` ; nombre : Q_r,i ; QCM sens ; QCM « quelle espèce se forme » | K renversé 1/K (AB-BASE-7) ; K = écart des pK_A (ab.k-egal-delta-pk) ; seuil 1 ; espèces formées échangées (tnt.B-5) | `2.3.1.1`, `2.3.1.2` ; prérequis réinvesti (K de deux couples) : `2.2.3.7` pour `pc-pc` et `pc-sm`, `2.2.5.7` pour `pc-svt` (décision §10 n° 7) |
| 5 | `es-ajout` | 2 · P | un mélange initial ou à l'équilibre (quantités finales calculées) ; une opération tirée : ajout de n d'un réactif ou d'un produit (n tel que le sens change une fois sur deux), ou dilution × 10 (2/2 : Q inchangé ; forme 2017 en un bécher : Q × 10) | nombre : nouveau Q_r, `rel 0.03` ; QCM sens (options de la forme de `ajout` : « sens … : Q_r,i … ») | « on a ajouté un réactif, donc sens direct » (tnt.B-6) ; « l'ajout compense » (+8) ; K qui suit le mélange (mc.k-depend) ; Q_r non recalculé (es.confond-qr-et-k) | `2.3.1.1`, `2.3.1.2` |
| 6 | `es-echelle` | 1 · R | K et Q_r,i placés sur un axe en puissances de 10 (figure SVG, une graduation par décade, étiquettes lisibles à 390 px) ; questions tirées : sens du déplacement du point de Q_r, où il s'arrête, ce qui se passe à Q_r = K, ce que dit le critère de la durée, peut-on prévoir avant d'observer. **Aucun décompte de graduations** (outil de la leçon, non demandé au bac) | QCM | arrêt à l'équilibre (es.equilibre-arret) ; une seule réaction continue (mc.une-reaction-domine) ; durée (es.spontane-instantane) ; « ne se prédit pas » (es.pas-de-critere-predictif) ; « s'arrête à 1 » (es.seuil-un) | `2.3.1.2` (sens, arrêt) ; questions d'équilibre : prérequis `2.2.1.6`, `2.2.2.2` \| `2.2.4.2` ; question de durée : prérequis `2.1.1.2`, `2.1.2.*` |
| 7 | `es-bac` | 3 · P | formes 2012 N q1, 2011 R q1, 2017 N q1-q2 (filière PC, mention à l'écran) ; valeurs imprimées une fois sur trois, sinon concentrations des deux compartiments tirées dans {10⁻³ … 1} mol·L⁻¹ (les deux ions présents) | QCM premier geste ; QCM expression ; nombre Q_r,i, `rel 0.03` ; QCM sens ; QCM espèce oxydée | K seul (+9) ; métal plus réactif (es.reactivite-metal) ; exposants (es.exposants-oublies) ; puissances (+10) ; Q_r,i = 1 lu « équilibre » et Q_r,i > 1 lu « inverse » (es.seuil-un) ; concentrations égales lues « équilibre » (+11) ; oxydé et réduit inversés (es.ox-red-inversees) | `2.3.1.1`, `2.3.1.2` |

Aucun gabarit ne pose le schéma conventionnel, la durée de fonctionnement, Q = I·Δt, une électrolyse ni le taux
d'avancement final (§1.3). Renvois de `fin` (B7) : Q_r mal construit, solides, exposants → 1 ; mélange de solutions
→ 2 ; seuil 1, critère inversé, Q_r ≠ K → 3 ; K de deux couples → 4 ; espèce ajoutée, dilution → 5 ; équilibre, durée
→ 6 ; sujet complet → 7.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

**K de la leçon** : K = 10^(−4,8)/10^(−4,2) = 10^(−0,6) = 0,25119 (affiché 0,25) ; √K = 10^(−0,3) = 0,50119.
`sav-test` : 0,25 ; leurres 10^0,6 = 3,98 (4,0) et 4,8 − 4,2 = 0,60.

**Énigme** (1,0 mmol de chaque, 100 mL ; sens 2, y = quantité de CH₃COO⁻ consommée) :
(1 − y)²/(1 + y)² = K, d'où (1 − y)/(1 + y) = √K et y = (1 − √K)/(1 + √K) = 0,49881/1,50119 = 0,3323 mmol ; finales
1,3323 et 0,6677 mmol (1,33 et 0,67) ; contrôle 0,6677²/1,3323² = 0,4458/1,7750 = 0,2512 = K. `qri-calc` : 1,0 ;
leurres 0,25 et 1,0 × 10⁻². `qr-glisse` : le curseur s'arrête à 0,2512 (log(1/0,25119) = 0,600 décade, affiché
seulement dans l'`apres`).

**`qr-route`** (y = 0,20 mmol, soit x = 0,20/0,3323 = 0,602 ; le code pose x depuis y) : CH₃COOH et C₆H₅COO⁻ 1,20,
CH₃COO⁻ et C₆H₅COOH 0,80 mmol ; concentrations 1,2 × 10⁻² et 8,0 × 10⁻³ mol·L⁻¹ ; Q_r = (0,80/1,20)² = 0,4444
(0,44) ; leurres 0,80/1,20 = 0,667 (0,67) et K = 0,25. Écarts : 0,44 contre 0,25 (× 1,8), 0,44 contre 0,67 (× 1,5).
L'état est bien traversé (0,20 < 0,3323). Q_r = 0,44 est au-dessus de K : en route, sans verdict à donner.

**Second mélange** (`mel:'S'`, CH₃COO⁻ 0,10 mmol, le reste 1,0) : Q_r,i = 0,10 ; sens 1, x tel que
(0,1 + x)(1 + x) = K(1 − x)² ⇔ 0,74881x² + 1,60238x − 0,15119 = 0 ⇒ x = 0,0905 mmol ; finales CH₃COO⁻ 0,19,
C₆H₅COOH 1,09, CH₃COOH et C₆H₅COO⁻ 0,91 mmol ; contrôle 0,1905 × 1,0905/0,9095² = 0,2511.

**`critere`** : K = 10^(9,2 − 4,8) = 10^4,4 = 2,51 × 10⁴ (acides-bases `deux-couples`) ; 50 < K.
**`qr-ou-k`** : Q_r,i passe de 1,0 à 2,0, K reste 0,25 ; options littérales (« double », « reste », « est divisé par
2 ») avec les seules valeurs déjà à l'écran (1,0 et 0,25) ; chaque composante une seule fois.
**Curseur** : Q_r,i = n(CH₃COO⁻)/1,0 mmol ∈ {0,050 ; 0,10 ; 0,50 ; 1,0 ; 2,0} ; K/0,10 = 2,51 ; 0,50/K = 1,99.

**`ajout`** (`mel:'A'`, CH₃COOH 2,0, le reste 1,0) : Q_r,i = 1 × 1/(2 × 1) = 0,50 > K ; sens 2, y tel que
(1 − y)² = K(2 + y)(1 + y) ⇔ 0,74881y² − 2,75357y + 0,49762 = 0 ⇒ y = 0,1906 mmol ; finales CH₃COOH 2,19,
C₆H₅COO⁻ 1,19, CH₃COO⁻ et C₆H₅COOH 0,81 ; contrôle 0,8094²/(2,1906 × 1,1906) = 0,2512. Quantité d'acide éthanoïque
qui amènerait Q_r,i sur K (fb 3) : 1/n = 0,25119 ⇒ n = 3,98 mmol (« environ 4,0 mmol au total »).
**`rappel`** (`mel:'P'`, CH₃COO⁻ 5,0, le reste 1,0) : Q_r,i = 5,0 > K (facteur 19,9) ; valeur jamais affichée avant
(valeurs vues : 1,0 ; 0,44 ; 0,25 ; 0,10 ; 2,0 ; crans 0,050 à 2,0 ; 0,50 ; 0,125 ; 50). Sens 2 : l'acide benzoïque
diminue, aucune limite de solubilité en jeu ; barres cachées. **`volumes`** : n = 0,25 ; 0,20 ; 0,050 ; 0,040 mmol ;
Q = (0,050 × 0,040)/(0,25 × 0,20) = 0,040 ; leurres 1,0 (C égales) et 25 ; 0,040 < K (facteur 6,3).

**Oxydoréduction** (`mel:'R'`, mélange construit, K = 10¹⁸ du sujet 2011 R) : Q_r,i = 1,0 × 10⁻²/1,0 × 10⁻³ = 10 ;
log K − log Q = 17 décades. Pratiquement tout Ni²⁺ réagit : [Zn²⁺]_éq = 1,0 × 10⁻² + 1,0 × 10⁻³ = 1,1 × 10⁻² ;
[Ni²⁺]_éq = 1,1 × 10⁻²/10¹⁸ = 1,1 × 10⁻²⁰ mol·L⁻¹ ; leurres 1/K = 1,0 × 10⁻¹⁸ et 1,0 × 10⁻³/2 = 5,0 × 10⁻⁴. Barre
Ni²⁺ initiale : 10 % de la barre Zn²⁺, visible à `redox-sens` ; barres cachées du `reveal` de `redox-sens` à
l'`apres` de `ni-final` (une barre presque nulle écarterait à l'œil le leurre 5,0 × 10⁻⁴).

**`retour-transfert`** — finitions du 8 décembre : C₆H₅COO⁻ passe à 10 mmol, pour que Q_r,i = 1/10 = 0,10 s'écrive avec deux chiffres comme les autres quotients ; à l'équilibre x = 0,303 mmol, C₆H₅COOH et CH₃COO⁻ 1,30, CH₃COOH 0,70, C₆H₅COO⁻ 9,70 mmol (acide benzoïque 1,30 × 10⁻² mol·L⁻¹ ≤ 1,5 × 10⁻²). Le calcul d'origine, pour mémoire : (`mel:'T'`, C₆H₅COO⁻ 8,0, le reste 1,0) : Q_r,i = 1/8 = 0,125 < K ; sens 1, (1 + x)² =
K(1 − x)(8 − x) ⇔ 0,74881x² + 4,26071x − 1,00952 = 0 ⇒ x = 0,2278 mmol ; finales C₆H₅COOH et CH₃COO⁻ 1,23,
CH₃COOH 0,77, C₆H₅COO⁻ 7,77 mmol ; acide benzoïque 1,23 × 10⁻² mol·L⁻¹ (≤ 1,5 × 10⁻²) ; contrôle 1,2278²/(0,7722
× 7,7722) = 1,5075/6,0017 = 0,2512.

**Acide benzoïque, maximum de la leçon** : 1,23 × 10⁻² mol·L⁻¹ (`retour-transfert`) ; 1,09 × 10⁻² (`sous-k-pari`) ;
1,0 × 10⁻² (états initiaux) ; au curseur, cran 0,050 mmol : 0,74881x² + 1,55238x − 0,20119 = 0 ⇒ x = 0,122 mmol,
1,12 × 10⁻² mol·L⁻¹.

**Sujets** : 2012 : Q_r,i = 10⁻²/10⁻² = 1 ; K = 5·10³⁶ ; log K = 36,7. 2017 : Q_r,i = 0,65²/0,65³ = 1/0,65 = 1,538
(1,5) ; leurres 1,0 et 0,65 ; K = 10²⁰⁰ ; `q2` : la copie trouve 1 au lieu de 1,5. 2011 : Q_r,i = 1 < 10¹⁸. **Aucun
leurre ne coïncide avec une réponse ni avec un autre leurre de la même étape** (écart minimal : `bac-2b`, 0,65
contre 1,5 ; `qr-route`, 0,44 contre 0,67).

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `berthollet`, `retour` (enrichissement) | **Affiché** : pendant l'expédition d'Égypte de Bonaparte, Berthollet trouve du carbonate de sodium sur les rives du lac Natron ; il y voit le produit de la réaction inverse de Na₂CO₃ + CaCl₂ → 2 NaCl + CaCO₃ ; il en conclut que l'état final d'une réaction est un équilibre entre deux réactions opposées. **Non affiché** : la raison de l'inversion au bord du lac (excès de sel, calcaire du sol), l'année, toute valeur, et toute affirmation sur l'origine géologique du natron (le fb de l'option « une autre réaction » ne la dit ni vraie ni fausse) | [Wikipédia, Law of mass action](https://en.wikipedia.org/wiki/Law_of_mass_action), note 5, qui cite Berthollet, *Essai de statique chimique*, Paris, Firmin Didot, 1803, p. 404-407 (lu le 2026-12-06) ; [Wikipédia, Claude Louis Berthollet](https://en.wikipedia.org/wiki/Claude_Louis_Berthollet) (« went with Napoleon to Egypt » ; « one of the first chemists to recognize the characteristics of a reverse reaction », d'après Britannica) | [S] : source primaire non lue ; **ne s'affiche que si elle est lue** (B9, décision §10 n° 3) |
| 2. fiche de mot `critere` (sans pari) | Guldberg et Waage, 1864, partent des idées de Berthollet sur les réactions réversibles | même page, section History | [S] |
| 3. aucune | | | |

[V] (source primaire lue) : aucun. La bible C7 range Berthollet en C3 avec le seul fait « défend la réversibilité » ;
`02-comprendre-en-profondeur.md` (l. 538, 612) notait « le récit classique du natron … n'a pas été confirmé ici » :
la note 5 de la page *Law of mass action* le confirme au niveau secondaire, rien de plus.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Berthollet** : le texte de 1803 (p. 404-407) n'a pas été lu ; la date de l'observation (expédition 1798-1801,
   d'après la bible [V] mais pas relue sur la page) ; la raison de l'inversion au bord du lac. Le pari et le retour
   ne s'appuient que sur « il y voit le produit de la réaction inverse ». Sans lecture de la source primaire avant
   l'écriture, l'étape `berthollet` sort de la leçon (§10 n° 3).
2. **Solubilité de l'acide benzoïque** dans l'eau à 25 °C (de mémoire : environ 3 g·L⁻¹, soit 2,5 à 3 × 10⁻²
   mol·L⁻¹) : non sourcée dans le dépôt. Le garde-fou de 1,5 × 10⁻² mol·L⁻¹ est une précaution.
3. **L'état initial « avant toute évolution »** d'un mélange acido-basique, et l'instant intermédiaire de
   `qr-route` : des idéalisations (la réaction est rapide) ; même statut que « à l'instant de la dilution »
   d'acides-bases (§8.2 point 5). La note de scène dit « quantités calculées à partir de K ».
4. **Sels entièrement dissociés** (benzoate et éthanoate de sodium) et activités négligées : hypothèse des sujets,
   non écrite.
5. **pK_A de l'acide éthanoïque** : 4,8 (2012 N, affiché par acides-bases), 4,75 (2021 N, dosage), 4,79 (2023 N) ;
   la leçon prend 4,8 pour retrouver le K ≈ 0,25 de `k-proches`, et dit à l'écran que les deux pK_A viennent de deux
   sujets (avec 4,75, K = 10^(−0,55) ≈ 0,28 ; le sens d'aucun mélange de la leçon ne change, garde-fou du §3.5).
6. **Les sujets 2011 R et 2017 N** sont rangés dans `docs/sujets/_incoming/` avec la mention « vérifié — clearé pour
   conversion » ; ils ne sont pas encore reportés dans `docs/sujets/pc/evolution-spontanee.md` ni `piles.md`. À
   confirmer qu'on peut les citer d'ici.
7. **La vitesse de Zn + Ni²⁺** : inconnue ; `vitesse` n'affirme rien d'autre que « le critère ne la prévoit pas ».
8. **Barème de « Préciser le sens »** : ce qu'il faut écrire pour les 0,5 pt (le sens seul, ou aussi les espèces
   consommées) n'est pas sourcé ; la rédaction de `bac-ed` porte le mot « indicatif » pour la dernière ligne.
9. **L'équation 3 Ag⁺ + Cr ⇄ 3 Ag + Cr³⁺** du sujet 2020 (gabarit 1) est déduite (acides-bases §8.2 point 9).
10. **Les constantes de l'ancienne leçon** (Zn/Cu 1,8·10³⁷ « à une autre température », Sn/Pb 2,5, Cu/Ag 4,0·10¹⁵,
    Fe/Ag 10⁴²) : sans source dans le dépôt ; aucune n'est reprise. Une réaction d'oxydoréduction à K modéré (Sn/Pb)
    donnerait une énigme métallique ; il faudrait d'abord une source.
11. **Réserve SVT** [NC] (§1.4) ; aucun sujet SM ni SVT de ce chapitre transcrit : la forme des questions dans ces
    filières n'est pas confirmée.
12. **Id de la conception tnt.B-1** (`qr-glisse`) : repris du tableau B5 de `transformations-non-totales.md`
    (« toute réaction finit par consommer ses réactifs ») ; à confirmer dans le registre de `graphe-transversal.ts`.

---

## 10. Décisions à trancher (propriétaire ou relecteur)

1. **`echelle`, copie adaptée de `axe`** (axe en log Q, marque K, curseur Q_r, domaines, barres à la place de la
   distribution) : copie adaptée, comme `couple` dans RLC, ou type nouveau ? Le plan la compte comme adaptée.
2. **L'énigme acido-basique, aux quantités calculées**, plutôt que la lame de zinc de la bible : aucune scène ne
   dessine une lame dans une solution, et aucune oxydoréduction à K modéré n'a de source (§9.3 point 10). Avec K =
   5·10³⁶, le sens d'un mélange zinc-cuivre ne se retourne jamais : l'énigme ne surprendrait personne.
3. **Berthollet** ([S], enrichissement) : **proposition** : le garder seulement si le texte de 1803 est lu avant
   l'écriture (B9) ; sinon l'étape sort, la leçon passe à 31 étapes (rappel 16ᵉ sur 31, 52 %), tnt.B-5 garde ses
   leurres de `sous-k-pari` et `retour-transfert` sans pari propre. Un pari « sans nom propre » sur la même
   réaction n'est pas proposé : la réversibilité de Na₂CO₃ + CaCl₂ au bord d'un lac resterait un fait non sourcé.
4. **Les sujets 2011 R et 2017 N de `_incoming/`** comme second exemple et copies imaginées (§9.3 point 6).
5. **`redox-qui`** (oxydé, réduit) : prérequis de cinétique, mais conception de la fiche C7 ; le garder ici ou le
   laisser aux piles (la fiche C7 perdrait alors un leurre) ?
6. **`ni-final`** : calcul d'une concentration d'équilibre depuis Q_r,éq = K, prérequis réinvesti (`2.2.2.3`,
   `2.2.2.4` | `2.2.4.3`, `2.2.4.4`), qu'aucun sujet transcrit de ce chapitre ne demande. Le garder comme
   illustration de « Q_r tend vers K », ou le réduire à la lecture qualitative « il ne reste pratiquement plus
   d'ions Ni²⁺ » (une option par ordre de grandeur, sans calcul) ?
7. **Gabarit 4** : le calcul de K depuis deux pK_A est un prérequis (`2.2.3.7` | `2.2.5.7`, acides-bases) ; le
   déclarer dans `capacites` ou seulement dans `erreurs` ? (B7 : aucune capacité que la leçon n'enseigne pas.)
8. **Route et fichiers** : `/pilote/evolution-spontanee`, `evolution-spontanee-*.js`, contenu
   `content/pc/evolution-spontanee/`.
9. **Unités** : barres en mmol, Q_r en concentrations ; ou tout en concentrations (barres en mol·L⁻¹) ?
10. **es.pas-de-critere-predictif** sans leurre propre (A6) : le laisser au gabarit 6, ou une 33ᵉ étape ?
11. **Sujets PC servis en SM et SVT** avec la mention « sujet de la filière PC » (§1.4) : d'accord, en attendant un
    sujet SM ou SVT transcrit ?

**Tranché par la séance principale le 2026-12-06** (décisions déléguées par le propriétaire, qui peut les
reprendre avant l'écriture ; l'auteur de la leçon les suit telles quelles) :
1 : `echelle` est une copie adaptée de `axe`, pas un type nouveau. 2 : l'énigme acido-basique. 3 : **l'étape
Berthollet sort** tant que le texte de 1803 n'a pas été lu (aucun fait « à vérifier » à l'écran) : 31 étapes.
4 : les sujets 2011 R et 2017 N servent ; leur report dans `docs/sujets/pc/` est à faire avant la mise en ligne.
5 : `redox-qui` reste ici. 6 : `ni-final` se réduit à la lecture qualitative, sans calcul. 7 : le calcul de K
depuis deux pK_A ne se déclare que dans `erreurs`. 8 : route et fichiers comme proposés. 9 : barres en mmol,
Q_r en concentrations. 10 : pas de 33ᵉ étape. 11 : d'accord, avec la mention de la filière.

---

## 11. Ce que les relectures des plans précédents ont appris, et où ce plan l'applique

D'après `rlc-libre.md` §12, `transformations-non-totales.md` §0 et `acides-bases.md` §3.4 :
- **Une réponse lisible avant le pari** : curseur caché dans `qr-route`, `ajout`, `retour-transfert`, `rappel`,
  `redox-sens` (sa place donnerait le verdict) ; barres cachées de `redox-sens` à `ni-final` ; Q_r,éq = K retiré de
  `sav-qr` (il donnait `qr-glisse`) ; domaines cachés jusqu'à l'`apres` de `critere` ; titres « Un second mélange »
  et « Au bord du lac Natron » ; `sav-qr` ne dit pas « produits en haut » ; `bac-2c` ne redonne pas la valeur trouvée
  à `bac-2b`.
- **Un leurre contredit par l'écran** : `egal-k` n'a ni « il ne reste plus de réactif » (les barres montrent 1,33
  mmol) ni « un seul sens continue » (le texte dit que les quantités ne bougent plus) ; `qr-ou-k` passe avant
  `curseur`, qui sinon montrerait déjà K immobile.
- **Options de même forme** : nues dans `berthollet`, `melange-pari`, `sous-k-pari`, `critere`, `retour-transfert`,
  `redox-sens`, `vitesse`, `bac`, `bac-2c` ; toutes sur le même gabarit « sens : Q_r,i … » dans `ajout` ; aucune
  question oui ou non ; aucune bonne réponse qui reprend la phrase forte de l'étape d'avant.
- **Une bonne réponse qu'on ne trouve pas en croisant les options** (`qr-ou-k`, `redox-qui`, §3.5).
- **Un leurre principal par pari** (§6, fin), et un leurre par conception réelle et nommée ; dans une copie
  fautive, pas de leurre « aucune erreur ».
- **Des nombres recalculés et des coïncidences cherchées** (§9.1) ; aucun mélange au bord de K (§3.5).
- **Une constante sans source n'entre pas** : les K de l'ancienne leçon restent dehors (§9.3 point 10).
- **Le périmètre justifié par le cadre** : piles et électrolyse nommées « la suite du sujet », sans exercice (§1.3) ;
  un prérequis réinvesti se déclare avec ses ids PC, SM | SVT, jamais sous la capacité du chapitre.

---

## 12. Critiques traitées (relectures « pédagogie » et « fidélité », 2026-12-06)

**Ce qui a changé.**
- *Paris tranchés d'avance* : `berthollet` passe avant `melange-pari`, sous le titre « Au bord du lac Natron », avec
  trois options nues de même forme ; son fb ne dit pas fausse l'option « une autre réaction ». `ajout` : trois
  options « sens : Q_r,i … » qui exigent le calcul 1,0 → 0,50 ; le leurre « un réactif » passe dans le texte ; le
  `fort` de `curseur` devient « Le mélange déplace Q_r,i ; K ne bouge pas ». `sous-k-pari` : options nues, le leurre
  « descend vers 0 » devient « descend, comme dans l'énigme ».
- *Réponses trouvées en croisant les options* : `qr-ou-k` et `redox-qui` réécrits, aucune composante majoritaire
  juste ; le texte de `redox-qui` ne dit plus « devient un ion Zn²⁺ ».
- *Figure-clé* : `qr-glisse` (étape 7) demande où s'arrête le point de Q_r, avant tout calcul de Q_r final ; le
  décompte des graduations passe dans l'`apres`, marqué « outil de la leçon », et sort du gabarit 6 (+4 et +5
  retirés). `qr-final` est remplacée par `qr-route` (Q_r à un instant intermédiaire, curseur caché), car après la
  révélation de `qr-glisse` le curseur posé sur K aurait donné 0,25. « Q_r,éq = K » sort de `sav-qr`.
- *Énigme* : fb 2 de `melange-pari` nomme +11, fb 3 ne valide rien, `retour` nomme le cas « K < 1, donc ça
  recule » (+9) et `retour-transfert` le réfute ; l'`apres` définit sens direct (1) et sens inverse (2).
- *Retour* : `retour` et `retour-transfert` avancent juste après `ajout` (partie 5) ; le rappel passe de la 15ᵉ à la
  17ᵉ étape (53 %, toujours dans A8).
- *Formes et leurres* : équation de `critere` avec (aq) et 1/2 ; options nues et uniformes dans `critere`,
  `redox-sens`, `bac-2c` (« aucun des deux »), `retour-transfert`, `bac`, `vitesse` (tige « Sur la durée… », deux
  leurres de même sens, ceux de C7) ; leurre à quatre espèces dans `sav-qr` ; leurre de `egal-k` compatible avec
  des quantités fixes (+13) ; `rappel` à Q_r,i = 5,0, jamais vu ; barres Ni²⁺ cachées du `reveal` de `redox-sens`
  jusqu'à l'`apres` de `ni-final` (la critique ne visait que `ni-final`, mais la barre tombait déjà à
  `redox-sens`) ; `q1` à `q3` sans leurre « aucune », copies dites « imaginées », `q2` vise les exposants de 2017 ;
  indice de `volumes` sur les 54 mL ; concentrations en notation normalisée.
- *Fidélité au cadre* : paires d'ids PC, SM | SVT pour tous les prérequis (§1.2, §1.4, `sav-test`, `sav-qr`,
  `qr-glisse`, gabarit 4, décision 7) ; §1.3 réécrit sur le transfert direct dans un mélange ; `redox-sens` sous-titré
  « mélange construit, avec le K du sujet 2011 R » ; `ni-final`, `egal-k` et `vitesse` déclarés comme prérequis
  réinvestis, hors de `2.3.1.*` ; piège τ retiré du gabarit 5 ; `2.4.1.7` | `2.4.8.8` ; gabarit 2 reclassé R (aucun
  contenu E dans ce chapitre, poids R / P recalculés) ; mention « sujet de la filière PC » ; pK_A de deux sujets dits
  à l'écran ; accord « spontané » des citations gardé.

**Ce que je n'ai pas suivi, et pourquoi.**
- *`qr-glisse` en pari* : posé en **question** (une `ok`), pas en pari. La figure-clé porte déjà trois paris (le
  plafond de 1 à 3), et la réponse se tire d'un fait de la leçon précédente (Q_r,éq = K), que l'écran ne redit plus.
- *« comparer à 1 (es.seuil-un) mène à la bonne réponse de `melange-pari` »* : avec Q_r,i = 1, le seuil 1 mène à
  « rien ne change » (option 2), pas à l'option 3 ; `retour` ne nomme donc que +9.
- *Options justifiées proposées pour `critere` (« aucun : Q_r,i et K sont tous deux au-dessus de 1 ») et `redox-sens`
  (« le critère ne s'applique pas ici ») et `ajout`* : la même critique demande ailleurs des options toutes nues ou
  toutes justifiées. Pour `critere` et `redox-sens`, j'ai gardé des options nues (« aucun des deux ») et mis la raison
  dans le fb ; pour `ajout`, toutes justifiées sur un même gabarit, comme demandé.
- *Un pari Berthollet « sans nom propre »* (piste de la critique) : non retenu, parce que le fait chimique resterait
  non sourcé ; la décision n° 3 propose de garder l'étape seulement si la source primaire est lue, sinon de la
  retirer.
- *Garder des questions de graduations « marquées » dans le gabarit 6* : retirées plutôt que marquées, puisqu'un
  gabarit tiré au poids des niveaux du bac les présenterait quand même comme matière d'examen.
- *Retirer la ligne de l'énigme dans la dérivation de `critere`* : non retenu ; j'ai pris l'autre branche de
  l'alternative (avancer `retour`), car la dérivation a besoin de ses deux cas.
- *Réduire `ni-final` à une lecture qualitative* : laissé à la décision n° 6, avec l'étiquette corrigée.
- Non vérifié par moi : la solubilité de l'acide benzoïque, le texte de Berthollet de 1803 et l'id exact de tnt.B-1
  dans le registre (§9.3, points 2, 1 et 12).
