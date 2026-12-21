# File de travail d'Antigravity

> Traitée par le flux `lot` (`.agents/skills/lot/SKILL.md`), un genre à la fois. Une ligne = un travail fermé,
> sur sa branche, en PR brouillon vers `claude/vibrant-fermi-v1lxj5`. États : à faire, fait, bloquée.
> Le genre dit aussi le modèle conseillé : **écrire, planifier, corriger avec le modèle économique ;
> relire avec le modèle le plus fort, dans une conversation neuve.** Rien n'est fusionné par Antigravity.

> **Lot courant — depuis le 2026-12-20 : trois conversations en même temps, une par famille de modèles.**
> Claude change cette ligne et la pousse ; relis-la à chaque lancement. Chaque conversation ne traite que son
> genre, dans l'ordre des lignes, et passe à la ligne suivante sans attendre :
>
> | Conversation | Modèle | Genre | Lignes |
> |---|---|---|---|
> | A | le modèle Google le plus fort (Helium) | `relire` | lot 9, lignes 21 à 42 |
> | B | le modèle GPT le plus fort | `verifier-cles` | lot 7, lignes 13 à 39 |
> | C | le modèle Claude le plus fort | `corriger` | lot 10, lignes 1 à 8 |
>
> **Chaque conversation a son propre dossier** (une copie de travail git à elle) et son port : A sert sur 3000,
> C sur 3001 (`npx next dev -p 3001`), B n'en a besoin que pour lire un écran. **Trois conversations poussent sur cette branche** : avant de pousser la file, `git pull --rebase origin
> antigravity/file`, et ne change que les lignes de ta conversation. Une relecture (A) et une vérification des
> clés (B) restent à l'aveugle : elles n'ouvrent ni les rapports `neon-*`, ni les branches `antigravity/correction-*`.
> Si une conversation finit ses lignes, elle s'arrête : elle ne prend pas celles d'une autre.
>
> Depuis le 11 décembre ([ADR 0052](../decisions/0052-decisions-du-11-decembre.md)), tu n'écris plus de leçon :
> les lots 6 et 8 sont fermés. Le lot 10 corrige des leçons existantes d'après tes propres rapports ; il ne
> crée ni étape, ni scène, ni gabarit nouveaux.
>
> Les lots 1 à 5 sont fermés : la correction d'acides-bases, la seconde passe du dosage et les leçons du RLC
> libre et de la génétique humaine se finissent chez Claude ; ne les reprends pas
> ([ADR 0049](../decisions/0049-chaine-v2-modeles-ouverture.md), [la chaîne](../PIPELINE.md)).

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
| 1 | Limites et continuité en un point | `limites` | `antigravity/relecture-limites` | fait | 60 | Relecture à l'aveugle sur `17f46d1a` (33 étapes bureau/mobile + 8 gabarits d'exercices) : 3 bloquants, 14 à corriger, 5 à discuter (22 constats). |
| 2 | Dérivation et étude de fonctions | `derivation` | `antigravity/relecture-derivation` | fait | 61 | Relecture à l'aveugle sur `17f46d1a` (35 étapes bureau/mobile + 7 gabarits d'exercices) : 3 bloquants, 9 à corriger, 4 à discuter (16 constats). |
| 3 | Le théorème des valeurs intermédiaires | `tvi` | `antigravity/relecture-tvi` | fait | 62 | Relecture à l'aveugle sur `17f46d1a` (33 étapes bureau/mobile + 6 gabarits d'exercices) : 6 bloquants, 5 à corriger, 2 à discuter (13 constats). |
| 4 | Nombres complexes, deuxième partie | `complexes-2` | `antigravity/relecture-complexes-2` | fait | 67 | Relecture à l'aveugle sur `ffa2053e` (38 étapes bureau/mobile + 7 gabarits d'exercices) : 5 bloquants, 10 à corriger, 5 à discuter (20 constats). |
| 5 | Nombres complexes, troisième partie | `complexes-3` | `antigravity/relecture-complexes-3` | fait | 68 | Relecture à l'aveugle sur `ffa2053e` (26 étapes bureau/mobile + 5 gabarits d'exercices) : 4 bloquants, 11 à corriger, 5 à discuter (20 constats). |
| 6 | Lois de Newton | `lois-de-newton` | `antigravity/relecture-lois-de-newton` | fait | 69 | Relecture à l'aveugle sur `ffa2053e` (40 étapes bureau/mobile + 7 gabarits d'exercices) : 5 bloquants, 9 à corriger, 5 à discuter (19 constats). |
| 7 | Évolution spontanée d'un système chimique | `evolution-spontanee` | `antigravity/relecture-evolution-spontanee` | fait | 70 | Relecture à l'aveugle sur `ffa2053e` (31 étapes bureau/mobile + 7 gabarits d'exercices) : 4 bloquants, 8 à corriger, 5 à discuter (17 constats). |
| 8 | Cinétique chimique | `cinetique` | `antigravity/relecture-cinetique` | fait | 71 | Relecture à l'aveugle sur `ffa2053e` (35 étapes bureau/mobile + 8 gabarits d'exercices) : 6 bloquants, 8 à corriger, 4 à discuter (18 constats). |
| 9 | Ondes mécaniques progressives | `ondes-progressives` | `antigravity/relecture-ondes-progressives` | fait | 72 | Relecture à l'aveugle sur `ffa2053e` (32 étapes bureau/mobile + 6 gabarits d'exercices) : 4 bloquants, 7 à corriger, 3 à discuter (14 constats). |
| 10 | Ondes mécaniques progressives périodiques | `ondes-periodiques` | `antigravity/relecture-ondes-periodiques` | fait | 73 | Relecture à l'aveugle sur `ffa2053e` (31 étapes bureau/mobile + 2 étapes SVT relues dans le code + 8 gabarits d'exercices) : 5 bloquants, 8 à corriger, 3 à discuter (16 constats). |
| 11 | Équations différentielles | `equations-differentielles` | `antigravity/relecture-equations-differentielles` | fait | 74 | Relecture à l'aveugle sur `ffa2053e` (35 étapes bureau/mobile + 6 gabarits d'exercices) : 5 bloquants, 6 à corriger, 3 à discuter (14 constats). |
| 12 | Fonction réciproque, Rolle et accroissements finis | `reciproque` | `antigravity/relecture-reciproque` | fait | 75 | Relecture à l'aveugle sur `ffa2053e` (40 étapes bureau/mobile + 10 gabarits d'exercices) : 5 bloquants, 9 à corriger, 4 à discuter (18 constats). |
| 13 | Génétique des populations | `genetique-populations` | `antigravity/relecture-genetique-populations` | fait | 91 | Relecture à l'aveugle sur `ab39db91` (33 étapes bureau/mobile + 5 gabarits d'exercices) : 4 bloquants, 9 à corriger, 5 à discuter (18 constats). |
| 14 | Ondes électromagnétiques et modulation d’amplitude | `modulation` | `antigravity/relecture-modulation` | fait | 92 | Relecture à l'aveugle sur `ab39db91` (46 étapes bureau/mobile + 7 gabarits d'exercices) : 4 bloquants, 9 à corriger, 5 à discuter (18 constats). |
| 15 | Circuit RLC en régime forcé | `rlc-force` | `antigravity/relecture-rlc-force` | fait | 93 | Relecture à l'aveugle sur `ab39db91` (36 étapes bureau/mobile + 8 gabarits d'exercices) : 3 bloquants, 6 à corriger, 4 à discuter (13 constats). |
| 16 | La fonction logarithme népérien : étude et limites | `ln-fonction` | `antigravity/relecture-ln-fonction` | fait | 94 | Relecture à l'aveugle sur `ab39db91` (46 étapes bureau/mobile + 8 gabarits d'exercices) : 5 bloquants, 19 à corriger, 5 à discuter (29 constats). |
| 17 | Propagation d’une onde lumineuse | `lumiere` | `antigravity/relecture-lumiere` | fait | 95 | Relecture à l'aveugle sur `ab39db91` (33 étapes bureau/mobile + 7 gabarits d'exercices) : 4 bloquants, 8 à corriger, 5 à discuter (17 constats). |
| 18 | L’information génétique : mitose, ADN, réplication | `mitose-adn` | `antigravity/relecture-mitose-adn` | fait | 96 | Relecture à l'aveugle sur `ab39db91` (44 étapes bureau/mobile + 9 gabarits d'exercices) : 6 bloquants, 13 à corriger, 5 à discuter (24 constats). |
| 19 | Nombres complexes : compléments SM | `complexes-4` | `antigravity/relecture-complexes-4` | fait | 97 | Relecture à l'aveugle sur `ab39db91` (34 étapes bureau/mobile + 5 gabarits d'exercices) : 5 bloquants, 7 à corriger, 5 à discuter (17 constats). |
| 20 | Le muscle strié squelettique | `muscle` | `antigravity/relecture-muscle` | fait | 98 | Relecture à l'aveugle sur `ab39db91` (45 étapes bureau/mobile + 7 gabarits d'exercices) : 6 bloquants, 14 à corriger, 5 à discuter (25 constats). |
| 21 | Respiration et fermentation | `respiration-fermentation` | `antigravity/relecture-respiration-fermentation` | fait | 99 | Relecture à l'aveugle sur `ab39db91` (38 étapes bureau/mobile + 5 gabarits d'exercices + 1 bloqué) : 4 bloquants, 13 à corriger, 5 à discuter (22 constats). |
| 22 | Le génie génétique | `genie-genetique` | `antigravity/relecture-genie-genetique` | fait | 100 | Relecture à l'aveugle sur `ab39db91` (36 étapes bureau/mobile + 8 gabarits d'exercices) : 3 bloquants, 7 à corriger, 5 à discuter (15 constats). |
| 23 | Primitives | `primitives` | `antigravity/relecture-primitives` | fait | 101 | Relecture à l'aveugle sur `ab39db91` (44 étapes bureau/mobile + 9 gabarits d'exercices ; 2 erreurs SVG `y1`/`y2: "NaN"`) : 2 bloquants, 7 à corriger, 5 à discuter (14 constats). |
| 24 | Circuit RLC série : oscillations libres | `rlc-libre` | `antigravity/relecture-rlc-libre` | fait | 102 | Relecture à l'aveugle sur `ab39db91` (35 étapes bureau/mobile + 7 gabarits d'exercices) : 1 bloquant, 6 à corriger, 4 à discuter (11 constats). |
| 25 | Génétique humaine | `genetique-humaine` | `antigravity/relecture-genetique-humaine` | fait | 103 | Relecture à l'aveugle sur `ab39db91` (41 étapes bureau/mobile + 6 gabarits d'exercices) : 1 bloquant, 6 à corriger, 4 à discuter (11 constats). |
| 26 | Acides et bases, état d’équilibre | `acides-bases` | `antigravity/relecture-acides-bases` | fait | 104 | Relecture à l'aveugle sur `ab39db91` (51 étapes bureau/mobile + 12 gabarits d'exercices) : 0 bloquant, 4 à corriger, 4 à discuter (8 constats). |
| 27 | Dosage acido-basique | `dosage` | `antigravity/relecture-dosage` | fait | 105 | Relecture à l'aveugle sur `ab39db91` (49 étapes bureau/mobile + 12 gabarits d'exercices) : 0 bloquant, 5 à corriger, 4 à discuter (9 constats). |
| 28 | Transformations non totales | `transformations-non-totales` | `antigravity/relecture-transformations-non-totales` | fait | 106 | Relecture à l'aveugle sur `ab39db91` (52 étapes bureau/mobile + 10 gabarits d'exercices) : 0 bloquant, 6 à corriger, 4 à discuter (10 constats). |
| 29 | Dipôle RC | `dipole-rc` | `antigravity/relecture-dipole-rc` | fait | 107 | Relecture à l'aveugle sur `ab39db91` (56 étapes bureau/mobile + 15 gabarits d'exercices + 3 exercices sur le document) : 1 bloquant, 5 à corriger, 4 à discuter (10 constats). |
| 30 | Dipôle RL | `dipole-rl` | `antigravity/relecture-dipole-rl` | fait | 108 | Relecture à l'aveugle sur `ab39db91` (51 étapes bureau/mobile + 15 gabarits d'exercices) : 1 bloquant, 6 à corriger, 4 à discuter (11 constats). |
| 31 | Décroissance radioactive | `radioactivite` | `antigravity/relecture-radioactivite` | fait | 109 | Relecture à l'aveugle sur `ab39db91` (59 étapes bureau/mobile + 12 gabarits d'exercices ; étapes 16–59 par script complémentaire) : 1 bloquant, 6 à corriger, 4 à discuter (11 constats). |
| 32 | Noyaux, masse et énergie | `noyaux` | `antigravity/relecture-noyaux` | fait | 110 | Relecture à l'aveugle sur `ab39db91` (54 étapes bureau/mobile + 14 gabarits d'exercices) : 1 bloquant, 4 à corriger, 4 à discuter (9 constats). |
| 33 | Expression de l’information génétique | `expression-genetique` | `antigravity/relecture-expression-genetique` | fait | 111 | Relecture à l'aveugle sur `ab39db91` (57 étapes bureau, 1–35 mobile + 11 gabarits d'exercices) : 5 bloquants, 12 à corriger, 6 à discuter (23 constats). |
| 34 | Méiose et fécondation | `meiose` | `antigravity/relecture-meiose` | fait | 112 | Relecture à l'aveugle sur `ab39db91` (52 étapes bureau/mobile, 23–52 par script complémentaire + 12 gabarits d'exercices) : 4 bloquants, 11 à corriger, 4 à discuter (19 constats). |
| 35 | Transmission des caractères héréditaires | `transmission` | `antigravity/relecture-transmission` | fait | 113 | Relecture à l'aveugle sur `ab39db91` (53 étapes bureau/mobile, 20–53 par script complémentaire + 14 gabarits d'exercices) : 4 bloquants, 12 à corriger, 7 à discuter (23 constats). |
| 36 | Suites numériques | `suites` | `antigravity/relecture-suites` | fait | 114 | Relecture à l'aveugle sur `ab39db91` (53 étapes bureau/mobile + 14 gabarits et 2 exercices sur le document) : 3 bloquants, 11 à corriger, 5 à discuter (19 constats). |
| 37 | Fonction logarithme | `logarithme` | `antigravity/relecture-logarithme` | fait | 115 | Relecture à l'aveugle sur `ab39db91` (62 étapes bureau/mobile + 16 gabarits d'exercices ; erreur d'exécution à la sortie de `e`) : 4 bloquants, 13 à corriger, 5 à discuter (22 constats). |
| 38 | Nombres complexes, première partie | `complexes` | `antigravity/relecture-complexes` | fait | 116 | Relecture à l'aveugle sur `ab39db91` (55 étapes bureau/mobile + 12 gabarits d'exercices) : 0 bloquant, 8 à corriger, 5 à discuter (13 constats). |
| 39 | Fonction exponentielle | `exponentielle` | `antigravity/relecture-exponentielle` | fait | 117 | Relecture à l'aveugle sur `ab39db91` (53 étapes bureau/mobile + 14 gabarits d'exercices ; erreur d'exécution mobile dans `CTL.{n,k,plie,xt}`) : 4 bloquants, 14 à corriger, 6 à discuter (24 constats). |
| 40 | Intégration par parties (pas encore dans la branche de travail : relis la tête de `lecon/integration-parties`, PR 88) | `integration-parties` | `antigravity/relecture-integration-parties`, créée depuis `origin/lecon/integration-parties` ; PR brouillon vers `lecon/integration-parties` | fait | 118 | Relecture à l'aveugle sur `2cc52421` (35 étapes bureau/mobile + 8 gabarits d'exercices) : 0 bloquant, 8 à corriger, 5 à discuter (13 constats). |
| 41 | Biométrie (SM-A) (pas encore dans la branche de travail : relis la tête de `lecon/biometrie`, PR 89) | `biometrie` | `antigravity/relecture-biometrie`, créée depuis `origin/lecon/biometrie` ; PR brouillon vers `lecon/biometrie` | fait | 119 | Relecture à l'aveugle sur `91c9c9e3` (33 étapes bureau/mobile + 7 gabarits d'exercices bureau/mobile) : 0 bloquant, 5 à corriger, 4 à discuter (9 constats). |
| 42 | Mouvement plan : le projectile (pas encore dans la branche de travail : relis la tête de `lecon/mouvement-plan`, PR 90) | `mouvement-plan` | `antigravity/relecture-mouvement-plan`, créée depuis `origin/lecon/mouvement-plan` ; PR brouillon vers `lecon/mouvement-plan` | fait | 120 | Relecture à l'aveugle sur `18a052ad` (33 étapes bureau/mobile + 7 gabarits d'exercices bureau/mobile ; 24 erreurs SVG `NaN` à la transition `tir` → `origine`) : 2 bloquants, 8 à corriger, 7 à discuter (17 constats). |

## Lot 10 — corriger d'après tes rapports du lot 9 (2026-12-20, conversation C) (flux [`corriger-lecon`](../../.agents/skills/corriger-lecon/SKILL.md), modèle : Claude)

Une ligne = une leçon déjà relue au lot 9, dont le rapport n'a encore été traité par personne. Crée la branche
indiquée depuis `claude/vibrant-fermi-v1lxj5` à jour ; lis le rapport sur sa branche
(`git show origin/antigravity/relecture-<route>:docs/revue-externe/rapports/neon-<route>.md`). Vérifie chaque
point dans le code avant de le corriger ; corrige tous les « bloquant » et « à corriger », à la cause ; laisse
les « à discuter » (ils attendent le propriétaire) en les recopiant dans la PR. Puis le balayage général du
flux. **Une citation d'un sujet du bac ne se reformule jamais pour faire taire un contrôle ; aucun plafond de
`web/scripts/` ne se relève.** Avant de pousser, lance aussi, depuis `web/` et sous `npx next dev`,
`node scripts/pilotes-fuites-ecran.mjs --pilote <route> --porte --base http://localhost:3001` (la CI le lance ; il a déjà fait tomber deux leçons). PR brouillon vers
`claude/vibrant-fermi-v1lxj5`, avec le tableau point par point du flux. Rien n'est fusionné par Antigravity.

