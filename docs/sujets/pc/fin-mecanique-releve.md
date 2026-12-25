# La fin de la mécanique : ce que le bac demande, et le découpage en leçons

> Relevé fait le 24 décembre 2026 sur les sujets nationaux publiés par AlloSchool, lus en entier (texte, et image quand le texte
> perdait un symbole). Il sert de matière première aux plans `rotation`, `oscillateur-elastique`, `pendules`, `energie-ressort`,
> `ressort-incline`, `energie-pendules` et `atome` de `docs/refonte/specs/`. Les points sont ceux des marges, additionnés par script.

## 1. Ce qui a été lu, et ce que dit le cadre

- **SM** : 31 sujets, 2010 à 2025, normale et rattrapage (2025 rattrapage absent). **PC** : 36 sujets, 2008 à 2025.
  **SVT** : 20 sujets, 2016 à 2025 (les deux de 2024 portent le code NS27ST et RS27ST, « Sciences et technologies »).
- Les sujets 2026 ne sont pas comptés : la bible (M7, M8) les cite, je ne les ai pas relus.

| Chapitre du cadre | SM (`pc-sm.yaml`) | PC (`pc-pc.yaml`) | SVT (`pc-svt.yaml`) |
|---|---|---|---|
| Rotation autour d'un axe fixe | `1.4.3.1` à `7` | les mêmes, mot pour mot | absent |
| Systèmes mécaniques oscillants | `1.4.4.1` à `31` | les mêmes, mot pour mot | `1.4.3.1` à `14` : **ressort horizontal seulement**, amortissement, résonance |
| Aspects énergétiques | `1.4.5.1` à `14` | les mêmes, mot pour mot | `1.4.4.1` à `6` : **ressort seulement** |
| Atome et mécanique de Newton | `1.4.6.1` à `5` | les mêmes, mot pour mot | absent |

La SVT n'a ni rotation, ni ressort incliné ou vertical, ni pendule, ni atome. Attention : `1.4.3.x` et `1.4.4.x` ne désignent pas le
même chapitre en SVT et ailleurs. L'emploi du cadre « Sciences agronomiques » pour la SVT reste [NC], comme dans les autres plans.

## 2. Fréquence des sujets

| | SM | PC | SVT |
|---|---|---|---|
| Sujets lus | 31 | 36 | 20 |
| Avec un oscillateur mécanique | **23** | **20** | **11** |
| Points de ces parties, au total | 62,5 | 58,5 | 26 |
| Points par sujet concerné, en moyenne | 2,7 | 2,9 | 2,4 |
| Avec une question de rotation seule (poulie, cylindre) | 2 | 2 | 0 (hors cadre) |
| Avec une question sur les niveaux d'énergie de l'atome | 3 | 0 | 0 (hors cadre) |
| Avec l'énergie d'un photon (E = h·ν), hors nucléaire | 3 | 2 au moins | non cherché |
| Avec une question de résonance mécanique | 0 | 0 | 0 |

Dispositif, en nombre de sujets :

| Dispositif | SM | PC | SVT |
|---|---|---|---|
| horizontal | 3 | 8 | 11 |
| horizontal, puis vertical | 1 | 0 | 0 |
| vertical | 4 | 0 | 0 |
| incliné | 4 | 0 | 0 |
| torsion | 2 | 5 | 0 |
| pesant | 6 | 1 | 0 |
| simple | 1 | 5 | 0 |
| pesant et torsion | 2 | 1 | 0 |

## 3. Ce que demandent les questions d'oscillateur

Pour chaque filière : nombre de sujets où la tâche tombe, puis points au total.

