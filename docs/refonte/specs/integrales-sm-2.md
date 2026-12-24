# Sommes de Riemann et suites d'intégrales : plan v3 (`integrales-sm-2`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Seconde de deux leçons, après [`integrales-sm.md`](integrales-sm.md), qui dit pourquoi il en faut deux.
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets lus : SM 2017 N, 2022 N, 2023 N, 2024 N, 2024 R, 2025 N (`docs/sujets/_incoming/`, statut « vérifié »).

**34 étapes**, « Vérifie » en 14ᵉ (41 %). Neuf gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, p. 3) | Étapes | Gabarits |
|---|---|---|
| `sm 1.4.6` « Déterminer la limite de chacune des deux suites u_n = ((b−a)/n) Σ_{k=1}^{n} f(a + k(b−a)/n) et v_n = ((b−a)/n) Σ_{k=0}^{n−1} f(a + k(b−a)/n) où f est une fonction continue sur le segment [a,b] » | `enigme` à `rappel`, `bac-geste` à `bac-fin`, `seul-corde` à `seul-1-moins-x` | G1 à G4, G8 |
| `sm 1.4.7` « Etudier des fonctions et des suites définies par une intégrale. » (les suites) | `suite` à `suite-borne`, `seul-telescope`, `seul-limite-l` | G5, G6 |
| `sm 1.4.4` « Appliquer le calcul intégral pour prouver certaines inégalités, calculer certaines limites et donner des approximations... » (le reste : limites, approximations) | `approcher`, `tranche`, `bac-tranche` | G6, G7 |
| `sm 1.4.3` « Maitriser le calcul du volume d'un solide de révolution engendré par la rotation de la courbe d'une fonction continue autour de l'un des deux axes du repère. » (le reste : l'axe des ordonnées) | `volume-oy`, `volume-calcul` | G9 |

### 1.2 Déjà enseigné, repris sans être refait
Gendarmes et suite monotone bornée (`suites`) ; ordre et inégalité de la moyenne (`primitives`, `integration-parties`) ; volume autour de (Ox) par tranches (`integration-parties`) ; théorème des accroissements finis (`reciproque`) ; F′ = f et changement de variable donné (`integrales-sm`).

### 1.3 Hors de cette leçon
- La preuve du théorème pour f seulement continue : admise. La preuve est faite pour f monotone, le cas dessiné.
- Les autres méthodes d'approximation (trapèzes, milieux) : hors cadre.
- Les relations de récurrence entre intégrales (I_{n+1} en fonction de I_n par parties) : `integration-parties` ; G5 en tire une forme.

### 1.4 Honnêteté sur le poids
Une somme de Riemann est tombée dans **4** des sujets lus (2023 N, 2024 N, 2024 R, 2025 N), pour 0,5 à 1 point en propre et davantage par ses suites. Aucun sujet lu ne prend un segment autre que [0 ; 1], sauf 2024 N (pas β/n). **Aucun** ne demande un volume autour de (Oy) : deux étapes suffisent, parce que le cadre écrit « l'un des deux axes ».

## 2. La chaîne des idées

1. **Beaucoup de petits termes.** Chacun tend vers 0, mais il y en a n : on ne peut pas conclure terme à terme.
2. **Une somme est une aire.** n rectangles de largeur 1/n.
3. **Deux escaliers.** L'un au-dessus, l'autre au-dessous ; leur écart se range dans une seule colonne, qui s'amincit.
4. **Lire une somme.** Sortir 1/n, faire apparaître k/n, nommer f, nommer le segment.
5. **Tranche par tranche.** Encadrer sur [k ; k+1], puis ajouter : c'est l'outil des suites d'intégrales.
6. **Une suite d'intégrales.** Son sens, sa borne, sa limite se lisent sous le signe ∫.
7. **L'autre axe.** Autour de (Oy), on coupe en hauteur : le rayon est x.
8. **La copie.** 2024 rattrapage commenté ; 2023, 2025, 2024 et 2022, que l'élève mène.

## 3. La figure-clé : deux escaliers se referment

| Scène | Copiée de | Sert à |
|---|---|---|
| `aire` | `aire` (`primitives-scenes-a.js`), jeux ajoutés `esc`, `esc2`, `pui`, `dec` ; les rectangles sont ses polygones | `rectangles` à `intervalle`, `suite` à `tranche`, `seul-corde` |
| `miroir` | `miroir` (`integration-parties-scenes-a.js`), avec `vol` et le pli dans y = x | `volume-oy`, `volume-calcul` |
| `table` | `table` (`suites-scenes-b.js`), modes ajoutés `un` et `lignes` | `enigme`, `rappel`, la copie du bac |
| `savoir`, `end` | `primitives-scenes-a.js`, `-c.js` | `savoir`, `fin` |

Aucun type nouveau. **Le moteur d'`aire` a six polygones** : au-delà, un escalier est un seul polygone à plusieurs sous-tracés (`sub`, déjà accepté). Repli si 50 marches ne se lisent pas à 390 px : s'arrêter à n = 20.

**Le jeu principal, `esc`** : f(x) = x² sur [0 ; 1]. Paramètres : `n` (4 à 50), `dr` (escalier de droite), `ga` (escalier de gauche), `ec` (les écarts), `col` (0 à 1 : les écarts glissent dans la dernière colonne).

| Pas | Ce qui change | Étape |
|---|---|---|
| 1 | la région sous x², coupée en 4 bandes | `rectangles` |
| 2 | pari ; puis les 4 rectangles de droite | `rectangles` |
| 3 | un seul rectangle, le troisième, s'éclaire | `terme` |
| 4 | les 4 rectangles de gauche (le premier est plat) | `gauche` |
| 5 | les écarts entre les deux escaliers s'éclairent | `ecart` |
| 6 | pari ; puis ils glissent dans la dernière colonne et l'emplissent | `ecart` |
| 7 | l'élève pousse n : la colonne s'amincit | `ecart` |
| 8 | la région reste seule entre les deux escaliers | `gendarmes` |
| 9 | la courbe change : 1/(1+x²), escalier de droite | `lire-u` |
| 10 | les rectangles perdent leur largeur : des segments de hauteur f(k/n) | `sans-facteur` |
| 11 | l'axe s'allonge : [1 ; 3], pas 2/n | `intervalle` |

