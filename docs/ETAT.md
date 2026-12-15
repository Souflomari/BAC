# État du projet

> **Une page, réécrite à chaque changement d'état** (règle 18). Dernière réécriture : 2026-12-04 ; dernière mise à jour : 15 décembre 2026.
> Point d'archive avant l'allègement : commit `d3810007` (tout ce qui a été supprimé s'y lit avec
> `git show d3810007:<chemin>`).

## Ce qui existe

- **L'application** (Next.js, `web/`) : 62 notions (14 maths, 25 PC, 12 philosophie, 11 SVT), 39
  épreuves réelles en mode examen, 17 scènes manipulables (2D et 3D), un modèle apprenant, 3
  explications vidéo. Design « Grille » (validé par le propriétaire le 2026-10-21).
- **Où elle vit** : tout le travail est sur la branche `claude/vibrant-fermi-v1lxj5` (PR #2 en
  brouillon). L'aperçu Vercel de la branche : https://bac-pink.vercel.app. `main` est la production
  et n'a pas reçu ce travail (voir « Production »).
- **La CI** : `.github/workflows/ci.yml` à chaque push (4 jobs parallèles, environ 15 min) ;
  `scenes.yml` seulement quand le code d'une scène change ; `hebdo.yml` chaque lundi pour les
  contrôles lents. Avant de pousser : `scripts/verif-commit.sh` (le job `source`, en local).

## La refonte (plan : [`docs/refonte/00-plan.md`](refonte/00-plan.md))