| Type de tâche | SM | PC | SVT |
|---|---|---|---|
| Valeur d'une énergie (E_m, E_c, E_p), diagramme | 7 · 5,25 pt | 11 · 9,5 pt | 6 · 6,25 pt |
| Trouver K, C, J_Δ, m ou g | 14 · 7,5 pt | 10 · 7,25 pt | 10 · 5 pt |
| Lecture d'une courbe : X_m (θ_m), T₀, φ | 12 · 7,5 pt | 9 · 6,5 pt | 7 · 4,75 pt |
| Vitesse ou amplitude par la conservation | 10 · 6,75 pt | 10 · 7,5 pt | 3 · 2,25 pt |
| Expression littérale d'une énergie | 18 · 11 pt | 6 · 4,75 pt | – |
| Période propre : expression, valeur, dimensions | 9 · 5,25 pt | 7 · 5,75 pt | 3 · 2 pt |
| Équation différentielle par la dynamique | 15 · 6,25 pt | 7 · 4,75 pt | 1 · 0,5 pt |
| Travail de la force de rappel ou du couple, ΔE_p | 1 · 0,5 pt | 9 · 6,75 pt | 2 · 1,25 pt |
| Amortissement : régime, cause, type, ΔE_m | 4 · 3,75 pt | 1 · 1,5 pt | 1 · 0,5 pt |
| Équation différentielle par l'énergie | 8 · 4,25 pt | 1 · 0,75 pt | – |
| Équation horaire, dérivées, nature du mouvement | 1 · 0,5 pt | 3 · 2 pt | 3 · 2,25 pt |
| Force ou accélération (Newton, Freinet) | 4 · 1,75 pt | 1 · 1,5 pt | 2 · 1,25 pt |
| Position d'équilibre, allongement Δℓ₀ | 8 · 2,25 pt | – | – |

**Lecture.**

- **Les oscillateurs sont bien le sujet le plus fréquent de cette fin de programme**, dans les trois filières. La consigne de
  commencer par eux tient.
- Dynamique et énergie tombent le plus souvent dans le même exercice. Aucune ne peut être sautée.
- **SVT** : lire X_m, T₀ et φ, trouver K, lire un diagramme d'énergie font environ 60 % des points. L'équation différentielle
  n'a été demandée qu'une fois (2019 R).
- **PC** : l'énergie domine (valeur lue, vitesse par conservation, travail). L'équation différentielle est demandée huit fois en
  vingt sujets, une seule fois par l'énergie (2023 N). Le ressort vertical ou incliné, pourtant au cadre, n'est jamais tombé.
- **SM** : on démontre. Expressions littérales d'énergie, équation différentielle (par la dynamique et par l'énergie), ressort
  vertical ou incliné dans neuf sujets sur vingt-trois.
- **Le travail** de la force ou du couple de rappel vaut près de sept points en PC, dans neuf sujets : c'est la question propre à cette filière.
- **La résonance mécanique** est au cadre des trois filières et n'a jamais été posée dans les sujets lus. Les occurrences du mot dans
  sept sujets SM portent toutes sur le circuit RLC.

## 4. Ce qui contredit les documents du dépôt

- `atome-mecanique-newton.md`, `CENSUS.md` et la bible (M9) disent que l'atome n'est jamais tombé. **C'est faux en SM** : 2013 R (2,25 points), 2015 R
  (0,5 point) et 2017 N (1 point). **C'est faux aussi en PC** pour la capacité « ΔE = h.ν » : 2013 N et 2015 N demandent l'énergie d'un photon (0,5 point
  chacun, dans les ondes), sans parler de niveaux. La première version de ce relevé disait « vrai en PC » : elle cherchait un exercice sur l'atome, pas la
  question glissée dans l'optique. Recherche des mots « photon » et « Planck » dans le texte de 62 PDF (25 décembre 2026) ; treize scans sans couche de texte,
  dont PC 2021 N et 2022 N, restent à lire.
- SM 2024 R, pendule pesant : les données (m = 400 g, L = 50 cm, T₀ = 0,4 s) donnent J_Δ ≈ 7,9·10⁻³ kg·m², treize fois moins que m·L² = 0,10 kg·m².
  Aucun solide de centre d'inertie à 50 cm de l'axe ne peut avoir un moment d'inertie inférieur à m·L². Sujet à ne pas prendre en exemple.


## 5. Le relevé, question par question

