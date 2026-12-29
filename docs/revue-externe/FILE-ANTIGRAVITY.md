# File de travail d'Antigravity

> Traitée par le flux `lot` (`.agents/skills/lot/SKILL.md`), un genre à la fois. Une ligne = un travail fermé,
> sur sa branche, en PR brouillon vers `claude/vibrant-fermi-v1lxj5`. États : à faire, fait, bloquée.
> Le genre dit aussi le modèle conseillé : **écrire, planifier, corriger avec le modèle économique ;
> relire avec le modèle le plus fort, dans une conversation neuve.** Rien n'est fusionné par Antigravity.

> **Lot courant** (c'est cette ligne que tu suis quand on ne te dit pas quel genre traiter ; Claude la
> change et la pousse, tu la relis à chaque lancement) : **le lot 10, genre `relire`, dans l'ordre des lignes.**
> Depuis le 11 décembre ([ADR 0052](../decisions/0052-decisions-du-11-decembre.md)), tu es le
> second relecteur de chaque leçon et tu n'en écris plus : les lots 6, 7 et 8 sont fermés, ne reprends aucune de
> leurs lignes. (Ordre changé le 2026-12-24.)
>
> Les lots 1 à 5 sont fermés : la correction d'acides-bases, la seconde passe du dosage et les leçons du RLC
> libre et de la génétique humaine se finissent chez Claude ; ne les reprends pas
> ([ADR 0049](../decisions/0049-chaine-v2-modeles-ouverture.md), [la chaîne](../PIPELINE.md)).

## Lot 10 — relire les leçons que tu n'as pas encore vues (flux [`relire-lecon`](../../.agents/skills/relire-lecon/SKILL.md))

Mêmes règles que le lot 9 : à l'aveugle, une branche et une PR brouillon par leçon, un seul rapport, rien corrigé.