| Chantier | État |
|---|---|
| Design Grille | validé, appliqué au site |
| Format de leçon v3 | **validé par le propriétaire le 2026-11-23** ([ADR 0046](decisions/0046-format-v3-valide-et-lancement-sans-compte-d-abord.md)) sur trois pilotes, liés depuis l'accueil : `/pilote/logarithme` (maths), `/pilote/radioactivite` (physique), `/pilote/expression-genetique` (SVT), chacun avec sa page d'exercices générés (`…/exercices`). Retours du 2026-10-26 ([`refonte/04-retours-pilotes.md`](refonte/04-retours-pilotes.md)) ; v2 le 2026-10-26 sur le noyau commun ([ADR 0043](decisions/0043-noyau-des-pilotes.md)) ; audit de la v2 et **V3 le 2026-10-27** ([`refonte/05-audit-v2-plan-v3.md`](refonte/05-audit-v2-plan-v3.md), [ADR 0044](decisions/0044-exercices-generes-et-second-essai.md)) : maths 55 étapes et 14 exercices, physique 56 et 11, SVT 54 et 10 ; revue externe et améliorations du **2026-11-23** : maths 62 étapes et 16 exercices, physique 59 et 12, SVT 57 et 11, reprise après rechargement, règles du format vérifiées en CI ([`refonte/07-regles-du-format.md`](refonte/07-regles-du-format.md)). L'extension aux autres notions est ouverte, sous les règles du format. Pas de comptes pour l'instant : ils viendront juste avant le lancement. |
| Production des leçons v3 | **six leçons écrites par la chaîne** (plan, écriture, contrôles, relecture ; 2026-11-23 et 24), aucune liée depuis l'accueil ni montrée aux élèves : `/pilote/exponentielle`, `/pilote/suites` (maths), `/pilote/noyaux`, `/pilote/dipole-rc` (physique), `/pilote/meiose`, `/pilote/transmission` (SVT). Plans dans [`refonte/specs/`](refonte/specs/), journal de la série dans [`refonte/06-plan-lancement.md`](refonte/06-plan-lancement.md) §4 bis. Les six ont été relues par deux critiques (pédagogie, visuel) puis corrigées le 2026-11-24 (suites 53 étapes, méiose 52, exponentielle 53, noyaux 54, dipôle RC 56, transmission 53) ; chaque plan de `refonte/specs/` porte en tête une section 0 « La leçon livrée » (ordre réel des étapes ; le fichier de la leçon fait foi). Trois défauts communs aux neuf leçons corrigés dans le lecteur le 2026-11-24 : le calcul en plusieurs lignes se déroule avant que la question apparaisse ; un fondu au bas du panneau dit qu'il reste du texte, et le retour après une erreur s'arrête au-dessus de la barre ; au téléphone, le texte des scènes remonte à 11 px quand il ne touche rien. Les trois maquettes animées d'Antigravity (rapport 10, `/pilote/maquettes`) sont portées dans les leçons le 2026-11-24 : dipôle RC (circuit et courbes au même instant, curseur de temps après la réponse), méiose (chromosomes à deux chromatides, fuseau, plaque, deux orientations ; 12 étapes), suites (escalier en deux gestes, jauge de l'écart) ; Antigravity a rendu les règles du mouvement ([`refonte/09-regles-du-mouvement.md`](refonte/09-regles-du-mouvement.md)) et six maquettes de plus (rapport 11) ; portées le 2026-11-25 : noyaux (la balance des nucléons séparés et du noyau), radioactivité (le nucléon qui change et le saut sur le diagramme N, Z, pour β⁻ et β⁺), transmission (les gamètes qui se rejoignent dans l'échiquier, le bilan des phénotypes). Puis exponentielle (la fenêtre qui s'élargit pendant que eˣ écrase la droite), expression génétique (le cadre de lecture qui se décale, délétion et insertion) et logarithme (les deux arcs, + sur les pas et × sur les valeurs) : les neuf leçons ont leur scène animée. Antigravity a aussi rendu la vérification des faits (rapport 12), une revue des trois premières leçons portées (rapport 13 : six étapes où la scène donne la réponse avant la question, corrigées le 2026-11-25 avec les défauts de dessin relevés) et quatre maquettes de plus (rapport 14) : la décharge du dipôle RC (quatre étapes, le courant caché jusqu'à la réponse) et le crossing-over (quatre étapes, mêmes chromosomes que la division) sont portés le 2026-11-25, ainsi que le miroir ln/exp (exponentielle : curseur de pliage, triangle de pente qui se reflète, curseur de x sur la dérivée) et les gènes liés (transmission : scène `lies`, des quatre gamètes de F1 aux classes du test-cross et au pourcentage de recombinés). Le même dessin des chromosomes remplace l'ancien sur six étapes de la méiose et quatre de la transmission (restent sur l'ancien : caryotypes, fécondation, documents de bac, bilan). Quatre plans de leçons écrits le 2026-11-25 dans `refonte/specs/` pour la série suivante : dipôle RL, transformations non totales, nombres complexes (première partie), dosage acido-basique ; trois demandent une scène d'un type nouveau (plan complexe, solution et sa loupe, montage de dosage). Première leçon de cette série livrée le 2026-11-25 : `/pilote/dipole-rl` (51 étapes, 15 gabarits d'exercices, scènes adaptées du dipôle RC sans rien importer d'elle ; dix leçons au format v3). Ses points « à vérifier » ne sont pas affichés (Henry sans citation, pas de tension de claquage) ; ses animations n'ont été contrôlées que dans leur état final. La relecture pédagogique du même jour y relevait sept étapes où un titre, un sous-titre ou l'étape précédente donnait la réponse avant la question, et dix-sept points à corriger : tous sont repris le 2026-11-25 (section 0 du plan), sauf quatre points à discuter (forme cible de `ed-forme`, lecture de la pente au triangle, `sav-rappel`, bilan). Deuxième leçon de la série, première de chimie : `/pilote/transformations-non-totales` (51 étapes, 10 gabarits, scène nouvelle de la solution et sa loupe sur 100 molécules ; onze leçons au format v3), relue par le critique le même jour (neuf points bloquants, dont six réponses données avant la question et deux erreurs de chimie) puis reprise : 52 étapes, la loupe où un proton revient d'une autre molécule, une vignette pour le bocal dilué. Règle tirée de ces deux leçons pour la série : aucun contrôle automatique ne voit une réponse donnée par un titre de partie, un sous-titre de scène, l'étape précédente ou la forme des options ; chaque leçon passe donc par le critique pédagogique, puis par sa correction avec un balayage de toutes les questions, avant d'être dite livrée. Troisième leçon de la série : `/pilote/complexes` (nombres complexes, forme algébrique et équations ; 55 étapes, 12 gabarits, scène nouvelle du plan complexe ; douze leçons au format v3), écrite le 2026-11-25 avec ces règles dans le brief ; la relecture a encore relevé 8 points bloquants (trois réponses lisibles avant la question, trois gabarits d'exercices cassés sur certains tirages, « √−121 = 11i » enseigné puis compté faux au bilan, un fait d'histoire non vérifié), tous repris le même jour. Le contrôle des exercices ne voyait ni les options égales en valeur ni les énoncés mal formés : un tirage programmé (400 par gabarit) les détecte sur cette leçon, à généraliser aux autres. Plan écrit pour la leçon suivante de chimie : `refonte/specs/acides-bases.md` (état d'équilibre, acides et bases ; scène nouvelle de l'axe des pH). **Arrêt du 2026-11-25 au soir** : Claude s'arrête pour la semaine sur décision du propriétaire ; la suite passe par Antigravity et les outils Google, selon [`revue-externe/MANDAT-SEMAINE.md`](revue-externe/MANDAT-SEMAINE.md) (seconde relecture des trois leçons du jour, maquettes des trois scènes de chimie, vérification sourcée de quinze faits). Les trois relectures du critique sont rangées dans [`revue-externe/rapports/16-relectures-pedagogiques.md`](revue-externe/rapports/16-relectures-pedagogiques.md). Non fait à l'arrêt : la leçon acides et bases (plan prêt, écriture non commencée), la seconde relecture des trois leçons corrigées, la vérification des animations en mouvement réel. Quatrième leçon de la série livrée le 2026-11-26 (à relire par le flux `relire-lecon`) : `/pilote/dosage` (le dosage acido-basique ; 48 étapes, 12 gabarits d'exercices, scène nouvelle `dosage` ; treize leçons au format v3). Reste : une trentaine d'étapes où un texte de scène demeure sous 11 px au téléphone (tableaux et légendes serrés, à retoucher scène par scène), et le panneau qui dépasse l'écran après deux erreurs sur 22 à 27 étapes par leçon (signalé par le fondu). Avant de les montrer : les points « à vérifier » de chaque leçon, et pour les deux de SVT, la vérification des sujets transcrits dans [`sujets/svt/`](sujets/svt/). Reste 52 notions sur 62 à l'ancien format. |
| Plan jusqu'au lancement | [`refonte/06-plan-lancement.md`](refonte/06-plan-lancement.md) : ce qui reste (interface, pilotes, données, bloquants du lancement) et qui fait quoi. Données d'apprentissage : spécifiées dans [`design/APPRENTISSAGE-DONNEES.md`](design/APPRENTISSAGE-DONNEES.md) ; le modèle pur de suivi et de diagnostic est écrit et testé (`web/src/lib/apprentissage.ts`, 50 cas). Branché le 2026-11-24, sur l'appareil seulement : chaque réponse enregistre la version de la leçon, l'ordre et le nombre d'options, le temps mis, l'indice et la correction ouverte ; les neuf leçons sont cataloguées (`web/src/lib/apprentissage-catalogue/`, 364 questions, 122 gabarits, 91 conceptions erronées et 19 arêtes, relues une fois par un critique le soir même : fusions, libellés reformulés, étiquettes trop affirmatives retirées, libellés d'exercices scindés quand ils couvraient plusieurs erreurs) ; la page `/ou-j-en-suis` dit la prochaine chose à faire, ce qui est compris, fragile ou à voir par capacité officielle, et les erreurs repérées (non liée depuis l'accueil ; un lien discret dans la barre des leçons pilotes). Le propriétaire a précisé le 2026-11-25 que ces données servent d'abord à l'équipe (analyser, mesurer) ; la page élève reste, comme simple repère de là où il en est, et la vue d'analyse pour l'équipe reste à faire, avec le serveur. Les libellés officiels sont rendus lisibles à l'affichage (`web/src/lib/libelle-lisible.ts` : majuscules accentuées, une seule graphie, indices, listes), sur cette page et sur les pages d'exercices ; le référentiel reste mot pour mot. Reste : l'envoi au serveur avec les comptes ; le calage des paramètres sur de vraies réponses. Le propriétaire a confirmé (2026-11-24) que les comptes ouvriront avant le lancement : le modèle est conçu pour tourner aussi au serveur. |
| Bible du bac ([`docs/bible/`](bible/README.md)) | brouillon v0 complet : stratégie d'examen, maths (19 fiches), physique (19), chimie (11, relue une deuxième fois le 2026-10-22), SVT (26). Version lisible : https://claude.ai/artifact/G2iDVCxMC4mfeEYQ9hCZtk |
| Référentiel officiel 2025 ([`docs/referentiel/`](referentiel/README.md)) | les 8 cadres faits : maths (73 + 61 capacités), PC (277 + 290 + 201), SVT (94 + 89 + 22) ; règles communes dans `examen.yaml`. L'ancien `docs/cadre/` est supprimé (la proposition de philosophie et le PDF du cadre PC ont été déplacés dans le référentiel). Reste : générer la liste de `web/src/lib/curriculum.ts` depuis ce référentiel, après relecture du propriétaire. |
| Allègement du cadre de travail | fait le 2026-10-22 ([ADR 0042](decisions/0042-allegement.md)) |
| Vérificateur puis générateur d'exercices | à faire, après le format (règles 15 à 17) |

## Production

`main` = production. La fusion de la PR #2 serait un déploiement **et** apporterait quatre
migrations (`backend/supabase/migrations/048` à `051`) que la production n'a jamais reçues. Avant :
la vérification supervisée de la synchronisation (règle 7, `docs/pipeline/production-sync-session.md`),
`scripts/branch-test.ps1` vert contre staging, et la décision du propriétaire.

## Le cap jusqu'au lancement (décidé le 2026-11-25)

Lancement fin décembre sur le **premier semestre** seulement (ce que les classes ont vu, plus deux à
trois semaines d'avance), le reste s'ajoutant pendant l'année : [ADR 0047](decisions/0047-lancement-decembre-premier-semestre.md).
Maths et physique-chimie pour SM, PC et SVT ; SVT pour SVT et SM ; sciences de l'ingénieur, philosophie
et anglais après. Les leçons d'abord, puis les exercices (à refaire, plus visuels) ; examens tels quels ;
collecte anonyme branchée avant le lancement. Antigravity écrit les leçons à partir des plans, avec les
règles de [`AGENTS.md`](../AGENTS.md) et les flux de `.agents/skills/` ; rien n'entre sans relecture
critique.

**Reprise du 2026-11-30.**

- **La carte du premier semestre** est écrite et sourcée : [`refonte/10-premier-semestre.md`](refonte/10-premier-semestre.md).
  Le découpage en semestres n'est officiel que pour la SVT ; sept points restent sans source et attendent
  un enseignant. La file d'Antigravity ([`revue-externe/FILE-ANTIGRAVITY.md`](revue-externe/FILE-ANTIGRAVITY.md))
  est refaite d'après cette carte.
- **Deux leçons écrites par Antigravity.** Le **dosage** (PR 20) est **fusionné le 2026-12-04** : 49 étapes,
  12 gabarits ; relu ([rapport 20](revue-externe/rapports/20-relecture-dosage.md), 14 points bloquants),
  corrigé, vérifié ([rapport 22](revue-externe/rapports/22-verification-dosage.md)), puis une seconde passe
  (16 points, trois réponses lisibles avant la question, animations regardées en mouvement). Treizième
  leçon au format v3 ; elle n'est liée depuis aucune page. Non vérifié : thème sombre à 1280 px, thème
  clair au téléphone, la reprise n'a pas été relue par un tiers. **Acides et bases** (PR 19, 51 étapes, 12 gabarits) est
  **fusionnée le 2026-12-05**, quatorzième leçon au format v3 : relue
  ([rapport 21](revue-externe/rapports/21-relecture-acides-bases.md), 9 points bloquants), corrigée deux fois,
  vérifiée ([rapport 26](revue-externe/rapports/26-verification-acides-bases.md)), puis relue par trois
  lecteurs à question unique ([rapport 27](revue-externe/rapports/27-relectures-specialisees-acides-bases.md)),
  qui y ont encore trouvé quatre points bloquants : trois dans les exercices (une tolérance qui refusait la
  méthode de la leçon dans deux exercices, un seuil contraire à la leçon, une tolérance qui acceptait τ = 1)
  et une marque « pK_A = 4,8 » restée à l'écran une fraction de seconde à l'entrée d'une étape. Tous corrigés,
  preuves par comptage sur 1 000 tirages et par un film image par image. Non vérifié : thème sombre à 1280 px,
  thème clair au téléphone, une partie des captures des étapes changées à la dernière passe.
  **Circuit RLC libre** (PR 23, 35 étapes, 7 gabarits) est **fusionnée le 2026-12-05**, quinzième leçon au
  format v3, la première écrite de bout en bout par la chaîne dans sa propre séance : relue dans le navigateur
  ([rapport 24](revue-externe/rapports/24-relecture-rlc-libre.md)), puis par les deux lecteurs à question
  unique, corrigée, vérifiée sur le diff et reprise
  ([rapport 28](revue-externe/rapports/28-relectures-specialisees-rlc-libre.md)). Les lecteurs y ont trouvé
  quatre défauts bloquants, tous dans les exercices (un énoncé contradictoire, un schéma « faux » identique
  au bon, une question sans sa donnée, un énoncé en TeX brut) ; deux défauts de plus, visibles seulement à
  l'écran d'un téléphone, ont été trouvés aux captures avant la fusion (schémas illisibles à 390 px, figure
  placée avant la mauvaise question). Non vérifié : thème sombre, exercices 3, 4 et 6 dans le navigateur.
  **Génétique humaine** (PR 24, 41 étapes, 6 gabarits ; SVT et SM-A) est **fusionnée le 2026-12-06**,
  seizième leçon au format v3, écrite elle aussi par la chaîne dans sa propre séance : relue dans le
  navigateur ([rapport 25](revue-externe/rapports/25-relecture-genetique-humaine.md)), puis par les deux
  lecteurs à question unique (6 points bloquants : cinq retours ou clés d'exercices faux pour l'hérédité liée
  à l'X, une règle fausse au bilan ; 31 autres points), corrigée, vérifiée sur le diff et reprise
  ([rapport 29](revue-externe/rapports/29-relectures-specialisees-genetique-humaine.md)). Trois défauts de
  plus vus aux captures des exercices à 390 px et corrigés avant la pousse (noms des individus de l'arbre à
  7 px, mention « barème indicatif » sans barème, une phrase de correction ambiguë). Non vérifié : thème
  sombre, animations en mouvement après la dernière reprise.
- **Ce que les relectures ont mesuré** : une leçon sort avec 6 à 14 points bloquants quel que soit
  l'auteur ; une correction en retire la plupart et en laisse une quinzaine de petits. Chaque leçon passe
  donc par deux passes de correction.
- **Un contrôle nouveau, `web/scripts/pilotes-fuites.mjs`**, en CI et dans la batterie locale : il repère
  la bonne réponse reconnaissable à sa forme (seule chiffrée, la plus longue, seule justifiée, leurre qui
  dit son erreur) ou déjà écrite dans le texte de l'étape ou de la précédente. Plafond par leçon dans
  `pilotes-fuites.plafonds.json`, qui ne peut que baisser ; une leçon nouvelle part de zéro. Il ne voit
  pas ce que dessinent les scènes : la relecture dans le navigateur reste nécessaire.
- **Les 47 signalements du contrôle des fuites sont triés** : 38 corrigés, 9 restants qui sont des données
  d'énoncé (noms de nucléides, valeurs du sujet, deux citations du bac 2022 gardées mot pour mot).
- **Seconde relecture des trois leçons du 25 novembre** (dipôle RL, transformations non totales, nombres
  complexes), dans le navigateur, animations filmées image par image :
  [rapport 23](revue-externe/rapports/23-secondes-relectures.md). Les 24 points bloquants des premières
  relectures étaient corrigés, sauf deux à moitié ; 11 nouveaux, dont cinq visibles seulement en mouvement
  ou à la révélation (courant qui tombe à zéro puis remonte, tableau qui perd ses cases, « undefined »
  dans une scène). Les 11 et les 33 points « à corriger » sont repris le jour même ; cette reprise n'a pas
  été relue par un tiers. Règle ajoutée à la série : une relecture regarde les animations en mouvement.
  Non vérifié sur ces trois leçons : thème sombre, mauvaises réponses et second essai, animations au
  téléphone, points « à discuter » du rapport.
- **Dans le lecteur commun** : le libellé d'une question contenant un indice ou une italique ne s'étale
  plus en morceaux. Le titre de leçon ne passe pas à la ligne au téléphone (feuille partagée) : corrigé
  pour les nombres complexes seulement.
- **Exercices « sur le document »** ([ADR 0048](decisions/0048-exercices-sur-le-document.md), direction
  validée par le propriétaire le 2026-12-02 sur maquette) : l'élève travaille la figure, elle reste sous ses
  yeux, la correction s'y dessine. Maquettes sur `/pilote/maquettes/exercices` : dipôle RC (lire τ, brancher
  l'oscilloscope, type bac), suites (construire l'escalier, type bac), génétique (échiquier, type bac sur un
  test-cross). Bibliothèque partagée dans `web/src/components/pilote/exercices-document/`. Branchés sur les
  pages d'exercices du dipôle RC et des suites ; la génétique reste en maquette. Les exercices générés
  restent la base. Non vérifié : le doigt sur un vrai téléphone.
- **Audit et chaîne v2 (2026-12-03)** : [audit du processus](audits/2026-12-03-audit-processus.md), puis
  [ADR 0049](decisions/0049-chaine-v2-modeles-ouverture.md). Le périmètre du lancement fait 39 leçons, 12
  sont en ligne ; ouverture discrète visée vers le 20 décembre sur 17. Nouveaux : deux skills du métier,
  trois agents (relecteur dans le navigateur, correcteur, candidat aveugle), deux chaînes enregistrées
  (critique croisée d'un plan ; écrire, mesurer, relire, corriger, vérifier une leçon), un garde sur
  `git push`. **Le chemin critique reste la séance de production, qui attend le propriétaire.**
- **Neon dans Antigravity** (abonnement du propriétaire) a deux rôles, chacun avec sa file dans
  [`revue-externe/FILE-ANTIGRAVITY.md`](revue-externe/FILE-ANTIGRAVITY.md) : auteur des premières versions
  (lot 6, dix notions, flux `lecon-complete` ; la finition se fait ici) et **second regard sur les bonnes
  réponses** (lot 7, douze leçons en ligne, flux `verifier-cles` : il résout chaque question sans notre clé
  à partir d'un questionnaire exporté par `web/scripts/questionnaire.mjs`, un script compare, il tranche
  les désaccords). Aucun des deux lots n'a encore tourné. Les outils d'appel à Gemini par API
  (`web/scripts/gemini*.mjs`) sont en réserve : sur l'offre gratuite, les modèles forts ne répondent pas.
- **Deux leçons à écrire par la chaîne** (plans approuvés le 2026-12-03) : circuit RLC libre et génétique humaine.
  Leurs plans ([`refonte/specs/rlc-libre.md`](refonte/specs/rlc-libre.md),
  [`refonte/specs/genetique-humaine.md`](refonte/specs/genetique-humaine.md)) donnent, question par
  question, ce que l'élève voit avant de répondre ; la critique croisée y a relevé 11 et 6 points bloquants,
  traités avant l'écriture. C'est le premier essai mesuré de la chaîne v2.
- **La chaîne est décrite en une page** (2026-12-04) : [`PIPELINE.md`](PIPELINE.md), décisions dans
  l'[ADR 0050](decisions/0050-postes-de-la-chaine-credits-outils-google.md). Les crédits mensuels de l'API
  paient le travail de masse (solveur indépendant sur captures, lecture citée des PDF officiels) et non les
  agents de Claude Code ; Antigravity se pilote par sa file, et peut se lancer sans présence par `agy -p`
  ou par une automatisation ; NotebookLM est le second lecteur des sources, côté propriétaire
  ([carnets et liens](revue-externe/NOTEBOOKLM.md)). Rien de cela n'a encore tourné une fois.
- **Audit de la chaîne contre l'état de l'art** (2026-12-04) : [le rapport](audits/2026-12-04-audit-chaine-sota.md).
  Faits le jour même : quatre garde-fous par code (attribution des commits, pousse pendant la CI, plafonds
  qui ne remontent pas, règles de séance rechargées à chaque ouverture) ; les sept flux d'Antigravity
  passés en skills (`.agents/skills/`) ; un lanceur de Neon pour le poste du propriétaire
  (`scripts/neon.ps1`, `scripts/neon.sh`), la file étant la télécommande (ligne « Lot courant »).
  **Le trou qui reste : nos juges ne sont pas mesurés.** Premier travail de la prochaine nuit : le jeu
  d'étalonnage (défauts connus sur commits connus), puis la mesure de notre relecteur et de Neon dessus.
  Non vérifié : le lanceur sur le poste, le hook de début de séance, les séances filles.
- **Outillage de relecture fusionné** (2026-12-04) : `pilotes-captures.mjs` (paquet de captures avant et
  après chaque question, bandes d'images des animations), `pilotes-fuites-ecran.mjs` (réponse écrite à
  l'écran hors des options, en CI avec plafonds) et `exercices-document-balayage.mjs`. Étalonnage honnête :
  le contrôle à l'écran n'a retrouvé aucune des sept fuites connues ; il a signalé deux vrais défauts en
  ligne, à corriger (radioactivité `v-demivie`, dipôle RL `q2`). Les deux chaînes `lecon` et `plan-lecon`
  sont commitées dans `.claude/workflows/`.
- **Nos juges sont mesurés** (nuit du 4 au 5 décembre ; [jeu d'étalonnage](revue-externe/etalon/README.md),
  neuf cas tirés de nos rapports). Une passe du relecteur dans le navigateur retrouve **la moitié des
  défauts bloquants connus** (30 sur 60) : bien l'écran et la forme, mal la science (4 sur 17), presque pas
  les exercices (1 sur 20). Avec deux lecteurs spécialisés de plus (science et calculs ; exercices), 75 %
  sur les deux cas essayés. Ils entrent dans la chaîne `lecon` ; le candidat aveugle en sort (il signalait
  104 questions sur 109). La file d'Antigravity commence par le lot 8 : les mêmes cas, pour mesurer Neon.
- **Nuit du 4 au 5 décembre : où en est le travail** (à reprendre tel quel si la conversation est résumée).
  (1) **Fusionnées** : les corrections de quatre leçons en ligne (transformations non totales, dosage,
  dipôle RL, complexes) après lecture par les deux lecteurs spécialisés (96 constats dont 4 bloquants),
  correction, vérification du diff par un lecteur neuf (6 bloquants et 17 points de plus, dont trois créés
  par la première correction : dans le dipôle RL, deux lectures graphiques sans grille et un énoncé au
  voltmètre physiquement faux) et reprise. Regardé avant fusion : le diff, les étapes changées à 390 px, les exercices 3, 8 et 14 du
  dipôle RL ; un défaut vu à la capture et corrigé à la main (le titre de l'exercice 3 donnait la réponse
  de sa question c). (2) **Circuit RLC libre et génétique humaine : fusionnées** (voir plus haut) ; les PR 23 et 24 sont à
  fermer par le propriétaire (leur contenu est entré en un commit chacune, elles ne se ferment pas seules).
  (3) **Les neuf autres leçons en ligne sont passées par la même chaîne le 6 décembre**, trois
  à la fois : deux lecteurs à question unique, correction, vérification du diff, reprise, sur les branches
  locales `lentilles/<leçon>` puis `reprise/<leçon>`. Le lecteur des exercices regarde aussi les captures à
  390 px de chaque exercice (`web/scripts/pilotes-exercices-captures.mjs`, écrit le 6 décembre : il mesure le
  plus petit texte d'une figure, les débordements, le texte non rendu).
  **Physique (radioactivité, noyaux, dipôle RC) : fusionnée le 6 décembre**
  ([rapport 30](revue-externe/rapports/30-relectures-specialisees-radioactivite-noyaux-dipole-rc.md)) :
  119 constats dont 13 bloquants, 101 corrigés ; le lecteur neuf en a trouvé 20 de plus sur les diffs (4
  bloquants, dont `proche()` qui acceptait 0 pour toute réponse en kilogrammes ou en joules : corrigé pour
  toutes les leçons) ; cinq défauts de plus vus aux captures et corrigés à la main avant la fusion, dont un
  créé par la reprise (une question redonnait la demi-vie que la précédente faisait lire). Les étiquettes
  des figures font au moins 11 px au téléphone dans ces trois leçons.
  **Mathématiques (logarithme, exponentielle, suites) : fusionnées le 6 décembre**
  ([rapport 32](revue-externe/rapports/32-relectures-specialisees-logarithme-exponentielle-suites.md) ; les
  constats des lecteurs seuls restent dans le
  [rapport 31](revue-externe/rapports/31-relectures-specialisees-logarithme-exponentielle-suites-constats.md)) :
  96 constats à corriger dont 9 bloquants (7 dans les suites) ; le lecteur neuf en a trouvé 24 de plus sur les
  diffs (2 bloquants, dans l'exponentielle) ; un défaut de plus vu aux captures et corrigé à la main (suites,
  étape `continuite` : une formule plus large que l'écran). Les trois questions où 0 était accepté pour une
  réponse non nulle (exponentielle, exercice 3 ; suites, exercices 1 et 14) sont corrigées.
  Le propriétaire avait demandé l'arrêt le 6 décembre vers 17 h 25 UTC, puis rendu la nuit vers 19 h 30
  (« je commence à 7 h, l'usage doit être libre »). **Une campagne interrompue ne se reprend pas par
  `resumeFromRunId`** : le cache est positionnel et l'ordre des appels en parallèle n'est pas stable, un
  lecteur déjà fini a été relancé (coupé au bout d'une minute). Elle se reprend par un script à part, nourri
  des résultats enregistrés (`maths-suite`, dans les scripts de la séance) ; aucune lecture n'a été refaite.
  **SVT (expression génétique, méiose, transmission) : fusionnée le 6 décembre**
  ([rapport 33](revue-externe/rapports/33-relectures-specialisees-expression-genetique-meiose-transmission.md)) :
  76 constats à corriger dont 15 bloquants (9 dans la transmission) ; le lecteur neuf en a trouvé 16 de plus
  sur les diffs (2 bloquants) ; deux citations de corrigés officiels remises mot pour mot, comparées à la
  transcription du dépôt ; deux défauts de plus vus aux captures et corrigés à la main, dont un commun (la page
  d'exercices de méiose et de transmission défilait de côté au téléphone : titre trop long pour l'en-tête).
  Les étiquettes de l'exercice 11 d'expression génétique ne font plus 8 px. Reste, signalé et non traité :
  expression génétique, exercice 5 (une séquence d'ARNm qui se coupe au milieu d'un codon au téléphone) ;
  méiose, deux points « à discuter » du lecteur du diff (rapport 33).
  **Fait pour toutes les leçons le 6 décembre, au téléphone (390 px) :** (a) dans les exercices, la
  ponctuation qui touche une formule ne passe plus seule à la ligne (`rendre()` la colle au bloc voisin ;
  tests `web/scripts/test-texte-exercices.mjs`) ; (b) dans les leçons, 33 formules détachées de neuf leçons
  dépassaient l'écran et ne se lisaient qu'en défilant de côté, sans que rien le montre : le lecteur commun
  réduit maintenant une formule jusqu'à ce qu'elle tienne (jamais sous la taille du texte), 19 formules trop
  longues sont coupées en deux ou trois lignes, et `pilotes-parcours` refuse désormais une formule plus
  large que le panneau (consigne dans le skill `lecon-pilote`) ; (c) la page d'exercices ne défile plus de côté
  quand le titre de la leçon est long, et `pilotes-exercices-captures` mesure la largeur de la page entière ;
  (d) le thème sombre : `pilotes-parcours --sombre` passe sur les seize leçons à 390 px, les exercices de six
  leçons passent la mesure, quatre écrans regardés, rien à corriger ; (e) les exercices à 1280 px : les seize
  leçons passent la mesure, trois écrans regardés, rien à corriger. **Et pour les fiches d'apprentissage :**
  `gen.mjs` arrête la génération quand un libellé changerait d'étiquette sous une table du spec lue par
  position (deux bloquants du jour avaient cette cause).
  (4) **L'usage** : la part hebdomadaire a été épuisée le 5 décembre vers 10 h 20 UTC (aucun crédit payant
  dépensé) ; la séance est restée figée jusqu'au message du propriétaire le 6 décembre. Une fenêtre de cinq
  heures tient environ trois leçons de cette chaîne (lot physique : 2,9 millions de jetons pour les agents,
  deux heures ; fin du lot des mathématiques : 1,1 million, une heure vingt-cinq ; lot de SVT : 2,4 millions, une
  heure quarante). Le 6 décembre au soir, le propriétaire a rendu la nuit à condition que l'usage soit libre à
  7 h de Paris : la séance s'arrête avant 2 h 15 UTC et ne programme rien après.
  **Où part l'usage (mesuré sur la nuit du 6 au 7 décembre, en équivalent du tarif de l'API, faute de détail de
  l'abonnement)** : environ un tiers pour la séance principale, deux tiers pour les agents. La séance principale
  a fait 267 appels ; chacun relit tout son contexte (de 130 000 à 630 000 jetons, 107 millions de jetons relus
  dans la nuit) : c'est la relecture du contexte qui coûte, pas le modèle (la lecture du cache a le même prix
  sur Fable et sur Opus). Les leçons ne tournent pas sur Fable : les lecteurs, critiques et concepteurs sont sur
  Opus, l'auteur et le correcteur sur Sonnet, le candidat aveugle sur Haiku (`.claude/agents/`, ADR 0049).
  **Proposé au propriétaire le 7 décembre, pas encore décidé** : (a) reprendre dans une séance neuve à chaque
  bloc de travail, avec ce fichier comme passage de main ; (b) dépenser les crédits de l'API avant le 9 décembre
  sur le solveur indépendant et la lecture citée des PDF officiels, par lots ; (c) faire écrire les premières
  versions des cinq leçons par Neon ; (d) mesurer un lecteur moins cher sur le jeu d'étalonnage avant de changer
  un seul poste. La clé de l'API a été collée dans la conversation le 7 décembre : elle est à révoquer et à
  recréer ; la nouvelle se saisit dans les réglages de l'environnement, variable `BAC_CLE_API`.
  (5) **Cinq plans de leçons écrits dans la nuit du 6 au 7 décembre**, chacun par le concepteur de notions,
  puis critiqué par deux lecteurs (pédagogie, fidélité au bac) et révisé ; les décisions que chaque plan
  laissait ouvertes sont tranchées dans son §10 par la séance principale, sous la délégation du propriétaire
  (qui peut les reprendre avant l'écriture). Dans `docs/refonte/specs/` : **lois de Newton** (40 étapes, 8 points
  bloquants à la critique) ; **évolution spontanée** (31 étapes, 4) ; **nombres complexes, deuxième partie**
  (38 étapes, 4) ; **limites et continuité en un point** (33 étapes, 4) ; **cinétique** (35 étapes, 5). Les
  citations de sujets ont été comparées aux transcriptions de `docs/sujets/` (les mots s'y retrouvent ; les
  formules sont recomposées). Deux chapitres ne tenaient pas en une leçon : la continuité sur un intervalle
  (`tvi`) et la suite des complexes (`complexes-3`) ont leur ligne dans la file, plans à écrire. La file
  d'Antigravity dit pour chaque ligne que le plan existe. Non fait : aucune leçon n'est écrite ; les plans
  citent quatre sujets encore rangés dans `docs/sujets/_incoming/` (PC 2011 R, 2017 N, 2022 R, 2024 R), à
  reporter dans `docs/sujets/pc/` avant la mise en ligne ; chaque plan garde sa liste « à vérifier » (§9.3).
  (6) **La CI** : le job `rendu` tournait entre 22 et 25 minutes pour une limite de 25 ; il a été coupé une
  fois par cette limite le 7 décembre (toutes ses étapes vertes jusque-là). La limite est à 40 minutes. Avec
  seize leçons, parcourir chacune de bout en bout prend près de neuf minutes : à la vingtième, ce job sera à
  couper en deux.
  (7) **Nuit du 7 au 8 décembre : deux leçons de plus et le solveur indépendant, entrés dans la branche de
  travail.** Trois séances filles lancées le 7 décembre à 17 h 52 UTC ont rendu leurs PR brouillons (25, 26, 27)
  avant 2 h UTC ; la séance principale les a reprises chacune en un commit, puis relues.
  **Limites et continuité en un point** (`/pilote/limites`, 33 étapes, huit exercices, rapport 35) et **nombres
  complexes, deuxième partie** (`/pilote/complexes-2`, 38 étapes, sept exercices, rapport 36) : tous les
  contrôles passent sur les deux (parcours à 390 px et en sombre, fuites, fuites à l'écran, règles, exercices,
  catalogue) ; les 71 écrans d’étape et les corrections d'exercices ont été regardés à 390 px par la séance
  principale, les calculs vus refaits. Limites se lit bien. Complexes 2 était juste, mais sa scène du plan avait
  des étiquettes qui se chevauchaient au téléphone et son écran de bilan une ligne coupée : neuf défauts
  d'affichage relevés, corrigés par un correcteur, puis revus sur de nouvelles captures (il reste de petites
  collisions sans gravité : « π − θ » à l'étape « Miroir et demi-tour », une graduation près de « M′ » aux
  étapes 11 et 12). La chaîne `lecon` contient déjà les trois lecteurs (écran,
  science, exercices) : la chaîne `relectures` n'a pas été relancée par-dessus.
  **Le solveur indépendant** ([`web/scripts/solveur-api.mjs`](../web/scripts/solveur-api.mjs),
  [rapport 34](revue-externe/rapports/34-solveur-independant.md)) : un modèle qui ne connaît pas nos clés a
  résolu 2 440 questions des seize leçons d'alors (quatre tirages par gabarit), puis les 208 des deux nouvelles :
  trois désaccords en tout, aucun sur limites ni complexes 2, **aucune clé fausse**. Tranchés : (a) méiose,
  cellule en prophase I : les tétrades étaient rangées en colonne sur l'axe de la cellule, là où la métaphase I
  trace sa plaque ; elles sont maintenant décalées (leçon et exercices) ; (b) RLC libre, étape « rappel » : la
  question nomme « l'énergie magnétique E_m de la bobine ». Dix questions jugées ambiguës par le solveur ont
  été reprises par un correcteur dans huit leçons (forme attendue d'une fraction ou d'un taux, orientation dite
  en mots quand il n'y a pas de figure, décharge de `rc-regimes`, tension de la bobine entière dans
  `rl-rupture`) ; deux de ses reprises ont été corrigées à la relecture du diff (la convention récepteur dite à
  l'envers ; le mot « restante » du sujet 2024 retiré à tort). **Six tirages de plus par gabarit**
  (graines 5 à 10, 3 110 questions d'exercice sur les dix-huit leçons) : cinq désaccords, dont deux vrais
  défauts que quatre tirages n'avaient pas montrés, corrigés : (c) transmission, gabarit `notation` : l'énoncé
  ne disait pas le phénotype de F₁, donc pas quels allèles dominent ; (d) dipôle RC, `rc-mesure` : la tolérance
  refusait une lecture juste à 0,1 division près. Les trois autres sans changement (une figure de méiose lue
  sans les styles de la page ; « Arg-Ala-stop », qui est le piège voulu). Dépense réelle de la nuit sur le
  crédit de l'API : 14,29 $ (7,38 + 0,58 + 6,33), sur les 100 $ qui expirent le 9 décembre.
  **Trouvé en regardant, et corrigé pour les dix-huit leçons** : (a) une formule de correction plus large que son
  bloc voyait sa fin cachée à 390 px sans qu'aucun contrôle le dise (75 cas sur trois tirages par exercice, dix
  leçons). La page des exercices réduit maintenant la formule pour qu'elle tienne, et la plie aux signes de
  relation si elle ne tiendrait que sous le corps plancher ; `pilotes-exercices-captures` mesure ce défaut :
  zéro sur les dix-huit leçons. (b) Sous « réduire les animations », la règle globale donne 0,01 ms à toute
  transition : une mesure prise juste après un changement de style lisait l'état d'avant. Plus aucune
  transition dans une formule (exercices et lecteur des leçons). (c) `brut()`, qui prépare le questionnaire lu
  par Neon, coupait les inéquations (« a < b … x > 2 ») : corrigé.
  **Non fait** : Neon n'a rien rendu (aucune branche `antigravity/` nouvelle : le lanceur n'a pas tourné sur le
  poste du propriétaire) ; les quatre sujets rangés dans `docs/sujets/_incoming/` ne sont pas reportés ; `pilotes-captures`
  ne franchit toujours pas radioactivité (étape 15), méiose ni transmission, si bien que 92 questions d'étape de
  ces leçons ont été posées au solveur sans capture ; les deux leçons de la nuit n'ont été lues par aucun humain.
  **L'usage** : la limite hebdomadaire est restée en alerte toute la nuit (remise à zéro le 12 décembre à
  20 h UTC) ; deux agents correcteurs seulement ont été lancés par la séance principale.
  (8) **8 décembre, le crédit de l'API qui expire le 9 : deux leçons de plus, entrées dans la branche de
  travail** ([ADR 0051](decisions/0051-une-lecon-payee-par-le-credit-de-l-api.md), décidé par le propriétaire).
  Le lanceur `scripts/lecon-par-credit-api.sh` fait tourner la chaîne `lecon` par le SDK d'agents, la clé passée
  au seul processus, en mode de permission « auto », sous plafond de dépense. **Évolution spontanée**
  (`/pilote/evolution-spontanee`, 31 étapes, sept exercices, rapport 37) et **la cinétique chimique**
  (`/pilote/cinetique`, 35 étapes, huit exercices, rapport 38, PR 28). La séance principale a repassé tous les
  contrôles sur le build de la branche de travail (verts), regardé les 66 écrans d'étape à 390 px, et fait
  passer le solveur indépendant : 103 et 112 questions, aucun désaccord. Évolution spontanée a une dérogation
  motivée aux fuites à l'écran (trois données de la question, plafond 3). Défauts restants, tous au rapport :
  quelques notations et corrections d'exercices (37), un leurre de bac-2a apparié à l'énoncé, le tableau de
  l'exercice 2 au téléphone, une image fantôme de tangente (38). Le second tour de correction d'évolution
  spontanée n'a pas été revu par un relecteur neuf. **Coût sur le crédit** : cinétique 34,28 $ (annoncé par le
  processus) ; évolution spontanée 8,58 $ pour la reprise, plus le premier passage, coupé sans total (estimé de
  15 à 25 $) ; essais et solveur du jour, environ 2,50 $. Selon la console (le propriétaire, le 8 décembre au
  soir) : **81,25 $ ont été pris sur le crédit qui expire le 9 décembre** ; il en
  restait environ 19 $ à employer le jour même. Le propriétaire a ensuite ouvert le crédit du 6 janvier pour une leçon de plus. **Finitions** des deux leçons
  (3,44 $, défauts restants des rapports 37 et 38 corrigés, revues et fusionnées le 8 au soir). **Lois de Newton**
  (`/pilote/lois-de-newton`, 40 étapes, sept exercices, première leçon de mécanique, scène nouvelle `mobile`,
  rapport 39, PR 29, 40,12 $), entrée le 9 décembre au matin : contrôles verts sur le build de la branche de
  travail, les 40 écrans regardés à 390 px et les calculs refaits, solveur indépendant 138 accords sur 138 (0,34 $).
  Défauts restants au rapport 39 (étiquettes serrées à 390 px : horaire-x, livre, frein, horizontal ; texte de
  scène à 10,9 px aux étapes 8 et 9) ; le tour 3 n'a pas été relu par un relecteur neuf. Dépense des 8 et
  9 décembre sur l'API : environ 81 $ du crédit de décembre, puis environ 46 $ (finitions, Newton, solveur) qui
  ont fini le crédit de décembre et entamé celui de janvier ; la console donne le partage exact.
  **Deux pannes, corrigées** (ADR 0051) : une consigne donnée d'un bloc finissait avec son premier tour (deux
  lancements arrêtés à 0,13 $) ; un conteneur au repos est repris et tue le processus (évolution spontanée
  coupée à deux heures, reprise par une consigne de reprise). La file d'Antigravity donne maintenant à Neon la
  dérivation puis les équations différentielles.
  (9) **10 décembre : Neon a tourné, cinq leçons en route.** Premier lancement de Neon sur le poste Windows du
  propriétaire (une séance Claude Code locale l'a installé ; le Remote Control depuis le cloud est refusé par ce
  poste). Deux pannes vues et corrigées : `neon.ps1` lisait la file dans la page de codes de la console (commit
  `eaf302e`, UTF-8 forcé et BOM) ; sous Windows natif, la plupart des contrôles qui démarrent un serveur ou lisent
  `new URL().pathname` ne tournent pas : `AGENTS.md` dit à Neon de les nommer dans sa PR, la CI et la chaîne `lecon`
  les font tourner. En 85 minutes, Neon a rendu les PR 30 (dérivation, 35 étapes, 7 gabarits) et 31 (équations
  différentielles, 35 étapes, 6 gabarits), plan et leçon, job `rendu` rouge sur les deux ; et trois relectures à
  l'aveugle du lot 8 (PR 32 à 34, tnt-2 coupé). Une commande lui a été refusée (laquelle : à lire dans son journal).
  Plans écrits et critiqués ici : `tvi` (33 étapes, 4 bloquants traités) et `ondes-progressives` (32 étapes, 7
  bloquants traités ; scène nouvelle `corde` à cinq jeux, décision déléguée par le propriétaire). Trois séances
  filles tournent la chaîne `lecon` : `tvi` (écriture), `derivation` et `equations-differentielles` (`depart` = le
  jet de Neon) ; chacune rendra une PR `lecon/<nom>` à relire avant fusion. Les PR 30 et 31 se ferment après.
  (10) **Nuit du 10 au 11 décembre : six PR de leçons, une d'intégration, deux plans.** Une séance fille a fini
  par la chaîne `lecon` (écrire, mesurer, relire dans le navigateur et pour la science et les exercices, corriger,
  vérifier) : `equations-differentielles` (PR 38), `ondes-progressives` (PR 52, 2 tours, 11 bloquants ramenés à 0,
  rapport 43), `complexes-3` (PR 57, 3 tours, rapport 45) et `ondes-periodiques` (PR 58, 2 tours et une reprise
  en séance, 5 bloquants ramenés à 0, rapport 44) ; `derivation` (PR 35) et `tvi` (PR 37) venaient des autres
  séances filles. Les clés de toutes les questions ont été vérifiées (1 597 questions, 0 clé fausse ; corrections
  de Neon en PR 51). La relecture de Neon est mesurée sur le jeu d'étalonnage (PR 53,
  [`revue-externe/etalon/`](revue-externe/etalon/README.md)) : 73 % des bloquants et 71 % de tous les défauts,
  plus 35 constats hors liste, nettement au-dessus de notre relecteur seul sur le texte, la science et les
  exercices. La PR 54 (`integration/lecons-10-dec`) réunit 35, 37, 38, 51, 52 et 53 en un commit chacune,
  CI verte ; la PR 58 vise cette branche. Plans écrits et critiqués : `ondes-periodiques` (PR 55, 33 étapes,
  10 bloquants traités) et `complexes-3` (PR 56, 26 étapes, 3 bloquants traités). Le 11 décembre au matin, toutes
  ces PR sont fusionnées d'un bloc par la PR 54 ([ADR 0052](decisions/0052-decisions-du-11-decembre.md)). Leçon apprise : une correction de mise en page en défait souvent une autre
  (halo réduit pour un exposant, graduations alors traversées) ; la vérification de chaque tour l'a vu à chaque
  fois. Un redémarrage du conteneur vers minuit a coupé deux chaînes, relancées de zéro.
- **12 au 14 décembre : l'intégrateur** (une séance fille, seule à fusionner dans la branche de travail ; coupée
  par la limite de cinq heures le 12 vers 14 h UTC, relancée le 14 au soir). **Entré**, chaque fois par un commit
  ordinaire de fusion, batterie verte, CI verte et captures à 390 px regardées :
  `reciproque` (PR 63, `aa51683`, vingt-huitième leçon au format v3, 40 étapes) ; les finitions
  du 11 décembre (PR 64, `ffa2053` : rapports 39 à 45, constats de Neon vérifiés et corrigés pour limites,
  dérivation et TVI, d'où la fermeture des PR 60 à 62) ; les bilans à question neutre de dix leçons (PR 65,
  `507c483`) ; `genetique-populations` (PR 66, `0e5a8af`, vingt-neuvième, Hardy-Weinberg, SVT et SM-A, 33 étapes, 5 gabarits ;
  CI de sa branche lancée à la main, elle n'avait jamais tourné). **Neon** : la file (`antigravity/file`) a
  reçu `genetique-populations` en ligne 13 du lot 9 ; les douze premières lignes sont faites (PR 60 à 62
  traitées, PR 67 à 75 ouvertes). **Attend** : les PR 67 à 75 (rapports de Neon sur complexes-2 et 3, Newton,
  évolution spontanée, cinétique, ondes progressives et périodiques, équations différentielles, reciproque), à
  vérifier constat par constat par une séance de finitions, jamais fusionnées telles quelles ; les leçons en
  cours dans d'autres séances filles, sans PR à ce jour (branches `lecon/` et `plan/` : complexes-4, modulation,
  ln-fonction, lumière, mitose-adn, muscle, RLC forcé, primitives, respiration-fermentation, génie génétique,
  biométrie, intégration par parties, mouvement plan). **Non vérifié** : la reprise de `reciproque` et le dernier
  commit de `genetique-populations` n'ont pas été relus par un lecteur neuf ; aucune des quatre entrées n'a été vue
  en thème sombre ni ses animations en mouvement par l'intégrateur ; les deux sujets 2026 de la génétique des
  populations attendent leur second lecteur. Un point mineur relevé à l'intégration (exercice 2 a) de
  `genetique-populations`, seule la bonne option écrivait p et q en romain) est corrigé par `c59adb1`. Leçon apprise : le garde de poussée
  lit la tête du dépôt principal ; pour pousser la file de Neon, basculer le dépôt (détaché) sur le commit de la
  file, batterie sur lui, pousser, revenir.
