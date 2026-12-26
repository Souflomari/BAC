# Arithmétique 2 : nombres premiers et théorème de Fermat (`arithmetique-fermat`, maths, SM-A et SM-B)

> **Statut : plan révisé le 25 décembre 2026** après deux critiques neuves (pédagogie, fidélité au bac) et une seconde lecture
> des scans. Ce qui a changé et pourquoi : §9. Leçon 2 sur 2 de l'arithmétique, après
> [`arithmetique-bezout.md`](arithmetique-bezout.md), dont le §0 donne la raison de la coupe.
> Les textes complets sont dans `arithmetique-fermat-moteur.js` ; les réponses et la place de chaque question sont arrêtées ici.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [DÉDUIT] notre lecture.
> Les calculs sont refaits par le code (`arithmetique-fermat-outils.js` refuse de se charger si l'un d'eux est faux).

**46 étapes**, « Vérifie » en 26ᵉ (57 %). Dix réponses saisies, une réponse rédigée sur papier. Neuf gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, `maths-sm.yaml`, p. 4) | Étapes | Gabarits |
|---|---|---|
| `sm 2.1.1` « Utiliser la décomposition en produit de facteurs premiers dans la détermination du plus petit multiple commun et du plus grand diviseur commun de deux ou plusieurs entiers. » | `pgcd`, `ppcm` | G2 |
| `sm 2.1.2` « Utiliser la décomposition en produit de facteurs premiers dans la détermination des diviseurs d'un entier. » | `decomposer`, `diviseur`, `compter`, `bac-redige` | G2 |
| `sm 2.1.7` « Utiliser la congruence modulo n, les propriétés des opérations dans ℤ/nℤ et la structure de (ℤ/nℤ, +, .) dans des situations d'arithmétique. » (en partie ; la structure : `structures-corps`) | `savoir`, `simplifier`, `melange`, `restes`, `reduire`, `systeme`, `fondre`, `bac-cube`, `bac-douze`, `seul-*` | G3, G5 |
| `sm 2.1.8` « Utiliser la divisibilité, la division euclidienne, les théorèmes de Gauss, de Bezout et de Fermat, le théorème fondamental et les propriétés des nombres premiers et des nombres premiers entre eux dans des situations d'arithmétique. » | `test`, `premiers-entre-eux` à `forme-p`, `retour-periode`, `supposer`, `racine-un` à `deux-exposants`, les trois sujets | G1, G4, G6, G7, G8, G9 |

### 1.2 Hors de cette leçon
- Déjà fait (leçon 1) : division, congruence, numération, Euclide, Bézout, inverse, Gauss, ax + by = c.
- Hors du cadre, laissé dehors : l'indicatrice d'Euler, les résidus quadratiques comme théorie, le théorème de Wilson, le chiffrement RSA.
- Demandé par des sujets et laissé à la banque : p divise $C_p^k$ (2023 normale, 3), Moivre (2023 normale, 4), une somme de puissances (2023 rattrapage, 1).

### 1.3 Honnêteté sur le poids
Fermat sert dans les neuf sessions normales de 2017 à 2025 (2018 : source retapée, non officielle). Des onze sujets relus de 2017 à 2025,
un seul s'en passe : 2024 rattrapage. Les rattrapages 2022 et 2025 ne sont pas transcrits. PGCD, PPCM et diviseurs par décomposition :
aucun de ces sujets ne les demande seuls ; 2017 normale, 1 d) lit un nombre premier dans une décomposition.
Rien de cela ne s'affiche à l'élève comme une règle du bac.

## 2. La chaîne des idées

1. **Les atomes.** Un nombre est un produit de facteurs premiers, d'une seule façon : on y lit ses diviseurs, le PGCD, le PPCM.
2. **Le premier ne se partage pas.** p ne divise pas a, donc p ∧ a = 1, donc Gauss : s'il divise un produit, il divise un facteur.
3. **Multiplier mélange.** Modulo p, multiplier par a range 1, 2, …, p − 1 dans un autre ordre. Même produit des deux côtés : Fermat, prouvé en a et p.
4. **L'énigme se ferme.** Les restes d'une division sont les puissances de 10 : la longueur du motif divise p − 1.
5. **S'en servir.** Réduire un exposant ; supposer une solution et trouver deux valeurs pour la même puissance ; le cas où p est une lettre.
6. **Deux modules.** Deux diviseurs premiers entre eux : x connu modulo m et modulo n l'est modulo mn.
7. **La copie.** 2020 normale commenté ; 2021 normale, parties II et III, menées par l'élève ; 2017 normale rédigé.