| # | Leçon | Rapport (PR) | Branche | État | PR | Bilan |
|---|---|---|---|---|---|---|
| 1 | `muscle` | 98 | `antigravity/correction-muscle` | à faire | | |
| 2 | `mitose-adn` | 96 | `antigravity/correction-mitose-adn` | à faire | | |
| 3 | `ln-fonction` | 94 | `antigravity/correction-ln-fonction` | à faire | | |
| 4 | `lumiere` | 95 | `antigravity/correction-lumiere` | à faire | | |
| 5 | `complexes-4` | 97 | `antigravity/correction-complexes-4` | à faire | | |
| 6 | `modulation` | 92 | `antigravity/correction-modulation` | à faire | | |
| 7 | `rlc-force` | 93 | `antigravity/correction-rlc-force` | à faire | | |
| 8 | `genetique-populations` | 91 | `antigravity/correction-genetique-populations` | à faire | | |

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

## Lot 7 — vérifier les clés (rouvert le 2026-12-20, lignes 13 à 39, conversation B) (flux [`verifier-cles`](../../.agents/skills/verifier-cles/SKILL.md), modèle : Neon)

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
| 13 | primitives | `antigravity/cles-primitives` | à faire | | |
| 14 | genie-genetique | `antigravity/cles-genie-genetique` | à faire | | |
| 15 | respiration-fermentation | `antigravity/cles-respiration-fermentation` | à faire | | |
| 16 | muscle | `antigravity/cles-muscle` | à faire | | |
| 17 | mitose-adn | `antigravity/cles-mitose-adn` | à faire | | |
| 18 | rlc-libre | `antigravity/cles-rlc-libre` | à faire | | |
| 19 | genetique-humaine | `antigravity/cles-genetique-humaine` | à faire | | |
| 20 | acides-bases | `antigravity/cles-acides-bases` | à faire | | |
| 21 | dosage | `antigravity/cles-dosage` | à faire | | |
| 22 | cinetique | `antigravity/cles-cinetique` | à faire | | |
| 23 | ondes-progressives | `antigravity/cles-ondes-progressives` | à faire | | |
| 24 | ondes-periodiques | `antigravity/cles-ondes-periodiques` | à faire | | |
| 25 | lumiere | `antigravity/cles-lumiere` | à faire | | |
| 26 | rlc-force | `antigravity/cles-rlc-force` | à faire | | |
| 27 | modulation | `antigravity/cles-modulation` | à faire | | |
| 28 | limites | `antigravity/cles-limites` | à faire | | |
| 29 | derivation | `antigravity/cles-derivation` | à faire | | |
| 30 | tvi | `antigravity/cles-tvi` | à faire | | |
| 31 | reciproque | `antigravity/cles-reciproque` | à faire | | |
| 32 | ln-fonction | `antigravity/cles-ln-fonction` | à faire | | |
| 33 | equations-differentielles | `antigravity/cles-equations-differentielles` | à faire | | |
| 34 | complexes-2 | `antigravity/cles-complexes-2` | à faire | | |
| 35 | complexes-3 | `antigravity/cles-complexes-3` | à faire | | |
| 36 | complexes-4 | `antigravity/cles-complexes-4` | à faire | | |
| 37 | lois-de-newton | `antigravity/cles-lois-de-newton` | à faire | | |
| 38 | evolution-spontanee | `antigravity/cles-evolution-spontanee` | à faire | | |
| 39 | genetique-populations | `antigravity/cles-genetique-populations` | à faire | | |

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