- **15 décembre, nuit et matin : l'intégrateur, suite** (en pause à 9 h UTC à la demande du propriétaire). **Entré**,
  chaque fois batterie verte, CI verte sur le commit de fusion, captures à 390 px regardées, PR fermée :
  `modulation` (PR 77, `e38d8d9`), `rlc-force` (81, `d33f3b6`), `ln-fonction` (83, `0016fb0`), `lumiere` (79,
  `fdd2ce9`), `mitose-adn` (80, `1bb1f80`), `complexes-4` (78, `f14f926` ; l'exemple SM 2024 rattrapage reste,
  le sas le dit vérifié depuis le 27 août), `muscle` (82, `b4b99b7`), `genie-genetique` (86, `7e2f8bf`),
  `primitives` (84, `0ab7e3d`), `respiration-fermentation` (85, `28b0a92`, poussée en dernier : sa CI et la fermeture
  de la PR restent à constater). Lot 9 de Neon : lignes 14 à 20 ajoutées (modulation à muscle) ; génie génétique,
  primitives et respiration-fermentation n'y sont pas encore. **File restante** : PR 88 (`integration-parties`) et
  89 (`biometrie`), non regardées ; PR 87 (outillage), à prendre après son compte rendu final ; PR 76 (finitions des
  rapports de Neon), à prendre quand sa séance la dit finie, puis fermer les PR 67 à 75. **À reprendre ailleurs** :
  les gabarits de séance 2 copiés dans `ln-fonction.js` sans être retirés de `logarithme.js` (doublon) ; les points
  « à corriger » et « à discuter » laissés par chaque PR (dans leurs rapports). **Leçon apprise** : les listes
  partagées de leçons se résolvent en reprenant la liste de la branche de travail et en ajoutant la nouvelle à la fin ;
  une union mot à mot a dédoublé une liste entière, et une clé JSON (`JSON.parse` ne voit pas les doublons) ; deux
  leçons peuvent aussi déclarer la même constante dans `graphe-transversal.ts`.
