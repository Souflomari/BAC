# Fonctions définies par une intégrale : plan v3 (`integrales-sm`, maths, SM-A et SM-B)

> **Statut : plan proposé le 24 décembre 2026, rien n'est construit.** Première de deux leçons ; la seconde est [`integrales-sm-2.md`](integrales-sm-2.md).
> **Pourquoi deux leçons.** Les capacités 1.4.5, 1.4.6 et 1.4.7 portent deux idées : une borne qui bouge (ici), une somme qui devient une aire (l'autre). Ensemble, il faudrait plus de 60 étapes. [`primitives.md`](primitives.md) (§1.5) et [`integration-parties.md`](integration-parties.md) n'annonçaient qu'une leçon, `/pilote/integrale-sm` : ces deux renvois sont à corriger.
> Les textes d'écran sont des propositions à polir ; les réponses et la place de chaque question sont arrêtées.
> Étiquettes : [V] vérifié ; [S] source secondaire ; [À VÉRIFIER] non sourcé ; [DÉDUIT] notre lecture ou notre calcul.
> Sujets lus : SM 2017 N, 2021 N, 2022 N, 2023 R, 2024 N, 2025 N (`docs/sujets/_incoming/`, statut « vérifié »).

**30 étapes**, « Vérifie » en 16ᵉ (53 %). Huit gabarits.

## 1. Portée

### 1.1 Ce que demande le cadre

| Capacité (texte exact, p. 3) | Étapes | Gabarits |
|---|---|---|
| `sm 1.4.5` « Etudier des fonctions composées de la forme x → ∫_a^{u(x)} f(t) dt » | `compose` à `domaine`, `rappel` | G1, G2, G3 |
| `sm 1.4.7` « Etudier des fonctions et des suites définies par une intégrale. » (les fonctions ; les suites sont dans l'autre leçon) | `borne` à `borne-bas`, `etude` à `infini`, `bac-geste` à `seul-bijection` | G1, G4, G5, G6, G8 |
| `sm 1.4.1` « Utiliser les techniques du calcul intégral pour calculer l'intégrale d'une fonction continue sur un segment. » (le reste : le changement de variable) | `change-bornes`, `change-dt`, `seul-change`, `seul-arctan` | G7 |

### 1.2 Déjà enseigné, repris sans être refait
- `primitives` : F(b) − F(a), Chasles, ordre, aire en u.a. et en cm², « toute fonction continue sur un intervalle a des primitives (admis) », arctan, et A(x), l'aire de 0 à x sous x². Mêmes mots, même bande fine.
- `integration-parties` : intégrer par parties, inégalité de la moyenne. `tvi` : bijection. `ln-fonction` : changer de variable dans une limite.

### 1.3 Hors de cette leçon
- Sommes de Riemann, suites d'intégrales, volume autour de (Oy) : `integrales-sm-2`.
- L'intégrale impropre comme objet : ∫ₓ¹ et sa limite suffisent, le mot n'est pas au cadre.
- La dérivation d'une intégrale dont la fonction dépend aussi de x : hors cadre. Un énoncé qui y ressemble (x en facteur) se règle en sortant x.
- Trouver seul un changement de variable : dans les deux sujets lus qui en demandent (2024 N, 2025 N), il est donné.

### 1.4 Honnêteté sur le poids
Une fonction définie par une intégrale tombe dans **5** des 8 sujets SM lus pour ces deux plans (2017 N, 2021 N, 2022 N, 2023 R, et 2024 N dans deux exercices ; pas dans 2023 N, 2024 R, 2025 N). Un changement de variable donné tombe dans 2 (2024 N, 2025 N). Les bornes rencontrées sont ∫ₓ¹, ∫₀ˣ, ∫₁ˣ. **Aucun** sujet lu ne pose une borne u(x) autre que x, alors que le cadre la nomme (1.4.5). La leçon l'enseigne et le dit en une phrase (`fin`).

## 2. La chaîne des idées

1. **Une borne qui bouge.** À chaque x son aire, comptée avec son signe : c'est une fonction.
2. **La pente est la hauteur.** Avancer de h ajoute une bande de hauteur f(x). Donc F′ = f, et F(a) = 0.
3. **Étudier sans calculer.** Le signe de f donne les variations de F, même quand F n'a pas de formule.
4. **Le sens de la borne.** En bas, avancer retire l'aire : signe moins.
5. **Une borne qui va plus vite que x.** u′(x) f(u(x)). Avec deux bornes, une différence.
6. **Au bout du domaine.** Là où la formule n'a plus de sens, F est continue : la valeur est une limite.
7. **Changer de variable.** La même dérivée composée, lue à l'envers : l'aire est la même, les bornes et dx changent.
8. **La copie.** Première ligne, pas décisif, conclusion.

## 3. La figure-clé : la borne avance, la courbe de F se trace

| Scène | Copiée de | Sert à |
|---|---|---|
| `aire` | `aire` (`primitives-scenes-a.js`), jeux ajoutés `dr`, `gau`, `bas`, `dbl`, `inv`, `tln`, `chg` | les figures de `borne` à `change-dt` |
| `savoir` | celle de `primitives-scenes-a.js` | `savoir` |
| `table` | `table` (`suites-scenes-b.js`), un mode de lignes écrites une à une | `pourquoi`, `rappel`, la copie du bac |
| `end` | `primitives-scenes-c.js` | `fin` |

Aucun type nouveau. Repli si un jeu de `aire` ne tient pas : `aire` d'`integration-parties-scenes-a.js`, qui sait déjà hachurer deux régions et déplacer une borne.

**Le jeu principal, `dr`** : f(t) = 2 − t sur [0 ; 4], F(x) = 2x − x²/2, dans le même repère (f à l'encre, F en accent). Paramètres : `xb` (la borne, glissée), `r1` (région sous l'axe des x : +), `r2` (région négative : −), `c2` (F, tracée seulement derrière `xb`), `tgx` (tangente de F), `h` (la bande).

**Les douze pas de la figure** (un changement par pas) :

| Pas | Ce qui change | Étape |
|---|---|---|
| 1 | la droite f, la borne en 0, rien d'autre | `borne` |
| 2 | pari : où F est la plus grande ; puis x glisse, la région se remplit | `borne` |
| 3 | le point (x ; F(x)) laisse une trace | `borne` |
| 4 | x passe 2 : une seconde région, notée −, se remplit | `signe` |
| 5 | x = 4 : les deux triangles sont égaux, F revient à 0 | `signe` |
| 6 | la courbe change : e^{t²} ; une bande de largeur h au bord | `bande` |
| 7 | pari : F′(1) ; h diminue, le haut de la bande s'aplatit | `bande` |
| 8 | la tangente à F, et sa pente écrite à côté de la hauteur de f | `bande` |
| 9 | la borne passe à gauche de 0 | `retour` |
| 10 | la borne mobile passe en bas : la région rétrécit quand x avance | `borne-bas` |
| 11 | la borne est 2x : x avance de h, elle avance de 2h | `compose` |
| 12 | les deux bornes bougent : une bande entre, une bande sort | `deux-bornes` |

**Garde (M9)** : `c2`, `tgx`, `h` et toute valeur écrite sont à 0 jusqu'à la réponse. À `borne`, l'œil voit f mais aucune région.
**Mouvement réduit** : l'état final. **À 390 px** : dix étiquettes au plus ; les formules sont dans le texte, pas dans la figure.
**Immobilité (M7)** : dans la copie du bac, chaque réponse écrit une ligne ; `bac-limite` et `seul-change` rappellent la figure.

**Outils** (`integrales-sm-outils.js`) : F de e^{t²} par la méthode de Simpson, contrôlée par la série Σ x^{2n+1}/(n!(2n+1)) ; toutes les autres fonctions ont une formule, comparée à Simpson.

## 4. Les 30 étapes

P = pari ; Q = question, second essai après l'indice ; D = l'élève choisit une ligne. ✓ la bonne ; C1 à C12 : §5. « Scène » dit ce qui est visible **avant** la réponse.

### Partie 0. Ce qu'il faut savoir

**1. `savoir`, Q**
- Scène : `savoir` : une seule ligne, « G′ = f sur [0 ; 2] ; G(0) = 3 ; G(2) = 5 ».
- Texte : « f est continue sur [0 ; 2]. » « G est une primitive de f, avec G(0) = 3 et G(2) = 5. » « Que vaut ∫₀² f(t) dt ? »
- ✓ « 2 » : « Oui : G(2) − G(0) = 5 − 3. »
- ✗ « 5 » : « C'est G(2) seul. G(0) n'est pas nul ici. » Indice : « Une intégrale est une différence. Laquelle ? »
- ✗ « 8 » : « Tu as ajouté les deux valeurs. » Indice : « Une intégrale est une différence. Laquelle ? »
- Après : « On note t dans l'intégrale. Tu vas voir pourquoi. »

### Partie 1. Une borne qui bouge

**2. `enigme`, P**
- Scène : `aire` : la courbe de e^{t²}, une région hachurée de 0 à x, sans valeur.
- Texte : « Pour chaque réel x, on pose $F(x)=\int_0^x e^{t^2}\,dt$. » « Aucune formule ne donne F avec les fonctions que tu connais. Ce n'est pas un manque d'astuce : c'est démontré. » « Que peut-on trouver quand même ? »
- « Rien : sans formule, pas d'étude » (C1) : « C'est ce qu'on croit d'abord. La suite montre le contraire. »
- « Sa dérivée, exactement » (`vrai`) : « Oui. Bientôt, tu l'écriras en une ligne. »
- « Seulement des valeurs approchées » (C1) : « On en trouve, mais on aura mieux : une dérivée exacte. »
- Après : « On garde F de côté. D'abord, une fonction plus simple. »

**3. `borne`, P** · figure-clé, pas 1 à 3 ; geste après la réponse (`ctl: glisser`)
- Scène : la droite f(t) = 2 − t sur [0 ; 4] ; x en 0 ; aucune région.
- Texte : « F(x) est l'intégrale de f, de 0 à x. » « Sous l'axe, l'aire compte en moins. » « x avance de 0 à 4. Où F(x) est-elle la plus grande ? »
- « En x = 0, là où f est la plus grande » (C2) : « f y est grande, mais rien n'est encore ramassé : F(0) = 0. »
- « En x = 2, là où f s'annule » (`vrai`) : « Oui : jusqu'à 2 on ajoute, après 2 on retire. »
- « En x = 4, là où x est le plus grand » (C3) : « Après 2, la courbe est sous l'axe : on retire. »
- Après : l'élève glisse x ; la région se remplit, le point de F laisse sa trace. « **F(x) est ce qu'on a ramassé jusqu'à x.** »

**4. `signe`, Q** · pas 4 et 5
- Scène : x arrêté en 2 ; la trace de F jusqu'à 2 ; F(2) = 2 écrit.
- Texte : « On avance jusqu'à x = 3. » « f(3) = −1. » « Et F(3) ? »
- ✓ « F(3) est positif » : « Oui : 2 ramassé, puis 0,5 retiré. F(3) = 1,5. »
- ✗ « F(3) est négatif » (C2) : « C'est f(3) qui est négatif. F baisse, mais part de 2. » Indice : « Combien avait-on en x = 2 ? Combien retire-t-on ? »
- ✗ « F(3) est nul » (C2) : « Il faudrait retirer 2. On retire un petit triangle. » Indice : « Quelle est l'aire du triangle entre 2 et 3 ? »
- Après : x va à 4 : F(4) = 0. « f négative : F **décroît**. Cela ne dit pas que F est négative. »

**5. `muette`, Q**
- Scène : la même figure, x en 1, région de 0 à 1 ; aucune valeur.
- Texte : « $F(x)=\int_0^x (2-t)\,dt$. » « t parcourt l'intervalle. x dit où l'on s'arrête. » « Quelle écriture donne F(1) ? »
- ✓ « $\int_0^1 (2-t)\,dt$ » : « Oui : seule la borne change. F(1) = 1,5. »
- ✗ « $\int_0^1 (2-1)\,dt$ » (C4) : « Tu as aussi remplacé t. Mais t va de 0 à 1, il n'est pas fixé. » Indice : « Où est écrit x dans la formule de F ? »
- ✗ « $\int_1^x (2-t)\,dt$ » (C4) : « Tu as changé la borne fixe. » Indice : « Où est écrit x dans la formule de F ? »
- Après : « C'est pour cela qu'on écrit deux lettres : t dedans, x au bord. »

### Partie 2. La pente de F

**6. `bande`, P** · pas 6 à 8
- Scène : e^{t²}, la région de 0 à 1 ; au bord, une bande vide de largeur h.
- Texte : « Retour à $F(x)=\int_0^x e^{t^2}\,dt$. » « x passe de 1 à 1 + h, avec h très petit. » « Que vaut F′(1) ? »
- « e » (`vrai`) : « Oui : la bande a pour hauteur e^{1²} = e, et pour largeur h. F augmente de e × h, à peu près. »
- « 2e » (C5) : « C'est la pente de e^{t²} en 1. Ici, on veut la pente de l'aire. »
- « e − 1 » (C6) : « Tu as fait f(1) − f(0). La borne 0 ne bouge pas : elle n'apporte rien. »
- Après : h diminue, la tangente à F se pose. « **La pente de F est la hauteur de f : F′(x) = f(x).** »

**7. `pourquoi`, D, l'élève choisit la ligne**
- Scène : `table` : « f est continue sur I : elle a une primitive G sur I. » ; « F(x) = G(x) − G(a) » ; une ligne vide.
- Texte : « La bande fine donne l'idée. Voici la preuve, en trois lignes. » « a est un réel fixé de I. » « Quelle est la dernière ligne ? »
- ✓ « F′(x) = G′(x) = f(x) » : « Oui : G(a) est un nombre fixe, sa dérivée est nulle. »
- ✗ « F′(x) = f(x) − f(a) » (C6) : « Tu as dérivé G(a) comme s'il dépendait de x. » Indice : « Quand x bouge, G(a) bouge-t-il ? »
- ✗ « F′(x) = f′(x) » (C5) : « G′ est f, pas f′. » Indice : « Que veut dire "G est une primitive de f" ? »
- Après, le théorème : « f continue sur un intervalle I, a dans I. La fonction x ↦ ∫ₐˣ f(t) dt est **la primitive de f sur I qui s'annule en a**. »

**8. `hypothese`, Q**
- Scène : la copie en trois lignes ; la première est effacée.
- Texte : « Sur ta copie, tout part d'une hypothèse. » « Laquelle permet d'écrire F′ = f sur I ? »
- ✓ « f est continue sur I » : « Oui : c'est elle qui donne la primitive G. Écris-la en premier. »
- ✗ « F est continue sur I » : « C'est une conséquence : F est dérivable, donc continue. » Indice : « D'où vient G ? »
- ✗ « f est croissante sur I » : « f(t) = 2 − t décroît, et la formule marche. » Indice : « D'où vient G ? »

**9. `retour`, Q** · pas 9, l'énigme se règle
- Scène : e^{t²} sur [−1,5 ; 1,5] ; la courbe de F tracée pour x ≥ 0 seulement.
- Texte : « F′(x) = e^{x²}, donc F′(x) > 0 : F est strictement croissante sur ℝ. » « Et F(0) = 0. » « Que dire de F(−1) ? »
- ✓ « F(−1) < 0 » : « Oui : F croît et vaut 0 en 0. Avant 0, elle est négative. »
- ✗ « F(−1) > 0 » (C2) : « e^{t²} est positif, mais on va de 0 à −1 : les bornes sont à l'envers. » Indice : « F croît. Où est −1 par rapport à 0 ? »
- ✗ « On ne peut pas savoir » (C1) : « Le sens de variation suffit. » Indice : « F croît. Où est −1 par rapport à 0 ? »
- Après : la courbe de F entière. « Signe, variations, tangentes : tout se lit sans formule. » « Joseph Liouville a donné en 1835 la première preuve que certaines primitives n'ont pas de formule. » [S]

**10. `borne-bas`, P** · pas 10
- Scène : une courbe positive ; la région de x à 1, x à gauche de 1.
- Texte : « Cette fois, x est la borne du bas : $K(x)=\int_x^1 f(t)\,dt$. » « x avance vers 1. » « Que vaut K′(x) ? »
- « f(x) » (C7) : « Regarde : quand x avance, la région perd une bande. »
- « −f(x) » (`vrai`) : « Oui : K(x) = G(1) − G(x). Une bande de hauteur f(x) s'en va. »
- « f(1) − f(x) » (C6) : « G(1) est un nombre fixe : sa dérivée est nulle. »
- Après : « On peut aussi écrire K(x) = −∫₁ˣ f(t) dt. C'est la forme la plus fréquente au bac : 2017, 2022, 2023. »

### Partie 3. Une borne plus rapide que x

**11. `compose`, P** · pas 11
- Scène : la droite f(t) = 2 − t ; x en 0,5 ; la borne 2x en 1 ; la région de 0 à 2x.
- Texte : « $H(x)=\int_0^{2x} f(t)\,dt$. » « Quand x avance de h, la borne avance de 2h. » « Que vaut H′(x) ? »
- « f(2x) » (C8) : « La hauteur est la bonne. Mais la bande est deux fois plus large. »
- « 2 f(2x) » (`vrai`) : « Oui : hauteur f(2x), largeur 2h. »
- « 2 f(x) » (C9) : « Le bord est en 2x, pas en x. La hauteur se lit au bord. »
- Après, contrôle avec f(t) = 2 − t : « H(x) = 4x − 2x², donc H′(x) = 4 − 4x. Et 2 f(2x) = 2(2 − 2x) = 4 − 4x. »

**12. `formule`, Q**
- Scène : `table` : « F(x) = ∫ₐˣ f(t) dt ; H(x) = F(u(x)) » ; une ligne vide.
- Texte : « En général, H est une composée : H = F∘u. » « Pour x > 0, $H(x)=\int_0^{x^2}\sqrt{1+t^3}\,dt$. » « Que vaut H′(x) ? »
- ✓ « $2x\sqrt{1+x^6}$ » : « Oui : u(x) = x², u′(x) = 2x, et (x²)³ = x⁶. »
- ✗ « $\sqrt{1+x^6}$ » (C8) : « Il manque la vitesse de la borne. » Indice : « Dérive une composée : quel facteur vient devant ? »
- ✗ « $2x\sqrt{1+x^3}$ » (C9) : « Tu as mis x à la place de t. Le bord est x². » Indice : « Que vaut t au bord ? »
- Après : « **Si u est dérivable et si f est continue là où u prend ses valeurs : H′(x) = u′(x) × f(u(x)).** »

**13. `deux-bornes`, Q** · pas 12
- Scène : une courbe positive, la région de x à 2x.
- Texte : « $L(x)=\int_x^{2x} f(t)\,dt$, soit G(2x) − G(x). » « Que vaut L′(x) ? »
- ✓ « 2 f(2x) − f(x) » : « Oui : une bande entre à droite, une autre sort à gauche. »
- ✗ « f(2x) − f(x) » (C8) : « La borne du haut avance deux fois plus vite. » Indice : « Dérive G(2x). »
- ✗ « 2 f(2x) + f(x) » (C7) : « À gauche, on perd une bande. » Indice : « Dérive −G(x). »
- Après : « Essaie f(t) = 1/t : L′(x) = 2/(2x) − 1/x = 0. L est constante : ln(2x) − ln x = ln 2. »

**14. `domaine`, Q**
- Scène : la courbe de 1/(t − 1), coupée en 1 ; la borne fixe 2.
- Texte : « $F(x)=\int_2^x \frac{dt}{t-1}$. » « f est continue sur ]−∞ ; 1[ et sur ]1 ; +∞[. » « Pour quels x peut-on écrire F(x) ? »
- ✓ « Les x de ]1 ; +∞[ » : « Oui : de 2 à x, il ne faut pas rencontrer 1. »
- ✗ « Les x différents de 1 » (C10) : « Pour x = 0, on traverserait 1, où f n'existe pas. » Indice : « Va de 2 à 0 : que rencontres-tu ? »
- ✗ « Les x de [2 ; +∞[ » (C10) : « x peut être à gauche de 2 : les bornes s'inversent, c'est permis. » Indice : « Et x = 1,5 ? »
- Après : « **a et x (ou u(x)) doivent être dans un même intervalle où f est continue.** »

**15. `etude`, Q**
- Scène : `table` : « F(x) = ∫₀ˣ (t − 1) e^{t²} dt, sur [0 ; +∞[ » ; rien d'autre.
- Texte : « On étudie F sans la calculer. » « F′(x) = (x − 1) e^{x²}. » « Que se passe-t-il en x = 1 ? »
- ✓ « F a un minimum » : « Oui : F′ est négative avant 1, positive après. »
- ✗ « F a un maximum » : « Regarde le signe de x − 1 avant 1. » Indice : « F′(0) est-il positif ou négatif ? »
- ✗ « F s'annule » (C2) : « C'est F′ qui s'annule. F(0) = 0, puis F décroît : F(1) est négatif. » Indice : « Qui vaut 0 en 1 : F ou F′ ? »
- Après : le tableau de variation, avec F(0) = 0.

**16. `rappel`, Q, « Vérifie »** (pause)
- Scène : `table`, une ligne.
- Texte : « Pause. Sans regarder en arrière. » « $M(x)=\int_{3x}^{1} e^{-t^2}\,dt$. » « Que vaut M′(x) ? »
- ✓ « $-3\,e^{-9x^2}$ » : « Oui : borne en bas, donc moins ; elle va trois fois plus vite, donc 3 ; et t vaut 3x au bord. »
- ✗ « $3\,e^{-9x^2}$ » (C7) : « La borne mobile est en bas : on perd de l'aire. » Indice : « Quand x avance, la région grandit-elle ? »
- ✗ « $-e^{-9x^2}$ » (C8) : « Il manque la vitesse de 3x. » Indice : « Quand x avance de h, de combien avance la borne ? »

### Partie 4. Au bout du domaine

**17. `valeur-bout`, P**
- Scène : la courbe de f(t) = t ln t prolongée par f(0) = 0 ; la région entre x et 1, sous l'axe.
- Texte : « f(0) = 0 et f(t) = t ln t pour t > 0 : f est continue sur [0 ; 1]. » « Pour x > 0, on trouve $\int_x^1 f = -\frac14+\frac{x^2}{4}-\frac{x^2}{2}\ln x$. » « En 0, ln 0 n'existe pas. Comment trouver ∫₀¹ f ? »
- « On ne peut pas : la formule n'a pas de sens » (C11) : « La formule s'arrête, pas la fonction. f est continue en 0. »
- « On prend la limite quand x tend vers 0⁺ » (`vrai`) : « Oui : F est continue en 0, donc F(0) est cette limite. »
- « On enlève le terme en ln, et on remplace » (C11) : « Tu tombes juste ici, sans raison : c'est x² ln x qui tend vers 0. »
- Après : « F est dérivable sur [0 ; 1], donc continue en 0. F(0) = lim F(x) = −1/4. **La phrase "F est continue en 0" est le pas décisif.** »

**18. `infini`, P**
- Scène : la courbe de 1/t² à partir de 1 ; la région de 1 à x, x en 2 ; aucune valeur.
- Texte : « $A(x)=\int_1^x \frac{dt}{t^2}$. » « x avance sans fin, et A augmente toujours. » « Vers quoi A(x) va-t-elle ? »
- « +∞, puisqu'elle augmente toujours » (C12) : « Croître n'est pas dépasser tout nombre. Calcule A(x). »
- « Un nombre fini » (`vrai`) : « Oui : A(x) = 1 − 1/x, qui tend vers 1. »
- « 0, puisque 1/t² tend vers 0 » (C2) : « C'est la hauteur qui tend vers 0. L'aire ramassée reste. »
- Après : x file à droite, l'aire s'approche de 1. « Avec 1/t : ∫₁ˣ dt/t = ln x, qui tend vers +∞. **On calcule, puis on prend la limite.** »

### Partie 5. Changer de variable

**19. `change-bornes`, Q**
- Scène : `aire`, jeu `chg` : la région sous e^x/(e^x + 1), de 0 à 1 ; à côté, un repère vide.
- Texte : « $I=\int_0^1 \frac{e^x}{e^x+1}\,dx$. » « L'énoncé propose t = e^x. » « x va de 0 à 1. t va de… »
- ✓ « 1 à e » : « Oui : e⁰ = 1 et e¹ = e. »
- ✗ « 0 à 1 » (C13) : « Ce sont les bornes de x. La nouvelle variable a les siennes. » Indice : « Que vaut t quand x = 0 ? »
- ✗ « 0 à e » (C13) : « e⁰ ne vaut pas 0. » Indice : « Que vaut t quand x = 0 ? »

**20. `change-dt`, Q**
- Scène : la même, avec les bornes 1 et e posées dans le second repère.
- Texte : « t = e^x donne dt = e^x dx. » « Dans I, il y a déjà e^x dx. » « Que devient I ? »
- ✓ « $\int_1^e \frac{1}{t+1}\,dt$ » : « Oui : e^x dx devient dt, en entier. I = ln(e + 1) − ln 2. »
- ✗ « $\int_1^e \frac{t}{t+1}\,dt$ » (C14) : « Tu as remplacé e^x par t et dx par dt. Mais e^x a servi deux fois. » Indice : « Que devient le bloc e^x dx, tout entier ? »
- ✗ « $\int_1^e \frac{1}{t(t+1)}\,dt$ » (C14) : « Tu as divisé par t en oubliant e^x en haut. » Indice : « Que devient le bloc e^x dx, tout entier ? »
- Après : les deux régions ont la même aire. « C'est la dérivée d'une composée, lue à l'envers : si G′ = g, alors (G∘u)′ = u′ × g∘u. Donc **$\int_a^b g(u(x))\,u'(x)\,dx=\int_{u(a)}^{u(b)} g(t)\,dt$**. »

### Partie 6. Au bac (sans calculatrice)

**21. `bac-geste`, Q** · tag « Sciences mathématiques, 2022 normale »
- Scène : l'énoncé, mot pour mot : « Pour tout $x \in I$, on pose : $F(x) = \displaystyle\int_x^{1} f(t)\,dt$ » ; rappel : I = [0, +∞[, f(0) = 1/2, f(x) = (x − ln(1+x))/x² pour x > 0, et f est continue sur I (partie B du sujet).
- Texte : « « Montrer que la fonction $F$ est dérivable sur $I$ et calculer $F'(x)$ pour tout $x \in I$. » (0,5 point) » « Quel est ton premier geste ? »
- ✓ « Écrire que f est continue sur I » : « Oui : de là vient la primitive, donc tout le reste. »
- ✗ « Calculer F(x) par parties » (C1) : « C'est la question d'après. Ici, aucun calcul d'intégrale. » Indice : « As-tu besoin d'une formule pour F ? »
- ✗ « Dériver f(t), puis intégrer » (C5) : « Tu retrouverais f, pas F′. » Indice : « Quelle hypothèse a servi dans la preuve ? »

**22. `bac-copie`, D, exemple commenté, l'élève choisit une ligne** · D-1 (0,5)
- Scène : la copie s'écrit ; à droite, la raison ; la troisième ligne est vide.
- Lignes : « f est continue sur l'intervalle I (partie B), donc f admet une primitive G sur I. » ; « Pour tout x de I, F(x) = G(1) − G(x). » ; **la ligne à choisir**.
- Texte : « Les deux premières lignes sont écrites. » « Quelle est la troisième ? »
- ✓ « F est dérivable sur I et F′(x) = −f(x) » : « Oui : 1 est en haut, x en bas. »
- ✗ « F est dérivable sur I et F′(x) = f(x) » (C7) : « x est la borne du bas. » Indice : « Dérive −G(x). »
- ✗ « F est dérivable sur I et F′(x) = f(1) − f(x) » (C6) : « G(1) est un nombre fixe. » Indice : « Quelle est la dérivée de G(1) ? »

**23. `bac-parties`, D** · D-2-a (0,5)
- Scène : la copie : « Pour x > 0, sur [x ; 1] : u(t) = t − ln(1+t), v′(t) = 1/t², v(t) = −1/t ».
- Texte : « « En utilisant la méthode d'intégration par parties, montrer que : $F(x) = 2\ln 2 - \left(1 + \frac{1}{x}\right)\ln(1+x)$ » » « Le crochet est écrit. Quelle intégrale reste à ajouter ? »
- ✓ « $\int_x^1 \frac{1}{1+t}\,dt$ » : « Oui : u′(t) = t/(1+t), et t se simplifie avec 1/t. »
- ✗ « $\int_x^1 \frac{t}{1+t}\,dt$ » : « C'est u′ seul. Il faut u′ × v. » Indice : « Multiplie u′(t) par 1/t. »
- ✗ « $\int_x^1 \frac{1}{t(1+t)}\,dt$ » : « u′(t) vaut 1 − 1/(1+t), soit t/(1+t). » Indice : « Mets u′(t) sur un seul dénominateur. »
- Après : « $F(x)=\left[-1+\frac{\ln(1+t)}{t}\right]_x^1+\left[\ln(1+t)\right]_x^1 = 2\ln 2-\left(1+\frac1x\right)\ln(1+x)$. »
- *(la citation de l'énoncé est écrite entière à l'écran, avec « $(\forall x \in ]0, +\infty[)$ » ; elle est abrégée ici)*

**24. `bac-limite`, Q** · D-2-b (0,5), puis D-2-c (0,5)
- Scène : `aire` : la région sous f, de x à 1, x près de 0 ; la formule de F.
- Texte : « « Calculer $\lim_{x \to 0^{+}} F(x)$, puis en déduire que : $\int_0^{1} f(t)\,dt = 2\ln 2 - 1$ » » « $\left(1+\frac1x\right)\ln(1+x)=\ln(1+x)+\frac{\ln(1+x)}{x}$. » « Ce terme tend vers… »
- ✓ « 1 » : « Oui : 0 + 1. Donc F(x) tend vers 2 ln 2 − 1. »
- ✗ « 0 » : « ln(1+x)/x ne tend pas vers 0. C'est une limite de référence. » Indice : « Que vaut la limite de ln(1+x)/x en 0 ? »
- ✗ « +∞ » : « 1/x tend vers +∞, mais il est multiplié par ln(1+x), qui tend vers 0. » Indice : « Que vaut la limite de ln(1+x)/x en 0 ? »
- Après, la ligne à ne pas oublier : « F est dérivable, donc continue en 0 : F(0) = lim F(x). » « Aire : f est positive, 1 u.a. = 4 cm², donc 4(2 ln 2 − 1) cm². »

**25. `seul-ligne`, Q** · tag « Sciences mathématiques, 2024 normale » · 1-a (0,5) ; à toi
- Scène : l'énoncé, mot pour mot : « Soit $F$ la fonction numérique définie sur l'intervalle $[0\,;1]$ par : $F(x) = \displaystyle\int_0^x e^{t^2}\,dt$ »
- Texte : « « Montrer que $F$ est continue, strictement croissante sur $[0\,;1]$. » » « C'est la fonction de l'énigme. » « Quelle première ligne écris-tu ? »
- ✓ « t ↦ e^{t²} est continue sur [0 ; 1] » : « Oui. Donc F est dérivable, donc continue, et F′(x) = e^{x²}. »
- ✗ « F est croissante, donc F est continue » : « Une fonction croissante peut faire des sauts. » Indice : « Quelle hypothèse porte sur la fonction sous l'intégrale ? »
- ✗ « e^{t²} a pour primitive e^{t²}/(2t) » (C1) : « Dérive ce quotient : tu ne retrouves pas e^{t²}. » Indice : « Quelle hypothèse porte sur la fonction sous l'intégrale ? »

**26. `seul-decisif`, Q** · 1-a, suite
- Scène : la copie : la première ligne, « F est dérivable sur [0 ; 1] » ; une ligne vide ; « Donc F est strictement croissante sur [0 ; 1]. »
- Texte : « Quelle ligne justifie « strictement croissante » ? »
- ✓ « F′(x) = e^{x²} > 0 » : « Oui : une exponentielle est toujours strictement positive. »
- ✗ « F′(x) = 2x e^{x²} ≥ 0 » (C5) : « Tu as dérivé e^{x²}. F′ est e^{x²} lui-même. » Indice : « La pente de F est la hauteur de quelle fonction ? »
- ✗ « F′(x) = e^{x²} − 1 ≥ 0 » (C6) : « Tu as retiré la valeur en 0. La borne 0 est fixe. » Indice : « La pente de F est la hauteur de quelle fonction ? »

**27. `seul-bijection`, Q** · 1-b (0,5)
- Scène : la copie : « F est continue sur [0 ; 1]. » ; une ligne vide ; « Donc F est une bijection de [0 ; 1] vers [F(0) ; F(1)]. »
- Texte : « « En déduire que $F$ est une bijection de $[0\,;1]$ vers $[0\,;\beta]$ avec $\beta = \displaystyle\int_0^1 e^{t^2}\,dt$ » » « Quelle ligne manque ? »
- ✓ « F est strictement croissante sur [0 ; 1] » : « Oui : continue et strictement monotone. »
- ✗ « F est positive sur [0 ; 1] » : « Vrai, mais cela n'empêche pas de prendre deux fois la même valeur. » Indice : « Que faut-il pour ne jamais repasser par une valeur ? »
- ✗ « F est dérivable sur [0 ; 1] » : « Vrai, mais cela ne donne que la continuité, déjà écrite. » Indice : « Que faut-il pour ne jamais repasser par une valeur ? »
- Après : « F(0) = 0 et F(1) = β. **β n'a pas de formule, et on n'en a pas besoin.** La question 2 est dans la leçon suivante. »

**28. `seul-change`, Q** · tag « Sciences mathématiques, 2025 normale » · I-5-a (0,25)
- Scène : la région sous f(x) = e^x/(e^{2x} + e), de 0 à 1/2.
- Texte : « « En effectuant le changement de variables : $t = e^{x}$, montrer que : $\int_0^{\frac{1}{2}} f(x)\,dx = \int_1^{\sqrt{e}} \frac{dt}{t^2 + e}$ » » « Quelle ligne écris-tu d'abord ? »
- ✓ « dt = e^x dx ; t va de 1 à √e » : « Oui : e^{2x} devient t², et e^x dx devient dt. »
- ✗ « dt = e^x dx ; t va de 0 à 1/2 » (C13) : « Ce sont les bornes de x. » Indice : « Que vaut t quand x = 0 ? »
- ✗ « dt = dx ; t va de 1 à √e » (C14) : « dt suit la dérivée de e^x. » Indice : « Dérive t par rapport à x. »

**29. `seul-arctan`, Q** · I-5-b (0,5)
- Scène : `table` : « ∫₁^{√e} dt/(t² + e) » ; une ligne vide.
- Texte : « « Montrer que : $\int_0^{\frac{1}{2}} f(x)\,dx = \frac{1}{\sqrt{e}}\left(\arctan\left(\sqrt{e}\right) - \frac{\pi}{4}\right)$ » » « Écris t² + e = e((t/√e)² + 1). » « Quelle primitive de 1/(t² + e) choisis-tu ? »
- ✓ « $\frac{1}{\sqrt e}\arctan\left(\frac{t}{\sqrt e}\right)$ » : « Oui : en dérivant, 1/√e sort une seconde fois. »
- ✗ « $\arctan\left(\frac{t}{\sqrt e}\right)$ » : « Dérive-la : tu trouves √e/(t² + e). » Indice : « Quel facteur sort quand on dérive t/√e ? »
- ✗ « $\ln(t^2+e)$ » : « Sa dérivée a 2t en haut. » Indice : « Dérive ta réponse. »
- Après : « On trouve $\frac{1}{\sqrt e}\left(\frac{\pi}{4}-\arctan\frac{1}{\sqrt e}\right)$. Or arctan x + arctan(1/x) = π/2 pour x > 0 : c'est la forme demandée. »

### Partie 7. Bilan

**30. `fin`**
- Quatre lignes : « F(x) : ce qu'on a ramassé jusqu'à x. » · « F′ = f, sans calculer F. » · « Borne en bas : moins. Borne u(x) : fois u′(x). » · « Première ligne : la fonction sous l'intégrale est continue sur l'intervalle. »
- Une phrase d'honnêteté : « Une borne comme x² est au programme ; dans les sujets que nous avons lus, la borne est toujours x. »
- Puis « piège → exercice » (§5).

## 5. Conceptions → étape (règle B5)

| | Conception | Étape qui la réfute | Aussi | Gabarit |
|---|---|---|---|---|
| C1 | Il faut une formule de F pour l'étudier | `enigme`, refermée à `retour` | `bac-geste`, `seul-ligne` | G4, G8 |
| C2 | F a les valeurs ou le signe de f (`fonction-cumulee-confondue-avec-f`) | `borne` | `signe`, `retour`, `etude`, `infini` | G4 |
| C3 | L'aire compte toujours en plus | `borne` | `signe` | G4 |
| C4 | t et x confondus | `muette` | | G1 |
| C5 | F′ prise pour f′ | `bande` | `pourquoi`, `seul-decisif` | G1, G8 |
| C6 | F′(x) = f(x) − f(a) | `pourquoi` | `bande`, `borne-bas`, `bac-copie` | G1, G8 |
| C7 | Signe oublié quand x est en bas | `borne-bas` | `deux-bornes`, `rappel`, `bac-copie` | G1, G3 |
| C8 | u′(x) oublié | `compose` | `formule`, `deux-bornes`, `rappel` | G2, G3 |
| C9 | La hauteur lue en x au lieu de u(x) | `formule` | `compose` | G2 |
| C10 | Traverser un trou du domaine | `domaine` | | G2 |
| C11 | La formule n'a pas de sens au bout, donc l'intégrale non plus | `valeur-bout` | `bac-limite` | G5 |
| C12 | Croissante, donc tend vers +∞ | `infini` | | G6 |
| C13 | Bornes non changées | `change-bornes` | `seul-change` | G7 |
| C14 | dx remplacé par dt tel quel | `change-dt` | `seul-change` | G7 |

## 6. Au bac

- **Commenté** : 2022 N, exercice 1, partie D, entière (2 points).
- **Mené par l'élève** : 2024 N, exercice 2, question 1, entière (1 point) ; 2025 N, exercice 1, I-5-a et I-5-b (0,75 point).

| Question lue | Où elle est travaillée |
|---|---|
| 2017 N, ex. 4, partie 2, q1, 2-b, 2-c, 3 (F(x) = ∫ₓ¹ f) | gestes de `borne-bas`, `valeur-bout`, `bac-limite` ; G5, G8 |
| 2017 N, partie 2, q2-a (par parties) | `integration-parties` ; q4 (la suite) : leçon suivante |
| 2021 N, ex. 1, I-5 (A(t), puis sa limite) | `infini` ; G6 |
| 2022 N, ex. 1, D | commentée ; E : leçon suivante |
| 2023 R, ex. 1, III-1-a, 2-a, 2-b | `valeur-bout` ; G5. III-1-b et 2-c : `integration-parties` |
| 2024 N, ex. 1, q5 (I et J) | 5-a : G4 ; 5-b, 5-c, 5-d : `primitives` et calcul de dérivée, non refaites ici |
| 2024 N, ex. 2, q1 | menée par l'élève ; q2 : leçon suivante |
| 2025 N, ex. 1, I-4 (t = 1 − x), I-5-c | G7 (forme « t = 1 − x ») ; l'aire : `primitives` |

## 7. Exercices générés (`exercices/integrales-sm.js`, tous `filieres: ["SM"]`)

| Gabarit | Niv. | Capacité | Tirage et questions | Leurres |
|---|---|---|---|---|
| G1 `borne-seule` | 1 | sm 1.4.7 | f dans {e^{±t²}, √(1+t²), 1/(1+t⁴), ln(1+t²)} ; ∫ₐˣ ou ∫ₓᵃ, a de −2 à 2 ; donner F′(x) et F(a) | C4 (x mis dans la fonction), C5 (f′), C6 (f(x) − f(a)), C7 (signe) |
| G2 `borne-composee` | 2 | sm 1.4.5 | u dans {kx, x², x³, √x, ln x, e^x}, k de 2 à 5 ; donner l'ensemble de définition, puis H′(x) | C8, C9, C10 |
| G3 `deux-bornes` | 2 | sm 1.4.5 | ∫_{kx}^{mx} f ou ∫_x^{x²} f ; une fois sur quatre, f(t) = 1/t et la conclusion « constante » | C7, C8 |
| G4 `etudier-F` | 2 | sm 1.4.7 | f(t) = (t − r) g(t), g > 0, r de 1 à 4 ; signe de F′, variations, signe de F entre a et r ; comparer deux telles fonctions (forme 2024 N, q5-a) | C1, C2, C3 |
| G5 `au-bout` | 2 | sm 1.4.7 | t^n ln t (n de 1 à 3) ou la forme de 2017 N ; formule donnée pour x > 0 ; trouver ∫₀¹ et choisir la phrase qui le justifie | C11 ; limite juste sans « F continue en 0 » |
| G6 `a-l-infini` | 2 | sm 1.4.7 | 1/t^r (r = 1, 2, 3), e^{−kt}, 2/(1+e^t) (forme 2021 N) : calculer, puis prendre la limite | C2 (0), C12 (+∞) |
| G7 `changer` | 2 | sm 1.4.1 | changement **donné** : t = e^x, t = √x, t = 1 + x², t = a + b − x ; bornes, dt, valeur | C13, C14 ; signe perdu quand t décroît |
| G8 `rediger` | 3 | sm 1.4.7 | forme de 2022 N D-1 ou 2024 N q1 : remettre cinq lignes en ordre, puis compléter la première, le pas décisif, la conclusion | hypothèse sur F au lieu de f ; C5, C6 |

**Rejets** : deux options égales sur l'intervalle étudié (comparées en cinq points) ; f(a) = 0 dans G1 (C6 deviendrait juste) ; k = 1 dans G2 ; u(x) hors de l'intervalle de continuité ; une borne u(x) qui n'existe pas sur l'intervalle annoncé ; une valeur au-dessus de 100 ; une bonne option seule à porter un signe moins ou un facteur. Pour t = a + b − x, les bornes a et b sont différentes et f n'est pas symétrique.
Niveaux 1, 2, 3 : les trois niveaux d'habileté du cadre.

## 8. Contrôles, histoire, points non sourcés

**Recalculé à la main, à refaire par script** : F(x) = 2x − x²/2 (2 ; 1,5 ; 0 en 2, 3, 4) ; H(x) = 4x − 2x² ; F(1) ≈ −0,60 pour `etude` ; −1/4 pour `valeur-bout` ; ln((e+1)/2) ≈ 0,62 ; 4(2 ln 2 − 1) ≈ 1,55 cm² ; (1/√e)(arctan √e − π/4) ≈ 0,146.

**Histoire, une place** (`retour`) : [S] la page [Nonelementary integral](https://en.wikipedia.org/wiki/Nonelementary_integral) (lue le 24 décembre 2026) dit qu'un théorème de Liouville a donné en 1835 la première preuve qu'il existe des primitives non élémentaires, et cite e^{−x²} parmi les exemples. Une source primaire reste à lire. Pour e^{t²} [DÉDUIT] : par le critère de Liouville, une primitive élémentaire serait R(t)e^{t²} avec R rationnelle et R′ + 2tR = 1 ; un pôle de R serait plus fort dans R′, et un polynôme R non nul donne un degré au moins 1 à gauche. Impossible. À relire par un second lecteur, puisque l'élève lit « c'est démontré ».

**Points ouverts.**
- Le théorème de changement de variable demande u dérivable à dérivée continue et g continue. Le cadre ne l'énonce pas ; la leçon l'écrit dans la fiche, pas à l'écran.
- `domaine` : le texte exact du cadre ne nomme pas l'ensemble de définition [DÉDUIT de « Etudier »].

**Dans `pilotes.ts`** : `{ cle: "integrales-sm", matiere: "maths", chapitre: "calcul-integral", titre: "Fonctions définies par une intégrale", filieres: ["sm-a", "sm-b"] }`, après `integration-parties`.

**Fiches** : `integrale-borne-variable`, `variable-muette`, `changement-de-variable`, `primitive` (reprise).

## 9. Décisions ouvertes

1. **Deux clés ou une.** Proposé : `integrales-sm` et `integrales-sm-2`, comme `complexes-3` et `complexes-4`.
2. **Le changement de variable** est enseigné donné, jamais à trouver. Si un sujet plus ancien le demande sans le donner, G7 gagne un niveau 3.
3. **2024 N, ex. 1, q5** : la conserver dans la banque de `ln-fonction`, avec un renvoi ici pour 5-a.