**Garde (M9)** : aucune valeur de somme n'est écrite avant la réponse ; `col` 0 avant `ecart` ; à `enigme`, le tableau n'a que u₁ et u₂.
**Mouvement réduit** : l'état final. **Immobilité (M7)** : `lire-autre` à `sans-facteur` gardent la courbe sous les yeux ; dans la copie, chaque réponse écrit une ligne.
**Outils** (`integrales-sm-2-outils.js`) : `somme(f, a, b, n, cote)`, comparée à l'intégrale exacte et à la borne (b−a)|f(b)−f(a)|/n quand f est monotone.

## 4. Les 34 étapes

P = pari ; Q = question, second essai après l'indice ; D = l'élève choisit une ligne ; ✓ la bonne ; C1 à C13 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `savoir`, une ligne : « ∫₀¹ 1/(1 + x²) dx ».
- Texte : « Un rappel qui servira toute la leçon. » « Que vaut $\int_0^1 \frac{1}{1+x^2}\,dx$ ? »
- ✓ « π/4 » : « Oui : arctan 1 − arctan 0. »
- ✗ « ln 2 » : « Ce serait avec 1/(1 + x). Ici, x est au carré. » Indice : « Quelle fonction a pour dérivée 1/(1 + x²) ? »
- ✗ « 1/2 » : « C'est la hauteur en x = 1, pas l'aire. » Indice : « Quelle fonction a pour dérivée 1/(1 + x²) ? »

### Partie 1. Une somme est une aire

**2. `enigme`, P**
- Scène : `table` : u₁ = 1/2 ; u₂ = 2/5 + 2/8 = 0,65 ; les autres lignes vides.
- Texte : « Pour n ≥ 1, $u_n=\sum_{k=1}^{n}\frac{n}{n^2+k^2}$. » « Chaque terme est plus petit que 1/n : il tend vers 0. » « Et la somme u_n ? »
- « Elle tend vers 0 aussi » (C1) : « Les termes diminuent, mais il y en a de plus en plus. »
- « Elle tend vers +∞ » (C2) : « Il y a n termes, chacun plus petit que 1/n : la somme ne dépasse pas 1. »
- « Elle tend vers un nombre non nul » (`vrai`) : « Oui : n termes entre 1/(2n) et 1/n donnent une somme entre 1/2 et 1. »
- Après : u₁₀ ≈ 0,76 ; u₁₀₀ ≈ 0,78. « Quel nombre ? Il faut regarder cette somme autrement : comme une aire. »

**3. `rectangles`, P** · figure-clé, pas 1 et 2
- Scène : la région sous x² sur [0 ; 1], coupée en quatre bandes de largeur 1/4 ; aucun rectangle.
- Texte : « Dans chaque bande, on dresse un rectangle. » « Sa hauteur est celle de la courbe **au bord droit** de la bande. » « L'aire des quatre rectangles, comparée à celle de la région ? »
- « Plus petite » (C3) : « Ce serait au bord gauche. x² monte : à droite, la hauteur est la plus grande. »
- « Égale » : « Chaque rectangle a un coin qui dépasse. »
- « Plus grande » (`vrai`) : « Oui : x² est croissante, le bord droit est le plus haut. »
- Après : les rectangles se dressent. « Si f décroît, c'est l'inverse. »

**4. `terme`, Q** · pas 3
- Scène : le troisième rectangle seul ; les abscisses 2/4 et 3/4.
- Texte : « f(x) = x². » « Quelle est l'aire du troisième rectangle ? »
- ✓ « (1/4) × (3/4)² » : « Oui : largeur 1/4, hauteur f(3/4). »
- ✗ « (3/4)² » (C4) : « C'est la hauteur. Il manque la largeur. » Indice : « Largeur fois hauteur : quelle est la largeur ? »
- ✗ « (1/4) × 3² » (C5) : « La hauteur se lit en 3/4, pas en 3. » Indice : « À quelle abscisse est le bord droit ? »
- Après : « Les quatre : $\frac14\sum_{k=1}^{4} f\left(\frac k4\right)=\frac{15}{32}$. Le signe Σ dit : fais varier k, et ajoute. »

**5. `gauche`, Q** · pas 4
- Scène : la région, quatre bandes ; les quatre rectangles de droite en pointillé.
- Texte : « Même chose, avec la hauteur **au bord gauche**. » « Dans $\frac14\sum f\left(\frac k4\right)$, k va de… »
- ✓ « 0 à 3 » : « Oui : les bords gauches sont 0, 1/4, 2/4, 3/4. »
- ✗ « 1 à 4 » (C6) : « Ce sont les bords droits. » Indice : « Quel est le bord gauche de la première bande ? »
- ✗ « 0 à 4 » (C6) : « Cela ferait cinq rectangles. » Indice : « Combien y a-t-il de bandes ? »
- Après : « $v_4=\frac{7}{32}$ et $u_4=\frac{15}{32}$. La région est entre les deux : $v_4\le\int_0^1 x^2\,dx\le u_4$. »

**6. `ecart`, P** · pas 5 à 7, geste de l'élève après la réponse (`ctl: n`)
- Scène : les deux escaliers pour n = 4, les écarts éclairés ; l'écart total 1/4 écrit.
- Texte : « Entre les deux escaliers, quatre petits rectangles. » « Leur aire totale est 1/4. » « Et avec 100 bandes ? »
- « 1/4 encore » : « Il y a plus de morceaux, mais bien plus petits. »
- « 1/100 » (`vrai`) : « Oui : tous les écarts s'empilent dans une seule colonne, de largeur 1/100 et de hauteur 1. »
- « 1/10 000 » : « La colonne garde sa hauteur. Seule sa largeur diminue. »
- Après : les écarts glissent dans la dernière colonne ; l'élève pousse n. « **u_n − v_n = (1/n) × (f(1) − f(0)).** »

