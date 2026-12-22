# Spec v3 : le mouvement plan, le projectile (`pc/mouvement-plan`)

> Plan d'auteur pour la leçon pilote `/pilote/mouvement-plan` (fichiers `mouvement-plan-*.js`, exercices
> `exercices/mouvement-plan.js`), deuxième leçon du sous-domaine « Mécanique » après `/pilote/lois-de-newton`. Ligne 13
> de la carte [`10-premier-semestre.md`](../10-premier-semestre.md) (l. 198 : « Mouvements plans (+ particule chargée ;
> champ électrique en SM) », S2, filières PC, SM, SVT « sans particule »). Règles :
> [`07-regles-du-format.md`](../07-regles-du-format.md), [`08-kit-de-lecon.md`](../08-kit-de-lecon.md). Modèle de forme
> et leçon qui précède : [`lois-de-newton.md`](lois-de-newton.md) (lu en entier ; son §1.3 laisse ici le mouvement
> rectiligne uniformément varié comme sujet d'étude, la relation v² − v₀² = 2·a·Δx et le projectile). Fiches : bible
> M3 (`docs/bible/02-physique.md` l. 1215-1286) et M4 (l. 1290-1361, champ électrique seulement) ; voisine M2
> (l. 1122-1211). Leçon minée, non portée : `content/pc/chute-mouvements-plans/` (`lesson.md` R0-R5, `items.yaml` :
> neuf `misconceptions` de la famille projectile, l. 11-88). Sujets : `docs/sujets/pc/chute-mouvements-plans.md` (une
> entrée projectile, 2019 N, Partie II) et sept exercices du sas `docs/sujets/_incoming/` (§3.3, §7).
>
> **Format allégé** : 33 étapes, 29 questions (8 paris de prédiction, 15 questions à bonne réponse, 6 « Vérifie »),
> 1 manipulation, 3 étapes sans action, 7 gabarits. Deuxième version, 2026-12-12, révisée d'après les critiques
> « pédagogie » et « fidélité » (§13 : ce qui a changé, ce qui n'a pas été suivi).
>
> **COUPE FAITE (décision §10 point 1)** : le titre demandé réunissait le projectile et la particule dans un champ
> électrique. Les deux ne tiennent pas ensemble dans 35 étapes qui enseignent bien (le projectile seul en prend 33), le
> champ électrique n'est qu'au cadre SM et aucun sujet SM n'est transcrit pour en faire l'exemple du bac (B6). Cette
> leçon garde le projectile ; le §1.5 donne le squelette de la suite (champ électrique, à joindre au champ magnétique).
>
> **Aucune scène d'un type nouveau** (§3.4) : la scène `mobile` de `lois-de-newton-scenes-a.js` est copiée dans la
> leçon et reçoit **un jeu nouveau, `tir`** (vue de côté, chronophotographie, ombres sur les axes, quatre décors) ; la
> scène `droite` (`lois-de-newton-scenes-c.js`) est copiée et reçoit **un jeu nouveau, `vxvy`** ; `quiz` et `end` se
> copient telles quelles. Le jeu `condensateur` (plaques, écran) est pour la leçon suivante (§1.5).
>
> **Tout nombre est à recalculer par le code** (`mouvement-plan-outils.js`). Les valeurs écrites ici sont des contrôles
> faits à la main, avec leur calcul (§9.1).

---

## 1. Périmètre

### 1.1 Ce que l'élève sait déjà

De `lois-de-newton` (en ligne) : le vecteur vitesse tangent, a⃗ = dv⃗/dt, a_x = d²x/dt² ; **une force constante ajoute à
la vitesse, à chaque intervalle, le même Δv⃗, dans son sens à elle** (`pousse-pari`, `cote-pari`) ; ΣF⃗ = m·a⃗_G dans un
référentiel galiléen ; la méthode (système, référentiel, bilan, loi, projection) ; v(t) = a·t + v₀ et
x(t) = ½·a·t² + v₀·t + x₀ obtenues comme « la fonction dont la dérivée est … » (outil, non sujet d'étude) ; une fois,
dans un `apres`, l'élimination de t (v² − v₀² = 2·a·Δx). **Il a déjà vu une parabole sans la nommer** : le palet poussé
de côté (`cote-pari`), dont la trajectoire courbe « n'est pas étudiée ». Du tronc commun : P = m·g, cosinus et sinus d'un
angle, projection d'un vecteur. De maths : trinôme du second degré, résoudre a·t² + b·t + c = 0. **L'identité
sin 2α = 2·sin α·cos α n'est pas supposée connue** : `portee` la donne comme raison d'une ligne (non vérifié : sa place
dans le programme de mathématiques).

Il ne sait pas encore que **les deux mouvements, horizontal et vertical, s'ignorent**, ni le mot « chute libre ».

**Le fil : « le poids ne change que la vitesse verticale ».** Deux balles, l'une lâchée, l'autre lancée à l'horizontale
du même point, touchent le sol ensemble (énigme). C'est le fait de `cote-pari` tourné à la verticale : la force (le
poids) n'ajoute de vitesse que dans son sens ; dans l'autre direction, rien ne change. D'où deux « ombres » : sur l'axe
horizontal, un mouvement uniforme ; sur l'axe vertical, un mouvement uniformément varié. Les deux ensemble font une
parabole ; tout le reste (trajectoire, flèche, portée, obstacle, bac) se calcule sur ces deux ombres.

### 1.2 Le nom et les capacités officielles

Chapitre « 2- Applications » de la mécanique (cadres 2025 : PC p. 10-11, `pc-pc.yaml` l. 275-299 ; SM p. 11-12,
`pc-sm.yaml` l. 288-314 ; SVT p. 9, `pc-svt.yaml` l. 251-262). Annexe des contenus, mot pour mot : PC p. 22
(`pc-pc.yaml` l. 517) « 2.2. Mouvements plans : - mouvement d'un solide sur un plan horizontal et sur un plan incliné.
- mouvement d'un projectile dans le champ de pesanteur uniforme. - mouvement d'une particule chargée dans un champ
magnétique uniforme. » ; SM p. 23 (`pc-sm.yaml` l. 531) ajoute « - mouvement d'une particule chargée dans un champ
électrique uniforme. ». TP (PC p. 27, l. 547 ; SM p. 28, l. 561) : « 3- Mouvement d'un projectile dans un champ de
pesanteur uniforme. », objectif « Mettre en évidence les facteurs influençant la trajectoire d'un projectile. » (porté
par la manipulation `tir`). SVT : pas d'annexe (`pc-svt.yaml` l. 418, d'après `lois-de-newton.md` §1.2).

| Id PC et SM (SVT) | Libellé (PC, mot pour mot) | Étapes |
|---|---|---|
| `1.4.2.11` (SVT `1.4.2.7`) | Exploiter un document représentant la trajectoire d'un projectile dans un champ de pesanteur uniforme pour : *déterminer le type du mouvement (plan). *représenter les vecteurs vitesse et accélération. *déterminer les conditions initiales et quelques paramètres caractérisant le mouvement. | `dv-pari` (Δv⃗, a⃗), `sommet-pari` (v⃗ au sommet), `vitesse-xy` (première ligne : mouvement plan), `graphes` (conditions initiales lues), `rappel` |
| `1.4.2.12` (SVT `1.4.2.8`) | Appliquer la deuxième loi de Newton dans le cas d'un projectile pour : *établir les équations différentielles du mouvement. *en déduire les équations horaires du mouvement et les exploiter. * trouver l'équation de la trajectoire. établir et exploiter les expressions de la portée et la flèche. | `chute-libre`, `vitesse-xy` (la question : les équations différentielles), `horaires`, `eliminer`, `fleche`, `symetrie-pari`, `portee` (la portée établie en deux lignes), `angle-pari`, `tir`, `origine`, `impact`, `bac-*`, `bac2-*` |
| `1.4.2.7` (SVT `1.4.2.3`), **sujet d'étude** (repris de `lois-de-newton`, qui l'utilisait comme outil) | Connaître et exploiter les caractéristiques du mouvement rectiligne uniformément varié et ses équations horaires. | `ombre-y` (l'ombre verticale : trajectoire rectiligne, a constante), `horaires`, `fleche` (v² − v₀² = 2·a·Δy), `impact` |
| `1.4.2.8` (SVT `1.4.2.4`) | Exploiter le diagramme de la vitesse v_G = f(t). | `graphes` (v_x(t), v_y(t), forme 2021 R) |
| `1.4.2.5` (SVT `1.4.2.1`), outil | Définir la chute libre verticale. | `chute-libre` (« soumis à son seul poids », le mot des sujets), `ensemble-pari` (la balle lâchée) |

Sources : PC `pc-pc.yaml` l. 283, 285-286, 289-290 (p. 10-11) ; SM `pc-sm.yaml` l. 296 (1.4.2.5, p. 11, « Définir la
chute libre verticale. », identique à PC), 298-299, 302-303 ; SVT `pc-svt.yaml` l. 255, 257-258, 261-262 (p. 9).

**Écarts de libellé** : en SM (l. 303) et SVT (l. 262), 1.4.2.12 se termine par « trouver l'équation de la trajectoire
et établir les expressions de la portée et la flèche et les exploiter » (PC : « trouver l'équation de la trajectoire.
établir et exploiter les expressions de la portée et la flèche. ») ; même sens. SVT écrit les tirets avec « ; ». **Les
identifiants changent en SVT et se croisent avec ceux de PC** : le `1.4.2.7` de PC (MRUV) est le `1.4.2.3` de SVT, et le
`1.4.2.7` de SVT est le projectile (`1.4.2.11` de PC). Étapes et gabarits déclarent l'identifiant de chaque filière (§8) ;
le code ne compare jamais deux identifiants de filières différentes.

### 1.3 Hors cadre de cette leçon, et pourquoi

Chaque frontière cite la ligne du cadre. **[DÉDUIT]** marque ce qui vient d'un silence du cadre.

- **La particule chargée dans un champ électrique uniforme** (SM seulement, `1.4.2.13` « Connaitre et exploiter les
  relations F⃗ = qE⃗ et E = U / d . », `1.4.2.14`, `pc-sm.yaml` l. 304-305, `notions_app: []` ; absente de PC, note
  `pc-pc.yaml` l. 584 « Pas de particule dans un champ électrique non plus » ; absente de SVT) : **coupée**, squelette au
  §1.5. La leçon ne la nomme pas.
- **Le champ magnétique et la force de Lorentz** (PC `1.4.2.13-14`, `pc-pc.yaml` l. 291-292 ; SM `1.4.2.15-16`,
  `pc-sm.yaml` l. 306-307) : autre leçon. La conception `force-de-lorentz-mal-comprise` d'`items.yaml` (l. 52) y part.
- **Le plan horizontal et incliné** (`1.4.2.10`, SVT `1.4.2.6`) : fait dans `lois-de-newton`.
- **La chute verticale avec frottement, la vitesse limite, Euler** (PC `1.4.2.1-4`, l. 279-282 ; SM `1.4.2.1-4`,
  `pc-sm.yaml` l. 292-295 ; **absentes du cadre SVT**, dont le chapitre commence par la chute libre verticale,
  `pc-svt.yaml` l. 255) : leçon « Chute verticale » (carte, ligne 12). **La chute libre verticale comme sujet d'étude** (PC `1.4.2.5-6`, l. 283-284 ; SVT
  `1.4.2.1-2`, l. 255-256) : la leçon emploie le mot « chute libre » parce que tous les sujets récents l'emploient
  (2023 R, 2024 R, 2025 R, §3.3), et son ombre verticale est une chute libre verticale lancée ; elle n'établit pas pour
  autant l'équation de la chute verticale seule. `1.4.2.5` est déclarée **outil** ; `1.4.2.6` n'est pas déclarée (aucun
  gabarit ne la teste, B7). La leçon « Chute verticale » la reprend (décision §10 point 6).
