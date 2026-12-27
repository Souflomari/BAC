# Vérification `bac-redige` : Physique-Chimie

Base : commit `1ce0c06`.
Périmètre : les **26** autres leçons pilotes de Physique-Chimie (hors les 6 déjà relues à l’aveugle : `oscillateur-elastique`, `energie-ressort`, `particule-chargee`, `ressort-incline`, `conductivite`, `atome`).
Méthode : lecture directe des scans officiels (page 1 de couverture pour confirmer la filière et les pages d’énoncé concernées), comparaison mot à mot des citations, données et unités, barème, calcul indépendant et réponse finale.

## Tableau récapitulatif (leçons 1 à 5 sur 26)

| # | Leçon | Sujet cité | Scan officiel | Statut | Synthèse |
|---:|---|---|---|---|---|
| 1 | `acides-bases` | PC 2024 R, Ex. 1 P2, Q 1-2-3 | [page](https://www.alloschool.com/element/145769) · [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-87471/0001-big.jpg) · [p. 2](https://www.alloschool.com/assets/documents/course-422/upload-87471/0002-big.jpg) · [p. 3](https://www.alloschool.com/assets/documents/course-422/upload-87471/0003-big.jpg) | Conforme | Citation exacte, `pK_A = 10,8`, barème `0,75 pt`, `pH ≈ 10,2`. |
| 2 | `chute-verticale` | PC 2022 N, Ex. 4 P1, Q 4 | [page](https://www.alloschool.com/element/136621) · [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-84516/0001-big.jpg) · [p. 7](https://www.alloschool.com/assets/documents/course-422/upload-84516/0007-big.jpg) · [p. 8](https://www.alloschool.com/assets/documents/course-422/upload-84516/0008-big.jpg) | Conforme | Citation exacte, figure 2 vérifiée (`V_ℓ = 0,88`, `τ = 0,10`), `0,75 pt`, `ρ_r = 936 kg·m⁻³`. |
| 3 | `cinetique` | PC 2021 N, Ex. I P1, Q 2.3 | [page](https://www.alloschool.com/element/127287) · [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-84195/0001-big.jpg) · [p. 2](https://www.alloschool.com/assets/documents/course-422/upload-84195/0002-big.jpg) | Conforme | Citation exacte (ponctuation `2.3)` et `160.V_0` mineure), `0,5 pt`, démonstration exacte. |
| 4 | `controle-evolution` | PC 2015 N, Ex. 1 P2, Q 2-3 et 2-4 | [hub](https://www.alloschool.com/section/4585) · [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-70340/0001-big.jpg) · [p. 2](https://www.alloschool.com/assets/documents/course-422/upload-70340/0002-big.jpg) · [p. 3](https://www.alloschool.com/assets/documents/course-422/upload-70340/0003-big.jpg) | Conforme | Coquilles officielles « da » et « g.L⁻¹ » reprises/signalées, `1 + 0,5 pt`, `r = 75 %`, anhydride benzoïque. |
| 5 | `dipole-rc` | PC 2024 R, Ex. 4, Q 1-1 | [page](https://www.alloschool.com/element/145769) · [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-87471/0001-big.jpg) · [p. 4](https://www.alloschool.com/assets/documents/course-422/upload-87471/0004-big.jpg) · [p. 5](https://www.alloschool.com/assets/documents/course-422/upload-87471/0005-big.jpg) | Conforme | Libellé exact, schéma fig. 1 conforme, `0,5 pt`, équation exacte. |

---

## Détail par leçon

### 1. `acides-bases` — Conforme

- **Source dans le dépôt** : [`acides-bases-moteur.js`](../../../web/src/components/pilote/acides-bases-moteur.js#L1018-L1037) et [`acides-bases-outils.js`](../../../web/src/components/pilote/acides-bases-outils.js#L76-L82).
- **Scan vérifié** : PC 2024 rattrapage (`RS 28F`, en-tête p. 1 : *شعبة العلوم التجريبية مسلك العلوم الفيزيائية (خيار فرنسية)*), [page AlloSchool](https://www.alloschool.com/element/145769), images [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-87471/0001-big.jpg), [p. 2](https://www.alloschool.com/assets/documents/course-422/upload-87471/0002-big.jpg), [p. 3](https://www.alloschool.com/assets/documents/course-422/upload-87471/0003-big.jpg).
- **Texte cité** : la leçon cite `1-2-3- (0,75 pt) « Déterminer la valeur du pH pour que le pourcentage de l’acide soit égal à quatre (4) fois celui de la base. »` ; le scan p. 3 porte `1-2-3- Déterminer la valeur du pH pour que le pourcentage de l’acide soit égal à quatre (4) fois celui de la base. (0,75pt)`. Mot à mot identique (seule la place de `(0,75pt)` passe avant les guillemets).
- **Données & unités** : `R-NH₃⁺ / R-NH₂`, `pK_A = 10,8` (question 1-2-1 du scan), facteur `4`. Diagramme de distribution (figure 1 p. 3) cohérent : à 80 % d’acide et 20 % de base, `pH = 10,2`.
- **Barème** : `0,75 pt` sur le scan et dans `S24R.bareme` ; la note précise que le découpage `3 × 0,25` est propre à la leçon.
- **Calcul & réponse** : `pH = 10,8 + log(1/4) = 10,1979… ≈ 10,2` (`S24R.pH = 10.2`). Exact.

### 2. `chute-verticale` — Conforme

- **Source dans le dépôt** : [`chute-verticale-moteur.js`](../../../web/src/components/pilote/chute-verticale-moteur.js#L349-L357), [`chute-verticale-outils.js`](../../../web/src/components/pilote/chute-verticale-outils.js#L77-L78), [`chute-verticale-scenes-a.js`](../../../web/src/components/pilote/chute-verticale-scenes-a.js#L246).
- **Scan vérifié** : PC 2022 normale (`NS 28F`, en-tête p. 1 : *مسلك العلوم الفيزيائية - خيار فرنسية*), [page AlloSchool](https://www.alloschool.com/element/136621), images [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-84516/0001-big.jpg), [p. 7](https://www.alloschool.com/assets/documents/course-422/upload-84516/0007-big.jpg), [p. 8](https://www.alloschool.com/assets/documents/course-422/upload-84516/0008-big.jpg).
- **Texte cité** : la leçon cite `« Trouver l’expression de la masse volumique ρ_r de l’huile de ricin en fonction de τ, g, ρ_a et V_ℓ. Calculer sa valeur. »` ; le scan p. 8 porte `4. Trouver l’expression de la masse volumique ρ_r de l’huile de ricin en fonction de τ, g, ρ_a et V_ℓ. Calculer sa valeur.` Mot à mot identique.
- **Données & unités** : scan p. 7 : `ρ_a = 7,8 g.cm⁻³`, `g = 10 m.s⁻²`, équation `dv/dt + (1/τ)·v = g(1 − ρ_r/ρ_a)`. Figure 2 vérifiée en zoom : entre `0,8` et `1,0` il y a 5 subdivisions (`0,04` chacune) et le palier est 2 subdivisions au-dessus de `0,8`, soit `V_ℓ = 0,88 m·s⁻¹` ; la tangente `(T)` coupe l’horizontale `v = 0,88` à `t = τ = 0,10 s`. La carte `pc22` reprend ces valeurs exactement.
- **Barème** : `0,75` sur le scan (marge p. 8) et dans `redige.sur` ; la note précise que le découpage `3 × 0,25` est propre à la leçon.
- **Calcul & réponse** : `ρ_r = 7800 × (1 − 0,88 / (10 × 0,10)) = 7800 × 0,12 = 936 kg·m⁻³` (`0,94 g·cm⁻³`). Exact.

### 3. `cinetique` — Conforme

- **Source dans le dépôt** : [`cinetique-moteur.js`](../../../web/src/components/pilote/cinetique-moteur.js#L585-L598) et [`cinetique-outils.js`](../../../web/src/components/pilote/cinetique-outils.js#L154).
- **Scan vérifié** : PC 2021 normale (`NS 28F`, en-tête p. 1 : *مسلك العلوم الفيزيائية (خيار فرنسية)*), [page AlloSchool](https://www.alloschool.com/element/127287), images [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-84195/0001-big.jpg), [p. 2](https://www.alloschool.com/assets/documents/course-422/upload-84195/0002-big.jpg).
- **Texte cité** : la leçon affiche `2.3 (0,5 pt) : « Montrer que la vitesse volumique de la réaction à un instant t s’écrit sous la forme : v = −1/(160 V₀) · dσ/dt. »` ; le scan p. 2 porte `2.3) Montrer que la vitesse volumique de la réaction à un instant t s’écrit sous la forme : v = − 1/(160.V₀) · dσ/dt .` (barème `0,5` en marge). Conforme (différences typographiques mineures : parenthèse après `2.3` hors guillemets, point de multiplication `160.V_0` vs `160 V₀`).
- **Données & unités** : `σ = 0,25 − 160.x` (scan p. 2 : `σ = 0,25 − 160.x où σ est exprimée en S.m⁻¹ et x en mol`), `V_0 = 100 mL`. `S21.k = 160`, `S21.s0 = 0.25`. Exact.
- **Barème** : `0,5` sur le scan et dans `S21.bareme[3]` ; découpage `4 × 0,125` signalé comme propre à la leçon.
- **Calcul & réponse** : `v = (1/V_0)·dx/dt` et `dσ/dt = −160·dx/dt` ⇒ `v = −1/(160 V_0)·dσ/dt`. Exact.

### 4. `controle-evolution` — Conforme

- **Source dans le dépôt** : [`controle-evolution-moteur.js`](../../../web/src/components/pilote/controle-evolution-moteur.js#L350-L361), [`controle-evolution-outils.js`](../../../web/src/components/pilote/controle-evolution-outils.js#L65), [`controle-evolution-scenes-b.js`](../../../web/src/components/pilote/controle-evolution-scenes-b.js#L201).
- **Scan vérifié** : PC 2015 normale (`NS 28`, en-tête p. 1 : *مسلك العلوم الفيزيائية (الترجمة الفرنسية)*), [hub AlloSchool](https://www.alloschool.com/section/4585), images [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-70340/0001-big.jpg), [p. 2](https://www.alloschool.com/assets/documents/course-422/upload-70340/0002-big.jpg), [p. 3](https://www.alloschool.com/assets/documents/course-422/upload-70340/0003-big.jpg).
- **Texte cité** :
  - Q 2-3 : leçon `« On obtient à la fin de la réaction une quantité de masse m_e = 2,25 g de benzoate d’éthyle. Calculer le rendement de cette réaction. » (1 pt)` vs scan p. 3 `2-3- On obtient à la fin de la réaction une quantité de masse m_e = 2,25 g de benzoate d’éthyle. Calculer le rendement de cette réaction.` (barème `1`). Identique.
  - Q 2-4 : leçon `« Pour améliorer le rendement de synthèse de benzoate d’éthyle, on remplace l’acide benzoïque par un autre réactif. Donner le nom de ce réactif et écrire da formule semi-développée. » (0,5 pt)` vs scan p. 3 identique mot à mot, coquille officielle `da` incluse (explicitement signalée dans `consigne`).
- **Données & unités** : scan p. 2 : `M(C₆H₅COOH) = 122 g.mol⁻¹`, `M(C₂H₅OH) = 46 g.mol⁻¹`, `M(C₆H₅COOC₂H₅) = 150 g.mol⁻¹`, **`ρ = 0;78 g.L⁻¹`** (coquille officielle : point-virgule et unité `g.L⁻¹` au lieu de `g.mL⁻¹`). La carte `b15` affiche `0,78 g·mL⁻¹` et signale `(sujet : « g.L⁻¹ », coquille)` (sans mentionner le point-virgule `0;78`, détail anecdotique). Scan p. 3 : `m_ac = 2,44 g`, `V_at = 10 mL` (coquille pour `V_al`).
- **Barème** : `1` + `0,5` = `1,5` sur le scan et dans `redige.sur` ; découpage par ligne signalé comme propre à la leçon.
- **Calcul & réponse** : `n_A = 2,44 / 122 = 2,00·10⁻² mol`, `n_B = 0,78 × 10 / 46 = 0,1696 mol ≈ 0,17 mol` (acide limitant), `m_max = 0,0200 × 150 = 3,00 g`, `r = 2,25 / 3,00 = 0,75 = 75 %`. Réactif : **anhydride benzoïque**, `C₆H₅–CO–O–CO–C₆H₅`. Exact.

### 5. `dipole-rc` — Conforme

- **Source dans le dépôt** : [`dipole-rc-moteur.js`](../../../web/src/components/pilote/dipole-rc-moteur.js#L516-L526).
- **Scan vérifié** : PC 2024 rattrapage (`RS 28F`, en-tête p. 1 : *مسلك العلوم الفيزيائية (خيار فرنسية)*), [page AlloSchool](https://www.alloschool.com/element/145769), images [p. 1](https://www.alloschool.com/assets/documents/course-422/upload-87471/0001-big.jpg), [p. 4](https://www.alloschool.com/assets/documents/course-422/upload-87471/0004-big.jpg), [p. 5](https://www.alloschool.com/assets/documents/course-422/upload-87471/0005-big.jpg).
- **Texte cité** : la leçon affiche `En utilisant la loi d’additivité des tensions, montrer que l’équation différentielle vérifiée par la tension u_R(t) s’écrit sous la forme : du_R(t)/dt + (1/RC) u_R(t) = 0.` ; le scan p. 5 porte `1-1- En utilisant la loi d’additivité des tensions, montrer que l’équation différentielle vérifiée par la tension u_R(t) s’écrit sous la forme : du_R(t)/dt + (1/RC) u_R(t) = 0 . (0,5pt)`. Libellé identique.
- **Données & figure** : figure 1 p. 4 (`K` en position `(1)`, `E` idéal, `i` vers le condensateur `C`, `u_C` et `u_R` fléchées en convention récepteur). `u_R + u_C = E`.
- **Barème** : `(0,5pt)` sur le scan et `0,5` dans `redige.sur` ; découpage `4 × 0,125` signalé comme propre à la leçon.
- **Calcul & réponse** : dérivation à `E` constante (`du_R/dt + du_C/dt = 0`), `i = C du_C/dt`, `u_R = R i` ⇒ `du_R/dt + (1/RC) u_R(t) = 0`. Exact.

---

## Ce que je n’ai pas pu vérifier

- Les leçons **6 à 26** de la liste (non encore traitées dans cette première livraison).
- L’identifiant `element/<ID>` exact de PC 2015 normale sur AlloSchool (le hub `section/4585` et les scans directs `course-422/upload-70340/000{1,2,3}-big.jpg` ont été vérifiés).

## Décompte (leçons 1 à 5 sur 26)

- Conformes : 5
- Écarts : 0
- Scans introuvables / inaccessibles : 0
- Restant à vérifier : 21