**7. `gendarmes`, D, l'élève choisit la ligne** · pas 8
- Scène : la copie : « f est croissante et continue sur [0 ; 1]. On pose I = ∫₀¹ f(x) dx. » ; « v_n ≤ I ≤ u_n » ; « u_n − v_n = (f(1) − f(0))/n » ; une ligne vide.
- Texte : « On veut prouver que u_n tend vers I. » « Quelle est la ligne décisive ? »
- ✓ « 0 ≤ u_n − I ≤ (f(1) − f(0))/n » : « Oui : u_n − I est coincé entre 0 et un nombre qui tend vers 0. »
- ✗ « u_n ≥ I, donc u_n tend vers I » (C7) : « Être au-dessus ne suffit pas : I + 1 aussi est au-dessus. » Indice : « Combien de gendarmes faut-il ? »
- ✗ « u_n − v_n tend vers 0, donc u_n tend vers 0 » (C7) : « C'est l'écart qui tend vers 0, pas u_n. » Indice : « Entre quoi et quoi est I ? »
- Après, le théorème : « **Si f est continue sur [0 ; 1], alors $\frac1n\sum_{k=1}^{n} f\left(\frac kn\right)$ et $\frac1n\sum_{k=0}^{n-1} f\left(\frac kn\right)$ tendent vers $\int_0^1 f(x)\,dx$.** Nous l'avons prouvé pour f croissante ; pour f continue, il est admis. »

### Partie 2. Lire une somme

**8. `lire-u`, Q** · pas 9
- Scène : la courbe de 1/(1 + x²) sur [0 ; 1], sans rectangle ; à côté, un seul terme : n/(n² + k²).
- Texte : « Retour à l'énigme. » « On cherche 1/n fois une fonction de k/n. » « Mets n² en facteur en bas. Que devient $\frac{n}{n^2+k^2}$ ? »
- ✓ « $\frac1n\times\frac{1}{1+(k/n)^2}$ » : « Oui : la largeur 1/n, la hauteur f(k/n). »
- ✗ « $\frac{1}{1+(k/n)^2}$ » (C4) : « n sur n² laisse 1/n. » Indice : « Teste avec n = 2 et k = 1. »
- ✗ « $\frac1n\times\frac{1}{1+k^2}$ » (C5) : « k² divisé par n², c'est (k/n)². » Indice : « Teste avec n = 2 et k = 1. »
- Après : les rectangles se dressent. « f(x) = 1/(1 + x²) est continue sur [0 ; 1], donc u_n tend vers ∫₀¹ f = **π/4**. L'énigme est réglée. »

**9. `lire-autre`, Q**
- Scène : `table` : « $t_n=\sum_{k=1}^{n}\frac{k}{n^2+k^2}$ ».
- Texte : « Même méthode, autre somme. » « Quelle fonction f reconnais-tu, avec 1/n devant ? »
- ✓ « $\frac{x}{1+x^2}$ » : « Oui : k/n² = (1/n) × (k/n). La limite est (1/2) ln 2. »
- ✗ « $\frac{1}{1+x^2}$ » (C5) : « Tu as laissé k au dehors. Il doit devenir k/n. » Indice : « Divise en haut et en bas par n². Que devient k ? »
- ✗ « $\frac{x^2}{1+x^2}$ » (C5) : « En haut il y a k, pas k². » Indice : « Divise en haut et en bas par n². Que devient k ? »

**10. `sans-facteur`, P** · pas 10
- Scène : la courbe 1/(1 + x²), des segments verticaux aux abscisses k/n, sans largeur ; n = 10.
- Texte : « $s_n=\sum_{k=1}^{n}\frac{1}{1+(k/n)^2}$. » « On reconnaît la même fonction f. » « Vers quoi s_n va-t-elle ? »
- « π/4 » (C4) : « Ce serait avec 1/n devant. Sans largeur, ce ne sont plus des aires. »
- « +∞ » (`vrai`) : « Oui : n termes, tous au moins égaux à 1/2. s_n = n × u_n. »
- « 0 » (C1) : « Ici, les termes ne tendent même pas vers 0. »
- Après : « **Cherche 1/n avant tout.** »

**11. `indices`, Q**
- Scène : l'escalier de droite pour n = 10 ; à côté : « $\frac{1}{n+1}\sum_{k=1}^{n} f\left(\frac kn\right)$ ».
- Texte : « Un sujet écrit 1/(n + 1) au lieu de 1/n. » « f est continue sur [0 ; 1]. » « Quelle est la limite ? »
- ✓ « ∫₀¹ f(x) dx » : « Oui, la même : $\frac{1}{n+1}=\frac{n}{n+1}\times\frac1n$, et n/(n+1) tend vers 1. »
- ✗ « ∫₀¹ f(x) dx, diminuée d'un peu » (C8) : « La somme est plus petite pour chaque n. L'écart, lui, tend vers 0. » Indice : « Vers quoi tend n/(n + 1) ? »
- ✗ « 0 » (C1) : « 1/(n+1) tend vers 0, mais la somme a n termes. » Indice : « Vers quoi tend n/(n + 1) ? »
- Après : « De même, ajouter ou retirer un terme f(0)/n ne change pas la limite. »

**12. `intervalle`, Q** · pas 11
- Scène : la courbe de √x sur [0 ; 4] ; aucune bande.
- Texte : « $\frac2n\sum_{k=1}^{n}\sqrt{1+\frac{2k}{n}}$ : le pas est 2/n. » « Quand k va de 1 à n, où vont les abscisses 1 + 2k/n ? » « Quelle est la limite ? »
- ✓ « $\int_1^3 \sqrt x\,dx$ » : « Oui : on part de 1, et n pas de 2/n font 2. »
- ✗ « $\int_0^2 \sqrt x\,dx$ » (C9) : « La longueur est bonne, pas le départ. » Indice : « Remplace k par 0, puis par n. »
- ✗ « $\int_1^2 \sqrt x\,dx$ » (C9) : « Le départ est bon, mais le pas est 2/n. » Indice : « Remplace k par 0, puis par n. »
- Après, la forme du cadre : « **$\frac{b-a}{n}\sum_{k=1}^{n} f\left(a+k\frac{b-a}{n}\right)$ tend vers $\int_a^b f(x)\,dx$.** »