| # | Leçon | Route | Branche | État | PR | Bilan |
|---|---|---|---|---|---|---|
| 1 | Dénombrement | `denombrement` | `antigravity/relecture-denombrement` | fait | 209 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 2 | Probabilités conditionnelles | `conditionnelles` | `antigravity/relecture-conditionnelles` | fait | 210 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 3 | Plans et sphères | `plans-spheres` | `antigravity/relecture-plans-spheres` | à faire | | |
| 4 | L'oscillateur élastique | `oscillateur-elastique` | `antigravity/relecture-oscillateur-elastique` | fait | 206 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 5 | L'énergie du ressort | `energie-ressort` | `antigravity/relecture-energie-ressort` | fait | 207 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 6 | Particule chargée dans un champ | `particule-chargee` | `antigravity/relecture-particule-chargee` | fait | 208 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 7 | Hérédité liée au sexe | `heredite-sexe` | `antigravity/relecture-heredite-sexe` | fait | 217 | aucun bloquant ; défauts confirmés corrigés le 29 décembre |
| 8 | Cycles de développement | `cycles` | `antigravity/relecture-cycles` | à faire | | |
| 9 | Ordures ménagères | `dechets` | `antigravity/relecture-dechets` | à faire | | |
| 10 | Eaux polluées | `eaux` | `antigravity/relecture-eaux` | à faire | | |
| 11 | Air, climat, nucléaire | `climat` | `antigravity/relecture-climat` | à faire | | |
| 12 | Le produit vectoriel | `produit-vectoriel` | `antigravity/relecture-produit-vectoriel` | à faire | | |
| 13 | Un nombre au hasard | `variable-aleatoire` | `antigravity/relecture-variable-aleatoire` | fait | 211 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 14 | La rotation autour d’un axe fixe | `rotation` | `antigravity/relecture-rotation` | fait | 203 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 15 | L’atome et la mécanique de Newton | `atome` | `antigravity/relecture-atome` | fait | 214 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 16 | Le soi, le non-soi et la première défense | `immunite-soi` | `antigravity/relecture-immunite-soi` | fait | 218 | aucun bloquant ; défauts confirmés corrigés le 29 décembre |
| 17 | Les pendules : torsion, pesant et simple | `pendules` | `antigravity/relecture-pendules` | fait | 204 | |
| 18 | Lois et groupes | `structures-groupes` | `antigravity/relecture-structures-groupes` | à faire | | |
| 19 | Satellites et planètes | `satellites` | `antigravity/relecture-satellites` | fait | 202 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 20 | Estérification et hydrolyse | `esterification` | `antigravity/relecture-esterification` | fait | 195 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 21 | Les piles | `piles` | `antigravity/relecture-piles` | fait | 197 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 22 | Ce qui fait varier une population | `evolution-populations` | `antigravity/relecture-evolution-populations` | à faire | | |
| 23 | Probabilités : compléments pour les SM | `probabilites-sm` | `antigravity/relecture-probabilites-sm` | fait | 215 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 24 | Diviser, Bézout, Gauss | `arithmetique-bezout` | `antigravity/relecture-arithmetique-bezout` | à faire | | |
| 25 | Chaînes de montagnes et déformations | `geologie-chaines` | `antigravity/relecture-geologie-chaines` | fait | 221 | aucun bloquant ; défauts confirmés corrigés le 29 décembre |
| 26 | La chute verticale | `chute-verticale` | `antigravity/relecture-chute-verticale` | fait | 201 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 27 | Fonctions définies par une intégrale (SM) | `integrales-sm` | `antigravity/relecture-integrales-sm` | à faire | | |
| 28 | Sommes de Riemann et suites d’intégrales (SM) | `integrales-sm-2` | `antigravity/relecture-integrales-sm-2` | à faire | | |
| 29 | La réponse immunitaire spécifique | `immunite-reponse` | `antigravity/relecture-immunite-reponse` | fait | 219 | aucun bloquant ; défauts confirmés corrigés le 29 décembre |
| 30 | Allergie, SIDA, vaccins et sérums | `immunite-aides` | `antigravity/relecture-immunite-aides` | fait | 220 | aucun bloquant ; défauts confirmés corrigés le 29 décembre |
| 31 | L'énergie des pendules | `energie-pendules` | `antigravity/relecture-energie-pendules` | fait | 205 | |
| 32 | La conductivité d’une solution | `conductivite` | `antigravity/relecture-conductivite` | fait | 213 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 33 | Anneaux, corps, espaces vectoriels | `structures-corps` | `antigravity/relecture-structures-corps` | à faire | | |
| 34 | Contrôler l’évolution d’un système | `controle-evolution` | `antigravity/relecture-controle-evolution` | fait | 196 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 35 | Le ressort vertical ou incliné | `ressort-incline` | `antigravity/relecture-ressort-incline` | fait | 212 | aucun bloquant ; défauts confirmés corrigés le 27 décembre |
| 36 | Subduction, métamorphisme et magma | `geologie-subduction` | `antigravity/relecture-geologie-subduction` | fait | 222 | aucun bloquant ; défauts confirmés corrigés le 29 décembre |
| 37 | Métamorphisme de collision et granites | `geologie-granites` | `antigravity/relecture-geologie-granites` | à faire | | |
| 38 | L’électrolyse | `electrolyse` | `antigravity/relecture-electrolyse` | fait | 199 | aucun bloquant ; défauts confirmés corrigés le 26 décembre |
| 39 | Nombres premiers et théorème de Fermat | `arithmetique-fermat` | `antigravity/relecture-arithmetique-fermat` | à faire | | |

## Lot 9 — relire les leçons livrées (flux [`relire-lecon`](../../.agents/skills/relire-lecon/SKILL.md), modèle : Neon)

Une ligne = une leçon en ligne sur `claude/vibrant-fermi-v1lxj5`, déjà relue par Claude : ton regard d'une autre
famille de modèles est le second, et la mesure du lot 8 dit qu'il trouve ce que le nôtre manque (la science, les
exercices, les animations en mouvement). **Relis à l'aveugle** : n'ouvre pas les rapports existants de la leçon
(`docs/revue-externe/rapports/`, ceux dont le nom contient la route) ni `docs/revue-externe/etalon/` ; le plan
(`docs/refonte/specs/`) est permis.

Pour chaque ligne : crée la branche indiquée depuis la tête de `claude/vibrant-fermi-v1lxj5` à jour et note ce
commit en tête du rapport ; sers la leçon (`npm ci` une fois par lot, puis `npx next dev` dans `web/`) ; relis
`/pilote/<route>` en entier comme le veut le flux : chaque question avant la réponse, à 1280 px et à 390 px, les
animations en mouvement, les mauvaises réponses et le second essai, la page d'exercices (30 tirages par gabarit),
et **refais le calcul de chaque question chiffrée**. Rends un seul fichier,
`docs/revue-externe/rapports/neon-<route>.md` : trois listes (bloquant, à corriger, à discuter), chaque constat
sur une ligne qui commence par la **clé exacte de l'étape entre accents graves** (ou `exercice <n>`, `bilan`,
`page`), puis le défaut, sa preuve (calcul, capture, fichier et ligne) et la correction en une phrase ; à la fin,
le décompte et ce que tu n'as pas vérifié. PR brouillon vers `claude/vibrant-fermi-v1lxj5`. Tu ne corriges rien.