Codes : **ED** équation différentielle par la dynamique ; **EE** équation différentielle par l'énergie ; **T0** période propre : expression, valeur, dimensions ; **LC** lecture d'une courbe : X_m (θ_m), T₀, φ ; **K** trouver K, C, J_Δ, m ou g ; **EQ** position d'équilibre, allongement Δℓ₀ ; **EX** expression littérale d'une énergie ; **EN** valeur d'une énergie (E_m, E_c, E_p), diagramme ; **V** vitesse ou amplitude par la conservation ; **W** travail de la force de rappel ou du couple, ΔE_p ; **AM** amortissement : régime, cause, type, ΔE_m ; **HO** équation horaire, dérivées, nature du mouvement ; **DY** force ou accélération (Newton, Freinet) ; **RC** rotation : cinématique ; **RD** rotation : dynamique (RFD, translation et rotation) ; **AT** atome : photon, niveaux, λ. Points entre parenthèses, dans l'ordre des questions.


### SM

| Session | Dispositif | Questions | Total |
|---|---|---|---|
| [2010 N](https://www.alloschool.com/element/57600) | horizontal | ED (0,5) · T0 (0,5) · LC (0,5) · V (0,5) · V (0,5) · HO (0,5) | 3 |
| [2010 R](https://www.alloschool.com/element/57606) | pesant | EX (0,25) · EX (0,5) · EE (0,5) · EN (0,5) oscille ou tourne · EN (0,75) · EN (0,5) | 3 |
| [2011 R](https://www.alloschool.com/element/57618) | pesant et torsion | EX (1) · EE (1) · T0 (0,75) · K (0,75) | 3,5 |
| [2012 N](https://www.alloschool.com/element/57624) | pesant | ED (0,25) · T0 (0,5) · DY (0,75) · EX (0,5) · EE (0,5) · K (0,75) | 3,25 |
| [2012 R](https://www.alloschool.com/element/57630) | torsion | ED (0,75) · T0 (0,5) · LC (0,75) · EX (0,5) · K (0,5) | 3 |
| [2013 R](https://www.alloschool.com/element/57639) | vertical | EQ (0,5) · ED (0,5) · LC (0,5) · DY (0,25) · EX (1) · V (0,75) (attribution des points incertaine : les marges du document sont décalées) | 3,5 |
| [2014 N](https://www.alloschool.com/element/57642) | pesant | EX (0,75) · K (0,5) · ED (0,5) · T0 (0,5) · K (0,25) | 2,5 |
| [2014 R](https://www.alloschool.com/element/57648) | vertical | EQ (0,25) · ED (0,25) · LC (0,5) · EX (0,25) · V (0,5) · AM (0,25) · AM (0,75) | 2,75 |
| [2015 N](https://www.alloschool.com/element/57654) | incliné | EQ (0,25) · EX (0,75) · EE (0,25) · LC (0,75) · V (0,5) | 2,5 |
| [2015 R](https://www.alloschool.com/element/57657) | pesant | ED (0,5) · T0 (0,25) · T0 (0,25) · K (0,25) · EN (0,75) · AM (0,75) | 2,75 |
| [2016 N](https://www.alloschool.com/element/57660) | torsion | ED (0,25) · LC (0,75) · K (0,5) · EN (0,75) | 2,25 |
| [2016 R](https://www.alloschool.com/element/57666) | vertical | EQ (0,25) · ED (0,25) · LC (1) · AM (0,5) · EX (0,5) · AM (0,5) | 3 |
| [2017 N](https://www.alloschool.com/element/57672) | pesant | EX (0,5) · EE (0,5) · K (0,5) · V (0,5) · LC (0,25) | 2,25 |
| [2017 R](https://www.alloschool.com/element/57678) | horizontal, puis vertical | ED (0,25) · LC (0,75) · EQ (0,25) · EX (0,5) · K (0,5) · W (0,5) | 2,75 |
| [2018 N](https://www.alloschool.com/element/57687) | incliné | EQ (0,25) · ED (0,5) · LC (0,5) · EX (0,5) · K (0,5) | 2,25 |
| [2018 R](https://www.alloschool.com/element/94407) | simple | EX (0,5) · EX (0,25) · EE (0,5) · T0 (0,5) · T0 (0,5) · V (0,25) | 2,5 |
| [2019 N](https://www.alloschool.com/element/68288) | pesant et torsion | ED (0,5) · EX (0,75) · EE (0,5) · T0 (0,5) · K (0,5) · EN (0,25) · V (0,5) | 3,5 |
| [2019 R](https://www.alloschool.com/element/94413) | incliné | EQ (0,25) · EX (0,5) · EE (0,5) · V (0,5) | 1,75 |
| [2022 R](https://www.alloschool.com/element/136617) | horizontal | ED (0,25) · K (0,5) · LC (0,5) · AM (0,25) · AM (0,25) · AM (0,5) | 2,25 |
| [2023 N](https://www.alloschool.com/element/142464) | horizontal | EX (0,5) · EN (0,75) · K (0,75) · V (0,5) | 2,5 |
| [2024 N](https://www.alloschool.com/element/145748) | incliné | EQ (0,25) · ED (0,5) · LC (0,75) · DY (0,25) · EX (0,5) · EN (0,25) | 2,5 |
| [2024 R](https://www.alloschool.com/element/145754) | pesant | ED (0,5) · T0 (0,5) · K (0,25) · DY (0,5) · EN (0,75) | 2,5 |
| [2025 N](https://www.alloschool.com/element/145793) | vertical | EX (0,5) · V (0,5) · V (0,75) · V (0,5) · K (0,5) | 2,75 |

### PC

| Session | Dispositif | Questions | Total |
|---|---|---|---|
| [2009 R](https://www.alloschool.com/element/94426) | simple | ED (0,75) · T0 (0,5) · HO (0,75) · DY (1,5) · EX (1) · V (1) | 5,5 |
| [2011 R](https://www.alloschool.com/element/94449) | horizontal | LC (0,75) · K (0,75) · EX (0,75) · V (1) | 3,25 |
| [2013 N](https://www.alloschool.com/element/94458) | torsion | EN (0,75) · V (0,75) · W (0,75) | 2,25 |
| [2013 R](https://www.alloschool.com/element/94461) | pesant | ED (1) · HO (1) · T0 (1) · T0 (0,75) simple synchrone · EN (0,75) · V (1) | 5,5 |
| [2014 N](https://www.alloschool.com/element/94465) | horizontal | EN (0,5) · EN (0,5) · V (0,5) · W (0,75) | 2,25 |
| [2014 R](https://www.alloschool.com/element/94469) | simple | LC (0,5) · T0 (0,5) · T0 (0,25) · EN (0,5) · V (0,75) | 2,5 |
| [2015 N](https://www.alloschool.com/element/94472) | horizontal | AM (0,5) · W (1) · AM (1) | 2,5 |
| [2015 R](https://www.alloschool.com/element/94476) | torsion | EN (0,5) · K (0,5) · V (0,75) · W (0,75) | 2,5 |
| [2016 N](https://www.alloschool.com/element/57699) | simple | EX (0,75) · EN (0,25) · EN (0,25) · V (0,5) · EN (0,75) | 2,5 |
| [2016 R](https://www.alloschool.com/element/57705) | pesant et torsion | ED (0,75) · T0 (0,5) · T0 (0,75) · LC (0,75) · K (1) · EN (0,5) · EN (0,5) · V (0,75) | 5,5 |
| [2017 N](https://www.alloschool.com/element/57711) | torsion | EX (0,5) · K (0,75) · K (0,75) | 2 |
| [2017 R](https://www.alloschool.com/element/57717) | horizontal | LC (0,75) · EN (0,75) · EN (0,75) · W (0,75) | 3 |
| [2018 N](https://www.alloschool.com/element/57726) | horizontal | LC (0,75) · EN (0,5) · W (0,75) | 2 |
| [2018 R](https://www.alloschool.com/element/57732) | simple | T0 (0,5) · LC (0,75) · EX (0,5) · EX (0,75) · K (0,5) | 3 |
| [2019 R](https://www.alloschool.com/element/94419) | torsion | K (0,75) · EN (0,5) · EN (0,75) | 2 |
| [2022 R](https://www.alloschool.com/element/136624) | horizontal | HO (0,25) · ED (0,75) · K (0,75) | 1,75 |
| [2023 N](https://www.alloschool.com/element/142476) | simple | EX (0,5) · V (0,5) · EE (0,75) · T0 (0,5) | 2,25 |
| [2023 R](https://www.alloschool.com/element/142484) | horizontal | ED (0,5) · LC (0,75) · K (0,5) · W (0,5) | 2,25 |
| [2025 N](https://www.alloschool.com/element/145796) | horizontal | ED (0,5) · LC (0,75) · K (0,5) · W (0,75) | 2,5 |
| [2025 R](https://www.alloschool.com/element/145799) | torsion | ED (0,5) · T0 (0,5) · LC (0,75) · K (0,5) · EN (0,5) · W (0,75) | 3,5 |

### SVT

| Session | Dispositif | Questions | Total |
|---|---|---|---|
| [2016 N](https://www.alloschool.com/element/94775) | horizontal | K (0,5) E_pe(x²) · EN (0,5) · LC (0,5) · EN (0,5) · T0 (1) | 3 |
| [2017 N](https://www.alloschool.com/element/94747) | horizontal | LC (1) et K · W (0,75) · V (1) | 2,75 |
| [2017 R](https://www.alloschool.com/element/94755) | horizontal | EN (0,5) · EN (0,25) · K (0,5) · V (0,75) | 2 |
| [2018 N](https://www.alloschool.com/element/94731) | horizontal | T0 (0,5) · K (0,5) · EN (1,5) X_m, E_m, vitesse max | 2,5 |
| [2019 N](https://www.alloschool.com/element/68619) | horizontal | LC (1) sur l'équation de v · K (0,5) · DY (0,75) | 2,25 |
| [2019 R](https://www.alloschool.com/element/106239) | horizontal | ED (0,5) · HO (0,5) · LC (0,75) · K (0,5) · HO (0,75) | 3 |
| [2023 N](https://www.alloschool.com/element/142759) | horizontal | K (0,5) · EN (0,75) · V (0,5) · EN (0,5) | 2,25 |
| [2024 N](https://www.alloschool.com/element/145852) | horizontal | LC (0,5) · K (0,5) · DY (0,5) | 1,5 |
| [2024 R](https://www.alloschool.com/element/145860) | horizontal | T0 (0,5) · K (0,5) · HO (0,5) | 1,5 |
| [2025 N](https://www.alloschool.com/element/145868) | horizontal | LC (0,5) · HO (0,5) · EN (0,5) · K (0,5) · EN (0,75) | 2,75 |
| [2025 R](https://www.alloschool.com/element/145872) | horizontal | LC (0,5) · K (0,5) · AM (0,5) justifier la conservation · EN (0,5) · W (0,5) | 2,5 |

### Rotation et atome

| Session | Sujet | Questions | Total |
|---|---|---|---|
| [PC 2011 R](https://www.alloschool.com/element/94449) | poulie, moteur et charge | RD (1,5) · RC (0,75) | 2,25 |
| [PC 2024 N](https://www.alloschool.com/element/145763) | cylindre, moteur, charge sur un plan incliné | RC (0,5) · RC (0,75) · RD (1) | 2,25 |
| [SM 2022 R](https://www.alloschool.com/element/136617) | cylindre et charge, puis résistance de l'air | RD (0,5) · RD (0,5) · RC (0,5) · RD (0,5) · RD (0,5) · RD (0,25) | 2,75 |
| [SM 2024 N](https://www.alloschool.com/element/145748) | poulie et charge | RC (0,5) · RC (0,5) · RD (0,5) | 1,5 |
| [SM 2013 R](https://www.alloschool.com/element/57639) | niveaux de l'hydrogène | AT (1) absorption · AT (0,5) λ de 2 → 1 · AT (0,75) niveaux pour λ = 489 nm | 2,25 |
| [SM 2017 N](https://www.alloschool.com/element/57672) | laser hélium-néon, dans l'exercice d'optique | AT (0,5) énergie du photon en eV · AT (0,5) niveaux du néon | 1 |
| [SM 2015 R](https://www.alloschool.com/element/57657) | laser et prisme, dans l'exercice d'optique | AT (0,5) ΔE entre deux niveaux du néon, en MeV | 0,5 |
| [PC 2013 N](https://www.alloschool.com/element/94458) | diffraction, dans l'exercice d'ondes | AT (0,5) énergie du photon en eV | 0,5 |
| [PC 2015 N](https://www.alloschool.com/element/94472) | QCM, fibre optique | AT (0,5) énergie du photon en J | 0,5 |

Sujets sans oscillateur mécanique. SM : 2011 N, 2013 N, 2020 N, 2020 R, 2021 N, 2021 R, 2022 N, 2023 R. PC : 2008 N, 2008 R, 2009 N, 2010 N, 2010 R, 2011 N, 2012 N, 2012 R, 2019 N, 2020 N, 2020 R, 2021 N, 2021 R, 2022 N, 2024 N, 2024 R. SVT : 2016 R, 2018 R, 2020 N, 2020 R, 2021 N, 2021 R, 2022 N, 2022 R, 2023 R.

## 6. Le découpage proposé : sept leçons

| # | Clé | Chapitre de l'app | Filières | Pourquoi une leçon à part |
|---|---|---|---|---|
| 1 | `oscillateur-elastique` | `systemes-oscillants` | toutes | Le ressort horizontal : l'équation, la période, les courbes, l'amortissement, la résonance. Tout le chapitre pour la SVT. |
| 2 | `energie-ressort` | `aspects-energetiques` | toutes | Travail, E_pe, E_m, diagrammes, vitesse. Tout le chapitre pour la SVT. |
| 3 | `rotation` | `rotation-axe-fixe` | SM, PC | Donne ΣM_Δ = J_Δ·θ̈, dont les pendules ont besoin. |
| 4 | `pendules` | `systemes-oscillants` | SM, PC | La même équation avec un angle : torsion, pesant, simple, système composé. |
| 5 | `energie-pendules` | `aspects-energetiques` | SM, PC | Les énergies en θ², et le pendule qui fait le tour. |
| 6 | `ressort-incline` | `aspects-energetiques` | SM, PC | Ressort incliné et vertical : l'équilibre se déplace, l'équation ne change pas. |
| 7 | `atome` | `atome-mecanique-newton` | SM, PC | Courte : le cadre a cinq tirets, dont trois « connaître » ou « savoir ». |

**Les raisons.**

- **La filière commande la coupe.** La SVT ne voit que le ressort horizontal. Les leçons 1 et 2 sont donc complètes pour elle, sans
  étape hors programme ; les cinq autres portent `filieres: ["sm-a", "sm-b", "pc"]` dans `pilotes.ts`, comme `particule-chargee`.
- **Dynamique et énergie séparées**, comme dans le cadre. Réunies, elles feraient une leçon d'une cinquantaine d'étapes, quand les plus
  longues en ont 39.
- **La rotation avant les pendules**, comme dans le cadre : on ne peut pas écrire l'équation d'un pendule sans J_Δ.
- **Le ressort incliné ou vertical à part** : il demande à la fois la dynamique et l'énergie avec deux énergies potentielles. Il tombe
  souvent en SM, jamais encore en PC. Dans la leçon 1, il allongerait le parcours de la SVT pour rien. Sa partie dynamique relève de `1.4.4.7`.
- **Le système composé** (`1.4.4.31`) va dans `pendules`, après la poulie de `rotation`.

**Ordre d'écriture conseillé** : 1, 2, 3, 4, 5, 6, 7. Les deux premières servent les trois filières et couvrent tous les sujets de SVT.