**L'énigme** : les motifs de 1/7, 1/11, 1/13, 1/37 ont 6, 2, 6 et 3 chiffres. Et celui de 1/41 : 5, 6 ou 7 ? Fermat élimine 6 et 7.

## 3. La figure-clé : l'horloge des restes

| Scène | Copiée de | Sert à |
|---|---|---|
| `horloge` | `plan` (`complexes-4-scenes-b.js`) : cercle, points nommés, segments fléchés par groupes | `melange`, `restes`, `reduire` |
| `lignes`, `copie`, `end` | la leçon 1 (`arithmetique-bezout-scenes-b.js`) | toutes les autres |

**`horloge`** : n points sur un cercle, de 0 à n − 1. Une suite de restes : les flèches se tracent une à une (`f`) ; un pion la parcourt (`k`) ;
six pions glissent ensemble, chacun vers son triple (`m`). Aucun type nouveau : des points, des segments fléchés, des pions, comme dans `plan`.
**Garde (M9)** : `melange` a six pions immobiles ; `restes` montre trois flèches sur six ; `reduire` n'a aucune flèche.

## 4. Les 46 étapes

P = pari ; Q = question à choix, second essai après l'indice ; S = l'élève saisit sa réponse, les erreurs connues sont nommées.
✓ la bonne ; C1 à C10 : §5.

### Partie 0. L'énigme
**1. `motif`, P**, `tranche: 'retour-periode'`. 1/7, 1/11, 1/13, 1/37 : 6, 2, 6, 3 chiffres. Et 1/41 ? 5 (`vrai`) ; 6 ; 7. Aucun retour ne dit laquelle.

### Partie 1. Ce qu'il faut savoir
**2. `savoir`, S.** Reste de 2⁵ par 7 : 4. Erreurs : 3 (2 × 5), 1 (2³), 32.
**3. `simplifier`, Q.** 3a ≡ 3b [7] : ✓ a ≡ b [7] ; ✗ a = b ; ✗ 3a = 3b. La raison est Gauss.

### Partie 2. Les nombres premiers
**4. `test`, S.** 211 est-il premier ? Le dernier nombre premier à essayer : 13 (13² ≤ 211 < 17²). Erreurs : 17, 14, 11, 199 (C2).
**5. `cinq-essais`, P** (histoire). 3, 5, 17, 257, 65 537 premiers ; le sixième ? ✓ composé ; premier (C10) ; impossible à savoir. 641, Euler, 1732.
**6. `decomposer`, S.** 504 : l'exposant de 2 ? 3. Erreurs : 8, 2, 4. Après : le théorème fondamental ; l'unicité est admise, et on le dit.
**7. `diviseur`, Q.** Lequel divise 504 = 2³ × 3² × 7 ? ✓ 36 ; ✗ 48 ; ✗ 54.
**8. `compter`, S.** Diviseurs positifs de 504 : 24. Erreurs : 6, 9 (C3).
**9. `pgcd`, S.** 504 ∧ 540 = 36. Erreurs : 216, 7560 (C4), 6.
**10. `ppcm`, Q.** ✓ 2³ × 3³ × 5 × 7 ; ✗ 2² × 3² × 5 × 7 ; ✗ 2⁵ × 3⁵ × 5 × 7 (C4). Après : même règle pour trois entiers.

### Partie 3. Un premier ne se partage pas
**11. `premiers-entre-eux`, Q.** Les x non premiers avec 13 : ✓ les multiples de 13 ; ✗ les nombres non premiers (C6) ; ✗ les nombres impairs.
**12. `premier-produit`, Q.** p divise ab et ne divise pas a. La raison qui donne « p divise b » : ✓ p ∧ a = 1, puis Gauss ; ✗ p > a ; ✗ a et b premiers (C5, C6).
**13. `carre`, Q.** p divise x² : ✓ p divise x ; ✗ p² divise x ; ✗ p est égal à x (C5). Après : toutes les puissances.
**14. `deux-diviseurs`, Q.** 6 et 10 divisent N : ✓ 30 ; ✗ 60 ; ✗ 16.
**15. `deux-preuve`, Q.** a ∧ b = 1, N = ak, b divise ak : ✓ b divise k, d'après Gauss ; ✗ b divise a ; ✗ b divise a + k. Après : ab divise N.