**13. `pas-beta`, Q** · tag « Sciences mathématiques, 2024 normale » · 2-a (0,5)
- Scène : `table` : l'énoncé : « Pour tout $n \in \mathbb{N}^{*}$, on pose : $S_n = \dfrac{1}{n}\displaystyle\sum_{k=1}^{k=n} F^{-1}\!\left(\dfrac{k}{n}\beta\right)$ » ; « F⁻¹ est continue sur [0 ; β] ».
- Texte : « Les abscisses vont de 0 à β, avec un pas β/n. » « Mais devant la somme, il y a 1/n. » « Quelle est la limite ? »
- ✓ « $\frac1\beta\int_0^\beta F^{-1}(t)\,dt$ » : « Oui : 1/n = (1/β) × (β/n). »
- ✗ « $\int_0^\beta F^{-1}(t)\,dt$ » (C9) : « Il faudrait β/n devant la somme. » Indice : « Écris 1/n avec β/n. »
- ✗ « $\int_0^1 F^{-1}(t)\,dt$ » (C9) : « Les abscisses vont jusqu'à β. » Indice : « Remplace k par n. »

**14. `rappel`, Q, « Vérifie »** (pause)
- Scène : `table`, une ligne.
- Texte : « Pause. Sans regarder en arrière. » « $z_n=\sum_{k=1}^{n}\frac{1}{n+k}$. » « Quelle est sa limite ? »
- ✓ « ln 2 » : « Oui : (1/n) × 1/(1 + k/n), donc ∫₀¹ dx/(1 + x). »
- ✗ « 0 » (C1) : « Chaque terme tend vers 0, mais il y en a n. » Indice : « Mets n en facteur en bas. »
- ✗ « 1/2 » : « C'est la valeur du plus petit terme, multipliée par n. » Indice : « Mets n en facteur en bas. »

### Partie 3. Des suites d'intégrales

**15. `suite`, P**
- Scène : les courbes de xⁿ/(1 + x) sur [0 ; 1] pour n = 1 et n = 2, la région sous la seconde ; le point (1 ; 1/2).
- Texte : « $I_n=\int_0^1 \frac{x^n}{1+x}\,dx$. » « En x = 1, la hauteur vaut toujours 1/2. » « Quand n grandit, l'aire I_n… »
- « tend vers 1/2 » (C10) : « 1/2 est la hauteur en un seul point. Un point n'a pas de largeur. »
- « tend vers 0 » (`vrai`) : « Oui : la courbe s'écrase partout, sauf au bout. »
- « ne change pas » : « Regarde en x = 1/2 : la hauteur est divisée par 2 à chaque pas. »
- Après : n passe à 5, puis 20. « Reste à le prouver. »

**16. `suite-sens`, D, l'élève choisit la ligne**
- Scène : la copie : « $I_{n+1}-I_n=\int_0^1 \frac{x^{n}(x-1)}{1+x}\,dx$ » ; une ligne vide ; « Donc (I_n) est décroissante. »
- Texte : « On étudie le sens de variation. » « Quelle ligne manque ? »
- ✓ « Sur [0 ; 1], x − 1 ≤ 0 » : « Oui : tout le reste est positif, donc l'intégrale est négative ou nulle. »
- ✗ « On a n + 1 ≥ n » (C11) : « Un exposant plus grand donne ici un nombre plus petit : (1/2)³ < (1/2)². » Indice : « Quel facteur peut être négatif sur [0 ; 1] ? »
- ✗ « La fonction x ↦ xⁿ est croissante » (C11) : « Cela parle de x qui change. Ici, c'est n qui change. » Indice : « Quel facteur peut être négatif sur [0 ; 1] ? »
- Après : « **On compare les fonctions sous ∫, sur le même intervalle.** »

**17. `suite-borne`, Q**
- Scène : la même copie ; trois majorations.
- Texte : « Pour n ≥ 1, ces trois majorations sont vraies. » « Laquelle prouve que I_n tend vers 0 ? »
- ✓ « I_n ≤ 1/(n + 1) » : « Oui : 1/(1 + x) ≤ 1, donc I_n ≤ ∫₀¹ xⁿ dx = 1/(n + 1). Et I_n ≥ 0. »
- ✗ « I_n ≤ I₁ » (C7) : « Vrai, car (I_n) décroît. Mais I₁ est un nombre fixe, non nul. » Indice : « Lequel des trois majorants tend vers 0 ? »
- ✗ « I_n ≤ 1/2 » (C7) : « Vrai, mais 1/2 ne tend pas vers 0. » Indice : « Lequel des trois majorants tend vers 0 ? »

**18. `approcher`, Q**
- Scène : les courbes de 1 − t, 1/(1 + t) et 1 − t + t² près de 0.
- Texte : « Pour t ≥ 0 : $1-t\le\frac{1}{1+t}\le 1-t+t^2$. » « On intègre de 0 à x, avec x ≥ 0. » « Qu'obtient-on à gauche ? »
- ✓ « x − x²/2 ≤ ln(1 + x) » : « Oui : on intègre chaque membre, entre les mêmes bornes. »
- ✗ « 1 − x ≤ ln(1 + x) » (C12) : « Tu as remplacé t par x sans intégrer. En x = 0 : 1 ≤ 0, faux. » Indice : « Quelle est la primitive de 1 − t nulle en 0 ? »
- ✗ « 1 − x²/2 ≤ ln(1 + x) » (C12) : « Le 1 aussi s'intègre. En x = 0 : 1 ≤ 0, faux. » Indice : « Quelle est la primitive de 1 − t nulle en 0 ? »
- Après : « À droite : ln(1 + x) ≤ x − x²/2 + x³/3. Avec x = 0,1 : 0,095 ≤ ln 1,1 ≤ 0,0954. **Une intégrale donne une valeur approchée, avec son erreur.** »

**19. `tranche`, Q**
- Scène : une courbe positive **décroissante** ; la bande de k à k + 1, sa région hachurée.
- Texte : « f est décroissante. » « La bande a pour largeur 1. » « Quel encadrement est juste ? »
- ✓ « f(k+1) ≤ ∫ ≤ f(k) » : « Oui : sur la bande, f(k+1) ≤ f(t) ≤ f(k). »
- ✗ « f(k) ≤ ∫ ≤ f(k+1) » (C3) : « Ce serait pour f croissante. » Indice : « Quel bord est le plus haut ? »
- ✗ « 0 ≤ ∫ ≤ f(k+1) » (C3) : « f(k+1) est la hauteur la plus basse de la bande. » Indice : « Quel bord est le plus haut ? »
- Après : deux rectangles, dessous et dessus. « On ajoute ces lignes de k = 0 à n − 1 : Chasles recolle les intégrales. »

