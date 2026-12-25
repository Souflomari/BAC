# Fonctions définies par une intégrale : plan v3 (`integrales-sm`, maths, SM-A et SM-B)

> **Statut : plan révisé le 25 décembre 2026, après deux critiques croisées (§10).** Première de deux leçons ; la seconde est [`integrales-sm-2.md`](integrales-sm-2.md), sans aucun lien à l'écran.
> **Pourquoi deux leçons.** Les capacités 1.4.5, 1.4.6 et 1.4.7 portent deux idées : une borne qui bouge (ici), une somme qui devient une aire (l'autre).
> Étiquettes : [V] vérifié ; [DÉDUIT] notre lecture ou notre calcul.
> **Sujets lus sur scan le 25 décembre 2026** : SM 2017 N, 2021 N, 2022 N, 2023 R, 2024 N, 2025 N (transcriptions de `docs/sujets/_incoming/`), et les pages d'intégrales de 2010 N, 2011 N, 2012 R, 2013 N, 2015 N, 2015 R, 2016 N (non transcrits au dépôt ; PDF : `alloschool.com/assets/documents/course-436/examen-national-mathematiques-sciences-maths-AAAA-{normale,rattrapage}-sujet.pdf`).

**33 étapes**, « Vérifie » (`rappel`) en 16ᵉ (48 %). Huit gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre (textes exacts, p. 3)

| Capacité | Étapes | Gabarits |
|---|---|---|
| `sm 1.4.5` « Etudier des fonctions composées de la forme x → ∫_a^{u(x)} f(t) dt » | `domaine`, `compose` à `rappel`, `bac-deux` | G2, G3 |
| `sm 1.4.7` « Etudier des fonctions et des suites définies par une intégrale. » (les fonctions) | `borne` à `etude`, `valeur-bout` à `infini-compare`, `bac-geste` à `bac-aire`, `seul-erreur`, `bac-redige` | G1, G4, G5, G6, G8 |
| `sm 1.4.1` « Utiliser les techniques du calcul intégral pour calculer l'intégrale d'une fonction continue sur un segment. » (le changement de variable) | `change-bornes` à `change-moins`, `seul-change`, `seul-arctan` | G7 |

Le cadre ne nomme pas le changement de variable : le ranger sous « techniques » est notre lecture [DÉDUIT], appuyée par 2016 N (ex. 5, 2-a), 2024 N (ex. 2, 2-b) et 2025 N (I-5-a, III-1-b).

### 1.2 Déjà enseigné, repris sans être refait
- `primitives` : F(b) − F(a), Chasles, ordre, aire en cm², « toute fonction continue sur un intervalle a des primitives (admis) », arctan, la bande fine sous x².
- `integration-parties` : intégrer par parties. `tvi` : bijection. `ln-fonction` : ln(1+x)/x → 1.

### 1.3 Hors de cette leçon
- Sommes de Riemann, suites d'intégrales, volume autour de (Oy) : l'autre leçon.
- L'intégrale impropre comme objet : ∫ₓ¹ et sa limite suffisent.
- La dérivation d'une intégrale dont la fonction dépend aussi de x [DÉDUIT : le cadre se tait].

### 1.4 Ce qui tombe
- **Une fonction définie par une intégrale** tombe dans 5 des 9 sujets SM dont l'analyse est au dépôt : 2017 N, 2022 N, 2023 R (∫ₓ¹), 2024 N (∫₁ˣ et ∫₀ˣ), 2021 N (sous forme d'aire A(t)). Pas dans 2019 N, 2023 N, 2024 R, 2025 N.
- **Une borne u(x) autre que x est déjà tombée** : ∫ₓ^{2x} (2010 N, ex. 5 ; 2015 N, ex. 5), ∫_{1/x}^{x} (2012 R, ex. 5), ∫ₓ^{x²} (2013 N, problème), ∫ₓ^{3x} (2015 R, ex. 5). Le premier plan disait le contraire : il n'avait lu qu'à partir de 2017.
- **Le changement de variable** : imposé en 2016 N et en 2025 N I-5-a, suggéré en 2024 N et en 2025 N III-1-b, **à trouver** en 2025 N I-4-a (symétrie, t = 1 − x).