### Partie 4. Le théorème de Fermat
**16. `melange`, P.** Six pions, chacun vers son triple modulo 7 : ✓ les six mêmes cases ; 3 et 6 seulement ; des doublons (C7).
**17. `sans-doublon`, Q.** ax ≡ ay [p], p premier ne divise pas a, x et y de 1 à p − 1 : ✓ p divise x − y, donc x = y ; ✗ p divise a ; ✗ x − y = a. Jamais 0 non plus.
**18. `produit`, Q.** 3⁶ × 6! ≡ 6! [7], ligne suivante : ✓ 3⁶ ≡ 1, car 7 ne divise pas 6! ; ✗ 0 ; ✗ 6!.
**19. `preuve-generale`, Q.** Même preuve en a et p. Pourquoi p ne divise-t-il pas (p − 1)! ? ✓ il ne divise aucun des facteurs ; ✗ p > (p − 1)! ; ✗ p ne divise pas a.
**20. `fermat`, Q.** Laquelle le théorème donne-t-il ? ✓ 5¹² ≡ 1 [13] ; ✗ 26¹² ≡ 1 [13] ; ✗ 5⁸ ≡ 1 [9] (C8).
**21. `forme-p`, Q.** a^p ≡ a [p] : et si p divise a ? a^p est congru : ✓ à 0, et a aussi (la forme reste vraie) ; ✗ à 1, mais pas a ; ✗ à 1, et a aussi.
**22. `restes`, S.** 1 ÷ 13 : restes 1, 10, 9, 12, puis 3. Erreurs : 120, 9 (C1). Après k chiffres : 10^k.
**23. `retour-periode`, Q.** 10⁴⁰ ≡ 1 [41], motif de longueur d, 40 = dq + r. Pourquoi r = 0 ? ✓ un motif plus court est impossible ; ✗ le module est premier ; ✗ un reste est plus petit que le module.

### Partie 5. S'en servir
**24. `reduire`, S.** 2¹⁰⁰ modulo 13 : 3. Erreurs : 1, 5, 16 (C9).
**25. `supposer`, Q.** (x, y) solution de 5x² − 11y = 3 ; montrer que 11 ne divise pas x. ✓ on suppose que 11 divise x ; ✗ x premier (C6) ; ✗ x¹⁰ ≡ 1 (C8).
**26. `rappel`, Q, « Vérifie ».** 3³⁴ modulo 11, scène vide : ✓ 4 ; ✗ 1 ; ✗ 3 (C9).
**27. `racine-un`, Q.** 7 divise (y − 1)(y + 1) : ✓ l'un ou l'autre ; ✗ les deux ; ✗ seulement y − 1 (C5).
**28. `moitie`, Q.** p en lettre : le carré de a^{(p−1)/2} : ✓ a^{p−1} ; ✗ a^{(p−1)²/4} ; ✗ a^{(p+1)/2}. Après : ±1.
**29. `aucune`, S.** x² ≡ 3 [7] et x⁶ ≡ 1 : x⁶ par x², donc 6. Erreurs : 1, 2, 27.
**30. `litteral`, Q.** x² ≡ 5 [p] : à quelle puissance élever ? ✓ (p − 1)/2 ; ✗ p − 1 ; ✗ p − 2.
**31. `deux-exposants`, Q.** x⁷ ≡ 1 et x¹⁰ ≡ 1 [11] : quelle puissance calculer de deux façons ? ✓ x²¹ ; ✗ x¹⁷ ; ✗ x¹⁴. L'égalité 21 = 2 × 10 + 1 ne paraît qu'après la réponse.

### Partie 6. Deux modules à la fois
**32. `systeme`, S.** x ≡ 2 [5], x ≡ 3 [7] : la plus petite solution positive, 17. Erreurs : 3 (k), 12, 52.
**33. `fondre`, Q.** 5 et 7 divisent x − 17 : ✓ 35 ; ✗ 12 ; ✗ 70. Après : la réciproque, puis S.

