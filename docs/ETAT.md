# État du projet

> **Une page, réécrite à chaque changement d’état** (règle 18). Dernière réécriture : 25 décembre 2026.
> L'ancien journal (novembre et décembre, leçon par leçon) se lit avec `git show ab39db91:docs/ETAT.md`.

## En une phrase

81 leçons au format v3 sont écrites, relues et proposées depuis les pages des matières de l'aperçu, dont les 34 du premier
semestre ; aucune n'a été vue par un élève ; `main` (la production) n'a rien reçu depuis juin.

## Ce qui existe

- **L'application** (`web/`) : 62 notions à l'ancien format, 65 épreuves réelles en mode examen (vingt-six de SVT. Filière SVT : 2024, 2022, 2020 et 2017, normale et rattrapage ; 2023 rattrapage ; 2026, 2025, 2021, 2019 et 2016 normale. Filière PC : 2024 et 2023, normale et rattrapage ; 2021 rattrapage. Filière SM-A : 2026 normale ; 2024 et 2023, normale et rattrapage ; 2022 rattrapage ; 2020 normale), un modèle apprenant qui
  reste sur l'appareil. Branche `claude/vibrant-fermi-v1lxj5` (PR 2 en brouillon, ne pas toucher) ; aperçu :
  https://bac-pink.vercel.app. Vercel classe cette adresse en « Production » et la met à jour à chaque poussée de la branche ;
  son code contient l'adresse du projet Supabase de production. Le propriétaire a accepté le 22 décembre que les poussées de
  la branche continuent à mettre cet aperçu à jour. La fusion vers `main` reste sa décision.