- **Reste, dans l'ordre** : faire relire par Neon les leçons de la nuit (ADR 0052) ; écrire `complexes-4` (partie
  SM) ; les points « à discuter » des rapports 43 à 45 ; la partie 6 des équations
  différentielles ; relancer Neon (tnt-2, puis le lot 7) ; Newton (restes du rapport 39) ; corriger
  `pilotes-captures` pour radioactivité, méiose et transmission ; plan de la modulation ; lecture citée des PDF
  officiels par l'API ; conception de la collecte anonyme et séance supervisée de production (proposée vers le
  18 décembre). Les PR 3, 4 et 23 à 29 sont fermées.

## Décisions attendues du propriétaire

1. **Les matières annoncées au lancement** : sciences de l'ingénieur (vide), anglais (absent),
   philosophie (en français alors que l'épreuve est en arabe). Le format et la question des comptes
   sont tranchés ([ADR 0046](decisions/0046-format-v3-valide-et-lancement-sans-compte-d-abord.md)) ;
   reste la séance 2 des maths (« ln comme fonction »), pas encore écrite.
2. **La bible** : les questions de [`docs/bible/QUESTIONS.md`](bible/QUESTIONS.md).
3. **La production** : quand vérifier la synchronisation et fusionner (voir ci-dessus).
4. **Les médias générés** (Gemini pour l'image et la vidéo, ElevenLabs pour la voix) : leurs usages
   permis. Défaut : jamais à la place d'un manipulable quand la pédagogie demande de manipuler.
5. **Les explications vidéo (Manim)** : 3 en ligne, la voie est en sommeil depuis août. Défaut :
   on les garde, on n'en produit plus avant de savoir si le format v3 les remplace.
6. **`correct_feedback`** : 1 629 rétroactions écrites et jamais affichées. Défaut : les afficher
   dans le format v3, sinon arrêter d'en écrire.
7. **Tranchée le 8 décembre : scène `mobile` confirmée.** ~~**Les lois de Newton demandent une scène d'un type nouveau** (`mobile` : un solide, ses forces, ses vecteurs
   vitesse et accélération ; cinq jeux). Défaut pris par la séance principale : acceptée, parce qu'aucune leçon
   de mécanique n'existe sans elle et que les chapitres suivants la reprendront. À confirmer ou refuser avant
   l'écriture ; même chose pour les longueurs (40 étapes pour Newton, 38 pour les complexes 2, au-dessus des 35
   du format allégé).~~
8. **Tranchées le 11 décembre** (délégation du propriétaire, [ADR 0052](decisions/0052-decisions-du-11-decembre.md)) :
   la fusion d'un bloc des leçons de la nuit, les décisions des plans 55 et 56, la partie 6 des équations
   différentielles, et le rôle de Neon (il relit, Claude écrit).