### Partie 7. Au bac, exemple commenté
Tag : « Sciences mathématiques, 2020 normale », exercice 1 (3,5 points), mot pour mot, sans calculatrice (page 1 relue).
**34. `bac-geste`, Q** (1 a). ✓ supposer que 13 divise x ; ✗ que x est premier (C6) ; ✗ que 13 divise y. La copie va jusqu'à x ∧ 13 = 1.
**35. `bac-fermat`, Q** (1 b). ✓ 13 est premier et ne divise pas x ; ✗ 13 ∧ 12 = 1 ; ✗ x est premier et ne divise pas 13 (C8).
**36. `bac-cube`, S** (1 c). 7x³ ≡ 5 [13] : par quel nombre multiplier ? 2. Erreurs : 7, 14, 6.
**37. `bac-douze`, Q** (1 d). ✓ élever à la puissance 4 ; ✗ 9 ; ✗ multiplier par 4.
**38. `bac-conclure`, Q** (2). Pourquoi 1 ≡ 3 [13] est-il impossible ? ✓ 13 ne divise pas 3 − 1 ; ✗ x n'est pas premier ; ✗ 13 ne divise pas 12.

### Partie 8. À toi
Tag : « Sciences mathématiques, 2021 normale », exercice 3, parties II et III (3 points).
**39. `seul-premiers`, Q** (II 1 a). 43 divise x : ✓ 43 diviserait 4 ; ✗ 41 ; ✗ 42.
**40. `seul-lineaire`, Q** (II 1 b). ✓ x⁴² = x × x⁴¹ ≡ 4x ; ✗ x + 4 ; ✗ 42x. Puis × 11, 44 ≡ 1.
**41. `seul-ensemble`, Q** (II 2). La ligne qui prouve que 11 convient : ✓ 11 × 11⁴¹ ≡ 1 ≡ 11 × 4 ; ✗ 11⁴¹ ≡ 11 × 41 ; ✗ 11⁴¹ ≡ 1.
**42. `seul-47`, Q** (III 1 a). ✓ x⁴⁷ ≡ x ; ✗ x⁴⁷ ≡ 1 (C8) ; ✗ x⁴⁷ ≡ 47x. L'autre voie (47 ne divise pas x, x⁴⁶ ≡ 1) est dite.
**43. `seul-527`, Q** (III 1 b). ✓ 43 et 47 divisent x − 527 ; ✗ 2021 est premier ; ✗ x < 2021. La voie du sujet (partie I) est dite.
**44. `seul-fin`, Q** (III 2). La réciproque, première ligne : ✓ x⁴¹ ≡ 11⁴¹ ≡ 4 ; ✗ x⁴¹ ≡ 11 ; ✗ x⁴¹ ≡ 41 × 11.
**45. `bac-redige`** : 2017 normale, exercice 3, question 1 b) à d) (0,5 + 0,75 + 0,5 = 1,75 point). Donné : « On a trouvé p < 2017 » (1 a).
Cinq lignes, partage maison : p divise 2017 (0,25) ; impossible (0,25) ; les conditions et Fermat (0,25) ; 2017 ≡ 1, donc p divise 2016 (0,5) ; p = 7 (0,5).

### Partie 9. Bilan
**46. `fin`** : quatre lignes, les paris, « piège → exercice », la suite sans lien.

## 5. Conceptions → étape (règle B5)

| | Conception (id de `items.yaml`, préfixe `mc.math.maths_arithmetique.`) | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Prendre le quotient pour le reste suivant [DÉDUIT] | `restes` | | G3 |
| C2 | Test de primalité arrêté trop tôt, ou trop tard (`primalite-test-incomplet`) | `test` | | G1 |
| C3 | Exposant 0 oublié, choix additionnés [DÉDUIT] | `compter` | | G2 |
| C4 | PGCD pris pour PPCM (`pgcd-vs-ppcm`) | `pgcd`, `ppcm` | | G2 |
| C5 | Un premier qui divise un produit : les deux, ou égal (`prime-divise-produit`) | `carre` | `premier-produit`, `racine-un` | G7 |
| C6 | Premier et premiers entre eux confondus (`premier-vs-premiers-entre-eux`) | `premiers-entre-eux` | `supposer`, `bac-geste` | G4 |
| C7 | Croire que multiplier fait des doublons [DÉDUIT] | `melange` | `sans-doublon` | |
| C8 | Fermat sans ses conditions, ou mauvais exposant (`fermat-condition-ou-exposant`) | `fermat` | `supposer`, `bac-fermat`, `seul-47` | G4, G8 |
| C9 | Exposant mal réduit (`congruence-puissance-mal-reduite`) | `reduire` | `rappel` | G3 |
| C10 | Quelques essais valent une preuve [DÉDUIT] | `cinq-essais` | | G1 |