| # | Leçon | Route | Branche | État | PR | Bilan |
|---|---|---|---|---|---|---|
| 1 | Limites et continuité en un point | `limites` | `antigravity/relecture-limites` | fait | | rapport rendu |
| 2 | Dérivation et étude de fonctions | `derivation` | `antigravity/relecture-derivation` | fait | | rapport rendu |
| 3 | Le théorème des valeurs intermédiaires | `tvi` | `antigravity/relecture-tvi` | fait | | rapport rendu |
| 4 | Nombres complexes, deuxième partie | `complexes-2` | `antigravity/relecture-complexes-2` | fait | | rapport rendu |
| 5 | Nombres complexes, troisième partie | `complexes-3` | `antigravity/relecture-complexes-3` | fait | | rapport rendu |
| 6 | Lois de Newton | `lois-de-newton` | `antigravity/relecture-lois-de-newton` | fait | | rapport rendu |
| 7 | Évolution spontanée d'un système chimique | `evolution-spontanee` | `antigravity/relecture-evolution-spontanee` | fait | | rapport rendu |
| 8 | Cinétique chimique | `cinetique` | `antigravity/relecture-cinetique` | fait | | rapport rendu |
| 9 | Ondes mécaniques progressives | `ondes-progressives` | `antigravity/relecture-ondes-progressives` | fait | | rapport rendu |
| 10 | Ondes mécaniques progressives périodiques | `ondes-periodiques` | `antigravity/relecture-ondes-periodiques` | fait | | rapport rendu |
| 11 | Équations différentielles | `equations-differentielles` | `antigravity/relecture-equations-differentielles` | fait | | rapport rendu |

## Lot 8 — étalonnage : relire quatre états passés (flux [`relire-lecon`](../../.agents/skills/relire-lecon/SKILL.md), modèle : Neon)

Nous mesurons les relecteurs : sur ces quatre états passés de leçons, les défauts sont connus, et notre propre
relecteur vient d'être mesuré dessus. À toi, dans les mêmes conditions, pour savoir ce que ton regard ajoute.
**Ce lot ne vaut que si tu relis à l'aveugle** : tu n'ouvres ni `docs/revue-externe/rapports/`, ni
`docs/revue-externe/etalon/`, ni le plan de la leçon dans `docs/refonte/specs/`, ni l'historique git au-delà du
commit donné ; tu ne cherches pas ce que la leçon est devenue. Si tu as lu l'un de ces fichiers par ailleurs,
dis-le en tête de ton rapport : la mesure sera écartée, sans reproche.

Pour chaque ligne : crée une copie de travail sur le commit (`git worktree add ../etalon-<cas> <commit>`),
installe et sers la leçon de cette copie (`npm ci` puis `npx next dev` dans son dossier `web/`), relis
`/pilote/<leçon>` en entier comme le veut le flux (chaque question avant la réponse, les animations en
mouvement, les exercices, le téléphone), **refais le calcul de chaque question chiffrée**. Rends un seul
fichier, `docs/revue-externe/etalon/mesures/neon/<cas>.md`, sur la branche `antigravity/etalon-<cas>` (créée
depuis `claude/vibrant-fermi-v1lxj5`), en PR brouillon : trois listes (bloquant, à corriger, à discuter), chaque
constat sur une ligne qui commence par la **clé exacte de l'étape entre accents graves** (ou `exercice <n>`,
`bilan`, `page`), puis le défaut et sa preuve ; à la fin, ce que tu n'as pas vérifié. Tu ne corriges rien.