- **Les leçons v3** (`/pilote/<nom>`, chacune avec ses exercices générés) :
  - maths, 27 : logarithme, ln-fonction, exponentielle, suites, limites, tvi, derivation, reciproque, primitives,
    integration-parties, equations-differentielles, complexes, complexes-2, complexes-3, complexes-4 (SM), arithmetique-bezout, arithmetique-fermat, structures-groupes et structures-corps (SM : les deux chapitres, en deux leçons chacun), integrales-sm et integrales-sm-2 (SM : la fin des intégrales, en deux leçons),
    denombrement, conditionnelles et variable-aleatoire (toutes filières), probabilites-sm (SM) : les quatre leçons de probabilités,
    plans-spheres et produit-vectoriel (PC et SVT : la géométrie dans l'espace, en deux leçons) ;
  - physique-chimie, 32 : ondes-progressives, ondes-periodiques, lumiere, radioactivite, noyaux, dipole-rc, dipole-rl,
    rlc-libre, rlc-force, modulation, lois-de-newton, chute-verticale, mouvement-plan, particule-chargee, oscillateur-elastique,
    energie-ressort, rotation, pendules, energie-pendules, satellites, ressort-incline, atome, cinetique,
    transformations-non-totales, acides-bases, conductivite, dosage, evolution-spontanee, piles, electrolyse, esterification, controle-evolution ;
  - SVT, 22 : respiration-fermentation, muscle, expression-genetique, mitose-adn, genie-genetique, meiose, transmission,
    heredite-sexe, genetique-humaine, genetique-populations, evolution-populations (SVT et SM-A), immunite-soi, immunite-reponse et immunite-aides (l'immunologie en trois leçons), geologie-chaines, geologie-subduction et geologie-granites (la géologie en trois leçons, SVT et PC), biometrie et cycles (SM-A),
    dechets, eaux et climat (Sciences Physiques : les trois leçons de « Utilisation des matières organiques et inorganiques »).
  - À écrire : aucune. Le programme des quatre filières (maths, physique-chimie, SVT) a toutes ses leçons.
- **L'accueil** ([ADR 0055](decisions/0055-accueil-enigme-continuer-revoir.md)) : une énigme à la première visite, puis « Continuer » et
  « À revoir aujourd'hui » (`/revision`, trois questions au plus). Les chapitres sont sur `/matieres`, un seul bouton par
  chapitre. L'énigme (`EnigmeAccueil.tsx`) se joue au pouce : prédire, puis tenir le bouton et voir partir les atomes.
- **Le cap** : lancement sur le premier semestre ([ADR 0047](decisions/0047-lancement-decembre-premier-semestre.md),
  [carte](refonte/10-premier-semestre.md)), sans compte d'abord ([ADR 0046](decisions/0046-format-v3-valide-et-lancement-sans-compte-d-abord.md)).
  **Ouverture décalée par le propriétaire à la mi-janvier** (décidé le 29 décembre ; elle était prévue le 30). Jour proposé, à
  confirmer par lui : le vendredi 15 janvier. D'ici là, `SITE_OUVERT` reste à `false`. La séance est prête : [pas à pas](ouverture.md).
- **L'audit du 25 décembre** ([neuf domaines, seuils fixés avant de mesurer](audits/2026-12-25-audit-complet.md)) : réponses justes
  (0 clé fausse sur 153 tirées au sort). Corrigé le jour même : les étapes et les résultats des corrigés d'épreuves (1 132 questions)
  s'affichent, avec un lien vers les chapitres cités ; les comptes sont fermés dans le code (`COMPTES_OUVERTS`, `lib/auth/mode.ts`), quel
  que soit le réglage de l'hébergeur ; la fin d'une leçon et l'accueil dépendent du résultat (trop de questions manquées : on les reprend avant les
  exercices) ; ouvrir les exercices n'efface plus une leçon commencée. La première étape d’une leçon est servie avec la page ([ADR 0057](decisions/0057-ce-que-l-audit-du-25-decembre-a-change.md)) : premier texte à 1,1 s en simulation locale, contre 4,3 s mesurées en ligne avant. Fait aussi : Next 15.5 et React 19 ([ADR 0058](decisions/0058-next-15-pas-16.md)), et la CI refuse une faille haute ou critique des dépendances.
- **Toute l'année** (souhait du propriétaire, 24 décembre) : après le premier semestre, continuer jusqu'à couvrir le second.
  Mesuré le 26 décembre (81 leçons), points de capacité des cadres officiels pondérés par les poids des domaines, puis par les coefficients
  (philosophie, anglais et sciences de l'ingénieur hors compte) : SM-A 99 %, SM-B 99 %, PC 98 %, SVT 98 % (le 24 : 71, 69, 78 et 77 %). Une capacité compte dès
  qu'une leçon la déclare : ce n'est pas une mesure de ce que l'élève saura faire. Il reste de petites capacités, sans leçon à écrire :
  proposer le schéma d'un montage RL, formuler un problème lié au nucléaire et à ses déchets, et quelques-unes enseignées mais pas encore
  vérifiées par une question.
- **La relecture par une autre famille de modèles** : 42 leçons vues avant le 24 décembre ; le lot 10 couvre les autres. Dix-neuf rapports arrivés les
  26 et 27 décembre (esterification, controle-evolution, piles, electrolyse, chute-verticale, satellites, rotation, pendules, energie-pendules, oscillateur-elastique,
  energie-ressort, particule-chargee, denombrement, conditionnelles, variable-aleatoire,
  ressort-incline, conductivite, atome, probabilites-sm) : un seul défaut arrêtait l'élève (probabilites-sm, « Avancer pour moi » ; corrigé dans le
  moteur commun) ; les autres défauts confirmés sont corrigés, dont les titres de
  scène minuscules de controle-evolution et l'espace mangée après une lettre penchée (outil de texte partagé). Écartés : les nombres justes recopiés dans le code, les leurres que la figure réfute, sans effet pour l'élève.
  Six autres le 29 décembre (heredite-sexe, immunite-soi, immunite-reponse, immunite-aides, geologie-chaines, geologie-subduction) : aucun bloquant,
  défauts confirmés corrigés, dont deux fiches de glossaire qui donnaient la réponse et deux figures d'épreuve rapprochées du document officiel
  (SVT 2016 N : pas de « 0 » au bas de l'axe ; SVT 2018 R : la mention des anticorps). Restent quatorze leçons à relire.
- **Les sujets à rédiger, comparés aux scans officiels** : physique-chimie, 32 leçons sur 32 conformes (texte, données, barème, résultat ;
  [rapport](revue-externe/rapports/bac-redige-physique-chimie.md)), 26 par l'autre famille de modèles et 6 par une
  séance d'ici. Restent les maths et la SVT.
- **Relecture interne de 33 leçons, le 26 décembre** (science et exercices, par le code et le calcul, sans navigateur) : aucune clé fausse. Une donnée
  impossible corrigée (`eaux` : une DBO₅ tirée plus grande que la DCO), des tolérances resserrées ou élargies (ressort incliné, énergie du
  ressort, oscillateur), des retours et des hypothèses précisés dans une vingtaine de leçons. Ces relectures ne remplacent pas celles de
  l'autre famille de modèles, ni un enseignant. Laissé tel quel : le départ des courbes amorties (6 à 8 % de la vitesse maximale, à peine
  visible), le piège d'étape de `denombrement` rattaché à l'étape et non à l'option, le leurre « charge oubliée » de `particule-chargee` (exercice 6).
- **Textes couverts sur grand écran** : la relecture de rotation a montré une étiquette posée sur un titre. Treize leçons étaient touchées (18 endroits),
  toutes corrigées ; `web/scripts/pilotes-couverts.mjs` le contrôle désormais dans la CI, sur l'état d'arrivée de chaque étape.
- **À reprendre après l'ouverture, dans le lecteur commun** : `aEffacer` ignore les étapes sans pari (chaîne, tableau), et leur réponse met une
  demi-seconde à s'effacer quand la scène suivante est la même ; `tenir` peut agrandir une étiquette mesurée hors du cadre. Contourné dans
  immunite-aides et conductivite.
- **Le crédit de l'API est épuisé** (26 décembre, [ADR 0051](decisions/0051-une-lecon-payee-par-le-credit-de-l-api.md)). Il a payé chute-verticale (31,44 $),
  esterification (34,77 $) et l'écriture d'electrolyse (6,70 $), finie sur l'abonnement.
- **Une réponse de bac écrite et notée par leçon** ([consigne](refonte/specs/reponse-ecrite.md)) : les 81 leçons l'ont. Énoncés
  comparés aux banques et aux transcriptions, pas tous aux scans ; aucun essai avec un élève ni sur un vrai téléphone.
- **La CI** : `ci.yml` à chaque poussée (leçons en trois lots), `scenes.yml` si une scène change, `hebdo.yml` le lundi.

## En cours

L'[audit du 22 décembre](audits/2026-12-22-audit-methode.md) fixe l'ordre, et l'[ADR 0053](decisions/0053-critere-d-arret-et-seances-courtes.md)
dit quand une leçon est finie.

**La refonte approuvée le 25 décembre** ([ADR 0054](decisions/0054-la-lecon-vitrine-et-le-lecteur-refait.md),
[critique](audits/2026-12-24-design-et-pedagogie.md)) passe avant toute nouvelle leçon ordinaire. Fait : le lecteur de leçon
(figures cadrées, téléphone, question jumelle après deux erreurs, réponse écrite puis comparée) et la première leçon
vitrine, `radioactivite` (énigme de Jebel Irhoud, le temps qui passe sous le pouce, la courbe tracée au doigt). Faits
aussi : l'accueil, la révision du jour et un seul bouton par chapitre (ADR 0055). La vitrine a été relue par deux relecteurs
(science, pédagogie) et réorganisée : l'élève y calcule N₀ et l'âge lui-même, la partie « Au bac » suit le sujet 2022 question par
question, puis pose une question neuve de 2021 sur papier. L'énigme passe avant le contrôle des acquis dans toutes les leçons
(règle B11 du format). Une page déjà
ouverte se relit sans réseau, et le site se joue à chaque pousse sur le moteur de Safari (ADR 0056 ; aucun vrai iPhone essayé).
La deuxième vitrine, `derivation`, est en place ([plan](refonte/specs/derivation-vitrine.md) : la course de Bolt à Berlin, tenir le
pouce pour zoomer, dessiner sa vitesse puis la voir, 53 étapes), relue par trois relecteurs et rejouée à la fusion. La
troisième, `muscle` ([plan](refonte/specs/muscle-vitrine.md) : le pouce est le nerf, la descente jusqu'au sarcomère, la tête de
myosine que l'élève fait marcher, 48 étapes), est en place, relue par trois relecteurs et rejouée à la fusion. Une à la fois. Pour l'ouverture : [le message et ce qu'il faut observer chez les premiers
élèves](lancement/premiers-eleves.md).

0. **Le site autour des leçons** ([évaluation du 22 décembre](audits/2026-12-22-evaluation-du-site.md)) : les sujets
   d'examen ne bloquent plus. Chaque énoncé de maths et de physique-chimie se lit comme il est imprimé, avec ses figures
   redessinées ; le contrôle `enonces-officiels` est à zéro et n'a plus le droit de remonter. S'y ajoutent : le bilan
   d'épreuve par question, « Refais tes erreurs » en fin de leçon, la recherche dans les leçons.
   **Les corrigés** de maths et de physique-chimie du premier semestre ont tous été recalculés, chaque constat vérifié
   avant correction (22 décembre). Beaucoup d'années n'ont pas de corrigé officiel : un enseignant reste utile.
   **Épreuves de SVT** : vingt-six sont faites (liste plus haut).
   La suite et l'ordre conseillé : [`epreuves-disponibles.md`](sujets/svt/epreuves-disponibles.md).
   **« Explique-moi autrement »** : après deux erreurs, l'élève demande une seconde explication, par un autre chemin.
   Écrit et relu pour toutes les leçons du premier semestre. Règles : [kit de leçon, § 4 bis](refonte/08-kit-de-lecon.md) ; compte à jour : `pilotes-paris.mjs`.
1. **Relire `heredite-sexe`** par un enseignant : la leçon est écrite. À confirmer : l'écriture de la codominance d'un autosome
   (R//B, [RB]) dans les copies marocaines, et la robe rouanne, qui reposent sur des sources secondaires.
2. **Écrire**, second semestre, une séance par leçon (lancées le 24 décembre) : `particule-chargee` (SM et PC),
   `dechets`, `eaux` et `climat` (SVT, filière PC), `oscillateur-elastique`, `energie-ressort`, `rotation`, `pendules` et `atome` (cinq des sept
   leçons sur la fin de la mécanique) sont faites.
   Les trois leçons de SVT couvrent « Utilisation des matières organiques et inorganiques », un quart de l'épreuve de la
   filière PC : plans [ordures](refonte/specs/ordures-menageres.md), [eaux](refonte/specs/eaux-polluees.md),
   [climat](refonte/specs/air-climat-nucleaire.md) ; [ce que le bac demande](sujets/svt/matieres-organiques-pc.md),
   question par question. L'unité se place après la génétique, comme dans le cadre. Six questions du bac gardent
   `sans-lecon/matieres-organiques` : les margines, le lieu de stockage du CO₂, le plastique (deux), les hydrocarbures en
   mer, la radioactivité en médecine.
   **Probabilités et géométrie dans l'espace** (maths, encore à l'ancien format sur le site) : six plans prêts, partis de
   [ce que le bac demande](refonte/specs/demande-probabilites-espace.md). L'ordre d'écriture :
   [`denombrement`](refonte/specs/denombrement.md) (écrite), [plans et sphères](refonte/specs/geometrie-plans-spheres.md) (écrite),
   [probabilités conditionnelles](refonte/specs/probabilites-conditionnelles.md) (écrite : `conditionnelles`),
   [variable aléatoire](refonte/specs/variable-aleatoire.md) (écrite), [produit vectoriel](refonte/specs/geometrie-produit-vectoriel.md) (écrite), puis
   [compléments SM](refonte/specs/probabilites-sm.md). Les leçons de 40 étapes ne sont pas coupées en deux (décidé le
   24 décembre : des leçons en ligne en ont jusqu'à 53). Leurs sujets viennent du sas : un second lecteur ouvre chaque
   scan avant d'écrire. **Fin de la mécanique** : sept plans prêts, partis du
   [relevé de 87 sujets](sujets/pc/fin-mecanique-releve.md). L'ordre d'écriture :
   [`oscillateur-elastique`](refonte/specs/oscillateur-elastique.md) (faite), [`energie-ressort`](refonte/specs/energie-ressort.md) (faite)
   (ces deux-là valent aussi pour la SVT), [`rotation`](refonte/specs/rotation.md) (faite, SM et PC), [`pendules`](refonte/specs/pendules.md) (faite, SM et PC),
   [`energie-pendules`](refonte/specs/energie-pendules.md) (faite), [`ressort-incline`](refonte/specs/ressort-incline.md) (faite),
   [`atome`](refonte/specs/atome.md) (faite, SM et PC). Décidé le 24 décembre : ajouter un ressort, une poulie ou une cuvette d'énergie à une
   scène existante n'est pas un type de scène nouveau. Ne pas se servir du pendule de SM 2024 R : ses données sont impossibles.
3. **Le confort du site** (points de la [répétition générale](audits/2026-12-24-repetition-generale.md)) : repris le
   24 décembre. Les pages déjà ouvertes marchent sans réseau et le site est joué sur le moteur de Safari dans la CI
   ([ADR 0056](decisions/0056-hors-ligne-et-safari.md), qui dit aussi comment tout éteindre). Reste un vrai téléphone.

Restes connus :
- SM-A : les « cycles de développement » (cadre svt-sma 1.1.3 et 1.1.5), un exercice dans 15 des 22 sujets de 2016 à 2026,
  sont enseignés par la leçon `cycles` ([plan](refonte/specs/cycles-de-developpement.md),
  [sujets](sujets/svt/cycles-de-developpement.md)) : relue, intégrée le 23 décembre (PR 134).
  Le corrigé du 2026 rattrapage reste introuvable : trois réponses de l'exercice 9 sont dites « réponse de la leçon ».
- gabarits en double entre `ln-fonction.js` et `logarithme.js` ; deux sujets de 2026 en génétique des populations sans
  second lecteur.

## Production

La fusion de la PR 2 serait un déploiement **et** apporterait les migrations 048 à 051, que la production n'a jamais
reçues. Avant : séance supervisée de synchronisation (règle 7, `docs/pipeline/production-sync-session.md`),
`scripts/branch-test.ps1` vert contre staging, décision du propriétaire. L'ouverture sans compte n'a pas besoin de cette fusion :
[deux façons d'ouvrir](ouverture.md).

## Décisions attendues du propriétaire

**Ce qui bloque le lancement**
1. **Comptes et mesures : reporté par le propriétaire (22 décembre).** Il voudrait des comptes, mais pas de démarche
   administrative pour l'instant. Donc : ouverture sans compte ; ni codes d'élèves, ni statistiques, même anonymes, sans
   son accord. À reposer une fois le reste fini. Il vit en France : c'est le RGPD qui s'applique, pas d'abord la loi
   marocaine. Idée à garder : cette année gratuite, puis peut-être payant (il faudrait alors un statut, un éditeur nommé
   et un hébergement qui autorise l'usage commercial). Lancement envisagé : une page Facebook ou Instagram au nom du
   site, partagée dans des groupes d'élèves.
2. Une adresse de contact pour le site, et ce que diront les mentions légales. La page `/confidentialite` existe et décrit
   le site sans compte ; elle change avant l'ouverture des comptes.
3. Cinq élèves sur l'aperçu, un vrai téléphone, un enseignant (sept points de la carte du premier semestre sans source).
4. La visibilité du dépôt.
5. Les matières annoncées : sciences de l'ingénieur (vide), anglais (absent), philosophie (en français, épreuve en
   arabe). Défaut : n'annoncer que maths, physique-chimie et SVT.
Le jour de l'ouverture : `SITE_OUVERT` et `SITE_URL` dans `web/src/lib/site.ts`.

**Dans les leçons** (défaut : laisser tel quel)
6. cinetique : un bécher de diiode dessiné rose, un texte qui dit « bleu ». 7. ondes-progressives : énoncé du bac replié
à partir de 900 px. 8. respiration-fermentation : RH₂ au-dessus du cycle de Krebs. 9. genetique-populations : cinq points
de sa PR. 10. (fait : biométrie, sujet SM-A 2026 normale).

**Plus anciennes**
11. Les questions de [la bible](bible/QUESTIONS.md). 12. Médias générés : jamais à la place d'un manipulable (défaut).
13. Vidéos Manim : on garde les 3, on n'en produit plus (défaut). 14. `correct_feedback`, 1 629 rétroactions jamais
affichées : les afficher dans le format v3 ou arrêter d'en écrire.