- **Le frottement de l'air sur le projectile** [DÉDUIT] : le cadre dit « champ de pesanteur uniforme » (`1.4.2.11`) ; tous
  les sujets relevés le négligent (« On néglige la résistance de l'air », 2021 R ; « en chute libre », 2023 R). 2010 N
  ajoute une force horizontale constante (« une air artificielle », `pc-2010-n.md` l. 1599-1603) : forme isolée, antérieure
  à la filière internationale, ni étape ni gabarit (§7).
- **L'énergie mécanique du projectile** : chapitre « Aspects énergétiques ». 2024 R 2-3-2 demande la vitesse en N « en se
  basant sur les équations horaires de la vitesse » (`pc-spc-2024-r.md` l. 696-697) : la leçon fait de même.
- **Le choix du référentiel « convenable »** (PC `1.4.2.9`, l. 287 ; SM `1.4.2.9`, l. 300 ; SVT `1.4.2.5`,
  `pc-svt.yaml` l. 259) : leçon des satellites (géocentrique,
  héliocentrique). Ici, comme dans tous les sujets, « référentiel terrestre supposé galiléen ».
- **La portée maximale à 45°** n'est pas une frontière : c'est une **exploitation de l'expression de la portée**
  (« établir et exploiter les expressions de la portée et la flèche », `1.4.2.12`, `pc-pc.yaml` l. 290) et un facteur
  du TP 3 (« Mettre en évidence les facteurs influençant la trajectoire », l. 547). Elle se lit dans la manipulation
  `tir`, se justifie par sin 2α ≤ 1, et le gabarit 3 la teste en QCM ; aucune question chiffrée ne la demande.

### 1.4 Filières

| | PC | SM | SVT |
|---|---|---|---|
| Les 33 étapes | toutes | toutes | toutes |
| Capacités | 1.4.2.11, 1.4.2.12, 1.4.2.7, 1.4.2.8 ; outil 1.4.2.5 | idem | 1.4.2.7, 1.4.2.8, 1.4.2.3, 1.4.2.4 ; outil 1.4.2.1 |
| TP de l'annexe | l. 547 | l. 561 | pas d'annexe |
| Ce qui manque à la filière | le champ électrique (hors cadre PC, l. 584) | **le champ électrique (1.4.2.13-14)** : leçon suivante, §1.5 | la particule chargée en entier |
| Au bac (sujets transcrits) | 2019 N (fichier de la notion) ; sas : 2021 R, 2023 R, 2024 R, 2025 R, 2015 N, 2011 N, 2010 N | aucun transcrit [NT] | aucun transcrit |

**Rien en moins pour la SVT** sur le projectile : `1.4.2.7` et `1.4.2.8` SVT ont mot pour mot le sens de `1.4.2.11-12` PC
(l. 261-262). Réserve SVT reprise de `lois-de-newton.md` §1.4 : le cadre transcrit porte « Sciences agronomiques » [NC].

### 1.5 La leçon suivante : squelette (champ électrique, et ce qui reste)

**Ce qui reste du chapitre « 2- Applications »** après `lois-de-newton` et cette leçon : la chute verticale (avec et sans
frottement, Euler ; carte ligne 12), la particule chargée (électrique SM, magnétique PC et SM ; ligne 13), les satellites
(ligne 14). Le champ électrique n'a de sens qu'à côté du magnétique : la bible propose une seule image-clé pour les deux
(M4, l. 1309-1310 : « deux couloirs côte à côte … un arc de cercle ; … un arc de parabole ») et une seule histoire
(Thomson 1897, E et B, l. 1346-1349).

**Recommandation (§10 point 2)** : une leçon `/pilote/particule-chargee`, « Particule chargée dans un champ uniforme »,
où la partie électrique est placée **sous « Programme SM seulement, hors examen PC (pour aller plus loin) », avec
« Passer à la suite »** pour PC (absente du cadre PC, `pc-pc.yaml` l. 517 et note l. 584, comme de celui de la SVT)
(ADR 0052 points 3 et 4 : rien de masqué par filière tant que `noyau.js` n'a pas de variable de filière). SVT n'a pas
cette leçon (carte, l. 198 « sans particule »).

Squelette de la partie électrique (environ 13 étapes, à planifier en détail dans sa propre spec) :

| # | Clé | Forme | Idée | Capacité SM |
|---|---|---|---|---|
| 1 | `couloirs-pari` | P | énigme commune : le même électron entre dans deux couloirs (E⃗ uniforme, B⃗ uniforme) ; quelle trace dans chacun ? | 1.4.2.14, 1.4.2.16 |
| 2 | `sens-pari` | P | électron entre deux plaques chargées : dévié vers la plaque + ou − ? (F⃗ = qE⃗, q < 0) | 1.4.2.13 |
| 3 | `e-u-d` | Q | E = U/d (piège : E = U·d, bible M4 l. 1330) | 1.4.2.13 |
| 4 | `poids` | Q | comparer m·g et |q|·E : le poids est négligeable | 1.4.2.14 |
| 5 | `analogie` | D + Q | a⃗ = qE⃗/m constante : « le projectile, avec qE⃗/m à la place de g⃗ » | 1.4.2.14 |
| 6 | `horaires-e` | Q | x = v₀·t ; y = ½·(|q|·E/m)·t² (entrée parallèle aux plaques) | 1.4.2.14 |
| 7 | `trajectoire-e` | Q | y = |q|·E·x²/(2·m·v₀²) | 1.4.2.14 |
| 8 | `sortie` | Q | la particule sort-elle ? y(ℓ) < d/2 | 1.4.2.14 |
| 9 | `apres-plaques` | P | hors des plaques : continue-t-elle à courber ? (non : plus de force, droite) | 1.4.2.14 |
| 10 | `deflexion` | D + Q | la droite de sortie passe par le milieu des plaques ; déflexion D = |q|·U·ℓ·L/(m·d·v₀²) | 1.4.2.14 |
| 11 | `double-pari` | P | U doublée : déflexion ×2 ; v₀ doublée : ÷4 | 1.4.2.14 |
| 12 | `thomson` | P, histoire | Thomson, 1897 : E et B pour mesurer q/m (bible M4 ①, [V] selon la bible, non relu ici) | — |
| 13 | au bac | B6 | **bloqué** : aucun sujet SM transcrit (bible M4 l. 1297-1298 : « Les sujets SM 2019-2025 n'ont pas été dépouillés [NT] ») | — |

Valeurs d'essai (§9.1, contrôle) : électron, v₀ = 2,0·10⁷ m·s⁻¹, U = 200 V, d = 4,0 cm, ℓ = 8,0 cm, écran à L = 30 cm
du milieu des plaques : E = 5,0·10³ V·m⁻¹, a = 8,8·10¹⁴ m·s⁻², sortie à 7,0 mm de l'axe (< 20 mm), déflexion 5,3 cm.

Scène : la même copie de `mobile`, avec un **jeu `condensateur`** (deux plaques horizontales de longueur `l` et d'écart
`d`, signes + et −, lignes de E⃗ ; la particule et le signe de `q` ; la trajectoire à l'intérieur, la droite à la
sortie et son prolongement pointillé jusqu'au milieu des plaques ; l'écran à `L` et le point d'impact ; cote de la
déflexion ; paramètres animables `U`, `v0`, `n` pour la chronophotographie). Le magnétique garde sa scène 3D existante
(`content/pc/chute-mouvements-plans/media/champ-magnetique.json`, bible M4 l. 1334-1337) ou un jeu `couloir` 2D : à
décider dans sa spec.

---

## 2. L'énigme et son retour

**L'énigme (partie 1).**
1. **`ensemble-pari`** (scène `mobile`, jeu `tir`, décor `table`, figure-clé) : au bord d'une table haute de 1,25 m, à
   t = 0, une balle est lâchée sans vitesse, l'autre lancée à l'horizontale à 2,0 m·s⁻¹, du même point. Laquelle touche le
   sol la première ? Ensemble : à chaque éclair de la chronophotographie, les deux balles sont à la même hauteur.
2. **`galere`** (décor `nav` ; histoire, B8, étiquette « histoire » visible) : au XVIIᵉ siècle, Gassendi fait faire
   l'essai sur un navire en marche : une pierre lâchée du haut du mât. Où touche-t-elle le pont ? Au pied du mât, comme si
   le navire était à quai. **Le pourquoi n'est pas dit ici** : il est le pari d'`ombre-x`. (Date et navire : repli du
   §9.3 point 1, appliqué par défaut tant que « vers 1640 » et « galère » ne sont pas vérifiés.)

**La question qui reste ouverte : pourquoi la vitesse horizontale ne change-t-elle rien à la chute ?**

**Le retour (`retour`, partie 8).** Les deux balles de la partie 1 reviennent, avec leurs ombres sur l'axe vertical :
identiques. Le poids est vertical : il ajoute à la vitesse, à chaque instant, un Δv⃗ vertical, le même pour les deux
balles. À l'horizontale, rien n'agit : la vitesse de la balle lancée s'y conserve, et la chute se fait comme si elle
n'existait pas. La phrase forte : « Le poids ne change que la vitesse verticale. »

---

## 3. La chaîne des idées

1. Énigme : la balle lancée tombe comme la balle lâchée → 2. Gassendi : lâchée d'un mât en marche, la pierre touche le
pied du mât (le constat, pas la raison) → 3. seul le poids agit : Δv⃗ est vertical, vers le bas, le même à chaque
intervalle (le `cote-pari` de la leçon précédente, tourné à la verticale) → 4. m·a⃗_G = m·g⃗ : a⃗_G = g⃗, la masse ne joue
pas : c'est la **chute libre** → 5. tir oblique, pendant la montée : l'ombre sur l'axe horizontal avance d'écarts égaux
(v_x constante ; la pierre du mât s'explique) → 6. l'ombre sur l'axe vertical monte d'écarts qui diminuent : mouvement
rectiligne uniformément varié, a_y = −g → 7. au sommet, seule v_y s'annule : la vitesse est horizontale, non nulle →
8. la descente dure autant que la montée (lue en intervalles, avant tout calcul) → 9. le mouvement est plan ; les
équations différentielles dv_x/dt = 0, dv_y/dt = −g → 10. les équations horaires, littérales d'abord (cos sur
l'horizontale, sin sur la verticale, le signe de g) → 11. lire v₀ et α sur v_x(t), v_y(t) → 12. éliminer t : une
parabole, y = −g·x²/(2·v₀²·cos²α) + x·tan α → (pause et rappel) → 13. la flèche par v_y² − v₀y² = −2·g·y → 14. la
portée, établie : x(2·t_S) = v₀²·sin 2α/g → 15. 30° et 60° : même portée, pas même flèche ; le maximum à 45°, la portée
en v₀² → 16. lancé d'une hauteur : l'origine au sol ajoute h → 17. l'instant d'impact, une équation du second degré →
18. retour → 19. le bac.

### 3.1 La figure-clé : la chronophotographie et ses deux ombres (scène `mobile`, jeu `tir`)

Valeurs de la leçon (§9.1). **Énigme** : h = 1,25 m, v₀ = 2,0 m·s⁻¹ à l'horizontale, **τ = 0,05 s**, dix intervalles,
impact à 0,50 s et à 1,0 m ; quadrillage de 10 cm. **Tir oblique** : **v₀ = 10 m·s⁻¹, α = 60°, τ = 0,1 s**, départ en O
au niveau du sol d'arrivée ; v_0x = 5,0 m·s⁻¹, v_0y = 8,7 m·s⁻¹, sommet à 0,87 s et 3,75 m, retour au sol à 1,73 s et
8,7 m ; quadrillage de 0,5 m à `ombre-x` et `ombre-y` seulement, **retiré à partir de `sommet-pari`** (le quadrillage
laisserait lire la flèche et la portée avant qu'on les demande). **Partie 3 : la montée seule** (`nmax` : éclairs M₀ à
M₈, 0 à 0,8 s, et le sommet S marqué à t_S = 0,87 s) ; **aucun point de la descente n'est montré avant la révélation de
`symetrie-pari`** (7ᵉ changement de la figure). α = 60° plutôt que 30° : à 30° la parabole fait 8,7 m sur 1,25 m et s'écrase sur un
écran de 390 px (§10 point 4). Échelle des vecteurs vitesse affichée en coin dès qu'un vecteur paraît.

| # | Étape | Le changement (un seul) |
|---|---|---|
| 1 | `ensemble-pari` | la table, les deux balles au même point ; au `reveal`, les éclairs paraissent un à un : à chaque éclair, les deux balles à la même hauteur (trait pointillé horizontal entre elles), impact ensemble |
| 2 | `dv-pari` | seule la balle lancée reste, ses points M₀ à M₁₀ ; v⃗₂ et v⃗₄ dessinés avec leur propre échelle (segment gradué en coin, distinct du quadrillage) ; au `reveal`, Δv⃗ = v⃗₄ − v⃗₂ (accent), vertical, puis la même construction en M₄ et M₆ |
| 3 | `chute-libre` | (`apres`) une seconde balle, dix fois plus lourde, lancée de même : ses points se posent sur les premiers |
| 4 | `ombre-x` | tir oblique, v⃗₀ et l'angle α ; au `reveal`, seules les ombres de la **montée** sur l'axe horizontal paraissent (`nmax`), une à une, à écarts égaux |
| 5 | `ombre-y` | les ombres horizontales de la montée restent ; au `reveal`, les ombres verticales de la montée, une à une, puis la balle à chaque croisement : les points de la montée, M₀ à M₈ |
| 6 | `sommet-pari` | les points de la montée et le sommet S marqué, sans vecteur ; au `reveal`, v⃗ au sommet, horizontal, à l'échelle |
| 7 | `symetrie-pari` | toujours la montée seule, compteur « 0,1 s par intervalle » ; au `reveal`, les points de la descente, puis ceux de la montée reportés en miroir (pointillé) sur la verticale de S : ils tombent sur la descente ; chronomètre « montée 0,87 s · descente 0,87 s » |
| 8 | `eliminer` | (`apres`) la parabole tracée sur les points |
| 9 | `rappel` | la parabole, le sommet, v⃗ au sommet ; au `reveal`, a⃗ = g⃗ au sommet (accent), puis en trois autres points |
| 10 | `fleche` | (`apres`) la cote verticale de la flèche, « 3,75 m » à la fin du tracé |
| 11 | `portee` | (`apres`) la cote horizontale de la portée |
| 12 | `angle-pari` | le tir à 60° en fantôme, sa portée cotée ; au `reveal`, le tir à 30°, qui tombe au même point |
| 13 | `tir` | curseurs α et v₀ (manipulation) |
| 14 | `retour` | les deux balles de l'énigme, avec leurs ombres verticales confondues |

**Ses trois paris** : `ensemble-pari` (la vitesse horizontale change-t-elle la chute ?), `ombre-x` (pendant la montée,
la vitesse horizontale change-t-elle ?) et `sommet-pari` (que reste-t-il de la vitesse au sommet ?). **Le pari central
est `ombre-x`** : l'énigme a montré que la vitesse horizontale ne gêne pas la chute ; `ombre-x` demande la réciproque,
que la chute ne gêne pas la vitesse horizontale, dans un tir où la balle monte puis descend et où l'œil voit « ralentir ».
L'`apres` de `galere` ne donne que le constat (« au pied du mât ») : le pourquoi reste à `ombre-x`, à raisonner depuis
`dv-pari` (Δv⃗ vertical). (`dv-pari`, `ombre-y`, `symetrie-pari`, `angle-pari` sont aussi des paris sur cette figure ;
ils réappliquent le fait.)

### 3.2 Les parties (`BEATS`)

| # | name | court | étapes |
|---|---|---|---|
| 0 | Ce qu'il faut savoir | Savoir | 1 |
| 1 | L'énigme | Énigme | 2 |
| 2 | Une seule force | Une force | 2 |
| 3 | Les deux ombres | Ombres | 4 |
| 4 | Les équations horaires | Équations | 3 |
| 5 | La trajectoire | Trajectoire | 2 |
| 6 | Flèche et portée | Flèche, portée | 4 |
| 7 | Lancé d'une hauteur | Hauteur | 2 |
| 8 | Retour à l'énigme | Retour | 1 |
| 9 | Au bac | Au bac | 7 |
| 10 | Bilan | Bilan | 5 |

**33 étapes**, dans toutes les filières. Notation : **P** pari de prédiction (sans `ok`) ; **Q** question (une `ok`,
indice, second essai) ; **V** `verifie` ; **D** `deriv` ; **M** manipulation. **Le rappel est la 14ᵉ étape sur 33
(42 %, A8 : entre 30 et 70 %)**, précédé de la pause (texte « Mi-parcours : une pause, puis un rappel. »). A7 : les seules étapes sans action
sont `retour` (21), `bac-ed` (23) et `fin` (33), jamais deux de suite ; aucune suite de plus de cinq étapes sans pari ni
« Vérifie ». Les titres de partie ne contiennent aucune réponse (« Les deux ombres » ne dit pas ce que font les ombres ;
« Une seule force » est l'hypothèse du texte, pas la direction de Δv⃗).

### 3.3 Conventions et notations (tenues partout)

**Relevé des sujets** (huit exercices ; lignes relues le 2026-12-12) :

| Sujet | Repère, origine, sens | Notations, données | Forme des questions |
|---|---|---|---|
| 2019 N, Ex. IV, Partie II (`pc/chute-mouvements-plans.md` l. 118-319 ; questions l. 305-319) | (C, i⃗₁, j⃗₁), **origine au point de départ**, j⃗₁ vers le haut ; axes **non gradués** ; P à la hauteur de C | V_C, α = 18° « avec l'horizontale », x_G, y_G ; g = 10 m.s⁻² | « montrer que les équations différentielles … s'écrivent : dx_G/dt = V_C.cosα et dy_G/dt = −g.t + V_C.sinα » ; horaires **numériques données**, « Vérifier que … V_C = 20 m.s⁻¹ » ; « saut réussi si CP ≥ 30 m » ; « vitesse minimale V_min » |
| 2021 R, Ex. 5 (`_incoming/pc-spc-2021-r.md` l. 631-731) | (O, i⃗, j⃗) ; A sur l'axe y, au-dessus de O ; la cible à D = 80 m | V⃗₀, α « avec l'horizontale » ; **« flèche » = le projectile (tir à l'arc)** | « établir les équations différentielles vérifiées par v_x et v_y » ; « Trouver, en exploitant les courbes C₁ et C₂ : g ; α ; V₀ » ; « Déterminer la vitesse V_E » |
| 2023 R, Ex. 4, Partie I (`_incoming/pc-spc-2023-r.md` l. 495-574) | (O, i⃗, j⃗), **O au sol**, A à h = 3 m sur l'axe y | V₀ = 16 m.s⁻¹, α = 18°, H_f, D, d ; « en chute libre » ; g = 10 | « établir les équations horaires » ; « Déduire que l'équation de la trajectoire … s'écrit : y = −½·g/(V₀cosα)²·x² + (tanα).x + h » ; « Montrer que le ballon passe au-dessus du filet » ; « tombe-t-il entre le filet et la ligne du fond … ? » |
| 2024 R, Ex. 5, partie 2 (`_incoming/pc-spc-2024-r.md` l. 681-762) | R(B, i⃗, j⃗), **i⃗ vers la gauche, j⃗ vers le bas** | V_B ≈ 0,8 m.s⁻¹ (partie 1, l'exemple de `lois-de-newton`), α sous l'horizontale | « équations horaires paramétriques » ; « Montrer que … y = 8,85x² + 0,36x » (signe **+**) ; « Vérifier que G passe par le point N » ; « vitesse … en N … en se basant sur les équations horaires de la vitesse » |
| 2025 R, Ex. 4, Partie I (`_incoming/pc-spc-2025-r.md` l. 493-544) | (O, i⃗, j⃗), départ horizontal en O | V₀ = 30 m.s⁻¹ ; « chute libre » | « équations horaires numériques » ; « Déduire que … y = −5,56·10⁻³x² » ; impact sur un plan incliné de 20°, « Trouver la distance d = OE » |
| 2015 N, Ex. 4, Partie 1 (`_incoming/pc-2015-n.md` l. 2179-2283) | (O, i⃗, j⃗) lié à la terre ; départ en O | V₀ = 10 m.s⁻¹, **θ** = 45° « par rapport à l'axe (O,x) » | « établir les équations horaires » ; « En déduire l'équation de la trajectoire » ; « abscisse du sommet x_S » ; « S'assurer que la balle passe au centre T du trou » |
| 2011 N, situation 3 (`_incoming/pc-2011-n.md` l. 1014-1033) | (D, ı⃗′, ȷ⃗′), départ en D | v_D, **θ** = 45° ; P (15 m ; −5 m) | « expressions littérales des équations horaires … équation de la trajectoire » ; « Déterminer v_D … sachant que les coordonnées de G à l'arrivée en P sont » |
| 2010 N, Mécanique 2 (`_incoming/pc-2010-n.md` l. 1597-1617) | ℛ(O, i⃗, j⃗), O à la surface de l'eau | poids + force horizontale constante ; g = 9,8 | forme isolée (§1.3) : aucun usage |

Tous : référentiel terrestre supposé (ou considéré) galiléen ; g = 10 m.s⁻² sauf 2010 N (9,8). L'angle de tir s'appelle α
quand il est mesuré avec l'horizontale (2019 N, 2021 R, 2023 R, 2024 R), θ dans 2015 N et 2011 N. **2019 N appelle
« équations différentielles » les équations en dx_G/dt et dy_G/dt** (premier ordre) ; 2021 R celles en v_x et v_y.

**Les conventions de la leçon** :
- **g = 10 m·s⁻²** partout (tous les sujets récents).
- **α, angle de v⃗₀ avec l'horizontale**, toujours nommé ainsi dans le texte ; θ n'apparaît que dans une citation.
- **Repère (O, i⃗, j⃗)** lié au référentiel terrestre supposé galiléen ; **O au point de départ** (parties 3 à 6, comme
  2019 N, 2015 N, 2025 R), **i⃗ horizontal dans le sens du tir, j⃗ vertical vers le haut** ; t = 0 au départ. En partie 7,
  **O au sol**, à la verticale du départ (comme 2023 R) : y(0) = h. Le repère de 2024 R (j⃗ vers le bas) n'est vu que dans
  les gabarits 2 et 6.
- Notations : v_x, v_y, x(t), y(t), v_0x = v₀·cos α, v_0y = v₀·sin α ; sommet S (t_S, x_S, y_S). Le cadre écrit v⃗0
  (`pc-pc.yaml` l. 292), d'où v₀ dans la leçon ; **les sujets écrivent la vitesse initiale en capitale** (V₀ dans 2021 R,
  2023 R, 2025 R, 2015 N ; V_C dans 2019 N ; V_B dans 2024 R) : dans « Au bac », dans les gabarits de niveau 3 (forme bac)
  et dans une ligne de `fin`, celles du sujet (V₀, V_C, x_G, y_G).
- **Deux écritures de la trajectoire** : y = −g·x²/(2·v₀²·cos²α) + x·tan α (la leçon) et
  y = −½·g/(v₀·cos α)²·x² + (tan α)·x (le corrigé attendu de 2023 R, `pc-spc-2023-r.md` l. 537-539) ; l'`apres`
  d'`eliminer` montre une fois qu'elles sont la même.
- **Mots** : la **flèche** est la hauteur maximale atteinte au-dessus du point de départ : **flèche = y_S − y_départ**
  (= y_S quand O est au départ, parties 3 à 6) ; quand O est au sol (partie 7, 2023 R), y_S = h + flèche, et **aucun texte
  ni gabarit avec h ≠ 0 n'appelle y_S « la flèche »** (il dit « l'altitude du sommet »). La **portée** est la
  distance horizontale entre le départ et le retour au niveau du départ. **À l'écran, « flèche » ne désigne jamais un
  vecteur** : on dit « le vecteur v⃗ », « le tracé ». La fiche `fleche` signale que 2021 R appelle « flèche » le projectile
  de l'archer (décision §10 point 8).
- Unités : « m·s⁻² » hors citations ; les citations de sujets gardent « m.s⁻² » (comme `lois-de-newton`, décision 10).
- **Formules détachées à 390 px** : jamais plus d'un signe « = » et d'une fraction par rangée. L'équation de la
  trajectoire sur deux rangées (`y = −g·x²/(2·v₀²·cos²α)` ; `+ x·tan α`) ; la portée et la flèche sur une rangée chacune.

### 3.4 Les scènes : copiées et adaptées, aucune nouvelle

| Scène | Origine | Statut | Ce qui change |
|---|---|---|---|
| `mobile` | `lois-de-newton-scenes-a.js` (aiguillage par `jeu`, `tit`, `sub`) et `lois-de-newton-dessin.js` (vecteurs, segments, repères) | **copiée, un jeu nouveau `tir`** ; les jeux `table`, `piste`, `plan`, `rampes`, `paire` ne sont **pas** copiés (aucune étape ne s'en sert) | décrite ci-dessous |
| `droite` | `lois-de-newton-scenes-c.js` | **copiée, un jeu nouveau `vxvy`** ; les jeux `banc`, `xt2`, `bac24`, `bac22` ne sont pas copiés | deux panneaux côte à côte : v_x(t) (droite horizontale à 9,0 m·s⁻¹) et v_y(t) (droite de (0 ; 12) à (1,2 ; 0)), quadrillage 0,2 s × 3 m·s⁻¹, points utiles sur des nœuds ; `pt` (les points lus), `tri` (triangle de pente sur v_y). Disposition inspirée de la figure 2 de 2021 R, **jamais attribuée au sujet** (ni titre ni sous-titre ne citent 2021) |
| `quiz`, `end` | `rlc-libre-scenes-c.js` (comme `lois-de-newton`) | **telles quelles** | contenus seulement |

**Le jeu nouveau `tir`.** Repère de dessin 1000 × 650 ; positions calculées depuis `tir({ v0, al, h })` de
`mouvement-plan-outils.js` (même forme que `palet()` de `lois-de-newton-outils.js`, avec a⃗ = (0 ; −g)) ; classes de
couleur seulement ; l'accent (`k-a`, `s-a`) réservé à ce que l'étape cherche (Δv⃗, a⃗, la flèche, la portée). Une étiquette
ne paraît qu'après ce qu'elle nomme. Mêmes échelles en x et en y (aucun angle déformé).

| Paramètre | Rôle |
|---|---|
| `decor` | `table` (énigme : bord de table, sol, deux balles A et B), `nav` (navire vu du quai, silhouette neutre : ni rames ni voilure datée tant que le §9.3 point 1 n'est pas levé), `champ` (tir oblique, sol plat, défaut), `19n` (2019 N redessiné : C, axes x et y non gradués, P sur le prolongement pointillé de l'axe horizontal, bande (π) en dessous, d'après `pc/chute-mouvements-plans.md` l. 261-289), `23r` (2023 R : O au sol, A à h sur l'axe y, filet à D, lignes de fond, d'après `pc-spc-2023-r.md` l. 551-574) |
| `v0`, `al`, `h` | le lancer (m·s⁻¹, degrés, m) ; `al` et `v0` animables pour `angle-pari` et `tir` |
| `b2` | la balle lâchée de l'énigme (0/1) ; `m2` une seconde balle lancée de même (apres de `chute-libre`) |
| `tau`, `n` | l'intervalle (fixe) et le nombre d'éclairs montrés (0 → N, un à la fois : c'est la révélation) ; `nmax` arrête à la montée (M₀ à M₈, sommet S marqué à t_S) pour `ombre-x`, `ombre-y`, `sommet-pari` et `symetrie-pari` ; `miroir` reporte les points de la montée par symétrie autour de la verticale de S (`symetrie-pari`) |
| `pts`, `par` | les points (0/1) ; la parabole continue (0 → 1, tracée de gauche à droite) |
| `ox`, `oy` | les ombres sur l'axe horizontal, sur l'axe vertical (0 → 1, une à une) ; `lien` : trait pointillé entre les deux balles (énigme) |
| `vv`, `vs` | les vecteurs vitesse aux points de la liste `vs` (« 24 », « S » pour le sommet) |
| `dv`, `ds` | les constructions Δv⃗ = v⃗ᵢ₊₂ − v⃗ᵢ pour les i de `ds` |
| `ac` | a⃗ = g⃗ aux points listés (accent) |
| `cf`, `cp` | la cote de la flèche, la cote de la portée (0 → 1 ; nombre à la fin du tracé) |
| `fant` | une trajectoire fantôme (angle précédent) |
| `rep`, `gr` | le repère (O, i⃗, j⃗) ; le quadrillage (pas en m ; 0 : aucun) |
| `ech` | l'échelle des vitesses : un segment gradué en coin, propre aux vecteurs, jamais lue sur le quadrillage des positions |
| `chrono` | le chronomètre (texte calculé) ; `lect` une lecture sous la figure |
| `nav`, `u`, `H`, `lache` | décor `nav` : le navire avance à `u`, le mât de hauteur `H`, la pierre lâchée au sommet ; tracé pointillé de la pierre vu du quai |
| `ctl: 'tir'` | curseurs α ∈ {15, 30, 45, 60, 75}° et v₀ ∈ {5, 10} m·s⁻¹ ; la portée et la flèche lues s'écrivent sous la figure |

---

## 4. Les étapes, question par question (avant / après)

Chaque ligne : ce que l'élève a sous les yeux **avant** de répondre (partie, scène : titre / sous-titre, valeurs
affichées, ce que la figure dessine, ce que laisse l'étape précédente) ; ce qui n'apparaît qu'**après** ; les trois
options (✓ juste ; ✗ leurre → conception du §6). **Les options ne portent aucune justification** : nues, de même forme et
de longueur voisine (A5) ; la raison va dans `fb`, l'indice ou `apres`. Seules les copies fautives du bilan portent une
raison, dans les trois options. Les capacités sont entre parenthèses (ids PC ; SVT au §8).

### Partie 0 · Ce qu'il faut savoir (scène `mobile`, jeu `tir`, décor `champ`, `pts:0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 1 `sav-test` · V (prérequis) | « Ce qu'il faut savoir » ; « Projeter un vecteur » / sans valeur ; un vecteur v⃗₀ partant de O, l'angle α avec l'horizontale marqué, ses composantes **non dessinées**. Texte : « v₀ = 20 m·s⁻¹, α = 30°. » | les deux composantes dessinées ; `apres` : « v_0x = v₀·cos α ≈ 17 m·s⁻¹ ; v_0y = v₀·sin α = 10 m·s⁻¹ : cos sur le côté de l'angle. » | « v_0x = ? » ✓ 17 m·s⁻¹ · ✗ 10 m·s⁻¹ (C-3) · ✗ 20 m·s⁻¹ (+9) |

### Partie 1 · L'énigme

| Clé | Avant | Après | Options |
|---|---|---|---|
| 2 `ensemble-pari` · P (1.4.2.12 en germe) · `tir` `table` | « L'énigme » ; « Deux balles » / « τ = 0,05 s » ; le bord de la table, les deux balles au même point, `b2:1`, aucun point marqué. Texte : « À t = 0, une balle est lâchée, l'autre lancée à l'horizontale à 2,0 m·s⁻¹. On néglige l'air. On photographie toutes les 0,05 s. » Avant : rien. | `seq` n : 0 → 10 ; à chaque éclair, les deux balles et le trait `lien` horizontal entre elles ; impact ensemble ; chronomètre « 0,50 s » | « La première au sol est… » ✗ « la balle lâchée » (+1) · ✓ « les deux en même temps » · ✗ « la balle lancée » (+2). fb +1 : « Tu penses que la vitesse horizontale soutient la balle. Rien ne la porte : seul le poids agit, sur les deux. » ; fb +2 : « Tu penses que plus de vitesse fait tomber plus vite. Sa vitesse en plus est horizontale : elle ne touche pas à la chute. » |
| 3 `galere` · P · histoire [V] (repli du §9.3 point 1) · `tir` `nav` | étiquette « histoire » visible ; « Sur un navire » / « vue du quai » ; le navire avance à vitesse constante, un homme en haut du mât tient une pierre ; aucun nombre. Texte : « Au XVIIᵉ siècle, Gassendi fait faire l'essai sur un navire en marche. On lâche une pierre du haut du mât. On néglige l'air. » Avant : les deux balles arrivées ensemble. | `lache:1`, la pierre tombe pendant que le navire avance ; elle touche le pont au pied du mât ; son tracé vu du quai (pointillé) est une courbe ; `apres` (le constat seul) : « Elle touche le pied du mât, comme si le navire était à quai. Pourquoi ? On y revient. » | « La pierre touche le pont… » ✗ « un peu derrière le mât » (N-I-1 : l'élan s'use) · ✓ « au pied du mât » · ✗ « loin derrière le mât » (N-I-1 : elle tombe à la verticale du point de lâcher, vu du quai, pendant que le navire file). fb 1 : « Tu penses que la vitesse prise avec le navire s'use en tombant. » ; fb 3 : « Tu penses que, lâchée, la pierre perd d'un coup la vitesse du navire. » (aucun fb ne donne la raison, gardée pour `ombre-x`) |

### Partie 2 · Une seule force (scène `mobile`, jeu `tir`, décor `table`, la balle lancée seule)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 4 `dv-pari` · P (1.4.2.11) | « Une seule force » ; « Le changement de vitesse » / « τ = 0,05 s » ; les points M₀ à M₁₀ de la balle lancée, quadrillage 10 cm (positions seulement) ; v⃗₂ et v⃗₄ dessinés à l'échelle des vitesses, **un segment gradué en coin** (`ech` : « ⟶ 1 m·s⁻¹ »), jamais lue sur le quadrillage ; Δv⃗ caché. Texte : « On construit Δv⃗ = v⃗₄ − v⃗₂. » (la phrase « la balle n'est soumise qu'à son poids » est retirée : elle vient à `chute-libre` ; l'élève lit Δv⃗ sur les deux vecteurs dessinés) | `dv` 0 → 1 : v⃗₄ reporté en M₂, Δv⃗ (accent) vertical vers le bas ; puis `ds:'246'`, trois constructions identiques. **Aucune valeur de a écrite** (elle donnerait g avant `chute-libre`). `apres` : « Comme le palet poussé de côté : Δv⃗ a le sens de la force, ici le poids. » | « Δv⃗ est… » ✓ « vertical, vers le bas » · ✗ « tangent à la trajectoire » (N-I-4) · ✗ « perpendiculaire à la trajectoire » (N-I-21 B) |
| 5 `chute-libre` · D puis Q (1.4.2.12, 1.4.2.5 outil) | « La chute libre » / sans valeur ; la figure de `dv-pari`, Δv⃗ effacés. Lignes : système {balle}, référentiel terrestre supposé galiléen (r : « la deuxième loi y vaut ») ; l'air négligé, la balle n'est soumise qu'à son poids : elle est en [[chutelibre\|chute libre]] (r : « le mot des sujets ») ; ΣF⃗ = P⃗ (r : « une seule force »). **Le `deriv` s'arrête là** : m·a⃗_G = m·g⃗ et la simplification de m sont le geste de l'élève. Puis : « Une balle dix fois plus lourde est lancée de même. » | `m2:1` : ses points se posent sur les premiers ; `apres.tex` : m·a⃗_G = m·g⃗, donc a⃗_G = g⃗ ; « La masse se simplifie. » | « Pour la balle lourde, a⃗_G est… » ✓ « la même » · ✗ « dix fois plus grande » (C-8) · ✗ « dix fois plus petite » (C-8) |

### Partie 3 · Les deux ombres (scène `mobile`, jeu `tir`, décor `champ`, v₀ = 10 m·s⁻¹, α = 60°, τ = 0,1 s, `nmax` : la montée seule ; `gr:0.5` à `ombre-x` et `ombre-y`, `gr:0` ensuite)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 6 `ombre-x` · P (1.4.2.12) | entièrement rédigée au §5.1 | | |
| 7 `ombre-y` · P (1.4.2.7, 1.4.2.12) | « L'ombre sur l'axe vertical » / « v₀ = 10 m·s⁻¹ · α = 60° · τ = 0,1 s » ; les ombres horizontales de la montée (écarts égaux) ; **aucun point de la balle, aucune ombre verticale, rien après le sommet**. Texte : « Sur l'axe vertical, le poids agit. » | `oy` 0 → 1 : les ombres verticales de la montée une à une ; lecture « chaque écart vertical est plus court de 0,10 m que le précédent » ; puis `pts:1` : la balle à chaque croisement des deux ombres, M₀ à M₈ ; `apres` : « Sur l'axe vertical, l'accélération vaut −g, constante : c'est un [[mruv\|mouvement rectiligne uniformément varié]]. » | « Pendant la montée, les écarts entre deux ombres verticales… » ✓ « diminuent » · ✗ « restent égaux » (N-I-2 : l'élan porte la balle à vitesse constante tant qu'il dure) · ✗ « augmentent » (N-I-4 : la force serait dans le sens du mouvement). Même forme qu'`ombre-x` |
| 8 `sommet-pari` · P (1.4.2.11) | « Au sommet » / même sous-titre ; les points de la montée et le sommet S marqué, les deux ombres, **aucun vecteur, aucun quadrillage, rien après S**. Texte : « La balle passe par le point le plus haut. » | `vs:'S'`, `vv` 0 → 1 : v⃗ au sommet, horizontal ; lecture « v_S = v_0x = 5,0 m·s⁻¹ » ; `apres` : « Au sommet, seule v_y s'annule. v_x n'a jamais changé. » | « Au sommet, la vitesse de la balle est… » ✗ « nulle » (C-6) · ✓ « horizontale, non nulle » · ✗ « verticale, non nulle » (C-5) |
| 9 `symetrie-pari` · P (1.4.2.12) | « La descente » / « τ = 0,1 s » ; les points de la montée M₀ à M₈ et le sommet S, **rien sous le sommet côté descente**, ni quadrillage ni cote. Texte : « De O au sommet, il y a un peu moins de 9 intervalles de 0,1 s. La balle redescend jusqu'au niveau de O. » (la durée se lit en intervalles : aucun t_S calculé) | `n` jusqu'à 17 : la descente, point par point ; `miroir:1` : les points de la montée reportés en pointillé autour de la verticale de S tombent sur la descente ; chronomètre « montée 0,87 s · descente 0,87 s » ; `apres` : « La trajectoire est symétrique par rapport à la verticale du sommet. » | « La descente dure… » ✗ « moins que la montée » (C-9) · ✓ « autant que la montée » · ✗ « plus que la montée » (+11) |

### Partie 4 · Les équations horaires

| Clé | Avant | Après | Options |
|---|---|---|---|
| 10 `vitesse-xy` · D puis Q (1.4.2.11, 1.4.2.12) · `tir` `champ` `rep:1` | « Les équations horaires » ; « Projeter a⃗_G = g⃗ » / « départ en O à t = 0 » ; le repère (O, i⃗, j⃗), j⃗ vers le haut, v⃗₀ et α ; points cachés. Lignes : (1) a⃗_G = g⃗ et v⃗₀ sont dans le plan vertical (O, i⃗, j⃗) : la balle n'en sort pas, le mouvement est [[plan\|plan]] (r : « rien ne crée de vitesse hors de ce plan ») ; (2) g⃗ = −g·j⃗ (r : « g⃗ vers le bas, j⃗ vers le haut »). **Ni a_x ni a_y ne sont écrits** : la projection est le geste de l'élève. | `apres.tex` : dv_x/dt = 0 ; dv_y/dt = −g (« les équations différentielles du mouvement ») ; puis v_x = v₀·cos α ; v_y = −g·t + v₀·sin α (r : « la fonction dont la dérivée est …, qui vaut v_0x, v_0y à t = 0 ») ; `apres` : « 2019 N les écrit en x et y : dx/dt = v₀·cos α ; dy/dt = −g·t + v₀·sin α. C'est la même chose : v_x = dx/dt et v_y = dy/dt. » | « Les équations différentielles : » ✓ dv_x/dt = 0 ; dv_y/dt = −g · ✗ dv_x/dt = −g ; dv_y/dt = −g (C-7) · ✗ dv_x/dt = 0 ; dv_y/dt = g (C-3, signe) |
| 11 `horaires` · Q (1.4.2.12, 1.4.2.7) | « Les positions » / « v₀ = 10 m·s⁻¹ · α = 60° » ; le repère, v⃗₀. Texte : « x est la fonction dont la dérivée vaut v_x, y celle dont la dérivée vaut v_y, et x(0) = y(0) = 0. » L'`apres` de `vitesse-xy` (v_x, v_y littérales) est la seule formule au-dessus. | `apres.tex` : x(t) = v₀·cos α·t ; puis, en nombres, x(t) = 5,0·t ; y(t) = −5,0·t² + 8,7·t (« l'expression littérale avant le nombre ») | « y(t) = ? » ✓ −½·g·t² + v₀·sin α·t · ✗ −g·t² + v₀·sin α·t (N-I-9) · ✗ −½·g·t² + v₀·cos α·t (C-3) |
| 12 `graphes` · Q (1.4.2.8, 1.4.2.11) · `droite` `vxvy` | « Lire v_x et v_y » ; « Un autre tir » / « deux graphes » ; les deux panneaux, quadrillage 0,2 s × 3 m·s⁻¹, droites tracées ; **aucun point lu, aucune pente écrite**. Texte : « On a enregistré v_x et v_y d'un autre tir, lancé à t = 0. » | `pt:1` : (0 ; 9,0) sur v_x, (0 ; 12) et (1,2 ; 0) sur v_y ; `tri:1` : pente « −10 m·s⁻² » ; `apres` : « v₀ = √(9,0² + 12²) = 15 m·s⁻¹ ; tan α = 12/9,0, α ≈ 53° ; la pente de v_y vaut −g. » | « v₀ = ? » ✓ 15 m·s⁻¹ · ✗ 21 m·s⁻¹ (N-I-6) · ✗ 12 m·s⁻¹ (+6) |

### Partie 5 · La trajectoire (scène `mobile`, jeu `tir`, décor `champ`, `gr:0`)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 13 `eliminer` · D puis Q (1.4.2.12) | entièrement rédigée au §5.2 | | |
| 14 `rappel` · V (pause, A8) | texte : « Mi-parcours : une pause, puis un rappel. » ; « Au sommet » / « v₀ = 10 m·s⁻¹ · α = 60° » ; la parabole, le sommet marqué, v⃗ au sommet (horizontal) ; **a⃗ cachée**. L'étape joint deux faits : partie 2 (a⃗_G = g⃗ partout) et partie 3 (au sommet, v⃗ horizontal). | `ac:'S135'` : a⃗ = g⃗ (accent) au sommet, puis en trois autres points, identique | « Au sommet, a⃗_G est… » ✓ « égale à g⃗ » · ✗ « nulle » (+3) · ✗ « horizontale » (N-I-4) |

### Partie 6 · Flèche et portée (scène `mobile`, jeu `tir`, décor `champ`, `gr:0`, axes sans graduation)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 15 `fleche` · D puis Q (1.4.2.12, 1.4.2.7) | entièrement rédigée au §5.3 | | |
| 16 `portee` · Q puis D (1.4.2.12) | « La portée » / « v₀ = 10 m·s⁻¹ · α = 60° » ; la trajectoire complète, sans quadrillage, la cote de la flèche ; **aucune cote horizontale**. Texte : « La [[portee\|portée]] est la distance horizontale entre le départ et le retour au niveau du départ. Par symétrie, la balle revient au niveau de O à 2·t_S = 1,73 s. » | `cp` 0 → 1 ; puis `deriv` dans l'`apres` (la portée **établie**, chaque ligne avec sa raison) : x_P = v₀·cos α × 2·v₀·sin α/g (r : « x à l'instant 2·t_S ») ; x_P = v₀²·sin 2α/g (r : « 2·sin α·cos α = sin 2α, une identité de trigonométrie ») | « Portée = ? » ✓ 8,7 m · ✗ 4,3 m (C-1 : x_S, l'abscisse du sommet) · ✗ 17 m (+9 : v₀·t, v₀ non projetée) |
| 17 `angle-pari` · P (1.4.2.12) | « Un autre angle » / « v₀ = 10 m·s⁻¹ » ; le tir à 60° en fantôme (`fant:1`), sa portée cotée « 8,7 m ». Texte : « Même v₀, on tire à 30°. » | `al` 60 → 30 : le second tir, plus bas, tombe au même point ; cotes des deux flèches (3,75 m ; 1,25 m) ; `apres` : « sin 2α a la même valeur pour α et 90° − α : même portée, pas même flèche. » | « À 30°, la portée est… » ✗ « plus grande » (C-1) · ✓ « la même » · ✗ « plus petite » (C-1) |
| 18 `tir` · M (1.4.2.12, TP 3) · `ctl:'tir'` | « Change α et v₀ » / « la portée et la flèche s'écrivent sous la figure » ; curseurs ; `need` : chaque curseur bougé. Texte : « Cherche l'angle qui va le plus loin. Puis double v₀. » | `fort` : « La portée est la plus grande à 45°, et elle varie comme v₀². » | (manipulation) |

### Partie 7 · Lancé d'une hauteur (scène `mobile`, jeu `tir`, décor `champ`, O au sol)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 19 `origine` · Q (1.4.2.12) | « Lancé d'une hauteur » ; « O au sol » / « h = 4,0 m · v₀ = 10 m·s⁻¹ · α = 60° » ; le sol, le point de départ A à h au-dessus de O, le repère (O, i⃗, j⃗) au sol, v⃗₀ et α. Texte : « Les sujets placent souvent O au sol, sous le point de départ. » | `apres.tex` : y(t) = −5,0·t² + 8,7·t + 4,0 | « y(t) = ? » ✓ −½·g·t² + v₀·sin α·t + h · ✗ −½·g·t² + v₀·sin α·t (+4) · ✗ −½·g·t² + v₀·sin α·t − h (+4) |
| 20 `impact` · Q (1.4.2.12, 1.4.2.7) | « L'instant d'impact » / « y(t) = −5,0·t² + 8,7·t + 4,0 » ; la trajectoire cachée sous A. Texte : « Au sol, y = 0. » | `n` jusqu'à l'impact ; `apres` : « −5,0·t² + 8,7·t + 4,0 = 0 : on garde la racine positive, t ≈ 2,11 s ; x = 5,0 × 2,11 ≈ 10,6 m. » | « La balle touche le sol à… » ✓ 2,1 s · ✗ 1,7 s (+4) · ✗ 0,89 s (+7) |

### Partie 8 · Retour à l'énigme

21 `retour` · `tir` `table` (les deux balles, `oy:1` : leurs ombres verticales confondues ; lecture « mêmes hauteurs à
chaque éclair ») · texte du §2 (retour), sans action ; `fort` cité au §2.

### Partie 9 · Au bac (voir §7)

| Clé | Avant | Après | Options |
|---|---|---|---|
| 22 `bac` · Q · `tir` `19n` | « Au bac » ; « Sujet 2019 N, Ex. IV, partie II » / « α = 18° · g = 10 m·s⁻² » ; la figure redessinée (C, axes non gradués, V⃗_C, P) ; texte : la consigne de départ et la question 1 citées. **Questions 2 et 3 non affichées.** | `apres` : « Le sujet donne le résultat : il faut l'établir. » | « Question 1, premier geste ? » ✓ « définir le système et le référentiel » · ✗ « projeter V⃗_C sur les axes » (+5 : sauter la loi, partir des conditions initiales) · ✗ « dériver les expressions données » (+5 : partir du résultat). Trois gestes de même forme, tous sur la seule question 1, tous visibles dans son texte. Indices : « La question 1 dit : “En appliquant la deuxième loi de Newton”. Par quoi commence toute application de cette loi ? » ; « Les expressions données sont ce qu'il faut montrer : on ne part pas d'elles. » |
| 23 `bac-ed` · D commenté (1.4.2.12) | lignes du §7 ; barèmes 0,5 et 0,5 cités | | (sans action) |
| 24 `bac-a` · Q (1.4.2.12) | 3 et 3.1 cités ; x_G = 19,02·t et y_G = −5·t² + 6,18·t à l'écran (question 2) ; la figure ; **3.2 non affichée** | `apres` : y_G = 0 en t = 6,18/5 = 1,236 s ; CP = 19,02 × 1,236 ≈ 23,5 m < 30 m : « le saut n'est pas réussi » | « CP = ? » ✓ 23,5 m · ✗ 11,8 m (C-1) · ✗ 1,9 m (C-1) |
| 25 `bac-b` · Q (1.4.2.12) | 3.2 cité ; CP = 23,5 m (l'`apres` précédent) | `apres` : CP = V_C²·sin 2α/g ; CP ≥ 30 m donne V_min = √(30·g/sin 36°) ≈ 22,6 m·s⁻¹ | « V_min ≈ ? » ✓ 22,6 m·s⁻¹ · ✗ 25,5 m·s⁻¹ (C-1) · ✗ 31,2 m·s⁻¹ (C-2). Indices : « La portée varie comme V_C², pas comme V_C. » ; « Quel angle figure sous le sinus dans la formule de la portée ? » |
| 26 `bac2-ed` · D puis Q (1.4.2.12) · `tir` `23r` | « Sujet 2023 R, Ex. 4, partie I » / « V₀ = 16 m·s⁻¹ · α = 18° · h = 3 m » ; la figure 1 redessinée (O au sol, A sur l'axe y) ; question 1 citée. **Question 2 (l'équation de la trajectoire, qui contient h) non affichée.** Lignes : système {ballon}, référentiel terrestre considéré galiléen, chute libre ; a_x = 0, a_y = −g ; v_x = V₀·cos α, v_y = −g·t + V₀·sin α ; x(t) = V₀·cos α·t. | `apres` : question 2 citée, et l'équation de la trajectoire « déduite » en deux rangées | « y(t) = ? » ✓ −½·g·t² + V₀·sin α·t + h · ✗ −½·g·t² + V₀·sin α·t (+4) · ✗ −½·g·t² + V₀·cos α·t + h (C-3) |
| 27 `bac2-a` · Q (1.4.2.12) | question 3 citée ; l'équation de la trajectoire (question 2) à l'écran ; D = 11 m, H_f = 2,4 m au sous-titre | `apres` : « 3,96 m > 2,4 m : le ballon passe au-dessus du filet. » | « y(D) ≈ ? » ✓ 3,96 m · ✗ 4,21 m (C-2 : x²/V₀² au lieu de x²/(V₀·cos α)², le cos² perdu) · ✗ 9,19 m (C-2 : signe du terme en x²) |
| 28 `bac2-b` · Q (1.4.2.12) | question 4 citée (t_s = 1,41 s) ; d = 9 m au sous-titre | `apres` : « D + d = 20 m < 21,5 m : le ballon tombe au-delà de la ligne de fond. » | « Ligne suivante ? » ✓ « x_s = V₀·cos α·t_s ≈ 21,5 m » · ✗ « x_s = V₀·t_s ≈ 22,6 m » (+9) · ✗ « x_s = V₀·sin α·t_s ≈ 7,0 m » (C-3) |

### Partie 10 · Bilan (scènes `quiz`, `end`) : quatre copies fautives

Les erreurs qui coûtent des points dans les sujets relevés. Chaque copie porte des valeurs neuves ; rien d'autre à
l'écran que la copie. Ici les trois options portent chacune une raison.

| Clé | Avant | Options |
|---|---|---|
| 29 `q1` · V (1.4.2.12) | « Copie : “Axe Oy vers le haut. a_y = g, donc v_y = g·t + v₀·sin α.” Son erreur ? » | ✓ « le signe : a_y = −g sur un axe montant » · ✗ « la projection : v₀·cos α sur Oy » (C-3) · ✗ « aucune : a_y vaut g sur tout axe » (C-3) |
| 30 `q2` · V (1.4.2.11) | « Copie : “Au sommet, la vitesse est nulle : v_x = v_y = 0.” Son erreur ? » | ✓ « seule v_y est nulle : v = v₀·cos α » · ✗ « seule v_x est nulle : v = v₀·sin α » (C-5) · ✗ « aucune : au sommet, la balle s'arrête » (C-6) |
| 31 `q3` · V (1.4.2.12) | « Copie : “On double v₀, même angle : la portée double.” Son erreur ? » | ✓ « la portée varie comme v₀² : elle quadruple » · ✗ « la portée dépend de α seul : elle ne change pas » (C-1) · ✗ « aucune : la portée suit v₀ » (C-1) |
| 32 `q4` · V (1.4.2.12) | « Copie : “O au sol, départ en A à h = 2,0 m. y = −½·g·x²/(v₀·cos α)² + x·tan α.” Son erreur ? » (forme 2023 R Q2 ; même geste « Montrer / Déduire que » en 2024 R et 2025 R) | ✓ « le + h manque : en x = 0, y doit valoir h » · ✗ « le cos² est en trop : il faut x²/v₀² » (C-2) · ✗ « aucune : h ne compte qu'au départ » (+4) |
| 33 `fin` · `end` | six lignes : le poids ne change que la vitesse verticale ; chute libre, a⃗_G = g⃗, la masse ne joue pas ; v_x = v₀·cos α constante, v_y = −g·t + v₀·sin α ; y = −g·x²/(2·v₀²·cos²α) + x·tan α ; flèche (v_y = 0), portée (y = 0), symétrie ; O au sol : + h. Une ligne de notation : « Les sujets écrivent V₀ (ou V_C, V_B) pour v₀. » Renvois piège par piège (§8). | |

---

## 5. Trois étapes entièrement rédigées (modèles pour l'auteur)

### 5.1 `ombre-x` · pari de prédiction, figure-clé (étape 6)

- **Partie** : Les deux ombres. **Scène** `mobile`, jeu `tir`,
  `set: { decor: 'champ', v0: 10, al: 60, h: 0, tau: 0.1, n: 0, nmax: 8, pts: 0, ox: 0, oy: 0, vv: 0, rep: 1, gr: 0.5 }`.
  Titre « L'ombre sur l'axe horizontal » ; sous-titre « v₀ = 10 m·s⁻¹ · α = 60° · τ = 0,1 s ». Le point O, le repère
  (O, i⃗, j⃗) sans graduation chiffrée, le quadrillage de 0,5 m, v⃗₀ à l'échelle des vitesses (segment gradué en coin) et
  l'arc de l'angle α. **Aucun point, aucune ombre, aucune trajectoire.**
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; les étapes précédentes. `galere` n'a donné que le
  constat (« elle touche le pied du mât… Pourquoi ? On y revient. »), sans raison ; `dv-pari` a montré Δv⃗ vertical ;
  `chute-libre`, a⃗_G = g⃗. **Aucun écran ne dit ce que fait la vitesse horizontale** : l'énigme a montré que la vitesse
  horizontale ne change pas la chute, pas l'inverse ; v_x et v_y n'ont pas encore été écrits. Le pari se raisonne depuis
  Δv⃗ vertical, ou se perd sur l'œil qui voit la balle « ralentir » en montant.
- **Texte** : « Lance la balle vers le haut, à 60° de l'horizontale. Toutes les 0,1 s, marque son ombre sur l'axe
  horizontal. »
- **Question** (`BET`) : « Pendant la montée, les écarts entre deux ombres horizontales… »
  1. « diminuent » · fb : « Tu penses que la balle ralentit sur les deux axes. Elle ralentit en montant, mais seulement
     sur l'axe vertical : à l'horizontale, aucune force. »
  2. « restent égaux » · fb : « Rien n'agit à l'horizontale : la vitesse n'y change pas. »
  3. « augmentent » · fb : « Tu prolonges l'élan du lancer : une fois la balle partie, plus rien ne la pousse à
     l'horizontale. »
- **Indice** : sans objet (pari sans `ok`).
- **Révélation** : `seq` `ox` 0 → 1 avec `n` 0 → 8 (900 ms) : les ombres horizontales de la montée paraissent une à une,
  à 0,5 m l'une de l'autre, sur l'axe ; **la balle et ses points restent cachés** (ils viennent à `ombre-y`), **rien
  après le sommet**. Puis la lecture « chaque écart : 0,50 m en 0,1 s : v_x = 5,0 m·s⁻¹ », écrite à la fin.
- **Après** (`fort`) : « À l'horizontale, aucune force : la vitesse s'y conserve. C'est pourquoi la pierre de Gassendi
  tombe au pied du mât. »
- Conceptions : (1) C-5, leurre principal ; (3) N-I-1 (la force du lancer agirait encore). Le fait revient dans
  `sommet-pari` (8), `rappel` (14), `q2` (30) et `retour` (21).

### 5.2 `eliminer` · dérivation avec une ligne choisie (étape 13)

- **Partie** : La trajectoire. **Scène** `mobile`, jeu `tir`,
  `set: { decor: 'champ', v0: 10, al: 60, n: 17, pts: 1, ox: 0, oy: 0, par: 0, rep: 1, gr: 0 }`. Titre « Éliminer le
  temps » ; sous-titre « v₀ = 10 m·s⁻¹ · α = 60° ». Les points de la trajectoire, montée et descente (la descente est
  connue depuis `symetrie-pari`), sans tracé continu, sans quadrillage.
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; l'`apres` de `horaires` (x = v₀·cos α·t ; x = 5,0·t ;
  y = −5,0·t² + 8,7·t) n'est plus affiché. Aucune équation en x seul n'a paru.
- **Texte** : « La trajectoire relie y à x, sans t. Tire t de l'équation la plus simple, puis remplace. »
- **`deriv`** (deux lignes, puis la troisième se choisit) :
  1. x = v₀·cos α·t ; y = −½·g·t² + v₀·sin α·t · r : « les équations horaires »
  2. t = x / (v₀·cos α) · r : « on tire t de l'équation en x, la plus simple »
- **Question** (`pari` avec `ok`, cachée jusqu'à la 2ᵉ ligne) : « On remplace t dans y : »
  1. ✓ « y = −g·x²/(2·v₀²·cos²α) + x·tan α » · fb : « Oui : t² = x²/(v₀·cos α)², et v₀·sin α·t = x·tan α. »
  2. ✗ « y = −g·x²/(v₀²·cos²α) + x·tan α » · fb : « Tu as perdu le ½ de −½·g·t². Il reste au dénominateur : 2·v₀²·cos²α. » ·
     indice : « Que devient −½·g·t² quand t = x/(v₀·cos α) ? »
  3. ✗ « y = −g·x²/(2·v₀²) + x·tan α » · fb : « Tu as élevé v₀ au carré, pas v₀·cos α. Le cos² reste. » · indice :
     « t² = x² / (v₀·cos α)² : que devient le dénominateur ? »
- **Après** : `tex` (deux rangées) y = −g·x²/(2·v₀²·cos²α) ; + x·tan α ; `html` : « Ici, y = −0,20·x² + 1,73·x. C'est
  une [[parabole\|parabole]]. Les sujets l'écrivent aussi y = −½·g/(v₀·cos α)²·x² + (tan α)·x : c'est la même. » (deux
  rangées pour la seconde forme, §3.3) ; puis `par` 0 → 1 : la parabole se trace sur les points.
- Conceptions : (2) C-2, leurre principal (½ oublié) ; (3) C-2 (cos² oublié). Capacité 1.4.2.12. Le geste revient dans
  `bac2-ed` (`apres`, question 2) et les gabarits 2, 5, 6.

### 5.3 `fleche` · dérivation, la relation sans le temps choisie (étape 15)

- **Partie** : Flèche et portée. **Scène** `mobile`, jeu `tir`,
  `set: { decor: 'champ', v0: 10, al: 60, n: 17, par: 1, pts: 0, cf: 0, rep: 1, gr: 0 }`. Titre « La flèche » ;
  sous-titre « v₀ = 10 m·s⁻¹ · α = 60° ». La parabole, **sans quadrillage ni graduation** (l'axe y n'a que sa pointe :
  la hauteur du sommet ne se lit pas), le sommet marqué d'un point sans valeur.
- **Ce que l'élève a sous les yeux** : la figure ; le texte ; le rappel vient de montrer a⃗ = g⃗ au sommet et v⃗ horizontal.
  **Aucune hauteur n'est écrite** ; v_0y = 8,7 m·s⁻¹ ne figure qu'à `horaires` (quatre étapes plus haut), et 3,75 n'a
  jamais paru (le quadrillage a disparu dès `sommet-pari`).
- **Texte** : « La [[fleche\|flèche]] est la hauteur du sommet au-dessus du point de départ ; ici O est au départ, c'est
  y_S. Sur l'axe vertical, on peut éliminer t sans le calculer. »
- **`deriv`** (deux lignes données, la troisième se choisit) :
  1. v_y = −g·t + v₀·sin α · r : « établie plus haut »
  2. y = −½·g·t² + v₀·sin α·t · r : « établie plus haut »
- **Question** (Q, cachée jusqu'à la 2ᵉ ligne) : « On élimine t entre les lignes 1 et 2 : »
  1. ✓ « v_y² − (v₀·sin α)² = −2·g·y » · fb : « Oui : c'est la relation v² − v₀² = 2·a·Δy du mouvement uniformément
     varié, avec a = −g. »
  2. ✗ « v_y² − (v₀·sin α)² = −g·y » · fb : « Tu as perdu le 2 : dans v² − v₀² = 2·a·Δy, le 2 vient du ½ de y(t). » ·
     indice : « Dans le mouvement uniformément varié, v² − v₀² vaut combien de fois a·Δy ? »
  3. ✗ « v_y² − (v₀·sin α)² = +2·g·y » · fb : « Le signe : sur un axe montant, a_y = −g. » · indice : « Quand la
     balle monte (y grandit), v_y² grandit-il ou diminue-t-il ? »
- **Révélation** : la 3ᵉ ligne s'écrit avec sa raison, puis `cf` 0 → 1 : la cote verticale du sommet, étiquette
  « 3,75 m » à la fin du tracé.
- **Après** : `html` : « Au sommet, v_y = 0 : (v₀·sin α)² = 100 × 0,75 = 75, donc y_S = 75/20 = 3,75 m. » (le carré se
  calcule sur sin²60° = 0,75, pas sur 8,7 arrondi : 8,7²/20 donnerait 3,78) ; `tex` y_S = v₀²·sin²α / (2·g) ; `html` :
  « Au sommet, t_S = v₀·sin α / g = 0,87 s : les 8,7 intervalles de la montée. »
- Conceptions : (2) N-I-9 (le 2 de la relation du MRUV perdu), leurre principal ; (3) C-3 (signe de a_y). Capacités
  1.4.2.12, 1.4.2.7. t_S sert à `portee` (16, durée du vol 2·t_S, que `symetrie-pari` a fait prévoir) ; la relation en
  v² revient au gabarit 3.

---

## 6. Conceptions erronées → étapes (B5)

Sources : `content/pc/chute-mouvements-plans/items.yaml` (C-, préfixe `mc.physics.pc_chute_plans.`, l. 11-88) ;
`content/pc/lois-de-newton/items.yaml` (N-, préfixe `mc.physics.pc_lois_newton.`, numérotation de `lois-de-newton.md`
§6) ; bible M3 ; ajoutées ici (+), avec leur raison. **Cette table est la liste « conception → étape » à rendre avec la
leçon.**

| # | Conception (slug) | Source | Étape qui la confronte (leurre) |
|---|---|---|---|
| C-1 | portée, flèche et angle mal maîtrisés : portée et flèche confondues, angle optimal le plus grand, portée en v₀ (`portee-fleche-et-angle-mal-maitrises`) | items ; bible | `portee` (x_S), `angle-pari`, `bac-a`, `bac-b`, `q3` |
| C-2 | équation de la trajectoire mal établie : ½, cos², signe (`equation-de-trajectoire-mal-etablie`) | items ; bible | `eliminer`, `bac-b`, `bac2-a` (cos², signe), `q4` (cos²) |
| C-3 | signe de a_y, sin et cos permutés (`signe-et-projection-mal-poses`) | items ; bible | `sav-test`, `vitesse-xy` (dv_y/dt = +g), `horaires` (cos pour sin), `fleche` (+2·g·y), `bac2-ed`, `bac2-b`, `q1` |
| C-4 | force de Lorentz (`force-de-lorentz-mal-comprise`) | items | **hors leçon** (§1.3) |
| C-5 | v_x varie pendant le vol (`vx-varie-pendant-le-vol`) | items ; bible | `ombre-x`, `sommet-pari` (« verticale, non nulle »), `q2` |
| C-6 | vitesse nulle au sommet (`vitesse-nulle-au-sommet`) | items ; bible | `sommet-pari`, `q2` |
| C-7 | le poids agit sur l'horizontale (`poids-agit-sur-lhorizontale`) | items ; bible | `vitesse-xy` (dv_x/dt = −g) ; gabarits 1 (a_x ≠ 0) et 7 |
| C-8 | la masse change la trajectoire en chute libre (`masse-influe-en-chute-libre`) | items ; bible | `chute-libre` |
| C-9 | descente plus courte que la montée (`descente-plus-courte-que-montee`) | items ; bible | `symetrie-pari` |
| C-10 à C-23 | frottement à v_lim, Archimède, Euler, orbites, Kepler, géostationnaire (`frottement-disparait-a-vlim` … `kepler3-donnees-non-preparees`, l. 90-190) | items | **hors leçon** (chute verticale, satellites) |
| N-I-1 | le mouvement a besoin d'une force qui l'entretient (`force-entretient-mouvement`) | items N | `galere` (les deux leurres : l'élan s'use ; la pierre perd d'un coup la vitesse du navire), `ombre-x` (« augmentent » : la force du lancer agirait encore) |
| N-I-2 | l'élan reçu s'épuise (`impetus-elan-stocke`) | items N | `ombre-y` (« restent égaux ») |
| N-I-4 | a⃗ dans le sens de v⃗ (`force-liee-a-vitesse`) | items N | `dv-pari`, `ombre-y` (« augmentent »), `rappel` |
| N-I-6 | résultante mal composée : somme des normes (`resultante-mal-composee`) | items N | `graphes` |
| N-I-9 | relations du MRUV fausses, ½ ou 2 oublié (`erreur-cinematique-uniforme`) | items N | `horaires` (−g·t²), `fleche` (−g·y) |
| N-I-21 | l'accélération traitée comme un nombre, forme B : vers le centre (`acceleration-traitee-comme-un-nombre`) | items N | `dv-pari` |
| +1 | la vitesse horizontale soutient la balle : la lancée tombe moins vite | ajoutée : forme projectile de N-I-2 ; analogie du mât, bible M3 l. 1269 | `ensemble-pari` |
| +2 | plus de vitesse fait tomber plus vite (les deux mouvements d'un seul bloc) | ajoutée : forme de C-5, items l. 67 | `ensemble-pari` |
| +3 | a⃗ nulle au sommet (parce que v_y l'est) | ajoutée : forme de C-6 portée sur a⃗ | `rappel` |
| +4 | origine au sol, h oublié ou de signe faux | ajoutée : bible M3, « piège de copie », l. 1256 | `origine`, `impact`, `bac2-ed`, `q4` |
| +5 | au bac, sauter la loi : partir des conditions initiales ou du résultat donné | ajoutée (bible, « piège de copie ») | `bac` (les deux leurres) |
| +6 | v_y(0) pris pour v₀ | ajoutée : lecture de 2021 R | `graphes` |
| +7 | temps de chute depuis h, vitesse de départ oubliée (√(2h/g)) | ajoutée | `impact` |
| +9 | v₀ non projetée (x = v₀·t) | ajoutée : forme de C-3 | `sav-test`, `portee` (17 m), `bac2-b` |
| +10 | distance le long d'une pente prise pour x_E (OE = x_E) | ajoutée : ancienne leçon, `lesson.md` l. 332-336 | **gabarit 6** (forme 2025 R) |
| +11 | la descente part d'une vitesse nulle, donc elle dure plus longtemps que la montée | ajoutée : l'inverse de C-9, que C-9 ne couvre pas | `symetrie-pari` |

**Un leurre principal par pari** (B5) : `ensemble-pari` +1, `galere` N-I-1, `dv-pari` N-I-4, `ombre-x` C-5, `ombre-y`
N-I-2, `sommet-pari` C-6, `symetrie-pari` C-9, `angle-pari` C-1. Toutes les conceptions de la fiche bible M3 (sommet
nul C-6, v_x qui ralentit C-5, poids sur x C-7 (à `vitesse-xy`), plus lourd va plus loin C-8, descente plus rapide C-9,
portée et flèche confondues et angle optimal C-1, ½ ou coefficient faux C-2, origine au sol +4, sin et cos permutés C-3)
ont un leurre. De
la famille projectile d'`items.yaml` : huit sur huit ont un leurre (C-1 à C-3, C-5 à C-9) ; C-4 et C-10 à C-23 sont
hors leçon. « Longueur de trajectoire confondue avec la portée » (dans C-1) n'a pas de leurre propre : gabarit 3.

---

## 7. Au bac (B6)

**Les sujets disponibles.** `docs/sujets/pc/chute-mouvements-plans.md` n'a qu'une entrée projectile : 2019 N, Ex. IV,
Partie II (statut vérifié, promue après quatre passes, l. 118-193). Le sas `docs/sujets/_incoming/` contient sept autres
exercices de projectile (tous marqués « vérifié » dans le sas, **non promus** dans le fichier de la notion) :

| Sujet | Lignes | Ce qu'il apporte | Rôle ici |
|---|---|---|---|
| 2019 N, Ex. IV, Partie II (2 pts : 4 × 0,5) | `pc/chute-mouvements-plans.md` l. 295-319 | équations en dx_G/dt, V_C par les horaires numériques, portée comparée à 30 m, V_min | **exemple commenté** |
| 2023 R, Ex. 4, Partie I (3 pts : 1 + 0,5 + 0,75 + 0,75) | `pc-spc-2023-r.md` l. 495-574 | O au sol (+ h), obstacle (filet), zone d'arrivée | **exemple complété** |
| 2021 R, Ex. 5 (3 pts : 6 × 0,5) | `pc-spc-2021-r.md` l. 631-731 | v_x(t), v_y(t) → g, α, V₀ ; vitesse en E | `graphes` (forme, valeurs neuves) ; gabarit 4 |
| 2024 R, Ex. 5, partie 2 (2,75 pts : 1 + 0,5 + 0,5 + 0,75) | `pc-spc-2024-r.md` l. 681-762 | j⃗ vers le bas, y = +8,85x² + 0,36x ; un point de la trajectoire ; vitesse en N | gabarits 2, 6 |
| 2025 R, Ex. 4, Partie I (2 pts : 0,5 + 0,5 + 1) | `pc-spc-2025-r.md` l. 493-544 | départ horizontal, impact sur un plan incliné, d = OE | gabarit 6 |
| 2015 N, Ex. 4, Partie 1 (3 pts : 1 + 0,5 + 0,75 + 0,75) | `pc-2015-n.md` l. 2179-2283 | θ = 45°, x_S, passage par un point (le trou) | gabarits 3, 5 |
| 2011 N, situation 3 (2,25 pts, d'après le classement l. 1441) | `pc-2011-n.md` l. 1014-1033 | v_D depuis les coordonnées du point d'arrivée | gabarit 6 |
| 2010 N, Mécanique 2 | `pc-2010-n.md` l. 1597-1617 | force horizontale constante en plus du poids | aucun (§1.3) |

2011 N et 2010 N précèdent la filière internationale (2010 N prend g = 9,8) : contenu seulement, pas modèles de forme.
**Aucun sujet SM ni SVT n'est transcrit** pour ce chapitre [NT]. La bible cite SM N 2026 (ballon de basket, condition
de panier) [OFF-sujet], non transcrit : il ne sert pas (§9.3 point 7).

**L'exemple commenté** : bac PC 2019, session normale (NS28F), Exercice IV, « II- Etude du mouvement de G lors de la
phase du saut », barème imprimé 4 × 0,5 = 2 pts. Données : g = 10 m.s⁻², α = 18°, m = 190 kg ; repère (C, i⃗₁, j⃗₁) ;
P à la hauteur de C. Citations mot pour mot (`pc/chute-mouvements-plans.md` l. 297-319) :
- consigne : « A un instant choisi comme nouvelle origine des dates (t = 0), le système (S) quitte le tremplin lors du
  passage de G par le point C avec une vitesse $\vec{V_C}$ formant un angle $\alpha = 18°$ avec l'horizontale. (S)
  retombe en une position où le point G se confond avec le point P. On suppose que le système n'est soumis qu'à son
  poids au cours de cette phase. »
- 1 (0,5) : « En appliquant la deuxième loi de Newton, montrer que les équations différentielles vérifiées par les
  coordonnées $x_G(t)$ et $y_G(t)$ du centre d'inertie G dans le repère $(C, \vec{i_1}, \vec{j_1})$ s'écrivent ainsi :
  $\dfrac{dx_G}{dt} = V_C.\cos\alpha$ et $\dfrac{dy_G}{dt} = -g.t + V_C.\sin\alpha$ »
- 2 (0,5) : « Les expressions numériques des équations horaires $x_G(t)$ et $y_G(t)$ du mouvement de G s'écrivent
  ainsi : $x_G(t) = 19{,}02.t$ et $y_G(t) = -5.t^2 + 6{,}18.t$ ($x_G$ et $y_G$ exprimées en mètre et $t$ en seconde).
  Vérifier que la vitesse de G au point C est : $V_C = 20\ \text{m.s}^{-1}$. »
- 3 : « On considère qu'un saut est réussi si la condition $CP \geq 30\ \text{m}$ est vérifiée. » 3.1 (0,5) : « Montrer
  que le saut effectué dans ce cas n'est pas réussi. » 3.2 (0,5) : « Déterminer la vitesse minimale $V_{min}$ avec
  laquelle doit passer G par le point C pour que le saut soit réussi. »

Déroulé :
- `bac` : le premier geste (trois options d'une seule action, §4).
- `bac-ed` (D commenté) : système {(S)} ; référentiel terrestre considéré galiléen ; (S) n'est soumis qu'à son poids ;
  m·a⃗_G = m·g⃗, donc a⃗_G = g⃗ ; dans (C, i⃗₁, j⃗₁) : a_x = 0, a_y = −g ; à t = 0, v_x = V_C·cos α et v_y = V_C·sin α, d'où
  dx_G/dt = V_C·cos α et dy_G/dt = −g·t + V_C·sin α (question 1, 0,5). Question 2 : on identifie V_C·cos α = 19,02 et
  V_C·sin α = 6,18 ; V_C = √(19,02² + 6,18²) ≈ 20,0 m·s⁻¹ (0,5), « l'expression littérale avant le nombre ».
- `bac-a` (3.1) : P est à la hauteur de C, y_G = 0 : t_P = 6,18/5 = 1,236 s ; CP = 19,02 × 1,236 ≈ 23,5 m < 30 m.
- `bac-b` (3.2) : CP = V_C²·sin 2α/g (par t_P = 2·V_C·sin α/g) ; CP ≥ 30 m ⟺ V_C ≥ √(30·g/sin 36°) ≈ 22,6 m·s⁻¹.

**Le second exemple, que l'élève complète** : bac PC 2023, session de rattrapage (RS 28F), Exercice 4, « Partie I :
Etude du mouvement d'un ballon dans un champ de pesanteur uniforme », barème imprimé 1 + 0,5 + 0,75 + 0,75 = 3 pts.
Données : V₀ = 16 m.s⁻¹ ; α = 18° ; H_f = 2,4 m ; d = 9 m ; D = 11 m ; h = OA = 3 m ; g = 10 m.s⁻². Citations mot pour mot
(`pc-spc-2023-r.md` l. 535-544) :
- 1 (1 pt) : « En appliquant la deuxième loi de Newton, établir les équations horaires $x(t)$ et $y(t)$ du mouvement de
  G. »
- 2 (0,5 pt) : « Déduire que l'équation de la trajectoire du mouvement de G s'écrit :
  $y = -\dfrac{1}{2}\dfrac{g}{(V_0\cos\alpha)^2}\,x^2 + (\tan\alpha).x + h$. »
- 3 (0,75 pt) : « Montrer que le ballon passe au-dessus du filet (on néglige le rayon du ballon devant $H_f$). »
- 4 (0,75 pt) : « Le ballon atteindra le sol à l'instant $t_s = 1{,}41\,\text{s}$. Le ballon tombe-t-il entre le filet et
  la ligne du fond du camp adverse ? Justifier. »

**Les lignes que l'élève choisit** (B6, au moins deux) : à `bac2-ed`, la ligne y(t) (le + h, que la question 2 montrerait :
d'où la question 2 cachée jusqu'à l'`apres`) ; à `bac2-b`, la ligne x_s. Entre les deux, une valeur à calculer sur
l'équation donnée (`bac2-a`, y(D)). Les `apres` rédigent 2 (on remplace t = x/(V₀·cos α), « déduire » : le + h reste),
3 (y(11) ≈ 3,96 m > 2,4 m) et 4 (x_s ≈ 21,5 m > D + d = 20 m : le ballon tombe au-delà de la ligne de fond, donc **non**).

Contrôle B3 : aucun leurre ne retombe sur la bonne valeur (§9.1). Aucun point de barème n'est inventé : ceux-ci sont
imprimés dans les sujets.

---

## 8. Les exercices générés (`components/pilote/exercices/mouvement-plan.js`), sept gabarits

Format de `exercices/modele.js` : réponse calculée, chaque piège porte `fb` et `erreur` (id du §6), chaque question
`sujet`. **Capacités, par filière** : `pc-pc` et `pc-sm` : `1.4.2.11`, `1.4.2.12`, `1.4.2.7`, `1.4.2.8` ; `pc-svt` :
`1.4.2.7` (projectile, document), `1.4.2.8` (projectile, loi de Newton), `1.4.2.3` (MRUV), `1.4.2.4` (diagramme v(t)).
**Les deux jeux se croisent** (§1.2) : chaque gabarit porte un objet `capacites: { 'pc-pc': [...], 'pc-sm': [...],
'pc-svt': [...] }`, jamais une liste commune. **Tolérances** : calcul depuis des valeurs imprimées, `tol.rel` 0,02 ;
valeur lue sur une figure, la figure porte un quadrillage, les points utiles tombent sur des nœuds, `tol.rel` 0,12, et
toute grandeur calculée depuis une lecture hérite d'une tolérance propagée (ci-dessous). **Rejet** : un piège à moins de
2 % de la réponse (ou dans sa tolérance), une coïncidence de chiffres, un tirage où le projectile ne franchit pas le
sommet avant l'impact quand la question porte sur la flèche. **Jamais** une question ne redonne une valeur qu'une
question précédente fait trouver (pas de « Vérifier que V_C = … » après une lecture : les gabarits demandent
« Calculer »).

**Niveaux d'habileté du cadre** (intitulés officiels) : **R** « Utilisation des ressources (connaissances et
savoir-faire) », **E** « Application d'une solution expérimentale », **P** « Résolution de problème ». Poids, tableaux
« Niveaux d'habiletés » des trois cadres : PC 50 / 15 / 35 (`pc-pc.yaml` l. 44-56, p. 18) ; SM 45 / 15 / 40
(`pc-sm.yaml` l. 45-57, p. 19) ; SVT 60 / 15 / 25 (`pc-svt.yaml` l. 48-60, p. 13-14). Dans les trois, les 15 % de E sont
une cellule fusionnée du tableau de spécification : **10 % pour toute la physique**, 5 % pour la chimie (`pc-pc.yaml`
l. 58-59 et 71 ; `pc-sm.yaml` l. 59-60 ; `pc-svt.yaml` l. 61-62). Ces poids servent de poids de tirage, répartis
également entre les gabarits d'un niveau (PC : 12,5 par gabarit R, 15 pour le gabarit E, 17,5 par gabarit P) ; le
tirage ne prétend pas reproduire la part du chapitre dans l'épreuve. `niveau` du modèle : 1 application,
2 entraînement, 3 niveau bac. **Notation** : les gabarits de niveau 3 écrivent la vitesse initiale en capitale (V₀),
comme les sujets (§3.3) ; les niveaux 1 et 2 gardent v₀, comme la leçon.

| # | id | Niveau | Tirage et réponse | Capacités (PC ; SVT) | Pièges (calcul) |
|---|---|---|---|---|---|
| 1 | `tir-composantes` | R, niveau 1 | v₀ ∈ [5 ; 30] m·s⁻¹, α ∈ {15, 20, 30, 37, 45, 53, 60, 70}° : v_0x, v_0y ; a_x, a_y ; **les équations différentielles** (QCM entre
dv_x/dt = 0 ; dv_y/dt = −g et ses formes fautives, ou la forme de 2019 N en dx/dt, dy/dt ; repère tiré montant ou
descendant) ; v_x(t), v_y(t) à un t tiré avant le sommet ; nature du mouvement sur chaque axe (uniforme ; uniformément varié) ; parmi trois dessins, la direction de v⃗ et celle de a⃗ en un point tiré (montée, sommet, descente) ; le mouvement est-il plan ? | 1.4.2.11, 1.4.2.12, 1.4.2.7 ; 1.4.2.7, 1.4.2.8, 1.4.2.3 | sin et cos permutés (C-3) ; a_y = +g sur un axe montant (C-3) ; v₀ non projetée (+9) ; v_x qui diminue (C-5) ; v = 0 au sommet (C-6) ; a⃗ tangente (N-I-4) ou nulle au sommet (+3) ; a_x ≠ 0 ou dv_x/dt = −g (C-7) ; dv_y/dt = +g sur un axe montant (C-3) |
| 2 | `tir-horaires-trajectoire` | R, niveau 2 | v₀, α, h ∈ {0 ; 1,0 ; 2,0 ; 3,0 ; 4,0} m, origine au départ ou au sol : x(t), y(t), y(x) (coefficients numériques) ; un point (x_N ; y_N) tiré sur la trajectoire ou à côté : « G passe-t-il par N ? » (forme 2024 R 2-3-1, 2015 N 4). **Une fois sur quatre, repère de 2024 R** (i⃗ dans le sens du tir, j⃗ vers le bas, départ vers le bas) : y = +g·x²/(2·v₀²·cos²α) + x·tan α | 1.4.2.12 ; 1.4.2.8 | ½ oublié (C-2) ; cos² oublié (C-2) ; signe du terme en x² (C-2, et l'inverse sur j⃗ descendant) ; h oublié ou soustrait (+4) ; tan α remplacé par sin α (C-3) |
| 3 | `tir-fleche-portee` | R, niveau 2 | v₀, α (départ et arrivée au même niveau, h = 0 : la flèche est y_S) : t_S, flèche, portée, durée du vol ; la flèche par v_y² − v_0y² = −2·g·y ; angle complémentaire (même portée, flèche ?) ; v₀ multipliée par k ∈ {2, 3} : portée et flèche × k² ; quel angle donne la plus grande portée (QCM, exploitation de l'expression de la portée, 1.4.2.12 et TP 3, §1.3) | 1.4.2.12, 1.4.2.7 ; 1.4.2.8, 1.4.2.3 | v₀²/g pour la flèche (N-I-9) ; v₀² sans sin² (C-3) ; portée = x_S (C-1) ; sin 2α oublié (C-2) ; durée de vol = t_S (C-9) ; même flèche à angles complémentaires (C-1) ; portée × k (C-1) ; longueur du tracé prise pour la portée (C-1) |
| 4 | `tir-graphes` | E, niveau 3 | **document** : v_x(t) et v_y(t) sur quadrillage (forme 2021 R ; v_0x ∈ [5 ; 70], v_0y ∈ [2 ; 15], nœuds lisibles) : g, α, v₀, puis la vitesse à un instant tiré ; **ou** chronophotographie cotée (τ ∈ {0,04 ; 0,05 ; 0,1} s, écarts horizontaux et verticaux imprimés) : v_0x, v_y en un point (différence centrée), g. **Une fois sur quatre, protocole** (TP 3 : « Mettre en évidence les facteurs influençant la trajectoire d'un projectile ») : QCM sur la grandeur à garder fixe, et « la masse change-t-elle la trajectoire ? » | 1.4.2.11, 1.4.2.8, 1.4.2.12 ; 1.4.2.7, 1.4.2.4, 1.4.2.8 | v₀ = v_0x + v_0y (N-I-6) ; v_y(0) pris pour v₀ (+6) ; α = arctan(v_0x/v_0y) (C-3) ; g lue avec son signe (C-3) ; Δt = τ au lieu de 2τ (lois-de-newton +2) ; protocole : masse et angle changés ensemble, « la masse compte » (C-8) |
| 5 | `tir-obstacle` | P, niveau 3 | forme 2023 R et 2019 N, notation V₀ : départ à h, obstacle de hauteur H à la distance D (franchi ou non, avec la marge) ; quand h ≠ 0, la question dit « l'altitude du sommet », jamais « la flèche » pour y_S (§3.3) ; zone d'arrivée [x₁ ; x₂] (dedans ou dehors) ; v₀ minimale pour une portée imposée (au même niveau) ; instant d'impact au sol (second degré, racine positive) | 1.4.2.12, 1.4.2.7 ; 1.4.2.8, 1.4.2.3 | h oublié (+4) ; signe du terme en x² (C-2) ; v₀ proportionnelle à la portée (C-1) ; sin 2α oublié (C-2) ; √(2h/g) (+7) ; racine négative gardée ; x = v₀·t (+9) |
| 6 | `tir-impact` | P, niveau 3 | **trois formes**, notation V₀ : impact sur un plan incliné d'angle β depuis un départ horizontal (forme de 2025 R, qui nomme cette pente α = 20° ; la question n'est **jamais présentée comme une citation de 2025 R** : x_E = 2·V₀²·tan β/g, d = x_E/cos β) ; v_D depuis les coordonnées du point d'arrivée (2011 N 3-2) ; vitesse en un point (2024 R 2-3-2, 2021 R 4 : √(v_x² + v_y²) par les équations horaires de la vitesse) | 1.4.2.12 ; 1.4.2.8 | d = x_E (+10) ; tan β remplacé par sin β (C-3) ; signe de y au point d'arrivée (C-3) ; vitesse = v_y seule ou v_x + v_y (N-I-6) ; t de l'impact pris au sommet (C-9) |
| 7 | `tir-idees` | R, niveau 1 | QCM tirés : deux balles lâchée et lancée (laquelle d'abord) ; la pierre et le mât ; masse et trajectoire ; vitesse et accélération au sommet ; durée montée et descente ; angles complémentaires ; « chute libre » (définition) ; mouvement plan | 1.4.2.11, 1.4.2.12, 1.4.2.5 (outil, ne compte pas comme couverture) ; 1.4.2.7, 1.4.2.8, 1.4.2.1 (idem) | +1 ; +2 ; N-I-1 ; C-7 ; C-8 ; C-6 ; +3 ; C-9 ; +11 ; C-1 |

**Tolérance propagée (gabarit 4).** Une lecture à ±12 % ; g lue sur une pente reçoit 0,12 ; α = arctan(v_0y/v_0x) reçoit
`tol.abs` = 3° ; v₀ = √(v_0x² + v_0y²) reçoit 0,12 ; une vitesse calculée depuis g et v_0y lus reçoit 0,12 et le tirage
rejette les cas où v_y(t) passe par zéro à moins de 0,1 s de l'instant demandé (l'erreur relative y exploserait).

**Couverture (B7)** : 1.4.2.11 / SVT 1.4.2.7 (1, 4, 7) ; 1.4.2.12 / SVT 1.4.2.8 (1, dont les équations différentielles,
2, 3, 4, 5, 6, 7) ; 1.4.2.7 / SVT 1.4.2.3 (1, 3, 5) ; 1.4.2.8 / SVT 1.4.2.4 (4). La leçon enseigne chacune.
**1.4.2.5 / SVT 1.4.2.1 n'est pas couverte** : son libellé dit « chute libre **verticale** » (`pc-pc.yaml` l. 283) ; la
question de définition du gabarit 7 s'y rattache comme outil, mais ne compte pas comme couverture tant que la leçon
« Chute verticale » n'existe pas.
**Renvois de `fin`** : la vitesse horizontale et la chute, la masse, le sommet → 7 ; composantes, signes, plan, équations différentielles → 1 ;
équations horaires et trajectoire, origine au sol, repère descendant → 2 ; flèche, portée, angles, v₀² → 3 ; lire v_x(t)
et v_y(t), protocole → 4 ; obstacle, zone, v₀ minimale → 5 ; plan incliné, point d'arrivée, vitesse en un point → 6.

---

## 9. Données, histoire et « à vérifier »

### 9.1 Contrôles faits à la main (le code les refera)

`sav-test` : 20 × cos 30° = 17,32 → 17 m·s⁻¹ ; leurres 20 × sin 30° = 10 et 20.

Énigme (h = 1,25 m, g = 10, τ = 0,05 s, v₀ = 2,0 m·s⁻¹) : t_c = √(2 × 1,25/10) = 0,50 s = 10 τ ; x_c = 2,0 × 0,50 = 1,0 m ;
hauteur tombée après k éclairs : 5 × (0,05 k)² = 0,0125 k² m : 1,25 ; 5,0 ; 11,25 ; 20 ; 31,25 ; 45 ; 61,25 ; 80 ;
101,25 ; 125 cm (les mêmes pour les deux balles). `dv-pari` : v⃗₂ = (M₁M₃)/2τ = (2,0 ; −1,0) m·s⁻¹ ; v⃗₄ = (2,0 ; −2,0) ;
Δv⃗ = (0 ; −1,0) = g⃗ × 2τ (exact, mouvement du second degré) ; à l'échelle des vitesses (segment gradué « ⟶ 1 m·s⁻¹ »,
distinct du quadrillage de 10 cm), Δv⃗ a la longueur du segment ; v⃗₂ et v⃗₄ mesurent √5 ≈ 2,2 et √8 ≈ 2,8 segments.

Tir oblique (v₀ = 10, α = 60°) : v_0x = 10 × 0,5 = 5,000 ; v_0y = 10 × 0,8660 = 8,660 → affiché 8,7 ; t_S = 0,866 s → 0,87 ;
y_S = 100 × 0,75/20 = 3,750 m ; x_S = 5,0 × 0,866 = 4,33 m ; durée de vol 1,732 s → 1,73 ; portée 100 × sin 120°/10 =
8,660 → 8,7 m. τ = 0,1 s : 17 points (le 17ᵉ à 1,7 s, x = 8,5 m, y = 14,72 − 14,45 = 0,27 m), impact à 1,732 s.
**Montée (`nmax`)** : M₀ à M₈ (0,8 s ; y₈ = 6,928 − 3,2 = 3,728 m), puis S à 0,866 s (3,750 m) : t_S/τ = 8,66, « un peu
moins de 9 intervalles » ; M₉ (0,9 s, 3,744 m) est déjà dans la descente et n'est pas montré avant `symetrie-pari`.
`ombre-x` : écarts 0,50 m, ombres de 0 à 4,0 m (M₀ à M₈). `ombre-y` : écarts Δyₖ = 0,866 − 0,10·(k − ½) : 0,816 ; 0,716 ;
0,616 ; … ; 0,116 (k = 8) ; chaque écart plus court de g·τ² = 0,10 m. `symetrie-pari` : descente 1,732 − 0,866 = 0,866 s ;
le miroir de Mₖ autour de x_S = 4,33 m est le point de date 2·t_S − k·τ, sur la parabole. `vitesse-xy` : réponse
dv_x/dt = 0 ; dv_y/dt = −g. `horaires` : y = −½·g·t² + v₀·sin α·t, soit −5,0·t² + 8,7·t ; leurres −g·t² + v₀·sin α·t
(½ oublié), −½·g·t² + v₀·cos α·t (cos pour sin).
`eliminer` : g/(2·v₀²·cos²α) = 10/(2 × 100 × 0,25) = 0,20 ; tan 60° = 1,732 → y = −0,20·x² + 1,73·x ; contrôle en x_S :
−0,20 × 18,75 + 1,732 × 4,33 = −3,75 + 7,50 = 3,75. `fleche` : la question choisit une ligne (−2·g·y ; leurres −g·y et
+2·g·y) ; l'`apres` calcule (v₀·sin α)² = 100 × 0,75 = 75, y_S = 75/20 = 3,75 (avec 8,7 arrondi : 75,69/20 = 3,78, d'où le
calcul sur sin²α). `portee` : 5,0 × 1,732 = 8,66 → 8,7 ; leurres x_S = 4,33 → 4,3 et v₀·t = 10 × 1,732 = 17,3 → 17 m (v₀
non projetée) ; écarts > 12 % ; ligne établie : 5,0 × 2 × 8,660/10 = 8,66 = 100 × sin 120°/10.
`angle-pari` (30°) : portée 100 × sin 60°/10 = 8,66 (la même) ; flèche 100 × 0,25/20 = 1,25 m.
`tir` (v₀ = 10) : portées 5,0 ; 8,66 ; 10,0 ; 8,66 ; 5,0 m à 15, 30, 45, 60, 75° ; flèches 0,33 ; 1,25 ; 2,5 ; 3,75 ; 4,67 m ;
à v₀ = 5, portées et flèches divisées par 4 (1,25 ; 2,17 ; 2,5 ; 2,17 ; 1,25 m). Cadre : 10 m sur 4,7 m.
`impact` (h = 4,0 m) : −5·t² + 8,660·t + 4 = 0, Δ = 75 + 80 = 155, √155 = 12,45, t = (8,660 + 12,45)/10 = 2,111 s → 2,1 s ;
x = 5,0 × 2,111 = 10,56 → 10,6 m (l'`apres` écrit « 5,0 × 2,11 », jamais « 5,0 × 2,1 », qui donnerait 10,5) ; leurres
1,73 → 1,7 s (h oublié) et √(2 × 4,0/10) = 0,894 → 0,89 s.
`graphes` : v₀ = √(81 + 144) = √225 = 15 ; leurres 9,0 + 12 = 21 (somme des normes) et 12 (v_y(0)) ; α = arctan(12/9) =
53,1° ; v_y nulle à 12/10 = 1,2 s ; pente −12/1,2 = −10. Nœuds : quadrillage 0,2 s × 3 m·s⁻¹, (0 ; 9), (0 ; 12), (1,2 ; 0)
tombent sur des nœuds.

2019 N : √(19,02² + 6,18²) = √(361,76 + 38,19) = √399,95 = 20,00 m·s⁻¹ ; tan α = 6,18/19,02 = 0,3249 → 18,0° ;
t_P = 6,18/5 = 1,236 s ; CP = 19,02 × 1,236 = 23,51 → 23,5 m ; leurres x_S = 19,02 × 0,618 = 11,75 → 11,8 m et flèche
6,18²/20 = 1,91 → 1,9 m. V_min : sin 36° = 0,5878 ; 300/0,5878 = 510,4 ; √ = 22,59 → 22,6 m·s⁻¹ ; contrôle
400 × 0,5878/10 = 23,51 = CP ; leurres 20 × 30/23,51 = 25,52 → 25,5 (portée ∝ V) et √(300/sin 18°) = 31,16 → 31,2 (sin α au lieu de sin 2α).
2023 R : cos 18° = 0,95106, V₀·cos α = 15,217, carré 231,55 ; g/(2 × 231,55) = 0,021593 ; × 121 = 2,6128 ; tan 18° =
0,32492, × 11 = 3,5741 ; y(11) = −2,6128 + 3,5741 + 3 = 3,961 → 3,96 m ; leurres : cos² perdu, g/(2 × 256) = 0,019531,
× 121 = 2,3633, −2,3633 + 3,5741 + 3 = 4,211 → 4,21 m (écart 6 %, > 2 %) ; signe, 2,6128 + 3,5741 + 3 = 9,19. x_s = 15,217 × 1,41 = 21,46 → 21,5 m ; leurres 16 × 1,41 = 22,56 → 22,6 m et 16 × 0,30902 × 1,41 = 6,97 →
7,0 m ; contrôle de t_s : −5·t² + 4,944·t + 3 = 0, t = (4,944 + √(24,44 + 60))/10 = 1,413 s. **22,6 apparaît deux fois**
(réponse de `bac-b` en m·s⁻¹, leurre de `bac2-b` en m) : l'option de `bac2-b` écrit son calcul (« x_s = V₀·t_s ≈ 22,6 m »),
la coïncidence ne peut pas guider (§10 point 4).

Sujets des gabarits (contrôles de cohérence, pas des valeurs de la leçon) : 2021 R, α = arctan(6/69,70) = 4,9°, V₀ =
√(69,70² + 36) = 69,96 ; 2024 R partie 2, 10/(2 × (0,8 × 0,9397)²) = 8,85, y(0,20) = 0,354 + 0,073 = 0,426 m, v_N =
√(0,752² + 2,93²) = 3,0 m·s⁻¹ ; 2025 R, x_E = 180 × tan 20° = 65,5 m, d = 65,5/0,9397 = 69,7 m ; 2015 N, y = −0,1·x² + x,
x_T = 2,2 + 4 cos 24° + 2,1 = 7,954 m, y(x_T) = 1,627 m = AB·sin 24°, x_S = 5 m ; 2011 N, −5 = −10 × 225/v_D² + 15 →
v_D = √112,5 = 10,6 m·s⁻¹ (si ȷ⃗′ est vers le haut, §9.3 point 4).

§1.5 (leçon suivante) : E = 200/0,040 = 5,0·10³ V·m⁻¹ ; a = 1,6·10⁻¹⁹ × 5,0·10³/9,11·10⁻³¹ = 8,78·10¹⁴ m·s⁻² ; durée dans
les plaques 0,080/2,0·10⁷ = 4,0·10⁻⁹ s ; y_sortie = ½ × 8,78·10¹⁴ × 1,6·10⁻¹⁷ = 7,0·10⁻³ m < d/2 ; tan θ = 8,78·10¹⁴ ×
4,0·10⁻⁹/2,0·10⁷ = 0,176 ; déflexion 0,176 × 0,30 = 5,3·10⁻² m ; contrôle |q|·U·ℓ·L/(m·d·v₀²) = 7,68·10⁻¹⁹/1,458·10⁻¹⁷ =
0,0527 m.

**Les nombres qui reviennent** : la réponse de `graphes` est désormais 15 m·s⁻¹, qui n'apparaît nulle part ailleurs
(l'ancienne réponse, 10 m·s⁻¹, était le v₀ affiché dans les sous-titres des étapes 6 à 11). « 17 » est la réponse de
`sav-test` (m·s⁻¹) et un leurre de `portee` (m), onze étapes plus loin, unités différentes. Les autres réponses
chiffrées : 8,7 (`portee`), 2,1 s (`impact`), 23,5 et 22,6 (2019 N), 3,96 et 21,5 (2023 R) ; 3,75 n'est plus une réponse
(`fleche` fait choisir une ligne). **Aucun leurre ne coïncide avec une réponse de la même étape.**

### 9.2 L'histoire (≤ 3 places)

| Place | Fait | Source | Statut |
|---|---|---|---|
| 1. `galere` (pari, B8, étiquette « histoire » visible) | **Affiché** (repli, par défaut) : « Au XVIIᵉ siècle, Gassendi fait faire l'essai sur un navire en marche » ; une pierre lâchée du haut du mât ; elle tombe au pied du mât. **Non affiché** tant que le §9.3 point 1 n'est pas levé : « vers 1640 », « galère », Marseille, le gouverneur de Provence, la hauteur du mât ; 1642 n'est pas affiché non plus (date sans usage dans l'étape, B8) | Le test du mât : [Stanford Encyclopedia of Philosophy, « Pierre Gassendi »](https://plato.stanford.edu/entries/gassendi/) (lu le 2026-12-12 : « his performance of the Galilean test of dropping a stone from the mast of a moving ship », *De Motu*, 1642) ; [Wikipédia, *Pierre Gassendi*](https://en.wikipedia.org/wiki/Pierre_Gassendi) (« Dropping a stone from the mast of a ship (in De motu) conserves horizontal momentum ») ; « vers 1640 » et « galère » : M. R. Risch, [« History of Scientists? Elimination of Naive Beliefs about Movement »](https://arxiv.org/abs/1008.4239), résumé | [V] pour le test et 1642 ; [S] pour « vers 1640 » et la galère (résumé d'un article, texte non lu) |
| 2. fiche `parabole` (sans pari) | Galilée, *Discours concernant deux sciences nouvelles*, Leyde, 1638 : le mouvement d'un projectile combine un mouvement horizontal uniforme et un mouvement vertical naturellement accéléré ; leur combinaison est une parabole | [Wikipédia, *Two New Sciences*](https://en.wikipedia.org/wiki/Two_New_Sciences) (lu le 2026-12-12 : « The motion of projectiles consists of a combination of uniform horizontal motion and a naturally accelerated vertical motion » ; Leyde, 1638, Elzevir ; les expériences attendent la publication de Gassendi, 1642) | [V] (encyclopédie ; texte de Galilée non lu) |

[L] (légende) : aucune. La tour de Pise et Apollo 15 (bible M2) restent à la leçon « Chute verticale » ; le « canon de
Newton » (bible M3 ③) à celle des satellites. Une troisième place n'est pas prise : l'énigme des deux balles est une
expérience de la leçon, pas un récit.

### 9.3 À vérifier (B9), à ne pas afficher tant que ce n'est pas fait

1. **Gassendi** : l'année de l'essai (1640 d'après le résumé de Risch et une recherche ; 1641 ailleurs), le lieu
   (Marseille), le navire (galère ou trirème), le passage de *De motu impresso a motore translato* ; aucun texte de
   Gassendi lu. **Le pari dit par défaut « au XVIIᵉ siècle » et « un navire »** (le XVIIᵉ siècle découle de la
   publication de 1642, [V]) ; il ne passera à « vers 1640 » et « une galère » que si la vérification aboutit.
2. **Galilée** : le passage du *Discours* (Quatrième journée) non lu ; la fiche reste au niveau de l'encyclopédie.
3. **Les entrées du sas** (2021 R, 2023 R, 2024 R, 2025 R, 2015 N, 2011 N, 2010 N) sont dans `_incoming/`, pas dans
   `docs/sujets/pc/chute-mouvements-plans.md`. Le second exemple (2023 R) en vient : le promouvoir avant la mise en ligne.
4. **2011 N** : le sens de ȷ⃗′ (figure décrite au § 6.5 du fichier, non relue ici). v_D = 10,6 m·s⁻¹ suppose ȷ⃗′ vers le
   haut (y_G = −5 m sous D). Le classement (l. 1441) donne 2,25 pts à la situation 3 ; le barème par question n'a pas été
   relu.
5. **2019 N, figure redessinée** (`decor:'19n'`) : suivre la description de quatre passes (`pc/chute-mouvements-plans.md`
   l. 238-289) ; ne dessiner ni graduation ni repère supplémentaire.
6. **2023 R, figure** : la transcription signale deux légendes « Ligne de fond » (en C près de O, et en E) ; la cote D part
   de la verticale de O, pas de C (l. 561-573). Le calcul de la question 4 n'en dépend pas (D + d = 20 m depuis O).
7. **SM et SVT** : aucun sujet transcrit ; le sujet SM N 2026 (basket) cité par la bible est [OFF-sujet], non transcrit.
   (Les poids R / E / P de SVT sont relus dans le cadre, `pc-svt.yaml` l. 48-60, p. 13-14 : levé.)
8. **« flèche » dans 2021 R** : le mot y désigne le projectile (tir à l'arc), pas la hauteur maximale ; la fiche `fleche`
   le dira ; aucune étape ne cite 2021 R.
9. **Placement au calendrier** : la carte met « Chute verticale » (ligne 12) avant « Mouvements plans » (ligne 13) ; ce plan
   suppose `lois-de-newton` juste avant (consigne de la séance). La chute libre n'est donc que définie ici, et
   `1.4.2.7` est enseignée ici comme sujet d'étude ; si la leçon « Chute verticale » est écrite avant celle-ci, l'ombre
   verticale devient un rappel et `fleche` peut le dire.
10. **Primitives** : comme `lois-de-newton` (§9.3 point 7), x(t) et y(t) viennent de « la fonction dont la dérivée est … » ;
    en SM les primitives seraient au second semestre ; à confirmer par un enseignant.
11. **Leçon suivante (§1.5)** : la convention de la déflexion en SM (distance L comptée depuis le milieu des plaques ou
    depuis leur sortie) n'est vérifiable que sur un sujet SM ; Thomson 1897 est [V] selon la bible, non relu ici.
12. **Le code de `lois-de-newton`** s'écarte de son plan (par exemple `D_HORAIRE` = 24 m au lieu de 13,5 m,
    `lois-de-newton-outils.js` l. 127-129) : la copie de la scène part du code, pas du plan.

---

## 10. Décisions (recommandations, prises par défaut)

1. **La coupe : le projectile seul, 33 étapes.** Le champ électrique demanderait au moins une dizaine d'étapes de plus
   (F⃗ = qE⃗, E = U/d, le signe de q, le poids négligé, les équations, la sortie des plaques, la droite après les plaques, la
   déflexion, un pari d'histoire) et un exemple du bac que le corpus n'a pas (aucun sujet SM transcrit, B6). À plus de
   45 étapes, la leçon dépasserait le format allégé ; elle serait aussi la seule où un tiers des étapes ne concerne
   qu'une filière. **Le titre de la route devient « Mouvement plan : le projectile dans un champ de pesanteur
   uniforme »**, route et fichiers inchangés (`/pilote/mouvement-plan`, `mouvement-plan-*.js`).
2. **Le champ électrique dans la leçon `particule-chargee`**, sous « Programme SM seulement, hors examen PC (pour aller
   plus loin) » avec « Passer à la suite » pour PC (ADR 0052 points 3 et 4 : rien de masqué par filière tant que le moteur n'a pas de variable de filière),
   avant la partie magnétique commune à PC et SM ; squelette au §1.5. Autre voie : une leçon SM seule `champ-electrique`
   (une quinzaine d'étapes) ; écartée parce que la bible lie E et B dans une seule image-clé et une seule histoire.
3. **Scène** : copie de `mobile` avec un jeu nouveau `tir` (décors `table`, `nav`, `champ`, `19n`, `23r`), copie de
   `droite` avec un jeu nouveau `vxvy`, `quiz` et `end` tels quels. Aucun type nouveau : ce n'est pas une décision du
   propriétaire au sens de 07 §3 point 3. Le jeu `condensateur` attend la leçon suivante.
4. **Valeurs** : g = 10 m·s⁻² ; énigme h = 1,25 m, v₀ = 2,0 m·s⁻¹, τ = 0,05 s ; tir v₀ = 10 m·s⁻¹, **α = 60°** (lisible à
   390 px ; 30° vient en second, à `angle-pari`), τ = 0,1 s ; h = 4,0 m en partie 7 ; graphes v_0x = 9,0, v_0y = 12 (v₀ = 15 m·s⁻¹,
   qui n'est le v₀ d'aucun sous-titre). Le retour de 22,6 (§9.1) est gardé : l'option de `bac2-b` écrit son calcul et
   l'unité diffère.
5. **Les exemples du bac** : 2019 N partie II commenté (la seule entrée du fichier de la notion, quatre passes de
   vérification) ; 2023 R partie I complété (pris dans le sas : obstacle et h, ce que 2019 N n'a pas). 2021 R, 2024 R,
   2025 R, 2015 N, 2011 N vont aux gabarits.
6. **MRUV et chute libre** : `1.4.2.7` (SVT `1.4.2.3`) devient ici sujet d'étude (l'ombre verticale, la relation en v² à
   `fleche`) comme le demandait `lois-de-newton.md` §1.3 ; `1.4.2.8` (SVT `1.4.2.4`) par `graphes` ; `1.4.2.5` (définir la
   chute libre) est un outil ; `1.4.2.6` (la chute libre verticale résolue) reste à la leçon « Chute verticale ».
7. **Repère** : O au départ, j⃗ vers le haut, jusqu'à la partie 6 ; O au sol en partie 7 et dans le second exemple ; le
   repère descendant de 2024 R seulement dans les gabarits 2 et 6.
8. **« Flèche »** réservé à la hauteur maximale dans tout texte à l'écran ; les vecteurs sont « le vecteur ».
9. **Pas de pari propre sur la masse** : la conception C-8 est le leurre de `chute-libre`, et l'`apres` superpose les deux
   balles. Un pari « 50 g contre 500 g » avant la dérivation doublerait l'énigme.
10. **Unités** : « m·s⁻² » hors citations (comme `lois-de-newton`, décision 10).
11. **Histoire** : deux places (Gassendi en pari, Galilée en fiche) ; le pari affiche la formulation de repli (« au
    XVIIᵉ siècle », « un navire ») tant que « vers 1640 » et « galère » ne sont pas vérifiés (§9.3 point 1, B9).

---

## 11. Défauts des plans précédents : comment ce plan les tient

D'après `lois-de-newton.md` §11 et `rlc-libre.md` §12. À relire étape par étape pendant l'écriture, pas seulement ici.

- **La réponse lisible avant la question** : chaque ligne du §4 liste ce qui est à l'écran. Points sensibles traités :
  le quadrillage disparaît dès `sommet-pari` et les axes de `fleche` et `portee` n'ont pas de graduation (la
  flèche et la portée ne se lisent pas sur la figure) ; `dv-pari` n'écrit aucune valeur de a (elle donnerait g) ;
  l'`apres` de `galere` donne le constat sans la raison (la raison est le pari d'`ombre-x`) ; `ombre-x` montre les ombres
  sans la balle, `ombre-y` montre les ombres verticales avant les points ; **`ombre-x`, `ombre-y`, `sommet-pari` et
  `symetrie-pari` ne montrent que la montée** : la descente paraît pour la première fois à la révélation de
  `symetrie-pari` ; `vitesse-xy` n'écrit ni a_x ni a_y avant la question des équations différentielles ; `chute-libre`
  arrête le `deriv` à ΣF⃗ = P⃗ ; `bac` n'affiche pas les questions 2 et 3 ; `bac-a` n'affiche pas 3.2 ; `bac2-ed` cache la
  question 2 (qui contient + h) ; `graphes` n'écrit aucun point ni aucune pente ; `rappel` cache a⃗.
- **Le pari dont la figure tranche** : `ensemble-pari` ne marque aucun éclair avant le pari ; `galere` ne montre pas la
  chute ; `angle-pari` ne trace pas le tir à 30°.
- **Les options** : nues dans toutes les questions de la leçon ; seules les copies du bilan portent une raison, dans les
  trois options ; `bac2-b` écrit trois lignes de copie de même forme ; longueurs contrôlées (A5) ; aucune option ne dit son
  erreur ; aucun oui / non ; aucune option juste ne se reconnaît à sa forme (`ensemble-pari` : trois groupes nominaux ;
  `sommet-pari` : « nulle / horizontale, non nulle / verticale, non nulle ») ; un pari sans `ok` n'a aucun fb qui
  commence par « Oui » ; les leurres de `bac` portent sur la seule question affichée.
- **Les étiquettes B5** : chaque leurre du §4 porte un id du §6 (slugs d'`items.yaml`), et le §6 renvoie à l'étape.
- **Les nombres** : tous recalculés par `mouvement-plan-outils.js` ; texte, figure et corrigé affichent le même arrondi
  (8,660 s'affiche 8,7 partout, 3,750 s'affiche 3,75) ; aucun leurre ne coïncide avec la réponse de son étape (§9.1).
- **Le mouvement** : les éclairs paraissent dans l'ordre du temps ; une étiquette (« Δv⃗ », « 3,75 m ») après ce qu'elle
  nomme ; les ombres avant les points ; rien ne bouge sans que l'élève l'ait demandé.
- **Le bac** : citations copiées depuis `docs/sujets/`, barèmes imprimés seulement, aucune phrase sur « le correcteur » ;
  les graphes de `graphes` ne sont jamais attribués à 2021 R.
- **Les formules à 390 px** : §3.3 ; l'auteur passe `pilotes-parcours --ecran 390x844` et regarde les captures des étapes
  à formule (`eliminer`, `fleche`, `origine`, `bac2-ed`).
- **Les identifiants de filière** : SVT `1.4.2.7` n'est pas PC `1.4.2.7` ; les gabarits portent un objet par filière (§8).

---

## 12. Critiques

Deux critiques reçues (« pédagogie », « fidélité ») ; leur traitement est au §13. À regarder à la relecture suivante :
- **Pédagogie** : `dv-pari` reste un pari qu'un élève peut trancher de mémoire (`cote-pari`) ; `ombre-x` se joue-t-il
  vraiment maintenant que `galere` ne donne plus la raison ? la lecture « un peu moins de 9 intervalles » suffit-elle
  à `symetrie-pari` sans t_S ?
- **Fidélité** : la promotion de 2023 R (§9.3 point 3) ; le repli historique (§9.3 point 1).

**Ce qui n'a pas pu être vérifié** : le texte de Gassendi et celui de Galilée ; le lieu, l'année exacts et le navire de
l'essai ; le sens de ȷ⃗′ dans 2011 N ; tout sujet SM (champ électrique compris) ; la place de l'identité sin 2α =
2·sin α·cos α dans le programme de mathématiques.

---

## 13. Critiques traitées

**Ce qui a changé.**
- **Partie 3 réordonnée, la descente cachée** (pédagogie, bloquant) : `symetrie-pari` passe juste après `sommet-pari`
  (étape 9) ; `ombre-x`, `ombre-y`, `sommet-pari` et `symetrie-pari` ne montrent que la montée (`nmax`) ; la durée se lit
  en intervalles, sans t_S ; le leurre « plus que la montée » reçoit son id, +11. Parties 3 et 6 : 4 étapes chacune ;
  le rappel passe à 14/33 (42 %). Le quadrillage disparaît dès `sommet-pari`.
- **`galere` ne tranche plus `ombre-x`** (bloquant) : l'`apres` dit le constat seul ; options « un peu derrière » /
  « au pied » / « loin derrière » (deux formes de N-I-1, le leurre C-7 de remplissage retiré) ; le repli historique
  (« au XVIIᵉ siècle », « un navire ») est affiché par défaut, étiquette « histoire » visible, 1642 retiré.
- **`ombre-x` (§5.1)** : tutoiement, fb sans « Oui », « augmentent » étiqueté N-I-1 (« tu prolonges l'élan du lancer ») ;
  le §5.1 dit maintenant exactement ce que `galere` a montré.
- **`ombre-y`** : même forme qu'`ombre-x` (les écarts verticaux… diminuent / restent égaux / augmentent) ; C-6 reste à
  `sommet-pari`, dont les options deviennent « nulle / horizontale, non nulle / verticale, non nulle ».
- **Les équations différentielles interrogées** (fidélité) : `vitesse-xy` demande dv_x/dt = 0 ; dv_y/dt = −g (leurres C-7
  et C-3), montre la forme de 2019 N en dx/dt ; le mouvement plan devient une ligne `deriv` à part, justifiée par
  « a⃗ et v⃗₀ sont dans le plan vertical (O, i⃗, j⃗) » (plus d'axe Oz) ; gabarit 1 : item « équations différentielles ».
- **`horaires`** : options littérales, la forme numérique dans l'`apres`.
- **`graphes`** : v_0x = 9,0, v_0y = 12, v₀ = 15 m·s⁻¹ (leurres 21 et 12), quadrillage 0,2 s × 3 m·s⁻¹.
- **`fleche` (§5.3)** : lignes 1 et 2 données, la ligne 3 se choisit (−2·g·y ; −g·y N-I-9 ; +2·g·y C-3) ; 3,75 m et
  (v₀·sin α)² = 100 × 0,75 = 75 dans l'`apres` ; « quatre étapes plus haut ».
- **`portee`** : définition dans le texte ; leurre 17 m (+9) au lieu de 10 m ; la portée établie en deux lignes, avec
  l'identité sin 2α = 2·sin α·cos α en raison.
- **`eliminer` (§5.2)** : fb corrigé (2·v₀²·cos²α) ; la forme du corrigé de 2023 R montrée équivalente.
- **`ensemble-pari`** : trois options nues. **`chute-libre`** : phrase SM retirée, `deriv` arrêté à ΣF⃗ = P⃗.
  **`dv-pari`** : la phrase « seulement son poids » retirée, échelle des vitesses distincte du quadrillage.
- **`bac`** : trois premiers gestes sur la seule question 1 (✓ système et référentiel ; ✗ projeter V⃗_C ; ✗ dériver les
  expressions données), indices tirés du texte affiché. **`impact`** : « 5,0 × 2,11 ≈ 10,6 m ». **`bac2-a`** : leurre
  0,96 m remplacé par 4,21 m (cos² perdu, C-2).
- **Bilan** : `q4` devient la copie « O au sol, le + h manque » (leurres cos², C-2 ; « aucune », +4) ; les angles
  complémentaires restent au gabarit 3.
- **Cadre** : lignes du chapitre corrigées (PC l. 275-299, SM l. 288-314) ; SM 1.4.2.5 cité (l. 296) ; niveaux d'habileté
  cités dans les trois cadres avec leurs pages et l'intitulé officiel du niveau E (« Application d'une solution
  expérimentale »), et la cellule fusionnée de 10 % pour la physique ; SVT 1.4.2.5 (référentiel) et l'absence de
  frottement / Euler en SVT ajoutés au §1.3 ; flèche = y_S − y_départ, jamais « flèche » pour y_S quand h ≠ 0 ; réserves
  « non relu » / « non revérifiés » retirées.
- **Points « à discuter » suivis** : V₀ dans les gabarits de niveau 3 et une ligne de `fin` ; la portée maximale à 45°
  déclarée exploitation de 1.4.2.12 ; β du gabarit 6 jamais présenté comme citation de 2025 R ; 1.4.2.5 ne compte pas
  comme couverture ; libellé « Programme SM seulement, hors examen PC (pour aller plus loin) ».

**Ce qui n'a pas été suivi, et pourquoi.**
- **`dv-pari` en « Vérifie »** : gardé en pari. La phrase qui donnait la réponse est retirée ; il reste possible de la
  retrouver par `cote-pari`, mais c'est précisément le transfert que l'étape veut faire faire (force verticale → Δv⃗
  vertical), et le leurre N-I-4 (« tangent ») reste vivant chez qui ne l'a pas fait.
- **`graphes` déplacé après la trajectoire** : gardé en partie 4. Il exploite v_x(t), v_y(t) juste établies ; déplacé
  en fin de partie 6, il suivrait `tir` et allongerait la suite sans « Vérifie » avant le bac (A7). Le changement de tir
  est annoncé par le sous-titre « Un autre tir ».
- **Aucun désaccord entre les deux critiques** n'a eu à être tranché par le cadre : sur `vitesse-xy`, la pédagogie
  demandait de sortir le mouvement plan de l'`apres`, la fidélité de le justifier dans le repère (O, i⃗, j⃗) ; la ligne
  `deriv` retenue fait les deux.