| # | Cas | Leçon | Commit | Branche | État | PR | Bilan |
|---|---|---|---|---|---|---|---|
| 1 | `tnt-1` | `transformations-non-totales` | `0d9fb972` | `antigravity/etalon-tnt-1` | fait | 34 | Relecture à l'aveugle en conversation neuve (51 étapes desktop/mobile + 10 gabarits d'exercices) : 10 bloquants, 21 à corriger, 7 à discuter (38 constats). |
| 2 | `dosage-1` | `dosage` | `7756c06b` | `antigravity/etalon-dosage-1` | fait | 33 | Relecture à l'aveugle en conversation neuve (48 étapes desktop/mobile + 12 gabarits d'exercices) : 15 bloquants, 19 à corriger, 6 à discuter (40 constats). |
| 3 | `acides-bases-1` | `acides-bases` | `d45bcc6f` | `antigravity/etalon-acides-bases-1` | fait | 32 | Relecture à l'aveugle en conversation neuve (51 étapes desktop/mobile + 12 gabarits d'exercices) : 11 bloquants, 17 à corriger, 7 à discuter (35 constats). |
| 4 | `tnt-2` | `transformations-non-totales` | `735ba9ff` | `antigravity/etalon-tnt-2` | fait | 36 | Relecture à l'aveugle en conversation neuve (52 étapes desktop/mobile + 10 gabarits d'exercices) : 12 bloquants, 18 à corriger, 7 à discuter (37 constats). |

## Lot 6 — leçons complètes (fermé le 2026-12-11, ADR 0052) (flux [`lecon-complete`](../../.agents/skills/lecon-complete/SKILL.md), modèle : Neon)

Une ligne = un plan et une leçon, sur une branche `antigravity/<route>` créée depuis
`claude/vibrant-fermi-v1lxj5` à jour, une PR brouillon. Ordre : ce qui arrive en classe d'ici fin janvier,
puis les chapitres déjà vus, par poids à l'examen ([carte](../refonte/10-premier-semestre.md), §4). Chaque
leçon est ensuite relue et finie chez Claude (chaîne `lecon`), sans retour vers Antigravity.