## 2. La chaîne des idées

1. **Une borne qui bouge.** À chaque x son aire, comptée avec son signe : c'est une fonction.
2. **La pente est la hauteur.** Avancer de h ajoute une bande de hauteur f(x). Donc F′ = f, et F(a) = 0.
3. **Un seul intervalle.** La fonction doit être continue de a jusqu'à x, sans trou.
4. **Étudier sans calculer.** Le signe de f donne les variations de F. En bas, avancer retire : signe moins.
5. **Une autre borne que x.** u′(x) f(u(x)). Avec deux bornes, une différence.
6. **Au bout du domaine.** La formule s'arrête, F non : elle est continue, la valeur est une limite.
7. **Changer de variable.** La dérivée d'une composée, lue à l'envers : les bornes, dx et la fonction changent.
8. **La copie.** Première ligne, pas décisif, conclusion.

## 3. Les scènes (types existants seulement)

| Scène | Copiée de | Sert à |
|---|---|---|
| `aire` | `aire` (`primitives-scenes-a.js`), jeux ajoutés | toutes les figures |
| `savoir`, `quiz`, `end` | `primitives-scenes-a.js`, `primitives-scenes-c.js` | savoir, bilan |
| `table` | `table` (`suites-scenes-b.js`) : des lignes écrites une à une | preuve, copies du bac |

**Garde (M9)** : la courbe de F, la tangente, la bande et toute valeur écrite sont absentes jusqu'à la réponse. **Mouvement réduit** : l'état final. **À 390 px** : dix étiquettes au plus. **Outils** : toute valeur affichée est calculée, puis contrôlée par la méthode de Simpson au chargement.

## 4. Les 33 étapes

P = pari ; Q = question, second essai après l'indice ; N = nombre à taper ; R = rédaction. ✓ la bonne ; C1 à C14 : §5.

### Partie 0. L'énigme
**1. `enigme`, P.** Courbe de e^{t²}, région de 0 à x hachurée. « F(x) est l'aire sous la courbe, de 0 à x. Aucune formule ne donne F avec les fonctions que tu connais : c'est démontré. » « Que peut-on quand même connaître exactement ? » : la valeur de F en 1 (C1) / la pente de F en 1 ✓ / ni l'une ni l'autre (C1). Retour neutre ; tranché à `bande`.

### Partie 1. Ce qu'il faut savoir
**2. `savoir`, N.** « Avant de répondre, un rappel. » G′ = f, G(0) = 3, G(2) = 5 : ∫₀² f = **2**. Pièges : 5 ; 8 ; −2.
**3. `savoir-composee`, N.** h(x) = ln(1 + x²) : h′(2) = **0,8**. Piège : 0,2 (le facteur 2x oublié). Bouton « Passer à la suite » sur les deux.