**La rédaction d'une preuve** : première ligne (`supposer`, `bac-geste`) ; condition avant le théorème (`bac-fermat`) ; pas décisif (`produit`, `aucune`,
`seul-lineaire`) ; contradiction (`bac-conclure`) ; réciproque (`fondre`, `seul-ensemble`, `seul-fin`) ; puis une copie entière (`bac-redige`).

## 6. Au bac

- **Commenté** : 2020 normale, exercice 1, en entier (0,5 ; 0,5 ; 1 ; 0,5 ; 1). Cette année-là, l'exercice était au choix avec les structures.
- **Mené par l'élève** : 2021 normale, exercice 3, parties II et III (six fois 0,5).
- **Rédigé** : 2017 normale, exercice 3, question 1 b) à d).
- **À portée après la leçon** (banque) : 2019 normale ; 2022 normale, 1, 2 et 3 b) ; 2023 normale, 1 à 3 (l'identité k·C_p^k est donnée) ; 2024 normale ; 2025 normale, 1, 2, 3 b) et 4 ;
  2023 rattrapage, 1 b) et 2 b) ; 2017 normale, 1 a).
- **Un pas que la leçon ne montre pas** : 2017 normale, 2 (énumérer les couples) ; 2022 normale, 3 a), c), d) (n premier avec p − 1, un exposant rendu positif) ;
  2023 normale, 4 et 5 ; 2023 rattrapage, 1 a), 1 c), 2 a), 3 ; 2025 normale, 3 a) (2^{2n+1} = 2 × (2ⁿ)²).

## 7. Exercices générés (`exercices/arithmetique-fermat.js`, tous `filieres: ['SM']`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `premier` | 1 | sm 2.1.8 | n de 150 à 500 : le dernier premier à essayer, puis premier ou non | arrêt trop tôt ou trop tard (C2) |
| G2 `facteurs` | 1 | sm 2.1.1, 2.1.2 | deux ou trois nombres décomposés : nombre de diviseurs, PGCD, PPCM | exposant 0 oublié (C3), PGCD et PPCM échangés (C4) |
| G3 `puissance` | 1 | sm 2.1.7 | a^N modulo p, p de 7 à 23, N de 50 à 500 | reste oublié, exposant modulo p (C9) |
| G4 `conditions` | 1 | sm 2.1.8 | quelle ligne Fermat donne-t-il, quelle condition manque ? | module composé, p divise a (C8, C6) |
| G5 `systeme` | 2 | sm 2.1.7 | x ≡ a [m], x ≡ b [n], m ∧ n = 1 : une solution, puis toutes | modulo m + n, une seule condition |
| G6 `sans-solution` | 2 | sm 2.1.8 | x^k ≡ c [p], k diviseur de p − 1 : l'exposant, la valeur, la conclusion | mauvais exposant (C9) |
| G7 `plus-ou-moins-un` | 2 | sm 2.1.8 | y² ≡ c² [p], p premier : la ligne « ou », les deux restes | « et » au lieu de « ou » (C5), solution perdue |
| G8 `type-bac` | 3 | sm 2.1.8, 2.1.7 | forme de 2021 normale : x^{p−2} ≡ a [p] ; puis un second module q | C8, C9 |
| G9 `en-lettres` | 3 | sm 2.1.8 | p en lettre : la raison ou la ligne qui manque dans une preuve | condition oubliée, exposant (C8, C9) |

**Conditions de tirage.** G1 : un tirage sur deux est un produit de deux premiers, différent de 323. G2 : trois facteurs premiers au plus. G3 : le reste de N modulo p − 1 n'est ni 0 ni 1,
et chaque leurre diffère de la réponse. G6 : c non nul modulo p, c^{(p−1)/k} non congru à 1, absence de solution confirmée par énumération. G8 : jamais 43 ni 47 ; solution confirmée par énumération.

## 8. Contrôles et sources

**Calculs** : tous refaits par script le 25 décembre, puis par le code de la leçon ; périodes de 1/p vérifiées pour tout p premier de 7 à 199 ; 2³² + 1 = 641 × 6 700 417.

**Sujets relus sur le scan** [V] : 2020 normale (NS 25, p. 1), 2021 normale (NS 24F, p. 1 et 4), 2017 normale (NS 25, p. 1 et 3), 2023 et 2025 normales.
Calculatrice interdite en 2017, 2020 et 2021. En 2020, question 2, le sujet imprime une virgule après « précédentes » : rétablie dans `docs/sujets/maths/arithmetique.md`.