### Partie 4. L'autre axe

**20. `volume-oy`, P**
- Scène : `miroir` : la courbe y = x² sur [0 ; 1] ; la région entre la courbe et l'axe (Oy) ; une tranche horizontale à la hauteur y.
- Texte : « Cette région tourne autour de l'axe des ordonnées. » « On obtient un bol plein. » « À la hauteur y, la tranche est un disque. Quel est son rayon ? »
- « y » (C13) : « y est la hauteur de la tranche. Le rayon se mesure depuis l'axe. »
- « y² » (C13) : « Tu as calculé f(y). Ici, on connaît la hauteur, on cherche x. »
- « √y » (`vrai`) : « Oui : le rayon est x, et y = x² donne x = √y. »
- Après : la figure se plie dans y = x : l'axe (Oy) devient (Ox), et la courbe devient x = √y. « C'est la leçon d'avant, vue dans un miroir. »

**21. `volume-calcul`, Q**
- Scène : la figure pliée ; « V = π ∫₀¹ (rayon)² dy ».
- Texte : « y va de 0 à 1, le rayon est √y. » « Que vaut V, en u.v. ? »
- ✓ « π/2 » : « Oui : π ∫₀¹ y dy. »
- ✗ « π/5 » (C13) : « C'est π ∫₀¹ x⁴ dx : la rotation autour de (Ox). » Indice : « Quel est le carré de √y ? »
- ✗ « 2π/3 » : « C'est π ∫₀¹ √y dy : tu as oublié le carré. » Indice : « Quel est le carré de √y ? »
- Après : « **Autour de (Oy) : on écrit x en fonction de y, et V = π ∫ x² dy.** »

### Partie 5. Au bac (sans calculatrice)

**22. `bac-geste`, Q** · tag « Sciences mathématiques, 2024 rattrapage »
- Scène : l'énoncé : « Pour tout entier $n \geq 1$, on pose : $w_n = \displaystyle\sum_{k=1}^{k=n} \left( e^{\frac{n}{n^2+k^2}} - 1 \right)$ » ; « u_n tend vers π/4 (question 1) ».
- Texte : « L'exercice vaut 3,5 points. Sa question 1, c'est notre énigme. » « On veut la limite de w_n. » « Quel est le premier geste ? »
- ✓ « Comparer w_n à u_n » : « Oui : pour x petit, e^x − 1 est proche de x. »
- ✗ « Reconnaître 1/n dans w_n » (C4) : « Aucun 1/n ne sort : il est enfermé dans l'exponentielle. » Indice : « Que ressemble e^x − 1 quand x est petit ? »
- ✗ « Prendre la limite de chaque terme » (C1) : « Chaque terme tend vers 0, et cela ne dit rien. » Indice : « Que ressemble e^x − 1 quand x est petit ? »
- Après : « Question 3 : pour x dans [0,1], 0 ≤ e^x − 1 − x ≤ (e/2)x². Elle se prouve en intégrant e^t − 1 ≤ e·t de 0 à x, comme dans `approcher`. »

**23. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · 4-a (0,25)
- Scène : la copie : « Question 3-b : 0 ≤ e^x − 1 − x ≤ (e/2) x² pour x dans [0,1]. » ; « On pose x = n/(n² + k²). » ; une ligne vide ; « On ajoute pour k de 1 à n. »
- Texte : « « Montrer que pour tout entier $n \geq 1$, on a : $0 \leq w_n - u_n \leq \dfrac{e}{2} \displaystyle\sum_{k=1}^{k=n} \left( \frac{n}{n^2+k^2} \right)^2$ » » « Quelle ligne permet d'utiliser la question 3-b ? »
- ✓ « 0 ≤ n/(n² + k²) ≤ n/n² ≤ 1 » : « Oui : ce nombre est bien dans [0,1], pour chaque k. »
- ✗ « n/(n² + k²) tend vers 0 » (C1) : « Une limite ne dit rien pour n = 1. » Indice : « Pour quels x la question 3-b est-elle vraie ? »
- ✗ « n/(n² + k²) est positif » : « Il faut aussi qu'il ne dépasse pas 1. » Indice : « Pour quels x la question 3-b est-elle vraie ? »

**24. `bac-tranche`, D** · 4-b et 4-c (0,25 + 0,25)
- Scène : la courbe de φ(x) = (1 + x²)⁻², la bande de (k−1)/n à k/n.
- Texte : « φ est strictement décroissante sur [0,1]. » « On veut minorer $\int_{\frac{k-1}{n}}^{\frac{k}{n}}\varphi(x)\,dx$. » « Sur cette bande, on écrit… »
- ✓ « φ(x) ≥ φ(k/n) » : « Oui : le bord droit est le plus bas. On intègre : la largeur est 1/n. »
- ✗ « φ(x) ≤ φ(k/n) » (C3) : « φ décroît : au bord droit, elle est minimale. » Indice : « Quel bord est le plus bas ? »
- ✗ « φ(x) ≥ φ((k−1)/n) » (C3) : « Au bord gauche, elle est maximale. » Indice : « Quel bord est le plus bas ? »
- Après : « Donc $\frac1n\left(1+\left(\frac kn\right)^2\right)^{-2}\le\int_{\frac{k-1}{n}}^{\frac kn}\left(1+x^2\right)^{-2}dx$. »

**25. `bac-fin`, Q** · 5-a et 5-b (0,5 + 0,5)
- Scène : la copie : « $\left(\frac{n}{n^2+k^2}\right)^2=\frac1n\times\frac1n\varphi\left(\frac kn\right)$ » ; « On ajoute, avec 4-c et la question 2 : $0\le w_n-u_n\le\frac{e}{2n}$ ».
- Texte : « « En déduire que la suite $(w_n)_{n\geq 1}$ est convergente et déterminer sa limite. » » « Quelle est cette limite ? »
- ✓ « π/4 » : « Oui : w_n − u_n tend vers 0, et u_n tend vers π/4. »
- ✗ « 0 » (C7) : « C'est la limite de w_n − u_n. » Indice : « Écris w_n = u_n + (w_n − u_n). »
- ✗ « e/2 » (C7) : « e/(2n) tend vers 0, pas vers e/2. » Indice : « Écris w_n = u_n + (w_n − u_n). »
- Après, la copie entière : « première ligne : f continue sur [0 ; 1] ; pas décisif : l'encadrement ; conclusion : le théorème des gendarmes, nommé. »