### Partie 2. Une borne qui bouge
**4. `borne`, P** (figure-clé ; l'élève glisse x après la réponse). f(t) = 2 − t sur [0 ; 4]. « Où F est-elle la plus grande ? » : en 0 (C2) / en 2 ✓ / en 4 (C3).
**5. `signe`, N.** f(t) = t − 3 : F(4) = −4,5 + 0,5 = **−4**. Pièges : 1 (f(4), C2) ; 5 (tout en plus, C3) ; 0,5 ; −4,5.
**6. `muette`, Q.** F(x) = ∫₀ˣ (2 − t) dt ; F(1) s'écrit ∫₀¹ (2 − t) dt ✓ / ∫₀¹ (2 − 1) dt (C4) / ∫₁¹ (2 − t) dt (C4). Valeurs : 1,5 ; 1 ; 0. Après : t dedans, x au bord.

### Partie 3. La pente de F
**7. `bande`, P.** e^{t²}, x passe de 1 à 1 + h. F′(1) : e ✓ / 2e (C5) / e − 1 (C6). L'élève réduit h après la réponse. Referme l'énigme : la pente est connue, pas la valeur. **F′(x) = f(x).**
**8. `pourquoi`, Q.** Les trois lignes de la preuve sont écrites. « Pourquoi G(a) disparaît-il quand on dérive ? » : c'est un nombre fixe ✓ / il vaut 0 / f(a) vaut 0 (C6). Après, le théorème, avec « f continue sur un intervalle I ».
**9. `domaine`, Q.** ∫₂ˣ dt/(t − 1) existe pour x dans ]1 ; +∞[ ✓ / ℝ privé de 1 (C10) / [2 ; +∞[ (C10).
**10. `retour`, Q.** F de l'énigme : F(−1) = −F(1) ✓ / F(1) (C2) / 0. Après : signe et variations.
**11. `borne-bas`, P.** K(x) = ∫ₓ¹ f : K′(x) = −f(x) ✓ / f(x) (C7) / f(1) − f(x) (C6). « Tombée en 2017, 2022 et 2023. »
**12. `etude`, Q.** F(x) = ∫₀ˣ (t − 1)e^{t²} dt sur [0 ; +∞[. En x = 1, F : a un minimum ✓ / a un maximum / s'annule (C2). F′ n'est écrite qu'après.

### Partie 4. Une autre borne que x
**13. `compose`, P.** H(x) = ∫₀^{2x} f. H′(x) = 2 f(2x) ✓ / f(2x) (C8) / 2 f(x) (C9). « La borne avance de 2h » est au retour.
**14. `formule`, N.** H(x) = ∫₀^{x²} √(9 + t²) dt : H′(2) = 4 × √25 = **20**. Pièges : 5 (C8) ; 4√13 ≈ 14,4 (C9). Après : **f continue sur un intervalle J, a dans J, u dérivable sur I et à valeurs dans J : H′(x) = u′(x) f(u(x)).**
**15. `deux-bornes`, P.** L(x) = ∫ₓ^{2x} dt/t, x > 0. Quand x avance, L : augmente (la région s'élargit) / diminue (la courbe descend) / ne change pas ✓ (ln 2). Après : L′(x) = 2 f(2x) − f(x).
**16. `rappel`, Q, « Vérifie ».** M(x) = ∫_{3x}^{1} √(16 + t²) dt : M′(1) = −15 ✓ / 15 (C7) / −5 (C8).

### Partie 5. Au bout du domaine
**17. `valeur-bout`, N.** f(0) = 1/2, f(t) = (t eᵗ − eᵗ + 1)/t² : continue sur [0 ; 1]. Pour x > 0, ∫ₓ¹ f = (e − 1) − (eˣ − 1)/x. « Avec e ≈ 2,718, calcule ∫₀¹ f. » **0,718** (e − 2). Piège : 1,718 (terme retiré, C11). Le pas décisif : F est continue en 0.
**18. `infini`, P.** A(x) = ∫₁ˣ dt/t². Vers : +∞ (C12) / 1 ✓ / 0 (C2). Après : 1/t donne ln x, qui tend vers +∞.
**19. `infini-compare`, Q.** F de l'énigme en +∞, sans formule. « Quelle ligne suffit ? » : e^{t²} ≥ 1, donc F(x) ≥ x ✓ / F est croissante, donc F tend vers +∞ (C12) / F est positive, donc F tend vers +∞ (C12).

### Partie 6. Changer de variable
**20. `change-bornes`, Q.** I = ∫₀^{ln 3} eˣ/(eˣ + 1) dx, t = eˣ. t va de 1 à 3 ✓ / de 0 à ln 3 (C13) / de 0 à 3 (C13).
**21. `change-dt`, Q.** I = ∫₁³ dt/(t + 1) ✓ / ∫₁³ t/(t + 1) dt (C14) / ∫₁³ dt/(t(t + 1)) (C14). I = ln 2 ≈ 0,693 ; leurres 1,307 et 0,405. Contrôle par u′/u. Après : la formule et ses hypothèses (u′ et g continues).
**22. `change-moins`, Q.** J = ∫₀¹ x(1 − x)⁵ dx, t = 1 − x : ∫₀¹ (1 − t)t⁵ dt ✓ / ∫₁⁰ (1 − t)t⁵ dt (signe de dt oublié) / −∫₀¹ (1 − t)t⁵ dt (bornes non inversées). J = 1/42 : une aire positive.

### Partie 7. Au bac
**23. `bac-geste`, Q.** 2022 N, D-1 (0,5). Scène : la définition de f, rien d'autre. Première ligne : f est continue sur I ✓ / F est continue sur I / f est positive sur I. Après, la copie : continue à droite en 0 (B-1-a), dérivable donc continue sur ]0 ; +∞[ (B-2-a), F = G(1) − G, F′ = −f.
**24. `bac-limite`, Q.** D-2-b (0,5) ; la formule de D-2-a est rappelée (par parties, déjà vue). « Quelle phrase permet d'écrire ∫₀¹ f = lim F ? » : F est continue en 0 ✓ / F est définie en 0 / F est décroissante sur I. Après : la limite, par ln(1+x)/x → 1.
**25. `bac-aire`, N.** D-2-c (0,5) : 4(2 ln 2 − 1) ≈ **1,55 cm²** (unité 2 cm, B-3-b ; ln 2 ≈ 0,693). Pièges : 0,39 (en u.a.) ; 0,77 (× 2). f > 0 : f décroît (B-2-d) et f(1) = 1 − ln 2 > 0.
**26. `bac-deux`, Q.** 2012 R, ex. 5, 2)a (0,75) : F(x) = ∫_{1/x}^{x} ln t/(1 + t²) dt. F′(x) = 0 ✓ / 2 ln x/(1 + x²) (signe de (1/x)′) / ln x (facteur (1/x)′ oublié, C8).
**27. `seul-erreur`, Q.** 2024 N, ex. 2, 1-a (0,5) : une copie de quatre lignes, une fausse. La ligne 2 : « F′(x) = 2x e^{x²} » (C5). Après : la bijection (1-b) en deux lignes.
**28. `seul-change`, Q.** ∫₀^{1/2} eˣ/(e^{2x} + e) dx, t = eˣ : ∫₁^{√e} dt/(t² + e) ✓ / bornes 0 et 1/2 (C13) / t dt en haut (C14). 0,146 ; 0,179 ; 0,190. L'énoncé (2025 N, I-5-a, 0,25) est cité après.
**29. `seul-arctan`, Q.** Primitive de 1/(t² + e) : (1/√e) arctan(t/√e) ✓ / arctan(t/√e) / √e arctan(t/√e). L'énoncé (I-5-b, 0,5) est cité après. arctan x + arctan(1/x) = π/2 : dérivée nulle, valeur π/2 en 1 (c'est la question 4 de 2012 R, ex. 5).
**30. `bac-redige`, R.** 2017 N, ex. 4, partie 2, q1 (0,25) et 2-c (0,5) : 0,75 point. Donnés : la définition de f, « Partie 1 : f est continue à droite en 0 et dérivable sur ]0, +∞[ », « On a trouvé (2-b) : pour x > 0, F(x) = e⁻¹ − x e^{−1/x} ». Partage de la leçon (0,25 × 3) : f continue sur [0, +∞[, donc F dérivable et continue ; ∫₀¹ f = F(0) = lim F **parce que F est continue en 0** ; la limite justifiée et la conclusion.

### Partie 8. Bilan
**31. `q1`, Q.** Copie : K(x) = ∫_{x²}^{3} f, « K′(x) = −f(x²) ». Il manque : le facteur 2x ✓ / le terme f(3) / rien.
**32. `q2`, Q.** ∫ₓ¹ f = (e² − 1) − (e^{2x} − 1)/x : ∫₀¹ f = e² − 3 ✓ / e² − 1 / elle n'existe pas (C11).
**33. `fin`.** Quatre lignes. « Des bornes comme 2x, 3x ou x² sont déjà tombées au bac : 2010, 2013, 2015. »

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Il faut une formule de F pour l'étudier | `enigme`, refermée à `bande` | `infini-compare` | G4 |
| C2 | F a les valeurs ou le signe de f | `borne` | `signe`, `retour`, `etude`, `infini` | G4 |
| C3 | L'aire compte toujours en plus | `borne` | `signe` | G4 |
| C4 | t et x confondus | `muette` | | G1 |
| C5 | F′ prise pour f′ | `bande` | `seul-erreur` | G1, G8 |
| C6 | F′(x) = f(x) − f(a) | `bande` | `pourquoi`, `borne-bas` | G1 |
| C7 | Signe oublié quand x est en bas | `borne-bas` | `rappel` | G1, G3 |
| C8 | u′(x) oublié | `compose` | `formule`, `rappel`, `bac-deux`, `q1` | G2, G3 |
| C9 | La hauteur lue en x au lieu de u(x) | `compose` | `formule` | G2 |
| C10 | Traverser un trou du domaine | `domaine` | | G2 |
| C11 | La formule s'arrête, donc l'intégrale aussi (ou on efface le terme) | `valeur-bout` | `bac-limite`, `q2` | G5 |
| C12 | Croissante, donc tend vers +∞ | `infini` | `infini-compare` | G6 |
| C13 | Bornes non changées | `change-bornes` | `seul-change` | G7 |
| C14 | dx remplacé par dt tel quel | `change-dt` | `change-moins`, `seul-change` | G7 |

## 6. Au bac

Commenté : 2022 N, D-1, D-2-b, D-2-c. Mené par l'élève : 2012 R, 2024 N, 2025 N. Rédigé : 2017 N.

| Question lue | Où |
|---|---|
| 2010 N, 2013 N, 2015 N, 2015 R (deux bornes) | gestes de `deux-bornes`, `bac-deux` ; G3 |
| 2012 R, ex. 5, 2)a et 4) | `bac-deux`, `seul-arctan` |
| 2016 N, ex. 5 (changement de variable imposé) | gestes de `change-bornes`, `change-dt` ; G7 |
| 2017 N, partie 2, q1 et 2-c | `bac-redige`, retirée de tous les gabarits |
| 2021 N, I-5 | geste de `infini` ; G6, avec une autre fonction |
| 2022 N, D-2-a | formule rappelée ; méthode : `integration-parties` |
| 2023 R, III-1-a, 2-a, 2-b | `valeur-bout` ; G5 |
| 2024 N, ex. 1, 5-a | G4 |
| 2025 N, I-4-a et III-1-b (t = 1 − x) | geste de `change-moins` ; G7 |

## 7. Exercices générés (`exercices/integrales-sm.js`, tous `filieres: ["SM"]`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `borne-seule` | 1 | 1.4.7 | ∫ₐˣ ou ∫ₓᵃ ; F′(x) ; en quel x F s'annule à coup sûr | e^{t²} gardé, C5, C6, C7 |
| G2 `borne-composee` | 2 | 1.4.5 | f(t) = 1/(t − c) : là où F existe ; puis H′ en un point, tapée | C8, C9, C10 |
| G3 `deux-bornes` | 2 | 1.4.5 | ∫_{kx}^{mx} f, k ≠ m, x > 0 ; f(t) = 1/t une fois sur quatre : « constante » | C7, C8 |
| G4 `etudier-F` | 2 | 1.4.7 | (t − r)g ou (r − t)g, g > 0, a < r ; variations, signe de F entre a et r seulement | C1, C2, C3 |
| G5 `au-bout` | 2 | 1.4.7 | ∫ₓ¹ f = G(1) − G(x), G ayant une limite **non nulle** en 0 : (√(1 + kt) − 1)/t, (e^{kt} − 1)/t, ln(1 + kt)/t | C11 ; la phrase qui justifie |
| G6 `a-l-infini` | 1 | 1.4.7 | 1/t^r, e^{−kt} : limite tapée si elle est finie ; 1/t : à choisir | C2, C12 |
| G7 `changer` | 1 | 1.4.1 | changement donné : t = eˣ, 1 + x², a − x ; bornes tapées, nouvelle intégrale | C13, C14, signe |
| G8 `rediger` | 3 | 1.4.7 | deux variantes séparées : remettre les lignes en ordre ; ou trouver la ligne fausse | hypothèse sur F au lieu de f, C5 |

**Rejets** : deux options égales sur l'intervalle ; f(a) = 0 dans G1 ; k = 1 dans G2 ; une valeur au-dessus de 100 ; une bonne option seule à porter un signe ou un facteur.

## 8. Contrôles et points non sourcés

- Tous les nombres du §4 sont recalculés par `integrales-sm-outils.js` (Simpson).
- « C'est démontré » pour e^{t²} [DÉDUIT, relu par un second lecteur] : par le critère de Liouville, une primitive élémentaire serait R(t)e^{t²}, R rationnelle, avec R′ + 2tR = 1. Un pôle d'ordre k de R devient d'ordre k + 1 dans R′ ; un polynôme de degré n donne le degré n + 1. Impossible.
- **Laissée hors de la leçon** : la phrase « Liouville, 1835 ». Aucune source primaire lue ; la biographie MacTutor donne 1832-1833 pour les intégrales de fonctions algébriques, sans cette date.
- 2010 N à 2016 N : lus sur le PDF, pas transcrits au dépôt, pas de second lecteur. Seul 2012 R est cité mot pour mot.
- Transcription 2022 N, D-2-c : elle écrit « Calculer, en cm², l'aire » ; le scan n'a pas de virgule après « Calculer ». L'écran suit le scan.

**Dans `pilotes.ts`** : après `integration-parties`, filières `sm-a` et `sm-b`. **Fiches** : `integrale-borne-variable`, `variable-muette`, `changement-de-variable`, `primitive`.

## 9. Décisions

1. Deux clés, `integrales-sm` et `integrales-sm-2`, comme `complexes-3` et `complexes-4`.
2. 2024 N, ex. 1, q5 reste dans la banque de `ln-fonction`.

## 10. Critiques traitées (25 décembre 2026)

| Constat | Suite |
|---|---|
| B11 inversé, pas de `bac-redige`, aucun nombre à taper | corrigé : parties 0 à 2, étape 30, six saisies |
| Dix étapes donnent leur réponse (texte, scène ou étape voisine) | refaites : `enigme`, `signe`, `pourquoi`, `retour`, `compose`, `etude`, `bac-geste`, `bac-limite`, `seul-change`, `seul-arctan` ; `hypothese`, `seul-decisif`, `seul-bijection` retirées |
| `valeur-bout` et G5 récompensent C11 (effacer le terme donne la bonne valeur) | fonctions changées : la limite du terme n'est plus nulle |
| `formule` : « continue là où u prend ses valeurs » est faux | un intervalle J, a dans J ; `domaine` passe avant |
| « Le changement de variable est toujours donné » est faux (2025 N, I-4-a) | §1.4 ; étape `change-moins` ajoutée |
| « Aucun sujet ne pose une borne u(x) » | **faux**, trouvé en remontant à 2010 ; `bac-deux` ajoutée |
| Limite par comparaison absente | `infini-compare` |
| « f est continue » demandée quatre fois | une fois (`bac-geste`), puis dans la copie à rédiger |
| Quiz final absent | `q1`, `q2` |
| `bac-parties` retirée | la méthode est enseignée dans `integration-parties` ; sa formule est rappelée |
| Niveaux 1/6/1 | 3/4/1 |
| `bande` répète `primitives` | gardée : elle referme l'énigme, avec un geste de l'élève |
| Symétrie à trouver seul (2025 N, I-4-a) en niveau 3 | laissée : `change-moins` enseigne le geste, G7 l'exerce ; la trouver seul attend l'autre leçon |