**Histoire : une place, `cinq-essais`.**
- Fermat envoie à Frénicle la liste 3, 5, 17, 257, 65 537, 4 294 967 297, se dit « quasi persuadé » qu'ils sont premiers et ajoute qu'il n'en a pas la démonstration exacte [S : [Œuvres de Fermat, édition numérisée](https://www.rcin.org.pl//Content/180022/PDF/WA35_198550_12629-2_Art52.pdf)]. L'édition date la lettre d'août 1640 **avec un point d'interrogation** : l'écran dit « vers 1640 », rien de plus.
- Euler montre que 641 divise 2³² + 1 dans un mémoire présenté à Saint-Pétersbourg le 26 septembre 1732 [S : [traduction de Jordan Bell](https://arxiv.org/abs/math/0501118)].
- Les lettres et mémoires originaux n'ont pas été ouverts.

**Dans `pilotes.ts`** : `{ cle: "arithmetique-fermat", matiere: "maths", chapitre: "arithmetique", titre: "Nombres premiers et théorème de Fermat", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `nombre-premier`, `ppcm`, `premiers-entre-eux`, `congruence`, `gauss`, `inverse-modulo`, `fermat`.

## 9. Ce que la révision du 25 décembre a changé

- **Ordre** : l'énigme ouvre, « Ce qu'il faut savoir » suit (B11). L'énigme pose une question que Fermat tranche (1/41 : 5, 6 ou 7), au lieu d'un récit de division dont le titre donnait la réponse.
- **Trous comblés** : le lemme des deux diviseurs (`deux-diviseurs`, `deux-preuve`), que `fondre` utilisait sans l'avoir vu ; Fermat prouvé en a et p (`sans-doublon`, `preuve-generale`), et non sur 3 et 7 seulement ;
  « p divise un produit » prouvé après « premiers entre eux » ; pourquoi la période divise p − 1 ; a^p ≡ a avec ses deux cas ; p en lettre (`moitie`, `litteral`) ; deux exposants (`deux-exposants`).
- **Saisir** : dix réponses. **Rédiger** : `bac-redige` sur 2017 normale.
- **Réciproques et raisons** écrites dans `fondre`, `seul-ensemble`, `seul-lineaire`, `bac-conclure`, `bac-geste`.
- **Retiré** : `euler-641` (aucune capacité), la division de 1 par 17, « Presque tous les sujets commencent ainsi » (faux : seul 2020 s'ouvre par ce geste), le compte des solutions modulo un nombre composé (G7).
- **Non suivi** : 2023 normale, 2 pour `bac-redige` (proposé par l'un des deux critiques) : `litteral` en mène presque toute la preuve ; 2017 normale demande plus de gestes, et sa fin lit une décomposition.
  `rappel` reste une question à choix : la règle A8 mesure un « Vérifie ». Deux exposants : une étape, pas de gabarit.

## 10. Ce que l'écriture et les relectures du 26 décembre ont changé

Le code fait foi pour les options et les nombres. Écarts avec les étapes décrites plus haut :

- **Options sans indice** : `ppcm` demande la règle, pas le nombre ; `seul-lineaire` et `seul-fin` s'arrêtent avant le résultat ; `seul-ensemble` demande la ligne de Fermat (11⁴², 11⁴³ ou 43¹¹) ; `seul-47` n'a plus de leurre démenti par la scène ; `forme-p` compare a^p et a.
- **Preuve de Fermat** : `produit` simplifie par 6!, et laisse le pourquoi à `preuve-generale`. `retour-periode` écrit 10⁴⁰ = (10^d)^q × 10^r.
- **Conditions écrites** : `deux-exposants` dit pourquoi 11 ne divise pas x ; `reduire` dit « quand p ne divise pas a ».
- **Horloge** : dans `melange`, trois pions passent à l'intérieur du cercle, sinon des pions se cachent en route ; `reduire` montre un tour, puis les 4 derniers pas.
- **Exercices** : les tirages où une erreur connue donne la bonne réponse sont écartés ; aucune puissance à calculer ne dépasse 700.
- **Laissé** : dans `premiers-entre-eux`, l'option juste reste « Ses multiples » (« Les multiples de 13 » répéterait le 13 écrit à l'écran) ; le titre des horloges reste centré sur la scène ; la taille des exposants des scènes et la phrase « La réponse : … » viennent du noyau commun.