**26. `seul-corde`, Q** · tag « Sciences mathématiques, 2023 normale » · 1-b (0,25) ; à toi
- Scène : la courbe de e^x sur [0 ; 1], les points M_k et M_{k+1}, la corde ; l'énoncé : « $e^{\frac{k+1}{n}} - e^{\frac{k}{n}} = \dfrac{1}{n}\,e^{c_k}$ » (question 1-a, donnée).
- Texte : « « Montrer que : $\forall k \in \{0\,;1\,;\ldots\,;(n-1)\}\ ;\quad M_kM_{k+1} = \dfrac{1}{n}\sqrt{1 + e^{2c_k}}$ » » « Quelle ligne vient avant ? »
- ✓ « $M_kM_{k+1}^2=\frac{1}{n^2}+\frac{1}{n^2}e^{2c_k}$ » : « Oui : écart des abscisses au carré, plus écart des ordonnées au carré. »
- ✗ « $M_kM_{k+1}^2=\frac{1}{n}+\frac{1}{n}e^{2c_k}$ » : « 1/n aussi se met au carré. » Indice : « Quel est le carré de 1/n ? »
- ✗ « $M_kM_{k+1}^2=\frac{1}{n^2}+\frac{1}{n^2}e^{c_k}$ » : « Le carré de e^{c} est e^{2c}. » Indice : « Quel est le carré de e^{c} ? »
- Après : « exp est croissante, donc k/n < c_k < (k+1)/n donne l'encadrement de 1-c (0,5). »

**27. `seul-somme`, Q** · 2-a et 2-b (0,5 + 0,5)
- Scène : « $\dfrac{1}{n}\displaystyle\sum_{k=0}^{n-1}\sqrt{1 + e^{\frac{2k}{n}}} \le S_n \le \dfrac{1}{n}\displaystyle\sum_{k=1}^{n}\sqrt{1 + e^{\frac{2k}{n}}}$ »
- Texte : « Les deux sommes ont la même fonction f. » « Laquelle ? »
- ✓ « $f(x)=\sqrt{1+e^{2x}}$ » : « Oui : 2k/n = 2 × (k/n). »
- ✗ « $f(x)=\sqrt{1+e^{x}}$ » (C5) : « En k/n, tu aurais e^{k/n}. » Indice : « Calcule f(k/n) avec ta réponse. »
- ✗ « $f(x)=\sqrt{1+e^{2x/n}}$ » (C5) : « f ne doit pas contenir n. » Indice : « Calcule f(k/n) avec ta réponse. »

**28. `seul-justifier`, Q** · 2-b, la rédaction
- Scène : la copie : une ligne vide ; « Donc les deux sommes tendent vers ∫₀¹ f(x) dx. » ; « Donc S_n aussi, d'après le théorème des gendarmes. »
- Texte : « « En déduire que : $\displaystyle\lim_{n \to +\infty} S_n = \int_0^1 \sqrt{1 + e^{2x}}\ dx$ » » « Quelle première ligne donne le droit d'écrire la suite ? »
- ✓ « f est continue sur [0 ; 1] » : « Oui : c'est l'hypothèse du théorème. »
- ✗ « f est positive sur [0 ; 1] » : « Vrai, mais le théorème ne le demande pas. » Indice : « Relis l'hypothèse du théorème. »
- ✗ « S_n est une somme de Riemann » : « S_n est entre deux sommes de Riemann. Elle n'en est pas une. » Indice : « Relis l'hypothèse du théorème. »
- Après : « S_n est la longueur d'une ligne brisée posée sur la courbe. »

**29. `seul-2025`, Q** · tag « Sciences mathématiques, 2025 normale » · III-2 (0,5)
- Scène : « $S_n = \dfrac{1}{n+1}\displaystyle\sum_{k=1}^{k=n} \dfrac{k}{n}\,f\!\left(\dfrac{k}{n}\right)$ » (III-1-a) ; « f est continue sur ℝ ».
- Texte : « « Montrer que la suite $(S_n)_{n \in \mathbb{N}}$ est convergente et déterminer sa limite. » » « Vers quelle intégrale S_n tend-elle ? »
- ✓ « $\int_0^1 x f(x)\,dx$ » : « Oui : la fonction est x f(x), et n/(n+1) tend vers 1. »
- ✗ « $\int_0^1 f(x)\,dx$ » (C5) : « Le facteur k/n fait partie de la fonction. » Indice : « Remplace k/n par x partout. »
- ✗ « $\int_0^1 x f(x^2)\,dx$ » (C5) : « k/n est dans f une seule fois. » Indice : « Remplace k/n par x partout. »

**30. `seul-1-moins-x`, Q** · III-1-b (0,5)
- Scène : « f(1 − x) = f(x) » ; « J = ∫₀¹ x f(x) dx ».
- Texte : « « (On pourra effectuer le changement de variables : $t = 1 - x$) » » « dt = −dx, et t va de 1 à 0. » « Que devient J ? »
- ✓ « $\int_0^1 (1-t)f(t)\,dt$ » : « Oui : le signe moins remet les bornes à l'endroit. »
- ✗ « $-\int_0^1 (1-t)f(t)\,dt$ » : « Tu as compté le signe, mais déjà retourné les bornes. J est positif. » Indice : « ∫₁⁰ et ∫₀¹ : quel signe entre les deux ? »
- ✗ « $\int_0^1 (1+t)f(t)\,dt$ » : « t = 1 − x donne x = 1 − t. » Indice : « Écris x en fonction de t. »
- Après : « J = ∫₀¹ f − J, donc J = (1/2)∫₀¹ f = ∫₀^{1/2} f : la limite est $\frac{1}{\sqrt e}\left(\arctan\sqrt e-\frac\pi4\right)$, trouvée dans la leçon d'avant. »