| # | Notion | Route | Fiche de la bible | Filières | État | PR | Bilan |
|---|---|---|---|---|---|---|---|
| 1 | `pc/ondes-em-modulation` (ondes électromagnétiques, modulation d'amplitude) | `modulation` | physique E5 | PC, SM | fermée (Claude écrit, ADR 0052) | | |
| 2 | `pc/lois-de-newton` | `lois-de-newton` | physique M1 | PC, SM, SVT | prise par Claude le 2026-12-08 (branche `lecon/lois-de-newton`, payée par le crédit de l'API ; scène `mobile` confirmée par le propriétaire) : ne la commence pas | | |
| 3 | `pc/evolution-spontanee` | `evolution-spontanee` | chimie C7 | PC, SM, SVT | prise par Claude le 2026-12-08 (branche `lecon/evolution-spontanee`, payée par le crédit de l'API) : ne la commence pas | | |
| 4 | `maths/nombres-complexes-2` (forme trigonométrique, transformations) | `complexes-2` | maths B2 | PC, SVT, SM | faite par Claude (entrée dans la branche de travail le 2026-12-08) | | |
| 5 | `maths/equations-differentielles` | `equations-differentielles` | maths A8 | SM, puis PC et SVT | fait | 31 | Plan et premier jet complet (fiche A8, 35 étapes, 6 gabarits, champ des pentes et Bac 2022 N ; parcours desktop/mobile, captures et contrôles locaux verts ; contrôles POSIX laissés à la CI). |
| 6 | RLC série en régime forcé (aucun dossier de contenu : partir de la fiche et du cadre `pc-sm`) | `rlc-force` | physique E4 | SM | fermée (Claude écrit, ADR 0052) | | |
| 7 | `maths/derivabilite-etude-fonctions` (dérivation et étude de fonctions) | `derivation` | maths A3, A4 | toutes | fait | 30 | Plan et premier jet complet (fiche A4, 35 étapes, 7 gabarits ; parcours desktop/mobile, captures et contrôles locaux verts ; contrôles POSIX laissés à la CI). A3 et A5 coupés en ligne 13. |
| 8 | `maths/limites-continuite` (limites, continuité en un point) | `limites` | maths A2 | toutes | faite par Claude (entrée dans la branche de travail le 2026-12-08) | | |
| 9 | `pc/transformations-lentes-rapides` et `pc/suivi-temporel-vitesse` (cinétique) | `cinetique` | chimie C1, C2 | toutes | prise par Claude le 2026-12-08 (branche `lecon/cinetique`, payée par le crédit de l'API) : ne la commence pas | | |
| 10 | `pc/ondes-mecaniques-progressives` | `ondes-progressives` | physique O1 | toutes | fermée (Claude écrit, ADR 0052) | | |
| 11 | `maths/limites-continuite`, seconde leçon : continuité sur un intervalle, théorème des valeurs intermédiaires, unicité ; dichotomie en SM (squelette au §1.5 du plan des limites) | `tvi` | maths A2 | toutes | fermée (Claude écrit, ADR 0052) | | |
| 12 | `maths/nombres-complexes-2`, seconde leçon : linéarisation, formules d'Euler, ensembles de points ; puis la partie SM (§10 point 1 du plan des complexes 2) | `complexes-3` | maths B2 | toutes, puis SM | fermée (Claude écrit, ADR 0052) | | |
| 13 | `maths/derivabilite-etude-fonctions`, seconde leçon : fonction réciproque (A3, toutes filières), puis théorème de Rolle, TAF et IAF (A5, SM ; squelette au §1.5 du plan de dérivation) | `reciproque` | maths A3, A5 | toutes, puis SM | fermée (Claude écrit, ADR 0052) | | |

Si un chapitre ne tient pas en 35 étapes, il se coupe en deux leçons : ajoute la seconde ici, à faire.

## Lot 7 — vérifier les clés (flux [`verifier-cles`](../../.agents/skills/verifier-cles/SKILL.md), modèle : Neon)

Une ligne = une leçon en ligne : Neon résout chaque question sans connaître notre clé (questionnaire exporté par
`web/scripts/questionnaire.mjs`), un script compare, puis il tranche chaque désaccord en refaisant le calcul. Une
branche `antigravity/cles-<leçon>`, un rapport `docs/revue-externe/rapports/cles-<leçon>.md`, une PR brouillon
vers `claude/vibrant-fermi-v1lxj5` ; rien n'est corrigé dans la leçon.

| # | Leçon | Branche | État | PR | Bilan |
|---|---|---|---|---|---|
| 1 | dipole-rc | `antigravity/cles-dipole-rc` | fait | 41 | 157/157 accords (43 leçon, 114 exercices ; 17 écrans et 15 figures lus), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |
| 2 | dipole-rl | `antigravity/cles-dipole-rl` | fait | 40 | 152/152 accords (35 leçon, 117 exercices ; 14 écrans et 21 figures lus), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |
| 3 | radioactivite | `antigravity/cles-radioactivite` | fait | 39 | 122/122 accords (17 leçon, 105 exercices ; 6 écrans et 9 figures lus), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |
| 4 | noyaux | `antigravity/cles-noyaux` | fait | 42 | 132/132 accords (33 leçon, 99 exercices ; 6 écrans et 6 figures lus), 0 clé fausse, 3 ambiguës en accord (`L-rn-po`, `L-bilan-masse`, `L-deux-routes`), 0 erreur propre, 0 sans réponse. |
| 5 | transformations-non-totales | `antigravity/cles-transformations-non-totales` | fait | 43 | 119/119 accords (38 leçon, 81 exercices ; 10 écrans lus), 0 clé fausse, 1 ambiguë en accord (`L-tau-formule`), 0 erreur propre, 0 sans réponse. |
| 6 | logarithme | `antigravity/cles-logarithme` | fait | 44 | 144/144 accords (25 leçon, 119 exercices ; 10 écrans lus), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |
| 7 | exponentielle | `antigravity/cles-exponentielle` | fait | 45 | 150/150 accords (39 leçon, 111 exercices ; 6 écrans lus), 0 clé fausse, 8 ambiguës en accord (dont `X-exp-trinome-ineq-1-2` sur `2 × 0,69` vs `ln 4 ≈ 1,39`), 0 erreur propre, 0 sans réponse. |
| 8 | suites | `antigravity/cles-suites` | fait | 46 | 133/133 accords (31 leçon, 102 exercices ; 1 écran lu), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |
| 9 | complexes | `antigravity/cles-complexes` | fait | 47 | 126/126 accords (42 leçon, 84 exercices ; 3 écrans lus), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |
| 10 | expression-genetique | `antigravity/cles-expression-genetique` | fait | 48 | 96/96 accords (18 leçon, 78 exercices ; 6 écrans et 3 figures lus), 0 clé fausse, 1 ambiguë en accord (`L-pari-brin`), 0 erreur propre, 0 sans réponse. |
| 11 | meiose | `antigravity/cles-meiose` | fait | 49 | 131/131 accords (40 leçon, 91 exercices ; 9 écrans et 9 figures lus), 0 clé fausse, 2 ambiguës en accord (`X-meiose-document-1-3`, `X-meiose-document-2-3`), 0 erreur propre, 0 sans réponse. |
| 12 | transmission | `antigravity/cles-transmission` | fait | 50 | 135/135 accords (39 leçon, 96 exercices ; 6 écrans lus), 0 clé fausse, 0 ambiguë, 0 erreur propre, 0 sans réponse. |

## Lot 1 — corriger (fermé : repris par Claude le 2026-12-03)

| # | Leçon | Branche | Rapport à suivre | État | PR | Bilan |
|---|---|---|---|---|---|---|
| 1 | dosage | `antigravity/dosage` | rapport 20, sur la branche `antigravity/relecture-dosage` | fait | 20 | 14 bloquants et 19 à corriger du rapport 20 repris + 3 points au balayage ; contrôles, parcours (desktop/mobile) et batterie verte (`next build` laissé à la CI). |
| 2 | acides-bases | `antigravity/acides-bases` | rapport 21, sur la branche `antigravity/relecture-acides-bases` (PR 22) | fermée (Claude écrit, ADR 0052) | 19 | Rapport 21 livré sur `antigravity/relecture-acides-bases` (PR 22, relue sous `next dev` en mouvement réel) : 9 bloquants, 11 à corriger, 4 à discuter (24 constats). |

## Lot 2 — planifier (fermé : repris par Claude le 2026-12-03)

Format allégé (30 à 35 étapes, 6 gabarits, scènes réutilisées). Un plan par ligne, dans `docs/refonte/specs/`.
**Ordre refait le 2026-11-30 d'après la carte sourcée [`docs/refonte/10-premier-semestre.md`](../refonte/10-premier-semestre.md)** :
d'abord ce qui arrive en classe entre mi-décembre et fin janvier, puis le début du second semestre. Les
chapitres déjà passés en classe (limites, dérivation, ondes, cinétique) viennent après, pour la révision.

| # | Notion (dossier de `content/`) | Fiche de la bible | Filières | Branche | État | PR | Bilan |
|---|---|---|---|---|---|---|---|
| 3 | `pc/rlc-serie` (oscillations libres) | physique E3 | SM, PC, SVT | `antigravity/plan-rlc-serie` | fermée (Claude écrit, ADR 0052) | | |
| 4 | `svt/genetique-humaine` | SVT (génétique humaine) | SVT, SM | `antigravity/plan-genetique-humaine` | fermée (Claude écrit, ADR 0052) | | |
| 5 | `pc/lois-de-newton` | physique M1 | SM, PC, SVT | `antigravity/plan-lois-de-newton` | fermée (Claude écrit, ADR 0052) | | |
| 6 | `pc/evolution-spontanee` | chimie C7 | SM, PC, SVT | `antigravity/plan-evolution-spontanee` | fermée (Claude écrit, ADR 0052) | | |
| 7 | `maths/nombres-complexes-2` | maths B2 | SM, PC, SVT | `antigravity/plan-complexes-2` | fermée (Claude écrit, ADR 0052) | | |
| 8 | `pc/ondes-em-modulation` (place dans l'année contestée) | physique E5 | SM, PC | `antigravity/plan-modulation` | fermée (Claude écrit, ADR 0052) | | |

En attente d'un enseignant avant d'entrer dans la file : équations différentielles et RLC forcé (SM, place
contestée), hérédité liée au sexe et codominance (à vérifier d'abord dans la leçon transmission existante).

## Lot 3 — écrire

Une leçon par plan du lot 2, sur une branche `antigravity/<nom>` créée depuis `claude/vibrant-fermi-v1lxj5`
à laquelle on ajoute la branche du plan. Lignes 9 à 14 : mêmes notions que 3 à 8, dans le même ordre.
État de chacune : à faire, dès que son plan est « fait ».

## Lot 4 — relire

Toutes les leçons du lot 3 dont l'état est « fait ». Un rapport par leçon dans le dossier des rapports de
la revue externe, avec le décompte dans le bilan.

## Lot 5 — corriger

Toutes les leçons relues au lot 4.