**31. `seul-u-reciproque`, Q** · tag « Sciences mathématiques, 2024 normale » · 2-b (0,5) et 2-c (0,5)
- Scène : « ℓ = (1/β) ∫₀^β F⁻¹(t) dt » ; « F(x) = ∫₀ˣ e^{t²} dt ».
- Texte : « « (On pourra effectuer le changement de variable $u = F^{-1}(t)$) » » « Alors t = F(u), et u va de 0 à 1. » « Que vaut dt ? »
- ✓ « e^{u²} du » : « Oui : F′(u) = e^{u²}. »
- ✗ « 2u e^{u²} du » : « F′ est e^{u²}, pas sa dérivée. » Indice : « La pente de F est la hauteur de quelle fonction ? »
- ✗ « F(u) du » : « dt = F′(u) du. » Indice : « Dérive t par rapport à u. »
- Après : « $\ell=\frac1\beta\int_0^1 u\,e^{u^2}\,du=\frac{e-1}{2\beta}$. »

**32. `seul-telescope`, Q** · tag « Sciences mathématiques, 2022 normale » · E-1 (0,25 + 0,5)
- Scène : la courbe décroissante de f, f(0) = 1/2 ; l'énoncé : « $\Delta_k = f(k) - \displaystyle\int_k^{k+1} f(t)\,dt$ » ; « $0 \le \Delta_k \le f(k) - f(k+1)$ » (1-a).
- Texte : « « En déduire que : $\left(\forall n \in \mathbb{N}^{*}\right)\ ;\quad 0 \le S_n \le \dfrac{1}{2}$ » » « S_n est la somme des Δ_k, de k = 0 à n − 1. » « Que donne la somme des f(k) − f(k+1) ? »
- ✓ « f(0) − f(n) » : « Oui : tout se simplifie, sauf le premier et le dernier. Et f(n) ≥ 0, donc S_n ≤ f(0) = 1/2. »
- ✗ « f(0) − f(n − 1) » (C6) : « Le dernier terme est f(n−1) − f(n). » Indice : « Écris la somme pour n = 3. »
- ✗ « f(1) − f(n) » (C6) : « k commence à 0. » Indice : « Écris la somme pour n = 3. »

**33. `seul-limite-l`, Q** · E-2 (0,25 + 0,25 + 0,25)
- Scène : « Δ_k ≥ 0 » ; « S_{n+1} − S_n = Δ_n » ; « S₁ = f(0) − ∫₀¹ f = 3/2 − 2 ln 2 ».
- Texte : « La suite (S_n) est croissante et majorée par 1/2 : elle converge vers ℓ. » « « $\dfrac{3}{2} - 2\ln 2 \le \ell \le \dfrac{1}{2}$ » » « D'où vient l'inégalité de gauche ? »
- ✓ « De S_n ≥ S₁ » : « Oui : la suite est croissante, donc sa limite dépasse son premier terme. »
- ✗ « De S_n ≥ 0 » : « Cela donne ℓ ≥ 0 seulement, et 3/2 − 2 ln 2 > 0. » Indice : « Quel terme vaut 3/2 − 2 ln 2 ? »
- ✗ « De S_n ≤ 1/2 » : « Cela donne l'inégalité de droite. » Indice : « Quel terme vaut 3/2 − 2 ln 2 ? »

### Partie 6. Bilan

**34. `fin`**
- Quatre lignes : « Chaque terme tend vers 0 : on ne sait rien de la somme. » · « Sors 1/n, écris k/n, nomme f et le segment, dis que f est continue. » · « Une suite d'intégrales se compare sous le signe ∫. » · « Une valeur approchée se donne avec son erreur. »
- Une phrase d'honnêteté : « Le volume autour de (Oy) est au programme ; nous ne l'avons vu dans aucun des sujets SM lus. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Limite terme à terme : chaque terme tend vers 0, donc la somme aussi | `enigme` | `sans-facteur`, `indices`, `rappel`, `bac-geste`, `bac-copie` | G2, G8 |
| C2 | De plus en plus de termes, donc +∞ | `enigme` | | G2 |
| C3 | Bord haut et bord bas inversés (f croissante ou non) | `rectangles` | `tranche`, `bac-tranche` | G1, G7 |
| C4 | Le facteur 1/n oublié (`riemann-facteur-un-sur-n-oublie`) | `sans-facteur` | `terme`, `lire-u`, `bac-geste` | G1, G2 |
| C5 | f mal lue : k au lieu de k/n, facteur laissé dehors (`riemann-somme-mal-identifiee`) | `lire-u` | `terme`, `lire-autre`, `seul-somme`, `seul-2025` | G2 |
| C6 | Un terme de trop ou de moins dans la somme | `gauche` | `seul-telescope` | G1, G6 |
| C7 | Une seule inégalité, ou un majorant qui ne tend pas vers la bonne limite, suffit | `gendarmes` | `suite-borne`, `bac-fin` | G5, G8 |
| C8 | Changer un indice ou 1/(n+1) change la limite (`riemann-bornes-indices-changent-limite`) | `indices` | | G2 |
| C9 | Le segment ou le pas mal lus | `intervalle` | `pas-beta` | G3 |
| C10 | La hauteur en un point décide de l'aire | `suite` | | G5 |
| C11 | On compare n et n+1 au lieu des fonctions | `suite-sens` | | G5 |
| C12 | Remplacer t par x au lieu d'intégrer | `approcher` | | G7 |
| C13 | Autour de (Oy), garder f(y) ou x comme variable | `volume-oy` | `volume-calcul` | G9 |

## 6. Au bac

- **Commenté** : 2024 R, exercice 2 : 1-b est l'énigme ; 3-b, 4 et 5 sont écrites (3,5 points au total pour l'exercice).
- **Mené par l'élève** : 2023 N, exercice 2, de 1-b à 2-b ; 2025 N, partie III, entière sauf 1-a (donnée) ; 2024 N, exercice 2, question 2 ; 2022 N, partie E.

| Question lue | Où elle est travaillée |
|---|---|
| 2017 N, ex. 4, partie 2, q4 (u_n = F(n) − F(n+2), TAF) | G6 |
| 2017 N, partie 3, q2 (encadrer ln(1+x) − x) | `approcher` ; G7. Le reste de la partie 3 : suites, non couvert ici |
| 2022 N, ex. 1, A (même encadrement, un cran de plus) | `approcher` ; G7. E : menée par l'élève |
| 2023 N, ex. 2, 1-a (TAF) | `reciproque` ; donnée ici |
| 2024 N, ex. 2, q2 | `pas-beta`, `seul-u-reciproque` |
| 2024 R, ex. 2, q1-a, 2, 3-a | `savoir` ; ordre (`primitives`) ; TAF (`reciproque`). Citées, non refaites |
| 2025 N, ex. 1, III-1-a (vérifier) | donnée à `seul-2025` ; G2 en a la forme |

## 7. Exercices générés (`exercices/integrales-sm-2.js`, tous `filieres: ["SM"]`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `rectangles` | 1 | sm 1.4.6 | f monotone simple sur [0 ; 1], n = 3, 4 ou 5 : un terme, la somme, au-dessus ou au-dessous | C3, C4, C6 |
| G2 `reconnaitre` | 2 | sm 1.4.6 | Σ dont f est dans {1/(1+x), 1/(1+x²), x/(1+x²), 1/(1+x)², x^p, e^x, √x}, écrite avec n et k ; f, puis la limite ; une fois sur quatre 1/(n+1), une fois sur cinq sans 1/n | C1, C2, C4, C5, C8 |
| G3 `segment` | 2 | sm 1.4.6 | [a ; b], b − a de 2 à 5, a de 0 à 3 : lire a, b, f ; facteur devant qui n'est pas le pas (forme 2024 N) | C9 |
| G4 `ecart` | 2 | sm 1.4.6, 1.4.4 | f monotone : à partir de quel n l'erreur est-elle plus petite que 10⁻² ? | facteur f(b) − f(a) oublié ; (b−a) oublié |
| G5 `suite-integrale` | 2 | sm 1.4.7 | I_n = ∫₀¹ xⁿ g(x) dx, g dans {1/(1+x), 1/(1+x²), e^{−x}, √(1+x)} : sens, encadrement, limite ; une relation donnée à vérifier | C7, C10, C11 |
| G6 `u-n-par-tranches` | 3 | sm 1.4.7 | u_n = ∫ₙ^{n+c} f, f croissante bornée (forme 2017 N), ou somme de tranches (forme 2022 N) : encadrer, conclure | C3, C6 ; largeur c oubliée |
| G7 `approcher` | 2 | sm 1.4.4 | intégrer un encadrement donné ; en tirer une valeur approchée de ln(1 + x) ou de e^x pour x = 0,1 ou 0,2, avec l'erreur | C12 ; encadrement inversé |
| G8 `rediger-limite` | 3 | sm 1.4.6 | forme 2023 N ou 2024 R : remettre les lignes en ordre, choisir la première ligne et la conclusion | C1, C7 ; hypothèse « continue » absente |
| G9 `volume-oy` | 2 | sm 1.4.3 | y = x^p (p = 2, 3, 4), y = kx, y = ln x sur un segment : x en fonction de y, bornes, V en u.v. puis en cm³ | C13 ; carré oublié ; bornes de x gardées pour y |

**Rejets** : f constante ou affine symétrique (gauche et droite donneraient la même moyenne) ; une limite égale à celle d'un leurre (par exemple ∫₀¹ f = f(1), ou une aire égale à 0) ; dans G3, f(x) constante sur [a ; b] ou deux intégrales égales ; dans G4, n au-dessus de 1 000 ; dans G9, y = x sur [0 ; 1] (les deux axes donnent le même volume). Chaque limite est comparée à la somme pour n = 2 000, à (b−a)|f(b)−f(a)|/n près.

## 8. Contrôles, histoire, points non sourcés

**Recalculé à la main, à refaire par script** : u₁ = 1/2, u₂ = 13/20, u₁₀ ≈ 0,760, u₁₀₀ ≈ 0,783 (par π/4 − 1/(4n)), π/4 ≈ 0,785 ; 15/32 et 7/32 ; (1/2) ln 2 ; 0,095 et 0,09533… contre ln 1,1 ≈ 0,09531 (0,0954 est arrondi par excès) ; volumes π/2 et π/5 ; 3/2 − 2 ln 2 ≈ 0,114 ; (e − 1)/(2β).

**Histoire, une place, facultative** (fiche `somme-de-riemann`, pas une étape) : [V] Bernhard Riemann présente cette définition de l'intégrale à Göttingen en 1854 ; elle est publiée en 1868 ([Riemann integral](https://en.wikipedia.org/wiki/Riemann_integral)). Aucune expérience à prédire n'en sort : elle ne remplace pas un pari (règle B8).

**Points ouverts.**
- La capacité 1.4.3 dit « rotation de la courbe » : pour (Oy), on lit « la région entre la courbe et l'axe (Oy) » [DÉDUIT]. À confirmer sur un manuel marocain **[À VÉRIFIER]**.
- « donner des approximations » (1.4.4) : le cadre n'a pas d'exemple. Notre lecture est l'encadrement intégré [DÉDUIT].
- Dans 2023 N, les signes ≤ et le glyphe de (S_n)_{n ∈ ℕ*} sont restitués par le vérificateur (scan abîmé) ; voir la note du sas.

**Dans `pilotes.ts`** : `{ cle: "integrales-sm-2", matiere: "maths", chapitre: "calcul-integral", titre: "Sommes de Riemann et suites d’intégrales", filieres: ["sm-a", "sm-b"] }`.

**Fiches** : `somme-de-riemann`, `signe-somme` (Σ), `encadrer-par-tranches`, `volume-de-revolution` (reprise, avec le second axe).

## 9. Décisions ouvertes

1. **34 étapes, dont 12 de bac.** S'il faut raccourcir, `seul-u-reciproque` part le premier dans G3 et la banque.
2. **Le théorème pour f continue est admis** : le dire à l'écran, comme `primitives` l'a fait pour l'existence des primitives.
3. Quand la leçon sera en ligne, réécrire les notes 1 et 2 de `content/maths/calcul-integral/bank.yaml` : elles disent que Riemann et arctan ne sont enseignés nulle part ; arctan l'est déjà par `primitives` (`sm-arctan`).
